// ===== Flat-Vector Science (Chilean scrub palette: dusty rose, adobe sand, sage, slate blue, mustard, plum ink; no neon), vertical 1080x1920:
// "Why does a tarantula flick its butt hair?" (urticating setae flicked off the abdomen with leg IV, barbed, types up to ~1.8 mm, ~90% of
// New World species, woven into egg sacs and moult mats, replaced at the moult: Bertani & Guadanucci 2013, Zoologia (SciELO); River Legacy;
// 2009 Leeds case, Chilean rose tarantula, red watery eye for 3 weeks, about a dozen hairs in the cornea, too small to remove: The Lancet via Live Science) =====
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%:-=×,~')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":2.41,"t":"Never let a tarantula turn its back on you.","w":[["never",0.25],["let",0.57],["a",0.76],["tarantula",0.82],["turn",1.4],["its",1.65],["back",1.84],["on",2.09],["you",2.22]]},{"s":2.93,"e":4.25,"t":"Its butt hair is a weapon.","w":[["its",2.93],["butt",3.13],["hair",3.4],["is",3.66],["a",3.79],["weapon",3.86]]},{"s":4.82,"e":6.57,"t":"It rubs its back legs over its butt,","w":[["it",4.82],["rubs",4.95],["its",5.2],["back",5.38],["legs",5.63],["over",5.88],["its",6.13],["butt",6.32]]},{"s":6.97,"e":8.95,"t":"and a cloud of tiny hairs flies off.","w":[["and",6.97],["a",7.18],["cloud",7.26],["of",7.61],["tiny",7.75],["hairs",8.03],["flies",8.39],["off",8.74]]},{"s":9.32,"e":10.96,"t":"Each one is a little harpoon.","w":[["each",9.32],["one",9.6],["is",9.82],["a",9.96],["little",10.03],["harpoon",10.46]]},{"s":11.17,"e":13.12,"t":"A sharp tip, and rows of barbs.","w":[["a",11.17],["sharp",11.26],["tip",11.68],["and",11.94],["rows",12.19],["of",12.53],["barbs",12.7]]},{"s":13.61,"e":16.08,"t":"Up your nose. Into your skin. Itch, itch, itch.","w":[["up",13.61],["your",13.76],["nose",14.05],["into",14.34],["your",14.63],["skin",14.92],["itch",15.21],["itch",15.5],["itch",15.79]]},{"s":17.03,"e":18.22,"t":"Or right into your eye.","w":[["or",17.03],["right",17.16],["into",17.49],["your",17.75],["eye",18.02]]},{"s":18.82,"e":22.84,"t":"In 2009, a man in England cleaned his tarantula's tank.","w":[["in",18.82],["2009",19.01],["a",19.38],["man",19.48],["in",19.76],["england",19.94],["cleaned",20.6],["his",21.25],["tarantulas",21.53],["tank",22.46]]},{"s":23.5,"e":25.37,"t":"His eye stayed red for three weeks.","w":[["his",23.5],["eye",23.7],["stayed",23.9],["red",24.3],["for",24.5],["three",24.7],["weeks",25.04]]},{"s":26.03,"e":28.76,"t":"Doctors found about a dozen hairs stuck in his cornea.","w":[["doctors",26.03],["found",26.46],["about",26.77],["a",27.08],["dozen",27.14],["hairs",27.45],["stuck",27.76],["in",28.07],["his",28.2],["cornea",28.38]]},{"s":29.02,"e":30.31,"t":"Too tiny to pull out.","w":[["too",29.02],["tiny",29.26],["to",29.59],["pull",29.75],["out",30.07]]},{"s":31.12,"e":33.33,"t":"The weird part? The spider goes bald.","w":[["the",31.12],["weird",31.35],["part",31.73],["the",32.04],["spider",32.26],["goes",32.72],["bald",33.03]]},{"s":33.63,"e":36.04,"t":"That bare patch on its backside is spent ammo.","w":[["that",33.63],["bare",33.89],["patch",34.15],["on",34.48],["its",34.61],["backside",34.8],["is",35.33],["spent",35.46],["ammo",35.78]]},{"s":36.44,"e":39.14,"t":"It only grows back when the spider sheds its skin.","w":[["it",36.44],["only",36.58],["grows",36.85],["back",37.19],["when",37.46],["the",37.73],["spider",37.93],["sheds",38.33],["its",38.67],["skin",38.87]]},{"s":39.63,"e":41.24,"t":"Some weave them into their egg sacs.","w":[["some",39.63],["weave",39.85],["them",40.13],["into",40.35],["their",40.58],["egg",40.85],["sacs",41.02]]},{"s":41.37,"e":42.78,"t":"Most ants won't cross them.","w":[["most",41.37],["ants",41.64],["wont",41.91],["cross",42.18],["them",42.51]]},{"s":43.33,"e":46.55,"t":"Nine in ten tarantulas from the Americas do this.","w":[["nine",43.33],["in",43.65],["ten",43.81],["tarantulas",44.05],["from",44.86],["the",45.18],["americas",45.42],["do",46.06],["this",46.23]]},{"s":46.68,"e":49.36,"t":"So if one turns its back on you, do you stay, or run?","w":[["so",46.68],["if",46.82],["one",46.96],["turns",47.17],["its",47.52],["back",47.73],["on",48.02],["you",48.16],["do",48.37],["you",48.51],["stay",48.72],["or",49.0],["run",49.14]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.t }));
  const w = (i, word, n = 0) => { const xs = P[i].w.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = {
    weapon: P[1].s - 0.15, rub: P[2].s - 0.15, cloud: P[3].s - 0.1, harpoon: P[4].s - 0.2, barbs: P[5].s - 0.1, nose: P[6].s - 0.15,
    skin: w(6, 'into') - 0.1, itch: w(6, 'itch') - 0.1, eye: P[7].s - 0.25, man: P[8].s - 0.15, weeks: P[9].s - 0.2, dozen: P[10].s - 0.2,
    tiny: P[11].s - 0.12, bald: P[12].s - 0.2, ammo: P[13].s - 0.12, molt: P[14].s - 0.12, egg: P[15].s - 0.2, americas: P[17].s - 0.1,
    end: P[18].s - 0.15, loop: DURATION - 0.55,
  };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, d = 0.28) => (t <= a ? 0 : H.ease.back(ph(t, a, a + d)));
  const C = {
    ink: '#2e2433', white: '#ffffff', cream: '#fbf1e4', sand: '#ecd3ad', sandD: '#d8b788', sandL: '#f6e5c8', adobe: '#c98b62', adobeD: '#a86c48',
    sky: '#f3dcc8', skyT: '#e9c2a8', sage: '#9db79a', sageD: '#7a9877', sageL: '#c5d8bf', slate: '#5f7894', slateD: '#475c75', slateL: '#b5c6d8',
    mustard: '#e0a93b', mustardD: '#bf8a22', mustardL: '#f4d58c', plum: '#6e4a6a', rose: '#c98a8a', roseD: '#a86767', roseL: '#e8b9b3',
    body: '#5a3a3e', bodyD: '#43292e', bodyL: '#7d5458', hair: '#e2b49c', hairD: '#c99179', bare: '#b8a3a6', bareL: '#d6c6c8',
    skin: '#eab796', skinD: '#cf9775', skin2: '#9b6447', skin2D: '#7d4c33', red: '#d9574f', glass: 'rgba(206,226,236,0.35)',
  };
  const rr = (ctx, x, y, a, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, a, h, r); };
  const fillRR = (ctx, x, y, a, h, r, col) => { rr(ctx, x, y, a, h, r); ctx.fillStyle = col; ctx.fill(); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const ell = (ctx, x, y, rx, ry, rot, col) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const poly = (ctx, pts, col) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const line = (ctx, pts, lw, col, cap = 'round') => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.stroke(); };
  const at = (ctx, x, y, s, r, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r || 0); if (Array.isArray(s)) ctx.scale(s[0], s[1]); else ctx.scale(s, s); fn(); ctx.restore(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(46,36,51,0.10)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, wt = 700) => `${wt} ${size}px "Fredoka"`;
  const text = (ctx, s, x, y, size, col, align = 'center') => { ctx.save(); ctx.font = font(size); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size) => { ctx.save(); ctx.font = font(size); const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const pill = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; let size = o.size || 64; while (measure(ctx, s, size) + size * 1.2 > W - 80) size -= 2; const wd = measure(ctx, s, size) + size * 1.2, h = size * 1.6;
    x = H.clamp(x, wd / 2 + 40, W - wd / 2 - 40);
    at(ctx, x, y, k, o.rot || 0, () => { longShadow(ctx, (c) => fillRR(ctx, -wd / 2, -h / 2, wd, h, h / 2, c || o.bg || C.cream), 15); text(ctx, s, 0, 4, size, o.col || C.ink); }); };
  const chip = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; const r = o.r || 60; at(ctx, x, y, k, o.rot || 0, () => { circle(ctx, 6, 10, r, 'rgba(46,36,51,0.22)'); circle(ctx, 0, 0, r, o.bg || C.mustard); text(ctx, String(s), 0, 4, r * (o.fs || 1.0), o.col || C.ink); }); };
  const cam = (ctx, t, a, b, o = {}) => { const u = EI(t, a, b); let z = H.lerp(o.z0 ?? 1.02, o.z1 ?? 1.1, u); (o.punch || []).forEach((p) => { z *= 1 + (o.pk || 0.05) * EO(t, p - 0.04, p + 0.14) * (1 - 0.7 * ph(t, p + 0.3, p + 1)); });
    const sh = o.shake ? o.shake * Math.max(0, 1 - (t - o.shakeT) / 0.4) * (t > o.shakeT ? 1 : 0) : 0;
    const cx = o.cx ?? 540, cy = o.cy ?? 900; ctx.translate(cx + H.lerp(0, o.dx || 0, u) + Math.sin(t * 1.3) * 10 + Math.sin(t * 47) * sh, cy + H.lerp(0, o.dy || 0, u) + Math.cos(t * 1.1) * 9 + Math.cos(t * 53) * sh); ctx.rotate(Math.sin(t * 0.8) * 0.008 + (o.tilt || 0)); ctx.scale(z, z); ctx.translate(-cx, -cy); };
  const grad = (ctx, c0, c1, y0 = 0, y1 = HH) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, HH + 1200); };
  const radial = (ctx, x, y, r, c0, c1) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, HH + 1200); };

  // ---------- terrarium floor (top-down): sand, pebbles, cork bark, a leaf ----------
  const PEB = (() => { const r = H.rng('peb'), o = []; for (let i = 0; i < 70; i++) o.push([r.range(-200, 1280), r.range(-200, 2100), r.range(8, 26), r.int(0, 3)]); return o; })();
  function floor(ctx, t, o = {}) {
    grad(ctx, o.c0 || C.sandL, o.c1 || C.sand); const pc = [C.sandD, C.adobe, C.sageL, C.bareL];
    PEB.forEach(([x, y, r, c]) => ell(ctx, x, y, r * 1.2, r, c, pc[c]));
    if (!o.noBark) at(ctx, 140, 360, 1, -0.3, () => { fillRR(ctx, -260, -70, 520, 140, 70, C.adobeD); for (let i = 0; i < 6; i++) line(ctx, [[-220 + i * 80, -40], [-190 + i * 80, 40]], 10, C.adobe); });
    if (!o.noLeaf) at(ctx, 930, 1260, 1, 0.6 + Math.sin(t * 1.2) * 0.04, () => { ell(ctx, 0, 0, 120, 52, 0, C.sage); line(ctx, [[-110, 0], [110, 0]], 8, C.sageD); });
  }

  // ---------- tarantula, top-down. Origin between carapace and abdomen, faces -y at rot 0 ----------
  // o: rot, walk, rub (0..1 scratch), bald (0..1), wide, flick (hair burst), seed, look, molt
  const LEGA = [-1.05, -0.45, 0.2, 0.75]; // leg angles (from +x, y down), right side, legs I..IV
  const FUZZ = (() => { const r = H.rng('fuzz'), o = []; for (let i = 0; i < 90; i++) o.push([r() * TAU, r.range(0.85, 1.05), r.range(10, 22)]); return o; })();
  function legPts(side, i, t, o) {
    const a0 = LEGA[i], sw = o.walk ? Math.sin(t * 9 + i * 1.7 + (side > 0 ? 0 : Math.PI)) * 0.16 * o.walk : Math.sin(t * 1.6 + i + side) * 0.03;
    const a = a0 + sw, ax = side * Math.cos(a) * 70, ay = -60 + Math.sin(a) * 80;
    const L1 = 175 + (i === 0 ? 15 : 0), L2 = 185, bend = (i < 2 ? -0.55 : 0.6) * side;
    const kx = ax + side * Math.cos(a) * L1, ky = ay + Math.sin(a) * L1 - 10;
    const b = Math.atan2(ky - ay, kx - ax) + bend;
    return [[ax, ay], [kx, ky], [kx + Math.cos(b) * L2, ky + Math.sin(b) * L2]];
  }
  function legDraw(ctx, pts, col, fz = 1) {
    const [a, k, e] = pts; line(ctx, [a, k], 34, col); line(ctx, [k, e], 26, col);
    // rose knee band + bristles
    circle(ctx, k[0], k[1], 20, C.rose);
    for (let q = 0.15; q < 0.95; q += 0.14) { const x = H.lerp(k[0], e[0], q), y = H.lerp(k[1], e[1], q), dx = e[1] - k[1], dy = -(e[0] - k[0]), n = Math.hypot(dx, dy) || 1;
      line(ctx, [[x + dx / n * 12, y + dy / n * 12], [x + dx / n * 24 * fz, y + dy / n * 24 * fz]], 4, C.bodyL); line(ctx, [[x - dx / n * 12, y - dy / n * 12], [x - dx / n * 24 * fz, y - dy / n * 24 * fz]], 4, C.bodyL); }
    circle(ctx, e[0], e[1], 15, C.bodyD);
  }
  function tarantula(ctx, x, y, s, t, o = {}) {
    at(ctx, x, y, s, o.rot || 0, () => {
      const br = 1 + 0.02 * Math.sin(t * 2.6 + (o.seed || 0)), bald = o.bald || 0, rub = o.rub || 0;
      ell(ctx, 18, 40, 240, 330, 0, 'rgba(46,36,51,0.16)');
      // legs (IV drawn later when rubbing)
      [1, -1].forEach((sd) => [0, 1, 2, 3].forEach((i) => { if (i === 3 && rub > 0) return; legDraw(ctx, legPts(sd, i, t, o), C.body); }));
      // pedipalps
      [1, -1].forEach((sd) => { const sw = Math.sin(t * 3 + sd) * 0.1; line(ctx, [[sd * 40, -160], [sd * 80, -230 + sw * 40], [sd * 62, -290]], 26, C.body); circle(ctx, sd * 62, -290, 16, C.bodyD); });
      // abdomen with hair fringe
      at(ctx, 0, 150, [br, br], 0, () => {
        FUZZ.forEach(([a, r, l]) => { const ex = Math.cos(a) * 150 * r, ey = Math.sin(a) * 190 * r; line(ctx, [[ex, ey], [ex + Math.cos(a) * l, ey + Math.sin(a) * l]], 6, C.bodyL); });
        ell(ctx, 0, 0, 150, 190, 0, C.body); ell(ctx, -40, -60, 50, 70, -0.3, 'rgba(255,255,255,0.06)');
        // the urticating patch on top of the abdomen
        ell(ctx, 0, 30, 96, 124, 0, C.hair);
        const hr = H.rng('patch' + (o.seed || 0)); for (let i = 0; i < 46; i++) { const a = hr() * TAU, d = Math.sqrt(hr()), px = Math.cos(a) * d * 86, py = 30 + Math.sin(a) * d * 112, ra = a + Math.sin(t * 4 + i) * 0.2 * (o.bristle || 0.3);
          line(ctx, [[px, py], [px + Math.cos(ra) * 18, py + Math.sin(ra) * 18]], 5, C.hairD); }
        if (bald > 0.01) { ell(ctx, 0, 30, 92 * bald, 118 * bald, 0, C.bare); ell(ctx, -24 * bald, 0, 30 * bald, 46 * bald, -0.3, C.bareL); }
      });
      if (rub > 0) [1, -1].forEach((sd, j) => { const ph0 = Math.sin(t * 22 + j * Math.PI), tip = [sd * (20 + ph0 * 50), 150 + ph0 * 30], a = [sd * 60, -20], kx = sd * 230, ky = 120;
        legDraw(ctx, [[a[0], a[1]], [H.lerp(legPts(sd, 3, t, o)[1][0], kx, rub), H.lerp(legPts(sd, 3, t, o)[1][1], ky, rub)], [H.lerp(legPts(sd, 3, t, o)[2][0], tip[0], rub), H.lerp(legPts(sd, 3, t, o)[2][1], tip[1], rub)]], C.body); });
      // carapace
      ell(ctx, 0, -80, 118, 120, 0, C.bodyD); ell(ctx, 0, -84, 104, 106, 0, C.body);
      for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i - 3.5) * 0.42; line(ctx, [[Math.cos(a) * 30, -80 + Math.sin(a) * 30], [Math.cos(a) * 92, -80 + Math.sin(a) * 92]], 6, C.bodyD); }
      // chelicerae
      ell(ctx, -30, -188, 32, 40, 0.15, C.bodyD); ell(ctx, 30, -188, 32, 40, -0.15, C.bodyD);
      // cute cartoon eyes on the eye mound
      const blink = ((t + (o.seed || 0)) % 3.3) < 0.12 && t > 0.3, lx = o.lookX || 0, ly = o.lookY ?? -4, er = o.wide ? 30 : 25;
      [-1, 1].forEach((k) => { const ex = k * 34, ey = -140; if (blink) line(ctx, [[ex - 22, ey], [ex + 22, ey]], 9, C.ink); else { circle(ctx, ex, ey, er, C.white); circle(ctx, ex + lx, ey + ly, er * 0.52, C.ink); circle(ctx, ex + lx + 5, ey + ly - 6, er * 0.18, C.white); } });
      if (o.brow) [-1, 1].forEach((k) => line(ctx, [[k * 14, -176], [k * 56, -186 + o.brow * 12]], 8, C.ink));
    });
  }
  // abdomen-top point in world coords (for hair bursts)
  const abdOf = (x, y, s, rot) => [x - Math.sin(rot) * 180 * s, y + Math.cos(rot) * 180 * s];

  // ---------- flying hairs ----------
  const HAIRS = (() => { const r = H.rng('hairs'), o = []; for (let i = 0; i < 140; i++) o.push([r.range(-0.9, 0.9), r.range(0.4, 1), r.range(14, 30), r() * TAU, r.range(0, 0.6)]); return o; })();
  function hairBurst(ctx, x, y, dir, t, t0, o = {}) { // dir: angle the cloud flies toward
    if (t < t0) return; const n = o.n || 140, sp = o.speed || 900;
    HAIRS.slice(0, n).forEach(([da, v, l, ro, dl], i) => { const tt = t - t0 - dl * (o.spread ?? 1); if (tt < 0) return; const a = dir + da * (o.cone || 0.7), d = sp * v * (1 - Math.exp(-tt * 1.6)) / 1.6 * 1.6;
      const px = x + Math.cos(a) * d + Math.sin(tt * 3 + i) * 18, py = y + Math.sin(a) * d + tt * 30, al = H.clamp(1.4 - tt * (o.fade ?? 0.35)); if (al <= 0) return;
      ctx.save(); ctx.globalAlpha = al; at(ctx, px, py, 1, ro + tt * 2, () => { line(ctx, [[-l, 0], [l, 0]], 4.5, o.col || C.hairD); line(ctx, [[l, 0], [l - 7, -5]], 3, o.col || C.hairD); }); ctx.restore(); });
  }

  // ---------- one hair, macro: a harpoon ----------
  function harpoon(ctx, x, y, s, rot, t, o = {}) { at(ctx, x, y, [s, s * 3.2], rot, () => {
    const L = 760; poly(ctx, [[-L / 2, -12], [L / 2 - 60, -14], [L / 2 + 40, 0], [L / 2 - 60, 14], [-L / 2, 12]], o.col || C.hair);
    line(ctx, [[-L / 2 + 20, -4], [L / 2 - 80, -6]], 5, 'rgba(255,255,255,0.45)');
    const kb = o.barbs ?? 1; for (let i = 0; i < 9; i++) { const k = H.clamp(kb * 9 - i); if (k <= 0) continue; const bx = L / 2 - 110 - i * 62;
      [-1, 1].forEach((sd) => poly(ctx, [[bx, sd * 6], [bx - 58 * k, sd * (12 + 30 * k)], [bx - 26 * k, sd * 6]], o.barbCol || C.hairD)); }
    if (o.glint) { const g = (t * 1.5) % 1; ctx.save(); ctx.globalAlpha = 1 - g; at(ctx, L / 2 + 40, 0, 0.6 + g, t * 2, () => { poly(ctx, [[0, -40], [8, -8], [40, 0], [8, 8], [0, 40], [-8, 8], [-40, 0], [-8, -8]], C.white); }); ctx.restore(); }
  }); }

  // ---------- people ----------
  function hand(ctx, x, y, s, t, o = {}) { at(ctx, x, y, s, (o.rot || 0) + Math.sin(t * 1.8) * 0.03, () => {
    const sk = o.skin || C.skin, skD = o.skinD || C.skinD, cl = o.curl || 0;
    fillRR(ctx, -95, 80, 190, 420, 60, o.sleeve || C.slate); fillRR(ctx, -105, 70, 210, 50, 25, o.cuff || C.slateD);
    ell(ctx, 0, 0, 110, 120, 0, sk);
    [[-70, -0.25, 150], [-24, -0.08, 175], [24, 0.06, 168], [68, 0.22, 140]].forEach(([fx, a, l], i) => at(ctx, fx, -60, 1, a, () => { const ll = l * (1 - cl * 0.55); fillRR(ctx, -22, -ll, 44, ll + 20, 22, sk); ell(ctx, 0, -ll + 18, 13, 9, 0, skD); }));
    at(ctx, 100, 10, 1, 0.9 - cl * 0.4, () => fillRR(ctx, -22, -120, 44, 130, 22, sk));
    (o.bumps || []).forEach(([bx, by, r]) => { circle(ctx, bx, by, r, C.red); circle(ctx, bx - r * 0.3, by - r * 0.3, r * 0.3, 'rgba(255,255,255,0.35)'); });
  }); }
  // profile head facing right; origin at neck base
  function head(ctx, x, y, s, t, o = {}) { at(ctx, x, y, s, (o.rot || 0) + Math.sin(t * 1.7) * 0.02, () => {
    const sk = o.skin || C.skin, skD = o.skinD || C.skinD, b = Math.sin(t * 2.4) * 3;
    fillRR(ctx, -60, -40, 120, 140, 40, skD); fillRR(ctx, -260, 60, 480, 520, 160, o.shirt || C.sage);
    ell(ctx, 0, -230 + b, 190, 210, 0, sk); ell(ctx, 186, -230 + b, 44, 62, 0.25, sk); // nose
    ell(ctx, 30, -400 + b, 200, 90, 0.08, o.hair || C.ink); ell(ctx, -150, -320 + b, 70, 130, 0.2, o.hair || C.ink); ell(ctx, -60, -250 + b, 40, 52, 0, skD);
    const blink = (t % 2.9) < 0.12, ey = -280 + b;
    if (o.squint) line(ctx, [[70, ey], [120, ey - 8]], 10, C.ink); else if (blink) line(ctx, [[72, ey], [118, ey]], 9, C.ink); else { ell(ctx, 96, ey, 26, 22, 0, o.redEye ? '#f6c9c4' : C.white); circle(ctx, 104, ey + 2, 12, C.ink); circle(ctx, 107, ey - 3, 4, C.white); if (o.redEye) { ctx.beginPath(); ctx.ellipse(96, ey, 36, 30, 0, 0, TAU); ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(217,87,79,0.65)'; ctx.stroke(); } }
    line(ctx, [[70, ey - 50 + (o.brow || 0)], [128, ey - 46]], 9, o.hair || C.ink);
    if (o.mouth === 'o') ell(ctx, 140, -130 + b, 20, 24, 0, C.plum); else { ctx.beginPath(); ctx.arc(130, -150 + b, 30, 0.3, 1.3); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; ctx.stroke(); }
    if (o.tear) { const u = (t * 0.9) % 1; ell(ctx, 110, ey + 40 + u * 120, 10, 14, 0, 'rgba(181,198,216,' + (1 - u) + ')'); }
  }); }
  // big front-view eye
  function bigEye(ctx, x, y, s, t, o = {}) { at(ctx, x, y, s, 0, () => {
    const open = o.open ?? 1; ctx.save(); ctx.beginPath(); ctx.moveTo(-360, 0); ctx.quadraticCurveTo(0, -300 * open, 360, 0); ctx.quadraticCurveTo(0, 300 * open, -360, 0); ctx.closePath();
    ctx.fillStyle = o.red ? '#f7d4cf' : C.white; ctx.fill(); ctx.clip();
    if (o.red) for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU, r0 = 330; line(ctx, [[Math.cos(a) * r0, Math.sin(a) * r0 * 0.6], [Math.cos(a) * 200, Math.sin(a) * 120 + 20], [Math.cos(a + 0.2) * 160, Math.sin(a + 0.2) * 100]], 6, 'rgba(217,87,79,0.55)'); }
    const lx = o.lookX || 0; circle(ctx, lx, 0, 150, o.iris || C.slate); circle(ctx, lx, 0, 108, C.slateD); circle(ctx, lx, 0, 66, C.ink); circle(ctx, lx - 50, -50, 26, C.white); circle(ctx, lx + 40, 40, 10, 'rgba(255,255,255,0.6)');
    (o.stuck || []).forEach(([sx, sy, a, k]) => { if (k <= 0) return; at(ctx, sx, sy, k, a, () => { line(ctx, [[-40, 0], [40, 0]], 9, C.ink); line(ctx, [[40, 0], [28, -10]], 6, C.ink); }); });
    ctx.restore();
    // lids
    ctx.beginPath(); ctx.moveTo(-380, 0); ctx.quadraticCurveTo(0, -310 * open, 380, 0); ctx.lineWidth = 22; ctx.strokeStyle = o.skinD || C.skinD; ctx.lineCap = 'round'; ctx.stroke();
    for (let i = 0; i < 7; i++) { const q = 0.18 + i * 0.11, px = H.lerp(-380, 380, q), py = -2 * (1 - q) * q * 310 * open * 1.0; line(ctx, [[px, py - 4], [px + (q - 0.5) * 40, py - 50]], 9, C.ink); }
  }); }

  // ---------- terrarium (front view) ----------
  function tank(ctx, x, y, s, t, o = {}) { at(ctx, x, y, s, 0, () => {
    fillRR(ctx, -330, -230, 660, 400, 20, 'rgba(206,226,236,0.25)');
    fillRR(ctx, -330, 60, 660, 110, [0, 0, 20, 20], C.sandD); for (let i = 0; i < 9; i++) circle(ctx, -280 + i * 70, 90 + (i % 2) * 20, 12, C.adobe);
    at(ctx, 140, 60, 0.9, 0, () => { fillRR(ctx, -130, -60, 260, 70, 35, C.adobeD); });
    // little side-view tarantula
    at(ctx, o.sx ?? -80, 60, 0.42, 0, () => { for (let i = 0; i < 4; i++) [1, -1].forEach((k) => { const sw = Math.sin(t * 6 + i) * 4; line(ctx, [[k * 20 + i * 18 - 30, -80], [k * 120 + i * 30 - 40, -150 + sw], [k * 170 + i * 30 - 40, 0]], 22, C.body); });
      ell(ctx, -120, -90, 110, 90, 0, C.body); ell(ctx, -140, -120, 60, 40, 0, C.hair); ell(ctx, 50, -80, 80, 60, 0, C.bodyD); circle(ctx, 90, -110, 16, C.white); circle(ctx, 94, -110, 8, C.ink); });
    ctx.beginPath(); ctx.roundRect(-330, -230, 660, 400, 20); ctx.lineWidth = 16; ctx.strokeStyle = C.slateL; ctx.stroke();
    fillRR(ctx, -350, -258 - (o.lid || 0), 700, 40, 12, C.slateD);
    line(ctx, [[-270, -190], [-200, -100]], 14, 'rgba(255,255,255,0.5)');
  }); }
  function person(ctx, x, y, s, t, o = {}) { at(ctx, x, y, [s * (o.flip ? -1 : 1), s], 0, () => { const b = Math.sin(t * 2.4 + (o.seed || 0)) * 4, blink = (t + (o.seed || 0)) % 2.8 < 0.12;
    fillRR(ctx, -150, -120 - b, 260, 700, 90, o.shirt || C.sage); fillRR(ctx, -40, -190 - b, 80, 90, 30, o.skinD || C.skinD); ell(ctx, 0, -300 - b, 120, 132, 0, o.skin || C.skin);
    ell(ctx, 0, -405 - b, 124, 60, 0, o.hair || C.ink); ell(ctx, -100, -350 - b, 40, 70, 0.2, o.hair || C.ink); ell(ctx, 112, -300 - b, 24, 32, 0.2, o.skin || C.skin);
    if (blink) line(ctx, [[40, -300 - b], [70, -300 - b]], 8, C.ink); else circle(ctx, 56, -300 - b, 11, C.ink); ctx.beginPath(); ctx.arc(70, -250 - b, 24, 0.2, 1.4); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
    if (o.arm) line(ctx, [[40, -60 - b], [170, o.arm - b], [260, o.arm + 40 - b]], 52, o.shirt || C.sage); if (o.arm) circle(ctx, 270, o.arm + 44 - b, 34, o.skin || C.skin);
  }); }
  function ant(ctx, x, y, s, rot, t) { at(ctx, x, y, s, rot, () => { for (let i = 0; i < 3; i++) [1, -1].forEach((k) => line(ctx, [[i * 26 - 26, 0], [i * 30 - 30 + Math.sin(t * 20 + i) * 6, k * 46]], 7, C.ink)); circle(ctx, -46, 0, 26, C.ink); circle(ctx, 0, 0, 18, C.ink); circle(ctx, 40, 0, 22, C.ink); line(ctx, [[56, -6], [86, -26]], 5, C.ink); line(ctx, [[56, 6], [86, 26]], 5, C.ink); }); }

  // ---------- scenes ----------
  const S = {};
  // hook set: a hand reaches in from the bottom; the spider spins its butt toward it and flicks
  const HK = { x: 540, y: 820, s: 1.25 };
  function hookSet(ctx, t, o = {}) {
    floor(ctx, t);
    const rot = o.rot ?? Math.PI; // PI = head toward the hand (down)
    hand(ctx, 540, 1660 + (o.handY || 0), 1.15, t, { curl: o.curl || 0, rot: o.handRot || 0 });
    tarantula(ctx, HK.x, HK.y, HK.s, t, { rot, walk: o.walk || 0, rub: o.rub || 0, wide: o.wide, lookY: o.lookY, bristle: o.bristle, brow: o.brow });
  }
  S.hook = (ctx, t) => {
    cam(ctx, t, 0, CUT.weapon, { z0: 1.06, z1: 1.16, cy: 1000, punch: [w(0, 'turn'), w(0, 'back')] });
    const ts = w(0, 'turn') - 0.1, u = EI(t, ts, ts + 0.6), rot = Math.PI * (1 + u) + Math.sin(t * 2) * 0.03; // turns its back on the hand
    hookSet(ctx, t, { rot, walk: u > 0 && u < 1 ? 1 : 0.15, wide: t > w(0, 'you') - 0.2, bristle: 1, handY: -EO(t, 0, 1.2) * 60 });
    const k = 1 - EO(t, 1.5, 1.72); if (k > 0.01) { ctx.save(); ctx.setTransform(BASE); pill(ctx, "DON'T PET ME", 540, 300, k * (1 + 0.04 * Math.sin(t * 5)), { size: 110, bg: C.mustard }); ctx.restore(); }
  };
  S.weapon = (ctx, t) => {
    grad(ctx, C.roseL, C.rose); cam(ctx, t, CUT.weapon, CUT.rub, { z0: 1.0, z1: 1.1, cy: 900, punch: [w(1, 'weapon')], pk: 0.08 });
    // the abdomen fills the frame; hairs bristle on 'weapon'
    const kb = 0.4 + 0.6 * EO(t, w(1, 'weapon') - 0.15, w(1, 'weapon') + 0.15);
    tarantula(ctx, 540, 520, 3.4, t, { rot: Math.PI * 2 + 0.05, bristle: kb * 2.5, seed: 1 });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'BUTT HAIR', 300, 330, 0.75 + 0.25 * pop(t, w(1, 'butt') - 0.1), { size: 78, bg: C.cream });
    chip(ctx, '!', 860, 340, pop(t, w(1, 'weapon') - 0.1, 0.3), { r: 100, fs: 1.6, bg: C.red, col: C.white, rot: Math.sin(t * 6) * 0.1 }); ctx.restore();
  };
  S.rub = (ctx, t) => {
    floor(ctx, t, { c0: '#f0d9b6', noLeaf: true }); const kr = EO(t, w(2, 'rubs') - 0.15, w(2, 'rubs') + 0.15);
    cam(ctx, t, CUT.rub, CUT.cloud, { z0: 1.25, z1: 1.4, cy: 1000, cx: 540, punch: [w(2, 'legs'), w(2, 'butt')] });
    tarantula(ctx, 540, 760, 1.5, t, { rot: 0.02, rub: kr, bristle: 2, seed: 2, brow: 1 });
    const [ax, ay] = abdOf(540, 760, 1.5, 0.02); hairBurst(ctx, ax, ay + 40, Math.PI / 2, t, w(2, 'butt') - 0.05, { n: 30, speed: 220, cone: 1.4, fade: 0.8 });
    // motion arcs beside the scratching legs
    if (kr > 0.5) [-1, 1].forEach((k) => { ctx.beginPath(); ctx.arc(540 + k * 150, 990, 90, k > 0 ? -0.6 : Math.PI - 0.6, k > 0 ? 0.6 : Math.PI + 0.6); ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(46,36,51,' + (0.3 + 0.3 * Math.sin(t * 22)) + ')'; ctx.stroke(); });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'SCRATCH SCRATCH', 540, 1420, pop(t, w(2, 'rubs') - 0.1), { size: 72, bg: C.cream, rot: Math.sin(t * 20) * 0.02 }); ctx.restore();
  };
  S.cloud = (ctx, t) => {
    const t0 = w(3, 'cloud') - 0.15; cam(ctx, t, CUT.cloud, CUT.harpoon, { z0: 1.12, z1: 1.02, cy: 1050, shake: 12, shakeT: t0 });
    const rot = Math.PI * 2 + 0.02; hookSet(ctx, t, { rot, rub: 1 - EO(t, w(3, 'flies') - 0.1, w(3, 'flies') + 0.3), bristle: 2, curl: EO(t, w(3, 'hairs'), w(3, 'flies')), handY: EO(t, w(3, 'hairs'), w(3, 'off') + 0.2) * 160 });
    const [ax, ay] = abdOf(HK.x, HK.y, HK.s, rot); hairBurst(ctx, ax, ay, Math.PI / 2, t, t0, { n: 140, speed: 900, cone: 0.75 });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'TINY HAIRS', 540, 320, pop(t, w(3, 'tiny') - 0.1), { size: 90, bg: C.mustard }); ctx.restore();
  };
  S.harpoon = (ctx, t) => {
    radial(ctx, 540, 900, 1100, C.slateL, C.slate); cam(ctx, t, CUT.harpoon, CUT.barbs, { z0: 1.0, z1: 1.06, cy: 900, punch: [w(4, 'harpoon')], pk: 0.07 });
    // a microscope circle frames one hair
    circle(ctx, 540, 900, 470, 'rgba(255,255,255,0.18)'); ctx.beginPath(); ctx.arc(540, 900, 470, 0, TAU); ctx.lineWidth = 26; ctx.strokeStyle = C.slateD; ctx.stroke();
    const k = 0.6 + 0.4 * EO(t, CUT.harpoon, w(4, 'harpoon')); harpoon(ctx, 540 + Math.sin(t * 1.2) * 10, 900, 1.15 * k, -0.62 + Math.sin(t * 1.1) * 0.03, t, { barbs: EO(t, w(4, 'harpoon') - 0.2, w(4, 'harpoon') + 0.3), glint: t > w(4, 'harpoon') - 0.1 });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, '1 HAIR, ZOOMED IN', 540, 300, pop(t, w(4, 'each') - 0.1), { size: 64, bg: C.cream });
    pill(ctx, 'HARPOON', 540, 1470, pop(t, w(4, 'harpoon') - 0.1), { size: 100, bg: C.mustard }); ctx.restore();
  };
  S.barbs = (ctx, t) => {
    grad(ctx, '#f2c9b8', '#e4a993'); cam(ctx, t, CUT.barbs, CUT.nose, { z0: 1.02, z1: 1.1, cy: 900, punch: [w(5, 'tip'), w(5, 'barbs')] });
    // skin cross-section at the bottom; the hair slides in on 'barbs' and sticks
    const sy = 1180; fillRR(ctx, -600, sy, W + 1200, 900, 0, '#e59f8c'); fillRR(ctx, -600, sy, W + 1200, 40, 0, '#f3c4b0'); for (let i = 0; i < 10; i++) circle(ctx, 60 + i * 110, sy + 200 + (i % 3) * 90, 34, '#d98b78');
    const kin = EI(t, w(5, 'barbs') - 0.05, w(5, 'barbs') + 0.45), tug = t > w(5, 'barbs') + 0.6 ? Math.sin(t * 9) * 16 * EO(t, w(5, 'barbs') + 0.6, w(5, 'barbs') + 0.8) : 0;
    harpoon(ctx, 540, H.lerp(560, 880, kin) - Math.max(0, tug), 1.1, Math.PI / 2, t, { barbs: EO(t, w(5, 'rows') - 0.1, w(5, 'barbs') + 0.1), glint: t < w(5, 'barbs') });
    if (kin > 0.9) for (let i = 0; i < 4; i++) { const u = ((t * 1.2 + i * 0.25) % 1); circle(ctx, 540 + (i - 1.5) * 90, sy + 20 - u * 60, 12 * (1 - u), C.red); }
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'SHARP TIP', 330, 320, pop(t, w(5, 'tip') - 0.12), { size: 70, bg: C.cream }); pill(ctx, 'BARBS', 800, 320, pop(t, w(5, 'barbs') - 0.12), { size: 70, bg: C.red, col: C.white });
    pill(ctx, "WON'T COME OUT", 540, 470, pop(t, w(5, 'barbs') + 0.5), { size: 60, bg: C.mustard, rot: -0.03 }); ctx.restore();
  };
  S.nose = (ctx, t) => {
    grad(ctx, C.sageL, C.sage); cam(ctx, t, CUT.nose, CUT.skin, { z0: 1.05, z1: 1.12, cy: 900, punch: [w(6, 'nose')] });
    head(ctx, 400, 1500, 1.9, t, { squint: t > w(6, 'nose'), mouth: t > w(6, 'nose') ? 'o' : null, shirt: C.slate });
    hairBurst(ctx, 1150, 650, 2.34, t, CUT.nose - 0.3, { n: 40, speed: 600, cone: 0.18, fade: 0.6 });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'NOSE', 540, 320, pop(t, w(6, 'nose') - 0.1), { size: 100, bg: C.cream }); ctx.restore();
  };
  S.skin = (ctx, t) => {
    grad(ctx, C.roseL, '#e0a8a2'); cam(ctx, t, CUT.skin, CUT.itch, { z0: 1.05, z1: 1.1, cy: 900, punch: [w(6, 'skin')] });
    const kb = EO(t, w(6, 'skin') - 0.1, w(6, 'skin') + 0.3); hand(ctx, 560, 1050, 2.2, t, { rot: -0.15, sleeve: C.mustard, cuff: C.mustardD, bumps: [[-40, -10, 22 * kb], [40, 40, 18 * kb], [0, 60, 14 * kb], [60, -40, 12 * kb], [-60, 50, 16 * kb]] });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'SKIN', 540, 320, pop(t, w(6, 'skin') - 0.1), { size: 100, bg: C.cream }); ctx.restore();
  };
  S.itch = (ctx, t) => {
    grad(ctx, C.mustardL, C.mustard); const n = t < w(6, 'itch', 1) - 0.05 ? 1 : t < w(6, 'itch', 2) - 0.05 ? 2 : 3;
    cam(ctx, t, CUT.itch, CUT.eye, { z0: 1.0 + n * 0.08, z1: 1.04 + n * 0.08, cy: 1000, shake: 8, shakeT: w(6, 'itch', n - 1) });
    hand(ctx, 540, 1150, 1.9, t, { rot: 0.2, sleeve: C.mustardD, cuff: C.adobeD, bumps: [[-40, -10, 22], [40, 40, 18], [0, 60, 14], [60, -40, 12]] });
    const sc = Math.sin(t * (14 + n * 8)) * 60; hand(ctx, 700 + sc, 820, 1.2, t, { rot: -2.4, curl: 0.6, sleeve: C.slate, cuff: C.slateD });
    ctx.save(); ctx.setTransform(BASE); for (let i = 0; i < n; i++) pill(ctx, 'ITCH', 210 + i * 330, 330 + (i % 2) * 70, pop(t, w(6, 'itch', i) - 0.1), { size: 80, bg: i === 2 ? C.red : C.cream, col: i === 2 ? C.white : C.ink, rot: (i - 1) * 0.08 }); ctx.restore();
  };
  S.eye = (ctx, t) => {
    grad(ctx, C.skin, C.skinD); cam(ctx, t, CUT.eye, CUT.man, { z0: 1.0, z1: 1.14, cy: 900, punch: [w(7, 'eye')], pk: 0.1 });
    const blink = t > w(7, 'eye') + 0.25 && t < w(7, 'eye') + 0.4 ? 0.1 : 1;
    bigEye(ctx, 540, 900, 1.25, t, { open: blink, lookX: Math.sin(t * 2) * 10 });
    hairBurst(ctx, 1200, 300, Math.PI * 0.78, t, CUT.eye - 0.35, { n: 26, speed: 640, cone: 0.15, fade: 0.9 });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'THE EYE', 540, 330, pop(t, w(7, 'eye') - 0.1), { size: 100, bg: C.red, col: C.white }); ctx.restore();
  };
  S.man = (ctx, t) => {
    const close = t > w(8, 'cleaned') - 0.12;
    grad(ctx, '#dfe6ea', C.slateL); fillRR(ctx, -600, 1180, W + 1200, 900, 0, C.adobeD); fillRR(ctx, -600, 1180, W + 1200, 30, 0, C.adobe);
    if (!close) { cam(ctx, t, CUT.man, w(8, 'cleaned'), { z0: 1.0, z1: 1.06, cy: 1000 });
      // a window with an English drizzle, a mug, the tank on a table
      fillRR(ctx, 640, 260, 360, 420, 20, C.slateD); fillRR(ctx, 660, 280, 320, 380, 10, '#a9bccd'); for (let i = 0; i < 12; i++) { const u = ((t * 1.4 + i * 0.37) % 1); line(ctx, [[680 + (i * 61) % 290, 290 + u * 350], [672 + (i * 61) % 290, 320 + u * 350]], 4, 'rgba(255,255,255,0.7)'); }
      fillRR(ctx, 120, 1100, 860, 40, 14, C.adobe); tank(ctx, 640, 930, 0.95, t, {}); person(ctx, 240, 1500, 1.15, t, { shirt: C.sage, seed: 0.7, arm: -60 });
    } else { cam(ctx, t, w(8, 'cleaned') - 0.12, CUT.weeks, { z0: 1.25, z1: 1.35, cy: 900, cx: 560, punch: [w(8, 'tank')] });
      fillRR(ctx, 120, 1100, 860, 40, 14, C.adobe); tank(ctx, 600, 930, 0.95, t, { lid: 120, sx: -60 }); person(ctx, 240, 1500, 1.15, t, { shirt: C.sage, seed: 0.7, arm: -180 + Math.sin(t * 10) * 20 });
      hairBurst(ctx, 540, 930, -2.3, t, w(8, 'tank') - 0.3, { n: 50, speed: 380, cone: 0.5, fade: 0.7 }); }
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'ENGLAND, 2009', 540, 320, Math.max(0.8, pop(t, w(8, '2009') - 0.15)), { size: 80, bg: C.cream }); ctx.restore();
  };
  S.weeks = (ctx, t) => {
    grad(ctx, '#f6e2d0', C.roseL); cam(ctx, t, CUT.weeks, CUT.dozen, { z0: 1.0, z1: 1.08, cy: 900, punch: [w(9, 'red'), w(9, 'weeks')] });
    head(ctx, 290, 1280, 1.7, t, { mouth: 'o', redEye: t > w(9, 'eye') - 0.1, tear: t > w(9, 'red'), brow: 12, shirt: C.sage });
    // calendar flips from day 1 to day 21
    const t0 = w(9, 'three') - 0.2, n = Math.max(1, Math.round(1 + 20 * EI(t, t0, t0 + 0.9)));
    at(ctx, 810, 1180, 0.8, 0.05 + Math.sin(t * 1.5) * 0.02, () => { longShadow(ctx, (c) => fillRR(ctx, -190, -200, 380, 400, 30, c || C.white), 15); fillRR(ctx, -190, -200, 380, 110, [30, 30, 0, 0], C.red); text(ctx, 'DAY', 0, -142, 64, C.white); text(ctx, String(n), 0, 70, 170, C.ink);
      if (t > t0 && n < 21) { const f = (t * 8) % 1; ctx.save(); ctx.globalAlpha = 1 - f; at(ctx, 0, -90, [1, 1 - f], 0, () => fillRR(ctx, -190, 0, 380, 290, [0, 0, 30, 30], C.cream)); ctx.restore(); } });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, '3 WEEKS', 540, 320, pop(t, w(9, 'weeks') - 0.12), { size: 96, bg: C.red, col: C.white }); ctx.restore();
  };
  const STUCK = (() => { const r = H.rng('stuck'), o = []; for (let i = 0; i < 12; i++) { const a = r() * TAU, d = r.range(30, 230); o.push([Math.cos(a) * d, Math.sin(a) * d * 0.7, r() * TAU]); } return o; })();
  S.dozen = (ctx, t) => {
    grad(ctx, C.skin, C.skinD); cam(ctx, t, CUT.dozen, CUT.tiny, { z0: 1.05, z1: 1.18, cy: 860, punch: [w(10, 'dozen'), w(10, 'cornea')], pk: 0.07 });
    const t0 = w(10, 'dozen') - 0.15, n = Math.round(12 * EI(t, t0, t0 + 0.7));
    bigEye(ctx, 540, 860, 1.25, t, { red: true, lookX: -20, stuck: STUCK.map(([x, y, a], i) => [x, y, a, i < n ? pop(t, t0 + i * 0.058, 0.2) : 0]) });
    // a doctor's lamp beam from the corner
    ctx.save(); ctx.globalAlpha = 0.16 + 0.04 * Math.sin(t * 3); poly(ctx, [[1180, -100], [1300, 100], [700, 900], [400, 700]], C.white); ctx.restore();
    ctx.save(); ctx.setTransform(BASE); chip(ctx, n || '?', 860, 360, 0.6 + 0.4 * pop(t, t0, 0.3), { r: 110, fs: 1.0, bg: C.mustard, rot: Math.sin(t * 4) * 0.04 }); pill(ctx, 'HAIRS IN', 400, 340, pop(t, w(10, 'hairs') - 0.1), { size: 70, bg: C.cream });
    pill(ctx, 'THE CORNEA', 540, 1440, pop(t, w(10, 'cornea') - 0.1), { size: 74, bg: C.slate, col: C.white }); ctx.restore();
  };
  S.tiny = (ctx, t) => {
    grad(ctx, C.slateL, '#dfe7ef'); cam(ctx, t, CUT.tiny, CUT.bald, { z0: 1.15, z1: 1.25, cy: 860 });
    bigEye(ctx, 540, 900, 1.15, t, { red: true, lookX: -20, stuck: STUCK.map(([x, y, a]) => [x, y, a, 1]) });
    // tweezers pinch at a hair and miss
    const g = (t * 1.6) % 1, close = Math.abs(Math.sin(t * 5)), tx = 540 + STUCK[0][0] * 1.15, ty = 900 + STUCK[0][1] * 1.15;
    at(ctx, tx + 10, ty - 10, 1, -0.75, () => { [-1, 1].forEach((k) => line(ctx, [[0, k * (6 + 30 * close)], [-760, k * 50]], 26, '#9aa7b3')); line(ctx, [[-700, 0], [-900, 0]], 50, '#9aa7b3'); });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'TOO TINY', 540, 320, pop(t, w(11, 'tiny') - 0.1), { size: 100, bg: C.cream }); chip(ctx, '✕', 870, 480, pop(t, w(11, 'out') - 0.1, 0.25), { r: 70, fs: 1.0, bg: C.red, col: C.white }); ctx.restore();
  };
  S.bald = (ctx, t) => {
    const ts = w(12, 'spider') - 0.1, zoomed = t > ts;
    floor(ctx, t, { c0: '#f4dfc0', noBark: true });
    if (!zoomed) cam(ctx, t, CUT.bald, ts, { z0: 1.0, z1: 1.05, cy: 1000 }); else cam(ctx, t, ts, CUT.ammo, { z0: 1.5, z1: 1.62, cy: 1000, punch: [w(12, 'bald')], pk: 0.1 });
    tarantula(ctx, 540, 900, 1.4, t, { rot: 0.0 + Math.sin(t * 1.4) * 0.03, bald: EO(t, w(12, 'bald') - 0.2, w(12, 'bald') + 0.1), wide: true, seed: 3, brow: -1 });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'THE WEIRD PART', 540, 320, pop(t, w(12, 'weird') - 0.1) * (1 - ph(t, w(12, 'bald') - 0.2, w(12, 'bald') - 0.05)), { size: 74, bg: C.cream });
    pill(ctx, 'BALD!', 540, 320, pop(t, w(12, 'bald') - 0.1, 0.3), { size: 130, bg: C.red, col: C.white, rot: -0.05 }); ctx.restore();
  };
  S.ammo = (ctx, t) => {
    floor(ctx, t, { c0: '#f2dcbc', noBark: true }); cam(ctx, t, CUT.ammo, CUT.molt, { z0: 1.05, z1: 1.12, cy: 950, punch: [w(13, 'ammo')] });
    tarantula(ctx, 540, 760, 1.25, t, { rot: Math.sin(t * 1.4) * 0.03, bald: 1, seed: 4 });
    // the empty ammo meter
    const ka = pop(t, w(13, 'spent') - 0.15, 0.3); if (ka > 0) at(ctx, 540, 1350, ka, 0, () => { longShadow(ctx, (c) => fillRR(ctx, -360, -60, 720, 120, 60, c || C.ink), 12);
      for (let i = 0; i < 8; i++) fillRR(ctx, -330 + i * 84, -36, 70, 72, 20, i === 0 && Math.sin(t * 10) > 0 ? C.red : '#4a3d52'); });
    const kp = pop(t, w(13, 'patch') - 0.1, 0.3); if (kp > 0) { ctx.beginPath(); ctx.arc(540, 760 + 180 * 1.25 + 37, 175 * kp, 0, TAU); ctx.setLineDash([24, 18]); ctx.lineWidth = 12; ctx.strokeStyle = C.red; ctx.stroke(); ctx.setLineDash([]); }
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'AMMO: EMPTY', 540, 320, pop(t, w(13, 'ammo') - 0.1), { size: 90, bg: C.ink, col: C.white }); ctx.restore();
  };
  S.molt = (ctx, t) => {
    floor(ctx, t, { c0: C.sageL, c1: C.sage, noBark: true }); cam(ctx, t, CUT.molt, CUT.egg, { z0: 1.02, z1: 1.1, cy: 950, punch: [w(14, 'sheds'), w(14, 'skin')] });
    const ts = w(14, 'sheds') - 0.2, u = EI(t, ts, ts + 1.0);
    // the old skin stays behind (pale, see-through), the fresh spider walks out with a full patch
    ctx.save(); ctx.globalAlpha = 0.55 + 0.45 * (1 - u); tarantula(ctx, 540, 900 - 0, 1.15, t * (u > 0.1 ? 0 : 1), { rot: 0, bald: 1, seed: 5 }); ctx.restore();
    if (u > 0.02) { ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = C.sandL; ctx.fillRect(-600, -600, W + 1200, 0); ctx.restore(); tarantula(ctx, 540 + u * 60, 900 - u * 430, 1.15, t, { rot: 0.1 * u, walk: u < 1 ? 1 : 0.2, bald: 0, wide: true, seed: 6 }); }
    const kg = EO(t, ts + 0.6, ts + 1.2); at(ctx, 540, 1430, 1, 0, () => { longShadow(ctx, (c) => fillRR(ctx, -360, -60, 720, 120, 60, c || C.ink), 12); for (let i = 0; i < 8; i++) fillRR(ctx, -330 + i * 84, -36, 70, 72, 20, i < Math.round(kg * 8) ? C.mustard : '#4a3d52'); });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'GROWS BACK', 540, 320, pop(t, w(14, 'grows') - 0.1), { size: 86, bg: C.cream }); pill(ctx, 'NEW SKIN = NEW HAIR', 540, 480, pop(t, w(14, 'skin') - 0.1), { size: 60, bg: C.mustard }); ctx.restore();
  };
  S.egg = (ctx, t) => {
    grad(ctx, '#eadcc8', C.sandD); cam(ctx, t, CUT.egg, CUT.americas, { z0: 1.02, z1: 1.1, cy: 950, punch: [w(16, 'cross')] });
    // burrow interior: a silk egg sac laced with golden hairs
    ell(ctx, 540, 1000, 700, 560, 0, '#c99c74'); ell(ctx, 540, 1040, 600, 460, 0, '#b98a63');
    const kh = EO(t, w(15, 'weave') - 0.15, w(15, 'them') + 0.3), pul = 1 + 0.015 * Math.sin(t * 3);
    at(ctx, 540, 980, 1.6 * pul, 0, () => { circle(ctx, 0, 0, 190, '#f8f2e6'); for (let i = 0; i < 18; i++) { const a = i * 0.7; ctx.beginPath(); ctx.ellipse(0, 0, 190, 80 + (i % 4) * 25, a, 0, TAU); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(180,160,140,0.5)'; ctx.stroke(); }
      const hr = H.rng('egghair'); for (let i = 0; i < 40; i++) { if (i / 40 > kh) break; const a = hr() * TAU, d = Math.sqrt(hr()) * 170; at(ctx, Math.cos(a) * d, Math.sin(a) * d, 1, hr() * TAU, () => line(ctx, [[-16, 0], [16, 0]], 5, C.mustardD)); } });
    // an ant marches in, touches the hairs and turns back
    const ta = w(16, 'ants') - 0.1, ua = ph(t, CUT.egg, ta), back = EO(t, ta, ta + 0.5), ax = H.lerp(130, 320, ua) - back * 110, ay = 1560 - ua * 120;
    ant(ctx, ax, ay, 1.3, (back > 0.5 ? Math.PI : 0) - 0.4, t);
    const kal = pop(t, w(16, 'cross') - 0.15, 0.3); chip(ctx, '✕', 300, 1330, kal, { r: 80, fs: 1.0, bg: C.red, col: C.white, rot: Math.sin(t * 8) * 0.08 });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'EGG SAC', 540, 320, pop(t, w(15, 'egg') - 0.1), { size: 96, bg: C.cream }); pill(ctx, 'ANTS: NO ENTRY', 540, 470, pop(t, w(16, 'cross') - 0.1), { size: 70, bg: C.red, col: C.white }); ctx.restore();
  };
  const AMER = [[330, 360], [470, 330], [620, 350], [760, 410], [800, 480], [720, 540], [760, 620], [690, 690], [610, 730], [560, 800], [530, 860], [570, 920], [620, 970], [665, 1005], [760, 1040], [860, 1110], [890, 1200], [830, 1320], [750, 1420], [690, 1510], [655, 1450], [665, 1330], [625, 1210], [605, 1110], [620, 1030], [575, 985], [500, 920], [430, 840], [370, 770], [310, 650], [250, 570], [205, 470], [250, 390]];
  S.americas = (ctx, t) => {
    grad(ctx, C.slateL, '#9fb4ca'); cam(ctx, t, CUT.americas, CUT.end, { z0: 1.0, z1: 1.06, cy: 900, punch: [w(17, 'americas')] });
    const km = 0.55 + 0.45 * EO(t, w(17, 'americas') - 0.2, w(17, 'americas') + 0.2);
    at(ctx, 540, 920, 0.92, 0, () => { ctx.translate(-540, -920); ctx.save(); ctx.globalAlpha = km; ctx.translate(16, 20); poly(ctx, AMER, 'rgba(46,36,51,0.18)'); ctx.restore(); ctx.save(); ctx.globalAlpha = km; poly(ctx, AMER, C.sage); ctx.restore();
      // spiders dotted over the map: 9 of 10 light up
      [[420, 520], [560, 450], [660, 620], [480, 700], [600, 900], [760, 1150], [700, 1280], [680, 1400], [820, 1220], [360, 600]].forEach(([x, y], i) => { const k = pop(t, w(17, 'nine') - 0.1 + i * 0.09, 0.25); if (k <= 0) return;
        const off = i === 9; ctx.save(); if (off) ctx.globalAlpha = 0.4; tarantula(ctx, x, y, 0.14 * k, t, { rot: Math.sin(t + i) * 0.4, walk: 0.5, seed: i, bald: 0 }); ctx.restore(); }); });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, '~9 IN 10', 540, 320, pop(t, w(17, 'tarantulas') - 0.1), { size: 100, bg: C.mustard }); pill(ctx, 'THE AMERICAS', 540, 1470, pop(t, w(17, 'americas') - 0.12), { size: 70, bg: C.cream }); ctx.restore();
  };
  S.end = (ctx, t) => {
    const ts = w(18, 'turns') - 0.15, u = EI(t, ts, ts + 0.55);
    cam(ctx, t, CUT.end, CUT.loop, { z0: 1.1, z1: 1.2, cy: 1000, punch: [w(18, 'stay'), w(18, 'run')] });
    hookSet(ctx, t, { rot: Math.PI * (1 + u) + Math.sin(t * 2) * 0.03, walk: u > 0 && u < 1 ? 1 : 0.15, wide: true, bristle: 1.5, handY: -60 + (t > w(18, 'run') - 0.1 ? EO(t, w(18, 'run') - 0.1, w(18, 'run') + 0.3) * 200 : 0) });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'STAY', 290, 320, pop(t, w(18, 'stay') - 0.1), { size: 100, bg: C.sage, col: C.white, rot: -0.05 }); pill(ctx, 'OR RUN?', 760, 320, pop(t, w(18, 'run') - 0.1), { size: 100, bg: C.red, col: C.white, rot: 0.05 }); ctx.restore();
  };
  // loop: the last half-second is the opening shot (spider facing the hand), so a replay runs straight on
  S.loop = (ctx, t) => { cam(ctx, t, CUT.loop, DURATION, { z0: 1.05, z1: 1.06, cy: 1000 }); hookSet(ctx, t, { rot: Math.PI, walk: 0.15, bristle: 1, handY: -60 * EO(t, CUT.loop, DURATION) }); };

  // ---------- captions ----------
  const NUM = { '2009': '2009' };
  const WEAK = /^(a|an|the|of|in|on|to|and|or|its|his|your|their|is|if|so|do|it|from|into|for|when|can|like|back)$/i;
  const CAPS = (() => { const out = []; P.forEach((p) => { const tx = p.t.split(/\s+/); let g = []; const flush = (j) => { if (g.length) out.push({ s: g[0][1], e: j + 1 < p.w.length ? p.w[j + 1][1] : p.e + 0.25, grp: g.filter((q) => q[0]) }); g = []; };
      tx.forEach((s, j) => { const lab = s.replace(/[.,:!?]/g, ''); g.push([lab, p.w[j][1]]); const endP = /[.,:?!]$/.test(s), last = j === tx.length - 1, nextEnd = j + 1 < tx.length && /[.,:?!]$/.test(tx[j + 1]);
        if (endP || last) flush(j); else if (g.length >= 3 && !WEAK.test(lab) && !nextEnd) flush(j); else if (g.length >= 5) flush(j); }); }); return out; })();
  const CUTS = Object.values(CUT);
  function captions(ctx, t) {
    if (t < 1.72) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c || !c.grp.length) return; const last = c.grp[c.grp.length - 1][1];
    if (CUTS.some((x) => x > last + 0.05 && t >= x)) return; if (CUTS.some((x) => x > c.s && x < c.e && x - t < 0.16 && x > t && x > last)) return;
    const size = 92; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 110) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, 1600); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.mustardL : C.white; ctx.globalAlpha = on ? 1 : 0.6; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }
  // ---------- transitions: hair-cloud wipes, whips and hard cuts ----------
  const ORDER = [['hook', 0], ['weapon', CUT.weapon, 'cut'], ['rub', CUT.rub, 'whip'], ['cloud', CUT.cloud, 'cut'], ['harpoon', CUT.harpoon, 'puff', 540, 1100], ['barbs', CUT.barbs, 'cut'],
    ['nose', CUT.nose, 'whip'], ['skin', CUT.skin, 'cut'], ['itch', CUT.itch, 'cut'], ['eye', CUT.eye, 'puff', 540, 900], ['man', CUT.man, 'whip'], ['weeks', CUT.weeks, 'cut'], ['dozen', CUT.dozen, 'puff', 540, 860],
    ['tiny', CUT.tiny, 'cut'], ['bald', CUT.bald, 'whip'], ['ammo', CUT.ammo, 'cut'], ['molt', CUT.molt, 'puff', 540, 900], ['egg', CUT.egg, 'whip'], ['americas', CUT.americas, 'puff', 540, 900], ['end', CUT.end, 'whip'], ['loop', CUT.loop, 'cut']];
  const HALF = { puff: 0.18, whip: 0.13, cut: 0 }; let GRN = null, BASE = null;
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + HALF[ORDER[i + 1][2]]) i++;
    const cur = ORDER[i], nx = ORDER[i + 1], draw = (n) => { ctx.save(); BASE = ctx.getTransform(); S[n](ctx, t); ctx.restore(); };
    if (nx && nx[2] !== 'cut' && t >= nx[1] - HALF[nx[2]]) { const h = HALF[nx[2]], u = EI(t, nx[1] - h, nx[1] + h);
      if (nx[2] === 'whip') { [[cur[0], -u * W], [nx[0], (1 - u) * W]].forEach(([n, x]) => { ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W, HH); ctx.clip(); ctx.translate(x, 0); draw(n); ctx.restore(); }); }
      else { const x = nx[3] || 540, y = nx[4] || 900, r = u * 1450; draw(cur[0]); if (r > 1) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); draw(nx[0]); ctx.restore();
        for (let j = 0; j < 22; j++) { const a = (j / 22) * TAU + u * 2; at(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, 1, a + 1.2, () => line(ctx, [[-60, 0], [60, 0]], 14, j % 2 ? C.hairD : C.hair)); } } }
    } else draw(cur[0]);
    captions(ctx, t); H.vignette(ctx, Wd, Hd, 0.16, '46,36,51');
    if (!GRN || GRN.width !== Wd) { GRN = H.layer(Wd, Hd); const gc = GRN.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 7, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.abs(n) * (n > 0 ? 3 : 1.2); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GRN, 0, 0);
  }
  // ---------- sound: every action its real sound (synthesized, modelled on the source) ----------
  function scoreSound(k) {
    const pp = (t, f = 620, g = 0.45, minor = true) => k.play('pop', Math.max(0, t), { f, gain: g, minor });
    // tarantula feet on sand: soft, dry, high taps ~10/s
    const steps = (t, n = 8, g = 0.4) => { for (let i = 0; i < n; i++) k.noise(t + i * 0.09, { dur: 0.03, color: 'white', filter: 'bandpass', f: 3800 + (i % 3) * 600, q: 2, gain: 0.12 * g, a: 0.003, minor: true }); };
    // scratching = fast bristle-on-bristle rasps
    const scratch = (t, dur = 1.6, g = 0.6) => { const n = Math.floor(dur / 0.07); for (let i = 0; i < n; i++) k.noise(t + i * 0.07, { dur: 0.05, color: 'white', filter: 'bandpass', f: 5200 + (i % 2) * 1200, q: 1.2, gain: 0.2 * g, a: 0.005 }); };
    // a cloud of hairs = an airy puff with a fizz
    const puff = (t, g = 0.6) => { k.noise(t, { dur: 0.6, color: 'pink', filter: 'bandpass', f: 1800, q: 0.8, gain: 0.35 * g, a: 0.02 }); k.noise(t + 0.05, { dur: 0.8, color: 'white', filter: 'highpass', f: 6000, gain: 0.12 * g, a: 0.05 }); };
    ORDER.slice(1).forEach(([, c, m]) => { if (m === 'whip') k.play('whoosh', c - 0.2, { dur: 0.42, gain: 0.4, top: 1700 }); else if (m === 'puff') k.play('whoosh', c - 0.22, { dur: 0.5, gain: 0.35, top: 900 }); else k.play('swish', c - 0.05, { dur: 0.14, gain: 0.22, minor: true }); });
    steps(0.02, 6); steps(w(0, 'turn') - 0.1, 7, 0.7); k.play('pop', w(0, 'you') - 0.05, { f: 380, gain: 0.45 });
    k.play('stamp', w(1, 'weapon') - 0.05, { gain: 0.4 }); k.play('ding', w(1, 'weapon') + 0.05, { f: 'E5', gain: 0.2 });
    scratch(w(2, 'rubs') - 0.1, 1.9, 0.8); pp(w(2, 'rubs') - 0.1, 520, 0.35);
    puff(w(3, 'cloud') - 0.15, 1.0); k.play('impact', w(3, 'cloud') - 0.1, { gain: 0.25 }); k.play('sparkle', w(3, 'tiny'), { gain: 0.2, minor: true });
    k.play('riser', w(4, 'each') - 0.1, { dur: 0.6, gain: 0.15 }); k.play('ding', w(4, 'harpoon') - 0.05, { f: 'A5', gain: 0.28 }); k.play('shutter', CUT.harpoon + 0.05, { gain: 0.25, minor: true });
    k.play('tick', w(5, 'tip') - 0.05, { f: 4200, gain: 0.35 }); for (let i = 0; i < 6; i++) k.play('click', w(5, 'rows') + i * 0.06, { gain: 0.25, minor: true }); k.play('slap', w(5, 'barbs') + 0.05, { gain: 0.35 }); k.play('thud', w(5, 'barbs') + 0.4, { gain: 0.3 });
    k.noise(w(6, 'nose') + 0.05, { dur: 0.35, color: 'pink', filter: 'bandpass', f: 2400, q: 1, gain: 0.35, a: 0.02 }); pp(w(6, 'nose') - 0.08, 500, 0.4);
    pp(w(6, 'skin') - 0.08, 600, 0.4); for (let i = 0; i < 3; i++) scratch(w(6, 'itch', i) - 0.02, 0.28, 0.9);
    k.play('riser', CUT.eye - 0.5, { dur: 0.5, gain: 0.2 }); k.play('impact', w(7, 'eye') - 0.05, { gain: 0.5 }); k.noise(w(7, 'eye') + 0.25, { dur: 0.08, color: 'pink', filter: 'lowpass', f: 900, gain: 0.25 });
    for (let i = 0; i < 8; i++) k.noise(CUT.man + i * 0.25, { dur: 0.08, color: 'white', filter: 'highpass', f: 4000, gain: 0.05, minor: true }); // drizzle on the window
    k.play('stroke', w(8, 'cleaned') - 0.05, { dur: 0.3, material: 'pen', gain: 0.35 }); k.play('click', w(8, 'cleaned') + 0.1, { gain: 0.35 }); puff(w(8, 'tank') - 0.25, 0.6);
    for (let i = 0; i < 14; i++) k.play('paper', w(9, 'three') - 0.2 + i * 0.065, { dur: 0.06, gain: 0.22, minor: true }); k.play('stamp', w(9, 'weeks') - 0.05, { gain: 0.4 });
    const td = w(10, 'dozen') - 0.15; for (let i = 0; i < 12; i++) k.play('tick', td + i * 0.058, { f: 3000 + i * 120, gain: 0.3, minor: true }); k.play('ding', w(10, 'cornea'), { f: 'C6', gain: 0.25 });
    for (let i = 0; i < 4; i++) k.play('click', CUT.tiny + 0.15 + i * 0.4, { gain: 0.35 }); k.play('error', w(11, 'out') - 0.05, { gain: 0.25 });
    k.play('riser', w(12, 'weird') - 0.3, { dur: 0.6, gain: 0.2 }); k.play('impact', w(12, 'bald') - 0.08, { gain: 0.55 }); k.play('jump', w(12, 'bald') + 0.05, { gain: 0.25 });
    for (let i = 0; i < 3; i++) k.play('click', w(13, 'spent') + i * 0.12, { gain: 0.3 }); k.play('buzz', w(13, 'ammo') - 0.05, { gain: 0.22 });
    k.noise(w(14, 'sheds') - 0.2, { dur: 0.9, color: 'pink', filter: 'bandpass', f: 900, q: 1, gain: 0.25, a: 0.1 }); steps(w(14, 'sheds'), 9, 0.8); k.play('powerup', w(14, 'skin'), { gain: 0.22 });
    k.play('ding', w(15, 'egg'), { f: 'G5', gain: 0.2 }); steps(CUT.egg + 0.2, 10, 0.6); k.play('error', w(16, 'cross') - 0.05, { gain: 0.3 }); k.play('swish', w(16, 'ants') + 0.05, { dur: 0.2, gain: 0.3 });
    for (let i = 0; i < 10; i++) pp(w(17, 'nine') - 0.1 + i * 0.09, 420 + i * 30, 0.25); k.play('success', w(17, 'americas'), { gain: 0.22 });
    steps(w(18, 'turns') - 0.1, 7, 0.8); k.play('pop', w(18, 'stay') - 0.05, { f: 520, gain: 0.45 }); k.play('pop', w(18, 'run') - 0.05, { f: 760, gain: 0.5 }); k.play('whoosh', w(18, 'run') + 0.05, { dur: 0.35, gain: 0.35, top: 2200 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.CUTS_ = CUT;
})();
