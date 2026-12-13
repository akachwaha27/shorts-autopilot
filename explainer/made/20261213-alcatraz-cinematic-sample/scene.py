"""THE ALCATRAZ ESCAPE (Zorbly sample, about 61 s). One camera over one cork wall:
a drawn Bay map in the middle; the cell and the three silhouettes to its left; the plan above it; the
evidence and the case file to its right. Every print is an illustration drawn in code (labelled).
VERT=1 renders the 9:16 Short from the same wall: close shots zoom in by ZV (the engine keeps frame width),
wide shots (zoom < 0.3) stay as they are so the whole wall still fits across.
"""
import json
import os
from pathlib import Path
from engine import (HILITE, BigText, Counter, Film, PaperDoc, PenMark, Print, Route, Stamp, StringLine, XMarker)

ZV = 1.6 if os.environ.get("VERT") else 1.0
FRAC = json.loads((Path(__file__).parent / "mapfrac.json").read_text())
LBL = dict(size=1.7, label_size=115)


def build_film(doc):
    L, E, W = doc.L, doc.E, doc.W
    film = Film(doc.duration, fps=30, look="wall")
    cue = film.cue

    def zz(z):
        return z * ZV if z >= 0.3 else z

    def cam(t, x, y, z, r=0.0):
        film.cam(t, x, y, zz(z), r)

    def foc(t, x, y, rad, s=0.55):
        film.focus(t, x, y, rad * z_hint / zz(z_hint) if False else rad / (ZV if rad < 6000 else 1.0), s)

    z_hint = 1.0
    # ---- the map print in the middle
    mp = film.add(Print("P09", 0, 0, 5600, rot=0.6, t_in=-0.8, pin=True))
    alc, angel, beach = (doc.on(mp, *FRAC[k]) for k in ("Alcatraz", "Angel Island", "Cronkhite Beach"))

    # ============ COLD OPEN (1-4): the bed check
    AX, AY = -8400, -500
    film.add(BigText("JUNE 12, 1962", AX, AY - 3200, 560, -0.8, t_out=L(3), bar=HILITE, bar_h=0.92, rgb=(30, 26, 22), shadow=False))
    cell = film.add(Print("P01", AX, AY, 3600, rot=-1.0, t_in=-0.8, label="ILLUSTRATION", label_t=W(2, "bunks")))
    film.add(XMarker(*alc, "ALCATRAZ", t_in=W(1, "Alcatraz") - 0.1, side="right", **LBL))
    film.add(StringLine((AX + 1600, AY - 1200), alc, t_in=W(1, "Alcatraz") + 0.1, dur=0.8, sag=0.04, width=16, persist=True))
    hx, hy = doc.on(cell, 0.24, 0.40)
    film.add(PenMark("ellipse", hx, hy, 860, 780, t_in=W(3, "heads") - 0.2, dur=0.5, width=24, seed=3))
    film.add(Stamp("DUMMY", hx + 700, hy + 650, size=330, rot=-10, t_in=W(3, "hair") - 0.05))
    SY = AY + 4300
    for k, (key, name, word) in enumerate([("P02", "FRANK MORRIS", "Frank"), ("P03", "JOHN ANGLIN", "John"), ("P04", "CLARENCE ANGLIN", "Clarence")]):
        film.add(Print(key, AX - 3900 + 3900 * k, SY, 2000, rot=(-2, 1.5, -1)[k], t_in=W(4, word) - 0.15, label=name, label_t=W(4, word)))
    film.add(Stamp("ESCAPED", AX, SY + 100, size=480, rot=-6, t_in=W(4, "gone") - 0.05))
    cue("boom", W(4, "gone"), 0.5)

    cam(0.0, AX, AY - 2300, 0.72, -0.8)
    cam(W(1, "bed") - 0.2, AX + 200, AY - 2100, 0.7, -0.4)
    cam(W(1, "Alcatraz") + 0.35, (AX + alc[0]) / 2, -400, 0.26, 0.0)        # pull back: string to the island
    cam(L(2) + 0.5, AX, AY, 0.78, -0.5)
    cam(E(2), AX - 150, AY - 150, 0.88, -0.3)
    cam(W(3, "heads") + 0.1, hx + 250, hy + 200, 1.25, 0.3)
    cam(E(3) + 0.2, hx + 350, hy + 300, 1.1, 0.5)
    cam(W(4, "Frank") + 0.2, AX - 2800, SY, 0.6, 0.0)
    cam(W(4, "Clarence") + 0.3, AX + 1200, SY, 0.55, 0.2)
    cam(E(4) + 0.4, AX, SY - 200, 0.42, 0.0)
    foc(0.0, AX, AY - 2000, 2400, 0.5)
    foc(W(1, "Alcatraz") + 0.2, (AX + alc[0]) / 2, -400, 9000, 0.22)
    foc(L(2) + 0.4, AX, AY, 2500, 0.55)
    foc(W(3, "heads"), hx, hy, 1200, 0.62)
    foc(W(4, "Frank"), AX, SY, 5200, 0.42)

    # ============ THE PLAN (5-8)
    PY = -7400
    cue("riser", L(5) - 1.0, 0.45, dur=1.0)
    film.add(BigText("DECEMBER 1961", 0, PY - 3200, 520, L(5) + 0.2, bar=HILITE, bar_h=0.92, rgb=(30, 26, 22), shadow=False))
    film.add(StringLine((AX + 1200, AY - 1700), (-6200, PY + 1500), t_in=L(5) + 0.1, dur=0.8, sag=0.03, width=16))
    film.add(Print("P05", -6200, PY, 3000, rot=1.2, t_in=W(6, "drill") - 0.15, label="HOMEMADE DRILL", label_t=W(6, "motor")))
    film.add(Print("P06", 0, PY, 3300, rot=-1.4, t_in=W(7, "raft") - 0.15, label="RAINCOAT RAFT", label_t=W(7, "raft") + 0.3))
    film.add(Counter(0, PY + 2950, 640, 50, W(7, "fifty") - 0.15, dur=0.9, suffix="+", caption="RAINCOATS"))
    film.add(Print("P07", 6200, PY, 2500, rot=2.0, t_in=W(8, "fourth") - 0.15, label="ALLEN WEST'S VENT", label_t=W(8, "West")))
    film.add(Stamp("LEFT BEHIND", 6200, PY + 250, size=320, rot=8, t_in=W(8, "time") - 0.1))

    cam(L(5) + 0.1, -2500, PY - 2000, 0.42, 0.0)
    cam(W(5, "December") + 0.3, -1200, PY - 2400, 0.5, 0.0)
    cam(W(6, "drill") + 0.2, -6200, PY, 0.82, 0.6)
    cam(E(6), -6100, PY + 150, 0.9, 0.8)
    cam(W(7, "raft") + 0.2, 0, PY + 300, 0.72, -0.4)
    cam(W(7, "fifty") + 0.4, 0, PY + 1500, 0.7, -0.2)
    cam(W(8, "fourth") + 0.2, 6200, PY, 0.82, 0.5)
    cam(W(8, "time"), 6250, PY + 150, 0.95, 0.7)
    foc(L(5) + 0.5, -2500, PY - 2000, 4200, 0.4)
    foc(W(6, "drill"), -6200, PY, 2100, 0.6)
    foc(W(7, "raft"), 0, PY + 700, 2500, 0.55)
    foc(W(8, "fourth"), 6200, PY, 2000, 0.6)

    # ============ THE BAY (9-11)
    cue("riser", L(9) - 1.0, 0.45, dur=1.0)
    film.add(XMarker(*angel, "ANGEL ISLAND", t_in=W(9, "Angel") - 0.1, side="left", **LBL))
    film.add(Route(alc, angel, t_in=W(9, "mile") - 0.6, dur=1.2, bend=-0.35, width=40))
    film.add(BigText("1+ MILE", alc[0] + 1500, alc[1] - 900, 300, W(9, "mile"), rgb=(250, 246, 238)))
    EX = 8800
    film.add(PaperDoc(EX, -1300, 2400, 3000, rot=-1.5, t_in=L(10) - 0.3, rows=14,
                      header=(("RECOVERED FROM THE BAY", 115, "cond"), ("RECREATION", 66, "mono"))))
    film.add(Print("P08", EX, 3500, 2600, rot=1.6, t_in=L(11) - 0.2, label="CRONKHITE BEACH", label_t=W(11, "beach")))
    film.add(XMarker(*beach, "CRONKHITE BEACH", t_in=W(11, "beach") - 0.2, side="left", **LBL))
    film.add(StringLine(beach, (EX - 1300, 2500), t_in=W(11, "beach"), dur=0.8, sag=0.05, width=14))

    cam(L(9) + 0.4, alc[0] - 200, alc[1] - 500, 0.62, 0.0)
    cam(W(9, "mile") + 0.5, (alc[0] + angel[0]) / 2 + 400, (alc[1] + angel[1]) / 2, 0.9, 0.2)
    cam(E(9), (alc[0] + angel[0]) / 2 + 400, (alc[1] + angel[1]) / 2 + 100, 0.85, 0.0)
    cam(L(10) + 0.2, EX, -1300, 0.72, -0.6)
    cam(E(10), EX + 100, -1150, 0.82, -0.8)
    cam(W(11, "paddle") + 0.1, EX / 2, 1500, 0.28, 0.0)                 # wide: the map and the evidence
    cam(W(11, "vest") + 0.4, EX, 3500, 0.75, 0.6)
    foc(L(9) + 0.3, alc[0], alc[1] - 400, 2600, 0.45)
    foc(L(10), EX, -1300, 2100, 0.6)
    foc(W(11, "paddle"), EX / 2, 1500, 9000, 0.2)
    foc(W(11, "vest") + 0.3, EX, 3500, 2200, 0.6)

    # ============ CLOSE (12-14)
    CX = 14600
    film.add(PaperDoc(CX, 700, 2500, 3300, rot=1.2, t_in=L(12) - 0.2, rows=15,
                      header=(("FEDERAL BUREAU OF INVESTIGATION", 96, "serif"), ("ALCATRAZ ESCAPE  ·  RECREATION", 64, "mono"))))
    film.add(Stamp("CASE CLOSED", CX, 300, size=330, rot=-8, t_in=W(12, "closed") - 0.05))
    film.add(Stamp("STILL OPEN", CX + 150, 1700, size=360, rot=6, t_in=W(13, "open") - 0.05))
    film.add(PenMark("underline", CX - 1100, 2350, 2200, 40, t_in=W(13, "Marshals"), dur=0.4, width=22, seed=9))
    title_t = L(14) + 0.1
    film.add(BigText("THE ALCATRAZ ESCAPE", 1500, 6900, 1100, title_t, rgb=(244, 240, 232)))
    cue("boom", title_t + 0.2, 0.55)

    cam(L(12) + 0.4, CX, 500, 0.8, 0.6)
    cam(W(13, "Marshals") + 0.2, CX + 100, 1500, 0.78, -0.4)
    cam(E(13), CX + 100, 1700, 0.85, -0.6)
    cam(title_t + 0.7, 1500, -1500, 0.16, 0.0)
    cam(film.duration, 1500, -1500, 0.12, 0.0)                          # the whole wall
    foc(L(12) + 0.3, CX, 700, 2300, 0.6)
    foc(title_t + 0.5, 1500, -1500, 30000, 0.1)

    film.fade_in, film.fade_out = 0.0, 1.6
    return film
