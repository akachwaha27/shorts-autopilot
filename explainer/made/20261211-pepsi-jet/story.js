// ===== Flat-Vector Science (90s TV-ad palette: peach sky, mustard, teal, slate jet; no neon), vertical 1080x1920:
// "Why could you once buy a fighter jet with Pepsi?" (Leonard v. PepsiCo, S.D.N.Y. 1999) =====
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09!?$¢,')); } catch (e) { /* render anyway */ }
  // ---------- BEATS: phrases.json from the Kokoro voiceover ----------
  const P = [{"s":0.25,"e":2.52,"t":"Why could you once buy a fighter jet with Pepsi?","w":[["why",0.25],["could",0.43],["you",0.73],["once",0.91],["buy",1.15],["a",1.33],["fighter",1.39],["jet",1.8],["with",1.98],["pepsi",2.22]]},{"s":3.03,"e":7.85,"t":"In 1996, a Pepsi ad showed a teen landing a Harrier jet at school.","w":[["in",3.03],["1996",3.22],["a",3.6],["pepsi",3.7],["ad",4.17],["showed",4.36],["a",4.92],["teen",5.02],["landing",5.39],["a",6.05],["harrier",6.15],["jet",6.81],["at",7.09],["school",7.28]]},{"s":8.23,"e":10.6,"t":"Its price? Seven million Pepsi Points.","w":[["its",8.23],["price",8.46],["seven",8.84],["million",9.23],["pepsi",9.76],["points",10.14]]},{"s":10.92,"e":12.85,"t":"Drink that much Pepsi? Impossible.","w":[["drink",10.92],["that",11.26],["much",11.54],["pepsi",11.82],["impossible",12.16]]},{"s":12.99,"e":15.34,"t":"But student John Leonard read the fine print.","w":[["but",12.99],["student",13.18],["john",13.63],["leonard",13.88],["read",14.32],["the",14.58],["fine",14.77],["print",15.02]]},{"s":15.95,"e":17.49,"t":"You needed just fifteen real points.","w":[["you",15.95],["needed",16.1],["just",16.41],["fifteen",16.62],["real",16.97],["points",17.18]]},{"s":17.67,"e":19.19,"t":"The rest cost ten cents each.","w":[["the",17.67],["rest",17.87],["cost",18.13],["ten",18.4],["cents",18.59],["each",18.92]]},{"s":20.1,"e":23.82,"t":"So a thirty-three million dollar jet now cost seven hundred grand.","w":[["so",20.1],["a",20.24],["thirtythree",20.31],["million",21.06],["dollar",21.54],["jet",21.96],["now",22.16],["cost",22.37],["seven",22.65],["hundred",22.99],["grand",23.47]]},{"s":24.42,"e":26.85,"t":"He found investors and mailed Pepsi the check.","w":[["he",24.42],["found",24.54],["investors",24.86],["and",25.44],["mailed",25.63],["pepsi",26.02],["the",26.34],["check",26.53]]},{"s":27.13,"e":29.08,"t":"Pepsi sent it back. With coupons.","w":[["pepsi",27.13],["sent",27.51],["it",27.81],["back",27.96],["with",28.26],["coupons",28.56]]},{"s":29.2,"e":29.96,"t":"So he sued.","w":[["so",29.2],["he",29.39],["sued",29.58]]},{"s":30.16,"e":34.23,"t":"A judge ruled no reasonable person would believe the offer.","w":[["a",30.16],["judge",30.25],["ruled",30.66],["no",31.08],["reasonable",31.24],["person",32.07],["would",32.57],["believe",32.98],["the",33.56],["offer",33.81]]},{"s":35.02,"e":38.42,"t":"Then Pepsi changed the ad to seven hundred million points.","w":[["then",35.02],["pepsi",35.31],["changed",35.66],["the",36.15],["ad",36.37],["to",36.51],["seven",36.65],["hundred",37.0],["million",37.5],["points",37.99]]},{"s":38.52,"e":40.16,"t":"So, would you have mailed that check?","w":[["so",38.52],["would",38.63],["you",38.92],["have",39.08],["mailed",39.31],["that",39.65],["check",39.88]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.t }));
  const w = (i, word) => { const x = P[i].w.find((q) => q[0] === word); if (!x) throw new Error('no word ' + word + ' in ' + i); return x[1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = { ad: 2.8, price: 8.05, drink: 10.78, fine: 12.93, rule: 15.7, math: 19.7, check: 24.2, back: 26.98, court: 29.1, change: 34.65, end: 38.47 };

  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, end) => H.ease.back(ph(t, a, a + 0.3)) * (end == null ? 1 : 1 - ph(t, end, end + 0.25));
  const C = {
    ink: '#24303d', white: '#ffffff', cream: '#fff6e4', paper: '#fbf3df', yellow: '#ffd34d', mustard: '#e9b949', mustD: '#cf9d34',
    peach0: '#ffd9b8', peach1: '#fff1dc', teal: '#2f8f8c', tealD: '#226f6d', tealL: '#8fd0c6', coral: '#ef7a62', coralD: '#d45d47', red: '#d8443a',
    jet: '#7d90a6', jetD: '#5c6e84', jetL: '#a9bacb', canopy: '#bfe6f4', can: '#2b5db8', canD: '#1f4690', silver: '#d7dde4', silverD: '#a8b2be',
    skin: '#f1bf98', skinS: '#d99d76', hair: '#5a3a28', shirt: '#ef7a62', pants: '#34506f', wood: '#b9784a', woodD: '#94592f', woodL: '#d39a68',
    lilac0: '#d9d2f0', lilac1: '#f4effb', mint0: '#c9ecdc', mint1: '#effaf4', sky0: '#9fd3ee', sky1: '#e8f6fb', green: '#6fae5f', greenD: '#558f48',
    brick: '#c8664c', brickD: '#a9503a', gold: '#f2b632', goldD: '#cf9420', money: '#8cc37a', moneyD: '#5f9a4f',
  };
  const rr = (ctx, x, y, w_, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w_, h, r); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const ell = (ctx, x, y, rx, ry, rot, col) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const poly = (ctx, pts, col) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(40,30,30,0.14)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, wt = 700) => `${wt} ${size}px "Fredoka"`;
  const text = (ctx, s, x, y, size, col, wt = 700, align = 'center') => { ctx.save(); ctx.font = font(size, wt); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size, wt = 700) => { ctx.save(); ctx.font = font(size, wt); const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const fitText = (ctx, s, x, y, size, maxW, col, wt = 700) => { const m = measure(ctx, s, size, wt); text(ctx, s, x, y, m > maxW ? size * maxW / m : size, col, wt); };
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
    const u = EI(t, o.a, o.b); let z = 1.1 * H.lerp(o.z0 ?? 1, o.z1 ?? 1.07, u);
    (o.punch || []).forEach((tp) => { z *= 1 + 0.045 * H.ease.out(ph(t, tp - 0.05, tp + 0.2)) * (1 - 0.6 * ph(t, tp + 0.4, tp + 1.2)); });
    const cx = o.cx ?? 540, cy = o.cy ?? 860;
    const dx = H.lerp(0, o.dx || 0, u) + Math.sin(t * 0.9) * 12, dy = H.lerp(0, o.dy || 0, u) + Math.cos(t * 0.67) * 10;
    ctx.translate(cx + dx, cy + dy); ctx.rotate(Math.sin(t * 0.4) * 0.005); ctx.scale(z, z); ctx.translate(-cx, -cy);
  };
  const shake = (t, t0, amp = 16, d = 0.3) => (t > t0 && t < t0 + d ? Math.sin(t * 95) * amp * (1 - ph(t, t0, t0 + d)) : 0);
  function burst(ctx, x, y, r, col, k, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.beginPath(); for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, q = i % 2 ? r * 0.62 : r; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
  function clouds(ctx, t, y0, seed, col = 'rgba(255,255,255,0.85)') {
    const r = H.rng(seed);
    for (let i = 0; i < 5; i++) { const sp = r.range(10, 26), bx = ((r.range(0, 1400) + t * sp) % 1500) - 220, by = y0 + r.range(-120, 160), s = r.range(0.7, 1.2);
      ell(ctx, bx, by, 110 * s, 42 * s, 0, col); ell(ctx, bx - 60 * s, by + 8, 70 * s, 32 * s, 0, col); ell(ctx, bx + 40 * s, by - 26 * s, 70 * s, 46 * s, 0, col); }
  }
  function stamp(ctx, s, x, y, k, rot = -0.14, col = C.red, size = 92) {
    if (k <= 0.01) return; const sc = 1 + 1.4 * (1 - H.clamp(k)); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.globalAlpha = H.clamp(k * 1.6);
    const wd = measure(ctx, s, size) + 70; ctx.strokeStyle = col; ctx.lineWidth = 12; rr(ctx, -wd / 2, -size * 0.75, wd, size * 1.5, 20); ctx.stroke();
    text(ctx, s, 0, 6, size, col); ctx.restore();
  }

  // ---------- subjects ----------
  // A generic VTOL jump-jet in side view, nose to the right. Units ~1100 long. noz: 0 = nozzles back, 1 = straight down.
  function jet(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s * (o.flip ? -1 : 1), s);
    const noz = o.noz ?? 0, hover = o.hover ?? 0;
    if (hover > 0) { // hot air under the nozzles: wobbling translucent plumes
      [[70, 0], [-110, 1.7]].forEach(([nx, sd]) => { for (let k = 0; k < 4; k++) { const u = ((t * 2.2 + k * 0.25 + sd) % 1); ctx.globalAlpha = hover * (1 - u) * 0.45;
        ell(ctx, nx + Math.sin(t * 9 + k + sd) * 14, 110 + u * 260, 40 + u * 70, 30 + u * 34, 0, k % 2 ? '#fff4d6' : '#ffe0b0'); } });
      ctx.globalAlpha = 1;
    }
    const body = (c) => {
      // fin + tailplane
      poly(ctx, [[-340, -40], [-470, -210], [-535, -210], [-500, -35]], c || C.jetD);
      // wing (seen slightly from above)
      poly(ctx, [[140, -18], [-130, -22], [-300, 52], [-40, 44]], c || C.jetD);
      // fuselage
      ctx.beginPath(); ctx.moveTo(560, 14); ctx.quadraticCurveTo(470, -26, 330, -46); ctx.lineTo(80, -62); ctx.lineTo(-260, -48); ctx.lineTo(-520, -34); ctx.lineTo(-540, 22);
      ctx.lineTo(-300, 44); ctx.lineTo(60, 62); ctx.quadraticCurveTo(380, 58, 560, 14); ctx.closePath(); ctx.fillStyle = c || C.jet; ctx.fill();
      poly(ctx, [[-400, 4], [-560, -8], [-575, 22], [-400, 26]], c || C.jetD);
      // nozzles
      [[70, 54], [-110, 50]].forEach(([nx, ny]) => { ctx.save(); ctx.translate(nx, ny); ctx.rotate(noz * Math.PI / 2); rr(ctx, -34, -24, 92, 50, 18); ctx.fillStyle = c || C.jetD; ctx.fill(); ctx.restore(); });
    };
    if (o.noShadow) body(null); else longShadow(ctx, body, 22);
    // belly shade, nose cone, stripe
    ctx.save(); ctx.beginPath(); ctx.moveTo(560, 14); ctx.quadraticCurveTo(470, -26, 330, -46); ctx.lineTo(80, -62); ctx.lineTo(-260, -48); ctx.lineTo(-520, -34); ctx.lineTo(-540, 22); ctx.lineTo(-300, 44); ctx.lineTo(60, 62); ctx.quadraticCurveTo(380, 58, 560, 14); ctx.closePath(); ctx.clip();
    ctx.fillStyle = C.jetL; ctx.fillRect(-600, -80, 1200, 34); ctx.fillStyle = 'rgba(40,55,75,0.18)'; ctx.fillRect(-600, 26, 1200, 60);
    ctx.fillStyle = o.stripe || C.coral; ctx.fillRect(-470, -12, 300, 22);
    ctx.restore();
    ell(ctx, 545, 10, 24, 12, 0, C.jetD);
    // canopy + pilot
    ctx.save(); ctx.beginPath(); ctx.ellipse(250, -58, 120, 56, -0.05, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = C.canopy; ctx.fill(); ctx.clip();
    circle(ctx, 245, -44, 30, o.pilot || C.coral); ell(ctx, 255, -54, 26, 12, 0, '#3b4b5e');
    ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(160, -110, 40, 80); ctx.restore();
    // intake
    ctx.save(); ctx.beginPath(); ctx.ellipse(150, -2, 62, 54, 0, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fillStyle = C.jetD; ctx.fill();
    ctx.beginPath(); ctx.ellipse(158, -2, 40, 38, 0, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fillStyle = '#2f3b4b'; ctx.fill(); ctx.restore();
    text(ctx, '96', -170, -14, 46, C.cream);
    if (o.gear) { const g = o.gear; ctx.fillStyle = C.jetD; ctx.fillRect(250, 50, 16, 70 * g); ctx.fillRect(-60, 58, 16, 70 * g); circle(ctx, 258, 50 + 70 * g, 26 * g, '#2f3b4b'); circle(ctx, -52, 58 + 70 * g, 26 * g, '#2f3b4b'); }
    // little warning light blinking on the fin
    if ((t % 1.2) < 0.25) circle(ctx, -520, -205, 12, C.red);
    ctx.restore();
  }
  // a plain soda can (no brand logo), origin at its centre, ~310 tall
  function can(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    const body = (c) => { rr(ctx, -90, -140, 180, 290, 26); ctx.fillStyle = c || C.can; ctx.fill(); };
    if (o.noShadow) body(null); else longShadow(ctx, body, 18);
    ctx.save(); rr(ctx, -90, -140, 180, 290, 26); ctx.clip();
    ctx.fillStyle = C.canD; ctx.fillRect(30, -150, 70, 310);
    ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(-70, -150, 26, 310);
    ctx.fillStyle = C.white; ctx.fillRect(-100, -20, 210, 70);
    ctx.fillStyle = C.red; ctx.fillRect(-100, 50, 210, 14);
    ctx.restore();
    text(ctx, o.label || 'COLA', 0, 16, 50, C.can);
    ell(ctx, 0, -142, 88, 20, 0, C.silver); ell(ctx, 0, -146, 70, 13, 0, C.silverD); rr(ctx, -84, 136, 168, 22, 10); ctx.fillStyle = C.silverD; ctx.fill();
    rr(ctx, -12, -156, 44, 14, 7); ctx.fillStyle = C.silver; ctx.fill();
    // condensation drops slide down
    const r = H.rng(o.seed || 5); ctx.fillStyle = 'rgba(255,255,255,0.6)';
    for (let i = 0; i < 6; i++) { const dx = r.range(-70, 70), y0 = r.range(-110, 90), sp = r.range(8, 20); ell(ctx, dx, -110 + ((y0 + 110 + t * sp) % 230), 5, 8, 0, 'rgba(255,255,255,0.55)'); }
    ctx.restore();
  }
  // a flat-vector person, origin at the feet. arms: [left, right] angles from straight down (radians, + swings forward/up)
  function person(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
    const br = Math.sin(t * 2.4 + (o.seed || 0)) * 4, sway = Math.sin(t * 1.3 + (o.seed || 0)) * 0.02;
    ctx.rotate(sway);
    const skin = o.skin || C.skin, shirt = o.shirt || C.shirt, pants = o.pants || C.pants, hair = o.hair || C.hair;
    const fig = (c) => {
      rr(ctx, -62, -150, 54, 152, 22); ctx.fillStyle = c || pants; ctx.fill(); rr(ctx, 8, -150, 54, 152, 22); ctx.fill();
      rr(ctx, -84, -360 - br, 168, 230 + br, 56); ctx.fillStyle = c || shirt; ctx.fill();
      circle(ctx, 0, -450 - br, 92, c || skin);
    };
    longShadow(ctx, fig, o.sh ?? 16);
    ell(ctx, -36, -2, 46, 16, 0, '#2c2a2a'); ell(ctx, 36, -2, 46, 16, 0, '#2c2a2a');
    if (o.robe) { ctx.beginPath(); ctx.moveTo(-90, -350 - br); ctx.lineTo(90, -350 - br); ctx.lineTo(120, 0); ctx.lineTo(-120, 0); ctx.closePath(); ctx.fillStyle = o.robe; ctx.fill(); poly(ctx, [[-30, -352 - br], [30, -352 - br], [0, -290 - br]], C.white); }
    // arms
    const arm = (sx, ang, len, side) => { ctx.save(); ctx.translate(sx, -330 - br); ctx.rotate(-ang * side); ctx.lineCap = 'round'; ctx.strokeStyle = o.robe || shirt; ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, len); ctx.stroke(); circle(ctx, 0, len + 10, 26, skin); ctx.restore(); };
    const [aL, aR] = o.arms || [0.15 + Math.sin(t * 2) * 0.04, 0.15 + Math.sin(t * 2 + 1) * 0.04];
    arm(-82, aL, 150, -1); arm(82, aR, 150, 1);
    // head
    const hy = -450 - br;
    ctx.save(); ctx.beginPath(); ctx.arc(0, hy, 92, 0, TAU); ctx.clip();
    ctx.fillStyle = hair; if (o.wig) { ctx.fillStyle = '#eeeae2'; } ctx.beginPath(); ctx.ellipse(0, hy - 70, 110, 60, 0, 0, TAU); ctx.fill();
    if (o.wig) { for (let i = -1; i <= 1; i += 2) { ell(ctx, i * 84, hy + 10, 22, 50, 0, '#eeeae2'); } }
    ctx.restore();
    if (o.cap) { ctx.save(); ctx.beginPath(); ctx.ellipse(0, hy - 56, 96, 46, 0, Math.PI, TAU); ctx.fillStyle = o.cap; ctx.fill(); rr(ctx, 10, hy - 66, 120, 22, 11); ctx.fill(); ctx.restore(); }
    const lk = o.look || [0, 0];
    const blink = (((t + (o.seed || 0) * 1.7) % 3.1) < 0.13);
    const ex = lk[0] * 10, ey = lk[1] * 8;
    [-34, 34].forEach((dx) => { if (blink) { ctx.fillStyle = C.ink; ctx.fillRect(dx - 13 + ex, hy - 4 + ey, 26, 6); } else { ell(ctx, dx + ex, hy + ey, 12, o.wide ? 18 : 15, 0, C.ink); circle(ctx, dx + ex + 4, hy + ey - 5, 4, C.white); } });
    if (o.brows) { ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.lineCap = 'round'; [-1, 1].forEach((sd) => { ctx.beginPath(); ctx.moveTo(sd * 20 + ex, hy - 30 + (o.brows === 'sad' ? -sd * 0 : 0)); ctx.lineTo(sd * 50 + ex, hy - 30 + (o.brows === 'sad' ? 10 : o.brows === 'mad' ? -10 : -6) * (sd > 0 ? 1 : 1) * (o.brows === 'sad' ? 1 : 1)); ctx.stroke(); }); }
    ell(ctx, -52 + ex, hy + 30, 16, 9, 0, 'rgba(230,120,110,0.45)'); ell(ctx, 52 + ex, hy + 30, 16, 9, 0, 'rgba(230,120,110,0.45)');
    ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath();
    const m = o.mouth || 'smile';
    if (m === 'smile') ctx.arc(ex, hy + 32 + ey, 22, 0.2, Math.PI - 0.2);
    else if (m === 'sad') ctx.arc(ex, hy + 62 + ey, 22, Math.PI + 0.3, TAU - 0.3);
    else if (m === 'o') { ctx.stroke(); ell(ctx, ex, hy + 44 + ey, 14, 18 + Math.sin(t * 8) * 3, 0, C.ink); ctx.beginPath(); }
    else if (m === 'grin') { ctx.stroke(); ctx.beginPath(); ctx.arc(ex, hy + 28 + ey, 30, 0.1, Math.PI - 0.1); ctx.closePath(); ctx.fillStyle = C.ink; ctx.fill(); ctx.beginPath(); }
    else { ctx.moveTo(ex - 18, hy + 44 + ey); ctx.lineTo(ex + 18, hy + 44 + ey); }
    ctx.stroke();
    ctx.restore();
  }
  // hand position of a person's arm (for props), same geometry as person()
  const handOf = (x, y, s, ang, side, t, seed = 0, flip = false) => { const br = Math.sin(t * 2.4 + seed) * 4; const sx = (side < 0 ? -82 : 82), a = -ang * side, len = 160; const hx = sx - Math.sin(a) * len, hy = -330 - br + Math.cos(a) * len; return [x + hx * s * (flip ? -1 : 1), y + hy * s]; };
  function tv(ctx, x, y, wd, ht, t, inner) {
    ctx.save(); ctx.translate(x, y);
    longShadow(ctx, (c) => { rr(ctx, -wd / 2 - 40, -ht / 2 - 40, wd + 80, ht + 130, 40); ctx.fillStyle = c || C.woodD; ctx.fill(); }, 22);
    rr(ctx, -wd / 2 - 24, -ht / 2 - 24, wd + 48, ht + 48, 30); ctx.fillStyle = C.wood; ctx.fill();
    ctx.save(); rr(ctx, -wd / 2, -ht / 2, wd, ht, 40); ctx.clip(); ctx.translate(-wd / 2, -ht / 2); inner(wd, ht);
    ctx.fillStyle = 'rgba(0,0,0,0.06)'; for (let yy = (t * 40) % 8; yy < ht; yy += 8) ctx.fillRect(0, yy, wd, 3);
    const g = ctx.createRadialGradient(wd / 2, ht / 2, ht * 0.3, wd / 2, ht / 2, ht * 0.85); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.25)'); ctx.fillStyle = g; ctx.fillRect(0, 0, wd, ht);
    ctx.restore();
    [-1, 1].forEach((sd, i) => circle(ctx, sd * 80 + 0, ht / 2 + 62, 22, C.woodL));
    ctx.fillStyle = C.woodD; ctx.fillRect(-wd / 2 + 30, ht / 2 + 104, 30, 60); ctx.fillRect(wd / 2 - 60, ht / 2 + 104, 30, 60);
    ctx.restore();
  }
  function school(ctx, wd, ht, t) {
    sky(ctx, C.sky0, C.sky1); clouds(ctx, t, 120, 11);
    ctx.fillStyle = C.green; ctx.fillRect(0, ht * 0.72, wd, ht);
    const bx = wd * 0.12, by = ht * 0.32, bw = wd * 0.76, bh = ht * 0.42;
    ctx.fillStyle = C.brick; ctx.fillRect(bx, by, bw, bh); poly(ctx, [[bx - 20, by], [bx + bw / 2, by - 90], [bx + bw + 20, by]], C.brickD);
    circle(ctx, bx + bw / 2, by - 30, 30, C.cream); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(bx + bw / 2, by - 30); ctx.lineTo(bx + bw / 2 + Math.cos(t) * 20, by - 30 + Math.sin(t) * 20); ctx.stroke();
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { rr(ctx, bx + 40 + i * (bw - 80) / 4 + 10, by + 40 + j * 110, 70, 70, 8); ctx.fillStyle = C.canopy; ctx.fill(); }
    rr(ctx, bx + bw / 2 - 45, by + bh - 120, 90, 120, 10); ctx.fillStyle = C.woodD; ctx.fill();
    text(ctx, 'SCHOOL', bx + bw / 2, by + 10, 40, C.cream);
  }
  function catalogPage(ctx, x, y, wd, ht, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
    longShadow(ctx, (c) => { rr(ctx, -wd / 2, -ht / 2, wd, ht, 24); ctx.fillStyle = c || C.paper; ctx.fill(); }, 20);
    ctx.fillStyle = C.can; rr(ctx, -wd / 2, -ht / 2, wd, 120, [24, 24, 0, 0]); ctx.fill();
    text(ctx, o.title || 'POINTS CATALOG', 0, -ht / 2 + 62, 58, C.white);
    ctx.restore();
  }
  function priceTag(ctx, s, x, y, k, rot, o = {}) {
    if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
    const size = o.size || 84, wd = Math.min(measure(ctx, s, size) + 110, 960), h = size * 1.7;
    longShadow(ctx, (c) => { ctx.beginPath(); ctx.moveTo(-wd / 2, 0); ctx.lineTo(-wd / 2 + 50, -h / 2); ctx.lineTo(wd / 2, -h / 2); ctx.lineTo(wd / 2, h / 2); ctx.lineTo(-wd / 2 + 50, h / 2); ctx.closePath(); ctx.fillStyle = c || o.bg || C.yellow; ctx.fill(); }, 16);
    circle(ctx, -wd / 2 + 48, 0, 14, C.cream);
    fitText(ctx, s, 26, 5, size, wd - 120, o.col || C.ink);
    if (o.strike) { const u = o.strike; ctx.strokeStyle = C.red; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-wd / 2 + 70, 10); ctx.lineTo(-wd / 2 + 70 + (wd - 100) * u, -10); ctx.stroke(); }
    ctx.restore();
  }
  function check(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    longShadow(ctx, (c) => { rr(ctx, -420, -190, 840, 380, 22); ctx.fillStyle = c || '#e7f3e4'; ctx.fill(); }, 18);
    ctx.fillStyle = C.money; ctx.fillRect(-420, -190, 840, 16);
    text(ctx, 'PAY TO THE ORDER OF', -380, -120, 30, '#5f7d63', 600, 'left');
    text(ctx, 'PEPSICO', -380, -66, 58, C.ink, 700, 'left');
    rr(ctx, 120, -105, 270, 90, 14); ctx.fillStyle = C.white; ctx.fill();
    fitText(ctx, '$700,008.50', 255, -58, 54, 250, C.ink);
    ctx.fillStyle = '#9db8a0'; ctx.fillRect(-380, 20, 760, 5); ctx.fillRect(-380, 120, 330, 5); ctx.fillRect(60, 120, 330, 5);
    text(ctx, 'FOR: 1 HARRIER JET', -380, 70, 40, '#3e5a44', 600, 'left');
    // signature squiggle
    ctx.strokeStyle = C.can; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30; ctx.lineTo(80 + u * 300, 100 + Math.sin(u * 18) * 14 - u * 10); } ctx.stroke();
    ctx.restore();
  }
  function envelope(ctx, x, y, s, open = 0, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    longShadow(ctx, (c) => { rr(ctx, -260, -160, 520, 320, 18); ctx.fillStyle = c || C.cream; ctx.fill(); }, 14);
    poly(ctx, [[-260, 160], [0, 10], [260, 160]], '#efe1c3');
    const fy = H.lerp(30, -330, open); poly(ctx, [[-260, -160], [0, fy], [260, -160]], '#e6d4ae');
    ctx.restore();
  }
  function mailbox(ctx, x, y, s, t, flag = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = C.woodD; ctx.fillRect(-22, 0, 44, 330);
    longShadow(ctx, (c) => { ctx.beginPath(); ctx.moveTo(-170, 0); ctx.lineTo(-170, -150); ctx.arc(0, -150, 170, Math.PI, TAU); ctx.lineTo(170, 0); ctx.closePath(); ctx.fillStyle = c || C.teal; ctx.fill(); }, 16);
    ell(ctx, -170, -95, 24, 95, 0, C.tealD);
    ctx.save(); ctx.translate(140, -140); ctx.rotate(-flag * Math.PI / 2); ctx.fillStyle = C.red; ctx.fillRect(-8, -150, 16, 150); ctx.fillRect(-8, -150, 60, 44); ctx.restore();
    ctx.restore();
  }
  function coin(ctx, x, y, r, t, seed = 0) { const sq = Math.abs(Math.cos(t * 5 + seed)) * 0.8 + 0.2; ell(ctx, x, y, r * sq, r, 0, C.goldD); ell(ctx, x, y, r * sq * 0.78, r * 0.78, 0, C.gold); if (sq > 0.5) text(ctx, '¢', x, y + 3, r * 1.1, C.goldD); }

  // ---------- scenes ----------
  const S = {};
  // HOOK: the jet already hovers over a giant soda can at t = 0, with the hook text at full size.
  S.hook = (ctx, t) => {
    sky(ctx, C.peach0, C.peach1); clouds(ctx, t, 420, 2);
    ctx.save(); cam(ctx, t, { a: 0, b: 2.9, z0: 1.0, z1: 1.08, punch: [w(0, 'jet') - 0.05, w(0, 'pepsi')] });
    ctx.fillStyle = C.mustard; ctx.fillRect(-300, 1180, W + 600, 900); ctx.fillStyle = C.mustD; ctx.fillRect(-300, 1180, W + 600, 26);
    ell(ctx, 540, 1190, 360, 40, 0, 'rgba(60,40,20,0.18)');
    const bob = Math.sin(t * 2.3) * 14;
    can(ctx, 540, 1010, 1.95, t, { rot: Math.sin(t * 1.4) * 0.02 });
    jet(ctx, 530, 600 + bob, 0.8, t, { rot: -0.06 + Math.sin(t * 1.7) * 0.03, noz: 1, hover: 1 });
    // fizz from the can opening
    const r = H.rng(9); for (let i = 0; i < 10; i++) { const u = (t * 0.9 + r()) % 1; circle(ctx, 540 + r.range(-50, 50) + Math.sin(t * 4 + i) * 10, 730 - u * 120, 6 + r() * 6, `rgba(255,255,255,${0.7 * (1 - u)})`); }
    ctx.restore();
    const hk = 1 - ph(t, 1.45, 1.7);
    if (hk > 0) { ctx.save(); ctx.globalAlpha = hk; pill(ctx, 'A JET FOR SODA?', 540, 290, { size: 96, bg: C.yellow, rot: -0.03 + Math.sin(t * 3) * 0.01 }); ctx.restore(); }
  };
  // 1996 TV ad: a teen lands a jump-jet at school
  S.ad = (ctx, t) => {
    sky(ctx, C.tealL, '#e9f5f1');
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; for (let i = 0; i < 12; i++) ctx.fillRect(i * 100 + 20, 0, 40, HH);
    ctx.save(); cam(ctx, t, { a: CUT.ad, b: CUT.price, z0: 1.0, z1: 1.1, cy: 800, punch: [w(1, 'school')] });
    ctx.fillStyle = '#c9a77d'; ctx.fillRect(-300, 1210, W + 600, 900);
    const tL = w(1, 'landing') - 0.15, land = EI(t, tL, w(1, 'school') + 0.2);
    tv(ctx, 540, 780, 900, 700, t, (wd, ht) => {
      school(ctx, wd, ht, t);
      const jy = H.lerp(110, ht * 0.62, land), jx = H.lerp(wd * 0.9, wd * 0.5, EO(t, CUT.ad, tL + 0.3));
      if (land > 0.98) { ctx.fillStyle = 'rgba(255,240,200,0.5)'; for (let i = 0; i < 6; i++) ell(ctx, jx + (i - 2.5) * 90, ht * 0.75, 70, 24, 0, 'rgba(255,255,255,0.35)'); }
      jet(ctx, jx, jy, 0.6, t, { noz: EO(t, CUT.ad, tL), hover: EO(t, CUT.ad + 0.3, tL), gear: EO(t, tL + 0.5, tL + 1.2), rot: Math.sin(t * 3) * 0.02, pilot: C.coral });
      // papers fly from the downwash
      if (land > 0.3) { const r = H.rng(4); for (let i = 0; i < 6; i++) { const u = (t * 0.7 + r()) % 1; ctx.save(); ctx.translate(wd * 0.5 + (r() - 0.5) * 700 * u + Math.sin(t * 3 + i) * 30, ht * 0.75 - u * 400); ctx.rotate(t * 3 + i); ctx.fillStyle = C.white; ctx.fillRect(-18, -24, 36, 48); ctx.restore(); } }
    });
    ctx.restore();
    pill(ctx, '1996 TV AD', 540, 290, { k: pop(t, w(1, '1996') - 0.15), size: 78, bg: C.coral, col: C.white, rot: -0.04 });
  };
  // Its price: 7,000,000 points (counter)
  S.price = (ctx, t) => {
    sky(ctx, '#fff0c4', '#fff8e6');
    const r = H.rng(21); ctx.fillStyle = 'rgba(233,185,73,0.25)'; for (let i = 0; i < 60; i++) circle(ctx, r.range(0, W), (r.range(0, HH) + t * 20) % HH, r.range(6, 16), 'rgba(233,185,73,0.25)');
    ctx.save(); cam(ctx, t, { a: CUT.price, b: CUT.drink, z0: 1.02, z1: 1.1, punch: [w(2, 'million'), w(2, 'points')] });
    catalogPage(ctx, 540, 820, 940, 900, t, { rot: -0.02 });
    jet(ctx, 540, 720, 0.66, t, { rot: -0.05 + Math.sin(t * 2) * 0.02, noShadow: false });
    const n = Math.round(7000000 * H.ease.out(ph(t, w(2, 'seven') - 0.2, w(2, 'million') + 0.3)));
    priceTag(ctx, n.toLocaleString('en-US'), 560, 1040, pop(t, w(2, 'price') - 0.2), -0.05 + Math.sin(t * 2.5) * 0.02, { size: 110 });
    ctx.restore();
  };
  // Drinking that much: a tower of cans, then IMPOSSIBLE
  S.drink = (ctx, t) => {
    sky(ctx, C.lilac0, C.lilac1);
    ctx.save(); cam(ctx, t, { a: CUT.drink, b: CUT.fine, z0: 1.0, z1: 0.9, cy: 1000, punch: [w(3, 'impossible')] });
    ctx.fillStyle = '#b7a9d6'; ctx.fillRect(-400, 1200, W + 800, 900);
    const grow = EO(t, CUT.drink - 0.1, w(3, 'impossible'));
    const rows = 3 + Math.floor(grow * 7);
    for (let rI = 0; rI < rows; rI++) { const n = 7 - (rI % 2); for (let i = 0; i < n; i++) { const x = 540 + (i - (n - 1) / 2) * 140 + (rI % 2) * 0, y = 1130 - rI * 150; const dropIn = rI === rows - 1 ? EO(t, CUT.drink + rI * 0.15 - 0.4, CUT.drink + rI * 0.15) : 1;
      can(ctx, x, y - (1 - dropIn) * 300, 0.45, t, { seed: rI * 7 + i, noShadow: true, rot: Math.sin(t * 2 + i + rI) * 0.03 }); } }
    // the gulping kid in front
    const tilt = 0.5 + Math.sin(t * 5) * 0.05;
    person(ctx, 540, 1250, 1.05, t, { arms: [0.2, 2.5 + Math.sin(t * 5) * 0.05], mouth: t > w(3, 'impossible') ? 'o' : 'flat', wide: t > w(3, 'impossible'), cap: C.coral, seed: 2, look: [0.3, -0.4] });
    const [hx, hy] = handOf(540, 1250, 1.05, 2.5 + Math.sin(t * 5) * 0.05, 1, t, 2);
    can(ctx, hx - 20, hy - 30, 0.42, t, { rot: -2.2 + Math.sin(t * 5) * 0.05, noShadow: true });
    // gulp counter rings
    for (let i = 0; i < 3; i++) { const u = (t * 1.6 + i / 3) % 1; ctx.strokeStyle = `rgba(255,255,255,${0.7 * (1 - u)})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(540, 580, 60 + u * 120, 0, TAU); ctx.stroke(); }
    ctx.restore();
    stamp(ctx, 'IMPOSSIBLE', 540, 330, EO(t, w(3, 'impossible') - 0.08, w(3, 'impossible') + 0.12), -0.12, C.red, 110);
  };
  // The fine print: a magnifier reveals the rule
  S.fine = (ctx, t) => {
    sky(ctx, '#f7e2c6', '#fbefdc');
    ctx.save(); cam(ctx, t, { a: CUT.fine, b: CUT.rule, z0: 1.0, z1: 1.12, cy: 900, dx: -20, punch: [w(4, 'fine')] });
    ctx.fillStyle = C.wood; ctx.fillRect(-300, 1150, W + 600, 900); ctx.fillStyle = C.woodL; ctx.fillRect(-300, 1150, W + 600, 20);
    catalogPage(ctx, 600, 640, 820, 780, t, { rot: 0.03 });
    ctx.save(); ctx.translate(600, 640); ctx.rotate(0.03);
    jet(ctx, 0, -110, 0.45, t, { noShadow: true });
    priceTag(ctx, '7,000,000 PTS', 40, 120, 1, -0.04, { size: 64 });
    ctx.fillStyle = '#b8ad97'; for (let i = 0; i < 4; i++) ctx.fillRect(-340, 250 + i * 26, 680 - (i === 3) * 300, 9);
    ctx.restore();
    // student with a magnifying glass
    const tm = w(4, 'read') - 0.3, sweep = EI(t, tm, w(4, 'print') + 0.3);
    const gx = H.lerp(320, 700, sweep), gy = 905 + Math.sin(t * 2) * 8;
    person(ctx, 240, 1520, 1.2, t, { arms: [0.1, 2.2], look: [0.8, -0.6], mouth: t > w(4, 'print') ? 'grin' : 'flat', brows: 'up', seed: 1, hair: '#3b2a20', shirt: C.teal });
    // magnifier
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = C.woodD; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(gx - 120, gy + 140); ctx.lineTo(gx - 220, gy + 260); ctx.stroke();
    ctx.beginPath(); ctx.arc(gx, gy, 170, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fill(); ctx.save(); ctx.clip();
    ctx.translate(gx, gy); ctx.fillStyle = C.ink; const rv = EO(t, w(4, 'fine') - 0.2, w(4, 'print') + 0.1); ctx.globalAlpha = 0.25 + 0.75 * rv; text(ctx, 'ONLY 15 PTS', 0, -36, 50, C.ink); text(ctx, '+ 10¢ EACH', 0, 34, 50, C.coralD); ctx.globalAlpha = 1;
    ctx.restore(); ctx.strokeStyle = C.ink; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(gx, gy, 170, 0, TAU); ctx.stroke(); ctx.restore();
    ctx.restore();
  };
  // 15 real points + 10 cents each
  S.rule = (ctx, t) => {
    sky(ctx, C.mint0, C.mint1);
    ctx.save(); cam(ctx, t, { a: CUT.rule, b: CUT.math, z0: 1.0, z1: 1.08, punch: [w(5, 'fifteen'), w(6, 'ten')] });
    // 15 cans in 3 rows that pop in on "fifteen"
    const t15 = w(5, 'fifteen') - 0.35;
    for (let i = 0; i < 15; i++) { const row = Math.floor(i / 5), col = i % 5; const k = pop(t, t15 + i * 0.045);
      if (k <= 0) continue; ctx.save(); ctx.translate(220 + col * 160, 520 + row * 160); ctx.scale(k, k); can(ctx, 0, 0, 0.44, t, { seed: i, noShadow: true, rot: Math.sin(t * 2 + i) * 0.05 }); ctx.restore(); }
    const cnt = Math.min(15, Math.max(0, Math.floor((t - t15) / 0.045) + 1));
    if (cnt > 0) text(ctx, cnt + ' REAL POINTS', 540, 410, 92, C.tealD);
    // coins pour into a jar on "ten cents"
    const tc = w(6, 'ten') - 0.4, jarK = pop(t, w(6, 'rest') - 0.2);
    if (jarK > 0) {
      ctx.save(); ctx.translate(540, 1110); ctx.scale(jarK * 0.85, jarK * 0.85);
      longShadow(ctx, (c) => { rr(ctx, -200, -150, 400, 300, 50); ctx.fillStyle = c || 'rgba(220,240,250,0.85)'; ctx.fill(); }, 14);
      const fill = EO(t, tc, tc + 2.2); rr(ctx, -186, 140 - 270 * fill, 372, 270 * fill, 40); ctx.fillStyle = C.gold; ctx.fill();
      rr(ctx, -150, -185, 300, 50, 14); ctx.fillStyle = C.coral; ctx.fill();
      text(ctx, '10¢ EACH', 0, 20, 74, C.ink);
      ctx.restore();
      const r = H.rng(33); for (let i = 0; i < 14; i++) { const t0 = tc + i * 0.12, u = ph(t, t0, t0 + 0.55); if (u <= 0 || u >= 1) continue; coin(ctx, 540 + r.range(-140, 140), H.lerp(-40, 1050, H.ease.in(u)), 40, t, i); }
    }
    ctx.restore();
  };
  // The math: $33M tag crossed out, $700,000 stamped
  S.math = (ctx, t) => {
    sky(ctx, C.sky0, C.sky1); clouds(ctx, t, 300, 7);
    ctx.save(); cam(ctx, t, { a: CUT.math, b: CUT.check, z0: 1.0, z1: 1.1, cy: 820, punch: [w(7, 'thirtythree'), w(7, 'grand')] });
    ctx.fillStyle = '#8e9aa6'; ctx.fillRect(-300, 1060, W + 600, 900); ctx.fillStyle = C.white; for (let i = 0; i < 8; i++) ctx.fillRect(((i * 220 - t * 160) % 1760) - 300, 1150, 120, 18);
    jet(ctx, 520, 800 + Math.sin(t * 2) * 8, 0.85, t, { gear: 1, rot: 0.02, noz: 0 });
    const tStrike = w(7, 'now') - 0.1, tNew = w(7, 'seven') - 0.2;
    priceTag(ctx, '$33,000,000', 540, 520, pop(t, w(7, 'thirtythree') - 0.15), -0.06 + Math.sin(t * 2) * 0.02, { size: 108, strike: EO(t, tStrike, tStrike + 0.3) });
    const nk = pop(t, tNew);
    if (nk > 0) priceTag(ctx, '$700,000', 600, 1120, nk, 0.05 + Math.sin(t * 2.6) * 0.02, { size: 120, bg: C.money });
    ctx.restore();
    if (t > w(7, 'grand') - 0.1) pill(ctx, '98% OFF', 540, 300, { k: pop(t, w(7, 'grand') - 0.1), size: 70, bg: C.red, col: C.white, rot: 0.08 });
  };
  // Investors, the check, into the mailbox
  S.check = (ctx, t) => {
    sky(ctx, '#ffe6cf', '#fff6ea');
    ctx.save(); cam(ctx, t, { a: CUT.check, b: CUT.back, z0: 1.0, z1: 1.06, punch: [w(8, 'check')] });
    ctx.fillStyle = C.greenD; ctx.fillRect(-300, 1220, W + 600, 900);
    const tMail = w(8, 'mailed') - 0.15, fly = EI(t, tMail, w(8, 'check') + 0.15);
    mailbox(ctx, 860, 1000, 0.95, t, EO(t, w(8, 'check'), w(8, 'check') + 0.3));
    text(ctx, 'PEPSICO', 860, 820, 40, C.cream);
    // investors' money bags drop onto the check
    const tInv = w(8, 'investors') - 0.25;
    if (fly < 0.35) {
      const sc = H.lerp(1.0, 0.35, ph(fly, 0, 0.35));
      check(ctx, H.lerp(520, 860, fly), H.lerp(620, 880, fly), sc, t, { rot: -0.05 + Math.sin(t * 2) * 0.02 + fly * 1.5 });
      for (let i = 0; i < 4; i++) { const k = EO(t, tInv + i * 0.12, tInv + i * 0.12 + 0.3); if (k <= 0 || fly > 0.05) continue; const bx = 220 + i * 210, by = H.lerp(-100, 940, H.ease.in(k));
        ctx.save(); ctx.translate(bx, by); ctx.rotate(Math.sin(t * 3 + i) * 0.1); ell(ctx, 0, 0, 80, 70, 0, C.moneyD); ell(ctx, 0, -66, 34, 18, 0, C.money); text(ctx, '$', 0, 8, 80, C.cream); ctx.restore(); }
    } else { envelope(ctx, H.lerp(620, 770, ph(fly, 0.35, 1)), H.lerp(800, 900, ph(fly, 0.35, 1)), H.lerp(0.6, 0.12, ph(fly, 0.35, 1)), 0, fly * 0.6); }
    person(ctx, 210, 1420, 1.0, t, { arms: [0.2, fly > 0.3 ? 1.8 : 1.0], look: [1, -0.2], mouth: 'grin', seed: 1, hair: '#3b2a20', shirt: C.teal });
    ctx.restore();
    pill(ctx, '$700,008.50', 540, 300, { k: pop(t, w(8, 'mailed') - 0.15), size: 80, bg: C.money, col: C.ink });
  };
  // Sent back, with coupons
  S.back = (ctx, t) => {
    sky(ctx, '#d6e4ee', '#eef4f8');
    ctx.save(); cam(ctx, t, { a: CUT.back, b: CUT.court, z0: 1.05, z1: 1.0, punch: [w(9, 'back'), w(9, 'coupons')] });
    ctx.fillStyle = C.green; ctx.fillRect(-300, 1220, W + 600, 900);
    const tB = w(9, 'sent') - 0.2, fly = EO(t, tB, w(9, 'back') + 0.1), open = EO(t, w(9, 'coupons') - 0.4, w(9, 'coupons'));
    mailbox(ctx, 860, 1000, 0.95, t, 0);
    envelope(ctx, H.lerp(860, 520, fly), H.lerp(860, 600, fly) - Math.sin(fly * Math.PI) * 160, H.lerp(0.25, 1.1, fly), open, (1 - fly) * 1.2);
    // coupons fountain out
    const r = H.rng(51); for (let i = 0; i < 9; i++) { const u = ph(t, w(9, 'coupons') - 0.3 + i * 0.05, w(9, 'coupons') + 1.4 + i * 0.05); if (u <= 0) continue;
      const vx = r.range(-520, 520), x = 520 + vx * u, y = 520 - 700 * u + 900 * u * u; ctx.save(); ctx.translate(x, y); ctx.rotate(r.range(-1, 1) + u * 4 * (i % 2 ? 1 : -1));
      longShadow(ctx, (c) => { rr(ctx, -110, -56, 220, 112, 10); ctx.fillStyle = c || C.yellow; ctx.fill(); }, 8); ctx.setLineDash([12, 10]); ctx.strokeStyle = C.mustD; ctx.lineWidth = 5; rr(ctx, -96, -44, 192, 88, 8); ctx.stroke(); ctx.setLineDash([]); text(ctx, 'COUPON', 0, 4, 40, C.coralD); ctx.restore(); }
    // returned check visible in the envelope mouth
    person(ctx, 230, 1440, 1.0, t, { arms: [0.2, 0.3], look: [1, -0.5], mouth: t > w(9, 'coupons') ? 'sad' : 'o', brows: 'sad', seed: 1, hair: '#3b2a20', shirt: C.teal });
    ctx.restore();
    stamp(ctx, 'RETURNED', 600, 330, EO(t, w(9, 'back') - 0.1, w(9, 'back') + 0.1), -0.1, C.red, 96);
  };
  // So he sued, a judge ruled
  S.court = (ctx, t) => {
    sky(ctx, '#e9d6c0', '#f4e8da');
    ctx.fillStyle = 'rgba(148,89,47,0.25)'; for (let i = 0; i < 9; i++) ctx.fillRect(i * 130, 0, 60, HH);
    ctx.save(); cam(ctx, t, { a: CUT.court, b: CUT.change, z0: 1.0, z1: 1.12, cy: 700, punch: [w(10, 'sued'), w(11, 'ruled')] });
    // seal on the wall: scales
    circle(ctx, 540, 330, 120, C.woodL); circle(ctx, 540, 330, 96, C.cream); ctx.strokeStyle = C.woodD; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(540, 270); ctx.lineTo(540, 390); ctx.moveTo(480, 290 + Math.sin(t * 1.5) * 8); ctx.lineTo(600, 290 - Math.sin(t * 1.5) * 8); ctx.stroke();
    // judge
    const tR = w(11, 'ruled') - 0.08;
    person(ctx, 540, 1080, 1.1, t, { robe: '#2c2f3a', wig: false, hair: '#6b6f78', arms: [0.2, t > tR - 0.4 && t < tR + 0.3 ? 2.6 - 1.4 * EO(t, tR - 0.25, tR) : 1.4], mouth: 'flat', brows: 'mad', seed: 3, look: [0, 0.2] });
    // bench in front of the judge
    longShadow(ctx, (c) => { rr(ctx, 120, 880, 840, 300, 20); ctx.fillStyle = c || C.wood; ctx.fill(); }, 18);
    ctx.fillStyle = C.woodD; ctx.fillRect(120, 880, 840, 30); rr(ctx, 360, 960, 360, 120, 14); ctx.fillStyle = C.woodL; ctx.fill(); text(ctx, 'COURT', 540, 1024, 58, C.woodD);
    // gavel
    const ga = t > tR - 0.4 && t < tR + 0.3 ? H.lerp(-1.1, 0, EO(t, tR - 0.25, tR)) : -0.6;
    ctx.save(); ctx.translate(760, 870); ctx.rotate(ga); ctx.fillStyle = C.woodD; ctx.fillRect(-10, -150, 20, 150); rr(ctx, -60, -190, 120, 60, 16); ctx.fillStyle = C.wood; ctx.fill(); ctx.restore();
    burst(ctx, 700, 880, 90, C.yellow, pop(t, tR, tR + 0.4));
    // the student with his ad cut-out
    ctx.restore();
    pill(ctx, '"NO REASONABLE PERSON..."', 540, 1130, { k: pop(t, w(11, 'reasonable') - 0.25), size: 62, bg: C.cream, rot: -0.02 });
    pill(ctx, 'NOT A REAL OFFER', 540, 300, { k: pop(t, w(11, 'offer') - 0.2), size: 80, bg: C.red, col: C.white, rot: 0.03 });
    pill(ctx, 'HE SUED', 540, 300, { k: pop(t, w(10, 'sued') - 0.15, w(11, 'offer') - 0.4), size: 84, bg: C.yellow });
  };
  // Pepsi changed the ad: 700,000,000 points
  S.change = (ctx, t) => {
    sky(ctx, '#3f5f73', '#7a97a6');
    ctx.save(); cam(ctx, t, { a: CUT.change, b: CUT.end, z0: 1.0, z1: 1.1, cy: 800, punch: [w(12, 'million'), w(12, 'points')] });
    ctx.fillStyle = '#5b4a3e'; ctx.fillRect(-300, 1210, W + 600, 900);
    tv(ctx, 540, 780, 900, 700, t, (wd, ht) => {
      school(ctx, wd, ht, t);
      jet(ctx, wd * 0.5, ht * 0.5 + Math.sin(t * 2.2) * 10, 0.55, t, { noz: 1, hover: 1, rot: -0.04 });
      const u = EO(t, w(12, 'seven') - 0.25, w(12, 'million') + 0.1);
      const zeros = '0'.repeat(6 + Math.round(u * 2)) ; const n = Number('7' + zeros);
      priceTag(ctx, n.toLocaleString('en-US') + ' PTS', wd * 0.5, ht * 0.83, 1, -0.03, { size: 72 });
    });
    ctx.restore();
    pill(ctx, 'NEW AD', 540, 300, { k: pop(t, w(12, 'changed') - 0.15, w(12, 'points') - 0.35), size: 80, bg: C.coral, col: C.white, rot: -0.04 });
    stamp(ctx, 'JUST KIDDING', 540, 320, EO(t, w(12, 'points') - 0.1, w(12, 'points') + 0.12), -0.1, C.yellow, 96);
  };
  // End: would you mail it? loops to the hook (jet over the can)
  S.end = (ctx, t) => {
    sky(ctx, '#ffc9a8', '#fff0dd'); clouds(ctx, t, 380, 5);
    ctx.save(); cam(ctx, t, { a: CUT.end, b: DURATION, z0: 1.08, z1: 1.0 });
    ctx.fillStyle = C.mustard; ctx.fillRect(-300, 1180, W + 600, 900); ctx.fillStyle = C.mustD; ctx.fillRect(-300, 1180, W + 600, 26);
    const u = (t - CUT.end) / 3.0;
    jet(ctx, H.lerp(1300, 600, EO(t, CUT.end, CUT.end + 1.3)), 520 + Math.sin(t * 2) * 12, 0.62, t, { noz: 1, hover: 1, rot: -0.08 });
    can(ctx, 760, 1010, 1.05, t, { rot: 0.04 });
    person(ctx, 300, 1450, 1.0, t, { arms: [0.2, 1.5], look: [0.2, 0.3], mouth: 'smile', seed: 1, hair: '#3b2a20', shirt: C.teal });
    const [hx, hy] = handOf(300, 1450, 1.0, 1.5, 1, t, 1);
    check(ctx, hx + 110, hy - 40, 0.36, t, { rot: -0.2 + Math.sin(t * 3) * 0.04 });
    ctx.restore();
    pill(ctx, 'WOULD YOU MAIL IT?', 540, 300, { k: pop(t, w(13, 'would') - 0.15), size: 80, bg: C.yellow, rot: -0.03 + Math.sin(t * 3) * 0.01 });
  };

  // ---------- captions (word-synced, yellow on the current word) ----------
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
      ctx.lineJoin = 'round'; ctx.lineWidth = 18; ctx.strokeStyle = 'rgba(25,25,35,0.95)'; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.yellow : C.white; ctx.globalAlpha = on ? 1 : 0.55; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  // transitions: circle wipes and whip-pans
  const ORDER = [['hook', 0, 'circle'], ['ad', CUT.ad, 'circle'], ['price', CUT.price, 'whip'], ['drink', CUT.drink, 'circle'], ['fine', CUT.fine, 'whip'], ['rule', CUT.rule, 'circle'], ['math', CUT.math, 'whip'], ['check', CUT.check, 'circle'], ['back', CUT.back, 'whip'], ['court', CUT.court, 'circle'], ['change', CUT.change, 'whip'], ['end', CUT.end, 'circle']];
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
        ctx.save(); ctx.beginPath(); ctx.arc(540, 860, u * 1250, 0, TAU); ctx.clip(); S[next[0]](ctx, t); ctx.restore();
        if (u > 0 && u < 1) { ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(540, 860, u * 1250, 0, TAU); ctx.stroke(); }
      }
    } else { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
    captions(ctx, t);
    H.vignette(ctx, Wd, Hd, 0.16, '40,30,30');
    if (!GR || GR.width !== Wd) { GR = H.layer(Wd, Hd); const gc = GR.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 0.03 * 255, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.min(255, Math.abs(n) * (n > 0 ? 4 : 1.2)); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GR, 0, 0);
  }

  // ---------- sound: foley on every on-screen action ----------
  function scoreSound(k) {
    const popAt = (t, f = 620, g = 0.6, p = 0, minor = true) => k.play('pop', t, { f, gain: g, pan: p, minor });
    const wipe = (t) => k.play('whoosh', t - 0.2, { dur: 0.45, gain: 0.5, top: 1800 });
    const jetHum = (t0, d, g = 0.05) => k.noise(t0, { dur: d, color: 'brown', filter: 'lowpass', f: 520, gain: g, a: 0.2, minor: true });
    jetHum(0, 2.9, 0.07); k.tone(0, { f: 92, type: 'sawtooth', dur: 2.8, gain: 0.025, filter: 'lowpass', f2: 400, minor: true });
    for (let i = 0; i < 6; i++) k.play('blip', 0.15 + i * 0.3, { f: 900 + i * 60, type: 'sine', dur: 0.04, gain: 0.08, minor: true }); // fizz
    k.play('impact', w(0, 'jet') - 0.05, { gain: 0.45 }); popAt(0.05, 560, 0.5, 0, false);
    wipe(CUT.ad);
    k.play('click', w(1, '1996') - 0.15, { gain: 0.6 }); k.play('buzz', CUT.ad + 0.05, { f: 60, dur: 0.25, gain: 0.3, minor: true }); popAt(w(1, '1996') - 0.12, 640, 0.6, 0, false);
    jetHum(w(1, 'landing') - 0.3, 2.4, 0.08); k.play('riser', w(1, 'landing') - 0.2, { dur: 1.2, gain: 0.2 });
    k.play('thud', w(1, 'school') - 0.05, { f: 110, gain: 0.6 }); k.play('paper', w(1, 'school'), { dur: 0.6, gain: 0.4, minor: true });
    wipe(CUT.price);
    popAt(w(2, 'price') - 0.2, 600, 0.6, 0, false);
    for (let i = 0; i < 14; i++) k.play('count', w(2, 'seven') - 0.2 + i * 0.09, { gain: 0.35, minor: true });
    k.play('ding', w(2, 'million') + 0.3, { f: 'E6', gain: 0.3 }); popAt(w(2, 'pepsi') - 0.15, 500, 0.5);
    wipe(CUT.drink);
    for (let i = 0; i < 6; i++) k.play('blip', CUT.drink + 0.1 + i * 0.32, { f: 260 + (i % 2) * 60, type: 'sine', dur: 0.08, gain: 0.25, minor: true }); // gulps
    for (let i = 0; i < 7; i++) k.play('tock', CUT.drink + i * 0.18, { f: 900, gain: 0.15, minor: true }); // cans stacking
    k.play('stamp', w(3, 'impossible') - 0.05, { gain: 0.9 }); k.play('error', w(3, 'impossible') + 0.1, { f: 'C4', gain: 0.15 });
    wipe(CUT.fine);
    k.play('swish', w(4, 'read') - 0.3, { dur: 0.5, gain: 0.3, pan: 0.3 }); popAt(w(4, 'john') - 0.15, 600, 0.5);
    k.play('sparkle', w(4, 'print') + 0.05, { n: 4, gain: 0.3 });
    wipe(CUT.rule);
    for (let i = 0; i < 15; i++) k.play('pop', w(5, 'fifteen') - 0.35 + i * 0.045, { f: 500 + i * 25, gain: 0.25, minor: true });
    k.play('ding', w(5, 'points'), { f: 'G5', gain: 0.2 }); popAt(w(6, 'rest') - 0.2, 480, 0.5);
    for (let i = 0; i < 14; i++) k.play('coin', w(6, 'ten') - 0.4 + i * 0.12 + 0.5, { gain: 0.25, minor: true });
    wipe(CUT.math);
    popAt(w(7, 'thirtythree') - 0.15, 620, 0.6, 0, false); k.play('stroke', w(7, 'now') - 0.1, { gain: 0.6 });
    k.play('stamp', w(7, 'seven') - 0.15, { gain: 0.7 }); k.play('success', w(7, 'grand'), { gain: 0.3 });
    wipe(CUT.check);
    for (let i = 0; i < 4; i++) k.play('thud', w(8, 'investors') - 0.25 + i * 0.12 + 0.3, { f: 150, gain: 0.35, minor: true });
    k.play('paper', w(8, 'mailed') - 0.1, { dur: 0.4, gain: 0.5 }); k.play('swish', w(8, 'pepsi') - 0.1, { dur: 0.4, gain: 0.4, pan: 0.5 });
    k.play('click', w(8, 'check') + 0.05, { gain: 0.6, pan: 0.5 }); popAt(w(8, 'mailed') - 0.15, 520, 0.5);
    wipe(CUT.back);
    k.play('whoosh', w(9, 'sent') - 0.2, { dur: 0.6, gain: 0.4, top: 2400 }); k.play('stamp', w(9, 'back') - 0.08, { gain: 0.8 });
    k.play('paper', w(9, 'coupons') - 0.3, { dur: 0.9, gain: 0.5 }); k.tone(w(9, 'coupons') + 0.2, { f: [[0, 520], [0.5, 300]], type: 'triangle', dur: 0.55, gain: 0.06 }); // sad slide
    wipe(CUT.court);
    popAt(w(10, 'sued') - 0.15, 560, 0.6, 0, false);
    k.play('impact', w(11, 'ruled') - 0.08, { gain: 0.9 }); k.play('slap', w(11, 'ruled') - 0.07, { gain: 0.6 });
    popAt(w(11, 'reasonable') - 0.25, 600, 0.5); k.play('stamp', w(11, 'offer') - 0.2, { gain: 0.6 });
    wipe(CUT.change);
    k.play('click', CUT.change + 0.1, { gain: 0.5 }); popAt(w(12, 'changed') - 0.15, 620, 0.5);
    for (let i = 0; i < 10; i++) k.play('count', w(12, 'seven') - 0.25 + i * 0.12, { gain: 0.35, minor: true });
    k.play('stamp', w(12, 'points') - 0.1, { gain: 0.8 }); k.play('bell', w(12, 'points') + 0.1, { f: 'C6', gain: 0.15 });
    wipe(CUT.end);
    jetHum(CUT.end, 2.6, 0.07); k.play('whoosh', CUT.end + 0.1, { dur: 1.2, gain: 0.35, top: 1400 });
    popAt(w(13, 'would') - 0.15, 600, 0.6, 0, false); k.play('ding', w(13, 'check') + 0.2, { f: 'G5', gain: 0.2 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W; window.VIDEO_H = HH;
})();
