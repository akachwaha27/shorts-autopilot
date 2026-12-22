# foley.py chN -> chN/foley.wav : real CC0 recordings spotted from chN/spot.json + hand-spotted hits
import json, sys, subprocess, numpy as np, soundfile as sf
W = '/home/claude/xwork/20261222-fall-of-rome'; SR = 48000; A = W + '/lib/audio/'
SRC = {'trot': ('horse-trotting/Trot.ogg', 0.30), 'fire': ('antum-fire/fire-1.wav', 0.30), 'water': ('rubberduck-general-100-2/sfx100v2_loop_water_01.ogg', 0.28),
       'crowd': ('starninjas-crowd/crowd_shouting_0.ogg', 0.16), 'march': ('kenney-impact/footstep_grass_000.ogg', 0.40)}
HITS = {'gate': 'kenney-rpg/creak1.ogg', 'door': 'kenney-rpg/doorClose_4.ogg', 'metal': 'rubberduck-general-100-2/sfx100v2_metal_hit_01.ogg', 'coins': 'kenney-rpg/handleCoins.ogg',
        'bell': 'kenney-impact/impactBell_heavy_000.ogg', 'stones': 'rubberduck-general-100-2/sfx100v2_stones_02.ogg', 'thunder': 'rubberduck-general-100-2/sfx100v2_thunder_01.ogg', 'splash': 'rubberduck-water-40/splash_01.ogg', 'door2': 'kenney-rpg/doorOpen_2.ogg'}
# hand spots: chapter -> [(line prefix, word or None, hit, gain)]
MAN = {1: [("They put the Roman Empire", 'auction', 'bell', 0.8), ('Sold', None, 'metal', 1.0), ('Twenty five thousand', None, 'coins', 0.9)],
       2: [('Aurelian starts building', None, 'stones', 1.0)],
       3: [('In three thirty', 'constantinople', 'bell', 0.7)],
       4: [('The crossing is chaos', None, 'splash', 1.0), ('They hit the Roman flank', None, 'thunder', 0.7)],
       5: [('The Salarian Gate', 'swings', 'gate', 1.2), ('The Salarian Gate', 'open', 'door2', 1.0), ('Five thousand pounds', None, 'coins', 1.0)],
       6: [('The next morning', 'door', 'door', 1.3), ('In September four fifty four', 'sword', 'metal', 1.1)],
       7: [('He packs up the imperial', None, 'door', 0.8)]}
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
for s in sp:
    if 'gate' in s['f']: hits.append((s['s'] + 0.2, 'gate', 1.0))
for p, w, h, g in MAN.get(ci, []):
    q = next((q for q in ph if q['text'].startswith(p)), None)
    if not q: print('WARN no line', p); continue
    t0 = next((tt for ww, tt in q['words'] if ww == w), q['s']) if w else q['s']
    hits.append((t0, h, g))
for t0, h, g in hits:
    x = cache.setdefault('H' + h, loud(load(HITS[h]))); i0 = int(t0 * SR); i1 = min(n, i0 + len(x)); out[i0:i1] += x[:i1 - i0] * g
sf.write(f'{W}/{c}/foley.wav', out.astype(np.float32), SR); json.dump([[round(a, 2), h, g] for a, h, g in hits], open(f'{W}/{c}/hits.json', 'w'))
print(c, {k: len(v) for k, v in runs.items()}, 'hits', len(hits))
