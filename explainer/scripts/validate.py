#!/usr/bin/env python3
"""Validator: the last gate before make_drop.py (KeyFrame-style validator agent, Dec 14 2026).

usage: python3 scripts/validate.py <workdir> [phrases.json]
<workdir> holds final.mp4, meta.json and (for long videos) out/thumbnail.jpg. phrases.json (whole-film timing) is
passed on to qc.py when given. One PASS/FAIL line per check; exit code 1 if anything FAILs, so a broken film never
reaches Ashu's Telegram.
Checks: decode, length for the kind (long 20-25 min, short 35-60 s), audio as long as the video, loudness
-17..-14 LUFS and true peak <= -1 dBTP, qc.py, meta fields, title <= 60 chars, description chapters (0:00 first,
ascending, >= 10 s apart, >= 3, inside the video, matching meta.chapters), 3-6 source URLs, hashtags,
proven_by on long videos, thumbnail present and >= 1280x720.
"""
import json, os, re, subprocess, sys


def sh(*a):
    return subprocess.run(a, capture_output=True, text=True)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    w = sys.argv[1]
    pj = sys.argv[2] if len(sys.argv) > 2 else None
    res = []
    ok = lambda name, cond, detail="": res.append((bool(cond), name, detail))
    video, mp = os.path.join(w, "final.mp4"), os.path.join(w, "meta.json")
    if not os.path.exists(video) or not os.path.exists(mp):
        sys.exit("validate: final.mp4 or meta.json missing")
    meta = json.load(open(mp, encoding="utf-8"))
    kind = meta.get("kind", "long")
    dec = sh("ffmpeg", "-nostdin", "-v", "error", "-i", video, "-f", "null", "-")
    ok("decode", not dec.stderr.strip(), dec.stderr.strip()[:200])
    p = json.loads(sh("ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type,duration,width,height",
                      "-of", "json", video).stdout)
    dur = float(p["format"]["duration"])
    vs = [s for s in p["streams"] if s["codec_type"] == "video"]
    au = [s for s in p["streams"] if s["codec_type"] == "audio"]
    if kind == "long":
        ok("length 20-25 min", 1200 <= dur <= 1500, f"{dur / 60:.2f} min")
        ok("1920x1080", vs and vs[0].get("width") == 1920 and vs[0].get("height") == 1080, f"{vs[0].get('width')}x{vs[0].get('height')}" if vs else "no video")
    else:
        ok("length 35-60 s", 35 <= dur <= 60, f"{dur:.1f} s")
    vd = float(vs[0].get("duration", dur)) if vs else 0
    ad = float(au[0].get("duration", 0)) if au else 0
    ok("audio as long as video", au and ad >= vd - 0.3, f"video {vd:.2f}s audio {ad:.2f}s")
    lo = sh("ffmpeg", "-nostdin", "-i", video, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-").stderr
    I = re.findall(r"I:\s+(-?[\d.]+) LUFS", lo)
    TP = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", lo)
    I = float(I[-1]) if I else None
    TP = float(TP[-1]) if TP else None
    ok("loudness -17..-14 LUFS", I is not None and -17 <= I <= -14, f"{I} LUFS")
    ok("true peak <= -1 dBTP", TP is not None and TP <= -1.0, f"{TP} dBTP")
    qa = [sys.executable, os.path.join(os.path.dirname(__file__), "qc.py"), video] + ([pj] if pj else [])
    q = sh(*qa)
    ok("qc.py", "QC PASS" in q.stdout, (q.stdout.strip().splitlines() or [""])[0])
    need = ["title", "description", "hashtags", "tags", "style", "pinned_comment", "thumbnail_text"] + (["proven_by", "chapters", "recipe"] if kind == "long" else [])
    miss = [k for k in need if not meta.get(k)]
    ok("meta fields", not miss, "missing " + ", ".join(miss) if miss else "")
    t = meta.get("title", "")
    ok("title <= 60 chars", 0 < len(t) <= 60, f"{len(t)}: {t}")
    d = meta.get("description", "")
    urls = re.findall(r"https?://\S+", d.split("Sources:")[-1]) if "Sources:" in d else []
    ok("3-6 source URLs", 3 <= len(urls) <= 6, f"{len(urls)}")
    tags = meta.get("hashtags", [])
    ok("hashtags", (len(tags) == 3 and "#shorts" not in tags) if kind == "long" else (len(tags) == 4 and tags[0] == "#shorts"), " ".join(tags))
    if kind == "long":
        ch = [(int(m[0]) * 60 + int(m[1]), m[2]) for m in re.findall(r"^(\d+):(\d\d) (.+)$", d, re.M)]
        good = len(ch) >= 3 and ch[0][0] == 0 and all(b[0] - a[0] >= 10 for a, b in zip(ch, ch[1:])) and ch[-1][0] < dur - 10
        ok("description chapters", good, f"{len(ch)} chapters, first {ch[0][0] if ch else None}s")
        mc = meta.get("chapters") or []
        ok("chapters match meta", len(mc) == len(ch) and all(abs(int(a[0]) - b[0]) <= 1 for a, b in zip(mc, ch)), f"meta {len(mc)} / description {len(ch)}")
        th = os.path.join(w, "out", "thumbnail.jpg")
        if os.path.exists(th):
            tp = json.loads(sh("ffprobe", "-v", "error", "-show_entries", "stream=width,height", "-of", "json", th).stdout)["streams"][0]
            ok("thumbnail >= 1280x720", tp["width"] >= 1280 and tp["height"] >= 720, f"{tp['width']}x{tp['height']}")
        else:
            ok("thumbnail present", False, "out/thumbnail.jpg missing")
    bad = [r for r in res if not r[0]]
    print(f"{'VALIDATE FAIL' if bad else 'VALIDATE PASS'} ({kind}, {dur:.1f}s)")
    for good_, name, detail in res:
        print(f"  {'pass' if good_ else 'FAIL'} {name}" + (f"  ({detail})" if detail else ""))
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
