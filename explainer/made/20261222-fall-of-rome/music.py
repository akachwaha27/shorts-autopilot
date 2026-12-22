# music.py chN : emotion-following music for one chapter -> chN/music.wav (48 kHz stereo). Sections follow emotion.md.
import json, os, subprocess, sys
import numpy as np, soundfile as sf
W = '/home/claude/xwork/20261222-fall-of-rome'; SR = 48000
PLAN = {
 1: dict(sec=[(0, 'tense', 0), ("He wasn't talking", 'playful', -1), ("That's the story", 'curious', -1), ('But the city really', 'serious', -1), ('So how does that happen', 'tense', 0), ('To find the first push', 'curious', 0), ('Now jump forward', 'tense', 0), ('And they kill him', 'serious', -4), ('Then they do something', 'playful', 0), ('He gets sixty six days', 'serious', -2), ('Far away, the frontier', 'tense', 0), ('His last words', 'serious', -4), ('Severus takes the throne', 'tense', 0), ('And very soon', 'tense', 1)],
   sil=[("He wasn't talking", None), ('And they kill him', None), ('Sold', None), ('"But what evil', None)], peak=[('They put the Roman Empire', 'Didius Julianus now rules')]),
 2: dict(sec=[(0, 'curious', 0), ('So the emperors did', 'playful', -1), ('From the year two thirty five', 'tense', 0), ('In the year two sixty', 'tense', 1), ('But Valerian never came home', 'serious', -4), ('And now the empire cracks', 'tense', 0), ('Then a tough soldier', 'curious', 1), ('Remember how Rome', 'tense', 1), ('And Aurelian? Five years', 'serious', -2), ('What it got was', 'playful', -1)],
   sil=[('About five percent silver', None), ('Roman writers say it was a trap', None), ('Rome is scared', None)], peak=[('Remember how Rome', 'Rome is scared')]),
 3: dict(sec=[(0, 'curious', 0), ('Then Diocletian goes after', 'playful', 0), ('And then, in the year three oh five', 'serious', -2), ("Diocletian's answer", 'playful', 0), ('Without him, the rule', 'tense', 0), ('Constantine.', 'curious', 1), ('And then he makes the decision', 'tense', 0), ('In three thirty', 'curious', 1), ('And the western half', 'serious', -2), ('Meanwhile, far beyond', 'tense', 0)],
   sil=[('It fails.', None), ('He retires.', None), ('Constantine.', None)], peak=[('In three thirty', "That's domino number three")]),
 4: dict(sec=[(0, 'tense', -1), ('And Valens says yes', 'curious', -1), ('The crossing is chaos', 'tense', 0), ('The historian Ammianus', 'serious', -5), ('Then, at a dinner', 'tense', 0), ('So in three seventy eight', 'tense', 1), ('By nightfall', 'serious', -4), ('Domino number four', 'tense', 0), ('So in three eighty two', 'serious', -2), ('But among those Gothic', 'tense', 0)],
   sil=[('The Huns.', None), ('He doesn', None), ('By nightfall', None), ('His name is Alaric', None)], peak=[('And while the Romans are still', 'By nightfall')]),
 5: dict(sec=[(0, 'serious', -1), ('Yes. The chicken guy', 'playful', -1), ('Little Honorius', 'curious', 0), ('Then, on the last night', 'tense', 0), ('Honorius, by now', 'curious', -1), ('And in the summer', 'tense', 0), ('Honorius has him arrested', 'serious', -3), ('And Alaric marches', 'tense', 1), ('Five thousand pounds', 'playful', 0), ('The treasury doesn', 'serious', -3), ('Alaric takes the ransom', 'tense', 0), ('No foreign enemy', 'serious', -3), ('And in Ravenna', 'playful', -2), ('Alaric didn', 'serious', -2), ('Domino number five', 'tense', 0)],
   sil=[('Honorius has him arrested', None), ('And three thousand pounds of pepper', None), ('The Goths walk in', None), ('Rome has perished', None)], peak=[('So in four ten', 'The Goths walk in')]),
 6: dict(sec=[(0, 'curious', 0), ('And then, on the nineteenth', 'tense', 0), ('And now the Huns', 'tense', 1), ('Aetius builds an alliance', 'curious', 1), ('The next year', 'tense', 0), ('The next morning', 'serious', -3), ('So the West has survived', 'curious', -2), ('Then the emperor Valentinian', 'tense', 0), ('And he kills Aetius', 'serious', -4), ('Six months later', 'tense', 0), ('Domino number six', 'serious', -1)],
   sil=[('Attila.', None), ('And he kills Aetius', None), ('You have cut off', None)], peak=[('In September four fifty four', 'And he kills Aetius')]),
 7: dict(sec=[(0, 'playful', -1), ('In four seventy five', 'tense', 0), ('People nicknamed him', 'playful', -1), ('Now the army in Italy', 'tense', 0), ('No last stand', 'serious', -3), ('And then Odoacer does', 'curious', 0), ('Meanwhile, Constantinople', 'curious', 0), ('So, how does one', 'tense', 0), ('Watch the dominoes', 'tense', 2), ('Almost none of those', 'serious', -2), ('And the emperor with the chicken', 'playful', -1), ('If you want to see', 'curious', 0)],
   sil=[('And then they come for the emperor', None), ('Almost none of those', None), ('Nobody wrote down', None)], peak=[('Watch the dominoes', 'Almost none of those')]),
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
