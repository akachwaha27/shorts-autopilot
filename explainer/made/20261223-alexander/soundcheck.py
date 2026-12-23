# soundcheck.py : measured sound pass on the chapter mixes and final.mp4 (we cannot listen)
import json, subprocess, numpy as np, soundfile as sf, sys
sys.path.insert(0, '/home/claude/xwork/20261223-alexander')
W = '/home/claude/xwork/20261223-alexander'; SR = 48000
def pcm(f):
    o = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout; return np.frombuffer(o, np.float32).astype(np.float64)
db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9) if len(x) else -99
from music import PLAN
rep = []
for c in range(1, 8):
    x = pcm(f'{W}/ch{c}/final.mp4'); ph = json.load(open(f'{W}/ch{c}/phrases_shift.json')); D = len(x) / SR
    sp = [db(x[int(q['s'] * SR):int(q['e'] * SR)]) for q in ph]
    gaps = [(ph[i]['e'] + 0.08, ph[i + 1]['s'] - 0.08) for i in range(len(ph) - 1) if ph[i + 1]['s'] - ph[i]['e'] > 0.45]
    gp = [db(x[int(a * SR):int(b * SR)]) for a, b in gaps]
    w = int(0.25 * SR); lv = np.array([db(x[i:i + w]) for i in range(0, len(x) - w, w)]); run = best = 0
    for v in lv: run = run + 1 if v < -50 else 0; best = max(best, run)
    mu, _ = sf.read(f'{W}/ch{c}/music.wav'); mu = mu.mean(1); sil = []
    for p, wd in PLAN[c]['sil']:
        q = next(q for q in ph if q['text'].startswith(p)); t0 = next((tt for ww, tt in q['words'] if ww == wd), q['s']) if wd else q['s']
        sil.append(round(db(mu[int((t0 - 0.8) * SR):int((t0 - 0.2) * SR)]) - db(mu[int((t0 - 3.5) * SR):int((t0 - 2.0) * SR)]), 1))
    fo, _ = sf.read(f'{W}/ch{c}/foley.wav'); fo = fo.mean(1); spots = json.load(open(f'{W}/ch{c}/foley_spots.json'))
    ev = [max(db(fo[int((t + k * 0.125) * SR):int((t + k * 0.125 + 0.25) * SR)]) for k in range(8)) for t, *_ in spots]
    evm = [max(db(x[int((t + k * 0.125) * SR):int((t + k * 0.125 + 0.25) * SR)]) for k in range(8)) for t, *_ in spots]
    tail = db(x[-int(0.5 * SR):]); head = db(x[:int(0.5 * SR)])
    rep.append(f"ch{c}: speech {np.median(sp):.1f} dBFS, gaps {np.median(gp):.1f} dBFS (voice {np.median(sp) - np.median(gp):.1f} dB above the bed in {len(gp)} gaps), longest <-50 dBFS stretch {best * 0.25:.2f}s, planned music silences {sil} dB vs 2-3 s before, foley spots {len(spots)} (stem loudest-0.25s {min(ev):.1f}..{max(ev):.1f} dBFS; mix at spots {min(evm):.1f}..{max(evm):.1f}), last voice ends {D - ph[-1]['e']:.2f}s before the end, head/tail {head:.1f}/{tail:.1f} dBFS")
x = pcm(f'{W}/final.mp4') if len(sys.argv) > 1 else np.concatenate([pcm(f'{W}/ch{c}/final.mp4') for c in range(1, 8)])
per = [round(db(x[i:i + 60 * SR]), 1) for i in range(0, len(x) - 30 * SR, 60 * SR)]
rep.append(f"per-minute RMS dBFS: {per} (spread {max(per) - min(per):.1f} dB)")
open(f'{W}/sound_measure.txt', 'w').write('\n'.join(rep)); print('\n'.join(rep))
