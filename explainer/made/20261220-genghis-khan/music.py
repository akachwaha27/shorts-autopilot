# music.py chN : emotion-following music for one chapter -> chN/music.wav (48 kHz stereo)
# sections follow emotion.md: each section = a music_bed.py mood, 1.5 s equal-power crossfades, a gain;
# SIL = music drops to silence ~1 s before a reveal word and comes back 0.3 s after it; PEAK = +2.5 dB swell.
import json, os, subprocess, sys
import numpy as np, soundfile as sf
W = '/home/claude/xwork/20261220-genghis-khan'; SR = 48000
PLAN = {
 1: dict(sec=[(0, 'playful', 0), ('And one day, a suspicious', 'tense', 0), ("So here's the question", 'tense', 1), ('To find it, we start', 'curious', 0), ('On the ride home', 'tense', -1), ('He makes it home', 'serious', -3), ('And his own kinsmen', 'serious', -1), ('Then, one day, Temujin', 'tense', 0), ("They don't listen.", 'serious', -3), ('Then the Tayichiud', 'tense', 0), ('Then they give him a horse', 'curious', 0), ('And he would never, ever', 'tense', 0)],
   sil=[('They recognise him.', 'poison'), ('They leave.', None), ('And he says nothing.', None)], peak=[('A man from the clan walks', 'And he says nothing.')]),
 2: dict(sec=[(0, 'curious', 0), ('But soon after the wedding', 'tense', 0), ('Together they smash', 'curious', 0), ('Soon after, she gives', 'serious', -2), ('But Temujin is doing', 'curious', 0), ('The brothers become rivals', 'tense', 0), ('Then, for about ten years', 'serious', -2), ('In twelve oh one', 'tense', 0), ('Temujin makes him an officer', 'curious', 0), ('In twelve oh three', 'tense', 0), ('The two blood brothers meet', 'serious', -3), ('And in twelve oh six', 'curious', 1), ('One odd thing', 'playful', 0), ('Now he had a huge', 'tense', 0)],
   sil=[('Temujin makes him an officer', None), ('Genghis Khan.', None)], peak=[('And in twelve oh six', 'Nobody is sure')]),
 3: dict(sec=[(0, 'curious', 0), ('Their bows were short', 'curious', 0), ('And that made possible', 'tense', 0), ('It worked again', 'curious', 0), ('And the first big target', 'tense', 0), ('The Mongols sacked it', 'serious', -2), ("Here's the strange part", 'curious', 0), ('So in twelve eighteen', 'curious', 0), ('Their first stop', 'tense', 1)],
   sil=[('Their first stop', 'otrar'), ('The Mongols sacked it', None)], peak=[('Their first stop', None)]),
 4: dict(sec=[(0, 'tense', 0), ('But Inalchuq had', 'serious', -2), ('Historians still argue', 'tense', 0), ('The Shah reportedly', 'tense', 0), ('But by then, Genghis', 'tense', 1), ('A later chronicle', 'serious', -1), ('The Shah fled', 'tense', 0), ('He died on a small', 'serious', -3), ('His son, Jalal', 'tense', 1), ('How many died', 'serious', -3), ('Meanwhile, two generals', 'tense', 0)],
   sil=[('He decided they were spies.', 'spies'), ('From the wrong direction.', None), ('They had found Europe.', 'europe')], peak=[('That was the moment', 'The Shah reportedly'), ('So Jalal', 'The story goes')]),
 5: dict(sec=[(0, 'serious', 0), ('Fall. Fever.', 'playful', -1), ('His body was carried', 'serious', -1), ("What's real is this", 'tense', 0), ('But a dead khan', 'tense', 0), ('So Genghis chose', 'curious', 0), ('A tree made of silver', 'playful', 0), ('But back to Ogedei', 'playful', 0), ("It's a funny story", 'tense', 0)],
   sil=[('Eight hundred years later', 'never'), ('Then he ordered new cups', 'twice'), ('He was sending the Mongols west.', 'west')], peak=[('Eight hundred years later', 'But a dead khan'), ('A tree made of silver', 'At the top')]),
 6: dict(sec=[(0, 'playful', 0), ('In the twelve thirties', 'tense', 0), ('Two days later', 'tense', 1), ('Mongol raiders were soon', 'tense', 0), ("Here's what Europe", 'serious', -2), ('Historians argue', 'curious', -1), ("Europe wasn't saved", 'playful', 0), ('After years of family', 'curious', 0), ('The caliph refused', 'tense', 0), ('On the tenth of February', 'serious', -3), ('Next on the list', 'tense', 0), ('But then a domino', 'tense', 0), ('On the third of September', 'tense', 1), ('A Mongol army had been beaten', 'serious', -1), ('Because the next khan', 'tense', 0)],
   sil=[('And left.', None), ('Those cups.', None), ('The feigned retreat. The Mongols', None)], peak=[('Two days later', 'Mongol raiders were soon'), ('Straight into the main Mamluk', 'At the crisis')]),
 7: dict(sec=[(0, 'curious', 0), ('Japan.', 'tense', 0), ('Kublai sent envoys', 'serious', -2), ('Then the Japanese built', 'tense', 0), ('And then, in August', 'tense', 2), ('Somewhere between half', 'serious', -3), ('Divers off the island', 'curious', -1), ('Kublai died', 'serious', -2), ("So, let's answer", 'tense', 0), ("It wasn't one army", 'serious', 0), ('Now, watch the dominoes', 'tense', 1), ('All from a boy', 'curious', 1), ('Today, Mongolia', 'playful', 0)],
   sil=[('And then, in August, a typhoon', 'typhoon'), ('All from a boy', None)], peak=[('And then, in August', 'Somewhere between half'), ('Now, watch the dominoes', 'All from a boy')]),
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
