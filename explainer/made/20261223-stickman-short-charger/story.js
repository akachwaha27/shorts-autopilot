(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2, DURATION = 44.5;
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
    c.save(); c.translate(0, hy); c.rotate(o.tilt || 0);
    const sk = o.skin ? SK : o.red ? `rgb(${lerp(167, 214, o.red) | 0},${lerp(173, 122, o.red) | 0},${lerp(181, 122, o.red) | 0})` : SK;
    ell(c, 0, 0, 78, 76, sk, 8);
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
  // ===================== me vs my short charger (original premise, gags and shots) =====================
  const NW = '#4a5582', NW2 = '#3f4a74', SIDEW = '#353f66', FLC = '#6d5a55', WOOD = '#8a5a44', WOOD2 = '#6e4535', MATT = '#ece6d8', BLNK = '#d8794f', BLNK2 = '#c4663f', PIL = '#f4f0e6';
  const PLATE = '#ecebe2', CORD = '#f4f4ef', PH = '#262a36', SOOT = '#6c6e78', BOX = '#c9a26e', TAPEC = '#9aa3ad';
  const HS = 1.5, FL = 1640, MT = 1290, SX = 1000, SY = 1180, CORNER = 1095, CL = 230, BXM = 180, BXW = 550;
  const OUT = [SX, SY + 66]; // where the cord leaves the lower outlet
  // ---------- timeline (sound.py uses the same times) ----------
  const CUT = [0, 1.5, 2.6, 3.7, 5.0, 6.4, 7.0, 8.4, 9.3, 10.6, 12.0, 13.4, 14.2, 15.6, 16.8, 18.6, 19.5, 21.0, 22.0, 22.9, 24.3, 25.9, 27.5, 29.2, 30.3, 31.3, 32.0, 33.6, 34.6, 35.9, 37.6, 38.8, 40.4, 41.5, 42.7, 44.51];
  const BEEP0 = 0.35, BEEP1 = 1.8, LOOKR = 2.9, NARROW = 4.1, LEAN = 5.1, TEETER = 6.5, FALL = 7.1, THUD1 = 7.4, PHBONK = 7.8,
    BOXUP = 9.5, TADA = 10.1, RIPS = [10.75, 11.2, 11.65], PLUG2 = 12.5, CHG2 = 12.7, SPARK0 = 13.0, ZAP = 14.3, COUGH = 15.0, LAUGH = 15.8,
    PUSH = [17.0, 18.3], SLAM1 = 18.75, FRJ = 18.85, CHG3 = 19.9, EYES3 = 21.25, PUFF = 21.5, SPIT = 21.75, PLENS = 22.75,
    GRAB = 23.4, FOOT = 23.8, STRAIN = [24.4, 25.3], POP = 25.3, UNSPOOL = [25.9, 27.5], TILT2 = 26.6, CHG4 = 27.8, SIGH = 28.2, KISS = 29.8,
    TWITCH = 30.8, WIDE = 31.5, ZIP = 32.1, SLAM2 = 33.7, SUCK = 33.75, FRFALL = 34.0, BONK = 34.25, WINK = 35.3,
    SNORE = 36.8, FULL = 38.3, HOP = 39.0, PUSH2 = [39.2, 39.95], FLOP = 40.1, DRAIN = 40.8, BEEP2 = 41.2, GIGGLE = 42.2, BEEP3 = 43.05;
  // bed position over time
  const bedX = (t) => { if (t < PUSH[0]) return BXM; if (t < PUSH[1]) { const u = win(t, PUSH[0], PUSH[1]); return lerp(BXM, BXW, u + Math.sin(u * TAU * 4) * 0.025 * (1 - u)); } if (t < SLAM1) return BXW;
    if (t < 27.5) return BXW; if (t < ZIP) return BXM; if (t < SLAM2) return lerp(BXM, BXW, ein(win(t, ZIP, SLAM2))); if (t < PUSH2[0]) return BXW; if (t < PUSH2[1]) return lerp(BXW, BXM, eio(win(t, PUSH2[0], PUSH2[1]))); return BXM; };
  const frameTilt = (t) => (t < FRJ ? 0 : t < TILT2 ? 0.1 : 0.24);
  const sockOut = (t) => t >= POP && t < SUCK; // the socket is out of the wall
  // ---------- props ----------
  function phone(c, x, y, s, r, o = {}) { c.save(); c.translate(x, y); c.rotate(r || 0); c.scale(s, s);
    rect(c, -32, -58, 64, 116, PH, 7, 14); const g = o.dark ? '#1b2030' : '#bfe0ff'; rect(c, -25, -47, 50, 90, g, 0, 6);
    const b = o.bat ?? 0.03, blink = o.blink && b < 0.15 && (o.t * 2.5) % 1 < 0.5; rect(c, -15, -12, 28, 22, null, 4, 4); rect(c, 13, -5, 4, 8, INK, 0, 1);
    const col = b >= 0.99 ? '#3cc46a' : b < 0.15 ? '#e0453a' : '#f2c14e'; if (!blink) rect(c, -12, -9, Math.max(3, 22 * b), 16, col, 0, 2);
    if (o.chg) poly(c, [[2, -22], [-8, 2], [0, 2], [-4, 22], [8, -4], [0, -4]], '#f4d04a', 3); c.restore(); }
  function glow(c, x, y, r, a = 0.5) { const g = c.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(170,215,255,${a})`); g.addColorStop(1, 'rgba(170,215,255,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  function plug(c, x, y, s = 1, r = 0) { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); line(c, [[-10, -40], [-10, -22]], 7, STEEL); line(c, [[10, -40], [10, -22]], 7, STEEL); rect(c, -24, -24, 48, 40, CORD, 6, 8); rect(c, -8, 16, 16, 14, CORD, 5, 3); c.restore(); }
  // the wall socket: top outlet = the face, bottom outlet = where the cord goes
  function socket(c, x, y, s, t, o = {}) { c.save(); c.translate(x, y); const sq = o.puff ? 1 + 0.1 * o.puff : 1; c.scale(s * sq, s / sq * (o.squash || 1));
    rect(c, -58, -100, 116, 200, PLATE, 7, 14); ell(c, 0, -94 + 4, 5, 5, '#c8c7bd', 3); ell(c, 0, 94 - 4, 5, 5, '#c8c7bd', 3);
    ell(c, 0, -48, 42, 40, '#f8f7f1', 5); ell(c, 0, 48, 42, 40, '#f8f7f1', 5);
    const e = o.eyes || 'open', lk = o.look || 0, bl = e === 'open' && (t * 0.7 + 0.2) % 3.1 < 0.1;
    for (const u of [-1, 1]) { const ex = u * 15 + lk * 3, ey = -56;
      if (e === 'happy' || bl || (e === 'wink' && u > 0)) line(c, [[ex - 8, ey + 4], [ex, ey - 6], [ex + 8, ey + 4]], 5);
      else if (e === 'narrow') { rect(c, ex - 5, ey - 4, 10, 12, INK, 0, 3); line(c, [[ex - 12 * u, ey - 18], [ex + 9 * u, ey - 8]], 6); }
      else if (e === 'wide') { rect(c, ex - 6, ey - 18, 12, 34, INK, 0, 5); ell(c, ex - 1, ey - 10, 2.5, 4, '#fff', 0); }
      else { rect(c, ex - 5, ey - 14, 10, 26, INK, 0, 4); ell(c, ex - 1, ey - 8, 2, 3, '#fff', 0); }
      if (e === 'smug' && u > 0) line(c, [[ex - 10, ey - 22], [ex + 9, ey - 26]], 5); }
    const m = o.mouth || 'o';
    if (m === 'laugh') { const k = Math.abs(Math.sin(t * 22)); c.beginPath(); c.moveTo(-18, -28); c.quadraticCurveTo(0, -12 + k * 14, 18, -28); c.closePath(); c.fillStyle = '#5a2a30'; c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); }
    else if (m === 'smirk') { c.beginPath(); c.moveTo(-12, -26); c.quadraticCurveTo(4, -20, 14, -32); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); }
    else if (m === 'puff') ell(c, 0, -26, 6, 5, INK, 0);
    else if (m === 'spit') ell(c, 0, -24, 11, 9, '#5a2a30', 4);
    else { c.beginPath(); c.arc(0, -30, 7, 0, Math.PI); c.closePath(); c.fillStyle = INK; c.fill(); }
    if (!o.noLower) { rect(c, -14, 26, 6, 22, INK, 0, 2); rect(c, 8, 26, 6, 22, INK, 0, 2); c.beginPath(); c.arc(0, 66, 7, Math.PI, 0); c.closePath(); c.fillStyle = INK; c.fill(); }
    if (o.plugged) plug(c, 0, 50, 1);
    c.restore(); }
  // a cord: hangs with slack (sag, resting on the floor) or goes taut and straight
  function cord(c, pts, o = {}) { line(c, pts, 17); line(c, pts, 9, o.col || CORD); }
  function hang(x0, y0, x1, y1, len, vib = 0, t = 0) { const d = Math.hypot(x1 - x0, y1 - y0), pts = [];
    if (d >= len * 0.985) { for (let k = 0; k <= 12; k++) { const u = k / 12; pts.push([lerp(x0, x1, u), lerp(y0, y1, u) + Math.sin(u * Math.PI) * Math.sin(t * 90) * vib]); } return pts; }
    const sag = Math.sqrt(len * len - d * d) * 0.62; for (let k = 0; k <= 16; k++) { const u = k / 16; pts.push([lerp(x0, x1, u), Math.min(FL - 9, lerp(y0, y1, u) + Math.sin(u * Math.PI) * sag)]); } return pts; }
  function along(pts, u) { let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
    let d = u * L; for (let i = 0; i < seg.length; i++) { if (d <= seg[i]) { const k = d / seg[i]; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; } d -= seg[i]; } return pts[pts.length - 1]; }
  const tapePts = () => [[OUT[0], OUT[1] + 20], [OUT[0] - 10, FL - 9], [900, FL - 9], [760, FL - 9], [BXM + 540, FL - 30], [BXM + 430, 1190]];
  function sparkAt(c, x, y, t, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(t * 30); for (let i = 0; i < 6; i++) { c.rotate(TAU / 6); line(c, [[6, 0], [18 + hsh(i, (t * 20) | 0) * 22, 4], [28 + hsh(i) * 20, -4]], 5, i % 2 ? '#fff6b0' : '#ffd23a'); } ell(c, 0, 0, 10, 10, '#fffbe0', 0); c.restore(); }
  function zz(c, x, y, t) { c.save(); c.font = '700 64px "Fredoka"'; c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 6; for (let k = 0; k < 3; k++) { const q = (t * 0.6 + k / 3) % 1; c.globalAlpha = Math.sin(q * Math.PI); const sz = 0.6 + q * 0.6; c.save(); c.translate(x + q * 90 + Math.sin(q * 6) * 14, y - q * 240); c.scale(sz, sz); c.strokeText('z', 0, 0); c.fillText('z', 0, 0); c.restore(); } c.restore(); }
  function heart(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(0, 18); c.bezierCurveTo(-40, -10, -22, -42, 0, -20); c.bezierCurveTo(22, -42, 40, -10, 0, 18); c.fillStyle = '#ef6f8e'; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); c.restore(); }
  function frizz(c, x, y, s, t) { for (let i = 0; i < 13; i++) { const a = -Math.PI + 0.15 + i * (Math.PI - 0.3) / 12, r0 = 74 * s, r1 = (120 + hsh(i) * 40 + Math.sin(t * 30 + i) * 6) * s; line(c, [[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a + 0.08) * (r0 + r1) / 2, y + Math.sin(a + 0.08) * (r0 + r1) / 2], [x + Math.cos(a) * r1, y + Math.sin(a) * r1]], 8 * s); } }
  function smoke(c, x, y, t, t0, s = 1) { for (let k = 0; k < 5; k++) { const q = clamp((t - t0) * 0.9 - k * 0.1); if (q <= 0 || q >= 1) continue; c.save(); c.globalAlpha = 0.8 * (1 - q); ell(c, x + (k % 2 ? 30 : -30) * q * s, y - q * 260 * s, (26 + q * 40) * s, (20 + q * 30) * s, '#9aa0ad', 4); c.restore(); } }
  function pframe(c, x, y, r, s = 1) { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); rect(c, -95, -85, 190, 170, '#d9b46a', 8, 6); rect(c, -75, -65, 150, 130, '#9cc3d6', 5, 2); poly(c, [[-75, 65], [-30, -10], [0, 30], [35, -30], [75, 65]], '#6d9a6a', 5); ell(c, 40, -35, 14, 14, '#f4d04a', 4); c.restore(); }
  function room(c, t, o = {}) {
    c.fillStyle = NW; c.fillRect(-1500, -1500, 5000, 5000);
    for (let i = -10; i < 30; i++) line(c, [[i * 120, -1500], [i * 120, FL]], 3, 'rgba(255,255,255,.035)');
    c.fillStyle = SIDEW; c.fillRect(CORNER, -1500, 3000, 5000); line(c, [[CORNER, -1500], [CORNER, FL]], 8);
    c.fillStyle = NW2; c.fillRect(-1500, FL - 70, CORNER + 1500, 70); line(c, [[-1500, FL - 70], [CORNER, FL - 70]], 6);
    c.fillStyle = FLC; c.fillRect(-1500, FL, 5000, 1500); line(c, [[-1500, FL], [3500, FL]], 8); for (let i = -6; i < 20; i++) line(c, [[i * 150, FL + 4], [i * 150 - 60, 2400]], 4, 'rgba(0,0,0,.12)');
    // window with the moon
    rect(c, 110, 520, 330, 340, '#1c2347', 9, 8); ell(c, 330, 610, 46, 46, '#f6efc8', 6); ell(c, 350, 600, 40, 40, '#1c2347', 0);
    for (let i = 0; i < 6; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 3 + i * 2); c.save(); c.globalAlpha = 0.4 + 0.6 * tw; sparkle(c, 150 + hsh(i) * 250, 560 + hsh(i, 2) * 260, 0, 0.45); c.restore(); }
    line(c, [[275, 520], [275, 860]], 8); line(c, [[110, 690], [440, 690]], 8); rect(c, 90, 860, 370, 22, '#d8cbb0', 7, 4);
    // the picture frame
    if (!o.noFrame) { const j = shakeAt(t, FRJ, 28, 0.3); pframe(c, 730, 780 - j, frameTilt(t) + Math.sin(t * 40) * shakeAt(t, FRJ, 0.04, 0.3)); line(c, [[730, 700 - j], [700, 680], [760, 680], [730, 700 - j]], 4); }
    // the socket (or its hole)
    if (o.sock !== false) { if (sockOut(t)) { rect(c, SX - 60, SY - 100, 120, 200, '#2a2f45', 6, 10); for (let i = 0; i < 6; i++) poly(c, [[SX - 60 + i * 20, SY - 100], [SX - 50 + i * 20, SY - 86], [SX - 40 + i * 20, SY - 100]], '#d8d2c4', 3); }
      else socket(c, SX, SY, 1, t, Object.assign({ eyes: 'open', look: -1 }, o.sockO || {})); } }
  function bed(c, t, bx, o = {}) { const sh = o.skid ? Math.sin(t * 70) * 3 : 0;
    for (const x of [bx + 30, bx + 490]) rect(c, x - 14, 1430, 28, FL - 1430, WOOD2, 6, 4);
    rect(c, bx, 1340, 520, 100, WOOD, 7, 10); line(c, [[bx + 20, 1370], [bx + 500, 1370]], 4, 'rgba(255,255,255,.15)');
    rect(c, bx + 8, MT + sh, 504, 60, MATT, 7, 16); ell(c, bx + 445, MT - 8 + sh, 66, 32, PIL, 6); }
  function blanket(c, t, bx, o = {}) { const y = MT + 6, b = Math.sin(t * 2.2) * 3; c.beginPath(); c.moveTo(bx - 6, y + 40); c.lineTo(bx - 6, y + 4);
    c.quadraticCurveTo(bx + 120, y - 14 + b, bx + 230, y - 8); c.quadraticCurveTo(bx + 300, y - 30 + b, bx + 360, y + 10); c.lineTo(bx + 372, y + 92); c.quadraticCurveTo(bx + 180, y + 110, bx - 6, y + 92); c.closePath();
    c.fillStyle = BLNK; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.lineJoin = 'round'; c.stroke(); for (let k = 1; k < 4; k++) line(c, [[bx + k * 90, y + 2], [bx + k * 90 + 10, y + 96]], 5, BLNK2); }
  // world transform helpers: the hand's world point (c's current transform = world)
  function hw(c, h) { const inv = c.getTransform().inverse(); const p = h.m.transformPoint(new DOMPoint(h.x, h.y)); const q = inv.transformPoint(p); return [q.x, q.y]; }
  const toLoc = (x, y, r, wx, wy) => { const dx = (wx - x) / HS, dy = (wy - y) / HS; return [dx * Math.cos(r) + dy * Math.sin(r), -dx * Math.sin(r) + dy * Math.cos(r)]; };
  const headW = (x, y, s, r) => [x + Math.sin(r) * 228 * s, y - Math.cos(r) * 228 * s];
  // the man sitting up in bed. o: st (stick opts), rot, phone {bat, chg, blink, r}, ph = which hand holds it ('R' default)
  function sitter(c, t, o = {}) { const bx = o.bx ?? bedX(t), x = bx + 300 + (o.dx || 0), y = MT + 40 + (o.dy || 0), rot = o.rot || 0;
    const st = Object.assign({ noLegs: true, eyes: 'open', mouth: 'flat', look: [12, 6], hR: [80, -120], hL: [-60, -40] }, o.st || {});
    const h = stick(c, x, y, HS, rot, st, t); let pw = null; if (o.phone !== false) { pw = hw(c, h[o.ph === 'L' ? 0 : 1]); const po = Object.assign({ bat: 0.03, blink: 1, t }, o.phone || {}); if (!po.dark) glow(c, pw[0], pw[1] - 30, 300, 0.32); phone(c, pw[0], pw[1] - 34, 1.05, po.r || 0, po); }
    mitts(c, h, st.skin || SKIN); return { h, pw, x, y, rot }; }
  // crouched on the mattress at the corner, both hands on the socket plate (g = how far the arms reached, red = strain)
  function crouch(c, t, g, red, rot) { const x = 790, y = 1190, k = 1.35; const tR = toLoc(x, y, rot, 985, 1150), tL = toLoc(x, y, rot, 1012, 1205);
    const h = stick(c, x, y, HS, rot, { arm: [70 * k, 66 * k], eyes: red > 0.2 ? 'bulge' : 'angry', mouth: 'grit', red, look: [30, 0], hR: [lerp(30, tR[0], g), lerp(-60, tR[1], g)], hL: [lerp(-50, tL[0], g), lerp(-30, tL[1], g)], legL: [1.25, -2.0], legR: [1.05, -1.8] }, t); mitts(c, h); return h; }
  const tint = (c, col) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = col; c.fillRect(0, 0, 4000, 4000); c.restore(); };
  // wide of the room with the man in bed (frame 0 setup)
  function bedroom(c, t, o = {}) { room(c, t, o); const bx = o.bx ?? bedX(t); if (o.under) o.under(c, bx); bed(c, t, bx, o); const r = o.man === false ? null : sitter(c, t, Object.assign({ bx }, o.man || {})); blanket(c, t, bx); if (o.over) o.over(c, r, bx); return r; }
  const dangle = (t) => hang(OUT[0], OUT[1], OUT[0] - 6 + Math.sin(t * 1.3) * 4, OUT[1] + CL - 8, CL);
  function dangling(c, t) { const p = dangle(t); cord(c, p); const e = p[p.length - 1]; plug(c, e[0], e[1] + 26, 1, Math.PI); return e; }
  function openShot(c, t, lt) { const vib = (t % 3.2) < 1.2 ? Math.sin(t * 80) * 3 : 0; c.save(); cam(c, 720, 1190, 1.38 + lt * 0.03, 0, 0, t);
    const r = bedroom(c, t, { bx: BXM, man: { st: { eyes: 'wide', mouth: 'wobble', look: [6, -8], hR: [74, -132], hL: [-60, -40], tilt: 0.04 }, dx: vib, phone: { bat: 0.03, blink: 1 } }, over: () => dangling(c, t) });
    for (let i = 0; i < 3; i++) { const a = -0.6 + i * 0.6; line(c, [[r.pw[0] + Math.cos(a) * 70, r.pw[1] - 34 + Math.sin(a) * 70], [r.pw[0] + Math.cos(a) * 100, r.pw[1] - 34 + Math.sin(a) * 100]], 6, '#fff'); line(c, [[r.pw[0] - Math.cos(a) * 70, r.pw[1] - 34 + Math.sin(a) * 70], [r.pw[0] - Math.cos(a) * 100, r.pw[1] - 34 + Math.sin(a) * 100]], 6, '#fff'); }
    c.restore(); }
  function macroPhone(c, t, lt, o = {}) { c.save(); cam(c, 540, 960, 1, o.rot || 0, o.sh || 0, t); c.fillStyle = '#20263f'; c.fillRect(-500, -500, 2200, 3000); glow(c, 540, 960, 900, 0.35);
    const h = stick(c, 540, 2520, 4.2, 0, { noLegs: true, arm: [150, 140], eyes: o.eyes || 'open', mouth: o.mouth || 'flat', look: [0, -20], hR: [40, -312], hL: [-40, -312] }, t); phone(c, 540, 930 + (o.dy || 0), 6.2 + lt * 0.2, o.r || 0, Object.assign({ t }, o.ph)); mitts(c, h); c.restore(); }
  function eyesCU(c, t, lt, o = {}) { c.save(); cam(c, BXM + 300, 940, 3.4 + lt * 0.2, o.rot || 0.05, o.sh || 0, t); room(c, t); bed(c, t, BXM); const r = sitter(c, t, Object.assign({ bx: BXM }, o.man || {})); blanket(c, t, BXM); if (o.over) o.over(c, r); c.restore(); }
  // ---------- shots ----------
  const SH = [
    // 1 WIDE (frame 0): night. In bed. Phone buzzing, battery red. The charger hangs by the socket, far away
    (c, t, lt) => openShot(c, t, lt),
    // 2 MACRO the phone: one red sliver. beep
    (c, t, lt) => macroPhone(c, t, lt, { rot: -0.06, sh: shakeAt(t, BEEP1, 6, 0.2), ph: { bat: 0.03, blink: 1 } }),
    // 3 MACRO eyes: they slide to the socket
    (c, t, lt) => eyesCU(c, t, lt, { man: { st: { eyes: 'wide', mouth: 'flat', look: [lerp(-6, 34, eio(win(t, LOOKR, LOOKR + 0.25))), -4], hR: [74, -132] } } }),
    // 4 LOW ANGLE VILLAIN: the socket. The cord dangles. Its eyes narrow
    (c, t, lt) => { const n = t > NARROW; c.save(); cam(c, SX - 30, SY + 140, 2.5 + lt * 0.3, 0.14, shakeAt(t, NARROW, 6, 0.2), t); room(c, t, { sockO: { eyes: n ? 'narrow' : 'open', mouth: n ? 'smirk' : 'o', look: -2 } }); dangling(c, t); c.restore();
      c.save(); const g = c.createRadialGradient(540, 960, 260, 540, 960, 1100); g.addColorStop(0, 'rgba(40,0,20,0)'); g.addColorStop(1, `rgba(40,0,20,${n ? 0.55 : 0.2})`); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920); c.restore(); },
    // 5 WIDE: he leans out of bed... further... the arm stretches like gum
    (c, t, lt) => { const u = eio(win(t, LEAN, 6.2)), k = 1 + u * 1.25; c.save(); cam(c, 660, 1250, 1.2 + lt * 0.05, 0, 0, t); room(c, t); bed(c, t, BXM);
      const e = dangle(t).slice(-1)[0], rot = u * 0.62, k2 = 1 + u * 1.7; const r = sitter(c, t, { bx: BXM, rot, st: { arm: [70 * k2, 66 * k2], eyes: 'squint', mouth: 'grit', look: [26, 10], hR: toLoc(BXM + 300, MT + 40, rot, e[0] - 75, e[1] + 30), hL: [-30, -170] }, ph: 'L', phone: { bat: 0.03, blink: 1 } }); blanket(c, t, BXM); dangling(c, t);
      if (u > 0.9) strain(c, r.x + 260, r.y - 200, t, 70); c.restore(); },
    // 6 MACRO: fingertip... plug. A hair apart. He teeters
    (c, t, lt) => { const tt = t > TEETER ? Math.sin(t * 18) * 0.05 : 0; c.save(); cam(c, 930, 1420, 3.0 + lt * 0.25, -0.1 + tt, 0, t); room(c, t); bed(c, t, BXM);
      const e0 = dangle(t).slice(-1)[0]; sitter(c, t, { bx: BXM, rot: 0.62 + tt, st: { arm: [189, 178], eyes: 'squint', mouth: 'grit', look: [30, 10], hR: toLoc(BXM + 300, MT + 40, 0.62 + tt, e0[0] - 115 + Math.sin(t * 12) * 8, e0[1] + 30), hL: [-30, -170] }, ph: 'L' }); blanket(c, t, BXM); const e = dangling(c, t);
      for (let i = 0; i < 3; i++) line(c, [[e[0] - 40, e[1] + 10 + i * 22], [e[0] - 22, e[1] + 10 + i * 22]], 5, '#fff'); c.restore(); },
    // 7 WIDE: and over he goes. Face first. The phone lands on his head
    (c, t, lt) => { const f = ein(win(t, FALL, THUD1)), rot = lerp(0.7, 1.62, f), x = lerp(BXM + 300, BXM + 470, f), y = lerp(MT + 40, FL - 26, f);
      c.save(); cam(c, 700, 1300, 1.25 + lt * 0.04, 0.03, shakeAt(t, THUD1, 26, 0.4) + shakeAt(t, PHBONK, 8, 0.2), t); room(c, t); bed(c, t, BXM);
      const h = stick(c, x, y, HS, rot, { eyes: t > THUD1 ? 'dizzy' : 'fear', mouth: t > THUD1 ? 'wobble' : 'scream', look: [20, 0], hR: [120, -60], hL: [100, -100], legL: [-1.5, 0.2], legR: [-1.3, -0.1], sy: t > THUD1 && t < THUD1 + 0.2 ? 0.9 : 1 }, t); mitts(c, h);
      const [hx, hy] = headW(x, y, HS, rot), pu = win(t, 7.2, PHBONK), px = lerp(BXM + 420, hx, pu), py = t < PHBONK ? lerp(1000, hy - 100, ein(pu)) - Math.sin(pu * Math.PI) * 200 : hy - 90; const px2 = t < PHBONK ? px : hx - 170;
      phone(c, px2, py, 1.05, t < PHBONK ? pu * 7 : 1.2, { bat: 0.03, blink: 1, t }); if (t > PHBONK) stars(c, hx, hy - 100, t, 110);
      if (t > THUD1 && t < THUD1 + 0.3) burst(c, hx + 40, hy + 20, 90, 9, 8); dangling(c, t); c.restore(); },
    // 8 HIGH ANGLE POV: face down on the floor. The plug dangles one inch above his fingers
    (c, t, lt) => { c.save(); cam(c, 880, 1500, 2.4 + lt * 0.15, -0.2, 0, t); room(c, t); const x = BXM + 470, y = FL - 26;
      const h = stick(c, x, y, HS, 1.62, { eyes: t > 8.85 && t < 8.95 ? 'shut' : 'open', mouth: 'flat', look: [0, 20], hR: [92, -80], hL: [100, -100], legL: [-1.5, 0.2], legR: [-1.3, -0.1] }, t); mitts(c, h);
      const [hx, hy] = headW(x, y, HS, 1.62); phone(c, hx - 170, hy - 90, 1.05, 1.2, { bat: 0.03, blink: 1, t }); dangling(c, t); c.restore(); },
    // 9 MED: back in bed. A box of old cables. Tape. Ta-da
    (c, t, lt) => { const up = eout(win(t, BOXUP - 0.2, BOXUP + 0.3)); c.save(); cam(c, BXM + 300, 1080, 2.1 + lt * 0.12, 0.05, shakeAt(t, TADA, 6, 0.2), t); room(c, t); bed(c, t, BXM);
      const ta = t > TADA; const r = sitter(c, t, { bx: BXM, phone: false, st: { eyes: ta ? 'happy' : 'squint', mouth: ta ? 'grin' : 'smirk', look: [0, 20], hR: ta ? [80, -260] : [60, -40], hL: ta ? [-80, -260] : [-60, -40] } });
      blanket(c, t, BXM); const bx = BXM + 300, by = lerp(1520, 1250, up); rect(c, bx - 110, by - 60, 220, 120, BOX, 7, 6); line(c, [[bx - 110, by - 30], [bx + 110, by - 30]], 5, 'rgba(0,0,0,.2)');
      if (ta) { const [lx, ly] = hw(c, r.h[0]), [rx, ry] = hw(c, r.h[1]); for (let i = 0; i < 3; i++) cord(c, [[rx, ry], [rx + 20 + i * 18, ry + 120 + i * 30], [rx - 10 + i * 30, ry + 230]], { col: ['#f4f4ef', '#2b2b30', '#e0453a'][i] }); ell(c, lx, ly - 10, 46, 46, TAPEC, 7); ell(c, lx, ly - 10, 20, 20, '#444a', 5); mitts(c, r.h); sparkle(c, bx + 160, 1000, t, 1.3); }
      else { for (let i = 0; i < 3; i++) line(c, [[bx - 60 + i * 50, by - 60], [bx - 40 + i * 50, by - 110 + Math.sin(t * 5 + i) * 10]], 9, ['#f4f4ef', '#2b2b30', '#e0453a'][i]); }
      c.restore(); },
    // 10 MACRO hands: tape. rrrip. rrrip. rrrip
    (c, t, lt) => { c.save(); cam(c, 540, 960, 1 + lt * 0.05, -0.04, 0, t); c.fillStyle = BLNK; c.fillRect(-300, -300, 1700, 2600); for (let k = 0; k < 8; k++) line(c, [[k * 160 - 100, -300], [k * 160 - 40, 2300]], 10, BLNK2);
      const n = RIPS.filter((k) => t > k).length; const ys = [700, 980, 1260]; const cols = ['#f4f4ef', '#2b2b30', '#e0453a', '#f4f4ef'];
      for (let i = 0; i < 3; i++) { cord(c, [[180, ys[i] - 20], [520, ys[i]]], { col: cols[i] }); cord(c, [[560, ys[i]], [900, ys[i] + 30]], { col: cols[i + 1] }); }
      for (let i = 0; i < 3; i++) { const w = i < n ? 1 : i === n ? eio(clamp((t - (RIPS[i] - 0.35)) / 0.35)) : 0; if (w > 0) { rect(c, 470, ys[i] - 34, 140 * w, 68, TAPEC, 6, 6); line(c, [[490, ys[i] - 20], [490 + 100 * w, ys[i] + 18]], 4, 'rgba(255,255,255,.6)'); } }
      const hy = ys[Math.min(n, 2)], wob = Math.sin(t * 16) * 10; ell(c, 400 + wob, hy + 20, 70, 70, SKIN, 8); ell(c, 690 - wob, hy - 10, 70, 70, SKIN, 8); line(c, [[400, hy + 90], [300, 1900]], 26); line(c, [[400, hy + 90], [300, 1900]], 12, SKIN); line(c, [[690, hy + 60], [820, 1900]], 26); line(c, [[690, hy + 60], [820, 1900]], 12, SKIN);
      for (const k of RIPS) if (t > k - 0.3 && t < k) for (let i = 0; i < 3; i++) line(c, [[760, hy - 60 + i * 40], [840, hy - 70 + i * 40]], 6, '#fff'); c.restore(); },
    // 11 WIDE: a cable all the way across the room. Plug in. Charging! ...then the first joint crackles
    (c, t, lt) => { c.save(); cam(c, 640, 1250, 1.18 + lt * 0.04, 0, 0, t); room(c, t); bed(c, t, BXM); const pl = t > PLUG2;
      const r = sitter(c, t, { bx: BXM, st: { eyes: t > SPARK0 + 0.1 ? 'wide' : 'happy', mouth: t > SPARK0 + 0.1 ? 'o' : 'grin', look: [30, 10], hR: [60, -150] }, phone: { bat: 0.03, chg: t > CHG2, blink: t < CHG2 } }); blanket(c, t, BXM);
      const pts = tapePts(); if (!pl) pts[5] = [lerp(pts[4][0], pts[5][0], 0.6), lerp(pts[4][1], pts[5][1], 0.6) + 40]; cord(c, pts);
      for (const q of [0.25, 0.48]) { const [x, y] = along(pts, q); rect(c, x - 30, y - 18, 60, 36, TAPEC, 5, 5); } plug(c, OUT[0], OUT[1] - 16, 1);
      if (t > SPARK0) { const [x, y] = along(pts, 0.25); sparkAt(c, x, y, t, 1.3); } c.restore(); },
    // 12 MACRO the taped joint: the spark runs up the cable. Toward him (the camera rides the spark)
    (c, t, lt) => { const pts = tapePts(), [sx0, sy0] = along(pts, lerp(0.3, 0.92, win(t, 13.4, 14.2))); c.save(); cam(c, sx0 - 60, sy0 - 120, 2.4 + lt * 0.3, 0.1, 3, t); room(c, t); bed(c, t, BXM); sitter(c, t, { bx: BXM, st: { eyes: 'fear', mouth: 'grit', look: [-20, 30] }, phone: { bat: 0.05, chg: 1 } }); blanket(c, t, BXM);
      cord(c, pts); for (const q of [0.25, 0.48]) { const [x, y] = along(pts, q); rect(c, x - 30, y - 18, 60, 36, TAPEC, 5, 5); } sparkAt(c, sx0, sy0, t, 1.5); smoke(c, along(pts, 0.25)[0], along(pts, 0.25)[1], t, 13.4, 0.7); c.restore(); },
    // 13 CU: ZAP. Frizzy hair. Soot. A little cough of smoke
    (c, t, lt) => { const z = t > ZAP; c.save(); cam(c, BXM + 300, 1000, 2.5 + lt * 0.1, -0.06, shakeAt(t, ZAP, 30, 0.5), t); room(c, t); bed(c, t, BXM);
      const r = sitter(c, t, { bx: BXM, st: { skin: z ? SOOT : SKIN, eyes: z ? (t < ZAP + 0.5 ? 'wide' : 'shut') : 'fear', mouth: z ? (t > COUGH && t < COUGH + 0.25 ? 'o' : 'wobble') : 'grit', look: [0, 0], hR: [60, -150] }, phone: { bat: 0.05, dark: z } }); blanket(c, t, BXM);
      const [hx, hy] = headW(r.x, r.y, HS, 0); if (z) { frizz(c, hx, hy, HS, t); smoke(c, hx, hy - 80, t, ZAP + 0.05); if (t > COUGH) { c.save(); c.globalAlpha = clamp(1 - (t - COUGH) * 1.2); ell(c, hx + 60 + (t - COUGH) * 120, hy + 50 - (t - COUGH) * 60, 26 + (t - COUGH) * 50, 22 + (t - COUGH) * 40, '#9aa0ad', 4); c.restore(); } }
      c.restore(); if (z && t < ZAP + 0.25) { c.save(); c.globalAlpha = 1 - (t - ZAP) / 0.25; c.fillStyle = '#fffbe0'; c.fillRect(0, 0, 1080, 1920); c.restore(); } },
    // 14 LOW ANGLE VILLAIN: the socket laughs at him
    (c, t, lt) => { const l = t > LAUGH; c.save(); cam(c, SX - 10, SY + 10, 3.7 + lt * 0.2, -0.14, l ? Math.sin(t * 50) * 4 : 0, t); room(c, t, { sockO: { eyes: l ? 'happy' : 'smug', mouth: l ? 'laugh' : 'smirk', squash: l ? 1 + Math.sin(t * 22) * 0.04 : 1, plugged: 1 } }); c.restore(); },
    // 15 WIDE: plan C. He pushes the whole bed to the socket. screeech
    (c, t, lt) => { const bx = bedX(t), step = Math.sin(t * 14); c.save(); cam(c, lerp(560, 760, win(t, 16.8, 18.6)), 1260, 1.15 + lt * 0.03, 0, 0, t); room(c, t); bed(c, t, bx);
      const x = bx - 120, h = stick(c, x, FL - 240, HS, 0.42, { skin: SOOT, eyes: 'squint', mouth: 'grit', look: [24, 0], hR: [150, 40], hL: [140, 60], legL: [-0.6 + step * 0.2, 0.3], legR: [0.2 - step * 0.2, -0.1], sweat: 1 }, t); mitts(c, h, SOOT); { const [fx, fy] = headW(x, FL - 240, HS, 0.42); c.save(); c.translate(fx, fy); c.rotate(0.42); frizz(c, 0, 0, HS, t); c.restore(); } blanket(c, t, bx); dangling(c, t);
      if (t > PUSH[0] && t < PUSH[1]) for (let i = 0; i < 3; i++) line(c, [[bx - 60 - i * 70, 1460 + i * 40], [bx - 160 - i * 70, 1460 + i * 40]], 7, 'rgba(255,255,255,.6)'); c.restore(); },
    // 16 LOW ANGLE: SLAM into the corner. The picture frame jumps
    (c, t, lt) => { c.save(); cam(c, 790, 1250, 1.45 + lt * 0.06, 0.12, shakeAt(t, SLAM1, 30, 0.45), t); room(c, t); const bx = bedX(t); bed(c, t, bx);
      const h = stick(c, bx - 120, FL - 240, HS, 0.42, { eyes: t > SLAM1 ? 'wide' : 'squint', mouth: t > SLAM1 ? 'o' : 'grit', look: [24, -20], hR: [150, 40], hL: [140, 60] }, t); mitts(c, h); blanket(c, t, bx); dangling(c, t);
      if (t > SLAM1 && t < SLAM1 + 0.3) burst(c, CORNER, 1400, 120, 10, 9); c.restore(); },
    // 17 MED: in bed, right by the socket. Plugged in. Charging. Bliss
    (c, t, lt) => { c.save(); cam(c, 900, 1120, 2.0 + lt * 0.1, 0.03, 0, t); room(c, t, { sockO: { eyes: 'open', look: -2, plugged: 1 } }); bed(c, t, BXW);
      const r = sitter(c, t, { bx: BXW, dx: -40, st: { eyes: t > CHG3 ? 'happy' : 'open', mouth: t > CHG3 ? 'grin' : 'smirk', look: [20, 0], hR: [40, -60] }, phone: { bat: 0.04, chg: t > CHG3, blink: t < CHG3 } }); blanket(c, t, BXW);
      cord(c, hang(OUT[0], OUT[1] + 20, r.pw[0] + 6, r.pw[1] + 24, CL * 0.75)); c.restore(); },
    // 18 MACRO the socket: its eyes slide to him. Narrow. Cheeks puff... PTOO: it spits the plug out
    (c, t, lt) => { const sp = t > SPIT, pf = t < SPIT ? eio(win(t, PUFF, SPIT)) : 0; c.save(); cam(c, SX - 30, SY + 10, 3.4 + lt * 0.3, 0.06, shakeAt(t, SPIT, 16, 0.3), t);
      room(c, t, { sockO: { eyes: t < EYES3 ? 'open' : 'narrow', look: t < EYES3 ? 0 : -3, mouth: sp ? 'spit' : pf > 0.1 ? 'puff' : 'smirk', puff: pf, plugged: !sp } }); bed(c, t, BXW);
      const r = sitter(c, t, { bx: BXW, dx: -40, st: { eyes: 'happy', mouth: 'grin', look: [20, 0], hR: [40, -60] }, phone: { bat: 0.05, chg: !sp } }); blanket(c, t, BXW);
      if (!sp) cord(c, hang(OUT[0], OUT[1] + 20, r.pw[0] + 6, r.pw[1] + 24, CL * 0.75)); else { const q = (t - SPIT) * 3; plug(c, OUT[0] - q * 500, OUT[1] - q * 260, 1 + q, q * 6); burst(c, SX, SY + 50, 70, 8, 6); } c.restore(); },
    // 19 AT THE LENS: the plug. SMACK
    (c, t, lt) => { const u = clamp((t - 22.0) / (PLENS - 22.0)), hit = t > PLENS; c.save(); cam(c, 540, 960, 1, 0, shakeAt(t, PLENS, 36, 0.35), t); c.fillStyle = NW; c.fillRect(-300, -300, 1700, 2600); speed(c, 540, 960, 30, t, 'rgba(255,255,255,.45)');
      if (!hit) plug(c, lerp(760, 540, u), lerp(700, 900, u), lerp(1.8, 9, Math.pow(u, 2.2)), (1 - u) * 5); else { plug(c, 540, 1020, 9.6, 0.15); c.save(); c.translate(560, 760); for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + 0.2, r = 320 + hsh(i) * 480; line(c, [[Math.cos(a) * 50, Math.sin(a) * 50], [Math.cos(a + 0.1) * r * 0.5, Math.sin(a + 0.1) * r * 0.5], [Math.cos(a) * r, Math.sin(a) * r]], 9, '#fff'); } c.restore(); }
      c.restore(); },
    // 20 LOW ANGLE HERO: enough. He crouches on the bed and grabs the socket with both hands. Feet plant: thump
    (c, t, lt) => { const g = eout(win(t, 23.1, GRAB)); c.save(); cam(c, 900, 1120, 1.9 + lt * 0.08, -0.12, shakeAt(t, FOOT, 10, 0.2), t); room(c, t, { sockO: { eyes: t > GRAB ? 'wide' : 'open', mouth: 'o', look: -3 } }); bed(c, t, BXW);
      crouch(c, t, g, 0, 0); blanket(c, t, BXW); c.restore(); },
    // 21 WIDE: he PULLS. The wall strains... POP. The socket comes out, with its wire
    (c, t, lt) => { const st = t > STRAIN[0] && t < POP, p = t > POP, back = eout(win(t, POP, POP + 0.35)); c.save(); cam(c, 780, 1180, 1.25 + lt * 0.05, 0, st ? Math.sin(t * 60) * 5 * win(t, STRAIN[0], POP) : shakeAt(t, POP, 34, 0.5), t); room(c, t, { sockO: { eyes: 'wide', mouth: 'o', look: -3, squash: st ? 1 + 0.08 * Math.sin(t * 30) : 1 } }); bed(c, t, BXW);
      let px, py; if (!p) { const h = crouch(c, t, 1, st ? win(t, STRAIN[0], POP) : 0, st ? Math.sin(t * 50) * 0.03 - 0.12 : 0); }
      else { const x = lerp(790, 600, back), y = lerp(1190, 1180, back), rot = lerp(-0.12, -1.0, back); const h = stick(c, x, y, HS, rot, { eyes: 'wide', mouth: 'o', look: [30, 0], hR: [110, -40], hL: [100, -10], legL: [0.9, 0.5], legR: [1.4, -0.3] }, t); [px, py] = hw(c, h[1]); mitts(c, h); }
      blanket(c, t, BXW);
      if (p) { cord(c, [[SX, SY], [lerp(SX, px, 0.5), lerp(SY, py, 0.5) + 30], [px + 30, py]], { col: '#e8c04a' }); socket(c, px + 40, py, 0.8, t, { eyes: 'wide', mouth: 'o', look: 3 }); for (let i = 0; i < 9; i++) { const q = (t - POP) * 1.4; if (q < 1) poly(c, [[SX + Math.cos(i) * 80 * (1 + q * 4), SY + Math.sin(i) * 60 + q * q * 900], [SX + Math.cos(i) * 80 * (1 + q * 4) + 26, SY + Math.sin(i) * 60 + q * q * 900 + 10], [SX + Math.cos(i) * 80 * (1 + q * 4) + 8, SY + Math.sin(i) * 60 + q * q * 900 + 26]], '#e8e2d4', 4); } if (t < POP + 0.3) burst(c, SX, SY, 140, 12, 10); }
      if (st) strain(c, SX, SY, t, 140); c.restore(); },
    // 22 TRACKING: he walks backwards. The wire just keeps coming out of the wall. The frame tilts
    (c, t, lt) => { const u = win(t, UNSPOOL[0], UNSPOOL[1]), x = lerp(780, 380, u), ph = t * 9; c.save(); cam(c, lerp(840, 560, u), 1220, 1.4, 0, 0, t); room(c, t); const y = FL - 240 - Math.abs(Math.sin(ph)) * 10;
      const h = stick(c, x, y, HS, -0.25, { eyes: 'wide', mouth: 'grin', look: [30, -10], hR: [110, -60], hL: [100, -30], legL: [-0.45 * Math.sin(ph), 0.1], legR: [0.45 * Math.sin(ph), -0.1] }, t); const [px, py] = hw(c, h[1]); mitts(c, h);
      const pts = [[SX, SY]]; for (let k = 1; k <= 8; k++) { const q = k / 8; pts.push([lerp(SX, px + 40, q), lerp(SY, py, q) + Math.sin(q * 9 + t * 20) * 14 * (1 - q) + Math.sin(q * Math.PI) * 60]); } cord(c, pts, { col: '#e8c04a' }); socket(c, px + 40, py, 0.8, t, { eyes: 'wide', mouth: 'o', look: 3 });
      for (let i = 0; i < 4; i++) line(c, [[SX - 70 - i * 10, SY - 40 + i * 30], [SX - 150 - i * 30, SY - 50 + i * 30]], 6, 'rgba(255,255,255,.7)'); c.restore(); },
    // 23 WIDE: FALSE VICTORY. Back in bed, the socket in his lap, phone plugged straight in. Charging. Hearts
    (c, t, lt) => { c.save(); cam(c, 640, 1180, 1.3 + lt * 0.04, 0, 0, t); const r = bedroom(c, t, { bx: BXM, man: { st: { eyes: t > CHG4 ? 'happy' : 'open', mouth: 'grin', look: [0, 20], hR: [40, -110], tilt: Math.sin(t * 2.5) * 0.08 }, phone: { bat: 0.05, chg: t > CHG4, blink: t < CHG4 } },
      over: (c2, r) => { const sx = BXM + 150, sy = MT - 20; cord(c2, [[SX, SY], [SX - 20, FL - 9], [700, FL - 9], [BXM + 520, FL - 9], [BXM + 520, MT + 60], [sx + 40, sy + 40]], { col: '#e8c04a' }); socket(c2, sx, sy, 0.75, t, { eyes: 'open', mouth: 'o', look: 2, plugged: 1 }); cord(c2, [[sx, sy + 50], [r.pw[0], r.pw[1] + 30]]); } });
      if (t > SIGH) for (let k = 0; k < 3; k++) { const q = ((t - SIGH) * 0.7 + k / 3) % 1; c.save(); c.globalAlpha = Math.sin(q * Math.PI); heart(c, BXM + 280 + k * 60 + Math.sin(q * 6) * 20, 820 - q * 220, 1.1); c.restore(); } c.restore(); },
    // 24 MACRO phone: the sliver grows. He kisses it
    (c, t, lt) => { const ks = t > KISS - 0.15 && t < KISS + 0.25; macroPhone(c, t, lt, { rot: 0.05, eyes: 'happy', mouth: 'grin', ph: { bat: lerp(0.05, 0.12, win(t, 29.2, 30.3)), chg: 1 }, dy: ks ? 20 : 0 }); if (ks) heart(c, 540, 520, 2.4 + (t - KISS) * 3); },
    // 25 MACRO the hole in the wall: the wire... twitches. tik
    (c, t, lt) => { const tw = t > TWITCH ? Math.sin(t * 60) * 10 * dec(t, TWITCH, 3) : 0; c.save(); cam(c, SX - 40, SY + 150, 2.6 + lt * 0.3, 0.05, 0, t); room(c, t); cord(c, [[SX, SY + 20], [SX - 10 + tw, SY + 200], [SX - 20, FL - 9], [600, FL - 9]], { col: '#e8c04a' });
      if (t > TWITCH && t < TWITCH + 0.2) burst(c, SX, SY + 20, 60, 6, 5); if (t > TWITCH) { const sp = (t - TWITCH) * (40 + (t - TWITCH) * 400); for (let k = 0; k < 8; k++) { const y = SY + 200 - ((sp + k * 60) % 480) * 0.4; if (y > SY + 30) line(c, [[SX - 6 + tw * 0.5, y], [SX - 6 + tw * 0.5, y + 12]], 6, '#7a5a10'); } for (let i = 0; i < 3; i++) line(c, [[SX + 40 + i * 20, SY + 260 - i * 40], [SX + 40 + i * 20, SY + 160 - i * 40]], 6, 'rgba(255,255,255,.7)'); } c.restore(); },
    // 26 MACRO his eyes: wide. Silence
    (c, t, lt) => eyesCU(c, t, lt, { rot: -0.04, man: { st: { eyes: t > WIDE ? 'fear' : 'happy', mouth: t > WIDE ? 'flat' : 'grin', look: [30, 10], hR: [40, -110] }, phone: { bat: 0.12, chg: 1 } } }),
    // 27 WIDE: ZZZIIIP. Like a tape measure, the wall reels it all back in: socket, bed, him
    (c, t, lt) => { const bx = bedX(t), go = t > ZIP; c.save(); cam(c, lerp(560, 760, win(t, ZIP, SLAM2)), 1220, 1.15, -0.05, go ? 6 : 0, t);
      const r = bedroom(c, t, { bx, skid: go, man: { st: { eyes: go ? 'bulge' : 'fear', mouth: go ? 'scream' : 'flat', look: [-20, 0], hR: [40, -110], hL: [-120, -60], tilt: go ? -0.15 : 0 }, rot: go ? -0.2 : 0, phone: { bat: 0.12, chg: 1 } },
        over: (c2, r) => { const sx = bx + 150, sy = MT - 20; cord(c2, go ? [[SX, SY], [sx + 20, sy + 10]] : [[SX, SY], [SX - 20, FL - 9], [700, FL - 9], [bx + 520, FL - 9], [bx + 520, MT + 60], [sx + 40, sy + 40]], { col: '#e8c04a' }); socket(c2, sx, sy, 0.75, t, { eyes: 'narrow', mouth: 'smirk', look: 2, plugged: 1 }); cord(c2, [[sx, sy + 50], [r.pw[0], r.pw[1] + 30]]); } });
      if (go) for (let i = 0; i < 5; i++) line(c, [[bx - 60 - i * 40, 1200 + i * 70], [bx - 300 - i * 40, 1200 + i * 70]], 9, 'rgba(255,255,255,.6)'); c.restore(); },
    // 28 LOW ANGLE: SLAM. The socket snaps back into the wall. The frame falls... onto his head
    (c, t, lt) => { const fu = ein(win(t, FRFALL, BONK)); c.save(); cam(c, 860, 1130, 1.4 + lt * 0.06, 0.1, shakeAt(t, SLAM2, 34, 0.5) + shakeAt(t, BONK, 12, 0.25), t); room(c, t, { noFrame: t > FRFALL, sockO: { eyes: 'smug', mouth: 'smirk', look: -3 } }); bed(c, t, BXW);
      const r = sitter(c, t, { bx: BXW, dx: -40, st: { eyes: t > BONK ? 'dizzy' : 'bulge', mouth: t > BONK ? 'wobble' : 'scream', look: [0, -30], hR: [60, -110] }, phone: { bat: 0.12 } }); blanket(c, t, BXW);
      const [hx, hy] = headW(r.x, r.y, HS, 0); if (t > FRFALL) { if (t < BONK) pframe(c, lerp(730, hx, fu), lerp(780, hy - 120, fu), lerp(0.24, 0, fu)); else { pframe(c, hx, hy + 150, 0.05, 1.05); c.save(); c.beginPath(); c.rect(hx - 75, hy + 85, 150, 130); c.restore(); stars(c, hx, hy - 110, t, 120); } }
      if (t < SUCK) { const q = win(t, 33.6, SUCK); socket(c, lerp(BXW + 150, SX, q), lerp(MT - 20, SY, q), lerp(0.75, 1, q), t, { eyes: 'narrow', mouth: 'smirk' }); } else if (t < SUCK + 0.25) burst(c, SX, SY, 110, 10, 8);
      if (t > SLAM2 && t < SLAM2 + 0.3) burst(c, CORNER, 1400, 120, 10, 9); c.restore(); },
    // 29 CU: dizzy, framed like a painting. Above him the socket, back in the wall, winks
    (c, t, lt) => { c.save(); cam(c, 850, 1110, 1.9 + lt * 0.1, -0.05, 0, t); room(c, t, { noFrame: 1, sockO: { eyes: t > WINK && t < WINK + 0.35 ? 'wink' : 'smug', mouth: 'smirk', look: -3 } }); bed(c, t, BXW);
      const r = sitter(c, t, { bx: BXW, dx: -40, st: { eyes: 'dizzy', mouth: 'wobble', look: [0, 0], hR: [60, -110] }, phone: { bat: 0.12 } }); blanket(c, t, BXW); const [hx, hy] = headW(r.x, r.y, HS, 0); pframe(c, hx, hy + 150, 0.05, 1.05); stars(c, hx, hy - 110, t, 120);
      if (t > WINK && t < WINK + 0.35) sparkle(c, SX + 60, SY - 90, t, 1.2); c.restore(); },
    // 30 WIDE: fine. Plugged in, by the socket that hates him. He dozes off. zzz
    (c, t, lt) => { c.save(); cam(c, 820, 1160, 1.45 + lt * 0.05, 0, 0, t); const sl = t > 36.4; room(c, t, { noFrame: 1, sockO: { eyes: 'narrow', mouth: 'flat', look: -3, plugged: 1 } }); bed(c, t, BXW);
      const r = sitter(c, t, { bx: BXW, dx: -40, rot: sl ? -0.08 : 0, st: { eyes: sl ? 'shut' : 'open', mouth: sl ? 'o' : 'flat', look: [20, 10], hR: [80, -90], tilt: sl ? 0.2 : 0 }, phone: { bat: lerp(0.12, 0.6, win(t, 35.9, 37.6)), chg: 1 } }); blanket(c, t, BXW);
      cord(c, hang(OUT[0], OUT[1] + 20, r.pw[0] + 6, r.pw[1] + 24, CL * 0.75)); if (sl) zz(c, r.x + 80, r.y - 450, t); c.restore(); },
    // 31 MACRO phone: full. DING
    (c, t, lt) => { macroPhone(c, t, lt, { rot: -0.05, eyes: t > FULL ? 'happy' : 'open', mouth: t > FULL ? 'grin' : 'flat', sh: shakeAt(t, FULL, 8, 0.2), ph: { bat: t < FULL ? lerp(0.6, 0.99, win(t, 37.6, FULL)) : 1, chg: t < FULL } }); if (t > FULL) { sparkle(c, 300, 600, t, 2); sparkle(c, 800, 700, t + 1, 1.6); sparkle(c, 700, 1300, t + 2, 1.4); } },
    // 32 WIDE: he hops up, unplugs, pushes the bed back where it belongs, flops in
    (c, t, lt) => { const bx = bedX(t); c.save(); cam(c, bx + 190, 1240, 1.15 + lt * 0.03, 0, shakeAt(t, FLOP, 8, 0.2), t); room(c, t, { noFrame: 1, sockO: { eyes: 'narrow', look: -2 } }); bed(c, t, bx);
      if (t < FLOP) { const step = Math.sin(t * 14), hop = t < PUSH2[0] ? Math.abs(Math.sin((t - HOP) * 8)) * 40 : 0; const h = stick(c, bx - 110, FL - 240 - hop, HS, -0.35, { eyes: 'happy', mouth: 'grin', look: [24, 0], hR: [150, 60], hL: [140, 80], legL: [-0.2 + step * 0.2, 0.1], legR: [0.5 - step * 0.2, -0.1] }, t); mitts(c, h);
        blanket(c, t, bx); }
      else { const r = sitter(c, t, { bx, st: { eyes: 'happy', mouth: 'grin', look: [0, 10], sy: t < FLOP + 0.15 ? 0.85 : 1 }, phone: { bat: 1 } }); blanket(c, t, bx); }
      dangling(c, t); c.restore(); },
    // 33 MACRO phone: full... and instantly back to one red sliver. beep
    (c, t, lt) => macroPhone(c, t, lt, { rot: 0.04, sh: shakeAt(t, BEEP2, 8, 0.2), ph: { bat: t < DRAIN ? 1 : lerp(1, 0.03, eout(win(t, DRAIN, DRAIN + 0.35))), blink: 1 } }),
    // 34 CU: his face. Deadpan. One eye twitches. Somewhere, the socket giggles
    (c, t, lt) => eyesCU(c, t, lt, { rot: 0.03, man: { st: { eyes: 'open', mouth: 'flat', look: [0, -6], twitch: t > 41.9 ? 1 : 0, hR: [74, -132] }, phone: { bat: 0.03, blink: 1 } } }),
    // 35 WIDE = frame 0 (loop)
    (c, t, lt) => openShot(c, t, lt),
  ];
  function badge(c) { c.save(); c.font = '700 58px "Fredoka"'; const s = 'me vs my short charger', w = c.measureText(s).width + 80; c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.roundRect(540 - w / 2, 170, w, 96, 48); c.fill(); c.fillStyle = INK; c.textAlign = 'center'; c.fillText(s, 540, 238); c.restore(); }
  function explainer(ctx, Wc, Hc, t) { ctx.save(); ctx.scale(Wc / W, Hc / HH); let i = 0; while (i < SH.length - 1 && t >= CUT[i + 1]) i++; { const lt = t - CUT[i], z = 1.03 + 0.03 * clamp(lt / 1.6) + 0.012 * Math.sin(t * 1.3); ctx.save(); ctx.translate(540 + Math.sin(t * 0.9) * 14, 960 + Math.cos(t * 0.7) * 12); ctx.scale(z, z); ctx.rotate(Math.sin(t * 0.6) * 0.006); ctx.translate(-540, -960); SH[i](ctx, t, lt); ctx.restore(); } badge(ctx); ctx.restore(); }
  function scoreSound(k) { CUT.slice(1, -1).forEach((c) => k.play('swish', c, { gain: 0.05, minor: true })); }
  window.BEATS = SH.map((_, i) => ({ id: 'shot' + (i + 1), s: CUT[i], e: Math.min(DURATION, CUT[i + 1]) }));
  window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
  window.thumbnail = (ctx, Wc, Hc) => explainer(ctx, Wc, Hc, 14.5);
})();
