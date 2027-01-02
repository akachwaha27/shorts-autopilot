# Real-sound layer for "How did 1 stick make a chicken walk like a dino?" (Halftone Dossier Short).
# Library recordings from the stickman-video-director bundle (Kenney impacts/RPG, OwlishMedia camera + Velcro, eXpl0it3r
# applause: all CC0) and "Sneaky Snitch" Kevin MacLeod (CC BY 4.0), placed on the spotted actions (sound.md) by their
# loud onset, trimmed to their loudest part and levelled by their loudest 0.25 s. A chicken's cluck has no recording
# here, so it is synthesized: short voiced "buk" bursts (a glottal pulse train at ~450-650 Hz through two formant
# bandpasses, fast pitch drop) and a rising "ba-GAWK" squawk. Writes foley.wav and music.wav (48 kHz stereo).
# usage: python3 sound.py <workdir>
import json, os, subprocess, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
D = sys.argv[1]; SR = 48000
P = json.load(open(f'{D}/phrases.json'))
DUR = round(P[-1]['e'] + 0.65, 2); N = int(DUR * SR)
def w(i, word, n=0): return [q[1] for q in P[i]['words'] if q[0] == word][n]
CUT = dict(kit=P[1]['s'] - 0.12, tease=P[2]['s'] - 0.1, reason=P[3]['s'] - 0.15, dinos=P[4]['s'] - 0.12, front=P[5]['s'] - 0.1, trex=P[6]['s'] - 0.15,
           chile=P[7]['s'] - 0.15, grow=P[8]['s'] - 0.12, swing=P[9]['s'] - 0.08, dino=P[10]['s'] - 0.15, twist=P[11]['s'] - 0.15, weight=P[12]['s'] - 0.12,
           nodino=P[13]['s'] - 0.12, behind=P[14]['s'] - 0.12, ig=P[15]['s'] - 0.15, next=P[16]['s'] - 0.15, loop=DUR - 0.55)
rng = np.random.default_rng(5); _c = {}
def load(name):
    if name not in _c:
        raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', f'{D}/lib/{name}', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
        _c[name] = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    return _c[name].copy()
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x, axis=0)
def onset(a, thr=0.1): m = np.abs(a).max(1); return int(np.argmax(m > thr * m.max()))
def loudest(a, sec):  # keep the loudest `sec` seconds of a long recording
    n = int(sec * SR)
    if len(a) <= n: return a
    e = np.convolve((a ** 2).mean(1), np.ones(int(0.05 * SR)), 'same'); k = int(np.argmax(e)); s = max(0, min(len(a) - n, k - n // 4)); return a[s:s + n]
OUT = np.zeros((N, 2)); SPOT = []
BOOST = json.load(open(f'{D}/boost.json')) if os.path.exists(f'{D}/boost.json') else {}
def put(a, t, db=0.0, pan=0.0, trim=None, fade=0.03, note='', fin=0.0):
    if trim and len(a) > trim * SR * 1.5: a = loudest(a, trim)
    a = a[onset(a):].copy()
    if trim: a = a[: int(trim * SR)]
    nf = max(1, min(len(a) - 1, int(fade * SR))); a[-nf:] *= np.linspace(1, 0, nf)[:, None]
    if fin: ni = int(fin * SR); a[:ni] *= np.linspace(0, 1, ni)[:, None]
    win = min(len(a), int(0.25 * SR)); r = max(np.sqrt((a[k:k + win] ** 2).mean()) for k in range(0, max(1, len(a) - win + 1), max(1, win // 4)))
    a *= (0.12 / max(r, 1e-5)) * 10 ** ((db + BOOST.get(note, 0)) / 20)
    a[:, 0] *= min(1, 1 - pan); a[:, 1] *= min(1, 1 + pan)
    s = int(max(0, t) * SR); e = min(N, s + len(a))
    if e > s: OUT[s:e] += a[: e - s]
    SPOT.append((round(t, 2), note))
def cluck(kind='buk'):
    out = []
    specs = {'buk': [(0.09, 620, 470)], 'bukbuk': [(0.08, 640, 480), (0.08, 600, 450)], 'bagawk': [(0.07, 520, 480), (0.28, 700, 980)], 'worried': [(0.12, 520, 380), (0.1, 480, 360)]}[kind]
    for d, f0, f1 in specs:
        n = int(d * SR); tt = np.arange(n) / SR; f = f0 + (f1 - f0) * (tt / d); ph = np.cumsum(f) / SR
        src = ((ph % 1.0) < 0.18).astype(float) - 0.18 + 0.15 * rng.standard_normal(n)
        v = bp(src, 700, 1500) + 0.8 * bp(src, 1900, 3200); env = np.minimum(1, tt / 0.006) * np.exp(-tt / (d * 0.6)); out.append(v * env); out.append(np.zeros(int(0.06 * SR)))
    x = np.concatenate(out); x /= np.abs(x).max() + 1e-9; return np.stack([x, x], 1)
steps = [load(f'step{i}.ogg') for i in range(5)]
def walk(t0, t1, cyc, db=-9, pan=0.0, note='claws on the floor'):
    per = 0.5 / cyc; t = t0 + 0.05; i = 0
    while t < t1 - 0.05: put(steps[i % 5], t, db, pan, note=note + (' (key)' if i == 0 else '')); t += per; i += 1
# --- spotted actions (see sound.md) ---
put(cluck('bukbuk'), 0.05, -2, 0.2, note='chicken buk-buk (frame 0)')
walk(0.0, CUT['kit'], 0.9, note='hook: claws stepping in place')
put(load('shutter.wav'), w(0, 'butt') - 0.06, -1, note='mugshot camera shutter on butt')
put(load('place.ogg'), CUT['kit'] + 0.2, 0, note='case folder slaps on the desk')
put(load('woodl.ogg'), w(1, 'stick') - 0.12, -3, note='wooden stick set down')
put(load('velcro.wav'), w(1, 'coat') - 0.05, 0, trim=0.7, note='Velcro coat RRRIP')
put(load('flip.ogg'), CUT['tease'] + 0.05, -3, note='case 2 page')
put(cluck('bagawk'), CUT['reason'] + 0.1, -1, -0.2, note='chicken ba-GAWK (the reason?)')
walk(CUT['dinos'], CUT['front'], 0.8, -12, 0.3, note='dinos: small chicken steps')
put(load('woodm.ogg'), w(4, 'heavy') - 0.02, -2, note='rex tail hits the floor')
walk(CUT['front'], CUT['trex'], 0.75, note='front: knee walk')
put(load('woodm.ogg'), w(6, 'balance') + 0.15, -4, note='fulcrum settles')
put(load('woodl.ogg'), w(7, 'chile') - 0.1, -3, note='map pin drops')
put(cluck('buk'), w(7, 'tail') - 0.05, -4, 0.2, note='chick peep-buk')
walk(CUT['dino'], CUT['twist'], 0.7, -7, note='dino walk: big hip steps')
put(load('shutter.wav'), w(10, 'dinosaurs') - 0.05, -2, note='flash on DINO WALK')
put(load('place.ogg'), CUT['twist'] + 0.05, 1, note='CASE 2 folder slides in')
put(load('woodm.ogg'), w(12, 'weight') - 0.1, -3, note='scale clunks level')
walk(w(12, 'right') - 0.15, CUT['behind'], 0.75, -9, note='lead chicken knee walk')
put(load('flip.ogg'), CUT['nodino'] + 0.05, -2, note='redaction bar rips off')
put(cluck('worried'), w(13, 'dino') + 0.25, -3, note='worried chicken')
put(cluck('buk'), w(14, 'behind') + 0.1, -5, 0.3, note='happy buk (behind)')
put(load('applause.wav'), w(15, 'won') - 0.1, -4, trim=3.0, fade=0.6, fin=0.15, note='Ig Nobel applause')
put(load('shutter.wav'), w(15, 'prize') - 0.05, -3, note='prize photo flash')
put(cluck('bagawk'), w(15, 'prize') + 0.35, -4, note='proud ba-GAWK')
put(cluck('bukbuk'), CUT['loop'] + 0.05, -4, 0.2, note='loop: buk-buk into frame 0')
pk = np.abs(OUT).max(); OUT *= min(1.0, 0.9 / max(pk, 1e-9)) if pk > 0.9 else 1.0
sf.write(f'{D}/foley.wav', OUT.astype(np.float32), SR)
# --- music: Sneaky Snitch, cut to silence before the twist and the NO DINO WALK reveal, lifted after; faded at the end ---
m = load('music.mp3')[int(0.3 * SR):][:N]
if len(m) < N: m = np.concatenate([m, np.zeros((N - len(m), 2))])
g = np.ones(N); tt = np.arange(N) / SR
def ramp(a, b, v0, v1): s, e = int(a * SR), int(b * SR); g[s:e] = np.linspace(v0, v1, e - s)
def hold(a, b, v): g[int(a * SR):int(b * SR)] = v
ramp(P[11]['s'] - 0.9, P[11]['s'] - 0.6, 1, 0); hold(P[11]['s'] - 0.6, CUT['weight'], 0); ramp(CUT['weight'], CUT['weight'] + 0.4, 0, 0.8)
ramp(w(13, 'walk'), w(13, 'walk') + 0.6, 0.8, 1.0)  # one silence only (before the twist); lift after the reveal
hold(CUT['dino'], CUT['twist'] - 0.9, 1.25); ramp(DUR - 0.8, DUR, 1, 0)
m *= g[:, None]; sf.write(f'{D}/music.wav', m.astype(np.float32), SR)
json.dump(SPOT, open(f'{D}/spot.json', 'w'), indent=0)
print('foley', len(SPOT), 'events; music shaped;', DUR, 's')
