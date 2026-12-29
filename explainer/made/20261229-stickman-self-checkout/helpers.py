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

