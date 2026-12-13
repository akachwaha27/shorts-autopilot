#!/usr/bin/env python3
"""Kokoro voice for the cinematic-film skill (explainer/skills/cinematic-film).

Its tts_say.py runs one command per take: {txt} holds the take's lines (one per paragraph), {out} is the WAV to
write. This reads each line in one go and leaves a clear pause between lines, which split_takes.py cuts at.

  python3 explainer/skills/cinematic-film/scripts/tts_say.py --project $P \
      --cmd "python3 /home/claude/shorts-autopilot/explainer/scripts/kokoro_takes.py {txt} {out} --voice bm_george"
"""
import os
import random
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tts import SR, ensure_model  # noqa: E402


def main():
    a = sys.argv[1:]
    txt, out = a[0], a[1]
    opt = lambda k, d: a[a.index("--" + k) + 1] if "--" + k in a else d  # noqa: E731
    voice, speed = opt("voice", "bm_george"), float(opt("speed", "1.0"))
    try:
        from kokoro_onnx import Kokoro
        import soundfile as sf
    except ImportError:
        import subprocess
        subprocess.run([sys.executable, "-m", "pip", "install", "-q", "kokoro-onnx", "soundfile",
                        "--break-system-packages"], check=True)
        from kokoro_onnx import Kokoro
        import soundfile as sf
    k = Kokoro(*ensure_model(fp32=True))
    rng = random.Random(txt + voice)
    lines = [ln.strip() for ln in open(txt, encoding="utf-8").read().split("\n") if ln.strip()]
    chunks = [np.zeros(int(0.25 * SR), np.float32)]
    for ln in lines:
        audio, _ = k.create(ln, voice=voice, speed=speed, lang="en-us")
        chunks.append(audio.astype(np.float32))
        # pauses vary (0.65-0.95 s) so the read never sounds like a metronome; split_takes.py needs >= ~0.5 s
        chunks.append(np.zeros(int(rng.uniform(0.65, 0.95) * SR), np.float32))
    sf.write(out, np.concatenate(chunks), SR)


if __name__ == "__main__":
    main()
