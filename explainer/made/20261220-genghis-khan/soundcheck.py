# soundcheck.py : measured sound pass on the chapter mixes (we cannot listen)
import json, subprocess, numpy as np, soundfile as sf
W = '/home/claude/xwork/20261220-genghis-khan'; SR = 48000
def pcm(f):
    o = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout; return np.frombuffer(o, np.float32).astype(np.float64)
db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
rep = []; allmix = []
for c in range(1, 8):
    x = pcm(f'{W}/ch{c}/final.mp4'); allmix.append(x); ph = json.load(open(f'{W}/ch{c}/phrases_shift.json')); D = len(x) / SR
    sp = [db(x[int(q['s'] * SR):int(q['e'] * SR)]) for q in ph]
    gaps = [(ph[i]['e'] + 0.08, ph[i + 1]['s'] - 0.08) for i in range(len(ph) - 1) if ph[i + 1]['s'] - ph[i]['e'] > 0.45]
    gp = [db(x[int(a * SR):int(b * SR)]) for a, b in gaps]
    # dead air: 0.25 s windows below -50 dBFS, longest run
    w = int(0.25 * SR); lv = np.array([db(x[i:i + w]) for i in range(0, len(x) - w, w)]); run = best = 0
    for v in lv: run = run + 1 if v < -50 else 0; best = max(best, run)
    mu, _ = sf.read(f'{W}/ch{c}/music.wav'); mu = mu.mean(1)
    from music import PLAN
    sil = []
    for p, wd in PLAN[c]['sil']:
        q = next(q for q in ph if q['text'].startswith(p)); t0 = next((tt for ww, tt in q['words'] if ww == wd), q['s']) if wd else q['s']
        sil.append(round(db(mu[int((t0 - 0.8) * SR):int((t0 - 0.2) * SR)]) - db(mu[int((t0 - 3.5) * SR):int((t0 - 2.0) * SR)]), 1))
    fo, _ = sf.read(f'{W}/ch{c}/foley.wav'); fo = fo.mean(1); sp_j = json.load(open(f'{W}/ch{c}/spot.json'))
    ev = [db(fo[int(s['s'] * SR):int(s['e'] * SR)]) for s in sp_j if set(s['f']) & {'gallop', 'trot', 'storm', 'sea', 'fire', 'bark', 'march'}]
    vo, _ = sf.read(f'{W}/ch{c}/voice.wav'); vo = vo if vo.ndim == 1 else vo.mean(1)
    tail = db(x[-int(0.5 * SR):]); head = db(x[:int(0.5 * SR)]); jump = float(np.max(np.abs(np.diff(x[-int(0.05 * SR):])))) if c < 7 else 0
    rep.append(f"ch{c}: speech {np.median(sp):.1f} dBFS, gaps {np.median(gp):.1f} dBFS (voice {np.median(sp) - np.median(gp):.1f} dB above the bed in {len(gp)} gaps), longest <-50 dBFS stretch {best * 0.25:.2f}s, planned music silences {sil} dB vs 2-3 s before, spotted foley runs {len(ev)} (median {np.median(ev) - db(vo):.1f} dB vs voice stem, quietest {min(ev) - db(vo) if ev else 0:.1f}), last voice ends {D - ph[-1]['e']:.2f}s before the chapter end, head/tail {head:.1f}/{tail:.1f} dBFS, max sample step in last 50 ms {jump:.3f}")
x = np.concatenate(allmix); per = [round(db(x[i:i + 60 * SR]), 1) for i in range(0, len(x) - 30 * SR, 60 * SR)]
rep.append(f"per-minute RMS dBFS: {per} (spread {max(per) - min(per):.1f} dB)")
open(f'{W}/sound_measure.txt', 'w').write('\n'.join(rep)); print('\n'.join(rep))
