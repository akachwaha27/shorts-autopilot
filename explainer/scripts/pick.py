#!/usr/bin/env python3
"""Pick the next topic from the explainer topic sheet and a style for it, avoiding the styles of the last few videos.

usage: python3 scripts/pick.py short|long [--lemo|--atlas]  -> prints JSON {topic row, style, template, shell, size, recent_topics}
       python3 scripts/pick.py --done <row id> <video id>   -> marks that sheet row as made
The topic sheet is explainer/topics/queue.csv (explainer topics only, short and long; Ashu can edit it on GitHub).
Reads explainer/log.json (one row per video made, newest last).
"""
import csv
import json
import os
import random
import sys

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STYLES = {  # style -> template file (templates/*.txt live in the Explainer Toolkit artifact, not in git)
    "Claymation Set": "claymation-set.txt",
    "Ukiyo-e Woodblock": "ukiyo-e-woodblock.txt",
    "16-Bit Pixel Odyssey": "16-bit-pixel-odyssey.txt",
    "Chalkboard Lesson": "chalkboard-lesson.txt",
    "Cut-Paper Diorama": "cut-paper-diorama.txt",
    "Low-Poly Faceted": "low-poly-faceted.txt",
    "Napkin Sketch": "napkin-sketch.txt",
    "Flat-Vector Science": "flat-vector-science-vertical.md",
}
# AK_ Lemo-Opuscar styles (MIT, github.com/lemomo-ai/lemo-opuscar): style guide = styles/<slug>/STYLE.md in that repo
LEMO_FILE = os.path.join(HERE, "lemo_styles.json")
LEMO_CFG = json.load(open(LEMO_FILE)) if os.path.exists(LEMO_FILE) else {"share": 0, "styles": {}}
LEMO = LEMO_CFG.get("styles", {})
LEMO_SHARE = float(LEMO_CFG.get("share", 0.5))
# AK_ Removed by Ashu (Dec 5 2026): Kawaii Anime, Synthwave Outrun and every neon look (neon signs at night included).
# AK_ Removed by Ashu (Dec 19 2026): 16-Bit Pixel Odyssey.
BANNED = {"Kawaii Anime", "kawaii-anime", "Synthwave Outrun", "Neon Sign at Night", "16-Bit Pixel Odyssey"}
for _b in BANNED:
    STYLES.pop(_b, None)
    LEMO.pop(_b, None)
ALL_STYLES = list(STYLES) + list(LEMO)


def style_scores():
    """AK_ Growth goal (Ashu, Dec 5 2026): more followers, subscribers and likes. Score each style by how its public
    Zorbly Shorts did on YouTube: per video views + 25*likes + 50*comments, median per style, shrunk toward the
    channel median (prior of 3 videos) so a style with one lucky or unlucky video isn't over-trusted, and untried
    styles get the channel median (exploration). Returns {style: score}."""
    import statistics
    path = os.path.join(os.path.dirname(HERE), "archive", "videos.json")
    try:
        arch = json.load(open(path))
    except Exception:
        return {}
    per = {}
    for v in (arch.values() if isinstance(arch, dict) else arch):
        st = v.get("youtube_stats") or {}
        if st.get("privacy") != "public" or v.get("format") != "animated":
            continue
        per.setdefault(v.get("angle"), []).append(st.get("views", 0) + 25 * st.get("likes", 0) + 50 * st.get("comments", 0))
    allv = [x for l in per.values() for x in l]
    if not allv:
        return {}
    mid, k = statistics.median(allv), 3
    return {s: (statistics.median(per[s]) * len(per[s]) + mid * k) / (len(per[s]) + k) if per.get(s) else mid
            for s in ALL_STYLES}


QUEUE = os.path.join(HERE, "topics", "queue.csv")
FIELDS = ["id", "kind", "status", "topic", "mechanism", "key_number", "styles", "inspired_by", "made_id", "notes"]


def read_queue():
    return list(csv.DictReader(open(QUEUE, newline=""))) if os.path.exists(QUEUE) else []


def write_queue(rows):
    with open(QUEUE, "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS, extrasaction="ignore")
        w.writeheader()
        w.writerows(rows)


def main():
    if len(sys.argv) > 1 and sys.argv[1] == "--done":
        rid, vid = sys.argv[2], sys.argv[3]
        rows = read_queue()
        hit = [r for r in rows if r["id"] == rid]
        if not hit:
            sys.exit(f"no row {rid} in {QUEUE}")
        hit[0]["status"], hit[0]["made_id"] = "made", vid
        write_queue(rows)
        return print(f"marked {rid} made ({vid})")
    kind = sys.argv[1] if len(sys.argv) > 1 else "short"
    path = os.path.join(HERE, "log.json")
    log = json.load(open(path)) if os.path.exists(path) else []
    rows = read_queue()
    ready = [r for r in rows if r["kind"] == kind and r["status"] == "ready"]
    ready.sort(key=lambda r: not r.get("inspired_by"))  # rows built from what is breaking out go first
    row = ready[0] if ready else None
    # AK_ log rows often carry a palette note, e.g. "Flat-Vector Science (muted dusk palette)": compare base names
    # AK_ Dec 13 2026: count only this kind's rows (long docs and compilations used to push yesterday's Short style out of the window)
    recent = [str(r.get("style") or "").split(" (")[0].strip() for r in [r for r in log if r.get("kind") == kind][-4:]]
    rng = random.SystemRandom()
    wanted = [s for s in (row["styles"].split("|") if row and row.get("styles") else []) if s in ALL_STYLES]
    # AK_ pick the source first (Lemo with probability LEMO_SHARE), then a style from it; the row's own styles
    # narrow the choice only within that source, so older rows that list Atlas styles still get Lemo turns
    # AK_ Dec 5 2026: one pool of all allowed styles, weighted by style_scores() (styles that earn more views, likes
    # and comments are picked more often; untried ones still get turns). --lemo / --atlas still force a source.
    source_pool = list(ALL_STYLES)
    if len(sys.argv) > 2 and sys.argv[2] in ("--lemo", "--atlas"):  # AK_ force a source (for tests)
        source_pool = list(LEMO) if sys.argv[2] == "--lemo" else list(STYLES)
    wanted = [s for s in wanted if s in source_pool]
    pool = [s for s in wanted if s not in recent] or [s for s in source_pool if s not in recent] or source_pool
    scores = style_scores()
    weights = [max(scores.get(s, 1.0), 1.0) for s in pool]
    style = rng.choices(pool, weights=weights, k=1)[0]
    lemo = LEMO.get(style)
    vertical = kind != "long"
    print(json.dumps({
        "kind": kind, "topic_row": row, "ready_left": len(ready),
        "trend_rows_ready": sum(1 for r in ready if r.get("inspired_by")),
        "style": style, "source": "lemo" if lemo else "atlas",
        "template": f"lemo-opuscar/styles/{lemo['slug']}/STYLE.md" if lemo else f"templates/{STYLES[style]}",
        "lemo_slug": lemo["slug"] if lemo else None, "lemo_lane": lemo["lane"] if lemo else None,
        "shell": "examples/ice-in-the-desert/shell-9x16.html" if vertical else "examples/ice-in-the-desert/shell-16x9.html",
        "size": [1080, 1920] if vertical else [1280, 720],
        "recent_topics": [r.get("topic") for r in log[-60:]],
        "style_scores": {k: round(v) for k, v in sorted(style_scores().items(), key=lambda x: -x[1])},
    }, indent=1))


if __name__ == "__main__":
    main()
