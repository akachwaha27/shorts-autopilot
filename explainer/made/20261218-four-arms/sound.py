# Real-sound layer for "Why Don't You Have 4 Arms?" (Dec 18 2026). Library recordings from the stickman-video-director
# bundle (CC0 SFX; "Bit Quest" Kevin MacLeod CC BY 4.0) placed on the spotted actions (see sound.md); writes foley.wav, music.wav.
# usage: python3 sound.py <workdir>
import json, subprocess, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
D = sys.argv[1]; SR = 48000
P = json.load(open(f'{D}/phrases.json'))
DUR = round(P[-1]['e'] + 1.0, 2); N = int(DUR * SR)
def w(i, word, n=0): return [q[1] for q in P[i]['words'] if q[0] == word][n]
pre = lambda i: P[i]['s'] - 0.08
j = json.load(open(f'{D}/lib/audio-selection.json')); it = next(v for v in j.values() if isinstance(v, list)) if isinstance(j, dict) else j
SEL = {x['id']: f'{D}/lib/' + x['path'] for x in it}
_c = {}
def load(i):
    if i not in _c:
        raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', SEL[i], '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
        _c[i] = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
    return _c[i]
OUT = np.zeros((N, 2), np.float32); SPOT = []
def put(i, t, db=0.0, pan=0.0, trim=None, fade=0.02, note=''):
    a = load(i).copy()
    if trim: a = a[: int(trim * SR)]
    nf = max(1, min(len(a) - 1, int(fade * SR))); a[-nf:] *= np.linspace(1, 0, nf)[:, None]
    a *= 10 ** (db / 20); a[:, 0] *= min(1, 1 - pan); a[:, 1] *= min(1, 1 + pan)
    s = int(max(0, t) * SR); e = min(N, s + len(a)); OUT[s:e] += a[: e - s]
    SPOT.append((round(t, 2), i, note))
def bed(i, t0, t1, db, note):
    a = load(i); n = int((t1 - t0) * SR); a = np.tile(a, (n // len(a) + 1, 1))[:n].copy()
    r = np.minimum(1, np.minimum(np.arange(n) / (0.2 * SR), (n - np.arange(n)) / (0.2 * SR))); a *= (r * 10 ** (db / 20))[:, None]
    s = int(t0 * SR); OUT[s:s + n] += a[: N - s]; SPOT.append((round(t0, 2), i, note))
SW = 'artisticdude-swishes-swish-1'
# hook: four arms juggling, hoodie rustle, goldfish bubbles and a tap on the bowl
put('kenney-rpg-cloth1', 0.0, 2, note='hoodie sleeves swing (cloth)')
for t in (0.4, 1.1, 1.8): put(SW, t, -10, pan=0.3 if t == 1.1 else -0.3, trim=0.3, note='arm juggles item (air)')
put('rubberduck-water-40-bubble-01', w(0, 'fish'), 0, pan=0.4, note='goldfish bubbles')
put('kenney-interface-glass-001', 2.86, 12, pan=0.4, note='fish taps the glass bowl (gap)')
# lineup: wing flap, whale surfaces with a splash
put('kenney-rpg-cloth1', w(1, 'bird') - 0.05, 0, pan=-0.4, trim=0.25, note='bird wing flap')
put('kenney-rpg-cloth1', w(1, 'bat') - 0.05, -2, pan=0.4, trim=0.25, note='bat wing flap')
put('rubberduck-water-40-splash-01', w(1, 'whale') - 0.05, 2, note='whale surfaces (splash)')
# deep-sea tree and Devonian shallows: bubbles / water bed
bed('rubberduck-water-40-loop-bubbles-02', pre(2), pre(3), -12, 'underwater bubbles bed')
bed('rubberduck-general-100-2-sfx100v2-loop-water-01' if 'rubberduck-general-100-2-sfx100v2-loop-water-01' in SEL else 'rubberduck-water-40-loop-bubbles-02', pre(3), pre(5), -14, 'shallows water bed')
# crawl: each fin step in wet mud
t = pre(4) + 0.15; k = 0
while t < pre(5) - 0.15:
    put('rubberduck-general-100-2-sfx100v2-footstep-wet-0%d' % (1 + k % 2), t, 2, pan=(-0.2, 0.2)[k % 2], note='fin step in wet mud'); t += 0.52; k += 1
put('rubberduck-general-100-2-sfx100v2-footstep-wet-01', 13.01, 8, note='last fin step (layer)')
put('rubberduck-water-40-slime-01', 13.2, 12, note='belly slides on mud (gap)')
# wing x-ray and whale flipper underwater
put(SW, pre(5) - 0.02, -4, note='wing sweeps (air)')
put('rubberduck-water-40-splash-02', pre(6), -2, note='flipper strokes underwater')
# SAME FISH: punch hit in the gap
put('kenney-impact-impact-punch-heavy-000', pre(7), 0, note='SAME FISH hit (gap)')
# embryo buds pop
put('rubberduck-water-40-bubble-02', w(8, 'buds'), 4, note='arm buds pop')
# body plan ERROR stamps
put('kenney-impact-impact-wood-heavy-000', w(9, 'no'), 2, note='ERROR stamp')
put('kenney-impact-impact-wood-heavy-000', P[9]['e'] + 0.08, 0, note='NO SLOT stamp (gap)')
# brain lifts the barbell: clank at each low point
put('kenney-impact-impact-plank-medium-000', pre(10) + 0.12, 2, note='barbell clank'); put('kenney-impact-impact-plank-medium-000', pre(10) + 1.38, 10, note='barbell clank')
# robot thumb: servo whir + joint clicks
for t0, d in ((pre(11) + 0.1, 0.7), (w(11, 'robot') - 0.08, 0.9), (P[11]['e'] + 0.02, 0.33)):
    g = 8 if d < 0.4 else -2
    put('rubberduck-general-100-2-sfx100v2-loop-machine-01', t0, g, trim=d, fade=0.08, note='robot thumb servo whir')
    put('kenney-interface-click-001', t0 + d - 0.05, 2, note='thumb joint click')
# 98%: cube grabbed and set down, applause
put('kenney-impact-impact-plank-medium-000', pre(12) + 1.0, 0, note='cube lifted off the stack (wood)')
put('expl0it3r-applause-applause-clapping-church-crowd-immersive', w(12, 'percent') - 0.1, -6, trim=2.0, fade=0.6, note='applause')
# end: ghost arms appear, loop back to four
put('kenney-rpg-cloth1', w(13, 'two') - 0.05, 0, note='ghost arms swing out (cloth)')
put(SW, DURATION - 0.6 if False else DUR - 0.6, -2, note='arms snap back to four (loop)')
sf.write(f'{D}/foley.wav', OUT, SR)
# music: Bit Quest, with a beat of silence after SAME FISH and after ERROR
m = load('bgm-bit-quest')[:N]; m = np.pad(m, ((0, max(0, N - len(m))), (0, 0)))
t = np.arange(N) / SR; env = np.ones(N)
def seg(a, b, db): env[(t >= a) & (t < b)] = 10 ** (db / 20)
seg(pre(7) + 0.05, w(7, 'fish') + 0.35, -60); seg(w(9, 'no') + 0.05, w(9, 'no') + 0.55, -60)
env = sosfilt(butter(2, 8, 'low', fs=SR, output='sos'), env)
sf.write(f'{D}/music.wav', (m * env[:, None]).astype(np.float32), SR)
json.dump(SPOT, open(f'{D}/spots.json', 'w')); print('foley+music', DUR, len(SPOT), 'spots')
