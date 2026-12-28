#!/usr/bin/env python3
"""Pre-flight check of the script BEFORE voicing (KeyFrame-style pre-flight, Dec 14 2026).

usage: python3 scripts/preflight_script.py long|short <script.txt> [more script.txt ...]   (chapters of one film together)
Checks: a direction tag that is not at the start of a line (tts.py would SPEAK it), the word budget for the kind
(long: 2,900-3,500 words = 20-25 min with bm_george; short: 100-150), a [beat] at least every ~90 words (30-45 s),
lines too long to breathe (> 30 words), and the same 4-word phrase used 3+ times (sounds templated).
If phrases.json files sit next to the scripts, also warns when a voiced line starts with a tag word ('beat', 'slow' ...).
Exit code 1 on FAIL.
"""
import json, os, re, sys
from collections import Counter

TAGS = ("beat", "quick", "slow", "soft", "up",  # AK_ plus the Dec 27 emotion tags of tts.py
        "excited", "happy", "amazed", "shocked", "funny", "sad", "serious", "scared", "nervous", "angry", "whisper", "suspense")
BUDGET = {"long": (2900, 3500), "short": (100, 150)}  # AK_ Shorts 35-60 s (Ashu, Dec 19 2026)


def main():
    if len(sys.argv) < 3 or sys.argv[1] not in BUDGET:
        sys.exit(__doc__)
    kind, files = sys.argv[1], sys.argv[2:]
    fails, warns, words, grams = [], [], 0, Counter()
    for f in files:
        lines = open(f, encoding="utf-8").read().splitlines()
        beats, fw = 0, 0
        for i, raw in enumerate(lines, 1):
            line = raw.strip()
            if not line:
                continue
            m = re.match(r"^((\[[a-z]+\]\s*)*)(.*)$", line)
            lead, body = m.group(1), m.group(3)
            beats += lead.count("[beat]")
            for t in re.findall(r"\[([a-z]+)\]", lead):
                if t not in TAGS:
                    fails.append(f"{f}:{i} unknown tag [{t}]")
            if re.search(r"\[[a-z]+\]", body):
                fails.append(f"{f}:{i} tag in the middle of a line (it would be spoken): {body[:60]}")
            n = len(body.split())
            fw += n
            if n > 30:
                warns.append(f"{f}:{i} {n} words in one line: split it where a narrator breathes")
            toks = re.findall(r"[a-z']+", body.lower())
            for j in range(len(toks) - 3):
                grams[" ".join(toks[j:j + 4])] += 1
        words += fw
        if kind == "long" and fw and beats < fw / 90:
            warns.append(f"{f}: {beats} [beat] tags for {fw} words (aim for one every 30-45 s, ~1 per 90 words)")
        pj = os.path.join(os.path.dirname(f), "phrases.json")
        if os.path.exists(pj):
            for p in json.load(open(pj, encoding="utf-8")):
                spoken = [w[0] for w in p.get("words", [])]
                for k, w in enumerate(spoken):
                    if w in ("beat", "quick", "soft", "slow") and k == 0:
                        warns.append(f"{pj}: line starts with the word '{w}' - make sure it is not a tag that reached the voice: {p['text'][:60]}")
    lo, hi = BUDGET[kind]
    if not lo <= words <= hi:
        (fails if kind == "short" or words > hi * 1.08 or words < lo * 0.9 else warns).append(
            f"{words} words; {kind} budget is {lo}-{hi}")
    common = {"i want to", "at the same", "the end of the", "one of the"}
    for g, c in grams.most_common(8):
        if c >= 3 and g not in common:
            warns.append(f"'{g}' appears {c} times: vary the wording")
    print(f"{'SCRIPT FAIL' if fails else 'SCRIPT PASS'} ({kind}, {len(files)} file(s), {words} words)")
    for x in fails:
        print("  FAIL " + x)
    for x in warns:
        print("  warn " + x)
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
