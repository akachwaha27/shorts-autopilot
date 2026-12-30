// ===== Flat-Vector Science (morning-kitchen palette: sage wall, cream, terracotta pots, fresh grass greens, a ginger tabby with cream
// muzzle and green eyes; jungle greens for the chimp scenes; flat shapes with one hard shade crescent; no neon, no glow), 1080x1920:
// "Why does your cat eat grass?" Hart, Hart & Thigpen (UC Davis, Applied Animal Behaviour Science 2019): 1,021 owners who watched their
// cats 3+ h a day; 71% saw plant eating 6+ times; cats acted normal before ~91% of the time; ~27% frequently vomited after; cats under 3:
// 39% ate plants daily vs 27% of cats 4+. Proposed: an inherited parasite purge (non-digestible plant material raises gut muscle activity
// and pushes worms out), as in wild carnivores and primates. Chimps swallow rough, bristly leaves whole, unchewed; leaves and nodule worms
// / tapeworms come out together (Huffman & Caton, Int J Primatol 2001).
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%:-=×,–°')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":3.04,"text":"Your cat's a meat-eater. So why does it eat your grass?","words":[["your",0.25],["cats",0.52],["a",0.79],["meateater",0.86],["so",1.47],["why",1.61],["does",1.81],["it",2.08],["eat",2.22],["your",2.42],["grass",2.7]]},{"s":3.55,"e":6.01,"text":"Most people think it's sick and wants to throw up.","words":[["most",3.55],["people",3.81],["think",4.19],["its",4.5],["sick",4.69],["and",4.94],["wants",5.13],["to",5.45],["throw",5.57],["up",5.89]]},{"s":6.88,"e":9.43,"text":"But a survey of a thousand cat owners says no.","words":[["but",6.88],["a",7.1],["survey",7.17],["of",7.59],["a",7.73],["thousand",7.8],["cat",8.37],["owners",8.58],["says",9.0],["no",9.29]]},{"s":9.85,"e":13.53,"text":"Ninety-one percent of the time, the cat looked totally fine first.","words":[["ninetyone",9.85],["percent",10.48],["of",10.96],["the",11.1],["time",11.31],["the",11.59],["cat",11.79],["looked",12.0],["totally",12.42],["fine",12.9],["first",13.18]]},{"s":13.7,"e":16.9,"text":"And only about one in four regularly throws up after.","words":[["and",13.7],["only",13.93],["about",14.22],["one",14.6],["in",14.82],["four",14.97],["regularly",15.26],["throws",15.93],["up",16.38],["after",16.52]]},{"s":17.45,"e":18.94,"text":"So what's the grass for?","words":[["so",17.45],["whats",17.62],["the",18.03],["grass",18.28],["for",18.69]]},{"s":19.53,"e":21.83,"text":"Scientists think it's an ancient worm flush.","words":[["scientists",19.53],["think",20.17],["its",20.49],["an",20.68],["ancient",20.81],["worm",21.26],["flush",21.51]]},{"s":22.28,"e":25.95,"text":"Cats can't really digest grass. It goes through almost whole.","words":[["cats",22.28],["cant",22.58],["really",22.88],["digest",23.33],["grass",23.78],["it",24.15],["goes",24.3],["through",24.6],["almost",25.12],["whole",25.57]]},{"s":26.27,"e":29.22,"text":"The gut squeezes harder, and that may push worms out with it.","words":[["the",26.27],["gut",26.46],["squeezes",26.64],["harder",27.13],["and",27.5],["that",27.69],["may",27.93],["push",28.12],["worms",28.36],["out",28.67],["with",28.86],["it",29.1]]},{"s":30.2,"e":31.73,"text":"Wild chimps do the same trick!","words":[["wild",30.2],["chimps",30.46],["do",30.84],["the",30.97],["same",31.16],["trick",31.41]]},{"s":32.02,"e":34.59,"text":"They fold rough, hairy leaves and swallow them whole.","words":[["they",32.02],["fold",32.26],["rough",32.5],["hairy",32.8],["leaves",33.1],["and",33.46],["swallow",33.63],["them",34.05],["whole",34.29]]},{"s":35.35,"e":37.57,"text":"Out come the leaves, with the worms stuck to them.","words":[["out",35.35],["come",35.52],["the",35.75],["leaves",35.92],["with",36.26],["the",36.49],["worms",36.66],["stuck",36.94],["to",37.23],["them",37.34]]},{"s":37.81,"e":41.61,"text":"Young cats munch grass the most. Maybe their defenses are weaker.","words":[["young",37.81],["cats",38.17],["munch",38.46],["grass",38.82],["the",39.17],["most",39.39],["maybe",39.67],["their",40.03],["defenses",40.39],["are",40.96],["weaker",41.18]]},{"s":42.05,"e":46.45,"text":"Your indoor cat probably has no worms. It's just a very old habit.","words":[["your",42.05],["indoor",42.39],["cat",42.91],["probably",43.17],["has",43.86],["no",44.12],["worms",44.29],["its",44.72],["just",44.98],["a",45.33],["very",45.41],["old",45.76],["habit",46.02]]},{"s":46.78,"e":50.04,"text":"So be honest. Does your cat eat grass, or your houseplants?","words":[["so",46.78],["be",46.92],["honest",47.06],["does",47.49],["your",47.77],["cat",48.06],["eat",48.27],["grass",48.48],["or",48.83],["your",48.98],["houseplants",49.26]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 0.65).toFixed(2);
  const CUT = {
    sick: P[1].s - 0.15, survey: P[2].s - 0.2, n91: P[3].s - 0.15, four: P[4].s - 0.1, why: P[5].s - 0.2, flush: P[6].s - 0.2, digest: P[7].s - 0.15,
    squeeze: P[8].s - 0.1, chimps: P[9].s - 0.2, fold: P[10].s - 0.12, out: P[11].s - 0.2, young: P[12].s - 0.1, indoor: P[13].s - 0.15, end: P[14].s - 0.15, loop: DURATION - 0.55,
  };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, d = 0.28) => (t <= a ? 0 : H.ease.back(ph(t, a, a + d)));
  const C = {
    ink: '#2a2230', white: '#ffffff', cream: '#f6ecd8', creamD: '#e6d6b8',
    wall: '#b9cba6', wallD: '#a3b98f', wallL: '#cfdcbf', floor: '#d8a774', floorD: '#bf8c5b', sill: '#efe3cb',
    fur: '#e3954a', furD: '#c07434', furL: '#f2b877', stripe: '#b5652a', muzzle: '#fbe8cc', nose: '#e58a8a', eye: '#7fae5a', eyeD: '#5d8a3e', pupil: '#1f1a1c',
    pot: '#c8664a', potD: '#a24e36', potL: '#de8a6a', soil: '#5a4030', grass: '#6aab4a', grassD: '#4e8a38', grassL: '#8cc66a',
    sick: '#9cc27a', straw: '#e8c66f', terra: '#c8664a', teal: '#4f8a8b', tealD: '#3b6c6d', sage: '#7f9e62', brick: '#b24c3a', plum: '#5a4a6a',
    gutIn: '#f6dccf', gut: '#d77f6f', gutD: '#b56254', stom: '#e59a87', worm: '#fff3e2', wormD: '#8a5a48',
    jung1: '#2f5a3a', jung2: '#3f7448', jung3: '#5a9256', jungSky: '#cfe3c0', chimp: '#4a3428', chimpD: '#36251c', chimpFace: '#d9a77c', chimpFaceD: '#bf8b62',
    leaf: '#6f9a4f', leafD: '#4e7438', leafL: '#93bb6e', clip: '#f3efe4', wild: '#8d8170', wildD: '#6c6253', wildS: '#5a5145',
    plant: '#3f7a54', plantD: '#2e5e3f', blue: '#6c93b8', night: '#2f3a52',
  };
  const rr = (ctx, x, y, a, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, a, h, r); };
  const fillRR = (ctx, x, y, a, h, r, col) => { rr(ctx, x, y, a, h, r); ctx.fillStyle = col; ctx.fill(); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const ell = (ctx, x, y, rx, ry, rot, col) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const poly = (ctx, pts, col) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const line = (ctx, pts, lw, col, cap = 'round') => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.stroke(); };
  const curve = (ctx, pts, lw, col) => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my); } const l = pts[pts.length - 1]; ctx.lineTo(l[0], l[1]); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); };
  const at = (ctx, x, y, s, r, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r || 0); if (Array.isArray(s)) ctx.scale(s[0], s[1]); else ctx.scale(s, s); fn(); ctx.restore(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(42,34,48,0.14)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, wt = 700) => `${wt} ${size}px "Fredoka"`;
  const text = (ctx, s, x, y, size, col, align = 'center') => { ctx.save(); ctx.font = font(size); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size) => { ctx.save(); ctx.font = font(size); const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const pill = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; let size = o.size || 64; while (measure(ctx, s, size) + size * 1.2 > W - 80) size -= 2; const wd = measure(ctx, s, size) + size * 1.2, h = size * 1.6;
    x = H.clamp(x, wd / 2 + 40, W - wd / 2 - 40);
    at(ctx, x, y, k, o.rot || 0, () => { longShadow(ctx, (c) => fillRR(ctx, -wd / 2, -h / 2, wd, h, h / 2, c || o.bg || C.cream), 15); text(ctx, s, 0, 4, size, o.col || C.ink); }); };
  const chip = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; const r = o.r || 60; at(ctx, x, y, k, o.rot || 0, () => { circle(ctx, 6, 10, r, 'rgba(42,34,48,0.28)'); circle(ctx, 0, 0, r, o.bg || C.straw); text(ctx, String(s), 0, 4, r * (o.fs || 1.0), o.col || C.ink); }); };
  const cam = (ctx, t, a, b, o = {}) => { const u = EI(t, a, b); let z = H.lerp(o.z0 ?? 1.02, o.z1 ?? 1.1, u); (o.punch || []).forEach((p) => { z *= 1 + (o.pk || 0.05) * EO(t, p - 0.04, p + 0.14) * (1 - 0.7 * ph(t, p + 0.3, p + 1)); });
    const sh = o.shake ? o.shake(t) : 0; const cx = o.cx ?? 540, cy0 = o.cy ?? 900, cy = H.clamp(cy0, 960 / z - 60, HH - 960 / z + 60);
    ctx.translate(cx + H.lerp(0, o.dx || 0, u) + Math.sin(t * 1.3) * 9 + sh * Math.sin(t * 61), cy + H.lerp(0, o.dy || 0, u) + Math.cos(t * 1.1) * 8 + sh * Math.cos(t * 53)); ctx.rotate(Math.sin(t * 0.8) * 0.007 + (o.tilt || 0)); ctx.scale(z, z); ctx.translate(-cx, -cy); };
  const grad = (ctx, c0, c1, y0 = 0, y1 = HH) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, HH + 1400); };
  const gfill = (ctx, c0, c1, y0, y1 = HH + 700) => { const g = ctx.createLinearGradient(0, y0, 0, Math.min(y1, HH)); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-700, y0, W + 1400, y1 - y0); };
  let BASE = null; const scr = (ctx, fn) => { ctx.save(); ctx.setTransform(BASE); fn(); ctx.restore(); };
  function shade(ctx, pathFn, col, dark, dx = -14, dy = -14) { ctx.save(); pathFn(); ctx.fillStyle = dark; ctx.fill(); ctx.clip(); ctx.translate(-dx, -dy); pathFn(true); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
  const along = (pts, u) => { const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
    let d = H.clamp(u) * tot; for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) { const k = L[i] ? d / L[i] : 0; return [H.lerp(pts[i][0], pts[i + 1][0], k), H.lerp(pts[i][1], pts[i + 1][1], k)]; } d -= L[i]; } return pts[pts.length - 1]; };
  const mixC = (a, b, u) => { const m = H.mix(a, b, u); return `rgb(${m.map(Math.round).join(',')})`; };
  // tapered ribbon along a polyline (grass blades, tails, worms)
  function ribbon(ctx, pts, w0, w1, col) { const L = [], R = []; for (let i = 0; i < pts.length; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const d = Math.hypot(nx, ny) || 1; nx /= d; ny /= d; const ww = H.lerp(w0, w1, i / (pts.length - 1)) / 2; L.push([pts[i][0] + nx * ww, pts[i][1] + ny * ww]); R.push([pts[i][0] - nx * ww, pts[i][1] - ny * ww]); }
    poly(ctx, L.concat(R.reverse()), col); }
  function blade(ctx, x, y, len, ang, bend, wd, col, t, ph0 = 0) { const pts = []; for (let i = 0; i <= 8; i++) { const u = i / 8, a = ang + bend * u * u + Math.sin(t * 1.8 + ph0) * 0.06 * u; pts.push([x + Math.sin(a) * len * u, y - Math.cos(a) * len * u]); } ribbon(ctx, pts, wd, 1, col); }

  // ---------- props ----------
  const POTG = (() => { const r = H.rng('potgrass'), o = []; for (let i = 0; i < 34; i++) o.push([r.range(-0.9, 0.9), r.range(0.75, 1.15), r.range(-0.25, 0.25), r.range(-0.5, 0.5), r.range(0, 6), Math.floor(r.range(0, 3))]); return o; })();
  function grassPot(ctx, x, y, s, t, o = {}) { at(ctx, x, y, s, 0, () => { // y = pot bottom; pot 300 wide at the rim
    const gh = o.h || 330, bite = o.bite || 0;
    POTG.forEach(([u, l, a, b, p, c], i) => { if (bite && Math.abs(u - (o.biteU ?? 0.6)) < 0.25) l *= 1 - bite * 0.4; blade(ctx, u * 120, -235, gh * l, a + u * 0.25, b, 18, [C.grass, C.grassD, C.grassL][c], t, p); });
    ell(ctx, 0, -240, 150, 26, 0, C.soil);
    shade(ctx, () => { ctx.beginPath(); ctx.moveTo(-150, -240); ctx.lineTo(150, -240); ctx.lineTo(112, 0); ctx.lineTo(-112, 0); ctx.closePath(); }, C.pot, C.potD, 16, 0);
    fillRR(ctx, -168, -262, 336, 56, 18, C.potL); fillRR(ctx, -168, -222, 336, 16, 8, C.potD); }); }
  function housePlant(ctx, x, y, s, t) { at(ctx, x, y, s, 0, () => { // big-leafed houseplant in a teal pot
    for (let i = 0; i < 7; i++) { const a = -1.2 + i * 0.4 + Math.sin(t * 1.3 + i) * 0.04, L = 260 + (i % 3) * 60; line(ctx, [[0, -200], [Math.sin(a) * L * 0.6, -200 - Math.cos(a) * L * 0.6]], 8, C.plantD);
      at(ctx, Math.sin(a) * L * 0.7, -200 - Math.cos(a) * L * 0.7, 1, a, () => { shade(ctx, () => { ctx.beginPath(); ctx.ellipse(0, -60, 62, 105, 0, 0, TAU); }, C.plant, C.plantD, 10, 0); line(ctx, [[0, 30], [0, -150]], 5, C.plantD); }); }
    shade(ctx, () => { ctx.beginPath(); ctx.roundRect(-140, -220, 280, 220, 30); }, C.teal, C.tealD, 14, 0); fillRR(ctx, -155, -240, 310, 50, 20, '#68a3a4'); }); }
  function worm(ctx, x, y, s, t, rot = 0, sd = 0) { at(ctx, x, y, s, rot, () => { const pts = []; for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push([-60 + u * 120, Math.sin(u * 7 + t * 6 + sd) * 12]); } ribbon(ctx, pts, 16, 9, C.wormD); ctx.save(); ctx.translate(-1, -2); ribbon(ctx, pts, 11, 6, C.worm); ctx.restore(); }); }
  function stamp(ctx, s, x, y, k, col = C.brick, rot = -0.12, sz = 120) { if (k <= 0.01) return; at(ctx, x, y, H.lerp(1.6, 1, k), rot, () => { ctx.globalAlpha = Math.min(1, k * 1.5); const wd = measure(ctx, s, sz) + 80; rr(ctx, -wd / 2, -sz * 0.8, wd, sz * 1.6, 26); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fill(); ctx.lineWidth = 16; ctx.strokeStyle = col; ctx.stroke(); text(ctx, s, 0, 6, sz, col); ctx.globalAlpha = 1; }); }
  function puffWipe(ctx, x, y, r, cols) { for (let j = 0; j < 16; j++) { const a = (j / 16) * TAU; circle(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, 70 + (j % 3) * 30, cols[j % 2]); } }
  function hairyLeaf(ctx, x, y, s, rot, fold = 0, t = 0) { at(ctx, x, y, [s * (1 - 0.72 * fold), s], rot, () => { // points up, origin = stalk base
    const path = () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-120, -60, -110, -260, 0, -360); ctx.bezierCurveTo(110, -260, 120, -60, 0, 0); };
    shade(ctx, path, C.leaf, C.leafD, 14, 0); line(ctx, [[0, 10], [0, -340]], 7, C.leafD);
    for (let i = 1; i < 6; i++) { line(ctx, [[0, -i * 55], [-70 + i * 6, -i * 55 - 50]], 4, C.leafD); line(ctx, [[0, -i * 55], [70 - i * 6, -i * 55 - 50]], 4, C.leafD); }
    ctx.save(); ctx.globalAlpha = 0.9; for (let i = 0; i < 26; i++) { const u = i / 25, sd = i % 2 ? 1 : -1, yy = -20 - u * 320, xx = sd * Math.sin(u * Math.PI) * 108; line(ctx, [[xx, yy], [xx + sd * 22, yy - 8 + Math.sin(t * 3 + i) * 3]], 4, '#f4f1e2'); } ctx.restore(); }); }

  // ---------- the cat, front head (origin = face centre; ~600 px wide at s=1) ----------
  // o: chew, blade (grass in mouth 0..1), mood 'happy'|'sick'|'wide'|'huh'|'proud', look [dx,dy], tilt, seed, tint (fur colours)
  function catHead(ctx, x, y, s, t, o = {}) { const sd = o.seed || 0, F = o.tint || C, br = Math.sin(t * 2.6 + sd) * 0.012;
    at(ctx, x, y, [s * (1 + br), s * (1 - br)], (o.tilt || 0) + Math.sin(t * 1.2 + sd) * 0.025, () => {
      const tw = Math.sin(t * 9 + sd) > 0.95 ? 0.08 : 0;
      [-1, 1].forEach((sx) => at(ctx, 0, 0, [sx, 1], sx * tw, () => { poly(ctx, [[-290, -110], [-250, -420], [-70, -235]], F.fur); poly(ctx, [[-265, -150], [-238, -360], [-110, -235]], C.nose); poly(ctx, [[-250, -420], [-235, -330], [-205, -360]], F.furD); }));
      [-1, 1].forEach((sx) => at(ctx, 0, 0, [sx, 1], 0, () => poly(ctx, [[-250, -40], [-345, 10], [-280, 40], [-360, 90], [-270, 110], [-330, 170], [-200, 150]], F.furL)));
      shade(ctx, () => { ctx.beginPath(); ctx.ellipse(0, 0, 300, 255, 0, 0, TAU); }, F.fur, F.furD, 18, 18);
      ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 300, 255, 0, 0, TAU); ctx.clip();
      [[-70, -255, 0.18], [0, -262, 0], [70, -255, -0.18]].forEach(([sx, sy, a]) => at(ctx, sx, sy, 1, a, () => poly(ctx, [[-26, 0], [26, 0], [0, 120]], F.stripe)));
      [-1, 1].forEach((sx) => { for (let k = 0; k < 3; k++) at(ctx, sx * 300, -10 + k * 55, [sx, 1], 0, () => poly(ctx, [[0, -14], [0, 14], [-90 + k * 10, 0]], F.stripe)); });
      ctx.restore();
      const mood = o.mood || 'happy', L = o.look || [0, 0], blink = ((t + sd * 1.3 + 0.7) % 3.1) < 0.11 && mood !== 'sick';
      [-1, 1].forEach((sx) => { const ex = sx * 118, ey = -45;
        if (mood === 'happy' && o.squint) { ctx.beginPath(); ctx.arc(ex, ey + 20, 50, Math.PI * 1.15, Math.PI * 1.85); ctx.lineWidth = 14; ctx.strokeStyle = C.pupil; ctx.lineCap = 'round'; ctx.stroke(); return; }
        if (blink) { line(ctx, [[ex - 60, ey], [ex + 60, ey]], 14, C.pupil); return; }
        const big = mood === 'wide' || mood === 'huh' ? 1.12 : 1;
        ell(ctx, ex, ey, 74 * big, 66 * big, sx * 0.12, C.pupil); ell(ctx, ex, ey, 64 * big, 56 * big, sx * 0.12, mood === 'sick' ? '#b8c98a' : C.eye);
        ell(ctx, ex, ey + 14, 60 * big, 34 * big, 0, 'rgba(0,0,0,0.0)');
        if (mood === 'sick') { ctx.beginPath(); for (let a = 0; a < 12; a += 0.3) { const r = a * 4; ctx.lineTo(ex + Math.cos(a + t * 4) * r, ey + Math.sin(a + t * 4) * r); } ctx.lineWidth = 7; ctx.strokeStyle = C.pupil; ctx.stroke(); }
        else { const pw = mood === 'wide' ? 40 : mood === 'huh' ? 30 : 15; ell(ctx, ex + L[0] * 20, ey + L[1] * 14, pw, 52, 0, C.pupil); circle(ctx, ex + L[0] * 20 + 18, ey - 22, 13, 'rgba(255,255,255,0.95)'); circle(ctx, ex - 22, ey + 22, 6, 'rgba(255,255,255,0.6)'); }
        if (mood === 'sick' || mood === 'proud') line(ctx, [[ex - 60, ey - 86 + (mood === 'sick' ? -10 : 0) * sx], [ex + 50, ey - 96 + (mood === 'sick' ? 14 : 0) * sx]], 12, F.furD);
      });
      const chew = o.chew ? Math.max(0, Math.sin(t * 13)) * 16 : 0;
      ell(ctx, 0, 150 + chew * 0.7, 80, 46 + chew * 0.4, 0, C.muzzle);
      ell(ctx, -62, 92, 82, 62, 0, C.muzzle); ell(ctx, 62, 92, 82, 62, 0, C.muzzle);
      poly(ctx, [[-34, 42], [34, 42], [0, 78]], C.nose);
      line(ctx, [[0, 78], [0, 102]], 7, C.furD); ctx.beginPath(); ctx.arc(-28, 102 + chew * 0.3, 28, 0, Math.PI); ctx.arc(28, 102 + chew * 0.3, 28, 0, Math.PI); ctx.lineWidth = 7; ctx.strokeStyle = C.furD; ctx.lineCap = 'round'; ctx.stroke();
      if (o.mouthO) ell(ctx, 0, 150, 34, 30 * o.mouthO, 0, '#7a3b3b');
      ctx.save(); ctx.globalAlpha = 0.75; [-1, 1].forEach((sx) => { for (let k = -1; k <= 1; k++) line(ctx, [[sx * 110, 105 + k * 22], [sx * 330, 85 + k * 46 + Math.sin(t * 2 + k) * 5]], 4, '#fff8ec'); }); ctx.restore();
      if (mood === 'sick') { ctx.save(); ctx.globalAlpha = 0.28; ell(ctx, 0, 60, 290, 200, 0, C.sick); ctx.restore(); }
      if (o.blade > 0.01) { const k = o.blade, sw = Math.sin(t * 5) * 0.08 + chew * 0.004; blade(ctx, 30, 145 + chew * 0.6, 300 * k, 2.55 + sw, -0.5, 26, C.grass, t, 1); blade(ctx, 10, 150 + chew * 0.6, 220 * k, 2.85 + sw, 0.35, 20, C.grassD, t, 2); }
    }); }

  // ---------- the cat, side view (faces right; origin = ground under the belly; ~560 px long at s=1) ----------
  // o: down 0..1 (head lowered to the grass), chew, mood, hunch 0..1, cut (gut window 0..1) + parts(), tint, kitten, flip, seed, noShadow, thermo
  function cat(ctx, x, y, s, t, o = {}) { const F = o.tint || C, sd = o.seed || 0, dn = H.ease.inOut(H.clamp(o.down || 0)), hu = o.hunch || 0, br = Math.sin(t * 3 + sd) * 0.02, kit = o.kitten ? 1 : 0;
    at(ctx, x, y, [s * (o.flip ? -1 : 1), s], 0, () => {
      if (!o.noShadow) ell(ctx, 0, 6, 290, 22, 0, 'rgba(42,34,48,0.16)');
      const legL = 200 - hu * 50, by = -legL - 30;
      // tail
      const tw = Math.sin(t * 1.9 + sd); const tail = []; for (let i = 0; i <= 10; i++) { const u = i / 10; tail.push([-200 - u * 90 - Math.sin(u * 2.2) * 20, by + 10 - u * (o.tailDown ? -80 : 230) + Math.sin(u * 3 + t * 2.4 + sd) * 18 * u + tw * 30 * u * u]); }
      ribbon(ctx, tail, 40, 26, F.furD); { const tip = tail.slice(7); ribbon(ctx, tip, 30, 24, F.stripe); }
      // far legs
      fillRR(ctx, -120, by + 20, 46, legL + 10, 22, F.furD); fillRR(ctx, 175, by + 20, 46, legL + 10, 22, F.furD);
      // body
      const body = () => { ctx.beginPath(); ctx.ellipse(-10, by, 215, 88 * (1 + br) + hu * 12, -hu * 0.08, 0, TAU); ctx.ellipse(-150, by + 10, 90, 98, 0, 0, TAU); ctx.ellipse(150, by - 8, 92, 98, 0, 0, TAU); };
      shade(ctx, body, F.fur, F.furD, 14, 16);
      ell(ctx, 30, by + 55, 150, 36, 0, F.muzzle || C.muzzle);
      ctx.save(); body(); ctx.clip(); for (let k = 0; k < 4; k++) at(ctx, -150 + k * 85, by - 95, 1, 0.15, () => poly(ctx, [[-22, 0], [22, 0], [0, 85]], F.stripe)); ctx.restore();
      // near legs + paws
      fillRR(ctx, -175, by + 25, 54, legL + 5, 26, F.fur); ell(ctx, -140, -10, 46, 18, 0, F.muzzle || C.muzzle);
      fillRR(ctx, 125, by + 25, 54, legL + 5, 26, F.fur); ell(ctx, 160, -10, 46, 18, 0, F.muzzle || C.muzzle);
      if (o.cut > 0.01) gutWindow(ctx, t, by, o);
      // neck + head
      const hx = H.lerp(255, 345, dn) - hu * 20, hy = H.lerp(by - 120, -105, dn) + hu * 30, hr = (kit ? 1.3 : 1);
      poly(ctx, [[110, by - 70], [190, by - 80], [hx + 10, hy + 30], [hx - 60, hy - 20]], F.fur);
      at(ctx, hx, hy, hr, dn * 0.55 + (o.headRot || 0) + Math.sin(t * 1.5 + sd) * 0.03, () => {
        const ear = (far) => { const ex = far ? -48 : -5; poly(ctx, [[ex - 38, -50], [ex - 10, -138], [ex + 40, -58]], far ? F.furD : F.fur); if (!far) poly(ctx, [[ex - 24, -60], [ex - 8, -115], [ex + 24, -62]], C.nose); };
        ear(true);
        shade(ctx, () => { ctx.beginPath(); ctx.ellipse(0, 0, 88, 80, 0, 0, TAU); }, F.fur, F.furD, 10, 10);
        ear(false);
        at(ctx, 0, -78, 1, 0, () => { poly(ctx, [[-30, 0], [-14, 0], [-22, 40]], F.stripe); poly(ctx, [[0, -2], [16, -2], [8, 38]], F.stripe); });
        const chew = o.chew ? Math.max(0, Math.sin(t * 13 + sd)) * 6 : 0;
        ell(ctx, 58, 30 + chew * 0.5, 44, 30 + chew * 0.3, 0.1, F.muzzle || C.muzzle); poly(ctx, [[84, 0], [100, 6], [88, 20]], C.nose);
        const mood = o.mood || 'happy', blink = ((t + sd * 1.7 + 0.3) % 3.4) < 0.11;
        if (mood === 'sick') { ctx.beginPath(); for (let a = 0; a < 10; a += 0.3) { const r = a * 2; ctx.lineTo(32 + Math.cos(a + t * 4) * r, -16 + Math.sin(a + t * 4) * r); } ctx.lineWidth = 5; ctx.strokeStyle = C.pupil; ctx.stroke(); }
        else if (blink || o.squint) { ctx.beginPath(); ctx.arc(32, -6, 20, Math.PI * 1.15, Math.PI * 1.85); ctx.lineWidth = 7; ctx.strokeStyle = C.pupil; ctx.lineCap = 'round'; ctx.stroke(); }
        else { const kb = kit ? 1.25 : 1; ell(ctx, 34, -16, 24 * kb, 22 * kb, 0.1, C.pupil); ell(ctx, 34, -16, 19 * kb, 17 * kb, 0.1, C.eye); ell(ctx, 38, -16, mood === 'wide' ? 12 : 6, 16 * kb, 0, C.pupil); circle(ctx, 42, -24, 5, '#fff'); }
        if (mood === 'sick') { ctx.save(); ctx.globalAlpha = 0.32; ell(ctx, 20, 10, 86, 72, 0, C.sick); ctx.restore(); }
        ctx.save(); ctx.globalAlpha = 0.75; for (let k = -1; k <= 1; k++) line(ctx, [[70, 30 + k * 9], [170, 24 + k * 22 + Math.sin(t * 2 + k) * 3]], 3, '#fff8ec'); ctx.restore();
        if (o.thermo) { at(ctx, 92, 46, 1, 0.35, () => { fillRR(ctx, 0, -9, 120, 18, 9, '#f4f4f4'); circle(ctx, 120, 0, 14, C.brick); fillRR(ctx, 40, -4, 80, 8, 4, C.brick); }); }
        if (o.blade) blade(ctx, 90, 40, 120, 2.2 + Math.sin(t * 6) * 0.1, -0.3, 16, C.grass, t, 3);
      });
    }); }
  // gut map in cat-local coords (by = body centre y): stomach front, small intestine loops, colon to the rear
  const GUTP = (by) => ({ eso: [[250, by - 110], [190, by - 60], [130, by - 20]], loops: [[90, by + 5], [40, by + 40], [-10, by + 5], [40, by - 35], [-30, by - 40], [-80, by + 10], [-40, by + 50], [-120, by + 40], [-160, by - 10], [-120, by - 55], [-190, by - 40], [-235, by + 5]] });
  function gutWindow(ctx, t, by, o) { const k = o.cut, G = GUTP(by);
    ctx.save(); ctx.beginPath(); ctx.ellipse(-10, by, 205, 80, 0, 0, TAU); ctx.ellipse(-150, by + 10, 82, 90, 0, 0, TAU); ctx.ellipse(150, by - 8, 84, 90, 0, 0, TAU); ctx.clip();
    ctx.globalAlpha = k; ctx.fillStyle = C.gutIn; ctx.fillRect(-400, by - 200, 800, 400);
    const sq = o.squeeze ? o.squeeze : () => 1;
    curve(ctx, G.loops, 40, C.gutD); for (let i = 0; i < G.loops.length - 1; i++) { const a = G.loops[i], b = G.loops[i + 1]; line(ctx, [a, b], 28 * sq(i / (G.loops.length - 1)), C.gut); }
    shade(ctx, () => { ctx.beginPath(); ctx.ellipse(125, by - 15, 62, 44, 0.3, 0, TAU); }, C.stom, C.gutD, 6, 6);
    if (o.parts) o.parts(G); ctx.restore();
    if (k > 0.5) { ctx.save(); ctx.globalAlpha = k; ctx.beginPath(); ctx.ellipse(-10, by, 205, 80, 0, 0, TAU); ctx.lineWidth = 6; ctx.setLineDash([16, 12]); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.stroke(); ctx.restore(); } }

  // ---------- the chimp (front bust; origin = chest bottom) ----------
  function chimp(ctx, x, y, s, t, o = {}) { at(ctx, x, y, s, 0, () => { const br = Math.sin(t * 2.4) * 6;
    shade(ctx, () => { ctx.beginPath(); ctx.roundRect(-260, -300 + br, 520, 340, 150); }, C.chimp, C.chimpD, 16, 16);
    at(ctx, 0, -420 + br * 0.6, 1, Math.sin(t * 1.4) * 0.04 + (o.tilt || 0), () => {
      circle(ctx, -165, 0, 58, C.chimp); circle(ctx, 165, 0, 58, C.chimp); circle(ctx, -165, 0, 34, C.chimpFaceD); circle(ctx, 165, 0, 34, C.chimpFaceD);
      shade(ctx, () => { ctx.beginPath(); ctx.arc(0, -10, 170, 0, TAU); }, C.chimp, C.chimpD, 12, 12);
      ell(ctx, -58, -15, 72, 64, 0, C.chimpFace); ell(ctx, 58, -15, 72, 64, 0, C.chimpFace); ell(ctx, 0, 75, 112, 82, 0, C.chimpFace);
      fillRR(ctx, -125, -78, 250, 34, 17, C.chimpFaceD);
      const bl = ((t + 0.5) % 3.6) < 0.12; [-55, 55].forEach((ex) => { if (bl) line(ctx, [[ex - 18, -20], [ex + 18, -20]], 8, C.ink); else { circle(ctx, ex, -20, 17, '#3a2418'); circle(ctx, ex + 5, -26, 6, '#fff'); } });
      ell(ctx, -16, 40, 9, 6, 0, C.chimpFaceD); ell(ctx, 16, 40, 9, 6, 0, C.chimpFaceD);
      const g = o.grin ? 1 : 0; if (o.mouthO) ell(ctx, 0, 100, 42, 34 * o.mouthO, 0, '#6a3528'); else if (g) { ctx.beginPath(); ctx.moveTo(-70, 88); ctx.quadraticCurveTo(0, 150, 70, 88); ctx.closePath(); ctx.fillStyle = '#fbf3e4'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.chimpFaceD; ctx.stroke(); } else line(ctx, [[-60, 100], [60, 100]], 7, C.chimpFaceD);
      if (o.cheek) { ell(ctx, 80, 80, 46 * o.cheek, 40 * o.cheek, 0, C.chimpFace); }
    });
    if (o.hand) { const [hx, hy] = o.hand; line(ctx, [[200, -200 + br], [hx, hy]], 80, C.chimp); circle(ctx, hx, hy, 52, C.chimpFaceD); }
  }); }

  // ---------- backgrounds ----------
  function kitchen(ctx, t, o = {}) { const fy = o.fy ?? 1330; grad(ctx, o.wall || C.wall, o.wallD || C.wallD, 0, fy);
    ctx.save(); ctx.globalAlpha = 0.35; for (let x = -100; x < 1300; x += 140) fillRR(ctx, x, -300, 60, fy + 300, 0, C.wallL); ctx.restore();
    if (o.window !== false) { const wx = o.wx ?? 760, wy = o.wy ?? 520; fillRR(ctx, wx - 220, wy - 260, 440, 480, 30, C.sill); fillRR(ctx, wx - 190, wy - 230, 380, 420, 16, o.sky || '#cfe6ee'); circle(ctx, wx + 80, wy - 110, 60, '#fff4d6');
      ctx.save(); ctx.globalAlpha = 0.8; for (let k = 0; k < 2; k++) ell(ctx, wx - 60 + k * 120 + Math.sin(t * 0.3 + k) * 20, wy - 40 + k * 60, 90, 30, 0, '#ffffff'); ctx.restore(); fillRR(ctx, wx - 8, wy - 230, 16, 420, 0, C.sill); fillRR(ctx, wx - 190, wy - 30, 380, 16, 0, C.sill); }
    gfill(ctx, C.floor, C.floorD, fy); ctx.save(); ctx.globalAlpha = 0.3; for (let y = fy + 70; y < 2400; y += 110) line(ctx, [[-300, y], [1400, y]], 5, C.floorD); ctx.restore(); }
  function jungle(ctx, t, o = {}) { grad(ctx, C.jungSky, '#a9c99a', -200, 1300);
    for (let k = 0; k < 3; k++) { const c = [C.jung3, C.jung2, C.jung1][k]; const r = H.rng('jg' + k); for (let i = 0; i < 9; i++) { const x = r.range(-200, 1280), y = 300 + k * 260 + r.range(-80, 80); ell(ctx, x + Math.sin(t * 0.8 + i + k) * 8, y, r.range(140, 260), r.range(120, 220), 0, c); } }
    for (let i = 0; i < 5; i++) { const x0 = 60 + i * 240; curve(ctx, [[x0, -100], [x0 + 60, 250 + (i % 2) * 80], [x0 - 30 + Math.sin(t * 0.9 + i) * 15, 520 + (i % 3) * 90]], 12, '#3a5a2e'); }
    gfill(ctx, '#4e6a36', '#3b5228', o.gy ?? 1350);
    const r = H.rng('fern'); for (let i = 0; i < 16; i++) { const x = r.range(-100, 1180), y = (o.gy ?? 1350) + r.range(-20, 500); blade(ctx, x, y, 160, -0.5, 0.4, 40, C.jung3, t, i); blade(ctx, x, y, 170, 0.5, -0.4, 40, C.jung2, t, i + 1); } }
  function plain(ctx, c0, c1) { grad(ctx, c0, c1); }

  // ---------- scenes ----------
  const S = {};
  S.hook = (ctx, t, txt = true, lt = t) => { // frame 0: a huge ginger cat face chewing a grass blade, pot of cat grass in front
    kitchen(ctx, t, { fy: 1500, wx: 820, wy: 420 }); cam(ctx, lt, 0, CUT.sick, { z0: 1.04, z1: 1.14, cy: 980, punch: txt ? [w(0, 'meateater'), w(0, 'grass')] : [] });
    const look = txt && lt > w(0, 'why') - 0.1 && lt < CUT.sick ? [0.6, 0.4] : [0, 0];
    catHead(ctx, 540, 860, 1.25, t, { chew: true, blade: 1, mood: txt && lt > w(0, 'why') - 0.05 ? 'huh' : 'happy', look, seed: 1 });
    grassPot(ctx, 300, 1640, 1.15, t, { bite: 0.6 }); grassPot(ctx, 840, 1700, 0.9, t, { h: 260 });
    scr(ctx, () => { if (txt) { const ko = 1 - ph(lt, 1.45, 1.7); if (ko > 0) { ctx.globalAlpha = ko; pill(ctx, '100% CARNIVORE?', 540, 320, 1, { size: 96, bg: C.straw }); ctx.globalAlpha = 1; }
      pill(ctx, 'EATS GRASS?!', 540, 320, pop(lt, w(0, 'eat') - 0.1), { size: 96, bg: C.grassL }); } });
  };
  S.sick = (ctx, t) => { // the myth: a queasy cat with a thermometer
    kitchen(ctx, t, { wall: '#c9d3b2', fy: 1330, wx: 300, wy: 560 }); const cl = t > w(1, 'throw') - 0.1;
    cam(ctx, t, CUT.sick, CUT.survey, cl ? { z0: 1.35, z1: 1.45, cx: 1150, cy: 980 } : { z0: 1.0, z1: 1.12, cy: 1050, punch: [w(1, 'sick')] });
    const hu = EO(t, w(1, 'think') - 0.1, w(1, 'sick')); cat(ctx, 430, 1400, 1.3, t, { hunch: hu, mood: hu > 0.4 ? 'sick' : 'happy', thermo: hu > 0.5, seed: 2, tailDown: hu > 0.5 });
    if (hu > 0.5) { ctx.save(); ctx.globalAlpha = Math.min(1, (hu - 0.5) * 3); for (let k = 0; k < 3; k++) { const a = t * 2 + k * 2.1; ell(ctx, 830 + Math.cos(a) * 90, 700 + Math.sin(a) * 22, 14, 14, 0, C.sick); } ctx.restore(); }
    scr(ctx, () => { pill(ctx, 'SICK?', 540, 320, pop(t, w(1, 'sick') - 0.12), { size: 110, bg: C.sick }); pill(ctx, 'THROW UP?', 540, 500, pop(t, w(1, 'throw') - 0.1), { size: 80, bg: C.cream }); });
  };
  S.survey = (ctx, t) => { // a survey clipboard filling with owner ticks, a big NO
    plain(ctx, '#e9dcc0', '#d6c39f'); cam(ctx, t, CUT.survey, CUT.n91, { z0: 1.0, z1: 1.1, cy: 980, punch: [w(2, 'thousand'), w(2, 'no')] });
    at(ctx, 540, 1000, 1, -0.04, () => { longShadow(ctx, (c) => fillRR(ctx, -380, -520, 760, 1040, 40, c || '#b9875a'), 20); fillRR(ctx, -340, -470, 680, 960, 20, C.clip); fillRR(ctx, -120, -560, 240, 100, 30, '#8e8e96');
      text(ctx, 'CAT OWNER SURVEY', 0, -395, 52, C.ink); line(ctx, [[-290, -350], [290, -350]], 5, C.creamD);
      const n = Math.floor(H.lerp(6, 48, EO(t, CUT.survey + 0.1, w(2, 'owners')))); for (let i = 0; i < 48; i++) { const cx = -255 + (i % 6) * 102, cy = -290 + Math.floor(i / 6) * 92; if (i < n) at(ctx, cx, cy, 0.17, 0, () => catHead(ctx, 0, 0, 1, t, { seed: i, tint: i % 3 === 0 ? GREY : i % 3 === 1 ? C : BLACK })); else circle(ctx, cx, cy, 8, 'rgba(42,34,48,0.18)'); } });
    const pk = pop(t, w(2, 'owners') - 0.1); scr(ctx, () => { pill(ctx, '1,021 OWNERS', 540, 320, pop(t, w(2, 'thousand') - 0.12), { size: 100, bg: C.straw }); chip(ctx, 'UC DAVIS', 870, 1580 - 120, pk * 0.9, { r: 115, fs: 0.3, bg: C.teal, col: C.white }); stamp(ctx, 'USUALLY FINE', 540, 1100, pop(t, w(2, 'no') - 0.08), C.brick, -0.14, 120); });
  };
  const GREY = Object.assign({}, C, { fur: '#9aa1ad', furD: '#7a818d', furL: '#b8bec8', stripe: '#6c727e' });
  const BLACK = Object.assign({}, C, { fur: '#3d3a40', furD: '#2a282d', furL: '#58545c', stripe: '#2a282d' });
  S.n91 = (ctx, t) => { // 10x10 grid of cat faces: 91 looked fine first
    plain(ctx, '#dfe9d2', '#c3d4b0'); cam(ctx, t, CUT.n91, CUT.four, { z0: 1.0, z1: 1.08, cy: 1000, punch: [w(3, 'percent'), w(3, 'fine')] });
    const n = Math.floor(H.lerp(0, 91, EO(t, w(3, 'ninetyone') - 0.05, w(3, 'percent') - 0.05)));
    for (let i = 0; i < 100; i++) { const x = 135 + (i % 10) * 90, y = 600 + Math.floor(i / 10) * 92; const ok = i < n; at(ctx, x, y + (ok ? Math.sin(t * 3 + i) * 3 : 0), 0.13, 0, () => catHead(ctx, 0, 0, 1, t, { seed: i, tint: ok ? C : GREY, mood: ok ? 'happy' : 'huh', squint: ok && t > w(3, 'fine') - 0.1 })); }
    scr(ctx, () => { chip(ctx, n + '%', 540, 380, 0.9 + 0.1 * pop(t, w(3, 'percent') - 0.1), { r: 150, fs: 0.6, bg: C.straw }); pill(ctx, 'LOOKED FINE FIRST', 540, 1560 - 140, pop(t, w(3, 'fine') - 0.15), { size: 76, bg: C.cream }); });
  };
  S.four = (ctx, t) => { // four cats on a rug, only one throws up (regularly)
    kitchen(ctx, t, { wall: '#d3dcc0', fy: 1250, window: false }); const cl = t > w(4, 'regularly') - 0.1;
    cam(ctx, t, CUT.four, CUT.why, cl ? { z0: 1.25, z1: 1.32, cx: 860, cy: 1150 } : { z0: 1.0, z1: 1.08, cy: 1050, punch: [w(4, 'four')] });
    for (let i = 0; i < 4; i++) { const k = pop(t, CUT.four + 0.05 + i * 0.12); if (k <= 0) continue; const bad = i === 3 && t > w(4, 'throws') - 0.15;
      at(ctx, i % 2 ? 770 : 310, i < 2 ? 780 : 1220, k, 0, () => catHead(ctx, 0, -40, 0.5, t, { seed: i + 5, tint: [C, GREY, BLACK, C][i], mood: bad ? 'sick' : 'happy', squint: !bad && i !== 3 })); }
    scr(ctx, () => { pill(ctx, '~1 IN 4', 540, 320, pop(t, w(4, 'one') - 0.1), { size: 110, bg: C.straw }); pill(ctx, 'REGULARLY', 860, 760, pop(t, w(4, 'regularly') - 0.1), { size: 70, bg: C.sick }); });
  };
  S.why = (ctx, t) => { // suspense: slow push on the cat's face, a big question mark
    plain(ctx, '#3f4f58', '#26313a'); cam(ctx, t, CUT.why, CUT.flush, { z0: 1.0, z1: 1.18, cy: 980 });
    ctx.save(); ctx.globalAlpha = 0.22; circle(ctx, 540, 930, 520, '#f6ecd8'); ctx.restore();
    catHead(ctx, 540, 1000, 1.05, t, { mood: 'huh', look: [Math.sin(t * 1.5) * 0.8, -0.3], seed: 3 });
    scr(ctx, () => { const q = pop(t, w(5, 'grass') - 0.12); if (q > 0) at(ctx, 860, 520, q, 0.15 + Math.sin(t * 3) * 0.05, () => text(ctx, '?', 0, 0, 300, C.straw)); pill(ctx, 'THEN WHY?', 540, 320, pop(t, CUT.why + 0.1), { size: 100, bg: C.cream }); });
  };
  const CX = 390, CY = 1360, CS = 1.55; // cutaway cat placement
  S.flush = (ctx, t) => { // ancient worm flush: cartoon worms in the gut, a swirl
    plain(ctx, '#e7dcc6', '#cbbd9f'); cam(ctx, t, CUT.flush, CUT.digest, { z0: 1.0, z1: 1.08, cy: 1080, punch: [w(6, 'worm'), w(6, 'flush')] });
    const k = EO(t, CUT.flush, CUT.flush + 0.35), fl = EI(t, w(6, 'flush') - 0.05, w(6, 'flush') + 0.4);
    cat(ctx, CX, CY, CS, t, { cut: k, seed: 4, mood: 'wide', parts: (G) => { for (let i = 0; i < 5; i++) { const u = (i / 5 + 0.05 + fl * 0.6) % 1; const [x, y] = along(G.loops, u); worm(ctx, x, y, 0.5, t, i, i); } } });
    if (fl > 0) { ctx.save(); ctx.globalAlpha = 0.85 * (1 - ph(t, w(6, 'flush') + 0.6, w(6, 'flush') + 1.2)); for (let k2 = 0; k2 < 3; k2++) { ctx.beginPath(); for (let a = 0; a < 9; a += 0.2) { const r = 30 + a * 22; ctx.lineTo(260 + Math.cos(-a * 1.2 - t * 5 + k2 * 2) * r, 620 + Math.sin(-a * 1.2 - t * 5 + k2 * 2) * r * 0.6); } ctx.lineWidth = 12; ctx.strokeStyle = C.blue; ctx.stroke(); } ctx.restore(); }
    scr(ctx, () => { pill(ctx, 'SCIENTISTS THINK', 540, 320, pop(t, w(6, 'scientists') - 0.1) * (1 - ph(t, w(6, 'worm') - 0.15, w(6, 'worm') - 0.05)), { size: 80, bg: C.cream }); pill(ctx, 'WORM FLUSH', 540, 320, pop(t, w(6, 'worm') - 0.1), { size: 110, bg: C.blue, col: C.white }); });
  };
  S.digest = (ctx, t) => { // grass goes through almost whole
    plain(ctx, '#e7dcc6', '#cbbd9f'); const cl = t > w(7, 'goes') - 0.1;
    cam(ctx, t, CUT.digest, CUT.squeeze, cl ? { z0: 1.25, z1: 1.32, cx: 420, cy: 1050 } : { z0: 1.0, z1: 1.06, cy: 1080, punch: [w(7, 'digest')] });
    const u = EI(t, w(7, 'goes') - 0.2, w(7, 'whole') + 0.3);
    cat(ctx, CX, CY, CS, t, { cut: 1, seed: 4, chew: !cl, blade: !cl, parts: (G) => { const path = G.eso.concat(G.loops); const [x, y] = along(path, cl ? 0.12 + u * 0.85 : 0.05); at(ctx, x, y, 1.7, t * 0.5, () => blade(ctx, -25, 20, 60, 0.5, 0.3, 14, C.grassD, t)); } });
    scr(ctx, () => { pill(ctx, 'CAN\u2019T DIGEST IT', 540, 320, pop(t, w(7, 'digest') - 0.12), { size: 90, bg: C.cream }); pill(ctx, 'STILL WHOLE', 540, 500, pop(t, w(7, 'whole') - 0.12), { size: 80, bg: C.grassL }); });
  };
  S.squeeze = (ctx, t) => { // the gut squeezes harder; grass + worms pushed out the back
    plain(ctx, '#ead8c8', '#d0b8a2'); const clz = t < w(8, 'may') - 0.05; cam(ctx, t, CUT.squeeze, CUT.chimps, clz ? { z0: 1.7, z1: 1.8, cx: 330, cy: 1010, punch: [w(8, 'squeezes'), w(8, 'harder')], pk: 0.07 } : { z0: 1.02, z1: 1.1, cy: 1080, punch: [w(8, 'out')], pk: 0.07 });
    const go = EI(t, w(8, 'push') - 0.15, w(8, 'it') + 0.4), wave = (x) => 1 - 0.55 * Math.max(0, Math.sin((x * 3 - (t - CUT.squeeze) * 2.2) * Math.PI)) ** 6;
    cat(ctx, CX, CY, CS, t, { cut: 1, seed: 4, mood: t > w(8, 'squeezes') ? 'wide' : 'happy', squeeze: wave, parts: (G) => { const [x, y] = along(G.loops, H.lerp(0.35, 1.05, go)); if (go < 0.98) at(ctx, x, y, 1.7, 1.4, () => blade(ctx, -20, 20, 60, 0.5, 0.3, 14, C.grassD, t));
      for (let i = 0; i < 3; i++) { const [wx, wy] = along(G.loops, H.lerp(0.5 + i * 0.12, 1.1 + i * 0.05, go)); if (go < 0.97) worm(ctx, wx, wy, 0.48, t, i * 2, i); } } });
    { const ex = CX - 240 * CS, ey = CY - 225 * CS, o2 = EO(t, w(8, 'out') - 0.2, w(8, 'out') + 0.4); if (o2 > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, o2 * 2); line(ctx, [[ex + 10, ey], [ex - 150 * o2, ey + 10]], 16, C.terra); poly(ctx, [[ex - 150 * o2 - 40, ey + 10], [ex - 150 * o2 + 4, ey - 26], [ex - 150 * o2 + 4, ey + 46]], C.terra); ctx.restore(); } }
    scr(ctx, () => { pill(ctx, 'SQUEEZE!', 540, 320, pop(t, w(8, 'squeezes') - 0.1), { size: 110, bg: C.straw }); pill(ctx, 'WORMS OUT TOO?', 540, 500, pop(t, w(8, 'worms') - 0.12), { size: 74, bg: C.cream }); });
  };
  S.chimps = (ctx, t) => { // wild chimps do it too
    jungle(ctx, t); cam(ctx, t, CUT.chimps, CUT.fold, { z0: 1.0, z1: 1.1, cy: 1000, punch: [w(9, 'chimps'), w(9, 'trick')], pk: 0.07 });
    chimp(ctx, 540, 1500, 1.5, t, { grin: t > w(9, 'chimps') - 0.1 });
    hairyLeaf(ctx, 900, 1450, 1.0, 0.35, 0, t);
    scr(ctx, () => { pill(ctx, 'WILD CHIMPS TOO', 540, 320, pop(t, w(9, 'chimps') - 0.12), { size: 96, bg: C.straw }); });
  };
  S.fold = (ctx, t) => { // fold a rough, hairy leaf and swallow it whole
    jungle(ctx, t, { gy: 1400 }); const cl = t < w(10, 'and') - 0.05;
    cam(ctx, t, CUT.fold, CUT.out, cl ? { z0: 1.25, z1: 1.35, cx: 740, cy: 1000, punch: [w(10, 'hairy')] } : { z0: 1.05, z1: 1.15, cy: 980, punch: [w(10, 'whole')] });
    const fo = EI(t, w(10, 'fold') - 0.1, w(10, 'leaves') + 0.1), sw = EI(t, w(10, 'swallow') - 0.2, w(10, 'whole') - 0.05);
    const hx = H.lerp(760, 600, sw), hy = H.lerp(1000, 1130, sw);
    chimp(ctx, 540, 1550, 1.45, t, { hand: [(hx - 540) / 1.45, (hy + 60 - 1550) / 1.45], mouthO: sw > 0.2 && sw < 0.95 ? 1 : 0, cheek: sw > 0.95 ? 1 : 0 });
    if (sw < 0.95) hairyLeaf(ctx, hx, hy + 20, H.lerp(1.1, 0.35, sw), H.lerp(0.25, -0.6, sw), fo, t);
    scr(ctx, () => { pill(ctx, 'ROUGH + HAIRY', 540, 320, pop(t, w(10, 'rough') - 0.12) * (1 - ph(t, w(10, 'swallow') - 0.15, w(10, 'swallow') - 0.05)), { size: 90, bg: C.leafL }); pill(ctx, 'NO CHEWING', 540, 320, pop(t, w(10, 'swallow') - 0.1), { size: 100, bg: C.straw }); });
  };
  S.out = (ctx, t) => { // mid-point reward: the leaves come out whole, worms stuck to them
    plain(ctx, '#d9cfa8', '#bba97a'); const cl = t > w(11, 'worms') - 0.12;
    cam(ctx, t, CUT.out, CUT.young, cl ? { z0: 1.55, z1: 1.62, cx: 560, cy: 1000, shake: (tt) => 8 * (1 - ph(tt, w(11, 'worms'), w(11, 'worms') + 0.5)) } : { z0: 1.0, z1: 1.08, cy: 1000, punch: [w(11, 'leaves')] });
    const r = H.rng('litter'); for (let i = 0; i < 18; i++) ell(ctx, r.range(0, 1080), r.range(400, 1700), r.range(20, 50), r.range(8, 16), r.range(0, 3), i % 2 ? '#c9b98a' : '#a8996a');
    const pk = pop(t, CUT.out + 0.05, 0.4);
    [[330, 1150, -1.0, 1.25], [760, 900, 2.2, 1.3], [600, 1400, 0.3, 1.1]].forEach(([x, y, a, s2], i) => { if (pk <= 0) return; hairyLeaf(ctx, x, y, s2 * pk, a, 0.6, t);
      for (let j = 0; j < 2; j++) { const ang = a - Math.PI / 2, d = 90 + j * 110; worm(ctx, x + Math.cos(ang) * d * s2 + (j ? 30 : -30), y + Math.sin(ang) * d * s2, 1.1, t, ang + 0.6 + j, i * 3 + j); } });
    scr(ctx, () => { pill(ctx, 'STILL WHOLE', 540, 320, pop(t, w(11, 'leaves') - 0.12) * (1 - ph(t, w(11, 'worms') - 0.12, w(11, 'worms') - 0.02)), { size: 100, bg: C.leafL }); stamp(ctx, 'WORMS INCLUDED', 540, 340, pop(t, w(11, 'worms') - 0.08), C.brick, -0.08, 92); });
  };
  S.young = (ctx, t) => { // kitten vs adult cat at the grass pot: daily plant eating 39% vs 27%
    kitchen(ctx, t, { wall: '#c4d6b0', fy: 1280, wx: 840, wy: 500 }); cam(ctx, t, CUT.young, CUT.indoor, { z0: 1.02, z1: 1.1, cy: 1050, punch: [w(12, 'most'), w(12, 'weaker')] });
    grassPot(ctx, 540, 1330, 1.0, t, { h: 300 });
    cat(ctx, 950, 1300, 0.9, t, { flip: true, down: 0.5, chew: true, seed: 6 });
    cat(ctx, 280, 1320, 0.66, t, { kitten: true, down: 0.45 + Math.sin(t * 6) * 0.05, chew: true, seed: 7, tint: GREY });
    const b1 = EO(t, w(12, 'munch') - 0.1, w(12, 'grass') + 0.3), b2 = EO(t, w(12, 'grass') - 0.1, w(12, 'most') + 0.2), by = 1730;
    chip(ctx, Math.round(39 * b1) + '%', 270, 760, b1 > 0.02 ? 1 : 0, { r: 110, fs: 0.5, bg: C.blue, col: C.white }); chip(ctx, Math.round(27 * b2) + '%', 800, 760, b2 > 0.02 ? 1 : 0, { r: 110, fs: 0.5, bg: C.terra, col: C.white });
    scr(ctx, () => { pill(ctx, 'EAT PLANTS DAILY', 540, 320, pop(t, w(12, 'young') - 0.12), { size: 84, bg: C.cream }); pill(ctx, 'UNDER 3', 250, 500, pop(t, w(12, 'young') - 0.05), { size: 60, bg: C.blue, col: C.white }); pill(ctx, 'AGE 4+', 830, 500, pop(t, w(12, 'cats') - 0.05), { size: 60, bg: C.terra, col: C.white }); pill(ctx, 'MAYBE WEAKER DEFENSES', 540, 1360, pop(t, w(12, 'maybe') - 0.1), { size: 64, bg: C.straw }); });
  };
  S.indoor = (ctx, t) => { // indoor cat on the sill; a wild ancestor's reflection in the window: an old habit
    const ev = EI(t, w(13, 'just') - 0.3, w(13, 'habit')); grad(ctx, mixC('#c9d6b5', '#8e9ab0', ev), mixC('#a9bd96', '#6a7590', ev), 0, 1400);
    cam(ctx, t, CUT.indoor, CUT.end, { z0: 1.45, z1: 1.52, cy: 760, punch: [w(13, 'no'), w(13, 'old')] });
    fillRR(ctx, 160, 260, 760, 900, 30, C.sill); fillRR(ctx, 195, 295, 690, 830, 14, mixC('#cfe6ee', '#e7b98a', ev)); circle(ctx, 700, 520 + ev * 200, 70, '#fff4d6');
    { ctx.save(); ctx.beginPath(); ctx.rect(195, 295, 690, 830); ctx.clip(); for (let k = 0; k < 2; k++) { ctx.beginPath(); ctx.moveTo(195, 1125); for (let x = 195; x <= 885; x += 30) ctx.lineTo(x, 900 + k * 80 + Math.sin(x * 0.01 + k) * 40); ctx.lineTo(885, 1125); ctx.closePath(); ctx.fillStyle = mixC(k ? '#7fa069' : '#9ab983', k ? '#9a7a50' : '#b89464', ev); ctx.fill(); }
      if (ev > 0.01) { ctx.globalAlpha = ev * 0.75; cat(ctx, 520, 1060, 0.9, t, { tint: Object.assign({}, C, { fur: C.wild, furD: C.wildD, furL: C.wild, stripe: C.wildS, muzzle: '#c9bfae' }), down: 0.6, seed: 9, noShadow: true }); } ctx.restore(); }
    fillRR(ctx, 535, 295, 14, 830, 0, C.sill); fillRR(ctx, 100, 1150, 880, 70, 20, '#e2d2b4'); gfill(ctx, '#b9a789', '#9c8a6c', 1220);
    grassPot(ctx, 790, 1160, 0.75, t, { h: 260 }); cat(ctx, 380, 1160, 0.95, t, { down: 0.35, chew: true, seed: 8, blade: true });
    scr(ctx, () => { const nw = pop(t, w(13, 'no') - 0.1); pill(ctx, 'NO WORMS', 540, 320, nw * (1 - ph(t, w(13, 'old') - 0.2, w(13, 'old') - 0.1)), { size: 100, bg: C.sage, col: C.white }); pill(ctx, 'OLD HABIT', 540, 320, pop(t, w(13, 'old') - 0.12), { size: 110, bg: C.straw }); pill(ctx, 'PROBABLY', 540, 500, pop(t, w(13, 'probably') - 0.1) * (1 - ph(t, w(13, 'old') - 0.2, w(13, 'old') - 0.1)), { size: 60, bg: C.cream }); });
  };
  S.end = (ctx, t) => { // grass or houseplants? two viewer buttons
    kitchen(ctx, t, { wall: '#b9cba6', fy: 1350, wx: 540, wy: 480 }); cam(ctx, t, CUT.end, CUT.loop, { z0: 1.02, z1: 1.1, cy: 1080, punch: [w(14, 'grass'), w(14, 'houseplants')] });
    const lk = t > w(14, 'or') - 0.1 ? 1 : t > w(14, 'grass') - 0.1 ? -1 : 0;
    grassPot(ctx, 220, 1420, 0.95, t, { h: 300 }); housePlant(ctx, 870, 1420, 0.9, t);
    catHead(ctx, 540, 1050, 0.8, t, { look: [lk, 0.2], mood: 'proud', seed: 12 }); 
    scr(ctx, () => { pill(ctx, 'BE HONEST', 540, 320, pop(t, w(14, 'honest') - 0.1), { size: 96, bg: C.cream }); chip(ctx, 'GRASS?', 260, 640, pop(t, w(14, 'grass') - 0.1), { r: 150, fs: 0.4, bg: C.grassL }); chip(ctx, 'PLANTS?', 820, 640, pop(t, w(14, 'houseplants') - 0.1), { r: 150, fs: 0.38, bg: C.teal, col: C.white }); });
  };
  S.loop = (ctx, t) => S.hook(ctx, t, false, t - CUT.loop);

  // ---------- captions ----------
  const NUM = { ninetyone: '91', one: '1', four: '4', };
  const GROUPS = [[4, 4, 3], [3, 2, 5], [3, 5, 2], [2, 3, 3, 3], [3, 3, 4], [5], [2, 5], [3, 2, 3, 2], [4, 2, 3, 3], [3, 3], [2, 3, 4], [4, 6], [3, 3, 5], [3, 4, 6], [3, 5, 3]];
  const CAPS = (() => { const out = []; P.forEach((p, pi) => { const tx = p.text.split(/\s+/); let j = 0; (GROUPS[pi] || [tx.length]).forEach((n) => { const g = []; for (let k = 0; k < n && j < tx.length; k++, j++) { let lab = tx[j].replace(/[.,:!?]/g, ''); const key = p.words[j][0]; if (key in NUM) lab = NUM[key]; if (lab) g.push([lab, p.words[j][1]]); }
      const nx = j < p.words.length ? p.words[j][1] : p.e + 0.25; if (g.length) out.push({ s: g[0][1], e: nx, grp: g }); }); }); return out; })();
  const CUTS = Object.values(CUT);
  function captions(ctx, t) {
    if (t < 1.72 || t >= CUT.loop) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c || !c.grp.length) return; const last = c.grp[c.grp.length - 1][1];
    if (CUTS.some((x) => x > last + 0.05 && t >= x)) return;
    const size = 88; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 110) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, 1600); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.straw : C.white; ctx.globalAlpha = on ? 1 : 0.6; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }
  // ---------- transitions ----------
  const ORDER = [['hook', 0], ['sick', CUT.sick, 'whip'], ['survey', CUT.survey, 'cut'], ['n91', CUT.n91, 'puff', 540, 1000], ['four', CUT.four, 'whip'], ['why', CUT.why, 'cut'],
    ['flush', CUT.flush, 'puff', 470, 1000], ['digest', CUT.digest, 'cut'], ['squeeze', CUT.squeeze, 'cut'], ['chimps', CUT.chimps, 'whip'], ['fold', CUT.fold, 'cut'], ['out', CUT.out, 'puff', 700, 1000],
    ['young', CUT.young, 'whip'], ['indoor', CUT.indoor, 'cut'], ['end', CUT.end, 'whip'], ['loop', CUT.loop, 'cut']];
  const HALF = { puff: 0.18, whip: 0.13, cut: 0 }; let GRN = null;
  function draw1(ctx, n, t) { ctx.save(); BASE = ctx.getTransform(); S[n](ctx, t); ctx.restore(); }
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + HALF[ORDER[i + 1][2]]) i++;
    const cur = ORDER[i], nx = ORDER[i + 1], draw = (n) => draw1(ctx, n, t);
    if (nx && nx[2] !== 'cut' && t >= nx[1] - HALF[nx[2]]) { const h = HALF[nx[2]], u = EI(t, nx[1] - h, nx[1] + h);
      if (nx[2] === 'whip') { [[cur[0], -u * W], [nx[0], (1 - u) * W]].forEach(([n, x]) => { ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W, HH); ctx.clip(); ctx.translate(x, 0); draw(n); ctx.restore(); }); }
      else { const x = nx[3] || 540, y = nx[4] || 900, r = u * 1450; draw(cur[0]); if (r > 1) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); draw(nx[0]); ctx.restore(); puffWipe(ctx, x, y, r, [C.grassL, C.straw]); } }
    } else draw(cur[0]);
    captions(ctx, t); H.vignette(ctx, Wd, Hd, 0.2, '42,34,48');
    if (!GRN || GRN.width !== Wd) { GRN = H.layer(Wd, Hd); const gc = GRN.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 7, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.abs(n) * (n > 0 ? 3 : 1.2); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GRN, 0, 0);
  }
  // ---------- sound: synthesized from the kit, modelled on the real sources (see sound.md) ----------
  function scoreSound(k) {
    const amb = (t, d, f, g, q = 0.7, color = 'pink') => k.noise(t, { dur: d, color, filter: 'bandpass', f, q, gain: g, a: Math.min(0.3, d * 0.2), bus: 'amb' });
    const munch = (t0, t1, g = 0.4) => { for (let tt = t0; tt < t1; tt += 0.15) k.noise(tt, { dur: 0.05, filter: 'bandpass', f: 2300, q: 1.6, gain: g, a: 0.003, minor: true }); };
    const squish = (t, g = 0.6) => { k.noise(t, { dur: 0.22, color: 'pink', filter: 'bandpass', f: [[0, 600], [0.22, 1800]], q: 3, gain: g, a: 0.01 }); k.tone(t + 0.02, { f: [[0, 220], [0.18, 420]], type: 'sine', dur: 0.2, gain: 0.25 * g, a: 0.01, minor: true }); };
    const meow = (t, g = 0.15, p = 1) => { k.tone(t, { f: [[0, 520 * p], [0.12, 820 * p], [0.35, 560 * p]], type: 'sawtooth', dur: 0.4, gain: g, a: 0.04 }); k.tone(t, { f: [[0, 1040 * p], [0.12, 1640 * p], [0.35, 1120 * p]], type: 'sine', dur: 0.4, gain: g * 0.5, a: 0.04, minor: true }); };
    const gulp = (t, g = 0.6) => { k.tone(t, { f: [[0, 260], [0.25, 90]], type: 'sine', dur: 0.3, gain: g, a: 0.01 }); k.noise(t + 0.18, { dur: 0.05, filter: 'lowpass', f: 1000, gain: 0.4 * g, a: 0.002, minor: true }); };
    const bub = (t, g = 0.3) => k.tone(t, { f: [[0, 400], [0.08, 900]], type: 'sine', dur: 0.09, gain: g, a: 0.003, minor: true });
    ORDER.slice(1).forEach(([, c, m]) => { if (m === 'whip') k.play('whoosh', c - 0.2, { dur: 0.42, gain: 0.35, top: 1500 }); else if (m === 'puff') k.play('whoosh', c - 0.22, { dur: 0.5, gain: 0.3, top: 800 }); else k.play('swish', c - 0.05, { dur: 0.14, gain: 0.25, minor: true }); });
    // hook: kitchen air, grassy munching, a meow on 'why', pop on the hook text; the loop returns to it
    amb(0, CUT.sick, 1800, 0.06); amb(CUT.loop, DURATION - CUT.loop, 1800, 0.06); munch(0.05, CUT.sick - 0.1); munch(CUT.loop, DURATION);
    k.play('impact', w(0, 'meateater') - 0.05, { gain: 0.35 }); meow(w(0, 'why') - 0.15, 0.12); k.play('pop', w(0, 'eat') - 0.1, { f: 560, gain: 0.6 });
    // sick: sad slide, thermometer click, queasy wobble
    k.tone(w(1, 'sick') - 0.08, { f: [[0, 520], [0.5, 260]], type: 'triangle', dur: 0.55, gain: 0.12, a: 0.02 }); k.play('click', w(1, 'sick') + 0.15, { f: 1800, gain: 0.6 }); k.play('pop', w(1, 'throw') - 0.1, { f: 420, gain: 0.6 });
    k.tone(w(1, 'throw') + 0.1, { f: [[0, 300], [0.15, 360], [0.3, 280], [0.45, 340]], type: 'sine', dur: 0.5, gain: 0.08, a: 0.03, minor: true });
    // survey: pen ticks as owners fill in, a stamp on 'no'
    for (let i = 0; i < 20; i++) { const tt = CUT.survey + 0.1 + i * ((w(2, 'owners') - CUT.survey) / 20); k.play('tick', tt, { f: 2000 + (i % 4) * 200, gain: 0.35, minor: true }); }
    k.play('pop', w(2, 'thousand') - 0.1, { f: 520, gain: 0.7 }); k.play('stamp', w(2, 'no') - 0.08, { gain: 1.1 }); k.play('impact', w(2, 'no') - 0.08, { gain: 0.4 });
    // 91: counter ticks, ding on 'fine'
    for (let i = 0; i < 24; i++) k.play('tick', w(3, 'ninetyone') - 0.05 + i * ((w(3, 'percent') + 0.35 - w(3, 'ninetyone')) / 24), { f: 2200 + i * 30, gain: 0.32, minor: true });
    k.play('ding', w(3, 'fine') - 0.08, { f: 'E6', gain: 0.2 }); k.play('pop', w(3, 'percent') - 0.1, { f: 600, gain: 0.6 });
    // four: four pops, a queasy slide on 'throws'
    for (let i = 0; i < 4; i++) k.play('pop', CUT.four + 0.05 + i * 0.12, { f: 420 + i * 90, gain: 0.5 }); k.play('pop', w(4, 'one') - 0.1, { f: 700, gain: 0.6 });
    k.tone(w(4, 'throws') - 0.1, { f: [[0, 440], [0.45, 200]], type: 'triangle', dur: 0.5, gain: 0.12, a: 0.02 });
    // why: low suspense hum, '?' pop
    k.tone(CUT.why + 0.05, { f: [[0, 110], [1.8, 98]], type: 'sine', dur: 1.9, gain: 0.08, a: 0.3 }); k.play('pop', w(5, 'grass') - 0.12, { f: 300, gain: 0.7 }); meow(w(5, 'for') + 0.25, 0.08, 1.2);
    // flush: gurgle bubbles, a falling water swirl on 'flush'
    for (let i = 0; i < 7; i++) bub(CUT.flush + 0.3 + i * 0.25, 0.25); k.play('pop', w(6, 'worm') - 0.1, { f: 480, gain: 0.6 });
    k.noise(w(6, 'flush') - 0.05, { dur: 0.9, color: 'pink', filter: 'bandpass', f: [[0, 2400], [0.9, 500]], q: 1.2, gain: 0.5, a: 0.05 });
    // digest: munch, then a slide as the blade travels through
    munch(CUT.digest + 0.05, w(7, 'goes') - 0.1, 0.35); k.play('whoosh', w(7, 'goes') - 0.1, { dur: 1.2, gain: 0.25, top: 700 }); k.play('pop', w(7, 'whole') - 0.1, { f: 520, gain: 0.6 });
    // squeeze: rhythmic squish pulses, a slide out on 'out'
    for (let i = 0; i < 6; i++) squish(w(8, 'squeezes') - 0.1 + i * 0.45, 0.6); k.play('whoosh', w(8, 'out') - 0.15, { dur: 0.35, gain: 0.4, top: 1800 }); k.play('pop', w(8, 'worms') - 0.1, { f: 640, gain: 0.5 });
    // chimps: jungle air, two hoots
    amb(CUT.chimps, CUT.out - CUT.chimps, 3200, 0.05, 0.5); for (let i = 0; i < 2; i++) k.tone(w(9, 'chimps') + 0.1 + i * 0.3, { f: [[0, 380], [0.12, 620]], type: 'triangle', dur: 0.16, gain: 0.1, a: 0.01 });
    k.play('pop', w(9, 'chimps') - 0.1, { f: 560, gain: 0.6 });
    // fold: leaf rustles, a big gulp on 'whole'
    k.noise(w(10, 'fold') - 0.05, { dur: 0.6, color: 'pink', filter: 'bandpass', f: 3500, q: 0.9, gain: 0.3, a: 0.03 }); k.play('paper', w(10, 'leaves') - 0.1, { gain: 0.4 }); gulp(w(10, 'whole') - 0.1, 0.8);
    // out (mid-point): riser, stamp + impact on 'worms'
    k.play('riser', CUT.out - 0.15, { dur: 0.5, gain: 0.15 }); k.play('pop', w(11, 'leaves') - 0.1, { f: 480, gain: 0.6 }); k.play('stamp', w(11, 'worms') - 0.06, { gain: 1.3 }); k.play('impact', w(11, 'worms') - 0.06, { gain: 0.6 });
    // young: munching, bar pops, shield click
    munch(CUT.young + 0.1, w(12, 'maybe') - 0.2, 0.3); k.play('pop', w(12, 'grass') - 0.05, { f: 520, gain: 0.6 }); k.play('pop', w(12, 'most') - 0.05, { f: 400, gain: 0.6 }); k.play('click', w(12, 'defenses') - 0.1, { f: 900, gain: 0.6 }); meow(w(12, 'young') + 0.2, 0.08, 1.5);
    // indoor: soft chime on 'no worms', low warm swell into 'old habit'
    k.play('success', w(13, 'no') - 0.08, { gain: 0.15 }); k.tone(w(13, 'just') - 0.2, { f: [[0, 196], [1.2, 220]], type: 'triangle', dur: 1.3, gain: 0.08, a: 0.4 }); k.play('pop', w(13, 'old') - 0.1, { f: 460, gain: 0.6 });
    // end: two button pops, a curious meow
    k.play('pop', w(14, 'honest') - 0.1, { f: 520, gain: 0.6 }); k.play('pop', w(14, 'grass') - 0.1, { f: 620, gain: 0.7 }); k.play('pop', w(14, 'houseplants') - 0.1, { f: 420, gain: 0.7 }); meow(CUT.end + 0.1, 0.1, 1.1);
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.CUTS_ = CUT;
})();
