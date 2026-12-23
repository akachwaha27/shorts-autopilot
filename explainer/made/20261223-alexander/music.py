# music.py chN : emotion-following music for one chapter -> chN/music.wav (48 kHz stereo). Sections follow emotion.md.
import json, os, subprocess, sys
import numpy as np, soundfile as sf
W = '/home/claude/xwork/20261223-alexander'; SR = 48000
PLAN = {
 1: dict(sec=[(0, 'tense', 0), ('Because first you', 'curious', 0), ('Macedonia, around', 'curious', -1), ('Olympias told', 'playful', -2), ('Which brings us', 'tense', 0), ('So he turned', 'curious', 1), ('Philip, the story goes', 'curious', 1), ('Philip wanted the boy', 'serious', -2), ('At eighteen', 'tense', 0), ('And then, in three thirty seven', 'playful', -1), ('Alexander threw', 'tense', 1), ('He left that night', 'serious', -3), ('And within a year', 'tense', 0)],
   sil=[('What if he didn', None), ('The horse was afraid', None), ('Legitimate.', None), ('And within a year', 'dead')], peak=[('My son, find', 'A horse, and five')]),
 2: dict(sec=[(0, 'curious', -1), ('Yes. Another', 'playful', -1), ('At dawn the guests', 'tense', 0), ('Philip is dead', 'serious', -3), ('At twenty years old', 'tense', 0), ('In three thirty five', 'serious', -3), ('Then, a very strange', 'playful', -1), ('If I were not', 'curious', 0), ('Spring, three thirty four', 'tense', 0), ('As his ship reaches', 'curious', 1), ('And a few weeks later', 'tense', 1)],
   sil=[('And one of his', None), ('Alexander is dead.', None), ('Yes, said Diogenes', None), ('And they aimed', None)], peak=[('At dawn the guests', 'Philip is dead')]),
 3: dict(sec=[(0, 'tense', 0), ('Remember Cleitus', 'serious', -2), ('Spring, three thirty three', 'curious', 0), ('Then, most writers', 'playful', -1), ('And Darius the Third', 'tense', 0), ('In the Persian camp', 'serious', -3), ('Hephaestion is the taller', 'playful', -2), ('Months later, Darius', 'curious', 0), ('So would I', 'curious', 1), ('And on an island', 'tense', 0)],
   sil=[('It splits his helmet', None), ('And Darius turns his', None), ("Don't worry", None), ('So would I', None)], peak=[('Alexander doesn', 'Black Cleitus')]),
 4: dict(sec=[(0, 'curious', 0), ('And Alexander decides', 'tense', 0), ('The ending is brutal', 'serious', -4), ('And the causeway', 'curious', -1), ('Then, Egypt.', 'playful', 0), ('No, say his seers', 'curious', 1), ('Then Alexander does something', 'tense', -1), ('What else the oracle', 'serious', -1), ('Meanwhile, Darius has', 'tense', 0)],
   sil=[('And Alexander decides', None), ('And then the birds', None), ('O son of Zeus', None)], peak=[('Then come ships', 'The ending is brutal')]),
 5: dict(sec=[(0, 'tense', -1), ('And on the morning', 'playful', -1), ('The first of October', 'tense', 0), ('The Persian Empire, more', 'curious', 1), ('Then, in three thirty', 'tense', -1), ('In July three thirty', 'serious', -4), ('Domino number five', 'tense', 0)],
   sil=[('A lunar eclipse', None), ('Until a gap opens', None), ('And for the second', None), ('He takes off his', None)], peak=[('Until a gap opens', 'Or, as a Babylonian')]),
 6: dict(sec=[(0, 'curious', -1), ('Then it gets darker', 'tense', -1), ('Three twenty eight', 'tense', 0), ('Then he tries', 'serious', -5), ('And then, India', 'tense', 0), ('Like a king', 'curious', 0), ('But soon after, Bucephalus', 'serious', -3), ('He also named', 'playful', -2), ('At the river Hyphasis', 'tense', 0), ('Not because an enemy', 'serious', -2), ('He had chosen', 'tense', 0)],
   sil=[('Alexander grabs a spear', None), ('Like a king', None), ('Nobody comes', None), ('It would be worse', None)], peak=[('A banquet', 'Alexander grabs a spear')]),
 7: dict(sec=[(0, 'tense', 0), ('Then comes the Gedrosian', 'serious', -2), ('Then, Susa', 'curious', 0), ('Then, in October', 'serious', -5), ('Spring, three twenty three', 'tense', -1), ('So now, that room', 'tense', 1), ('Other scholars', 'curious', -1), ('Yes. They stole', 'playful', -1), ('After the year', 'serious', -2), ('So, how did he', 'tense', 1), ('His wife Roxana', 'serious', -2), ('He built it in', 'curious', 0), ('If you want', 'curious', 0)],
   sil=[('And he jumps down', None), ('To the strongest.', None), ('If she', None), ('Just a ring', 'strongest')], peak=[('So now, that room', 'Other scholars'), ('A boy tames', 'His wife Roxana')]),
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
