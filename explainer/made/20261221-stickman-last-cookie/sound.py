# Sound design for "me vs the last cookie at 3am": the joke IS the sound, so every action gets the sound it would really
# make at 3 am (recorded CC0 foley from the stickman-video-director library, close and loud against a near-silent room;
# synthesized only where no recording exists, modelled on the real source), plus "Sneaky Adventure" that reacts.
import numpy as np, soundfile as sf, subprocess, json
from scipy.signal import butter, sosfilt, resample_poly
SR, DUR = 48000, 44.4
N = int(SR * DUR); L = np.zeros(N); R = np.zeros(N)
_d = json.load(open('lib/audio-selection.json')); SEL = {x['id']: 'lib/' + x['path'] for x in _d['assets']}
SEL.update({k.replace('kenney-impact-impact-', 'k-').replace('bart-squeak-toys-squeak-toy-squeak-toy-', ''): v for k, v in list(SEL.items())})
EVENTS = []
BOOST = json.load(open('boost.json'))   # per-event trims, set from the measured levels

def load(i, semis=0, off=0.0, dur=None):
    raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-ss', str(off)] + (['-t', str(dur)] if dur else []) + ['-i', SEL[i], '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    if semis:
        k = 2 ** (semis / 12); a = resample_poly(a, 1000, int(round(1000 * k)), axis=0)
    a = a / (np.abs(a).max() + 1e-9)
    return a[max(0, int(np.argmax(np.abs(a).max(1) > 0.02)) - 48):]      # start on the transient, not on the file's silence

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
rng = np.random.default_rng(20)
nz = lambda n: rng.standard_normal(n)

def whoosh(d, f0=350, f1=1600):  # air rushing past a moving object: band-passed noise sweep, rise and fall
    n = int(d * SR); t = np.arange(n) / SR; x = nz(n); out = np.zeros(n); seg = 2400
    for i in range(0, n, seg):
        f = f0 + (f1 - f0) * (i / n); y = bp(x[max(0, i - seg):i + seg], f * 0.6, min(f * 1.6, 20000)); out[i:i + seg] = y[-min(seg, n - i):] if i else y[:seg]
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2; return out * env / (np.abs(out * env).max() + 1e-9)
def rush(d):  # something big rushing at the camera: rising wide-band air
    n = int(d * SR); t = np.arange(n) / SR; s = whoosh(d, 200, 2400) * (t / d) ** 1.5 + 0.6 * lp(nz(n), 300) * (t / d) ** 2; return s / np.abs(s).max()

def gasp(d=0.45):  # a sharp intake of breath: breathy noise with a rising formant
    n = int(d * SR); t = np.arange(n) / SR; out = np.zeros(n); x = nz(n); seg = 2400
    for i in range(0, n, seg):
        f = 900 + 1400 * i / n; y = bp(x[max(0, i - seg):i + seg], f * 0.7, f * 1.5); out[i:i + seg] = y[-min(seg, n - i):] if i else y[:seg]
    env = np.minimum(1, t / 0.04) * np.exp(-np.clip(t - 0.2, 0, None) / 0.08); return out * env / (np.abs(out * env).max() + 1e-9)
def snore(d, period=2.4):  # soft-palate flutter on the in-breath, a soft airy out-breath
    n = int(d * SR); t = np.arange(n) / SR; ph = (t % period) / period
    inh = np.clip(np.sin(np.pi * np.clip(ph / 0.45, 0, 1)), 0, 1) * (ph < 0.45)
    exh = np.clip(np.sin(np.pi * np.clip((ph - 0.5) / 0.4, 0, 1)), 0, 1) * (ph > 0.5) * (ph < 0.9)
    flutter = 0.55 + 0.45 * np.sign(np.sin(2 * np.pi * (28 + 4 * ph) * t))
    noise = rng.standard_normal(n)
    s = bp(noise, 90, 900) * flutter * inh * 1.0 + bp(noise, 300, 2400) * exh * 0.25
    s = lp(s, 1600)
    return s / np.abs(s).max()

def groan(d=0.75, f0=70, f1=190):  # an old floorboard under weight: stick-slip clicks through the wood's resonances, pitch rising then falling
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * np.sin(np.pi * t / d) ** 0.8 + 9 * np.sin(2 * np.pi * 7 * t); ph = np.cumsum(f) / SR
    clicks = (np.diff(np.floor(ph), prepend=0) > 0) * (0.7 + 0.3 * rng.random(n)); s = sum(bp(clicks, a, b) * g for a, b, g in ((380, 520, 1), (850, 1100, .8), (1900, 2500, .5)))
    s *= np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5; return s / np.abs(s).max()
def scrape(d=1.1):  # an unglazed ceramic lid dragged on a glass rim: gritty high stick-slip that catches and frees
    n = int(d * SR); t = np.arange(n) / SR; f = 210 + 60 * np.sin(2 * np.pi * 1.7 * t) + 160 * t / d; ph = np.cumsum(f) / SR; c = (np.diff(np.floor(ph), prepend=0) > 0).astype(float)
    s = bp(c, 2200, 3200) * 1.2 + bp(c, 5200, 6800) * .7 + 0.05 * bp(nz(n), 3000, 8000); s *= (0.45 + 0.55 * (np.sin(2 * np.pi * 5.2 * t) > -0.2)) * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .08)
    s = lp(s, 9000); return s / np.abs(s).max()
def choir(d=1.5):  # a tiny heavenly choir: detuned voices singing "aah" (formants 800/1150/2900) on a C major chord
    n = int(d * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for f in (261.6, 329.6, 392.0, 523.3, 659.3):
        for c in (-6, 0, 7): s += 2 * ((f * 2 ** (c / 1200) * t * 1 + rng.random() + 0.0025 * np.sin(2 * np.pi * 5.3 * t + c)) % 1) - 1
    s = bp(s, 700, 900) + .7 * bp(s, 1050, 1250) + .25 * bp(s, 2700, 3100); s *= np.minimum(1, t / .12) * np.minimum(1, (d - t) / .5); return s / np.abs(s).max()
def riser(d, f0=300, f1=900):  # slow-motion fall: a descending cartoon whistle
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * t / d + 8 * np.sin(2 * np.pi * 6 * t); s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .05); return s
def tik():  # one crumb of cookie on a wooden floor, heard from 1 cm away
    n = int(0.12 * SR); t = np.arange(n) / SR; s = bp(nz(n), 1800, 7000) * np.exp(-t / .003) * 2 + np.sin(2 * np.pi * 1350 * t) * np.exp(-t / .012) + .6 * np.sin(2 * np.pi * 620 * t) * np.exp(-t / .02); return s / np.abs(s).max()
def pants(d=1.4, rate=4.2):  # a happy dog panting: quick breathy in/out through an open mouth
    n = int(d * SR); t = np.arange(n) / SR; p = (t * rate) % 1; s = bp(nz(n), 700, 2600) * np.sin(np.pi * np.clip(p / .45, 0, 1)) * (p < .45) + .6 * bp(nz(n), 1500, 4200) * np.sin(np.pi * np.clip((p - .5) / .4, 0, 1)) * (p > .5) * (p < .9); return s / np.abs(s).max()
def slurp(d=0.35):  # tongue round wet lips: a rising band of wet noise with bubbles
    n = int(d * SR); t = np.arange(n) / SR; s = whoosh(d, 700, 2600) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 34 * t))); return s / np.abs(s).max()
def crunch(d=0.28):  # a cookie bitten: a burst of tiny brittle fractures
    n = int(d * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for _ in range(38): i = int(rng.random() ** 1.5 * n * .85); m = min(900, n - i); s[i:i + m] += nz(m) * np.exp(-np.arange(m) / rng.uniform(40, 220)) * rng.uniform(.3, 1)
    s = bp(s, 500, 7500); return s / np.abs(s).max()
def heart(): # his own heartbeat in the silence: lub-dub
    n = int(0.4 * SR); t = np.arange(n) / SR; f = lambda a, g: g * np.sin(2 * np.pi * (62 - 60 * np.clip(t - a, 0, .2)) * (t - a)) * np.exp(-np.clip(t - a, 0, None) / .05) * (t >= a); s = f(0, 1) + f(.16, .7); s = s + .35 * np.tanh(4 * s); return s / np.abs(s).max()
def ring(f, d=0.5):  # each catch rings a little: a struck-steel partial set, tuned so the catches climb a scale
    n = int(d * SR); t = np.arange(n) / SR; s = sum(g * np.sin(2 * np.pi * f * k * t) * np.exp(-t / (d * q)) for k, g, q in ((1, 1, .4), (2.76, .5, .2), (5.4, .25, .1))); return s / np.abs(s).max()
def sigh(d=0.6):
    n = int(d * SR); t = np.arange(n) / SR; s = bp(nz(n), 400, 1800) * np.minimum(1, t / .06) * np.exp(-t / .22); return s / np.abs(s).max()

# ---- spot list (times match story.js) ----
CREAK, EARUP, EARDN, PIL, STEPS, SQ1, SQ2, EYE, PLOP, PULL, EYEDN = 0.62, 2.8, 3.75, (4.4, 4.75), (5.5, 5.85, 6.2, 6.55), 7.6, (8.5, 9.35), 10.05, 11.0, 13.0, 14.6
SCRAPE, GLORY, NUDGE, TOE, LIDC, BUMP, CATCH, SIGH, CRUMB, TIK, SNAP, THUMP0, CRASH, LENS, SETTLE, HALL, HIDE, ENTER = (17.1, 18.2), 18.75, 20.7, 22.0, 23.3, 23.75, (24.45, 24.95, 25.45, 25.9), 27.4, 28.35, 29.5, 29.8, 31.6, 34.2, 35.45, 37.0, 37.7, 39.05, 40.5
amb = load('rubberduck-general-100-2-sfx100v2-loop-ambient-01'); put(np.concatenate([amb] * 14)[:N], 0, -36)    # kitchen at night
hum = (np.sin(2 * np.pi * 100 * np.arange(N) / SR) + .5 * np.sin(2 * np.pi * 200 * np.arange(N) / SR)) * 10 ** (-44 / 20); L += hum; R += hum      # fridge hum
sn = lambda a, b, db, lab=None: put(snore(b - a), a, db, trim=b - a, fade=0.15, label=lab)
# 1-3 the creak and the ear
sn(0, CREAK, -14); put(lp(load('kenney-impact-footstep-wood-003'), 1500), 0.02, -12)
put(groan(0.8), CREAK, 2, label='floorboard CREEEAK'); put(load('kenney-rpg-creak2', semis=-3), CREAK, 0); put(load('kenney-impact-footstep-wood-001'), CREAK, -6)
put(gasp(), 1.5, 0, label='gasp'); put(load('kenney-impact-impact-wood-light-000'), 1.82, -6, label='pupils slide'); put(heart(), 2.15, 0, label='heartbeat')
put(load('aeva-boing-boing', semis=7), EARUP, -4, trim=0.35, fade=0.1, label='ear pops up'); put(load('artisticdude-swishes-swish-1'), EARUP - .03, -6)
for tt in (3.05, 3.35): put(load('kenney-rpg-metal-click', semis=3), tt, -4, label='ear swivels'); put(whoosh(.14, 700, 1500), tt, -8)
put(load('owlish-home-202-cloth-cloth-01'), EARDN + .06, -2, trim=.3, fade=.1, label='ear flops'); put(load('k-soft-medium-001'), EARDN + .1, -4); sn(3.85, 5.25, -10)
# 4-5 pillow shoes
for k, tt in enumerate(PIL): put(whoosh(.25, 900, 400), tt - .24, -10); put(load('k-soft-heavy-00%d' % (k + 1)), tt, 0, label='pillow pomf %d' % (k + 1)); put(load('owlish-home-202-cloth-cloth-02'), tt, -6, trim=.3, fade=.1)
for k, tt in enumerate(STEPS): put(load('k-soft-heavy-00%d' % (k % 5)), tt, 0, label='pillow step' if k == 0 else None); put(load('kenney-impact-footstep-carpet-00%d' % (0, 1, 3)[k % 3]), tt, -2)
sn(5.3, 7.0, -14)
# 6-7 the rubber piglet
put(whoosh(.45, 500, 1500), 7.15, -6); put(load('squeak1'), SQ1, 4, label='toy SQUEEEAK'); put(load('squeak3', semis=2), SQ1 + .02, -2); put(load('k-soft-medium-002'), SQ1, -4)
put(heart(), 8.2, -2, label='heartbeat 2')
sq = load('squeak1', semis=-9)[::-1]; sq = sq[-int(.86 * SR):]; put(sq, SQ2[0], 2); EVENTS.append((SQ2[0] + .45, 'toy re-inflates (squeaks back)')); put(load('squeak5', semis=4), SQ2[1] - .06, 0, label='last little squeak')
# 8-11 the dog looks; the lamp
put(load('aeva-boing-boing', semis=9), 9.6, -4, trim=.4, fade=.1, label='both ears up'); put(load('artisticdude-swishes-swish-2'), 9.57, -6)
put(load('kenney-jingles-jingles-hit05', semis=-5), EYE, 0, label='ONE EYE OPENS'); put(load('k-punch-heavy-001'), EYE, -8)
put(load('artisticdude-swishes-swish-4'), 10.72, -4); put(load('k-soft-heavy-003'), PLOP, 0, label='lampshade PLOP'); put(load('k-wood-light-001'), PLOP, -4)
put(load('k-generic-light-000'), 11.65, -4, label='eyes dart'); put(heart(), 11.95, -2)
put(load('owlish-home-202-cloth-cloth-03'), 12.45, -6, trim=.35, fade=.1, label='hand sneaks up'); put(load('rubberduck-general-100-2-sfx100v2-switch-01'), PULL - .05, 4, label='lamp CLICK'); put(load('kenney-interface-switch-002'), PULL - .05, 0)
put(ring(1320, .7), PULL + .04, -10); put(load('ez-boings-bing-02', semis=7), PULL + .1, -8)
put(load('pauliuw-dog-dog-sad-dog', off=0.0, dur=.9), 14.0, -4, trim=.55, fade=.15, label='dog grumbles'); put(load('owlish-home-202-cloth-cloth-01'), EYEDN + .15, -4, trim=.3, fade=.1); sn(14.85, 16.6, -10)
# 12-14 the jar
put(whoosh(.6, 300, 900), 15.5, -6, label='he rises'); put(load('kenney-jingles-jingles-hit02', semis=5), 16.12, -6, label='the cookie glows'); put(load('k-glass-heavy-000', semis=7), 16.45, -10, trim=.25, fade=.1)
put(scrape(SCRAPE[1] - SCRAPE[0]), SCRAPE[0], 0, label='ceramic lid SKRRRK'); put(load('k-plate-light-000', semis=-3), 16.95, -4); put(load('k-plate-light-002', semis=2), SCRAPE[1], -4, label='lid lifts free')
put(whoosh(.35, 400, 1600), 18.42, -4); put(choir(1.5), GLORY - .1, -2, label='GLORY choir'); put(load('kenney-jingles-jingles-hit02'), GLORY, -4)
# 15-18 the chain reaction
put(crunch(.14), 20.08, -6, label='cookie in mouth'); put(load('k-wood-light-002'), NUDGE, 2, label='elbow nudges the spoon'); put(riser(.65, 900, 520), NUDGE + .05, -14); put(riser(.55, 520, 260), 21.42, -14, label='spoon falls'); put(whoosh(.5, 1200, 400), 21.42, -6)
put(load('k-wood-medium-001', semis=4), TOE, 0, label='toe catches the spoon'); put(ring(523, .35), TOE, -10)
put(scrape(.35), 22.72, -8, trim=.35, label='lid slides off'); put(whoosh(.3, 1100, 400), 23.0, -6); put(load('k-plate-medium-000'), LIDC, -2, label='hand catches the lid'); put(ring(587, .35), LIDC, -10)
put(load('kenney-rpg-metal-pot2'), BUMP, 0, label='head BUMPS the rack'); put(load('k-metal-medium-000'), BUMP, -4)
for k, (tt, s, f) in enumerate(zip(CATCH, ('kenney-rpg-metal-pot1', 'k-metal-light-000', 'k-metal-medium-001', 'k-plate-light-001'), (659, 784, 880, 1047))):
    put(riser(.32, f * 1.5, f), tt - .36, -16); put(whoosh(.35, 1200, 400), tt - .34, -10); put(load(s), tt, -2, trim=.45, fade=.2, label='catch %d' % (k + 1)); put(ring(f, .4), tt, -8)
for k in range(5): put(load('k-metal-light-00%d' % (k % 3), semis=5), 26.05 + k * .13, -14, trim=.1, fade=.05, label='tower jiggles' if k == 0 else None)
# 19-21 silence, the crumb
sn(26.4, 29.7, -13, 'dog still snoring'); put(sigh(), SIGH, 0, label='phew')
put(crunch(.06), CRUMB, -8); put(riser(TIK - CRUMB - .1, 1500, 420), CRUMB + .08, -13, label='crumb falls')
put(tik(), TIK, 6, label='tik.'); put(load('k-generic-light-001', semis=9), TIK, -6)
put(load('kenney-jingles-jingles-hit05'), SNAP, 2, label='DOG EYES SNAP OPEN'); put(load('k-punch-heavy-000'), SNAP, 0); put(load('k-bell-heavy-000', semis=-5), SNAP, -4); put(load('aeva-boing-boing', semis=5), SNAP + .03, -8, trim=.35, fade=.1)
# 22-24 tail
put(load('pauliuw-dog-dog-sad-dog-1'), 30.95, -2, trim=.75, fade=.15, label='puppy whine'); put(pants(1.6), 31.7, -8, label='panting'); put(pants(.9), 33.3, -12)
k = 0; tt = THUMP0 + .3
while tt < CRASH - .1:
    g = (tt - THUMP0) / (CRASH - THUMP0); put(load('k-wood-medium-00%d' % (k % 4), semis=-4), tt, -4 + 6 * g, label='tail THUMP' if k in (0, 5) else None); put(load('k-soft-heavy-00%d' % (k % 5)), tt, -4 + 4 * g)
    if tt > 32.4: put(load('k-metal-light-00%d' % (k % 3), semis=k % 4), tt + .04, -12 + 9 * g, trim=.3, fade=.1); put(load('k-plate-light-00%d' % (k % 4)), tt + .07, -14 + 8 * g, trim=.25, fade=.1)
    k += 1; tt += .4 if tt < 33.7 else .13
for dt, i, db in ((0, 'k-metal-heavy-000', 5), (0, 'kenney-rpg-metal-pot1', 5), (.03, 'k-plate-heavy-000', 0), (.09, 'k-metal-heavy-001', 0), (.16, 'kenney-rpg-metal-pot3', 0), (.2, 'k-glass-heavy-001', -2), (.27, 'k-metal-heavy-002', 0), (.36, 'k-wood-heavy-000', -2), (.42, 'kenney-rpg-metal-pot2', 0), (.72, 'k-metal-medium-002', -4)): put(load(i), CRASH + dt, db, label='CRASH' if dt == 0 and i[2] == 'm' else None)
put(load('k-wood-medium-002', semis=5), 34.75, 4, label='dog CHOMPS the cookie'); put(crunch(.2), 34.76, 3)
put(rush(.42), 35.03, 0, label='kettle flies at the lens'); put(load('k-bell-heavy-001', semis=-3), LENS, 7, label='CLONNNG on the lens'); put(load('k-metal-heavy-003'), LENS, 5); put(load('k-glass-heavy-000'), LENS + .01, -2)
# 26 aftermath
tt = 35.85; gap = .2
while tt < SETTLE: put(load('k-plate-light-00%d' % (int(tt * 50) % 4), semis=-2), tt, -4 - 5 * (tt - 35.8), trim=.12, fade=.06, label='lid spins on the floor' if gap == .2 else None); tt += gap; gap = max(.035, gap * .87)
put(load('k-plate-light-003', semis=-4), SETTLE, -8); put(crunch(.3), 36.2, 0, label='dog finishes the cookie'); put(slurp(), 36.62, 0, label='licks lips'); put(slurp(.25), 37.12, -6)
# 27-31 the lamps
put(load('kenney-interface-switch-002'), HALL, 2, label='hall light CLICK'); put(load('rubberduck-general-100-2-sfx100v2-switch-01'), HALL, 0); put(load('k-punch-heavy-000', semis=-6), HALL + .02, -8)
for k, tt in enumerate((38.0, 38.35)): put(load('kenney-impact-footstep-wood-00%d' % k, semis=-3), tt, 2, label='footsteps' if k == 0 else None)
put(whoosh(.4, 500, 1900), 38.68, 0, label='they dash'); put(load('artisticdude-swishes-swish-3'), 38.72, -2); put(load('k-soft-heavy-003'), HIDE, 2, label='two lampshades PLOP'); put(load('k-soft-heavy-004', semis=4), HIDE + .11, 0); put(load('k-wood-light-001'), HIDE, -4)
for k in range(6): put(load('k-wood-light-00%d' % (k % 3), semis=6), 39.35 + k * .075, -14, trim=.06, fade=.03, label='lamps tremble' if k == 0 else None)
for k, tt in enumerate((40.55, 41.08, 41.6)): put(load('kenney-impact-footstep-carpet-00%d' % (0, 1, 3)[k]), tt, 2, label='tiptoe' if k == 0 else None); put(ring((392, 466, 523)[k], .25), tt, -10)
for tt, s in ((42.2, 0), (42.45, 5)): put(load('squeak2', semis=s), tt, -6, trim=.2, fade=.06, label='eyes meet' if s == 0 else None)
for k in range(5): put(load('k-wood-light-00%d' % (k % 3)), 42.95 + k * .3, -4, trim=.12, fade=.05, label='dog-lamp shuffles' if k == 0 else None); put(load('owlish-home-202-cloth-cloth-02'), 42.93 + k * .3, -10, trim=.15, fade=.06)
put(load('kenney-impact-footstep-carpet-001'), 43.55, 0)

# ---- music: "Sneaky Adventure" tiptoes with him, vanishes when the dog stirs, and is OUT for the crumb ----
m = load('bgm-sneaky-adventure')[:N]; m = np.pad(m, ((0, max(0, N - len(m))), (0, 0))); t = np.arange(N) / SR
env = np.full(N, 10 ** (-17 / 20))
def seg(a, b, db): env[(t >= a) & (t < b)] = 10 ** (db / 20)
seg(CREAK - .02, 3.8, -80)          # the creak kills the music: room tone, a heartbeat, an ear
seg(3.8, SQ1, -16)
seg(SQ1 - .02, 10.4, -80)           # the squeak kills it again
seg(10.4, PLOP + .1, -26); seg(PLOP + .1, PULL - .1, -24)
seg(PULL - .1, 15.4, -18); seg(15.4, 17.05, -18); seg(*SCRAPE, -34); seg(SCRAPE[1], 20.0, -80)
seg(20.0, NUDGE, -17); seg(NUDGE - .02, 21.4, -26); seg(21.4, 24.2, -19); seg(24.2, 26.35, -17)
seg(26.35, SNAP + .9, -80)          # the longest silence in the film: snore, phew, crumb, tik.
seg(SNAP + .9, 32.4, -21); seg(32.4, CRASH - .02, -18)
seg(CRASH - .02, 38.6, -80)         # crash, clong, spinning lid, silence, click
seg(38.6, HIDE + .3, -20); seg(HIDE + .3, 40.3, -30); seg(40.3, 42.1, -19); seg(42.1, 42.9, -27); seg(42.9, DUR, -17)
env = lp(env, 12); mix = np.stack([L, R], 1) + m * env[:, None]
fo = int(.02 * SR); mix[:fo] *= np.linspace(0, 1, fo)[:, None]; mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.tanh(mix / max(1e-9, np.abs(mix).max()) * 1.6); mix *= .9 / np.abs(mix).max()
sf.write('sound.wav', mix.astype(np.float32), SR)
rms = lambda tt: 20 * np.log10(np.sqrt(np.mean(mix[int(tt * SR): int((tt + .25) * SR)] ** 2)) + 1e-9)
lv = [(tt, lb, rms(tt)) for tt, lb in EVENTS]; top = max(v for *_, v in lv)
json.dump([(a, b, v - top) for a, b, v in lv], open('levels.json', 'w'))
for tt, lb, v in sorted(lv): print(f'{tt:6.2f} {lb:32s} {v:6.1f} dB  ({v - top:+.1f})' + ('  <-- QUIET' if v - top < -10 else ''))
