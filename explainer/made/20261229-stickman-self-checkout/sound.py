# Sound for "me vs the self checkout" (45 s, wordless). Run in $W: python3 sound.py  -> sound.wav, levels.json
# Recordings from the stickman-video-director library (exported to lib/); synth only where no recording exists,
# each modelled on the real source (laser-scanner piezo beep, two-tone 'unexpected item' alert, housefly wingbeat,
# card-terminal decline buzz, thermal receipt printer, plastic carrier bag).
import numpy as np, soundfile as sf, subprocess, json, os
from scipy.signal import butter, sosfilt, resample_poly
SR = 48000; DUR = 45.0; N = int(SR * DUR); L = np.zeros(N); R = np.zeros(N)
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
def put(a, t, db=0.0, pan=0.0, trim=None, fade=0.02, label=None, bkey=None):
    a = a.copy()
    if trim: a = a[: int(trim * SR)]; f = min(int(fade * SR), len(a)); a[-f:] *= (np.linspace(1, 0, f)[:, None] if a.ndim == 2 else np.linspace(1, 0, f))
    if a.ndim == 1: a = np.stack([a, a], 1)
    db += BOOST.get(bkey or label, 0); g = 10 ** (db / 20); i0 = int(t * SR); n = min(len(a), N - i0)
    if n <= 0: return
    L[i0:i0 + n] += a[:n, 0] * g * (1 - max(0, pan)); R[i0:i0 + n] += a[:n, 1] * g * (1 + min(0, pan))
    if label: EVENTS.append((t, label))
rng = np.random.default_rng(29); nz = lambda n: rng.standard_normal(n); nrm = lambda s: s / (np.abs(s).max() + 1e-9)
exec(open('helpers.py').read())
# ---- new synths, each modelled on the real source ----
def scanbeep(f=2950, d=0.11):  # a supermarket laser scanner: one pure, slightly square piezo tone
    n = int(d * SR); t = np.arange(n) / SR; s = np.sin(2 * np.pi * f * t) * 0.8 + 0.2 * np.sign(np.sin(2 * np.pi * f * t)); return nrm(bp(s, 1500, 9000) * env(n, .002, .01))
def alert():  # the 'unexpected item' alert: a loud descending two-tone chime, twice
    out = []
    for _ in range(2):
        for f in (1046.5, 784.0):
            n = int(.18 * SR); q = np.arange(n) / SR; out.append((np.sin(2 * np.pi * f * q) + 0.4 * np.sin(2 * np.pi * 2 * f * q)) * np.minimum(1, q / .004) * np.exp(-q / .12))
        out.append(np.zeros(int(.08 * SR)))
    return nrm(np.concatenate(out))
def flybuzz(d=1.2, f0=190, wob=1.0):  # a housefly: ~190 Hz wingbeat, pitch and loudness wobbling as it turns
    n = int(d * SR); t = np.arange(n) / SR; f = f0 * (1 + 0.08 * wob * np.sin(2 * np.pi * 3.1 * t) + 0.04 * np.sin(2 * np.pi * 7.3 * t)); ph = np.cumsum(f) / SR
    s = (2 * (ph % 1) - 1) + 0.5 * np.sin(2 * np.pi * 2 * ph); am = 0.6 + 0.4 * np.sin(2 * np.pi * 2.3 * t + 1)
    return nrm(bp(s, 150, 4000) * am * env(n, .05, .1))
def puff(d=0.35):  # a sharp blow through pursed lips
    n = int(d * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 300, 2500) * np.minimum(1, t / .02) * np.exp(-t / .12))
def decline():  # a card terminal refusing: two low square buzzes
    out = []
    for _ in range(2):
        n = int(.14 * SR); q = np.arange(n) / SR; out.append(bp(np.sign(np.sin(2 * np.pi * 330 * q)), 200, 4000) * env(n, .003, .01)); out.append(np.zeros(int(.06 * SR)))
    return nrm(np.concatenate(out))
def tap():  # plastic card tapped on the terminal's glass
    n = int(.06 * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 1500, 7000) * np.exp(-t / .004) + 0.6 * np.sin(2 * np.pi * 1700 * t) * np.exp(-t / .01))
def motor(d=0.5, f=140):  # the card slot's feed motor
    n = int(d * SR); t = np.arange(n) / SR; s = np.sign(np.sin(2 * np.pi * f * t)) * 0.5 + bp(nz(n), 800, 3000) * 0.4; return nrm(bp(s, 100, 5000) * env(n, .02, .04))
def servo(d=0.4, f0=500, f1=1100):  # a small lens servo whining as it locks on
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * (t / d); return nrm((2 * ((np.cumsum(f) / SR) % 1) - 1) * 0.5 * env(n, .02, .05) + 0.2 * bp(nz(n), 2000, 6000) * env(n, .02, .05))
def hum(d=0.9, f=110):  # the scanning laser sweeping: a low electric hum with a moving filter
    n = int(d * SR); t = np.arange(n) / SR; s = sum(np.sin(2 * np.pi * f * k * t) / k for k in (1, 2, 3, 5)); return nrm(s * (0.6 + 0.4 * np.sin(2 * np.pi * 3 * t)) * env(n, .05, .1))
def crinkle(d=0.6, dens=600):  # a thin plastic carrier bag crumpling: dense random crackles, bright
    n = int(d * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for _ in range(int(dens * d)): i = int(rng.random() * n * 0.95); m = min(300, n - i); s[i:i + m] += nz(m) * np.exp(-np.arange(m) / rng.uniform(15, 60)) * rng.uniform(.2, 1)
    return nrm(bp(s, 1500, 12000) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.5)
def thermal(d=5.0):  # a thermal receipt printer: a fast stepper rattle (~900 Hz) + paper hiss, steady
    n = int(d * SR); t = np.arange(n) / SR; step = np.sign(np.sin(2 * np.pi * 900 * t)) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 60 * t)))
    return nrm(bp(step, 400, 7000) * 0.7 + 0.4 * bp(nz(n), 3000, 10000)) * env(n, .03, .05)
def sigh(d=0.9):
    n = int(d * SR); t = np.arange(n) / SR; return nrm(bp(nz(n), 400, 2200) * np.sin(np.pi * t / d) ** 1.5 * (1 - 0.5 * t / d))

T = dict(swipe1=(0.1, 0.8), swipe2=(1.75, 2.35), swipe3=(2.55, 3.05), rub=(3.35, 4.05), frantic=(4.25, 5.6), beep2=5.7, twitch=7.2,
         bag=8.1, alarm=8.45, lift=9.05, hands=9.75, mega1=9.95, flyShot=10.55, puff=11.3, flyoff=11.45, green=11.95, putback=12.3,
         help=13.0, wave=(13.75, 14.45), jump=(14.5, 15.3), waveback=15.5, phoneBack=16.2,
         card1=17.3, dec1=17.55, flip=18.15, card2=18.6, dec2=18.85, insert=19.55, spit=20.2, thwack=20.7, dazed=(20.75, 21.7),
         lean=22.3, lock=(22.95, 23.9), scan=24.05, price=24.35, sly=25.0, bagShoot=25.55, bagged=25.95, wriggle=(26.2, 28.4),
         rip=28.55, pay=30.0, approve=30.35, cheer=(30.75, 32.4), rcpt=(32.75, 38.4), lens=(35.9, 36.9), tear=38.55,
         reset=39.55, blink=40.35, dump=(41.15, 42.2), **{'raise': (42.6, 43.6)})
t = np.arange(N) / SR
room = lp(nz(N), 220) * 0.006 + bp(nz(N), 1500, 5000) * 0.0008 + 0.0015 * np.sin(2 * np.pi * 120 * t)   # store air + fridge hum
L += room; R += room
# ---- act 1: no beep ... beep beep ----
for k in ('swipe1', 'swipe2', 'swipe3'): put(whoosh(.35, 500, 1600), T[k][0] + .1, -6, label='banana swipe (air)' if k == 'swipe1' else None, bkey='banana swipe (air)')
put(load('owlish-home-202-plastic-plastic-01', semis=-4), T['swipe3'][1] - .05, -8, label='silence: no beep (tap on glass)')
put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=5), 1.3, -8, label='huh? (squeak)')
put(load('owlish-home-202-cloth-cloth-02'), T['rub'][0], -2, label='rubs the sticker on his shirt (cloth)'); put(load('kenney-rpg-cloth1'), T['rub'][0] + .3, -6)
fj = T['frantic'][0]; j = 0
while fj < T['frantic'][1]:
    put(whoosh(.12, 700, 2400), fj, -6, pan=(-.3 if j % 2 else .3), label='frantic swiping' if j == 0 else None, bkey='frantic swiping'); j += 1; fj += 0.11
put(scanbeep(), T['beep2'], 0, label='BEEP BEEP: scanned twice'); put(scanbeep(), T['beep2'] + .17, 0)
put(load('kenney-interface-glass-004', semis=-2), T['beep2'] + .4, -6, label='x2 pops up')
put(tik(1600), T['twitch'], 0, label='eye twitch'); put(tik(1600), T['twitch'] + .15, -4)
# ---- gag 2: unexpected item, the fly ----
put(crinkle(.4), T['bag'], -2, label='banana into the bag (plastic)'); put(load('kenney-impact-impact-soft-medium-002', semis=4), T['bag'] + .02, -8)
put(alert(), T['alarm'], 2, label='UNEXPECTED ITEM alert'); put(sting((110, 103.8), .25), T['alarm'] + .8, -6)
put(crinkle(.3), T['lift'], -4, label='lifts it out (plastic)')
put(load('kenney-rpg-cloth3'), T['hands'], -6, label='hands up (cloth)'); put(alert(), T['hands'] + .05, -4, label='alert again')
put(riser(.3, 300, 1400), T['mega1'] - .05, -4, label='stretch scream (slide whistle up)')
put(flybuzz(.55, 230), T['flyShot'], -2, label='the fly rubs its hands (buzz)')
put(puff(), T['puff'], 2, label='he blows (puff)'); put(flybuzz(1.4, 210, 2), T['flyoff'], -2, label='fly buzzes off', pan=-.2)
put(chime((880, 1318.5), .16), T['green'], -2, label='GREEN: OK chime')
put(crinkle(.3), T['putback'], -6, label='puts it back (plastic)')
# ---- gag 3: help light, the attendant ----
put(beeps([1200, 1200, 1200], .1, .25), T['help'], -4, label='help light beeping')
for q, tt in enumerate((14.62, 15.28)): put(load('kenney-impact-footstep-concrete-00%d' % q), tt, -2, label='jump + land (concrete)' if q == 0 else 'lands', bkey=None)
put(load('owlish-home-202-cloth-cloth-01'), T['wave'][0], -6, label='waves (cloth)')
put(tik(2600), T['waveback'], -6); put(load('bart-squeak-toys-squeak-toy-squeak-toy-squeak2', semis=9), T['waveback'] + .05, -2, label='she looks up, waves (squeak)')
put(tap(), T['phoneBack'], 0, label='back to her phone (tap)'); put(load('owlish-home-202-cloth-cloth-01', semis=3), T['phoneBack'] - .1, -6)
# ---- gag 4: the card ----
for q, tt in enumerate((16.95, 17.15)): put(load('kenney-impact-footstep-concrete-00%d' % (q + 1)), tt, -6, label='steps over' if q == 0 else None, bkey='steps over')
put(tap(), T['card1'], -2, label='card tap'); put(decline(), T['dec1'], -2, label='DECLINED buzz')
put(whoosh(.3, 600, 2000), T['flip'], -8, label='flips the card')
put(load('kenney-impact-impact-punch-medium-002'), T['card2'] - .02, 0, label='SLAMS the card on'); put(load('owlish-home-202-plastic-plastic-05'), T['card2'], -2); put(decline(), T['dec2'], 0, label='DECLINED again')
put(load('supergeek-laughter-ogalaughter-2', semis=7), T['dec2'] + .35, -4, trim=.6, fade=.15, label='kiosk giggles')
put(load('kenney-interface-click-004'), T['insert'], -2, label='card into the chip slot (click)'); put(motor(.5), T['insert'] + .1, -6, label='slot motor')
put(sting((98, 92.5), .2), T['spit'] - .3, -8, label='sly look (sting)')
put(motor(.15, 200), T['spit'], 0, label='card SPAT out'); put(rush(.5), T['spit'] + .02, 0, label='card at the lens (rush)')
for dt, i, db in ((0, 'kenney-impact-impact-punch-medium-002', 2), (.01, 'owlish-home-202-plastic-plastic-03', 0)): put(load(i), T['thwack'] + dt, db, label='THWACK: card on his forehead' if db == 2 else None)
put(load('aeva-boing-boing'), T['thwack'] + .05, -4, label='boing'); put(tik(2200), 21.3, -10, label='dizzy tik')
# ---- mid-point: scanned, bagged ----
put(load('owlish-home-202-cloth-cloth-02'), T['lean'] - .2, -6, label='leans in (cloth)')
put(servo(.4), T['lock'][0], -2, label='lock-on (servo)'); put(beeps([2000, 2600], .06, .04), T['lock'][0] + .38, -4, label='locked (beeps)')
put(hum(.8), T['lock'][0] + .4, -2, label='laser sweeps his face (hum)')
put(scanbeep(), T['scan'], 2, label='BEEP: he gets scanned'); put(load('kenney-interface-glass-004'), T['price'], -2, label='price tag pops ($0.99)')
put(sting((92.5, 87.3), .35), T['sly'], 0, label='evil grin (DUN-DUN)')
put(load('artisticdude-swishes-swish-6'), T['bagShoot'], 0, label='giant bag shoots up (swish)'); put(whoosh(.45, 250, 1600), T['bagShoot'], -2); put(crinkle(.4), T['bagShoot'] + .05, -4)
for dt, i, db in ((0, 'kenney-impact-impact-soft-heavy-001', 2), (.0, 'owlish-home-202-plastic-plastic-07', 0)): put(load(i), T['bagged'] + dt, db, label='WHUMP: bagged' if db == 2 else None)
put(crinkle(.6), T['bagged'] + .05, 0, bkey='WHUMP: bagged')
for q in range(5): put(crinkle(.35, 900), T['wriggle'][0] + q * .44, -2, label='wriggling in the bag (crinkle)' if q == 0 else None, bkey='wriggling in the bag (crinkle)')
put(load('supergeek-laughter-ogalaughter-2', semis=5), 27.2, -4, trim=1.0, fade=.25, label='kiosk laughs')
put(snap(.25), T['rip'], 2, label='RIP: bursts out'); put(crinkle(.3, 1400), T['rip'], 0); put(load('aeva-boing-boing', semis=-3), T['rip'] + .05, -4)
put(load('kenney-impact-footstep-concrete-002'), T['rip'] + .2, -4, label='lands (concrete)')
# ---- false victory, the receipt ----
put(tap(), T['pay'], -2, label='phone tap'); put(chime((659.3, 987.8, 1318.5), .16), T['approve'], 0, label='APPROVED chime')
put(load('kenney-interface-glass-004', semis=3), T['cheer'][0], -4, label='joy (sparkle)')
for q, tt in enumerate((30.95, 31.4, 31.85)): put(load('kenney-impact-footstep-concrete-00%d' % q, semis=2), tt, -6, label='victory dance steps' if q == 0 else None, bkey='victory dance steps')
put(thermal(5.6), T['rcpt'][0], -2, label='thermal printer: the receipt starts'); put(thermal(5.6), T['rcpt'][0] + 0.03, -12)
for q in range(8): put(load('kenney-rpg-book-flip%d' % (q % 3 + 1), semis=3), 33.3 + q * .6, -8, label='receipt piling up (paper)' if q == 0 else None, bkey='receipt piling up (paper)')
put(load('venn-evil-laugh-eviljest', semis=4), 34.6, -6, trim=1.4, fade=.3, label='kiosk cackles')
put(rush(1.0), T['lens'][0], 0, label='receipt at the lens (rush)')
put(snap(.12), T['tear'], 0, label='TEAR: the receipt ends'); put(load('kenney-rpg-book-flip2'), T['tear'] + .2, -8, label='last bit flutters down')
put(chime((783.99, 1046.5, 1318.5), .2), T['reset'], 0, label='RESET: welcome chime')
put(tik(2800), T['blink'], -4, label='deadpan blink')
put(sigh(.9), 40.8, -4, label='sigh')
put(rustle(.8), T['dump'][0] + .1, -2, label='scoops the receipt (rustle)'); put(crinkle(.4), T['dump'][1] - .1, -4, label='into the bin (paper)')
put(crinkle(.3), T['dump'][1] + .1, -8, label='takes the banana back (plastic)')
for q, tt in enumerate((42.75, 43.15)): put(load('kenney-impact-footstep-concrete-00%d' % q), tt, -8, label='steps back to the scanner' if q == 0 else None, bkey='steps back to the scanner')
put(whoosh(.35, 500, 1600), 44.85, -8)  # the swipe that becomes frame 0's swipe (loop)
# ---- music: store muzak (Local Forecast - Elevator) that reacts; Carefree for the false victory; Monkeys Spinning Monkeys DROPS on the receipt ----
def track(i, start, off=0.0):
    m = load(i)[int(off * SR):]; out = np.zeros((N, 2)); i0 = int(start * SR); n = min(len(m), N - i0); out[i0:i0 + n] = m[:n]; return out
mz = track('bgm-local-forecast-elevator', 0); cf = track('bgm-carefree', T['approve']); mk = track('bgm-monkeys-spinning-monkeys', T['rcpt'][0] + .4)
e1 = np.full(N, 10 ** (-22 / 20)); e2 = np.zeros(N); e3 = np.zeros(N)
def seg(a, b, db, ev): ev[(t >= a) & (t < b)] = 10 ** (db / 20)
seg(T['swipe3'][1] - .05, T['rub'][0], -80, e1)            # no beep: silence
seg(T['beep2'] - .3, T['beep2'] + .9, -80, e1)              # beat of silence before and after BEEP BEEP
seg(T['alarm'] - .02, T['flyShot'] + .3, -80, e1)           # the alarm owns the room
seg(T['card2'] - .3, T['dec2'] + .3, -80, e1)               # silence before the slam
seg(T['spit'] - .35, T['dazed'][1], -80, e1)                # card thwack: silence
seg(T['lock'][0] - .1, T['bagShoot'] - .1, -80, e1)         # the lock-on: silence, only machine sounds
seg(T['bagShoot'] - .1, T['bagged'] + .2, -30, e1)
seg(T['approve'], T['cheer'][1], -80, e1); seg(T['approve'], T['cheer'][1] + .3, -12, e2)   # false-victory swell
seg(T['cheer'][1], T['rcpt'][0] + .4, -80, e1)
seg(T['rcpt'][0] + .4, T['tear'] - .2, -14, e3)             # the meme DROP carries the avalanche
seg(T['rcpt'][0] + .4, 41.2, -80, e1)                        # muzak gone; silence after the tear
seg(41.2, 45.0, -22, e1)                                     # the muzak comes back for the loop
e1 = lp(e1, 14); e2 = lp(e2, 14); e3 = lp(e3, 30)
mix = np.stack([L, R], 1) + mz * e1[:, None] + cf * e2[:, None] + mk * e3[:, None]
fo = int(.02 * SR); mix[:fo] *= np.linspace(0, 1, fo)[:, None]; mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.tanh(mix / max(1e-9, np.percentile(np.abs(mix), 99.7)) * 0.75); mix *= .9 / np.abs(mix).max()
sf.write('sound.wav', mix.astype(np.float32), SR)
rms = lambda tt: 20 * np.log10(np.sqrt(np.mean(mix[int(tt * SR): int((tt + .25) * SR)] ** 2)) + 1e-9)
BIG = ('UNEXPECTED ITEM alert', 'THWACK: card on his forehead', 'WHUMP: bagged')
lv = [(tt, lb, rms(tt)) for tt, lb in EVENTS]; top = max(vv for _, lb, vv in lv if lb in BIG)
json.dump([(a, b, vv - top) for a, b, vv in lv], open('levels.json', 'w'))
for tt, lb, vv in sorted(lv): print(f'{tt:6.2f} {lb:44s} {vv:6.1f} dB  ({vv - top:+.1f})' + ('  <-- QUIET' if vv - top < -10 else ''))
