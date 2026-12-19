// ===== Wordless stickman comedy Short, 1080x1920, 17.5 s: "me vs a vending machine" (original premise and gags) =====
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2, DURATION = 17.5;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
  const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2), eout = (x) => 1 - Math.pow(1 - x, 3), ein = (x) => x * x * x;
  const win = (t, a, b) => clamp((t - a) / (b - a));
  const hsh = (x, y = 0) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  const INK = "#151517", SKIN = "#a7adb5", WALL = "#c9d3d3", WALL2 = "#b7c3c4", TILE = "#e2ddd0", MACH = "#b8573f", MACH2 = "#9a4632", GLASS = "#d9ecef", PANEL = "#5d6268", RED = "#d84a3a";
  const line = (c, pts, lw, col = INK) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  const ell = (c, x, y, rx, ry, fill, lw = 7, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.stroke(); } };
  const rect = (c, x, y, w, h, fill, lw = 7, r = 0) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } };

  // two-bone IK: target (tx,ty) relative to the shoulder, angles measured from straight down (+ = toward +x)
  function ik(tx, ty, L1, L2, bend = 1) {
    const d = clamp(Math.hypot(tx, ty), 1, L1 + L2 - 0.5), th = Math.atan2(tx, ty);
    const al = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), el = Math.acos(clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
    return [th + bend * al, -bend * (Math.PI - el)];
  }
  // ---------- the stickman (same look as the approved sample) ----------
  // o: hL/hR hand targets in local coords (hips 0,0; up -y), arm [L1,L2], eyes open|shut|wide|angry|dizzy|bulge, mouth flat|grit|o|scream|frown|grin,
  // sx/sy squash, back (no face), red (0..1 straining flush), tilt, held(c,x,y,a), look [x,y]. Returns the hands' transforms for drawing them on top later.
  function stick(c, x, y, s, rot, o = {}, t = 0) {
    const hands = [];
    c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s * (o.sx || 1), s * (o.sy || 1));
    const [L1, L2] = o.arm || [70, 66];
    const limb = (x0, y0, a1, a2, l1, l2, end) => { const x1 = x0 + Math.sin(a1) * l1, y1 = y0 + Math.cos(a1) * l1, x2 = x1 + Math.sin(a1 + a2) * l2, y2 = y1 + Math.cos(a1 + a2) * l2; line(c, [[x0, y0], [x1, y1], [x2, y2]], 15); line(c, [[x0, y0], [x1, y1], [x2, y2]], 7, SKIN); end(x2, y2, a1 + a2); };
    const foot = (x2, y2, a) => ell(c, x2 + 16 * Math.cos(a), y2 + 4, 30, 15, SKIN, 6, -a * 0.3);
    const hand = (x2, y2, a, held) => { ell(c, x2, y2, 15, 15, SKIN, 6); hands.push({ m: c.getTransform(), x: x2, y: y2 }); if (held) held(c, x2, y2, a); };
    const breathe = Math.sin(t * 2.2) * 2;
    limb(-6, 0, ...(o.legL || [-0.15, 0.05]), 75, 75, foot); limb(6, 0, ...(o.legR || [0.15, -0.05]), 75, 75, foot);
    const ny = -150 - breathe;
    line(c, [[0, 0], [0, ny]], 16); line(c, [[0, 0], [0, ny]], 8, SKIN);
    const shY = ny * 0.82;
    const arm = (side) => { const tg = side < 0 ? o.hL : o.hR; const ang = tg ? ik(tg[0], tg[1] - shY, L1, L2, -side * (o.bend || 1)) : (side < 0 ? (o.armL || [-0.3, -0.2]) : (o.armR || [0.3, 0.2])); limb(0, shY, ang[0], ang[1], L1, L2, (x2, y2, a) => hand(x2, y2, a, side > 0 ? o.held : o.heldL)); };
    if (o.back) { arm(-1); arm(1); }
    // head
    const hy = ny - 78 + Math.sin(t * 2.4) * 2;
    c.save(); c.translate(0, hy); c.rotate(o.tilt || 0);
    const sk = o.red ? `rgb(${lerp(167, 214, o.red) | 0},${lerp(173, 122, o.red) | 0},${lerp(181, 122, o.red) | 0})` : SKIN;
    ell(c, 0, 0, 78, 76, sk, 8);
    if (!o.back) {
      const [lx, ly] = o.look || [0, 0], e = o.eyes || 'open', blink = e === 'open' && (t * 0.8 + 0.37) % 2.7 < 0.1;
      const tr = e === 'bulge' ? Math.sin(t * 70) * 2.5 : 0;
      for (const u of [-1, 1]) { const ex = u * 28 + tr, ey = -12;
        if (e === 'shut' || blink) line(c, [[ex - 16, ey + 2], [ex, ey + 8], [ex + 16, ey + 2]], 6);
        else if (e === 'dizzy') { c.save(); c.translate(ex, ey); c.rotate(t * 9 * u); line(c, [[-12, -12], [12, 12]], 6); line(c, [[12, -12], [-12, 12]], 6); c.restore(); }
        else if (e === 'squint') { line(c, [[ex - 18, ey - 6], [ex + 14, ey]], 7); line(c, [[ex - 18, ey + 6], [ex + 14, ey]], 7); }
        else { const R = e === 'wide' ? 26 : e === 'bulge' ? 31 : 21, pr = e === 'wide' ? 5 : e === 'bulge' ? 5 : 7; ell(c, ex, ey, R, R * 1.1, '#fff', 6); ell(c, ex + lx * 0.5, ey + ly * 0.5, pr, pr, INK, 0);
          if (e === 'angry' || e === 'bulge') line(c, [[ex - 24 * u, ey - 30 + 8], [ex + 22 * u, ey - 30 - 8]], 7);
          if (o.twitch && u > 0) line(c, [[ex - 22, ey - 24 + Math.sin(t * 40) * 4], [ex + 22, ey - 24]], 6); } }
      const m = o.mouth || 'flat', mx = 0, my = 36;
      if (m === 'grit') { rect(c, mx - 30, my - 12, 60, 26, '#fff', 5, 6); for (let i = 1; i < 4; i++) line(c, [[mx - 30 + i * 15, my - 12], [mx - 30 + i * 15, my + 14]], 3); line(c, [[mx - 30, my + 1], [mx + 30, my + 1]], 3); }
      else if (m === 'scream') ell(c, mx, my + 4, 26, 30 + Math.sin(t * 30) * 3, '#5a2a30', 6);
      else if (m === 'o') ell(c, mx, my, 10, 12, '#5a2a30', 5);
      else if (m === 'grin') { c.beginPath(); c.moveTo(mx - 30, my - 8); c.quadraticCurveTo(mx, my + 30, mx + 30, my - 8); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); }
      else if (m === 'frown') line(c, [[mx - 18, my + 8], [mx, my - 2], [mx + 18, my + 8]], 6);
      else line(c, [[mx - 16, my], [mx + 16, my]], 6);
      if (o.sweat) for (let i = 0; i < 2; i++) { const q = (t * 1.4 + i * 0.5) % 1, sx0 = (i ? 70 : -72); c.save(); c.globalAlpha = 1 - q * 0.6; c.translate(sx0 + (i ? 20 : -20) * q, -40 + q * 110); c.fillStyle = '#7cc8ee'; c.beginPath(); c.moveTo(0, -16); c.quadraticCurveTo(12, 4, 0, 10); c.quadraticCurveTo(-12, 4, 0, -16); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); c.restore(); }
    } else { line(c, [[-30, 50], [30, 50]], 4, 'rgba(21,21,23,0.25)'); }
    c.restore();
    if (!o.back) { arm(-1); arm(1); }
    c.restore();
    return hands;
  }
  const mitts = (c, hands) => { for (const h of hands || []) { c.save(); c.setTransform(h.m); ell(c, h.x, h.y, 15, 15, SKIN, 6); c.restore(); } };
  const speed = (c, cx, cy, n, t, col = 'rgba(21,21,23,0.55)') => { for (let i = 0; i < n; i++) { const a = hsh(i) * TAU, r0 = 480 + ((t * 2400 + hsh(i, 2) * 900) % 900); c.strokeStyle = col; c.lineWidth = 6 + hsh(i, 3) * 6; c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * (r0 + 260), cy + Math.sin(a) * (r0 + 260)); c.stroke(); } };
  const strain = (c, x, y, t, r = 120) => { for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + 0.3, j = Math.sin(t * 40 + i) * 6; line(c, [[x + Math.cos(a) * (r + j), y + Math.sin(a) * (r + j)], [x + Math.cos(a) * (r + 40 + j), y + Math.sin(a) * (r + 40 + j)]], 7); } };
  const stars = (c, x, y, t, r = 120) => { for (let i = 0; i < 4; i++) { const a = t * 6 + i * TAU / 4; c.save(); c.translate(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.3); c.rotate(t * 5); c.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? 10 : 24, b = k * Math.PI / 5; c.lineTo(Math.cos(b) * rr, Math.sin(b) * rr); } c.closePath(); c.fillStyle = '#f2d04a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.restore(); } };
  const cam = (c, x, y, z, r = 0, sh = 0, t = 0) => { c.translate(W / 2 + Math.sin(t * 61) * sh, HH / 2 + Math.cos(t * 53) * sh); c.rotate(r); c.scale(z, z); c.translate(-x, -y); };
  const shakeAt = (t, a, amp, d = 0.35) => (t >= a && t < a + d ? amp * (1 - (t - a) / d) : 0);
  // ---------- set: school/office hallway (world 1080 wide, floor at FL) ----------
  const FL = 1640, MX = 380, HX = 700, HY = 1415, HS = 1.5;
  function hall(c, t) {
    c.fillStyle = WALL; c.fillRect(-1500, -1500, 4200, 4500);
    c.fillStyle = WALL2; c.fillRect(-1500, 1270, 4200, FL - 1270); line(c, [[-1500, 1270], [2700, 1270]], 7);
    c.fillStyle = TILE; c.fillRect(-1500, FL, 4200, 1500); line(c, [[-1500, FL], [2700, FL]], 8);
    for (let j = 1; j < 6; j++) line(c, [[-1500, FL + j * j * 26], [2700, FL + j * j * 26]], 3, 'rgba(21,21,23,0.13)');
    for (let i = -12; i < 24; i++) line(c, [[i * 110, FL], [540 + (i * 110 - 540) * 2.2, FL + 900]], 3, 'rgba(21,21,23,0.13)');
    // notice board with pinned notes (no words), a wall clock that ticks
    rect(c, 790, 620, 270, 230, '#c9a77e', 8, 6); const notes = [[815, 645, '#fff7d6', -0.06], [905, 660, '#f6d2c4', 0.05], [990, 640, '#d6ecf6', -0.03], [840, 750, '#e4f2d0', 0.04], [950, 750, '#fff']];
    for (const [x, y, col, r] of notes) { c.save(); c.translate(x + 35, y + 40); c.rotate((r || 0) + Math.sin(t * 1.7 + x) * 0.015); rect(c, -35, -40, 70, 80, col, 4, 2); for (let k = 0; k < 3; k++) line(c, [[-22, -18 + k * 16], [20, -18 + k * 16]], 3, 'rgba(21,21,23,0.35)'); ell(c, 0, -34, 6, 6, RED, 3); c.restore(); }
    ell(c, 925, 470, 62, 62, '#fff', 8); const sec = Math.floor(t * 2) / 2; line(c, [[925, 470], [925 + Math.sin(sec * 0.5) * 45, 470 - Math.cos(sec * 0.5) * 45]], 4); line(c, [[925, 470], [925 + 30 * Math.sin(2.2), 470 - 30 * Math.cos(2.2)]], 7);
    // a potted plant at the far left
    rect(c, -40, 1520, 110, 120, '#c27a4a', 7, 8); for (let k = 0; k < 5; k++) { const a = -1.2 + k * 0.6 + Math.sin(t * 1.3 + k) * 0.04; c.save(); c.translate(15, 1525); c.rotate(a); ell(c, 0, -80, 26, 80, '#6f9a52', 6); c.restore(); }
  }
  // ---------- the bags ----------
  function bag(c, x, yb, s, r, col, lab, o = {}) {
    c.save(); c.translate(x, yb); c.rotate(r); c.scale(s * (o.sx || 1), s * (o.sy || 1));
    c.beginPath(); c.moveTo(-34, -100); for (let k = 0; k <= 8; k++) c.lineTo(-34 + k * 8.5, -105 + (k % 2) * 6); c.lineTo(36, -60); c.quadraticCurveTo(40, -30, 34, 0);
    for (let k = 8; k >= 0; k--) c.lineTo(-34 + k * 8.5, 4 - (k % 2) * 6); c.quadraticCurveTo(-40, -30, -36, -60); c.closePath();
    c.fillStyle = col; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.lineJoin = 'round'; c.stroke();
    line(c, [[-30, -88], [30, -88]], 3, 'rgba(21,21,23,0.4)');
    ell(c, 0, -48, 22, 17, lab, 4); ell(c, -6, -50, 7, 5, '#f7e08a', 0); ell(c, 6, -45, 6, 4, '#f7e08a', 0);
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(-26, -82, 7, 60);
    c.restore();
  }
  const ROWS = [-790, -650, -510, -370], SLOTS = [-150, -55, 40];
  const COLS = [['#d8573f', '#5aa0d8', '#8fbf5a'], ['#7b6bb5', '#f2c14e', '#e58a3a'], ['#5aa0d8', '#d8573f', '#f2c14e'], ['#8fbf5a', '#7b6bb5', '#d8573f']];
  // ---------- timeline ----------
  const CUT = [0, 1.5, 2.9, 3.8, 5.3, 6.5, 7.9, 9.4, 10.3, 11.6, 12.7, 14.1, 15.9, 17.51];
  const COIN1 = 1.25, V1 = [1.7, 2.5], TAP = [3.95, 4.2], SHK = [4.45, 5.2], COIN2 = 5.75, BTN = 6.15, V2 = [6.6, 7.1], BLAND = 7.35;
  const KICK = 8.85, LAUNCH = 9.12, LENS = 10.12, SIGH = 11.0, SIT = 12.0, DROPA = 12.2, DROPB = 12.32, RIP = 13.6, CHIP = 14.85, CRUNCH = 16.4, FLIP3 = 17.1;
  const dec = (t, a, d = 4) => (t >= a ? Math.exp(-(t - a) * d) : 0);
  function wob(t) {
    let w = 0.05 * Math.sin((t - TAP[0]) * 24) * dec(t, TAP[0], 6) + 0.05 * Math.sin((t - TAP[1]) * 24) * dec(t, TAP[1], 6);
    if (t > SHK[0] && t < SHK[1] + 0.5) w += 0.16 * Math.sin((t - SHK[0]) * 24) * (t < SHK[1] ? 1 : dec(t, SHK[1], 6));
    w += 0.12 * Math.sin((t - BLAND) * 18) * dec(t, BLAND, 3) + 0.3 * Math.sin((t - KICK) * 20) * dec(t, KICK, 2.2) + 0.12 * Math.sin((t - SIT) * 22) * dec(t, SIT, 4);
    return w + Math.sin(t * 2.1) * 0.015;
  }
  function bagA(t) { const f = eio(win(t, V1[0], V1[1])); let y = -650 + 20 * f + (t > BLAND ? 10 : 0), x = -55 + 8 * f, r = 0.36 * f + (f > 0.99 ? wob(t) : 0), s = 1 + 0.12 * f;
    if (t > DROPA) { const d = t - DROPA; y += 2600 * d * d; r += d * 7; } return { x, y, r, s }; }
  function bagB(t) { const f = eio(win(t, V2[0], V2[1])); let x = -55, y = -790, r = 0.3 * f, s = 1 + 0.12 * f;
    if (t > V2[1]) { const u = clamp((t - V2[1]) / (BLAND - V2[1])); x = lerp(-55, -12, u); y = lerp(-790, -700, u * u); r = lerp(0.3, -0.62, u); }
    if (t > BLAND) r = -0.62 - wob(t) * 0.8;
    if (t > DROPB) { const d = t - DROPB; y += 2600 * d * d; r -= d * 8; } return { x, y, r, s }; }
  // ---------- the vending machine (origin bottom centre) ----------
  function face(c, mood, t) {
    c.save(); c.translate(158, -878); const G = '#9be08a'; c.strokeStyle = G; c.fillStyle = G; c.lineWidth = 5; c.lineCap = 'round';
    const bl = (t * 0.9 + 0.2) % 2.3 < 0.1;
    if (mood === 'wince') { line(c, [[-24, -14], [-10, -6], [-24, 2]], 5, G); line(c, [[24, -14], [10, -6], [24, 2]], 5, G); }
    else if (mood === 'laugh') { line(c, [[-24, -4], [-16, -12], [-8, -4]], 5, G); line(c, [[8, -4], [16, -12], [24, -4]], 5, G); }
    else if (bl) { line(c, [[-24, -8], [-10, -8]], 5, G); line(c, [[10, -8], [24, -8]], 5, G); }
    else { const sh = mood === 'shock' ? 9 : 6; c.fillRect(-21, -15, sh + 2, sh + 4); c.fillRect(12, -15, sh + 2, sh + 4); if (mood === 'smirk' || mood === 'grin') line(c, [[-26, -24], [-10, -20]], 4, G); }
    c.beginPath();
    if (mood === 'smirk') { c.moveTo(-16, 16); c.quadraticCurveTo(6, 22, 22, 8); c.stroke(); }
    else if (mood === 'grin' || mood === 'laugh') { c.moveTo(-22, 10); c.quadraticCurveTo(0, 34 + (mood === 'laugh' ? Math.sin(t * 40) * 5 : 0), 22, 10); c.closePath(); c.fill(); }
    else if (mood === 'shock' || mood === 'wince') { c.ellipse(0, 18, 8, mood === 'shock' ? 12 : 4, 0, 0, TAU); c.fill(); }
    else { c.moveTo(-14, 16); c.lineTo(14, 16); c.stroke(); }
    c.restore();
  }
  function moodAt(t) { if (t < V1[1]) return 'smirk'; if (t < BLAND) return 'grin'; if (t < KICK) return 'laugh'; if (t < LAUNCH + 0.15) return 'wince'; if (t < DROPA) return 'laugh'; if (t < 13) return 'shock'; return 'smirk'; }
  function machine(c, t, o = {}) {
    c.save(); c.translate(MX + (o.dx || 0), FL); c.rotate(o.rot || 0); c.scale(o.sx || 1, o.sy || 1);
    ell(c, 0, 0, 260, 18, 'rgba(21,21,23,0.2)', 0);
    rect(c, -215, -16, 50, 16, INK, 0); rect(c, 165, -16, 50, 16, INK, 0);
    rect(c, -230, -1040, 460, 1026, MACH, 9, 22);
    c.fillStyle = MACH2; c.fillRect(196, -1030, 26, 1008);
    rect(c, -212, -1022, 424, 66, '#f1e3c4', 7, 14); for (let k = 0; k < 5; k++) { const bx = -150 + k * 75; bag(c, bx, -968, 0.42, Math.sin(t * 3 + k) * 0.08, COLS[k % 4][k % 3], '#fff'); }
    // glass case
    rect(c, -205, -938, 300, 612, '#46545c', 8, 10);
    c.save(); c.beginPath(); c.roundRect(-205, -938, 300, 612, 10); c.clip();
    for (let r = 0; r < 4; r++) { for (let i = 0; i < 3; i++) { if (r === 1 && i === 1) continue; if (r === 0 && i === 1) continue; const x = SLOTS[i], y = ROWS[r];
        if (r === 3) { rect(c, x - 28, y - 96, 56, 96, COLS[r][i], 6, 10); ell(c, x, y - 52, 16, 16, '#fff', 4); } else bag(c, x, y, 1, Math.sin(t * 1.5 + r * 2 + i) * 0.01, COLS[r][i], '#fff'); } }
    for (const y of ROWS) { c.fillStyle = '#9aa4aa'; c.fillRect(-205, y, 300, 10); line(c, [[-205, y], [95, y]], 4); }
    const A = bagA(t), B = bagB(t);
    for (const [i, r] of [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2], [0, 3], [1, 3], [2, 3]]) {
      const x = SLOTS[i], y = ROWS[r]; let ang = 0.3 * i + r; if (r === 1 && i === 1) ang += eio(win(t, V1[0], V1[1])) * TAU; if (r === 0 && i === 1) ang += eio(win(t, V2[0], V2[1])) * TAU;
      if (!(r === 1 && i === 1)) { c.strokeStyle = '#d7dcdf'; c.lineWidth = 5; c.beginPath(); c.ellipse(x, y - 6, 38, 9, 0, 0, TAU); c.stroke(); line(c, [[x, y - 6], [x + Math.cos(ang) * 38, y - 6 + Math.sin(ang) * 9]], 4, '#d7dcdf'); }
    }
    bag(c, B.x, B.y, B.s, B.r, '#5aa0d8', '#fff');
    bag(c, A.x, A.y, A.s, A.r, '#f2c14e', RED);
    { const x = SLOTS[1], y = ROWS[1], ang = 1.3 + eio(win(t, V1[0], V1[1])) * TAU; c.strokeStyle = '#d7dcdf'; c.lineWidth = 5; c.beginPath(); c.ellipse(x, y - 6, 38, 9, 0, 0, TAU); c.stroke(); line(c, [[x, y - 6], [x + Math.cos(ang) * 38, y - 6 + Math.sin(ang) * 9]], 4, '#d7dcdf'); }
    c.fillStyle = 'rgba(217,236,239,0.18)'; c.fillRect(-205, -938, 300, 612);
    c.fillStyle = 'rgba(255,255,255,0.28)'; c.save(); c.translate(-120, -640); c.rotate(0.5); c.fillRect(-14, -420, 26, 840); c.fillRect(30, -420, 10, 840); c.restore();
    if (o.bow) { c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 6; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(95, -560, 60 + k * 50 + o.bow * 30, Math.PI * 0.6, Math.PI * 1.4); c.stroke(); } }
    c.restore(); rect(c, -205, -938, 300, 612, null, 8, 10);
    // panel: display with the machine's face, keypad, coin slot, button
    rect(c, 108, -938, 100, 612, PANEL, 7, 10); rect(c, 118, -920, 80, 84, '#24302a', 5, 6); face(c, o.mood || moodAt(t), t);
    for (let k = 0; k < 9; k++) rect(c, 124 + (k % 3) * 24, -812 + Math.floor(k / 3) * 26, 18, 18, '#d9dde0', 3, 3);
    rect(c, 140, -590, 34, 50, '#2b2e33', 5, 5); line(c, [[157, -580], [157, -550]], 5, '#8d939a');
    const lit = t > BTN && t < BTN + 0.5; rect(c, 138, -515, 38, 38, lit ? '#f2d04a' : '#e9e4d6', 5, 19);
    rect(c, 136, -440, 42, 30, '#2b2e33', 5, 6);
    // pickup flap
    rect(c, -185, -270, 270, 116, '#24272b', 8, 10);
    if (t > DROPA + 0.25 && t < 12.7) { c.save(); c.beginPath(); c.roundRect(-185, -270, 270, 116, 10); c.clip(); bag(c, -60, -150, 1, 1.35, '#f2c14e', RED); if (t > DROPB + 0.25) bag(c, 10, -150, 1, -1.4, '#5aa0d8', '#fff'); c.restore(); }
    rect(c, -185, -270, 270, 60, '#7d8287', 7, 8); line(c, [[-150, -240], [50, -240]], 4, 'rgba(255,255,255,0.4)');
    c.restore();
  }
  // full wide scene
  function scene(c, t, so = {}, mo = {}) { hall(c, t); machine(c, t, mo); const hands = stick(c, so.x || HX, so.y || HY, so.s || HS, so.rot || 0, so, t); if (so.over) so.over(c); mitts(c, hands); return hands; }
  const L = (wx, wy, x = HX, y = HY, s = HS) => [(wx - x) / s, (wy - y) / s];   // world point -> his local hand target
  const SLOT = [MX + 157, FL - 565], BUTTON = [MX + 157, FL - 496];
  function coin(c, x, y, a, r = 28) { c.save(); c.translate(x, y); c.scale(Math.max(0.12, Math.abs(Math.cos(a))), 1); ell(c, 0, 0, r, r, '#e7c25a', 5); ell(c, 0, 0, r * 0.6, r * 0.6, null, 3); c.restore(); }
  // coin flip: tt = seconds since the flick; hand stays at FLIP_H (local)
  const FLIP_H = [-100, -135];
  function flipPose(tt) { const u = clamp(tt / 0.75); const lift = tt < 0.1 ? tt / 0.1 : tt > 0.65 && tt < 0.8 ? 1 - (tt - 0.65) / 0.15 : 0; return { coin: [FLIP_H[0] - 6, FLIP_H[1] - 26 - Math.sin(u * Math.PI) * 300], spin: tt * 26, hL: [FLIP_H[0], FLIP_H[1] - lift * 16] }; }
  const toW = (lx, ly) => [HX + lx * HS, HY + ly * HS];
  const sparkle = (c, x, y, t, s = 1) => { c.save(); c.translate(x, y); c.rotate(t * 3); c.scale(s * (0.8 + 0.2 * Math.sin(t * 20)), s * (0.8 + 0.2 * Math.sin(t * 20))); c.beginPath(); for (let k = 0; k < 8; k++) { const rr = k % 2 ? 6 : 22, b = k * Math.PI / 4; c.lineTo(Math.cos(b) * rr, Math.sin(b) * rr); } c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); c.restore(); };

  const SH = [
    // 1. WIDE: he flips a coin (it's already in the air at 0 s), catches it, feeds the machine
    (c, t, lt) => { const tt = t + 0.4, f = flipPose(tt), go = eio(win(t, 0.85, COIN1)); const hL = tt < 0.8 ? f.hL : [lerp(FLIP_H[0], L(...SLOT)[0], go), lerp(FLIP_H[1], L(...SLOT)[1], go) - Math.sin(go * Math.PI) * 20];
      const o = { eyes: 'angry', mouth: 'frown', look: tt < 0.8 ? [-4, -22 + 30 * clamp(tt / 0.8)] : [-24, -4], hL, hR: [70, -40], arm: [82, 78], rot: -0.03 * go };
      c.save(); cam(c, 480, 1060, 1.45 + lt * 0.03, 0, 0, t);
      scene(c, t, Object.assign(o, { over: (k) => { if (tt < 0.8) { const w = toW(...f.coin); coin(k, w[0], w[1], f.spin); } else if (t < COIN1) { const w = toW(...hL); coin(k, w[0] + 6, w[1] - 14, 0.3); } else if (t < COIN1 + 0.12) { coin(k, SLOT[0], SLOT[1] - 10 + (t - COIN1) * 100, 1.45, 22); } } }));
      c.restore(); },
    // 2. DUTCH ECU on the coil: it turns, the chips creep forward... and stop, hanging
    (c, t, lt) => { c.save(); cam(c, MX - 40, FL - 700, 3.1 + lt * 0.18, 0.2, t > V1[1] && t < V1[1] + 0.2 ? 6 : 0, t); hall(c, t); machine(c, t); c.restore(); },
    // 3. MACRO on his eyes: the twitch
    (c, t, lt) => { const tw = t > 3.2; c.save(); cam(c, HX - 8, HY - 350, 4.3 + lt * 0.3, -0.05, tw ? 2 : 0, t); scene(c, t, { eyes: tw ? 'angry' : 'wide', twitch: tw ? 1 : 0, mouth: tw ? 'grit' : 'flat', look: [-22, 2], hL: [-60, -60], hR: [60, -50], red: tw ? 0.25 + lt * 0.2 : 0 }); c.restore(); },
    // 4. LOW ANGLE: tap tap on the glass... then he grabs it and shakes the whole machine
    (c, t, lt) => { const shk = t > SHK[0] - 0.1, mr = t > SHK[0] && t < SHK[1] ? 0.035 * Math.sin((t - SHK[0]) * 24) : 0;
      const tp = TAP.reduce((m, a) => Math.min(m, Math.abs(t - a)), 9), poke = clamp(1 - tp / 0.12);
      const g = L(MX + 232, FL - 430), o = shk ? { eyes: 'angry', mouth: 'grit', red: 0.45, sweat: 1, hL: [g[0] + mr * 300, g[1]], hR: [g[0] + 30 + mr * 300, g[1] + 70], arm: [84, 80], rot: -0.08 + mr * 2, look: [-20, -6] } : { eyes: 'angry', mouth: 'frown', look: [-22, -4], hL: [lerp(-120, -150, poke), -140], hR: [70, -40], arm: [84, 80], rot: -0.06 };
      c.save(); cam(c, 520, 1270, 1.62, 0.06, shk && t < SHK[1] ? 7 : 0, t); scene(c, t, o, { rot: mr }); if (poke > 0.5 && !shk) for (let i = 0; i < 4; i++) { const a = Math.PI + (i - 1.5) * 0.5; line(c, [[476 + Math.cos(a) * 40, 1190 + Math.sin(a) * 40], [476 + Math.cos(a) * 70, 1190 + Math.sin(a) * 70]], 6); } c.restore(); },
    // 5. MACRO on the coin slot: second coin in, button pressed
    (c, t, lt) => { const sl = L(...SLOT), bt = L(...BUTTON); const u = eio(win(t, 5.85, 6.05)), push = t > BTN - 0.05 && t < BTN + 0.15 ? 6 : 0;
      const hL = t < COIN2 ? [sl[0] + 6, sl[1] + 6] : [lerp(sl[0], bt[0] + 4, u), lerp(sl[1], bt[1], u) + Math.sin(u * Math.PI) * -10];
      c.save(); cam(c, SLOT[0] - 20, SLOT[1] + 40, 3.3 + lt * 0.2, -0.1, push, t);
      scene(c, t, { eyes: 'angry', mouth: 'grit', hL: [hL[0] - push / 3, hL[1]], hR: [70, -40], arm: [84, 80], look: [-22, 4], over: (k) => { if (t < COIN2) { coin(k, SLOT[0] + 2, SLOT[1] - 14 + clamp((t - 5.55) / 0.2) * 20, 1.45); } } });
      if (t > BTN && t < BTN + 0.3) for (let i = 0; i < 6; i++) { const a = i * TAU / 6; line(c, [[BUTTON[0] + Math.cos(a) * 34, BUTTON[1] + Math.sin(a) * 34], [BUTTON[0] + Math.cos(a) * 50, BUTTON[1] + Math.sin(a) * 50]], 4); }
      c.restore(); },
    // 6. HIGH-ANGLE ECU: the second bag falls... and wedges on the first. The machine laughs.
    (c, t, lt) => { c.save(); cam(c, MX - 10, FL - 740, 2.55 + lt * 0.12, -0.14, shakeAt(t, BLAND, 10, 0.25), t); hall(c, t); machine(c, t); if (t > BLAND && t < BLAND + 0.3) for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.45; line(c, [[MX - 30 + Math.cos(a) * 90, FL - 720 + Math.sin(a) * 90], [MX - 30 + Math.cos(a) * 130, FL - 720 + Math.sin(a) * 130]], 6); } c.restore(); },
    // 7. WIDE (MID-POINT): backs up, runs, FLYING KICK... the machine bends like rubber and launches him
    (c, t, lt) => { let x = HX, y = HY, rot = 0, o;
      const back = eio(win(t, 7.9, 8.35)), run = win(t, 8.5, KICK), stuck = t >= KICK && t < LAUNCH, fly = t >= LAUNCH;
      let msx = 1, mdx = 0; if (stuck) { const q = Math.sin(clamp((t - KICK) / 0.12) * Math.PI / 2); msx = 1 - 0.13 * q; mdx = -30 * q; } if (fly) { msx = 1 + 0.1 * Math.sin((t - LAUNCH) * 30) * dec(t, LAUNCH, 5); }
      if (t < 8.5) { x = lerp(HX, 980, back); const cr = Math.sin(win(t, 8.3, 8.5) * Math.PI); o = { eyes: 'angry', mouth: 'grit', red: 0.5, look: [-26, 0], legL: [-0.15 + Math.sin(t * 22) * 0.3 * (t < 8.35 ? 1 : 0), 0.05], legR: [0.15 - Math.sin(t * 22) * 0.3 * (t < 8.35 ? 1 : 0), -0.05], hL: [-80, -80], hR: [60, -60], sy: 1 - cr * 0.12, sx: 1 + cr * 0.06 }; y = HY + cr * 20; }
      else if (!stuck && !fly) { x = lerp(980, 655, ein(run) * 0.6 + run * 0.4); y = HY - Math.sin(clamp((run - 0.35) / 0.65) * Math.PI) * 140 * (run > 0.35 ? 1 : 0); const k = clamp((run - 0.4) / 0.4); o = { eyes: 'angry', mouth: 'scream', red: 0.6, look: [-26, 0], legL: [lerp(Math.sin(t * 30) * 0.6, -1.55, k), 0], legR: [lerp(-Math.sin(t * 30) * 0.6, 0.7, k), lerp(0, -1.6, k)], hL: [-40, -170 + k * 40], hR: [80, -170 + k * 60] }; rot = 0.35 * k; }
      else if (stuck) { x = 655 + mdx * 0.5 - 20; y = HY - 140; o = { eyes: 'shut', mouth: 'o', legL: [-1.55, 0], legR: [0.7, -1.6], sx: 0.75, hL: [-40, -150], hR: [80, -120] }; rot = 0.35; }
      else { const d = t - LAUNCH; x = 635 + d * 1700; y = HY - 140 - d * 900 + d * d * 600; rot = 0.35 + d * 14; o = { eyes: 'wide', mouth: 'scream', legL: [-0.8, 0.3], legR: [0.8, -0.3], hL: [-110, -200], hR: [110, -200], arm: [84, 80] }; }
      o.x = x; o.y = y; o.rot = rot; c.save(); cam(c, 640, 1150, 1.25 + lt * 0.05, 0, shakeAt(t, KICK, 24, 0.3) + shakeAt(t, LAUNCH, 18, 0.25), t);
      hall(c, t); machine(c, t, { sx: msx, dx: mdx, bow: stuck ? 1 : 0 }); const hands = stick(c, x, y, HS, rot, o, t); mitts(c, hands);
      if (t < 8.85 && run > 0.05) for (let i = 0; i < 5; i++) line(c, [[x + 130 + i * 14, y - 300 + i * 70], [x + 260 + i * 20, y - 300 + i * 70]], 7, 'rgba(21,21,23,0.45)');
      if (stuck) for (let i = 0; i < 8; i++) { const a = i * TAU / 8; line(c, [[610 + Math.cos(a) * 110, 1270 + Math.sin(a) * 110], [610 + Math.cos(a) * 170, 1270 + Math.sin(a) * 170]], 9); }
      c.restore(); },
    // 8. HE FLIES AT THE LENS: spinning, growing... SPLAT on the glass of the camera
    (c, t, lt) => { const u = clamp((t - 9.4) / (LENS - 9.4)), hit = t >= LENS; c.save(); cam(c, 540, 960, 1, 0, shakeAt(t, LENS, 30, 0.2), t);
      c.fillStyle = WALL; c.fillRect(-200, -200, 1500, 2400); c.fillStyle = WALL2; c.fillRect(-200, 1300, 1500, 300); c.fillStyle = TILE; c.fillRect(-200, 1600, 1500, 800);
      if (!hit) { speed(c, 540, 960, 34, t); const s = lerp(1.3, 6.5, ein(u)); c.save(); c.translate(540 + Math.sin(u * 5) * 120 * (1 - u), 960); c.rotate((1 - u) * 9 + Math.sin(t * 9) * 0.1); stick(c, 0, 228 * s, s, 0, { eyes: 'wide', mouth: 'scream', legL: [-0.8, 0.3], legR: [0.8, -0.3], hL: [-110, -200], hR: [110, -200], arm: [84, 80] }, t); c.restore(); }
      else { const sl = clamp((t - LENS - 0.09) / 0.12); c.translate(0, sl * sl * 500); stick(c, 540, 1000 + 228 * 5.6, 5.6, 0, { eyes: 'shut', mouth: 'o', sx: 1.35, sy: 0.82, hL: [-120, -230], hR: [120, -230], arm: [90, 86] }, t);
        c.fillStyle = 'rgba(255,255,255,0.5)'; for (let i = 0; i < 3; i++) { c.save(); c.translate(260 + i * 60, 520 + i * 30); c.rotate(-0.6); c.fillRect(-12, -260, 24 - i * 6, 520); c.restore(); } }
      c.restore(); },
    // 9. OVERHEAD POV: flat on the floor, dizzy... a long sigh
    (c, t, lt) => { c.save(); cam(c, 540, 1000, 1 + lt * 0.06, 0.15 + lt * 0.05, 0, t);
      c.fillStyle = TILE; c.fillRect(-800, -800, 2700, 3600); for (let i = -8; i < 20; i++) { line(c, [[i * 160, -800], [i * 160, 2800]], 4, 'rgba(21,21,23,0.14)'); line(c, [[-800, i * 160], [1900, i * 160]], 4, 'rgba(21,21,23,0.14)'); }
      rect(c, -560, -300, 760, 330, MACH, 9, 20); rect(c, -560, -300, 760, 330, null, 0); c.fillStyle = 'rgba(21,21,23,0.25)'; c.fillRect(-560, 30, 760, 40);
      const sg = t > SIGH ? Math.sin(clamp((t - SIGH) / 0.6) * Math.PI) : 0;
      ell(c, 540, 1440, 300, 60, 'rgba(21,21,23,0.12)', 0);
      stick(c, 540, 1270, 2.45, 0.12, { eyes: t < SIGH - 0.1 ? 'dizzy' : 'open', mouth: t < SIGH - 0.1 ? 'o' : 'frown', look: [0, -24], legL: [-0.75, 0.2], legR: [0.75, -0.2], hL: [-150, -200 + Math.sin(t * 3) * 6], hR: [150, -190], arm: [90, 86], sy: 1 - sg * 0.05, sx: 1 + sg * 0.03 }, t);
      if (t < SIGH) stars(c, 540 - 60, 600, t, 170);
      if (t > SIGH && t < SIGH + 0.6) { c.save(); c.globalAlpha = 1 - (t - SIGH) / 0.6; for (let k = 0; k < 3; k++) ell(c, 700 + k * 45 + (t - SIGH) * 320, 860 + k * 10 - (t - SIGH) * 120, 26 - k * 5, 18 - k * 3, '#fff', 4); c.restore(); }
      c.restore(); },
    // 10. WIDE: he gives up, slumps against the machine. THUD. Both bags drop. Thunk. Thunk.
    (c, t, lt) => { const sl = eio(win(t, 11.6, SIT)), jolt = 0.03 * Math.sin((t - SIT) * 30) * dec(t, SIT, 6); const woke = t > DROPA + 0.25;
      const o = { x: 668, y: lerp(1500, 1590, sl), rot: -0.22, eyes: woke ? 'wide' : 'shut', mouth: woke ? 'o' : 'frown', look: [-26, 16], legL: [1.45, 0.05], legR: [1.3, 0.25], hL: [-30, -10], hR: [70, -6], sy: t > SIT && t < SIT + 0.12 ? 0.9 : 1 };
      c.save(); cam(c, 470, 1230, 1.42 + lt * 0.05, 0, shakeAt(t, SIT, 12, 0.2) + shakeAt(t, DROPA + 0.25, 6, 0.15), t); hall(c, t); machine(c, t, { rot: jolt }); const hands = stick(c, o.x, o.y, HS, o.rot, o, t); mitts(c, hands);
      if (woke) for (let i = 0; i < 5; i++) { const a = -Math.PI * 0.85 + i * 0.25; line(c, [[620 + Math.cos(a) * 150, 1080 + Math.sin(a) * 150], [620 + Math.cos(a) * 200, 1080 + Math.sin(a) * 200]], 7); }
      c.restore(); },
    // 11. LOW-ANGLE CLOSE: the chips are his. Glory. He rips the bag open... pfff.
    (c, t, lt) => { const rip = t >= RIP, pull = eout(win(t, RIP - 0.1, RIP + 0.15));
      const bw = (k, x, y) => {}; const o = { eyes: 'wide', mouth: 'grin', look: [0, 18], hL: [-60 - pull * 22, -118], hR: [60 + pull * 22, -118], arm: [84, 80], sy: 1 + Math.sin(t * 9) * 0.01 };
      c.save(); cam(c, HX, HY - 260, 2.25 + lt * 0.12, 0.08, shakeAt(t, RIP, 8, 0.2), t);
      hall(c, t); c.fillStyle = 'rgba(255,240,170,0.35)'; c.fillRect(-500, -500, 2600, 3200);
      // rays of glory
      c.save(); c.translate(HX, HY - 300); c.rotate(t * 0.6); for (let i = 0; i < 12; i++) { c.rotate(TAU / 12); c.fillStyle = i % 2 ? 'rgba(255,240,170,0.65)' : 'rgba(255,255,255,0.4)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-90, -900); c.lineTo(90, -900); c.closePath(); c.fill(); } c.restore();
      const hands = stick(c, HX, HY, HS, 0, o, t);
      const bx = HX, by = HY - 70 * HS; bag(c, bx, by + 90, 1.9, Math.sin(t * 4) * 0.03, '#f2c14e', RED, { sy: rip ? lerp(1, 0.82, pull) : 1, sx: rip ? 1 + pull * 0.12 : 1 });
      if (rip) { ell(c, bx, by - 110, 60 * (1 + pull * 0.2), 10, '#3b3226', 5); const d = t - RIP; if (d < 0.6) { c.save(); c.globalAlpha = 1 - d / 0.6; for (let k = 0; k < 5; k++) { const sd = k % 2 ? 1 : -1; ell(c, bx + sd * (90 + d * 500 + k * 18), by - 110 - d * 120 - k * 14, 30 - k * 3, 22 - k * 2, '#fff', 4); }; c.restore(); } }
      mitts(c, hands);
      sparkle(c, HX - 42 * HS, HY - 255 * HS, t, 1.2); sparkle(c, HX + 42 * HS, HY - 255 * HS, t + 0.5, 1.2);
      c.restore(); },
    // 12. OVERHEAD POV INTO THE BAG: air. Just air. One single chip slides out. (silence)
    (c, t, lt) => { c.save(); cam(c, 540, 960, 1 + lt * 0.05, Math.sin(t * 0.8) * 0.03, 0, t);
      c.fillStyle = '#f2c14e'; c.fillRect(-200, -200, 1500, 2400); for (let i = 0; i < 9; i++) line(c, [[-200, 200 + i * 16], [1300, 200 + i * 16 + ((i % 2) ? 8 : -8)]], 3, 'rgba(21,21,23,0.25)');
      c.beginPath(); c.moveTo(110, 360); c.quadraticCurveTo(540, 300, 970, 360); c.lineTo(880, 1520); c.quadraticCurveTo(540, 1580, 200, 1520); c.closePath();
      const g = c.createRadialGradient(540, 860, 30, 540, 900, 720); g.addColorStop(0, '#070709'); g.addColorStop(0.45, '#2a2c31'); g.addColorStop(0.8, '#8d929a'); g.addColorStop(1, '#dfe3e8'); c.fillStyle = g; c.fill(); c.strokeStyle = INK; c.lineWidth = 10; c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 8; c.beginPath(); c.moveTo(140, 390); c.quadraticCurveTo(540, 335, 940, 390); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.5)'; for (let i = 0; i < 4; i++) c.fillRect(170 + i * 12, 420 + i * 260, 6, 180);
      const u = clamp((t - 14.25) / (CHIP - 14.25)), cs = lerp(0.25, 1.6, eio(u)), cy = lerp(880, 1640, eio(u));
      const handY = 1700 + (t > CHIP && t < CHIP + 0.15 ? 18 : 0);
      ell(c, 540, handY, 150, 120, SKIN, 10); line(c, [[540, handY + 110], [540, 2200]], 70); line(c, [[540, handY + 110], [540, 2200]], 46, SKIN); ell(c, 540, handY, 150, 120, SKIN, 10);
      c.save(); c.translate(540 + Math.sin(u * 6) * 30 * (1 - u), t > CHIP ? handY - 20 : cy); c.rotate(u * 5); c.scale(cs, cs * 0.75); c.beginPath(); c.moveTo(-40, -6); c.quadraticCurveTo(-10, -42, 36, -20); c.quadraticCurveTo(46, 12, 10, 34); c.quadraticCurveTo(-36, 30, -40, -6); c.fillStyle = '#f0c75c'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6 / cs; c.stroke(); ell(c, -8, 0, 5, 4, '#d29a2c', 0); ell(c, 12, 8, 4, 3, '#d29a2c', 0); c.restore();
      if (t > 15.45) { const d = t - 15.45; ell(c, 600, lerp(1100, 1640, Math.min(1, d * 2.2)), 7, 6, '#f0c75c', 3); }
      c.restore(); },
    // 13. WIDE PAYOFF (same framing as 0 s): he stares at the chip, eats it, glares at the machine... pulls out another coin. Flip.
    (c, t, lt) => { const eat = t > CRUNCH, chew = eat && t < 16.85; let hL, look = [-6, 4], eyes = 'angry', mouth = 'frown', coinOn = false;
      if (t < 16.25) { hL = [-46, -175]; look = [-8, 12]; eyes = t < 16.0 ? 'open' : 'angry'; mouth = 'flat'; }
      else if (t < CRUNCH) { hL = [-10, -205]; mouth = 'o'; look = [0, 14]; }
      else if (t < 16.85) { const u = eio(win(t, CRUNCH, 16.7)); hL = [lerp(-10, -30, u), lerp(-205, -20, u)]; mouth = chew && Math.sin(t * 30) > 0 ? 'o' : 'flat'; look = [-26, -4]; }
      else if (t < FLIP3) { const u = eio(win(t, 16.85, FLIP3)); hL = [lerp(-30, FLIP_H[0], u), lerp(-20, FLIP_H[1], u)]; coinOn = t > 16.88; look = [-24, -4]; }
      else { const f = flipPose(t - FLIP3); hL = f.hL; look = [-4, -22 + 30 * clamp((t - FLIP3) / 0.8)]; }
      const o = { eyes, mouth, look, hL, hR: [70, -40], arm: [82, 78], twitch: t > 16.0 && t < CRUNCH ? 1 : 0 };
      c.save(); cam(c, 480, 1060, 1.45 + lt * 0.02, 0, shakeAt(t, CRUNCH, 4, 0.15), t);
      scene(c, t, Object.assign(o, { over: (k) => { const w = toW(...hL); if (t < CRUNCH) { k.save(); k.translate(w[0] + 4, w[1] - 26); k.scale(0.5, 0.4); k.beginPath(); k.moveTo(-40, -6); k.quadraticCurveTo(-10, -42, 36, -20); k.quadraticCurveTo(46, 12, 10, 34); k.quadraticCurveTo(-36, 30, -40, -6); k.fillStyle = '#f0c75c'; k.fill(); k.strokeStyle = INK; k.lineWidth = 10; k.stroke(); k.restore(); }
        if (eat && t < CRUNCH + 0.3) for (let i = 0; i < 6; i++) { const d = t - CRUNCH, a = -Math.PI / 2 + (i - 2.5) * 0.5; ell(k, HX + Math.cos(a) * (40 + d * 400), HY - 300 * HS / 1.5 - 20 + Math.sin(a) * (20 + d * 200) + d * d * 900, 5, 4, '#f0c75c', 2); }
        if (coinOn && t < FLIP3) coin(k, w[0] + 6, w[1] - 14, 0.3); if (t >= FLIP3) { const f = flipPose(t - FLIP3), cw = toW(...f.coin); coin(k, cw[0], cw[1], f.spin); } } }));
      c.restore(); },
  ];
  function badge(c) { c.save(); c.font = '800 58px "Alegreya Sans"'; const s = 'me vs a vending machine', w = c.measureText(s).width + 80; c.fillStyle = 'rgba(255,255,255,0.93)'; c.beginPath(); c.roundRect(540 - w / 2, 170, w, 96, 48); c.fill(); c.fillStyle = INK; c.textAlign = 'center'; c.fillText(s, 540, 238); c.restore(); }
  function explainer(ctx, Wc, Hc, t) { ctx.save(); ctx.scale(Wc / W, Hc / HH); let i = 0; while (i < SH.length - 1 && t >= CUT[i + 1]) i++; { const lt = t - CUT[i], z = 1.03 + 0.035 * clamp(lt / 1.6) + 0.012 * Math.sin(t * 1.3); ctx.save(); ctx.translate(540 + Math.sin(t * 0.9) * 14, 960 + Math.cos(t * 0.7) * 12); ctx.scale(z, z); ctx.rotate(Math.sin(t * 0.6) * 0.006); ctx.translate(-540, -960); SH[i](ctx, t, lt); ctx.restore(); } badge(ctx); ctx.restore(); }
  function scoreSound(k) { CUT.slice(1, -1).forEach((c) => k.play('swish', c, { gain: 0.05, minor: true })); }
  window.BEATS = SH.map((_, i) => ({ id: 'shot' + (i + 1), s: CUT[i], e: Math.min(DURATION, CUT[i + 1]) }));
  window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
  window.thumbnail = (ctx, Wc, Hc) => explainer(ctx, Wc, Hc, 8.95);
})();
