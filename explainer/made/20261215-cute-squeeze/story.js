// ===== Mid-century Cartoon (sand paper, warm-black broken ink, pistachio / dusty sky / salmon / plum grounds, the puppy always caramel),
// vertical 1080x1920: "Why does a cute puppy make you growl?" (cute aggression: Dyer & Aragon 2013 bubble-wrap test; Stavropoulos & Alba 2018).
// Style grammar from Lemo-Opuscar's Mid-century Cartoon STYLE.md; primitives from its MIT toon.js (window.LEMO, bundled before this file).
// Every figure, prop, layout and timing is original. Unattended run: no storyboard step.
(function () {
  const L = window.LEMO, W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['80px "Alfa Slab One"', '600 40px "Jost"', '700 40px "Oleo Script"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":2.26,"text":"You want to squish this puppy. But why?","words":[["you",0.25],["want",0.45],["to",0.72],["squish",0.85],["this",1.26],["puppy",1.52],["but",1.86],["why",2.06]]},{"s":2.96,"e":4.96,"text":"Scientists tested it with bubble wrap.","words":[["scientists",2.96],["tested",3.58],["it",3.96],["with",4.08],["bubble",4.33],["wrap",4.71]]},{"s":5.5,"e":8.96,"text":"They showed people animal photos, and let them pop away.","words":[["they",5.5],["showed",5.81],["people",6.27],["animal",6.73],["photos",7.19],["and",7.65],["let",7.88],["them",8.11],["pop",8.42],["away",8.65]]},{"s":9.24,"e":11.69,"text":"Ordinary animals? About a hundred pops.","words":[["ordinary",9.24],["animals",9.85],["about",10.39],["a",10.77],["hundred",10.85],["pops",11.38]]},{"s":11.89,"e":13.27,"text":"Funny animals? Eighty.","words":[["funny",11.89],["animals",12.27],["eighty",12.81]]},{"s":14.09,"e":16.05,"text":"Cute ones? A hundred and twenty.","words":[["cute",14.09],["ones",14.4],["a",14.72],["hundred",14.8],["and",15.35],["twenty",15.58]]},{"s":16.75,"e":18.25,"text":"It's called cute aggression.","words":[["its",16.75],["called",16.94],["cute",17.33],["aggression",17.59]]},{"s":18.41,"e":21.33,"text":"And no, nobody actually wants to hurt the puppy.","words":[["and",18.41],["no",18.64],["nobody",18.8],["actually",19.26],["wants",19.87],["to",20.25],["hurt",20.41],["the",20.71],["puppy",20.94]]},{"s":21.69,"e":26.28,"text":"Cute things fire up your brain's reward system, until it's almost too much joy.","words":[["cute",21.69],["things",21.99],["fire",22.43],["up",22.73],["your",22.88],["brains",23.17],["reward",23.62],["system",24.06],["until",24.5],["its",24.87],["almost",25.09],["too",25.54],["much",25.76],["joy",26.05]]},{"s":27.27,"e":31.06,"text":"So scientists think your brain fakes a little anger, to cool you down.","words":[["so",27.27],["scientists",27.41],["think",28.08],["your",28.42],["brain",28.69],["fakes",29.03],["a",29.37],["little",29.43],["anger",29.84],["to",30.18],["cool",30.31],["you",30.58],["down",30.79]]},{"s":31.58,"e":33.93,"text":"You clench your teeth. You growl. You get a grip.","words":[["you",31.58],["clench",31.77],["your",32.15],["teeth",32.4],["you",32.72],["growl",32.91],["you",33.23],["get",33.42],["a",33.61],["grip",33.68]]},{"s":34.1,"e":37.42,"text":"Handy: a helpless puppy needs a babysitter, not a puddle.","words":[["handy",34.1],["a",34.47],["helpless",34.54],["puppy",35.13],["needs",35.5],["a",35.87],["babysitter",35.95],["not",36.68],["a",36.91],["puddle",36.98]]},{"s":37.6,"e":40.83,"text":"So what are you squishing first: the cheeks, or the paws?","words":[["so",37.6],["what",37.75],["are",38.04],["you",38.26],["squishing",38.48],["first",39.14],["the",39.51],["cheeks",39.73],["or",40.17],["the",40.31],["paws",40.53]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 0.9).toFixed(2);
  const CUT = { lab: P[1].s - 0.12, show: P[2].s - 0.15, ord: P[3].s - 0.1, fun: P[4].s - 0.06, cute: P[5].s - 0.15, name: P[6].s - 0.15, pat: P[7].s - 0.05,
    brain: P[8].s - 0.15, mask: P[9].s - 0.2, teeth: P[10].s - 0.1, growl: w(10, 'you', 1) - 0.04, grip: w(10, 'you', 2) - 0.04, bowl: P[11].s - 0.04,
    sitter: w(11, 'needs') - 0.02, puddle: w(11, 'not') - 0.02, end: P[12].s - 0.08 };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a)), EO = (t, a, b) => H.ease.out(ph(t, a, b)), EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, end) => L.back(ph(t, a, a + 0.26), 2.2) * (end == null ? 1 : 1 - ph(t, end, end + 0.2));
  const S2 = (t) => L.twos(t);
  const C = { paper: '#F3E7D0', paperD: '#E3D2B0', ink: '#2C2326', cream: '#FCF4E3', pist: '#B7C38B', pistD: '#8E9C62', pistL: '#D2DAB0', sky: '#A7C2CB', skyD: '#7FA0AC', skyL: '#CFDFE3',
    salmon: '#E77F60', salmonD: '#C05A40', salmonL: '#F3B09A', plum: '#6B4566', plumD: '#4F314C', plumL: '#A98AA3', butter: '#F2C84F', butterD: '#CF9F2C', butterL: '#F8E3A0',
    pup: '#CF8A4A', pupD: '#B0703A', choc: '#6A3F2B', muz: '#FBEFD8', skin: '#E3A77C', skinD: '#C98A60', skin2: '#A96F4C', skin2D: '#8C5839', hair: '#2F2430', teal: '#4C8C86', brain: '#EFA79B', brainD: '#D07F76' };
  const AS = (px) => `${px}px "Alfa Slab One"`, OS = (px) => `700 ${px}px "Oleo Script"`;

  const cam = (ctx, t, o) => {
    const u = EI(t, o.a, o.b); let z = H.lerp(o.z0 ?? 1, o.z1 ?? 1.06, u);
    (o.punch || []).forEach((tp) => { z *= 1 + 0.05 * H.ease.out(ph(t, tp - 0.05, tp + 0.15)) * (1 - 0.6 * ph(t, tp + 0.35, tp + 1)); });
    const cx = o.cx ?? 540, cy = o.cy ?? 900; ctx.translate(cx + (o.dx || 0) * u + Math.sin(t * 0.9) * 10, cy + (o.dy || 0) * u + Math.cos(t * 0.7) * 8); ctx.scale(z, z); ctx.translate(-cx, -cy);
  };
  const ground = (ctx, col, floor, fy = 1400) => { ctx.fillStyle = col; ctx.fillRect(-400, -400, W + 800, HH + 800); if (floor) { L.plane(ctx, L.rect(-400, fy, W + 800, HH), floor); L.ink(ctx, [[-400, fy], [W + 400, fy]], 5, { breaks: 0.4, seed: 8, taper: false }); } };
  const card = (ctx, s, x, y, o = {}) => {
    const k = o.k ?? 1; if (k <= 0.01) return; const px = o.px || 64, f = o.font || AS(px), tw = Math.min(L.measure(ctx, s, f), (o.maxW || 940) - 60), wd = tw + px * 1.1, h = px * 1.6;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(k, k); const pts = L.rrect(-wd / 2, -h / 2, wd, h, h * 0.26);
    L.shape(ctx, L.move(pts, 10, 13), { fill: 'rgba(50,30,20,0.25)', line: 0, grain: 0, off: [0, 0] });
    L.shape(ctx, pts, { fill: o.bg || C.cream, line: 5, seed: o.seed || 21, grain: 0.25 });
    L.text(ctx, s, 0, 4, { font: f, fill: o.col || C.ink, align: 'center', base: 'middle', maxW: tw, plate: o.plate || null }); ctx.restore();
  };
  const burst = (ctx, x, y, r, k, col, txt, px = 60, rot = 0, tcol = C.cream) => {
    if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); L.shape(ctx, L.starPts(0, 0, r, 14, 0.74, rot), { fill: col, line: 5, seed: 41, grain: 0.2, breaks: 0.12 });
    if (txt) L.text(ctx, txt, 0, 5, { font: AS(px), fill: tcol, align: 'center', base: 'middle', maxW: r * 1.45 }); ctx.restore();
  };
  const heart = (ctx, x, y, r, rot, col) => L.shape(ctx, L.xform(L.spline([[0, 0.95], [-0.9, 0.05], [-0.85, -0.6], [-0.4, -0.8], [0, -0.4], [0.4, -0.8], [0.85, -0.6], [0.9, 0.05]], true, 6), x, y, rot, r), { fill: col, line: 4, seed: 55, grain: 0.15 });
  // tubes with one union outline: ink pass for every part first, then fills
  const stroke = (ctx, pts, wd, col) => { ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.lineWidth = wd; L.path(ctx, pts, false); ctx.stroke(); };
  function hand(ctx, x, y, s, rot, o = {}) { // wrist at the origin, fingers to +x; flip mirrors the thumb side
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, (o.flip ? -1 : 1) * s);
    const g = o.grip ?? 0.3, col = o.col || C.skin, parts = [];
    const sleeve = o.len ?? 420; parts.push([[[-sleeve, 0], [0, 0]], 92]); parts.push([[[10, 0], [70, 0]], 124]);
    for (let i = 0; i < 4; i++) { const yy = -52 + i * 35, l = [92, 112, 106, 82][i], c = g * 1.5; const a = [92, yy * 1.04], b = [92 + l * 0.55 * Math.cos(c * 0.5), yy + l * 0.55 * Math.sin(c * 0.5)], d = [b[0] + l * 0.6 * Math.cos(c * 1.5), b[1] + l * 0.6 * Math.sin(c * 1.5)]; parts.push([L.spline([a, b, d], false, 6), 36]); }
    const th = L.spline([[30, 46], [72, 96 - g * 10], [128, 96 - g * 26]], false, 6); parts.push([th, 40]);
    parts.forEach(([p, wd]) => stroke(ctx, p, wd + 11, C.ink)); parts.forEach(([p, wd]) => stroke(ctx, p, wd, col));
    for (let i = 0; i < 3; i++) { const p0 = parts[2 + i][0], p1 = parts[3 + i][0]; L.ink(ctx, p0.map(([a, b], j) => [(a + p1[j][0]) / 2, (b + p1[j][1]) / 2]), 6, { seed: 60 + i, wob: 0.2 }); }
    if (o.sleeve) { stroke(ctx, [[-sleeve, 0], [-70, 0]], 141, C.ink); stroke(ctx, [[-sleeve, 0], [-70, 0]], 128, o.sleeve); L.ink(ctx, [[-38, -56], [-30, 56]], 5, { seed: 66 }); }
    ctx.restore();
  }

  // ---------- the puppy ----------
  function pupHead(ctx, x, y, s, t, o = {}) {
    const q = o.q || 0, tt = S2(t), br = Math.sin(tt * 3) * 0.012;
    ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) + Math.sin(tt * 1.7) * 0.02); ctx.scale(s * (1 - q * 0.24 + br), s * (1 + q * 0.12 - br));
    const sw = Math.sin(tt * 3.2) * 8 + (o.earUp || 0) * -50;
    [-1, 1].forEach((m) => { const e = L.spline([[-120, -142], [-190, -158], [-262, -70 + sw * 0.4], [-282, 70 + sw], [-228, 118 + sw], [-178, 30], [-140, -50]], true, 7).map(([a, b]) => [a * m, b]);
      L.shape(ctx, e, { fill: C.choc, line: 5, seed: 70 + m, grain: 0.35 }); });
    const ch = 1 + q * 0.12, head = L.spline([[-140, -124], [-60, -166], [60, -166], [140, -124], [184, -10], [178 * ch, 88], [94, 152], [-94, 152], [-178 * ch, 88], [-184, -10]], true, 8);
    const blaze = L.spline([[0, -176], [24, -120], [34, -34], [98, 18], [128, 84], [70, 156], [-70, 156], [-128, 84], [-98, 18], [-34, -34], [-24, -120]], true, 7);
    L.shape(ctx, head, { fill: C.pup, line: 6, seed: 73, grain: 0.3, breaks: 0.1, shade: [{ pts: L.spline([[60, -170], [160, -170], [168, 40], [60, 50], [44, -40]], true, 6), color: C.choc }, { pts: blaze, color: C.muz }, { pts: L.rect(-200, 120, 400, 80), color: C.pupD, alpha: 0.25 }] });
    const bl = !o.noBlink && ((tt + 1.4) % 2.7) < 0.16;
    [-1, 1].forEach((m) => { const ex = m * 84, ey = -26, lk = (o.look || 0) * 9;
      if (o.eyes === 'shut' || bl) L.ink(ctx, o.eyes === 'shut' ? [[ex - 30, ey + 8], [ex, ey - 14], [ex + 30, ey + 8]] : [[ex - 28, ey], [ex, ey + 8], [ex + 28, ey]], 8, { seed: 74 + m, color: m > 0 ? C.cream : C.ink });
      else { L.shape(ctx, L.ellipse(ex, ey, 36, 42, 24), { fill: C.cream, line: 4.5, seed: 75 + m, grain: 0 }); L.shape(ctx, L.ellipse(ex + lk, ey + 4 + (o.lookY || 0) * 8, 26, 33, 20), { fill: C.ink, line: 0, grain: 0, off: [0, 0] }); ctx.fillStyle = C.cream; ctx.beginPath(); ctx.arc(ex + lk - 9, ey - 10, 9, 0, TAU); ctx.arc(ex + lk + 10, ey + 14, 4.5, 0, TAU); ctx.fill(); }
      const bw = o.sad ? 14 : 0; L.ink(ctx, [[ex - 26, ey - 62 + (m < 0 ? bw : -bw)], [ex + 26, ey - 62 + (m < 0 ? -bw : bw)]], 8, { seed: 78 + m, color: m > 0 ? C.muz : C.choc }); });
    L.shape(ctx, L.spline([[-38, 36], [0, 28], [38, 36], [20, 66], [0, 76], [-20, 66]], true, 6), { fill: C.ink, line: 0, grain: 0.2, off: [0, 0] }); ctx.fillStyle = H.rgba(C.cream, 0.75); ctx.beginPath(); ctx.ellipse(-14, 42, 9, 5, -0.2, 0, TAU); ctx.fill();
    if (q > 0.45) { L.shape(ctx, L.ellipse(0, 112, 26, 20, 18), { fill: C.salmonD, line: 5, seed: 80 }); [-1, 1].forEach((m) => [0, 1].forEach((j) => L.ink(ctx, [[m * (118 - j * 22), 46 + j * 4], [m * (100 - j * 22), 74], [m * (112 - j * 22), 106]], 5, { seed: 81 + j }))); }
    else { if (!o.sad) { const tl = 34 + Math.sin(tt * 8) * 6; L.shape(ctx, L.spline([[-22, 106], [22, 106], [24, 110 + tl], [0, 122 + tl], [-24, 110 + tl]], true, 6), { fill: C.salmon, line: 4.5, seed: 83 }); L.ink(ctx, [[0, 112], [0, 104 + tl]], 3.5, { seed: 84 }); }
      L.ink(ctx, [[0, 74], [0, 96]], 6, { seed: 85 }); const d = o.sad ? -14 : 8; L.ink(ctx, [[-62, 98 - d], [-34, 108 + d * 0.4], [0, 96], [34, 108 + d * 0.4], [62, 98 - d]], 6, { seed: 86 }); }
    ctx.fillStyle = C.choc; [[-58, 84], [-72, 98], [-50, 100], [58, 84], [72, 98], [50, 100]].forEach(([a, b]) => { ctx.beginPath(); ctx.arc(a, b, 3.6, 0, TAU); ctx.fill(); });
    ctx.restore();
  }
  function puppy(ctx, x, y, s, t, o = {}) { // y = floor line under the paws
    const tt = S2(t), wag = Math.sin(tt * (o.sad ? 2 : 15)) * (o.sad ? 0.1 : 0.4);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(50,30,20,0.22)'; ctx.beginPath(); ctx.ellipse(14, 4, 240, 26, 0, 0, TAU); ctx.fill();
    ctx.save(); ctx.translate(150, -90); ctx.rotate(wag + 0.5); L.shape(ctx, L.spline([[-24, 10], [-30, -70], [-4, -170], [24, -176], [20, -80], [26, 14]], true, 6), { fill: C.pup, line: 5.5, seed: 90, shade: [{ pts: L.rect(-40, -200, 90, 70), color: C.muz }] }); ctx.restore();
    L.shape(ctx, L.spline([[-100, -330], [100, -330], [150, -190], [178, -60], [150, 0], [-150, 0], [-178, -60], [-150, -190]], true, 7), { fill: C.pup, line: 6, seed: 91, grain: 0.3, shade: [{ pts: L.spline([[0, -340], [84, -280], [70, -120], [0, -70], [-70, -120], [-84, -280]], true, 6), color: C.muz }, { pts: L.rect(96, -340, 140, 360), color: C.pupD, alpha: 0.5 }] });
    [-1, 1].forEach((m) => { const up = (o.paw || 0) * (m < 0 ? 1 : o.both ? 1 : 0), pts = L.spline([[m * 62, -150], [m * (66 + up * 66), -84 - up * 120], [m * (64 + up * 100), -24 - up * 250]], false, 8);
      stroke(ctx, pts, 76, C.ink); stroke(ctx, pts, 64, C.pup); const e = pts[pts.length - 1]; L.shape(ctx, L.ellipse(e[0], e[1] + 6, 54, 36 + up * 12, 24), { fill: C.muz, line: 5.5, seed: 93 + m });
      if (up > 0.5) { ctx.fillStyle = C.salmonL; [[0, 14, 20, 15], [-24, -8, 8, 9], [0, -18, 8, 9], [24, -8, 8, 9]].forEach(([a, b, c, d]) => { ctx.beginPath(); ctx.ellipse(e[0] + a, e[1] + b, c, d, 0, 0, TAU); ctx.fill(); }); } else [-16, 14].forEach((a) => L.ink(ctx, [[e[0] + a, e[1] + 10], [e[0] + a, e[1] + 34]], 4.5, { seed: 95 })); });
    L.shape(ctx, L.rrect(-104, -344, 208, 40, 18), { fill: o.collar || C.teal, line: 5, seed: 96 }); L.shape(ctx, L.ellipse(0, -290, 24, 24, 20), { fill: C.butter, line: 4.5, seed: 97 });
    pupHead(ctx, 0, -450, 1.02, t, o); ctx.restore();
  }

  // ---------- the human: an egg-tall head, side-swept hair, whites in the eyes ----------
  function human(ctx, x, y, s, t, o = {}) {
    const tt = S2(t), br = Math.sin(tt * 2.4) * 4, A = o.alt, skin = A ? C.skin2 : C.skin, skD = A ? C.skin2D : C.skinD, sh = o.shake ? Math.sin(tt * 40) * 6 * o.shake : 0;
    ctx.save(); ctx.translate(x + sh, y); ctx.scale(s, s);
    L.shape(ctx, L.spline([[-230, 60], [-212, -120], [-120, -190], [120, -190], [212, -120], [230, 60]], true, 7), { fill: o.shirt || C.plum, line: 5.5, seed: 101, shade: [{ pts: L.rect(70, -220, 220, 340), color: H.rgba(C.ink, 0.16) }] });
    if (o.coat) { L.shape(ctx, [[-60, -190], [0, -60], [60, -190]], { fill: C.teal, line: 4.5, seed: 102 }); L.ink(ctx, [[0, -60], [0, 60]], 5, { seed: 103 }); }
    else L.shape(ctx, L.spline([[-74, -192], [0, -140], [74, -192], [0, -206]], true, 6), { fill: skD, line: 4.5, seed: 104 });
    L.shape(ctx, L.rect(-42, -270 - br, 84, 90), { fill: skD, line: 4.5, seed: 105 });
    const hy = -420 - br;
    if (!A) L.shape(ctx, L.spline([[-140, hy + 30], [-156, hy - 90], [-96, hy - 206], [50, hy - 222], [150, hy - 130], [158, hy + 60], [120, hy + 150], [-124, hy + 150]], true, 7), { fill: C.hair, line: 5, seed: 106 });
    else { L.shape(ctx, L.ellipse(0, hy - 120, 150, 112, 30), { fill: C.hair, line: 5, seed: 106 }); }
    [-1, 1].forEach((m) => L.shape(ctx, L.ellipse(m * 126, hy + 14, 24, 36, 18), { fill: skin, line: 5, seed: 107 + m }));
    const wide = o.mouth === 'teeth' || o.mouth === 'growl' ? 12 : 0;
    L.shape(ctx, L.spline([[0, hy - 158], [96, hy - 130], [126, hy - 20], [114 + wide, hy + 76], [56, hy + 150], [-56, hy + 150], [-114 - wide, hy + 76], [-126, hy - 20], [-96, hy - 130]], true, 8), { fill: skin, line: 6, seed: 109, grain: 0.22, breaks: 0.1, shade: [{ pts: L.spline([[50, hy - 170], [180, hy - 170], [180, hy + 170], [40, hy + 170], [80, hy]], true, 6), color: skD, alpha: 0.55 }] });
    if (!A) L.shape(ctx, L.spline([[-134, hy - 18], [-122, hy - 142], [-20, hy - 190], [112, hy - 150], [134, hy - 30], [84, hy - 86], [-30, hy - 108], [-104, hy - 70]], true, 7), { fill: C.hair, line: 5, seed: 110 });
    else L.shape(ctx, L.spline([[-126, hy - 40], [-110, hy - 130], [0, hy - 170], [110, hy - 130], [126, hy - 40], [60, hy - 100], [-60, hy - 100]], true, 7), { fill: C.hair, line: 0, seed: 110 });
    const bl = ((tt + 0.8) % 2.9) < 0.16, e = o.eyes || 'open', lk = (o.look || 0) * 12, ly = (o.lookY || 0) * 10;
    [-1, 1].forEach((m) => { const ex = m * 52, ey = hy - 12;
      if (e === 'tight') L.ink(ctx, [[ex - m * 28, ey - 18], [ex + m * -0 - m * -24 - m * 24, ey], [ex - m * 28, ey + 18]].map(([a, b], i) => (i === 1 ? [ex + m * -28 + m * 52, b] : [a, b])).map(([a, b]) => [2 * ex - a, b]), 8, { seed: 111 });
      else if (e === 'calm' || bl) L.ink(ctx, [[ex - 28, ey], [ex, ey + 12], [ex + 28, ey]], 8, { seed: 112 });
      else { const R = e === 'wide' ? 36 : 28; L.shape(ctx, L.ellipse(ex, ey, R, R * 1.15, 24), { fill: C.cream, line: 5, seed: 113 + m, grain: 0 }); if (o.hearts) heart(ctx, ex, ey + 2, 24 + Math.sin(tt * 12) * 3, 0, C.salmon); else { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(ex + lk, ey + ly, e === 'wide' ? 11 : 14, 0, TAU); ctx.fill(); } }
      const an = (o.anger || 0) * 26; L.ink(ctx, [[ex - 34, ey - 56 + (m < 0 ? -an * 0.4 : an)], [ex + 34, ey - 56 + (m < 0 ? an : -an * 0.4)]], 12, { seed: 115 + m, color: C.hair }); });
    L.ink(ctx, [[4, hy + 4], [26, hy + 42], [0, hy + 48]], 6, { seed: 117 });
    if (o.glasses) [-1, 1].forEach((m) => L.ink(ctx, L.ellipse(m * 52, hy - 12, 44, 42, 28), 8, { closed: true, seed: 118 })), L.ink(ctx, [[-10, hy - 14], [10, hy - 14]], 8, { seed: 119 });
    const m = o.mouth || 'smile', my = hy + 92;
    if (m === 'teeth' || m === 'growl') { const mw = 84, mh = m === 'growl' ? 44 : 30, pts = L.spline([[-mw, my - mh * 0.7], [0, my - mh * 0.5], [mw, my - mh * 0.7], [mw * 0.86, my + mh * 0.8], [0, my + mh], [-mw * 0.86, my + mh * 0.8]], true, 6);
      L.shape(ctx, pts, { fill: C.cream, line: 6, seed: 120, grain: 0 }); ctx.save(); L.path(ctx, pts); ctx.clip();
      if (m === 'growl') { L.plane(ctx, L.rect(-100, my - 10, 200, 20 + Math.abs(Math.sin(tt * 20)) * 16), C.salmonD); } else L.ink(ctx, [[-90, my + 2], [90, my + 2]], 5, { seed: 121, taper: false });
      for (let i = -3; i <= 3; i++) L.ink(ctx, [[i * 24, my - 60], [i * 24, my + 60]], 3.5, { seed: 122 + i, taper: false }); ctx.restore(); }
    else if (m === 'o') L.shape(ctx, L.ellipse(0, my, 28, 34 + Math.sin(tt * 8) * 4, 20), { fill: C.salmonD, line: 6, seed: 123 });
    else if (m === 'flat') L.ink(ctx, [[-34, my], [34, my - 4]], 8, { seed: 124 });
    else { L.shape(ctx, L.spline([[-56, my - 14], [0, my - 4], [56, my - 14], [34, my + 24], [0, my + 34], [-34, my + 24]], true, 6), { fill: C.salmonD, line: 6, seed: 125 }); }
    if (o.blush) [-1, 1].forEach((q) => L.plane(ctx, L.ellipse(q * 86, hy + 48, 26, 16, 16), C.salmon, { alpha: 0.55, grain: 0 }));
    ctx.restore();
  }

  // ---------- bubble wrap: one drawn bubble = one real pop (15 x 8 = 120) ----------
  const ORD = (() => { const r = H.rng(77), a = []; for (let i = 0; i < 120; i++) a.push(i + r.range(0, 22)); return a.map((v, i) => [v, i]).sort((p, q) => p[0] - q[0]).map((p) => p[1]); })(), RANK = []; ORD.forEach((c, i) => { RANK[c] = i; });
  function wrap(ctx, x0, y0, cols, rows, cell, n, t, o = {}) { // n = popped so far (may be fractional)
    const wd = cols * cell, ht = rows * cell; L.shape(ctx, L.rrect(x0 - 18, y0 - 18, wd + 36, ht + 36, 26), { fill: o.bg || C.skyL, line: 5.5, seed: 130, grain: 0.15 });
    for (let i = 0; i < cols * rows; i++) { const cx = x0 + (i % cols + 0.5) * cell, cy = y0 + (Math.floor(i / cols) + 0.5) * cell, rk = o.rank ? o.rank(i) : RANK[i % 120], d = n - rk, r = cell * 0.42;
      if (d > 0) { ctx.fillStyle = o.popCol || C.salmon; L.path(ctx, L.starPts(cx, cy, r * (1 + 0.55 * Math.max(0, 1 - d / 5)), 7, 0.72, rk)); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 2.6; ctx.stroke(); ctx.beginPath(); ctx.moveTo(cx - r * 0.35, cy - r * 0.2); ctx.lineTo(cx + r * 0.1, cy + r * 0.1); ctx.lineTo(cx + r * 0.35, cy - r * 0.1); ctx.stroke(); }
      else { ctx.fillStyle = H.rgba(C.skyD, 0.5); ctx.beginPath(); ctx.arc(cx + 4, cy + 5, r, 0, TAU); ctx.fill(); ctx.fillStyle = C.sky; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.stroke(); ctx.strokeStyle = C.cream; ctx.lineWidth = cell * 0.08; ctx.beginPath(); ctx.arc(cx, cy, r * 0.62, 3.4 + Math.sin(t * 2 + i) * 0.15, 4.6 + Math.sin(t * 2 + i) * 0.15); ctx.stroke(); } }
  }
  // animal portraits
  function cow(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const tt = S2(t), chew = Math.sin(tt * 6) * 12;
    L.shape(ctx, L.spline([[-250, 320], [-210, 150], [210, 150], [250, 320]], true, 6), { fill: C.cream, line: 5.5, seed: 140, shade: [{ pts: L.ellipse(120, 230, 100, 70, 20), color: C.hair }] });
    [-1, 1].forEach((m) => { L.shape(ctx, L.spline([[m * 96, -110], [m * 210, -140 + Math.sin(tt * 4) * 10], [m * 220, -80], [m * 120, -50]], true, 6), { fill: C.hair, line: 5, seed: 141 + m }); L.shape(ctx, L.spline([[m * 60, -140], [m * 104, -190], [m * 96, -236], [m * 128, -180], [m * 104, -126]], true, 5), { fill: C.butterL, line: 5, seed: 143 + m }); });
    L.shape(ctx, L.spline([[-110, -140], [0, -160], [110, -140], [112, 0], [84, 110], [-84, 110], [-112, 0]], true, 7), { fill: C.cream, line: 6, seed: 145, shade: [{ pts: L.spline([[20, -170], [140, -170], [130, 10], [50, 0]], true, 6), color: C.hair }] });
    L.shape(ctx, L.ellipse(chew * 0.6, 120 + Math.abs(chew) * 0.4, 124, 66, 30), { fill: C.salmonL, line: 6, seed: 146 }); ctx.fillStyle = C.ink; [-44, 44].forEach((a) => { ctx.beginPath(); ctx.ellipse(a + chew * 0.6, 106, 13, 18, 0, 0, TAU); ctx.fill(); }); L.ink(ctx, [[-50 + chew, 152], [0 + chew, 158], [50 + chew, 150]], 6, { seed: 147 });
    [-58, 58].forEach((a) => { L.shape(ctx, L.ellipse(a, -40, 24, 26, 20), { fill: C.cream, line: 5, seed: 148, grain: 0 }); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(a, -34, 12, 0, TAU); ctx.fill(); L.ink(ctx, [[a - 28, -52], [a + 28, -52]], 9, { seed: 149 }); }); ctx.restore(); }
  function llama(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const tt = S2(t), wob = Math.sin(tt * 9); ctx.rotate(wob * 0.06);
    L.shape(ctx, L.spline([[-100, 340], [-86, 60], [86, 60], [100, 340]], true, 6), { fill: C.paperD, line: 5.5, seed: 150 }); [-1, 1].forEach((m) => L.shape(ctx, L.spline([[m * 54, -170], [m * 66, -270], [m * 104, -290], [m * 112, -180]], true, 6), { fill: C.paperD, line: 5, seed: 151 + m }));
    L.shape(ctx, L.spline([[-104, -120], [0, -190], [104, -120], [98, 40], [60, 120], [-60, 120], [-98, 40]], true, 7), { fill: C.cream, line: 6, seed: 153 });
    const hp = []; for (let i = 0; i <= 18; i++) { const a = Math.PI + i / 18 * Math.PI, r = i % 2 ? 150 + wob * 12 : 88; hp.push([Math.cos(a) * r, -150 + Math.sin(a) * r * 1.05]); } L.shape(ctx, hp, { fill: C.salmonD, line: 5.5, seed: 154 });
    [-1, 1].forEach((m) => { L.shape(ctx, L.ellipse(m * 52, -56, 40, 42, 24), { fill: C.cream, line: 5.5, seed: 155 + m, grain: 0 }); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(m * 34, -50 + m * 10, 15, 0, TAU); ctx.fill(); });
    L.shape(ctx, L.ellipse(0, 46, 66, 48, 24), { fill: C.paperD, line: 5.5, seed: 157 }); ctx.fillStyle = C.ink; [-18, 18].forEach((a) => { ctx.beginPath(); ctx.ellipse(a, 30, 7, 10, 0, 0, TAU); ctx.fill(); });
    L.shape(ctx, L.spline([[6, 66], [52, 66], [86 + wob * 16, 130], [60 + wob * 18, 176], [26 + wob * 10, 130]], true, 6), { fill: C.salmon, line: 5, seed: 158 }); L.shape(ctx, L.rrect(-26, 58, 24, 28, 5), { fill: C.cream, line: 4, seed: 159 }); ctx.restore(); }

  const S = {};
  // 1. HOOK: finished puppy face between two squeezing hands at t = 0
  const squeeze = (t) => 0.45 + 0.13 * Math.sin(S2(t) * 7) + 0.4 * Math.max(Math.exp(-Math.pow((t - w(0, 'squish') - 0.12) / 0.22, 2)), Math.exp(-Math.pow((t - w(0, 'why') - 0.12) / 0.3, 2)));
  function squishShot(ctx, t, q, o = {}) {
    L.rays(ctx, 540, 940, 26, 1700, H.rgba(o.ray || C.pistL, 0.7), { rot: t * 0.12 });
    L.shape(ctx, L.spline([[130, 2000], [230, 1420], [850, 1420], [950, 2000]], true, 6), { fill: C.pup, line: 6, seed: 160, shade: [{ pts: L.ellipse(540, 1660, 190, 330, 30), color: C.muz }] });
    L.shape(ctx, L.rrect(318, 1318, 444, 86, 34), { fill: C.teal, line: 6, seed: 161 }); L.shape(ctx, L.ellipse(540, 1428, 50, 50, 24), { fill: C.butter, line: 6, seed: 162 });
    pupHead(ctx, 540, 960, 2.05, t, { q, noBlink: t < 1 });
    const hx = (o.off || 0) + q * 78, sh = Math.sin(S2(t) * 30) * 5 * q;
    hand(ctx, 20 + hx + sh, 1370, 1.95, -0.95, { grip: 0.02 + q * 0.28, sleeve: C.plum, flip: false }); hand(ctx, 1060 - hx - sh, 1370, 1.95, Math.PI + 0.95, { grip: 0.02 + q * 0.28, sleeve: C.plum, flip: true });
  }
  S.hook = (ctx, t) => { ground(ctx, C.pist); ctx.save(); cam(ctx, t, { a: 0, b: CUT.lab, z0: 1, z1: 1.08, cy: 980, punch: [w(0, 'squish'), w(0, 'why')] }); squishShot(ctx, t, squeeze(t)); ctx.restore();
    const ho = 1 - ph(t, 1.5, 1.75); if (ho > 0.01) { ctx.save(); ctx.globalAlpha = ho; card(ctx, 'MUST. SQUEEZE.', 540, 330, { px: 96, maxW: 1000, rot: -0.03 + Math.sin(S2(t) * 14) * 0.008, bg: C.salmon, col: C.cream, plate: C.ink }); ctx.restore(); } };
  // 2. LAB: a scientist holds up a sheet of bubble wrap and pops it
  S.lab = (ctx, t) => { ground(ctx, C.sky, C.skyD, 1480); ctx.save(); cam(ctx, t, { a: CUT.lab, b: CUT.show, z0: 1.02, z1: 1.12, cy: 1000, punch: [w(1, 'bubble'), w(1, 'wrap')] });
    L.rays(ctx, 540, 700, 24, 1500, H.rgba(C.skyL, 0.6), { rot: -t * 0.08 });
    human(ctx, 540, 1090, 1.45, t, { alt: true, coat: true, shirt: C.cream, glasses: true, mouth: t > w(1, 'bubble') ? 'teeth' : 'smile', lookY: 0.7, look: Math.sin(S2(t) * 2), eyes: t > w(1, 'bubble') ? 'wide' : 'open' });
    const ty = 1000 + Math.sin(S2(t) * 3) * 8, n = 3 + Math.max(0, (t - CUT.lab) * 5) + 14 * ph(t, w(1, 'bubble'), w(1, 'wrap') + 0.4);
    ctx.save(); ctx.translate(540, ty); ctx.rotate(Math.sin(S2(t) * 2.2) * 0.02); wrap(ctx, -396, 0, 9, 6, 88, n, t, { rank: (i) => (i * 31) % 54 }); ctx.restore();
    hand(ctx, 60, ty + 330, 1.4, -0.3, { sleeve: C.cream, col: C.skin2, grip: 0.5 }); hand(ctx, 1020, ty + 330, 1.4, Math.PI + 0.3, { sleeve: C.cream, col: C.skin2, grip: 0.5, flip: true });
    burst(ctx, 250, 1010, 130, pop(t, w(1, 'bubble') - 0.05), C.butter, 'POP!', 64, S2(t) * 0.2, C.ink); burst(ctx, 850, 1180, 120, pop(t, w(1, 'wrap') - 0.05), C.salmon, 'POP!', 60, -S2(t) * 0.2); ctx.restore(); };
  // 3. SHOW: slides flip on a big screen, a viewer's thumbs go at the sheet
  S.show = (ctx, t) => { ground(ctx, C.plum, C.plumD, 1180); ctx.save(); cam(ctx, t, { a: CUT.show, b: CUT.ord, z0: 1, z1: 1.12, cy: 1100, dy: -30, punch: [w(2, 'pop')] });
    const k = t < w(2, 'people') ? 0 : t < w(2, 'photos') ? 1 : 2;
    ctx.fillStyle = H.rgba(C.butterL, 0.13 + 0.03 * Math.sin(S2(t) * 20)); L.path(ctx, [[540, 1500], [110, 210], [970, 210]]); ctx.fill();
    L.shape(ctx, L.rrect(90, 190, 900, 680, 20), { fill: [C.butterL, C.pistL, C.skyL, C.salmonL][k], line: 8, seed: 170 }); ctx.save(); ctx.beginPath(); ctx.rect(96, 196, 888, 668); ctx.clip();
    const tk = [CUT.show - 0.4, w(2, 'people'), w(2, 'photos')][k], sl = (1 - EO(t, tk - 0.02, tk + 0.18)) * 500;
    [() => cow(ctx, 540 + sl, 560, 1.25, t), () => llama(ctx, 540 + sl, 590, 1.2, t), () => pupHead(ctx, 540 + sl, 540, 1.5, t, {}), () => cow(ctx, 540 + sl, 560, 1.25, t)][k](); ctx.restore();
    wrap(ctx, 110, 1010, 11, 6, 78, 4 + Math.max(0, t - CUT.show) * 4 + 26 * ph(t, w(2, 'pop') - 0.1, CUT.ord), t, { rank: (i) => (i * 29) % 66 });
    const p = Math.abs(Math.sin(S2(t) * (t > w(2, 'pop') ? 16 : 8))) * 34; hand(ctx, 190, 1640 - p, 1.7, -1.05, { sleeve: C.butter, grip: 0.35, len: 500 }); hand(ctx, 890, 1640 - 34 + p, 1.7, -Math.PI + 1.05, { sleeve: C.butter, grip: 0.35, flip: true, len: 500 }); ctx.restore(); };
  // 4-6. TESTS: photo on top, 120-bubble sheet below, the counter climbs with the pops
  function test(ctx, t, a, b, o) { ground(ctx, o.bg); ctx.save(); cam(ctx, t, { a, b, z0: 1, z1: 1.04, cy: 940, punch: [o.hit] });
    const u = EO(t, a + 0.05, o.hit + 0.35), n = o.n * u, jig = o.cute ? Math.sin(S2(t) * 34) * 7 : 0;
    ctx.save(); ctx.translate(540 + jig, 520); ctx.rotate(-0.025 + Math.sin(S2(t) * 2) * 0.006); L.shape(ctx, L.rrect(-440 + 14, -340 + 16, 880, 690, 18), { fill: 'rgba(50,30,20,0.25)', line: 0, grain: 0, off: [0, 0] }); L.shape(ctx, L.rrect(-440, -340, 880, 690, 18), { fill: C.cream, line: 6, seed: 180 });
    ctx.save(); ctx.beginPath(); ctx.rect(-405, -305, 810, 620); ctx.clip(); ctx.fillStyle = o.in; ctx.fillRect(-410, -310, 830, 640); L.rays(ctx, 0, 40, 18, 700, H.rgba(C.cream, 0.3), { rot: t * 0.2 }); o.draw(ctx, t); ctx.restore(); ctx.restore();
    wrap(ctx, 75, 1000, 15, 8, 62, n, t, { popCol: o.col });
    burst(ctx, 800, 800, 210 + (o.cute ? Math.sin(S2(t) * 24) * 8 : 0), 1, o.col, '', 0, S2(t) * 0.1); L.text(ctx, String(Math.round(n)), 800, 778, { font: AS(150), fill: C.cream, plate: C.ink, align: 'center', base: 'middle', maxW: 280 }); L.text(ctx, 'POPS', 800, 880, { font: AS(48), fill: C.cream, align: 'center', base: 'middle' });
    if (o.cute) { const p = Math.abs(Math.sin(S2(t) * 20)) * 60; hand(ctx, 150, 1560 - p, 1.5, -1.0, { sleeve: C.butter, grip: 0.4 }); hand(ctx, 930, 1500 + p, 1.5, -Math.PI + 1.0, { sleeve: C.butter, grip: 0.4, flip: true }); }
    ctx.restore(); }
  S.ord = (ctx, t) => test(ctx, t, CUT.ord, CUT.fun, { bg: C.paper, in: C.pist, n: 100, hit: w(3, 'hundred'), col: C.teal, draw: (c) => cow(c, -60, 20, 1.2, t) });
  S.fun = (ctx, t) => test(ctx, t, CUT.fun, CUT.cute, { bg: C.butterL, in: C.sky, n: 80, hit: w(4, 'eighty'), col: C.plum, draw: (c) => llama(c, -70, 50, 1.15, t) });
  S.cute = (ctx, t) => test(ctx, t, CUT.cute, CUT.name, { bg: C.pist, in: C.butterL, n: 120, hit: w(5, 'hundred'), col: C.salmon, cute: true, draw: (c) => { pupHead(c, -50, 0, 1.4, t, {}); } });
  // 7. NAME: the growling human, the innocent puppy, the term
  S.name = (ctx, t) => { ground(ctx, C.salmon, C.salmonD, 1330); ctx.save(); cam(ctx, t, { a: CUT.name, b: CUT.pat, z0: 1, z1: 1.07, cy: 1000, punch: [w(6, 'cute'), w(6, 'aggression')] });
    L.rays(ctx, 540, 820, 26, 1600, H.rgba(C.salmonL, 0.5), { rot: t * 0.15 }); human(ctx, 540, 1250, 1.42, t, { shirt: C.teal, mouth: 'teeth', eyes: 'wide', anger: 1, shake: 1, lookY: 1 });
    const f = Math.sin(S2(t) * 36) * 8; hand(ctx, 60, 1030 + f, 1.35, -0.9, { sleeve: C.teal, grip: 1 }); hand(ctx, 1020, 1030 - f, 1.35, -Math.PI + 0.9, { sleeve: C.teal, grip: 1, flip: true });
    puppy(ctx, 540, 1640, 1.0, t, { lookY: -1 });
    const a = pop(t, w(6, 'cute') - 0.12), b = pop(t, w(6, 'aggression') - 0.1); if (a > 0.01) { ctx.save(); ctx.translate(540, 285); ctx.scale(a, a); L.text(ctx, 'cute', 0, 0, { font: OS(150), fill: C.cream, plate: C.plum, align: 'center', base: 'middle' }); ctx.restore(); } card(ctx, 'AGGRESSION', 540, 415, { px: 100, k: b, bg: C.ink, col: C.butter, rot: -0.02 + f * 0.001 }); ctx.restore(); };
  // 8. PAT: the fist gets vetoed, opens, and pats the puppy
  S.pat = (ctx, t) => { ground(ctx, C.pist, C.pistD, 1330); ctx.save(); cam(ctx, t, { a: CUT.pat, b: CUT.brain, z0: 1, z1: 1.08, cy: 1000, punch: [w(7, 'no')] }); L.rays(ctx, 540, 900, 24, 1600, H.rgba(C.pistL, 0.6), { rot: -t * 0.08 });
    const op = EI(t, w(7, 'nobody') - 0.1, w(7, 'actually')), d = EI(t, w(7, 'actually'), w(7, 'hurt')), patY = d * Math.max(0, Math.sin(S2(t) * 11)) * 46;
    puppy(ctx, 500, 1500, 1.5, t, { eyes: d > 0.9 ? 'shut' : null, look: d < 0.9 ? 0.8 : 0, lookY: -0.8, q: d * 0.12 });
    hand(ctx, H.lerp(900, 860, d), H.lerp(430, 360, d) + patY, 1.75, H.lerp(2.5, 2.75, d), { grip: H.lerp(1.15, 0.25, op), sleeve: C.plum, flip: true, len: 600 });
    burst(ctx, 290, 350, 190, pop(t, w(7, 'no') - 0.08, w(7, 'wants')), C.salmon, 'NOPE', 78, S2(t) * 0.15);
    for (let i = 0; i < 5; i++) { const u = ((t - w(7, 'hurt')) * 0.8 + i * 0.21); if (t > w(7, 'hurt') - 0.2 && u > 0) heart(ctx, 220 + i * 60 + Math.sin(u * 6 + i) * 30, 760 - (u % 1) * 420, 34, Math.sin(u * 5) * 0.3, C.salmon); } ctx.restore(); };
  // 9. BRAIN: profile cutaway; the reward core lights, joy fills the head and spills out
  const PROF = L.spline([[-270, 1000], [-210, 380], [-330, 250], [-400, 0], [-350, -270], [-130, -420], [120, -410], [290, -270], [326, -110], [322, -40], [420, 90], [346, 130], [352, 190], [330, 230], [338, 290], [270, 360], [130, 370], [140, 1000]], true, 8);
  const BRAIN = L.spline([[-290, 20], [-320, -120], [-230, -290], [-50, -350], [130, -320], [226, -190], [206, -70], [90, -20], [-20, 30], [-60, 100], [-170, 110]], true, 8);
  S.brain = (ctx, t) => { ground(ctx, C.sky); ctx.save(); cam(ctx, t, { a: CUT.brain, b: CUT.mask, z0: 1, z1: 1.07, cy: 900, punch: [w(8, 'fire'), w(8, 'too')] }); L.rays(ctx, 480, 820, 26, 1700, H.rgba(C.skyL, 0.6), { rot: t * 0.07 });
    const shk = ph(t, w(8, 'almost'), w(8, 'too')) * Math.sin(S2(t) * 36) * 7, ox = 450 + shk, oy = 970, SC = 1.18, M = (p) => L.xform(p, ox, oy, 0, SC), lv = EI(t, w(8, 'reward'), w(8, 'joy') + 0.1), fy = oy + H.lerp(720, -500, lv);
    const pr = M(PROF), wave = [[-300, 2200]]; for (let x = -300; x <= 1400; x += 30) wave.push([x, fy + Math.sin(x * 0.014 + t * 7) * 16]); wave.push([1400, 2200]);
    L.shape(ctx, pr, { fill: C.skin, line: 8, seed: 190, breaks: 0.08, shade: [{ pts: wave, color: C.butter }] });
    const BR = M(BRAIN); L.shape(ctx, BR, { fill: C.brain, line: 6, seed: 191, shade: [{ pts: L.rect(0, oy - 60, 900, 220), color: C.brainD, alpha: 0.5 }, { pts: wave, color: C.butterD, alpha: 0.35 }] });
    [[[-250, -60], [-180, -110], [-120, -50], [-60, -100]], [[-230, -190], [-150, -230], [-90, -170], [-10, -230], [60, -170]], [[40, -280], [100, -230], [60, -190]], [[110, -130], [170, -170], [190, -110]], [[-200, 40], [-130, 10], [-90, 60]]].forEach((p, i) => L.ink(ctx, M(L.spline(p, false, 6)), 8, { seed: 192 + i, color: C.brainD }));
    const on = EO(t, w(8, 'fire') - 0.05, w(8, 'fire') + 0.2), rw = ph(t, w(8, 'reward') - 0.1, w(8, 'reward') + 0.2), th = 1 + 0.12 * Math.sin(S2(t) * 16), [gx, gy] = M([[-10, -70]])[0];
    if (on > 0) { L.rays(ctx, gx, gy, 14, 210 * th * on, H.rgba(C.butter, 0.85), { rot: S2(t) * 1.2, r0: 60 }); burst(ctx, gx, gy, 88 * th, on, C.butter, '', 0, S2(t) * 0.5); heart(ctx, gx, gy, 40 * on * th, 0, C.salmon); }
    card(ctx, 'REWARD SYSTEM', 560, 290, { px: 72, k: pop(t, w(8, 'reward') - 0.12, w(8, 'its')), bg: C.ink, col: C.butter });
    if (rw > 0 && t < w(8, 'its') + 0.15) L.ink(ctx, [[560, 350], [gx + 30, gy - 90]], 8, { upto: rw, seed: 199 });
    const [ex, ey] = M([[236, 10]])[0], wide = ph(t, w(8, 'almost'), w(8, 'too')); L.shape(ctx, L.ellipse(ex, ey, 40 + wide * 12, 50 + wide * 16, 24), { fill: C.cream, line: 6, seed: 200, grain: 0 }); heart(ctx, ex + 8, ey + 2, 26 + wide * 10, 0, C.salmon); L.ink(ctx, [[ex - 50, ey - 80 - wide * 22], [ex + 46, ey - 96 - wide * 22]], 14, { seed: 201, color: C.hair });
    L.shape(ctx, L.ellipse(ox + 350, oy + 250, 30 + wide * 18, 18 + wide * 34, 20), { fill: C.salmonD, line: 6, seed: 202 });
    // the cute thing that goes in through the eye, then the overflow
    const px = H.lerp(1000, 900, EO(t, CUT.brain, CUT.brain + 0.4)); pupHead(ctx, px, 500 + Math.sin(S2(t) * 5) * 14, 0.54, t, {}); for (let i = 0; i < 4; i++) { const u = (t * 1.6 + i / 4) % 1; heart(ctx, H.lerp(920, ex + 50, u), H.lerp(610, ey, u) + Math.sin(u * 9) * 18, 22 * (1 - u * 0.4), 0, C.salmon); }
    const sp = ph(t, w(8, 'too') - 0.1, w(8, 'too') + 0.25); if (sp > 0) { for (let i = 0; i < 12; i++) { const u = ((t - w(8, 'too')) * 1.5 + i / 12); if (u < 0) continue; const v = u % 1, a = -Math.PI * (0.12 + 0.76 * ((i * 5) % 12) / 11), r = 130 + v * 480; L.shape(ctx, L.ellipse(ox - 10 + Math.cos(a) * r, oy - 420 + Math.sin(a) * r * 0.7 + v * v * 420, 26, 34, 16), { fill: C.butter, line: 4.5, seed: 203 + i, grain: 0.1 }); }
      const gt = sp * (1 + 0.1 * Math.sin(S2(t) * 14)), yb = oy - 450, jets = [[-330, 130], [-190, 300], [0, 370], [190, 300], [330, 130]].map(([jx, jy]) => L.spline([[ox - 10 + jx * 0.08, yb + 60], [ox - 10 + jx * 0.3 * gt, yb - jy * 0.75 * gt], [ox - 10 + jx * 0.68 * gt, yb - jy * gt], [ox - 10 + jx * gt, yb - jy * 0.62 * gt]], false, 8)); jets.forEach((j) => stroke(ctx, j, 66, C.ink)); jets.forEach((j) => stroke(ctx, j, 52, C.butter)); stroke(ctx, [[ox - 50, yb + 72], [ox + 30, yb + 72]], 60, C.butter); } ctx.restore(); };
  // 10. MASK: the brain, flushed with joy, holds up a fake angry mask; the thermometer drops
  S.mask = (ctx, t) => { ground(ctx, C.plumL, C.plum, 1380); ctx.save(); cam(ctx, t, { a: CUT.mask, b: CUT.teeth, z0: 1, z1: 1.08, cy: 960, punch: [w(9, 'fakes'), w(9, 'cool')] }); L.rays(ctx, 480, 900, 24, 1700, H.rgba('#C4ACC0', 0.6), { rot: -t * 0.1 });
    const tt = S2(t), mk = EI(t, w(9, 'brain') - 0.05, w(9, 'fakes') + 0.12), cool = EI(t, w(9, 'cool') - 0.1, w(9, 'down') + 0.25), jig = (1 - cool) * Math.sin(tt * 30) * 6, bx = 440 + jig, by = 860 + Math.sin(tt * 4) * 10;
    [-1, 1].forEach((m) => { const l = L.spline([[bx + m * 90, by + 280], [bx + m * 110, by + 400], [bx + m * 100, 1400]], false, 6); stroke(ctx, l, 46, C.ink); stroke(ctx, l, 34, C.brain); L.shape(ctx, L.ellipse(bx + m * 126, 1404, 78, 36, 20), { fill: C.cream, line: 6, seed: 230 + m }); });
    const lump = []; for (let i = 0; i < 22; i++) { const a = i / 22 * TAU, r = (i % 2 ? 1.06 : 0.95); lump.push([bx + Math.cos(a) * 360 * r, by + Math.sin(a) * 310 * r]); } L.shape(ctx, L.spline(lump, true, 6), { fill: H.rgba(H.mix(C.salmonL, C.brain, cool)), line: 8, seed: 232, shade: [{ pts: L.ellipse(bx + 260, by + 120, 260, 330, 30), color: C.brainD, alpha: 0.4 }] });
    L.ink(ctx, [[bx, by - 300], [bx + 12, by - 200], [bx - 6, by - 130]], 9, { seed: 233, color: C.brainD }); [[-230, -170, 1], [210, -180, -1], [-270, 60, 1], [270, 70, -1]].forEach(([a, b, m], i) => L.ink(ctx, L.spline([[bx + a, by + b], [bx + a + 50 * m, by + b - 40], [bx + a + 90 * m, by + b + 14], [bx + a + 46 * m, by + b + 46]], false, 6), 9, { seed: 234 + i, color: C.brainD }));
    const calm = cool > 0.6; [-1, 1].forEach((m) => { const ex = bx + m * 100, ey = by - 20; if (calm) L.ink(ctx, [[ex - 46, ey], [ex, ey + 20], [ex + 46, ey]], 11, { seed: 240 }); else { L.shape(ctx, L.ellipse(ex, ey, 58, 66, 28), { fill: C.cream, line: 6, seed: 241 + m, grain: 0 }); heart(ctx, ex, ey + 2, 40 + Math.sin(tt * 14) * 5, 0, C.salmon); } });
    L.shape(ctx, L.spline([[bx - 80, by + 100], [bx, by + 116], [bx + 80, by + 100], [bx + 46, by + 160], [bx, by + 176], [bx - 46, by + 160]], true, 6), { fill: C.salmonD, line: 6, seed: 243 });
    // mask on a stick
    const mx = H.lerp(bx - 330, bx, mk), my = H.lerp(by + 620, by + 30, mk) + cool * 330, mr = H.lerp(-0.7, 0, mk) - cool * 0.35; const hxx = mx - Math.sin(mr) * 360, hyy = my + Math.cos(mr) * 360, armP = L.spline([[bx - 300, by + 150], [Math.min(bx - 330, hxx - 190), (by + 150 + hyy) / 2 + 60], [hxx - 70, hyy + 10]], false, 10); ctx.save(); ctx.translate(mx, my); ctx.rotate(mr); stroke(ctx, [[0, 180], [0, 520]], 30, C.ink); stroke(ctx, [[0, 180], [0, 520]], 18, C.butter);
    L.shape(ctx, L.spline([[-250, -150], [-130, -190], [0, -150], [130, -190], [250, -150], [240, 60], [130, 210], [-130, 210], [-240, 60]], true, 7), { fill: C.salmonD, line: 8, seed: 250, grain: 0.4 });
    [-1, 1].forEach((m) => { L.shape(ctx, [[m * 180, -80], [m * 40, -10], [m * 60, 40], [m * 170, 24]], { fill: C.cream, line: 6, seed: 251 + m, grain: 0 }); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(m * 108, 6, 16, 0, TAU); ctx.fill(); L.ink(ctx, [[m * 210, -130], [m * 30, -40]], 26, { seed: 253 + m }); });
    L.shape(ctx, [[-130, 90], [130, 90], [104, 164], [-104, 164]], { fill: C.cream, line: 6, seed: 255, grain: 0 }); for (let i = -2; i <= 2; i++) L.ink(ctx, [[i * 42 - 21, 90], [i * 42, 126], [i * 42 + 21, 90]], 6, { seed: 256 }); ctx.restore();
    stroke(ctx, armP, 52, C.ink); hand(ctx, hxx - 80, hyy + 10, 1.0, -0.1, { col: C.brain, grip: 0.95, len: 10 }); stroke(ctx, armP, 40, C.brain);
    // thermometer
    const tx = 935, h = H.lerp(660, 190, cool); L.shape(ctx, L.rrect(tx - 46, 420, 92, 800, 46), { fill: C.cream, line: 7, seed: 260 }); L.shape(ctx, L.rrect(tx - 20, 1180 - h, 40, h + 60, 18), { fill: cool > 0.5 ? C.teal : C.salmon, line: 0, seed: 261 }); L.shape(ctx, L.ellipse(tx, 1240, 84, 84, 30), { fill: cool > 0.5 ? C.teal : C.salmon, line: 7, seed: 262 }); for (let i = 0; i < 7; i++) L.ink(ctx, [[tx + 10, 520 + i * 90], [tx + 42, 520 + i * 90]], 6, { seed: 263 + i });
    card(ctx, 'FAKE ANGER', 450, 300, { px: 96, k: pop(t, w(9, 'fakes') - 0.1, w(9, 'cool') - 0.1), bg: C.salmonD, col: C.cream, rot: -0.04 }); card(ctx, 'COOLING…', 450, 300, { px: 96, k: pop(t, w(9, 'cool')), bg: C.teal, col: C.cream, rot: 0.02 }); ctx.restore(); };
  // 11. three quick faces: clench, growl, grip
  S.teeth = (ctx, t) => { ground(ctx, C.butter); ctx.save(); cam(ctx, t, { a: CUT.teeth, b: CUT.growl, z0: 1, z1: 1.14, cy: 900, punch: [w(10, 'teeth')] }); L.rays(ctx, 540, 900, 22, 1700, H.rgba(C.butterL, 0.7), { rot: t * 0.2 }); human(ctx, 540, 1950, 2.7, t, { shirt: C.teal, mouth: 'teeth', eyes: 'wide', shake: 0.6, anger: 0.5 }); ctx.restore(); };
  S.growl = (ctx, t) => { ground(ctx, C.salmonD); ctx.save(); cam(ctx, t, { a: CUT.growl, b: CUT.grip, z0: 1.02, z1: 1.14, cy: 900 }); L.rays(ctx, 540, 900, 22, 1700, H.rgba(C.salmon, 0.7), { rot: -t * 0.4 }); human(ctx, 540, 1990, 2.7, t, { shirt: C.teal, mouth: 'growl', eyes: 'wide', anger: 1.2, shake: 1.6 });
    ctx.save(); ctx.translate(540 + Math.sin(S2(t) * 50) * 8, 340); ctx.rotate(-0.05); L.text(ctx, 'GRRRRR!', 0, 0, { font: AS(190), fill: C.butter, plate: C.ink, align: 'center', base: 'middle', maxW: 800 }); ctx.restore(); ctx.restore(); };
  S.grip = (ctx, t) => { ground(ctx, C.sky); ctx.save(); cam(ctx, t, { a: CUT.grip, b: CUT.bowl, z0: 1.08, z1: 1, cy: 900 }); L.rays(ctx, 540, 900, 22, 1700, H.rgba(C.skyL, 0.7), { rot: t * 0.1 }); const dr = Math.sin(S2(t) * 5) * 14; human(ctx, 540, 1950 + dr, 2.7, t, { shirt: C.teal, mouth: 'smile', eyes: 'calm', blush: true }); for (let i = 0; i < 3; i++) L.sparkle(ctx, [160, 920, 880][i], [520, 420, 1180][i], 60 + 20 * Math.sin(S2(t) * 8 + i), { fill: C.cream, rot: S2(t) }); ctx.restore(); };
  // 12. helpless puppy, the babysitter, the puddle
  const bowl = (ctx, x, y, s, full) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); L.shape(ctx, L.ellipse(0, -90, 150, 34, 30), { fill: full ? C.choc : C.salmonD, line: 6, seed: 270 }); L.shape(ctx, [[-150, -90], [-80, -64], [0, -56], [80, -64], [150, -90], [196, 10], [-196, 10]], { fill: C.salmon, line: 6, seed: 271 }); ctx.restore(); };
  S.bowl = (ctx, t) => { ground(ctx, C.plumL, C.plum, 1330); ctx.save(); cam(ctx, t, { a: CUT.bowl, b: CUT.sitter, z0: 1, z1: 1.12, cy: 900 }); puppy(ctx, 500, 1500, 1.55, t, { sad: true, look: 0.5, lookY: 0.8, rot: 0.1 }); bowl(ctx, 740, 1700, 1.15, false); ctx.restore(); };
  S.sitter = (ctx, t) => { ground(ctx, C.pist, C.pistD, 1330); ctx.save(); cam(ctx, t, { a: CUT.sitter, b: CUT.puddle, z0: 1, z1: 1.08, cy: 900, punch: [w(11, 'babysitter')] }); L.rays(ctx, 540, 900, 22, 1700, H.rgba(C.pistL, 0.7), { rot: t * 0.1 }); human(ctx, 690, 1200, 1.5, t, { shirt: C.salmon, mouth: 'smile', look: -0.9, lookY: 0.8 }); puppy(ctx, 340, 1540, 1.12, t, { look: 1, lookY: -0.4, earUp: 0.5 });
    const b = EO(t, CUT.sitter, w(11, 'babysitter') + 0.1), bx = H.lerp(760, 560, b), by = 1110 + Math.sin(S2(t) * 9) * 8; ctx.save(); ctx.translate(bx, by); ctx.rotate(0.25); L.shape(ctx, L.rrect(-20, -70, 230, 140, 44), { fill: C.cream, line: 6, seed: 280, shade: [{ pts: L.rect(60, -80, 160, 170), color: C.skyL }] }); L.shape(ctx, L.rrect(-60, -56, 46, 112, 14), { fill: C.teal, line: 6, seed: 281 }); L.shape(ctx, L.spline([[-62, -34], [-112, -18], [-120, 0], [-112, 18], [-62, 34]], true, 6), { fill: C.salmonL, line: 6, seed: 282 }); ctx.restore(); hand(ctx, bx + 330, by + 190, 1.25, Math.PI + 0.55, { sleeve: C.salmon, grip: 0.8, flip: true }); ctx.restore(); };
  S.puddle = (ctx, t) => { ground(ctx, C.butter, C.butterD, 1180); ctx.save(); cam(ctx, t, { a: CUT.puddle, b: CUT.end, z0: 1, z1: 1.08, cy: 1000 }); puppy(ctx, 540, 1160, 1.3, t, { look: 0, lookY: 1, rot: 0.14 + Math.sin(S2(t) * 5) * 0.06 });
    const tt = S2(t), g = EO(t, CUT.puddle - 0.2, w(11, 'puddle') + 0.15), y = 1330, pts = []; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, r = 1 + 0.13 * Math.sin(i * 2.6 + tt * 3); pts.push([540 + Math.cos(a) * 500 * r * (0.75 + 0.25 * g), y + Math.sin(a) * 180 * r]); } L.shape(ctx, L.spline(pts, true, 6), { fill: C.skin, line: 7, seed: 290, shade: [{ pts: L.ellipse(250, y + 80, 260, 130, 24), color: C.teal }, { pts: L.ellipse(850, y - 40, 200, 110, 24), color: C.hair }] });
    [-1, 1].forEach((m) => { L.shape(ctx, L.ellipse(560 + m * 84, y - 40 + Math.sin(tt * 4 + m) * 8, 50, 46, 24), { fill: C.cream, line: 6, seed: 291 + m, grain: 0 }); heart(ctx, 560 + m * 84, y - 38 + Math.sin(tt * 4 + m) * 8, 32, 0, C.salmon); }); L.shape(ctx, L.spline([[470, y + 36], [560, y + 56], [650, y + 32], [600, y + 90], [520, y + 92]], true, 6), { fill: C.salmonD, line: 6, seed: 294 }); ctx.restore(); };
  // 13. END: cheeks or paws? back into the squeeze for the loop
  S.end = (ctx, t) => { ground(ctx, C.pist, C.pistD, 1390); ctx.save(); cam(ctx, t, { a: CUT.end, b: DURATION, z0: 1, z1: 1.08, cy: 980, punch: [w(12, 'cheeks'), w(12, 'paws')] }); L.rays(ctx, 540, 900, 26, 1700, H.rgba(C.pistL, 0.7), { rot: t * 0.12 });
    const ck = EO(t, w(12, 'cheeks') - 0.15, w(12, 'cheeks') + 0.05) * (1 - ph(t, w(12, 'or'), w(12, 'the', 1))), pk = EI(t, w(12, 'the', 1) - 0.05, w(12, 'paws') + 0.12), creep = EO(t, CUT.end, w(12, 'first'));
    puppy(ctx, 540, 1540, 1.65, t, { q: ck * 0.6, paw: pk, both: true, look: Math.sin(S2(t) * 3) * (1 - ck) * 0.9, eyes: pk > 0.8 && t > w(12, 'paws') + 0.3 ? 'shut' : null });
    const hx = H.lerp(-210, 30, creep) + ck * 110 - pk * 190, hy = 900 + Math.sin(S2(t) * 12) * 14; hand(ctx, hx, hy, 1.5, -0.15, { sleeve: C.plum, grip: 0.3 + ck * 0.5 + 0.2 * Math.sin(S2(t) * 12) }); hand(ctx, W - hx, hy, 1.5, Math.PI + 0.15, { sleeve: C.plum, grip: 0.3 + ck * 0.5 + 0.2 * Math.sin(S2(t) * 12 + 1), flip: true });
    card(ctx, 'CHEEKS', 300, 330, { px: 72, k: 0.8 + 0.2 * pop(t, w(12, 'cheeks') - 0.1), bg: t > w(12, 'cheeks') - 0.1 ? C.salmon : C.cream, col: t > w(12, 'cheeks') - 0.1 ? C.cream : C.ink, rot: -0.05 }); card(ctx, 'PAWS', 800, 330, { px: 72, k: 0.8 + 0.2 * pop(t, w(12, 'paws') - 0.1), bg: t > w(12, 'paws') - 0.1 ? C.butter : C.cream, rot: 0.05 }); L.text(ctx, 'or', 575, 330, { font: OS(76), fill: C.ink, plate: C.cream, align: 'center', base: 'middle' }); ctx.restore(); };

  // ---------- captions ----------
  const CAPS = (() => { const out = []; P.forEach((p) => { const ws = p.words, raw = p.text.split(/\s+/).filter(Boolean), tx = raw.map((q) => q.replace(/[^A-Za-z0-9'\-]/g, '')), n = Math.min(tx.length, ws.length); let i = 0; while (i < n) { let lim = i; while (lim < n - 1 && !/[.,?:]$/.test(raw[lim])) lim++; const left = lim - i + 1, len = left === 4 ? 2 : Math.min(3, left), grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); out.push({ s: grp[0][1], e: i + len < n ? ws[i + len][1] : p.e, grp }); i += len; } }); return out; })();
  const CAPY = { ord: 1605, fun: 1605, cute: 1605 };
  function captions(ctx, t, id) { if (t < 1.8) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.08); if (!c) return;
    const cc = CAPS.filter((q) => t >= q.s - 0.05).pop(), q = t < cc.e + 0.08 ? cc : c, size = 92, y = CAPY[id] || 1500; ctx.save(); ctx.font = AS(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = q.grp.map((g) => g[0].toUpperCase()), gap = 26, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 130) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, q.s - 0.05, q.s + 0.1));
    ctx.translate(540, y); ctx.scale(sc * k, sc * k); let x = -total / 2; words.forEach((s, i) => { const on = t >= q.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < q.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.butter : C.cream; ctx.fillText(s, x, 0); x += ws[i] + gap; }); ctx.restore(); }

  const ORDER = [['hook', 0], ['lab', CUT.lab, 'iris', [540, 940]], ['show', CUT.show, 'wipe', C.butter], ['ord', CUT.ord, 'cut'], ['fun', CUT.fun, 'wipe', C.salmon], ['cute', CUT.cute, 'wipe', C.plum], ['name', CUT.name, 'iris', [540, 900]], ['pat', CUT.pat, 'cut'], ['brain', CUT.brain, 'iris', [540, 800]],
    ['mask', CUT.mask, 'wipe', C.salmon], ['teeth', CUT.teeth, 'iris', [440, 900]], ['growl', CUT.growl, 'cut'], ['grip', CUT.grip, 'cut'], ['bowl', CUT.bowl, 'wipe', C.butter], ['sitter', CUT.sitter, 'cut'], ['puddle', CUT.puddle, 'cut'], ['end', CUT.end, 'iris', [540, 900]]], TR = 0.3;
  const half = (o) => (o[2] === 'cut' ? 0 : TR / 2);
  function explainer(ctx, Wd, Hd, t) { L.setClock(t); let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + half(ORDER[i + 1])) i++; const cur = ORDER[i], next = ORDER[i + 1], h = next ? half(next) : 0;
    if (next && h && t >= next[1] - h) { const u = H.ease.inOut(ph(t, next[1] - h, next[1] + h)); ctx.save(); S[cur[0]](ctx, t); ctx.restore();
      if (next[2] === 'wipe') { const xe = (1 - u) * (W + 160) - 80; ctx.save(); ctx.beginPath(); ctx.rect(xe, 0, W + 400, HH); ctx.clip(); S[next[0]](ctx, t); ctx.restore(); L.plane(ctx, L.rect(xe - 80, -20, 80, HH + 40), next[3]); L.ink(ctx, [[xe, -20], [xe, HH + 20]], 6, { seed: 600, taper: false }); }
      else { const [ix, iy] = next[3], r = u * 1500 + 1; ctx.save(); ctx.beginPath(); ctx.arc(ix, iy, r, 0, TAU); ctx.clip(); S[next[0]](ctx, t); ctx.restore(); if (u < 1) L.ink(ctx, L.ellipse(ix, iy, r, r, 64), 12, { closed: true, seed: 601 }); } }
    else { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
    captions(ctx, t, cur[0]); L.paperFinish(ctx, Wd, Hd, 0.8); }

  function scoreSound(k) {
    const pp = (t, f = 620, g = 0.5, minor = true) => k.play('pop', t, { f, gain: g, minor }); const wipe = (t) => k.play('paper', t - 0.12, { gain: 0.45 }), iris = (t) => k.play('whoosh', t - 0.15, { dur: 0.3, gain: 0.35, top: 1600 });
    const squeak = (t, g = 0.09, d = 0.28) => k.tone(t, { f: [[0, 620], [d * 0.5, 1250], [d, 800]], type: 'triangle', dur: d, gain: g });
    const pops = (a, b, n, g = 0.4) => { const r = H.rng(Math.round(a * 100)); for (let i = 0; i < n; i++) pp(a + (b - a) * (i + r() * 0.6) / n, r.range(480, 900), g * r.range(0.6, 1), i % 3 > 0); };
    squeak(0.05); squeak(w(0, 'squish'), 0.12, 0.35); squeak(w(0, 'why'), 0.14, 0.4); k.play('thud', w(0, 'why'), { f: 100, gain: 0.35 });
    iris(CUT.lab); pops(CUT.lab + 0.3, w(1, 'bubble'), 6, 0.25); pp(w(1, 'bubble'), 760, 0.7, false); pops(w(1, 'bubble') + 0.1, w(1, 'wrap'), 4); pp(w(1, 'wrap'), 640, 0.7, false);
    wipe(CUT.show); ['people', 'photos'].forEach((x) => k.play('shutter', w(2, x), { gain: 0.35 })); pops(w(2, 'pop'), CUT.ord - 0.05, 9, 0.45);
    pops(CUT.ord + 0.1, w(3, 'hundred') + 0.3, 16, 0.32); k.play('stamp', w(3, 'hundred'), { gain: 0.5 }); wipe(CUT.fun); k.tone(CUT.fun + 0.15, { f: [[0, 300], [0.15, 520], [0.35, 260]], type: 'sawtooth', dur: 0.36, gain: 0.04 }); pops(CUT.fun + 0.1, w(4, 'eighty') + 0.3, 10, 0.32); k.play('stamp', w(4, 'eighty'), { gain: 0.5 });
    wipe(CUT.cute); pops(CUT.cute + 0.1, w(5, 'hundred') + 0.4, 26, 0.42); k.play('impact', w(5, 'hundred'), { gain: 0.45 }); k.play('success', w(5, 'twenty'), { gain: 0.22 });
    iris(CUT.name); pp(w(6, 'cute') - 0.1, 700, 0.5, false); k.play('stamp', w(6, 'aggression') - 0.05, { gain: 0.75 }); k.play('buzz', w(6, 'aggression'), { f: 70, dur: 0.6, gain: 0.14, minor: true });
    k.play('error', w(7, 'no') - 0.05, { f: 'C4', gain: 0.14 }); [0, 0.57, 1.14].forEach((d) => k.play('slap', w(7, 'actually') + 0.7 + d, { gain: 0.16, minor: true })); k.play('sparkle', w(7, 'puppy'), { n: 3, gain: 0.16 });
    iris(CUT.brain); k.play('powerup', w(8, 'fire'), { gain: 0.16 }); k.play('ding', w(8, 'reward'), { f: 'E6', gain: 0.2 }); k.play('riser', w(8, 'until'), { dur: 1, gain: 0.2 }); k.play('impact', w(8, 'too'), { gain: 0.4 }); pops(w(8, 'too'), P[8].e + 0.4, 8, 0.3);
    wipe(CUT.mask); k.play('swish', w(9, 'brain'), { dur: 0.3, gain: 0.35 }); k.play('stamp', w(9, 'fakes'), { gain: 0.65 }); k.play('buzz', w(9, 'little'), { f: 65, dur: 0.5, gain: 0.12, minor: true }); k.tone(w(9, 'cool'), { f: [[0, 900], [0.7, 240]], type: 'sine', dur: 0.75, gain: 0.07 }); k.play('ding', w(9, 'down') + 0.15, { f: 'G5', gain: 0.18 });
    iris(CUT.teeth); k.play('press', w(10, 'clench'), { gain: 0.35 }); k.play('tock', w(10, 'teeth'), { gain: 0.45 }); k.play('buzz', w(10, 'growl') - 0.1, { f: 82, dur: 0.42, gain: 0.26 }); k.play('ding', w(10, 'get') + 0.1, { f: 'C6', gain: 0.22 });
    wipe(CUT.bowl); k.tone(w(11, 'helpless'), { f: [[0, 900], [0.25, 1100], [0.5, 620]], type: 'sine', dur: 0.5, gain: 0.05 }); pp(w(11, 'babysitter'), 560, 0.5, false); k.tone(CUT.puddle + 0.05, { f: [[0, 420], [0.4, 120]], type: 'sine', dur: 0.45, gain: 0.1 }); k.play('slap', w(11, 'puddle'), { gain: 0.35 });
    iris(CUT.end); pp(w(12, 'cheeks') - 0.08, 680, 0.55, false); squeak(w(12, 'cheeks'), 0.11); pp(w(12, 'paws') - 0.08, 780, 0.55, false); squeak(w(12, 'paws') + 0.1, 0.08);
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.__CUT = CUT;
})();
