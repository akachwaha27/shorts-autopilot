#!/usr/bin/env python3
"""Foley synthesised with numpy (no samples): whooshes on cuts, meows, squeaks, thumps, footsteps, taps, bells.
usage: python3 sfx.py effects.wav"""
import sys

import numpy as np
import soundfile as sf

SR, DUR = 48000, 23.4
rng = np.random.default_rng(3)
mix = np.zeros((int(SR * DUR) + SR, 2))


def put(sig, t, gain=1.0, pan=0.0):
    i = int(t * SR)
    n = min(len(sig), len(mix) - i)
    mix[i:i + n, 0] += sig[:n] * gain * (1 - max(0, pan))
    mix[i:i + n, 1] += sig[:n] * gain * (1 + min(0, pan))


def env(n, a=0.01, r=0.1):
    e = np.ones(n)
    a, r = int(a * SR), int(r * SR)
    e[:a] = np.linspace(0, 1, a)
    e[-r:] = np.linspace(1, 0, r)
    return e


def lowpass(x, k):
    y = np.zeros_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc += k * (v - acc)
        y[i] = acc
    return y


def whoosh(d=0.22, up=True):
    n = int(d * SR)
    x = rng.standard_normal(n)
    out = np.zeros(n)
    acc = 0.0
    ks = np.linspace(0.02, 0.35, n) if up else np.linspace(0.35, 0.02, n)
    for i in range(n):
        acc += ks[i] * (x[i] - acc)
        out[i] = acc
    return out * np.sin(np.linspace(0, np.pi, n)) ** 2


def thump(f=70, d=0.25):
    n = int(d * SR)
    t = np.arange(n) / SR
    return np.sin(2 * np.pi * (f * t + 40 * (1 - np.exp(-t * 30)) / 30)) * np.exp(-t * 16) + 0.3 * lowpass(rng.standard_normal(n), 0.1) * np.exp(-t * 40)


def tone(f0, f1, d, harm=(1, 0.5, 0.3, 0.2), vib=0.0, vr=6.0):
    n = int(d * SR)
    t = np.arange(n) / SR
    f = np.linspace(f0, f1, n) * (1 + vib * np.sin(2 * np.pi * vr * t))
    ph = 2 * np.pi * np.cumsum(f) / SR
    return sum(a * np.sin(ph * (i + 1)) for i, a in enumerate(harm))


def meow(d=0.45, base=560):
    n = int(d * SR)
    u = np.linspace(0, 1, n)
    f = base * (0.85 + 0.45 * np.sin(u * np.pi * 0.9) - 0.25 * u)
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = sum(a * np.sin(ph * (i + 1)) for i, a in enumerate((1, 0.8, 0.6, 0.35, 0.2, 0.1)))
    return x * np.sin(u * np.pi) ** 0.7 * (1 + 0.1 * np.sin(2 * np.pi * 28 * u * d))


def squeak(d=0.09, f=2600):
    return tone(f, f * 1.5, d, (1, 0.3)) * env(int(d * SR), 0.005, 0.04)


def click(d=0.03, f=1800):
    n = int(d * SR)
    return (rng.standard_normal(n) * 0.6 + np.sin(2 * np.pi * f * np.arange(n) / SR)) * np.exp(-np.arange(n) / SR * 150)


def bell(f=1760, d=0.9):
    n = int(d * SR)
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t) + 0.25 * np.sin(2 * np.pi * f * 5.4 * t)) * np.exp(-t * 5)


def pop(f=500):
    return tone(f, f * 2.2, 0.07, (1, 0.2)) * env(int(0.07 * SR), 0.004, 0.03)


def boing(d=0.35):
    n = int(d * SR)
    t = np.arange(n) / SR
    return np.sin(2 * np.pi * (180 + 240 * t / d) * t * (1 + 0.08 * np.sin(2 * np.pi * 22 * t))) * np.exp(-t * 6)


def crunch(d=0.1):
    n = int(d * SR)
    x = rng.standard_normal(n) * (rng.random(n) > 0.6)
    return lowpass(x, 0.5) * env(n, 0.005, 0.05)


def buzz(d=0.3, f=110):
    n = int(d * SR)
    t = np.arange(n) / SR
    return np.sign(np.sin(2 * np.pi * f * t)) * 0.5 * env(n, 0.01, 0.05)


def chirp(f=3200):
    return np.concatenate([tone(f, f * 1.25, 0.06, (1, 0.2)) * env(int(0.06 * SR), 0.01, 0.02), np.zeros(int(0.04 * SR))] * 3)


CUTS = [1.15, 2.20, 3.35, 4.60, 5.85, 6.95, 7.95, 8.78, 9.85, 10.62, 11.60, 12.66, 13.82, 15.05, 16.00, 17.00, 17.82, 18.85, 19.95, 21.18, 22.12]
for i, c in enumerate(CUTS):
    put(whoosh(0.2, i % 2 == 0), c - 0.1, 0.35, pan=0.3 if i % 2 else -0.3)
put(meow(0.4, 520), 0.05, 0.5)
put(squeak(), 1.3, 0.4)
put(whoosh(0.3), 2.25, 0.6)
put(bell(2600, 0.4), 2.62, 0.4)
put(whoosh(0.25, False), 4.08, 0.9)
put(thump(90), 4.3, 1.0)
for k in range(12):
    put(click(0.02, 2400), 3.4 + k * 0.09, 0.25, pan=0.5 - k * 0.08)
    put(click(0.02, 2400), 4.65 + k * 0.1, 0.3, pan=0.5 - k * 0.08)
put(squeak(), 4.9, 0.5)
put(squeak(0.07, 3000), 5.3, 0.4)
put(buzz(), 6.3, 0.35)
put(pop(260), 7.12, 0.7)
n = int(1.7 * SR)
put(np.sin(2 * np.pi * 60 * np.arange(n) / SR) * 0.4 * env(n, 0.3, 0.2), 7.2, 0.5)
for t in (8.02, 8.26, 8.5):
    put(crunch(), t, 0.8)
put(pop(700), 8.2, 0.5)
for t in (8.9, 9.6, 10.3, 10.9, 11.7, 12.3, 15.2, 16.2, 17.2):
    put(chirp(3000 + 600 * rng.random()), t, 0.18, pan=rng.uniform(-0.6, 0.6))
for k in range(9):
    put(thump(140, 0.08), 8.8 + k * 0.2, 0.25)
put(thump(120, 0.12), 11.17, 0.6)
put(meow(0.22, 950), 11.3, 0.45)
put(boing(), 11.9, 0.6)
put(thump(100, 0.15), 12.22, 0.7)
put(meow(0.2, 1050), 12.35, 0.4)
for t in (12.78, 13.28):
    put(click(0.04, 1200), t, 0.7)
put(pop(420), 13.95, 0.5)
put(pop(520), 14.03, 0.5)
put(pop(700), 14.15, 0.8)
put(tone(196, 147, 0.7, (1, 0.6, 0.4, 0.3), vib=0.02) * env(int(0.7 * SR), 0.03, 0.2), 15.15, 0.3)
put(whoosh(0.3), 16.1, 0.8)
put(thump(60, 0.35), 16.5, 1.1)
put(squeak(), 16.75, 0.45)
put(click(0.05, 700), 17.28, 0.9)
put(thump(160, 0.1), 17.28, 0.5)
for k in range(3):
    put(click(0.015, 3000), 17.9 + k * 0.25, 0.3)
put(pop(600), 18.3, 0.5)
put(pop(900), 18.6, 0.6)
put(tone(900, 1500, 0.18, (1, 0.5, 0.3)) * env(int(0.18 * SR), 0.005, 0.08), 18.97, 0.6)
put(thump(80, 0.2), 19.0, 0.8)
put(squeak(), 19.15, 0.4)
put(whoosh(0.2), 20.35, 0.5)
put(bell(1760, 1.0), 20.55, 0.7)
put(bell(2637, 0.8), 20.63, 0.4)
for t in (21.28, 21.68):
    put(click(0.04, 1500), t, 0.7)
put(meow(0.45, 560), 22.3, 0.5)
mix = mix[: int(SR * DUR)]
mix /= max(1e-9, np.abs(mix).max()) / 0.8
sf.write(sys.argv[1], mix, SR)
print("wrote", sys.argv[1])
