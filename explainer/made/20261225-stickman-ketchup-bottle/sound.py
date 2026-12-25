# Sound design for 'me vs the ketchup bottle': every action gets the sound it would really make (recorded CC0 foley from the
# stickman-video-director library; synthesized only where no recording exists, modelled on the real source), a quiet kitchen tone,
# and 'Meatball Parade' that reacts (out on every punchline, a silence beat before the cap pops).
import numpy as np, soundfile as sf, subprocess, json, os
from scipy.signal import butter, sosfilt, resample_poly
SR, DUR = 48000, 45.5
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

def rattle(d=1.0, rate=30, f0=2600):  # a ball of plastic bulbs knocking together: dense little plastic/glass clicks
    n = int(d * SR); s = np.zeros(n); tt = 0.0
    while tt < d:
        i = int(tt * SR); m = min(700, n - i); f = f0 * rng.uniform(.7, 1.4); k = np.arange(m) / SR
        s[i:i + m] += (np.sin(2 * np.pi * f * k) * np.exp(-k / .004) + 0.5 * bp(nz(m), 1500, 9000) * np.exp(-k / .002)) * rng.uniform(.4, 1)
        tt += rng.exponential(1 / rate)
    return nrm(s * np.minimum(1, np.arange(n) / SR / .02) * np.minimum(1, (d - np.arange(n) / SR) / .05))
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

TAU = 2 * np.pi
# ---- new sources for 'me vs the ketchup bottle' (synth only where the library has no recording) ----
def sizzle(d=1.2):  # hot fries still crackling from the fryer: soft fat crackles over a faint hiss
    n = int(d * SR); s = 0.25 * hp(nz(n), 3000); tt = 0.0
    while tt < d:
        i = int(tt * SR); m = min(300, n - i); s[i:i + m] += bp(nz(m), 2000, 9000) * np.exp(-np.arange(m) / 20) * rng.uniform(.3, 1); tt += rng.exponential(1 / 60)
    return nrm(s * np.minimum(1, (d - np.arange(n) / SR) / .1))
def slosh(d=0.22, f=180):  # thick sauce thumping inside a plastic bottle: a low wet 'gluck'
    n = int(d * SR); t = np.arange(n) / SR; ff = f * (1 + 0.8 * np.exp(-t / .03)); s = np.sin(2 * np.pi * np.cumsum(ff) / SR) * np.exp(-t / .06) + 0.4 * bp(nz(n), 300, 1500) * np.exp(-t / .03)
    return nrm(lp(s, 2500) * np.minimum(1, t / .004))
def gloop(d=0.7, f0=220, f1=520):  # a thick drip stretching out of a nozzle: slow squelchy rising bubble tone
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * (t / d) ** 2 + 20 * np.sin(2 * np.pi * 9 * t); s = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.7 + 0.3 * np.sin(2 * np.pi * 13 * t))
    return nrm(lp(s + 0.2 * bp(nz(n), 400, 2000), 3000) * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .05))
def slurp(d=0.35, f0=900, f1=200, rough=0.5):  # sauce sucked back in: a wet falling suction with gurgle
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * (t / d) ** 0.7; s = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 31 * t))) + rough * bp(nz(n), 500, 4000)
    return nrm(s * np.sin(np.pi * t / d) ** .5)
def raspberry(d=0.6, f=95, wob=0.0):  # air blown out through a squeezed nozzle: a flapping lip-buzz 'pfffrrt'
    n = int(d * SR); t = np.arange(n) / SR; ff = f * (1 + wob * np.sin(2 * np.pi * 3.3 * t) + 0.15 * nz(n).cumsum() / np.sqrt(n) * 0) * (1 + 0.25 * (t / d)); ph = np.cumsum(ff) / SR
    s = (2 * (ph % 1) - 1) ** 3 + 0.5 * bp(nz(n), 600, 4000) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * ph)))
    return nrm(bp(s, 70, 5000) * np.minimum(1, t / .01) * np.minimum(1, (d - t) / .06))
def hiccup(d=0.16):  # a tiny hiccup: a short voiced chirp, upward
    n = int(d * SR); t = np.arange(n) / SR; f = 380 + 600 * t / d; return nrm(bp(2 * ((np.cumsum(f) / SR) % 1) - 1, 300, 3000) * np.exp(-t / .04) * np.minimum(1, t / .003))
def burp(d=0.4):  # a little burp: low rattly voice with a falling pitch
    n = int(d * SR); t = np.arange(n) / SR; f = 140 - 50 * t / d; v = (2 * ((np.cumsum(f) / SR) % 1) - 1) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 28 * t)))
    return nrm(bp(v, 120, 1600) * np.minimum(1, t / .01) * np.exp(-t / .2))
def crunch(d=0.35):  # biting a crisp fry: a dense dry crackle burst
    n = int(d * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for _ in range(int(320 * d)): i = int(rng.random() * n * 0.8); m = min(400, n - i); s[i:i + m] += nz(m) * np.exp(-np.arange(m) / 30) * rng.uniform(.4, 1.2)
    return nrm(bp(s, 700, 8000) * np.exp(-t / (d * 0.5)) + 0.4 * lp(nz(n), 300) * np.exp(-t / .03))
def glug(k=4, gap=0.2):  # a bottle emptying all at once: big low air bubbles gulping up through thick sauce
    out = np.zeros(int((k * gap + .3) * SR))
    for j in range(k):
        f = 110 + 25 * j; d = .22; n = int(d * SR); tt = np.arange(n) / SR; ff = f * (1 + 1.2 * tt / d); i = int(j * gap * SR)
        out[i:i + n] += np.sin(2 * np.pi * np.cumsum(ff) / SR) * np.sin(np.pi * tt / d) + 0.3 * bp(nz(n), 200, 1200) * np.exp(-tt / .05)
    return nrm(lp(out, 2500))
def wheeze(d=0.5):  # air squeezed out of an empty plastic bottle: thin squeaky hiss
    n = int(d * SR); t = np.arange(n) / SR; f = 1400 - 600 * t / d; return nrm(bp(nz(n), 1500, 6000) * 0.8 + 0.5 * np.sin(2 * np.pi * np.cumsum(f) / SR) * (rng.random(n) > .3)) * np.sin(np.pi * t / d)
def popk(d=0.12):  # a cap popping off under pressure: sharp pop + air
    n = int(d * SR); t = np.arange(n) / SR; return nrm(np.sin(2 * np.pi * 300 * t) * np.exp(-t / .01) * 2 + bp(nz(n), 1000, 8000) * np.exp(-t / .02))

# ---- the spot list (times match story.js) ----
NARROW, SHAKES, DRIP, SLURP, GLARE, SLAPS, WIND, BIGSLAP, PFFT, LAUGHB = 1.8, (3.65, 3.9, 4.15, 4.4, 4.65), (5.15, 5.85), 6.0, 7.1, (8.15, 8.75), 9.9, 10.15, 10.75, 12.0
FORKOUT, IDEA1, POKES, CHOMP, TUG, FREE, GONE, CRASH, POPUP, IDEA2, GRAB2 = 13.25, 13.6, (14.75, 15.1), 15.75, (16.9, 17.6), 17.6, 17.85, 18.0, 18.45, 19.65, 20.1
SPIN, STOP, HIC, PLIP, BSET, KNUX, HUG, BALL, LIFT, CAPPOP = (20.7, 22.5), 22.7, 23.15, 23.45, 24.0, (24.35, 24.6), 25.1, (25.3, 26.4), 26.05, 27.0
RIDE, LENS, BLAND, HLAND, CAPLAND, SCREW, HEADUP, PATS, BURP = (27.6, 29.4), (29.4, 30.4), 30.75, 30.95, 31.25, 31.4, 32.0, (33.35, 33.75, 34.15), 34.55
WORM, DROPF, DROPL, TROPHY, SETDN, CRUNCH, HOP, FLIP, GLUG, TURN, TWITCH, WAH = (35.1, 35.9), 36.0, 36.65, 37.55, 38.2, 39.3, 40.15, 40.4, (40.6, 41.45), 41.75, 42.2, 41.95
IDEA3, SQZ, DIP, SUCK, FLIPUP = 43.15, 43.45, 43.9, (44.3, 44.95), 45.0
t = np.arange(N) / SR
# room tone: a quiet daytime kitchen (low air + a faint fridge hum), so silences are never digital zero
room = lp(nz(N), 300) * 0.004 + 0.0012 * np.sin(2 * np.pi * 60 * t) + bp(nz(N), 800, 3000) * 0.0008; L += room; R += room
PL = lambda k: 'owlish-home-202-plastic-plastic-0%d' % k
SL = lambda k: 'rubberduck-water-40-slime-0%d' % k

# setup
put(sizzle(1.4), 0.05, -6, label='hot fries sizzle'); put(load(PL(1)), 0.3, -10)
put(sting((123, 116), .3), 0.6, -3, label='early sting (eyes narrow)'); put(sting(), NARROW, -1, label='villain sting'); put(load('k-generic-light-000', semis=5), NARROW - .05, -8)
put(load('kenney-rpg-creak1', semis=7), 2.6, -6, label='his eyes narrow (creak)')
for k, tt in enumerate(SHAKES): put(load(PL(k % 5 + 1)), tt, -2, label='shake %d (plastic)' % (k + 1)); put(slosh(.2, 160 + k * 10), tt + .02, -4)
put(gloop(DRIP[1] - DRIP[0]), DRIP[0], -4, label='drip bulges out'); EVENTS[-1] = (5.5, 'drip bulges out'); put(load(SL(1)), DRIP[0] + .1, -8)
put(slurp(.3), SLURP, 0, label='SLURP: drip sucked back in'); put(load(SL(2), semis=4), SLURP, -6)
put(load('kenney-rpg-cloth1'), GLARE - .1, -8); put(tik(1500), GLARE, -2, label='angry brows (tik)')
# gag: slaps
for k, tt in enumerate(SLAPS): put(load('k-punch-medium-000', semis=2), tt, 0, label='slap %d on the bottle' % (k + 1)); put(load(PL(k + 2)), tt, -2); put(slosh(.2, 140), tt + .02, -4); put(load('squeak1', semis=4 + k * 2), tt + .1, -6)
put(whoosh(.3, 300, 1400), WIND, -4, label='wind-up whoosh')
for dt, i, db in ((0, 'k-punch-heavy-000', 4), (0, PL(5), 0), (.01, 'k-soft-heavy-000', -2)): put(load(i), BIGSLAP + dt, db, label='BIG SLAP' if db == 4 else None)
put(load('squeak2', semis=-2), BIGSLAP + .1, -4, label='cheeks bulge (squeak)')
put(raspberry(.65, 90), PFFT, 2, label='PFFFT: raspberry in his face'); put(whoosh(.5, 1500, 400), PFFT, -6)
put(load('venn-evil-laugh-eviljest', semis=8), LAUGHB, -2, trim=.9, fade=.2, label='bottle laughs'); put(load('kenney-rpg-cloth2'), 12.3, -8)
# gag: fork
put(load('kenney-rpg-draw-knife1', semis=3), FORKOUT, -2, label='fork drawn (metal)'); put(load('kenney-interface-glass-003', semis=2), IDEA1, -2, label='idea (ding)')
for k, tt in enumerate(POKES): put(load('k-metal-light-000' if k == 0 else 'k-metal-light-001', semis=4), tt, 0, label='fork pokes the nozzle %d' % (k + 1)); put(load(PL(3), semis=3), tt, -6)
for dt, i, db in ((0, 'k-punch-medium-000', 2), (0, 'k-metal-medium-000', 0), (.01, 'kenney-rpg-metal-click', -2)): put(load(i, semis=2), CHOMP + dt, db, label='CHOMP: it bites the fork' if db == 2 else None)
put(grunt(.8), 16.0, -6, label='bottle growls'); put(stretch(TUG[1] - TUG[0]), TUG[0], -4, label='tug: fork strains'); put(grunt(.7), TUG[0] + .05, -8)
put(load('aeva-boing-boing', semis=-2), FREE, 0, label='fork springs free (boing)'); put(whoosh(.3, 1800, 500), FREE + .05, -2, label='he flies back')
for dt, i, db in ((0, 'k-metal-heavy-000', 4), (.05, 'k-metal-medium-000', 0), (.12, 'k-plate-heavy-000', -2), (.0, 'k-soft-heavy-001', -2)): put(load(i), CRASH + dt, db, label='CRASH: pans behind the counter' if db == 4 else None)
put(load('venn-evil-laugh-eviljest', semis=10), 18.15, -6, trim=.6, fade=.15)
put(load('bf-cartoon-bounce-bounceyofrankie'), POPUP, -2, label='POP: he springs back up'); put(load('ez-boings-bing-02', semis=-3), POPUP + .05, -6)
put(load('kenney-interface-glass-003', semis=5), IDEA2, -2, label='idea 2 (ding)'); put(load(PL(4)), GRAB2, -2, label='grabs the bottle'); put(slosh(.25, 150), GRAB2 + .01, 0); put(load('k-soft-medium-000', semis=3), GRAB2, -2)
# gag: windmill
for k in range(10):
    q = (k + 1) / 10; tt = SPIN[0] + (SPIN[1] - SPIN[0]) * np.sqrt(q)
    put(load('artisticdude-swishes-swish-2' if k % 2 else 'artisticdude-swishes-swish-1', semis=k * .5), tt, -4 + k * .3, label='windmill swish' if k == 0 else None)
put(whoosh(SPIN[1] - SPIN[0], 300, 1800), SPIN[0], -6); put(stretch(1.2), 21.0, -10)
put(load('squeak3', semis=-3), STOP, -2, label='skids to a stop')
put(hiccup(), HIC, 2, label='hic!'); put(load('rubberduck-water-40-bubble-01', semis=8), PLIP + .02, 0); put(load('rubberduck-water-40-bubble-03', semis=6), PLIP, 0, label='plip: one bubble')
# mid-point: hug, balloon, pop, rocket
for dt, i, db in ((0, 'k-wood-heavy-000', 2), (0, PL(1), 0)): put(load(i), BSET + dt, db, label='bottle slammed on the counter' if db == 2 else None)
for k, tt in enumerate(KNUX): put(crack(), tt, 0, pan=(-.3 if k == 0 else .3), label='knuckle crack %d' % (k + 1))
put(load('kenney-rpg-cloth2'), HUG - .05, -4); put(load('k-soft-medium-000'), HUG, -2, label='bear hug')
put(stretch(BALL[1] - BALL[0]), BALL[0], -2, label='bottle balloons up (stretch)'); EVENTS[-1] = (25.8, 'bottle balloons up (stretch)'); put(grunt(BALL[1] - BALL[0]), BALL[0] + .05, -6)
put(load('kenney-rpg-creak1', semis=4), LIFT, -4, label='lifts him off the floor'); put(riser(.9, 400, 1100), LIFT, -14)
put(popk(), CAPPOP, 4, label='POP: cap flies off'); put(load('rubberduck-water-40-bubble-02', semis=-4), CAPPOP, 0); put(whoosh(.4, 2000, 600), CAPPOP + .03, -4)
put(raspberry(RIDE[1] - RIDE[0] + .2, 85, 0.25), RIDE[0], 0, label='PFFFRRRT: deflating rocket ride'); EVENTS[-1] = (28.5, 'PFFFRRRT: deflating rocket ride'); put(whoosh(RIDE[1] - RIDE[0], 400, 1600), RIDE[0], -8)
put(rush(.7), LENS[0], 0, label='rockets at the lens'); EVENTS[-1] = (29.85, 'rockets at the lens'); put(whoosh(.35, 1800, 300), 30.1, 0, label='swerves past'); put(raspberry(1.0, 110, .3), LENS[0], -6)
put(load(PL(2)), BLAND, 0, label='bottle lands upright'); put(load('k-wood-light-000'), BLAND, -4); put(load('ez-boings-bung-01', semis=4), BLAND + .02, -8)
for dt, i, db in ((0, 'k-soft-heavy-002', 4), (0, 'k-wood-heavy-001', 0), (.06, 'k-metal-light-001', -6)): put(load(i), HLAND + dt, db, label='FACE-PLANT on the counter' if db == 4 else None)
put(load(PL(3), semis=5), CAPLAND, 2, label='cap lands'); put(tik(2200), CAPLAND, 6); put(load('k-plate-light-001', semis=6), CAPLAND, -2); put(ratchet(.2, 50, 80), SCREW - .1, -6); put(load('kenney-interface-click-002'), SCREW + .1, 0, label='cap screws on (click)')
for k in range(3): put(load('kenney-interface-glass-001', semis=6 + k * 2), 32.2 + k * .28, -10)
put(load('squeak1', semis=-5), HEADUP, -6, label='he lifts his head (squeak)')
# tender: burp the bottle
for k, tt in enumerate(PATS): put(load('k-soft-medium-001'), tt, -2, label='pat %d' % (k + 1)); put(load(PL(4), semis=4), tt, -10)
put(burp(.4), BURP, 0, label='tiny burp')
put(gloop(WORM[1] - WORM[0], 160, 420), WORM[0], -4, label='ketchup worm squeezes out'); EVENTS[-1] = (35.5, 'ketchup worm squeezes out'); put(load(SL(3)), WORM[0] + .2, -8)
put(load('rubberduck-water-40-bubble-01', semis=2), DROPF, -2, label='drop lets go'); put(riser(.5, 1200, 500), DROPF + .05, -16)
put(load(SL(4), semis=3), DROPL, 0, label='plip: drop lands on the fry'); put(load('kenney-interface-glass-001', semis=7), DROPL + .05, -6)
put(load('kenney-jingles-jingles-hit09'), TROPHY, 0, label='TROPHY fanfare'); put(sigh(.8), TROPHY + .5, -4, label='happy sigh')
put(load('k-wood-light-001'), SETDN, -2, label='bottle set down'); put(load(PL(5)), SETDN, -6)
put(crunch(.35), CRUNCH, 2, label='CRUNCH'); put(crunch(.25), CRUNCH + .35, -2)
put(sting((98, 92.5), .3), 39.65, -4, label='its eye opens (dun-dun)')
# twist: it empties itself
put(load('ez-boings-bung-01', semis=2), HOP, -2, label='bottle hops'); put(load('artisticdude-swishes-swish-5'), FLIP - .05, -2, label='flips upside down')
put(glug(4, .2), GLUG[0], 2, label='GLUG GLUG'); EVENTS[-1] = (40.75, 'GLUG GLUG'); put(load(SL(5), semis=-4), GLUG[0] + .1, -4); put(load(SL(6), semis=-5), GLUG[0] + .45, -4)
for dt, i, db in ((0, 'rubberduck-water-40-splash-01', 2), (0, SL(1), 0)): put(load(i, semis=-5), 41.3 + dt, db, label='BLOORP: ketchup mountain' if db == 2 else None)
put(load('rubberduck-water-40-bubble-02', semis=-2), 41.45, -6)
put(load('kenney-rpg-cloth1'), TURN, -6, label='he turns'); put(wah(1.4), WAH, -2, label='sad trombone'); EVENTS[-1] = (42.4, 'sad trombone')
put(tik(1500), TWITCH, 0, label='eye twitch'); put(tik(1500), TWITCH + .2, -4)
# loop: squeeze, dip, slurp it all back
put(load('kenney-interface-glass-003', semis=7), IDEA3, -2, label='idea 3 (ding)'); put(wheeze(.45), SQZ, 0, label='squeezes the empty bottle (wheeze)')
put(load(SL(2), semis=-3), DIP, 0, label='nozzle dips in (squelch)')
put(slurp(SUCK[1] - SUCK[0], 200, 1200, .7), SUCK[0], 2, label='SHLOOORP: it all sucks back in'); EVENTS[-1] = (44.55, 'SHLOOORP: it all sucks back in'); put(load(SL(3), semis=-6), SUCK[0], -4)
put(load(PL(1)), FLIPUP - .05, -4, label='flips it over (loop)'); put(load('artisticdude-swishes-swish-1'), FLIPUP - .1, -8)

# ---- music: "Meatball Parade" (bouncy food comedy) reacts to every punchline ----
m = load('bgm-meatball-parade')[:N]; m = np.pad(m, ((0, max(0, N - len(m))), (0, 0)))
env = np.full(N, 10 ** (-19 / 20))
def seg(a, b, db): env[(t >= a) & (t < b)] = 10 ** (db / 20)
seg(0, 0.58, -15); seg(0.58, 1.0, -26); seg(1.0, NARROW - .02, -16); seg(NARROW - .02, 2.4, -28)
seg(SLURP - .05, 6.5, -80)            # drip slurped back: silence
seg(BIGSLAP - .02, 12.0, -80)         # the big slap, the raspberry: silence
seg(12.0, 12.9, -26)                  # under the laugh
seg(CHOMP - .02, 16.4, -80)           # chomp
seg(TUG[0], FREE, -22); seg(FREE - .02, 18.4, -80)  # the fork, the crash
seg(HIC - .05, 23.8, -80)             # hic... plip
seg(BALL[1], CAPPOP, -80)             # a beat of silence before the pop
seg(CAPPOP + .3, LENS[1], -13)        # the rocket ride: music UP
seg(LENS[1], 32.6, -80)               # landing, cap screws on
seg(33.0, 35.0, -24)                  # tender pats
seg(35.0, 37.5, -80)                  # the drop: silence
seg(37.5, 39.5, -20)                  # false victory, sweet
seg(39.5, 43.1, -80)                  # eye opens, glug, trombone, twitch: silence
seg(43.1, DUR, -18)
env = lp(env, 12); mix = np.stack([L, R], 1) + m * env[:, None]
fo = int(.02 * SR); mix[:fo] *= np.linspace(0, 1, fo)[:, None]; mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.tanh(mix / max(1e-9, np.percentile(np.abs(mix), 99.7)) * 0.75); mix *= .9 / np.abs(mix).max()
sf.write('sound.wav', mix.astype(np.float32), SR)
rms = lambda tt: 20 * np.log10(np.sqrt(np.mean(mix[int(tt * SR): int((tt + .25) * SR)] ** 2)) + 1e-9)
lv = [(tt, lb, rms(tt)) for tt, lb in EVENTS]; top = max(v for _, lb, v in lv if lb in ('BIG SLAP', 'CRASH: pans behind the counter', 'POP: cap flies off'))
json.dump([(a, b, v - top) for a, b, v in lv], open('levels.json', 'w'))
for tt, lb, v in sorted(lv): print(f'{tt:6.2f} {lb:40s} {v:6.1f} dB  ({v - top:+.1f})' + ('  <-- QUIET' if v - top < -10 else ''))
