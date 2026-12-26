# Real-sound layer for "Crack your knuckles? One doctor bet his left hand on it." (Data Storytelling Short).
# Library recordings from the stickman-video-director bundle (CC0 SFX + "Jaunty Gumption" Kevin MacLeod CC BY 4.0),
# placed on the spotted actions (sound.md) by their loud onset and levelled by their loudest 0.25 s; the knuckle crack
# itself has no recording, so it is synthesized as tiny dry cavitation clicks (modelled on a real joint pop) layered
# with a pitched-up wood tap. Writes foley.wav and music.wav (48 kHz stereo).  usage: python3 sound.py <workdir>
import json, os, subprocess, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
D = sys.argv[1]; SR = 48000
P = json.load(open(f'{D}/phrases.json'))
DUR = min(59.9, round(P[-1]['e'] + 1.0, 2)); N = int(DUR * SR)
PAN = 0.36; T = [None] + [P[i]['s'] - PAN + 0.04 for i in range(1, len(P))]
def w(i, word, n=0): return [q[1] for q in P[i]['words'] if q[0] == word][n]
SEL = {x['id']: f'{D}/lib/' + x['path'] for x in json.load(open(f'{D}/lib/audio-selection.json'))['assets']}
rng = np.random.default_rng(7)
_c = {}
def load(i, semis=0):
    k = (i, semis)
    if k not in _c:
        raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', SEL[i], '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
        a = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
        if semis: a = resample_poly(a, 1000, int(round(1000 * 2 ** (semis / 12))), axis=0)
        _c[k] = a
    return _c[k].copy()
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
def knuckle(n=1):  # a joint pop: 1-3 tiny dry clicks 15-25 ms apart, bright, very short
    out = np.zeros(int(0.12 * SR))
    for k, d in enumerate([0, 0.019, 0.043][:n]):
        i = int(d * SR); m = 240; out[i:i + m] += rng.standard_normal(m) * np.exp(-np.arange(m) / 28) * (1 - 0.2 * k)
    x = bp(out, 1200, 6500); x /= np.abs(x).max() + 1e-9
    return np.stack([x, x], 1)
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
def crack(t, db=0.0, pan=0.0, note='knuckle crack', n=2):
    put(knuckle(n), t, db, pan, note=note); put(load('kenney-impact-footstep-wood-001', 9), t, db - 12, pan, note=note + ' (wood layer)')

# hook, years and ending: the left hand's fingers pop in a loop (same clock as pair() in story.js)
def pair_pops(t0, t1, db=-2):
    for i in range(4):
        for n in range(-1, 40):
            t = (0.3 - i * 0.23 + 1.6 * n) / 0.9
            if t0 <= t < t1: crack(t, db, pan=-0.35, n=1 + (i % 2), note='left hand pops (loop)')
pair_pops(0.0, T[1]); pair_pops(T[13], T[14] - 0.9); pair_pops(T[17], DUR - 0.2)
for i in range(1, len(P)):
    if i not in (6, 9, 14, 17): put(load('artisticdude-swishes-swish-1'), T[i] - 0.02, -8, note='camera pan')
put(load('kenney-rpg-book-flip1'), T[1] + 0.05, -4, note='quote card pinned')
put(load('kenney-rpg-book-flip1'), T[2] + 0.05, -4, note='notebook page')
tT = w(3, 'twice')
for k in (0, 0.4):
    for i in range(4): crack(tT - 0.05 + k + (0.15 + 0.1 * i) / 2.2, 0, pan=-0.2 + 0.13 * i, n=1, note='left hand cracks twice')
put(load('kenney-impact-impact-wood-heavy-000'), w(4, 'control'), 2, note='CONTROL stamp')
crack(w(6, 'pop') - 0.05, 4, n=3, note='POP (close-up)')
put(load('kenney-rpg-cloth1'), w(8, 'pull'), -2, note='bones pulled apart (stretch)')
put(load('rubberduck-water-40-loop-bubbles-1'), T[7], -12, loop=T[9] - T[7], fade=0.3, note='joint fluid')
tO = w(9, 'opens')
put(load('rubberduck-water-40-bubble-01'), tO - 0.06, 2, note='bubble opens')
crack(tO - 0.05, 2, n=2, note='bubble opens (crack)'); put(load('kenney-impact-impact-punch-heavy-000'), tO - 0.04, -4, note='bubble opens (hit)')
for n in range(0, 40):
    t = (n + 0.55) / 1.2
    if T[10] + 0.4 < t < T[11] - 0.2: put(load('rubberduck-water-40-bubble-02'), t, -10, note='debate bubble pops')
    t2 = (n + 0.6) / 0.9
    if T[11] < t2 < T[12] - 0.1: put(load('rubberduck-water-40-bubble-03'), t2, -6, note='POPPING panel pop')
put(load('rubberduck-water-40-bubble-02'), w(12, 'partial') - 0.1, -4, note='bubble partly collapses')
put(load('kenney-impact-impact-wood-heavy-000'), w(14, 'no'), 3, note='NO ARTHRITIS stamp'); put(load('kenney-impact-impact-punch-heavy-000'), w(14, 'no'), -6, note='NO ARTHRITIS stamp (hit)')
put(load('kenney-impact-impact-metal-light-000'), T[15] + 0.1, -2, note='medal swings in')
t0, t1 = w(16, 'twenty') - 1.0, w(16, 'twenty') + 0.15
for k in range(int((t1 - t0) / 0.25)): put(load('kenney-interface-tick-001'), t0 + k * 0.25, -8, note='clock ticks')
crack(w(16, 'again') - 0.2, 2, n=2, note='ready: knuckle cracks again')
sf.write(f'{D}/foley.wav', OUT.astype(np.float32), SR)

# ---- music: Jaunty Gumption, reacting to the story ----
m = load('bgm-jaunty-gumption'); m = np.tile(m, (N // len(m) + 1, 1))[:N]
t = np.arange(N) / SR; env = np.full(N, 1.0)
def segd(a, b, db): env[(t >= a) & (t < b)] = 10 ** (db / 20)
segd(tO - 0.7, tO + 0.05, -60)                       # a beat of silence before the bubble opens
segd(T[7], T[12], -2)                                  # sit back under the science
segd(w(14, 'no') - 0.9, w(14, 'no') + 0.5, -60)       # silence before and on the verdict
segd(w(14, 'no') + 0.5, T[16], 1.5)                    # lift after the payoff
segd(DUR - 0.8, DUR, -30)
env = sosfilt(butter(2, 6, 'low', fs=SR, output='sos'), env)
sf.write(f'{D}/music.wav', (m * env[:, None]).astype(np.float32), SR)
json.dump(SPOT, open(f'{D}/spots.json', 'w'))
print('foley.wav + music.wav', DUR, len(SPOT), 'spots')
