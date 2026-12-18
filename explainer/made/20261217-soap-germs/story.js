// ===== Flat-Vector Science (bathroom-tile palette: sea-glass mint, lavender, peach, butter, navy ink; no neon), vertical 1080x1920:
// "Why can't germy soap make your hands dirty?" (Heinze & Yackovich 1988, Epidemiol. Infect.: 16 panelists, bars at ~70x used-bar levels, no transfer;
// how soap works: amphiphile heads/tails, micelles: Yale Medicine, Live Science) =====
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%:-=×')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":1.92,"t":"Your soap is crawling with germs.","w":[["your",0.25],["soap",0.5],["is",0.75],["crawling",0.87],["with",1.37],["germs",1.61]]},{"s":2.32,"e":5.78,"t":"Even with seventy times more, your hands come out clean. Why?","w":[["even",2.32],["with",2.61],["seventy",2.9],["times",3.4],["more",3.76],["your",4.05],["hands",4.34],["come",4.7],["out",4.99],["clean",5.2],["why",5.56]]},{"s":6.26,"e":9.33,"t":"In nineteen eighty-eight, scientists loaded bars with that many.","w":[["in",6.26],["nineteen",6.37],["eightyeight",6.84],["scientists",7.48],["loaded",8.06],["bars",8.41],["with",8.64],["that",8.87],["many",9.1]]},{"s":9.5,"e":11.07,"t":"Sixteen people washed with them.","w":[["sixteen",9.5],["people",9.91],["washed",10.26],["with",10.61],["them",10.84]]},{"s":12.07,"e":13.73,"t":"Not one hand picked the germs up.","w":[["not",12.07],["one",12.26],["hand",12.45],["picked",12.71],["the",13.09],["germs",13.28],["up",13.6]]},{"s":13.95,"e":16.02,"t":"Soap molecules are tiny tadpoles.","w":[["soap",13.95],["molecules",14.25],["are",14.91],["tiny",15.13],["tadpoles",15.43]]},{"s":16.65,"e":19.43,"t":"Heads love water. Tails hate it, and grab grease.","w":[["heads",16.65],["love",17.01],["water",17.31],["tails",17.67],["hate",18.04],["it",18.33],["and",18.48],["grab",18.7],["grease",18.99]]},{"s":20.02,"e":21.73,"t":"Germs ride on your skin's grease.","w":[["germs",20.02],["ride",20.35],["on",20.61],["your",20.74],["skins",21.01],["grease",21.34]]},{"s":22.32,"e":25.11,"t":"Tails rip the grease off and trap it in tiny bubbles.","w":[["tails",22.32],["rip",22.66],["the",22.85],["grease",23.05],["off",23.45],["and",23.65],["trap",23.85],["it",24.12],["in",24.25],["tiny",24.38],["bubbles",24.65]]},{"s":25.25,"e":27.44,"t":"Water grabs the heads and flushes it away.","w":[["water",25.25],["grabs",25.57],["the",25.89],["heads",26.09],["and",26.41],["flushes",26.6],["it",27.05],["away",27.18]]},{"s":28.21,"e":31.24,"t":"The bar's germs? Stuck in that first lather. Gone too.","w":[["the",28.21],["bars",28.43],["germs",28.73],["stuck",29.1],["in",29.47],["that",29.61],["first",29.91],["lather",30.28],["gone",30.72],["too",31.02]]},{"s":32.12,"e":35.76,"t":"So what's grosser: the bar, or the pump you touch with dirty hands?","w":[["so",32.12],["whats",32.26],["grosser",32.62],["the",33.12],["bar",33.33],["or",33.55],["the",33.69],["pump",33.9],["you",34.19],["touch",34.4],["with",34.76],["dirty",35.04],["hands",35.4]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.t }));
  const w = (i, word, n = 0) => { const xs = P[i].w.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = {
    bar70: P[1].s - 0.15, hands: w(1, 'your') - 0.08, lab: P[2].s - 0.2, grid: P[3].s - 0.06, zero: P[4].s - 0.3, tad: P[5].s - 0.12,
    love: P[6].s - 0.2, skin: P[7].s - 0.2, rip: P[8].s - 0.12, flush: P[9].s - 0.06, lather: P[10].s - 0.3, end: P[11].s - 0.3,
  };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, d = 0.28) => (t <= a ? 0 : H.ease.back(ph(t, a, a + d)));
  const C = {
    ink: '#24304a', white: '#ffffff', cream: '#fff8ec',
    tile: '#bfe3d6', tileD: '#a5d3c3', grout: '#e4f4ee', lav: '#b9a6d9', lavD: '#8f78b8', lavL: '#dcd2ef', lavT: '#cfc3e8',
    peach: '#f6b49a', peachD: '#e0896d', peachL: '#fcd3c2', butter: '#ffd966', butterD: '#e8b93a', butterL: '#fff0b8',
    navy: '#2e3f6b', navyL: '#4b6196', coral: '#ef6f5e', coralD: '#c9503f', sky: '#9fd6ee', skyL: '#dff3fb', water: '#4fa8d8', waterD: '#3485b5', waterL: '#bfe7f7',
    gG: '#79b84f', gGD: '#58923a', gP: '#9b6fd0', gPD: '#7550ab', skin: '#e0a27c', skinD: '#c4825c', skinL: '#f2c3a2',
    skin2: '#8d5a3b', skin2D: '#6f4329', skin2L: '#a8714f', coat: '#f6f8fa', coatD: '#d7dee6', grease: '#f2c94c', greaseD: '#d4a72a', greaseL: '#fbe79a',
    green: '#3fa36a', greenD: '#2c8052', marble: '#f3f5f8', marbleD: '#dde3ea',
  };
  const rr = (ctx, x, y, a, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, a, h, r); };
  const fillRR = (ctx, x, y, a, h, r, col) => { rr(ctx, x, y, a, h, r); ctx.fillStyle = col; ctx.fill(); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const ell = (ctx, x, y, rx, ry, rot, col) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const poly = (ctx, pts, col) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const line = (ctx, pts, lw, col, cap = 'round') => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.stroke(); };
  const at = (ctx, x, y, s, r, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r || 0); if (Array.isArray(s)) ctx.scale(s[0], s[1]); else ctx.scale(s, s); fn(); ctx.restore(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(36,48,74,0.10)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, wt = 700) => `${wt} ${size}px "Fredoka"`;
  const text = (ctx, s, x, y, size, col) => { ctx.save(); ctx.font = font(size); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size) => { ctx.save(); ctx.font = font(size); const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const pill = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; const size = o.size || 64, wd = Math.min(W - 80, measure(ctx, s, size) + size * 1.2), h = size * 1.6;
    x = H.clamp(x, wd / 2 + 40, W - wd / 2 - 40);
    at(ctx, x, y, k, o.rot || 0, () => { longShadow(ctx, (c) => fillRR(ctx, -wd / 2, -h / 2, wd, h, h / 2, c || o.bg || C.cream), 15); text(ctx, s, 0, 4, size, o.col || C.ink); }); };
  const chip = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; const r = o.r || 60; at(ctx, x, y, k, o.rot || 0, () => { circle(ctx, 6, 10, r, 'rgba(36,48,74,0.22)'); circle(ctx, 0, 0, r, o.bg || C.butter); text(ctx, String(s), 0, 4, r * (o.fs || 1.0), o.col || C.ink); }); };
  const cam = (ctx, t, a, b, o = {}) => { const u = EI(t, a, b); let z = H.lerp(o.z0 ?? 1.02, o.z1 ?? 1.1, u); (o.punch || []).forEach((p) => { z *= 1 + 0.05 * EO(t, p - 0.04, p + 0.14) * (1 - 0.7 * ph(t, p + 0.3, p + 1)); });
    const cx = o.cx ?? 540, cy = o.cy ?? 900; ctx.translate(cx + H.lerp(0, o.dx || 0, u) + Math.sin(t * 1.3) * 10, cy + H.lerp(0, o.dy || 0, u) + Math.cos(t * 1.1) * 9); ctx.rotate(Math.sin(t * 0.8) * 0.008); ctx.scale(z, z); ctx.translate(-cx, -cy); };

  // ---------- backgrounds ----------
  function tiles(ctx, col, grout, sz = 180, ox = 0) { ctx.fillStyle = col; ctx.fillRect(-500, -500, W + 1000, HH + 1000); ctx.fillStyle = grout;
    for (let x = -540 + (ox % sz); x < W + 540; x += sz) ctx.fillRect(x, -500, 10, HH + 1000); for (let y = -540; y < HH + 540; y += sz) ctx.fillRect(-500, y, W + 1000, 10);
    ctx.fillStyle = 'rgba(255,255,255,0.22)'; for (let x = -540 + (ox % sz); x < W + 540; x += sz) for (let y = -540; y < HH + 540; y += sz) { ctx.beginPath(); ctx.moveTo(x + 24, y + 24); ctx.lineTo(x + 70, y + 24); ctx.lineTo(x + 24, y + 70); ctx.fill(); } }
  function counter(ctx, y, col = C.marble, edge = C.marbleD) { fillRR(ctx, -500, y, W + 1000, HH, 0, col); ctx.fillStyle = edge; ctx.fillRect(-500, y, W + 1000, 26); ctx.fillStyle = 'rgba(36,48,74,0.06)'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(120 + i * 230, y + 260 + (i % 2) * 120, 140, 18, 0.2, 0, TAU); ctx.fill(); } }
  const grad = (ctx, c0, c1, y0 = 0, y1 = HH) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-500, -500, W + 1000, HH + 1000); };
  function sparkle(ctx, x, y, r, k, col = C.white) { if (k <= 0) return; at(ctx, x, y, r * k, k * 0.6, () => { ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, q = i % 2 ? 0.28 : 1; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }); }
  function bubble(ctx, x, y, r, a = 0.85) { ctx.save(); ctx.globalAlpha = a; circle(ctx, x, y, r, 'rgba(255,255,255,0.35)'); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.lineWidth = Math.max(2, r * 0.12); ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.stroke(); ell(ctx, x - r * 0.38, y - r * 0.4, r * 0.22, r * 0.13, -0.7, C.white); ctx.restore(); }

  // ---------- germs: round cocci (green) and rod bacilli (purple), with eyes, cilia and wobble ----------
  function germ(ctx, x, y, r, kind, t, seed, o = {}) {
    const col = kind === 'p' ? C.gP : C.gG, colD = kind === 'p' ? C.gPD : C.gGD, sx = kind === 'p' ? 1.45 : 1, sy = kind === 'p' ? 0.82 : 1;
    const bob = Math.sin(t * 5 + seed * 1.7) * r * 0.08;
    at(ctx, x, y + bob, 1, (o.rot || 0) + Math.sin(t * 2.3 + seed) * 0.12, () => {
      ctx.lineCap = 'round'; for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + seed, wg = Math.sin(t * 14 + i * 1.3 + seed) * 0.25, ex = Math.cos(a) * r * sx, ey = Math.sin(a) * r * sy;
        line(ctx, [[ex * 0.9, ey * 0.9], [ex * 1.25 + Math.cos(a + wg) * r * 0.1, ey * 1.25 + Math.sin(a + wg) * r * 0.1]], Math.max(2, r * 0.09), colD); }
      ctx.beginPath(); for (let i = 0; i <= 24; i++) { const a = (i / 24) * TAU, k = 1 + 0.07 * Math.sin(a * 5 + t * 4 + seed); ctx.lineTo(Math.cos(a) * r * sx * k, Math.sin(a) * r * sy * k); } ctx.closePath(); ctx.fillStyle = col; ctx.fill();
      ell(ctx, -r * 0.3 * sx, r * 0.35 * sy, r * 0.22, r * 0.14, 0, colD); ell(ctx, r * 0.45 * sx, -r * 0.42 * sy, r * 0.16, r * 0.1, 0, 'rgba(255,255,255,0.35)');
      const blink = (t + seed * 0.37) % 2.9 < 0.12, lk = o.look || [Math.sin(t * 1.6 + seed) * r * 0.06, 0], scared = o.scared;
      [-1, 1].forEach((k) => { const ex = k * r * 0.3, ey = -r * 0.12;
        if (blink) line(ctx, [[ex - r * 0.16, ey], [ex + r * 0.16, ey]], Math.max(2, r * 0.07), C.ink);
        else { circle(ctx, ex, ey, r * (scared ? 0.25 : 0.21), C.white); circle(ctx, ex + lk[0], ey + lk[1], r * (scared ? 0.08 : 0.11), C.ink); } });
      if (scared) ell(ctx, 0, r * 0.32, r * 0.13, r * 0.17, 0, C.ink);
      else { ctx.beginPath(); ctx.arc(0, r * 0.12, r * 0.24, 0.5, Math.PI - 0.5); ctx.lineWidth = Math.max(2, r * 0.07); ctx.strokeStyle = C.ink; ctx.stroke(); }
    });
  }
  // ---------- soap bar (3/4 view), local size 520 x ~370 ----------
  function soapBar(ctx, x, y, s, rot, t, o = {}) { at(ctx, x, y, s, rot, () => {
    const col = o.col || C.peach, colD = o.colD || C.peachD, colL = o.colL || C.peachL;
    if (!o.noShadow) ell(ctx, 30, 165, 300, 52, 0, 'rgba(36,48,74,0.16)');
    fillRR(ctx, -260, -150, 520, 300, 130, colD); fillRR(ctx, -260, -190, 520, 300, 130, col);
    rr(ctx, -175, -128, 350, 176, 80); ctx.lineWidth = 16; ctx.strokeStyle = colD; ctx.globalAlpha = 0.45; ctx.stroke(); ctx.globalAlpha = 1;
    rr(ctx, -175, -122, 350, 176, 80); ctx.lineWidth = 8; ctx.strokeStyle = colL; ctx.globalAlpha = 0.7; ctx.stroke(); ctx.globalAlpha = 1;
    line(ctx, [[-200, -150], [-120, -172]], 16, 'rgba(255,255,255,0.7)'); line(ctx, [[-215, -118], [-200, -132]], 14, 'rgba(255,255,255,0.6)');
    const dr = (t * 0.35) % 1; ell(ctx, 180, 110 + dr * 50, 12, 18 + dr * 6, 0, 'rgba(255,255,255,0.55)');
    if (o.germs) o.germs.forEach(([gx, gy, gr, kd, sd, t0]) => { const k = t0 == null ? 1 : pop(t, t0, 0.3); if (k > 0.01) germ(ctx, gx, gy, gr * k, kd, t, sd, o.germOpt); });
    if (o.shine) { const k = o.shine; [[-120, -90, 70], [140, -40, 50], [20, 60, 40]].forEach(([sx, sy, sr], i) => sparkle(ctx, sx, sy, sr, k * (0.75 + 0.25 * Math.sin(t * 6 + i * 2)))); }
  }); }
  const GR0 = (() => { const r = H.rng('germs-hook'), out = [], spots = [[-150, -110, 62, 'g'], [-30, -120, 58, 'p'], [120, -105, 60, 'g'], [-185, -10, 52, 'p'], [-60, -25, 66, 'g'], [80, -10, 56, 'p'], [195, -25, 50, 'g'], [-120, 70, 50, 'g'], [20, 70, 54, 'p'], [150, 70, 48, 'g'], [-215, 60, 40, 'p']];
    spots.forEach(([x, y, g, k], i) => out.push([x, y, g, k, i * 1.31 + r()])); return out; })();
  const GR70 = (() => { const r = H.rng('germs-70'), out = []; for (let i = 0; i < 64; i++) { const a = r() * TAU, d = Math.sqrt(r()); out.push([Math.cos(a) * d * 230, Math.sin(a) * d * 130 - 30, r.range(16, 30), r.chance(0.5) ? 'g' : 'p', 10 + i * 0.77, null]); } return out.sort((a, b) => a[1] - b[1]); })();

  // ---------- hands (palm toward viewer, fingers up; wrist at y ~190) ----------
  function hand(ctx, x, y, s, rot, t, o = {}) { at(ctx, x, y, [s * (o.flip ? -1 : 1), s], rot, () => {
    const sk = o.skin || C.skin, skD = o.skinD || C.skinD, skL = o.skinL || C.skinL;
    fillRR(ctx, -122, 175, 244, 320, 46, o.sleeve || C.navy); fillRR(ctx, -122, 175, 244, 40, 20, o.cuff || C.navyL);
    fillRR(ctx, -82, 110, 164, 100, 34, sk);
    const F = [[-80, 140], [-27, 178], [27, 168], [80, 128]];
    F.forEach(([fx, len], i) => { const L = len * (1 - (o.curl || 0) * 0.45), wg = Math.sin(t * 3 + i * 0.9) * 0.035 + (o.spread || 0) * (fx / 80) * 0.12;
      at(ctx, fx, -60, 1, (fx / 80) * 0.07 + wg, () => { fillRR(ctx, -27, -L - 10, 54, L + 70, 27, sk); line(ctx, [[-13, -L * 0.42], [13, -L * 0.42]], 5, skD); ell(ctx, 0, -L + 6, 15, 13, 0, skL); }); });
    rr(ctx, -116, -92, 232, 246, 98); ctx.fillStyle = sk; ctx.fill();
    ctx.beginPath(); ctx.arc(-10, 60, 92, -2.6, -1.2); ctx.lineWidth = 7; ctx.strokeStyle = skD; ctx.stroke(); ctx.beginPath(); ctx.arc(30, -40, 80, 1.9, 2.9); ctx.stroke();
    at(ctx, -104, 58, 1, -0.78 + (o.thumb || 0) + Math.sin(t * 2.5) * 0.04, () => { fillRR(ctx, -31, -150, 62, 180, 31, sk); ell(ctx, 0, -128, 17, 14, 0, skL); });
    if (o.dirt) { [[-50, 20, 34], [40, -30, 26], [10, 90, 22], [-30, -200, 16]].forEach(([dx, dy, dr]) => ell(ctx, dx, dy, dr * 1.3, dr, 0.4, 'rgba(110,80,50,0.35)')); }
    if (o.wet) { for (let i = 0; i < 5; i++) { const u = ((t * 0.6 + i * 0.21) % 1); ell(ctx, -90 + i * 45, -50 + u * 200, 8, 12, 0, 'rgba(255,255,255,0.75)'); } }
  }); }
  // ---------- soap molecule: head + wiggly tail ----------
  function tadpole(ctx, x, y, s, rot, t, o = {}) { at(ctx, x, y, s, rot, () => {
    const amp = o.amp ?? 16, sd = o.seed || 0, n = 13, pts = []; for (let i = 0; i <= n; i++) { const q = i / n; pts.push([-44 - i * 15, Math.sin(i * 0.75 - t * (o.speed || 9) + sd) * amp * q + (o.curlTail || 0) * q * q * 160]); }
    line(ctx, pts, 22, o.tail || C.coral); line(ctx, pts.slice(0, 5), 10, 'rgba(255,255,255,0.25)');
    circle(ctx, 0, 0, 48, o.head || C.navy); circle(ctx, -12, -16, 15, 'rgba(255,255,255,0.28)');
    const blink = (t + sd) % 3.1 < 0.12; [-1, 1].forEach((k) => { if (blink) line(ctx, [[14 * k - 7, -4], [14 * k + 7, -4]], 4, C.white); else { circle(ctx, 14 * k, -5, 8, C.white); circle(ctx, 14 * k + 2, -4, 4, C.ink); } });
    ctx.beginPath(); ctx.arc(0, 8, 13, 0.4, Math.PI - 0.4); ctx.lineWidth = 4; ctx.strokeStyle = C.white; ctx.stroke();
  }); }
  function greaseDrop(ctx, x, y, r, t, o = {}) { const wb = 1 + Math.sin(t * 3 + (o.seed || 0)) * 0.04; ctx.save(); ctx.translate(x, y); ctx.scale(wb, 2 - wb);
    ctx.beginPath(); if (o.round) ctx.arc(0, 0, r, 0, TAU); else { ctx.moveTo(-r, 0); ctx.bezierCurveTo(-r, -r * 1.25, r, -r * 1.25, r, 0); ctx.closePath(); } ctx.fillStyle = C.grease; ctx.fill();
    ell(ctx, -r * 0.35, o.round ? -r * 0.4 : -r * 0.55, r * 0.25, r * 0.14, -0.5, C.greaseL); ctx.restore(); }
  function micelle(ctx, x, y, R, t, o = {}) { const n = o.n || 12, k = o.k ?? 1, rot = t * 0.4 + (o.seed || 0);
    for (let i = 0; i < n; i++) { const a = rot + (i / n) * TAU, rr_ = H.lerp(R * 2.4, R, k); tadpole(ctx, x + Math.cos(a) * rr_, y + Math.sin(a) * rr_, R / 120 * 0.75, a, t, { seed: i * 1.7, amp: 6 }); }
    if (o.core !== false) { greaseDrop(ctx, x, y, R * 0.62, t, { round: true, seed: o.seed }); if (o.germ) germ(ctx, x, y, R * 0.34, o.germ, t, (o.seed || 0) + 3, { scared: true }); }
  }
  // ---------- scientist (1988 lab) ----------
  function scientist(ctx, x, y, s, t, o = {}) { at(ctx, x, y, s, 0, () => {
    const b = Math.sin(t * 2.2) * 5, blink = (t + 0.7) % 2.7 < 0.13;
    poly(ctx, [[-330, 900], [-300, 330 - b], [-90, 260 - b], [90, 260 - b], [300, 330 - b], [330, 900]], C.coat);
    poly(ctx, [[-90, 260 - b], [0, 470], [90, 260 - b]], C.lav); poly(ctx, [[-90, 260 - b], [-20, 520], [-150, 300 - b]], C.coatD); poly(ctx, [[90, 260 - b], [20, 520], [150, 300 - b]], C.coatD);
    fillRR(ctx, 150, 420, 70, 90, 12, C.coatD); line(ctx, [[170, 410], [170, 470]], 10, C.coral); line(ctx, [[195, 410], [195, 460]], 10, C.navy);
    fillRR(ctx, -60, 170, 120, 120, 40, C.skin2D);
    // head
    ell(ctx, 0, 0, 170, 195, 0, C.skin2); ell(ctx, -150, 10, 38, 56, 0, C.skin2D); ell(ctx, 150, 10, 38, 56, 0, C.skin2D);
    [[-140, -120, 70], [-70, -175, 76], [10, -190, 78], [90, -170, 72], [150, -110, 62], [-165, -50, 46], [170, -40, 44]].forEach(([hx, hy, hr], i) => circle(ctx, hx, hy + Math.sin(t * 2 + i) * 2, hr, '#d6d7de'));
    [[-150, -90, 40], [150, -80, 40]].forEach(([hx, hy, hr]) => circle(ctx, hx, hy, hr, '#bfc1cb'));
    [-1, 1].forEach((k) => { const ex = k * 68, ey = -10; ctx.beginPath(); ctx.arc(ex, ey, 56, 0, TAU); ctx.fillStyle = 'rgba(223,243,251,0.85)'; ctx.fill(); ctx.lineWidth = 13; ctx.strokeStyle = C.navy; ctx.stroke();
      if (blink) line(ctx, [[ex - 24, ey], [ex + 24, ey]], 9, C.ink); else { circle(ctx, ex + 6, ey + 2, 16, C.ink); circle(ctx, ex + 11, ey - 4, 5, C.white); }
      line(ctx, [[ex - 40, -96 + Math.sin(t * 2.1) * 3], [ex + 34, -100 + Math.sin(t * 2.1) * 3]], 13, '#bfc1cb'); });
    line(ctx, [[-14, -10], [14, -10]], 10, C.navy);
    ell(ctx, 0, 62, 26, 30, 0, C.skin2L); ell(ctx, -36, 112, 50, 20, 0.15, '#d6d7de'); ell(ctx, 36, 112, 50, 20, -0.15, '#d6d7de');
    ctx.beginPath(); ctx.arc(0, 128, 34, 0.35, Math.PI - 0.35); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.stroke();
  }); }
  function pipette(ctx, x, y, s, rot, t) { at(ctx, x, y, s, rot, () => {
    fillRR(ctx, -14, -260, 28, 300, 14, 'rgba(223,243,251,0.9)'); fillRR(ctx, -8, -120, 16, 160, 8, C.gG); poly(ctx, [[-14, 30], [14, 30], [3, 100], [-3, 100]], 'rgba(223,243,251,0.9)');
    ell(ctx, 0, -300, 42, 60, 0, C.coral); ell(ctx, -12, -318, 10, 18, 0, 'rgba(255,255,255,0.35)'); }); }
  function pumpBottle(ctx, x, y, s, t, o = {}) { at(ctx, x, y, s, 0, () => {
    const press = o.press || 0;
    ell(ctx, 20, 330, 220, 40, 0, 'rgba(36,48,74,0.16)');
    fillRR(ctx, -190, -140, 380, 470, 90, C.lav); fillRR(ctx, -190, -140, 90, 470, [90, 0, 0, 90], C.lavD);
    fillRR(ctx, -120, -20, 240, 200, 36, C.cream); text(ctx, 'SOAP', 0, 80, 64, C.lavD);
    fillRR(ctx, -60, -220, 120, 90, 18, C.navy); fillRR(ctx, -26, -330 + press * 50, 52, 120, 12, C.navyL);
    at(ctx, 0, -340 + press * 50, 1, 0, () => { fillRR(ctx, -80, -46, 210, 70, 26, C.navy); fillRR(ctx, 110, -24, 120, 34, 14, C.navy); });
    if (o.germs) o.germs.forEach(([gx, gy, gr, kd, sd]) => germ(ctx, gx, gy - 340 + press * 50, gr, kd, t, sd));
  }); }

  // ---------- scenes ----------
  const S = {};
  S.hook = (ctx, t) => {
    tiles(ctx, C.tile, C.grout); counter(ctx, 1350);
    cam(ctx, t, 0, CUT.bar70, { z0: 1.0, z1: 1.1, cy: 1050, punch: [w(0, 'germs')] });
    ell(ctx, 540, 1365, 460, 72, 0, 'rgba(36,48,74,0.15)'); fillRR(ctx, 90, 1250, 900, 110, 55, C.lavD); fillRR(ctx, 90, 1230, 900, 90, 45, C.lav); fillRR(ctx, 140, 1245, 800, 40, 20, C.lavT);
    soapBar(ctx, 540, 1060, 1.72, -0.04, t, { germs: GR0, noShadow: true });
    const k = 1 - EO(t, 1.75, 2.1); if (k > 0.01) { ctx.save(); ctx.setTransform(BASE); pill(ctx, '70× THE GERMS?', 540, 330, k * (1 + 0.04 * Math.sin(t * 5)), { size: 96, bg: C.butter }); ctx.restore(); }
  };
  S.bar70 = (ctx, t) => {
    tiles(ctx, C.tileD, C.grout, 240, 60); cam(ctx, t, CUT.bar70, CUT.hands, { z0: 1.12, z1: 1.28, cy: 980, punch: [w(1, 'seventy')] });
    const t0 = w(1, 'seventy') - 0.15, extra = GR70.map((g, i) => { const q = g.slice(); q[5] = t0 + (i / GR70.length) * 0.75; return q; });
    soapBar(ctx, 540, 1000, 1.6, -0.04, t, { germs: GR0.concat(extra) });
    ctx.save(); ctx.setTransform(BASE);
    const n = Math.round(1 + 69 * EI(t, t0 + 0.05, t0 + 0.85)); chip(ctx, '×' + n, 540, 360, 0.6 + 0.4 * pop(t, CUT.bar70 + 0.02), { r: 130, fs: 0.95, bg: C.butter, rot: Math.sin(t * 4) * 0.04 }); ctx.restore();
  };
  S.hands = (ctx, t) => {
    grad(ctx, C.skyL, C.sky); ctx.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 7; i++) { const y = ((i * 300 - t * 120) % 2100 + 2100) % 2100 - 100; circle(ctx, 110 + (i * 397) % 880, y, 30 + (i % 3) * 18, 'rgba(255,255,255,0.35)'); }
    cam(ctx, t, CUT.hands, CUT.lab, { z0: 1.05, z1: 1.14, cy: 980, punch: [w(1, 'clean')] });
    const sp = EO(t, CUT.hands, CUT.hands + 0.35);
    hand(ctx, 330 - sp * 20, 1020, 1.35, -0.16 + Math.sin(t * 3) * 0.03, t, { wet: true, sleeve: C.coral, cuff: C.coralD, spread: 0.5 });
    hand(ctx, 750 + sp * 20, 1020, 1.35, 0.16 - Math.sin(t * 3) * 0.03, t, { flip: true, wet: true, sleeve: C.coral, cuff: C.coralD, spread: 0.5 });
    const kc = pop(t, w(1, 'clean') - 0.1, 0.35); [[200, 560, 60], [880, 600, 70], [540, 470, 54], [380, 760, 40], [720, 800, 44], [150, 900, 38], [930, 950, 40]].forEach(([x, y, r], i) => sparkle(ctx, x, y, r, kc * (0.7 + 0.3 * Math.sin(t * 7 + i)), i % 2 ? C.white : C.butter));
    ctx.save(); ctx.setTransform(BASE); chip(ctx, '?', 540, 330, pop(t, w(1, 'why') - 0.12, 0.3), { r: 110, fs: 1.5, bg: C.butter, rot: Math.sin(t * 5) * 0.1 }); ctx.restore();
  };
  const BARS3 = [[520, 1140], [700, 1140], [880, 1140]];
  S.lab = (ctx, t) => {
    grad(ctx, C.lavL, C.lavT); ctx.fillStyle = 'rgba(255,255,255,0.4)'; for (let i = 0; i < 4; i++) fillRR(ctx, 80 + i * 250, 520, 180, 26, 13, 'rgba(255,255,255,0.4)');
    // shelf with flasks
    fillRR(ctx, 520, 470, 520, 22, 11, C.lavD); [[600, 'g'], [740, 'b'], [880, 'p']].forEach(([fx, k], i) => { const c = k === 'g' ? C.gG : k === 'p' ? C.gP : C.water; poly(ctx, [[fx - 22, 330], [fx + 22, 330], [fx + 22, 380], [fx + 60, 470], [fx - 60, 470], [fx - 22, 380]], 'rgba(255,255,255,0.75)'); poly(ctx, [[fx - 40, 430], [fx + 40, 430], [fx + 60, 470], [fx - 60, 470]], c); circle(ctx, fx + Math.sin(t * 2 + i) * 10, 410 - ((t * 0.8 + i * 0.3) % 1) * 60, 7, 'rgba(255,255,255,0.8)'); });
    cam(ctx, t, CUT.lab, CUT.grid, { z0: 1.03, z1: 1.12, cy: 1000, dx: -20, punch: [w(2, 'loaded')] });
    fillRR(ctx, -200, 1210, W + 400, 800, 0, C.navy); fillRR(ctx, -200, 1210, W + 400, 34, 0, C.navyL);
    scientist(ctx, 260, 700, 1.0, t);
    // tray of bars
    fillRR(ctx, 410, 1150, 580, 60, 18, C.marbleD); fillRR(ctx, 410, 1140, 580, 40, 18, C.marble);
    const td = w(2, 'loaded') - 0.1;
    BARS3.forEach(([bx, by], i) => { const gs = []; for (let j = 0; j < 7; j++) gs.push([-170 + ((j * 97 + i * 41) % 340), -120 + ((j * 53 + i * 29) % 160), 46, j % 2 ? 'p' : 'g', i * 5 + j, td + 0.15 + i * 0.32 + j * 0.09]);
      soapBar(ctx, bx, by - 40, 0.36, 0, t, { germs: gs, col: [C.peach, C.butter, C.lav][i], colD: [C.peachD, C.butterD, C.lavD][i], colL: [C.peachL, C.butterL, C.lavL][i] }); });
    // arm + pipette moving over the bars
    const u = EI(t, td - 0.2, td + 1.1), px = H.lerp(450, 900, u), py = 830 + Math.abs(Math.sin(u * Math.PI * 3)) * -40;
    line(ctx, [[430, 1000], [px - 60, py + 120]], 70, C.coat); circle(ctx, px - 40, py + 100, 44, C.skin2);
    pipette(ctx, px, py, 1.0, 0.0, t);
    for (let i = 0; i < 6; i++) { const dt = t - (td + i * 0.2); if (dt > 0 && dt < 0.3) ell(ctx, H.lerp(450, 900, EI(td + i * 0.2, td - 0.2, td + 1.1)), py + 110 + dt * 600, 10, 14, 0, C.gG); }
    ctx.save(); ctx.setTransform(BASE); pill(ctx, '1988', 540, 300, 0.65 + 0.35 * pop(t, w(2, 'nineteen') - 0.1), { size: 100, bg: C.butter }); ctx.restore();
  };
  S.grid = (ctx, t) => {
    grad(ctx, C.butterL, C.butter); cam(ctx, t, CUT.grid, CUT.zero, { z0: 1.0, z1: 1.06, cy: 900, punch: [w(3, 'washed')] });
    const t0 = w(3, 'sixteen') - 0.1;
    for (let i = 0; i < 16; i++) { const cx = 175 + (i % 4) * 243, cy = 560 + Math.floor(i / 4) * 243, k = 0.55 + 0.45 * pop(t, t0 + i * 0.05, 0.3), on = t >= t0 + i * 0.05;
      at(ctx, cx, cy, k, Math.sin(t * 2 + i) * 0.02, () => { longShadow(ctx, (c) => fillRR(ctx, -108, -108, 216, 216, 36, c || [C.tile, C.lavL, C.peachL, C.skyL][(i + Math.floor(i / 4)) % 4]), 12);
        ctx.save(); ctx.globalAlpha = on ? 1 : 0.5; const rub = Math.sin(t * 9 + i * 0.8) * 10;
        soapBar(ctx, 0, 20, 0.2, 0, t, { noShadow: true });
        const skins = [[C.skin, C.skinD, C.skinL], [C.skin2, C.skin2D, C.skin2L], ['#f1c6a8', '#d9a283', '#fbdcc6']][i % 3];
        hand(ctx, -40 + rub, 40, 0.3, 0.5, t, { skin: skins[0], skinD: skins[1], skinL: skins[2], sleeve: [C.navy, C.coral, C.green, C.lavD][i % 4] });
        hand(ctx, 40 - rub, 40, 0.3, -0.5, t, { flip: true, skin: skins[0], skinD: skins[1], skinL: skins[2], sleeve: [C.navy, C.coral, C.green, C.lavD][i % 4] });
        for (let j = 0; j < 4; j++) bubble(ctx, -60 + j * 40, -40 - ((t * 0.9 + j * 0.27 + i * 0.13) % 1) * 50, 9 + j % 2 * 4, 0.9); ctx.restore(); }); }
    ctx.save(); ctx.setTransform(BASE); const n = Math.min(16, Math.max(1, Math.floor((t - t0) / 0.05) + 1)); chip(ctx, String(n), 540, 300, 0.7 + 0.3 * pop(t, t0), { r: 110, fs: 1.2, bg: C.navy, col: C.white }); ctx.restore();
  };
  S.zero = (ctx, t) => {
    tiles(ctx, C.tile, C.grout, 200, 40); cam(ctx, t, CUT.zero, CUT.tad, { z0: 1.04, z1: 1.12, cy: 950, punch: [w(4, 'up')] });
    hand(ctx, 540, 980, 2.0, Math.sin(t * 1.5) * 0.03, t, { sleeve: C.lavD, cuff: C.lav, spread: 0.3 });
    const u = EI(t, CUT.zero, w(4, 'germs')), lx = H.lerp(230, 560, u) + Math.sin(t * 2) * 20, ly = H.lerp(1150, 900, u);
    // lens view: magnified clean skin
    ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, 190, 0, TAU); ctx.clip(); ctx.fillStyle = C.skin; ctx.fillRect(lx - 200, ly - 200, 400, 400);
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(lx - 220 + i * 55, ly + 40 + (i % 2) * 20, 140, -2.4, -0.8); ctx.lineWidth = 6; ctx.strokeStyle = C.skinD; ctx.stroke(); }
    for (let i = 0; i < 12; i++) circle(ctx, lx - 160 + (i * 71) % 320, ly - 150 + (i * 113) % 300, 5, C.skinD); ctx.restore();
    ctx.beginPath(); ctx.arc(lx, ly, 190, 0, TAU); ctx.lineWidth = 34; ctx.strokeStyle = C.navy; ctx.stroke(); line(ctx, [[lx + 140, ly + 140], [lx + 300, ly + 300]], 54, C.navy); line(ctx, [[lx - 100, ly - 120], [lx - 40, ly - 150]], 14, 'rgba(255,255,255,0.7)');
    const ks = pop(t, w(4, 'not') - 0.05, 0.3), k0 = pop(t, w(4, 'germs') - 0.1, 0.3);
    ctx.save(); ctx.setTransform(BASE);
    chip(ctx, '0', 290, 340, 0.6 + 0.4 * ks, { r: 120, fs: 1.6, bg: C.green, col: C.white, rot: -0.08 }); pill(ctx, 'TEST GERMS', 700, 340, k0, { size: 70, bg: C.cream }); ctx.restore();
  };
  const SWIM = (() => { const r = H.rng('swim'), o = []; for (let i = 0; i < 14; i++) o.push([r.range(60, 1020), r.range(250, 1450), r.range(0.45, 0.8), r.range(-0.6, 0.6), r() * 9]); return o; })();
  S.tad = (ctx, t) => {
    grad(ctx, C.skyL, C.sky); cam(ctx, t, CUT.tad, CUT.love, { z0: 1.02, z1: 1.14, cy: 900, punch: [w(5, 'tadpoles')] });
    for (let i = 0; i < 10; i++) bubble(ctx, (i * 213) % 1080, ((i * 331 - t * 90) % 1900 + 1900) % 1900, 40 + (i % 4) * 26, 0.6);
    SWIM.forEach(([x, y, s, r, sd], i) => { if (Math.hypot(x - 540, y - 900) < 330) return; tadpole(ctx, x + Math.sin(t * 1.2 + sd) * 30, y + Math.cos(t + sd) * 20, s, r + Math.sin(t + sd) * 0.15, t, { seed: sd, head: i % 2 ? C.navy : C.navyL }); });
    const k = 0.75 + 0.25 * pop(t, w(5, 'molecules') - 0.15, 0.35);
    tadpole(ctx, 640 + Math.sin(t * 1.4) * 20, 880, 2.3 * k, -0.15 + Math.sin(t * 1.1) * 0.06, t, { amp: 22, speed: 10 });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'SOAP MOLECULE', 540, 320, pop(t, w(5, 'soap') - 0.05), { size: 74, bg: C.cream }); ctx.restore();
  };
  S.love = (ctx, t) => {
    grad(ctx, C.cream, C.butterL, 0, 1050); cam(ctx, t, CUT.love, CUT.skin, { z0: 1.03, z1: 1.1, cy: 950, punch: [w(6, 'love'), w(6, 'grab')] });
    // water
    ctx.beginPath(); ctx.moveTo(-500, 1050); for (let x = -500; x <= W + 500; x += 20) ctx.lineTo(x, 1040 + Math.sin(x * 0.012 + t * 3) * 16); ctx.lineTo(W + 500, HH + 500); ctx.lineTo(-500, HH + 500); ctx.closePath();
    const g = ctx.createLinearGradient(0, 1040, 0, 1900); g.addColorStop(0, C.water); g.addColorStop(1, C.waterD); ctx.fillStyle = g; ctx.fill();
    for (let i = 0; i < 6; i++) bubble(ctx, 120 + i * 170, 1800 - ((t * 120 + i * 150) % 700), 14 + (i % 3) * 8, 0.7);
    const flinch = EO(t, w(6, 'tails'), w(6, 'tails') + 0.2) * (1 - EO(t, w(6, 'hate') + 0.3, w(6, 'grab'))), grab = EI(t, w(6, 'grab') - 0.25, w(6, 'grease') + 0.1);
    // grease drop comes down to the tail tip
    const gx = H.lerp(920, 690, grab), gy = H.lerp(330, 540, grab); greaseDrop(ctx, gx, gy, 60, t, { round: true });
    tadpole(ctx, 540, 1110, 2.3, -Math.PI / 2 + Math.PI + 0.05 * Math.sin(t * 2), t, { amp: 16 + flinch * 30, speed: 9 + flinch * 12, curlTail: grab * -0.4 + flinch * 0.3 });
    const kh = pop(t, w(6, 'love') - 0.1, 0.3); for (let i = 0; i < 4; i++) { const u = ((t - w(6, 'love') + i * 0.25) % 1.2) / 1.2; if (kh > 0 && t > w(6, 'love') - 0.1) heart(ctx, 400 + i * 90 + Math.sin(t * 3 + i) * 20, 1260 - u * 170, 34 * kh, C.coral, 1 - u * 0.6); }
    for (let i = 0; i < 3; i++) { const u = ((t * 1.6 + i * 0.33) % 1); ell(ctx, 470 + i * 70, 960 - u * 90, 9, 13, 0, 'rgba(79,168,216,' + (0.8 * (1 - u)) + ')'); }
    pill(ctx, 'LOVES WATER', 540, 1290, pop(t, w(6, 'love') - 0.1), { size: 60, bg: C.cream });
    pill(ctx, 'HATES WATER', 300, 820, pop(t, w(6, 'hate') - 0.1), { size: 56, bg: C.coral, col: C.white, rot: -0.05 });
    pill(ctx, 'GRABS GREASE', 760, 230, pop(t, w(6, 'grease') - 0.1), { size: 56, bg: C.butter });
  };
  function heart(ctx, x, y, s, col, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s / 30, s / 30); ctx.beginPath(); ctx.moveTo(0, 12); ctx.bezierCurveTo(-34, -10, -18, -38, 0, -18); ctx.bezierCurveTo(18, -38, 34, -10, 0, 12); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
  // skin cross-section shared by 'skin' and 'rip'
  const SK = (x) => 1080 + Math.sin(x * 0.006) * 30 + Math.sin(x * 0.017 + 1) * 12;
  function skinBg(ctx, t, top = C.lavL) {
    grad(ctx, top, C.cream, 0, 1100);
    ctx.beginPath(); ctx.moveTo(-500, SK(-500)); for (let x = -500; x <= W + 500; x += 20) ctx.lineTo(x, SK(x)); ctx.lineTo(W + 500, HH + 500); ctx.lineTo(-500, HH + 500); ctx.closePath(); ctx.fillStyle = C.skinL; ctx.fill();
    [[60, C.skin], [220, C.skinD], [420, '#a86a4a']].forEach(([d, c]) => { ctx.beginPath(); ctx.moveTo(-500, SK(-500) + d); for (let x = -500; x <= W + 500; x += 20) ctx.lineTo(x, SK(x) + d + Math.sin(x * 0.02 + d) * 10); ctx.lineTo(W + 500, HH + 500); ctx.lineTo(-500, HH + 500); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); });
    for (let i = 0; i < 14; i++) { const x = (i * 157) % 1400 - 160, y = SK(x) + 100 + (i % 3) * 70; ell(ctx, x, y, 34, 16, 0.2, 'rgba(255,255,255,0.18)'); }
  }
  const DROPS = [[150, 'g'], [400, 'p'], [660, 'g'], [910, 'p']];
  S.skin = (ctx, t) => {
    skinBg(ctx, t); cam(ctx, t, CUT.skin, CUT.rip, { z0: 1.04, z1: 1.12, cy: 1000, dx: -30, punch: [w(7, 'ride')] });
    DROPS.forEach(([x, k], i) => { const y = SK(x), hop = pop(t, w(7, 'ride') - 0.1 + i * 0.1, 0.35); greaseDrop(ctx, x, y, 90, t, { seed: i });
      const gy = H.lerp(y - 360, y - 128, hop) - Math.abs(Math.sin(t * 4 + i)) * 14; germ(ctx, x + Math.sin(t * 2 + i) * 14, gy, 58, k, t, i * 2.3, { rot: Math.sin(t * 3 + i) * 0.2 }); });
    pill(ctx, 'SKIN OIL', 540, 1350, pop(t, w(7, 'skins') - 0.1), { size: 70, bg: C.butter });
  };
  S.rip = (ctx, t) => {
    skinBg(ctx, t, C.skyL); cam(ctx, t, CUT.rip, CUT.flush, { z0: 1.12, z1: 1.2, cy: 1000, punch: [w(8, 'rip'), w(8, 'trap')] });
    const tin = EO(t, CUT.rip, w(8, 'tails') + 0.25), lift = EI(t, w(8, 'rip') - 0.05, w(8, 'off') + 0.2), ring = EI(t, w(8, 'trap') - 0.2, w(8, 'bubbles') + 0.1);
    DROPS.forEach(([x, k], i) => { const y0 = SK(x), cx = x, cy = H.lerp(y0 - 60, y0 - 420 + (i % 2) * 110, lift), R = 95;
      if (ring < 0.02) { greaseDrop(ctx, cx, cy + (1 - lift) * 60, 90, t, { seed: i, round: lift > 0.4 }); germ(ctx, cx, cy - 70 * (1 - lift), 52, k, t, i * 2.3, { scared: t > w(8, 'tails') }); }
      const n = 10; for (let j = 0; j < n; j++) { const a = (j / n) * TAU + t * 0.4 * ring + i, fromY = -300 - j * 40, dir = 0;
        const hx = H.lerp(cx - 150 + j * 32, cx + Math.cos(a) * R * 1.2, ring), hy = H.lerp(H.lerp(fromY, cy - 210, tin), cy + Math.sin(a) * R * 1.2, ring);
        tadpole(ctx, hx, hy, 0.5, H.lerp(-Math.PI / 2, a, ring), t, { seed: j * 1.3 + i, amp: 8 }); }
      if (ring >= 0.02) { greaseDrop(ctx, cx, cy, 66, t, { round: true, seed: i }); germ(ctx, cx, cy, 38, k, t, i * 2.3, { scared: true }); } });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'TRAPPED!', 540, 330, pop(t, w(8, 'bubbles') - 0.1), { size: 80, bg: C.coral, col: C.white }); ctx.restore();
  };
  S.flush = (ctx, t) => {
    grad(ctx, C.white, C.marbleD); cam(ctx, t, CUT.flush, CUT.lather, { z0: 1.02, z1: 1.1, cy: 900, punch: [w(9, 'flushes')] });
    // basin + faucet
    ell(ctx, 540, 1050, 520, 560, 0, C.marbleD); ell(ctx, 540, 1040, 470, 510, 0, C.white);
    const sw = (t - CUT.flush); ctx.save(); ctx.beginPath(); ctx.ellipse(540, 1040, 470, 510, 0, 0, TAU); ctx.clip();
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(540, 1250, 120 + i * 70, sw * (2 - i * 0.2) + i, sw * (2 - i * 0.2) + i + 2.2); ctx.lineWidth = 22; ctx.strokeStyle = 'rgba(79,168,216,' + (0.35 - i * 0.04) + ')'; ctx.stroke(); } ctx.restore();
    ell(ctx, 540, 1250, 90, 62, 0, C.navy); for (let i = -2; i <= 2; i++) line(ctx, [[540 + i * 28, 1205], [540 + i * 28, 1295]], 9, C.navyL);
    fillRR(ctx, 470, 150, 140, 260, 40, C.navyL); fillRR(ctx, 500, 380, 80, 90, 20, C.navy);
    const sh = (t * 3) % 1; ctx.fillStyle = 'rgba(79,168,216,0.85)'; ctx.fillRect(512, 470, 56, 780); ctx.fillStyle = 'rgba(255,255,255,0.5)'; for (let y = 470 + sh * 60; y < 1240; y += 60) ctx.fillRect(522, y, 12, 30);
    const g = EI(t, w(9, 'grabs') - 0.1, w(9, 'away') + 0.3);
    for (let i = 0; i < 5; i++) { const u = H.clamp(g * 1.3 - i * 0.12), a = u * 9 + i * 1.2, rad = (1 - u) * 360, x = H.lerp([250, 820, 330, 760, 540][i], 540 + Math.cos(a) * rad * 0.8, H.ease.inOut(H.clamp(u * 1.4))), y = H.lerp([700, 760, 1000, 1020, 850][i], 1250 + Math.sin(a) * rad * 0.5, H.ease.inOut(H.clamp(u * 1.4)));
      const s = 0.55 * (1 - 0.8 * H.smooth(0.7, 1, u)); if (s > 0.05) at(ctx, x, y, s, 0, () => micelle(ctx, 0, 0, 100, t, { germ: i % 2 ? 'p' : 'g', seed: i, n: 10 })); }
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'BYE!', 830, 360, pop(t, w(9, 'away') - 0.1), { size: 80, bg: C.butter, rot: 0.08 }); ctx.restore();
  };
  const LGERMS = GR0.map((g) => g.concat([null]));
  S.lather = (ctx, t) => {
    tiles(ctx, C.lavT, C.lavL, 200, 80); cam(ctx, t, CUT.lather, CUT.end, { z0: 1.05, z1: 1.14, cy: 960, punch: [w(10, 'gone')] });
    const foam = EI(t, CUT.lather + 0.1, w(10, 'lather') + 0.1), slide = EI(t, w(10, 'gone') - 0.35, w(10, 'too') + 0.35), clean = pop(t, w(10, 'too') - 0.05, 0.35);
    fillRR(ctx, 500, -100, 80, 600 + slide * 0, 0, 'rgba(79,168,216,0.5)');
    hand(ctx, 290, 1180, 1.05, 0.95, t, { sleeve: C.green, cuff: C.greenD, curl: 0.5 });
    hand(ctx, 790, 1180, 1.05, -0.95, t, { flip: true, sleeve: C.green, cuff: C.greenD, curl: 0.5 });
    soapBar(ctx, 540, 930, 1.25, Math.sin(t * 4) * 0.05, t, { germs: slide < 0.4 ? LGERMS : null, germOpt: { scared: t > w(10, 'stuck') }, shine: clean });
    // foam cap that slides down and away with the germs inside
    const fy = 840 + slide * 900, fa = 1 - H.smooth(0.75, 1, slide); if (foam > 0.01 && fa > 0.01) { ctx.save(); ctx.globalAlpha = fa; const r = H.rng('foam');
      for (let i = 0; i < 26; i++) { const bx = 540 + r.range(-310, 310), by = fy + r.range(-130, 110), br = r.range(40, 80) * foam; circle(ctx, bx, by, br, i % 3 ? C.white : '#eef4fa'); }
      if (slide >= 0.4) GR0.slice(0, 6).forEach(([gx, gy, gr, kd, sd]) => germ(ctx, 540 + gx * 1.1, fy + gy * 0.6, gr * 0.9, kd, t, sd, { scared: true }));
      for (let i = 0; i < 10; i++) bubble(ctx, 540 + r.range(-330, 330), fy - 120 - ((t * 0.8 + i * 0.1) % 1) * 200, r.range(12, 26), 0.9); ctx.restore(); }
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'FIRST LATHER', 540, 320, pop(t, w(10, 'first') - 0.1), { size: 74, bg: C.cream }); ctx.restore();
  };
  const PGERMS = [[20, -60, 40, 'g', 1], [120, -60, 34, 'p', 2], [-50, -70, 30, 'p', 3], [190, -40, 28, 'g', 4]];
  S.end = (ctx, t) => {
    tiles(ctx, C.tile, C.grout, 180, 20); counter(ctx, 1270);
    cam(ctx, t, CUT.end, DURATION, { z0: 1.03, z1: 1.1, cy: 1000, punch: [w(11, 'bar'), w(11, 'pump')] });
    const kb = 1 + 0.08 * Math.sin(Math.PI * ph(t, w(11, 'bar') - 0.05, w(11, 'bar') + 0.3)), kp = 1 + 0.08 * Math.sin(Math.PI * ph(t, w(11, 'pump') - 0.05, w(11, 'pump') + 0.3));
    fillRR(ctx, 80, 1180, 420, 80, 40, C.lavD); fillRR(ctx, 80, 1165, 420, 60, 30, C.lav);
    soapBar(ctx, 290, 1060, 0.72 * kb, -0.05, t, { shine: 0.8 });
    const press = EO(t, w(11, 'touch') - 0.1, w(11, 'touch') + 0.15) * (1 - EO(t, w(11, 'hands') + 0.2, w(11, 'hands') + 0.5));
    pumpBottle(ctx, 750, 920, 0.95 * kp, t, { germs: PGERMS, press });
    const hy = H.lerp(-200, 210, EO(t, w(11, 'pump') - 0.1, w(11, 'touch'))) + press * 40;
    hand(ctx, 800, hy, 0.95, Math.PI, t, { dirt: true, sleeve: C.coral, cuff: C.coralD, curl: 0.2 });
    if (t > w(11, 'dirty') - 0.1) [[-1, 'g'], [1, 'p'], [0.4, 'g']].forEach(([d, k], i) => { const u = EO(t, w(11, 'dirty') - 0.1 + i * 0.08, w(11, 'dirty') + 0.6 + i * 0.08); germ(ctx, 800 + d * 60 + d * u * 80, hy + 120 + u * 260, 30, k, t, i + 7); });
    pill(ctx, 'BAR', 290, 1300, 0.75 + 0.25 * pop(t, w(11, 'bar') - 0.1), { size: 70, bg: C.cream });
    pill(ctx, 'PUMP', 760, 1300, 0.75 + 0.25 * pop(t, w(11, 'pump') - 0.1), { size: 70, bg: C.cream });
    ctx.save(); ctx.setTransform(BASE); chip(ctx, '?', 540, 760, 0.7 + 0.3 * pop(t, w(11, 'grosser') - 0.1), { r: 100, fs: 1.5, bg: C.butter, rot: Math.sin(t * 4) * 0.12 });
    pill(ctx, 'WHICH IS GROSSER?', 540, 330, 0.8 + 0.2 * pop(t, CUT.end + 0.05), { size: 76, bg: C.coral, col: C.white }); ctx.restore();
  };

  // ---------- captions ----------
  const CAPS = (() => { const out = []; P.forEach((p) => { const tx = p.t.split(/\s+/); let g = []; const flush = (j) => { if (g.length) out.push({ s: g[0][1], e: j + 1 < p.w.length ? p.w[j + 1][1] : p.e + 0.25, grp: g.filter((q) => q[0]) }); g = []; };
      tx.forEach((s, j) => { let lab = s.replace(/[.,:!?]/g, ''); if (/^nineteen$/i.test(lab)) lab = '1988'; else if (/^eighty-eight$/i.test(lab)) lab = ''; g.push([lab, p.w[j][1]]); if (g.length === 3 || /[.,:?!]$/.test(s)) flush(j); }); flush(tx.length - 1); }); return out; })();
  const CUTS = Object.values(CUT);
  function captions(ctx, t) {
    if (t < 2.0) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c || !c.grp.length) return; const last = c.grp[c.grp.length - 1][1];
    if (CUTS.some((x) => x > last + 0.05 && t >= x)) return; if (CUTS.some((x) => x > last && x < c.e + 0.16 && t >= x - 0.02)) return;
    const size = 92; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 110) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, 1555); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.butter : C.white; ctx.globalAlpha = on ? 1 : 0.6; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }
  // ---------- transitions: bubble wipes, whips and hard cuts ----------
  const ORDER = [['hook', 0], ['bar70', CUT.bar70, 'cut'], ['hands', CUT.hands, 'whip'], ['lab', CUT.lab, 'bubble'], ['grid', CUT.grid, 'cut'], ['zero', CUT.zero, 'whip'], ['tad', CUT.tad, 'bubble', 540, 950],
    ['love', CUT.love, 'cut'], ['skin', CUT.skin, 'whip'], ['rip', CUT.rip, 'cut'], ['flush', CUT.flush, 'bubble', 540, 700], ['lather', CUT.lather, 'whip'], ['end', CUT.end, 'bubble', 540, 950]];
  const HALF = { bubble: 0.18, whip: 0.13, cut: 0 }; let GRN = null, BASE = null;
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + HALF[ORDER[i + 1][2]]) i++;
    const cur = ORDER[i], nx = ORDER[i + 1], draw = (n) => { ctx.save(); BASE = ctx.getTransform(); S[n](ctx, t); ctx.restore(); };
    if (nx && nx[2] !== 'cut' && t >= nx[1] - HALF[nx[2]]) { const h = HALF[nx[2]], u = EI(t, nx[1] - h, nx[1] + h);
      if (nx[2] === 'whip') { [[cur[0], -u * W], [nx[0], (1 - u) * W]].forEach(([n, x]) => { ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W, HH); ctx.clip(); ctx.translate(x, 0); draw(n); ctx.restore(); }); }
      else { const x = nx[3] || 540, y = nx[4] || 900, r = u * 1450; draw(cur[0]); if (r > 1) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); draw(nx[0]); ctx.restore();
        ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.lineWidth = 40; ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.stroke(); for (let j = 0; j < 14; j++) { const a = (j / 14) * TAU + u * 2; bubble(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, 26 + (j % 3) * 14, 1); } } }
    } else draw(cur[0]);
    captions(ctx, t); H.vignette(ctx, Wd, Hd, 0.16, '36,48,74');
    if (!GRN || GRN.width !== Wd) { GRN = H.layer(Wd, Hd); const gc = GRN.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 7, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.abs(n) * (n > 0 ? 3 : 1.2); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GRN, 0, 0);
  }
  function scoreSound(k) {
    const pp = (t, f = 620, g = 0.45, minor = true) => k.play('pop', Math.max(0, t), { f, gain: g, minor }), fly = (t, d = 0.5, g = 0.3) => k.play('swish', t, { dur: d, gain: g, minor: true });
    ORDER.slice(1).forEach(([, c, m]) => { if (m !== 'cut') k.play('whoosh', c - 0.2, { dur: 0.42, gain: 0.4, top: 1700 }); else k.play('swish', c - 0.05, { dur: 0.14, gain: 0.22, minor: true }); });
    pp(0.03, 480, 0.5, false); for (let i = 0; i < 6; i++) pp(0.3 + i * 0.22, 300 + (i % 3) * 90, 0.22); k.play('slap', w(0, 'germs'), { gain: 0.3 });
    const t70 = w(1, 'seventy') - 0.1; k.play('count', t70, { dur: 0.8, gain: 0.25 }); for (let i = 0; i < 14; i++) pp(t70 + i * 0.055, 380 + i * 30, 0.2); k.play('ding', w(1, 'more'), { f: 'E5', gain: 0.25 });
    k.play('sparkle', w(1, 'clean') - 0.05, { n: 6, gain: 0.3 }); pp(w(1, 'why') - 0.1, 700, 0.5, false);
    k.play('stamp', w(2, 'nineteen') - 0.08, { gain: 0.45 }); for (let i = 0; i < 6; i++) k.play('blip', w(2, 'loaded') + 0.05 + i * 0.2, { f: 'C5', gain: 0.18, minor: true });
    for (let i = 0; i < 16; i++) k.play('tick', w(3, 'sixteen') - 0.1 + i * 0.05, { gain: 0.25, minor: true }); k.noise(w(3, 'washed'), { dur: 1.2, color: 'pink', filter: 'bandpass', f: 1800, gain: 0.05, a: 0.1, minor: true });
    k.play('swish', CUT.zero + 0.1, { dur: 0.7, gain: 0.2, minor: true }); k.play('stamp', w(4, 'not') - 0.05, { gain: 0.5 }); k.play('success', w(4, 'up') - 0.1, { gain: 0.3 });
    k.play('blip', w(5, 'soap') - 0.05, { f: 'G5', gain: 0.3 }); for (let i = 0; i < 4; i++) k.play('blip', w(5, 'tadpoles') + i * 0.1, { f: ['C5', 'E5', 'G5', 'C6'][i], gain: 0.18, minor: true });
    k.play('ding', w(6, 'love') - 0.03, { f: 'A5', gain: 0.25 }); k.play('buzz', w(6, 'hate'), { f: 180, dur: 0.25, gain: 0.12 }); k.play('slap', w(6, 'grab'), { gain: 0.35 }); pp(w(6, 'grease'), 340, 0.4, false);
    for (let i = 0; i < 4; i++) pp(w(7, 'ride') - 0.1 + i * 0.1, 400 + i * 60, 0.35);
    k.play('swish', w(8, 'tails') - 0.1, { dur: 0.3, gain: 0.25, minor: true }); k.play('tape', w(8, 'rip') - 0.03, { dur: 0.5, gain: 0.4 }); k.play('riser', w(8, 'trap') - 0.2, { dur: 0.6, gain: 0.14 }); for (let i = 0; i < 4; i++) pp(w(8, 'bubbles') + i * 0.08, 600 + i * 90, 0.35);
    k.noise(CUT.flush, { dur: CUT.lather - CUT.flush, color: 'pink', filter: 'bandpass', f: 900, gain: 0.08, a: 0.1, minor: true }); k.play('whoosh', w(9, 'flushes') - 0.1, { dur: 0.8, gain: 0.3, top: 900 }); for (let i = 0; i < 5; i++) pp(w(9, 'away') + i * 0.09, 500 - i * 50, 0.25);
    for (let i = 0; i < 8; i++) pp(CUT.lather + 0.15 + i * 0.16, 300 + (i % 3) * 80, 0.2); k.play('swish', w(10, 'gone') - 0.2, { dur: 0.6, gain: 0.3, minor: true }); k.play('sparkle', w(10, 'too') - 0.05, { n: 6, gain: 0.3 });
    pp(w(11, 'grosser') - 0.1, 520, 0.5, false); pp(w(11, 'bar') - 0.05, 560, 0.45); pp(w(11, 'pump') - 0.05, 660, 0.45); k.play('press', w(11, 'touch'), { gain: 0.5 }); k.play('buzz', w(11, 'dirty'), { f: 160, dur: 0.3, gain: 0.12 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.CUTS_ = CUT;
})();
