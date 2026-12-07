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


# ---------------------------------------------------------------------------------------------------------------
# AK_ Dec 7 2026 (Ashu: "why isn't it posting on Instagram? / post the existing videos"). Two gaps fixed here:
# 1) Shorts that state.json no longer holds (made before IG/FB were connected, or trimmed) are read from the
#    permanent archive (archive/videos.json) and posted when they go public on YouTube, like new ones.
# 2) A backlog drip: Shorts that are already public but never went to IG/FB are posted best-views-first,
#    CROSSPOST_BACKLOG_PER_DAY a day, evenly spaced. Results are written back into the archive record.

def _archive_candidates(st, exclude):
    from . import library
    vids = library.load("videos")
    done = st.get("xpost_archive", {})
    fresh, backlog = {}, []
    cutoff = state.now() - dt.timedelta(hours=config.CROSSPOST_MAX_AGE_HOURS)
    for k, r in vids.items():
        yid = r.get("youtube_id")
        if not yid or yid in exclude or k in st.get("videos", {}) or k in done:
            continue
        if r.get("format") == "long" or not r.get("file"):
            continue
        plat = r.get("platforms") or {}
        if all((plat.get(p) or {}).get("link") for p in PLATFORMS):
            continue
        s = r.get("youtube_stats") or {}
        priv = s.get("privacy")
        if priv == "removed":
            continue
        pub = s.get("published_at")
        recent_public = priv == "public" and pub and state.parse(pub.replace("Z", "+00:00")) >= cutoff
        if priv in (None, "private", "unlisted") or recent_public:
            fresh[yid] = k                      # check with the API whether it just went public
        elif priv == "public":
            backlog.append((s.get("views") or 0, k, yid))
    backlog.sort(reverse=True)
    return vids, fresh, backlog


def _post_archived(st, vids, k):
    """Post one archived Short to IG/FB. Returns the Telegram lines, or None if nothing was tried."""
    from . import library
    r = vids[k]
    plat = r.setdefault("platforms", {})
    tries = st.setdefault("xpost_tries", {}).setdefault(k, {})
    try:
        path = storage.fetch(r["file"], os.path.join(config.WORK_DIR, "dl"))
    except Exception as e:  # noqa: BLE001  (release already cleaned up)
        st.setdefault("xpost_archive", {})[k] = f"file missing: {str(e)[:80]}"
        return None
    desc = r.get("description") or ""
    tags = list(dict.fromkeys(_tags(r.get("hashtags") or [])))
    title = r.get("title") or ""
    lines = [f"📲 <b>Posted as Reels:</b> {html.escape(title)}"]
    for name, fn in (("Instagram", lambda: publish.instagram(path, publish.social_caption(title, desc, tags, "instagram"))),
                     ("Facebook", lambda: publish.facebook(path, publish.social_caption(title, desc, tags, "facebook"), title))):
        if (plat.get(name) or {}).get("link") or tries.get(name, 0) >= 3:
            continue
        tries[name] = tries.get(name, 0) + 1
        try:
            link, status = fn()
        except Exception as e:  # noqa: BLE001
            link, status = None, f"FAILED: {str(e)[:300]}"
        plat[name] = {"link": link, "status": status}
        lines.append(f"{'✅' if link else '⚠️'} {name}: {html.escape(link or '')} {html.escape(status)}")
    if all((plat.get(p) or {}).get("link") or tries.get(p, 0) >= 3 or "not configured" in str((plat.get(p) or {}).get("status")) for p in PLATFORMS):
        st.setdefault("xpost_archive", {})[k] = state.iso()
        st["xpost_tries"].pop(k, None)
    library._save("videos", vids)
    return lines


def run_archive(st):
    """Archived Shorts: post the ones that just went public, then at most one backlog Reel per interval."""
    if not enabled():
        return 0
    vids, fresh, backlog = _archive_candidates(st, set(_pending(st)))
    posted = 0
    if fresh:
        cutoff = state.now() - dt.timedelta(hours=config.CROSSPOST_MAX_AGE_HOURS)
        for yid, published_at in _public(fresh).items():
            k = fresh[yid]
            if dt.datetime.fromisoformat(published_at.replace("Z", "+00:00")) < cutoff:
                continue  # older public videos go through the backlog drip instead
            lines = _post_archived(st, vids, k)
            if lines:
                posted += 1
                _notify(lines)
    per_day = config.CROSSPOST_BACKLOG_PER_DAY
    slot = _due_slot(st, per_day) if per_day > 0 and backlog else None
    if slot:
        for _, k, _ in backlog:
            lines = _post_archived(st, vids, k)
            if lines:
                st["xpost_backlog_last"] = state.iso()
                st.setdefault("xpost_slots", {}).setdefault(slot[0], []).append(slot[1])
                left = sum(1 for _, kk, _ in backlog if kk not in st.get("xpost_archive", {}))
                lines.append(f"(backlog: about {left} more to go, {per_day} a day at peak times)")
                posted += 1
                _notify(lines)
                break
    # keep the done-list bounded
    xa = st.get("xpost_archive", {})
    if len(xa) > 800:
        for kk in sorted(xa)[:-800]:
            xa.pop(kk, None)
    return posted


def _notify(lines):
    try:
        telegram.send("\n".join(lines))
    except Exception as e:  # noqa: BLE001
        print("telegram notify failed:", e)


def _due_slot(st, per_day):
    """(date, 'HH:MM') of a backlog slot that is due now and not used yet, else None."""
    now = state.now()
    slots = [x.strip() for x in config.CROSSPOST_BACKLOG_SLOTS_UTC.split(",") if x.strip()][:per_day]
    used = st.setdefault("xpost_slots", {})
    for day in sorted(used)[:-3]:
        used.pop(day, None)
    last = st.get("xpost_backlog_last")
    if last and now - state.parse(last) < dt.timedelta(minutes=90):
        return None  # never two backlog Reels close together
    for day_off in (0, -1):  # a slot just after midnight UTC may belong to yesterday's list
        d = (now + dt.timedelta(days=day_off)).date()
        for hm in slots:
            h, m = map(int, hm.split(":"))
            at = dt.datetime(d.year, d.month, d.day, h, m, tzinfo=dt.timezone.utc)
            if at <= now < at + dt.timedelta(hours=2) and hm not in used.get(d.isoformat(), []):
                return d.isoformat(), hm
    return None
