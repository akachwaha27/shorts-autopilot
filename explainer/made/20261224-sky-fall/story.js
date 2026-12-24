// ===== Flat-Vector Science (storm-and-rainforest dusk palette: slate storm blue, rain grey, deep canopy greens, river teal, mud umber, terracotta dress,
// muted airline blue seats, candle amber accents; serious faces; no neon), vertical 1080x1920:
// "How did a girl survive a 10,000-foot fall?" Juliane Koepcke and LANSA Flight 508 (24 Dec 1971: lightning, the plane broke up, she fell ~3,000 m strapped
// into a row of three seats, which experts think slowed her like a helicopter; broken collarbone, one sandal, a bag of sweets; she followed water downstream
// as her biologist father had taught her; after 9 days a boat and shelter, forest workers found her the next day; 92 aboard, the only survivor; later a
// biologist studying bats in Peru (Wikipedia, HowStuffWorks, BBC 2012)). Non-graphic: no bodies, no injuries drawn beyond a highlighted bone.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"', '700 40px "Caveat"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%:-=×,–')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":3.92,"t":"You fall ten thousand feet with no parachute. How do you survive?","w":[["you",0.25],["fall",0.46],["ten",0.74],["thousand",0.96],["feet",1.52],["with",1.8],["no",2.08],["parachute",2.22],["how",2.86],["do",3.07],["you",3.21],["survive",3.42]]},{"s":4.46,"e":8.99,"t":"On Christmas Eve, a seventeen-year-old did. And the fall wasn't the hardest part.","w":[["on",4.46],["christmas",4.61],["eve",5.25],["a",5.47],["seventeenyearold",5.54],["did",6.69],["and",6.91],["the",7.12],["fall",7.34],["wasnt",7.63],["the",7.99],["hardest",8.2],["part",8.7]]},{"s":9.16,"e":13.98,"t":"1971. Juliane Koepcke and her mom fly to her dad, over Peru.","w":[["1971",9.16],["juliane",9.58],["koepcke",10.32],["and",11.05],["her",11.36],["mom",11.68],["fly",11.99],["to",12.3],["her",12.51],["dad",12.83],["over",13.14],["peru",13.56]]},{"s":14.14,"e":16.55,"t":"Then lightning hits the plane. It breaks apart.","w":[["then",14.14],["lightning",14.39],["hits",14.96],["the",15.22],["plane",15.41],["it",15.73],["breaks",15.85],["apart",16.23]]},{"s":17.38,"e":20.37,"t":"Suddenly she's outside. Still buckled into her seat.","w":[["suddenly",17.38],["shes",17.95],["outside",18.23],["still",18.73],["buckled",19.09],["into",19.58],["her",19.87],["seat",20.08]]},{"s":21.0,"e":24.04,"t":"Her row of seats spins. Experts think that slowed her.","w":[["her",21.0],["row",21.21],["of",21.42],["seats",21.56],["spins",21.92],["experts",22.27],["think",22.77],["that",23.12],["slowed",23.4],["her",23.83]]},{"s":24.72,"e":28.63,"t":"She wakes on the jungle floor. Broken collarbone. One sandal.","w":[["she",24.72],["wakes",24.96],["on",25.36],["the",25.52],["jungle",25.76],["floor",26.24],["broken",26.64],["collarbone",27.12],["one",27.91],["sandal",28.15]]},{"s":29.29,"e":31.21,"t":"Her only food? A bag of sweets.","w":[["her",29.29],["only",29.54],["food",29.87],["a",30.2],["bag",30.29],["of",30.54],["sweets",30.71]]},{"s":31.37,"e":33.06,"t":"But she grew up in the rainforest.","w":[["but",31.37],["she",31.55],["grew",31.74],["up",31.99],["in",32.12],["the",32.24],["rainforest",32.43]]},{"s":33.58,"e":37.4,"t":"Her father's advice. Find water, and follow it downstream.","w":[["her",33.58],["fathers",33.83],["advice",34.41],["find",34.91],["water",35.24],["and",35.66],["follow",35.9],["it",36.4],["downstream",36.57]]},{"s":37.89,"e":39.98,"t":"She walks, and wades, for nine days.","w":[["she",37.89],["walks",38.12],["and",38.51],["wades",38.74],["for",39.13],["nine",39.36],["days",39.67]]},{"s":40.82,"e":42.6,"t":"Then she finds a boat, and a hut.","w":[["then",40.82],["she",41.11],["finds",41.34],["a",41.71],["boat",41.78],["and",42.08],["a",42.3],["hut",42.38]]},{"s":42.77,"e":44.69,"t":"Next day, forest workers find her.","w":[["next",42.77],["day",43.05],["forest",43.27],["workers",43.69],["find",44.19],["her",44.48]]},{"s":45.39,"e":49.73,"t":"Ninety-two people were aboard, including her mom. She was the only survivor.","w":[["ninetytwo",45.39],["people",46.03],["were",46.46],["aboard",46.74],["including",47.17],["her",47.81],["mom",48.02],["she",48.24],["was",48.45],["the",48.66],["only",48.88],["survivor",49.16]]},{"s":50.23,"e":54.0,"t":"Years later, she came back, to study bats in Peru's rainforest.","w":[["years",50.23],["later",50.61],["she",51.0],["came",51.23],["back",51.53],["to",51.84],["study",52.0],["bats",52.38],["in",52.69],["perus",52.84],["rainforest",53.23]]},{"s":54.78,"e":57.57,"t":"So, lost in the jungle, would you walk, or wait?","w":[["so",54.78],["lost",54.94],["in",55.26],["the",55.42],["jungle",55.66],["would",56.13],["you",56.53],["walk",56.77],["or",57.09],["wait",57.25]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.t }));
  const w = (i, word, n = 0) => { const xs = P[i].w.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = {
    cal: P[1].s - 0.12, teen: w(1, 'seventeenyearold') - 0.12, hard: w(1, 'and') - 0.1, cabin: P[2].s - 0.12, map: w(2, 'over') - 0.12,
    storm: P[3].s - 0.12, brk: w(3, 'it') - 0.1, out: P[4].s - 0.2, buckle: w(4, 'still') - 0.12, spin: P[5].s - 0.15, theory: w(5, 'experts') - 0.12,
    wake: P[6].s - 0.15, collar: w(6, 'broken') - 0.12, sandal: w(6, 'one') - 0.12, sweets: P[7].s - 0.15, grew: P[8].s - 0.08, dad: P[9].s - 0.15,
    stream: w(9, 'find') - 0.12, wade: P[10].s - 0.15, boat: P[11].s - 0.2, workers: P[12].s - 0.08, quiet: P[13].s - 0.25, bats: P[14].s - 0.2,
    end: P[15].s - 0.2, loop: DURATION - 0.55,
  };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, d = 0.28) => (t <= a ? 0 : H.ease.back(ph(t, a, a + d)));
  const C = {
    ink: '#24262e', white: '#ffffff', cream: '#f3ead8', paper: '#efe4cc', paperD: '#d9c9a8',
    stT: '#27324a', stB: '#56677f', cloud: '#7a889c', cloudD: '#536177', cloudL: '#a5b1c1', rain: 'rgba(210,222,235,0.35)',
    dayT: '#8fa6b8', dayB: '#d9d2bd', duskT: '#46506a', duskB: '#c99a7a',
    j1: '#203a2f', j2: '#2f4d3c', j3: '#41654b', j4: '#5d8159', j5: '#86a26f', leaf: '#a3b87e', trunk: '#5a4636', trunkD: '#43342a',
    soil: '#6b5440', soilD: '#54412f', river: '#5f8790', riverL: '#86aab0', riverD: '#476b74', mud: '#7a6249',
    seat: '#3f5f8a', seatD: '#2d466a', seatL: '#5a7aa6', head: '#e6dfcf', belt: '#c9b27a', buckle: '#d8dde3', metal: '#8c949e', metalD: '#666e78',
    skin: '#e8c3a0', skinD: '#c99b78', skin3: '#b98563', skin3D: '#94653f', hair: '#b48d55', hairD: '#8e6c3f', hairM: '#5b4334', hairG: '#8a8178',
    dress: '#b8684a', dressD: '#934f36', khaki: '#9a9064', khakiD: '#787048', shirt: '#d9d2bf', shirtD: '#b8b09a',
    mouth: '#8e4a4c', amber: '#f0b54a', flame: '#ffd98a', rust: '#a8493a', rustD: '#82372b',
    body: '#d9dde2', bodyD: '#aab2bc', win: '#3a4658', bolt: '#fff4c9', thatch: '#b59a62', thatchD: '#8f7748', wood: '#7a5c40', woodD: '#5e4530',
  };
  const rr = (ctx, x, y, a, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, a, h, r); };
  const fillRR = (ctx, x, y, a, h, r, col) => { rr(ctx, x, y, a, h, r); ctx.fillStyle = col; ctx.fill(); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const ell = (ctx, x, y, rx, ry, rot, col) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const poly = (ctx, pts, col) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const line = (ctx, pts, lw, col, cap = 'round') => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.stroke(); };
  const at = (ctx, x, y, s, r, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r || 0); if (Array.isArray(s)) ctx.scale(s[0], s[1]); else ctx.scale(s, s); fn(); ctx.restore(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(20,24,32,0.13)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, wt = 700, fam = 'Fredoka') => `${wt} ${size}px "${fam}"`;
  const text = (ctx, s, x, y, size, col, align = 'center', fam) => { ctx.save(); ctx.font = font(size, 700, fam); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size) => { ctx.save(); ctx.font = font(size); const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const pill = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; let size = o.size || 64; while (measure(ctx, s, size) + size * 1.2 > W - 80) size -= 2; const wd = measure(ctx, s, size) + size * 1.2, h = size * 1.6;
    x = H.clamp(x, wd / 2 + 40, W - wd / 2 - 40);
    at(ctx, x, y, k, o.rot || 0, () => { longShadow(ctx, (c) => fillRR(ctx, -wd / 2, -h / 2, wd, h, h / 2, c || o.bg || C.cream), 15); text(ctx, s, 0, 4, size, o.col || C.ink); }); };
  const chip = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; const r = o.r || 60; at(ctx, x, y, k, o.rot || 0, () => { circle(ctx, 6, 10, r, 'rgba(20,24,32,0.25)'); circle(ctx, 0, 0, r, o.bg || C.amber); text(ctx, String(s), 0, 4, r * (o.fs || 1.0), o.col || C.ink); }); };
  const cam = (ctx, t, a, b, o = {}) => { const u = EI(t, a, b); let z = H.lerp(o.z0 ?? 1.02, o.z1 ?? 1.1, u); (o.punch || []).forEach((p) => { z *= 1 + (o.pk || 0.05) * EO(t, p - 0.04, p + 0.14) * (1 - 0.7 * ph(t, p + 0.3, p + 1)); });
    const sh = o.shake ? o.shake(t) : 0; const cx = o.cx ?? 540, cy = o.cy ?? 900;
    ctx.translate(cx + H.lerp(0, o.dx || 0, u) + Math.sin(t * 1.3) * 9 + sh * Math.sin(t * 61), cy + H.lerp(0, o.dy || 0, u) + Math.cos(t * 1.1) * 8 + sh * Math.cos(t * 53)); ctx.rotate(Math.sin(t * 0.8) * 0.007 + (o.tilt || 0)); ctx.scale(z, z); ctx.translate(-cx, -cy); };
  const grad = (ctx, c0, c1, y0 = 0, y1 = HH) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, HH + 1400); };
  const gfill = (ctx, c0, c1, y0, y1 = HH + 700) => { const g = ctx.createLinearGradient(0, y0, 0, Math.min(y1, HH)); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-700, y0, W + 1400, y1 - y0); };
  let BASE = null; const scr = (ctx, fn) => { ctx.save(); ctx.setTransform(BASE); fn(); ctx.restore(); };

  // ---------- sky, storm, jungle ----------
  function puff(ctx, x, y, s, col, seed = 0) { const r = H.rng('pf' + seed); at(ctx, x, y, s, 0, () => { for (let i = 0; i < 6; i++) circle(ctx, r.range(-150, 150), r.range(-40, 30), r.range(60, 110), col); fillRR(ctx, -200, -10, 400, 90, 45, col); }); }
  const CL = (() => { const r = H.rng('clouds'), o = []; for (let i = 0; i < 26; i++) o.push([r.range(-200, 1280), r.range(0, 2200), r.range(0.6, 1.5), r.int(0, 2), r.range(0.6, 1.3)]); return o; })();
  function stormSky(ctx, t, o = {}) {
    grad(ctx, o.top || C.stT, o.bot || C.stB); const v = o.fall ?? 0;
    CL.forEach(([x, y0, s, c, sp], i) => { const y = ((y0 - t * v * 900 * sp) % 2400 + 2400) % 2400 - 250; puff(ctx, x + Math.sin(t * 0.3 + i) * 30, y, s * (o.cs || 1), [C.cloudD, C.cloud, C.cloudL][c], i); });
    if (v > 0) { ctx.save(); ctx.globalAlpha = 0.5; const r = H.rng('streak'); for (let i = 0; i < 34; i++) { const x = r.range(0, 1080), L = r.range(120, 320), y = ((r.range(0, 2400) - t * 2600) % 2400 + 2400) % 2400 - 300; line(ctx, [[x, y], [x, y + L]], r.range(3, 7), C.cloudL); } ctx.restore(); }
    if (o.rain !== false) { ctx.save(); const r = H.rng('rain'); for (let i = 0; i < 70; i++) { const x = r.range(-200, 1300), y = ((r.range(0, 2100) + t * 1900) % 2100) - 100; line(ctx, [[x, y], [x - 16, y + 60]], 3, C.rain); } ctx.restore(); }
  }
  function flash(ctx, t, t0, k = 0.7) { const u = ph(t, t0, t0 + 0.5); if (u <= 0 || u >= 1) return; const a = (u < 0.12 ? 1 : (1 - u)) * k * (0.7 + 0.3 * Math.sin(t * 70)); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#eef3ff'; ctx.fillRect(-700, -700, W + 1400, HH + 1400); ctx.restore(); }
  function bolt(ctx, x0, y0, x1, y1, t, t0, seed = 1) { const u = ph(t, t0, t0 + 0.35); if (u <= 0 || u >= 1) return; const r = H.rng('bolt' + seed), pts = [[x0, y0]]; for (let i = 1; i < 9; i++) { const f = i / 9; pts.push([H.lerp(x0, x1, f) + r.range(-60, 60), H.lerp(y0, y1, f)]); } pts.push([x1, y1]);
    ctx.save(); ctx.globalAlpha = 1 - u; line(ctx, pts, 34, 'rgba(255,244,201,0.35)'); line(ctx, pts, 12, C.bolt); ctx.restore(); }
  function canopy(ctx, t, y, col, s = 1, seed = 1) { const r = H.rng('can' + seed); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-700, HH + 700); for (let x = -700; x <= 1780; x += 120 * s) { const h = r.range(40, 150) * s; ctx.arc(x, y - h * 0.3 + Math.sin(t * 0.8 + x * 0.01) * 4, h, Math.PI, 0); } ctx.lineTo(1780, HH + 700); ctx.closePath(); ctx.fill(); }
  function trunks(ctx, t, n, y0, y1, col, seed = 2, wd = 40) { const r = H.rng('tr' + seed); for (let i = 0; i < n; i++) { const x = r.range(-60, 1140), ww = r.range(0.6, 1.4) * wd; fillRR(ctx, x - ww / 2, y0, ww, y1 - y0, ww / 2, col); } }
  function fern(ctx, x, y, s, t, col, rot = 0) { at(ctx, x, y, s, rot + Math.sin(t * 1.4 + x) * 0.05, () => { for (let i = -3; i <= 3; i++) { const a = i * 0.32 - Math.PI / 2; ctx.save(); ctx.rotate(a + Math.PI / 2); ell(ctx, 0, -120, 34, 130, 0, col); ctx.restore(); } }); }
  function leafFront(ctx, t, col = C.j1, seed = 3) { const r = H.rng('lf' + seed); for (let i = 0; i < 7; i++) { const x = r.pick([-60, 1140]) + r.range(-60, 60), y = r.range(200, 1800); at(ctx, x, y, r.range(0.8, 1.4), r.range(-1, 1) + Math.sin(t * 1.2 + i) * 0.06, () => { ell(ctx, 0, 0, 70, 190, 0, col); line(ctx, [[0, -170], [0, 170]], 5, 'rgba(0,0,0,0.18)'); }); } }
  function jungle(ctx, t, o = {}) {
    grad(ctx, o.top || '#6f8a7a', o.bot || '#b7c09a', -200, 1200);
    canopy(ctx, t, o.h1 ?? 520, C.j4, 1.2, 1); trunks(ctx, t, 8, 420, o.floor ?? 1500, C.trunkD, 3, 50); canopy(ctx, t, o.h2 ?? 380, C.j3, 1.4, 2);
    trunks(ctx, t, 5, 300, o.floor ?? 1500, C.trunk, 4, 80); canopy(ctx, t, o.h3 ?? 210, C.j2, 1.6, 3);
    // vines
    const r = H.rng('vine'); for (let i = 0; i < 6; i++) { const x = r.range(40, 1040), L = r.range(300, 700); const pts = []; for (let y = 0; y <= L; y += 30) pts.push([x + Math.sin(y * 0.01 + t * 0.9 + i) * 18, y + 80]); line(ctx, pts, 6, C.j1); }
    if (o.floor !== false) { gfill(ctx, o.f0 || C.soil, o.f1 || C.soilD, o.floor ?? 1500); for (let i = 0; i < 9; i++) fern(ctx, 60 + i * 125, (o.floor ?? 1500) + 30, 0.9, t, i % 2 ? C.j3 : C.j4); }
  }
  const BIRDS = (t, n = 3, y = 500) => (ctx) => { for (let i = 0; i < n; i++) { const x = ((t * 140 + i * 400) % 1500) - 200, yy = y + i * 60 + Math.sin(t * 3 + i) * 20, f = Math.sin(t * 14 + i) * 18; line(ctx, [[x - 26, yy - f], [x, yy], [x + 26, yy - f]], 6, C.j1); } };

  // ---------- seats + front-view person ----------
  const SW = 300;
  function seatBack(ctx, cx, empty = false) {
    fillRR(ctx, cx - 150, -610, 300, 640, 60, C.seat); fillRR(ctx, cx + 70, -600, 70, 620, 40, C.seatD);
    fillRR(ctx, cx - 112, -596, 224, 96, 30, C.head); if (empty) { fillRR(ctx, cx - 100, -470, 200, 360, 40, C.seatL); }
    fillRR(ctx, cx - 152, -60, 304, 120, 44, C.seatD);
  }
  function seatFront(ctx, cx, t, belt = true, grip = false) {
    [cx - 150, cx + 150].forEach((ax) => { fillRR(ctx, ax - 24, -190, 48, 170, 18, C.seatD); fillRR(ctx, ax - 28, -205, 56, 34, 16, C.seatL); });
    [-104, 104].forEach((dx) => { line(ctx, [[cx + dx, 60], [cx + dx * 1.2, 320]], 18, C.metal); }); line(ctx, [[cx - 125, 300], [cx + 125, 300]], 14, C.metalD);
    if (belt) { fillRR(ctx, cx - 130, -86, 260, 40, 14, C.belt); fillRR(ctx, cx - 40, -96, 80, 60, 12, C.buckle); fillRR(ctx, cx - 24, -80, 48, 28, 6, C.metalD); }
  }
  const armF = (sx, side, a1, a2, L1 = 120, L2 = 110) => { const ex = sx + side * Math.sin(a1) * L1, ey = -300 + Math.cos(a1) * L1; return [[sx, -300], [ex, ey], [ex + side * Math.sin(a2) * L2, ey + Math.cos(a2) * L2]]; };
  function personF(ctx, x, y, s, t, o = {}) { // origin: hips centre, front view
    const sd = o.seed || 0, skin = o.skin || C.skin, skinD = o.skinD || C.skinD, hairC = o.hairC || C.hair, dr = o.dress || C.dress, drD = o.dressD || C.dressD, wind = o.wind || 0;
    at(ctx, x, y, s, o.rot || 0, () => {
      const br = Math.sin(t * 2.2 + sd) * 4;
      // legs
      if (o.legs !== 'none') { const sw = (o.legs === 'dangle' ? 0.12 : 0.02); [[-1, 0], [1, 1]].forEach(([side, i]) => { const a = side * (0.05 + sw * Math.sin(t * 3.1 + i * 2 + sd)); const hx = side * 52, hy = 20, fx = hx + Math.sin(a) * 300, fy = hy + Math.cos(a) * 300;
        line(ctx, [[hx, hy], [fx, fy]], 60, skin); const sand = o.sandals ? o.sandals[i] : true; ell(ctx, fx + side * 6, fy + 18, 40, 24, 0, sand ? C.woodD : skin); if (sand) line(ctx, [[fx - 26, fy + 2], [fx + 26, fy + 2]], 10, C.rust); }); }
      // back hair
      if (o.hair !== 'short') { ell(ctx, 0, -430 + br, 116, 124, 0, hairC); fillRR(ctx, -122, -450 + br, 244, o.hairLen || 210, 70, hairC);
        if (wind > 0) for (let i = 0; i < 7; i++) { const bx = -100 + i * 33, L = (150 + (i % 3) * 40) * wind, pts = []; for (let k = 0; k <= 8; k++) { const u = k / 8; pts.push([bx + Math.sin(u * 5 + t * 18 + i) * 16 * u, -500 + br - u * L]); } line(ctx, pts, 34 - i % 2 * 6, hairC); } }
      // torso
      if (o.top === 'shirt') { fillRR(ctx, -104, -340 + br, 208, 330, 60, o.shirt || C.khaki); poly(ctx, [[-40, -340 + br], [0, -280 + br], [40, -340 + br]], o.collar || C.khakiD); [-250, -190, -130].forEach((yy) => circle(ctx, 0, yy + br, 6, o.collar || C.khakiD)); }
      else { fillRR(ctx, -100, -336 + br, 200, 300, 64, dr); poly(ctx, [[-108, -70], [-140, 80], [140, 80], [108, -70]], dr); fillRR(ctx, 50, -330 + br, 40, 300, 20, drD); poly(ctx, [[60, -70], [100, 80], [140, 80], [108, -70]], drD); }
      fillRR(ctx, -28, -372 + br, 56, 60, 14, skinD);
      // arms
      const aL = o.armL || [0.32 + Math.sin(t * 1.9 + sd) * 0.04, 0.12], aR = o.armR || [0.32 + Math.sin(t * 2.1 + sd) * 0.04, 0.12];
      [[-1, aL], [1, aR]].forEach(([side, a]) => { const pts = armF(side * 100, side, a[0], a[1]); pts.forEach((p) => (p[1] += br)); line(ctx, pts.slice(0, 2), 48, o.top === 'shirt' ? (o.shirt || C.khaki) : skin); line(ctx, pts.slice(1), 42, skin); circle(ctx, pts[2][0], pts[2][1], 28, skin);
        if (o.finger && side === 1) { at(ctx, pts[2][0], pts[2][1], 1, 0, () => fillRR(ctx, -10, -78, 20, 64, 10, skin)); } if (o.itemR && side === 1) at(ctx, pts[2][0], pts[2][1], 1, 0, () => o.itemR(ctx)); });
      if (o.overTorso) o.overTorso(ctx, br);
      // head
      at(ctx, 0, -450 + br + (o.headY || 0), 1, (o.tilt || 0) + Math.sin(t * 1.5 + sd) * 0.025, () => {
        ell(ctx, -88, 10, 17, 26, 0, skinD); ell(ctx, 88, 10, 17, 26, 0, skinD); ell(ctx, 0, 0, 92, 104, 0, skin);
        const lx = o.lookX ?? 0, ly = o.lookY ?? 0, blink = o.eyes === 'closed' || ((t + sd * 1.37 + 0.9) % 3.4 < 0.12), wide = o.wide;
        [-36, 36].forEach((ex) => { if (blink) line(ctx, [[ex - 14, 4], [ex + 14, 4]], 7, C.ink); else if (wide) { circle(ctx, ex, 0, 19, C.white); circle(ctx, ex + lx, ly, 9.5, C.ink); } else { circle(ctx, ex + lx * 0.6, ly * 0.6, 11, C.ink); circle(ctx, ex + 3 + lx * 0.6, -4 + ly * 0.6, 3.5, C.white); } });
        const bw = o.brow || 'calm', bc = o.hair === 'short' ? hairC : C.hairD; [-36, 36].forEach((bx, j) => { const tl = bw === 'sad' || bw === 'worry' ? (j ? 0.28 : -0.28) : bw === 'angry' ? (j ? -0.3 : 0.3) : 0; at(ctx, bx, -38 + (bw === 'up' || bw === 'worry' ? -8 : 0), 1, tl, () => line(ctx, [[-15, 0], [15, 0]], 8, bc)); });
        ell(ctx, 0, 26, 9, 7, 0, skinD); circle(ctx, -56, 40, 15, 'rgba(168,73,58,0.13)'); circle(ctx, 56, 40, 15, 'rgba(168,73,58,0.13)');
        const m = o.mouth || 'calm';
        if (m === 'shock') ell(ctx, 0, 64, 15, 21, 0, C.ink); else if (m === 'o') ell(ctx, 0, 62, 11, 14, 0, C.mouth);
        else if (m === 'smile') { ctx.beginPath(); ctx.arc(0, 46, 22, 0.35, Math.PI - 0.35); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; ctx.stroke(); }
        else if (m === 'tight') line(ctx, [[-14, 62], [14, 62]], 7, C.ink); else if (m === 'frown') { ctx.beginPath(); ctx.arc(0, 82, 18, Math.PI + 0.6, -0.6); ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke(); }
        else line(ctx, [[-18, 60], [18, 60]], 7, C.ink);
        if (o.glasses) { ctx.lineWidth = 6; ctx.strokeStyle = '#3b3530'; [-36, 36].forEach((ex) => { rr(ctx, ex - 28, -22, 56, 44, 14); ctx.stroke(); }); line(ctx, [[-8, -4], [8, -4]], 6, '#3b3530'); }
        // front hair
        if (o.hair === 'short') { ell(ctx, 0, -78, 96, 50, 0, hairC); ell(ctx, -78, -40, 26, 44, 0.2, hairC); ell(ctx, 78, -40, 26, 44, -0.2, hairC); }
        else { ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 96, 108, 0, 0, TAU); ctx.clip(); ell(ctx, -26, -84, 104, 52, -0.22, hairC); ell(ctx, 60, -78, 70, 44, 0.3, hairC); ctx.restore(); ell(ctx, -86, -10, 22, 70, 0.08, hairC); ell(ctx, 86, -10, 22, 70, -0.08, hairC); }
        if (o.beard) ell(ctx, 0, 70, 60, 40, 0, hairC);
        if (o.hat) { ell(ctx, 0, -86, 150, 30, 0, o.hat); fillRR(ctx, -84, -170, 168, 96, 40, o.hat); fillRR(ctx, -84, -110, 168, 18, 6, C.woodD); }
      });
    });
  }
  const JUL = { seed: 0.4, glasses: true }, JULX = { seed: 0.4 }; // with and without her glasses (she lost them in the fall)
  // the falling row: three seats, Juliane in the window seat (viewer's left), two empty seats attached to her left
  function seatRow(ctx, x, y, s, t, o = {}) { at(ctx, x, y, [s * (o.sx ?? 1), s], o.rot || 0, () => {
    [0, SW, 2 * SW].forEach((cx, i) => seatBack(ctx, cx, i > 0)); if (o.girl !== false) personF(ctx, 0, 0, 1, t, { ...JULX, legs: 'dangle', wide: true, mouth: o.mouth || 'tight', brow: 'worry', wind: o.wind ?? 1, armL: [0.42, 0.15], armR: [0.38, 0.12], ...(o.p || {}) });
    [0, SW, 2 * SW].forEach((cx, i) => seatFront(ctx, cx, t, true)); }); }

  // ---------- side-view person (feet at origin, faces +x) ----------
  const SH = { f: [34, -452], b: [-26, -458] }, L1 = 125, L2 = 115;
  const armPts = (sx, sy, a1, a2) => { const ex = sx + Math.sin(a1) * L1, ey = sy + Math.cos(a1) * L1; return [[sx, sy], [ex, ey], [ex + Math.sin(a2) * L2, ey + Math.cos(a2) * L2]]; };
  function person(ctx, x, y, s, t, o = {}) {
    const sd = o.seed || 0, tun = o.tun || C.dress, tunD = o.tunD || C.dressD, legC = o.legC || C.skin, legD = o.legD || C.skinD, skin = o.skin || C.skin, skinD = o.skinD || C.skinD, hairC = o.hairC || C.hair;
    at(ctx, x, y, [s * (o.flip ? -1 : 1), s], 0, () => {
      const br = Math.sin(t * 2.3 + sd) * 4, sit = o.pose === 'sit', by = (sit ? 120 : 0) + br * 0.5;
      if (!o.noShadow) ell(ctx, 10, 4, 150, 18, 0, 'rgba(20,24,32,0.18)');
      const legs = o.legs || (sit ? [[1.45, 0.05], [1.5, 0.1]] : o.walk != null ? (() => { const p = o.walk; return [[Math.sin(p) * 0.45, Math.sin(p) * 0.45 - Math.max(0, Math.cos(p)) * 0.5], [-Math.sin(p) * 0.45, -Math.sin(p) * 0.45 - Math.max(0, -Math.cos(p)) * 0.5]]; })() : [[0.06, -0.02], [-0.05, 0.02]]);
      legs.slice().reverse().forEach(([a, b], i) => { const hx = i ? 22 : -18, hy = -262 + by, kx = hx + Math.sin(a) * 140, ky = hy + Math.cos(a) * 140, fx = kx + Math.sin(b) * 130, fy = ky + Math.cos(b) * 130, d = i === 0;
        line(ctx, [[hx, hy], [kx, ky]], 56, d ? legD : legC); line(ctx, [[kx, ky], [fx, fy]], 50, d ? legD : legC); ell(ctx, fx + 22, fy + 4, 44, 20, 0, o.boot || C.woodD); });
      const aB = o.armB || [-0.12 + Math.sin(t * 1.9 + sd) * 0.04, -0.05], aF = o.armF || [0.14 + Math.sin(t * 2.1 + sd) * 0.04, 0.06];
      const drawArm = (sx, sy, a, col) => { const pts = armPts(sx, sy, a[0], a[1]); line(ctx, pts.slice(0, 2), 44, col); line(ctx, pts.slice(1), 40, o.sleeve ? col : skin); circle(ctx, pts[2][0], pts[2][1] + 4, 23, skin); return pts[2]; };
      if (o.hairLong) ell(ctx, -30, -540 + by, 62, 110, 0.1, hairC);
      const hb = drawArm(SH.b[0], SH.b[1] + by, aB, o.sleeve ? tunD : skinD); if (o.itemB) at(ctx, hb[0], hb[1], 1, 0, () => o.itemB(ctx));
      fillRR(ctx, -82, -486 + by, 164, 236, 54, tun); if (o.skirt) poly(ctx, [[-84, -280 + by], [-110, -170 + by], [110, -170 + by], [84, -280 + by]], tun); fillRR(ctx, 30, -480 + by, 40, 220, 20, tunD);
      fillRR(ctx, -20, -526 + by, 40, 40, 12, skinD);
      at(ctx, 8, -574 + by, 1, (o.tilt || 0) + Math.sin(t * 1.6 + sd) * 0.03, () => {
        ell(ctx, -44, 6, 14, 20, 0, skinD); ell(ctx, 0, 0, 64, 72, 0, skin);
        ell(ctx, -4, -46, 66, 36, -0.1, hairC); ell(ctx, -46, -14, 22, 36, 0.2, hairC);
        const lx = o.lookX ?? 3, ly = o.lookY ?? 0, blink = (t + sd * 0.83) % 3.3 < 0.12;
        [[16, -10], [46, -10]].forEach(([ex, ey]) => { if (blink) line(ctx, [[ex - 9, ey], [ex + 9, ey]], 6, C.ink); else if (o.wide) { circle(ctx, ex, ey, 14, C.white); circle(ctx, ex + lx, ey + ly, 7.5, C.ink); } else { circle(ctx, ex + lx * 0.6, ey + ly * 0.6, 8, C.ink); circle(ctx, ex + 2 + lx * 0.6, ey - 3 + ly * 0.6, 2.5, C.white); } });
        const bw = o.brow || 'calm'; [[16, -34], [46, -34]].forEach(([bx, byy], j) => { const tl = bw === 'worry' ? (j ? 0.25 : -0.25) : 0; at(ctx, bx, byy + (bw === 'up' || bw === 'worry' ? -6 : 0), 1, tl, () => line(ctx, [[-11, 0], [11, 0]], 6, C.hairD)); });
        ell(ctx, 60, 14, 13, 11, 0.2, skinD);
        const m = o.mouth || 'calm'; if (m === 'o') ell(ctx, 42, 46, 11, 14, 0, C.mouth); else if (m === 'smile') { ctx.beginPath(); ctx.arc(40, 34, 17, 0.25, Math.PI - 0.45); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; ctx.stroke(); } else line(ctx, [[30, 44], [52, 44]], 6, C.ink);
        if (o.glasses) { ctx.lineWidth = 5; ctx.strokeStyle = '#3b3530'; rr(ctx, 4, -26, 30, 30, 10); ctx.stroke(); rr(ctx, 36, -26, 26, 30, 10); ctx.stroke(); }
        if (o.hat) { ell(ctx, 0, -54, 120, 22, -0.05, o.hat); fillRR(ctx, -60, -120, 120, 72, 30, o.hat); fillRR(ctx, -60, -70, 120, 14, 4, C.woodD); }
      });
      const hf = drawArm(SH.f[0], SH.f[1] + by, aF, tun); if (o.itemF) at(ctx, hf[0], hf[1], 1, o.itemRot || 0, () => o.itemF(ctx));
    });
  }

  // ---------- props ----------
  function plane(ctx, x, y, s, t, o = {}) { // side view, four-engine turboprop, nose right
    const part = (fn) => fn();
    const body = () => {
      poly(ctx, [[-420, -50], [-640, -250], [-560, -250], [-460, -50]], C.bodyD); // fin
      fillRR(ctx, -560, -70, 1060, 140, 70, C.body); ell(ctx, 500, 6, 110, 64, 0, C.body); poly(ctx, [[-560, -60], [-680, -30], [-680, 0], [-560, 60]], C.body);
      fillRR(ctx, -660, -6, 1220, 22, 8, C.rust); for (let i = 0; i < 15; i++) fillRR(ctx, -440 + i * 58, -36, 26, 30, 10, C.win); fillRR(ctx, 520, -34, 60, 26, 10, C.win);
      poly(ctx, [[-680, -10], [-760, -30], [-760, 10], [-660, 20]], C.bodyD);
      [[-60, 34], [120, 44]].forEach(([nx, ny], i) => { fillRR(ctx, nx - 60, ny, 200, 54, 26, C.bodyD); const sp = t * 30 + i; ell(ctx, nx + 150, ny + 27, 10, 80 * Math.abs(Math.cos(sp)) + 8, 0, 'rgba(60,66,76,0.7)'); });
      poly(ctx, [[-200, 30], [260, 30], [200, 56], [-160, 56]], C.bodyD);
    };
    at(ctx, x, y, s, o.rot || 0, () => {
      if (!o.split) { body(); return; }
      const k = o.split, jag = [[40, -120], [10, -70], [60, -30], [20, 10], [70, 50], [30, 100]];
      // tail piece
      ctx.save(); ctx.translate(-k * 160, k * 90); ctx.rotate(-k * 0.35); ctx.beginPath(); ctx.moveTo(-900, -400); jag.forEach((p) => ctx.lineTo(p[0], p[1])); ctx.lineTo(30, 400); ctx.lineTo(-900, 400); ctx.closePath(); ctx.clip(); body(); ctx.restore();
      // nose piece
      ctx.save(); ctx.translate(k * 170, k * 40); ctx.rotate(k * 0.28); ctx.beginPath(); ctx.moveTo(900, -400); ctx.lineTo(40, -400); jag.forEach((p) => ctx.lineTo(p[0], p[1])); ctx.lineTo(30, 400); ctx.lineTo(900, 400); ctx.closePath(); ctx.clip(); body(); ctx.restore();
      const r = H.rng('debris'); for (let i = 0; i < 12; i++) { const a = r.range(0, TAU), d = k * r.range(80, 380); at(ctx, 40 + Math.cos(a) * d, Math.sin(a) * d, 1, t * r.range(-6, 6), () => fillRR(ctx, -14, -8, r.range(16, 40), 16, 4, i % 3 ? C.bodyD : C.body)); }
    });
  }
  const PERU = [[-80.3, -3.4], [-79.0, -5.0], [-78.4, -3.4], [-75.6, -1.5], [-75.2, -0.1], [-73.6, -1.3], [-72.5, -2.4], [-70.0, -2.7], [-69.95, -4.2], [-72.0, -5.2], [-73.7, -7.3], [-73.9, -7.6], [-72.4, -9.5], [-70.5, -9.5], [-70.6, -11.0], [-69.6, -10.9], [-68.7, -12.5], [-69.0, -15.4], [-69.4, -15.9], [-69.5, -17.5], [-70.4, -18.35], [-71.4, -17.7], [-73.3, -16.5], [-75.2, -15.4], [-76.3, -13.6], [-77.2, -12.1], [-78.2, -10.1], [-79.6, -7.6], [-81.3, -5.0]];
  const prj = ([lo, la]) => [540 + (lo + 74.6) * 72, 230 + (-la) * 72];
  function seatPlan(ctx, x, y, s, t, lit, kLit) { // 23 rows x 4 seats = 92
    at(ctx, x, y, s, 0, () => { fillRR(ctx, -230, -720, 460, 1440, 200, 'rgba(255,255,255,0.07)');
      for (let r = 0; r < 23; r++) for (let c = 0; c < 4; c++) { const sx = -150 + c * 80 + (c > 1 ? 60 : 0) - 30, sy = -640 + r * 58; const me = r === lit[0] && c === lit[1];
        fillRR(ctx, sx - 26, sy - 22, 52, 44, 12, me ? (kLit > 0 ? C.amber : '#6c7688') : '#6c7688'); if (me && kLit > 0) { ctx.save(); ctx.globalAlpha = 0.5 * kLit; circle(ctx, sx, sy, 60 * kLit + 10 * Math.sin(t * 4), C.amber); ctx.restore(); fillRR(ctx, sx - 26, sy - 22, 52, 44, 12, C.amber); } } }); }
  function canoe(ctx, x, y, s, rot = 0) { at(ctx, x, y, [s, s * 2.2], rot, () => { ctx.beginPath(); ctx.moveTo(-330, -40); ctx.quadraticCurveTo(0, 70, 330, -40); ctx.lineTo(300, -10); ctx.quadraticCurveTo(0, 40, -300, -10); ctx.closePath(); ctx.fillStyle = C.wood; ctx.fill(); ctx.beginPath(); ctx.moveTo(-330, -40); ctx.quadraticCurveTo(0, 70, 330, -40); ctx.quadraticCurveTo(0, 110, -330, -40); ctx.fillStyle = C.woodD; ctx.fill(); }); }
  function hut(ctx, x, y, s, t) { at(ctx, x, y, s, 0, () => { [-180, -60, 60, 180].forEach((px) => fillRR(ctx, px - 12, -120, 24, 200, 8, C.woodD)); fillRR(ctx, -220, -140, 440, 30, 8, C.wood); fillRR(ctx, -200, -330, 20, 200, 6, C.woodD); fillRR(ctx, 180, -330, 20, 200, 6, C.woodD);
    poly(ctx, [[-290, -300], [0, -520], [290, -300]], C.thatch); poly(ctx, [[0, -520], [290, -300], [120, -300]], C.thatchD); for (let i = 0; i < 9; i++) line(ctx, [[-250 + i * 62, -300], [-240 + i * 62, -280 + Math.sin(t * 2 + i) * 4]], 6, C.thatchD); }); }
  function bat(ctx, x, y, s, t, i) { const f = Math.sin(t * 16 + i * 1.7); at(ctx, x, y, s, 0, () => { ell(ctx, 0, 0, 16, 22, 0, '#2a2430'); poly(ctx, [[-8, -6], [-70, -30 - f * 30], [-50, 6], [-30, -2], [-12, 10]], '#2a2430'); poly(ctx, [[8, -6], [70, -30 - f * 30], [50, 6], [30, -2], [12, 10]], '#2a2430'); poly(ctx, [[-10, -18], [-6, -32], [-2, -18]], '#2a2430'); poly(ctx, [[10, -18], [6, -32], [2, -18]], '#2a2430'); }); }
  function water(ctx, t, y, col = C.river, colL = C.riverL, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-700, HH + 700); for (let x = -700; x <= 1780; x += 30) ctx.lineTo(x, y + Math.sin(x * 0.02 + t * 3) * 8); ctx.lineTo(1780, HH + 700); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 10; i++) { const xx = ((i * 230 + t * 60) % 1500) - 200; line(ctx, [[xx, y + 40 + (i % 3) * 50], [xx + 90, y + 40 + (i % 3) * 50]], 6, colL); } ctx.restore(); }

  // ---------- scenes ----------
  const S = {};
  const fallShake = (t) => 4;
  S.hook = (ctx, t, textOn = true, ct = t) => {
    stormSky(ctx, t, { fall: 1, cs: 1.1 }); flash(ctx, t, 2.9, 0.35);
    cam(ctx, ct, 0, CUT.cal, { z0: 1.2, z1: 1.32, cx: 470, cy: 900, punch: textOn ? [w(0, 'survive')] : [], shake: fallShake });
    seatRow(ctx, 470, 1150, 1.16, t, { rot: -0.08 + Math.sin(t * 1.3) * 0.06, mouth: t > w(0, 'how') ? 'shock' : 'tight' });
    if (textOn) scr(ctx, () => pill(ctx, 'SHE SURVIVED THIS', 540, 300, t < 1.6 ? 1 : 1 - ph(t, 1.6, 1.75), { size: 84, bg: C.amber }));
  };
  S.cal = (ctx, t) => {
    grad(ctx, '#3a4a5e', '#22303f'); cam(ctx, t, CUT.cal, CUT.teen, { z0: 1.0, z1: 1.08, cy: 900, punch: [w(1, 'eve')] });
    for (let i = 0; i < 7; i++) circle(ctx, 120 + i * 150, 300 + (i % 2) * 70, 16 + 6 * Math.sin(t * 3 + i), ['rgba(240,181,74,0.55)', 'rgba(168,73,58,0.5)', 'rgba(255,255,255,0.35)'][i % 3]);
    at(ctx, 540, 900, 1, Math.sin(t * 1.4) * 0.02, () => { longShadow(ctx, (c) => fillRR(ctx, -360, -440, 720, 860, 50, c || C.cream), 30); fillRR(ctx, -360, -440, 720, 220, 50, C.rust); fillRR(ctx, -360, -270, 720, 50, 0, C.rust);
      [-220, 220].forEach((rx) => { fillRR(ctx, rx - 18, -480, 36, 90, 18, C.metal); });
      text(ctx, 'DECEMBER', 0, -330, 100, C.cream); text(ctx, '24', 0, 60, 380, C.ink);
      const k = pop(t, w(1, 'eve') - 0.12); at(ctx, 250, 300, k, 0, () => { [[-30, 0, -0.5], [30, 0, 0.5]].forEach(([dx, dy, r]) => ell(ctx, dx, dy, 46, 22, r, C.j3)); circle(ctx, -8, -18, 14, C.rust); circle(ctx, 12, -14, 14, C.rust); }); });
  };
  S.teen = (ctx, t) => {
    grad(ctx, '#c9b79a', '#8f8a78'); cam(ctx, t, CUT.teen, CUT.hard, { z0: 1.02, z1: 1.1, cy: 1000 });
    for (let i = 0; i < 5; i++) fillRR(ctx, -100 + i * 260, 0, 120, HH, 0, 'rgba(255,255,255,0.08)');
    personF(ctx, 540, 1760, 1.75, t, { ...JUL, legs: 'none', mouth: 'smile', armL: [0.2, 0.05], armR: [0.2, 0.05] });
    scr(ctx, () => chip(ctx, '17', 860, 560, pop(t, w(1, 'seventeenyearold') - 0.05, 0.3), { r: 110, fs: 0.9, bg: C.amber }));
  };
  S.hard = (ctx, t) => {
    jungle(ctx, t, { top: '#22352c', bot: '#3f5a47', floor: 1520, f0: '#3d3226', f1: '#2c241c' }); cam(ctx, t, CUT.hard, CUT.cabin, { z0: 1.0, z1: 1.12, cy: 1300, punch: [w(1, 'hardest')] });
    ctx.save(); ctx.globalAlpha = 0.35; grad(ctx, 'rgba(10,20,16,0.2)', 'rgba(10,20,16,0.9)'); ctx.restore();
    personF(ctx, 540, 1270, 0.62, t, { ...JULX, legs: 'stand', wide: true, brow: 'worry', mouth: 'tight', armL: [0.15, 0.1], armR: [0.15, 0.1] });
    ctx.save(); const rh = H.rng('hrain'); for (let i = 0; i < 60; i++) { const x = rh.range(-100, 1180), y = ((rh.range(0, 2000) + t * 1500) % 2000) - 60; line(ctx, [[x, y], [x - 10, y + 50]], 3, 'rgba(200,215,205,0.3)'); } ctx.restore();
    leafFront(ctx, t, C.j1, 5);
    scr(ctx, () => pill(ctx, 'THE HARD PART?', 540, 330, pop(t, w(1, 'hardest') - 0.1), { size: 80, bg: C.cream }));
  };
  S.cabin = (ctx, t) => {
    const pan = EI(t, w(2, 'mom') - 0.35, w(2, 'mom') + 0.15);
    grad(ctx, '#d9d3c4', '#b5ad9b'); const tight = t < w(2, 'and') - 0.1; if (tight) cam(ctx, t, CUT.cabin, w(2, 'and'), { z0: 1.5, z1: 1.62, cx: 330, cy: 860 }); else cam(ctx, t, w(2, 'and') - 0.1, CUT.map, { z0: 1.02, z1: 1.08, cy: 1000, dx: 0 });
    ctx.save(); ctx.translate(-pan * 170, 0);
    // cabin wall + window
    fillRR(ctx, -400, 300, 2200, 1400, 0, '#e7e1d3'); at(ctx, 150, 640, 1, 0, () => { fillRR(ctx, -110, -150, 220, 300, 100, '#c9c1ad'); ctx.save(); rr(ctx, -86, -126, 172, 252, 86); ctx.clip(); grad(ctx, '#8ea0b3', '#cfd6dc', 500, 800); puff(ctx, -40 + ((t * 80) % 300), 620 - 640, 0.4, C.white, 2); ctx.restore(); });
    [0, SW].forEach((cx) => at(ctx, 320, 1320, 1.0, 0, () => seatBack(ctx, cx, false)));
    at(ctx, 320, 1320, 1, 0, () => { personF(ctx, 0, 0, 1, t, { ...JUL, legs: 'sit', lookX: 8, mouth: t > w(2, 'dad') ? 'smile' : 'calm' });
      at(ctx, SW, 0, 1.08, 0, () => personF(ctx, 0, -20, 1, t, { seed: 2.2, hairC: C.hairM, hairLen: 260, dress: '#6f7f6a', dressD: '#56634f', legs: 'sit', lookX: -8, mouth: 'smile', overTorso: (c, br) => { circle(c, -30, -300 + br, 9, C.cream); circle(c, 0, -292 + br, 9, C.cream); circle(c, 30, -300 + br, 9, C.cream); } }));
      [0, SW].forEach((cx) => seatFront(ctx, cx, t, true)); });
    ctx.restore();
    scr(ctx, () => { chip(ctx, '1971', 870, 600, pop(t, CUT.cabin + 0.1, 0.3), { r: 100, fs: 0.62, bg: C.amber });
      pill(ctx, 'JULIANE KOEPCKE', 540, 1720 - 1320, pop(t, w(2, 'juliane') - 0.1), { size: 72, bg: C.cream });
      const kd = pop(t, w(2, 'dad') - 0.12, 0.3); if (kd > 0) at(ctx, 820, 760, kd, 0.06, () => { longShadow(ctx, (c) => fillRR(ctx, -150, -180, 300, 340, 24, c || C.white), 18); ctx.save(); rr(ctx, -126, -156, 252, 250, 14); ctx.clip(); grad(ctx, '#9db39a', '#d7d2b4', 500, 900); personF(ctx, 0, 330, 0.62, t, { seed: 3.1, hair: 'short', hairC: C.hairG, glasses: true, top: 'shirt', legs: 'none', mouth: 'smile' }); ctx.restore(); text(ctx, 'DAD', 0, 130, 52, C.ink); }); });
  };
  S.map = (ctx, t) => {
    grad(ctx, '#7d9aa6', '#5d7a86'); cam(ctx, t, CUT.map, CUT.storm, { z0: 1.0, z1: 1.1, cy: 820 });
    longShadow(ctx, (c) => poly(ctx, PERU.map(prj), c || '#9aa889'), 24); poly(ctx, [[-60, -7.6], [-73.7, -7.3], [-73.9, -7.6], [-72.4, -9.5], [-70.5, -9.5], [-70.6, -11], [-69.6, -10.9], [-68.7, -12.5], [-60, -12.5]].map(prj), 'rgba(0,0,0,0)');
    // rainforest side tint (east of the Andes)
    ctx.save(); ctx.beginPath(); PERU.map(prj).forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.clip(); poly(ctx, [[-76.5, 0], [-75.5, -6], [-74.8, -10], [-72.5, -13.5], [-70, -15], [-60, -15], [-60, 0]].map(prj), C.j4); ctx.restore();
    const L = prj([-77.04, -12.05]), Pu = prj([-74.55, -8.38]); const u = EI(t, CUT.map + 0.05, CUT.storm + 0.1);
    ctx.save(); ctx.setLineDash([22, 18]); line(ctx, [L, Pu], 9, C.cream); ctx.restore();
    circle(ctx, L[0], L[1], 18, C.ink); circle(ctx, Pu[0], Pu[1], 18, C.ink); text(ctx, 'LIMA', L[0] - 30, L[1] + 60, 50, C.ink, 'right'); text(ctx, 'PUCALLPA', Pu[0] + 10, Pu[1] - 60, 50, C.ink, 'center');
    const px = H.lerp(L[0], Pu[0], 0.15 + 0.55 * u), py = H.lerp(L[1], Pu[1], 0.15 + 0.55 * u); plane(ctx, px, py, 0.24, t, { rot: Math.atan2(Pu[1] - L[1], Pu[0] - L[0]) });
    at(ctx, H.lerp(L[0], Pu[0], 0.72), H.lerp(L[1], Pu[1], 0.72) - 40, 0.7, 0, () => { puff(ctx, 0, 0, 1, C.cloudD, 7); });
    text(ctx, 'PERU', 360, 640, 110, 'rgba(36,38,46,0.75)');
    scr(ctx, () => pill(ctx, 'OVER THE RAINFOREST', 540, 1360, pop(t, w(2, 'peru') - 0.15), { size: 60, bg: C.cream }));
  };
  S.storm = (ctx, t) => {
    stormSky(ctx, t, { top: '#1d2638', bot: '#3d4a5f', cs: 1.3 }); const th = w(3, 'hits') - 0.08; flash(ctx, t, th, 0.75);
    cam(ctx, t, CUT.storm, CUT.brk, { z0: 1.0, z1: 1.12, cy: 950, punch: [th], pk: 0.08, shake: (tt) => (tt > th ? 8 * (1 - ph(tt, th, th + 0.6)) : 0) });
    plane(ctx, 560, 980 + Math.sin(t * 2) * 14, 0.62, t, { rot: -0.05 + Math.sin(t * 1.7) * 0.03 }); bolt(ctx, 760, -50, 620, 1010, t, th, 2);
    puff(ctx, 200 + Math.sin(t) * 40, 1360, 1.6, C.cloudD, 9); puff(ctx, 900, 560, 1.3, C.cloud, 11);
    scr(ctx, () => pill(ctx, 'LIGHTNING', 540, 330, pop(t, th), { size: 84, bg: C.bolt }));
  };
  S.brk = (ctx, t) => {
    stormSky(ctx, t, { top: '#1d2638', bot: '#3d4a5f', cs: 1.2, fall: 0.25 }); const tb = w(3, 'breaks') - 0.08;
    cam(ctx, t, CUT.brk, CUT.out, { z0: 1.06, z1: 1.0, cy: 950, punch: [tb], pk: 0.07, shake: (tt) => (tt > tb ? 6 * (1 - ph(tt, tb, tb + 0.8)) : 0) });
    plane(ctx, 540, 960, 0.9, t, { split: EO(t, tb, tb + 1.0) * 0.9 + 0.05, rot: 0.08 });
    puff(ctx, 860, 1420, 1.5, C.cloudD, 12);
  };
  S.out = (ctx, t) => {
    stormSky(ctx, t, { fall: 0.9, top: '#36445c', bot: '#71829a', cs: 0.9, rain: true }); flash(ctx, t, CUT.out + 0.05, 0.4);
    cam(ctx, t, CUT.out, CUT.buckle, { z0: 1.0, z1: 1.18, cx: 500, cy: 900, punch: [w(4, 'outside')], shake: fallShake });
    seatRow(ctx, 380, 1150, 0.9, t, { rot: 0.12 + Math.sin(t * 1.2) * 0.07, mouth: 'shock' });
  };
  S.buckle = (ctx, t) => {
    stormSky(ctx, t, { fall: 1, top: '#3c4b63', bot: '#7b8ca3', cs: 0.8 });
    cam(ctx, t, CUT.buckle, CUT.spin, { z0: 1.04, z1: 1.12, cy: 900, punch: [w(4, 'buckled')], shake: fallShake });
    at(ctx, 540, 1080, 2.6, -0.05 + Math.sin(t * 2) * 0.03, () => { fillRR(ctx, -200, -170, 400, 260, 60, C.dress); fillRR(ctx, 120, -170, 80, 260, 30, C.dressD); fillRR(ctx, -260, -90, 520, 70, 20, C.belt);
      fillRR(ctx, -84, -112, 168, 114, 22, C.buckle); fillRR(ctx, -52, -82, 104, 54, 10, C.metalD); circle(ctx, 0, -55, 10, C.buckle);
      [[-150, -46], [150, -46]].forEach(([hx, hy], i) => { ell(ctx, hx, hy, 52, 40, 0, C.skin); line(ctx, [[hx - 30 + i * 20, hy - 14], [hx - 10 + i * 20, hy + 20]], 6, C.skinD); }); });
    scr(ctx, () => pill(ctx, 'STILL BUCKLED IN', 540, 330, pop(t, w(4, 'buckled') - 0.1), { size: 80, bg: C.amber }));
  };
  S.spin = (ctx, t) => {
    stormSky(ctx, t, { fall: 0.7, top: '#46566e', bot: '#8a9aae', cs: 0.8, rain: false });
    cam(ctx, t, CUT.spin, CUT.theory, { z0: 1.0, z1: 1.08, cy: 900, punch: [w(5, 'spins')] });
    const a = (t - CUT.spin) * 5.2, cs = Math.cos(a);
    ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(540, 1100 - i * 260, 520, 80, 0, Math.PI * 0.1 + a, Math.PI * 0.9 + a); ctx.lineWidth = 10; ctx.strokeStyle = C.cloudL; ctx.stroke(); } ctx.restore();
    at(ctx, 540, 0, 1, 0, () => seatRow(ctx, -SW * 0.95 * cs, 1180, 0.95, t, { sx: cs, girl: cs > -0.2, rot: 0.05, mouth: 'shock' }));
    scr(ctx, () => pill(ctx, 'IT SPINS', 540, 330, pop(t, w(5, 'spins') - 0.1), { size: 84, bg: C.cream }));
  };
  S.theory = (ctx, t) => {
    grad(ctx, '#5d6f86', '#9eacbd'); cam(ctx, t, CUT.theory, CUT.wake, { z0: 1.0, z1: 1.08, cy: 960, punch: [w(5, 'slowed')] });
    // looking up from below: the row turns like a rotor
    const a = (t - CUT.theory) * 4.2; ctx.save(); ctx.globalAlpha = 0.25; circle(ctx, 540, 960, 560, C.white); ctx.restore();
    at(ctx, 540, 960, 1, a, () => { [-1, 0, 1].forEach((i) => { const x0 = i * 300; longShadow(ctx, (c) => { fillRR(ctx, x0 - 130, -150, 260, 270, 40, c || C.seat); }, 18);
        fillRR(ctx, x0 - 130, -170, 260, 70, 30, C.seatD); fillRR(ctx, x0 - 118, -160, 236, 40, 16, C.head); fillRR(ctx, x0 - 100, -70, 200, 170, 30, C.seatL); [-140, 140].forEach((d) => fillRR(ctx, x0 + d - 14, -90, 28, 200, 12, C.seatD)); });
      ell(ctx, -300, -20, 62, 56, 0, C.hair); ell(ctx, -300, 40, 80, 46, 0, C.dress);
      ctx.save(); ctx.lineWidth = 16; ctx.strokeStyle = C.cream; ctx.lineCap = 'round'; [0, Math.PI].forEach((o) => { ctx.beginPath(); ctx.arc(0, 0, 520, o + 0.2, o + 1.1); ctx.stroke(); const ex = Math.cos(o + 1.1) * 520, ey = Math.sin(o + 1.1) * 520, ta = o + 1.1 + Math.PI / 2; poly(ctx, [[ex + Math.cos(ta) * 40, ey + Math.sin(ta) * 40], [ex + Math.cos(ta + 2.3) * 34, ey + Math.sin(ta + 2.3) * 34], [ex + Math.cos(ta - 2.3) * 34, ey + Math.sin(ta - 2.3) * 34]], C.cream); }); ctx.restore(); });
    const ku = pop(t, w(5, 'slowed') - 0.15, 0.35); for (let i = 0; i < 5; i++) { const x = 180 + i * 180, y = 1560 - ((t * 300 + i * 90) % 300); ctx.save(); ctx.globalAlpha = ku * 0.9; line(ctx, [[x, y], [x, y - 140]], 18, C.cream); poly(ctx, [[x - 30, y - 130], [x, y - 180], [x + 30, y - 130]], C.cream); ctx.restore(); }
    scr(ctx, () => { pill(ctx, 'LIKE A HELICOPTER?', 540, 330, pop(t, w(5, 'experts') - 0.05), { size: 74, bg: C.amber }); pill(ctx, 'EXPERTS’ THEORY', 540, 480, pop(t, w(5, 'think') - 0.05), { size: 48, bg: C.cream }); });
  };
  S.wake = (ctx, t) => {
    gfill(ctx, '#4d4030', '#3b3125', -700); cam(ctx, t, CUT.wake, CUT.collar, { z0: 1.12, z1: 1.0, cy: 960, punch: [w(6, 'wakes')] });
    const r = H.rng('floor'); for (let i = 0; i < 70; i++) at(ctx, r.range(-100, 1180), r.range(-100, 2020), r.range(0.5, 1.3), r.range(0, TAU), () => { ell(ctx, 0, 0, 30, 70, 0, [C.j3, C.j4, '#8a6f45', '#6d5a3c'][i % 4]); });
    at(ctx, 980, 560, 1.2, 0.5, () => { [0, SW].forEach((cx) => seatBack(ctx, cx, true)); });
    const open = t > w(6, 'wakes') - 0.1, su = EO(t, w(6, 'wakes'), w(6, 'wakes') + 0.9); personF(ctx, 620, 1180, 0.85, t, { ...JULX, rot: H.lerp(-1.42, -0.42, su), legs: 'stand', eyes: open ? null : 'closed', wide: open, brow: 'worry', mouth: open ? 'o' : 'tight', armL: [H.lerp(0.6, 0.9, su), H.lerp(0.4, 1.4, su)], armR: [H.lerp(0.25, 2.3, su), H.lerp(0.1, 3.6, su)], lookX: open ? 5 : 0 });
    fern(ctx, 140, 1800, 1.4, t, C.j2); fern(ctx, 1000, 1760, 1.2, t, C.j3); fern(ctx, 80, 300, 1.2, t, C.j2, 2.8);
  };
  S.collar = (ctx, t) => {
    grad(ctx, '#3e5a46', '#26382d'); cam(ctx, t, CUT.collar, CUT.sandal, { z0: 1.04, z1: 1.12, cy: 1000, punch: [w(6, 'collarbone')] });
    personF(ctx, 540, 1750, 2.1, t, { ...JULX, legs: 'none', brow: 'worry', mouth: 'tight', armL: [0.1, 0.05], armR: [0.25, 0.1], lookX: -4,
      overTorso: (c, br) => { const k = EO(t, w(6, 'collarbone') - 0.2, w(6, 'collarbone') + 0.1); if (k <= 0) return; c.save(); c.globalAlpha = k; line(c, [[-120, -322 + br], [-50, -332 + br], [-10, -318 + br]], 20, C.amber); line(c, [[-70, -350 + br], [-58, -326 + br], [-74, -306 + br]], 8, C.rust); c.restore(); } });
    scr(ctx, () => pill(ctx, 'BROKEN COLLARBONE', 540, 330, pop(t, w(6, 'collarbone') - 0.1), { size: 74, bg: C.cream }));
  };
  S.sandal = (ctx, t) => {
    gfill(ctx, '#4d4030', '#3b3125', -700); cam(ctx, t, CUT.sandal, CUT.sweets, { z0: 1.02, z1: 1.1, cy: 1000 });
    const r = H.rng('floor2'); for (let i = 0; i < 50; i++) at(ctx, r.range(-100, 1180), r.range(-100, 2020), r.range(0.6, 1.4), r.range(0, TAU), () => ell(ctx, 0, 0, 30, 70, 0, [C.j3, C.j4, '#8a6f45', '#6d5a3c'][i % 4]));
    [[350, 0, true], [730, 1, false]].forEach(([x, i, sand]) => at(ctx, x, 1000 + Math.sin(t * 2 + i) * 6, 1.6, i ? 0.08 : -0.08, () => { fillRR(ctx, -60, -700, 120, 660, 60, C.skin);
      if (sand) ell(ctx, 0, 46, 118, 186, 0, C.wood); ell(ctx, 0, 20, 90, 150, 0, C.skin); for (let k = 0; k < 5; k++) circle(ctx, -52 + k * 26, 150 - Math.abs(k - 1) * 6, 16 - k * 1.4, C.skinD);
      if (sand) { line(ctx, [[-90, 40], [90, 40]], 30, C.belt); line(ctx, [[-90, 110], [90, 110]], 24, C.belt); line(ctx, [[0, -60], [0, 40]], 18, C.belt); } }));
    scr(ctx, () => { chip(ctx, '1', 350, 640, pop(t, w(6, 'sandal') - 0.15, 0.3), { r: 90, fs: 1.2 }); pill(ctx, 'ONE SANDAL', 540, 330, pop(t, w(6, 'sandal') - 0.1), { size: 80, bg: C.cream }); });
  };
  S.sweets = (ctx, t) => {
    jungle(ctx, t, { floor: 1600 }); cam(ctx, t, CUT.sweets, CUT.grew, { z0: 1.02, z1: 1.12, cy: 1000, punch: [w(7, 'sweets')] });
    ctx.save(); ctx.globalAlpha = 0.4; grad(ctx, 'rgba(20,30,25,0)', 'rgba(20,30,25,0.8)'); ctx.restore();
    at(ctx, 540, 1060, 1.5, Math.sin(t * 1.5) * 0.04, () => { line(ctx, [[160, 700], [40, 200]], 120, C.skin); ell(ctx, 30, 130, 120, 100, -0.3, C.skin);
      longShadow(ctx, (c) => { poly(ctx, [[-150, -260], [130, -260], [160, 120], [-170, 120]], c || C.paper); }, 18); poly(ctx, [[-150, -260], [130, -260], [120, -300], [-140, -300]], C.paperD); fillRR(ctx, -100, -160, 200, 110, 20, C.rust); text(ctx, 'SWEETS', 0, -105, 44, C.cream);
      for (let k = 0; k < 4; k++) circle(ctx, -100 + k * 60, 130 + (k % 2) * 30, 0, C.amber);
      [0, 1, 2].forEach((k) => at(ctx, -150 + k * 70, -330 - k * 10 + Math.sin(t * 3 + k) * 6, 1, k * 0.6, () => { ell(ctx, 0, 0, 30, 22, 0, [C.amber, C.rust, '#7aa0b8'][k]); poly(ctx, [[-28, 0], [-52, -16], [-52, 16]], [C.amber, C.rust, '#7aa0b8'][k]); poly(ctx, [[28, 0], [52, -16], [52, 16]], [C.amber, C.rust, '#7aa0b8'][k]); }));
      ell(ctx, -10, 180, 140, 60, 0.4, C.skin); });
    scr(ctx, () => pill(ctx, 'HER ONLY FOOD', 540, 330, pop(t, w(7, 'food') - 0.1), { size: 80, bg: C.amber }));
  };
  S.grew = (ctx, t) => {
    jungle(ctx, t, { top: '#9db39a', bot: '#d7d2b4', floor: 1500, h1: 640, h2: 520, h3: 380 }); cam(ctx, t, CUT.grew, CUT.dad, { z0: 1.0, z1: 1.08, cy: 1100 });
    hut(ctx, 780, 1420, 1.0, t);
    person(ctx, 330, 1520, 1.15, t, { seed: 3.1, tun: C.khaki, tunD: C.khakiD, legC: C.khakiD, legD: '#5d5638', sleeve: true, glasses: true, hairC: C.hairG, armF: [1.9, 2.4], lookY: -6, itemF: (c) => { fillRR(c, -10, -40, 50, 34, 10, '#2f3440'); } });
    person(ctx, 560, 1520, 0.78, t, { seed: 0.4, tun: C.dress, tunD: C.dressD, skirt: true, hairLong: true, armF: [2.2, 2.6], lookY: -8, mouth: 'smile', glasses: true });
    for (let i = 0; i < 3; i++) { const x = 560 + Math.sin(t * 1.3 + i * 2) * 260, y = 560 + Math.cos(t * 1.1 + i) * 60 + i * 60, f = Math.abs(Math.sin(t * 12 + i)); at(ctx, x, y, 1, 0, () => { ell(ctx, -18, 0, 22 * f + 4, 28, 0.3, [C.amber, '#6f9fc0', C.rust][i]); ell(ctx, 18, 0, 22 * f + 4, 28, -0.3, [C.amber, '#6f9fc0', C.rust][i]); }); }
    scr(ctx, () => pill(ctx, 'HER PARENTS: BIOLOGISTS', 540, 330, pop(t, CUT.grew + 0.12), { size: 60, bg: C.cream }));
  };
  S.dad = (ctx, t) => {
    grad(ctx, '#b4a685', '#7f735a'); cam(ctx, t, CUT.dad, CUT.stream, { z0: 1.02, z1: 1.1, cy: 1000, punch: [w(9, 'advice')] });
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + t * 0.1; line(ctx, [[540, 1000], [540 + Math.cos(a) * 1600, 1000 + Math.sin(a) * 1600]], 120, 'rgba(255,255,255,0.06)', 'butt'); }
    personF(ctx, 540, 1900, 1.75, t, { seed: 3.1, hair: 'short', hairC: C.hairG, glasses: true, top: 'shirt', legs: 'none', mouth: 'calm', brow: 'up', armL: [0.15, 0.05], armR: [2.7, 3.05], finger: true, lookX: 0 });
    scr(ctx, () => { pill(ctx, 'DAD’S ADVICE', 540, 330, pop(t, w(9, 'fathers') - 0.1), { size: 80, bg: C.cream }); });
  };
  S.stream = (ctx, t) => { // top-down jungle with a winding stream
    grad(ctx, C.j3, C.j2); cam(ctx, t, CUT.stream, CUT.wade, { z0: 1.06, z1: 1.0, cy: 960 });
    const r = H.rng('tops'); for (let i = 0; i < 90; i++) { const x = r.range(-80, 1160), y = r.range(-80, 2000); circle(ctx, x, y, r.range(50, 110), [C.j2, C.j4, C.j5, C.j1][i % 4]); }
    const path = []; for (let y = 120; y <= 1880; y += 20) path.push([540 + Math.sin(y * 0.004) * 260 + Math.sin(y * 0.011) * 70, y]);
    const kw = EO(t, w(9, 'water') - 0.2, w(9, 'water') + 0.3); line(ctx, path, 90, C.riverD); line(ctx, path, 60, C.river); ctx.save(); ctx.globalAlpha = kw; line(ctx, path, 22, C.riverL); ctx.restore();
    const ty = H.lerp(240, 1640, EI(t, w(9, 'follow') - 0.1, CUT.wade + 0.2)); const idx = Math.min(path.length - 1, Math.round((ty - 120) / 20)); const pt = path[idx];
    for (let i = 0; i < 6; i++) { const yy = 200 + (((t * 260) + i * 300) % 1700), j = Math.min(path.length - 1, Math.round((yy - 120) / 20)); ctx.save(); ctx.globalAlpha = 0.8 * ph(t, w(9, 'follow') - 0.2, w(9, 'follow') + 0.2); poly(ctx, [[path[j][0] - 22, path[j][1] - 20], [path[j][0] + 22, path[j][1] - 20], [path[j][0], path[j][1] + 20]], C.cream); ctx.restore(); }
    at(ctx, 760, 1820, 0.5, 0, () => hut(ctx, 0, 0, 1, t)); circle(ctx, pt[0], pt[1], 30, C.dress); circle(ctx, pt[0], pt[1] - 6, 18, C.hair);
    scr(ctx, () => { pill(ctx, 'FIND WATER', 540, 330, pop(t, w(9, 'water') - 0.12), { size: 80, bg: C.cream }); pill(ctx, 'FOLLOW IT DOWNSTREAM ↓', 540, 470, pop(t, w(9, 'downstream') - 0.12), { size: 58, bg: C.amber }); });
  };
  S.wade = (ctx, t) => {
    jungle(ctx, t, { floor: false, top: '#7c9483', bot: '#b9c1a0' }); cam(ctx, t, CUT.wade, CUT.boat, { z0: 1.0, z1: 1.08, cy: 1100, dx: -40 });
    water(ctx, t, 1240, C.riverD, C.riverL);
    person(ctx, 520, 1520, 1.25, t, { ...JULX, tun: C.dress, tunD: C.dressD, skirt: true, hairLong: true, walk: t * 4.2, armF: [0.5 + Math.sin(t * 4.2) * 0.3, 0.3], armB: [-0.4 - Math.sin(t * 4.2) * 0.3, -0.2], brow: 'worry', noShadow: true });
    water(ctx, t + 0.3, 1330, 'rgba(95,135,144,0.82)', C.riverL);
    for (let i = 0; i < 3; i++) { const u = ((t * 1.2 + i / 3) % 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.ellipse(560, 1340, 80 + u * 160, 16 + u * 30, 0, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = C.riverL; ctx.stroke(); ctx.restore(); }
    leafFront(ctx, t, C.j1, 8);
    scr(ctx, () => { const d = Math.max(1, Math.min(9, 1 + Math.floor(8 * EI(t, CUT.wade + 0.2, w(10, 'nine'))))); pill(ctx, 'DAY ' + d, 540, 330, 1, { size: 96, bg: d === 9 ? C.amber : C.cream }); });
  };
  S.boat = (ctx, t) => {
    jungle(ctx, t, { floor: 1330, f0: C.mud, f1: C.soil, top: '#8aa08d', bot: '#d1cba8' }); cam(ctx, t, CUT.boat, CUT.workers, { z0: 1.02, z1: 1.1, cy: 1200, punch: [w(11, 'boat'), w(11, 'hut')] });
    hut(ctx, 720, 1300, 1.05, t); water(ctx, t, 1440, C.river, C.riverL);
    const kb = EO(t, w(11, 'boat') - 0.15, w(11, 'boat') + 0.15); canoe(ctx, 360, 1400 + Math.sin(t * 2) * 6, 1.0, 0.04);
    person(ctx, 160, 1420, 0.55, t, { ...JULX, tun: C.dress, tunD: C.dressD, skirt: true, hairLong: true, wide: true, brow: 'up', mouth: 'o', noShadow: true });
    scr(ctx, () => { chip(ctx, 'DAY 9', 300, 1080, pop(t, CUT.boat + 0.1, 0.3), { r: 90, fs: 0.5 }); pill(ctx, 'A BOAT!', 300, 1180, kb, { size: 60, bg: C.amber }); pill(ctx, 'A HUT', 760, 640, pop(t, w(11, 'hut') - 0.1), { size: 60, bg: C.cream }); });
  };
  S.workers = (ctx, t) => {
    jungle(ctx, t, { floor: 1330, f0: C.mud, f1: C.soil, top: '#a9b8a0', bot: '#e3d6b0' }); cam(ctx, t, CUT.workers, CUT.quiet, { z0: 1.0, z1: 1.1, cy: 1200, punch: [w(12, 'find')] });
    hut(ctx, 820, 1300, 0.9, t); person(ctx, 720, 1320, 0.62, t, { ...JULX, pose: 'sit', tun: C.dress, tunD: C.dressD, skirt: true, hairLong: true, flip: true, lookX: 6, brow: 'up', mouth: t > w(12, 'find') ? 'smile' : 'o' });
    water(ctx, t, 1440, C.river, C.riverL); const ux = H.lerp(-200, 330, EO(t, CUT.workers, w(12, 'find'))); canoe(ctx, ux, 1430 + Math.sin(t * 2) * 5, 0.85, 0);
    [[ux - 140, 2.0], [ux + 120, 4.4]].forEach(([x, sd]) => person(ctx, x, 1400, 0.62, t, { seed: sd, pose: 'sit', tun: C.shirt, tunD: C.shirtD, sleeve: true, legC: C.khakiD, legD: '#5d5638', skin: C.skin3, skinD: C.skin3D, hairC: '#2b2420', hat: C.thatch, wide: t > w(12, 'workers'), brow: 'up', noShadow: true, armF: [1.6, 1.9] }));
    scr(ctx, () => pill(ctx, 'FOREST WORKERS', 540, 330, pop(t, w(12, 'forest') - 0.1), { size: 76, bg: C.cream }));
  };
  S.quiet = (ctx, t) => {
    grad(ctx, '#2b3242', '#1c222e'); cam(ctx, t, CUT.quiet, CUT.bats, { z0: 1.0, z1: 1.06, cy: 980 });
    const kl = EO(t, w(13, 'only') - 0.15, w(13, 'survivor')); seatPlan(ctx, 540, 1000, 1.0, t, [18, 3], kl);
    scr(ctx, () => { pill(ctx, t < w(13, 'she') - 0.1 ? '92 ON BOARD' : '1 SURVIVOR', 540, 300, 0.85 + 0.15 * pop(t, t < w(13, 'she') - 0.1 ? CUT.quiet + 0.1 : w(13, 'she') - 0.1, 0.3), { size: 84, bg: t < w(13, 'she') - 0.1 ? C.cream : C.amber }); });
  };
  S.bats = (ctx, t) => {
    jungle(ctx, t, { top: C.duskT, bot: C.duskB, floor: 1520 }); cam(ctx, t, CUT.bats, CUT.end, { z0: 1.0, z1: 1.1, cy: 1200, punch: [w(14, 'bats')] });
    circle(ctx, 860, 720, 100, 'rgba(255,226,180,0.5)');
    line(ctx, [[640, 760], [640, 1520]], 14, C.woodD); line(ctx, [[1040, 760], [1040, 1520]], 14, C.woodD); ctx.save(); ctx.globalAlpha = 0.35; for (let i = 0; i < 9; i++) line(ctx, [[640, 800 + i * 70], [1040, 800 + i * 70]], 3, C.cream); for (let i = 0; i < 7; i++) line(ctx, [[640 + i * 66, 800], [640 + i * 66, 1360]], 3, C.cream); ctx.restore();
    person(ctx, 380, 1540, 1.2, t, { seed: 0.9, tun: C.khaki, tunD: C.khakiD, legC: C.khakiD, legD: '#5d5638', sleeve: true, glasses: true, hairC: C.hairD, hairLong: true, hat: C.thatch, armF: [1.4, 1.0], lookY: -6, itemF: (c) => { fillRR(c, -10, -60, 80, 100, 8, C.cream); line(c, [[2, -36], [56, -36]], 4, 'rgba(36,38,46,0.5)'); line(c, [[2, -16], [56, -16]], 4, 'rgba(36,38,46,0.5)'); } });
    for (let i = 0; i < 6; i++) { const u = ((t - CUT.bats) * 0.35 + i / 6) % 1; bat(ctx, H.lerp(1200, -120, u), 470 + i * 48 + Math.sin(t * 2 + i) * 30, 0.9 + 0.4 * (i % 2), t, i); }
    scr(ctx, () => { pill(ctx, 'YEARS LATER', 540, 330, pop(t, CUT.bats + 0.1), { size: 70, bg: C.cream }); pill(ctx, 'BAT BIOLOGIST', 540, 480, pop(t, w(14, 'bats') - 0.1), { size: 70, bg: C.amber }); });
  };
  S.end = (ctx, t) => {
    jungle(ctx, t, { floor: 1500, top: '#5f7a6c', bot: '#a9b394' }); cam(ctx, t, CUT.end, CUT.loop, { z0: 1.0, z1: 1.12, cy: 1150, punch: [w(15, 'walk'), w(15, 'wait')] });
    // left: the stream heading off; right: the seat row in the wreck clearing
    ctx.save(); ctx.beginPath(); ctx.moveTo(-100, 1560); ctx.quadraticCurveTo(200, 1460, 120, 1500); ctx.lineTo(-100, 1520); ctx.restore();
    poly(ctx, [[-200, 1700], [80, 1520], [300, 1500], [330, 1520], [140, 1720]], C.river);
    at(ctx, 880, 1500, 0.42, -0.2, () => { [0, SW, 2 * SW].forEach((cx) => seatBack(ctx, cx, true)); [0, SW, 2 * SW].forEach((cx) => seatFront(ctx, cx, t, true)); });
    personF(ctx, 540, 1250, 0.78, t, { ...JULX, legs: 'stand', brow: 'worry', mouth: 'tight', lookX: Math.sin(t * 1.8) * 8, armL: [0.2, 0.1], armR: [0.2, 0.1] });
    scr(ctx, () => { const kw = pop(t, w(15, 'walk') - 0.12), kt = pop(t, w(15, 'wait') - 0.12);
      at(ctx, 250, 760, kw, -0.06, () => { longShadow(ctx, (c) => fillRR(ctx, -170, -70, 340, 140, 30, c || C.cream), 14); text(ctx, '← WALK', 0, 4, 76, C.ink); });
      at(ctx, 830, 760, kt, 0.06, () => { longShadow(ctx, (c) => fillRR(ctx, -170, -70, 340, 140, 30, c || C.amber), 14); text(ctx, 'WAIT →', 0, 4, 76, C.ink); });
      pill(ctx, 'WHAT WOULD YOU DO?', 540, 330, pop(t, CUT.end + 0.1), { size: 70, bg: C.cream }); });
  };
  S.loop = (ctx, t) => S.hook(ctx, t, false, t - CUT.loop);

  // ---------- captions ----------
  const NUM = { seventeenyearold: '17-YEAR-OLD', ninetytwo: '92', nine: '9', ten: '10,000', thousand: null, '1971': '1971' };
  // hand-set caption groups (word counts per phrase) so no group splits a unit
  const GROUPS = [[5, 3, 4], [3, 3, 3, 4], [1, 2, 4, 3, 2], [5, 3], [3, 2, 3], [5, 5], [3, 3, 2, 2], [3, 4], [4, 3], [3, 2, 4], [2, 2, 3], [5, 3], [2, 4], [4, 3, 5], [2, 3, 3, 3], [5, 5]];
  const CAPS = (() => { const out = []; P.forEach((p, pi) => { const tx = p.t.split(/\s+/); let j = 0; (GROUPS[pi] || [tx.length]).forEach((n) => { const g = []; for (let k = 0; k < n && j < tx.length; k++, j++) { let lab = tx[j].replace(/[.,:!?]/g, ''); const key = p.w[j][0]; if (key in NUM) lab = NUM[key]; if (lab) g.push([lab, p.w[j][1]]); }
      const nx = j < p.w.length ? p.w[j][1] : p.e + 0.25; if (g.length) out.push({ s: g[0][1], e: nx, grp: g }); }); }); return out; })();
  const CUTS = Object.values(CUT);
  function captions(ctx, t) {
    if (t < 1.72 || t >= CUT.loop) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c || !c.grp.length) return; const last = c.grp[c.grp.length - 1][1];
    if (CUTS.some((x) => x > last + 0.05 && t >= x)) return;
    const size = 88; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 110) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, 1580); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.flame : C.white; ctx.globalAlpha = on ? 1 : 0.6; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }
  // ---------- transitions: cloud/leaf puff wipes, whips, cuts ----------
  const ORDER = [['hook', 0], ['cal', CUT.cal, 'whip'], ['teen', CUT.teen, 'cut'], ['hard', CUT.hard, 'puff', 540, 1300], ['cabin', CUT.cabin, 'whip'], ['map', CUT.map, 'puff', 540, 900],
    ['storm', CUT.storm, 'cut'], ['brk', CUT.brk, 'cut'], ['out', CUT.out, 'puff', 540, 1000], ['buckle', CUT.buckle, 'cut'], ['spin', CUT.spin, 'whip'], ['theory', CUT.theory, 'cut'],
    ['wake', CUT.wake, 'puff', 560, 1000], ['collar', CUT.collar, 'cut'], ['sandal', CUT.sandal, 'cut'], ['sweets', CUT.sweets, 'whip'], ['grew', CUT.grew, 'puff', 540, 1100], ['dad', CUT.dad, 'whip'],
    ['stream', CUT.stream, 'cut'], ['wade', CUT.wade, 'puff', 540, 1300], ['boat', CUT.boat, 'whip'], ['workers', CUT.workers, 'cut'], ['quiet', CUT.quiet, 'puff', 540, 1000], ['bats', CUT.bats, 'puff', 540, 1100],
    ['end', CUT.end, 'whip'], ['loop', CUT.loop, 'cut']];
  const HALF = { puff: 0.18, whip: 0.13, cut: 0 }; let GRN = null;
  const SKYP = { out: 1, map: 1, theory: 1, spin: 1 };
  function draw1(ctx, n, t) { ctx.save(); BASE = ctx.getTransform(); S[n](ctx, t); ctx.restore(); }
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + HALF[ORDER[i + 1][2]]) i++;
    const cur = ORDER[i], nx = ORDER[i + 1], draw = (n) => draw1(ctx, n, t);
    if (nx && nx[2] !== 'cut' && t >= nx[1] - HALF[nx[2]]) { const h = HALF[nx[2]], u = EI(t, nx[1] - h, nx[1] + h);
      if (nx[2] === 'whip') { [[cur[0], -u * W], [nx[0], (1 - u) * W]].forEach(([n, x]) => { ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W, HH); ctx.clip(); ctx.translate(x, 0); draw(n); ctx.restore(); }); }
      else { const x = nx[3] || 540, y = nx[4] || 900, r = u * 1450, col = SKYP[nx[0]] ? [C.cloudL, C.cloud] : [C.j4, C.j3]; draw(cur[0]); if (r > 1) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); draw(nx[0]); ctx.restore();
        for (let j = 0; j < 16; j++) { const a = (j / 16) * TAU + u * 2; circle(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, 70 + (j % 3) * 30, col[j % 2]); } } }
    } else draw(cur[0]);
    captions(ctx, t); H.vignette(ctx, Wd, Hd, 0.22, '20,24,32');
    if (!GRN || GRN.width !== Wd) { GRN = H.layer(Wd, Hd); const gc = GRN.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 7, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.abs(n) * (n > 0 ? 3 : 1.2); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GRN, 0, 0);
  }
  // ---------- sound: synthesized from the kit, modelled on the real sources (see sound.md) ----------
  function scoreSound(k) {
    const pp = (t, f = 620, g = 0.4, minor = true) => k.play('pop', Math.max(0, t), { f, gain: g, minor });
    const wind = (t, d, g = 0.5, f0 = 500, f1 = 1400) => k.noise(t, { dur: d, color: 'pink', filter: 'bandpass', f: [[0, f0], [d * 0.5, f1], [d, f0]], q: 0.7, gain: 0.16 * g, a: Math.min(0.3, d * 0.2), bus: 'amb' });
    const rain = (t, d, g = 0.5) => k.noise(t, { dur: d, color: 'white', filter: 'highpass', f: 3500, gain: 0.05 * g, a: 0.3, bus: 'amb' });
    const thunder = (t, g = 0.6) => { k.noise(t, { dur: 0.08, filter: 'highpass', f: 2500, gain: 0.5 * g, a: 0.001 }); k.noise(t + 0.02, { dur: 2.2, color: 'brown', filter: 'lowpass', f: [[0, 900], [2.2, 120]], gain: 0.7 * g, a: 0.02, verb: 0.4 }); k.play('thud', t + 0.03, { f: 70, gain: 0.7 * g }); };
    const birds = (t, n = 3, g = 0.4) => { for (let i = 0; i < n; i++) { const tt = t + i * 0.31; k.tone(tt, { f: [[0, 2600 + i * 300], [0.08, 3800 + i * 200], [0.16, 2900]], type: 'sine', dur: 0.18, gain: 0.05 * g, a: 0.01, minor: true, bus: 'amb' }); } };
    const insects = (t, d, g = 0.4) => k.noise(t, { dur: d, filter: 'bandpass', f: 5200, q: 12, gain: 0.08 * g, a: 0.4, bus: 'amb' });
    const splash = (t, g = 0.5) => { k.noise(t, { dur: 0.3, color: 'pink', filter: 'bandpass', f: 900, q: 0.8, gain: 1.0 * g, a: 0.01 }); k.noise(t + 0.03, { dur: 0.3, filter: 'highpass', f: 2500, gain: 0.12 * g, a: 0.02, minor: true }); };
    const engine = (t, d, g = 0.5) => k.tone(t, { f: 92, type: 'sawtooth', dur: d, gain: 0.03 * g, a: 0.3, filter: 'lowpass', f2: 400, bus: 'amb' });
    ORDER.slice(1).forEach(([, c, m]) => { if (m === 'whip') k.play('whoosh', c - 0.2, { dur: 0.42, gain: 0.35, top: 1500 }); else if (m === 'puff') k.play('whoosh', c - 0.22, { dur: 0.5, gain: 0.3, top: 800 }); else k.play('swish', c - 0.05, { dur: 0.14, gain: 0.2, minor: true }); });
    // hook: falling air rush + rain + a distant thunder; loop returns to it
    wind(0, CUT.cal, 1.2, 700, 2200); rain(0, CUT.cal, 0.6); k.play('thud', 2.95, { f: 60, gain: 0.35 }); k.play('impact', w(0, 'survive') - 0.08, { gain: 0.25 });
    wind(CUT.loop, DURATION - CUT.loop, 1.2, 700, 2200);
    // calendar page + a sleigh-bell-like shimmer; teen chip
    k.play('paper', CUT.cal + 0.08, { dur: 0.3, gain: 0.35 }); k.play('ding', w(1, 'eve') - 0.05, { f: 'G5', gain: 0.18 }); pp(w(1, 'seventeenyearold') - 0.05, 560, 0.45, false);
    insects(CUT.hard, CUT.cabin - CUT.hard, 0.8); birds(CUT.hard + 0.3, 2, 0.5); k.play('thud', w(1, 'hardest') - 0.1, { f: 80, gain: 0.35 });
    // cabin: engine drone, chip, photo pop
    engine(CUT.cabin, CUT.storm - CUT.cabin + 0.3, 1); pp(CUT.cabin + 0.1, 520, 0.4, false); k.play('pop', w(2, 'juliane') - 0.1, { f: 600, gain: 0.35 }); k.play('paper', w(2, 'dad') - 0.15, { dur: 0.25, gain: 0.3 });
    pp(L_(), 0, 0); // placeholder no-op
    // storm: rain swells, lightning crack + thunder; break: metal tearing
    rain(CUT.storm, CUT.out - CUT.storm + 0.4, 1.2); wind(CUT.storm, 3.2, 0.8, 300, 900); thunder(w(3, 'hits') - 0.08, 0.8);
    const tb = w(3, 'breaks') - 0.08; k.noise(tb, { dur: 0.6, filter: 'bandpass', f: [[0, 1800], [0.6, 600]], q: 3, gain: 0.25, a: 0.01 }); k.play('impact', tb, { gain: 0.5 }); for (let i = 0; i < 4; i++) k.play('tock', tb + 0.15 + i * 0.13, { f: 900 - i * 120, gain: 0.25, minor: true });
    // outside: air rush; buckle click
    wind(CUT.out, CUT.spin - CUT.out, 1.3, 800, 2400); thunder(CUT.out + 0.05, 0.4); k.play('click', w(4, 'buckled') - 0.05, { f: 1500, gain: 2.2 }); k.play('tock', w(4, 'buckled') + 0.02, { f: 1200, gain: 1.6 }); k.noise(w(4, 'buckled') - 0.04, { dur: 0.12, filter: 'bandpass', f: 2600, q: 3, gain: 0.9, a: 0.002 }); k.play('thud', w(4, 'buckled'), { f: 160, gain: 0.5 });
    // spin: rotor-like whoop per turn
    const per = TAU / 5.2; for (let tt = CUT.spin; tt < CUT.wake - 0.3; tt += per / 2) k.noise(tt, { dur: per / 2, color: 'pink', filter: 'bandpass', f: [[0, 400], [per / 4, 1100], [per / 2, 400]], q: 1.2, gain: 0.12, a: per / 5, minor: true });
    k.play('riser', w(5, 'slowed') - 0.7, { dur: 0.6, gain: 0.14 });
    // wake: jungle morning, leaves rustle; collar + sandal
    birds(CUT.wake + 0.2, 4, 0.8); insects(CUT.wake, CUT.sweets - CUT.wake, 0.6); k.noise(w(6, 'wakes') - 0.05, { dur: 0.35, color: 'pink', filter: 'bandpass', f: 2200, q: 0.8, gain: 0.18 });
    k.play('stamp', w(6, 'collarbone') - 0.1, { gain: 0.9 }); k.play('pop', w(6, 'sandal') - 0.15, { f: 480, gain: 0.45 });
    // sweets: paper bag crinkle + candy wrappers
    for (let i = 0; i < 7; i++) k.noise(w(7, 'bag') - 0.2 + i * 0.06, { dur: 0.08, filter: 'bandpass', f: 3200, q: 0.8, gain: 0.9, a: 0.002 }); k.noise(w(7, 'bag') - 0.2, { dur: 0.45, color: 'pink', filter: 'bandpass', f: 2400, q: 0.7, gain: 0.35, a: 0.02 }); k.play('tick', w(7, 'sweets') - 0.05, { f: 5000, gain: 0.4 }); k.play('ding', w(7, 'sweets') + 0.1, { f: 'C6', gain: 0.12 });
    // grew up: birds, butterflies; dad: the rule
    birds(CUT.grew + 0.1, 3, 0.7); k.play('pop', w(9, 'fathers') - 0.1, { f: 520, gain: 0.5 }); k.play('thud', w(9, 'advice') - 0.05, { f: 110, gain: 0.3 });
    // stream: running water, arrows along it
    k.noise(CUT.stream, { dur: CUT.wade - CUT.stream + 0.3, color: 'pink', filter: 'bandpass', f: 1400, q: 0.5, gain: 0.1, a: 0.3, bus: 'amb' }); k.play('blip', w(9, 'downstream') - 0.1, { f: 'G5', type: 'sine', dur: 0.12, gain: 0.3 });
    // wading: a splash per step, day ticks
    for (let tt = CUT.wade + 0.1; tt < CUT.boat - 0.2; tt += Math.PI / 4.2) splash(tt, 0.6); for (let d = 1; d <= 8; d++) k.play('tick', CUT.wade + 0.2 + (w(10, 'nine') - CUT.wade - 0.2) * d / 8, { gain: 0.3, minor: true }); k.play('ding', w(10, 'nine'), { f: 'E5', gain: 0.18 });
    // boat + hut: wood knock, reveal; workers: paddles
    k.play('tock', w(11, 'boat') - 0.05, { f: 300, gain: 1.8 }); k.play('thud', w(11, 'boat') - 0.05, { f: 140, gain: 0.7 }); k.play('success', w(11, 'hut') + 0.05, { gain: 0.15 });
    for (let i = 0; i < 4; i++) splash(CUT.workers + 0.15 + i * 0.45, 0.45); k.play('pop', w(12, 'find') - 0.05, { f: 640, gain: 0.4 });
    // quiet: rain-soft room, one warm tone on 'only'
    k.noise(CUT.quiet, { dur: CUT.bats - CUT.quiet, color: 'pink', filter: 'lowpass', f: 500, gain: 0.05, a: 0.5, bus: 'amb' }); k.play('ding', w(13, 'only') - 0.1, { f: 'A5', gain: 0.5 });
    // bats: dusk insects, soft wing flutters
    insects(CUT.bats, CUT.end - CUT.bats, 0.7); for (let i = 0; i < 6; i++) k.noise(CUT.bats + 0.4 + i * 0.5, { dur: 0.12, color: 'pink', filter: 'bandpass', f: 700, q: 2, gain: 0.12, a: 0.02, minor: true }); k.play('pop', w(14, 'bats') - 0.1, { f: 560, gain: 0.4 });
    // end: two signs pop
    birds(CUT.end + 0.1, 2, 0.5); k.play('pop', w(15, 'walk') - 0.12, { f: 520, gain: 1.3 }); k.play('pop', w(15, 'wait') - 0.12, { f: 700, gain: 1.3 }); k.play('thud', w(15, 'walk') - 0.12, { f: 200, gain: 0.4 }); k.play('thud', w(15, 'wait') - 0.12, { f: 230, gain: 0.4 });
  }
  function L_() { return 0; }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.CUTS_ = CUT;
})();
