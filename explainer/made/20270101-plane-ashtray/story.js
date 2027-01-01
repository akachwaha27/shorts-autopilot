// ===== Flat-Vector Science (dusk cabin palette: grey-blue cabin walls, cream plastic, brushed-steel ashtray, brass latch, navy and
// slate uniforms, one terracotta accent for warnings; muted fields and dusk sky for the 1973 scenes; flat shapes with one hard shade
// crescent; no neon, no glow), 1080x1920:
// "Why do plane bathrooms still have ashtrays?" CNN Money 2017 (14 CFR 25.853(g): lavatories need self-contained removable ashtrays on or
// near the door, whether or not smoking is allowed; US domestic ban 1990; a safe place to put a lit cigarette out, "You pray they don't throw it
// in the trash"); Wikipedia Varig 820 (11 July 1973, Boeing 707 landing at Orly near Paris, fire from a rear lavatory, a lit cigarette thrown in
// the waste bin may have started it; 123 of 134 died; FAA AD 74-08-09: placards, no cigarettes in waste bins, ashtrays); fearoflanding.com
// (Varig fire, ashtrays on the MEL; Feb 2011 Jazz Air Fredericton-Toronto delayed ~9 h, empty plane flown to Halifax for a replacement).
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%:-=×,–°+/§')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":1.64,"text":"You can't smoke on a plane.","words":[["you",0.25],["cant",0.46],["smoke",0.74],["on",1.08],["a",1.22],["plane",1.29]]},{"s":1.8,"e":3.67,"text":"But a missing ashtray can ground one.","words":[["but",1.8],["a",1.99],["missing",2.05],["ashtray",2.49],["can",2.93],["ground",3.11],["one",3.49]]},{"s":4.04,"e":7.13,"text":"US safety rules still require them in plane toilets.","words":[["us",4.04],["safety",4.18],["rules",4.61],["still",4.97],["require",5.33],["them",5.84],["in",6.12],["plane",6.27],["toilets",6.63]]},{"s":8.01,"e":8.49,"text":"Why?","words":[["why",8.01]]},{"s":8.97,"e":12.26,"text":"In 1973, a Varig jet was landing near Paris,","words":[["in",8.97],["1973",9.16],["a",9.55],["varig",9.65],["jet",10.13],["was",10.42],["landing",10.71],["near",11.39],["paris",11.77]]},{"s":12.26,"e":15.25,"text":"when smoke poured out of a rear toilet.","words":[["when",12.26],["smoke",12.64],["poured",13.13],["out",13.71],["of",14.0],["a",14.19],["rear",14.29],["toilet",14.67]]},{"s":15.68,"e":19.43,"text":"Investigators think a lit cigarette had gone into the trash bin.","words":[["investigators",15.68],["think",16.6],["a",16.96],["lit",17.03],["cigarette",17.24],["had",17.88],["gone",18.09],["into",18.37],["the",18.65],["trash",18.86],["bin",19.22]]},{"s":20.1,"e":22.42,"text":"A hundred and twenty-three people died.","words":[["a",20.1],["hundred",20.18],["and",20.68],["twentythree",20.9],["people",21.7],["died",22.13]]},{"s":22.67,"e":26.41,"text":"Back then, smoking was allowed. After the crash, the rules changed.","words":[["back",22.67],["then",22.95],["smoking",23.23],["was",23.73],["allowed",23.94],["after",24.43],["the",24.79],["crash",25.0],["the",25.35],["rules",25.57],["changed",25.92]]},{"s":27.04,"e":29.64,"text":"No cigarettes in the bins. Ashtrays instead.","words":[["no",27.04],["cigarettes",27.18],["in",27.91],["the",28.05],["bins",28.27],["ashtrays",28.56],["instead",29.14]]},{"s":29.77,"e":32.76,"text":"Later, smoking was banned. Some people still sneak one.","words":[["later",29.77],["smoking",30.11],["was",30.58],["banned",30.79],["some",31.19],["people",31.47],["still",31.87],["sneak",32.21],["one",32.55]]},{"s":33.37,"e":35.14,"text":"When the alarm beeps, they panic.","words":[["when",33.37],["the",33.64],["alarm",33.85],["beeps",34.19],["they",34.53],["panic",34.8]]},{"s":35.54,"e":36.83,"text":"Where does the cigarette go?","words":[["where",35.54],["does",35.82],["the",36.04],["cigarette",36.21],["go",36.71]]},{"s":37.6,"e":38.95,"text":"Not in the paper towels.","words":[["not",37.6],["in",37.81],["the",37.95],["paper",38.17],["towels",38.52]]},{"s":39.16,"e":41.01,"text":"In the ashtray, right by the door.","words":[["in",39.16],["the",39.3],["ashtray",39.52],["right",40.01],["by",40.37],["the",40.51],["door",40.72]]},{"s":41.52,"e":43.17,"text":"A missing one is a big deal.","words":[["a",41.52],["missing",41.6],["one",42.15],["is",42.38],["a",42.54],["big",42.62],["deal",42.85]]},{"s":43.61,"e":47.58,"text":"In 2011, a Jazz Air flight in Canada was missing one.","words":[["in",43.61],["2011",43.8],["a",44.19],["jazz",44.28],["air",44.67],["flight",44.96],["in",45.54],["canada",45.74],["was",46.32],["missing",46.61],["one",47.29]]},{"s":48.23,"e":50.42,"text":"Passengers waited nearly nine hours.","words":[["passengers",48.23],["waited",48.94],["nearly",49.36],["nine",49.79],["hours",50.07]]},{"s":50.66,"e":53.02,"text":"The empty plane flew to Halifax for a new one.","words":[["the",50.66],["empty",50.86],["plane",51.18],["flew",51.51],["to",51.78],["halifax",51.91],["for",52.37],["a",52.56],["new",52.63],["one",52.83]]},{"s":53.85,"e":55.6,"text":"Nine hours. For an ashtray.","words":[["nine",53.85],["hours",54.19],["for",54.6],["an",54.85],["ashtray",55.02]]},{"s":56.49,"e":58.34,"text":"Overkill? Or exactly right?","words":[["overkill",56.49],["or",57.16],["exactly",57.33],["right",57.92]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 0.65).toFixed(2);
  const CUT = {
    ground: P[1].s - 0.12, rule: P[2].s - 0.1, varig: P[4].s - 0.15, bin: P[6].s - 0.15, quiet: P[7].s - 0.2, makers: P[8].s - 0.05, panic: P[11].s - 0.12,
    choice: P[13].s - 0.15, matters: P[15].s - 0.12, jazz: P[16].s - 0.12, map: P[18].s - 0.12, nine: P[19].s - 0.15, end: P[20].s - 0.05, loop: DURATION - 0.55,
  };
  const C = {
    ink: '#24303b', white: '#ffffff', cream: '#f4ecdc', creamD: '#ddd0b6', wall: '#9fb1bf', wallD: '#7f93a3', wallL: '#c3d0da', door: '#d9dfe3', doorD: '#b7c1c8',
    steel: '#c9ced3', steelD: '#8e979f', steelL: '#eef1f3', slot: '#2b3238', brass: '#c9a45a', red: '#c8553d', redD: '#9c3e2b', green: '#5f9a6e', mustard: '#e0b24e',
    navy: '#2f4a68', navyD: '#22374f', slate: '#5a6b7a', skin: '#e9b98f', skinD: '#c9946a', skin2: '#a9714d', skin2D: '#875637', hair: '#3a2c24', hair2: '#b8863f',
    sky0: '#6f87a3', sky1: '#d7b89a', dusk0: '#3e5068', dusk1: '#8c8aa0', field: '#8a8f5f', fieldD: '#6f7449', fieldL: '#a3a673', smoke: '#8d949b', smokeD: '#6b7279',
    land: '#9fb08a', landD: '#829472', sea: '#8fb2c4', seaD: '#6f95a9', night: '#2a3442', nightL: '#3a4658', paper: '#f7f1e3', towel: '#f1f3f1', towelD: '#d4dad6',
  };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, d = 0.28) => (t <= a ? 0 : H.ease.back(ph(t, a, a + d)));
  const rr = (ctx, x, y, a, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, a, h, r); };
  const fillRR = (ctx, x, y, a, h, r, col) => { rr(ctx, x, y, a, h, r); ctx.fillStyle = col; ctx.fill(); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const ell = (ctx, x, y, rx, ry, rot, col) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const poly = (ctx, pts, col) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const line = (ctx, pts, lw, col, cap = 'round') => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.stroke(); };
  const at = (ctx, x, y, s, r, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r || 0); if (Array.isArray(s)) ctx.scale(s[0], s[1]); else ctx.scale(s, s); fn(); ctx.restore(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(30,38,48,0.14)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, wt = 700) => `${wt} ${size}px "Fredoka"`;
  const text = (ctx, s, x, y, size, col, align = 'center') => { ctx.save(); ctx.font = font(size); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size) => { ctx.save(); ctx.font = font(size); const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const pill = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; let size = o.size || 64; while (measure(ctx, s, size) + size * 1.2 > W - 80) size -= 2; const wd = measure(ctx, s, size) + size * 1.2, h = size * 1.6;
    x = H.clamp(x, wd / 2 + 40, W - wd / 2 - 40);
    at(ctx, x, y, k, o.rot || 0, () => { longShadow(ctx, (c) => fillRR(ctx, -wd / 2, -h / 2, wd, h, h / 2, c || o.bg || C.cream), 15); text(ctx, s, 0, 4, size, o.col || C.ink); }); };
  const chip = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; const r = o.r || 60; at(ctx, x, y, k, o.rot || 0, () => { circle(ctx, 6, 10, r, 'rgba(30,38,48,0.28)'); circle(ctx, 0, 0, r, o.bg || C.mustard); text(ctx, String(s), 0, 4, r * (o.fs || 1.0), o.col || C.ink); }); };
  const cam = (ctx, t, a, b, o = {}) => { const u = EI(t, a, b); let z = H.lerp(o.z0 ?? 1.02, o.z1 ?? 1.1, u); (o.punch || []).forEach((p) => { z *= 1 + (o.pk || 0.05) * EO(t, p - 0.04, p + 0.14) * (1 - 0.7 * ph(t, p + 0.3, p + 1)); });
    const sh = o.shake ? o.shake(t) : 0; const cx = H.clamp(o.cx ?? 540, 540 / z, W - 540 / z), cy = H.clamp(o.cy ?? 960, 960 / z, HH - 960 / z);
    ctx.translate(cx + H.lerp(0, o.dx || 0, u) + Math.sin(t * 1.3) * 9 + sh * Math.sin(t * 61), cy + H.lerp(0, o.dy || 0, u) + Math.cos(t * 1.1) * 8 + sh * Math.cos(t * 53)); ctx.rotate(Math.sin(t * 0.8) * 0.007 + (o.tilt || 0)); ctx.scale(z, z); ctx.translate(-cx, -cy); };
  const grad = (ctx, c0, c1, y0 = 0, y1 = HH) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, HH + 1400); };
  const gfill = (ctx, c0, c1, y0, y1 = HH + 700) => { const g = ctx.createLinearGradient(0, y0, 0, Math.min(y1, HH)); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-700, y0, W + 1400, y1 - y0); };
  let BASE = null; const scr = (ctx, fn) => { ctx.save(); ctx.setTransform(BASE); fn(); ctx.restore(); };
  function shade(ctx, pathFn, col, dark, dx = -14, dy = -14) { ctx.save(); pathFn(); ctx.fillStyle = dark; ctx.fill(); ctx.clip(); ctx.translate(-dx, -dy); pathFn(true); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
  const mixC = (a, b, u) => { const m = H.mix(a, b, u); return `rgb(${m.map(Math.round).join(',')})`; };
  function arrow(ctx, x0, y0, x1, y1, k, col = C.red, lw = 16) { if (k <= 0.01) return; const xe = H.lerp(x0, x1, k), ye = H.lerp(y0, y1, k), a = Math.atan2(ye - y0, xe - x0); line(ctx, [[x0, y0], [xe, ye]], lw, col); poly(ctx, [[xe + Math.cos(a) * 30, ye + Math.sin(a) * 30], [xe + Math.cos(a + 2.3) * 34, ye + Math.sin(a + 2.3) * 34], [xe + Math.cos(a - 2.3) * 34, ye + Math.sin(a - 2.3) * 34]], col); }
  function stamp(ctx, s, x, y, k, col = C.red, rot = -0.12, sz = 110) { if (k <= 0.01) return; at(ctx, x, y, H.lerp(1.6, 1, k), rot, () => { ctx.globalAlpha = Math.min(1, k * 1.5); let z = sz; while (measure(ctx, s, z) + 80 > W - 100) z -= 4; const wd = measure(ctx, s, z) + 80; rr(ctx, -wd / 2, -z * 0.8, wd, z * 1.6, 26); ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fill(); ctx.lineWidth = 14; ctx.strokeStyle = col; ctx.stroke(); text(ctx, s, 0, 6, z, col); ctx.globalAlpha = 1; }); }
  function bigX(ctx, x, y, r, k, col = C.red) { if (k <= 0.01) return; at(ctx, x, y, H.lerp(1.5, 1, k), 0, () => { ctx.globalAlpha = Math.min(1, k * 1.5); line(ctx, [[-r, -r], [r, r]], r * 0.32, C.white); line(ctx, [[r, -r], [-r, r]], r * 0.32, C.white); line(ctx, [[-r, -r], [r, r]], r * 0.2, col); line(ctx, [[r, -r], [-r, r]], r * 0.2, col); ctx.globalAlpha = 1; }); }
  function tick(ctx, x, y, r, k, col = C.green) { if (k <= 0.01) return; at(ctx, x, y, k, 0, () => { circle(ctx, 4, 8, r, 'rgba(30,38,48,0.28)'); circle(ctx, 0, 0, r, col); line(ctx, [[-r * 0.45, 0], [-r * 0.1, r * 0.35], [r * 0.5, -r * 0.35]], r * 0.22, C.white); }); }
  function cloudWipe(ctx, x, y, r) { for (let j = 0; j < 18; j++) { const a = (j / 18) * TAU; circle(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, 60 + (j % 3) * 28, j % 2 ? C.wallL : '#ffffff'); } }
  function smokePuffs(ctx, t, x, y, n, k, o = {}) { if (k <= 0.01) return; const sp = o.sp || 90, dir = o.dir ?? -Math.PI / 2, spread = o.spread || 0.5, sz = o.sz || 1; ctx.save();
    for (let i = 0; i < n; i++) { const u = ((t * sp / 300) + i / n) % 1, a = dir + Math.sin(i * 2.3 + t * 0.7) * spread, d = u * (o.len || 300); ctx.globalAlpha = k * (1 - u) * (o.alpha || 0.8);
      circle(ctx, x + Math.cos(a) * d + Math.sin(t * 2 + i) * 10 * u, y + Math.sin(a) * d, (14 + u * 46) * sz, i % 2 ? (o.col || C.smoke) : (o.col2 || C.smokeD)); } ctx.restore(); }
  function cigarette(ctx, x, y, s, rot, t, lit = 1) { at(ctx, x, y, s, rot, () => { fillRR(ctx, -70, -9, 100, 18, 6, '#f7f4ee'); fillRR(ctx, 30, -9, 40, 18, 5, '#d79a52'); fillRR(ctx, -76, -9, 10, 18, 4, lit ? mixC('#c8553d', '#f0a35a', 0.5 + 0.5 * Math.sin(t * 9)) : '#8e8e8e'); });
    if (lit) smokePuffs(ctx, t, x + Math.cos(rot) * -76 * s, y + Math.sin(rot) * -76 * s, 5, lit, { len: 160, sz: 0.35 * s, alpha: 0.5, spread: 0.35 }); }

  // ---------- the ashtray (flush steel flap ashtray in a door; origin = centre; 400 x 260 at s=1) ----------
  function ashtray(ctx, x, y, s, t, o = {}) { at(ctx, x, y, s, 0, () => { const ghost = o.missing;
    if (ghost) { rr(ctx, -200, -130, 400, 260, 26); ctx.fillStyle = 'rgba(120,132,142,0.35)'; ctx.fill(); ctx.setLineDash([22, 14]); ctx.lineWidth = 10; ctx.strokeStyle = C.red; ctx.stroke(); ctx.setLineDash([]);
      for (const [xx, yy] of [[-170, -100], [170, -100], [-170, 100], [170, 100]]) circle(ctx, xx, yy, 10, '#7d868e'); return; }
    longShadow(ctx, (c) => fillRR(ctx, -200, -130, 400, 260, 26, c || C.steelD), 12);
    shade(ctx, () => { ctx.beginPath(); ctx.roundRect(-196, -126, 392, 252, 24); }, C.steel, C.steelD, 10, 10);
    for (const [xx, yy] of [[-170, -100], [170, -100], [-170, 100], [170, 100]]) { circle(ctx, xx, yy, 10, C.steelD); line(ctx, [[xx - 6, yy], [xx + 6, yy]], 3, C.steelL); }
    const op = H.clamp(o.open ?? (0.08 + Math.max(0, Math.sin(t * 2.6)) * 0.06)); // the flap swings out from its top hinge
    fillRR(ctx, -140, -60, 280, 130, 14, C.slot);
    if (o.butt) { ell(ctx, 0, 40, 110, 20, 0, '#5b5f63'); cigarette(ctx, 10, 30, 0.9, -0.2, t, o.butt > 1 ? 1 : 0); }
    at(ctx, 0, -60, [1, Math.cos(op * 1.35)], 0, () => { shade(ctx, () => { ctx.beginPath(); ctx.roundRect(-146, 0, 292, 136, 14); }, '#dde2e6', C.steelD, 0, -8); fillRR(ctx, -60, 100, 120, 16, 8, C.steelD); });
    if (o.label !== false) text(ctx, 'ASH TRAY', 0, 102, 30, C.steelD); }); }
  function noSmoke(ctx, x, y, r, k = 1) { if (k <= 0.01) return; at(ctx, x, y, k, 0, () => { circle(ctx, 6, 10, r, 'rgba(30,38,48,0.25)'); circle(ctx, 0, 0, r, C.white);
    fillRR(ctx, -r * 0.62, -r * 0.1, r * 1.05, r * 0.22, 6, C.ink); fillRR(ctx, r * 0.47, -r * 0.1, r * 0.13, r * 0.22, 4, C.ink); for (let i = 0; i < 2; i++) line(ctx, [[r * 0.56 + i * 14, -r * 0.18], [r * 0.5 + i * 14, -r * 0.42], [r * 0.58 + i * 14, -r * 0.6]], 7, C.ink);
    ctx.beginPath(); ctx.arc(0, 0, r * 0.86, 0, TAU); ctx.lineWidth = r * 0.16; ctx.strokeStyle = C.red; ctx.stroke(); line(ctx, [[-r * 0.6, -r * 0.6], [r * 0.6, r * 0.6]], r * 0.16, C.red, 'butt'); }); }
  function detector(ctx, x, y, s, t, alarm = 0) { at(ctx, x, y, s, 0, () => { ell(ctx, 0, 6, 110, 34, 0, 'rgba(30,38,48,0.2)'); ell(ctx, 0, 0, 110, 34, 0, C.cream); ell(ctx, 0, -6, 90, 24, 0, C.white); for (let i = -3; i <= 3; i++) line(ctx, [[i * 20, -14], [i * 20, 2]], 4, C.creamD);
    const on = alarm > 0 && (Math.floor(t * 5) % 2 === 0); circle(ctx, 70, 8, 12, on ? C.red : '#9a8f84');
    if (alarm > 0) { ctx.save(); ctx.globalAlpha = alarm; for (let k = 0; k < 3; k++) { const u = ((t * 2.5) + k / 3) % 1; ctx.beginPath(); ctx.arc(0, 20, 120 + u * 160, 0.25, Math.PI - 0.25); ctx.lineWidth = 12 * (1 - u); ctx.strokeStyle = C.red; ctx.stroke(); } ctx.restore(); } }); }

  // ---------- passenger (front view; origin = feet centre; ~1000 px tall at s=1) ----------
  // o: face 'calm'|'sly'|'panic'|'worried'|'think'; hand [x,y] target for the right hand (viewer's left); handL target; look -1..1; shirt; hairC; skin
  function ik(sx, sy, tx, ty, l1, l2, bend) { let dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy); const m = l1 + l2 - 1; if (d > m) { dx *= m / d; dy *= m / d; d = m; }
    const a = Math.atan2(dy, dx), c = H.clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), e = a + bend * Math.acos(c); return [[sx + Math.cos(e) * l1, sy + Math.sin(e) * l1], [sx + dx, sy + dy]]; }
  function person(ctx, x, y, s, t, o = {}) { at(ctx, x, y, s, 0, () => { const sk = o.skin || C.skin, skD = o.skinD || C.skinD, sh = o.shirt || C.slate, shD = mixC(sh, '#1a2230', 0.35), br = Math.sin(t * 2.1 + (o.seed || 0)) * 4;
    if (!o.noLegs) { fillRR(ctx, -95, -430, 80, 430, 30, o.pants || C.navyD); fillRR(ctx, 15, -430, 80, 430, 30, o.pants || C.navyD); ell(ctx, -60, -8, 66, 26, 0, C.ink); ell(ctx, 60, -8, 66, 26, 0, C.ink); }
    const sy = -780 + br; // shoulders
    const arm = (sd, tgt, def) => { const S0 = [sd * 150, sy + 40], T = tgt || def, [el, hd] = ik(S0[0], S0[1], T[0], T[1], 190, 180, sd > 0 ? -1 : 1);
      line(ctx, [S0, el, hd], 64, shD); line(ctx, [S0, el, hd], 50, sh); circle(ctx, hd[0], hd[1], 38, sk); return hd; };
    const hR = arm(-1, o.hand, [-200, sy + 400 + Math.sin(t * 1.7) * 6]), hL = arm(1, o.handL, [200, sy + 400 + Math.sin(t * 1.5 + 1) * 6]);
    shade(ctx, () => { ctx.beginPath(); ctx.roundRect(-170, sy, 340, 400, [90, 90, 40, 40]); }, sh, shD, -14, 0);
    if (o.tie) poly(ctx, [[-18, sy + 10], [18, sy + 10], [26, sy + 230], [0, sy + 260], [-26, sy + 230]], o.tie); else poly(ctx, [[-60, sy], [60, sy], [0, sy + 70]], sk);
    fillRR(ctx, -40, sy - 70, 80, 90, 20, skD);
    const hy = sy - 200, look = (o.look || 0) * 24; // head
    shade(ctx, () => { ctx.beginPath(); ctx.ellipse(0, hy, 150, 170, 0, 0, TAU); }, sk, skD, -12, 0);
    ell(ctx, -150, hy + 10, 26, 40, 0, skD); ell(ctx, 150, hy + 10, 26, 40, 0, skD);
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, hy, 154, 174, 0, 0, TAU); ctx.clip(); ctx.fillStyle = o.hairC || C.hair; ctx.beginPath(); ctx.ellipse(0, hy - 150, 190, 110, 0, 0, TAU); ctx.fill(); ctx.restore();
    if (o.cap) { shade(ctx, () => { ctx.beginPath(); ctx.ellipse(0, hy - 140, 160, 70, 0, Math.PI, TAU); ctx.closePath(); }, o.cap, mixC(o.cap, '#000', 0.3), 0, 10); fillRR(ctx, -175, hy - 150, 350, 30, 14, mixC(o.cap, '#000', 0.2)); circle(ctx, 0, hy - 190, 16, C.brass); }
    const f = o.face || 'calm', bl = ((t + (o.seed || 0) * 1.3 + 0.7) % 3.1) < 0.1 && f !== 'panic';
    const ey = hy - 10, ex = 58, er = f === 'panic' ? 30 : 22;
    [-1, 1].forEach((sd) => { const X = sd * ex; if (bl) { line(ctx, [[X - 22, ey], [X + 22, ey]], 9, C.ink); } else { if (f === 'panic') circle(ctx, X, ey, er + 10, C.white); circle(ctx, X + look, ey, er * (f === 'panic' ? 0.6 : 1), C.ink); circle(ctx, X + look + 7, ey - 7, 6, C.white); if (f === 'sly') { ctx.save(); ctx.beginPath(); ctx.rect(X - 40, ey - 40, 80, 28); ctx.fillStyle = sk; ctx.fill(); ctx.restore(); } }
      const by = ey - (f === 'panic' || f === 'worried' ? 60 : 48), tilt = f === 'panic' || f === 'worried' ? -sd * 0.35 : f === 'sly' ? sd * 0.25 : f === 'think' ? (sd < 0 ? -0.3 : 0.1) : 0;
      at(ctx, X, by, 1, tilt, () => line(ctx, [[-28, 0], [28, 0]], 12, o.hairC || C.hair)); });
    if (f === 'panic') { ell(ctx, 0, hy + 85, 34, 40, 0, '#5a2a22'); circle(ctx, 118, hy - 60, 14, '#bfe0ef'); poly(ctx, [[118, hy - 90], [106, hy - 62], [130, hy - 62]], '#bfe0ef'); }
    else if (f === 'sly') { ctx.beginPath(); ctx.arc(20, hy + 60, 50, 0.2, 1.3); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; ctx.stroke(); }
    else if (f === 'worried') { ctx.beginPath(); ctx.arc(0, hy + 110, 40, 1.15 * Math.PI, 1.85 * Math.PI); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.stroke(); }
    else if (f === 'neutral') line(ctx, [[-36, hy + 80], [36, hy + 80]], 10, C.ink);
    else { ctx.beginPath(); ctx.arc(0, hy + 50, 46, 0.25 * Math.PI, 0.75 * Math.PI); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; ctx.stroke(); }
    if (o.hold === 'cig') cigarette(ctx, hR[0] + 30, hR[1] - 10, 0.9, -0.3 + Math.sin(t * 3) * 0.04, t, 1);
    o._hands = [hR, hL]; }); }

  // ---------- planes (side views; origin = fuselage centre; ~900 px long at s=1) ----------
  function jet(ctx, x, y, s, t, o = {}) { at(ctx, x, y, s, o.rot || 0, () => { const body = o.body || C.cream, bodyD = C.creamD, stripe = o.stripe || C.navy;
    poly(ctx, [[-330, -40], [-470, -230], [-400, -230], [-250, -40]], mixC(stripe, '#000', 0.1)); // tail fin
    poly(ctx, [[-380, -10], [-480, -60], [-440, -60], [-330, -10]], bodyD);
    poly(ctx, [[-60, 10], [-200, 150], [-120, 150], [60, 10]], mixC(body, '#5a6470', 0.4)); // far wing
    shade(ctx, () => { ctx.beginPath(); ctx.moveTo(-460, -30); ctx.quadraticCurveTo(-400, -70, -300, -70); ctx.lineTo(330, -70); ctx.quadraticCurveTo(460, -66, 470, 0); ctx.quadraticCurveTo(460, 60, 330, 66); ctx.lineTo(-300, 66); ctx.quadraticCurveTo(-420, 60, -460, -30); ctx.closePath(); }, body, bodyD, 0, -14);
    fillRR(ctx, -430, -6, 880, 18, 8, stripe);
    for (let i = 0; i < 14; i++) { const wx = -300 + i * 42; fillRR(ctx, wx, -40, 20, 24, 8, o.windows || '#4e6075'); }
    poly(ctx, [[380, -48], [430, -40], [452, -18], [392, -18]], '#4e6075');
    if (o.gear) { line(ctx, [[220, 60], [220, 120]], 14, C.steelD); circle(ctx, 220, 132, 22, C.ink); line(ctx, [[-60, 60], [-60, 130]], 16, C.steelD); circle(ctx, -74, 142, 26, C.ink); circle(ctx, -40, 142, 26, C.ink); }
    poly(ctx, [[-80, 20], [-250, 210], [-160, 210], [80, 20]], mixC(body, '#8a95a0', 0.25)); // near wing
    [[-40, 110], [-160, 180]].forEach(([ex, ey]) => { fillRR(ctx, ex - 60, ey - 24, 130, 48, 24, C.steelD); fillRR(ctx, ex - 50, ey - 20, 120, 40, 20, C.steel); ell(ctx, ex + 66, ey, 10, 20, 0, C.ink); });
  }); }
  function prop(ctx, x, y, s, t, o = {}) { at(ctx, x, y, s, o.rot || 0, () => { const body = C.white, bodyD = '#d5dbe0', acc = o.acc || C.red;
    poly(ctx, [[-330, -40], [-400, -250], [-330, -250], [-250, -40]], acc); fillRR(ctx, -470, -262, 230, 30, 14, acc);
    shade(ctx, () => { ctx.beginPath(); ctx.moveTo(-430, -20); ctx.quadraticCurveTo(-380, -62, -300, -62); ctx.lineTo(330, -62); ctx.quadraticCurveTo(440, -60, 450, 0); ctx.quadraticCurveTo(440, 56, 330, 60); ctx.lineTo(-300, 60); ctx.quadraticCurveTo(-400, 50, -430, -20); ctx.closePath(); }, body, bodyD, 0, -12);
    for (let i = 0; i < 12; i++) { const wx = -270 + i * 46; fillRR(ctx, wx, -36, 22, 26, 10, o.faces && i % 3 === 1 ? C.skin : '#4e6075'); }
    poly(ctx, [[370, -42], [420, -34], [438, -14], [380, -14]], '#4e6075');
    fillRR(ctx, -200, -92, 360, 30, 14, '#bcc5cc'); // high wing (seen edge-on)
    fillRR(ctx, 20, -110, 150, 56, 24, '#aab3bb'); ell(ctx, 176, -82, 8, 30, 0, C.ink);
    const spin = t * 40; for (let k = 0; k < 2; k++) { const a = spin + k * Math.PI; line(ctx, [[180, -82], [180, -82 + Math.sin(a) * 110]], 12, 'rgba(36,48,59,0.55)'); }
    if (o.gear !== false) { line(ctx, [[260, 56], [260, 104]], 12, C.steelD); circle(ctx, 260, 112, 18, C.ink); line(ctx, [[60, 56], [60, 118]], 14, C.steelD); circle(ctx, 60, 128, 24, C.ink); }
  }); }

  // ---------- sets ----------
  function cabinWall(ctx, t, o = {}) { grad(ctx, o.c0 || C.wallL, o.c1 || C.wall); ctx.save(); ctx.globalAlpha = 0.18; for (let k = 0; k < 6; k++) line(ctx, [[-100, 200 + k * 330], [1200, 200 + k * 330]], 6, C.wallD); ctx.restore(); }
  function lavDoor(ctx, t, o = {}) { // the lavatory door seen from inside: fills the frame
    cabinWall(ctx, t); shade(ctx, () => { ctx.beginPath(); ctx.roundRect(120, 180, 840, 1760, 40); }, C.door, C.doorD, -18, 0);
    line(ctx, [[540, 200], [540, 1900]], 6, C.doorD); fillRR(ctx, 820, 760, 60, 200, 20, C.brass); fillRR(ctx, 700, 520, 190, 70, 20, C.slot); text(ctx, o.occ ? 'OCCUPIED' : 'VACANT', 795, 557, 30, o.occ ? C.red : '#7fcf8e');
    noSmoke(ctx, 540, o.signY ?? 640, o.signR ?? 175, o.sign ?? 1);
    ashtray(ctx, 540, o.ashY ?? 1120, o.ashS ?? 1.6, t, { missing: o.missing, open: o.open, butt: o.butt }); }

  // ---------- scenes ----------
  const S = {};
  S.hook = (ctx, t, txt = true, lt = t) => { // frame 0: the inside of a plane toilet door: NO SMOKING sign right above a steel ashtray
    cam(ctx, lt, 0, CUT.ground, { z0: 1.05, z1: 1.16, cy: 900, punch: txt ? [w(0, 'smoke'), w(0, 'plane')] : [] });
    lavDoor(ctx, t, { occ: true, open: 0.1 + Math.max(0, Math.sin(t * 3.2)) * 0.12 });
    { const pu = Math.sin(t * 7) * 14; arrow(ctx, 900 + pu, 1480 + pu, 800 + pu * 0.3, 1340 + pu * 0.3, 1, C.red, 20); }
    scr(ctx, () => { if (txt) { const ko = 1 - ph(lt, 1.5, 1.75); if (ko > 0) { ctx.globalAlpha = ko; pill(ctx, 'WHY IS THIS HERE?', 540, 310, 1, { size: 92, bg: C.mustard }); ctx.globalAlpha = 1; } } });
  };
  S.ground = (ctx, t) => { // the turboprop held at the gate; inset: the toilet door with an empty ashtray outline
    grad(ctx, '#b9c8d4', '#e4ddd0'); cam(ctx, t, CUT.ground, CUT.rule, { z0: 1.0, z1: 1.1, cy: 1000, punch: [w(1, 'missing'), w(1, 'ground')] });
    gfill(ctx, '#9aa3a9', '#7f8890', 1250); for (let i = 0; i < 6; i++) fillRR(ctx, -100 + i * 260, 1500, 140, 20, 8, C.mustard);
    fillRR(ctx, 700, 700, 520, 560, 20, '#8796a3'); fillRR(ctx, 740, 760, 440, 180, 14, '#c5d3dd');
    prop(ctx, 560, 1170, 0.86, t * 0.05, { faces: true });
    const mk = EO(t, w(1, 'missing') - 0.15, w(1, 'missing') + 0.2);
    if (mk > 0.01) at(ctx, 300, 640, mk, 0, () => { circle(ctx, 8, 12, 240, 'rgba(30,38,48,0.3)'); circle(ctx, 0, 0, 240, C.door); noSmoke(ctx, 0, -120, 70); ashtray(ctx, 0, 70, 0.62, t, { missing: true }); ctx.beginPath(); ctx.arc(0, 0, 236, 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.stroke(); });
    scr(ctx, () => { pill(ctx, 'MISSING ASHTRAY', 540, 310, pop(t, w(1, 'missing') - 0.12), { size: 84, bg: C.cream }); stamp(ctx, 'GROUNDED', 600, 1270, pop(t, w(1, 'ground') - 0.08), C.red, -0.1, 120); });
  };
  function planTop(ctx, t, pk) { // plane from above, nose up, toilets front and back
    at(ctx, 540, 980, 1, 0, () => { poly(ctx, [[-60, -80], [-520, 260], [-520, 330], [-60, 200]], '#b9c2ca'); poly(ctx, [[60, -80], [520, 260], [520, 330], [60, 200]], '#b9c2ca');
      poly(ctx, [[-40, 640], [-250, 800], [-250, 850], [-40, 770]], '#b9c2ca'); poly(ctx, [[40, 640], [250, 800], [250, 850], [40, 770]], '#b9c2ca');
      shade(ctx, () => { ctx.beginPath(); ctx.moveTo(0, -860); ctx.bezierCurveTo(150, -820, 165, -650, 165, -520); ctx.lineTo(165, 700); ctx.quadraticCurveTo(140, 880, 0, 900); ctx.quadraticCurveTo(-140, 880, -165, 700); ctx.lineTo(-165, -520); ctx.bezierCurveTo(-165, -650, -150, -820, 0, -860); ctx.closePath(); }, C.cream, C.creamD, -12, 0);
      for (let r = 0; r < 20; r++) for (const sx of [-110, -60, 60, 110]) fillRR(ctx, sx - 20, -420 + r * 52, 40, 36, 8, r % 2 ? '#8fa3b6' : '#7d93a8');
      fillRR(ctx, -20, -420, 40, 1040, 8, '#e8e0cf');
      [[-100, -520], [100, 680], [-100, 680]].forEach(([lx, ly], i) => { const k = pk[i] || 0; fillRR(ctx, lx - 50, ly - 50, 100, 100, 12, mixC('#c3cfd8', C.mustard, k)); if (k > 0.01) at(ctx, lx, ly, 0.22 * (1 + 0.15 * Math.sin(t * 6)), 0, () => ashtray(ctx, 0, 0, 1, t, { label: false })); });
    }); }
  S.rule = (ctx, t) => { // airliner toilets light up with ashtrays; the rule page; then "Why?"
    const why = t > P[3].s - 0.1, page = t > w(2, 'require') - 0.15 && !why;
    grad(ctx, '#3f5470', '#6c809a'); cam(ctx, t, CUT.rule, CUT.varig, why ? { z0: 1.55, z1: 1.62, cy: 450, cx: 440 } : page ? { z0: 1.0, z1: 1.04, cy: 960 } : { z0: 0.95, z1: 1.02, cy: 980, punch: [w(2, 'rules')] });
    const pk = [pop(t, w(2, 'safety') - 0.1), pop(t, w(2, 'rules') - 0.05), pop(t, w(2, 'still') - 0.05)];
    planTop(ctx, t, pk);
    if (page) { const k = EO(t, w(2, 'require') - 0.15, w(2, 'require') + 0.15); at(ctx, 540, H.lerp(2300, 1040, k), 1, -0.04, () => { longShadow(ctx, (c) => fillRR(ctx, -380, -480, 760, 960, 20, c || C.paper), 18);
      text(ctx, 'US AIRLINER RULES', 0, -400, 44, C.slate); text(ctx, '§ 25.853 (g)', 0, -300, 96, C.ink); for (let i = 0; i < 6; i++) fillRR(ctx, -300, -200 + i * 64, i % 3 === 2 ? 380 : 600, 22, 11, '#d8d0bd');
      text(ctx, 'LAVATORIES MUST', 0, 240, 56, C.ink); text(ctx, 'HAVE ASHTRAYS', 0, 310, 56, C.ink); }); }
    scr(ctx, () => { pill(ctx, 'AIRLINER TOILETS', 540, 310, pop(t, CUT.rule + 0.15) * (page || why ? 0 : 1), { size: 84, bg: C.cream });
      if (page) stamp(ctx, 'REQUIRED', 700, 1480, pop(t, w(2, 'toilets') - 0.08), C.red, -0.12, 110); if (why) chip(ctx, '?', 760, 880, pop(t, P[3].s - 0.1), { r: 170, fs: 1.4, bg: C.mustard }); });
  };
  function duskField(ctx, t, o = {}) { grad(ctx, C.dusk0, C.dusk1, -200, 1180); circle(ctx, 820, 1030, 90, 'rgba(236,196,160,0.55)');
    ctx.save(); ctx.globalAlpha = 0.35; for (let k = 0; k < 3; k++) { const cx = ((k * 420 + t * 14) % 1500) - 200; ell(ctx, cx, 330 + k * 160, 220, 40, 0, '#c9c4cf'); } ctx.restore();
    // Paris on the horizon (grey silhouettes, the tower)
    const hz = 1180; for (let i = 0; i < 20; i++) { const bx = i * 60 - 40, bh = 30 + ((i * 37) % 60); fillRR(ctx, bx, hz - bh, 54, bh, 4, '#5e6678'); }
    at(ctx, 250, hz, 1, 0, () => { poly(ctx, [[-50, 0], [-6, -230], [6, -230], [50, 0], [28, 0], [0, -60], [-28, 0]], '#4f566a'); fillRR(ctx, -34, -80, 68, 12, 4, '#4f566a'); line(ctx, [[0, -230], [0, -270]], 5, '#4f566a'); });
    gfill(ctx, C.field, C.fieldD, hz); for (let r = 0; r < 14; r++) { const y = hz + 20 + r * r * 4.2; line(ctx, [[-100, y], [1200, y + r * 2]], 4 + r * 0.6, r % 2 ? C.fieldL : C.fieldD); } }
  S.varig = (ctx, t) => { // 1973: a jet coming in to land near Paris; smoke from the rear toilet
    const sm = EO(t, w(5, 'smoke') - 0.2, w(5, 'poured') + 0.3), rear = t > w(5, 'rear') - 0.15;
    duskField(ctx, t);
    cam(ctx, t, CUT.varig, CUT.bin, rear ? { z0: 1.5, z1: 1.58, cx: 380, cy: 760 } : { z0: 1.0, z1: 1.12, cy: 900, punch: [w(4, 'landing'), w(5, 'smoke')] });
    const u = ph(t, CUT.varig, CUT.bin), px = H.lerp(560, 640, u), py = H.lerp(720, 800, u);
    smokePuffs(ctx, t, px - 260 * 0.82, py - 30, 22, sm, { dir: Math.PI + 0.3, len: 600, spread: 0.3, sz: 1.6, sp: 170, alpha: 0.95, col: '#6e757c', col2: '#555c63' });
    jet(ctx, px, py, 0.82, t, { rot: 0.08, gear: true, stripe: '#3b5c7a' });
    if (sm > 0.01) { ctx.save(); ctx.globalAlpha = 0.8 * sm; at(ctx, px, py, 0.82, 0.08, () => { for (let i = 0; i < 3; i++) fillRR(ctx, -300 + i * 42, -40, 20, 24, 8, C.smokeD); }); ctx.restore(); }
    scr(ctx, () => { pill(ctx, '1973', 540, 310, pop(t, w(4, 'in') - 0.1) * (rear ? 0 : 1), { size: 110, bg: C.cream }); pill(ctx, 'NEAR PARIS', 760, 470, pop(t, w(4, 'paris') - 0.12) * (rear ? 0 : 1), { size: 64, bg: C.cream });
      if (rear) pill(ctx, 'A REAR TOILET', 540, 310, pop(t, w(5, 'rear') - 0.12), { size: 88, bg: C.mustard }); });
  };
  S.bin = (ctx, t) => { // cutaway of the toilet's trash bin: a lit cigarette falls in among paper towels
    grad(ctx, '#d2d9de', '#aeb9c1'); cam(ctx, t, CUT.bin, CUT.quiet, { z0: 1.0, z1: 1.14, cy: 1050, punch: [w(6, 'cigarette'), w(6, 'bin')] });
    fillRR(ctx, 120, 420, 840, 120, 20, C.cream); ell(ctx, 540, 470, 240, 50, 0, '#c6cfd6'); fillRR(ctx, 520, 300, 40, 140, 14, C.steel); // sink counter
    shade(ctx, () => { ctx.beginPath(); ctx.roundRect(140, 540, 800, 1240, 24); }, C.door, C.doorD, -16, 0);
    fillRR(ctx, 380, 620, 320, 90, 14, C.steel); text(ctx, 'PUSH', 540, 668, 46, C.steelD); // flap
    ctx.save(); ctx.beginPath(); ctx.roundRect(220, 780, 640, 920, 24); ctx.fillStyle = '#5b6670'; ctx.fill(); ctx.clip();
    const r = H.rng('towels'); for (let i = 0; i < 26; i++) { const x = r.range(260, 820), y = r.range(1180, 1680); at(ctx, x, y, 1, r.range(0, 3), () => { poly(ctx, [[-70, -30], [-10, -55], [60, -35], [75, 20], [10, 50], [-60, 35]], i % 3 ? C.towel : C.towelD); line(ctx, [[-40, -10], [30, 10]], 4, C.towelD); }); }
    const fall = EI(t, w(6, 'cigarette') - 0.15, w(6, 'had') + 0.1), cy = H.lerp(830, 1150, fall);
    if (t > w(6, 'lit') - 0.15) cigarette(ctx, 560, cy, 2.0, H.lerp(-0.3, 0.4, fall), t, 1);
    const wisp = EO(t, w(6, 'trash') - 0.2, P[6].e + 0.2); smokePuffs(ctx, t, 520, 1180, 10, wisp, { len: 420, sz: 0.9, spread: 0.3, alpha: 0.7 });
    ctx.restore(); ctx.beginPath(); ctx.roundRect(220, 780, 640, 920, 24); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.stroke();
    scr(ctx, () => { pill(ctx, 'INVESTIGATORS THINK', 540, 310, pop(t, w(6, 'investigators') - 0.12), { size: 74, bg: C.cream }); pill(ctx, 'TRASH BIN', 820, 760, pop(t, w(6, 'trash') - 0.12), { size: 60, bg: C.mustard }); });
  };
  S.quiet = (ctx, t) => { // quiet: 123 small lights on a dark field
    grad(ctx, '#2e3a4a', '#4a5568'); cam(ctx, t, CUT.quiet, CUT.makers, { z0: 1.0, z1: 1.08, cy: 960 });
    const k = 0.55 + 0.45 * EO(t, w(7, 'hundred') - 0.2, w(7, 'people') + 0.1);
    for (let i = 0; i < 123; i++) { const row = Math.floor(i / 11), col = i % 11, x = 540 + (col - 5) * 78 + (row % 2 ? 0 : 0), y = 620 + row * 78;
      ctx.save(); ctx.globalAlpha = k * (0.75 + 0.25 * Math.sin(t * 1.5 + i * 0.7)); circle(ctx, x, y - 14, 14, '#e8e2d4'); fillRR(ctx, x - 18, y + 2, 36, 26, 12, '#e8e2d4'); ctx.restore(); }
    scr(ctx, () => { ctx.globalAlpha = EO(t, w(7, 'hundred') - 0.1, w(7, 'twentythree') + 0.1); text(ctx, '123', 540, 360, 190, '#f0e9da'); text(ctx, 'PEOPLE DIED', 540, 490, 70, '#c9c2b3'); ctx.globalAlpha = 1; });
  };
  function officials(ctx, t) { // three rule makers at a table studying a toilet drawing
    cabinWall(ctx, t, { c0: '#d9d2c4', c1: '#b9b0a0' }); fillRR(ctx, 680, 430, 300, 250, 16, '#9a8f7e'); fillRR(ctx, 696, 446, 268, 218, 10, '#e9e3d6'); noSmoke(ctx, 830, 555, 80);
    [[230, C.navy, C.hair, C.skin, C.skinD, '#a6433a'], [540, C.slate, C.hair2, C.skin2, C.skin2D, '#2f4a68'], [850, '#4d5a46', '#6b6b6b', C.skin, C.skinD, '#c9a45a']].forEach(([x, sh, hc, sk, skD, tie], i) =>
      person(ctx, x, 1700, 0.9, t, { shirt: sh, hairC: hc, skin: sk, skinD: skD, tie, face: 'neutral', seed: i + 2, look: (i === 0 ? 1 : i === 2 ? -1 : 0) * 0.6 + Math.sin(t * 1.7 + i) * 0.4, hand: [-60 + Math.sin(t * 2.3 + i * 2) * 60, -560 + Math.cos(t * 2.9 + i) * 50], handL: [60 + Math.sin(t * 1.9 + i) * 40, -560 + Math.sin(t * 3.1 + i) * 60] }));
    shade(ctx, () => { ctx.beginPath(); ctx.roundRect(40, 1280, 1000, 120, 20); }, '#8a6a4a', '#6d5238', 0, -10); fillRR(ctx, 40, 1400, 1000, 600, 0, '#6d5238');
    at(ctx, 540, 1300, 1, -0.05, () => { fillRR(ctx, -200, -60, 400, 110, 8, C.paper); ashtray(ctx, -110, 0, 0.18, t, { label: false }); fillRR(ctx, -40, -30, 200, 14, 7, '#cfc6b2'); fillRR(ctx, -40, 0, 160, 14, 7, '#cfc6b2'); });
  }
  function armrest(ctx, t) { // 1973: a cabin seat with an ashtray in the armrest
    grad(ctx, '#6f6a62', '#4e4a45'); fillRR(ctx, -100, 1500, 1300, 600, 0, '#3e3a36');
    shade(ctx, () => { ctx.beginPath(); ctx.roundRect(260, 380, 560, 900, 80); }, '#8a5a3c', '#6e4630', -16, 0); fillRR(ctx, 300, 420, 480, 200, 60, '#d8c9a8');
    shade(ctx, () => { ctx.beginPath(); ctx.roundRect(200, 1200, 700, 260, 60); }, '#8a5a3c', '#6e4630', 0, -12);
    shade(ctx, () => { ctx.beginPath(); ctx.roundRect(120, 1080, 200, 420, 40); }, '#7b7468', '#5e584f', -10, 0);
    at(ctx, 220, 1130, 0.36, 0, () => ashtray(ctx, 0, 0, 1, t, { label: false, open: 0.7 + Math.sin(t * 2) * 0.05 }));
    smokePuffs(ctx, t, 230, 1110, 10, 0.8, { len: 520, sz: 0.7, spread: 0.3, alpha: 0.6, sp: 160 }); }
  S.makers = (ctx, t) => { // 1973: smoking allowed (armrest ashtray) -> rules changed -> no cigarettes in bins, ashtrays -> later banned -> some still sneak one
    const off = t > w(8, 'after') - 0.12, bins = t > P[9].s - 0.12, ban = t > P[10].s - 0.12, sneak = t > w(10, 'some') - 0.12;
    if (!off) { cam(ctx, t, CUT.makers, w(8, 'after'), { z0: 1.0, z1: 1.3, cy: 1100, cx: 380, dx: 60, punch: [w(8, 'allowed')] }); armrest(ctx, t);
      scr(ctx, () => { pill(ctx, 'IN 1973', 540, 310, pop(t, CUT.makers + 0.1), { size: 100, bg: C.cream }); pill(ctx, 'SMOKING ALLOWED', 540, 480, pop(t, w(8, 'smoking') - 0.1), { size: 72, bg: C.mustard }); }); return; }
    if (!bins) { cam(ctx, t, w(8, 'after') - 0.12, P[9].s, { z0: 1.0, z1: 1.14, cy: 1000, dx: -40, punch: [w(8, 'rules'), w(8, 'changed')] }); officials(ctx, t);
      scr(ctx, () => { pill(ctx, 'THE RULES CHANGED', 540, 310, pop(t, w(8, 'rules') - 0.12), { size: 88, bg: C.cream }); }); return; }
    cabinWall(ctx, t, { c0: '#c9d4dc', c1: '#a3b3bf' });
    if (!ban) { cam(ctx, t, P[9].s - 0.12, P[10].s, { z0: 0.95, z1: 1.05, cy: 960, dx: 0, punch: [w(9, 'cigarettes'), w(9, 'bins'), w(9, 'ashtrays')] });
      at(ctx, 340, 1000, 1.05, 0, () => { fillRR(ctx, -190, -180, 380, 420, 24, C.steel); fillRR(ctx, -140, -130, 280, 90, 14, C.steelD); text(ctx, 'PUSH', 0, -85, 48, C.steelL); text(ctx, 'TRASH', 0, 120, 56, C.ink); cigarette(ctx, Math.sin(t * 3) * 30, -250 + Math.abs(Math.sin(t * 4.5)) * -60, 1.5, 0.3 + Math.sin(t * 5) * 0.3, t, 0); });
      bigX(ctx, 340, 960, 200, pop(t, w(9, 'bins') - 0.08));
      { const ka = pop(t, w(9, 'ashtrays') - 0.1); ctx.save(); ctx.globalAlpha = 0.45 + 0.55 * Math.min(1, ka); at(ctx, 790, 1000, 0.55 + 0.27 * ka, 0, () => ashtray(ctx, 0, 0, 1, t, {})); ctx.restore(); } tick(ctx, 800, 1250, 90, pop(t, w(9, 'ashtrays') + 0.05));
      scr(ctx, () => { pill(ctx, 'NOT IN THE BIN', 540, 310, pop(t, w(9, 'bins') - 0.1) * (1 - ph(t, w(9, 'ashtrays') - 0.15, w(9, 'ashtrays') - 0.05)), { size: 88, bg: C.red, col: C.white }); pill(ctx, 'ASHTRAYS INSTEAD', 540, 310, pop(t, w(9, 'ashtrays') - 0.1), { size: 84, bg: C.mustard }); }); return; }
    if (!sneak) { cam(ctx, t, P[10].s - 0.12, w(10, 'some'), { z0: 1.0, z1: 1.06, cy: 960, punch: [w(10, 'banned')] });
      noSmoke(ctx, 540, 1050, 300, pop(t, P[10].s - 0.05)); detector(ctx, 540, 420, 1.6, t, 0);
      scr(ctx, () => { pill(ctx, 'LATER: BANNED', 540, 1430, pop(t, w(10, 'banned') - 0.1), { size: 90, bg: C.cream }); }); return; }
    cam(ctx, t, w(10, 'some') - 0.12, CUT.panic, { z0: 1.1, z1: 1.2, cy: 900, punch: [w(10, 'sneak')] });
    fillRR(ctx, 60, 200, 960, 1800, 30, C.door); detector(ctx, 540, 250, 1.1, t, 0);
    person(ctx, 540, 2100, 1.2, t, { face: 'sly', shirt: '#7a5a8a', hairC: C.hair2, look: -0.8, hold: 'cig', hand: [-250, -830], seed: 5 });
    scr(ctx, () => { pill(ctx, 'SOME STILL DO', 540, 1400, pop(t, w(10, 'some') - 0.1), { size: 80, bg: C.mustard }); });
  };
  S.panic = (ctx, t) => { // the alarm beeps: panic; where does the cigarette go?
    const q = t > P[12].s - 0.12;
    cabinWall(ctx, t, { c0: '#d9b9ad', c1: '#b48f84' }); fillRR(ctx, 60, 200, 960, 1800, 30, '#e3d2cb');
    cam(ctx, t, CUT.panic, CUT.choice, q ? { z0: 1.0, z1: 1.04, cy: 1000 } : { z0: 1.15, z1: 1.3, cy: 820, punch: [w(11, 'beeps'), w(11, 'panic')], pk: 0.08, shake: (tt) => 6 * ph(tt, w(11, 'panic') - 0.05, w(11, 'panic')) * (1 - ph(tt, w(11, 'panic'), w(11, 'panic') + 0.5)) });
    detector(ctx, 540, 250, 1.1, t, t > w(11, 'alarm') - 0.15 ? 1 : 0);
    if (!q) person(ctx, 540, 2100, 1.2, t, { face: t > w(11, 'panic') - 0.15 ? 'panic' : 'worried', shirt: '#7a5a8a', hairC: C.hair2, hold: 'cig', hand: [-250, -830 + Math.sin(t * 14) * 14], seed: 5, look: Math.sin(t * 9) });
    else { const dart = Math.sin((t - P[12].s) * 5);
      person(ctx, 540, 2250, 1.05, t, { face: 'panic', shirt: '#7a5a8a', hairC: C.hair2, hold: 'cig', hand: [-260, -860], seed: 5, look: dart });
      at(ctx, 190, 1180, 1, 0, () => { fillRR(ctx, -150, -100, 300, 260, 20, C.steel); fillRR(ctx, -110, -60, 220, 70, 12, C.steelD); text(ctx, 'PUSH', 0, -25, 40, C.steelL); text(ctx, 'TRASH', 0, 100, 44, C.ink); });
      at(ctx, 890, 1180, 0.55, 0, () => ashtray(ctx, 0, 0, 1, t, {}));
      arrow(ctx, 430, 900, 250, 1040, EO(t, w(12, 'cigarette') - 0.2, w(12, 'go')), C.white, 14); arrow(ctx, 650, 900, 830, 1040, EO(t, w(12, 'cigarette') - 0.1, w(12, 'go') + 0.1), C.white, 14); }
    scr(ctx, () => { if (!q) { pill(ctx, 'BEEP! BEEP!', 540, 560, pop(t, w(11, 'beeps') - 0.1), { size: 96, bg: C.red, col: C.white, rot: -0.05 }); pill(ctx, 'PANIC!', 540, 1400, pop(t, w(11, 'panic') - 0.1), { size: 100, bg: C.mustard }); }
      else pill(ctx, 'WHERE DOES IT GO?', 540, 310, pop(t, P[12].s - 0.1), { size: 84, bg: C.cream }); });
  };
  S.choice = (ctx, t) => { // not the paper towels (X) - the ashtray, right by the door (tick): stubbed out
    const ash = t > P[14].s - 0.15;
    if (!ash) { grad(ctx, '#d2d9de', '#aeb9c1'); cam(ctx, t, CUT.choice, P[14].s - 0.15, { z0: 1.0, z1: 1.08, cy: 1000, punch: [w(13, 'paper')] });
      fillRR(ctx, 180, 560, 720, 1100, 24, '#5b6670'); const r = H.rng('tw2'); for (let i = 0; i < 30; i++) { const x = r.range(230, 850), y = r.range(900, 1620); at(ctx, x, y, 1.1, r.range(0, 3), () => poly(ctx, [[-70, -30], [-10, -55], [60, -35], [75, 20], [10, 50], [-60, 35]], i % 3 ? C.towel : C.towelD)); }
      fillRR(ctx, 150, 520, 780, 90, 18, C.steel); text(ctx, 'PAPER TOWELS', 540, 567, 50, C.steelD);
      bigX(ctx, 540, 1150, 260, pop(t, w(13, 'not') - 0.05)); scr(ctx, () => { pill(ctx, 'NOT HERE!', 540, 310, pop(t, w(13, 'not') - 0.1), { size: 104, bg: C.red, col: C.white }); }); return; }
    const sb = EO(t, w(14, 'ashtray') - 0.25, w(14, 'ashtray') + 0.25), door = t > w(14, 'right') - 0.12;
    cam(ctx, t, P[14].s - 0.15, CUT.matters, door ? { z0: 1.0, z1: 1.05, cy: 960 } : { z0: 1.55, z1: 1.6, cy: 1060, punch: [w(14, 'ashtray')] });
    lavDoor(ctx, t, { occ: true, open: door ? 0.15 : 0.9, butt: door ? 0 : (sb > 0.9 ? 1 : 2) });
    if (!door) { const hx = H.lerp(760, 590, sb), hy = H.lerp(880, 1050, sb); at(ctx, hx, hy, 1.1, 0.5, () => { line(ctx, [[0, 0], [260, -220]], 70, '#7a5a8a'); circle(ctx, 0, 0, 46, C.skin2); fillRR(ctx, -50, -16, 44, 26, 12, C.skin2D); }); }
    if (sb > 0.9 && !door) smokePuffs(ctx, t, 560, 1080, 6, 1 - ph(t, w(14, 'ashtray') + 0.2, w(14, 'right')), { len: 200, sz: 0.6, alpha: 0.6 });
    scr(ctx, () => { tick(ctx, 860, 1380, 110, pop(t, w(14, 'ashtray') - 0.05)); pill(ctx, 'RIGHT BY THE DOOR', 540, 310, pop(t, w(14, 'right') - 0.12), { size: 80, bg: C.mustard }); });
  };
  S.matters = (ctx, t) => { // a missing one is a big deal: the checklist a plane needs before passengers board
    grad(ctx, '#3f5470', '#6c809a'); cam(ctx, t, CUT.matters, CUT.jazz, { z0: 1.0, z1: 1.1, cy: 980, punch: [w(15, 'missing'), w(15, 'deal')] });
    at(ctx, 540, 1030, 1, -0.04, () => { longShadow(ctx, (c) => fillRR(ctx, -400, -620, 800, 1240, 28, c || '#8a6a4a'), 18); fillRR(ctx, -360, -560, 720, 1140, 16, C.paper); fillRR(ctx, -120, -660, 240, 90, 20, C.steelD);
      text(ctx, 'BEFORE IT LEAVES', 0, -470, 54, C.slate); const items = ['ENGINES', 'FUEL', 'OXYGEN', 'ASHTRAY']; items.forEach((s2, i) => { const y = -330 + i * 190, hl = i === 3; if (hl) fillRR(ctx, -330, y - 70, 660, 140, 20, mixC(C.paper, '#f1b8a8', EO(t, w(15, 'missing') - 0.1, w(15, 'missing') + 0.2)));
        ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.strokeRect(-290, y - 36, 72, 72); ctx.restore(); text(ctx, s2, 40, y + 4, 76, C.ink);
        if (!hl) at(ctx, -254, y, 1, 0, () => line(ctx, [[-26, 0], [-6, 24], [34, -30]], 14, C.green)); else { const k = pop(t, w(15, 'missing') - 0.05); if (k > 0.01) at(ctx, -254, y, k, 0, () => { line(ctx, [[-26, -26], [26, 26]], 14, C.red); line(ctx, [[26, -26], [-26, 26]], 14, C.red); }); } }); });
    scr(ctx, () => { pill(ctx, 'A MISSING ONE?', 540, 310, pop(t, w(15, 'missing') - 0.12), { size: 88, bg: C.cream }); stamp(ctx, 'NOT READY', 600, 1460, pop(t, w(15, 'deal') - 0.08), C.red, -0.1, 100); });
  };
  function apron(ctx, t) { grad(ctx, '#aebfce', '#e6dccb', -200, 1300); fillRR(ctx, -100, 760, 1300, 480, 0, '#8494a2'); fillRR(ctx, -60, 820, 760, 200, 14, '#c5d3dd');
    text(ctx, 'FREDERICTON', 330, 800, 46, C.white); gfill(ctx, '#9aa3a9', '#7f8890', 1240); for (let i = 0; i < 5; i++) fillRR(ctx, i * 260 - 60, 1560, 140, 20, 8, C.mustard); }
  S.jazz = (ctx, t) => { // 2011: the flight at the gate is missing one; passengers wait while the clock runs to nearly nine hours
    apron(ctx, t); cam(ctx, t, CUT.jazz, CUT.map, { z0: 1.0, z1: 1.1, cy: 1000, punch: [w(16, 'missing'), w(17, 'nine')] });
    prop(ctx, 560, 1330, 0.85, t * 0.05, { faces: true });
    const hrs = 8.92 * EI(t, w(17, 'passengers') - 0.1, w(17, 'nine') - 0.05);
    at(ctx, 740, 540, 0.9, 0, () => { circle(ctx, 8, 12, 170, 'rgba(30,38,48,0.3)'); circle(ctx, 0, 0, 170, C.white); ctx.beginPath(); ctx.arc(0, 0, 170, 0, TAU); ctx.lineWidth = 16; ctx.strokeStyle = C.ink; ctx.stroke();
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, [[Math.sin(a) * 135, -Math.cos(a) * 135], [Math.sin(a) * 150, -Math.cos(a) * 150]], 8, C.ink); }
      const h0 = 2.83 + (t - CUT.jazz) * 0.01, hh = h0 + hrs; // starts at about 2:50
      if (hrs > 0.01) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 120, -Math.PI / 2 + h0 / 12 * TAU, -Math.PI / 2 + hh / 12 * TAU); ctx.closePath(); ctx.fillStyle = 'rgba(200,85,61,0.35)'; ctx.fill(); }
      line(ctx, [[0, 0], [Math.sin(hh / 12 * TAU) * 90, -Math.cos(hh / 12 * TAU) * 90]], 16, C.ink); line(ctx, [[0, 0], [Math.sin(hh * TAU) * 130, -Math.cos(hh * TAU) * 130]], 9, C.red); circle(ctx, 0, 0, 14, C.ink); });
    const mk = EO(t, w(16, 'missing') - 0.15, w(16, 'missing') + 0.2);
    if (mk > 0.01) at(ctx, 270, 560, mk, 0, () => { circle(ctx, 6, 10, 150, 'rgba(30,38,48,0.3)'); circle(ctx, 0, 0, 150, C.door); ashtray(ctx, 0, 0, 0.5, t, { missing: true }); ctx.beginPath(); ctx.arc(0, 0, 146, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.stroke(); });
    scr(ctx, () => { pill(ctx, '2011', 540, 310, pop(t, w(16, 'in') - 0.1) * (mk > 0.5 ? 0 : 1), { size: 100, bg: C.cream }); if (mk > 0.5) pill(ctx, 'MISSING ONE', 540, 310, 1, { size: 90, bg: C.red, col: C.white }); pill(ctx, 'CANADA', 760, 880, pop(t, w(16, 'canada') - 0.12) * (hrs > 0.05 ? 0 : 1), { size: 64, bg: C.cream });
      if (hrs > 0.02) chip(ctx, (hrs > 8.9 ? '~9' : Math.round(hrs)) + ' H', 740, 810, 1, { r: 100, fs: 0.6, bg: C.mustard }); });
  };
  S.map = (ctx, t) => { // the empty plane flies to Halifax for a new ashtray
    grad(ctx, C.sea, C.seaD); cam(ctx, t, CUT.map, CUT.nine, { z0: 1.0, z1: 1.06, cy: 980, punch: [w(18, 'halifax'), w(18, 'new')] });
    poly(ctx, [[-100, 200], [1200, 200], [1200, 520], [900, 600], [700, 820], [460, 900], [240, 1040], [-100, 1100]], C.land); // New Brunswick side
    poly(ctx, [[1200, 1000], [1000, 1060], [820, 1180], [620, 1300], [520, 1420], [600, 1560], [820, 1620], [1200, 1500]], C.land); // Nova Scotia
    ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 5; i++) { const x = ((i * 260 + t * 20) % 1300) - 100; line(ctx, [[x, 1180], [x + 80, 1180]], 6, C.white); } ctx.restore();
    text(ctx, 'BAY OF FUNDY', 380, 1240, 40, 'rgba(255,255,255,0.75)');
    const F = [300, 640], Hx = [860, 1400]; circle(ctx, F[0], F[1], 26, C.ink); circle(ctx, Hx[0], Hx[1], 26, C.ink); text(ctx, 'FREDERICTON', F[0] + 60, F[1] + 80, 50, C.ink); text(ctx, 'HALIFAX', Hx[0] + 60, Hx[1] + 80, 56, C.ink);
    const go = EI(t, w(18, 'empty') - 0.2, w(18, 'halifax') + 0.1), back = EI(t, w(18, 'new') - 0.1, P[18].e + 0.6);
    const ctl = [780, 820]; const bez = (u) => [(1 - u) ** 2 * F[0] + 2 * (1 - u) * u * ctl[0] + u * u * Hx[0], (1 - u) ** 2 * F[1] + 2 * (1 - u) * u * ctl[1] + u * u * Hx[1]];
    ctx.save(); ctx.setLineDash([24, 18]); ctx.beginPath(); for (let i = 0; i <= 40; i++) { const p = bez(i / 40); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.lineWidth = 10; ctx.strokeStyle = C.white; ctx.stroke(); ctx.restore();
    const u = back > 0 ? 1 - back : go, p = bez(u), p2 = bez(H.clamp(u + (back > 0 ? -0.02 : 0.02))), ang = Math.atan2(p2[1] - p[1], p2[0] - p[0]);
    at(ctx, p[0], p[1], 1, 0, () => { at(ctx, 0, 0, [0.42 * (back > 0 ? -1 : 1), 0.42], (back > 0 ? -1 : 1) * 0.12, () => prop(ctx, 0, 0, 1, t, { gear: false }));
      const has = t > w(18, 'new') - 0.2; if (has) at(ctx, 0, -110, pop(t, w(18, 'new') - 0.2), 0, () => { circle(ctx, 0, 0, 70, C.mustard); ashtray(ctx, 0, 0, 0.28, t, { label: false }); }); });
    scr(ctx, () => { pill(ctx, 'EMPTY PLANE', 540, 310, pop(t, w(18, 'empty') - 0.12) * (t > w(18, 'new') - 0.2 ? 0 : 1), { size: 90, bg: C.cream }); if (t > w(18, 'new') - 0.2) pill(ctx, 'FOR 1 ASHTRAY', 540, 310, pop(t, w(18, 'new') - 0.15), { size: 90, bg: C.mustard }); });
  };
  S.nine = (ctx, t) => { // nine hours vs one ashtray on a balance: the ashtray wins
    grad(ctx, '#e6dccb', '#c9bca6'); cam(ctx, t, CUT.nine, CUT.end, { z0: 0.96, z1: 1.04, cy: 1000, punch: [w(19, 'nine'), w(19, 'ashtray')], pk: 0.08 });
    const tip = EO(t, w(19, 'ashtray') - 0.2, w(19, 'ashtray') + 0.25) * 0.3 - 0.12 * EO(t, w(19, 'nine') - 0.1, w(19, 'hours'));
    fillRR(ctx, 500, 700, 80, 800, 20, C.brass); fillRR(ctx, 360, 1480, 360, 60, 24, C.brass);
    at(ctx, 540, 720, 1, tip, () => { fillRR(ctx, -330, -18, 660, 36, 18, C.brass); circle(ctx, 0, 0, 34, C.brass);
      [[-300, 'L'], [300, 'R']].forEach(([x, sd]) => at(ctx, x, 0, 1, -tip, () => { line(ctx, [[-110, 330], [0, 0], [110, 330]], 6, C.ink); ell(ctx, 0, 340, 160, 34, 0, C.steelD);
        if (sd === 'L') { circle(ctx, 0, 220, 110, C.white); ctx.beginPath(); ctx.arc(0, 220, 110, 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.stroke(); line(ctx, [[0, 220], [0, 150]], 10, C.ink); line(ctx, [[0, 220], [-60, 220]], 14, C.ink); text(ctx, '9 HOURS', 0, 390, 56, C.ink); }
        else { ashtray(ctx, 0, 270, 0.42, t, { label: false }); text(ctx, '1 ASHTRAY', 0, 390, 56, C.ink); } })); });
    scr(ctx, () => { pill(ctx, 'NINE HOURS.', 540, 310, pop(t, w(19, 'nine') - 0.1) * (1 - ph(t, w(19, 'for') - 0.12, w(19, 'for') - 0.02)), { size: 96, bg: C.cream }); pill(ctx, 'FOR AN ASHTRAY', 540, 310, pop(t, w(19, 'for') - 0.1), { size: 92, bg: C.red, col: C.white }); });
  };
  function choiceChips(ctx, t) { chip(ctx, 'OVERKILL', 270, 540, pop(t, P[20].s - 0.02) * (1 + 0.12 * pop(t, w(20, 'overkill') - 0.1)), { r: 140, fs: 0.3, bg: C.red, col: C.white });
    chip(ctx, 'RIGHT', 810, 540, pop(t, P[20].s + 0.1) * (1 + 0.12 * pop(t, w(20, 'right') - 0.1)), { r: 140, fs: 0.42, bg: C.green, col: C.white }); }
  S.end = (ctx, t) => { // overkill or exactly right? two choice buttons over the gate window
    cabinWall(ctx, t, { c0: '#c9d4dc', c1: '#a3b3bf' }); fillRR(ctx, 80, 560, 920, 700, 30, '#8494a2'); ctx.save(); ctx.beginPath(); ctx.roundRect(110, 590, 860, 640, 20); ctx.clip(); grad(ctx, '#aebfce', '#e6dccb', 590, 1230); fillRR(ctx, 0, 1040, 1080, 200, 0, '#8d969c'); prop(ctx, 560, 1000, 0.8, t * 0.05, {}); ctx.restore();
    cam(ctx, t, CUT.end, CUT.loop, { z0: 1.02, z1: 1.08, cy: 980, punch: [w(20, 'overkill'), w(20, 'right')] });
    person(ctx, 540, 2350, 1.0, t, { face: 'think', shirt: C.navy, hairC: C.hair, seed: 9, look: Math.sin(t * 1.5) * 0.6, hand: [-80, -1000], handL: [200, -420] });
    scr(ctx, () => { pill(ctx, 'YOUR CALL?', 540, 310, pop(t, P[20].s - 0.05), { size: 100, bg: C.cream }); choiceChips(ctx, t); });
  };
  S.loop = (ctx, t) => { S.hook(ctx, t, false, t - CUT.loop); scr(ctx, () => choiceChips(ctx, t)); };

  // ---------- captions ----------
  
  const GROUPS = [[3, 3], [4, 3], [3, 3, 3], [1], [2, 3, 4], [4, 4], [2, 3, 2, 4], [4, 2], [2, 3, 3, 3], [2, 3, 2], [1, 3, 2, 3], [4, 2], [5], [5], [3, 4], [3, 4], [2, 4, 2, 3], [2, 3], [3, 3, 4], [2, 3], [1, 3]];
  const CAPS = (() => { const out = []; P.forEach((p, pi) => { const tx = p.text.split(/\s+/); let j = 0; (GROUPS[pi] || [tx.length]).forEach((n) => { const g = []; for (let k = 0; k < n && j < tx.length; k++, j++) { let lab = tx[j].replace(/[.,:!?]/g, ''); if (lab) g.push([lab, p.words[j][1]]); }
      const nx = j < p.words.length ? p.words[j][1] : p.e + 0.25; if (g.length) out.push({ s: g[0][1], e: nx, grp: g }); }); }); return out; })();
  const CUTS = Object.values(CUT);
  function captions(ctx, t) {
    if (t < 1.75 || t >= CUT.loop) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c || !c.grp.length) return; const last = c.grp[c.grp.length - 1][1];
    if (CUTS.some((x) => x > last + 0.05 && t >= x)) return;
    const size = 88; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 110) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, 1600); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.mustard : C.white; ctx.globalAlpha = on ? 1 : 0.6; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }
  // ---------- transitions ----------
  const ORDER = [['hook', 0], ['ground', CUT.ground, 'cut'], ['rule', CUT.rule, 'puff', 540, 960], ['varig', CUT.varig, 'cut'], ['bin', CUT.bin, 'cut'], ['quiet', CUT.quiet, 'cut'], ['makers', CUT.makers, 'cut'],
    ['panic', CUT.panic, 'whip'], ['choice', CUT.choice, 'cut'], ['matters', CUT.matters, 'puff', 540, 1000], ['jazz', CUT.jazz, 'cut'], ['map', CUT.map, 'cut'], ['nine', CUT.nine, 'puff', 540, 900], ['end', CUT.end, 'whip'], ['loop', CUT.loop, 'cut']];
  const HALF = { puff: 0.18, whip: 0.13, cut: 0 }; let GRN = null;
  function draw1(ctx, n, t) { ctx.save(); BASE = ctx.getTransform(); S[n](ctx, t); ctx.restore(); }
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + HALF[ORDER[i + 1][2]]) i++;
    const cur = ORDER[i], nx = ORDER[i + 1], draw = (n) => draw1(ctx, n, t);
    if (nx && nx[2] !== 'cut' && t >= nx[1] - HALF[nx[2]]) { const h = HALF[nx[2]], u = EI(t, nx[1] - h, nx[1] + h);
      if (nx[2] === 'whip') { [[cur[0], -u * W], [nx[0], (1 - u) * W]].forEach(([n, x]) => { ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W, HH); ctx.clip(); ctx.translate(x, 0); draw(n); ctx.restore(); }); }
      else { const x = nx[3] || 540, y = nx[4] || 900, r = u * 1450; draw(cur[0]); if (r > 1) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); draw(nx[0]); ctx.restore(); cloudWipe(ctx, x, y, r); } }
    } else draw(cur[0]);
    captions(ctx, t); H.vignette(ctx, Wd, Hd, 0.22, '36,48,59');
    if (!GRN || GRN.width !== Wd) { GRN = H.layer(Wd, Hd); const gc = GRN.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 7, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.abs(n) * (n > 0 ? 3 : 1.2); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GRN, 0, 0);
  }
  // ---------- sound: synthesized from the kit, modelled on the real sources (see sound.md) ----------
  function scoreSound(k) {
    const hum = (t, d, g = 0.05) => k.noise(t, { dur: d, color: 'brown', filter: 'lowpass', f: 260, gain: g, a: Math.min(0.4, d * 0.2), bus: 'amb' });
    const clank = (t, g = 0.6) => { k.play('click', t, { f: 2600, gain: g }); k.play('tock', t + 0.02, { gain: g * 0.9 }); k.tone(t, { f: 1850, type: 'triangle', dur: 0.25, gain: 0.12 * g, a: 0.002 }); };
    const beep = (t, n = 4, g = 0.35) => { for (let i = 0; i < n; i++) k.tone(t + i * 0.4, { f: 3100, type: 'square', dur: 0.18, gain: g, a: 0.005 }); };
    const sizzle = (t, g = 0.5) => k.noise(t, { dur: 0.5, color: 'white', filter: 'highpass', f: 3500, gain: g, a: 0.01 });
    const engine = (t, d, g = 0.2) => { k.noise(t, { dur: d, color: 'pink', filter: 'bandpass', f: [[0, 900], [d, 1400]], q: 1.2, gain: g, a: 0.4 }); k.tone(t, { f: [[0, 160], [d, 190]], type: 'sawtooth', dur: d, gain: g * 0.15, a: 0.4 }); };
    ORDER.slice(1).forEach(([, c, m]) => { if (m === 'whip') k.play('whoosh', c - 0.2, { dur: 0.42, gain: 0.35, top: 1500 }); else if (m === 'puff') k.play('whoosh', c - 0.22, { dur: 0.5, gain: 0.3, top: 800 }); else k.play('swish', c - 0.05, { dur: 0.14, gain: 0.25, minor: true }); });
    hum(0, DURATION, 0.045); // cabin air
    // hook: the flap rattles, clank on 'plane'
    clank(0.05, 0.5); clank(w(0, 'plane') - 0.05, 0.6); k.play('pop', 0.02, { f: 520, gain: 0.3, minor: true });
    // ground: pop on the inset, stamp on 'ground'
    engine(CUT.ground, 2.0, 0.12); k.play('pop', w(1, 'missing') - 0.12, { f: 560, gain: 0.6 }); k.play('stamp', w(1, 'ground') - 0.08, { gain: 1.1 }); k.play('impact', w(1, 'ground') - 0.08, { gain: 0.4 });
    // rule: three pops (toilets), paper slide, stamp, '?' ding
    [w(2, 'safety') - 0.1, w(2, 'rules') - 0.05, w(2, 'still') - 0.05].forEach((tt, i) => k.play('pop', tt, { f: 500 + i * 90, gain: 0.55 })); k.play('paper', w(2, 'require') - 0.15, { gain: 0.6 }); k.play('stamp', w(2, 'toilets') - 0.08, { gain: 1.0 }); k.play('ding', P[3].s - 0.1, { gain: 0.35 });
    // varig: jet approach, smoke hiss
    engine(CUT.varig, CUT.bin - CUT.varig, 0.2); k.noise(w(5, 'smoke') - 0.2, { dur: 2.2, color: 'pink', filter: 'bandpass', f: 1800, q: 0.8, gain: 0.25, a: 0.4 });
    // bin: flap squeak + fall, a tiny hiss as it lands, smoke
    k.play('click', w(6, 'cigarette') - 0.3, { f: 1200, gain: 0.5 }); k.play('paper', w(6, 'had') + 0.05, { gain: 0.5 }); sizzle(w(6, 'trash') - 0.15, 0.3);
    // quiet: a low tone only
    k.tone(CUT.quiet + 0.1, { f: [[0, 110], [2.2, 104]], type: 'sine', dur: 2.3, gain: 0.08, a: 0.5 });
    // makers: pop, sign pop, alarm chirp, sly sneak
    k.play('pop', w(8, 'smoking') - 0.1, { f: 480, gain: 0.5 }); k.play('pop', w(8, 'rules') - 0.12, { f: 560, gain: 0.5 }); k.play('error', w(9, 'bins') - 0.08, { gain: 0.5 }); k.play('pop', w(9, 'ashtrays') - 0.1, { f: 620, gain: 0.7 }); k.play('success', w(9, 'ashtrays') + 0.05, { gain: 0.2 }); k.play('pop', P[10].s - 0.05, { f: 600, gain: 0.6 }); k.play('stamp', w(10, 'banned') - 0.08, { gain: 0.7 }); k.play('swish', w(10, 'sneak') - 0.1, { dur: 0.3, gain: 0.5 }); k.play('click', w(10, 'sneak'), { f: 3000, gain: 0.5 });
    // panic: smoke alarm beeps, gasp, boing of panic, question pop
    beep(w(11, 'alarm') - 0.1, 5, 0.32); k.play('riser', w(11, 'panic') - 0.5, { dur: 0.5, gain: 0.25 }); k.play('impact', w(11, 'panic') - 0.05, { gain: 0.45 }); k.play('pop', P[12].s - 0.1, { f: 540, gain: 0.55 });
    // choice: buzz X, stub + sizzle, tick ding
    k.play('error', w(13, 'not') - 0.05, { gain: 0.6 }); k.play('stamp', w(13, 'not') - 0.05, { gain: 0.7 }); clank(w(14, 'ashtray') - 0.25, 0.8); sizzle(w(14, 'ashtray') - 0.02, 0.45); k.play('success', w(14, 'ashtray') + 0.05, { gain: 0.25 }); k.play('pop', w(14, 'right') - 0.12, { f: 580, gain: 0.5 });
    // matters: pen ticks on the checklist
    k.play('stroke', w(15, 'missing') - 0.05, { gain: 0.7 }); k.play('stamp', w(15, 'deal') - 0.08, { gain: 0.9 });
    // jazz: propeller idle, clock ticks racing, stamp-hit on nine
    engine(CUT.jazz, CUT.map - CUT.jazz, 0.12); k.play('pop', w(16, 'missing') - 0.15, { f: 520, gain: 0.6 }); for (let i = 0; i < 18; i++) k.play('tick', w(17, 'passengers') - 0.1 + i * ((w(17, 'nine') - w(17, 'passengers')) / 18), { f: 2000 + i * 30, gain: 0.3, minor: true }); k.play('impact', w(17, 'nine') - 0.05, { gain: 0.6 }); k.play('bell', w(17, 'nine') - 0.02, { gain: 0.25 });
    // map: plane whoosh there and back, coin-like pick-up
    k.play('whoosh', w(18, 'empty') - 0.2, { dur: 1.4, gain: 0.35, top: 900 }); k.play('powerup', w(18, 'new') - 0.2, { gain: 0.3 }); k.play('whoosh', w(18, 'new') + 0.1, { dur: 1.0, gain: 0.3, top: 900 });
    // nine: the scale clunks down on 'ashtray'
    k.play('thud', w(19, 'nine') - 0.05, { gain: 0.5 }); k.play('impact', w(19, 'ashtray') - 0.1, { gain: 0.7 }); clank(w(19, 'ashtray') - 0.05, 0.7);
    // end: button pops, the loop clank
    k.play('pop', P[20].s - 0.05, { f: 520, gain: 1.0 }); k.play('pop', P[20].s + 0.05, { f: 620, gain: 1.1 }); k.play('pop', P[20].s + 0.15, { f: 420, gain: 1.1 }); clank(CUT.loop + 0.05, 0.5);
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.CUTS_ = CUT;
})();
