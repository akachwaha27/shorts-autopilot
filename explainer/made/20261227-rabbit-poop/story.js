// ===== Flat-Vector Science (clover-and-burrow palette: dawn peach sky, clover and moss greens, warm agouti-brown rabbit with oat belly and pink ears,
// glossy olive cecotropes, tan hard pellets, straw and terracotta accents, a deep plum night; flat shapes with one hard shade crescent; no neon, no glow), 1080x1920:
// "Why does your bunny eat its own poop?" Cecotrophy: two kinds of droppings, hard pellets (coarse fibre, left alone) and soft mucus-coated cecotropes
// (eaten straight from the anus, swallowed without chewing). Fine particles (< 0.1 mm) are pushed back into the caecum, coarse ones leave as hard pellets;
// soft pellets ~29.5% protein vs ~13% for hard (dry matter), about half bacteria, made early in the morning (FAO, Lebas et al., The Rabbit, ch. 5);
// B12 synthesized at an estimated ~100x the daily need, 28-30% crude protein (House Rabbit Society, rabbit.org); without them: malnutrition (SciShow; HRS).
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%:-=×,–°')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":3.56,"text":"Your bunny eats its own poop. Stop it, and it could get sick.","words":[["your",0.25],["bunny",0.54],["eats",0.9],["its",1.19],["own",1.4],["poop",1.62],["stop",1.91],["it",2.19],["and",2.34],["it",2.55],["could",2.7],["get",3.06],["sick",3.27]]},{"s":4.09,"e":5.79,"text":"Rabbits make two kinds of poop.","words":[["rabbits",4.09],["make",4.57],["two",4.84],["kinds",5.04],["of",5.38],["poop",5.51]]},{"s":5.89,"e":8.46,"text":"Hard, dry balls. Those, it ignores.","words":[["hard",5.89],["dry",6.28],["balls",6.58],["those",7.08],["it",7.57],["ignores",7.77]]},{"s":9.33,"e":12.13,"text":"And soft, shiny clusters, like tiny grapes.","words":[["and",9.33],["soft",9.58],["shiny",9.91],["clusters",10.32],["like",10.98],["tiny",11.31],["grapes",11.64]]},{"s":12.75,"e":15.32,"text":"Those, it eats. Straight from its bottom.","words":[["those",12.75],["it",13.15],["eats",13.31],["straight",13.63],["from",14.27],["its",14.59],["bottom",14.83]]},{"s":15.95,"e":17.32,"text":"Why? Grass is tough.","words":[["why",15.95],["grass",16.22],["is",16.68],["tough",16.86]]},{"s":17.59,"e":20.62,"text":"The coarse bits rush through and become the hard balls.","words":[["the",17.59],["coarse",17.79],["bits",18.2],["rush",18.47],["through",18.74],["and",19.21],["become",19.41],["the",19.81],["hard",20.02],["balls",20.28]]},{"s":20.72,"e":24.2,"text":"But the fine bits get sorted into a big pouch called the cecum.","words":[["but",20.72],["the",20.93],["fine",21.14],["bits",21.42],["get",21.7],["sorted",21.9],["into",22.32],["a",22.6],["big",22.67],["pouch",22.88],["called",23.23],["the",23.65],["cecum",23.85]]},{"s":24.46,"e":28.27,"text":"There, billions of bacteria ferment them, like a tiny brewery.","words":[["there",24.46],["billions",24.84],["of",25.45],["bacteria",25.6],["ferment",26.21],["them",26.74],["like",27.05],["a",27.35],["tiny",27.43],["brewery",27.73]]},{"s":28.79,"e":32.11,"text":"Usually at night or early morning, out come the grapes.","words":[["usually",28.79],["at",29.32],["night",29.47],["or",29.84],["early",29.99],["morning",30.37],["out",30.9],["come",31.13],["the",31.43],["grapes",31.65]]},{"s":32.27,"e":34.51,"text":"Half leftover food, half bacteria.","words":[["half",32.27],["leftover",32.59],["food",33.23],["half",33.55],["bacteria",33.87]]},{"s":35.16,"e":38.33,"text":"More than twice the protein of the hard ones.","words":[["more",35.16],["than",35.51],["twice",35.86],["the",36.3],["protein",36.57],["of",37.18],["the",37.36],["hard",37.62],["ones",37.98]]},{"s":38.48,"e":42.81,"text":"Plus vitamins. An estimated hundred times the B twelve it needs.","words":[["plus",38.48],["vitamins",38.82],["an",39.48],["estimated",39.65],["hundred",40.4],["times",40.98],["the",41.4],["b",41.65],["twelve",41.73],["it",42.23],["needs",42.4]]},{"s":42.95,"e":47.36,"text":"It swallows them whole, no chewing, and digests dinner a second time.","words":[["it",42.95],["swallows",43.11],["them",43.75],["whole",44.07],["no",44.47],["chewing",44.63],["and",45.19],["digests",45.43],["dinner",45.99],["a",46.47],["second",46.55],["time",47.03]]},{"s":48.22,"e":52.14,"text":"Without them, it can end up malnourished. Even with a full bowl.","words":[["without",48.22],["them",48.77],["it",49.08],["can",49.24],["end",49.48],["up",49.71],["malnourished",49.87],["even",50.81],["with",51.12],["a",51.43],["full",51.51],["bowl",51.82]]},{"s":52.32,"e":56.64,"text":"So, honest question. Would you eat dinner twice, if it worked like that?","words":[["so",52.32],["honest",52.48],["question",52.94],["would",53.55],["you",53.94],["eat",54.17],["dinner",54.4],["twice",54.86],["if",55.25],["it",55.4],["worked",55.56],["like",56.02],["that",56.33]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = {
    two: P[1].s - 0.15, hard: P[2].s - 0.12, soft: P[3].s - 0.25, eats: P[4].s - 0.2, grass: P[5].s - 0.2, gut: P[6].s - 0.12, cecum: P[7].s - 0.1,
    brew: P[8].s - 0.15, night: P[9].s - 0.2, half: P[10].s - 0.1, prot: P[11].s - 0.25, vit: P[12].s - 0.12, swal: P[13].s - 0.1,
    loop2: w(13, 'digests') - 0.12, bowl: w(13, 'time') + 0.45, end: P[15].s - 0.12, loop: DURATION - 0.55,
  };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, d = 0.28) => (t <= a ? 0 : H.ease.back(ph(t, a, a + d)));
  const C = {
    ink: '#2a2230', white: '#ffffff', oat: '#f3e8d2', oatD: '#ddcdb0', paper: '#efe5d1',
    skyT: '#f3c9a4', skyB: '#fbe9d2', hill1: '#9bb77a', hill2: '#7d9f63', hill3: '#5f8250', clover: '#4e7244', flower: '#f4efe2',
    fur: '#a98264', furD: '#866249', furL: '#c7a587', belly: '#f1e3cc', ear: '#e7a9a0', nose: '#d9827a', eye: '#2a2028',
    cec: '#55623a', cecD: '#3c4628', cecL: '#8d9a62', pel: '#b88b5a', pelD: '#8e6640', pelL: '#d4ae7f',
    straw: '#e8c66f', strawD: '#c9a24c', terra: '#c8664a', terraD: '#9e4c36', teal: '#4f8a8b', tealD: '#3b6c6d', plum: '#3a2f4a', plumB: '#5a4a6a', moon: '#f4ead2',
    wood: '#b9875a', woodD: '#946a43', wall: '#f0dcc0', wallD: '#dec4a2', tray: '#7aa7a6', trayD: '#5e8a89',
    gutBg: '#e8b9a8', gutD: '#d39a88', gutL: '#f4d3c6', tube: '#d77f6f', tubeD: '#b56254', cecWall: '#c96f5f', inside: '#f6dccf',
    bac1: '#7aa36a', bac2: '#e0a743', bac3: '#5f9ea0', bubble: 'rgba(255,255,255,0.55)', leaf: '#6f9a4f', leafD: '#4e7438',
    sage: '#7f9e62', brick: '#b24c3a', ochre: '#e0a743', skin: '#e9b48f', skinD: '#cf9671', hair: '#3b2a22', shirt: '#4f8a8b', shirtD: '#3b6c6d',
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
    at(ctx, x, y, k, o.rot || 0, () => { longShadow(ctx, (c) => fillRR(ctx, -wd / 2, -h / 2, wd, h, h / 2, c || o.bg || C.oat), 15); text(ctx, s, 0, 4, size, o.col || C.ink); }); };
  const chip = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; const r = o.r || 60; at(ctx, x, y, k, o.rot || 0, () => { circle(ctx, 6, 10, r, 'rgba(42,34,48,0.28)'); circle(ctx, 0, 0, r, o.bg || C.ochre); text(ctx, String(s), 0, 4, r * (o.fs || 1.0), o.col || C.ink); }); };
  const cam = (ctx, t, a, b, o = {}) => { const u = EI(t, a, b); let z = H.lerp(o.z0 ?? 1.02, o.z1 ?? 1.1, u); (o.punch || []).forEach((p) => { z *= 1 + (o.pk || 0.05) * EO(t, p - 0.04, p + 0.14) * (1 - 0.7 * ph(t, p + 0.3, p + 1)); });
    const sh = o.shake ? o.shake(t) : 0; const cx = o.cx ?? 540, cy = o.cy ?? 900;
    ctx.translate(cx + H.lerp(0, o.dx || 0, u) + Math.sin(t * 1.3) * 9 + sh * Math.sin(t * 61), cy + H.lerp(0, o.dy || 0, u) + Math.cos(t * 1.1) * 8 + sh * Math.cos(t * 53)); ctx.rotate(Math.sin(t * 0.8) * 0.007 + (o.tilt || 0)); ctx.scale(z, z); ctx.translate(-cx, -cy); };
  const grad = (ctx, c0, c1, y0 = 0, y1 = HH) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, HH + 1400); };
  const gfill = (ctx, c0, c1, y0, y1 = HH + 700) => { const g = ctx.createLinearGradient(0, y0, 0, Math.min(y1, HH)); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-700, y0, W + 1400, y1 - y0); };
  let BASE = null; const scr = (ctx, fn) => { ctx.save(); ctx.setTransform(BASE); fn(); ctx.restore(); };
  function shade(ctx, pathFn, col, dark, dx = -14, dy = -14) { ctx.save(); pathFn(); ctx.fillStyle = dark; ctx.fill(); ctx.clip(); ctx.translate(-dx, -dy); pathFn(true); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
  const along = (pts, u) => { const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
    let d = H.clamp(u) * tot; for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) { const k = L[i] ? d / L[i] : 0; return [H.lerp(pts[i][0], pts[i + 1][0], k), H.lerp(pts[i][1], pts[i + 1][1], k)]; } d -= L[i]; } return pts[pts.length - 1]; };

  // ---------- droppings ----------
  function pellet(ctx, x, y, r, rot = 0) { at(ctx, x, y, 1, rot, () => { shade(ctx, (s) => { ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.94, 0, 0, TAU); }, C.pel, C.pelD, r * 0.22, r * 0.22);
    ctx.save(); ctx.globalAlpha = 0.6; for (let k = 0; k < 4; k++) line(ctx, [[-r * 0.5 + k * r * 0.3, -r * 0.3 + (k % 2) * r * 0.4], [-r * 0.3 + k * r * 0.3, -r * 0.15 + (k % 2) * r * 0.4]], Math.max(1.5, r * 0.08), C.pelD); ctx.restore();
    ell(ctx, -r * 0.35, -r * 0.4, r * 0.25, r * 0.13, -0.5, 'rgba(255,240,215,0.45)'); }); }
  const CL = [[0, 0], [-0.95, -0.35], [0.95, -0.3], [-0.5, -1.15], [0.5, -1.2], [0, -2.0], [-0.55, 0.85], [0.55, 0.9], [0, 1.7], [-1.35, 0.55], [1.35, 0.6]];
  function cluster(ctx, x, y, s, t, o = {}) { // soft, glossy, mucus-coated cecotrope bunch ('tiny grapes')
    const n = o.n ?? CL.length; at(ctx, x, y, s, o.rot || 0, () => {
      if (o.glow !== false) { ctx.save(); ctx.globalAlpha = 0.35; for (let i = 0; i < n; i++) circle(ctx, CL[i][0] * 30, CL[i][1] * 30, 36, C.cecL); ctx.restore(); }
      for (let i = n - 1; i >= 0; i--) { const [cx, cy] = CL[i], r = 30 + (i % 3) * 2, wob = Math.sin(t * 3 + i) * 1.5;
        shade(ctx, () => { ctx.beginPath(); ctx.arc(cx * 30, cy * 30 + wob, r, 0, TAU); }, C.cec, C.cecD, 7, 7);
        ell(ctx, cx * 30 - r * 0.35, cy * 30 - r * 0.4 + wob, r * 0.32, r * 0.18, -0.6, 'rgba(255,255,240,0.75)'); circle(ctx, cx * 30 + r * 0.38, cy * 30 + r * 0.1 + wob, r * 0.08, 'rgba(255,255,240,0.6)'); }
      if (o.drip) { const u = (t * 0.7) % 1; ctx.save(); ctx.globalAlpha = 1 - u; ell(ctx, 0, 70 + u * 40, 8, 12 + u * 6, 0, 'rgba(210,225,170,0.8)'); ctx.restore(); }
    }); }

  // ---------- the rabbit (side view, faces right; origin = ground under the belly) ----------
  // o: curl 0..1 (head tucked back to its bottom), chew, mood 'happy'|'sad'|'huh'|'proud', droop 0..1 ears, thin 0..1, flip, seed, noShadow, hold (cluster in mouth 0..1)
  function headAt(o, u) { return [H.lerp(205, -175, u), H.lerp(-325, -95, u) + Math.sin(u * Math.PI) * 30]; }
  function bunny(ctx, x, y, s, t, o = {}) {
    const sd = o.seed || 0, u = H.ease.inOut(H.clamp(o.curl || 0)), br = Math.sin(t * 3.1 + sd) * 0.022, thin = o.thin || 0;
    at(ctx, x, y, [s * (o.flip ? -1 : 1), s], o.rot || 0, () => {
      if (!o.noShadow) ell(ctx, -10, 8, 270, 24, 0, 'rgba(42,34,48,0.16)');
      const [hx, hy] = headAt(o, u), hf = u > 0.5 ? -1 : 1, hr = (u > 0.5 ? -0.25 : 0.05) + (o.headRot || 0) + Math.sin(t * 1.7 + sd) * 0.03;
      const droop = o.droop || 0, tw = Math.sin(t * 2.3 + sd) * 0.06 + (Math.sin(t * 9 + sd) > 0.96 ? 0.12 : 0);
      // far ear (behind)
      const ear = (far) => at(ctx, hx, hy, [hf, 1], hr, () => { const base = far ? [-35, -60] : [-5, -68], a = -1.95 + (far ? -0.18 : 0) - droop * 1.0 + tw * (far ? 0.5 : 1);
        at(ctx, base[0], base[1], 1, a + Math.PI / 2, () => { shade(ctx, () => { ctx.beginPath(); ctx.ellipse(0, -95, 40, 108, 0, 0, TAU); }, far ? C.furD : C.fur, C.furD, 8, 8); if (!far) ell(ctx, 4, -95, 20, 82, 0, C.ear); }); });
      ear(true);
      // tail puff
      ell(ctx, -238, -175 + Math.sin(t * 2 + sd) * 3, 46, 40, 0, C.belly); ell(ctx, -248, -168, 30, 24, 0, C.oatD);
      // hind foot
      ell(ctx, -65, -20, 135, 32, 0, C.furD);
      // body
      const bry = 165 * (1 + br) + 18 * u, brx = 235 * (1 - 0.1 * thin);
      const body = () => { ctx.beginPath(); ctx.ellipse(-15, -175 - 10 * u, brx, bry * (1 - 0.06 * thin), -0.06 - 0.12 * u, 0, TAU); ctx.ellipse(-110, -150, 135 * (1 - 0.1 * thin), 128, 0, 0, TAU); };
      shade(ctx, body, C.fur, C.furD, 16, 18);
      ctx.save(); ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.ellipse(-110, -150, 110, 105, 0, -2.4, -0.6); ctx.lineWidth = 9; ctx.strokeStyle = C.furD; ctx.stroke(); ctx.restore();
      if (thin > 0) { ctx.save(); ctx.globalAlpha = 0.45 * thin; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(10 + k * 34, -190, 14, 70, 0.15, -1.1, 1.1); ctx.lineWidth = 7; ctx.strokeStyle = C.furD; ctx.stroke(); } ctx.restore(); }
      ell(ctx, 95, -105, 85, 65, -0.3, C.belly);
      ctx.save(); ctx.globalAlpha = 0.5; ell(ctx, -60, -300, 140, 22, -0.08, C.furL); ctx.restore();
      // front leg + paw
      fillRR(ctx, 120, -95, 56, 90, 26, C.fur); ell(ctx, 160, -14, 52, 22, 0, C.belly);
      if (o.paw) { const pa = o.paw; at(ctx, 150, -110, 1, -pa, () => { fillRR(ctx, -26, -110, 52, 120, 26, C.fur); ell(ctx, 0, -110, 30, 24, 0, C.belly); }); }
      ear(false);
      // head
      at(ctx, hx, hy, [hf, 1], hr, () => {
        shade(ctx, () => { ctx.beginPath(); ctx.ellipse(0, 0, 108, 90, 0.1, 0, TAU); }, C.fur, C.furD, 12, 12);
        const chew = o.chew ? Math.sin(t * 16) * 4 : 0;
        ell(ctx, 62, 30 + chew * 0.5, 50, 38 + chew * 0.3, 0.1, C.belly); ell(ctx, 105, 8, 14, 11, 0, C.nose);
        line(ctx, [[103, 20], [103, 32 + chew * 0.4]], 4, C.furD); line(ctx, [[103, 32 + chew * 0.4], [90, 40]], 4, C.furD); line(ctx, [[103, 32 + chew * 0.4], [116, 40]], 4, C.furD);
        if (o.mouth === 'o') ell(ctx, 100, 50, 14, 16, 0, '#6d3a3a');
        ctx.save(); ctx.globalAlpha = 0.55; for (let k = -1; k <= 1; k++) line(ctx, [[80, 26 + k * 9], [170, 18 + k * 22 + Math.sin(t * 2 + k) * 3]], 2.5, C.furD); ctx.restore();
        const blink = ((t + sd * 1.3 + 1.1) % 3.3) < 0.12, mood = o.mood || 'happy', big = mood === 'huh' || mood === 'proud' ? 1.25 : 1;
        if (blink) line(ctx, [[20, -18], [56, -18]], 6, C.eye);
        else { ell(ctx, 38, -18, 18 * big, 21 * big, 0, C.eye); circle(ctx, 44, -27, 6 * big, 'rgba(255,255,255,0.9)'); circle(ctx, 33, -9, 2.5, 'rgba(255,255,255,0.6)'); }
        if (mood === 'sad') { line(ctx, [[14, -52], [58, -44]], 6, C.furD); ctx.save(); ctx.globalAlpha = 0.85; ell(ctx, 30, 12 + ((t * 0.8) % 1) * 30, 6, 9, 0, '#9cc6d6'); ctx.restore(); }
        if (mood === 'proud') line(ctx, [[18, -50], [58, -56]], 6, C.furD);
        ell(ctx, 10, 32, 26, 16, 0, 'rgba(231,150,140,0.35)');
        if (o.hold) cluster(ctx, 120, 62, 0.62 * o.hold, t, { glow: false });
      });
      if (o.arrow > 0.01) { ctx.save(); ctx.globalAlpha = Math.min(1, o.arrow * 1.5); const k = H.clamp(o.arrow), pts = []; for (let i = 0; i <= 20 * k; i++) { const u2 = i / 20; pts.push([H.lerp(-240, -300, u2) - Math.sin(u2 * Math.PI) * 45, H.lerp(-222, -62, u2)]); }
        if (pts.length > 1) { ctx.setLineDash([18, 12]); line(ctx, pts, 11, C.terra); ctx.setLineDash([]); const a2 = pts[pts.length - 1], b2 = pts[pts.length - 2], an = Math.atan2(a2[1] - b2[1], a2[0] - b2[0]); at(ctx, a2[0], a2[1], 1, an, () => poly(ctx, [[22, 0], [-14, -18], [-14, 18]], C.terra)); } ctx.restore(); }
      if (o.sick) { ctx.save(); ctx.globalAlpha = o.sick; for (let k = 0; k < 3; k++) { const a = t * 2 + k * 2.1; ell(ctx, hx + Math.cos(a) * 120 * hf, hy - 150 + Math.sin(a) * 26, 12, 12, 0, C.cecL); } ctx.restore(); }
    });
  }

  // ---------- backgrounds ----------
  const CLOV = (() => { const r = H.rng('clover'), o = []; for (let i = 0; i < 70; i++) o.push([r.range(-200, 1280), r.range(0, 1), r.range(0.6, 1.3), r.range(0, 6)]); return o; })();
  function meadow(ctx, t, o = {}) { const gy = o.gy ?? 1310;
    grad(ctx, o.skyT || C.skyT, o.skyB || C.skyB, -200, gy);
    if (o.sun !== false) circle(ctx, o.sx ?? 820, o.sy ?? 420, 110, 'rgba(255,240,210,0.9)');
    for (let k = 0; k < 3; k++) { const c = [C.hill1, C.hill2, C.hill3][k], yy = gy - 260 + k * 90; ctx.beginPath(); ctx.moveTo(-700, HH + 700); for (let x = -700; x <= W + 700; x += 40) ctx.lineTo(x, yy + Math.sin(x * 0.004 + k * 1.7) * 60 + Math.sin(x * 0.011 + k) * 18); ctx.lineTo(W + 700, HH + 700); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }
    gfill(ctx, C.hill3, C.clover, gy - 40);
    CLOV.forEach(([x, v, s, p]) => { const yy = gy + v * 600; const sw = Math.sin(t * 1.6 + p) * 0.12; at(ctx, x, yy, s, sw, () => { for (let k = 0; k < 3; k++) { const a = k * TAU / 3 - Math.PI / 2; ell(ctx, Math.cos(a) * 14, Math.sin(a) * 14, 15, 12, a, k ? C.hill2 : C.hill1); } line(ctx, [[0, 0], [4, 40]], 4, C.hill3); if (p > 5) circle(ctx, 0, -30, 9, C.flower); }); });
  }
  function room(ctx, t, o = {}) { grad(ctx, o.wall || C.wall, o.wallD || C.wallD, 0, o.fy || 1250); ctx.save(); ctx.globalAlpha = 0.35; for (let x = -100; x < 1300; x += 120) line(ctx, [[x, -200], [x, o.fy || 1250]], 6, C.white); ctx.restore();
    gfill(ctx, C.wood, C.woodD, o.fy || 1250); ctx.save(); ctx.globalAlpha = 0.3; for (let y = (o.fy || 1250) + 70; y < 2400; y += 110) line(ctx, [[-300, y], [1400, y]], 5, C.woodD); ctx.restore(); }
  function gutWall(ctx, t) { grad(ctx, C.gutBg, C.gutD); ctx.save(); ctx.globalAlpha = 0.5; for (let k = 0; k < 9; k++) { const pts = []; for (let x = -200; x <= 1300; x += 60) pts.push([x, -100 + k * 260 + Math.sin(x * 0.006 + k + t * 0.6) * 50]); line(ctx, pts, 34, C.gutL); } ctx.restore(); }
  function puffWipe(ctx, x, y, r, cols) { for (let j = 0; j < 16; j++) { const a = (j / 16) * TAU; circle(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, 70 + (j % 3) * 30, cols[j % 2]); } }
  function stamp(ctx, s, x, y, k, col = C.brick, rot = -0.12, sz = 120) { if (k <= 0.01) return; at(ctx, x, y, H.lerp(1.6, 1, k), rot, () => { ctx.globalAlpha = Math.min(1, k * 1.5); const wd = measure(ctx, s, sz) + 80; rr(ctx, -wd / 2, -sz * 0.8, wd, sz * 1.6, 26); ctx.lineWidth = 16; ctx.strokeStyle = col; ctx.stroke(); text(ctx, s, 0, 6, sz, col); ctx.globalAlpha = 1; }); }
  function hand(ctx, x, y, s, rot) { at(ctx, x, y, s, rot, () => { fillRR(ctx, -60, 40, 120, 260, 40, C.shirt); shade(ctx, () => { ctx.beginPath(); ctx.roundRect(-70, -90, 140, 150, 50); }, C.skin, C.skinD, 10, 10); for (let k = 0; k < 4; k++) fillRR(ctx, -66 + k * 35, -170 + Math.abs(k - 1.5) * 14, 30, 110, 15, C.skin); fillRR(ctx, 62, -60, 34, 90, 17, C.skinD); }); }

  // gut map in rabbit-local coords (side view, faces right)
  const GUT = {
    eso: [[195, -300], [150, -250], [115, -215]],
    si: [[80, -185], [40, -150], [70, -120], [20, -100], [-10, -135], [-25, -105], [-10, -120]],
    cec: [[-10, -120], [-90, -100], [-160, -140], [-170, -215], [-115, -270], [-30, -265], [15, -215], [-30, -185], [-90, -200]],
    col: [[-10, -120], [-60, -75], [-150, -70], [-205, -95], [-232, -118]],
  };
  function cutaway(ctx, t, k, o = {}) { // body window with the gut; k = window open 0..1
    ctx.save(); ctx.beginPath(); ctx.ellipse(-15, -175, 220, 152, -0.06, 0, TAU); ctx.ellipse(-110, -150, 122, 116, 0, 0, TAU); ctx.clip();
    ctx.globalAlpha = k; ctx.fillStyle = C.inside; ctx.fillRect(-400, -400, 800, 500);
    curve(ctx, GUT.cec, 62, C.cecWall); curve(ctx, GUT.cec, 44, o.hiCec ? '#e59a87' : C.tube);
    curve(ctx, GUT.col, 30, C.tubeD); curve(ctx, GUT.col, 20, C.tube);
    curve(ctx, GUT.si, 22, C.tubeD); curve(ctx, GUT.si, 14, C.tube);
    shade(ctx, () => { ctx.beginPath(); ctx.ellipse(100, -205, 62, 44, 0.3, 0, TAU); }, C.tube, C.tubeD, 6, 6);
    if (o.parts) o.parts(); ctx.restore();
    if (k > 0.5) { ctx.save(); ctx.globalAlpha = k; ctx.beginPath(); ctx.ellipse(-15, -175, 220, 152, -0.06, 0, TAU); ctx.lineWidth = 6; ctx.setLineDash([16, 12]); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.stroke(); ctx.restore(); }
  }
  function person(ctx, x, y, s, t, o = {}) { at(ctx, x, y, s, 0, () => { // front bust, origin = chest bottom
    shade(ctx, () => { ctx.beginPath(); ctx.roundRect(-170, -260, 340, 300, 110); }, C.shirt, C.shirtD, 14, 14);
    fillRR(ctx, -40, -330, 80, 90, 30, C.skinD);
    const hb = Math.sin(t * 2.2) * 4; at(ctx, 0, -420 + hb, 1, Math.sin(t * 1.3) * 0.05 + (o.tilt || 0), () => {
      ell(ctx, 0, 0, 115, 130, 0, C.skin); ell(ctx, -112, 10, 22, 32, 0, C.skinD); ell(ctx, 112, 10, 22, 32, 0, C.skinD);
      ctx.beginPath(); ctx.ellipse(0, -60, 125, 90, 0, Math.PI, TAU); ctx.fillStyle = C.hair; ctx.fill(); ell(ctx, -60, -70, 70, 50, 0.4, C.hair);
      const bl = ((t + 0.4) % 3.7) < 0.12; [-42, 42].forEach((ex) => { if (bl) line(ctx, [[ex - 14, 0], [ex + 14, 0]], 6, C.eye); else { ell(ctx, ex, 0, 13, o.wide ? 19 : 15, 0, C.eye); circle(ctx, ex + 4, -5, 4, '#fff'); } line(ctx, [[ex - 20, -36 - (o.brow || 0)], [ex + 20, -40]], 7, C.hair); });
      if (o.mouth === 'o') ell(ctx, 0, 62, 18, 22, 0, '#7a3b3b'); else { ctx.beginPath(); ctx.arc(0, 48, 32, 0.2, Math.PI - 0.2); ctx.lineWidth = 7; ctx.strokeStyle = '#7a3b3b'; ctx.stroke(); }
      ell(ctx, 0, 24, 12, 16, 0, C.skinD); }); }); }

  // ---------- scenes ----------
  const S = {};
  S.hook = (ctx, t, txt = true, lt = t) => { // frame 0: the finished rabbit, tucked round to its bottom with a glossy cecotrope bunch in its mouth
    meadow(ctx, t); cam(ctx, lt, 0, CUT.two, { z0: 1.06, z1: 1.16, cy: 1050, punch: txt ? [w(0, 'poop'), w(0, 'sick')] : [] });
    const stop = txt ? EO(lt, w(0, 'stop') - 0.1, w(0, 'stop') + 0.25) : 0, sick = txt ? EO(lt, w(0, 'get') - 0.05, w(0, 'sick') + 0.2) : 0;
    const curl = 1;
    bunny(ctx, 670, 1330, 1.72, t, { curl, arrow: 1, hold: 1 - stop, mood: sick > 0.3 ? 'sad' : 'happy', droop: sick, chew: stop < 0.1, sick: sick * 0.9, seed: 1 });
    for (let i = 0; i < 4; i++) pellet(ctx, 870 + i * 44 + (i % 2) * 18, 1380 - (i > 2 ? 30 : 0), 22, i);
    if (stop > 0) { const hx = H.lerp(1350, 830, stop), hy = H.lerp(1500, 1180, stop); hand(ctx, hx, hy, 1.4, -0.5); cluster(ctx, hx - 60, hy - 230, 0.8 * stop, t, { glow: false }); }
    scr(ctx, () => { if (txt) { const ko = 1 - ph(lt, 1.45, 1.7); if (ko > 0) { ctx.globalAlpha = ko; pill(ctx, 'HEALTH FOOD?!', 540, 330, 1, { size: 104, bg: C.straw }); ctx.globalAlpha = 1; }
      if (stop > 0) pill(ctx, 'NO SECONDS', 540, 330, pop(lt, w(0, 'stop') - 0.05) * (1 - ph(lt, w(0, 'sick') - 0.1, w(0, 'sick'))), { size: 84, bg: C.oat });
      pill(ctx, 'SICK BUNNY', 540, 330, pop(lt, w(0, 'sick') - 0.1), { size: 90, bg: C.terra, col: C.white }); } });
  };
  S.two = (ctx, t) => { // two kinds: two signs either side of the rabbit
    room(ctx, t, { wall: '#f2e0c4', fy: 1280 }); cam(ctx, t, CUT.two, CUT.hard, { z0: 1.0, z1: 1.1, cy: 1000, punch: [w(1, 'two')] });
    bunny(ctx, 520, 1180, 1.25, t, { mood: 'huh', seed: 2 });
    const k1 = 0.7 + 0.3 * pop(t, w(1, 'two') - 0.1), k2 = 0.7 + 0.3 * pop(t, w(1, 'kinds') - 0.1);
    at(ctx, 250, 1390, k1, -0.05, () => { longShadow(ctx, (c) => fillRR(ctx, -170, -120, 340, 240, 40, c || C.oat), 14); for (let i = 0; i < 6; i++) pellet(ctx, -90 + (i % 3) * 90, -20 + Math.floor(i / 3) * 70 - 20, 34, i); });
    at(ctx, 830, 1390, k2, 0.05, () => { longShadow(ctx, (c) => fillRR(ctx, -170, -120, 340, 240, 40, c || C.oat), 14); cluster(ctx, 0, 10, 1.15, t, { glow: false }); });
    scr(ctx, () => { chip(ctx, '1', 250, 1180, pop(t, w(1, 'two') - 0.05), { r: 70, bg: C.pel, col: C.white }); chip(ctx, '2', 830, 1180, pop(t, w(1, 'kinds') - 0.05), { r: 70, bg: C.cec, col: C.white }); pill(ctx, '2 KINDS', 540, 330, pop(t, w(1, 'two') - 0.1), { size: 96, bg: C.straw }); });
  };
  S.hard = (ctx, t) => { // hard pellets pile up in the litter tray; the rabbit turns its nose up
    room(ctx, t, { wall: '#e9d6ba', fy: 1150 }); cam(ctx, t, CUT.hard, CUT.soft, { z0: 1.02, z1: 1.12, cy: 1150, punch: [w(2, 'balls'), w(2, 'ignores')] });
    shade(ctx, () => { ctx.beginPath(); ctx.roundRect(70, 1160, 940, 300, 50); }, C.tray, C.trayD, 0, 18);
    ctx.save(); ctx.beginPath(); ctx.roundRect(110, 1160, 860, 60, 30); ctx.fillStyle = C.straw; ctx.fill(); ctx.restore();
    const n = Math.floor(H.lerp(4, 22, EO(t, CUT.hard, w(2, 'balls') + 0.3))), r = H.rng('pile');
    for (let i = 0; i < 22; i++) { const px = 300 + r.range(-170, 150), py = 1150 - (i > 10 ? 40 : 0) - (i > 17 ? 36 : 0), dt = t - (CUT.hard + i * 0.06);
      if (i >= n) { if (dt > -0.3 && dt < 0) pellet(ctx, px, py + dt * 900, 34, i); continue; } pellet(ctx, px, py, 34, i); }
    { const rl = EO(t, w(2, 'ignores') + 0.55, w(2, 'ignores') + 1.3); if (rl > 0) pellet(ctx, H.lerp(420, 620, rl), 1150, 34, rl * 8); }
    const turn = EO(t, w(2, 'those') - 0.1, w(2, 'ignores'));
    bunny(ctx, 770, 1150, 1.1, t, { headRot: -0.4 * turn, mood: turn > 0.5 ? 'proud' : 'happy', flip: true, seed: 3, noShadow: true });
    scr(ctx, () => { pill(ctx, 'HARD + DRY', 540, 330, pop(t, w(2, 'hard') - 0.1), { size: 96, bg: C.pelL }); stamp(ctx, 'NOPE', 300, 760, pop(t, w(2, 'ignores') - 0.1), C.terra, -0.15, 110); });
  };
  S.soft = (ctx, t) => { // macro: the glossy cecotrope bunch, then a bunch of grapes beside it
    grad(ctx, '#41493a', '#262b22'); cam(ctx, t, CUT.soft, CUT.eats, { z0: 1.0, z1: 1.14, cy: 1000, punch: [w(3, 'shiny'), w(3, 'grapes')] });
    ctx.save(); ctx.globalAlpha = 0.18; for (let k = 0; k < 8; k++) circle(ctx, 540 + Math.cos(k + t * 0.2) * 420, 900 + Math.sin(k * 1.7) * 600, 140, C.cecL); ctx.restore();
    const g = EO(t, w(3, 'like') - 0.1, w(3, 'grapes') + 0.1), sx = H.lerp(540, 360, g);
    cluster(ctx, sx, 1000, H.lerp(3.4, 2.4, g), t, { drip: true });
    if (g > 0) at(ctx, H.lerp(1300, 790, g), 1000, 2.2, 0.1, () => { line(ctx, [[0, -100], [10, -150]], 10, '#6a8a4a'); ell(ctx, 40, -130, 50, 22, -0.4, C.leaf);
      for (let i = CL.length - 1; i >= 0; i--) { const [cx, cy] = CL[i]; shade(ctx, () => { ctx.beginPath(); ctx.arc(cx * 30, cy * 30, 31, 0, TAU); }, '#8a5a8c', '#6b4170', 7, 7); ell(ctx, cx * 30 - 10, cy * 30 - 12, 9, 5, -0.6, 'rgba(255,255,255,0.6)'); } });
    if (t > w(3, 'shiny') - 0.1) { const sp = (t * 3) % 1; ctx.save(); ctx.globalAlpha = 1 - sp; at(ctx, sx - 80, 860, 1 + sp, sp * 2, () => { poly(ctx, [[0, -40], [10, -10], [40, 0], [10, 10], [0, 40], [-10, 10], [-40, 0], [-10, -10]], '#fffbe8'); }); ctx.restore(); }
    scr(ctx, () => { pill(ctx, 'SOFT + SHINY', 540, 330, pop(t, w(3, 'soft') - 0.1), { size: 96, bg: C.cecL }); if (g > 0.5) { pill(ctx, 'POOP', 360, 1420, pop(t, w(3, 'grapes') - 0.1), { size: 60, bg: C.oat }); pill(ctx, 'GRAPES', 790, 1420, pop(t, w(3, 'grapes')), { size: 60, bg: C.oat }); } });
  };
  S.eats = (ctx, t) => { // the rabbit curls round and eats the bunch straight from its bottom
    meadow(ctx, t, { skyT: '#cfe0d8', skyB: '#f2ead6', sx: 230, sy: 380 }); cam(ctx, t, CUT.eats, CUT.grass, { z0: 1.04, z1: 1.18, cy: 1120, dx: -40, punch: [w(4, 'eats'), w(4, 'bottom')] });
    const curl = EI(t, CUT.eats + 0.1, w(4, 'eats') + 0.2), got = EO(t, w(4, 'bottom') - 0.15, w(4, 'bottom') + 0.15);
    bunny(ctx, 690, 1330, 1.72, t, { curl, arrow: EO(t, w(4, 'straight') - 0.1, w(4, 'bottom') - 0.1), hold: got, chew: got > 0.5, mood: 'happy', seed: 4 });
    if (got < 1 && curl > 0.6) cluster(ctx, 690 - 245 * 1.72, 1330 - 105 * 1.72, 0.75 * (1 - got * 0.4), t, { glow: false });
    scr(ctx, () => { pill(ctx, 'NO PLATE NEEDED', 540, 330, pop(t, w(4, 'straight') - 0.1), { size: 84, bg: C.oat }); });
  };
  S.grass = (ctx, t) => { // grass is tough: the rabbit chews a long blade
    meadow(ctx, t, { skyT: '#bcd6c4', skyB: '#eef0d8', sun: false, gy: 1380 }); cam(ctx, t, CUT.grass, CUT.gut, { z0: 1.05, z1: 1.18, cy: 1000, punch: [w(5, 'tough')] });
    const pull = Math.sin(t * 7) * 6; bunny(ctx, 300, 1400, 1.6, t, { chew: true, seed: 5, headRot: -0.05 });
    const hx = 300 + 205 * 1.6 + 110 * 1.6, hy = 1400 - 325 * 1.6 + 50 * 1.6;
    line(ctx, [[hx - 20, hy], [hx + 90 + pull, hy - 240], [hx + 70 + pull, hy - 500]], 26, C.hill2); ctx.save(); ctx.globalAlpha = 0.6; line(ctx, [[hx - 10, hy - 5], [hx + 80 + pull, hy - 245], [hx + 62 + pull, hy - 480]], 4, C.hill1); ctx.restore();
    scr(ctx, () => { chip(ctx, 'TOUGH', 260, 640, pop(t, w(5, 'tough') - 0.1), { r: 150, fs: 0.38, bg: C.straw, rot: 0.1 }); pill(ctx, 'ALL FIBRE', 540, 330, pop(t, w(5, 'grass') - 0.1), { size: 88, bg: C.oat }); });
  };
  const RX = 500, RY = 1290, RS = 1.8; // cutaway rabbit placement
  function gutRabbit(ctx, t, o) { bunny(ctx, RX, RY, RS, t, { seed: 6, chew: o.chew, mood: o.mood }); at(ctx, RX, RY, RS, 0, () => cutaway(ctx, t, o.k ?? 1, o)); }
  S.gut = (ctx, t) => { // coarse bits rush through the colon and out as hard balls
    grad(ctx, '#e7dcc6', '#cbbd9f'); cam(ctx, t, CUT.gut, CUT.cecum, { z0: 1.0, z1: 1.06, cy: 1000, punch: [w(6, 'rush'), w(6, 'balls')] });
    const k = EO(t, CUT.gut, CUT.gut + 0.35);
    gutRabbit(ctx, t, { k, chew: true, parts: () => { const path = GUT.si.concat(GUT.col.slice(1)); for (let i = 0; i < 9; i++) { const u = ((t - CUT.gut) * 0.55 + i / 9) % 1; const [x, y] = along(path, u); at(ctx, x, y, 1, i + t * 3, () => fillRR(ctx, -14, -4, 28, 8, 4, C.pelD)); } } });
    const r = H.rng('out'); for (let i = 0; i < 6; i++) { const dt = (t - CUT.gut - 0.4 - i * 0.45); if (dt < 0) continue; const x = RX - 240 * RS - 10 - Math.min(dt, 0.4) * 160 - i * 6, y = RY - 115 * RS + Math.min(1, dt * 2.2) ** 2 * (115 * RS - 30); pellet(ctx, Math.max(95, x + r.range(-30, 30)), y, 30, i); }
    scr(ctx, () => { pill(ctx, 'COARSE BITS', 540, 330, pop(t, w(6, 'coarse') - 0.1), { size: 92, bg: C.pelL }); });
  };
  S.cecum = (ctx, t) => { // fine bits are sorted into the cecum
    grad(ctx, '#e7dcc6', '#cbbd9f'); cam(ctx, t, CUT.cecum, CUT.brew, { z0: 1.06, z1: 1.2, cy: 950, cx: 420, punch: [w(7, 'fine'), w(7, 'cecum')] });
    const hi = t > w(7, 'pouch') - 0.1;
    gutRabbit(ctx, t, { k: 1, chew: true, hiCec: hi && (Math.sin(t * 10) > -0.3), parts: () => {
      for (let i = 0; i < 7; i++) { const u = ((t - CUT.cecum) * 0.5 + i / 7) % 1; const [x, y] = along(GUT.si, u); circle(ctx, x, y, 6, C.leafD); }
      for (let i = 0; i < 16; i++) { const u = ((t - CUT.cecum) * 0.22 + i / 16) % 1; const [x, y] = along(GUT.cec, u); circle(ctx, x + Math.sin(i * 3 + t * 4) * 6, y, 7, i % 2 ? C.leaf : C.leafD); }
      for (let i = 0; i < 2; i++) { const u = ((t - CUT.cecum) * 0.4 + i / 2) % 1; const [x, y] = along(GUT.col, u); at(ctx, x, y, 1, t * 3, () => fillRR(ctx, -14, -4, 28, 8, 4, C.pelD)); } } });
    scr(ctx, () => { pill(ctx, 'FINE BITS', 540, 330, pop(t, w(7, 'fine') - 0.1) * (1 - ph(t, w(7, 'cecum') - 0.15, w(7, 'cecum') - 0.05)), { size: 92, bg: '#cfe0b8' }); pill(ctx, 'CECUM', 540, 330, pop(t, w(7, 'cecum') - 0.1), { size: 110, bg: C.tube, col: C.white });
      if (hi) { ctx.globalAlpha = Math.min(1, (t - w(7, 'pouch') + 0.1) * 4); line(ctx, [[700, 560], [500, 760]], 10, C.ink); poly(ctx, [[480, 780], [520, 735], [530, 790]], C.ink); ctx.globalAlpha = 1; } });
  };
  const BAC = (() => { const r = H.rng('bac'), o = []; for (let i = 0; i < 42; i++) o.push([r.range(60, 1020), r.range(450, 1700), r.range(0.7, 1.3), r.range(0, 6), r.int ? r.int(0, 2) : Math.floor(r.range(0, 3))]); return o; })();
  S.brew = (ctx, t) => { // inside the cecum: bacteria fermenting, bubbles rising like a brewery
    gutWall(ctx, t); cam(ctx, t, CUT.brew, CUT.night, { z0: 1.0, z1: 1.12, cy: 1050, punch: [w(8, 'billions'), w(8, 'brewery')] });
    const n = Math.floor(H.lerp(10, 42, EO(t, CUT.brew, w(8, 'bacteria') + 0.2)));
    for (let i = 0; i < 26; i++) { const r2 = H.rng('bub' + i), x = r2.range(40, 1040), u = ((t * (0.25 + r2.range(0, 0.25)) + r2.range(0, 1)) % 1); ctx.save(); ctx.globalAlpha = 0.8 * (1 - u); ctx.beginPath(); ctx.arc(x + Math.sin(t * 2 + i) * 20, 1800 - u * 1500, r2.range(8, 22), 0, TAU); ctx.lineWidth = 5; ctx.strokeStyle = C.bubble; ctx.stroke(); ctx.restore(); }
    for (let i = 0; i < 12; i++) { const r2 = H.rng('leafy' + i); at(ctx, r2.range(80, 1000), r2.range(500, 1650) + Math.sin(t + i) * 20, 1, t * 0.5 + i, () => { ell(ctx, 0, 0, 30, 14, 0, C.leaf); line(ctx, [[-26, 0], [26, 0]], 3, C.leafD); }); }
    BAC.slice(0, n).forEach(([x, y, s, p, c], i) => { const col = [C.bac1, C.bac2, C.bac3][c % 3]; at(ctx, x + Math.sin(t * 1.3 + p) * 24, y + Math.cos(t * 1.1 + p) * 18, s * (1 + 0.15 * pop(t, CUT.brew + i * 0.03)), p + Math.sin(t * 2 + p) * 0.4, () => {
      longShadow(ctx, (cc) => fillRR(ctx, -46, -20, 92, 40, 20, cc || col), 9); circle(ctx, -10, -4, 5, C.ink); circle(ctx, 10, -4, 5, C.ink); ctx.beginPath(); ctx.arc(0, 4, 9, 0.2, Math.PI - 0.2); ctx.lineWidth = 3.5; ctx.strokeStyle = C.ink; ctx.stroke(); }); });
    const bk = pop(t, w(8, 'brewery') - 0.15);
    scr(ctx, () => { pill(ctx, 'BILLIONS', 540, 330, pop(t, w(8, 'billions') - 0.1), { size: 110, bg: C.straw });
      if (bk > 0) at(ctx, 840, 650, bk, Math.sin(t * 3) * 0.06, () => { longShadow(ctx, (c) => { ctx.beginPath(); ctx.ellipse(0, 0, 120, 150, 0, 0, TAU); ctx.fillStyle = c || C.wood; ctx.fill(); }, 15); [-90, 0, 90].forEach((yy) => line(ctx, [[-118, yy], [118, yy]], 12, C.woodD)); ell(ctx, 0, -150, 110, 32, 0, '#fff6e0'); circle(ctx, -50, -175, 26, '#fff6e0'); circle(ctx, 40, -180, 30, '#fff6e0'); fillRR(ctx, 100, 40, 60, 26, 10, C.ink); }); });
  };
  S.night = (ctx, t) => { // night turns to early morning; out come the grapes
    const m = EI(t, w(9, 'early') - 0.3, w(9, 'morning') + 0.3);
    grad(ctx, mixC(C.plum, '#f0b48e', m), mixC(C.plumB, '#fbe2c4', m), -200, 1300);
    ctx.save(); ctx.globalAlpha = 1 - m; const r = H.rng('stars'); for (let i = 0; i < 50; i++) circle(ctx, r.range(0, 1080), r.range(0, 1100), r.range(2, 5), '#f6efd8'); ctx.restore();
    cam(ctx, t, CUT.night, CUT.half, { z0: 1.02, z1: 1.14, cy: 1150, punch: [w(9, 'night'), w(9, 'grapes')] });
    circle(ctx, 800, H.lerp(420, 900, m), 90, mixC(C.moon, '#ffd9a0', m)); if (m < 0.6) circle(ctx, 830, H.lerp(400, 880, m), 80, mixC(C.plum, '#f0b48e', m));
    for (let k = 0; k < 2; k++) { ctx.beginPath(); ctx.moveTo(-700, HH + 700); for (let x = -700; x <= W + 700; x += 40) ctx.lineTo(x, 1080 + k * 120 + Math.sin(x * 0.005 + k) * 50); ctx.lineTo(W + 700, HH + 700); ctx.closePath(); ctx.fillStyle = mixC(k ? '#2c3a2e' : '#3e5040', k ? C.hill3 : C.hill2, m); ctx.fill(); }
    ctx.beginPath(); ctx.ellipse(180, 1265, 200, 150, 0, Math.PI, TAU); ctx.fillStyle = mixC('#4a3a2c', '#8a6a4a', m); ctx.fill(); ctx.beginPath(); ctx.ellipse(180, 1265, 130, 95, 0, Math.PI, TAU); ctx.fillStyle = '#1f1a1a'; ctx.fill();
    const out = EO(t, w(9, 'out') - 0.1, w(9, 'grapes') + 0.1), curl = EI(t, w(9, 'out') - 0.2, w(9, 'grapes'));
    bunny(ctx, 600, 1320, 1.55, t, { curl, hold: curl > 0.9 ? out : 0, seed: 7 });
    if (out > 0 && curl < 0.9) cluster(ctx, 600 - 245 * 1.55, 1320 - 110 * 1.55, 0.6 * out, t, { glow: false });
    scr(ctx, () => { chip(ctx, m < 0.5 ? 'NIGHT' : 'DAWN', 230, 600, 0.9 + 0.1 * pop(t, m < 0.5 ? w(9, 'night') - 0.1 : w(9, 'morning') - 0.1), { r: 125, fs: 0.36, bg: m < 0.5 ? C.moon : C.straw }); pill(ctx, 'FRESH BATCH', 400, 330, pop(t, w(9, 'out') - 0.1), { size: 88, bg: C.cecL }); });
  };
  S.half = (ctx, t) => { // one cecotrope cut open: half food bits, half bacteria
    grad(ctx, '#e9e1cf', '#d6cbb3'); cam(ctx, t, CUT.half, CUT.prot, { z0: 1.0, z1: 1.1, cy: 1000, punch: [w(10, 'food'), w(10, 'bacteria')] });
    const sp = EO(t, CUT.half, CUT.half + 0.4) * 60, R = 330;
    [-1, 1].forEach((sd) => at(ctx, 540 + sd * sp, 1000, 1, 0, () => { ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R + 20, sd < 0 ? Math.PI / 2 : -Math.PI / 2, sd < 0 ? Math.PI * 1.5 : Math.PI / 2); ctx.closePath(); ctx.fillStyle = C.cecD; ctx.fill(); ctx.beginPath(); ctx.arc(0, 0, R, sd < 0 ? Math.PI / 2 : -Math.PI / 2, sd < 0 ? Math.PI * 1.5 : Math.PI / 2); ctx.closePath(); ctx.fillStyle = '#c9cf9f'; ctx.fill(); ctx.clip();
      const r = H.rng('half' + sd); for (let i = 0; i < 26; i++) { const x = sd * r.range(20, 300), y = r.range(-300, 300); if (sd < 0) at(ctx, x, y, 1, r.range(0, 6) + Math.sin(t + i) * 0.1, () => { ell(ctx, 0, 0, 34, 15, 0, C.leaf); line(ctx, [[-30, 0], [30, 0]], 3, C.leafD); });
        else at(ctx, x, y, 0.9, r.range(0, 6) + Math.sin(t * 2 + i) * 0.3, () => { fillRR(ctx, -34, -14, 68, 28, 14, [C.bac1, C.bac2, C.bac3][i % 3]); circle(ctx, -8, -2, 4, C.ink); circle(ctx, 8, -2, 4, C.ink); }); } ctx.restore(); }));
    scr(ctx, () => { pill(ctx, 'FOOD', 300, 1480, pop(t, w(10, 'food') - 0.15), { size: 76, bg: C.leaf, col: C.white }); pill(ctx, 'BACTERIA', 790, 1480, pop(t, w(10, 'bacteria') - 0.15), { size: 76, bg: C.bac3, col: C.white }); pill(ctx, '~50 / 50', 540, 330, pop(t, w(10, 'half', 1) - 0.1), { size: 104, bg: C.straw }); });
  };
  S.prot = (ctx, t) => { // mid-point reward: twice the protein, bar chart
    grad(ctx, '#f1e7d2', '#ddcfb2'); cam(ctx, t, CUT.prot, CUT.vit, { z0: 1.0, z1: 1.1, cy: 1100, punch: [w(11, 'twice'), w(11, 'protein')], pk: 0.08 });
    const by = 1360, bw = 280, k1 = EO(t, CUT.prot + 0.05, CUT.prot + 0.6), k2 = EO(t, w(11, 'twice') - 0.2, w(11, 'twice') + 0.45), sc = 20;
    line(ctx, [[90, by], [990, by]], 10, C.ink);
    at(ctx, 0, 0, 1, 0, () => { longShadow(ctx, (c) => fillRR(ctx, 150, by - 13 * sc * k1, bw, 13 * sc * k1, 24, c || C.pel), 14); longShadow(ctx, (c) => fillRR(ctx, 650, by - 29.5 * sc * k2, bw, Math.max(1, 29.5 * sc * k2), 24, c || C.cec), 14); });
    text(ctx, '~13%', 290, by - 13 * sc * k1 - 60, 84, C.ink); if (k2 > 0.05) text(ctx, '~30%', 790, by - 29.5 * sc * k2 - 60, 96, C.ink);
    for (let i = 0; i < 3; i++) pellet(ctx, 230 + i * 60, by + 70, 26, i); cluster(ctx, 790, by + 90, 0.75, t, { glow: false });
    scr(ctx, () => { stamp(ctx, '2X', 300, 760, pop(t, w(11, 'twice') - 0.05), C.terra, -0.12, 150); pill(ctx, 'PROTEIN', 300, 330, pop(t, w(11, 'protein') - 0.1), { size: 96, bg: C.straw }); });
  };
  S.vit = (ctx, t) => { // vitamins: B12 at an estimated 100x the need
    grad(ctx, '#d9e6dc', '#b9cfc0'); cam(ctx, t, CUT.vit, CUT.swal, { z0: 1.0, z1: 1.1, cy: 1050, punch: [w(12, 'hundred'), w(12, 'twelve')] });
    const n = Math.floor(H.lerp(1, 100, EO(t, w(12, 'estimated') - 0.1, w(12, 'times') + 0.1)));
    for (let i = 0; i < 100; i++) { const x = 160 + (i % 10) * 84, y = 650 + Math.floor(i / 10) * 84; if (i < n) at(ctx, x, y + Math.sin(t * 3 + i) * 3, 1, 0.6, () => { fillRR(ctx, -32, -14, 64, 28, 14, C.white); ctx.save(); ctx.beginPath(); ctx.roundRect(-32, -14, 64, 28, 14); ctx.clip(); ctx.fillStyle = C.terra; ctx.fillRect(0, -20, 40, 40); ctx.restore(); }); else circle(ctx, x, y, 6, 'rgba(42,34,48,0.15)'); }
    at(ctx, 540, 1560 - 120, 1, 0, () => { bunny(ctx, 0, 0, 0.6, t, { mood: 'proud', seed: 8, chew: true }); });
    scr(ctx, () => { chip(ctx, n + 'x', 860, 1460, 0.9 + 0.1 * pop(t, w(12, 'hundred') - 0.1), { r: 120, fs: 0.5, bg: C.straw }); pill(ctx, 'VITAMIN B12', 540, 330, pop(t, w(12, 'vitamins') - 0.1), { size: 92, bg: C.oat }); pill(ctx, 'EST. 100X ITS NEED', 540, 500, pop(t, w(12, 'estimated') - 0.1), { size: 60, bg: C.white }); });
  };
  S.swal = (ctx, t) => { // swallowed whole, no chewing
    meadow(ctx, t, { skyT: '#f0d1b0', skyB: '#f7ecd8', sx: 900, sy: 300 }); cam(ctx, t, CUT.swal, CUT.loop2, { z0: 1.04, z1: 1.18, cy: 1000, cx: 640, punch: [w(13, 'whole'), w(13, 'chewing')] });
    const g = EO(t, w(13, 'swallows') - 0.1, w(13, 'whole') + 0.2);
    bunny(ctx, 330, 1500, 2.0, t, { hold: 1 - g, mouth: g > 0.2 && g < 0.9 ? 'o' : null, mood: g > 0.95 ? 'proud' : 'happy', seed: 9, headRot: -0.1 });
    if (g > 0 && g < 1) { const hx = 330 + (205 + 120) * 2.0, hy = 1500 + (-325 + 62) * 2.0; cluster(ctx, H.lerp(hx, hx - 70, g), H.lerp(hy, hy + 10, g), 1.3 * (1 - g), t, { glow: false }); }
    scr(ctx, () => { const nk = pop(t, w(13, 'no') - 0.1); if (nk > 0) at(ctx, 250, 560, nk, -0.1, () => { longShadow(ctx, (c) => { ctx.beginPath(); ctx.arc(0, 0, 150, 0, TAU); ctx.fillStyle = c || C.white; ctx.fill(); }, 14); fillRR(ctx, -60, -50, 50, 80, 12, C.oatD); fillRR(ctx, 10, -50, 50, 80, 12, C.oatD); ctx.beginPath(); ctx.arc(0, 0, 130, 0, TAU); ctx.moveTo(-92, -92); ctx.lineTo(92, 92); ctx.lineWidth = 24; ctx.strokeStyle = C.terra; ctx.stroke(); });
      pill(ctx, 'NO CHEWING', 680, 330, nk, { size: 88, bg: C.oat }); });
  };
  S.loop2 = (ctx, t) => { // dinner digested a second time: the gut map with a loop arrow
    grad(ctx, '#e7dcc6', '#cbbd9f'); cam(ctx, t, CUT.loop2, CUT.bowl, { z0: 1.0, z1: 1.08, cy: 1000, punch: [w(13, 'second')] });
    gutRabbit(ctx, t, { k: 1, chew: false, mood: 'proud', parts: () => { const path = GUT.eso.concat([[100, -205]]); for (let i = 0; i < 2; i++) { const u = ((t - CUT.loop2) * 0.7 + i / 2) % 1; const [x, y] = along(path, u); cluster(ctx, x, y, 0.32, t, { glow: false }); } } });
    const a0 = -0.4, k = EO(t, CUT.loop2 + 0.1, w(13, 'second') + 0.2), cx = RX + 40, cy = RY - 520;
    ctx.beginPath(); ctx.arc(cx, cy, 330, a0, a0 - k * 5.3, true); ctx.lineWidth = 26; ctx.strokeStyle = C.terra; ctx.lineCap = 'round'; ctx.stroke();
    if (k > 0.1) { const ae = a0 - k * 5.3, ex = cx + Math.cos(ae) * 330, ey = cy + Math.sin(ae) * 330; at(ctx, ex, ey, 1, ae - Math.PI / 2 + Math.PI, () => poly(ctx, [[0, -40], [40, 20], [-40, 20]], C.terra)); }
    scr(ctx, () => { pill(ctx, 'ROUND 2', 540, 330, pop(t, w(13, 'second') - 0.1), { size: 110, bg: C.straw }); chip(ctx, '2', 860, 1500, pop(t, w(13, 'second')), { r: 90, bg: C.terra, col: C.white }); });
  };
  S.bowl = (ctx, t) => { // without them: a thin, sad rabbit beside a full bowl
    room(ctx, t, { wall: '#d9d2c6', wallD: '#c3baab', fy: 1260 }); cam(ctx, t, CUT.bowl, CUT.end, { z0: 1.04, z1: 1.14, cy: 1100, punch: [w(14, 'malnourished'), w(14, 'bowl')] });
    const th = EO(t, w(14, 'end') - 0.2, w(14, 'malnourished') + 0.3);
    bunny(ctx, 420, 1320, 1.45, t, { thin: th, mood: th > 0.3 ? 'sad' : 'huh', droop: th, seed: 10 });
    const bk = 0.85 + 0.15 * pop(t, w(14, 'full') - 0.1);
    at(ctx, 850, 1350, bk, 0, () => { ctx.beginPath(); ctx.moveTo(-170, -70); ctx.lineTo(170, -70); ctx.lineTo(130, 40); ctx.lineTo(-130, 40); ctx.closePath(); ctx.fillStyle = C.teal; ctx.fill(); ell(ctx, 0, -70, 170, 34, 0, C.tealD);
      const r = H.rng('hay'); for (let i = 0; i < 40; i++) { const x = r.range(-150, 150), y = -80 - r.range(0, 120) * (1 - Math.abs(x) / 200); line(ctx, [[x, y], [x + r.range(-40, 40), y - r.range(20, 60)]], 7, i % 2 ? C.straw : C.strawD); } });
    scr(ctx, () => { pill(ctx, 'NO SECONDS', 540, 330, pop(t, w(14, 'without') - 0.1) * (1 - ph(t, w(14, 'malnourished') - 0.15, w(14, 'malnourished') - 0.05)), { size: 92, bg: C.oat }); pill(ctx, 'MALNOURISHED', 540, 330, pop(t, w(14, 'malnourished') - 0.1), { size: 96, bg: C.terra, col: C.white }); pill(ctx, 'FULL BOWL', 850, 1080, pop(t, w(14, 'full') - 0.1), { size: 64, bg: C.straw }); });
  };
  S.end = (ctx, t) => { // you vs the rabbit at a table: would you eat dinner twice?
    room(ctx, t, { wall: '#f1d9bb', fy: 1180 }); cam(ctx, t, CUT.end, CUT.loop, { z0: 1.02, z1: 1.12, cy: 1050, punch: [w(15, 'twice'), w(15, 'that')] });
    person(ctx, 300, 1230, 1.0, t, { wide: t > w(15, 'twice') - 0.1, mouth: t > w(15, 'twice') - 0.1 ? 'o' : null, brow: t > w(15, 'twice') ? 8 : 0 });
    bunny(ctx, 800, 1190, 1.0, t, { hold: 1, chew: true, mood: 'proud', seed: 11, flip: true });
    fillRR(ctx, -100, 1180, 1280, 90, 20, C.woodD); fillRR(ctx, -100, 1170, 1280, 60, 20, C.wood); gfill(ctx, '#7e5a3a', '#5e432c', 1265);
    [[220, 1, 0], [420, 1, 1]].forEach(([x, , i]) => { ell(ctx, x, 1195, 95, 26, 0, '#f6f1e6'); ell(ctx, x, 1190, 70, 18, 0, '#e8dfcc'); ell(ctx, x, 1172, 48, 22, 0, C.leaf); ell(ctx, x - 18, 1165, 20, 12, 0.3, C.leafD); at(ctx, x + 22, 1166, 1, -0.4, () => poly(ctx, [[-30, -8], [30, 0], [-30, 8]], C.terra)); });
    ell(ctx, 790, 1195, 95, 26, 0, '#f6f1e6'); cluster(ctx, 790, 1160, 0.6, t, { glow: false });
    scr(ctx, () => { pill(ctx, 'EAT TWICE?', 540, 330, pop(t, w(15, 'dinner') - 0.1), { size: 110, bg: C.straw }); chip(ctx, 'YES', 400, 540, pop(t, w(15, 'worked') - 0.1), { r: 100, fs: 0.42, bg: C.sage, col: C.white }); chip(ctx, 'NO', 680, 540, pop(t, w(15, 'like') - 0.1), { r: 100, fs: 0.48, bg: C.terra, col: C.white }); });
  };
  S.loop = (ctx, t) => S.hook(ctx, t, false, t - CUT.loop);
  const mixC = (a, b, u) => { const m = H.mix(a, b, u); return `rgb(${m.map(Math.round).join(',')})`; };

  // ---------- captions ----------
  const NUM = { two: '2', twelve: 'B12', b: '', hundred: '100' };
  const GROUPS = [[6, 2, 5], [6], [3, 3], [3, 4], [3, 4], [1, 3], [4, 3, 3], [4, 3, 3, 3], [4, 2, 4], [2, 4, 4], [3, 2], [3, 6], [2, 3, 6], [4, 2, 3, 3], [2, 5, 5], [3, 5, 5]];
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
  const ORDER = [['hook', 0], ['two', CUT.two, 'whip'], ['hard', CUT.hard, 'cut'], ['soft', CUT.soft, 'puff', 540, 1000], ['eats', CUT.eats, 'whip'], ['grass', CUT.grass, 'cut'],
    ['gut', CUT.gut, 'puff', 500, 1000], ['cecum', CUT.cecum, 'cut'], ['brew', CUT.brew, 'puff', 420, 900], ['night', CUT.night, 'whip'], ['half', CUT.half, 'puff', 540, 1000],
    ['prot', CUT.prot, 'whip'], ['vit', CUT.vit, 'cut'], ['swal', CUT.swal, 'whip'], ['loop2', CUT.loop2, 'cut'], ['bowl', CUT.bowl, 'whip'], ['end', CUT.end, 'whip'], ['loop', CUT.loop, 'cut']];
  const HALF = { puff: 0.18, whip: 0.13, cut: 0 }; let GRN = null;
  function draw1(ctx, n, t) { ctx.save(); BASE = ctx.getTransform(); S[n](ctx, t); ctx.restore(); }
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + HALF[ORDER[i + 1][2]]) i++;
    const cur = ORDER[i], nx = ORDER[i + 1], draw = (n) => draw1(ctx, n, t);
    if (nx && nx[2] !== 'cut' && t >= nx[1] - HALF[nx[2]]) { const h = HALF[nx[2]], u = EI(t, nx[1] - h, nx[1] + h);
      if (nx[2] === 'whip') { [[cur[0], -u * W], [nx[0], (1 - u) * W]].forEach(([n, x]) => { ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W, HH); ctx.clip(); ctx.translate(x, 0); draw(n); ctx.restore(); }); }
      else { const x = nx[3] || 540, y = nx[4] || 900, r = u * 1450; draw(cur[0]); if (r > 1) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); draw(nx[0]); ctx.restore(); puffWipe(ctx, x, y, r, [C.hill1, C.straw]); } }
    } else draw(cur[0]);
    captions(ctx, t); H.vignette(ctx, Wd, Hd, 0.2, '42,34,48');
    if (!GRN || GRN.width !== Wd) { GRN = H.layer(Wd, Hd); const gc = GRN.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 7, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.abs(n) * (n > 0 ? 3 : 1.2); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GRN, 0, 0);
  }
  // ---------- sound: synthesized from the kit, modelled on the real sources (see sound.md) ----------
  function scoreSound(k) {
    const amb = (t, d, f, g, q = 0.7, color = 'pink') => k.noise(t, { dur: d, color, filter: 'bandpass', f, q, gain: g, a: Math.min(0.3, d * 0.2), bus: 'amb' });
    const munch = (t0, t1, g = 0.4) => { for (let tt = t0; tt < t1; tt += 0.13) k.noise(tt, { dur: 0.05, filter: 'bandpass', f: 2600, q: 1.5, gain: g, a: 0.003, minor: true }); };
    const plop = (t, g = 0.6) => { k.tone(t, { f: [[0, 300], [0.08, 140]], type: 'sine', dur: 0.12, gain: 0.7 * g, a: 0.003 }); k.noise(t, { dur: 0.04, filter: 'lowpass', f: 1200, gain: 0.4 * g, a: 0.002, minor: true }); };
    const squish = (t, g = 0.6) => { k.noise(t, { dur: 0.22, color: 'pink', filter: 'bandpass', f: [[0, 600], [0.22, 1800]], q: 3, gain: g, a: 0.01 }); k.tone(t + 0.02, { f: [[0, 220], [0.18, 420]], type: 'sine', dur: 0.2, gain: 0.25 * g, a: 0.01, minor: true }); };
    const bub = (t, g = 0.4) => k.tone(t, { f: [[0, 500], [0.07, 1100]], type: 'sine', dur: 0.09, gain: g, a: 0.003, minor: true });
    ORDER.slice(1).forEach(([, c, m]) => { if (m === 'whip') k.play('whoosh', c - 0.2, { dur: 0.42, gain: 0.35, top: 1500 }); else if (m === 'puff') k.play('whoosh', c - 0.22, { dur: 0.5, gain: 0.3, top: 800 }); else k.play('swish', c - 0.05, { dur: 0.14, gain: 0.25, minor: true }); });
    // hook: meadow air + birds, munching, a hand swipe on 'stop', a sad slide on 'sick'; the loop returns to it
    amb(0, CUT.two, 2400, 0.08); amb(CUT.loop, DURATION - CUT.loop, 2400, 0.08); munch(0.1, w(0, 'stop') - 0.1); munch(CUT.loop, DURATION);
    for (let i = 0; i < 3; i++) k.tone(0.4 + i * 0.9, { f: [[0, 3200], [0.08, 4200], [0.16, 3300]], type: 'sine', dur: 0.18, gain: 0.04, a: 0.01, minor: true, bus: 'amb' });
    k.play('impact', w(0, 'poop') - 0.05, { gain: 0.35 }); k.play('whoosh', w(0, 'stop') - 0.15, { dur: 0.3, gain: 0.5, top: 2000 }); k.play('slap', w(0, 'stop') + 0.05, { gain: 0.6 });
    k.tone(w(0, 'sick') - 0.05, { f: [[0, 520], [0.5, 260]], type: 'triangle', dur: 0.55, gain: 0.12, a: 0.02 }); k.play('pop', w(0, 'sick') - 0.1, { f: 360, gain: 0.6 });
    // two: signs pop
    k.play('pop', w(1, 'two') - 0.08, { f: 480, gain: 0.7 }); k.play('pop', w(1, 'kinds') - 0.08, { f: 620, gain: 0.7 });
    // hard: dry pellets clatter into the plastic tray, a 'nope' stamp
    for (let i = 0; i < 18; i++) { const tt = CUT.hard + (i + 4) * 0.06; if (tt < w(2, 'balls') + 0.3) k.play('tick', tt, { f: 1800 + (i % 4) * 300, gain: 0.5, minor: true }); }
    k.play('click', w(2, 'hard') - 0.05, { f: 1400, gain: 0.9 }); k.play('stamp', w(2, 'ignores') - 0.08, { gain: 0.9 }); for (let i = 0; i < 4; i++) k.play('tick', w(2, 'ignores') + 0.6 + i * 0.12, { f: 1500 - i * 100, gain: 0.45, minor: true }); k.tone(w(2, 'those') - 0.05, { f: [[0, 700], [0.2, 900]], type: 'sine', dur: 0.2, gain: 0.08, a: 0.01, minor: true });
    // soft: wet squish, sparkle on 'shiny', grapes slide in
    squish(w(3, 'soft') - 0.05, 0.9); k.play('sparkle', w(3, 'shiny') - 0.05, { gain: 0.35 }); k.play('whoosh', w(3, 'like') - 0.1, { dur: 0.35, gain: 0.3, top: 1200 }); k.play('pop', w(3, 'grapes') - 0.08, { f: 700, gain: 0.6 });
    // eats: fur rustle as it curls, a slurp + gulp on 'bottom'
    k.noise(CUT.eats + 0.15, { dur: 0.6, color: 'pink', filter: 'bandpass', f: 1500, q: 0.8, gain: 0.2, a: 0.1 }); squish(w(4, 'bottom') - 0.1, 1.0); plop(w(4, 'bottom') + 0.2, 0.9); munch(w(4, 'bottom') + 0.35, CUT.grass - 0.1, 0.3);
    // grass: tearing blade + munching, 'tough' thud
    k.noise(CUT.grass + 0.1, { dur: 0.25, filter: 'bandpass', f: [[0, 3000], [0.25, 1500]], q: 2, gain: 0.5, a: 0.005 }); munch(CUT.grass + 0.3, CUT.gut, 0.45); k.play('thud', w(5, 'tough') - 0.05, { f: 90, gain: 0.8 });
    // gut: gurgles; hard balls drop out with dry plops
    k.tone(CUT.gut + 0.1, { f: [[0, 120], [0.4, 180], [0.8, 110]], type: 'sine', dur: 0.9, gain: 0.08, a: 0.05 }); k.play('whoosh', w(6, 'rush') - 0.1, { dur: 0.5, gain: 0.35, top: 900 });
    for (let i = 0; i < 6; i++) { const tt = CUT.gut + 0.4 + i * 0.45 + 0.45; if (tt < CUT.cecum) k.play('tock', tt, { f: 700 + i * 40, gain: 0.7 }); }
    // cecum: sorting gurgle, pop on the name
    for (let i = 0; i < 6; i++) bub(CUT.cecum + 0.2 + i * 0.4, 0.25); k.play('pop', w(7, 'cecum') - 0.08, { f: 400, gain: 0.8 }); k.play('ding', w(7, 'pouch') - 0.05, { f: 'C6', gain: 0.15 });
    // brew: fermenting bubbles, a cork pop on 'brewery'
    amb(CUT.brew, CUT.night - CUT.brew, 700, 0.1); for (let tt = CUT.brew + 0.1; tt < CUT.night - 0.1; tt += 0.17) bub(tt + ((tt * 7) % 0.07), 0.3); k.play('pop', w(8, 'billions') - 0.08, { f: 520, gain: 0.7 });
    k.play('pop', w(8, 'brewery') - 0.1, { f: 900, gain: 1.0 }); k.noise(w(8, 'brewery'), { dur: 0.5, filter: 'highpass', f: 5000, gain: 0.12, a: 0.01, minor: true });
    // night: crickets, then a dawn bird; soft squish as the grapes come out
    for (let tt = CUT.night + 0.1; tt < w(9, 'early'); tt += 0.32) k.tone(tt, { f: 4400, type: 'sine', dur: 0.06, gain: 0.03, a: 0.005, minor: true, bus: 'amb' });
    k.tone(w(9, 'morning'), { f: [[0, 2800], [0.1, 3900], [0.2, 3000], [0.3, 3800]], type: 'sine', dur: 0.32, gain: 0.07, a: 0.01, minor: true }); squish(w(9, 'grapes') - 0.12, 0.9);
    // half: a knife slice, two pops
    k.noise(CUT.half + 0.05, { dur: 0.25, filter: 'bandpass', f: [[0, 5000], [0.25, 2500]], q: 3, gain: 0.4, a: 0.005 }); k.play('pop', w(10, 'food') - 0.12, { f: 480, gain: 0.6 }); k.play('pop', w(10, 'bacteria') - 0.12, { f: 650, gain: 0.6 });
    // prot (mid-point): bars rise, big stamp hit in the gap
    k.play('riser', CUT.prot - 0.1, { dur: 0.6, gain: 0.15 }); k.play('stamp', w(11, 'twice') - 0.05, { gain: 1.3 }); k.play('impact', w(11, 'twice') - 0.05, { gain: 0.6 }); k.play('pop', w(11, 'protein') - 0.08, { f: 560, gain: 0.6 });
    // vit: pills tick on as the counter runs
    for (let i = 0; i < 22; i++) k.play('tick', w(12, 'estimated') - 0.1 + i * ((w(12, 'times') + 0.2 - w(12, 'estimated')) / 22), { f: 2200 + i * 40, gain: 0.35, minor: true }); k.play('ding', w(12, 'twelve') - 0.05, { f: 'E6', gain: 0.25 }); k.play('pop', w(12, 'vitamins') - 0.08, { f: 520, gain: 0.6 });
    // swal: one big gulp, a buzzer on 'no chewing'
    k.tone(w(13, 'whole') - 0.15, { f: [[0, 260], [0.25, 90]], type: 'sine', dur: 0.3, gain: 0.6, a: 0.01 }); plop(w(13, 'whole') + 0.05, 1.0); k.play('buzz', w(13, 'chewing') - 0.1, { gain: 0.25 });
    // loop2: loop-arrow swoosh, ding on 'second'
    k.play('whoosh', CUT.loop2 + 0.1, { dur: 0.7, gain: 0.35, top: 1100 }); k.play('success', w(13, 'second') - 0.05, { gain: 0.18 });
    // bowl: sad slide; hay rustle on 'full bowl'
    k.tone(w(14, 'malnourished') - 0.05, { f: [[0, 440], [0.6, 220]], type: 'triangle', dur: 0.65, gain: 0.12, a: 0.02 }); k.noise(w(14, 'full') - 0.1, { dur: 0.4, color: 'pink', filter: 'bandpass', f: 3500, q: 1, gain: 0.35, a: 0.02 });
    // end: plate clink, pop for YES / NO
    k.play('tock', CUT.end + 0.1, { f: 1500, gain: 0.8 }); k.play('pop', w(15, 'dinner') - 0.1, { f: 520, gain: 0.7 }); k.play('pop', w(15, 'worked') - 0.1, { f: 620, gain: 0.7 }); k.play('pop', w(15, 'like') - 0.1, { f: 420, gain: 0.7 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.CUTS_ = CUT;
})();
