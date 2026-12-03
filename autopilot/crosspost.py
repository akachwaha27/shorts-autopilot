"""Post each Short to Instagram + Facebook Reels once it actually goes public on YouTube.

Uploads land on YouTube as private/scheduled, so Reels wait here: every poll asks the YouTube API which of
our uploaded Shorts are public (an API key only sees public videos), then posts the stored file to IG/FB.
Only videos that went public in the last CROSSPOST_MAX_AGE_HOURS are posted, so old ones are never flooded.
"""
import datetime as dt
import html
import os

import requests

from . import config, publish, state, storage, telegram

PLATFORMS = ("Instagram", "Facebook")


def enabled():
    return config.CROSSPOST_ON_PUBLIC and bool(config.YOUTUBE_API_KEY) and (
        (config.IG_USER_ID and config.IG_ACCESS_TOKEN) or (config.FB_PAGE_ID and config.FB_PAGE_TOKEN))


def _yt_id(v):
    link = ((v.get("results") or {}).get("YouTube") or [None])[0]
    return link.rstrip("/").rsplit("/", 1)[-1] if link else None


def _pending(st):
    out = {}
    for vid, v in st["videos"].items():
        res = v.get("results") or {}
        if v.get("status") != "published" or v.get("package", {}).get("format") == "long" or not v.get("file"):
            continue
        if all((res.get(p) or [None])[0] for p in PLATFORMS) or v.get("crosspost_done"):
            continue
        yid = _yt_id(v)
        if yid:
            out[yid] = vid
    return out


def _public(ids):
    """{youtube_id: publishedAt} for the ids that are public now."""
    found = {}
    ids = list(ids)
    for i in range(0, len(ids), 50):
        r = requests.get("https://www.googleapis.com/youtube/v3/videos", timeout=30, params={
            "part": "status,snippet", "id": ",".join(ids[i:i + 50]), "key": config.YOUTUBE_API_KEY}).json()
        for it in r.get("items", []):
            if it["status"].get("privacyStatus") == "public":
                found[it["id"]] = it["snippet"]["publishedAt"]
    return found


def _tags(hashtags):
    tags = [h for h in hashtags if h.lower() != "#shorts"]
    return tags + ["#didyouknow", "#facts"]


def run(st):
    """Cross-post newly public Shorts. Returns how many videos were posted."""
    if not enabled():
        return 0
    pending = _pending(st)
    if not pending:
        return 0
    live = _public(pending)
    cutoff = state.now() - dt.timedelta(hours=config.CROSSPOST_MAX_AGE_HOURS)
    posted = 0
    for yid, published_at in live.items():
        vid = pending[yid]
        v = st["videos"][vid]
        if dt.datetime.fromisoformat(published_at.replace("Z", "+00:00")) < cutoff:
            v["crosspost_done"] = "too old"  # went public before cross-posting was on: leave it
            continue
        pkg = v["package"]
        desc = v.get("description_full") or pkg.get("description", "")
        tags = list(dict.fromkeys(_tags(pkg.get("hashtags", []))))
        try:
            path = storage.fetch(v["file"], os.path.join(config.WORK_DIR, "dl"))
        except Exception as e:  # noqa: BLE001  (file already cleaned up)
            v["crosspost_done"] = f"file missing: {str(e)[:100]}"
            continue
        res = v.setdefault("results", {})
        tries = v["crosspost_tries"] = v.get("crosspost_tries") if isinstance(v.get("crosspost_tries"), dict) else {}
        lines = [f"📲 <b>Now public on YouTube, posted as Reels:</b> {html.escape(pkg['title'])}"]
        for name, fn in (("Instagram", lambda: publish.instagram(path, publish.social_caption(pkg["title"], desc, tags, "instagram"))),
                         ("Facebook", lambda: publish.facebook(path, publish.social_caption(pkg["title"], desc, tags, "facebook"), pkg["title"]))):
            if (res.get(name) or [None])[0] or tries.get(name, 0) >= 3:
                continue
            tries[name] = tries.get(name, 0) + 1
            try:
                link, status = fn()
            except Exception as e:  # noqa: BLE001
                link, status = None, f"FAILED: {str(e)[:300]}"
            res[name] = [link, status]
            lines.append(f"{'✅' if link else '⚠️'} {name}: {html.escape(link or '')} {html.escape(status)}")
        if all((res.get(p) or [None])[0] or tries.get(p, 0) >= 3 or "not configured" in str((res.get(p) or ["", ""])[1]) for p in PLATFORMS):
            v["crosspost_done"] = state.iso()
        v["updated"] = state.iso()
        posted += 1
        try:
            telegram.send("\n".join(lines))
        except Exception as e:  # noqa: BLE001
            print("telegram notify failed:", e)
    return posted
