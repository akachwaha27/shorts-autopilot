# Sound for "me vs my printer" (44 s, wordless). Run in $W: python3 sound.py  -> sound.wav, levels.json
# Recordings from the stickman-video-director library (exported to lib/); synth only where no recording exists,
# each modelled on the real source (stepper-motor printer feed, rollers, casters, ink splat, piezo beeps...).
import numpy as np, soundfile as sf, subprocess, json, os
from scipy.signal import butter, sosfilt, resample_poly
SR = 48000; DUR = 44.0; N = int(SR * DUR); L = np.zeros(N); R = np.zeros(N)
_d = json.load(open('lib/audio-selection.json')); SEL = {x['id']: 'lib/' + x['path'] for x in _d['assets']}
def k(i): return {'click1': 'kenney-interface-click-001', 'click2': 'kenney-interface-click-002', 'click4': 'kenney-interface-click-004', 'click5': 'kenney-interface-click-005'}.get(i, i)
EXTRA = {'RIP: it lets go': 7, 'book bonk 1': 2, 'book bonk 2': 4, 'book bonk 3': 9, 'printer snickers': 16, 'frantic clicking x99': 5, 'drawer shoots out (clack)': 5, 'drawer at the lens (rush)': 5, 'shakes the cartridge (slosh + knock)': 4, 'shoves his arm in (cloth)': 4, 'pages at the lens (rush)': 5}
EVENTS = []; BOOST = json.load(open('boost.json')) if os.path.exists('boost.json') else {}; _cache = {}
def load(i, semis=0, off=0.0, dur=None):
    key = (i, semis, off, dur)
    if key in _cache: return _cache[key]
    raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-ss', str(off)] + (['-t', str(dur)] if dur else []) + ['-i', SEL[k(i)], '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    if semis: q = 2 ** (semis / 12); a = resample_poly(a, 1000, int(round(1000 * q)), axis=0)
    a = a / (np.abs(a).max() + 1e-9); a = a[max(0, int(np.argmax(np.abs(a).max(1) > 0.02)) - 48):]
    _cache[key] = a; return a
def put(a, t, db=0.0, pan=0.0, trim=None, fade=0.02, label=None, bkey=None):
    a = a.copy()
    if trim: a = a[: int(trim * SR)]; f = min(int(fade * SR), len(a)); a[-f:] *= (np.linspace(1, 0, f)[:, None] if a.ndim == 2 else np.linspace(1, 0, f))
    if a.ndim == 1: a = np.stack([a, a], 1)
    db += BOOST.get(bkey or label, 0) + EXTRA.get(bkey or label, 0); g = 10 ** (db / 20); i0 = int(t * SR); n = min(len(a), N - i0)
    if n <= 0: return
    L[i0:i0 + n] += a[:n, 0] * g * (1 - max(0, pan)); R[i0:i0 + n] += a[:n, 1] * g * (1 + min(0, pan))
    if label: EVENTS.append((t, label))
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x, axis=0)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x, axis=0)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x, axis=0)
rng = np.random.default_rng(28); nz = lambda n: rng.standard_normal(n); nrm = lambda s: s / (np.abs(s).max() + 1e-9)
def env(n, a=.005, r=.03): t = np.arange(n) / SR; d = n / SR; return np.minimum(1, t / a) * np.minimum(1, np.maximum(0, d - t) / r)
def whoosh(d, f0=350, f1=1600):  # air rushing past a moving object: band-passed noise sweep
    n = int(d * SR); t = np.arange(n) / SR; x = nz(n); out = np.zeros(n); seg = 2400
    for i in range(0, n, seg):
        f = f0 + (f1 - f0) * (i / n); y = bp(x[max(0, i - seg):i + seg], f * 0.6, min(f * 1.6, 20000)); out[i:i + seg] = y[-min(seg, n - i):] if i else y[:seg]
    return nrm(out * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2)
def rush(d):  # something rushing at the camera
    n = int(d * SR); t = np.arange(n) / SR; return nrm(whoosh(d, 200, 2400) * (t / d) ** 1.5 + 0.6 * lp(nz(n), 300) * (t / d) ** 2)
def tik(f=2400):
    n = int(0.08 * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 1500, 8000) * np.exp(-t / .002) * 2 + np.sin(2 * np.pi * f * t) * np.exp(-t / .01))
def sting(notes=(110, 103.8), d=0.38):  # villain 'dun-dun': two low brassy notes
    out = []
    for f in notes:
        n = int(d * SR); t = np.arange(n) / SR; s = sum((2 * ((f * q * t) % 1) - 1) / q for q in (1, 2, 3)); out.append(lp(s, 1200) * np.minimum(1, t / .02) * np.exp(-t / .35))
    return nrm(np.concatenate(out))
def beep(f=2700, d=0.12):  # the printer's piezo buzzer through a tiny plastic grille
    n = int(d * SR); t = np.arange(n) / SR; s = np.sign(np.sin(2 * np.pi * f * t)) * 0.5 + np.sin(2 * np.pi * f * t) * 0.5
    return nrm(bp(s, 1200, 9000) * env(n, .003, .006))
def beeps(fs, d=0.08, gap=0.05): return nrm(np.concatenate([np.concatenate([beep(f, d), np.zeros(int(gap * SR))]) for f in fs]))
def whirr(d=1.0, rate=1.0):  # an inkjet feeding paper: stepper-motor buzz in steps, carriage swish back and forth, paper hiss
    n = int(d * SR); t = np.arange(n) / SR; step = np.sign(np.sin(2 * np.pi * 420 * rate * t)) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 38 * rate * t)))
    carriage = bp(nz(n), 700, 2500) * (0.5 + 0.5 * np.sin(2 * np.pi * 2.2 * rate * t)) * 0.6
    return nrm(bp(step, 200, 6000) * 0.7 + carriage + 0.35 * bp(nz(n), 3000, 9000)) * env(n, .02, .05)
def slurp(d=0.3, f0=1100, f1=180):  # a sheet yanked back into rollers: falling suction squeal + paper hiss
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * (t / d) ** 0.6; s = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 31 * t))) + 0.7 * bp(nz(n), 2000, 8000)
    return nrm(s * np.sin(np.pi * t / d) ** .5)
def casters(d=0.6, speed=1.0):  # office-chair casters rolling on wood: low rumble with a rhythmic plastic tick
    n = int(d * SR); t = np.arange(n) / SR; tick = (np.sin(2 * np.pi * (9 + 14 * speed) * t) > 0.92) * bp(nz(n), 1500, 6000) * 0.6
    return nrm(lp(nz(n), 220 + 200 * speed) + tick + 0.2 * bp(nz(n), 300, 900)) * env(n, .03, .08)
def stretch(d=1.0, f0=180, f1=700):  # paper or a balloon straining: a creaky rising squeal
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * (t / d) ** 1.4 + 12 * np.sin(2 * np.pi * 23 * t)
    s = 2 * ((np.cumsum(f) / SR) % 1) - 1; return nrm(bp(s, 300, 2500) * (0.6 + 0.4 * rng.random(n)) * env(n, .05, .05))
def snap(d=0.18):  # a taut sheet ripping free: dense high crackle
    n = int(d * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for _ in range(int(900 * d)): i = int(rng.random() * n * 0.9); m = min(200, n - i); s[i:i + m] += nz(m) * np.exp(-np.arange(m) / 20)
    return nrm(bp(s, 1200, 9000) * np.exp(-t / (d * 0.5)))
def grunt(d=0.9):  # a strained 'nnngh'
    n = int(d * SR); t = np.arange(n) / SR; f = 115 + 40 * t / d + 4 * np.sin(2 * np.pi * 9 * t); v = 2 * ((np.cumsum(f) / SR) % 1) - 1
    return nrm(bp(v, 200, 1400) * (0.4 + 0.6 * t / d) * env(n, .03, .06) + 0.15 * bp(nz(n), 500, 2500))
def oof(d=0.3):  # air knocked out: a short voiced 'oof', falling
    n = int(d * SR); t = np.arange(n) / SR; f = 210 - 90 * t / d; v = 2 * ((np.cumsum(f) / SR) % 1) - 1
    return nrm(bp(v, 150, 1500) * np.exp(-t / .1) * np.minimum(1, t / .005) + 0.5 * bp(nz(n), 400, 2500) * np.exp(-t / .06))
def crack():  # knuckles: two dry snaps
    out = np.zeros(int(.12 * SR))
    for o in (0, .035):
        i = int(o * SR); m = 900; q = np.arange(m) / SR; out[i:i + m] += bp(nz(m), 900, 6000) * np.exp(-q / .0015) * 2 + np.sin(2 * np.pi * 900 * q) * np.exp(-q / .004)
    return nrm(out)
def riser(d, f0=300, f1=900):  # slide whistle up
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * t / d + 8 * np.sin(2 * np.pi * 6 * t); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .05, .05)
def raspberry(d=0.6, f=95):  # a lip-buzz 'pfffrrt'
    n = int(d * SR); t = np.arange(n) / SR; ph = np.cumsum(f * (1 + 0.25 * (t / d))) / SR
    s = (2 * (ph % 1) - 1) ** 3 + 0.5 * bp(nz(n), 600, 4000) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * ph)))
    return nrm(bp(s, 70, 5000) * env(n, .01, .06))
def rattle(d=0.6, rate=14):  # an ink cartridge shaken: liquid slosh + plastic knock at each change of direction
    n = int(d * SR); t = np.arange(n) / SR; s = 0.4 * lp(nz(n), 900) * (0.5 + 0.5 * np.abs(np.sin(np.pi * rate * t)))
    for j in range(int(d * rate)): i = int(j / rate * SR); m = min(1200, n - i); q = np.arange(m) / SR; s[i:i + m] += (bp(nz(m), 1500, 7000) * np.exp(-q / .004) + np.sin(2 * np.pi * 1300 * q) * np.exp(-q / .008)) * 0.9
    return nrm(s * env(n, .01, .05))
def splat(d=0.45):  # thick ink hitting a face: a wet low slap + spattering droplets
    n = int(d * SR); t = np.arange(n) / SR; s = lp(nz(n), 700) * np.exp(-t / .05) * 2 + np.sin(2 * np.pi * 90 * t) * np.exp(-t / .06)
    for _ in range(40): i = int(rng.random() * n * 0.9); m = min(500, n - i); s[i:i + m] += bp(nz(m), 800, 5000) * np.exp(-np.arange(m) / 60) * rng.uniform(.2, .7)
    return nrm(s)
def rollers(d=1.0, f0=60, f1=140):  # rubber feed rollers spinning up and grinding
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * np.minimum(1, t / (d * 0.6)); ph = np.cumsum(f) / SR
    s = (np.abs(np.sin(np.pi * ph)) ** 6) * lp(nz(n), 1200) * 3 + 0.5 * np.sin(2 * np.pi * 4 * ph) + 0.3 * bp(nz(n), 600, 3000)
    return nrm(s * env(n, .03, .08))
def popk(d=0.12):  # something popping through a tight gap
    n = int(d * SR); t = np.arange(n) / SR; return nrm(np.sin(2 * np.pi * 300 * t) * np.exp(-t / .01) * 2 + bp(nz(n), 1000, 8000) * np.exp(-t / .02))
def gasp(d=0.3):
    n = int(d * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 700, 3500) * (t / d) ** 0.6 * np.minimum(1, (d - t) / .03))
def powerdown(d=0.6, f0=1600, f1=60):  # electronics switching off: a whine sagging down
    n = int(d * SR); t = np.arange(n) / SR; f = f1 + (f0 - f1) * np.exp(-t / (d * 0.3)); s = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.4 * np.sin(2 * np.pi * np.cumsum(f * 0.25) / SR)
    return nrm(s * np.minimum(1, t / .005) * np.exp(-t / (d * 0.5)))
def chime(notes=(523.25, 659.3, 783.99), d=0.22):  # a printer's start-up chime: soft rising tones
    out = []
    for f in notes:
        n = int(d * SR); q = np.arange(n) / SR; out.append((np.sin(2 * np.pi * f * q) + 0.3 * np.sin(2 * np.pi * 4 * f * q) * np.exp(-q / .03)) * np.minimum(1, q / .004) * np.exp(-q / .2))
    return nrm(np.concatenate(out))
def ding(f=1320, d=0.7):
    n = int(d * SR); q = np.arange(n) / SR; return nrm((np.sin(2 * np.pi * f * q) + 0.3 * np.sin(2 * np.pi * 2.76 * f * q) * np.exp(-q / .05)) * np.minimum(1, q / .003) * np.exp(-q / .25))
def smooch(d=0.18):
    n = int(d * SR); t = np.arange(n) / SR; f = 900 - 500 * t / d; return nrm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .03) + bp(nz(n), 1500, 5000) * np.exp(-t / .015))
def flap(d=0.09):  # one sheet shooting out of a printer: a crisp paper flick
    n = int(d * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 1500, 9000) * np.exp(-t / .02) + 0.4 * bp(nz(n), 400, 1500) * np.exp(-t / .01))
def rustle(d=0.6):  # a heap of paper settling
    n = int(d * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 1800, 8000) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 7 * t))) * np.sin(np.pi * t / d))

T = dict(click=0.55, whirr=1.55, scoot=(2.65, 3.25), reach=3.3, suck=3.85, jam=4.05, twitch=5.05, clicks=(5.62, 6.3), stand=6.8, tug=(7.0, 9.6), release=9.6, land=10.15, crash=10.9, books=(11.08, 11.24, 11.42), giggle=11.7,
         windup=(12.75, 13.5), slam=13.85, drawer=14.55, oof=15.45, sitdown=15.7, tongue=15.95, ink=16.95, huh=18.0, det=18.45, lid=18.95, pull=19.3, shake=(19.5, 20.15), bulge=(20.35, 20.95), splat=21.05, blinks=(21.7, 22.0),
         laugh=22.5, shove=23.85, sly=25.0, roll=25.2, suck2=(25.7, 26.65), printZ=(27.1, 27.8), flutter=(27.8, 28.4), zblink=28.75, zshock=29.05, stand3d=29.75, boing=29.9, land3=30.25, yank=31.15, plugin=31.9, boot=32.1,
         page=(32.7, 33.3), ding=33.3, hug=34.55, evil=35.9, aval=(36.7, 38.6), last=(40.15, 40.9), lowink=40.95, blink2=41.5, wipe=(41.85, 42.3))
t = np.arange(N) / SR
room = lp(nz(N), 260) * 0.004 + bp(nz(N), 1500, 5000) * 0.0006; L += room; R += room   # a quiet room, never digital zero
# ---- act 1: print, jam, x99 ----
put(load('click1'), T['click'], 0, label='trackpad click: PRINT'); put(load('owlish-home-202-plastic-plastic-01', semis=6), T['click'] + .01, -10)
put(whirr(1.05), T['whirr'], -2, label='printer feeds a page (whirr)')
put(casters(.6, .6), T['scoot'][0], -2, label='chair scoots over (casters)'); put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=4), T['scoot'][1] - .05, -12)
put(load('owlish-home-202-cloth-cloth-02'), T['reach'], -8, label='reaches (cloth)')
put(slurp(.3), T['suck'], 0, label='SLURP: page sucked back in'); put(load('owlish-home-202-plastic-plastic-03'), T['suck'] + .1, -4)
put(beeps([1800, 1800, 1800], .09, .06), T['jam'], -2, label='JAM error beeps'); put(sting((110, 103.8), .3), T['jam'] + .35, -4, label='villain sting')
put(tik(1600), T['twitch'], 0, label='eye twitch'); put(tik(1600), T['twitch'] + .16, -4)
cl = T['clicks'][0]; j = 0
while cl < T['clicks'][1]:
    put(load('click2' if j % 2 else 'click1', semis=rng.uniform(-1, 2)), cl, -2 if j == 0 else -4, label='frantic clicking x99' if j == 0 else None, bkey='frantic clicking x99'); j += 1; cl += max(0.035, 0.11 - j * 0.004)
# ---- gag 1: tug-of-war, the chair ride, the books ----
put(load('owlish-home-202-cloth-cloth-02'), T['stand'], -6, label='stands up (cloth)'); put(casters(.35, .5), T['stand'] + .05, -6)
for q in range(4): put(stretch(.5, 200 + q * 60, 500 + q * 90), T['tug'][0] + .1 + q * .62, -4, label='paper stretched taut (creak)' if q == 0 else None, bkey='paper stretched taut (creak)')
put(grunt(1.4), 7.4, -6, label='he strains (nnngh)'); put(rollers(2.4, 50, 70), 7.1, -10, label='printer motor pulls back')
put(snap(.25), T['release'], 2, label='RIP: it lets go'); put(load('kenney-rpg-book-flip2'), T['release'], 0, bkey='RIP: it lets go'); put(whoosh(.6, 300, 1800), T['release'] + .02, 2)
put(load('kenney-impact-impact-soft-heavy-001'), T['land'], 0, label='lands in the chair'); put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=-3), T['land'] + .03, -8)
put(casters(.8, 1.6), T['land'] + .02, 0, label='chair rockets across the room (casters)')
for dt, i, db in ((0, 'kenney-impact-impact-wood-heavy-001', 4), (.02, 'kenney-impact-impact-plank-medium-001', 0), (.04, 'kenney-impact-impact-punch-medium-002', -2)): put(load(i), T['crash'] + dt, db, label='CRASH: into the bookshelf' if db == 4 else None)
for n_, tb in enumerate(T['books']): put(load('kenney-rpg-book-close' if n_ < 2 else 'kenney-rpg-book-place1'), tb, 0, label='book bonk %d' % (n_ + 1)); put(load('kenney-impact-impact-soft-medium-002', semis=3), tb, -6)
put(load('supergeek-laughter-ogalaughter-2', semis=7), T['giggle'], -4, trim=.9, fade=.2, label='printer giggles'); put(flap(), T['giggle'] + .1, -8)
# ---- gag 2: the slam, the drawer ----
put(crack(), T['windup'][0], -4, label='knuckle crack'); put(riser(.7, 250, 800), T['windup'][0] + .1, -10, label='wind-up (slide whistle)')
for dt, i, db in ((0, 'kenney-impact-impact-punch-heavy-001', 4), (.01, 'owlish-home-202-plastic-plastic-05', 0), (.02, 'kenney-impact-impact-plate-heavy-000', -2)): put(load(i), T['slam'] + dt, db, label='SLAM: fists on the printer' if db == 4 else None)
put(load('kenney-rpg-book-flip1'), T['slam'] + .06, -6)
put(load('owlish-home-202-plastic-plastic-07'), T['drawer'], 0, label='drawer shoots out (clack)'); put(rush(.65), T['drawer'] + .02, -2, label='drawer at the lens (rush)')
put(load('kenney-impact-impact-soft-heavy-001'), T['oof'], 2, label='drawer in the tummy'); put(oof(.3), T['oof'] + .02, 0, label='oof')
put(load('kenney-impact-impact-soft-medium-002', semis=-3), T['sitdown'], -2, label='sits down on the floor')
put(raspberry(.6), T['tongue'], 0, label='printer blows a raspberry')
# ---- gag 3: low ink, the cartridge ----
put(beeps([2400, 2400], .08, .07), T['ink'], -2, label='LOW INK beeps'); put(beeps([2400, 2400], .08, .07), T['ink'] + .55, -6)
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=6), T['huh'], -6, label='huh? (squeak)'); put(sting((123, 116), .22), T['det'], -6, label='determined (mini sting)')
put(load('owlish-home-202-plastic-plastic-07', semis=-3), T['lid'], -2, label='lid flips up (plastic)')
put(load('click5'), T['pull'], 0, label='cartridge unclipped (click)'); put(load('owlish-home-202-plastic-plastic-01'), T['pull'] + .03, -6)
put(rattle(.65), T['shake'][0], 0, label='shakes the cartridge (slosh + knock)')
put(stretch(.6, 300, 1300), T['bulge'][0], -2, label='ink bulges (straining squeal)')
put(splat(.45), T['splat'], 4, label='SPLAT: ink in the face'); put(load('rubberduck-water-40-bubble-02'), T['splat'] + .02, -4); put(load('kenney-impact-impact-soft-medium-002'), T['splat'], -4)
for b in T['blinks']: put(tik(3000), b, -4, label='blink' if b == T['blinks'][0] else None, bkey='blink')
put(whirr(.55, 1.2), 22.55, -2, label='prints a LOL page (whirr)'); put(load('supergeek-laughter-ogalaughter-2', semis=9), 23.1, -4, trim=.5, fade=.15, label='printer snickers')
# ---- mid-point: it prints HIM ----
put(load('owlish-home-202-cloth-cloth-02'), T['shove'] - .1, -4, label='shoves his arm in (cloth)'); put(load('owlish-home-202-plastic-plastic-03', semis=-2), T['shove'] + .1, -8)
put(sting((98, 92.5), .3), T['sly'], -4, label='sly look (sting)'); put(rollers(.5, 40, 130), T['roll'], 0, label='rollers spin up')
put(slurp(.95, 1400, 120), T['suck2'][0], 0, label='SUCKED IN (slurp)'); put(rollers(1.0, 130, 160), T['suck2'][0], -2); put(casters(.9, 1.2), T['suck2'][0], -12)
put(popk(), T['suck2'][1], 2, label='pop: gone')
put(whirr(.75, 1.3), T['printZ'][0], 0, label='prints a paper Zed (whirr)')
for q, dt in enumerate((0, .2, .42)): put(load('kenney-rpg-book-flip%d' % (q + 1)), T['flutter'][0] + dt, -4, label='paper flutters down' if q == 0 else None, bkey='paper flutters down')
put(tik(2600), T['zblink'], -6, label='paper Zed blinks'); put(gasp(.3), T['zshock'] - .1, -2, label='gasp'); put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=8), T['zshock'], -6)
put(rustle(.3), T['stand3d'], -4, label='the sheet stands up (rustle)'); put(load('aeva-boing-boing'), T['boing'], 2, label='BOING: 3D again'); put(riser(.25, 400, 1400), T['boing'] - .02, -8)
put(load('kenney-impact-footstep-wood-001'), T['land3'], 0, label='lands (wood)'); put(load('kenney-impact-impact-soft-medium-002'), T['land3'], -6)
# ---- act 3: off and on again, the false victory, x99 ----
put(popk(.1), T['yank'], 0, label='plug yanked (pop)'); put(powerdown(.6), T['yank'] + .02, -2, label='printer powers down')
put(load('click4'), T['plugin'], 0, label='plugged back in (click)'); put(chime(), T['boot'], 0, label='start-up chime')
put(whirr(.6, .8), T['page'][0], -2, label='one perfect page (soft whirr)'); put(ding(), T['ding'], 0, label='DING')
put(load('kenney-interface-glass-004', semis=3), 33.7, -4, label='joy (sparkle)'); put(smooch(), T['hug'], -2, label='kisses the page'); put(load('kenney-rpg-book-place2', semis=4), T['hug'] + .05, -10)
put(beep(2000, .1), 35.6, -4, label='queue beep: 1/99'); put(sting((92.5, 87.3), .45), T['evil'], 0, label='DUN-DUN')
aj = T['aval'][0]; j = 0
while aj < T['aval'][1]:
    put(flap(), aj, -2 if j == 0 else -6, pan=float(rng.uniform(-.4, .4)), label='98 pages machine-gun out' if j == 0 else None, bkey='98 pages machine-gun out'); aj += 0.027; j += 1
put(whirr(2.0, 2.2), T['aval'][0], -2, label='printer at full speed'); put(load('venn-evil-laugh-eviljest', semis=4), 37.0, -6, trim=1.5, fade=.3, label='printer cackles')
put(rustle(1.9), T['aval'][0] + .2, -6, label='paper pile rising (rustle)')
put(rush(1.0), 38.6, 0, label='pages at the lens (rush)')
put(load('kenney-rpg-book-flip2'), T['last'][0], -10, label='last page drifts down'); put(load('kenney-rpg-book-place1', semis=5), T['last'][1], -4, label='lands on his head (pap)')
put(beeps([2400, 2400], .08, .07), T['lowink'], -2, label='LOW INK again')
put(tik(2600), T['blink2'], -4, label='deadpan blink'); put(load('kenney-rpg-book-flip3', semis=2), T['wipe'][0], -4, label='wipes the ink off (paper)')
put(load('kenney-interface-glass-004', semis=5), T['wipe'][1] + .05, -6, label='smirk (sparkle)')
for q, tt in enumerate((42.9, 43.1, 43.3, 43.5)): put(load('owlish-home-202-plastic-plastic-01', semis=8), tt, -14, label='typing again' if q == 0 else None, bkey='typing again')
# ---- music: 'Sneaky Snitch' bed that reacts; 'Carefree' for the false victory ----
m = load('bgm-sneaky-snitch')[:N]; m = np.pad(m, ((0, max(0, N - len(m))), (0, 0)))
e = load('bgm-carefree')[:N]; e = np.pad(e, ((0, max(0, N - len(e))), (0, 0))); e = np.roll(e, int(33.6 * SR), axis=0)
env1 = np.full(N, 10 ** (-19 / 20)); env2 = np.zeros(N)
def seg(a, b, db, ev=None): (ev if ev is not None else env1)[(t >= a) & (t < b)] = 10 ** (db / 20)
seg(T['suck'] - .02, 4.6, -80)                        # page sucked: beat of silence
seg(5.6, 6.7, -16)                                    # frantic clicking: music up
seg(T['release'] - .02, 9.9, -26); seg(T['crash'] - .02, 11.6, -80)   # crash + books: silence
seg(13.6, 14.4, -26); seg(T['oof'] - .02, 16.4, -80)  # slam, oof, raspberry: silence
seg(T['bulge'][0], 22.4, -80)                         # bulge... SPLAT... blink blink: silence
seg(25.0, 25.7, -24); seg(25.7, 26.7, -15); seg(T['suck2'][1] - .02, 27.1, -80)  # sucked in: music up, then silence
seg(28.6, 29.9, -80)                                  # paper Zed realises: silence until the boing
seg(T['yank'], T['boot'], -80)                        # power off: silence
seg(33.6, 35.4, -80); seg(33.6, 35.45, -11, env2)    # the false-victory swell
seg(35.4, 36.7, -80)                                  # 1/99... DUN-DUN
seg(36.7, 39.6, -14)                                  # the avalanche: music UP
seg(39.6, 42.6, -80)                                  # silence; one last page; low ink
env1 = lp(env1, 12); env2 = lp(env2, 12); mix = np.stack([L, R], 1) + m * env1[:, None] + e * env2[:, None]
fo = int(.02 * SR); mix[:fo] *= np.linspace(0, 1, fo)[:, None]; mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.tanh(mix / max(1e-9, np.percentile(np.abs(mix), 99.7)) * 0.75); mix *= .9 / np.abs(mix).max()
sf.write('sound.wav', mix.astype(np.float32), SR)
rms = lambda tt: 20 * np.log10(np.sqrt(np.mean(mix[int(tt * SR): int((tt + .25) * SR)] ** 2)) + 1e-9)
BIG = ('CRASH: into the bookshelf', 'SLAM: fists on the printer', 'SPLAT: ink in the face')
lv = [(tt, lb, rms(tt)) for tt, lb in EVENTS]; top = max(vv for _, lb, vv in lv if lb in BIG)
json.dump([(a, b, vv - top) for a, b, vv in lv], open('levels.json', 'w'))
for tt, lb, vv in sorted(lv): print(f'{tt:6.2f} {lb:44s} {vv:6.1f} dB  ({vv - top:+.1f})' + ('  <-- QUIET' if vv - top < -10 else ''))
