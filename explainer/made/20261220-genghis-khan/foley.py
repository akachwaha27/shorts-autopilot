# foley.py chN -> chN/foley.wav : real recordings spotted from chN/spot.json (+ a soft synthesized steppe wind bed)
import json, sys, subprocess, numpy as np, soundfile as sf
W = '/home/claude/xwork/20261220-genghis-khan'; SR = 48000; A = W + '/lib/audio/'
SRC = {'gallop': ('horse-gallop/grass.mp3', 0.45), 'trot': ('horse-trotting/Trot.ogg', 0.35), 'fire': ('antum-fire/fire-1.wav', 0.4), 'sea': ('rubberduck-general-100-2/sfx100v2_loop_water_01.ogg', 0.35),
       'storm': ('antoine-nature/Nature Sounds Pack/Ambient/AmbientNatureStormRainThunder.wav', 0.8), 'march': ('kenney-impact/footstep_wood_000.ogg', 0.4), 'pour': ('rubberduck-general-100-2/sfx100v2_loop_water_01.ogg', 0.2)}
def load(f):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', A + f, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    a = np.frombuffer(out, np.float32).reshape(-1, 2).astype(np.float64); return a / (np.sqrt(np.mean(a ** 2)) + 1e-9) * 0.1
c = sys.argv[1]; sp = json.load(open(f'{W}/{c}/spot.json')); D = sp[-1]['e'] + 0.5; n = int(D * SR); out = np.zeros((n, 2)); cache = {}
def bed(k, a, b):
    f, g = SRC[k]; x = cache.setdefault(f, load(f)); i0, i1 = int(a * SR), min(n, int(b * SR)); L = i1 - i0
    if L <= 0: return
    if k == 'march':
        seg = np.zeros((L, 2)); step = int(0.45 * SR)
        for j in range(0, L - len(x[:step]), step): seg[j:j + len(x[:step])] += x[:step] * (0.7 + 0.3 * (j // step % 2))
    else:
        off = int((a * 7.3 % (len(x) / SR)) * SR); reps = np.concatenate([x] * (2 + L // len(x))); seg = reps[off:off + L]
    fd = min(int(0.25 * SR), L // 3); env = np.ones(L); env[:fd] = np.linspace(0, 1, fd); env[-fd:] = np.linspace(1, 0, fd); out[i0:i1] += seg * (env * g)[:, None]
runs = {}
for s in sp:
    for k in s['f']:
        if k in SRC:
            r = runs.setdefault(k, [])
            if r and abs(r[-1][1] - s['s']) < 0.05: r[-1][1] = s['e']
            else: r.append([s['s'], s['e']])
for k, r in runs.items():
    for a, b in r: bed(k, a, b)
bk = [load('pauliuw-dog/Dog/Dog Bark 1.wav'), load('pauliuw-dog/Dog/Dog Bark 2.wav')]
for s in sp:
    if 'bark' in s['f']:
        for j, dt in enumerate([0.15, 0.9, 1.6]):
            if s['s'] + dt < s['e'] - 0.2:
                x = bk[j % 2]; i0 = int((s['s'] + dt) * SR); i1 = min(n, i0 + len(x)); out[i0:i1] += x[:i1 - i0] * 0.9
rng = np.random.default_rng(3); wn = rng.standard_normal((n, 2)); k = int(SR * 0.004)
cs = np.cumsum(wn, 0); wn = (cs[k:] - cs[:-k]) / k; wn = np.vstack([wn, np.zeros((k, 2))]); tt = np.arange(n) / SR
wind = wn * (0.5 + 0.5 * np.sin(tt * 0.37) * np.sin(tt * 0.11 + 1))[:, None]; wind = wind / (np.sqrt(np.mean(wind ** 2)) + 1e-9) * 0.012; out += wind
sf.write(f'{W}/{c}/foley.wav', out.astype(np.float32), SR); print(c, {k: len(v) for k, v in runs.items()}, round(D, 1))
