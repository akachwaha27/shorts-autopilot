# sheets.py : review sheets from the chapter files: every 6 s (rev/t6_chN.jpg) and both sides of every page cut (rev/cut_chN_k.jpg)
import json, subprocess, os
from PIL import Image, ImageDraw
W = '/home/claude/xwork/20261223-alexander'; os.makedirs(W + '/rev/fr', exist_ok=True)
def grab(c, ts, tag):
    out = []
    for t in ts:
        f = f'{W}/rev/fr/{c}_{tag}_{t:.2f}.jpg'
        if not os.path.exists(f): subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-ss', f'{t:.2f}', '-i', f'{W}/ch{c}/final.mp4', '-frames:v', '1', '-vf', 'scale=384:216', '-y', f])
        out.append((t, f))
    return out
def sheet(items, path, cols=6):
    w, h = 384, 216; im = Image.new('RGB', (w * cols, h * ((len(items) + cols - 1) // cols)), 'black')
    for i, (t, f) in enumerate(items):
        if os.path.exists(f): a = Image.open(f); ImageDraw.Draw(a).text((4, 2), f'{t:.1f}', fill=(255, 0, 0)); im.paste(a, (i % cols * w, i // cols * h))
    im.save(path, quality=85)
for c in range(1, 8):
    D = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{W}/ch{c}/final.mp4'], capture_output=True, text=True).stdout)
    sheet(grab(c, [x * 6 + 0.0 for x in range(int(D // 6) + 1)], 't6'), f'{W}/rev/t6_ch{c}.jpg')
    st = json.load(open(f'{W}/ch{c}/strokes.json'))['strokes']; sc = {}
    for s in st: sc.setdefault(s['scene'], [1e9, 0]); sc[s['scene']][0] = min(sc[s['scene']][0], s['start']); sc[s['scene']][1] = max(sc[s['scene']][1], s['end'])
    import re
    html = open(f'{W}/ch{c}/out.render.html').read()
    ts = []
    for k, (a, b) in sorted(sc.items()):
        pass
    # page bounds from BEATS via node is slow; use phrases-free approach: BEATS are saved by ptest? fall back to stroke spans
    spans = sorted(sc.values()); cuts = []
    for a, b in spans: cuts += [max(0, a - 0.12), a + 0.5]
    items = grab(c, cuts, 'cut')
    for k in range(0, len(items), 48): sheet(items[k:k + 48], f'{W}/rev/cut_ch{c}_{k // 48}.jpg', 8)
    print(c, len(cuts))
