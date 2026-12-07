// ===== Flat-Vector Science (muted storm-night palette: rain grey-blue, slate, gunmetal, cabin amber, wet earth; no neon), vertical 1080x1920:
// "How did D.B. Cooper vanish after jumping from a jet with $200,000?" =====
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['400 40px "Archivo Black"', '700 40px "Space Grotesk"', '700 40px "Caveat"', '700 40px "Permanent Marker"'].forEach((f) => document.fonts.load(f, 'AaZz09$?')); } catch (e) { /* render anyway */ }
  // ---------- BEATS: phrases.json from the Kokoro voiceover (af_bella) ----------
  const P = [{"s":0.25,"e":3.61,"t":"This man jumped out of a jet with two hundred thousand dollars.","w":[["this",0.25],["man",0.51],["jumped",0.71],["out",1.11],["of",1.3],["a",1.44],["jet",1.5],["with",1.7],["two",1.96],["hundred",2.16],["thousand",2.62],["dollars",3.15]]},{"s":4.45,"e":5.68,"t":"Nobody ever found him.","w":[["nobody",4.45],["ever",4.86],["found",5.14],["him",5.48]]},{"s":5.87,"e":10.52,"t":"November 1971, a guy in sunglasses buys a twenty-dollar ticket.","w":[["november",5.87],["1971",6.6],["a",6.96],["guy",7.05],["in",7.33],["sunglasses",7.51],["buys",8.42],["a",8.79],["twentydollar",8.88],["ticket",9.97]]},{"s":10.7,"e":12.32,"t":"He hands the flight attendant a note.","w":[["he",10.7],["hands",10.81],["the",11.08],["flight",11.24],["attendant",11.56],["a",12.05],["note",12.11]]},{"s":12.51,"e":13.32,"t":"I have a bomb.","w":[["i",12.51],["have",12.59],["a",12.91],["bomb",12.99]]},{"s":13.51,"e":16.84,"t":"He wants two hundred thousand in twenties, and four parachutes.","w":[["he",13.51],["wants",13.64],["two",13.96],["hundred",14.15],["thousand",14.6],["in",15.11],["twenties",15.24],["and",15.75],["four",15.95],["parachutes",16.2]]},{"s":17.0,"e":19.23,"t":"In Seattle, passengers out, cash in.","w":[["in",17.0],["seattle",17.16],["passengers",17.72],["out",18.51],["cash",18.75],["in",19.07]]},{"s":19.33,"e":21.38,"t":"Then, fly south. Low and slow.","w":[["then",19.33],["fly",19.71],["south",19.99],["low",20.45],["and",20.73],["slow",21.01]]},{"s":22.21,"e":25.86,"t":"Just after eight, he lowers the back stairs, and jumps into the dark.","w":[["just",22.21],["after",22.48],["eight",22.82],["he",23.15],["lowers",23.29],["the",23.7],["back",23.9],["stairs",24.17],["and",24.57],["jumps",24.78],["into",25.12],["the",25.39],["dark",25.59]]},{"s":26.38,"e":29.25,"t":"No body. No parachute. Not even his real name.","w":[["no",26.38],["body",26.54],["no",26.87],["parachute",27.03],["not",27.77],["even",28.02],["his",28.35],["real",28.59],["name",28.92]]},{"s":29.4,"e":32.8,"t":"D.B. was a newspaper typo. His ticket said Dan.","w":[["db",29.4],["was",29.6],["a",29.89],["newspaper",29.99],["typo",30.86],["his",31.25],["ticket",31.54],["said",32.12],["dan",32.51]]},{"s":33.28,"e":38.03,"t":"Nine years later, a kid found 5,800 of those dollars by a river.","w":[["nine",33.28],["years",33.67],["later",34.15],["a",34.64],["kid",34.74],["found",35.03],["5800",35.51],["of",35.9],["those",36.09],["dollars",36.58],["by",37.26],["a",37.45],["river",37.55]]},{"s":38.82,"e":40.94,"t":"So, did Dan Cooper survive that jump?","w":[["so",38.82],["did",38.96],["dan",39.18],["cooper",39.4],["survive",39.84],["that",40.35],["jump",40.65]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.t }));
  const w = (i, word, n = 0) => { const xs = P[i].w.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = { search: 4.05, ticket: 5.78, cabin: 10.61, money: 13.42, sea: 16.92, map: 19.28, jump: 21.8, evid: 26.0, paper: 29.33, river: 32.95, end: 38.42 };

  // ---------- helpers ----------
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, end) => H.ease.back(ph(t, a, a + 0.3)) * (end == null ? 1 : 1 - ph(t, end, end + 0.25));
  const bump = (t, t0) => (t > t0 && t < t0 + 0.35 ? 1 + 0.14 * Math.sin(ph(t, t0, t0 + 0.35) * Math.PI) : 1);
  const C = {
    ink: '#1b2029', night: '#1f2733', storm: '#2c3646', storm2: '#3b4759', rain: '#8d9db0', mist: '#b9c4cf', slate: '#46536a', slate2: '#5c6a80',
    hull: '#c9ced3', hull2: '#a9b0b8', hullD: '#7e8791', stripe: '#8a4b3c', stripe2: '#b5654c', cream: '#ece3cf', paper: '#e2d7bd', paperD: '#c8b994',
    amber: '#e0b066', amber2: '#c9924a', brown: '#5e4a3a', earth: '#4c3d31', sand: '#b9a27e', sand2: '#a08a66', moss: '#4b5e48', moss2: '#3a4a39',
    red: '#a94c3a', redS: '#c86b55', skin: '#d6a985', skinS: '#bd8f6c', suit: '#2b2f37', shirt: '#e8e4da', yellow: '#ffd34d', white: '#ffffff', bill: '#9fae8a', bill2: '#7f8f6b', bill3: '#6b7a58',
  };
  const rr = (ctx, x, y, w_, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w_, h, r); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(8,12,20,0.18)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, fam = 'Archivo Black', wt = 400) => `${wt} ${size}px "${fam}"`;
  const text = (ctx, s, x, y, size, col, fam = 'Archivo Black', wt = 400, align = 'center') => { ctx.save(); ctx.font = font(size, fam, wt); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size, fam = 'Archivo Black', wt = 400) => { ctx.save(); ctx.font = font(size, fam, wt); const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const pill = (ctx, s, x, y, o = {}) => {
    const k = o.k ?? 1; if (k <= 0.01) return;
    const size = o.size || 48, fam = o.fam || 'Archivo Black', padX = size * 0.6, h = size * 1.7;
    const wd = measure(ctx, s, size, fam) + padX * 2;
    x = H.clamp(x, wd / 2 + 40, W - wd / 2 - 40);
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); if (o.rot) ctx.rotate(o.rot);
    longShadow(ctx, (c) => { ctx.fillStyle = c || o.bg || C.cream; rr(ctx, -wd / 2, -h / 2, wd, h, o.square ? 14 : h / 2); ctx.fill(); }, o.sh ?? 15);
    text(ctx, s, 0, 3, size, o.col || C.ink, fam);
    ctx.restore();
  };
  const stamp = (ctx, s, x, y, k, rot, size = 74, col = C.red) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const sc = 1 + 1.2 * (1 - H.clamp(k)); ctx.scale(sc, sc); ctx.globalAlpha = H.clamp(k * 1.4); const wd = measure(ctx, s, size) + 60; ctx.strokeStyle = col; ctx.lineWidth = 10; rr(ctx, -wd / 2, -size * 0.8, wd, size * 1.6, 12); ctx.stroke(); text(ctx, s, 0, 4, size, col); ctx.restore(); };
  const sky = (ctx, c0, c1, y1 = HH) => { const g = ctx.createLinearGradient(0, 0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, HH + 600); };
  const cam = (ctx, t, o) => {
    const u = EI(t, o.a, o.b); let z = H.lerp(o.z0 ?? 1, o.z1 ?? 1.08, u);
    (o.punch || []).forEach((tp) => { z *= 1 + 0.045 * H.ease.out(ph(t, tp - 0.05, tp + 0.2)); });
    const cx = o.cx ?? 540, cy = o.cy ?? 900;
    const dx = H.lerp(0, o.dx || 0, u) + Math.sin(t * 0.9) * 14, dy = H.lerp(0, o.dy || 0, u) + Math.cos(t * 0.67) * 11;
    const sh = o.shake ? o.shake * Math.sin(t * 37) : 0;
    ctx.translate(cx + dx + sh, cy + dy + sh * 0.6); ctx.rotate(Math.sin(t * 0.4) * 0.004 + (o.rot || 0) * u); ctx.scale(z, z); ctx.translate(-cx, -cy);
  };
  const blinkK = (t, seed) => { const per = 2.4 + (seed % 5) * 0.41, q = (t + seed * 0.71) % per; return q < 0.12 ? 0.12 : 1; };
  // rain: slanted streaks, seeded, pure function of t
  function rain(ctx, t, n = 90, a = 0.35, slant = 0.25, speed = 2600, seed = 4) {
    const r = H.rng(seed); ctx.save(); ctx.strokeStyle = `rgba(200,212,224,${a})`; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath();
    for (let i = 0; i < n; i++) { const x0 = r() * (W + 600) - 300, off = r(), len = 50 + r() * 60; const y = ((off * (HH + 400) + t * speed) % (HH + 400)) - 200; const x = x0 - (y + 200) * slant; ctx.moveTo(x, y); ctx.lineTo(x - len * slant, y + len); }
    ctx.stroke(); ctx.restore();
  }
  function cloudPuffs(ctx, x, y, s, col, seed = 1) { const r = H.rng(seed); ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 7; i++) { const cx = x + (i - 3) * 70 * s + (r() - 0.5) * 30 * s, cy = y - Math.sin(i / 6 * Math.PI) * 50 * s; ctx.moveTo(cx + 80 * s, cy); ctx.arc(cx, cy, (55 + r() * 35) * s, 0, TAU); } ctx.fill(); }
  function cloudLayer(ctx, t, y, speed, col, s = 1, seed = 2) { for (let i = 0; i < 4; i++) { const x = ((i * 420 + t * speed) % 1680) - 300; cloudPuffs(ctx, x, y + (i % 2) * 40, s, col, seed + i); } }

  // ---------- characters (flat, no outlines, serious) ----------
  // o: coat, suit (shirt V + tie), glasses, arm/armL angles, look, brow, seed, walk phase, skirt, hatA (attendant cap), kid, tieFly, hair
  function person(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); if (o.rot) ctx.rotate(o.rot);
    const br = Math.sin(t * 2.2 + (o.seed || 0)) * 2.2;
    const wk = o.walk != null ? Math.sin(o.walk) : 0;
    if (!o.noLegs) {
      ctx.fillStyle = o.skirt ? C.skin : (o.pants || o.coat || C.suit);
      const lg = o.legs || [0, 0];
      ctx.save(); ctx.translate(-16, 0); ctx.rotate(wk * 0.35 + lg[0]); rr(ctx, -11, 0, 22, 96, 10); ctx.fill(); ctx.fillStyle = '#14171c'; rr(ctx, -16, 86, 34, 16, 8); ctx.fill(); ctx.restore();
      ctx.fillStyle = o.skirt ? C.skin : (o.pants || o.coat || C.suit);
      ctx.save(); ctx.translate(16, 0); ctx.rotate(-wk * 0.35 + lg[1]); rr(ctx, -11, 0, 22, 96, 10); ctx.fill(); ctx.fillStyle = '#14171c'; rr(ctx, -16, 86, 34, 16, 8); ctx.fill(); ctx.restore();
    }
    ctx.save(); ctx.translate(0, -br);
    ctx.fillStyle = o.coat || C.suit; ctx.beginPath(); ctx.moveTo(-44, o.skirt ? 40 : 6); ctx.lineTo(-38, -112); ctx.quadraticCurveTo(0, -128, 38, -112); ctx.lineTo(44, o.skirt ? 40 : 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.14)'; ctx.beginPath(); ctx.moveTo(0, -116); ctx.lineTo(44, o.skirt ? 40 : 6); ctx.lineTo(0, o.skirt ? 40 : 6); ctx.closePath(); ctx.fill();
    if (o.suit) {
      ctx.fillStyle = C.shirt; ctx.beginPath(); ctx.moveTo(-17, -120); ctx.lineTo(0, -66); ctx.lineTo(17, -120); ctx.closePath(); ctx.fill();
      const tf = o.tieFly || 0; ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(-5, -114); ctx.lineTo(5, -114); ctx.lineTo(6 + tf * 30, -72 - tf * 10); ctx.lineTo(0 + tf * 34, -62 - tf * 14); ctx.lineTo(-6 + tf * 30, -72 - tf * 10); ctx.closePath(); ctx.fill();
    }
    if (o.scarf) { ctx.fillStyle = o.scarf; ctx.beginPath(); ctx.moveTo(-18, -122); ctx.lineTo(0, -100); ctx.lineTo(18, -122); ctx.closePath(); ctx.fill(); }
    if (o.pack) { ctx.fillStyle = '#56603f'; rr(ctx, -50, -104, 20, 92, 8); ctx.fill(); }
    const arm = (side, ang, item) => { ctx.save(); ctx.translate(side * 36, -102); ctx.rotate(side * -0.08 + ang); ctx.fillStyle = o.coat || C.suit; rr(ctx, -11, -6, 22, 92, 11); ctx.fill(); circle(ctx, 0, 88, 12, o.glove || C.skin); if (item) item(); ctx.restore(); };
    arm(-1, o.armL || 0, o.itemL); arm(1, -(o.arm || 0), o.item);
    const hy = -150, hr = o.kid ? 40 : 36;
    ctx.fillStyle = C.skinS; rr(ctx, -10, -132, 20, 20, 4); ctx.fill();
    circle(ctx, 0, hy, hr, C.skin);
    const lk = (o.look || 0) * 8, bl = blinkK(t, o.seed || 1);
    if (o.glasses) {
      ctx.fillStyle = '#101318'; rr(ctx, -27 + lk, hy - 12, 24, 16, 6); ctx.fill(); rr(ctx, 3 + lk, hy - 12, 24, 16, 6); ctx.fill(); ctx.fillRect(-4 + lk, hy - 8, 8, 4);
      ctx.fillStyle = 'rgba(200,214,230,0.35)'; ctx.fillRect(-22 + lk, hy - 10, 6, 4); ctx.fillRect(8 + lk, hy - 10, 6, 4);
      if (o.glint) { ctx.save(); ctx.globalAlpha = o.glint; ctx.fillStyle = '#f4efe2'; ctx.translate(18 + lk, hy - 10); ctx.rotate(t * 3); ctx.beginPath(); for (let i = 0; i < 4; i++) { ctx.rotate(TAU / 4); ctx.moveTo(0, 0); ctx.lineTo(4, 22); ctx.lineTo(-4, 22); } ctx.fill(); ctx.restore(); }
    } else {
      ctx.fillStyle = C.ink;
      ctx.beginPath(); ctx.ellipse(-12 + lk, hy - 2, 4.5, 5.5 * bl, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(12 + lk, hy - 2, 4.5, 5.5 * bl, 0, 0, TAU); ctx.fill();
    }
    ctx.strokeStyle = C.ink; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
    const fr = o.brow ?? 3; ctx.beginPath(); ctx.moveTo(-20 + lk, hy - 17 - fr); ctx.lineTo(-6 + lk, hy - 15 + fr * 0.6); ctx.moveTo(20 + lk, hy - 17 - fr); ctx.lineTo(6 + lk, hy - 15 + fr * 0.6); ctx.stroke();
    ctx.beginPath(); if (o.mouth === 'o') { ctx.arc(lk * 0.6, hy + 17, 5, 0, TAU); ctx.stroke(); } else if (o.mouth === 'smile') { ctx.arc(lk * 0.6, hy + 10, 9, 0.3, Math.PI - 0.3); ctx.stroke(); } else { ctx.moveTo(-8 + lk * 0.6, hy + 17); ctx.lineTo(8 + lk * 0.6, hy + 17); ctx.stroke(); }
    ctx.fillStyle = o.hair || '#2e2620';
    if (o.hatA) { ctx.beginPath(); ctx.arc(0, hy - 4, 38, Math.PI * 1.0, Math.PI * 2.0); ctx.fill(); ctx.beginPath(); ctx.arc(-30, hy + 8, 14, 0, TAU); ctx.arc(30, hy + 8, 14, 0, TAU); ctx.fill(); ctx.fillStyle = o.coat || C.slate; rr(ctx, -26, hy - 50, 52, 20, 8); ctx.fill(); }
    else if (o.kid) { ctx.beginPath(); ctx.arc(0, hy - 8, 42, Math.PI * 1.0, Math.PI * 2.0); ctx.fill(); ctx.fillStyle = o.capCol || C.red; ctx.beginPath(); ctx.arc(0, hy - 14, 40, Math.PI * 1.05, Math.PI * 1.95); ctx.fill(); rr(ctx, 4, hy - 22, 58, 10, 5); ctx.fill(); }
    else { ctx.beginPath(); ctx.arc(0, hy - 6, 38, Math.PI * 1.05, Math.PI * 1.95); ctx.fill(); ctx.beginPath(); ctx.ellipse(-8, hy - 36, 30, 10, -0.15, 0, TAU); ctx.fill(); }
    ctx.restore();
    ctx.restore();
  }
  const cooperO = (t, extra = {}) => Object.assign({ coat: C.suit, suit: true, glasses: true, seed: 3, brow: 2, hair: '#2b241f' }, extra);

  // ---------- props ----------
  function moneyBag(ctx, x, y, s, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.fillStyle = '#8c7a5c'; ctx.beginPath(); ctx.moveTo(-50, -40); ctx.quadraticCurveTo(-74, 50, -40, 70); ctx.lineTo(40, 70); ctx.quadraticCurveTo(74, 50, 50, -40); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6f5f45'; rr(ctx, -34, -60, 68, 26, 10); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(50, -40); ctx.quadraticCurveTo(74, 50, 40, 70); ctx.lineTo(0, 70); ctx.fill();
    text(ctx, '$', 0, 18, 56, '#e9dfc4'); ctx.restore();
  }
  function bill(ctx, x, y, s, rot = 0, rot2 = 0) { // a $20 bill, flat
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s * Math.cos(rot2));
    ctx.fillStyle = C.bill; rr(ctx, -80, -36, 160, 72, 6); ctx.fill(); ctx.fillStyle = C.bill2; rr(ctx, -70, -27, 140, 54, 4); ctx.fill();
    circle(ctx, 0, 0, 20, C.bill); text(ctx, '20', -48, -12, 20, C.bill3); text(ctx, '20', 48, 12, 20, C.bill3); ctx.restore();
  }
  function stackOf(ctx, x, y, n, s = 1) { for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(x, y - i * 9 * s); ctx.fillStyle = i % 2 ? C.bill2 : C.bill; rr(ctx, -80 * s, -10 * s, 160 * s, 20 * s, 4); ctx.fill(); ctx.fillStyle = '#d9cfb3'; ctx.fillRect(-12 * s, -10 * s, 24 * s, 20 * s); ctx.restore(); } }
  function parachutePack(ctx, x, y, s, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    longShadow(ctx, (c) => { ctx.fillStyle = c || '#5a6545'; rr(ctx, -60, -75, 120, 150, 22); ctx.fill(); }, 12);
    ctx.fillStyle = '#48523a'; rr(ctx, -50, -60, 100, 40, 12); ctx.fill(); ctx.fillStyle = '#b8a77e'; ctx.fillRect(-64, 10, 128, 12); ctx.fillRect(-8, -75, 16, 150); circle(ctx, 0, 16, 14, C.hullD); ctx.restore();
  }
  function canopy(ctx, x, y, s, t, col = '#c9b48a') {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 1.4) * 0.08);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-160, 0); ctx.quadraticCurveTo(0, -170, 160, 0); for (let i = 4; i >= 0; i--) ctx.quadraticCurveTo(-160 + (i + 0.5) * 64, -26, -160 + i * 64, 0); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.beginPath(); ctx.moveTo(0, -128); ctx.quadraticCurveTo(110, -110, 160, 0); ctx.quadraticCurveTo(80, -20, 32, 0); ctx.fill();
    ctx.strokeStyle = 'rgba(30,34,40,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 5; i++) { ctx.moveTo(-160 + i * 64, 0); ctx.lineTo(0, 210); } ctx.stroke();
    ctx.restore();
  }
  // Boeing 727 rear, side view. Local origin = forward hinge of the ventral airstair (aft belly). Fuselage runs to -x.
  // o.stairs 0..1 (closed..lowered), o.lit (window glow), o.tone (0 dusk .. 1 dark)
  function tail727(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const dk = o.tone || 0, hull = H.rgba(H.mix(C.hull, '#6f7884', dk)), hull2 = H.rgba(H.mix(C.hull2, '#59616c', dk)), hullD = H.rgba(H.mix(C.hullD, '#444b55', dk));
    // fin (behind)
    ctx.fillStyle = hull2; ctx.beginPath(); ctx.moveTo(-200, -330); ctx.lineTo(60, -770); ctx.lineTo(200, -770); ctx.lineTo(210, -300); ctx.closePath(); ctx.fill();
    ctx.fillStyle = H.rgba(H.mix(C.stripe, '#4a2c26', dk)); ctx.beginPath(); ctx.moveTo(-80, -530); ctx.lineTo(-20, -630); ctx.lineTo(203, -630); ctx.lineTo(205, -530); ctx.closePath(); ctx.fill();
    // T-tail stabiliser
    ctx.fillStyle = hullD; ctx.beginPath(); ctx.moveTo(10, -770); ctx.lineTo(330, -790); ctx.lineTo(360, -770); ctx.lineTo(220, -748); ctx.lineTo(40, -748); ctx.closePath(); ctx.fill();
    // fuselage + tail cone
    ctx.fillStyle = hull; ctx.beginPath(); ctx.moveTo(-1600, -330); ctx.lineTo(0, -330); ctx.quadraticCurveTo(200, -320, 290, -230); ctx.lineTo(300, -150); ctx.quadraticCurveTo(160, -40, 0, 0); ctx.lineTo(-1600, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.beginPath(); ctx.moveTo(-1600, -90); ctx.lineTo(0, -90); ctx.quadraticCurveTo(140, -80, 250, -110); ctx.lineTo(300, -150); ctx.quadraticCurveTo(160, -40, 0, 0); ctx.lineTo(-1600, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = H.rgba(H.mix(C.stripe, '#4a2c26', dk)); ctx.fillRect(-1600, -200, 1500, 26); ctx.beginPath(); ctx.moveTo(-100, -200); ctx.lineTo(60, -200); ctx.lineTo(20, -174); ctx.lineTo(-100, -174); ctx.fill();
    // windows
    for (let i = 0; i < 14; i++) { const wx = -1560 + i * 92; if (wx > -380) break; ctx.fillStyle = o.lit ? `rgba(232,190,120,${0.75 + 0.15 * Math.sin(t * 2 + i)})` : '#2a323e'; rr(ctx, wx, -268, 30, 40, 12); ctx.fill(); }
    // centre engine S-duct intake at fin base + exhaust
    ctx.fillStyle = hull; ctx.beginPath(); ctx.moveTo(-330, -330); ctx.quadraticCurveTo(-300, -400, -200, -405); ctx.lineTo(-140, -330); ctx.fill(); ctx.fillStyle = '#2a2f37'; ctx.beginPath(); ctx.ellipse(-205, -380, 10, 24, 0, 0, TAU); ctx.fill();
    circle(ctx, 292, -190, 30, '#2a2f37'); circle(ctx, 292, -190, 18, '#14171c');
    // side engine nacelle + pylon
    ctx.fillStyle = hullD; ctx.fillRect(-170, -250, 90, 40);
    longShadow(ctx, (c) => { ctx.fillStyle = c || hull2; rr(ctx, -330, -300, 340, 110, 55); ctx.fill(); }, 9);
    ctx.fillStyle = '#2a2f37'; ctx.beginPath(); ctx.ellipse(-322, -245, 14, 46, 0, 0, TAU); ctx.fill(); ctx.fillStyle = hullD; rr(ctx, 0, -280, 26, 70, 10); ctx.fill();
    // ventral airstair (hinged at its forward end, swings down and aft)
    const a = 0.02 + (o.stairs || 0) * 0.85, L = 400;
    ctx.save(); ctx.rotate(a);
    ctx.fillStyle = hullD; rr(ctx, 0, -6, L, 34, 6); ctx.fill();
    ctx.fillStyle = '#3a414b'; for (let i = 1; i < 9; i++) ctx.fillRect(i * 44, -12, 8, 12);
    ctx.fillStyle = H.rgba(H.mix('#d8b878', '#8a7656', dk), 0.9 * (o.stairs || 0)); ctx.fillRect(0, -8, L, 4);
    ctx.restore();
    // open hatch glow
    if ((o.stairs || 0) > 0.05) { ctx.fillStyle = `rgba(224,176,102,${0.55 * o.stairs})`; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(160, -40, 290, -150); ctx.lineTo(300, -150); ctx.quadraticCurveTo(170, -22, 20, 6); ctx.fill(); }
    ctx.restore();
    return { a, L };
  }
  const stairPt = (x, y, s, a, f) => [x + Math.cos(a) * 400 * f * s, y + Math.sin(a) * 400 * f * s];
  function briefcase(ctx, x, y, s, open, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    longShadow(ctx, (c) => { ctx.fillStyle = c || '#3b3029'; rr(ctx, -150, -10, 300, 110, 12); ctx.fill(); }, 12);
    if (open > 0) {
      ctx.fillStyle = '#2a221d'; rr(ctx, -140, 0, 280, 90, 8); ctx.fill();
      // red sticks + wires (as the stewardess described; no blast, no gore)
      for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#a5483a' : '#b85a45'; rr(ctx, -120 + i * 34, 18, 26, 64, 8); ctx.fill(); }
      ctx.strokeStyle = '#d8c690'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-100, 30); ctx.bezierCurveTo(-40, -10 + Math.sin(t * 4) * 6, 40, 70, 110, 20); ctx.stroke();
      ctx.strokeStyle = '#7b8f9e'; ctx.beginPath(); ctx.moveTo(-60, 70); ctx.bezierCurveTo(0, 30, 60, 90, 120, 50); ctx.stroke();
      circle(ctx, 112, 36, 12, '#3a414b');
      // lid swung up
      ctx.save(); ctx.translate(0, -10); ctx.scale(1, -open); ctx.fillStyle = '#4a3c33'; rr(ctx, -150, 0, 300, 100, 12); ctx.fill(); ctx.restore();
    } else { ctx.fillStyle = '#4a3c33'; rr(ctx, -150, -10, 300, 110, 12); ctx.fill(); }
    ctx.fillStyle = '#c3a46a'; rr(ctx, -30, -30, 60, 24, 8); ctx.fill(); ctx.restore();
  }
  // ---------- scenes ----------
  const S = {};
  // 0. HOOK: finished frame at t=0: 727 tail in a rain storm, airstair down, the man in sunglasses on the stairs with the money bag
  S.hook = (ctx, t) => {
    sky(ctx, '#3d4a5d', '#5f6e80');
    ctx.save(); cam(ctx, t, { a: 0, b: CUT.search, z0: 1.0, z1: 1.1, cy: 900, punch: [w(0, 'jumped'), w(0, 'dollars')], shake: 2 });
    cloudLayer(ctx, t, 1500, -260, 'rgba(120,134,150,0.55)', 1.4, 3);
    const bob = Math.sin(t * 1.7) * 8, px = 300, py = 720 + bob, s = 1.25;
    const g = tail727(ctx, px, py, s, t, { stairs: 1, lit: true, tone: 0.15 });
    // the man on the bottom of the stairs
    const jt = w(0, 'dollars') - 0.15, ju = ph(t, jt, CUT.search + 0.1);
    const [fx, fy] = stairPt(px, py, s, g.a, 0.86);
    if (ju <= 0) {
      const lean = Math.sin(t * 2.6) * 0.04;
      person(ctx, fx - 20, fy - 104 * 2.1, 2.1, t, cooperO(t, { rot: lean, tieFly: 0.55 + Math.sin(t * 9) * 0.25, pack: true, arm: 0.35 + Math.sin(t * 3) * 0.05, armL: 0.2,
        item: () => moneyBag(ctx, 0, 140, 0.95, -0.2 + Math.sin(t * 3.4) * 0.12), look: 0.6, legs: [0.15, -0.1] }));
    } else {
      const x = H.lerp(fx - 20, fx + 60, ju), y = H.lerp(fy - 218, 1330, H.ease.in(ju)) - Math.sin(ju * Math.PI) * 120, sc = H.lerp(2.1, 1.0, ju);
      person(ctx, x, y, sc, t, cooperO(t, { rot: ju * 2.2, tieFly: 1, pack: true, arm: 2.2, armL: 2.0, legs: [0.5, -0.4], item: () => moneyBag(ctx, 0, 140, 0.95, 0.4) }));
    }
    // a bill or two whipping off in the wind
    for (let i = 0; i < 4; i++) { const u = ((t * 0.55 + i * 0.27) % 1); bill(ctx, H.lerp(fx, fx + 700, u), H.lerp(fy - 80, fy + 380, u) + Math.sin(u * 9 + i) * 40, 0.6, u * 8 + i, u * 12 + i); }
    cloudLayer(ctx, t, 1700, -420, 'rgba(150,162,176,0.6)', 1.8, 9);
    ctx.restore();
    rain(ctx, t, 110, 0.4, 0.35, 2800, 5);
    // hook text: full size and opacity from frame 0 (different words from the voice), gone after ~1.5 s
    const hk = 1 - ph(t, 1.45, 1.75);
    if (hk > 0) { ctx.save(); ctx.globalAlpha = hk; ctx.translate(540, 1450); const s2 = 1 + 0.025 * Math.sin(t * 5); ctx.scale(s2, s2);
      longShadow(ctx, (c) => text(ctx, '55 YEARS.', 0, -70, 128, c || C.cream), 18); longShadow(ctx, (c) => text(ctx, 'NO TRACE.', 0, 66, 136, c || C.yellow), 18); ctx.restore(); }
  };
  // 1. nobody ever found him: soaked forest, search beams sweep, nothing
  S.search = (ctx, t) => {
    sky(ctx, '#27313f', '#3a4a4a');
    ctx.save(); cam(ctx, t, { a: CUT.search, b: CUT.ticket, z0: 1.04, z1: 1.14, cy: 1000, dx: -40, punch: [w(1, 'found')] });
    const r = H.rng(21);
    const fir = (x, y, sc, col) => { ctx.fillStyle = col; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x, y - (300 - k * 70) * sc); ctx.lineTo(x + (90 + k * 30) * sc, y - (120 - k * 50) * sc); ctx.lineTo(x - (90 + k * 30) * sc, y - (120 - k * 50) * sc); ctx.fill(); } ctx.fillRect(x - 10 * sc, y - 70 * sc, 20 * sc, 70 * sc); };
    for (let i = 0; i < 9; i++) fir(r() * 1200 - 60, 760 + r() * 80, 1.1 + r() * 0.4, '#2c3b36');
    ctx.fillStyle = C.moss2; ctx.fillRect(-300, 800, W + 600, 1200);
    for (let i = 0; i < 8; i++) fir(r() * 1200 - 60, 1100 + r() * 120, 1.6 + r() * 0.5, '#34463d');
    // two searchers with flashlights, beams sweeping (warm, low alpha)
    [[300, 1640, 0], [790, 1680, 1]].forEach(([x, y, i]) => {
      const ang = -0.6 + Math.sin(t * 1.6 + i * 2) * 0.5 + (i ? Math.PI * 0 : 0);
      ctx.save(); ctx.translate(x + (i ? -60 : 70), y - 250); ctx.rotate(i ? Math.PI - ang - 0.9 : ang); ctx.globalAlpha = 0.22; ctx.fillStyle = '#efdcae'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(700, -120); ctx.lineTo(700, 120); ctx.closePath(); ctx.fill(); ctx.restore();
      person(ctx, x, y, 1.6, t, { coat: i ? '#5b5340' : '#4a5546', seed: 6 + i, flip: !!i, arm: 1.3 + Math.sin(t * 1.6 + i * 2) * 0.3, look: i ? -1 : 1, walk: t * 5 + i, brow: 1, hair: '#3b302a', glove: '#2a2f37' });
    });
    for (let i = 0; i < 6; i++) { const fx_ = [-40, 1120, 80, 1000, -120, 1180][i]; fir(fx_, 1900 + r() * 60, 1.8 + r() * 0.4, '#22302b'); }
    ctx.restore();
    rain(ctx, t, 100, 0.35, 0.3, 2600, 8);
    const q = pop(t, w(1, 'nobody') - 0.1);
    if (q > 0.01) { ctx.save(); ctx.translate(540, 560); ctx.scale(q * bump(t, w(1, 'found')), q); ctx.rotate(Math.sin(t * 3) * 0.06); longShadow(ctx, (c) => text(ctx, '?', 0, 0, 300, c || C.cream), 20); ctx.restore(); }
    pill(ctx, 'NEVER FOUND', 540, 300, { k: pop(t, w(1, 'found') - 0.1), size: 76, bg: C.red, col: C.cream });
  };
  // 2. November 1971: ticket counter, sunglasses, a $20 bill, the ticket
  S.ticket = (ctx, t) => {
    sky(ctx, '#7d8a8f', '#a99c86', 1200);
    ctx.save(); cam(ctx, t, { a: CUT.ticket, b: CUT.cabin, z0: 1.0, z1: 1.12, cy: 900, punch: [w(2, 'sunglasses'), w(2, 'ticket')] });
    // 1970s terminal: big window with a parked jet, departure board
    ctx.fillStyle = '#5f6a70'; ctx.fillRect(-200, 160, W + 400, 140);
    const fl = ph(t, CUT.ticket, CUT.ticket + 2.2), rows = ['SEATTLE   305  2:50', 'DENVER    211  3:15', 'BOISE     077  3:40', 'SPOKANE   148  4:05'];
    rows.forEach((s_, i) => { ctx.fillStyle = '#1f2329'; rr(ctx, 120, 180 + i * 28, 840, 24, 3); ctx.fill(); const shown = i === 0 ? s_ : (fl < 1 && ((t * 12 + i) % 3) < 1 ? s_.split('').map((c, j) => c === ' ' ? ' ' : 'ABCDEFGH0123'[(j * 7 + Math.floor(t * 20)) % 12]).join('') : s_); text(ctx, shown, 540, 193 + i * 28, 20, i === 0 ? C.amber : '#c9c1a8', 'Space Grotesk', 700); });
    ctx.fillStyle = '#9fb0bb'; ctx.fillRect(-200, 320, W + 400, 420); ctx.fillStyle = '#b9c3c7'; ctx.fillRect(-200, 600, W + 400, 140);
    ctx.save(); ctx.translate(H.lerp(1300, 900, ph(t, CUT.ticket, CUT.cabin)), 640); ctx.scale(0.42, 0.42); tail727(ctx, 0, 0, 1, t, { tone: 0.1 }); ctx.restore();
    ctx.fillStyle = '#4b5359'; for (let x = -100; x < W + 100; x += 220) ctx.fillRect(x, 320, 16, 420);
    // the man (sunglasses), mid shot behind the counter edge
    const gl = H.clamp(1 - Math.abs(t - w(2, 'sunglasses') - 0.15) / 0.35);
    person(ctx, 360, 1150, 2.1, t, cooperO(t, { look: 0.7, arm: H.lerp(0.2, 1.25, EO(t, w(2, 'buys') - 0.3, w(2, 'twentydollar'))), armL: 0.1, glint: gl }));
    // agent
    person(ctx, 860, 1150, 1.9, t, { coat: '#6a5b48', scarf: C.stripe2, seed: 8, flip: true, look: -0.8, arm: H.lerp(0.1, 1.0, EO(t, w(2, 'ticket') - 0.5, w(2, 'ticket') + 0.1)), hair: '#5a4434', mouth: 'smile', brow: 0 });
    // counter
    longShadow(ctx, (c) => { ctx.fillStyle = c || '#8a6a4c'; ctx.fillRect(-200, 1150, W + 400, 520); }, 18);
    ctx.fillStyle = '#a07c58'; ctx.fillRect(-200, 1150, W + 400, 40);
    // $20 bill slides across
    const bu = EO(t, w(2, 'twentydollar') - 0.25, w(2, 'twentydollar') + 0.35); if (bu > 0) bill(ctx, H.lerp(420, 640, bu), 1130, 1.25, -0.05, 0.9);
    ctx.restore();
    // the ticket pops up front (outside camera so it stays readable)
    const tk = pop(t, w(2, 'ticket') - 0.15);
    if (tk > 0.01) { ctx.save(); ctx.translate(540, 1480); ctx.scale(tk, tk); ctx.rotate(-0.04 + Math.sin(t * 2) * 0.01); longShadow(ctx, (c) => { ctx.fillStyle = c || C.paper; rr(ctx, -300, -110, 600, 220, 14); ctx.fill(); }, 14);
      ctx.fillStyle = C.stripe; rr(ctx, -300, -110, 600, 54, 14); ctx.fill(); text(ctx, 'ONE WAY  ·  FLIGHT 305', 0, -82, 30, C.cream, 'Space Grotesk', 700);
      text(ctx, 'PORTLAND → SEATTLE', 0, -8, 44, C.ink); text(ctx, '$20 CASH', 0, 62, 54, C.red); ctx.restore(); }
    pill(ctx, 'NOV 24, 1971', 540, 300, { k: pop(t, w(2, 'november') - 0.15) * bump(t, w(2, '1971')), size: 72, bg: C.cream });
  };
  // 3. cabin: he hands the note; "I have a bomb" + the briefcase opens (wires, red sticks)
  S.cabin = (ctx, t) => {
    sky(ctx, '#6e6252', '#4d443a');
    ctx.save(); cam(ctx, t, { a: CUT.cabin, b: CUT.money, z0: 1.02, z1: 1.12, cy: 860, punch: [w(3, 'note'), w(4, 'bomb')] });
    // curved cabin wall + windows (dusk outside), overhead bins
    ctx.fillStyle = '#d9cdb4'; ctx.beginPath(); ctx.moveTo(-200, 200); ctx.quadraticCurveTo(540, 120, 1280, 200); ctx.lineTo(1280, 1300); ctx.lineTo(-200, 1300); ctx.fill();
    ctx.fillStyle = '#bfb197'; ctx.beginPath(); ctx.moveTo(-200, 200); ctx.quadraticCurveTo(540, 120, 1280, 200); ctx.lineTo(1280, 380); ctx.quadraticCurveTo(540, 320, -200, 380); ctx.fill();
    for (let i = 0; i < 3; i++) { const x = 140 + i * 400; ctx.fillStyle = '#8c98a6'; rr(ctx, x, 470, 120, 150, 50); ctx.fill(); ctx.fillStyle = '#5f6c7d'; rr(ctx, x + 12, 482, 96, 126, 42); ctx.fill(); ctx.fillStyle = 'rgba(200,170,130,0.5)'; ctx.fillRect(x + 12, 560 + Math.sin(t + i) * 4, 96, 10); }
    // seat row
    const seat = (x, col) => { ctx.fillStyle = col; rr(ctx, x - 90, 760, 180, 360, 30); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.12)'; rr(ctx, x - 90, 760, 180, 60, 30); ctx.fill(); ctx.fillStyle = '#ece4d2'; rr(ctx, x - 60, 760, 120, 40, 10); ctx.fill(); };
    ctx.save(); ctx.translate(0, -140); seat(330, '#7a5a44'); ctx.restore();
    // the man seated, hand out with the note
    const hn = EO(t, w(3, 'hands') - 0.2, w(3, 'hands') + 0.3);
    person(ctx, 330, 1010, 1.75, t, cooperO(t, { look: 0.8, arm: H.lerp(0.3, 1.45, hn), armL: 0.3, noLegs: true }));
    // attendant in the aisle, leaning in
    const lean = 0.06 * EO(t, w(3, 'flight') - 0.3, w(3, 'attendant'));
    person(ctx, 780, 1100, 1.75, t, { coat: '#4f6077', scarf: C.stripe2, skirt: true, hatA: true, seed: 11, flip: true, rot: lean, look: H.lerp(-0.9, -0.2, ph(t, w(4, 'i'), w(4, 'bomb'))), arm: H.lerp(0.3, 1.2, EO(t, w(3, 'note') - 0.3, w(3, 'note') + 0.2)), brow: t > w(4, 'bomb') ? -2 : 0, mouth: t > w(4, 'bomb') ? 'o' : 'smile', hair: '#6b4a34' });
    // briefcase on his lap, opens on "bomb"
    briefcase(ctx, 330, 1040, 0.9, EO(t, w(4, 'have'), w(4, 'bomb') + 0.2), t);
    ctx.restore();
    // the note: flies up big; handwriting appears
    const nk = EO(t, w(3, 'note') - 0.15, w(3, 'note') + 0.3);
    if (nk > 0) { const x = H.lerp(560, 540, nk), y = H.lerp(900, 470, nk), sc = H.lerp(0.25, 1, nk); ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.rotate(0.05 + Math.sin(t * 2.2) * 0.02);
      longShadow(ctx, (c) => { ctx.fillStyle = c || '#f0e8d4'; ctx.fillRect(-300, -170, 600, 340); }, 16);
      ctx.strokeStyle = 'rgba(120,140,170,0.35)'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-280, -110 + i * 55); ctx.lineTo(280, -110 + i * 55); ctx.stroke(); }
      const wr = ph(t, w(4, 'i') - 0.1, w(4, 'bomb') + 0.2), msg = 'I HAVE A BOMB';
      text(ctx, msg.slice(0, Math.ceil(wr * msg.length)), 0, -10, 92, '#2b2f3a', 'Permanent Marker');
      if (wr <= 0) text(ctx, 'MISS,', -150, -80, 56, '#2b2f3a', 'Permanent Marker');
      ctx.restore(); }
  };
  // 4. demands: $200,000 in twenties stacks up, four parachutes drop in
  S.money = (ctx, t) => {
    sky(ctx, '#2f3542', '#20252e');
    const lg = ctx.createRadialGradient(540, 760, 40, 540, 760, 820); lg.addColorStop(0, 'rgba(226,190,130,0.35)'); lg.addColorStop(1, 'rgba(226,190,130,0)'); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, HH);
    ctx.save(); cam(ctx, t, { a: CUT.money, b: CUT.sea, z0: 1.0, z1: 1.08, cy: 900, punch: [w(5, 'thousand'), w(5, 'four')] });
    // lamp
    ctx.strokeStyle = '#14171c'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(540, 0); ctx.lineTo(540, 250); ctx.stroke(); ctx.fillStyle = '#4b5359'; ctx.beginPath(); ctx.moveTo(440, 330); ctx.lineTo(640, 330); ctx.lineTo(580, 250); ctx.lineTo(500, 250); ctx.fill(); circle(ctx, 540, 336, 26, '#f0d9a6');
    // table
    ctx.fillStyle = '#5b4636'; ctx.fillRect(-200, 1180, W + 400, 800); ctx.fillStyle = '#6e5644'; ctx.fillRect(-200, 1180, W + 400, 30);
    // bundles stack in 5 piles
    const mu = EO(t, w(5, 'two') - 0.2, w(5, 'twenties') + 0.3);
    for (let p = 0; p < 5; p++) { const n = Math.floor(H.clamp(mu * 5 - p * 0.6, 0, 1) * 16); stackOf(ctx, 220 + p * 160, 1170 - (p % 2) * 6, n, 0.95); }
    // flying bills
    for (let i = 0; i < 10; i++) { const u = ph(t, w(5, 'two') - 0.2 + i * 0.12, w(5, 'two') + 0.4 + i * 0.12); if (u <= 0 || u >= 1) continue; bill(ctx, H.lerp(540 + (i % 2 ? 300 : -300), 220 + (i % 5) * 160, u), H.lerp(500, 1100, H.ease.in(u)), 0.9, u * 4 + i, u * 6); }
    // four parachutes thump down in a row on "four parachutes"
    for (let i = 0; i < 4; i++) { const t0 = w(5, 'four') - 0.2 + i * 0.14, u = EO(t, t0, t0 + 0.3); if (t < t0) continue; const sq = 1 - 0.12 * Math.sin(ph(t, t0 + 0.3, t0 + 0.55) * Math.PI); ctx.save(); ctx.translate(210 + i * 220, H.lerp(300, 820, H.ease.in(u))); ctx.scale(1, sq); parachutePack(ctx, 0, 0, 1.15, (i - 1.5) * 0.06 + Math.sin(t * 2 + i) * 0.02); ctx.restore(); }
    ctx.restore();
    const amt = Math.round(EO(t, w(5, 'two') - 0.1, w(5, 'thousand') + 0.3) * 200) * 1000;
    pill(ctx, '$' + amt.toLocaleString('en-US'), 540, 300, { k: pop(t, w(5, 'two') - 0.15) * bump(t, w(5, 'thousand') + 0.2), size: 100, bg: amt >= 200000 ? C.amber : C.cream, square: true });
    pill(ctx, 'ALL IN $20s', 540, 470, { k: pop(t, w(5, 'twenties') - 0.1, w(5, 'four') - 0.25), size: 54, bg: C.ink, col: C.cream });
    pill(ctx, '+ 4 PARACHUTES', 540, 470, { k: pop(t, w(5, 'four') - 0.05), size: 56, bg: '#5a6545', col: C.cream });
  };
  // 5. Seattle: passengers walk off, the money bag goes up the stairs
  S.sea = (ctx, t) => {
    sky(ctx, '#3a4656', '#6a6f78', 1100);
    ctx.save(); cam(ctx, t, { a: CUT.sea, b: CUT.map, z0: 1.02, z1: 1.1, cy: 900, dx: 30, punch: [w(6, 'passengers'), w(6, 'cash')] });
    // runway lights + wet tarmac
    ctx.fillStyle = '#2b3139'; ctx.fillRect(-200, 1080, W + 400, 900);
    for (let i = 0; i < 12; i++) { const x = -60 + i * 110; circle(ctx, x, 1100, 7, 'rgba(230,200,140,0.8)'); ctx.fillStyle = 'rgba(230,200,140,0.12)'; ctx.fillRect(x - 3, 1110, 6, 120); }
    // the full jet in profile (front at left)
    const jx = 560, jy = 1020;
    ctx.save(); ctx.translate(jx, jy); ctx.scale(0.72, 0.72);
    ctx.fillStyle = C.hull2; ctx.beginPath(); ctx.moveTo(500, -330); ctx.lineTo(760, -760); ctx.lineTo(890, -760); ctx.lineTo(900, -300); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.stripe; ctx.beginPath(); ctx.moveTo(620, -530); ctx.lineTo(680, -630); ctx.lineTo(895, -630); ctx.lineTo(897, -530); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.hullD; ctx.beginPath(); ctx.moveTo(700, -770); ctx.lineTo(1020, -790); ctx.lineTo(1050, -770); ctx.lineTo(730, -748); ctx.fill();
    ctx.fillStyle = C.hull; ctx.beginPath(); ctx.moveTo(-760, -160); ctx.quadraticCurveTo(-760, -330, -560, -330); ctx.lineTo(700, -330); ctx.quadraticCurveTo(900, -320, 990, -230); ctx.lineTo(1000, -150); ctx.quadraticCurveTo(860, -40, 700, 0); ctx.lineTo(-600, 0); ctx.quadraticCurveTo(-760, 0, -760, -160); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(-700, -90, 1400, 90);
    ctx.fillStyle = C.stripe; ctx.fillRect(-700, -200, 1500, 26);
    ctx.fillStyle = '#2a323e'; ctx.beginPath(); ctx.moveTo(-735, -215); ctx.lineTo(-640, -250); ctx.lineTo(-610, -205); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 16; i++) { ctx.fillStyle = `rgba(232,190,120,${0.7 + 0.15 * Math.sin(t * 2 + i)})`; rr(ctx, -500 + i * 72, -268, 26, 36, 11); ctx.fill(); }
    ctx.fillStyle = C.hullD; ctx.beginPath(); ctx.moveTo(-160, -60); ctx.lineTo(260, -60); ctx.lineTo(520, 60); ctx.lineTo(380, 60); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.hull2; rr(ctx, 380, -300, 340, 110, 55); ctx.fill();
    ctx.fillStyle = '#1b1f27'; ctx.fillRect(-560, 0, 30, 90); ctx.fillRect(100, 0, 40, 100); circle(ctx, -545, 100, 26, '#1b1f27'); circle(ctx, 120, 110, 34, '#1b1f27');
    // front door + air stairs (truck)
    ctx.fillStyle = 'rgba(224,176,102,0.85)'; rr(ctx, -560, -300, 60, 210, 10); ctx.fill();
    ctx.fillStyle = '#7a7f86'; ctx.beginPath(); ctx.moveTo(-560, -90); ctx.lineTo(-500, -90); ctx.lineTo(-860, 330); ctx.lineTo(-960, 330); ctx.closePath(); ctx.fill();
    ctx.restore();
    // passengers walking out and away (small, generic)
    const pu = ph(t, w(6, 'passengers') - 0.4, w(6, 'cash') + 0.1);
    for (let i = 0; i < 6; i++) { const u = H.clamp(pu * 1.6 - i * 0.12); if (u <= 0) continue; let x, y; if (u < 0.5) { const v = u / 0.5; x = H.lerp(jx - 380, jx - 650, v); y = H.lerp(jy - 140, jy + 140, v); } else { const v = (u - 0.5) / 0.5; x = H.lerp(jx - 650, -140, v); y = jy + 140 + v * 200; } person(ctx, x, y, 0.75, t, { coat: ['#6a5b48', '#4f6077', '#5b5340', '#7a5a44', '#46536a', '#6b6a5c'][i], seed: 20 + i, flip: true, walk: t * 10 + i, hair: ['#3b302a', '#6b4a34', '#1f1a16', '#8a7a6a'][i % 4] }); }
    // a courier walks the money bag + parachutes to the stairs
    const cu = EO(t, w(6, 'cash') - 0.5, w(6, 'in', 1) + 0.15);
    if (t > w(6, 'cash') - 0.5) person(ctx, H.lerp(1180, jx - 380, cu), H.lerp(jy + 300, jy - 140, H.clamp((cu - 0.55) / 0.45)), 0.75, t, { coat: '#5b5340', seed: 31, walk: cu < 1 ? t * 10 : null, arm: 0.6, item: () => moneyBag(ctx, 0, 110, 1.0, 0.1), hair: '#3b302a' });
    ctx.restore();
    rain(ctx, t, 70, 0.28, 0.2, 2400, 12);
    pill(ctx, 'SEATTLE', 540, 300, { k: pop(t, w(6, 'seattle') - 0.15), size: 92, bg: C.cream });
    pill(ctx, '36 PASSENGERS OUT', 540, 470, { k: pop(t, w(6, 'passengers') - 0.1, w(6, 'cash') - 0.25), size: 50, bg: C.ink, col: C.cream });
    pill(ctx, '$200,000 IN', 540, 470, { k: pop(t, w(6, 'cash') - 0.05), size: 56, bg: C.amber });
  };
  // 6. map: fly south, low and slow (altimeter + speed)
  S.map = (ctx, t) => {
    sky(ctx, '#3b4a52', '#2c3740');
    ctx.save(); cam(ctx, t, { a: CUT.map, b: CUT.jump, z0: 1.0, z1: 1.12, cy: 900, dy: -60, punch: [w(7, 'south'), w(7, 'slow')] });
    // stylised Pacific Northwest: ocean left, land right, Columbia River across
    ctx.fillStyle = '#2e4250'; ctx.fillRect(-200, -200, W + 400, HH + 400);
    ctx.fillStyle = '#6f7a5e'; ctx.beginPath(); ctx.moveTo(250, -200); const r = H.rng(5); for (let y = -200; y <= 2100; y += 60) ctx.lineTo(230 + Math.sin(y * 0.01) * 40 + r() * 30 - (y > 1300 ? 30 : 0), y); ctx.lineTo(1400, 2100); ctx.lineTo(1400, -200); ctx.fill();
    ctx.fillStyle = '#7d8768'; ctx.beginPath(); ctx.moveTo(600, -200); ctx.lineTo(760, 700); ctx.lineTo(680, 1600); ctx.lineTo(820, 2100); ctx.lineTo(1400, 2100); ctx.lineTo(1400, -200); ctx.fill();
    for (let i = 0; i < 6; i++) { const yy = 200 + i * 300; ctx.fillStyle = '#e6e2d6'; ctx.beginPath(); ctx.moveTo(700 + (i % 2) * 40, yy - 50); ctx.lineTo(740 + (i % 2) * 40, yy + 10); ctx.lineTo(660 + (i % 2) * 40, yy + 10); ctx.fill(); }
    ctx.strokeStyle = '#2e4250'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(240, 760); ctx.bezierCurveTo(400, 720, 520, 800, 640, 760); ctx.bezierCurveTo(760, 720, 900, 780, 1300, 700); ctx.stroke();
    const city = (x, y, s_) => { circle(ctx, x, y, 16, C.cream); circle(ctx, x, y, 8, C.ink); text(ctx, s_, x + 30, y, 40, C.cream, 'Archivo Black', 400, 'left'); };
    city(420, 330, 'SEATTLE'); city(430, 840, 'PORTLAND'); circle(ctx, 860, 1560, 16, C.cream); circle(ctx, 860, 1560, 8, C.ink); text(ctx, 'RENO', 830, 1560, 40, C.cream, 'Archivo Black', 400, 'right');
    // route
    const ru = EO(t, w(7, 'fly') - 0.3, CUT.jump + 0.2);
    const pt = (u) => [H.lerp(420, 860, u) + Math.sin(u * 3) * 40, H.lerp(330, 1560, u)];
    ctx.save(); ctx.strokeStyle = C.amber; ctx.lineWidth = 10; ctx.setLineDash([26, 20]); ctx.lineDashOffset = -t * 50; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const [x, y] = pt(i / 40 * Math.max(0.02, ru)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
    const [ax, ay] = pt(Math.max(0.02, ru)), [bx, by] = pt(Math.max(0.02, ru) + 0.01);
    ctx.save(); ctx.translate(ax, ay); ctx.rotate(Math.atan2(by - ay, bx - ax) + Math.PI / 2); ctx.scale(1.3, 1.3); ctx.fillStyle = C.cream; ctx.beginPath(); ctx.moveTo(0, -46); ctx.lineTo(8, -10); ctx.lineTo(44, 6); ctx.lineTo(44, 16); ctx.lineTo(8, 8); ctx.lineTo(6, 30); ctx.lineTo(18, 40); ctx.lineTo(-18, 40); ctx.lineTo(-6, 30); ctx.lineTo(-8, 8); ctx.lineTo(-44, 16); ctx.lineTo(-44, 6); ctx.lineTo(-8, -10); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.restore();
    // gauges (outside the camera)
    const gauge = (x, y, k, label, val, needle) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); longShadow(ctx, (c) => circle(ctx, 0, 0, 150, c || '#20252e'), 14); circle(ctx, 0, 0, 132, '#2f3542'); ctx.strokeStyle = C.cream; ctx.lineWidth = 6; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 110, Math.sin(a) * 110); ctx.lineTo(Math.cos(a) * 128, Math.sin(a) * 128); ctx.stroke(); }
      ctx.save(); ctx.rotate(needle); ctx.fillStyle = C.amber; ctx.beginPath(); ctx.moveTo(-8, 10); ctx.lineTo(0, -112); ctx.lineTo(8, 10); ctx.fill(); ctx.restore(); circle(ctx, 0, 0, 14, C.cream);
      text(ctx, val, 0, 60, 34, C.cream); text(ctx, label, 0, -54, 22, C.rain, 'Space Grotesk', 700); ctx.restore(); };
    const lo = EO(t, w(7, 'low') - 0.2, w(7, 'low') + 0.5), sl = EO(t, w(7, 'slow') - 0.2, w(7, 'slow') + 0.5);
    gauge(230, 1500, pop(t, w(7, 'low') - 0.15), 'ALTITUDE', '10,000 FT', H.lerp(2.4, 0.9, lo) + Math.sin(t * 5) * 0.03);
    gauge(850, 1500, pop(t, w(7, 'slow') - 0.15), 'SPEED', '~200 MPH', H.lerp(2.2, 0.6, sl) + Math.sin(t * 4) * 0.03);
    pill(ctx, 'FLY SOUTH', 540, 300, { k: pop(t, w(7, 'fly') - 0.15) * bump(t, w(7, 'south')), size: 84, bg: C.cream });
  };
  // 7. the jump: after 8 p.m., the airstair lowers, he jumps into the dark
  S.jump = (ctx, t) => {
    sky(ctx, '#151b25', '#26303d');
    ctx.save(); cam(ctx, t, { a: CUT.jump, b: CUT.evid, z0: 1.0, z1: 1.1, cy: 900, punch: [w(8, 'lowers'), w(8, 'jumps')], shake: 3 });
    cloudLayer(ctx, t, 1550, -300, 'rgba(78,90,106,0.85)', 1.5, 13);
    const bob = Math.sin(t * 1.5) * 8, px = 260, py = 700 + bob, s = 1.2;
    const st = EI(t, w(8, 'lowers') - 0.1, w(8, 'stairs') + 0.1);
    const g = tail727(ctx, px, py, s, t, { stairs: st, lit: true, tone: 0.7 });
    const jt = w(8, 'jumps') - 0.1, ju = ph(t, jt, CUT.evid + 0.15);
    const walk = EO(t, w(8, 'stairs') - 0.1, w(8, 'and') + 0.15);
    if (st > 0.3 && ju <= 0) {
      const [fx, fy] = stairPt(px, py, s, g.a, H.lerp(0.25, 0.86, walk));
      person(ctx, fx - 14, fy - 104 * 1.9, 1.9, t, cooperO(t, { tieFly: 0.7 + Math.sin(t * 10) * 0.3, pack: true, walk: walk < 1 ? t * 8 : null, look: 1, arm: 0.4, item: () => moneyBag(ctx, 0, 140, 0.95, Math.sin(t * 4) * 0.15), legs: [0.12, -0.08] }));
    } else if (ju > 0) {
      const [fx, fy] = stairPt(px, py, s, g.a, 0.86);
      const x = H.lerp(fx, fx + 90, ju), y = H.lerp(fy - 198, 1350, H.ease.in(ju)) - Math.sin(ju * Math.PI) * 140, sc = H.lerp(1.9, 0.7, ju);
      person(ctx, x, y, sc, t, cooperO(t, { rot: ju * 3, tieFly: 1, pack: true, arm: 2.4, armL: 2.2, legs: [0.6, -0.5], item: () => moneyBag(ctx, 0, 140, 0.95, 0.5) }));
    }
    cloudLayer(ctx, t, 1760, -480, 'rgba(96,108,124,0.92)', 2.0, 17);
    ctx.restore();
    rain(ctx, t, 120, 0.3, 0.45, 3000, 14);
    // wind lines
    ctx.save(); ctx.strokeStyle = 'rgba(200,212,224,0.25)'; ctx.lineWidth = 4; for (let i = 0; i < 8; i++) { const r = H.rng(90 + i); const y = 200 + r() * 1500, x = ((r() * 1600 - t * 1800) % 1600 + 1600) % 1600 - 300; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 180, y); ctx.stroke(); } ctx.restore();
    pill(ctx, 'JUST AFTER 8 PM', 540, 300, { k: pop(t, w(8, 'after') - 0.15) * bump(t, w(8, 'eight')), size: 68, bg: C.cream });
    pill(ctx, 'BACK STAIRS', 540, 1460, { k: pop(t, w(8, 'back') - 0.1, w(8, 'jumps') - 0.3), size: 56, bg: C.amber });
    pill(ctx, 'JUMP!', 540, 1460, { k: pop(t, w(8, 'jumps') - 0.05) * bump(t, w(8, 'jumps') + 0.1), size: 80, bg: C.red, col: C.cream, rot: -0.05 });
  };
  // 8. evidence board: no body, no parachute, not even his name
  S.evid = (ctx, t) => {
    sky(ctx, '#3a3f45', '#2a2e33');
    ctx.save(); cam(ctx, t, { a: CUT.evid, b: CUT.paper, z0: 1.0, z1: 1.1, cy: 820, punch: [w(9, 'body'), w(9, 'parachute'), w(9, 'name')] });
    ctx.fillStyle = '#7a6248'; rr(ctx, 70, 200, 940, 1080, 16); ctx.fill(); ctx.fillStyle = '#8e7354'; rr(ctx, 100, 230, 880, 1020, 10); ctx.fill();
    const r = H.rng(44); for (let i = 0; i < 90; i++) { ctx.fillStyle = 'rgba(60,44,30,0.25)'; ctx.fillRect(110 + r() * 860, 240 + r() * 1000, 6, 3); }
    // sketch poster in the middle: our man's face, sunglasses
    ctx.save(); ctx.translate(540, 640); ctx.rotate(-0.02 + Math.sin(t * 1.3) * 0.01);
    longShadow(ctx, (c) => { ctx.fillStyle = c || C.paper; ctx.fillRect(-230, -300, 460, 560); }, 14);
    text(ctx, 'WANTED', 0, -250, 58, C.ink);
    ctx.save(); ctx.translate(0, 110); ctx.scale(2.0, 2.0); person(ctx, 0, 60, 1, t, cooperO(t, { noLegs: true, coat: '#4a4f58', look: 0, brow: 3 })); ctx.restore();
    const nm = pop(t, w(9, 'name') - 0.1);
    text(ctx, nm > 0.5 ? 'NAME: ???' : 'NAME:', 0, 220, 46, C.ink, 'Space Grotesk', 700);
    ctx.restore();
    // pins + string
    [[540, 340], [230, 1020], [850, 1020]].forEach(([x, y]) => circle(ctx, x, y, 14, C.red));
    ctx.strokeStyle = '#b44a3a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(540, 340); ctx.lineTo(230, 1020); ctx.moveTo(540, 340); ctx.lineTo(850, 1020); ctx.stroke();
    // two index cards
    const card = (x, y, rot, s_) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); longShadow(ctx, (c) => { ctx.fillStyle = c || '#efe8d6'; ctx.fillRect(-170, -100, 340, 200); }, 10); ctx.fillStyle = '#c96e5a'; ctx.fillRect(-170, -70, 340, 4); text(ctx, s_, 0, 10, 34, C.ink, 'Space Grotesk', 700); ctx.restore(); };
    card(240, 1090, -0.05, 'BODY'); card(840, 1090, 0.05, 'PARACHUTE');
    ctx.restore();
    stamp(ctx, 'NO BODY', 250, 1420, EO(t, w(9, 'body') - 0.12, w(9, 'body') + 0.12), -0.12, 64);
    stamp(ctx, 'NO CHUTE', 830, 1420, EO(t, w(9, 'parachute') - 0.12, w(9, 'parachute') + 0.12), 0.1, 64);
    stamp(ctx, 'NO NAME', 540, 870, EO(t, w(9, 'name') - 0.12, w(9, 'name') + 0.12), -0.06, 84);
  };
  // 9. the "D.B." typo: a 1971 front page, the ticket says DAN
  S.paper = (ctx, t) => {
    sky(ctx, '#4b4f55', '#33373d');
    ctx.save(); cam(ctx, t, { a: CUT.paper, b: CUT.river, z0: 1.0, z1: 1.08, cy: 820, punch: [w(10, 'typo'), w(10, 'dan')] });
    const ni = EO(t, CUT.paper - 0.2, CUT.paper + 0.35);
    ctx.save(); ctx.translate(540, 760); ctx.rotate(H.lerp(-1.2, -0.04, ni) + Math.sin(t * 1.4) * 0.01); const sc = H.lerp(0.5, 1, ni); ctx.scale(sc, sc);
    longShadow(ctx, (c) => { ctx.fillStyle = c || '#e6dfcc'; ctx.fillRect(-420, -520, 840, 1040); }, 18);
    ctx.fillStyle = '#2b2f37'; text(ctx, 'THE DAILY WIRE', 0, -455, 54, C.ink, 'Bodoni Moda', 600); ctx.fillRect(-380, -415, 760, 6); text(ctx, 'NOV. 25, 1971', 0, -390, 22, C.ink, 'Space Grotesk', 700);
    text(ctx, 'HIJACKER', 0, -300, 104, C.ink); text(ctx, '"D.B. COOPER"', 0, -175, 92, C.ink);
    text(ctx, 'JUMPS WITH $200,000', 0, -70, 56, C.ink);
    ctx.fillStyle = 'rgba(40,44,52,0.25)'; for (let i = 0; i < 16; i++) { ctx.fillRect(-380, 10 + i * 30, 360, 12); ctx.fillRect(20, 10 + i * 30, 360, 12); }
    // red circle around D.B. on "typo"
    const cu = EO(t, w(10, 'newspaper'), w(10, 'typo') + 0.3);
    if (cu > 0) { ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.lineCap = 'round'; const wf = measure(ctx, '"D.B. COOPER"', 92), wq = measure(ctx, '"', 92), wd_ = measure(ctx, 'D.B.', 92), ecx = -wf / 2 + wq + wd_ / 2; ctx.beginPath(); ctx.ellipse(ecx, -178, wd_ / 2 + 34, 70, -0.05, -Math.PI / 2, -Math.PI / 2 + cu * TAU * 1.05); ctx.stroke(); }
    ctx.restore();
    ctx.restore();
    // the ticket slides in on "ticket"; DAN highlighted on "dan"
    const tk = EO(t, w(10, 'his') - 0.15, w(10, 'ticket') + 0.2);
    if (tk > 0) { ctx.save(); ctx.translate(H.lerp(1500, 540, tk), 1430); ctx.rotate(0.04 + Math.sin(t * 2) * 0.01); longShadow(ctx, (c) => { ctx.fillStyle = c || C.paper; rr(ctx, -330, -120, 660, 240, 14); ctx.fill(); }, 14);
      ctx.fillStyle = C.stripe; rr(ctx, -330, -120, 660, 56, 14); ctx.fill(); text(ctx, 'PASSENGER TICKET', 0, -91, 30, C.cream, 'Space Grotesk', 700);
      const hl = EO(t, w(10, 'dan') - 0.1, w(10, 'dan') + 0.2); if (hl > 0) { ctx.fillStyle = 'rgba(255,211,77,0.85)'; ctx.fillRect(-250, -10, 190 * hl, 90); }
      text(ctx, 'DAN COOPER', 0, 34, 84, C.ink); ctx.restore(); }
    pill(ctx, 'TYPO!', 830, 300, { k: pop(t, w(10, 'typo') - 0.1) * bump(t, w(10, 'typo') + 0.1), size: 70, bg: C.red, col: C.cream, rot: 0.06 });
  };
  // 10. 1980: a kid digging on a river beach finds $5,800 of the ransom
  S.river = (ctx, t) => {
    sky(ctx, '#9aa6ad', '#c2c2b4', 760);
    ctx.save(); cam(ctx, t, { a: CUT.river, b: CUT.end, z0: 1.0, z1: 1.1, cy: 1000, punch: [w(11, 'found'), w(11, '5800')] });
    // far hills + river
    ctx.fillStyle = '#6f7d6c'; ctx.beginPath(); ctx.moveTo(-200, 640); for (let x = -200; x <= 1300; x += 100) ctx.lineTo(x, 560 + Math.sin(x * 0.008) * 50); ctx.lineTo(1300, 760); ctx.lineTo(-200, 760); ctx.fill();
    ctx.fillStyle = '#5c7180'; ctx.fillRect(-200, 700, W + 400, 260);
    ctx.strokeStyle = 'rgba(220,228,232,0.35)'; ctx.lineWidth = 5; for (let i = 0; i < 12; i++) { const r = H.rng(60 + i); const y = 720 + r() * 220, x = ((r() * 1500 + t * 90) % 1500) - 200; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 120, y); ctx.stroke(); }
    // sand bar
    ctx.fillStyle = C.sand; ctx.beginPath(); ctx.moveTo(-200, 960); ctx.quadraticCurveTo(540, 900, 1300, 960); ctx.lineTo(1300, 2000); ctx.lineTo(-200, 2000); ctx.fill();
    ctx.fillStyle = C.sand2; for (let i = 0; i < 30; i++) { const r = H.rng(100 + i); ctx.beginPath(); ctx.ellipse(r() * W, 1000 + r() * 800, 20 + r() * 30, 6, 0, 0, TAU); ctx.fill(); }
    // driftwood
    ctx.fillStyle = '#8b7a62'; rr(ctx, 620, 1040, 380, 34, 17); ctx.fill();
    // kid kneels and digs (arm scoops)
    const dig = Math.sin(t * 9) * 0.5;
    person(ctx, 400, 1220, 1.6, t, { kid: true, coat: '#7a5a44', pants: '#46536a', seed: 13, look: 0.5, arm: 1.4 + (t < w(11, 'found') ? dig : -0.2), armL: 0.7 + (t < w(11, 'found') ? -dig : 0.4), legs: [-0.9, -1.4], brow: t > w(11, 'found') ? -3 : 1, mouth: t > w(11, 'found') ? 'o' : null, hair: '#6b4a34', capCol: '#5a6545' });
    // sand flicks
    if (t < w(11, 'found')) for (let i = 0; i < 6; i++) { const u = ((t * 2.4 + i / 6) % 1); circle(ctx, 560 + u * 160, 1180 - Math.sin(u * Math.PI) * 160, 9, C.sand2); }
    // the bundles rise out of the sand
    const fu = EO(t, w(11, 'found') - 0.2, w(11, 'found') + 0.35);
    ctx.fillStyle = '#8e7a58'; ctx.beginPath(); ctx.ellipse(640, 1250, 120, 30, 0, 0, TAU); ctx.fill();
    for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(600 + i * 60, H.lerp(1270, 1110 - i * 20, fu)); ctx.rotate(-0.1 + i * 0.1 + Math.sin(t * 2 + i) * 0.03); ctx.fillStyle = ['#8d9474', '#7b8463', '#a19c7a'][i]; rr(ctx, -70, -26, 140, 52, 6); ctx.fill(); ctx.fillStyle = 'rgba(80,70,50,0.45)'; ctx.fillRect(-70, -6, 140, 8); ctx.fillRect(-50, -26, 18, 52); ctx.restore(); }
    ctx.restore();
    pill(ctx, '1980', 540, 300, { k: pop(t, w(11, 'nine') - 0.15) * bump(t, w(11, 'later')), size: 92, bg: C.cream });
    const amt = Math.round(EO(t, w(11, '5800') - 0.3, w(11, '5800') + 0.4) * 58) * 100;
    pill(ctx, '$' + amt.toLocaleString('en-US'), 540, 1470, { k: pop(t, w(11, '5800') - 0.25) * bump(t, w(11, 'dollars')), size: 104, bg: C.amber, square: true });
    pill(ctx, 'COLUMBIA RIVER', 540, 460, { k: pop(t, w(11, 'river') - 0.15), size: 52, bg: C.ink, col: C.cream });
  };
  // 11. end: storm clouds, a tiny canopy drifts down; survived? yes / no
  S.end = (ctx, t) => {
    sky(ctx, '#2a3442', '#4d5a6b');
    ctx.save(); cam(ctx, t, { a: CUT.end, b: DURATION, z0: 1.0, z1: 1.12, cy: 900, punch: [w(12, 'survive')] });
    cloudLayer(ctx, t, 1500, -200, 'rgba(90,102,118,0.7)', 1.6, 23);
    const dy = (t - CUT.end) * 40;
    canopy(ctx, 540, 640 + dy, 1.5, t, '#c9b48a');
    person(ctx, 540, 640 + dy + 330, 0.9, t, cooperO(t, { arm: 2.6, armL: 2.6, tieFly: 0.4 + Math.sin(t * 6) * 0.2, item: () => moneyBag(ctx, 0, 140, 0.9, Math.sin(t * 2) * 0.2), legs: [0.1, -0.1] }));
    cloudLayer(ctx, t, 1720, -360, 'rgba(110,122,138,0.85)', 2.0, 29);
    ctx.restore();
    rain(ctx, t, 80, 0.3, 0.3, 2600, 22);
    pill(ctx, 'YES', 300, 470, { k: pop(t, w(12, 'survive') - 0.1), size: 80, bg: '#5a6545', col: C.cream });
    pill(ctx, 'NO', 780, 470, { k: pop(t, w(12, 'survive') + 0.05), size: 80, bg: C.red, col: C.cream });
    pill(ctx, 'SURVIVED?', 540, 300, { k: pop(t, w(12, 'did') - 0.1) * bump(t, w(12, 'jump')), size: 64, bg: C.cream });
    const ck = pop(t, w(12, 'jump') - 0.05);
    if (ck > 0.01) { pill(ctx, 'TELL ME BELOW', 540, 1480, { k: ck, size: 58, bg: C.yellow }); const by = 1570 + Math.sin(t * 8) * 10; ctx.save(); ctx.globalAlpha = ck; ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.moveTo(500, by); ctx.lineTo(580, by); ctx.lineTo(540, by + 50); ctx.closePath(); ctx.fill(); ctx.restore(); }
  };

  // ---------- captions: word-synced, yellow on the spoken word (outside the camera) ----------
  const CAPS = (() => { const out = []; P.forEach((p) => { const ws = p.w, tx = p.t.split(/\s+/).filter(Boolean).map((s) => s.replace(/[,!?]+$/, '').replace(/\.$/, (m, o, str) => (/^[A-Z]\.[A-Z]\.$/.test(str) ? '.' : '')));
      const n = Math.min(tx.length, ws.length); let i = 0; while (i < n) { const len = Math.min(3, n - i); const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  function captions(ctx, t) {
    if (t < 1.75) return;
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.25); if (!c) return;
    const size = 84, y = 1250; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 22, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 100) / total);
    const k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, y); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04; const cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.lineJoin = 'round'; ctx.lineWidth = 16; ctx.strokeStyle = 'rgba(14,18,26,0.92)'; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.yellow : C.white; ctx.globalAlpha = on ? 1 : 0.55; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  // ---------- dispatcher: storm-cloud wipe (a bank of cloud sweeps across, left to right) ----------
  const ORDER = [['hook', 0], ['search', CUT.search], ['ticket', CUT.ticket], ['cabin', CUT.cabin], ['money', CUT.money], ['sea', CUT.sea], ['map', CUT.map], ['jump', CUT.jump], ['evid', CUT.evid], ['paper', CUT.paper], ['river', CUT.river], ['end', CUT.end]];
  const WIPE = 0.4;
  let GR = null;
  function wipeEdge(ctx, u, dir) { // clip path for the incoming scene: region left of a puffy edge
    const ex = H.lerp(-260, W + 260, u); ctx.beginPath(); ctx.moveTo(-300, -300);
    for (let y = -300; y <= HH + 300; y += 120) { const b = Math.sin(y * 0.02 + dir) * 60; ctx.lineTo(ex + b, y); ctx.arc(ex + b, y + 60, 60, -Math.PI / 2, Math.PI / 2); }
    ctx.lineTo(-300, HH + 300); ctx.closePath();
  }
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] - WIPE / 2) i++;
    const cur = ORDER[i], next = ORDER[i + 1];
    if (next && t >= next[1] - WIPE / 2) {
      const u = H.ease.inOut(ph(t, next[1] - WIPE / 2, next[1] + WIPE / 2));
      if (u < 1) { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
      ctx.save(); wipeEdge(ctx, u, i); ctx.clip(); S[next[0]](ctx, t); ctx.restore();
      if (u > 0 && u < 1) { ctx.save(); const ex = H.lerp(-260, W + 260, u); for (let y = -100; y <= HH + 100; y += 120) { const b = Math.sin(y * 0.02 + i) * 60; circle(ctx, ex + b, y + 60, 95, 'rgba(178,190,202,0.95)'); circle(ctx, ex + b - 40, y, 70, 'rgba(150,163,177,0.95)'); } ctx.restore(); }
    } else { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
    captions(ctx, t);
    H.vignette(ctx, Wd, Hd, 0.26, '8,12,20');
    if (!GR || GR.width !== Wd) { GR = H.layer(Wd, Hd); const gc = GR.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 0.03 * 255, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.min(255, Math.abs(n) * (n > 0 ? 4 : 1.2)); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GR, 0, 0);
  }

  // ---------- sound: foley on every on-screen action ----------
  function scoreSound(k) {
    const popAt = (t, f = 620, g = 0.6, p = 0, minor = true) => k.play('pop', t, { f, gain: g, pan: p, minor });
    const wipe = (t) => { k.play('whoosh', t - 0.25, { dur: 0.5, gain: 0.7, top: 1600 }); };
    const wind = (t0, dur, g = 0.12) => k.noise(t0, { dur, color: 'pink', filter: 'bandpass', f: [[0, 500], [dur * 0.5, 900], [dur, 400]], q: 0.7, gain: g, a: 0.15 });
    const rainN = (t0, dur, g = 0.07) => k.noise(t0, { dur, color: 'white', filter: 'highpass', f: 4000, gain: g, a: 0.1, minor: true });
    // hook: jet roar + wind + rain, the leap
    k.noise(0, { dur: CUT.search, color: 'brown', filter: 'lowpass', f: 260, gain: 0.14, a: 0.02 }); wind(0, CUT.search, 0.14); rainN(0, CUT.search);
    k.play('swish', w(0, 'dollars') - 0.1, { gain: 0.6, pan: 0.3 }); k.play('whoosh', w(0, 'dollars'), { dur: 0.9, gain: 0.5 });
    for (let i = 0; i < 3; i++) k.play('paper', 0.4 + i * 1.1, { dur: 0.12, gain: 0.3, pan: 0.5, minor: true });
    wipe(CUT.search);
    rainN(CUT.search, CUT.ticket - CUT.search, 0.09); for (let i = 0; i < 6; i++) k.play('tock', CUT.search + 0.2 + i * 0.25, { f: 180, gain: 0.25, minor: true });
    popAt(w(1, 'nobody') - 0.1, 480, 0.7, 0, false); k.play('stamp', w(1, 'found') - 0.05, { gain: 0.5 });
    wipe(CUT.ticket);
    k.noise(CUT.ticket, { dur: CUT.cabin - CUT.ticket, color: 'pink', filter: 'lowpass', f: 1200, gain: 0.05, a: 0.2, minor: true });
    for (let i = 0; i < 14; i++) k.play('tick', CUT.ticket + 0.1 + i * 0.09, { f: 3000 + (i % 3) * 400, gain: 0.3, pan: -0.3, minor: true }); // flip board
    popAt(w(2, 'november') - 0.15, 560, 0.7, 0, false); k.play('stamp', w(2, '1971'), { gain: 0.35 });
    k.play('sparkle', w(2, 'sunglasses') + 0.05, { n: 3, gain: 0.35 });
    k.play('paper', w(2, 'twentydollar') - 0.2, { dur: 0.4, gain: 0.5 });
    k.play('typebar', w(2, 'ticket') - 0.3, { gain: 0.4, minor: true }); popAt(w(2, 'ticket') - 0.15, 620, 0.7, 0, false);
    wipe(CUT.cabin);
    k.noise(CUT.cabin, { dur: CUT.money - CUT.cabin, color: 'brown', filter: 'lowpass', f: 350, gain: 0.1, a: 0.2 }); // cabin hum
    k.play('paper', w(3, 'hands') - 0.1, { dur: 0.3, gain: 0.5 }); k.play('swish', w(3, 'note') - 0.1, { gain: 0.4 });
    k.play('stroke', w(4, 'i') - 0.1, { dur: 0.6, gain: 0.5 });
    k.play('click', w(4, 'have'), { gain: 0.6 }); k.play('click', w(4, 'have') + 0.08, { gain: 0.6 });
    k.play('impact', w(4, 'bomb') + 0.05, { gain: 0.55 }); k.tone(w(4, 'bomb') + 0.05, { f: 70, dur: 0.9, gain: 0.12 });
    wipe(CUT.money);
    for (let i = 0; i < 16; i++) k.play('paper', w(5, 'two') - 0.1 + i * 0.1, { dur: 0.06, gain: 0.4, pan: (i % 3 - 1) * 0.4, minor: true });
    for (let i = 0; i < 10; i++) k.play('count', w(5, 'two') + i * 0.12, { gain: 0.35, minor: true });
    k.play('coin', w(5, 'thousand') + 0.3, { gain: 0.3 });
    for (let i = 0; i < 4; i++) k.play('thud', w(5, 'four') - 0.2 + i * 0.14 + 0.3, { f: 110 + i * 8, gain: 0.6, pan: (i - 1.5) * 0.3 });
    wipe(CUT.sea);
    rainN(CUT.sea, CUT.map - CUT.sea, 0.07); k.noise(CUT.sea, { dur: CUT.map - CUT.sea, color: 'brown', filter: 'lowpass', f: 200, gain: 0.1, a: 0.3 });
    popAt(w(6, 'seattle') - 0.15, 520, 0.7, 0, false);
    for (let i = 0; i < 10; i++) k.play('tock', w(6, 'passengers') - 0.3 + i * 0.16, { f: 260 + (i % 2) * 40, gain: 0.25, pan: -0.4, minor: true });
    k.play('coin', w(6, 'cash'), { gain: 0.35 }); popAt(w(6, 'cash') - 0.05, 700, 0.6, 0.3, false);
    wipe(CUT.map);
    k.noise(CUT.map, { dur: CUT.jump - CUT.map, color: 'brown', filter: 'lowpass', f: 300, gain: 0.09, a: 0.2 });
    popAt(w(7, 'fly') - 0.15, 560, 0.7, 0, false); k.play('riser', w(7, 'fly'), { dur: 1.2, gain: 0.25 });
    k.play('blip', w(7, 'low') - 0.1, { f: 660, gain: 0.3 }); k.play('blip', w(7, 'slow') - 0.1, { f: 520, gain: 0.3 });
    for (let i = 0; i < 8; i++) k.play('tick', w(7, 'low') + i * 0.12, { f: 2600, gain: 0.25, minor: true });
    wipe(CUT.jump);
    k.noise(CUT.jump, { dur: CUT.evid - CUT.jump, color: 'brown', filter: 'lowpass', f: 240, gain: 0.15, a: 0.1 }); wind(CUT.jump, CUT.evid - CUT.jump, 0.12); rainN(CUT.jump, CUT.evid - CUT.jump, 0.09);
    popAt(w(8, 'after') - 0.15, 520, 0.6, 0, false);
    k.noise(w(8, 'lowers') - 0.1, { dur: 0.9, color: 'brown', filter: 'bandpass', f: [[0, 160], [0.9, 90]], q: 2, gain: 0.25 }); k.play('thud', w(8, 'stairs') + 0.1, { f: 90, gain: 0.6 });
    wind(w(8, 'jumps') - 0.1, 1.4, 0.22); k.play('whoosh', w(8, 'jumps'), { dur: 1.0, gain: 0.7 });
    wipe(CUT.evid);
    k.play('stamp', w(9, 'body') - 0.02, { gain: 0.7 }); k.play('stamp', w(9, 'parachute') - 0.02, { gain: 0.7 }); k.play('stamp', w(9, 'name') - 0.02, { gain: 0.8 }); k.play('impact', w(9, 'name'), { gain: 0.4 });
    wipe(CUT.paper);
    k.play('paper', CUT.paper - 0.2, { dur: 0.6, gain: 0.7 }); k.play('slap', CUT.paper + 0.35, { gain: 0.45 });
    k.play('stroke', w(10, 'newspaper'), { dur: 0.8, gain: 0.5 }); popAt(w(10, 'typo') - 0.1, 480, 0.7, 0.3, false);
    k.play('swish', w(10, 'his') - 0.1, { gain: 0.5 }); k.play('stroke', w(10, 'dan') - 0.1, { dur: 0.3, gain: 0.45 }); k.play('ding', w(10, 'dan') + 0.1, { f: 'E5', gain: 0.25 });
    wipe(CUT.river);
    k.noise(CUT.river, { dur: CUT.end - CUT.river, color: 'pink', filter: 'lowpass', f: 700, gain: 0.07, a: 0.3, minor: true }); // river
    for (let i = 0; i < 6; i++) k.play('swish', CUT.river + 0.3 + i * 0.33, { gain: 0.18, minor: true }); // digging
    popAt(w(11, 'nine') - 0.15, 560, 0.6, 0, false); k.play('riser', w(11, 'found') - 0.2, { dur: 0.6, gain: 0.3 }); k.play('paper', w(11, 'found'), { dur: 0.3, gain: 0.5 });
    for (let i = 0; i < 10; i++) k.play('count', w(11, '5800') - 0.3 + i * 0.07, { gain: 0.35, minor: true }); k.play('coin', w(11, 'dollars'), { gain: 0.3 });
    wipe(CUT.end);
    wind(CUT.end, DURATION - CUT.end, 0.12); rainN(CUT.end, DURATION - CUT.end, 0.07);
    popAt(w(12, 'did') - 0.1, 560, 0.6, 0, false); popAt(w(12, 'survive') - 0.1, 620, 0.6, -0.4, false); popAt(w(12, 'survive') + 0.05, 480, 0.6, 0.4, false);
    k.play('ding', w(12, 'jump'), { f: 'E5', gain: 0.25 });
  }

  // still frame (optional for Shorts): the man on the stairs + the hook words
  function thumbnail(ctx, Wd, Hd) { S.hook(ctx, 0.2); }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail;
  window.VIDEO_W = W; window.VIDEO_H = HH;
})();
