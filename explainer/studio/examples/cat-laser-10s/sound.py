# Sound for "my cat vs the laser dot" (10 s, wordless). Library recordings (lib/) + small synths modelled on the real source.
import numpy as np, soundfile as sf, subprocess, json
from scipy.signal import butter, sosfilt, resample_poly
SR = 48000; DUR = 10.0; N = int(SR * DUR); L = np.zeros(N); R = np.zeros(N)
SEL = {x['id']: 'lib/' + x['path'] for x in json.load(open('lib/audio-selection.json'))['assets']}
def load(i, semis=0, off=0.0, dur=None):
    raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-ss', str(off)] + (['-t', str(dur)] if dur else []) + ['-i', SEL[i], '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    if semis: q = 2 ** (semis / 12); a = resample_poly(a, 1000, int(round(1000 * q)), axis=0)
    return a / (np.abs(a).max() + 1e-9)
def put(a, t, db=0.0, pan=0.0, trim=None):
    if a.ndim == 1: a = np.stack([a, a], 1)
    if trim: a = a[: int(trim * SR)].copy(); f = min(int(0.03 * SR), len(a)); a[-f:] *= np.linspace(1, 0, f)[:, None]
    g = 10 ** (db / 20); i0 = int(t * SR); n = min(len(a), N - i0)
    if n > 0: L[i0:i0 + n] += a[:n, 0] * g * (1 - max(0, pan)); R[i0:i0 + n] += a[:n, 1] * g * (1 + min(0, pan))
sos = lambda kind, f: butter(2, f, kind, fs=SR, output='sos'); rng = np.random.default_rng(10); nz = lambda n: rng.standard_normal(n); nrm = lambda s: s / (np.abs(s).max() + 1e-9)
def snore(d):  # a dog snoring: slow in-breath rasp (low noise with a 30 Hz flutter) then a soft whistle out
    n = int(d * SR); t = np.arange(n) / SR; ph = (t % 1.25) / 1.25
    inb = sosfilt(sos('band', [90, 500]), nz(n)) * (1 + np.sign(np.sin(2 * np.pi * 32 * t))) * np.where(ph < 0.55, np.sin(np.pi * ph / 0.55), 0)
    out = np.sin(2 * np.pi * (900 - 300 * ph) * t) * 0.15 * np.where(ph > 0.6, np.sin(np.pi * (ph - 0.6) / 0.4), 0)
    return nrm(inb + out)
def growl(d):  # low rumbling dog growl: rough low-passed noise, irregular amplitude
    n = int(d * SR); t = np.arange(n) / SR; x = sosfilt(sos('low', 260), nz(n)) * (0.6 + 0.4 * np.sin(2 * np.pi * 23 * t)) * (0.7 + 0.3 * np.sin(2 * np.pi * 3 * t))
    return nrm(x * np.minimum(1, t / 0.08) * np.minimum(1, (d - t) / 0.15))
def siren(d):  # two-tone police siren heard from down the street (band-limited, fades in)
    n = int(d * SR); t = np.arange(n) / SR; f = np.where((t * 1.6) % 1 < 0.5, 960, 720); s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.4 + np.sin(2 * np.pi * np.cumsum(f) / SR)
    return nrm(sosfilt(sos('band', [400, 3500]), s) * np.minimum(1, t / 0.5) * np.minimum(1, (d - t) / 0.6))
def whistle(d=0.5):  # pea whistle: ~2.8 kHz tone trilled by the pea at ~40 Hz, breathy
    n = int(d * SR); t = np.arange(n) / SR; s = np.sin(2 * np.pi * 2800 * t + 3 * np.sin(2 * np.pi * 40 * t)) * (0.7 + 0.3 * np.sin(2 * np.pi * 40 * t)) + 0.15 * sosfilt(sos('high', 3000), nz(n))
    return nrm(s * np.minimum(1, t / 0.01) * np.minimum(1, (d - t) / 0.05))
def chomp():  # wet bite: short low thud + crunch noise
    n = int(0.25 * SR); t = np.arange(n) / SR; return nrm(np.sin(2 * np.pi * 120 * t) * np.exp(-t / 0.03) + sosfilt(sos('band', [1500, 6000]), nz(n)) * np.exp(-t / 0.05) * 0.6)
def poof():  # cat landing in a sofa cushion: soft low thump + fabric hiss
    n = int(0.35 * SR); t = np.arange(n) / SR; return nrm(np.sin(2 * np.pi * 70 * t) * np.exp(-t / 0.05) + sosfilt(sos('band', [800, 5000]), nz(n)) * np.exp(-t / 0.12) * 0.5)
def giggle(n_=5):  # an amused "hee-hee": short voiced bursts, falling pitch
    out = []
    for i in range(n_):
        d = 0.09; n = int(d * SR); t = np.arange(n) / SR; f = 330 - i * 12; v = sum(np.sin(2 * np.pi * f * q * t) / q for q in (1, 2, 3, 4)); out += [sosfilt(sos('band', [300, 3000]), v) * np.sin(np.pi * t / d), np.zeros(int(0.05 * SR))]
    return nrm(np.concatenate(out))
def yowl(d=0.5):  # cat battle cry: rising then falling nasal "mrraow"
    n = int(d * SR); t = np.arange(n) / SR; f = 420 + 380 * np.sin(np.pi * t / d); ph = 2 * np.pi * np.cumsum(f) / SR; v = sum(np.sin(ph * q) / q for q in (1, 2, 3, 5))
    return nrm(sosfilt(sos('band', [400, 4000]), v) * np.sin(np.pi * t / d) ** 0.5)
def click():  # plastic pointer button
    n = int(0.05 * SR); t = np.arange(n) / SR; return nrm(sosfilt(sos('band', [2000, 8000]), nz(n)) * np.exp(-t / 0.004))
mus = load('bgm-sneaky-snitch', off=0.0, dur=10)
def mput(t0, t1, off, db):
    a = mus[int(off * SR): int((off + t1 - t0) * SR)].copy(); f = int(0.03 * SR); a[-f:] *= np.linspace(1, 0, f)[:, None]; a[:f] *= np.linspace(0, 1, f)[:, None]; put(a, t0, db)
mput(0.0, 5.2, 0.0, -9); mput(5.2, 6.38, 5.2, -18)   # bed under the chase, drops for the LOW ceiling stare
mput(8.45, 10.0, 6.4, -9)                     # back for the loop
put(load('artisticdude-swishes-swish-3'), 0.08, -9)      # dot zips
put(load('kenney-impact-impact-generic-light-002'), 0.4, -6)   # lands on nothing
for tt in (2.02, 2.12, 2.22, 2.32): put(load('kenney-impact-footstep-carpet-00%d' % (int(tt * 100) % 2)), tt, -12)
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2'), 1.75, -11)   # butt wiggle
put(load('artisticdude-swishes-swish-7'), 2.45, -10)
put(poof(), 2.86, -5); put(load('ez-boings-bing-01-0'), 3.1, -12)
put(load('aeva-boing-boing'), 3.62, -9)
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak5', semis=-4), 4.5, -9)   # slides down the wall
put(load('kenney-impact-impact-generic-light-002'), 4.98, -5)
put(giggle(), 5.35, -12, 0.4)
put(click(), 6.38, -10, 0.4)                  # pointer slips (then 0.3 s of silence)
put(yowl(), 6.7, -7); put(load('artisticdude-swishes-swish-3', semis=-3), 6.72, -8)
put(load('kenney-impact-impact-generic-light-002', semis=-5), 7.16, -3); put(load('kenney-jingles-jingles-hit02'), 7.16, -9)
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=5), 7.3, -10)
put(load('owlish-home-202-cloth-cloth-02'), 8.95, -12); put(click(), 9.35, -8)
put(load('kenney-jingles-jingles-sax04'), 8.45, -9)
put(load('artisticdude-swishes-swish-3'), 9.5, -11)
st = np.stack([L, R], 1); sf.write('sound.wav', st / (np.abs(st).max() + 1e-9) * 0.7, SR)
