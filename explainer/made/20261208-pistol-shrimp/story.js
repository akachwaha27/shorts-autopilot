// ===== Flat-Vector Science (reef morning palette: aqua, sand, coral, kelp; no neon), vertical 1080x1920:
// "How does a shrimp your thumb's size fire a 4,700-degree bubble?" (Versluis et al., Science 2000; Lohse et al., Nature 2001) =====
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09!?°')); } catch (e) { /* render anyway */ }
  // ---------- BEATS: phrases.json from the Kokoro voiceover ----------
  const P = [{"s":0.25,"e":4.67,"t":"How does a shrimp your thumb's size fire a 4,700-degree bubble?","w":[["how",0.25],["does",0.52],["a",0.88],["shrimp",0.97],["your",1.51],["thumbs",1.87],["size",2.41],["fire",2.77],["a",3.14],["4700degree",3.23],["bubble",4.13]]},{"s":5.15,"e":6.27,"t":"It's the pistol shrimp.","w":[["its",5.15],["the",5.33],["pistol",5.52],["shrimp",5.89]]},{"s":6.51,"e":7.69,"t":"One of its claws is huge.","w":[["one",6.51],["of",6.69],["its",6.82],["claws",7.01],["is",7.32],["huge",7.44]]},{"s":7.9,"e":9.41,"t":"It snaps shut so fast,","w":[["it",7.9],["snaps",8.07],["shut",8.52],["so",8.87],["fast",9.05]]},{"s":9.55,"e":12.29,"t":"it fires a water jet at 90 kilometers an hour.","w":[["it",9.55],["fires",9.7],["a",10.08],["water",10.16],["jet",10.54],["at",10.77],["90",10.92],["kilometers",11.07],["an",11.83],["hour",11.98]]},{"s":12.48,"e":14.76,"t":"That jet rips the water open into a bubble.","w":[["that",12.48],["jet",12.75],["rips",12.95],["the",13.22],["water",13.42],["open",13.75],["into",14.02],["a",14.29],["bubble",14.36]]},{"s":15.72,"e":17.02,"t":"Then the bubble collapses.","w":[["then",15.72],["the",15.96],["bubble",16.14],["collapses",16.49]]},{"s":17.28,"e":20.5,"t":"For a split second, it's almost as hot as the Sun's surface.","w":[["for",17.28],["a",17.5],["split",17.57],["second",17.92],["its",18.35],["almost",18.57],["as",19.0],["hot",19.14],["as",19.36],["the",19.5],["suns",19.72],["surface",20.0]]},{"s":20.66,"e":23.25,"t":"A flash of light. A bang loud enough to jam sonar.","w":[["a",20.66],["flash",20.73],["of",21.07],["light",21.2],["a",21.54],["bang",21.61],["loud",21.88],["enough",22.16],["to",22.57],["jam",22.7],["sonar",22.91]]},{"s":23.44,"e":24.83,"t":"And the fish nearby? Stunned.","w":[["and",23.44],["the",23.62],["fish",23.8],["nearby",24.05],["stunned",24.41]]},{"s":25.63,"e":27.06,"t":"The shrimp never even touched it.","w":[["the",25.63],["shrimp",25.79],["never",26.11],["even",26.37],["touched",26.58],["it",26.95]]},{"s":27.59,"e":30.27,"t":"Lose the big claw? The small one becomes the new gun.","w":[["lose",27.59],["the",27.85],["big",28.05],["claw",28.24],["the",28.5],["small",28.7],["one",29.03],["becomes",29.22],["the",29.68],["new",29.88],["gun",30.07]]},{"s":30.39,"e":32.2,"t":"So if your hand could snap like that,","w":[["so",30.39],["if",30.51],["your",30.64],["hand",30.89],["could",31.14],["snap",31.45],["like",31.7],["that",31.95]]},{"s":32.33,"e":33.79,"t":"what's the first thing you'd zap?","w":[["whats",32.33],["the",32.62],["first",32.79],["thing",33.09],["youd",33.38],["zap",33.61]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.t }));
  const w = (i, word) => { const x = P[i].w.find((q) => q[0] === word); if (!x) throw new Error('no word ' + word + ' in ' + i); return x[1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = { name: 4.9, snap: 7.8, bubble: 12.4, collapse: 15.35, flash: 20.58, fish: 23.35, regrow: 27.33, end: 30.33 };

  // ---------- helpers ----------
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, end) => H.ease.back(ph(t, a, a + 0.3)) * (end == null ? 1 : 1 - ph(t, end, end + 0.25));
  const bump = (t, t0) => (t > t0 && t < t0 + 0.35 ? 1 + 0.14 * Math.sin(ph(t, t0, t0 + 0.35) * Math.PI) : 1);
  const C = {
    ink: '#1f2f3a', white: '#ffffff', cream: '#fff7e6', yellow: '#ffd84a', sand: '#f1d9a6', sand2: '#e2c185',
    aqua0: '#8fdcdc', aqua1: '#2f86a3', deep0: '#3f8fb0', deep1: '#1d4f73', kelp: '#5aa36d', kelp2: '#3f8656', coralP: '#f49aa6', coralP2: '#e2717f',
    rock: '#7c8fa0', rock2: '#5f7283',
    sh: '#ef7d57', shD: '#d4603d', shL: '#f7a37f', claw: '#e5583f', clawD: '#bd4130', tip: '#fff0d8',
    fish: '#ffc94a', fishD: '#f0a52c', fishFin: '#5bb7d8', skin: '#f2b88f', skinS: '#dc9b72', red: '#d9473a', teal: '#2f7f86', navy: '#2c4766',
    sun: '#ffb43a', sun2: '#ffd36b',
  };
  const rr = (ctx, x, y, w_, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w_, h, r); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const ell = (ctx, x, y, rx, ry, rot, col) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(15,40,60,0.15)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, wt = 700) => `${wt} ${size}px "Fredoka"`;
  const text = (ctx, s, x, y, size, col, wt = 700, align = 'center') => { ctx.save(); ctx.font = font(size, wt); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size, wt = 700) => { ctx.save(); ctx.font = font(size, wt); const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const pill = (ctx, s, x, y, o = {}) => {
    const k = o.k ?? 1; if (k <= 0.01) return;
    const size = o.size || 56, padX = size * 0.6, h = size * 1.6;
    const wd = measure(ctx, s, size) + padX * 2;
    x = H.clamp(x, wd / 2 + 40, W - wd / 2 - 40);
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); if (o.rot) ctx.rotate(o.rot);
    longShadow(ctx, (c) => { ctx.fillStyle = c || o.bg || C.cream; rr(ctx, -wd / 2, -h / 2, wd, h, o.square ? 16 : h / 2); ctx.fill(); }, o.sh ?? 15);
    text(ctx, s, 0, 4, size, o.col || C.ink);
    ctx.restore();
  };
  const sky = (ctx, c0, c1) => { const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, HH + 600); };
  const cam = (ctx, t, o) => {
    const u = EI(t, o.a, o.b); let z = H.lerp(o.z0 ?? 1, o.z1 ?? 1.08, u);
    (o.punch || []).forEach((tp) => { z *= 1 + 0.045 * H.ease.out(ph(t, tp - 0.05, tp + 0.2)) * (1 - 0.6 * ph(t, tp + 0.4, tp + 1.2)); });
    const cx = o.cx ?? 540, cy = o.cy ?? 900;
    const dx = H.lerp(0, o.dx || 0, u) + Math.sin(t * 0.9) * 14, dy = H.lerp(0, o.dy || 0, u) + Math.cos(t * 0.67) * 11;
    ctx.translate(cx + dx, cy + dy); ctx.rotate(Math.sin(t * 0.4) * 0.005 + (o.rot || 0) * u); ctx.scale(z, z); ctx.translate(-cx, -cy);
  };

  // ---------- underwater world ----------
  function bubbles(ctx, t, n, seed, x0, x1, alpha = 0.45) {
    const r = H.rng(seed); ctx.save(); ctx.fillStyle = `rgba(255,255,255,${alpha})`;
    for (let i = 0; i < n; i++) { const bx = H.lerp(x0, x1, r()), sp = r.range(60, 140), rad = r.range(6, 18), ph0 = r() * 3000;
      const y = HH + 100 - ((t * sp + ph0) % (HH + 300)); ctx.beginPath(); ctx.arc(bx + Math.sin(t * 1.5 + i) * 12, y, rad, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  function rays(ctx, t, alpha = 0.12) {
    ctx.save(); ctx.fillStyle = `rgba(255,255,240,${alpha})`;
    for (let i = 0; i < 5; i++) { const x = 80 + i * 230 + Math.sin(t * 0.5 + i) * 40; ctx.beginPath(); ctx.moveTo(x, -200); ctx.lineTo(x + 90, -200); ctx.lineTo(x + 300, 1500); ctx.lineTo(x + 120, 1500); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  }
  function kelp(ctx, x, y, h, t, col, seed = 0) {
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 30;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let i = 1; i <= 8; i++) { const u = i / 8; ctx.lineTo(x + Math.sin(t * 1.2 + u * 4 + seed) * 30 * u, y - h * u); }
    ctx.stroke();
    ctx.fillStyle = col; for (let i = 2; i < 8; i++) { const u = i / 8, px = x + Math.sin(t * 1.2 + u * 4 + seed) * 30 * u, py = y - h * u; ell(ctx, px + (i % 2 ? 34 : -34), py, 40, 16, (i % 2 ? -0.5 : 0.5) + Math.sin(t * 1.5 + i) * 0.1, col); }
    ctx.restore();
  }
  function coral(ctx, x, y, s, col, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 34;
    const br = (x0, y0, a, len, d) => { if (d > 3) return; const x1 = x0 + Math.cos(a) * len, y1 = y0 + Math.sin(a) * len; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); circle(ctx, x1, y1, 22 - d * 3, col); br(x1, y1, a - 0.5 + Math.sin(t + d) * 0.03, len * 0.72, d + 1); br(x1, y1, a + 0.45, len * 0.7, d + 1); };
    br(0, 0, -Math.PI / 2, 120, 0); ctx.restore();
  }
  function reef(ctx, t, groundY = 1200, c0 = C.aqua0, c1 = C.aqua1) {
    sky(ctx, c0, c1); rays(ctx, t);
    ctx.save(); ctx.globalAlpha = 0.35; kelp(ctx, 120, groundY + 40, 700, t, '#4d9a8a', 1); kelp(ctx, 980, groundY + 40, 820, t, '#4d9a8a', 2.5); ctx.restore();
    bubbles(ctx, t, 10, 11, 0, W, 0.3);
    ctx.fillStyle = C.sand; ctx.beginPath(); ctx.moveTo(-300, groundY); ctx.bezierCurveTo(300, groundY - 50, 700, groundY + 40, W + 300, groundY - 20); ctx.lineTo(W + 300, HH + 300); ctx.lineTo(-300, HH + 300); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.sand2; for (let i = 0; i < 14; i++) { const r = H.rng(i + 40); ell(ctx, r() * W, groundY + 120 + r() * 600, 26, 9, 0, C.sand2); }
    coral(ctx, 90, groundY + 30, 1.1, C.coralP, t); coral(ctx, 1000, groundY + 10, 0.9, C.coralP2, t + 1);
    kelp(ctx, 220, groundY + 60, 380, t, C.kelp, 0.3); kelp(ctx, 870, groundY + 60, 440, t, C.kelp2, 1.7);
  }

  // ---------- the pistol shrimp (side view, facing right, flat, no outlines) ----------
  // local units: carapace centre at (0,0); big claw tip at about (575, 95)
  // o: open 0..1 (big claw dactyl), big 0..1 (big claw scale; 0 = gone), small 0..1 (small claw scale), look [x,y], blink, flick
  function claw(ctx, s_, open, t, o = {}) {
    // drawn from the shoulder at (110, 40); s_ scales the whole claw
    ctx.save(); ctx.translate(110, 40); ctx.scale(s_, s_); ctx.translate(-110, -40);
    const col = o.col || C.claw, colD = o.colD || C.clawD;
    // merus (arm)
    ctx.strokeStyle = col; ctx.lineWidth = 54; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(110, 40); ctx.lineTo(235, 70); ctx.stroke();
    ctx.strokeStyle = colD; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(140, 62); ctx.lineTo(225, 84); ctx.stroke();
    // palm
    ell(ctx, 360, 60, 150, 84, -0.08, col);
    ell(ctx, 350, 92, 120, 40, -0.08, colD);
    ell(ctx, 320, 30, 70, 22, -0.15, 'rgba(255,255,255,0.22)');
    // fixed finger (pollex), lower
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(470, 60); ctx.quadraticCurveTo(560, 70, 590, 110); ctx.quadraticCurveTo(540, 128, 460, 120); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.tip; ctx.beginPath(); ctx.moveTo(560, 92); ctx.quadraticCurveTo(582, 100, 590, 110); ctx.quadraticCurveTo(575, 116, 556, 116); ctx.closePath(); ctx.fill();
    // socket
    ell(ctx, 492, 72, 18, 10, 0, colD);
    // dactyl (movable finger), hinged at (465, 22); closed angle 0, open -0.95
    ctx.save(); ctx.translate(465, 22); ctx.rotate(-0.95 * open);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-10, -26); ctx.quadraticCurveTo(80, -40, 128, 50); ctx.quadraticCurveTo(70, 46, 0, 24); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.tip; ctx.beginPath(); ctx.moveTo(104, 14); ctx.quadraticCurveTo(122, 30, 128, 50); ctx.quadraticCurveTo(112, 48, 98, 40); ctx.closePath(); ctx.fill();
    ell(ctx, 30, 30, 18, 12, 0.3, colD); // plunger
    circle(ctx, 0, 0, 16, colD);
    ctx.restore();
    ctx.restore();
  }
  function shrimp(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(s, s);
    const br = Math.sin(t * 2.6 + (o.seed || 0)) * 4;
    const open = o.open ?? 0.25 + Math.sin(t * 1.7) * 0.08, big = o.big ?? 1, small = o.small ?? 0.38;
    // ground shadow
    if (o.shadow !== false) { ctx.save(); ctx.globalAlpha = 0.16; ell(ctx, 40, 190, 420, 26, 0, '#18303c'); ctx.restore(); }
    // antennae (behind), long and wavy
    ctx.strokeStyle = C.shD; ctx.lineCap = 'round';
    for (let k = 0; k < 2; k++) {
      const wig = Math.sin(t * 2.2 + k * 1.3) * 26 + (o.flick ? Math.sin(t * 14) * 10 : 0);
      ctx.lineWidth = 7 - k * 2; ctx.beginPath(); ctx.moveTo(210, -48); ctx.bezierCurveTo(330, -170 - k * 40, 430 + wig, -230 - k * 30, 560 + wig * 1.4, -300 + k * 90); ctx.stroke();
    }
    ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(220, -30); ctx.quadraticCurveTo(300, -90, 360 + Math.sin(t * 3) * 10, -70); ctx.moveTo(222, -26); ctx.quadraticCurveTo(300, -60, 365 + Math.sin(t * 3.4) * 10, -40); ctx.stroke();
    // walking legs (behind), little steps
    ctx.strokeStyle = C.shD; ctx.lineWidth = 9;
    for (let i = 0; i < 4; i++) { const lx = -30 + i * 42, st = Math.sin(t * 3 + i * 1.4) * 8; ctx.beginPath(); ctx.moveTo(lx, 70); ctx.lineTo(lx + 18 + st, 130); ctx.lineTo(lx + 8 + st, 182); ctx.stroke(); }
    // swimmerets under the abdomen, paddling
    for (let i = 0; i < 4; i++) { const lx = -300 + i * 62, st = Math.sin(t * 6 + i) * 10; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(lx, 70); ctx.lineTo(lx - 6 + st, 128); ctx.stroke(); }
    // small claw (behind the body)
    if (small > 0.01) claw(ctx, small, 0.2 + Math.sin(t * 2.4) * 0.15, t, { col: C.shL, colD: C.shD });
    // body with long shadow
    const body = (c) => {
      // tail fan
      for (let k = -1; k <= 1; k++) { ctx.save(); ctx.translate(-360, 20 + br * 0.5); ctx.rotate(Math.PI + k * 0.45 + Math.sin(t * 2 + k) * 0.05); ell(ctx, 60, 0, 70, 26, 0, c || (k ? C.shL : C.sh)); ctx.restore(); }
      // abdomen segments
      for (let i = 0; i < 5; i++) { const sx = -310 + i * 62, sy = 22 + Math.pow((4 - i) / 4, 2) * 22 + br * (1 - i / 5) * 0.6; ell(ctx, sx, sy, 50, 66 - (4 - i) * 4, 0, c || (i % 2 ? C.sh : C.shL)); }
      // carapace
      ell(ctx, 30, br * 0.3, 160, 98, -0.03, c || C.sh);
      // hood + rostrum
      ell(ctx, 165, -18 + br * 0.3, 78, 62, -0.1, c || C.sh);
    };
    longShadow(ctx, body, 18);
    // segment bands + carapace highlight
    ctx.fillStyle = 'rgba(190,70,40,0.35)'; for (let i = 0; i < 5; i++) { const sx = -310 + i * 62, sy = 22 + Math.pow((4 - i) / 4, 2) * 22; rr(ctx, sx + 30, sy - 50, 12, 100, 6); ctx.fill(); }
    ell(ctx, 10, -48 + br * 0.3, 100, 22, -0.05, 'rgba(255,255,255,0.25)');
    ell(ctx, 30, 60 + br * 0.3, 130, 26, 0, 'rgba(190,70,40,0.25)');
    // eye under the hood (pistol shrimps have hooded eyes; ours peeks out for the cartoon)
    const lk = o.look || [0.6, 0];
    const bl = (o.blink ?? (((t + (o.seed || 0)) % 3.3) < 0.13)) ? 0.12 : 1;
    ell(ctx, 192, -38 + br * 0.3, 30, 30 * bl, 0, C.white);
    if (bl > 0.5) { circle(ctx, 194 + lk[0] * 12, -38 + br * 0.3 + lk[1] * 12, o.dizzy ? 0 : 15, C.ink); circle(ctx, 188 + lk[0] * 12, -44 + br * 0.3 + lk[1] * 12, 5, C.white); }
    // brow
    ctx.strokeStyle = C.shD; ctx.lineWidth = 9; ctx.beginPath(); const bv = o.brow === 'fierce' ? 14 : o.brow === 'worried' ? -12 : 0; ctx.moveTo(162, -80 - bv * 0.5); ctx.lineTo(222, -76 + bv); ctx.stroke();
    // big claw (front)
    if (big > 0.01) claw(ctx, big, open, t);
    ctx.restore();
  }
  // world position of the big claw tip
  const tipOf = (x, y, s, r = 0) => [x + (590 * Math.cos(r) - 108 * Math.sin(r)) * s, y + (590 * Math.sin(r) + 108 * Math.cos(r)) * s];

  // ---------- props ----------
  function fishy(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(o.flip ? -s : s, s);
    const wag = Math.sin(t * (o.stunned ? 2 : 9)) * (o.stunned ? 0.1 : 0.3);
    longShadow(ctx, (c) => {
      ctx.save(); ctx.translate(-110, 0); ctx.rotate(wag); ctx.fillStyle = c || C.fishD; ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-80, -60); ctx.lineTo(-80, 60); ctx.closePath(); ctx.fill(); ctx.restore();
      ell(ctx, 0, 0, 130, 92, 0, c || C.fish);
    }, 12);
    ctx.fillStyle = C.fishFin; ctx.beginPath(); ctx.moveTo(-40, -86); ctx.quadraticCurveTo(10, -150, 50, -84); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 2; i++) { rr(ctx, -30 + i * 40, -80, 18, 160, 9); ctx.fill(); }
    ell(ctx, 10, 30, 30, 16, 0.4 + Math.sin(t * 6) * 0.3, C.fishFin);
    if (o.stunned) { ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(70, -20, 20, t * 6, t * 6 + 4.6); ctx.stroke(); }
    else { circle(ctx, 70, -20, 24, C.white); circle(ctx, 76, -20, 12, C.ink); }
    ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); if (o.stunned) { ctx.moveTo(100, 30); ctx.quadraticCurveTo(110, 20, 120, 34); } else { ctx.arc(108, 22, 12, 0.2 * Math.PI, 0.8 * Math.PI); } ctx.stroke();
    ctx.restore();
  }
  function star(ctx, x, y, r, col) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, rr_ = i % 2 ? r * 0.45 : r; ctx.lineTo(Math.cos(a) * rr_, Math.sin(a) * rr_); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
  function stars(ctx, x, y, t, n = 4, R = 110) { for (let i = 0; i < n; i++) { const a = t * 4 + i * TAU / n; star(ctx, x + Math.cos(a) * R, y + Math.sin(a) * R * 0.3, 22, C.yellow); } }
  function burst(ctx, x, y, r, col, k, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.beginPath(); for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, rr_ = i % 2 ? r * 0.62 : r; ctx.lineTo(Math.cos(a) * rr_, Math.sin(a) * rr_); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
  const speedLines = (ctx, x, y, ang, len, n, col, t, lw = 10) => { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = lw; ctx.beginPath(); for (let i = 0; i < n; i++) { const off = (i - (n - 1) / 2) * 34, j = ((t * 6 + i * 0.37) % 1) * 40; ctx.moveTo(-len - j, off); ctx.lineTo(-len * 0.35 - j, off); } ctx.stroke(); ctx.restore(); };
  function thumb(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 1.3) * 0.02);
    longShadow(ctx, (c) => { ctx.fillStyle = c || C.skin; rr(ctx, -95, -520, 190, 760, 95); ctx.fill(); }, 16);
    ctx.fillStyle = C.skinS; rr(ctx, -70, -500, 140, 170, 60); ctx.fill(); // nail bed
    ctx.fillStyle = '#ffe3d2'; rr(ctx, -58, -490, 116, 140, 52); ctx.fill(); // nail
    ctx.strokeStyle = C.skinS; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-50, -220); ctx.quadraticCurveTo(0, -205, 50, -220); ctx.moveTo(-40, -190); ctx.quadraticCurveTo(0, -178, 40, -190); ctx.stroke();
    ctx.restore();
  }
  function thermo(ctx, x, y, h, level, t) {
    // level 0..1
    longShadow(ctx, (c) => { ctx.fillStyle = c || C.cream; rr(ctx, x - 46, y - h, 92, h + 20, 46); ctx.fill(); circle(ctx, x, y + 40, 80, c || C.cream); }, 14);
    ctx.fillStyle = '#e8dccb'; rr(ctx, x - 22, y - h + 24, 44, h, 22); ctx.fill();
    const lh = (h - 30) * level; ctx.fillStyle = C.red; rr(ctx, x - 22, y - lh, 44, lh + 30, 22); ctx.fill(); circle(ctx, x, y + 40, 58, C.red);
    ctx.fillStyle = C.ink; for (let i = 1; i < 6; i++) ctx.fillRect(x + 30, y - h * i / 6, 26, 7);
    ell(ctx, x - 22, y + 20, 14, 22, 0.3, 'rgba(255,255,255,0.4)');
  }
  function sunIcon(ctx, x, y, r, t, k = 1) {
    if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(t * 0.4);
    ctx.fillStyle = C.sun2; for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate(i * TAU / 12); ctx.beginPath(); ctx.moveTo(-r * 0.18, -r * 1.05); ctx.lineTo(0, -r * 1.45); ctx.lineTo(r * 0.18, -r * 1.05); ctx.closePath(); ctx.fill(); ctx.restore(); }
    ctx.rotate(-t * 0.4); circle(ctx, 0, 0, r, C.sun); circle(ctx, -r * 0.3, -r * 0.3, r * 0.25, 'rgba(255,255,255,0.35)');
    ctx.fillStyle = C.ink; circle(ctx, -r * 0.3, r * 0.05, r * 0.08, C.ink); circle(ctx, r * 0.3, r * 0.05, r * 0.08, C.ink);
    ctx.strokeStyle = C.ink; ctx.lineWidth = r * 0.06; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, r * 0.2, r * 0.3, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.restore();
  }
  function sub(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y + Math.sin(t * 1.1) * 8); ctx.scale(s, s);
    longShadow(ctx, (c) => { ell(ctx, 0, 0, 240, 80, 0, c || '#f2c14e'); ctx.fillStyle = c || '#f2c14e'; rr(ctx, -50, -140, 120, 90, 24); ctx.fill(); }, 12);
    ctx.fillStyle = '#d9a73a'; ctx.fillRect(10, -200, 14, 70); ctx.fillRect(10, -200, 50, 14);
    for (let i = 0; i < 3; i++) { circle(ctx, -100 + i * 80, 0, 26, '#3f6e8c'); circle(ctx, -108 + i * 80, -8, 8, 'rgba(255,255,255,0.6)'); }
    ctx.save(); ctx.translate(-240, 0); ctx.rotate(t * 8); ctx.fillStyle = '#9a7a2a'; ell(ctx, 0, 0, 14, 60, 0, '#9a7a2a'); ctx.restore();
    ctx.restore();
  }

  const S = {};
  const HOOK_SH = [470, 1080, 1.0, -0.36];
  S.hook = (ctx, t) => {
    reef(ctx, t, 1230);
    ctx.save(); cam(ctx, t, { a: 0, b: CUT.name, z0: 1.0, z1: 1.07, cx: 540, cy: 1000, punch: [w(0, 'thumbs'), w(0, '4700degree')] });
    // thumb rises in for scale on "thumb's size"
    const th = EO(t, w(0, 'thumbs') - 0.35, w(0, 'thumbs') + 0.2) * (1 - EI(t, w(0, 'fire') + 0.1, w(0, 'fire') + 0.6));
    if (th > 0) thumb(ctx, 840, H.lerp(2400, 1640, th), 0.85, t);
    const [sx, sy, ss, sr] = HOOK_SH;
    const cock = EO(t, w(0, 'fire') - 0.3, w(0, 'fire'));
    const tS = w(0, '4700degree') - 0.05, snapped = t >= tS;
    const open = snapped ? 0.05 + 0.6 * EI(t, tS + 0.5, tS + 1.4) : H.lerp(0.25 + Math.sin(t * 1.7) * 0.08, 0.95, cock);
    shrimp(ctx, sx, sy, ss, t, { rot: sr, open, brow: t > w(0, 'fire') - 0.3 ? 'fierce' : null, look: [0.9, 0.2] });
    // bubble at the tip: a calm bubble from frame 0, then the snap makes it bloom
    const [bx, by] = tipOf(sx, sy, ss, sr);
    const bk = snapped ? H.ease.back(ph(t, tS, tS + 0.25)) : 0;
    const wob = 1 + Math.sin(t * 7) * 0.05;
    ctx.save(); ctx.globalAlpha = 0.9; circle(ctx, bx + 70, by - 10, (34 + 50 * bk) * wob, 'rgba(255,255,255,0.55)'); circle(ctx, bx + 58, by - 24, (10 + 14 * bk) * wob, 'rgba(255,255,255,0.9)'); ctx.restore();
    if (snapped) { burst(ctx, bx + 70, by - 10, 150, 'rgba(255,240,200,0.85)', H.ease.out(ph(t, tS, tS + 0.15)) * (1 - ph(t, tS + 0.2, tS + 0.6)), t); speedLines(ctx, bx + 60, by, 0, 130, 3, C.white, t, 8); }
    ctx.restore();
    // temperature tag on "4,700-degree"
    pill(ctx, '4,700 °C', 760, 1490, { k: pop(t, tS - 0.05) * bump(t, w(0, 'bubble')), size: 104, bg: C.red, col: C.cream, rot: -0.04, square: true });
    // hook text: full size, full opacity at t = 0, gone by 1.65 s
    if (t < 1.7) {
      const k = 1 - ph(t, 1.45, 1.65);
      ctx.save(); ctx.globalAlpha = k; ctx.translate(540, 360); const s_ = 1 + Math.sin(t * 5) * 0.02; ctx.scale(s_, s_); ctx.rotate(-0.03);
      longShadow(ctx, (c) => { ctx.fillStyle = c || C.yellow; rr(ctx, -450, -160, 900, 320, 48); ctx.fill(); }, 20);
      text(ctx, 'HOTTER THAN', 0, -62, 116, C.ink); text(ctx, 'LAVA?!', 0, 68, 150, C.clawD);
      ctx.restore();
    }
  };
  S.name = (ctx, t) => {
    reef(ctx, t, 1260, '#a6e3d6', '#3d93a0');
    const tH = w(2, 'huge');
    ctx.save(); cam(ctx, t, { a: CUT.name, b: CUT.snap, z0: 1.05, z1: 1.14, cx: 600, cy: 1000, punch: [w(1, 'pistol'), tH] });
    // the shrimp walks on, claw grows on "huge"
    const walk = EO(t, CUT.name - 0.2, CUT.name + 0.8);
    const grow = 1 + 0.12 * H.ease.back(ph(t, tH - 0.15, tH + 0.2));
    const NX = H.lerp(220, 290, walk); shrimp(ctx, NX, 1040, 0.95, t, { big: grow, open: 0.35 + Math.sin(t * 2.2) * 0.12, look: [-0.2, -0.6], seed: 1.3 });
    // highlight ring around the big claw
    const ring = pop(t, w(2, 'claws') - 0.1);
    if (ring > 0.01) { ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 14; ctx.setLineDash([30, 22]); ctx.lineDashOffset = -t * 60; ctx.globalAlpha = ring; ctx.beginPath(); ctx.ellipse(NX + 0.95 * (110 + 250 * grow), 1040 + 0.95 * 60, 260 * grow * ring, 160 * grow * ring, -0.08, 0, TAU); ctx.stroke(); ctx.restore(); }
    ctx.restore();
    pill(ctx, 'PISTOL SHRIMP', 540, 330, { k: pop(t, w(1, 'pistol') - 0.15) * bump(t, w(1, 'shrimp')), size: 96, bg: C.cream });
    pill(ctx, 'ONE GIANT CLAW', 540, 1500, { k: pop(t, tH - 0.15), size: 72, bg: C.yellow, rot: 0.03 });
  };
  S.snap = (ctx, t) => {
    // close-up on the claw: deeper water, the claw fills the frame
    sky(ctx, C.deep0, C.deep1); rays(ctx, t, 0.07); bubbles(ctx, t, 12, 21, 0, W, 0.25);
    const tSnap = w(3, 'shut') - 0.04, tJet = w(4, 'jet') - 0.2;
    const shake = t > tSnap && t < tSnap + 0.3 ? Math.sin(t * 90) * 14 * (1 - ph(t, tSnap, tSnap + 0.3)) : 0;
    ctx.save(); ctx.translate(shake, 0); cam(ctx, t, { a: CUT.snap, b: CUT.bubble, z0: 1.0, z1: 1.08, cx: 500, cy: 960, punch: [tSnap, w(4, '90')] });
    // claw only, drawn big: open slowly (cocking), slam shut, reopen a little, snap again before the jet
    const cock = EI(t, CUT.snap, w(3, 'snaps') + 0.2);
    let open = t < tSnap ? H.lerp(0.3, 1, cock) : 0.02 + 0.06 * Math.sin(t * 3) ** 2;
    ctx.save(); ctx.translate(-560, 780); ctx.scale(1.9, 1.9);
    shrimp(ctx, 0, 0, 1, t, { open, look: [1, 0], brow: 'fierce', shadow: false, small: 0.0 });
    ctx.restore();
    // plunger label while cocking
    const pl = pop(t, w(3, 'snaps') - 0.1, tSnap + 0.4);
    if (pl > 0.01) { ctx.save(); ctx.globalAlpha = pl; ctx.strokeStyle = C.cream; ctx.lineWidth = 8; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.arc(-560 + 1.9 * 495, 780 + 1.9 * 50, 80, 0, TAU); ctx.stroke(); ctx.restore(); }
    // SNAP burst
    const sk = t >= tSnap ? H.ease.back(ph(t, tSnap, tSnap + 0.2)) * (1 - ph(t, tSnap + 0.7, tSnap + 1.0)) : 0;
    const [tx, ty] = [-560 + 1.9 * 590, 780 + 1.9 * 108];
    burst(ctx, tx + 40, ty - 40, 190, C.yellow, sk, 0.1);
    if (sk > 0.01) text(ctx, 'SNAP!', tx + 40, ty - 36, 84 * sk, C.ink);
    // the water jet: a fast stream of streaks shooting right from the tip
    const jk = EO(t, tJet - 0.1, tJet + 0.3);
    if (jk > 0) {
      ctx.save(); ctx.globalAlpha = jk;
      ctx.fillStyle = 'rgba(220,245,255,0.75)'; ctx.beginPath(); ctx.moveTo(tx, ty - 26); ctx.lineTo(tx + 700 * jk, ty - 60); ctx.lineTo(tx + 700 * jk, ty + 60); ctx.lineTo(tx, ty + 26); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = C.white; ctx.lineCap = 'round'; ctx.lineWidth = 10;
      for (let i = 0; i < 9; i++) { const u = ((t * 2.6 + i / 9) % 1), xx = tx + u * 700 * jk, yy = ty + (i % 3 - 1) * 26 * (0.5 + u); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 90, yy + (i % 3 - 1) * 6); ctx.stroke(); }
      ctx.restore();
    }
    ctx.restore();
    // speedometer counting to 90 km/h
    const sp = Math.round(90 * EO(t, tJet, w(4, '90') + 0.1));
    pill(ctx, `${sp} KM/H`, 540, 1500, { k: pop(t, tJet - 0.05) * bump(t, w(4, '90')), size: 110, bg: C.cream, square: true });
    pill(ctx, 'WATER JET', 540, 330, { k: pop(t, w(4, 'water') - 0.15), size: 84, bg: C.yellow });
  };
  S.bubble = (ctx, t) => {
    // slow-motion lab view: a grid behind the bubble so the growth reads
    sky(ctx, '#d8f0f2', '#9dd0d8');
    ctx.strokeStyle = 'rgba(40,110,130,0.14)'; ctx.lineWidth = 4; ctx.beginPath(); for (let x = 0; x < W + 100; x += 90) { ctx.moveTo(x, -100); ctx.lineTo(x, HH + 100); } for (let y = 0; y < HH + 100; y += 90) { ctx.moveTo(-100, y); ctx.lineTo(W + 100, y); } ctx.stroke();
    const tR = w(5, 'rips') - 0.1, tB = w(5, 'bubble') - 0.1;
    ctx.save(); cam(ctx, t, { a: CUT.bubble, b: CUT.collapse, z0: 1.0, z1: 1.1, cx: 560, cy: 900, punch: [tR, tB] });
    // claw tip at left, jet streaming right
    ctx.save(); ctx.translate(-560, 700); ctx.scale(1.3, 1.3); shrimp(ctx, 0, 0, 1, t, { open: 0.03, shadow: false, small: 0, look: [1, 0] }); ctx.restore();
    const tx = -560 + 1.3 * 590, ty = 700 + 1.3 * 108;
    ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.moveTo(tx, ty - 22); ctx.lineTo(tx + 260, ty - 40); ctx.lineTo(tx + 260, ty + 40); ctx.lineTo(tx, ty + 22); ctx.closePath(); ctx.fill(); ctx.restore();
    // the water tears open: a bubble grows in front of the jet (cavitation), with ripples
    const g = EO(t, tR - 0.1, tB + 0.3);
    const bx = tx + 420, by = ty, R = 40 + 230 * g + Math.sin(t * 6) * 6 * g;
    for (let i = 0; i < 3; i++) { const u = ((t * 0.8 + i / 3) % 1); ctx.save(); ctx.globalAlpha = (1 - u) * 0.4 * g; ctx.strokeStyle = C.teal; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(bx, by, R + u * 220, 0, TAU); ctx.stroke(); ctx.restore(); }
    // tear marks: the water pulled apart
    if (g > 0.05) { ctx.save(); ctx.strokeStyle = 'rgba(30,90,110,0.5)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + 0.2; ctx.beginPath(); ctx.moveTo(bx + Math.cos(a) * (R + 20), by + Math.sin(a) * (R + 20)); ctx.lineTo(bx + Math.cos(a) * (R + 70 * g), by + Math.sin(a) * (R + 70 * g)); ctx.stroke(); } ctx.restore(); }
    longShadow(ctx, (c) => circle(ctx, bx, by, R, c || 'rgba(255,255,255,0.85)'), 14, 'rgba(20,70,90,0.12)');
    circle(ctx, bx, by, R * 0.86, 'rgba(225,246,250,0.95)');
    ell(ctx, bx - R * 0.35, by - R * 0.4, R * 0.28, R * 0.16, -0.6, C.white);
    // "nearly empty inside" dots fading out
    ctx.restore();
    pill(ctx, 'SLOW MOTION', 540, 330, { k: pop(t, CUT.bubble + 0.05, tB - 0.2), size: 80, bg: C.cream });
    pill(ctx, 'BUBBLE', 540, 330, { k: pop(t, tB - 0.1) * bump(t, tB + 0.1), size: 100, bg: C.yellow, rot: -0.03 });
  };
  S.collapse = (ctx, t) => {
    // dark slow-motion stage: the bubble crushes in, then heat
    sky(ctx, '#2c5f7f', '#16384f');
    ctx.save(); ctx.globalAlpha = 0.15; for (let i = 0; i < 6; i++) circle(ctx, 120 + i * 170, 240 + (i % 2) * 70, 24, C.white); ctx.restore();
    const tC = w(6, 'collapses') - 0.05, tHot = w(7, 'hot') - 0.1, tSun = w(7, 'suns') - 0.15;
    ctx.save(); cam(ctx, t, { a: CUT.collapse, b: CUT.flash, z0: 1.0, z1: 1.12, cx: 540, cy: 860, punch: [tC, tSun] });
    const bx = 540, by = 860;
    const sq = EI(t, tC - 0.15, tC + 0.35); // 0 big -> 1 crushed
    const R = H.lerp(330, 18, sq);
    // water pushing in: arrows
    if (sq > 0 && sq < 1) { for (let i = 0; i < 8; i++) { const a = i * TAU / 8, d = R + 60 + (1 - sq) * 100; ctx.save(); ctx.translate(bx + Math.cos(a) * d, by + Math.sin(a) * d); ctx.rotate(a + Math.PI); ctx.fillStyle = C.cream; ctx.beginPath(); ctx.moveTo(40, 0); ctx.lineTo(-10, -26); ctx.lineTo(-10, 26); ctx.closePath(); ctx.fill(); ctx.fillRect(-60, -9, 55, 18); ctx.restore(); } }
    // the hot point: grows warm colours after the collapse
    const heat = EO(t, tC + 0.2, tHot + 0.4);
    if (heat > 0) { for (let i = 3; i >= 0; i--) { circle(ctx, bx, by, (30 + i * 46) * heat * (1 + Math.sin(t * 9 + i) * 0.05), ['#ffe7a6', '#ffc35a', '#ff9a3c', '#e2583a'][i] + (i === 3 ? '88' : '')); } }
    circle(ctx, bx, by, R, sq < 1 ? 'rgba(235,248,252,0.9)' : 'rgba(0,0,0,0)');
    // the Sun appears beside it for comparison
    const sk = pop(t, tSun - 0.1);
    sunIcon(ctx, 810, 470, 110, t, sk);
    if (sk > 0.01) { ctx.save(); ctx.globalAlpha = sk; text(ctx, '≈', 670, 640, 120, C.cream); ctx.restore(); }
    ctx.restore();
    // thermometer on the left fills up over "almost as hot"
    const lev = EO(t, w(7, 'almost') - 0.2, tSun + 0.2);
    ctx.save(); ctx.translate(0, (1 - EO(t, w(7, 'for') - 0.2, w(7, 'second'))) * 1300); thermo(ctx, 150, 1180, 560, lev, t); ctx.restore();
    pill(ctx, `${Math.round(4700 * lev).toLocaleString('en-US')} °C`, 640, 1500, { k: pop(t, w(7, 'almost') - 0.15) * bump(t, tSun), size: 100, bg: C.red, col: C.cream, square: true });
    pill(ctx, 'COLLAPSE!', 540, 330, { k: pop(t, tC - 0.12, w(7, 'almost') - 0.3), size: 96, bg: C.yellow, rot: 0.03 });
    pill(ctx, 'SPLIT SECOND', 540, 330, { k: pop(t, w(7, 'almost') - 0.2, tSun - 0.25), size: 84, bg: C.cream });
    pill(ctx, "SUN'S SURFACE", 540, 330, { k: pop(t, tSun - 0.12) * bump(t, w(7, 'surface')), size: 88, bg: C.sun2 });
  };
  S.flash = (ctx, t) => {
    reef(ctx, t, 1300, '#7cc6d6', '#24607f');
    const tF = w(8, 'flash') - 0.08, tB = w(8, 'bang') - 0.06, tJ = w(8, 'jam') - 0.05;
    const shake = t > tB && t < tB + 0.35 ? Math.sin(t * 80) * 16 * (1 - ph(t, tB, tB + 0.35)) : 0;
    ctx.save(); ctx.translate(shake, shake * 0.4); cam(ctx, t, { a: CUT.flash, b: CUT.fish, z0: 1.02, z1: 1.1, cx: 500, cy: 1050, punch: [tF, tB, tJ] });
    // a submarine far off at the top right with sonar rings
    sub(ctx, 800, 500, 1.05, t);
    const jam = t >= tJ;
    for (let i = 0; i < 3; i++) { const u = ((t * 0.7 + i / 3) % 1); ctx.save(); ctx.globalAlpha = (1 - u) * 0.6; ctx.strokeStyle = C.cream; ctx.lineWidth = 8; ctx.beginPath();
      const R = 60 + u * 360; for (let a = Math.PI * 0.55; a <= Math.PI * 1.15; a += 0.04) { const j = jam ? (H.rng(Math.floor(t * 20) * 31 + i * 7 + Math.round(a * 100))() - 0.5) * 50 : 0; const px = 600 + Math.cos(a) * (R + j), py = 470 + Math.sin(a) * (R + j); a <= Math.PI * 0.55 + 0.001 ? ctx.moveTo(px, py) : ctx.lineTo(px, py); }
      ctx.stroke(); ctx.restore(); }
    if (jam) { const q = pop(t, tJ); ctx.save(); ctx.translate(800, 280); ctx.scale(q, q); longShadow(ctx, (c) => { ctx.fillStyle = c || C.cream; rr(ctx, -100, -60, 200, 120, 30); ctx.fill(); }, 10); text(ctx, '???', 0, 4, 64, C.ink); ctx.restore(); }
    // shrimp in the foreground, snapping
    const SX = 300, SY = 1130, SS = 1.0;
    const open = t < tF ? H.lerp(0.4, 0.95, EO(t, CUT.flash, tF - 0.05)) : 0.04 + 0.4 * EI(t, tF + 0.9, tJ);
    shrimp(ctx, SX, SY, SS, t, { open, brow: 'fierce', look: [1, -0.3], seed: 2.2 });
    const [bx, by] = tipOf(SX, SY, SS);
    // flash: soft white-gold starburst (no glow lines)
    const fk = t >= tF ? H.ease.out(ph(t, tF, tF + 0.12)) * (1 - ph(t, tF + 0.25, tF + 0.75)) : 0;
    if (fk > 0) { ctx.save(); ctx.globalAlpha = fk; burst(ctx, bx + 90, by - 10, 240, '#fff6d8', 1, t * 0.5); circle(ctx, bx + 90, by - 10, 90, C.white); ctx.restore(); }
    // BANG: sound rings
    const bk = t >= tB ? EO(t, tB, tB + 0.9) : 0;
    if (bk > 0 && bk < 1) { for (let i = 0; i < 3; i++) { const R = 80 + (bk * 700 - i * 120); if (R < 0) continue; ctx.save(); ctx.globalAlpha = (1 - bk) * 0.8; ctx.strokeStyle = C.yellow; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(bx + 90, by - 10, R, 0, TAU); ctx.stroke(); ctx.restore(); } }
    ctx.restore();
    pill(ctx, 'FLASH', 540, 1500, { k: pop(t, tF - 0.1, tB - 0.15), size: 100, bg: C.cream });
    pill(ctx, 'BANG!', 540, 1500, { k: pop(t, tB - 0.08) * bump(t, tB), size: 120, bg: C.yellow, rot: -0.05, square: true });
    pill(ctx, 'SONAR: JAMMED', 540, 160 + 170, { k: pop(t, tJ - 0.1) * bump(t, w(8, 'sonar')), size: 72, bg: C.cream });
  };
  S.fish = (ctx, t) => {
    reef(ctx, t, 1260, '#9edfd4', '#3a8aa0');
    const tSt = w(9, 'stunned') - 0.08, tN = w(10, 'never') - 0.1, tT = w(10, 'touched') - 0.1;
    ctx.save(); cam(ctx, t, { a: CUT.fish, b: CUT.regrow, z0: 1.0, z1: 1.08, cx: 540, cy: 1000, punch: [w(9, 'fish'), tSt, tT] });
    const SX = 160, SY = 1110, SS = 0.62;
    const snapT = w(9, 'nearby') - 0.05;
    const open = t < snapT ? H.lerp(0.3, 0.95, EO(t, CUT.fish, snapT - 0.05)) : 0.04 + 0.3 * EI(t, snapT + 1.2, snapT + 2.2);
    shrimp(ctx, SX, SY, SS, t, { open, brow: t < tN ? 'fierce' : null, look: [1, -0.2], seed: 0.7 });
    const [bx, by] = tipOf(SX, SY, SS);
    // shockwave from the tip to the fish
    const sw = t >= snapT ? EO(t, snapT, snapT + 0.5) : 0;
    if (sw > 0 && sw < 1) { ctx.save(); ctx.globalAlpha = 1 - sw; ctx.strokeStyle = C.white; ctx.lineWidth = 14; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(bx, by, 60 + sw * 520 - i * 60, -0.6, 0.6); ctx.stroke(); } ctx.restore(); }
    // the fish swims in, then is knocked dizzy and drifts (no contact)
    const fx = H.lerp(1250, 740, EO(t, CUT.fish - 0.2, w(9, 'nearby'))), stunned = t >= tSt;
    const drift = stunned ? EO(t, tSt, CUT.regrow + 0.3) : 0;
    fishy(ctx, fx + drift * 30, H.lerp(900, 970, drift) + Math.sin(t * 2) * 10, 1.05, t, { flip: true, stunned, rot: stunned ? -0.5 * drift + Math.sin(t * 3) * 0.08 : Math.sin(t * 3) * 0.05 });
    if (stunned) stars(ctx, fx + drift * 40, 760 + drift * 60, t, 4, 120);
    // dotted gap: never touched
    const gk = EO(t, tN - 0.1, tN + 0.3);
    if (gk > 0) { ctx.save(); ctx.globalAlpha = gk; ctx.strokeStyle = C.cream; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.setLineDash([4, 28]); ctx.lineDashOffset = -t * 50; ctx.beginPath(); ctx.moveTo(bx + 20, by); ctx.lineTo(bx + 20 + (fx - bx - 200) * gk, by); ctx.stroke(); ctx.restore(); }
    ctx.restore();
    pill(ctx, 'STUNNED', 540, 330, { k: pop(t, tSt - 0.1, tN - 0.2) * bump(t, tSt), size: 100, bg: C.yellow, rot: 0.04 });
    pill(ctx, 'ZERO CONTACT', 540, 330, { k: pop(t, tN - 0.12) * bump(t, tT), size: 92, bg: C.cream });
  };
  S.regrow = (ctx, t) => {
    reef(ctx, t, 1260, '#b5e6d2', '#4e9e98');
    const tL = w(11, 'lose') - 0.05, tSm = w(11, 'small') - 0.1, tBe = w(11, 'becomes') - 0.05, tG = w(11, 'gun') - 0.1;
    ctx.save(); cam(ctx, t, { a: CUT.regrow, b: CUT.end, z0: 1.0, z1: 1.08, cx: 560, cy: 1000, punch: [tL + 0.1, tBe, tG] });
    const SX = 360, SY = 1060, SS = 0.95;
    const off = t >= tL + 0.1;
    // the big claw pops off (cartoon) and tumbles away to the bottom right
    if (off) { const u = ph(t, tL + 0.1, tL + 2.6); ctx.save(); ctx.translate(SX + 110 * SS + u * 420, SY + 40 * SS + u * 260 - Math.sin(u * Math.PI) * 200); ctx.rotate(u * 3.5); ctx.translate(-110 * SS, -40 * SS); ctx.globalAlpha = 1 - ph(t, tSm + 0.6, tBe + 0.3); ctx.scale(SS, SS); claw(ctx, 1, 0.3, t); ctx.restore(); }
    // the small claw swaps forward and grows into the new snapper
    const g = EO(t, tBe, tG + 0.2);
    shrimp(ctx, SX, SY, SS, t, { big: off ? 0 : 1, small: off ? H.lerp(0.38, 0.0, g) : 0.38, open: 0.3 + Math.sin(t * 2) * 0.1, brow: off && g < 0.5 ? 'worried' : null, look: off ? [1, 0.6] : [0.8, 0], seed: 3.1 });
    if (off) { ctx.save(); ctx.translate(SX, SY); ctx.scale(SS, SS); claw(ctx, H.lerp(0.38, 1.0, g), 0.25 + Math.sin(t * 2.4) * 0.12, t, { col: g < 0.5 ? C.shL : C.claw, colD: g < 0.5 ? C.shD : C.clawD }); ctx.restore(); }
    if (off && t > tSm) { const hk = pop(t, tSm, tBe + 0.4); if (hk > 0.01) { ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 12; ctx.globalAlpha = hk; ctx.beginPath(); ctx.arc(SX + 0.95 * 260 * 0.95, SY + 0.95 * 70, 120 * hk, 0, TAU); ctx.stroke(); ctx.restore(); } }
    if (g > 0.95) stars(ctx, SX + 470, SY - 120, t, 3, 90);
    ctx.restore();
    pill(ctx, 'POP!', 820, 1500, { k: pop(t, tL + 0.1, tSm), size: 90, bg: C.cream, rot: 0.06, square: true });
    pill(ctx, 'BACKUP CLAW', 540, 330, { k: pop(t, tSm - 0.1, tBe + 0.2), size: 84, bg: C.cream });
    pill(ctx, 'NEW GUN', 540, 330, { k: pop(t, tBe + 0.1) * bump(t, tG), size: 104, bg: C.yellow, rot: -0.03 });
  };
  S.end = (ctx, t) => {
    reef(ctx, t, 1230);
    const tS = w(12, 'snap') - 0.05, tZ = w(13, 'zap') - 0.08;
    ctx.save(); cam(ctx, t, { a: CUT.end, b: DURATION, z0: 1.0, z1: 1.08, cx: 540, cy: 1000, punch: [tS, tZ] });
    // a hand rises from the bottom right in a finger-snap pose, the shrimp snaps alongside
    const hk = EO(t, CUT.end, CUT.end + 0.6);
    const HX = 780, HY = H.lerp(1700, 1150, hk);
    ctx.save(); ctx.translate(HX, HY); ctx.rotate(-0.15 + Math.sin(t * 1.4) * 0.03);
    const snapped = t >= tS;
    longShadow(ctx, (c) => { ctx.fillStyle = c || C.skin; rr(ctx, -150, -60, 300, 420, 110); ctx.fill();
      // middle finger meets thumb before the snap, slides down after
      ctx.save(); ctx.translate(-30, -40); ctx.rotate(snapped ? 1.2 : 0.2); rr(ctx, -40, -260, 80, 280, 40); ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(-120, 60); ctx.rotate(snapped ? -0.2 : -0.5); rr(ctx, -40, -230, 80, 250, 40); ctx.fill(); ctx.restore();
      for (let i = 0; i < 2; i++) { ctx.save(); ctx.translate(50 + i * 60, -10); ctx.rotate(1.3); rr(ctx, -36, -160, 72, 190, 36); ctx.fill(); ctx.restore(); } }, 18);
    ctx.restore();
    if (snapped) { const k = H.ease.back(ph(t, tS, tS + 0.2)) * (1 - 0.4 * ph(t, tS + 0.6, tS + 1.5)); burst(ctx, HX - 150, HY - 260, 120, C.yellow, k, t); if (k > 0.3) text(ctx, 'SNAP!', HX - 150, HY - 256, 54, C.ink); }
    const SX = 230, SY = 1100, SS = 0.62;
    const open = t < tS ? H.lerp(0.3, 0.95, EO(t, CUT.end, tS - 0.05)) : (t < tZ ? 0.04 + 0.85 * EI(t, tS + 0.3, tZ - 0.1) : 0.04);
    shrimp(ctx, SX, SY, SS, t, { open, look: [0.9, -0.5], brow: 'fierce', seed: 4.4 });
    const [bx, by] = tipOf(SX, SY, SS);
    if (t >= tS) { const k = 1 - ph(t, tS + 0.1, tS + 0.5); if (k > 0) burst(ctx, bx + 50, by - 6, 80, '#fff6d8', k, 0.3); }
    if (t >= tZ) { const k = H.ease.back(ph(t, tZ, tZ + 0.2)); burst(ctx, bx + 60, by - 6, 120, '#fff6d8', k * (1 - 0.5 * ph(t, tZ + 0.5, tZ + 1.2)), t); }
    ctx.restore();
    const ck = pop(t, w(13, 'whats') - 0.15);
    pill(ctx, 'WHAT WOULD YOU ZAP?', 540, 330, { k: pop(t, w(12, 'hand') - 0.15) * bump(t, tZ), size: 74, bg: C.yellow });
    if (ck > 0.01) { pill(ctx, 'TELL ME BELOW', 540, 1500, { k: ck, size: 64, bg: C.cream }); const by2 = 1590 + Math.sin(t * 8) * 10; ctx.save(); ctx.globalAlpha = ck; ctx.fillStyle = C.cream; ctx.beginPath(); ctx.moveTo(500, by2); ctx.lineTo(580, by2); ctx.lineTo(540, by2 + 50); ctx.closePath(); ctx.fill(); ctx.restore(); }
  };

  // ---------- captions: word-synced, yellow on the spoken word (outside the camera) ----------
  const CAPS = (() => { const out = []; P.forEach((p) => { const ws = p.w, tx = p.t.replace(/[^A-Za-z0-9'\-,° ]/g, ' ').replace(/,(?!\d)/g, ' ').split(/\s+/).filter(Boolean);
      const n = Math.min(tx.length, ws.length); let i = 0; while (i < n) { const len = Math.min(3, n - i); const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  function captions(ctx, t) {
    if (t < 1.75) return;
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.25); if (!c) return;
    const size = 88, y = 1290; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 100) / total);
    const k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, y); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04; const cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.lineJoin = 'round'; ctx.lineWidth = 18; ctx.strokeStyle = 'rgba(16,30,40,0.95)'; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.yellow : C.white; ctx.globalAlpha = on ? 1 : 0.55; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  // transitions: bubble wipes (circle) and whip-pans
  const ORDER = [['hook', 0, 'circle'], ['name', CUT.name, 'circle'], ['snap', CUT.snap, 'whip'], ['bubble', CUT.bubble, 'circle'], ['collapse', CUT.collapse, 'circle'], ['flash', CUT.flash, 'whip'], ['fish', CUT.fish, 'circle'], ['regrow', CUT.regrow, 'whip'], ['end', CUT.end, 'circle']];
  const WIPE = 0.36;
  let GR = null;
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] - WIPE / 2) i++;
    const cur = ORDER[i], next = ORDER[i + 1];
    if (next && t >= next[1] - WIPE / 2) {
      const u = H.ease.inOut(ph(t, next[1] - WIPE / 2, next[1] + WIPE / 2));
      if (next[2] === 'whip') {
        ctx.save(); ctx.translate(-u * W, 0); S[cur[0]](ctx, t); ctx.restore();
        ctx.save(); ctx.translate((1 - u) * W, 0); S[next[0]](ctx, t); ctx.restore();
        ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI) * 0.35; ctx.fillStyle = C.white; for (let k = 0; k < 14; k++) ctx.fillRect(0, k * 140 + 40, W, 18); ctx.restore();
      } else {
        if (u < 1) { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
        ctx.save(); ctx.beginPath(); ctx.arc(540, 900, u * 1250, 0, TAU); ctx.clip(); S[next[0]](ctx, t); ctx.restore();
        if (u > 0 && u < 1) { ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(540, 900, u * 1250, 0, TAU); ctx.stroke(); }
      }
    } else { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
    captions(ctx, t);
    H.vignette(ctx, Wd, Hd, 0.18, '15,35,50');
    if (!GR || GR.width !== Wd) { GR = H.layer(Wd, Hd); const gc = GR.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 0.03 * 255, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.min(255, Math.abs(n) * (n > 0 ? 4 : 1.2)); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GR, 0, 0);
  }

  // ---------- sound: foley on every on-screen action ----------
  function scoreSound(k) {
    const popAt = (t, f = 620, g = 0.6, p = 0, minor = true) => k.play('pop', t, { f, gain: g, pan: p, minor });
    const wipe = (t) => { k.play('whoosh', t - 0.2, { dur: 0.45, gain: 0.55, top: 1800 }); };
    const snap = (t, g = 1) => { k.play('impact', t, { gain: 0.9 * g }); k.play('slap', t + 0.005, { gain: 0.8 * g }); k.play('click', t, { gain: 0.6 * g }); };
    const glug = (t0, n, g = 0.18) => { for (let i = 0; i < n; i++) k.play('blip', t0 + i * 0.37, { f: 300 + (i * 97) % 300, type: 'sine', dur: 0.06, gain: g, minor: true }); };
    k.noise(0, { dur: DURATION, color: 'brown', filter: 'lowpass', f: 380, gain: 0.05, a: 0.05 }); // underwater room tone
    glug(0.1, 8);
    k.play('swish', w(0, 'thumbs') - 0.35, { dur: 0.3, gain: 0.45, pan: -0.5 });
    k.play('riser', w(0, 'fire') - 0.4, { dur: 0.6, gain: 0.25 });
    snap(w(0, '4700degree') - 0.05); popAt(w(0, '4700degree'), 520, 0.6, 0.3, false);
    wipe(CUT.name);
    for (let i = 0; i < 6; i++) k.play('tock', CUT.name + 0.1 + i * 0.16, { f: 700 + (i % 2) * 120, gain: 0.15, minor: true }); // little steps
    popAt(w(1, 'pistol') - 0.15, 600, 0.7, 0, false);
    k.play('powerup', w(2, 'huge') - 0.15, { gain: 0.25 }); popAt(w(2, 'huge') - 0.15, 460, 0.6, 0.2, false);
    wipe(CUT.snap);
    k.play('tock', w(3, 'snaps') - 0.1, { f: 260, gain: 0.3 }); k.play('tock', w(3, 'snaps') + 0.12, { f: 240, gain: 0.3 }); // cocking clicks
    snap(w(3, 'shut') - 0.04, 1.1);
    k.play('whoosh', w(4, 'jet') - 0.25, { dur: 1.1, gain: 0.5, top: 3200 });
    for (let i = 0; i < 12; i++) k.play('tick', w(4, 'jet') - 0.1 + i * 0.09, { f: 2600, gain: 0.15, minor: true });
    k.play('ding', w(4, '90') + 0.1, { f: 'E5', gain: 0.2 });
    wipe(CUT.bubble);
    k.tone(w(5, 'rips') - 0.1, { f: [[0, 120], [1.5, 380]], type: 'sine', dur: 1.6, gain: 0.08, minor: true }); // bubble stretching
    k.play('riser', w(5, 'rips'), { dur: 1.2, gain: 0.2 });
    popAt(w(5, 'bubble') - 0.1, 420, 0.7, 0, false); k.play('blip', w(5, 'bubble'), { f: 'C5', type: 'sine', gain: 0.25 });
    wipe(CUT.collapse);
    k.tone(w(6, 'collapses') - 0.25, { f: [[0, 500], [0.35, 90]], type: 'sine', dur: 0.4, gain: 0.12 });
    k.play('thud', w(6, 'collapses') - 0.05, { f: 110, gain: 0.8 }); k.play('impact', w(6, 'collapses') - 0.04, { gain: 0.6 });
    k.noise(w(7, 'almost') - 0.2, { dur: 1.8, color: 'pink', filter: 'bandpass', f: [[0, 400], [1.8, 2000]], gain: 0.06, a: 1.2, minor: true }); // sizzle rising
    popAt(w(7, 'suns') - 0.15, 640, 0.7, 0.3, false); k.play('ding', w(7, 'surface'), { f: 'G5', gain: 0.2 });
    wipe(CUT.flash);
    k.play('sparkle', w(8, 'flash') - 0.08, { n: 6, gain: 0.35 });
    snap(w(8, 'bang') - 0.06, 1.2); k.play('thud', w(8, 'bang') - 0.05, { f: 90, gain: 0.7 });
    for (let i = 0; i < 3; i++) k.play('blip', 20.7 + i * 0.6, { f: 'A5', type: 'sine', dur: 0.12, gain: 0.08, pan: 0.5, minor: true }); // sonar pings
    k.play('glitch', w(8, 'jam') - 0.05, { gain: 0.3, pan: 0.5 }); k.play('error', w(8, 'sonar'), { f: 'C4', gain: 0.12, pan: 0.5 });
    wipe(CUT.fish);
    k.play('swish', CUT.fish + 0.1, { dur: 0.4, gain: 0.3, pan: 0.6 });
    snap(w(9, 'nearby') - 0.05, 0.8);
    k.play('bell', w(9, 'stunned') - 0.05, { f: 'E6', gain: 0.15 }); k.play('bell', w(9, 'stunned') + 0.15, { f: 'C6', gain: 0.12, minor: true });
    k.tone(w(9, 'stunned'), { f: [[0, 700], [0.25, 500], [0.5, 700], [0.75, 500], [1.0, 650]], type: 'triangle', dur: 1.0, gain: 0.04, minor: true }); // dizzy wobble
    popAt(w(10, 'never') - 0.12, 560, 0.6, 0, false); for (let i = 0; i < 5; i++) k.play('tick', w(10, 'never') + i * 0.08, { f: 3000, gain: 0.15, minor: true });
    wipe(CUT.regrow);
    k.play('pop', w(11, 'lose') + 0.05, { f: 380, gain: 0.8 }); k.play('swish', w(11, 'lose') + 0.1, { dur: 0.6, gain: 0.3, pan: 0.5 });
    popAt(w(11, 'small') - 0.1, 700, 0.5);
    k.play('powerup', w(11, 'becomes') - 0.05, { gain: 0.3 }); k.play('ding', w(11, 'gun'), { f: 'C6', gain: 0.22 });
    wipe(CUT.end);
    k.play('swish', CUT.end + 0.05, { dur: 0.4, gain: 0.3, pan: 0.5 });
    k.play('click', w(12, 'snap') - 0.05, { gain: 0.8, pan: 0.4 }); k.play('slap', w(12, 'snap') - 0.04, { gain: 0.6, pan: 0.4 }); snap(w(12, 'snap') - 0.04, 0.5);
    snap(w(13, 'zap') - 0.08, 0.9); k.play('sparkle', w(13, 'zap'), { n: 4, gain: 0.3 });
    popAt(w(13, 'whats') - 0.15, 520, 0.6, 0, false);
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W; window.VIDEO_H = HH;
})();
