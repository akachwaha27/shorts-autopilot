// ===== Flat-Vector Science (misty Naga-hills palette: grey-blue dawn sky, sage and moss ridges, earth brown, faded slate court, khaki; serious, no neon), vertical 1080x1920:
// "How did a tennis court become a front line?" Battle of the Tennis Court, Kohima, April-May 1944
// (Kohima Museum: ~1,500 defenders vs ~15,000 of the Japanese 31st Division; Wikipedia/Forces News: grenades across the DC's tennis court,
// Grant tank onto the court 13 May 1944; CWGC/Wikipedia: court now marked by white concrete lines in Kohima War Cemetery) =====
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"', '700 40px "Kalam"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%:')); } catch (e) { /* render anyway */ }
  // ---------- BEATS: phrases.json from the Kokoro voiceover ----------
  const P = [{"s":0.25,"e":3.77,"t":"In 1944, two armies fought across a tennis court.","w":[["in",0.25],["1944",0.43],["two",0.79],["armies",1.06],["fought",1.6],["across",2.15],["a",2.69],["tennis",2.78],["court",3.32]]},{"s":4.3,"e":5.79,"t":"Kohima, northeast India.","w":[["kohima",4.3],["northeast",4.75],["india",5.42]]},{"s":6.07,"e":10.35,"t":"Some 15,000 Japanese troops came to take the road into India.","w":[["some",6.07],["15000",6.42],["japanese",6.86],["troops",7.56],["came",8.08],["to",8.43],["take",8.6],["the",8.95],["road",9.21],["into",9.56],["india",9.91]]},{"s":10.59,"e":12.88,"t":"About 1,500 defenders blocked it.","w":[["about",10.59],["1500",11.01],["defenders",11.35],["blocked",12.12],["it",12.71]]},{"s":13.7,"e":14.83,"t":"And the front line?","w":[["and",13.7],["the",13.92],["front",14.15],["line",14.53]]},{"s":15.45,"e":17.23,"t":"A British official's tennis court.","w":[["a",15.45],["british",15.52],["officials",15.96],["tennis",16.53],["court",16.92]]},{"s":17.59,"e":19.31,"t":"One army on each baseline.","w":[["one",17.59],["army",17.83],["on",18.16],["each",18.32],["baseline",18.65]]},{"s":19.46,"e":21.73,"t":"Barely 24 meters apart.","w":[["barely",19.46],["24",20.18],["meters",20.42],["apart",21.14]]},{"s":22.05,"e":23.71,"t":"Grenades flew across it.","w":[["grenades",22.05],["flew",22.71],["across",23.05],["it",23.55]]},{"s":24.02,"e":26.81,"t":"One soldier compared it to a snowball fight.","w":[["one",24.02],["soldier",24.25],["compared",24.79],["it",25.42],["to",25.57],["a",25.73],["snowball",25.8],["fight",26.42]]},{"s":27.57,"e":28.89,"t":"Weeks of stalemate.","w":[["weeks",27.57],["of",27.98],["stalemate",28.15]]},{"s":29.2,"e":32.87,"t":"On May 13th, a tank was hauled up the hill, onto the court.","w":[["on",29.2],["may",29.36],["13th",29.61],["a",29.95],["tank",30.03],["was",30.37],["hauled",30.62],["up",31.12],["the",31.29],["hill",31.54],["onto",31.87],["the",32.21],["court",32.46]]},{"s":33.04,"e":35.83,"t":"The line broke. And the march on India stalled.","w":[["the",33.04],["line",33.26],["broke",33.56],["and",33.94],["the",34.17],["march",34.39],["on",34.77],["india",34.92],["stalled",35.3]]},{"s":36.12,"e":40.5,"t":"Today its lines are marked in white concrete, inside a war cemetery.","w":[["today",36.12],["its",36.52],["lines",36.76],["are",37.15],["marked",37.39],["in",37.87],["white",38.03],["concrete",38.43],["inside",39.07],["a",39.54],["war",39.62],["cemetery",39.86]]},{"s":40.83,"e":44.11,"t":"Can you name a stranger battlefield than a tennis court?","w":[["can",40.83],["you",41.04],["name",41.25],["a",41.54],["stranger",41.61],["battlefield",42.18],["than",42.97],["a",43.26],["tennis",43.33],["court",43.76]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.t }));
  const w = (i, word, n = 0) => { const xs = P[i].w.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 0.85).toFixed(2);
  const CUT = { map: 4.05, q: 13.3, court: 15.15, nades: 21.9, diary: 23.87, weeks: 27.25, tank: 29.05, broke: 32.95, today: 35.97, end: 40.66 };

  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, end) => H.ease.back(ph(t, a, a + 0.3)) * (end == null ? 1 : 1 - ph(t, end, end + 0.25));
  const C = {
    ink: '#24303a', white: '#ffffff', cream: '#f3eee2', paper: '#efe6d0', paperD: '#d9cbab', yellow: '#f2cf5b', gold: '#d9a93f',
    sky0: '#8fa6b8', sky1: '#dfe3df', mist: 'rgba(232,236,234,0.55)', dusk0: '#6f8296', dusk1: '#c9c4b5',
    ridge0: '#7f9681', ridge1: '#647d69', ridge2: '#4d6554', moss: '#6e8a5a', mossD: '#58714a', grass: '#7d9a62', grassD: '#66814f',
    earth: '#8a6b4e', earthD: '#6e5440', earthL: '#a88a68', mud: '#7a6650',
    court: '#5f7a78', courtD: '#4e6765', line: '#e9ece4', bag: '#b9a37c', bagD: '#9b8661', bagL: '#cdb995',
    khaki: '#8b8a5c', khakiD: '#6f6e48', olive: '#5d6a43', oliveD: '#4a5535', oliveL: '#76855a', steel: '#4b5457', steelD: '#363d40',
    red: '#a8463a', redD: '#86362c', roof: '#7b4f3c', wall: '#d8cdb6', wallD: '#b9ab90', smoke: 'rgba(214,214,206,0.85)',
    grenade: '#3b4630', stone: '#e6e2d6', stoneD: '#c4bfae', flower: '#b8604f',
    jap: '#8d7c55', brit: '#6f7a4c',
  };
  const rr = (ctx, x, y, w_, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w_, h, r); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const ell = (ctx, x, y, rx, ry, rot, col) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const poly = (ctx, pts, col) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(25,35,40,0.14)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, wt = 700, fam = 'Fredoka') => `${wt} ${size}px "${fam}"`;
  const text = (ctx, s, x, y, size, col, wt = 700, align = 'center', fam) => { ctx.save(); ctx.font = font(size, wt, fam); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size, wt = 700, fam) => { ctx.save(); ctx.font = font(size, wt, fam); const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const fitText = (ctx, s, x, y, size, maxW, col, wt = 700) => { const m = measure(ctx, s, size, wt); text(ctx, s, x, y, m > maxW ? size * maxW / m : size, col, wt); };
  const outlined = (ctx, s, x, y, size, col, maxW = W - 100) => { ctx.save(); ctx.font = font(size); const m = ctx.measureText(s).width, k = Math.min(1, maxW / m); ctx.translate(x, y); ctx.scale(k, k); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.2; ctx.strokeStyle = C.ink; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
  const pill = (ctx, s, x, y, o = {}) => {
    const k = o.k ?? 1; if (k <= 0.01) return;
    const size = o.size || 60, padX = size * 0.6, h = size * 1.6;
    const wd = Math.min(measure(ctx, s, size) + padX * 2, W - 80);
    x = H.clamp(x, wd / 2 + 40, W - wd / 2 - 40);
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(k, k);
    longShadow(ctx, (c) => { ctx.fillStyle = c || o.bg || C.cream; rr(ctx, -wd / 2, -h / 2, wd, h, o.square ? 18 : h / 2); ctx.fill(); }, o.sh ?? 15);
    fitText(ctx, s, 0, 4, size, wd - padX * 1.2, o.col || C.ink);
    ctx.restore();
  };
  const sky = (ctx, c0, c1) => { const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, HH + 800); };
  const cam = (ctx, t, o) => {
    const u = EI(t, o.a, o.b); let z = (o.base ?? 1.06) * H.lerp(o.z0 ?? 1, o.z1 ?? 1.06, u);
    (o.punch || []).forEach((tp) => { z *= 1 + 0.045 * H.ease.out(ph(t, tp - 0.05, tp + 0.2)) * (1 - 0.6 * ph(t, tp + 0.4, tp + 1.2)); });
    const cx = o.cx ?? 540, cy = o.cy ?? 900;
    const dx = H.lerp(0, o.dx || 0, u) + Math.sin(t * 0.9) * 12, dy = H.lerp(0, o.dy || 0, u) + Math.cos(t * 0.67) * 10;
    ctx.translate(cx + dx, cy + dy); ctx.rotate(Math.sin(t * 0.4) * 0.004); ctx.scale(z, z); ctx.translate(-cx, -cy);
  };
  function stamp(ctx, s, x, y, k, rot = -0.12, col = C.red, size = 92) {
    if (k <= 0.01) return; const sc = 1 + 1.4 * (1 - H.clamp(k)); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.globalAlpha = H.clamp(k * 1.6);
    const wd = measure(ctx, s, size) + 70; ctx.fillStyle = 'rgba(243,238,226,0.9)'; rr(ctx, -wd / 2, -size * 0.75, wd, size * 1.5, 20); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.stroke();
    text(ctx, s, 0, 6, size, col); ctx.restore();
  }
  function mistBands(ctx, t, y0, seed, n = 4, a = 0.5) {
    const r = H.rng(seed);
    for (let i = 0; i < n; i++) { const sp = r.range(8, 20), bx = ((r.range(0, 1500) + t * sp) % 1700) - 300, by = y0 + r.range(-80, 120), s = r.range(0.8, 1.4);
      ctx.globalAlpha = a; ell(ctx, bx, by, 260 * s, 34 * s, 0, '#e7ebe8'); ell(ctx, bx + 160 * s, by - 14, 160 * s, 26 * s, 0, '#e7ebe8'); ctx.globalAlpha = 1; }
  }
  // layered Naga hills
  function hills(ctx, t, y0, seed, cols = [C.ridge0, C.ridge1, C.ridge2]) {
    cols.forEach((c, k) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-300, HH + 300);
      for (let x = -300; x <= W + 300; x += 40) { const y = y0 + k * 70 - 110 * Math.abs(Math.sin(x * 0.0042 + seed + k * 1.7)) - 40 * Math.sin(x * 0.013 + k) ; ctx.lineTo(x + Math.sin(t * 0.2 + k) * 6 * (k + 1), y); }
      ctx.lineTo(W + 300, HH + 300); ctx.closePath(); ctx.fill();
    });
  }
  function pine(ctx, x, y, s, col, t) { const sw = Math.sin(t * 1.3 + x * 0.01) * 4 * s; poly(ctx, [[x + sw, y - 150 * s], [x - 46 * s, y], [x + 46 * s, y]], col); poly(ctx, [[x + sw * 0.7, y - 200 * s], [x - 34 * s, y - 70 * s], [x + 34 * s, y - 70 * s]], col); ctx.fillStyle = C.earthD; ctx.fillRect(x - 6 * s, y, 12 * s, 24 * s); }

  // ---------- the court in perspective ----------
  // Ground point (x metres across, z metres along the court from the near baseline) -> screen.
  const CL = 23.77, CW = 10.97, SW = 8.23;
  function makeProj(o) { // o: {hc, d, f, hy, cx}
    return (x, z, y = 0) => { const zz = o.d + z; return [o.cx + o.f * x / zz, o.hy + o.f * (o.hc - y) / zz]; };
  }
  const PH = makeProj({ hc: 20, d: 14, f: 779, hy: 185, cx: 540 }); // near baseline ~1350, far ~650
  const quad = (ctx, pr, pts, col) => poly(ctx, pts.map(([x, z, y]) => pr(x, z, y || 0)), col);
  function courtLines(ctx, pr, lw = 6, col = C.line) {
    ctx.strokeStyle = col; ctx.lineCap = 'butt';
    const seg = (x0, z0, x1, z1) => { const a = pr(x0, z0), b = pr(x1, z1), zm = (z0 + z1) / 2; ctx.lineWidth = lw * 14 / (14 + zm); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
    const hw = CW / 2, hs = SW / 2;
    seg(-hw, 0, hw, 0); seg(-hw, CL, hw, CL); seg(-hw, 0, -hw, CL); seg(hw, 0, hw, CL);
    seg(-hs, 0, -hs, CL); seg(hs, 0, hs, CL);
    seg(-hs, CL / 2 - 6.4, hs, CL / 2 - 6.4); seg(-hs, CL / 2 + 6.4, hs, CL / 2 + 6.4); seg(0, CL / 2 - 6.4, 0, CL / 2 + 6.4);
  }
  // sandbag parapet along a baseline (z) with helmets peeking over; side: 0 near (defenders), 1 far (attackers)
  function trench(ctx, pr, z, t, side, o = {}) {
    const n = 15, x0 = -8.5, x1 = 8.5;
    // trench cut (dark earth)
    quad(ctx, pr, [[x0 - 1, z - 1.2], [x1 + 1, z - 1.2], [x1 + 1, z + 1.2], [x0 - 1, z + 1.2]], C.earthD);
    const hz = side ? z + 0.3 : z - 0.3;
    // helmets behind (from the camera, far trench helmets sit behind its bags; near trench helmets in front of the camera are behind bags too)
    const r = H.rng(side ? 77 : 33);
    const helms = [];
    const nh = side ? 7 : 5; for (let i = 0; i < nh; i++) helms.push({ x: H.lerp(x0 + 1.5, x1 - 1.5, (i + r.range(-0.25, 0.25)) / (nh - 1)), ph: r.range(0, TAU) });
    const drawHelms = () => helms.forEach((hm) => {
      const bob = Math.max(0, Math.sin(t * 1.7 + hm.ph)) * 0.35 * (o.active ?? 1);
      const [hx, hy] = pr(hm.x, hz, 0.55 + bob), s = 14 / (14 + hz) * (side ? 2.5 : 1.75);
      if (side) { const [sx_, sy_] = pr(hm.x, hz, 0.2 + bob); ell(ctx, sx_, sy_, 30 * s, 16 * s, 0, C.khakiD); }
      const col = side ? C.jap : C.brit;
      if (side) { ell(ctx, hx, hy + 4 * s, 24 * s, 10 * s, 0, C.ink); ctx.beginPath(); ctx.arc(hx, hy + 2 * s, 21 * s, Math.PI, TAU); ctx.fillStyle = col; ctx.fill(); }
      else { ctx.strokeStyle = C.steelD; ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.moveTo(hx + 22 * s, hy + 30 * s); ctx.lineTo(hx + 40 * s, hy - 30 * s); ctx.stroke();
        rr(ctx, hx - 38 * s, hy + 8 * s, 76 * s, 40 * s, 18 * s); ctx.fillStyle = C.khaki; ctx.fill();
        ell(ctx, hx, hy + 4 * s, 34 * s, 11 * s, 0, C.oliveD); ctx.beginPath(); ctx.arc(hx, hy + 3 * s, 19 * s, Math.PI, TAU); ctx.fillStyle = col; ctx.fill(); ell(ctx, hx - 6 * s, hy - 6 * s, 7 * s, 4 * s, -0.3, 'rgba(255,255,255,0.18)'); }
    });
    if (side) drawHelms();
    for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) {
      const xa = H.lerp(x0, x1, i / n) + (k ? (x1 - x0) / n / 2 : 0), xb = xa + (x1 - x0) / n;
      if (xb > x1 + 0.01) continue;
      const zb = side ? z + 0.9 : z - 0.9, hgt = 0.45 + k * 0.4;
      const a = pr(xa, zb, hgt), b = pr(xb, zb, hgt), c = pr(xb, zb, hgt - 0.45), d = pr(xa, zb, hgt - 0.45);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, a[1] - 5, b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.quadraticCurveTo((c[0] + d[0]) / 2, c[1] + 4, d[0], d[1]); ctx.closePath();
      ctx.fillStyle = (i + k) % 3 === 0 ? C.bagD : (i + k) % 3 === 1 ? C.bag : C.bagL; ctx.fill();
    }
    if (!side) drawHelms();
  }
  // a grenade arc from (xa,za) to (xb,zb), u 0..1 along it, peak height hmax
  function grenadeAt(pr, xa, za, xb, zb, u, hmax = 7) { const x = H.lerp(xa, xb, u), z = H.lerp(za, zb, u), y = 4 * hmax * u * (1 - u) + 0.6; return [pr(x, z, y), pr(x, z, 0), 14 / (14 + z)]; }
  function drawGrenade(ctx, p, s, rot) { ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.scale(s, s); ell(ctx, 0, 0, 22, 30, 0, C.grenade); ctx.fillStyle = '#2a3222'; for (let k = -1; k <= 1; k++) ctx.fillRect(-22, k * 12 - 2, 44, 4); ctx.fillStyle = C.steel; ctx.fillRect(-7, -40, 14, 12); ctx.restore(); }
  function puff(ctx, x, y, s, k) { if (k <= 0 || k >= 1) return; ctx.globalAlpha = (1 - k) * 0.9; const r = (30 + 90 * H.ease.out(k)) * s; ell(ctx, x, y - r * 0.4, r, r * 0.7, 0, C.smoke); ell(ctx, x - r * 0.6, y - r * 0.1, r * 0.6, r * 0.45, 0, C.smoke); ell(ctx, x + r * 0.6, y - r * 0.2, r * 0.6, r * 0.5, 0, C.smoke); ctx.globalAlpha = 1; }
  // throws: [t0, dir(+1 near->far), xa, xb]
  function throws(ctx, pr, t, list, zNear, zFar) {
    list.forEach(([t0, dir, xa, xb], i) => {
      const dur = 1.05, u = (t - t0) / dur;
      const za = dir > 0 ? zNear + 0.5 : zFar - 0.5, zb = dir > 0 ? zFar - 1.6 : zNear + 1.6;
      if (u > 0 && u < 1) {
        // dotted arc trail
        ctx.fillStyle = 'rgba(243,238,226,0.75)';
        for (let k = 0; k < 12; k++) { const uu = u - k * 0.04; if (uu < 0) break; const [p, , s] = grenadeAt(pr, xa, za, xb, zb, uu); circle(ctx, p[0], p[1], 6 * s, 'rgba(243,238,226,' + (0.75 - k * 0.06) + ')'); }
        const [p, g, s] = grenadeAt(pr, xa, za, xb, zb, u); ell(ctx, g[0], g[1], 20 * s, 7 * s, 0, 'rgba(20,30,30,0.25)'); drawGrenade(ctx, p, s * 2.1, t * 9 + i);
      }
      if (u >= 1) { const [, g, s] = grenadeAt(pr, xa, za, xb, zb, 1); puff(ctx, g[0], g[1], s * 1.6, ph(t, t0 + dur, t0 + dur + 1.1)); }
    });
  }
  // the ruined bungalow (the official's house) seen from behind the far baseline
  function bungalow(ctx, x, y, s, t, ruin = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    longShadow(ctx, (c) => { ctx.fillStyle = c || C.wall; ctx.fillRect(-170, -150, 340, 150); }, 12);
    ctx.fillStyle = C.wallD; for (let k = 0; k < 4; k++) ctx.fillRect(-140 + k * 80, -110, 44, 60);
    ctx.fillStyle = C.ink; for (let k = 0; k < 4; k++) ctx.fillRect(-134 + k * 80, -104, 32, 48);
    // roof, broken on one side
    poly(ctx, ruin ? [[-200, -150], [-60, -250], [20, -250], [40, -215], [90, -235], [120, -190], [200, -150]] : [[-200, -150], [-60, -250], [60, -250], [200, -150]], C.roof);
    if (ruin) { ctx.strokeStyle = C.earthD; ctx.lineWidth = 8; [[40, -215, 60, -150], [90, -235, 100, -160], [120, -190, 140, -150]].forEach(([a, b, c, d]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }); }
    // chimney smoke drifting
    for (let k = 0; k < 4; k++) { const u = ((t * 0.25) + k / 4) % 1; ctx.globalAlpha = (1 - u) * 0.55; ell(ctx, -90 + u * 80, -260 - u * 220, 30 + u * 40, 20 + u * 25, 0, C.smoke); } ctx.globalAlpha = 1;
    ctx.restore();
  }
  // shared court world: terrace, court surface, trenches, bungalow, trees
  function courtWorld(ctx, pr, t, o = {}) {
    const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, o.s0 || C.sky0); g.addColorStop(1, o.s1 || C.sky1); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, HH + 800);
    hills(ctx, t, o.hy ?? 560, 1.3, o.hcols); mistBands(ctx, t, (o.hy ?? 560) - 60, 9, 4, 0.55);
    // terrace (earth) the court sits on
    quad(ctx, pr, [[-30, -12], [30, -12], [30, CL + 9], [-30, CL + 9]], o.terrace || C.moss);
    quad(ctx, pr, [[-12, -5], [12, -5], [12, CL + 5], [-12, CL + 5]], o.apron || C.earthL);
    quad(ctx, pr, [[-CW / 2 - 1.5, -1.6], [CW / 2 + 1.5, -1.6], [CW / 2 + 1.5, CL + 1.6], [-CW / 2 - 1.5, CL + 1.6]], o.surface || C.court);
    // weathered patches
    const r = H.rng(5); for (let i = 0; i < 14; i++) { const x = r.range(-5, 5), z = r.range(1, CL - 1), p = pr(x, z), s = 14 / (14 + z); ell(ctx, p[0], p[1], r.range(30, 80) * s, r.range(10, 24) * s, 0, o.patch || C.courtD); }
    courtLines(ctx, pr, 9, o.line || C.line);
    if (o.extra) o.extra();
  }

  // ---------- Grant tank, side view facing right ----------
  function grant(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    const rumble = Math.sin(t * 40) * 1.5 * (o.moving ?? 1);
    ctx.translate(0, rumble);
    const body = (c) => {
      // hull: tall riveted box with sloped front
      poly(ctx, [[-260, -70], [-250, -250], [150, -250], [250, -150], [260, -70]], c || C.olive);
      // sponson with the big gun low on the right
      rr(ctx, 120, -210, 110, 90, 20); ctx.fillStyle = c || C.oliveD; ctx.fill();
      // turret on top, offset left
      rr(ctx, -110, -340, 190, 95, 30); ctx.fillStyle = c || C.olive; ctx.fill();
      rr(ctx, -40, -390, 80, 50, 14); ctx.fillStyle = c || C.oliveD; ctx.fill();
      // tracks
      rr(ctx, -290, -90, 580, 100, 50); ctx.fillStyle = c || C.steelD; ctx.fill();
    };
    longShadow(ctx, body, 18);
    // gun barrels
    ctx.fillStyle = C.steel; ctx.fillRect(220, -178, 170, 26); ctx.fillRect(70, -310, 140, 16);
    // panel lines + rivets
    ctx.fillStyle = C.oliveL; ctx.fillRect(-240, -238, 380, 12);
    ctx.fillStyle = C.oliveD; for (let k = 0; k < 9; k++) circle(ctx, -220 + k * 45, -110, 6, C.oliveD);
    // road wheels turning
    const spin = (o.moving ?? 1) * t * 6;
    for (let k = 0; k < 6; k++) { const wx = -230 + k * 92; circle(ctx, wx, -40, 36, C.steel); ctx.save(); ctx.translate(wx, -40); ctx.rotate(spin); ctx.fillStyle = C.steelD; ctx.fillRect(-4, -30, 8, 60); ctx.fillRect(-30, -4, 60, 8); ctx.restore(); circle(ctx, wx, -40, 10, C.steelD); }
    // track links crawl
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; const off = ((o.moving ?? 1) * t * 60) % 36; for (let k = 0; k < 17; k++) ctx.fillRect(-280 + k * 36 + off, 0, 14, 10);
    // white star
    ctx.save(); ctx.translate(-80, -160); ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? 16 : 40; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); ctx.fillStyle = C.cream; ctx.fill(); ctx.restore();
    // exhaust puffs
    for (let k = 0; k < 4; k++) { const u = ((t * 1.4) + k / 4) % 1; ctx.globalAlpha = (1 - u) * 0.5 * (o.moving ?? 1); ell(ctx, -300 - u * 120, -150 - u * 90, 26 + u * 40, 20 + u * 26, 0, '#9a9a92'); } ctx.globalAlpha = 1;
    ctx.restore();
  }

  // ---------- map of the Naga hills ----------
  const MAP = { dimapur: [240, 760], kohima: [560, 1000], imphal: [700, 1360], chindwin: [[930, 640], [900, 820], [960, 1000], [920, 1180], [980, 1380], [950, 1560]] };
  function mapBase(ctx, t) {
    ctx.fillStyle = '#c9c2a8'; ctx.fillRect(-400, -400, W + 800, HH + 800);
    // hill shading
    const r = H.rng(14);
    for (let i = 0; i < 46; i++) { const x = r.range(-60, 1140), y = r.range(380, 1700), s = r.range(0.6, 1.4); poly(ctx, [[x, y - 50 * s], [x - 70 * s, y + 30 * s], [x + 70 * s, y + 30 * s]], i % 2 ? '#b3ab8e' : '#bdb597'); }
    // plains to the west
    ctx.fillStyle = '#d9d2b8'; ctx.beginPath(); ctx.moveTo(-400, 300); ctx.lineTo(330, 300); ctx.quadraticCurveTo(200, 700, 330, 820); ctx.quadraticCurveTo(160, 1100, -400, 1200); ctx.closePath(); ctx.fill();
    // border (dashed) and Chindwin river
    ctx.setLineDash([26, 18]); ctx.strokeStyle = 'rgba(60,60,50,0.55)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(820, 380); ctx.quadraticCurveTo(760, 900, 860, 1700); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = '#7d97a6'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); MAP.chindwin.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
    // road Dimapur - Kohima - Imphal
    ctx.strokeStyle = C.redD; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(MAP.dimapur[0], MAP.dimapur[1]); ctx.quadraticCurveTo(420, 820, MAP.kohima[0], MAP.kohima[1]); ctx.quadraticCurveTo(620, 1180, MAP.imphal[0], MAP.imphal[1]); ctx.stroke();
    ctx.strokeStyle = 'rgba(243,238,226,0.8)'; ctx.lineWidth = 3; ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 30; ctx.stroke(); ctx.setLineDash([]);
    text(ctx, 'INDIA', 150, 470, 64, 'rgba(60,60,45,0.6)'); text(ctx, 'BURMA', 960, 470, 56, 'rgba(60,60,45,0.6)');
    [['Dimapur', MAP.dimapur, -1], ['Imphal', MAP.imphal, 1]].forEach(([n, p, d]) => { circle(ctx, p[0], p[1], 16, C.ink); text(ctx, n, p[0] + d * 30, p[1] + (d < 0 ? 52 : 0), 46, C.ink, 600, d < 0 ? 'center' : 'left'); });
  }
  function kohimaPin(ctx, t, k, label = true) {
    const [x, y] = MAP.kohima; if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    const pulse = (t * 0.9) % 1; ctx.globalAlpha = 1 - pulse; ctx.strokeStyle = C.redD; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 30 + pulse * 70, 0, TAU); ctx.stroke(); ctx.globalAlpha = 1;
    longShadow(ctx, (c) => { ctx.beginPath(); ctx.arc(0, -70, 42, Math.PI * 0.85, Math.PI * 2.15); ctx.lineTo(0, 0); ctx.closePath(); ctx.fillStyle = c || C.red; ctx.fill(); }, 10);
    circle(ctx, 0, -72, 16, C.cream);
    ctx.restore();
    if (label) pill(ctx, 'KOHIMA', x - 170, y - 70, { size: 56, bg: C.cream, k });
  }
  function arrowPath(ctx, pts, u, col, wd = 46) {
    if (u <= 0) return; // pts: polyline, draws the first u of it with an arrow head
    const segs = []; let L = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(l); L += l; }
    let rem = L * u; const out = [pts[0]];
    for (let i = 1; i < pts.length && rem > 0; i++) { const l = segs[i - 1], k = Math.min(1, rem / l); out.push([H.lerp(pts[i - 1][0], pts[i][0], k), H.lerp(pts[i - 1][1], pts[i][1], k)]); rem -= l; }
    const a = out[out.length - 2], b = out[out.length - 1], ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); out.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
    ctx.save(); ctx.translate(b[0], b[1]); ctx.rotate(ang); poly(ctx, [[wd * 1.3, 0], [-wd * 0.5, -wd * 1.1], [-wd * 0.5, wd * 1.1]], col); ctx.restore();
  }
  function dots(ctx, cx, cy, n, cols, cell, t, k, col) { // soldier tokens grid
    const shown = Math.round(n * k); for (let i = 0; i < shown; i++) { const c = i % cols, r = Math.floor(i / cols); const bob = Math.sin(t * 3 + i * 0.7) * 2; circle(ctx, cx + (c - (cols - 1) / 2) * cell, cy + r * cell + bob, cell * 0.36, col); }
  }

  // ---------- scenes ----------
  const S = {};
  const HOOKCAM = (t, a, b) => ({ a, b, z0: 1.0, z1: 1.05, cy: 1000, base: 1.04 });
  // 1. HOOK: the finished court seen from above the near trench, both armies dug in on the baselines, grenades in the air
  const HOOK_THROWS = [[-0.6, 1, -2, 1.5], [0.15, -1, 2.5, -1], [0.9, 1, 3, 0.5], [1.6, -1, -3, -2], [2.3, 1, 0, -2.5], [3.0, -1, 1, 3]];
  function courtScene(ctx, t, throwList, o = {}) {
    courtWorld(ctx, PH, t, Object.assign({ extra: () => { bungalow(ctx, 250, 560, 0.85, t); pine(ctx, 860, 600, 1.1, C.ridge2, t); pine(ctx, 960, 640, 0.9, C.ridge2, t); pine(ctx, 90, 700, 1.0, C.ridge2, t); } }, o));
    trench(ctx, PH, CL + 1.6, t, 1, o);
    if (throwList) throws(ctx, PH, t, throwList, 0, CL);
    trench(ctx, PH, -1.6, t, 0, o);
  }
  S.hook = (ctx, t) => {
    ctx.save(); cam(ctx, t, HOOKCAM(t, 0, CUT.map)); courtScene(ctx, t, HOOK_THROWS); ctx.restore();
    const hk = 1 - ph(t, 1.45, 1.7);
    if (hk > 0) { ctx.save(); ctx.globalAlpha = hk; outlined(ctx, 'ONLY 24 M APART', 540, 290 + Math.sin(t * 3) * 5, 118, C.yellow); pill(ctx, 'KOHIMA · 1944', 540, 440, { size: 54, bg: C.cream }); ctx.restore(); }
    else pill(ctx, 'KOHIMA · 1944', 540, 290, { size: 54, bg: C.cream, k: pop(t, 1.65) });
  };
  // 2. MAP: Kohima pin; 15,000 arrow from Burma; road into India; 1,500 shield at Kohima
  S.map = (ctx, t) => {
    ctx.save(); cam(ctx, t, { a: CUT.map, b: CUT.q, z0: 1.0, z1: 1.08, cy: 1000, punch: [w(2, '15000'), w(3, '1500')] });
    mapBase(ctx, t);
    // Japanese advance from the east, across the Chindwin
    const ua = EO(t, w(2, '15000') - 0.35, w(2, 'troops') + 0.6);
    const ub = EO(t, w(2, 'take') - 0.1, w(2, 'india') + 0.2);
    arrowPath(ctx, [[1100, 760], [960, 860], [800, 960], [660, 1000]], ua, 'rgba(141,124,85,0.95)');
    arrowPath(ctx, [[1120, 1260], [960, 1180], [800, 1100], [690, 1060]], ua * 0.9, 'rgba(141,124,85,0.85)', 38);
    // dotted intent arrow up the road toward Dimapur
    if (ub > 0) { ctx.save(); ctx.setLineDash([30, 22]); ctx.lineDashOffset = -t * 60; arrowPath(ctx, [[520, 960], [420, 840], [300, 780]], ub, 'rgba(141,124,85,0.7)', 20); ctx.restore(); }
    kohimaPin(ctx, t, pop(t, w(1, 'kohima') - 0.15));
    // counters
    const n1 = Math.round(15000 * EO(t, w(2, '15000') - 0.2, w(2, '15000') + 0.5));
    const k1 = pop(t, w(2, '15000') - 0.2);
    if (k1 > 0.01) { pill(ctx, '~' + n1.toLocaleString('en-US'), 760, 620, { size: 100, bg: C.jap, col: C.cream, k: k1 }); ctx.globalAlpha = H.clamp(k1); fitText(ctx, 'JAPANESE 31st DIVISION', 700, 735, 42, 640, C.ink, 700); ctx.globalAlpha = 1; }
    const k2 = pop(t, w(3, '1500') - 0.2);
    if (k2 > 0.01) {
      ctx.save(); ctx.translate(MAP.kohima[0] - 40, MAP.kohima[1] + 170); ctx.scale(k2, k2);
      longShadow(ctx, (c) => { ctx.beginPath(); ctx.moveTo(-150, -110); ctx.lineTo(150, -110); ctx.lineTo(150, 0); ctx.quadraticCurveTo(150, 110, 0, 160); ctx.quadraticCurveTo(-150, 110, -150, 0); ctx.closePath(); ctx.fillStyle = c || C.brit; ctx.fill(); }, 12);
      text(ctx, '~1,500', 0, 0, 84, C.cream); text(ctx, 'DEFENDERS', 0, 80, 36, C.cream, 600);
      ctx.restore();
      const bk = EO(t, w(3, 'blocked') - 0.1, w(3, 'blocked') + 0.3); if (bk > 0) { ctx.strokeStyle = C.ink; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(MAP.kohima[0] + 75, MAP.kohima[1] - 130 * bk); ctx.lineTo(MAP.kohima[0] + 75, MAP.kohima[1] + 40 * bk); ctx.stroke(); }
    }
    ctx.restore();
  };
  // 3. FRONT LINE?: zoom into the pin; the ridge with the bungalow and a question mark
  S.q = (ctx, t) => {
    ctx.save(); cam(ctx, t, { a: CUT.q, b: CUT.court, z0: 1.0, z1: 1.12, cy: 900 });
    sky(ctx, C.dusk0, C.dusk1); hills(ctx, t, 760, 3.1); mistBands(ctx, t, 720, 4, 5, 0.6);
    // ridge top terrace
    ctx.fillStyle = C.moss; ctx.beginPath(); ctx.moveTo(-200, 1180); ctx.quadraticCurveTo(540, 980, 1280, 1180); ctx.lineTo(1280, 2200); ctx.lineTo(-200, 2200); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.mossD; ctx.beginPath(); ctx.moveTo(-200, 1300); ctx.quadraticCurveTo(540, 1140, 1280, 1300); ctx.lineTo(1280, 2200); ctx.lineTo(-200, 2200); ctx.closePath(); ctx.fill();
    bungalow(ctx, 420, 1100, 1.25, t, 0); pine(ctx, 820, 1110, 1.3, C.ridge2, t); pine(ctx, 920, 1150, 1.0, C.ridge2, t); pine(ctx, 130, 1140, 1.1, C.ridge2, t);
    // the court glimpsed beside the house
    const pr = makeProj({ hc: 14, d: 30, f: 900, hy: 700, cx: 720 });
    quad(ctx, pr, [[-CW / 2 - 1, -1], [CW / 2 + 1, -1], [CW / 2 + 1, CL + 1], [-CW / 2 - 1, CL + 1]], C.court); courtLines(ctx, pr, 7);
    const qk = pop(t, w(4, 'front') - 0.15);
    if (qk > 0.01) { ctx.save(); ctx.translate(540, 520); ctx.scale(qk, qk); ctx.rotate(Math.sin(t * 2.2) * 0.06); outlined(ctx, 'FRONT LINE?', 0, 0, 120, C.yellow); ctx.restore(); }
    ctx.restore();
  };
  // 4. COURT: the same court, armies arrive on each baseline, 24 m dimension
  S.court = (ctx, t) => {
    ctx.save(); cam(ctx, t, { a: CUT.court, b: CUT.nades, z0: 1.0, z1: 1.08, cy: 1000, punch: [w(7, '24')] });
    const ka = EO(t, w(6, 'army') - 0.2, w(6, 'baseline') + 0.3);
    courtWorld(ctx, PH, t, { extra: () => { bungalow(ctx, 250, 560, 0.85, t, 0); pine(ctx, 860, 600, 1.1, C.ridge2, t); pine(ctx, 90, 700, 1.0, C.ridge2, t); } });
    // tennis net on the court before the war: fades as the trenches appear
    if (ka < 1) { ctx.globalAlpha = 1 - ka; const a = PH(-CW / 2 - 0.5, CL / 2, 0), b = PH(CW / 2 + 0.5, CL / 2, 0), c = PH(CW / 2 + 0.5, CL / 2, 1.07), d = PH(-CW / 2 - 0.5, CL / 2, 0.914); ctx.fillStyle = 'rgba(36,48,58,0.55)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.closePath(); ctx.fill(); ctx.strokeStyle = C.white; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(d[0], d[1]); ctx.lineTo(c[0], c[1]); ctx.stroke(); ctx.globalAlpha = 1; }
    if (ka > 0) { ctx.save(); ctx.globalAlpha = H.clamp(ka * 1.5); trench(ctx, PH, CL + 1.6, t, 1); trench(ctx, PH, -1.6, t, 0); ctx.restore(); }
    // baseline highlight
    const kb = pop(t, w(6, 'baseline') - 0.15);
    if (kb > 0.01) { pill(ctx, 'ATTACKERS', 540, PH(0, CL + 1.6)[1] - 120, { size: 48, bg: C.jap, col: C.cream, k: kb }); pill(ctx, 'DEFENDERS', 540, PH(0, -1.6)[1] + 150, { size: 48, bg: C.brit, col: C.cream, k: kb }); }
    // dimension arrow along the side line
    const u = EO(t, w(7, 'barely') - 0.1, w(7, '24') + 0.15);
    if (u > 0) {
      const a = PH(CW / 2 + 2.6, 0), b = PH(CW / 2 + 2.6, CL * u);
      ctx.strokeStyle = C.yellow; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      if (u > 0.98) [[a, 1], [b, -1]].forEach(([p, d]) => poly(ctx, [[p[0], p[1] + d * 6], [p[0] - 24, p[1] + d * 40], [p[0] + 24, p[1] + d * 40]], C.yellow));
      const m = PH(CW / 2 + 2.6, CL / 2);
      outlined(ctx, '24 m', Math.min(m[0] + 40, 950), m[1], 130 * pop(t, w(7, '24') - 0.1), C.yellow, 300);
    }
    pill(ctx, "A BRITISH OFFICIAL'S COURT", 540, 300, { size: 52, bg: C.cream, k: pop(t, w(5, 'british') - 0.15, w(6, 'one') - 0.2) });
    ctx.restore();
  };
  // 5. GRENADES: lower angle across the court, grenades flying both ways
  const PL = makeProj({ hc: 9, d: 9, f: 1000, hy: 220, cx: 540 });
  S.nades = (ctx, t) => {
    ctx.save(); cam(ctx, t, { a: CUT.nades, b: CUT.diary, z0: 1.02, z1: 1.1, cy: 1000, punch: [w(8, 'grenades')] });
    courtWorld(ctx, PL, t, { hy: 360, extra: () => { bungalow(ctx, 260, 500, 0.6, t); } });
    trench(ctx, PL, CL + 1.6, t, 1);
    const T0 = w(8, 'grenades') - 0.55;
    throws(ctx, PL, t, [[T0, 1, -1, 1], [T0 + 0.35, -1, 2, -1.5], [T0 + 0.8, 1, 3, 2], [T0 + 1.2, -1, -2.5, -3], [T0 + 1.6, 1, 0.5, -1]], 0, CL);
    trench(ctx, PL, -1.6, t, 0);
    ctx.restore();
  };
  // 6. DIARY: a soldier's notebook, handwritten line, grenades still arcing in the background
  S.diary = (ctx, t) => {
    ctx.save(); cam(ctx, t, { a: CUT.diary, b: CUT.weeks, z0: 1.0, z1: 1.06, cy: 900, punch: [w(9, 'snowball')] });
    sky(ctx, C.dusk0, C.dusk1); hills(ctx, t, 760, 5.2); mistBands(ctx, t, 700, 6, 4, 0.5);
    ctx.fillStyle = C.earthD; ctx.fillRect(-300, 1300, W + 600, 900);
    // sandbag wall in the foreground
    for (let row = 0; row < 3; row++) for (let i = -1; i < 9; i++) { const x = i * 150 + (row % 2) * 75 - 40, y = 1250 + row * 90; rr(ctx, x, y, 146, 86, 36); ctx.fillStyle = (i + row) % 2 ? C.bag : C.bagD; ctx.fill(); }
    // arcs over the wall
    const r = H.rng(8); for (let i = 0; i < 4; i++) { const t0 = CUT.diary + i * 0.85 + r.range(0, 0.3), u = (t - t0) / 1.2; if (u > 0 && u < 1) { const x = H.lerp(i % 2 ? 1150 : -70, i % 2 ? -70 : 1150, u), y = 760 - Math.sin(u * Math.PI) * 360; drawGrenade(ctx, [x, y], 0.9, t * 8 + i); } }
    // notebook
    ctx.save(); ctx.translate(540, 1080); ctx.rotate(-0.05 + Math.sin(t * 0.8) * 0.01);
    longShadow(ctx, (c) => { rr(ctx, -400, -330, 800, 560, 22); ctx.fillStyle = c || C.paper; ctx.fill(); }, 18);
    ctx.fillStyle = C.khakiD; rr(ctx, -400, -330, 800, 50, 22); ctx.fill();
    ctx.strokeStyle = 'rgba(110,140,170,0.35)'; ctx.lineWidth = 3; for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.moveTo(-360, -220 + k * 66); ctx.lineTo(360, -220 + k * 66); ctx.stroke(); }
    const lines = ['"The nearest approach', 'to a snowball fight', 'that could be imagined."'];
    const kw = [w(9, 'soldier'), w(9, 'compared'), w(9, 'snowball')];
    lines.forEach((s, i) => { const k = EO(t, kw[i] - 0.5, kw[i] + 0.3); ctx.save(); ctx.beginPath(); ctx.rect(-370, -260 + i * 110, 740 * Math.max(0.0001, k), 110); ctx.clip(); text(ctx, s, 0, -200 + i * 110, 62, '#2d3a55', 700, 'center', 'Kalam'); ctx.restore(); });
    text(ctx, "- a soldier's diary, Kohima 1944", 0, 160, 38, C.earthD, 700, 'center', 'Kalam');
    ctx.restore();
    // pencil writing
    const pk = EO(t, w(9, 'soldier') - 0.5, w(9, 'snowball') + 0.3), px = H.lerp(180, 900, (pk * 3) % 1), py = 880 + Math.floor(Math.min(2, pk * 3)) * 110;
    if (pk < 1) { ctx.save(); ctx.translate(px, py); ctx.rotate(-0.7); ctx.fillStyle = C.gold; ctx.fillRect(-10, -150, 20, 150); poly(ctx, [[-10, 0], [10, 0], [0, 30]], C.wallD); ctx.restore(); }
    ctx.restore();
  };
  // 7. WEEKS: rain on the court, calendar pages tearing off
  S.weeks = (ctx, t) => {
    ctx.save(); cam(ctx, t, { a: CUT.weeks, b: CUT.tank, z0: 1.0, z1: 1.05, cy: 1000 });
    courtScene(ctx, t, null, { s0: '#6b7a86', s1: '#b8bbb2', active: 0.4 });
    // rain streaks
    ctx.strokeStyle = 'rgba(220,228,232,0.45)'; ctx.lineWidth = 4; const r = H.rng(2);
    for (let i = 0; i < 70; i++) { const x = r.range(-100, 1180), y = ((r.range(0, 2000) + t * 1500) % 2100) - 100; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 14, y + 60); ctx.stroke(); }
    // calendar
    const days = ['APR 8', 'APR 18', 'APR 27', 'MAY 5', 'MAY 13'];
    const flip = H.clamp((t - CUT.weeks - 0.15) / 0.38, 0, 3.999), idx = Math.floor(flip), fu = flip - idx;
    ctx.save(); ctx.translate(540, 420);
    longShadow(ctx, (c) => { rr(ctx, -210, -150, 420, 300, 26); ctx.fillStyle = c || C.cream; ctx.fill(); }, 14);
    ctx.fillStyle = C.red; rr(ctx, -210, -150, 420, 80, [26, 26, 0, 0]); ctx.fill(); text(ctx, '1944', 0, -110, 50, C.cream);
    text(ctx, days[Math.min(4, idx + (fu > 0.5 ? 1 : 0))], 0, 40, 104, C.ink);
    if (fu > 0 && fu < 0.5 && idx < 4) { ctx.save(); ctx.translate(0, -70); ctx.scale(1, 1 - fu * 2); ctx.fillStyle = C.paperD; rr(ctx, -210, 0, 420, 220, 20); ctx.fill(); ctx.restore(); }
    ctx.restore();
    stamp(ctx, 'STALEMATE', 540, 1120, EO(t, w(10, 'stalemate') - 0.1, w(10, 'stalemate') + 0.15), -0.08, C.red, 96);
    ctx.restore();
  };
  // 8. TANK: a Grant hauled up a steep slope by a bulldozer winch, then rolling onto the court edge
  S.tank = (ctx, t) => {
    ctx.save(); cam(ctx, t, { a: CUT.tank, b: CUT.broke, z0: 1.0, z1: 1.07, cy: 960, punch: [w(11, 'tank'), w(11, 'court')] });
    sky(ctx, C.sky0, C.sky1); hills(ctx, t, 640, 7.7); mistBands(ctx, t, 600, 3, 4, 0.5);
    // slope rising left to right up to the court terrace
    const slope = (x) => (x < 600 ? 1620 - (x + 100) * 0.8 : 1620 - 700 * 0.8);
    ctx.fillStyle = C.earth; ctx.beginPath(); ctx.moveTo(-300, 2200); ctx.lineTo(-300, slope(-300)); for (let x = -300; x <= 1400; x += 20) ctx.lineTo(x, slope(x)); ctx.lineTo(1400, 2200); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.earthD; for (let k = 0; k < 9; k++) { const x = k * 130 - 120; poly(ctx, [[x, slope(x) + 60], [x + 80, slope(x + 80) + 110], [x + 10, slope(x) + 170]], C.earthD); }
    // the court surface at the top
    ctx.fillStyle = C.court; ctx.fillRect(600, slope(800) - 4, 900, 40); ctx.fillStyle = C.line; ctx.fillRect(600, slope(800) - 4, 900, 8);
    // tank position: climbs from x=60 to 860 between 'tank' and 'court'
    const u = EI(t, w(11, 'tank') - 0.4, w(11, 'court') + 0.1), tx = H.lerp(20, 640, u);
    const ang = tx < 520 ? -Math.atan(0.8) : -Math.atan(0.8) * (1 - H.clamp((tx - 520) / 120));
    // winch cable from the top
    ctx.strokeStyle = '#3b3b38'; ctx.lineWidth = 6; const hook = [tx + Math.cos(ang) * 250, slope(tx) - 120 + Math.sin(ang) * 250]; ctx.beginPath(); ctx.moveTo(hook[0], hook[1]); ctx.lineTo(900, slope(900) - 70); ctx.stroke();
    // bulldozer anchoring the cable on the court
    ctx.save(); ctx.translate(900, slope(900) - 10); rr(ctx, 0, -110, 170, 100, 16); ctx.fillStyle = C.gold; ctx.fill(); ctx.fillStyle = C.steelD; rr(ctx, -10, -30, 200, 40, 20); ctx.fill(); ctx.fillStyle = C.gold; ctx.fillRect(30, -170, 70, 60); ctx.restore();
    grant(ctx, tx, slope(tx) + 4, 1.15, t, { rot: ang, moving: u > 0 && u < 1 ? 1 : 0.2 });
    // earth kicked up behind the tracks
    for (let k = 0; k < 5; k++) { const v = ((t * 2) + k / 5) % 1; if (u > 0 && u < 1) { ctx.globalAlpha = 1 - v; circle(ctx, tx - 260 - v * 100, slope(tx - 260) - v * 80, 14, C.earthL); ctx.globalAlpha = 1; } }
    pill(ctx, '13 MAY 1944', 540, 330, { size: 76, bg: C.yellow, k: pop(t, w(11, 'may') - 0.15) });
    pill(ctx, 'GRANT TANK', 300, 470, { size: 52, bg: C.olive, col: C.cream, k: pop(t, w(11, 'tank') - 0.1) });
    ctx.restore();
  };
  // 9. BROKE: back on the map, the advance arrows shrink back east, STALLED stamp
  S.broke = (ctx, t) => {
    ctx.save(); cam(ctx, t, { a: CUT.broke, b: CUT.today, z0: 1.08, z1: 1.0, cy: 1000, punch: [w(12, 'broke')] });
    mapBase(ctx, t);
    const back = EI(t, w(12, 'broke') - 0.1, w(12, 'stalled') + 0.4);
    arrowPath(ctx, [[1100, 760], [960, 860], [800, 960], [660, 1000]], 1 - back * 0.75, 'rgba(141,124,85,0.95)');
    arrowPath(ctx, [[1120, 1260], [960, 1180], [800, 1100], [690, 1060]], (1 - back * 0.75) * 0.9, 'rgba(141,124,85,0.85)', 38);
    // a crack across the front at Kohima on 'broke'
    const ck = EO(t, w(12, 'broke') - 0.1, w(12, 'broke') + 0.25);
    if (ck > 0) { ctx.strokeStyle = C.ink; ctx.lineWidth = 10; ctx.lineJoin = 'round'; ctx.beginPath(); const pts = [[600, 860], [640, 920], [610, 980], [660, 1040], [630, 1110], [670, 1170]]; pts.slice(0, Math.max(2, Math.ceil(pts.length * ck))).forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); }
    kohimaPin(ctx, t, 1);
    stamp(ctx, 'MARCH ON INDIA: STALLED', 540, 380, EO(t, w(12, 'stalled') - 0.1, w(12, 'stalled') + 0.15), -0.07, C.red, 70);
    ctx.restore();
  };
  // 10. TODAY: the same view, quiet: grass where the trenches were, white concrete lines, rows of headstones, flowers
  S.today = (ctx, t) => {
    ctx.save(); cam(ctx, t, { a: CUT.today, b: CUT.end, z0: 1.0, z1: 1.07, cy: 1000 });
    courtWorld(ctx, PH, t, { s0: '#a9bccb', s1: '#eef0e8', terrace: C.grass, apron: C.grassD, surface: C.grass, patch: C.grassD, line: C.stone,
      hcols: ['#93ab93', '#7f9a82', '#6b876f'], extra: () => { pine(ctx, 860, 600, 1.1, '#5d7a62', t); pine(ctx, 960, 640, 0.9, '#5d7a62', t); pine(ctx, 90, 700, 1.0, '#5d7a62', t); pine(ctx, 210, 640, 0.8, '#5d7a62', t); } });
    // white concrete lines get a little glint sweep on 'white concrete'
    const gl = ph(t, w(13, 'white') - 0.2, w(13, 'concrete') + 0.6);
    if (gl > 0 && gl < 1) { const z = H.lerp(-2, CL + 2, gl); const a = PH(-8, z), b = PH(8, z); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    // rows of headstones on both sides of the court
    const ks = EO(t, w(13, 'war') - 0.4, w(13, 'cemetery') + 0.5);
    for (let side = -1; side <= 1; side += 2) for (let row = 0; row < 2; row++) for (let i = 0; i < 9; i++) {
      const z = 1 + i * 2.6, x = side * (CW / 2 + 3 + row * 2.4), p = PH(x, z), s = 14 / (14 + z) * 1.25;
      const k = H.clamp(ks * 1.6 - i * 0.06); if (k <= 0) continue;
      ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(s, s * k);
      ctx.fillStyle = 'rgba(30,40,30,0.18)'; ctx.fillRect(-26, -4, 64, 12);
      rr(ctx, -26, -80, 52, 80, [24, 24, 0, 0]); ctx.fillStyle = C.stone; ctx.fill(); ctx.fillStyle = C.stoneD; ctx.fillRect(-26, -10, 52, 10);
      if (i % 2 === 0) { circle(ctx, 16, 2, 8, C.flower); circle(ctx, -12, 4, 7, C.gold); }
      ctx.restore();
    }
    pill(ctx, 'KOHIMA WAR CEMETERY', 540, 310, { size: 54, bg: C.cream, k: pop(t, w(13, 'war') - 0.15) });
    pill(ctx, 'WHITE CONCRETE LINES', 540, 450, { size: 46, bg: C.stone, k: pop(t, w(13, 'white') - 0.1) });
    ctx.restore();
  };
  // 11. END: back to the 1944 court (loops to the hook) with the question
  S.end = (ctx, t) => {
    ctx.save(); cam(ctx, t, { a: CUT.end, b: DURATION, z0: 1.06, z1: 1.0, cy: 1000 });
    courtScene(ctx, t, [[CUT.end + 0.2, 1, -2, 1], [CUT.end + 1.3, -1, 2, -2], [CUT.end + 2.4, 1, 1, 2.5], [CUT.end + 3.3, -1, -1, 0]]);
    ctx.restore();
    const k = pop(t, w(14, 'stranger') - 0.2);
    if (k > 0.01) { ctx.save(); ctx.translate(540, 360); ctx.scale(k, k); outlined(ctx, 'STRANGER', 0, -60, 116, C.yellow); outlined(ctx, 'BATTLEFIELD?', 0, 70, 116, C.yellow); ctx.restore(); }
  };

  // ---------- captions: 3-word groups, current word highlighted ----------
  const CAPS = (() => { const out = []; P.forEach((p) => { const ws = p.w, tx = p.t.replace(/[^A-Za-z0-9'\-,$ ]/g, ' ').replace(/,(?!\d)/g, ' ').split(/\s+/).filter(Boolean);
      const n = Math.min(tx.length, ws.length); let i = 0; while (i < n) { const len = Math.min(3, n - i); const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  const CAP_Y = 1585;
  function captions(ctx, t) {
    if (t < 1.7) return;
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.25); if (!c) return;
    const size = 86; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 100) / total);
    const k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, CAP_Y); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04; const cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.lineJoin = 'round'; ctx.lineWidth = 18; ctx.strokeStyle = 'rgba(25,30,35,0.95)'; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.yellow : C.white; ctx.globalAlpha = on ? 1 : 0.55; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  // transitions: circle wipes and whip-pans
  const ORDER = [['hook', 0, 'circle'], ['map', CUT.map, 'circle'], ['q', CUT.q, 'whip'], ['court', CUT.court, 'circle'], ['nades', CUT.nades, 'whip'], ['diary', CUT.diary, 'circle'], ['weeks', CUT.weeks, 'whip'], ['tank', CUT.tank, 'circle'], ['broke', CUT.broke, 'whip'], ['today', CUT.today, 'circle'], ['end', CUT.end, 'circle']];
  const WIPE = 0.36;
  let GR = null;
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + WIPE / 2) i++;
    const cur = ORDER[i], next = ORDER[i + 1];
    if (next && t >= next[1] - WIPE / 2) {
      const u = H.ease.inOut(ph(t, next[1] - WIPE / 2, next[1] + WIPE / 2));
      if (next[2] === 'whip') {
        ctx.save(); ctx.beginPath(); ctx.rect(-u * W, 0, W, HH); ctx.clip(); ctx.translate(-u * W, 0); S[cur[0]](ctx, t); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.rect((1 - u) * W, 0, W, HH); ctx.clip(); ctx.translate((1 - u) * W, 0); S[next[0]](ctx, t); ctx.restore();
        ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI) * 0.25; ctx.fillStyle = C.cream; for (let k = 0; k < 14; k++) ctx.fillRect(0, k * 140 + 40, W, 18); ctx.restore();
      } else {
        if (u < 1) { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
        ctx.save(); ctx.beginPath(); ctx.arc(540, 900, u * 1250, 0, TAU); ctx.clip(); S[next[0]](ctx, t); ctx.restore();
        if (u > 0 && u < 1) { ctx.strokeStyle = 'rgba(243,238,226,0.85)'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(540, 900, u * 1250, 0, TAU); ctx.stroke(); }
      }
    } else { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
    captions(ctx, t);
    H.vignette(ctx, Wd, Hd, 0.22, '25,35,40');
    if (!GR || GR.width !== Wd) { GR = H.layer(Wd, Hd); const gc = GR.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 0.03 * 255, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.min(255, Math.abs(n) * (n > 0 ? 4 : 1.2)); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GR, 0, 0);
  }

  // ---------- sound: foley on every on-screen action ----------
  function scoreSound(k) {
    const popAt = (t, f = 620, g = 0.5, minor = true) => k.play('pop', t, { f, gain: g, minor });
    const wipe = (t) => k.play('whoosh', t - 0.2, { dur: 0.45, gain: 0.45, top: 1600 });
    const lob = (t, g = 0.25) => k.play('swish', t, { dur: 0.3, gain: g, minor: true });
    const blast = (t, g = 0.4, minor = true) => { k.play('thud', t, { f: 70, gain: g, minor }); k.noise(t, { dur: 0.6, color: 'brown', filter: 'lowpass', f: 500, gain: 0.08, a: 0.01, minor: true }); };
    k.noise(0, { dur: 4, color: 'pink', filter: 'bandpass', f: 500, gain: 0.03, a: 0.1, minor: true }); // hill wind
    HOOK_THROWS.forEach(([t0], i) => { if (t0 > 0) lob(t0, i ? 0.25 : 0.35); if (t0 + 1.05 > 0 && t0 + 1.05 < CUT.map) blast(t0 + 1.05, 0.35, i > 0); });
    popAt(0.05, 560, 0.45, false);
    wipe(CUT.map);
    popAt(w(1, 'kohima') - 0.15, 600, 0.5, false);
    k.play('riser', w(2, '15000') - 0.4, { dur: 0.6, gain: 0.15 }); for (let i = 0; i < 10; i++) k.play('count', w(2, '15000') - 0.2 + i * 0.07, { gain: 0.25, minor: true });
    k.play('stroke', w(2, 'take') - 0.1, { gain: 0.4 });
    popAt(w(3, '1500') - 0.2, 520, 0.5, false); k.play('stamp', w(3, 'blocked') - 0.05, { gain: 0.6 });
    wipe(CUT.q);
    k.play('ding', w(4, 'front') + 0.05, { f: 'E5', gain: 0.18 });
    wipe(CUT.court);
    popAt(w(5, 'british') - 0.15, 600, 0.4); k.play('paper', w(6, 'army') - 0.2, { gain: 0.3 });
    popAt(w(6, 'baseline') - 0.15, 560, 0.45);
    k.play('stroke', w(7, 'barely') - 0.1, { gain: 0.45 }); k.play('ding', w(7, '24') + 0.1, { f: 'C5', gain: 0.22 });
    wipe(CUT.nades);
    const T0 = w(8, 'grenades') - 0.55; [0, 0.35, 0.8, 1.2, 1.6].forEach((d, i) => { lob(T0 + d, 0.3); blast(T0 + d + 1.05, 0.4, i > 0); });
    wipe(CUT.diary);
    k.play('paper', CUT.diary + 0.1, { gain: 0.4 }); for (let i = 0; i < 16; i++) k.play('stroke', w(9, 'soldier') - 0.5 + i * 0.16, { gain: 0.12, minor: true });
    blast(CUT.diary + 1.4, 0.2); blast(CUT.diary + 2.6, 0.2);
    wipe(CUT.weeks);
    k.noise(CUT.weeks, { dur: 2.2, color: 'pink', filter: 'highpass', f: 2500, gain: 0.05, a: 0.2, minor: true }); // rain
    for (let i = 0; i < 4; i++) k.play('paper', CUT.weeks + 0.15 + i * 0.38, { gain: 0.3, minor: true });
    k.play('stamp', w(10, 'stalemate') - 0.05, { gain: 0.7 });
    wipe(CUT.tank);
    k.noise(w(11, 'tank') - 0.4, { dur: 3.4, color: 'brown', filter: 'lowpass', f: 180, gain: 0.12, a: 0.3 }); // engine rumble
    for (let i = 0; i < 16; i++) k.play('tick', w(11, 'tank') + i * 0.18, { gain: 0.15, minor: true }); // track clank
    popAt(w(11, 'may') - 0.15, 640, 0.5, false); popAt(w(11, 'tank') - 0.1, 520, 0.4);
    k.play('thud', w(11, 'court'), { f: 90, gain: 0.5 });
    wipe(CUT.broke);
    k.play('impact', w(12, 'broke') - 0.05, { gain: 0.5 }); k.play('stamp', w(12, 'stalled') - 0.05, { gain: 0.75 });
    wipe(CUT.today);
    k.noise(CUT.today, { dur: 4.5, color: 'pink', filter: 'bandpass', f: 700, gain: 0.025, a: 0.6, minor: true }); // quiet breeze
    k.play('sparkle', w(13, 'white'), { n: 4, gain: 0.15 }); popAt(w(13, 'war') - 0.15, 480, 0.3);
    k.play('bell', w(13, 'cemetery') + 0.3, { f: 'A4', gain: 0.12 });
    wipe(CUT.end);
    lob(CUT.end + 0.2); lob(CUT.end + 1.3); popAt(w(14, 'stranger') - 0.2, 600, 0.5, false);
    k.play('ding', w(14, 'court') + 0.2, { f: 'G4', gain: 0.18 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W; window.VIDEO_H = HH;
})();
