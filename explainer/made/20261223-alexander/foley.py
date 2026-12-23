# foley.py N -> chN/foley.wav : real CC0/CC-BY recordings spotted on the spoken words that name a sound-making action or thing
import json, sys, subprocess, numpy as np, soundfile as sf
W = '/home/claude/xwork/20261223-alexander'; SR = 48000; A = W + '/lib/audio/'
F = {'gallop': ('horse-gallop/ground.mp3', 2.2), 'trot': ('horse-trotting/Trot.ogg', 2.0), 'crowd': ('starninjas-crowd/crowd_shouting_0.ogg', 2.5), 'applause': ('expl0it3r-applause/applause-clapping-church-crowd-immersive.wav', 2.5),
     'water': ('rubberduck-general-100-2/sfx100v2_loop_water_01.ogg', 2.5), 'splash': ('rubberduck-water-40/splash_01.ogg', 0), 'fire': ('antum-fire/fire-1.wav', 3.0), 'birds': ('isaiah-birds/birds-isaiah658_0.ogg', 3.0),
     'thunder': ('rubberduck-general-100-2/sfx100v2_thunder_01.ogg', 0), 'storm': ('antoine-nature/Nature Sounds Pack/Ambient/AmbientNatureStormRainThunder.wav', 3.5), 'door': ('kenney-rpg/doorClose_1.ogg', 0), 'creak': ('kenney-rpg/creak1.ogg', 0),
     'metal': ('kenney-impact/impactMetal_heavy_000.ogg', 0), 'coins': ('kenney-rpg/handleCoins.ogg', 0), 'cloth': ('kenney-rpg/cloth1.ogg', 0), 'page': ('kenney-rpg/bookFlip1.ogg', 0)}
KEY = {'horse': 'trot', 'stallion': 'trot', 'rode': 'gallop', 'cavalry': 'gallop', 'horsemen': 'gallop', 'charges': 'gallop', 'charge': 'gallop', 'crowd': 'crowd', 'cheers': 'applause', 'guests': 'crowd', 'banquet': 'crowd', 'party': 'crowd', 'feast': 'crowd',
       'sea': 'water', 'river': 'water', 'water': 'water', 'strait': 'water', 'ship': 'splash', 'burns': 'fire', 'fire': 'fire', 'birds': 'birds', 'ravens': 'birds', 'bird': 'birds', 'thunderbolt': 'thunder', 'thunder': 'thunder', 'stormy': 'storm', 'eclipse': 'thunder',
       'gates': 'door', 'temple': 'creak', 'tent': 'cloth', 'sword': 'metal', 'axe': 'metal', 'javelin': 'metal', 'helmet': 'metal', 'talents': 'coins', 'coins': 'coins', 'gold': 'coins', 'treasure': 'coins', 'silver': 'coins', 'ring': 'coins',
       'cloak': 'cloth', 'robes': 'cloth', 'letter': 'page', 'writes': 'page', 'wrote': 'page', 'iliad': 'page', 'plutarch': 'page', 'arrian': 'page', 'cup': 'metal', 'mules': 'trot', 'causeway': 'splash', 'battering': 'metal', 'break': 'metal'}
GAIN = {'metal': 0.7, 'thunder': 0.9, 'coins': 0.9, 'page': 0.8, 'splash': 0.8, 'door': 0.9, 'creak': 0.8, 'cloth': 0.8}
def load(f):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', A + f, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(out, np.float32).reshape(-1, 2).astype(np.float64)
def loud(a):
    w = int(0.25 * SR); m = max(np.sqrt(np.mean(a[i:i + w] ** 2)) for i in range(0, max(1, len(a) - w), w // 2)); return a / (m + 1e-9) * 0.25
def onset(a):
    e = np.abs(a).mean(1); th = 0.2 * e.max(); i = int(np.argmax(e > th)); return max(0, i - int(0.02 * SR))
c = int(sys.argv[1]); ph = json.load(open(f'{W}/ch{c}/phrases_shift.json')); D = ph[-1]['e'] + 1.8; n = int(D * SR); out = np.zeros((n, 2)); cache = {}; spots = []; last = -9; lastk = {}
quiet = set()
for q in ph:
    for w, t in q['words']:
        k = KEY.get(w)
        if not k or t - last < 4.0 or t - lastk.get(k, -99) < 25: continue
        if c == 7 and w in ('horse',): continue
        f, dur = F[k]; x = cache.setdefault(k, loud(load(f))); x = x[onset(x):]
        if dur: L = int(dur * SR); x = x[:L].copy(); fd = min(int(0.4 * SR), len(x) // 3); x[-fd:] *= np.linspace(1, 0, fd)[:, None]; x[:int(0.05 * SR)] *= np.linspace(0, 1, int(0.05 * SR))[:, None]
        i0 = int(t * SR); i1 = min(n, i0 + len(x)); out[i0:i1] += x[:i1 - i0] * GAIN.get(k, 0.6); spots.append([round(t, 2), w, k, f]); last = t; lastk[k] = t
sf.write(f'{W}/ch{c}/foley.wav', out.astype(np.float32), SR); json.dump(spots, open(f'{W}/ch{c}/foley_spots.json', 'w')); print(f'ch{c} foley {len(spots)} spots', ' '.join(f'{s[0]:.0f}:{s[1]}>{s[2]}' for s in spots))
