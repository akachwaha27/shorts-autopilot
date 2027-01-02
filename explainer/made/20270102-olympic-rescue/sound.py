# Real-sound layer for "Why would you quit an Olympic race in second place?" (Brick Toy Short).
# Library recordings from the stickman-video-director bundle (rubberduck water + splashes, Kenney cloth, OwlishMedia
# plastic, looneybits engine start, eXpl0it3r applause: CC0) placed on the spotted actions, trimmed to their loudest part
# and levelled by their loudest 0.25 s. Music: "Decisions" and "Morning", Kevin MacLeod (incompetech.com), CC BY 4.0,
# joined per emotion section with a silence before the discovery. Writes foley.wav and music.wav (48 kHz stereo).
# usage: python3 sound.py <workdir>
import json, os, subprocess, sys, numpy as np, soundfile as sf
D = sys.argv[1]; SR = 48000
P = json.load(open(f'{D}/phrases.json'))
DUR = round(P[-1]['e'] + 1.0, 2); N = int(DUR * SR)
def w(i, word, n=0): return [q[1] for q in P[i]['words'] if q[0] == word][n]
A = f'{D}/lib/audio/'
_c = {}
def load(name):
    if name not in _c:
        raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', A + name, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
        _c[name] = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    return _c[name].copy()
def onset(a, thr=0.1): m = np.abs(a).max(1); return int(np.argmax(m > thr * m.max()))
def loudest(a, sec):
    n = int(sec * SR)
    if len(a) <= n: return a
    e = np.convolve((a ** 2).mean(1), np.ones(int(0.05 * SR)), 'same'); k = int(np.argmax(e)); s = max(0, min(len(a) - n, k - n // 4)); return a[s:s + n]
def rms_peak(a): win = min(len(a), int(0.25 * SR)); return max(np.sqrt((a[k:k + win] ** 2).mean()) for k in range(0, max(1, len(a) - win + 1), max(1, win // 4)))
OUT = np.zeros((N, 2)); SPOT = []
def put(a, t, db=0.0, trim=None, fade=0.05, note='', fin=0.0, keep_onset=False):
    if trim and len(a) > trim * SR * 1.5: a = loudest(a, trim)
    if not keep_onset: a = a[onset(a):].copy()
    if trim: a = a[: int(trim * SR)]
    nf = max(1, min(len(a) - 1, int(fade * SR))); a[-nf:] *= np.linspace(1, 0, nf)[:, None]
    if fin: ni = int(fin * SR); a[:ni] *= np.linspace(0, 1, ni)[:, None]
    a *= (0.12 / max(rms_peak(a), 1e-5)) * 10 ** (db / 20)
    s = int(max(0, t) * SR); e = min(N, s + len(a))
    if e > s: OUT[s:e] += a[: e - s]
    SPOT.append((round(t, 2), note))
CUT = dict(seoul=w(1, 'seoul') - 0.12, busan=w(1, 'off') - 0.1, gusts=w(2, 'gusts') - 0.1, waves=w(2, 'waves') - 0.08, lemieux=w(3, 'canadas') - 0.1, finn=w(3, 'finn') - 0.1,
           sees=w(5, 'then') - 0.1, flip=w(6, 'a') - 0.08, haul=w(8, 'he') - 0.08, waits=w(9, 'and') - 0.08, back=w(10, 'then') - 0.1, judges=w(13, 'but') - 0.1, ideal=w(14, 'and') - 0.08, end=w(15, 'so') - 0.1)
# water bed under every sea shot (out on the map card, the judges' table and the ceremony)
bed = load('rubberduck-general-100-2/sfx100v2_loop_water_01.ogg'); bed = np.tile(bed, (int(np.ceil(N / len(bed))) + 1, 1))[:N]; bed *= 0.05 / max(rms_peak(bed[:SR * 3]), 1e-5)
env = np.ones(N)
for a, b in [(CUT['busan'], CUT['gusts']), (CUT['judges'], CUT['end'])]:
    i0, i1 = int(a * SR), int(b * SR); env[i0:i1] = 0.0
env = np.convolve(env, np.ones(int(0.15 * SR)) / int(0.15 * SR), 'same'); OUT += bed * env[:, None]; SPOT.append((0.0, 'water bed (sea shots only)'))
cl1, cl2 = load('kenney-rpg/cloth1.ogg'), load('kenney-rpg/cloth2.ogg')
put(cl1, 0.03, -4, note='sail flaps (frame 0)'); put(cl2, CUT['gusts'] + 0.05, -2, note='gust: sail snaps'); put(cl1, CUT['gusts'] + 0.9, -5, note='gust: sail flutter'); put(cl2, CUT['finn'] + 0.1, -6, note='sail flutter (side view)')
pl1, pl2 = load('owlish-home-202/Plastic/Plastic_01.wav'), load('owlish-home-202/Plastic/Plastic_02.wav')
put(pl1, w(1, 'busan') + 0.15, -1, trim=0.3, note='brick pin snaps onto Busan')
put(load('rubberduck-water-40/splash_04.ogg'), CUT['waves'] + 0.6, -6, trim=1.0, note='wave crest rises')
put(load('rubberduck-water-40/splash_01.ogg'), w(8, 'hauls') - 0.05, 0, trim=1.0, note='first man hauled out (splash)')
put(load('rubberduck-water-40/splash_02.ogg'), w(8, 'both') - 0.03, 0, trim=1.0, note='second man hauled out (splash)')
put(pl2, w(8, 'boat') - 0.05, -4, trim=0.3, note='boat creaks low in the water')
put(load('looneybits-engine-start/generic_car_startengine.wav'), w(9, 'rescue') - 0.35, -5, trim=1.6, fin=0.2, note='rescue boat engine')
put(load('rubberduck-water-40/splash_04.ogg'), w(12, 'medal') + 0.55, -2, trim=0.9, note='medal drops into the sea')
put(pl1, w(13, 'second') - 0.08, 0, trim=0.3, note='results board flips 22ND -> 2ND (click)')
app = load('expl0it3r-applause/applause-clapping-church-crowd-immersive.wav')
put(app, CUT['ideal'] + 0.1, -2, trim=5.2, fade=0.8, fin=0.4, note='ceremony applause')
sf.write(f'{D}/foley.wav', OUT.astype(np.float32), SR)
# ---- music, following the emotion map ----
def mus(name): return load(name)
dec, mor = mus('music/bgm-decisions.mp3'), mus('music/bgm-morning.mp3')
M = np.zeros((N, 2))
def lay(src, s0, t0, t1, fi=0.3, fo=0.3, g=1.0):
    i0, i1 = int(t0 * SR), min(N, int(t1 * SR)); seg = src[int(s0 * SR): int(s0 * SR) + (i1 - i0)].copy() * g
    n = len(seg); a = int(fi * SR); b = int(fo * SR)
    if a: seg[:a] *= np.linspace(0, 1, a)[:, None]
    if b: seg[-b:] *= np.linspace(1, 0, b)[:, None]
    M[i0:i0 + n] += seg
sees = w(5, 'sees')
lay(dec, 0.0, 0.0, CUT['sees'] - 0.05, fi=0.02, fo=0.25)                 # tense build
lay(dec, 30.0, w(6, 'a') - 0.05, CUT['back'] + 0.6, fi=0.2, fo=1.2, g=1.12)  # rescue: tense, lifted into the haul
lay(mor, 0.0, CUT['back'] - 0.6, w(15, 'so') - 0.35, fi=1.2, fo=0.25)   # warm: back to racing, the judges, the ceremony
lay(mor, 20.0, w(15, 'so') - 0.05, DUR, fi=0.15, fo=0.6)                 # the question
sf.write(f'{D}/music.wav', M.astype(np.float32), SR)
with open(f'{D}/sound.md', 'w') as f:
    f.write('# Sound spot list: 20270102-olympic-rescue\n\nRecordings from the stickman-video-director library (rubberduck water loop + splashes, Kenney cloth, OwlishMedia plastic, looneybits engine start, eXpl0it3r applause: all CC0), placed by their loud onset, trimmed to their loudest part and levelled by their loudest 0.25 s (sound.py). UI accents (pops on tags, swishes on cuts, ticks on the 22/32 count, ding on the 2ND flip) come from lib/sound.js via scoreSound in story.js.\n')
    f.write('Music: "Decisions" (tense, 0 s to the discovery; cut to silence on "Then he sees it"; back on "A boat from Singapore" through the rescue) and "Morning" (warm, from "back to racing" through the judges and the ceremony, a 0.3 s gap before the closing question), Kevin MacLeod (incompetech.com), CC BY 4.0; ducked under the voice by mix.sh.\n\n| time | sound |\n|---|---|\n')
    for t, n in sorted(SPOT): f.write(f'| {t} | {n} |\n')
print('foley + music', DUR)
