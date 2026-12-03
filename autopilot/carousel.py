"""One swipeable carousel a day, made from a Short that just went public (Instagram + Facebook Page).

Slides (1080x1350): the hook question, the Short's script in 3-5 bite-size slides over frames from the video,
then a "watch the full Short" slide. Photos go up to the Page unpublished first; their CDN links feed the
Instagram carousel, and the same photos become the Facebook multi-photo post.
"""
import html
import os
import re
import subprocess
import time

import requests
from PIL import Image, ImageDraw, ImageFont

from . import config, publish, state, storage, telegram
from .thumbnail import _font_path, _grab_frame, _wrap

W, H = 1080, 1350
ACCENT = (255, 140, 40)
EMOJI = re.compile("[\U0001F000-\U0001FFFF☀-➿️‍]")


def _cues(srt):
    """[(start_seconds, text)] from SRT text."""
    out = []
    for block in re.split(r"\n\s*\n", (srt or "").strip()):
        lines = block.strip().splitlines()
        if len(lines) >= 3 and "-->" in lines[1]:
            h, m, s = lines[1].split("-->")[0].strip().replace(",", ".").split(":")
            out.append((int(h) * 3600 + int(m) * 60 + float(s), " ".join(lines[2:]).strip()))
    return out


def _chunks(cues, max_words=26, max_slides=5):
    """Whole sentences grouped into slide texts of up to max_words, each with the time it is spoken."""
    words = [(t, w) for t, text in cues for w in text.split()]
    sents, cur = [], []
    for t, w in words:
        cur.append((t, w))
        if re.search(r"[.!?]['\")]*$", w):
            sents.append(cur)
            cur = []
    if cur:
        sents.append(cur)
    slides, grp = [], []
    for sent in sents:
        if grp and len(grp) + len(sent) > max_words:
            slides.append(grp)
            grp = []
        grp += sent
    if grp:
        slides.append(grp)
    slides = [(g[0][0], " ".join(w for _, w in g)) for g in slides]
    if len(slides) > max_slides:  # keep the first ones and the payoff at the end
        slides = slides[:max_slides - 1] + slides[-1:]
    return slides


def _slide(frame, text, out, n, total, big=False):
    img = Image.open(frame).convert("RGB")
    s = max(W / img.width, H / img.height)
    img = img.resize((int(img.width * s), int(img.height * s)))
    left, top = (img.width - W) // 2, (img.height - H) // 2
    img = img.crop((left, top, left + W, top + H))
    shade = Image.new("L", (W, H), 0)
    sd = ImageDraw.Draw(shade)
    for y in range(H):  # darker towards the bottom where the text sits
        sd.line([(0, y), (W, y)], fill=int(40 + 170 * max(0, (y - H * 0.35) / (H * 0.65))))
    img = Image.composite(Image.new("RGB", (W, H), (0, 0, 0)), img, shade)
    d = ImageDraw.Draw(img)
    fp = _font_path()
    small = ImageFont.truetype(fp, 34) if fp else ImageFont.load_default()
    d.text((48, 40), "ZORBLY AI", font=small, fill=ACCENT)
    d.text((W - 48, 40), f"{n}/{total}", font=small, fill=(255, 255, 255), anchor="ra")
    text = EMOJI.sub("", text).strip()
    for size in ((92, 80, 70, 62) if big else (64, 58, 52, 46)):
        font = ImageFont.truetype(fp, size) if fp else ImageFont.load_default()
        lines = _wrap(d, text.split(), font, W - 120)
        if len(lines) * size * 1.25 < H * 0.5:
            break
    y = H - 110 - int(len(lines) * size * 1.25)
    for words in lines:
        d.text((60, y), " ".join(words), font=font, fill=(255, 255, 255), stroke_width=3, stroke_fill=(0, 0, 0))
        y += int(size * 1.25)
    if n < total:
        d.text((W - 48, H - 60), "swipe →", font=small, fill=ACCENT, anchor="rs")
    img.save(out, "JPEG", quality=90)
    return out


def build(video, title, srt, work):
    os.makedirs(work, exist_ok=True)
    body = _chunks(_cues(srt))
    if len(body) < 2:
        return []
    texts = [(1.0, title, True)] + [(t + 0.6, x, False) for t, x in body] + \
            [(body[-1][0] + 1.5, "Watch the full Short on YouTube: @ZorblyAI. Follow for a new one every day!", True)]
    try:
        dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video],
                                   capture_output=True, text=True).stdout.strip())
    except ValueError:
        dur = 30.0
    out = []
    for i, (t, text, big) in enumerate(texts, 1):
        frame = _grab_frame(video, min(t, dur - 0.5), os.path.join(work, f"f{i}.png"))
        out.append(_slide(frame, text, os.path.join(work, f"s{i}.jpg"), i, len(texts), big))
    return out


def _g():
    return f"https://graph.facebook.com/{config.IG_API_VERSION}"


def _fb_photos(paths):
    ids, urls = [], []
    for p in paths:
        with open(p, "rb") as f:
            r = requests.post(f"{_g()}/{config.FB_PAGE_ID}/photos", timeout=120, files={"source": f},
                              data={"published": "false", "access_token": publish.page_token()}).json()
        if "id" not in r:
            raise RuntimeError(f"FB photo upload failed: {r}")
        ids.append(r["id"])
        img = requests.get(f"{_g()}/{r['id']}", timeout=30,
                           params={"fields": "images", "access_token": publish.page_token()}).json()
        urls.append(max(img["images"], key=lambda x: x["width"])["source"])
    return ids, urls


def _fb_post(ids, caption):
    data = {"message": caption, "access_token": publish.page_token()}
    for i, pid in enumerate(ids):
        data[f"attached_media[{i}]"] = f'{{"media_fbid":"{pid}"}}'
    r = requests.post(f"{_g()}/{config.FB_PAGE_ID}/feed", data=data, timeout=60).json()
    if "id" not in r:
        raise RuntimeError(f"FB carousel post failed: {r}")
    return f"https://www.facebook.com/{r['id']}"


def _ig_post(urls, caption):
    g = f"https://{config.IG_GRAPH_HOST}/{config.IG_API_VERSION}"
    tok = config.IG_ACCESS_TOKEN
    kids = []
    for u in urls:
        r = requests.post(f"{g}/{config.IG_USER_ID}/media", timeout=60,
                          data={"image_url": u, "is_carousel_item": "true", "access_token": tok}).json()
        if "id" not in r:
            raise RuntimeError(f"IG slide failed: {r}")
        kids.append(r["id"])
    r = requests.post(f"{g}/{config.IG_USER_ID}/media", timeout=60, data={
        "media_type": "CAROUSEL", "children": ",".join(kids), "caption": caption[:2150], "access_token": tok}).json()
    if "id" not in r:
        raise RuntimeError(f"IG carousel container failed: {r}")
    cid = r["id"]
    for _ in range(30):
        s = requests.get(f"{g}/{cid}", params={"fields": "status_code", "access_token": tok}, timeout=30).json()
        if s.get("status_code") == "FINISHED":
            break
        if s.get("status_code") == "ERROR":
            raise RuntimeError(f"IG carousel processing error: {s}")
        time.sleep(5)
    pub = requests.post(f"{g}/{config.IG_USER_ID}/media_publish", data={"creation_id": cid, "access_token": tok},
                        timeout=60).json()
    if "id" not in pub:
        raise RuntimeError(f"IG carousel publish failed: {pub}")
    link = requests.get(f"{g}/{pub['id']}", params={"fields": "permalink", "access_token": tok}, timeout=30).json()
    return link.get("permalink", f"media id {pub['id']}")


def run(st):
    """Post today's carousel from the newest Short that went out as a Reel today. Returns True if posted."""
    if not (config.CAROUSEL_DAILY and config.FB_PAGE_ID and config.FB_PAGE_TOKEN):
        return False
    today = state.now().date().isoformat()
    if st.get("carousel_day") == today:
        return False
    picks = [(v.get("crosspost_done", ""), vid) for vid, v in st["videos"].items()
             if str(v.get("crosspost_done", "")).startswith(today) and v.get("srt") and not v.get("carousel")]
    if not picks:
        return False
    vid = max(picks)[1]
    v = st["videos"][vid]
    st["carousel_day"] = today  # one try per day, even if it fails
    pkg = v["package"]
    lines = [f"🖼️ <b>Daily carousel:</b> {html.escape(pkg['title'])}"]
    try:
        path = storage.fetch(v["file"], os.path.join(config.WORK_DIR, "dl"))
        slides = build(path, pkg["title"], v["srt"], os.path.join(config.WORK_DIR, "carousel", vid))
        if not slides:
            v["carousel"] = {"status": "skipped (script too short)"}
            return False
        tags = [h for h in pkg.get("hashtags", []) if h.lower() != "#shorts"] + ["#didyouknow", "#facts", "#carousel"]
        desc = v.get("description_full") or pkg.get("description", "")
        ids, urls = _fb_photos(slides)
        res = {}
        for name, fn in (("Instagram", lambda: _ig_post(urls, publish.social_caption(pkg["title"], desc, tags, "instagram"))),
                         ("Facebook", lambda: _fb_post(ids, publish.social_caption(pkg["title"], desc, tags, "facebook")))):
            if name == "Instagram" and not (config.IG_USER_ID and config.IG_ACCESS_TOKEN):
                continue
            try:
                res[name] = [fn(), "published"]
            except Exception as e:  # noqa: BLE001
                res[name] = [None, f"FAILED: {str(e)[:300]}"]
            lines.append(f"{'✅' if res[name][0] else '⚠️'} {name}: {html.escape(res[name][0] or '')} {html.escape(res[name][1])}")
        v["carousel"] = res
    except Exception as e:  # noqa: BLE001
        v["carousel"] = {"status": f"FAILED: {str(e)[:300]}"}
        lines.append(f"⚠️ {html.escape(str(e)[:300])}")
    try:
        telegram.send("\n".join(lines))
    except Exception as e:  # noqa: BLE001
        print("telegram notify failed:", e)
    return True
