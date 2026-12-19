// ===== Flat-Vector Science (autumn dog-park palette: sage grass, terracotta, ochre, denim, plum, cream; no neon), vertical 1080x1920:
// "Why does your dog sniff butts?" (anal sacs either side of the anus, fishy trimethylamine + propionic/butyric acid: Live Science;
// 2023 study of 10 dogs: 64 compounds, differ by sex and individual: AKC; 1 part per trillion, 10,000-100,000x: Furlong via Live Science;
// vomeronasal (Jacobson's) organ above the roof of the mouth: AKC) =====
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%:-=×,')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":4.0,"t":"Why does your dog sniff butts? It's reading sixty-four hidden chemicals.","w":[["why",0.25],["does",0.44],["your",0.7],["dog",0.96],["sniff",1.15],["butts",1.48],["its",1.8],["reading",1.99],["sixtyfour",2.45],["hidden",3.03],["chemicals",3.42]]},{"s":4.53,"e":7.24,"t":"Right under the tail, dogs have two tiny scent sacs.","w":[["right",4.53],["under",4.86],["the",5.19],["tail",5.39],["dogs",5.65],["have",5.92],["two",6.18],["tiny",6.38],["scent",6.64],["sacs",6.97]]},{"s":7.35,"e":8.65,"t":"They leak a fishy-smelling mix.","w":[["they",7.35],["leak",7.56],["a",7.77],["fishysmelling",7.82],["mix",8.5]]},{"s":9.26,"e":11.71,"t":"One study found sixty-four chemicals in it.","w":[["one",9.26],["study",9.47],["found",9.82],["sixtyfour",10.17],["chemicals",10.8],["in",11.43],["it",11.57]]},{"s":11.89,"e":13.74,"t":"And every dog's mix is a little different.","w":[["and",11.89],["every",12.06],["dogs",12.34],["mix",12.56],["is",12.73],["a",12.84],["little",12.9],["different",13.24]]},{"s":14.54,"e":16.93,"t":"So one sniff is basically a business card.","w":[["so",14.54],["one",14.68],["sniff",14.89],["is",15.25],["basically",15.39],["a",16.02],["business",16.09],["card",16.65]]},{"s":17.23,"e":20.73,"t":"Boy or girl. Healthy or sick. Maybe even what it had for dinner.","w":[["boy",17.23],["or",17.44],["girl",17.58],["healthy",17.87],["or",18.37],["sick",18.51],["maybe",18.8],["even",19.16],["what",19.44],["it",19.73],["had",19.87],["for",20.09],["dinner",20.3]]},{"s":21.61,"e":24.79,"t":"And that nose can catch one smelly particle in a trillion.","w":[["and",21.61],["that",21.81],["nose",22.08],["can",22.35],["catch",22.56],["one",22.9],["smelly",23.1],["particle",23.51],["in",24.05],["a",24.18],["trillion",24.25]]},{"s":25.22,"e":28.76,"t":"There's even a second smell organ, right above the roof of its mouth.","w":[["theres",25.22],["even",25.61],["a",25.87],["second",25.94],["smell",26.33],["organ",26.66],["right",26.99],["above",27.31],["the",27.64],["roof",27.84],["of",28.1],["its",28.23],["mouth",28.43]]},{"s":29.0,"e":31.43,"t":"Humans shake hands. Dogs check the paperwork.","w":[["humans",29.0],["shake",29.39],["hands",29.72],["dogs",30.05],["check",30.31],["the",30.64],["paperwork",30.84]]},{"s":32.34,"e":35.24,"t":"So be honest: what would a dog read from sniffing YOU?","w":[["so",32.34],["be",32.48],["honest",32.62],["what",33.03],["would",33.31],["a",33.65],["dog",33.72],["read",33.93],["from",34.21],["sniffing",34.48],["you",35.04]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.t }));
  const w = (i, word, n = 0) => { const xs = P[i].w.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = {
    nose: w(0, 'its') - 0.12, tail: P[1].s - 0.15, sacs: w(1, 'two') - 0.12, leak: P[2].s - 0.1, study: P[3].s - 0.28, diff: P[4].s - 0.1,
    card: P[5].s - 0.3, boy: P[6].s - 0.12, health: w(6, 'healthy') - 0.1, dinner: w(6, 'maybe') - 0.1, trillion: P[7].s - 0.3,
    organ: P[8].s - 0.2, hands: P[9].s - 0.15, paper: w(9, 'dogs') - 0.1, end: P[10].s - 0.3, loop: DURATION - 0.55,
  };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, d = 0.28) => (t <= a ? 0 : H.ease.back(ph(t, a, a + d)));
  const C = {
    ink: '#2b2a3a', white: '#ffffff', cream: '#fff6e6', sky: '#f7e7c6', skyT: '#f1d5a4', haze: '#e9c995',
    grass: '#8fb36a', grassD: '#6f9450', grassL: '#b5cf8f', path: '#e6bf8e', tree: '#c9773f', treeD: '#a65a2c', trunk: '#7a4f36',
    terra: '#d9734e', terraD: '#b45736', ochre: '#e8a93a', ochreD: '#c98a1f', ochreL: '#f6d48a', denim: '#4a6fa5', denimD: '#35527d', denimL: '#a9c0e0',
    plum: '#7a4e7e', plumD: '#5c3660', plumL: '#c8a6cb', sage: '#a7c4a0', olive: '#a3a457', oliveL: '#cfd08e',
    tan: '#d99a5b', tanD: '#b97a40', tanL: '#f2cf9e', spot: '#fbf7ef', spotD: '#e2dccf', spotK: '#3a3542', choc: '#7b4a32', chocD: '#5d3422', chocL: '#a8735a',
    skinA: '#e8b48f', skinAD: '#c98f69', skinB: '#8d5a3b', skinBD: '#6f4329', mouth: '#9e4a52', pink: '#f08a8a',
  };
  const rr = (ctx, x, y, a, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, a, h, r); };
  const fillRR = (ctx, x, y, a, h, r, col) => { rr(ctx, x, y, a, h, r); ctx.fillStyle = col; ctx.fill(); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const ell = (ctx, x, y, rx, ry, rot, col) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const poly = (ctx, pts, col) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const line = (ctx, pts, lw, col, cap = 'round') => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.stroke(); };
  const at = (ctx, x, y, s, r, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r || 0); if (Array.isArray(s)) ctx.scale(s[0], s[1]); else ctx.scale(s, s); fn(); ctx.restore(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(43,42,58,0.10)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, wt = 700) => `${wt} ${size}px "Fredoka"`;
  const text = (ctx, s, x, y, size, col, align = 'center') => { ctx.save(); ctx.font = font(size); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size) => { ctx.save(); ctx.font = font(size); const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const pill = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; let size = o.size || 64; while (measure(ctx, s, size) + size * 1.2 > W - 80) size -= 2; const wd = measure(ctx, s, size) + size * 1.2, h = size * 1.6;
    x = H.clamp(x, wd / 2 + 40, W - wd / 2 - 40);
    at(ctx, x, y, k, o.rot || 0, () => { longShadow(ctx, (c) => fillRR(ctx, -wd / 2, -h / 2, wd, h, h / 2, c || o.bg || C.cream), 15); text(ctx, s, 0, 4, size, o.col || C.ink); }); };
  const chip = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; const r = o.r || 60; at(ctx, x, y, k, o.rot || 0, () => { circle(ctx, 6, 10, r, 'rgba(43,42,58,0.22)'); circle(ctx, 0, 0, r, o.bg || C.ochre); text(ctx, String(s), 0, 4, r * (o.fs || 1.0), o.col || C.ink); }); };
  const cam = (ctx, t, a, b, o = {}) => { const u = EI(t, a, b); let z = H.lerp(o.z0 ?? 1.02, o.z1 ?? 1.1, u); (o.punch || []).forEach((p) => { z *= 1 + (o.pk || 0.05) * EO(t, p - 0.04, p + 0.14) * (1 - 0.7 * ph(t, p + 0.3, p + 1)); });
    const cx = o.cx ?? 540, cy = o.cy ?? 900; ctx.translate(cx + H.lerp(0, o.dx || 0, u) + Math.sin(t * 1.3) * 10, cy + H.lerp(0, o.dy || 0, u) + Math.cos(t * 1.1) * 9); ctx.rotate(Math.sin(t * 0.8) * 0.008 + (o.tilt || 0)); ctx.scale(z, z); ctx.translate(-cx, -cy); };
  const grad = (ctx, c0, c1, y0 = 0, y1 = HH) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, HH + 1200); };
  function sparkle(ctx, x, y, r, k, col = C.white) { if (k <= 0) return; at(ctx, x, y, r * k, k * 0.6, () => { ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, q = i % 2 ? 0.28 : 1; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }); }
  function heart(ctx, x, y, s, col, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s / 30, s / 30); ctx.beginPath(); ctx.moveTo(0, 12); ctx.bezierCurveTo(-34, -10, -18, -38, 0, -18); ctx.bezierCurveTo(18, -38, 34, -10, 0, 12); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
  function tick(ctx, x, y, s, col = C.grassD, k = 1) { if (k <= 0.01) return; at(ctx, x, y, s * k, 0, () => { line(ctx, [[-30, 0], [-8, 24], [34, -26]], 16, col); }); }

  // ---------- park background ----------
  const TREES = [[90, 900, 1.0], [300, 860, 0.8], [800, 880, 1.1], [1010, 920, 0.85], [560, 840, 0.7]];
  function park(ctx, t, o = {}) {
    grad(ctx, o.top || C.sky, o.bot || C.skyT, -200, 1100);
    circle(ctx, 860, 300, 110, 'rgba(255,255,255,0.45)');
    for (let i = 0; i < 3; i++) { const x = ((i * 420 + t * 18) % 1700) - 300; [[0, 0, 70], [60, -20, 80], [130, 0, 64]].forEach(([dx, dy, r]) => circle(ctx, x + dx, 420 + i * 70 + dy, r, 'rgba(255,255,255,0.55)')); }
    TREES.forEach(([x, y, s], i) => { at(ctx, x, y + (o.ty || 0), s, 0, () => { fillRR(ctx, -16, -40, 32, 200, 12, C.trunk); const sw = Math.sin(t * 1.2 + i) * 6;
      circle(ctx, sw, -150, 120, i % 2 ? C.tree : C.ochre); circle(ctx, -70 + sw, -90, 80, i % 2 ? C.treeD : C.ochreD); circle(ctx, 70 + sw, -100, 86, i % 2 ? C.terra : C.tree); }); });
    const gy = o.gy ?? 1050; fillRR(ctx, -600, gy, W + 1200, HH + 600, 0, C.grass); fillRR(ctx, -600, gy, W + 1200, 22, 0, C.grassL);
    ctx.beginPath(); ctx.moveTo(-600, gy + 420); ctx.bezierCurveTo(200, gy + 300, 700, gy + 560, W + 600, gy + 380); ctx.lineTo(W + 600, gy + 560); ctx.bezierCurveTo(700, gy + 740, 200, gy + 480, -600, gy + 620); ctx.closePath(); ctx.fillStyle = C.path; ctx.fill();
    const r = H.rng('tufts'); for (let i = 0; i < 26; i++) { const x = r.range(-100, 1180), y = gy + 60 + r.range(0, 800), sw = Math.sin(t * 2 + i) * 4; [-12, 0, 12].forEach((d) => line(ctx, [[x + d, y], [x + d * 1.6 + sw, y - 34]], 7, C.grassD)); }
    const lv = H.rng('leaves'); for (let i = 0; i < 9; i++) { const x = (lv.range(0, 1080) + t * 40 + Math.sin(t + i) * 60) % 1180 - 50, y = ((lv.range(0, 1100) + t * (60 + i * 6)) % 1200) + 100; at(ctx, x, y, 1, t * 2 + i, () => ell(ctx, 0, 0, 16, 9, 0, i % 2 ? C.terra : C.ochre)); }
  }

  // ---------- side-view dog (faces right; origin on the ground under the body) ----------
  // butt (world, unflipped) = (-215, -290); nose with sniff 0 = (385, -388)
  function dog(ctx, x, y, s, t, o = {}) {
    const col = o.col || C.tan, colD = o.colD || C.tanD, colL = o.colL || C.tanL, sd = o.seed || 0;
    at(ctx, x, y, [s * (o.flip ? -1 : 1), s], 0, () => {
      const br = 1 + 0.025 * Math.sin(t * 3 + sd), sn = o.sniff || 0, wag = o.wag ?? 1;
      ell(ctx, 0, 6, 250, 26, 0, 'rgba(43,42,58,0.16)');
      [[-150, colD], [110, colD]].forEach(([lx, c], i) => { const sw = Math.sin(t * 2 + i) * 0.02; at(ctx, lx, -210, 1, sw, () => { fillRR(ctx, -24, 0, 48, 210, 24, c); ell(ctx, 10, 204, 32, 15, 0, c); }); });
      // tail
      const ta = (o.tailUp ? -1.25 : -0.75) + Math.sin(t * 13 + sd) * 0.35 * wag;
      at(ctx, -200, -320, 1, ta, () => { line(ctx, [[0, 0], [-40, -60], [-50, -125]], 34, colD); line(ctx, [[-40, -60], [-50, -125]], 26, o.tailTip || colD); });
      at(ctx, 0, -290, [1, br], 0, () => { fillRR(ctx, -220, -95, 410, 190, 95, col); ell(ctx, 10, 55, 160, 38, 0, colL);
        (o.spots || []).forEach(([sx, sy, r]) => ell(ctx, sx, sy, r * 1.2, r, 0.2, C.spotK)); });
      [[-110, col], [150, col]].forEach(([lx, c], i) => { const sw = Math.sin(t * 2 + i + 1) * 0.02; at(ctx, lx, -210, 1, sw, () => { fillRR(ctx, -25, 0, 50, 212, 25, c); ell(ctx, 12, 206, 34, 16, 0, c); ell(ctx, 18, 202, 14, 6, 0, colL); }); });
      if (o.clipboard) { fillRR(ctx, 120, -280, 150, 190, 14, C.trunk); fillRR(ctx, 132, -262, 126, 162, 8, C.white); [0, 1, 2].forEach((j) => { line(ctx, [[150, -225 + j * 48], [240, -225 + j * 48]], 8, C.spotD); tick(ctx, 152, -235 + j * 48, 0.45, C.grassD, pop(t, o.clipboard + j * 0.25, 0.25)); }); fillRR(ctx, 168, -292, 56, 22, 8, C.ochreD); }
      // head
      at(ctx, 160, -330, 1, sn * 0.42 + (o.headUp || 0) * -0.3 + Math.sin(t * 2.2 + sd) * 0.03 + (sn > 0.5 ? Math.sin(t * 26) * 0.025 : 0), () => {
        fillRR(ctx, -40, -60, 100, 140, 44, col);
        circle(ctx, 70, -70, 94, col); ell(ctx, 150, -40, 82, 52, 0.05, colL);
        if (o.headSpot) ell(ctx, 50, -110, 44, 36, 0.3, C.spotK);
        const nk = 1 + (sn > 0.5 ? Math.sin(t * 30) * 0.08 : 0); ell(ctx, 222, -58, 26 * nk, 20 * nk, 0, C.ink); ell(ctx, 214, -66, 8, 5, -0.3, 'rgba(255,255,255,0.45)');
        ctx.beginPath(); ctx.arc(170, -20, 34, 0.25, 1.4); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; ctx.stroke();
        if (o.tongue) { const lk = Math.max(0, Math.sin(t * 9)); ell(ctx, 190, 8 + lk * 10, 18, 26 + lk * 10, 0.3, C.pink); }
        at(ctx, 30, -140, 1, 0.45 + Math.sin(t * 2.4 + sd) * 0.09 + (sn > 0.5 ? 0.1 : 0), () => ell(ctx, 0, 50, 38, 74, 0, o.ear || colD));
        const blink = (t + sd * 0.7) % 3.1 < 0.12, lx = o.lookX ?? 4, ly = o.lookY ?? 0;
        if (blink) line(ctx, [[78, -100], [112, -100]], 8, C.ink); else { circle(ctx, 95, -100, o.wide ? 26 : 21, C.white); circle(ctx, 95 + lx, -98 + ly, o.wide ? 13 : 11, C.ink); circle(ctx, 98 + lx, -103 + ly, 4, C.white); }
        line(ctx, [[72, -136 - (o.wide ? 10 : 0)], [116, -132 - (o.wide ? 10 : 0)]], 8, colD);
        if (o.glasses) { ctx.beginPath(); ctx.arc(98, -100, 34, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); line(ctx, [[64, -104], [20, -112]], 7, C.ink); }
        if (o.collar !== false) { fillRR(ctx, -38, 30, 96, 30, 14, o.collar || C.denim); circle(ctx, 24, 70, 16, C.ochre); }
      });
    });
  }
  const DA = { col: C.tan, colD: C.tanD, colL: C.tanL, collar: C.terra, seed: 1 };
  const DB = { col: C.spot, colD: C.spotD, colL: C.white, collar: C.denim, ear: C.spotK, tailTip: C.spotK, headSpot: true, spots: [[-120, -30, 44], [40, 20, 36], [120, -50, 26], [-30, -70, 22]], seed: 2.4 };
  const DC = { col: C.choc, colD: C.chocD, colL: C.chocL, collar: C.ochre, seed: 4.1 };
  // butt / nose positions in world space for a dog drawn with dog(ctx,x,y,s,..)
  const buttOf = (x, y, s, flip) => [x + (flip ? 215 : -215) * s, y - 300 * s];
  function noseOf(x, y, s, flip, sn) { const a = sn * 0.42, dx = 222, dy = -58, rx = dx * Math.cos(a) - dy * Math.sin(a), ry = dx * Math.sin(a) + dy * Math.cos(a); return [x + (flip ? -1 : 1) * (160 + rx) * s, y + (-330 + ry) * s]; }

  // ---------- front face (for close shots) ----------
  function face(ctx, x, y, s, t, o = {}) { const col = o.col || C.tan, colD = o.colD || C.tanD, colL = o.colL || C.tanL, sd = o.seed || 0;
    at(ctx, x, y, s, Math.sin(t * 1.7 + sd) * 0.04 + (o.tilt || 0), () => {
      [-1, 1].forEach((k) => at(ctx, k * 170, -120, 1, k * (0.35 + Math.sin(t * 2.3 + sd + k) * 0.08), () => ell(ctx, 0, 80, 70, 140, 0, o.ear || colD)));
      ell(ctx, 0, 0, 210, 200, 0, col); if (o.headSpot) ell(ctx, -90, -80, 80, 66, 0.3, C.spotK);
      ell(ctx, 0, 100, 120, 92, 0, colL);
      const blink = (t + sd) % 2.9 < 0.12; [-1, 1].forEach((k) => { const ex = k * 80, ey = -30; if (blink) line(ctx, [[ex - 28, ey], [ex + 28, ey]], 12, C.ink); else { circle(ctx, ex, ey, o.wide ? 40 : 32, C.white); circle(ctx, ex + (o.lookX || 0), ey + 4 + (o.lookY || 0), o.wide ? 20 : 17, C.ink); circle(ctx, ex + 6 + (o.lookX || 0), ey - 4, 6, C.white); }
        line(ctx, [[ex - 30, -84 - (o.wide ? 12 : 0)], [ex + 30, -80 - (o.wide ? 12 : 0)]], 12, colD); });
      const nk = 1 + (o.sniff ? Math.sin(t * 30) * 0.07 : 0); ell(ctx, 0, 60, 58 * nk, 40 * nk, 0, C.ink); ell(ctx, -18, 48, 16, 9, -0.3, 'rgba(255,255,255,0.4)');
      if (o.sniff) [-1, 1].forEach((k) => ell(ctx, k * 22, 70, 10, 7 + Math.sin(t * 30) * 2, 0, '#14131c'));
      line(ctx, [[0, 100], [0, 126]], 9, C.ink); ctx.beginPath(); ctx.arc(-34, 126, 34, 0.2, Math.PI - 0.6); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.beginPath(); ctx.arc(34, 126, 34, 0.6, Math.PI - 0.2); ctx.stroke();
      if (o.tongue) { const lk = Math.max(0, Math.sin(t * 8)); ell(ctx, 0, 176 + lk * 14, 34, 44 + lk * 14, 0, C.pink); line(ctx, [[0, 150], [0, 196 + lk * 12]], 6, '#d86f72'); }
      if (o.collar) fillRR(ctx, -150, 180, 300, 44, 20, o.collar);
    }); }

  // ---------- scent: drifting puffs and little molecules ----------
  function puff(ctx, x, y, r, t, col = C.oliveL, a = 0.8, sd = 0) { ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 5; i++) { const ang = (i / 5) * TAU + sd, d = r * 0.45; circle(ctx, x + Math.cos(ang) * d + Math.sin(t * 2 + i) * 4, y + Math.sin(ang) * d * 0.7, r * (0.55 + (i % 2) * 0.12), col); } ctx.restore(); }
  function stinkLine(ctx, x, y, s, t, col = C.olive, sd = 0) { const pts = []; for (let i = 0; i <= 10; i++) { const q = i / 10; pts.push([x + Math.sin(q * 7 + t * 6 + sd) * 14 * s, y - q * 110 * s]); } line(ctx, pts, 9 * s, col); }
  const MCOL = [C.terra, C.denim, C.ochre, C.plum, C.grassD, C.choc, C.olive, C.pink];
  function molecule(ctx, x, y, s, t, i, o = {}) { const c1 = o.c1 || MCOL[i % MCOL.length], c2 = o.c2 || MCOL[(i * 3 + 2) % MCOL.length]; at(ctx, x, y, s, t * (i % 2 ? 0.8 : -0.8) + i, () => {
    line(ctx, [[-26, 0], [26, 0]], 9, C.ink); line(ctx, [[0, 0], [0, -26]], 9, C.ink); circle(ctx, -28, 0, 20, c1); circle(ctx, 28, 0, 16, c2); circle(ctx, 0, -30, 13, c1); circle(ctx, 0, 0, 22, c2); circle(ctx, -6, -6, 6, 'rgba(255,255,255,0.45)'); }); }
  function fish(ctx, x, y, s, rot, t, o = {}) { at(ctx, x, y, s, rot + Math.sin(t * 6) * 0.12, () => {
    poly(ctx, [[-70, 0], [-110, -34], [-110, 34]], o.colD || C.denimD); ell(ctx, 0, 0, 80, 42, 0, o.col || C.denim); ell(ctx, 10, 12, 50, 18, 0, o.colL || C.denimL);
    circle(ctx, 46, -8, 11, C.white); circle(ctx, 48, -8, 6, C.ink); ctx.beginPath(); ctx.arc(64, 12, 10, 1.6, 3); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); }); }
  function lens(ctx, x, y, R, fn) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.clip(); fn(); ctx.restore();
    ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.lineWidth = 34; ctx.strokeStyle = C.ink; ctx.stroke(); line(ctx, [[x + R * 0.72, y + R * 0.72], [x + R * 1.3, y + R * 1.3]], 56, C.ink); line(ctx, [[x - R * 0.55, y - R * 0.6], [x - R * 0.25, y - R * 0.8]], 16, 'rgba(255,255,255,0.7)'); }

  // ---------- people (for the handshake) ----------
  function person(ctx, x, y, s, t, o = {}) { at(ctx, x, y, [s * (o.flip ? -1 : 1), s], 0, () => { const b = Math.sin(t * 2.4 + (o.seed || 0)) * 4, blink = (t + (o.seed || 0)) % 2.8 < 0.12;
    fillRR(ctx, -150, -120 - b, 260, 700, 90, o.shirt || C.denim); poly(ctx, [[-40, -120 - b], [10, 20 - b], [60, -120 - b]], C.white); poly(ctx, [[-6, -110 - b], [24, -110 - b], [28, 60 - b], [10, 90 - b], [-8, 60 - b]], o.tie || C.terra);
    fillRR(ctx, -40, -190 - b, 80, 90, 30, o.skinD); ell(ctx, 0, -300 - b, 120, 132, 0, o.skin); ell(ctx, 0, -405 - b, 124, 60, 0, o.hair || C.ink); ell(ctx, -100, -350 - b, 40, 70, 0.2, o.hair || C.ink);
    if (blink) line(ctx, [[40, -300 - b], [70, -300 - b]], 8, C.ink); else circle(ctx, 56, -300 - b, 11, C.ink); ctx.beginPath(); ctx.arc(70, -250 - b, 24, 0.2, 1.4); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); }); }

  // ---------- ID card ----------
  function card(ctx, x, y, s, rot, t, o = {}) { at(ctx, x, y, s, rot, () => {
    longShadow(ctx, (c) => fillRR(ctx, -420, -270, 840, 540, 46, c || C.cream), 21);
    fillRR(ctx, -420, -270, 840, 120, [46, 46, 0, 0], C.ochre); text(ctx, 'SNIFF ID', -60, -208, 76, C.ink); circle(ctx, 330, -210, 34, C.terra); text(ctx, '#64', 330, -207, 30, C.white);
    ctx.save(); rr(ctx, -380, -120, 260, 330, 30); ctx.fillStyle = C.sage; ctx.fill(); ctx.clip(); face(ctx, -250, 80, 0.62, t, { ...DB, collar: C.denim }); ctx.restore();
    const rows = o.rows || []; rows.forEach((r, i) => { const ry = -80 + i * 110, k = r.k ?? 1; if (k <= 0.01) return; at(ctx, 40, ry, 1, 0, () => { ctx.globalAlpha = Math.min(1, k); fillRR(ctx, -60, -42, 420, 84, 42, r.hi ? C.ochreL : '#f3e6cc'); r.icon(ctx, -10, 0, k); ctx.globalAlpha = 1; if (r.label) text(ctx, r.label, 190, 4, 46, C.ink); tick(ctx, 320, 0, 0.6, C.grassD, r.tick || 0); }); });
  }); }
  const icMale = (ctx, x, y, k) => at(ctx, x, y, 0.9 * k, 0, () => { ctx.beginPath(); ctx.arc(-6, 6, 22, 0, TAU); ctx.lineWidth = 9; ctx.strokeStyle = C.denim; ctx.stroke(); line(ctx, [[10, -10], [28, -28]], 9, C.denim); line(ctx, [[12, -28], [28, -28], [28, -12]], 9, C.denim); });
  const icFemale = (ctx, x, y, k) => at(ctx, x, y, 0.9 * k, 0, () => { ctx.beginPath(); ctx.arc(0, -8, 22, 0, TAU); ctx.lineWidth = 9; ctx.strokeStyle = C.terra; ctx.stroke(); line(ctx, [[0, 14], [0, 40]], 9, C.terra); line(ctx, [[-12, 28], [12, 28]], 9, C.terra); });
  const icHeart = (ctx, x, y, k) => heart(ctx, x, y + 6, 40 * k, C.terra);
  const icBowl = (ctx, x, y, k) => at(ctx, x, y, k, 0, () => { poly(ctx, [[-36, -6], [36, -6], [26, 26], [-26, 26]], C.denim); ell(ctx, 0, -6, 36, 10, 0, C.choc); circle(ctx, -8, -16, 9, C.chocL); circle(ctx, 10, -14, 8, C.chocL); });

  // ---------- scenes ----------
  const S = {};
  const HOOK = { ax: 370, ay: 1470, as: 1.08, bx: 640, by: 1300, bs: 1.0 };
  function sniffPair(ctx, t, o = {}) {
    const h = HOOK, look = o.look || 0;
    dog(ctx, h.bx, h.by, h.bs, t, { ...DB, flip: true, tailUp: true, lookX: -6 + look * -2, wide: o.bWide, headUp: o.bUp || 0 });
    const [bxB, byB] = buttOf(h.bx, h.by, h.bs, true);
    for (let i = 0; i < 4; i++) { const u = ((t * 0.9 + i * 0.25) % 1); const [nx, ny] = noseOf(h.ax, h.ay, h.as, false, 1); stinkLine(ctx, H.lerp(bxB + 20, nx + 10, u), H.lerp(byB + 40, ny + 30, u) + 40, 0.7 * (1 - u * 0.4), t, C.olive, i * 2); }
    dog(ctx, h.ax, h.ay, h.as, t, { ...DA, sniff: o.sniffA ?? 1, glasses: o.glasses, clipboard: o.clipboard, lookX: o.lookAX, lookY: o.lookAY, headUp: o.aUp || 0, wide: o.aWide });
  }
  S.hook = (ctx, t) => {
    park(ctx, t); cam(ctx, t, 0, CUT.nose, { z0: 1.2, z1: 1.3, cy: 1180, cx: 540, punch: [w(0, 'sniff'), w(0, 'butts')] });
    sniffPair(ctx, t, { bWide: t > w(0, 'butts') - 0.1 });
    const k = 1 - EO(t, 1.5, 1.72); if (k > 0.01) { ctx.save(); ctx.setTransform(BASE); pill(ctx, 'THE SNIFF CODE', 540, 330, k * (1 + 0.04 * Math.sin(t * 5)), { size: 104, bg: C.ochre }); ctx.restore(); }
  };
  const STREAM = (() => { const r = H.rng('stream'), o = []; for (let i = 0; i < 64; i++) o.push([r.range(0, 1), r.range(-1, 1), r.range(0.55, 1.0), i]); return o; })();
  S.nose = (ctx, t) => {
    grad(ctx, C.ochreL, C.ochre); cam(ctx, t, CUT.nose, CUT.tail, { z0: 1.03, z1: 1.12, cy: 950, punch: [w(0, 'sixtyfour'), w(0, 'chemicals')] });
    const t0 = w(0, 'sixtyfour') - 0.1, n = Math.round(1 + 63 * EI(t, t0, t0 + 0.9));
    dog(ctx, 1500, 1950, 2.6, t, { ...DA, flip: true, sniff: 0.55, lookX: 6, wide: t > w(0, 'chemicals') - 0.1 });
    STREAM.forEach(([ph0, off, s, i]) => { if (i >= n && t > t0) return; if (t < t0 && i > 10) return; const u = ((t * 0.45 + ph0) % 1), x = H.lerp(-80, 470, u), y = 1080 + off * 420 * (1 - u * 0.95) + Math.sin(t * 3 + i) * 20 * (1 - u); molecule(ctx, x, y, s * (1 - u * 0.6), t, i); });
    ctx.save(); ctx.setTransform(BASE); chip(ctx, n, 540, 340, 0.6 + 0.4 * pop(t, t0), { r: 140, fs: 1.0, bg: C.cream, rot: Math.sin(t * 4) * 0.04 });
    pill(ctx, 'HIDDEN CHEMICALS', 540, 560, pop(t, w(0, 'chemicals') - 0.1), { size: 70, bg: C.terra, col: C.white }); ctx.restore();
  };
  S.tail = (ctx, t) => {
    park(ctx, t, { top: '#f5e1c0', gy: 1250 }); cam(ctx, t, CUT.tail, CUT.sacs, { z0: 1.0, z1: 1.08, cy: 1000, punch: [w(1, 'tail')] });
    const up = EO(t, w(1, 'tail') - 0.2, w(1, 'tail') + 0.2); dog(ctx, 820, 1620, 2.1, t, { ...DB, flip: false, tailUp: up > 0.5, wag: 0.6 + up, lookX: -8 });
    const [bx, by] = buttOf(820, 1620, 2.1, false);
    const ka = pop(t, w(1, 'under') - 0.1, 0.3); if (ka > 0) { at(ctx, bx - 150, by + 150, ka, 0.5 + Math.sin(t * 5) * 0.05, () => { line(ctx, [[-150, 0], [0, 0]], 30, C.terra); poly(ctx, [[10, 0], [-40, -38], [-40, 38]], C.terra); }); }
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'UNDER THE TAIL', 540, 330, pop(t, w(1, 'right') - 0.05), { size: 84, bg: C.cream }); ctx.restore();
  };
  S.sacs = (ctx, t) => {
    grad(ctx, C.sage, '#8fae88'); cam(ctx, t, CUT.sacs, CUT.leak, { z0: 1.05, z1: 1.13, cy: 950, punch: [w(1, 'sacs')] });
    lens(ctx, 540, 940, 380, () => { grad(ctx, C.spot, C.spotD, 560, 1320); for (let i = 0; i < 40; i++) { const r = H.rng('fur' + i), fx = r.range(150, 930), fy = r.range(560, 1320); line(ctx, [[fx, fy], [fx + 10, fy + 30]], 5, 'rgba(43,42,58,0.12)'); }
      ell(ctx, 320, 760, 160, 130, 0.4, C.spotK); at(ctx, 540, 600, 1, Math.sin(t * 12) * 0.08, () => fillRR(ctx, -70, -300, 140, 380, 70, C.spotD));
      const k1 = pop(t, w(1, 'two') - 0.05, 0.3), k2 = pop(t, w(1, 'two') + 0.12, 0.3), pulse = 1 + 0.06 * Math.sin(t * 7);
      [[400, 1010, k1], [680, 1010, k2]].forEach(([sx, sy, k], i) => { if (k <= 0) return; at(ctx, sx, sy, k * pulse, i ? 0.3 : -0.3, () => { ell(ctx, 0, 0, 74, 52, 0, C.plum); ell(ctx, -20, -16, 22, 12, -0.3, C.plumL); }); });
      for (let i = 0; i < 3; i++) { const u = ((t * 0.8 + i * 0.33) % 1); [400, 680].forEach((sx, j) => puff(ctx, sx + Math.sin(t * 2 + i + j) * 30, 940 - u * 220, 30 + u * 40, t, C.oliveL, (1 - u) * 0.7 * pop(t, w(1, 'scent') - 0.1, 0.3), i + j)); }
    });
    ctx.save(); ctx.setTransform(BASE); chip(ctx, '×2', 860, 360, pop(t, w(1, 'two') - 0.1, 0.3), { r: 110, fs: 0.95, bg: C.ochre, rot: 0.08 }); pill(ctx, 'SCENT SACS', 420, 360, pop(t, w(1, 'scent') - 0.1), { size: 78, bg: C.plum, col: C.white }); ctx.restore();
  };
  S.leak = (ctx, t) => {
    park(ctx, t, { top: '#efe0b8', gy: 1300 }); cam(ctx, t, CUT.leak, CUT.study, { z0: 1.06, z1: 1.0, cy: 1000, punch: [w(2, 'fishysmelling')] });
    dog(ctx, 860, 1700, 1.9, t, { ...DB, tailUp: true, lookX: -8 });
    const [bx, by] = buttOf(860, 1700, 1.9, false), kp = EO(t, w(2, 'leak') - 0.15, w(2, 'leak') + 0.4);
    for (let i = 0; i < 6; i++) { const u = ((t * 0.5 + i / 6) % 1); puff(ctx, bx - 60 - u * 420 + Math.sin(t * 2 + i) * 30, by + 80 - u * 520, (40 + u * 90) * kp, t, C.oliveL, (1 - u) * 0.85 * kp, i); stinkLine(ctx, bx - 30 - u * 380, by + 60 - u * 480, kp * 0.9, t, C.olive, i); }
    const kf = pop(t, w(2, 'fishysmelling') - 0.1, 0.35); if (kf > 0) { fish(ctx, 300, 720 + Math.sin(t * 3) * 20, 1.6 * kf, -0.2, t); fish(ctx, 620, 560 + Math.sin(t * 3 + 1) * 20, 1.0 * kf, 0.3, t, { col: C.terra, colD: C.terraD, colL: '#f2a98c' }); }
    // the other dog's delighted face pops in from the left
    const kd = pop(t, w(2, 'mix') - 0.15, 0.35); if (kd > 0) { face(ctx, 150 - (1 - kd) * 300, 1350, 0.9, t, { ...DA, tongue: true, wide: true, collar: C.terra }); for (let i = 0; i < 3; i++) { const u = ((t * 1.2 + i * 0.33) % 1); heart(ctx, 120 + i * 90, 1080 - u * 160, 34 * kd, C.terra, 1 - u * 0.7); } }
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'FISHY!', 540, 330, kf, { size: 100, bg: C.denim, col: C.white, rot: -0.05 }); ctx.restore();
  };
  const GRID = (() => { const o = []; for (let i = 0; i < 64; i++) o.push([i % 8, Math.floor(i / 8), i]); return o; })();
  S.study = (ctx, t) => {
    grad(ctx, C.denimL, '#c8d6ea'); cam(ctx, t, CUT.study, CUT.diff, { z0: 1.0, z1: 1.07, cy: 900, punch: [w(3, 'sixtyfour')] });
    // lab bench + flask with a scent sample
    fillRR(ctx, -300, 1420, W + 600, 600, 0, C.denimD); fillRR(ctx, -300, 1420, W + 600, 30, 0, C.denim);
    at(ctx, 190, 1430, 1, 0, () => { poly(ctx, [[-30, -300], [30, -300], [30, -200], [120, 0], [-120, 0], [-30, -200]], 'rgba(255,255,255,0.8)'); poly(ctx, [[-75, -100], [75, -100], [120, 0], [-120, 0]], C.oliveL); for (let i = 0; i < 3; i++) { const u = ((t * 0.7 + i * 0.33) % 1); puff(ctx, Math.sin(t * 2 + i) * 20, -320 - u * 140, 24 + u * 26, t, C.oliveL, 1 - u, i); } });
    const t0 = w(3, 'sixtyfour') - 0.12, n = Math.round(64 * EI(t, t0, t0 + 0.8)), k0 = 0.7 + 0.3 * pop(t, w(3, 'study') - 0.1, 0.3);
    GRID.forEach(([gx, gy, i]) => { const x = 380 + gx * 86, y = 640 + gy * 86; if (i < n) molecule(ctx, x, y, 0.75 * pop(t, t0 + i * (0.8 / 64), 0.25), t, i); else { circle(ctx, x, y, 26 * k0, 'rgba(53,82,125,0.22)'); text(ctx, '?', x, y + 2, 30 * k0, 'rgba(53,82,125,0.45)'); } });
    ctx.save(); ctx.setTransform(BASE); chip(ctx, n || 0, 820, 360, 0.5 + 0.5 * pop(t, t0, 0.3), { r: 130, fs: 1.0, bg: C.ochre, rot: Math.sin(t * 4) * 0.04 }); pill(ctx, '1 STUDY', 330, 360, 0.7 + 0.3 * pop(t, w(3, 'one') - 0.1), { size: 80, bg: C.cream }); ctx.restore();
  };
  const STRIPE = (seed) => { const r = H.rng(seed), o = []; let x = -150; while (x < 150) { const wd = r.range(10, 34); o.push([x, wd, r.int(0, 7)]); x += wd + r.range(6, 16); } return o; };
  const BARS = [STRIPE('a'), STRIPE('b'), STRIPE('c')];
  S.diff = (ctx, t) => {
    grad(ctx, C.cream, C.ochreL); cam(ctx, t, CUT.diff, CUT.card, { z0: 1.02, z1: 1.1, cy: 950, punch: [w(4, 'different')] });
    [[DA, 230, 0, C.terra], [DB, 540, 1, C.denim], [DC, 850, 2, C.plum]].forEach(([d, x, i, bc]) => { const k = pop(t, w(4, 'every') - 0.1 + i * 0.12, 0.3); if (k <= 0) return;
      at(ctx, x, 0, 1, 0, () => { for (let j = 0; j < 3; j++) { const u = ((t * 0.7 + j * 0.33 + i * 0.2) % 1); puff(ctx, Math.sin(t * 2 + j + i) * 30, 1180 - u * 300, (40 + u * 40) * k, t, [C.oliveL, C.plumL, C.ochreL][i], 1 - u, j + i); } });
      face(ctx, x, 820, 0.62 * k, t, { ...d, collar: d.collar });
      const kb = pop(t, w(4, 'mix') - 0.05 + i * 0.12, 0.3); if (kb > 0) at(ctx, x, 1300, kb, 0, () => { longShadow(ctx, (c) => fillRR(ctx, -135, -110, 270, 220, 26, c || C.white), 12); BARS[i].forEach(([bx, wd, ci]) => { if (bx + wd > 115) return; fillRR(ctx, bx * 0.8, -80, wd * 0.8, 160, 4, MCOL[ci]); }); }); });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'EVERY MIX IS DIFFERENT', 540, 360, pop(t, w(4, 'different') - 0.1), { size: 70, bg: C.terra, col: C.white }); ctx.restore();
  };
  S.card = (ctx, t) => {
    park(ctx, t, { top: '#f3dcb3' }); cam(ctx, t, CUT.card, CUT.boy, { z0: 1.02, z1: 1.1, cy: 1100, punch: [w(5, 'sniff'), w(5, 'card')] });
    sniffPair(ctx, t, { aWide: t > w(5, 'business') });
    const kc = pop(t, w(5, 'business') - 0.2, 0.4), [bx, by] = buttOf(HOOK.bx, HOOK.by, HOOK.bs, true);
    if (kc > 0) { puff(ctx, bx, by, 120 * kc, t, C.oliveL, 0.8); card(ctx, H.lerp(bx, 540, kc), H.lerp(by, 620, kc), 0.92 * kc, H.lerp(0.6, -0.04, kc) + Math.sin(t * 2) * 0.02, t, { rows: [] }); }
  };
  function cardRows(t) {
    const kb = pop(t, w(6, 'boy') - 0.1, 0.3), kh = pop(t, w(6, 'healthy') - 0.1, 0.3), kd = pop(t, w(6, 'dinner') - 0.1, 0.3);
    return [
      { icon: (ctx, x, y, k) => { icMale(ctx, x - 22, y, k); icFemale(ctx, x + 36, y, k); }, label: 'BOY OR GIRL', k: kb, hi: t < w(6, 'healthy') - 0.1 && kb > 0, tick: pop(t, w(6, 'girl') - 0.05, 0.25) },
      { icon: icHeart, label: 'HEALTHY?', k: kh, hi: t >= w(6, 'healthy') - 0.1 && t < w(6, 'maybe') - 0.1, tick: pop(t, w(6, 'sick') - 0.05, 0.25) },
      { icon: icBowl, label: 'DINNER?', k: kd || (t > w(6, 'maybe') ? 0.6 : 0), hi: t >= w(6, 'maybe') - 0.1, tick: pop(t, w(6, 'dinner') + 0.2, 0.25) },
    ];
  }
  S.boy = (ctx, t) => { grad(ctx, C.ochreL, C.ochre); cam(ctx, t, CUT.boy, CUT.health, { z0: 1.12, z1: 1.17, cy: 860, cx: 560 });
    card(ctx, 540, 900, 1.15, -0.03, t, { rows: cardRows(t) }); };
  S.health = (ctx, t) => { grad(ctx, C.sage, '#8fae88'); cam(ctx, t, CUT.health, CUT.dinner, { z0: 1.12, z1: 1.18, cy: 960, cx: 560, dx: 10 });
    card(ctx, 540, 900, 1.15, 0.02, t, { rows: cardRows(t) }); const kh = pop(t, w(6, 'healthy') - 0.1, 0.3); for (let i = 0; i < 4; i++) { const u = ((t * 1.1 + i * 0.25) % 1); heart(ctx, 250 + i * 190, 1400 - u * 200, 40 * kh, C.terra, 1 - u); } };
  S.dinner = (ctx, t) => {
    grad(ctx, '#f4d9c4', C.terra); cam(ctx, t, CUT.dinner, CUT.trillion, { z0: 1.02, z1: 1.1, cy: 1000, punch: [w(6, 'dinner')] });
    card(ctx, 540, 640, 0.82, -0.03, t, { rows: cardRows(t) });
    const kb = pop(t, w(6, 'what') - 0.1, 0.35); if (kb > 0) at(ctx, 540, 1330, kb, 0, () => { ell(ctx, 0, 110, 330, 40, 0, 'rgba(43,42,58,0.2)'); poly(ctx, [[-300, -40], [300, -40], [230, 110], [-230, 110]], C.denim); ell(ctx, 0, -40, 300, 60, 0, C.denimD);
      for (let i = 0; i < 14; i++) circle(ctx, -220 + (i * 37) % 440, -50 - (i % 3) * 18, 28, i % 2 ? C.choc : C.chocL); at(ctx, 60, -110 + Math.sin(t * 3) * 6, 1, -0.5, () => { ell(ctx, 0, 0, 80, 54, 0, C.ochreD); fillRR(ctx, 60, -12, 80, 24, 12, C.cream); circle(ctx, 146, -16, 18, C.cream); circle(ctx, 146, 12, 18, C.cream); }); });
    const kq = pop(t, w(6, 'dinner') - 0.05, 0.3); chip(ctx, '?', 870, 1150, kq, { r: 90, fs: 1.5, bg: C.ochre, rot: Math.sin(t * 5) * 0.12 });
    face(ctx, 160, 1700, 0.75, t, { ...DA, tongue: t > w(6, 'dinner') - 0.2, wide: true, lookX: 10, lookY: -8, collar: C.terra });
  };
  const DOTS = (() => { const r = H.rng('dots'), o = []; for (let i = 0; i < 420; i++) o.push([r.range(-200, 1280), r.range(-200, 2100), r.range(8, 18), r() * TAU]); return o; })();
  S.trillion = (ctx, t) => {
    grad(ctx, C.cream, '#ead9bb'); const tz = w(7, 'one') - 0.12, zz = EI(t, tz, tz + 0.5);
    cam(ctx, t, CUT.trillion, CUT.organ, { z0: 1.0, z1: 1.05, cy: 820, cx: 700, punch: [w(7, 'trillion')], pk: 0.08 }); ctx.translate(700, 820); ctx.scale(1 + zz * 1.4, 1 + zz * 1.4); ctx.translate(-700, -820);
    DOTS.forEach(([x, y, r, a]) => circle(ctx, x + Math.sin(t * 0.8 + a) * 16, y + Math.cos(t * 0.7 + a) * 16 - t * 8, r, 'rgba(120,110,100,0.32)'));
    const kr = pop(t, tz, 0.35), pulse = 1 + 0.12 * Math.sin(t * 8);
    circle(ctx, 700, 820, 22 * (1 + kr * 0.6), C.terra); if (kr > 0) { ctx.beginPath(); ctx.arc(700, 820, 60 * kr * pulse, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = C.terra; ctx.stroke(); }
    // the nose comes up from below, sniffing toward the one dot
    ctx.setTransform(BASE); cam(ctx, t, CUT.trillion, CUT.organ, { z0: 1.0, z1: 1.06, cy: 1500 });
    face(ctx, 540, 1950 - EO(t, CUT.trillion, w(7, 'nose') + 0.2) * 160, 1.6, t, { ...DA, sniff: true, wide: t > tz, lookY: -14 });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, '1 IN 1,000,000,000,000', 540, 340, pop(t, w(7, 'trillion') - 0.15, 0.35), { size: 74, bg: C.terra, col: C.white });
    pill(ctx, 'ONE SMELLY BIT', 540, 520, pop(t, w(7, 'smelly') - 0.1) * (1 - ph(t, w(7, 'trillion') - 0.2, w(7, 'trillion'))), { size: 64, bg: C.cream }); ctx.restore();
  };
  S.organ = (ctx, t) => {
    grad(ctx, C.plumL, '#e4cfe4'); cam(ctx, t, CUT.organ, CUT.hands, { z0: 1.02, z1: 1.12, cy: 980, cx: 600, punch: [w(8, 'organ'), w(8, 'mouth')] });
    // big side profile head, cut open: nasal passage, roof of mouth, the organ
    at(ctx, 360, 1050, 0.92, Math.sin(t * 1.5) * 0.02, () => {
      fillRR(ctx, -360, 60, 300, 700, 120, C.tan); circle(ctx, -80, -60, 330, C.tan); ell(ctx, 300, 40, 300, 160, 0.08, C.tanL); ell(ctx, 300, 40, 300, 160, 0.08, C.tan);
      ell(ctx, 330, 0, 260, 120, 0.06, C.tanL);
      at(ctx, -200, -330, 1, 0.5 + Math.sin(t * 2.2) * 0.06, () => ell(ctx, 0, 130, 100, 210, 0, C.tanD));
      const blink = (t + 0.4) % 2.7 < 0.12; if (blink) line(ctx, [[0, -150], [70, -150]], 14, C.ink); else { circle(ctx, 40, -150, 46, C.white); circle(ctx, 52, -146, 24, C.ink); circle(ctx, 58, -156, 8, C.white); }
      ell(ctx, 560, -40, 58, 44, 0, C.ink);
      // cutaway: nasal passage (cream) above, mouth (dark) below, the roof between
      ctx.save(); ctx.beginPath(); ctx.ellipse(310, 20, 230, 100, 0.06, 0, TAU); ctx.clip();
      fillRR(ctx, 60, -100, 520, 110, 50, '#fbecd6'); for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(140 + i * 85, -40, 34, Math.PI, 0); ctx.lineWidth = 10; ctx.strokeStyle = C.tanD; ctx.stroke(); }
      fillRR(ctx, 40, 40, 560, 140, 40, C.mouth); fillRR(ctx, 40, 18, 560, 30, 15, C.terraD);
      ctx.restore();
      const ko = pop(t, w(8, 'second') - 0.1, 0.35), pl = 1 + 0.08 * Math.sin(t * 7); if (ko > 0) { at(ctx, 300, 22, ko * pl, 0.06, () => { ell(ctx, 0, 0, 92, 26, 0, C.plum); ell(ctx, -30, -8, 26, 8, 0, C.plumL); }); ctx.beginPath(); ctx.arc(300, 22, 150 * ko * pl, 0, TAU); ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(122,78,126,0.6)'; ctx.stroke(); }
      for (let i = 0; i < 3; i++) { const u = ((t * 0.9 + i * 0.33) % 1); molecule(ctx, H.lerp(720, 380, u), -60 + Math.sin(u * 6 + i) * 30, 0.6 * (1 - u * 0.5), t, i + 3); }
      ctx.beginPath(); ctx.arc(300, 140, 260, -1.95, -1.25); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(0,0,0,0)'; ctx.stroke();
    });
    const kr = pop(t, w(8, 'roof') - 0.1, 0.3); if (kr > 0) at(ctx, 720, 1330, kr, 0, () => { line(ctx, [[0, 0], [0, -200]], 22, C.ink); poly(ctx, [[0, -240], [-34, -190], [34, -190]], C.ink); });
    pill(ctx, 'ROOF OF THE MOUTH', 640, 1440, kr, { size: 54, bg: C.cream });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'A SECOND SMELL ORGAN', 540, 340, pop(t, w(8, 'second') - 0.1), { size: 70, bg: C.plum, col: C.white });
    pill(ctx, "JACOBSON'S ORGAN", 540, 500, pop(t, w(8, 'organ') - 0.05), { size: 54, bg: C.cream }); ctx.restore();
  };
  S.hands = (ctx, t) => {
    grad(ctx, C.denimL, '#d9e3f1'); cam(ctx, t, CUT.hands, CUT.paper, { z0: 1.03, z1: 1.1, cy: 1050, punch: [w(9, 'shake')] });
    for (let i = 0; i < 5; i++) fillRR(ctx, 60 + i * 210, 300, 150, 600, 20, 'rgba(255,255,255,0.35)');
    person(ctx, 260, 1500, 1.25, t, { skin: C.skinA, skinD: C.skinAD, shirt: C.denimD, tie: C.terra, seed: 0 });
    person(ctx, 820, 1500, 1.25, t, { flip: true, skin: C.skinB, skinD: C.skinBD, shirt: C.plum, tie: C.ochre, hair: C.choc, seed: 1.3 });
    const sh = Math.sin(t * 16) * 22 * (t > w(9, 'shake') - 0.1 ? 1 : 0.2);
    line(ctx, [[330, 1400], [490, 1440 + sh]], 70, C.denimD); line(ctx, [[750, 1400], [590, 1440 + sh]], 70, C.plum);
    ell(ctx, 510, 1442 + sh, 52, 40, 0, C.skinA); ell(ctx, 570, 1442 + sh, 52, 40, 0, C.skinB);
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'HUMANS', 540, 340, pop(t, w(9, 'humans') - 0.1), { size: 96, bg: C.cream }); ctx.restore();
  };
  S.paper = (ctx, t) => {
    park(ctx, t, { top: '#f3e2c0' }); cam(ctx, t, CUT.paper, CUT.end, { z0: 1.06, z1: 1.14, cy: 1150, cx: 520, punch: [w(9, 'paperwork')] });
    sniffPair(ctx, t, { glasses: true, clipboard: w(9, 'check') - 0.05 });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'DOGS', 540, 340, pop(t, w(9, 'dogs') - 0.1), { size: 96, bg: C.ochre }); ctx.restore();
  };
  S.end = (ctx, t) => {
    park(ctx, t); const te = w(10, 'sniffing') - 0.1;
    if (t < w(10, 'what') - 0.1) { cam(ctx, t, CUT.end, w(10, 'what'), { z0: 1.06, z1: 1.12, cy: 1150, cx: 520 }); sniffPair(ctx, t, { sniffA: 1 - EO(t, CUT.end + 0.1, CUT.end + 0.5), aUp: EO(t, CUT.end + 0.1, CUT.end + 0.5), lookAX: 2, lookAY: -6, aWide: true }); }
    else { cam(ctx, t, w(10, 'what') - 0.1, CUT.loop, { z0: 1.0, z1: 1.18, cy: 1000, punch: [w(10, 'you')] }); grad(ctx, C.sky, C.skyT, 0, 1200); fillRR(ctx, -600, 1300, W + 1200, 900, 0, C.grass);
      const near = EI(t, te, CUT.loop); face(ctx, 540, 1050, 1.25 + near * 0.6, t, { ...DA, sniff: t > te, wide: true, collar: C.terra, lookY: 4 });
      chip(ctx, '?', 870, 620, pop(t, w(10, 'read') - 0.1, 0.3), { r: 90, fs: 1.5, bg: C.ochre, rot: Math.sin(t * 5) * 0.12 }); }
    ctx.save(); ctx.setTransform(BASE); pill(ctx, "WHAT'S ON YOUR CARD?", 540, 340, pop(t, w(10, 'honest') - 0.1), { size: 72, bg: C.terra, col: C.white }); ctx.restore();
  };
  // loop: the last half-second is the opening shot again, so a replay runs straight on
  S.loop = (ctx, t) => { park(ctx, t); cam(ctx, t, CUT.loop, DURATION, { z0: 1.17, z1: 1.2, cy: 1180, cx: 540 }); sniffPair(ctx, t, {}); };

  // ---------- captions ----------
  const NUM = { sixtyfour: '64', 'sixty-four': '64' };
  const CAPS = (() => { const out = []; P.forEach((p) => { const tx = p.t.split(/\s+/); let g = []; const flush = (j) => { if (g.length) out.push({ s: g[0][1], e: j + 1 < p.w.length ? p.w[j + 1][1] : p.e + 0.25, grp: g.filter((q) => q[0]) }); g = []; };
      tx.forEach((s, j) => { let lab = s.replace(/[.,:!?]/g, ''); if (NUM[lab.toLowerCase()]) lab = NUM[lab.toLowerCase()]; g.push([lab, p.w[j][1]]); if (g.length === 3 || /[.,:?!]$/.test(s)) flush(j); }); flush(tx.length - 1); }); return out; })();
  const CUTS = Object.values(CUT);
  function captions(ctx, t) {
    if (t < 1.72) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c || !c.grp.length) return; const last = c.grp[c.grp.length - 1][1];
    if (CUTS.some((x) => x > last + 0.05 && t >= x)) return;
    const size = 92; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 110) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, 1560); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.ochreL : C.white; ctx.globalAlpha = on ? 1 : 0.6; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }
  // ---------- transitions: puff-cloud wipes, whips and hard cuts ----------
  const ORDER = [['hook', 0], ['nose', CUT.nose, 'cut'], ['tail', CUT.tail, 'puff', 540, 900], ['sacs', CUT.sacs, 'cut'], ['leak', CUT.leak, 'whip'], ['study', CUT.study, 'puff', 540, 900],
    ['diff', CUT.diff, 'whip'], ['card', CUT.card, 'puff', 540, 1000], ['boy', CUT.boy, 'cut'], ['health', CUT.health, 'cut'], ['dinner', CUT.dinner, 'cut'], ['trillion', CUT.trillion, 'puff', 540, 900],
    ['organ', CUT.organ, 'whip'], ['hands', CUT.hands, 'puff', 540, 1000], ['paper', CUT.paper, 'cut'], ['end', CUT.end, 'whip'], ['loop', CUT.loop, 'cut']];
  const HALF = { puff: 0.18, whip: 0.13, cut: 0 }; let GRN = null, BASE = null;
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + HALF[ORDER[i + 1][2]]) i++;
    const cur = ORDER[i], nx = ORDER[i + 1], draw = (n) => { ctx.save(); BASE = ctx.getTransform(); S[n](ctx, t); ctx.restore(); };
    if (nx && nx[2] !== 'cut' && t >= nx[1] - HALF[nx[2]]) { const h = HALF[nx[2]], u = EI(t, nx[1] - h, nx[1] + h);
      if (nx[2] === 'whip') { [[cur[0], -u * W], [nx[0], (1 - u) * W]].forEach(([n, x]) => { ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W, HH); ctx.clip(); ctx.translate(x, 0); draw(n); ctx.restore(); }); }
      else { const x = nx[3] || 540, y = nx[4] || 900, r = u * 1450; draw(cur[0]); if (r > 1) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); draw(nx[0]); ctx.restore();
        for (let j = 0; j < 16; j++) { const a = (j / 16) * TAU + u * 2; circle(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, 70 + (j % 3) * 30, j % 2 ? C.cream : C.oliveL); } } }
    } else draw(cur[0]);
    captions(ctx, t); H.vignette(ctx, Wd, Hd, 0.16, '43,42,58');
    if (!GRN || GRN.width !== Wd) { GRN = H.layer(Wd, Hd); const gc = GRN.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 7, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.abs(n) * (n > 0 ? 3 : 1.2); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GRN, 0, 0);
  }
  // ---------- sound: every action its real sound, synthesized (no recordings this run) ----------
  function scoreSound(k) {
    const pp = (t, f = 620, g = 0.45, minor = true) => k.play('pop', Math.max(0, t), { f, gain: g, minor });
    // a dog sniff = 3-5 quick nasal inhales: band-passed air, 60-90 ms each, ~8 per second
    const sniff = (t, n = 4, g = 0.5) => { for (let i = 0; i < n; i++) k.noise(t + i * 0.12, { dur: 0.075, color: 'pink', filter: 'bandpass', f: 2600 + (i % 2) * 500, q: 1.4, gain: 0.22 * g, a: 0.02 }); };
    const tags = (t, g = 0.3) => { for (let i = 0; i < 3; i++) k.play('tick', t + i * 0.09, { f: 5200 + i * 400, gain: g, minor: true }); }; // collar tags jingling
    ORDER.slice(1).forEach(([, c, m]) => { if (m === 'whip') k.play('whoosh', c - 0.2, { dur: 0.42, gain: 0.4, top: 1700 }); else if (m === 'puff') k.play('whoosh', c - 0.22, { dur: 0.5, gain: 0.35, top: 900 }); else k.play('swish', c - 0.05, { dur: 0.14, gain: 0.22, minor: true }); });
    sniff(0.02, 5, 0.9); tags(0.4); sniff(w(0, 'sniff') - 0.05, 4, 0.8); k.play('pop', w(0, 'butts') - 0.05, { f: 420, gain: 0.5 });
    const t64 = w(0, 'sixtyfour') - 0.1; k.play('count', t64, { dur: 0.9, gain: 0.25 }); for (let i = 0; i < 12; i++) pp(t64 + i * 0.075, 380 + i * 35, 0.2); sniff(CUT.nose + 0.05, 6, 0.6); k.play('ding', w(0, 'chemicals'), { f: 'E5', gain: 0.22 });
    k.play('swish', w(1, 'tail') - 0.1, { dur: 0.25, gain: 0.3 }); tags(w(1, 'tail') - 0.05, 0.25); k.play('stamp', w(1, 'under') - 0.05, { gain: 0.25 });
    pp(w(1, 'two') - 0.05, 520, 0.45, false); pp(w(1, 'two') + 0.12, 620, 0.45, false); k.play('blip', w(1, 'scent'), { f: 'G5', gain: 0.25 });
    for (let i = 0; i < 5; i++) k.noise(w(2, 'leak') + i * 0.18, { dur: 0.25, color: 'pink', filter: 'lowpass', f: 700, gain: 0.12, a: 0.08, minor: true });
    k.play('slap', w(2, 'fishysmelling') - 0.05, { gain: 0.3 }); k.play('jump', w(2, 'fishysmelling'), { gain: 0.3 }); sniff(w(2, 'mix') - 0.1, 4, 0.7);
    pp(w(3, 'one') - 0.1, 500, 0.4, false); const ts = w(3, 'sixtyfour') - 0.12; k.play('count', ts, { dur: 0.8, gain: 0.25 }); for (let i = 0; i < 16; i++) k.play('tick', ts + i * 0.05, { gain: 0.2, minor: true }); k.play('success', w(3, 'chemicals'), { gain: 0.25 });
    for (let i = 0; i < 3; i++) pp(w(4, 'every') - 0.1 + i * 0.12, 440 + i * 90, 0.4); for (let i = 0; i < 3; i++) k.play('click', w(4, 'mix') + i * 0.12, { gain: 0.3, minor: true });
    sniff(w(5, 'sniff') - 0.15, 4, 0.8); k.play('paper', w(5, 'business') - 0.2, { dur: 0.35, gain: 0.5 }); k.play('slap', w(5, 'card') - 0.05, { gain: 0.35 });
    pp(w(6, 'boy') - 0.1, 600, 0.4); k.play('tick', w(6, 'girl'), { f: 3000, gain: 0.35 }); pp(w(6, 'healthy') - 0.1, 660, 0.4); k.play('tick', w(6, 'sick'), { f: 3000, gain: 0.35 });
    k.play('tock', w(6, 'what') - 0.1, { f: 520, gain: 0.4 }); for (let i = 0; i < 6; i++) k.play('tick', w(6, 'what') + i * 0.05, { f: 2200 + i * 150, gain: 0.2, minor: true }); k.noise(w(6, 'dinner'), { dur: 0.35, color: 'pink', filter: 'bandpass', f: 1500, q: 2, gain: 0.08, minor: true });
    sniff(CUT.trillion + 0.1, 6, 0.7); k.play('riser', w(7, 'one') - 0.7, { dur: 0.7, gain: 0.18 }); k.play('impact', w(7, 'one') - 0.05, { gain: 0.45 }); k.play('ding', w(7, 'trillion') - 0.05, { f: 'A5', gain: 0.3 });
    k.play('blip', w(8, 'second') - 0.05, { f: 'E5', gain: 0.25 }); for (let i = 0; i < 4; i++) k.play('blip', w(8, 'organ') + i * 0.1, { f: ['C5', 'E5', 'G5', 'C6'][i], gain: 0.16, minor: true }); k.play('pop', w(8, 'roof') - 0.1, { f: 520, gain: 0.4 });
    for (let i = 0; i < 6; i++) k.noise(w(9, 'shake') + i * 0.065, { dur: 0.04, color: 'pink', filter: 'bandpass', f: 1200, q: 1, gain: 0.2, minor: true }); pp(w(9, 'humans') - 0.1, 480, 0.35);
    sniff(w(9, 'dogs') - 0.05, 3, 0.7); k.play('paper', w(9, 'check') - 0.1, { dur: 0.3, gain: 0.35 }); for (let i = 0; i < 3; i++) k.play('stroke', w(9, 'check') + i * 0.25, { dur: 0.12, material: 'pen', gain: 0.4 });
    tags(CUT.end + 0.1, 0.3); pp(w(10, 'what') - 0.1, 560, 0.4, false); sniff(w(10, 'sniffing') - 0.05, 6, 0.9); k.play('pop', w(10, 'you') - 0.03, { f: 700, gain: 0.5 }); sniff(CUT.loop + 0.05, 4, 0.9);
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.CUTS_ = CUT;
})();
