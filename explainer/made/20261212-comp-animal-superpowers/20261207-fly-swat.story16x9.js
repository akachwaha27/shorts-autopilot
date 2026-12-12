// ===== Flat-Vector Science (warm kitchen palette: mint, butter, peach, coral; no neon), re-laid out natively for 16:9 1920x1080:
// "Why do you always miss the fly?" (Card & Dickinson 2008, Caltech; Healy et al. 2013, Trinity College Dublin) =====
(function () {
  const W = 1920, HH = 1080, TAU = Math.PI * 2, TX = 1480; // wide frame; text column centred on TX
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09!?')); } catch (e) { /* render anyway */ }
  // ---------- BEATS: phrases.json from the Kokoro voiceover ----------
  const P = [{"s":0.25,"e":1.69,"t":"Why do you always miss the fly?","w":[["why",0.25],["do",0.43],["you",0.55],["always",0.73],["miss",1.09],["the",1.33],["fly",1.51]]},{"s":2.24,"e":4.09,"t":"It sees your swat in slow motion.","w":[["it",2.24],["sees",2.39],["your",2.67],["swat",2.96],["in",3.24],["slow",3.38],["motion",3.67]]},{"s":4.78,"e":8.04,"t":"Its eyes take in flicker up to four times faster than yours.","w":[["its",4.78],["eyes",4.98],["take",5.25],["in",5.53],["flicker",5.66],["up",6.14],["to",6.27],["four",6.41],["times",6.68],["faster",7.02],["than",7.43],["yours",7.7]]},{"s":8.16,"e":9.6,"t":"So your lightning-fast hand?","w":[["so",8.16],["your",8.28],["lightningfast",8.54],["hand",9.35]]},{"s":10.39,"e":11.59,"t":"Basically a sloth.","w":[["basically",10.39],["a",11.11],["sloth",11.19]]},{"s":11.68,"e":13.25,"t":"And the fly's already got a plan.","w":[["and",11.68],["the",11.87],["flys",12.06],["already",12.31],["got",12.75],["a",12.94],["plan",13.0]]},{"s":13.4,"e":15.84,"t":"Caltech filmed flies with high-speed cameras.","w":[["caltech",13.4],["filmed",13.85],["flies",14.23],["with",14.56],["highspeed",14.81],["cameras",15.39]]},{"s":16.73,"e":19.3,"t":"In about a tenth of a second, a fly spots the swatter,","w":[["in",16.73],["about",16.86],["a",17.17],["tenth",17.23],["of",17.55],["a",17.67],["second",17.73],["a",18.11],["fly",18.17],["spots",18.36],["the",18.68],["swatter",18.86]]},{"s":19.65,"e":20.46,"t":"shifts its legs,","w":[["shifts",19.65],["its",20.03],["legs",20.21]]},{"s":20.61,"e":20.94,"t":"leans away,","w":[["leans",20.61],["away",20.79]]},{"s":20.94,"e":22.41,"t":"and launches the other way.","w":[["and",20.94],["launches",21.14],["the",21.67],["other",21.87],["way",22.21]]},{"s":22.53,"e":24.05,"t":"Before your hand even lands.","w":[["before",22.53],["your",22.92],["hand",23.19],["even",23.45],["lands",23.72]]},{"s":24.14,"e":25.13,"t":"So what's the trick?","w":[["so",24.14],["whats",24.27],["the",24.6],["trick",24.8]]},{"s":25.58,"e":26.74,"t":"Don't aim at the fly.","w":[["dont",25.58],["aim",25.89],["at",26.12],["the",26.27],["fly",26.51]]},{"s":27.22,"e":28.15,"t":"Aim a little ahead of it,","w":[["aim",27.22],["a",27.37],["little",27.42],["ahead",27.71],["of",27.96],["it",28.06]]},{"s":28.38,"e":29.67,"t":"right where it's about to jump.","w":[["right",28.38],["where",28.65],["its",28.92],["about",29.08],["to",29.35],["jump",29.45]]},{"s":29.83,"e":31.09,"t":"Or just open a window.","w":[["or",29.83],["just",29.98],["open",30.28],["a",30.57],["window",30.65]]},{"s":32.0,"e":32.77,"t":"Seriously.","w":[["seriously",32.0]]},{"s":32.92,"e":35.33,"t":"So be honest, how many swings does it take you?","w":[["so",32.92],["be",33.05],["honest",33.18],["how",33.59],["many",33.79],["swings",34.05],["does",34.46],["it",34.72],["take",34.86],["you",35.13]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.t }));
  const w = (i, word) => { const x = P[i].w.find((q) => q[0] === word); if (!x) throw new Error('no word ' + word + ' in ' + i); return x[1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = { eyes: 4.43, sloth: 8.1, plan: 11.63, lab: 13.32, tenth: 16.28, lands: 22.47, trick: 24.09, window: 29.75, end: 32.85 };

  // ---------- helpers ----------
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, end) => H.ease.back(ph(t, a, a + 0.3)) * (end == null ? 1 : 1 - ph(t, end, end + 0.25));
  const bump = (t, t0) => (t > t0 && t < t0 + 0.35 ? 1 + 0.14 * Math.sin(ph(t, t0, t0 + 0.35) * Math.PI) : 1);
  const C = {
    ink: '#24303a', white: '#ffffff', cream: '#fff6e4', yellow: '#ffd84a', coral: '#ec6a52', coralD: '#c84f3b', coralL: '#f59a84',
    mint: '#bfe6d6', mint2: '#9fd3bf', teal: '#3f8f86', butter: '#f2c36b', wood: '#e3a95f', woodD: '#c98b45', peach: '#f8d6b6', peach2: '#efb98f',
    lilac: '#ddd6f0', lilac2: '#bdb2df', navy: '#2e4a6e', navy2: '#3d5d86', green: '#5fb06b', red: '#d9473a', skin: '#f2b88f', skinS: '#dc9b72',
    flyBody: '#3e4757', flyBody2: '#58637a', flyAb: '#525d70', eye: '#b8312b', eyeL: '#d9493d', eyeD: '#8e2420', leg: '#2a303b', wing: '#ffffff',
    sloth: '#9a7a5c', slothD: '#7b5e45', slothFace: '#efe0c4',
  };
  const rr = (ctx, x, y, w_, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w_, h, r); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const ell = (ctx, x, y, rx, ry, rot, col) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(20,30,40,0.13)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, wt = 700) => `${wt} ${size}px "Fredoka"`;
  const text = (ctx, s, x, y, size, col, wt = 700, align = 'center') => { ctx.save(); ctx.font = font(size, wt); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size, wt = 700) => { ctx.save(); ctx.font = font(size, wt); const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const pill = (ctx, s, x, y, o = {}) => {
    const k = o.k ?? 1; if (k <= 0.01) return;
    const size = o.size || 56, padX = size * 0.6, h = size * 1.6;
    const wd = measure(ctx, s, size) + padX * 2;
    x = H.clamp(x, wd / 2 + 40, W - wd / 2 - 40); // keep inside the frame with a 40 px margin
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); if (o.rot) ctx.rotate(o.rot);
    longShadow(ctx, (c) => { ctx.fillStyle = c || o.bg || C.cream; rr(ctx, -wd / 2, -h / 2, wd, h, o.square ? 16 : h / 2); ctx.fill(); }, o.sh ?? 15);
    text(ctx, s, 0, 4, size, o.col || C.ink);
    ctx.restore();
  };
  const sky = (ctx, c0, c1) => { const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, HH + 600); };
  // camera: slow push between a and b, constant drift, and a small punch on key words
  const cam = (ctx, t, o) => {
    const u = EI(t, o.a, o.b); let z = H.lerp(o.z0 ?? 1, o.z1 ?? 1.08, u);
    (o.punch || []).forEach((tp) => { z *= 1 + 0.045 * H.ease.out(ph(t, tp - 0.05, tp + 0.2)); });
    const cx = o.cx ?? 720, cy = o.cy ?? 540;
    const dx = H.lerp(0, o.dx || 0, u) + Math.sin(t * 0.9) * 14, dy = H.lerp(0, o.dy || 0, u) + Math.cos(t * 0.67) * 11;
    ctx.translate(cx + dx, cy + dy); ctx.rotate(Math.sin(t * 0.4) * 0.005 + (o.rot || 0) * u); ctx.scale(z, z); ctx.translate(-cx, -cy);
  };

  // ---------- the fly (front view, flat, no outlines) ----------
  // o: rub (front legs rub together), lean (rad), legShift 0..1 (middle legs step back), look [x,y] (-1..1),
  //    brow ('smug'|'alert'|'calm'|'dizzy'), crouch 0..1, flap (wing speed multiplier), wingSpread 0..1, shadow
  function fly(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.lean || 0); ctx.scale(s, s);
    const br = Math.sin(t * 3.1 + (o.seed || 0)) * 2.5, cr = (o.crouch || 0) * 18;
    const lk = o.look || [0, 0];
    // ground shadow
    if (o.shadow !== false) { ctx.save(); ctx.globalAlpha = 0.18; ell(ctx, 10, 178, 170, 22, 0, '#1a2228'); ctx.restore(); }
    // wings (behind): fast buzz, a ghost at the other phase reads as motion blur
    const fl = o.flap ?? 1, sp = o.wingSpread ?? 0.35;
    const wingAt = (side, a) => {
      ctx.save(); ctx.translate(side * 26, 18 + cr); ctx.rotate(side * (-0.25 - sp * 0.9 + a));
      ctx.beginPath(); ctx.ellipse(side * 95, -10, 105, 44, side * 0.18, 0, TAU); ctx.fill();
      ctx.restore();
    };
    for (const side of [-1, 1]) {
      const a1 = Math.sin(t * 52 * fl) * 0.22 * fl, a2 = Math.sin(t * 52 * fl + 2.2) * 0.22 * fl;
      ctx.fillStyle = 'rgba(255,255,255,0.28)'; wingAt(side, a2);
      ctx.fillStyle = 'rgba(232,244,250,0.62)'; wingAt(side, a1);
      // veins
      ctx.save(); ctx.translate(side * 26, 18 + cr); ctx.rotate(side * (-0.25 - sp * 0.9 + a1)); ctx.strokeStyle = 'rgba(80,100,120,0.35)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(side * 6, -8); ctx.quadraticCurveTo(side * 90, -30, side * 190, -18); ctx.moveTo(side * 6, -2); ctx.quadraticCurveTo(side * 90, 0, side * 180, 12); ctx.stroke(); ctx.restore();
    }
    // legs (behind the body): thick two-segment legs with a few bristles
    const leg = (x0, y0, kx, ky, fx, fy) => {
      ctx.strokeStyle = C.leg; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke();
      ctx.lineWidth = 3; ctx.beginPath();
      for (let i = 1; i < 4; i++) { const u = i / 4, px = H.lerp(kx, fx, u), py = H.lerp(ky, fy, u); ctx.moveTo(px, py); ctx.lineTo(px + (fx > kx ? 8 : -8), py - 6); }
      ctx.stroke(); circle(ctx, fx, fy, 7, C.leg);
    };
    const ls = o.legShift || 0, gy = 170;
    for (const sd of [-1, 1]) {
      leg(sd * 34, 82 + cr, sd * 120, 70 + cr * 0.5, sd * 132, gy);                                      // hind
      leg(sd * 40, 58 + cr, sd * H.lerp(132, 150, ls), H.lerp(30, 52, ls) + cr, sd * H.lerp(150, 118, ls), gy); // middle
    }
    // abdomen + thorax with long shadow
    longShadow(ctx, (c) => {
      ell(ctx, 0, 112 + cr, 60, 64, 0, c || C.flyAb);
      ell(ctx, 0, 44 + cr - br, 64, 56, 0, c || C.flyBody);
      ell(ctx, 0, -42 + cr - br, 76, 60, 0, c || C.flyBody);
      if (c) { ell(ctx, -52, -58 + cr - br, 54, 62, -0.2, c); ell(ctx, 52, -58 + cr - br, 54, 62, 0.2, c); }
    }, 18);
    // abdomen bands + thorax stripes + bristles
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 112 + cr, 60, 64, 0, 0, TAU); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,0.10)'; for (let i = 0; i < 3; i++) ctx.fillRect(-70, 76 + cr + i * 30, 140, 12);
    ctx.fillStyle = 'rgba(190,220,210,0.18)'; ell(ctx, -22, 96 + cr, 16, 30, 0.3, 'rgba(190,220,210,0.18)');
    ctx.restore();
    ctx.fillStyle = C.flyBody2; for (const dx of [-26, 0, 26]) { rr(ctx, dx - 6, 8 + cr - br, 12, 64, 6); ctx.fill(); }
    ctx.strokeStyle = C.leg; ctx.lineWidth = 3; ctx.beginPath();
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1.15 + i * 0.09), bx = Math.cos(a) * 62, by = 44 + cr - br + Math.sin(a) * 54; ctx.moveTo(bx, by); ctx.lineTo(bx * 1.15, by - 8 + Math.sin(t * 6 + i) * 2); }
    ctx.stroke();
    // head
    const hy = -42 + cr - br;
    // antennae
    ctx.strokeStyle = C.leg; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (const sd of [-1, 1]) { const wig = Math.sin(t * 5 + sd) * 4; ctx.beginPath(); ctx.moveTo(sd * 10, hy - 50); ctx.quadraticCurveTo(sd * 16, hy - 74, sd * 24 + wig, hy - 84); ctx.stroke(); }
    // proboscis (sponge mouth)
    ctx.fillStyle = '#8f6f58'; rr(ctx, -9, hy + 30, 18, 46, 9); ctx.fill(); ell(ctx, 0, hy + 78, 20, 10, 0, '#a7826a');
    // compound eyes with facets and a dark pseudopupil (real flies show one) that follows the gaze
    for (const sd of [-1, 1]) {
      const ex = sd * 52, ey = hy - 16;
      ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, 54, 62, sd * 0.2, 0, TAU); ctx.fillStyle = C.eye; ctx.fill(); ctx.clip();
      ctx.fillStyle = C.eyeL;
      for (let r = -7; r <= 7; r++) for (let q = -6; q <= 6; q++) { const fx = ex + q * 15 + (r % 2 ? 7.5 : 0), fy = ey + r * 13; ctx.beginPath(); ctx.arc(fx, fy, 5.2, 0, TAU); ctx.fill(); }
      ctx.fillStyle = 'rgba(110,20,20,0.35)'; ctx.beginPath(); ctx.ellipse(ex + sd * 20, ey + 26, 46, 40, 0, 0, TAU); ctx.fill();
      ell(ctx, ex + lk[0] * 18, ey + 4 + lk[1] * 18, 15, 19, 0, C.eyeD);
      ctx.restore();
      ell(ctx, ex - 18, ey - 30, 14, 9, -0.5, 'rgba(255,255,255,0.75)');
      circle(ctx, ex - 4, ey - 38, 4, 'rgba(255,255,255,0.75)');
    }
    // cartoon brows carry the mood
    const brow = o.brow || 'calm';
    ctx.strokeStyle = C.leg; ctx.lineWidth = 9; ctx.lineCap = 'round';
    for (const sd of [-1, 1]) {
      const bx = sd * 52, by = hy - 86; ctx.beginPath();
      if (brow === 'smug') { ctx.moveTo(bx - 26, by + (sd < 0 ? 4 : -6)); ctx.lineTo(bx + 26, by + (sd < 0 ? -6 : 4)); }
      else if (brow === 'alert') { ctx.moveTo(bx - 24, by - 10); ctx.quadraticCurveTo(bx, by - 26, bx + 24, by - 10); }
      else if (brow === 'dizzy') { ctx.moveTo(bx - 24, by); ctx.lineTo(bx + 24, by - sd * 8); }
      else { ctx.moveTo(bx - 24, by - 2); ctx.quadraticCurveTo(bx, by - 12, bx + 24, by - 2); }
      ctx.stroke();
    }
    // front legs (in front): rubbing together under the head, or standing
    if (o.rub) {
      const rb = Math.sin(t * 15) * 10;
      for (const sd of [-1, 1]) { ctx.strokeStyle = C.leg; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(sd * 30, 40 + cr); ctx.lineTo(sd * 62, 70 + cr); ctx.lineTo(sd * 8 + rb * sd * 0.3 + rb, 52 + cr + sd * rb * 0.4); ctx.stroke(); circle(ctx, sd * 8 + rb * sd * 0.3 + rb, 52 + cr + sd * rb * 0.4, 8, C.leg); }
    } else {
      for (const sd of [-1, 1]) leg(sd * 30, 40 + cr, sd * 84, 92 + cr * 0.6, sd * 70, gy);
    }
    ctx.restore();
  }

  // ---------- props ----------
  // swatter: origin at the grip, head points up (-y)
  function swatter(ctx, x, y, s, rot, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const draw = (c) => { ctx.fillStyle = c || C.teal; rr(ctx, -13, -470, 26, 500, 13); ctx.fill(); ctx.fillStyle = c || C.coral; rr(ctx, -150, -800, 300, 350, 60); ctx.fill(); };
    if (o.shadow !== false) longShadow(ctx, draw, 18); else draw(null);
    ctx.save(); rr(ctx, -150, -800, 300, 350, 60); ctx.clip();
    ctx.strokeStyle = C.coralD; ctx.lineWidth = 6; ctx.beginPath();
    for (let i = -150; i <= 150; i += 30) { ctx.moveTo(i, -800); ctx.lineTo(i, -450); }
    for (let j = -800; j <= -450; j += 30) { ctx.moveTo(-150, j); ctx.lineTo(150, j); }
    ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.18)'; rr(ctx, -130, -780, 80, 300, 40); ctx.fill(); ctx.restore();
    ctx.fillStyle = C.coralD; rr(ctx, -24, -470, 48, 40, 12); ctx.fill();
    ctx.restore();
  }
  // arm from below the frame (bottom right) holding the swatter at (gx, gy)
  function arm(ctx, gx, gy, t) {
    ctx.save(); ctx.strokeStyle = C.skin; ctx.lineCap = 'round'; ctx.lineWidth = 100;
    ctx.beginPath(); ctx.moveTo(gx + 330, HH + 140); ctx.quadraticCurveTo(gx + 230, gy + 150, gx + 30, gy + 20); ctx.stroke();
    ctx.strokeStyle = '#4f7fb0'; ctx.lineWidth = 120; ctx.beginPath(); ctx.moveTo(gx + 380, HH + 260); ctx.lineTo(gx + 310, HH + 30); ctx.stroke();
    circle(ctx, gx, gy, 58, C.skin); ctx.fillStyle = C.skinS; for (let i = 0; i < 3; i++) { rr(ctx, gx - 48 + i * 28, gy - 15, 21, 48, 10); ctx.fill(); }
    ctx.restore();
  }
  // sloth hugging the swatter handle at the grip
  function sloth(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 1.2) * 0.04);
    longShadow(ctx, (c) => { ell(ctx, 40, 60, 110, 140, 0.15, c || C.sloth); circle(ctx, -10, -90, 80, c || C.sloth); }, 18);
    ell(ctx, 40, 70, 80, 110, 0.15, C.slothD);
    // face mask
    ell(ctx, -14, -84, 62, 52, 0, C.slothFace);
    for (const sd of [-1, 1]) { ell(ctx, -14 + sd * 26, -92, 22, 13, sd * -0.35, C.slothD); const bl = ((t + 0.4) % 3.1) < 0.14 ? 0.15 : 1; ell(ctx, -14 + sd * 28, -94, 6, 6 * bl, 0, C.ink); }
    ell(ctx, -14, -70, 12, 8, 0, C.ink);
    ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(-14, -62, 18, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke();
    // arms around the handle with claws
    ctx.strokeStyle = C.sloth; ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(70, 0); ctx.quadraticCurveTo(-20, -20, -46, 30); ctx.moveTo(90, 90); ctx.quadraticCurveTo(0, 90, -40, 130); ctx.stroke();
    ctx.strokeStyle = '#e8dcc0'; ctx.lineWidth = 7; ctx.beginPath(); for (let i = 0; i < 3; i++) { ctx.moveTo(-50 + i * 4, 28 + i * 10); ctx.lineTo(-74 + i * 4, 40 + i * 10); ctx.moveTo(-44 + i * 4, 128 + i * 10); ctx.lineTo(-68 + i * 4, 140 + i * 10); } ctx.stroke();
    ctx.restore();
  }
  function crosshair(ctx, x, y, r, col, t) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.6); ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, r * 0.45, 0, TAU); ctx.stroke();
    ctx.beginPath(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; ctx.moveTo(Math.cos(a) * r * 0.75, Math.sin(a) * r * 0.75); ctx.lineTo(Math.cos(a) * r * 1.25, Math.sin(a) * r * 1.25); } ctx.stroke();
    ctx.restore();
  }
  function dial(ctx, x, y, r, ang, col, label) {
    longShadow(ctx, (c) => circle(ctx, x, y, r, c || C.cream), 14);
    circle(ctx, x, y, r * 0.86, C.white);
    ctx.fillStyle = C.ink; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.save(); ctx.translate(x + Math.cos(a) * r * 0.74, y + Math.sin(a) * r * 0.74); ctx.rotate(a); ctx.fillRect(-8, -3, 16, 6); ctx.restore(); }
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = col; rr(ctx, -7, -r * 0.68, 14, r * 0.72, 7); ctx.fill(); ctx.restore();
    circle(ctx, x, y, 14, C.ink);
    text(ctx, label, x, y + r + 58, 52, C.ink);
  }
  function stars(ctx, x, y, t, n = 4) { for (let i = 0; i < n; i++) { const a = t * 4 + i * TAU / n; star(ctx, x + Math.cos(a) * 90, y + Math.sin(a) * 26, 18, C.yellow); } }
  function star(ctx, x, y, r, col) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, rr_ = i % 2 ? r * 0.45 : r; ctx.lineTo(Math.cos(a) * rr_, Math.sin(a) * rr_); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
  function burst(ctx, x, y, r, col, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.beginPath(); for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, rr_ = i % 2 ? r * 0.62 : r; ctx.lineTo(Math.cos(a) * rr_, Math.sin(a) * rr_); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
  const speedLines = (ctx, x, y, ang, len, n, col, t) => { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 10; ctx.beginPath(); for (let i = 0; i < n; i++) { const off = (i - (n - 1) / 2) * 34, j = ((t * 6 + i * 0.37) % 1) * 40; ctx.moveTo(-len - j, off); ctx.lineTo(-len * 0.35 - j, off); } ctx.stroke(); ctx.restore(); };


  // kitchen: tiled wall + wooden table (the hook, the swat and the ending share it so the loop matches)
  function kitchen(ctx, t, tableY = 800, wall0 = C.mint, wall1 = C.mint2) {
    sky(ctx, wall0, wall1);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 5; ctx.beginPath();
    for (let x = -120; x < W + 200; x += 120) { ctx.moveTo(x, -200); ctx.lineTo(x, tableY); } for (let y = 20; y < tableY; y += 120) { ctx.moveTo(-200, y); ctx.lineTo(W + 200, y); } ctx.stroke();
    ctx.fillStyle = C.wood; ctx.fillRect(-300, tableY, W + 600, HH - tableY + 300);
    ctx.fillStyle = C.woodD; ctx.fillRect(-300, tableY, W + 600, 26);
    ctx.strokeStyle = 'rgba(150,95,40,0.35)'; ctx.lineWidth = 6; ctx.beginPath(); for (let i = 0; i < 4; i++) { const y = tableY + 80 + i * 100; ctx.moveTo(-300, y); ctx.bezierCurveTo(400, y - 20, 1300, y + 24, W + 300, y - 8); } ctx.stroke();
  }

  const S = {};
  S.hook = (ctx, t) => {
    kitchen(ctx, t);
    ctx.save(); cam(ctx, t, { a: 0, b: CUT.eyes, z0: 1.02, z1: 1.12, cx: 720, cy: 520, punch: [w(0, 'miss'), w(1, 'slow')] });
    // a sugar cube the fly is standing next to
    longShadow(ctx, (c) => { ctx.fillStyle = c || C.white; rr(ctx, 240, 690, 135, 135, 18); ctx.fill(); }, 16);
    for (let i = 0; i < 9; i++) { const r = H.rng(i + 3); circle(ctx, 258 + r() * 100, 708 + r() * 100, 5, 'rgba(200,215,222,0.9)'); }
    fly(ctx, 700, 510, 1.68, t, { rub: true, brow: t < w(1, 'it') ? 'calm' : 'smug', look: [0.5 + Math.sin(t * 1.3) * 0.2, -0.5] });
    // the swatter comes in, painfully slowly, from the top right
    const sw = ph(t, 0, CUT.eyes);
    swatter(ctx, H.lerp(1290, 1210, sw), H.lerp(600, 640, sw), 0.78, H.lerp(-0.72, -0.62, sw) + Math.sin(t * 2) * 0.01);
    ctx.restore();
    // slow-motion streaks behind the swatter once the voice says it
    const sm = EO(t, w(1, 'slow') - 0.1, w(1, 'slow') + 0.3);
    if (sm > 0) { ctx.save(); ctx.globalAlpha = 0.5 * sm; speedLines(ctx, 1100, 110, -2.2, 220, 4, C.white, t * 0.15); ctx.restore(); }
    pill(ctx, 'SLOW MOTION', TX, 250, { k: pop(t, w(1, 'slow') - 0.15), size: 84, bg: C.cream });
    // hook text: full size and full opacity at t = 0, gone by 1.6 s
    if (t < 1.7) {
      const out = ph(t, 1.45, 1.65), k = 1 - out;
      ctx.save(); ctx.globalAlpha = k; ctx.translate(TX, 330); const s_ = 1 + Math.sin(t * 5) * 0.02; ctx.scale(s_, s_);
      ctx.rotate(-0.03);
      longShadow(ctx, (c) => { ctx.fillStyle = c || C.yellow; rr(ctx, -360, -140, 720, 280, 42); ctx.fill(); }, 20);
      text(ctx, 'NOT TODAY,', 0, -54, 100, C.ink); text(ctx, 'HUMAN.', 0, 60, 118, C.coralD);
      ctx.restore();
    }
  };
  S.eyes = (ctx, t) => {
    sky(ctx, C.peach, C.peach2);
    ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 13; i++) circle(ctx, 80 + i * 150, 90 + (i % 2) * 60, 30, C.white); ctx.restore();
    ctx.save(); cam(ctx, t, { a: CUT.eyes, b: CUT.sloth, z0: 1.0, z1: 1.1, cx: 700, cy: 420, punch: [w(2, 'eyes'), w(2, 'four')] });
    fly(ctx, 700, 590, 2.45, t, { brow: 'alert', look: [Math.sin(t * 2.4) * 0.8, Math.cos(t * 1.7) * 0.4], shadow: false, flap: 0.6 });
    // facet shimmer: a light band sweeping across both eyes on "eyes"
    const sh = ph(t, w(2, 'eyes') - 0.1, w(2, 'flicker') + 0.3);
    if (sh > 0 && sh < 1) { ctx.save(); ctx.globalAlpha = 0.35 * Math.sin(sh * Math.PI); ctx.fillStyle = C.white; ctx.translate(H.lerp(380, 1020, sh), 420); ctx.rotate(0.3); ctx.fillRect(-26, -260, 52, 520); ctx.restore(); }
    ctx.restore();
    // two clocks: yours ticks along, the fly's spins four times faster
    const dk = EO(t, w(2, 'flicker') - 0.2, w(2, 'flicker') + 0.3);
    if (dk > 0) {
      ctx.save(); ctx.translate((1 - dk) * 700, 0);
      const base = (t - CUT.eyes) * 1.6;
      dial(ctx, 1300, 560, 120, base, C.teal, 'YOU');
      dial(ctx, 1660, 560, 120, base * 4, C.coral, 'FLY');
      ctx.restore();
    }
    pill(ctx, '4× FASTER', TX, 250, { k: pop(t, w(2, 'four') - 0.12) * bump(t, w(2, 'faster')), size: 104, bg: C.yellow, rot: -0.04 });
  };
  S.sloth = (ctx, t) => {
    sky(ctx, C.lilac, C.lilac2);
    ctx.fillStyle = '#a99fcf'; ctx.fillRect(-300, 820, W + 600, 600);
    ctx.save(); cam(ctx, t, { a: CUT.sloth, b: CUT.plan, z0: 1.0, z1: 1.08, cx: 700, cy: 560, punch: [w(3, 'lightningfast'), w(4, 'sloth')] });
    const isSloth = t >= w(4, 'basically') - 0.05;
    // the fly lounges on a cookie at the bottom left, rubbing its hands
    longShadow(ctx, (c) => { ell(ctx, 400, 830, 190, 56, 0, c || '#d39a5c'); }, 14);
    for (let i = 0; i < 6; i++) circle(ctx, 285 + i * 46, 822 + (i % 2) * 14, 9, '#7a4f2e');
    fly(ctx, 400, 640, 1.15, t, { rub: true, brow: isSloth ? 'smug' : 'calm', look: [0.8, -0.4] });
    if (!isSloth) {
      // a fast swing: the swatter whips down and back with speed lines
      const sw = Math.sin((t - CUT.sloth) * 7.5) * 0.35;
      swatter(ctx, 850, 790, 0.74, -0.35 + sw);
      arm(ctx, 850, 790, t);
      speedLines(ctx, 780, 310, -0.4 + sw, 200, 5, C.white, t);
    } else {
      // the "lightning" hand is really a sloth, creeping the swatter forward
      const u = ph(t, w(4, 'basically'), CUT.plan + 0.5);
      swatter(ctx, 850, 790, 0.74, H.lerp(-0.2, -0.32, u));
      sloth(ctx, 872, 752, 1.05, t);
    }
    ctx.restore();
    pill(ctx, 'LIGHTNING FAST?', TX, 250, { k: pop(t, w(3, 'lightningfast') - 0.15, w(4, 'basically') - 0.3), size: 84, bg: C.yellow });
    pill(ctx, 'SLOTH MODE', TX, 250, { k: pop(t, w(4, 'sloth') - 0.15) * bump(t, w(4, 'sloth') + 0.05), size: 96, bg: C.cream, rot: 0.03 });
  };
  S.plan = (ctx, t) => {
    sky(ctx, C.navy2, C.navy);
    ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 3; ctx.beginPath(); for (let x = 0; x < W + 100; x += 60) { ctx.moveTo(x, -100); ctx.lineTo(x, HH + 100); } for (let y = 0; y < HH + 100; y += 60) { ctx.moveTo(-100, y); ctx.lineTo(W + 100, y); } ctx.stroke();
    ctx.save(); cam(ctx, t, { a: CUT.plan, b: CUT.lab, z0: 1.0, z1: 1.07, cx: 720, cy: 540, punch: [w(5, 'plan')] });
    fly(ctx, 520, 700, 1.5, t, { brow: 'smug', look: [0.6, -0.8], shadow: false });
    // thought bubble with the escape plan drawn in chalky white
    const bk = H.ease.back(ph(t, CUT.plan + 0.05, CUT.plan + 0.45));
    if (bk > 0) {
      ctx.save(); ctx.translate(1010, 320); ctx.scale(bk * 0.95, bk * 0.95);
      circle(ctx, -330, 250, 30, C.cream); circle(ctx, -400, 310, 18, C.cream);
      longShadow(ctx, (c) => { ctx.fillStyle = c || C.cream; [[-200, 0, 150], [0, -50, 190], [200, 0, 150], [-90, 90, 140], [110, 90, 140]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }); }, 16);
      // plan: swatter comes from the left, fly goes up and right
      ctx.strokeStyle = C.navy; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.setLineDash([22, 18]); ctx.lineDashOffset = -t * 60;
      ctx.beginPath(); ctx.moveTo(-60, 60); ctx.quadraticCurveTo(80, -170, 250, -40); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = C.navy; ctx.beginPath(); ctx.moveTo(270, -20); ctx.lineTo(220, -70); ctx.lineTo(210, -10); ctx.closePath(); ctx.fill();
      swatter(ctx, -250, 140, 0.32, 0.9 + Math.sin(t * 3) * 0.05, { shadow: false });
      circle(ctx, -60, 60, 26, C.coral);
      text(ctx, 'PLAN A', 40, 130, 70, C.navy);
      ctx.restore();
    }
    ctx.restore();
  };
  S.lab = (ctx, t) => {
    sky(ctx, '#e3ecee', '#bccdd2');
    ctx.fillStyle = '#9fb4ba'; ctx.fillRect(-300, 830, W + 600, 600);
    ctx.save(); cam(ctx, t, { a: CUT.lab, b: CUT.tenth, z0: 1.0, z1: 1.1, cx: 700, cy: 560, dx: -20, punch: [w(6, 'caltech'), w(6, 'highspeed')] });
    // a small round stage under a lamp, the fly on it
    const FX = 850, SY = 790;
    const lampK = 0.5 + 0.5 * Math.sin(t * 2);
    ctx.save(); ctx.globalAlpha = 0.25 + 0.05 * lampK; ctx.fillStyle = '#fff7d6'; ctx.beginPath(); ctx.moveTo(FX - 80, 110); ctx.lineTo(FX + 80, 110); ctx.lineTo(FX + 260, SY - 15); ctx.lineTo(FX - 260, SY - 15); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.fillStyle = C.ink; rr(ctx, FX - 40, 0, 80, 120, 20); ctx.fill(); ell(ctx, FX, 120, 90, 28, 0, '#4a5866');
    longShadow(ctx, (c) => { ell(ctx, FX, SY, 230, 50, 0, c || C.white); }, 14);
    ctx.fillStyle = '#d7e0e3'; ctx.fillRect(FX - 230, SY, 460, 60); ell(ctx, FX, SY + 60, 230, 50, 0, '#c4d0d4'); ell(ctx, FX, SY, 230, 50, 0, C.white);
    fly(ctx, FX, SY - 175, 1.15, t, { brow: 'alert', look: [-0.9, 0.1] });
    // high-speed camera on a tripod, aimed at the fly
    ctx.save(); ctx.translate(330, 560);
    ctx.strokeStyle = C.ink; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 60); ctx.lineTo(-110, 400); ctx.moveTo(0, 60); ctx.lineTo(110, 400); ctx.moveTo(0, 60); ctx.lineTo(0, 420); ctx.stroke();
    ctx.rotate(0.05 + Math.sin(t * 1.5) * 0.01);
    longShadow(ctx, (c) => { ctx.fillStyle = c || '#36404c'; rr(ctx, -170, -100, 300, 180, 26); ctx.fill(); ctx.fillStyle = c || '#36404c'; rr(ctx, 120, -70, 120, 120, 20); ctx.fill(); }, 16);
    circle(ctx, 240, -10, 62, C.ink); circle(ctx, 240, -10, 42, '#5c7d9a'); circle(ctx, 228, -24, 12, 'rgba(255,255,255,0.6)');
    rr(ctx, -150, -150, 120, 60, 14); ctx.fillStyle = '#2b333d'; ctx.fill();
    const rec = Math.floor(t * 2.5) % 2 === 0; circle(ctx, -120, -50, 18, rec ? C.red : '#6a2f2a'); text(ctx, 'REC', -55, -50, 34, C.white, 600);
    ctx.restore();
    // film frames streaming out of the camera
    const fk = EO(t, w(6, 'highspeed') - 0.1, w(6, 'highspeed') + 0.4);
    if (fk > 0) { ctx.save(); ctx.globalAlpha = fk; for (let i = 0; i < 6; i++) { const u = ((t * 0.9 + i / 6) % 1), x = 400 - u * 420, y = 340 - u * 380; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.4); ctx.fillStyle = C.ink; rr(ctx, -50, -36, 100, 72, 8); ctx.fill(); ctx.fillStyle = '#f3e8c8'; rr(ctx, -36, -24, 72, 48, 6); ctx.fill(); ctx.restore(); } ctx.restore(); }
    ctx.restore();
    pill(ctx, 'CALTECH', TX, 250, { k: pop(t, w(6, 'caltech') - 0.15) * bump(t, w(6, 'caltech')), size: 100, bg: C.cream, square: true });
    pill(ctx, 'HIGH-SPEED CAMERA', TX, 480, { k: pop(t, w(6, 'highspeed') - 0.1), size: 62, bg: C.yellow });
  };
  S.tenth = (ctx, t) => {
    sky(ctx, '#f6e8cb', '#efd6a8');
    ctx.fillStyle = C.butter; ctx.fillRect(-300, 800, W + 600, 600); ctx.fillStyle = '#d9a750'; ctx.fillRect(-300, 800, W + 600, 22);
    const tS = w(7, 'spots'), tL = w(8, 'shifts'), tA = w(9, 'leans'), tJ = w(10, 'launches');
    ctx.save(); cam(ctx, t, { a: CUT.tenth, b: CUT.lands, z0: 1.0, z1: 1.1, cx: 700, cy: 560, punch: [tS, tL, tA, tJ] });
    // the swatter's shadow grows over the fly from the left
    const shd = EI(t, CUT.tenth + 0.3, tJ + 0.2);
    ctx.save(); ctx.globalAlpha = 0.22 * shd; ell(ctx, H.lerp(240, 540, shd), 802, H.lerp(120, 250, shd), 38, 0, '#3a2a10'); ctx.restore();
    swatter(ctx, H.lerp(-300, 40, shd), H.lerp(260, 420, shd), 0.8, 1.15 - shd * 0.25);
    // the fly: spot -> shift legs -> lean away -> launch
    const lean = 0.32 * EO(t, tA - 0.05, tA + 0.25);
    const jump = EO(t, tJ - 0.05, tJ + 0.7), jx = H.lerp(0, 160, jump), jy = -Math.sin(jump * Math.PI * 0.6) * 260 - jump * 30 + (jump > 0.99 ? Math.sin(t * 5) * 14 : 0);
    const crouch = EO(t, tL, tA) * (1 - ph(t, tJ - 0.05, tJ + 0.08));
    const FX = 720, FY = 540;
    fly(ctx, FX + jx, FY + jy, 1.5 - jump * 0.5, t, { brow: t > tS ? 'alert' : 'calm', look: t > tS ? [-0.9, -0.6] : [0.2, 0], legShift: EO(t, tL - 0.05, tL + 0.25), lean: lean + jump * 0.3, crouch, flap: t > tJ ? 1.6 : 0.5, wingSpread: t > tJ ? 1 : 0.35, shadow: jump < 0.1 });
    if (jump > 0.02) { ctx.save(); ctx.globalAlpha = 1 - jump * 0.6; speedLines(ctx, FX + jx - 80, FY + jy + 60, -0.9, 200, 4, C.white, t); ctx.restore(); }
    // "!" above the fly when it spots the swatter
    const ek = pop(t, tS - 0.05, tJ);
    if (ek > 0.01) { ctx.save(); ctx.translate(FX + 250, 190); ctx.scale(ek, ek); longShadow(ctx, (c) => circle(ctx, 0, 0, 64, c || C.coral), 10); text(ctx, '!', 0, 6, 100, C.white); ctx.restore(); }
    // highlight rings on the middle legs as they shift
    const lk = pop(t, tL - 0.05, tA - 0.05);
    if (lk > 0.01) { ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 10; ctx.globalAlpha = lk; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(FX + sd * 198, FY + 116, 70 * lk, 0, TAU); ctx.stroke(); } ctx.restore(); }
    ctx.restore();
    // timer (slowed down): 0.000 -> 0.100 s over the four steps
    const tm = 0.1 * EI(t, tS - 0.3, w(10, 'way'));
    pill(ctx, `${tm.toFixed(3)} s`, TX, 250, { k: pop(t, CUT.tenth + 0.05) * bump(t, w(7, 'tenth')), size: 110, bg: C.cream, square: true });
    // step chips: a 2 x 2 grid in the text column
    const steps = [['SPOT', tS], ['LEGS', tL], ['LEAN', tA], ['JUMP', tJ]];
    steps.forEach(([s_, t0], i) => { const on = t >= t0 - 0.08; pill(ctx, `${i + 1} ${s_}`, TX + (i % 2 ? 175 : -175), 480 + Math.floor(i / 2) * 120, { k: on ? H.ease.back(ph(t, t0 - 0.08, t0 + 0.2)) * bump(t, t0) : 0.85, size: 54, bg: on ? C.yellow : '#e9d9b8', col: on ? C.ink : '#a08a64', sh: on ? 12 : 0 }); });
  };
  S.lands = (ctx, t) => {
    kitchen(ctx, t, 800, '#cde9dd', '#a8d6c4');
    const tH = w(11, 'lands') - 0.12;
    const hit = t >= tH, shake = hit && t < tH + 0.3 ? Math.sin(t * 95) * 12 * (1 - ph(t, tH, tH + 0.3)) : 0;
    ctx.save(); ctx.translate(shake, 0); cam(ctx, t, { a: CUT.lands, b: CUT.trick, z0: 1.04, z1: 1.1, cx: 700, cy: 600, punch: [tH] });
    // the fly loops away near the top, smug
    const la = (t - CUT.lands) * 3.2; fly(ctx, 860 + Math.cos(la) * 90, 250 + Math.sin(la) * 50, 0.68, t, { brow: 'smug', look: [-0.6, 0.6], flap: 1.6, wingSpread: 1, shadow: false, lean: Math.sin(la) * 0.3 });
    // the swatter slams down on the empty table
    const dn = H.ease.in(ph(t, CUT.lands, tH));
    burst(ctx, 530, 790, 230, C.yellow, hit ? H.ease.back(ph(t, tH, tH + 0.2)) * (1 - 0.3 * ph(t, tH + 0.6, tH + 1.2)) : 0);
    swatter(ctx, 1000, 790, 0.75, H.lerp(-0.25, -1.5, dn) + (hit ? Math.sin(t * 40) * 0.02 * (1 - ph(t, tH, tH + 0.4)) : 0));
    arm(ctx, 1000, 790, t);
    ctx.restore();
    pill(ctx, 'MISSED', TX, 250, { k: pop(t, tH + 0.08) * bump(t, tH + 0.12), size: 100, bg: C.cream });
    pill(ctx, 'WHAP!', TX, 470, { k: pop(t, tH), size: 104, bg: C.coral, col: C.cream, rot: -0.06, square: true });
  };
  S.trick = (ctx, t) => {
    // top-down wooden table
    sky(ctx, '#e7b97e', '#d9a464');
    ctx.strokeStyle = 'rgba(140,85,35,0.35)'; ctx.lineWidth = 7; ctx.beginPath(); for (let i = 0; i < 15; i++) { const x = -40 + i * 150; ctx.moveTo(x, -200); ctx.bezierCurveTo(x + 30, 300, x - 30, 800, x + 20, 1400); } ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; for (let i = 0; i < 15; i++) ctx.fillRect(-40 + i * 150 + 70, -200, 6, 1600);
    const tX = w(13, 'fly'), tAh = w(14, 'ahead'), tJp = w(15, 'jump');
    ctx.save(); cam(ctx, t, { a: CUT.trick, b: CUT.window, z0: 1.0, z1: 1.06, cx: 700, cy: 520, punch: [w(12, 'trick'), tX, tAh, tJp] });
    const fx0 = 450, fy0 = 650, fx1 = 830, fy1 = 380;
    // red target on the fly, crossed out
    const rk = pop(t, w(13, 'dont') - 0.1, tAh - 0.2);
    if (rk > 0.01) { ctx.save(); ctx.translate(fx0, fy0); ctx.scale(rk, rk); crosshair(ctx, 0, 0, 150, C.red, t); ctx.restore(); }
    // dotted path + green target ahead of it
    const gk = EO(t, w(14, 'aim') - 0.1, tAh + 0.3);
    if (gk > 0) {
      ctx.save(); ctx.strokeStyle = C.white; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.setLineDash([20, 22]); ctx.lineDashOffset = -t * 70; ctx.globalAlpha = gk;
      ctx.beginPath(); ctx.moveTo(fx0 + 60, fy0 - 60); ctx.quadraticCurveTo(fx0 + 120, fy1 - 120, fx1, fy1); ctx.stroke(); ctx.restore();
      const gx = H.lerp(fx0, fx1, gk), gy = H.lerp(fy0, fy1, gk); crosshair(ctx, gx, gy, 150, C.green, t);
    }
    // the fly jumps exactly into the green target and a swatter lands there: boop
    const tB = w(15, 'about') + 0.05; const jp = EO(t, tB - 0.3, tB);
    const bx = H.lerp(fx0, fx1, jp), by = H.lerp(fy0, fy1, jp) - Math.sin(jp * Math.PI) * 140;
    const boop = t > tB;
    fly(ctx, bx, by, 1.0, t, { rub: !boop && jp === 0, brow: boop ? 'dizzy' : 'calm', look: boop ? [Math.sin(t * 9), Math.cos(t * 9)] : [0.4, -0.6], flap: jp > 0 && !boop ? 1.6 : 0.5, wingSpread: jp > 0 ? 0.9 : 0.35, lean: boop ? Math.sin(t * 7) * 0.12 : 0 });
    if (boop) stars(ctx, bx, by - 175, t);
    // X stamp over the red target
    const xk = pop(t, tX - 0.05, tAh - 0.2);
    if (xk > 0.01) { ctx.save(); ctx.translate(fx0, fy0); ctx.scale(xk, xk); ctx.rotate(0.1); ctx.strokeStyle = C.red; ctx.lineWidth = 30; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-130, -130); ctx.lineTo(130, 130); ctx.moveTo(130, -130); ctx.lineTo(-130, 130); ctx.stroke(); ctx.restore(); }
    // swatter drops from above onto the green target
    const sd = H.ease.in(ph(t, tB - 0.2, tB));
    if (sd > 0) { ctx.save(); ctx.globalAlpha = boop ? 1 - ph(t, tB + 0.25, tB + 0.45) : 1; swatter(ctx, fx1 + 35, H.lerp(-150, fy1 + 480, sd), H.lerp(1.2, 0.86, sd), 0.08); ctx.restore(); }
    ctx.restore();
    pill(ctx, 'THE TRICK', TX, 250, { k: pop(t, w(12, 'trick') - 0.15, w(13, 'dont') - 0.2), size: 100, bg: C.yellow });
    pill(ctx, "DON'T AIM HERE", TX, 250, { k: pop(t, w(13, 'dont') - 0.1, w(14, 'aim') - 0.2), size: 84, bg: C.red, col: C.cream });
    pill(ctx, 'AIM AHEAD', TX, 250, { k: pop(t, w(14, 'aim') - 0.1) * bump(t, tAh), size: 100, bg: C.green, col: C.cream });
    pill(ctx, 'BOOP', TX, 470, { k: pop(t, tB), size: 88, bg: C.cream, rot: 0.06, square: true });
  };
  S.window = (ctx, t) => {
    sky(ctx, '#f3d9c6', '#e8bfa3');
    ctx.save(); cam(ctx, t, { a: CUT.window, b: CUT.end, z0: 1.0, z1: 1.08, cx: 720, cy: 500, punch: [w(16, 'window'), w(17, 'seriously')] });
    const X = 300, Y = 110, WW = 820, WH = 680;
    // outside: sky, sun, a hill
    ctx.save(); rr(ctx, X, Y, WW, WH, 20); ctx.clip();
    sky(ctx, '#9fd3ee', '#d9f0f7'); circle(ctx, X + 600, Y + 170, 85 + Math.sin(t * 2) * 5, '#ffe08a');
    ell(ctx, X + 200, Y + WH, 440, 180, 0, '#7cc07d'); ell(ctx, X + 680, Y + WH + 40, 400, 210, 0, '#69b06e');
    const cl = (t * 30) % WW; [[cl - 100, 120], [cl + 360, 230]].forEach(([x, y]) => { const xx = ((x % WW) + WW) % WW; ell(ctx, X + xx, Y + y, 80, 34, 0, 'rgba(255,255,255,0.9)'); ell(ctx, X + xx + 50, Y + y - 18, 60, 30, 0, 'rgba(255,255,255,0.9)'); });
    ctx.restore();
    // frame
    longShadow(ctx, (c) => { ctx.strokeStyle = c || C.white; ctx.lineWidth = 40; rr(ctx, X, Y, WW, WH, 20); ctx.stroke(); }, 18);
    // two panes swing open on "open"
    const op = EI(t, w(16, 'open') - 0.15, w(16, 'window') + 0.2);
    const pane = (side) => {
      const hx = side < 0 ? X : X + WW, k = Math.cos(op * 1.25);
      ctx.save(); ctx.translate(hx, Y); ctx.scale(k, 1);
      ctx.fillStyle = 'rgba(210,236,245,0.55)'; ctx.fillRect(side < 0 ? 0 : -WW / 2, 0, WW / 2, WH);
      ctx.strokeStyle = C.white; ctx.lineWidth = 22; ctx.strokeRect(side < 0 ? 0 : -WW / 2, 0, WW / 2, WH);
      ctx.beginPath(); ctx.moveTo(side < 0 ? 0 : -WW / 2, WH / 2); ctx.lineTo(side < 0 ? WW / 2 : 0, WH / 2); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fillRect(side < 0 ? 40 : -WW / 2 + 40, 40, 30, WH / 2 - 80);
      ctx.restore();
    };
    pane(-1); pane(1);
    // sill with a plant
    ctx.fillStyle = C.white; rr(ctx, X - 60, Y + WH + 10, WW + 120, 50, 14); ctx.fill();
    ctx.fillStyle = C.coral; rr(ctx, X + 40, Y + WH - 90, 110, 100, 16); ctx.fill();
    for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(X + 95, Y + WH - 90); ctx.rotate(-0.8 + i * 0.4 + Math.sin(t * 2 + i) * 0.06); ell(ctx, 0, -60, 20, 60, 0, '#4f9a5c'); ctx.restore(); }
    // the fly buzzes out along a curvy path
    const fo = EI(t, w(16, 'window') - 0.1, w(17, 'seriously') - 0.1);
    const fx = H.lerp(720, 880, fo) + Math.sin(fo * 9) * 110 * (1 - fo * 0.5), fy = H.lerp(620, 290, fo) + Math.cos(fo * 7) * 36, fs = H.lerp(1.0, 0.45, fo);
    fly(ctx, fx, fy, fs, t, { brow: 'calm', look: [0.4, -0.7], flap: 1.6, wingSpread: 1, shadow: false, lean: Math.sin(fo * 9) * 0.3 });
    // "BYE!" speech bubble
    const by = pop(t, w(17, 'seriously') - 0.2);
    if (by > 0.01) { ctx.save(); ctx.translate(fx - 150, fy - 110); ctx.scale(by, by); longShadow(ctx, (c) => { ctx.fillStyle = c || C.cream; rr(ctx, -95, -55, 190, 110, 40); ctx.fill(); ctx.beginPath(); ctx.moveTo(40, 40); ctx.lineTo(95, 90); ctx.lineTo(70, 30); ctx.fill(); }, 10); text(ctx, 'BYE!', 0, 4, 60, C.ink); ctx.restore(); }
    ctx.restore();
    pill(ctx, 'OPEN A WINDOW', TX, 250, { k: pop(t, w(16, 'open') - 0.15, w(17, 'seriously') - 0.25), size: 84, bg: C.yellow });
    pill(ctx, 'SERIOUSLY.', TX, 250, { k: pop(t, w(17, 'seriously') - 0.1) * bump(t, w(17, 'seriously')), size: 100, bg: C.cream, rot: -0.03 });
  };
  S.end = (ctx, t) => {
    kitchen(ctx, t);
    ctx.save(); cam(ctx, t, { a: CUT.end, b: DURATION, z0: 1.0, z1: 1.07, cx: 700, cy: 480, punch: [w(18, 'honest'), w(18, 'swings')] });
    // a notepad keeping score: tally marks pile up
    const NX = 250, NY = 130, NW = 560, NH = 640;
    longShadow(ctx, (c) => { ctx.fillStyle = c || '#fff3b8'; rr(ctx, NX, NY, NW, NH, 24); ctx.fill(); }, 22);
    ctx.strokeStyle = 'rgba(80,140,200,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); for (let y = NY + 150; y < NY + NH - 20; y += 70) { ctx.moveTo(NX + 20, y); ctx.lineTo(NX + NW - 20, y); } ctx.stroke();
    ctx.strokeStyle = 'rgba(220,80,70,0.55)'; ctx.beginPath(); ctx.moveTo(NX + 90, NY + 20); ctx.lineTo(NX + 90, NY + NH - 20); ctx.stroke();
    text(ctx, 'MY SWINGS', NX + NW / 2 + 30, NY + 80, 72, C.ink);
    const n = Math.min(17, Math.floor(ph(t, CUT.end + 0.2, w(18, 'take')) * 17));
    ctx.strokeStyle = C.ink; ctx.lineWidth = 12; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const g = Math.floor(i / 5), j = i % 5, gx = NX + 135 + (g % 2) * 210, gy = NY + 190 + Math.floor(g / 2) * 190;
      ctx.beginPath(); if (j < 4) { ctx.moveTo(gx + j * 40, gy); ctx.lineTo(gx + j * 40 + 6, gy + 120); } else { ctx.moveTo(gx - 20, gy + 100); ctx.lineTo(gx + 160, gy + 20); } ctx.stroke();
    }
    // the fly sits next to the pad, rubbing its hands
    fly(ctx, 960, 560, 1.15, t, { rub: true, brow: 'smug', look: [-0.6, -0.3], shadow: false });
    ctx.restore();
    const ck = pop(t, w(18, 'how') - 0.1);
    if (ck > 0.01) { pill(ctx, 'TELL ME BELOW', TX, 470, { k: ck * bump(t, w(18, 'you')), size: 72, bg: C.yellow }); const by = 560 + Math.sin(t * 8) * 10; ctx.save(); ctx.globalAlpha = ck; ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.moveTo(TX - 40, by); ctx.lineTo(TX + 40, by); ctx.lineTo(TX, by + 50); ctx.closePath(); ctx.fill(); ctx.restore(); }
    pill(ctx, 'HOW MANY?', TX, 250, { k: pop(t, w(18, 'many') - 0.1) * bump(t, w(18, 'swings')), size: 100, bg: C.cream });
  };

  // ---------- captions: word-synced, yellow on the spoken word (outside the camera), in the text column ----------
  const CAPS = (() => { const out = []; P.forEach((p) => { const ws = p.w, tx = p.t.replace(/[^A-Za-z0-9'\- ]/g, ' ').split(/\s+/).filter(Boolean);
      const n = Math.min(tx.length, ws.length); let i = 0; while (i < n) { const len = Math.min(3, n - i); const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  function captions(ctx, t) {
    if (t < 1.75) return; // the hook text owns the first 1.5 s
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.25); if (!c) return;
    const size = 80, y = 900; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 22, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, 780 / total);
    const k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(TX, y); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04; const cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.lineJoin = 'round'; ctx.lineWidth = 16; ctx.strokeStyle = 'rgba(20,26,34,0.95)'; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.yellow : C.white; ctx.globalAlpha = on ? 1 : 0.55; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  // transitions: circle wipes, with two whip-pans for variety
  const ORDER = [['hook', 0, 'circle'], ['eyes', CUT.eyes, 'circle'], ['sloth', CUT.sloth, 'whip'], ['plan', CUT.plan, 'circle'], ['lab', CUT.lab, 'whip'], ['tenth', CUT.tenth, 'circle'], ['lands', CUT.lands, 'circle'], ['trick', CUT.trick, 'whip'], ['window', CUT.window, 'circle'], ['end', CUT.end, 'circle']];
  const WIPE = 0.36;
  let GR = null;
  function explainer(ctx, Wd, Hd, t) {
    ctx.save(); ctx.scale(Wd / W, Hd / HH);
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] - WIPE / 2) i++;
    const cur = ORDER[i], next = ORDER[i + 1];
    if (next && t >= next[1] - WIPE / 2) {
      const u = H.ease.inOut(ph(t, next[1] - WIPE / 2, next[1] + WIPE / 2));
      if (next[2] === 'whip') {
        ctx.save(); ctx.translate(-u * W, 0); S[cur[0]](ctx, t); ctx.restore();
        ctx.save(); ctx.translate((1 - u) * W, 0); S[next[0]](ctx, t); ctx.restore();
        ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI) * 0.35; ctx.fillStyle = C.white; for (let k = 0; k < 8; k++) ctx.fillRect(0, k * 140 + 40, W, 18); ctx.restore();
      } else {
        if (u < 1) { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
        ctx.save(); ctx.beginPath(); ctx.arc(W / 2, HH / 2, u * 1150, 0, TAU); ctx.clip(); S[next[0]](ctx, t); ctx.restore();
        if (u > 0 && u < 1) { ctx.strokeStyle = C.cream; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(W / 2, HH / 2, u * 1150, 0, TAU); ctx.stroke(); }
      }
    } else { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
    captions(ctx, t);
    ctx.restore();
    H.vignette(ctx, Wd, Hd, 0.18, '20,28,36');
    if (!GR || GR.width !== Wd || GR.height !== Hd) { GR = H.layer(Wd, Hd); const gc = GR.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 0.03 * 255, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.min(255, Math.abs(n) * (n > 0 ? 4 : 1.2)); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GR, 0, 0);
  }

  // ---------- sound: foley on every on-screen action ----------
  function scoreSound(k) {
    const popAt = (t, f = 620, g = 0.6, p = 0, minor = true) => k.play('pop', t, { f, gain: g, pan: p, minor });
    const wipe = (t) => { k.play('whoosh', t - 0.2, { dur: 0.45, gain: 0.6, top: 2200 }); };
    // fly buzz: a wobbling sawtooth hum (quiet, under the voice)
    const buzzAt = (t0, dur, f0 = 220, g = 0.05, pan = 0) => { const pts = []; for (let x = 0; x <= dur + 0.001; x += 0.08) pts.push([x, f0 + Math.sin(x * 23) * 18 + Math.sin(x * 7) * 10]); k.tone(t0, { f: pts, type: 'sawtooth', dur, gain: g, hold: dur * 0.85, filter: 'lowpass', f2: 1400, pan, minor: true }); };
    buzzAt(0, 1.6, 230, 0.05, 0.1); buzzAt(CUT.sloth, 0.9, 240, 0.035, -0.3);
    k.noise(0, { dur: CUT.eyes, color: 'pink', filter: 'lowpass', f: 600, gain: 0.05, a: 0.02 }); // room tone
    for (let i = 0; i < 6; i++) k.play('tock', 0.2 + i * 0.7, { f: 300, gain: 0.12, minor: true }); // hands rubbing
    k.play('whoosh', w(1, 'slow') - 0.3, { dur: 1.2, gain: 0.35, top: 900 });
    popAt(w(1, 'slow') - 0.15, 520, 0.7, 0, false);
    wipe(CUT.eyes);
    k.play('sparkle', w(2, 'eyes'), { n: 5, gain: 0.4 });
    for (let i = 0; i < 4; i++) k.play('tick', w(2, 'flicker') + i * 0.5, { f: 1800, gain: 0.25, pan: -0.5, minor: true });
    for (let i = 0; i < 16; i++) k.play('tick', w(2, 'flicker') + i * 0.125, { f: 3200, gain: 0.2, pan: 0.5, minor: true });
    popAt(w(2, 'four') - 0.12, 640, 0.8, 0, false); k.play('ding', w(2, 'faster'), { f: 'E5', gain: 0.2 });
    wipe(CUT.sloth);
    for (let i = 0; i < 3; i++) k.play('swish', CUT.sloth + 0.2 + i * 0.84, { dur: 0.2, gain: 0.7, pan: 0.3 });
    k.play('riser', w(3, 'hand') - 0.2, { dur: 0.6, gain: 0.25 });
    k.play('tock', w(4, 'sloth'), { f: 180, gain: 0.5 }); k.play('slap', w(4, 'sloth') + 0.05, { gain: 0.3 });
    k.tone(w(4, 'sloth') + 0.1, { f: [[0, 300], [0.8, 150]], type: 'triangle', dur: 0.9, gain: 0.05, minor: true }); // slow slide-whistle down
    wipe(CUT.plan);
    k.play('pop', CUT.plan + 0.1, { f: 420, gain: 0.6 }); k.play('stroke', CUT.plan + 0.5, { gain: 0.4, minor: true });
    k.play('ding', w(5, 'plan'), { f: 'G5', gain: 0.2 });
    wipe(CUT.lab);
    k.play('click', w(6, 'caltech') - 0.05, { gain: 0.4 }); popAt(w(6, 'caltech') - 0.1, 560, 0.6, 0, false);
    for (let i = 0; i < 14; i++) k.play('click', w(6, 'highspeed') + i * 0.06, { gain: 0.25, pan: -0.4, minor: true }); // film rattling
    k.play('shutter', w(6, 'cameras'), { gain: 0.5, pan: -0.4 });
    wipe(CUT.tenth);
    k.play('riser', CUT.tenth + 0.3, { dur: 1.5, gain: 0.2 });
    for (let i = 0; i < 20; i++) k.play('tick', w(7, 'spots') - 0.3 + i * 0.19, { f: 2400, gain: 0.15, minor: true }); // timer ticking
    popAt(w(7, 'spots') - 0.05, 760, 0.8, 0, false); k.play('blip', w(7, 'spots'), { f: 980, gain: 0.25 });
    k.play('tock', w(8, 'shifts'), { f: 380, gain: 0.4, pan: -0.3 }); k.play('tock', w(8, 'shifts') + 0.12, { f: 400, gain: 0.4, pan: 0.3 });
    k.play('swish', w(9, 'leans') - 0.05, { dur: 0.25, gain: 0.5, pan: 0.3 });
    k.play('jump', w(10, 'launches') - 0.05, { gain: 0.6 }); buzzAt(w(10, 'launches'), 1.2, 260, 0.06, 0.4);
    wipe(CUT.lands);
    k.play('whoosh', w(11, 'lands') - 0.5, { dur: 0.4, gain: 0.6 });
    k.play('impact', w(11, 'lands') - 0.12, { gain: 1.0 }); k.play('slap', w(11, 'lands') - 0.11, { gain: 0.9 });
    buzzAt(CUT.lands + 0.1, 1.4, 250, 0.04, 0.4);
    wipe(CUT.trick);
    k.play('ding', w(12, 'trick'), { f: 'C6', gain: 0.25 });
    popAt(w(13, 'dont') - 0.1, 460, 0.7, -0.3, false); k.play('stamp', w(13, 'fly') - 0.05, { gain: 0.6 }); k.play('error', w(13, 'fly'), { f: 'A3', gain: 0.18 });
    popAt(w(14, 'aim') - 0.1, 620, 0.7, 0.3, false); k.play('swish', w(14, 'ahead') - 0.1, { dur: 0.3, gain: 0.4 });
    k.play('jump', w(15, 'about') - 0.25, { gain: 0.4 }); k.play('slap', w(15, 'about') + 0.05, { gain: 0.8 }); k.play('bell', w(15, 'about') + 0.15, { f: 'E6', gain: 0.15, minor: true });
    wipe(CUT.window);
    k.play('roller', w(16, 'open') - 0.15, { gain: 0.3 }); k.play('click', w(16, 'open') - 0.15, { gain: 0.5 });
    buzzAt(w(16, 'window'), 1.6, 240, 0.045, 0.2);
    k.noise(w(16, 'window'), { dur: 2.5, color: 'pink', filter: 'highpass', f: 1500, gain: 0.04, a: 0.4 }); // outdoors air
    popAt(w(17, 'seriously') - 0.1, 600, 0.6, 0, false);
    wipe(CUT.end);
    for (let i = 0; i < 17; i++) k.play('stroke', CUT.end + 0.2 + i * (w(18, 'take') - CUT.end - 0.2) / 17, { gain: 0.25, minor: true }); // pencil tallies
    popAt(w(18, 'how') - 0.1, 520, 0.7, 0, false); k.play('ding', w(18, 'you'), { f: 'E5', gain: 0.22 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W; window.VIDEO_H = HH;
})();
