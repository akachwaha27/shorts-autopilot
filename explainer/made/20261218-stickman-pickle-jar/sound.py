# Sound design for "me vs a pickle jar": every on-screen action gets the sound it would really make (recorded CC0 foley
# from the stickman-video-director library; synthesized only where no recording exists, modelled on the real source),
# plus "Monkeys Spinning Monkeys" that reacts: ducks under the big hits, drops out after the slam and goes dead silent
# after the lid's final click (the punchline), then comes back as he cracks his knuckles for round two.
import numpy as np, soundfile as sf, subprocess, json, sys
from scipy.signal import butter, sosfilt, resample_poly
SR, DUR = 48000, 16.0
N = int(SR * DUR); L = np.zeros(N); R = np.zeros(N)
_d = json.load(open('lib/audio-selection.json')); SEL = {x['id']: 'lib/' + x['path'] for x in _d['assets']}
EVENTS = []  # (time, label) for the audibility check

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
    g = 10 ** (db / 20); i0 = int(t * SR); n = min(len(a), N - i0)
    if n <= 0: return
    L[i0:i0 + n] += a[:n, 0] * g * (1 - max(0, pan)); R[i0:i0 + n] += a[:n, 1] * g * (1 + min(0, pan))
    if label: EVENTS.append((t, label))

def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
rng = np.random.default_rng(11)

# ---- synthesized where the library has no recording ----
def knuckles():  # finger joints popping: 3 tiny cavitation clicks, 15-25 ms apart, bright and dry
    out = np.zeros(int(0.12 * SR))
    for k, d in enumerate([0, 0.018, 0.041]):
        i = int(d * SR); m = 240; out[i:i + m] += rng.standard_normal(m) * np.exp(-np.arange(m) / 30) * (1 - 0.2 * k)
    return bp(out, 1200, 6500) / 0.5
def strain(d):  # trembling effort: low rumble of shaking arms + a faint metallic lid groan
    n = int(d * SR); t = np.arange(n) / SR
    s = lp(rng.standard_normal(n), 160) * (0.6 + 0.4 * np.sin(2 * np.pi * 11 * t)) + 0.25 * np.sin(2 * np.pi * (95 + 8 * np.sin(2 * np.pi * 3 * t)) * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 13 * t))
    env = np.minimum(1, t / 0.1) * np.minimum(1, (d - t) / 0.1); return s * env / (np.abs(s).max() + 1e-9)
def hiss(d):  # steam off the hot water
    n = int(d * SR); t = np.arange(n) / SR; s = hp(rng.standard_normal(n), 3500) * np.minimum(1, t / 0.2) * np.minimum(1, (d - t) / 0.2); return s / np.abs(s).max()
def whoosh(d, f0=350, f1=1600):  # air rushing past a moving object: band-passed noise sweep, rise and fall
    n = int(d * SR); t = np.arange(n) / SR; x = rng.standard_normal(n); out = np.zeros(n); seg = 2400
    for i in range(0, n, seg):
        f = f0 + (f1 - f0) * (i / n); y = bp(x[max(0, i - seg):i + seg], f * 0.6, min(f * 1.6, 20000)); out[i:i + seg] = y[-min(seg, n - i):] if i else y[:seg]
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2; return out * env / (np.abs(out * env).max() + 1e-9)
def spinwhoosh(d, r0=2.0, r1=9.0):  # a body spinning faster and faster: whooshes repeating at the rotation rate
    n = int(d * SR); t = np.arange(n) / SR; rate = r0 + (r1 - r0) * (t / d); ph = np.cumsum(rate) / SR
    puls = np.sin(np.pi * (ph % 1)) ** 4; s = bp(rng.standard_normal(n), 400, 2600) * puls * np.minimum(1, t / 0.15)
    return s / np.abs(s).max()
def snap():  # a wooden spoon handle breaking: sharp broadband crack + short woody resonance + splinter crackle
    n = int(0.3 * SR); t = np.arange(n) / SR; s = rng.standard_normal(n) * np.exp(-t / 0.006)
    s += 0.6 * np.sin(2 * np.pi * 820 * t) * np.exp(-t / 0.03) + 0.4 * np.sin(2 * np.pi * 1430 * t) * np.exp(-t / 0.02)
    for k in range(5): i = int((0.01 + 0.012 * k) * SR); s[i:i + 120] += rng.standard_normal(120) * 0.5 * np.exp(-np.arange(120) / 25)
    return hp(s, 300) / np.abs(s).max()
def pop():  # a vacuum-sealed lid letting go: a hollow thump with a quick downward pitch, then a tiny hiss of air
    n = int(0.35 * SR); t = np.arange(n) / SR; f = 420 * np.exp(-t / 0.03) + 160
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.05) + hp(rng.standard_normal(n), 2500) * 0.25 * np.exp(-t / 0.08)
    s[:200] += rng.standard_normal(200) * 0.8 * np.exp(-np.arange(200) / 40); return s / np.abs(s).max()
def threads(d, rate=14):  # the lid screwing itself down: metal thread ticks speeding up then stopping
    n = int(d * SR); out = np.zeros(n); tt = 0.0
    while tt < d - 0.02:
        i = int(tt * SR); m = 300; out[i:i + m] += (rng.standard_normal(m) * np.exp(-np.arange(m) / 18) + 0.5 * np.sin(2 * np.pi * 3200 * np.arange(m) / SR) * np.exp(-np.arange(m) / 60))
        tt += 1 / (rate * (1 + 0.6 * tt / d))
    return hp(out, 900) / np.abs(out).max()

# ---- spot list (times match story.js) ----
GRAB, SQUIRT, CATCH, WHACK, SPIN0, SPIN1, SLAM, POP, BONK, LAND, SEAL = 1.3, 4.95, 5.6, [6.45, 6.75, 7.05], 7.6, 8.75, 11.5, 11.75, 13.3, 13.8, 14.3
amb = load('rubberduck-general-100-2-sfx100v2-loop-ambient-02'); amb = np.concatenate([amb] * 6)[:N]
put(amb, 0, -36)                                                                           # quiet kitchen room tone
for tt in (0.2, 0.66, 15.16, 15.61): put(knuckles(), tt, 4, label='knuckle crack'); put(load('kenney-impact-footstep-wood-001', semis=9), tt, -10)        # he cracks his knuckles
put(load('kenney-rpg-cloth1'), 0.8, -12)                                                   # sleeves as he reaches
put(load('kenney-rpg-metal-click'), GRAB, 2, label='grab lid')                            # hands clamp on the metal lid
put(load('kenney-impact-impact-metal-light-001'), GRAB + 0.01, -6)
put(strain(2.3), 1.6, -10, label='strain')                                                 # trembling effort, lid groans
for tt, s in ((1.75, -5), (2.25, -7), (2.6, -4)): put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=s), tt, -12, label='hand squeak on lid')  # mitts squeak on the lid
put(load('kenney-rpg-creak1', semis=4), 1.95, -9); put(load('kenney-rpg-creak3', semis=3), 3.1, -9)   # the jar creaks, doesn't budge
put(load('rubberduck-water-40-bubble-02'), 3.4, -10, label='sweat drip')                   # a sweat drop falls
w = load('rubberduck-water-40-loop-water-01'); put(w, 3.9, -6, trim=1.05, fade=0.15, label='hot tap'); put(w[int(1.2*SR):], 3.9, -4, trim=1.05, fade=0.15)   # hot tap running on the lid
put(hiss(1.0), 3.95, -20)                                                                  # steam
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=-2), 4.7, -10)            # wet hands squeeze the glass
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=3), SQUIRT, -5, label='jar squirts out')  # ...it squirts out like soap
put(load('artisticdude-swishes-swish-1'), SQUIRT + 0.02, -6); put(whoosh(0.5, 400, 2200), SQUIRT, -8)
put(whoosh(0.35, 1800, 500), 5.25, -10)                                                    # tumbles back down
put(load('kenney-impact-impact-punch-medium-001'), CATCH, -8, label='catch')               # caught in both hands
put(load('kenney-impact-impact-glass-light-000'), CATCH + 0.01, -6)                        # glass knocks
put(load('rubberduck-water-40-splash-03'), CATCH + 0.03, -14)                              # brine sloshes
put(load('artisticdude-swishes-swish-4'), 6.25, -10)                                       # spoon raised
for k, tt in enumerate(WHACK[:2]):
    put(load('kenney-impact-impact-wood-light-00%d' % k), tt, -4, label='spoon whack'); put(load('kenney-impact-impact-metal-light-001'), tt + 0.005, -8)   # wood on a tin lid
put(load('kenney-impact-impact-wood-heavy-001'), WHACK[2], -6); put(snap(), WHACK[2] + 0.01, -3, label='spoon snaps'); put(load('kenney-impact-impact-metal-light-003'), WHACK[2], -10)
put(load('artisticdude-swishes-swish-10'), WHACK[2] + 0.05, -10)                           # the spoon head flies off
put(load('kenney-rpg-cloth1'), 7.32, -12)                                                  # he crouches, grips
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=-7), SPIN0 - 0.02, -8, label='shoe squeak')   # sneakers squeak on the floor
put(spinwhoosh(SPIN1 - SPIN0), SPIN0, -4, label='spin')                                    # he spins, the lid doesn't
put(load('owlish-home-202-misc-fidget-spinner1', semis=-5), SPIN0, -14, trim=SPIN1 - SPIN0, fade=0.1)
put(load('ez-boings-bung-01', semis=-3), SPIN1, 0, label='dizzy stop')                    # stops, wobbles
put(load('supergeek-laughter-ogalaughter-2', semis=8, off=1.0, dur=3.2), 9.3, -5, trim=1.2, fade=0.2, label='pickles laugh')  # tiny pickle laughter
put(load('rubberduck-water-40-bubble-02', semis=3), 9.6, -14)
put(load('rubberduck-water-40-splash-07', semis=-3), 10.6, -12, trim=0.7, fade=0.2)        # brine sloshes as he hoists it
put(load('kenney-rpg-cloth1'), 10.55, -12)
put(whoosh(0.35, 1200, 400), 11.17, -8); put(load('artisticdude-swishes-swish-4'), 11.3, -8)   # swings it down
put(load('kenney-impact-impact-punch-heavy-000'), SLAM, -4, label='SLAM')                  # SLAM: hands + jar...
put(load('kenney-impact-impact-glass-heavy-001'), SLAM + 0.005, -6)                        # ...thick glass...
put(load('kenney-impact-impact-wood-heavy-001'), SLAM + 0.01, -4)                          # ...on the wooden counter
put(pop(), POP, -1, label='lid pops')                                                      # the seal lets go
put(load('kenney-impact-impact-metal-medium-001'), POP + 0.01, -6); put(load('rubberduck-water-40-splash-03'), POP + 0.03, -9)
put(whoosh(1.0, 300, 2400), 11.8, -5, label='lid at the lens')                             # the lid rushes at the camera
put(load('owlish-home-202-misc-fidget-spinner1', semis=4), 11.85, -14, trim=0.9, fade=0.2) # spinning metal whir
put(load('joedeshon-slide-whistle-79671-joedeshon-slide-whistle-down-01'), CUT := 12.8, -8, trim=0.5, fade=0.05, label='lid falls')
put(load('kenney-impact-impact-metal-heavy-002'), BONK, -2, label='BONK')                  # BONK: tin lid on his head
put(load('kenney-impact-impact-bell-heavy-001', semis=7), BONK + 0.005, -12, trim=0.9, fade=0.3)   # the lid rings
put(load('kenney-impact-impact-punch-medium-001'), BONK, -8)
put(whoosh(0.45, 700, 1500), BONK + 0.05, -14)                                             # bounces through the air
put(load('kenney-impact-impact-metal-light-003'), LAND, -4, label='lid lands'); put(load('kenney-impact-impact-glass-light-000'), LAND + 0.01, -10)
put(threads(SEAL - LAND - 0.02), LAND + 0.02, -10, label='lid screws shut')                # it screws itself down
put(load('kenney-rpg-metal-click'), SEAL, 8, label='final click'); put(load('kenney-impact-impact-metal-light-001'), SEAL, 0)                          # click.
put(load('supergeek-laughter-ogalaughter-2', semis=9, off=5.0, dur=2), 14.6, -10, trim=0.55, fade=0.15, label='pickles giggle')
put(load('supergeek-laughter-ogalaughter-2', semis=9, off=5.0, dur=2), 14.6, 0, trim=0.55, fade=0.15)

# ---- music: reacts to the story ----
m = load('bgm-monkeys-spinning-monkeys')[:N]; m = np.pad(m, ((0, max(0, N - len(m))), (0, 0)))
t = np.arange(N) / SR; env = np.full(N, 10 ** (-19 / 20))
def seg(a, b, db): env[(t >= a) & (t < b)] = 10 ** (db / 20)
seg(1.6, 3.9, -24)          # under the strain
seg(SPIN0, SPIN1, -16)      # lifts with the spin (mid-point reward)
seg(SLAM - 0.05, 12.75, -80)  # drops out on the slam and the pop
seg(12.75, SEAL, -25)       # back, low, for the fall
seg(SEAL, 14.95, -80)       # dead silence after the final click (punchline beat)
seg(14.95, 16, -20)         # round two
env = lp(env, 8); mix = np.stack([L, R], 1) + m * env[:, None]
mix /= max(1e-9, np.abs(mix).max() / 0.9)
sf.write('sound.wav', mix.astype(np.float32), SR)
# ---- audibility check: 0.25 s RMS of each spotted event in the final mix ----
rms = lambda tt: 20 * np.log10(np.sqrt(np.mean(mix[int(tt * SR): int((tt + 0.25) * SR)] ** 2)) + 1e-9)
lv = [(tt, lb, rms(tt)) for tt, lb in EVENTS]; top = max(v for *_, v in lv)
for tt, lb, v in sorted(lv): print(f'{tt:6.2f} {lb:20s} {v:6.1f} dB  ({v - top:+.1f})' + ('  <-- QUIET' if v - top < -10 else ''))
