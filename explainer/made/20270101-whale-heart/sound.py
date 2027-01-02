# Real-sound layer for "Why does a whale's heart beat twice a minute?" (Data Storytelling Short).
# Library recordings from the stickman-video-director bundle (Rubberduck water, Kenney, artisticdude: CC0) and
# "Investigations" Kevin MacLeod (CC BY 4.0), placed on the spotted actions (sound.md) by their loud onset and levelled
# by their loudest 0.25 s. A whale's heartbeat has no recording here, so it is synthesized as a low, muffled lub-dub
# (two damped sine thumps, 0.14 s apart, under a soft body-noise knock), timed to the beats drawn on screen.
# Writes foley.wav and music.wav (48 kHz stereo).  usage: python3 sound.py <workdir>
import json, math, os, subprocess, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
D = sys.argv[1]; SR = 48000
P = json.load(open(f'{D}/phrases.json'))
DUR = min(59.9, round(P[-1]['e'] + 1.0, 2)); N = int(DUR * SR)
PAN = 0.36; T = [None] + [P[i]['s'] - PAN + 0.04 for i in range(1, len(P))]
def w(i, word, n=0): return [q[1] for q in P[i]['words'] if q[0] == word][n]
SEL = {x['id']: f'{D}/lib/' + x['path'] for x in json.load(open(f'{D}/lib/audio-selection.json'))['assets']}
rng = np.random.default_rng(11)
_c = {}
def load(i):
    if i not in _c:
        raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', SEL[i], '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
        _c[i] = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    return _c[i].copy()
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x, axis=0)
def heartbeat(big=1.0):
    n = int(0.5 * SR); tt = np.arange(n) / SR; out = np.zeros(n)
    for d, f, a in [(0.0, 52, 1.0), (0.14, 44, 0.7)]:
        k = tt - d; m = k >= 0
        out[m] += a * np.sin(2 * np.pi * f * k[m] * (1 + 0.6 * np.exp(-k[m] * 30))) * np.exp(-k[m] * 16) * (1 - np.exp(-k[m] * 600))
        knock = rng.standard_normal(n) * np.exp(-np.clip(k, 0, None) * 60) * m
        out += 0.25 * a * lp(knock, 300)
    out *= big; out /= np.abs(out).max() + 1e-9
    return np.stack([out, out], 1)
def onset(a, thr=0.1):
    m = np.abs(a).max(1); return int(np.argmax(m > thr * m.max()))
OUT = np.zeros((N, 2)); SPOT = []
BOOST = json.load(open(f'{D}/boost.json')) if os.path.exists(f'{D}/boost.json') else {}
def put(a, t, db=0.0, pan=0.0, trim=None, fade=0.03, note='', loop=None):
    a = a[onset(a):].copy()
    if loop: a = np.tile(a, (int(loop * SR / len(a)) + 1, 1))[: int(loop * SR)]
    if trim: a = a[: int(trim * SR)]
    nf = max(1, min(len(a) - 1, int(fade * SR))); a[-nf:] *= np.linspace(1, 0, nf)[:, None]
    if loop: nf2 = int(0.25 * SR); a[:nf2] *= np.linspace(0, 1, nf2)[:, None]
    win = min(len(a), int(0.25 * SR)); r = max(np.sqrt((a[k:k + win] ** 2).mean()) for k in range(0, max(1, len(a) - win + 1), max(1, win // 4)))
    a *= (0.12 / max(r, 1e-5)) * 10 ** ((db + BOOST.get(note, 0)) / 20)
    a[:, 0] *= min(1, 1 - pan); a[:, 1] *= min(1, 1 + pan)
    s = int(max(0, t) * SR); e = min(N, s + len(a))
    if e > s: OUT[s:e] += a[: e - s]
    SPOT.append((round(t, 2), note))
def thump(t, db=0.0, note='heartbeat'): put(heartbeat(), t, db, note=note)

# the chart's beats, same model as story.js (hr(m) integrated, 0.002-minute steps)
def clamp(x, a=0, b=1): return max(a, min(b, x))
def lerp(a, b, t): return a + (b - a) * t
def ss(t): t = clamp(t); return t * t * (3 - 2 * t)
def seg(t, a, b): return clamp((t - a) / (b - a))
def hr(m):
    if m < 0.4: return lerp(30, 12, m / 0.4)
    if m < 2.4: return lerp(12, 5, (m - 0.4) / 2.0)
    if m < 3.0: return lerp(5, 4, (m - 2.4) / 0.6)
    if m < 4.6: return 2
    if m < 5.0: return lerp(2, 4, (m - 4.6) / 0.4)
    if m < 6.4:
        u = (m - 5) / 1.4; return 4 + 6 * max(0, math.sin(u * math.pi * 2)) * (1 if u < 0.55 else 0.6)
    if m < 8.4: return lerp(4, 6, (m - 6.4) / 2)
    if m < 9.1: return lerp(6, 37, (m - 8.4) / 0.7)
    return lerp(37, 30, clamp((m - 9.1) / 1.5))
BEATM = []; acc = 0.2; m = 0.0
while m < 10.5:
    acc += hr(m) * 0.002
    if acc >= 1: acc -= 1; BEATM.append(m)
    m += 0.002
def chart_thumps(t0, t1, mfun, db, note, gap=0.18):
    last = -9; ts = np.arange(t0, t1, 1 / 240)
    for a, b in zip(ts[:-1], ts[1:]):
        ma, mb = mfun(a), mfun(b)
        if any(ma < x <= mb for x in BEATM) and b - last > gap: thump(b, db, note); last = b

# pans
for i in range(2, len(P)):
    if i not in (9, 11, 12, 17): put(load('artisticdude-swishes-swish-1'), T[i] - 0.02, -8, note='camera pan')
# 0 hook: the whale heart beats at 0.02 s and on 'two'
thump(0.02, 0, 'whale heartbeat (frame 0)'); thump(w(1, 'two') - 0.02, 3, 'whale heartbeat on TWO')
put(load('rubberduck-water-40-loop-bubbles-02'), 0.0, -16, loop=T[2], fade=0.3, note='underwater bubbles (hook)')
# 1 bigger
put(load('kenney-interface-click-002'), w(2, 'bigger'), -4, note='? pops')
thump(w(2, 'heart'), -4, 'heartbeat (that heart)')
# 2 weight: the heart lands on the scale, needle swings
put(load('kenney-impact-impact-wood-heavy-000'), T[3] + 0.08, -2, note='heart on the scale')
put(load('kenney-impact-impact-wood-heavy-000'), w(3, 'hundred') + 0.05, -6, note='needle settles at 400')
# 3 map
put(load('kenney-rpg-book-flip1'), T[4] + 0.05, -4, note='map page')
put(load('rubberduck-general-100-2-sfx100v2-loop-water-02'), w(4, 'scientists') - 0.2, -14, loop=2.4, fade=0.4, note='boat on the bay')
# 4 kit: suction cups pop on one by one, pole slides out
for i in range(4): put(load('kenney-interface-click-002'), w(5, 'four') - 0.1 + i * 0.2 + 0.08, -2, pan=-0.3 + 0.2 * i, note=f'suction cup {i + 1}')
put(load('kenney-rpg-cloth1'), w(5, 'twentyfoot') - 0.25, -2, note='pole slides out')
# 5 first try: tag thunks onto the whale
put(load('kenney-impact-impact-punch-heavy-000'), w(6, 'first') + 0.15, -2, note='tag sticks (thunk)')
put(load('rubberduck-water-40-splash-01'), T[6] + 0.05, -8, note='water slap by the boat')
# 6 dive
put(load('rubberduck-water-40-splash-05'), w(7, 'dove') - 0.3, 0, note='whale dives (splash)')
put(load('rubberduck-water-40-loop-bubbles-02'), T[7] + 0.2, -12, loop=T[12] - T[7] - 0.2, fade=0.4, note='underwater bubbles (dive)')
# 7 slow: thumps as the chart draws each beat
chart_thumps(T[8], T[9], lambda t: lerp(0.2, 3.0, ss(seg(t, T[8], T[9] - 0.2))), -4, 'chart heartbeat (slowing)')
# 8 record low: silence, then the single beat
tT = w(9, 'two')
thump(tT - 0.03, 4, 'THE beat (record low)'); put(load('kenney-impact-impact-punch-heavy-000'), tT - 0.03, -8, note='record low hit')
# 9-10 heart
thump(T[10] + 0.05, -2, 'heartbeat (how)')
thump(w(11, 'stretchy') - 0.05, -2, 'heartbeat (artery fills)')
put(load('rubberduck-general-100-2-sfx100v2-air-02'), w(11, 'balloon') - 0.1, -4, trim=1.4, fade=0.4, note='balloon lets air go')
# 11 lunge
tL = w(12, 'lunged')
put(load('rubberduck-water-40-splash-05'), tL - 0.08, 2, note='lunge (water rush)'); put(load('rubberduck-water-40-bubble-01'), tL + 0.35, -2, note='gulp')
t = w(12, 'sped') - 0.15
while t < T[13]: thump(t, -6, 'fast heartbeats (lunge)'); t += 0.32
# 12 surface: chart beats speed up, then the spout
chart_thumps(T[13], T[14], lambda t: lerp(8.3, 9.15, ss(seg(t, T[13], w(13, 'thirtyseven') + 0.1))), -7, 'chart heartbeat (surface)', gap=0.12)
put(load('rubberduck-general-100-2-sfx100v2-air-02'), w(13, 'surface') + 0.2, -6, trim=1.0, fade=0.3, note='blowhole spout')
# 14 bigger whale: the NEEDED bar is crossed out
put(load('kenney-impact-impact-punch-heavy-000'), w(15, 'not') - 0.05, 0, note='X on NEEDED')
# 15 thirty seconds: first and next beat
thump(T[16] + 0.1, -4, 'beat (30 s start)'); thump(w(16, 'beats') + 0.1, -2, 'beat (30 s later)')
# 16 ending = hook layout
thump(T[17] + 0.9, -2, 'whale heartbeat (loop)')
put(load('rubberduck-water-40-loop-bubbles-02'), T[17], -16, loop=DUR - T[17], fade=0.5, note='underwater bubbles (end)')
sf.write(f'{D}/foley.wav', OUT.astype(np.float32), SR)

# ---- music: Investigations (curious), reacting to the story ----
m = load('bgm-investigations'); m = np.tile(m, (N // len(m) + 1, 1))[:N]
tt = np.arange(N) / SR; env = np.full(N, 1.0)
def segd(a, b, db): env[(tt >= a) & (tt < b)] = 10 ** (db / 20)
segd(T[8], tT - 0.9, -3)                                 # sink under the dive
segd(tT - 0.9, tT + 0.05, -60)                           # silence before the record low
segd(tT + 0.05, T[10], -4)
segd(w(15, 'not') - 0.55, w(15, 'not') - 0.02, -60)      # silence before the twist lands
segd(w(15, 'not') - 0.02, T[17], 1.5)                    # lift after the twist
segd(DUR - 0.7, DUR, -30)
env = sosfilt(butter(2, 6, 'low', fs=SR, output='sos'), env)
sf.write(f'{D}/music.wav', (m * env[:, None]).astype(np.float32), SR)
json.dump(SPOT, open(f'{D}/spots.json', 'w'))
print('foley.wav + music.wav', DUR, len(SPOT), 'spots')
