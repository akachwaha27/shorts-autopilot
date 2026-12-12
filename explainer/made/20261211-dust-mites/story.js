// ===== Copperplate Engraving (Lemo-Opuscar style), vertical 1080x1920: "Why do you feed mites 500M skin cells a day?" =====
// A natural-history plate of the house dust mite in the manner of an old microscope plate: an engraved mite whose
// striated cuticle is cut with contour hatching, its legs walking, washed in pale amber; dust, a house, an arm and a
// pillow as further plates. Scenes change by laying a new sheet on the bed. Original story, drawing, layout and timing;
// drawn with the Lemo-Opuscar engraving engine (window.LEMO).
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  const { B, drawSheet, engraveText, writeScript, roundelFrame, leader, Wash, PAL } = window.LEMO;
  const { xf, shape, clamp, hatch, outline, stroke, RNG, formTone } = B;
  try { ['600 60px "Bodoni Moda"', '500 60px "Bodoni Moda"', 'italic 500 40px "Bodoni Moda"', '400 60px "Pinyon Script"'].forEach((f) => document.fonts.load(f, 'AaZz09×½%')); } catch (e) { /* render anyway */ }

  // ---------- BEATS: phrases.json from the Kokoro voiceover (am_michael) ----------
  const P = [{"s": 0.25, "e": 3.61, "text": "Your bed can hold millions of tiny animals that eat your skin.", "words": [["your", 0.25], ["bed", 0.52], ["can", 0.72], ["hold", 0.92], ["millions", 1.19], ["of", 1.73], ["tiny", 1.86], ["animals", 2.13], ["that", 2.61], ["eat", 2.87], ["your", 3.08], ["skin", 3.35]]}, {"s": 3.84, "e": 5.18, "text": "They live in your dust.", "words": [["they", 3.84], ["live", 4.14], ["in", 4.44], ["your", 4.59], ["dust", 4.88]]}, {"s": 5.34, "e": 8.52, "text": "And you probably think dust is mostly dead skin, right?", "words": [["and", 5.34], ["you", 5.55], ["probably", 5.77], ["think", 6.35], ["dust", 6.71], ["is", 7.0], ["mostly", 7.15], ["dead", 7.58], ["skin", 7.87], ["right", 8.16]]}, {"s": 9.39, "e": 10.0, "text": "Nope.", "words": [["nope", 9.39]]}, {"s": 10.24, "e": 15.81, "text": "In one Arizona study, over sixty percent of house dust came in from outside.", "words": [["in", 10.24], ["one", 10.42], ["arizona", 10.69], ["study", 11.33], ["over", 11.79], ["sixty", 12.15], ["percent", 12.61], ["of", 13.25], ["house", 13.43], ["dust", 13.89], ["came", 14.25], ["in", 14.62], ["from", 14.8], ["outside", 15.17]]}, {"s": 16.34, "e": 18.41, "text": "Soil. Pollen. Whatever's on your shoes.", "words": [["soil", 16.34], ["pollen", 16.62], ["whatevers", 17.03], ["on", 17.66], ["your", 17.79], ["shoes", 18.07]]}, {"s": 18.56, "e": 22.14, "text": "But you still shed about five hundred million skin cells a day.", "words": [["but", 18.56], ["you", 18.78], ["still", 18.99], ["shed", 19.34], ["about", 19.62], ["five", 19.97], ["hundred", 20.25], ["million", 20.74], ["skin", 21.23], ["cells", 21.51], ["a", 21.86], ["day", 21.93]]}, {"s": 22.98, "e": 23.98, "text": "And that's dinner.", "words": [["and", 22.98], ["thats", 23.2], ["dinner", 23.55]]}, {"s": 24.27, "e": 27.02, "text": "Dust mites. Eight legs, half a millimetre long.", "words": [["dust", 24.27], ["mites", 24.57], ["eight", 24.94], ["legs", 25.31], ["half", 25.61], ["a", 25.91], ["millimetre", 25.98], ["long", 26.73]]}, {"s": 27.15, "e": 30.02, "text": "They never drink. They soak water straight out of the air.", "words": [["they", 27.15], ["never", 27.4], ["drink", 27.71], ["they", 28.02], ["soak", 28.27], ["water", 28.52], ["straight", 28.83], ["out", 29.33], ["of", 29.52], ["the", 29.64], ["air", 29.83]]}, {"s": 30.2, "e": 32.57, "text": "And that itchy sneeze? Not the mites.", "words": [["and", 30.2], ["that", 30.44], ["itchy", 30.77], ["sneeze", 31.18], ["not", 31.67], ["the", 31.92], ["mites", 32.17]]}, {"s": 33.45, "e": 34.26, "text": "Their poop.", "words": [["their", 33.45], ["poop", 33.9]]}, {"s": 34.36, "e": 37.87, "text": "So be honest. When did you last wash your pillowcase?", "words": [["so", 34.36], ["be", 34.52], ["honest", 34.69], ["when", 35.19], ["did", 35.53], ["you", 35.78], ["last", 36.03], ["wash", 36.37], ["your", 36.7], ["pillowcase", 37.04]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  window.BEATS = BEATS; window.DURATION = DURATION;
  const gap = (i) => +((P[i - 1].e + P[i].s) / 2).toFixed(2);
  const CUT = { dust: gap(1), out: gap(4), shed: gap(6), dinner: gap(7), facts: gap(8), sneeze: gap(10), ask: gap(12) };
  const LAY = 0.36;

  const ph = (t, a, b) => clamp((t - a) / (b - a));
  const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const eo = (x) => 1 - Math.pow(1 - x, 3);
  const back = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const LV = [-0.55, -0.65];
  const C = { amber: '#c8954a', rose: '#b86a5a', madder: '#9c2f2a', water: '#6f93a6', soil: '#8a6a44', pollen: '#d1a63a', poop: '#6e4a2c', skin: '#d9a98a', slip: '#f4ecd8', sage: '#7f9a7a' };

  // ---------- geometry helpers ----------
  function sm(pts, closed = true) {
    const n = pts.length, Q = (i) => pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const p0 = Q(i - 1), p1 = Q(i), p2 = Q(i + 1), p3 = Q(i + 2);
      d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
    }
    return d + (closed ? ' Z' : '');
  }
  function tube(pts, ws, capA = false) {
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
  let OCCPAT = null;
  function occlude(ctx, shapes, a = 1) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
    if (!OCCPAT) OCCPAT = ctx.createPattern(sheet('band'), 'repeat');
    ctx.fillStyle = OCCPAT; for (const sh of shapes) ctx.fill(sh.path, 'nonzero'); ctx.restore();
  }
  function washFill(ctx, path, col, a) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = H.rgba(col, a); ctx.fill(path); ctx.restore(); }

  // ---------- THE MITE (top view, mouth up; local units, centre 0,0; s = scale at build) ----------
  // Legs are separate inks built in their own frame (hip at 0,0, pointing +x) so they can swing while walking.
  const HIPS = [[62, -112, -0.95], [100, -58, -0.32], [108, 52, 0.38], [80, 118, 0.95]]; // x, y, base angle (right side)
  function buildMite(s, seed = 300) {
    const f = xf(0, 0, s), sp = 3.4;
    const legs = HIPS.map((hp, i) => {
      const ink = new B.Ink(), lf = xf(0, 0, s), len = i === 0 ? 1.12 : i === 3 ? 1.05 : 0.95;
      const pts = [[0, 0], [62 * len, -6], [118 * len, 8], [170 * len, 34], [196 * len, 52]];
      const sh = engr(ink, shape(sm(tube(pts, [40, 33, 27, 19, 12])), lf), lf, { seed: seed + i * 3, base: 0.16, spacing: sp * 0.9 });
      ink.group('ol'); // joints and bristles
      [[62, -6], [118, 8], [170, 34]].forEach(([x, y], k) => { stroke(ink, [lf([x * len - 4, y - 20 + k * 3]), lf([x * len + 3, y + 1]), lf([x * len - 3, y + 20 - k * 2])], 1.6, { taper: 5 }); });
      stroke(ink, [lf([196 * len, 52]), lf([214 * len, 64]), lf([222 * len, 80])], 1.3, { taper: 4 }); // claw
      for (let k = 0; k < 4; k++) { const x = (40 + k * 40) * len, y = k * 9 - 6; stroke(ink, [lf([x, y - 12]), lf([x + 18, y - 34]), lf([x + 40, y - 46])], 0.9, { taper: 8 }); }
      done(ink); return { ink, sh };
    });
    const gn = new B.Ink();
    const gnSh = engr(gn, sm([[-36, -128], [-30, -184], [-14, -212], [0, -218], [14, -212], [30, -184], [36, -128]]), f, { seed: seed + 40, base: 0.22, spacing: sp * 0.85 });
    gn.group('ol'); stroke(gn, [f([-8, -210]), f([-4, -236]), f([-10, -252])], 1.6, { taper: 4 }); stroke(gn, [f([8, -210]), f([4, -236]), f([10, -252])], 1.6, { taper: 4 });
    done(gn);
    const body = new B.Ink();
    const bodyPts = [[0, -158], [64, -150], [110, -98], [128, -10], [122, 84], [88, 150], [0, 176], [-88, 150], [-122, 84], [-128, -10], [-110, -98], [-64, -150]];
    const bSh = engr(body, sm(bodyPts), f, { seed: seed + 50, base: 0.06, spacing: sp * 0.95 });
    body.group('ol'); // setae: long rear hairs and side bristles
    [[-46, 168, -80, 330], [46, 168, 80, 330], [-20, 176, -30, 300], [20, 176, 30, 300]].forEach(([a, b, c, d]) => stroke(body, [f([a, b]), f([(a + c) / 2 + (a < 0 ? -6 : 6), (b + d) / 2]), f([c, d])], 1.2, { taper: 30 }));
    [[-124, 30, -190, 10], [124, 30, 190, 10], [-104, -110, -160, -150], [104, -110, 160, -150], [-110, 110, -170, 150], [110, 110, 170, 150]].forEach(([a, b, c, d]) => stroke(body, [f([a, b]), f([c, d])], 1.0, { taper: 20 }));
    // dorsal shield line
    stroke(body, [f([-60, -120]), f([0, -100]), f([60, -120])], 1.4, { taper: 10 });
    done(body);
    const wash = new Wash({ scale: 1.0 }); wash.add({ path: bSh.path, polys: bSh.polys, color: C.amber, origin: f([-30, -40]), t0: -3, dur: 0.4, alpha: 0.45 });
    return { s, legs, gn, gnSh, body, bSh, wash, f };
  }
  // walk: 0 = still, 1 = walking; chew = mouth bob; wetA = water wash alpha
  function drawMite(ctx, M, t, { walk = 1, chew = 0, wetA = 0, inkA = 1 } = {}) {
    ctx.save(); ctx.globalAlpha *= inkA;
    const s = M.s;
    // mouthparts (behind the body)
    ctx.save(); const cb = chew ? Math.sin(t * 22) * 6 * chew * s : 0; ctx.translate(0, cb); M.gn.draw(ctx, 99); ctx.restore();
    for (const side of [1, -1]) {
      HIPS.forEach((hp, i) => {
        const phs = (i % 2 ? Math.PI : 0) + (side < 0 ? Math.PI : 0);
        const sw = walk * Math.sin(t * 7.5 + phs) * 0.16 + Math.sin(t * 1.3 + i) * 0.03;
        ctx.save(); ctx.scale(side, 1); ctx.translate(hp[0] * s, hp[1] * s); ctx.rotate(hp[2] + sw);
        M.legs[i].ink.draw(ctx, 99); ctx.restore();
      });
    }
    occlude(ctx, [M.bSh]);
    M.wash.draw(ctx, t);
    if (wetA > 0) washFill(ctx, M.bSh.path, C.water, 0.4 * wetA);
    M.body.draw(ctx, 99);
    ctx.restore();
  }
  const MBIG = buildMite(1.62, 300);
  // a cached small mite sprite (legs mid-stride) for crowds
  let MSPR = null;
  function miteSprite() { if (MSPR) return MSPR; const c = document.createElement('canvas'); c.width = 520; c.height = 640; const g = c.getContext('2d'); g.translate(260, 330); g.scale(0.62, 0.62); drawMite(g, MBIG, 0.1, { walk: 0.3 }); return (MSPR = c); }
  function smallMite(ctx, x, y, k, ang, t, ph0 = 0) {
    const sp = miteSprite(); ctx.save(); ctx.translate(x, y); ctx.rotate(ang + Math.sin(t * 9 + ph0) * 0.07); const sc = k * (1 + Math.sin(t * 15 + ph0) * 0.02);
    ctx.scale(sc, sc); ctx.drawImage(sp, -260, -330); ctx.restore();
  }

  // ---------- skin flakes: thin engraved scales with a flesh wash ----------
  const FLK = {};
  function flakeSprite(i) {
    if (FLK[i]) return FLK[i];
    const R = RNG(500 + i), S = 160, c = document.createElement('canvas'); c.width = S; c.height = S; const g = c.getContext('2d'); g.translate(S / 2, S / 2);
    const n = 9, pts = []; for (let k = 0; k < n; k++) { const a = k / n * TAU, r = 50 + R() * 22; pts.push([Math.cos(a) * r * 1.25, Math.sin(a) * r * 0.8]); }
    const p = new Path2D(); pts.forEach((q, k) => k ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath();
    g.fillStyle = H.rgba(C.skin, 0.75); g.fill(p);
    g.save(); g.clip(p); g.strokeStyle = 'rgba(28,21,16,0.5)'; g.lineWidth = 1.1; for (let k = -80; k < 80; k += 7) { g.beginPath(); g.moveTo(k, -60); g.quadraticCurveTo(k + 10, 0, k - 4, 60); g.globalAlpha = clamp((k + 30) / 110); g.stroke(); } g.restore();
    g.globalAlpha = 1; g.strokeStyle = PAL.ink; g.lineWidth = 2.4; g.lineJoin = 'round'; g.stroke(p);
    g.lineWidth = 1; g.beginPath(); g.moveTo(-30, -10); g.lineTo(10, 6); g.moveTo(-6, 20); g.lineTo(26, 12); g.stroke();
    return (FLK[i] = c);
  }
  function flake(ctx, x, y, size, ang, i = 0, a = 1) { if (a <= 0 || size <= 0) return; const sp = flakeSprite(i % 5), k = size / 120; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(ang); ctx.drawImage(sp, -80 * k, -80 * k, 160 * k, 160 * k); ctx.restore(); }

  // ---------- woven pillow fabric (the hook ground) ----------
  let WEAVE = null;
  function weave() {
    if (WEAVE) return WEAVE;
    const c = document.createElement('canvas'); c.width = W; c.height = HH; const g = c.getContext('2d');
    const R = RNG(77), cell = 120;
    g.lineCap = 'round';
    for (let y = 0; y < HH + cell; y += cell) for (let x = 0; x < W + cell; x += cell) {
      const hor = ((x / cell) + (y / cell)) % 2 === 0;
      for (let k = 0; k < 9; k++) {
        const o = 14 + k * 11, wv = 0.5 + 1.2 * Math.sin((k / 8) * Math.PI); g.strokeStyle = H.rgba(PAL.ink, 0.42); g.lineWidth = wv;
        g.beginPath(); if (hor) { g.moveTo(x + 6, y + o + (R() - 0.5) * 2); g.quadraticCurveTo(x + cell / 2, y + o - 5, x + cell - 6, y + o + (R() - 0.5) * 2); }
        else { g.moveTo(x + o + (R() - 0.5) * 2, y + 6); g.quadraticCurveTo(x + o - 5, y + cell / 2, x + o + (R() - 0.5) * 2, y + cell - 6); } g.stroke();
      }
    }
    return (WEAVE = c);
  }

  // ---------- camera: a loupe over the sheet with a slow drift that never stops ----------
  function cam(ctx, t, keys) {
    let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
    const [t0, x0, y0, z0] = keys[i], [t1, x1, y1, z1] = keys[Math.min(i + 1, keys.length - 1)], u = t1 > t0 ? eio(ph(t, t0, t1)) : 1;
    const iz = 1 / z0 + (1 / z1 - 1 / z0) * u, z = 1 / iz;
    const cx = x0 + (x1 - x0) * u + Math.sin(t * 0.8) * 7, cy = y0 + (y1 - y0) * u + Math.cos(t * 0.63) * 6;
    ctx.translate(W / 2, HH / 2); ctx.scale(z, z); ctx.translate(-cx, -cy); return { cx, cy, z };
  }
  const plateTitle = (ctx, num, a = 1) => engraveText(ctx, 'PLATE ' + num, W / 2, 212, { size: 28, weight: 500, track: 0.3, alpha: 0.8 * a });
  function stampMark(ctx, txt, x, y, p, { rot = -0.14, size = 92, col = C.madder } = {}) {
    if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const k = 1.6 - 0.6 * eo(p); ctx.scale(k, k); ctx.globalAlpha = Math.min(1, p * 3);
    ctx.font = `600 ${size}px "Bodoni Moda"`; const tw = ctx.measureText(txt).width + 60;
    ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.strokeRect(-tw / 2, -size * 0.75, tw, size * 1.4); ctx.lineWidth = 2; ctx.strokeRect(-tw / 2 + 10, -size * 0.75 + 10, tw - 20, size * 1.4 - 20);
    engraveText(ctx, txt, 0, size * 0.33, { size, weight: 600, track: 0.06, color: col }); ctx.restore();
  }

  // ================= scenes =================
  const S = {};
  // 1. HOOK: the finished mite, huge, walking over pillow threads and chewing a skin flake
  S.hook = (ctx, t) => {
    ctx.drawImage(sheet(), 0, 0);
    ctx.save(); const cm = cam(ctx, t, [[0, 540, 1000, 1.0], [CUT.dust, 540, 1010, 1.06]]);
    ctx.save(); ctx.translate(-((t * 26) % 120), -((t * 10) % 120)); ctx.drawImage(weave(), -120, -120); ctx.restore();
    // flakes lying on the fabric; the one in front of the mouth gets bitten
    flake(ctx, 210, 1420, 120, 0.6, 1); flake(ctx, 900, 560, 100, -0.4, 2); flake(ctx, 880, 1460, 90, 1.1, 3);
    const bite = 1 - 0.35 * ((t * 1.1) % 1);
    flake(ctx, 540, 520, 150 * bite, 0.2 + Math.sin(t * 5) * 0.05, 0);
    ctx.save(); ctx.translate(540, 1010 + Math.sin(t * 7.5) * 6); ctx.rotate(Math.sin(t * 1.1) * 0.03); drawMite(ctx, MBIG, t, { walk: 1, chew: 1 }); ctx.restore();
    ctx.restore();
    // hook text: full size, full opacity at t = 0; lifted off before the captions start
    const out = ph(t, 1.45, 1.75);
    if (out < 1) { ctx.save(); ctx.translate(0, -60 * eio(out)); ctx.globalAlpha = 1 - out;
      ctx.fillStyle = H.rgba(PAL.paper, 0.86); ctx.fillRect(110, 190, 860, 250);
      engraveText(ctx, 'YOUR PILLOW', W / 2, 315, { size: 118, weight: 600, track: 0.02 }); writeScript(ctx, 'is alive', W / 2, 420, { size: 96, color: C.madder }); ctx.restore(); }
    if (t > 1.75) { ctx.fillStyle = H.rgba(PAL.paper, 0.8 * ph(t, 1.75, 2.0)); ctx.fillRect(150, 180, 780, 170);
      plateTitle(ctx, 'I', ph(t, 1.75, 2.1)); engraveText(ctx, 'THE DUST MITE', W / 2, 315, { size: 76, weight: 600, track: 0.1, p: ph(t, 1.8, 2.4) }); }
    // natural-size tag
    if (t < 1.75) engraveText(ctx, '×200', 900, 1650, { size: 44, weight: 600, alpha: 0.85 });
  };

  // 2. DUST: a dust bunny on the floorboards; "dead skin, right?" ... NOPE
  const bunnyInk = (() => {
    const ink = new B.Ink(), R = RNG(90), cx = 540, cy = 1000;
    ink.group('ol');
    for (let i = 0; i < 150; i++) { // tangled fibres
      let a = R() * TAU, r = Math.sqrt(R()) * 300, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.72, dir = R() * TAU; const pts = [[x, y]];
      for (let k = 0; k < 6; k++) { dir += (R() - 0.5) * 1.4; x += Math.cos(dir) * 34; y += Math.sin(dir) * 26; pts.push([x, y]); }
      stroke(ink, pts, 0.8 + R() * 1.3, { taper: 20 });
    }
    ink.group('h1'); for (let i = 0; i < 26; i++) { const y = cy + 60 + i * 9; const half = Math.sqrt(Math.max(0, 1 - Math.pow((y - cy) / 230, 2))) * 290; if (half > 20) stroke(ink, [[cx - half, y], [cx + half * 0.2, y + 3], [cx + half, y]], 1.0, { taper: 40 }); }
    // floorboards
    ink.group('h2'); for (let k = 0; k < 6; k++) { const y = 1280 + k * 70; stroke(ink, [[60, y], [1020, y + 6]], 2.0, { taper: 40 }); for (let j = 0; j < 4; j++) stroke(ink, [[80, y + 14 + j * 13], [1000, y + 18 + j * 13]], 0.6, { taper: 80 }); }
    done(ink); return ink;
  })();
  const DUSTF = (() => { const R = RNG(12), out = []; for (let i = 0; i < 14; i++) { const a = R() * TAU, r = Math.sqrt(R()) * 230; out.push([540 + Math.cos(a) * r, 990 + Math.sin(a) * r * 0.65, 44 + R() * 30, R() * TAU]); } return out; })();
  S.dust = (ctx, t) => {
    ctx.drawImage(sheet(), 0, 0);
    const tN = w(3, 'nope');
    ctx.save(); cam(ctx, t, [[CUT.dust, 540, 1000, 1.6], [w(1, 'dust'), 540, 1010, 1.3], [w(2, 'skin'), 520, 1000, 1.4], [CUT.out, 540, 1010, 1.32]]);
    ctx.save(); ctx.translate(540, 1000); ctx.rotate(Math.sin(t * 1.7) * 0.03); ctx.scale(1 + Math.sin(t * 2.3) * 0.015, 1 - Math.sin(t * 2.3) * 0.015); ctx.translate(-540, -1000);
    bunnyInk.draw(ctx, 99);
    const sk = ph(t, w(2, 'dead') - 0.1, w(2, 'skin') + 0.3);
    DUSTF.forEach(([x, y, s, a], i) => flake(ctx, x + Math.sin(t * 2 + i) * 4, y, s * (0.7 + 0.3 * sk), a + t * 0.2, i, 0.55 + 0.45 * sk));
    // the mite we came from, tiny, shuffling across the fibres
    smallMite(ctx, 420 + Math.sin(t * 0.9) * 60, 930, 0.18, 0.7, t, 1); smallMite(ctx, 690, 1060 + Math.sin(t) * 20, 0.15, -0.9, t, 2);
    ctx.restore();
    ctx.restore();
    plateTitle(ctx, 'II'); engraveText(ctx, 'HOUSE DUST', W / 2, 315, { size: 76, weight: 600, track: 0.1, p: ph(t, w(1, 'dust') - 0.2, w(1, 'dust') + 0.3) });
    // label with a leader: "dead skin?"
    const lp = ph(t, w(2, 'dead') - 0.15, w(2, 'skin') + 0.4);
    if (lp > 0) { leader(ctx, [620, 900], [760, 640], { p: lp, w: 1.4 }); writeScript(ctx, 'dead skin?', 770, 600, { size: 74, p: ph(t, w(2, 'skin') - 0.1, w(2, 'right') + 0.2) }); }
    const np = ph(t, tN - 0.08, tN + 0.12);
    if (np > 0) { ctx.save(); ctx.strokeStyle = C.madder; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(600, 588); ctx.lineTo(600 + 360 * eo(np), 600); ctx.stroke(); ctx.restore();
      stampMark(ctx, 'NOPE', 540, 760, np, { size: 120 }); }
  };

  // 3. OUTSIDE: a house in section; soil and pollen blow in through the open door; 60% roundel; then soil, pollen, shoes
  const houseInk = (() => {
    const ink = new B.Ink(), f = xf();
    engr(ink, 'M 200 820 L 540 560 L 880 820 L 840 820 L 540 600 L 240 820 Z', f, { seed: 401, base: 0.3, spacing: 4.2, contour: false, angle: 0.5 }); // roof
    engr(ink, 'M 250 820 L 830 820 L 830 1400 L 250 1400 Z M 278 848 L 278 1372 L 802 1372 L 802 848 Z', f, { seed: 402, base: 0.05, spacing: 4, contour: false, angle: 1.2 }); // walls (section)
    engr(ink, 'M 250 1120 L 278 1120 L 278 1372 L 250 1372 Z', f, { seed: 404, base: 0.5, spacing: 3 }); // door jamb shadow
    ink.group('ol'); stroke(ink, [[100, 1400], [980, 1400]], 3.4, { taper: 10 }); for (let k = 0; k < 7; k++) stroke(ink, [[100 + k * 18, 1412 + k * 9], [980 - k * 30, 1412 + k * 9]], 1.0, { taper: 50 }); // ground
    // open door: a leaf swung outward
    engr(ink, 'M 250 1120 L 170 1150 L 170 1420 L 250 1400 Z', f, { seed: 405, base: 0.15, spacing: 3.6, contour: false, angle: 1.4 });
    // window, rug and chair inside
    engr(ink, 'M 600 930 L 740 930 L 740 1060 L 600 1060 Z M 612 942 L 612 1048 L 728 1048 L 728 942 Z', f, { seed: 406, base: 0.1, spacing: 3.5 });
    ink.group('ol'); stroke(ink, [[670, 930], [670, 1060]], 1.6, { taper: 5 }); stroke(ink, [[600, 995], [740, 995]], 1.6, { taper: 5 });
    engr(ink, 'M 470 1290 L 520 1150 L 560 1150 L 540 1290 L 640 1290 L 640 1372 L 620 1372 L 620 1310 L 500 1310 L 490 1372 L 470 1372 Z', f, { seed: 407, base: 0.2, spacing: 3.4 }); // chair
    done(ink); return ink;
  })();
  function pollenGrain(ctx, x, y, r, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.fillStyle = H.rgba(C.pollen, 0.75); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = Math.max(1, r / 12); ctx.stroke(); for (let k = 0; k < 14; k++) { const an = k / 14 * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(an) * r, Math.sin(an) * r); ctx.lineTo(Math.cos(an) * r * 1.3, Math.sin(an) * r * 1.3); ctx.stroke(); }
    ctx.lineWidth = Math.max(0.7, r / 22); for (let k = -r; k < r; k += r / 4) { ctx.beginPath(); ctx.arc(r * 0.2, r * 0.2, Math.max(1, r * 0.8 - Math.abs(k) * 0.3), 0, Math.PI * 0.6); ctx.stroke(); } ctx.restore(); }
  function soilClod(ctx, x, y, r, seed, a = 1) { const R = RNG(seed); ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.beginPath(); for (let k = 0; k < 8; k++) { const an = k / 8 * TAU, rr = r * (0.75 + R() * 0.4); ctx[k ? 'lineTo' : 'moveTo'](Math.cos(an) * rr, Math.sin(an) * rr * 0.8); } ctx.closePath();
    ctx.fillStyle = H.rgba(C.soil, 0.7); ctx.fill(); ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(28,21,16,0.55)'; ctx.lineWidth = Math.max(0.8, r / 16); for (let k = -r; k < r; k += Math.max(3, r / 6)) { ctx.beginPath(); ctx.moveTo(k, r); ctx.lineTo(k + r, -r); ctx.stroke(); } ctx.restore();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = Math.max(1.2, r / 10); ctx.stroke(); ctx.restore(); }
  function shoe(ctx, x, y, k, a = 1) { // sole seen from below
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(k, k);
    const p = new Path2D(sm([[0, -120], [40, -110], [52, -60], [44, 10], [36, 60], [40, 110], [20, 135], [-20, 135], [-40, 110], [-36, 60], [-48, 0], [-50, -70], [-36, -112]]));
    ctx.fillStyle = H.rgba(C.soil, 0.45); ctx.fill(p); ctx.save(); ctx.clip(p); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.4; for (let yy = -110; yy < 140; yy += 18) { ctx.beginPath(); ctx.moveTo(-60, yy); ctx.lineTo(-20, yy - 8); ctx.lineTo(20, yy); ctx.lineTo(60, yy - 8); ctx.stroke(); } ctx.restore();
    ctx.lineWidth = 4; ctx.stroke(p); ctx.restore(); }
  const STREAM = (() => { const R = RNG(33), out = []; for (let i = 0; i < 26; i++) out.push({ y: 1180 + R() * 200, sp: 0.35 + R() * 0.4, ph: R(), k: R() < 0.5 ? 0 : 1, r: 9 + R() * 9, seed: 40 + i }); return out; })();
  S.out = (ctx, t) => {
    ctx.drawImage(sheet(), 0, 0);
    const t60 = w(4, 'sixty'), tO = w(4, 'outside'), tSoil = w(5, 'soil'), tPol = w(5, 'pollen'), tShoe = w(5, 'shoes');
    ctx.save(); cam(ctx, t, [[CUT.out, 540, 1050, 1.0], [tO, 520, 1060, 1.05], [CUT.shed, 540, 1040, 1.0]]);
    houseInk.draw(ctx, 99);
    // wind lines
    ctx.save(); ctx.strokeStyle = H.rgba(PAL.ink, 0.6); ctx.lineCap = 'round'; for (let k = 0; k < 5; k++) { const u = (t * 0.7 + k / 5) % 1, x = 40 + u * 360, y = 1170 + k * 44; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 50, y - 12, x + 110, y); ctx.stroke(); } ctx.restore();
    // particles stream in through the door and settle in a pile on the floor
    const pile = ph(t, CUT.out, tO + 1.5);
    STREAM.forEach((q, i) => { const u = (t * q.sp + q.ph) % 1; const x = 40 + u * 700, y = q.y + Math.sin(u * 9 + i) * 20 + Math.max(0, (x - 520)) * 0.5;
      if (y > 1365) return; q.k ? pollenGrain(ctx, x, y, q.r) : soilClod(ctx, x, y, q.r, q.seed); });
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = H.rgba(C.soil, 0.5); ctx.beginPath(); ctx.ellipse(650, 1372, 150 * (0.4 + 0.6 * pile), 40 * (0.4 + 0.6 * pile), 0, Math.PI, TAU); ctx.fill(); ctx.restore();
    ctx.restore();
    plateTitle(ctx, 'III'); engraveText(ctx, 'ARIZONA, 2009', W / 2, 315, { size: 72, weight: 600, track: 0.1, p: ph(t, w(4, 'arizona') - 0.1, w(4, 'arizona') + 0.5) });
    // 60% roundel, then three specimen roundels
    const fly = ph(t, tSoil - 0.35, tSoil - 0.05);
    const rp = ph(t, t60 - 0.25, t60 + 0.15);
    if (rp > 0 && fly < 1) {
      const x = 540, y = 560 - 400 * eio(fly), r = 175 * eo(rp);
      ctx.save(); ctx.fillStyle = H.rgba('#efe4c8', 0.95); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
      const fill = 0.6 * eio(ph(t, t60, w(4, 'percent') + 0.3)), a0 = -Math.PI / 2;
      ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = H.rgba(C.soil, 0.55); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * 0.86, a0, a0 + fill * TAU); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * 0.86, a0 + fill * TAU, a0 + TAU); ctx.closePath(); ctx.clip(); ctx.strokeStyle = H.rgba(PAL.ink, 0.5); ctx.lineWidth = 1.2; for (let k = -r; k < r; k += 8) { ctx.beginPath(); ctx.moveTo(x + k, y - r); ctx.lineTo(x + k + r * 0.5, y + r); ctx.stroke(); } ctx.restore();
      roundelFrame(ctx, x, y, r, { p: 1, w: 3 });
      engraveText(ctx, Math.round(fill * 100) + '%', x - 20, y + 40, { size: 110 * (r / 175), weight: 600 });
      writeScript(ctx, 'from outside', x + 230, y + 150, { size: 56, p: ph(t, tO - 0.1, tO + 0.6) });
    }
    [[tSoil, 'SOIL', 200], [tPol, 'POLLEN', 540], [tShoe, 'SHOES', 880]].forEach(([at, lab, x], i) => {
      const p = ph(t, at - 0.2, at + 0.12); if (p <= 0) return; const y = 540, r = 140 * back(p);
      ctx.save(); ctx.fillStyle = H.rgba('#efe4c8', 0.95); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
      const j = Math.sin(t * 6 + i) * 4;
      if (i === 0) { soilClod(ctx, x - 30, y - 10 + j, 50, 7); soilClod(ctx, x + 45, y + 30, 32, 8); soilClod(ctx, x + 20, y - 60, 22, 9); }
      if (i === 1) { pollenGrain(ctx, x, y + j, 62); pollenGrain(ctx, x + 70, y + 64, 24); }
      if (i === 2) { ctx.translate(x, y); ctx.rotate(0.5 + Math.sin(t * 3) * 0.05); shoe(ctx, 0, 0, 0.82); }
      ctx.restore(); roundelFrame(ctx, x, y, r, { p: 1, w: 3 });
      engraveText(ctx, lab, x, y - r - 24, { size: 44, weight: 600, track: 0.12, p: ph(t, at, at + 0.3) });
    });
  };

  // 4. SHED: an arm in section; flakes peel off and drift down; the count climbs to 500,000,000 a day
  const armInk = (() => {
    const ink = new B.Ink(), f = xf();
    const arm = engr(ink, shape(sm(tube([[-100, 1240], [240, 1080], [560, 950], [880, 820], [1180, 700]], [340, 320, 296, 276, 268]))), f, { seed: 601, base: 0.07, spacing: 4.2 });
    ink.group('ol'); for (let k = 0; k < 30; k++) { const u = k / 30, x = -60 + u * 1200, y = 1240 - u * 540; stroke(ink, [[x, y - 150], [x + 10, y - 110]], 0.9, { taper: 6 }); } // arm hairs
    done(ink); return { ink, arm };
  })();
  const SHEDF = (() => { const R = RNG(61), out = []; for (let i = 0; i < 30; i++) out.push({ x: R() * 1080, ph: R(), sp: 0.22 + R() * 0.2, s: 34 + R() * 40, a: R() * TAU, i }); return out; })();
  S.shed = (ctx, t) => {
    ctx.drawImage(sheet(), 0, 0);
    ctx.save(); cam(ctx, t, [[CUT.shed, 540, 940, 1.0], [w(6, 'million'), 540, 960, 1.08], [CUT.dinner, 540, 960, 1.1]]);
    ctx.save(); ctx.translate(0, Math.sin(t * 1.4) * 10); ctx.rotate(Math.sin(t * 0.9) * 0.01); armInk.ink.draw(ctx, 99);
    washFill(ctx, armInk.arm.path, C.skin, 0.28);
    ctx.restore();
    SHEDF.forEach((q) => { const u = (t * q.sp + q.ph) % 1, x0 = q.x, y0 = 1200 - (x0 / 1080) * 460 + 120; const x = x0 + Math.sin(u * 6 + q.i) * 40 + u * 40, y = y0 + u * 520;
      flake(ctx, x, y, q.s * (1 - u * 0.3), q.a + u * 4, q.i, ph(u, 0, 0.1) * (1 - ph(u, 0.85, 1))); });
    ctx.restore();
    plateTitle(ctx, 'IV'); engraveText(ctx, 'YOU SHED', W / 2, 315, { size: 76, weight: 600, track: 0.1, p: ph(t, w(6, 'shed') - 0.2, w(6, 'shed') + 0.3) });
    // counter on a paper slip
    const c0 = w(6, 'five'), c1 = w(6, 'million') + 0.4, v = Math.round(500e6 * eio(ph(t, c0 - 0.2, c1)) / 1e5) * 1e5;
    const cp = ph(t, c0 - 0.4, c0 - 0.1);
    if (cp > 0) { ctx.save(); ctx.globalAlpha = cp; ctx.fillStyle = H.rgba(C.slip, 0.95); ctx.fillRect(80, 400, 920, 260); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.strokeRect(80, 400, 920, 260); ctx.lineWidth = 0.9; ctx.strokeRect(92, 412, 896, 236); ctx.restore();
      engraveText(ctx, v.toLocaleString('en-US'), W / 2, 540, { size: 112, weight: 600, alpha: cp });
      writeScript(ctx, 'skin cells a day', W / 2, 625, { size: 64, p: ph(t, w(6, 'skin') - 0.1, w(6, 'day') + 0.2) }); }
  };

  // 5. DINNER: push in; the mite seizes a falling flake and eats it
  S.dinner = (ctx, t) => {
    ctx.drawImage(sheet(), 0, 0);
    const td = w(7, 'dinner');
    ctx.save(); cam(ctx, t, [[CUT.dinner, 540, 1000, 1.0], [td, 540, 880, 1.22], [CUT.facts, 540, 860, 1.28]]);
    ctx.save(); ctx.translate(-((t * 20) % 120), 0); ctx.drawImage(weave(), -120, 0); ctx.restore();
    const fall = eio(ph(t, CUT.dinner, td - 0.05)), eat = ph(t, td, CUT.facts + 0.4);
    flake(ctx, 540 + (1 - fall) * 160, 200 + fall * 400, 170 * (1 - 0.6 * eat), 0.3 + fall * 2 + Math.sin(t * 9) * 0.06 * eat, 4);
    ctx.save(); ctx.translate(540, 1000 + Math.sin(t * 7.5) * 4); drawMite(ctx, MBIG, t, { walk: 0.4, chew: eat > 0 ? 1 : 0.2 }); ctx.restore();
    // crumbs
    if (eat > 0) for (let k = 0; k < 6; k++) { const u = ((t - td) * 1.4 + k / 6) % 1; flake(ctx, 540 + (k - 2.5) * 40 + u * (k - 2.5) * 30, 610 + u * 120, 18, k, k, 1 - u); }
    ctx.restore();
    plateTitle(ctx, 'V'); stampMark(ctx, 'DINNER', 540, 400, ph(t, td - 0.08, td + 0.12), { size: 110, rot: -0.08 });
  };

  // 6. FACTS: the specimen plate: eight legs numbered, half a millimetre; it drinks the air
  const DROPS = (() => { const R = RNG(71), out = []; for (let i = 0; i < 22; i++) { const a = R() * TAU; out.push({ a, r0: 520 + R() * 160, ph: R(), sp: 0.5 + R() * 0.4 }); } return out; })();
  const glassInk = (() => { const ink = new B.Ink(); engr(ink, 'M 120 1260 L 260 1260 L 244 1480 L 136 1480 Z M 134 1276 L 150 1464 L 230 1464 L 246 1276 Z', xf(), { seed: 801, base: 0.0, spacing: 4 }); ink.group('h1'); for (let k = 0; k < 6; k++) stroke(ink, [[146 + k * 4, 1300], [156 + k * 4, 1450]], 0.7, { taper: 30 }); done(ink); return ink; })();
  S.facts = (ctx, t) => {
    ctx.drawImage(sheet(), 0, 0);
    const tL = w(8, 'eight'), tH = w(8, 'half'), tD = w(9, 'drink'), tA = w(9, 'air'), tSoak = w(9, 'soak');
    ctx.save(); cam(ctx, t, [[CUT.facts, 540, 1020, 1.0], [tL, 540, 1040, 0.84], [tSoak, 540, 1030, 0.86], [CUT.sneeze, 540, 1020, 0.92]]);
    const MX = 540, MY = 1060;
    ctx.save(); ctx.translate(MX, MY); drawMite(ctx, MBIG, t, { walk: 0.8, wetA: eio(ph(t, tSoak, tA + 0.4)) }); ctx.restore();
    // eight legs, numbered one by one (right side then left)
    const nums = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
    for (let i = 0; i < 8; i++) { const side = i < 4 ? 1 : -1, hp = HIPS[i % 4], a = hp[2], L = 300;
      const x = MX + side * (hp[0] * MBIG.s + Math.cos(a) * L), y = MY + hp[1] * MBIG.s + Math.sin(a) * L;
      const p = ph(t, tL - 0.2 + i * 0.09, tL + i * 0.09); if (p > 0 && t < tD) engraveText(ctx, nums[i], x + side * 40, y + 20, { size: 64, weight: 600, color: C.madder, p }); }
    // water vapour drawn into the body
    if (t > tSoak - 0.4) DROPS.forEach((d, i) => { const u = ((t - tSoak + 0.4) * d.sp + d.ph) % 1, r = d.r0 * (1 - eio(u)) + 60, x = MX + Math.cos(d.a + u) * r, y = MY + Math.sin(d.a + u) * r * 1.1;
      ctx.save(); ctx.globalAlpha = 1 - u * 0.6; ctx.fillStyle = H.rgba(C.water, 0.7); ctx.beginPath(); ctx.arc(x, y, 12 * (1 - u * 0.5), 0, TAU); ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore(); });
    ctx.restore();
    plateTitle(ctx, 'VI'); engraveText(ctx, 'DERMATOPHAGOIDES', W / 2, 300, { size: 58, weight: 600, track: 0.06 }); writeScript(ctx, 'the skin eater', W / 2, 380, { size: 56 });
    // half a millimetre: ruler with the mite at natural size
    const hp = ph(t, tH - 0.2, tH + 0.2);
    if (hp > 0 && t < tD - 0.1) { ctx.save(); ctx.globalAlpha = Math.min(1, hp * 2); ctx.fillStyle = H.rgba(C.slip, 0.95); ctx.fillRect(140, 425, 800, 190); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.4; ctx.strokeRect(140, 425, 800, 190);
      ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(190, 465); ctx.lineTo(890, 465); ctx.stroke(); for (let k = 0; k <= 10; k++) { ctx.beginPath(); ctx.moveTo(190 + k * 70, 465); ctx.lineTo(190 + k * 70, 465 + (k % 5 ? 16 : 30)); ctx.stroke(); }
      ctx.restore(); engraveText(ctx, '½ mm', 340, 585, { size: 80, weight: 600, p: hp });
      ctx.save(); ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.arc(600, 560, 3, 0, TAU); ctx.fill(); ctx.restore(); leader(ctx, [606, 556], [680, 540], { p: hp, w: 1 }); writeScript(ctx, 'actual size', 690, 565, { size: 44, p: hp, align: 'left' }); }
    // never drink: a glass, struck out
    const gp = ph(t, tD - 0.25, tD + 0.05);
    if (gp > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, gp * 2); ctx.translate(0, 40 * (1 - eo(gp))); glassInk.draw(ctx, 99); washFill(ctx, new Path2D('M 140 1340 L 240 1340 L 230 1464 L 150 1464 Z'), C.water, 0.5);
      const xp = ph(t, tD, tD + 0.2); ctx.strokeStyle = C.madder; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(100, 1240); ctx.lineTo(100 + 180 * xp, 1240 + 260 * xp); ctx.moveTo(280, 1240); ctx.lineTo(280 - 180 * xp, 1240 + 260 * xp); ctx.stroke(); ctx.restore();
      writeScript(ctx, 'drinks the air', 540, 540, { size: 80, p: ph(t, tSoak, tA + 0.3), color: '#3f6375' }); }
  };

  // 7. SNEEZE: ACHOO! -> not the mites -> their droppings
  const tissueInk = (() => { const ink = new B.Ink(), f = xf(); engr(ink, 'M 300 1180 L 780 1180 L 820 1420 L 260 1420 Z', f, { seed: 901, base: 0.1, spacing: 4, contour: false, angle: 0.6 });
    engr(ink, sm([[470, 1190], [500, 1060], [560, 990], [610, 1040], [600, 1120], [620, 1190]]), f, { seed: 902, base: 0.02, spacing: 4 }); ink.group('ol'); stroke(ink, [[430, 1180], [650, 1180]], 3, { taper: 6 }); done(ink); return ink; })();
  const PELLETS = (() => { const R = RNG(91), out = []; for (let i = 0; i < 26; i++) { const a = R() * TAU, r = Math.sqrt(R()) * 230; out.push([Math.cos(a) * r, Math.sin(a) * r, 18 + R() * 10, R() * TAU]); } return out; })();
  S.sneeze = (ctx, t) => {
    ctx.drawImage(sheet(), 0, 0);
    const tS = w(10, 'sneeze'), tN = w(10, 'not'), tP = w(11, 'poop');
    ctx.save(); cam(ctx, t, [[CUT.sneeze, 540, 1000, 1.0], [tP - 0.2, 540, 980, 1.0], [CUT.ask, 540, 960, 1.08]]);
    const ach = ph(t, tS - 0.2, tS + 0.05), shake = ach > 0 && t < tS + 0.6 ? Math.sin(t * 60) * 8 * (1 - ph(t, tS, tS + 0.6)) : 0;
    if (t < tP - 0.3) { ctx.save(); ctx.translate(shake, 0); tissueInk.draw(ctx, 99); ctx.restore(); }
    if (ach > 0 && t < tP - 0.3) { ctx.save(); ctx.translate(540, 760); ctx.rotate(-0.06); const k = 0.6 + 0.4 * back(ach); ctx.scale(k, k); engraveText(ctx, 'ACHOO!', 0, 0, { size: 170, weight: 600, track: 0.02 }); ctx.restore();
      const R = RNG(5); for (let i = 0; i < 40; i++) { const a = -Math.PI * 0.9 + R() * Math.PI * 0.8, d = (60 + R() * 380) * eo(ph(t, tS, tS + 0.6)); ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.arc(540 + Math.cos(a) * d, 720 + Math.sin(a) * d * 0.6, 2 + R() * 3, 0, TAU); ctx.fill(); } }
    // not the mites: a mite crossed through
    const np = ph(t, tN - 0.15, tN + 0.1);
    if (np > 0 && t < tP - 0.3) { smallMite(ctx, 540, 1000, 0.55 * back(np), 0, t, 3); const xp = ph(t, tN + 0.1, tN + 0.35); ctx.save(); ctx.strokeStyle = C.madder; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(380, 820); ctx.lineTo(380 + 320 * xp, 820 + 360 * xp); ctx.moveTo(700, 820); ctx.lineTo(700 - 320 * xp, 820 + 360 * xp); ctx.stroke(); ctx.restore(); }
    ctx.restore();
    plateTitle(ctx, 'VII'); engraveText(ctx, 'THE ALLERGY', W / 2, 315, { size: 76, weight: 600, track: 0.1 });
    // droppings roundel
    const pp = ph(t, tP - 0.3, tP + 0.05);
    if (pp > 0) { const x = 540, y = 930, r = 320 * back(pp);
      ctx.save(); ctx.fillStyle = H.rgba('#efe4c8', 0.97); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); ctx.translate(x, y); ctx.scale(r / 330, r / 330);
      PELLETS.forEach(([px, py, s, a], i) => { ctx.save(); ctx.translate(px + Math.sin(t * 2 + i) * 3, py); ctx.rotate(a); ctx.fillStyle = H.rgba(C.poop, 0.7); ctx.beginPath(); ctx.ellipse(0, 0, s * 1.4, s, 0, 0, TAU); ctx.fill(); ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(28,21,16,0.5)'; ctx.lineWidth = 1.2; for (let k = -s; k < s * 2; k += 5) { ctx.beginPath(); ctx.moveTo(k - s, s); ctx.lineTo(k, -s); ctx.stroke(); } ctx.restore(); ctx.beginPath(); ctx.ellipse(0, 0, s * 1.4, s, 0, 0, TAU); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore(); });
      ctx.save(); ctx.translate(180, -150); ctx.scale(0.45, 0.45); ctx.rotate(-0.6); ctx.drawImage(miteSprite(), -260, -330); ctx.restore();
      ctx.restore(); roundelFrame(ctx, x, y, r, { p: 1, w: 3.5 });
      engraveText(ctx, 'DROPPINGS', x, y + r + 80, { size: 64, weight: 600, track: 0.12, p: ph(t, tP, tP + 0.3) });
      writeScript(ctx, 'the real culprit', x, y + r + 160, { size: 56, color: C.madder, p: ph(t, tP + 0.1, tP + 0.7) }); }
  };

  // 8. ASK: the pillow, mites crawling over it; when did you last wash it?
  const pillowInk = (() => { const ink = new B.Ink(), f = xf();
    const sh = engr(ink, sm([[110, 760], [300, 700], [540, 720], [780, 700], [970, 760], [1000, 1000], [970, 1260], [780, 1310], [540, 1290], [300, 1310], [110, 1260], [80, 1000]]), f, { seed: 951, base: 0.03, spacing: 4.4 });
    ink.group('ol'); stroke(ink, [[150, 800], [540, 770], [930, 800]], 1.2, { taper: 30 }); for (let k = 0; k < 4; k++) stroke(ink, [[200 + k * 40, 900 + k * 70], [330 + k * 30, 940 + k * 60]], 1.1, { taper: 14 });
    done(ink); return { ink, sh }; })();
  const CRAWL = (() => { const R = RNG(21), out = []; for (let i = 0; i < 9; i++) out.push({ x: 200 + R() * 680, y: 820 + R() * 420, a: R() * TAU, sp: 18 + R() * 20, k: 0.12 + R() * 0.07 }); return out; })();
  S.ask = (ctx, t) => {
    ctx.drawImage(sheet(), 0, 0);
    ctx.save(); cam(ctx, t, [[CUT.ask, 540, 1000, 1.06], [DURATION, 540, 1000, 0.98]]);
    ctx.save(); ctx.translate(540, 1000); ctx.scale(1 + Math.sin(t * 1.6) * 0.01, 1 - Math.sin(t * 1.6) * 0.01); ctx.translate(-540, -1000);
    washFill(ctx, pillowInk.sh.path, C.sage, 0.25); pillowInk.ink.draw(ctx, 99);
    const dt = t - CUT.ask;
    ctx.save(); ctx.clip(pillowInk.sh.path); CRAWL.forEach((m, i) => { const a = m.a + Math.sin(t * 0.7 + i) * 0.5, x = m.x + Math.cos(m.a) * m.sp * dt, y = m.y + Math.sin(m.a) * m.sp * dt; smallMite(ctx, x, y, m.k, a + Math.PI / 2, t, i); }); ctx.restore();
    ctx.restore();
    ctx.restore();
    plateTitle(ctx, 'VIII'); engraveText(ctx, 'WHEN DID YOU', W / 2, 330, { size: 84, weight: 600, track: 0.06, p: ph(t, w(12, 'when') - 0.2, w(12, 'when') + 0.2) });
    engraveText(ctx, 'LAST WASH IT?', W / 2, 440, { size: 84, weight: 600, track: 0.06, p: ph(t, w(12, 'wash') - 0.2, w(12, 'wash') + 0.2) });
    writeScript(ctx, 'tell us below', W / 2, 560, { size: 62, color: C.madder, p: ph(t, w(12, 'pillowcase'), w(12, 'pillowcase') + 0.8) });
  };

  // ---------- captions: word-synced on a deckled paper slip, the spoken word in madder ----------
  const CAPS = (() => { const out = []; P.forEach((p) => { const ws = p.words, tx = p.text.split(/\s+/).filter(Boolean).map((s) => s.replace(/[,.!?]+$/, ''));
      const n = Math.min(tx.length, ws.length); let i = 0; while (i < n) { const len = Math.min(3, n - i); const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  function captions(ctx, t) {
    if (t < 1.8) return;
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.25); if (!c) return;
    const size = 78, y = 1585; ctx.save(); ctx.font = `600 ${size}px "Bodoni Moda"`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gp = 26, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gp * (words.length - 1), sc = Math.min(1, (W - 160) / total);
    const k = 0.9 + 0.1 * back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, y); ctx.scale(sc * k, sc * k);
    const R = RNG(Math.round(c.s * 100)), hw = total / 2 + 44, hh = 62; ctx.beginPath(); ctx.moveTo(-hw, -hh);
    for (let x = -hw; x <= hw; x += 18) ctx.lineTo(x, -hh + (R() - 0.5) * 6); for (let y2 = -hh; y2 <= hh; y2 += 18) ctx.lineTo(hw + (R() - 0.5) * 6, y2);
    for (let x = hw; x >= -hw; x -= 18) ctx.lineTo(x, hh + (R() - 0.5) * 6); for (let y2 = hh; y2 >= -hh; y2 -= 18) ctx.lineTo(-hw + (R() - 0.5) * 6, y2); ctx.closePath();
    ctx.shadowColor = 'rgba(40,25,10,0.35)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5; ctx.fillStyle = C.slip; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(28,21,16,0.5)'; ctx.lineWidth = 1.2; ctx.stroke();
    let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04; const cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.fillStyle = cur ? C.madder : PAL.ink; ctx.globalAlpha = on ? 1 : 0.35; ctx.fillText(s, x, 4); ctx.globalAlpha = 1; x += ws[i] + gp; });
    ctx.restore();
  }

  // ---------- dispatcher: a new sheet is laid over the old one ----------
  const ORDER = [['hook', 0], ['dust', CUT.dust], ['out', CUT.out], ['shed', CUT.shed], ['dinner', CUT.dinner], ['facts', CUT.facts], ['sneeze', CUT.sneeze], ['ask', CUT.ask]];
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1]) i++;
    const cur = ORDER[i], prev = ORDER[i - 1];
    if (prev && t < cur[1] + LAY) {
      const u = eio(ph(t, cur[1], cur[1] + LAY)), oy = HH * (1 - u);
      S[prev[0]](ctx, t);
      ctx.save(); ctx.translate(0, oy); ctx.shadowColor = 'rgba(30,20,8,0.45)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = -12; ctx.fillStyle = PAL.paper; ctx.fillRect(0, 0, W, HH); ctx.shadowColor = 'transparent';
      ctx.beginPath(); ctx.rect(0, 0, W, HH); ctx.clip(); S[cur[0]](ctx, t); ctx.restore();
    } else S[cur[0]](ctx, t);
    captions(ctx, t);
    H.vignette(ctx, Wd, Hd, 0.28, '60,40,20');
  }

  // ---------- sound: paper, fabric, grit, glass and ink foley on every action ----------
  function scoreSound(k) {
    const D = DURATION;
    k.bed('room', 0, D, { gain: 0.3 });
    const lay = (t) => { k.play('paper', t - 0.02, { dur: 0.45, gain: 0.55 }); k.play('whoosh', t, { dur: 0.4, gain: 0.3, minor: true }); k.play('thud', t + LAY, { f: 120, gain: 0.3 }); };
    const steps = (t0, t1, g = 0.12) => { for (let t = t0; t < t1; t += 0.42) k.play('tick', t, { f: 3200 + ((t * 10) % 4) * 200, gain: g, minor: true }); };
    const chews = (t0, t1, g = 0.18) => { for (let t = t0; t < t1; t += 0.29) k.noise(t, { dur: 0.08, color: 'pink', filter: 'bandpass', f: 2400, q: 2, gain: g }); };
    // HOOK
    steps(0, CUT.dust); chews(0.1, CUT.dust);
    k.play('stamp', 0.02, { gain: 0.35 });
    k.play('stroke', 1.8, { material: 'pencil', dur: 0.6, gain: 0.3, minor: true });
    // DUST
    lay(CUT.dust);
    k.noise(CUT.dust + 0.3, { dur: 1.2, color: 'pink', filter: 'lowpass', f: 900, gain: 0.12 });
    k.play('stroke', w(2, 'skin') - 0.1, { material: 'pencil', dur: 0.8, gain: 0.35, minor: true });
    k.play('stamp', w(3, 'nope') - 0.04, { gain: 0.8 }); k.play('thud', w(3, 'nope'), { f: 90, gain: 0.5 });
    // OUT
    lay(CUT.out);
    k.noise(CUT.out + 0.2, { dur: CUT.shed - CUT.out - 0.4, color: 'pink', filter: 'bandpass', f: [[0, 500], [3, 900], [6, 600]], q: 0.7, gain: 0.1 });
    k.play('stroke', w(4, 'arizona'), { material: 'pencil', dur: 0.6, gain: 0.3, minor: true });
    k.play('pop', w(4, 'sixty') - 0.1, { f: 420, gain: 0.4 }); k.play('riser', w(4, 'sixty'), { dur: 0.6, gain: 0.2 }); k.play('tock', w(4, 'percent') + 0.3, { f: 520, gain: 0.4 });
    k.play('pop', w(5, 'soil') - 0.1, { f: 300, gain: 0.5 }); k.play('pop', w(5, 'pollen') - 0.1, { f: 520, gain: 0.5 }); k.play('pop', w(5, 'shoes') - 0.1, { f: 760, gain: 0.5 });
    k.play('thud', w(5, 'shoes') + 0.1, { f: 140, gain: 0.35 });
    // SHED
    lay(CUT.shed);
    for (let t = CUT.shed + 0.4; t < CUT.dinner - 0.2; t += 0.33) k.noise(t, { dur: 0.12, color: 'white', filter: 'highpass', f: 5000, gain: 0.05 });
    for (let i = 0; i < 18; i++) k.play('count', w(6, 'five') - 0.1 + i * 0.075, { gain: 0.28, minor: true });
    k.play('ding', w(6, 'million') + 0.4, { f: 'E6', gain: 0.3 });
    // DINNER
    lay(CUT.dinner);
    k.play('whoosh', CUT.dinner + 0.2, { dur: 0.5, gain: 0.3 });
    k.play('stamp', w(7, 'dinner') - 0.05, { gain: 0.7 }); chews(w(7, 'dinner'), CUT.facts + 0.3, 0.25);
    // FACTS
    lay(CUT.facts);
    steps(CUT.facts + 0.3, CUT.sneeze);
    for (let i = 0; i < 8; i++) k.play('tick', w(8, 'eight') - 0.2 + i * 0.09, { f: 1800 + i * 90, gain: 0.3 });
    k.play('stroke', w(8, 'half'), { material: 'pencil', dur: 0.5, gain: 0.35 });
    k.play('tock', w(9, 'drink'), { f: 2600, gain: 0.25 }); k.play('slap', w(9, 'drink') + 0.1, { gain: 0.35 });
    for (let i = 0; i < 7; i++) k.play('pop', w(9, 'soak') + i * 0.28, { f: 900 + i * 60, gain: 0.2, minor: true });
    // SNEEZE
    lay(CUT.sneeze);
    k.noise(w(10, 'sneeze') - 0.1, { dur: 0.5, color: 'white', filter: 'bandpass', f: [[0, 3000], [0.5, 1200]], q: 0.8, gain: 0.35 });
    k.play('thud', w(10, 'not'), { f: 160, gain: 0.35 }); k.play('stroke', w(10, 'mites'), { material: 'pencil', dur: 0.4, gain: 0.4 });
    k.play('whoosh', w(11, 'poop') - 0.3, { dur: 0.4, gain: 0.3 }); k.play('stamp', w(11, 'poop'), { gain: 0.6 }); k.play('ding', w(11, 'poop') + 0.1, { f: 'C5', gain: 0.25 });
    // ASK
    lay(CUT.ask);
    steps(CUT.ask + 0.3, D, 0.1);
    k.noise(CUT.ask + 0.4, { dur: 0.7, color: 'pink', filter: 'lowpass', f: 700, gain: 0.15 });
    k.play('stroke', w(12, 'pillowcase'), { material: 'pencil', dur: 0.8, gain: 0.3, minor: true });
  }

  function thumbnail(ctx, Wc, Hc) { explainer(ctx, Wc, Hc, 0.4); }
  window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
