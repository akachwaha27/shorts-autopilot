// ===== Copperplate Engraving (Lemo-Opuscar style), vertical 1080x1920: "Why can your handshake pass ten times the germs
// of a fist bump?" =====
// A natural-history plate of the human greeting: engraved hands (outline, form hatching, crossing), bacteria picked out in
// hand-laid wash (sea-green for the lab bacteria, madder-rose for "your" bacteria). Scenes change by laying a new sheet
// on the bed. Drawn with the Lemo-Opuscar engraving engine (window.LEMO); original hands, story, layout and timing.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  const { B, drawSheet, engraveText, writeScript, roundelFrame, leader, Wash, PAL } = window.LEMO;
  const { xf, shape, clamp, hatch, outline, stroke, RNG, formTone } = B;
  try { ['600 60px "Bodoni Moda"', '500 60px "Bodoni Moda"', 'italic 500 40px "Bodoni Moda"', '400 60px "Pinyon Script"'].forEach((f) => document.fonts.load(f, 'AaZz09×½%')); } catch (e) { /* render anyway */ }

  // ---------- BEATS: phrases.json from the Kokoro voiceover (af_heart) ----------
  const P = [{"s": 0.25, "e": 3.56, "text": "Why can your handshake pass ten times the germs of a fist bump?", "words": [["why", 0.25], ["can", 0.45], ["your", 0.65], ["handshake", 0.91], ["pass", 1.51], ["ten", 1.77], ["times", 1.97], ["the", 2.3], ["germs", 2.5], ["of", 2.83], ["a", 2.97], ["fist", 3.03], ["bump", 3.3]]}, {"s": 4.11, "e": 6.22, "text": "Scientists in Wales actually tested it.", "words": [["scientists", 4.11], ["in", 4.75], ["wales", 4.88], ["actually", 5.2], ["tested", 5.71], ["it", 6.09]]}, {"s": 6.36, "e": 9.62, "text": "Volunteers dipped a gloved hand in harmless bacteria.", "words": [["volunteers", 6.36], ["dipped", 7.08], ["a", 7.52], ["gloved", 7.59], ["hand", 8.02], ["in", 8.31], ["harmless", 8.46], ["bacteria", 9.04]]}, {"s": 9.77, "e": 13.28, "text": "Then they shook, high-fived, or fist-bumped someone in a clean glove.", "words": [["then", 9.77], ["they", 10.03], ["shook", 10.29], ["highfived", 10.61], ["or", 11.2], ["fistbumped", 11.33], ["someone", 11.98], ["in", 12.43], ["a", 12.56], ["clean", 12.63], ["glove", 12.95]]}, {"s": 14.23, "e": 16.07, "text": "The handshake won. Easily.", "words": [["the", 14.23], ["handshake", 14.49], ["won", 15.28], ["easily", 15.54]]}, {"s": 16.33, "e": 18.38, "text": "Longer grip. Tighter squeeze. More palm.", "words": [["longer", 16.33], ["grip", 16.71], ["tighter", 16.97], ["squeeze", 17.42], ["more", 17.87], ["palm", 18.12]]}, {"s": 18.56, "e": 22.22, "text": "And one palm carries around a hundred and fifty kinds of bacteria.", "words": [["and", 18.56], ["one", 18.76], ["palm", 18.97], ["carries", 19.24], ["around", 19.71], ["a", 20.12], ["hundred", 20.19], ["and", 20.66], ["fifty", 20.87], ["kinds", 21.21], ["of", 21.55], ["bacteria", 21.68]]}, {"s": 22.84, "e": 24.82, "text": "A high-five passed less than half as much.", "words": [["a", 22.84], ["highfive", 22.9], ["passed", 23.38], ["less", 23.74], ["than", 23.98], ["half", 24.22], ["as", 24.46], ["much", 24.58]]}, {"s": 24.98, "e": 26.82, "text": "A fist bump? About a tenth.", "words": [["a", 24.98], ["fist", 25.07], ["bump", 25.44], ["about", 25.8], ["a", 26.26], ["tenth", 26.36]]}, {"s": 27.78, "e": 32.84, "text": "The weird part? Your left and right hands share only seventeen percent of their bacteria.", "words": [["the", 27.78], ["weird", 27.99], ["part", 28.33], ["your", 28.61], ["left", 28.89], ["and", 29.16], ["right", 29.37], ["hands", 29.72], ["share", 30.07], ["only", 30.41], ["seventeen", 30.69], ["percent", 31.31], ["of", 31.8], ["their", 31.94], ["bacteria", 32.28]]}, {"s": 33.0, "e": 35.22, "text": "So every handshake swaps two whole worlds.", "words": [["so", 33.0], ["every", 33.13], ["handshake", 33.45], ["swaps", 34.02], ["two", 34.33], ["whole", 34.52], ["worlds", 34.84]]}, {"s": 35.47, "e": 38.28, "text": "Be honest. Handshake, high-five, or fist bump?", "words": [["be", 35.47], ["honest", 35.63], ["handshake", 36.11], ["highfive", 36.84], ["or", 37.48], ["fist", 37.64], ["bump", 37.96]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  window.BEATS = BEATS; window.DURATION = DURATION;
  // scene cuts sit in the pauses between phrases
  const CUT = { lab: 3.84, three: 9.70, win: 13.75, palm: 18.45, chart: 22.53, venn: 27.3, worlds: 32.92, ask: 35.35 };
  const LAY = 0.36; // a new sheet is laid over the old one, sliding up from below

  const ph = (t, a, b) => clamp((t - a) / (b - a));
  const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const eo = (x) => 1 - Math.pow(1 - x, 3);
  const back = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const LV = [-0.55, -0.65];
  const C = { green: '#5d8c64', greenD: '#3f6a48', rose: '#b4565a', roseD: '#8a3a40', ochre: '#c49a4a', madder: '#9c2f2a', glove: '#b9c4c4', slip: '#f4ecd8' };

  // ---------- geometry helpers ----------
  function sm(pts, closed = true) { // smooth path through points (Catmull-Rom -> cubic)
    const n = pts.length, Q = (i) => pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const p0 = Q(i - 1), p1 = Q(i), p2 = Q(i + 1), p3 = Q(i + 2);
      d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
    }
    return d + (closed ? ' Z' : '');
  }
  function tube(pts, ws, capA = false) { // outline of a tube along a polyline, round tip (and round start if capA)
    const n = pts.length, L = [], R = [];
    for (let i = 0; i < n; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l;
      L.push([pts[i][0] + nx * ws[i] / 2, pts[i][1] + ny * ws[i] / 2]); R.push([pts[i][0] - nx * ws[i] / 2, pts[i][1] - ny * ws[i] / 2]);
    }
    const cap = (c, wd, dir) => { const out = [], a0 = Math.atan2(dir[1], dir[0]); for (let k = 1; k < 8; k++) { const an = a0 - Math.PI / 2 + (k / 8) * Math.PI; out.push([c[0] + Math.cos(an) * wd / 2, c[1] + Math.sin(an) * wd / 2]); } return out; };
    const e = pts[n - 1], e0 = pts[n - 2], s = pts[0], s1 = pts[1];
    const endCap = cap(e, ws[n - 1], [e[0] - e0[0], e[1] - e0[1]]);
    const startCap = capA ? cap(s, ws[0], [s[0] - s1[0], s[1] - s1[1]]) : [];
    return [...L, ...endCap.reverse(), ...R.reverse(), ...startCap.reverse()];
  }
  // engrave a shape: outline, a contour (or straight) first family, crossing families in the darks
  function engr(ink, d, f, { g = '', spacing = 3.6, angle = -0.4, seed = 1, base = 0.06, contour = true, wOl = 2.2, dense = 0 } = {}) {
    const sh = typeof d === 'string' ? shape(d, f) : d;
    const ft = formTone(sh.polys, { light: LV, base });
    const tone = dense ? (x, y) => clamp(ft(x, y) + dense) : ft;
    ink.group(g + 'ol'); for (const p of sh.polys) outline(ink, p, { w: wOl, light: LV, seed });
    ink.group(g + 'h1');
    if (contour) B.contourHatch(ink, sh.polys, { spacing, tone, wMax: 1.7, thr: 0.13, seed });
    else hatch(ink, sh.polys, { angle: angle + 1.35, spacing: spacing * 0.9, tone, thr: 0.13, wMax: 1.6, seed });
    ink.group(g + 'h2'); hatch(ink, sh.polys, { angle, spacing: spacing * 1.15, tone, thr: 0.5, wMax: 1.3, seed: seed + 1 });
    ink.group(g + 'h3'); hatch(ink, sh.polys, { angle: angle + 1.1, spacing: spacing * 1.3, tone, thr: 0.76, wMax: 1.0, seed: seed + 2 });
    return sh;
  }
  const done = (...inks) => { for (const ink of inks) { ink.schedule(ink.groups(), -2, -1, { conc: 99999 }); ink.build(); } };

  // ---------- paper ----------
  const PLATE = [40, 150, 1040, 1700];
  const sheets = {};
  function sheet(k = 'main') { if (sheets[k]) return sheets[k]; const c = document.createElement('canvas'); c.width = W; c.height = HH; drawSheet(c.getContext('2d'), { W, H: HH, plate: k === 'band' ? [-30, -30, W + 30, HH + 30] : PLATE }); return (sheets[k] = c); }
  // paper fill that lets near parts hide far ones (plain plate-toned paper, so it works under any transform)
  let OCCPAT = null;
  function occlude(ctx, shapes, a = 1) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
    if (!OCCPAT) OCCPAT = ctx.createPattern(sheet('band'), 'repeat');
    ctx.fillStyle = OCCPAT; for (const sh of shapes) ctx.fill(sh.path, 'nonzero'); ctx.restore();
  }

  // ---------- the handshake (local units, centre 0,0) ----------
  function buildShake(x, y, s, { sleeves = true } = {}) {
    const f = xf(x, y, s), far = new B.Ink(), near = new B.Ink(), fing = [0, 1, 2, 3].map(() => new B.Ink()), top = new B.Ink();
    const sp = s < 0.7 ? 1.25 : 1;
    const occFar = [];
    if (sleeves) occFar.push(engr(far, sm([[300, -112], [380, -130], [470, -60], [640, 520], [660, 760], [380, 760], [330, 300], [300, 112]]), f, { seed: 3, dense: 0.3, contour: false, angle: 0.9, spacing: 4.4 * sp }));
    else occFar.push(engr(far, sm([[300, -112], [420, -122], [430, 0], [420, 122], [300, 112]]), f, { seed: 3, dense: 0.3, contour: false, angle: 0.9, spacing: 4.4 * sp }));
    const cuffR = engr(far, sm([[250, -100], [304, -112], [316, 0], [304, 112], [250, 100], [242, 0]]), f, { seed: 4, base: 0.02, spacing: 4 * sp });
    const handR = engr(far, sm([[250, -88], [150, -98], [40, -94], [-60, -78], [-150, -44], [-178, 4], [-160, 52], [-118, 96], [-40, 108], [60, 102], [160, 94], [250, 90]]), f, { seed: 5, base: 0.12, spacing: 3.6 * sp });
    const occNear = [];
    if (sleeves) occNear.push(engr(near, sm([[-300, -108], [-380, -128], [-470, -60], [-640, 520], [-660, 760], [-380, 760], [-330, 300], [-300, 108]]), f, { seed: 6, dense: 0.6, contour: false, angle: -0.9, spacing: 3.6 * sp }));
    else occNear.push(engr(near, sm([[-300, -108], [-420, -118], [-430, 0], [-420, 118], [-300, 108]]), f, { seed: 6, dense: 0.6, contour: false, angle: -0.9, spacing: 3.6 * sp }));
    occNear.push(engr(near, sm([[-250, -98], [-304, -110], [-316, 0], [-304, 110], [-250, 98], [-242, 0]]), f, { seed: 7, base: 0.02, spacing: 4 * sp }));
    occNear.push(engr(near, sm([[-250, -92], [-150, -114], [-40, -124], [40, -120], [70, -70], [66, 20], [30, 76], [-60, 98], [-160, 100], [-250, 94]]), f, { seed: 8, base: 0.04, spacing: 3.6 * sp }));
    const FY = [-92, -42, 8, 56], fingSh = [];
    FY.forEach((y0, i) => { const len = 150 - Math.abs(i - 1.2) * 14;
      const pts = [[30, y0], [30 + len * 0.55, y0 + 6], [30 + len * 0.9, y0 + 22], [30 + len, y0 + 50]];
      fingSh.push(engr(fing[i], shape(sm(tube(pts, [48, 46, 42, 38])), f), f, { seed: 10 + i, base: 0.06 + i * 0.05, spacing: 3.1 * sp })); });
    near.group('ol'); FY.forEach((y0) => stroke(near, [f([-10, y0 - 6]), f([10, y0 + 2]), f([22, y0 + 14])], 1.4, { taper: 6 }));
    const thumbR = engr(top, shape(sm(tube([[120, -96], [40, -116], [-60, -134], [-110, -132]], [56, 50, 44, 40])), f), f, { seed: 20, base: 0.05, spacing: 3.2 * sp });
    top.group('ol'); stroke(top, [f([-84, -146]), f([-104, -140]), f([-118, -126])], 1.6, { taper: 4 });
    done(far, near, top, ...fing);
    return { far, near, fing, top, occNear, fingSh, occTop: [thumbR], handR, f, s, x, y };
  }
  function drawShake(ctx, S, o = {}) {
    const { washFar = null, washNear = null, t = 0, wScale = 1 } = o;
    if (washFar) washFar.draw(ctx, t);
    S.far.draw(ctx, 99, { wScale }); occlude(ctx, S.occNear);
    if (washNear) washNear.draw(ctx, t);
    S.near.draw(ctx, 99, { wScale });
    for (let i = 3; i >= 0; i--) { occlude(ctx, [S.fingSh[i]]); S.fing[i].draw(ctx, 99, { wScale }); }
    occlude(ctx, S.occTop); S.top.draw(ctx, 99, { wScale });
  }

  // ---------- an open hand, palm towards us, fingers up (local, wrist at 0,0); flip = the other hand ----------
  function buildPalm(x, y, s, { rot = 0, flip = false, glove = false, cuff = true, seed = 30 } = {}) {
    const f = xf(x, y, s, rot, flip), ink = new B.Ink(), fing = new B.Ink(), thumb = new B.Ink();
    const sp = s < 0.7 ? 1.3 : 1, base = glove ? 0.02 : 0.08;
    const F = [[[-80, -205], [-88, -270], [-94, -330]], [[-30, -222], [-32, -310], [-34, -392]], [[22, -226], [24, -320], [26, -414]], [[72, -214], [80, -300], [86, -380]]];
    const fs = F.map((pts, i) => engr(fing, shape(sm(tube(pts, [44, 41, 38])), f), f, { seed: seed + i, base: base + 0.03, spacing: 3.2 * sp }));
    const palm = engr(ink, sm([[-92, 0], [-104, -100], [-108, -190], [-84, -232], [0, -246], [84, -236], [108, -170], [112, -96], [96, 0]]), f, { seed: seed + 5, base, spacing: 3.5 * sp });
    const th = engr(thumb, shape(sm(tube([[86, -86], [142, -148], [170, -214]], [58, 48, 42])), f), f, { seed: seed + 6, base: base + 0.04, spacing: 3.2 * sp });
    ink.group('ol'); // palm creases
    stroke(ink, [f([-96, -160]), f([-30, -176]), f([40, -188]), f([92, -200])], 1.3, { taper: 14 });
    stroke(ink, [f([-90, -128]), f([-20, -132]), f([30, -150])], 1.2, { taper: 12 });
    stroke(ink, [f([64, -40]), f([40, -100]), f([46, -170])], 1.2, { taper: 12 });
    let cuffSh = null; const cuffInk = new B.Ink();
    if (cuff) {
      cuffSh = glove ? engr(cuffInk, sm([[-104, 30], [-96, -10], [100, -10], [110, 30], [130, 250], [140, 760], [-140, 760], [-130, 250]]), f, { seed: seed + 7, base: 0.12, spacing: 3.8 * sp })
        : engr(cuffInk, sm([[-100, 46], [-96, -4], [100, -4], [104, 46], [108, 70], [-108, 70]]), f, { seed: seed + 7, base: 0.03, spacing: 3.8 * sp });
    }
    done(ink, fing, thumb, cuffInk);
    return { ink, fing, thumb, cuffInk, fs, palm, th, cuffSh, f, all: [palm, ...fs, th].concat(cuffSh ? [cuffSh] : []) };
  }
  function drawPalm(ctx, Pm, wScale = 1, wash = null, t = 0) {
    Pm.fing.draw(ctx, 99, { wScale }); occlude(ctx, [Pm.palm]); Pm.ink.draw(ctx, 99, { wScale });
    if (Pm.cuffSh) { occlude(ctx, [Pm.cuffSh]); Pm.cuffInk.draw(ctx, 99, { wScale }); }
    occlude(ctx, [Pm.th]); Pm.thumb.draw(ctx, 99, { wScale });
    if (wash) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; wash.draw(ctx, t); ctx.restore(); }
  }

  // ---------- a fist seen from the thumb side, knuckles to the right (local, wrist at 0,0) ----------
  function buildFist(x, y, s, { flip = false, seed = 50 } = {}) {
    const f = xf(x, y, s, 0, flip), sl = new B.Ink(), ink = new B.Ink(), rolls = [0, 1, 2, 3].map(() => new B.Ink()), th = new B.Ink();
    const sp = s < 0.7 ? 1.3 : 1;
    const sleeve = engr(sl, sm([[-60, -92], [-240, -100], [-250, 0], [-240, 100], [-60, 92]]), f, { seed, dense: flip ? 0.3 : 0.6, contour: false, angle: 0.9, spacing: 4 * sp });
    const cuff = engr(sl, sm([[-20, -84], [-64, -94], [-72, 0], [-64, 94], [-20, 84], [-14, 0]]), f, { seed: seed + 1, base: 0.02, spacing: 4 * sp });
    const body = engr(ink, sm([[-20, -78], [60, -94], [150, -90], [186, -60], [192, 20], [176, 82], [100, 96], [20, 88], [-20, 74]]), f, { seed: seed + 2, base: 0.1, spacing: 3.5 * sp });
    const RY = [-58, -16, 26, 66], rs = RY.map((yy, i) => engr(rolls[i], shape(sm(tube([[120, yy], [172, yy + 2], [200, yy + 4]], [42, 42, 40], true)), f), f, { seed: seed + 3 + i, base: 0.1 + i * 0.04, spacing: 3 * sp }));
    const thumb = engr(th, shape(sm(tube([[30, -74], [100, -54], [150, -36]], [44, 40, 36], true)), f), f, { seed: seed + 9, base: 0.04, spacing: 3 * sp });
    done(sl, ink, th, ...rolls);
    return { sl, ink, rolls, th, sleeveShapes: [sleeve, cuff], body, rs, thumb, f };
  }
  function drawFist(ctx, Fi, wScale = 1) {
    Fi.sl.draw(ctx, 99, { wScale }); occlude(ctx, [Fi.body]); Fi.ink.draw(ctx, 99, { wScale });
    for (let i = 3; i >= 0; i--) { occlude(ctx, [Fi.rs[i]]); Fi.rolls[i].draw(ctx, 99, { wScale }); }
    occlude(ctx, [Fi.thumb]); Fi.th.draw(ctx, 99, { wScale });
  }

  // ---------- bacteria: little engraved bodies with a hand-laid wash, cached as sprites ----------
  const GERM = {};
  function germSprite(kind, col) {
    const key = kind + col; if (GERM[key]) return GERM[key];
    const S = 96, c = document.createElement('canvas'); c.width = S; c.height = S; const g = c.getContext('2d'); g.translate(S / 2, S / 2);
    const body = new Path2D();
    if (kind === 0) { body.ellipse(0, 0, 30, 13, 0, 0, TAU); }                             // rod
    else if (kind === 1) { body.arc(0, 0, 17, 0, TAU); }                                    // coccus
    else if (kind === 2) { for (let i = -1; i <= 1; i++) { body.moveTo(i * 22 + 11, 0); body.arc(i * 22, 0, 11, 0, TAU); } } // chain
    else if (kind === 3) { body.ellipse(0, 0, 24, 15, 0, 0, TAU); }                        // fat rod
    else { body.moveTo(-30, 0); for (let x = -30; x <= 30; x += 2) body.lineTo(x, Math.sin(x * 0.18) * 9); for (let x = 30; x >= -30; x -= 2) body.lineTo(x, Math.sin(x * 0.18) * 9 + 8); body.closePath(); } // spiral
    g.fillStyle = col; g.globalAlpha = 0.85; g.fill(body); g.globalAlpha = 1;
    g.save(); g.clip(body); g.strokeStyle = 'rgba(28,21,16,0.55)'; g.lineWidth = 1.2; // shadow hatching, lower right
    for (let k = -40; k < 40; k += 5) { g.beginPath(); g.moveTo(k, 30); g.lineTo(k + 26, -30); g.globalAlpha = clamp((k + 10) / 40); g.stroke(); }
    g.restore(); g.globalAlpha = 1;
    g.strokeStyle = PAL.ink; g.lineWidth = 2.6; g.lineJoin = 'round'; g.stroke(body);
    if (kind === 0 || kind === 3) { g.lineWidth = 1.4; g.beginPath(); g.moveTo(kind ? 24 : 30, 0); g.bezierCurveTo(40, -10, 42, 12, 48, 4); g.stroke(); } // flagellum
    return (GERM[key] = c);
  }
  function germ(ctx, x, y, size, kind, ang, col, a = 1) {
    if (a <= 0 || size <= 0) return; const sp = germSprite(kind, col), k = size / 60;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(ang); ctx.drawImage(sp, -48 * k, -48 * k, 96 * k, 96 * k); ctx.restore();
  }
  // a seeded swarm inside an ellipse, wiggling; each germ can hop to a target region over [h0, h1]
  function swarm(n, seed, cx, cy, rx, ry, { kinds = [0, 1, 2, 3, 4], cols = [C.green], size = [28, 44] } = {}) {
    const R = RNG(seed), out = [];
    for (let i = 0; i < n; i++) { const a = R() * TAU, r = Math.sqrt(R()); out.push({ x: cx + Math.cos(a) * r * rx, y: cy + Math.sin(a) * r * ry, k: kinds[Math.floor(R() * kinds.length)], c: cols[Math.floor(R() * cols.length)], s: size[0] + R() * (size[1] - size[0]), ph: R() * TAU, sp: 0.6 + R() * 0.9, ang: R() * TAU }); }
    return out;
  }
  function drawSwarm(ctx, G, t, { grow = 1, hop = null, alpha = 1 } = {}) {
    G.forEach((g, i) => {
      let x = g.x + Math.sin(t * g.sp * 2.1 + g.ph) * 7, y = g.y + Math.cos(t * g.sp * 1.7 + g.ph * 1.3) * 6;
      if (hop) { const u = hop(i, t); if (u) { const k = eio(u[0]); x = x + (u[1] - g.x) * k; y = y + (u[2] - g.y) * k - Math.sin(Math.PI * k) * 90; } }
      germ(ctx, x, y, g.s * grow, g.k, g.ang + Math.sin(t * g.sp + g.ph) * 0.4, g.c, alpha);
    });
  }

  // ---------- builds ----------
  const SHOOK = buildShake(540, 880, 1.16);                 // hook, win, worlds
  const MINI = { shake: buildShake(0, 0, 0.42, { sleeves: false }), palmL: buildPalm(0, 0, 0.42, { flip: true, rot: 0.32, seed: 60 }), palmR: buildPalm(0, 0, 0.42, { rot: -0.32, seed: 70 }),
    fistL: buildFist(0, 0, 0.5, { seed: 80 }), fistR: buildFist(0, 0, 0.5, { flip: true, seed: 90 }) };
  const BIGFIST = { L: buildFist(0, 0, 0.62, { seed: 100 }), R: buildFist(0, 0, 0.62, { flip: true, seed: 110 }) };
  const GLOVE = buildPalm(0, 0, 1.0, { rot: Math.PI, glove: true, seed: 120 });
  const PALM = buildPalm(400, 1400, 1.7, { seed: 140 });
  const VL = buildPalm(300, 1330, 1.12, { flip: true, seed: 160 }), VR = buildPalm(780, 1330, 1.12, { seed: 180 });

  // washes
  const washWin = new Wash({ scale: 1.2 }); washWin.add({ path: SHOOK.handR.path, polys: SHOOK.handR.polys, color: C.green, origin: SHOOK.f([-60, 0]), t0: w(4, 'won') - 0.1, dur: 1.4, alpha: 0.7 });
  const washHookNear = new Wash({ scale: 1.2 }); { const sh = SHOOK.occNear[2]; washHookNear.add({ path: sh.path, polys: sh.polys, color: C.green, origin: SHOOK.f([-200, 0]), t0: -2, dur: 0.5, alpha: 0.55 }); }
  const washGlove = new Wash({ scale: 1.5 }); for (const sh of [GLOVE.palm, ...GLOVE.fs, GLOVE.th]) washGlove.add({ path: sh.path, polys: sh.polys, color: C.green, origin: [0, 300], t0: w(2, 'hand') + 0.1, dur: 0.9, alpha: 0.72 });
  const washWorldsNear = new Wash({ scale: 1.2 }); { const sh = SHOOK.occNear[2]; washWorldsNear.add({ path: sh.path, polys: sh.polys, color: C.rose, origin: SHOOK.f([-200, 0]), t0: -2, dur: 0.5, alpha: 0.5 }); }
  const washWorldsFar = new Wash({ scale: 1.2 }); washWorldsFar.add({ path: SHOOK.handR.path, polys: SHOOK.handR.polys, color: C.green, origin: SHOOK.f([200, 0]), t0: -2, dur: 0.5, alpha: 0.5 });

  // ---------- camera: a loupe over the sheet (cx, cy, z) with a slow drift that never stops ----------
  function cam(ctx, t, keys) {
    let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
    const [t0, x0, y0, z0] = keys[i], [t1, x1, y1, z1] = keys[Math.min(i + 1, keys.length - 1)], u = t1 > t0 ? eio(ph(t, t0, t1)) : 1;
    const iz = 1 / z0 + (1 / z1 - 1 / z0) * u, z = 1 / iz;
    const cx = x0 + (x1 - x0) * u + Math.sin(t * 0.8) * 7, cy = y0 + (y1 - y0) * u + Math.cos(t * 0.63) * 6;
    ctx.translate(W / 2, HH / 2); ctx.scale(z, z); ctx.translate(-cx, -cy); return { cx, cy, z };
  }
  const plateTitle = (ctx, num, a = 1) => engraveText(ctx, 'PLATE ' + num, W / 2, 228, { size: 30, weight: 500, track: 0.3, alpha: 0.8 * a });

  // ================= scenes =================
  const S = {};
  // 1. HOOK: the finished handshake pumps; green bacteria hop from the dipped hand to the clean one
  const G_HOOK = swarm(22, 7, 330, 880, 150, 70, { cols: [C.green], size: [40, 58] });
  S.hook = (ctx, t) => {
    ctx.drawImage(sheet(), 0, 0);
    ctx.save(); cam(ctx, t, [[0, 540, 960, 1.0], [3.84, 540, 930, 1.07]]);
    const pump = Math.sin(t * TAU * 1.7) * 16 * (1 - 0.6 * ph(t, 2.6, 3.6));
    ctx.save(); ctx.translate(0, pump); ctx.translate(540, 880); ctx.rotate(Math.sin(t * TAU * 1.7 + 0.6) * 0.012); ctx.translate(-540, -880);
    drawShake(ctx, SHOOK, { washNear: washHookNear, t });
    drawSwarm(ctx, G_HOOK, t, { hop: (i, tt) => { const h0 = 0.15 + (i % 13) * 0.24; if (i % 2 || tt < h0) return null; return [ph(tt, h0, h0 + 0.55), 640 + (i % 5) * 40, 800 + (i % 3) * 60]; } });
    ctx.restore();
    ctx.restore();
    // germ roundel from frame 0: magnified skin of both palms, bacteria leaping across; re-cut as the fist bump
    const fp = ph(t, w(0, 'fist') - 0.2, w(0, 'fist') + 0.25);
    if (fp < 0.5) {
      const x = 540, y = 1310, r = 190 * (1 - eio(fp * 2) * 0.6);
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); ctx.drawImage(sheet('band'), 0, 0);
      ctx.translate(x, y); const k = r / 190; ctx.scale(k, k);
      ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = H.rgba(C.green, 0.4); ctx.fillRect(-200, -200, 190, 400); ctx.restore();
      ctx.strokeStyle = 'rgba(28,21,16,0.5)'; ctx.lineWidth = 1.2; for (let yy = -190; yy < 190; yy += 9) { ctx.beginPath(); ctx.moveTo(-190, yy + Math.sin(yy) * 2); ctx.bezierCurveTo(-120, yy + 6, -60, yy - 6, -12, yy); ctx.stroke(); ctx.beginPath(); ctx.moveTo(12, yy); ctx.bezierCurveTo(60, yy + 6, 120, yy - 6, 190, yy); ctx.stroke(); }
      ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -190); ctx.lineTo(0, 190); ctx.stroke();
      for (let i = 0; i < 9; i++) { const cyc = (t * 0.9 + i / 9) % 1, yy = -140 + (i % 5) * 70, xx = -130 + cyc * 260, hop = Math.sin(Math.PI * cyc) * 40;
        germ(ctx, xx, yy - hop, 58, i % 5, t * 1.5 + i, C.green); }
      ctx.restore(); roundelFrame(ctx, x, y, r, { p: 1, w: 3 });
      writeScript(ctx, 'magnified', x + 200, y + 220, { size: 46, alpha: 1 - fp * 2 });
    }
    if (fp > 0) {
      const x = 540, y = 1310, r = 175 * (0.4 + 0.6 * eo(fp));
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); ctx.drawImage(sheet('band'), 0, 0);
      ctx.translate(x, y); const k = r / 175; ctx.scale(k, k);
      const bump = 34 * (1 - eo(ph(t, w(0, 'bump') - 0.15, w(0, 'bump') + 0.05))) + Math.abs(Math.sin(t * 5)) * 3;
      ctx.save(); ctx.translate(-118 - bump, 0); drawFist(ctx, MINI.fistL); ctx.restore();
      ctx.save(); ctx.translate(118 + bump, 0); drawFist(ctx, MINI.fistR); ctx.restore();
      germ(ctx, -60, -70 + Math.sin(t * 4) * 5, 30, 0, 0.3 + t, C.green); germ(ctx, 50, 75, 26, 1, t, C.green);
      ctx.restore(); roundelFrame(ctx, x, y, r, { p: 1, w: 3 });
      engraveText(ctx, '1×', x + r * 0.78, y - r * 0.82, { size: 64, weight: 600, p: ph(t, w(0, 'bump'), w(0, 'bump') + 0.3) });
    }
    // hook text: full size, full opacity at t = 0; lifted off before the captions start
    const out = ph(t, 1.45, 1.75);
    if (out < 1) { ctx.save(); ctx.translate(0, -60 * eio(out)); ctx.globalAlpha = 1 - out; engraveText(ctx, '10× THE GERMS', W / 2, 372, { size: 108, weight: 600, track: 0.03 }); writeScript(ctx, 'by shaking hands', W / 2, 470, { size: 78 }); ctx.restore(); }
    if (t > 1.75) { plateTitle(ctx, 'I', ph(t, 1.75, 2.1)); engraveText(ctx, 'THE GREETING', W / 2, 320, { size: 70, weight: 600, track: 0.1, p: ph(t, 1.8, 2.4) }); }
  };

  // 2. LAB: Wales, 2014. A gloved hand dips into a beaker of harmless bacteria and comes out green
  const BK = { x: 540, y: 1260, w: 300, h: 300 };
  const beakerInk = (() => {
    const ink = new B.Ink(); ink.group('ol');
    const { x, y, w: bw, h } = BK;
    stroke(ink, [[x - bw / 2 - 18, y - h / 2 - 6], [x - bw / 2, y - h / 2 + 10], [x - bw / 2, y + h / 2 - 20], [x - bw / 2 + 20, y + h / 2], [x + bw / 2 - 20, y + h / 2], [x + bw / 2, y + h / 2 - 20], [x + bw / 2, y - h / 2 + 10], [x + bw / 2 + 24, y - h / 2 - 12]], 3.2, { taper: 3 });
    stroke(ink, [[x - bw / 2 + 10, y - h / 2 + 20], [x - bw / 2 + 10, y + h / 2 - 22]], 1.0, { taper: 30 });
    for (let i = 0; i < 4; i++) stroke(ink, [[x + bw / 2 - 40, y - 60 + i * 50], [x + bw / 2 - 6, y - 60 + i * 50]], 1.4, { taper: 4 }); // graduations
    ink.group('h1'); for (let i = 0; i < 9; i++) stroke(ink, [[x - bw / 2 + 22 + i * 4, y - h / 2 + 30], [x - bw / 2 + 22 + i * 4, y + h / 2 - 30]], 0.7, { taper: 40 }); // glass glint hatching
    // bench
    ink.group('h2'); for (let i = 0; i < 8; i++) stroke(ink, [[60, y + h / 2 + 4 + i * 6], [1020, y + h / 2 + 4 + i * 6]], 1.6 - i * 0.16, { taper: 60 });
    done(ink); return ink;
  })();
  const flaskInk = (() => { // a small flask and a microscope on the bench (still life)
    const ink = new B.Ink(), fx = 200, fy = BK.y + BK.h / 2;
    engr(ink, sm([[fx - 22, fy - 210], [fx + 22, fy - 210], [fx + 22, fy - 130], [fx + 90, fy - 10], [fx + 70, fy], [fx - 70, fy], [fx - 90, fy - 10], [fx - 22, fy - 130]]), xf(), { seed: 200, base: 0.0, spacing: 4.4 });
    const mx = 860; // microscope: base, arm, tube
    engr(ink, sm([[mx - 90, fy], [mx - 80, fy - 30], [mx + 80, fy - 30], [mx + 90, fy]]), xf(), { seed: 201, base: 0.2, spacing: 3.6 });
    engr(ink, sm([[mx + 30, fy - 30], [mx + 60, fy - 150], [mx + 40, fy - 270], [mx + 10, fy - 260], [mx + 28, fy - 150], [mx, fy - 30]]), xf(), { seed: 202, base: 0.25, spacing: 3.4 });
    engr(ink, shape(sm(tube([[mx + 10, fy - 210], [mx - 50, fy - 330]], [46, 40], true))), xf(), { seed: 203, base: 0.1, spacing: 3.2 });
    engr(ink, sm([[mx - 80, fy - 120], [mx + 40, fy - 120], [mx + 40, fy - 106], [mx - 80, fy - 106]]), xf(), { seed: 204, base: 0.3, spacing: 3 });
    done(ink); return ink;
  })();
  const G_BROTH = swarm(14, 21, BK.x, BK.y + 40, 110, 80, { cols: [C.greenD], size: [22, 34] });
  function gloveY(t) { const d0 = w(2, 'dipped') - 0.25, d1 = w(2, 'dipped') + 0.25, u0 = w(2, 'harmless') - 0.1, u1 = w(2, 'harmless') + 0.5;
    const down = eio(ph(t, d0, d1)), up = eio(ph(t, u0, u1)); return 640 + 330 * down - 300 * up + Math.sin(t * 2.4) * 8; }
  S.lab = (ctx, t) => {
    ctx.drawImage(sheet(), 0, 0);
    ctx.save(); cam(ctx, t, [[CUT.lab, 540, 1000, 1.0], [w(2, 'volunteers'), 540, 1000, 1.0], [w(2, 'dipped') + 0.4, 540, 1060, 1.12], [CUT.three, 540, 1040, 1.16]]);
    flaskInk.draw(ctx, 99);
    // broth: wavy surface, sea-green wash, bacteria wiggling
    const lvl = BK.y - 30, gy = gloveY(t), splash = Math.exp(-Math.max(0, t - (w(2, 'dipped') + 0.1)) * 3) * (t > w(2, 'dipped') ? 1 : 0);
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = H.rgba(C.green, 0.5); ctx.beginPath(); ctx.moveTo(BK.x - BK.w / 2 + 2, lvl);
    for (let x = -BK.w / 2; x <= BK.w / 2; x += 6) ctx.lineTo(BK.x + x, lvl + Math.sin(x * 0.05 + t * 3) * (3 + 14 * splash));
    ctx.lineTo(BK.x + BK.w / 2 - 2, BK.y + BK.h / 2 - 18); ctx.lineTo(BK.x + BK.w / 2 - 20, BK.y + BK.h / 2 - 2); ctx.lineTo(BK.x - BK.w / 2 + 20, BK.y + BK.h / 2 - 2); ctx.lineTo(BK.x - BK.w / 2 + 2, BK.y + BK.h / 2 - 18); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(BK.x - BK.w / 2 + 6, lvl + 10, BK.w - 12, BK.h); ctx.clip(); drawSwarm(ctx, G_BROTH, t); ctx.restore();
    // the gloved hand, fingers down, hanging from the top; masked at the liquid while dipped
    ctx.save(); ctx.translate(540, gy); ctx.translate(0, 0);
    drawPalm(ctx, GLOVE, 1, washGlove, t);
    ctx.restore();
    // liquid front face over the dipped fingers
    if (gy > 760) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = H.rgba(C.green, 0.45); ctx.fillRect(BK.x - BK.w / 2 + 4, lvl + 8, BK.w - 8, Math.min(gy + 420 - lvl, BK.h - 30)); ctx.restore(); }
    beakerInk.draw(ctx, 99);
    // drips after it lifts out
    const dp = t - (w(2, 'harmless') + 0.2);
    if (dp > 0) for (let i = 0; i < 4; i++) { const tt = (dp * 1.3 + i * 0.27) % 1, x = 540 - 60 + i * 38, y0 = gy + 400 + (i % 2) * 20; germ(ctx, x, y0 + tt * (lvl - y0), 16, 1, 0, C.green, 1 - tt * 0.3); }
    ctx.restore();
    // engraved place and year, then the TESTED seal
    plateTitle(ctx, 'II'); engraveText(ctx, 'WALES, 2014', W / 2, 320, { size: 70, weight: 600, track: 0.1, p: ph(t, w(1, 'wales') - 0.1, w(1, 'wales') + 0.5) });
    writeScript(ctx, 'Aberystwyth University', W / 2, 400, { size: 54, p: ph(t, w(1, 'wales') + 0.2, w(1, 'wales') + 1.0) });
    const sp = ph(t, w(1, 'tested') - 0.05, w(1, 'tested') + 0.12);
    if (sp > 0) { const a = 1 - ph(t, w(2, 'volunteers') + 0.4, w(2, 'volunteers') + 0.8); ctx.save(); ctx.globalAlpha = a; ctx.translate(840, 600); ctx.rotate(-0.18); ctx.scale(1.6 - 0.6 * eo(sp), 1.6 - 0.6 * eo(sp));
      ctx.strokeStyle = C.madder; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 105, 0, TAU); ctx.stroke(); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 90, 0, TAU); ctx.stroke();
      engraveText(ctx, 'TESTED', 0, 16, { size: 44, weight: 600, track: 0.08, color: C.madder }); ctx.restore(); }
    if (t > w(2, 'harmless') - 0.1) writeScript(ctx, 'harmless E. coli', 820, 990, { size: 52, p: ph(t, w(2, 'harmless'), w(2, 'harmless') + 0.7) });
  };

  // 3. THREE: shake, high-five, fist bump, each against a clean glove
  const PL3 = [{ y: 600, n: 'I', lab: 'SHAKE', at: w(3, 'shook') }, { y: 960, n: 'II', lab: 'HIGH-FIVE', at: w(3, 'highfived') }, { y: 1320, n: 'III', lab: 'FIST BUMP', at: w(3, 'fistbumped') }];
  function mini(ctx, kind, t, at, { greenL = true } = {}) { // the three greetings, local centre 0,0, about 620 wide
    const go = ph(t, at - 0.25, at + 0.1);
    if (kind === 0) { const pump = go >= 1 ? Math.sin((t - at) * TAU * 1.8) * 10 : 0; ctx.save(); ctx.translate(0, pump); drawShake(ctx, MINI.shake); ctx.restore(); }
    if (kind === 1) { const gap = 120 * (1 - eo(go)) + (go >= 1 ? Math.abs(Math.sin((t - at) * 6)) * 6 * Math.exp(-(t - at) * 2) : 0);
      ctx.save(); ctx.translate(-90 - gap, 60); drawPalm(ctx, MINI.palmL); ctx.restore(); ctx.save(); ctx.translate(90 + gap, 60); drawPalm(ctx, MINI.palmR); ctx.restore(); }
    if (kind === 2) { const gap = 110 * (1 - eo(go)) + (go >= 1 ? Math.abs(Math.sin((t - at) * 5)) * 5 * Math.exp(-(t - at) * 2) : 0);
      ctx.save(); ctx.translate(-118 - gap, 0); drawFist(ctx, MINI.fistL); ctx.restore(); ctx.save(); ctx.translate(118 + gap, 0); drawFist(ctx, MINI.fistR); ctx.restore(); }
    return go;
  }
  S.three = (ctx, t) => {
    ctx.drawImage(sheet(), 0, 0);
    ctx.save(); cam(ctx, t, [[CUT.three, 540, 960, 1.0], [CUT.win, 540, 960, 1.04]]);
    PL3.forEach((pl, i) => {
      const y = pl.y, x0 = 80, x1 = 1000, h = 330;
      ctx.save(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.2; ctx.strokeRect(x0, y - h / 2, x1 - x0, h); ctx.lineWidth = 0.8; ctx.strokeRect(x0 + 8, y - h / 2 + 8, x1 - x0 - 16, h - 16); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(x0 + 10, y - h / 2 + 10, x1 - x0 - 20, h - 20); ctx.clip();
      ctx.translate(540, y + 6); const go = mini(ctx, i, t, pl.at);
      // green on the dipped (left) hand; a few bacteria cross once they touch
      const nCross = i === 0 ? 8 : i === 1 ? 4 : 1;
      for (let k = 0; k < 9; k++) { const cross = k < nCross && go >= 1, u = cross ? eio(ph(t, pl.at + 0.1 + k * 0.06, pl.at + 0.6 + k * 0.06)) : 0;
        const sx = -150 + (k % 3) * 34, sy = -50 + Math.floor(k / 3) * 40, ex = 90 + (k % 3) * 40, ey = -50 + Math.floor(k / 3) * 40;
        germ(ctx, sx + (ex - sx) * u + Math.sin(t * 3 + k) * 4, sy + (ey - sy) * u - Math.sin(Math.PI * u) * 60, 24, k % 5, t + k, C.green); }
      ctx.restore();
      engraveText(ctx, pl.n + '.', x0 + 34, y - h / 2 + 52, { size: 36, weight: 600, align: 'left' });
      engraveText(ctx, pl.lab, x1 - 34, y - h / 2 + 52, { size: 36, weight: 600, track: 0.12, align: 'right', p: ph(t, pl.at - 0.2, pl.at + 0.3) });
      if (t > w(3, 'clean') - 0.1) writeScript(ctx, 'clean glove', x1 - 150, y + h / 2 - 34, { size: 44, p: ph(t, w(3, 'clean') + i * 0.12, w(3, 'clean') + 0.6 + i * 0.12) });
    });
    ctx.restore();
    plateTitle(ctx, 'III'); engraveText(ctx, 'THREE GREETINGS', W / 2, 320, { size: 64, weight: 600, track: 0.1 });
  };

  // 4. WIN: the handshake wins; the clean hand turns green; longer, tighter, more palm
  const G_WIN = swarm(30, 31, 560, 880, 230, 90, { cols: [C.green], size: [28, 42] });
  S.win = (ctx, t) => {
    ctx.drawImage(sheet(), 0, 0);
    const tw = w(4, 'won'), tLong = w(5, 'longer'), tTight = w(5, 'tighter'), tPalm = w(5, 'palm');
    ctx.save(); cam(ctx, t, [[CUT.win, 540, 980, 1.0], [tw, 540, 960, 1.04], [tTight, 560, 930, 1.18], [CUT.palm, 560, 920, 1.24]]);
    const sq = ph(t, tTight - 0.05, tTight + 0.2) * (1 - ph(t, tPalm + 0.3, tPalm + 0.6)), pump = Math.sin(t * TAU * 1.3) * 10 * (1 - sq);
    ctx.save(); ctx.translate(0, pump); ctx.translate(540, 880); ctx.scale(1 + 0.03 * sq, 1 - 0.06 * sq + Math.sin(t * 30) * 0.004 * sq); ctx.translate(-540, -880);
    drawShake(ctx, SHOOK, { washFar: washWin, washNear: washHookNear, t });
    // contact area on "more palm": a dotted ring and a madder wash over the clasp
    const pa = ph(t, tPalm - 0.15, tPalm + 0.2);
    if (pa > 0) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = H.rgba(C.ochre, 0.45 * pa); ctx.beginPath(); ctx.ellipse(640, 880, 210 * eo(pa), 130 * eo(pa), 0.08, 0, TAU); ctx.fill(); ctx.restore();
      ctx.save(); ctx.strokeStyle = PAL.ink; ctx.setLineDash([4, 10]); ctx.lineWidth = 3; ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.ellipse(640, 880, 214 * eo(pa), 134 * eo(pa), 0.08, 0, TAU); ctx.stroke(); ctx.restore(); }
    drawSwarm(ctx, G_WIN, t, { hop: (i, tt) => { const h0 = tw - 0.6 + (i % 10) * 0.12; if (tt < h0) return null; return [ph(tt, h0, h0 + 0.5), 700 + (i % 6) * 40, 820 + (i % 4) * 40]; } });
    // squeeze arcs
    if (sq > 0) { ctx.save(); ctx.strokeStyle = PAL.ink; ctx.lineCap = 'round'; for (let k = 0; k < 3; k++) { const r = 250 + k * 26 + Math.sin(t * 20 + k) * 4; ctx.lineWidth = 3 - k * 0.7; ctx.globalAlpha = sq; ctx.beginPath(); ctx.arc(560, 880, r, -0.45, 0.45); ctx.stroke(); ctx.beginPath(); ctx.arc(560, 880, r, Math.PI - 0.45, Math.PI + 0.45); ctx.stroke(); } ctx.restore(); }
    ctx.restore();
    ctx.restore();
    plateTitle(ctx, 'IV');
    // medal on "won"
    const mp = ph(t, tw - 0.1, tw + 0.2);
    if (mp > 0) { const x = 540, y = 400, k = 1.5 - 0.5 * eo(mp);
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(Math.sin(t * 2) * 0.04);
      ctx.fillStyle = H.rgba(C.ochre, 0.55); ctx.beginPath(); ctx.arc(0, 0, 96, 0, TAU); ctx.fill();
      ctx.restore(); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(Math.sin(t * 2) * 0.04); roundelFrame(ctx, 0, 0, 96, { p: 1, w: 3 });
      engraveText(ctx, 'No. I', 0, 4, { size: 54, weight: 600 }); writeScript(ctx, 'most germs', 0, 56, { size: 34 }); ctx.restore(); }
    // clock on "longer grip"
    const cp = ph(t, tLong - 0.15, tLong + 0.15);
    if (cp > 0) { const x = 230, y = 1300, r = 110 * eo(cp), a = -Math.PI / 2 + (t - tLong) * 4.2;
      ctx.save(); ctx.fillStyle = H.rgba('#efe4c8', 0.92); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); roundelFrame(ctx, x, y, r, { p: 1, w: 3 });
      ctx.save(); ctx.strokeStyle = PAL.ink; ctx.lineCap = 'round'; for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; ctx.lineWidth = i % 3 ? 1.5 : 3; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r * 0.72, y + Math.sin(an) * r * 0.72); ctx.lineTo(x + Math.cos(an) * r * 0.86, y + Math.sin(an) * r * 0.86); ctx.stroke(); }
        ctx.fillStyle = H.rgba(C.ochre, 0.5); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * 0.66, -Math.PI / 2, a); ctx.fill();
        ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * r * 0.66, y + Math.sin(a) * r * 0.66); ctx.stroke(); ctx.restore(); }
    // pressure gauge on "tighter squeeze"
    const gp = ph(t, tTight - 0.15, tTight + 0.15);
    if (gp > 0) { const x = 850, y = 1300, r = 110 * eo(gp), v = 0.1 + 0.85 * eio(ph(t, tTight, w(5, 'squeeze') + 0.3)) + Math.sin(t * 25) * 0.015;
      ctx.save(); ctx.fillStyle = H.rgba('#efe4c8', 0.92); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); roundelFrame(ctx, x, y, r, { p: 1, w: 3 });
      ctx.save(); ctx.strokeStyle = PAL.ink; ctx.lineCap = 'round'; for (let i = 0; i <= 10; i++) { const an = Math.PI * 0.8 + i / 10 * Math.PI * 1.4; ctx.lineWidth = i % 5 ? 1.5 : 3; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r * 0.66, y + Math.sin(an) * r * 0.66); ctx.lineTo(x + Math.cos(an) * r * 0.84, y + Math.sin(an) * r * 0.84); ctx.stroke(); }
        const an = Math.PI * 0.8 + v * Math.PI * 1.4; ctx.strokeStyle = C.madder; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * r * 0.7, y + Math.sin(an) * r * 0.7); ctx.stroke(); ctx.restore(); }
  };

  // 5. PALM: one palm, about 150 kinds of bacteria (magnification roundel)
  const RD = { x: 785, y: 610, r: 215 };
  const G_ZOO = (() => { const R = RNG(41), out = []; const cols = [C.green, C.rose, C.ochre, '#6f7fa0', '#8a6a9a']; for (let i = 0; i < 44; i++) { const a = R() * TAU, r = Math.sqrt(R()) * 190; out.push({ x: Math.cos(a) * r, y: Math.sin(a) * r, k: i % 5, c: cols[i % 5], s: 30 + R() * 18, ph: R() * TAU, sp: 0.7 + R(), ang: R() * TAU }); } return out; })();
  const G_PALMSPECK = swarm(40, 43, 400, 1170, 140, 150, { cols: [C.rose, C.green, C.ochre], size: [12, 18] });
  S.palm = (ctx, t) => {
    ctx.drawImage(sheet(), 0, 0);
    const tH = w(6, 'hundred'), tF = w(6, 'fifty');
    ctx.save(); cam(ctx, t, [[CUT.palm, 540, 1000, 1.0], [CUT.chart, 540, 980, 1.06]]);
    ctx.save(); ctx.translate(400, 1400); ctx.rotate(Math.sin(t * 1.6) * 0.025); ctx.translate(-400, -1400); drawPalm(ctx, PALM, 1); drawSwarm(ctx, G_PALMSPECK, t, { grow: 1 }); ctx.restore();
    ctx.restore();
    // roundel with leader from the palm
    const rp = ph(t, CUT.palm + 0.05, CUT.palm + 0.45), rr = RD.r * (0.35 + 0.65 * eo(rp));
    leader(ctx, [430, 1000], [RD.x - 80, RD.y + rr - 10], { p: ph(t, CUT.palm, CUT.palm + 0.4), w: 1.6 });
    ctx.save(); ctx.beginPath(); ctx.arc(RD.x, RD.y, rr, 0, TAU); ctx.clip(); ctx.drawImage(sheet('band'), 0, 0);
    ctx.strokeStyle = 'rgba(28,21,16,0.16)'; ctx.lineWidth = 1; for (let yy = RD.y - RD.r; yy < RD.y + RD.r; yy += 11) { ctx.beginPath(); ctx.moveTo(RD.x - RD.r, yy); ctx.lineTo(RD.x + RD.r, yy); ctx.stroke(); }
    const shown = Math.round(12 + 32 * eio(ph(t, tH - 0.2, tF + 0.3)));
    G_ZOO.slice(0, shown).forEach((g, i) => germ(ctx, RD.x + (g.x + Math.sin(t * g.sp * 2 + g.ph) * 9) * rr / RD.r, RD.y + (g.y + Math.cos(t * g.sp * 1.6 + g.ph) * 8) * rr / RD.r, g.s * rr / RD.r, g.k, g.ang + t * 0.5 * (i % 2 ? 1 : -1), g.c, i >= 12 ? ph(t, tH - 0.2 + (i - 12) * 0.03, tH + (i - 12) * 0.03) : 1));
    ctx.restore(); roundelFrame(ctx, RD.x, RD.y, rr, { p: 1, w: 3.4 });
    // counter
    const n = Math.round(150 * eio(ph(t, tH - 0.1, tF + 0.35)));
    if (t > tH - 0.15) { engraveText(ctx, '~' + n, 290, 500, { size: 140, weight: 600 }); engraveText(ctx, 'KINDS OF', 290, 568, { size: 44, weight: 600, track: 0.14, p: ph(t, w(6, 'kinds') - 0.1, w(6, 'kinds') + 0.3) }); engraveText(ctx, 'BACTERIA', 290, 622, { size: 44, weight: 600, track: 0.14, p: ph(t, w(6, 'bacteria') - 0.1, w(6, 'bacteria') + 0.3) }); }
    plateTitle(ctx, 'V'); engraveText(ctx, 'ONE PALM', W / 2, 320, { size: 70, weight: 600, track: 0.1 });
    writeScript(ctx, 'magnified', RD.x + 120, RD.y + RD.r + 70, { size: 46, p: ph(t, CUT.palm + 0.3, CUT.palm + 1) });
  };

  // 6. CHART: how much each greeting passed (handshake = 1)
  const BARS = [{ x: 250, v: 1, lab: 'SHAKE', val: '1', at: CUT.chart - 0.4 }, { x: 540, v: 0.45, lab: 'HIGH-FIVE', val: '< ½', at: w(7, 'highfive') }, { x: 830, v: 0.1, lab: 'FIST BUMP', val: '≈ ⅒', at: w(8, 'fist') }];
  const barInk = (() => { const out = BARS.map((b, i) => { const ink = new B.Ink(); engr(ink, `M${b.x - 95} 1380 L${b.x - 95} ${1380 - 640 * b.v} L${b.x + 95} ${1380 - 640 * b.v} L${b.x + 95} 1380 Z`, xf(), { seed: 300 + i, base: 0.35, contour: false, angle: 0.6, spacing: 3.8 }); done(ink); return ink; }); return out; })();
  const axisInk = (() => { const ink = new B.Ink(); ink.group('ol'); stroke(ink, [[90, 1384], [990, 1384]], 3.4, { taper: 10 }); for (let i = 0; i <= 4; i++) stroke(ink, [[90, 1384 - i * 175], [114, 1384 - i * 175]], 1.6, { taper: 3 }); stroke(ink, [[96, 1390], [96, 600]], 1.6, { taper: 20 }); done(ink); return ink; })();
  S.chart = (ctx, t) => {
    ctx.drawImage(sheet(), 0, 0);
    ctx.save(); cam(ctx, t, [[CUT.chart, 540, 990, 1.0], [w(8, 'tenth'), 560, 1010, 1.03], [CUT.venn, 580, 1030, 1.05]]);
    axisInk.draw(ctx, 99);
    BARS.forEach((b, i) => {
      const g = i === 0 ? 1 : eo(ph(t, b.at - 0.1, b.at + 0.45)), top = 1380 - 640 * b.v * g;
      ctx.save(); ctx.beginPath(); ctx.rect(b.x - 110, top - 4, 220, 1390 - top + 4); ctx.clip(); barInk[i].draw(ctx, 99); ctx.restore();
      // the greeting on top of its bar, bobbing
      ctx.save(); ctx.translate(b.x, top - 120 + Math.sin(t * 3 + i) * 6); ctx.scale(0.5, 0.5); mini(ctx, i, t, i === 0 ? CUT.chart - 1 : b.at); ctx.restore();
      engraveText(ctx, b.lab, b.x, 1450, { size: 36, weight: 600, track: 0.08 });
      if (g > 0.6) engraveText(ctx, b.val, b.x, top - 210, { size: 70, weight: 600, p: ph(t, b.at + 0.2, b.at + 0.6) });
    });
    // "less than half" rule
    const lp = ph(t, w(7, 'half') - 0.1, w(7, 'half') + 0.4);
    if (lp > 0) { ctx.save(); ctx.strokeStyle = C.madder; ctx.setLineDash([10, 10]); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(130, 1000); ctx.lineTo(130 + 860 * lp, 1000); ctx.stroke(); ctx.restore(); writeScript(ctx, 'half', 1000, 985, { size: 46, p: lp, align: 'right', color: C.madder }); }
    ctx.restore();
    plateTitle(ctx, 'VI'); engraveText(ctx, 'GERMS PASSED', W / 2, 320, { size: 70, weight: 600, track: 0.1 });
  };

  // 7. VENN: your left and right hands share only about 17% of their bacteria kinds
  const G_L = swarm(16, 51, 300, 1080, 90, 110, { cols: [C.rose], kinds: [0, 1, 2, 3, 4], size: [24, 34] });
  const G_R = swarm(16, 53, 780, 1080, 90, 110, { cols: [C.green], kinds: [0, 1, 2, 3, 4], size: [24, 34] });
  S.venn = (ctx, t) => {
    ctx.drawImage(sheet(), 0, 0);
    const t17 = w(9, 'seventeen'), tL = w(9, 'left'), tR = w(9, 'right'), slide = eio(ph(t, w(9, 'share') - 0.2, t17 + 0.1));
    ctx.save(); cam(ctx, t, [[CUT.venn, 540, 1000, 1.0], [CUT.worlds, 540, 980, 1.05]]);
    ctx.save(); ctx.translate(300, 1330); ctx.rotate(Math.sin(t * 1.7) * 0.03 + 0.04); ctx.translate(-300, -1330); drawPalm(ctx, VL, 1); ctx.restore();
    ctx.save(); ctx.translate(780, 1330); ctx.rotate(Math.sin(t * 1.7 + 1) * 0.03 - 0.04); ctx.translate(-780, -1330); drawPalm(ctx, VR, 1); ctx.restore();
    const lift = 1 - slide;
    drawSwarm(ctx, G_L, t, { alpha: 1 }); drawSwarm(ctx, G_R, t, { alpha: 1 });
    engraveText(ctx, 'LEFT', 300, 1462, { size: 40, weight: 600, track: 0.14, p: ph(t, tL - 0.1, tL + 0.3) });
    engraveText(ctx, 'RIGHT', 780, 1462, { size: 40, weight: 600, track: 0.14, p: ph(t, tR - 0.1, tR + 0.3) });
    ctx.restore();
    // two rings that slide together: their overlap is the shared 17%
    const rr = 200, cxL = 300 + 155 * slide, cxR = 780 - 155 * slide, cy = 600;
    const ra = ph(t, w(9, 'hands') - 0.3, w(9, 'hands') + 0.1);
    if (ra > 0) {
      ctx.save(); ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = H.rgba(C.rose, 0.32); ctx.beginPath(); ctx.arc(cxL, cy, rr * eo(ra), 0, TAU); ctx.fill();
      ctx.fillStyle = H.rgba(C.green, 0.32); ctx.beginPath(); ctx.arc(cxR, cy, rr * eo(ra), 0, TAU); ctx.fill();
      ctx.restore();
      if (slide > 0.9) { ctx.save(); ctx.beginPath(); ctx.arc(cxL, cy, rr, 0, TAU); ctx.clip(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = H.rgba(C.ochre, 0.8 * ph(slide, 0.9, 1)); ctx.beginPath(); ctx.arc(cxR, cy, rr, 0, TAU); ctx.fill(); ctx.restore(); }
      roundelFrame(ctx, cxL, cy, rr * eo(ra), { p: 1, w: 2.6 }); roundelFrame(ctx, cxR, cy, rr * eo(ra), { p: 1, w: 2.6 });
      for (let i = 0; i < 5; i++) { germ(ctx, cxL - 110 + Math.sin(t * 2 + i) * 8, cy - 80 + i * 40, 26, i, t + i, C.rose, eo(ra)); germ(ctx, cxR + 110 + Math.sin(t * 2 + i) * 8, cy - 80 + i * 40, 26, 4 - i, -t + i, C.green, eo(ra)); }
    }
    const np = ph(t, t17 - 0.05, t17 + 0.35);
    if (np > 0) { engraveText(ctx, '17%', 540, cy + 36, { size: 96, weight: 600, p: np }); writeScript(ctx, 'shared', 540, cy + 270, { size: 64, p: ph(t, w(9, 'percent'), w(9, 'percent') + 0.6) }); }
    plateTitle(ctx, 'VII'); engraveText(ctx, 'THE WEIRD PART', W / 2, 320, { size: 70, weight: 600, track: 0.1, p: ph(t, w(9, 'weird') - 0.2, w(9, 'part') + 0.1) });
  };

  // 8. WORLDS: every handshake swaps two whole worlds (rose one way, green the other)
  const G_WR = swarm(18, 61, 330, 870, 150, 70, { cols: [C.rose], size: [28, 40] }), G_WG = swarm(18, 63, 760, 880, 150, 70, { cols: [C.green], size: [28, 40] });
  S.worlds = (ctx, t) => {
    ctx.drawImage(sheet(), 0, 0);
    const ts = w(10, 'swaps');
    ctx.save(); cam(ctx, t, [[CUT.worlds, 540, 920, 1.12], [CUT.ask, 540, 940, 1.0]]);
    const pump = Math.sin(t * TAU * 1.6) * 14;
    ctx.save(); ctx.translate(0, pump);
    drawShake(ctx, SHOOK, { washFar: washWorldsFar, washNear: washWorldsNear, t });
    const hop = (dx) => (i, tt) => { const h0 = ts - 0.5 + (i % 9) * 0.1; if (tt < h0) return null; return [ph(tt, h0, h0 + 0.6), (dx > 0 ? 700 : 300) + (i % 5) * 40, 830 + (i % 4) * 30]; };
    drawSwarm(ctx, G_WR, t, { hop: hop(1) }); drawSwarm(ctx, G_WG, t, { hop: hop(-1) });
    ctx.restore();
    ctx.restore();
    // two small globes, one per person, that swap places on "swaps"
    const sw = eio(ph(t, ts - 0.1, ts + 0.7));
    [[C.rose, 250, 830], [C.green, 830, 250]].forEach(([col, a, b], i) => { const x = a + (b - a) * sw, y = 490 - Math.sin(Math.PI * sw) * 50;
      ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = H.rgba(col, 0.55); ctx.beginPath(); ctx.arc(x, y, 100, 0, TAU); ctx.fill(); ctx.restore();
      ctx.save(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.4; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.ellipse(x, y, Math.abs(Math.cos((k / 3) * 1.4 + t * 1.5)) * 100, 100, 0, 0, TAU); ctx.stroke(); } for (let k = -2; k <= 2; k++) { const yy = y + k * 34; ctx.beginPath(); ctx.moveTo(x - Math.sqrt(1e4 - (k * 34) ** 2), yy); ctx.lineTo(x + Math.sqrt(1e4 - (k * 34) ** 2), yy); ctx.stroke(); } ctx.restore();
      roundelFrame(ctx, x, y, 100, { p: 1, w: 3 });
      for (let k = 0; k < 3; k++) germ(ctx, x - 40 + k * 40, y + Math.sin(t * 3 + k) * 10, 26, (k + i) % 5, t + k, col); });
    plateTitle(ctx, 'VIII'); engraveText(ctx, 'TWO WORLDS', W / 2, 320, { size: 70, weight: 600, track: 0.1 });
  };

  // 9. ASK: handshake, high-five or fist bump? (each greeting keeps moving)
  S.ask = (ctx, t) => {
    ctx.drawImage(sheet(), 0, 0);
    ctx.save(); cam(ctx, t, [[CUT.ask, 540, 960, 1.04], [DURATION, 540, 960, 1.0]]);
    const ITEMS = [{ y: 580, at: w(11, 'handshake'), lab: 'HANDSHAKE' }, { y: 890, at: w(11, 'highfive'), lab: 'HIGH-FIVE' }, { y: 1200, at: w(11, 'fist'), lab: 'FIST BUMP' }];
    ITEMS.forEach((it, i) => {
      const on = ph(t, it.at - 0.2, it.at + 0.1), hl = on * (1 - (i < 2 ? ph(t, ITEMS[i + 1].at - 0.1, ITEMS[i + 1].at + 0.2) * 0.6 : 0));
      ctx.save(); ctx.translate(540, it.y); const k = 0.92 + 0.12 * hl; ctx.scale(k, k);
      // repeat the gesture every 1.2 s so nothing holds still
      const loopAt = it.at + Math.floor(Math.max(0, t - it.at) / 1.2) * 1.2;
      mini(ctx, i, t, t < it.at ? CUT.ask - 2 : loopAt);
      ctx.restore();
      engraveText(ctx, (i + 1) + '. ' + it.lab, 540, it.y + 150, { size: 46, weight: 600, track: 0.1, color: hl > 0.5 ? C.madder : PAL.ink });
    });
    ctx.restore();
    plateTitle(ctx, 'IX'); engraveText(ctx, 'WHICH IS YOURS?', W / 2, 320, { size: 70, weight: 600, track: 0.08 });
    writeScript(ctx, 'tell us below', W / 2, 410, { size: 56, p: ph(t, w(11, 'honest'), w(11, 'honest') + 0.8) });
  };

  // ---------- captions: word-synced on a deckled paper slip, the spoken word in madder ----------
  const CAPS = (() => { const out = []; P.forEach((p) => { const ws = p.words, tx = p.text.split(/\s+/).filter(Boolean).map((s) => s.replace(/[,.!?]+$/, ''));
      const n = Math.min(tx.length, ws.length); let i = 0; while (i < n) { const len = Math.min(3, n - i); const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  function captions(ctx, t) {
    if (t < 1.8) return;
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.25); if (!c) return;
    const size = 78, y = 1555; ctx.save(); ctx.font = `600 ${size}px "Bodoni Moda"`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 26, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 160) / total);
    const k = 0.9 + 0.1 * back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, y); ctx.scale(sc * k, sc * k);
    // deckled slip
    const R = RNG(Math.round(c.s * 100)), hw = total / 2 + 44, hh = 62; ctx.beginPath(); ctx.moveTo(-hw, -hh);
    for (let x = -hw; x <= hw; x += 18) ctx.lineTo(x, -hh + (R() - 0.5) * 6); for (let y2 = -hh; y2 <= hh; y2 += 18) ctx.lineTo(hw + (R() - 0.5) * 6, y2);
    for (let x = hw; x >= -hw; x -= 18) ctx.lineTo(x, hh + (R() - 0.5) * 6); for (let y2 = hh; y2 >= -hh; y2 -= 18) ctx.lineTo(-hw + (R() - 0.5) * 6, y2); ctx.closePath();
    ctx.shadowColor = 'rgba(40,25,10,0.35)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5; ctx.fillStyle = C.slip; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(28,21,16,0.5)'; ctx.lineWidth = 1.2; ctx.stroke();
    let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04; const cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.fillStyle = cur ? C.madder : PAL.ink; ctx.globalAlpha = on ? 1 : 0.35; ctx.fillText(s, x, 4); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  // ---------- dispatcher: a new sheet is laid over the old one ----------
  const ORDER = [['hook', 0], ['lab', CUT.lab], ['three', CUT.three], ['win', CUT.win], ['palm', CUT.palm], ['chart', CUT.chart], ['venn', CUT.venn], ['worlds', CUT.worlds], ['ask', CUT.ask]];
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1]) i++;
    const cur = ORDER[i], prev = ORDER[i - 1];
    if (prev && t < cur[1] + LAY) {
      const u = eio(ph(t, cur[1], cur[1] + LAY)), oy = HH * (1 - u);
      S[prev[0]](ctx, t);
      ctx.save(); ctx.translate(0, oy); ctx.shadowColor = 'rgba(30,20,8,0.45)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = -12; ctx.fillStyle = PAL.paper; ctx.fillRect(0, 0, W, HH); ctx.shadowColor = 'transparent';
      ctx.beginPath(); ctx.rect(0, 0, W, HH); ctx.clip(); ctx.translate(0, 0); S[cur[0]](ctx, t); ctx.restore();
    } else S[cur[0]](ctx, t);
    captions(ctx, t);
    H.vignette(ctx, Wd, Hd, 0.28, '60,40,20');
  }

  // ---------- sound: paper, glass, skin and ink foley on every action ----------
  function scoreSound(k) {
    const D = DURATION;
    k.bed('room', 0, D, { gain: 0.3 });
    const lay = (t) => { k.play('paper', t - 0.02, { dur: 0.45, gain: 0.55 }); k.play('whoosh', t, { dur: 0.4, gain: 0.3, minor: true }); k.play('thud', t + LAY, { f: 120, gain: 0.3 }); };
    const slapS = (t, g = 0.6, p = 0) => { k.play('slap', t, { gain: g, pan: p }); };
    const pumpS = (t0, t1, hz, g = 0.25) => { for (let t = t0; t < t1; t += 1 / hz) k.play('swish', t, { dur: 0.18, gain: g, minor: true }); };
    const hops = (t0, n, step, g = 0.22) => { for (let i = 0; i < n; i++) k.play('pop', t0 + i * step, { f: 700 + (i % 4) * 90, gain: g, pan: -0.3 + (i % 5) * 0.15, minor: true }); };
    // HOOK
    pumpS(0, 3.4, 1.7 * 2, 0.22); hops(0.2, 9, 0.36);
    k.play('stamp', w(0, 'ten') - 0.05, { gain: 0.35 });
    k.play('whoosh', w(0, 'fist') - 0.2, { dur: 0.4, gain: 0.35 }); k.play('thud', w(0, 'bump') - 0.08, { f: 160, gain: 0.6 }); k.play('tock', w(0, 'bump') - 0.06, { f: 520, gain: 0.4 });
    // LAB
    lay(CUT.lab);
    k.play('stroke', w(1, 'wales') - 0.1, { material: 'pencil', dur: 0.6, gain: 0.35, minor: true });
    k.play('stamp', w(1, 'tested'), { gain: 0.8 }); k.play('thud', w(1, 'tested') + 0.02, { f: 90, gain: 0.4 });
    k.play('whoosh', w(2, 'dipped') - 0.25, { dur: 0.4, gain: 0.3 });
    k.noise(w(2, 'dipped'), { dur: 0.5, color: 'pink', filter: 'bandpass', f: [[0, 1200], [0.5, 400]], q: 1.2, gain: 0.3 });
    k.play('pop', w(2, 'dipped') + 0.02, { f: 300, gain: 0.5 });
    k.noise(w(2, 'harmless') - 0.05, { dur: 0.6, color: 'pink', filter: 'bandpass', f: [[0, 600], [0.6, 1500]], q: 1.2, gain: 0.22 });
    for (let i = 0; i < 5; i++) k.play('pop', w(2, 'harmless') + 0.5 + i * 0.25, { f: 900 + i * 40, gain: 0.25, minor: true }); // drips
    k.tone(CUT.lab + 0.6, { f: 2600, dur: 0.6, gain: 0.03, minor: true }); // glass ring
    // THREE
    lay(CUT.three);
    pumpS(w(3, 'shook') + 0.1, CUT.win, 3.6, 0.16);
    slapS(w(3, 'highfived') + 0.08, 0.9, 0); k.play('thud', w(3, 'fistbumped') + 0.08, { f: 150, gain: 0.6 }); k.play('tock', w(3, 'fistbumped') + 0.09, { f: 480, gain: 0.4 });
    hops(w(3, 'shook') + 0.2, 8, 0.06, 0.18); hops(w(3, 'highfived') + 0.2, 4, 0.06, 0.18);
    k.play('stroke', w(3, 'clean'), { material: 'pencil', dur: 0.7, gain: 0.3, minor: true });
    // WIN
    lay(CUT.win);
    pumpS(CUT.win + 0.4, w(5, 'tighter'), 2.6, 0.18);
    k.play('ding', w(4, 'won'), { f: 'E6', gain: 0.35 }); k.play('stamp', w(4, 'won') + 0.05, { gain: 0.4 });
    k.play('stroke', w(4, 'won') + 0.1, { material: 'brush', dur: 1.0, gain: 0.35, minor: true });
    hops(w(4, 'won') - 0.5, 10, 0.1, 0.2);
    for (let i = 0; i < 8; i++) k.play('tick', w(5, 'longer') + i * 0.12, { f: 2400, gain: 0.3, minor: true });
    k.play('press', w(5, 'tighter') + 0.05, { gain: 0.7 }); k.noise(w(5, 'squeeze'), { dur: 0.5, color: 'brown', filter: 'lowpass', f: 300, gain: 0.25 });
    k.play('sparkle', w(5, 'palm'), { n: 4, gain: 0.25 });
    // PALM
    lay(CUT.palm);
    k.play('ding', CUT.palm + 0.3, { f: 'A5', gain: 0.22 });
    for (let i = 0; i < 16; i++) k.play('count', w(6, 'hundred') - 0.1 + i * 0.075, { gain: 0.3, minor: true });
    k.play('stamp', w(6, 'fifty') + 0.35, { gain: 0.45 });
    hops(w(6, 'hundred'), 8, 0.1, 0.15);
    // CHART
    lay(CUT.chart);
    k.play('riser', w(7, 'highfive') - 0.1, { dur: 0.5, gain: 0.25 }); k.play('tock', w(7, 'highfive') + 0.4, { f: 600, gain: 0.4 });
    k.play('stroke', w(7, 'half'), { material: 'pencil', dur: 0.4, gain: 0.35 });
    k.play('blip', w(8, 'fist') + 0.35, { gain: 0.3 }); k.play('tock', w(8, 'tenth'), { f: 380, gain: 0.5 });
    // VENN
    lay(CUT.venn);
    k.play('tock', w(9, 'left'), { f: 700, gain: 0.3, pan: -0.5 }); k.play('tock', w(9, 'right'), { f: 760, gain: 0.3, pan: 0.5 });
    k.play('whoosh', w(9, 'share') - 0.2, { dur: 0.8, gain: 0.3 }); k.play('stamp', w(9, 'seventeen') + 0.02, { gain: 0.55 }); k.play('ding', w(9, 'seventeen') + 0.1, { f: 'C6', gain: 0.25 });
    k.play('stroke', w(9, 'percent'), { material: 'pencil', dur: 0.6, gain: 0.3, minor: true });
    // WORLDS
    lay(CUT.worlds);
    pumpS(CUT.worlds + 0.3, CUT.ask, 3.2, 0.18);
    k.play('swish', w(10, 'swaps') - 0.05, { dur: 0.6, gain: 0.45 }); hops(w(10, 'swaps') - 0.4, 12, 0.07, 0.16);
    k.play('sparkle', w(10, 'worlds'), { n: 4, gain: 0.25 });
    // ASK
    lay(CUT.ask);
    pumpS(w(11, 'handshake') - 0.1, w(11, 'handshake') + 1.0, 3.6, 0.2);
    slapS(w(11, 'highfive') + 0.05, 0.8, 0.2);
    k.play('thud', w(11, 'fist') + 0.05, { f: 150, gain: 0.6 }); k.play('tock', w(11, 'bump'), { f: 480, gain: 0.4 });
    k.play('stroke', w(11, 'honest') + 0.1, { material: 'pencil', dur: 0.7, gain: 0.3, minor: true });
  }

  function thumbnail(ctx, Wc, Hc) { explainer(ctx, Wc, Hc, 0.4); }
  window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
