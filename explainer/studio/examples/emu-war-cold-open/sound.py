# Sound for the Emu War cold-open test (21 s): Kokoro VO + code-made music beds per emotion + spotted SFX.
import numpy as np, soundfile as sf, subprocess, json
from scipy.signal import butter, sosfilt, resample_poly
SR = 48000; DUR = 21.0; N = int(SR * DUR); L = np.zeros(N); R = np.zeros(N)
SEL = {x['id']: 'lib/' + x['path'] for x in json.load(open('lib/audio-selection.json'))['assets']}
def rd(path):
    raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', path, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
def load(i, semis=0):
    a = rd(SEL[i]);
    if semis: q = 2 ** (semis / 12); a = resample_poly(a, 1000, int(round(1000 * q)), axis=0)
    return a / (np.abs(a).max() + 1e-9)
def put(a, t, db=0.0, pan=0.0):
    if a.ndim == 1: a = np.stack([a, a], 1)
    g = 10 ** (db / 20); i0 = int(t * SR); n = min(len(a), N - i0)
    if n > 0: L[i0:i0 + n] += a[:n, 0] * g * (1 - max(0, pan)); R[i0:i0 + n] += a[:n, 1] * g * (1 + min(0, pan))
sos = lambda kind, f: butter(2, f, kind, fs=SR, output='sos'); rng = np.random.default_rng(32); nz = lambda n: rng.standard_normal(n); nrm = lambda s: s / (np.abs(s).max() + 1e-9)
tt = np.arange(N) / SR
def env(points):  # piecewise-linear gain in dB over time
    xs, ys = zip(*points); return 10 ** (np.interp(tt, xs, ys) / 20)
# music: serious -> silence before the punchline -> tense for the herd -> drone -> tense spike -> serious dusk swell
ser = rd('serious.wav')[:N]; ten = rd('tense.wav')[:N]
ser = np.pad(ser, ((0, N - len(ser)), (0, 0))); ten = np.pad(ten, ((0, N - len(ten)), (0, 0)))
gs = env([(0, -40), (0.6, -17), (5.7, -17), (6.0, -60), (6.5, -60), (6.6, -26), (7.6, -26), (7.9, -60), (11.2, -60), (11.4, -26), (13.0, -26), (13.2, -60), (14.3, -60), (14.8, -19), (18.5, -15), (20.4, -15), (21, -40)])
gt = env([(0, -60), (7.5, -60), (7.8, -15), (11.1, -15), (11.3, -60), (13.05, -60), (13.15, -13), (14.2, -14), (14.6, -60), (21, -60)])
L += ser[:, 0] * gs + ten[:, 0] * gt; R += ser[:, 1] * gs + ten[:, 1] * gt
# ambience: wind + crickets (day), fading at dusk
wind = sosfilt(sos('low', 500), nz(N)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.13 * tt)); cr = np.sin(2 * np.pi * 4300 * tt) * (np.sin(2 * np.pi * 28 * tt) > 0.3) * (np.sin(2 * np.pi * 1.1 * tt) > 0)
amb = nrm(wind) * 0.5 + 0.06 * cr; ga = env([(0, -26), (17, -26), (18.2, -60), (21, -60)]); L += amb * ga; R += amb * ga
def boom():  # an emu's call: a deep hollow drumming "boom-boom"
    n = int(0.9 * SR); t = np.arange(n) / SR; s = sum(np.sin(2 * np.pi * 85 * t) * np.exp(-((t - c) / 0.07) ** 2) for c in (0.12, 0.42, 0.62)); return nrm(sosfilt(sos('low', 300), s + 0.2 * nz(n) * np.exp(-((t - 0.4) / 0.3) ** 2)))
def rumble(d):  # thousands of feet on dry ground
    n = int(d * SR); t = np.arange(n) / SR; x = sosfilt(sos('band', [60, 900]), nz(n)) * (0.7 + 0.3 * np.abs(np.sin(2 * np.pi * 6 * t))); return nrm(x * np.minimum(1, t / 0.6) * np.minimum(1, (d - t) / 0.6))
def horn(d=2.6):  # distant steam-ship horn
    n = int(d * SR); t = np.arange(n) / SR; s = sum(np.sin(2 * np.pi * f * t) for f in (110, 138.6, 165)); return nrm(sosfilt(sos('low', 900), s) * np.minimum(1, t / 0.4) * np.minimum(1, (d - t) / 0.8))
def clank():
    n = int(0.3 * SR); t = np.arange(n) / SR; return nrm(sum(np.sin(2 * np.pi * f * t) * np.exp(-t / 0.06) for f in (620, 1530, 2470)) + sosfilt(sos('high', 2000), nz(n)) * np.exp(-t / 0.01))
put(clank(), 3.39, -16, -0.4)
put(boom(), 6.95, -9, 0.3)
put(rumble(3.6), 7.7, -13, 0.3); put(load('artisticdude-swishes-swish-7'), 7.62, -13)
for t0 in (8.19, 9.19, 10.12): put(load('artisticdude-swishes-swish-3'), t0 - 0.12, -16, -0.5); put(load('kenney-jingles-jingles-hit02'), t0, -18, -0.5)
for k, t0 in enumerate((13.1, 13.2, 13.32)): put(load('artisticdude-swishes-swish-3', semis=k * 2), t0, -14, (-1) ** k * 0.6)
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2'), 13.45, -18)
put(horn(), 16.7, -17, 0.5)                         # J-cut: the 1918 ship is heard before it is seen
# voice on top
vo = rd('vo/voice.wav'); vo = vo / (np.abs(vo).max() + 1e-9); put(vo, 0.0, -3)
st = np.stack([L, R], 1); sf.write('sound.wav', st / (np.abs(st).max() + 1e-9) * 0.8, SR)
