# Sound for "me vs flat-pack furniture" (42.8 s output, wordless). Run in $W: python3 sound.py  -> sound.wav, levels.json
# Events are spotted in STORY seconds (story.js T) and mapped to output seconds through the same time warp as story.js.
# Recordings from the stickman-video-director library (exported to lib/); synth only where no recording exists, each
# modelled on the real source (a cascade of steel screws, a hex key ratchet, a cordless drill motor, a bending nail).
import numpy as np, soundfile as sf, subprocess, json, os
from scipy.signal import butter, sosfilt, resample_poly
WARP = [(9.6, 12.9, 1.5), (31.9, 33.2, 1.6), (40.6, 42.25, 1.6)]
def out(x):
    o = x
    for a, b, sp in WARP:
        if x > a: o -= (min(x, b) - a) * (1 - 1 / sp)
    return o
SR = 48000; DUR = out(45.0); N = int(SR * DUR); L = np.zeros(N); R = np.zeros(N)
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
rng = np.random.default_rng(30); nz = lambda n: rng.standard_normal(n); nrm = lambda s: s / (np.abs(s).max() + 1e-9)
exec(open('helpers.py').read())
# ---- new synths, each modelled on the real source ----
def screws(d=1.2, dens=90):  # steel screws pouring onto a heap: many tiny metallic ticks with short ringing partials
    n = int(d * SR); s = np.zeros(n)
    for _ in range(int(dens * d)):
        i = int(rng.random() * n * 0.97); m = min(2400, n - i); q = np.arange(m) / SR; f = rng.uniform(2800, 7000)
        s[i:i + m] += (np.sin(2 * np.pi * f * q) * np.exp(-q / rng.uniform(.006, .02)) + 0.6 * nz(m) * np.exp(-q / .0015)) * rng.uniform(.2, 1)
    t = np.arange(n) / SR; return nrm(hp(s, 1500) * np.minimum(1, t / .03) * np.minimum(1, (d - t) / .15))
def ratchet(d=1.0, rate=14):  # a hex key turning a screw: a dry metal click on every quarter turn + wood creak
    n = int(d * SR); s = np.zeros(n)
    for j in range(int(d * rate)):
        i = int(j / rate * SR); m = min(1500, n - i); q = np.arange(m) / SR; s[i:i + m] += bp(nz(m), 2000, 8000) * np.exp(-q / .002) + 0.5 * np.sin(2 * np.pi * 3100 * q) * np.exp(-q / .006)
    return nrm(s + 0.15 * bp(nz(n), 300, 900) * (0.5 + 0.5 * np.sin(2 * np.pi * rate / 2 * np.arange(n) / SR)))
def drillmotor(d=0.5, f0=60, f1=420, f2=None):  # a cordless drill: brushed motor whine rising with the trigger, gearbox buzz
    n = int(d * SR); t = np.arange(n) / SR; f2 = f2 or f1; f = np.where(t < d * 0.3, f0 + (f1 - f0) * t / (d * 0.3), f1 + (f2 - f1) * (t - d * 0.3) / (d * 0.7))
    ph = np.cumsum(f) / SR; s = (2 * (ph % 1) - 1) * 0.6 + 0.5 * np.sin(2 * np.pi * 3 * ph) + 0.35 * bp(nz(n), 1500, 6000) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * ph))
    return nrm(bp(s, 80, 9000) * env(n, .02, .06))
def nailbend(d=0.35):  # a nail folding over under a hammer: short metallic creak sliding down
    n = int(d * SR); t = np.arange(n) / SR; f = 1400 - 900 * (t / d) ** 0.7; s = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 45 * t)))
    return nrm(bp(s, 400, 5000) * env(n, .005, .05))
def tear(d=0.25):  # a plastic bag tearing open
    return snap(d)
def spinwhoosh(d=1.6, rate=4.5):  # a body whirling round: whooshes pulsing faster
    n = int(d * SR); t = np.arange(n) / SR; ph = np.cumsum(rate * (1 + 1.5 * t / d)) / SR; am = np.abs(np.sin(np.pi * ph)) ** 3
    return nrm(bp(nz(n), 300, 2500) * am * env(n, .05, .1))
def sigh(d=0.9):
    n = int(d * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 400, 2200) * np.sin(np.pi * t / d) ** 1.5 * (1 - 0.5 * t / d))
def whistletune(d=0.9):  # a lip whistle: three little notes
    out_ = []
    for f, dd in ((1568, .22), (1760, .22), (1318.5, .4)):
        m = int(dd * SR); q = np.arange(m) / SR; out_.append((np.sin(2 * np.pi * f * q * (1 + 0.004 * np.sin(2 * np.pi * 6 * q))) + 0.08 * nz(m)) * env(m, .03, .05))
    return nrm(np.concatenate(out_))
def cry(d=1.0):  # a cartoon wail: a wobbling voiced 'waaah'
    n = int(d * SR); t = np.arange(n) / SR; f = 330 - 60 * t / d + 25 * np.sin(2 * np.pi * 7 * t); v = 2 * ((np.cumsum(f) / SR) % 1) - 1
    return nrm(bp(v, 300, 3000) * env(n, .05, .15) + 0.1 * bp(nz(n), 800, 3000))

T = dict(tear=-1, pour=(-0.6, 1.4), manual=2.4, wink=2.95, key=(4.0, 6.8), clock=(4.0, 6.8), mm=6.95, twitch=7.5,
         up=8.15, eyes=8.7, leanL=9.3, grabL=9.6, leanR=10.1, stretch=10.4, leanF=11.0, legUp=11.35, still=12.9,
         back=13.7, nail1=14.25, bend=14.45, nail2=14.95, bounce=15.0, swing=15.55, boing=15.75, nlens=(15.95, 16.6), rain=(16.6, 17.4),
         drill=18.0, rev1=18.35, rev2=18.9, trig=19.55, spin=(19.95, 21.55), fling=21.55, land=21.95,
         doors=(23.0, 24.1), door1=23.55, door2=23.95, check=24.35, flipM=24.65, grip=25.05, tip=(25.25, 25.6), fall=(25.75, 26.15),
         boom=26.15, blink=26.95, mega1=27.95, lift=(29.6, 30.45), plant=31.2, dust=31.35, cheer=(31.75, 33.1),
         ting=33.3, freeze=34.0, crouch=(35.35, 36.1), hold=36.2, shrug=36.95, pocket=37.4, whistle=37.6, walk=(38.0, 38.9),
         crack=38.55, coll=(38.75, 39.3), turn=39.45, mega2=39.65, tok=41.2, sigh=41.8, drop=42.25, open=42.9, retear=44.45)
t = np.arange(N) / SR
room = lp(nz(N), 200) * 0.005 + bp(nz(N), 1500, 5000) * 0.0006   # quiet living-room air
L += room; R += room
# ---- act 1: the screw avalanche, the manual, the hex key ----
put(screws(1.4, 110), 0.0, 0, label='screws pouring onto the floor')
put(load('kenney-rpg-handle-coins'), 0.15, -6); put(load('kenney-rpg-handle-coins2'), 0.8, -6)
put(load('kenney-impact-impact-metal-light-001', semis=3), 1.35, -6, label='last screw clinks')
put(load('kenney-rpg-book-open'), T['manual'] - .05, -4, label='manual page (paper)')
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=7), T['wink'], -6, label='manual man winks (squeak)')
put(load('owlish-home-202-cloth-cloth-02'), 3.85, -6, label='crouches (cloth)')
put(ratchet(2.8, 12), T['key'][0] + .1, -2, label='hex key ratchet, turn after turn')
put(whoosh(1.6, 400, 1200), T['clock'][0] + .5, -12, label=None)
for q in range(8): put(tik(3200), T['clock'][0] + .2 + q * .32, -8, label='clock hands whirl (ticks)' if q == 0 else None, bkey='clock hands whirl (ticks)')
put(load('kenney-interface-glass-004', semis=5), T['mm'], -4, label='1 mm (tiny ding)')
put(tik(1600), T['twitch'] + .05, 0, label='eye twitch'); put(tik(1600), T['twitch'] + .2, -4)
# ---- the wobble duel ----
put(load('kenney-impact-impact-wood-heavy-001'), T['up'], 0, label='frame stands up (wood thump)'); put(load('kenney-rpg-creak2'), T['up'] + .05, -6)
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=-2), T['eyes'], -6, label='its eyes open (squeak)')
put(load('kenney-rpg-creak1'), T['leanL'], -2, label='leans left (creak)'); put(load('kenney-impact-impact-wood-light-000'), T['grabL'], -4, label='grabs the post (wood)')
put(load('kenney-rpg-creak3'), T['leanR'], -2, label='leans right (creak)'); put(riser(.25, 400, 900), T['stretch'], -8, label='arm stretches (slide whistle)')
put(load('kenney-rpg-creak2', semis=-3), T['leanF'], 0, label='leans forward (big creak)'); put(load('owlish-home-202-cloth-cloth-01'), T['legUp'], -6, label='leg up (cloth)')
put(grunt(.8), 12.0, -6, label='strain (nnngh)')
put(load('kenney-impact-impact-wood-light-001', semis=-2), T['still'] + .1, -8, label='it settles (tok)')
# ---- the back panel, the hammer ----
put(load('kenney-impact-impact-wood-light-000', semis=-4), T['back'], -4, label='back panel slides in (wood)')
put(load('kenney-impact-impact-metal-light-000'), T['nail1'] - .25, -4, label='hammer tap'); put(load('kenney-impact-impact-metal-light-002'), T['nail1'], -2)
put(nailbend(), T['bend'], -2, label='the nail bends (metal creak)')
put(load('kenney-impact-impact-metal-light-003'), T['bounce'], 0, label='hammer bounces off'); put(load('aeva-boing-boing', semis=4), T['bounce'] + .02, -6)
put(load('kenney-impact-impact-wood-heavy-000'), T['boing'], 2, label='BOING: the panel flexes'); put(load('aeva-boing-boing', semis=-5), T['boing'] + .02, 0)
put(rush(.6), T['nlens'][0], 0, label='nails at the lens (rush)')
for q in range(8): put(load('kenney-impact-impact-metal-light-00%d' % (q % 4), semis=4 + q % 3), T['rain'][0] + .05 + q * .09, -4, label='nails rain down (tings)' if q == 0 else None, bkey='nails rain down (tings)')
put(load('kenney-impact-impact-metal-light-002', semis=7), T['rain'][0] + .3, 0, label='one lands on his head (ting)')
put(load('kenney-impact-impact-wood-light-001', semis=-6), T['boing'] + .4, -4, label='panel drops off against the wall')
# ---- the drill ----
put(load('artisticdude-swishes-swish-2'), T['drill'] - .1, -4, label='drill whipped out (swish)'); put(sting((196, 246.9), .18), T['drill'], -8)
put(drillmotor(.35, 60, 520), T['rev1'], 0, label='rev 1 (drill motor)'); put(drillmotor(.35, 60, 620), T['rev2'], 0, label='rev 2')
put(load('kenney-impact-impact-metal-light-000', semis=-6), T['trig'] - .15, -6, label='bit seats in the screw (click)')
put(drillmotor(1.9, 80, 480, 520), T['trig'] + .05, 0, label='trigger: the drill runs'); put(spinwhoosh(1.6), T['spin'][0], -2, label='he spins round (whooshes)')
put(load('kenney-impact-impact-wood-heavy-002', semis=-2), T['land'], 2, label='lands in the box (thump)'); put(load('kenney-rpg-book-place1', semis=-6), T['land'] + .02, -2)
put(load('kenney-impact-impact-metal-medium-000'), T['land'] - .1, -6, label='drill drops (metal)')
put(load('ez-boings-bing-01-0'), T['land'] + .3, -6, label='huh (bing)')
# ---- the doors, the Keaton fall ----
put(load('owlish-home-202-cloth-cloth-01'), T['doors'][0] + .1, -8)
put(load('kenney-rpg-door-close-1'), T['door1'], -2, label='door 1 clacks on'); put(load('kenney-rpg-door-close-2'), T['door2'], -2, label='door 2 clacks on')
put(load('kenney-rpg-book-flip2'), T['flipM'], -4, label='turns the manual the right way up')
put(load('kenney-rpg-creak3', semis=-4), T['tip'][0], 0, label='cabinet tips (creak)'); put(load('kenney-impact-impact-wood-light-000', semis=-6), T['tip'][1] - .05, -6, label='rocks back (tok)')
put(load('kenney-rpg-door-open-1'), T['fall'][0], -4, label='doors swing open'); put(whoosh(.45, 200, 900), T['fall'][0] + .02, -2, label='falls (air)')
for dt, i, db in ((0, 'kenney-impact-impact-wood-heavy-000', 3), (.01, 'kenney-impact-impact-wood-heavy-002', 0), (.0, 'kenney-impact-impact-punch-heavy-000', -2)): put(load(i), T['boom'] + dt, db, label='BOOM: flat on the floor' if db == 3 else None)
put(lp(nz(int(1.2 * SR)), 180) * np.exp(-np.arange(int(1.2 * SR)) / SR / .35) * 0.6, T['boom'], 0)
put(tik(2600), T['blink'], -4, label='blink (tik)')
put(riser(.35, 300, 1500), T['mega1'] - .05, -2, label='delayed scream (slide whistle up)')
put(load('owlish-home-202-cloth-cloth-02'), T['lift'][0], -6); put(grunt(.7), T['lift'][0] + .05, -4, label='lifts it up (nnngh)'); put(load('kenney-impact-impact-wood-heavy-001', semis=2), T['lift'][1], -2, label='stands up again (thump)')
put(load('kenney-impact-impact-glass-heavy-000', semis=-8), T['plant'], -6, label='plant pot on top (clunk)'); put(load('kenney-impact-impact-wood-light-001'), T['plant'], -6)
put(load('kenney-rpg-cloth3'), T['dust'], -6, label='dusts his hands (cloth)')
put(load('kenney-interface-glass-004', semis=3), T['cheer'][0], -4, label='victory (sparkle)')
for q, tt in enumerate((31.85, 32.3, 32.75)): put(load('kenney-impact-footstep-wood-00%d' % q), tt, -6, label='victory hops (wood)' if q == 0 else None, bkey='victory hops (wood)')
# ---- one screw left ----
put(load('kenney-impact-impact-metal-light-002', semis=6), T['ting'], 2, label='TING: one screw left'); put(load('kenney-impact-impact-metal-light-001', semis=9), T['ting'] + .18, -6)
put(tik(2000), T['freeze'] + .3, -6, label='eyes slide down (tik)')
put(load('kenney-rpg-creak1', semis=4), 34.9, -8, label='cabinet gulps (creak)')
put(load('owlish-home-202-cloth-cloth-01'), T['crouch'][0], -6, label='crouches (cloth)'); put(load('kenney-impact-impact-metal-light-000', semis=8), T['crouch'][1] - .2, -6, label='picks up the screw (tink)')
put(load('kenney-rpg-cloth1'), T['shrug'], -6, label='shrug (cloth)'); put(load('kenney-rpg-cloth-belt' if False else 'kenney-rpg-cloth3', semis=4), T['pocket'], -6, label='into the pocket (cloth)')
put(whistletune(.85), T['whistle'], -4, label='whistles')
for q, tt in enumerate((38.1, 38.45, 38.8)): put(load('kenney-impact-footstep-wood-00%d' % q), tt, -8, label='walks away (wood)' if q == 0 else None, bkey='walks away (wood)')
put(load('kenney-rpg-creak2', semis=-5), T['crack'], 0, label='CRACK (creak)')
for q, (dt, i) in enumerate(((0, 'kenney-impact-impact-wood-heavy-000'), (.12, 'kenney-impact-impact-wood-heavy-001'), (.25, 'kenney-impact-impact-wood-heavy-002'), (.4, 'kenney-impact-impact-wood-light-000'), (.5, 'kenney-impact-impact-wood-light-001'))):
    put(load(i), T['coll'][0] + .2 + dt, 2 if q == 2 else -2, label='COLLAPSE: boards crash down' if q == 2 else None)
put(load('kenney-impact-impact-glass-heavy-000', semis=-8), T['coll'][1] - .05, -6, label='plant lands in the box')
put(cry(1.0), T['mega2'], -2, label='cartoon wail')
put(load('kenney-impact-impact-wood-light-001', semis=-3), T['tok'], -2, label='last board tips: tok')
put(sigh(.9), T['sigh'], -4, label='sigh')
put(load('kenney-rpg-book-place2'), T['open'] - .1, -6, label='picks up the manual (paper)')
put(tear(.25), T['retear'], -2, label='tears the bag again'); put(screws(0.55, 110), T['retear'] + .03, -2)
# ---- music: Fluffing a Duck bed that reacts (silence on punchlines), Carefree for the false victory ----
def track(i, start, off=0.0):
    m = load(i)[int(off * SR):]; o = np.zeros((N, 2)); i0 = int(start * SR); n = min(len(m), N - i0); o[i0:i0 + n] = m[:n]; return o
duck = track('bgm-fluffing-a-duck', 0); cf = track('bgm-carefree', out(T['lift'][1]))
e1 = np.full(N, 10 ** (-20 / 20)); e2 = np.zeros(N)
def seg(a, b, db, ev): ev[(t >= out(a)) & (t < out(b))] = 10 ** (db / 20)
seg(T['mm'] - .3, T['up'] - .1, -80, e1)          # 1 mm: silence, the tiny ding alone
seg(T['boing'] - .3, T['rain'][0] + .5, -80, e1)  # BOING + nails: silence
seg(T['trig'] - .3, T['spin'][0] + .1, -80, e1)   # the trigger: silence before the spin
seg(T['tip'][0] - .1, T['mega1'] - .1, -80, e1)   # the Keaton fall: silence before, BOOM, silence after
seg(T['lift'][1], T['ting'] - .05, -80, e1); seg(T['lift'][1], T['ting'] - .3, -12, e2)   # false victory: Carefree swell
seg(T['ting'] - .05, T['walk'][0], -80, e1)       # one screw: dead silence
seg(T['walk'][0], T['crack'] - .05, -24, e1)      # he walks off: the bed creeps back...
seg(T['crack'] - .05, T['sigh'] + .6, -80, e1)    # ...collapse, wail, tok: silence
seg(T['sigh'] + .6, 45, -20, e1)                  # the bed comes back for the loop
e1 = lp(e1, 14); e2 = lp(e2, 14)
mix = np.stack([L, R], 1) + duck * e1[:, None] + cf * e2[:, None]
fo = int(.02 * SR); mix[:fo] *= np.linspace(0, 1, fo)[:, None]; mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.tanh(mix / max(1e-9, np.percentile(np.abs(mix), 99.7)) * 0.75); mix *= .9 / np.abs(mix).max()
sf.write('sound.wav', mix.astype(np.float32), SR)
rms = lambda tt: 20 * np.log10(np.sqrt(np.mean(mix[int(tt * SR): int((tt + .25) * SR)] ** 2)) + 1e-9)
BIG = ('BOOM: flat on the floor', 'COLLAPSE: boards crash down', 'BOING: the panel flexes')
lv = [(tt, lb, rms(tt)) for tt, lb in EVENTS]; top = max(vv for _, lb, vv in lv if lb in BIG)
json.dump([(a, b, vv - top) for a, b, vv in lv], open('levels.json', 'w'))
for tt, lb, vv in sorted(lv): print(f'{tt:6.2f} {lb:44s} {vv:6.1f} dB  ({vv - top:+.1f})' + ('  <-- QUIET' if vv - top < -10 else ''))
print('duration', DUR)
