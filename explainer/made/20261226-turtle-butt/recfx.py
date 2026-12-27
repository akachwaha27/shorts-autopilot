# place licensed recordings (CC0, stickman-video-director library) on word times, level each by its loudest 0.25 s RMS,
# and add them to the kit's effects_vo.wav -> fx_all.wav
import json, numpy as np, soundfile as sf
P = json.load(open('phrases.json')); SR = 48000
def w(i, word, n=0): return [t for x, t in P[i]['words'] if x == word][n]
def load(n): a, sr = sf.read('lib/' + n + '.wav'); return a if a.ndim == 1 else a.mean(1)
def peakrms(a): k = int(0.25 * SR); return max(np.sqrt(np.mean(a[i:i + k] ** 2)) for i in range(0, max(1, len(a) - k), k // 4)) + 1e-9
fx, sr = sf.read('out/effects_vo.wav'); fx = fx if fx.ndim == 1 else fx.mean(1)
out = np.zeros(max(len(fx), int(56.5 * SR))); out[:len(fx)] += fx
ref = peakrms(fx) if np.any(fx) else 0.1
EV = [('bubble_01', 0.0, None, -2), ('splash_01', w(0, 'this') - 0.05, 0.8, -8), ('loop_bubbles_1', w(0, 'butt') - 0.1, 0.65, -3), ('loop_bubbles_1', w(3, 'rear') - 0.08, 0.7, -4),
      ('bubble_02', w(3, 'oxygen') - 0.1, None, -4), ('bubble_03', w(3, 'oxygen') + 0.15, None, -4), ('bubble_02', w(3, 'oxygen') + 0.4, None, -5),
      ('bubble_02', w(5, 'pee') - 0.05, None, -3), ('bubble_03', w(5, 'poop') - 0.05, None, -3), ('bubble_01', w(5, 'eggs') - 0.05, 0.4, -3),
      ('loop_bubbles_1', w(8, 'it') - 0.05, 1.8, -4), ('bubble_01', w(9, 'oxygen') - 0.1, None, -4), ('boing', 29.18, 0.6, -2),
      ('applause-clapping-church-crowd-immersive', w(13, 'prize') - 0.25, 1.6, -6), ('bubble_01', P[19]['words'][0][1] - 0.08, None, -4)]
for name, t, dur, db in EV:
    a = load(name)
    if dur: a = a[:int(dur * SR)].copy(); f = min(len(a), int(0.12 * SR)); a[-f:] *= np.linspace(1, 0, f)
    a = a / peakrms(a) * ref * 10 ** (db / 20); i = int(max(0, t) * SR); out[i:i + len(a)] += a[:len(out) - i]
pk = np.percentile(np.abs(out), 99.9); out = np.tanh(out / (pk * 1.5)) * 0.9
sf.write('fx_all.wav', out.astype(np.float32), SR); print('fx_all.wav', len(out) / SR, 'events', len(EV))
