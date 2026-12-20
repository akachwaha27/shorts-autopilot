# Sound design for "me vs a duvet cover": every on-screen action gets the sound it would really make (recorded CC0
# foley from the stickman-video-director library; synthesized only where no recording exists, modelled on the real source),
# plus "Fluffing a Duck" that reacts: muffled while we are inside the cover, ducks under the hits, dead air after the lens
# flump, swells for the perfect bed, and a silence beat after the duvet shoots out.
import numpy as np, soundfile as sf, subprocess, json
from scipy.signal import butter, sosfilt, resample_poly
SR, DUR = 48000, 40.4
N = int(SR * DUR); L = np.zeros(N); R = np.zeros(N)
_d = json.load(open('lib/audio-selection.json')); SEL = {x['id']: 'lib/' + x['path'] for x in _d['assets']}
EVENTS = []
BOOST = {'cover SNAP': 4, 'cover creeps to duvet': 16, 'stuffs the corner in': 8, 'smug ting': 12, 'shake': 8, 'duvet LUMPS at the bottom': 2, 'eye twitch': 8,
         'crouch / push off': 2, 'leap': 2, 'legs kick': 4, 'slurp (legs vanish)': 8, 'it stands up': 3, 'blind shuffle': 5, 'pillow pomf 1': 2, 'pillow pomf 2': 2,
         'dizzy': 10, 'timber creak': 13, 'steam hiss': 7, 'rage rumble': 6, 'fabric slides off': 10, 'fist pump': 8, 'backs up': 5, 'cloth settles (silence)': 20,
         'twitch again': 6, 'hurls the duvet': 4, 'grabs the cover again': 2, 'CRACK': -5, 'FWOOMP (parachute)': -5}

def load(i, semis=0, off=0.0, dur=None):
    raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-ss', str(off)] + (['-t', str(dur)] if dur else []) + ['-i', SEL[i], '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    if semis:
        k = 2 ** (semis / 12); a = resample_poly(a, 1000, int(round(1000 * k)), axis=0)
    return a / (np.abs(a).max() + 1e-9)

def put(a, t, db=0.0, pan=0.0, trim=None, fade=0.02, label=None):
    a = a.copy()
    if trim: a = a[: int(trim * SR)]; f = int(fade * SR); a[-f:] *= (np.linspace(1, 0, f)[:, None] if a.ndim == 2 else np.linspace(1, 0, f))
    if a.ndim == 1: a = np.stack([a, a], 1)
    db += BOOST.get(label, 0); g = 10 ** (db / 20); i0 = int(t * SR); n = min(len(a), N - i0)
    if n <= 0: return
    L[i0:i0 + n] += a[:n, 0] * g * (1 - max(0, pan)); R[i0:i0 + n] += a[:n, 1] * g * (1 + min(0, pan))
    if label: EVENTS.append((t, label))

def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x, axis=0)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x, axis=0)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x, axis=0)
rng = np.random.default_rng(20)
nz = lambda n: rng.standard_normal(n)

def whoosh(d, f0=350, f1=1600):  # air rushing past a moving object: band-passed noise sweep, rise and fall
    n = int(d * SR); t = np.arange(n) / SR; x = nz(n); out = np.zeros(n); seg = 2400
    for i in range(0, n, seg):
        f = f0 + (f1 - f0) * (i / n); y = bp(x[max(0, i - seg):i + seg], f * 0.6, min(f * 1.6, 20000)); out[i:i + seg] = y[-min(seg, n - i):] if i else y[:seg]
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2; return out * env / (np.abs(out * env).max() + 1e-9)
def fabsnap():  # a big sheet of cotton snapped taut: a sharp air crack, a papery flutter, a low cloth thump
    n = int(0.4 * SR); t = np.arange(n) / SR
    s = bp(nz(n), 600, 6000) * np.exp(-t / 0.025) + 0.5 * bp(nz(n), 250, 2500) * np.exp(-t / 0.12) * (0.6 + 0.4 * np.sin(2 * np.pi * 38 * t)) + 0.7 * lp(nz(n), 180) * np.exp(-t / 0.05)
    return s / np.abs(s).max()
def whipcrack():  # the cover cracked like a whip: a supersonic-style snap (very short, bright) then the flap
    n = int(0.3 * SR); t = np.arange(n) / SR; s = hp(nz(n), 2000) * np.exp(-t / 0.006) * 2 + bp(nz(n), 300, 3000) * np.exp(-t / 0.08)
    return s / np.abs(s).max()
def inflate(d=0.6):  # fabric filling with air: a deep rising FWOOMP
    n = int(d * SR); t = np.arange(n) / SR; s = lp(nz(n), 400) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.7 + 0.5 * np.sin(2 * np.pi * (50 + 70 * t / d) * t) * np.exp(-t / 0.3)
    return s / np.abs(s).max()
def hiss(d=0.8):  # steam venting from his head (kettle-like hiss with a faint whistle)
    n = int(d * SR); t = np.arange(n) / SR; s = hp(nz(n), 3000) * np.minimum(1, t / 0.05) * np.minimum(1, (d - t) / 0.2) + 0.15 * np.sin(2 * np.pi * 2900 * t) * np.minimum(1, t / 0.2)
    return s / np.abs(s).max()
def rumble(d=1.1):  # building rage: low growl with a tremble
    n = int(d * SR); t = np.arange(n) / SR; s = lp(nz(n), 120) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t)) * np.minimum(1, t / d * 1.5) + 0.3 * np.sign(np.sin(2 * np.pi * 55 * t)) * np.minimum(1, t / d)
    return lp(s, 400) / np.abs(lp(s, 400)).max()
def gasp(d=0.45):  # a sharp intake of breath: breathy noise with a rising formant
    n = int(d * SR); t = np.arange(n) / SR; out = np.zeros(n); x = nz(n); seg = 2400
    for i in range(0, n, seg):
        f = 900 + 1400 * i / n; y = bp(x[max(0, i - seg):i + seg], f * 0.7, f * 1.5); out[i:i + seg] = y[-min(seg, n - i):] if i else y[:seg]
    env = np.minimum(1, t / 0.04) * np.exp(-np.clip(t - 0.2, 0, None) / 0.08); return out * env / (np.abs(out * env).max() + 1e-9)
def deflate(d=0.9):  # the empty cover sagging: a soft, falling puff of air out of the fabric
    n = int(d * SR); t = np.arange(n) / SR; s = bp(nz(n), 400, 2500) * np.exp(-t / 0.3) * np.minimum(1, t / 0.03); return s / np.abs(s).max()
def rush(d):  # something big rushing at the camera: rising wide-band air
    n = int(d * SR); t = np.arange(n) / SR; s = whoosh(d, 200, 2400) * (t / d) ** 1.5 + 0.6 * lp(nz(n), 300) * (t / d) ** 2; return s / np.abs(s).max()

# ---- spot list (times match story.js) ----
FLAP1, SHK, LUMP, BOUNCE, LEAP, DIVE, SLURP, BUMPS, RISE, SLAP = 0.55, (5.55, 6.25), 6.35, 7.3, 9.55, 10.0, 10.6, (11.0, 11.35, 11.7), 12.05, 13.1
BONK, PILT, SCARE, TOPPLE, SPIN, CRACK, LENS, GLORY, GASP, RUN, FLOP, SHOOT, LAND, DEFL, THROW, GRAB = 14.55, (15.3, 15.55, 15.85), 18.4, 19.6, (22.0, 23.25), 23.3, 25.25, 27.0, 28.6, 31.9, 32.55, 33.25, 33.9, 34.5, 37.95, 38.3
CL = ['owlish-home-202-cloth-cloth-0%d' % k for k in range(1, 8) if ('owlish-home-202-cloth-cloth-0%d' % k) in SEL]
amb = load('rubberduck-general-100-2-sfx100v2-loop-ambient-01'); amb = np.concatenate([amb] * 12)[:N]; put(amb, 0, -34)   # bedroom room tone

put(load('kenney-rpg-cloth1'), 0.25, -8)                                                                   # grips the corners
put(fabsnap(), FLAP1, 8, label='cover SNAP'); put(load(CL[0]), FLAP1, 0)
put(load(CL[1]), 1.55, -4, trim=0.8, fade=0.2, label='cover creeps to duvet')
for tt in (2.82, 3.52): put(load(CL[2 % len(CL)]), tt, 0, trim=0.5, fade=0.15, label='stuffs the corner in'); put(load('kenney-impact-impact-soft-medium-002'), tt + 0.05, -6)
put(load('ez-boings-bing-02', semis=12), 4.55, -4, label='smug ting')
put(load('kenney-rpg-cloth3'), 5.3, -8)
for k, tt in enumerate(np.arange(SHK[0], SHK[1], 0.157)): put(fabsnap(), tt, -2, label='shake' if k == 0 else None); put(load(CL[k % len(CL)]), tt, -8, trim=0.3, fade=0.08)
put(whoosh(0.3, 1400, 400), 6.05, -8)                                                                     # the duvet slides down inside
put(load('kenney-impact-impact-soft-heavy-001'), LUMP, 0, label='duvet LUMPS at the bottom'); put(load('kenney-impact-impact-soft-medium-000'), LUMP + 0.01, -4)
put(load('kenney-rpg-cloth2'), 7.15, -8)
put(load('aeva-boing-boing', semis=-3), BOUNCE, -2, trim=0.6, fade=0.15, label='lump just bounces'); put(load('kenney-impact-impact-soft-medium-003'), BOUNCE, -6)
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak3', semis=7), 8.4, -6, trim=0.25, fade=0.05, label='eye twitch')
put(load('kenney-impact-footstep-wood-001'), 9.45, 4, label='crouch / push off'); put(load('artisticdude-swishes-swish-4'), LEAP, -4); put(whoosh(0.4, 500, 1800), LEAP, 0, label='leap')
put(load('kenney-impact-impact-soft-heavy-002'), DIVE, 2, label='DIVE into the cover'); put(load('kenney-impact-impact-wood-medium-001'), DIVE + 0.01, -6); put(load(CL[3 % len(CL)]), DIVE, -2)
for k, tt in enumerate(np.arange(DIVE + 0.08, SLURP, 0.112)): put(load(CL[k % len(CL)]), tt, -10, trim=0.12, fade=0.04, label='legs kick' if k == 0 else None); put(load('kenney-impact-impact-soft-medium-00%d' % (k % 5)), tt, -14)
sw = load('joedeshon-slide-whistle-79671-joedeshon-slide-whistle-down-01')[::-1]; put(sw, SLURP - 0.25, 0, trim=0.45, fade=0.05, label='slurp (legs vanish)')
for k, tt in enumerate(BUMPS): put(load('kenney-impact-impact-punch-medium-00%d' % k), tt + 0.05, 2, label='punch from inside'); put(load('kenney-impact-impact-soft-medium-00%d' % (k + 1)), tt + 0.05, -4)
put(whoosh(0.45, 300, 900), RISE - 0.2, -2, label='it stands up'); put(load(CL[4 % len(CL)]), RISE - 0.15, -6)
put(load(CL[5 % len(CL)]), 12.5, -6, trim=0.6, fade=0.2)                                                   # inside: rustling (muffled music)
put(whoosh(0.2, 1500, 600), SLAP - 0.18, -6); put(load('kenney-impact-impact-soft-heavy-003'), SLAP, 2, label='duvet SLAPS his face'); put(load('kenney-impact-impact-punch-medium-002'), SLAP, -4)
for k, tt in enumerate(np.arange(13.7, BONK - 0.1, 0.224)): put(lp(load('kenney-impact-footstep-wood-00%d' % (k % 5)), 3000), tt, 0, label='blind shuffle' if k == 0 else None); put(load(CL[k % len(CL)]), tt, -14, trim=0.2, fade=0.05)
put(load('kenney-impact-impact-wood-heavy-001'), BONK, 2, label='BONK into the wardrobe'); put(load('kenney-impact-impact-punch-heavy-001'), BONK, -2); put(load('kenney-impact-impact-glass-light-002'), BONK + 0.03, -6); put(load('kenney-rpg-creak1'), BONK + 0.1, -8)
for k, tt in enumerate(PILT): put(whoosh(0.3, 900, 400), tt - 0.3, -12); put(load('kenney-impact-impact-soft-heavy-00%d' % (k + 1)), tt, 0, label='pillow pomf %d' % (k + 1)); put(load(CL[k % len(CL)]), tt, -8, trim=0.3, fade=0.1)
for tt, s in ((16.5, 0), (16.78, 3)): put(load('ez-boings-bing-02', semis=s), tt, -4, label='dizzy' if tt < 16.6 else None)
put(load(CL[6 % len(CL)]), 17.0, -6, trim=0.6, fade=0.2)                                                   # turns
put(load('antum-bicycle-horn-bicycle-horn-1', semis=2), SCARE, -2, label='SCARE (sees the ghost)'); put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=9), SCARE + 0.02, -4); put(load('aeva-boing-boing', semis=4), SCARE + 0.05, -8, trim=0.4, fade=0.1)
put(load('kenney-rpg-creak2'), 19.25, -6, label='timber creak')
put(load('kenney-impact-impact-soft-heavy-004'), TOPPLE, 2, label='TOPPLE thud'); put(load('kenney-impact-impact-wood-heavy-002'), TOPPLE + 0.01, -2); put(load('kenney-impact-impact-punch-heavy-002'), TOPPLE, -6)
put(hiss(0.8), 20.12, -6, label='steam hiss')
put(rumble(1.15), 20.65, 0, label='rage rumble'); put(hiss(1.0), 20.8, -8)
for k, tt in enumerate(np.arange(SPIN[0], SPIN[1], 0.39)): put(whoosh(0.32, 300, 1500), tt, 2, label='lasso whoosh' if k == 0 else None); put(load('artisticdude-swishes-swish-%d' % (1 + k % 4)), tt + 0.05, -8)
put(whipcrack(), CRACK, 6, label='CRACK'); put(load('kenney-impact-impact-punch-heavy-003'), CRACK, -2); put(inflate(0.6), CRACK + 0.03, 4, label='FWOOMP (parachute)')
put(load('bf-cartoon-bounce-bounceyofrankie', semis=3), 23.6, -2, label='lifted off the floor'); put(whoosh(0.8, 300, 1400), 23.6, -6)
put(rush(0.85), 24.4, 6); EVENTS.append((24.95, 'rushes at the lens'))
put(load('kenney-impact-impact-soft-heavy-000'), LENS, 4, label='FLUMP on the lens'); put(load('kenney-impact-impact-soft-heavy-002'), LENS + 0.01, 0); put(load('kenney-impact-impact-punch-heavy-000'), LENS, -4); put(load(CL[0]), LENS + 0.02, -2)
put(load(CL[1]), 26.1, 0, trim=0.6, fade=0.2, label='fabric slides off'); put(whoosh(0.45, 900, 300), 26.15, -8)
put(load('kenney-jingles-jingles-hit02'), GLORY, 0, label='GLORY (perfect bed)'); put(load('kenney-interface-glass-003', semis=5), GLORY + 0.25, -10); put(load('kenney-interface-glass-005', semis=7), GLORY + 0.55, -12)
put(load('kenney-rpg-cloth4'), 28.42, -8); put(gasp(), GASP, 4, label='gasp')
for tt in (30.25, 30.77): put(load('artisticdude-swishes-swish-2'), tt, -6, label='fist pump' if tt < 30.5 else None)
put(load('kenney-jingles-jingles-nes03'), 30.3, -12)
for k, tt in enumerate((31.25, 31.45, 31.65)): put(load('kenney-impact-footstep-wood-00%d' % k), tt, 0, label='backs up' if k == 0 else None)
for k, tt in enumerate(np.arange(RUN, 32.3, 0.1)): put(load('kenney-impact-footstep-wood-00%d' % ((k + 2) % 5)), tt, 2, label='runs' if k == 0 else None)
put(load('artisticdude-swishes-swish-3'), 32.25, -4); put(whoosh(0.35, 500, 1700), 32.2, -4)
put(load('kenney-impact-impact-soft-heavy-001'), FLOP, 4, label='FLOP onto the bed'); put(load('kenney-impact-impact-wood-medium-003'), FLOP + 0.01, -4); put(load('bf-cartoon-bounce-bounceyofrankie', semis=-4), FLOP + 0.03, -6); put(load('kenney-rpg-creak3'), FLOP + 0.1, -10)
put(load('joedeshon-slide-whistle-79671-joedeshon-slide-whistle-down-01'), SHOOT, 0, trim=0.7, fade=0.1, label='duvet SHOOTS out'); put(whoosh(0.55, 1600, 400), SHOOT, -4)
put(load('kenney-impact-impact-soft-heavy-003'), LAND, 2, label='duvet lands on floor'); put(load('kenney-impact-impact-soft-medium-004'), LAND + 0.01, -4)
put(deflate(0.9), DEFL, 4, label='cover deflates (pfff)')
put(load(CL[2 % len(CL)]), 35.4, -10, trim=0.3, fade=0.1, label='cloth settles (silence)')
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak3', semis=4), 36.3, -4, trim=0.25, fade=0.05, label='twitch again'); put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak3', semis=4), 36.65, -4, trim=0.25, fade=0.05)
put(load('kenney-rpg-cloth2'), 37.25, -8); put(load(CL[3 % len(CL)]), 37.45, -4, trim=0.4, fade=0.1)
put(whoosh(0.35, 400, 1400), 37.62, -2, label='hurls the duvet')
put(load('kenney-impact-impact-soft-heavy-002'), THROW, 2, label='duvet lands on bed'); put(load('kenney-rpg-creak1'), THROW + 0.08, -12)
put(load(CL[4 % len(CL)]), GRAB - 0.05, 0, trim=0.5, fade=0.15, label='grabs the cover again')
put(load('kenney-rpg-cloth1'), 40.1, -10)
# ---- music: reacts to the story ----
m = load('bgm-fluffing-a-duck')[:N]; m = np.pad(m, ((0, max(0, N - len(m))), (0, 0)))
t = np.arange(N) / SR
mfl = lp(m, 500, 4)                                                          # muffled version for the inside-the-cover shot
ins = ((t >= 12.4) & (t < 13.6)).astype(float); ins = lp(ins, 30)
m = m * (1 - ins[:, None]) + mfl * 1.6 * ins[:, None]
env = np.full(N, 10 ** (-19 / 20))
def seg(a, b, db): env[(t >= a) & (t < b)] = 10 ** (db / 20)
seg(FLAP1 - 0.02, FLAP1 + 0.25, -24)
seg(SHK[0], LUMP + 0.3, -24)
seg(BONK - 0.02, BONK + 0.4, -28)
seg(SCARE - 0.02, SCARE + 0.5, -30)
seg(TOPPLE - 0.02, TOPPLE + 0.4, -28)
seg(20.6, 21.8, -25)          # rage: tension
seg(21.8, CRACK, -18)
seg(CRACK - 0.02, CRACK + 0.35, -30)
seg(CRACK + 0.35, 24.4, -16)  # floating!
seg(24.4, LENS, -22)
seg(LENS - 0.02, GLORY, -80)  # flump: dead air under the fabric
seg(GLORY, 29.8, -15)         # glory
seg(29.8, SHOOT, -18)
seg(SHOOT, LAND, -24)
seg(LAND - 0.02, 35.7, -80)   # the empty cover: silence (punchline beat)
seg(35.7, DUR, -20)           # round two
env = lp(env, 8); mix = np.stack([L, R], 1) + m * env[:, None]
fo = int(0.03 * SR); mix[:fo] *= np.linspace(0, 1, fo)[:, None]; mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix /= max(1e-9, np.abs(mix).max() / 0.9)
sf.write('sound.wav', mix.astype(np.float32), SR)
rms = lambda tt: 20 * np.log10(np.sqrt(np.mean(mix[int(tt * SR): int((tt + 0.25) * SR)] ** 2)) + 1e-9)
lv = [(tt, lb, rms(tt)) for tt, lb in EVENTS]; top = max(v for *_, v in lv)
for tt, lb, v in sorted(lv): print(f'{tt:6.2f} {lb:30s} {v:6.1f} dB  ({v - top:+.1f})' + ('  <-- QUIET' if v - top < -10 else ''))
