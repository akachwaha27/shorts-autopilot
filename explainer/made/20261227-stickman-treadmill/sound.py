import numpy as np, soundfile as sf, subprocess, json, os
from scipy.signal import butter, sosfilt, resample_poly
SR = 48000
KS = [0, 3.5, 5.4, 31.6, 34.4, 35.4, 36.4, 45.0]; SPD = [1, 1.4, 1, 1.5, 1, 1.5, 1]; KT = [0]
for _i in range(len(SPD)): KT.append(KT[_i] + (KS[_i + 1] - KS[_i]) / SPD[_i])
TOUT = lambda s: float(np.interp(s, KS, KT)); STORY = lambda T: np.interp(T, KT, KS)  # story time <-> output time (shots 4 and 26-28 play faster)
DUR = round(TOUT(45.0), 2)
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
def put(a, t, db=0.0, pan=0.0, trim=None, fade=0.02, label=None, bkey=None):
    a = a.copy()
    if trim: a = a[: int(trim * SR)]; f = min(int(fade * SR), len(a)); a[-f:] *= (np.linspace(1, 0, f)[:, None] if a.ndim == 2 else np.linspace(1, 0, f))
    if a.ndim == 1: a = np.stack([a, a], 1)
    db += BOOST.get(bkey or label, 0); g = 10 ** (db / 20); t = TOUT(t); i0 = int(t * SR); n = min(len(a), N - i0)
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

# ---- new sources for 'me vs the treadmill' (synth only where the library has no recording) ----
def beep(f=2700, d=0.12):  # a treadmill console beep: a piezo buzzer, a hard square-ish tone through a tiny plastic grille
    n = int(d * SR); tt = np.arange(n) / SR; s = np.sign(np.sin(2 * np.pi * f * tt)) * 0.5 + np.sin(2 * np.pi * f * tt) * 0.5
    return nrm(bp(s, 1200, 9000) * np.minimum(1, tt / .003) * np.minimum(1, (d - tt) / .006))
def beeps(fs, d=0.07, gap=0.03):
    return nrm(np.concatenate([np.concatenate([beep(f, d), np.zeros(int(gap * SR))]) for f in fs]))
def motor(v):  # a treadmill drive: a DC motor whine whose pitch follows the belt speed, the belt slats thumping over the deck, roller hum
    ph = np.cumsum(90 + v * 0.55) / SR; wh = np.sin(2 * np.pi * ph) * 0.5 + np.sin(2 * np.pi * 2 * ph) * 0.3 + np.sin(2 * np.pi * 3.02 * ph) * 0.15
    slat = np.cumsum(v / 70.0) / SR; th = (np.abs(np.sin(np.pi * slat)) ** 12) * lp(nz(N), 500) * 3
    hum = lp(nz(N), 200) * 0.8; lvl = np.clip(v / 1600, 0, 1) ** 0.6
    return (bp(wh, 80, 4000) * 0.5 + th * 0.7 + hum) * lvl
def hydraulic(d=1.0, f0=110, f1=210):  # a treadmill lift motor raising the deck: a strained geared whine rising, with gear chatter
    n = int(d * SR); tt = np.arange(n) / SR; f = f0 + (f1 - f0) * tt / d; ph = np.cumsum(f) / SR
    s = np.sin(2 * np.pi * ph) + 0.5 * np.sign(np.sin(2 * np.pi * 3 * ph)) * 0.4 + 0.3 * bp(nz(n), 400, 2500) * (np.sin(2 * np.pi * 35 * tt) > 0.3)
    return nrm(bp(s, 70, 5000) * np.minimum(1, tt / .05) * np.minimum(1, (d - tt) / .08))
def howl(d=2.5):  # mountain wind: low-passed noise with a slowly sweeping whistling resonance
    n = int(d * SR); tt = np.arange(n) / SR; x = nz(n); out = np.zeros(n); seg = 4800
    for i in range(0, n, seg):
        f = 650 + 250 * np.sin(2 * np.pi * 0.7 * i / SR) + 150 * np.sin(2 * np.pi * 1.9 * i / SR); y = bp(x[max(0, i - seg):i + seg], f * 0.85, f * 1.2, 2); out[i:i + seg] = y[-min(seg, n - i):] if i else y[:seg]
    return nrm(out * np.minimum(1, tt / .3) * np.minimum(1, (d - tt) / .3) + 0.4 * lp(nz(n), 250))
def powerdown(d=0.6, f0=1600, f1=60):  # electronics switching off: the screen whine and the motor sagging down in pitch
    n = int(d * SR); tt = np.arange(n) / SR; f = f1 + (f0 - f1) * np.exp(-tt / (d * 0.3)); s = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.4 * np.sin(2 * np.pi * np.cumsum(f * 0.25) / SR)
    return nrm(s * np.minimum(1, tt / .005) * np.exp(-tt / (d * 0.5)))
def honk(d=0.5):  # a small car horn: two detuned buzzy tones (~420 + 500 Hz)
    n = int(d * SR); tt = np.arange(n) / SR; s = sum(np.sign(np.sin(2 * np.pi * f * tt)) * 0.5 for f in (420, 503)); return nrm(bp(s, 250, 3500) * np.minimum(1, tt / .01) * np.minimum(1, (d - tt) / .02))
def pant(d=1.2, rate=3.2):  # a worn-out machine panting like a dog: short breathy in/out puffs with a little voiced squeak
    n = int(d * SR); tt = np.arange(n) / SR; env = np.abs(np.sin(np.pi * rate * tt)) ** 3; v = np.sin(2 * np.pi * (520 + 80 * np.sin(np.pi * rate * tt)) * tt) * 0.25
    return nrm((bp(nz(n), 700, 3500) + v) * env * np.minimum(1, (d - tt) / .05))
def hiss(d=0.8):  # steam/smoke escaping a hot motor: a falling high hiss
    n = int(d * SR); tt = np.arange(n) / SR; return nrm(hp(nz(n), 3000) * np.minimum(1, tt / .01) * np.exp(-tt / (d * 0.4)))
def groan(d=1.0, f0=70, f1=45):  # steel bending: a low creaking groan with stick-slip judder
    n = int(d * SR); tt = np.arange(n) / SR; f = f0 + (f1 - f0) * tt / d; s = (2 * ((np.cumsum(f) / SR) % 1) - 1) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 13 * tt + 3 * np.sin(2 * np.pi * 2 * tt))))
    return nrm(bp(s, 60, 1800) * np.sin(np.pi * tt / d) ** 0.5 + 0.3 * bp(nz(n), 900, 3000) * (np.sin(2 * np.pi * 7 * tt) > 0.7))
def screech(d=0.45):  # a rubber belt locking against the rollers: a harsh squealing skid
    n = int(d * SR); tt = np.arange(n) / SR; f = 1400 - 500 * tt / d; s = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 60 * tt))) + 0.5 * bp(nz(n), 1500, 6000)
    return nrm(s * np.minimum(1, tt / .005) * np.minimum(1, (d - tt) / .05))
def ding(f=1320, d=0.6):  # an automatic door's soft 'ding'
    n = int(d * SR); tt = np.arange(n) / SR; return nrm((np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * 2.76 * f * tt) * np.exp(-tt / .05)) * np.minimum(1, tt / .003) * np.exp(-tt / .2))
def whirr(d=0.6):  # a receipt printer: fast stepper-motor buzz with paper feed
    n = int(d * SR); tt = np.arange(n) / SR; s = np.sign(np.sin(2 * np.pi * 380 * tt)) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 45 * tt))) + 0.4 * bp(nz(n), 2000, 7000)
    return nrm(bp(s, 200, 7000) * np.minimum(1, tt / .01) * np.minimum(1, (d - tt) / .03))

# ---- the spot list (times match story.js) ----
NARROW, START, SIP, PLUS, ROLL, CACKLE, REV, GRAB, STOPHIT, HALT, SQUASH, SLIDE, LANDD = 1.8, 2.9, 4.2, 5.0, (5.6, 6.1), 6.0, 6.45, 6.75, 9.75, 10.3, 10.6, (10.95, 11.45), 11.5
HUH, NARROWHIM, TAPE, THUMB, LOOKTAPE, INCL, RISE, REACH, TURBO, SLIDEB, BALL, BACKON = 12.0, 12.4, (13.2, 13.65), 13.95, 14.45, 14.8, (15.3, 16.3), 17.7, 18.0, (18.4, 19.05), 19.3, 19.85
SPOT, YANK, POWERDOWN, REDEYES, JOLT, CURL, ROLLW, DOOR, CARPASS, HONK, FLASH, LENSW = 20.45, 21.6, 22.55, 23.05, 23.6, (24.1, 25.3), 25.5, 26.35, 27.7, 28.1, 28.95, (29.4, 30.4)
UNCURL, DROP, PANT, TICKET, GRINP, VICTORY, FLEX, CALROLL, WAH, TWITCH, DONUT, CHOMP = (30.85, 31.3), 31.35, 31.7, (32.2, 32.8), 33.9, 34.4, 35.3, (36.55, 37.1), 38.0, 37.85, 39.0, 39.4
NEG, SIGH, SHRUG, GRIT, BELTOFF, BANDFIX, CIRCLES, NARROW2 = 40.35, 40.6, 41.6, 42.25, 42.75, 43.15, 43.4, 43.8
t = np.arange(N) / SR; tS = STORY(t)  # masks below are written in story time
# room tone: a big quiet gym (air handling, faint far-off clanks), so silences are never digital zero
room = lp(nz(N), 260) * 0.005 + bp(nz(N), 1500, 5000) * 0.0007; L += room; R += room
# the belt speed, exactly as the picture runs it
v = np.zeros(N)
def vset(a, b, v0, v1=None): m = (tS >= a) & (tS < b); v[m] = v0 if v1 is None else v0 + (v1 - v0) * (tS[m] - a) / (b - a)
vset(3.0, 3.5, 0, 140); vset(3.5, 5.6, 140); vset(5.6, 6.1, 140, 900); vset(6.1, 6.4, 900, 1600); vset(6.4, HALT, 1600)
vset(15.2, 18.0, 120); vset(18.0, 18.3, 120, 1400); vset(18.3, SLIDEB[1], 1400)
vset(JOLT, JOLT + 0.25, 0, 1600); vset(JOLT + 0.25, UNCURL[0], 1600); vset(UNCURL[0], UNCURL[1], 1400, 0)
vset(VICTORY, BELTOFF, 160); vset(41.0, BELTOFF, 120)
mo = motor(lp(v, 8)) * 0.3 * 10 ** (BOOST.get('belt at max (motor scream)', 0) / 20); L += mo; R += mo
put(np.zeros(10), 7.2, 0, label='belt at max (motor scream)')
FC = lambda k: 'kenney-impact-footstep-concrete-00%d' % (k % 5)
def steps(a, b, gap, db=-6, semis=0, label=None):  # trainers on a moving rubber belt: concrete footsteps, muffled and pitched
    tt = a; k = 0
    while tt < b:
        put(load(FC(k), semis=semis + rng.uniform(-1, 1)), tt, db + rng.uniform(-2, 1), pan=-0.1, label=label if k == 0 else None, bkey=label); k += 1; tt += gap
def patter(a, b, db=-8, label=None): steps(a, b, 0.075, db, 5, label)
# act 1: setup
for k in range(5): put(load('artisticdude-swishes-swish-%d' % [2, 4, 6, 8, 10][k]), 0.05 + k * 0.7, -10, label='arm circles (swish)' if k == 0 else None, bkey='arm circles (swish)')
put(sting((123, 116), .3), NARROW, -1, label='villain sting (console eyes narrow)'); put(load('kenney-interface-glass-003', semis=-3), NARROW - .05, -8)
put(load('kenney-interface-click-002', semis=-2), START - .02, -2, label='START pressed (click)'); put(beep(2700, .14), START, -2, label='START beep')
steps(3.1, 5.6, 0.63, -5, 0, 'footsteps on the belt (walk)')
put(load('owlish-home-202-drink-drink-02'), SIP, 0, label='a sip of water (gulp)')
put(load('kenney-interface-click-001', semis=-2), PLUS - .02, -2, label='+ pressed (click)'); put(beep(2900, .1), PLUS, -2, label='+ beep')
# gag 1: speed 20
put(beeps([2700, 2900, 3100, 3300, 3500, 3700, 3900, 4100], .045, .02), ROLL[0], -2, label='digits roll up (rapid beeps)')
put(load('venn-evil-laugh-eviljest', semis=6), CACKLE, -2, trim=1.4, fade=.2, label='console cackles (evil laugh, sped up)')
put(whoosh(.5, 300, 2400), REV - .1, -2, label='belt revs up (whoosh)')
patter(6.4, GRAB, -6, 'legs a blur (patter)')
for dt, i, db in ((0, 'k-metal-heavy-001', 2), (.02, 'k-metal-light-001', -2)): put(load(i, semis=2), GRAB + dt, db, label='grabs the handlebars (metal clank)' if db == 2 else None)
put(howl(2.4), 6.8, -6, label='wind roar (flag)'); EVENTS[-1] = (TOUT(7.6), 'wind roar (flag)')
put(rustle(2.2), 6.9, -12)
put(raspberry(1.0, 70, 0.3), 8.3, -2, label='cheeks flapping in the wind'); EVENTS[-1] = (TOUT(8.6), 'cheeks flapping in the wind')
put(stretch(.5), 9.25, -8, label='arm stretches to STOP')
for dt, i, db in ((0, 'k-punch-heavy-001', 3), (0, 'k-plate-light-002', -2), (.01, 'kenney-interface-click-004', -2)): put(load(i), STOPHIT + dt, db, label='SLAM: the STOP button' if db == 3 else None)
put(beep(1800, .3), STOPHIT + .05, -4)
# gag 2: dead stop
put(screech(.4), HALT, 0, label='belt locks (rubber screech)')
put(whoosh(.3, 500, 2000), HALT + .05, -6)
for dt, i, db in ((0, 'k-soft-heavy-002', 3), (0, 'k-glass-light-001', 0), (.02, 'k-plate-light-000', -4)): put(load(i), SQUASH + dt, db, label='SQUASH: face into the screen' if db == 3 else None)
put(squeal(.5, 1700, 800), SLIDE[0], 0, label='face squeaks down the screen'); EVENTS[-1] = (TOUT(11.15), 'face squeaks down the screen')
put(load('supergeek-laughter-ogalaughter-2', semis=7), 11.3, -4, trim=.6, fade=.15, label='console giggles')
for dt, i, db in ((0, 'k-soft-medium-002', 0), (.02, 'kenney-rpg-cloth2', -4)): put(load(i), LANDD + dt, db, label='lands on the deck' if db == 0 else None)
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=6), HUH, -4, label='huh (squeak)')
put(crack(), NARROWHIM + .1, -2, label='knuckle crack'); put(sting((98, 92.5), .25), NARROWHIM, -8)
# gag 3: duct tape -> incline mountain -> the slide
for k, tt in enumerate(TAPE): put(rip(.32), tt, 0, label='duct tape rip %d' % (k + 1)); put(load('kenney-rpg-cloth4', semis=3), tt + .05, -8)
put(load('artisticdude-swishes-swish-3'), THUMB - .05, -4, label='thumbs up (swish)'); put(load('kenney-jingles-jingles-pizzi02'), THUMB, -8)
put(tik(1800), LOOKTAPE, -2, label='console eyes slide (tik)')
put(load('kenney-interface-click-003', semis=-4), INCL - .02, -4, label='incline button (click)'); put(beeps([2400, 3200], .07, .03), INCL, -2, label='incline beep')
put(hydraulic(RISE[1] - RISE[0]), RISE[0], 0, label='deck rises (lift motor whine)'); EVENTS[-1] = (TOUT(15.8), 'deck rises (lift motor whine)')
put(howl(3.0), 15.5, -4, label='mountain wind'); EVENTS[-1] = (TOUT(16.6), 'mountain wind')
steps(16.0, 17.4, 0.16, -6, -2, 'scrambling up (steps)')
put(grunt(.8), 16.6, -6, label='strain grunt')
put(load('kenney-rpg-cloth1'), REACH - .2, -6, label='reach for the console (cloth)')
put(beeps([3500, 3500, 3500], .05, .03), TURBO - .1, -2, label='turbo beeps'); put(whoosh(.4, 300, 2200), TURBO, -2, label='belt lurches (whoosh)')
put(load('joedeshon-slide-whistle-79671-joedeshon-slide-whistle-down-01'), SLIDEB[0], 0, label='slides down the deck (slide whistle)'); EVENTS[-1] = (TOUT(18.6), 'slides down the deck (slide whistle)')
put(whoosh(.3, 800, 300), SLIDEB[1], -4, label='off the back (whoosh)')
for dt, i, db in ((0, 'aeva-boing-boing', 2), (0, 'k-soft-heavy-003', 0), (.15, 'ez-boings-bung-01', -4)): put(load(i), BALL + dt, db, label='BOING: into the exercise balls' if db == 2 else None)
put(whoosh(.5, 400, 1600), BALL + .05, -6)
for dt, i, db in ((0, 'k-soft-medium-003', 2), (0, 'kenney-rpg-cloth3', -4), (.02, 'k-plank-medium-000', -6)): put(load(i), BACKON + dt, db, label='lands back on the deck' if db == 2 else None)
# gag 4: the plug
put(tik(2400), SPOT, 0, label='spots the plug (tik)'); put(load('kenney-interface-glass-005', semis=2), SPOT + .05, -6)
put(load('kenney-rpg-cloth2'), 21.15, -6, label='grabs the cord (cloth)')
put(popk(.12), YANK, 2, label='YANK: plug out of the wall (pop)'); put(load('owlish-home-202-plastic-plastic-03'), YANK, -2); put(crackle(.25), YANK + .02, -10)
put(load('kenney-jingles-jingles-hit01'), YANK + .15, -6, label='victory hit')
put(powerdown(.6), POWERDOWN, 0, label='power dies (whine down)')
put(sting((82.4, 77.8), .4), REDEYES, 0, label='red eyes open (low sting)'); put(load('venn-evil-laugh-eviljest', semis=-2), REDEYES + .3, -6, trim=.7, fade=.2)
put(beep(1500, .2), REDEYES + .05, -6, label='it beeps on, unplugged')
put(whoosh(.4, 200, 2400), JOLT, 0, label='belt jolts to max (whoosh)')
patter(JOLT + .1, 26.0, -7, 'running blur (patter)')
# mid-point: the hamster wheel ride
put(groan(1.1), CURL[0], 0, label='steel bends up (groan)'); EVENTS[-1] = (TOUT(24.5), 'steel bends up (groan)')
put(load('kenney-rpg-creak3', semis=-4), 24.3, -4); put(load('kenney-rpg-creak1', semis=-6), 24.9, -4)
for dt, i, db in ((0, 'k-metal-heavy-003', 4), (.03, 'k-metal-heavy-000', 0), (.08, 'k-metal-light-003', -4)): put(load(i), CURL[1] + dt, db, label='CLANG: the wheel locks shut' if db == 4 else None)
put(load('kenney-jingles-jingles-sax03'), CURL[1] + .15, -6, label='sax sting (hamster!)')
put(rush(1.0), 25.4, -6, label='the wheel rolls (rumble)'); EVENTS[-1] = (TOUT(25.9), 'the wheel rolls (rumble)')
put(ding(), DOOR - .1, 0, label='glass doors: ding'); put(whoosh(.4, 600, 1800), DOOR, -4, label='doors slide open (whoosh)')
put(load('kresiek-amb-outside-amb-outdoor1-loop'), 27.0, -10, trim=1.6, fade=.3, label='street ambience')
put(load('yaroslav-car-pass-car1'), CARPASS - .6, 0, trim=1.4, fade=.2, label='car engine (overtaken)'); EVENTS[-1] = (TOUT(CARPASS), 'car engine (overtaken)')
put(honk(.45), HONK, 0, label='car horn'); put(whoosh(.5, 300, 1800), 27.2, -6)
put(load('owlish-home-202-camera-camera-01'), FLASH, 4, label='speed camera shutter (click)'); put(whoosh(.25, 3000, 6000), FLASH, -6); put(load('kenney-interface-glass-002', semis=5), FLASH + .02, -6)
put(rush(1.0), LENSW[0], 0, label='the wheel rolls at the lens (rush)'); EVENTS[-1] = (TOUT(30.0), 'the wheel rolls at the lens (rush)')
put(rush(.5), 30.45, -6, label='rolls back in (rumble)')
put(groan(.5, 60, 90), UNCURL[0], -2, label='uncurls (groan)')
for dt, i, db in ((0, 'k-metal-heavy-002', 3), (.04, 'k-metal-light-000', -4)): put(load(i), UNCURL[1] + dt, db, label='CLANG: flat again' if db == 3 else None)
put(load('k-soft-medium-004'), DROP, 0, label='he drops on the deck')
# act 3: payoff
put(pant(1.2), PANT, -2, label='the console pants'); put(hiss(.8), 31.8, -6, label='smoke from the motor (hiss)')
put(whirr(.6), TICKET[0], 0, label='ticket printer (whirr)'); put(load('owlish-home-202-plastic-plastic-05'), TICKET[1], -6)
put(load('kenney-rpg-book-flip2'), 33.15, -6, label='looks at the photo (paper)'); put(load('kenney-rpg-book-place1', semis=3), 33.15, -6, bkey='looks at the photo (paper)'); put(load('kenney-interface-glass-004', semis=4), GRINP, -4, label='proud grin (sparkle)')
steps(VICTORY, 36.4, 0.63, -6, 0, 'calm steps (victory walk)')
put(load('kenney-interface-glass-006', semis=5), FLEX, -2, label='flex (sparkle)'); put(load('artisticdude-swishes-swish-5'), FLEX - .1, -6)
put(beeps([2000] * 6, .03, .06), CALROLL[0], -4, label='calories counting (ticks)'); put(beep(2200, .25), CALROLL[1], 0, label='CAL 1 (single beep)')
put(tik(1500), TWITCH, 0, label='eye twitch'); put(tik(1500), TWITCH + .18, -4)
put(wah(1.5), WAH, -2, label='sad trombone'); EVENTS[-1] = (TOUT(38.3), 'sad trombone')
put(load('artisticdude-swishes-swish-7'), DONUT - .1, -4, label='donut from behind his back (swish)')
put(crunch(.35), CHOMP, 2, label='CHOMP'); put(load('k-soft-medium-001', semis=4), CHOMP, -6)
put(beeps([900, 600], .12, .04), NEG, 0, label='CAL -299 (error beeps)'); put(sigh(.7), SIGH, 0, label='the console sighs')
for k in range(3): put(load('kenney-rpg-cloth%d' % (k + 1), semis=4), 41.1 + k * .4, -10, label='chewing' if k == 0 else None, bkey='chewing')
put(load('kenney-rpg-cloth-belt'), SHRUG, -4, label='shrug (cloth)'); put(sting((110, 103.8), .25), GRIT, -4, label='determined (mini sting)')
put(load('kenney-interface-click-004'), BELTOFF - .02, -4, label='STOP pressed (click)'); put(beep(1800, .12), BELTOFF, -4)
put(rip(.4), BANDFIX, 0, label='peels the tape off (rip)')
for k in range(3): put(load('artisticdude-swishes-swish-%d' % [2, 4, 6][k]), CIRCLES + k * .7, -8, label='arm circles again' if k == 0 else None, bkey='arm circles again')
put(sting((123, 116), .25), NARROW2, -6, label='console eyes narrow (loop sting)')

# ---- music: 'Marty Gots a Plan' (caper) reacts; 'Volatile Reaction' swells for the false victory ----
m = load('bgm-marty-gots-a-plan')[:N]; m = np.pad(m, ((0, max(0, N - len(m))), (0, 0)))
e = load('bgm-volatile-reaction', off=0.0)[:N]; e = np.pad(e, ((0, max(0, N - len(e))), (0, 0))); e = np.roll(e, int(TOUT(VICTORY) * SR), axis=0)
env = np.full(N, 10 ** (-19 / 20)); env2 = np.zeros(N)
def seg(a, b, db, ev=None): (ev if ev is not None else env)[(tS >= a) & (tS < b)] = 10 ** (db / 20)
seg(0, NARROW - .02, -17); seg(NARROW - .02, 2.4, -26)
seg(ROLL[0] - .02, 6.6, -26); seg(6.6, STOPHIT, -15)          # flag: music UP
seg(STOPHIT - .02, 11.9, -80)                                 # stop, squash, slide: silence
seg(TAPE[0] - .1, 14.2, -22); seg(INCL - .05, 15.3, -80); seg(15.3, 18.4, -18)
seg(BALL - .02, 20.4, -80)                                    # boing, landing: silence
seg(YANK - .02, POWERDOWN, -22); seg(POWERDOWN - .02, JOLT, -80)  # power dies... silence... red eyes
seg(JOLT, CURL[1], -18); seg(CURL[1] - .02, 25.6, -80); seg(25.6, FLASH, -13)  # the ride: music UP
seg(FLASH - .02, 29.5, -80); seg(29.5, 31.5, -16)
seg(31.5, VICTORY, -24); seg(VICTORY, 37.1, -80)
seg(VICTORY, CALROLL[1], -12, env2)                            # the false victory swell
seg(CALROLL[1] - .02, 39.9, -80)                              # CAL 1, the trombone, the chomp: no music
seg(39.9, NEG, -24); seg(NEG - .02, 41.0, -80); seg(41.0, DUR, -19)
env = lp(env, 12); env2 = lp(env2, 12); mix = np.stack([L, R], 1) + m * env[:, None] + e * env2[:, None]
fo = int(.02 * SR); mix[:fo] *= np.linspace(0, 1, fo)[:, None]; mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.tanh(mix / max(1e-9, np.percentile(np.abs(mix), 99.7)) * 0.75); mix *= .9 / np.abs(mix).max()
sf.write('sound.wav', mix.astype(np.float32), SR)
rms = lambda tt: 20 * np.log10(np.sqrt(np.mean(mix[int(tt * SR): int((tt + .25) * SR)] ** 2)) + 1e-9)
BIG = ('SLAM: the STOP button', 'SQUASH: face into the screen', 'CLANG: the wheel locks shut')
lv = [(tt, lb, rms(tt)) for tt, lb in EVENTS]; top = max(vv for _, lb, vv in lv if lb in BIG)
json.dump([(a, b, vv - top) for a, b, vv in lv], open('levels.json', 'w'))
for tt, lb, vv in sorted(lv): print(f'{tt:6.2f} {lb:44s} {vv:6.1f} dB  ({vv - top:+.1f})' + ('  <-- QUIET' if vv - top < -10 else ''))
