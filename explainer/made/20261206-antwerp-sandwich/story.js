// ===== Flat-Vector Science (muted dusk crime palette: slate, grey-blue, steel, earth brown, ochre; no neon), vertical 1080x1920:
// "How did a salami sandwich catch the $100M Antwerp diamond thieves?" =====
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['400 40px "Archivo Black"', '700 40px "Space Grotesk"', '700 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09$?')); } catch (e) { /* render anyway */ }
  // ---------- BEATS: phrases.json from the Kokoro voiceover ----------
  const P = [{"s":0.25,"e":2.76,"t":"You can steal a hundred million in diamonds","w":[["you",0.25],["can",0.46],["steal",0.67],["a",1.02],["hundred",1.09],["million",1.57],["in",2.06],["diamonds",2.2]]},{"s":3.14,"e":5.06,"t":"and still get caught by a sandwich.","w":[["and",3.14],["still",3.35],["get",3.69],["caught",3.9],["by",4.31],["a",4.45],["sandwich",4.51]]},{"s":5.51,"e":7.13,"t":"Antwerp, 2003.","w":[["antwerp",5.51],["2003",6.54]]},{"s":7.33,"e":9.53,"t":"Two floors down sat a diamond vault","w":[["two",7.33],["floors",7.56],["down",8.02],["sat",8.32],["a",8.55],["diamond",8.62],["vault",9.15]]},{"s":9.61,"e":13.72,"t":"with heat sensors, radar, a magnetic field and a combination lock.","w":[["with",9.61],["heat",9.92],["sensors",10.23],["radar",10.77],["a",11.16],["magnetic",11.24],["field",11.86],["and",12.25],["a",12.48],["combination",12.56],["lock",13.41]]},{"s":13.86,"e":16.61,"t":"Leonardo Notarbartolo rented an office upstairs","w":[["leonardo",13.86],["notarbartolo",14.39],["rented",15.17],["an",15.57],["office",15.7],["upstairs",16.09]]},{"s":16.71,"e":20.09,"t":"and spent two years secretly filming the guards and the code.","w":[["and",16.71],["spent",16.92],["two",17.25],["years",17.46],["secretly",17.79],["filming",18.33],["the",18.81],["guards",19.01],["and",19.41],["the",19.62],["code",19.82]]},{"s":20.3,"e":23.77,"t":"One weekend, his crew hairsprayed the sensors,","w":[["one",20.3],["weekend",20.58],["his",21.22],["crew",21.49],["hairsprayed",21.86],["the",22.86],["sensors",23.13]]},{"s":23.85,"e":26.49,"t":"taped over the light sensor,","w":[["taped",23.85],["over",24.43],["the",24.89],["light",25.23],["sensor",25.81]]},{"s":26.49,"e":28.83,"t":"and cracked 109 of 189 boxes.","w":[["and",26.49],["cracked",26.8],["109",27.51],["of",27.81],["189",28.02],["boxes",28.32]]},{"s":29.62,"e":31.56,"t":"Then they dumped their trash by a highway.","w":[["then",29.62],["they",29.85],["dumped",30.08],["their",30.42],["trash",30.71],["by",30.99],["a",31.11],["highway",31.16]]},{"s":32.03,"e":33.21,"t":"A landowner found it.","w":[["a",32.03],["landowner",32.1],["found",32.73],["it",33.08]]},{"s":33.5,"e":36.07,"t":"Inside, a half-eaten salami sandwich.","w":[["inside",33.5],["a",34.01],["halfeaten",34.1],["salami",34.87],["sandwich",35.39]]},{"s":37.05,"e":38.13,"t":"With his DNA.","w":[["with",37.05],["his",37.48],["dna",37.81]]},{"s":38.42,"e":39.7,"t":"Ten years in prison.","w":[["ten",38.42],["years",38.66],["in",39.06],["prison",39.22]]},{"s":40.68,"e":43.48,"t":"So, genius heist, or dumbest mistake ever?","w":[["so",40.68],["genius",40.85],["heist",41.36],["or",41.78],["dumbest",41.95],["mistake",42.55],["ever",43.14]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.t }));
  const w = (i, word) => { const x = P[i].w.find((q) => q[0] === word); if (!x) throw new Error('no word ' + word + ' in ' + i); return x[1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = { city: 5.33, vault: 7.23, office: 13.79, spray: 20.2, boxes: 26.42, road: 29.22, sand: 33.3, jail: 38.25, end: 40.3 };

  // ---------- helpers ----------
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, end) => H.ease.back(ph(t, a, a + 0.3)) * (end == null ? 1 : 1 - ph(t, end, end + 0.25));
  const bump = (t, t0) => (t > t0 && t < t0 + 0.35 ? 1 + 0.14 * Math.sin(ph(t, t0, t0 + 0.35) * Math.PI) : 1);
  const C = {
    ink: '#1e2430', night: '#232b3a', slate: '#3a4658', slate2: '#4d5b70', grey: '#7d8ea3', steel: '#a8b3bf', steel2: '#c9d1d9', steelD: '#6f7c8a',
    cream: '#efe6d2', paper: '#e6dcc4', brown: '#6e5440', brown2: '#8a6a4c', earth: '#5a4636', ochre: '#c9a35a', ochre2: '#b08840', brick: '#9a5340',
    red: '#b5533c', redS: '#d07a5e', green: '#4f6a52', green2: '#3c5442', navy: '#2c3a52', skin: '#d9ab86', skinS: '#c29170', yellow: '#ffd34d', white: '#ffffff',
    bread: '#d8ae72', breadS: '#b98a4f', crust: '#9c6b3a', salami: '#a8473f', salamiS: '#c46a5d', lettuce: '#7f9a5a',
  };
  const rr = (ctx, x, y, w_, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w_, h, r); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(12,16,26,0.16)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, fam = 'Archivo Black', wt = 400) => `${wt} ${size}px "${fam}"`;
  const text = (ctx, s, x, y, size, col, fam = 'Archivo Black', wt = 400, align = 'center') => { ctx.save(); ctx.font = font(size, fam, wt); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size, fam = 'Archivo Black', wt = 400) => { ctx.save(); ctx.font = font(size, fam, wt); const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const pill = (ctx, s, x, y, o = {}) => {
    const k = o.k ?? 1; if (k <= 0.01) return;
    const size = o.size || 48, fam = o.fam || 'Archivo Black', padX = size * 0.6, h = size * 1.7;
    let wd = measure(ctx, s, size, fam) + padX * 2;
    x = H.clamp(x, wd / 2 + 40, W - wd / 2 - 40); // keep inside the frame with a 40 px margin
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); if (o.rot) ctx.rotate(o.rot);
    longShadow(ctx, (c) => { ctx.fillStyle = c || o.bg || C.cream; rr(ctx, -wd / 2, -h / 2, wd, h, o.square ? 14 : h / 2); ctx.fill(); }, o.sh ?? 15);
    text(ctx, s, 0, 3, size, o.col || C.ink, fam);
    ctx.restore();
  };
  const sky = (ctx, c0, c1, y1 = HH) => { const g = ctx.createLinearGradient(0, 0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, HH + 400); };
  // camera: slow push between a and b, a constant drift, and a small "punch" on each key word (reads like a cut)
  const cam = (ctx, t, o) => {
    const u = EI(t, o.a, o.b); let z = H.lerp(o.z0 ?? 1, o.z1 ?? 1.08, u);
    (o.punch || []).forEach((tp) => { z *= 1 + 0.045 * H.ease.out(ph(t, tp - 0.05, tp + 0.2)); });
    const cx = o.cx ?? 540, cy = o.cy ?? 900;
    const dx = H.lerp(0, o.dx || 0, u) + Math.sin(t * 0.9) * 14, dy = H.lerp(0, o.dy || 0, u) + Math.cos(t * 0.67) * 11;
    ctx.translate(cx + dx, cy + dy); ctx.rotate(Math.sin(t * 0.4) * 0.004 + (o.rot || 0) * u); ctx.scale(z, z); ctx.translate(-cx, -cy);
  };
  const blinkK = (t, seed) => { const per = 2.6 + (seed % 5) * 0.37, ph_ = (t + seed * 0.71) % per; return ph_ < 0.12 ? 0.12 : 1; };

  // ---------- characters (flat, serious, no outlines) ----------
  // o: coat, cap ('flat'|'peak'|'none'), arm (angle of right arm, 0 = down), armL, look (-1..1), brow (frown), blink seed, walk phase
  function person(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
    const br = Math.sin(t * 2.2 + (o.seed || 0)) * 2.2; // breathing
    const wk = o.walk != null ? Math.sin(o.walk) : 0;
    // legs
    ctx.fillStyle = o.pants || C.ink;
    ctx.save(); ctx.translate(-16, 0); ctx.rotate(wk * 0.35); rr(ctx, -12, 0, 24, 96, 10); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(16, 0); ctx.rotate(-wk * 0.35); rr(ctx, -12, 0, 24, 96, 10); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#15191f'; rr(ctx, -34 + wk * 14, 88, 34, 16, 8); ctx.fill(); rr(ctx, 2 - wk * 14, 88, 34, 16, 8); ctx.fill();
    // body
    ctx.save(); ctx.translate(0, -br);
    ctx.fillStyle = o.coat || C.slate; ctx.beginPath(); ctx.moveTo(-44, 6); ctx.lineTo(-38, -112); ctx.quadraticCurveTo(0, -128, 38, -112); ctx.lineTo(44, 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = o.coat2 || 'rgba(0,0,0,0.14)'; ctx.beginPath(); ctx.moveTo(0, -116); ctx.lineTo(44, 6); ctx.lineTo(0, 6); ctx.closePath(); ctx.fill();
    if (o.collar) { ctx.fillStyle = o.collar; ctx.beginPath(); ctx.moveTo(-14, -120); ctx.lineTo(0, -92); ctx.lineTo(14, -120); ctx.closePath(); ctx.fill(); }
    // arms
    const arm = (side, ang) => { ctx.save(); ctx.translate(side * 36, -102); ctx.rotate(side * -0.08 + ang); ctx.fillStyle = o.coat || C.slate; rr(ctx, -11, -6, 22, 92, 11); ctx.fill(); circle(ctx, 0, 88, 12, C.skin); ctx.restore(); };
    arm(-1, o.armL || 0); arm(1, -(o.arm || 0));
    // head
    const hy = -150;
    ctx.fillStyle = C.skinS; rr(ctx, -10, -132, 20, 20, 4); ctx.fill();
    circle(ctx, 0, hy, 36, C.skin);
    const lk = (o.look || 0) * 8, bl = blinkK(t, o.seed || 1);
    ctx.fillStyle = C.ink;
    ctx.beginPath(); ctx.ellipse(-12 + lk, hy - 2, 4.5, 5.5 * bl, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(12 + lk, hy - 2, 4.5, 5.5 * bl, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = C.ink; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
    const fr = o.brow ?? 3; ctx.beginPath(); ctx.moveTo(-20 + lk, hy - 14 - fr); ctx.lineTo(-6 + lk, hy - 12 + fr * 0.6); ctx.moveTo(20 + lk, hy - 14 - fr); ctx.lineTo(6 + lk, hy - 12 + fr * 0.6); ctx.stroke();
    ctx.beginPath(); if (o.mouth === 'o') { ctx.arc(lk * 0.6, hy + 16, 5, 0, TAU); ctx.stroke(); } else { ctx.moveTo(-8 + lk * 0.6, hy + 16); ctx.lineTo(8 + lk * 0.6, hy + 16); ctx.stroke(); }
    if (o.mustache) { ctx.fillStyle = o.hair || '#4a3a2e'; rr(ctx, -13 + lk * 0.6, hy + 6, 26, 7, 4); ctx.fill(); }
    // headwear
    if (o.cap === 'flat') { ctx.fillStyle = o.capCol || '#2a2f38'; ctx.beginPath(); ctx.ellipse(4, hy - 26, 42, 16, -0.05, Math.PI, TAU); ctx.fill(); rr(ctx, -38, hy - 30, 84, 10, 5); ctx.fill(); }
    else if (o.cap === 'peak') { ctx.fillStyle = o.capCol || C.navy; rr(ctx, -34, hy - 50, 68, 26, 8); ctx.fill(); rr(ctx, -38, hy - 28, 86, 9, 4); ctx.fill(); ctx.fillStyle = C.ochre; circle(ctx, 0, hy - 38, 6, C.ochre); }
    else { ctx.fillStyle = o.hair || '#3b2f27'; ctx.beginPath(); ctx.arc(0, hy - 6, 38, Math.PI * 1.05, Math.PI * 1.95); ctx.fill(); }
    ctx.restore();
    ctx.restore();
  }

  // ---------- props ----------
  function vaultDoor(ctx, x, y, R, t, o = {}) {
    ctx.save(); ctx.translate(x, y);
    longShadow(ctx, (c) => { ctx.fillStyle = c || C.slate2; rr(ctx, -R * 1.18, -R * 1.18, R * 2.36, R * 2.36, R * 0.16); ctx.fill(); }, 30);
    ctx.fillStyle = C.slate; rr(ctx, -R * 1.06, -R * 1.06, R * 2.12, R * 2.12, R * 0.1); ctx.fill();
    // door
    circle(ctx, 0, 0, R, C.steelD); circle(ctx, 0, 0, R * 0.93, C.steel); circle(ctx, 0, 0, R * 0.74, C.steel2); circle(ctx, 0, 0, R * 0.7, C.steel);
    ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.arc(0, 0, R * 0.93, Math.PI * 1.1, Math.PI * 1.6); ctx.arc(0, 0, R * 0.74, Math.PI * 1.6, Math.PI * 1.1, true); ctx.fill();
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; circle(ctx, Math.cos(a) * R * 0.835, Math.sin(a) * R * 0.835, R * 0.045, C.steelD); }
    // hinge block
    ctx.fillStyle = C.steelD; rr(ctx, -R * 1.12, -R * 0.42, R * 0.2, R * 0.28, 8); ctx.fill(); rr(ctx, -R * 1.12, R * 0.14, R * 0.2, R * 0.28, 8); ctx.fill();
    // handle wheel (3 spokes)
    const hw = o.wheel || 0;
    ctx.save(); ctx.rotate(hw); ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; ctx.lineWidth = R * 0.07;
    for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * R * 0.56, Math.sin(a) * R * 0.56); ctx.stroke(); circle(ctx, Math.cos(a) * R * 0.58, Math.sin(a) * R * 0.58, R * 0.075, C.ink); }
    ctx.restore();
    // dial
    const dr = o.dial || 0; circle(ctx, 0, 0, R * 0.3, C.ink); circle(ctx, 0, 0, R * 0.25, C.steel2);
    ctx.save(); ctx.rotate(dr); ctx.fillStyle = C.ink; for (let i = 0; i < 24; i++) { ctx.save(); ctx.rotate(i / 24 * TAU); ctx.fillRect(-2, -R * 0.245, 4, i % 3 ? R * 0.04 : R * 0.07); ctx.restore(); } circle(ctx, 0, 0, R * 0.09, C.slate); ctx.restore();
    ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(-R * 0.04, -R * 0.33); ctx.lineTo(R * 0.04, -R * 0.33); ctx.lineTo(0, -R * 0.26); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function diamond(ctx, x, y, s, rot = 0, tone = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const A = ['#e3ebf0', '#c4d3de', '#9fb3c4', '#7f95a8'], sh = (i) => A[(i + tone) % 4];
    ctx.fillStyle = sh(1); ctx.beginPath(); ctx.moveTo(-30, -8); ctx.lineTo(-16, -24); ctx.lineTo(16, -24); ctx.lineTo(30, -8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = sh(0); ctx.beginPath(); ctx.moveTo(-16, -24); ctx.lineTo(0, -8); ctx.lineTo(16, -24); ctx.closePath(); ctx.fill();
    ctx.fillStyle = sh(2); ctx.beginPath(); ctx.moveTo(-30, -8); ctx.lineTo(30, -8); ctx.lineTo(0, 28); ctx.closePath(); ctx.fill();
    ctx.fillStyle = sh(3); ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(30, -8); ctx.lineTo(0, 28); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  const sparkle = (ctx, x, y, r, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#f4f1e6'; ctx.beginPath(); ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill(); ctx.restore(); };
  function gemPile(ctx, x, y, n, t, seed = 5, spread = 230) {
    const r = H.rng(seed);
    for (let i = 0; i < n; i++) { const a = r(), dx = (r() - 0.5) * spread * 2 * (1 - a * 0.5), dy = -a * spread * 0.32; diamond(ctx, x + dx, y + dy, 0.9 + r() * 0.9, (r() - 0.5) * 0.7, i % 4); }
    for (let i = 0; i < 5; i++) { const per = 1.6, u = ((t + i * 0.37) % per) / per; sparkle(ctx, x + (r() - 0.5) * spread * 1.6, y - r() * spread * 0.35, 22, Math.sin(u * Math.PI) * (u < 0.5 ? 1 : 0.6)); }
  }
  // sandwich: drawn once into a cached layer (static), bite cut out with destination-out
  let SW = null;
  function sandwichImg() {
    if (SW) return SW; SW = H.layer(640, 420); const g = SW.getContext('2d');
    const slice = (y, col, colS) => { g.fillStyle = C.crust; g.beginPath(); g.roundRect(30, y, 580, 92, 46); g.fill(); g.fillStyle = col; g.beginPath(); g.roundRect(44, y + 10, 552, 70, 36); g.fill(); g.fillStyle = colS; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(80 + i * 38, y + 40 + (i % 2) * 14, 4, 0, TAU); g.fill(); } };
    slice(250, C.bread, C.breadS);
    g.fillStyle = C.lettuce; g.beginPath(); g.moveTo(40, 250); for (let x = 40; x <= 600; x += 28) g.quadraticCurveTo(x + 14, 222 + (x % 56 ? 10 : -6), x + 28, 250); g.lineTo(600, 262); g.lineTo(40, 262); g.fill();
    for (let i = 0; i < 6; i++) { const cx = 85 + i * 95; g.fillStyle = C.salami; g.beginPath(); g.ellipse(cx, 212, 62, 28, 0, 0, TAU); g.fill(); g.fillStyle = C.salamiS; for (let j = 0; j < 6; j++) { g.beginPath(); g.arc(cx - 34 + j * 13, 205 + (j % 2) * 12, 4.5, 0, TAU); g.fill(); } }
    g.fillStyle = '#e1c36a'; g.fillRect(48, 184, 545, 10);
    slice(96, C.bread, C.breadS);
    g.fillStyle = 'rgba(255,255,255,0.16)'; g.beginPath(); g.roundRect(70, 110, 300, 18, 9); g.fill();
    // the bite
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000';
    [[630, 160, 100], [640, 260, 110], [620, 350, 85], [560, 90, 50]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); });
    g.globalCompositeOperation = 'source-over';
    return SW;
  }
  function sandwich(ctx, x, y, s, rot = 0, shadow = true) {
    const img = sandwichImg(); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    if (shadow) { ctx.save(); ctx.globalAlpha = 0.35; ctx.filter = 'brightness(0)'; for (let i = 18; i > 0; i -= 6) ctx.drawImage(img, -320 + i * 0.8, -210 + i); ctx.restore(); }
    ctx.drawImage(img, -320, -210); ctx.restore();
  }
  function wallBg(ctx, top, bot, floorY) { sky(ctx, top, bot); ctx.fillStyle = 'rgba(0,0,0,0.08)'; for (let x = -100; x < W + 100; x += 180) ctx.fillRect(x, 0, 4, floorY); ctx.fillStyle = '#2b3240'; ctx.fillRect(-200, floorY, W + 400, HH); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fillRect(-200, floorY, W + 400, 14); }
  function sensorIcon(ctx, kind, x, y, k, t) {
    if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    longShadow(ctx, (c) => circle(ctx, 0, 0, 92, c || C.cream), 16);
    ctx.strokeStyle = C.red; ctx.fillStyle = C.red; ctx.lineWidth = 11; ctx.lineCap = 'round';
    if (kind === 'heat') { for (let i = -1; i <= 1; i++) { ctx.beginPath(); for (let j = 0; j <= 10; j++) { const yy = 40 - j * 8; ctx.lineTo(i * 28 + Math.sin(j * 0.9 + t * 6 + i) * 9, yy); } ctx.stroke(); } }
    else if (kind === 'radar') { ctx.save(); ctx.translate(-24, 30); ctx.rotate(-0.7); ctx.beginPath(); ctx.arc(0, 0, 34, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.restore(); for (let i = 0; i < 3; i++) { const u = ((t * 1.2 + i / 3) % 1); ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.arc(-24, 30, 30 + u * 60, -1.4, -0.2); ctx.stroke(); } ctx.globalAlpha = 1; }
    else if (kind === 'magnet') { ctx.lineWidth = 26; ctx.lineCap = 'butt'; ctx.strokeStyle = C.red; ctx.beginPath(); ctx.arc(0, -4, 34, Math.PI, TAU, true); ctx.stroke(); ctx.strokeStyle = C.steelD; ctx.beginPath(); ctx.moveTo(-34, -4); ctx.lineTo(-34, -40); ctx.moveTo(34, -4); ctx.lineTo(34, -40); ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = C.grey; ctx.setLineDash([8, 9]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.arc(0, -44, 54, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.setLineDash([]); }
    else if (kind === 'lock') { circle(ctx, 0, 0, 48, C.ink); circle(ctx, 0, 0, 40, C.steel2); ctx.save(); ctx.rotate(t * 2.5); ctx.fillStyle = C.ink; for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate(i / 12 * TAU); ctx.fillRect(-2.5, -38, 5, 12); ctx.restore(); } ctx.restore(); circle(ctx, 0, 0, 12, C.red); }
    ctx.restore();
  }

  // ---------- scenes (each draws its own background) ----------
  const S = {};
  S.hook = (ctx, t) => {
    wallBg(ctx, '#3e4a5e', '#5d6b7f', 1360);
    ctx.save(); cam(ctx, t, { a: 0, b: CUT.city, z0: 1.0, z1: 1.1, cy: 880, punch: [w(0, 'diamonds'), w(1, 'sandwich')] });
    // soft lamp light on the wall
    const lg = ctx.createRadialGradient(540, 760, 60, 540, 760, 700); lg.addColorStop(0, 'rgba(240,226,190,0.28)'); lg.addColorStop(1, 'rgba(240,226,190,0)'); ctx.fillStyle = lg; ctx.fillRect(-200, 0, W + 400, 1400);
    vaultDoor(ctx, 540, 860, 345, t, { dial: t * 0.9 + Math.sin(t * 3) * 0.3, wheel: Math.sin(t * 1.3) * 0.08 });
    // diamonds already spilling at the base, more pour in on "diamonds"
    gemPile(ctx, 540, 1390, 30, t, 11, 360);
    const pour = ph(t, w(0, 'diamonds') - 0.2, w(0, 'diamonds') + 0.9);
    for (let i = 0; i < 9; i++) { const u = H.clamp(pour * 1.6 - i * 0.08); if (u <= 0 || u >= 1) continue; const r = H.rng(40 + i); const x = 300 + r() * 480, y = H.lerp(620, 1370, H.ease.in(u)); diamond(ctx, x, y, 1.2, u * 6 + i, i % 4); }
    // the sandwich drops onto the pile on "sandwich" (stays shown afterwards)
    const sd = w(1, 'sandwich') - 0.25, su = ph(t, sd, sd + 0.32);
    if (t > sd) { const y = H.lerp(-300, 1120, H.ease.in(su)), sq = su >= 1 ? 1 - 0.12 * Math.sin(ph(t, sd + 0.32, sd + 0.6) * Math.PI) : 1; ctx.save(); ctx.translate(540, y); ctx.scale(1, sq); sandwich(ctx, 0, 0, 0.95, -0.06); ctx.restore(); }
    ctx.restore();
    // hook text: full size and opacity from frame 0, gone after ~1.5 s
    const hk = 1 - ph(t, 1.45, 1.75);
    if (hk > 0) { ctx.save(); ctx.globalAlpha = hk; ctx.translate(540, 300); const s2 = 1 + 0.03 * Math.sin(t * 5);
      ctx.scale(s2, s2); longShadow(ctx, (c) => text(ctx, 'BEATEN BY', 0, -64, 120, c || C.cream), 18); longShadow(ctx, (c) => text(ctx, 'LUNCH?', 0, 62, 132, c || C.yellow), 18); ctx.restore(); }
  };
  S.city = (ctx, t) => {
    sky(ctx, '#3b4660', '#a07a6a', 1300);
    ctx.save(); cam(ctx, t, { a: CUT.city, b: CUT.vault + 0.3, z0: 1.0, z1: 1.16, cy: 1000, dy: 40 });
    // low dusk sun
    circle(ctx, 760, 820, 120, 'rgba(232,190,140,0.55)');
    // Antwerp row of stepped-gable houses
    const cols = ['#6b5a4f', '#7a6352', '#5d5560', '#806a58', '#665247', '#71655f'];
    const r = H.rng(8);
    for (let i = 0; i < 7; i++) {
      const x = -40 + i * 170, hgt = 420 + r() * 220, top = 1300 - hgt, col = cols[i % cols.length];
      longShadow(ctx, (c) => { ctx.fillStyle = c || col; ctx.beginPath(); ctx.moveTo(x, 1300); ctx.lineTo(x, top);
        for (let s = 0; s < 3; s++) { ctx.lineTo(x + 20 + s * 22, top); ctx.lineTo(x + 20 + s * 22, top - 40); } ctx.lineTo(x + 150 - 20 - 2 * 22, top - 120); ctx.lineTo(x + 150 - 20 - 2 * 22, top - 120);
        for (let s = 2; s >= 0; s--) { ctx.lineTo(x + 150 - 20 - s * 22, top - 40 - (2 - s) * 0); } ctx.lineTo(x + 150, top); ctx.lineTo(x + 150, 1300); ctx.closePath(); ctx.fill(); }, 16);
      for (let yy = top + 40; yy < 1240; yy += 110) for (let xx = 0; xx < 3; xx++) { const lit = H.rng(i * 50 + yy)() < 0.35; ctx.fillStyle = lit ? 'rgba(236,200,140,' + (0.65 + 0.2 * Math.sin(t * 2 + xx + yy)) + ')' : 'rgba(30,36,48,0.55)'; rr(ctx, x + 22 + xx * 40, yy, 26, 60, 4); ctx.fill(); }
    }
    // the diamond centre block in front
    longShadow(ctx, (c) => { ctx.fillStyle = c || '#4b566a'; ctx.fillRect(330, 760, 420, 560); }, 26);
    for (let yy = 800; yy < 1260; yy += 70) for (let xx = 0; xx < 5; xx++) { ctx.fillStyle = 'rgba(214,224,232,0.32)'; ctx.fillRect(356 + xx * 78, yy, 54, 42); }
    ctx.fillStyle = '#2b3240'; ctx.fillRect(-200, 1300, W + 400, 700);
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; for (let x = -100; x < W + 100; x += 140) ctx.fillRect(x + ((t * 60) % 140), 1360, 70, 10);
    // a tram crossing
    const tx = H.lerp(1300, -500, ph(t, CUT.city - 0.3, CUT.vault + 0.4));
    ctx.fillStyle = '#8a6a4c'; rr(ctx, tx, 1170, 420, 120, 20); ctx.fill(); ctx.fillStyle = 'rgba(236,200,140,0.7)'; for (let i = 0; i < 5; i++) { rr(ctx, tx + 20 + i * 80, 1190, 56, 50, 6); ctx.fill(); }
    ctx.restore();
    pill(ctx, 'ANTWERP', 540, 330, { k: pop(t, w(2, 'antwerp') - 0.15), size: 96, bg: C.cream });
    pill(ctx, 'FEB 2003', 540, 470, { k: pop(t, w(2, '2003') - 0.15), size: 60, bg: C.ochre, col: C.ink });
  };
  S.vault = (ctx, t) => {
    // descend: street at top, two floors of earth, then the vault room
    const dz = EI(t, w(3, 'two') - 0.1, w(3, 'vault') + 0.1);
    sky(ctx, '#3b4660', '#7a6a66', 600);
    ctx.save(); cam(ctx, t, { a: CUT.vault, b: CUT.office, z0: 1.0, z1: 1.06, cy: 900, punch: [w(4, 'heat'), w(4, 'radar'), w(4, 'magnetic'), w(4, 'combination')] });
    ctx.translate(0, -dz * 1150);
    // street level building
    ctx.fillStyle = '#4b566a'; ctx.fillRect(200, 120, 680, 520); for (let yy = 160; yy < 600; yy += 70) for (let xx = 0; xx < 7; xx++) { ctx.fillStyle = 'rgba(214,224,232,0.3)'; ctx.fillRect(230 + xx * 92, yy, 60, 40); }
    ctx.fillStyle = '#2b3240'; ctx.fillRect(-200, 640, W + 400, 40);
    // earth with two basement floors
    ctx.fillStyle = C.earth; ctx.fillRect(-200, 680, W + 400, 2200);
    for (let i = 0; i < 2; i++) { const y0 = 760 + i * 360; ctx.fillStyle = '#3b4352'; rr(ctx, 180, y0, 720, 300, 16); ctx.fill(); text(ctx, '-' + (i + 1), 540, y0 + 150, 120, 'rgba(239,230,210,0.25)'); }
    // depth arrow
    const ak = EO(t, w(3, 'floors') - 0.2, w(3, 'down') + 0.3);
    if (ak > 0) { ctx.strokeStyle = C.cream; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(110, 700); ctx.lineTo(110, 700 + ak * 720); ctx.stroke(); ctx.fillStyle = C.cream; ctx.beginPath(); ctx.moveTo(80, 690 + ak * 720); ctx.lineTo(140, 690 + ak * 720); ctx.lineTo(110, 730 + ak * 720); ctx.closePath(); ctx.fill(); }
    // the vault room
    const vy = 1480; ctx.fillStyle = '#56647a'; ctx.fillRect(40, vy, 1000, 1180); ctx.fillStyle = '#2b3240'; ctx.fillRect(40, vy + 960, 1000, 220);
    vaultDoor(ctx, 540, vy + 560, 300, t, { dial: t * 1.2, wheel: Math.sin(t * 1.1) * 0.06 });
    ctx.restore();
    // the four layers of security pop around the door (outside the descent so they sit on screen)
    const pos = [['heat', 225, 600, w(4, 'heat')], ['radar', 855, 600, w(4, 'radar')], ['magnet', 225, 990, w(4, 'magnetic')], ['lock', 855, 990, w(4, 'combination')]];
    pos.forEach(([k, x, y, tt]) => sensorIcon(ctx, k, x, y, pop(t, tt - 0.12) * bump(t, tt), t));
    const lbl = [['HEAT', 225, 720, w(4, 'heat')], ['RADAR', 855, 720, w(4, 'radar')], ['MAGNETS', 225, 1110, w(4, 'magnetic')], ['COMBO LOCK', 855, 1110, w(4, 'combination')]];
    lbl.forEach(([s, x, y, tt]) => pill(ctx, s, x, y, { k: pop(t, tt), size: 40, bg: C.ink, col: C.cream, sh: 8 }));
  };
  S.office = (ctx, t) => {
    // cutaway: office upstairs (top), vault below (bottom)
    sky(ctx, '#4a556b', '#6b7486');
    ctx.save(); cam(ctx, t, { a: CUT.office, b: CUT.spray, z0: 1.02, z1: 1.1, cy: 760, punch: [w(5, 'notarbartolo'), w(6, 'filming'), w(6, 'code')] });
    // office
    ctx.fillStyle = '#8a7a66'; ctx.fillRect(-100, 160, W + 200, 560); ctx.fillStyle = '#6e5440'; ctx.fillRect(-100, 640, W + 200, 80);
    // window with dusk city
    ctx.fillStyle = '#3b4660'; rr(ctx, 620, 230, 340, 280, 10); ctx.fill(); ctx.fillStyle = '#a07a6a'; ctx.fillRect(630, 400, 320, 100);
    for (let i = 0; i < 5; i++) { ctx.fillStyle = '#5d5560'; ctx.fillRect(640 + i * 64, 360 + (i % 2) * 30, 50, 150); }
    ctx.strokeStyle = '#5a4636'; ctx.lineWidth = 14; ctx.strokeRect(620, 230, 340, 280); ctx.beginPath(); ctx.moveTo(790, 230); ctx.lineTo(790, 510); ctx.stroke();
    // calendar: pages flip through two years on "two years"
    const fl = ph(t, w(6, 'two') - 0.2, w(6, 'secretly') + 0.2), months = Math.floor(fl * 24);
    ctx.save(); ctx.translate(190, 440); longShadow(ctx, (c) => { ctx.fillStyle = c || C.cream; rr(ctx, -90, -80, 180, 170, 12); ctx.fill(); }, 12);
    ctx.fillStyle = C.red; rr(ctx, -90, -80, 180, 44, 12); ctx.fill(); const mn = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    text(ctx, mn[(months + 0) % 12], 0, -57, 30, C.cream, 'Space Grotesk', 700); text(ctx, String(2000 + Math.floor(months / 12) + 1), 0, 26, 56, C.ink, 'Space Grotesk', 700);
    if (fl > 0 && fl < 1) { const pf = (t * 14) % 1; ctx.save(); ctx.globalAlpha = 1 - pf; ctx.fillStyle = C.paper; ctx.beginPath(); ctx.moveTo(-90, -36); ctx.lineTo(90, -36); ctx.lineTo(90 - pf * 40, -36 - pf * 120); ctx.lineTo(-90 + pf * 40, -36 - pf * 120); ctx.fill(); ctx.restore(); }
    ctx.restore();
    // desk + Notarbartolo (dark coat, flat cap, mustache)
    ctx.fillStyle = '#5a4636'; rr(ctx, 330, 560, 420, 40, 8); ctx.fill(); ctx.fillRect(360, 600, 24, 120); ctx.fillRect(700, 600, 24, 120);
    person(ctx, 520, 590, 1.25, t, { coat: '#2f3542', cap: 'flat', mustache: true, seed: 3, look: Math.sin(t * 0.8) * 0.5, arm: 0.6 + Math.sin(t * 3) * 0.05, armL: 0.4, brow: 4 });
    // monitor showing the hidden-camera feed
    ctx.fillStyle = C.ink; rr(ctx, 600, 470, 150, 100, 8); ctx.fill(); ctx.fillStyle = '#5c6b7c'; rr(ctx, 610, 480, 130, 80, 4); ctx.fill();
    if (t > w(6, 'filming') - 0.2) { circle(ctx, 625, 492, 6, Math.sin(t * 8) > 0 ? C.red : '#5c6b7c'); person(ctx, 680, 552, 0.3, t, { coat: C.navy, cap: 'peak', seed: 9 }); }
    // floor slab and the vault below
    ctx.fillStyle = C.earth; ctx.fillRect(-100, 720, W + 200, 90);
    ctx.fillStyle = '#56647a'; ctx.fillRect(-100, 810, W + 200, 520); ctx.fillStyle = '#2b3240'; ctx.fillRect(-100, 1200, W + 200, 130);
    vaultDoor(ctx, 770, 1010, 170, t, { dial: t, wheel: 0 });
    // keypad by the door, the guard keys in the code
    ctx.fillStyle = C.ink; rr(ctx, 480, 920, 110, 150, 10); ctx.fill();
    const codeN = Math.floor(EO(t, w(6, 'the') + 0.3, w(6, 'code') + 0.3) * 4);
    for (let i = 0; i < 9; i++) { const lit = codeN > 0 && (i === [1, 5, 7, 2][Math.min(codeN - 1, 3)]) && (t * 6 % 1) < 0.6; ctx.fillStyle = lit ? C.ochre : C.steelD; rr(ctx, 494 + (i % 3) * 30, 960 + Math.floor(i / 3) * 32, 22, 22, 4); ctx.fill(); }
    ctx.fillStyle = '#87a08a'; rr(ctx, 492, 930, 86, 22, 4); ctx.fill(); text(ctx, '*'.repeat(codeN), 535, 944, 26, C.ink, 'Space Grotesk', 700);
    const gw = H.lerp(-120, 0, EO(t, w(6, 'guards') - 0.6, w(6, 'guards') + 0.1));
    person(ctx, 400 + gw * 2, 1210, 1.0, t, { coat: C.navy, cap: 'peak', seed: 7, arm: codeN > 0 ? 1.7 + Math.sin(t * 12) * 0.08 : 0.1, walk: gw < -2 ? t * 9 : null, flip: false, brow: 1 });
    // hidden camera in the corner, with its view cone on the keypad
    const ck = pop(t, w(6, 'filming') - 0.15);
    if (ck > 0.01) { ctx.save(); ctx.globalAlpha = 0.18 * ck; ctx.fillStyle = C.cream; ctx.beginPath(); ctx.moveTo(150, 860); ctx.lineTo(600, 900); ctx.lineTo(560, 1180); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(150, 860); ctx.scale(ck, ck); ctx.fillStyle = C.ink; rr(ctx, -50, -30, 90, 56, 10); ctx.fill(); circle(ctx, 40, 0, 20, C.steelD); circle(ctx, 40, 0, 10, C.ink); circle(ctx, -32, -14, 7, Math.sin(t * 7) > 0 ? C.red : C.slate); ctx.restore(); }
    // a dashed "upstairs" link from office to vault
    const lk = EO(t, w(5, 'upstairs') - 0.3, w(5, 'upstairs') + 0.4);
    if (lk > 0) { ctx.save(); ctx.strokeStyle = C.cream; ctx.lineWidth = 8; ctx.setLineDash([18, 16]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.moveTo(900, 620); ctx.lineTo(900, 620 + lk * 260); ctx.stroke(); ctx.restore(); }
    ctx.restore();
    pill(ctx, 'NOTARBARTOLO', 540, 250, { k: pop(t, w(5, 'leonardo') - 0.1, w(6, 'two') - 0.3), size: 58, bg: C.cream });
    pill(ctx, '2 YEARS', 540, 250, { k: pop(t, w(6, 'two') - 0.1) * bump(t, w(6, 'years')), size: 72, bg: C.ochre });
  };
  S.spray = (ctx, t) => {
    wallBg(ctx, '#46536a', '#5d6b7f', 1290);
    const pan = EI(t, w(8, 'taped') - 0.5, w(8, 'taped') + 0.1); // camera pans from heat sensor to light sensor
    ctx.save(); cam(ctx, t, { a: CUT.spray, b: CUT.boxes, z0: 1.0, z1: 1.08, cy: 780, punch: [w(7, 'hairsprayed'), w(8, 'light')] });
    ctx.translate(-pan * 760, 0);
    // ceiling strip
    ctx.fillStyle = '#323b4a'; ctx.fillRect(-200, 120, 2400, 120);
    // heat/motion sensor dome on the wall
    const sx = 540, sy = 520;
    longShadow(ctx, (c) => { ctx.fillStyle = c || C.cream; rr(ctx, sx - 150, sy - 120, 300, 240, 40); ctx.fill(); }, 22);
    circle(ctx, sx, sy, 92, '#c9c2b0'); circle(ctx, sx, sy, 70, '#e8e2d2');
    const fog = EO(t, w(7, 'hairsprayed'), w(7, 'sensors') + 0.3);
    circle(ctx, sx + 60, sy - 70, 16, fog > 0.6 ? C.steelD : (Math.sin(t * 6) > 0 ? C.red : '#7a3a2c'));
    if (fog > 0) { ctx.save(); ctx.globalAlpha = 0.7 * fog; circle(ctx, sx, sy, 96, '#eef0f2'); ctx.restore(); ctx.save(); ctx.globalAlpha = 0.25 * fog; for (let i = 0; i < 9; i++) { const r = H.rng(70 + i); circle(ctx, sx + (r() - 0.5) * 120, sy + (r() - 0.5) * 120, 30 + r() * 20, '#ffffff'); } ctx.restore(); }
    // gloved hand with the hairspray can, from the lower right
    const hin = EO(t, CUT.spray - 0.1, w(7, 'hairsprayed') - 0.1), hx = H.lerp(1150, 780, hin) + Math.sin(t * 9) * 14, hy = H.lerp(1250, 900, hin) + Math.cos(t * 7) * 10;
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.5);
    ctx.fillStyle = '#2a2f38'; rr(ctx, -40, 70, 80, 360, 30); ctx.fill(); // sleeve
    ctx.fillStyle = '#c7c0ad'; rr(ctx, -48, -150, 96, 230, 18); ctx.fill(); ctx.fillStyle = C.brick; ctx.fillRect(-48, -90, 96, 70); text(ctx, 'SPRAY', 0, -55, 24, C.cream, 'Space Grotesk', 700);
    ctx.fillStyle = C.steelD; rr(ctx, -30, -196, 60, 50, 10); ctx.fill(); ctx.fillStyle = C.ink; rr(ctx, -12, -214, 30, 22, 6); ctx.fill();
    ctx.fillStyle = '#1b1f27'; rr(ctx, -62, -40, 124, 120, 36); ctx.fill(); // glove
    ctx.restore();
    // spray mist toward the sensor
    const sp = ph(t, w(7, 'hairsprayed') - 0.15, w(7, 'sensors') + 0.5);
    if (sp > 0 && sp < 1) { const r = H.rng(12); for (let i = 0; i < 26; i++) { const u = ((t * 1.7 + r()) % 1); const x0 = hx - 120, y0 = hy - 180; const x = H.lerp(x0, sx + (r() - 0.5) * 160, u), y = H.lerp(y0, sy + (r() - 0.5) * 160, u); ctx.globalAlpha = (1 - u) * 0.6; circle(ctx, x, y, 8 + u * 30, '#f2f3f4'); } ctx.globalAlpha = 1; }
    // light sensor further along the wall; tape slaps over it on "taped"
    const lx = 1300, ly = 560;
    longShadow(ctx, (c) => { ctx.fillStyle = c || C.cream; rr(ctx, lx - 120, ly - 90, 240, 180, 24); ctx.fill(); }, 20);
    circle(ctx, lx, ly, 52, C.ink); circle(ctx, lx, ly, 26, w(8, 'taped') > t ? '#d8b26a' : '#5c4a30');
    const tp = EO(t, w(8, 'taped') - 0.05, w(8, 'taped') + 0.35);
    if (tp > 0) { ctx.save(); ctx.translate(lx, ly); ctx.rotate(-0.25); ctx.fillStyle = '#d9c99c'; rr(ctx, -170 * tp, -46, 340 * tp, 92, 6); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.2)'; ctx.fillRect(-170 * tp, -46, 340 * tp, 14); ctx.restore(); }
    // a crew member in the corridor (silhouette, serious)
    person(ctx, 1500, 1260, 1.5, t, { coat: '#2a2f38', cap: 'flat', seed: 4, arm: tp > 0.2 ? 1.4 : 0.2, look: -1, brow: 4 });
    ctx.restore();
    pill(ctx, 'ONE WEEKEND', 540, 250, { k: pop(t, w(7, 'one') - 0.1, w(8, 'taped') - 0.4), size: 64, bg: C.cream });
    pill(ctx, 'SENSOR: BLIND', 540, 1080, { k: pop(t, w(7, 'sensors') + 0.1, w(8, 'taped') - 0.4), size: 52, bg: C.red, col: C.cream });
    pill(ctx, 'LIGHT SENSOR: TAPED', 540, 1080, { k: pop(t, w(8, 'light')), size: 50, bg: C.red, col: C.cream });
  };
  // 189 boxes: 9 x 21; 109 of them open
  const OPEN = (() => { const r = H.rng(189), idx = [...Array(189).keys()]; for (let i = 188; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } const ord = new Array(189).fill(-1); idx.slice(0, 109).forEach((b, k) => { ord[b] = k; }); return ord; })();
  S.boxes = (ctx, t) => {
    sky(ctx, '#3d4859', '#2c3442');
    const out = EI(t, CUT.boxes, w(9, '109') + 0.2);
    ctx.save(); cam(ctx, t, { a: CUT.boxes, b: CUT.road, z0: 1, z1: 1.04, cy: 760, punch: [w(9, '189')] });
    const z = H.lerp(2.3, 0.95, out); ctx.translate(540, 760); ctx.scale(z, z); ctx.translate(-540, -760);
    const bw = 104, bh = 54, x0 = 540 - 4.5 * bw, y0 = 760 - 10.5 * bh;
    ctx.fillStyle = '#20262f'; ctx.fillRect(x0 - 18, y0 - 18, 9 * bw + 36, 21 * bh + 36);
    const opened = Math.floor(EO(t, w(9, 'cracked') - 0.1, w(9, '189') + 0.25) * 109);
    for (let r = 0; r < 21; r++) for (let c = 0; c < 9; c++) {
      const b = r * 9 + c, x = x0 + c * bw, y = y0 + r * bh, o = OPEN[b] >= 0 && OPEN[b] < opened;
      ctx.fillStyle = (r + c) % 2 ? '#a8b3bf' : '#9aa6b3'; rr(ctx, x + 3, y + 3, bw - 6, bh - 6, 4); ctx.fill();
      if (o) { ctx.fillStyle = '#151a21'; rr(ctx, x + 8, y + 8, bw - 16, bh - 16, 3); ctx.fill(); ctx.fillStyle = '#c9d1d9'; ctx.beginPath(); ctx.moveTo(x + 3, y + 3); ctx.lineTo(x - 22, y + 10); ctx.lineTo(x - 22, y + bh - 10); ctx.lineTo(x + 3, y + bh - 3); ctx.closePath(); ctx.fill(); if ((b * 7) % 3 === 0) diamond(ctx, x + bw / 2, y + bh / 2, 0.45, 0.2, b % 4); }
      else { circle(ctx, x + bw - 22, y + bh / 2, 6, C.steelD); ctx.fillStyle = C.steelD; ctx.fillRect(x + 14, y + bh / 2 - 3, 26, 6); }
    }
    ctx.restore();
    // counter
    const ck = pop(t, w(9, 'cracked') - 0.1);
    if (ck > 0.01) { pill(ctx, `${opened} / 189 BOXES`, 540, 260, { k: ck * bump(t, w(9, '189') + 0.2), size: 70, bg: opened >= 109 ? C.ochre : C.cream, square: true }); }
    pill(ctx, '$100M+ GONE', 540, 1110, { k: pop(t, w(9, 'boxes') + 0.2), size: 78, bg: C.red, col: C.cream, rot: -0.04 });
  };
  S.road = (ctx, t) => {
    const day = EI(t, w(11, 'a') - 0.5, w(11, 'landowner') + 0.2);
    sky(ctx, H.rgba(H.mix('#1f2636', '#9fb0bf', day)), H.rgba(H.mix('#3a4256', '#d9c9a8', day)), 900);
    ctx.save(); cam(ctx, t, { a: CUT.road, b: CUT.sand, z0: 1.0, z1: 1.1, cy: 900, punch: [w(10, 'trash'), w(11, 'found')] });
    // moon -> sun
    circle(ctx, 820, 330, 60, H.rgba(H.mix('#d9d4c4', '#f0dcae', day), 0.9));
    // treeline (both sides)
    const trees = (x, y, s, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y - 260 * s); ctx.lineTo(x + 90 * s, y); ctx.lineTo(x - 90 * s, y); ctx.closePath(); ctx.fill(); ctx.fillRect(x - 10 * s, y, 20 * s, 40 * s); };
    const tc = H.rgba(H.mix('#1c2a24', '#3c5442', day)), tc2 = H.rgba(H.mix('#243329', '#4f6a52', day));
    ctx.fillStyle = H.rgba(H.mix('#1d2a22', '#55704f', day)); ctx.fillRect(-200, 880, W + 400, 1100);
    // road in perspective
    ctx.fillStyle = H.rgba(H.mix('#2a2f38', '#5b5f66', day)); ctx.beginPath(); ctx.moveTo(500, 880); ctx.lineTo(580, 880); ctx.lineTo(1100, 1700); ctx.lineTo(-20, 1700); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = H.rgba(H.mix('#bdb39a', '#e6dcc4', day)); ctx.lineWidth = 10; ctx.setLineDash([60, 70]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.moveTo(540, 880); ctx.lineTo(540, 1700); ctx.stroke(); ctx.setLineDash([]);
    const r = H.rng(30); for (let i = 0; i < 12; i++) { const x = i < 6 ? 30 + r() * 300 : 760 + r() * 300, y = 900 + r() * 200, s = 0.8 + r() * 0.8; trees(x, y + 60 * s, s, i % 2 ? tc : tc2); }
    // the car on the shoulder (warm headlights, not neon)
    const cx = 760, cy = 1180;
    if (day < 0.6) { ctx.save(); ctx.globalAlpha = 0.25 * (1 - day / 0.6); ctx.fillStyle = '#e8d6a8'; ctx.beginPath(); ctx.moveTo(cx - 140, cy + 20); ctx.lineTo(cx - 520, cy - 40); ctx.lineTo(cx - 520, cy + 160); ctx.closePath(); ctx.fill(); ctx.restore(); }
    const carK = 1 - ph(t, w(10, 'highway') + 0.2, w(11, 'a'));
    if (carK > 0) { ctx.save(); ctx.globalAlpha = carK; ctx.translate(cx + (1 - carK) * 400, cy); longShadow(ctx, (c) => { ctx.fillStyle = c || '#5a5048'; rr(ctx, -150, -60, 300, 90, 24); ctx.fill(); rr(ctx, -90, -110, 170, 70, 20); ctx.fill(); }, 12); ctx.fillStyle = '#9fb0bf'; rr(ctx, -76, -100, 66, 46, 8); ctx.fill(); rr(ctx, 0, -100, 66, 46, 8); ctx.fill(); circle(ctx, -90, 34, 30, C.ink); circle(ctx, 90, 34, 30, C.ink); circle(ctx, -140, -20, 12, '#efe0b0'); ctx.restore(); }
    // trash bags arcing into the woods
    const bags = [[w(10, 'dumped') - 0.1, 380, 1120], [w(10, 'trash') - 0.15, 300, 1210], [w(10, 'trash') + 0.2, 450, 1230]];
    bags.forEach(([t0, bx, by], i) => { const u = EO(t, t0, t0 + 0.55); if (t < t0) return; const x = H.lerp(cx - 100, bx, u), y = H.lerp(cy - 60, by, u) - Math.sin(u * Math.PI) * 260; ctx.save(); ctx.translate(x, y); ctx.rotate((1 - u) * 3 + i); longShadow(ctx, (c) => { ctx.fillStyle = c || (i === 1 ? '#2f3a30' : '#3b4136'); ctx.beginPath(); ctx.ellipse(0, 0, 70, 58, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(-14, -52); ctx.lineTo(0, -84); ctx.lineTo(14, -52); ctx.fill(); }, 10); ctx.restore(); });
    // the landowner walks in and finds them
    const lw = EO(t, w(11, 'a') - 0.2, w(11, 'found') - 0.05);
    if (lw > 0) { person(ctx, H.lerp(-120, 200, lw), 1330, 1.35, t, { coat: '#4f6a52', cap: 'flat', capCol: '#5a4636', seed: 6, walk: lw < 1 ? t * 9 : null, arm: lw >= 1 ? 0.9 : 0.1, look: 1, brow: 1, mouth: t > w(11, 'found') ? 'o' : null, hair: '#bbb2a4', mustache: true }); }
    ctx.restore();
    if (t > w(11, 'found')) pill(ctx, '!', 430, 860, { k: pop(t, w(11, 'found')) * bump(t, w(11, 'found') + 0.1), size: 90, bg: C.ochre });
    pill(ctx, 'NEAR THE E19', 540, 260, { k: pop(t, w(10, 'highway') - 0.1, w(11, 'a') - 0.2), size: 60, bg: C.cream });
    pill(ctx, 'NEXT MORNING', 540, 260, { k: pop(t, w(11, 'a') - 0.1), size: 60, bg: C.cream });
  };
  S.sand = (ctx, t) => {
    sky(ctx, '#55704f', '#3c5442');
    ctx.save(); cam(ctx, t, { a: CUT.sand, b: CUT.jail, z0: 1.0, z1: 1.1, cy: 820, punch: [w(12, 'halfeaten'), w(13, 'dna')] });
    // leaf-litter ground
    const r = H.rng(77); for (let i = 0; i < 40; i++) { ctx.fillStyle = ['#6e5440', '#8a6a4c', '#5a4636', '#7f9a5a'][i % 4]; ctx.beginPath(); ctx.ellipse(r() * W, 900 + r() * 700, 30 + r() * 30, 12 + r() * 10, r() * 3, 0, TAU); ctx.fill(); }
    // the open bag
    ctx.fillStyle = '#2f3a30'; ctx.beginPath(); ctx.ellipse(540, 1260, 380, 180, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#1f2720'; ctx.beginPath(); ctx.ellipse(540, 1180, 300, 90, 0, 0, TAU); ctx.fill();
    // envelope + videotape peeking out
    ctx.save(); ctx.translate(330, 1130); ctx.rotate(-0.3); ctx.fillStyle = C.paper; rr(ctx, -90, -55, 180, 110, 6); ctx.fill(); ctx.strokeStyle = '#b8ab8c'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-90, -55); ctx.lineTo(0, 10); ctx.lineTo(90, -55); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(760, 1140); ctx.rotate(0.25); ctx.fillStyle = '#1b1f27'; rr(ctx, -100, -50, 200, 100, 8); ctx.fill(); circle(ctx, -45, 0, 26, '#4a4f58'); circle(ctx, 45, 0, 26, '#4a4f58'); ctx.restore();
    // the sandwich rises out of the bag
    const rise = EO(t, w(12, 'inside') - 0.1, w(12, 'halfeaten') + 0.2), sy = H.lerp(1180, 760, rise);
    const wob = Math.sin(t * 2.4) * 0.03;
    if (rise > 0) sandwich(ctx, 540, sy + Math.sin(t * 2) * 8, H.lerp(0.5, 1.25, rise), wob);
    // DNA scan
    const dk = EO(t, w(13, 'with') - 0.1, w(13, 'dna') + 0.2);
    if (dk > 0) {
      const sx = H.lerp(150, 930, ph(t, w(13, 'with'), w(13, 'dna') + 0.4));
      ctx.save(); ctx.globalAlpha = 0.85 * dk; ctx.fillStyle = 'rgba(232,214,168,0.35)'; ctx.fillRect(sx - 8, 480, 16, 560); ctx.restore();
      // helix
      ctx.save(); ctx.translate(540, 470); ctx.globalAlpha = dk; for (let i = 0; i < 24; i++) { const x = -300 + i * 26, a = i * 0.55 + t * 3, y1 = Math.sin(a) * 40, y2 = -y1; ctx.strokeStyle = C.cream; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x, y2); ctx.stroke(); circle(ctx, x, y1, 9, C.ochre); circle(ctx, x, y2, 9, C.redS); } ctx.restore();
    }
    ctx.restore();
    pill(ctx, 'HALF-EATEN', 540, 260, { k: pop(t, w(12, 'halfeaten') - 0.1, w(13, 'with') - 0.3), size: 70, bg: C.cream });
    const mk = pop(t, w(13, 'dna') + 0.05);
    if (mk > 0.01) pill(ctx, 'DNA MATCH', 540, 1080, { k: mk * bump(t, w(13, 'dna') + 0.1), size: 92, bg: C.red, col: C.cream, rot: -0.06, square: true });
  };
  S.jail = (ctx, t) => {
    wallBg(ctx, '#4d5560', '#3a414c', 1290);
    ctx.save(); cam(ctx, t, { a: CUT.jail, b: CUT.end, z0: 1.05, z1: 1.14, cy: 820, punch: [w(14, 'ten'), w(14, 'prison')] });
    // small high window
    ctx.fillStyle = '#9fb0bf'; rr(ctx, 700, 300, 180, 140, 10); ctx.fill(); ctx.fillStyle = '#2b3240'; for (let i = 1; i < 4; i++) ctx.fillRect(700 + i * 45 - 5, 300, 10, 140);
    person(ctx, 540, 1150, 2.3, t, { coat: '#c49a4e', coat2: 'rgba(0,0,0,0.12)', seed: 5, mustache: true, brow: 6, look: Math.sin(t * 0.9) * 0.4, arm: 0.15, armL: 0.15 });
    ctx.restore();
    // bars slam down on "ten" (outside the camera so they fill the frame)
    const bd = EO(t, w(14, 'ten') - 0.25, w(14, 'ten')), shake = t > w(14, 'ten') && t < w(14, 'ten') + 0.25 ? Math.sin(t * 90) * 8 * (1 - ph(t, w(14, 'ten'), w(14, 'ten') + 0.25)) : 0;
    ctx.save(); ctx.translate(shake, H.lerp(-1900, 0, bd));
    for (let i = 0; i < 8; i++) { const x = 60 + i * 137; longShadow(ctx, (c) => { ctx.fillStyle = c || C.steelD; rr(ctx, x - 16, 0, 32, 1920, 16); ctx.fill(); }, 12); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(x - 10, 0, 6, 1920); }
    ctx.fillStyle = C.steelD; ctx.fillRect(0, 560, W, 30); ctx.fillRect(0, 1330, W, 30);
    ctx.restore();
    const yrs = Math.round(10 * EO(t, w(14, 'ten'), w(14, 'prison') + 0.2));
    pill(ctx, `${yrs} YEARS`, 540, 300, { k: pop(t, w(14, 'ten') - 0.05) * bump(t, w(14, 'prison')), size: 110, bg: C.cream, square: true });
  };
  S.end = (ctx, t) => {
    sky(ctx, '#3e4a5e', '#2c3442');
    ctx.save(); cam(ctx, t, { a: CUT.end, b: DURATION, z0: 1.0, z1: 1.06, cy: 820, punch: [w(15, 'genius'), w(15, 'dumbest')] });
    // a balance scale: vault (genius) vs sandwich (mistake); it tips toward the sandwich
    const tip = -0.05 + 0.2 * EI(t, w(15, 'dumbest'), w(15, 'mistake') + 0.3) + Math.sin(t * 2.2) * 0.02;
    const px = 540, py = 640;
    ctx.fillStyle = C.ochre2; ctx.beginPath(); ctx.moveTo(px - 160, 1220); ctx.lineTo(px + 160, 1220); ctx.lineTo(px + 40, 1150); ctx.lineTo(px - 40, 1150); ctx.closePath(); ctx.fill(); ctx.fillRect(px - 18, py, 36, 520);
    ctx.save(); ctx.translate(px, py); ctx.rotate(tip); ctx.fillStyle = C.ochre; rr(ctx, -350, -14, 700, 28, 14); ctx.fill(); ctx.restore();
    circle(ctx, px, py, 28, C.ochre2);
    const end = (side) => [px + Math.cos(tip) * 330 * side, py + Math.sin(tip) * 330 * side];
    const [lx, ly] = end(-1), [rx, ry] = end(1);
    const pan = (x, y) => { ctx.strokeStyle = C.ochre2; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 130, y + 230); ctx.moveTo(x, y); ctx.lineTo(x + 130, y + 230); ctx.stroke(); ctx.fillStyle = C.ochre; ctx.beginPath(); ctx.ellipse(x, y + 240, 160, 30, 0, 0, TAU); ctx.fill(); };
    pan(lx, ly); pan(rx, ry);
    vaultDoor(ctx, lx, ly + 150, 92, t, { dial: t * 2 });
    sandwich(ctx, rx, ry + 175, 0.5, -0.05);
    ctx.restore();
    pill(ctx, 'GENIUS?', 270, 430, { k: pop(t, w(15, 'genius') - 0.1) * bump(t, w(15, 'heist')), size: 64, bg: C.cream });
    pill(ctx, 'DUMBEST?', 810, 430, { k: pop(t, w(15, 'dumbest') - 0.1) * bump(t, w(15, 'mistake')), size: 64, bg: C.red, col: C.cream });
    const ck = pop(t, w(15, 'ever') - 0.1);
    if (ck > 0.01) { pill(ctx, 'TELL ME BELOW', 540, 1500, { k: ck, size: 56, bg: C.yellow }); const by = 1590 + Math.sin(t * 8) * 10; ctx.save(); ctx.globalAlpha = ck; ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.moveTo(500, by); ctx.lineTo(580, by); ctx.lineTo(540, by + 50); ctx.closePath(); ctx.fill(); ctx.restore(); }
  };

  // ---------- captions: word-synced, yellow on the spoken word (outside the camera) ----------
  const CAPS = (() => { const out = []; P.forEach((p, pi) => { const ws = p.w, tx = p.t.replace(/[^A-Za-z0-9'$\- ]/g, ' ').split(/\s+/).filter(Boolean);
      // map display words onto timed words by order (counts match: tts strips punctuation only)
      const n = Math.min(tx.length, ws.length); let i = 0; while (i < n) { const len = Math.min(3, n - i); const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  function captions(ctx, t) {
    if (t < 1.75) return; // the hook text owns the first 1.5 s
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.25); if (!c) return;
    const size = 84, y = 1250; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 22, ws = words.map((s) => ctx.measureText(s).width);
    let total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 100) / total);
    const k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, y); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04; const cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.lineJoin = 'round'; ctx.lineWidth = 16; ctx.strokeStyle = 'rgba(16,20,28,0.92)'; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.yellow : C.white; ctx.globalAlpha = on ? 1 : 0.55; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  const ORDER = [['hook', 0], ['city', CUT.city], ['vault', CUT.vault], ['office', CUT.office], ['spray', CUT.spray], ['boxes', CUT.boxes], ['road', CUT.road], ['sand', CUT.sand], ['jail', CUT.jail], ['end', CUT.end]];
  const WIPE = 0.4;
  let GR = null;
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] - WIPE / 2) i++;
    const cur = ORDER[i], next = ORDER[i + 1];
    if (next && t >= next[1] - WIPE / 2) {
      const u = H.ease.inOut(ph(t, next[1] - WIPE / 2, next[1] + WIPE / 2));
      if (u < 1) { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
      ctx.save(); ctx.beginPath(); ctx.arc(540, 900, u * 1250, 0, TAU); ctx.clip(); S[next[0]](ctx, t); ctx.restore();
      if (u > 0 && u < 1) { ctx.strokeStyle = C.cream; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(540, 900, u * 1250, 0, TAU); ctx.stroke(); }
    } else { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
    captions(ctx, t);
    H.vignette(ctx, Wd, Hd, 0.22, '10,14,22');
    if (!GR || GR.width !== Wd) { GR = H.layer(Wd, Hd); const gc = GR.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 0.03 * 255, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.min(255, Math.abs(n) * (n > 0 ? 4 : 1.2)); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GR, 0, 0);
  }

  // ---------- sound: foley on every on-screen action ----------
  function scoreSound(k) {
    const popAt = (t, f = 620, g = 0.6, p = 0, minor = true) => k.play('pop', t, { f, gain: g, pan: p, minor });
    const wipe = (t) => { k.play('whoosh', t - 0.25, { dur: 0.5, gain: 0.7, top: 2000 }); };
    // hook: vault room tone, dial clicks, diamonds clatter, sandwich thud
    k.noise(0, { dur: CUT.city, color: 'brown', filter: 'lowpass', f: 300, gain: 0.08, a: 0.02 });
    for (let i = 0; i < 10; i++) k.play('click', 0.1 + i * 0.42, { gain: 0.35, pan: -0.1, minor: true });
    for (let i = 0; i < 12; i++) k.play('tick', w(0, 'diamonds') - 0.1 + i * 0.07, { f: 4200 + i * 230, gain: 0.45, pan: (i % 3 - 1) * 0.4, minor: true });
    k.play('sparkle', w(0, 'diamonds') + 0.3, { n: 6, gain: 0.6 });
    k.play('thud', w(1, 'sandwich') + 0.07, { f: 120, gain: 0.8 }); k.play('slap', w(1, 'sandwich') + 0.08, { gain: 0.5 });
    wipe(CUT.city);
    k.noise(CUT.city, { dur: 2.2, color: 'pink', filter: 'lowpass', f: 900, gain: 0.08, a: 0.2 }); // street
    k.play('bell', CUT.city + 0.6, { f: 'E5', gain: 0.2, minor: true });
    popAt(w(2, 'antwerp') - 0.15, 520, 0.7, 0, false); k.play('stamp', w(2, '2003') - 0.1, { gain: 0.45 });
    wipe(CUT.vault);
    k.play('riser', w(3, 'two') - 0.1, { dur: 1.6, gain: 0.35 }); k.play('thud', w(3, 'vault') + 0.05, { f: 90, gain: 0.7 });
    [['heat', 'heat', 520], ['radar', 'radar', 600], ['magnetic', 'magnetic', 680], ['combination', 'combination', 760]].forEach(([wd, _, f], i) => { popAt(w(4, wd) - 0.12, f, 0.75, (i % 2 ? 0.4 : -0.4), false); });
    k.tone(w(4, 'radar'), { f: 1200, dur: 0.12, gain: 0.05, minor: true }); k.tone(w(4, 'radar') + 0.5, { f: 1200, dur: 0.12, gain: 0.04, minor: true });
    for (let i = 0; i < 6; i++) k.play('click', w(4, 'combination') + i * 0.12, { gain: 0.4, minor: true });
    wipe(CUT.office);
    popAt(w(5, 'leonardo') - 0.1, 560, 0.7, 0, false);
    for (let i = 0; i < 16; i++) k.play('paper', w(6, 'two') - 0.2 + i * 0.07, { dur: 0.06, gain: 0.45, pan: -0.4, minor: true });
    k.play('stamp', w(6, 'years'), { gain: 0.4 });
    k.play('shutter', w(6, 'filming') - 0.05, { gain: 0.5, pan: -0.5 });
    for (let i = 0; i < 4; i++) k.play('key', w(6, 'the') + 0.3 + i * 0.22, { gain: 0.5, pan: -0.1, minor: true });
    k.play('blip', w(6, 'code') + 0.35, { f: 880, gain: 0.3 });
    wipe(CUT.spray);
    popAt(w(7, 'one') - 0.1, 520, 0.6, 0, false);
    k.noise(w(7, 'hairsprayed') - 0.1, { dur: 1.4, color: 'white', filter: 'highpass', f: 3500, gain: 0.16, a: 0.05, pan: 0.3 });
    k.play('error', w(7, 'sensors') + 0.15, { f: 'A3', gain: 0.25 });
    k.play('whoosh', w(8, 'taped') - 0.5, { dur: 0.5, gain: 0.4 }); k.play('tape', w(8, 'taped'), { gain: 0.8 }); k.play('slap', w(8, 'taped') + 0.3, { gain: 0.5 });
    wipe(CUT.boxes);
    for (let i = 0; i < 30; i++) k.play('click', w(9, 'cracked') - 0.1 + i * 0.06, { gain: 0.35, pan: (i % 5 - 2) * 0.2, minor: true });
    k.play('impact', w(9, '189') + 0.25, { gain: 0.6 }); k.play('coin', w(9, 'boxes') + 0.2, { gain: 0.3 });
    k.play('stamp', w(9, 'boxes') + 0.25, { gain: 0.55 });
    wipe(CUT.road);
    k.noise(CUT.road, { dur: 2.4, color: 'brown', filter: 'lowpass', f: 200, gain: 0.08, a: 0.3 }); // idling car
    [w(10, 'dumped') - 0.1, w(10, 'trash') - 0.15, w(10, 'trash') + 0.2].forEach((t0, i) => { k.play('swish', t0, { gain: 0.5, pan: -0.3 }); k.play('thud', t0 + 0.55, { f: 140 + i * 15, gain: 0.5, pan: -0.4 }); });
    k.noise(w(10, 'highway') + 0.3, { dur: 1.2, color: 'pink', filter: 'bandpass', f: [[0, 400], [1.2, 200]], q: 1, gain: 0.1, a: 0.1, pan: 0.5 }); // car drives off
    for (let i = 0; i < 4; i++) k.play('tock', w(11, 'a') + i * 0.18, { f: 240, gain: 0.3, minor: true }); // footsteps in leaves
    popAt(w(11, 'found'), 700, 0.7, -0.3, false);
    wipe(CUT.sand);
    k.play('paper', w(12, 'inside') - 0.1, { dur: 0.7, gain: 0.7 }); k.play('riser', w(12, 'inside'), { dur: 0.6, gain: 0.35 });
    popAt(w(12, 'halfeaten') - 0.1, 480, 0.8, 0, false);
    k.play('glitch', w(13, 'with'), { gain: 0.15, minor: true }); for (let i = 0; i < 8; i++) k.play('blip', w(13, 'with') + i * 0.1, { f: 900 + i * 60, gain: 0.12, minor: true });
    k.play('stamp', w(13, 'dna') + 0.05, { gain: 0.7 }); k.play('impact', w(13, 'dna') + 0.05, { gain: 0.5 });
    wipe(CUT.jail);
    k.play('impact', w(14, 'ten'), { gain: 1.0 }); k.play('thud', w(14, 'ten') + 0.02, { f: 70, gain: 0.8 });
    for (let i = 0; i < 10; i++) k.play('count', w(14, 'ten') + i * 0.08, { gain: 0.5, minor: true });
    wipe(CUT.end);
    popAt(w(15, 'genius') - 0.1, 560, 0.8, -0.4, false); popAt(w(15, 'dumbest') - 0.1, 480, 0.8, 0.4, false);
    k.play('tock', w(15, 'mistake'), { f: 300, gain: 0.4 }); k.play('ding', w(15, 'ever'), { f: 'E5', gain: 0.25 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W; window.VIDEO_H = HH;
})();
