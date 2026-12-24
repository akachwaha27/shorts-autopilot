# music.py chN : emotion-following music for one chapter -> chN/music.wav (48 kHz stereo). Sections follow emotion.md.
import json, os, subprocess, sys
import numpy as np, soundfile as sf
W = '/home/claude/xwork/20261224-pompeii'; SR = 48000
PLAN = {
 1: dict(sec=[(0, 'tense', -1), ('Only one of them', 'serious', -3), ('In the next twenty', 'curious', 0), ('Because the strangest', 'playful', -1), ('But the best thing', 'playful', 0), ('Pompeii also had', 'playful', 0), ('And above all of it', 'curious', -1), ('But the mountain they', 'tense', -1), ('Nobody in Pompeii', 'serious', -3), ('That was the first domino', 'tense', 0)],
   sil=[('Only one of them came home', None), ('Why the thing that killed', 'lava'), ('Nobody in Pompeii remembered', None)], peak=[('"I admire you, wall', 'Pompeii also had')]),
 2: dict(sec=[(0, 'curious', 0), ('Then, on the fifth of February', 'tense', 1), ('In Pompeii, a banker', 'serious', -3), ('Then the town did', 'curious', -1), ('In the days before', 'tense', -1), ('Meanwhile, Rome had', 'curious', 0), ('Either way, after days', 'playful', -2), ('And far across the water', 'tense', 0)],
   sil=[('Then, on the fifth of February', None), ('Today, some scientists', None), ("That's the seventeenth", None), ('Because there was a cloud', None)], peak=[('Then, on the fifth of February', 'In Pompeii, a banker')]),
 3: dict(sec=[(0, 'curious', 0), ('A cloud rising', 'tense', 0), ('Pliny the Elder did', 'playful', -1), ('Then, as the admiral', 'tense', 0), ('Pliny launched', 'tense', 1), ('Then the ash began', 'tense', 1), ('Pomponianus was another', 'tense', 0), ('Because here', 'serious', -1), ('If you', 'curious', -2)],
   sil=[('A cloud rising', None), ('Remember that', None), ('Then he said the words', None), ('And the town right underneath', None)], peak=[('Then the ash began', 'Pomponianus was another')]),
 4: dict(sec=[(0, 'tense', -1), ('And now every family', 'tense', 0), ('Here', 'curious', 0), ('But roughly two thousand', 'serious', -3), ('Now look across', 'curious', -1), ('Meanwhile, at Stabiae', 'playful', -1), ('Outside, the ash', 'tense', 0), ('But hours earlier', 'tense', 1)],
   sil=[('Most of Pompeii ran', None), ('And then the roofs', None), ('He went to bed', None), ('But hours earlier', None)], peak=[('Next morning, in a darkness', 'That was the fourth')]),
 5: dict(sec=[(0, 'tense', 0), ('And this is the answer', 'curious', -1), ('The first surge', 'tense', 0), ('For a long time', 'curious', -2), ('Then, in nineteen eighty-two', 'tense', -1), ('They had probably', 'serious', -4), ('And across the bay', 'serious', -3), ('By about eight', 'serious', -6), ('That was the fifth', 'tense', -1)],
   sil=[('And it falls', None), ('The people of Pompeii and Herculaneum were not', None), ('And they were full of people', None), ('Then another', None), ('And then, silence', None)], peak=[('Then, in nineteen eighty-two', 'They had probably')]),
 6: dict(sec=[(0, 'tense', -1), ('And what did seventeen', 'playful', -1), ('At first light', 'tense', 0), ('Then the darkness came', 'tense', 1), ('He was wrong', 'curious', -1), ('It came from Stabiae', 'serious', -4), ("Rome's new emperor", 'curious', -1), ('But Pompeii itself', 'serious', -3), ('And then, in the fifteen', 'curious', 0)],
   sil=[('He was wrong', None), ('In his nephew', None), ('Fortune favours the brave, he had said', None)], peak=[('Then the darkness came', 'He was wrong')]),
 7: dict(sec=[(0, 'curious', -1), ('Then, by seventeen sixty-three', 'curious', 1), ('A hundred years later', 'serious', -2), ('And the drama', 'playful', -1), ('And at Herculaneum', 'curious', 0), ('Even now', 'serious', -2), ('So here', 'tense', 1), ('Twenty-five years later', 'curious', 1), ('His uncle went', 'serious', -2), ('If you want to see', 'curious', 0)],
   sil=[('Pompeii. Found at last', None), ('Porphyras', None), ('An eruption like this', None)], peak=[('So here', 'His uncle went')]),
}
def main(c):
    ph = json.load(open(f'{W}/ch{c}/phrases_shift.json')); D = ph[-1]['e'] + 1.3 + 0.5
    def T(pref, word=None):
        if isinstance(pref, (int, float)): return float(pref)
        for q in ph:
            if q['text'].startswith(pref):
                if word:
                    for w, tt in q['words']:
                        if w == word: return tt
                    print('WARN no word', pref, word); return q['s']
                return q['s']
        print('WARN no line', pref); return None
    P = PLAN[c]; n = int(D * SR); moods = sorted({m for _, m, _ in P['sec']}); tr = {}
    for m in moods:
        f = f'{W}/ch{c}/bed_{m}.wav'
        if not os.path.exists(f): subprocess.run(['python3', '/home/claude/shorts-autopilot/explainer/scripts/music_bed.py', f, str(int(D) + 2), '--mood', m, '--seed', str(c * 7 + len(m))], check=True, capture_output=True)
        a, sr = sf.read(f); a = a if a.ndim == 2 else np.stack([a, a], 1); a = a[:n] if len(a) >= n else np.pad(a, ((0, n - len(a)), (0, 0)))
        a = a / (np.sqrt(np.mean(a ** 2)) + 1e-9) * 0.05; tr[m] = a   # every mood at the same RMS (~ -26 dBFS)
    secs = [(T(p), m, g) for p, m, g in P['sec'] if T(p) is not None]; secs.sort()
    out = np.zeros((n, 2)); X = int(1.5 * SR)
    for i, (s0, m, g) in enumerate(secs):
        a = int(max(0, s0 - 0.75) * SR); b = int(min(D, secs[i + 1][0] + 0.75) * SR) if i + 1 < len(secs) else n
        env = np.ones(b - a)
        if i > 0: env[:X] = np.sin(np.linspace(0, np.pi / 2, X)) if X <= len(env) else 1
        if i + 1 < len(secs): env[-X:] = np.cos(np.linspace(0, np.pi / 2, X)) if X <= len(env) else 1
        out[a:b] += tr[m][a:b] * (env * 10 ** (g / 20))[:, None]
    tt = np.arange(n) / SR; gain = np.ones(n)
    for p, w in P['sil']:
        t0 = T(p, w) if w else T(p)
        if t0 is None: continue
        k = np.ones(n); k[(tt > t0 - 1.0) & (tt < t0 + 0.3)] = 0.03
        ramp = (tt >= t0 - 1.3) & (tt <= t0 - 1.0); k[ramp] = np.linspace(1, 0.03, ramp.sum()) if ramp.sum() else k[ramp]
        ramp = (tt >= t0 + 0.3) & (tt <= t0 + 0.8); k[ramp] = np.linspace(0.03, 1, ramp.sum()) if ramp.sum() else k[ramp]
        gain = np.minimum(gain, k)
    for p0, p1 in P['peak']:
        a = T(p0); b = T(p1) if p1 else D
        if a is None or b is None: continue
        k = np.ones(n); m = (tt >= a) & (tt <= b); k[m] = 10 ** (2.5 / 20); cs = np.concatenate([[0], np.cumsum(k)]); h = SR // 2; idx = np.arange(n); lo = np.clip(idx - h, 0, n); hi = np.clip(idx + h, 0, n); gain *= (cs[hi] - cs[lo]) / np.maximum(hi - lo, 1)
    out *= gain[:, None]; fi = int(0.8 * SR); out[:fi] *= np.linspace(0, 1, fi)[:, None]; out[-fi:] *= np.linspace(1, 0, fi)[:, None]
    sf.write(f'{W}/ch{c}/music.wav', out.astype(np.float32), SR); print(f'ch{c} music {D:.1f}s sections {len(secs)} sil {len(P["sil"])} peaks {len(P["peak"])}')
if __name__ == '__main__': main(int(sys.argv[1]))
