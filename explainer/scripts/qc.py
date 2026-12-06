#!/usr/bin/env python3
"""Editor's quality check on a finished video (Dec 6 2026). Run it on final.mp4 before make_drop.py.

usage: python3 scripts/qc.py final.mp4 [phrases.json] [--kind short|long]
Fails (exit 1) on what Ashu called out as "AI reading a book" and "animation not up to the mark", measured:
- FROZEN PICTURE: ffmpeg freezedetect. Shorts: no still stretch >= 0.6 s. Long: under 3% of the runtime frozen and
  no stretch over 1.5 s (WW2 Part 1 v1 was frozen 17% of the time, 62 stretches).
- METRONOME VOICE: the pauses between sentences (phrases.json) must vary like speech: stdev >= 0.12 s and at least
  one pause <= 0.2 s and one >= 0.6 s (v1 voices: 0.35-0.46 s, stdev 0.04).
- AUDIO: decodes clean, stereo, integrated -17..-14 LUFS, true peak <= -1 dBTP, audio not shorter than video.
"""
import json
import re
import statistics
import subprocess
import sys


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def main():
    a = sys.argv[1:]
    kind = a[a.index("--kind") + 1] if "--kind" in a else None
    files = [x for x in a if not x.startswith("--") and x not in ("short", "long")]
    video = files[0]
    phrases = files[1] if len(files) > 1 else None
    probe = json.loads(run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", video]).stdout)
    dur = float(probe["format"]["duration"])
    kind = kind or ("short" if dur <= 60 else "long")
    fails, notes = [], []
    # decode
    if run(["ffmpeg", "-nostdin", "-v", "error", "-xerror", "-i", video, "-f", "null", "-"]).stderr.strip():
        fails.append("decode errors")
    aud = [s for s in probe["streams"] if s["codec_type"] == "audio"]
    if not aud:
        fails.append("no audio stream")
    else:
        if int(aud[0].get("channels", 1)) < 2:
            notes.append("audio is mono (pass a music bed to mix.sh for a stereo mix)")
        if float(aud[0].get("duration", dur)) < dur - 0.3:
            fails.append("audio shorter than video")
    # loudness
    lo = run(["ffmpeg", "-nostdin", "-hide_banner", "-nostats", "-i", video, "-map", "0:a:0", "-af", "ebur128=peak=true", "-f", "null", "-"]).stderr
    I = re.findall(r"I:\s+(-?[\d.]+) LUFS", lo)
    TP = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", lo)
    if I:
        i = float(I[-1]); notes.append(f"loudness {i} LUFS")
        if not -17.5 <= i <= -13.5:
            fails.append(f"integrated loudness {i} LUFS outside -17..-14")
    if TP:
        tp = float(TP[-1]); notes.append(f"true peak {tp} dBTP")
        if tp > -1.0:
            fails.append(f"true peak {tp} dBTP above -1")
    # frozen picture
    fz = run(["ffmpeg", "-nostdin", "-hide_banner", "-nostats", "-i", video, "-map", "0:v:0", "-vf",
              "scale=480:-2,freezedetect=n=0.002:d=0.5", "-f", "null", "-"]).stderr
    st = [float(x) for x in re.findall(r"freeze_start: ([\d.]+)", fz)]
    du = [float(x) for x in re.findall(r"freeze_duration: ([\d.]+)", fz)]
    total = sum(du)
    worst = sorted(zip(du, st), reverse=True)[:5]
    notes.append(f"frozen {total:.1f}s of {dur:.0f}s ({100 * total / dur:.1f}%), {len(du)} stretches >= 0.5 s")
    if kind == "short":
        bad = [(d, s) for d, s in worst if d >= 0.6]
        if bad:
            fails.append("still picture in a Short at " + ", ".join(f"{s:.1f}s ({d:.1f}s)" for d, s in bad))
    else:
        if total / dur > 0.03:
            fails.append(f"picture frozen {100 * total / dur:.0f}% of the time (max 3%)")
        bad = [(d, s) for d, s in worst if d > 1.5]
        if bad:
            fails.append("long still shots at " + ", ".join(f"{s:.0f}s ({d:.1f}s)" for d, s in bad))
    # voice rhythm
    if phrases:
        P = json.load(open(phrases))
        gaps = [P[i + 1]["s"] - P[i]["e"] for i in range(len(P) - 1) if re.search(r"[.!?][\"')]?$", P[i]["text"])]
        if len(gaps) >= 4:
            sd = statistics.pstdev(gaps)
            notes.append(f"sentence pauses {min(gaps):.2f}-{max(gaps):.2f}s, stdev {sd:.2f}")
            if sd < 0.12 or min(gaps) > 0.2 or max(gaps) < 0.6:
                fails.append(f"metronome voice: pauses {min(gaps):.2f}-{max(gaps):.2f}s stdev {sd:.2f} (need stdev >= 0.12, one <= 0.2 s, one >= 0.6 s)")
    print("QC", "PASS" if not fails else "FAIL", f"({kind}, {dur:.1f}s)")
    for n in notes:
        print("  -", n)
    for f in fails:
        print("  x", f)
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
