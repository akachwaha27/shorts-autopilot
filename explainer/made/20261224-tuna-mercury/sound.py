# Real-sound layer for "Why can your tuna hold a million times more mercury than seawater?" (Data Storytelling Short).
# Places licensed library recordings (stickman-video-director bundle; CC0 SFX + "Investigations" Kevin MacLeod CC BY 4.0)
# on the spotted actions (see sound.md) and shapes the music. Writes foley.wav and music.wav (48 kHz stereo).
# usage: python3 sound.py <workdir>
import json, subprocess, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
D = sys.argv[1]; SR = 48000
P = json.load(open(f'{D}/phrases.json'))
DUR = round(P[-1]['e'] + 1.0, 2); N = int(DUR * SR)
PAN = 0.36; T = [None] + [P[i]['s'] - PAN + 0.04 for i in range(1, len(P))]
def w(i, word, n=0): return [q[1] for q in P[i]['words'] if q[0] == word][n]
j = json.load(open(f'{D}/lib/audio-selection.json')); it = next(v for v in j.values() if isinstance(v, list)) if isinstance(j, dict) else j
SEL = {x['id']: f'{D}/lib/' + x['path'] for x in it}
_c = {}
def load(i):
    if i not in _c:
        raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', SEL[i], '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
        _c[i] = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
    return _c[i]
def onset(a, thr=0.1):  # first sample above thr * peak: place recordings by their loud onset
    m = np.abs(a).max(1); k = np.argmax(m > thr * m.max()); return k
OUT = np.zeros((N, 2), np.float32); SPOT = []
BOOST = json.load(open(f'{D}/boost.json')) if __import__('os').path.exists(f'{D}/boost.json') else {}
def put(i, t, db=0.0, pan=0.0, trim=None, fade=0.03, note='', loop=None):
    a = load(i).copy(); a = a[onset(a):]
    if loop: a = np.tile(a, (int(loop * SR / len(a)) + 1, 1))[: int(loop * SR)]
    if trim: a = a[: int(trim * SR)]
    nf = max(1, int(fade * SR)); a[-nf:] *= np.linspace(1, 0, nf)[:, None]
    if loop: nf2 = int(0.25 * SR); a[:nf2] *= np.linspace(0, 1, nf2)[:, None]
    # level by the loudest 0.25 s, not the file peak
    win = int(0.25 * SR); r = max(np.sqrt((a[k:k + win] ** 2).mean()) for k in range(0, max(1, len(a) - win + 1), win // 4))
    a *= (0.12 / max(r, 1e-5)) * 10 ** ((db + BOOST.get(note, 0)) / 20)
    a[:, 0] *= min(1, 1 - pan); a[:, 1] *= min(1, 1 + pan)
    s = int(max(0, t) * SR); e = min(N, s + len(a)); OUT[s:e] += a[: e - s]
    SPOT.append((round(t, 2), i, note))

put('kenney-interface-glass-002', 0.0, -2, pan=-0.4, note='beaker clink at frame 0')
put('rubberduck-water-40-splash-03', 0.05, -6, note='tuna tail splash at frame 0')
for i in range(1, len(P)):
    if i not in (7, 10): put('artisticdude-swishes-swish-1', T[i] - 0.02, -6, note='camera pan')
put('rubberduck-water-40-loop-rain', T[1], -6, loop=T[3] - T[1] + 0.2, fade=0.3, note='mercury rain falls')
put('rubberduck-water-40-splash-01', w(2, 'sea') - 0.02, 0, note='beads hit the sea')
put('rubberduck-water-40-bubble-01', w(3, 'methylmercury') - 0.5, -2, note='bead turns red (bubble)')
put('rubberduck-water-40-bubble-02', w(3, 'methylmercury') - 0.2, -2, note='bead turns red (bubble)')
put('rubberduck-water-40-loop-bubbles-1', T[4], -10, loop=T[6] - T[4], fade=0.3, note='underwater bubbles')
put('rubberduck-water-40-bubble-01', w(4, 'eat') + 0.1, 0, note='sardine gulps plankton')
put('rubberduck-water-40-splash-03', w(5, 'eat') + 0.3, -2, note='mackerel gulps sardine')
t0, t1 = T[6], w(6, 'last') + 0.2
for k in range(9): put('kenney-rpg-book-close', t0 + k * (t1 - t0) / 9 + 0.25, -4, trim=0.25, note='meal block lands')
put('kenney-impact-impact-punch-heavy-000', w(7, 'top'), 0, note='TOP OF THE LADDER hit')
put('kenney-rpg-book-flip1', w(8, 'five'), -2, note='5.5x note slaps on')
put('antum-fire-fire-1', T[9], -6, loop=T[10] - T[9] + 0.3, fade=0.2, note='pan flame crackle')
put('kenney-impact-impact-wood-heavy-000', w(10, 'nope'), 2, note='NOPE rubber stamp')
put('rubberduck-water-40-loop-bubbles-1', T[13], -8, loop=T[14] - T[13], fade=0.3, note='deep water rising')
put('kenney-interface-glass-002', T[14] + 0.12, -2, note='end card clink')
put('rubberduck-water-40-splash-03', T[14] + 0.1, -6, note='tuna tail splash (loop)')
sf.write(f'{D}/foley.wav', OUT, SR)

# ---- music: Investigations, reacting to the story ----
m = load('bgm-investigations'); m = np.tile(m, (N // len(m) + 1, 1))[:N]
t = np.arange(N) / SR; env = np.full(N, 1.0)
def seg(a, b, db): env[(t >= a) & (t < b)] = 10 ** (db / 20)
seg(w(10, 'nope') - 0.9, w(10, 'nope') + 0.6, -60)   # silence before and on NOPE
seg(T[11] - 0.1, T[11] + 0.9, -60)                    # beat of silence before 'Weirder still'
seg(T[11] + 0.9, T[13], 1.5)                          # lift into the twist
seg(DUR - 1.0, DUR, -30)
env = sosfilt(butter(2, 6, 'low', fs=SR, output='sos'), env)
sf.write(f'{D}/music.wav', (m * env[:, None]).astype(np.float32), SR)
with open(f'{D}/spots.json', 'w') as f: json.dump(SPOT, f)
print('foley.wav + music.wav', DUR, len(SPOT), 'spots')
