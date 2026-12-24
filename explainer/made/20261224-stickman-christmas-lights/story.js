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
  // ===================== me vs the christmas lights (original premise, gags and shots) =====================
  const WALLC = '#6f6488', WALLB = '#625879', SIDEWB = '#544a6b', FLC = '#8a6a55', RUG = '#9b4a52', RUG2 = '#86404a';
  const WIRE = '#2d4a33', WIRE2 = '#456e4c', BOXC = '#c9a26e', BOXD = '#a98250', TREE1 = '#3f8a57', TREE2 = '#33744a', POT = '#b5543e';
  const COLS = [[255, 86, 74], [255, 208, 70], [70, 172, 255], [92, 222, 118], [255, 118, 206]];
  const rgb = (k, a = 1) => `rgba(${k[0]},${k[1]},${k[2]},${a})`;
  const dimc = (k) => `rgb(${(k[0] * 0.55 + 40) | 0},${(k[1] * 0.55 + 40) | 0},${(k[2] * 0.55 + 45) | 0})`;
  const HS = 1.5, FL = 1580, HY = FL - 226, CORNER = 1090, FLX = 720;
  const MX = 430, BX = 230, TX = 840, OX = 600, OY = 1440, SPX = 300;
  // ---------- timeline (sound.py uses the same times) ----------
  const CUT = [0, 1.4, 2.5, 3.6, 5.0, 6.3, 7.6, 9.4, 10.4, 11.6, 12.8, 14.2, 15.5, 16.6, 18.0, 19.2, 20.5, 22.4, 23.5, 24.6, 25.8, 26.8, 28.6, 29.8, 31.0, 32.4, 33.6, 35.0, 36.4, 37.8, 39.4, 40.4, 42.0, 43.3, 45.01];
  const NARROW = 1.75, NECK = [2.85, 3.2], TUG0 = 3.9, ZIPIN = 5.3, PLANT = 6.7, PULL = [7.8, 9.3], SLIP = 10.0, BLENS = 11.3, SITTHUD = 11.65, BLAND = 12.1, LAUGH1 = 12.35,
    KICK = 13.4, YAY = 14.7, BWALL = 15.8, NARROW2 = 16.05, ROLLBACK = 16.35, FLAT = 17.35, POPUP = 18.6, IDEA = 19.4, SPIN0 = 19.7, SPINEND = 22.3, LANDHEAD = 22.8,
    LOOKDN = 23.9, IDEA2 = 24.2, HOPS = [24.9, 25.3, 25.7], PLUGIN = 26.3, LIT = 26.9, TADA = 28.75, FLICK = 29.95, BPOP = 30.45, DARK = 31.1, BLINKD = 31.8, GIG = 32.8,
    UNSPIN = [33.75, 34.8], TWIST = 35.3, NEWBULB = 35.65, THROW = 36.7, WRAPT = [36.85, 37.4], TREELIT = 37.5, SIGH = 38.3, WINK = 39.9, ZIP = [40.55, 41.15], FLYB = [41.1, 41.6], LID = 41.7,
    TWITCH = 42.5, WAH = 42.35, SIGH2 = 43.4, FLAPS = 43.65, LIFT = [43.95, 44.45];
  // ---------- props ----------
  function bulb(c, x, y, a, k, lit, s = 1) { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s);
    if (lit > 0.02) { const g = c.createRadialGradient(0, 8, 2, 0, 8, 46); g.addColorStop(0, rgb(k, 0.6 * lit)); g.addColorStop(1, rgb(k, 0)); c.fillStyle = g; c.fillRect(-46, -38, 92, 92); }
    rect(c, -7, -16, 14, 11, '#24362a', 3, 3); c.beginPath(); c.ellipse(0, 6, 9, 14, 0, 0, TAU); c.fillStyle = lit > 0.3 ? rgb([Math.min(255, k[0] + 40 * lit), Math.min(255, k[1] + 40 * lit), Math.min(255, k[2] + 40 * lit)]) : dimc(k); c.fill(); c.strokeStyle = INK; c.lineWidth = 3.5; c.stroke();
    ell(c, -3, 1, 2.5, 5, lit > 0.3 ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.35)', 0); c.restore(); }
  const tw = (t, i, lit) => lit * (0.72 + 0.28 * Math.sin(t * 7 + i * 1.9));
  // a polyline wire with bulbs; frac = how much of it is drawn; lit 0..1; dead = bulb index that stays dark
  function strand(c, pts, t, o = {}) { const seg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
    const frac = o.frac ?? 1, Lm = L * frac, gap = o.gap || 66, s = o.s || 1; if (Lm <= 1) return; const P = []; let d = 0; P.push(pts[0]);
    for (let i = 0; i < seg.length && d < Lm; i++) { if (d + seg[i] <= Lm) { P.push(pts[i + 1]); d += seg[i]; } else { const k = (Lm - d) / seg[i]; P.push([lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]); d = Lm; } }
    line(c, P, 11 * s); line(c, P, 5 * s, WIRE2);
    let acc = 0, n = 0; for (let i = 0; i < seg.length; i++) { const a = Math.atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0]);
      for (let q = (gap / 2 - acc % gap + gap) % gap; q < seg[i]; q += gap) { const dd = acc + q; if (dd > Lm) return; const u = q / seg[i], x = lerp(pts[i][0], pts[i + 1][0], u), y = lerp(pts[i][1], pts[i + 1][1], u);
        const side = n % 2 ? 1 : -1, lt = o.dead === n ? 0 : tw(t, n + (o.off || 0), o.lit || 0); bulb(c, x + Math.cos(a + side * 1.57) * 6, y + Math.sin(a + side * 1.57) * 6, a + side * 1.57 - 1.57 + (side > 0 ? Math.PI : 0), COLS[(n + (o.off || 0)) % 5], lt, s); n++; }
      acc += seg[i]; } }
  // the tangled ball with a face
  function ball(c, x, y, r, t, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); const sq = o.sq || 1; c.scale(sq, 1 / sq); const sp = o.spin || 0, s = r / 100;
    ell(c, 0, 0, r * 0.9, r * 0.88, '#24402b', 8 * s);
    for (let i = 0; i < 15; i++) { const ox = (hsh(i, 1) - 0.5) * r * 0.4, oy = (hsh(i, 2) - 0.5) * r * 0.4, rx = r * (0.5 + hsh(i, 3) * 0.45), ry = r * (0.25 + hsh(i, 4) * 0.45), ro = hsh(i, 5) * TAU + sp + Math.sin(t * 2 + i) * 0.04;
      c.save(); c.translate(ox, oy); c.rotate(ro); c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, TAU); c.strokeStyle = INK; c.lineWidth = 9 * s; c.stroke(); c.strokeStyle = i % 2 ? WIRE2 : WIRE; c.lineWidth = 4.5 * s; c.stroke(); c.restore(); }
    for (let i = 0; i < 16; i++) { const ox = (hsh(i, 1) - 0.5) * r * 0.4, oy = (hsh(i, 2) - 0.5) * r * 0.4, rx = r * (0.5 + hsh(i, 3) * 0.45), ry = r * (0.25 + hsh(i, 4) * 0.45), ro = hsh(i, 5) * TAU + sp, a = hsh(i, 6) * TAU;
      const px = ox + Math.cos(ro) * Math.cos(a) * rx - Math.sin(ro) * Math.sin(a) * ry, py = oy + Math.sin(ro) * Math.cos(a) * rx + Math.cos(ro) * Math.sin(a) * ry;
      if (o.face !== false && Math.abs(px) < r * 0.5 && py > -r * 0.4 && py < r * 0.35) continue; bulb(c, px, py, a + ro, COLS[i % 5], tw(t, i, o.lit || 0), s * 1.1); }
    if (o.face !== false) { const e = o.eyes || 'open', [lx, ly] = o.look || [0, 0], R = r * 0.21, bl = e === 'open' && (t * 0.9 + 0.5) % 2.9 < 0.1;
      for (const u of [-1, 1]) { const ex = u * r * 0.25, ey = -r * 0.12;
        if (e === 'shut' || bl || (e === 'wink' && u > 0)) line(c, [[ex - R * 0.8, ey + 2], [ex, ey + R * 0.4], [ex + R * 0.8, ey + 2]], 7 * s);
        else if (e === 'happy') line(c, [[ex - R * 0.8, ey + R * 0.3], [ex, ey - R * 0.4], [ex + R * 0.8, ey + R * 0.3]], 7 * s);
        else if (e === 'dizzy') { c.save(); c.translate(ex, ey); c.rotate(t * 9 * u); line(c, [[-R * 0.6, -R * 0.6], [R * 0.6, R * 0.6]], 7 * s); line(c, [[R * 0.6, -R * 0.6], [-R * 0.6, R * 0.6]], 7 * s); c.restore(); }
        else { const RR = e === 'wide' ? R * 1.25 : R, ry = e === 'narrow' ? RR * 0.55 : RR * 1.1; ell(c, ex, ey, RR, ry, '#fff', 6 * s); ell(c, ex + lx * s * 0.5, ey + ly * s * 0.5, R * 0.38, Math.min(R * 0.38, ry * 0.7), INK, 0);
          if (e === 'narrow' || e === 'angry') line(c, [[ex - R * 1.1 * u, ey - R * 1.15], [ex + R * 1.0 * u, ey - R * 0.55]], 8 * s);
          if (e === 'smug' && u > 0) line(c, [[ex - R, ey - R * 1.35], [ex + R, ey - R * 1.6]], 7 * s); } }
      const m = o.mouth || 'smirk', my = r * 0.3; c.fillStyle = '#5a2a30';
      if (m === 'laugh') { const k = Math.abs(Math.sin(t * 22)); c.beginPath(); c.moveTo(-r * 0.26, my - 6 * s); c.quadraticCurveTo(0, my + (16 + k * 20) * s, r * 0.26, my - 6 * s); c.closePath(); c.fill(); c.strokeStyle = INK; c.lineWidth = 6 * s; c.stroke(); }
      else if (m === 'grin') { c.beginPath(); c.moveTo(-r * 0.28, my - 8 * s); c.quadraticCurveTo(0, my + 34 * s, r * 0.28, my - 8 * s); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6 * s; c.stroke(); }
      else if (m === 'o') ell(c, 0, my + 4 * s, 13 * s, 16 * s, '#5a2a30', 6 * s);
      else if (m === 'grit') { rect(c, -r * 0.24, my - 12 * s, r * 0.48, 26 * s, '#fff', 5 * s, 6 * s); line(c, [[-r * 0.24, my + s], [r * 0.24, my + s]], 3 * s); }
      else { c.beginPath(); c.moveTo(-r * 0.2, my); c.quadraticCurveTo(r * 0.05, my + 14 * s, r * 0.24, my - 10 * s); c.strokeStyle = INK; c.lineWidth = 7 * s; c.stroke(); } }
    c.restore(); }
  function plugP(c, x, y, s = 1, r = 0) { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); line(c, [[-9, -36], [-9, -20]], 7, '#c9ccd4'); line(c, [[9, -36], [9, -20]], 7, '#c9ccd4'); rect(c, -22, -22, 44, 38, '#2f4a35', 6, 8); c.restore(); }
  function box(c, x, o = {}) { const y = FL, w = 250, h = 160; const fl = o.flaps ?? 1;
    if (fl > 0.05) { for (const u of [-1, 1]) poly(c, [[x + u * w / 2, y - h], [x + u * (w / 2 + 70 * fl), y - h - 90 * fl], [x + u * (8 + 40 * (1 - fl)), y - h - 100 * fl], [x + u * 4, y - h]], BOXD, 6); }
    rect(c, x - w / 2, y - h, w, h, BOXC, 7, 6); if (fl <= 0.05) line(c, [[x, y - h], [x, y - h + 40]], 5); line(c, [[x - w / 2, y - h + 34], [x + w / 2, y - h + 34]], 4, 'rgba(0,0,0,.18)');
    c.save(); c.font = '700 44px "Fredoka"'; c.textAlign = 'center'; c.fillStyle = '#5b3d22'; c.fillText('LIGHTS', x, y - 52); c.restore(); }
  function outlet(c, plugged) { rect(c, OX - 40, OY - 62, 80, 124, '#ecebe2', 6, 10); for (const dy of [-26, 26]) { rect(c, OX - 14, dy + OY - 12, 7, 20, INK, 0, 2); rect(c, OX + 7, dy + OY - 12, 7, 20, INK, 0, 2); }
    if (plugged) plugP(c, OX, OY + 50, 1, Math.PI); }
  const hwAt = (y) => lerp(230, 40, clamp((FL - 140 - y) / 560));
  const treePts = () => { const p = []; for (let j = 0; j < 7; j++) { const y = FL - 160 - j * 86, w = hwAt(y) * 0.92; p.push([j % 2 ? TX + w : TX - w, y], [j % 2 ? TX - w * 0.6 : TX + w * 0.6, y - 43]); } return p; };
  function tree(c, t, o = {}) { c.save(); c.translate(TX, FL); c.rotate(o.lean || 0); c.translate(-TX, -FL);
    rect(c, TX - 22, FL - 150, 44, 70, '#7a4b30', 6, 4); poly(c, [[TX - 90, FL - 100], [TX + 90, FL - 100], [TX + 70, FL], [TX - 70, FL]], POT, 7);
    for (let k = 0; k < 4; k++) { const by = FL - 120 - k * 140, hw = 250 - k * 50, ty = by - 270; c.beginPath(); c.moveTo(TX - hw, by); for (let q = 0; q <= 6; q++) c.quadraticCurveTo(TX - hw + (q - 0.5) * hw / 3, by + 18, TX - hw + q * hw / 3, by); c.lineTo(TX, ty); c.closePath(); c.fillStyle = k % 2 ? TREE2 : TREE1; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.lineJoin = 'round'; c.stroke(); }
    if (o.lights) strand(c, treePts(), t, { frac: o.lights, lit: o.lit || 0, gap: 60 });
    c.restore(); }
  const TOPY = FL - 120 - 3 * 140 - 270; // tree tip
  function room(c, t, o = {}) {
    c.fillStyle = WALLC; c.fillRect(-1500, -1500, 5000, 5000);
    for (let i = -10; i < 30; i++) line(c, [[i * 110, -1500], [i * 110, FL]], 3, 'rgba(255,255,255,.04)');
    c.fillStyle = SIDEWB; c.fillRect(CORNER, -1500, 3000, 5000); line(c, [[CORNER, -1500], [CORNER, FL]], 8);
    c.fillStyle = WALLB; c.fillRect(-1500, FL - 70, CORNER + 1500, 70); line(c, [[-1500, FL - 70], [CORNER, FL - 70]], 6);
    c.fillStyle = FLC; c.fillRect(-1500, FL, 5000, 1500); line(c, [[-1500, FL], [3500, FL]], 8); for (let i = -6; i < 20; i++) line(c, [[i * 150, FL + 4], [i * 150 - 60, 2400]], 4, 'rgba(0,0,0,.12)');
    ell(c, 560, FL + 110, 520, 70, RUG, 6); ell(c, 560, FL + 110, 430, 48, null, 0); line(c, [[140, FL + 110], [980, FL + 110]], 4, RUG2);
    // window: night, falling snow
    rect(c, 70, 560, 360, 380, '#1d2547', 9, 8); c.save(); c.beginPath(); c.rect(74, 564, 352, 372); c.clip(); for (let i = 0; i < 26; i++) { const y = 560 + ((hsh(i, 7) * 380 + t * (40 + hsh(i) * 50)) % 380), x = 80 + hsh(i, 8) * 340 + Math.sin(t * 1.5 + i) * 10; ell(c, x, y, 5 + hsh(i) * 4, 5 + hsh(i) * 4, '#fff', 0); }
    c.fillStyle = '#e9eef5'; c.beginPath(); c.moveTo(70, 940); c.quadraticCurveTo(250, 880, 430, 925); c.lineTo(430, 940); c.fill(); c.restore();
    line(c, [[250, 560], [250, 940]], 8); line(c, [[70, 750], [430, 750]], 8); rect(c, 50, 940, 400, 22, '#d8cbb0', 7, 4);
    if (o.outlet !== false) outlet(c, o.plugged); if (o.box !== false) box(c, BX, { flaps: o.flaps ?? 1 }); }
  const dark = (c, a) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = `rgba(8,8,24,${a})`; c.fillRect(0, 0, 4000, 4000); c.restore(); };
  function hw(c, h) { const inv = c.getTransform().inverse(); const p = h.m.transformPoint(new DOMPoint(h.x, h.y)); const q = inv.transformPoint(p); return [q.x, q.y]; }
  const toLoc = (x, y, r, wx, wy) => { const dx = (wx - x) / HS, dy = (wy - y) / HS; return [dx * Math.cos(r) + dy * Math.sin(r), -dx * Math.sin(r) + dy * Math.cos(r)]; };
  const headW = (x, y, s, r) => [x + Math.sin(r) * 228 * s, y - Math.cos(r) * 228 * s];
  function guy(c, t, x, o = {}) { const y = (o.y ?? HY) + (o.dy || 0), rot = o.rot || 0; const h = stick(c, x, y, HS, rot, o, t); return { h, x, y, rot }; }
  // the burrito of lights: from the floor up to frac of the way to his neck; lit 0..1; dead bulb
  function cocoon(c, t, x, frac, o = {}) { const top = lerp(FL + 4, HY - 200, frac), y0 = (o.y ?? HY) - HY + FL + 4, tp = (o.y ?? HY) - HY + top; if (frac < 0.02) return []; const w = 92 + (o.wob || 0);
    c.save(); c.translate(x, 0); c.scale(o.sx || 1, 1); rect(c, -w, tp, 2 * w, y0 - tp, '#27442e', 8, 60); const bl = []; let n = 0;
    for (let yy = y0 - 40; yy > tp + 20; yy -= 46) { const pts = []; for (let k = 0; k <= 8; k++) { const u = k / 8; pts.push([lerp(-w + 10, w - 10, u), yy + Math.sin(u * Math.PI * 2 + yy * 0.05) * 10 + (u - 0.5) * 16]); } line(c, pts, 10); line(c, pts, 4.5, WIRE2);
      for (const u of [0.18, 0.5, 0.82]) { const k = n; bl.push(k); const px = lerp(-w + 10, w - 10, ((u + (yy / 46 | 0) * 0.13) % 0.9) + 0.05), py = yy + 8; bulb(c, px, py, Math.sin(k) * 0.4, COLS[k % 5], o.dead === k ? (o.flick || 0) : tw(t, k, o.lit || 0), 1.05); n++; } }
    c.restore(); return bl; }
  // the wrapped man: stick (arms down, under the wrap) + cocoon + head on top
  function burrito(c, t, x, o = {}) { const st = Object.assign({ noLegs: false, armL: [-0.12, 0], armR: [0.12, 0], legL: [-0.04, 0], legR: [0.04, 0] }, o.st || {}); const y = o.y ?? HY;
    const h = stick(c, x, y, HS, o.rot || 0, st, t); cocoon(c, t, x, o.frac ?? 1, o); if (o.mitt) { const mx = x + 98 * (o.sx || 1), my = y + 30; ell(c, mx, my, 22, 22, SKIN, 7); if (o.plug) plugP(c, mx + 34, my, 1, 1.57); }
    return { x, y }; }
  const sit = (c, t, x, o = {}) => { const y = FL - 30; const h = stick(c, x, y, HS, 0, Object.assign({ legL: [1.45, 0.05], legR: [1.6, -0.05], armL: [-0.7, -0.3], armR: [0.6, 0.4] }, o), t); mitts(c, h); return { x, y }; };
  const badgeStr = 'me vs the christmas lights';
  // ---------- scenes ----------
  // frame 0: in the living room, holding the tangle up; bare tree; open box
  function hold(c, t, o = {}) { room(c, t, { flaps: o.flaps ?? 1 }); tree(c, t); const by = HY - 140 + Math.sin(t * 3) * 4, bx = MX + 18;
    const r = guy(c, t, MX, Object.assign({ eyes: 'smug', mouth: 'smirk', look: [10, 16], hR: [78, -92], hL: [-56, -92] }, o.st || {}));
    if (!o.noBall) { strand(c, [[bx + 70, by + 40], [bx + 92, by + 120], [bx + 70, by + 180]], t, { gap: 70 }); plugP(c, bx + 70, by + 214, 1, Math.PI + Math.sin(t * 3) * 0.2);
      ball(c, bx, by, 96, t, Object.assign({ eyes: 'smug', mouth: 'smirk', look: [-22, -14], rot: Math.sin(t * 3.1) * 0.06, sq: 1 + Math.sin(t * 6) * 0.02 }, o.ball || {})); }
    mitts(c, r.h); return r; }
  function openShot(c, t, lt) { c.save(); cam(c, 545, 1215, 1.66 + lt * 0.03, 0, 0, t); hold(c, t); for (let i = 0; i < 3; i++) { const a = -2.2 + i * 0.5; line(c, [[MX + 18 + Math.cos(a + 3.6) * 125, HY - 140 + Math.sin(a + 3.6) * 125], [MX + 18 + Math.cos(a + 3.6) * 158, HY - 140 + Math.sin(a + 3.6) * 158]], 6, '#fff'); } c.restore(); }
  function loopShot(c, t, lt) { c.save(); cam(c, 545, 1215, 1.66 + lt * 0.03, 0, 0, t);
    if (t < LIFT[0]) { room(c, t, { box: false }); tree(c, t); const fl = eout(win(t, FLAPS - 0.1, FLAPS + 0.2)); const bend = t < FLAPS - 0.3 ? 0 : 0.35 * eio(win(t, FLAPS - 0.3, FLAPS));
      if (fl > 0.4) ball(c, BX, FL - 150, 70, t, { eyes: 'smug', mouth: 'smirk', look: [20, -10] }); box(c, BX, { flaps: fl });
      const r = guy(c, t, MX, { rot: -bend, eyes: t < FLAPS ? 'shut' : 'open', mouth: t < FLAPS ? 'o' : 'flat', look: [-20, 20], hR: t < FLAPS - 0.3 ? [40, -40] : [-110, -20], hL: t < FLAPS - 0.3 ? [-40, -40] : [-130, 0] }); mitts(c, r.h); if (t < FLAPS) steam(c, MX - 60, HY - 380, t, 0.6); }
    else { const u = eout(win(t, LIFT[0], LIFT[1])); if (u < 1) { room(c, t); tree(c, t); const bx = lerp(BX + 20, MX + 18, u), by = lerp(FL - 150, HY - 140, u); const r = guy(c, t, MX, { rot: -0.35 * (1 - u), eyes: 'smug', mouth: 'smirk', look: [10, 16], hR: [lerp(-100, 78, u), lerp(-30, -92, u)], hL: [lerp(-140, -56, u), lerp(-10, -92, u)] }); ball(c, bx, by, lerp(70, 96, u), t, { eyes: 'smug', mouth: 'smirk', look: [-22, -14] }); mitts(c, r.h); }
      else hold(c, t); }
    c.restore(); }
  const SH = [
    // 1 WIDE frame 0
    (c, t, lt) => openShot(c, t, lt),
    // 2 MACRO the tangle: its eyes slide to the lens, narrow. Smirk
    (c, t, lt) => { c.save(); cam(c, MX + 18, HY - 150, 3.5 + lt * 0.25, -0.05, 0, t); hold(c, t, { st: { eyes: 'open', mouth: 'flat', look: [10, 16], hR: [78, -92], hL: [-56, -92] }, ball: { eyes: t > NARROW ? 'narrow' : 'smug', look: t > NARROW ? [6, 4] : [-20, -8], mouth: t > NARROW + 0.2 ? 'grin' : 'smirk' } }); c.restore(); },
    // 3 MACRO his eyes: squint. Neck crack left, right
    (c, t, lt) => { const tl = t < NECK[0] ? 0 : t < NECK[1] ? -0.25 : 0.25; c.save(); cam(c, MX, HY - 330, 3.2 + lt * 0.2, 0.06, shakeAt(t, NECK[0], 5, 0.15) + shakeAt(t, NECK[1], 5, 0.15), t); hold(c, t, { st: { eyes: 'squint', mouth: 'grit', look: [14, 10], tilt: tl } }); c.restore(); },
    // 4 MED: he pinches the plug end and pulls. A bit of wire comes out
    (c, t, lt) => { const u = eio(win(t, TUG0, 4.8)); c.save(); cam(c, MX + 120, HY - 200, 2.1 + lt * 0.1, 0, 0, t); room(c, t); tree(c, t); const bx = MX - 30, by = HY - 190;
      const r = guy(c, t, MX, { eyes: 'smug', mouth: 'smirk', look: [24, 6], hL: [-40, -120], hR: [lerp(62, 150, u), lerp(-110, -70, u)] }); const [px, py] = hw(c, r.h[1]);
      strand(c, [[bx + 70, by + 10], [lerp(bx + 80, px - 20, 0.5), (by + py) / 2 + 40 * u], [px, py]], t, { gap: 60 }); ball(c, bx, by, 95, t, { eyes: u > 0.5 ? 'narrow' : 'open', look: [20, 4], mouth: 'flat', rot: -0.1 * u }); plugP(c, px + 18, py, 1, 1.57); mitts(c, r.h); c.restore(); },
    // 5 CU the tangle: ZIP, the wire snaps back in and yanks his hand. Grin
    (c, t, lt) => { const z = t > ZIPIN, u = z ? 1 - eout(win(t, ZIPIN, ZIPIN + 0.14)) : 1; c.save(); cam(c, MX + 40, HY - 200, 3.0 + lt * 0.15, 0.08, shakeAt(t, ZIPIN, 14, 0.25), t); room(c, t); tree(c, t); const bx = MX - 30, by = HY - 190;
      const r = guy(c, t, MX, { eyes: z ? 'wide' : 'smug', mouth: z ? 'o' : 'smirk', look: [-10, 6], hL: [-40, -120], hR: [lerp(40, 150, u), lerp(-120, -70, u)] }); const [px, py] = hw(c, r.h[1]);
      strand(c, [[bx + 70, by + 10], [px, py]], t, { gap: 60 }); ball(c, bx, by, z ? 92 : 95, t, { eyes: z ? 'happy' : 'narrow', mouth: z ? 'laugh' : 'grit', look: [20, 4], sq: z ? 1 + 0.1 * dec(t, ZIPIN, 8) * Math.sin(t * 60) : 1 }); plugP(c, px + 18, py, 1, 1.57); mitts(c, r.h);
      if (z && t < ZIPIN + 0.25) for (let i = 0; i < 4; i++) line(c, [[px + 60 + i * 20, py - 30 + i * 20], [px + 160 + i * 20, py - 40 + i * 20]], 6, '#fff'); if (t > ZIPIN - 0.6 && t < ZIPIN) strain(c, bx, by, t, 110); c.restore(); },
    // 6 LOW ANGLE HERO: wire round his fist, feet planted, glare
    (c, t, lt) => { c.save(); cam(c, MX + 40, HY - 140, 1.9 + lt * 0.12, -0.12, shakeAt(t, PLANT, 10, 0.2), t); room(c, t); tree(c, t); const st = t > PLANT;
      const r = guy(c, t, MX, { eyes: 'angry', mouth: 'grit', look: [24, 0], hR: [110, -90], hL: [90, -100], legL: st ? [-0.35, 0.05] : [-0.15, 0.05], legR: st ? [0.35, -0.05] : [0.15, -0.05] }); const [px, py] = hw(c, r.h[1]);
      for (let k = 0; k < 3; k++) ell(c, px, py + (k - 1) * 10, 24, 8, null, 6); strand(c, [[px + 10, py], [px + 220, py + 60], [px + 420, FL - 40]], t, { gap: 66 }); mitts(c, r.h); c.restore(); },
    // 7 WIDE tug of war: the tangle hooks the tree. He leans back... the tree leans
    (c, t, lt) => { const u = win(t, PULL[0], PULL[1]), j = Math.sin(t * 40) * 4 * u; c.save(); cam(c, 470, 1330, 1.25 + lt * 0.04, 0, j * 0.6, t); room(c, t); const lean = -0.09 * eio(u);
      tree(c, t, { lean }); const bx = 690, by = FL - 86, x = 420 - 30 * u, rot = -0.42;
      const r = guy(c, t, x, { y: FL - 222 + 6, rot, eyes: u > 0.5 ? 'bulge' : 'angry', mouth: 'grit', red: u * 0.8, look: [26, 0], legL: [0.62, 0.05], legR: [0.78, -0.12], hR: toLoc(x, FL - 216, rot, x + 230, FL - 300), hL: toLoc(x, FL - 216, rot, x + 200, FL - 310), sweat: u > 0.4 ? 1 : 0 }); const [px, py] = hw(c, r.h[1]);
      strand(c, [[px, py], [bx - 90, by - 20 + j]], t, { gap: 64 }); strand(c, [[bx + 70, by - 30], [TX - 70, FL - 120 + Math.sin(lean) * 40]], t, { gap: 60, off: 2 });
      ball(c, bx + j, by, 90, t, { eyes: 'angry', mouth: 'grit', look: [-20, 0], sq: 1 + 0.12 * u }); mitts(c, r.h); if (u > 0.2) strain(c, x + 30, FL - 520, t, 70); c.restore(); },
    // 8 MACRO the fist: the plug slips... out
    (c, t, lt) => { const s = t > SLIP; c.save(); cam(c, 540, 1250, 2.7 + lt * 0.2, 0.1, Math.sin(t * 40) * 4, t); room(c, t); tree(c, t, { lean: -0.09 }); const x = 360, rot = -0.42;
      const r = guy(c, t, x, { y: FL - 216, rot, eyes: s ? 'wide' : 'bulge', mouth: s ? 'o' : 'grit', red: 0.8, look: [26, 0], legL: [0.62, 0.05], legR: [0.78, -0.12], hR: toLoc(x, FL - 216, rot, x + 230, FL - 300), hL: toLoc(x, FL - 216, rot, x + 200, FL - 310) }); const [px, py] = hw(c, r.h[1]);
      const q = s ? (t - SLIP) * 4 : clamp((t - 9.6) / 0.4) * 0.15; const ex = px + 40 + q * 600, ey = py + q * 120; strand(c, [[ex, ey], [ex + 400, ey + 140]], t, { gap: 64 }); plugP(c, ex - 30, ey, 1.1, -1.57);
      mitts(c, r.h); if (s) for (let i = 0; i < 3; i++) line(c, [[px - 30 - i * 30, py - 40 + i * 30], [px - 120 - i * 30, py - 40 + i * 30]], 6, '#fff'); c.restore(); },
    // 9 AT THE LENS: the tangle slingshots back. SMACK
    (c, t, lt) => { const u = clamp((t - 10.4) / (BLENS - 10.4)), hit = t > BLENS; c.save(); cam(c, 540, 960, 1, 0, shakeAt(t, BLENS, 40, 0.35), t); c.fillStyle = WALLC; c.fillRect(-300, -300, 1700, 2600); speed(c, 540, 960, 30, t, 'rgba(255,255,255,.45)');
      if (!hit) ball(c, lerp(700, 540, u), lerp(1150, 980, u), lerp(200, 480, Math.pow(u, 2.2)), t, { eyes: 'happy', mouth: 'grin', spin: u * 4 }); else { ball(c, 540, 980, 520, t, { eyes: 'dizzy', mouth: 'o', sq: 1.12 }); c.save(); c.translate(560, 800); for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + 0.2, rr = 320 + hsh(i) * 480; line(c, [[Math.cos(a) * 50, Math.sin(a) * 50], [Math.cos(a + 0.1) * rr * 0.5, Math.sin(a + 0.1) * rr * 0.5], [Math.cos(a) * rr, Math.sin(a) * rr]], 9, '#fff'); } c.restore(); }
      c.restore(); },
    // 10 WIDE: he's on his butt. The tangle drops on his head. It laughs
    (c, t, lt) => { c.save(); cam(c, 470, 1300, 1.6 + lt * 0.06, 0.03, shakeAt(t, SITTHUD, 14, 0.25) + shakeAt(t, BLAND, 8, 0.2), t); room(c, t); tree(c, t, { lean: -0.09 * dec(t, 11.6, 3) * Math.cos((t - 11.6) * 9) });
      const x = 300, r = sit(c, t, x, { eyes: t > BLAND ? 'dizzy' : 'wide', mouth: t > BLAND ? 'wobble' : 'o', look: [0, -20] }); const [hx, hy] = headW(x, FL - 30, HS, 0);
      const by = t < BLAND ? lerp(700, hy - 170, ein(win(t, 11.6, BLAND))) : hy - 165 + Math.sin((t - BLAND) * 30) * 6 * dec(t, BLAND, 5); ball(c, hx, by, 80, t, { eyes: t > LAUGH1 ? 'happy' : 'open', mouth: t > LAUGH1 ? 'laugh' : 'o', sq: t > BLAND && t < BLAND + 0.12 ? 1.15 : 1 });
      strand(c, [[hx + 60, by + 30], [hx + 170, FL - 40], [hx + 420, FL - 20]], t, { gap: 66 }); if (t > BLAND) stars(c, hx, hy - 60, t, 140); c.restore(); },
    // 11 MED: new plan. Foot on the plug end, a kick: the tangle rolls away
    (c, t, lt) => { const k = t > KICK, u = win(t, KICK, 14.2), bx = MX + 210 + eout(u) * 380, x = MX; c.save(); cam(c, MX + 160, 1340, 1.6 + lt * 0.06, 0, shakeAt(t, KICK, 8, 0.2), t); room(c, t); tree(c, t);
      const kick = k ? -0.9 * dec(t, KICK, 4) + 0.1 : t > KICK - 0.35 ? -0.5 * win(t, KICK - 0.35, KICK) : 0; const r = guy(c, t, x, { eyes: 'smug', mouth: 'smirk', look: [24, 10], legL: [-0.15 - kick * -1.3, 0.05 + (k ? 0.2 : 0)], legR: [0.15, -0.05], armL: [-0.5, -0.4], armR: [0.6, 0.3] }); mitts(c, r.h);
      plugP(c, x + 40, FL - 30, 1, 1.57); const rr = 90 - 15 * u; strand(c, [[x + 64, FL - 30], [x + 120, FL - 12], [bx - rr * 0.6, FL - 20]], t, { gap: 60 }); ball(c, bx, FL - rr, rr, t, { eyes: k ? 'wide' : 'narrow', mouth: k ? 'o' : 'smirk', look: [20, 0], spin: (bx - MX) / rr, rot: 0 });
      if (k && t < KICK + 0.25) burst(c, MX + 200, FL - 120, 60, 7, 6); c.restore(); },
    // 12 LOW TRACKING at floor level: it rolls away, unspooling. He cheers
    (c, t, lt) => { const u = win(t, 14.2, BWALL), bx = lerp(MX + 590, CORNER - 70, u), rr = lerp(75, 66, u); c.save(); cam(c, (bx + MX) / 2 - 30, FL - 280, 1.35, 0.06, Math.sin(t * 50) * 2, t); room(c, t); tree(c, t);
      const r = guy(c, t, MX, { eyes: 'happy', mouth: 'grin', look: [20, 0], hR: t > YAY ? [70, -300] : [80, -60], hL: t > YAY ? [-70, -300] : [-80, -60], dy: t > YAY ? -Math.abs(Math.sin((t - YAY) * 9)) * 20 : 0 }); mitts(c, r.h);
      strand(c, [[MX + 64, FL - 30], [MX + 140, FL - 12], [bx - rr, FL - 14]], t, { gap: 60 }); ball(c, bx, FL - rr, rr, t, { eyes: 'dizzy', mouth: 'o', spin: (bx - MX) / rr * 1.5 }); for (let i = 0; i < 3; i++) line(c, [[bx - 110 - i * 40, FL - 100 + i * 40], [bx - 200 - i * 40, FL - 100 + i * 40]], 6, 'rgba(255,255,255,.7)'); c.restore(); },
    // 13 CU: BONK into the wall. Its eyes narrow. It rolls back
    (c, t, lt) => { const b = t > BWALL, back = t > ROLLBACK ? ein(win(t, ROLLBACK, 16.6)) : 0, bx = CORNER - 66 - back * 160, rr = 66; c.save(); cam(c, CORNER - 60, FL - 200, 2.4 + lt * 0.2, 0.08, shakeAt(t, BWALL, 16, 0.3), t); room(c, t); tree(c, t);
      strand(c, [[CORNER - 700, FL - 14], [bx - rr, FL - 14]], t, { gap: 60 }); ball(c, bx, FL - rr, rr, t, { eyes: t > NARROW2 ? 'narrow' : 'dizzy', mouth: t > NARROW2 ? 'grin' : 'o', look: [-20, 0], sq: b && t < BWALL + 0.15 ? 0.8 : 1, spin: -back * 3 }); if (b && t < BWALL + 0.3) burst(c, CORNER, FL - 70, 60, 8, 6); c.restore(); },
    // 14 WIDE low angle: it rolls back, rewinding and growing. He runs. FLAT
    (c, t, lt) => { const u = win(t, 16.6, FLAT), bx = t < FLAT ? lerp(CORNER - 230, FLX, ein(u)) : lerp(FLX, 230, eout(win(t, FLAT, 18.0))), rr = t < FLAT ? lerp(66, 125, u) : 125; c.save(); cam(c, 600, 1330, 1.22 + lt * 0.04, -0.06, shakeAt(t, FLAT, 24, 0.4), t); room(c, t); tree(c, t);
      const ph = t * 16; if (t < FLAT) { const r = guy(c, t, FLX + 60 - (t > 16.9 ? (t - 16.9) * 120 : 0), { rot: t > 16.9 ? -0.2 : 0, eyes: 'fear', mouth: 'scream', look: [30, 0], legL: t > 16.9 ? [-0.6 * Math.sin(ph), 0.3] : [-0.15, 0.05], legR: t > 16.9 ? [0.6 * Math.sin(ph), -0.1] : [0.15, -0.05], hR: [100, -240], hL: [-80, -240] }); mitts(c, r.h); }
      else { const h = stick(c, FLX, FL - 10, HS, -1.57, { sx: 0.28, eyes: 'dizzy', mouth: 'flat' }, t); mitts(c, h); }
      strand(c, [[1000, FL - 14], [bx + rr, FL - 14]], t, { gap: 60 }); ball(c, bx, FL - rr, rr, t, { eyes: 'angry', mouth: 'grin', look: [-20, 0], spin: -bx / rr }); if (t > FLAT && t < FLAT + 0.3) burst(c, FLX - 200, FL - 40, 90, 9, 8); c.restore(); },
    // 15 CU: flat as paper. Blink. POP, he springs back up. It laughs
    (c, t, lt) => { const p = t > POPUP; c.save(); cam(c, 540, FL - 260, 1.85 + lt * 0.1, 0.04, shakeAt(t, POPUP, 10, 0.2), t); room(c, t); tree(c, t); ball(c, 240, FL - 125, 125, t, { eyes: 'happy', mouth: 'laugh', look: [20, 0] });
      if (!p) { const h = stick(c, FLX, FL - 10, HS, -1.57, { sx: 0.28, eyes: (t % 0.8) < 0.1 ? 'shut' : 'open', mouth: 'flat', look: [0, -10] }, t); mitts(c, h); }
      else { const q = t - POPUP, sy = 1 + Math.sin(q * 25) * 0.35 * Math.exp(-q * 5); const r = guy(c, t, 580, { sy, sx: 1 / Math.sqrt(sy), eyes: 'dizzy', mouth: 'wobble', look: [0, 0], armL: [-0.6, -0.3], armR: [0.6, 0.3] }); mitts(c, r.h); if (q < 0.25) burst(c, 580, HY - 200, 160, 10, 8); stars(c, 580, HY - 470, t, 110); }
      c.restore(); },
    // 16 MED: idea. He grabs the end with both hands... and starts to spin
    (c, t, lt) => { const sp = t > SPIN0, ph = sp ? (t - SPIN0) * (t - SPIN0) * 14 : 0, sx = Math.cos(ph); c.save(); cam(c, SPX + 160, 1250, 1.75 + lt * 0.1, 0, 0, t); room(c, t); tree(c, t); const bx = SPX + 330;
      const r = guy(c, t, SPX, { sx: Math.abs(sx) < 0.2 ? 0.2 * Math.sign(sx || 1) : sx, eyes: t > IDEA ? 'happy' : 'squint', mouth: t > IDEA ? 'grin' : 'flat', look: [24, 10], hR: [100, -110], hL: [80, -100] }); const [px, py] = hw(c, r.h[1]);
      strand(c, [[px, py], [bx - 50, FL - 80]], t, { gap: 60 }); ball(c, bx, FL - 90, 90, t, { eyes: sp ? 'wide' : 'narrow', mouth: 'o', look: [-24, -10], spin: ph * 0.3 }); mitts(c, r.h); if (t > IDEA && t < SPIN0) sparkle(c, SPX - 120, HY - 450, t, 1.4); c.restore(); },
    // 17 WIDE: faster and faster. The wire winds onto HIM. The tangle shrinks to just its face
    (c, t, lt) => { const ph = (t - SPIN0) * (t - SPIN0) * 14, sx = Math.cos(ph), u = eio(win(t, 20.5, SPINEND)), rr = lerp(85, 40, u), bx = lerp(SPX + 300, SPX + 140, u); c.save(); cam(c, SPX + 120, 1260, 1.35 + lt * 0.04, 0, Math.sin(t * 50) * 3, t); room(c, t); tree(c, t);
      const r = guy(c, t, SPX, { sx: Math.abs(sx) < 0.2 ? 0.2 * Math.sign(sx || 1) : sx, eyes: 'dizzy', mouth: 'grin', look: [0, 0], hR: [100, -110], hL: [80, -100] }); cocoon(c, t, SPX, u * 0.97, { sx: Math.abs(sx) * 0.3 + 0.7 }); const [px, py] = hw(c, r.h[1]);
      strand(c, [[px, py], [bx - rr, FL - rr]], t, { gap: 60 }); ball(c, bx, FL - rr - Math.abs(Math.sin(t * 20)) * 20, rr, t, { eyes: 'dizzy', mouth: 'o', spin: ph }); mitts(c, r.h);
      for (let i = 0; i < 4; i++) { c.save(); c.translate(SPX, HY - 140 + i * 90); c.scale(1, 0.25); c.beginPath(); c.arc(0, 0, 170, t * 20 + i, t * 20 + i + 2.2); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 9; c.stroke(); c.restore(); } c.restore(); },
    // 18 CU: he stops. A burrito of lights. The little face lands on his head
    (c, t, lt) => { const u = win(t, 22.4, LANDHEAD), sw = Math.sin(t * 5) * 0.06; c.save(); cam(c, SPX + 20, HY - 260, 2.1 + lt * 0.1, 0.04, shakeAt(t, LANDHEAD, 8, 0.2), t); room(c, t); tree(c, t);
      burrito(c, t, SPX, { rot: sw, st: { eyes: 'dizzy', mouth: 'wobble' } }); const [hx, hy] = headW(SPX, HY, HS, sw); const bx = lerp(SPX + 160, hx, u), by = t < LANDHEAD ? lerp(FL - 40, hy - 150, u) - Math.sin(u * Math.PI) * 260 : hy - 150;
      ball(c, bx, by, 44, t, { eyes: t > LANDHEAD ? 'smug' : 'wide', mouth: 'smirk', look: [0, 10], sq: t > LANDHEAD && t < LANDHEAD + 0.12 ? 1.2 : 1, spin: t < LANDHEAD ? u * 8 : 0 }); stars(c, hx, hy - 60, t, 150); c.restore(); },
    // 19 MACRO his eyes: dizzy... looks down at the plug in his hand... idea
    (c, t, lt) => { c.save(); cam(c, SPX + 20, HY - 330, 3.0 + lt * 0.25, -0.05, 0, t); room(c, t); tree(c, t); const ok = t > IDEA2; burrito(c, t, SPX, { st: { eyes: t < LOOKDN ? 'dizzy' : ok ? 'happy' : 'open', mouth: ok ? 'grin' : 'flat', look: [16, 30] }, mitt: 1, plug: 1 });
      const [hx, hy] = headW(SPX, HY, HS, 0); ball(c, hx, hy - 150, 44, t, { eyes: 'smug', mouth: 'smirk', look: [0, 10] }); if (ok) sparkle(c, hx + 160, hy - 120, t, 1.3); c.restore(); },
    // 20 MED tracking: he hops to the socket. boing boing boing
    (c, t, lt) => { const u = win(t, 24.7, 25.8), x = lerp(SPX, OX - 150, u), hop = Math.abs(Math.sin((t - 24.7) * Math.PI / 0.4)) * 70; c.save(); cam(c, x + 120, 1280, 1.6, 0, 0, t); room(c, t); tree(c, t);
      burrito(c, t, x, { y: HY - hop, st: { eyes: 'happy', mouth: 'grin', look: [24, 10] }, mitt: 1, plug: 1 }); const [hx, hy] = headW(x, HY - hop, HS, 0); ball(c, hx, hy - 150, 44, t, { eyes: 'open', mouth: 'o', look: [0, -10] });
      strand(c, [[x + 98, HY - hop + 30], [x + 200, FL - 20], [x + 400, FL - 10]], t, { gap: 60 }); if (hop < 10) line(c, [[x - 80, FL + 10], [x - 130, FL + 10]], 6, 'rgba(255,255,255,.6)'); c.restore(); },
    // 21 MACRO: the plug goes into the socket. click
    (c, t, lt) => { const u = eio(win(t, 25.9, PLUGIN)), x = OX - 150; c.save(); cam(c, OX + 40, OY, 3.0 + lt * 0.2, 0.06, shakeAt(t, PLUGIN, 6, 0.15), t); room(c, t, { plugged: false }); tree(c, t);
      burrito(c, t, x + 40 * u, { st: { eyes: 'happy', mouth: 'grin' } }); const mx = lerp(x + 140, OX - 4, u), my = lerp(HY + 30, OY + 90, u); line(c, [[x + 120 + 40 * u, HY + 20], [mx - 10, my]], 22); line(c, [[x + 120 + 40 * u, HY + 20], [mx - 10, my]], 10, SKIN);
      plugP(c, mx, my - 46 * u + 40 * (1 - u), 1, lerp(1.57, Math.PI, u)); ell(c, mx, my + 10, 24, 24, SKIN, 7); if (t > PLUGIN && t < PLUGIN + 0.3) sparkle(c, OX + 50, OY + 20, t, 1.3); c.restore(); },
    // 22 WIDE: HE LIGHTS UP. He is the Christmas tree now. The face on his head glows like a star
    (c, t, lt) => { const on = t > LIT; c.save(); cam(c, 640, 1240, 1.3 + lt * 0.05, 0, shakeAt(t, LIT, 8, 0.2), t); room(c, t, { plugged: 1 }); tree(c, t); const x = OX - 110;
      if (on) { const g = c.createRadialGradient(x, HY - 120, 40, x, HY - 120, 620); g.addColorStop(0, 'rgba(255,230,170,.35)'); g.addColorStop(1, 'rgba(255,230,170,0)'); c.fillStyle = g; c.fillRect(x - 700, HY - 800, 1400, 1400); }
      burrito(c, t, x, { lit: on ? 1 : 0, st: { eyes: on ? 'happy' : 'open', mouth: on ? 'grin' : 'flat', look: [0, 0], tilt: Math.sin(t * 3) * 0.06 } }); strand(c, [[x + 90, HY + 40], [x + 160, FL - 20], [OX, FL - 10], [OX, OY + 70]], t, { gap: 60, lit: on ? 1 : 0 });
      const [hx, hy] = headW(x, HY, HS, 0); ball(c, hx, hy - 150, 44, t, { eyes: on ? 'happy' : 'open', mouth: 'grin', lit: on ? 1 : 0 }); if (on) { glowS(c, hx, hy - 150, t); for (let i = 0; i < 3; i++) sparkle(c, x - 200 + i * 200, HY - 520 + (i % 2) * 120, t + i, 1.2); } c.restore(); },
    // 23 LOW ANGLE HERO: proud, shining, a little twirl
    (c, t, lt) => { const x = OX - 110; c.save(); cam(c, x + 30, HY - 160, 1.95 + lt * 0.1, 0.12, 0, t); room(c, t, { plugged: 1 }); tree(c, t); const g = c.createRadialGradient(x, HY - 120, 40, x, HY - 120, 600); g.addColorStop(0, 'rgba(255,230,170,.35)'); g.addColorStop(1, 'rgba(255,230,170,0)'); c.fillStyle = g; c.fillRect(x - 700, HY - 800, 1400, 1400);
      burrito(c, t, x, { lit: 1, sx: t > TADA ? Math.cos((t - TADA) * 10) : 1, st: { eyes: 'happy', mouth: 'grin', tilt: 0.1, tear: 0 } }); const [hx, hy] = headW(x, HY, HS, 0); ball(c, hx, hy - 150, 44, t, { eyes: 'happy', mouth: 'grin', lit: 1 }); glowS(c, hx, hy - 150, t);
      for (let i = 0; i < 5; i++) sparkle(c, x - 260 + hsh(i) * 520, HY - 600 + hsh(i, 3) * 500, t + i, 1.1); c.restore(); },
    // 24 MACRO one bulb on his belly: flicker... flicker... tik
    (c, t, lt) => { const x = OX - 110, fl = t < FLICK ? 1 : t < BPOP ? ((t * 14) % 1 < 0.5 ? 1 : 0.1) : 0; c.save(); cam(c, x - 20, HY + 70, 4.2 + lt * 0.3, -0.06, shakeAt(t, BPOP, 4, 0.15), t); room(c, t, { plugged: 1 }); tree(c, t);
      burrito(c, t, x, { lit: 1, dead: 4, flick: fl, st: { eyes: 'happy', mouth: 'grin' } }); if (t > BPOP) smoke(c, x - 30, HY + 80, t, BPOP, 0.5); c.restore(); },
    // 25 WIDE: the whole string goes dark. Only eyes. Blink
    (c, t, lt) => { const x = OX - 110, d = t > DARK; c.save(); cam(c, 640, 1240, 1.3 + lt * 0.04, 0, 0, t); room(c, t, { plugged: 1 }); tree(c, t); burrito(c, t, x, { lit: d ? 0 : 1, st: { eyes: t > BLINKD && t < BLINKD + 0.12 ? 'shut' : 'open', mouth: 'flat', look: [0, 0] } });
      const [hx, hy] = headW(x, HY, HS, 0); ball(c, hx, hy - 150, 44, t, { eyes: 'open', mouth: 'flat', lit: d ? 0 : 1 }); if (d) { dark(c, 0.62); darkEyes(c, hx, hy, t, t > BLINKD && t < BLINKD + 0.12, [0, 0], 'open'); } c.restore(); },
    // 26 CU in the dark: the little face on his head giggles
    (c, t, lt) => { const x = OX - 110, g = t > GIG; c.save(); cam(c, x + 10, HY - 390, 2.7 + lt * 0.2, -0.08, g ? Math.sin(t * 50) * 3 : 0, t); room(c, t, { plugged: 1 }); tree(c, t); burrito(c, t, x, { st: { eyes: 'open', mouth: 'flat', look: [0, -30] } });
      const [hx, hy] = headW(x, HY, HS, 0); ball(c, hx, hy - 150, 44, t, { eyes: g ? 'happy' : 'narrow', mouth: g ? 'laugh' : 'smirk', look: [0, 10], sq: g ? 1 + Math.sin(t * 22) * 0.05 : 1 }); dark(c, 0.55); darkEyes(c, hx, hy, t, false, [0, -30], g ? 'happy' : 'narrow'); c.restore(); },
    // 27 MED: he spins the other way. The lights fall off him in neat loops
    (c, t, lt) => { const x = OX - 110, u = eio(win(t, UNSPIN[0], UNSPIN[1])), ph = (t - UNSPIN[0]) * 16, sp = t > UNSPIN[0] && t < UNSPIN[1]; c.save(); cam(c, x + 60, 1300, 1.6 + lt * 0.08, 0, 0, t); room(c, t, { plugged: false }); tree(c, t);
      for (let k = 0; k < Math.floor(u * 6); k++) { const y = FL - 14 - k * 10; c.save(); c.translate(x + 210, y); c.scale(1, 0.3); strand(c, [[-90, 0], [0, -60], [90, 0], [0, 60], [-90, 0]], t, { gap: 60, off: k }); c.restore(); }
      const sx0 = sp ? Math.cos(ph) : 1, sx = Math.abs(sx0) < 0.3 ? 0.3 * Math.sign(sx0 || 1) : sx0; if (u < 0.98) { burrito(c, t, x, { frac: 1 - u, sx, st: { eyes: 'squint', mouth: 'grit', armL: [-0.5, -0.3], armR: [0.5, 0.3], sx } }); }
      else { const r = guy(c, t, x, { eyes: 'happy', mouth: 'grin', look: [24, 20], hR: [100, -90], hL: [70, -80] }); mitts(c, r.h); }
      const [hx, hy] = headW(x, HY, HS, 0); ball(c, hx, hy - 150, 44, t, { eyes: 'wide', mouth: 'o' }); if (sp) for (let i = 0; i < 3; i++) { c.save(); c.translate(x, HY - 100 + i * 100); c.scale(1, 0.25); c.beginPath(); c.arc(0, 0, 160, -t * 20 + i, -t * 20 + i + 2); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 9; c.stroke(); c.restore(); } c.restore(); },
    // 28 MED CU at chest height: the dead bulb out, a new one twisted in. squeak squeak. click. Glow
    (c, t, lt) => { const x = OX - 110, on = t > NEWBULB; c.save(); cam(c, x + 10, HY - 170, 2.6 + lt * 0.15, -0.04, shakeAt(t, NEWBULB, 4, 0.15), t); room(c, t, { plugged: 1 }); tree(c, t);
      const r = guy(c, t, x, { eyes: on ? 'happy' : 'squint', mouth: on ? 'grin' : 'grit', look: [6, 30], hR: [70, -100], hL: [-70, -100] }); const [lx, ly] = hw(c, r.h[0]), [rx, ry] = hw(c, r.h[1]);
      strand(c, [[lx - 120, ly + 60], [lx, ly], [(lx + rx) / 2, ly + 40], [rx, ry], [rx + 120, ry + 60]], t, { gap: 58, lit: on ? 1 : 0 });
      const tw2 = t < NEWBULB ? Math.sin((t - 35.0) * 16) * 0.6 : 0, mx = (lx + rx) / 2, my = ly + 40 - (t < NEWBULB ? 12 * Math.abs(Math.sin((t - 35) * 8)) : 0);
      c.save(); c.translate(mx, my); c.rotate(tw2); bulb(c, 0, 0, Math.PI, COLS[2], on ? 1 : 0, 2.0); c.restore(); if (!on) for (let k = 0; k < 2; k++) { c.save(); c.translate(mx, my); c.beginPath(); c.arc(0, 0, 60, -2.4 + k * Math.PI, -1.2 + k * Math.PI); c.strokeStyle = '#fff'; c.lineWidth = 6; c.stroke(); c.restore(); }
      if (t < 35.15) bulb(c, lx - 60, ly + 30, 0.5, [90, 90, 100], 0, 1.4); mitts(c, r.h);
      if (on) { sparkle(c, mx - 90, my - 60, t, 1.4); sparkle(c, mx + 90, my - 40, t + 1, 1.1); } c.restore(); },
    // 29 WIDE: he flings the string at the tree. It spirals on. The face lands on top. LIGHTS
    (c, t, lt) => { const u = eio(win(t, WRAPT[0], WRAPT[1])), on = t > TREELIT, x = 420; c.save(); cam(c, 640, 1240, 1.2 + lt * 0.05, 0, shakeAt(t, TREELIT, 6, 0.2), t); room(c, t, { plugged: on }); tree(c, t, { lights: u, lit: on ? 1 : 0 });
      const th = t > THROW; const r = guy(c, t, x, { eyes: on ? 'happy' : 'open', mouth: 'grin', look: [30, -10], hR: th ? [140, -260] : [60, -60], hL: th ? [110, -230] : [-60, -60] }); mitts(c, r.h);
      if (!th) { c.save(); c.translate(x + 80, FL - 100); c.scale(1, 0.4); strand(c, [[-60, 0], [0, -50], [60, 0], [0, 50], [-60, 0]], t, { gap: 60 }); c.restore(); }
      if (th && u < 1) { const [px, py] = hw(c, r.h[1]); strand(c, [[px, py], [lerp(px, TX, 0.6), lerp(py, FL - 300, 0.6) - 200 * (1 - u)], treePts()[Math.min(13, Math.floor(u * 13))]], t, { gap: 60 }); }
      const st = eio(win(t, THROW, 37.35)); ball(c, lerp(x + 40, TX, st), lerp(HY - 510, TOPY - 10, st) - Math.sin(st * Math.PI) * 240, 44, t, { eyes: st >= 1 ? 'shut' : 'wide', mouth: st >= 1 ? 'smirk' : 'o', lit: on ? 1 : 0, spin: st * 6 * (st < 1 ? 1 : 0) });
      if (on) { strand(c, [[TX - 120, FL - 160], [TX - 300, FL - 20], [OX, FL - 10], [OX, OY + 70]], t, { gap: 60, lit: 1 }); glowS(c, TX, TOPY - 10, t); } c.restore(); },
    // 30 WIDE: FALSE VICTORY. The tree glows. Tears of joy. Hearts
    (c, t, lt) => { const x = 420; c.save(); cam(c, 640, 1200, 1.25 + lt * 0.03, 0, 0, t); room(c, t, { plugged: 1 }); const g = c.createRadialGradient(TX, FL - 400, 60, TX, FL - 400, 700); g.addColorStop(0, 'rgba(255,225,160,.32)'); g.addColorStop(1, 'rgba(255,225,160,0)'); c.fillStyle = g; c.fillRect(TX - 800, FL - 1100, 1600, 1500);
      tree(c, t, { lights: 1, lit: 1 }); strand(c, [[TX - 120, FL - 160], [TX - 300, FL - 20], [OX, FL - 10], [OX, OY + 70]], t, { gap: 60, lit: 1 }); ball(c, TX, TOPY - 10, 44, t, { eyes: 'shut', mouth: 'smirk', lit: 1 }); glowS(c, TX, TOPY - 10, t);
      const r = guy(c, t, x, { eyes: 'happy', mouth: 'grin', tear: 1, look: [20, -10], hR: [30, -150], hL: [-20, -150], tilt: Math.sin(t * 2.5) * 0.08 }); mitts(c, r.h);
      if (t > SIGH) for (let k = 0; k < 3; k++) { const q = ((t - SIGH) * 0.7 + k / 3) % 1; c.save(); c.globalAlpha = Math.sin(q * Math.PI); heart(c, x - 60 + k * 70 + Math.sin(q * 6) * 20, HY - 520 - q * 220, 1.1); c.restore(); } c.restore(); },
    // 31 MACRO the star: its eye opens. Wink
    (c, t, lt) => { c.save(); cam(c, TX, TOPY + 30, 3.6 + lt * 0.3, 0.05, 0, t); room(c, t, { plugged: 1 }); tree(c, t, { lights: 1, lit: 1 }); const w = t > WINK && t < WINK + 0.4;
      ball(c, TX, TOPY - 10, 44, t, { eyes: t < WINK - 0.3 ? 'shut' : w ? 'wink' : 'narrow', mouth: t > WINK - 0.3 ? 'grin' : 'smirk', look: [-14, 6], lit: 1 }); glowS(c, TX, TOPY - 10, t); if (w) sparkle(c, TX + 80, TOPY - 70, t, 1.2); c.restore(); },
    // 32 WIDE: the string slithers off the tree, balls up in mid-air and dives into the box. Lid SLAM
    (c, t, lt) => { const u = win(t, ZIP[0], ZIP[1]), f = win(t, FLYB[0], FLYB[1]), x = 420; c.save(); cam(c, 560, 1240, 1.2 + lt * 0.04, -0.04, shakeAt(t, LID, 16, 0.3), t); room(c, t, { plugged: false, flaps: t < LID ? 1 : 0 }); tree(c, t, { lights: 1 - u, lit: 0 });
      const r = guy(c, t, x, { eyes: 'bulge', mouth: 'scream', look: [lerp(30, -30, f), -20], hR: [100, -260], hL: [-100, -260] }); mitts(c, r.h);
      if (t < LID) { const bx = lerp(TX, BX, f), by = lerp(TOPY, FL - 200, f) - Math.sin(f * Math.PI) * 300, rr = lerp(44, 75, Math.max(u, f)); if (u < 1 && f <= 0) strand(c, [treePts()[Math.max(0, Math.floor((1 - u) * 13))], [bx, by]], t, { gap: 60 }); ball(c, bx, by, rr, t, { eyes: 'happy', mouth: 'laugh', spin: f * 8 }); }
      for (let i = 0; i < 3; i++) if (t > ZIP[0] && t < LID) line(c, [[TX + 80 + i * 30, TOPY + 100 + i * 120], [TX + 80 + i * 30, TOPY + 200 + i * 120]], 6, 'rgba(255,255,255,.6)'); if (t > LID && t < LID + 0.3) burst(c, BX, FL - 170, 90, 9, 8); c.restore(); },
    // 33 CU: him. Deadpan. One eye twitches. Bare tree behind
    (c, t, lt) => { c.save(); cam(c, 470, HY - 320, 2.6 + lt * 0.15, 0.03, 0, t); room(c, t, { flaps: 0 }); tree(c, t); const r = guy(c, t, 420, { eyes: 'open', mouth: 'flat', look: [0, -4], twitch: t > TWITCH ? 1 : 0, armL: [-0.2, -0.05], armR: [0.2, 0.05] }); mitts(c, r.h); c.restore(); },
    // 34 WIDE = frame 0 (loop): sigh. Open the box. Lift it out again
    (c, t, lt) => loopShot(c, t, lt),
  ];
  function glowS(c, x, y, t) { const g = c.createRadialGradient(x, y, 20, x, y, 150 + Math.sin(t * 5) * 10); g.addColorStop(0, 'rgba(255,230,120,.55)'); g.addColorStop(1, 'rgba(255,230,120,0)'); c.fillStyle = g; c.fillRect(x - 170, y - 170, 340, 340); }
  // screen point of a world point under the current shot camera (for eyes in the dark)
  function darkEyes(c, hx, hy, t, shut, look, be) { for (const u of [-1, 1]) { const ex = hx + u * 28 * HS, ey = hy - 12 * HS; if (shut) line(c, [[ex - 24, ey + 3], [ex, ey + 12], [ex + 24, ey + 3]], 9, '#fff'); else { ell(c, ex, ey, 31, 35, '#fff', 8); ell(c, ex + look[0] * 0.7, ey + look[1] * 0.7, 10, 10, INK, 0); } }
    const by = hy - 150, R = 44 * 0.21; for (const u of [-1, 1]) { const ex = hx + u * 11, ey = by - 5; if (be === 'happy') line(c, [[ex - 8, ey + 3], [ex, ey - 4], [ex + 8, ey + 3]], 4, '#fff'); else { ell(c, ex, ey, R, be === 'narrow' ? R * 0.55 : R * 1.1, '#fff', 3); ell(c, ex, ey + 1, 3.5, 3, INK, 0); } } }
  function badge(c) { c.save(); c.font = '700 58px "Fredoka"'; const s = badgeStr, w = c.measureText(s).width + 80; c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.roundRect(540 - w / 2, 170, w, 96, 48); c.fill(); c.fillStyle = INK; c.textAlign = 'center'; c.fillText(s, 540, 238); c.restore(); }
  function explainer(ctx, Wc, Hc, t) { ctx.save(); ctx.scale(Wc / W, Hc / HH); let i = 0; while (i < SH.length - 1 && t >= CUT[i + 1]) i++; { const lt = t - CUT[i], z = 1.03 + 0.03 * clamp(lt / 1.6) + 0.012 * Math.sin(t * 1.3); ctx.save(); ctx.translate(540 + Math.sin(t * 0.9) * 14, 960 + Math.cos(t * 0.7) * 12); ctx.scale(z, z); ctx.rotate(Math.sin(t * 0.6) * 0.006); ctx.translate(-540, -960); SH[i](ctx, t, lt); ctx.restore(); } badge(ctx); ctx.restore(); }
  function scoreSound(k) { CUT.slice(1, -1).forEach((c) => k.play('swish', c, { gain: 0.05, minor: true })); }
  window.BEATS = SH.map((_, i) => ({ id: 'shot' + (i + 1), s: CUT[i], e: Math.min(DURATION, CUT[i + 1]) }));
  window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
  window.thumbnail = (ctx, Wc, Hc) => explainer(ctx, Wc, Hc, 27.6);
})();
