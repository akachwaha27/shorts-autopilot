# foley.py chN -> chN/foley.wav : real CC0 recordings spotted from chN/spot.json + hand-spotted hits
import json, sys, subprocess, numpy as np, soundfile as sf
W = '/home/claude/xwork/20261224-pompeii'; SR = 48000; A = W + '/lib/audio/'
SRC = {'fire': ('antum-fire/fire-1.wav', 0.26), 'water': ('rubberduck-general-100-2/sfx100v2_loop_water_01.ogg', 0.24),
       'crowd': ('starninjas-crowd/crowd_shouting_0.ogg', 0.12), 'rain': ('ylmir-rain/2.ogg', 0.30), 'birds': ('isaiah-birds/birds-isaiah658_0.ogg', 0.16), 'amb': ('kresiek-amb-outside/amb_outdoor1_loop.ogg', 0.18), 'rumble': ('rubberduck-general-100-2/sfx100v2_thunder_01.ogg', 0.30)}
HITS = {'door': 'kenney-rpg/doorClose_4.ogg', 'door2': 'kenney-rpg/doorOpen_2.ogg', 'creak': 'kenney-rpg/creak1.ogg', 'metal': 'rubberduck-general-100-2/sfx100v2_metal_hit_01.ogg', 'coins': 'kenney-rpg/handleCoins.ogg',
        'stones': 'rubberduck-general-100-2/sfx100v2_stones_02.ogg', 'stones2': 'rubberduck-general-100-2/sfx100v2_stones_01.ogg', 'thunder': 'rubberduck-general-100-2/sfx100v2_thunder_01.ogg', 'splash': 'rubberduck-water-40/splash_01.ogg', 'wood': 'kenney-impact/impactWood_heavy_000.ogg', 'wood2': 'rubberduck-general-100-2/sfx100v2_wood_hit_01.ogg'}
MAN = {1: [('Across the bay', 'tearing', 'thunder', 0.9), ('In the year fifty-nine', 'brawl', 'wood', 0.8), ('The Roman Senate', 'no', 'wood2', 0.8)],
       2: [('Then, on the fifth of February', 'heaved', 'thunder', 1.1), ('Then, on the fifth of February', 'heaved', 'stones', 0.9), ('Builders got to work', None, 'wood2', 0.7), ('Another quake hit', None, 'thunder', 0.6)],
       3: [('That trunk was a column', None, 'thunder', 0.8), ('Then, as the admiral', 'message', 'door2', 0.9), ('Pliny launched', None, 'splash', 1.0), ('Then pumice', None, 'stones2', 0.8), ('Then blackened', None, 'stones', 1.0)],
       4: [('In Pompeii, it started', None, 'stones2', 0.8), ('And then the roofs', 'way', 'wood', 1.2), ('And then the roofs', 'way', 'stones', 1.0), ('Sheets of flame', None, 'thunder', 0.8), ('They woke him', None, 'door', 0.9)],
       5: [('And it falls', None, 'thunder', 1.2), ('Gas, ash and rock slam', None, 'stones', 1.0), ('At around half past seven', 'surge', 'thunder', 0.9)],
       6: [('Back at Misenum', None, 'thunder', 0.6), ('"My mother burst', None, 'door2', 1.0), ('At first light', None, 'wood', 0.9)],
       7: [('In seventeen thirty-eight', 'gunpowder', 'thunder', 0.7), ('In nineteen forty-four', None, 'thunder', 0.9), ('Then, by seventeen sixty-three', None, 'stones2', 0.6)]}
def load(f):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', A + f, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    a = np.frombuffer(out, np.float32).reshape(-1, 2).astype(np.float64); return a / (np.sqrt(np.mean(a ** 2)) + 1e-9) * 0.1
def loud(a):  # level by loudest 0.25 s window
    w = int(0.25 * SR); m = max(np.sqrt(np.mean(a[i:i + w] ** 2)) for i in range(0, max(1, len(a) - w), w // 2)); return a / (m + 1e-9) * 0.25
c = sys.argv[1]; ci = int(c[2:]); sp = json.load(open(f'{W}/{c}/spot.json')); ph = json.load(open(f'{W}/{c}/phrases_shift.json'))
D = sp[-1]['e'] + 0.5; n = int(D * SR); out = np.zeros((n, 2)); cache = {}
def bed(k, a, b):
    f, g = SRC[k]; x = cache.setdefault(f, load(f)); i0, i1 = int(a * SR), min(n, int(b * SR)); L = i1 - i0
    if L <= 0: return
    if k == 'march':
        seg = np.zeros((L, 2)); st = int(0.42 * SR); y = x[:int(0.3 * SR)]
        for j in range(0, L - len(y), st): seg[j:j + len(y)] += y * (0.7 + 0.3 * (j // st % 2))
    else:
        off = int((a * 7.3 % (len(x) / SR)) * SR); reps = np.concatenate([x] * (2 + L // len(x))); seg = reps[off:off + L]
    fd = min(int(0.3 * SR), L // 3); env = np.ones(L); env[:fd] = np.linspace(0, 1, fd); env[-fd:] = np.linspace(1, 0, fd); out[i0:i1] += seg * (env * g)[:, None]
runs = {}
for s in sp:
    for k in s['f']:
        if k in SRC:
            r = runs.setdefault(k, [])
            if r and abs(r[-1][1] - s['s']) < 0.05: r[-1][1] = s['e']
            else: r.append([s['s'], s['e']])
for k, r in runs.items():
    for a, b in r: bed(k, a, b)
hits = []
for p, w, h, g in MAN.get(ci, []):
    q = next((q for q in ph if q['text'].startswith(p)), None)
    if not q: print('WARN no line', p); continue
    t0 = next((tt for ww, tt in q['words'] if ww == w), q['s']) if w else q['s']
    hits.append((t0, h, g))
for t0, h, g in hits:
    x = cache.setdefault('H' + h, loud(load(HITS[h]))); i0 = int(t0 * SR); i1 = min(n, i0 + len(x)); out[i0:i1] += x[:i1 - i0] * g
sf.write(f'{W}/{c}/foley.wav', out.astype(np.float32), SR); json.dump([[round(a, 2), h, g] for a, h, g in hits], open(f'{W}/{c}/hits.json', 'w'))
print(c, {k: len(v) for k, v in runs.items()}, 'hits', len(hits))
