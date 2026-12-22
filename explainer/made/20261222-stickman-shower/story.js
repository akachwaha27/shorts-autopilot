(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2, DURATION = 44.4;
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
  // ===================== me vs the shower temperature (original premise, gags and shots) =====================
  const TILE = '#78a3a6', TILE2 = '#6a9497', GROUT = 'rgba(18,24,30,.13)', PORC = '#f4f1ea', CURT = '#e6d58d', PINK = '#e88fb0', DUCKY = '#f6d04a', BEAK = '#f0893a';
  const COLD = '#9fcbea', HOT = '#ef7d62', HALLW = '#8a8fb0', HALLW2 = '#777c9d';
  const HX = 640, HY = 1335, HS = 1.5, KX = 830, KY = 1145, SX = 560, SY = 690, TUB = 1420, FL = 1640, RAIL = 520;
  // ---------- timeline (sound.py uses the same times) ----------
  const CUT = [0, 1.4, 2.4, 3.8, 5.0, 5.9, 7.4, 8.6, 10.0, 11.6, 13.6, 15.0, 16.2, 17.4, 18.8, 19.7, 21.0, 22.6, 23.8, 25.2, 26.6, 28.4, 30.2, 31.4, 32.8, 33.8, 34.6, 35.4, 37.2, 38.6, 40.0, 41.6, 42.8, 44.41];
  const T1 = 1.9, ICE = 2.55, CHAT = 4.1, T2 = 5.4, LAVA = 6.0, JUMP = 6.4, CLING = 6.75, SLIP = 8.2, DROP = 8.35, SPLASH = 8.55, GOG = 9.0, TOOLS = 9.5,
    TICKS = [10.3, 10.52, 10.74, 10.96, 11.18, 11.4], FLK = [11.8, 13.2], FROZE2 = 13.25, DSQ = 13.9, DICE = 15.4, T3 = 16.7, DHOT = 17.6, WHIS = [17.8, 18.45], DLAUNCH = 18.45, DLENS = 19.45,
    VILL = 19.9, BRUSH = [21.3, 21.9], T4 = 22.3, SWIV = 22.9, HIT1 = 23.2, DODGE1 = 24.0, SWIV2 = 24.3, HIT2 = 24.55, DODGE2 = 24.9, TICKLE = [25.9, 26.4], TINK = 26.25, GLD = 26.7, PUMP = 28.5,
    FLUSH = 30.75, THUNK = [31.6, 32.0, 32.4], INHALE = 33.0, BLAST = 33.8, LAUNCH = 34.2, LENS = 35.1, SIBIN = 35.6, DOOR = 36.75, TURN = 37.6, SMIRK = 38.0, TAP = 39.3, RATTLE = 40.2, KEYH = [40.4, 41.2], SIP = 41.9;
  // water temperature: -1 ice, 0 nice, 1 lava; 'g' = golden perfect
  function temp(t) {
    if (t < ICE) return 0; if (t < LAVA) return -1; if (t < FLK[0]) return 1;
    if (t < FLK[1]) { const r = 4 + (t - FLK[0]) * 9; return Math.sin((t - FLK[0]) * r * TAU / 2) > 0 ? 1 : -1; }
    if (t < DHOT - 0.1) return -1; if (t < SWIV) return 1; if (t < HIT2 - 0.05) return -1; if (t < GLD - 0.05) return 1; if (t < BLAST) return 'g'; return 1;
  }
  const wcol = (T, a = 1) => { if (T === 'g') return `rgba(255,214,96,${a})`; const c0 = [200, 232, 246], c = T < 0 ? [120, 200, 255] : [255, 104, 66], u = Math.abs(T); return `rgba(${lerp(c0[0], c[0], u) | 0},${lerp(c0[1], c[1], u) | 0},${lerp(c0[2], c[2], u) | 0},${a})`; };
  const skinOf = (T) => (T === 'g' || T === 0 ? SKIN : T < 0 ? COLD : HOT);
  const kAng = (t) => (t < T1 ? 0.05 : t < T2 ? -0.35 : t < TICKS[0] ? 0.35 : t < FLK[1] ? 0.3 - 0.03 * TICKS.filter((k) => t > k).length : t < T3 ? -0.3 : t < T4 ? 0.3 : t < TINK ? 0.02 : 0.0);

  // ---------- props ----------
  function knob(c, x, y, s, ang) { c.save(); c.translate(x, y); c.scale(s, s); ell(c, 0, 0, 58, 58, '#e3e8ee', 7); ell(c, -38, 0, 9, 9, '#4f9fe0', 4); ell(c, 38, 0, 9, 9, '#e0604a', 4);
    c.rotate(ang); rect(c, -13, -50, 26, 72, '#c9d1dc', 6, 12); ell(c, 0, 0, 22, 22, STEEL, 6); line(c, [[-7, -40], [-7, -16]], 5, 'rgba(255,255,255,.8)'); c.restore(); }
  function spray(c, x, y, aim, T, t, len = 600, a = 0.85, wide = 1) { c.save(); c.translate(x, y); c.rotate(aim);
    c.fillStyle = wcol(T, 0.18 * a); c.beginPath(); c.moveTo(-70, 40); c.lineTo(70, 40); c.lineTo(70 + 190 * wide, 40 + len); c.lineTo(-70 - 190 * wide, 40 + len); c.closePath(); c.fill();
    for (let i = 0; i < 46; i++) { const sp = (hsh(i) - 0.5) * 0.62 * wide, d = ((t * 2.1 + hsh(i, 1)) % 1) * len, dl = 50 + hsh(i, 2) * 50; const x0 = (hsh(i, 4) - 0.5) * 120;
      c.strokeStyle = wcol(T, a); c.lineWidth = 6 + hsh(i, 3) * 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0 + Math.sin(sp) * d, 42 + Math.cos(sp) * d); c.lineTo(x0 + Math.sin(sp) * (d + dl), 42 + Math.cos(sp) * (d + dl)); c.stroke(); }
    if (T === -1) for (let i = 0; i < 8; i++) { const d = ((t * 0.9 + hsh(i, 6)) % 1) * len, sp = (hsh(i, 7) - 0.5) * 0.6; flake(c, Math.sin(sp) * d, 42 + Math.cos(sp) * d, t + i, 0.9); }
    c.restore(); }
  function flake(c, x, y, t, s = 1) { c.save(); c.translate(x, y); c.rotate(t * 2); c.scale(s, s); for (let k = 0; k < 3; k++) { c.rotate(Math.PI / 3); line(c, [[-16, 0], [16, 0]], 5, '#fff'); } c.restore(); }
  function sHead(c, x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.rotate(o.aim ?? -0.27); const sw = o.swell || 0; c.scale(s * (1 + sw * 0.25), s * (1 + sw * 0.18));
    rect(c, -16, -46, 32, 30, STEEL, 6, 6); poly(c, [[-42, -22], [42, -22], [96, 38], [-96, 38]], '#c5ced9'); ell(c, 0, 40, 96, 16, '#8e99a8', 6); for (let k = -3; k <= 3; k++) ell(c, k * 22, 40, 3, 3, INK, 0);
    line(c, [[-30, -12], [-58, 22]], 6, 'rgba(255,255,255,.7)');
    const e = o.eyes || 'open', lk = o.look || [0, 8];
    for (const u of [-1, 1]) { const ex = u * 30, ey = 10;
      if (e === 'happy') line(c, [[ex - 13, ey + 5], [ex, ey - 7], [ex + 13, ey + 5]], 6);
      else if (e === 'shut') line(c, [[ex - 13, ey], [ex + 13, ey]], 6);
      else { const R = e === 'wide' ? 20 : 15; ell(c, ex, ey, R, R * 1.05, '#fff', 5); ell(c, ex + lk[0] * 0.4, ey + lk[1] * 0.4, e === 'wide' ? 4 : 6, e === 'wide' ? 4 : 6, INK, 0);
        if (e === 'narrow') { c.save(); c.beginPath(); c.rect(ex - 22, ey - 24, 44, 17); c.fillStyle = '#c5ced9'; c.fill(); c.restore(); line(c, [[ex - 20 * u, ey - 20], [ex + 18 * u, ey - 6]], 7); } } }
    c.restore(); }
  function tubFront(c, o = {}) { rect(c, 250, TUB, 900, FL - TUB + 6, PORC, 8, 30); rect(c, 228, TUB - 14, 944, 34, '#fbfaf6', 8, 16); line(c, [[300, TUB + 60], [300, FL - 40]], 9, 'rgba(255,255,255,.8)');
    for (const x of [320, 1080]) { ell(c, x, FL + 8, 34, 20, GOLD, 6); } }
  function curtain(c, t, x1 = 380, flap = 0) { const x0 = 226; c.beginPath(); c.moveTo(x0, RAIL + 10); for (let k = 0; k <= 6; k++) c.lineTo(lerp(x0, x1, k / 6), RAIL + 10 + (k % 2) * 6);
    c.lineTo(x1 + 10 + Math.sin(t * 2) * 6 + flap * 40, TUB - 30); for (let k = 6; k >= 0; k--) c.lineTo(lerp(x0, x1 + flap * 40, k / 6) + Math.sin(t * 2 + k) * 5, TUB - 30 + (k % 2) * 18); c.closePath(); c.fillStyle = CURT; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.lineJoin = 'round'; c.stroke();
    for (let k = 1; k < 6; k++) line(c, [[lerp(x0, x1, k / 6), RAIL + 20], [lerp(x0, x1 + flap * 40, k / 6) + Math.sin(t * 2 + k) * 5, TUB - 36]], 4, 'rgba(150,120,40,.45)');
    for (let k = 0; k <= 6; k++) ell(c, lerp(x0, x1, k / 6), RAIL + 4, 10, 10, null, 5); }
  function bathroom(c, t, o = {}) {
    c.fillStyle = TILE; c.fillRect(-1500, -1500, 5000, 5000);
    for (let j = -12; j < 22; j++) for (let i = -10; i < 24; i++) { c.strokeStyle = GROUT; c.lineWidth = 4; c.strokeRect(i * 90 + (j % 2) * 0, 300 + j * 90, 90, 90); }
    c.fillStyle = '#d8dee6'; c.fillRect(-1500, 0, 5000, 330); line(c, [[-1500, 330], [3500, 330]], 8);
    c.fillStyle = '#a28d79'; c.fillRect(-1500, FL, 5000, 1500); line(c, [[-1500, FL], [3500, FL]], 8);
    // towel rack (outside the tub)
    line(c, [[40, 1060], [200, 1060]], 10); rect(c, 60, 1060, 120, 300, '#e98f7c', 7, 10); line(c, [[60, 1300], [180, 1300]], 8, 'rgba(255,255,255,.7)');
    // shelf + bottles
    rect(c, 960, 1240, 170, 18, '#d8cbb0', 6, 4); rect(c, 980, 1150, 44, 90, '#7cc4b1', 6, 10); rect(c, 1036, 1130, 40, 110, '#c99be0', 6, 10); rect(c, 1088, 1176, 32, 64, '#f2c46c', 6, 8);
    // rail
    line(c, [[210, RAIL], [1130, RAIL]], 12); line(c, [[210, RAIL], [1130, RAIL]], 5, STEEL);
    // the pipe: knob up the wall, across, down to the head
    const pp = [[KX, KY - 40], [KX, 610], [SX, 610], [SX, SY - 40]]; line(c, pp, 24); line(c, pp, 13, STEEL);
    if (!o.noKnob) knob(c, KX, KY, 1, o.kang ?? kAng(t));
    if (!o.noCurtain && o.curtainBack) curtain(c, t, o.curtainX || 380);
  }
  const headTop = () => 0;
  function man(c, t, o = {}) { const x = o.x ?? HX, y = o.y ?? HY, st = Object.assign({ hR: [(KX - x) / HS, (KY - y) / HS], hL: [-62, -66], eyes: 'open', mouth: 'flat', look: [18, 4] }, o.st || {}); const h = stick(c, x, y, o.s || HS, o.rot || 0, st, t); mitts(c, o.hideR ? [h[0]] : h, st.skin || SKIN); return h; }
  function iceBlock(c, x, y, t, a = 1, s = 1) { c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); rect(c, -170, -480, 380, 720, 'rgba(190,232,255,.55)', 8, 22);
    for (const [a1, b1, a2, b2] of [[-140, -420, -60, -500 + 40], [-150, -300, -20, -440], [120, -470, 190, -400], [150, -60, 190, -20]]) line(c, [[a1, b1], [a2, b2]], 8, 'rgba(255,255,255,.85)');
    for (let i = 0; i < 6; i++) { const ix = -150 + i * 64; poly(c, [[ix, 240], [ix + 22, 240], [ix + 11, 280 + hsh(i) * 30]], 'rgba(220,245,255,.9)', 4); } c.restore(); }
  function shards(c, x, y, u) { for (let i = 0; i < 14; i++) { const a = hsh(i, 9) * TAU, r = 120 + u * (500 + hsh(i) * 500); c.save(); c.translate(x + Math.cos(a) * r, y + Math.sin(a) * r + u * u * 900); c.rotate(u * 9 * (i % 2 ? 1 : -1)); poly(c, [[-30, -20], [26, -30], [20, 24]], 'rgba(200,238,255,.85)', 5); c.restore(); } }
  function goggles(c, x, y, s, on) { const hy = y - 342 * s / HS, gy = on ? hy - 18 * s / HS : hy - 80 * s / HS; const k = s / HS; line(c, [[x - 112 * k, gy], [x + 112 * k, gy]], 12 * k, '#3a3f50'); for (const u of [-1, 1]) { ell(c, x + u * 44 * k, gy, 36 * k, 32 * k, 'rgba(150,220,255,.45)', 9 * k); line(c, [[x + u * 44 * k - 14 * k, gy - 14 * k], [x + u * 44 * k + 4 * k, gy - 22 * k]], 6 * k, 'rgba(255,255,255,.9)'); } }
  function duck(c, x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s * (o.sx || 1), s * (o.sy || 1)); const col = o.col || DUCKY;
    ell(c, 0, 20, 70, 46, col, 7); poly(c, [[50, 0], [92, -26], [80, 26]], col, 6); ell(c, -34, -40, 42, 40, col, 7);
    if (o.open) { poly(c, [[-72, -44], [-118, -54], [-110, -38]], BEAK, 5); poly(c, [[-72, -32], [-112, -18], [-104, -30]], BEAK, 5); } else { c.beginPath(); c.ellipse(-82, -36, 28, 12, 0.1, 0, TAU); c.fillStyle = BEAK; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); }
    const e = o.eyes || 'open'; if (e === 'sad') { ell(c, -44, -50, 12, 13, '#fff', 4); ell(c, -46, -46, 5, 5, INK, 0); line(c, [[-60, -70], [-32, -62]], 5); } else if (e === 'shut') line(c, [[-56, -50], [-34, -50]], 5); else { const R = e === 'wide' ? 15 : 11; ell(c, -44, -50, R, R, '#fff', 4); ell(c, -48, -50, e === 'wide' ? 3 : 5, e === 'wide' ? 3 : 5, INK, 0); }
    line(c, [[-10, 18], [30, 6]], 5, 'rgba(120,80,0,.35)'); if (o.ice) { rect(c, -150, -110, 260, 200, 'rgba(190,232,255,.55)', 7, 18); line(c, [[-120, -80], [-70, -100]], 7, 'rgba(255,255,255,.9)'); } c.restore(); }
  function feather(c, x, y, s, r) { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(40, -90, 10, -190); c.quadraticCurveTo(-30, -90, 0, 0); c.fillStyle = '#f6b8d2'; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); line(c, [[0, 30], [8, -180]], 4); for (let k = 1; k < 7; k++) line(c, [[4 + k, -k * 26], [24, -k * 26 - 18]], 3, 'rgba(18,18,24,.35)'); c.restore(); }
  function screwdriver(c, x, y, s, r) { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); rect(c, -14, -10, 28, 70, '#e05a4a', 6, 10); line(c, [[0, -10], [0, -90]], 9); line(c, [[0, -10], [0, -90]], 4, STEEL); c.restore(); }
  function magnifier(c, x, y, r, t, look) { line(c, [[x + r * 0.7, y + r * 0.7], [x + r * 1.5, y + r * 1.6]], 26); line(c, [[x + r * 0.7, y + r * 0.7], [x + r * 1.5, y + r * 1.6]], 14, '#7b4d3a');
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = 'rgba(220,240,255,.35)'; c.fill(); c.clip(); const bl = (t * 0.8 + 0.2) % 2.2 < 0.12; ell(c, x, y, r * 0.78, r * 0.86, bl ? SKIN : '#fff', 8); if (!bl) { ell(c, x + look * r * 0.3, y + r * 0.1, r * 0.3, r * 0.32, INK, 0); ell(c, x + look * r * 0.3 - r * 0.1, y - r * 0.05, r * 0.08, r * 0.08, '#fff', 0); } else line(c, [[x - r * 0.6, y], [x + r * 0.6, y]], 10); c.restore();
    ell(c, x, y, r, r, null, 16); ell(c, x, y, r - 6, r - 6, null, 0); c.strokeStyle = '#3a3f50'; c.lineWidth = 8; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); line(c, [[x - r * 0.55, y - r * 0.3], [x - r * 0.3, y - r * 0.6]], 10, 'rgba(255,255,255,.8)'); }
  function brush(c, x0, y0, x1, y1) { line(c, [[x0, y0], [x1, y1]], 20); line(c, [[x0, y0], [x1, y1]], 10, '#c99a5f'); const a = Math.atan2(y1 - y0, x1 - x0); c.save(); c.translate(x1, y1); c.rotate(a); rect(c, -10, -30, 50, 60, '#7cc4b1', 6, 16); for (let k = 0; k < 4; k++) line(c, [[40, -22 + k * 15], [62, -22 + k * 15]], 4); c.restore(); }
  function bottle(c, x, y, s, r) { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); rect(c, -26, -40, 52, 110, '#c99be0', 6, 14); rect(c, -12, -64, 24, 26, '#f4efe0', 5, 4); line(c, [[-12, -10], [-12, 40]], 6, 'rgba(255,255,255,.6)'); c.restore(); }
  function foam(c, x, y, t, s = 1) { for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.32; ell(c, x + Math.cos(a) * 90 * s, y + Math.sin(a) * 70 * s - (k === 3 ? 40 : k === 2 || k === 4 ? 24 : 0) * s + Math.sin(t * 4 + k) * 3, (30 + (k % 2) * 8) * s, (26 + (k % 3) * 6) * s, '#fff', 5); } }
  function bubbles(c, t, n, x0, y0, w, h) { for (let i = 0; i < n; i++) { const q = (t * 0.25 + hsh(i, 3)) % 1, x = x0 + hsh(i) * w + Math.sin(t * 2 + i) * 20, y = y0 + h - q * h; c.save(); c.globalAlpha = Math.sin(q * Math.PI); ell(c, x, y, 12 + hsh(i, 5) * 18, 12 + hsh(i, 5) * 18, 'rgba(255,255,255,.3)', 4); line(c, [[x - 6, y - 8], [x - 2, y - 11]], 3, '#fff'); c.restore(); } }
  function notes(c, x, y, t) { for (let k = 0; k < 3; k++) { const q = (t * 0.7 + k / 3) % 1; c.save(); c.globalAlpha = Math.sin(q * Math.PI); c.translate(x + Math.sin(q * 6 + k) * 40 + q * 60, y - q * 260); ell(c, 0, 0, 16, 12, INK, 0, -0.3); line(c, [[14, -2], [14, -56], [36, -44]], 6); c.restore(); } }
  function towel(c, x, y) { rect(c, x - 82, y - 50, 164, 120, '#eef3f6', 7, 16); for (const k of [0, 1]) line(c, [[x - 80, y - 10 + k * 40], [x + 80, y - 10 + k * 40]], 9, '#6fa3d8'); }
  function bow(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); poly(c, [[0, 0], [-42, -28], [-42, 28]], PINK, 6); poly(c, [[0, 0], [42, -28], [42, 28]], PINK, 6); ell(c, 0, 0, 13, 13, '#d7709a', 5); c.restore(); }
  function sis(c, x, y, t, o = {}) { const h = stick(c, x, y, HS, 0, Object.assign({ eyes: 'happy', mouth: 'smirk', look: [-14, 0] }, o), t); mitts(c, h); bow(c, x + 60, y - 342 - 82, 1.1); return h; }
  function steamPuffs(c, x, y, t, a = 1, s = 1) { for (let k = 0; k < 5; k++) { const q = (t * 1.3 + k * 0.2) % 1; c.save(); c.globalAlpha = a * (1 - q) * 0.9; ell(c, x + (k % 2 ? 1 : -1) * (40 + q * 110) * s, y - q * 220 * s, (26 + q * 36) * s, (20 + q * 26) * s, '#fff', 4); c.restore(); } }
  const tint = (c, col) => { c.save(); c.fillStyle = col; c.fillRect(-3000, -3000, 8000, 8000); c.restore(); };
  // a wide of the shower: draws set, man, spray, tub, curtain. o.man = man options, o.T = temperature, o.aim
  function showerWide(c, t, o = {}) { const T = o.T ?? temp(t); bathroom(c, t, o); if (o.under) o.under(c);
    const mo = o.man === false ? null : Object.assign({ st: { skin: skinOf(T) } }, o.man || {}); if (mo && !mo.st.skin) mo.st.skin = skinOf(T); const h = mo ? man(c, t, mo) : null; if (o.over) o.over(c, h);
    if (o.spray !== false) spray(c, SX, SY, o.aim ?? -0.27, T, t, o.len || 640, 0.85, o.wide || 1);
    sHead(c, SX, SY, 1, t, Object.assign({ aim: o.aim ?? -0.27, eyes: 'open', look: [10, 14] }, o.head || {}));
    if (T === 1 && mo && !o.noSteam) steamPuffs(c, mo.x ?? HX, (mo.y ?? HY) - 420, t, 0.9, 1.2);
    tubFront(c); if (!o.noCurtain) curtain(c, t, o.curtainX || 380, o.flap || 0); return h; }
  const lid = (u) => u;
  // ---------- shots ----------
  function openShot(c, t, lt) { c.save(); cam(c, 680, 1075, 1.55 + lt * 0.04, 0, 0, t); showerWide(c, t, { T: 0, kang: 0.05, man: { st: { eyes: 'squint', mouth: 'smirk', look: [22, 8], tilt: 0.07 + Math.sin(t * 3) * 0.02 } } }); steamPuffs(c, 560, 900, t, 0.35, 0.8); c.restore(); }
  const SH = [
    // 1 WIDE (frame 0): water's running. He's on the knob. Concentrating
    (c, t, lt) => openShot(c, t, lt),
    // 2 MACRO knob: the gentlest nudge. 1 mm. tik
    (c, t, lt) => { c.save(); cam(c, KX - 30, KY - 20, 3.7 + lt * 0.35, 0.08, shakeAt(t, T1, 6, 0.15), t); showerWide(c, t, { T: 0, man: { st: { eyes: 'squint', mouth: 'smirk' } } }); if (t > T1 && t < T1 + 0.2) burst(c, KX, KY, 70, 8, 6); if (t > 1.6 && t < T1) for (let i = 0; i < 3; i++) line(c, [[KX + 80, KY - 40 + i * 30], [KX + 110, KY - 46 + i * 30]], 5, '#fff'); c.restore(); },
    // 3 DUTCH WIDE: ICE. Instantly
    (c, t, lt) => { const fr = t > ICE; c.save(); cam(c, 660, 1090, 1.5 + lt * 0.07, -0.12, shakeAt(t, ICE, 24, 0.45), t);
      showerWide(c, t, { man: { st: { eyes: fr ? 'wide' : 'squint', mouth: fr ? 'grit' : 'smirk', look: [0, -6], skin: fr ? COLD : SKIN } }, over: (c2) => { if (fr) iceBlock(c2, HX, HY, t, eout(win(t, ICE, ICE + 0.12))); } });
      if (fr && t < ICE + 0.35) burst(c, HX, HY - 300, 300, 14, 12); c.restore(); },
    // 4 MACRO eyes in the ice: teeth chatter, pupils slide to the knob
    (c, t, lt) => { const ch = t > CHAT ? Math.sin(t * 90) * 3 : 0; c.save(); cam(c, HX + 20, 985, 3.6 + lt * 0.25, 0.05, ch, t);
      showerWide(c, t, { man: { st: { eyes: 'fear', mouth: 'grit', look: [lerp(0, 30, eio(win(t, 4.4, 4.7))), 8], skin: COLD } }, over: (c2) => iceBlock(c2, HX, HY, t) }); c.restore(); },
    // 5 MACRO knob: one frozen finger. The other way. 1 mm
    (c, t, lt) => { c.save(); cam(c, KX - 30, KY - 20, 3.7 + lt * 0.35, -0.08, shakeAt(t, T2, 6, 0.15), t); showerWide(c, t, { man: { st: { eyes: 'fear', mouth: 'grit', skin: COLD } }, over: (c2) => iceBlock(c2, HX, HY, t) }); { const h = []; }
      if (t > T2 && t < T2 + 0.2) burst(c, KX, KY, 70, 8, 6); c.restore(); },
    // 6 LOW ANGLE: LAVA. The ice explodes, he goes lobster-red and LEAPS for the rail
    (c, t, lt) => { const hot = t > LAVA, up = eout(win(t, JUMP, CLING)) * 365, sx = 1 - 0.18 * Math.sin(win(t, 6.15, JUMP) * Math.PI); c.save(); cam(c, 660, 1120 - up * 0.4, 1.42 + lt * 0.05, 0.1, shakeAt(t, LAVA, 30, 0.5) + shakeAt(t, CLING, 12, 0.2), t);
      const st = hot ? { eyes: 'bulge', mouth: 'scream', skin: HOT, look: [0, -10], sy: sx, hL: t > JUMP ? [-70, -300] : [-90, -40], hR: t > JUMP ? [70, -300] : [90, -40], legL: t > JUMP ? [-0.5, 0.9] : [-0.15, 0.05], legR: t > JUMP ? [0.5, -0.9] : [0.15, -0.05] } : { eyes: 'fear', mouth: 'grit', skin: COLD };
      showerWide(c, t, { man: { x: lerp(HX, 790, eout(win(t, JUMP, CLING))), y: HY - up + (1 - sx) * 120, st }, over: (c2) => { if (!hot) iceBlock(c2, HX, HY, t); else if (t < LAVA + 0.9) shards(c2, HX, HY - 120, (t - LAVA) / 0.9); } });
      if (hot && t < LAVA + 0.3) burst(c, HX, HY - 320, 320, 14, 12, '#ffd7a0'); c.restore(); },
    // 7 HIGH DUTCH: hanging from the rail over a pit of lava water... the rings slip. SPLASH
    (c, t, lt) => { const fall = ein(win(t, DROP, SPLASH)), y = lerp(HY - 365, HY, fall), sl = t > SLIP ? Math.sin(t * 60) * 4 : 0; c.save(); cam(c, 650, lerp(880, 1120, eio(win(t, DROP, SPLASH + 0.1))), lerp(1.85, 1.45, eio(win(t, DROP, SPLASH + 0.1))), -0.16, shakeAt(t, SPLASH, 22, 0.35), t);
      showerWide(c, t, { man: { y, x: 790 + sl, st: { eyes: t > SLIP ? 'fear' : 'bulge', mouth: t > SLIP ? 'scream' : 'grit', skin: HOT, sweat: 1, look: [0, 30], hL: [-70, -300], hR: [70, -300], legL: t < DROP ? [-1.3, 1.5 + Math.sin(t * 9) * 0.2] : [-0.3, 0.2], legR: t < DROP ? [1.3, -1.5 - Math.sin(t * 9) * 0.2] : [0.3, -0.2] } } });
      if (t > SPLASH) for (let i = 0; i < 12; i++) { const q = (t - SPLASH) / 0.5, a = -Math.PI + 0.2 + i * 0.25; if (q < 1) ell(c, 790 + Math.cos(a) * (120 + q * 300), TUB - 40 + Math.sin(a) * (40 + q * 260) + q * q * 300, 14, 18, wcol(1), 4); }
      steamPuffs(c, 700, TUB - 80, t, 1, 1.6); c.restore(); },
    // 8 MED: new plan. Goggles: SNAP. Tools: ding
    (c, t, lt) => { const on = t > GOG, tl = t > TOOLS, x = 770; c.save(); cam(c, 760, 1040, 2.0 + lt * 0.12, 0.04, shakeAt(t, GOG, 8, 0.2), t);
      showerWide(c, t, { man: { x, st: { eyes: 'squint', mouth: tl ? 'smirk' : 'flat', look: [20, 6], skin: SKIN, red: 0.5, hR: tl ? [36, -150] : [80, -60], hL: on ? [-80, -100] : [-20, -230] } }, over: (c2, h) => { goggles(c2, x, HY, HS, on); if (tl) { screwdriver(c2, x + 36 * HS, HY - 150 * HS, 1.2, 0.3); } } });
      if (tl && t < TOOLS + 0.4) sparkle(c, x + 90, HY - 380, t, 1.4); c.restore(); },
    // 9 MACRO through the magnifier: the knob, micron by micron
    (c, t, lt) => { const tick = TICKS.some((k) => t > k && t < k + 0.06); c.save(); cam(c, KX - 30, KY - 40, 3.1 + lt * 0.2, -0.05, tick ? 3 : 0, t);
      showerWide(c, t, { man: { x: 770, st: { eyes: 'squint', mouth: 'smirk', skin: SKIN, hR: [40, -134] } }, over: (c2) => screwdriver(c2, KX - 8, KY + 30, 1.2, 0.05) });
      magnifier(c, KX - 120, KY - 120, 110, t, 0.5); for (const k of TICKS) if (t > k && t < k + 0.12) burst(c, KX, KY, 60, 6, 5); c.restore(); },
    // 10 WIDE: the water can't decide. HOT COLD HOT COLD. Frozen again, goggles and all
    (c, t, lt) => { const T = temp(t), fr = t > FROZE2; c.save(); cam(c, 690, 1100, 1.42 + lt * 0.05, 0, t < FROZE2 && t > FLK[0] ? 5 : shakeAt(t, FROZE2, 18, 0.35), t);
      showerWide(c, t, { T: fr ? -1 : T, man: { st: { eyes: fr ? 'wide' : 'dizzy', mouth: fr ? 'grit' : 'wobble', skin: fr || T < 0 ? COLD : HOT, tilt: Math.sin(t * 40) * 0.1, look: [0, 0] } }, over: (c2) => { goggles(c2, HX, HY, HS, true); if (fr) iceBlock(c2, HX, HY, t, eout(win(t, FROZE2, FROZE2 + 0.1))); else if (T < 0) for (let i = 0; i < 4; i++) flake(c2, HX - 120 + i * 80, HY - 420 + (i % 2) * 60, t, 1.2); } });
      c.restore(); },
    // 11 CU: thawed, shivering. He sends in a tester: the rubber duck. squeak
    (c, t, lt) => { const sq = t > DSQ && t < DSQ + 0.25 ? 0.3 : 0; c.save(); cam(c, 720, 1060, 2.0 + lt * 0.12, -0.05, 2, t);
      showerWide(c, t, { man: { x: 840, st: { eyes: 'wide', mouth: 'wobble', skin: COLD, look: [-26, 10], hL: [-120, -140], hR: [60, -60], tilt: Math.sin(t * 50) * 0.03 } }, over: (c2) => { goggles(c2, 840, HY, HS, false); duck(c2, 650, 1108, 0.85, t, { sy: 1 - sq, sx: 1 + sq * 0.5 }); } }); c.restore(); },
    // 12 CU duck: the duck freezes
    (c, t, lt) => { const fr = t > DICE; c.save(); cam(c, 660, 1080, 3.4 + lt * 0.2, 0.08, shakeAt(t, DICE, 12, 0.3), t);
      showerWide(c, t, { man: { x: 840, st: { eyes: 'wide', skin: COLD, hL: [-120, -140], hR: [60, -60] } }, over: (c2) => duck(c2, 650, 1108, 0.85, t, { col: fr ? '#bfe0f0' : DUCKY, ice: fr, eyes: fr ? 'sad' : 'open' }) });
      if (fr && t < DICE + 0.3) burst(c, 640, 1090, 130, 10, 8); c.restore(); },
    // 13 MACRO knob: duck in one hand, a nudge with the other
    (c, t, lt) => { c.save(); cam(c, KX - 20, KY - 30, 3.4 + lt * 0.3, 0.07, shakeAt(t, T3, 6, 0.15), t); showerWide(c, t, { man: { x: 840, st: { eyes: 'squint', mouth: 'grit', skin: COLD, hL: [-120, -140] } }, over: (c2) => duck(c2, 650, 1108, 0.85, t, { col: '#bfe0f0', ice: true, eyes: 'sad' }) });
      if (t > T3 && t < T3 + 0.2) burst(c, KX, KY, 70, 8, 6); c.restore(); },
    // 14 CU duck: it boils. It WHISTLES like a kettle. It launches
    (c, t, lt) => { const hot = t > DHOT, wh = t > WHIS[0] && t < DLAUNCH, go = Math.max(0, t - DLAUNCH), dy = -go * go * 4200 - go * 600, vib = wh ? Math.sin(t * 80) * (2 + (t - WHIS[0]) * 8) : 0;
      c.save(); cam(c, 660, 1060, 3.2 + lt * 0.25, 0.08, vib * 0.6, t);
      showerWide(c, t, { man: { x: 840, st: { eyes: 'wide', mouth: 'o', skin: HOT, hL: [-120, -140], hR: [60, -60] } }, over: (c2) => { duck(c2, 650 + vib + go * 300, 1108 + dy, 0.85, t, { col: hot ? '#f08a5a' : '#bfe0f0', ice: !hot, open: wh || go > 0, eyes: hot ? 'wide' : 'sad', rot: go * 4 }); if (wh) { for (let k = 0; k < 4; k++) { const q = (t * 4 + k / 4) % 1; c2.save(); c2.globalAlpha = 1 - q; ell(c2, 650 - 100 - q * 220, 1080 - q * 60, 16 + q * 30, 12 + q * 20, '#fff', 4); c2.restore(); } } if (go > 0) for (let k = 0; k < 6; k++) line(c2, [[650 + go * 300 - 40 + k * 16, 1108 + dy + 120 + k * 10], [650 + go * 300 - 60 + k * 16, 1108 + dy + 320 + k * 14]], 6, 'rgba(255,255,255,.7)'); } });
      if (hot) steamPuffs(c, 650, 1040, t, 0.9, 0.9); c.restore(); },
    // 15 AT THE LENS: the duck. SPLAT
    (c, t, lt) => { const u = clamp((t - 18.8) / (DLENS - 18.8)), hit = t > DLENS, s = lerp(0.6, 5.6, Math.pow(u, 2.3)); c.save(); cam(c, 540, 960, 1, 0, shakeAt(t, DLENS, 38, 0.35), t); c.fillStyle = TILE; c.fillRect(-300, -300, 1700, 2600); for (let j = 0; j < 24; j++) for (let i = 0; i < 14; i++) { c.strokeStyle = GROUT; c.lineWidth = 4; c.strokeRect(i * 90 - 60, j * 90 - 60, 90, 90); }
      speed(c, 540, 960, 30, t, 'rgba(255,255,255,.6)');
      if (!hit) duck(c, 540 + 200 * (1 - u), 1000 - 300 * (1 - u), s * 0.85, t, { col: '#f08a5a', open: 1, eyes: 'wide', rot: (1 - u) * 6 }); else { duck(c, 580, 1000, 3.6, t, { col: '#f08a5a', sx: 1.25, sy: 0.82, eyes: 'shut', open: 1 }); c.save(); c.translate(540, 900); for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + 0.3, r = 300 + hsh(i) * 500; line(c, [[Math.cos(a) * 40, Math.sin(a) * 40], [Math.cos(a + 0.1) * r * 0.5, Math.sin(a + 0.1) * r * 0.5], [Math.cos(a) * r, Math.sin(a) * r]], 9, '#fff'); } c.restore(); }
      c.restore(); },
    // 16 LOW ANGLE VILLAIN: the shower head. Its eyes narrow
    (c, t, lt) => { const nar = t > VILL; c.save(); cam(c, SX + 20, SY + 90, 3.0 + lt * 0.35, 0.16, shakeAt(t, VILL, 6, 0.2), t); showerWide(c, t, { man: { st: { skin: HOT, eyes: 'fear', mouth: 'grit' } }, head: { eyes: nar ? 'narrow' : 'open', look: [10, 16] } }); c.restore();
      c.save(); const g = c.createRadialGradient(540, 900, 200, 540, 960, 1100); g.addColorStop(0, 'rgba(60,0,10,0)'); g.addColorStop(1, `rgba(60,0,10,${nar ? 0.6 : 0.2})`); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920); c.restore(); },
    // 17 WIDE: from behind the curtain, a very long back brush
    (c, t, lt) => { const r = eio(win(t, BRUSH[0], BRUSH[1])), nd = t > T4 ? 1 : 0, bx = lerp(520, KX - 40, r), by = lerp(1110, KY - 10, r); c.save(); cam(c, 640, 1110, 1.38 + lt * 0.05, 0.02, shakeAt(t, T4, 6, 0.15), t);
      showerWide(c, t, { curtainX: 420, man: { x: 480, st: { skin: SKIN, eyes: 'squint', mouth: 'grit', look: [26, 0], hR: [70, -110], hL: [-40, -60] } }, head: { eyes: 'narrow', look: [-14, 10] }, over: (c2) => { brush(c2, 585, 1170, bx, by); } });
      // curtain covers his body; head peeks out
      c.restore(); },
    // 18 TWO-SHOT: the shower head SWIVELS. ICE
    (c, t, lt) => { const sw = eio(win(t, SWIV, SWIV + 0.18)), aim = lerp(-0.27, 0.3, sw), fr = t > HIT1; c.save(); cam(c, 540, 980, 1.7 + lt * 0.08, -0.06, shakeAt(t, SWIV, 6, 0.2) + shakeAt(t, HIT1, 22, 0.4), t);
      showerWide(c, t, { T: fr ? -1 : 1, aim, len: 700, curtainX: fr ? 300 : 420, flap: 0, man: { x: 480, st: { skin: fr ? COLD : SKIN, eyes: fr ? 'wide' : 'fear', mouth: 'grit', look: [24, -16], hR: [60, -110], hL: [-40, -60] } }, head: { eyes: 'narrow', look: [-16, 10] }, over: (c2) => { if (fr) iceBlock(c2, 480, HY, t, eout(win(t, HIT1, HIT1 + 0.1))); } });
      if (t > SWIV && t < SWIV + 0.25) for (let i = 0; i < 3; i++) line(c, [[SX + 120, SY - 30 + i * 30], [SX + 170, SY - 40 + i * 30]], 6, '#fff'); c.restore(); },
    // 19 WIDE CHASE: he dodges right, it follows: LAVA. He dodges left, it follows
    (c, t, lt) => { const x = t < DODGE1 ? 480 : t < DODGE2 ? lerp(480, 900, eout(win(t, DODGE1, DODGE1 + 0.15))) : lerp(900, 420, eout(win(t, DODGE2, DODGE2 + 0.15)));
      const aim = t < SWIV2 ? 0.3 : t < DODGE2 + 0.08 ? lerp(0.3, -0.78, eio(win(t, SWIV2, SWIV2 + 0.2))) : lerp(-0.78, 0.52, eio(win(t, DODGE2 + 0.08, DODGE2 + 0.28))), hot = t > HIT2, hop = hot ? Math.abs(Math.sin((t - HIT2) * 14)) * 70 : 0;
      c.save(); cam(c, 660, 1110, 1.36 + lt * 0.04, 0, shakeAt(t, HIT2, 18, 0.3), t);
      showerWide(c, t, { T: hot ? 1 : -1, aim, len: 720, curtainX: 300, man: { x, y: HY - hop, st: { skin: hot ? HOT : COLD, eyes: hot ? 'bulge' : 'wide', mouth: hot ? 'scream' : 'wobble', look: [0, -10], hR: [70, -80], hL: [-70, -80], legL: hop > 20 ? [-0.7, 0.6] : [-0.15, 0.05] } }, head: { eyes: 'narrow', look: [aim < 0 ? 16 : -16, 10] } });
      for (const k of [DODGE1, DODGE2]) if (t > k && t < k + 0.2) for (let i = 0; i < 4; i++) line(c, [[x + (k === DODGE1 ? -200 : 200), 1000 + i * 70], [x + (k === DODGE1 ? -380 : 380), 1000 + i * 70]], 9, 'rgba(255,255,255,.7)');
      c.restore(); },
    // 20 MACRO: last idea. A feather. The gentlest tickle in history. tink
    (c, t, lt) => { const w = t > TICKLE[0] && t < TICKLE[1] ? Math.sin(t * 40) * 0.15 : 0; c.save(); cam(c, KX - 20, KY - 30, 3.6 + lt * 0.3, -0.06, 0, t);
      showerWide(c, t, { man: { x: 760, st: { eyes: 'squint', mouth: 'grit', skin: HOT, hR: [60, -110] } }, over: () => feather(c, KX + 95 + Math.sin(t * 40) * (w ? 5 : 0), KY + 70, 0.62, -0.75 + w) });
      if (t > TINK && t < TINK + 0.35) { sparkle(c, KX, KY - 60, t, 1.2); burst(c, KX, KY, 66, 8, 5, '#fff3c0'); } c.restore(); },
    // 21 WIDE: PERFECT. Golden water, heavenly light, even the shower head is happy
    (c, t, lt) => { const r = eout(win(t, GLD, GLD + 0.4)); c.save(); cam(c, 660, 1100, 1.36 + lt * 0.06, 0, 0, t);
      bathroom(c, t); c.save(); c.translate(SX, SY); c.rotate(t * 0.3); for (let i = 0; i < 14; i++) { c.rotate(TAU / 14); c.fillStyle = i % 2 ? `rgba(255,236,150,${0.55 * r})` : `rgba(255,255,255,${0.2 * r})`; c.beginPath(); c.moveTo(0, 0); c.lineTo(-120, -1400); c.lineTo(120, -1400); c.closePath(); c.fill(); } c.restore();
      man(c, t, { st: { eyes: t < GLD + 0.2 ? 'wide' : 'happy', mouth: 'grin', tear: t > GLD + 0.4 ? 1 : 0, skin: SKIN, tilt: Math.sin(t * 2.5) * 0.08, hL: [-80, -40], hR: [80, -40] } }); spray(c, SX, SY, -0.27, t < GLD ? 1 : 'g', t, 640); sHead(c, SX, SY, 1, t, { eyes: t < GLD + 0.15 ? 'open' : 'happy' }); bubbles(c, t, 14, 300, 700, 800, 700); tubFront(c); curtain(c, t, 380);
      sparkle(c, 820, 860, t, 1.3); sparkle(c, 440, 980, t + 1, 1); c.restore(); },
    // 22 CU: lather, a shampoo-bottle microphone, a concert
    (c, t, lt) => { c.save(); cam(c, HX, 960, 2.35 + lt * 0.14, 0.05, 0, t); bathroom(c, t); const sing = Math.sin(t * 9) > 0;
      man(c, t, { st: { eyes: 'happy', mouth: sing ? 'o' : 'grin', skin: SKIN, tilt: Math.sin(t * 3) * 0.12, hL: [-46, -176], hR: [80, -60] } }); bottle(c, HX - 46 * HS, HY - 176 * HS - 30, 1.1, Math.PI + 0.3); foam(c, HX + 6, HY - 342 - 70, t, 1.1);
      spray(c, SX, SY, -0.27, 'g', t, 640); sHead(c, SX, SY, 1, t, { eyes: 'happy' }); notes(c, HX + 120, HY - 450, t); bubbles(c, t, 10, 380, 700, 600, 600); if (t > PUMP && t < PUMP + 0.25) burst(c, HX - 60, HY - 300, 40, 6, 5); c.restore(); },
    // 23 OTHER ROOM: a pink sleeve. The toilet. FLUSH
    (c, t, lt) => { const pr = eio(win(t, 30.45, FLUSH)) - eio(win(t, FLUSH + 0.2, FLUSH + 0.5)) * 0.6; c.save(); cam(c, 560, 1280, 1.62 + lt * 0.05, -0.05, shakeAt(t, FLUSH, 7, 0.2), t);
      c.fillStyle = '#9b86b8'; c.fillRect(-1500, -1500, 5000, 5000); for (let j = 0; j < 14; j++) line(c, [[-1500, 700 + j * 120], [3500, 700 + j * 120]], 4, 'rgba(18,18,24,.08)'); c.fillStyle = '#a28d79'; c.fillRect(-1500, FL, 5000, 1500); line(c, [[-1500, FL], [3500, FL]], 8);
      line(c, [[300, 960], [2000, 960]], 24); line(c, [[300, 960], [2000, 960]], 13, STEEL); line(c, [[400, 960], [400, 1120]], 24); line(c, [[400, 960], [400, 1120]], 13, STEEL);
      rect(c, 320, 1120, 240, 220, PORC, 8, 16); rect(c, 306, 1104, 268, 30, '#fbfaf6', 7, 10); rect(c, 300, 1360, 360, 60, '#fbfaf6', 8, 26); c.beginPath(); c.moveTo(300, 1400); c.quadraticCurveTo(310, 1560, 420, 1580); c.lineTo(420, FL); c.lineTo(560, FL); c.lineTo(560, 1560); c.quadraticCurveTo(660, 1520, 660, 1400); c.closePath(); c.fillStyle = PORC; c.fill(); c.strokeStyle = INK; c.lineWidth = 8; c.stroke();
      c.save(); c.translate(540, 1180); c.rotate(pr * 0.5); rect(c, -6, -10, 70, 20, STEEL, 6, 8); c.restore();
      const hx = lerp(1300, 610, eout(win(t, 30.2, 30.45))) ; line(c, [[1400, 1240], [hx, 1190 + pr * 26]], 46, '#d7709a'); line(c, [[1400, 1240], [hx + 30, 1190 + pr * 26]], 32, PINK); ell(c, hx - 10, 1182 + pr * 26, 30, 28, SKIN, 7);
      if (t > FLUSH) for (let i = 0; i < 6; i++) { const a = t * 12 + i; ell(c, 480 + Math.cos(a) * 60, 1390 + Math.sin(a) * 10, 10, 6, '#9fd3ff', 3); } if (t > FLUSH && t < FLUSH + 0.3) burst(c, 470, 1360, 120, 10, 8); c.restore(); },
    // 24 TRACKING the pipe: something is coming. dunk. dunk. DUNK
    (c, t, lt) => { const u = win(t, 31.4, 32.8), bx = lerp(500, 1700, u); let sh = 0; THUNK.forEach((k) => (sh += shakeAt(t, k, 9, 0.2))); c.save(); cam(c, bx - 60, 960, 2.2, 0.03, sh, t);
      c.fillStyle = '#9b86b8'; c.fillRect(-1500, 0, 2600, 3000); c.fillStyle = TILE; c.fillRect(1100, 0, 3000, 3000); for (let j = 0; j < 30; j++) for (let i = 0; i < 20; i++) { c.strokeStyle = GROUT; c.lineWidth = 4; c.strokeRect(1100 + i * 90, j * 90, 90, 90); } line(c, [[1100, 0], [1100, 3000]], 14, '#d8cbb0');
      line(c, [[0, 960], [2600, 960]], 30); line(c, [[0, 960], [2600, 960]], 17, STEEL); const pulse = 1 + 0.25 * Math.abs(Math.sin(t * 8)); ell(c, bx, 960, 70 * pulse, 34 * pulse, STEEL, 8); line(c, [[bx - 40, 946], [bx + 10, 940]], 6, 'rgba(255,255,255,.8)');
      for (const k of THUNK) if (t > k && t < k + 0.18) burst(c, bx, 960, 70, 8, 6); for (let i = 0; i < 3; i++) line(c, [[bx - 110 - i * 40, 920 + i * 30], [bx - 220 - i * 40, 920 + i * 30]], 6, 'rgba(255,255,255,.6)'); c.restore(); },
    // 25 MACRO shower head: its eyes go wide. It... inhales. Silence
    (c, t, lt) => { const inh = eio(win(t, INHALE - 0.1, INHALE + 0.15)); c.save(); cam(c, SX + 10, SY + 120, 3.4 + lt * 0.5, 0, 0, t); bathroom(c, t); man(c, t, { st: { eyes: 'wide', mouth: 'grin', skin: SKIN, look: [-10, -30] } }); foam(c, HX + 6, HY - 342 - 70, t, 1.1);
      if (inh < 1) spray(c, SX, SY, -0.27, 'g', t * (1 - inh * 2), 640 * (1 - inh), 0.85); sHead(c, SX, SY, 1, t, { eyes: t > 32.9 ? 'wide' : 'happy', swell: inh, look: [0, 0] }); c.restore(); },
    // 26 WIDE: LAVA. MAXIMUM. He leaves the shower. Vertically
    (c, t, lt) => { const go = Math.max(0, t - LAUNCH); c.save(); cam(c, 660, 1080, 1.4, 0.08, shakeAt(t, BLAST, 34, 0.7), t);
      showerWide(c, t, { T: 1, wide: 1.7, len: 900, flap: 1.5, man: { y: HY - go * go * 9000 - go * 800, st: { skin: HOT, eyes: 'bulge', mouth: 'scream', hL: [-110, -250], hR: [110, -250], legL: [-0.6, 0.4], legR: [0.6, -0.4] } }, over: (c2) => foam(c2, HX + 6, HY - go * go * 9000 - go * 800 - 412, t, 1.1), head: { eyes: 'narrow', look: [10, 16] } });
      for (let k = 0; k < 9; k++) { const q = ((t - BLAST) * 1.6 + k / 9) % 1; c.save(); c.globalAlpha = 0.85 * (1 - q); ell(c, 300 + hsh(k) * 760, 1400 - q * 900, 60 + q * 120, 44 + q * 80, '#fff', 5); c.restore(); }
      if (t < BLAST + 0.35) burst(c, HX, HY - 300, 360, 14, 14, '#ffd7a0'); if (go > 0) for (let i = 0; i < 6; i++) line(c, [[HX - 120 + i * 48, 1100], [HX - 120 + i * 48, 1500]], 8, 'rgba(255,255,255,.6)'); c.restore(); },
    // 27 AT THE LENS: his face. SPLAT
    (c, t, lt) => { const u = clamp((t - 34.6) / (LENS - 34.6)), hit = t > LENS, s = lerp(0.8, 4.6, Math.pow(u, 2.2)); c.save(); cam(c, 540, 960, 1, 0, shakeAt(t, LENS, 42, 0.4), t); c.fillStyle = '#d8dee6'; c.fillRect(-300, -300, 1700, 2600); speed(c, 540, 960, 32, t, 'rgba(120,130,150,.6)');
      const hs = hit ? 4.6 : lerp(1.6, 4.6, Math.pow(u, 2.2)), y = hit ? 1700 : lerp(1450, 1700, u); const h = stick(c, 540, y, hs, 0, { skin: HOT, eyes: hit ? 'dizzy' : 'bulge', mouth: hit ? 'wobble' : 'scream', sx: hit ? 1.3 : 1, sy: hit ? 0.82 : 1, hL: [-110, -250], hR: [110, -250] }, t);
      if (hit) { c.save(); c.translate(540, 760); for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + 0.2, r = 320 + hsh(i) * 480; line(c, [[Math.cos(a) * 60, Math.sin(a) * 60], [Math.cos(a + 0.1) * r * 0.5, Math.sin(a + 0.1) * r * 0.5], [Math.cos(a) * r, Math.sin(a) * r]], 9, '#fff'); } c.restore(); steamPuffs(c, 540, 700, t, 0.8, 2.2); } c.restore(); },
    // 28 HALLWAY: wrapped in a towel, steaming, one eye twitching. His sister walks in. Door: clunk
    (c, t, lt) => { const sx = lerp(1250, 470, eio(win(t, SIBIN, 36.5))), inn = t > 36.55, dc = eout(win(t, 36.55, DOOR)); c.save(); cam(c, 700, 1180, 1.42 + lt * 0.04, 0, shakeAt(t, DOOR, 10, 0.2), t); hall(c, t, { doorOpen: inn ? 1 - dc : 1 });
      const hh = 1415; const h = stick(c, 860, hh, HS, 0, { skin: HOT, red: 0, eyes: 'open', twitch: 1, mouth: 'flat', look: [-20, 0], hL: [-60, -30], hR: [60, -30] }, t); mitts(c, h, HOT); towel(c, 860, hh + 10); foam(c, 866, hh - 412, t, 0.9); steamPuffs(c, 860, hh - 440, t, 0.7, 0.8);
      if (!inn) { const ph = (t - SIBIN) * 9; sis(c, sx, hh - Math.abs(Math.sin(ph)) * 10, t, { legL: [-0.4 * Math.sin(ph), 0.1], legR: [0.4 * Math.sin(ph), -0.1], hL: [-70, -170], hR: [70, -60], look: [-20, 0] }); rect(c, sx - 140, hh - 300, 70, 110, '#6fa3d8', 6, 14); notes(c, sx - 40, hh - 500, t); }
      doorFront(c, t, inn ? 1 - dc : 1); c.restore(); },
    // 29 CU: he turns. To us. Slowly. A smirk
    (c, t, lt) => { const r = eio(win(t, TURN, TURN + 0.4)), sm = t > SMIRK; c.save(); cam(c, 870, 1010, 2.6 + lt * 0.12, 0.04, 0, t); hall(c, t, { doorOpen: 0 });
      const h = stick(c, 860, 1415, HS, 0, { skin: HOT, eyes: sm ? 'smug' : 'open', mouth: sm ? 'smirk' : 'flat', look: [lerp(-24, 0, r), 0], twitch: sm ? 0 : 1, hL: [-60, -30], hR: [60, -30], tilt: r * 0.1 }, t); mitts(c, h, HOT); towel(c, 860, 1425); foam(c, 866, 1003, t, 0.9);
      if (sm && t < SMIRK + 0.35) sparkle(c, 900, 1060, t, 1.2); c.restore(); },
    // 30 KITCHEN, LOW ANGLE: his hand on the COLD tap. Full blast
    (c, t, lt) => { const r = eout(win(t, 39.0, TAP)); c.save(); cam(c, 560, 1260, 2.1 + lt * 0.12, 0.12, shakeAt(t, TAP, 12, 0.3), t); c.fillStyle = WALL; c.fillRect(-1500, -1500, 5000, 5000); for (let j = 0; j < 8; j++) for (let i = 0; i < 12; i++) { c.strokeStyle = 'rgba(18,18,24,.1)'; c.lineWidth = 3; c.strokeRect(100 + i * 72, 900 + j * 72, 72, 72); }
      rect(c, 120, 1420, 900, 500, CAB, 8); rect(c, 90, 1390, 960, 40, TOP, 8, 8); rect(c, 300, 1388, 360, 26, '#c9d1dc', 6, 10);
      line(c, [[480, 1390], [480, 1220], [380, 1220], [380, 1260]], 26); line(c, [[480, 1390], [480, 1220], [380, 1220], [380, 1260]], 14, STEEL);
      c.save(); c.translate(560, 1330); c.rotate(lerp(0, -1.3, r)); rect(c, -10, -12, 130, 24, '#4f9fe0', 6, 10); c.restore(); ell(c, 560, 1330, 18, 18, STEEL, 6);
      const hx = 560 + Math.cos(lerp(0, -1.3, r)) * 110, hy = 1330 + Math.sin(lerp(0, -1.3, r)) * 110; line(c, [[1300, 1560], [hx + 20, hy + 6]], 26); line(c, [[1300, 1560], [hx + 20, hy + 6]], 13, HOT); ell(c, hx, hy, 30, 30, HOT, 7);
      if (t > TAP) { for (let i = 0; i < 16; i++) { const d = ((t * 2.6 + hsh(i)) % 1) * 160; line(c, [[370 + (hsh(i, 2) - 0.5) * 30, 1262 + d], [370 + (hsh(i, 2) - 0.5) * 30, 1300 + d]], 8, 'rgba(120,200,255,.9)'); } for (let i = 0; i < 6; i++) { const a = -Math.PI + 0.3 + i * 0.5; ell(c, 380 + Math.cos(a) * 80, 1395 + Math.sin(a) * 50 - Math.abs(Math.sin(t * 9 + i)) * 30, 9, 11, 'rgba(120,200,255,.9)', 3); } }
      c.restore(); },
    // 31 HALLWAY: the bathroom door rattles. Steam blasts out of the keyhole. It whistles
    (c, t, lt) => { const rt = t > RATTLE ? Math.sin(t * 70) * 6 * dec(t, RATTLE, 1) : 0, wh = t > KEYH[0] && t < KEYH[1]; c.save(); cam(c, 680, 1180, 1.4 + lt * 0.05, -0.04, shakeAt(t, RATTLE, 12, 0.3), t); hall(c, t, { doorOpen: 0 });
      const h = stick(c, 900, 1415, HS, 0, { skin: HOT, eyes: 'smug', mouth: 'smirk', look: [-24, 0], hL: [-60, -30], hR: [36, -150] }, t); mitts(c, h, HOT); towel(c, 900, 1425); glass(c, 900 + 36 * HS + 10, 1415 - 150 * HS - 20); foam(c, 906, 1003, t, 0.9);
      doorFront(c, t, 0, rt); if (t > RATTLE) { for (let k = 0; k < 7; k++) { const q = ((t - RATTLE) * 1.2 + k / 7) % 1; c.save(); c.globalAlpha = 0.85 * (1 - q); ell(c, 300 + k * 60 + q * 120, FL - 10 - q * 160, 30 + q * 50, 18 + q * 30, '#fff', 4); c.restore(); } }
      if (wh) { for (let k = 0; k < 5; k++) { const q = (t * 3 + k / 5) % 1; c.save(); c.globalAlpha = 1 - q; ell(c, 540 + q * 260, 1210 - q * 80, 14 + q * 40, 10 + q * 26, '#fff', 4); c.restore(); } } c.restore(); },
    // 32 CU: he sips. Ahh
    (c, t, lt) => { const s = eio(win(t, 41.7, SIP)) - eio(win(t, 42.35, 42.6)); c.save(); cam(c, 900, 1030, 2.6 + lt * 0.12, -0.05, 0, t); hall(c, t, { doorOpen: 0 });
      const gx = lerp(900 + 36 * HS + 10, 935, s), gy = lerp(1415 - 150 * HS - 20, 1052, s); const h = stick(c, 900, 1415, HS, 0, { skin: HOT, eyes: s > 0.5 ? 'happy' : 'smug', mouth: s > 0.5 ? 'none' : 'smirk', look: [-10, 0], hL: [-60, -30], hR: [lerp(36, 28, s), lerp(-150, -230, s)] }, t); mitts(c, h, HOT); towel(c, 900, 1425); glass(c, gx, gy, s * -0.8); foam(c, 906, 1003, t, 0.9);
      for (let k = 0; k < 4; k++) { const q = (t * 0.6 + k / 4) % 1; c.save(); c.globalAlpha = 0.5 * (1 - q); ell(c, 560 + q * 260, 1200 - q * 200, 50 + q * 60, 30 + q * 30, '#fff', 4); c.restore(); } c.restore(); },
    // 33 WIDE = frame 0: the next morning. Same knob. Same squint (loop)
    (c, t, lt) => openShot(c, t, lt),
  ];
  function hall(c, t, o = {}) { c.fillStyle = HALLW; c.fillRect(-1500, -1500, 5000, 5000); c.fillStyle = HALLW2; c.fillRect(-1500, FL - 80, 5000, 80); line(c, [[-1500, FL - 80], [3500, FL - 80]], 6); c.fillStyle = '#a28d79'; c.fillRect(-1500, FL, 5000, 1500); line(c, [[-1500, FL], [3500, FL]], 8);
    rect(c, 1080, 860, 180, 220, '#d8cbb0', 8, 6); rect(c, 1100, 880, 140, 180, '#7cc4b1', 0, 4); ell(c, 1170, 970, 40, 30, '#f2c46c', 5);
    rect(c, 300, 760, 300, FL - 760, '#2f3550', 10, 4); }
  function doorFront(c, t, open, rt = 0) { c.save(); c.translate(300 + rt, 760); if (open > 0) { c.scale(Math.max(0.12, 1 - open * 0.88), 1); } rect(c, 0, 0, 300, FL - 760, '#e3e8ee', 9, 4); rect(c, 40, 50, 220, 300, null, 6, 6); rect(c, 40, 420, 220, 360, null, 6, 6); c.restore();
    if (open < 0.5) { ell(c, 540 + rt, 1200, 18, 18, GOLD, 5); rect(c, 532 + rt, 1226, 16, 30, INK, 0, 6); } rect(c, 280, 740, 340, 26, '#d8cbb0', 7, 4); }
  function glass(c, x, y, r = 0) { c.save(); c.translate(x, y); c.rotate(r); c.beginPath(); c.moveTo(-30, -60); c.lineTo(30, -60); c.lineTo(24, 40); c.lineTo(-24, 40); c.closePath(); c.fillStyle = 'rgba(190,232,255,.5)'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); c.fillStyle = 'rgba(120,200,255,.6)'; c.fillRect(-25, -20, 50, 58); line(c, [[-16, -50], [-14, 20]], 5, 'rgba(255,255,255,.8)'); c.restore(); }
  function badge(c) { c.save(); c.font = '700 58px "Fredoka"'; const s = 'me vs the shower temperature', w = c.measureText(s).width + 80; c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.roundRect(540 - w / 2, 170, w, 96, 48); c.fill(); c.fillStyle = INK; c.textAlign = 'center'; c.fillText(s, 540, 238); c.restore(); }
  function explainer(ctx, Wc, Hc, t) { ctx.save(); ctx.scale(Wc / W, Hc / HH); let i = 0; while (i < SH.length - 1 && t >= CUT[i + 1]) i++; { const lt = t - CUT[i], z = 1.03 + 0.03 * clamp(lt / 1.6) + 0.012 * Math.sin(t * 1.3); ctx.save(); ctx.translate(540 + Math.sin(t * 0.9) * 14, 960 + Math.cos(t * 0.7) * 12); ctx.scale(z, z); ctx.rotate(Math.sin(t * 0.6) * 0.006); ctx.translate(-540, -960); SH[i](ctx, t, lt); ctx.restore(); } badge(ctx); ctx.restore(); }
  function scoreSound(k) { CUT.slice(1, -1).forEach((c) => k.play('swish', c, { gain: 0.05, minor: true })); }
  window.BEATS = SH.map((_, i) => ({ id: 'shot' + (i + 1), s: CUT[i], e: Math.min(DURATION, CUT[i + 1]) }));
  window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
  window.thumbnail = (ctx, Wc, Hc) => explainer(ctx, Wc, Hc, 6.3);
})();
