# fz.py N : freezedetect on chN/out/video.mp4 (qc settings) -> stretches mapped to pages
import subprocess, re, json, sys
c = sys.argv[1]; W = '/home/claude/xwork/20261223-alexander'
o = subprocess.run(['ffmpeg', '-nostdin', '-i', f'{W}/ch{c}/out/video.mp4', '-vf', 'scale=480:-2,freezedetect=n=0.002:d=0.5', '-f', 'null', '-'], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'freeze_start: ([\d.]+)', o)]; du = [float(x) for x in re.findall(r'freeze_duration: ([\d.]+)', o)]
D = float(re.findall(r'time=(\d+):(\d+):([\d.]+)', o)[-1][2]) + 60 * float(re.findall(r'time=(\d+):(\d+):([\d.]+)', o)[-1][1])
import glob
html = open(f'{W}/ch{c}/strokes.json').read() if False else None
print(f'ch{c} frozen {sum(du):.1f}s of {D:.0f}s ({100*sum(du)/D:.1f}%)', ' '.join(f'{s:.1f}({d:.2f})' for s, d in zip(st, du)))
json.dump(list(zip(st, du)), open(f'{W}/ch{c}/fz.json', 'w'))
