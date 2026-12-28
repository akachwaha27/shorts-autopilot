# Licensed recordings (Kenney CC0; Antoine Goumain Nature Sounds Pack CC BY 4.0) placed on word/cut times, each levelled by
# its loudest 0.25 s RMS, added to the kit's effects_vo.wav -> fx_all.wav. Music bed (Kevin MacLeod, CC BY 4.0) -> bed.wav
import json, re, numpy as np, soundfile as sf
P = json.load(open('phrases.json')); SR = 48000; D = P[-1]['e'] + 1.0
def w(i, word, n=0): return [t for x, t in P[i]['words'] if x == word][n]
CUT = {'hook': 0}
for name, expr in re.findall(r"add\('(\w+)', (w\([^)]*\) - [\d.]+)\)", open('scenes.js').read()): CUT[name] = eval(expr)
def load(n): a, sr = sf.read('lib/' + n + '.wav'); return a if a.ndim == 1 else a.mean(1)
def peakrms(a): k = int(0.25 * SR); return max(np.sqrt(np.mean(a[i:i + k] ** 2)) for i in range(0, max(1, len(a) - k), k // 4)) + 1e-9
fx, sr = sf.read('out/effects_vo.wav'); fx = fx if fx.ndim == 1 else fx.mean(1)
out = np.zeros(int((D + 0.5) * SR)); out[:min(len(fx), len(out))] += fx[:len(out)]
ref = peakrms(fx)
EV = []
st = lambda t: np.floor(t * 12) / 12
click = lambda t, db=-4: EV.append(('impactPlate_light_00%d' % (len(EV) % 5), t, 0.4, db))
for t in [w(1, 'week') - 0.1, w(3, 'week') - 0.1, w(6, 'body') - 0.1, w(8, 'half') - 0.1, w(8, 'predators') - 0.1, CUT['moths'] + 0.05, w(13, 'algae') - 0.05, CUT['idea2'] + 0.05, w(15, 'letter') - 0.1]: click(t)
EV += [('footstep_grass_001', CUT['land'] + 0.25, 0.5, -1), ('impactSoft_medium_000', CUT['land'] + 0.25, 0.5, -3)]
for i in range(6): EV.append(('footstep_grass_00%d' % (i % 5), CUT['dig'] + 0.08 + i * 0.25, 0.3, -5))
for i in range(9): EV.append(('impactWood_light_00%d' % (i % 5), st(CUT['drop'] + 0.1 + i * 0.16) + 0.25, 0.3, -5))
EV += [('foliage1', CUT['eyes'] + 0.2, 1.2, -4), ('foliage2', CUT['pounce'] + 0.05, 0.8, -2), ('impactSoft_heavy_000', CUT['pounce'] + 0.65, 0.6, 0)]
for i in range(7): click(st(CUT['chart'] + 0.2 + i * 0.12) + 0.08, -6)
click(CUT['nobody'] + 0.12, -2); click(CUT['letter'] + 0.1, -2); click(CUT['letter'] + 0.2, -4)
EV += [('drop_002', CUT['eggs'] + 0.35, 0.3, -6)]
for name, t, dur, db in EV:
    a = load(name)
    if dur: a = a[:int(dur * SR)].copy(); f = min(len(a), int(0.05 * SR)); a[-f:] *= np.linspace(1, 0, f)
    a = a / peakrms(a) * ref * 10 ** (db / 20); i = int(max(0, t) * SR); out[i:i + len(a)] += a[:len(out) - i]
# jungle ambience: birds bed, low, out during the danger stretch
b = load('birds'); bed = np.tile(b, int(np.ceil(len(out) / len(b))))[:len(out)]; env = np.ones(len(out)) * 0.18 * ref / peakrms(b)
for a0, a1 in [(CUT['eyes'] - 0.1, CUT['branch'])]: i0, i1 = int(a0 * SR), int(a1 * SR); env[i0:i1] *= 0.15
out += bed * env
pk = np.percentile(np.abs(out), 99.9); out = np.tanh(out / (pk * 1.5)) * 0.9
sf.write('fx_all.wav', out.astype(np.float32), SR)
# music: Quirky Dog, cut dead at "That's when...", Investigations under the danger, Quirky Dog back on "Why not..."
q, _ = sf.read('lib/quirky-dog.wav'); v, _ = sf.read('lib/investigations.wav'); m = np.zeros((len(out), 2))
def seg(src, s0, t0, t1, fi=0.05, fo=0.15, g=1.0):
    n = int((t1 - t0) * SR); a = src[int(s0 * SR):int(s0 * SR) + n].copy() * g; e = np.ones(len(a)); fi, fo = int(fi * SR), int(fo * SR); e[:fi] = np.linspace(0, 1, fi); e[-fo:] = np.linspace(1, 0, fo); a *= e[:, None]; i = int(t0 * SR); m[i:i + len(a)] += a
seg(q, 0, 0, CUT['eyes'] - 0.05, fo=0.06)
seg(v, 0, CUT['eyes'] + 0.6, CUT['branch'] - 0.05, fi=0.8, fo=0.3, g=0.9)
seg(q, CUT['eyes'], CUT['branch'], D + 0.4, fi=0.1, fo=0.8)
sf.write('bed.wav', m.astype(np.float32), SR)
print('fx_all.wav + bed.wav', round(len(out) / SR, 2), 'events', len(EV))
json.dump({k: round(v, 3) for k, v in CUT.items()}, open('cuts.json', 'w'))
