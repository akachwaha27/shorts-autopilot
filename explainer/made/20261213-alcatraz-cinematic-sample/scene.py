"""THE ALCATRAZ ESCAPE (Zorbly sample v2, about 61 s). One camera over one cork wall, with a visual for
every spoken detail: the count clipboard, three cells, the dummy head with its three materials, the
calendar ticking off the months, the vacuum motor, fifty raincoats filling the raft, the vent that would
not open, current arrows in the Bay, the rubber-sealed letters, the paddle and the vest, the case file,
and the two possible endings. Every print is an illustration drawn in code (labelled).
VERT=1 renders the 9:16 Short from the same wall: close shots zoom in by ZV, wide shots (zoom < 0.3) stay.
"""
import json
import os
from pathlib import Path
from engine import (HILITE, BigText, Card, Chalk, Counter, DotField, Film, PaperDoc, PenMark, Print, Route, Stamp,
                    StringLine, XMarker)

ZV = 1.6 if os.environ.get("VERT") else 1.0
FRAC = json.loads((Path(__file__).parent / "mapfrac.json").read_text())
LBL = dict(size=1.7, label_size=115)
RED = (176, 24, 20)
CREAMC = (250, 246, 238)


def build_film(doc):
    L, E, W = doc.L, doc.E, doc.W
    film = Film(doc.duration, fps=30, look="wall")
    film.look["grain"] = film.look.get("grain", 0) * 0.5
    cue = film.cue

    def zz(z):
        return z * ZV if z >= 0.3 else z

    def cam(t, x, y, z, r=0.0):
        # camera and spotlight move together, so no shot is left in the dark
        film.cam(t, x, y, zz(z), r)
        film.focus(t, x, y, 1900 / zz(z), 0.5 if z >= 0.3 else 0.15)

    def foc(t, x, y, rad, s=0.55):
        pass

    def card(x, y, t, title, w=1500, h=420, accent=RED, rot=0.0, t_out=None):
        return film.add(Card(x, y, w, h, t, title=title, accent=accent, rot=rot, t_out=t_out, title_size=h * 0.42))

    mp = film.add(Print("P09", 0, 0, 5600, rot=0.6, t_in=-0.8))
    alc, angel, beach = (doc.on(mp, *FRAC[k]) for k in ("Alcatraz", "Angel Island", "Cronkhite Beach"))

    # ===================== 1  "June 12th, 1962. The morning bed check on Alcatraz."
    CY = -600                                                 # the row of three cells
    film.add(BigText("JUNE 12, 1962", -8400, -3900, 560, -0.8, t_out=L(4), bar=HILITE, bar_h=0.92, rgb=(30, 26, 22), shadow=False))
    film.add(Print("P12", -13300, -3500, 2100, rot=-2.5, t_in=L(1) + 0.3, label="MORNING COUNT", label_t=W(1, "check")))
    film.add(XMarker(*alc, "ALCATRAZ", t_in=W(1, "Alcatraz") - 0.1, side="right", **LBL))
    film.add(StringLine((-6800, -2300), alc, t_in=W(1, "Alcatraz") + 0.1, dur=0.8, sag=0.04, width=16, persist=True))
    cam(0.0, -9500, -3300, 0.62, -0.8)
    cam(W(1, "bed") + 0.2, -11600, -3400, 0.66, -0.4)
    cam(W(1, "Alcatraz") + 0.35, -4400, -1400, 0.27, 0.0)              # pull back: string to the island
    foc(0.0, -9800, -3400, 2600, 0.45)
    foc(W(1, "bed"), -12400, -3400, 2400, 0.55)
    foc(W(1, "Alcatraz") + 0.2, -4400, -1400, 9000, 0.22)

    # ===================== 2  "Three inmates are still asleep in their bunks."
    cells = []
    for k, word in enumerate(("Three", "inmates", "asleep")):
        cells.append(film.add(Print("P01", -12600 + 4200 * k, CY, 2900, rot=(-1.5, 0.8, 1.6)[k], t_in=W(2, word) - 0.15)))
    film.add(Chalk(-8800, CY + 1500, [W(2, "Three") + 0.1, W(2, "inmates") + 0.1, W(2, "asleep") + 0.1], height=520, gap=220, rgb=CREAMC, width=34))
    cam(L(2) + 0.3, -8400, CY, 0.42, -0.3)
    cam(E(2), -8400, CY + 150, 0.46, 0.0)
    foc(L(2) + 0.2, -8400, CY, 5600, 0.4)

    # ===================== 3  "Except the heads are plaster, paint, and real human hair."
    HX, HY = -8400, 3000
    film.add(Print("P11", HX, HY, 2600, rot=-1.0, t_in=W(3, "Except") - 0.1, label="DUMMY HEAD", label_t=W(3, "heads")))
    film.add(StringLine((-8400, CY + 1100), (HX, HY - 1350), t_in=W(3, "Except"), dur=0.5, sag=0.02, width=14))
    for k, (word, title) in enumerate((("plaster", "PLASTER"), ("paint", "FLESH PAINT"), ("hair", "REAL HUMAN HAIR"))):
        cy = HY - 800 + 800 * k
        card(HX + 3000, cy, W(3, word) - 0.05, title, w=2100, h=460, rot=(-1, 1, -1.5)[k])
        film.add(PenMark("arrow", HX + 1500, cy + 40, 700, 120, t_in=W(3, word) - 0.1, dur=0.3, width=16, seed=10 + k, rot=180, rgb=CREAMC))
    film.add(Stamp("DUMMY", HX - 300, HY + 700, size=360, rot=-10, t_in=E(3) - 0.1))
    cam(W(3, "Except") + 0.1, HX + 900, HY, 0.6, 0.3)
    cam(W(3, "hair") + 0.3, HX + 1300, HY + 200, 0.62, 0.5)
    foc(W(3, "Except"), HX + 1300, HY, 3000, 0.55)

    # ===================== 4  "Frank Morris, and the brothers John and Clarence Anglin, are gone."
    SY = 7000
    for k, (key, name, word) in enumerate([("P02", "FRANK MORRIS", "Frank"), ("P03", "JOHN ANGLIN", "John"), ("P04", "CLARENCE ANGLIN", "Clarence")]):
        film.add(Print(key, -12300 + 3900 * k, SY, 1900, rot=(-2, 1.5, -1)[k], t_in=W(4, word) - 0.15, label=name, label_t=W(4, word)))
    film.add(Stamp("ESCAPED", -8400, SY + 100, size=480, rot=-6, t_in=W(4, "gone") - 0.05))
    for k in range(3):
        film.add(PenMark("strike", -12600 + 4200 * k, CY, 2600, 900, t_in=W(4, "gone") + 0.15 * k, dur=0.25, width=26, seed=20 + k))
    cue("boom", W(4, "gone"), 0.5)
    cam(W(4, "Frank") - 0.1, -11500, SY, 0.6, 0.0)
    cam(W(4, "Clarence") + 0.2, -7600, SY, 0.58, 0.2)
    cam(W(4, "gone") + 0.3, -8400, 2900, 0.22, 0.0)                # the cells struck through and the three names
    foc(W(4, "Frank") - 0.2, -8400, SY, 5200, 0.42)
    foc(W(4, "gone") + 0.2, -8400, (CY + SY) / 2, 9000, 0.2)

    # ===================== 5  "They had been planning it since the previous December."
    PY = -7600
    film.add(StringLine((-8400, -4500), (-11000, PY + 1400), t_in=L(5) - 0.2, dur=0.6, sag=0.03, width=16))
    film.add(Print("P13", -11000, PY, 2700, rot=-1.2, t_in=L(5) - 0.2))
    film.add(BigText("DECEMBER 1961", -11000, PY - 2300, 420, W(5, "December") - 0.1, bar=HILITE, bar_h=0.92, rgb=(30, 26, 22), shadow=False))
    tl = W(5, "planning") - 0.1
    film.add(Chalk(-12300, PY + 1550, [tl + 0.22 * i for i in range(7)], height=420, gap=180, rgb=CREAMC, width=30))
    cam(L(5) - 0.1, -11000, PY - 400, 0.6, -0.4)
    cam(E(5), -11000, PY + 100, 0.64, 0.0)
    foc(L(5) - 0.2, -11000, PY, 2800, 0.55)

    # ===================== 6  "A drill made from a broken vacuum cleaner motor."
    DX = -5300
    film.add(Print("P05", DX, PY, 3000, rot=1.2, t_in=L(6) - 0.15, label="HOMEMADE DRILL", label_t=W(6, "drill")))
    card(DX, PY + 2100, W(6, "vacuum") - 0.05, "BROKEN VACUUM MOTOR", w=2700, h=440)
    film.add(PenMark("ellipse", DX - 450, PY - 100, 1500, 900, t_in=W(6, "motor") - 0.15, dur=0.45, width=22, seed=31))
    cam(L(6) + 0.2, DX, PY + 300, 0.72, 0.6)
    cam(E(6), DX, PY + 600, 0.7, 0.8)
    foc(L(6), DX, PY + 500, 2600, 0.58)

    # ===================== 7  "And a raft, built from more than fifty raincoats."
    RX = 700
    film.add(Print("P06", RX, PY, 3300, rot=-1.4, t_in=W(7, "raft") - 0.15, label="RAINCOAT RAFT", label_t=W(7, "built")))
    pts = [(RX - 1150 + 2300 * (i % 10) / 9, PY - 520 + 1040 * (i // 10) / 4) for i in range(50)]
    dots = film.add(DotField(pts, W(7, "fifty") - 0.2, W(7, "raincoats") + 0.4, r=46, rgb=(236, 196, 70)))
    dots.z = 30                                               # above the raft print
    film.add(Counter(RX, PY + 2900, 640, 50, W(7, "fifty") - 0.15, dur=0.9, suffix="+", caption="RAINCOATS"))
    cam(W(7, "raft") + 0.1, RX, PY + 300, 0.7, -0.4)
    cam(W(7, "raincoats"), RX, PY + 1300, 0.62, -0.2)
    foc(W(7, "raft"), RX, PY + 700, 2700, 0.55)

    # ===================== 8  "A fourth man, Allen West, couldn't get his vent open in time."
    VX = 6700
    film.add(Print("P07", VX, PY, 2500, rot=2.0, t_in=W(8, "fourth") - 0.15, label="ALLEN WEST'S VENT", label_t=W(8, "Allen")))
    film.add(PenMark("strike", VX, PY, 1900, 1500, t_in=W(8, "couldn't"), dur=0.25, width=30, seed=41))
    film.add(PenMark("strike", VX, PY, 1900, -1500, t_in=W(8, "couldn't") + 0.2, dur=0.25, width=30, seed=42))
    film.add(Stamp("LEFT BEHIND", VX, PY + 250, size=330, rot=8, t_in=W(8, "time") - 0.1))
    cam(W(8, "fourth") + 0.1, VX, PY + 200, 0.8, 0.5)
    cam(W(8, "time"), VX, PY + 700, 0.82, 0.7)
    foc(W(8, "fourth"), VX, PY + 400, 2200, 0.6)

    # ===================== 9  "Angel Island was just over a mile away, across cold, fast water."
    film.add(XMarker(*angel, "ANGEL ISLAND", t_in=W(9, "Angel") - 0.1, side="left", **LBL))
    film.add(Route(alc, angel, t_in=W(9, "mile") - 0.6, dur=1.0, bend=-0.35, width=40))
    film.add(BigText("1+ MILE", alc[0] + 1400, alc[1] - 900, 300, W(9, "mile"), rgb=CREAMC))
    gx, gy = doc.on(mp, 0.36, 0.55)
    for k in range(3):
        film.add(PenMark("arrow", gx - 300 + 420 * k, gy + 150 * k, 700, 110, t_in=W(9, "fast") - 0.15 + 0.12 * k, dur=0.35, width=16, seed=50 + k, rot=-8, rgb=(236, 244, 250)))
    card(alc[0] + 1600, alc[1] + 900, W(9, "cold") - 0.05, "COLD, FAST WATER", w=2300, h=420, accent=(40, 110, 170))
    cam(L(9) + 0.2, alc[0], alc[1] - 500, 0.6, 0.0)
    cam(W(9, "mile") + 0.4, (alc[0] + angel[0]) / 2 + 300, (alc[1] + angel[1]) / 2, 0.85, 0.2)
    cam(W(9, "cold") + 0.1, alc[0] + 300, alc[1] + 300, 0.62, 0.0)
    foc(L(9), alc[0], alc[1], 2800, 0.4)

    # ===================== 10  "Searchers found a packet of letters, sealed in rubber."
    EX = 8700
    film.add(Print("P14", EX, -1600, 2500, rot=-1.5, t_in=L(10) - 0.2, label="PACKET OF LETTERS", label_t=W(10, "letters")))
    card(EX, 300, W(10, "rubber") - 0.05, "SEALED IN RUBBER", w=2300, h=420)
    film.add(StringLine(alc, (EX - 1200, -2400), t_in=L(10) - 0.1, dur=0.6, sag=0.05, width=14))
    cam(L(10) + 0.2, EX, -1300, 0.72, -0.6)
    cam(E(10), EX, -900, 0.74, -0.8)
    foc(L(10), EX, -1000, 2300, 0.6)

    # ===================== 11  "Then paddle pieces, and a homemade life vest on a beach."
    film.add(Print("P15", EX - 1500, 3700, 2200, rot=2.0, t_in=W(11, "paddle") - 0.15, label="PADDLE PIECES", label_t=W(11, "pieces")))
    film.add(Print("P08", EX + 1500, 3700, 2200, rot=-1.6, t_in=W(11, "vest") - 0.15, label="LIFE VEST", label_t=W(11, "vest")))
    film.add(XMarker(*beach, "CRONKHITE BEACH", t_in=W(11, "beach") - 0.2, side="left", **LBL))
    film.add(StringLine(beach, (EX + 600, 2800), t_in=W(11, "beach"), dur=0.8, sag=0.05, width=14))
    cam(W(11, "paddle") - 0.1, EX - 1300, 3700, 0.72, 0.4)
    cam(W(11, "vest") + 0.1, EX + 1300, 3700, 0.72, -0.4)
    cam(W(11, "beach") + 0.2, EX / 2 - 800, 2000, 0.28, 0.0)              # wide: the beach on the map and the evidence
    foc(W(11, "paddle") - 0.2, EX, 3700, 3600, 0.5)
    foc(W(11, "beach"), EX / 2 - 800, 2000, 9000, 0.22)

    # ===================== 12-13  case closed / still open
    CX = 14900
    film.add(PaperDoc(CX, 0, 2500, 3300, rot=1.2, t_in=L(12) - 0.2, rows=15,
                      header=(("FEDERAL BUREAU OF INVESTIGATION", 96, "serif"), ("ALCATRAZ ESCAPE  ·  RECREATION", 64, "mono"))))
    film.add(BigText("1979", CX, -2300, 520, W(12, "nineteen") - 0.05, bar=HILITE, bar_h=0.92, rgb=(30, 26, 22), shadow=False))
    film.add(Stamp("CASE CLOSED", CX, -300, size=330, rot=-8, t_in=W(12, "closed") - 0.05))
    card(CX, 2300, W(13, "Marshals") - 0.05, "U.S. MARSHALS", w=2200, h=420, accent=(30, 60, 120))
    film.add(Stamp("STILL OPEN", CX + 150, 1100, size=360, rot=6, t_in=W(13, "open") - 0.05))
    cam(L(12) + 0.2, CX, -600, 0.72, 0.6)
    cam(W(13, "Marshals") + 0.1, CX + 100, 1300, 0.72, -0.4)
    cam(E(13), CX + 100, 1300, 0.78, -0.6)
    foc(L(12), CX, 0, 2600, 0.6)

    # ===================== 14  "So, did they drown that night? Or did they make it?"
    film.add(Card(-1900, 3500, 2800, 900, W(14, "drown") - 0.1, title="DROWNED?", accent=(40, 110, 170), title_size=380))
    film.add(Card(1900, 3500, 2800, 900, W(14, "make") - 0.1, title="MADE IT?", accent=RED, title_size=380))
    title_t = E(14) + 0.2
    film.add(BigText("THE ALCATRAZ ESCAPE", 0, 10200, 1100, title_t, rgb=(244, 240, 232)))
    cue("boom", title_t + 0.2, 0.55)
    cam(L(14) + 0.1, 0, 3000, 0.42, 0.0)
    cam(title_t + 0.3, 1000, 1000, 0.13, 0.0)
    cam(film.duration, 1000, 1200, 0.105, 0.0)                         # the whole wall
    foc(L(14), 0, 3400, 4500, 0.5)
    foc(title_t, 1000, 1000, 32000, 0.1)

    film.fade_in, film.fade_out = 0.0, 1.6
    return film
