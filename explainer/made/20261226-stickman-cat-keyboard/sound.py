# Sound design for 'me vs my cat when i work': every action gets the sound it would really make (recorded CC0 foley from the
# stickman-video-director library, real cat recordings by kerzoven; synthesized only where no recording exists, modelled on the real source),
# a quiet home-office tone, and 'Quirky Dog' that reacts (out on every punchline); 'Local Forecast - Elevator' as the awkward call hold music.
import numpy as np, soundfile as sf, subprocess, json, os
from scipy.signal import butter, sosfilt, resample_poly
SR, DUR = 48000, 46.0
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

# ---- new sources for 'me vs my cat when i work' (synth only where the library has no recording) ----
def chime(notes=(659.3, 987.8), d=0.32):  # a video-call 'join' chime: two soft marimba-like tones going up (sine + quick-decaying overtone)
    out = []
    for f in notes:
        n = int(d * SR); tt = np.arange(n) / SR; out.append((np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(2 * np.pi * 4 * f * tt) * np.exp(-tt / .03)) * np.minimum(1, tt / .004) * np.exp(-tt / .18))
    return nrm(np.concatenate(out))
def bonk(d=0.35):  # a computer error alert: a short hollow 'bonk' (two detuned low sines with a wooden knock)
    n = int(d * SR); tt = np.arange(n) / SR; s = np.sin(2 * np.pi * 330 * tt) + 0.6 * np.sin(2 * np.pi * 247 * tt) + 0.4 * bp(nz(n), 200, 1500) * np.exp(-tt / .01)
    return nrm(s * np.minimum(1, tt / .003) * np.exp(-tt / .09))
def gasp(d=0.35):  # a sharp inhale of horror: breathy noise rising
    n = int(d * SR); tt = np.arange(n) / SR; return nrm(bp(nz(n), 700, 3500) * (tt / d) ** 0.6 * np.minimum(1, (d - tt) / .03))
def squeal(d=0.4, f0=1800, f1=900):  # a face squeaking down a window pane: rubbery stick-slip squeal
    n = int(d * SR); tt = np.arange(n) / SR; f = f0 + (f1 - f0) * tt / d; s = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 45 * tt)))
    return nrm(bp(s, 500, 5000) * np.minimum(1, tt / .02) * np.minimum(1, (d - tt) / .03))
def yawn(d=0.7):  # a small cat-sized yawn: a breathy rising-falling voiced 'aaawm'
    n = int(d * SR); tt = np.arange(n) / SR; f = 420 + 180 * np.sin(np.pi * tt / d); v = 2 * ((np.cumsum(f) / SR) % 1) - 1
    return nrm((bp(v, 300, 2500) * 0.5 + bp(nz(n), 600, 3000)) * np.sin(np.pi * tt / d) ** 1.5)
def bloop(d=0.26):  # call ended: two soft tones going down
    return chime((783.99, 523.25), d)

# ---- the spot list (times match story.js) ----
NARROW0, NARROW, GLANCE, STEPS, FLOP, ERR, TWITCH1 = 0.6, 1.8, 3.0, (3.7, 4.0, 4.3, 4.6), 5.0, 5.95, 7.0
LIFT, POP1, SETF, DUST, LOOKDN, TIK1, MEW1, BLINK = (7.85, 8.75), 8.8, 9.65, 9.95, 10.9, 11.55, 12.6, 12.85
BOXOUT, BOXSH, PERK, LEAPIN, INBOX, FLAPS, FIST = 13.65, (14.0, 14.3), 14.35, 15.15, 15.45, 15.7, 16.3
BOXUP, PATTER, BOXHOP, BOXLAND, LCLICK, POPHEAD, CHASE, SKID = 17.25, (17.45, 18.2), 18.3, 18.7, 19.3, 19.7, (20.2, 22.2), (20.85, 21.55)
DOTFACE, WIGGLE, POUNCE, FACEHIT, TIP, CRASH, CATLAND, PRESS, CHIME = 22.45, 22.75, (23.2, 24.2), 24.3, 24.6, 24.95, 25.25, 25.9, 26.1
POPUP2, DIVE, DLAND, LOVE, CATSUP, STAR, ENDCALL, TIE, FAST = 28.2, (29.0, 29.85), 29.9, 30.45, 30.95, 32.2, 32.8, 33.25, (33.4, 34.4)
NARROW2, CLIMB, FLOPHIM, TWITCH2, LP2, SNAP, CHASE2, BONK, LENS2, SPLAT, SLIDE = 34.9, 35.85, 36.45, 37.5, 38.0, 38.6, (38.85, 39.75), 39.8, (40.2, 40.9), 40.9, (41.0, 41.4)
PURR, YAWN, TIEOFF, CATHOP, HIMSIT = 41.75, 43.1, 43.6, 44.15, 44.35
t = np.arange(N) / SR
# room tone: a quiet home office (soft air + a faint laptop fan), so silences are never digital zero
room = lp(nz(N), 300) * 0.004 + bp(nz(N), 2000, 6000) * 0.0006 + 0.0008 * np.sin(2 * np.pi * 120 * t); L += room; R += room
CK = lambda k: 'kenney-interface-click-00%d' % (k % 5 + 1)
FS = lambda k: 'kenney-impact-footstep-carpet-00%d' % [0, 1, 3][k % 3]
def typing(a, b, rate=11, db=-5, label=None, semis=0):  # laptop keys: plastic key clicks at a human typing rhythm (recorded clicks + a soft thock)
    tt = a; k = 0
    while tt < b:
        put(load(CK(int(rng.random() * 5)), semis=semis + rng.uniform(-1, 2)), tt, db + rng.uniform(-3, 1), pan=-0.1, label=label if k == 0 else None); k += 1; tt += rng.exponential(1 / rate) + 0.02
def mash(tt, n=7, db=-2, label=None):  # many keys pressed at once by a body: a dense cluster of clicks + a plastic thump
    for k in range(n): put(load(CK(k), semis=rng.uniform(-3, 3)), tt + k * 0.012, db - k * 0.6, label=label if k == 0 else None)
    put(load('k-plate-light-000', semis=-4), tt, db - 6)
# setup
typing(0.05, 3.85, label='typing (laptop keys)')
put(sting((123, 116), .3), NARROW0, -4, label='early sting (her eyes narrow)'); put(sting(), NARROW, -1, label='villain sting'); put(load('k-generic-light-000', semis=5), NARROW - .05, -9)
put(load('kenney-rpg-cloth1'), GLANCE, -8, label='his glance (cloth)')
for k, tt in enumerate(STEPS): put(load(FS(k), semis=4), tt, -4, label='paw step %d on the keys' % (k + 1)); mash(tt + .01, 2, -6)
put(load('k-soft-heavy-000'), FLOP, 0, label='FLOP: she lies down on the keyboard'); mash(FLOP, 9, -1)
put(bonk(), ERR, 0, label='error alert (bonk)')
put(tik(1500), TWITCH1, 0, label='eye twitch'); put(tik(1500), TWITCH1 + .2, -4)
# gag: the lift
put(load('kenney-rpg-cloth2'), LIFT[0] - .05, -6); put(stretch(LIFT[1] - LIFT[0]), LIFT[0], -2, label='she stretches like liquid'); EVENTS[-1] = (8.3, 'she stretches like liquid'); put(grunt(.8), LIFT[0] + .05, -8)
put(load('kerzoven-cat-cat-softmew', semis=-2), 8.1, -6, label='annoyed mew')
put(popk(), POP1, 2, label='POP: off the keyboard'); put(load('aeva-boing-boing', semis=3), POP1 + .02, -4)
put(load('k-soft-light-000' if False else 'k-soft-medium-001', semis=4), SETF, -2, label='she lands on the floor'); put(load(FS(0)), SETF, -4)
for k in range(3): put(load('k-punch-medium-001', semis=7), DUST + k * .12, -10 - k, label='dusts his hands' if k == 0 else None)
typing(10.1, 11.4, label='typing again')
put(tik(2600), TIK1, 2, label='empty floor (tik)'); put(whoosh(.3, 400, 2000), 12.12, -4, label='whip up')
put(load('kerzoven-cat-cat-softmew', semis=2), MEW1, -2, label='mew'); put(load('kenney-interface-glass-001', semis=4), BLINK, -10, label='slow blink (tink)')
# gag: the box
put(load('kenney-rpg-book-place1', semis=-6), BOXOUT, 0, label='cardboard box out'); put(load('k-soft-medium-000', semis=-2), BOXOUT, -6)
for k, tt in enumerate(BOXSH): put(load('kenney-rpg-book-flip%d' % (k + 1), semis=-5), tt, -2, label='box shake %d (cardboard)' % (k + 1)); put(load('k-soft-medium-002', semis=-4), tt, 0); put(load('kenney-rpg-book-place3', semis=-7), tt, -2)
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak3', semis=6), PERK, -4, label='ears perk (squeak)')
put(whoosh(.3, 600, 2000), LEAPIN, -4, label='she leaps'); put(load('k-soft-heavy-001', semis=-2), INBOX, 2, label='THUD into the box'); put(load('kenney-rpg-book-place2', semis=-8), INBOX, 0)
put(load('kenney-rpg-book-close', semis=-4), FLAPS, 0, label='flaps fold shut')
put(load('artisticdude-swishes-swish-3'), FIST - .1, -2, label='fist pump (swish)'); typing(16.65, 17.6, label='typing (victory)')
put(load('ez-boings-bing-02', semis=2), BOXUP, 0, label='box grows legs (boing)')
tt = PATTER[0]
while tt < PATTER[1]: put(load(FS(int(tt * 20)), semis=7), tt, -6, label='box tiptoes' if tt == PATTER[0] else None); tt += .09
put(load('ez-boings-bung-01', semis=3), BOXHOP, -2, label='box hops up'); put(load('kenney-rpg-book-place3', semis=-6), BOXLAND, 2, label='box lands on the keyboard'); mash(BOXLAND, 6, -4)
put(load('kenney-interface-click-003', semis=-6), LCLICK, 2, label='laser pointer click'); put(load('kenney-rpg-metal-click', semis=4), LCLICK, -6)
put(load('kenney-rpg-book-open', semis=-4), POPHEAD, 0, label='flaps burst open'); put(load('kerzoven-cat-cat-mewfood', semis=3), POPHEAD + .1, -4, trim=.5, fade=.1)
# gag: the laser chase
tt = CHASE[0]
while tt < CHASE[1]: put(load(FS(int(tt * 30)), semis=6), tt, -7, label='paws sprinting' if tt == CHASE[0] else None); tt += .075
put(whoosh(CHASE[1] - CHASE[0], 400, 1400), CHASE[0], -10)
for k, tt in enumerate(SKID): put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak%d' % [1, 2][k], semis=-2), tt, 0, label='skid %d (squeak)' % (k + 1)); put(squeal(.3, 2200, 1500), tt, -8)
put(load('kenney-interface-glass-002', semis=7), DOTFACE, -4, label='dot lands on his forehead (tink)'); put(rustle(.45), WIGGLE, -4, label='butt wiggle')
put(rush(1.0), POUNCE[0], 0, label='she pounces at the lens'); EVENTS[-1] = (23.8, 'she pounces at the lens'); put(load('kerzoven-cat-cat-mewfood', semis=6), POUNCE[0] + .2, -6, trim=.6, fade=.1)
for dt, i, db in ((0, 'k-soft-heavy-002', 3), (0, 'kenney-rpg-cloth3', -2)): put(load(i), FACEHIT + dt, db, label='lands on his face' if db == 3 else None)
put(load('kenney-rpg-creak2', semis=-2), TIP, -2, label='chair tips (creak)')
for dt, i, db in ((0, 'k-wood-heavy-000', 4), (.03, 'k-metal-heavy-000', 0), (.06, 'k-soft-heavy-003', 0), (.15, 'k-metal-light-002', -4)): put(load(i), CRASH + dt, db, label='CRASH: chair and him on the floor' if db == 4 else None)
put(load('k-soft-medium-003', semis=5), CATLAND, -2, label='she lands on the keyboard'); mash(CATLAND, 4, -6)
# mid-point: the video call
put(load('kenney-interface-click-001', semis=-3), PRESS, 4, label='ONE key pressed'); put(chime(), CHIME, 2, label='video call joins (chime)'); EVENTS[-1] = (26.2, 'video call joins (chime)')
put(load('ez-boings-bing-01-0', semis=-2), POPUP2, -2, label='he pops up'); put(gasp(.35), POPUP2 + .05, 2, label='gasp')
put(whoosh(.85, 300, 1800), DIVE[0], -2, label='the dive (whoosh)'); EVENTS[-1] = (29.4, 'the dive (whoosh)')
for dt, i, db in ((0, 'k-wood-heavy-001', 4), (0, 'k-soft-heavy-004', 0), (.05, 'k-plate-light-001', -6)): put(load(i), DLAND + dt, db, label='FACE-PLANT on the desk' if db == 4 else None)
for k in range(7): put(popk(.08), LOVE + .05 + k * .14, -6 + (k % 2) * 2, pan=(k % 3 - 1) * .4, label='hearts pop' if k == 0 else None)
put(load('kenney-jingles-jingles-pizzi01'), LOVE, -2, label='the boss loves it (pizzicato)')
for k, (i, s) in enumerate((('kerzoven-cat-cat-mewpurr', 0), ('kerzoven-cat-cat-softmew', 3), ('kerzoven-cat-cat-mewpurr2', -3), ('kerzoven-cat-cat-softmew', 6), ('kerzoven-cat-cat-mewfood', 1))): put(load(i, semis=s), CATSUP + k * .09, -2 - k, pan=(k - 2) * .3, trim=.8, fade=.15, label='everyone holds up a cat (mews)' if k == 0 else None)
put(load('k-punch-medium-002', semis=4), STAR, 2, label='gold star slapped on'); put(load('kenney-rpg-book-place1', semis=4), STAR, -4); put(load('kenney-jingles-jingles-hit09'), STAR + .05, -2, label='star fanfare')
put(bloop(), ENDCALL, 0, label='call ends (bloop)')
# act 3: role reversal
put(popk(.1), TIE, 0, label='tiny tie appears (pop)'); put(load('kenney-rpg-cloth4', semis=4), TIE, -6)
typing(FAST[0], 35.6, rate=26, db=0, label='she types at full speed', semis=4)
put(sting((98, 92.5), .3), NARROW2, -2, label='his eyes narrow (dun-dun)')
put(load('kenney-rpg-cloth1'), CLIMB, -4, label='he climbs up'); put(load('kenney-rpg-creak3'), CLIMB + .2, -6)
for dt, i, db in ((0, 'k-soft-heavy-000', 3), (0, 'k-wood-medium-000', -2)): put(load(i), FLOPHIM + dt, db, label='FLOP: he lies across the keyboard' if db == 3 else None)
mash(FLOPHIM, 12, -1)
put(tik(1400), TWITCH2, 4, label='her eye twitch'); put(tik(1400), TWITCH2 + .15, -4); put(load('kenney-interface-click-003', semis=-6), LP2, 2, label='she clicks the laser'); put(load('kenney-rpg-metal-click', semis=4), LP2, -6)
put(whoosh(.2, 1500, 500), SNAP, -2, label='his head snaps round'); put(load('ez-boings-bing-02', semis=5), SNAP + .02, -6)
tt = CHASE2[0]
while tt < CHASE2[1]: put(load(FS(int(tt * 30)), semis=-3), tt, -4, label='he crawls after the dot' if tt == CHASE2[0] else None); tt += .1
for dt, i, db in ((0, 'k-wood-heavy-002', 4), (0, 'k-plank-medium-000', -2), (.02, 'aeva-boing-boing', -4)): put(load(i, semis=(-3 if 'boing' in i else 0)), BONK + dt, db, label='BONK: head into the desk' if db == 4 else None)
put(rush(.7), LENS2[0], -2, label='he leaps at the lens'); EVENTS[-1] = (40.6, 'he leaps at the lens')
for dt, i, db in ((0, 'k-soft-heavy-001', 4), (0, 'k-glass-light-000', -2)): put(load(i), SPLAT + dt, db, label='SPLAT: face on the glass' if db == 4 else None)
put(squeal(.42, 1600, 700), SLIDE[0], 0, label='face squeaks down the glass'); EVENTS[-1] = (41.15, 'face squeaks down the glass')
put(load('kerzoven-cat-cat-purrsleepy-loop', semis=-5), PURR, -2, trim=1.2, fade=.3, label='he purrs in the box')
put(yawn(.6), YAWN, -2, label='her yawn'); put(load('artisticdude-swishes-swish-6'), TIEOFF, -4, label='tie flicked off')
put(load('ez-boings-bing-01-0', semis=4), 43.95, -4, label='he springs out of the box'); put(load('k-soft-medium-004', semis=5), CATHOP, -4, label='she lands on her corner')
put(load('kenney-rpg-creak1', semis=3), HIMSIT, -4, label='back in the chair (creak)'); put(load('k-soft-medium-000'), HIMSIT, -6)
typing(44.45, DUR - .1, label='typing (loop)')

# ---- music: "Quirky Dog" (bouncy pet comedy) reacts; "Local Forecast - Elevator" is the awkward on-hold silence of the call ----
m = load('bgm-quirky-dog')[:N]; m = np.pad(m, ((0, max(0, N - len(m))), (0, 0)))
e = load('bgm-local-forecast-elevator', off=2.0)[:N]; e = np.pad(e, ((0, max(0, N - len(e))), (0, 0))); e = np.roll(e, int(26.7 * SR), axis=0)
env = np.full(N, 10 ** (-19 / 20)); env2 = np.zeros(N)
def seg(a, b, db, ev=None): (ev if ev is not None else env)[(t >= a) & (t < b)] = 10 ** (db / 20)
seg(0, NARROW0 - .02, -16); seg(NARROW0 - .02, 1.1, -26); seg(1.1, NARROW - .02, -18); seg(NARROW - .02, 2.4, -28)
seg(FLOP - .02, 6.6, -80)                    # flop, error box, deadpan: silence
seg(7.6, POP1, -26); seg(POP1 - .02, 9.3, -80)  # the stretch... pop
seg(TIK1 - .1, 12.5, -80)                   # empty floor: silence
seg(12.5, 13.4, -26)
seg(INBOX - .02, 16.0, -80)                  # thud, flaps shut
seg(BOXLAND - .02, 19.25, -80)               # the box lands on the keyboard
seg(19.25, 20.2, -24); seg(CHASE[0], CHASE[1], -15)  # chase: music UP
seg(22.2, POUNCE[0], -24); seg(POUNCE[0], FACEHIT, -18)
seg(FACEHIT - .02, PRESS - .2, -80)          # face, crash, landing
seg(PRESS - .2, 32.0 if False else LOVE - .05, -80)  # the call: music out (only the elevator hold music)
seg(26.7, 28.15, -22, env2); seg(28.15, 28.3, -40, env2)
seg(LOVE - .05, ENDCALL, -13)                # the boss loves it: music UP
seg(ENDCALL, 33.15, -80); seg(33.15, NARROW2 - .05, -18)
seg(NARROW2 - .05, 35.5, -80); seg(35.5, FLOPHIM, -22); seg(FLOPHIM - .02, 37.2, -80)
seg(37.2, TWITCH2 + .4, -80); seg(TWITCH2 + .4, BONK, -17)
seg(BONK - .02, 40.25, -80); seg(40.25, SPLAT, -24); seg(SPLAT - .02, 41.6, -80)
seg(41.6, 43.0, -26); seg(43.0, DUR, -18)
env = lp(env, 12); env2 = lp(env2, 12); mix = np.stack([L, R], 1) + m * env[:, None] + e * env2[:, None]
fo = int(.02 * SR); mix[:fo] *= np.linspace(0, 1, fo)[:, None]; mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.tanh(mix / max(1e-9, np.percentile(np.abs(mix), 99.7)) * 0.75); mix *= .9 / np.abs(mix).max()
sf.write('sound.wav', mix.astype(np.float32), SR)
rms = lambda tt: 20 * np.log10(np.sqrt(np.mean(mix[int(tt * SR): int((tt + .25) * SR)] ** 2)) + 1e-9)
lv = [(tt, lb, rms(tt)) for tt, lb in EVENTS]; top = max(v for _, lb, v in lv if lb in ('CRASH: chair and him on the floor', 'FACE-PLANT on the desk', 'BONK: head into the desk'))
json.dump([(a, b, v - top) for a, b, v in lv], open('levels.json', 'w'))
for tt, lb, v in sorted(lv): print(f'{tt:6.2f} {lb:40s} {v:6.1f} dB  ({v - top:+.1f})' + ('  <-- QUIET' if v - top < -10 else ''))
