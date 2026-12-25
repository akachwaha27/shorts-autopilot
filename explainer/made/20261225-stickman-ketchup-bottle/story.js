(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2, DURATION = 45.5;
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
  function heart(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(0, 18); c.bezierCurveTo(-40, -10, -22, -42, 0, -20); c.bezierCurveTo(22, -42, 40, -10, 0, 18); c.fillStyle = '#ef6f8e'; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); c.restore(); }
  function smoke(c, x, y, t, t0, s = 1) { for (let k = 0; k < 5; k++) { const q = clamp((t - t0) * 0.9 - k * 0.1); if (q <= 0 || q >= 1) continue; c.save(); c.globalAlpha = 0.8 * (1 - q); ell(c, x + (k % 2 ? 30 : -30) * q * s, y - q * 260 * s, (26 + q * 40) * s, (20 + q * 30) * s, '#9aa0ad', 4); c.restore(); } }
  function hw(c, h) { const inv = c.getTransform().inverse(); const p = h.m.transformPoint(new DOMPoint(h.x, h.y)); const q = inv.transformPoint(p); return [q.x, q.y]; }
  const toLoc = (x, y, r, wx, wy) => { const dx = (wx - x) / HS, dy = (wy - y) / HS; return [dx * Math.cos(r) + dy * Math.sin(r), -dx * Math.sin(r) + dy * Math.cos(r)]; };
  const headW = (x, y, s, r) => [x + Math.sin(r) * 228 * s, y - Math.cos(r) * 228 * s];
  // ===================== me vs the ketchup bottle (original premise, gags and shots) =====================
  const WALLK = '#86b5a7', TILE = 'rgba(255,255,255,.22)', CABU = '#efe0c2', CTOP = '#e3bf86', CTOP2 = '#c9a26a', CFRONT = '#4f6d8f', CFRONT2 = '#45607f';
  const KET = '#d9271f', KETD = '#a11b14', BOT = '#d8352e', FRY = '#f3c24f', FRYD = '#d99a2b', PLATE = '#f6f3ec', PAN = '#3b3f4a';
  const HS = 1.5, FL = 1600, HY = 1374, CT = 1320, MX = 440, PX = 650, PY = CT - 22, BS = 0.8;
  // ---------- timeline (sound.py uses the same times) ----------
  const CUT = [0, 1.4, 2.5, 3.5, 5.0, 6.6, 7.8, 9.6, 10.6, 11.8, 13.0, 14.4, 15.6, 16.8, 18.2, 19.4, 20.6, 22.6, 23.8, 25.0, 26.6, 27.6, 29.4, 30.4, 31.6, 33.0, 35.0, 36.4, 37.4, 39.0, 40.0, 41.6, 43.0, 44.2, 45.51];
  const NARROW = 1.8, SHAKES = [3.65, 3.9, 4.15, 4.4, 4.65], DRIP = [5.15, 5.85], SLURP = 6.0, GLARE = 7.1, SLAPS = [8.15, 8.75], WIND = 9.9, BIGSLAP = 10.15, PFFT = 10.75, LAUGHB = 12.0,
    FORKOUT = 13.25, IDEA1 = 13.6, POKES = [14.75, 15.1], CHOMP = 15.75, TUG = [16.9, 17.6], FREE = 17.6, GONE = 17.85, CRASH = 18.0, POPUP = 18.45, IDEA2 = 19.65, GRAB2 = 20.1,
    SPIN = [20.7, 22.5], STOP = 22.7, HIC = 23.15, PLIP = 23.45, BSET = 24.0, KNUX = [24.35, 24.6], HUG = 25.1, BALL = [25.3, 26.4], LIFT = 26.05, CAPPOP = 27.0,
    RIDE = [27.6, 29.4], LENS = [29.4, 30.4], BLAND = 30.75, HLAND = 30.95, CAPLAND = 31.25, SCREW = 31.4, HEADUP = 32.0, PATS = [33.35, 33.75, 34.15], BURP = 34.55,
    WORM = [35.1, 35.9], DROPF = 36.0, DROPL = 36.65, TROPHY = 37.55, SETDN = 38.2, CRUNCH = 39.3, HOP = 40.15, FLIP = 40.4, GLUG = [40.6, 41.45], TURN = 41.75, TWITCH = 42.2, WAH = 41.95,
    IDEA3 = 43.15, SQZ = 43.45, DIP = 43.9, SUCK = [44.3, 44.95], FLIPUP = 45.0;
  // ---------- props ----------
  // a face for props: eyes + mouth, always drawn upright
  function face(c, x, y, r, t, o = {}) { c.save(); c.translate(x, y); c.rotate(o.tilt || 0); const s = r / 100, e = o.eyes || 'open', [lx, ly] = o.look || [0, 0], R = r * 0.21, bl = e === 'open' && (t * 0.9 + 0.5) % 2.9 < 0.1;
    const tr = e === 'bulge' ? Math.sin(t * 70) * 2 : 0;
    for (const u of [-1, 1]) { const ex = u * r * 0.27 + tr, ey = -r * 0.12;
      if (e === 'shut' || bl || (e === 'wink' && u > 0)) line(c, [[ex - R * 0.8, ey + 2], [ex, ey + R * 0.4], [ex + R * 0.8, ey + 2]], 7 * s);
      else if (e === 'happy') line(c, [[ex - R * 0.8, ey + R * 0.3], [ex, ey - R * 0.4], [ex + R * 0.8, ey + R * 0.3]], 7 * s);
      else if (e === 'dizzy') { c.save(); c.translate(ex, ey); c.rotate(t * 9 * u); line(c, [[-R * 0.6, -R * 0.6], [R * 0.6, R * 0.6]], 7 * s); line(c, [[R * 0.6, -R * 0.6], [-R * 0.6, R * 0.6]], 7 * s); c.restore(); }
      else { const RR = e === 'wide' ? R * 1.3 : e === 'bulge' ? R * 1.6 : R, ry = e === 'narrow' ? RR * 0.55 : RR * 1.1; ell(c, ex, ey, RR, ry, '#fff', 6 * s); ell(c, ex + lx * s * 0.5, ey + ly * s * 0.5, R * 0.4, Math.min(R * 0.4, ry * 0.7), INK, 0);
        if (e === 'narrow' || e === 'angry') line(c, [[ex - R * 1.1 * u, ey - R * 1.15], [ex + R * 1.0 * u, ey - R * 0.55]], 8 * s);
        if (e === 'worried') line(c, [[ex + R * 1.1 * u, ey - R * 1.5], [ex - R * 0.9 * u, ey - R * 1.9]], 7 * s);
        if (e === 'smug' && u > 0) line(c, [[ex - R, ey - R * 1.35], [ex + R, ey - R * 1.6]], 7 * s); } }
    const m = o.mouth || 'smirk', my = r * 0.3; c.fillStyle = '#5a2a30';
    if (m === 'laugh') { const k = Math.abs(Math.sin(t * 22)); c.beginPath(); c.moveTo(-r * 0.26, my - 6 * s); c.quadraticCurveTo(0, my + (16 + k * 20) * s, r * 0.26, my - 6 * s); c.closePath(); c.fill(); c.strokeStyle = INK; c.lineWidth = 6 * s; c.stroke(); }
    else if (m === 'grin') { c.beginPath(); c.moveTo(-r * 0.28, my - 8 * s); c.quadraticCurveTo(0, my + 34 * s, r * 0.28, my - 8 * s); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6 * s; c.stroke(); }
    else if (m === 'o') ell(c, 0, my + 4 * s, 13 * s, 16 * s, '#5a2a30', 6 * s);
    else if (m === 'grit') { rect(c, -r * 0.24, my - 12 * s, r * 0.48, 26 * s, '#fff', 5 * s, 6 * s); line(c, [[-r * 0.24, my + s], [r * 0.24, my + s]], 3 * s); }
    else if (m === 'puff') { ell(c, -r * 0.34, my, r * 0.16, r * 0.13, '#ef7a6e', 0); ell(c, r * 0.34, my, r * 0.16, r * 0.13, '#ef7a6e', 0); line(c, [[-r * 0.1, my], [r * 0.1, my]], 7 * s); }
    else if (m === 'tongue') { ell(c, 0, my, r * 0.16, r * 0.1, '#5a2a30', 6 * s); c.save(); c.beginPath(); c.ellipse(0, my + r * 0.12, r * 0.11, r * 0.13 + Math.sin(t * 60) * r * 0.02, 0, 0, TAU); c.fillStyle = '#ef7a8e'; c.fill(); c.strokeStyle = INK; c.lineWidth = 5 * s; c.stroke(); c.restore(); }
    else if (m === 'chomp') { rect(c, -r * 0.28, my - 14 * s, r * 0.56, 30 * s, '#fff', 5 * s, 6 * s); for (let i = 1; i < 4; i++) line(c, [[-r * 0.28 + i * r * 0.14, my - 14 * s], [-r * 0.28 + i * r * 0.14, my + 16 * s]], 3 * s); line(c, [[-r * 0.28, my + s], [r * 0.28, my + s]], 3 * s); }
    else if (m === 'sad') line(c, [[-r * 0.18, my + 8 * s], [0, my - 4 * s], [r * 0.18, my + 8 * s]], 7 * s);
    else { c.beginPath(); c.moveTo(-r * 0.2, my); c.quadraticCurveTo(r * 0.05, my + 14 * s, r * 0.24, my - 10 * s); c.strokeStyle = INK; c.lineWidth = 7 * s; c.stroke(); }
    c.restore(); }
  // the squeeze bottle: grip at (x,y); local up = cap. o.puff widens it, o.thin = empty and skinny, o.nocap
  const nozzleW = (x, y, rot, s) => [x + 162 * s * Math.sin(rot), y - 162 * s * Math.cos(rot)];
  const centerW = (x, y, rot, s) => [x - 15 * s * Math.sin(rot), y + 15 * s * Math.cos(rot)];
  function capP(c, x, y, rot, s) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rect(c, -30, -18, 60, 30, '#f2efe6', 6, 5); poly(c, [[-13, -18], [0, -42], [13, -18]], '#f2efe6', 6); c.restore(); }
  function bottle(c, x, y, rot, t, o = {}) { const s = o.s || BS, pf = o.puff || 1, th = o.thin ? 0.55 : 1, sq = o.sq || 1;
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * pf * th * sq, s / sq);
    c.beginPath(); c.moveTo(-30, -112); c.lineTo(30, -112); c.quadraticCurveTo(58, -100, 58, -70); c.lineTo(58, 90); c.quadraticCurveTo(58, 112, 36, 112); c.lineTo(-36, 112); c.quadraticCurveTo(-58, 112, -58, 90); c.lineTo(-58, -70); c.quadraticCurveTo(-58, -100, -30, -112); c.closePath();
    c.fillStyle = BOT; c.fill(); c.strokeStyle = INK; c.lineWidth = 8 / (s * pf * th); c.stroke();
    c.save(); c.globalAlpha = 0.35; rect(c, -44, -70, 14, 140, '#fff', 0, 7); c.restore();
    rect(c, -58, 64, 116, 22, '#f2efe6', 0, 0); line(c, [[-58, 64], [58, 64]], 4); line(c, [[-58, 86], [58, 86]], 4); ell(c, 0, 75, 9, 7, KET, 3); line(c, [[0, 68], [3, 64]], 3, '#3a8a3a');
    c.restore();
    if (!o.nocap) capP(c, x + Math.sin(rot) * 124 * s, y - Math.cos(rot) * 124 * s, rot, s);
    else { const [nx, ny] = [x + Math.sin(rot) * 112 * s, y - Math.cos(rot) * 112 * s]; ell(c, nx, ny, 22 * s, 9 * s, '#5a1a14', 5, rot); }
    if (o.face !== false) { const [cx, cy] = centerW(x, y, rot, s); face(c, cx, cy, 100 * s * Math.min(pf, 2.2) * (o.thin ? 0.75 : 1), t, o); } }
  function fries(c, x, y, t, o = {}) { const jig = o.jig || 0;
    for (let i = 0; i < 15; i++) { const a = (hsh(i, 1) - 0.5) * 1.3 + (i % 2 ? 0.2 : -0.2), fx = x + (hsh(i, 2) - 0.5) * 220, fy = y - 18 - hsh(i, 3) * 40 + Math.sin(t * 40 + i) * jig, L = 70 + hsh(i, 4) * 40;
      c.save(); c.translate(fx, fy); c.rotate(a); rect(c, -9, -L, 18, L, i % 3 ? FRY : FRYD, 4, 3); c.restore(); } }
  function plate(c, x, y, t, o = {}) { ell(c, x, y + 6, 170, 38, 'rgba(0,0,0,.15)', 0); ell(c, x, y, 165, 36, PLATE, 6); ell(c, x, y - 2, 120, 24, null, 3); if (!o.buried) { fries(c, x, y, t, o); if (o.steam) steam(c, x, y - 120, t, 0.55); } }
  function mountain(c, x, y, h, t, o = {}) { if (h < 0.02) return; const w = 175 * Math.min(1, h * 1.6), top = y - 210 * h;
    c.beginPath(); c.moveTo(x - w, y + 8); for (let k = 0; k <= 10; k++) { const u = k / 10, bx = x - w + u * 2 * w, by = lerp(y, top, Math.sin(u * Math.PI)) + Math.sin(u * 17 + t * 3) * 10 * h; c.lineTo(bx, by); } c.lineTo(x + w, y + 8); c.closePath();
    c.fillStyle = KET; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); c.save(); c.globalAlpha = 0.45; ell(c, x - w * 0.35, lerp(y, top, 0.7), 28 * h + 4, 14 * h + 3, '#fff', 0, -0.5); c.restore();
    if (o.fry != null) { const fy = top + 30 - o.fry * 120; if (o.fry > 0) { c.save(); c.translate(x + 30, fy); c.rotate(0.25 + Math.sin(t * 9) * 0.25); rect(c, -9, -70, 18, 90, FRY, 4, 3); c.restore(); } } }
  const drip = (c, x, y, len) => { if (len <= 0.5) return; c.beginPath(); c.moveTo(x - 12, y); c.quadraticCurveTo(x - 14, y + len * 0.6, x, y + len); c.quadraticCurveTo(x + 14, y + len * 0.6, x + 12, y); c.closePath(); c.fillStyle = KET; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); ell(c, x - 4, y + len * 0.6, 3, 5, 'rgba(255,255,255,.6)', 0); };
  const dropK = (c, x, y, r = 14) => { c.beginPath(); c.moveTo(x, y - r * 1.6); c.quadraticCurveTo(x + r * 1.1, y - r * 0.2, x, y + r); c.quadraticCurveTo(x - r * 1.1, y - r * 0.2, x, y - r * 1.6); c.closePath(); c.fillStyle = KET; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); };
  function fork(c, x, y, rot, s, o = {}) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rect(c, -9, 0, 18, 150, '#c9ccd4', 5, 8); rect(c, -24, -20, 48, 26, '#c9ccd4', 5, 6);
    for (let i = 0; i < 4; i++) { const tx = -18 + i * 12; if (o.bent) { c.beginPath(); for (let k = 0; k <= 24; k++) { const a = k * 0.55, r = 4 + k * 0.6; c.lineTo(tx + Math.cos(a + i) * r, -24 - k * 2.4 + Math.sin(a + i) * r); } c.strokeStyle = INK; c.lineWidth = 9; c.stroke(); c.strokeStyle = '#c9ccd4'; c.lineWidth = 4; c.stroke(); }
      else { const L = o.short ? 20 : 70; line(c, [[tx, -20], [tx, -20 - L]], 10); line(c, [[tx, -20], [tx, -20 - L]], 4, '#c9ccd4'); } } c.restore(); }
  function pans(c, t) { line(c, [[620, 700], [1060, 700]], 9); for (const [k, px] of [[0, 720], [1, 900]]) { const sw = 0.5 * dec(t, CRASH, 3) * Math.sin((t - CRASH) * 14 + k) + 0.4 * dec(t, HLAND, 3) * Math.sin((t - HLAND) * 13 + k) + Math.sin(t * 1.3 + k) * 0.02;
      c.save(); c.translate(px, 700); c.rotate(sw); line(c, [[0, 0], [0, 40]], 6); rect(c, -10, 30, 20, 90, PAN, 5, 6); ell(c, 0, 200, 80 + k * 14, 80 + k * 14, PAN, 7); ell(c, 0, 200, 58 + k * 12, 58 + k * 12, '#4a4f5c', 0); c.restore(); } }
  function kitchen(c, t) {
    c.fillStyle = WALLK; c.fillRect(-1500, -1500, 5000, 5000);
    for (let i = -14; i < 30; i++) line(c, [[i * 90, 560], [i * 90, CT]], 3, TILE); for (let j = 0; j < 10; j++) line(c, [[-1500, 560 + j * 90], [3500, 560 + j * 90]], 3, TILE);
    rect(c, -200, 250, 1480, 240, CABU, 8, 6); for (let i = 0; i < 5; i++) { line(c, [[100 + i * 280, 250], [100 + i * 280, 490]], 6); rect(c, 60 + i * 280, 440, 60, 12, '#9a8a70', 3, 5); }
    rect(c, 110, 560, 320, 330, '#bfe3f0', 9, 8); c.save(); c.beginPath(); c.rect(114, 564, 312, 322); c.clip(); ell(c, 360, 650, 46, 46, '#ffe08a', 0); for (let i = 0; i < 3; i++) { const cx = ((i * 140 + t * 18) % 460) + 60; ell(c, cx, 720 + i * 40, 50, 18, '#fff', 0); } c.restore();
    line(c, [[270, 560], [270, 890]], 8); line(c, [[110, 725], [430, 725]], 8); rect(c, 90, 890, 360, 20, '#d8cbb0', 6, 4);
    pans(c, t); }
  function counter(c) { poly(c, [[-1500, CT - 50], [3500, CT - 50], [3500, CT], [-1500, CT]], CTOP, 7); line(c, [[-1500, CT - 50], [3500, CT - 50]], 7); c.fillStyle = CFRONT; c.fillRect(-1500, CT + 3, 5000, 2000); line(c, [[-1500, CT], [3500, CT]], 9);
    for (let i = -3; i < 8; i++) { rect(c, 20 + i * 300, CT + 50, 270, 520, CFRONT2, 6, 8); rect(c, 135 + i * 300, CT + 90, 40, 12, '#c9ccd4', 4, 5); } }
  function guy(c, t, x, o = {}) { const y = (o.y ?? HY) + (o.dy || 0), rot = o.rot || 0; const h = stick(c, x, y, HS, rot, o, t); return { h, x, y, rot }; }
  const HOLD = { hR: [110, -200], hL: [-50, -38] };
  const grip = (hx, hy, rot, s = BS) => [hx + 95 * s * Math.sin(rot), hy - 95 * s * Math.cos(rot)];
  // standard frame: kitchen, him behind the counter, plate, the bottle in his right hand (upside down)
  function std(c, t, o = {}) { kitchen(c, t); const r = guy(c, t, MX, Object.assign({ eyes: 'smug', mouth: 'smirk', look: [14, 10] }, HOLD, o.st || {})); counter(c);
    if (o.plate !== false) plate(c, PX, PY, t, Object.assign({ steam: 1 }, o.pl || {}));
    let hx = 0, hy = 0; if (o.bottle !== false) { [hx, hy] = o.held === false ? [o.bx, o.by] : hw(c, r.h[1]); const br = o.brot ?? Math.PI; if (o.held !== false) [hx, hy] = grip(hx, hy, br); hx += o.bdx || 0; hy += o.bdy || 0;
      if (o.pre) o.pre(hx, hy, br); bottle(c, hx, hy, br, t, Object.assign({ eyes: 'smug', mouth: 'smirk', look: [-20, -10] }, o.b || {})); }
    if (o.post) o.post(hx, hy, r); mitts(c, r.h); return { r, hx, hy }; }
  const badgeStr = 'me vs the ketchup bottle';
  const openShot = (c, t, lt) => { const nw = t > 0.6 && t < 1.4; c.save(); cam(c, 560, 1110, 2.05 + lt * 0.04, 0, 0, t); std(c, t, { bdy: Math.sin(t * 3) * 3, b: { tilt: Math.sin(t * 2.6) * 0.05, eyes: nw ? 'narrow' : 'smug', look: nw ? [-24, -6] : [-20, -10], mouth: nw ? 'grin' : 'smirk' } }); c.restore(); };
  const SH = [
    // 1 WIDE frame 0: him, the bottle upside down over a plate of hot fries, both smug
    (c, t, lt) => openShot(c, t, lt),
    // 2 MACRO the bottle: its eyes slide to the lens and narrow
    (c, t, lt) => { c.save(); cam(c, 600, 1150, 3.6 + lt * 0.25, -0.05, 0, t); std(c, t, { st: { eyes: 'open', mouth: 'flat' }, b: { eyes: t > NARROW ? 'narrow' : 'smug', look: t > NARROW ? [4, 4] : [-20, -8], mouth: t > NARROW + 0.2 ? 'grin' : 'smirk' } }); c.restore(); },
    // 3 MACRO his eyes: squint, determined
    (c, t, lt) => { c.save(); cam(c, MX + 10, 1030, 3.2 + lt * 0.2, 0.06, 0, t); std(c, t, { st: { eyes: 'squint', mouth: 'grit', look: [18, 10] } }); c.restore(); },
    // 4 MED: shake shake shake. Nothing
    (c, t, lt) => { let sy = 0; for (const s0 of SHAKES) sy += 46 * Math.sin(clamp((t - s0 + 0.12) / 0.25) * Math.PI); c.save(); cam(c, 560, 1170, 2.0 + lt * 0.1, 0, Math.abs(sy) * 0.08, t);
      std(c, t, { st: { eyes: 'angry', mouth: 'grit', hR: [110, -200 + sy / HS * 0.9] }, b: { eyes: t > 4.7 ? 'smug' : 'shut', mouth: t > 4.7 ? 'smirk' : 'grit', sq: 1 + sy * 0.002 }, pl: { jig: 0 },
        post: (hx, hy) => { if (t > 3.6 && t < 4.8) for (let i = 0; i < 3; i++) line(c, [[hx + 90, hy - 80 + i * 60], [hx + 140, hy - 80 + i * 60 + (sy > 0 ? 20 : -20)]], 6, '#fff'); } }); c.restore(); },
    // 5 MACRO the nozzle: a drip bulges out... and slurps back in
    (c, t, lt) => { const g = t < SLURP ? eio(win(t, DRIP[0], DRIP[1])) : 1 - eout(win(t, SLURP, SLURP + 0.12)); c.save(); cam(c, 610, 1300, 3.4 + lt * 0.2, 0.04, shakeAt(t, SLURP, 5, 0.15), t);
      std(c, t, { st: { eyes: 'wide', mouth: 'o' }, b: { eyes: t > SLURP ? 'happy' : 'open', mouth: t > SLURP ? 'grin' : 'puff', look: [0, 20] }, pre: () => {}, post: (hx, hy) => { const [nx, ny] = nozzleW(hx, hy, Math.PI, BS); drip(c, nx, ny - 4, 8 + g * 38); if (t > SLURP && t < SLURP + 0.3) for (let i = -1; i <= 1; i++) line(c, [[nx + i * 30, ny + 40], [nx + i * 18, ny + 10]], 5, '#fff'); } }); c.restore(); },
    // 6 CU him: flat stare... angry brows
    (c, t, lt) => { c.save(); cam(c, MX + 40, 1060, 2.6 + lt * 0.15, -0.03, 0, t); std(c, t, { st: { eyes: t > GLARE ? 'angry' : 'open', mouth: t > GLARE ? 'grit' : 'flat', look: [24, 14] }, b: { eyes: 'smug', mouth: 'smirk' } }); c.restore(); },
    // 7 LOW ANGLE: slap the bottom, slap. The bottle holds its breath
    (c, t, lt) => { let ly = -160, puff = 1; for (const s0 of SLAPS) { const k = clamp((t - s0 + 0.18) / 0.18); ly = t < s0 ? lerp(-240, -160, ein(k)) : ly; puff += 0.12 * dec(t, s0, 5); } c.save(); cam(c, 560, 1120, 2.05 + lt * 0.1, 0.1, shakeAt(t, SLAPS[0], 8, 0.15) + shakeAt(t, SLAPS[1], 8, 0.15), t);
      const sl = SLAPS.some((s0) => t > s0 - 0.18 && t < s0 + 0.05); std(c, t, { st: { eyes: 'angry', mouth: 'grit', look: [20, -10], hL: sl ? [100, -250] : [60, -300] }, b: { eyes: 'shut', mouth: 'puff', puff } }); c.restore(); },
    // 8 DUTCH CU: the big wind-up... SLAP. Cheeks bulge
    (c, t, lt) => { const w = t < BIGSLAP ? eout(win(t, 9.6, WIND + 0.2)) : 0, hit = t > BIGSLAP; c.save(); cam(c, 560, 1100, 2.5 + lt * 0.15, -0.16, shakeAt(t, BIGSLAP, 14, 0.25), t);
      std(c, t, { st: { eyes: 'angry', mouth: 'grit', look: [20, -20], hL: hit ? [100, -255] : [lerp(40, -40, w), lerp(-260, -380, w)] }, b: { eyes: hit ? 'bulge' : 'shut', mouth: 'puff', puff: hit ? 1.25 + 0.05 * Math.sin(t * 40) : 1.1 } }); if (hit && t < BIGSLAP + 0.25) burst(c, 600, 1060, 60, 8, 6); c.restore(); },
    // 9 CU his face: PFFFT, a raspberry of air right in his face. Squash
    (c, t, lt) => { const p = t > PFFT, k = p ? dec(t, PFFT, 3) : 0; c.save(); cam(c, 520, 1060, 2.4 + lt * 0.1, 0.05, p ? Math.sin(t * 60) * 6 * k : 0, t);
      std(c, t, { st: { eyes: p ? 'shut' : 'wide', mouth: p ? 'wobble' : 'o', look: [20, 0], tilt: -0.25 * k, sx: 1 - 0.12 * k, hL: [-60, -100] }, brot: Math.PI * 0.35, bdx: 0, b: { eyes: 'happy', mouth: p ? 'tongue' : 'puff', puff: p ? 1 - 0.1 * (1 - k) : 1.25 },
        post: (hx, hy) => { if (p) { const [nx, ny] = nozzleW(hx, hy, Math.PI * 0.35, BS); for (let i = 0; i < 5; i++) { const q = ((t - PFFT) * 3 + i * 0.2) % 1; line(c, [[nx - 30 - q * 120, ny - 40 + i * 20 - 40], [nx - 80 - q * 140, ny - 50 + i * 20 - 40]], 6, 'rgba(255,255,255,.85)'); } } } }); c.restore(); },
    // 10 CU the bottle laughing; he wipes his face behind
    (c, t, lt) => { c.save(); cam(c, 580, 1130, 2.7 + lt * 0.12, -0.04, t > LAUGHB ? Math.sin(t * 50) * 2 : 0, t); std(c, t, { st: { eyes: 'shut', mouth: 'frown', hL: [-10, -200 + Math.sin(t * 14) * 30] }, bdy: t > LAUGHB ? Math.sin(t * 30) * 5 : 0, b: { eyes: t > LAUGHB ? 'happy' : 'smug', mouth: t > LAUGHB ? 'laugh' : 'smirk' } }); c.restore(); },
    // 11 MED: a fork appears. Idea
    (c, t, lt) => { const f = eout(win(t, FORKOUT - 0.15, FORKOUT + 0.15)); c.save(); cam(c, 520, 1140, 2.0 + lt * 0.1, 0, 0, t);
      std(c, t, { st: { eyes: t > IDEA1 ? 'smug' : 'squint', mouth: t > IDEA1 ? 'grin' : 'flat', look: [-20, -10], hL: [lerp(-40, -90, f), lerp(-60, -240, f)] }, b: { eyes: t > IDEA1 ? 'worried' : 'smug', mouth: t > IDEA1 ? 'o' : 'smirk', look: [-30, -20] },
        post: (hx, hy, r) => { const [fx, fy] = hw(c, r.h[0]); fork(c, fx, fy, 0, 1.1); if (t > IDEA1) sparkle(c, fx - 70, fy - 130, t, 1.3); } }); c.restore(); },
    // 12 MACRO the nozzle: poke, poke. The bottle's eyes cross
    (c, t, lt) => { let pk = 0; for (const p0 of POKES) pk = Math.max(pk, Math.sin(clamp((t - p0 + 0.12) / 0.24) * Math.PI)); c.save(); cam(c, 640, 1290, 3.2 + lt * 0.2, 0.06, shakeAt(t, POKES[0], 4, 0.12) + shakeAt(t, POKES[1], 4, 0.12), t);
      std(c, t, { st: { eyes: 'squint', mouth: 'grit', hL: [-50, -38] }, b: { eyes: pk > 0.5 ? 'shut' : 'open', mouth: pk > 0.5 ? 'grit' : 'o', look: [0, 26] },
        post: (hx, hy) => { const [nx, ny] = nozzleW(hx, hy, Math.PI, BS); const d = 90 - pk * 50, ox = nx - 0.56 * d, oy = ny + 0.82 * d; fork(c, ox, oy, 0.6, 1.0); ell(c, ox - 0.56 * 150, oy + 0.82 * 150, 15 * HS, 15 * HS, SKIN, 7); } }); c.restore(); },
    // 13 CU: CHOMP. The cap bites the fork. Grrr
    (c, t, lt) => { const ch = t > CHOMP; c.save(); cam(c, 640, 1240, 2.6 + lt * 0.15, -0.08, shakeAt(t, CHOMP, 12, 0.2) + (ch ? Math.sin(t * 50) * 2 : 0), t);
      std(c, t, { st: { eyes: ch ? 'wide' : 'smug', mouth: ch ? 'o' : 'smirk', hL: [-50, -38] }, b: { eyes: ch ? 'angry' : 'narrow', mouth: ch ? 'chomp' : 'grin', look: [0, 20] },
        post: (hx, hy) => { const [nx, ny] = nozzleW(hx, hy, Math.PI, BS); const d = ch ? 40 : 70, ox = nx - 0.56 * d, oy = ny + 0.82 * d; fork(c, ox, oy, 0.6, 1.0); ell(c, ox - 0.56 * 150, oy + 0.82 * 150, 15 * HS, 15 * HS, SKIN, 7); if (ch && t < CHOMP + 0.25) burst(c, nx, ny, 40, 8, 5); } }); c.restore(); },
    // 14 WIDE: tug of war over the fork... it comes free and he flies back behind the counter. CRASH
    (c, t, lt) => { const u = win(t, TUG[0], TUG[1]), fr = t > FREE, j = fr ? 0 : Math.sin(t * 40) * 5 * u, back = fr ? ein(win(t, FREE, GONE)) : 0; c.save(); cam(c, 520 - back * 80, 1130, 1.85 + lt * 0.04, 0, shakeAt(t, CRASH, 18, 0.35) + j * 0.5, t);
      kitchen(c, t); let rf = null; if (t < GONE + 0.05) { const x = MX - 40 * u - back * 260; rf = guy(c, t, x, { dy: back * 420, rot: -0.35 * u - back * 1.2, legL: [-0.15 - back * 1.5, 0.3], legR: [0.15 - back * 1.2, -0.2], eyes: fr ? 'wide' : 'bulge', mouth: fr ? 'o' : 'grit', look: [26, 0], hR: [150, -60], hL: [130, -70] }); }
      counter(c); plate(c, PX, PY, t, { steam: 1 }); const bx = 760 + j, by = CT - 50 - 110 * BS; bottle(c, bx, by, 0, t, { eyes: fr ? 'happy' : 'angry', mouth: fr ? 'laugh' : 'chomp', sq: 1 + 0.08 * u });
      if (rf && !fr) { const [hx, hy] = hw(c, rf.h[1]); line(c, [[hx, hy], [bx - 40, by - 120 * BS]], 12, '#c9ccd4'); } if (rf) { if (fr) { const [hx, hy] = hw(c, rf.h[1]); fork(c, hx, hy, -1.3, 1.0, { bent: 1 }); } mitts(c, rf.h); }
      if (t > CRASH && t < CRASH + 0.35) { burst(c, MX - 200, CT - 40, 80, 9, 8); for (let i = 0; i < 3; i++) stars(c, MX - 220, CT - 160, t + i, 90); } c.restore(); },
    // 15 MED: he pops up from behind the counter with a curly fork. boing
    (c, t, lt) => { const q = t - POPUP, up = t < POPUP ? 0 : 1, sy = up ? 1 + Math.sin(q * 25) * 0.3 * Math.exp(-q * 5) : 1; c.save(); cam(c, 560, 1150, 1.9 + lt * 0.08, 0.04, shakeAt(t, POPUP, 8, 0.2), t);
      kitchen(c, t); const r = guy(c, t, MX, { dy: up ? -30 * Math.exp(-q * 6) : 420, sy, sx: 1 / Math.sqrt(sy), eyes: 'dizzy', mouth: 'wobble', hR: [90, -170], hL: [-80, -60] }); counter(c); plate(c, PX, PY, t, { steam: 1 });
      bottle(c, 760, CT - 50 - 110 * BS, 0, t, { eyes: 'happy', mouth: 'laugh' }); if (up) { const [hx, hy] = hw(c, r.h[1]); fork(c, hx, hy, 0.2, 1.1, { bent: 1 }); stars(c, MX, 830, t, 110); } mitts(c, r.h); c.restore(); },
    // 16 CU: idea. He grabs the bottle with both hands
    (c, t, lt) => { const g = t > GRAB2; c.save(); cam(c, 620, 1120, 2.0 + lt * 0.12, -0.05, 0, t); kitchen(c, t);
      const r = guy(c, t, MX, { eyes: t > IDEA2 ? 'happy' : 'squint', mouth: t > IDEA2 ? 'grin' : 'flat', look: [24, 10], hR: g ? [110, -200] : [80, -40], hL: g ? [70, -205] : [-80, -60] }); counter(c); plate(c, PX, PY, t, { steam: 1 });
      if (g) { const [hx, hy] = hw(c, r.h[1]); bottle(c, hx, hy + 76, Math.PI, t, { eyes: 'worried', mouth: 'o', look: [-20, -10] }); } else bottle(c, 760, CT - 50 - 110 * BS, 0, t, { eyes: t > IDEA2 ? 'worried' : 'smug', mouth: t > IDEA2 ? 'o' : 'smirk', look: [-30, -10] });
      if (t > IDEA2 && t < GRAB2 + 0.3) sparkle(c, MX - 160, 870, t, 1.4); mitts(c, r.h); c.restore(); },
    // 17 WIDE: the windmill. Faster and faster, his arm stretches like rubber
    (c, t, lt) => { const q = t - SPIN[0], ph = 2.2 + q * q * 7 + q * 4, L = 1 + 0.6 * win(t, SPIN[0], SPIN[1]), R = 150 * L; c.save(); cam(c, 500, 1040, 1.6 + lt * 0.04, 0, Math.sin(t * 50) * 3, t); kitchen(c, t);
      const sh = [MX + 20, HY - 186]; const tx = Math.cos(ph) * R, ty = Math.sin(ph) * R; const r = guy(c, t, MX, { eyes: 'happy', mouth: 'grin', look: [Math.cos(ph) * 20, Math.sin(ph) * 20], arm: [70 * L, 66 * L], hR: [tx / HS + 10, -123 + ty / HS], hL: [-60, -100] });
      counter(c); plate(c, PX, PY, t, { steam: 1 }); const [hx, hy] = hw(c, r.h[1]); bottle(c, hx, hy, ph + Math.PI / 2, t, { eyes: 'dizzy', mouth: 'o' });
      for (let i = 0; i < 3; i++) { c.save(); c.beginPath(); c.arc(sh[0], sh[1], R * HS * 0.9 + 40 + i * 30, ph - 1.6 - i * 0.3, ph - 0.3); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 10 - i * 2; c.stroke(); c.restore(); } mitts(c, r.h); c.restore(); },
    // 18 OVERHEAD POV down on the plate: he aims... the bottle hiccups ONE bubble. plip
    (c, t, lt) => { c.save(); cam(c, 650, 1240, 2.6 + lt * 0.15, 0.12, shakeAt(t, HIC, 6, 0.15), t);
      std(c, t, { st: { eyes: 'squint', mouth: 'grit', look: [20, 30] }, b: { eyes: t < HIC ? 'dizzy' : 'open', mouth: t > HIC ? 'o' : 'grit', sq: 1 + 0.1 * dec(t, HIC, 8) },
        post: (hx, hy) => { const [nx, ny] = nozzleW(hx, hy, Math.PI, BS); if (t > HIC && t < PLIP) { const k = win(t, HIC, PLIP); ell(c, nx, ny + 20 + k * 40, 16 + k * 18, 16 + k * 18, 'rgba(255,255,255,.8)', 5); } if (t > PLIP && t < PLIP + 0.35) burst(c, nx, ny + 70, 24, 8, 5); } }); c.restore(); },
    // 19 LOW ANGLE HERO: he slams it upright on the counter. Knuckles crack. The bottle sweats
    (c, t, lt) => { const set = t > BSET; c.save(); cam(c, 600, 1080, 1.9 + lt * 0.1, -0.12, shakeAt(t, BSET, 10, 0.2), t); kitchen(c, t);
      const kn = KNUX.some((k) => t > k - 0.1 && t < k + 0.12); const r = guy(c, t, MX, { eyes: 'angry', mouth: 'grit', look: [24, 10], hR: set ? (kn ? [30, -190] : [60, -150]) : [120, -100], hL: set ? (kn ? [10, -195] : [-40, -150]) : [-60, -100] }); counter(c); plate(c, PX, PY, t, { steam: 1 });
      const by = set ? CT - 50 - 110 * BS : CT - 260; bottle(c, set ? 760 : 700, by, set ? 0 : Math.PI * 0.4, t, { eyes: set ? 'worried' : 'open', mouth: 'o', look: [-30, -10], sq: set ? 1 + 0.15 * dec(t, BSET, 8) : 1 }); if (set) { const [cx, cy] = centerW(760, by, 0, BS); for (let i = 0; i < 2; i++) { const q = (t * 1.4 + i * 0.5) % 1; dropK(c, cx + (i ? 70 : -70), cy - 50 + q * 80, 9); } }
      if (kn) burst(c, MX + 40, 1080, 30, 6, 4); mitts(c, r.h); c.restore(); },
    // 20 MED: BEAR HUG. Squeeze... the bottle balloons up and lifts him off the floor
    (c, t, lt) => { const g = eio(win(t, BALL[0], BALL[1])), lift = ein(win(t, LIFT, 26.6)), s = lerp(BS, 1.75, g), x = 700; c.save(); cam(c, 640, 1060 - lift * 160, 1.55 + lt * 0.05, 0, Math.sin(t * 40) * 3 * g, t); kitchen(c, t);
      const by = CT - 50 - 110 * s - lift * 320; const [cx, cy] = centerW(x, by, 0, s); const kick = Math.sin(t * 18) * 0.5 * lift;
      const r = guy(c, t, x - 90 - 60 * g, { dy: -lift * 320, rot: 0.15, eyes: g > 0.6 ? 'bulge' : 'angry', mouth: 'grit', legL: [-0.3 + kick, 0.4], legR: [0.3 - kick, 0.3], hR: toLoc(x - 90 - 60 * g, HY - lift * 320, 0.15, cx + 30, cy - 10), hL: toLoc(x - 90 - 60 * g, HY - lift * 320, 0.15, cx + 10, cy + 40) });
      counter(c); plate(c, PX - 120, PY, t, { steam: 1 }); bottle(c, x, by, 0, t, { s, puff: 1 + 0.25 * g, eyes: g > 0.5 ? 'bulge' : 'worried', mouth: g > 0.3 ? 'puff' : 'o', look: [-20, -10] }); mitts(c, r.h); if (g > 0.2) strain(c, cx, cy, t, 150 * s); c.restore(); },
    // 21 MACRO the cap: eyes bulge... silence... POP, the cap flies at the lens
    (c, t, lt) => { const pop = t > CAPPOP, s = 1.75; c.save(); cam(c, 700, 700, 1.35 + lt * 0.1, 0.05, pop ? shakeAt(t, CAPPOP, 16, 0.3) : Math.sin(t * 60) * 3, t); kitchen(c, t); counter(c);
      const by = 900; bottle(c, 700, by, 0, t, { s, puff: 1.25 + 0.02 * Math.sin(t * 30), nocap: pop, eyes: 'bulge', mouth: pop ? 'o' : 'puff' });
      if (pop) { const q = clamp((t - CAPPOP) / 0.5); capP(c, 700 + q * 160, by - 124 * s - q * 700, q * 8, s * (1 + q * 0.8)); for (let i = 0; i < 6; i++) { const a = -1.57 + (i - 2.5) * 0.3; line(c, [[700 + Math.cos(a) * 140, by - 200 * s + Math.sin(a) * 140], [700 + Math.cos(a) * 260, by - 200 * s + Math.sin(a) * 260]], 8, '#fff'); } } c.restore(); },
    // 22 WIDE: PFFFRRRT. It rockets round the kitchen, deflating, him riding it like a rodeo bull
    (c, t, lt) => { const u = win(t, RIDE[0], RIDE[1]), rx = 540 + 360 * Math.sin(u * TAU * 1.25), ry = 900 + 260 * Math.sin(u * TAU * 2.1 + 0.6); c.save(); cam(c, lerp(560, rx, 0.75), lerp(980, ry, 0.75) + 60, 1.55, 0, Math.sin(t * 50) * 4, t); kitchen(c, t); counter(c); plate(c, PX, PY, t, {}); rider(c, t, u, 1); c.restore(); },
    // 23 AT THE LENS: they zoom right at us... and swerve past
    (c, t, lt) => { const u = win(t, LENS[0], LENS[1]); c.save(); c.fillStyle = WALLK; c.fillRect(-100, -100, 1300, 2200); speed(c, 540, 960, 30, t, 'rgba(255,255,255,.5)');
      const z = lerp(1.3, 5.0, Math.pow(u, 1.5)), x = 540 + Math.sin(u * 2.6) * 120 + Math.pow(u, 3) * 1300, y = 1000 - u * 100; c.translate(x, y); c.scale(z, z); rideSprite(c, t, 1.25, Math.sin(t * 30) * 0.15, 'scream'); c.restore(); },
    // 24 WIDE: crash landing. The bottle lands upright by the plate, he face-plants on the counter, the cap drops and screws itself on
    (c, t, lt) => { c.save(); cam(c, 600, 1120, 1.45 + lt * 0.05, 0, shakeAt(t, BLAND, 10, 0.2) + shakeAt(t, HLAND, 18, 0.3), t); kitchen(c, t);
      const fy = t < HLAND ? lerp(-900, 0, ein(win(t, 30.5, HLAND))) : 0; const r = guy(c, t, MX, { dy: 240 + fy, eyes: 'dizzy', mouth: 'wobble', tilt: 0.25, armL: [-2.3, 0.4], armR: [2.3, -0.4] }); counter(c); plate(c, PX, PY, t, {});
      const bx = 820, s = BS, byE = CT - 50 - 110 * s, by = t < BLAND ? lerp(300, byE, ein(win(t, 30.4, BLAND))) : byE - Math.abs(Math.sin((t - BLAND) * 12)) * 30 * dec(t, BLAND, 6);
      bottle(c, bx, by, 0, t, { nocap: t < CAPLAND, eyes: t > SCREW ? 'smug' : 'dizzy', mouth: t > SCREW ? 'smirk' : 'o' });
      if (t < CAPLAND) capP(c, bx, lerp(-200, by - 124 * s, ein(win(t, 30.7, CAPLAND))), (t - 30) * 8, s); else if (t < SCREW + 0.1) { c.save(); c.translate(bx, by - 124 * s); for (let k = 0; k < 2; k++) { c.beginPath(); c.arc(0, 0, 50, -2.4 + k * Math.PI + t * 10, -1.4 + k * Math.PI + t * 10); c.strokeStyle = '#fff'; c.lineWidth = 6; c.stroke(); } c.restore(); }
      if (t > HLAND && t < HLAND + 0.35) burst(c, MX, CT - 80, 100, 9, 8); c.restore(); },
    // 25 CU: face on the counter. He lifts his head, dizzy. The bottle smirks
    (c, t, lt) => { const up = eout(win(t, HEADUP, HEADUP + 0.5)); c.save(); cam(c, 560, 1150, 2.3 + lt * 0.12, 0.04, 0, t); kitchen(c, t); const r = guy(c, t, MX, { dy: 240 - up * 140, eyes: up > 0.5 ? 'dizzy' : 'shut', mouth: 'wobble', tilt: 0.25 * (1 - up), armL: [-2.3, 0.4], armR: [2.3, -0.4] }); counter(c); plate(c, PX, PY, t, {});
      bottle(c, 820, CT - 50 - 110 * BS, 0, t, { eyes: 'smug', mouth: 'smirk', look: [-30, 0] }); if (up > 0.3) stars(c, MX, 900 + (1 - up) * 140, t, 120); c.restore(); },
    // 26 MED tender: he cradles it like a baby and pats its back. pat pat pat. A tiny burp
    (c, t, lt) => { let pt = 0; for (const p0 of PATS) pt = Math.max(pt, Math.sin(clamp((t - p0 + 0.1) / 0.2) * Math.PI)); c.save(); cam(c, 560, 1120, 2.05 + lt * 0.1, 0.03, 0, t);
      std(c, t, { st: { eyes: 'happy', mouth: 'smirk', look: [20, 10], hR: [110, -150], hL: [70, -215 + pt * 30], tilt: Math.sin(t * 2.4) * 0.1 }, brot: Math.PI * 0.85, b: { eyes: t > BURP ? 'happy' : 'shut', mouth: t > BURP ? 'o' : 'smirk', sq: 1 + 0.06 * pt + 0.1 * dec(t, BURP, 8) },
        post: (hx, hy) => { if (t > BURP && t < BURP + 0.4) { const [nx, ny] = nozzleW(hx, hy, Math.PI * 0.85, BS); ell(c, nx + 20, ny + 20, 14, 14, 'rgba(255,255,255,.7)', 4); } for (let k = 0; k < 2; k++) { const q = ((t - 33) * 0.6 + k / 2) % 1; c.save(); c.globalAlpha = Math.sin(q * Math.PI) * 0.8; heart(c, MX - 140 + k * 60, 900 - q * 120, 0.8); c.restore(); } } }); c.restore(); },
    // 27 MACRO the nozzle: a slow ketchup worm curls out... ONE perfect drop forms and falls
    (c, t, lt) => { const w = eio(win(t, WORM[0], WORM[1])); c.save(); cam(c, 610, 1290, 3.4 + lt * 0.2, -0.04, 0, t);
      std(c, t, { st: { eyes: 'wide', mouth: 'o', look: [10, 30] }, b: { eyes: 'shut', mouth: 'puff' }, post: (hx, hy) => { const [nx, ny] = nozzleW(hx, hy, Math.PI, BS); if (t < DROPF) drip(c, nx, ny - 4, 10 + w * 50); else { const q = clamp((t - DROPF) / 0.45); drip(c, nx, ny - 4, 10 * (1 - q)); c.save(); c.globalAlpha = 1 - clamp((q - 0.3) / 0.35); dropK(c, nx, ny + 12 + q * 14, 15); c.restore(); } } }); c.restore(); },
    // 28 MACRO: the drop lands perfectly on ONE fry. Sparkle
    (c, t, lt) => { const l = t > DROPL; c.save(); cam(c, PX, PY - 60, 4.0 + lt * 0.3, 0.05, shakeAt(t, DROPL, 3, 0.1), t); std(c, t, { bottle: false, pl: { steam: 0 } });
      const fx = PX + 10, fy = PY - 110; if (!l) dropK(c, fx, lerp(fy - 260, fy - 10, clamp((t - 36.4) / (DROPL - 36.4))), 15); else { dropK(c, fx, fy - 4, 13); sparkle(c, fx + 60, fy - 60, t, 1.2); sparkle(c, fx - 60, fy - 40, t + 1, 0.9); } c.restore(); },
    // 29 WIDE: FALSE VICTORY. He lifts the fry like a trophy. Tears of joy. Sets the bottle down
    (c, t, lt) => { const tr = eout(win(t, TROPHY - 0.15, TROPHY + 0.2)), dn = t > SETDN; c.save(); cam(c, 540, 1080, 1.75 + lt * 0.04, 0, 0, t); kitchen(c, t);
      const g = c.createRadialGradient(MX, 900, 40, MX, 900, 620); g.addColorStop(0, 'rgba(255,240,180,.35)'); g.addColorStop(1, 'rgba(255,240,180,0)'); c.fillStyle = g; c.fillRect(MX - 700, 300, 1400, 1300);
      const r = guy(c, t, MX, { eyes: 'happy', mouth: 'grin', tear: 1, look: [0, -20], hL: [lerp(-60, -40, tr), lerp(-100, -330, tr)], hR: dn ? [140, -60] : [110, -200] }); counter(c); plate(c, PX, PY, t, { steam: 1 });
      if (dn) bottle(c, 800, CT - 50 - 110 * BS + -40 * (1 - eout(win(t, SETDN, SETDN + 0.15))), 0, t, { eyes: 'shut', mouth: 'smirk' }); else { const [hx, hy] = hw(c, r.h[1]); bottle(c, hx, hy + 76, Math.PI, t, { eyes: 'shut', mouth: 'smirk' }); }
      const [fx, fy] = hw(c, r.h[0]); c.save(); c.translate(fx, fy); c.rotate(0.1); c.scale(1.6, 1.6); rect(c, -9, -100, 18, 100, FRY, 4, 3); dropK(c, 0, -96, 11); c.restore(); if (tr > 0.5) { sparkle(c, fx + 70, fy - 160, t, 1.8); sparkle(c, fx - 50, fy - 120, t + 1, 1.0); for (let k = 0; k < 3; k++) { const q = ((t - TROPHY) * 0.7 + k / 3) % 1; c.save(); c.globalAlpha = Math.sin(q * Math.PI); heart(c, MX - 160 + k * 90, 850 - q * 200, 1.0); c.restore(); } }
      mitts(c, r.h); c.restore(); },
    // 30 CU: crunch. Bliss. Over his shoulder the bottle opens one eye
    (c, t, lt) => { const cr = t > CRUNCH; c.save(); cam(c, 560, 1060, 2.3 + lt * 0.12, -0.04, shakeAt(t, CRUNCH, 4, 0.12), t); kitchen(c, t); const r = guy(c, t, MX, { eyes: 'shut', mouth: cr ? 'wobble' : 'o', tilt: cr ? 0.12 : 0, hL: cr ? [-40, -150] : [-10, -250], hR: [140, -60] }); counter(c); plate(c, PX, PY, t, { steam: 1 });
      bottle(c, 800, CT - 50 - 110 * BS, 0, t, { eyes: t > 39.6 ? 'narrow' : 'shut', mouth: t > 39.6 ? 'grin' : 'smirk', look: [-30, -10] });
      if (!cr) { const [fx, fy] = hw(c, r.h[0]); c.save(); c.translate(fx, fy); rect(c, -9, -100, 18, 100, FRY, 4, 3); dropK(c, 0, -96, 11); c.restore(); } else { for (let k = 0; k < 4; k++) ell(c, MX + 40 + hsh(k) * 80, 1090 + ((t - CRUNCH) * 300 + k * 40) % 200, 5, 4, FRY, 2); for (let k = 0; k < 2; k++) { const q = ((t - CRUNCH) * 0.8 + k / 2) % 1; c.save(); c.globalAlpha = Math.sin(q * Math.PI); heart(c, MX - 150 + k * 60, 860 - q * 120, 0.8); c.restore(); } }
      mitts(c, r.h); c.restore(); },
    // 31 MED: the bottle hops, flips itself upside down over the plate... GLUG GLUG BLOORP. A ketchup mountain. One fry waves, sinks
    (c, t, lt) => { const hop = win(t, HOP, FLIP + 0.15), gl = win(t, GLUG[0], GLUG[1]); c.save(); cam(c, PX + 60, 1180, 2.0 + lt * 0.1, 0.05, gl > 0 && gl < 1 ? Math.sin(t * 40) * 3 : 0, t); kitchen(c, t); counter(c);
      plate(c, PX, PY, t, { buried: gl > 0.35 }); mountain(c, PX, PY, gl, t, { fry: gl > 0.5 ? 1 - clamp((t - 41.0) / 0.5) : null });
      const bx = lerp(800, PX, eio(hop)), rot = lerp(0, Math.PI, eio(win(t, FLIP - 0.1, FLIP + 0.15))), byU = CT - 50 - 110 * BS, byD = PY - 240 - 162 * BS + 120 * BS, by = lerp(byU, byD, eio(hop)) - Math.sin(hop * Math.PI) * 200;
      bottle(c, bx + (gl > 0 && gl < 1 ? Math.sin(t * 30) * 4 : 0), by, rot, t, { eyes: gl > 0 ? 'happy' : 'narrow', mouth: gl > 0 ? 'laugh' : 'grin', thin: false, sq: gl > 0 ? 1 - 0.15 * gl : 1 });
      if (gl > 0 && gl < 1) { const [nx, ny] = nozzleW(bx, by, Math.PI, BS); c.save(); c.fillStyle = KET; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.roundRect(nx - 20, ny - 6, 40, PY - 200 * gl - ny + 20, 18); c.fill(); c.stroke(); c.restore(); } c.restore(); },
    // 32 WIDE: he turns. Sees it. Deadpan. Eye twitch
    (c, t, lt) => { const tn = t > TURN; c.save(); cam(c, 560, 1120, 1.5 + lt * 0.04, 0, 0, t); kitchen(c, t); const r = guy(c, t, MX, { eyes: tn ? 'open' : 'happy', mouth: tn ? 'flat' : 'grin', look: tn ? [24, 20] : [0, 0], twitch: t > TWITCH ? 1 : 0, armL: [-0.2, -0.05], armR: [0.2, 0.05] }); counter(c);
      plate(c, PX, PY, t, { buried: 1 }); mountain(c, PX, PY, 1, t); bottle(c, PX, PY - 240 - 162 * BS + 120 * BS - 60, Math.PI, t, { thin: true, eyes: 'happy', mouth: 'smirk' }); mitts(c, r.h); c.restore(); },
    // 33 CU: idea. He squeezes the empty bottle flat... and dips the nozzle into the mountain
    (c, t, lt) => { const dp = eio(win(t, DIP - 0.3, DIP + 0.1)), sq = t > SQZ ? 1 : 0; c.save(); cam(c, 600, 1150, 2.1 + lt * 0.1, -0.04, 0, t); kitchen(c, t);
      const r = guy(c, t, MX, { eyes: t > IDEA3 ? 'smug' : 'open', mouth: t > IDEA3 ? 'smirk' : 'flat', look: [20, 30], hR: [110, lerp(-215, -165, dp)], hL: sq ? [100, -150] : [-60, -100] }); counter(c); plate(c, PX, PY, t, { buried: 1 }); mountain(c, PX, PY, 1, t);
      const [hx, hy] = hw(c, r.h[1]); bottle(c, hx + 10, hy + 76, Math.PI, t, { thin: true, sq: sq ? 0.7 : 1, eyes: sq ? 'bulge' : 'worried', mouth: 'o' }); if (t > IDEA3 && t < SQZ + 0.2) sparkle(c, MX - 160, 860, t, 1.3); mitts(c, r.h); c.restore(); },
    // 34 WIDE = frame 0 (loop): he lets go: SHLOOORP, the whole mountain sucks back in. Full, smug. Upside down over the fries again
    (c, t, lt) => { const s = eio(win(t, SUCK[0], SUCK[1])), up = eout(win(t, FLIPUP - 0.15, FLIPUP + 0.2)); if (up >= 1) return openShot(c, t, lt + 1.2); c.save(); cam(c, 560, 1110, 2.05 + lt * 0.04, 0, s > 0 && s < 1 ? Math.sin(t * 40) * 2 : 0, t); kitchen(c, t);
      const r = guy(c, t, MX, Object.assign({}, HOLD, { eyes: s > 0.9 ? 'smug' : 'wide', mouth: s > 0.9 ? 'smirk' : 'o', look: [14, 10], hR: [110, lerp(-165, -200, up)] })); counter(c); plate(c, PX, PY, t, { buried: s < 0.6, steam: s > 0.9 ? 1 : 0 }); mountain(c, PX, PY, 1 - s, t);
      const [hx, hy] = hw(c, r.h[1]); bottle(c, hx + 10 * (1 - up), hy + 76, Math.PI, t, { thin: s < 0.5, puff: s > 0.5 ? 1 + 0.15 * Math.sin(clamp((s - 0.5) * 2) * Math.PI) : 1, eyes: s > 0.9 ? 'smug' : 'shut', mouth: s > 0.9 ? 'smirk' : 'o', look: [-20, -10] });
      if (s > 0 && s < 1) { const [nx, ny] = nozzleW(hx + 10 * (1 - up), hy + 76, Math.PI, BS); c.save(); c.fillStyle = KET; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.roundRect(nx - 16, ny - 4, 32, Math.max(10, PY - 210 * (1 - s) - ny), 16); c.fill(); c.stroke(); c.restore(); } mitts(c, r.h); c.restore(); },
  ];
  // him riding the deflating bottle like a rodeo bull (sprite at origin)
  function rideSprite(c, t, s, wob, mouth) { c.save(); c.rotate(wob); bottle(c, 0, 0, -Math.PI / 2, t, { s: s * 0.8, puff: 1.1, nocap: true, eyes: 'happy', mouth: 'laugh', face: true });
    const h = stick(c, -10, -60 * s, HS * 0.62 * s / 1.0, -0.15, { legL: [1.2, 0.3], legR: [1.6, 0.1], eyes: 'fear', mouth: mouth || 'scream', look: [-20, 0], hR: [-30, 20], hL: [-60, -230 + Math.sin(t * 30) * 20] }, t); mitts(c, h);
    for (let i = 0; i < 5; i++) { const q = (t * 4 + i * 0.2) % 1; c.save(); c.globalAlpha = 1 - q; ell(c, -110 * s - 40 - q * 260, Math.sin(i * 2.3 + t * 9) * 30 * q, 16 + q * 30, 12 + q * 24, '#fff', 4); c.restore(); } c.restore(); }
  function rider(c, t, u, s) { const x = 540 + 360 * Math.sin(u * TAU * 1.25), y = 900 + 260 * Math.sin(u * TAU * 2.1 + 0.6), dx = Math.cos(u * TAU * 1.25), sz = lerp(2.0, 1.4, u);
    for (let i = 0; i < 12; i++) { const uu = u - i * 0.012; if (uu < 0) break; const px = 540 + 360 * Math.sin(uu * TAU * 1.25), py = 900 + 260 * Math.sin(uu * TAU * 2.1 + 0.6); c.save(); c.globalAlpha = 0.5 * (1 - i / 12); ell(c, px, py, 18 - i, 18 - i, '#fff', 0); c.restore(); }
    c.save(); c.translate(x, y); c.scale(dx < 0 ? -1 : 1, 1); rideSprite(c, t, sz, Math.sin(t * 25) * 0.2); c.restore(); }
  function badge(c) { c.save(); c.font = '700 58px "Fredoka"'; const s = badgeStr, w = c.measureText(s).width + 80; c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.roundRect(540 - w / 2, 170, w, 96, 48); c.fill(); c.fillStyle = INK; c.textAlign = 'center'; c.fillText(s, 540, 238); c.restore(); }
  function explainer(ctx, Wc, Hc, t) { ctx.save(); ctx.scale(Wc / W, Hc / HH); let i = 0; while (i < SH.length - 1 && t >= CUT[i + 1]) i++; { const lt = t - CUT[i], z = 1.03 + 0.03 * clamp(lt / 1.6) + 0.012 * Math.sin(t * 1.3); ctx.save(); ctx.translate(540 + Math.sin(t * 0.9) * 14, 960 + Math.cos(t * 0.7) * 12); ctx.scale(z, z); ctx.rotate(Math.sin(t * 0.6) * 0.006); ctx.translate(-540, -960); SH[i](ctx, t, lt); ctx.restore(); } badge(ctx); ctx.restore(); }
  function scoreSound(k) { CUT.slice(1, -1).forEach((c) => k.play('swish', c, { gain: 0.05, minor: true })); }
  window.BEATS = SH.map((_, i) => ({ id: 'shot' + (i + 1), s: CUT[i], e: Math.min(DURATION, CUT[i + 1]) }));
  window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
  window.thumbnail = (ctx, Wc, Hc) => explainer(ctx, Wc, Hc, 28.4);
})();
