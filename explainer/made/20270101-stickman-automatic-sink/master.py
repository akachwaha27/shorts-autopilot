# master: loudness to -16 LUFS-ish, low-pass 15 kHz, true-peak limiting at -2 dBTP using 4x oversampling
import soundfile as sf, numpy as np, subprocess, re
from scipy.signal import resample_poly, butter, sosfiltfilt
a, sr = sf.read('sound.wav')
a = sosfiltfilt(butter(4, 15000, 'low', fs=sr, output='sos'), a, axis=0)
def lufs(x):
    sf.write('_m.wav', x.astype(np.float32), sr); o = subprocess.run(['ffmpeg', '-nostdin', '-i', '_m.wav', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', o)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', o)[-1])
I, tp = lufs(a); a *= 10 ** ((-15.8 - I) / 20)
lim = 10 ** (-2.5 / 20)
for _ in range(4):
    up = resample_poly(a, 4, 1, axis=0); m = np.abs(up).max(1)
    g = np.minimum(1, lim / np.maximum(m, 1e-9)); g = g.reshape(-1, 4).min(1)[: len(a)]
    # smooth gain: instant attack (min filter over 2 ms), 60 ms release
    w = int(0.002 * sr); gm = np.array([g[max(0, i - w):i + w].min() for i in range(0, len(g))]) if False else g
    from scipy.ndimage import minimum_filter1d
    gm = minimum_filter1d(g, size=2 * w + 1); r = np.exp(-1 / (0.06 * sr)); out = np.empty_like(gm); c = 1.0
    for i, v in enumerate(gm): c = v if v < c else v + (c - v) * r; out[i] = c
    a = a * out[:, None]
I, tp = lufs(a); print('I', I, 'TP', tp)
sf.write('sound_final.wav', a.astype(np.float32), sr)
