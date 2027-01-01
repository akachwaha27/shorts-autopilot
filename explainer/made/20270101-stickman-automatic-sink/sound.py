# Sound for "me vs the automatic sink" (40.5 s, wordless). Run in $W: python3 sound.py  -> sound.wav, levels.json
# Events are spotted in story seconds (= output seconds; no time warp). Recordings from the stickman-video-director
# library (exported to lib/): Rubberduck water loops, splashes, bubbles and slime (CC0) for every drop of water and soap,
# Kenney concrete footsteps, punches and metal impacts, OwlishMedia cloth/plastic/spray foley, bart squeaks, boings.
# Synth only where no recording exists, each modelled on the real source (the tap's solenoid valve click, a jet hand
# dryer's motor roar, a housefly's wing buzz, a plastic pump dispenser's motor, a fire-hose jet).
import numpy as np, soundfile as sf, subprocess, json, os
from scipy.signal import butter, sosfilt, resample_poly
def out(x): return x
SR = 48000; DUR = 40.5; N = int(SR * DUR); L = np.zeros(N); R = np.zeros(N)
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
rng = np.random.default_rng(41); nz = lambda n: rng.standard_normal(n); nrm = lambda s: s / (np.abs(s).max() + 1e-9)
exec(open('helpers.py').read())
rng = np.random.default_rng(41)
# ---- new synths, each modelled on the real source ----
def valve(d=0.06):  # a sensor tap's solenoid valve snapping open/shut: a dry plastic-metal click with a short body
    n = int(d * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 1200, 7000) * np.exp(-t / .003) * 2 + np.sin(2 * np.pi * 820 * t) * np.exp(-t / .012))
def flow(d, level='on'):  # running water from a loop recording, cut to length with soft ends; gush = brighter, louder
    a = load('rubberduck-water-40-loop-water-01' if level != 'gentle' else 'rubberduck-water-40-loop-water-02')
    n = int(d * SR); a = np.tile(a, (n // len(a) + 1, 1))[:n].copy(); e = env(n, .02, .06)[:, None]
    if level == 'gush': a = a + 0.6 * hp(a, 1500)
    if level == 'gentle': a = lp(a, 2500)
    return a * e
def dryer_roar(d=1.6, up=0.12):  # a jet hand dryer: brushless motor whine climbing to ~900 Hz + a wall of air noise
    n = int(d * SR); t = np.arange(n) / SR; k = np.minimum(1, t / up); f = 300 + 600 * k + 6 * np.sin(2 * np.pi * 3 * t)
    whine = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.25 + np.sin(2 * np.pi * np.cumsum(2 * f) / SR) * 0.1
    air = bp(nz(n), 300, 6000) * 1.0 + lp(nz(n), 200) * 0.8
    return nrm((whine + air * (0.5 + 0.5 * k)) * env(n, .01, .08))
def flybuzz(d=1.0, f0=210, move=1.0):  # a housefly's wings (~200 Hz), pitch and level wobbling as it darts about
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + 25 * np.sin(2 * np.pi * 2.3 * t * move) + 10 * np.sin(2 * np.pi * 7 * t)
    v = 2 * ((np.cumsum(f) / SR) % 1) - 1; amp = 0.6 + 0.4 * np.sin(2 * np.pi * 1.7 * t * move + 1)
    return nrm(bp(v, 180, 4000) * amp * env(n, .03, .08))
def pump(d=0.35):  # an automatic soap dispenser's little motor: a buzzy grind, then the squirt
    n = int(d * SR); t = np.arange(n) / SR; m = np.sign(np.sin(2 * np.pi * 140 * t)) * 0.5 + bp(nz(n), 400, 3000) * 0.5
    return nrm(bp(m, 100, 5000) * env(n, .01, .04))
def hose(d=0.8):  # a high-pressure jet of water: a hard broadband hiss with a low roar, a sharp attack
    n = int(d * SR); t = np.arange(n) / SR; return nrm((bp(nz(n), 800, 9000) + 1.2 * lp(nz(n), 250)) * np.minimum(1, t / .01) * np.exp(-t / (d * .6)))
def scream(d=0.8):  # a strangled cartoon 'AAAH'
    n = int(d * SR); t = np.arange(n) / SR; f = 420 + 280 * np.minimum(1, t / .12) + 30 * np.sin(2 * np.pi * 9 * t); v = 2 * ((np.cumsum(f) / SR) % 1) - 1
    return nrm(bp(v, 500, 3500) * env(n, .02, .1) + 0.15 * bp(nz(n), 1000, 4000))
def yelp(d=0.5):  # blasted: a short 'WAAH' falling off
    n = int(d * SR); t = np.arange(n) / SR; f = 520 - 200 * t / d; v = 2 * ((np.cumsum(f) / SR) % 1) - 1
    return nrm(bp(v, 400, 3000) * env(n, .01, .08))
def flutter(d=1.5):  # cheeks flapping in the blast: a voiced 'blblbl' at ~18 Hz
    n = int(d * SR); t = np.arange(n) / SR; f = 140 + 10 * np.sin(2 * np.pi * 3 * t); v = 2 * ((np.cumsum(f) / SR) % 1) - 1
    return nrm(bp(v, 150, 2000) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 18 * t))) * env(n, .05, .1))
def sigh(d=0.9):
    n = int(d * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 400, 2200) * np.sin(np.pi * t / d) ** 1.5 * (1 - 0.5 * t / d))
def hum(d=1.2):  # a happy 'hm-hm-hmm' while washing
    n = int(d * SR); t = np.arange(n) / SR; notes = [392, 440, 523]; f = np.array([notes[min(2, int(x / d * 3))] for x in t])
    v = np.sin(2 * np.pi * np.cumsum(f) / SR); return nrm(lp(v + 0.3 * np.sin(2 * np.pi * np.cumsum(2 * f) / SR), 1200) * (0.6 + 0.4 * np.abs(np.sin(np.pi * 3 * t / d))) * env(n, .03, .1))
def whistle_inn(d=0.6):  # an innocent two-note whistle (the tap pretending nothing happened)
    n = int(d * SR); t = np.arange(n) / SR; f = np.where(t < d / 2, 1760, 1320) * (1 + 0.004 * np.sin(2 * np.pi * 6 * t))
    return nrm(np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .02, .05) * (0.6 + 0.4 * np.minimum(1, (t % (d / 2)) / .03)))

T = json.load(open('T.json'))
t = np.arange(N) / SR
room = lp(nz(N), 160) * 0.006 + bp(nz(N), 1500, 5000) * 0.0008  # restroom: ventilation hum + tile reverb air
L += room; R += room
SPL = lambda k, **kw: load('rubberduck-water-40-splash-%02d' % k, **kw)
STEP = lambda k: load('kenney-impact-footstep-concrete-%03d' % (k % 5))
# ---- waving at the sensor (frame 0) ----
for q, tt in enumerate(np.arange(0.05, 3.0, 0.42)): put(load('kenney-rpg-cloth%d' % (q % 3 + 1)), tt, -12, label='hands waving (sleeves)' if q == 0 else None, bkey='hands waving (sleeves)')
put(tik(2200), T['eyeLook'], -6, label='the eye glances (tik)'); put(tik(1800), T['eyeAway'], -8)
# ---- the gush when he pulls away, the dance ----
put(valve(), T['gush'], 0, label='valve clicks on'); put(flow(T['back'] - T['gush'], 'gush'), T['gush'], -2, label='GUSH (water)'); put(SPL(1), T['gush'] + .02, -4)
put(valve(), T['back'], 0, label='valve clicks off (hands in)'); put(load('rubberduck-water-40-bubble-01'), T['back'], -8)
for q, (a, b) in enumerate(T['dance']):
    put(valve(), a, -2, label='dance: water on' if q == 0 else None, bkey='dance: water on'); put(flow(b - a, 'gush'), a, -4); put(SPL(2 + q % 3), a + .02, -8)
    put(valve(), b, -4)
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=4), T['happy'], -8, label='the eye is amused (squeak)')
put(tik(1600), T['twitch'] + .05, 0, label='eye twitch'); put(tik(1600), T['twitch'] + .2, -4)
# ---- the soap dispenser ----
for q, tt in enumerate((7.8, 8.0, 8.15)): put(STEP(q), tt, -6, label='marches (steps)' if q == 0 else None, bkey='marches (steps)')
put(load('owlish-home-202-cloth-cloth-01'), T['reach'], -10)
for q in range(3): put(load('owlish-home-202-plastic-plastic-0%d' % (q + 1)), T['knock'][0] + q * .07, -2, label='knocks on the plastic box' if q == 0 else None, bkey='knocks on the plastic box')
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak1', semis=-3), T['sly'], -8, label='the dispenser goes sly (squeak)')
put(pump(.2), T['splat'] - .18, -4, label='dispenser motor (whirr)')
put(load('owlish-home-202-misc-nasal-spray'), T['splat'] - .02, 0, label='SPLAT: foam in his face'); put(load('rubberduck-water-40-slime-01'), T['splat'], 2); put(load('kenney-impact-impact-punch-medium-001', semis=3), T['splat'], -4)
put(load('rubberduck-water-40-slime-03'), T['splat'] + .35, -8)
put(load('rubberduck-water-40-bubble-02', semis=2), T['blink'], -4, label='blinks in the foam (bubble pop)')
put(load('kenney-interface-drop-001'), T['drip'], -6, label='foam drips (plop)')
# ---- back to the sink, the staring contest ----
for q, tt in enumerate((12.1, 12.3, 12.5)): put(STEP(q + 2), tt, -6, label='walks back (steps)' if q == 0 else None, bkey='walks back (steps)')
put(load('owlish-home-202-cloth-cloth-02'), T['lean'][0], -8, label='leans in (cloth)')
put(load('kenney-interface-drop-002'), T['tick'], -4, label='one drip in the silence')
put(riser(.55, 200, 700), T['wide'], -8, label='the eye widens (inhale)')
put(tik(2600), T['sweat'], -6, label='sweat drop (tik)')
put(load('kenney-interface-glass-004', semis=-4), T['lock'], -6, label='sensor locks on (glint)')
# ---- the jet, the wall, the dryer ----
put(valve(), T['jet'] - .02, 2); put(hose(.8), T['jet'], 2, label='JET: fire-hose blast'); put(SPL(5), T['jet'], 0); put(load('kenney-impact-impact-punch-heavy-000'), T['jet'] + .02, -2)
put(yelp(.5), T['jet'] + .05, -6, label='blasted (waah)')
put(whoosh(.6, 300, 2000), T['fly'][0] + .1, -4, label='flies across the room (air)')
put(load('kenney-impact-impact-metal-heavy-001'), T['wall'], 2, label='WALL: slams under the dryer'); put(load('kenney-impact-impact-punch-heavy-000', semis=-3), T['wall'], 0); put(SPL(3, semis=-2), T['wall'] + .02, -4)
put(load('ez-boings-bung-01'), T['wall'] + .08, -8)
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak3', semis=2), T['dryer'], -4, label='the dryer wakes up (squeak)')
put(dryer_roar(T['roar'][1] - T['roar'][0]), T['roar'][0], 2, label='DRYER ROARS')
put(flutter(1.4), T['roar'][0] + .1, -8, label='cheeks flap (blblbl)')
put(powerdown(.5, 900, 80), T['roar'][1] - .05, -6, label='the dryer winds down')
put(load('owlish-home-202-cloth-cloth-01'), T['up'][0], -8, label='gets up (cloth)')
for q, tt in enumerate((20.4, 20.7)): put(STEP(q), tt, -8, label='steps (squelchy)' if q == 0 else None, bkey='steps (squelchy)'); put(load('rubberduck-water-40-slime-02'), tt, -14)
put(load('kenney-interface-drop-001', semis=3), T['drip2'], -6, label='last drip (plop)')
put(sting((123.5, 116.5), .3), T['glare'], -8, label='glare (dun-dun)')
# ---- the fly ----
put(flybuzz(T['flyIn'][1] - T['flyIn'][0] + .1), T['flyIn'][0], -4, label='a fly buzzes in', pan=0.3)
put(valve(), T['flow'] - .02, -4); put(flow(T['flyOff'] - T['flow'], 'gentle'), T['flow'], -6, label='gentle water for the fly')
put(load('kenney-interface-glass-004', semis=4), T['flow'] + .1, -6, label='sparkle (glass)')
put(load('rubberduck-water-40-bubble-03', semis=6), T['rub'][0] + .2, -8, label='the fly washes its hands (bubbles)')
put(riser(.35, 300, 1500), T['mega'] - .05, -4, label='delayed scream (slide whistle)'); put(scream(.85), T['mega'] + .05, -4)
put(flybuzz(1.3, 230, 2), T['flyOff'], -4, label='the fly takes off (buzz)')
put(ding(1320), T['idea'], -4, label='idea (ding)')
put(load('kenney-impact-impact-punch-medium-001', semis=5), T['clap'], 0, label='CLAP: catches the fly'); put(flybuzz(.6, 260), T['clap'] + .05, -12)
for q, tt in enumerate((28.55, 28.75, 28.95, 29.15)): put(STEP(q), tt, -14, label='tiptoes (soft steps)' if q == 0 else None, bkey='tiptoes (soft steps)')
put(load('owlish-home-202-cloth-cloth-02'), T['open'], -8, label='opens his hands (cloth)'); put(flybuzz(.25, 240), T['open'] + .05, -10)
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=7), T['heart'], -6, label='heart eye (squeak)')
# ---- false victory ----
put(valve(), T['flow2'] - .02, -2); put(flow(T['flyAway'] + .1 - T['flow2'], 'on'), T['flow2'], -4, label='water! (running)')
put(load('kenney-interface-glass-004', semis=3), T['flow2'] + .05, -6, label='victory (sparkle)')
put(SPL(4), T['splash'], -2, label='splashes his hair down (splash)'); put(load('rubberduck-water-40-slime-04'), T['splash'] + .1, -10)
put(hum(1.3), 30.6, -12, label='happy hum')
for q, tt in enumerate(T['hops']): put(STEP(q), tt + .28, -8, label='happy hops (steps)' if q == 0 else None, bkey='happy hops (steps)')
put(flybuzz(1.1, 240, 2), T['flyAway'], -6, label='the fly leaves', pan=0.4); put(valve(), T['flyAway'] + .1, -6)
# ---- the dryer ignores him ----
for q, tt in enumerate((32.85, 33.05, 33.25)): put(STEP(q + 1), tt, -8, label='walks to the dryer (steps)' if q == 0 else None, bkey='walks to the dryer (steps)'); put(load('kenney-interface-drop-002', semis=q), tt + .1, -16)
put(load('owlish-home-202-cloth-cloth-01'), T['handsUp'] - .05, -8, label='hands up (cloth)')
put(tik(2000), T['peek'], -6, label='the dryer peeks (tik)')
put(load('kenney-impact-impact-metal-light-002', semis=6), T['ting'], 0, label='TING: it closes its eyes')
put(tik(1600), T['twitch2'], -2, label='eye twitch 2'); put(tik(1600), T['twitch2'] + .15, -6)
for q, tt in enumerate((35.45, 35.6)): put(tik(2000), tt, -6, label='looks left, right (tiks)' if q == 0 else None, bkey='looks left, right (tiks)')
put(sigh(.9), T['sigh'], -4, label='sigh')
for q in range(4): put(load('kenney-rpg-cloth%d' % (q % 3 + 1)), T['wipe'][0] + q * .14, -6, label='wipes his hands on his shorts (cloth)' if q == 0 else None, bkey='wipes his hands on his shorts (cloth)')
for q, tt in enumerate((36.75, 36.95)): put(STEP(q), tt, -8, label='walks out (steps)' if q == 0 else None, bkey='walks out (steps)')
put(valve(), T['sneakOn'], 0); put(flow(T['off'] - T['sneakOn'], 'gush'), T['sneakOn'], -2, label='behind him: GUSH'); put(dryer_roar(T['off'] - T['sneakOn'], .05), T['sneakOn'], -2, label='behind him: ROAR')
put(whoosh(.2, 600, 2200), T['whip'] - .05, -4, label='whips round (air)')
put(valve(), T['off'], 0, label='both off (click)'); put(whistle_inn(.6), T['off'] + .1, -8, label='innocent whistle')
put(tik(1500), T['squint'], -6, label='squint (tik)')
for q, tt in enumerate(np.arange(T['storm'][0], T['storm'][1], 0.12)): put(STEP(q), tt, -6, label='storms back (steps)' if q == 0 else None, bkey='storms back (steps)')
for q, tt in enumerate(np.arange(T['wave2'] + .05, 40.4, 0.42)): put(load('kenney-rpg-cloth%d' % (q % 3 + 1)), tt, -12)
# ---- music: Sneaky Snitch bed that reacts (silence on punchlines), Carefree for the false victory ----
def track(i, start, off=0.0):
    m = load(i)[int(off * SR):]; o = np.zeros((N, 2)); i0 = int(start * SR); n = min(len(m), N - i0); o[i0:i0 + n] = m[:n]; return o
bed = track('bgm-sneaky-snitch', 0); cf = track('bgm-carefree', T['flow2'] - .05)
e1 = np.full(N, 10 ** (-21 / 20)); e2 = np.zeros(N)
def seg(a, b, db, ev): ev[(t >= out(a)) & (t < out(b))] = 10 ** (db / 20)
seg(T['gush'] - .05, T['back'] + .2, -30, e1)          # the gush: bed nearly gone
seg(T['splat'] - .25, 11.9, -80, e1)                  # 0.25 s silence before the splat, foam deadpan in silence
seg(T['lean'][1], T['jet'], -80, e1)                  # staring contest: dead silence, one drip
seg(T['jet'], T['up'][1], -80, e1)                    # jet, wall, dryer roar: no bed
seg(T['up'][1], T['glare'], -28, e1)
seg(T['flow'], T['mega'] + 1.0, -80, e1)              # the fly gets the water: silence, then the scream
seg(T['open'] - .25, T['flow2'], -80, e1)             # silence before the heart
seg(T['flow2'], T['storm'][0], -80, e1); seg(T['flow2'] - .05, T['ting'] - .05, -12, e2)   # false victory: Carefree, then TING silence
seg(T['storm'][0], 40.5, -21, e1)                     # the bed comes back for the loop
e1 = lp(e1, 14); e2 = lp(e2, 14)
mix = np.stack([L, R], 1) + bed * e1[:, None] + cf * e2[:, None]
fo = int(.02 * SR); mix[:fo] *= np.linspace(0, 1, fo)[:, None]; mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.tanh(mix / max(1e-9, np.percentile(np.abs(mix), 99.7)) * 0.75); mix *= .9 / np.abs(mix).max()
sf.write('sound.wav', mix.astype(np.float32), SR)
rms = lambda tt: 20 * np.log10(np.sqrt(np.mean(mix[int(tt * SR): int((tt + .25) * SR)] ** 2)) + 1e-9)
BIG = ('SPLAT: foam in his face', 'JET: fire-hose blast', 'WALL: slams under the dryer', 'DRYER ROARS')
lv = [(tt, lb, rms(tt)) for tt, lb in EVENTS]; top = max(vv for _, lb, vv in lv if lb in BIG)
json.dump([(a, b, vv - top) for a, b, vv in lv], open('levels.json', 'w'))
for tt, lb, vv in sorted(lv): print(f'{tt:6.2f} {lb:44s} {vv:6.1f} dB  ({vv - top:+.1f})' + ('  <-- QUIET' if vv - top < -10 else ''))
print('duration', DUR)
