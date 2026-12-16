// ===== Flat-Vector Science (bakery palette: mustard, brick coral, deep teal, cream, plum; no neon), vertical 1080x1920:
// "How can you be a donut with 7 holes?" (through-holes: Live Science / Steckles, Arthur; lacrimal puncta: Wikipedia) =====
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%:-=')); } catch (e) { /* render anyway */ }
  const P = [{"s": 0.25, "e": 2.9, "t": "You're not a person. You're a donut with seven holes.", "w": [["youre", 0.25], ["not", 0.58], ["a", 0.78], ["person", 0.85], ["youre", 1.24], ["a", 1.57], ["donut", 1.64], ["with", 1.97], ["seven", 2.23], ["holes", 2.56]]}, {"s": 3.57, "e": 4.8, "t": "Nope, ears don't count.", "w": [["nope", 3.57], ["ears", 3.86], ["dont", 4.15], ["count", 4.43]]}, {"s": 5.09, "e": 7.59, "t": "A real hole goes in one side and out the other.", "w": [["a", 5.09], ["real", 5.16], ["hole", 5.43], ["goes", 5.71], ["in", 5.99], ["one", 6.13], ["side", 6.34], ["and", 6.62], ["out", 6.82], ["the", 7.03], ["other", 7.24]]}, {"s": 7.81, "e": 9.99, "t": "Ears hit a wall. Pores? Just pits.", "w": [["ears", 7.81], ["hit", 8.16], ["a", 8.42], ["wall", 8.51], ["pores", 8.86], ["just", 9.29], ["pits", 9.64]]}, {"s": 10.75, "e": 13.26, "t": "Your mouth, though? That tunnel goes all the way through.", "w": [["your", 10.75], ["mouth", 10.97], ["though", 11.25], ["that", 11.58], ["tunnel", 11.81], ["goes", 12.14], ["all", 12.37], ["the", 12.53], ["way", 12.7], ["through", 12.87]]}, {"s": 13.59, "e": 14.85, "t": "Both nostrils join it.", "w": [["both", 13.59], ["nostrils", 13.87], ["join", 14.43], ["it", 14.71]]}, {"s": 15.13, "e": 18.35, "t": "Pull down your eyelid, and find the tiny dot in the corner.", "w": [["pull", 15.13], ["down", 15.41], ["your", 15.69], ["eyelid", 15.97], ["and", 16.39], ["find", 16.6], ["the", 16.88], ["tiny", 17.09], ["dot", 17.37], ["in", 17.58], ["the", 17.72], ["corner", 17.93]]}, {"s": 18.97, "e": 20.4, "t": "It's a drain. You have four.", "w": [["its", 18.97], ["a", 19.18], ["drain", 19.25], ["you", 19.61], ["have", 19.83], ["four", 20.11]]}, {"s": 20.89, "e": 24.22, "t": "Tears slide down them into your nose, so crying makes it run.", "w": [["tears", 20.89], ["slide", 21.24], ["down", 21.58], ["them", 21.86], ["into", 22.14], ["your", 22.42], ["nose", 22.69], ["so", 22.97], ["crying", 23.11], ["makes", 23.53], ["it", 23.87], ["run", 24.01]]}, {"s": 24.99, "e": 27.36, "t": "That's eight openings. One connected tunnel.", "w": [["thats", 24.99], ["eight", 25.32], ["openings", 25.65], ["one", 26.17], ["connected", 26.37], ["tunnel", 26.96]]}, {"s": 27.45, "e": 29.37, "t": "But a straw has two openings, one hole.", "w": [["but", 27.45], ["a", 27.64], ["straw", 27.7], ["has", 28.02], ["two", 28.21], ["openings", 28.41], ["one", 28.92], ["hole", 29.11]]}, {"s": 29.5, "e": 30.92, "t": "So eight openings make seven.", "w": [["so", 29.5], ["eight", 29.62], ["openings", 29.92], ["make", 30.39], ["seven", 30.63]]}, {"s": 31.07, "e": 33.21, "t": "Squish you like clay, and hello, donut.", "w": [["squish", 31.07], ["you", 31.5], ["like", 31.71], ["clay", 31.99], ["and", 32.28], ["hello", 32.49], ["donut", 32.85]]}, {"s": 33.99, "e": 36.09, "t": "A pair of pants: two holes, or three?", "w": [["a", 33.99], ["pair", 34.07], ["of", 34.38], ["pants", 34.54], ["two", 34.93], ["holes", 35.16], ["or", 35.55], ["three", 35.7]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.t }));
  const w = (i, word, n = 0) => { const xs = P[i].w.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = {
    ears: P[1].s - 0.2, ring: P[2].s - 0.1, wall: P[3].s - 0.08, pore: w(3, 'pores') - 0.1, body: P[4].s - 0.3, nose: P[5].s - 0.12, eye: P[6].s - 0.15,
    drain: P[7].s - 0.3, four: w(7, 'you') - 0.06, tears: P[8].s - 0.25, cry: w(8, 'so') - 0.05, eight: P[9].s - 0.35, straw: P[10].s - 0.04, seven: P[11].s - 0.04, morph: P[12].s - 0.06, pants: P[13].s - 0.35,
  };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, d = 0.28) => (t <= a ? 0 : H.ease.back(ph(t, a, a + d)));
  const C = {
    ink: '#2b2430', white: '#ffffff', cream: '#fff3dc', creamD: '#f0dcb6', yellow: '#ffd23f',
    mustard: '#e9ad3c', mustardD: '#cf8f24', coral: '#d8573f', coralD: '#b23f2c', coralL: '#ec8a70',
    teal: '#1f6f78', tealD: '#15525a', tealL: '#5ea6a8', tealP: '#bfe0da', plum: '#5b2f4e', plumD: '#43203a', plumL: '#8c5577',
    olive: '#8d9a4a', sky: '#9fcbd6', skyL: '#e4f1ee', dough: '#dca25c', doughD: '#b97c3b', doughL: '#efc487',
    frost: '#b53a52', frostD: '#8f2a40', frostL: '#cf6076', skin: '#b9774f', skinD: '#98593a', skinL: '#d1936b', hair: '#2d1d1f',
    flesh: '#e7907f', fleshD: '#c96a5c', fleshL: '#f6b9a6', pipe: '#f2a38c', pipeIn: '#7d2f3a', water: '#4f9fc4', waterL: '#a9d9ea', green: '#4d8a54',
  };
  const rr = (ctx, x, y, a, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, a, h, r); };
  const fillRR = (ctx, x, y, a, h, r, col) => { rr(ctx, x, y, a, h, r); ctx.fillStyle = col; ctx.fill(); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const ell = (ctx, x, y, rx, ry, rot, col) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const poly = (ctx, pts, col) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const line = (ctx, pts, lw, col, cap = 'round') => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.stroke(); };
  const at = (ctx, x, y, s, r, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r || 0); if (Array.isArray(s)) ctx.scale(s[0], s[1]); else ctx.scale(s, s); fn(); ctx.restore(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(40,25,40,0.12)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, wt = 700) => `${wt} ${size}px "Fredoka"`;
  const text = (ctx, s, x, y, size, col) => { ctx.save(); ctx.font = font(size); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size) => { ctx.save(); ctx.font = font(size); const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const outlined = (ctx, s, x, y, size, col, maxW = W - 100) => { ctx.save(); ctx.font = font(size); const m = ctx.measureText(s).width, k = Math.min(1, maxW / m); ctx.translate(x, y); ctx.scale(k, k); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.2; ctx.strokeStyle = C.ink; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
  const pill = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; const size = o.size || 64, wd = measure(ctx, s, size) + size * 1.2, h = size * 1.6;
    at(ctx, x, y, k, o.rot || 0, () => { longShadow(ctx, (c) => fillRR(ctx, -wd / 2, -h / 2, wd, h, h / 2, c || o.bg || C.cream), 15); text(ctx, s, 0, 4, size, o.col || C.ink); }); };
  const chip = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; const r = o.r || 44; at(ctx, x, y, k, 0, () => { circle(ctx, 4, 7, r, 'rgba(40,25,40,0.25)'); circle(ctx, 0, 0, r, o.bg || C.yellow); text(ctx, String(s), 0, 3, r * 1.25, o.col || C.ink); }); };
  const bg = (ctx, c0, c1) => { const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, HH + 800); };
  const rays = (ctx, t, x, y, col, n = 14) => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.12); ctx.fillStyle = col; for (let i = 0; i < n; i++) { const a = (i / n) * TAU; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1900, a, a + TAU / n / 2); ctx.closePath(); ctx.fill(); } ctx.restore(); };
  const dots = (ctx, t, col, gap = 150, r = 20) => { ctx.fillStyle = col; const o = (t * 26) % gap; for (let y = -gap; y < HH + gap; y += gap) for (let x = -gap; x < W + gap; x += gap) { ctx.beginPath(); ctx.arc(x + o + ((Math.round(y / gap) & 1) ? gap / 2 : 0), y + o, r, 0, TAU); ctx.fill(); } };
  const cam = (ctx, t, a, b, o = {}) => { const u = EI(t, a, b); let z = H.lerp(o.z0 ?? 1.02, o.z1 ?? 1.1, u); (o.punch || []).forEach((p) => { z *= 1 + 0.05 * EO(t, p - 0.04, p + 0.14) * (1 - 0.7 * ph(t, p + 0.3, p + 1)); });
    const cx = o.cx ?? 540, cy = o.cy ?? 900; ctx.translate(cx + H.lerp(0, o.dx || 0, u) + Math.sin(t * 1.3) * 10, cy + H.lerp(0, o.dy || 0, u) + Math.cos(t * 1.1) * 9); ctx.rotate(Math.sin(t * 0.8) * 0.008); ctx.scale(z, z); ctx.translate(-cx, -cy); };
  const pathAt = (pts, u) => { let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; } let q = H.clamp(u) * L; for (let i = 0; i < seg.length; i++) { if (q <= seg[i] || i === seg.length - 1) { const k = Math.min(1, q / seg[i]), a = pts[i], b = pts[i + 1]; return [H.lerp(a[0], b[0], k), H.lerp(a[1], b[1], k), Math.atan2(b[1] - a[1], b[0] - a[0])]; } q -= seg[i]; } };
  const smoothPath = (pts, n = 14) => { const o = []; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2; for (let j = 0; j < n; j++) { const u = j / n, f = (k) => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u * u + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * u * u * u); o.push([f(0), f(1)]); } } o.push(pts[pts.length - 1]); return o; };
  // a fleshy tunnel: outer wall, dark inside, and a moving dashed current
  const tube = (ctx, pts, r, t, o = {}) => { line(ctx, pts, r * 2, o.wall || C.pipe); line(ctx, pts, r * 1.3, o.inn || C.pipeIn); if (o.flow !== 0) { ctx.save(); ctx.globalAlpha = o.flow ?? 0.6; ctx.setLineDash([r * 0.9, r * 1.6]); ctx.lineDashOffset = -t * r * 7; line(ctx, pts, r * 0.32, o.dash || C.fleshL); ctx.restore(); } };

  // ---------- the paper plane that tests every hole ----------
  function plane(ctx, x, y, s, rot, t) { at(ctx, x, y, s, rot + Math.sin(t * 9) * 0.05, () => {
    poly(ctx, [[-80, 46], [100, 8], [-70, 0]], 'rgba(40,25,40,0.18)');
    poly(ctx, [[-90, -52], [105, 0], [-60, 4]], C.white); poly(ctx, [[-60, 4], [105, 0], [-84, 44]], '#dfe6e6'); poly(ctx, [[-60, 4], [105, 0], [-58, 26]], '#b4c4c6'); }); }

  // ---------- characters ----------
  const CURLS = [[-185, -120, 70], [-150, -205, 78], [-75, -262, 84], [20, -280, 88], [110, -245, 82], [170, -170, 74], [195, -90, 60], [-205, -50, 50]];
  function shirtBust(ctx, t, col = C.teal, colD = C.tealD) { const b = Math.sin(t * 2.3) * 6; fillRR(ctx, -75, 190, 150, 150, 50, C.skinD);
    ctx.beginPath(); ctx.moveTo(-390, 760); ctx.quadraticCurveTo(-390, 330 - b, -120, 290 - b); ctx.quadraticCurveTo(0, 380, 120, 290 - b); ctx.quadraticCurveTo(390, 330 - b, 390, 760); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-120, 290 - b); ctx.quadraticCurveTo(0, 380, 120, 290 - b); ctx.lineWidth = 24; ctx.strokeStyle = colD; ctx.stroke(); }
  // front-view head, ~230 half-width, face centre at 0,0
  function head(ctx, t, o = {}) {
    const blink = !o.noBlink && (t + 0.4) % 2.6 < 0.13, look = o.look || [Math.sin(t * 1.4) * 8, 0];
    (o.hairBack ?? true) && CURLS.forEach(([x, y, r], i) => circle(ctx, x, y + Math.sin(t * 2 + i) * 3, r + 6, '#1f1315'));
    [-1, 1].forEach((k) => { const eo = (o.ear || 1); at(ctx, k * 212, 10, [k * eo, eo], Math.sin(t * 3) * 0.03, () => { ell(ctx, 12, 0, 50, 74, 0.12, C.skin); ell(ctx, 14, 0, 32, 52, 0.12, C.skinD); ell(ctx, 8, 6, 14, 20, 0, '#5d2f22'); }); });
    ctx.beginPath(); ctx.ellipse(0, 0, 212, 250, 0, 0, TAU); ctx.fillStyle = C.skin; ctx.fill();
    ctx.save(); ctx.clip(); ell(ctx, 60, 40, 230, 260, 0, C.skin); ell(ctx, -150, 60, 70, 46, 0, 'rgba(216,87,63,0.30)'); ell(ctx, 150, 60, 70, 46, 0, 'rgba(216,87,63,0.30)'); ctx.restore();
    CURLS.slice(0, 7).forEach(([x, y, r], i) => circle(ctx, x * 0.97, y * 1.0 - 12 + Math.sin(t * 2 + i) * 3, r * 0.82, C.hair));
    CURLS.slice(1, 6).forEach(([x, y, r], i) => { ctx.beginPath(); ctx.arc(x * 0.97, y - 12 + Math.sin(t * 2 + i + 1) * 3, r * 0.45, 3.4, 5.6); ctx.lineWidth = 9; ctx.strokeStyle = '#4a3234'; ctx.lineCap = 'round'; ctx.stroke(); });
    [-1, 1].forEach((k) => { const ex = k * 88, ey = -20;
      if (o.closed || blink) { ctx.beginPath(); ctx.arc(ex, ey - 8, 42, 0.35, Math.PI - 0.35); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.stroke(); }
      else { ell(ctx, ex, ey, 50, o.wide ? 54 : 44, 0, C.white); circle(ctx, ex + look[0], ey + look[1], 27, '#5c3a22'); circle(ctx, ex + look[0], ey + look[1], 14, C.ink); circle(ctx, ex + look[0] + 9, ey + look[1] - 10, 8, C.white); }
      const by = -96 - (o.brow || 0) + Math.sin(t * 2.1) * 4; line(ctx, [[ex - 48, by + (o.sad ? -k * 16 : 8)], [ex, by - 8], [ex + 48, by + (o.sad ? k * 16 : 8)]], 18, C.hair); });
    ell(ctx, 0, 62, 48, 36, 0, C.skinD); ell(ctx, 0, 50, 34, 36, 0, C.skinL); const nr = o.nostril || 1; ell(ctx, -20, 78, 11 * nr, 8 * nr, 0.3, '#4c241b'); ell(ctx, 20, 78, 11 * nr, 8 * nr, -0.3, '#4c241b');
    const m = o.mouth || 'smile', my = 150;
    if (m === 'open') { const a = o.open ?? 1; ell(ctx, 0, my + 6, 62, 14 + 48 * a, 0, '#6d2430'); ctx.save(); ctx.beginPath(); ctx.ellipse(0, my + 6, 62, 14 + 48 * a, 0, 0, TAU); ctx.clip(); fillRR(ctx, -50, my - 60 * a - 12, 100, 34, 10, C.white); ell(ctx, 0, my + 60 * a, 46, 30, 0, C.coralL); ctx.restore(); }
    else { ctx.beginPath(); if (m === 'sad') ctx.arc(0, my + 50, 52, Math.PI + 0.5, TAU - 0.5); else if (m === 'flat') { ctx.moveTo(-44, my + 4); ctx.lineTo(44, my - 6); } else ctx.arc(0, my - 30, 58, 0.45, Math.PI - 0.45); ctx.lineWidth = 15; ctx.strokeStyle = '#6d2430'; ctx.lineCap = 'round'; ctx.stroke(); }
  }
  // donut with real see-through holes. holes: list of [x,y,r]
  const HOLES7 = [[0, 0, 70], [117, -203, 54], [235, 0, 54], [117, 203, 54], [-117, 203, 54], [-235, 0, 54], [-117, -203, 54]];
  const SPR = (() => { const r = H.rng(11), o = []; let g = 0; while (o.length < 62 && g++ < 3000) { const a = r() * TAU, d = Math.sqrt(r()) * 285, x = Math.cos(a) * d, y = Math.sin(a) * d; if (HOLES7.some((h) => Math.hypot(h[0] - x, h[1] - y) < h[2] + 30) || [[-62, -112], [62, -112]].some((e) => Math.hypot(e[0] - x, e[1] - y) < 62) || o.some((q) => Math.hypot(q[0] - x, q[1] - y) < 34)) continue; o.push([x, y, r() * TAU, r.pick([C.yellow, C.cream, C.tealL, C.mustard, '#f3b7a4'])]); } return o; })();
  function donutBody(ctx, t, o = {}) {
    const R = 340, holes = o.holes || HOLES7, wob = (a) => 1 + 0.028 * Math.sin(a * 9 + 1) + 0.018 * Math.sin(a * 5);
    const hp = (grow) => holes.forEach(([x, y, r]) => { const q = Math.max(0.1, r + grow); ctx.moveTo(x + q, y); ctx.arc(x, y, q, 0, TAU, true); });
    longShadow(ctx, (c) => { ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); hp(0); ctx.fillStyle = c || C.dough; ctx.fill('evenodd'); }, o.sh ?? 24);
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); hp(0); ctx.clip('evenodd');
    ell(ctx, 26, 40, R, R, 0, C.doughL); ell(ctx, -8, -10, R - 8, R - 8, 0, C.dough);
    ctx.beginPath(); for (let i = 0; i <= 120; i++) { const a = (i / 120) * TAU, r = (R - 36) * wob(a); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); hp(17); ctx.fillStyle = C.frost; ctx.fill('evenodd');
    ctx.beginPath(); ctx.arc(0, 0, R - 62, 3.5, 4.5); ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.strokeStyle = C.frostL; ctx.stroke();
    holes.forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y, r + 8, 2.6, 5.4); ctx.lineWidth = 16; ctx.strokeStyle = C.doughD; ctx.stroke(); });
    ctx.restore();
    ctx.save(); ctx.globalAlpha = o.spr ?? 1; SPR.forEach(([x, y, a, c]) => at(ctx, x, y, 1, a, () => fillRR(ctx, -16, -6, 32, 12, 6, c))); ctx.restore();
  }
  function donutEyes(ctx, t, o = {}) { const bl = (t + 1.1) % 2.3 < 0.13; [-62, 62].forEach((x) => { if (bl) line(ctx, [[x - 30, -110], [x + 30, -110]], 11, C.ink); else { circle(ctx, x, -112, 40, C.white); circle(ctx, x + Math.sin(t * 2) * 9, -108 + Math.cos(t * 1.7) * 5, 21, C.ink); circle(ctx, x + Math.sin(t * 2) * 9 + 7, -116, 7, C.white); } }); }
  function donutGuy(ctx, x, y, s, t, o = {}) {
    const st = t * 6.5, bob = Math.abs(Math.sin(st)) * 16; at(ctx, x, y - bob * s, s, Math.sin(st) * 0.035, () => {
      [-1, 1].forEach((k) => { const l = Math.max(0, Math.sin(st + (k > 0 ? 0 : Math.PI))) * 46; line(ctx, [[k * 110, 300], [k * 118, 420 - l * 0.5], [k * 122, 500 - l]], 48, C.skin); fillRR(ctx, k * 122 - 58 + k * 18, 482 - l, 124, 62, 30, C.teal); fillRR(ctx, k * 122 - 62 + k * 18, 526 - l, 132, 22, 10, C.cream); });
      [-1, 1].forEach((k) => { const a = o.wave && k > 0 ? -0.9 + Math.sin(t * 9) * 0.35 : 0.55 + Math.sin(st + k) * 0.2; at(ctx, k * 322, 30, [k, 1], a, () => { line(ctx, [[0, 0], [110, 10]], 46, C.skin); circle(ctx, 124, 10, 34, C.skin); }); });
      [[-120, -330, 66], [-40, -366, 76], [50, -362, 72], [126, -322, 60]].forEach(([a, b, r], i) => circle(ctx, a, b + Math.sin(t * 5 + i) * 4, r, C.hair));
      donutBody(ctx, t, o); donutEyes(ctx, t);
      (o.nums || []).forEach((k, i) => { if (k > 0.01) { const h = HOLES7[i]; chip(ctx, i + 1, h[0], h[1], k, { r: h[2] * 0.92 }); } });
    });
  }
  const stampX = (ctx, x, y, k, s = 1) => { if (k <= 0.01) return; at(ctx, x, y, s * (1 + 1.2 * (1 - H.clamp(k))), -0.1, () => { ctx.globalAlpha = H.clamp(k * 1.5); [[C.cream, 64], [C.coral, 40]].forEach(([c, lw]) => { line(ctx, [[-70, -70], [70, 70]], lw, c); line(ctx, [[70, -70], [-70, 70]], lw, c); }); ctx.globalAlpha = 1; }); };

  // ---------- scenes ----------
  const S = {};
  S.hook = (ctx, t) => {
    bg(ctx, C.mustard, '#f3c766'); rays(ctx, t, 540, 860, 'rgba(255,243,220,0.30)');
    ctx.save(); cam(ctx, t, 0, CUT.ears, { z0: 1.0, z1: 1.08, punch: [w(0, 'donut'), w(0, 'seven')], cy: 860 });
    ctx.fillStyle = C.teal; ctx.fillRect(-400, 1440, W + 800, 900); ctx.fillStyle = C.tealD; for (let i = -2; i < 9; i++) { const x = ((i * 190 - t * 150) % 1520 + 1520) % 1520 - 220; fillRR(ctx, x, 1520, 110, 26, 13, C.tealD); } ell(ctx, 540, 1452, 330, 34, 0, C.tealD);
    const s0 = w(0, 'seven') - 0.18; donutGuy(ctx, 540, 850, 1.14, t, { wave: true, nums: HOLES7.map((_, i) => pop(t, s0 + i * 0.085, 0.2)) });
    ctx.restore();
    if (t < 1.5) { const k = 1 - EO(t, 1.28, 1.5); at(ctx, 540, 245, k * (1 + Math.sin(t * 5) * 0.015), -0.03, () => outlined(ctx, 'YOU, BASICALLY', 0, 0, 132, C.white, 960)); }
  };
  S.ears = (ctx, t) => {
    bg(ctx, C.coralL, '#f3b39b'); dots(ctx, t, 'rgba(255,243,220,0.22)');
    ctx.save(); cam(ctx, t, CUT.ears, CUT.ring, { z0: 1.05, z1: 1.14, punch: [w(1, 'ears'), w(1, 'count')] });
    const a = ph(t, CUT.ears, CUT.ring), sh = Math.sin(t * 13) * 26 * (1 - a * 0.5);
    at(ctx, 540, 860, 1.42, 0, () => { longShadow(ctx, (c) => { if (c) { ctx.beginPath(); ctx.ellipse(0, 0, 240, 280, 0, 0, TAU); ctx.fillStyle = c; ctx.fill(); } }, 20); shirtBust(ctx, t); ctx.translate(sh, 0); head(ctx, t, { mouth: 'flat', ear: 1 + 0.35 * pop(t, w(1, 'ears') - 0.08), look: [sh * 0.5, 0], brow: 12 }); });
    stampX(ctx, 215, 880, ph(t, w(1, 'dont') - 0.05, w(1, 'dont') + 0.1), 1.15); stampX(ctx, 865, 880, ph(t, w(1, 'count') - 0.05, w(1, 'count') + 0.1), 1.15);
    ctx.restore();
  };
  S.ring = (ctx, t) => {
    bg(ctx, C.tealD, C.teal); rays(ctx, -t, 540, 880, 'rgba(191,224,218,0.10)');
    ctx.save(); cam(ctx, t, CUT.ring, CUT.wall, { z0: 1.0, z1: 1.1, cy: 880, punch: [w(2, 'out')] });
    const tin = w(2, 'in'), tout = w(2, 'out'), X = (tt) => H.lerp(110, 540, EI(tt, CUT.ring, tin + 0.1)) + H.lerp(0, 700, EI(tt, tin + 0.1, tout + 0.55));
    const px = X(t), py = 880 + Math.sin(px / 150) * 34, rot = Math.cos(px / 150) * 0.2;
    const trail = (x0, x1) => { for (let x = x0; x < Math.min(x1, px - 110); x += 46) circle(ctx, x, 880 + Math.sin(x / 150) * 34, 9, C.cream); };
    const sq = 1 + 0.06 * Math.sin(t * 6), RX = 350 * sq, RY = 520 / sq, IX = 142 * sq, IY = 245;
    // far part first (inside the hole and out on the right)
    ctx.save(); ctx.beginPath(); ctx.ellipse(530, 880, IX, IY, 0, 0, TAU); ctx.fillStyle = '#0f434a'; ctx.fill(); ctx.restore();
    trail(540, 1200); if (px > 540) plane(ctx, px, py, 1.25, rot, t);
    const tor = (c) => { ctx.beginPath(); ctx.ellipse(540, 880, RX, RY, 0, 0, TAU); ctx.ellipse(530, 880, IX, IY, 0, 0, TAU, true); ctx.fillStyle = c || C.dough; ctx.fill('evenodd'); };
    longShadow(ctx, tor, 30); ctx.save(); ctx.beginPath(); ctx.ellipse(540, 880, RX, RY, 0, 0, TAU); ctx.ellipse(530, 880, IX, IY, 0, 0, TAU, true); ctx.clip('evenodd');
    ell(ctx, 500, 860, RX * 0.93, RY * 0.92, 0, C.mustard); ell(ctx, 500, 860, RX * 0.83, RY * 0.85, 0, '#f0c060');
    const r = H.rng(5); for (let i = 0; i < 44; i++) { const a = r() * TAU, d = r.range(0.55, 0.78); at(ctx, 500 + Math.cos(a) * RX * d, 860 + Math.sin(a) * RY * d, 1, r() * TAU, () => fillRR(ctx, -18, -7, 36, 14, 7, r.pick([C.coral, C.teal, C.cream, C.plum]))); }
    ctx.restore(); ctx.beginPath(); ctx.ellipse(530, 880, IX, IY, 0, 0.6, 2.6); ctx.lineWidth = 20; ctx.strokeStyle = C.doughD; ctx.stroke();
    if (px <= 540) { trail(-100, 540); plane(ctx, px, py, 1.25, rot, t); } else trail(-100, 440);
    pill(ctx, 'IN', 170, 470, pop(t, tin - 0.1), { size: 96, bg: C.yellow }); pill(ctx, 'OUT', 860, 470, pop(t, tout - 0.1), { size: 96, bg: C.yellow });
    ctx.restore();
  };
  S.wall = (ctx, t) => {
    bg(ctx, '#f7c9b0', '#f0b294');
    ctx.save(); cam(ctx, t, CUT.wall, CUT.pore, { z0: 1.0, z1: 1.14, cx: 640, cy: 900, punch: [w(3, 'wall')] });
    const hit = w(3, 'wall'), y = 900;
    ctx.fillStyle = C.skin; ctx.fillRect(200, -300, 1400, 2600);
    at(ctx, 210, y, 1, 0, () => { longShadow(ctx, (c) => ell(ctx, 0, 0, 210, 470, 0.06, c || C.skin), 20); ell(ctx, 14, 0, 150, 390, 0.06, C.skinD); ell(ctx, 40, -10, 106, 310, 0.06, C.skinL); ell(ctx, 70, 10, 80, 190, 0, '#5d2f22'); });
    ctx.beginPath(); ctx.moveTo(230, y - 190); ctx.quadraticCurveTo(420, y - 130, 830, y - 190); ctx.lineTo(830, y + 190); ctx.quadraticCurveTo(420, y + 150, 230, y + 190); ctx.closePath(); ctx.fillStyle = '#5d2f22'; ctx.fill();
    ctx.lineWidth = 34; ctx.strokeStyle = C.flesh; ctx.beginPath(); ctx.moveTo(250, y - 190); ctx.quadraticCurveTo(420, y - 130, 830, y - 190); ctx.moveTo(250, y + 190); ctx.quadraticCurveTo(420, y + 150, 830, y + 190); ctx.stroke();
    const vib = t > hit ? Math.sin((t - hit) * 60) * 34 * Math.exp(-(t - hit) * 5) : 0;
    ctx.fillStyle = C.plumD; ctx.fillRect(830, y - 175, 420, 350); // middle ear behind the drum
    [[900, -70, 46], [960, 0, 40], [1010, 60, 34]].forEach(([a, b, r], i) => circle(ctx, a, y + b + Math.sin(t * 9 + i) * 5 + vib * 0.3, r, C.cream));
    ctx.beginPath(); ctx.moveTo(830, y - 205); ctx.quadraticCurveTo(790 + vib * 2, y, 830, y + 205); ctx.lineWidth = 40; ctx.strokeStyle = C.cream; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 18; ctx.strokeStyle = C.fleshL; ctx.stroke();
    const px = t < hit ? H.lerp(-60, 700, H.ease.in(ph(t, CUT.wall - 0.1, hit)) * 0.5 + ph(t, CUT.wall - 0.1, hit) * 0.5) : H.lerp(700, 420, EO(t, hit, hit + 0.45));
    plane(ctx, px, y + (t > hit ? 110 * ph(t, hit, hit + 0.45) ** 2 : Math.sin(t * 8) * 14), 1.15, t > hit ? ph(t, hit, hit + 0.5) * -3.6 : 0, t);
    if (t > hit) for (let i = 0; i < 7; i++) { const a = -1 + i * 0.33 + Math.PI, u = ph(t, hit, hit + 0.35); if (u < 1) line(ctx, [[790 + Math.cos(a) * (40 + u * 130), y + Math.sin(a) * (40 + u * 130)], [790 + Math.cos(a) * (80 + u * 170), y + Math.sin(a) * (80 + u * 170)]], 14, C.yellow); }
    pill(ctx, 'EARDRUM', 690, 560, pop(t, hit - 0.1), { size: 84, bg: C.yellow });
    ctx.restore();
  };
  S.pore = (ctx, t) => {
    bg(ctx, C.sky, C.skyL);
    ctx.save(); cam(ctx, t, CUT.pore, CUT.body, { z0: 1.04, z1: 1.16, cy: 980, punch: [w(3, 'pits')] });
    const y0 = 760, d = w(3, 'pits'), land = d + 0.02;
    const surf = (off) => { ctx.beginPath(); ctx.moveTo(-400, y0 + off); for (let x = -400; x <= 360; x += 40) ctx.lineTo(x, y0 + off + Math.sin(x * 0.02 + t) * 8); ctx.bezierCurveTo(430 - off * 0.35, y0 + off, 400 - off * 0.35, 1290 + off * 0.7, 540, 1310 + off * 0.7); ctx.bezierCurveTo(680 + off * 0.35, 1290 + off * 0.7, 650 + off * 0.35, y0 + off, 720, y0 + off); for (let x = 720; x <= 1500; x += 40) ctx.lineTo(x, y0 + off + Math.sin(x * 0.02 + t) * 8); ctx.lineTo(1500, 2600); ctx.lineTo(-400, 2600); ctx.closePath(); };
    surf(0); ctx.fillStyle = C.skinL; ctx.fill(); surf(60); ctx.fillStyle = C.skin; ctx.fill(); surf(150); ctx.fillStyle = C.flesh; ctx.fill(); surf(420); ctx.fillStyle = '#f0c98a'; ctx.fill();
    const r = H.rng(9); for (let i = 0; i < 26; i++) { const a = r.range(-100, 1180), b = r.range(1420, 1900); ell(ctx, a, b, 60, 44, r(), i % 2 ? '#f6dba6' : '#e8b96f'); }
    [[90, 0], [900, 1], [1010, 2], [210, 3]].forEach(([hx, i]) => { ctx.beginPath(); ctx.moveTo(hx, y0 + 20); ctx.quadraticCurveTo(hx + 10, y0 - 190, hx + 90 + Math.sin(t * 3 + i) * 34, y0 - 330); ctx.lineWidth = 20; ctx.strokeStyle = C.hair; ctx.lineCap = 'round'; ctx.stroke(); });
    const u = ph(t, CUT.pore - 0.1, land), py = t < land ? H.lerp(330, 1165, u * u) : 1165 - Math.abs(Math.sin((t - land) * 9)) * 110 * Math.exp(-(t - land) * 3);
    plane(ctx, 540 + Math.sin(t * 4) * 16 * (1 - u), py, 1.15, H.lerp(0.3, 1.45, u) + (t > land ? Math.sin((t - land) * 14) * 0.2 * Math.exp(-(t - land) * 2) : 0), t);
    pill(ctx, 'DEAD END', 540, 480, pop(t, d - 0.1), { size: 100, bg: C.coral, col: C.white, rot: -0.05 });
    ctx.restore();
  };
  const GUT = smoothPath([[540, 560], [540, 700], [535, 830], [620, 920], [600, 1010], [440, 1020], [400, 1100], [520, 1135], [670, 1130], [690, 1215], [560, 1245], [430, 1250], [430, 1330], [540, 1350], [540, 1470]]);
  S.body = (ctx, t) => {
    bg(ctx, C.plum, C.plumL); rays(ctx, t, 540, 400, 'rgba(255,243,220,0.06)');
    ctx.save(); const a = w(4, 'that') - 0.15, b = w(4, 'through') + 0.2, u = EI(t, a, b); cam(ctx, t, CUT.body, CUT.nose, { z0: 1.12, z1: 1.04, cy: 880, punch: [w(4, 'mouth')] });
    const body = (c) => { fillRR(ctx, 250, 640, 580, 880, 190, c || C.teal); fillRR(ctx, 130, 700, 150, 620, 75, c || C.teal); fillRR(ctx, 800, 700, 150, 620, 75, c || C.teal); };
    longShadow(ctx, body, 24); circle(ctx, 205, 1340, 66, C.skin); circle(ctx, 875, 1340, 66, C.skin); fillRR(ctx, 250, 1380, 580, 700, 90, C.coralD);
    fillRR(ctx, 300, 690, 480, 780, 150, C.fleshL);
    at(ctx, 540, 420, 1.02, Math.sin(t * 2) * 0.02, () => { fillRR(ctx, -75, 190, 150, 140, 50, C.skinD); head(ctx, t, { mouth: 'open', open: 0.75 + 0.25 * Math.sin(t * 7), wide: true, look: [0, 12] }); });
    tube(ctx, GUT, 40, t, { flow: 0.7 }); ell(ctx, 610, 940, 92, 64, 0.5, C.pipe); ell(ctx, 606, 938, 66, 42, 0.5, C.pipeIn);
    ell(ctx, 540, 572, 52, 34, 0, '#6d2430');
    const q = pathAt(GUT, u);
    if (t < a) plane(ctx, H.lerp(60, 520, EO(t, CUT.body - 0.2, a)), H.lerp(340, 570, EO(t, CUT.body - 0.2, a)), 0.85, 0.3, t);
    else if (u < 1) { circle(ctx, q[0], q[1], 58, 'rgba(255,210,63,0.35)'); plane(ctx, q[0], q[1], 0.72, q[2], t); }
    else plane(ctx, 540 + 260 * EO(t, b, b + 0.5), 1490 - 60 * EO(t, b, b + 0.5), 0.95, -0.2, t);
    pill(ctx, 'IN', 850, 560, pop(t, w(4, 'mouth') - 0.05), { size: 84, bg: C.yellow }); pill(ctx, 'OUT', 250, 1250, pop(t, w(4, 'way')), { size: 84, bg: C.yellow });
    ctx.restore();
  };
  S.nose = (ctx, t) => {
    bg(ctx, C.olive, '#bfc77f'); dots(ctx, t, 'rgba(255,243,220,0.16)');
    ctx.save(); cam(ctx, t, CUT.nose, CUT.eye, { z0: 1.0, z1: 1.14, cy: 900, punch: [w(5, 'nostrils')] });
    at(ctx, 540, 720, 2.15, Math.sin(t * 3) * 0.015, () => { shirtBust(ctx, t, C.coral, C.coralD); head(ctx, t, { mouth: 'open', open: 0.5, nostril: 1.5 + 0.35 * Math.sin(t * 9), look: [0, 20] });
      ctx.save(); ctx.globalAlpha = 0.95; const k = EO(t, w(5, 'nostrils') - 0.2, w(5, 'join') + 0.1), L = smoothPath([[-20, 78], [-62, 40], [-70, 130], [-46, 235], [0, 290]]), R = L.map(([x, y]) => [-x, y]);
      tube(ctx, [[0, 170], [0, 420]], 26, t, {}); const n = Math.max(2, Math.floor(L.length * k)); tube(ctx, L.slice(0, n), 17, t); tube(ctx, R.slice(0, n), 17, t); ctx.restore();
      ell(ctx, -20, 78, 17, 13, 0.3, '#4c241b'); ell(ctx, 20, 78, 17, 13, -0.3, '#4c241b');
      [-1, 1].forEach((s, i) => { const u = ((t * 1.5 + i * 0.5) % 1), q = pathAt(s < 0 ? L : R, u); if (k > 0.95) circle(ctx, q[0], q[1], 10, C.yellow); }); });
    ctx.restore();
  };
  // one huge eye: inner corner on the right
  const lidLow = (u, pull) => 60 + Math.sin(u * Math.PI) * (150 + pull);
  S.eye = (ctx, t) => {
    const g = C.skin; bg(ctx, C.skinL, C.skin);
    ctx.save(); const pull = 95 * EI(t, w(6, 'pull') - 0.05, w(6, 'your') + 0.2), td = w(6, 'dot'), z = EI(t, w(6, 'find'), td + 0.1); cam(ctx, t, CUT.eye, CUT.drain, { z0: 1.0, z1: 1.04, cy: 860 });
    ctx.translate(820, 900); ctx.scale(1 + z * 0.75, 1 + z * 0.75); ctx.translate(-820 - z * 150, -900 - z * 30);
    const cx0 = 70, cx1 = 900, cy = 820, lx = (u) => H.lerp(cx0, cx1, u);
    for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let k = 0; k <= 30; k++) { const u = k / 30; ctx.lineTo(lx(u), cy + lidLow(u, pull) + 70 + i * 55 + Math.sin(u * 3) * 8); } ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.strokeStyle = C.skinD; ctx.globalAlpha = 0.5 - i * 0.13; ctx.stroke(); ctx.globalAlpha = 1; }
    const up = (u) => cy + 10 - Math.sin(u * Math.PI) ** 0.8 * 270 - u * 10, lo = (u) => cy + lidLow(u, pull) - 60;
    const tp = (u) => Math.min(1, Math.sin(Math.PI * H.clamp(u, 0.0, 1)) * 3.2); const eyePath = (pad) => { ctx.beginPath(); for (let k = 0; k <= 40; k++) ctx.lineTo(lx(k / 40), up(k / 40) - pad * tp(k / 40)); for (let k = 40; k >= 0; k--) ctx.lineTo(lx(k / 40), lo(k / 40) + pad * tp(k / 40)); ctx.closePath(); };
    eyePath(46); ctx.fillStyle = C.skinD; ctx.fill(); eyePath(30); ctx.fillStyle = C.fleshL; ctx.fill(); eyePath(0); ctx.fillStyle = '#fdf8f2'; ctx.fill();
    ctx.save(); eyePath(0); ctx.clip(); const ix = 470 + Math.sin(t * 1.7) * 22 + z * 40; circle(ctx, ix, cy - 20, 178, '#6b4528'); circle(ctx, ix, cy - 20, 150, '#8a5b34'); for (let i = 0; i < 28; i++) { const a = (i / 28) * TAU + 0.1; line(ctx, [[ix + Math.cos(a) * 80, cy - 20 + Math.sin(a) * 80], [ix + Math.cos(a) * 145, cy - 20 + Math.sin(a) * 145]], 8, '#6b4528'); } circle(ctx, ix, cy - 20, 78 + Math.sin(t * 3) * 6, C.ink); circle(ctx, ix + 60, cy - 90, 34, C.white); ell(ctx, ix - 50, cy + 50, 18, 12, 0, 'rgba(255,255,255,0.7)');
    ell(ctx, 880, cy + 12, 80, 62, 0, C.flesh); ell(ctx, 500, cy + lidLow(0.5, pull) - 60, 420, 40 + pull * 0.35, 0, 'rgba(231,144,127,0.75)'); ctx.restore();
    for (let i = 1; i < 12; i++) { const u = i / 13.5; line(ctx, [[lx(u), up(u) - 34], [lx(u) + (u - 0.45) * 90, up(u) - 130 - Math.sin(u * Math.PI) * 50]], 18, C.hair); }
    for (let i = 1; i < 9; i++) { const u = i / 11.5; line(ctx, [[lx(u), lo(u) + 30], [lx(u) + (u - 0.45) * 50, lo(u) + 84]], 11, C.hair); }
    line(ctx, [[60, 380], [300, 290], [620, 280], [860, 350]], 62, C.hair);
    // the tear dot (lacrimal punctum) on each lid margin near the inner corner
    const du = 0.885, dots2 = [[lx(du), lo(du) + 14], [lx(du), up(du) - 14]]; dots2.forEach(([x, y]) => { ell(ctx, x, y, 22, 16, 0, C.fleshL); ell(ctx, x, y, 12, 10, 0, '#4c1c20'); });
    const rk = pop(t, w(6, 'tiny') - 0.05); if (rk > 0) { const R = (46 + Math.sin(t * 9) * 5) * rk; ctx.beginPath(); ctx.arc(dots2[0][0], dots2[0][1], R, 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = C.yellow; ctx.stroke(); }
    // fingertip pulling the lid
    at(ctx, 430, cy + lidLow(0.5, pull) + 60, 1, 0.06, () => { longShadow(ctx, (c) => fillRR(ctx, -95, 0, 190, 1100, 95, c || C.skinL), 18, 'rgba(60,25,20,0.10)'); fillRR(ctx, -58, 18, 116, 130, 56, '#f3cdb3'); fillRR(ctx, -95, 330, 190, 10, 5, C.skinD); });
    ctx.restore();
  };
  S.drain = (ctx, t) => {
    bg(ctx, C.fleshL, C.flesh);
    ctx.save(); cam(ctx, t, CUT.drain, CUT.four, { z0: 1.02, z1: 1.16, cy: 900, punch: [w(7, 'drain')] });
    const cx = 540, cy = 900;
    longShadow(ctx, (c) => ell(ctx, cx, cy, 470, 430, 0, c || '#f9cbb9'), 30); ell(ctx, cx, cy, 390, 350, 0, C.waterL); ell(ctx, cx, cy + 10, 330, 296, 0, C.water);
    for (let a = 0; a < 5; a++) { ctx.beginPath(); for (let i = 0; i <= 60; i++) { const u = i / 60, an = a * TAU / 5 + t * 5 + u * 4.6, r = H.lerp(330, 100, u); ctx.lineTo(cx + Math.cos(an) * r, cy + 10 + Math.sin(an) * r * 0.9); } ctx.lineWidth = 20; ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineCap = 'round'; ctx.stroke(); }
    ell(ctx, cx, cy + 10, 128, 112, 0, C.fleshD); ell(ctx, cx, cy + 10, 98, 84, 0, '#4c1c20');
    for (let i = 0; i < 5; i++) { const u = (t * 1.3 + i / 5) % 1, an = i * 1.26 + t * 5 + u * 4.6, r = H.lerp(430, 30, u); at(ctx, cx + Math.cos(an) * r, cy + Math.sin(an) * r * 0.9, 1.2 - u * 0.8, 0, () => { circle(ctx, 0, 0, 34, C.waterL); circle(ctx, -10, -10, 10, C.white); }); }
    pill(ctx, 'TEAR DRAIN', 540, 370, pop(t, w(7, 'drain') - 0.12), { size: 104, bg: C.yellow });
    ctx.restore();
  };
  const eyePair = (ctx, t, look) => [-1, 1].forEach((k) => { const bl = (t + 0.9) % 2.6 < 0.1 ? 0.15 : 1; at(ctx, k * 255, 0, [k, 1], 0, () => { ctx.beginPath(); ctx.moveTo(-190, 20); ctx.quadraticCurveTo(0, -170 * bl, 190, 0); ctx.quadraticCurveTo(0, 150 * bl, -190, 20); ctx.closePath(); ctx.lineWidth = 26; ctx.strokeStyle = C.skinD; ctx.stroke(); ctx.fillStyle = '#fdf8f2'; ctx.fill(); ctx.save(); ctx.clip(); circle(ctx, look * k, -4, 70, '#8a5b34'); circle(ctx, look * k, -4, 36, C.ink); circle(ctx, look * k + 24 * k, -28, 15, C.white); ell(ctx, -184, 18, 34, 26, 0, C.flesh); ctx.restore(); for (let i = 0; i < 6; i++) { const u = 0.28 + i * 0.12; line(ctx, [[-190 + 380 * u, 10 - Math.sin(u * Math.PI) * 90 * bl], [-190 + 380 * u + (u - 0.3) * 60, (bl < 1 ? 60 : -50) - Math.sin(u * Math.PI) * 90 * bl]], 14, C.hair); } line(ctx, [[-170, -170], [0, -225], [170, -175]], 44, C.hair); }); });
  const PUN = [[-390, -24], [-390, 50], [390, -24], [390, 50]].map(([x, y]) => [Math.sign(x) * 108, y]);
  S.four = (ctx, t) => {
    bg(ctx, C.skinL, C.skin);
    ctx.save(); cam(ctx, t, CUT.four, CUT.tears, { z0: 1.04, z1: 1.14, cy: 860, punch: [w(7, 'four')] });
    at(ctx, 540, 840, 1.06, 0, () => { ell(ctx, 0, 330, 150, 110, 0, C.skinD); ell(ctx, 0, 290, 108, 120, 0, C.skinL); ell(ctx, -60, 372, 34, 22, 0.3, '#4c241b'); ell(ctx, 60, 372, 34, 22, -0.3, '#4c241b'); eyePair(ctx, t, Math.sin(t * 4) * 20);
      PUN.forEach(([x, y], i) => { const k = pop(t, w(7, 'have') - 0.15 + i * 0.1, 0.22); circle(ctx, x, y, 12, '#4c1c20'); const cy = i % 2 ? 160 : -140, cx = x * 0.62; if (k > 0) { line(ctx, [[x, y], [cx, cy]], 9, C.yellow); chip(ctx, i + 1, cx, cy, k, { r: 58 }); } }); });
    ctx.restore();
  };
  // ducts: lids -> sac -> nose
  S.tears = (ctx, t) => {
    bg(ctx, C.skinL, C.skin);
    ctx.save(); cam(ctx, t, CUT.tears, CUT.cry, { z0: 1.12, z1: 1.04, cy: 900, dy: -40, punch: [w(8, 'nose')] });
    at(ctx, 540, 720, 1.06, 0, () => {
      ell(ctx, 0, 560, 235, 170, 0, C.skinD); ell(ctx, 0, 440, 170, 250, 0, C.skinL); ell(ctx, 0, 250, 92, 280, 0, C.skinL); eyePair(ctx, t, 0);
      [-1, 1].forEach((k) => { const up = smoothPath([[k * 108, -24], [k * 78, -34], [k * 58, 30], [k * 60, 110], [k * 70, 260], [k * 88, 420], [k * 92, 590]]), lo = smoothPath([[k * 108, 50], [k * 84, 66], [k * 60, 90], [k * 60, 130]]);
        tube(ctx, lo, 19, t, { wall: C.flesh, dash: C.waterL }); tube(ctx, up, 25, t, { wall: C.flesh, dash: C.waterL }); ell(ctx, k * 60, 120, 36, 62, 0, C.flesh); ell(ctx, k * 60, 120, 24, 48, 0, C.water);
        ell(ctx, k * 92, 600, 56, 36, -k * 0.2, '#4c241b');
        for (let i = 0; i < 4; i++) { const u = (t * 0.85 + i / 4 + (k > 0 ? 0.12 : 0)) % 1, q = pathAt(up, u); circle(ctx, q[0], q[1], 22, C.waterL); circle(ctx, q[0] - 6, q[1] - 6, 7, C.white); }
        const pd = k * 250, dr = (t * 1.1 + (k > 0 ? 0.4 : 0)) % 1; ctx.globalAlpha = 1 - dr; ell(ctx, pd, 80 + dr * 190, 22, 32, 0, C.waterL); ctx.globalAlpha = 1; }); });
    pill(ctx, 'TO YOUR NOSE', 540, 330, pop(t, w(8, 'into') - 0.05), { size: 80, bg: C.yellow });
    ctx.restore();
  };
  S.cry = (ctx, t) => {
    bg(ctx, '#7fb2c4', '#cfe5e6'); rays(ctx, t, 540, 880, 'rgba(255,255,255,0.14)');
    ctx.save(); cam(ctx, t, CUT.cry, CUT.eight, { z0: 1.0, z1: 1.14, cy: 940, punch: [w(8, 'run')] });
    at(ctx, 540, 850, 1.72, Math.sin(t * 11) * 0.025, () => { shirtBust(ctx, t, C.mustard, C.mustardD); head(ctx, t, { mouth: 'open', open: 0.7 + 0.3 * Math.sin(t * 15), closed: true, sad: true });
      [-1, 1].forEach((k) => { line(ctx, [[k * 98, 14], [k * 124, 90], [k * 130, 190]], 30, C.waterL); for (let i = 0; i < 3; i++) { const u = (t * 2.2 + i / 3) % 1; at(ctx, k * (110 + u * 150), 10 + u * u * 260 - u * 90, 1, k * -0.6, () => ell(ctx, 0, 0, 14, 22, 0, C.waterL)); } });
      const r = EO(t, w(8, 'makes') - 0.15, w(8, 'run') + 0.1); [-20, 20].forEach((x, i) => { const L = (34 + 70 * r) * (0.85 + 0.15 * Math.sin(t * 7 + i * 2)); line(ctx, [[x, 82], [x * 1.25, 82 + L]], 17, '#cfe3a8'); circle(ctx, x * 1.25, 84 + L, 14, '#cfe3a8'); }); });
    const tk = EO(t, w(8, 'run') - 0.05, w(8, 'run') + 0.35); if (tk > 0) at(ctx, H.lerp(1300, 800, tk), 1330, 1.1, -0.15 + Math.sin(t * 8) * 0.06, () => { poly(ctx, [[-150, -130], [-40, -170], [60, -120], [150, -160], [130, 120], [20, 90], [-90, 140], [-160, 60]], C.white); line(ctx, [[-60, -90], [-30, 80]], 8, '#d9e2e4'); line(ctx, [[60, -80], [70, 60]], 8, '#d9e2e4'); circle(ctx, 140, 60, 70, C.skin); line(ctx, [[160, 80], [500, 260]], 110, C.mustard); });
    ctx.restore();
  };
  // eight openings on one plumbing tree
  const OPEN8 = [[-330, -420], [-150, -470], [150, -470], [330, -420], [-120, -130], [120, -130], [0, 130], [0, 470]];
  const pipes8 = () => [smoothPath([[-330, -420], [-300, -330], [-180, -260], [-120, -130]]), smoothPath([[-150, -470], [-160, -360], [-150, -260], [-120, -130]]), smoothPath([[150, -470], [160, -360], [150, -260], [120, -130]]), smoothPath([[330, -420], [300, -330], [180, -260], [120, -130]]), smoothPath([[-120, -130], [-170, -20], [-120, 170], [0, 300]]), smoothPath([[120, -130], [170, -20], [120, 170], [0, 300]]), [[0, 130], [0, 470]]];
  S.eight = (ctx, t) => {
    bg(ctx, C.teal, C.tealL); dots(ctx, t, 'rgba(255,243,220,0.10)');
    const e0 = w(9, 'eight') - 0.22, one = w(9, 'one') - 0.05;
    ctx.save(); cam(ctx, t, CUT.eight, CUT.straw, { z0: 1.0, z1: 1.08, cy: 880, punch: [w(9, 'eight'), w(9, 'tunnel')] });
    at(ctx, 540, 880, 1.06, 0, () => {
      CURLS.forEach(([x, y, q], i) => circle(ctx, x * 2.0, y * 1.7 - 190 + Math.sin(t * 2 + i) * 4, q * 1.5, C.hair)); [-1, 1].forEach((k) => ell(ctx, k * 440, -150, 62, 100, 0, C.skinD));
      longShadow(ctx, (c) => { ell(ctx, 0, -190, 440, 430, 0, c || C.skin); fillRR(ctx, -400, 250, 800, 900, 190, c || C.coral); }, 24); ell(ctx, 0, -190, 400, 390, 0, C.skinL); fillRR(ctx, -95, 170, 190, 170, 60, C.skinL); fillRR(ctx, -180, 300, 360, 250, 100, C.fleshL); [-1, 1].forEach((k) => { ell(ctx, k * 245, -440, 112, 66, 0, '#fdf8f2'); circle(ctx, k * 245 + Math.sin(t * 3) * 12, -440, 40, C.ink); });
      ell(ctx, 0, -150, 175, 95, 0, C.skinD); ell(ctx, 0, -190, 105, 130, 0, C.skin); ell(ctx, 0, 120, 130, 58, 0, '#6d2430');
      const lit = ph(t, one, one + 0.4), ps = pipes8(); ps.forEach((p) => line(ctx, p, 84, C.fleshD)); ps.forEach((p) => line(ctx, p, 70, C.pipe)); ps.forEach((p) => line(ctx, p, 44, H.rgba(H.mix(C.pipeIn, C.water, lit))));
      ctx.save(); ctx.setLineDash([30, 44]); ctx.lineDashOffset = -t * (100 + 200 * (t > one)); ps.forEach((p) => line(ctx, p, 13, lit > 0.5 ? C.waterL : C.fleshL)); ctx.restore();
      OPEN8.forEach(([x, y], i) => { const k = 0.72 + 0.28 * pop(t, e0 + i * 0.075, 0.2), on = t > e0 + i * 0.075; chip(ctx, on ? i + 1 : '', x, y, k * (1 + 0.05 * Math.sin(t * 6 + i)), { r: 62, bg: on ? C.yellow : C.creamD }); }); });
    ctx.restore();
  };
  S.straw = (ctx, t) => {
    bg(ctx, '#f0c060', C.mustard); rays(ctx, t, 540, 900, 'rgba(255,243,220,0.22)');
    ctx.save(); cam(ctx, t, CUT.straw, CUT.seven, { z0: 1.0, z1: 1.1, cy: 880, punch: [w(10, 'hole')] });
    const a0 = w(10, 'one') - 0.15, u = EI(t, a0, a0 + 0.75);
    at(ctx, 540, 880, 1, 0.5 + Math.sin(t * 2.4) * 0.05, () => { const R = 150, L = 480;
      if (u > 0.82) plane(ctx, 0, H.lerp(-L, L, (u - 0.5) * 2) + 200, 1.1, Math.PI / 2, t);
      longShadow(ctx, (c) => { ctx.beginPath(); ctx.moveTo(-R, -L); ctx.lineTo(-R, L); ctx.ellipse(0, L, R, 56, 0, Math.PI, 0, true); ctx.lineTo(R, -L); ctx.ellipse(0, -L, R, 56, 0, 0, Math.PI, true); ctx.closePath(); ctx.fillStyle = c || C.cream; ctx.fill(); }, 30);
      ctx.save(); ctx.beginPath(); ctx.moveTo(-R, -L); ctx.lineTo(-R, L); ctx.ellipse(0, L, R, 56, 0, Math.PI, 0, true); ctx.lineTo(R, -L); ctx.closePath(); ctx.clip(); for (let i = -8; i < 9; i++) { const y = i * 170 + (t * 90) % 170; poly(ctx, [[-R, y + 90], [R, y - 50], [R, y + 30], [-R, y + 170]], C.coral); } ctx.fillStyle = 'rgba(60,20,20,0.14)'; ctx.fillRect(R - 70, -L, 70, 2 * L + 90); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(-R + 30, -L, 26, 2 * L); ctx.restore();
      ell(ctx, 0, -L, R, 56, 0, C.creamD); ell(ctx, 0, -L, R - 26, 40, 0, C.plumD); });
    const tw = w(10, 'two') - 0.1; chip(ctx, 1, 930, 520, pop(t, tw), { r: 84 }); chip(ctx, 2, 150, 1230, pop(t, tw + 0.18), { r: 84 });
    if (u > 0 && u < 0.45) plane(ctx, H.lerp(930, 770, u / 0.45), H.lerp(200, 440, u / 0.45), 1.2, 2.1, t);
    pill(ctx, '1 HOLE', 540, 880, pop(t, w(10, 'one') - 0.05), { size: 140, bg: C.ink, col: C.yellow, rot: -0.06 });
    ctx.restore();
  };
  // opening #8 stretches into the rim around the other seven
  S.seven = (ctx, t) => {
    bg(ctx, '#e9a08a', C.coral); dots(ctx, t, 'rgba(255,243,220,0.14)');
    ctx.save(); cam(ctx, t, CUT.seven, CUT.morph, { z0: 1.0, z1: 1.08, cy: 880, punch: [w(11, 'seven')] });
    const u = EI(t, w(11, 'openings') - 0.1, w(11, 'seven')), sv = pop(t, w(11, 'seven') - 0.08), cx = 540, cy = 880;
    const from = (i) => [cx + (i % 2 ? 190 : -190), cy - 480 + Math.floor(i / 2) * 320];
    const R8 = H.lerp(120, 425, u), [x8, y8] = [H.lerp(from(7)[0], cx, u), H.lerp(from(7)[1], cy, u)];
    ctx.beginPath(); ctx.arc(x8 + 10, y8 + 16, R8, 0, TAU); ctx.lineWidth = 60; ctx.strokeStyle = 'rgba(60,20,20,0.15)'; ctx.stroke();
    if (u > 0.3) circle(ctx, x8, y8, R8, H.rgba(C.dough, ph(u, 0.3, 0.8)));
    ctx.beginPath(); ctx.arc(x8, y8, R8, 0, TAU); ctx.lineWidth = 60; ctx.strokeStyle = C.yellow; ctx.stroke();
    if (u < 0.6) { ctx.globalAlpha = 1 - ph(u, 0.2, 0.6); text(ctx, '8', x8, y8 + 6, 130, C.ink); ctx.globalAlpha = 1; }
    for (let i = 0; i < 7; i++) { const h = HOLES7[i], f = from(i), x = H.lerp(f[0], cx + h[0] * 1.08, u), y = H.lerp(f[1], cy + h[1] * 1.08, u), r = H.lerp(120, 78, u) * (1 + 0.04 * Math.sin(t * 8 + i)); circle(ctx, x, y, r + 14, C.cream); circle(ctx, x, y, r - 10, H.rgba(H.mix(C.creamD, C.coralD, u))); text(ctx, i + 1, x, y + 6, H.lerp(130, 92, u), u > 0.5 ? C.white : C.ink); }
    if (sv > 0) at(ctx, 540, 285, sv, 0, () => outlined(ctx, '8 - 1 = 7', 0, 0, 150, C.yellow));
    ctx.restore();
  };
  // clay person -> donut
  const N = 160, resample = (pts) => { const o = []; for (let i = 0; i < N; i++) { const q = pathAt(pts, i / N); o.push([q[0], q[1]]); } return o; };
  const MAN = (() => { const h = [[0, -560], [95, -545], [165, -480], [182, -390], [150, -300], [90, -245], [200, -215], [380, -235], [455, -190], [440, -115], [350, -85], [215, -70], [205, 60], [225, 240], [245, 440], [215, 515], [110, 510], [75, 420], [40, 250], [0, 200]]; const full = [...h, ...h.slice(1, -1).reverse().map(([x, y]) => [-x, y]), h[0]]; return resample(smoothPath(full)); })();
  const RIM = Array.from({ length: N }, (_, i) => { const a = -Math.PI / 2 + (i / N) * TAU; return [Math.cos(a) * 340, Math.sin(a) * 340]; });
  const H0 = [[0, -330, 34], [44, -452, 8], [17, -392, 10], [66, -440, 8], [-66, -440, 8], [-17, -392, 10], [-44, -452, 8]];
  S.morph = (ctx, t) => {
    bg(ctx, C.plumL, C.plum); rays(ctx, -t, 540, 860, 'rgba(255,243,220,0.08)');
    const a = w(12, 'squish'), b = w(12, 'hello'), steps = [a, w(12, 'like'), w(12, 'clay')]; let u = 0; steps.forEach((s, i) => { u += [0.2, 0.35, 0.45][i] * H.ease.back(ph(t, s, s + 0.3)); });
    const done = t > b - 0.02;
    ctx.save(); cam(ctx, t, CUT.morph, CUT.pants, { z0: 1.0, z1: 1.1, cy: 860, punch: [...steps, b] });
    ctx.fillStyle = C.plumD; ctx.fillRect(-400, 1430, W + 800, 900); ell(ctx, 540, 1440, 380, 40, 0, '#331629');
    if (done) { const k = t - b; donutGuy(ctx, 540, 850 - Math.abs(Math.sin(Math.min(k * 5, Math.PI))) * 110, 1.12 * (1 + 0.14 * Math.sin(k * 16) * Math.exp(-k * 5)), t, { wave: true }); }
    else { let sq = 0; steps.forEach((s) => { sq += Math.sin(ph(t, s - 0.08, s + 0.3) * Math.PI); }); at(ctx, 540, 850, [1.14 * (1 - 0.14 * sq), 1.14 * (1 + 0.08 * sq)], Math.sin(t * 5) * 0.02, () => {
      const pts = MAN.map((p, i) => [H.lerp(p[0], RIM[i][0], u), H.lerp(p[1], RIM[i][1], u)]), holes = H0.map((h, i) => h.map((v, j) => H.lerp(v, HOLES7[i][j], u)));
      const shape = (c) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); holes.forEach(([x, y, r]) => { const q = Math.max(2, r); ctx.moveTo(x + q, y); ctx.arc(x, y, q, 0, TAU, true); }); ctx.fillStyle = c || H.rgba(H.mix(C.coralL, C.dough, H.clamp(u))); ctx.fill('evenodd'); };
      longShadow(ctx, shape, 24); ctx.save(); ctx.clip('evenodd'); ctx.lineWidth = 34; ctx.strokeStyle = 'rgba(90,30,20,0.16)'; ctx.translate(-10, -14); ctx.stroke(); ctx.restore();
      const ex = H.lerp(62, 62, u), ey = H.lerp(-470, -112, u); [-1, 1].forEach((k) => { circle(ctx, k * ex, ey - 24 * (1 - u), 26 + 12 * u, C.white); circle(ctx, k * ex, ey - 24 * (1 - u) + 4, 14 + 6 * u, C.ink); }); });
      const reach = H.lerp(470, 400, u) - sq * 70; [-1, 1].forEach((k) => at(ctx, 540 + k * reach, 860, [k, 1], 0, () => { longShadow(ctx, (c) => { fillRR(ctx, 60, -120, 700, 240, 80, c || C.teal); fillRR(ctx, 10, -135, 200, 270, 90, c || C.skin); }, 18); [-105, -38, 30, 98].forEach((y) => fillRR(ctx, -38, y - 31, 150, 60, 30, C.skinL)); fillRR(ctx, 190, -138, 60, 276, 20, C.tealD); })); }
    ctx.restore();
  };
  S.pants = (ctx, t) => {
    bg(ctx, C.sky, '#f7ead0'); circle(ctx, 880, 260, 110, 'rgba(255,243,220,0.8)');
    ctx.save(); cam(ctx, t, CUT.pants, DURATION, { z0: 1.0, z1: 1.09, cy: 860, punch: [w(13, 'two'), w(13, 'three')] });
    for (let i = 0; i < 5; i++) ell(ctx, ((i * 330 + t * 24) % 1600) - 250, 330 + (i % 3) * 90, 130, 44, 0, 'rgba(255,255,255,0.75)');
    ell(ctx, 200, 1640, 900, 330, 0, C.olive); ell(ctx, 950, 1720, 900, 360, 0, C.green);
    line(ctx, [[-100, 430], [540, 470], [1180, 430]], 14, C.plumD);
    const sw = Math.sin(t * 2.2) * 0.05; at(ctx, 540, 466, 1, sw, () => {
      const leg = (k) => Math.sin(t * 3 + k) * 22;
      const pan = (c) => { ctx.beginPath(); ctx.moveTo(-270, 40); ctx.lineTo(270, 40); ctx.quadraticCurveTo(330, 400, 360 + leg(1), 900); ctx.lineTo(90 + leg(1), 920); ctx.quadraticCurveTo(50, 560, 0, 400); ctx.quadraticCurveTo(-50, 560, -90 + leg(0), 920); ctx.lineTo(-360 + leg(0), 900); ctx.quadraticCurveTo(-330, 400, -270, 40); ctx.closePath(); ctx.fillStyle = c || C.teal; ctx.fill(); };
      longShadow(ctx, pan, 30); fillRR(ctx, -276, 40, 552, 66, 16, C.tealD); line(ctx, [[0, 110], [0, 390]], 9, C.tealL); line(ctx, [[-250, 180], [-150, 250]], 9, C.tealL); line(ctx, [[250, 180], [150, 250]], 9, C.tealL); circle(ctx, 0, 73, 18, C.yellow);
      ell(ctx, 0, 42, 270, 42, 0, C.tealD); ell(ctx, 0, 42, 244, 28, 0, '#0c343a'); [0, 1].forEach((k) => { const x = (k ? 225 : -225) + leg(k); ell(ctx, x, 908, 135, 36, k ? -0.07 : 0.07, C.tealD); ell(ctx, x, 910, 116, 24, k ? -0.07 : 0.07, '#0c343a'); });
      [-210, 210].forEach((x) => fillRR(ctx, x - 15, -44, 30, 112, 12, C.mustard));
      const c = w(13, 'pair'); [[0, 40], [-225 + leg(0), 905], [225 + leg(1), 905]].forEach(([x, y], i) => chip(ctx, '?', x, y, 0.8 + 0.2 * pop(t, c + i * 0.15) + Math.sin(t * 6 + i) * 0.05, { r: 60 })); });
    const k2 = w(13, 'two'), k3 = w(13, 'three'); at(ctx, 300, 1010, 0.75 + 0.25 * pop(t, k2 - 0.08) + 0.04 * Math.sin(t * 8), -0.05, () => outlined(ctx, '2', 0, 0, 300, t > k2 - 0.08 ? C.yellow : C.creamD)); at(ctx, 790, 1010, 0.75 + 0.25 * pop(t, k3 - 0.08) + 0.04 * Math.sin(t * 8 + 2), 0.05, () => outlined(ctx, '3', 0, 0, 300, t > k3 - 0.08 ? C.yellow : C.creamD));
    ctx.restore();
  };

  // ---------- captions ----------
  const CAPS = (() => { const out = []; P.forEach((p) => { const tx = p.t.split(/\s+/); let g = []; const flush = (j) => { if (g.length) out.push({ s: g[0][1], e: j + 1 < p.w.length ? p.w[j + 1][1] : p.e + 0.25, grp: g }); g = []; };
      tx.forEach((s, j) => { g.push([s.replace(/[.,:!]/g, ''), p.w[j][1]]); if (g.length === 3 || /[.,:?!]$/.test(s)) flush(j); }); flush(tx.length - 1); }); return out; })();
  const CUTS = Object.values(CUT);
  function captions(ctx, t) {
    if (t < 1.5) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c) return; if (CUTS.some((x) => x > c.grp[c.grp.length - 1][1] + 0.05 && t >= x)) return;
    const size = 92; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 110) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, 1555); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.yellow : C.white; ctx.globalAlpha = on ? 1 : 0.6; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }
  // ---------- transitions: wipes open out of the hole that was just on screen; quick topics hard-cut ----------
  const ORDER = [['hook', 0], ['ears', CUT.ears, 'hole'], ['ring', CUT.ring, 'cut'], ['wall', CUT.wall, 'whip'], ['pore', CUT.pore, 'cut'], ['body', CUT.body, 'hole'], ['nose', CUT.nose, 'cut'], ['eye', CUT.eye, 'cut'], ['drain', CUT.drain, 'hole', 760, 900], ['four', CUT.four, 'cut'], ['tears', CUT.tears, 'whip'], ['cry', CUT.cry, 'cut'], ['eight', CUT.eight, 'hole'], ['straw', CUT.straw, 'cut'], ['seven', CUT.seven, 'cut'], ['morph', CUT.morph, 'cut'], ['pants', CUT.pants, 'hole', 540, 850]];
  const HALF = { hole: 0.18, whip: 0.13, cut: 0 }; let GR = null;
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + HALF[ORDER[i + 1][2]]) i++;
    const cur = ORDER[i], nx = ORDER[i + 1], draw = (n) => { ctx.save(); S[n](ctx, t); ctx.restore(); };
    if (nx && nx[2] !== 'cut' && t >= nx[1] - HALF[nx[2]]) { const h = HALF[nx[2]], u = EI(t, nx[1] - h, nx[1] + h);
      if (nx[2] === 'whip') { [[cur[0], -u * W], [nx[0], (1 - u) * W]].forEach(([n, x]) => { ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W, HH); ctx.clip(); ctx.translate(x, 0); draw(n); ctx.restore(); }); }
      else { const x = nx[3] || 540, y = nx[4] || 880, r = u * 1400; draw(cur[0]); if (r > 1) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); draw(nx[0]); ctx.restore(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.lineWidth = 44; ctx.strokeStyle = C.dough; ctx.stroke(); ctx.lineWidth = 16; ctx.strokeStyle = C.frost; ctx.stroke(); } }
    } else draw(cur[0]);
    captions(ctx, t); H.vignette(ctx, Wd, Hd, 0.18, '40,20,35');
    if (!GR || GR.width !== Wd) { GR = H.layer(Wd, Hd); const gc = GR.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 7, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.abs(n) * (n > 0 ? 3 : 1.2); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GR, 0, 0);
  }
  function scoreSound(k) {
    const pp = (t, f = 620, g = 0.45, minor = true) => k.play('pop', Math.max(0, t), { f, gain: g, minor }), fly = (t, d = 0.5, g = 0.3) => k.play('swish', t, { dur: d, gain: g, minor: true });
    ORDER.slice(1).forEach(([, c, m]) => { if (m !== 'cut') k.play('whoosh', c - 0.2, { dur: 0.42, gain: 0.4, top: 1700 }); else k.play('swish', c - 0.05, { dur: 0.14, gain: 0.22, minor: true }); });
    pp(0.03, 480, 0.5, false); for (let t = 0.24; t < CUT.ears; t += 0.483) k.play('tock', t, { f: 300, gain: 0.25, minor: true });
    for (let i = 0; i < 7; i++) pp(w(0, 'seven') - 0.18 + i * 0.085, 480 + i * 70, 0.4);
    k.play('stamp', w(1, 'dont') - 0.03, { gain: 0.5 }); k.play('stamp', w(1, 'count') - 0.03, { gain: 0.55 });
    fly(CUT.ring + 0.1, 0.8); k.play('blip', w(2, 'in') - 0.1, { f: 'E5', gain: 0.5 }); fly(w(2, 'out') - 0.2, 0.6); k.play('blip', w(2, 'out') - 0.1, { f: 'B5', gain: 0.5 });
    fly(CUT.wall + 0.05, 0.5); k.play('thud', w(3, 'wall'), { f: 110, gain: 0.7 }); k.play('thud', w(3, 'wall') + 0.12, { f: 90, gain: 0.3, minor: true });
    fly(CUT.pore, 0.6); k.play('tock', w(3, 'pits'), { f: 420, gain: 0.5 }); k.play('tock', w(3, 'pits') + 0.35, { f: 380, gain: 0.3, minor: true }); k.play('error', w(3, 'pits') + 0.08, { gain: 0.3 });
    fly(CUT.body + 0.1, 0.4); pp(w(4, 'mouth') - 0.05, 560); for (let i = 0; i < 9; i++) pp(w(4, 'that') + i * 0.16, 260 + (i % 3) * 60, 0.22); k.play('ding', w(4, 'through') + 0.2, { f: 'E5', gain: 0.2 });
    k.play('slap', w(5, 'nostrils') - 0.1, { gain: 0.2 }); for (let i = 0; i < 4; i++) pp(w(5, 'join') + i * 0.1, 420 + i * 60, 0.25);
    k.play('tape', w(6, 'pull'), { dur: 0.6, gain: 0.3 }); k.play('riser', w(6, 'find'), { dur: 0.7, gain: 0.14 }); k.play('ding', w(6, 'dot') - 0.02, { f: 'A5', gain: 0.2 });
    k.noise(CUT.drain, { dur: CUT.four - CUT.drain, color: 'pink', filter: 'bandpass', f: 600, gain: 0.07, a: 0.05, minor: true }); for (let i = 0; i < 5; i++) pp(CUT.drain + 0.1 + i * 0.14, 300 + (i % 2) * 120, 0.22);
    for (let i = 0; i < 4; i++) pp(w(7, 'have') - 0.15 + i * 0.1, 560 + i * 80, 0.45);
    for (let i = 0; i < 8; i++) pp(CUT.tears + 0.25 + i * 0.24, 700 - i * 45, 0.22); pp(w(8, 'into') - 0.05, 520, 0.4);
    k.play('buzz', w(8, 'crying'), { f: 200, dur: 0.25, gain: 0.12 }); k.play('buzz', w(8, 'makes'), { f: 180, dur: 0.22, gain: 0.1 }); k.play('paper', w(8, 'run') + 0.05, { gain: 0.4 });
    for (let i = 0; i < 8; i++) pp(w(9, 'eight') - 0.22 + i * 0.075, 440 + i * 60, 0.4); k.noise(w(9, 'one'), { dur: 1.1, color: 'pink', filter: 'bandpass', f: 800, gain: 0.06, a: 0.1, minor: true });
    pp(w(10, 'two') - 0.1, 520); pp(w(10, 'two') + 0.08, 640); fly(w(10, 'one') - 0.15, 0.7); k.play('stamp', w(10, 'one') - 0.02, { gain: 0.5 });
    k.play('riser', w(11, 'openings') - 0.1, { dur: 0.75, gain: 0.16 }); k.play('success', w(11, 'seven') - 0.03, { gain: 0.3 });
    ['squish', 'like', 'clay'].forEach((q) => { k.play('press', w(12, q), { gain: 0.5 }); pp(w(12, q) + 0.1, 220, 0.35); }); k.play('sparkle', w(12, 'hello'), { n: 5, gain: 0.22 }); k.play('thud', w(12, 'donut') + 0.2, { f: 120, gain: 0.35 });
    k.play('paper', CUT.pants + 0.15, { gain: 0.25 }); [0, 1, 2].forEach((i) => pp(w(13, 'pair') + i * 0.15, 520 + i * 90, 0.35)); pp(w(13, 'two') - 0.08, 480, 0.55, false); pp(w(13, 'three') - 0.08, 640, 0.55, false);
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.CUTS_ = CUT;
})();
