// ===== Wordless stickman comedy Short, 1080x1920, 40.4 s: "me vs a duvet cover" (original premise and gags) =====
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2, DURATION = 40.4;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
  const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2), eout = (x) => 1 - Math.pow(1 - x, 3), ein = (x) => x * x * x;
  const win = (t, a, b) => clamp((t - a) / (b - a));
  const hsh = (x, y = 0) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  const dec = (t, a, d = 4) => (t >= a ? Math.exp(-(t - a) * d) : 0);
  const INK = "#151517", SKIN = "#a7adb5", WALL = "#c9cfdc", WALL2 = "#b4bccc", FLOOR = "#d2b48c", WOOD = "#a8774f", WOOD2 = "#8d6040";
  const COV = "#5b7fc0", DUV = "#f4f0e6", SHEET = "#e9e6de", NIGHT = "#2c3560", RED = "#d84a3a";
  const line = (c, pts, lw, col = INK) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  const ell = (c, x, y, rx, ry, fill, lw = 7, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.stroke(); } };
  const rect = (c, x, y, w, h, fill, lw = 7, r = 0) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } };

  function ik(tx, ty, L1, L2, bend = 1) {
    const d = clamp(Math.hypot(tx, ty), 1, L1 + L2 - 0.5), th = Math.atan2(tx, ty);
    const al = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), el = Math.acos(clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
    return [th + bend * al, -bend * (Math.PI - el)];
  }
  // ---------- the stickman (same look as the approved sample) ----------
  function stick(c, x, y, s, rot, o = {}, t = 0) {
    const hands = [];
    c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s * (o.sx || 1), s * (o.sy || 1));
    const [L1, L2] = o.arm || [70, 66];
    const limb = (x0, y0, a1, a2, l1, l2, end) => { const x1 = x0 + Math.sin(a1) * l1, y1 = y0 + Math.cos(a1) * l1, x2 = x1 + Math.sin(a1 + a2) * l2, y2 = y1 + Math.cos(a1 + a2) * l2; line(c, [[x0, y0], [x1, y1], [x2, y2]], 15); line(c, [[x0, y0], [x1, y1], [x2, y2]], 7, SKIN); end(x2, y2, a1 + a2); };
    const foot = (x2, y2, a) => ell(c, x2 + 16 * Math.cos(a), y2 + 4, 30, 15, SKIN, 6, -a * 0.3);
    const hand = (x2, y2, a, held) => { ell(c, x2, y2, 15, 15, SKIN, 6); hands.push({ m: c.getTransform(), x: x2, y: y2 }); if (held) held(c, x2, y2, a); };
    const breathe = Math.sin(t * 2.2) * 2;
    if (!o.noLegs) { limb(-6, 0, ...(o.legL || [-0.15, 0.05]), 75, 75, foot); limb(6, 0, ...(o.legR || [0.15, -0.05]), 75, 75, foot); }
    const ny = -150 - breathe;
    line(c, [[0, 0], [0, ny]], 16); line(c, [[0, 0], [0, ny]], 8, SKIN);
    const shY = ny * 0.82;
    const arm = (side) => { const tg = side < 0 ? o.hL : o.hR; const ang = tg ? ik(tg[0], tg[1] - shY, L1, L2, -side * (o.bend || 1)) : (side < 0 ? (o.armL || [-0.3, -0.2]) : (o.armR || [0.3, 0.2])); limb(0, shY, ang[0], ang[1], L1, L2, (x2, y2, a) => hand(x2, y2, a, side > 0 ? o.held : o.heldL)); };
    const hy = ny - 78 + Math.sin(t * 2.4) * 2;
    c.save(); c.translate(0, hy); c.rotate(o.tilt || 0);
    const sk = o.red ? `rgb(${lerp(167, 214, o.red) | 0},${lerp(173, 122, o.red) | 0},${lerp(181, 122, o.red) | 0})` : SKIN;
    ell(c, 0, 0, 78, 76, sk, 8);
    const [lx, ly] = o.look || [0, 0], e = o.eyes || 'open', blink = e === 'open' && (t * 0.8 + 0.37) % 2.7 < 0.1;
    const tr = e === 'bulge' ? Math.sin(t * 70) * 2.5 : 0;
    for (const u of [-1, 1]) { const ex = u * 28 + tr, ey = -12;
      if (e === 'shut' || blink) line(c, [[ex - 16, ey + 2], [ex, ey + 8], [ex + 16, ey + 2]], 6);
      else if (e === 'happy') line(c, [[ex - 16, ey + 6], [ex, ey - 8], [ex + 16, ey + 6]], 6);
      else if (e === 'dizzy') { c.save(); c.translate(ex, ey); c.rotate(t * 9 * u); line(c, [[-12, -12], [12, 12]], 6); line(c, [[12, -12], [-12, 12]], 6); c.restore(); }
      else if (e === 'squint') { ell(c, ex, ey, 21, 12, '#fff', 6); ell(c, ex + lx * 0.4, ey, 6, 6, INK, 0); line(c, [[ex - 24 * u, ey - 22], [ex + 20 * u, ey - 12]], 7); }
      else { const R = e === 'wide' ? 26 : e === 'bulge' ? 31 : 21, pr = e === 'wide' ? 5 : e === 'bulge' ? 5 : 7; ell(c, ex, ey, R, R * 1.1, '#fff', 6); ell(c, ex + lx * 0.5, ey + ly * 0.5, pr, pr, INK, 0);
        if (e === 'angry' || e === 'bulge') line(c, [[ex - 24 * u, ey - 30 + 8], [ex + 22 * u, ey - 30 - 8]], 7);
        if (e === 'smug' && u > 0) line(c, [[ex - 20, ey - 34], [ex + 20, ey - 40]], 7);
        if (o.twitch && u > 0) line(c, [[ex - 22, ey - 24 + Math.sin(t * 40) * 4 * o.twitch], [ex + 22, ey - 24]], 6); } }
    const m = o.mouth || 'flat', mx = 0, my = 36;
    if (m === 'grit') { rect(c, mx - 30, my - 12, 60, 26, '#fff', 5, 6); for (let i = 1; i < 4; i++) line(c, [[mx - 30 + i * 15, my - 12], [mx - 30 + i * 15, my + 14]], 3); line(c, [[mx - 30, my + 1], [mx + 30, my + 1]], 3); }
    else if (m === 'scream') ell(c, mx, my + 4, 26, 30 + Math.sin(t * 30) * 3, '#5a2a30', 6);
    else if (m === 'o') ell(c, mx, my, 10, 12, '#5a2a30', 5);
    else if (m === 'grin') { c.beginPath(); c.moveTo(mx - 30, my - 8); c.quadraticCurveTo(mx, my + 30, mx + 30, my - 8); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); }
    else if (m === 'smirk') { c.beginPath(); c.moveTo(mx - 18, my + 4); c.quadraticCurveTo(mx + 6, my + 12, mx + 24, my - 6); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); }
    else if (m === 'frown') line(c, [[mx - 18, my + 8], [mx, my - 2], [mx + 18, my + 8]], 6);
    else if (m === 'wobble') { c.beginPath(); for (let k = 0; k <= 8; k++) c.lineTo(mx - 20 + k * 5, my + Math.sin(k * 1.6 + t * 30) * 4); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); }
    else line(c, [[mx - 16, my], [mx + 16, my]], 6);
    if (o.sweat) for (let i = 0; i < 2; i++) { const q = (t * 1.4 + i * 0.5) % 1, sx0 = (i ? 70 : -72); c.save(); c.globalAlpha = 1 - q * 0.6; c.translate(sx0 + (i ? 20 : -20) * q, -40 + q * 110); c.fillStyle = '#7cc8ee'; c.beginPath(); c.moveTo(0, -16); c.quadraticCurveTo(12, 4, 0, 10); c.quadraticCurveTo(-12, 4, 0, -16); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); c.restore(); }
    if (o.tear) for (const u of [-1, 1]) { const q = (t * 1.1 + (u > 0 ? 0.4 : 0)) % 1; ell(c, u * 40, 4 + q * 70, 7, 11, '#7cc8ee', 3); }
    c.restore();
    arm(-1); arm(1);
    c.restore();
    return hands;
  }
  const mitts = (c, hands) => { for (const h of hands || []) { c.save(); c.setTransform(h.m); ell(c, h.x, h.y, 15, 15, SKIN, 6); c.restore(); } };
  const speed = (c, cx, cy, n, t, col = 'rgba(21,21,23,0.55)') => { for (let i = 0; i < n; i++) { const a = hsh(i) * TAU, r0 = 480 + ((t * 2400 + hsh(i, 2) * 900) % 900); c.strokeStyle = col; c.lineWidth = 6 + hsh(i, 3) * 6; c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * (r0 + 260), cy + Math.sin(a) * (r0 + 260)); c.stroke(); } };
  const strain = (c, x, y, t, r = 120) => { for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + 0.3, j = Math.sin(t * 40 + i) * 6; line(c, [[x + Math.cos(a) * (r + j), y + Math.sin(a) * (r + j)], [x + Math.cos(a) * (r + 40 + j), y + Math.sin(a) * (r + 40 + j)]], 7); } };
  const stars = (c, x, y, t, r = 120) => { for (let i = 0; i < 4; i++) { const a = t * 6 + i * TAU / 4; c.save(); c.translate(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.3); c.rotate(t * 5); c.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? 10 : 24, b = k * Math.PI / 5; c.lineTo(Math.cos(b) * rr, Math.sin(b) * rr); } c.closePath(); c.fillStyle = '#f2d04a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.restore(); } };
  const sparkle = (c, x, y, t, s = 1) => { c.save(); c.translate(x, y); c.rotate(t * 3); c.scale(s * (0.8 + 0.2 * Math.sin(t * 20)), s * (0.8 + 0.2 * Math.sin(t * 20))); c.beginPath(); for (let k = 0; k < 8; k++) { const rr = k % 2 ? 6 : 22, b = k * Math.PI / 4; c.lineTo(Math.cos(b) * rr, Math.sin(b) * rr); } c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); c.restore(); };
  const steam = (c, x, y, t, a = 1) => { for (let k = 0; k < 4; k++) { const q = (t * 1.6 + k * 0.25) % 1; c.save(); c.globalAlpha = a * (1 - q); ell(c, x + (k % 2 ? 1 : -1) * (60 + q * 90), y - q * 170, 22 + q * 26, 16 + q * 18, '#fff', 4); c.restore(); } };
  const burst = (c, x, y, r, n = 8, lw = 8) => { for (let i = 0; i < n; i++) { const a = i * TAU / n; line(c, [[x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a) * (r + 50), y + Math.sin(a) * (r + 50)]], lw); } };
  const cam = (c, x, y, z, r = 0, sh = 0, t = 0) => { c.translate(W / 2 + Math.sin(t * 61) * sh, HH / 2 + Math.cos(t * 53) * sh); c.rotate(r); c.scale(z, z); c.translate(-x, -y); };
  const shakeAt = (t, a, amp, d = 0.35) => (t >= a && t < a + d ? amp * (1 - (t - a) / d) : 0);

  // ---------- fabric: the patterned duvet cover and the white duvet ----------
  function cloth(c, build, bb, col = COV, lw = 7) {
    c.save(); c.beginPath(); build(c); c.fillStyle = col; c.fill(); c.clip();
    const [x0, y0, x1, y1] = bb; c.fillStyle = 'rgba(255,255,255,0.85)';
    for (let y = Math.floor(y0 / 64) * 64, r = 0; y < y1; y += 64, r++) for (let x = Math.floor(x0 / 64) * 64 + (r % 2) * 32; x < x1; x += 64) { c.beginPath(); c.arc(x, y, 7, 0, TAU); c.fill(); }
    c.restore(); c.beginPath(); build(c); c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke();
  }
  function duvet(c, x, y, s, rot, t, o = {}) {   // a puffy white duvet heap, centred at (x,y)
    c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s * (o.sx || 1), s * (o.sy || 1));
    c.beginPath(); c.moveTo(-150, 40); for (let k = 0; k <= 6; k++) { const a = Math.PI + k * Math.PI / 6; c.quadraticCurveTo(-150 + k * 50 - 25, -70 - 30 * Math.sin(k * 1.7 + 0.5) + Math.sin(t * 2 + k) * 3, -150 + k * 50, -55 + 15 * Math.cos(k * 2.1)); }
    c.quadraticCurveTo(170, 0, 150, 40); c.quadraticCurveTo(0, 62, -150, 40); c.closePath();
    c.fillStyle = DUV; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.lineJoin = 'round'; c.stroke();
    line(c, [[-80, -30], [-60, 20]], 4, 'rgba(21,21,23,0.25)'); line(c, [[20, -40], [30, 25]], 4, 'rgba(21,21,23,0.25)'); line(c, [[90, -20], [100, 30]], 4, 'rgba(21,21,23,0.25)');
    c.restore();
  }
  // a cover hanging from two corners A,B (world), length len; lump 0..1 = duvet piled at the bottom, puff 0..1 = duvet spread inside
  function hangCover(c, A, B, len, t, o = {}) {
    const fl = o.flap || 0, ph = o.ph || 0, pf = (o.puff || 0) * 40, w = B[0] - A[0];
    const bx0 = A[0] - 20 - pf, bx1 = B[0] + 20 + pf, by = Math.max(A[1], B[1]) + len;
    const build = (k) => { k.moveTo(A[0], A[1]); k.quadraticCurveTo((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 14, B[0], B[1]);
      k.bezierCurveTo(B[0] + 10 + pf + Math.sin(ph) * fl * 30, B[1] + len * 0.35, bx1 - Math.sin(ph + 1) * fl * 40, by - len * 0.3, bx1, by + Math.sin(ph + 2) * fl * 40);
      for (let i = 1; i <= 5; i++) { const x = lerp(bx1, bx0, i / 5); k.quadraticCurveTo(lerp(bx1, bx0, (i - 0.5) / 5), by + 26 + Math.sin(ph * 1.3 + i * 1.7) * (10 + fl * 40), x, by + Math.sin(ph + 2 + i) * fl * 40 + (i % 2 ? 6 : 0)); }
      k.bezierCurveTo(bx0 + Math.sin(ph + 1) * fl * 40, by - len * 0.3, A[0] - 10 - pf - Math.sin(ph) * fl * 30, A[1] + len * 0.35, A[0], A[1]); k.closePath(); };
    cloth(c, build, [Math.min(bx0, A[0]) - 80, Math.min(A[1], B[1]) - 60, Math.max(bx1, B[0]) + 80, by + 120]);
    if (o.lump) { const lx = (bx0 + bx1) / 2 + (o.lx || 0), ly = by - 30 * o.lump + 10, rx = (w * 0.55 + 60) * o.lump, ry = 120 * o.lump * (o.lsq || 1);
      cloth(c, (k) => k.ellipse(lx, ly - ry * 0.4, rx, ry, 0, 0, TAU), [lx - rx - 40, ly - 2 * ry, lx + rx + 40, ly + ry]);
      line(c, [[lx - rx * 0.4, ly - ry * 0.9], [lx - rx * 0.1, ly - ry * 0.3]], 4, 'rgba(21,21,23,0.3)'); }
    // the open end: a dark slit along the top edge
    line(c, [[A[0] + 12, A[1] + 8], [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 18], [B[0] - 12, B[1] + 8]], 6, 'rgba(21,21,23,0.55)');
  }
  // the cover with HIM inside, walking around like a blind ghost. x = centre, fy = floor; o.face (-1..1) turns the eye gap; o.sq squash
  function blob(c, x, fy, s, t, o = {}) {
    const sq = o.sq || 0, sx = s * (1 + sq * 0.25), sy = s * (1 - sq * 0.3), h = 560 * sy, hw = 165 * sx, wob = Math.sin(t * 7) * 8;
    c.save();
    if (!o.noFeet) { const st = o.walk ? Math.sin(t * 14) : 0; ell(c, x - 50 * s + st * 30 * s, fy - 8, 32 * s, 15 * s, SKIN, 6); ell(c, x + 50 * s - st * 30 * s, fy - 8, 32 * s, 15 * s, SKIN, 6); }
    const build = (k) => { k.moveTo(x - hw - 10, fy - 20); k.bezierCurveTo(x - hw - 20 + wob, fy - h * 0.55, x - hw * 0.9, fy - h, x + (o.lean || 0) * 60, fy - h); k.bezierCurveTo(x + hw * 0.9, fy - h, x + hw + 20 - wob, fy - h * 0.55, x + hw + 10, fy - 20);
      for (let i = 1; i <= 6; i++) k.quadraticCurveTo(x + hw + 10 - (i - 0.5) * (2 * hw + 20) / 6, fy - 2 + (i % 2 ? 10 : -6), x + hw + 10 - i * (2 * hw + 20) / 6, fy - 24 + Math.sin(t * 6 + i) * 5); k.closePath(); };
    cloth(c, build, [x - hw - 80, fy - h - 60, x + hw + 80, fy + 20]);
    if (o.bump) for (const [bxu, byu, br] of o.bump) cloth(c, (k) => k.ellipse(x + bxu * hw, fy - byu * h, br * s, br * s * 0.8, 0, 0, TAU), [x + bxu * hw - 80, fy - byu * h - 80, x + bxu * hw + 80, fy - byu * h + 80]);
    // the eye gap (the open end) with his eyes peeking out
    const gx = x + (o.face || 0) * hw * 0.45, gy = fy - h * 0.72;
    ell(c, gx, gy, 92 * sx, 40 * sy, '#1c2034', 6);
    const eo = o.eyes || 'open', bl = eo === 'open' && (t * 0.9 + 0.3) % 2.4 < 0.1, R = eo === 'wide' ? 26 : 19;
    for (const u of [-1, 1]) { const ex = gx + u * 32 * sx, ey = gy;
      if (eo === 'shut' || bl) line(c, [[ex - 14 * sx, ey], [ex + 14 * sx, ey + 4]], 5, '#fff');
      else if (eo === 'dizzy') { c.save(); c.translate(ex, ey); c.rotate(t * 9 * u); line(c, [[-11, -11], [11, 11]], 5, '#fff'); line(c, [[11, -11], [-11, 11]], 5, '#fff'); c.restore(); }
      else { ell(c, ex, ey, R * sx, R * 1.05 * sy, '#fff', 0); ell(c, ex + (o.look || 0) * 8 * sx, ey + 2, 6 * sx, 6 * sx, INK, 0); } }
    if (o.hat) { pillow(c, x + 10, fy - h - 30 * s, s * 0.9, 0.15, '#e3b9c4'); }
    c.restore();
  }
  function pillow(c, x, y, s, r, col = '#f1e7d0') { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); c.beginPath(); c.moveTo(-110, -40); c.quadraticCurveTo(0, -62, 110, -40); c.quadraticCurveTo(128, 0, 110, 40); c.quadraticCurveTo(0, 62, -110, 40); c.quadraticCurveTo(-128, 0, -110, -40); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); line(c, [[-60, -6], [60, 4]], 4, 'rgba(21,21,23,0.2)'); c.restore(); }

  // ---------- set: a bedroom at night (world ~ -400..1600, floor at FL) ----------
  const FL = 1640, HX = 880, HY = FL - 225, HS = 1.5;
  const MT = 1392;  // mattress top
  const PIL = [[1140, 618, 0.95, -0.04, '#f1e7d0'], [1260, 600, 0.85, 0.06, '#e3b9c4'], [1200, 545, 0.8, -0.08, '#cfe0f0']];  // pillows stacked on the wardrobe
  function room(c, t, o = {}) {
    c.fillStyle = WALL; c.fillRect(-1500, -1500, 4500, 4500);
    for (let i = -10; i < 25; i++) line(c, [[i * 120, -1500], [i * 120, FL]], 3, 'rgba(21,21,23,0.06)');
    c.fillStyle = WALL2; c.fillRect(-1500, FL - 90, 4500, 90); line(c, [[-1500, FL - 90], [3000, FL - 90]], 6);
    c.fillStyle = FLOOR; c.fillRect(-1500, FL, 4500, 1500); line(c, [[-1500, FL], [3000, FL]], 8);
    for (let j = 1; j < 7; j++) line(c, [[-1500, FL + j * j * 22], [3000, FL + j * j * 22]], 3, 'rgba(21,21,23,0.12)');
    // window with the night outside, moon, curtains
    rect(c, 250, 640, 420, 380, NIGHT, 9, 8); ell(c, 560, 740, 46, 46, '#f6efc8', 5); ell(c, 578, 728, 38, 38, NIGHT, 0);
    for (let k = 0; k < 6; k++) { const sx = 300 + hsh(k) * 320, sy = 690 + hsh(k, 1) * 280, tw = 0.5 + 0.5 * Math.sin(t * 3 + k * 2); ell(c, sx, sy, 4 + tw * 3, 4 + tw * 3, '#fff', 0); }
    line(c, [[460, 640], [460, 1020]], 7); line(c, [[250, 830], [670, 830]], 7);
    for (const s of [-1, 1]) { const cx = s < 0 ? 240 : 680; c.beginPath(); c.moveTo(cx - 40, 610); c.lineTo(cx + 40, 610); c.quadraticCurveTo(cx + 30 + Math.sin(t * 1.2) * 6, 850, cx + 50, 1080); c.lineTo(cx - 50, 1080); c.quadraticCurveTo(cx - 30, 850, cx - 40, 610); c.closePath(); c.fillStyle = '#c98a6b'; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); }
    line(c, [[170, 605], [750, 605]], 10);
    // bedside table + lamp (left of the bed)
    rect(c, -200, 1420, 230, 220, WOOD, 8, 8); line(c, [[-180, 1520], [10, 1520]], 5); ell(c, -85, 1470, 10, 10, INK, 0);
    rect(c, -110, 1360, 50, 60, '#e2c35a', 6, 6); c.beginPath(); c.moveTo(-160, 1360); c.lineTo(-10, 1360); c.lineTo(-45, 1250); c.lineTo(-125, 1250); c.closePath(); c.fillStyle = '#f2dc8a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke();
    c.fillStyle = 'rgba(255,236,160,0.16)'; c.beginPath(); c.moveTo(-160, 1360); c.lineTo(-260, 1640); c.lineTo(90, 1640); c.lineTo(-10, 1360); c.fill();
    // wardrobe with a full-length mirror (right)
    c.save(); c.translate(1210, FL); c.rotate(o.wardRot || 0); c.translate(-1210, -FL);
    rect(c, 1000, 660, 420, FL - 660 - 10, WOOD, 9, 10); line(c, [[1210, 680], [1210, FL - 30]], 6); ell(c, 1190, 1150, 9, 9, INK, 0); ell(c, 1230, 1150, 9, 9, INK, 0);
    rect(c, 1030, 720, 150, 820, '#cfe3ea', 7, 6); c.fillStyle = 'rgba(255,255,255,0.55)'; c.save(); c.beginPath(); c.roundRect(1030, 720, 150, 820, 6); c.clip(); c.translate(1100, 1100); c.rotate(0.5); c.fillRect(-12, -600, 22, 1200); c.fillRect(30, -600, 9, 1200); c.restore();
    if (!o.noPillows) for (const [px, py, ps, pr, pc] of PIL) pillow(c, px, py, ps, pr + Math.sin(t * 1.5 + px) * 0.01 + (o.wardRot || 0) * 2, pc);
    c.restore();
    if (o.pilFloor) { pillow(c, 1380, FL - 30, 0.8, 0.2, '#f1e7d0'); pillow(c, 1500, FL - 26, 0.75, -0.1, '#cfe0f0'); }
    // rug
    c.fillStyle = '#9fb7a0'; c.beginPath(); c.ellipse(820, FL + 70, 380, 46, 0, 0, TAU); c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke();
  }
  // the bed (side view). st: 'bare' (duvet on it), 'none', 'perfect' (cover on duvet), 'flat' (empty cover)
  function bed(c, t, st, o = {}) {
    rect(c, 110, 1110, 60, FL - 1110, WOOD2, 8, 10); ell(c, 140, 1110, 40, 22, WOOD2, 7);
    rect(c, 150, 1470, 640, 90, WOOD, 8, 8); rect(c, 170, 1550, 34, 90, WOOD2, 6, 4); rect(c, 740, 1550, 34, 90, WOOD2, 6, 4);
    rect(c, 160, MT, 610, 86, SHEET, 7, 22);
    pillow(c, 270, MT - 30, 0.85, -0.05 + Math.sin(t * 1.1) * 0.01);
    const bob = o.bob || 0;
    if (st === 'bare') { duvet(c, 560, MT - 12 + bob, 1.45, 0.02, t, { sy: 0.8 }); c.save(); c.beginPath(); c.moveTo(755, MT - 40); c.quadraticCurveTo(800, MT + 20, 790, MT + 130); c.lineTo(740, MT + 135); c.quadraticCurveTo(760, MT + 30, 720, MT - 30); c.closePath(); c.fillStyle = DUV; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); c.restore(); }
    if (st === 'perfect' || st === 'flat') { const th = st === 'perfect' ? 64 : 14, sag = o.sag || 0;
      cloth(c, (k) => { k.moveTo(330, MT + 8); k.quadraticCurveTo(330, MT - th + bob, 380, MT - th + bob); k.lineTo(760, MT - th + bob + sag); k.quadraticCurveTo(800, MT - th + 10 + bob, 800, MT + 30); k.lineTo(800, MT + 150); k.quadraticCurveTo(780, MT + 165, 760, MT + 150); k.lineTo(760, MT + 40); k.lineTo(330, MT + 40); k.closePath(); }, [320, MT - 140, 820, MT + 180]);
      if (st === 'perfect') { line(c, [[380, MT - th + 18], [740, MT - th + 18]], 4, 'rgba(21,21,23,0.25)'); rect(c, 316, MT - th - 4 + bob, 40, th + 40, DUV, 6, 14); } }
  }
  const toW = (lx, ly, x = HX, y = HY, s = HS) => [x + lx * s, y + ly * s];
  const L = (wx, wy, x = HX, y = HY, s = HS) => [(wx - x) / s, (wy - y) / s];

  // ---------- timeline (sound.py uses the same times) ----------
  const CUT = [0, 1.4, 2.6, 4.0, 5.3, 6.8, 8.0, 9.2, 10.8, 12.4, 13.6, 15.0, 16.4, 17.8, 19.2, 20.6, 21.8, 23.3, 24.4, 25.6, 26.6, 28.4, 29.8, 31.2, 33.0, 34.4, 36.0, 37.2, 38.6, 40.41];
  const FLAP1 = 0.55, SHK = [5.55, 6.25], LUMP = 6.35, BOUNCE = 7.3, LEAP = 9.55, DIVE = 10.0, SLURP = 10.6, BUMPS = [11.0, 11.35, 11.7], RISE = 12.05, SLAP = 13.1;
  const BONK = 14.55, PILT = [15.3, 15.55, 15.85], SCARE = 18.4, TOPPLE = 19.6, SPIN = [22.0, 23.25], CRACK = 23.3, LENS = 25.25, GLORY = 27.0, GASP = 28.6, RUN = 31.9, FLOP = 32.55, SHOOT = 33.25, LAND = 33.9, DEFL = 34.5, THROW = 37.95, GRAB = 38.3;
  // frame-0 pose: holding the empty cover in front of him by two corners (also the last shot, so the loop is seamless)
  const HOLD = [[-105, -140], [105, -140]];
  function holdShot(c, t, tt, lt, zoomAdd) {   // tt: seconds relative to the snap
    const snap = tt > 0 && tt < 0.5 ? Math.sin(tt / 0.5 * Math.PI) : 0, pre = tt > -0.25 && tt < 0 ? (tt + 0.25) / 0.25 : 0;
    const hy = -140 - pre * 20 + snap * 30, flap = tt > 0 ? dec(tt, 0, 3) : 0.45;
    const o = { eyes: 'squint', mouth: 'grit', look: [-20, 4], hL: [-105, hy], hR: [105, hy + Math.sin(t * 2) * 3], arm: [80, 76], sy: 1 - snap * 0.04 };
    c.save(); cam(c, 720, 1150, 1.5 + zoomAdd, 0, shakeAt(tt, 0, 6, 0.2), t); room(c, t); bed(c, t, 'bare');
    if (tt > -0.6 && tt < 0.3) for (let i = 0; i < 4; i++) { const a = -0.5 + i * 0.33; line(c, [[HX + 210 + i * 8, HY - 240 + i * 60], [HX + 300 + i * 16, HY - 260 + i * 66]], 7, 'rgba(21,21,23,0.45)'); line(c, [[HX - 210 - i * 8, HY - 240 + i * 60], [HX - 300 - i * 16, HY - 260 + i * 66]], 7, 'rgba(21,21,23,0.45)'); }
    const hands = stick(c, HX, HY, HS, 0, o, t);
    hangCover(c, toW(-105, hy), toW(105, hy), 310 - snap * 60, t, { flap, ph: t * 14 });
    mitts(c, hands); c.restore();
  }
  // standing next to the bed, used by many wides
  const SH = [
    // 1. WIDE (frame 0): he holds the empty cover up, glares at the duvet... SNAP
    (c, t, lt) => holdShot(c, t, t - FLAP1, lt, lt * 0.05),
    // 2. DUTCH ECU: standoff. The cover's open mouth creeps toward the duvet's corner
    (c, t, lt) => { const u = eio(win(t, 1.5, 2.5)); c.save(); cam(c, 790, 1330, 2.7 + lt * 0.15, -0.22, 0, t); room(c, t); bed(c, t, 'bare');
      const hx = lerp(950, 880, u); const hands = stick(c, hx, HY, HS, -0.12 * u, { eyes: 'squint', mouth: 'grit', look: [-26, 10], hL: [-150, -60], hR: [-40, -90], arm: [84, 80] }, t);
      const A = toW(-150, -60, hx), B = toW(-40, -90, hx); hangCover(c, A, B, 200, t, { flap: 0.25, ph: t * 9 });
      mitts(c, hands); ell(c, A[0] + 30, A[1] + 40, 60, 24, '#1c2034', 0); c.restore(); },
    // 3. MED: stuffs the duvet corner in, his whole arm disappears inside the cover
    (c, t, lt) => { const push = Math.max(0, Math.sin((t - 2.7) * 9)), sl = clamp((t - 2.6) / 1.2); c.save(); cam(c, 760, 1260, 2.0 + lt * 0.08, 0.05, push * 3, t); room(c, t);
      bed(c, t, 'bare'); const hx = 905; const hands = stick(c, hx, HY, HS, -0.2, { eyes: 'angry', mouth: 'grit', red: 0.2, look: [-26, 12], hL: [-170 - push * 25, -20], hR: [-90, -60], arm: [92, 88] }, t);
      cloth(c, (k) => { k.moveTo(560 - sl * 60, MT - 70); k.quadraticCurveTo(700, MT - 110 - push * 12, 800, MT - 60); k.quadraticCurveTo(840, MT + 40, 800, MT + 150); k.lineTo(720, MT + 150); k.quadraticCurveTo(700, MT, 560 - sl * 60, MT + 20); k.closePath(); }, [480, MT - 180, 860, MT + 180]);
      line(c, [[808, MT - 40], [830, MT + 120]], 6, 'rgba(21,21,23,0.6)'); mitts(c, [hands[1]]); c.restore(); },
    // 4. MACRO on his eyes: smug. Nailed it. *ting*
    (c, t, lt) => { c.save(); cam(c, HX - 6, HY - 352, 4.4 + lt * 0.3, -0.06, 0, t); room(c, t); bed(c, t, 'none'); stick(c, HX, HY, HS, 0, { eyes: t > 4.12 ? 'smug' : 'open', mouth: t > 4.12 ? 'smirk' : 'flat', look: [6, -2], tilt: t > 4.12 ? -0.08 : 0, hL: [-60, -60], hR: [60, -60] }, t);
      if (t > 4.6) sparkle(c, HX + 70, HY - 390, t, 1.3); c.restore(); },
    // 5. WIDE: lifts it all up by the top corners and shakes... the duvet slides down into ONE lump at the bottom
    (c, t, lt) => { const sh = t > SHK[0] && t < SHK[1] ? Math.sin((t - SHK[0]) * 40) : 0, d = eio(win(t, SHK[0] + 0.1, LUMP));
      const hy = -170 + sh * 10, o = { eyes: t < SHK[0] ? 'angry' : t < LUMP ? 'shut' : 'wide', mouth: t < LUMP ? 'grit' : 'o', look: [0, 20], red: 0.3, hL: [-95, hy], hR: [95, hy - sh * 8], arm: [82, 78], sy: 1 + sh * 0.02 };
      c.save(); cam(c, 720, 1180, 1.42 + lt * 0.04, 0, shakeAt(t, LUMP, 10, 0.2), t); room(c, t); bed(c, t, 'none');
      const hands = stick(c, HX, HY, HS, 0, o, t); hangCover(c, toW(-95, hy), toW(95, hy - sh * 8), 400, t, { flap: Math.abs(sh) * 0.6, ph: t * 20, puff: 1 - d, lump: 0.25 + 0.75 * d, lsq: t > LUMP && t < LUMP + 0.15 ? 0.7 : 1 });
      mitts(c, hands); if (t > LUMP && t < LUMP + 0.25) burst(c, HX, FL - 40, 220, 7, 7); c.restore(); },
    // 6. LOW ANGLE on the lump at the bottom: he shakes it once more... the lump just bounces. boing.
    (c, t, lt) => { const b = t > BOUNCE ? Math.abs(Math.sin((t - BOUNCE) * 14)) * dec(t, BOUNCE, 4) : 0, sh = t > BOUNCE - 0.15 && t < BOUNCE ? 1 : 0;
      c.save(); cam(c, HX - 20, FL - 250, 2.3 + lt * 0.1, 0.08, 0, t); room(c, t); bed(c, t, 'none');
      const hy = -170 - sh * 25, hands = stick(c, HX, HY, HS, 0, { eyes: 'angry', mouth: 'grit', look: [0, 26], hL: [-95, hy], hR: [95, hy], arm: [82, 78] }, t);
      hangCover(c, toW(-95, hy), toW(95, hy), 400 - b * 80, t, { flap: 0.1, ph: t * 8, lump: 1, lsq: 1 + b * 0.25 }); mitts(c, hands); c.restore(); },
    // 7. MACRO: the eye twitch
    (c, t, lt) => { c.save(); cam(c, HX - 8, HY - 352, 4.6 + lt * 0.3, 0.06, t > 8.4 ? 2 : 0, t); room(c, t); bed(c, t, 'none');
      stick(c, HX, HY, HS, 0, { eyes: 'angry', twitch: t > 8.4 ? 1 : 0, mouth: t > 8.6 ? 'wobble' : 'flat', red: 0.3 + lt * 0.2, look: [0, 18], hL: [-95, -170], hR: [95, -170] }, t); c.restore(); },
    // 8. WIDE: he DIVES headfirst into the cover on the floor... legs kicking... slurp, gone
    (c, t, lt) => { c.save(); cam(c, 640, 1360, 1.35 + lt * 0.04, 0, shakeAt(t, DIVE, 10, 0.2), t); room(c, t); bed(c, t, 'none');
      const mound = (bump) => { cloth(c, (k) => { k.moveTo(180, FL); k.quadraticCurveTo(200, FL - 210 - bump, 450, FL - 200 - bump * 0.5); k.quadraticCurveTo(700, FL - 190 + bump, 740, FL - 80); k.quadraticCurveTo(760, FL, 740, FL); k.closePath(); }, [160, FL - 280, 780, FL + 20]); };
      if (t < DIVE) { const crouch = Math.sin(win(t, 9.2, LEAP) * Math.PI), fly = win(t, LEAP, DIVE);
        mound(0); ell(c, 735, FL - 70, 20, 60, '#1c2034', 0);
        const x = lerp(HX + 40, 760, ein(fly)), y = HY + crouch * 30 - Math.sin(fly * Math.PI) * 220 + fly * 140, rot = -1.6 * eout(fly);
        const hands = stick(c, x, y, HS, rot, { eyes: fly > 0 ? 'wide' : 'angry', mouth: fly > 0 ? 'scream' : 'grit', red: 0.4, look: [-26, 10], sy: 1 - crouch * 0.12, hL: fly > 0 ? [-40, -260] : [-90, -100], hR: fly > 0 ? [40, -260] : [90, -100], arm: [90, 86] }, t); mitts(c, hands); }
      else { const kick = t < SLURP ? Math.sin(t * 28) : 0, gone = eio(win(t, SLURP, SLURP + 0.15));
        if (gone < 1) { c.save(); c.translate(lerp(0, -300, gone), 0); stick(c, 770, FL - 85, HS, -1.62, { noLegs: false, legL: [-0.3 + kick * 0.5, 0.4], legR: [0.3 - kick * 0.5, -0.4], eyes: 'shut' }, t); c.restore(); }
        mound(Math.sin(t * 22) * 10); ell(c, 735, FL - 70, 20, 60, '#1c2034', 0); }
      c.restore(); },
    // 9. WIDE: the cover fights back from the inside: elbows, knees... it stands up
    (c, t, lt) => { const up = eio(win(t, RISE - 0.2, RISE + 0.25)); const bump = BUMPS.map((b, i) => { const q = clamp(1 - Math.abs(t - b - 0.08) / 0.18); return q > 0 ? [[-1, 0.6], [1, 0.45], [-0.2, 1.0]][i].concat([60 * q]) : null; }).filter(Boolean);
      c.save(); cam(c, 560, 1330, 1.35 + lt * 0.05, 0, shakeAt(t, BUMPS[0], 5) + shakeAt(t, BUMPS[1], 5) + shakeAt(t, BUMPS[2], 5), t); room(c, t); bed(c, t, 'none');
      blob(c, 470, FL, 1.25, t, { sq: lerp(0.95, 0, up) + Math.sin(t * 18) * 0.04 * (1 - up), bump, eyes: up > 0.5 ? 'open' : 'shut', look: 1, noFeet: up < 0.6, face: 0.2 }); c.restore(); },
    // 10. INSIDE THE COVER (POV): dark, two big white eyes... a duvet corner slaps him in the face
    (c, t, lt) => { c.save(); cam(c, 540, 960, 1 + lt * 0.05, Math.sin(t * 1.3) * 0.04, shakeAt(t, SLAP, 14, 0.25), t);
      const g = c.createRadialGradient(540, 900, 80, 540, 960, 1100); g.addColorStop(0, '#2e4a86'); g.addColorStop(1, '#0c1228'); c.fillStyle = g; c.fillRect(-300, -300, 1700, 2600);
      c.fillStyle = 'rgba(160,190,255,0.12)'; for (let y = -200, r = 0; y < 2300; y += 90, r++) for (let x = -200 + (r % 2) * 45; x < 1300; x += 90) { c.beginPath(); c.arc(x, y, 9, 0, TAU); c.fill(); }
      const hit = t > SLAP, look = Math.sin(t * 3.2) * 18, sq = hit && t < SLAP + 0.4 ? 0.5 : 1;
      for (const u of [-1, 1]) { const ex = 540 + u * 150, ey = 980; if (hit && t < SLAP + 0.5) line(c, [[ex - 70, ey], [ex, ey + 30], [ex + 70, ey]], 14, '#fff');
        else { ell(c, ex, ey, 105, 115 * sq, '#fff', 0); ell(c, ex + look * 2, ey + 10, 30, 30, INK, 0); } }
      if (t > SLAP - 0.18) { const u = eout(clamp((t - SLAP + 0.18) / 0.18)), back = clamp((t - SLAP - 0.2) / 0.4); c.save(); c.translate(lerp(-500, 260, u) - back * 500, 900); c.rotate(-0.3); duvet(c, 0, 0, 2.6, 0, t); c.restore(); }
      c.restore(); },
    // 11. WIDE: the cover-ghost wanders blind across the room... BONK into the wardrobe
    (c, t, lt) => { const x = t < BONK ? lerp(470, 900, (t - 13.6) / (BONK - 13.6)) : 900 - eout(clamp((t - BONK) / 0.2)) * 60, sq = t > BONK && t < BONK + 0.25 ? 0.5 * Math.sin((t - BONK) / 0.25 * Math.PI) : 0;
      const wr = 0.03 * Math.sin((t - BONK) * 22) * dec(t, BONK, 3);
      c.save(); cam(c, 760, 1300, 1.3 + lt * 0.04, 0, shakeAt(t, BONK, 16, 0.3), t); room(c, t, { wardRot: wr }); bed(c, t, 'none');
      blob(c, x, FL, 1.25, t, { walk: t < BONK, sq, face: 0.6, look: Math.sin(t * 4), eyes: t > BONK ? 'shut' : 'open', lean: t < BONK ? 0.5 : -0.4 }); if (t > BONK && t < BONK + 0.3) burst(c, 1000, 1190, 70, 8, 8); c.restore(); },
    // 12. MED: the pillows on top of the wardrobe tumble down onto him: pomf, pomf, pomf (one stays as a hat)
    (c, t, lt) => { const wr = 0.03 * Math.sin((t - BONK) * 22) * dec(t, BONK, 3);
      c.save(); cam(c, 1000, 1050, 1.6 + lt * 0.06, 0.06, shakeAt(t, PILT[0], 6, 0.2) + shakeAt(t, PILT[2], 8, 0.2), t); room(c, t, { wardRot: wr, noPillows: true }); bed(c, t, 'none');
      const bx = 840, hTop = FL - 560 * 1.25; let sq = 0; PILT.forEach((p) => { if (t > p && t < p + 0.2) sq = 0.35 * Math.sin((t - p) / 0.2 * Math.PI); });
      blob(c, bx, FL, 1.25, t, { sq, face: 0.4, eyes: t > PILT[0] ? 'shut' : 'open', look: 1, hat: t > PILT[2] + 0.05 });
      PIL.forEach(([px, py, ps, pr, pc], i) => { if (i === 2 && t > PILT[2] + 0.05) return; const tt = t - (PILT[i] - 0.35); if (tt < 0) { pillow(c, px, py, ps, pr, pc); return; }
        const u = clamp(tt / 0.35), x = lerp(px, bx + (i - 1) * 50, u), y = lerp(py, hTop - 20, u * u); if (tt < 0.35) pillow(c, x, y, ps, pr + u * 2, pc); else { const d = tt - 0.35; if (i < 2) pillow(c, bx + (i ? 1 : -1) * (120 + d * 500), hTop + 60 + d * d * 2400, ps, pr + d * 6, pc); } });
      c.restore(); },
    // 13. WIDE: dizzy... stars... the ghost turns toward the mirror
    (c, t, lt) => { c.save(); cam(c, 900, 1240, 1.45 + lt * 0.05, -0.03, 0, t); room(c, t, { noPillows: true, pilFloor: true }); bed(c, t, 'none');
      const turn = eio(win(t, 17.0, 17.6)); blob(c, 840 + Math.sin(t * 3) * 14, FL, 1.25, t, { eyes: t < 17.0 ? 'dizzy' : 'open', face: lerp(-0.2, 0.9, turn), look: turn, hat: true, lean: Math.sin(t * 3) * 0.5 });
      if (t < 17.2) stars(c, 850, FL - 760, t, 120); c.restore(); },
    // 14. MIRROR CU: a GHOST! ...it's him. He jumps out of his skin (and so does the ghost)
    (c, t, lt) => { const j = t > SCARE ? Math.sin(clamp((t - SCARE) / 0.45) * Math.PI) : 0;
      if (t > SCARE + 0.3) { const jb = Math.sin(clamp((t - SCARE - 0.3) / 0.4) * Math.PI), bk = eout(clamp((t - SCARE - 0.3) / 0.3));
        c.save(); cam(c, 960, 1180, 1.45, 0.05, shakeAt(t, SCARE + 0.3, 10, 0.25), t); room(c, t, { noPillows: true, pilFloor: true }); bed(c, t, 'none');
        c.save(); c.beginPath(); c.roundRect(1030, 720, 150, 820, 6); c.clip(); c.fillStyle = '#b9cfd8'; c.fillRect(1000, 700, 220, 900); blob(c, 1105 - bk * 30, FL - 110 - jb * 120, 0.62, t, { eyes: 'wide', face: -0.1, look: -1, hat: true, sq: -jb * 0.3 }); c.restore();
        blob(c, 860 - bk * 120, FL - jb * 140, 1.15, t, { eyes: 'wide', face: 0.8, look: 1, hat: true, sq: -jb * 0.3, lean: -0.6 }); burst(c, 860 - bk * 120, FL - 900, 60, 6, 8); c.restore(); return; }
      c.save(); cam(c, 1105, 1150, 2.15 + lt * 0.2 + (t > SCARE ? 0.4 : 0), 0, shakeAt(t, SCARE, 14, 0.3), t); room(c, t, { noPillows: true, pilFloor: true });
      c.save(); c.beginPath(); c.roundRect(1030, 720, 150, 820, 6); c.clip(); c.fillStyle = '#b9cfd8'; c.fillRect(1000, 700, 220, 900);
      blob(c, 1105, FL - 110 - j * 160, 0.62, t, { eyes: t > SCARE ? 'wide' : 'open', face: -0.1, look: -1, hat: true, sq: -j * 0.3 });
      c.fillStyle = 'rgba(255,255,255,0.45)'; c.translate(1100, 1100); c.rotate(0.5); c.fillRect(-12, -600, 22, 1200); c.fillRect(30, -600, 9, 1200); c.restore();
      if (t > SCARE && t < SCARE + 0.4) burst(c, 1105, 1000, 140, 10, 9); c.restore(); },
    // 15. WIDE: TIMBER. The ghost topples backward: THUD. The cover slips off... he's tangled on the floor
    (c, t, lt) => { c.save(); cam(c, 700, 1380, 1.5 + lt * 0.04, 0, shakeAt(t, TOPPLE, 18, 0.3), t); room(c, t, { noPillows: true, pilFloor: true }); bed(c, t, 'none');
      if (t < TOPPLE) { const f = ein(win(t, 19.2, TOPPLE)); c.save(); c.translate(840, FL); c.rotate(-f * 1.45); c.translate(-840, -FL); blob(c, 840, FL, 1.25, t, { eyes: 'wide', face: 0.3, hat: true, look: 0 }); c.restore(); }
      else { const hands = stick(c, 820, FL - 60, HS, -1.57, { eyes: t < TOPPLE + 0.5 ? 'dizzy' : 'angry', mouth: 'frown', legL: [-0.2, 0.3], legR: [0.2, -0.3], hL: [-150, -120], hR: [150, -140], red: clamp((t - 20.0) / 0.6) * 0.5 }, t);
        cloth(c, (k) => { k.moveTo(820, FL - 110); k.bezierCurveTo(940, FL - 200, 1060, FL - 40, 1150, FL - 20); k.lineTo(1150, FL); k.lineTo(820, FL); k.closePath(); }, [800, FL - 220, 1180, FL + 10]);
        for (let k = 0; k < 3; k++) line(c, [[880 + k * 80, FL - 130 + k * 30], [880 + k * 80 + 40, FL - 10]], 5, 'rgba(21,21,23,0.5)');
        duvet(c, 300, FL - 40, 0.8, 0.1, t, { sy: 0.7 }); pillow(c, 1250, FL - 60, 0.7, 0.4, '#e3b9c4'); mitts(c, hands);
        if (t > TOPPLE + 0.5) steam(c, 820 - 350, FL - 110, t, clamp((t - 20.1) / 0.3)); }
      c.restore(); },
    // 16. MACRO: RAGE. Red face, bulging eyes, steam
    (c, t, lt) => { c.save(); cam(c, HX - 6, HY - 352, 4.1 + lt * 0.45, -0.1, 4, t); room(c, t, { noPillows: true, pilFloor: true });
      stick(c, HX, HY, HS, 0, { eyes: 'bulge', mouth: 'grit', red: 0.55 + lt * 0.4, hL: [-60, -60], hR: [60, -60] }, t); strain(c, HX, HY - 352, t, 150); steam(c, HX, HY - 470, t); c.restore(); },
    // 17. LOW-ANGLE HERO: he swings the whole thing round and round like a lasso: whoosh, whoosh, whoosh
    (c, t, lt) => { const sp = clamp((t - SPIN[0]) / (SPIN[1] - SPIN[0])), a = sp * TAU * 3.2 + 0.4;
      c.save(); cam(c, HX - 40, HY - 120, 1.3 + lt * 0.06, 0.1, 3, t); room(c, t, { noPillows: true, pilFloor: true }); bed(c, t, 'none');
      const hx = Math.cos(a) * 70, hand = [hx, -150 + Math.sin(a) * 10]; const back = Math.sin(a) < 0;
      const end = toW(hx + Math.cos(a) * 340, -150 + Math.sin(a) * 40), base = toW(...hand);
      const swing = () => { cloth(c, (k) => { k.moveTo(base[0], base[1] - 20); k.quadraticCurveTo((base[0] + end[0]) / 2, (base[1] + end[1]) / 2 - 60, end[0], end[1] - 50); k.lineTo(end[0], end[1] + 50); k.quadraticCurveTo((base[0] + end[0]) / 2, (base[1] + end[1]) / 2 + 40, base[0], base[1] + 20); k.closePath(); }, [Math.min(base[0], end[0]) - 80, base[1] - 200, Math.max(base[0], end[0]) + 80, base[1] + 200]); ell(c, end[0], end[1] + 20, 80, 70, COV, 7); };
      if (back) swing(); const hands = stick(c, HX, HY, HS, 0, { eyes: 'bulge', mouth: 'scream', red: 0.6, look: [Math.cos(a) * 20, -10], hL: [hand[0] - 10, hand[1]], hR: [hand[0] + 10, hand[1] - 6], arm: [84, 80] }, t);
      if (!back) swing(); mitts(c, hands);
      for (let i = 0; i < 3; i++) { c.save(); c.strokeStyle = 'rgba(21,21,23,0.35)'; c.lineWidth = 8; c.beginPath(); c.ellipse(HX, HY - 180, 420 + i * 30, 70 + i * 8, 0, a - 1.2 - i * 0.2, a - 0.2 - i * 0.2); c.stroke(); c.restore(); } c.restore(); },
    // 18. WIDE (MID-POINT): CRACK! It balloons into a giant parachute... and LIFTS HIM off the floor
    (c, t, lt) => { const inf = eout(win(t, CRACK, CRACK + 0.35)), lift = ein(win(t, 23.55, 24.4)), hy = HY - lift * 520;
      c.save(); cam(c, 720, lerp(1150, 900, lift), 1.15 + lt * 0.05, 0, shakeAt(t, CRACK, 22, 0.3), t); room(c, t, { noPillows: true, pilFloor: true }); bed(c, t, 'none');
      const cx = HX, top = hy - 340 * HS - lerp(80, 620, inf), rw = lerp(160, 520, inf), A = toW(-110, -170, HX, hy), B = toW(110, -170, HX, hy);
      cloth(c, (k) => { k.moveTo(A[0], A[1]); k.bezierCurveTo(cx - rw * 1.1, A[1] - 120, cx - rw * 1.2, top + 60, cx, top); k.bezierCurveTo(cx + rw * 1.2, top + 60, cx + rw * 1.1, B[1] - 120, B[0], B[1]); k.quadraticCurveTo(cx, A[1] - 90 - inf * 120 + Math.sin(t * 20) * 10, A[0], A[1]); k.closePath(); }, [cx - rw * 1.3, top - 60, cx + rw * 1.3, A[1] + 40]);
      for (const s of [-1, 1]) line(c, [[cx + s * rw * 0.5, top + 140], [cx + s * 60, A[1] - 90 - inf * 90]], 4, 'rgba(21,21,23,0.35)');
      const dl = Math.sin(t * 9) * 0.3;
      const hands = stick(c, HX, hy, HS, 0, { eyes: lift > 0.05 ? 'wide' : 'shut', mouth: lift > 0.05 ? 'o' : 'grit', look: [0, 28], hL: [-110, -170], hR: [110, -170], arm: [84, 80], legL: [-0.1 + dl, 0.2], legR: [0.1 - dl, -0.2], sy: 1 + lift * 0.06 }, t); mitts(c, hands);
      if (t > CRACK && t < CRACK + 0.25) burst(c, cx, A[1] - 60, 160, 10, 9); if (lift > 0) for (let i = 0; i < 5; i++) line(c, [[HX - 140 + i * 70, hy + 300], [HX - 140 + i * 70, hy + 300 + 160 * lift]], 6, 'rgba(21,21,23,0.35)'); c.restore(); },
    // 19. AT THE LENS: the whole billowing thing comes down on the camera... FLUMP. Darkness.
    (c, t, lt) => { const u = clamp((t - 24.4) / (LENS - 24.4)); c.save(); cam(c, 540, 960, 1, 0, shakeAt(t, LENS, 30, 0.25), t);
      c.fillStyle = WALL; c.fillRect(-200, -200, 1500, 2400); c.fillStyle = WALL2; c.fillRect(-200, 1500, 1500, 120); c.fillStyle = FLOOR; c.fillRect(-200, 1620, 1500, 800);
      if (t < LENS) { speed(c, 540, 960, 30, t); const s = lerp(1.3, 5, ein(u)); cloth(c, (k) => { k.moveTo(540 - 300 * s, 960 + 100 * s); k.bezierCurveTo(540 - 330 * s, 960 - 260 * s, 540 + 330 * s, 960 - 260 * s, 540 + 300 * s, 960 + 100 * s); for (let i = 1; i <= 6; i++) k.quadraticCurveTo(540 + 300 * s - (i - 0.5) * 100 * s, 960 + (130 + Math.sin(t * 20 + i) * 20) * s, 540 + 300 * s - i * 100 * s, 960 + 100 * s); k.closePath(); }, [540 - 340 * s, 960 - 300 * s, 540 + 340 * s, 960 + 160 * s]);
        const st = toW(0, 0, 540, 960 + 240 * s, s * 0.5); stick(c, st[0], st[1], s * 0.5, Math.sin(t * 8) * 0.2, { eyes: 'wide', mouth: 'scream', hL: [-110, -170], hR: [110, -170], arm: [84, 80] }, t); }
      else cloth(c, (k) => k.rect(-200, -200, 1500, 2400), [-200, -200, 1300, 2200], '#3b5a96');
      c.restore(); },
    // 20. DARK: under the fabric. Silence... it slowly slides off the lens
    (c, t, lt) => { const sl = ein(win(t, 26.15, 26.6)); c.save(); cam(c, 540, 960, 1.05, 0, 0, t); c.fillStyle = WALL; c.fillRect(-200, -200, 1500, 2400); c.fillStyle = FLOOR; c.fillRect(-200, 1500, 1500, 900);
      c.translate(0, sl * 2200); cloth(c, (k) => k.rect(-200, -400, 1500, 2600), [-200, -400, 1300, 2200], '#2a3f6e'); ell(c, 540, 1300, 300, 30, 'rgba(0,0,0,0.25)', 0); c.restore();
      if (t < 26.15) { const bl = t > 25.95 && t < 26.05; for (const u of [-1, 1]) { if (bl) line(c, [[540 + u * 110 - 50, 960], [540 + u * 110 + 50, 965]], 12, '#fff'); else { ell(c, 540 + u * 110, 960, 70, 78, '#fff', 0); ell(c, 540 + u * 110 + Math.sin(t * 4) * 20, 970, 22, 22, INK, 0); } } } },
    // 21. OVERHEAD POV: ...the bed. PERFECTLY made. All four corners. He's flat on the floor beside it. Glory.
    (c, t, lt) => { const g = t > GLORY; c.save(); cam(c, 540, 960, 1.02 + lt * 0.04, -0.04 + lt * 0.02, 0, t);
      c.fillStyle = FLOOR; c.fillRect(-300, -300, 1700, 2600); for (let i = -3; i < 12; i++) line(c, [[i * 130, -300], [i * 130, 2300]], 4, 'rgba(21,21,23,0.13)');
      if (g) { c.save(); c.translate(500, 960); c.rotate(t * 0.5); for (let i = 0; i < 14; i++) { c.rotate(TAU / 14); c.fillStyle = i % 2 ? 'rgba(255,240,170,0.6)' : 'rgba(255,255,255,0.35)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-110, -1500); c.lineTo(110, -1500); c.closePath(); c.fill(); } c.restore(); }
      rect(c, 220, 270, 560, 70, WOOD2, 8, 10); rect(c, 240, 330, 520, 1230, SHEET, 8, 16); pillow(c, 500, 450, 1.6, 0);
      cloth(c, (k) => k.roundRect(230, 620, 540, 960, 18), [220, 600, 790, 1600]); rect(c, 230, 600, 540, 70, DUV, 7, 18);
      for (const [x, y] of [[250, 690], [750, 690], [250, 1555], [750, 1555]]) if (g) sparkle(c, x, y, t + x, 1.1);
      const hands = stick(c, 925, 1060, 1.55, 0.06, { eyes: t < 26.9 ? 'shut' : 'wide', mouth: t < 26.9 ? 'flat' : 'o', look: [-26, 0], legL: [-0.35, 0.1], legR: [0.4, -0.1], hL: [-150, -230], hR: [130, -40], arm: [90, 86] }, t); mitts(c, hands);
      c.restore(); },
    // 22. MED: he gets up... it's real. Gasp.
    (c, t, lt) => { const up = eout(win(t, 28.4, 28.9)), gs = t > GASP; c.save(); cam(c, 640, 1200, 1.7 + lt * 0.1, 0, 0, t); room(c, t, { noPillows: true, pilFloor: true });
      c.save(); c.translate(480, 1300); c.rotate(t * 0.5); for (let i = 0; i < 12; i++) { c.rotate(TAU / 12); c.fillStyle = i % 2 ? 'rgba(255,240,170,0.5)' : 'rgba(255,255,255,0.3)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-100, -1300); c.lineTo(100, -1300); c.closePath(); c.fill(); } c.restore();
      bed(c, t, 'perfect'); sparkle(c, 380, MT - 90, t, 1.2); sparkle(c, 760, MT - 70, t + 1, 1); sparkle(c, 790, MT + 130, t + 2, 0.9);
      const hands = stick(c, HX, HY + (1 - up) * 160, HS, 0, { eyes: gs ? 'wide' : 'open', mouth: gs ? 'o' : 'flat', look: [-26, 10], hL: gs ? [-50, -230] : [-80, -60], hR: gs ? [40, -230] : [80, -60], arm: [88, 84], sy: 1 + (gs ? 0.04 * Math.sin(clamp((t - GASP) / 0.3) * Math.PI) : 0) }, t); mitts(c, hands); c.restore(); },
    // 23. MACRO: tears of joy, happy eyes. Fist pump.
    (c, t, lt) => { const pump = Math.max(0, Math.sin((t - 30.2) * 12)) * (t > 30.2 ? 1 : 0); c.save(); cam(c, HX - 6, HY - 330, 3.6 + lt * 0.25, 0.05, pump * 3, t); room(c, t, { noPillows: true, pilFloor: true }); bed(c, t, 'perfect');
      const hands = stick(c, HX, HY, HS, 0, { eyes: 'happy', mouth: 'grin', tear: 1, hL: [-60, -60], hR: t > 30.2 ? [70, -150 - pump * 40] : [60, -60], arm: [84, 80] }, t); mitts(c, hands);
      sparkle(c, HX - 90, HY - 420, t, 1); sparkle(c, HX + 100, HY - 440, t + 0.4, 1.2); c.restore(); },
    // 24. WIDE: he backs up... runs... and FLOPS onto his perfect bed
    (c, t, lt) => { let x = HX, y = HY, rot = 0, o; const back = eio(win(t, 31.2, 31.7)), run = win(t, RUN, FLOP);
      const land = t > FLOP, bob = land ? -Math.abs(Math.sin((t - FLOP) * 16)) * 26 * dec(t, FLOP, 3) : 0;
      if (t < RUN) { x = lerp(HX, 1080, back); o = { eyes: 'happy', mouth: 'grin', legL: [Math.sin(t * 20) * 0.3 * (back < 1 ? 1 : 0), 0], legR: [-Math.sin(t * 20) * 0.3 * (back < 1 ? 1 : 0), 0], hL: [-90, -90], hR: [90, -90] }; }
      else if (!land) { x = lerp(1080, 640, eio(run)); y = HY - Math.sin(run * Math.PI) * 260 + run * 60; rot = -1.5 * eio(run); o = { eyes: 'happy', mouth: 'grin', legL: [-0.4, 0.3], legR: [0.5, -0.2], hL: [-140, -200], hR: [140, -200], arm: [88, 84] }; }
      else { x = 640; y = MT - 60 + bob; rot = -1.57; o = { eyes: 'happy', mouth: 'grin', legL: [-0.1, 0.2], legR: [0.3, -0.2], hL: [-150, -200], hR: [150, -200], arm: [88, 84], sy: 1 - (t < FLOP + 0.12 ? 0.08 : 0) }; }
      c.save(); cam(c, lerp(720, 600, eio(win(t, RUN, FLOP))), 1260, lerp(1.3, 1.02, eio(win(t, RUN, FLOP))) + lt * 0.03, 0, shakeAt(t, FLOP, 14, 0.25), t); room(c, t, { noPillows: true, pilFloor: true }); bed(c, t, 'perfect', { bob: bob * 0.6 });
      const hands = stick(c, x, y, HS, rot, o, t); mitts(c, hands); if (land && t < FLOP + 0.3) burst(c, 480, MT - 70, 180, 8, 8); c.restore(); },
    // 25. LOW at the foot of the bed: the bounce SHOOTS the duvet out of the open end... flop onto the floor
    (c, t, lt) => { const u = win(t, SHOOT, LAND), landed = t > LAND; c.save(); cam(c, 860, 1440, 2.2 + lt * 0.12, -0.1, shakeAt(t, LAND, 10, 0.2), t); room(c, t, { noPillows: true, pilFloor: true });
      bed(c, t, t < SHOOT ? 'perfect' : 'flat', { bob: -Math.abs(Math.sin((t - FLOP) * 16)) * 16 * dec(t, FLOP, 3) });
      stick(c, 640, MT - 60, HS, -1.57, { eyes: 'happy', mouth: 'grin', legL: [-0.1, 0.2], legR: [0.3, -0.2], hL: [-150, -200], hR: [150, -200], arm: [88, 84] }, t);
      if (t > SHOOT) { const x = lerp(760, 1000, eout(u)), y = landed ? FL - 60 : lerp(MT - 60, FL - 70, u * u); duvet(c, x, y, 1.35, landed ? 0 : u * 0.6, t, { sy: landed ? 0.7 + 0.2 * dec(t, LAND, 8) : 0.85, sx: landed ? 1.1 : 1 }); if (!landed) for (let i = 0; i < 4; i++) line(c, [[x - 190 - i * 30, y - 60 + i * 35], [x - 320 - i * 30, y - 60 + i * 35]], 7, 'rgba(21,21,23,0.45)'); }
      c.restore(); },
    // 26. WIDE: ...the empty cover sags flat around him. (silence)
    (c, t, lt) => { const sg = eout(win(t, DEFL, DEFL + 0.5)); c.save(); cam(c, 610, 1300, 1.0 + lt * 0.03, 0, 0, t); room(c, t, { noPillows: true, pilFloor: true }); bed(c, t, 'flat', { sag: sg * 10 });
      duvet(c, 960, FL - 55, 1.2, 0, t, { sy: 0.7, sx: 1.1 });
      stick(c, 640, MT - 52 + sg * 8, HS, -1.57, { eyes: t < 35.3 ? 'happy' : 'open', mouth: t < 35.3 ? 'grin' : 'flat', look: [24, 0], legL: [-0.1, 0.2], legR: [0.3, -0.2], hL: [-150, -200], hR: [150, -200], arm: [88, 84] }, t);
      if (t > DEFL && t < DEFL + 0.6) { c.save(); c.globalAlpha = 1 - (t - DEFL) / 0.6; for (let k = 0; k < 3; k++) ell(c, 810 + k * 40 + (t - DEFL) * 300, MT + 40 - k * 20, 24 - k * 5, 16 - k * 3, '#fff', 4); c.restore(); }
      c.restore(); },
    // 27. MACRO: the eye twitch. Again. Harder.
    (c, t, lt) => { c.save(); cam(c, 290, MT - 44, 4.0 + lt * 0.35, 1.45, t > 36.3 ? 3 : 0, t); room(c, t, { noPillows: true, pilFloor: true }); bed(c, t, 'flat', { sag: 10 });
      stick(c, 640, MT - 44, HS, -1.57, { eyes: 'angry', twitch: t > 36.3 ? 1.6 : 0, mouth: 'wobble', red: 0.3 + lt * 0.3, look: [24, 0], legL: [-0.1, 0.2], legR: [0.3, -0.2], hL: [-150, -200], hR: [150, -200], arm: [88, 84] }, t); c.restore(); },
    // 28. WIDE: he marches over, hurls the duvet back onto the bed... and grabs the empty cover. Again.
    (c, t, lt) => { const thrown = t > THROW, fly = win(t, 37.65, THROW), grab = eio(win(t, 38.0, GRAB));
      c.save(); cam(c, 720, 1200, 1.42 + lt * 0.03, 0, shakeAt(t, THROW, 8, 0.2), t); room(c, t, { noPillows: true, pilFloor: true }); bed(c, t, thrown ? 'bare' : 'none');
      const hx = lerp(960, HX, grab); let hL, hR, dx, dy;
      if (t < 37.65) { hL = [-70, -150]; hR = [70, -150]; dx = hx; dy = HY - 120; }
      else if (!thrown) { hL = [-150, -190]; hR = [-60, -210]; dx = lerp(hx, 560, eout(fly)); dy = lerp(HY - 150, MT - 30, fly) - Math.sin(fly * Math.PI) * 200; }
      else { hL = [lerp(-150, -105, grab), lerp(-160, -140, grab)]; hR = [lerp(-60, 105, grab), lerp(-180, -140, grab)]; }
      const hands = stick(c, hx, HY, HS, t < 37.65 ? 0 : -0.06, { eyes: 'squint', mouth: 'grit', look: [-20, 4], red: 0.2, hL, hR, arm: [84, 80] }, t);
      if (!thrown) duvet(c, dx, dy, t < 37.65 ? 0.7 : 0.8, fly * 3, t);
      if (t > GRAB) hangCover(c, toW(-105, -140, hx), toW(105, -140, hx), 310, t, { flap: 0.15, ph: t * 14 });
      else cloth(c, (k) => k.ellipse(980 + 160, FL - 14, 220, 22, 0, 0, TAU), [900, FL - 60, 1400, FL + 20]);
      mitts(c, hands); c.restore(); },
    // 29. WIDE (= frame 0): holding the empty cover, glaring at the duvet. Round two. (loops)
    (c, t, lt) => holdShot(c, t, -1.2 + lt * 0.4, lt, -0.06 + lt * 0.033),
  ];
  function badge(c) { c.save(); c.font = '700 58px "Fredoka"'; const s = 'me vs a duvet cover', w = c.measureText(s).width + 80; c.fillStyle = 'rgba(255,255,255,0.93)'; c.beginPath(); c.roundRect(540 - w / 2, 170, w, 96, 48); c.fill(); c.fillStyle = INK; c.textAlign = 'center'; c.fillText(s, 540, 238); c.restore(); }
  function explainer(ctx, Wc, Hc, t) { ctx.save(); ctx.scale(Wc / W, Hc / HH); let i = 0; while (i < SH.length - 1 && t >= CUT[i + 1]) i++; { const lt = t - CUT[i], z = 1.03 + 0.035 * clamp(lt / 1.6) + 0.012 * Math.sin(t * 1.3); ctx.save(); ctx.translate(540 + Math.sin(t * 0.9) * 14, 960 + Math.cos(t * 0.7) * 12); ctx.scale(z, z); ctx.rotate(Math.sin(t * 0.6) * 0.006); ctx.translate(-540, -960); SH[i](ctx, t, lt); ctx.restore(); } badge(ctx); ctx.restore(); }
  function scoreSound(k) { CUT.slice(1, -1).forEach((c) => k.play('swish', c, { gain: 0.05, minor: true })); }
  window.BEATS = SH.map((_, i) => ({ id: 'shot' + (i + 1), s: CUT[i], e: Math.min(DURATION, CUT[i + 1]) }));
  window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
  window.thumbnail = (ctx, Wc, Hc) => explainer(ctx, Wc, Hc, 23.9);
})();
