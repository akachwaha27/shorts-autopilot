#!/usr/bin/env python3
"""Free, original background music made in code (no samples, no licences): a bed that sits under the voiceover.

usage: python3 scripts/music_bed.py out.wav <seconds> [--mood playful|curious|serious|tense] [--seed N] [--bpm N]

Why (Dec 6 2026): every viral explainer has a light music bed under the voice; ours had none, so the gaps between
sentences fell into dead silence and the narration sounded like someone reading alone in a room. mix.sh ducks this
bed under the voice automatically when it is passed as the 5th argument.
Moods:
  playful  pizzicato plucks + soft bass + shaker, major, ~112 bpm (pets, funny facts)
  curious  mallet arpeggios + warm pad, major/lydian, ~96 bpm (science, body, how-it-works)
  serious  low string pad + slow piano + soft timpani pulse, minor, ~72 bpm (history, war)
  tense    pulsing low strings + ticking, minor, ~100 bpm (escapes, heists, cliffhangers)
"""
import sys

import numpy as np

SR = 48000


def adsr(n, a, d, s, r, sr=SR):
    a, d, r = int(a * sr), int(d * sr), int(r * sr)
    env = np.ones(n) * s
    env[:a] = np.linspace(0, 1, max(a, 1))[:min(a, n)] if a else env[:0]
    if a < n:
        env[a:a + d] = np.linspace(1, s, max(d, 1))[:max(0, min(d, n - a))]
    if r and n > r:
        env[-r:] *= np.linspace(1, 0, r)
    return env


def pluck(freq, dur, rng, bright=0.5):
    """Karplus-Strong plucked string (pizzicato-ish)."""
    n = int(dur * SR)
    p = max(2, int(SR / freq))
    buf = rng.uniform(-1, 1, p) * (0.6 + 0.4 * bright)
    out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]
        buf[i % p] = 0.5 * (buf[i % p] + buf[(i + 1) % p]) * 0.996
    return out * np.exp(-np.linspace(0, 6, n))


def mallet(freq, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    tone = np.sin(2 * np.pi * freq * t) + 0.35 * np.sin(2 * np.pi * freq * 4.0 * t) * np.exp(-t * 18)
    return tone * np.exp(-t * 5.5)


def pad(freqs, dur, warm=0.6):
    n = int(dur * SR)
    t = np.arange(n) / SR
    out = np.zeros(n)
    for f in freqs:
        for det in (-0.004, 0.0, 0.004):
            ph = 2 * np.pi * f * (1 + det) * t
            out += np.sin(ph) + warm * 0.3 * np.sin(2 * ph) + warm * 0.12 * np.sin(3 * ph)
    out /= max(1, len(freqs) * 3)
    return out * adsr(n, min(0.8, dur / 3), 0.2, 0.85, min(0.9, dur / 3))


def noise_hit(dur, rng, hp=True):
    n = int(dur * SR)
    x = rng.uniform(-1, 1, n)
    if hp:
        x = np.diff(np.concatenate([[0], x]))
    return x * np.exp(-np.linspace(0, 9, n))


def timpani(freq, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return np.sin(2 * np.pi * freq * t * (1 + 0.02 * np.exp(-t * 8))) * np.exp(-t * 3)


def midi(m):
    return 440.0 * 2 ** ((m - 69) / 12)


MOODS = {
    #           bpm  key  progression (scale degrees as chord roots, semitones from key)   quality
    "playful": (112, 60, [0, 5, 7, 5, 0, 9, 5, 7], "maj"),
    "curious": (96, 62, [0, 4, 9, 7, 0, 5, 9, 7], "maj7"),
    "serious": (72, 57, [0, 8, 3, 10, 0, 5, 8, 7], "min"),
    "tense": (100, 52, [0, 0, 1, 0, 0, 3, 1, 0], "min"),
}
CHORD = {"maj": [0, 4, 7], "maj7": [0, 4, 7, 11], "min": [0, 3, 7]}


def place(track, sig, at):
    i = int(at * SR)
    if i >= len(track):
        return
    j = min(len(track), i + len(sig))
    track[i:j] += sig[:j - i]


def make(seconds, mood="playful", seed=1, bpm=None):
    rng = np.random.default_rng(seed)
    b, key, prog, qual = MOODS[mood]
    bpm = bpm or b
    beat = 60.0 / bpm
    bar = beat * 4
    n = int((seconds + 2) * SR)
    L, R = np.zeros(n), np.zeros(n)
    t, ci = 0.0, 0
    while t < seconds + 1:
        root = key + prog[ci % len(prog)] - (12 if mood in ("serious", "tense") else 0)
        tones = [root + x for x in CHORD[qual]]
        if mood == "playful":
            p = pad([midi(x) for x in tones], bar, warm=0.3) * 0.10
            place(L, p, t); place(R, p, t)
            pattern = [0, 2, 1, 2, 0, 2, 1, 3]
            for k in range(8):  # eighth-note pizzicato, panned
                note = tones[pattern[k] % len(tones)] + 12
                s = pluck(midi(note), beat * 0.9, rng, bright=0.4 + 0.2 * (k % 2)) * (0.22 if k % 2 == 0 else 0.15)
                pan = 0.35 + 0.3 * (k % 2)
                place(L, s * (1 - pan), t + k * beat / 2); place(R, s * pan, t + k * beat / 2)
            for k in range(4):  # bass on the beat
                bs = pluck(midi(root - 12), beat * 0.95, rng, bright=0.2) * 0.30
                place(L, bs, t + k * beat); place(R, bs, t + k * beat)
            for k in range(8):  # soft shaker
                sh = noise_hit(0.06, rng) * (0.025 if k % 2 else 0.04)
                place(L, sh * 0.7, t + k * beat / 2); place(R, sh, t + k * beat / 2)
        elif mood == "curious":
            p = pad([midi(x) for x in tones], bar, warm=0.5) * 0.12
            place(L, p, t); place(R, p, t)
            arp = tones + [tones[1] + 12, tones[2] + 12]
            for k in range(8):
                note = arp[(k * 2 + ci) % len(arp)] + 12
                s = mallet(midi(note), beat * 1.6) * 0.16
                pan = 0.25 + 0.5 * ((k * 3) % 4) / 3
                place(L, s * (1 - pan), t + k * beat / 2); place(R, s * pan, t + k * beat / 2)
            bs = pad([midi(root - 12)], bar, warm=0.8) * 0.16
            place(L, bs, t); place(R, bs, t)
        elif mood == "serious":
            p = pad([midi(x) for x in tones] + [midi(root - 12)], bar, warm=0.9) * 0.16
            place(L, p * 1.05, t); place(R, p * 0.95, t)
            for k, deg in enumerate([0, 2, 1]):  # slow piano-ish figure
                s = mallet(midi(tones[deg] + 12), beat * 3) * 0.09
                place(L, s * 0.6, t + k * beat * 1.33); place(R, s * 0.4, t + k * beat * 1.33)
            if ci % 2 == 0:
                tp = timpani(midi(root - 12), 1.6) * 0.18
                place(L, tp, t); place(R, tp, t)
        else:  # tense
            p = pad([midi(x) for x in tones], bar, warm=0.9) * 0.12
            place(L, p, t); place(R, p, t)
            for k in range(8):
                s = pluck(midi(root), beat * 0.45, rng, bright=0.3) * 0.18
                place(L, s, t + k * beat / 2); place(R, s * 0.8, t + k * beat / 2)
                tk = noise_hit(0.03, rng) * 0.02
                place(L, tk * 0.5, t + k * beat / 2 + beat / 4); place(R, tk, t + k * beat / 2 + beat / 4)
        t += bar
        ci += 1
    out = np.stack([L, R], axis=1)[: int(seconds * SR)]
    # gentle fades and normalise to about -18 dBFS peak-ish (mix.sh sets the final level)
    f = min(int(1.5 * SR), len(out) // 4)
    out[:int(0.4 * SR)] *= np.linspace(0, 1, int(0.4 * SR))[:, None][:len(out)]
    out[-f:] *= np.linspace(1, 0, f)[:, None]
    out /= max(1e-9, np.abs(out).max())
    return (out * 0.5).astype(np.float32)


def main():
    a = sys.argv[1:]
    opt = lambda k, d: a[a.index("--" + k) + 1] if "--" + k in a else d  # noqa: E731
    out, secs = a[0], float(a[1])
    import soundfile as sf
    sf.write(out, make(secs, opt("mood", "playful"), int(opt("seed", "1")), float(opt("bpm", "0")) or None), SR)
    print("wrote", out, secs, "s", opt("mood", "playful"))


if __name__ == "__main__":
    main()
