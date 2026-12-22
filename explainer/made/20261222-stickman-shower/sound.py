# Sound design for "me vs the shower temperature": every action gets the sound it would really make (recorded CC0 foley from
# the stickman-video-director library; synthesized only where no recording exists, modelled on the real source), a running
# shower under every bathroom shot, and "Fluffing a Duck" that reacts (out on every punchline, a full silence before the blast).
import numpy as np, soundfile as sf, subprocess, json, os
from scipy.signal import butter, sosfilt, resample_poly
SR, DUR = 48000, 44.4
N = int(SR * DUR); L = np.zeros(N); R = np.zeros(N)
_d = json.load(open('lib/audio-selection.json')); SEL = {x['id']: 'lib/' + x['path'] for x in _d['assets']}
SEL.update({k.replace('kenney-impact-impact-', 'k-').replace('bart-squeak-toys-squeak-toy-squeak-toy-', ''): v for k, v in list(SEL.items())})
EVENTS = []
BOOST = json.load(open('boost.json')) if os.path.exists('boost.json') else {}
_cache = {}
def load(i, semis=0, off=0.0, dur=None):
    key = (i, semis, off, dur)
    if key in _cache: return _cache[key]
    raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-ss', str(off)] + (['-t', str(dur)] if dur else []) + ['-i', SEL[i], '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    if semis: k = 2 ** (semis / 12); a = resample_poly(a, 1000, int(round(1000 * k)), axis=0)
    a = a / (np.abs(a).max() + 1e-9); a = a[max(0, int(np.argmax(np.abs(a).max(1) > 0.02)) - 48):]
    _cache[key] = a; return a
def put(a, t, db=0.0, pan=0.0, trim=None, fade=0.02, label=None):
    a = a.copy()
    if trim: a = a[: int(trim * SR)]; f = min(int(fade * SR), len(a)); a[-f:] *= (np.linspace(1, 0, f)[:, None] if a.ndim == 2 else np.linspace(1, 0, f))
    if a.ndim == 1: a = np.stack([a, a], 1)
    db += BOOST.get(label, 0); g = 10 ** (db / 20); i0 = int(t * SR); n = min(len(a), N - i0)
    if n <= 0: return
    L[i0:i0 + n] += a[:n, 0] * g * (1 - max(0, pan)); R[i0:i0 + n] += a[:n, 1] * g * (1 + min(0, pan))
    if label: EVENTS.append((t, label))
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x, axis=0)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x, axis=0)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x, axis=0)
rng = np.random.default_rng(22); nz = lambda n: rng.standard_normal(n)
nrm = lambda s: s / (np.abs(s).max() + 1e-9)
def whoosh(d, f0=350, f1=1600):  # air rushing past a moving object: band-passed noise sweep
    n = int(d * SR); t = np.arange(n) / SR; x = nz(n); out = np.zeros(n); seg = 2400
    for i in range(0, n, seg):
        f = f0 + (f1 - f0) * (i / n); y = bp(x[max(0, i - seg):i + seg], f * 0.6, min(f * 1.6, 20000)); out[i:i + seg] = y[-min(seg, n - i):] if i else y[:seg]
    return nrm(out * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2)
def rush(d):  # something rushing at the camera: rising wide-band air
    n = int(d * SR); t = np.arange(n) / SR; return nrm(whoosh(d, 200, 2400) * (t / d) ** 1.5 + 0.6 * lp(nz(n), 300) * (t / d) ** 2)
def gasp(d=0.45):
    n = int(d * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 900, 2400) * np.minimum(1, t / 0.04) * np.exp(-np.clip(t - 0.2, 0, None) / 0.08))
def crackle(d=0.6):  # water freezing solid: a dense burst of tiny ice fractures, high and glassy, thinning out
    n = int(d * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for _ in range(140):
        i = int(rng.random() ** 2.2 * n * 0.95); m = min(500, n - i); s[i:i + m] += nz(m) * np.exp(-np.arange(m) / rng.uniform(15, 90)) * rng.uniform(.2, 1)
    s = bp(s, 2500, 11000) + 0.3 * bp(s, 800, 2500); return nrm(s)
def sizzle(d=1.0):  # scalding water on skin, cartoon: steam hiss with spitting crackles
    n = int(d * SR); t = np.arange(n) / SR; s = hp(nz(n), 3500) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * t))
    for _ in range(int(60 * d)): i = int(rng.random() * n); m = min(300, n - i); s[i:i + m] += nz(m) * np.exp(-np.arange(m) / 30) * 2
    return nrm(s * np.minimum(1, t / 0.02) * np.minimum(1, (d - t) / 0.15))
def chatter(d=0.9, rate=16):  # teeth chattering: rapid little enamel clicks
    n = int(d * SR); s = np.zeros(n)
    for k in range(int(d * rate)): i = int(k / rate * SR + rng.uniform(0, 400)); m = min(700, n - i); s[i:i + m] += bp(nz(m), 2000, 6000) * np.exp(-np.arange(m) / 60)
    return nrm(s)
def kettle(d=0.7, f0=1900, f1=2600):  # a kettle whistle: a breathy pure tone that rises and wavers, with steam noise under it
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * np.clip(t / d, 0, 1) ** 0.6 + 40 * np.sin(2 * np.pi * 9 * t)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.8 + 0.2 * rng.random(n)) + 0.35 * bp(nz(n), 2000, 6000)
    return nrm(s * np.minimum(1, t / 0.08) * np.minimum(1, (d - t) / 0.05))
def servo(d=0.25, f0=180, f1=420):  # a motor swivelling a metal head: buzzy rising saw through a small speaker
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * t / d; s = 2 * ((np.cumsum(f) / SR) % 1) - 1
    return nrm(bp(s, 300, 3000) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .03))
def sting(notes=(110, 103.8), d=0.38):  # villain "dun-dun": two low brassy notes
    out = []
    for f in notes:
        n = int(d * SR); t = np.arange(n) / SR; s = sum((2 * ((f * k * t) % 1) - 1) / k for k in (1, 2, 3)) ; s = lp(s, 1200) * np.minimum(1, t / .02) * np.exp(-t / .35); out.append(s)
    return nrm(np.concatenate(out))
def choir(d=1.6):  # a tiny heavenly choir: detuned voices singing "aah" on a C major chord
    n = int(d * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for f in (261.6, 329.6, 392.0, 523.3, 659.3):
        for c in (-6, 0, 7): s += 2 * ((f * 2 ** (c / 1200) * t + rng.random() + 0.0025 * np.sin(2 * np.pi * 5.3 * t + c)) % 1) - 1
    s = bp(s, 700, 900) + .7 * bp(s, 1050, 1250) + .25 * bp(s, 2700, 3100); return nrm(s * np.minimum(1, t / .12) * np.minimum(1, (d - t) / .5))
def hum(notes, nd=0.22):  # a happy wordless shower song: one "la" voice (formants 700/1200) per note, with vibrato
    out = []
    for f in notes:
        n = int(nd * SR); t = np.arange(n) / SR; s = 2 * ((np.cumsum(f * (1 + 0.012 * np.sin(2 * np.pi * 5.5 * t))) / SR) % 1) - 1
        s = bp(s, 600, 850) + .6 * bp(s, 1050, 1350) + .2 * bp(s, 2500, 3000); out.append(s * np.minimum(1, t / .03) * np.minimum(1, (nd - t) / .05))
    return nrm(np.concatenate(out))
def riser(d, f0=300, f1=900):  # cartoon slide whistle
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * t / d + 8 * np.sin(2 * np.pi * 6 * t); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .05)
def ring(f, d=0.5):
    n = int(d * SR); t = np.arange(n) / SR; return nrm(sum(g * np.sin(2 * np.pi * f * k * t) * np.exp(-t / (d * q)) for k, g, q in ((1, 1, .4), (2.76, .5, .2), (5.4, .25, .1))))
def flushrush(d=1.2):  # a toilet flush: a low roaring rush of water that swirls (slow filter wobble) and gurgles out
    n = int(d * SR); t = np.arange(n) / SR; s = lp(nz(n), 900) * (1 + 0.5 * np.sin(2 * np.pi * 3 * t)) + 0.4 * bp(nz(n), 900, 3000) * (0.5 + 0.5 * np.sin(2 * np.pi * 5 * t))
    g = np.zeros(n)
    for k in range(9): i = int((0.55 + 0.45 * k / 9) * n) - 1; m = min(2400, n - i); g[i:i + m] += np.sin(2 * np.pi * (180 + 60 * k) * np.arange(m) / SR) * np.exp(-np.arange(m) / 400)
    return nrm(s * np.minimum(1, t / .05) * np.exp(-np.clip(t - .6, 0, None) / .35) + 0.6 * g)
def suck(d=0.5):  # water sucked back up a pipe: a reversed gurgling rush
    return nrm(flushrush(d)[::-1] + 0.5 * whoosh(d, 1400, 300))
def flutter(d=0.5):  # a feather brushing metal: soft fast noise flutter
    n = int(d * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 3000, 9000) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 26 * t))) * np.sin(np.pi * t / d))
def squelch(d=0.25):  # a shampoo pump: wet squelch, a sticky pop
    n = int(d * SR); t = np.arange(n) / SR; return nrm(whoosh(d, 700, 250) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 40 * t))) + np.sin(2 * np.pi * 300 * t) * np.exp(-t / .02))
def sigh(d=0.6):
    n = int(d * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 400, 1800) * np.minimum(1, t / .06) * np.exp(-t / .22))
def rattle(d=0.8, rate=22):  # a door rattling in its frame
    n = int(d * SR); s = np.zeros(n)
    for k in range(int(d * rate)): i = int(k / rate * SR); m = min(1600, n - i); s[i:i + m] += bp(nz(m), 300, 2500) * np.exp(-np.arange(m) / 200) * (1 - k / (d * rate)) ** 0.5
    return nrm(s)
def tik(f=2400):  # a knob turned one notch: a tiny plastic detent click
    n = int(0.08 * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 1500, 8000) * np.exp(-t / .002) * 2 + np.sin(2 * np.pi * f * t) * np.exp(-t / .01))

# ---- the spot list (times match story.js) ----
T1, ICE, CHAT, T2, LAVA, JUMP, CLING, SLIP, DROP, SPLASH, GOG, TOOLS = 1.9, 2.55, 4.1, 5.4, 6.0, 6.4, 6.75, 8.2, 8.35, 8.55, 9.0, 9.5
TICKS, FLK, FROZE2, DSQ, DICE, T3, DHOT, WHIS, DLAUNCH, DLENS = [10.3, 10.52, 10.74, 10.96, 11.18, 11.4], (11.8, 13.2), 13.25, 13.9, 15.4, 16.7, 17.6, (17.8, 18.45), 18.45, 19.45
VILL, BRUSH, T4, SWIV, HIT1, DODGE1, SWIV2, HIT2, DODGE2, TICKLE, TINK, GLD, PUMP = 19.9, (21.3, 21.9), 22.3, 22.9, 23.2, 24.0, 24.3, 24.55, 24.9, (25.9, 26.4), 26.25, 26.7, 28.5
FLUSH, THUNK, INHALE, BLAST, LAUNCH, LENS, SIBIN, DOOR, TURN, SMIRK, TAP, RATTLE, KEYH, SIP = 30.75, (31.6, 32.0, 32.4), 33.0, 33.8, 34.2, 35.1, 35.6, 36.75, 37.6, 38.0, 39.3, 40.2, (40.4, 41.2), 41.9

# the shower itself: recorded running water + a hissing spray layer; loud in the bathroom, muffled behind doors, gone when sucked back
t = np.arange(N) / SR
w = load('rubberduck-general-100-2-sfx100v2-loop-water-01'); w = np.concatenate([w] * (N // len(w) + 2))[:N]
spr = hp(nz(N), 2500) * 0.35; spr = np.stack([spr, spr], 1)
wenv = np.zeros(N)
def wseg(a, b, db): wenv[(t >= a) & (t < b)] = 10 ** (db / 20)
wseg(0, 30.2, -16); wseg(31.4, 32.8, -32); wseg(32.8, INHALE, -16); wseg(BLAST, 35.1, -9); wseg(37.0, 39.3, -34); wseg(39.3, 40.0, -30); wseg(40.0, 42.8, -34); wseg(42.8, DUR, -16)
wenv = lp(wenv, 8); water = (w * 0.8 + spr) * wenv[:, None]
muff = lp(water, 700) ; inside = (t >= 37.0) & (t < 42.8); water[inside] = muff[inside] * 2.2
L += water[:, 0]; R += water[:, 1]

def knobtik(tt, lab, semis=0): put(tik(), tt, 2, label=lab); put(load('kenney-rpg-metal-click', semis=semis), tt, -2); put(load('k-generic-light-000', semis=8), tt, -8)
# 1-5: the first nudge; ICE; chatter; the second nudge
put(load('owlish-home-202-cloth-cloth-01'), 1.55, -12, trim=.3, fade=.1)
knobtik(T1, 'knob tik 1')
put(crackle(0.7), ICE, 4, label='ICE crackle'); put(load('k-glass-heavy-000'), ICE, 0); put(load('k-mining-000', semis=6), ICE, -4); put(whoosh(.3, 2400, 600), ICE - .05, -8)
put(load('k-glass-light-000', semis=-3), 2.95, -6, label='ice settles'); put(load('kenney-rpg-creak2', semis=9), 3.25, -10, trim=.4, fade=.1)
put(chatter(0.85), CHAT, 0, label='teeth chatter'); put(load('k-generic-light-001', semis=4), 4.45, -6, label='pupils slide')
knobtik(T2, 'knob tik 2 (frozen finger)', -2); put(load('k-glass-light-001', semis=4), T2, -4)
# 6-7: LAVA, the leap, the rail, the drop
for dt, i, db in ((0, 'k-glass-heavy-001', 4), (0, 'k-punch-heavy-000', 0), (.04, 'k-glass-heavy-002', 0), (.1, 'k-glass-medium-000', -2), (.18, 'k-glass-light-001', -4)): put(load(i), LAVA + dt, db, label='ice SHATTERS' if dt == 0 and db == 4 else None)
put(sizzle(1.4), LAVA + .02, -2, label='LAVA sizzle'); put(gasp(), LAVA + .05, -4)
put(load('k-soft-heavy-001'), 6.15, -6); put(riser(.35, 400, 1500), JUMP, -6, label='leap (slide whistle up)'); put(load('artisticdude-swishes-swish-2'), JUMP, -2)
put(load('k-metal-heavy-000'), CLING, 0, label='grabs the rail'); put(load('k-metal-light-000', semis=3), CLING + .05, -6)
for k in range(5): put(load('k-metal-light-001', semis=5 + k % 2), 7.45 + k * .12, -12, trim=.1, fade=.04, label='rings jiggle' if k == 0 else None)
put(sizzle(.9), 7.4, -10)
for k in range(4): put(load('kenney-rpg-metal-click', semis=2 + k), SLIP + k * .04, -2, label='rings slip' if k == 0 else None)
put(load('joedeshon-slide-whistle-79671-joedeshon-slide-whistle-down-01'), DROP - .02, -2, trim=.3, fade=.08, label='falls')
put(load('rubberduck-water-40-splash-01'), SPLASH, 4, label='SPLASH'); put(load('rubberduck-water-40-splash-03'), SPLASH + .03, 0); put(load('k-soft-heavy-000'), SPLASH, -2)
# 8-10: goggles, tools, micro ticks, the flicker
put(load('k-punch-heavy-001', semis=10), GOG, -2, label='goggles SNAP'); put(load('ez-boings-bing-02', semis=4), GOG + .01, -8)
put(load('kenney-jingles-jingles-hit02'), TOOLS, -2, label='tools ding'); put(load('k-metal-light-000', semis=7), TOOLS, -6)
for k, tt in enumerate(TICKS): put(tik(2600 + k * 200), tt, -2, label='screw ticks' if k == 0 else None); put(load('kenney-rpg-metal-click', semis=6 + k), tt, -6)
tt = FLK[0]; k = 0
while tt < FLK[1]:
    r = 4 + (tt - FLK[0]) * 9; half = 1 / r
    if k % 2 == 0: put(sizzle(half * .95), tt, -2, label='HOT/COLD flicker' if k == 0 else None)
    else: put(crackle(half * .95), tt, -2)
    put(load('k-generic-light-00%d' % (k % 2), semis=k % 5), tt, -12, trim=.05, fade=.02); tt += half; k += 1
put(crackle(.6), FROZE2, 4, label='frozen again'); put(load('k-glass-heavy-001'), FROZE2, 0)
# 11-15: the rubber duck
put(load('squeak1'), DSQ, 2, label='duck squeak')
put(crackle(.5), DICE, 2, label='duck freezes'); put(load('k-glass-medium-001'), DICE, -2); put(load('squeak5', semis=-6), DICE + .35, -4, trim=.3, fade=.1)
knobtik(T3, 'knob tik 3')
put(sizzle(.8), DHOT, 0, label='duck boils'); put(load('rubberduck-water-40-bubble-01'), DHOT + .1, -4)
put(kettle(WHIS[1] - WHIS[0]), WHIS[0], 0, label='duck WHISTLES like a kettle')
put(load('ez-boings-bung-01'), DLAUNCH, 0, label='duck launches'); put(load('artisticdude-swishes-swish-3'), DLAUNCH, -2); put(load('squeak2', semis=5), DLAUNCH + .03, -4, trim=.25, fade=.06)
put(rush(DLENS - 18.85), 18.85, -2, label='duck flies at the lens')
put(load('k-soft-heavy-002'), DLENS, 4, label='duck SPLAT on lens'); put(load('rubberduck-water-40-splash-02'), DLENS, 0); put(load('squeak3', semis=-3), DLENS + .02, 0); put(load('k-glass-light-000'), DLENS, -4)
# 16-20: the villain shower head
put(sting(), VILL, 0, label='villain sting'); put(load('k-bell-heavy-000', semis=-12), VILL, -6)
put(whoosh(BRUSH[1] - BRUSH[0], 500, 900), BRUSH[0], -6, label='brush reaches'); put(load('kenney-rpg-cloth1'), BRUSH[0], -6)
put(load('k-wood-light-000', semis=4), T4, 0, label='brush nudges knob'); put(tik(), T4, -2)
put(servo(), SWIV, 0, label='head SWIVELS'); put(load('k-metal-medium-000', semis=4), SWIV + .2, -6)
put(crackle(.6), HIT1, 4, label='ICE again'); put(load('k-glass-heavy-002'), HIT1, 0); put(load('rubberduck-water-40-splash-04'), HIT1 - .02, -4)
put(load('artisticdude-swishes-swish-1'), DODGE1, 0, label='dodge right'); put(load('squeak2', semis=8), DODGE1 + .1, -8, trim=.15, fade=.05)
put(servo(.22, 220, 480), SWIV2, -2)
put(sizzle(.65), HIT2, 0, label='LAVA hit'); put(load('k-punch-heavy-000'), HIT2, -4)
for k in range(3): put(load('aeva-boing-boing', semis=4 + k * 2), HIT2 + .1 + k * .22, -8, trim=.2, fade=.06, label='hot hops' if k == 0 else None)
put(load('artisticdude-swishes-swish-4'), DODGE2, 0, label='dodge left'); put(servo(.2, 480, 200), DODGE2 + .08, -4)
# 20-22: the feather; GOLD; the concert
put(flutter(TICKLE[1] - TICKLE[0]), TICKLE[0], -4, label='feather tickle')
put(load('kenney-interface-glass-001'), TINK, 2, label='tink'); put(ring(2093, .6), TINK, -6)
put(choir(1.7), GLD - .05, 0, label='GOLDEN choir'); put(load('kenney-jingles-jingles-hit09'), GLD, -4)
for k in range(8): put(load('rubberduck-water-40-bubble-0%d' % (1 + k % 3), semis=k % 4 * 2), 27.4 + k * .35, -10, label='bubbles' if k == 0 else None)
put(squelch(), PUMP, 0, label='shampoo pump')
put(hum([392, 440, 494, 523, 494, 440, 392, 330, 392], .19), 28.7, -2, label='shower song')
# 23-25: the flush, the pipe, the inhale
put(load('k-plate-medium-000', semis=-4), FLUSH, 0, label='flush lever'); put(load('kenney-rpg-metal-click', semis=-4), FLUSH, -2)
put(flushrush(1.3), FLUSH + .05, 0, label='FLUSH'); put(load('rubberduck-water-40-loop-bubbles-1'), FLUSH + .4, -6, trim=.8, fade=.3)
for k, tt in enumerate(THUNK): put(lp(load('k-metal-heavy-001', semis=-8), 2000), tt, 0 + k * 2, label='pipe DUNK %d' % (k + 1)); put(load('k-wood-medium-000', semis=-6), tt, -4 + k)
put(load('ez-boings-bing-02', semis=-2), 32.9, -6, label='eyes go wide'); put(suck(.45), INHALE - .05, 0, label='shower head inhales')
# 26-27: BLAST and the face at the lens
for dt, i, db in ((0, 'k-punch-heavy-001', 4), (0, 'rubberduck-water-40-splash-05', 4), (.02, 'k-bell-heavy-001', -2), (.05, 'k-metal-heavy-000', -2)): put(load(i, semis=-3 if 'bell' in i else 0), BLAST + dt, db, label='LAVA BLAST' if dt == 0 and 'punch' in i else None)
put(sizzle(1.3), BLAST, 0); put(lp(nz(int(1.2 * SR)), 500) * np.exp(-np.arange(int(1.2 * SR)) / SR / .5) * 3, BLAST, -6)
put(riser(.4, 500, 2000), LAUNCH, -2, label='launch'); put(rush(.8), LAUNCH + .05, -4)
put(rush(LENS - 34.6), 34.6, -2); put(load('k-soft-heavy-003'), LENS, 4, label='face SPLAT on lens'); put(load('k-punch-heavy-000'), LENS, 0); put(load('k-glass-heavy-000'), LENS + .01, -2); put(load('joedeshon-slide-whistle-79671-joedeshon-slide-whistle-down-01', semis=-5), LENS + .25, -6, trim=.5, fade=.1)
# 28-33: the revenge
for k in range(4): put(load('kenney-impact-footstep-carpet-000'), SIBIN + .1 + k * .22, -2, label='sister footsteps' if k == 0 else None)
put(hum([523, 587, 659, 587], .2), 35.75, -8, label='sister hums')
put(load('kenney-rpg-door-close-1'), DOOR, 2, label='door CLUNK'); put(load('k-wood-medium-001'), DOOR, -2)
put(load('kenney-rpg-creak2', semis=4), TURN, -2, trim=.45, fade=.1, label='slow head turn'); put(load('kenney-jingles-jingles-hit05', semis=3), SMIRK, -4, label='smirk ting'); put(load('kenney-interface-glass-001', semis=5), SMIRK + .05, -4)
put(load('kenney-rpg-metal-click', semis=-2), 39.0, -4); put(load('k-metal-medium-001', semis=-3), TAP, 0, label='COLD tap, full blast'); put(load('rubberduck-water-40-splash-03'), TAP + .02, -2)
put(rattle(.9), RATTLE, 0, label='door rattles'); put(load('rubberduck-general-100-2-sfx100v2-door-01'), RATTLE, -4); put(sizzle(1.0), RATTLE + .05, -6, label='steam under the door')
put(kettle(KEYH[1] - KEYH[0], 2200, 3000), KEYH[0], 0, label='keyhole WHISTLES')
put(load('owlish-home-202-drink-drink-01'), SIP, 2, label='sip'); put(sigh(), 42.4, -2, label='ahh')
put(load('owlish-home-202-cloth-cloth-01'), 43.6, -12, trim=.3, fade=.1)

# ---- music: "Fluffing a Duck" (fitting: a rubber duck is in it) reacts to every punchline ----
m = load('bgm-fluffing-a-duck')[:N]; m = np.pad(m, ((0, max(0, N - len(m))), (0, 0)))
env = np.full(N, 10 ** (-18 / 20))
def seg(a, b, db): env[(t >= a) & (t < b)] = 10 ** (db / 20)
seg(ICE - .02, 3.5, -80)            # the freeze kills it: crackle, then a frozen beat
seg(3.5, LAVA, -22)
seg(LAVA - .02, 7.0, -80)           # the shatter + sizzle alone
seg(7.0, SPLASH, -20); seg(SPLASH, 9.0, -80); seg(9.0, FLK[0], -20)
seg(FLK[0], FROZE2 + .5, -28); seg(FROZE2, FROZE2 + .5, -80); seg(FROZE2 + .5, DLENS, -20)
seg(WHIS[0], DLAUNCH, -30); seg(DLENS - .02, VILL + .5, -80)    # splat, then the villain sting alone
seg(VILL + .5, HIT1, -21); seg(HIT1 - .02, 23.7, -80); seg(23.7, GLD - .05, -19)
seg(GLD - .05, 28.3, -26)           # under the choir
seg(28.3, FLUSH, -17)               # full, happy: the concert
seg(FLUSH - .02, DUR, -80)          # flush, pipe, the inhale and the blast: no music
seg(35.5, 36.8, -20); seg(36.8, TAP - .02, -19); seg(TAP - .02, 39.8, -26); seg(39.8, RATTLE, -20); seg(RATTLE - .02, 41.5, -80); seg(41.5, 42.8, -18); seg(42.8, DUR, -18)
env = lp(env, 12); mix = np.stack([L, R], 1) + m * env[:, None]
fo = int(.02 * SR); mix[:fo] *= np.linspace(0, 1, fo)[:, None]; mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.tanh(mix / max(1e-9, np.abs(mix).max()) * 1.6); mix *= .9 / np.abs(mix).max()
sf.write('sound.wav', mix.astype(np.float32), SR)
rms = lambda tt: 20 * np.log10(np.sqrt(np.mean(mix[int(tt * SR): int((tt + .25) * SR)] ** 2)) + 1e-9)
lv = [(tt, lb, rms(tt)) for tt, lb in EVENTS]; top = max(v for *_, v in lv)
json.dump([(a, b, v - top) for a, b, v in lv], open('levels.json', 'w'))
for tt, lb, v in sorted(lv): print(f'{tt:6.2f} {lb:32s} {v:6.1f} dB  ({v - top:+.1f})' + ('  <-- QUIET' if v - top < -10 else ''))
