# Sound for "me vs plastic packaging" (43 s, wordless). Run in $W: python3 sound.py  -> sound.wav, levels.json
# Events are spotted in story seconds (= output seconds; no time warp). Recordings from the stickman-video-director
# library (exported to lib/): Owlish plastic foley for every touch of the blister pack, Kenney wood/punch/door impacts,
# boings and squeaks. Synth only where no recording exists, each modelled on the real source (plastic straining,
# a bowling ball rolling, ten pins scattering off-screen, a drawer sliding, a perforated strip unzipping).
import numpy as np, soundfile as sf, subprocess, json, os
from scipy.signal import butter, sosfilt, resample_poly
def out(x): return x
SR = 48000; DUR = 43.0; N = int(SR * DUR); L = np.zeros(N); R = np.zeros(N)
_d = json.load(open('lib/audio-selection.json')); SEL = {x['id']: 'lib/' + x['path'] for x in _d['assets']}
EVENTS = []; BOOST = json.load(open('boost.json')) if os.path.exists('boost.json') else {}; _cache = {}
def load(i, semis=0, off=0.0, dur=None):
    key = (i, semis, off, dur)
    if key in _cache: return _cache[key]
    raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-ss', str(off)] + (['-t', str(dur)] if dur else []) + ['-i', SEL[i], '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    if semis: q = 2 ** (semis / 12); a = resample_poly(a, 1000, int(round(1000 * q)), axis=0)
    a = a / (np.abs(a).max() + 1e-9); a = a[max(0, int(np.argmax(np.abs(a).max(1) > 0.02)) - 48):]
    _cache[key] = a; return a
def put(a, ts, db=0.0, pan=0.0, trim=None, fade=0.02, label=None, bkey=None):
    t = out(ts); a = a.copy()
    if trim: a = a[: int(trim * SR)]; f = min(int(fade * SR), len(a)); a[-f:] *= (np.linspace(1, 0, f)[:, None] if a.ndim == 2 else np.linspace(1, 0, f))
    if a.ndim == 1: a = np.stack([a, a], 1)
    db += BOOST.get(bkey or label, 0); g = 10 ** (db / 20); i0 = int(t * SR); n = min(len(a), N - i0)
    if n <= 0 or i0 < 0: return
    L[i0:i0 + n] += a[:n, 0] * g * (1 - max(0, pan)); R[i0:i0 + n] += a[:n, 1] * g * (1 + min(0, pan))
    if label: EVENTS.append((t, label))
rng = np.random.default_rng(31); nz = lambda n: rng.standard_normal(n); nrm = lambda s: s / (np.abs(s).max() + 1e-9)
exec(open('helpers.py').read())
PL = lambda k, **kw: load('owlish-home-202-plastic-plastic-%02d' % k, **kw)
# ---- new synths, each modelled on the real source ----
def strain(d=2.5):  # stiff PET plastic under tension: creaking crackles getting denser + a rising squeal
    n = int(d * SR); t = np.arange(n) / SR; s = 0.5 * stretch(d, 160, 520)
    for _ in range(int(60 * d)):
        u = rng.random() ** 0.6; i = int(u * n * 0.97); m = min(900, n - i); s[i:i + m] += bp(nz(m), 1500, 7000) * np.exp(-np.arange(m) / 60) * (0.3 + 0.7 * u)
    return nrm(s * env(n, .05, .05))
def jawbuzz(d=0.9):  # a head vibrating like a struck ruler: a wobbling 'boiiing' tone, fast amplitude flutter
    n = int(d * SR); t = np.arange(n) / SR; f = 180 + 30 * np.exp(-t / .3)
    return nrm(np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.55 + 0.45 * np.sin(2 * np.pi * 26 * t)) * np.exp(-t / (d * 0.6)) * np.minimum(1, t / .01))
def ballroll(d=1.6):  # a bowling ball rolling away on wood: low rumble with a slow rotation thump, fading
    n = int(d * SR); t = np.arange(n) / SR; s = lp(nz(n), 160) * 3 * (0.7 + 0.3 * np.sin(2 * np.pi * 4 * t)) + 0.2 * bp(nz(n), 300, 900)
    return nrm(s * np.minimum(1, t / .05) * (1 - t / d) ** 1.5)
def pins(d=1.1):  # ten wooden pins scattering: a crack, then many hollow wooden knocks and rolls
    n = int(d * SR); s = np.zeros(n); t = np.arange(n) / SR
    for j in range(28):
        i = int((rng.random() ** 1.8) * n * 0.85); m = min(5000, n - i); q = np.arange(m) / SR; f = rng.uniform(500, 1300)
        s[i:i + m] += (np.sin(2 * np.pi * f * q) * np.exp(-q / .03) + 0.8 * bp(nz(m), 800, 5000) * np.exp(-q / .006)) * rng.uniform(.3, 1) * (1.6 if j < 3 else 1)
    s += lp(nz(n), 250) * np.exp(-t / .15) * 2
    return nrm(s)
def drawer(d=0.4):  # a wooden drawer sliding on runners: rumbling scrape, then a knock as it stops
    n = int(d * SR); t = np.arange(n) / SR; s = bp(nz(n), 200, 1400) * (0.6 + 0.4 * np.sin(2 * np.pi * 37 * t)) * np.minimum(1, t / .03)
    m = int(.08 * SR); s[-m:] += lp(nz(m), 600) * np.exp(-np.arange(m) / SR / .02) * 2
    return nrm(s)
def choir(d=1.8, root=261.6):  # a heavenly 'aaah': a soft vowel chord with slow vibrato
    n = int(d * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for k, f in enumerate((root, root * 1.25, root * 1.5, root * 2)):
        v = 2 * ((np.cumsum(f * (1 + 0.006 * np.sin(2 * np.pi * (5 + k * 0.3) * t))) / SR) % 1) - 1; s += bp(v, 400, 1400) + 0.3 * bp(v, 2400, 3200)
    return nrm(s * np.minimum(1, t / .25) * np.minimum(1, (d - t) / .4))
def unzip(d=0.6):  # a perforated plastic strip tearing along its line: a fast run of tiny ticks, rising
    n = int(d * SR); s = np.zeros(n); t = np.arange(n) / SR; k = 0.0
    while k < d * 0.95:
        i = int(k * SR); m = min(700, n - i); s[i:i + m] += bp(nz(m), 2000, 9000) * np.exp(-np.arange(m) / 40); k += 0.012 * (1 - 0.6 * k / d)
    return nrm(s + 0.3 * bp(nz(n), 3000, 9000) * env(n, .02, .05))
def peel(d=0.5):  # a flattened body peeling off a door: a slow sticky crackle
    return snap(d) * 0.8
def scream(d=0.8):  # a strangled cartoon 'AAAH': a voiced tone jumping up, wobbling
    n = int(d * SR); t = np.arange(n) / SR; f = 420 + 280 * np.minimum(1, t / .12) + 30 * np.sin(2 * np.pi * 9 * t); v = 2 * ((np.cumsum(f) / SR) % 1) - 1
    return nrm(bp(v, 500, 3500) * env(n, .02, .1) + 0.15 * bp(nz(n), 1000, 4000))
def sigh(d=0.9):
    n = int(d * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 400, 2200) * np.sin(np.pi * t / d) ** 1.5 * (1 - 0.5 * t / d))
def cry(d=1.2):
    n = int(d * SR); t = np.arange(n) / SR; f = 330 - 60 * t / d + 25 * np.sin(2 * np.pi * 7 * t); v = 2 * ((np.cumsum(f) / SR) % 1) - 1
    return nrm(bp(v, 300, 3000) * env(n, .05, .15) + 0.1 * bp(nz(n), 800, 3000))
def cushion(d=0.4):  # landing on a sofa: a deep soft whump with a spring creak
    n = int(d * SR); t = np.arange(n) / SR; return nrm(lp(nz(n), 180) * np.exp(-t / .08) * 3 + 0.3 * np.sin(2 * np.pi * 600 * t * (1 + 0.1 * t)) * np.exp(-t / .12))

T = json.load(open('T.json'))
t = np.arange(N) / SR
room = lp(nz(N), 200) * 0.005 + bp(nz(N), 1500, 5000) * 0.0006
L += room; R += room
# ---- the tug (frame 0) ----
put(strain(2.9), 0.0, -2, label='plastic straining (creak)')
for q, (tt, k) in enumerate(((0.02, 1), (0.75, 2), (1.45, 3), (2.15, 4))): put(PL(k), tt, -4, label='fingers crinkle the plastic' if q == 0 else None, bkey='fingers crinkle the plastic')
put(grunt(1.1), 0.25, -8, label='strain (nnngh)')
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=-4), T['eyes'], -6, label='its eyes open (squeak)')
put(PL(5), T['snap'], 0, label='SNAP: it springs back (plastic)'); put(popk(), T['snap'], -4); put(whoosh(.2, 600, 2000), T['snap'] + .01, -6)
put(load('kenney-impact-impact-punch-medium-001'), T['smack'], 2, label='THWAP: pack on his face'); put(PL(6), T['smack'], 0); put(load('kenney-rpg-drop-leather'), T['smack'] + .01, -4)
put(PL(7, semis=-3), T['slide'][0], -4, label='slides down his face (plastic)'); put(riser(.6, 900, 300), T['slide'][0] + .05, -10)
put(PL(8), T['slide'][1] - .05, -4, label='drops to the floor'); put(load('kenney-impact-impact-wood-light-000', semis=2), T['slide'][1] - .04, -6)
put(tik(1600), T['twitch'] + .05, 0, label='eye twitch'); put(tik(1600), T['twitch'] + .2, -4)
# ---- the teeth ----
put(PL(9), T['bite'][0], -2, label='bites the corner (plastic)'); put(load('owlish-home-202-cloth-cloth-01'), T['bite'][0] - .1, -8)
put(grunt(1.2), T['bite'][0] + .15, -6, label='tugs with his head (nnngh)')
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak1', semis=6), T['slip1'], -2, label='teeth slip (squeak)'); put(PL(10), T['slip1'], -6)
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak3', semis=4), T['slip2'], -2, label='teeth slip again (squeak)')
put(jawbuzz(.95), T['buzz'][0], 0, label='his head buzzes (boiiing)'); put(load('aeva-boing-boing', semis=-2), T['buzz'][0], -6)
# ---- the stomp ----
put(PL(11), T['put'], -4, label='pack set on the floor'); put(load('kenney-impact-impact-wood-light-001'), T['put'] + .02, -8)
for q, tt in enumerate((9.05, 9.3)): put(load('kenney-impact-footstep-wood-00%d' % q), tt, -6, label='backs off (steps)' if q == 0 else None, bkey='backs off (steps)')
for q, tt in enumerate((9.45, 9.6, 9.75, 9.9)): put(load('kenney-impact-footstep-wood-00%d' % (q % 4)), tt, -4, label='runs (steps)' if q == 0 else None, bkey='runs (steps)')
put(whoosh(.3, 400, 1400), 9.95, -6, label='jumps (air)')
put(load('kenney-impact-impact-punch-heavy-000'), T['stomp'], 2, label='STOMP on the pack'); put(PL(12), T['stomp'], 0); put(load('kenney-impact-impact-wood-heavy-001'), T['stomp'] + .01, -4)
put(load('bf-cartoon-bounce-bounceyofrankie'), T['launch'][0], 0, label='it launches him (boing)'); put(whoosh(.45, 300, 2400), T['launch'][0] + .03, -2)
put(load('kenney-impact-impact-wood-heavy-000'), T['ceil'], 3, label='CEILING: thud'); put(load('kenney-impact-impact-punch-heavy-000', semis=-3), T['ceil'], 0); put(rustle(.8), T['ceil'] + .1, -12)
put(whoosh(.5, 1400, 300), T['ceil'] + .15, -6, label='falls (air)')
put(cushion(), T['sofa'], 2, label='lands on the sofa (whump)'); put(load('ez-boings-bung-01'), T['sofa'] + .03, -6)
# ---- the door ----
put(load('owlish-home-202-cloth-cloth-02'), T['wedge'][0], -6, label='crouches (cloth)'); put(PL(1, semis=-2), T['wedge'][1] - .25, -4, label='wedges the pack in the door (plastic)')
put(whoosh(.3, 300, 1200), T['slam'][0], -6, label='swings the door (air)')
put(load('kenney-rpg-door-close-1'), T['slam'][1], 2, label='SLAM: door hits the pack'); put(load('kenney-impact-impact-wood-heavy-002'), T['slam'][1], 0); put(PL(3), T['slam'][1], -4)
put(load('aeva-boing-boing', semis=-4), T['slam'][1] + .02, -4, label='door bounces back (boing)')
put(load('kenney-impact-impact-punch-heavy-000', semis=-2), T['rebound'][1], 2, label='door flattens him (smack)'); put(load('kenney-impact-impact-wood-heavy-001', semis=-2), T['rebound'][1], -2)
put(load('kenney-rpg-creak1', semis=-3), T['flat'][0], -4, label='door creaks shut slowly')
put(peel(.45), T['peel'], -2, label='he peels off the door'); put(load('kenney-rpg-cloth2'), T['peel'] + .1, -8)
put(load('kenney-impact-impact-wood-light-001', semis=-3), T['flat'][1], -6, label='plops onto his feet')
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=3), T['wink'], -4, label='the pack winks (squeak)')
# ---- the bowling ball ----
put(grunt(.6), T['ball'] + .05, -6, label='lifts the bowling ball (nnngh)'); put(load('owlish-home-202-cloth-cloth-01'), T['ball'], -8)
put(sting((110, 103.8), .3), T['sting'], -6, label='villain sting')
put(whoosh(.45, 1600, 300), T['drop'], -2, label='ball drops (air)')
put(load('kenney-impact-impact-punch-heavy-000'), T['hit'], 3, label='BALL HITS THE PACK'); put(PL(4), T['hit'], 0); put(load('aeva-boing-boing', semis=-6), T['hit'] + .02, 0)
put(whoosh(.35, 400, 1300), T['hit'] + .05, -8)
put(load('kenney-impact-impact-punch-medium-001', semis=-3), T['catch'], 0, label='catches it (oof)'); put(oof(), T['catch'] + .02, -4)
put(load('kenney-impact-impact-wood-heavy-001', semis=-3), T['sit'], 2, label='sits down hard (thump)')
put(ballroll(1.6), T['roll'][0], 0, label='ball rolls away (rumble)')
put(pins(1.1), T['strike'], 2, label='off-screen STRIKE (pins)', pan=0.45)
put(tik(2600), T['blink'], -4, label='blink (tik)')
# ---- the idea, the drawer, the scissors ----
put(ding(1320), T['idea'], -4, label='idea (ding)')
put(drawer(.4), T['drawer'] - .15, 0, label='yanks the drawer open (wood)')
put(choir(1.8), T['drawer'] + .05, -4, label='heavenly aaah (choir)')
put(load('kenney-interface-glass-004', semis=2), T['glow'] + .3, -6, label='scissors glint (sparkle)')
put(PL(2), T['reveal'] - .15, 4); put(load('kenney-impact-impact-metal-light-002', semis=3), T['reveal'], 0, label='reveal: scissors in plastic too (ting)')
put(tik(2600), T['dblink'], -4, label='deadpan blink (tik)')
put(riser(.35, 300, 1500), T['mega'] - .05, -4, label='delayed scream (slide whistle)'); put(scream(.8), T['mega'] + .05, -4)
# ---- cymbals ----
for q, tt in enumerate(T['clack']):
    put(PL(4 + q), tt, 0, label='clacks the packs together' if q == 0 else None, bkey='clacks the packs together'); put(load('kenney-impact-impact-punch-medium-001', semis=4), tt, -6)
put(whoosh(.3, 500, 1800), T['slip'], -4, label='they slip out (air)')
for q, tt in enumerate((29.97, 30.25, 30.55)): put(load('bf-cartoon-bounce-bounceyofrankie', semis=2 + q * 2), tt, -4, label='ricochets (boings)' if q == 0 else None, bkey='ricochets (boings)'); put(PL(8 + q), tt + .01, -8)
put(PL(11), T['land'], -2, label='both land back in his hands'); put(load('ez-boings-bing-01-0'), T['land'] + .02, -6)
put(sigh(.9), T['sigh'], -4, label='sigh')
# ---- the tab ----
for q in range(3): put(tik(2200), T['tab'] + q * .11, -4, label='its eyes dart (tiks)' if q == 0 else None, bkey='its eyes dart (tiks)')
put(load('kenney-interface-glass-004', semis=5), T['tab'] + .35, -6, label='the PULL tab (glint)')
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak1', semis=-6), T['smirk'] + .3, -10, label=None)
put(unzip(.65), T['zip'][0], 0, label='ZZZIP: the strip tears open'); put(PL(9), T['zip'][0], -6)
put(popk(), T['lid'][0], -2, label='the lid pops open'); put(PL(10), T['lid'][0], -6)
put(load('kenney-interface-glass-004', semis=3), T['cheer'][0], -4, label='victory (sparkle)')
for q, tt in enumerate((34.9, 35.45, 36.0)): put(load('kenney-impact-footstep-wood-00%d' % q), tt, -6, label='victory hops (wood)' if q == 0 else None, bkey='victory hops (wood)')
# ---- the nested pack ----
put(load('kenney-impact-impact-metal-light-002', semis=6), T['ting'], 2, label='TING: another pack'); put(PL(1, semis=4), T['ting'] + .02, -8)
put(tik(1600), T['twitch2'], -2, label='eye twitch'); put(tik(1600), T['twitch2'] + .15, -6)
for q, tt in enumerate((T['look3'], T['look3'] + .3)): put(tik(2000), tt, -6, label='looks left, right (tiks)' if q == 0 else None, bkey='looks left, right (tiks)')
put(cry(1.3), T['wail'], -2, label='cartoon wail')
put(load('owlish-home-202-cloth-cloth-02'), T['regrab'], -6, label='grabs the new pack (cloth)'); put(PL(2), T['regrab'] + .1, -4)
put(strain(1.7), T['retug'][0], -4, label='plastic straining again (loop)'); put(PL(3), T['retug'][0] + .7, -6)
# ---- music: Monkeys Spinning Monkeys bed that reacts (silence on punchlines), choir, Carefree for the false victory ----
def track(i, start, off=0.0):
    m = load(i)[int(off * SR):]; o = np.zeros((N, 2)); i0 = int(start * SR); n = min(len(m), N - i0); o[i0:i0 + n] = m[:n]; return o
bed = track('bgm-monkeys-spinning-monkeys', 0); cf = track('bgm-carefree', T['cheer'][0] - .1)
e1 = np.full(N, 10 ** (-21 / 20)); e2 = np.zeros(N)
def seg(a, b, db, ev): ev[(t >= out(a)) & (t < out(b))] = 10 ** (db / 20)
seg(T['snap'] - .05, 4.6, -80, e1)                 # the THWAP + deadpan slide: silence
seg(T['ceil'] - .05, 12.0, -80, e1)                # ceiling + sofa: silence
seg(T['slam'][1] - .05, 15.9, -80, e1)             # slam, flattened, peel: silence
seg(T['hit'] - .05, T['hit'] + .4, -30, e1)
seg(T['roll'][0] + .3, T['idea'], -80, e1)         # the ball rolls off... STRIKE in silence
seg(T['drawer'] - .2, 27.2, -80, e1)               # choir, the reveal, the scream: no bed
seg(27.2, 28.5, -26, e1)
seg(31.0, T['zip'][0], -30, e1)                    # slumped: the bed nearly gone
seg(T['zip'][0], 43, -80, e1); seg(T['cheer'][0] - .1, T['ting'] - .05, -12, e2)   # false victory: Carefree
seg(T['regrab'], 43, -21, e1)                      # the bed comes back for the loop
e1 = lp(e1, 14); e2 = lp(e2, 14)
mix = np.stack([L, R], 1) + bed * e1[:, None] + cf * e2[:, None]
fo = int(.02 * SR); mix[:fo] *= np.linspace(0, 1, fo)[:, None]; mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.tanh(mix / max(1e-9, np.percentile(np.abs(mix), 99.7)) * 0.75); mix *= .9 / np.abs(mix).max()
sf.write('sound.wav', mix.astype(np.float32), SR)
rms = lambda tt: 20 * np.log10(np.sqrt(np.mean(mix[int(tt * SR): int((tt + .25) * SR)] ** 2)) + 1e-9)
BIG = ('CEILING: thud', 'SLAM: door hits the pack', 'BALL HITS THE PACK', 'STOMP on the pack')
lv = [(tt, lb, rms(tt)) for tt, lb in EVENTS]; top = max(vv for _, lb, vv in lv if lb in BIG)
json.dump([(a, b, vv - top) for a, b, vv in lv], open('levels.json', 'w'))
for tt, lb, vv in sorted(lv): print(f'{tt:6.2f} {lb:44s} {vv:6.1f} dB  ({vv - top:+.1f})' + ('  <-- QUIET' if vv - top < -10 else ''))
print('duration', DUR)
