# Sound design for "me vs a vending machine": every on-screen action gets the sound it would really make (recorded CC0
# foley from the stickman-video-director library; synthesized only where no recording exists, modelled on the real source),
# plus "Sneaky Snitch" that reacts: ducks under the motor and the kick, dead air after the lens splat, silence after the lone chip.
import numpy as np, soundfile as sf, subprocess, json, sys
from scipy.signal import butter, sosfilt, resample_poly
SR, DUR = 48000, 17.5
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


def whoosh(d, f0=350, f1=1600):  # air rushing past a moving object: band-passed noise sweep, rise and fall
    n = int(d * SR); t = np.arange(n) / SR; x = rng.standard_normal(n); out = np.zeros(n); seg = 2400
    for i in range(0, n, seg):
        f = f0 + (f1 - f0) * (i / n); y = bp(x[max(0, i - seg):i + seg], f * 0.6, min(f * 1.6, 20000)); out[i:i + seg] = y[-min(seg, n - i):] if i else y[:seg]
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2; return out * env / (np.abs(out * env).max() + 1e-9)
def ting():  # a thumb-flicked coin: short metallic ring with inharmonic partials (small nickel disc), slight wobble
    n = int(0.6 * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for f, a, d in ((4180, 1, 0.25), (6930, 0.6, 0.16), (9850, 0.35, 0.1), (2650, 0.3, 0.2)): s += a * np.sin(2 * np.pi * f * t * (1 + 0.002 * np.sin(2 * np.pi * 9 * t))) * np.exp(-t / d)
    s[:150] += rng.standard_normal(150) * 0.6 * np.exp(-np.arange(150) / 20); return s / np.abs(s).max()
def beep(d=0.09, f=1900):  # the machine's keypad beep (piezo buzzer)
    n = int(d * SR); t = np.arange(n) / SR; s = np.sign(np.sin(2 * np.pi * f * t)) * 0.6 + np.sin(2 * np.pi * f * t) * 0.4
    return lp(s * np.minimum(1, t / 0.004) * np.minimum(1, (d - t) / 0.006), 6000)
def motor(d):  # the coil motor: geared hum with a whine, plus the coil's plastic-on-metal clicks
    n = int(d * SR); t = np.arange(n) / SR; s = 0.5 * np.sign(np.sin(2 * np.pi * 118 * t)) + 0.3 * np.sin(2 * np.pi * 940 * t) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * t))
    s = lp(s, 2500) + 0.2 * bp(rng.standard_normal(n), 300, 1800); return s * np.minimum(1, t / 0.05) * np.minimum(1, (d - t) / 0.04) / 1.2
def exhale(d=0.9):  # a long, defeated sigh: breathy noise shaped by the mouth, falling
    n = int(d * SR); t = np.arange(n) / SR; s = bp(rng.standard_normal(n), 500, 2600) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 1.5
    s = s * (1 - 0.5 * t / d) + 0.4 * lp(s, 900) * (t / d); return s / np.abs(s).max()
def burst():  # the chip bag ripping open: sharp foil tear, a puff of trapped air
    n = int(0.5 * SR); t = np.arange(n) / SR; s = hp(rng.standard_normal(n), 1500) * np.exp(-t / 0.08) * (0.6 + 0.4 * (rng.random(n) > 0.7))
    s += 0.8 * lp(rng.standard_normal(n), 400) * np.exp(-t / 0.05) + 0.4 * bp(rng.standard_normal(n), 800, 3000) * np.exp(-t / 0.25); return s / np.abs(s).max()
def crunch():  # biting a crisp: a few brittle cracks 20-40 ms apart, bright and dry
    out = np.zeros(int(0.35 * SR))
    for k, d in enumerate([0, 0.025, 0.06, 0.1, 0.16]):
        i = int(d * SR); m = 1400; out[i:i + m] += rng.standard_normal(m) * np.exp(-np.arange(m) / 260) * (1 - 0.15 * k)
    return bp(out, 900, 9000) / 0.6
# ---- spot list (times match story.js) ----
COIN1, V1, TAP, SHK, COIN2, BTN, V2, BLAND = 1.25, (1.7, 2.5), (3.95, 4.2), (4.45, 5.2), 5.75, 6.15, (6.6, 7.1), 7.35
KICK, LAUNCH, LENS, SIGH, SIT, DROPA, DROPB, RIP, CHIP, CRUNCH, FLIP3 = 8.85, 9.12, 10.12, 11.0, 12.0, 12.2, 12.32, 13.6, 14.85, 16.4, 17.1
amb = load('rubberduck-general-100-2-sfx100v2-loop-ambient-01'); amb = np.concatenate([amb] * 8)[:N]; put(amb, 0, -34)   # hallway room tone
hum = load('rubberduck-general-100-2-sfx100v2-loop-machine-02', semis=-5); hum = np.concatenate([hum] * 3)[:N]; put(hum, 0, -34)   # the vending machine's fridge hum
put(load('kenney-impact-impact-punch-medium-000'), 0.35, -14); put(load('kenney-rpg-cloth1'), 0.33, -14)               # catches the coin in his fist
put(load('kenney-rpg-cloth2'), 0.85, -14)                                                                                # reaches for the slot
put(load('owlish-home-202-money-money-12'), COIN1, 4, label='coin in slot'); put(load('kenney-rpg-metal-click'), COIN1 + 0.01, -6)
put(load('owlish-home-202-money-money-16'), COIN1 + 0.1, -12, trim=0.8, fade=0.2)                                    # coin rattles down inside
put(beep(), 1.5, -14)                                                                                                    # machine accepts it
put(motor(V1[1] - V1[0]), V1[0], -6, label='coil motor'); put(load('rubberduck-general-100-2-sfx100v2-loop-machine-03', semis=3), V1[0], -12, trim=0.8, fade=0.1)
put(load('owlish-home-202-plastic-plastic-05'), 1.9, -8, label='bag crinkles forward')
put(load('kenney-impact-impact-metal-light-002'), V1[1], 8, label='motor stops (clunk)'); put(load('kenney-impact-impact-punch-medium-001'), V1[1], 0); put(load('owlish-home-202-plastic-plastic-07'), V1[1] + 0.05, -6)   # ...clunk. It hangs.
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak3', semis=7), 3.25, -16, trim=0.25, fade=0.05)                 # eye twitch (tiny squeak)
for k, tt in enumerate(TAP): put(load('kenney-impact-impact-glass-light-00%d' % (k + 1)), tt, 9, label='tap on glass'); put(load('kenney-impact-impact-generic-light-00%d' % k), tt, 2)
put(load('kenney-rpg-cloth3'), SHK[0] - 0.12, -12)                                                                       # grabs the machine
for k, tt in enumerate(np.arange(SHK[0], SHK[1], 0.13)):                                                                 # rocking: heavy metal body + rattling glass + bags crinkling
    put(load('rubberduck-general-100-2-sfx100v2-metal-0%d' % (1 + k % 6)), tt, 3, label='shake' if k == 0 else None); put(load('kenney-impact-impact-glass-medium-00%d' % (k % 5)), tt + 0.02, -14)
put(load('owlish-home-202-plastic-plastic-06'), SHK[0] + 0.1, -10, trim=0.7, fade=0.2)
put(load('owlish-home-202-money-money-07'), COIN2, 0, label='coin 2'); put(load('kenney-rpg-metal-click'), COIN2 + 0.01, -6)
put(load('owlish-home-202-plastic-plastic-08'), BTN, -2, label='button'); put(beep(0.12, 2100), BTN + 0.01, -6)
put(motor(V2[1] - V2[0]), V2[0], -6, label='coil motor 2'); put(load('owlish-home-202-plastic-plastic-09'), V2[1], -6)
put(whoosh(0.25, 1400, 500), V2[1] + 0.02, -14)
put(load('kenney-impact-impact-soft-medium-001'), BLAND, 0, label='bag lands on bag'); put(load('owlish-home-202-plastic-plastic-05'), BLAND + 0.01, -4)
put(load('venn-evil-laugh-eviljest', semis=5), 7.45, 7, trim=0.45, fade=0.1, label='machine snickers')
put(load('kenney-rpg-cloth4'), 7.9, -12)
for tt in (7.98, 8.13, 8.28): put(load('kenney-impact-footstep-concrete-00%d' % int((tt * 10) % 4)), tt, 7, label='steps back' if tt < 8 else None)
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=-8), 8.47, -10)                                         # sneaker squeak as he launches
for k, tt in enumerate(np.arange(8.52, 8.75, 0.075)): put(load('kenney-impact-footstep-concrete-00%d' % (k % 4)), tt, 5, label='run' if k == 0 else None)
put(load('artisticdude-swishes-swish-4'), 8.72, -6); put(whoosh(0.3, 600, 1800), 8.6, -10)                               # leaps
put(load('kenney-impact-impact-punch-heavy-001'), KICK, 0, label='KICK'); put(load('kenney-impact-impact-metal-heavy-001'), KICK + 0.005, -2); put(load('kenney-impact-impact-glass-heavy-002'), KICK + 0.01, -8)
put(load('aeva-boing-boing', semis=-4), KICK + 0.04, -4, trim=0.5, fade=0.1, label='machine bends like rubber')
put(load('bf-cartoon-bounce-bounceyofrankie', semis=-2), LAUNCH, 0, label='launch'); put(whoosh(0.35, 400, 2000), LAUNCH, -6)
put(whoosh(0.75, 250, 2600), 9.4, 7, label='flies at lens')                                                              # rushing at the camera
put(load('kenney-impact-impact-punch-heavy-003'), LENS, 0, label='SPLAT on the lens'); put(load('kenney-impact-impact-glass-medium-002'), LENS + 0.005, -4); put(load('kenney-impact-impact-soft-heavy-002'), LENS, -4)
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak1', semis=-5), LENS + 0.1, 3, trim=0.25, fade=0.05, label='slides down the glass')
put(load('kenney-impact-impact-soft-heavy-000'), 10.3, -10)                                                              # (lands on the floor, off screen)
for tt, s in ((10.4, 0), (10.65, 3)): put(load('ez-boings-bing-02', semis=s), tt, -1, label='dizzy stars' if tt < 10.5 else None)
put(exhale(0.9), SIGH, 9, label='sigh')
put(load('kenney-rpg-cloth2'), 11.65, -10)
put(load('kenney-impact-impact-soft-heavy-001'), SIT, 0, label='slumps against machine'); put(load('kenney-impact-impact-metal-medium-003'), SIT + 0.01, -4); put(load('kenney-impact-impact-glass-light-004'), SIT + 0.02, -10)
put(load('owlish-home-202-plastic-plastic-07'), DROPA, -6); put(load('owlish-home-202-plastic-plastic-09'), DROPB, -6)     # bags slip off
put(load('kenney-impact-impact-punch-medium-002'), DROPA + 0.25, -2, label='bag A thunk'); put(load('kenney-impact-impact-tin-medium-001'), DROPA + 0.26, -8)
put(load('kenney-impact-impact-punch-medium-003'), DROPB + 0.25, -2, label='bag B thunk'); put(load('kenney-impact-impact-tin-medium-003'), DROPB + 0.26, -8)
put(load('kenney-jingles-jingles-hit02'), 12.72, -6, label='glory sting'); put(load('owlish-home-202-plastic-plastic-03'), 12.8, -10, trim=0.8, fade=0.2)
put(load('owlish-home-202-plastic-plastic-04'), RIP - 0.15, -8); put(burst(), RIP, 9, label='bag rips open, pfff')
put(load('owlish-home-202-plastic-plastic-01'), 14.25, -12, trim=0.5, fade=0.15)                                     # tilts the bag
put(whoosh(0.45, 900, 300), 14.4, -16)
put(load('kenney-impact-impact-generic-light-002', semis=8), CHIP, 10, label='one chip lands'); put(load('kenney-impact-impact-tin-medium-000', semis=10), CHIP, 0); put(load('owlish-home-202-plastic-plastic-08', semis=5), CHIP + 0.01, -12)
put(load('kenney-impact-impact-generic-light-004', semis=12), 15.68, 6, label='crumb')                                  # one crumb (in the silence)
put(crunch(), CRUNCH, 0, label='crunch')
put(load('venn-evil-laugh-eviljest', semis=7), 16.65, 5, trim=0.35, fade=0.1, label='machine smirks')
put(load('kenney-rpg-handle-coins2'), 16.88, 6, label='coin from pocket')
put(ting(), FLIP3, -6, label='coin flick')
# ---- music: reacts to the story ----
m = load('bgm-sneaky-snitch')[:N]; m = np.pad(m, ((0, max(0, N - len(m))), (0, 0)))
t = np.arange(N) / SR; env = np.full(N, 10 ** (-19 / 20))
def seg(a, b, db): env[(t >= a) & (t < b)] = 10 ** (db / 20)
seg(V1[0], V1[1], -24)        # under the motor
seg(V1[1], 2.9, -30)          # it stops... (the sinking feeling)
seg(SHK[0], SHK[1], -23)
seg(KICK - 0.02, LAUNCH + 0.25, -30)
seg(LENS - 0.02, 10.55, -80)  # splat: dead air
seg(10.55, 12.7, -23)
seg(12.7, 14.1, -16)          # glory
seg(CHIP - 0.02, 15.9, -80)   # the lone chip: silence (punchline beat)
seg(15.9, 17.5, -20)          # round two
env = lp(env, 8); mix = np.stack([L, R], 1) + m * env[:, None]
mix /= max(1e-9, np.abs(mix).max() / 0.9)
sf.write('sound.wav', mix.astype(np.float32), SR)
rms = lambda tt: 20 * np.log10(np.sqrt(np.mean(mix[int(tt * SR): int((tt + 0.25) * SR)] ** 2)) + 1e-9)
lv = [(tt, lb, rms(tt)) for tt, lb in EVENTS]; top = max(v for *_, v in lv)
for tt, lb, v in sorted(lv): print(f'{tt:6.2f} {lb:26s} {v:6.1f} dB  ({v - top:+.1f})' + ('  <-- QUIET' if v - top < -10 else ''))
