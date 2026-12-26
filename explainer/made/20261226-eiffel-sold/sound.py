# Real-sound layer for "How Did a Con Man Sell the Eiffel Tower?" (Claymation Short).
# Library recordings from the stickman-video-director bundle (Kenney CC0 foley + "Investigations" Kevin MacLeod CC BY 4.0),
# placed on the spotted actions (sound.md) by their loud onset and levelled by their loudest 0.25 s, then summed with the
# harness kit effects (effects_vo.wav) into effects_all.wav. music.wav = Investigations, cut to the film with a 1 s
# silence before the mid-point reveal ("convinced") and a lift after it.   usage: python3 sound.py <workdir> <libroot>
import json, os, subprocess, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
D, LIB = sys.argv[1], sys.argv[2]; SR = 48000
P = json.load(open(f'{D}/phrases.json'))
DUR = round(P[-1]['e'] + 1.0, 2); N = int(DUR * SR)
def w(i, word, n=0): return [q[1] for q in P[i]['words'] if q[0] == word][n]
F = {
  'flip': 'audio/kenney-rpg/bookFlip1.ogg', 'place': 'audio/kenney-rpg/bookPlace1.ogg', 'coins': 'audio/kenney-rpg/handleCoins.ogg',
  'coins2': 'audio/kenney-rpg/handleCoins2.ogg', 'cloth': 'audio/kenney-rpg/cloth1.ogg', 'belt': 'audio/kenney-rpg/clothBelt.ogg',
  'door': 'audio/kenney-rpg/doorClose_1.ogg', 'mheavy': 'audio/kenney-impact/impactMetal_heavy_000.ogg',
  'mheavy2': 'audio/kenney-impact/impactMetal_heavy_002.ogg', 'mlight': 'audio/kenney-impact/impactMetal_light_000.ogg',
  'music': 'audio/music/bgm-investigations.mp3',
}
def load(k, semis=0):
    raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', f'{LIB}/{F[k]}', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    if semis: a = resample_poly(a, 1000, int(round(1000 * 2 ** (semis / 12))), axis=0)
    return a
def onset(a, thr=0.1): m = np.abs(a).max(1); return int(np.argmax(m > thr * m.max()))
def loud(a):  # loudest 0.25 s RMS in dB
    n = int(0.25 * SR); m = (a ** 2).mean(1)
    c = np.convolve(m, np.ones(n) / n, 'valid') if len(m) > n else [m.mean()]
    return 10 * np.log10(max(np.max(c), 1e-12))
OUT = np.zeros((N, 2)); SPOT = []
def put(k, t, db=-16.0, pan=0.0, semis=0, note=''):
    a = load(k, semis); a = a[onset(a):]
    a = a * 10 ** ((db - loud(a)) / 20)
    a[:, 0] *= min(1, 1 - pan); a[:, 1] *= min(1, 1 + pan)
    i = int(t * SR); j = min(N, i + len(a)); OUT[i:j] += a[: j - i]; SPOT.append((round(t, 2), k, note))
CUT_q, CUT_n = P[1]['s'] - 0.05, P[2]['s'] - 0.05
put('flip', 0.02, -18, 0.2, note='deed waved (hook)')
put('place', w(0, 'wasnt') - 0.05, -14, 0.25, note='FAKE stamp hits the deed')
put('door', w(1, 'police') - 0.04, -15, -0.4, note='red X slapped on the police door')
put('flip', w(2, 'read') - 0.06, -16, 0, note='newspaper lifted')
put('coins', w(2, 'costly') - 0.06, -15, 0.3, note='coins stack up (costly)')
put('cloth', w(3, 'posed') - 0.04, -16, 0.2, note='sash drops on him')
put('place', w(3, 'official') - 0.06, -13, -0.3, note='wax seal slams on the letterhead')
put('mlight', w(5, 'scrap') - 0.05, -14, 0, note='model tower hits the table')
put('mheavy', w(5, 'scrap') - 0.03, -13, 0.1, semis=5, note='tower breaks into girders')
put('mheavy2', w(6, 'iron') + 0.14, -5, 0, note='giant girder slams on the pile')
put('mheavy', w(6, 'iron') + 0.16, -7, 0, semis=-4, note='pile shakes')
put('cloth', P[10]['s'] - 0.05, -17, 0, note='pockets turned out')
put('mlight', w(10, 'little') - 0.06 + 0.29, -15, 0.15, semis=9, note='single coin lands and bounces')
put('mlight', w(12, 'crooked') + 0.02, -17, 0, semis=3, note='badge tilts crooked')
put('place', w(12, 'real') - 0.06, -14, 0, note='REAL stamp')
put('coins2', w(13, 'paid') - 0.04, -14, 0, note='stack of notes slides across')
put('place', w(13, 'bribe') - 0.04, -14, 0.2, note='envelope lands on the stack')
put('belt', P[15]['s'] + 0.1, -17, 0, note='bowler pulled over his face')
put('door', w(18, 'alcatraz') + 0.2, -12, 0, note='bars slam (door)')
put('mheavy2', w(18, 'alcatraz') + 0.23, -12, 0, semis=-3, note='bars slam (iron)')
sf.write(f'{D}/foley.wav', OUT.astype(np.float32), SR)
# sum with the kit effects
fx, sr = sf.read(f'{D}/out/effects_vo.wav', always_2d=True)
assert sr == SR, sr
M = max(len(fx), N); ALL = np.zeros((M, 2)); ALL[: len(fx)] += fx; ALL[:N] += OUT
pk = np.abs(ALL).max(); ALL = ALL / max(1, pk / 0.95)
sf.write(f'{D}/effects_all.wav', ALL.astype(np.float32), SR)
# music: Investigations from its start, silence 1 s before the mid-point reveal, back on the hit
mu = load('music')[: N].copy()
if len(mu) < N: mu = np.vstack([mu, np.zeros((N - len(mu), 2))])
t = np.arange(N) / SR; g = np.ones(N)
rv = w(11, 'convinced') - 0.08
g[(t > rv - 1.0) & (t < rv)] = 0.0
ramp = (t > rv - 1.25) & (t <= rv - 1.0); g[ramp] = 1 - (t[ramp] - (rv - 1.25)) / 0.25
g[(t >= rv) & (t < rv + 4)] = 1.3  # lift into the peak
g[t > DUR - 0.6] *= np.clip((DUR - t[t > DUR - 0.6]) / 0.6, 0, 1)
mu *= g[:, None]
sf.write(f'{D}/music.wav', mu.astype(np.float32), SR)
with open(f'{D}/sound.md', 'w') as f:
    f.write('# Sound spot list: "How Did a Con Man Sell the Eiffel Tower?" (Dec 26 2026)\n')
    f.write('Measured by numbers, not heard. Library recordings (Kenney CC0) placed at their loud onset and levelled by their loudest 0.25 s; clay pops, presses, swishes, letter pops, the gendarme whistle (synthesized: a pea-whistle trill at ~3 kHz) and the train chuffs come from the harness kit (scoreSound in story.js). Music: "Investigations" Kevin MacLeod (CC BY 4.0), cut to silence 1 s before the mid-point reveal and lifted after it.\n\n| time (s) | recording | on screen |\n|---|---|---|\n')
    for s in sorted(SPOT): f.write(f'| {s[0]} | {s[1]} | {s[2]} |\n')
print('foley events', len(SPOT), 'dur', DUR)
