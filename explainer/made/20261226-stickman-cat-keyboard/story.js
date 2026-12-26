(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2, DURATION = 46.0;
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
  // ===================== me vs my cat when i work (original premise, gags and shots) =====================
  const WALLC = '#6f8f9a', WALLC2 = '#62818c', FLOORC = '#5c4a46', WOOD = '#c99a64', WOODD = '#8a5f3c', SILVER = '#cfd4dc', SCR = '#eaf4ff', CHAIR = '#3b4252';
  const OR = '#e8924a', ORD = '#b8662a', CRM = '#f6e3c4', PINK = '#f0a0a8', BOXC = '#c8975b', BOXD = '#a7773f', LASER = '#ff2a2a';
  const HS = 1.5, MX = 440, HY = 1360, DT = 1300, DB = 1250, FLY = 1480, CS = 0.8, CATX = 820, CATY = 1272, KBX = 615, KBY = 1278;
  // ---------- timeline (sound.py uses the same times) ----------
  const CUT = [0, 1.4, 2.5, 3.5, 5.6, 6.6, 7.6, 9.4, 10.4, 11.4, 12.4, 13.4, 14.8, 16.0, 17.0, 19.0, 20.2, 22.2, 23.2, 24.2, 25.6, 26.6, 28.0, 29.0, 30.2, 31.8, 33.0, 34.4, 35.6, 37.2, 38.4, 40.2, 41.4, 43.0, 44.6, 46.01];
  const NARROW0 = 0.6, NARROW = 1.8, GLANCE = 3.0, STEPS = [3.7, 4.0, 4.3, 4.6], FLOP = 5.0, ERR = 5.95, TWITCH1 = 7.0,
    LIFT = [7.85, 8.75], POP1 = 8.8, SETF = 9.65, DUST = 9.95, LOOKDN = 10.9, TIK1 = 11.55, MEW1 = 12.6, BLINK = 12.85,
    BOXOUT = 13.65, BOXSH = [14.0, 14.3], PERK = 14.35, LEAPIN = 15.15, INBOX = 15.45, FLAPS = 15.7, FIST = 16.3,
    BOXUP = 17.25, PATTER = [17.45, 18.2], BOXHOP = 18.3, BOXLAND = 18.7, LCLICK = 19.3, POPHEAD = 19.7, CHASE = [20.2, 22.2], SKID = [20.85, 21.55],
    DOTFACE = 22.45, WIGGLE = 22.75, POUNCE = [23.2, 24.2], FACEHIT = 24.3, TIP = 24.6, CRASH = 24.95, CATLAND = 25.25, PRESS = 25.9, CHIME = 26.1,
    POPUP2 = 28.2, DIVE = [29.0, 29.85], DLAND = 29.9, LOVE = 30.45, CATSUP = 30.95, STAR = 32.2, ENDCALL = 32.8, TIE = 33.25, FAST = [33.4, 34.4],
    NARROW2 = 34.9, CLIMB = 35.85, FLOPHIM = 36.45, TWITCH2 = 37.5, LP2 = 38.0, SNAP = 38.6, CHASE2 = [38.85, 39.75], BONK = 39.8, LENS2 = [40.2, 40.9], SPLAT = 40.9, SLIDE = [41.0, 41.4],
    PURR = 41.75, YAWN = 43.1, TIEOFF = 43.6, CATHOP = 44.15, HIMSIT = 44.35;
  // ---------- the cat ----------
  function catHead(c, hx, hy, r, t, o = {}) { const e = o.eyes || 'open', [lx, ly] = o.look || [0, 0], bl = e === 'open' && (t * 0.83 + 0.61) % 3.1 < 0.09;
    for (const u of [-1, 1]) { c.beginPath(); c.moveTo(hx + u * r * 0.25, hy - r * 0.8); c.lineTo(hx + u * r * 0.82, hy - r * 1.32 - (o.perk ? r * 0.18 : 0)); c.lineTo(hx + u * r * 0.92, hy - r * 0.35); c.closePath(); c.fillStyle = OR; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.lineJoin = 'round'; c.stroke();
      c.beginPath(); c.moveTo(hx + u * r * 0.42, hy - r * 0.78); c.lineTo(hx + u * r * 0.78, hy - r * 1.12 - (o.perk ? r * 0.16 : 0)); c.lineTo(hx + u * r * 0.82, hy - r * 0.55); c.closePath(); c.fillStyle = PINK; c.fill(); }
    ell(c, hx, hy, r, r * 0.9, OR, 7);
    for (let k = -1; k <= 1; k++) line(c, [[hx + k * r * 0.2, hy - r * 0.86], [hx + k * r * 0.16, hy - r * 0.6]], 5, ORD);
    ell(c, hx, hy + r * 0.42, r * 0.42, r * 0.3, CRM, 0);
    for (const u of [-1, 1]) { const ex = hx + u * r * 0.38, ey = hy - r * 0.08, rx = r * 0.21, ry = r * (e === 'wide' || e === 'hunt' ? 0.3 : 0.25);
      if (e === 'shut' || bl) line(c, [[ex - rx, ey], [ex, ey + r * 0.08], [ex + rx, ey]], 6);
      else if (e === 'happy') line(c, [[ex - rx, ey + r * 0.06], [ex, ey - r * 0.1], [ex + rx, ey + r * 0.06]], 6);
      else if (e === 'dizzy') { c.save(); c.translate(ex, ey); c.rotate(t * 9 * u); line(c, [[-rx * 0.7, -rx * 0.7], [rx * 0.7, rx * 0.7]], 6); line(c, [[rx * 0.7, -rx * 0.7], [-rx * 0.7, rx * 0.7]], 6); c.restore(); }
      else { ell(c, ex, ey, rx, ry, '#f4e36a', 5); const big = e === 'hunt' ? 0.85 : e === 'wide' ? 0.5 : 0.22; ell(c, ex + lx * r * 0.004, ey + ly * r * 0.004, rx * big, ry * (e === 'hunt' ? 0.85 : 0.8), INK, 0);
        if (e === 'hunt') ell(c, ex - rx * 0.3, ey - ry * 0.35, rx * 0.22, rx * 0.22, '#fff', 0);
        const lid = e === 'narrow' || e === 'smug' ? 0.5 : (o.twitch && u > 0 ? 0.25 + 0.25 * Math.abs(Math.sin(t * 38)) : 0);
        if (lid > 0) { c.save(); c.beginPath(); c.ellipse(ex, ey, rx + 3, ry + 3, 0, 0, TAU); c.clip(); c.fillStyle = OR; c.fillRect(ex - rx - 5, ey - ry - 5, rx * 2 + 10, (ry * 2 + 10) * lid); c.restore(); line(c, [[ex - rx - 2, ey - ry + (ry * 2) * lid], [ex + rx + 2, ey - ry + (ry * 2) * lid - (e === 'narrow' ? u * 6 : 0)]], 6); } } }
    poly(c, [[hx - r * 0.1, hy + r * 0.16], [hx + r * 0.1, hy + r * 0.16], [hx, hy + r * 0.28]], PINK, 4);
    const m = o.mouth || 'w', my = hy + r * 0.32;
    if (m === 'o') ell(c, hx, my + r * 0.12, r * 0.1, r * 0.12, '#5a2a30', 5);
    else if (m === 'yawn') { ell(c, hx, my + r * 0.18, r * 0.2, r * 0.24, '#5a2a30', 5); ell(c, hx, my + r * 0.3, r * 0.1, r * 0.07, '#ef7a8e', 0); }
    else if (m === 'grin') { c.beginPath(); c.moveTo(hx - r * 0.3, my); c.quadraticCurveTo(hx, my + r * 0.34, hx + r * 0.3, my); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); }
    else if (m === 'smirk') { c.beginPath(); c.moveTo(hx - r * 0.16, my + r * 0.08); c.quadraticCurveTo(hx + r * 0.08, my + r * 0.16, hx + r * 0.24, my - r * 0.04); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); }
    else { for (const u of [-1, 1]) { c.beginPath(); c.arc(hx + u * r * 0.1, my, r * 0.1, 0, Math.PI); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); } }
    for (const u of [-1, 1]) for (let k = -1; k <= 1; k++) line(c, [[hx + u * r * 0.48, hy + r * 0.3 + k * r * 0.08], [hx + u * r * 1.05, hy + r * 0.22 + k * r * 0.16]], 3);
  }
  const tie = (c, x, y, s) => { poly(c, [[x - 10 * s, y], [x + 10 * s, y], [x + 6 * s, y + 12 * s], [x - 6 * s, y + 12 * s]], '#d23b3b', 4); poly(c, [[x - 6 * s, y + 12 * s], [x + 6 * s, y + 12 * s], [x + 12 * s, y + 52 * s], [x, y + 64 * s], [x - 12 * s, y + 52 * s]], '#d23b3b', 4); };
  // ground point (x,y); faces right; o.flip=-1 faces left. poses: sit, loaf, walk, crouch, leap, stretch(o.H), type(sits upright in a chair, paws forward)
  function cat(c, x, y, s, t, o = {}) { const p = o.pose || 'sit', f = o.flip || 1, br = Math.sin(t * 2.6) * 2;
    c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s * f, s * (o.sy || 1));
    const tailW = (x0, y0, len, up) => { const sw = Math.sin(t * (o.fast ? 9 : 3)) * 0.5; c.beginPath(); c.moveTo(x0, y0); c.bezierCurveTo(x0 - len * 0.6, y0 - up * 0.2, x0 - len * (0.9 + sw * 0.3), y0 - up * 0.8, x0 - len * (0.5 + sw), y0 - up); c.strokeStyle = INK; c.lineWidth = 26; c.lineCap = 'round'; c.stroke(); c.strokeStyle = OR; c.lineWidth = 15; c.stroke(); };
    const leg = (x0, y0, x1, y1) => { line(c, [[x0, y0], [x1, y1]], 26); line(c, [[x0, y0], [x1, y1]], 14, OR); ell(c, x1, y1, 17, 11, CRM, 5); };
    let hx = 0, hy = 0, hr = 58;
    if (p === 'sit' || p === 'type') { tailW(-45, -15, 95, 120); ell(c, 0, -72 - br, 64, 74 + br, OR, 7); for (let k = 0; k < 3; k++) line(c, [[-50 + k * 8, -110 + k * 26], [-30 + k * 8, -100 + k * 26]], 6, ORD); ell(c, 18, -78, 30, 44, CRM, 0);
      if (p === 'type') { const a = Math.abs(Math.sin(t * 34)) * 14, b = Math.abs(Math.cos(t * 34)) * 14; leg(20, -90, 95, -110 + a); leg(5, -95, 80, -118 + b); } else { ell(c, -8, -4, 18, 12, CRM, 5); ell(c, 30, -4, 18, 12, CRM, 5); }
      hx = 10; hy = -178 - br; if (o.tie) tie(c, 18, -128, 1); }
    else if (p === 'loaf') { tailW(-80, -10, 70, 30); ell(c, 0, -46 - br * 0.5, 98, 50 + br * 0.5, OR, 7); for (let k = 0; k < 3; k++) line(c, [[-40 + k * 26, -92], [-46 + k * 26, -66]], 6, ORD); ell(c, 70, -6, 18, 10, CRM, 5); ell(c, 40, -4, 18, 10, CRM, 5); hx = 62; hy = -96 - br * 0.5; hr = 54; }
    else if (p === 'walk') { const ph = (o.ph ?? t * 9); tailW(-80, -105, 60, 120); leg(-55, -80, -55 + Math.sin(ph) * 26, 0); leg(55, -80, 55 + Math.sin(ph + Math.PI) * 26, 0); ell(c, 0, -100, 92, 46, OR, 7); leg(-40, -80, -40 + Math.sin(ph + Math.PI) * 26, 0); leg(70, -80, 70 + Math.sin(ph) * 26, 0);
      for (let k = 0; k < 3; k++) line(c, [[-40 + k * 26, -144], [-46 + k * 26, -120]], 6, ORD); hx = 95; hy = -150; hr = 55; }
    else if (p === 'crouch') { const wg = Math.sin(t * 30) * 8 * (o.wiggle || 0); tailW(-85, -70 + wg, 60, 40); ell(c, -10 + wg * 0.3, -50, 90, 42, OR, 7); ell(c, 50, -8, 18, 10, CRM, 5); ell(c, 80, -8, 18, 10, CRM, 5); hx = 80; hy = -62; hr = 52; }
    else if (p === 'leap') { tailW(-100, -60, 70, -10); leg(60, -70, 150, -100); leg(50, -60, 140, -40); leg(-60, -55, -150, -20); leg(-60, -60, -150, -80); ell(c, 0, -60, 110, 42, OR, 7); hx = 120; hy = -80; hr = 55; }
    else if (p === 'stretch') { const H = o.H || 160; tailW(-40, -20, 80, 60); c.beginPath(); c.roundRect(-58, -H - 40, 116, H + 40, 54); c.fillStyle = OR; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); for (let k = 0; k < 4; k++) line(c, [[-50, -H * (k + 1) / 5 - 20], [-30, -H * (k + 1) / 5 - 10]], 6, ORD); ell(c, -22, -4, 18, 11, CRM, 5); ell(c, 22, -4, 18, 11, CRM, 5); hx = 0; hy = -H - 70; }
    if (!o.noHead) { c.save(); if (f < 0) { c.translate(hx, 0); c.scale(-1, 1); c.translate(-hx, 0); } catHead(c, hx, hy, hr, t, o); c.restore(); }
    c.restore(); return [x + hx * s * f, y + hy * s]; }
  // ---------- props ----------
  function laptopP(c, t, o = {}) { const x0 = 505, x1 = 735, sq = o.sq || 0;
    // lid (screen faces us: cartoon cheat), hinge on the back edge
    c.save(); c.translate(0, sq * 60); poly(c, [[x0 + 8, 1264], [x1 - 8, 1264], [x1 + 6, 1078 + sq * 120], [x0 - 6, 1078 + sq * 120]], '#9aa2ae', 7);
    poly(c, [[x0 + 22, 1252], [x1 - 22, 1252], [x1 - 9, 1092 + sq * 110], [x0 + 9, 1092 + sq * 110]], o.dark ? '#26304a' : SCR, 4);
    const m = o.mode || 'doc', L = (k) => [x0 + 34 + k * 0.5, 1110 + k * 24];
    c.save(); c.beginPath(); c.rect(x0 + 10, 1092, x1 - x0 - 20, 160); c.clip();
    if (m === 'doc') for (let k = 0; k < 6; k++) { const w = k === 5 ? 40 + (t * 120 % 110) : 150 - (k % 3) * 22; rect(c, L(k)[0], L(k)[1], w, 9, '#9fb3c8', 0, 4); }
    else if (m === 'garbage') { const n = clamp((t - FLOP) * 6, 0, 6); for (let k = 0; k < n; k++) rect(c, L(k)[0], L(k)[1], 170, 9, '#4a5a70', 0, 2); if (t > ERR) { rect(c, x0 + 60, 1130, 110, 70, '#fff', 4, 6); ell(c, x0 + 85, 1165, 14, 14, '#e04848', 0); } }
    else if (m === 'call') { rect(c, x0 + 22, 1094, 186, 70, '#c8d6a0', 0, 0); for (let k = 0; k < 4; k++) rect(c, x0 + 22 + (k % 2) * 93, 1166 + ((k / 2) | 0) * 43, 92, 42, ['#e7c9a9', '#b7cbe0', '#d6b3d0', '#f2d39b'][k], 0, 0); }
    else if (m === 'cat') { rect(c, x0 + 22, 1094, 186, 158, '#c8d6a0', 0, 0); }
    c.restore(); c.restore();
    // base + keyboard
    poly(c, [[x0 - 14, 1296], [x1 + 14, 1296], [x1 - 4, 1266], [x0 + 4, 1266]], SILVER, 6);
    for (let r = 0; r < 2; r++) for (let k = 0; k < 9; k++) { const kx = x0 + 18 + k * 24 + r * 6, ky = 1272 + r * 11, dn = o.typing && Math.sin(t * 31 + k * 2.1 + r) > 0.6 ? 2 : 0; rect(c, kx, ky + dn, 18, 7, '#7d8592', 0, 2); }
  }
  function chair(c, x, y, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); rect(c, -150, -230, 40, 250, CHAIR, 7, 14); rect(c, -150, 10, 190, 34, CHAIR, 7, 12); line(c, [[-50, 44], [-50, 110]], 14); line(c, [[-50, 44], [-50, 110]], 6, '#6b7280'); line(c, [[-120, 118], [20, 118]], 10); ell(c, -120, 124, 9, 9, INK, 0); ell(c, 20, 124, 9, 9, INK, 0); c.restore(); }
  function room(c, t) { c.fillStyle = WALLC; c.fillRect(-1500, -1500, 5000, 5000);
    for (let i = -10; i < 30; i++) { c.fillStyle = i % 2 ? WALLC2 : WALLC; c.fillRect(i * 120, -1500, 120, 3000 + FLY); }
    rect(c, 640, 560, 330, 380, '#cfe6ee', 9, 8); c.save(); c.beginPath(); c.rect(644, 564, 322, 372); c.clip(); ell(c, 880, 650, 40, 40, '#ffe08a', 0); for (let i = 0; i < 3; i++) { const cx = ((i * 150 + t * 16) % 480) + 600; ell(c, cx, 700 + i * 50, 52, 18, '#fff', 0); } rect(c, 640, 860, 330, 80, '#8fb08a', 0, 0); c.restore(); line(c, [[805, 560], [805, 940]], 8); line(c, [[640, 750], [970, 750]], 8);
    rect(c, 120, 640, 300, 18, WOODD, 6, 3); rect(c, 150, 560, 40, 80, '#d8584a', 5, 3); rect(c, 196, 575, 34, 65, '#5b8ad6', 5, 3); rect(c, 236, 550, 44, 90, '#f2c14e', 5, 3); ell(c, 350, 612, 40, 28, '#7aa06a', 5); rect(c, 325, 612, 50, 28, '#b86b4b', 5, 4);
    c.fillStyle = FLOORC; c.fillRect(-1500, FLY, 5000, 3000); rect(c, -1500, FLY - 26, 5000, 26, '#e9dccb', 5, 0); for (let i = -10; i < 30; i++) line(c, [[i * 160, FLY + 30], [i * 160 - 120, FLY + 600]], 3, 'rgba(0,0,0,.12)'); }
  function desk(c) { rect(c, 330, DT + 30, 26, FLY - DT - 30, WOODD, 6, 4); rect(c, 960, DT + 30, 26, FLY - DT - 30, WOODD, 6, 4);
    poly(c, [[250, DT], [1060, DT], [1020, DB], [290, DB]], WOOD, 7); rect(c, 250, DT, 810, 40, WOODD, 7, 4); }
  const TYPE = (t, on = 1) => ({ hR: [112, -58 + (on ? Math.abs(Math.sin(t * 29)) * 9 : 0)], hL: [78, -60 + (on ? Math.abs(Math.cos(t * 27)) * 9 : 0)] });
  const SEAT = { legL: [1.5, -1.45], legR: [1.38, -1.32] };
  // the standard office frame: him seated typing, the laptop, the cat
  function office(c, t, o = {}) { room(c, t); if (o.box) o.box();
    if (o.chair !== false) chair(c, MX + 40, HY + 18, o.chairRot || 0);
    let r = null; if (o.him !== false) r = stick(c, o.hx ?? MX, o.hy ?? HY, HS, o.hrot || 0, Object.assign({}, SEAT, TYPE(t, o.typing !== false), { eyes: 'open', mouth: 'flat', look: [16, 14] }, o.st || {}), t);
    desk(c); if (o.laptop !== false) laptopP(c, t, Object.assign({ typing: o.typing !== false && o.him !== false }, o.lap || {}));
    if (o.pre) o.pre(r); let ch = null; if (o.cat !== false) { const co = Object.assign({ pose: 'sit', flip: -1, x: CATX, y: CATY, look: [-40, 0] }, o.cat || {}); ch = cat(c, co.x, co.y, co.s || CS, t, co); }
    if (o.post) o.post(r, ch); if (r) mitts(c, r.h); return { r, ch }; }
  function boxP(c, x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.scale(s, s * (o.sy || 1)); const op = o.open ?? 0;
    if (o.legs) { const ph = t * 16; for (const [lx, k] of [[-60, 0], [-20, 1], [30, 0], [70, 1]]) { const sw = Math.sin(ph + k * Math.PI) * 14 * o.legs; line(c, [[lx, -10], [lx + sw, 30]], 24); line(c, [[lx, -10], [lx + sw, 30]], 12, OR); ell(c, lx + sw, 32, 15, 9, CRM, 5); } }
    rect(c, -110, -150, 220, 150, BOXC, 7, 6); line(c, [[-110, -110], [110, -110]], 4, BOXD); rect(c, -30, -150, 60, 150, 'rgba(255,255,255,.18)', 0, 0);
    if (o.head) catHead(c, o.head[0], o.head[1], 52, t, o.hd || {});
    const fl = (u) => { const a = lerp(0.1, 2.6, op) * u; c.save(); c.translate(u * 110, -150); c.rotate(-a); poly(c, [[0, 0], [-u * 105, 0], [-u * 100, -8], [-u * 4, -8]], BOXD, 6); c.restore(); };
    if (op < 0.05) { poly(c, [[-110, -150], [110, -150], [100, -160], [-100, -160]], BOXD, 6); line(c, [[0, -160], [0, -150]], 4); } else { fl(-1); fl(1); }
    c.restore(); }
  const dot = (c, x, y, t) => { const g = c.createRadialGradient(x, y, 2, x, y, 40); g.addColorStop(0, 'rgba(255,60,60,.9)'); g.addColorStop(1, 'rgba(255,60,60,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, 40, 0, TAU); c.fill(); ell(c, x, y, 11 + Math.sin(t * 40), 11 + Math.sin(t * 40), LASER, 0); ell(c, x - 3, y - 3, 4, 4, '#fff', 0); };
  const pointer = (c, x, y, a, on) => { c.save(); c.translate(x, y); c.rotate(a); rect(c, -12, -60, 24, 80, '#2c2f3a', 5, 10); ell(c, 0, -62, 7, 4, on ? LASER : '#555', 0); c.restore(); };
  // ---------- the laptop screen, full frame ----------
  function headTile(c, x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); ell(c, 0, 150, 120, 70, o.shirt || '#5b8ad6', 7); if (o.tie) { poly(c, [[-12, 84], [12, 84], [8, 98], [-8, 98]], '#d23b3b', 4); poly(c, [[-8, 98], [8, 98], [16, 150], [0, 166], [-16, 150]], '#d23b3b', 4); }
    ell(c, 0, 0, 78, 76, o.skin || SKIN, 8); if (o.hair === 'bun') { ell(c, 0, -86, 30, 26, '#5a3a2a', 6); c.beginPath(); c.arc(0, -10, 80, Math.PI * 1.05, Math.PI * 1.95); c.strokeStyle = '#5a3a2a'; c.lineWidth = 16; c.stroke(); } if (o.hair === 'cap') { c.beginPath(); c.arc(0, -10, 78, Math.PI, 0); c.fillStyle = '#e0533a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); rect(c, 30, -22, 80, 18, '#e0533a', 6, 8); } if (o.hair === 'bald') for (let k = -1; k <= 1; k++) line(c, [[k * 12, -74], [k * 16, -100]], 4);
    const e = o.eyes || 'open'; for (const u of [-1, 1]) { const ex = u * 28, ey = -12; if (e === 'happy') line(c, [[ex - 16, ey + 6], [ex, ey - 8], [ex + 16, ey + 6]], 6); else { const R = e === 'wide' ? 26 : 20; ell(c, ex, ey, R, R * 1.1, '#fff', 6); ell(c, ex, ey + 2, 6, 6, INK, 0); } if (o.glasses) ell(c, ex, ey, 30, 26, null, 5); }
    if (o.stache) { c.beginPath(); c.moveTo(-34, 30); c.quadraticCurveTo(0, 8, 34, 30); c.quadraticCurveTo(0, 20, -34, 30); c.fillStyle = INK; c.fill(); }
    const m = o.mouth || 'flat'; if (m === 'grin') { c.beginPath(); c.moveTo(-30, 36); c.quadraticCurveTo(0, 70, 30, 36); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); } else if (m === 'o') ell(c, 0, 42, 10, 12, '#5a2a30', 5); else line(c, [[-16, 42], [16, 42]], 6);
    c.restore(); }
  const FOLKS = [{ shirt: '#5b6b8a', tie: 1, stache: 1, hair: 'bald' }, { shirt: '#7aa06a', hair: 'bun' }, { shirt: '#d8a24a', glasses: 1 }, { shirt: '#b56b8a', hair: 'cap' }];
  function screenCU(c, t, mode, o = {}) { c.fillStyle = '#2a2f3d'; c.fillRect(-200, -200, 1500, 2400); rect(c, 70, 380, 940, 960, '#9aa2ae', 9, 30); rect(c, 110, 420, 860, 860, mode === 'off' ? '#26304a' : SCR, 6, 8);
    poly(c, [[30, 1440], [1050, 1440], [1000, 1340], [80, 1340]], SILVER, 8); for (let r = 0; r < 3; r++) for (let k = 0; k < 12; k++) rect(c, 120 + k * 70 + r * 10, 1352 + r * 28, 56, 20, '#7d8592', 0, 4);
    c.save(); c.beginPath(); c.rect(114, 424, 852, 852); c.clip();
    if (mode === 'garbage') { rect(c, 110, 420, 860, 60, '#c9d6e6', 0, 0); c.font = '600 56px "Fredoka"'; c.fillStyle = '#2b3445'; const rows = ['ffffffffffffffff', 'jjjjjjjjj;;;;;;;', 'kkkkkkkkkkkkkkk', ';;;;;;;;ffffffff', 'gggggggggggggg', 'hhhhhhhhhhhhh']; const n = Math.min(rows.length, Math.floor(2 + (t - 5.6) * 9));
      for (let k = 0; k < n; k++) c.fillText(k === n - 1 ? rows[k].slice(0, Math.max(3, ((t * 40) | 0) % 16)) : rows[k], 150, 560 + k * 72);
      if (t > ERR) { const p = eout(clamp((t - ERR) / 0.15)); c.save(); c.translate(540, 1000); c.scale(p, p); rect(c, -260, -110, 520, 220, '#fff', 7, 14); rect(c, -260, -110, 520, 50, '#e04848', 7, 14); ell(c, -170, 30, 44, 44, '#e04848', 6); c.fillStyle = '#fff'; c.font = '700 70px "Fredoka"'; c.textAlign = 'center'; c.fillText('!', -170, 55); for (let k = 0; k < 3; k++) rect(c, -100, -10 + k * 34, 280 - k * 60, 14, '#c4ccd6', 0, 6); c.restore(); } }
    else if (mode === 'call') { const love = t > LOVE, cats = t > CATSUP; c.fillStyle = '#2b3040'; c.fillRect(110, 420, 860, 860);
      const tiles = [[118, 428, 844, 420], [118, 856, 418, 206], [544, 856, 418, 206], [118, 1068, 418, 206], [544, 1068, 418, 206]];
      tiles.forEach(([x, y, w, h], i) => { c.save(); c.beginPath(); c.roundRect(x, y, w, h, 10); c.clip(); c.fillStyle = ['#c8d6a0', '#e7c9a9', '#b7cbe0', '#d6b3d0', '#f2d39b'][i]; c.fillRect(x, y, w, h);
        if (i === 4) { const cx = x + w / 2, cy = y + h * 0.62; catHead(c, cx, cy, 90, t, o.self || {}); if (o.tie) tie(c, cx, cy + 90, 1.4); }
        else { const F = FOLKS[i], s = i === 0 ? 1.3 : 0.75, cx = x + w / 2 + (cats && i ? -60 : cats ? -150 : 0), cy = y + h * 0.5 + (i === 0 ? 40 : 10), bob = love ? Math.sin(t * 9 + i) * 6 : 0;
          headTile(c, cx, cy + bob, s, t, Object.assign({}, F, { eyes: love ? 'happy' : 'wide', mouth: love ? 'grin' : i === 0 ? 'flat' : 'o' }));
          if (cats) { const k = eout(clamp((t - CATSUP - i * 0.08) / 0.25)); const big = i === 0 ? 1.6 : 0.9; catHead(c, cx + (i === 0 ? 330 : 170), cy + 40 + (1 - k) * 300, 60 * big, t, { eyes: 'happy', mouth: 'w' }); } }
        c.restore(); c.strokeStyle = i === 4 ? '#6ad06a' : 'rgba(0,0,0,.4)'; c.lineWidth = i === 4 ? 8 : 4; c.beginPath(); c.roundRect(x, y, w, h, 10); c.stroke(); });
      if (love) for (let k = 0; k < 10; k++) { const q = ((t - LOVE) * 0.9 + hsh(k, 7)) % 1, hx2 = 150 + hsh(k, 1) * 780, hy2 = 1250 - q * 820; c.save(); c.globalAlpha = Math.sin(q * Math.PI); heart(c, hx2, hy2, 1.2 + hsh(k, 2) * 0.8); c.restore(); }
      if (o.star != null && o.star > 0) { const p = o.star, s = p < 1 ? lerp(4, 1, eout(p)) : 1 + 0.05 * Math.sin(t * 8); c.save(); c.translate(860, 1130); c.rotate(-0.2 + (1 - eout(Math.min(p, 1))) * 1.5); c.scale(s, s); c.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? 34 : 80, b = -Math.PI / 2 + k * Math.PI / 5; c.lineTo(Math.cos(b) * rr, Math.sin(b) * rr); } c.closePath(); c.fillStyle = GOLD; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); c.restore(); if (p >= 1) { sparkle(c, 760, 1040, t, 1.4); sparkle(c, 950, 1230, t + 1, 1.0); } }
      if (o.end) { c.save(); c.globalAlpha = o.end; c.fillStyle = '#26304a'; c.fillRect(110, 420, 860, 860); c.restore(); }
      // red 'leave' and mic buttons strip
      rect(c, 380, 1210, 320, 56, 'rgba(20,24,34,.75)', 0, 28); ell(c, 470, 1238, 20, 20, '#9aa2ae', 0); ell(c, 540, 1238, 20, 20, '#9aa2ae', 0); rect(c, 590, 1222, 80, 32, '#e04848', 0, 16); }
    c.restore(); if (o.paw) { const [px, py] = o.paw; ell(c, px, py, 70, 46, OR, 7); for (let k = -1; k <= 1; k++) ell(c, px + k * 34, py - 40, 18, 14, CRM, 5); } }
  const badgeStr = 'me vs my cat when i work';
  const openShot = (c, t, lt, end) => { const nw = !end && t > NARROW0 && t < 1.4; c.save(); cam(c, 612, 1150, 1.74 + lt * 0.03, 0, 0, t); office(c, t, { st: { eyes: 'squint', mouth: 'flat', look: [18, 12] }, lap: { mode: 'doc' }, cat: { eyes: nw ? 'narrow' : 'open', look: [-60, 4], mouth: nw ? 'smirk' : 'w' } }); c.restore(); };
  const HEADY = HY - 228 * HS; // his head centre when seated
  const flail = (t, k = 1) => ({ hL: [-120 + Math.sin(t * 23) * 40 * k, -200 + Math.cos(t * 19) * 60 * k], hR: [120 + Math.cos(t * 21) * 40 * k, -210 + Math.sin(t * 17) * 60 * k] });
  const SH = [
    // 1 WIDE frame 0: he types, the cat on the desk corner stares at him. Its eyes narrow
    (c, t, lt) => openShot(c, t, lt),
    // 2 MACRO the cat: eyes slide to the keyboard... narrow. A grin
    (c, t, lt) => { c.save(); cam(c, 840, 1120, 3.5 + lt * 0.25, -0.05, 0, t); office(c, t, { st: { eyes: 'squint', look: [18, 12] }, cat: { eyes: t > NARROW ? 'narrow' : 'open', look: t > NARROW ? [-70, 30] : [-60, 4], mouth: t > NARROW + 0.2 ? 'grin' : 'w' } }); c.restore(); },
    // 3 CU him: deep focus. Glances at the cat. Back to work
    (c, t, lt) => { const gl = t > GLANCE && t < 3.3; c.save(); cam(c, MX + 30, 1040, 2.9 + lt * 0.2, 0.06, 0, t); office(c, t, { st: { eyes: gl ? 'open' : 'squint', look: gl ? [44, -4] : [18, 12], mouth: 'flat' }, cat: { eyes: 'smug', mouth: 'smirk' } }); c.restore(); },
    // 4 MED: the cat walks right across the keyboard... and flops down on it
    (c, t, lt) => { const u = win(t, 3.55, 4.85), fl = t > FLOP, x = lerp(CATX, KBX + 30, u), ph = (t - 3.55) * 10.5; c.save(); cam(c, 650, 1170, 2.05 + lt * 0.08, 0, shakeAt(t, FLOP, 7, 0.2), t);
      office(c, t, { typing: t < 3.85, st: { eyes: t > 3.8 ? 'wide' : 'squint', mouth: t > 3.8 ? 'o' : 'flat', look: [30, 14], ...(t > 3.85 ? { hR: [70, -110], hL: [40, -105] } : {}) }, lap: { mode: fl ? 'garbage' : 'doc' },
        cat: fl ? { pose: 'loaf', x: KBX + 30, y: KBY, eyes: 'smug', mouth: 'w', sy: 1 - 0.18 * dec(t, FLOP, 7) } : { pose: u > 0 && u < 1 ? 'walk' : 'sit', x, y: lerp(CATY, KBY, u), ph, eyes: 'smug', mouth: 'w', look: [-50, 0] } }); c.restore(); },
    // 5 POV the screen: ffffffjjjj;;;; ... an error box pops
    (c, t, lt) => { c.save(); cam(c, 540, 960, 1.0 + lt * 0.05, 0.015, shakeAt(t, ERR, 8, 0.15), t); screenCU(c, t, 'garbage', { paw: [560 + Math.sin(t * 3) * 10, 1420] }); c.restore(); },
    // 6 CU him: deadpan. Eye twitch
    (c, t, lt) => { c.save(); cam(c, MX + 70, 1070, 2.5 + lt * 0.12, -0.03, 0, t); office(c, t, { typing: false, st: { eyes: 'open', mouth: 'flat', look: [34, 18], twitch: t > TWITCH1 ? 1 : 0, hR: [70, -105], hL: [40, -100] }, lap: { mode: 'garbage' }, cat: { pose: 'loaf', x: KBX + 30, y: KBY, eyes: 'smug', look: [-40, -10] } }); c.restore(); },
    // 7 MED: he lifts her off... she stretches like liquid... POP. Off
    (c, t, lt) => { const u = eio(win(t, LIFT[0], LIFT[1])), pop = t > POP1, H = pop ? 120 : lerp(70, 330, u), q = pop ? t - POP1 : 0, by = pop ? KBY - 150 - 40 * Math.exp(-q * 6) * Math.sin(q * 20) : KBY, cx = KBX + 20;
      c.save(); cam(c, 600, 1110, 1.8 + lt * 0.06, 0.04, pop ? shakeAt(t, POP1, 8, 0.2) : Math.sin(t * 40) * 2 * u, t);
      const top = by - (H + 20) * CS, hy = 1255; office(c, t, { typing: false, hy, st: { legL: [-0.1, 0.05], legR: [0.1, -0.05], eyes: u > 0.6 && !pop ? 'bulge' : pop ? 'happy' : 'angry', mouth: pop ? 'grin' : 'grit', look: [30, -20], hR: toLoc(MX, hy, 0, cx + 52, top + 48), hL: toLoc(MX, hy, 0, cx - 52, top + 52) }, lap: { mode: 'garbage' },
        cat: { pose: 'stretch', H, x: cx, y: by, eyes: pop ? 'wide' : 'shut', mouth: pop ? 'o' : 'w', look: [-30, 0] }, post: () => { if (pop && q < 0.25) burst(c, cx, KBY - 30, 40, 8, 6); if (!pop && u > 0.3) strain(c, cx, top + 60, t, 70); } }); c.restore(); },
    // 8 WIDE: he lets go: she drops softly onto the floor. He dusts his hands, sits, types
    (c, t, lt) => { const dr = ein(win(t, 9.4, SETF)), down = t > SETF, sat = t > 10.1; c.save(); cam(c, 640, 1250, 1.45 + lt * 0.05, 0, shakeAt(t, SETF, 4, 0.15), t);
      office(c, t, { typing: sat, hy: sat ? HY : 1255, st: Object.assign({ eyes: 'happy', mouth: 'grin', look: [30, 30] }, sat ? {} : { legL: [-0.1, 0.05], legR: [0.1, -0.05], hR: t > DUST ? [60 + Math.sin(t * 40) * 20, -110] : [140, -120], hL: t > DUST ? [40 - Math.sin(t * 40) * 20, -105] : [120, -110] }), lap: { mode: 'doc' }, cat: false,
        post: () => { cat(c, 760, lerp(1180, 1580, dr), CS, t, { pose: 'sit', flip: -1, sy: down ? 1 - 0.2 * dec(t, SETF, 8) : 1.05, eyes: down ? 'smug' : 'wide', look: [-40, -30], mouth: 'w' }); if (down && t < SETF + 0.3) for (let k = 0; k < 3; k++) { const q = (t - SETF) / 0.3; ell(c, 760 + (k - 1) * 70 * (1 + q), 1580, 26 * (1 - q) + 4, 12, 'rgba(255,255,255,.7)', 0); } } }); c.restore(); },
    // 9 CU him: typing, happy. A glance down
    (c, t, lt) => { const dn = t > LOOKDN; c.save(); cam(c, MX + 40, 1050, 2.7 + lt * 0.15, 0.05, 0, t); office(c, t, { st: { eyes: dn ? 'wide' : 'happy', mouth: dn ? 'o' : 'grin', look: dn ? [30, 50] : [0, 0], tilt: dn ? 0.2 : 0 }, lap: { mode: 'doc' }, cat: false }); c.restore(); },
    // 10 LOW on the floor: empty. Nobody there... whip up
    (c, t, lt) => { const wp = ein(win(t, 12.15, 12.4)); c.save(); cam(c, 760, 1500 - wp * 500, 2.3 + lt * 0.1, 0, 0, t); room(c, t); desk(c); c.save(); c.setLineDash([14, 12]); c.globalAlpha = 0.85; c.translate(760, 1580); c.scale(0.8, 0.8); c.beginPath(); c.ellipse(0, -72, 64, 74, 0, 0, TAU); c.moveTo(68, -178); c.ellipse(10, -178, 58, 52, 0, 0, TAU); c.strokeStyle = '#fff'; c.lineWidth = 7; c.stroke(); c.restore(); for (let k = 0; k < 4; k++) { const q = (t * 0.4 + k * 0.25) % 1; ell(c, 700 + k * 40 + Math.sin(t + k) * 20, 1520 - q * 120, 4, 4, 'rgba(255,255,255,.6)', 0); }
      if (t > TIK1) { c.save(); c.globalAlpha = clamp(1 - (t - TIK1) * 2); for (let k = 0; k < 3; k++) line(c, [[760 + (k - 1) * 40, 1450], [760 + (k - 1) * 60, 1420]], 6, '#fff'); c.restore(); }
      if (wp > 0) for (let i = 0; i < 8; i++) line(c, [[500 + i * 70, 1000 + wp * 200], [500 + i * 70, 1500]], 10, `rgba(255,255,255,${0.35 * wp})`); c.restore(); },
    // 11 MED: she is already back on the keyboard. A tiny mew. Slow, smug blink
    (c, t, lt) => { const bl = t > BLINK && t < BLINK + 0.35; c.save(); cam(c, KBX - 30, 1170, 2.6 + lt * 0.15, -0.04, 0, t); office(c, t, { typing: false, st: { eyes: 'open', mouth: 'flat', look: [34, 18], hR: [70, -105], hL: [40, -100] }, lap: { mode: 'garbage' }, cat: { pose: 'loaf', x: KBX + 30, y: KBY, eyes: bl ? 'shut' : 'smug', mouth: t > MEW1 && t < MEW1 + 0.25 ? 'o' : 'w', look: [-50, -6] } }); c.restore(); },
    // 12 MED: he pulls out an empty box and shakes it. Her ears perk up
    (c, t, lt) => { const up = eout(win(t, BOXOUT - 0.2, BOXOUT + 0.15)), sh = BOXSH.reduce((a, s0) => a + Math.sin(clamp((t - s0 + 0.1) / 0.2) * Math.PI) * 30, 0), bx = MX + 150, by = lerp(1450, 1230, up) + sh * 0.3, pk = t > PERK;
      c.save(); cam(c, 600, 1150, 1.95 + lt * 0.08, 0.03, Math.abs(sh) * 0.06, t); office(c, t, { typing: false, st: { eyes: 'happy', mouth: 'grin', look: [30, 0], hR: toLoc(MX, HY, 0, bx + 60, by - 70), hL: toLoc(MX, HY, 0, bx - 70, by - 80) }, lap: { mode: 'garbage' },
        cat: { pose: 'loaf', x: KBX + 60, y: KBY, eyes: pk ? 'hunt' : 'smug', perk: pk, look: [-60, 10], mouth: pk ? 'o' : 'w' }, post: () => { boxP(c, bx + sh * 0.4, by, 0.7, t, { open: 1 }); if (pk && t < PERK + 0.3) burst(c, KBX + 10, 1150, 60, 6, 5); } }); c.restore(); },
    // 13 LOW on the floor: the box. She leaps in... thud. The flaps fold shut
    (c, t, lt) => { const u = win(t, 14.85, INBOX), inn = t > INBOX, op = 1 - eout(win(t, FLAPS - 0.1, FLAPS + 0.1)); c.save(); cam(c, 760, 1470, 2.2 + lt * 0.1, 0.07, shakeAt(t, INBOX, 7, 0.2), t); room(c, t); desk(c);
      boxP(c, 760, 1600, 1.1, t, { open: op, sy: inn ? 1 - 0.12 * dec(t, INBOX, 8) : 1 });
      if (!inn && u > 0) { const x = lerp(980, 760, u), y = lerp(1200, 1450, u) - Math.sin(u * Math.PI) * 220; cat(c, x, y, CS, t, { pose: 'leap', flip: -1, rot: lerp(-0.3, 0.6, u), eyes: 'hunt', mouth: 'o' }); }
      if (inn && t < INBOX + 0.3) burst(c, 760, 1430, 60, 8, 6); c.restore(); },
    // 14 CU him: YES. Fist pump. Back to typing
    (c, t, lt) => { const f = t > FIST - 0.15 && t < FIST + 0.35; c.save(); cam(c, MX + 30, 1060, 2.4 + lt * 0.12, -0.05, shakeAt(t, FIST, 4, 0.1), t); office(c, t, { typing: !f, st: Object.assign({ eyes: 'happy', mouth: 'grin', look: [0, -10] }, f ? { hR: [70, -260], hL: [78, -60] } : {}), lap: { mode: 'doc' }, cat: false }); if (f) burst(c, MX + 120, 760, 40, 6, 5); c.restore(); },
    // 15 WIDE: the box grows little cat legs, tiptoes over, hops up... and plops onto the keyboard
    (c, t, lt) => { const lg = eout(win(t, BOXUP - 0.1, BOXUP + 0.2)), w = win(t, PATTER[0], PATTER[1]), h = win(t, BOXHOP, BOXLAND), on = t > BOXLAND;
      let bx = lerp(760, 640, w), by = 1600 - lg * 36; if (h > 0) { bx = lerp(640, KBX + 10, h); by = lerp(1564, KBY, h) - Math.sin(h * Math.PI) * 260; }
      c.save(); cam(c, 660, 1330, 1.42 + lt * 0.04, 0, shakeAt(t, BOXLAND, 6, 0.2), t);
      office(c, t, { typing: t < 17.6, st: { eyes: t > 17.6 ? 'wide' : 'happy', mouth: t > 17.6 ? 'o' : 'grin', look: [lerp(10, 40, w), lerp(40, 10, h)], ...(t > 17.6 ? { hR: [70, -105], hL: [40, -100] } : {}) }, lap: { mode: 'doc' }, cat: false,
        post: () => boxP(c, bx, by, on ? 0.7 : 0.9, t, { legs: on ? 0 : lg, sy: on ? 1 - 0.15 * dec(t, BOXLAND, 8) : 1 }) }); c.restore(); },
    // 16 CU: a laser pointer. Click. A red dot... the box flaps burst open: huge pupils
    (c, t, lt) => { const on = t > LCLICK, hd = t > POPHEAD; c.save(); cam(c, 590, 1150, 2.2 + lt * 0.12, 0.04, shakeAt(t, POPHEAD, 5, 0.15), t);
      office(c, t, { typing: false, st: { eyes: 'smug', mouth: 'smirk', look: [30, 10], hR: [70, -40], hL: [40, -100] }, lap: { mode: 'doc' }, cat: false,
        post: (r) => { boxP(c, KBX + 50, KBY, 0.7, t, { open: hd ? 1 : 0, head: hd ? [0, -150 - 40 * eout(win(t, POPHEAD, POPHEAD + 0.15))] : null, hd: { eyes: 'hunt', perk: 1, mouth: 'o', look: [-30, 20] } }); const [hx, hy] = hw(c, r.h[1]); pointer(c, hx, hy, 1.0, on); if (on) { const dy2 = 1250 - 60 * Math.sin(t * 3); line(c, [[hx + 56, hy - 34], [740, dy2]], 4, 'rgba(255,60,60,.55)'); dot(c, 740, dy2, t); } } }); c.restore(); },
    // 17 WIDE: the chase. The dot zigzags across the floor, she sprints and skids after it
    (c, t, lt) => { const u = win(t, CHASE[0], CHASE[1]), dx = (uu) => 640 + 360 * Math.sin(uu * TAU * 1.25), dy = (uu) => 1640 + 40 * Math.sin(uu * TAU * 2.5), uc = Math.max(0, u - 0.06), cx = dx(uc), vx = Math.cos(uc * TAU * 1.25);
      c.save(); cam(c, lerp(640, cx, 0.75), 1500, 1.85, 0, Math.sin(t * 50) * 2, t); office(c, t, { typing: false, st: { eyes: 'happy', mouth: 'grin', look: [30, 40], hR: [100, -90], hL: [40, -100] }, lap: { mode: 'doc' }, cat: false,
        post: (r) => { const [hx, hy] = hw(c, r.h[1]); pointer(c, hx, hy, 2.2, 1); dot(c, dx(u), dy(u), t); const skid = Math.abs(vx) < 0.25; cat(c, cx, dy(uc) + 20, CS, t, { pose: skid ? 'crouch' : 'walk', ph: t * 22, flip: vx > 0 ? 1 : -1, eyes: 'hunt', mouth: 'o', look: [30, 20] });
          if (skid) for (let k = 0; k < 3; k++) line(c, [[cx - (vx > 0 ? 1 : -1) * (80 + k * 30), 1665], [cx - (vx > 0 ? 1 : -1) * (130 + k * 40), 1665]], 6, '#fff'); else for (let k = 0; k < 3; k++) line(c, [[cx - (vx > 0 ? 1 : -1) * 110, dy(uc) - 60 + k * 30], [cx - (vx > 0 ? 1 : -1) * 200, dy(uc) - 60 + k * 30]], 6, 'rgba(255,255,255,.7)'); } }); c.restore(); },
    // 18 CU him, smug. The dot drifts... onto his own forehead. On the desk, a butt wiggle
    (c, t, lt) => { const u = eio(win(t, 22.2, DOTFACE)); c.save(); cam(c, 590, 1080, 2.0 + lt * 0.1, 0.05, 0, t);
      office(c, t, { typing: false, st: { eyes: 'happy', mouth: 'grin', look: [0, 0], hR: [80, -150], hL: [40, -100] }, lap: { mode: 'doc' }, cat: { pose: 'crouch', x: 800, y: CATY, flip: -1, wiggle: t > WIGGLE ? 1 : 0.2, eyes: 'hunt', mouth: 'o', look: [-60, -40] },
        post: (r) => { const [hx, hy] = hw(c, r.h[1]); pointer(c, hx, hy, -0.6, 1); dot(c, lerp(760, MX + 10, u), lerp(1240, HEADY - 78, u), t); } }); c.restore(); },
    // 19 AT THE LENS: she pounces straight at us
    (c, t, lt) => { const u = win(t, POUNCE[0], POUNCE[1]); c.save(); c.fillStyle = WALLC; c.fillRect(-100, -100, 1300, 2200); speed(c, 540, 960, 30, t, 'rgba(255,255,255,.5)');
      const z = lerp(1.2, 6.0, Math.pow(u, 1.6)); c.translate(540 + Math.sin(u * 3) * 60, 1060 - u * 80); c.scale(z, z); cat(c, -110, 90, 1, t, { pose: 'leap', rot: -0.15 + Math.sin(t * 20) * 0.05, eyes: 'hunt', mouth: 'o' }); c.restore(); },
    // 20 WIDE: she lands on his face. He flails, the chair tips back... CRASH. She lands neatly on the keyboard
    (c, t, lt) => { const tp = ein(win(t, TIP, CRASH)), ca = t > CRASH, j = win(t, 24.65, CATLAND); c.save(); cam(c, 430, 1240, 1.32 + lt * 0.04, 0, shakeAt(t, FACEHIT, 8, 0.2) + shakeAt(t, CRASH, 18, 0.35), t);
      room(c, t); c.save(); c.translate(MX + 40, FLY); c.rotate(-0.85 * tp); c.translate(-(MX + 40), -FLY); chair(c, MX + 40, HY + 18); const r = stick(c, MX, HY, HS, 0, Object.assign({}, SEAT, flail(t, 1 - tp * 0.5), { eyes: ca ? 'wide' : 'bulge', mouth: ca ? 'o' : 'scream', look: [10, -20] }), t);
      if (t < 24.65) cat(c, MX - 10, HEADY + 80, 0.75, t, { pose: 'leap', rot: Math.sin(t * 30) * 0.2, eyes: 'happy', mouth: 'w' }); mitts(c, r.h); c.restore();
      desk(c); laptopP(c, t, { mode: 'doc' }); if (j > 0 && j < 1) cat(c, lerp(MX, KBX + 30, j), lerp(HEADY + 60, KBY, j) - Math.sin(j * Math.PI) * 200, CS, t, { pose: 'leap', flip: 1, eyes: 'happy', mouth: 'w' }); if (j >= 1) cat(c, KBX + 30, KBY, CS, t, { pose: 'loaf', flip: -1, sy: 1 - 0.15 * dec(t, CATLAND, 8), eyes: 'smug', mouth: 'w', look: [-60, 20] });
      if (ca && t < CRASH + 0.35) burst(c, MX - 200, FLY - 40, 80, 9, 8); c.restore(); },
    // 21 MACRO the keyboard: one paw... presses one key. Ding-dong: a video call opens
    (c, t, lt) => { const pr = t > PRESS, on = t > CHIME; c.save(); cam(c, KBX - 20, 1235, (on ? 3.0 : 5.2) + lt * 0.15, -0.05, shakeAt(t, PRESS, 3, 0.1), t);
      office(c, t, { him: false, lap: { mode: on ? 'call' : 'doc' }, cat: { pose: 'loaf', x: KBX + 30, y: KBY, eyes: on ? 'wide' : 'smug', look: on ? [-20, -60] : [-40, 30], mouth: on ? 'o' : 'w' },
        post: () => { const kx = KBX - 62, ky = 1283; rect(c, kx - 12, ky - 6 + (pr ? 3 : 0), 24, 10, pr ? '#ffe37a' : '#9aa2ae', 3, 3); if (pr && !on) { c.save(); c.globalAlpha = 0.5; ell(c, kx, ky, 40, 20, '#fff7b0', 0); c.restore(); } const py = lerp(ky - 60, ky - 14, eio(win(t, 25.55, PRESS))); line(c, [[kx + 70, KBY - 40], [kx + 10, py]], 24); line(c, [[kx + 70, KBY - 40], [kx + 10, py]], 13, OR); ell(c, kx + 4, py, 20, 13, CRM, 5); if (on && t < CHIME + 0.4) burst(c, KBX + 5, 1170, 70, 10, 5); } }); c.restore(); },
    // 22 POV the screen: the whole team. The boss. All staring at... the cat. Silence
    (c, t, lt) => { c.save(); cam(c, 540, 900, 1.0 + lt * 0.08, 0, 0, t); screenCU(c, t, 'call', { self: { eyes: lt > 0.6 ? 'smug' : 'wide', mouth: 'w', look: [0, 0] } }); c.restore(); },
    // 23 CU him: pops up from behind the desk. Horror
    (c, t, lt) => { const up = eout(win(t, POPUP2 - 0.1, POPUP2 + 0.2)); c.save(); cam(c, 520, 1180, 2.4 + lt * 0.1, 0.04, shakeAt(t, POPUP2, 6, 0.2), t);
      office(c, t, { typing: false, chair: false, hy: lerp(HY + 320, HY + 40, up), st: { eyes: 'fear', mouth: 'scream', look: [40, 0], hR: [100, -180], hL: [60, -170] }, lap: { mode: 'call' }, cat: { pose: 'loaf', x: KBX + 30, y: KBY, eyes: 'smug', mouth: 'w' } }); c.restore(); },
    // 24 WIDE: he dives across the room for the laptop... and face-plants on the desk
    (c, t, lt) => { const u = win(t, DIVE[0], DIVE[1]), ld = t > DLAND; c.save(); cam(c, 640, 1200, 1.45 + lt * 0.04, 0, shakeAt(t, DLAND, 14, 0.3), t); room(c, t); desk(c); laptopP(c, t, { mode: 'call' }); cat(c, KBX + 30, KBY, CS, t, { pose: 'loaf', flip: -1, eyes: ld ? 'happy' : 'wide', mouth: 'w', look: [-60, 0] });
      const hx = ld ? 120 : lerp(-260, 120, eout(u)), hy = ld ? 1218 : lerp(1120, 1218, u) - Math.sin(u * Math.PI) * 140; const r = stick(c, hx, hy, HS, 1.5708, { legL: [-0.3, 0.1], legR: [0.2, -0.1], eyes: ld ? 'dizzy' : 'bulge', mouth: ld ? 'wobble' : 'scream', tilt: -1.3, hL: [0, -300], hR: [20, -300] }, t); mitts(c, r.h);
      if (!ld) for (let k = 0; k < 4; k++) line(c, [[hx - 40, hy - 60 + k * 40], [hx - 200, hy - 60 + k * 40]], 7, 'rgba(255,255,255,.75)'); if (ld && t < DLAND + 0.35) { burst(c, hx + 300, 1220, 60, 8, 7); stars(c, hx + 340, 1080, t, 80); } c.restore(); },
    // 25 POV the screen: the boss... grins. Hearts. Everyone holds up their OWN cat
    (c, t, lt) => { c.save(); cam(c, 540, 900, 1.04 + lt * 0.05, 0, t > LOVE && t < LOVE + 0.2 ? 4 : 0, t); screenCU(c, t, 'call', { self: { eyes: 'happy', mouth: 'w' } }); c.restore(); },
    // 26 POV the screen: a gold star lands on the cat. Call ends
    (c, t, lt) => { c.save(); cam(c, 560, 960, 1.06 + lt * 0.05, 0, shakeAt(t, STAR, 6, 0.15), t); screenCU(c, t, 'call', { self: { eyes: 'happy', mouth: 'grin' }, star: win(t, STAR - 0.3, STAR) + (t > STAR ? 1 : 0), end: win(t, ENDCALL, ENDCALL + 0.25) }); c.restore(); },
    // 27 MED: now SHE works: a tiny tie, typing at full speed. He stands there, jaw on the floor
    (c, t, lt) => { const tk = eout(win(t, TIE - 0.1, TIE + 0.1)); c.save(); cam(c, 410, 1150, 1.68 + lt * 0.06, 0.02, 0, t);
      office(c, t, { hx: 200, hy: 1255, typing: false, st: { legL: [-0.1, 0.05], legR: [0.1, -0.05], eyes: 'wide', mouth: 'scream', look: [40, 20], armL: [-0.2, -0.05], armR: [0.25, 0.05] }, lap: { mode: 'doc', typing: t > FAST[0] }, cat: false,
        post: () => { cat(c, 420, CATY, CS, t, { pose: t > FAST[0] ? 'type' : 'sit', flip: 1, tie: tk > 0.5, eyes: 'smug', mouth: 'smirk', look: [50, 20], fast: 1 }); if (tk > 0 && tk < 1) burst(c, 440, 1170, 30, 6, 4); if (t > FAST[0]) for (let k = 0; k < 3; k++) line(c, [[560 + k * 40, 1230 - k * 10], [590 + k * 40, 1200 - k * 10]], 5, '#fff'); } }); c.restore(); },
    // 28 MACRO his eyes: they narrow. Revenge
    (c, t, lt) => { const n = t > NARROW2; c.save(); cam(c, 215, 920, 3.4 + lt * 0.25, 0.06, 0, t); office(c, t, { hx: 200, hy: 1255, typing: false, st: { legL: [-0.1, 0.05], legR: [0.1, -0.05], eyes: n ? 'angry' : 'open', mouth: n ? 'smirk' : 'flat', look: [44, 30], armL: [-0.2, -0.05], armR: [0.25, 0.05] }, lap: { mode: 'doc', typing: true }, cat: false, post: () => cat(c, 420, CATY, CS, t, { pose: 'type', tie: 1, eyes: 'smug', mouth: 'smirk', look: [50, 20] }) }); c.restore(); },
    // 29 WIDE: he climbs onto the desk and flops right across the keyboard. Smug
    (c, t, lt) => { const u = eio(win(t, CLIMB - 0.25, FLOPHIM)), fl = t > FLOPHIM; c.save(); cam(c, 640, 1180, 1.5 + lt * 0.05, 0, shakeAt(t, FLOPHIM, 9, 0.25), t);
      office(c, t, { him: false, lap: { mode: 'garbage', sq: fl ? 0.1 * dec(t, FLOPHIM, 6) : 0 }, cat: false,
        post: () => { cat(c, fl ? lerp(420, 330, eout(win(t, FLOPHIM, FLOPHIM + 0.15))) : 420, CATY, CS, t, { pose: fl ? 'sit' : 'type', tie: 1, sy: fl ? 1 + 0.06 * dec(t, FLOPHIM, 6) : 1, eyes: fl ? 'wide' : 'smug', mouth: fl ? 'o' : 'smirk', look: fl ? [60, 20] : [50, 20] });
          const hx = lerp(200, 900, u), hy = lerp(1255, 1205, u) - Math.sin(u * Math.PI) * 200, rot = lerp(0, -1.5708, u); const r = stick(c, hx, hy, HS, rot, { legL: [lerp(-0.1, 0.05, u), 0], legR: [lerp(0.1, -0.05, u), 0], eyes: fl ? 'smug' : 'angry', mouth: fl ? 'smirk' : 'grit', tilt: 1.35 * u, armL: [lerp(-0.2, -0.3, u), 0.6], armR: [lerp(0.25, 0.4, u), 0.5], sy: fl ? 1 - 0.08 * dec(t, FLOPHIM, 7) : 1 }, t); mitts(c, r.h); if (fl && t < FLOPHIM + 0.3) burst(c, 700, 1180, 50, 8, 6); } }); c.restore(); },
    // 30 MACRO the cat: eye twitch... then a smirk. She holds up the laser pointer. Click
    (c, t, lt) => { const sm = t > 37.8, on = t > LP2; c.save(); cam(c, 360, 1110, 3.0 + lt * 0.2, -0.05, 0, t);
      office(c, t, { him: false, lap: { mode: 'garbage' }, cat: false, post: () => { const st = (x, y, r) => stick(c, x, y, HS, r, { legL: [0.05, 0], legR: [-0.05, 0], eyes: 'smug', mouth: 'smirk', tilt: 1.35, armL: [-0.3, 0.6], armR: [0.4, 0.5] }, t); mitts(c, st(900, 1205, -1.5708));
        const [hx, hy] = cat(c, 330, CATY, CS, t, { pose: 'sit', tie: 1, eyes: sm ? 'smug' : 'open', twitch: !sm && t > TWITCH2 ? 1 : 0, mouth: sm ? 'smirk' : 'w', look: [60, 10] }); if (sm) { pointer(c, hx - 70, hy + 70 - 30 * eout(win(t, 37.8, 37.95)), 0.4, on); ell(c, hx - 70, hy + 80, 17, 12, CRM, 5); } } }); c.restore(); },
    // 31 WIDE: a red dot on the floor. His head snaps round. He chases it on all fours... BONK, into the desk
    (c, t, lt) => { const u = win(t, CHASE2[0], CHASE2[1]), bk = t > BONK, dX = bk ? 930 : lerp(380, 930, u), dY = bk ? 1420 : 1650; c.save(); cam(c, 640, 1330, 1.42 + lt * 0.04, 0, shakeAt(t, BONK, 14, 0.3), t);
      office(c, t, { him: false, lap: { mode: 'garbage' }, cat: false, post: () => { cat(c, 330, CATY, CS, t, { pose: 'sit', tie: 1, eyes: 'happy', mouth: 'smirk', look: [60, 40] }); dot(c, dX, dY, t);
        if (t < CHASE2[0]) { const r = stick(c, 900, 1205, HS, -1.5708, { legL: [0.05, 0], legR: [-0.05, 0], eyes: t > SNAP ? 'bulge' : 'smug', mouth: t > SNAP ? 'o' : 'smirk', tilt: t > SNAP ? 2.2 : 1.35, look: [0, 40], armL: [-0.3, 0.6], armR: [0.4, 0.5] }, t); mitts(c, r.h); }
        else { const x = bk ? 660 - 30 * dec(t, BONK, 5) : lerp(180, 650, u), hy = 1470, rot = 1.3, ph = t * 26, k = bk ? 0 : 1; const r = stick(c, x, hy, HS, rot, { legL: [1.0 + 0.3 * Math.sin(ph) * k, -1.27], legR: [1.0 - 0.3 * Math.sin(ph) * k, -1.27], eyes: bk ? 'dizzy' : 'bulge', mouth: bk ? 'wobble' : 'grin', tilt: -0.9, look: [40, 20], hR: toLoc(x, hy, rot, x + 230 + 30 * Math.sin(ph + 1) * k, 1585), hL: toLoc(x, hy, rot, x + 190 - 30 * Math.sin(ph + 1) * k, 1585) }, t); mitts(c, r.h);
          if (!bk) for (let k2 = 0; k2 < 3; k2++) line(c, [[x - 160, 1400 + k2 * 40], [x - 300, 1400 + k2 * 40]], 6, 'rgba(255,255,255,.7)'); else { if (t < BONK + 0.35) burst(c, 980, 1420, 50, 8, 7); stars(c, x + 330, 1300, t, 90); } } } }); c.restore(); },
    // 32 AT THE LENS: the dot is ON the lens. He leaps at it... SPLAT, face squashed on the glass. Squeak, slide
    (c, t, lt) => { const u = win(t, LENS2[0], SPLAT), sp = t > SPLAT, sl = ein(win(t, SLIDE[0], SLIDE[1])); c.save(); c.save(); cam(c, 640, 1300, 1.3, 0, 0, t); room(c, t); desk(c); laptopP(c, t, { mode: 'garbage' }); c.restore(); c.fillStyle = 'rgba(40,50,70,.25)'; c.fillRect(-100, -100, 1300, 2200);
      if (!sp) { dot(c, 540, 960, t); speed(c, 540, 960, 24, t, 'rgba(255,255,255,.45)'); const z = lerp(1.0, 4.2, Math.pow(u, 1.7)); c.save(); c.translate(540, 1100 - u * 140); c.scale(z, z); c.translate(-MX, -(HEADY + 60)); const r = stick(c, MX, HY, HS, 0, { eyes: 'bulge', mouth: 'grin', legL: [-0.6, 0.6], legR: [0.6, -0.6], hL: [-60, -300], hR: [60, -300] }, t); mitts(c, r.h); c.restore(); }
      else { c.save(); c.translate(540, 980 + sl * 520); c.scale(1.45 * 4.4 / HS, 0.8 * 4.4 / HS); c.translate(-MX, -HEADY); stick(c, MX, HY, HS, 0, { eyes: 'shut', mouth: 'wobble', noLegs: true, armL: [-2.6, 0.2], armR: [2.6, -0.2] }, t); c.restore(); for (const u2 of [-1, 1]) { ell(c, 540 + u2 * 400, 760 + sl * 520, 70, 90, SKIN, 8); for (let k = -1; k <= 1; k++) line(c, [[540 + u2 * 400 + k * 30, 700 + sl * 520], [540 + u2 * 400 + k * 30, 660 + sl * 520]], 6); } c.save(); c.globalAlpha = 0.25; rect(c, 140, 600, 800, 900, '#fff', 0, 300); c.restore(); if (t < SPLAT + 0.2) burst(c, 540, 980, 420, 12, 12); } c.restore(); },
    // 33 WIDE: role reversal. She types in a tie. He is curled up in the box on the floor, purring
    (c, t, lt) => { c.save(); cam(c, 620, 1330, 1.42 + lt * 0.04, 0, 0, t); office(c, t, { him: false, lap: { mode: 'doc', typing: true }, cat: false, post: () => { cat(c, 420, CATY, CS, t, { pose: 'type', tie: 1, eyes: lt > 0.8 ? 'smug' : 'shut', mouth: 'smirk', look: [60, 50] });
      c.save(); c.beginPath(); c.rect(0, 0, 2000, 1636); c.clip(); stick(c, 760, 1700, HS * 0.9, Math.sin(t * 30) * 0.015, { noLegs: true, eyes: 'shut', mouth: 'smirk', tilt: 0.25 + Math.sin(t * 2) * 0.05, armL: [-0.3, -0.2], armR: [0.3, 0.2] }, t); c.restore(); boxP(c, 760, 1640, 1.15, t, { open: 1 });
      for (let k = 0; k < 3; k++) { const q = ((t - 41.4) * 0.8 + k / 3) % 1; c.save(); c.globalAlpha = Math.sin(q * Math.PI); line(c, [[860 + q * 60, 1380 - q * 160], [880 + q * 60, 1360 - q * 160]], 6, '#fff'); c.restore(); } } }); c.restore(); },
    // 34 WIDE: she yawns, flicks the tie off, hops back to her corner; he springs out of the box into his chair
    (c, t, lt) => { const hp = win(t, CATHOP - 0.3, CATHOP), sp = win(t, 43.95, HIMSIT); c.save(); cam(c, 640, 1250, 1.5 + lt * 0.05, 0, 0, t);
      office(c, t, { him: sp >= 1, typing: t > 44.45, st: { eyes: 'happy', mouth: 'grin', look: [18, 12] }, lap: { mode: 'doc' }, cat: false, post: () => {
        if (hp <= 0) cat(c, 420, CATY, CS, t, { pose: 'sit', tie: t < TIEOFF, eyes: t > YAWN && t < 43.5 ? 'shut' : 'open', mouth: t > YAWN && t < 43.5 ? 'yawn' : 'w', look: [60, 40] }); else cat(c, lerp(420, CATX, hp), CATY - Math.sin(hp * Math.PI) * 220, CS, t, { pose: hp < 1 ? 'leap' : 'sit', flip: hp < 1 ? 1 : -1, sy: hp >= 1 ? 1 - 0.15 * dec(t, CATHOP, 8) : 1, eyes: 'open', look: [-60, 4] });
        if (t > TIEOFF) { const q = clamp((t - TIEOFF) / 0.6); c.save(); c.translate(lerp(436, 300, q), lerp(1170, 1100, q) + q * q * 500); c.rotate(q * 9); tie(c, 0, 0, 1); c.restore(); }
        if (sp <= 0) { boxP(c, 760, 1640, 1.15, t, { open: 1 }); if (t > 43.8) stick(c, 760, 1560, HS * 0.9, 0, { eyes: 'wide', mouth: 'o', noLegs: true }, t); boxP(c, 760, 1640, 1.15, t, { open: 1 }); }
        else if (sp < 1) { boxP(c, 760, 1640, 1.15, t, { open: 1 }); const r = stick(c, lerp(760, MX, sp), lerp(1560, HY, sp) - Math.sin(sp * Math.PI) * 300, HS, lerp(0.4, 0, sp), { eyes: 'happy', mouth: 'grin', legL: [-0.6, 0.8], legR: [0.6, -0.4], hL: [-80, -280], hR: [80, -280] }, t); mitts(c, r.h); }
        else boxP(c, 760, 1640, 1.15, t, { open: 1 }); } }); c.restore(); },
    // 35 WIDE = frame 0 (loop): he types, she stares from the corner
    (c, t, lt) => openShot(c, t, Math.max(0, 46.0 - t) * 0.6, true),
  ];
  function badge(c) { c.save(); c.font = '700 58px "Fredoka"'; const s = badgeStr, w = c.measureText(s).width + 80; c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.roundRect(540 - w / 2, 170, w, 96, 48); c.fill(); c.fillStyle = INK; c.textAlign = 'center'; c.fillText(s, 540, 238); c.restore(); }
  function explainer(ctx, Wc, Hc, t) { ctx.save(); ctx.scale(Wc / W, Hc / HH); let i = 0; while (i < SH.length - 1 && t >= CUT[i + 1]) i++; { const lt = t - CUT[i], lz = i === SH.length - 1 ? Math.max(0, 1.4 - lt) : lt, z = 1.03 + 0.03 * clamp(lz / 1.6) + 0.012 * Math.sin(t * 1.3); ctx.save(); ctx.translate(540 + Math.sin(t * 0.9) * 14, 960 + Math.cos(t * 0.7) * 12); ctx.scale(z, z); ctx.rotate(Math.sin(t * 0.6) * 0.006); ctx.translate(-540, -960); SH[i](ctx, t, lt); ctx.restore(); } badge(ctx); ctx.restore(); }
  function scoreSound(k) { CUT.slice(1, -1).forEach((c) => k.play('swish', c, { gain: 0.05, minor: true })); }
  window.BEATS = SH.map((_, i) => ({ id: 'shot' + (i + 1), s: CUT[i], e: Math.min(DURATION, CUT[i + 1]) }));
  window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
  window.thumbnail = (ctx, Wc, Hc) => explainer(ctx, Wc, Hc, 31.2);
})();
