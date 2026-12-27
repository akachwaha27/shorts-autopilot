(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2, DURATION = 45.0;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
  const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2), eout = (x) => 1 - Math.pow(1 - x, 3), ein = (x) => x * x * x;
  const win = (t, a, b) => clamp((t - a) / (b - a));
  const hsh = (x, y = 0) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  const dec = (t, a, d = 4) => (t >= a ? Math.exp(-(t - a) * d) : 0);
  const INK = "#121218", SKIN = "#b9bfc8", WALL = "#66749b", WALL2 = "#56638a", FLOOR = "#8b7568", CAB = "#46557f", TOP = "#c9b79a", NIGHT = "#1d2547", RED = "#d8584a";
  const TAN = "#cf9458", EAR = "#8a5733", CREAM = "#f3e2c6", STEEL = "#aeb7c4", GOLD = "#f4cf5e";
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
    const hands = []; const SK = o.skin || SKIN;
    c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s * (o.sx || 1), s * (o.sy || 1));
    const [L1, L2] = o.arm || [70, 66];
    const limb = (x0, y0, a1, a2, l1, l2, end) => { const x1 = x0 + Math.sin(a1) * l1, y1 = y0 + Math.cos(a1) * l1, x2 = x1 + Math.sin(a1 + a2) * l2, y2 = y1 + Math.cos(a1 + a2) * l2; line(c, [[x0, y0], [x1, y1], [x2, y2]], 15); line(c, [[x0, y0], [x1, y1], [x2, y2]], 7, SK); end(x2, y2, a1 + a2); };
    const foot = (x2, y2, a) => ell(c, x2 + 16 * Math.cos(a), y2 + 4, 30, 15, SK, 6, -a * 0.3);
    const hand = (x2, y2, a, held) => { ell(c, x2, y2, 15, 15, SK, 6); hands.push({ m: c.getTransform(), x: x2, y: y2 }); if (held) held(c, x2, y2, a); };
    const breathe = Math.sin(t * 2.2) * 2;
    if (!o.noLegs) { limb(-6, 0, ...(o.legL || [-0.15, 0.05]), 75, 75, foot); limb(6, 0, ...(o.legR || [0.15, -0.05]), 75, 75, foot); }
    const ny = -150 - breathe;
    line(c, [[0, 0], [0, ny]], 16); line(c, [[0, 0], [0, ny]], 8, SK);
    const shY = ny * 0.82;
    const arm = (side) => { const tg = side < 0 ? o.hL : o.hR; const ang = tg ? ik(tg[0], tg[1] - shY, L1, L2, -side * (o.bend || 1)) : (side < 0 ? (o.armL || [-0.3, -0.2]) : (o.armR || [0.3, 0.2])); limb(0, shY, ang[0], ang[1], L1, L2, (x2, y2, a) => hand(x2, y2, a, side > 0 ? o.held : o.heldL)); };
    const hy = ny - 78 + Math.sin(t * 2.4) * 2;
    c.save(); c.translate(0, hy); c.rotate(o.tilt || 0); if (o.hsq) c.scale(1 - o.hsq * 0.45, 1 + o.hsq * 0.18);
    const sk = o.skin ? SK : o.red ? `rgb(${lerp(167, 214, o.red) | 0},${lerp(173, 122, o.red) | 0},${lerp(181, 122, o.red) | 0})` : SK;
    if (o.band) { const fl = o.bandF || 0; for (const k of [0, 1]) { c.beginPath(); c.moveTo(-70, -44 + k * 10); c.quadraticCurveTo(-120 - fl * 60, -60 + k * 30 + Math.sin(t * (8 + fl * 30) + k) * (10 + fl * 18), -150 - fl * 110, -40 + k * 34 + Math.sin(t * (9 + fl * 30) + k * 2) * (14 + fl * 26)); c.strokeStyle = INK; c.lineWidth = 20; c.lineCap = 'round'; c.stroke(); c.strokeStyle = '#e0533a'; c.lineWidth = 10; c.stroke(); } }
    ell(c, 0, 0, 78, 76, sk, 8);
    if (o.band) { c.save(); c.beginPath(); c.ellipse(0, 0, 74, 72, 0, 0, TAU); c.clip(); c.fillStyle = '#e0533a'; c.fillRect(-90, -62, 180, 26); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(-90, -62, 180, 26); c.restore(); }
    const [lx, ly] = o.look || [0, 0], e = o.eyes || 'open', blink = e === 'open' && (t * 0.8 + 0.37) % 2.7 < 0.1;
    const fear = o.eyes === 'fear'; const tr = e === 'bulge' || fear ? Math.sin(t * 70) * 2.5 : 0;
    for (const u of [-1, 1]) { const ex = u * 28 + tr, ey = -12;
      if (e === 'shut' || blink) line(c, [[ex - 16, ey + 2], [ex, ey + 8], [ex + 16, ey + 2]], 6);
      else if (e === 'happy') line(c, [[ex - 16, ey + 6], [ex, ey - 8], [ex + 16, ey + 6]], 6);
      else if (e === 'dizzy') { c.save(); c.translate(ex, ey); c.rotate(t * 9 * u); line(c, [[-12, -12], [12, 12]], 6); line(c, [[12, -12], [-12, 12]], 6); c.restore(); }
      else if (e === 'squint') { ell(c, ex, ey, 21, 12, '#fff', 6); ell(c, ex + lx * 0.4, ey, 6, 6, INK, 0); line(c, [[ex - 24 * u, ey - 22], [ex + 20 * u, ey - 12]], 7); }
      else { const R = e === 'wide' ? 26 : e === 'bulge' || fear ? 31 : 21, pr = e === 'wide' ? 5 : e === 'bulge' || fear ? 5 : 7; if (fear) line(c, [[ex + 26 * u, ey - 36], [ex - 10 * u, ey - 52]], 7); ell(c, ex, ey, R, R * 1.1, '#fff', 6); ell(c, ex + lx * 0.5, ey + ly * 0.5, pr, pr, INK, 0);
        if (e === 'angry' || e === 'bulge') line(c, [[ex - 24 * u, ey - 30 + 8], [ex + 22 * u, ey - 30 - 8]], 7);
        if (e === 'smug' && u > 0) line(c, [[ex - 20, ey - 34], [ex + 20, ey - 40]], 7);
        if (o.twitch && u > 0) line(c, [[ex - 22, ey - 24 + Math.sin(t * 40) * 4 * o.twitch], [ex + 22, ey - 24]], 6); } }
    const m = o.mouth || 'flat', mx = 0, my = 36;
    if (m === 'none') { /* the cookie is in the way */ } else
    if (m === 'grit') { rect(c, mx - 30, my - 12, 60, 26, '#fff', 5, 6); for (let i = 1; i < 4; i++) line(c, [[mx - 30 + i * 15, my - 12], [mx - 30 + i * 15, my + 14]], 3); line(c, [[mx - 30, my + 1], [mx + 30, my + 1]], 3); }
    else if (m === 'scream') ell(c, mx, my + 4, 26, 30 + Math.sin(t * 30) * 3, '#5a2a30', 6);
    else if (m === 'o') ell(c, mx, my, 10, 12, '#5a2a30', 5);
    else if (m === 'grin') { c.beginPath(); c.moveTo(mx - 30, my - 8); c.quadraticCurveTo(mx, my + 30, mx + 30, my - 8); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); }
    else if (m === 'smirk') { c.beginPath(); c.moveTo(mx - 18, my + 4); c.quadraticCurveTo(mx + 6, my + 12, mx + 24, my - 6); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); }
    else if (m === 'flap') { const fl = Math.sin(t * 60) * 8; ell(c, mx, my + 6, 34, 22 + fl, '#5a2a30', 6); for (const u of [-1, 1]) ell(c, mx + u * 52, my - 4, 18 + fl * 0.6, 14, sk, 5); }
    else if (m === 'chew') { for (const u of [-1, 1]) ell(c, mx + u * 40, my - 2, 26 + Math.sin(t * 14) * 4, 22, sk, 5); line(c, [[mx - 14, my + 6], [mx + 14, my + 6 + Math.sin(t * 14) * 4]], 6); }
    else if (m === 'frown') line(c, [[mx - 18, my + 8], [mx, my - 2], [mx + 18, my + 8]], 6);
    else if (m === 'wobble') { c.beginPath(); for (let k = 0; k <= 8; k++) c.lineTo(mx - 20 + k * 5, my + Math.sin(k * 1.6 + t * 30) * 4); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); }
    else line(c, [[mx - 16, my], [mx + 16, my]], 6);
    if (o.sweat) for (let i = 0; i < 2; i++) { const q = (t * 1.4 + i * 0.5) % 1, sx0 = (i ? 70 : -72); c.save(); c.globalAlpha = 1 - q * 0.6; c.translate(sx0 + (i ? 20 : -20) * q, -40 + q * 110); c.fillStyle = '#7cc8ee'; c.beginPath(); c.moveTo(0, -16); c.quadraticCurveTo(12, 4, 0, 10); c.quadraticCurveTo(-12, 4, 0, -16); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); c.restore(); }
    if (o.tear) for (const u of [-1, 1]) { const q = (t * 1.1 + (u > 0 ? 0.4 : 0)) % 1; ell(c, u * 40, 4 + q * 70, 7, 11, '#7cc8ee', 3); }
    c.restore();
    arm(-1); arm(1);
    c.restore();
    hands.h = hands; return hands;
  }
  const mitts = (c, hands, sk = SKIN) => { for (const h of hands || []) { c.save(); c.setTransform(h.m); ell(c, h.x, h.y, 15, 15, sk, 6); c.restore(); } };
  const speed = (c, cx, cy, n, t, col = 'rgba(21,21,23,0.55)') => { for (let i = 0; i < n; i++) { const a = hsh(i) * TAU, r0 = 480 + ((t * 2400 + hsh(i, 2) * 900) % 900); c.strokeStyle = col; c.lineWidth = 6 + hsh(i, 3) * 6; c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * (r0 + 260), cy + Math.sin(a) * (r0 + 260)); c.stroke(); } };
  const strain = (c, x, y, t, r = 120) => { for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + 0.3, j = Math.sin(t * 40 + i) * 6; line(c, [[x + Math.cos(a) * (r + j), y + Math.sin(a) * (r + j)], [x + Math.cos(a) * (r + 40 + j), y + Math.sin(a) * (r + 40 + j)]], 7, '#fff'); } };
  const stars = (c, x, y, t, r = 120) => { for (let i = 0; i < 4; i++) { const a = t * 6 + i * TAU / 4; c.save(); c.translate(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.3); c.rotate(t * 5); c.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? 10 : 24, b = k * Math.PI / 5; c.lineTo(Math.cos(b) * rr, Math.sin(b) * rr); } c.closePath(); c.fillStyle = '#f2d04a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.restore(); } };
  const sparkle = (c, x, y, t, s = 1) => { c.save(); c.translate(x, y); c.rotate(t * 3); c.scale(s * (0.8 + 0.2 * Math.sin(t * 20)), s * (0.8 + 0.2 * Math.sin(t * 20))); c.beginPath(); for (let k = 0; k < 8; k++) { const rr = k % 2 ? 6 : 22, b = k * Math.PI / 4; c.lineTo(Math.cos(b) * rr, Math.sin(b) * rr); } c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); c.restore(); };
  const steam = (c, x, y, t, a = 1) => { for (let k = 0; k < 4; k++) { const q = (t * 1.6 + k * 0.25) % 1; c.save(); c.globalAlpha = a * (1 - q); ell(c, x + (k % 2 ? 1 : -1) * (60 + q * 90), y - q * 170, 22 + q * 26, 16 + q * 18, '#fff', 4); c.restore(); } };
  const burst = (c, x, y, r, n = 8, lw = 8, col = '#fff') => { for (let i = 0; i < n; i++) { const a = i * TAU / n; line(c, [[x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a) * (r + 50), y + Math.sin(a) * (r + 50)]], lw, col); } };
  const cam = (c, x, y, z, r = 0, sh = 0, t = 0) => { c.translate(W / 2 + Math.sin(t * 61) * sh, HH / 2 + Math.cos(t * 53) * sh); c.rotate(r); c.scale(z, z); c.translate(-x, -y); };
  const shakeAt = (t, a, amp, d = 0.35) => (t >= a && t < a + d ? amp * (1 - (t - a) / d) : 0);
  const poly = (c, pts, fill, lw = 7) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fillStyle = fill; c.fill(); if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } };
  function heart(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(0, 18); c.bezierCurveTo(-40, -10, -22, -42, 0, -20); c.bezierCurveTo(22, -42, 40, -10, 0, 18); c.fillStyle = '#ef6f8e'; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); c.restore(); }
  function smoke(c, x, y, t, t0, s = 1) { for (let k = 0; k < 5; k++) { const q = clamp((t - t0) * 0.9 - k * 0.1); if (q <= 0 || q >= 1) continue; c.save(); c.globalAlpha = 0.8 * (1 - q); ell(c, x + (k % 2 ? 30 : -30) * q * s, y - q * 260 * s, (26 + q * 40) * s, (20 + q * 30) * s, '#9aa0ad', 4); c.restore(); } }
  function hw(c, h) { const inv = c.getTransform().inverse(); const p = h.m.transformPoint(new DOMPoint(h.x, h.y)); const q = inv.transformPoint(p); return [q.x, q.y]; }
  const toLoc = (x, y, r, wx, wy) => { const dx = (wx - x) / HS, dy = (wy - y) / HS; return [dx * Math.cos(r) + dy * Math.sin(r), -dx * Math.sin(r) + dy * Math.cos(r)]; };
  const headW = (x, y, s, r) => [x + Math.sin(r) * 228 * s, y - Math.cos(r) * 228 * s];
  // ===================== me vs the treadmill (original premise, gags and shots) =====================
  const WALLG = '#8a86a6', WALLG2 = '#7f7b9b', FLOORG = '#454956', MAT = '#3b3f4b', RAIL = '#3a3f4d', BELT = '#23262e', HOOD = '#d0503f', PANEL = '#2f3442', LCD = '#bfe8c8', LCDD = '#1b1f2a';
  const BALLC = ['#e8a33d', '#5aa7c9', '#c95d8a'], SKY = '#9fd3ea', ROAD = '#4a4d57';
  const HS = 1.5, FLY = 1600, DKY = 1500, TR0 = 150, TR1 = 930, MX = 520, MY = 1262, CX = 822, CY = 1040, CR = -0.28, CS2 = 0.85, SOX = 92, SOY = 1440;
  // ---------- timeline (sound.py uses the same times) ----------
  const CUT = [0, 1.4, 2.5, 3.5, 5.4, 6.4, 8.2, 9.2, 10.2, 11.8, 12.8, 14.2, 15.2, 17.4, 18.4, 20.0, 21.0, 22.4, 23.4, 24.8, 26.0, 27.0, 28.6, 29.4, 30.4, 31.6, 33.0, 34.4, 36.4, 37.4, 38.6, 40.0, 41.0, 42.6, 44.0, 45.01];
  const NARROW = 1.8, START = 2.9, SIP = 4.2, PLUS = 5.0, ROLL = [5.6, 6.1], CACKLE = 6.0, REV = 6.45, GRAB = 6.75, STOPHIT = 9.75, HALT = 10.3, SQUASH = 10.6, SLIDE = [10.95, 11.45], LANDD = 11.5,
    HUH = 12.0, NARROWHIM = 12.4, TAPE = [13.2, 13.65], THUMB = 13.95, LOOKTAPE = 14.45, INCL = 14.8, RISE = [15.3, 16.3], REACH = 17.7, TURBO = 18.0, SLIDEB = [18.4, 19.05], BALL = 19.3, BACKON = 19.85,
    SPOT = 20.45, YANK = 21.6, POWERDOWN = 22.55, REDEYES = 23.05, JOLT = 23.6, CURL = [24.1, 25.3], ROLLW = 25.5, DOOR = 26.35, CARPASS = 27.7, HONK = 28.1, FLASH = 28.95, LENSW = [29.4, 30.4],
    UNCURL = [30.85, 31.3], DROP = 31.35, PANT = 31.7, TICKET = [32.2, 32.8], GRINP = 33.9, VICTORY = 34.4, FLEX = 35.3, CALROLL = [36.55, 37.1], WAH = 38.0, TWITCH = 37.85, DONUT = 39.0, CHOMP = 39.4,
    NEG = 40.35, SIGH = 40.6, SHRUG = 41.6, GRIT = 42.25, BELTOFF = 42.75, BANDFIX = 43.15, CIRCLES = 43.4, NARROW2 = 43.8;
  // ---------- the gym ----------
  function gym(c, t, o = {}) { c.fillStyle = WALLG; c.fillRect(-2500, -1500, 7000, 5000);
    for (let i = -20; i < 40; i++) { c.fillStyle = i % 2 ? WALLG2 : WALLG; c.fillRect(i * 130, -1500, 130, 1500 + FLY); }
    rect(c, -2500, 1000, 7000, 46, '#a7a3c4', 0, 0); line(c, [[-2500, 1000], [4500, 1000]], 5); line(c, [[-2500, 1046], [4500, 1046]], 5);
    // big window with the city
    rect(c, 250, 470, 520, 400, '#cfe6ee', 9, 8); c.save(); c.beginPath(); c.rect(254, 474, 512, 392); c.clip(); c.fillStyle = SKY; c.fillRect(254, 474, 512, 392); for (let i = 0; i < 3; i++) { const cx = ((i * 190 + t * 14) % 640) + 200; ell(c, cx, 560 + i * 40, 56, 18, '#fff', 0); }
    [[270, 700, 90, 170], [370, 650, 70, 220], [450, 720, 110, 150], [570, 630, 80, 240], [660, 690, 100, 180]].forEach(([x, y, w, h], i) => { rect(c, x, y, w, h, ['#7e8fb0', '#6d7ea2', '#8a9abb', '#76869f', '#6a7898'][i], 0, 0); for (let r = 0; r < 5; r++) for (let k = 0; k < 2; k++) rect(c, x + 14 + k * (w / 2 - 6), y + 16 + r * 32, 18, 16, '#f4e8a6', 0, 2); });
    c.restore(); line(c, [[510, 470], [510, 870]], 8);
    // wall clock
    ell(c, 1010, 600, 70, 70, '#fff', 8); line(c, [[1010, 600], [1010 + Math.sin(t * 0.5) * 44, 600 - Math.cos(t * 0.5) * 44]], 6); line(c, [[1010, 600], [1040, 610]], 7); ell(c, 1010, 600, 6, 6, INK, 0);
    // poster: a flexing arm
    rect(c, -260, 560, 300, 380, '#f3d36b', 8, 6); c.save(); c.translate(-110, 760); line(c, [[-80, 80], [0, 60], [40, -40]], 40); line(c, [[-80, 80], [0, 60], [40, -40]], 26, SKIN); ell(c, 20, 30, 40, 34, SKIN, 6); ell(c, 50, -60, 24, 24, SKIN, 6); c.restore();
    // dumbbell rack (right) and the gym door
    rect(c, 1100, 1300, 300, 30, '#555b6b', 6, 4); rect(c, 1120, 1330, 20, 270, '#555b6b', 6, 2); rect(c, 1360, 1330, 20, 270, '#555b6b', 6, 2); rect(c, 1100, 1450, 300, 26, '#555b6b', 6, 4);
    for (let k = 0; k < 4; k++) { const x = 1135 + k * 68; ell(c, x, 1280, 20, 20, ['#d8584a', '#5b8ad6', '#f2c14e', '#7aa06a'][k], 6); line(c, [[x, 1280], [x + 40, 1280]], 6); ell(c, x + 40, 1280, 20, 20, ['#d8584a', '#5b8ad6', '#f2c14e', '#7aa06a'][k], 6); }
    const dop = o.door || 0; rect(c, 1520, 700, 560, 900, '#5f6680', 8, 0); c.save(); c.beginPath(); c.rect(1524, 704, 552, 892); c.clip(); c.fillStyle = SKY; c.fillRect(1524, 704, 552, 892); rect(c, 1524, 1380, 552, 220, '#9aa0ad', 0, 0); c.restore();
    for (const u of [-1, 1]) { const x = 1800 + u * (140 + dop * 260) - 140; c.save(); c.globalAlpha = 0.55; rect(c, x, 712, 280, 880, '#d8f0f8', 6, 0); c.restore(); line(c, [[x + 30, 760], [x + 90, 820]], 6, 'rgba(255,255,255,.8)'); }
    // the socket by the floor, behind the treadmill's back end
    rect(c, SOX - 34, SOY - 46, 68, 92, '#eee8dc', 6, 10); for (const u of [-1, 1]) rect(c, SOX + u * 12 - 4, SOY - 14, 8, 22, INK, 0, 2);
    // exercise balls, back left
    ell(c, -190, FLY - 120, 120, 120, BALLC[0], 8); ell(c, -10, FLY - 95, 95, 95, BALLC[1], 8); if (!o.noTopBall) ell(c, -110, FLY - 300 + (o.ballSq || 0) * 30, 100 * (1 + (o.ballSq || 0) * 0.2), 100 * (1 - (o.ballSq || 0) * 0.3), BALLC[2], 8);
    for (const [x, y, r] of [[-190, FLY - 120, 120], [-10, FLY - 95, 95]]) { c.save(); c.globalAlpha = 0.35; ell(c, x - r * 0.35, y - r * 0.4, r * 0.25, r * 0.15, '#fff', 0, -0.6); c.restore(); }
    // floor
    c.fillStyle = FLOORG; c.fillRect(-2500, FLY, 7000, 3000); rect(c, -2500, FLY - 22, 7000, 22, '#c9c3dc', 5, 0); for (let i = -20; i < 40; i++) line(c, [[i * 200, FLY + 20], [i * 200 - 140, FLY + 600]], 3, 'rgba(0,0,0,.18)'); }
  // ---------- the treadmill console (the villain) ----------
  // local coords, panel 330x240 centred on (0,0). o.face, o.look, o.digits, o.lit, o.tape, o.dark, o.press
  function consoleP(c, x, y, rot, s, t, o = {}) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * (o.sx || 1), s * (o.sy || 1));
    rect(c, -165, -120, 330, 240, PANEL, 8, 26); rect(c, -150, -108, 300, 214, null, 3, 20); c.strokeStyle = 'rgba(255,255,255,.12)';
    // LED digits
    rect(c, -110, -102, 220, 46, '#101218', 5, 8); if (o.digits != null && !o.dark) { c.save(); c.font = '700 40px "Fredoka"'; c.textAlign = 'center'; c.fillStyle = o.dcol || '#ff5a4a'; c.fillText(String(o.digits), 0, -64); c.restore(); }
    if (o.dark && o.red) { c.save(); c.font = '700 40px "Fredoka"'; c.textAlign = 'center'; c.fillStyle = '#ff2a2a'; c.fillText('20', 0, -64); c.restore(); }
    // the screen face
    const dk = o.dark; rect(c, -122, -46, 244, 104, dk ? LCDD : LCD, 6, 14);
    c.save(); c.beginPath(); c.roundRect(-119, -43, 238, 98, 12); c.clip(); faceP(c, t, o); c.restore();
    // buttons: START, -, +, incline, STOP
    const B = [['start', -112, '#5fbf6a', 17], ['minus', -60, '#c9ced8', 17], ['plus', -14, '#c9ced8', 17], ['incl', 32, '#f2c14e', 17], ['stop', 104, '#e0453b', 27]];
    for (const [k, bx, col, r] of B) { const lit = o.lit === k, pr = o.press === k; ell(c, bx, 86 + (pr ? 3 : 0), r, r * (pr ? 0.8 : 1), lit ? '#fff7b0' : col, 5);
      if (k === 'minus' || k === 'plus') { line(c, [[bx - 8, 86], [bx + 8, 86]], 4); if (k === 'plus') line(c, [[bx, 78], [bx, 94]], 4); }
      if (k === 'incl') poly(c, [[bx - 9, 92], [bx + 9, 92], [bx, 78]], INK, 0);
      if (lit) { c.save(); c.globalAlpha = 0.45 + 0.3 * Math.sin(t * 30); ell(c, bx, 86, r + 12, r + 12, '#fff3a0', 0); c.restore(); } }
    if (o.tape) for (const bx of [-60, -14]) { c.save(); c.translate(bx, 86); for (const a of [0.7, -0.7]) { c.save(); c.rotate(a); rect(c, -30, -9, 60, 18, '#b8bcc6', 3, 2); c.restore(); } c.restore(); }
    if (o.slot) { rect(c, -70, 112, 140, 10, '#101218', 0, 3); }
    c.restore(); }
  function faceP(c, t, o) { const f = o.face || 'sweet', [lx, ly] = o.look || [0, 0], dk = o.dark, sh = f === 'cackle' ? Math.sin(t * 50) * 4 : 0, bl = (f === 'open' || f === 'sweet0') && (t * 0.9 + 0.2) % 2.9 < 0.1;
    if (dk && !o.red) return;
    const EC = dk ? '#ff2a2a' : INK;
    for (const u of [-1, 1]) { const ex = u * 48 + sh, ey = 0;
      if (o.red) { c.save(); c.globalAlpha = 0.4; ell(c, ex, ey, 36, 26, '#ff2a2a', 0); c.restore(); poly(c, [[ex - 26, ey - 4 + u * 6 * 0], [ex + 26, ey - 4 - (u > 0 ? -10 : 10) * 0], [ex + 22 * 1, ey + 12], [ex - 22, ey + 12]], '#ff3a2a', 0); line(c, [[ex - 30 * u, ey - 22], [ex + 26 * u, ey - 6]], 6, '#ff3a2a'); continue; }
      if (f === 'sweet' || f === 'cackle' || f === 'happy' || bl) line(c, [[ex - 18, ey + 6], [ex, ey - 10], [ex + 18, ey + 6]], 6, EC);
      else if (f === 'shut' || f === 'squash') line(c, [[ex - 18 + (f === 'squash' ? u * 6 : 0), ey - 6], [ex + 10 * u, ey + 2], [ex - 18 + (f === 'squash' ? u * 6 : 0), ey + 10]].map(([a, b]) => [u > 0 ? a : 2 * ex - a, b]), 6);
      else { const R = f === 'wide' ? 26 : 21; ell(c, ex, ey, R * 0.9, R, '#fff', 5); const pr = f === 'wide' ? 6 : 9; ell(c, ex + lx * 0.35 + (f === 'roll' ? 0 : 0), ey + (f === 'roll' ? -12 : ly * 0.35), pr, pr, INK, 0);
        const lid = f === 'narrow' || f === 'smug' ? 0.5 : f === 'tired' ? 0.6 : 0; if (lid) { c.save(); c.beginPath(); c.ellipse(ex, ey, R * 0.9 + 3, R + 3, 0, 0, TAU); c.clip(); c.fillStyle = LCD; c.fillRect(ex - R - 4, ey - R - 4, R * 2 + 8, (R * 2 + 8) * lid); c.restore(); line(c, [[ex - R, ey - R + 2 * R * lid + (f === 'narrow' ? u * 5 : 0)], [ex + R, ey - R + 2 * R * lid - (f === 'narrow' ? u * 5 : 0)]], 6); } } }
    if (o.red) { c.beginPath(); c.moveTo(-50, 26); c.quadraticCurveTo(0, 52, 50, 26); c.closePath(); c.fillStyle = '#ff3a2a'; c.fill(); for (let k = -2; k <= 2; k++) line(c, [[k * 16, 30], [k * 16, 40]], 4, LCDD); return; }
    const m = o.mouth || (f === 'cackle' ? 'laugh' : f === 'narrow' || f === 'smug' ? 'smirk' : f === 'wide' ? 'o' : f === 'tired' ? 'tongue' : f === 'squash' ? 'o' : 'smile'), my = 34;
    if (m === 'smile') { c.beginPath(); c.arc(0, my - 14, 22, 0.2, Math.PI - 0.2); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); }
    else if (m === 'smirk') { c.beginPath(); c.moveTo(-24, my); c.quadraticCurveTo(4, my + 10, 30, my - 10); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); }
    else if (m === 'laugh') { c.beginPath(); c.moveTo(-34 + sh, my - 10); c.quadraticCurveTo(sh, my + 26 + Math.sin(t * 40) * 4, 34 + sh, my - 10); c.closePath(); c.fillStyle = '#5a2a30'; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); }
    else if (m === 'o') ell(c, 0, my, 9, 11, '#5a2a30', 5);
    else if (m === 'grin') { c.beginPath(); c.moveTo(-32, my - 10); c.quadraticCurveTo(0, my + 20, 32, my - 10); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); }
    else if (m === 'tongue') { ell(c, 0, my, 16, 12, '#5a2a30', 5); ell(c, 0, my + 12 + Math.sin(t * 16) * 3, 9, 10, '#ef7a8e', 4); }
    else if (m === 'whistle') ell(c, 6, my, 6, 7, '#5a2a30', 4);
    else line(c, [[-16, my], [16, my]], 6);
    if (o.sweat) { const q = (t * 1.3) % 1; ell(c, 92, -20 + q * 40, 7, 11, '#7cc8ee', 3); }
    if (o.blush) for (const u of [-1, 1]) { c.save(); c.globalAlpha = 0.5; ell(c, u * 86, 22, 16, 9, '#ef6f8e', 0); c.restore(); } }
  // ---------- the treadmill ----------
  // o.v = belt speed (world px/s), o.tilt = incline (rad, front up, about the back foot), o.cs = console opts, o.hood
  function belt(c, x0, x1, y, v, t) { rect(c, x0, y - 12, x1 - x0, 16, BELT, 5, 6); const sp = 70, off = ((t * v) % sp + sp) % sp; c.save(); c.beginPath(); c.rect(x0 + 6, y - 12, x1 - x0 - 12, 16); c.clip(); for (let x = x0 - sp + off * -1 + sp; x < x1 + sp; x += sp) rect(c, x, y - 7, 26, 5, 'rgba(255,255,255,.28)', 0, 2); c.restore(); }
  function treadmill(c, t, o = {}, him) { c.save(); if (o.tilt) { c.translate(TR0 + 20, FLY); c.rotate(-o.tilt); c.translate(-(TR0 + 20), -FLY); }
    rect(c, TR0 + 10, FLY - 50, 26, 50, '#555b6b', 5, 4); rect(c, TR1 - 60, FLY - 50, 26, 50, '#555b6b', 5, 4);
    // uprights and handlebar behind the runner
    line(c, [[TR1 - 30, DKY - 40], [CX + 30, CY + 60]], 30); line(c, [[TR1 - 30, DKY - 40], [CX + 30, CY + 60]], 18, '#9aa2ae');
    if (him) him();
    rect(c, TR0, DKY, TR1 - TR0, 54, RAIL, 7, 14); belt(c, TR0 + 10, TR1 - 40, DKY + 2, o.v || 0, t); ell(c, TR0 + 22, DKY + 24, 20, 20, '#6b7280', 5);
    rect(c, TR1 - 90, DKY - 70, 140, 128, HOOD, 7, 20); rect(c, TR1 - 70, DKY - 40, 70, 12, 'rgba(255,255,255,.35)', 0, 6);
    line(c, [[CX + 10, CY + 110], [CX - 150, CY + 120]], 22); line(c, [[CX + 10, CY + 110], [CX - 150, CY + 120]], 12, '#9aa2ae'); rect(c, CX - 160, CY + 106, 60, 28, '#2c2f3a', 5, 12);
    consoleP(c, CX, CY, CR, CS2, t, o.cs || {});
    if (o.bottle) { rect(c, CX + 120, CY - 40, 40, 90, '#7cc8ee', 6, 10); rect(c, CX + 126, CY - 58, 28, 20, '#5b8ad6', 5, 4); }
    c.restore(); }
  // the treadmill curled into a wheel: k = 0 (flat) .. 1 (closed loop). Belt arc touching the floor at (xc, FLY - 46)
  function curled(c, t, xc, k, o = {}, him) { const L = lerp(TR1 - TR0, TAU * 430, eio(k)), ka = Math.max(1e-4, k * TAU / L), y0 = DKY + 20, pts = [];
    for (let i = 0; i <= 90; i++) { const sx = -L / 2 + (L * i) / 90, a = ka * sx; pts.push([xc + Math.sin(a) / ka, y0 - (1 - Math.cos(a)) / ka]); }
    if (him) him();
    line(c, pts, 64); line(c, pts, 50, RAIL); line(c, pts, 22, BELT); const v = o.v || 0; c.save(); c.setLineDash([26, 44]); c.lineDashOffset = -t * v; line(c, pts, 6, 'rgba(255,255,255,.32)'); c.restore();
    const a = ka * L / 2, ex = xc + Math.sin(a) / ka, ey = y0 - (1 - Math.cos(a)) / ka; c.save(); c.translate(ex, ey); c.rotate(-a * (1 - k) - (k > 0.5 ? 0 : 0)); if (k > 0.6) c.translate(0, 40 * (k - 0.6) / 0.4); rect(c, -60, -110, 130, 120, HOOD, 7, 20); consoleP(c, 10, lerp(-200, -170, k), CR * (1 - k), CS2 * lerp(1, 0.78, k), t, o.cs || {}); c.restore();
    if (k > 0.98 && o.spokes !== false) { c.save(); c.globalAlpha = 0.5; for (let i = 0; i < 3; i++) { const b = t * 8 + i * TAU / 3; line(c, [[xc, y0 - 430], [xc + Math.cos(b) * 400, y0 - 430 + Math.sin(b) * 400]], 6, '#9aa2ae'); } c.restore(); }
  }
  // ---------- poses ----------
  const run = (t, f = 12, amp = 1) => { const p = t * f; return { legL: [0.6 * amp * Math.sin(p), -0.9 * amp * Math.max(0, Math.sin(p - 1.2))], legR: [0.6 * amp * Math.sin(p + Math.PI), -0.9 * amp * Math.max(0, Math.sin(p + Math.PI - 1.2))], armL: [0.5 * amp * Math.sin(p + Math.PI), 1.3], armR: [0.5 * amp * Math.sin(p), 1.3] }; };
  const walk = (t, f = 6) => run(t, f, 0.6);
  const circles = (t, k = 1) => { const a = t * 9; return { hR: [Math.cos(a) * 120 * k + 20, -150 + Math.sin(a) * 120 * k], hL: [Math.cos(a + 1) * 120 * k - 20, -150 + Math.sin(a + 1) * 120 * k] }; };
  const HEADY = MY - 228 * HS, WHY = 1488 - 152 * 1.2;
  function wheelLegs(c, x, y, s, t) { c.save(); c.translate(x, y + 80 * s); c.scale(s, s); c.save(); c.globalAlpha = 0.35; ell(c, 0, 0, 100, 76, '#fff', 0); c.restore(); c.setLineDash([30, 20]); c.lineDashOffset = -t * 900; ell(c, 0, 0, 92, 70, null, 6); c.setLineDash([]);
    for (let k = 0; k < 4; k++) { const a = t * 30 + k * TAU / 4; line(c, [[0, -80], [Math.cos(a) * 88, Math.sin(a) * 66]], 15); line(c, [[0, -80], [Math.cos(a) * 88, Math.sin(a) * 66]], 7, SKIN); ell(c, Math.cos(a) * 92, Math.sin(a) * 68, 24, 13, SKIN, 5, a + 1.57); }
    for (let k = 0; k < 3; k++) { c.beginPath(); c.ellipse(0, 0, 118 + k * 16, 90 + k * 14, 0, Math.PI * 0.6 + k * 0.1, Math.PI * 1.2); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 6; c.stroke(); } c.restore(); }
  const bottleH = (c, x, y) => { rect(c, x - 16, y - 64, 32, 70, '#7cc8ee', 5, 8); rect(c, x - 11, y - 80, 22, 16, '#5b8ad6', 4, 3); };
  const donutH = (c, x, y, bit) => { c.save(); if (bit) { c.beginPath(); c.rect(x - 200, y - 200, 400, 400); for (let k = 0; k < 3; k++) { c.moveTo(x + 60, y - 50 + k * 18); c.arc(x + 44, y - 50 + k * 18, 16, 0, TAU); } c.clip('evenodd'); } ell(c, x, y - 30, 46, 40, '#e9b36c', 6); c.save(); c.beginPath(); c.ellipse(x, y - 34, 40, 32, 0, 0, TAU); c.clip(); c.fillStyle = '#ef8fb0'; c.fillRect(x - 50, y - 80, 100, 50); c.restore(); for (let k = 0; k < 5; k++) line(c, [[x - 24 + k * 12, y - 52 + (k % 2) * 8], [x - 18 + k * 12, y - 50 + (k % 2) * 8]], 4, ['#fff', '#5b8ad6', '#f2c14e'][k % 3]); ell(c, x, y - 30, 12, 10, WALLG, 5); c.restore(); };
  const plugH = (c, x, y) => { c.save(); c.translate(x, y); c.scale(1.9, 1.9); rect(c, -18, -30, 36, 40, '#eee8dc', 4, 6); for (const u of [-1, 1]) rect(c, u * 9 - 3, -50, 6, 22, '#c9a54a', 3, 1); c.restore(); };
  const tapeH = (c, x, y) => { ell(c, x, y - 10, 30, 30, '#b8bcc6', 6); ell(c, x, y - 10, 13, 13, WALLG, 5); };
  function ticket(c, x, y, s, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rect(c, -70, -100, 140, 200, '#fbf8ef', 5, 4); rect(c, -56, -86, 112, 96, '#bfe0f0', 4, 3); ell(c, 0, -40, 36, 36, SKIN, 4); for (const u of [-1, 1]) { ell(c, u * 13, -46, 11, 12, '#fff', 3); ell(c, u * 13, -46, 3, 3, INK, 0); } ell(c, 0, -22, 6, 8, '#5a2a30', 3); c.save(); c.beginPath(); c.arc(0, -40, 50, -2.6, -0.5); c.strokeStyle = '#e0533a'; c.lineWidth = 8; c.stroke(); c.restore(); for (let k = 0; k < 4; k++) rect(c, -54, 24 + k * 16, 108 - k * 20, 7, '#c4ccd6', 0, 3); c.restore(); }
  // ---------- the street (the mid-point ride) ----------
  function street(c, t, camx) { c.fillStyle = SKY; c.fillRect(camx - 2000, -1000, 4000, 4000);
    for (let i = 0; i < 3; i++) { const cx = camx - 700 + ((i * 600 - camx * 0.1) % 1800 + 1800) % 1800; ell(c, cx, 520 + i * 60, 90, 28, '#fff', 0); }
    const par = (f, y0, col, hs) => { const off = camx * f; for (let i = -6; i < 10; i++) { const bx = Math.floor((camx - off) / 260) * 260 + i * 260 + off, h = hs[(((Math.floor((camx - off) / 260) + i) % hs.length) + hs.length) % hs.length]; rect(c, bx, y0 - h, 230, h + 400, col, 6, 0); for (let r = 0; r < Math.floor(h / 90); r++) for (let k = 0; k < 3; k++) rect(c, bx + 24 + k * 68, y0 - h + 30 + r * 90, 40, 44, '#f4e8a6', 0, 3); } };
    par(0.6, 1300, '#8a9abb', [380, 520, 300, 600, 440]); par(0.25, 1400, '#6d7ea2', [300, 460, 380, 520]);
    c.fillStyle = '#b9b2a6'; c.fillRect(camx - 2000, 1400, 4000, 90); line(c, [[camx - 2000, 1400], [camx + 2000, 1400]], 6);
    c.fillStyle = ROAD; c.fillRect(camx - 2000, 1490, 4000, 1000); line(c, [[camx - 2000, 1490], [camx + 2000, 1490]], 6);
    for (let x = Math.floor((camx - 1400) / 240) * 240; x < camx + 1400; x += 240) rect(c, x, 1760, 120, 18, '#f2f0e6', 0, 4); }
  function car(c, x, y, t, o = {}) { c.save(); c.translate(x, y); rect(c, -260, -150, 520, 130, '#e0533a', 7, 34); poly(c, [[-150, -150], [-90, -250], [110, -250], [170, -150]], '#e0533a', 7); poly(c, [[-120, -158], [-80, -232], [0, -232], [0, -158]], '#cfe6ee', 5); poly(c, [[20, -158], [20, -232], [100, -232], [140, -158]], '#cfe6ee', 5);
    c.save(); c.beginPath(); c.rect(20, -232, 120, 74); c.clip(); ell(c, 70, -190, 36, 36, SKIN, 5); const w = o.wide; for (const u of [-1, 1]) { ell(c, 60 + u * 14, -198, w ? 12 : 9, w ? 13 : 10, '#fff', 3); ell(c, 60 + u * 14 - 3, -198, 3, 3, INK, 0); } if (w) ell(c, 58, -176, 6, 8, '#5a2a30', 3); c.restore();
    for (const u of [-1, 1]) { const wx = u * 160; ell(c, wx, -20, 52, 52, '#2c2f3a', 7); ell(c, wx, -20, 20, 20, '#9aa2ae', 5); line(c, [[wx, -20], [wx + Math.cos(t * 20) * 18, -20 + Math.sin(t * 20) * 18]], 4); } rect(c, 230, -120, 30, 20, '#f4e36a', 4, 4); c.restore(); }
  // ---------- him on the treadmill helpers ----------
  const onDeck = (c, t, st, x = MX, y = MY, rot = 0) => { const r = stick(c, x, y, HS, rot, Object.assign({ band: 1, look: [20, 0] }, st), t); return r; };
  // a standard treadmill shot: gym + treadmill + him (drawn between uprights and the rail)
  function tm(c, t, o = {}) { gym(c, t, o.gym || {}); let r = null; treadmill(c, t, Object.assign({ cs: o.cs || {}, v: o.v || 0, tilt: o.tilt || 0, bottle: o.bottle }, o.tmo || {}), () => { if (o.him !== false) r = o.him ? o.him() : onDeck(c, t, o.st || {}, o.hx ?? MX, o.hy ?? MY, o.hrot || 0); });
    if (r && r.h) mitts(c, r.h); if (o.post) o.post(r); return r; }
  const badgeStr = 'me vs the treadmill';
  const openShot = (c, t, lt, end) => { const nw = end && t > NARROW2 && t < 44.75; c.save(); cam(c, 590, 1180, 1.46 + lt * 0.025, 0, 0, t); tm(c, t, { st: Object.assign({ eyes: 'open', mouth: 'grin', look: [10, -6] }, circles(t)), cs: { face: nw ? 'narrow' : 'sweet', digits: '0.0' }, bottle: 1 }); c.restore(); };
  const flagSt = (t) => ({ legL: [Math.sin(t * 40) * 0.5 - 0.1, Math.sin(t * 37) * 0.4], legR: [Math.sin(t * 43 + 1) * 0.5 + 0.1, Math.sin(t * 41) * 0.4], eyes: 'bulge', mouth: 'flap', bandF: 1, hL: [95, -300], hR: [75, -310], tilt: -1.62 + Math.sin(t * 30) * 0.05 });
  // output time <-> story time: shots 4 and 26-28 play faster (story seconds per output second)
  const KS = [0, 3.5, 5.4, 31.6, 34.4, 35.4, 36.4, 45.0], SPD = [1, 1.4, 1, 1.5, 1, 1.5, 1], KT = [0]; for (let i = 0; i < SPD.length; i++) KT.push(KT[i] + (KS[i + 1] - KS[i]) / SPD[i]);
  const STORY = (T) => { let i = 0; while (i < SPD.length - 1 && T >= KT[i + 1]) i++; return KS[i] + (T - KT[i]) * SPD[i]; };
  const TOUT = (S) => { let i = 0; while (i < SPD.length - 1 && S >= KS[i + 1]) i++; return KT[i] + (S - KS[i]) / SPD[i]; };
  const SH = [
    // 1 WIDE frame 0: on the treadmill, headband on, warm-up arm circles. The console smiles sweetly
    (c, t, lt) => openShot(c, t, lt),
    // 2 MACRO the console: a sweet smile... the eyes narrow. Smirk
    (c, t, lt) => { const n = t > NARROW; c.save(); cam(c, CX - 10, CY + 10, 3.6 + lt * 0.25, 0.04, 0, t); tm(c, t, { st: Object.assign({ eyes: 'open', mouth: 'grin' }, circles(t)), cs: { face: n ? 'narrow' : 'sweet', look: [-50, 6], digits: '0.0' }, bottle: 1 }); c.restore(); },
    // 3 CU his mitt presses START. Beep. The belt begins
    (c, t, lt) => { const pr = t > START && t < START + 0.25, u = eio(win(t, 2.6, START)); c.save(); cam(c, 690, 1040, 2.1 + lt * 0.12, -0.05, 0, t); tm(c, t, { v: t > 3.0 ? 60 : 0, st: { eyes: 'squint', mouth: 'flat', look: [40, 30], hR: [lerp(140, 222, u), lerp(-90, -118, u)], armL: [-0.1, 0.4] }, cs: { face: 'sweet', digits: t > START ? '1.0' : '0.0', press: pr ? 'start' : null, lit: pr ? 'start' : null }, bottle: 1 }); c.restore(); },
    // 4 MED: a pleasant stroll. A sip of water. Then... one more press of +
    (c, t, lt) => { const sip = t > SIP - 0.3 && t < SIP + 0.5, pl = t > PLUS - 0.35 && t < PLUS + 0.2, u = eio(win(t, PLUS - 0.35, PLUS)); c.save(); cam(c, 600, 1150, 1.7 + lt * 0.06, 0.02, 0, t);
      tm(c, t, { v: 140, st: Object.assign({}, walk(t, 5), { eyes: 'happy', mouth: 'grin', look: [20, 0] }, sip ? { hL: [80, -250], heldL: (c2, x, y) => bottleH(c2, x, y), tilt: -0.2 } : {}, pl ? { hR: [lerp(140, 192, u), lerp(-90, -122, u)] } : {}), cs: { face: 'sweet', digits: t > PLUS ? '2.0' : '1.0', press: t > PLUS && t < PLUS + 0.2 ? 'plus' : null, lit: pl ? 'plus' : null }, bottle: !sip }); c.restore(); },
    // 5 MACRO the console: the digits roll 2.0 ... 20. It cackles
    (c, t, lt) => { const r = win(t, ROLL[0], ROLL[1]), d = r <= 0 ? '2.0' : r >= 1 ? '20' : (2 + Math.floor(r * 18)).toFixed(1); c.save(); cam(c, CX - 5, CY - 10, 3.3 + lt * 0.4, -0.06, shakeAt(t, CACKLE, 5, 0.3) + (r > 0 && r < 1 ? 2 : 0), t); tm(c, t, { v: lerp(140, 900, r), st: Object.assign({}, walk(t, 5), { eyes: 'happy', mouth: 'grin' }), cs: { face: t > CACKLE ? 'cackle' : 'narrow', look: [-20, 0], digits: d, dcol: r >= 1 ? '#ff2a2a' : null } }); c.restore(); },
    // 6 WIDE: the belt screams. His legs become a wheel, he grabs the bars and flies out behind like a flag
    (c, t, lt) => { const g = t > GRAB; c.save(); cam(c, 560, 1180, 1.25 + lt * 0.03, 0, Math.sin(t * 50) * 3 + shakeAt(t, GRAB, 8, 0.2), t);
      tm(c, t, { v: 1600, cs: { face: 'cackle', digits: '20', dcol: '#ff2a2a' }, him: () => { if (!g) { const r = stick(c, MX - 60 * win(t, 6.4, GRAB), MY, HS, -0.25, { band: 1, bandF: 0.7, noLegs: true, eyes: 'bulge', mouth: 'scream', look: [30, 0], hR: [200, -80], hL: [180, -60] }, t); wheelLegs(c, MX - 60 * win(t, 6.4, GRAB), MY, HS, t); return r; }
        const y = 1170 + Math.sin(t * 34) * 10; const r = stick(c, 310, y, HS, 1.5708 + Math.sin(t * 30) * 0.05, flagSt(t), t); return r; },
        post: () => { for (let k = 0; k < 6; k++) line(c, [[150 + ((t * 1800 + k * 140) % 700), 1080 + k * 60], [40 + ((t * 1800 + k * 140) % 700), 1080 + k * 60]], 7, 'rgba(255,255,255,.65)'); if (g && t < GRAB + 0.2) burst(c, 690, 1160, 30, 6, 5); } }); c.restore(); },
    // 7 CU his face in the wind: cheeks flapping, eyes bulging, headband whipping
    (c, t, lt) => { c.save(); cam(c, 600, 1150, 2.6 + lt * 0.15, -0.08, Math.sin(t * 60) * 5, t); tm(c, t, { v: 1600, cs: { face: 'cackle', digits: '20', dcol: '#ff2a2a' }, him: () => stick(c, 310, 1170 + Math.sin(t * 34) * 10, HS, 1.5708 + Math.sin(t * 30) * 0.05, flagSt(t), t),
      post: () => { for (let k = 0; k < 8; k++) line(c, [[700 - ((t * 2200 + k * 90) % 500), 1020 + k * 34], [600 - ((t * 2200 + k * 90) % 500), 1020 + k * 34]], 6, 'rgba(255,255,255,.7)'); } }); c.restore(); },
    // 8 MACRO: his mitt stretches... and SLAMS the big red STOP
    (c, t, lt) => { const u = eio(win(t, 9.3, STOPHIT)), hit = t > STOPHIT; c.save(); cam(c, CX + 60, CY + 40, 3.1 + lt * 0.2, 0.05, shakeAt(t, STOPHIT, 10, 0.25), t);
      tm(c, t, { v: 1600, cs: { face: hit ? 'wide' : 'cackle', digits: hit ? '0.0' : '20', dcol: hit ? null : '#ff2a2a', press: hit ? 'stop' : null }, him: () => stick(c, 310, 1170, HS, 1.5708, Object.assign(flagSt(t), { hR: [lerp(75, 160, u), lerp(-310, -560, u)], arm: [70, lerp(66, 150, u)] }), t), post: () => { if (hit && t < STOPHIT + 0.3) burst(c, CX + 92, CY + 110, 40, 8, 6); } }); c.restore(); },
    // 9 WIDE: the belt stops DEAD. He keeps going: face squashes into the console screen. Slides down. It giggles
    (c, t, lt) => { const fly = eio(win(t, HALT, SQUASH)), sq = t > SQUASH, sl = eio(win(t, SLIDE[0], SLIDE[1])), ld = t > LANDD; c.save(); cam(c, 600, 1190, 1.35 + lt * 0.04, 0, shakeAt(t, SQUASH, 12, 0.3) + shakeAt(t, LANDD, 6, 0.2), t);
      tm(c, t, { v: 0, cs: { face: sq && !ld ? 'squash' : ld ? 'cackle' : 'wide', digits: '0.0', sx: sq && t < SLIDE[0] + 0.2 ? 0.92 : 1 }, him: () => {
        if (t < HALT) return stick(c, 310, 1170, HS, 1.5708, flagSt(t), t);
        if (!sq) { const hx = lerp(310, 600, fly), hy = lerp(1170, 1280, fly), rot = lerp(1.5708, 0.55, fly); return stick(c, hx, hy, HS, rot, { band: 1, bandF: 0.6, eyes: 'bulge', mouth: 'o', legL: [-0.6, 0.3], legR: [-0.3, 0.2], hR: [-40, -300], hL: [40, -300] }, t); }
        return null; },
        post: () => { if (sq) { const hy = lerp(1300, MY + 60, sl), rot = lerp(0.62, 0.05, sl), hx = lerp(560, 560, sl); mitts(c, stick(c, hx, hy, HS, rot, { band: 1, hsq: ld ? 0 : 1 - sl * 0.6, tilt: ld ? 0 : -0.3, eyes: ld ? 'wide' : 'shut', mouth: ld ? 'o' : 'wobble', legL: [ld ? 0.9 : 0.2, ld ? -1.6 : 0.1], legR: [ld ? 0.7 : -0.1, ld ? -1.5 : 0], hR: [150, -230], hL: [130, -200], sy: ld ? 1 - 0.1 * dec(t, LANDD, 8) : 1 }, t).h); } if (sq && t < SQUASH + 0.25) burst(c, 690, 1000, 60, 10, 7); if (sl > 0 && sl < 1) for (let k = 0; k < 3; k++) line(c, [[650 + k * 20, 1000 + sl * 120], [650 + k * 20, 960 + sl * 120]], 5, '#fff'); } }); c.restore(); },
    // 10 CU him: huh. Then the eyes narrow. Knuckles
    (c, t, lt) => { const n = t > NARROWHIM; c.save(); cam(c, 560, 980, 2.6 + lt * 0.15, 0.05, 0, t); tm(c, t, { v: 0, hy: MY + 60, st: { legL: [0.9, -1.6], legR: [0.7, -1.5], eyes: n ? 'angry' : 'wide', mouth: n ? 'grit' : 'o', look: [40, 10], hR: n ? [110, -180] : [120, -60], hL: n ? [-110, -180] : [-80, -60] }, cs: { face: n ? 'open' : 'cackle', look: [-60, 0], digits: '0.0', mouth: n ? 'whistle' : null } }); c.restore(); },
    // 11 MED: duct tape. An X over + and -. Smug thumbs up
    (c, t, lt) => { const tp = t > TAPE[0], th = t > THUMB; c.save(); cam(c, 700, 1100, 2.0 + lt * 0.08, -0.03, 0, t); tm(c, t, { v: 0, st: Object.assign({ eyes: th ? 'happy' : 'angry', mouth: th ? 'grin' : 'grit', look: [40, 20] }, th ? { hR: [80, -260], hL: [100, -60] } : { hR: [lerp(150, 205, Math.abs(Math.sin(t * 9))), -116], hL: [120, -80], heldL: tapeH }), cs: { face: tp ? 'wide' : 'open', look: [-40, 0], digits: '0.0', tape: t > TAPE[1] - 0.1 } , post: (r) => { if (th) burst(c, 640, 760, 30, 6, 5); } }); c.restore(); },
    // 12 MACRO the console: eyes on the tape... slide over to the incline button. It lights. Beep
    (c, t, lt) => { const sl = t > LOOKTAPE, on = t > INCL; c.save(); cam(c, CX - 10, CY + 40, 3.6 + lt * 0.2, 0.05, 0, t); tm(c, t, { v: 0, st: { eyes: 'happy', mouth: 'grin' }, cs: { face: on ? 'narrow' : 'open', look: sl ? [30, 40] : [-30, 40], digits: '0.0', tape: 1, lit: on ? 'incl' : null } }); c.restore(); },
    // 13 WIDE (Dutch): the deck rises into a mountain. Snow. He climbs for his life
    (c, t, lt) => { const a = 0.42 * eio(win(t, RISE[0], RISE[1])), cl = t > 16.0; c.save(); cam(c, 400, 1000, 1.22 + lt * 0.04, -0.1, Math.sin(t * 40) * 2, t);
      gym(c, t); let r; treadmill(c, t, { v: 120, tilt: a, cs: { face: 'cackle', digits: '0.0', tape: 1, lit: 'incl' } }, null); c.save(); c.translate(TR0 + 20, FLY); c.rotate(-a); c.translate(-(TR0 + 20), -FLY); (() => { const p = t * 7, hx = lerp(MX, 340, eio(win(t, RISE[0], 16.4))); r = stick(c, hx, MY, HS, a + 0.35, { band: 1, eyes: cl ? 'fear' : 'bulge', mouth: cl ? 'grit' : 'o', look: [40, -30], sweat: 1, legL: [0.7 * Math.sin(p) + 0.3, -0.8], legR: [0.7 * Math.sin(p + 3.1) + 0.3, -0.8], hR: [200 + 40 * Math.sin(p), -260 + 50 * Math.cos(p)], hL: [180 - 40 * Math.sin(p), -220 - 50 * Math.cos(p)] }, t); })(); if (r) mitts(c, r.h); c.restore();
      if (a > 0.2) { c.save(); c.translate(TR0 + 20, FLY); c.rotate(-a); c.translate(-(TR0 + 20), -FLY); c.save(); c.translate(CX, CY); c.rotate(CR); c.scale(CS2, CS2); poly(c, [[-170, -118], [-120, -150], [-60, -128], [0, -160], [70, -130], [130, -155], [170, -118]], '#fff', 6); c.restore(); c.restore(); }
      for (let k = 0; k < 40; k++) { const q = (t * 0.6 + hsh(k)) % 1; ell(c, 100 + hsh(k, 2) * 1100 + Math.sin(t * 3 + k) * 30 - q * 200, 500 + q * 1200, 7, 7, '#fff', 0); } c.restore(); },
    // 14 LOW angle: so close to the top... the console grins and the belt lurches
    (c, t, lt) => { const a = 0.42, tb = t > TURBO; c.save(); cam(c, 420, 920, 1.7 + lt * 0.15, -0.16, tb ? Math.sin(t * 60) * 6 : 0, t);
      gym(c, t); let r; treadmill(c, t, { v: tb ? 1400 : 120, tilt: a, cs: { face: tb ? 'cackle' : 'narrow', look: [-60, 30], digits: tb ? '20' : '0.0', dcol: tb ? '#ff2a2a' : null, tape: 1, lit: 'incl' } }, null); c.save(); c.translate(TR0 + 20, FLY); c.rotate(-a); c.translate(-(TR0 + 20), -FLY); (() => { const rx = lerp(0, 25, eio(win(t, 17.4, REACH))); r = stick(c, 360 - (tb ? 160 * ein(win(t, TURBO, 18.4)) : 0), MY, HS, tb ? a - 0.3 : a + 0.35, { band: 1, bandF: tb ? 0.8 : 0, eyes: tb ? 'bulge' : 'open', mouth: tb ? 'scream' : 'grit', look: [50, -40], sweat: 1, legL: [0.6, -0.8], legR: [0.1, -0.6], hR: [200 + rx * 4, -300 - rx * 4], arm: [70, 66 + rx * 3], hL: [160, -200] }, t); })(); if (r) mitts(c, r.h); c.restore(); c.restore(); },
    // 15 WIDE: he shoots down the slope, off the back... into the exercise balls. BOING. Back onto the deck
    (c, t, lt) => { const a = 0.42 * (1 - eio(win(t, 19.1, 19.6))), sd = win(t, SLIDEB[0], SLIDEB[1]), fl = win(t, SLIDEB[1], BALL), bo = win(t, BALL, BACKON), sq = t > BALL && t < BALL + 0.2 ? 1 - (t - BALL) / 0.2 : 0; c.save(); cam(c, 300, 1220, 0.98 + lt * 0.03, 0, shakeAt(t, BALL, 8, 0.2) + shakeAt(t, BACKON, 8, 0.2), t);
      gym(c, t, { ballSq: sq }); let r = null; treadmill(c, t, { v: t < SLIDEB[1] ? 1400 : 0, tilt: a, cs: { face: 'cackle', digits: t < SLIDEB[1] ? '20' : '0.0', tape: 1 } }, () => { if (sd < 1 && t < SLIDEB[1]) r = stick(c, lerp(300, 180, sd), MY + 40, HS, a - 0.3, { band: 1, bandF: 1, eyes: 'bulge', mouth: 'scream', legL: [1.3, -0.2], legR: [1.1, -0.1], hL: [-140, -260], hR: [140, -280] }, t); });
      if (r) mitts(c, r.h);
      if (t >= SLIDEB[1] && t < BALL) { const x = lerp(170, -110, fl), y = lerp(1250, 1180, fl) - Math.sin(fl * Math.PI) * 120; mitts(c, stick(c, x, y, HS, -1.2 - fl * 2, { band: 1, bandF: 1, eyes: 'bulge', mouth: 'scream', hL: [-140, -260], hR: [140, -280] }, t).h); }
      if (t >= BALL) { const x = lerp(-110, MX, bo), y = (bo < 1 ? lerp(1120, MY, bo) - Math.sin(bo * Math.PI) * 420 : MY); mitts(c, stick(c, x, y, HS, bo < 1 ? -3.2 + bo * 3.2 : 0, { band: 1, eyes: bo < 1 ? 'wide' : 'wide', mouth: 'o', legL: [-0.4, 0.2], legR: [0.4, -0.2], hL: [-120, -280], hR: [120, -280], sy: bo >= 1 ? 1 - 0.12 * dec(t, BACKON, 8) : 1 }, t).h); if (t < BALL + 0.25) burst(c, -110, FLY - 330, 70, 8, 7); } c.restore(); },
    // 16 CU: sitting on the deck, fuming. His eyes slide... to the plug in the wall
    (c, t, lt) => { const sp = t > SPOT; c.save(); cam(c, 400, 1260, 2.0 + lt * 0.1, 0.04, 0, t); tm(c, t, { v: 0, hy: 1452, st: { legL: [1.45, 0.1], legR: [1.35, 0.1], eyes: sp ? 'squint' : 'angry', mouth: sp ? 'smirk' : 'grit', look: sp ? [-60, 40] : [20, 0], hL: [-60, -30], hR: [60, -30] }, cs: { face: 'smug', digits: '0.0', tape: 1 }, post: () => { if (sp) { c.save(); c.globalAlpha = 0.5 + 0.5 * Math.sin(t * 20); burst(c, SOX, SOY, 60, 8, 5, '#fff7b0'); c.restore(); } line(c, [[SOX, SOY], [SOX + 10, FLY - 10], [TR0 + 30, FLY - 14]], 8); } }); c.restore(); },
    // 17 MED: he leans back and YANKS the plug out of the wall. Holds it up. Victory
    (c, t, lt) => { const out = t > YANK, u = eio(win(t, 21.1, YANK)), pull = Math.sin(clamp((t - 21.2) / 0.4) * Math.PI) * 30; c.save(); cam(c, 300, 1200, 1.5 + lt * 0.08, -0.04, shakeAt(t, YANK, 8, 0.2), t);
      tm(c, t, { v: 0, cs: { face: out ? 'wide' : 'smug', digits: '0.0', tape: 1 }, hx: 260, st: Object.assign({ eyes: out ? 'happy' : 'angry', mouth: out ? 'grin' : 'grit', look: [-50, 20] }, out ? { hL: [-40, -320], heldL: (c2, x, y) => plugH(c2, x, y), hR: [80, -230] } : { hL: [lerp(-60, -195, u) - pull * 0.3, lerp(-120, 125, u)], hR: [-160, 110], bend: -1 }),
        post: (r) => { const p = out ? hw(c, r.h[0]) : [SOX, SOY - 20]; line(c, [[p[0], p[1] + 10], [p[0] + 20, Math.min(FLY - 10, p[1] + 200)], [TR0 + 30, FLY - 14]], 14); line(c, [[p[0], p[1] + 10], [p[0] + 20, Math.min(FLY - 10, p[1] + 200)], [TR0 + 30, FLY - 14]], 6, '#eee8dc'); if (!out) plugH(c, SOX, SOY + 10); if (out && t < YANK + 0.25) burst(c, SOX, SOY, 40, 8, 6, '#fff7b0'); } }); c.restore(); },
    // 18 MACRO the console: the screen dies. Silence... two red eyes open. A grin. It still runs
    (c, t, lt) => { const dk = t > POWERDOWN, red = t > REDEYES; c.save(); cam(c, CX, CY - 10, 3.4 + lt * 0.3, -0.03, red ? shakeAt(t, REDEYES, 5, 0.3) : 0, t); tm(c, t, { v: 0, hx: 260, st: { eyes: 'happy', mouth: 'grin', hL: [-40, -320], heldL: (c2, x, y) => plugH(c2, x, y) }, cs: { face: dk ? 'open' : 'wide', dark: dk, red, digits: dk ? null : '0.0', tape: 1 } });
      if (dk) { c.save(); c.globalAlpha = 0.25 * (1 - win(t, POWERDOWN, POWERDOWN + 0.4)); c.fillStyle = '#fff'; c.fillRect(-1000, -1000, 4000, 4000); c.restore(); } c.restore(); },
    // 19 WIDE: the belt jolts to max: he's swept into a running blur. The deck's ends start to curl UP
    (c, t, lt) => { const j = t > JOLT, k = 0.25 * eio(win(t, CURL[0], CUT[19])); c.save(); cam(c, 560, 1150, 1.18 + lt * 0.03, 0, j ? Math.sin(t * 55) * 4 : 0, t); gym(c, t);
      const draw = () => { if (!j) { const r = stick(c, lerp(260, 420, win(t, 23.4, JOLT)), MY, HS, 0, { band: 1, eyes: 'wide', mouth: 'o', hL: [-40, -320], heldL: plugH, look: [40, -20] }, t); mitts(c, r.h); } else { const x = MX - 40 + Math.sin(t * 4) * 20; const r = stick(c, x, MY, HS, 0.25, { band: 1, bandF: 0.8, noLegs: true, eyes: 'bulge', mouth: 'scream', ...run(t, 26) }, t); wheelLegs(c, x, MY, HS, t); mitts(c, r.h); } };
      if (k < 0.02) treadmill(c, t, { v: j ? 1600 : 0, cs: { face: 'cackle', dark: true, red: true, tape: 1 } }, draw); else curled(c, t, (TR0 + TR1) / 2 - 20, k, { v: 1600, cs: { face: 'cackle', dark: true, red: true, tape: 1 } }, draw);
      if (j) for (let k2 = 0; k2 < 5; k2++) line(c, [[300 - ((t * 2000 + k2 * 130) % 300), 1000 + k2 * 70], [200 - ((t * 2000 + k2 * 130) % 300), 1000 + k2 * 70]], 6, 'rgba(255,255,255,.6)'); c.restore(); },
    // 20 WIDE: the whole treadmill curls into a giant hamster wheel, with him running inside. CLANG
    (c, t, lt) => { const k = lerp(0.25, 1, eio(win(t, 24.8, CURL[1]))), cl = t > CURL[1], xc = 520 + (t > ROLLW ? (t - ROLLW) * 300 : 0); c.save(); cam(c, 560 + (t > ROLLW ? (t - ROLLW) * 200 : 0), 1000, 1.08, 0.03, shakeAt(t, CURL[1], 14, 0.3), t); gym(c, t);
      curled(c, t, xc, k, { v: 1600, cs: { face: 'cackle', dark: true, red: true } }, () => { const x = xc + Math.sin(t * 5) * 15, s = lerp(HS, 1.2, k); const yy = 1488 - 152 * s; const r = stick(c, x, yy, s, 0.2, { band: 1, bandF: 0.8, noLegs: true, eyes: 'bulge', mouth: cl ? 'grin' : 'scream', ...run(t, 26) }, t); wheelLegs(c, x, yy, s, t); mitts(c, r.h); });
      if (cl && t < CURL[1] + 0.3) burst(c, xc, DKY - 860, 70, 10, 8); c.restore(); },
    // 21 the wheel rolls across the gym at the glass doors... which slide open just in time
    (c, t, lt) => { const xc = lerp(900, 2000, win(t, 26.0, 27.0)), dop = eout(win(t, DOOR - 0.2, DOOR + 0.2)); c.save(); cam(c, xc - 150, 1000, 0.9, 0, Math.sin(t * 40) * 3, t); gym(c, t, { door: dop });
      const wr = () => { const r = stick(c, xc, WHY, 1.2, 0.2, { band: 1, bandF: 0.8, noLegs: true, eyes: 'happy', mouth: 'grin', ...run(t, 26) }, t); wheelLegs(c, xc, WHY, 1.2, t); mitts(c, r.h); };
      curled(c, t, xc, 1, { v: 1800, cs: { face: 'cackle', dark: true, red: true } }, wr);
      for (let k = 0; k < 5; k++) line(c, [[xc - 480 - k * 30, 1100 + k * 90], [xc - 700 - k * 30, 1100 + k * 90]], 8, 'rgba(255,255,255,.65)'); c.restore(); },
    // 22 FOLLOW cam, outside: down the street, overtaking a car. The driver's jaw drops
    (c, t, lt) => { const u = win(t, 27.0, 28.6), wx = 600 + u * 3200, cx = wx + 160, carx = 900 + u * 2300; c.save(); cam(c, cx, 1060, 0.82, 0.02, Math.sin(t * 40) * 3, t); street(c, t, cx);
      car(c, carx, 1700, t, { wide: wx > carx - 200 });
      curled(c, t, wx, 1, { v: 1900, cs: { face: 'cackle', dark: true, red: true }, spokes: true }, () => { const r = stick(c, wx, WHY, 1.2, 0.2, { band: 1, bandF: 1, noLegs: true, eyes: 'happy', mouth: 'grin', ...run(t, 26) }, t); wheelLegs(c, wx, WHY, 1.2, t); mitts(c, r.h); });
      for (let k = 0; k < 6; k++) line(c, [[wx - 480 - k * 20, 1000 + k * 110], [wx - 760 - k * 20, 1000 + k * 110]], 9, 'rgba(255,255,255,.7)'); c.restore(); },
    // 23 SPEED CAMERA: a 30 sign, a camera on a pole. The wheel blurs past. FLASH
    (c, t, lt) => { const xc = lerp(150, 1150, win(t, 28.6, 29.4)); c.save(); cam(c, 540, 1080, 0.9, 0, 0, t); street(c, t, 540 + t * 40);
      line(c, [[820, 1480], [820, 700]], 18); line(c, [[820, 1480], [820, 700]], 8, '#9aa2ae'); rect(c, 700, 640, 200, 120, '#f2c14e', 7, 14); ell(c, 720, 700, 34, 34, '#2c2f3a', 6); ell(c, 720, 700, 14, 14, t > FLASH ? '#fff' : '#5b8ad6', 0);
      line(c, [[230, 1480], [230, 900]], 16); line(c, [[230, 1480], [230, 900]], 7, '#9aa2ae'); ell(c, 230, 860, 110, 110, '#fff', 8); c.beginPath(); c.arc(230, 860, 90, 0, TAU); c.strokeStyle = '#e0453b'; c.lineWidth = 22; c.stroke(); c.save(); c.font = '700 96px "Fredoka"'; c.textAlign = 'center'; c.fillStyle = INK; c.fillText('30', 230, 893); c.restore();
      curled(c, t, xc, 1, { v: 1900, cs: { face: 'cackle', dark: true, red: true } }, () => { const r = stick(c, xc, WHY, 1.2, 0.25, { band: 1, bandF: 1, noLegs: true, eyes: t > FLASH ? 'wide' : 'happy', mouth: t > FLASH ? 'o' : 'grin', ...run(t, 26) }, t); wheelLegs(c, xc, WHY, 1.2, t); mitts(c, r.h); });
      for (let k = 0; k < 6; k++) line(c, [[xc - 480 - k * 20, 1000 + k * 110], [xc - 800 - k * 20, 1000 + k * 110]], 9, 'rgba(255,255,255,.7)');
      c.restore(); if (t > FLASH) { c.save(); c.globalAlpha = clamp(1 - (t - FLASH) / 0.35) * 0.95; c.fillStyle = '#fff'; c.fillRect(-100, -100, 1300, 2200); c.restore(); } },
    // 24 AT THE LENS: the wheel rolls straight at us
    (c, t, lt) => { const u = win(t, LENSW[0], LENSW[1]); c.save(); c.fillStyle = SKY; c.fillRect(-100, -100, 1300, 2200); speed(c, 540, 960, 30, t, 'rgba(255,255,255,.6)'); const z = lerp(0.55, 3.2, Math.pow(u, 1.5)); c.translate(540, 1040 + u * 200); c.scale(z, z); c.translate(-540, -(DKY - 400));
      curled(c, t, 540, 1, { v: 1900, cs: { face: 'cackle', dark: true, red: true } }, () => { const r = stick(c, 540, WHY, 1.2, 0, { band: 1, bandF: 1, noLegs: true, eyes: 'bulge', mouth: 'grin', ...run(t, 26) }, t); wheelLegs(c, 540, WHY, 1.2, t); mitts(c, r.h); }); c.restore(); },
    // 25 WIDE gym: it rolls back in, uncurls flat with a clang, and drops him on the deck. Huh
    (c, t, lt) => { const xc = lerp(1400, (TR0 + TR1) / 2 - 20, eout(win(t, 30.4, UNCURL[0]))), k = 1 - eio(win(t, UNCURL[0], UNCURL[1])), dr = t > DROP; c.save(); cam(c, 640, 1150, 1.05 + lt * 0.03, 0, shakeAt(t, UNCURL[1], 10, 0.3) + shakeAt(t, DROP, 6, 0.2), t); gym(c, t, { door: 1 - win(t, 30.9, 31.4) });
      if (k > 0.02) curled(c, t, xc, k, { v: lerp(0, 1400, k), cs: { face: 'tired', sweat: 1 } }, () => { const r = stick(c, xc, WHY, 1.2, 0.15, { band: 1, noLegs: true, eyes: 'wide', mouth: 'o', ...run(t, 20 * k) }, t); wheelLegs(c, xc, WHY, 1.2, t); mitts(c, r.h); });
      else tm(c, t, { gym: { door: 0 }, v: 0, cs: { face: 'tired', sweat: 1, digits: '0.0' }, st: { eyes: 'wide', mouth: 'o', legL: [-0.3, 0.2], legR: [0.3, -0.2], hL: [-120, -100], hR: [120, -100], tilt: Math.sin(t * 6) * 0.15, sy: 1 - 0.15 * dec(t, DROP, 7) } });
      c.restore(); },
    // 26 MACRO the console: exhausted. Panting, smoke from the motor. A ticket slides out
    (c, t, lt) => { const tk = eio(win(t, TICKET[0], TICKET[1])); c.save(); cam(c, CX - 20, CY + 60, 3.0 + lt * 0.15, -0.04, 0, t); tm(c, t, { v: 0, st: { eyes: 'wide', mouth: 'o' }, cs: { face: 'tired', sweat: 1, digits: '0.0', tape: 1, slot: 1 }, post: () => { smoke(c, TR1 - 30, DKY - 90, t, 31.6, 1); if (tk > 0) { c.save(); c.translate(CX, CY); c.rotate(CR); c.scale(CS2, CS2); ticket(c, 0, 112 + tk * 120, 0.9); c.restore(); } } }); c.restore(); },
    // 27 CU him: the speeding photo. He looks... and grins. He holds it up to us, proud
    (c, t, lt) => { const g = t > GRINP; c.save(); cam(c, 600, 980, 2.2 + lt * 0.1, 0.04, 0, t); tm(c, t, { v: 0, cs: { face: 'tired', digits: '0.0', tape: 1 }, st: { eyes: g ? 'happy' : 'open', mouth: g ? 'grin' : 'flat', look: g ? [30, 0] : [40, 30], hR: g ? [150, -290] : [130, -150], hL: [-60, -80], held: (c2, x, y) => ticket(c2, x + 30, y - 60, g ? 0.9 : 0.75, g ? -0.1 : 0.3) } }); if (g) { sparkle(c, 820, 760, t, 1.2); sparkle(c, 640, 880, t + 1, 0.9); } c.restore(); },
    // 28 WIDE false victory: a calm steady pace. Sweat, sparkle, a flex. Even the console smiles
    (c, t, lt) => { const fx = t > FLEX && t < FLEX + 0.8; c.save(); cam(c, 570, 1190, 1.36 + lt * 0.05, 0, 0, t); tm(c, t, { v: 160, cs: { face: 'sweet', digits: '3.0', tape: 1 }, st: Object.assign({}, walk(t, 5), { eyes: 'happy', mouth: 'grin', sweat: 1 }, fx ? { hR: [150, -260], hL: [-150, -260] } : {}) }); if (fx) { sparkle(c, 720, 760, t, 1.4); sparkle(c, 330, 780, t + 1, 1.1); } for (let k = 0; k < 6; k++) { const q = (t * 0.5 + hsh(k)) % 1; c.save(); c.globalAlpha = Math.sin(q * Math.PI) * 0.8; sparkle(c, 200 + hsh(k, 3) * 700, 1300 - q * 600, t + k, 0.6); c.restore(); } c.restore(); },
    // 29 MACRO the readout: calories... rolling... 1
    (c, t, lt) => { const r = win(t, CALROLL[0], CALROLL[1]), d = r >= 1 ? '1' : (r * 0.99).toFixed(1); c.save(); cam(c, CX - 5, CY - 60, 4.0 + lt * 0.3, -0.04, 0, t); tm(c, t, { v: 160, st: Object.assign({}, walk(t, 5), { eyes: 'happy', mouth: 'grin' }), cs: { face: r >= 1 ? 'open' : 'sweet', look: [-50, 10], digits: 'CAL ' + d, dcol: '#7cf08a', tape: 1 } }); c.restore(); },
    // 30 CU him: one. calorie. Eye twitch
    (c, t, lt) => { c.save(); cam(c, 560, 960, 2.7 + lt * 0.12, 0.05, 0, t); tm(c, t, { v: 160, st: Object.assign({}, walk(t, 3), { eyes: 'open', mouth: 'flat', look: [44, 10], twitch: t > TWITCH ? 1 : 0, armL: [-0.1, 0.2], armR: [0.1, 0.2] }), cs: { face: 'open', look: [-50, 0], digits: 'CAL 1', dcol: '#7cf08a', tape: 1 } }); c.restore(); },
    // 31 MED: a donut from behind his back. CHOMP
    (c, t, lt) => { const out = eout(win(t, DONUT - 0.2, DONUT + 0.2)), bit = t > CHOMP; c.save(); cam(c, 600, 1060, 1.9 + lt * 0.08, -0.03, shakeAt(t, CHOMP, 4, 0.12), t); tm(c, t, { v: 160, st: Object.assign({}, walk(t, 3), { eyes: bit ? 'happy' : 'smug', mouth: bit ? 'chew' : 'smirk', look: [40, 0], hR: [lerp(-120, 90, out), lerp(-60, bit ? -250 : -200, out)], held: (c2, x, y) => donutH(c2, x, y, bit), armL: [-0.1, 0.3] }), cs: { face: 'wide', look: [-50, 10], digits: 'CAL 1', dcol: '#7cf08a', tape: 1 }, post: () => { if (bit) for (let k = 0; k < 6; k++) { const q = clamp((t - CHOMP) * 1.5 - k * 0.05); ell(c, 650 + k * 14 - q * 40, 900 + q * 600, 6, 6, '#e9b36c', 3); } } }); c.restore(); },
    // 32 MACRO the readout: CAL -299. The console sighs and shuts its eyes
    (c, t, lt) => { const ng = t > NEG; c.save(); cam(c, CX - 5, CY - 40, 3.8 + lt * 0.25, 0.05, shakeAt(t, NEG, 5, 0.2), t); tm(c, t, { v: 160, st: Object.assign({}, walk(t, 3), { eyes: 'happy', mouth: 'chew' }), cs: { face: t > SIGH ? 'shut' : ng ? 'wide' : 'open', mouth: t > SIGH ? 'flat' : null, sweat: t > SIGH, look: [-40, 0], digits: ng ? 'CAL -299' : 'CAL 1', dcol: ng ? '#ff2a2a' : '#7cf08a', tape: 1 } }); c.restore(); },
    // 33 CU him: cheeks full. Shrug. Then the eyes narrow: again
    (c, t, lt) => { const sh = t > SHRUG && t < GRIT, gr = t > GRIT; c.save(); cam(c, 560, 980, 2.5 + lt * 0.12, -0.04, 0, t); tm(c, t, { v: 120, st: Object.assign({}, walk(t, 3), { eyes: gr ? 'angry' : 'happy', mouth: gr ? 'grit' : 'chew', look: [0, 0], tilt: sh ? 0.15 : 0 }, sh ? { hR: [150, -170], hL: [-150, -170] } : {}), cs: { face: 'open', look: [-50, 0], digits: 'CAL -299', dcol: '#ff2a2a', tape: 1 } }); c.restore(); },
    // 34 WIDE: he stops the belt, sets his headband straight, back to warm-up circles. The console's eyes narrow
    (c, t, lt) => { const off = t > BELTOFF, bf = t > BANDFIX - 0.3 && t < CIRCLES, ci = t > CIRCLES; c.save(); cam(c, 590, 1180, 1.5 - lt * 0.02, 0, 0, t); tm(c, t, { v: off ? 0 : 120, st: Object.assign({ eyes: 'open', mouth: 'grin', look: [10, -6] }, !off ? walk(t, 3) : {}, bf ? { hR: [lerp(195, 120, win(t, BANDFIX, BANDFIX + 0.2)), lerp(-118, -60, win(t, BANDFIX, BANDFIX + 0.2))], heldR: null } : {}, ci ? circles(t, eout(win(t, CIRCLES, CIRCLES + 0.3))) : {}), cs: { face: t > NARROW2 ? 'narrow' : 'sweet', digits: '0.0', press: off && t < BELTOFF + 0.2 ? 'stop' : null, tape: t < BANDFIX }, bottle: 1 }); c.restore(); },
    // 35 WIDE = frame 0 (loop)
    (c, t, lt) => openShot(c, t, Math.max(0, 45.0 - t) * 0.6, true),
  ];
  function badge(c) { c.save(); c.font = '700 58px "Fredoka"'; const s = badgeStr, w = c.measureText(s).width + 80; c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.roundRect(540 - w / 2, 170, w, 96, 48); c.fill(); c.fillStyle = INK; c.textAlign = 'center'; c.fillText(s, 540, 238); c.restore(); }
  function explainer(ctx, Wc, Hc, T) { const t = STORY(T); ctx.save(); ctx.scale(Wc / W, Hc / HH); let i = 0; while (i < SH.length - 1 && t >= CUT[i + 1]) i++; { const lt = t - CUT[i], lz = i === SH.length - 1 ? Math.max(0, 1.4 - lt) : lt, z = 1.03 + 0.03 * clamp(lz / 1.6) + 0.012 * Math.sin(t * 1.3); ctx.save(); ctx.translate(540 + Math.sin(t * 0.9) * 14, 960 + Math.cos(t * 0.7) * 12); ctx.scale(z, z); ctx.rotate(Math.sin(t * 0.6) * 0.006); ctx.translate(-540, -960); SH[i](ctx, t, lt); ctx.restore(); } badge(ctx); ctx.restore(); }
  function scoreSound(k) { CUT.slice(1, -1).forEach((c) => k.play('swish', TOUT(c), { gain: 0.05, minor: true })); }
  window.BEATS = SH.map((_, i) => ({ id: 'shot' + (i + 1), s: TOUT(CUT[i]), e: TOUT(Math.min(DURATION, CUT[i + 1])) }));
  window.DURATION = Math.round(TOUT(DURATION) * 100) / 100; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
  window.thumbnail = (ctx, Wc, Hc) => explainer(ctx, Wc, Hc, TOUT(27.9));
})();
