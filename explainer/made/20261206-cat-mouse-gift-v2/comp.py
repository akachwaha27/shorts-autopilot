#!/usr/bin/env python3
"""Composite: nearest-neighbour upscale of the 360x640 Blender frames to 1080x1920, 2D pop-ups at the projected
anchors, word-synced captions (Fredoka 700, yellow, black stroke, 66% height) and the 1.5 s hook text; pipes to ffmpeg.
usage: python3 comp.py <frames dir> <out.mp4> [--dump f1,f2,... <dir>]"""
import glob
import json
import math
import os
import re
import subprocess
import sys

from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 30
HERE = os.path.dirname(os.path.abspath(__file__))
FB = os.path.join(HERE, "fonts", "fredoka-latin-700-normal.ttf")
fnt = lambda px: ImageFont.truetype(FB, int(px))  # noqa: E731
YEL, BLK = "#FFE600", "#000000"
bubble_img = Image.open(os.path.join(HERE, "bubble.png")).convert("RGBA")
bubble_img = bubble_img.crop(bubble_img.getbbox())


def chunks():
    """1-3 word caption chunks with start/end times from phrases.json."""
    P = json.load(open(os.path.join(HERE, "phrases.json")))
    out = []
    for p in P:
        toks = p["text"].split()
        cur, t0 = [], None
        for tok, (_, wt) in zip(toks, p["words"]):
            if t0 is None:
                t0 = wt
            cur.append(tok)
            txt = " ".join(cur)
            if len(cur) >= 3 or len(txt) >= 11 or re.search(r"[.,!?]$", tok) or tok.endswith("..."):
                out.append([t0, txt])
                cur, t0 = [], None
        if cur:
            out.append([t0, " ".join(cur)])
        out.append([p["e"] + 0.12, None])
    res = []
    for i, (t0, txt) in enumerate(out):
        if txt is None:
            continue
        t1 = out[i + 1][0] if i + 1 < len(out) else t0 + 1
        txt = re.sub(r"[.,]+$", "", txt).upper()
        res.append((t0 - 0.04, max(t1 - 0.04, t0 + 0.2), txt))
    return res


CH = chunks()


def text_c(d, xy, s, size, fill=YEL, stroke=10, sfill=BLK, anchor="mm"):
    d.text(xy, s, font=fnt(size), fill=fill, stroke_width=int(stroke), stroke_fill=sfill, anchor=anchor)


def star(d, cx, cy, r, n=10, inner=0.55, rot=0.0, fill=YEL, outline=BLK, width=8):
    pts = []
    for i in range(n * 2):
        a = rot + i * math.pi / n
        rr = r if i % 2 == 0 else r * inner
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    d.polygon(pts, fill=fill, outline=outline, width=width)


def sparkle(d, cx, cy, r, fill="#FFFFFF"):
    star(d, cx, cy, r, n=4, inner=0.22, rot=0, fill=fill, outline=BLK, width=4)


def pop(ph, dur=0.12):
    """Scale bounce for pop-ups."""
    if ph <= 0:
        return 0.0
    u = min(1, ph / dur)
    return u * 1.25 if ph < dur else 1.0 + 0.25 * max(0, 1 - (ph - dur) / 0.1)


def draw_overlays(im, a, t):
    d = ImageDraw.Draw(im)
    for o in a["ov"]:
        k = o["k"]
        x, y = o.get("x", 0.5) * W, o.get("y", 0.5) * H
        ph = o.get("ph", 0)
        if k == "hook":
            text_c(d, (W / 2, 250), "WHY THE", 150, fill="#FFFFFF", stroke=14)
            text_c(d, (W / 2, 410), "MOUSE?!", 190, fill=YEL, stroke=16)
        elif k == "zzz":
            for i in range(3):
                u = (ph * 0.6 + i / 3) % 1
                text_c(d, (x + 60 + u * 170, y - 40 - u * 230 + 14 * math.sin(ph * 5 + i)), "Z", 50 + u * 70, fill="#FFFFFF", stroke=8, sfill="#2B3A67")
        elif k == "q":
            s = pop(ph - 0.15)
            if s > 0:
                x = min(x, W - 110)
                text_c(d, (x + 12 * math.sin(ph * 9), max(170, y - 60)), "?", 210 * s, fill="#FFFFFF", stroke=14)
        elif k == "ex":
            s = pop(ph) * o.get("s", 1)
            if s > 0:
                text_c(d, (x + 10 * math.sin(ph * 40), max(180, y - 40)), "!", 260 * s, fill="#FF3B30", stroke=16, sfill="#FFFFFF")
        elif k == "pow":
            if ph < 0.45:
                s = pop(ph, 0.08)
                star(d, x, y, 150 * s, n=9, inner=0.55, rot=ph * 3)
                star(d, x, y, 80 * s, n=9, inner=0.55, rot=ph * 3 + 0.3, fill="#FFFFFF", outline="#FF8A00", width=6)
        elif k == "stars":
            for i in range(3):
                a_ = ph * 6 + i * 2.094
                star(d, x + 150 * math.cos(a_), y - 30 + 40 * math.sin(a_), 38, n=5, inner=0.45, rot=a_, width=5)
        elif k == "tears":
            for sx in (-1, 1):
                for i in range(4):
                    u = (ph * 1.8 + i / 4) % 1
                    px, py = x + sx * (70 + u * 200), y - 40 - 200 * math.sin(u * math.pi) + 120 * u
                    r = 26 * (1 - u * 0.4)
                    d.ellipse([px - r, py - r, px + r, py + r * 1.3], fill="#4FC3F7", outline="#0B4F8A", width=5)
        elif k == "sweat":
            u = min(1, ph / 0.7)
            px, py = x + 170, y - 60 + 150 * u
            d.polygon([(px, py - 60), (px - 34, py + 10), (px + 34, py + 10)], fill="#4FC3F7", outline="#0B4F8A")
            d.ellipse([px - 36, py - 22, px + 36, py + 46], fill="#4FC3F7", outline="#0B4F8A", width=5)
            d.ellipse([px - 18, py - 2, px - 2, py + 16], fill="#FFFFFF")
        elif k == "glint":
            r = 70 * abs(math.sin(ph * 6))
            if ph > 0.3:
                sparkle(d, x, y, 20 + r)
        elif k == "sparkle":
            for i in range(5):
                a_ = i * 1.257 + ph * 2
                r = 150 + 30 * math.sin(ph * 8 + i)
                sparkle(d, x + r * math.cos(a_), y + r * 0.7 * math.sin(a_) - 40, 34 + 14 * math.sin(ph * 10 + i * 2), fill="#FFF7B0")
        elif k == "bubble":
            s = pop(ph - 0.3, 0.14)
            for i, (dx, dy, r) in enumerate(((60, -70, 20), (110, -130, 32))):
                if ph > 0.12 + i * 0.08:
                    d.ellipse([x + dx - r, y + dy - r, x + dx + r, y + dy + r], fill="#FFFFFF", outline=BLK, width=6)
            if s > 0:
                cx, cy, rx, ry = min(W - 290, x + 230), max(330, y - 330), 260 * s, 210 * s
                for dx, dy, k2 in ((-0.55, 0.2, 0.62), (0.55, 0.25, 0.6), (-0.3, -0.45, 0.62), (0.32, -0.42, 0.66), (0, 0.5, 0.6)):
                    r = rx * k2
                    d.ellipse([cx + dx * rx - r - 7, cy + dy * ry - r - 7, cx + dx * rx + r + 7, cy + dy * ry + r + 7], fill=BLK)
                d.ellipse([cx - rx - 7, cy - ry - 7, cx + rx + 7, cy + ry + 7], fill=BLK)
                for dx, dy, k2 in ((-0.55, 0.2, 0.62), (0.55, 0.25, 0.6), (-0.3, -0.45, 0.62), (0.32, -0.42, 0.66), (0, 0.5, 0.6)):
                    r = rx * k2
                    d.ellipse([cx + dx * rx - r, cy + dy * ry - r, cx + dx * rx + r, cy + dy * ry + r], fill="#FFFFFF")
                d.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill="#FFFFFF")
                n = int(340 * s)
                m = max(1, int(n * bubble_img.width / bubble_img.height))
                b = bubble_img.resize((m, n), Image.NEAREST)
                bob = int(8 * math.sin(ph * 7))
                im.paste(b, (int(cx - m / 2), int(cy - n / 2) + bob), b)


def draw_caption(im, t):
    for t0, t1, txt in CH:
        if t0 <= t < t1:
            d = ImageDraw.Draw(im)
            size = 100
            while d.textlength(txt, font=fnt(size)) > W - 140:
                size -= 4
            k = 1.14 if t - t0 < 0.034 else (1.06 if t - t0 < 0.067 else 1.0)
            text_c(d, (W / 2, 0.66 * H), txt, size * k, stroke=11)
            return txt
    return None


def compose(path, a, f):
    im = Image.open(path).convert("RGB").resize((W, H), Image.NEAREST)
    t = f / FPS
    draw_overlays(im, a, t)
    draw_caption(im, t)
    return im


def main():
    fd, out = sys.argv[1], sys.argv[2]
    A = {}
    for j in glob.glob(os.path.join(fd, "anchors_*.json")):
        A.update({int(k): v for k, v in json.load(open(j)).items()})
    frames = sorted(A)
    if "--dump" in sys.argv:
        i = sys.argv.index("--dump")
        os.makedirs(sys.argv[i + 2], exist_ok=True)
        want = frames if sys.argv[i + 1] == "all" else [int(x) for x in sys.argv[i + 1].split(",")]
        for f in want:
            compose(os.path.join(fd, "f%04d.png" % f), A[f], f).save(os.path.join(sys.argv[i + 2], "c%04d.jpg" % f), quality=90)
        return
    assert frames == list(range(len(frames))), "missing frames"
    p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
                          "-i", "-", "-c:v", "libx264", "-crf", "20", "-preset", "medium", "-pix_fmt", "yuv420p", "-r", str(FPS), out], stdin=subprocess.PIPE)
    for f in frames:
        im = compose(os.path.join(fd, "f%04d.png" % f), A[f], f)
        if f == 0:
            im.save(os.path.join(HERE, "thumbnail.jpg"), quality=92)
        p.stdin.write(im.tobytes())
    p.stdin.close()
    p.wait()
    print("wrote", out, len(frames), "frames")


if __name__ == "__main__":
    main()
