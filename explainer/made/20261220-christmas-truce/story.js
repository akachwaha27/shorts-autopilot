// ===== Flat-Vector Science (winter-trench dusk palette: slate blue, frost white, mud umber, khaki vs field grey, candle amber, holly green; serious faces; no neon), vertical 1080x1920:
// "Why did your enemy stop shooting to sing you Silent Night?" The Christmas truce of 1914 (IWM: trees + lanterns on German trenches on Christmas Eve,
// carols, meetings in no-man's land, gifts, kickabouts; History.com: Lt Charles Brewer saw a lit tree, "Stille Nacht" answered in English, Lt Johannes
// Niemann wrote 'the Fritzes beat the Tommies 3-2', Sir John French ordered it should never happen again; TIME: ~100,000 took part, a soldier's haircut
// from his pre-war German barber; NatGeo: rum and cigars swapped, commanders horrified). Each side shown the same way; no deaths on screen.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"', '700 40px "Caveat"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%:-=×,–')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":4.62,"t":"Why did your enemy in World War One stop shooting to sing you Silent Night?","w":[["why",0.25],["did",0.47],["your",0.69],["enemy",0.98],["in",1.34],["world",1.49],["war",1.85],["one",2.07],["stop",2.29],["shooting",2.58],["to",3.17],["sing",3.31],["you",3.6],["silent",3.82],["night",4.26]]},{"s":5.27,"e":10.64,"t":"Christmas Eve, 1914. The Western Front. Five months of mud and gunfire.","w":[["christmas",5.27],["eve",6.13],["1914",6.42],["the",6.81],["western",7.09],["front",7.77],["five",8.24],["months",8.63],["of",9.2],["mud",9.4],["and",9.68],["gunfire",9.97]]},{"s":10.75,"e":14.34,"t":"Then British soldiers saw lights along the German trenches.","w":[["then",10.75],["british",11.04],["soldiers",11.54],["saw",12.12],["lights",12.33],["along",12.76],["the",13.12],["german",13.33],["trenches",13.76]]},{"s":14.83,"e":17.47,"t":"Little Christmas trees. With candles.","w":[["little",14.83],["christmas",15.34],["trees",16.11],["with",16.53],["candles",16.88]]},{"s":17.58,"e":20.81,"t":"And a song drifted over the wire. Silent Night.","w":[["and",17.58],["a",17.85],["song",17.93],["drifted",18.28],["over",18.89],["the",19.24],["wire",19.5],["silent",19.85],["night",20.37]]},{"s":20.96,"e":22.22,"t":"So the British sang back.","w":[["so",20.96],["the",21.09],["british",21.28],["sang",21.72],["back",21.97]]},{"s":23.21,"e":27.88,"t":"By morning, men were climbing out into no man's land. Nobody had ordered it.","w":[["by",23.21],["morning",23.37],["men",23.92],["were",24.16],["climbing",24.48],["out",25.11],["into",25.35],["no",25.66],["mans",25.82],["land",26.14],["nobody",26.45],["had",26.93],["ordered",27.16],["it",27.72]]},{"s":28.27,"e":30.53,"t":"They swapped cigars, buttons and rum.","w":[["they",28.27],["swapped",28.57],["cigars",29.1],["buttons",29.55],["and",30.08],["rum",30.3]]},{"s":30.66,"e":35.6,"t":"One British soldier even got a haircut from his German barber from before the war.","w":[["one",30.66],["british",30.88],["soldier",31.4],["even",31.91],["got",32.21],["a",32.43],["haircut",32.5],["from",33.02],["his",33.31],["german",33.53],["barber",33.97],["from",34.42],["before",34.71],["the",35.15],["war",35.37]]},{"s":36.5,"e":38.56,"t":"And then somebody brought out a ball.","w":[["and",36.5],["then",36.71],["somebody",36.98],["brought",37.53],["out",38.01],["a",38.22],["ball",38.29]]},{"s":38.84,"e":42.41,"t":"One German officer wrote that his side won, three to two.","w":[["one",38.84],["german",39.08],["officer",39.55],["wrote",40.11],["that",40.51],["his",40.82],["side",41.06],["won",41.38],["three",41.62],["to",42.02],["two",42.17]]},{"s":42.58,"e":46.3,"t":"Historians think around a hundred thousand men joined in.","w":[["historians",42.58],["think",43.35],["around",43.74],["a",44.21],["hundred",44.28],["thousand",44.82],["men",45.44],["joined",45.68],["in",46.14]]},{"s":46.45,"e":50.1,"t":"The generals were horrified, and ordered it never to happen again.","w":[["the",46.45],["generals",46.65],["were",47.19],["horrified",47.46],["and",48.07],["ordered",48.27],["it",48.75],["never",48.88],["to",49.22],["happen",49.36],["again",49.76]]},{"s":50.3,"e":52.25,"t":"It never did. Not like that.","w":[["it",50.3],["never",50.49],["did",50.95],["not",51.23],["like",51.51],["that",51.88]]},{"s":53.14,"e":55.57,"t":"So if you'd been there, would you have climbed out?","w":[["so",53.14],["if",53.27],["youd",53.39],["been",53.64],["there",53.89],["would",54.2],["you",54.51],["have",54.7],["climbed",54.95],["out",55.39]]}]
;
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.t }));
  const w = (i, word, n = 0) => { const xs = P[i].w.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = {
    date: P[1].s - 0.15, front: w(1, 'the') - 0.1, sentry: P[2].s - 0.12, tree: P[3].s - 0.15, song: P[4].s - 0.1, back: P[5].s - 0.08,
    morning: P[6].s - 0.3, meet: w(6, 'nobody') - 0.12, swap: P[7].s - 0.12, barber: P[8].s - 0.1, ball: P[9].s - 0.3, score: P[10].s - 0.1,
    count: P[11].s - 0.1, generals: P[12].s - 0.1, never: P[13].s - 0.1, end: P[14].s - 0.3, loop: DURATION - 0.55,
  };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, d = 0.28) => (t <= a ? 0 : H.ease.back(ph(t, a, a + d)));
  const C = {
    ink: '#24262e', white: '#ffffff', cream: '#f3ead8', paper: '#efe4cc', paperD: '#d9c9a8',
    nightT: '#232b3b', nightB: '#46526a', duskT: '#6f7d96', duskB: '#c9b8a6', dawnT: '#8d9ab2', dawnB: '#e6cdb3',
    snow: '#e8edf1', snowS: '#c6cfd8', snowN: '#8f9aab', snowND: '#6f7a8c',
    mud: '#6d5645', mudD: '#4c3c30', mudL: '#8c7360', bag: '#b3a07c', bagD: '#94815e', bagN: '#6a6553', bagND: '#555142',
    khaki: '#8a8352', khakiD: '#686236', khakiL: '#a8a170', puttee: '#77704a', fg: '#727d7a', fgD: '#55605d', fgL: '#929b97', cover: '#8e8c74', coverD: '#706e58',
    leather: '#5a4330', boot: '#3b2e25', brass: '#c49a4c', skin: '#e4b896', skinD: '#c7966f', skin2: '#c99271', skin2D: '#a6704f', hair: '#4a3628', hair2: '#2e2a28',
    mouth: '#8e4a4c', amber: '#f0b54a', flame: '#ffd98a', fir: '#3e5b47', firD: '#2c4434', firL: '#567661', rust: '#a8493a', rustD: '#82372b', holly: '#4f7a52',
    slate: '#4b5a70', slateL: '#7a8aa3', wire: '#3a3632', post: '#5a4a3c', smoke: '#b9b6ad',
  };
  const rr = (ctx, x, y, a, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, a, h, r); };
  const fillRR = (ctx, x, y, a, h, r, col) => { rr(ctx, x, y, a, h, r); ctx.fillStyle = col; ctx.fill(); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const ell = (ctx, x, y, rx, ry, rot, col) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const poly = (ctx, pts, col) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const line = (ctx, pts, lw, col, cap = 'round') => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.stroke(); };
  const at = (ctx, x, y, s, r, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r || 0); if (Array.isArray(s)) ctx.scale(s[0], s[1]); else ctx.scale(s, s); fn(); ctx.restore(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(36,38,46,0.12)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, wt = 700, fam = 'Fredoka') => `${wt} ${size}px "${fam}"`;
  const text = (ctx, s, x, y, size, col, align = 'center', fam) => { ctx.save(); ctx.font = font(size, 700, fam); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size) => { ctx.save(); ctx.font = font(size); const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const pill = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; let size = o.size || 64; while (measure(ctx, s, size) + size * 1.2 > W - 80) size -= 2; const wd = measure(ctx, s, size) + size * 1.2, h = size * 1.6;
    x = H.clamp(x, wd / 2 + 40, W - wd / 2 - 40);
    at(ctx, x, y, k, o.rot || 0, () => { longShadow(ctx, (c) => fillRR(ctx, -wd / 2, -h / 2, wd, h, h / 2, c || o.bg || C.cream), 15); text(ctx, s, 0, 4, size, o.col || C.ink); }); };
  const chip = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; const r = o.r || 60; at(ctx, x, y, k, o.rot || 0, () => { circle(ctx, 6, 10, r, 'rgba(36,38,46,0.25)'); circle(ctx, 0, 0, r, o.bg || C.amber); text(ctx, String(s), 0, 4, r * (o.fs || 1.0), o.col || C.ink); }); };
  const cam = (ctx, t, a, b, o = {}) => { const u = EI(t, a, b); let z = H.lerp(o.z0 ?? 1.02, o.z1 ?? 1.1, u); (o.punch || []).forEach((p) => { z *= 1 + (o.pk || 0.05) * EO(t, p - 0.04, p + 0.14) * (1 - 0.7 * ph(t, p + 0.3, p + 1)); });
    const cx = o.cx ?? 540, cy = o.cy ?? 900; ctx.translate(cx + H.lerp(0, o.dx || 0, u) + Math.sin(t * 1.3) * 9, cy + H.lerp(0, o.dy || 0, u) + Math.cos(t * 1.1) * 8); ctx.rotate(Math.sin(t * 0.8) * 0.007 + (o.tilt || 0)); ctx.scale(z, z); ctx.translate(-cx, -cy); };
  const gfill = (ctx, c0, c1, y0, y1 = HH + 700) => { const g = ctx.createLinearGradient(0, y0, 0, Math.min(y1, HH)); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-700, y0, W + 1400, y1 - y0); };
  const grad = (ctx, c0, c1, y0 = 0, y1 = HH) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, HH + 1400); };
  function stamp(ctx, s, x, y, k, rot = -0.1, col = C.rust, size = 96) { if (k <= 0.01) return; const sc = 1 + 1.2 * (1 - Math.min(1, k)); at(ctx, x, y, sc, rot, () => { ctx.globalAlpha = Math.min(1, k) * 0.92; ctx.font = font(size); const wd = ctx.measureText(s).width + 70, h = size * 1.5;
    ctx.lineWidth = 12; ctx.strokeStyle = col; rr(ctx, -wd / 2, -h / 2, wd, h, 18); ctx.stroke(); text(ctx, s, 0, 6, size, col); ctx.globalAlpha = 1; }); }

  // ---------- weather + props ----------
  const FLAKES = (() => { const r = H.rng('snow'), o = []; for (let i = 0; i < 90; i++) o.push([r.range(-100, 1180), r.range(0, 2100), r.range(4, 11), r.range(40, 110), r() * TAU]); return o; })();
  function snowfall(ctx, t, a = 0.85, n = 90) { ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < n; i++) { const [x0, y0, r, sp, p] = FLAKES[i]; const y = ((y0 + t * sp) % 2150) - 120, x = x0 + Math.sin(t * 0.7 + p) * 40; circle(ctx, x, y, r, C.white); } ctx.restore(); }
  function stars(ctx, t) { const r = H.rng('stars'); for (let i = 0; i < 40; i++) { const x = r.range(0, 1080), y = r.range(80, 900), tw = 0.4 + 0.4 * Math.sin(t * 2 + i); circle(ctx, x, y, r.range(2, 4), `rgba(255,255,255,${tw * 0.6})`); } }
  function bags(ctx, x0, x1, y, rows, s = 1, col = C.bag, colD = C.bagD) { for (let r = 0; r < rows; r++) { const yy = y - r * 46 * s, off = (r % 2) * 62 * s; for (let x = x0 - 130 * s + off; x < x1 + 130 * s; x += 124 * s) { fillRR(ctx, x, yy - 48 * s, 118 * s, 52 * s, 24 * s, r % 2 ? colD : col); line(ctx, [[x + 30 * s, yy - 26 * s], [x + 30 * s, yy - 18 * s]], 4 * s, 'rgba(0,0,0,0.12)'); } } }
  function wire(ctx, x0, x1, y, s = 1, col = C.wire, t = 0) { for (let x = x0; x <= x1; x += 220 * s) { line(ctx, [[x - 26 * s, y], [x + 26 * s, y - 120 * s]], 9 * s, C.post); line(ctx, [[x + 26 * s, y], [x - 26 * s, y - 120 * s]], 9 * s, C.post); }
    const pts = []; for (let x = x0 - 40; x <= x1 + 40; x += 8 * s) { const a = x / (40 * s); pts.push([x + Math.cos(a) * 18 * s, y - 70 * s + Math.sin(a) * 34 * s + Math.sin(t * 1.5 + x * 0.01) * 2]); } line(ctx, pts, 3.5 * s, col);
    const pts2 = []; for (let x = x0 - 40; x <= x1 + 40; x += 30 * s) pts2.push([x, y - 100 * s + ((x / (30 * s)) % 2 ? 6 : -6) * s]); line(ctx, pts2, 3 * s, col); }
  function flame(ctx, x, y, s, t, i, k = 1) { if (k <= 0.01) return; const f = 1 + 0.12 * Math.sin(t * 17 + i * 3.1) + 0.06 * Math.sin(t * 29 + i); circle(ctx, x, y - 8 * s, 30 * s * k, 'rgba(240,181,74,0.16)'); at(ctx, x, y, s * k, Math.sin(t * 9 + i) * 0.12, () => { ctx.beginPath(); ctx.moveTo(0, -30 * f); ctx.quadraticCurveTo(11, -8, 0, 4); ctx.quadraticCurveTo(-11, -8, 0, -30 * f); ctx.fillStyle = C.amber; ctx.fill(); ell(ctx, 0, -6, 4, 8, 0, C.flame); }); }
  // a small fir on the parapet; lit(i) -> 0..1 for each candle
  const CANDLES = [[-46, -60], [40, -66], [-26, -130], [30, -140], [-8, -196], [0, -250]];
  function fir(ctx, x, y, s, t, lit = () => 1, o = {}) { at(ctx, x, y, s, Math.sin(t * 1.1 + x) * 0.015, () => {
    fillRR(ctx, -12, -30, 24, 40, 6, C.leather); fillRR(ctx, -40, 0, 80, 26, 8, o.pot || C.bagD);
    [[0, -10, 96, 110], [0, -80, 78, 100], [0, -150, 60, 92], [0, -214, 40, 74]].forEach(([dx, dy, hw, h], i) => { poly(ctx, [[dx - hw, dy], [dx + hw, dy], [dx, dy - h]], i % 2 ? C.firD : C.fir); poly(ctx, [[dx, dy], [dx + hw, dy], [dx, dy - h]], i % 2 ? C.fir : C.firL); });
    CANDLES.forEach(([cx, cy], i) => { fillRR(ctx, cx - 5, cy - 22, 10, 24, 3, C.cream); const k = lit(i); if (k > 0.01) flame(ctx, cx, cy - 22, 0.8, t, i, k); else if (o.smoke != null) { const u = H.clamp((t - o.smoke - i * 0.12) / 1.6); if (u > 0 && u < 1) for (let j = 0; j < 4; j++) circle(ctx, cx + Math.sin(u * 8 + j) * 10, cy - 26 - u * 120 - j * 16, (5 + j * 2) * (1 - u * 0.5), `rgba(200,200,195,${(1 - u) * 0.5})`); } });
    circle(ctx, 0, -262, 9, C.brass); }); }
  function note(ctx, x, y, s, rot, col = C.cream, dbl = false) { at(ctx, x, y, s, rot, () => { ell(ctx, 0, 0, 22, 16, -0.35, col); line(ctx, [[18, -4], [18, -80]], 8, col, 'butt'); if (dbl) { ell(ctx, 56, -10, 22, 16, -0.35, col); line(ctx, [[74, -14], [74, -90]], 8, col, 'butt'); line(ctx, [[18, -80], [74, -90]], 14, col, 'butt'); } else { ctx.beginPath(); ctx.moveTo(18, -80); ctx.quadraticCurveTo(44, -60, 36, -34); ctx.lineWidth = 8; ctx.strokeStyle = col; ctx.stroke(); } }); }
  function notes(ctx, t, x0, y0, dir, k, col, seed = 0) { if (k <= 0.01) return; for (let i = 0; i < 6; i++) { const u = ((t * 0.32 + i / 6 + seed) % 1); const x = x0 + dir * u * 760, y = y0 - u * 380 + Math.sin(u * 9 + i) * 40; ctx.save(); ctx.globalAlpha = k * Math.min(1, u * 5) * (1 - u * 0.6); note(ctx, x, y, 1.05 - u * 0.35, Math.sin(t * 2 + i) * 0.2, col, i % 3 === 1); ctx.restore(); } }
  function ball(ctx, x, y, r, rot) { at(ctx, x, y, r / 40, rot, () => { circle(ctx, 0, 0, 40, '#8a5a36'); circle(ctx, -10, -12, 12, 'rgba(255,255,255,0.18)'); line(ctx, [[-38, -6], [38, 6]], 5, '#5a3a22'); line(ctx, [[-10, -38], [2, 38]], 5, '#5a3a22'); [[-20, 0], [14, 2]].forEach(([a]) => line(ctx, [[a - 6, -8], [a + 6, 8]], 3, '#d8c7a6')); }); }

  // ---------- soldier rig (feet at origin, faces +x; 3/4 view) ----------
  const SH = { f: [34, -452], b: [-26, -458] }, L1 = 125, L2 = 115;
  const armPts = (sx, sy, a1, a2) => { const ex = sx + Math.sin(a1) * L1, ey = sy + Math.cos(a1) * L1; return [[sx, sy], [ex, ey], [ex + Math.sin(a2) * L2, ey + Math.cos(a2) * L2]]; };
  function handOf(x, y, s, flip, a1, a2, by = 0, front = true) { const [sx, sy] = front ? SH.f : SH.b, p = armPts(sx, sy + by, a1, a2)[2]; return [x + (flip ? -1 : 1) * p[0] * s, y + p[1] * s]; }
  function soldier(ctx, x, y, s, t, o = {}) {
    const G = o.side === 'G', sd = o.seed || 0;
    const tun = o.tun || (G ? C.fg : C.khaki), tunD = o.tunD || (G ? C.fgD : C.khakiD), trou = G ? C.fgD : C.khakiD, put = G ? C.fgD : C.puttee, skin = o.skin || C.skin, skinD = o.skinD || C.skinD;
    at(ctx, x, y, [s * (o.flip ? -1 : 1), s], 0, () => {
      const br = Math.sin(t * 2.3 + sd) * 4, sit = o.pose === 'sit', by = (sit ? 120 : 0) + br * 0.5 + (o.by || 0);
      if (!o.noShadow) ell(ctx, 10, 4, 150, 18, 0, 'rgba(36,38,46,0.18)');
      // legs: thigh/shin angles from straight down, + = forward
      const legs = o.legs || (sit ? [[1.45, 0.05], [1.5, 0.1]] : o.walk != null ? (() => { const p = o.walk; return [[Math.sin(p) * 0.45, Math.sin(p) * 0.45 - Math.max(0, Math.cos(p)) * 0.5], [-Math.sin(p) * 0.45, -Math.sin(p) * 0.45 - Math.max(0, -Math.cos(p)) * 0.5]]; })() : [[0.06, -0.02], [-0.05, 0.02]]);
      legs.slice().reverse().forEach(([a, b], i) => { const hx = i ? 22 : -18, hy = -262 + by, kx = hx + Math.sin(a) * 140, ky = hy + Math.cos(a) * 140, fx = kx + Math.sin(b) * 130, fy = ky + Math.cos(b) * 130, d = i === 0;
        line(ctx, [[hx, hy], [kx, ky]], 60, d ? tunD : trou); line(ctx, [[kx, ky], [fx, fy]], 52, d ? C.boot : put); line(ctx, [[kx + Math.sin(b) * 40, ky + Math.cos(b) * 40], [fx, fy]], 52, d ? C.boot : put); ell(ctx, fx + 22, fy + 4, 46, 21, 0, C.boot); });
      // back arm
      const aB = o.armB || [-0.12 + Math.sin(t * 1.9 + sd) * 0.04, -0.05], aF = o.armF || [0.14 + Math.sin(t * 2.1 + sd) * 0.04, 0.06];
      const drawArm = (sx, sy, a, col) => { const pts = armPts(sx, sy, a[0], a[1]); line(ctx, pts.slice(0, 2), 46, col); line(ctx, pts.slice(1), 42, col); fillRR(ctx, pts[2][0] - 26, pts[2][1] - 20, 52, 18, 8, col); circle(ctx, pts[2][0], pts[2][1] + 4, 23, skin); return pts[2]; };
      const hb = drawArm(SH.b[0], SH.b[1] + by, aB, o.cape ? C.paperD : tunD); if (o.itemB) at(ctx, hb[0], hb[1], 1, 0, () => o.itemB(ctx));
      // torso
      if (o.cape) { fillRR(ctx, -100, -490 + by, 200, 260, 60, C.cream); }
      else { fillRR(ctx, -82, -486 + by, 164, 236, 54, tun); fillRR(ctx, -60, -430 + by, 44, 40, 8, tunD); fillRR(ctx, 16, -430 + by, 44, 40, 8, tunD); fillRR(ctx, -84, -284 + by, 168, 26, 8, C.leather); fillRR(ctx, -14, -288 + by, 28, 34, 6, C.brass);
        [-452, -404, -352].forEach((yy) => circle(ctx, 2, yy + by, 6, C.brass)); if (o.medals) { [[-48, -400], [-30, -400], [-12, -400]].forEach(([mx, my], i) => { fillRR(ctx, mx - 7, my + by - 16, 14, 14, 3, [C.rust, C.slate, C.holly][i]); circle(ctx, mx, my + by + 6, 7, C.brass); }); } if (o.tabs) { fillRR(ctx, -34, -486 + by, 22, 26, 5, C.rust); fillRR(ctx, 12, -486 + by, 22, 26, 5, C.rust); } }
      fillRR(ctx, -40, -498 + by, 80, 26, 10, o.cape ? C.cream : tunD);
      fillRR(ctx, -20, -526 + by, 40, 40, 12, skinD);
      // head
      const hx = 8, hy = -574 + by + (o.headY || 0), tilt = (o.tilt || 0) + Math.sin(t * 1.6 + sd) * 0.03;
      at(ctx, hx, hy, 1, tilt, () => {
        ell(ctx, -44, 6, 14, 20, 0, skinD); ell(ctx, 0, 0, 64, 72, 0, skin);
        if (o.hat === false) { ell(ctx, -4, -46, 66, 36, -0.1, o.hairC || C.hair); ell(ctx, -46, -14, 22, 36, 0.2, o.hairC || C.hair); }
        const lx = o.lookX ?? 3, ly = o.lookY ?? 0, blink = (t + sd * 0.83) % 3.3 < 0.12, wide = o.wide;
        [[16, -10], [46, -10]].forEach(([ex, ey], j) => { if (blink) line(ctx, [[ex - 9, ey], [ex + 9, ey]], 6, C.ink); else if (wide) { circle(ctx, ex, ey, 14, C.white); circle(ctx, ex + lx, ey + ly, 7.5, C.ink); } else { circle(ctx, ex + lx * 0.6, ey + ly * 0.6, 8, C.ink); circle(ctx, ex + 2 + lx * 0.6, ey - 3 + ly * 0.6, 2.5, C.white); } });
        const bw = o.brow || 'calm', bc = o.hat === false ? (o.hairC || C.hair) : C.hair2; [[16, -34], [46, -34]].forEach(([bx, byy], j) => { const tilt2 = bw === 'sad' ? (j ? -0.25 : 0.25) * -1 : bw === 'angry' ? (j ? -0.3 : 0.3) : bw === 'up' ? 0 : 0; const lift = bw === 'up' ? -8 : 0;
          at(ctx, bx, byy + lift, 1, tilt2, () => line(ctx, [[-11, 0], [11, 0]], 6, bc)); });
        ell(ctx, 60, 14, 13, 11, 0.2, skinD);
        const m = o.mouth || 'calm';
        if (o.mous) { ell(ctx, 38, 30, 20, 8, 0.1, o.mousC || C.hair2); ell(ctx, 58, 30, 16, 7, -0.1, o.mousC || C.hair2); }
        if (m === 'o') { const op = 0.7 + 0.3 * Math.abs(Math.sin(t * 3.2 + sd)); ell(ctx, 42, 46, 11, 15 * op, 0, C.mouth); }
        else if (m === 'shock') { ell(ctx, 42, 48, 12, 18, 0, C.ink); }
        else if (m === 'smile') { ctx.beginPath(); ctx.arc(40, 34, 17, 0.25, Math.PI - 0.45); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; ctx.stroke(); }
        else if (m === 'frown') { ctx.beginPath(); ctx.arc(40, 58, 14, Math.PI + 0.5, -0.5); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); }
        else line(ctx, [[30, 44], [52, 44]], 6, C.ink);
        if (o.hat !== false) {
          if (G && !o.cap) { // pickelhaube with cloth cover
            ell(ctx, -2, -50, 70, 44, 0, C.cover); ell(ctx, -6, -62, 52, 24, 0, C.coverD); ell(ctx, -6, -66, 48, 20, 0, C.cover);
            poly(ctx, [[30, -24], [96, -20], [90, -10], [28, -12]], C.leather); poly(ctx, [[-58, -30], [-84, -6], [-60, -2]], C.leather);
            ell(ctx, -2, -92, 13, 8, 0, C.brass); poly(ctx, [[-9, -92], [5, -92], [-2, -138]], C.brass);
          } else { // peaked cap
            const capC = G ? C.fgD : C.khakiD; fillRR(ctx, -66, -92, 136, 58, 26, capC); fillRR(ctx, -64, -48, 134, 18, 6, o.band || (G ? C.rust : C.khaki));
            poly(ctx, [[28, -34], [100, -28], [94, -16], [24, -22]], C.leather); if (o.band) circle(ctx, 24, -60, 8, C.brass);
          }
        }
      });
      // front arm (+ item)
      const hf = drawArm(SH.f[0], SH.f[1] + by, aF, o.cape ? C.cream : tun); if (o.itemF) at(ctx, hf[0], hf[1], 1, o.itemRot || 0, () => o.itemF(ctx));
    });
  }
  const BR = { side: 'B', seed: 0.3 }, GE = { side: 'G', seed: 1.7, mous: true };

  // ---------- backgrounds ----------
  function landscape(ctx, t, o = {}) { // snowy no-man's land, far parapet + tree
    grad(ctx, o.top || C.dawnT, o.bot || C.dawnB, -200, o.hy || 1150);
    if (o.night) stars(ctx, t); else circle(ctx, o.sunX ?? 820, o.sunY ?? 760, 90, 'rgba(255,240,220,0.55)');
    const hy = o.hy || 1080; // horizon / far parapet line
    poly(ctx, [[-600, hy + 30], [200, hy - 40], [600, hy], [1000, hy - 50], [1700, hy + 20], [1700, hy + 300], [-600, hy + 300]], o.night ? '#5d677a' : '#b7bfcb');
    bags(ctx, -300, 1400, hy + 40, 2, 0.6, o.night ? C.bagN : C.bagD, o.night ? C.bagND : '#7f6e50');
    if (o.tree !== false) fir(ctx, o.treeX ?? 540, hy - 14, o.treeS || 0.55, t, o.lit || (() => 1), { smoke: o.smoke });
    gfill(ctx, o.night ? C.snowN : C.snow, o.night ? C.snowND : C.snowS, hy + 40);
    ctx.fillStyle = o.night ? C.snowN : C.snow; ctx.fillRect(-700, hy + 40, W + 1400, 10);
    const r = H.rng('mud' + (o.seed || 0)); for (let i = 0; i < 9; i++) ell(ctx, r.range(-100, 1180), hy + 120 + r.range(0, 900), r.range(60, 160), r.range(14, 34), 0, o.night ? 'rgba(60,66,80,0.5)' : 'rgba(109,86,69,0.35)');
    if (o.wire !== false) { wire(ctx, -200, 230, hy + 210, 0.75, C.wire, t); wire(ctx, 860, 1300, hy + 230, 0.75, C.wire, t); }
  }
  function trenchWall(ctx, t, top, night) { // timber + sandbags seen from inside a trench
    grad(ctx, night ? C.nightT : C.duskT, night ? C.nightB : C.duskB, -200, top + 200);
    fillRR(ctx, -600, top, W + 1200, HH, 0, night ? '#4a3a2f' : C.mud);
    for (let i = 0; i < 9; i++) { const x = -60 + i * 150; fillRR(ctx, x, top + 30, 132, HH, 6, night ? (i % 2 ? '#5a4738' : '#524032') : (i % 2 ? '#7d6450' : '#735c49')); line(ctx, [[x + 30, top + 120], [x + 30, top + 1400]], 4, 'rgba(0,0,0,0.12)'); }
    bags(ctx, -200, 1300, top + 40, 3, 0.9, night ? C.bagN : C.bag, night ? C.bagND : C.bagD);
  }

  // ---------- aerial front ----------
  const ZZ = (x0, seed) => { const r = H.rng(seed), pts = []; for (let y = -300; y <= 2300; y += 110) pts.push([x0 + ((y / 110) % 2 ? 46 : -46) + r.range(-12, 12), y]); return pts; };
  const ZB = ZZ(270, 'zb'), ZG = ZZ(810, 'zg');
  const CRAT = (() => { const r = H.rng('crat'), o = []; for (let i = 0; i < 26; i++) o.push([r.range(380, 700), r.range(-100, 2050), r.range(30, 80)]); return o; })();
  function aerial(ctx, t, o = {}) {
    grad(ctx, C.mudL, C.mud); const r = H.rng('patch'); for (let i = 0; i < 30; i++) ell(ctx, r.range(-100, 1180), r.range(-100, 2050), r.range(40, 140), r.range(20, 60), r.range(0, 3), 'rgba(232,237,241,0.35)');
    CRAT.forEach(([x, y, rad]) => { ell(ctx, x, y, rad, rad * 0.8, 0, C.mudD); ell(ctx, x - rad * 0.12, y - rad * 0.12, rad * 0.7, rad * 0.55, 0, '#5e4a3b'); ctx.beginPath(); ctx.ellipse(x, y, rad, rad * 0.8, 0, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(232,237,241,0.4)'; ctx.stroke(); });
    [[ZB, C.khakiD], [ZG, C.fgD]].forEach(([pts, c], j) => { line(ctx, pts, 64, C.mudD); line(ctx, pts, 42, '#2f251e'); line(ctx, pts.map(([x, y]) => [x + (j ? -40 : 40), y]), 26, c); });
    const wr = (x0) => { const pts = []; for (let y = -300; y < 2300; y += 14) pts.push([x0 + Math.sin(y * 0.2) * 10, y]); line(ctx, pts, 3, C.wire); }; wr(380); wr(700);
  }

  // ---------- scenes ----------
  const S = {};
  const HK = { bx: 205, gx: 875, y: 1720, s: 1.35 };
  function handshake(ctx, t, o = {}) {
    const sh = t > (o.shakeFrom ?? -1) ? Math.sin(t * 7) * 0.05 : 0;
    soldier(ctx, HK.bx, HK.y, HK.s, t, { ...BR, armF: [1.0 + sh, 1.75 + sh], mouth: o.bm || 'smile', brow: 'up', wide: o.wide });
    soldier(ctx, HK.gx, HK.y, HK.s, t, { ...GE, flip: true, armF: [1.0 - sh, 1.75 - sh], mouth: o.gm || 'smile', brow: 'up' });
    const [hx, hy] = handOf(HK.bx, HK.y, HK.s, false, 1.0 + sh, 1.75 + sh, 0); circle(ctx, hx + 6, hy + 4, 30, C.skin); circle(ctx, hx - 14, hy - 2, 24, C.skin2);
  }
  S.hook = (ctx, t) => {
    landscape(ctx, t, { hy: 1040, treeS: 1.0 });
    const c1 = w(0, 'stop') - 0.08, c2 = w(0, 'sing') - 0.08;
    if (t < c1) cam(ctx, t, 0, c1, { z0: 1.06, z1: 1.14, cy: 1150, punch: [w(0, 'enemy')] });
    else if (t < c2) cam(ctx, t, c1, c2, { z0: 1.7, z1: 1.8, cy: 1180, cx: 540 });
    else cam(ctx, t, c2, CUT.date, { z0: 1.22, z1: 1.3, cy: 820, cx: 540, punch: [w(0, 'silent')] });
    handshake(ctx, t, { shakeFrom: 0 });
    notes(ctx, t, 600, 1000, 1, EO(t, w(0, 'sing') - 0.2, w(0, 'sing') + 0.3), C.cream, 0.1); notes(ctx, t, 480, 1000, -1, EO(t, w(0, 'silent') - 0.2, w(0, 'silent') + 0.3), C.cream, 0.6);
    snowfall(ctx, t, 0.8);
    const k = 1 - EO(t, 1.5, 1.72); if (k > 0.01) { ctx.save(); ctx.setTransform(BASE); pill(ctx, "CHRISTMAS IN NO-MAN'S LAND", 540, 330, k * (1 + 0.03 * Math.sin(t * 5)), { size: 80, bg: C.rust, col: C.cream }); ctx.restore(); }
  };
  S.date = (ctx, t) => {
    trenchWall(ctx, t, 520, false); cam(ctx, t, CUT.date, CUT.front, { z0: 1.0, z1: 1.12, cy: 980, punch: [w(1, '1914')] });
    snowfall(ctx, t, 0.6, 40);
    // calendar page nailed to the timber
    at(ctx, 540, 940, 1, -0.04 + Math.sin(t * 2.4) * 0.03, () => { longShadow(ctx, (c) => fillRR(ctx, -260, -300, 520, 600, 18, c || C.paper), 21);
      fillRR(ctx, -260, -300, 520, 130, [18, 18, 0, 0], C.rust); text(ctx, 'DECEMBER', 0, -232, 70, C.cream); text(ctx, '24', 0, 20, 300, C.ink); const ky = pop(t, w(1, '1914') - 0.1, 0.3); text(ctx, '1914', 0, 220, 90 * (0.75 + 0.25 * ky), C.rustD); circle(ctx, 0, -330, 16, C.wire); });
    // candle stub + mug on a shelf
    fillRR(ctx, 120, 1390, 520, 30, 6, C.leather); fillRR(ctx, 260, 1300, 46, 90, 8, C.cream); flame(ctx, 283, 1300, 1.6, t, 0); fillRR(ctx, 420, 1310, 96, 80, 14, C.slate); ctx.beginPath(); ctx.arc(520, 1350, 26, -1.2, 1.2); ctx.lineWidth = 12; ctx.strokeStyle = C.slate; ctx.stroke();
    // holly sprig on "eve"
    const kh = pop(t, w(1, 'eve') - 0.12, 0.35); if (kh > 0) at(ctx, 880, 1150, kh, 0.3, () => { [[-40, 0, -0.5], [40, 0, 0.5]].forEach(([dx, dy, r]) => ell(ctx, dx, dy, 56, 26, r, C.holly)); [[-10, -20], [12, -24], [0, -2]].forEach(([dx, dy]) => circle(ctx, dx, dy, 14, C.rust)); });
  };
  S.front = (ctx, t) => {
    cam(ctx, t, CUT.front, CUT.sentry, { z0: 1.12, z1: 1.0, cy: 960, punch: [w(1, 'mud'), w(1, 'gunfire')] }); aerial(ctx, t);
    // mud splats + gunfire puffs
    const km = pop(t, w(1, 'mud') - 0.08, 0.3); if (km > 0) [[480, 1100], [620, 820], [560, 1350]].forEach(([x, y], i) => { const u = ph(t, w(1, 'mud') - 0.08 + i * 0.07, w(1, 'mud') + 0.6); for (let j = 0; j < 6; j++) { const a = j / 6 * TAU + i; circle(ctx, x + Math.cos(a) * 70 * u, y + Math.sin(a) * 50 * u, 18 * (1 - u * 0.5), C.mudD); } circle(ctx, x, y, 34 * km, C.mudD); });
    const tg = w(1, 'gunfire') - 0.1; [[420, 700, 0], [660, 1180, 0.18], [520, 1500, 0.32], [610, 500, 0.45]].forEach(([x, y, d]) => { const u = ph(t, tg + d, tg + d + 0.9); if (u <= 0 || u >= 1) return; circle(ctx, x, y, 70 * (1 - u) + 10, `rgba(240,181,74,${(1 - u) * 0.7})`); for (let j = 0; j < 5; j++) circle(ctx, x + Math.sin(j * 2) * 50 * u, y - j * 22 * u, (40 + j * 10) * u, `rgba(185,182,173,${(1 - u) * 0.8})`); });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'THE WESTERN FRONT', 540, 330, pop(t, w(1, 'western') - 0.1), { size: 76, bg: C.cream });
    const k5 = pop(t, w(1, 'five') - 0.1, 0.3); chip(ctx, '5', 540, 560, k5, { r: 100, fs: 1.2, bg: C.amber }); pill(ctx, 'MONTHS', 540, 700, k5, { size: 50, bg: C.cream });
    pill(ctx, 'BRITISH', 230, 1440, 0.8, { size: 46, bg: C.khaki, col: C.cream }); pill(ctx, 'GERMAN', 850, 1440, 0.8, { size: 46, bg: C.fg, col: C.cream }); ctx.restore();
  };
  const LIGHTS = [70, 200, 330, 470, 610, 750, 880, 1010];
  S.sentry = (ctx, t) => {
    grad(ctx, C.nightT, C.nightB, -200, 980); stars(ctx, t); const cl = w(2, 'lights') - 0.1; if (t < cl) cam(ctx, t, CUT.sentry, cl, { z0: 1.02, z1: 1.08, cy: 900, cx: 640 }); else cam(ctx, t, cl, CUT.tree, { z0: 1.9, z1: 2.05, cy: 960, cx: 600, punch: [w(2, 'german')] });
    poly(ctx, [[-600, 990], [1700, 970], [1700, 1300], [-600, 1300]], '#5d677a'); bags(ctx, -300, 1400, 1000, 2, 0.5, C.bagN, C.bagND);
    const tl = w(2, 'lights') - 0.15; LIGHTS.forEach((x, i) => { const k = pop(t, tl + i * 0.11, 0.3); if (k <= 0) return; if (i % 2) fir(ctx, x, 960, 0.4 * k, t, () => 1); else { circle(ctx, x, 940, 60 * k, 'rgba(240,181,74,0.2)'); fillRR(ctx, x - 18, 916, 36, 46, 6, C.leather); circle(ctx, x, 934, 16 * k, C.amber); } });
    gfill(ctx, C.snowN, C.snowND, 1040); wire(ctx, -200, 1300, 1230, 0.6, '#2c2a2a', t);
    // British sentry peeking over his parapet, foreground
    soldier(ctx, 300, 2010, 1.85, t, { ...BR, lookX: 6, lookY: -2, wide: t > w(2, 'lights'), mouth: t > w(2, 'german') ? 'calm' : 'calm', brow: 'up', noShadow: true });
    bags(ctx, -200, 1300, 2060, 8, 1.25, C.bagN, C.bagND);
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'GERMAN TRENCHES', 540, 330, pop(t, w(2, 'german') - 0.1), { size: 70, bg: C.fg, col: C.cream }); ctx.restore();
  };
  S.tree = (ctx, t) => {
    grad(ctx, C.nightT, C.nightB); stars(ctx, t); cam(ctx, t, CUT.tree, CUT.song, { z0: 1.0, z1: 1.12, cy: 950, punch: [w(3, 'trees'), w(3, 'candles')] });
    bags(ctx, -300, 1400, 1420, 5, 1.2, C.bagN, C.bagND); const kt = 0.85 + 0.15 * pop(t, w(3, 'trees') - 0.12, 0.3);
    const tc = w(3, 'candles') - 0.15; fir(ctx, 540, 1180, 2.55 * kt, t, (i) => (i < 2 ? 1 : pop(t, tc + (i - 2) * 0.12, 0.25)));
    snowfall(ctx, t, 0.75);
  };
  function trenchRow(ctx, t, side, xs, flip, k) { xs.forEach((x, i) => soldier(ctx, x, 1900 + (i % 2) * 40, 1.3, t + i * 0.7, { ...(side === 'G' ? GE : BR), seed: i * 1.3 + (side === 'G' ? 1 : 3), flip, mous: side === 'G' ? i !== 1 : i === 2, skin: i === 1 ? C.skin2 : C.skin, skinD: i === 1 ? C.skin2D : C.skinD, mouth: k > 0.5 ? 'o' : 'calm', tilt: Math.sin(t * 1.4 + i) * 0.06, lookY: -4, noShadow: true })); }
  S.song = (ctx, t) => {
    grad(ctx, C.nightT, C.nightB, -200, 1300); stars(ctx, t); cam(ctx, t, CUT.song, CUT.back, { z0: 1.02, z1: 1.1, cy: 1100, cx: 460, punch: [w(4, 'silent')] });
    trenchRow(ctx, t, 'G', [200, 470, 740], true, ph(t, w(4, 'song') - 0.3, w(4, 'song')));
    bags(ctx, -200, 1300, 1600, 5, 1.0, C.bagN, C.bagND); fir(ctx, 880, 1380, 0.8, t); wire(ctx, 700, 1300, 1900, 0.9, '#2c2a2a', t);
    notes(ctx, t, 360, 1040, 1, EO(t, w(4, 'song') - 0.2, w(4, 'song') + 0.4), C.amber, 0.2);
    ctx.save(); ctx.setTransform(BASE); pill(ctx, '"STILLE NACHT"', 540, 330, pop(t, w(4, 'silent') - 0.1), { size: 80, bg: C.fg, col: C.cream }); ctx.restore();
    snowfall(ctx, t, 0.6, 50);
  };
  S.back = (ctx, t) => {
    grad(ctx, C.nightT, C.nightB, -200, 1300); stars(ctx, t); cam(ctx, t, CUT.back, CUT.morning, { z0: 1.06, z1: 1.12, cy: 1100, cx: 620, punch: [w(5, 'sang')] });
    trenchRow(ctx, t, 'B', [340, 610, 880], false, ph(t, w(5, 'sang') - 0.25, w(5, 'sang')));
    bags(ctx, -200, 1300, 1600, 5, 1.0, C.bagN, C.bagND);
    notes(ctx, t, 720, 1040, -1, EO(t, w(5, 'sang') - 0.2, w(5, 'sang') + 0.3), C.cream, 0.5); notes(ctx, t, -40, 900, 1, 0.7, C.amber, 0.1);
    snowfall(ctx, t, 0.6, 50);
  };
  S.morning = (ctx, t) => {
    landscape(ctx, t, { hy: 1000, treeS: 0.45, sunY: 900, seed: 2 }); cam(ctx, t, CUT.morning, CUT.meet, { z0: 1.0, z1: 1.1, cy: 1150, punch: [w(6, 'out')] });
    // German on the far side already standing, waving
    const kg = EO(t, w(6, 'men') - 0.2, w(6, 'men') + 0.6); soldier(ctx, 790, 1080 + (1 - kg) * 200, 0.42, t, { ...GE, flip: true, armF: [2.6 + Math.sin(t * 6) * 0.3, 2.9], mouth: 'smile' });
    bags(ctx, 560, 1100, 1110, 1, 0.42, C.bagD, '#7f6e50');
    // British soldier climbing his ladder in the foreground
    const u = EI(t, w(6, 'climbing') - 0.3, w(6, 'land')), y = H.lerp(2350, 1960, u);
    at(ctx, 300, 1500, 1, 0, () => { line(ctx, [[-90, 0], [-90, 520]], 22, C.post); line(ctx, [[90, 0], [90, 520]], 22, C.post); for (let i = 0; i < 5; i++) line(ctx, [[-90, 60 + i * 100], [90, 60 + i * 100]], 16, C.post); });
    soldier(ctx, 300, y, 1.5, t, { ...BR, armF: [2.7 - u * 0.5, 2.9 - u * 0.4], armB: [-2.6 + u * 0.4, -2.9], lookX: 6, wide: true, mouth: u > 0.7 ? 'smile' : 'calm', brow: 'up', noShadow: true });
    gfill(ctx, C.snow, C.snowS, 1560); bags(ctx, -200, 1300, 1600, 2, 1.1, C.bag, C.bagD);
    snowfall(ctx, t, 0.5, 40);
  };
  S.meet = (ctx, t) => {
    landscape(ctx, t, { hy: 960, treeS: 0.42, sunY: 820, seed: 3 }); cam(ctx, t, CUT.meet, CUT.swap, { z0: 1.04, z1: 1.12, cy: 1250, punch: [w(6, 'ordered')] });
    const u = EO(t, CUT.meet, CUT.swap + 0.2), wp = t * 7;
    soldier(ctx, H.lerp(160, 360, u), 1700, 1.15, t, { ...BR, walk: wp, armF: [0.5 * Math.sin(wp), 0.2], armB: [-0.5 * Math.sin(wp), -0.1], mouth: 'smile', brow: 'up' });
    soldier(ctx, H.lerp(920, 720, u), 1700, 1.15, t, { ...GE, flip: true, walk: wp + 1, armF: [2.4 + Math.sin(t * 6) * 0.25, 2.8], mouth: 'smile', brow: 'up' });
    ctx.save(); ctx.setTransform(BASE); stamp(ctx, 'NO ORDERS', 540, 520, EO(t, w(6, 'ordered') - 0.12, w(6, 'ordered') + 0.12), -0.12, C.rust, 110); ctx.restore();
  };
  const CIGAR = (ctx) => { at(ctx, 0, 0, 1, -0.2, () => { fillRR(ctx, -50, -12, 100, 24, 12, '#7b4a2c'); fillRR(ctx, -8, -13, 18, 26, 3, C.rust); circle(ctx, 50, 0, 10, '#b8b2a5'); }); };
  const BUTTON = (ctx) => { circle(ctx, 0, 0, 24, C.brass); circle(ctx, 0, 0, 16, '#a9823d'); circle(ctx, -6, -6, 5, '#e6c37a'); };
  const JAR = (ctx) => { at(ctx, 0, -10, 1, 0.1, () => { fillRR(ctx, -38, -60, 76, 110, 28, '#c8b48e'); fillRR(ctx, -38, -60, 76, 46, [28, 28, 6, 6], '#7b5a3a'); fillRR(ctx, -12, -84, 24, 28, 6, '#7b5a3a'); }); };
  S.swap = (ctx, t) => {
    grad(ctx, C.dawnT, C.dawnB, 0, 1400); cam(ctx, t, CUT.swap, CUT.barber, { z0: 1.05, z1: 1.14, cy: 1100, punch: [w(7, 'cigars'), w(7, 'buttons'), w(7, 'rum')] });
    gfill(ctx, C.snow, C.snowS, 1500);
    soldier(ctx, 120, 2150, 2.0, t, { ...BR, armF: [1.25, 1.6], mouth: 'smile', brow: 'up', noShadow: true });
    soldier(ctx, 960, 2150, 2.0, t, { ...GE, flip: true, armF: [1.25, 1.6], mouth: 'smile', brow: 'up', noShadow: true });
    const hb = handOf(120, 2150, 2.0, false, 1.25, 1.6), hg = handOf(960, 2150, 2.0, true, 1.25, 1.6);
    const items = [[CIGAR, w(7, 'cigars'), 1], [BUTTON, w(7, 'buttons'), -1], [JAR, w(7, 'rum'), 1]];
    items.forEach(([fn, tw, dir], i) => { const u = EI(t, tw - 0.25, tw + 0.35); if (t < tw - 0.25) return; const from = dir > 0 ? hg : hb, to = dir > 0 ? hb : hg, x = H.lerp(from[0], to[0], u), y = H.lerp(from[1], to[1], u) - Math.sin(u * Math.PI) * 260;
      // after landing, park the item in a row above the hands
      const park = EO(t, tw + 0.4, tw + 0.75), px = 330 + i * 210, py = 760; at(ctx, H.lerp(x, px, park), H.lerp(y, py, park), 2.2, 0, () => fn(ctx)); });
  };
  const SC = (ctx) => { const o = 0.25 + 0.25 * Math.abs(Math.sin(gT * 14)); [o, -o].forEach((a) => at(ctx, 0, 0, 1, a, () => { fillRR(ctx, 0, -6, 120, 12, 6, '#b9c0c8'); ctx.beginPath(); ctx.arc(-22, 0, 18, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke(); })); };
  let gT = 0;
  S.barber = (ctx, t) => {
    gT = t; grad(ctx, C.dawnT, C.dawnB, 0, 1300); if (t < w(8, 'german') - 0.08) cam(ctx, t, CUT.barber, w(8, 'german'), { z0: 1.02, z1: 1.1, cy: 1150, cx: 520, punch: [w(8, 'haircut')], pk: 0.07 }); else cam(ctx, t, w(8, 'german') - 0.08, CUT.ball, { z0: 1.5, z1: 1.6, cy: 860, cx: 600 });
    gfill(ctx, C.snow, C.snowS, 1380); wire(ctx, 700, 1400, 1380, 0.7, C.wire, t);
    fillRR(ctx, 240, 1530, 300, 170, 14, C.leather); line(ctx, [[250, 1600], [530, 1600]], 6, 'rgba(0,0,0,0.25)'); text(ctx, 'S.A.A.', 390, 1650, 40, '#3a2c20');
    soldier(ctx, 340, 1720, 1.35, t, { ...BR, pose: 'sit', hat: false, hairC: C.hair, cape: true, armF: [0.9, 0.0], armB: [0.8, 0.0], mouth: t > w(8, 'haircut') + 0.3 ? 'smile' : 'calm', lookX: 4, brow: 'up', tilt: -0.08 });
    const sa = 0.55 + Math.sin(t * 3) * 0.08; soldier(ctx, 790, 1720, 1.35, t, { ...GE, flip: true, hat: false, hairC: C.hair2, armF: [sa + 1.2, 2.35], armB: [0.6, 1.4], itemF: SC, itemRot: 2.8, mouth: 'smile', brow: 'up', lookY: 4 });
    // falling hair tufts
    for (let i = 0; i < 10; i++) { const u = ((t * 0.7 + i / 10) % 1); if (t < CUT.barber + 0.1) continue; at(ctx, 470 + Math.sin(i * 3.1) * 70 + Math.sin(t * 2 + i) * 20, 900 + u * 560, 1, u * 4 + i, () => { line(ctx, [[-14, 0], [14, -4]], 6, C.hair); line(ctx, [[-10, 8], [16, 4]], 5, C.hair); }); }
    // "before the war": a small photo of his old shop
    const kp = pop(t, w(8, 'before') - 0.25, 0.35); if (kp > 0) at(ctx, 800, 720, kp, 0.08, () => { longShadow(ctx, (c) => fillRR(ctx, -190, -170, 380, 340, 12, c || C.cream), 18);
      fillRR(ctx, -160, -140, 320, 230, 6, '#cbb48e'); fillRR(ctx, -130, -40, 150, 130, 4, '#9c845f'); text(ctx, 'BARBER', 0, -100, 40, '#5a4330');
      at(ctx, 110, 20, 1, 0, () => { fillRR(ctx, -14, -80, 28, 150, 12, C.cream); for (let j = 0; j < 4; j++) poly(ctx, [[-14, -70 + j * 38 + ((t * 30) % 38)], [14, -84 + j * 38 + ((t * 30) % 38)], [14, -70 + j * 38 + ((t * 30) % 38)], [-14, -56 + j * 38 + ((t * 30) % 38)]], C.rust); });
      text(ctx, 'BEFORE THE WAR', 0, 128, 34, C.ink); });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'A HAIRCUT?!', 540, 330, pop(t, w(8, 'haircut') - 0.1), { size: 92, bg: C.amber }); ctx.restore();
  };
  S.ball = (ctx, t) => {
    landscape(ctx, t, { hy: 900, treeS: 0.38, sunY: 760, seed: 5, wire: false }); cam(ctx, t, CUT.ball, CUT.score, { z0: 1.04, z1: 1.12, cy: 1250, punch: [w(9, 'ball')] });
    // caps as goalposts
    [[120, 1500], [330, 1520]].forEach(([x, y]) => at(ctx, x, y, 0.9, 0, () => { fillRR(ctx, -60, -40, 120, 46, 20, C.khakiD); poly(ctx, [[30, 0], [90, 4], [84, 14], [26, 10]], C.leather); }));
    const tb = w(9, 'brought') - 0.25, u = EI(t, tb, tb + 0.7), bx = H.lerp(1200, 540, u), by = 1330 - Math.abs(Math.sin(u * Math.PI * 2.2)) * 220 * (1 - u * 0.5);
    const run = t * 9;
    [[170, 'B', 0], [400, 'G', 1], [700, 'G', 2], [930, 'B', 3]].forEach(([x, sd, i]) => { const chase = EO(t, tb + 0.4, tb + 1.4), tx = x + (i < 2 ? 1 : -1) * 60 * chase; soldier(ctx, tx, 1640 + (i % 2) * 30, 1.0, t, { ...(sd === 'G' ? GE : BR), seed: i * 1.7, flip: i >= 2, walk: run + i, armF: [0.6 * Math.sin(run + i), 0.4], armB: [-0.6 * Math.sin(run + i), -0.3], mouth: 'smile', brow: 'up', skin: i === 3 ? C.skin2 : C.skin, skinD: i === 3 ? C.skin2D : C.skinD }); });
    if (t > tb) { ell(ctx, bx, 1480, 46, 12, 0, 'rgba(36,38,46,0.2)'); ball(ctx, bx, by, 64, -t * 8); }
    snowfall(ctx, t, 0.5, 40);
  };
  S.score = (ctx, t) => {
    grad(ctx, '#5f6b80', '#3e4757'); cam(ctx, t, CUT.score, CUT.count, { z0: 1.02, z1: 1.1, cy: 960, punch: [w(10, 'three'), w(10, 'two')], pk: 0.07 });
    at(ctx, 540, 1000, 1, -0.05 + Math.sin(t * 1.5) * 0.012, () => { longShadow(ctx, (c) => fillRR(ctx, -400, -500, 800, 1000, 16, c || C.paper), 24);
      text(ctx, 'Weihnachten 1914', 0, -410, 76, '#3b3f55', 'center', 'Caveat');
      const r = H.rng('scrib'); for (let i = 0; i < 6; i++) { const y = -320 + i * 56, pts = []; for (let x = -320; x < 320 - (i === 5 ? 260 : 0); x += 12) pts.push([x, y + Math.sin(x * 0.12 + i) * 8 + r.range(-3, 3)]); line(ctx, pts, 5, 'rgba(59,63,85,0.55)'); }
      const k3 = pop(t, w(10, 'three') - 0.1, 0.3), k2 = pop(t, w(10, 'two') - 0.08, 0.3), kd = pop(t, w(10, 'to') - 0.08, 0.25);
      const lab = t < w(10, 'three') - 0.1 ? '?' : null; if (lab) text(ctx, '?  –  ?', 0, 110, 220, 'rgba(59,63,85,0.4)', 'center', 'Caveat');
      if (k3 > 0) at(ctx, -190, 110, k3, -0.05, () => text(ctx, '3', 0, 0, 300, C.ink, 'center', 'Caveat')); if (kd > 0) text(ctx, '–', 0, 110, 220 * kd, C.ink, 'center', 'Caveat'); if (k2 > 0) at(ctx, 190, 110, k2, 0.05, () => text(ctx, '2', 0, 0, 300, C.ink, 'center', 'Caveat'));
      // side icons: spiked helmet vs British cap
      at(ctx, -200, 270, 1.1, 0, () => { ell(ctx, 0, 0, 70, 44, 0, C.cover); poly(ctx, [[-8, -40], [8, -40], [0, -90]], C.brass); poly(ctx, [[30, 22], [96, 26], [90, 36], [28, 34]], C.leather); });
      at(ctx, 200, 270, 1.1, 0, () => { fillRR(ctx, -66, -30, 136, 58, 26, C.khakiD); poly(ctx, [[28, 24], [100, 30], [94, 42], [24, 36]], C.leather); });
      text(ctx, 'GERMANS', -200, 350, 44, C.fgD); text(ctx, 'BRITISH', 200, 350, 44, C.khakiD); });
    // pen bobbing at the corner
    at(ctx, 960, 640 + Math.sin(t * 6) * 10, 1, -0.5, () => { fillRR(ctx, -20, -260, 40, 260, 14, '#2f3440'); poly(ctx, [[-14, 0], [14, 0], [0, 50]], C.brass); });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, "ONE OFFICER'S LETTER", 540, 330, pop(t, w(10, 'wrote') - 0.1), { size: 62, bg: C.cream }); ctx.restore();
  };
  const PAIRS = (() => { const r = H.rng('pairs'), o = []; for (let i = 0; i < 70; i++) o.push([r.range(440, 640), r.range(-60, 1980), r() * TAU]); return o; })();
  S.count = (ctx, t) => {
    cam(ctx, t, CUT.count, CUT.generals, { z0: 1.0, z1: 1.1, cy: 960, punch: [w(11, 'thousand')] }); aerial(ctx, t);
    const tc = w(11, 'hundred') - 0.15, frac = EI(t, CUT.count + 0.2, tc + 1.0), n = Math.floor(PAIRS.length * frac);
    PAIRS.forEach(([x, y, a], i) => { if (i >= n) return; const k = pop(t, CUT.count + 0.2 + (i / PAIRS.length) * (tc + 1.0 - CUT.count - 0.2), 0.25); circle(ctx, x - 14, y, 15 * k, C.khakiL); circle(ctx, x + 14, y + Math.sin(t * 3 + a) * 3, 15 * k, C.fgL); });
    ctx.save(); ctx.setTransform(BASE); const cnt = Math.round(100000 * EI(t, tc, tc + 0.9) / 1000) * 1000;
    pill(ctx, t < tc ? 'HOW MANY?' : '≈ ' + cnt.toLocaleString('en-US'), 540, 340, 0.8 + 0.2 * pop(t, tc, 0.3), { size: 96, bg: C.amber });
    pill(ctx, 'AN ESTIMATE', 540, 520, pop(t, w(11, 'historians') - 0.1), { size: 50, bg: C.cream }); ctx.restore();
  };
  S.generals = (ctx, t) => {
    cam(ctx, t, CUT.generals, CUT.never, { z0: 1.02, z1: 1.08, cy: 1000, punch: [w(12, 'horrified'), w(12, 'never')] });
    const kh = t > w(12, 'horrified') - 0.15;
    [[0, '#8f8a73', BR, false, 360], [540, '#7d8584', GE, true, 720]].forEach(([x0, bg, base, flip, sx], i) => { ctx.save(); ctx.beginPath(); ctx.rect(i ? 540 : -700, -600, 1240, HH + 1200); ctx.clip(); grad(ctx, bg, i ? '#5f6766' : '#6f6a56');
      for (let j = 0; j < 4; j++) fillRR(ctx, x0 + 40 + j * 130, 520, 90, 500, 10, 'rgba(255,255,255,0.07)');
      soldier(ctx, i ? 800 : 280, 2150, 1.9, t, { ...base, cap: true, band: C.rust, tabs: true, medals: true, mous: true, mousC: i ? '#ddd6c8' : '#cfc6b4', flip, wide: kh, mouth: kh ? 'shock' : 'calm', brow: kh ? 'angry' : 'calm', armF: [1.3, 2.0], itemF: (c) => { at(c, 40, -30, 1, 0.1, () => { fillRR(c, -10, -110, 150, 190, 8, C.paper); text(c, 'TRUCE', 64, -70, 34, C.rust); for (let k = 0; k < 4; k++) line(c, [[10, -30 + k * 26], [120, -30 + k * 26]], 5, 'rgba(36,38,46,0.4)'); }); } });
      ctx.restore(); });
    line(ctx, [[540, -100], [540, 2100]], 14, C.ink);
    ctx.save(); ctx.setTransform(BASE); stamp(ctx, 'NEVER AGAIN', 540, 560, EO(t, w(12, 'ordered') - 0.15, w(12, 'ordered') + 0.1), -0.1, C.rust, 112); ctx.restore();
  };
  S.never = (ctx, t) => {
    const tn = w(13, 'never') - 0.05;
    landscape(ctx, t, { night: true, top: C.nightT, bot: C.nightB, hy: 1060, treeS: 1.25, lit: (i) => 1 - ph(t, tn + i * 0.12, tn + i * 0.12 + 0.15), smoke: tn, seed: 7 });
    // a faint, distant flash: the war again
    const tf = w(13, 'that') - 0.1, u = ph(t, tf, tf + 0.8); if (u > 0 && u < 1) { ctx.save(); ctx.globalAlpha = (1 - u) * 0.5; grad(ctx, 'rgba(240,181,74,0)', 'rgba(240,181,74,0.6)', 700, 1100); ctx.restore(); }
    snowfall(ctx, t, 0.7);
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'NOT LIKE 1914', 540, 340, pop(t, w(13, 'not') - 0.1), { size: 74, bg: C.cream }); ctx.restore();
  };
  // camera for 'never' is a slow push: applied in ORDER drawing wrapper below
  S.end = (ctx, t) => {
    landscape(ctx, t, { hy: 1000, treeS: 0.55, treeX: 760, sunY: 820, seed: 9 }); cam(ctx, t, CUT.end, CUT.loop, { z0: 1.04, z1: 1.16, cy: 1250, cx: 420, punch: [w(14, 'climbed')] });
    at(ctx, 360, 1480, 1, 0, () => { line(ctx, [[-90, 0], [-90, 520]], 22, C.post); line(ctx, [[90, 0], [90, 520]], 22, C.post); for (let i = 0; i < 5; i++) line(ctx, [[-90, 60 + i * 100], [90, 60 + i * 100]], 16, C.post); });
    soldier(ctx, 640, 1040, 0.5, t, { ...GE, flip: true, armF: [2.6 + Math.sin(t * 6) * 0.3, 2.9], mouth: 'smile' }); bags(ctx, 480, 820, 1070, 1, 0.45, C.bagD, '#7f6e50');
    soldier(ctx, 360, 2000, 1.55, t, { ...BR, armF: [1.3, 1.7], lookX: 7, lookY: -2, brow: 'up', mouth: 'calm', noShadow: true });
    gfill(ctx, C.snow, C.snowS, 1600); bags(ctx, -200, 1300, 1640, 2, 1.1, C.bag, C.bagD);
    ctx.save(); ctx.setTransform(BASE); chip(ctx, '?', 860, 620, pop(t, w(14, 'climbed') - 0.12, 0.3), { r: 100, fs: 1.5, bg: C.amber, rot: Math.sin(t * 4) * 0.1 });
    pill(ctx, 'WOULD YOU?', 540, 340, pop(t, w(14, 'would') - 0.1), { size: 96, bg: C.rust, col: C.cream }); ctx.restore();
    snowfall(ctx, t, 0.6, 50);
  };
  S.loop = (ctx, t) => { landscape(ctx, t, { hy: 1040, treeS: 1.0 }); cam(ctx, t, CUT.loop, DURATION, { z0: 1.05, z1: 1.06, cy: 1150 }); handshake(ctx, t, { shakeFrom: 0 }); snowfall(ctx, t, 0.8); };

  // ---------- captions ----------
  const NUM = { three: '3', two: '2' };
  const CAPS = (() => { const out = []; P.forEach((p) => { const tx = p.t.split(/\s+/); let g = []; const flush = (j) => { if (g.length) out.push({ s: g[0][1], e: j + 1 < p.w.length ? p.w[j + 1][1] : p.e + 0.25, grp: g.filter((q) => q[0]) }); g = []; };
      tx.forEach((s, j) => { let lab = s.replace(/[.,:!?]/g, ''); if (NUM[lab.toLowerCase()]) lab = NUM[lab.toLowerCase()]; g.push([lab, p.w[j][1]]); const weak = /^(a|an|the|his|her|its|to|of|in|into|from|got|were|was|out|no|man's|one|and|if|that|you|your|world|war|stop|been|brought)$/i.test(lab) || (j + 1 < tx.length && /[.,:?!]$/.test(tx[j + 1])); if ((g.length >= 3 && !weak) || g.length >= 5 || /[.,:?!]$/.test(s)) flush(j); }); flush(tx.length - 1); }); return out; })();
  const CUTS = Object.values(CUT);
  function captions(ctx, t) {
    if (t < 1.72) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c || !c.grp.length) return; const last = c.grp[c.grp.length - 1][1];
    if (CUTS.some((x) => x > last + 0.05 && t >= x)) return;
    const size = 90; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 110) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, 1560); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.flame : C.white; ctx.globalAlpha = on ? 1 : 0.6; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }
  // ---------- transitions: snow-puff wipes, whips, cuts ----------
  const ORDER = [['hook', 0], ['date', CUT.date, 'puff', 540, 1100], ['front', CUT.front, 'whip'], ['sentry', CUT.sentry, 'puff', 540, 900], ['tree', CUT.tree, 'cut'], ['song', CUT.song, 'whip'],
    ['back', CUT.back, 'whip'], ['morning', CUT.morning, 'puff', 540, 1000], ['meet', CUT.meet, 'cut'], ['swap', CUT.swap, 'cut'], ['barber', CUT.barber, 'whip'], ['ball', CUT.ball, 'puff', 540, 1100],
    ['score', CUT.score, 'whip'], ['count', CUT.count, 'puff', 540, 900], ['generals', CUT.generals, 'cut'], ['never', CUT.never, 'puff', 540, 1000], ['end', CUT.end, 'puff', 540, 1100], ['loop', CUT.loop, 'cut']];
  const HALF = { puff: 0.18, whip: 0.13, cut: 0 }; let GRN = null, BASE = null;
  function draw1(ctx, n, t) { ctx.save(); BASE = ctx.getTransform(); if (n === 'never') { cam(ctx, t, CUT.never, CUT.end, { z0: 1.0, z1: 1.1, cy: 1000 }); } S[n](ctx, t); ctx.restore(); }
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + HALF[ORDER[i + 1][2]]) i++;
    const cur = ORDER[i], nx = ORDER[i + 1], draw = (n) => draw1(ctx, n, t);
    if (nx && nx[2] !== 'cut' && t >= nx[1] - HALF[nx[2]]) { const h = HALF[nx[2]], u = EI(t, nx[1] - h, nx[1] + h);
      if (nx[2] === 'whip') { [[cur[0], -u * W], [nx[0], (1 - u) * W]].forEach(([n, x]) => { ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W, HH); ctx.clip(); ctx.translate(x, 0); draw(n); ctx.restore(); }); }
      else { const x = nx[3] || 540, y = nx[4] || 900, r = u * 1450; draw(cur[0]); if (r > 1) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); draw(nx[0]); ctx.restore();
        for (let j = 0; j < 16; j++) { const a = (j / 16) * TAU + u * 2; circle(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, 70 + (j % 3) * 30, j % 2 ? C.snow : C.snowS); } } }
    } else draw(cur[0]);
    captions(ctx, t); H.vignette(ctx, Wd, Hd, 0.2, '36,38,46');
    if (!GRN || GRN.width !== Wd) { GRN = H.layer(Wd, Hd); const gc = GRN.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 7, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.abs(n) * (n > 0 ? 3 : 1.2); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GRN, 0, 0);
  }
  // ---------- sound: synthesized from the kit, modelled on the real sources ----------
  function scoreSound(k) {
    const pp = (t, f = 620, g = 0.4, minor = true) => k.play('pop', Math.max(0, t), { f, gain: g, minor });
    // "Silent Night" (Gruber, 1818, public domain): G A G E | G A G E, 6/8, eighth = 0.3 s, as a music-box / harmonium line
    const SN = [['G4', 3], ['A4', 1], ['G4', 2], ['E4', 6], ['G4', 3], ['A4', 1], ['G4', 2], ['E4', 6]];
    const melody = (t0, g = 0.5, oct = 1, pan = 0, n = 8, e = 0.3) => { let tt = t0; SN.slice(0, n).forEach(([nt, d]) => { const f = ({ G4: 392, A4: 440, E4: 329.63 })[nt] * oct; k.tone(tt, { f, type: 'triangle', dur: d * e + 0.4, gain: 0.07 * g, a: 0.02, hold: d * e * 0.7, verb: 0.35, pan, bus: 'music' }); k.tone(tt, { f: f * 2, dur: d * e, gain: 0.02 * g, a: 0.01, verb: 0.35, pan, bus: 'music' }); tt += d * e; }); };
    const boots = (t, n = 4, g = 0.4, rate = 0.32) => { for (let i = 0; i < n; i++) k.noise(t + i * rate, { dur: 0.09, color: 'pink', filter: 'lowpass', f: 900, gain: 0.25 * g, a: 0.005, minor: true }); }; // boots crunching snow
    const wind = (t, d, g = 0.4) => k.noise(t, { dur: d, color: 'pink', filter: 'bandpass', f: [[0, 500], [d * 0.5, 900], [d, 450]], q: 0.6, gain: 0.12 * g, a: d * 0.3, bus: 'amb' });
    ORDER.slice(1).forEach(([, c, m]) => { if (m === 'whip') k.play('whoosh', c - 0.2, { dur: 0.42, gain: 0.35, top: 1500 }); else if (m === 'puff') k.play('whoosh', c - 0.22, { dur: 0.5, gain: 0.3, top: 800 }); else k.play('swish', c - 0.05, { dur: 0.14, gain: 0.2, minor: true }); });
    wind(0, 5.2, 0.6); boots(0.05, 2, 0.5); melody(w(0, 'sing') - 0.1, 0.45, 1, 0.2, 4, 0.22);
    // date: page flutter, candle; front: mud, guns
    k.play('paper', CUT.date + 0.1, { dur: 0.3, gain: 0.3 }); k.play('tock', w(1, '1914') - 0.05, { f: 420, gain: 0.35 }); pp(w(1, 'eve') - 0.1, 520, 0.35, false);
    k.play('pop', w(1, 'five') - 0.08, { f: 480, gain: 0.45 });
    for (let i = 0; i < 3; i++) k.noise(w(1, 'mud') - 0.08 + i * 0.07, { dur: 0.12, color: 'brown', filter: 'lowpass', f: 600, gain: 0.35, a: 0.004 });
    [0, 0.18, 0.32, 0.45].forEach((d, i) => k.play('thud', w(1, 'gunfire') - 0.1 + d, { f: 70 + i * 8, gain: 0.35 - i * 0.05, minor: i > 0 }));
    // lights popping on, one by one; candles: match strike + flicker
    const tl = w(2, 'lights') - 0.15; LIGHTS.forEach((x, i) => k.play('blip', tl + i * 0.11, { f: ['C5', 'E5', 'G5', 'C6'][i % 4], type: 'sine', dur: 0.12, gain: 0.35, minor: true }));
    wind(CUT.sentry, 4, 0.5); pp(w(2, 'german') - 0.1, 460, 0.35, false);
    k.noise(w(3, 'trees') - 0.12, { dur: 0.25, color: 'pink', filter: 'bandpass', f: 1800, q: 1, gain: 0.12, minor: true });
    const tc = w(3, 'candles') - 0.15; for (let i = 0; i < 4; i++) { k.noise(tc + i * 0.12, { dur: 0.06, filter: 'highpass', f: 2500, gain: 0.25, a: 0.001 }); k.noise(tc + i * 0.12 + 0.03, { dur: 0.22, color: 'pink', filter: 'bandpass', f: 1100, q: 0.8, gain: 0.12, a: 0.01, minor: true }); }
    // the carol from the German side (pan right), answered from the British side (pan left)
    melody(w(4, 'song') - 0.1, 0.9, 1, 0.35, 8, 0.3); melody(w(5, 'sang') - 0.1, 0.8, 0.5, -0.35, 4, 0.3); k.play('ding', w(4, 'silent') - 0.05, { f: 'G5', gain: 0.15 });
    // morning: ladder rungs, boots on frozen ground, the stamp
    for (let i = 0; i < 4; i++) k.play('tock', w(6, 'climbing') - 0.2 + i * 0.28, { f: 300 + i * 20, gain: 0.35, minor: true }); boots(w(6, 'land') - 0.1, 3, 0.6);
    boots(CUT.meet + 0.05, 6, 0.6, 0.2); k.play('stamp', w(6, 'ordered') - 0.1, { gain: 0.6 });
    // swap: three objects changing hands
    k.play('swish', w(7, 'cigars') - 0.25, { dur: 0.25, gain: 0.3 }); k.play('slap', w(7, 'cigars') + 0.1, { gain: 0.2 }); k.play('click', w(7, 'buttons') + 0.05, { f: 3200, gain: 0.45 }); k.play('tick', w(7, 'buttons') + 0.12, { f: 6000, gain: 0.35 });
    k.play('tock', w(7, 'rum') + 0.08, { f: 260, gain: 0.45 }); k.noise(w(7, 'rum') + 0.14, { dur: 0.3, color: 'pink', filter: 'bandpass', f: 700, q: 3, gain: 0.1, minor: true });
    // barber: scissors snipping, cloth
    k.noise(CUT.barber + 0.05, { dur: 0.25, color: 'pink', filter: 'bandpass', f: 1500, q: 0.8, gain: 0.15 }); for (let i = 0; i < 14; i++) { const tt = w(8, 'haircut') - 0.2 + i * 0.22; k.noise(tt, { dur: 0.03, filter: 'highpass', f: 4200, gain: 0.3, a: 0.001, minor: i % 3 > 0 }); k.noise(tt + 0.02, { dur: 0.02, filter: 'bandpass', f: 2600, q: 4, gain: 0.25, minor: true }); }
    k.play('riser', w(8, 'haircut') - 0.75, { dur: 0.7, gain: 0.16 }); k.play('impact', w(8, 'haircut') - 0.05, { gain: 0.4 }); k.play('paper', w(8, 'before') - 0.25, { dur: 0.3, gain: 0.3 });
    // ball: leather bounces, kicks, laughter-free cheer is not synthesizable: keep it to the ball
    const tb = w(9, 'ball') - 0.5; [0.12, 0.33, 0.52, 0.66].forEach((d, i) => k.play('thud', tb + d, { f: 180 - i * 10, gain: 0.32 - i * 0.04 })); boots(tb + 0.4, 6, 0.6, 0.15);
    // score: pen scratches + the number
    k.play('stroke', w(10, 'wrote') - 0.1, { dur: 0.3, material: 'pen', gain: 0.4 }); k.play('pop', w(10, 'three') - 0.1, { f: 520, gain: 0.5 }); k.play('pop', w(10, 'two') - 0.08, { f: 620, gain: 0.5 }); k.play('success', w(10, 'two') + 0.1, { gain: 0.2 });
    // count
    const tk = w(11, 'hundred') - 0.15; k.play('count', tk, { dur: 0.9, gain: 0.25 }); for (let i = 0; i < 14; i++) k.play('tick', tk + i * 0.065, { gain: 0.2, minor: true }); k.play('ding', w(11, 'thousand'), { f: 'E5', gain: 0.22 });
    // generals + stamp
    k.play('paper', CUT.generals + 0.1, { dur: 0.35, gain: 0.35 }); k.play('thud', w(12, 'horrified') - 0.1, { f: 90, gain: 0.3 }); k.play('stamp', w(12, 'ordered') - 0.15, { gain: 0.7 });
    // never: candles snuffed, a distant gun
    wind(CUT.never, 3.2, 0.7); const tn = w(13, 'never') - 0.05; for (let i = 0; i < 6; i++) k.noise(tn + i * 0.12, { dur: 0.12, color: 'pink', filter: 'lowpass', f: 900, gain: 0.18, a: 0.01, minor: i > 0 }); k.play('thud', w(13, 'that') - 0.1, { f: 55, gain: 0.45 });
    // end: ladder creak, the question, then the loop
    k.play('tock', CUT.end + 0.1, { f: 280, gain: 0.3 }); k.play('pop', w(14, 'climbed') - 0.1, { f: 640, gain: 0.45 }); melody(CUT.loop - 0.05, 0.35, 1, 0.2, 2, 0.22); boots(CUT.loop, 2, 0.4);
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.CUTS_ = CUT;
})();
