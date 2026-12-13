// ===== Flat-Vector Science (Aegean morning palette: pale sky, whitewash, terracotta, olive, sea blue; no neon), vertical 1080x1920:
// "Why can't you fly, even with 20-foot wings?" (LiveScience/Hedrick wingspan; MIT/Drela muscle power; Daedalus 88, Guinness) =====
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%:')); } catch (e) { /* render anyway */ }
  // ---------- BEATS: phrases.json from the Kokoro voiceover ----------
  const P = [{"s":0.25,"e":3.46,"t":"Strap twenty-foot wings to your arms, and you still won't fly.","w":[["strap",0.25],["twentyfoot",0.58],["wings",1.25],["to",1.59],["your",1.72],["arms",1.99],["and",2.26],["you",2.46],["still",2.66],["wont",2.99],["fly",3.26]]},{"s":3.72,"e":6.57,"t":"That's the wingspan a seventy-kilo person would need.","w":[["thats",3.72],["the",4.05],["wingspan",4.25],["a",4.78],["seventykilo",4.85],["person",5.58],["would",5.98],["need",6.31]]},{"s":7.15,"e":8.5,"t":"Flap, flap, flap. Nothing.","w":[["flap",7.15],["flap",7.43],["flap",7.72],["nothing",8.0]]},{"s":8.75,"e":12.22,"t":"Birds pack up to thirty percent of their muscle into their chest.","w":[["birds",8.75],["pack",9.07],["up",9.34],["to",9.47],["thirty",9.6],["percent",9.99],["of",10.45],["their",10.58],["muscle",10.91],["into",11.3],["their",11.56],["chest",11.89]]},{"s":12.77,"e":14.27,"t":"Your chest? Nowhere near enough.","w":[["your",12.77],["chest",13.0],["nowhere",13.29],["near",13.7],["enough",13.93]]},{"s":15.21,"e":16.88,"t":"But your legs are a different story.","w":[["but",15.21],["your",15.38],["legs",15.61],["are",15.84],["a",16.02],["different",16.07],["story",16.59]]},{"s":17.23,"e":20.97,"t":"In 1988, a Greek cyclist climbed into a pedal plane.","w":[["in",17.23],["1988",17.41],["a",17.78],["greek",17.87],["cyclist",18.32],["climbed",18.96],["into",19.6],["a",19.96],["pedal",20.05],["plane",20.51]]},{"s":21.18,"e":26.37,"t":"Its wings were 112 feet wide. The whole plane weighed thirty-one kilos.","w":[["its",21.18],["wings",21.46],["were",21.91],["112",22.27],["feet",22.55],["wide",22.91],["the",23.28],["whole",23.55],["plane",24.0],["weighed",24.46],["thirtyone",25.1],["kilos",25.91]]},{"s":26.81,"e":30.35,"t":"He pedaled from Crete toward Santorini for almost four hours.","w":[["he",26.81],["pedaled",26.95],["from",27.43],["crete",27.71],["toward",28.06],["santorini",28.47],["for",29.1],["almost",29.31],["four",29.73],["hours",30.0]]},{"s":31.21,"e":33.84,"t":"Then a gust snapped the tail, a few feet from the beach.","w":[["then",31.21],["a",31.45],["gust",31.51],["snapped",31.76],["the",32.18],["tail",32.37],["a",32.61],["few",32.67],["feet",32.86],["from",33.1],["the",33.35],["beach",33.53]]},{"s":34.27,"e":37.38,"t":"115 kilometers. Still the world record.","w":[["115",34.27],["kilometers",34.56],["still",35.53],["the",36.02],["world",36.31],["record",36.8]]},{"s":37.48,"e":40.19,"t":"So: flap twenty-foot wings, or pedal over the sea?","w":[["so",37.48],["flap",37.63],["twentyfoot",37.91],["wings",38.62],["or",38.98],["pedal",39.12],["over",39.48],["the",39.76],["sea",39.98]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.t }));
  const w = (i, word, n = 0) => { const xs = P[i].w.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = { span: 3.6, flap: 6.86, bird: 8.62, chest: 12.5, legs: 14.75, y88: 17.05, wing: 21.07, map: 26.6, crash: 30.8, record: 34.05, end: 37.43 };

  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, end) => H.ease.back(ph(t, a, a + 0.3)) * (end == null ? 1 : 1 - ph(t, end, end + 0.25));
  const C = {
    ink: '#263544', white: '#ffffff', wash: '#fbf8f1', cream: '#fff7e8', yellow: '#ffd34d', gold: '#f2b632', goldD: '#cf9420',
    sky0: '#a9d8ee', sky1: '#f3faf6', sea: '#3d8fb5', seaD: '#2f7598', seaL: '#7cc0dc', foam: '#e9f6fb',
    sand: '#f0d9a8', sandD: '#d9bb80', terra: '#d9714e', terraD: '#b8573a', terraL: '#eba184', olive: '#7f9b5a', oliveD: '#617a42',
    rock: '#c9b79c', rockD: '#a8957a', rockL: '#ddd0bb', blue: '#2b6cb0', blueD: '#1f5390',
    skin: '#e9b28e', skinS: '#cf9270', hair: '#3e2a20', shirt: '#2b6cb0', pants: '#4a5a6a',
    feather: '#fbf6ea', featherS: '#e7dcc6', featherD: '#cdbd9e', strap: '#8a5a3a',
    lilac0: '#d6d3ee', lilac1: '#f5f3fb', mint0: '#cdeee0', mint1: '#f1fbf6', peach0: '#fbd6bd', peach1: '#fff3e8',
    gull: '#f4f1ea', gullG: '#a9b4bf', gullD: '#7d8a97', beak: '#f2b632', red: '#d8443a', green: '#5aa55a',
    film: '#e8eef2', filmD: '#c3ced6', spar: '#5d6b78',
  };
  const rr = (ctx, x, y, w_, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w_, h, r); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const ell = (ctx, x, y, rx, ry, rot, col) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const poly = (ctx, pts, col) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(30,45,60,0.13)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, wt = 700) => `${wt} ${size}px "Fredoka"`;
  const text = (ctx, s, x, y, size, col, wt = 700, align = 'center') => { ctx.save(); ctx.font = font(size, wt); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size, wt = 700) => { ctx.save(); ctx.font = font(size, wt); const m = ctx.measureText(s).width; ctx.restore(); return m; };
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
    const u = EI(t, o.a, o.b); let z = (o.base ?? 1.08) * H.lerp(o.z0 ?? 1, o.z1 ?? 1.06, u);
    (o.punch || []).forEach((tp) => { z *= 1 + 0.045 * H.ease.out(ph(t, tp - 0.05, tp + 0.2)) * (1 - 0.6 * ph(t, tp + 0.4, tp + 1.2)); });
    const cx = o.cx ?? 540, cy = o.cy ?? 900;
    const dx = H.lerp(0, o.dx || 0, u) + Math.sin(t * 0.9) * 12, dy = H.lerp(0, o.dy || 0, u) + Math.cos(t * 0.67) * 10;
    ctx.translate(cx + dx, cy + dy); ctx.rotate(Math.sin(t * 0.4) * 0.005); ctx.scale(z, z); ctx.translate(-cx, -cy);
  };
  const shake = (t, t0, amp = 16, d = 0.3) => (t > t0 && t < t0 + d ? Math.sin(t * 95) * amp * (1 - ph(t, t0, t0 + d)) : 0);
  function burst(ctx, x, y, r, col, k, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.beginPath(); for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, q = i % 2 ? r * 0.62 : r; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
  function clouds(ctx, t, y0, seed, col = 'rgba(255,255,255,0.85)', n = 4) {
    const r = H.rng(seed);
    for (let i = 0; i < n; i++) { const sp = r.range(10, 26), bx = ((r.range(0, 1400) + t * sp) % 1500) - 220, by = y0 + r.range(-120, 160), s = r.range(0.7, 1.2);
      ell(ctx, bx, by, 110 * s, 42 * s, 0, col); ell(ctx, bx - 60 * s, by + 8, 70 * s, 32 * s, 0, col); ell(ctx, bx + 40 * s, by - 26 * s, 70 * s, 46 * s, 0, col); }
  }
  function stamp(ctx, s, x, y, k, rot = -0.14, col = C.red, size = 92) {
    if (k <= 0.01) return; const sc = 1 + 1.4 * (1 - H.clamp(k)); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.globalAlpha = H.clamp(k * 1.6);
    const wd = measure(ctx, s, size) + 70; ctx.fillStyle = 'rgba(255,255,255,0.85)'; rr(ctx, -wd / 2, -size * 0.75, wd, size * 1.5, 20); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.stroke();
    text(ctx, s, 0, 6, size, col); ctx.restore();
  }
  function seaBand(ctx, t, y0, y1, seed = 4) {
    const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, C.seaL); g.addColorStop(1, C.sea); ctx.fillStyle = g; ctx.fillRect(-400, y0, W + 800, y1 - y0 + 400);
    const r = H.rng(seed); ctx.fillStyle = 'rgba(255,255,255,0.5)';
    for (let i = 0; i < 26; i++) { const y = y0 + 20 + r() * (y1 - y0), sp = r.range(14, 40), x = ((r() * 1400 + t * sp) % 1400) - 160, l = r.range(40, 120); rr(ctx, x, y, l, 8, 4); ctx.fill(); }
  }

  // ---------- subjects ----------
  // A front-view person with feather wings strapped along both arms. Origin at the feet; ~545 units tall.
  // Each wing reaches SPAN units from the shoulder, so tip to tip is ~3.6 body heights (20 ft vs a 5.6 ft person).
  const SPAN = 893;
  function wingedPerson(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const br = Math.sin(t * 2.4) * 4, a = o.ang ?? 0.3, lift = o.hop || 0;
    ctx.translate(0, -lift);
    const sh = -330 - br;
    const wing = (side, c) => {
      ctx.save(); ctx.translate(side * 78, sh); ctx.scale(side, 1); ctx.rotate(-a);
      // feathers: trailing edge hangs below the arm, longest near the body
      const nF = 11;
      for (let i = nF - 1; i >= 0; i--) {
        const u = i / (nF - 1), fx = 60 + u * (SPAN - 120), fl = H.lerp(300, 120, u) + Math.sin(t * 7 + i) * 6 * (o.flutter ?? 1);
        ctx.save(); ctx.translate(fx, 0); ctx.rotate(0.22 + u * 0.35);
        ctx.beginPath(); ctx.ellipse(0, fl / 2, 58, fl / 2 + 10, 0, 0, TAU); ctx.fillStyle = c || (i % 2 ? C.feather : C.featherS); ctx.fill();
        if (!c) { ctx.fillStyle = C.featherD; ctx.fillRect(-3, 10, 6, fl - 10); }
        ctx.restore();
      }
      // covert row along the arm
      ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(SPAN, -8); ctx.quadraticCurveTo(SPAN + 30, 10, SPAN - 30, 40); ctx.lineTo(0, 90); ctx.closePath(); ctx.fillStyle = c || C.feather; ctx.fill();
      if (!c) {
        for (let k = 0; k < 8; k++) { ell(ctx, 70 + k * 105, 40 - k * 3, 54, 26, 0.1, C.featherS); }
        // sleeve + hand + leather straps
        ctx.lineCap = 'round'; ctx.strokeStyle = o.shirt || C.shirt; ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(230, 4); ctx.stroke();
        circle(ctx, 246, 4, 26, C.skin);
        [90, 190, 420, 640].forEach((sx) => { ctx.fillStyle = C.strap; ctx.fillRect(sx - 9, -36, 18, 84); });
      }
      ctx.restore();
    };
    const fig = (c) => {
      wing(-1, c); wing(1, c);
      rr(ctx, -62, -150, 54, 152, 22); ctx.fillStyle = c || C.pants; ctx.fill(); rr(ctx, 8, -150, 54, 152, 22); ctx.fill();
      rr(ctx, -84, -360 - br, 168, 230 + br, 56); ctx.fillStyle = c || (o.shirt || C.shirt); ctx.fill();
      circle(ctx, 0, -450 - br, 92, c || C.skin);
    };
    longShadow(ctx, fig, o.sh ?? 16);
    ell(ctx, -36, -2, 46, 16, 0, '#2c2a2a'); ell(ctx, 36, -2, 46, 16, 0, '#2c2a2a');
    // harness X across the chest
    ctx.strokeStyle = C.strap; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-70, -330 - br); ctx.lineTo(60, -150); ctx.moveTo(70, -330 - br); ctx.lineTo(-60, -150); ctx.stroke();
    // head: aviator cap + goggles on the forehead
    const hy = -450 - br;
    ctx.save(); ctx.beginPath(); ctx.arc(0, hy, 92, 0, TAU); ctx.clip();
    ctx.beginPath(); ctx.ellipse(0, hy - 64, 116, 70, 0, 0, TAU); ctx.fillStyle = '#7a4b2e'; ctx.fill(); ctx.restore();
    ell(ctx, -88, hy + 4, 18, 34, 0, '#7a4b2e'); ell(ctx, 88, hy + 4, 18, 34, 0, '#7a4b2e');
    ctx.fillStyle = '#5b3a24'; ctx.fillRect(-92, hy - 48, 184, 16);
    [-34, 34].forEach((dx) => { circle(ctx, dx, hy - 40, 24, '#5b3a24'); circle(ctx, dx, hy - 40, 16, C.seaL); circle(ctx, dx - 5, hy - 45, 5, C.white); });
    const blink = ((t % 2.7) < 0.12);
    [-32, 32].forEach((dx) => { if (blink) { ctx.fillStyle = C.ink; ctx.fillRect(dx - 13, hy + 6, 26, 6); } else { ell(ctx, dx, hy + 10, 12, o.wide ? 18 : 15, 0, C.ink); circle(ctx, dx + 4, hy + 5, 4, C.white); } });
    ell(ctx, -54, hy + 38, 16, 9, 0, 'rgba(220,110,100,0.45)'); ell(ctx, 54, hy + 38, 16, 9, 0, 'rgba(220,110,100,0.45)');
    ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath();
    const m = o.mouth || 'grit';
    if (m === 'smile') ctx.arc(0, hy + 40, 22, 0.2, Math.PI - 0.2);
    else if (m === 'sad') ctx.arc(0, hy + 70, 22, Math.PI + 0.3, TAU - 0.3);
    else if (m === 'o') { ctx.stroke(); ell(ctx, 0, hy + 50, 14, 18 + Math.sin(t * 8) * 3, 0, C.ink); ctx.beginPath(); }
    else { ctx.moveTo(-20, hy + 50); ctx.lineTo(20, hy + 46); }
    ctx.stroke();
    if (o.sweat) { const u = (t * 1.6) % 1; ctx.globalAlpha = 1 - u; ell(ctx, 104, hy - 10 + u * 60, 10, 16, 0, C.seaL); ctx.globalAlpha = 1; }
    ctx.restore();
  }
  // world position of a wing tip (for the measuring arrow)
  const wingTip = (x, y, s, ang, side, t) => { const br = Math.sin(t * 2.4) * 4; return [x + side * (78 + Math.cos(ang) * SPAN) * s, y + (-330 - br - Math.sin(ang) * SPAN) * s]; };

  // a seagull in side view, facing right; o.flap 0..1 (wing up..down), o.muscle shows the breast muscle cut-away
  function gull(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    const f = o.flap ?? 0.5, wa = H.lerp(-1.0, 0.55, f);
    const farWing = (c) => { ctx.save(); ctx.translate(-10, -40); ctx.rotate(wa - 0.15); poly(ctx, [[0, 0], [-120, -230], [-60, -420], [40, -300], [70, -20]], c || C.gullD); ctx.restore(); };
    const body = (c) => {
      farWing(c);
      ctx.beginPath(); ctx.moveTo(-330, 10); ctx.lineTo(-210, -40); ctx.quadraticCurveTo(-40, -110, 120, -80); ctx.quadraticCurveTo(220, -60, 250, 0); ctx.quadraticCurveTo(180, 110, -40, 100); ctx.quadraticCurveTo(-200, 80, -330, 40); ctx.closePath(); ctx.fillStyle = c || C.gull; ctx.fill();
      circle(ctx, 250, -100, 82, c || C.gull);
      poly(ctx, [[315, -118], [420, -96], [318, -80]], c || C.beak);
    };
    longShadow(ctx, body, 18);
    // grey back + black tail tip
    ctx.save(); ctx.beginPath(); ctx.moveTo(-330, 10); ctx.lineTo(-210, -40); ctx.quadraticCurveTo(-40, -110, 120, -80); ctx.lineTo(120, -40); ctx.quadraticCurveTo(-60, -40, -330, 30); ctx.closePath(); ctx.fillStyle = C.gullG; ctx.fill(); ctx.restore();
    poly(ctx, [[-330, 10], [-380, 0], [-372, 46], [-330, 40]], C.ink);
    // breast muscle cut-away
    if (o.muscle > 0) {
      ctx.save(); ctx.beginPath(); ctx.ellipse(110, 20, 130 * o.muscle, 74 * o.muscle, -0.15, 0, TAU); ctx.fillStyle = C.terra; ctx.fill(); ctx.clip();
      ctx.strokeStyle = C.terraD; ctx.lineWidth = 7; for (let k = -6; k <= 6; k++) { ctx.beginPath(); ctx.moveTo(110 + k * 22 - 60, -80); ctx.lineTo(110 + k * 22 + 60, 120); ctx.stroke(); }
      ctx.restore();
      ctx.strokeStyle = C.wash; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(110, 20, 130 * o.muscle, 74 * o.muscle, -0.15, 0, TAU); ctx.stroke();
    }
    // eye + red bill spot
    circle(ctx, 268, -116, 13, C.ink); circle(ctx, 272, -120, 4, C.white); circle(ctx, 390, -96, 7, C.red);
    // near wing
    ctx.save(); ctx.translate(20, -50); ctx.rotate(wa);
    poly(ctx, [[0, 0], [-150, -250], [-80, -470], [60, -330], [90, -10]], C.gullG);
    poly(ctx, [[-150, -250], [-80, -470], [-40, -400], [-120, -230]], C.ink);
    for (let k = 0; k < 4; k++) ell(ctx, 20 - k * 30, -60 - k * 60, 40, 18, -1.0, 'rgba(255,255,255,0.35)');
    ctx.restore();
    ctx.restore();
  }

  // a pedal plane in side view (nose right): long thin wing on a pylon, a film-covered pod with the cyclist, tail boom, prop in front.
  function pedalPlaneSide(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    const pedal = t * (o.cadence ?? 6), tailOff = o.tailOff || 0;
    // tail (can break off)
    ctx.save();
    if (tailOff > 0) { ctx.translate(-260, 0); ctx.rotate(-tailOff * 1.4); ctx.translate(-tailOff * 120, tailOff * 260); ctx.translate(260, 0); }
    ctx.fillStyle = C.spar; ctx.fillRect(-640, -12, 400, 14);
    poly(ctx, [[-600, -10], [-660, -150], [-610, -150], [-560, -10]], C.film); ctx.strokeStyle = C.spar; ctx.lineWidth = 6; ctx.stroke();
    rr(ctx, -700, -20, 150, 20, 10); ctx.fillStyle = C.filmD; ctx.fill();
    ctx.restore();
    if (tailOff > 0) { ctx.fillStyle = C.spar; ctx.fillRect(-262, -12, 30, 14); }
    // pylon + wing section on top
    ctx.fillStyle = C.spar; ctx.fillRect(-14, -210, 16, 130);
    // far half of the wing (narrower, recedes up-left), drawn behind the pod
    const wingHalf = (x1, y1, ch0, ch1, col) => { ctx.beginPath(); ctx.moveTo(-60, -230); ctx.lineTo(x1, y1); ctx.lineTo(x1 + ch1, y1 + ch1 * 0.25); ctx.lineTo(-60 + ch0, -230 + ch0 * 0.25); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = C.spar; ctx.lineWidth = 5; ctx.stroke();
      for (let k = 1; k < 9; k++) { const u = k / 9, ax = H.lerp(-60, x1, u), ay = H.lerp(-230, y1, u), c = H.lerp(ch0, ch1, u); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + c, ay + c * 0.25); ctx.lineWidth = 3; ctx.stroke(); } };
    wingHalf(-760, -330, 110, 60, C.filmD);
    // pod (see-through film) with the cyclist
    const pod = () => { ctx.beginPath(); ctx.moveTo(250, -40); ctx.quadraticCurveTo(220, -150, 40, -150); ctx.quadraticCurveTo(-200, -140, -260, -10); ctx.quadraticCurveTo(-180, 60, 60, 60); ctx.quadraticCurveTo(230, 50, 250, -40); ctx.closePath(); };
    pod(); ctx.fillStyle = 'rgba(232,238,242,0.55)'; ctx.fill();
    // cyclist (recumbent): torso, head, pedalling legs
    const hip = [-40, 0];
    ctx.lineCap = 'round'; ctx.strokeStyle = C.terra; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(hip[0], hip[1]); ctx.lineTo(-110, -78); ctx.stroke();
    circle(ctx, -122, -110, 34, C.skin); ell(ctx, -118, -126, 34, 18, 0, C.white);
    const crank = [110, 10], cr = 26;
    [0, Math.PI].forEach((ph0, k) => {
      const ft = [crank[0] + Math.cos(pedal + ph0) * cr, crank[1] + Math.sin(pedal + ph0) * cr];
      const dx = ft[0] - hip[0], dy = ft[1] - hip[1], d = Math.hypot(dx, dy), L = 85, hh = Math.sqrt(Math.max(0, L * L - (d / 2) ** 2));
      const mx = hip[0] + dx / 2, my = hip[1] + dy / 2, kx = mx + (-dy / d) * hh * -1, ky = my + (dx / d) * hh * -1;
      ctx.strokeStyle = k ? '#334354' : C.pants; ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(hip[0], hip[1]); ctx.lineTo(kx, ky); ctx.lineTo(ft[0], ft[1]); ctx.stroke();
    });
    circle(ctx, crank[0], crank[1], 10, C.spar);
    pod(); ctx.strokeStyle = C.spar; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; rr(ctx, 60, -128, 120, 18, 9); ctx.fill();
    wingHalf(820, -120, 110, 80, C.film);
    // prop: spinning blur
    const pr = o.propSpin ?? 1;
    ctx.fillStyle = C.spar; ctx.fillRect(248, -50, 30, 12);
    if (pr > 0.5) { ell(ctx, 284, -44, 16, 150, 0, 'rgba(93,107,120,0.28)'); const a = t * 30; ell(ctx, 284, -44 + Math.sin(a) * 6, 10, 150 * Math.abs(Math.cos(a)), 0, C.spar); }
    else { ell(ctx, 284, -44, 10, 150, 0, C.spar); }
    ctx.restore();
  }
  // the same plane seen from the front: very long wing with a slight upward flex, small pod in the middle
  function pedalPlaneFront(ctx, x, y, s, t, half) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const flex = (u) => -Math.pow(Math.abs(u), 2) * 70 - Math.sin(t * 2.2) * Math.pow(Math.abs(u), 2) * 12;
    ctx.beginPath(); for (let i = -40; i <= 40; i++) { const u = i / 40; ctx.lineTo(u * half, flex(u) - 14); } for (let i = 40; i >= -40; i--) { const u = i / 40; ctx.lineTo(u * half, flex(u) + 14 * (1 - Math.abs(u) * 0.5)); }
    ctx.closePath(); ctx.fillStyle = C.film; ctx.fill(); ctx.strokeStyle = C.spar; ctx.lineWidth = 6; ctx.stroke();
    for (let i = -8; i <= 8; i++) { const u = i / 8; ctx.fillStyle = C.filmD; ctx.fillRect(u * half - 3, flex(u) - 12, 6, 22); }
    ctx.fillStyle = C.spar; ctx.fillRect(-8, 0, 16, 120);
    ell(ctx, 0, 190, 90, 100, 0, 'rgba(232,238,242,0.8)'); ctx.strokeStyle = C.spar; ctx.lineWidth = 6; ctx.stroke();
    circle(ctx, 0, 160, 34, C.skin); ell(ctx, 0, 140, 34, 18, 0, C.white);
    const a = t * 30; ell(ctx, 0, 200, 150, 14, 0, 'rgba(93,107,120,0.25)'); ell(ctx, 0, 200, 150 * Math.abs(Math.cos(a)), 9, 0, C.spar);
    ctx.restore();
  }
  // a power gauge: v in 0..1, needle wobbles
  function gauge(ctx, x, y, r, v, t, label) {
    ctx.save(); ctx.translate(x, y);
    longShadow(ctx, (c) => { ctx.beginPath(); ctx.arc(0, 0, r + 30, Math.PI, TAU); ctx.lineTo(r + 30, 40); ctx.lineTo(-r - 30, 40); ctx.closePath(); ctx.fillStyle = c || C.cream; ctx.fill(); }, 14);
    [[C.red, 0, 0.33], [C.gold, 0.33, 0.66], [C.green, 0.66, 1]].forEach(([c, a, b]) => { ctx.beginPath(); ctx.arc(0, 0, r, Math.PI + a * Math.PI, Math.PI + b * Math.PI); ctx.strokeStyle = c; ctx.lineWidth = 40; ctx.stroke(); });
    const ang = Math.PI + H.clamp(v + Math.sin(t * 13) * 0.02, 0, 1) * Math.PI;
    ctx.strokeStyle = C.ink; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ang) * (r - 30), Math.sin(ang) * (r - 30)); ctx.stroke(); circle(ctx, 0, 0, 22, C.ink);
    text(ctx, label, 0, -r * 0.42, 46, C.ink);
    ctx.restore();
  }
  function cliff(ctx, x, y, wd) { // a whitewashed cliff-top terrace
    ctx.fillStyle = C.rock; ctx.beginPath(); ctx.moveTo(x - wd / 2, y); ctx.lineTo(x + wd / 2, y); ctx.lineTo(x + wd / 2 + 60, HH + 200); ctx.lineTo(x - wd / 2 - 80, HH + 200); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.rockD; for (let k = 0; k < 6; k++) { poly(ctx, [[x - wd / 2 + k * wd / 6 + 20, y + 120 + (k % 2) * 90], [x - wd / 2 + k * wd / 6 + 110, y + 160 + (k % 3) * 60], [x - wd / 2 + k * wd / 6 + 40, y + 260 + (k % 2) * 80]], C.rockD); }
    ctx.fillStyle = C.wash; ctx.fillRect(x - wd / 2 - 10, y - 18, wd + 20, 36); ctx.fillStyle = C.terra; ctx.fillRect(x - wd / 2 - 10, y + 18, wd + 20, 10);
  }
  function village(ctx, y, seed) { // little cubic houses with blue domes on the far hill
    const r = H.rng(seed);
    ctx.fillStyle = C.olive; ctx.beginPath(); ctx.moveTo(-100, y + 60); for (let x = -100; x <= W + 100; x += 60) ctx.lineTo(x, y - 30 + Math.sin(x * 0.006 + seed) * 40); ctx.lineTo(W + 100, y + 400); ctx.lineTo(-100, y + 400); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 9; i++) { const hx = r.range(-20, W), hy = y - 30 + Math.sin(hx * 0.006 + seed) * 40 + r.range(10, 70), s = r.range(0.6, 1.1);
      ctx.fillStyle = C.wash; ctx.fillRect(hx, hy - 60 * s, 90 * s, 60 * s); ctx.fillStyle = C.blue; ctx.fillRect(hx + 30 * s, hy - 34 * s, 22 * s, 30 * s);
      if (i % 3 === 0) { ctx.beginPath(); ctx.arc(hx + 45 * s, hy - 60 * s, 30 * s, Math.PI, TAU); ctx.fillStyle = C.blue; ctx.fill(); } }
  }

  // ---------- scenes ----------
  const S = {};
  // 1. HOOK: finished winged person on a cliff terrace, flapping hard, going nowhere.
  S.hook = (ctx, t) => {
    sky(ctx, C.sky0, C.sky1); ctx.save(); cam(ctx, t, { a: 0, b: 3.6, z0: 1.0, z1: 1.06, cy: 1060, base: 1.2, punch: [w(0, 'fly')] });
    clouds(ctx, t, 520, 11); seaBand(ctx, t, 900, 1300); village(ctx, 990, 2);
    cliff(ctx, 540, 1222, 1000);
    const ang = 0.42 + Math.sin(t * 7) * 0.42, hop = Math.max(0, Math.sin(t * 7 - 0.5)) * 18;
    wingedPerson(ctx, 540, 1204, 0.64, t, { ang, hop, mouth: 'grit', sweat: true });
    // dust puffs at the feet on every downstroke
    for (let k = 0; k < 3; k++) { const u = ((t * 7 / TAU) + k / 3) % 1; ctx.globalAlpha = (1 - u) * 0.6; ell(ctx, 540 + (k - 1) * 120 * (0.5 + u), 1212 - u * 30, 40 + u * 50, 16 + u * 14, 0, C.rockL); } ctx.globalAlpha = 1;
    ctx.restore();
    // hook text: full size from frame 0, gone at 1.6 s
    const hk = 1 - ph(t, 1.45, 1.7);
    if (hk > 0) { ctx.save(); ctx.globalAlpha = hk; outlined(ctx, 'STILL GROUNDED', 540, 330 + Math.sin(t * 3) * 6, 124, C.yellow); pill(ctx, 'ALTITUDE: 0 m', 540, 480, { size: 54, bg: C.terra, col: C.white }); ctx.restore(); }
    else pill(ctx, 'ALTITUDE: 0 m', 540, 300, { size: 54, bg: C.terra, col: C.white, k: pop(t, 1.65) });
  };
  // 2. WINGSPAN: arms straight out, a dimension arrow tip to tip: 20 FT; a 70 KG tag on the body
  S.span = (ctx, t) => {
    sky(ctx, C.mint0, C.mint1); ctx.save(); cam(ctx, t, { a: CUT.span, b: CUT.flap, z0: 1.0, z1: 1.05, cy: 900 });
    // blueprint grid
    ctx.strokeStyle = 'rgba(80,140,120,0.16)'; ctx.lineWidth = 3; for (let x = -200; x < W + 200; x += 90) { ctx.beginPath(); ctx.moveTo(x, -200); ctx.lineTo(x, HH + 200); ctx.stroke(); } for (let y = -200; y < HH + 200; y += 90) { ctx.beginPath(); ctx.moveTo(-200, y); ctx.lineTo(W + 200, y); ctx.stroke(); }
    ctx.fillStyle = C.olive; ctx.fillRect(-300, 1200, W + 600, 900); ctx.fillStyle = C.oliveD; ctx.fillRect(-300, 1200, W + 600, 18);
    const ang = 0.04 + Math.sin(t * 1.6) * 0.03, s = 0.505;
    wingedPerson(ctx, 540, 1200, s, t, { ang, mouth: 'o', flutter: 0.5 });
    const L = wingTip(540, 1200, s, ang, -1, t), R = wingTip(540, 1200, s, ang, 1, t);
    const u = EO(t, w(1, 'wingspan') - 0.25, w(1, 'wingspan') + 0.45), yA = 760;
    ctx.strokeStyle = C.ink; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(540 - (540 - L[0]) * u, yA); ctx.lineTo(540 + (R[0] - 540) * u, yA); ctx.stroke();
    if (u > 0.98) { [[L[0], 1], [R[0], -1]].forEach(([x, d]) => { poly(ctx, [[x, yA], [x + d * 40, yA - 24], [x + d * 40, yA + 24]], C.ink); ctx.setLineDash([14, 14]); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, yA); ctx.lineTo(x, yA + 140); ctx.stroke(); ctx.setLineDash([]); ctx.lineWidth = 10; }); }
    pill(ctx, '20 FT  ·  6 m', 540, 640, { size: 84, bg: C.yellow, k: pop(t, w(1, 'wingspan') + 0.1) });
    pill(ctx, '70 kg YOU', 540, 1560, { size: 60, bg: C.cream, k: pop(t, w(1, 'seventykilo') - 0.15) });
    ctx.restore();
  };
  // 3. FLAP FLAP FLAP: frantic flapping, tiny hops, altitude still 0
  S.flap = (ctx, t) => {
    sky(ctx, C.peach0, C.peach1); ctx.save(); cam(ctx, t, { a: CUT.flap, b: CUT.bird, z0: 1.0, z1: 1.08, cy: 1060, base: 1.18, punch: [w(2, 'flap', 0), w(2, 'flap', 1), w(2, 'flap', 2)] });
    clouds(ctx, t, 420, 5, 'rgba(255,255,255,0.8)', 3); seaBand(ctx, t, 900, 1300, 9); cliff(ctx, 540, 1222, 1000);
    const fl = [w(2, 'flap', 0), w(2, 'flap', 1), w(2, 'flap', 2)];
    let ang = 0.15, hop = 0;
    fl.forEach((tf) => { const k = ph(t, tf - 0.12, tf + 0.18); if (k > 0 && k < 1) { ang = 0.9 - Math.sin(k * Math.PI) * 1.3; hop = Math.sin(k * Math.PI) * 40; } });
    const tired = t > w(2, 'nothing') - 0.1;
    if (tired) { ang = -0.75 + Math.sin(t * 2) * 0.03; }
    wingedPerson(ctx, 540, 1204, 0.6, t, { ang, hop, mouth: tired ? 'sad' : 'o', sweat: true });
    fl.forEach((tf, i) => { const k = ph(t, tf - 0.05, tf + 0.5); if (k > 0 && k < 1 && t < w(2, 'nothing') - 0.1) outlined(ctx, 'FLAP!', [280, 800, 540][i], [470, 560, 650][i] - k * 50, 92 * (0.8 + 0.2 * H.ease.back(Math.min(1, k * 3))), C.cream, 420); });
    pill(ctx, 'ALTITUDE: 0 m', 540, 380, { size: 54, bg: C.terra, col: C.white });
    stamp(ctx, 'NOTHING', 540, 560, EO(t, w(2, 'nothing') - 0.08, w(2, 'nothing') + 0.12), -0.12, C.red, 110);
    ctx.restore();
  };
  // 4. BIRD: a gull flapping, chest muscle cut-away, pie chart to 30%
  S.bird = (ctx, t) => {
    sky(ctx, C.sky0, C.sky1); ctx.save(); cam(ctx, t, { a: CUT.bird, b: CUT.chest, z0: 1.0, z1: 1.07, cy: 820, punch: [w(3, 'thirty')] });
    clouds(ctx, t, 1150, 21, 'rgba(255,255,255,0.9)', 5);
    const f = 0.5 + 0.5 * Math.sin(t * 5), bob = Math.sin(t * 5 - 1) * 26;
    gull(ctx, 470, 980 + bob, 1.18, t, { flap: f, muscle: EO(t, w(3, 'muscle') - 0.4, w(3, 'muscle') + 0.1), rot: -0.06 });
    // pie: up to 30%
    const pk = pop(t, w(3, 'thirty') - 0.3), v = 0.3 * EO(t, w(3, 'thirty') - 0.2, w(3, 'percent') + 0.4);
    if (pk > 0.01) { ctx.save(); ctx.translate(800, 420); ctx.scale(pk, pk);
      longShadow(ctx, (c) => circle(ctx, 0, 0, 150, c || C.cream), 14);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 130, -Math.PI / 2, -Math.PI / 2 + v * TAU); ctx.closePath(); ctx.fillStyle = C.terra; ctx.fill();
      ctx.restore(); outlined(ctx, 'UP TO ' + Math.round(v * 100) + '%', 760, 640, 96, C.cream); }
    pill(ctx, 'CHEST MUSCLE', 340, 1520, { size: 62, bg: C.terra, col: C.white, k: pop(t, w(3, 'chest') - 0.2) });
    ctx.restore();
  };
  // 5. YOUR CHEST: big torso, tiny chest muscles, gauge stuck in the red
  S.chest = (ctx, t) => {
    sky(ctx, C.lilac0, C.lilac1); ctx.save(); cam(ctx, t, { a: CUT.chest, b: CUT.legs, z0: 1.0, z1: 1.05, cy: 900 });
    // torso close-up from the front
    ctx.save(); ctx.translate(540, 1250);
    const br = Math.sin(t * 2.4) * 6;
    longShadow(ctx, (c) => { rr(ctx, -330, -420 - br, 660, 900, 170); ctx.fillStyle = c || C.skin; ctx.fill(); circle(ctx, 0, -560 - br, 150, c || C.skin); }, 16);
    ctx.fillStyle = C.skinS; ctx.fillRect(-60, -440 - br, 120, 40);
    // small pecs that flex on 'chest'
    const fx = 1 + 0.12 * Math.sin(ph(t, w(4, 'chest') - 0.1, w(4, 'chest') + 0.5) * Math.PI);
    [-1, 1].forEach((sd) => { ell(ctx, sd * 120, -250 - br, 95 * fx, 55 * fx, sd * 0.15, C.terraL); });
    ctx.strokeStyle = C.harness || C.strap; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(-300, -380); ctx.lineTo(260, 300); ctx.moveTo(300, -380); ctx.lineTo(-260, 300); ctx.stroke();
    // face: worried
    const hy = -560 - br; ctx.save(); ctx.beginPath(); ctx.arc(0, hy, 150, 0, TAU); ctx.clip(); ell(ctx, 0, hy - 110, 190, 110, 0, '#7a4b2e'); ctx.restore();
    [-55, 55].forEach((dx) => { ell(ctx, dx, hy + 10, 18, 26, 0, C.ink); circle(ctx, dx + 6, hy + 2, 6, C.white); });
    ctx.strokeStyle = C.ink; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, hy + 110, 36, Math.PI + 0.4, TAU - 0.4); ctx.stroke();
    ctx.restore();
    gauge(ctx, 540, 1580, 190, 0.08 + 0.05 * Math.sin(t * 3), t, 'FLAP POWER');
    stamp(ctx, 'NOT ENOUGH', 540, 360, EO(t, w(4, 'nowhere') - 0.1, w(4, 'nowhere') + 0.15), -0.1, C.red, 100);
    ctx.restore();
  };
  // 6. LEGS: side-view pedalling legs, gauge swings into the green
  S.legs = (ctx, t) => {
    sky(ctx, C.mint0, C.mint1); ctx.save(); cam(ctx, t, { a: CUT.legs, b: CUT.y88, z0: 1.0, z1: 1.08, cy: 900, punch: [w(5, 'legs')] });
    ctx.fillStyle = C.olive; ctx.fillRect(-300, 1180, W + 600, 900);
    const hip = [430, 1000], crank = [790, 1060], cr = 90, pd = t * 5.5, L = 230;
    // recumbent seat + leaning torso + head in a cap
    ctx.fillStyle = C.spar; ctx.beginPath(); ctx.moveTo(300, 1050); ctx.lineTo(480, 1050); ctx.lineTo(470, 1070); ctx.lineTo(260, 1070); ctx.closePath(); ctx.fill(); ctx.fillRect(250, 700, 22, 370);
    ctx.lineCap = 'round'; longShadow(ctx, (c) => { ctx.strokeStyle = c || C.terra; ctx.lineWidth = 150; ctx.beginPath(); ctx.moveTo(hip[0] - 30, hip[1] - 30); ctx.lineTo(310, 720); ctx.stroke(); }, 14);
    ctx.strokeStyle = C.skin; ctx.lineWidth = 50; ctx.beginPath(); ctx.moveTo(330, 760); ctx.lineTo(470, 840); ctx.lineTo(560, 800); ctx.stroke();
    circle(ctx, 300, 560, 95, C.skin); ell(ctx, 300, 500, 100, 52, 0, C.white); ctx.fillStyle = C.white; ctx.fillRect(300, 492, 90, 18);
    circle(ctx, 350, 565, 13, C.ink); ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(355, 600, 18, 0.1, Math.PI - 0.4); ctx.stroke();
    ctx.fillStyle = C.spar; ctx.beginPath(); ctx.arc(crank[0], crank[1], cr + 26, 0, TAU); ctx.fill(); ctx.fillStyle = C.cream; ctx.beginPath(); ctx.arc(crank[0], crank[1], cr + 10, 0, TAU); ctx.fill();
    for (let k = 0; k < 8; k++) { const a = pd + k * Math.PI / 4; ctx.fillStyle = C.spar; ctx.fillRect(crank[0] + Math.cos(a) * (cr + 16) - 7, crank[1] + Math.sin(a) * (cr + 16) - 7, 14, 14); }
    [Math.PI, 0].forEach((p0, k) => {
      const ft = [crank[0] + Math.cos(pd + p0) * cr, crank[1] + Math.sin(pd + p0) * cr];
      const dx = ft[0] - hip[0], dy = ft[1] - hip[1], d = Math.hypot(dx, dy), hh = Math.sqrt(Math.max(0, L * L - (d / 2) ** 2));
      const kx = hip[0] + dx / 2 + (dy / d) * hh, ky = hip[1] + dy / 2 - (dx / d) * hh;
      ctx.lineCap = 'round'; ctx.strokeStyle = k ? C.pants : '#334354'; ctx.lineWidth = 86; ctx.beginPath(); ctx.moveTo(hip[0], hip[1]); ctx.lineTo(kx, ky); ctx.stroke(); ctx.lineWidth = 64; ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(ft[0], ft[1]); ctx.stroke();
      ell(ctx, ft[0] + 26, ft[1] + 14, 56, 24, 0, '#2c2a2a');
    });
    circle(ctx, crank[0], crank[1], 24, C.ink);
    // speed lines
    for (let k = 0; k < 5; k++) { const u = (t * 2 + k * 0.2) % 1; ctx.globalAlpha = 1 - u; ctx.fillStyle = C.white; rr(ctx, 940 - u * 160, 820 + k * 50, 120, 14, 7); ctx.fill(); } ctx.globalAlpha = 1;
    const v = H.lerp(0.1, 0.86, EO(t, w(5, 'legs') - 0.1, w(5, 'legs') + 0.6));
    gauge(ctx, 540, 1580, 190, v, t, 'LEG POWER');
    outlined(ctx, 'LEGS!', 760, 400, 150, C.yellow);
    ctx.restore();
  };
  // 7. 1988: pedal plane rolling off a runway on Crete, cyclist pedalling, lifting off
  S.y88 = (ctx, t) => {
    sky(ctx, C.sky0, C.sky1); ctx.save(); cam(ctx, t, { a: CUT.y88, b: CUT.wing, z0: 1.0, z1: 1.06, cy: 900 });
    clouds(ctx, t, 420, 31); seaBand(ctx, t, 900, 1100, 12); village(ctx, 1000, 5);
    ctx.fillStyle = '#8c8f8c'; ctx.fillRect(-300, 1120, W + 600, 800); ctx.fillStyle = C.wash; for (let k = 0; k < 8; k++) { const x = ((k * 260 - t * 220) % 2080 + 2080) % 2080 - 300; ctx.fillRect(x, 1240, 140, 18); }
    const lift = EI(t, w(6, 'pedal') - 0.3, CUT.wing) * 200;
    pedalPlaneSide(ctx, 560, 1080 - lift, 1.25, t, { rot: -0.06 * EI(t, w(6, 'pedal') - 0.3, w(6, 'plane') + 0.4) });
    pill(ctx, '1988', 540, 330, { size: 110, bg: C.yellow, k: pop(t, w(6, '1988') - 0.15) });
    pill(ctx, 'GREEK CYCLIST', 540, 500, { size: 60, bg: C.blue, col: C.white, k: pop(t, w(6, 'greek') - 0.15) });
    ctx.restore();
  };
  // 8. WING: front view, zoom out to the full 112 ft wing; then a 31 kg weigh-in tag
  S.wing = (ctx, t) => {
    sky(ctx, C.peach0, C.peach1); ctx.save();
    const zo = EI(t, CUT.wing, w(7, '112') + 0.2);
    cam(ctx, t, { a: CUT.wing, b: CUT.map, z0: 1.0, z1: 1.03, cy: 820, base: 1.0 });
    clouds(ctx, t, 1250, 41, 'rgba(255,255,255,0.85)', 5);
    const s = H.lerp(2.2, 1.0, zo);
    ctx.save(); ctx.translate(540, 820); ctx.scale(s, s); ctx.translate(-540, -820);
    pedalPlaneFront(ctx, 540, 820 + Math.sin(t * 1.5) * 8, 1, t, 490);
    ctx.restore();
    const u = EO(t, w(7, '112') - 0.3, w(7, '112') + 0.3), yA = 640;
    ctx.strokeStyle = C.ink; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(540 - 490 * u, yA); ctx.lineTo(540 + 490 * u, yA); ctx.stroke();
    if (u > 0.98) { poly(ctx, [[50, yA], [90, yA - 24], [90, yA + 24]], C.ink); poly(ctx, [[1030, yA], [990, yA - 24], [990, yA + 24]], C.ink); }
    pill(ctx, '112 FT  ·  34 m', 540, 500, { size: 84, bg: C.yellow, k: pop(t, w(7, '112') - 0.1) });
    // weigh-in: a hanging scale dial
    const sk = pop(t, w(7, 'weighed') - 0.4);
    if (sk > 0.01) { ctx.save(); ctx.translate(540, 1560); ctx.scale(sk, sk);
      longShadow(ctx, (c) => circle(ctx, 0, 0, 170, c || C.cream), 14);
      for (let k = 0; k <= 10; k++) { const a = Math.PI * 0.8 + k / 10 * Math.PI * 1.4; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 130, Math.sin(a) * 130); ctx.lineTo(Math.cos(a) * 150, Math.sin(a) * 150); ctx.stroke(); }
      const kg = 31 * EO(t, w(7, 'weighed') - 0.1, w(7, 'kilos')), a = Math.PI * 0.8 + kg / 50 * Math.PI * 1.4;
      ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 120, Math.sin(a) * 120); ctx.stroke(); circle(ctx, 0, 0, 16, C.ink);
      text(ctx, Math.round(kg) + ' kg', 0, 80, 64, C.ink); ctx.restore(); }
    ctx.restore();
  };
  // 9. MAP: Crete to Santorini across the sea, dotted route, clock counting up
  const CRETE0 = [[60, 1210], [180, 1140], [330, 1130], [420, 1090], [520, 1110], [560, 1080], [700, 1100], [820, 1080], [960, 1110], [1060, 1100], [1060, 1200], [900, 1250], [700, 1230], [500, 1260], [300, 1250], [140, 1270]];
  const CRETE = CRETE0.map(([x, y]) => [x, y - 170]);
  S.map = (ctx, t) => {
    ctx.fillStyle = C.sea; ctx.fillRect(-400, -400, W + 800, HH + 800); ctx.save(); cam(ctx, t, { a: CUT.map, b: CUT.crash, z0: 1.0, z1: 1.06, cy: 800 });
    const r = H.rng(8); ctx.fillStyle = 'rgba(255,255,255,0.22)'; for (let i = 0; i < 40; i++) { const x = ((r() * 1300 + t * 12) % 1300) - 110, y = r() * 1700 + 100; rr(ctx, x, y, r.range(40, 90), 7, 3); ctx.fill(); }
    longShadow(ctx, (c) => poly(ctx, CRETE, c || C.sand), 14); ctx.fillStyle = C.olive; ell(ctx, 700, 1000, 160, 40, 0, C.olive); ell(ctx, 300, 1030, 120, 30, 0, C.oliveD);
    // Santorini: a ring-shaped island (caldera)
    ctx.save(); ctx.translate(640, 400); longShadow(ctx, (c) => { ctx.beginPath(); ctx.arc(0, 0, 120, -2.6, 1.9); ctx.arc(0, 0, 62, 1.9, -2.6, true); ctx.closePath(); ctx.fillStyle = c || C.sand; ctx.fill(); }, 12); circle(ctx, -20, 10, 22, C.sandD); ctx.restore();
    text(ctx, 'CRETE', 800, 1010, 64, C.oliveD); text(ctx, 'SANTORINI', 400, 300, 60, C.cream);
    // route from Heraklion north
    const A = [560, 910], B = [620, 480], u = EI(t, w(8, 'crete') - 0.3, w(8, 'hours') + 0.2);
    ctx.setLineDash([22, 18]); ctx.lineDashOffset = -t * 40; ctx.strokeStyle = C.cream; ctx.lineWidth = 12; ctx.lineCap = 'round';
    const pt = (k) => [H.lerp(A[0], B[0], k) + Math.sin(k * Math.PI) * 80, H.lerp(A[1], B[1], k)];
    ctx.beginPath(); for (let k = 0; k <= 40; k++) { const q = pt(k / 40 * u); k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); ctx.setLineDash([]);
    circle(ctx, A[0], A[1], 18, C.terra);
    const p = pt(u), p2 = pt(Math.min(1, u + 0.01)), ang = Math.atan2(p2[1] - p[1], p2[0] - p[0]);
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(ang + Math.PI / 2); // tiny plane icon seen from above
    ctx.fillStyle = C.film; ctx.fillRect(-150, -12, 300, 24); ctx.fillStyle = C.spar; ctx.fillRect(-5, -40, 10, 110); ctx.fillStyle = C.film; ctx.fillRect(-40, 60, 80, 14); circle(ctx, 0, -20, 18, C.terra); ctx.restore();
    // clock
    const hrs = 3 + 54 / 60, tt = hrs * EI(t, w(8, 'crete') - 0.3, w(8, 'hours') + 0.2), hh = Math.floor(tt), mm = Math.floor((tt - hh) * 60);
    pill(ctx, '⏱ ' + hh + ':' + String(mm).padStart(2, '0'), 300, 1480, { size: 80, bg: C.cream, sh: 12 });
    pill(ctx, '115 km', 800, 1480, { size: 72, bg: C.yellow, k: pop(t, w(8, 'santorini') - 0.2) });
    ctx.restore();
  };
  // 10. CRASH: low over the water near the beach, a gust, the tail snaps, splash a few feet short
  S.crash = (ctx, t) => {
    sky(ctx, C.sky0, C.sky1); ctx.save(); cam(ctx, t, { a: CUT.crash, b: CUT.record, z0: 1.02, z1: 1.08, cy: 960, punch: [w(9, 'snapped')] });
    clouds(ctx, t, 400, 51); seaBand(ctx, t, 1000, 1500, 15);
    // beach on the right
    ctx.fillStyle = C.sand; ctx.beginPath(); ctx.moveTo(820, 1000); ctx.quadraticCurveTo(900, 1040, 1300, 1060); ctx.lineTo(1300, 2200); ctx.lineTo(700, 2200); ctx.lineTo(760, 1500); ctx.quadraticCurveTo(740, 1200, 820, 1000); ctx.fill();
    ctx.fillStyle = C.foam; ctx.beginPath(); ctx.moveTo(820, 1000); ctx.quadraticCurveTo(735 + Math.sin(t * 3) * 10, 1250, 760, 1500); ctx.lineTo(740, 1500); ctx.quadraticCurveTo(715 + Math.sin(t * 3) * 10, 1250, 800, 1000); ctx.fill();
    // people waving on the beach
    for (let k = 0; k < 3; k++) { const bx = 900 + k * 60, by = 1160 + k * 50; ctx.fillStyle = [C.terra, C.blue, C.olive][k]; rr(ctx, bx - 16, by - 70, 32, 70, 14); ctx.fill(); circle(ctx, bx, by - 90, 18, C.skin); ctx.strokeStyle = C.skin; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx + 10, by - 60); ctx.lineTo(bx + 30, by - 100 + Math.sin(t * 9 + k) * 12); ctx.stroke(); }
    const tg = w(9, 'gust'), ts = w(9, 'tail'), tw = ts + 0.7;
    // gust lines
    const gk = ph(t, tg - 0.25, tg + 1.0);
    if (gk > 0 && gk < 1) { ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 12; ctx.lineCap = 'round'; for (let k = 0; k < 4; k++) { const x0 = -200 + gk * 900 + k * 40, y0 = 640 + k * 70; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 + 120, y0 - 40, x0 + 240, y0); ctx.arc(x0 + 240, y0 - 30, 30, Math.PI / 2, -Math.PI); ctx.stroke(); } }
    const fly = ph(t, CUT.crash - 0.3, tw), x = H.lerp(150, 560, fly), dive = EI(t, ts, tw);
    const y = H.lerp(760, 820, fly) + dive * 330, rot = 0.03 + dive * 0.5 + shake(t, tg, 0.05, 0.4) * 1;
    if (t < tw + 0.05) pedalPlaneSide(ctx, x, y, 0.8, t, { rot, tailOff: EO(t, ts - 0.05, ts + 0.8), propSpin: 1 });
    // splash + the pilot's head bobbing up, happy
    const sp = ph(t, tw, tw + 0.9);
    if (sp > 0) { for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.22, d = sp * 260, yy = 1110 - Math.sin(sp * Math.PI) * 120; ell(ctx, 590 + Math.cos(a) * d * 0.7, yy + Math.sin(a) * d * 0.4 * (1 - sp), 26 * (1 - sp * 0.5), 40 * (1 - sp * 0.5), a, C.foam); }
      ell(ctx, 590, 1110, 200 * sp + 40, 30, 0, 'rgba(255,255,255,0.7)'); }
    if (t > tw + 0.4) { const bob = Math.sin(t * 4) * 8; ell(ctx, 590, 1110, 70, 18, 0, 'rgba(255,255,255,0.6)'); circle(ctx, 590, 1090 + bob, 34, C.skin); ell(ctx, 590, 1070 + bob, 34, 16, 0, C.white); ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(590, 1098 + bob, 12, 0.2, Math.PI - 0.2); ctx.stroke(); }
    pill(ctx, 'A FEW FEET!', 700, 1600, { size: 64, bg: C.yellow, k: pop(t, w(9, 'few') - 0.15) });
    ctx.restore();
  };
  // 11. RECORD: 115 km counts up, gold ribbon, confetti
  S.record = (ctx, t) => {
    sky(ctx, '#f7e3a8', '#fff8e6'); ctx.save(); cam(ctx, t, { a: CUT.record, b: CUT.end, z0: 1.0, z1: 1.08, cy: 880, punch: [w(10, 'record')] });
    // sunburst
    ctx.save(); ctx.translate(540, 860); ctx.rotate(t * 0.15); for (let k = 0; k < 16; k++) { ctx.rotate(TAU / 16); poly(ctx, [[0, 0], [1400, -120], [1400, 120]], k % 2 ? 'rgba(255,255,255,0.35)' : 'rgba(242,182,50,0.18)'); } ctx.restore();
    // trophy
    ctx.save(); ctx.translate(540, 1000); const tb = 1 + 0.05 * Math.sin(t * 3);
    ctx.scale(tb, tb);
    longShadow(ctx, (c) => { ctx.beginPath(); ctx.moveTo(-200, -260); ctx.lineTo(200, -260); ctx.quadraticCurveTo(200, 40, 0, 80); ctx.quadraticCurveTo(-200, 40, -200, -260); ctx.fillStyle = c || C.gold; ctx.fill(); rr(ctx, -40, 70, 80, 120, 10); ctx.fill(); rr(ctx, -160, 180, 320, 70, 18); ctx.fill(); }, 18);
    ctx.strokeStyle = C.goldD; ctx.lineWidth = 26; [-1, 1].forEach((sd) => { ctx.beginPath(); ctx.arc(sd * 210, -150, 70, sd > 0 ? -Math.PI / 2 : Math.PI / 2, sd > 0 ? Math.PI / 2 : Math.PI * 1.5); ctx.stroke(); });
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; rr(ctx, -150, -230, 40, 200, 20); ctx.fill();
    // a tiny pedal plane on the trophy
    ctx.fillStyle = C.goldD; ctx.fillRect(-120, -140, 240, 14); circle(ctx, 0, -110, 26, C.goldD);
    ctx.restore();
    const km = Math.round(115 * EO(t, w(10, '115') - 0.2, w(10, 'kilometers') + 0.4));
    outlined(ctx, km + ' KM', 540, 400, 190, C.cream);
    pill(ctx, 'WORLD RECORD', 540, 1460, { size: 74, bg: C.terra, col: C.white, k: pop(t, w(10, 'world') - 0.15), rot: -0.04 });
    pill(ctx, 'SINCE 1988', 540, 1610, { size: 54, bg: C.cream, k: pop(t, w(10, 'still') - 0.15) });
    const r = H.rng(77); for (let i = 0; i < 40; i++) { const x = r() * W, sp = r.range(120, 260), y = ((r() * 1900 + (t - CUT.record) * sp) % 1900) - 50, a = t * r.range(2, 6); ctx.save(); ctx.translate(x + Math.sin(t * 2 + i) * 20, y); ctx.rotate(a); ctx.fillStyle = [C.terra, C.blue, C.olive, C.gold][i % 4]; ctx.fillRect(-12, -6, 24, 12); ctx.restore(); }
    ctx.restore();
  };
  // 12. END: split screen - flap (top) or pedal (bottom)?
  S.end = (ctx, t) => {
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 880); ctx.clip();
    sky(ctx, C.peach0, C.peach1); ctx.save(); ctx.translate(0, Math.sin(t) * 6);
    clouds(ctx, t, 300, 61, 'rgba(255,255,255,0.8)', 3); cliff(ctx, 540, 820, 800);
    wingedPerson(ctx, 540, 806, 0.4, t, { ang: 0.4 + Math.sin(t * 7) * 0.45, hop: Math.max(0, Math.sin(t * 7)) * 14, mouth: 'o', sweat: true });
    ctx.restore(); pill(ctx, 'FLAP?', 200, 240, { size: 70, bg: C.cream, k: pop(t, w(11, 'flap') - 0.15) }); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(0, 880, W, HH); ctx.clip();
    sky(ctx, C.sky0, C.sky1); seaBand(ctx, t, 1380, 1920, 70); clouds(ctx, t, 1150, 62, 'rgba(255,255,255,0.85)', 3);
    pedalPlaneSide(ctx, 540 + Math.sin(t * 0.8) * 30, 1560 + Math.sin(t * 1.3) * 14, 0.9, t, { rot: Math.sin(t * 1.1) * 0.03 });
    pill(ctx, 'PEDAL?', 860, 1060, { size: 70, bg: C.yellow, k: pop(t, w(11, 'pedal') - 0.15) }); ctx.restore();
    ctx.fillStyle = C.ink; ctx.fillRect(0, 870, W, 20);
    const ok = pop(t, w(11, 'or') - 0.2); if (ok > 0.01) { ctx.save(); ctx.translate(540, 880); ctx.scale(ok, ok); longShadow(ctx, (c) => circle(ctx, 0, 0, 90, c || C.terra), 10); text(ctx, 'OR', 0, 6, 76, C.white); ctx.restore(); }
  };

  // ---------- captions: 3-word groups, current word highlighted ----------
  const CAPS = (() => { const out = []; P.forEach((p) => { const ws = p.w, tx = p.t.replace(/[^A-Za-z0-9'\-,$ ]/g, ' ').replace(/,(?!\d)/g, ' ').split(/\s+/).filter(Boolean);
      const n = Math.min(tx.length, ws.length); let i = 0; while (i < n) { const len = Math.min(3, n - i); const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  function captions(ctx, t) {
    if (t < 1.7) return;
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.25); if (!c) return;
    const size = 88, y = 1300; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 100) / total);
    const k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, y); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04; const cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.lineJoin = 'round'; ctx.lineWidth = 18; ctx.strokeStyle = 'rgba(25,30,40,0.95)'; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.yellow : C.white; ctx.globalAlpha = on ? 1 : 0.55; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  // transitions: circle wipes and whip-pans
  const ORDER = [['hook', 0, 'circle'], ['span', CUT.span, 'circle'], ['flap', CUT.flap, 'whip'], ['bird', CUT.bird, 'circle'], ['chest', CUT.chest, 'whip'], ['legs', CUT.legs, 'circle'], ['y88', CUT.y88, 'whip'], ['wing', CUT.wing, 'circle'], ['map', CUT.map, 'whip'], ['crash', CUT.crash, 'circle'], ['record', CUT.record, 'whip'], ['end', CUT.end, 'circle']];
  const WIPE = 0.36;
  let GR = null;
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] - WIPE / 2) i++;
    const cur = ORDER[i], next = ORDER[i + 1];
    if (next && t >= next[1] - WIPE / 2) {
      const u = H.ease.inOut(ph(t, next[1] - WIPE / 2, next[1] + WIPE / 2));
      if (next[2] === 'whip') {
        ctx.save(); ctx.beginPath(); ctx.rect(-u * W, 0, W, HH); ctx.clip(); ctx.translate(-u * W, 0); S[cur[0]](ctx, t); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.rect((1 - u) * W, 0, W, HH); ctx.clip(); ctx.translate((1 - u) * W, 0); S[next[0]](ctx, t); ctx.restore();
        ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI) * 0.3; ctx.fillStyle = C.white; for (let k = 0; k < 14; k++) ctx.fillRect(0, k * 140 + 40, W, 18); ctx.restore();
      } else {
        if (u < 1) { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
        ctx.save(); ctx.beginPath(); ctx.arc(540, 900, u * 1250, 0, TAU); ctx.clip(); S[next[0]](ctx, t); ctx.restore();
        if (u > 0 && u < 1) { ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(540, 900, u * 1250, 0, TAU); ctx.stroke(); }
      }
    } else { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
    captions(ctx, t);
    H.vignette(ctx, Wd, Hd, 0.16, '30,40,50');
    if (!GR || GR.width !== Wd) { GR = H.layer(Wd, Hd); const gc = GR.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 0.03 * 255, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.min(255, Math.abs(n) * (n > 0 ? 4 : 1.2)); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GR, 0, 0);
  }

  // ---------- sound: foley on every on-screen action ----------
  function scoreSound(k) {
    const popAt = (t, f = 620, g = 0.6, p = 0, minor = true) => k.play('pop', t, { f, gain: g, pan: p, minor });
    const wipe = (t) => k.play('whoosh', t - 0.2, { dur: 0.45, gain: 0.5, top: 1800 });
    const flapS = (t, g = 0.35, minor = true) => k.play('swish', t, { dur: 0.25, gain: g, minor });
    k.noise(0, { dur: 3.6, color: 'pink', filter: 'bandpass', f: 600, gain: 0.04, a: 0.1, minor: true }); // wind on the cliff
    for (let i = 0; i < 4; i++) flapS(0.05 + i * TAU / 7, 0.4, i > 0);
    k.play('thud', w(0, 'fly') - 0.05, { f: 120, gain: 0.5 }); popAt(0.05, 560, 0.5, 0, false);
    wipe(CUT.span);
    k.play('stroke', w(1, 'wingspan') - 0.25, { gain: 0.5 }); k.play('ding', w(1, 'wingspan') + 0.15, { f: 'E6', gain: 0.25 }); popAt(w(1, 'seventykilo') - 0.15, 600, 0.5);
    wipe(CUT.flap);
    [0, 1, 2].forEach((n) => { flapS(w(2, 'flap', n) - 0.08, 0.6, false); k.play('thud', w(2, 'flap', n) + 0.12, { f: 140, gain: 0.3, minor: true }); });
    k.play('stamp', w(2, 'nothing') - 0.05, { gain: 0.8 }); k.tone(w(2, 'nothing') + 0.15, { f: [[0, 420], [0.5, 240]], type: 'triangle', dur: 0.55, gain: 0.06 });
    wipe(CUT.bird);
    for (let i = 0; i < 6; i++) flapS(CUT.bird + 0.3 + i * TAU / 5, 0.3);
    k.play('blip', CUT.bird + 0.5, { f: 1400, type: 'sine', dur: 0.12, gain: 0.12, minor: true }); // gull call-ish chirp
    k.play('riser', w(3, 'thirty') - 0.5, { dur: 0.7, gain: 0.2 }); for (let i = 0; i < 8; i++) k.play('count', w(3, 'thirty') - 0.15 + i * 0.07, { gain: 0.3, minor: true });
    k.play('ding', w(3, 'percent') + 0.35, { f: 'G5', gain: 0.25 }); popAt(w(3, 'chest') - 0.2, 520, 0.5);
    wipe(CUT.chest);
    k.play('buzz', w(4, 'chest') + 0.1, { f: 70, dur: 0.3, gain: 0.25, minor: true }); k.play('stamp', w(4, 'nowhere') - 0.08, { gain: 0.8 }); k.play('error', w(4, 'nowhere') + 0.1, { f: 'C4', gain: 0.15 });
    wipe(CUT.legs);
    k.play('impact', w(5, 'legs') - 0.05, { gain: 0.5 }); k.play('powerup', w(5, 'legs'), { gain: 0.2 });
    for (let i = 0; i < 8; i++) k.play('tick', CUT.legs + 0.2 + i * 0.28, { gain: 0.2, minor: true });
    wipe(CUT.y88);
    popAt(w(6, '1988') - 0.15, 640, 0.6, 0, false); popAt(w(6, 'greek') - 0.15, 560, 0.4);
    k.noise(w(6, 'climbed') - 0.2, { dur: 3.5, color: 'brown', filter: 'lowpass', f: 300, gain: 0.05, a: 0.4, minor: true }); // prop whirr
    for (let i = 0; i < 14; i++) k.play('tick', w(6, 'climbed') + i * 0.17, { gain: 0.12, minor: true });
    k.play('riser', w(6, 'pedal') - 0.3, { dur: 1.2, gain: 0.15 });
    wipe(CUT.wing);
    k.play('whoosh', w(7, '112') - 0.5, { dur: 0.7, gain: 0.35, top: 1200 }); k.play('stroke', w(7, '112') - 0.25, { gain: 0.5 }); popAt(w(7, '112') - 0.1, 620, 0.5, 0, false);
    for (let i = 0; i < 8; i++) k.play('count', w(7, 'weighed') - 0.05 + i * 0.1, { gain: 0.3, minor: true });
    k.play('ding', w(7, 'kilos'), { f: 'C6', gain: 0.2 });
    wipe(CUT.map);
    for (let i = 0; i < 12; i++) k.play('tick', w(8, 'crete') - 0.2 + i * 0.3, { gain: 0.25, minor: true });
    popAt(w(8, 'santorini') - 0.2, 600, 0.5); k.play('ding', w(8, 'hours') + 0.25, { f: 'E6', gain: 0.2 });
    wipe(CUT.crash);
    k.noise(w(9, 'gust') - 0.25, { dur: 1.2, color: 'pink', filter: 'bandpass', f: 900, gain: 0.12, a: 0.3, minor: false });
    k.play('impact', w(9, 'tail') - 0.03, { gain: 0.7 }); k.play('slap', w(9, 'tail') - 0.02, { gain: 0.5 });
    k.noise(w(9, 'tail') + 0.7, { dur: 0.9, color: 'white', filter: 'lowpass', f: 1800, gain: 0.25, a: 0.01 }); // splash
    k.play('thud', w(9, 'tail') + 0.7, { f: 90, gain: 0.5 }); popAt(w(9, 'few') - 0.15, 600, 0.5);
    wipe(CUT.record);
    for (let i = 0; i < 12; i++) k.play('count', w(10, '115') - 0.15 + i * 0.07, { gain: 0.3, minor: true });
    k.play('success', w(10, 'world') - 0.1, { gain: 0.35 }); k.play('sparkle', w(10, 'record'), { n: 5, gain: 0.3 });
    wipe(CUT.end);
    flapS(w(11, 'flap') - 0.1, 0.5, false); popAt(w(11, 'flap') - 0.15, 560, 0.5); popAt(w(11, 'or') - 0.2, 700, 0.5, 0, false); popAt(w(11, 'pedal') - 0.15, 640, 0.5);
    k.play('ding', w(11, 'sea') + 0.25, { f: 'G5', gain: 0.2 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W; window.VIDEO_H = HH;
})();
