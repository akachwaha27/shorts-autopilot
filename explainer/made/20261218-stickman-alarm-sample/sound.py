# Sound design for "me vs my alarm clock": every on-screen action gets the sound it would really make (recorded CC0 foley
# from the stickman-video-director library; synthesized only where no recording exists), plus a comedy music bed that
# reacts to the story (ducks under the alarm, cuts to silence on the slam, comes back when the clock plots revenge).
import numpy as np, soundfile as sf, subprocess, json
from scipy.signal import butter, sosfilt, resample_poly
SR, DUR = 48000, 15.0
N = int(SR * DUR); L = np.zeros(N); R = np.zeros(N); MUS = np.zeros((N, 2))
_d = json.load(open('lib/audio-selection.json')); _it = next(v for v in _d.values() if isinstance(v, list)) if isinstance(_d, dict) else _d
SEL = {x['id']: 'lib/' + x['path'] for x in _it}

def load(i, semis=0):
    p = SEL[i]
    if p.endswith('.mp3') or p.endswith('.flac') or p.endswith('.ogg') or p.endswith('.wav'):
        raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', p, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
        a = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    if semis:  # pitch shift by resampling (changes length too: fine for a laugh / boing)
        k = 2 ** (semis / 12); up, down = int(round(1000 / k)), 1000
        a = resample_poly(a, up, down, axis=0)
    return a / (np.abs(a).max() + 1e-9)

def put(a, t, db=0.0, pan=0.0, trim=None, fade=0.02):
    if trim: a = a[: int(trim * SR)].copy(); f = int(fade * SR); a[-f:] *= np.linspace(1, 0, f)[:, None] if a.ndim == 2 else np.linspace(1, 0, f)
    if a.ndim == 1: a = np.stack([a, a], 1)
    g = 10 ** (db / 20); i0 = int(t * SR); n = min(len(a), N - i0)
    if n <= 0: return
    L[i0:i0 + n] += a[:n, 0] * g * (1 - max(0, pan)); R[i0:i0 + n] += a[:n, 1] * g * (1 + min(0, pan))

def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
rng = np.random.default_rng(7)

# ---- synthesized where the library has no recording ----
def alarm(d, rate=17.5):  # mechanical twin-bell alarm: a hammer striking two bells alternately
    n = int(d * SR); out = np.zeros(n); tt = np.arange(int(0.35 * SR)) / SR
    bells = [[(2380, 1, .10), (3560, .55, .06), (5120, .35, .04), (6890, .2, .03)], [(2610, 1, .10), (3910, .5, .06), (5480, .3, .04), (7260, .18, .03)]]
    k = 0
    for s in np.arange(0, d, 1 / rate):
        b = bells[k % 2]; k += 1; v = 0.85 + 0.15 * rng.random()
        strike = sum(a * np.sin(2 * np.pi * f * tt * (1 + 0.002 * rng.standard_normal())) * np.exp(-tt / tau) for f, a, tau in b)
        click = np.zeros_like(tt); click[:96] = rng.standard_normal(96) * np.exp(-np.arange(96) / 20) * 0.6
        i = int(s * SR); m = min(len(tt), n - i); out[i:i + m] += (strike[:m] + click[:m]) * v
    out += bp(rng.standard_normal(n), 150, 600) * 0.05 * (0.5 + 0.5 * np.sin(2 * np.pi * rate * np.arange(n) / SR))  # the clock rattling on the wood
    return out / np.abs(out).max()
def ringout(): tt = np.arange(int(0.9 * SR)) / SR; return sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / tau * 0.25) for f, a, tau in [(2380, 1, .5), (3560, .5, .3), (5120, .3, .2)]) * 0.5
def snore(d, period=2.4):  # soft-palate flutter on the in-breath, a soft airy out-breath
    n = int(d * SR); t = np.arange(n) / SR; ph = (t % period) / period
    inh = np.clip(np.sin(np.pi * np.clip(ph / 0.45, 0, 1)), 0, 1) * (ph < 0.45)
    exh = np.clip(np.sin(np.pi * np.clip((ph - 0.5) / 0.4, 0, 1)), 0, 1) * (ph > 0.5) * (ph < 0.9)
    flutter = 0.55 + 0.45 * np.sign(np.sin(2 * np.pi * (28 + 4 * ph) * t))
    noise = rng.standard_normal(n)
    s = bp(noise, 90, 900) * flutter * inh * 1.0 + bp(noise, 300, 2400) * exh * 0.25
    s = lp(s, 1600)
    return s / np.abs(s).max()
def brass(notes, bpm_len):  # a bugle-call on a trumpet: harmonics that brighten with loudness, lip "blat" attack, vibrato
    out = []
    for f0, d in zip(notes, bpm_len):
        n = int(d * SR); t = np.arange(n) / SR
        env = np.minimum(1, t / 0.03) * np.exp(-np.maximum(0, t - d * 0.7) / 0.06)
        vib = 1 + 0.006 * np.sin(2 * np.pi * 5.5 * t) * np.minimum(1, t / 0.15)
        ph = 2 * np.pi * np.cumsum(f0 * vib) / SR
        bright = 0.45 + 0.55 * env
        s = sum((bright ** (h * 0.8)) / h ** 0.9 * np.sin(h * ph) for h in range(1, 14))
        s += rng.standard_normal(n) * 0.06 * np.exp(-t / 0.04)
        out.append(s * env)
    s = np.concatenate(out); s = bp(s, 180, 6000); return s / np.abs(s).max()

def whoosh(d, f0=350, f1=1600):  # air rushing past a moving object: band-passed noise sweeping up, rise and fall
    n = int(d * SR); t = np.arange(n) / SR; x = rng.standard_normal(n); out = np.zeros(n); seg = 2400
    for i in range(0, n, seg):
        f = f0 + (f1 - f0) * (i / n); y = bp(x[max(0, i - seg):i + seg], f * 0.6, min(f * 1.6, 20000)); out[i:i + seg] = y[-min(seg, n - i):] if i else y[:seg]
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2; return out * env / (np.abs(out * env).max() + 1e-9)
# ---- spot list (times match the animation in story.js) ----
SLAM, BLAST, LAUNCH, THROW, MISS = 5.05, 7.55, 8.35, 10.75, 11.45
put(load('rubberduck-general-100-2-sfx100v2-loop-ambient-01'), 0.0, -34)                  # quiet night room tone
put(snore(1.35), 0.0, -9)                                                                  # asleep, snoring
al = alarm(SLAM - 1.25); ta = 1.25 + np.arange(len(al)) / SR                                # 6:00: the alarm goes off...
g = np.where((ta >= 2.0) & (ta < 3.2), 1.0, np.where((ta >= 3.2) & (ta < 4.4), 0.45, 0.6))       # loudest in the extreme close-up, muffled by the pillow on his face
put(al * lp(g, 8), 1.25, -4)
put(load('owlish-home-202-cloth-cloth-05'), 3.3, -10)                                      # he stirs under the blanket, eyes open
put(load('artisticdude-swishes-swish-4'), 4.62, -8)                                        # arm swings down
put(load('kenney-impact-impact-punch-heavy-000'), SLAM, -2)                                # hand slams the clock...
put(load('owlish-home-202-plastic-plastic-08'), SLAM + 0.01, -3)                           # ...the plastic button clacks
put(load('kenney-impact-impact-wood-heavy-001'), SLAM + 0.02, -6)                          # ...the nightstand thumps
put(ringout(), SLAM + 0.02, -16)                                                           # the bell's last ring dies away
put(snore(1.3), 5.75, -13)                                                                 # back to sleep
put(load('owlish-home-202-plastic-plastic-03'), 6.2, -8)                                   # the clock creaks as it turns its head
put(load('kenney-jingles-jingles-pizzi07'), 6.3, -14)                                      # sneaky pizzicato: it has a plan
put(load('kenney-rpg-metal-click'), 6.8, -10)                                              # pulls out the trumpet
put(brass([392, 523, 659, 784, 784], [0.14, 0.14, 0.14, 0.18, 0.75]), BLAST, -3)          # TA-TA-TA-TAAA right in his ear
put(load('ez-boings-bung-01'), LAUNCH - 0.02, -6)                                          # bed springs fling him up
put(load('artisticdude-swishes-swish-1'), LAUNCH, -10)                                     # body flies up
put(load('kenney-impact-impact-wood-heavy-001'), LAUNCH + 0.35, -3)                        # head hits the ceiling
put(load('kenney-impact-impact-punch-medium-001'), LAUNCH + 0.36, -7)
put(load('owlish-home-202-cloth-cloth-02'), 9.45, -9)                                      # grabs the pillow (fabric)
put(load('kenney-rpg-cloth1'), 10.2, -9)                                                   # winds up
put(load('artisticdude-swishes-swish-10'), THROW, 0)
put(whoosh(0.7), THROW - 0.05, -3, pan=-0.3)                                              # the pillow cuts through the air
put(whoosh(0.6, 500, 2200), 11.05, -2, pan=0.4)                                           # ...and rushes past the camera                                      # THROW
put(load('owlish-home-202-plastic-plastic-07'), MISS - 0.22, -9)                           # the clock ducks (plastic scuff)
put(load('artisticdude-swishes-swish-4'), MISS - 0.1, -3)                                  # pillow flies over it
put(load('kenney-impact-impact-soft-heavy-000'), 12.0, 1)                                 # pillow thumps the lamp
put(load('kenney-impact-impact-metal-medium-001'), 12.25, -2)                              # lamp base hits the floor
put(load('kenney-impact-impact-glass-heavy-002'), 12.3, 0)                                # the bulb breaks
put(load('venn-evil-laugh-eviljest', semis=5), 12.5, -3, trim=2.2, fade=0.3)               # the clock laughs (small and squeaky)
put(load('kenney-impact-impact-soft-medium-001'), 13.35, 1)                               # he flops on the rug
put(load('kenney-impact-impact-wood-medium-002'), 13.4, -5)
put(snore(1.2), 13.8, -10)                                                                 # ...and he's asleep again

# ---- music: a comedy bed that reacts to the story ----
m = load('bgm-fluffing-a-duck')[: N]; m = np.pad(m, ((0, max(0, N - len(m))), (0, 0)))
t = np.arange(N) / SR
env = np.full(N, 10 ** (-17 / 20))
def seg(a, b, db): env[(t >= a) & (t < b)] = 10 ** (db / 20)
seg(0, 1.25, -21)       # gentle under the snore
seg(1.25, SLAM, -29)    # alarm takes over
seg(SLAM, 5.8, -80)     # dead silence beat after the slam
seg(BLAST, BLAST + 1.3, -27)
seg(12.0, 12.6, -24)
env = lp(env, 6)        # smooth the gain changes (no clicks)
MUS = m * env[:, None]
mix = np.stack([L, R], 1) + MUS
mix /= max(1e-9, np.abs(mix).max() / 0.9)
sf.write('sound.wav', mix.astype(np.float32), SR)
print('sound.wav', DUR)
