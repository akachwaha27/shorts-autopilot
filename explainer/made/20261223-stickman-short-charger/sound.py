# Sound design for 'me vs my short charger': every action gets the sound it would really make (recorded CC0 foley from the
# stickman-video-director library; synthesized only where no recording exists, modelled on the real source), a night room tone,
# and 'Scheming Weasel (faster)' that reacts (out on every punchline, total silence before the twist).
import numpy as np, soundfile as sf, subprocess, json, os
from scipy.signal import butter, sosfilt, resample_poly
SR, DUR = 48000, 44.5
N = int(SR * DUR); L = np.zeros(N); R = np.zeros(N)
_d = json.load(open('lib/audio-selection.json')); SEL = {x['id']: 'lib/' + x['path'] for x in _d['assets']}
SEL.update({k.replace('kenney-impact-impact-', 'k-').replace('bart-squeak-toys-squeak-toy-squeak-toy-', ''): v for k, v in list(SEL.items())})
EVENTS = []
BOOST = json.load(open('boost.json')) if os.path.exists('boost.json') else {}
_cache = {}
def load(i, semis=0, off=0.0, dur=None):
    key = (i, semis, off, dur)
    if key in _cache: return _cache[key]
    raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-ss', str(off)] + (['-t', str(dur)] if dur else []) + ['-i', SEL[i], '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    if semis: k = 2 ** (semis / 12); a = resample_poly(a, 1000, int(round(1000 * k)), axis=0)
    a = a / (np.abs(a).max() + 1e-9); a = a[max(0, int(np.argmax(np.abs(a).max(1) > 0.02)) - 48):]
    _cache[key] = a; return a
def put(a, t, db=0.0, pan=0.0, trim=None, fade=0.02, label=None):
    a = a.copy()
    if trim: a = a[: int(trim * SR)]; f = min(int(fade * SR), len(a)); a[-f:] *= (np.linspace(1, 0, f)[:, None] if a.ndim == 2 else np.linspace(1, 0, f))
    if a.ndim == 1: a = np.stack([a, a], 1)
    db += BOOST.get(label, 0); g = 10 ** (db / 20); i0 = int(t * SR); n = min(len(a), N - i0)
    if n <= 0: return
    L[i0:i0 + n] += a[:n, 0] * g * (1 - max(0, pan)); R[i0:i0 + n] += a[:n, 1] * g * (1 + min(0, pan))
    if label: EVENTS.append((t, label))
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x, axis=0)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x, axis=0)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x, axis=0)
rng = np.random.default_rng(23); nz = lambda n: rng.standard_normal(n)
nrm = lambda s: s / (np.abs(s).max() + 1e-9)
def whoosh(d, f0=350, f1=1600):  # air rushing past a moving object: band-passed noise sweep
    n = int(d * SR); t = np.arange(n) / SR; x = nz(n); out = np.zeros(n); seg = 2400
    for i in range(0, n, seg):
        f = f0 + (f1 - f0) * (i / n); y = bp(x[max(0, i - seg):i + seg], f * 0.6, min(f * 1.6, 20000)); out[i:i + seg] = y[-min(seg, n - i):] if i else y[:seg]
    return nrm(out * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2)
def rush(d):  # something rushing at the camera: rising wide-band air
    n = int(d * SR); t = np.arange(n) / SR; return nrm(whoosh(d, 200, 2400) * (t / d) ** 1.5 + 0.6 * lp(nz(n), 300) * (t / d) ** 2)
def chirp(f=1760, d=0.09, k=2):  # a phone's low-battery chirp: short pure beeps through a tiny speaker
    out = []
    for i in range(k):
        n = int(d * SR); t = np.arange(n) / SR; s = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t); out += [hp(s, 600) * np.minimum(1, t / .004) * np.minimum(1, (d - t) / .01), np.zeros(int(.06 * SR))]
    return nrm(np.concatenate(out))
def buzz(d=0.6):  # a phone vibrating on its motor: 160 Hz hum, rattly, in pulses
    n = int(d * SR); t = np.arange(n) / SR; s = np.sign(np.sin(2 * np.pi * 160 * t)) * 0.6 + bp(nz(n), 150, 900) * 0.4
    return nrm(bp(s, 100, 2500) * (np.sin(2 * np.pi * 2.5 * t) > -0.2) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .02))
def sting(notes=(110, 103.8), d=0.38):  # villain "dun-dun": two low brassy notes
    out = []
    for f in notes:
        n = int(d * SR); t = np.arange(n) / SR; s = sum((2 * ((f * k * t) % 1) - 1) / k for k in (1, 2, 3)); out.append(lp(s, 1200) * np.minimum(1, t / .02) * np.exp(-t / .35))
    return nrm(np.concatenate(out))
def stretch(d=1.0):  # a rubbery arm stretching: a creaky rising squeal, like a balloon being pulled
    n = int(d * SR); t = np.arange(n) / SR; f = 180 + 520 * (t / d) ** 1.4 + 12 * np.sin(2 * np.pi * 23 * t)
    s = 2 * ((np.cumsum(f) / SR) % 1) - 1; return nrm(bp(s, 300, 2500) * (0.6 + 0.4 * rng.random(n)) * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .05))
def scrape(d=1.2, f=220):  # heavy wooden bed legs dragged over a wooden floor: stick-slip judder on low friction noise
    n = int(d * SR); t = np.arange(n) / SR; judder = 0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 17 * t + 2 * np.sin(2 * np.pi * 3 * t)))
    s = bp(nz(n), 120, 900) * judder + 0.5 * bp(nz(n), 900, 2600) * judder ** 2 + 0.3 * np.sin(2 * np.pi * f * t) * judder
    return nrm(s * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .08))
def rip(d=0.32):  # duct tape torn off the roll: a dense ripping crackle, loud then thinning
    n = int(d * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for _ in range(int(900 * d)): i = int(rng.random() * n * 0.95); m = min(240, n - i); s[i:i + m] += nz(m) * np.exp(-np.arange(m) / 25)
    return nrm(bp(s, 900, 7000) * np.minimum(1, t / .01) * np.exp(-t / (d * 0.7)))
def crackle(d=0.8):  # electricity arcing: random sharp snaps over a 100 Hz mains buzz
    n = int(d * SR); t = np.arange(n) / SR; s = 0.35 * bp(np.sign(np.sin(2 * np.pi * 100 * t)) + 0.2 * nz(n), 90, 3000)
    for _ in range(int(40 * d)): i = int(rng.random() * n * 0.97); m = min(600, n - i); s[i:i + m] += nz(m) * np.exp(-np.arange(m) / 40) * rng.uniform(.6, 1.6)
    return nrm(hp(s, 80) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .05))
def arc(d=0.6):  # the big ZAP: a fat buzzing arc (stacked 100 Hz harmonics) that crackles and dies
    n = int(d * SR); t = np.arange(n) / SR; s = sum(np.sin(2 * np.pi * 100 * k * t + rng.random() * 6) / k for k in range(1, 30)) + 0.6 * nz(n)
    return nrm(bp(s, 80, 9000) * (0.7 + 0.3 * np.sign(np.sin(2 * np.pi * 37 * t))) * np.exp(-t / (d * 0.5)) + 0.5 * crackle(d))
def cough(d=0.35):  # a small sooty cough: a voiced burst then a breathy tail
    n = int(d * SR); t = np.arange(n) / SR; v = 2 * ((140 * t) % 1) - 1; s = bp(v, 300, 1200) * np.exp(-t / .06) + bp(nz(n), 600, 3000) * np.exp(-t / .12) * 0.8
    return nrm(s * np.minimum(1, t / .004))
def ptoo(d=0.25):  # spitting something out: a tight lip burst + a short airy spray
    n = int(d * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 300, 3000) * np.exp(-t / .02) * 2 + hp(nz(n), 3000) * np.exp(-t / .08) * 0.6)
def rumble(d=0.9):  # a wall straining: low groaning rumble with creaks
    n = int(d * SR); t = np.arange(n) / SR; return nrm(lp(nz(n), 160) * (0.6 + 0.4 * np.sin(2 * np.pi * 6 * t)) * (t / d) + 0.25 * bp(nz(n), 400, 1400) * (np.sin(2 * np.pi * 9 * t) > 0.6))
def ratchet(d=1.0, r0=12, r1=40):  # a wire / tape measure reeling out or in: a fast plastic ratchet that speeds up
    n = int(d * SR); s = np.zeros(n); tt = 0.0
    while tt < d:
        i = int(tt * SR); m = min(500, n - i); s[i:i + m] += bp(nz(m), 1500, 7000) * np.exp(-np.arange(m) / 30); tt += 1 / (r0 + (r1 - r0) * tt / d)
    return nrm(s + 0.4 * whoosh(d, 500, 1800))
def sigh(d=0.7):
    n = int(d * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 400, 1800) * np.minimum(1, t / .06) * np.exp(-t / .25))
def smooch(d=0.18):  # a kiss: a short wet suction pop
    n = int(d * SR); t = np.arange(n) / SR; f = 900 - 500 * t / d; return nrm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .03) + bp(nz(n), 1500, 5000) * np.exp(-t / .015))
def tik(f=2400):  # a tiny tick
    n = int(0.08 * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 1500, 8000) * np.exp(-t / .002) * 2 + np.sin(2 * np.pi * f * t) * np.exp(-t / .01))
def snore(d=1.2):  # a snore: low rattly inhale (40 Hz flutter of the soft palate) then a soft breathy exhale
    n = int(d * SR); t = np.arange(n) / SR; inh = t < d * 0.55; s = np.zeros(n)
    s[inh] = (bp(nz(inh.sum()), 80, 700) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 38 * t[inh])))) * np.sin(np.pi * t[inh] / (d * .55))
    ex = ~inh; s[ex] = bp(nz(ex.sum()), 300, 1500) * 0.4 * np.sin(np.pi * (t[ex] - d * .55) / (d * .45)); return nrm(s)
def riser(d, f0=300, f1=900):  # cartoon slide whistle
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * t / d + 8 * np.sin(2 * np.pi * 6 * t); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .05)

# ---- the spot list (times match story.js) ----
BEEP0, BEEP1, LOOKR, NARROW, LEAN, TEETER, FALL, THUD1, PHBONK = 0.35, 1.8, 2.9, 4.1, 5.1, 6.5, 7.1, 7.4, 7.8
BOXUP, TADA, RIPS, PLUG2, CHG2, SPARK0, ZAP, COUGH, LAUGH = 9.5, 10.1, (10.75, 11.2, 11.65), 12.5, 12.7, 13.0, 14.3, 15.0, 15.8
PUSH, SLAM1, FRJ, CHG3, EYES3, PUFF, SPIT, PLENS = (17.0, 18.3), 18.75, 18.85, 19.9, 21.25, 21.5, 21.75, 22.75
GRAB, FOOT, STRAIN, POP, UNSPOOL, TILT2, CHG4, SIGH, KISS = 23.4, 23.8, (24.4, 25.3), 25.3, (25.9, 27.5), 26.6, 27.8, 28.2, 29.8
TWITCH, WIDE, ZIP, SLAM2, SUCK, FRFALL, BONK, WINK = 30.8, 31.5, 32.1, 33.7, 33.75, 34.0, 34.25, 35.3
SNORE, FULL, HOP, PUSH2, FLOP, DRAIN, BEEP2, GIGGLE, BEEP3 = 36.8, 38.3, 39.0, (39.2, 39.95), 40.1, 40.8, 41.2, 42.2, 43.05
t = np.arange(N) / SR
# a quiet night room tone under everything (filtered air), so silences are never digital zero
room = lp(nz(N), 400) * 0.004; L += room; R += room

def lowbat(tt, lab): put(chirp(), tt, -5, label=lab); put(buzz(0.5), tt - 0.05, -10)
lowbat(BEEP0, 'low-battery chirp + buzz'); lowbat(BEEP1, 'low-battery chirp 2')
put(load('k-generic-light-000', semis=6), LOOKR, -6, label='pupils slide')
put(sting(), NARROW, 0, label='villain sting'); put(load('k-bell-heavy-000', semis=-12), NARROW, -8)
# gag 1: the stretch and the fall
put(load('kenney-rpg-cloth1'), LEAN, -4, label='leans out (sheets)'); put(stretch(1.1), LEAN + 0.1, -4, label='arm stretches'); put(load('kenney-rpg-creak1', semis=3), 5.6, -8, trim=.5, fade=.1)
put(load('kenney-rpg-creak2'), TEETER, -4, trim=.5, fade=.1, label='bed creaks, teeters')
put(load('joedeshon-slide-whistle-79671-joedeshon-slide-whistle-down-01'), FALL - .05, -2, trim=.35, fade=.08, label='falls (slide whistle)'); put(whoosh(.3, 400, 1400), FALL, -6)
for dt, i, db in ((0, 'k-soft-heavy-000', 4), (0, 'k-wood-heavy-000', 0), (.02, 'k-punch-heavy-000', -4)): put(load(i), THUD1 + dt, db, label='THUD face-first on the floor' if db == 4 else None)
put(load('owlish-home-202-phone-phone2'), PHBONK, 0, label='phone lands on his head'); put(load('k-plate-light-000', semis=4), PHBONK, -2); put(load('ez-boings-bing-02'), PHBONK + .02, -8)
# gag 2: box, tape, plug, spark, ZAP
put(load('kenney-rpg-cloth2'), BOXUP - .2, -6); put(load('k-wood-light-000', semis=-3), BOXUP, -2, label='cardboard box up')
put(load('kenney-jingles-jingles-hit02'), TADA, -2, label='ta-da'); put(load('k-metal-light-000', semis=5), TADA, -10)
for k, tt in enumerate(RIPS): put(rip(), tt - .3, 0, label='tape RIP %d' % (k + 1))
put(load('kenney-rpg-metal-click'), PLUG2, 0, label='plug in (click)'); put(load('kenney-interface-switch-002'), PLUG2 + .02, -6)
put(load('kenney-interface-confirmation-001'), CHG2, -2, label='charging chime')
put(crackle(1.3), SPARK0, -2, label='spark crackles along the cord'); put(load('kenney-digital-zap1', semis=-5), SPARK0 + .3, -10)
put(arc(.7), ZAP, 4, label='ZAP'); put(load('kenney-digital-zap2', semis=-3), ZAP, 0); put(load('k-punch-heavy-001'), ZAP, -4)
put(cough(), COUGH, 0, label='sooty cough'); put(cough(.3), COUGH + .3, -6)
put(load('venn-evil-laugh-eviljest', semis=7), LAUGH, -2, trim=1.0, fade=.2, label='socket giggles')
# gag 3: the bed to the wall, the spit
for k in range(5): put(load('kenney-impact-footstep-wood-00%d' % (k % 3)), PUSH[0] + k * .26, -6, label='strain steps' if k == 0 else None)
put(scrape(PUSH[1] - PUSH[0]), PUSH[0], 0, label='bed legs SCRAPE the floor')
for dt, i, db in ((0, 'k-wood-heavy-001', 4), (0, 'k-punch-heavy-000', 0), (.03, 'k-wood-heavy-002', -2)): put(load(i), SLAM1 + dt, db, label='bed SLAMS the wall' if db == 4 else None)
put(load('k-wood-light-001', semis=3), FRJ, -2, label='picture frame jumps'); put(load('k-wood-light-000', semis=5), FRJ + .12, -6)
put(load('kenney-rpg-metal-click'), 19.6, -6); put(load('kenney-interface-confirmation-001', semis=2), CHG3, -2, label='charging chime 2'); put(sigh(.6), CHG3 + .2, -8)
put(load('k-generic-light-001', semis=3), EYES3, -4, label='socket eyes slide')
put(riser(.25, 400, 700), PUFF, -10, label='cheeks puff'); put(ptoo(), SPIT, 2, label='PTOO (spit)'); put(load('rubberduck-water-40-bubble-01', semis=-4), SPIT, -2); put(load('artisticdude-swishes-swish-2'), SPIT + .05, -4)
put(rush(PLENS - 22.05), 22.05, -2, label='plug flies at the lens')
put(load('k-plate-medium-000'), PLENS, 2, label='plug SMACKS the lens'); put(load('k-soft-heavy-001'), PLENS, 0); put(load('k-glass-light-000'), PLENS + .01, -4)
# gag 4: the pull (mid-point)
put(load('kenney-rpg-cloth1'), GRAB - .1, -6); put(load('k-generic-light-000', semis=-4), GRAB, -2, label='grabs the plate')
put(load('k-soft-medium-000'), FOOT, 0, label='feet plant on the mattress'); put(load('kenney-rpg-creak2', semis=-2), FOOT + .05, -8, trim=.4, fade=.1)
put(rumble(STRAIN[1] - STRAIN[0]), STRAIN[0], 0, label='wall strains (rumble + creaks)'); put(load('kenney-rpg-creak1', semis=-4), STRAIN[0] + .3, -4)
for dt, i, db in ((0, 'k-punch-heavy-001', 4), (0, 'k-wood-heavy-000', 0), (.02, 'k-mining-000', -2), (.05, 'k-wood-light-001', -4)): put(load(i), POP + dt, db, label='POP: socket rips out' if db == 4 else None)
put(load('rubberduck-water-40-bubble-02', semis=-6), POP, -2)
for k in range(6): put(load('k-wood-light-00%d' % (k % 2), semis=8 + k), POP + .25 + k * .09, -4, trim=.15, fade=.05, label='plaster bits' if k == 0 else None)
put(ratchet(UNSPOOL[1] - UNSPOOL[0], 14, 26), UNSPOOL[0], 1); EVENTS.append((26.5, 'wire unspools from the wall (mid)'))
for k in range(5): put(load('kenney-impact-footstep-wood-00%d' % (k % 3)), UNSPOOL[0] + .15 + k * .33, -8)
put(load('k-wood-light-000', semis=-2), TILT2, -4, label='frame tilts')
put(load('kenney-interface-confirmation-003'), CHG4, -2, label='charging chime 3'); put(sigh(), SIGH, -2, label='happy sigh')
put(smooch(), KISS, 0, label='kiss')
# the twist
put(tik(1800), TWITCH, 4, label='wire twitches (tik)')
put(load('ez-boings-bing-02', semis=-3), WIDE, -6, label='eyes go wide')
put(ratchet(SLAM2 - ZIP, 30, 70), ZIP, 2, label='ZZZIP: the wall reels it in'); put(scrape(SLAM2 - ZIP - .05, 300), ZIP, -2); put(rush(SLAM2 - ZIP), ZIP, -6)
for dt, i, db in ((0, 'k-wood-heavy-002', 4), (0, 'k-punch-heavy-000', 2), (.03, 'k-wood-heavy-000', -2)): put(load(i), SLAM2 + dt, db, label='SLAM into the corner' if db == 4 else None)
put(load('kenney-rpg-metal-click', semis=-3), SUCK, 0, label='socket snaps back in'); put(load('kenney-interface-switch-002', semis=-2), SUCK + .02, -4)
put(whoosh(.25, 900, 300), FRFALL, -6, label='frame falls'); put(load('k-wood-medium-000'), BONK, 2, label='BONK frame on his head'); put(load('aeva-boing-boing', semis=-2), BONK + .02, -6)
put(load('kenney-jingles-jingles-hit05', semis=3), WINK, -4, label='socket winks'); put(load('kenney-interface-glass-001', semis=5), WINK + .03, -6)
# payoff + loop
put(snore(1.3), SNORE - .4, -2, label='snore'); put(snore(1.2), SNORE + 0.95, -4)
put(load('kenney-jingles-jingles-hit09'), FULL, 0, label='100%: DING'); put(load('kenney-interface-confirmation-003', semis=4), FULL + .02, -6)
put(load('ez-boings-bung-01', semis=3), HOP, -4, label='hops up'); put(load('kenney-rpg-metal-click', semis=2), HOP + .1, -4)
put(scrape(PUSH2[1] - PUSH2[0], 260), PUSH2[0], -2, label='pushes the bed back (scrape)')
put(load('k-soft-heavy-002'), FLOP, 0, label='flops into bed'); put(load('kenney-rpg-creak2', semis=4), FLOP + .05, -6, trim=.4, fade=.1)
put(load('joedeshon-slide-whistle-79671-joedeshon-slide-whistle-down-01', semis=-3), DRAIN, 0, trim=.45, fade=.1, label='battery DRAINS (slide whistle)')
lowbat(BEEP2, 'low-battery chirp 3')
put(load('venn-evil-laugh-eviljest', semis=9), GIGGLE, -8, trim=.6, fade=.15, label='socket giggles (off)')
lowbat(BEEP3, 'low-battery chirp (loop)')
put(load('owlish-home-202-phone-phone1'), 3.3, -10, label=None)

# ---- music: "Scheming Weasel (faster version)" (a sneaky plan tune) reacts to every punchline ----
m = load('bgm-scheming-weasel-faster')[:N]; m = np.pad(m, ((0, max(0, N - len(m))), (0, 0)))
env = np.full(N, 10 ** (-19 / 20))
def seg(a, b, db): env[(t >= a) & (t < b)] = 10 ** (db / 20)
seg(0, NARROW - .02, -15); seg(NARROW - .02, 4.9, -30)           # under the villain sting
seg(THUD1 - .02, 8.4, -80)            # the face-plant: silence, then the phone bonk alone
seg(ZAP - .02, 15.4, -80)             # ZAP: silence, a cough
seg(15.4, 16.8, -26)                  # under the giggle
seg(SLAM1 - .02, 19.3, -80)
seg(SPIT - .02, 23.3, -80)            # spit + the plug at the lens
seg(STRAIN[0], POP, -27); seg(POP - .02, 25.9, -80)
seg(25.9, 27.5, -18)
seg(27.5, TWITCH, -21)                # the false victory, sweet
seg(TWITCH - .3, 36.0, -80)           # the twist: total silence before the zip, the slam and the bonk
seg(36.0, 38.25, -24); seg(38.25, 39.0, -80); seg(39.0, DRAIN, -19)
seg(DRAIN - .02, 42.7, -80)           # the drain, the deadpan beat
seg(42.7, DUR, -19)
env = lp(env, 12); mix = np.stack([L, R], 1) + m * env[:, None]
fo = int(.02 * SR); mix[:fo] *= np.linspace(0, 1, fo)[:, None]; mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.tanh(mix / max(1e-9, np.abs(mix).max()) * 1.6); mix *= .9 / np.abs(mix).max()
sf.write('sound.wav', mix.astype(np.float32), SR)
rms = lambda tt: 20 * np.log10(np.sqrt(np.mean(mix[int(tt * SR): int((tt + .25) * SR)] ** 2)) + 1e-9)
lv = [(tt, lb, rms(tt)) for tt, lb in EVENTS]; top = max(v for *_, v in lv)
json.dump([(a, b, v - top) for a, b, v in lv], open('levels.json', 'w'))
for tt, lb, v in sorted(lv): print(f'{tt:6.2f} {lb:36s} {v:6.1f} dB  ({v - top:+.1f})' + ('  <-- QUIET' if v - top < -10 else ''))
