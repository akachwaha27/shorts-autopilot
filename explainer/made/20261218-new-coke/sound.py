# Real-sound layer for "Why would you hate a soda that won almost 200,000 taste tests?" (New Coke Short).
# Places licensed library recordings (stickman-video-director bundle; CC0 SFX + "Jaunty Gumption" Kevin MacLeod CC BY 4.0)
# on the spotted actions (see sound.md), and shapes the music bed. Writes foley.wav and music.wav (48 kHz stereo).
# usage: python3 sound.py <workdir>
import json, subprocess, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
D = sys.argv[1]; SR = 48000
P = json.load(open(f'{D}/phrases.json'))
DUR = round(P[-1]['e'] + 1.0, 2); N = int(DUR * SR)
PAN = 0.36; T = [None] + [P[i]['s'] - PAN + 0.04 for i in range(1, len(P))]
def w(i, word, n=0): return [q[1] for q in P[i]['words'] if q[0] == word][n]
SEL = {}
for d in ('lib', 'lib2'):
    j = json.load(open(f'{D}/{d}/audio-selection.json')); it = next(v for v in j.values() if isinstance(v, list)) if isinstance(j, dict) else j
    for x in it: SEL[x['id']] = f'{D}/{d}/' + x['path']
_c = {}
def load(i):
    if i not in _c:
        raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', SEL[i], '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
        _c[i] = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
    return _c[i]
OUT = np.zeros((N, 2), np.float32)
SPOT = []
def put(i, t, db=0.0, pan=0.0, trim=None, fade=0.02, note=''):
    a = load(i).copy()
    if trim: a = a[: int(trim * SR)]
    nf = max(1, int(fade * SR)); a[-nf:] *= np.linspace(1, 0, nf)[:, None]
    a *= 10 ** (db / 20); a[:, 0] *= min(1, 1 - pan); a[:, 1] *= min(1, 1 + pan)
    s = int(max(0, t) * SR); e = min(N, s + len(a)); OUT[s:e] += a[: e - s]
    SPOT.append((round(t, 2), i, note))

# 0. hook: the can lands on the table
put('kenney-impact-impact-metal-light-000', 0.0, 4, note='can set down (metal light)')
# pans: real air swish under the synth swish
for i in range(1, len(P)):
    if i != 4: put('artisticdude-swishes-swish-1', T[i] - 0.02, -8, note='camera pan')
# 2. recipe card struck and slid away, new card slides in
put('kenney-rpg-book-flip1', w(2, 'recipe') + 0.1, 5, note='old recipe card slides off')
put('kenney-rpg-book-flip2', w(2, 'sweeter') - 0.5, 5, note='new card slides in')
# 3. blind test: paper cups set down
put('owlish-home-202-plastic-plastic-01', T[3] + 0.15, -10, trim=0.3, note='paper cups')
# 4. found out: blindfold yanked down + shock hit
put('kenney-rpg-cloth1', w(4, 'found') - 0.15, -2, note='blindfold drops (cloth)')
put('kenney-impact-impact-punch-heavy-000', w(4, 'found'), -6, note='shock hit')
# 5. the phone rings: three bell rings, the handset rattles
for k in range(3): put('owlish-home-202-phone-phone1', w(5, 'fifteen') - 0.1 + k * 0.62, -3 - k * 2, pan=-0.3, trim=0.6, fade=0.06, note='phone ring')
put('owlish-home-202-phone-phone2', w(5, 'fifteen') + 0.02, -6, pan=-0.3, note='handset rattle')
# 6. crates of bottles land in the cart, coins for $1,000
t0, t1 = w(6, 'spent') - 0.3, w(6, 'hoarding') + 0.4
prev = 3
for f in np.linspace(0, 1, 60):
    n = int(3 + (9.99 - 3) * f)
    if n > prev: put('kenney-impact-impact-glass-heavy-000' if n % 2 else 'kenney-interface-glass-002', t0 + f * (t1 - t0), -5, pan=0.2, trim=0.3, note='crate of bottles lands'); prev = n
put('kenney-rpg-handle-coins', w(6, 'thousand') - 0.05, 6, note='coins: $1,000')
# 7. the letter flies in; DELIVERED rubber stamp
put('kenney-rpg-book-flip2', T[7] + 0.05, 5, note='envelope slides in')
put('kenney-impact-impact-wood-heavy-000', w(7, 'reached'), -3, note='rubber stamp on the desk')
put('kenney-rpg-book-close', w(7, 'reached') + 0.02, -6, note='paper under the stamp')
# 8. deck chair creak, calendar stamp
put('owlish-home-202-plastic-plastic-01', T[8] + 0.35, -9, note='deck chair creak')
put('kenney-impact-impact-wood-heavy-000', w(8, 'day') - 0.05, -6, note='DAY OFF stamp')
# 9. the OLD can lands
put('kenney-impact-impact-metal-heavy-000', w(9, 'back') - 0.08, -4, note='OLD can lands (metal)')
# 10. protest crowd under the sign
crowd = load('starninjas-crowd-crowd-shouting-0')[: int((T[11] - T[10] + 0.4) * SR)].copy()
ramp = np.minimum(1, np.minimum(np.arange(len(crowd)) / (0.4 * SR), (len(crowd) - np.arange(len(crowd))) / (0.35 * SR)))
crowd *= (ramp * 10 ** (-7 / 20))[:, None]; s = int(T[10] * SR); OUT[s: s + len(crowd)] += crowd[: N - s]
SPOT.append((round(T[10], 2), 'starninjas-crowd-crowd-shouting-0', 'protest crowd (-7 dB)'))
# 11. the two cans pop back in
put('kenney-impact-impact-metal-light-001', T[11] + 0.12, 4, pan=-0.3, note='NEW can lands')
put('kenney-impact-impact-metal-light-000', T[11] + 0.37, -5, pan=0.3, note='OLD can lands')
sf.write(f'{D}/foley.wav', OUT, SR)

# ---- music: Jaunty Gumption, reacting to the story ----
m = load('bgm-jaunty-gumption')[:N]; m = np.pad(m, ((0, max(0, N - len(m))), (0, 0)))
t = np.arange(N) / SR; env = np.full(N, 1.0)
def seg(a, b, db): env[(t >= a) & (t < b)] = 10 ** (db / 20)
tf = w(4, 'found')
seg(tf - 0.05, tf + 0.75, -60)          # a beat of silence right after 'Then they found out'
seg(T[10], T[11], -6)                   # under the crowd
seg(DUR - 1.2, DUR, -40)
env = sosfilt(butter(2, 6, 'low', fs=SR, output='sos'), env)
sf.write(f'{D}/music.wav', (m * env[:, None]).astype(np.float32), SR)
with open(f'{D}/spots.json', 'w') as f: json.dump(SPOT, f)
print('foley.wav + music.wav', DUR, len(SPOT), 'spots')
