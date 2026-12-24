# Sound design for 'me vs the christmas lights': every action gets the sound it would really make (recorded CC0 foley from the
# stickman-video-director library; synthesized only where no recording exists, modelled on the real source), a living-room
# tone with winter wind, and 'Jaunty Gumption' that reacts (out on every punchline, a silence beat before each reveal).
import numpy as np, soundfile as sf, subprocess, json, os
from scipy.signal import butter, sosfilt, resample_poly
SR, DUR = 48000, 45.0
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
rng = np.random.default_rng(24); nz = lambda n: rng.standard_normal(n)
nrm = lambda s: s / (np.abs(s).max() + 1e-9)
def whoosh(d, f0=350, f1=1600):  # air rushing past a moving object: band-passed noise sweep
    n = int(d * SR); t = np.arange(n) / SR; x = nz(n); out = np.zeros(n); seg = 2400
    for i in range(0, n, seg):
        f = f0 + (f1 - f0) * (i / n); y = bp(x[max(0, i - seg):i + seg], f * 0.6, min(f * 1.6, 20000)); out[i:i + seg] = y[-min(seg, n - i):] if i else y[:seg]
    return nrm(out * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2)
def rush(d):  # something rushing at the camera: rising wide-band air
    n = int(d * SR); t = np.arange(n) / SR; return nrm(whoosh(d, 200, 2400) * (t / d) ** 1.5 + 0.6 * lp(nz(n), 300) * (t / d) ** 2)
def chirp(f=1760, d=0.09, k=2):  # a phone's low-battery chirp: short pure beeps through a tiny speaker
    out = []
    for i in range(k):
        n = int(d * SR); t = np.arange(n) / SR; s = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t); out += [hp(s, 600) * np.minimum(1, t / .004) * np.minimum(1, (d - t) / .01), np.zeros(int(.06 * SR))]
    return nrm(np.concatenate(out))
def buzz(d=0.6):  # a phone vibrating on its motor: 160 Hz hum, rattly, in pulses
    n = int(d * SR); t = np.arange(n) / SR; s = np.sign(np.sin(2 * np.pi * 160 * t)) * 0.6 + bp(nz(n), 150, 900) * 0.4
    return nrm(bp(s, 100, 2500) * (np.sin(2 * np.pi * 2.5 * t) > -0.2) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .02))
def sting(notes=(110, 103.8), d=0.38):  # villain "dun-dun": two low brassy notes
    out = []
    for f in notes:
        n = int(d * SR); t = np.arange(n) / SR; s = sum((2 * ((f * k * t) % 1) - 1) / k for k in (1, 2, 3)); out.append(lp(s, 1200) * np.minimum(1, t / .02) * np.exp(-t / .35))
    return nrm(np.concatenate(out))
def stretch(d=1.0):  # a rubbery arm stretching: a creaky rising squeal, like a balloon being pulled
    n = int(d * SR); t = np.arange(n) / SR; f = 180 + 520 * (t / d) ** 1.4 + 12 * np.sin(2 * np.pi * 23 * t)
    s = 2 * ((np.cumsum(f) / SR) % 1) - 1; return nrm(bp(s, 300, 2500) * (0.6 + 0.4 * rng.random(n)) * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .05))
def scrape(d=1.2, f=220):  # heavy wooden bed legs dragged over a wooden floor: stick-slip judder on low friction noise
    n = int(d * SR); t = np.arange(n) / SR; judder = 0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 17 * t + 2 * np.sin(2 * np.pi * 3 * t)))
    s = bp(nz(n), 120, 900) * judder + 0.5 * bp(nz(n), 900, 2600) * judder ** 2 + 0.3 * np.sin(2 * np.pi * f * t) * judder
    return nrm(s * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .08))
def rip(d=0.32):  # duct tape torn off the roll: a dense ripping crackle, loud then thinning
    n = int(d * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for _ in range(int(900 * d)): i = int(rng.random() * n * 0.95); m = min(240, n - i); s[i:i + m] += nz(m) * np.exp(-np.arange(m) / 25)
    return nrm(bp(s, 900, 7000) * np.minimum(1, t / .01) * np.exp(-t / (d * 0.7)))
def crackle(d=0.8):  # electricity arcing: random sharp snaps over a 100 Hz mains buzz
    n = int(d * SR); t = np.arange(n) / SR; s = 0.35 * bp(np.sign(np.sin(2 * np.pi * 100 * t)) + 0.2 * nz(n), 90, 3000)
    for _ in range(int(40 * d)): i = int(rng.random() * n * 0.97); m = min(600, n - i); s[i:i + m] += nz(m) * np.exp(-np.arange(m) / 40) * rng.uniform(.6, 1.6)
    return nrm(hp(s, 80) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .05))
def arc(d=0.6):  # the big ZAP: a fat buzzing arc (stacked 100 Hz harmonics) that crackles and dies
    n = int(d * SR); t = np.arange(n) / SR; s = sum(np.sin(2 * np.pi * 100 * k * t + rng.random() * 6) / k for k in range(1, 30)) + 0.6 * nz(n)
    return nrm(bp(s, 80, 9000) * (0.7 + 0.3 * np.sign(np.sin(2 * np.pi * 37 * t))) * np.exp(-t / (d * 0.5)) + 0.5 * crackle(d))
def cough(d=0.35):  # a small sooty cough: a voiced burst then a breathy tail
    n = int(d * SR); t = np.arange(n) / SR; v = 2 * ((140 * t) % 1) - 1; s = bp(v, 300, 1200) * np.exp(-t / .06) + bp(nz(n), 600, 3000) * np.exp(-t / .12) * 0.8
    return nrm(s * np.minimum(1, t / .004))
def ptoo(d=0.25):  # spitting something out: a tight lip burst + a short airy spray
    n = int(d * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 300, 3000) * np.exp(-t / .02) * 2 + hp(nz(n), 3000) * np.exp(-t / .08) * 0.6)
def rumble(d=0.9):  # a wall straining: low groaning rumble with creaks
    n = int(d * SR); t = np.arange(n) / SR; return nrm(lp(nz(n), 160) * (0.6 + 0.4 * np.sin(2 * np.pi * 6 * t)) * (t / d) + 0.25 * bp(nz(n), 400, 1400) * (np.sin(2 * np.pi * 9 * t) > 0.6))
def ratchet(d=1.0, r0=12, r1=40):  # a wire / tape measure reeling out or in: a fast plastic ratchet that speeds up
    n = int(d * SR); s = np.zeros(n); tt = 0.0
    while tt < d:
        i = int(tt * SR); m = min(500, n - i); s[i:i + m] += bp(nz(m), 1500, 7000) * np.exp(-np.arange(m) / 30); tt += 1 / (r0 + (r1 - r0) * tt / d)
    return nrm(s + 0.4 * whoosh(d, 500, 1800))
def sigh(d=0.7):
    n = int(d * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 400, 1800) * np.minimum(1, t / .06) * np.exp(-t / .25))
def smooch(d=0.18):  # a kiss: a short wet suction pop
    n = int(d * SR); t = np.arange(n) / SR; f = 900 - 500 * t / d; return nrm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .03) + bp(nz(n), 1500, 5000) * np.exp(-t / .015))
def tik(f=2400):  # a tiny tick
    n = int(0.08 * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 1500, 8000) * np.exp(-t / .002) * 2 + np.sin(2 * np.pi * f * t) * np.exp(-t / .01))
def snore(d=1.2):  # a snore: low rattly inhale (40 Hz flutter of the soft palate) then a soft breathy exhale
    n = int(d * SR); t = np.arange(n) / SR; inh = t < d * 0.55; s = np.zeros(n)
    s[inh] = (bp(nz(inh.sum()), 80, 700) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 38 * t[inh])))) * np.sin(np.pi * t[inh] / (d * .55))
    ex = ~inh; s[ex] = bp(nz(ex.sum()), 300, 1500) * 0.4 * np.sin(np.pi * (t[ex] - d * .55) / (d * .45)); return nrm(s)
def riser(d, f0=300, f1=900):  # cartoon slide whistle
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * t / d + 8 * np.sin(2 * np.pi * 6 * t); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .05)


TAU = 2 * np.pi
# ---- new sources for 'me vs the christmas lights' (synth only where the library has no recording) ----
def rattle(d=1.0, rate=30, f0=2600):  # a ball of plastic bulbs knocking together: dense little plastic/glass clicks
    n = int(d * SR); s = np.zeros(n); tt = 0.0
    while tt < d:
        i = int(tt * SR); m = min(700, n - i); f = f0 * rng.uniform(.7, 1.4); k = np.arange(m) / SR
        s[i:i + m] += (np.sin(2 * np.pi * f * k) * np.exp(-k / .004) + 0.5 * bp(nz(m), 1500, 9000) * np.exp(-k / .002)) * rng.uniform(.4, 1)
        tt += rng.exponential(1 / rate)
    return nrm(s * np.minimum(1, np.arange(n) / SR / .02) * np.minimum(1, (d - np.arange(n) / SR) / .05))
def rollr(d=1.0, r0=6, r1=6):  # the tangle rolling over a wooden floor: a low rumble + bulb clacks once per turn
    n = int(d * SR); t = np.arange(n) / SR; s = lp(nz(n), 220) * 0.8; tt = 0.0
    while tt < d:
        i = int(tt * SR); c = rattle(0.08, 220); m = min(len(c), n - i); s[i:i + m] += c[:m] * 0.8; tt += 1 / (r0 + (r1 - r0) * tt / d)
    return nrm(s * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .08))
def bells(d=0.9, rate=9):  # sleigh bells shaken: bursts of small metal jingles (inharmonic partials) at the shake rate
    n = int(d * SR); s = np.zeros(n); tt = 0.0
    while tt < d:
        for _ in range(5):
            i = int((tt + rng.random() * .006) * SR); m = min(int(.25 * SR), n - i)
            if m <= 0: continue
            k = np.arange(m) / SR; s[i:i + m] += np.sin(2 * np.pi * rng.uniform(3500, 7500) * k) * np.exp(-k / .05) * rng.uniform(.3, 1)
        tt += 1 / rate
    return nrm(hp(s, 2500) * np.minimum(1, (d - np.arange(n) / SR) / .1))
def hum(d=0.6, up=True):  # mains power coming on / dying: a 120 Hz transformer hum swelling up or sagging down
    n = int(d * SR); t = np.arange(n) / SR; f = (60 + 60 * (t / d)) if up else (120 - 80 * (t / d))
    s = sum(np.sin(2 * np.pi * np.cumsum(f * k) / SR) / k for k in (1, 2, 3, 5)); e = (t / d) ** .7 if up else (1 - t / d) ** 1.5
    return nrm(bp(s, 50, 2000) * e)
def wah(d=1.5):  # sad trombone 'wah wah wah waaah': four falling brassy notes with a plunger wobble on the last
    out = []
    for i, (f, l) in enumerate(((293.7, .28), (277.2, .28), (261.6, .28), (246.9, d - .84))):
        n = int(l * SR); t = np.arange(n) / SR; ff = np.full(n, f) * (1 + (0.025 * np.sin(2 * np.pi * 5.5 * t) if i == 3 else 0)) * (1 - (0.06 * t / l if i == 3 else 0))
        ph = np.cumsum(ff) / SR; s = sum(np.sin(2 * np.pi * k * ph) / k ** .8 for k in range(1, 9))
        out.append(lp(s, 1800) * np.minimum(1, t / .03) * np.minimum(1, (l - t) / .04) * (0.6 + 0.4 * np.sin(np.pi * np.clip(t / .15, 0, 1))))
    return nrm(np.concatenate(out))
def grunt(d=0.9):  # a strained 'nnngh': a pressed voice buzz that rises in effort
    n = int(d * SR); t = np.arange(n) / SR; f = 110 + 40 * t / d + 4 * np.sin(2 * np.pi * 9 * t); v = 2 * ((np.cumsum(f) / SR) % 1) - 1
    return nrm(bp(v, 200, 1400) * (0.4 + 0.6 * t / d) * np.minimum(1, (d - t) / .06) + 0.15 * bp(nz(n), 500, 2500))
def rustle(d=0.8):  # pine needles shaking: dense high noise in shivers
    n = int(d * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 2500, 9000) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 11 * t))) * np.sin(np.pi * t / d))
def crack(): # a neck/knuckle crack: two tight dry snaps
    out = np.zeros(int(.12 * SR))
    for o in (0, .035):
        i = int(o * SR); m = 900; k = np.arange(m) / SR; out[i:i + m] += bp(nz(m), 900, 6000) * np.exp(-k / .0015) * 2 + np.sin(2 * np.pi * 900 * k) * np.exp(-k / .004)
    return nrm(out)

# ---- the spot list (times match story.js) ----
NARROW, NECK, TUG0, ZIPIN, PLANT, PULL, SLIP, BLENS, SITTHUD, BLAND, LAUGH1 = 1.75, (2.85, 3.2), 3.9, 5.3, 6.7, (7.8, 9.3), 10.0, 11.3, 11.65, 12.1, 12.35
KICK, YAY, BWALL, NARROW2, ROLLBACK, FLAT, POPUP, IDEA, SPIN0, SPINEND, LANDHEAD = 13.4, 14.7, 15.8, 16.05, 16.35, 17.35, 18.6, 19.4, 19.7, 22.3, 22.8
LOOKDN, IDEA2, HOPS, PLUGIN, LIT, TADA, FLICK, BPOP, DARK, BLINKD, GIG = 23.9, 24.2, (24.9, 25.3, 25.7), 26.3, 26.9, 28.75, 29.95, 30.45, 31.1, 31.8, 32.8
UNSPIN, TWIST, NEWBULB, THROW, WRAPT, TREELIT, SIGH, WINK, ZIP, FLYB, LID = (33.75, 34.8), 35.3, 35.65, 36.7, (36.85, 37.4), 37.5, 38.3, 39.9, (40.55, 41.15), (41.1, 41.6), 41.7
TWITCH, WAH, SIGH2, FLAPS, LIFT = 42.5, 42.35, 43.4, 43.65, (43.95, 44.45)
t = np.arange(N) / SR
# room tone: a warm living room (low air) + winter wind against the window, so silences are never digital zero
room = lp(nz(N), 300) * 0.004 + bp(nz(N), 300, 900) * 0.0025 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.13 * t)); L += room; R += room

# setup
put(rattle(1.3, 26), 0.05, -4, label='the tangle squirms (bulbs clack)')
put(sting(), NARROW, -1, label='villain sting'); put(load('k-generic-light-000', semis=5), NARROW - .05, -8)
for k, tt in enumerate(NECK): put(crack(), tt, 0, pan=(-.3 if k == 0 else .3), label='neck crack %d' % (k + 1))
put(load('kenney-rpg-cloth1'), TUG0 - .1, -6); put(rattle(0.9, 34, 3000), TUG0, -2, label='wire pulled out (bulbs clack)'); put(stretch(.8), TUG0 + .1, -12)
put(ratchet(.25, 60, 90), ZIPIN - .02, 2, label='ZIP: wire snaps back in'); put(whoosh(.2, 1600, 500), ZIPIN, -4); put(load('squeak1', semis=-2), ZIPIN + .1, -2, label='tangle squeezes tight')
put(load('venn-evil-laugh-eviljest', semis=8), ZIPIN + .25, -6, trim=.8, fade=.2, label='tangle snickers')
# gag 1: tug of war -> slingshot -> smack the lens
put(load('kenney-rpg-cloth-belt' if 'kenney-rpg-cloth-belt' in SEL else 'kenney-rpg-belt-handle1'), 6.4, -4, label='wire wound round his fist')
put(load('kenney-impact-footstep-carpet-000'), PLANT, 2, label='foot plants'); put(load('kenney-impact-footstep-carpet-001'), PLANT + .12, 0)
put(stretch(PULL[1] - PULL[0]), PULL[0], -3, label='wire stretches (rubbery squeal)'); put(grunt(PULL[1] - PULL[0]), PULL[0] + .05, -6, label='strain grunt')
put(load('kenney-rpg-creak1', semis=-3), PULL[0] + .4, -4, label='the tree creaks over'); put(rustle(1.2), PULL[0] + .2, -8, label='needles shiver')
put(load('squeak2', semis=3), SLIP, 0, label='plug slips out (rubber squeak)'); put(load('artisticdude-swishes-swish-1'), SLIP + .02, -2); put(whoosh(.35, 600, 2000), SLIP, -6)
put(rush(BLENS - 10.45), 10.45, 0, label='tangle flies at the lens'); EVENTS[-1] = (10.95, 'tangle flies at the lens')
for dt, i, db in ((0, 'k-plate-medium-000', 4), (0, 'k-soft-heavy-001', 0), (.01, 'k-glass-light-000', -2)): put(load(i), BLENS + dt, db, label='SMACK on the lens' if db == 4 else None)
put(rattle(.4, 120), BLENS + .03, -4, label='bulbs clatter')
for dt, i, db in ((0, 'k-soft-heavy-000', 4), (0, 'k-wood-heavy-000', 0)): put(load(i), SITTHUD + dt, db, label='he lands on his butt' if db == 4 else None)
put(load('k-soft-medium-000'), BLAND, 2, label='tangle drops on his head'); put(rattle(.25, 150), BLAND, -6); put(load('ez-boings-bing-02'), BLAND + .02, -6)
put(load('venn-evil-laugh-eviljest', semis=9), LAUGH1, -2, trim=.9, fade=.2, label='tangle laughs')
# gag 2: kick it, it rolls away, rolls back, flattens him
put(load('k-punch-heavy-000', semis=3), KICK, -2, label='KICK'); put(load('kenney-rpg-cloth2'), KICK - .15, -8)
put(rollr(BWALL - KICK - .05, 7, 5), KICK + .05, -2, label='rolls away unspooling'); EVENTS.append((14.3, 'rolling (mid)'))
put(load('kenney-jingles-jingles-hit02'), YAY, -6, label='he cheers (ta-da)'); [put(load('kenney-impact-footstep-carpet-003'), YAY + .2 + k * .35, -6) for k in range(3)]
for dt, i, db in ((0, 'k-wood-heavy-001', 4), (0, 'k-soft-medium-000', 0)): put(load(i), BWALL + dt, db, label='BONK into the wall' if db == 4 else None)
put(rattle(.3, 120), BWALL + .02, -4); put(load('aeva-boing-boing', semis=3), BWALL + .05, -8)
put(sting((98, 92.5), .34), NARROW2, -4, label='its eyes narrow (dun-dun)')
put(rollr(FLAT - ROLLBACK, 4, 10), ROLLBACK, 0, label='rolls back, growing'); put(rumble(FLAT - ROLLBACK), ROLLBACK, -8)
[put(load('kenney-impact-footstep-carpet-00%d' % (k % 2)), 16.9 + k * .13, -6, label='he runs' if k == 0 else None) for k in range(4)]
for dt, i, db in ((0, 'k-soft-heavy-002', 4), (0, 'k-punch-heavy-001', 0), (.02, 'k-plate-light-000', -2)): put(load(i), FLAT + dt, db, label='SPLAT: rolled flat' if db == 4 else None)
put(load('squeak1', semis=-6), FLAT + .05, -4); put(rollr(.6, 8, 4), FLAT + .1, -8)
put(tik(2600), 17.9, -2, label='flat blink'); put(tik(2600), 18.3, -4)
put(load('rubberduck-water-40-bubble-02', semis=-5), POPUP, 0, label='POP: springs back up'); put(load('bf-cartoon-bounce-bounceyofrankie'), POPUP + .03, -4)
put(load('venn-evil-laugh-eviljest', semis=10), 18.75, -6, trim=.7, fade=.2, label='tangle laughs 2')
# gag 3: the spin -> burrito
put(load('kenney-interface-glass-003', semis=2), IDEA, -2, label='idea (ding)')
for k in range(9):
    tt = SPIN0 + np.sqrt((k + 1) * TAU / 14)
    if tt < SPINEND: put(load('artisticdude-swishes-swish-2'), tt, -4 + k * .4, label='spin swish' if k == 0 else None)
put(ratchet(SPINEND - SPIN0, 10, 45), SPIN0, -4, label='wire winds onto him'); EVENTS[-1] = (21.2, 'wire winds onto him'); put(rattle(SPINEND - SPIN0, 40), SPIN0, -8)
put(whoosh(SPINEND - 20.4, 300, 1800), 20.4, -6)
put(load('k-soft-medium-000', semis=4), LANDHEAD, 0, label='little face lands on his head'); put(load('ez-boings-bing-02', semis=4), LANDHEAD + .02, -4); put(rattle(.2, 150), LANDHEAD, -6)
for k in range(3): put(load('kenney-interface-glass-001', semis=6 + k * 2), 22.6 + k * .28, -10)
put(load('kenney-interface-glass-003', semis=5), IDEA2, -2, label='idea 2 (ding)')
for k, tt in enumerate(HOPS): put(load('ez-boings-bung-01', semis=k), tt, -4, label='hop %d (boing)' % (k + 1)); put(load('k-soft-medium-000'), tt + .02, -6)
put(load('kenney-rpg-metal-click'), PLUGIN, 2, label='plug into the socket (click)'); put(load('kenney-interface-switch-002'), PLUGIN + .02, -4)
# MID-POINT: he lights up
put(hum(.5, True), LIT - .3, -6, label='power hums up'); EVENTS[-1] = (LIT - .2, 'power hums up'); put(load('kenney-jingles-jingles-hit09'), LIT, 2, label='HE LIGHTS UP (jingle)'); put(bells(1.6, 9), LIT, -2, label='sleigh bells')
put(load('kenney-interface-confirmation-003', semis=5), LIT + .05, -6)
put(load('artisticdude-swishes-swish-1'), TADA - .1, -4); put(load('kenney-jingles-jingles-hit05'), TADA, -4, label='twirl ta-da'); put(bells(.6, 11), TADA, -8)
for k in range(5): put(crackle(.08), FLICK + k * .1, -8, label='bulb flickers' if k == 0 else None)
put(tik(3200), BPOP, 4, label='tik: one bulb dies'); put(load('kenney-interface-glass-001', semis=8), BPOP + .01, -8)
put(hum(.6, False), DARK - .05, -2, label='power sags: ALL dark')
put(tik(1800), BLINKD, 0, label='blink in the dark'); put(tik(1800), BLINKD + .1, -4)
put(load('venn-evil-laugh-eviljest', semis=12), GIG, -4, trim=.8, fade=.2, label='little face giggles')
# fix + false victory
for k in range(5):
    tt = UNSPIN[0] + np.sqrt((k + 1) * TAU / 16) * .55
    if tt < UNSPIN[1]: put(load('artisticdude-swishes-swish-2', semis=-2), tt, -6, label='unspin swish' if k == 0 else None)
for k in range(6): put(rattle(.12, 160), UNSPIN[0] + .15 + k * .17, -8, label='coils drop' if k == 0 else None)
put(load('squeak1', semis=7), TWIST - .2, -4, label='bulb screwed in (squeak)'); put(load('squeak2', semis=7), TWIST + .1, -6)
put(load('kenney-interface-click-002'), NEWBULB, 2, label='click: new bulb'); put(load('kenney-interface-confirmation-001'), NEWBULB + .05, -2, label='new bulb glows')
put(whoosh(.5, 300, 2200), THROW - .1, 2, label='he flings the string'); put(ratchet(WRAPT[1] - WRAPT[0], 30, 50), WRAPT[0], -6, label='it spirals onto the tree'); put(rustle(.6), WRAPT[0], -6)
put(load('k-soft-medium-000', semis=7), 37.35, -4, label='star lands on top'); put(hum(.35), TREELIT - .2, -10)
put(load('kenney-jingles-jingles-hit09', semis=2), TREELIT, 0, label='TREE LIGHTS UP'); put(bells(1.5, 8), TREELIT, -4)
put(sigh(.8), SIGH, -2, label='happy sigh (tears)'); [put(load('rubberduck-water-40-bubble-01', semis=8 + k), SIGH + .2 + k * .45, -10) for k in range(3)]
# twist + payoff
put(load('kenney-jingles-jingles-hit05', semis=3), WINK, -2, label='the star winks'); put(load('kenney-interface-glass-001', semis=5), WINK + .03, -6)
put(ratchet(ZIP[1] - ZIP[0], 40, 80), ZIP[0], 0, label='ZZZIP: lights slither off the tree'); EVENTS[-1] = (40.8, 'ZZZIP: lights slither off the tree'); put(rustle(.6), ZIP[0], -4)
put(whoosh(FLYB[1] - FLYB[0], 500, 1800), FLYB[0], -2, label='tangle flies to the box'); put(rattle(.4, 60), FLYB[0], -8)
for dt, i, db in ((0, 'k-wood-heavy-002' if 'k-wood-heavy-002' in SEL else 'k-wood-heavy-001', 4), (0, 'k-soft-heavy-001', 0), (.04, 'k-wood-light-001', -2)): put(load(i, semis=-3), LID + dt, db, label='box flaps SLAM' if db == 4 else None)
put(wah(1.5), WAH, -2, label='sad trombone'); EVENTS[-1] = (42.75, 'sad trombone')
put(tik(1500), TWITCH, 0, label='eye twitch'); put(tik(1500), TWITCH + .2, -4)
put(sigh(.7), SIGH2, -2, label='sigh'); put(load('kenney-rpg-cloth2'), FLAPS - .05, -4); put(load('k-wood-light-000', semis=-4), FLAPS, -2, label='box flaps open')
put(rattle(.6, 30), LIFT[0], -2, label='lifts the tangle (loop)')

# ---- music: "Jaunty Gumption" (bouncy comedy) reacts to every punchline ----
m = load('bgm-jaunty-gumption')[:N]; m = np.pad(m, ((0, max(0, N - len(m))), (0, 0)))
env = np.full(N, 10 ** (-19 / 20))
def seg(a, b, db): env[(t >= a) & (t < b)] = 10 ** (db / 20)
seg(0, NARROW - .02, -15); seg(NARROW - .02, 2.3, -28)
seg(ZIPIN - .02, 5.9, -28)
seg(PULL[0], PULL[1], -22)
seg(SLIP - .02, 12.0, -80)           # slip, the flight, the SMACK, the thud: silence
seg(12.0, 12.9, -26)                  # under the laugh
seg(BWALL - .02, 16.5, -80)           # wall bonk, narrow eyes
seg(16.5, FLAT, -20); seg(FLAT - .02, 18.5, -80)
seg(18.5, 19.3, -26)
seg(PLUGIN - .4, LIT - .02, -80)     # beat of silence before the reveal
seg(LIT - .02, 29.8, -14)             # he IS the tree: music up
seg(29.8, 33.6, -80)                  # flicker, tik, dark, giggle: silence
seg(TREELIT - .02, 39.6, -21)         # false victory, sweet
seg(39.6, 43.3, -80)                  # wink, zip, slam, sad trombone, twitch: silence
seg(43.3, DUR, -17)
env = lp(env, 12); mix = np.stack([L, R], 1) + m * env[:, None]
fo = int(.02 * SR); mix[:fo] *= np.linspace(0, 1, fo)[:, None]; mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.tanh(mix / max(1e-9, np.percentile(np.abs(mix), 99.7)) * 0.75); mix *= .9 / np.abs(mix).max()  # soft-clip only the rare transient peaks, so one hit cannot pull the whole mix down
sf.write('sound.wav', mix.astype(np.float32), SR)
rms = lambda tt: 20 * np.log10(np.sqrt(np.mean(mix[int(tt * SR): int((tt + .25) * SR)] ** 2)) + 1e-9)
lv = [(tt, lb, rms(tt)) for tt, lb in EVENTS]; top = max(v for _, lb, v in lv if lb in ('HE LIGHTS UP (jingle)', 'SPLAT: rolled flat', 'SMACK on the lens'))  # reference = the big hits
json.dump([(a, b, v - top) for a, b, v in lv], open('levels.json', 'w'))
for tt, lb, v in sorted(lv): print(f'{tt:6.2f} {lb:36s} {v:6.1f} dB  ({v - top:+.1f})' + ('  <-- QUIET' if v - top < -10 else ''))
