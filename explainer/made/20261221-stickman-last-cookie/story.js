// ===== Wordless stickman comedy Short, 1080x1920, 44.4 s: "me vs the last cookie at 3am" (original premise and gags) =====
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
  const mitts = (c, hands) => { for (const h of hands || []) { c.save(); c.setTransform(h.m); ell(c, h.x, h.y, 15, 15, SKIN, 6); c.restore(); } };
  const speed = (c, cx, cy, n, t, col = 'rgba(21,21,23,0.55)') => { for (let i = 0; i < n; i++) { const a = hsh(i) * TAU, r0 = 480 + ((t * 2400 + hsh(i, 2) * 900) % 900); c.strokeStyle = col; c.lineWidth = 6 + hsh(i, 3) * 6; c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * (r0 + 260), cy + Math.sin(a) * (r0 + 260)); c.stroke(); } };
  const strain = (c, x, y, t, r = 120) => { for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + 0.3, j = Math.sin(t * 40 + i) * 6; line(c, [[x + Math.cos(a) * (r + j), y + Math.sin(a) * (r + j)], [x + Math.cos(a) * (r + 40 + j), y + Math.sin(a) * (r + 40 + j)]], 7, '#fff'); } };
  const stars = (c, x, y, t, r = 120) => { for (let i = 0; i < 4; i++) { const a = t * 6 + i * TAU / 4; c.save(); c.translate(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.3); c.rotate(t * 5); c.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? 10 : 24, b = k * Math.PI / 5; c.lineTo(Math.cos(b) * rr, Math.sin(b) * rr); } c.closePath(); c.fillStyle = '#f2d04a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.restore(); } };
  const sparkle = (c, x, y, t, s = 1) => { c.save(); c.translate(x, y); c.rotate(t * 3); c.scale(s * (0.8 + 0.2 * Math.sin(t * 20)), s * (0.8 + 0.2 * Math.sin(t * 20))); c.beginPath(); for (let k = 0; k < 8; k++) { const rr = k % 2 ? 6 : 22, b = k * Math.PI / 4; c.lineTo(Math.cos(b) * rr, Math.sin(b) * rr); } c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); c.restore(); };
  const steam = (c, x, y, t, a = 1) => { for (let k = 0; k < 4; k++) { const q = (t * 1.6 + k * 0.25) % 1; c.save(); c.globalAlpha = a * (1 - q); ell(c, x + (k % 2 ? 1 : -1) * (60 + q * 90), y - q * 170, 22 + q * 26, 16 + q * 18, '#fff', 4); c.restore(); } };
  const burst = (c, x, y, r, n = 8, lw = 8, col = '#fff') => { for (let i = 0; i < n; i++) { const a = i * TAU / n; line(c, [[x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a) * (r + 50), y + Math.sin(a) * (r + 50)]], lw, col); } };
  const cam = (c, x, y, z, r = 0, sh = 0, t = 0) => { c.translate(W / 2 + Math.sin(t * 61) * sh, HH / 2 + Math.cos(t * 53) * sh); c.rotate(r); c.scale(z, z); c.translate(-x, -y); };
  const shakeAt = (t, a, amp, d = 0.35) => (t >= a && t < a + d ? amp * (1 - (t - a) / d) : 0);

    function pillow(c, x, y, s, r, col = '#f1e7d0') { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); c.beginPath(); c.moveTo(-110, -40); c.quadraticCurveTo(0, -62, 110, -40); c.quadraticCurveTo(128, 0, 110, 40); c.quadraticCurveTo(0, 62, -110, 40); c.quadraticCurveTo(-128, 0, -110, -40); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); line(c, [[-60, -6], [60, 4]], 4, 'rgba(21,21,23,0.2)'); c.restore(); }
  const poly = (c, pts, fill, lw = 7) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fillStyle = fill; c.fill(); if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } };
  const FL = 1640, HY = FL - 225, HS = 1.5, CT = 1290, JX = 985, HX = 1125, LX = 290;
  const toW = (lx, ly, x, y = HY, s = HS) => [x + lx * s, y + ly * s];

  // ---------- props ----------
  function cookie(c, x, y, s, rot = 0, bite = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.beginPath(); for (let k = 0; k <= 24; k++) { const a = k / 24 * TAU, r = 40 + Math.sin(k * 2.7) * 1.8; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fillStyle = '#d99b52'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke();
    for (const [a, b, r] of [[-14, -12, 7], [12, -17, 6], [18, 9, 7], [-6, 13, 7], [-22, 12, 5], [2, -2, 5]]) ell(c, a, b, r, r * 0.9, '#4a2a1c', 0); c.restore(); }
  function lidP(c, x, y, s, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); ell(c, 0, -36, 15, 13, RED, 6); c.beginPath(); c.moveTo(-72, 0); c.quadraticCurveTo(-60, -26, 0, -27); c.quadraticCurveTo(60, -26, 72, 0); c.closePath(); c.fillStyle = RED; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.lineJoin = 'round'; c.stroke(); c.restore(); }
  function jar(c, x, y, o = {}) { // y = counter top
    if (o.glow) { const g = c.createRadialGradient(x, y - 70, 20, x, y - 70, 230); g.addColorStop(0, `rgba(255,220,120,${0.75 * o.glow})`); g.addColorStop(1, 'rgba(255,220,120,0)'); c.fillStyle = g; c.fillRect(x - 240, y - 310, 480, 480); }
    if (!o.empty) cookie(c, x, y - 42, 0.88, 0.2);
    c.beginPath(); c.roundRect(x - 68, y - 142, 136, 142, 26); c.fillStyle = 'rgba(214,236,246,0.32)'; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke();
    line(c, [[x - 48, y - 116], [x - 48, y - 46]], 8, 'rgba(255,255,255,0.75)');
    if (!o.open) lidP(c, x, y - 140 - (o.lift || 0), 1, o.lrot || 0); }
  function shadeP(c, x, y, s, rot = 0, lit = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); poly(c, [[-62, -112], [62, -112], [108, 0], [-108, 0]], lit ? '#ffe9a0' : '#d9a86c'); line(c, [[-100, -16], [100, -16]], 5, lit ? 'rgba(200,120,40,.6)' : 'rgba(60,30,20,.45)'); line(c, [[-68, -98], [68, -98]], 5, 'rgba(60,30,20,.4)'); c.restore(); }
  function pot(c, x, y, s, rot = 0, k = 0) { // k 0 pot, 1 frying pan, 2 kettle, 3 cup, 4 saucepan
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    if (k === 0) { rect(c, -78, -86, 156, 86, '#c25d4d', 7, 14); rect(c, -86, -96, 172, 18, '#d8796a', 6, 8); for (const u of [-1, 1]) rect(c, u * 94 - 16, -70, 32, 16, INK, 0, 6); line(c, [[-56, -62], [-56, -24]], 7, 'rgba(255,255,255,.5)'); }
    if (k === 1) { rect(c, 70, -30, 130, 18, '#33343d', 5, 8); c.beginPath(); c.moveTo(-86, -40); c.lineTo(86, -40); c.quadraticCurveTo(74, 0, 50, 0); c.lineTo(-50, 0); c.quadraticCurveTo(-74, 0, -86, -40); c.closePath(); c.fillStyle = '#565b69'; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); }
    if (k === 2) { c.beginPath(); c.arc(0, -84, 52, Math.PI, TAU); c.strokeStyle = INK; c.lineWidth = 13; c.stroke(); poly(c, [[50, -50], [104, -84], [96, -56], [58, -20]], STEEL, 6); c.beginPath(); c.moveTo(-70, 0); c.quadraticCurveTo(-74, -86, 0, -90); c.quadraticCurveTo(74, -86, 70, 0); c.closePath(); c.fillStyle = STEEL; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); ell(c, 0, -96, 10, 9, INK, 0); line(c, [[-44, -50], [-46, -20]], 7, 'rgba(255,255,255,.7)'); }
    if (k === 3) { c.beginPath(); c.arc(36, -28, 17, -1.4, 1.4); c.strokeStyle = INK; c.lineWidth = 9; c.stroke(); rect(c, -34, -56, 68, 56, '#f0ede2', 6, 10); line(c, [[-30, -30], [30, -30]], 7, '#6f9fc9'); }
    if (k === 4) { rect(c, 60, -58, 130, 16, '#33343d', 5, 8); rect(c, -64, -68, 128, 68, STEEL, 7, 10); line(c, [[-44, -52], [-44, -20]], 7, 'rgba(255,255,255,.7)'); }
    c.restore(); }
  function spoonP(c, x, y, s, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); line(c, [[0, 60], [0, -40]], 20); line(c, [[0, 60], [0, -40]], 9, '#d8a86a'); ell(c, 0, -62, 24, 32, '#d8a86a', 6); ell(c, 0, -62, 12, 18, 'rgba(90,50,20,.3)', 0); c.restore(); }
  function toy(c, x, y, s, sq = 0, look = 0) { c.save(); c.translate(x, y); c.scale(s * (1 + sq * 0.5), s * (1 - sq * 0.72)); // a rubber piglet
    for (const u of [-1, 1]) poly(c, [[u * 20, -92], [u * 50, -112], [u * 48, -72]], '#e88fa0', 5);
    ell(c, 0, -50, 62, 50, '#f2a7b5', 7); ell(c, 0, -40, 24, 17, '#e88fa0', 5); ell(c, -8, -40, 4, 6, INK, 0); ell(c, 8, -40, 4, 6, INK, 0);
    for (const u of [-1, 1]) if (sq > 0.3) line(c, [[u * 30 - 9, -76], [u * 30 + 9, -66]], 6); else { ell(c, u * 28, -68, 9, 10, '#fff', 4); ell(c, u * 28 + look, -68, 4, 4, INK, 0); } c.restore(); }

  // ---------- the dog (the noise alarm) ----------
  function dogHead(c, x, y, s, t, o = {}) { // eL,eR ears 0 floppy .. 1 upright; eyes shut|half|open|wide|puppy
    c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s);
    const ear = (u, e, sw) => { c.save(); c.translate(u * 70, -44); c.rotate(-u * lerp(0.28, 2.75, e) + (sw || 0)); c.beginPath(); c.moveTo(-26, -8); c.quadraticCurveTo(-46, 70, 0, 116); c.quadraticCurveTo(46, 70, 26, -8); c.closePath(); c.fillStyle = EAR; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.lineJoin = 'round'; c.stroke(); c.restore(); };
    if ((o.eL || 0) > 0.4) ear(-1, o.eL, o.sL); if ((o.eR || 0) > 0.4) ear(1, o.eR, o.sR);
    ell(c, 0, 0, 104, 84, TAN, 8); ell(c, 44, -20, 34, 36, '#b87b45', 0);
    if ((o.eL || 0) <= 0.4) ear(-1, o.eL || 0, o.sL); if ((o.eR || 0) <= 0.4) ear(1, o.eR || 0, o.sR);
    ell(c, 0, 34, 62, 42, CREAM, 6); ell(c, 0, 10, 25, 17, INK, 0); ell(c, -7, 5, 7, 4, 'rgba(255,255,255,.7)', 0);
    if (o.lick != null) { c.save(); c.translate(Math.sin(o.lick) * 40, 48); ell(c, 0, 8, 17, 22, '#ea7f8d', 5); c.restore(); }
    if (o.mouth === 'pant') { c.beginPath(); c.moveTo(-34, 36); c.quadraticCurveTo(0, 84, 34, 36); c.closePath(); c.fillStyle = '#5a2a30'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); ell(c, 0, 66 + Math.sin(t * 14) * 3, 15, 20, '#ea7f8d', 5); }
    else { c.beginPath(); c.moveTo(-26, 42); c.quadraticCurveTo(-12, 54, 0, 40); c.quadraticCurveTo(12, 54, 26, 42); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); }
    const ey = -20, lk = o.look || [0, 0]; for (const u of [-1, 1]) { const ex = u * 40, e = (o.eyeR && u > 0) ? o.eyeR : (o.eyes || 'shut');
      if (e === 'shut') { c.beginPath(); c.moveTo(ex - 17, ey); c.quadraticCurveTo(ex, ey + 13, ex + 17, ey); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); }
      else { const R = e === 'wide' ? 29 : e === 'puppy' ? 31 : 21, p = e === 'puppy' ? 23 : e === 'wide' ? 7 : 10; ell(c, ex, ey, R, R * 1.08, '#fff', 6); ell(c, ex + lk[0] * 0.5, ey + lk[1] * 0.5, p, p, INK, 0);
        if (e === 'puppy') { ell(c, ex - 8 + lk[0] * 0.5, ey - 10 + lk[1] * 0.5, 9, 9, '#fff', 0); ell(c, ex + 8 + lk[0] * 0.5, ey + 8 + lk[1] * 0.5 + Math.sin(t * 9) * 1.5, 5, 5, '#fff', 0); line(c, [[ex - u * 22, ey - 44], [ex + u * 20, ey - 34]], 7); }
        if (e === 'half') { c.save(); c.beginPath(); c.rect(ex - 40, ey - 40, 80, 40); c.clip(); ell(c, ex, ey, R, R * 1.08, TAN, 6); c.restore(); line(c, [[ex - R, ey], [ex + R, ey]], 6); } } }
    c.restore(); }
  function dogLie(c, x, fy, s, t, o = {}) { const br = Math.sin(t * 2.1) * 0.05; c.save(); c.translate(x, fy); c.scale(s, s);
    c.save(); c.translate(-200, -36); c.rotate(-0.5 + Math.sin(t * 1.3) * 0.12 + (o.wag || 0)); line(c, [[0, 0], [-60, -16], [-100, -50]], 34); line(c, [[0, 0], [-60, -16], [-100, -50]], 21, TAN); c.restore();
    c.save(); c.scale(1, 1 + br); ell(c, -50, -74, 180, 80, TAN, 8); ell(c, -60, -100, 74, 40, '#b87b45', 0); c.restore();
    c.beginPath(); c.arc(-140, -46, 58, Math.PI * 0.9, Math.PI * 1.95); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); ell(c, -150, -14, 54, 18, TAN, 7); ell(c, 100, -14, 70, 18, TAN, 7);
    rect(c, 58, -120, 26, 104, RED, 6, 10); c.restore();
    dogHead(c, x + 140 * s, fy - (62 + Math.sin(t * 2.1) * 4 + (o.up || 0)) * s, s * 0.95, t, o);
    if (o.zz) for (let k = 0; k < 3; k++) { const q = (t * 0.45 + k / 3) % 1; c.save(); c.globalAlpha = Math.sin(q * Math.PI); c.translate(x + (190 + q * 70) * s, fy - (150 + q * 170) * s); c.rotate(Math.sin(q * 6) * 0.2); c.scale(0.5 + q * 0.8, 0.5 + q * 0.8); const z = [[-18, -18], [18, -18], [-18, 18], [18, 18]]; line(c, z, 17); line(c, z, 8, '#fff'); c.restore(); } }
  function dogSit(c, x, fy, s, t, o = {}) { c.save(); c.translate(x, fy); c.scale(s, s);
    c.save(); c.translate(-86, -38); c.rotate((o.wag || 0) - 0.3); line(c, [[0, 0], [-56, -34], [-86, -100]], 34); line(c, [[0, 0], [-56, -34], [-86, -100]], 21, TAN); c.restore();
    ell(c, 0, -130, 108, 134, TAN, 8); ell(c, 6, -130, 60, 96, CREAM, 0); for (const u of [-1, 1]) { ell(c, u * 76, -44, 48, 44, TAN, 7); ell(c, u * 82, -10, 46, 17, TAN, 7); ell(c, u * 26, -12, 28, 18, TAN, 7); line(c, [[u * 20, -110], [u * 22, -24]], 5); }
    rect(c, -62, -248, 124, 26, RED, 6, 12); ell(c, 0, -216, 15, 15, GOLD, 5); c.restore();
    dogHead(c, x, fy - 306 * s + Math.sin(t * 3) * 2, s, t, o); }

  // ---------- the set: a kitchen at 3 am ----------
  function kitchen(c, t, o = {}) {
    c.fillStyle = WALL; c.fillRect(-1500, -1500, 5000, 5000);
    for (let j = 0; j < 12; j++) for (let i = 0; i < 16; i++) if (j > 5) { c.strokeStyle = 'rgba(18,18,24,.1)'; c.lineWidth = 3; c.strokeRect(690 + i * 72 - 0, 850 + (j - 6) * 72, 72, 72); }
    c.fillStyle = WALL2; c.fillRect(-1500, FL - 80, 5000, 80); line(c, [[-1500, FL - 80], [3500, FL - 80]], 6);
    c.fillStyle = FLOOR; c.fillRect(-1500, FL, 5000, 1500); line(c, [[-1500, FL], [3500, FL]], 8);
    for (let j = 1; j < 7; j++) line(c, [[-1500, FL + j * j * 20], [3500, FL + j * j * 20]], 4, 'rgba(18,18,24,.22)');
    for (let i = 0; i < 16; i++) line(c, [[-200 + i * 190, FL + 20], [-230 + i * 196, FL + 80]], 4, 'rgba(18,18,24,.2)');
    // doorway + hall
    const hl = o.hall || 0; rect(c, -90, 760, 270, FL - 760, hl ? '#ffe7a6' : '#232b4c', 10, 4); rect(c, -112, 738, 314, 26, '#d8cbb0', 7, 4); rect(c, -112, 760, 24, FL - 760, '#d8cbb0', 7); rect(c, 180, 760, 24, FL - 760, '#d8cbb0', 7);
    if (hl) { c.fillStyle = 'rgba(255,231,166,.42)'; c.beginPath(); c.moveTo(-90, FL); c.lineTo(180, FL); c.lineTo(620, FL + 420); c.lineTo(-160, FL + 420); c.fill(); }
    // window with moon, moonbeam
    rect(c, 420, 720, 250, 330, NIGHT, 10, 6); ell(c, 585, 810, 42, 42, '#f8f0c8', 5); ell(c, 570, 800, 8, 8, 'rgba(180,170,120,.6)', 0); for (let k = 0; k < 7; k++) { const tw = 0.5 + 0.5 * Math.sin(t * 3 + k * 2); ell(c, 445 + hsh(k) * 200, 745 + hsh(k, 1) * 270, 3 + tw * 3, 3 + tw * 3, '#fff', 0); } line(c, [[545, 720], [545, 1050]], 7); line(c, [[420, 890], [670, 890]], 7); rect(c, 404, 1046, 282, 20, '#d8cbb0', 6, 4);
    c.fillStyle = 'rgba(210,225,255,.13)'; poly(c, [[425, 730], [665, 730], [1080, FL + 90], [640, FL + 90]], 'rgba(210,225,255,.13)', 0);
    // clock: 3 am
    ell(c, 800, 800, 62, 62, '#f4efe0', 9); for (let k = 0; k < 12; k++) { const a = k * TAU / 12; ell(c, 800 + Math.cos(a) * 46, 800 + Math.sin(a) * 46, 3, 3, INK, 0); } line(c, [[800, 800], [800, 760]], 6); line(c, [[800, 800], [828, 800]], 8); const sa = Math.floor(t * 1.0) * TAU / 60 - 1; line(c, [[800, 800], [800 + Math.cos(sa) * 42, 800 + Math.sin(sa) * 42]], 3, RED);
    // rack with pans
    line(c, [[1010, 760], [1440, 760]], 14); line(c, [[1010, 760], [1440, 760]], 6, STEEL); for (const x of [1020, 1430]) line(c, [[x, 760], [x, 700]], 8);
    const rk = o.rack || [1, 1, 1], sw = (o.sway || 0); [[1075, 0], [1225, 4], [1370, 2]].forEach(([x, k], i) => { if (!rk[i]) return; c.save(); c.translate(x, 764); c.rotate(Math.sin(t * 9 + i) * sw + Math.sin(t * 1.1 + i) * 0.015); line(c, [[0, 0], [0, 40]], 8); pot(c, 0, 132, 0.98, 0, k); c.restore(); });
    // counter
    rect(c, 700, CT + 30, 800, FL - CT - 52, CAB, 8); c.fillStyle = '#26304f'; c.fillRect(712, FL - 24, 776, 24); for (let i = 0; i < 4; i++) { rect(c, 716 + i * 196, CT + 52, 176, FL - CT - 96, '#52638f', 6, 8); ell(c, i % 2 ? 736 + i * 196 : 872 + i * 196, CT + 150, 9, 9, GOLD, 4); }
    rect(c, 676, CT, 850, 34, TOP, 8, 8);
    if (!o.noJar) jar(c, JX, CT, o.jar || {});
    // bare table lamp / spoon crock / cups
    if (!o.noLamp) { rect(c, 748, CT - 14, 64, 14, '#7b4d3a', 6, 5); line(c, [[780, CT - 14], [780, CT - 84]], 12); if (o.bare) ell(c, 780, CT - 104, 19, 24, '#fff3c4', 5); else shadeP(c, 780, CT - 66, 0.62); }
    if (!o.noSpoon) spoonP(c, 1316, CT - 120, 0.9, 0.12); spoonP(c, 1284, CT - 112, 0.8, -0.18); rect(c, 1262, CT - 88, 78, 88, '#7fa38f', 7, 10);
    if (!o.noCups) { pot(c, 1420, CT, 0.9, 0, 3); pot(c, 1420, CT - 52, 0.9, 0, 3); }
    // fridge
    rect(c, 1560, 900, 330, FL - 912, '#cfd6e0', 9, 22); line(c, [[1560, 1160], [1890, 1160]], 7); rect(c, 1590, 1010, 16, 110, STEEL, 6, 6); rect(c, 1590, 1200, 16, 170, STEEL, 6, 6);
  }
  const warm = (c) => { c.save(); c.globalCompositeOperation = 'soft-light'; c.fillStyle = 'rgba(255,205,90,.95)'; c.fillRect(-500, 0, 3000, 3000); c.restore(); };
  // sneaking pose (facing right). ph = step phase
  function sneak(ph, o = {}) { const a = Math.sin(ph), r = Math.max(0, a), l = Math.max(0, -a); return Object.assign({ legR: [0.25 + r * 0.75, -0.25 - r * 1.05], legL: [-0.3 + l * 1.15, 0.12 - l * 1.0], hL: [-62 - r * 16, -168 + r * 14], hR: [84 + r * 12, -176 + l * 14], arm: [62, 58], tilt: 0.08, look: [16, 6] }, o); }
  const legEnd = ([a, b]) => [Math.sin(a) * 75 + Math.sin(a + b) * 75 + 14, Math.cos(a) * 75 + Math.cos(a + b) * 75];
  function nightcap(c, x, y, s, t) { const [hx, hy] = [x + 8 * s, y - 292 * s]; c.save(); c.translate(hx, hy); c.rotate(0.12); c.scale(s, s); c.beginPath(); c.moveTo(-66, 14); c.quadraticCurveTo(-30, -96, 40, -84); c.quadraticCurveTo(110 + Math.sin(t * 5) * 8, -60, 112 + Math.sin(t * 5) * 12, 20); c.quadraticCurveTo(80, -34, 62, 14); c.closePath(); c.fillStyle = '#5fa39a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); line(c, [[-34, -36], [20, 2]], 9, 'rgba(255,255,255,.55)'); line(c, [[0, -70], [56, -20]], 9, 'rgba(255,255,255,.55)'); ell(c, 112 + Math.sin(t * 5) * 12, 30, 19, 19, '#f4efe0', 6); rect(c, -76, 4, 150, 24, '#f4efe0', 6, 12); c.restore(); }
  // the human floor lamp: rigid body, shade over the head. low = shade pulled down 0..1
  function lampMan(c, x, t, o = {}) { const sh = Math.sin(t * 50) * (o.shiver || 0) * 3; if (o.lit) { const [gx, gy] = toW(0, -230, x); const g = c.createRadialGradient(gx, gy, 30, gx, gy, 520); g.addColorStop(0, 'rgba(255,226,130,.75)'); g.addColorStop(1, 'rgba(255,226,130,0)'); c.fillStyle = g; c.fillRect(gx - 540, gy - 540, 1080, 1080); }
    const h = stick(c, x + sh, HY, HS, 0, Object.assign({ legL: [-0.03, 0], legR: [0.03, 0], hL: [-26, -20], hR: [26, -20], arm: [58, 52], eyes: 'wide', mouth: 'flat' }, o.st || {}), t); const [sx, sy] = toW(0, -238 + (o.low || 0) * 34, x + sh); shadeP(c, sx, sy, HS * 0.98, 0, o.lit); 
    const px = x + sh + 112, py = sy, pl = o.pull || 0; line(c, [[px, py], [px, py + 74 + pl * 26]], 4); ell(c, px, py + 82 + pl * 26, 9, 9, GOLD, 4); return h; }

  // the balancing tower. n = how many things he has caught (0..5), wob = wobble. (HX, HY) hips
  function tower(c, t, n, wob, face = {}) { const r = Math.sin(t * 7) * wob, x = HX + r * 60;
    const legR = [1.15 + Math.sin(t * 5) * wob, -0.35], o = Object.assign({ legL: [-0.06, 0.05], legR: n >= 1 ? legR : [0.15, -0.05], hL: n >= 2 ? [-128, -150 + Math.sin(t * 6) * wob * 60] : [-80, -90], hR: n >= 4 ? [126, -168 + Math.cos(t * 6) * wob * 60] : [80, -90], arm: [74, 70], eyes: 'wide', mouth: 'none', look: [0, -20] }, face);
    const h = stick(c, x, HY, HS, r * 0.5, o, t); mitts(c, h);
    const R = r * 0.5, W2 = (lx, ly) => { const X = lx * HS, Y = ly * HS; return [x + X * Math.cos(R) - Y * Math.sin(R), HY + X * Math.sin(R) + Y * Math.cos(R)]; };
    const [mx, my] = W2(0, -186); if (!o.noCookie) { cookie(c, mx, my, 0.86, 0.3 + r); }
    if (n >= 1) { const f = legEnd(legR), [fx, fy] = W2(f[0], f[1]); spoonP(c, fx + 14, fy - 62, 1, r * 2); }
    if (n >= 2) { const [a, b] = W2(-128, -172 + Math.sin(t * 6) * wob * 60); lidP(c, a, b, 1.05, r * 3); }
    if (n >= 3) { const [a, b] = W2(0, -298); pot(c, a, b, 1.05, R + r, 0); }
    if (n >= 4) { const [a, b] = W2(126, -186 + Math.cos(t * 6) * wob * 60); pot(c, a, b, 0.95, r * 2, 4); }
    if (n >= 5) { const [a, b] = W2(r * 60, -363); pot(c, a, b, 0.98, R + r * 2.4, 2); }
    if (n >= 6) { const [a, b] = W2(r * 110, -450); pot(c, a, b, 0.8, R + r * 4, 3); }
    return [mx, my]; }

  // ---------- timeline (sound.py uses the same times) ----------
  const CUT = [0, 1.5, 2.6, 4.1, 5.3, 7.0, 8.2, 9.5, 10.7, 12.3, 13.9, 15.4, 16.8, 18.4, 20.0, 21.4, 22.6, 24.0, 26.4, 28.0, 29.7, 30.9, 32.5, 33.9, 35.05, 35.8, 37.4, 38.7, 40.3, 41.9, 42.9, 44.41];
  const CREAK = 0.62, EARUP = 2.8, EARDN = 3.75, PIL = [4.4, 4.75], STEPS = [5.5, 5.85, 6.2, 6.55], SQ1 = 7.6, SQ2 = [8.5, 9.35], EYE = 10.05, PLOP = 11.0, PULL = 13.0, EYEDN = 14.6, SCRAPE = [17.1, 18.2], GLORY = 18.75, NUDGE = 20.7, TOE = 22.0, LIDC = 23.3, BUMP = 23.75, CATCH = [24.45, 24.95, 25.45, 25.9], SIGH = 27.4, CRUMB = 28.35, TIK = 29.5, SNAP = 29.8, THUMP0 = 31.6, CRASH = 34.2, CHOMP = 34.75, LENS = 35.45, SETTLE = 37.0, HALL = 37.7, HIDE = 39.05, ENTER = 40.5;
  const thump = (t) => Math.sin((t - THUMP0) * TAU * 2.5);
  // the frame-0 shot; also the last shot (someone else, same sneak), so the replay continues his step
  const step0 = (t) => Math.PI / 2 * clamp(1 - (t - 0.15) / (CREAK - 0.15)) ;
  function openShot(c, t, lt) { const land = t > CREAK, cr = dec(t, CREAK, 5) * (land ? 1 : 0), ph = t < 0.15 ? 1.1 + t * 3 : step0(t);
    c.save(); cam(c, 718, 1215, 1.28 + lt * 0.05, 0, shakeAt(t, CREAK, 12, 0.35), t); kitchen(c, t);
    dogLie(c, 905, FL + 30, 0.92, t, { zz: 1 });
    const x = 545 + clamp(t / CREAK) * 26, dip = land ? 12 : 0;
    if (land) { poly(c, [[x - 20, FL + 4], [x + 150, FL + 4], [x + 160, FL + 24 + cr * 10], [x - 30, FL + 24 + cr * 10]], '#6d594e', 6); for (let i = 0; i < 5; i++) { const a = -2.5 + i * 0.45; line(c, [[x + 66 + Math.cos(a) * 80, FL + Math.sin(a) * 60], [x + 66 + Math.cos(a) * (130 + 40 * cr), FL + Math.sin(a) * (110 + 40 * cr)]], 9, '#fff'); } }
    const h = stick(c, x, HY + dip, HS, 0.05, sneak(land ? 0 : ph, { eyes: land ? 'wide' : 'squint', mouth: land ? 'wobble' : 'smirk', look: land ? [0, 26] : [20, 4], sy: 1 + (land ? 0.05 * cr : 0) }), t); mitts(c, h); c.restore(); }
  const SH = [
    // 1 WIDE: tiptoe... CREEEAK
    (c, t, lt) => openShot(c, t, lt),
    // 2 MACRO eyes: frozen, pupils slide to the dog
    (c, t, lt) => { c.save(); cam(c, 573, HY - 336, 4.2 + lt * 0.4, -0.08, 2, t); kitchen(c, t); stick(c, 571, HY + 12, HS, 0.05, sneak(0, { eyes: 'fear', mouth: 'grit', sweat: 1, look: [lerp(0, 30, eio(win(t, 1.8, 2.05))), 8] }), t); c.restore(); },
    // 3 DOG CU: one ear pops up like a periscope, scans left... right... flops
    (c, t, lt) => { const up = eout(win(t, EARUP, EARUP + 0.12)) * (1 - ein(win(t, EARDN, EARDN + 0.12))), sw = t > 3.05 ? (t < 3.35 ? -0.55 : 0.5) * up : 0;
      c.save(); cam(c, 920, FL - 90, 2.75 + lt * 0.12, 0.07, 0, t); kitchen(c, t); dogLie(c, 800, FL + 34, 1.08, t, { eL: up, sL: sw, zz: t < EARUP || t > EARDN }); if (t > EARUP && t < EARUP + 0.22) for (let i = 0; i < 6; i++) { const a = -Math.PI + 0.25 + i * 0.53; line(c, [[858 + Math.cos(a) * 110, FL - 215 + Math.sin(a) * 100], [858 + Math.cos(a) * 160, FL - 215 + Math.sin(a) * 150]], 7, '#fff'); }; c.restore(); },
    // 4 FLOOR LEVEL: new plan, pillows on his feet. pomf. pomf.
    (c, t, lt) => { const a = clamp((t - PIL[0] + 0.25) / 0.25), b = clamp((t - PIL[1] + 0.25) / 0.25); const sq = (p) => (t > p ? 1 - 0.35 * dec(t, p, 9) : 1);
      c.save(); cam(c, 580, FL - 90, 2.3 + lt * 0.15, -0.1, shakeAt(t, PIL[0], 6, 0.2) + shakeAt(t, PIL[1], 6, 0.2), t); kitchen(c, t); dogLie(c, 1010, FL + 34, 1.08, t, { zz: 1 });
      const lift = Math.sin(win(t, 4.15, 4.4) * Math.PI) * 0.6; stick(c, 560, HY - 24, HS, 0, { legL: [-0.32 - lift * 0.3, 0.1], legR: [0.32, -0.1] }, t);
      c.save(); c.translate(490, FL - 14); c.scale(1.05, sq(PIL[0])); pillow(c, 0, lerp(-600, -6, ein(a)), 0.95, 0.03); c.restore(); if (b > 0) { c.save(); c.translate(680, FL - 14); c.scale(1.05, sq(PIL[1])); pillow(c, 0, lerp(-600, -6, ein(b)), 0.95, -0.03, '#e3b9c4'); c.restore(); }
      for (const p of PIL) if (t > p && t < p + 0.3) for (let i = 0; i < 5; i++) { const q = (t - p) / 0.3; ell(c, (p === PIL[0] ? 490 : 680) + (i - 2) * 60 * (1 + q), FL - 30 - q * 90 - (i % 2) * 20, 9 * (1 - q) + 3, 5, '#fff', 3); } c.restore(); },
    // 5 WIDE TRACKING: struts past the dog. pomf pomf pomf pomf
    (c, t, lt) => { const u = clamp((t - 5.3) / 1.7), x = lerp(560, 1090, u), ph = (t - 5.5) / 0.35 * Math.PI, o = sneak(ph, { eyes: 'smug', mouth: 'smirk', look: [18, 0], tilt: Math.sin(ph) * 0.08, hL: [-96, -90 + Math.sin(ph) * 20], hR: [96, -90 - Math.sin(ph) * 20] });
      c.save(); cam(c, lerp(700, 960, u), 1240, 1.42, Math.sin(ph) * 0.012, 0, t); kitchen(c, t); dogLie(c, 800, FL - 6, 1.02, t, { zz: 1 }); const y = HY + 20 - Math.abs(Math.sin(ph)) * 26; const h = stick(c, x, y, HS, Math.sin(ph) * 0.05, o, t); mitts(c, h);
      const fl = legEnd(o.legL), fr = legEnd(o.legR); pillow(c, x + fl[0] * HS, y + fl[1] * HS + 6, 0.72, -Math.max(0, -Math.sin(ph)) * 0.4); pillow(c, x + fr[0] * HS, y + fr[1] * HS + 6, 0.72, -Math.max(0, Math.sin(ph)) * 0.4, '#e3b9c4'); if (t > 6.5) toy(c, 1330, FL + 14, 0.9, 0, -4); c.restore(); },
    // 6 OVERHEAD-ISH CU: the rubber piglet waits... the pillow comes down. SQUEEEAK
    (c, t, lt) => { const d = ein(win(t, 7.15, SQ1)), sq = t > SQ1 ? 0.92 + Math.sin(t * 60) * 0.05 * dec(t, SQ1, 3) : 0; c.save(); cam(c, 1330, FL - 120, 2.7 + lt * 0.2 + (t > SQ1 ? 0.25 : 0), 0.14, shakeAt(t, SQ1, 14, 0.4), t); kitchen(c, t);
      toy(c, 1330, FL + 14, 1.5, sq, 0); const py = lerp(FL - 560, FL - 62 , d); line(c, [[1330 - 30, py - 700], [1330, py - 20]], 24); line(c, [[1330 - 30, py - 700], [1330, py - 20]], 12, SKIN); ell(c, 1345, py - 30, 46, 22, SKIN, 7); pillow(c, 1330, py, 1.35, -0.1 * (1 - d), '#e3b9c4');
      if (t < SQ1 && t > 7.2) { c.fillStyle = 'rgba(18,18,24,.28)'; c.beginPath(); c.ellipse(1330, FL + 20, 60 + 130 * d, 20, 0, 0, TAU); c.fill(); } if (t > SQ1 && t < SQ1 + 0.5) burst(c, 1330, FL - 60, 190, 12, 9); c.restore(); },
    // 7 ECU: he lifts his foot sloooowly... it squeaks the whole way back up
    (c, t, lt) => { const u = win(t, SQ2[0], SQ2[1]); c.save(); if (t < 8.85) { cam(c, HX - 4, HY - 340, 3.9 + lt * 0.4, 0.1, 5, t); kitchen(c, t); stick(c, HX, HY, HS, 0, { eyes: 'fear', mouth: 'grit', sweat: 1, red: u * 0.6, look: [6, 24] }, t); }
      else { cam(c, 1330, FL - 130, 2.9, -0.12, 3, t); kitchen(c, t); toy(c, 1330, FL + 14, 1.5, 0.92 * (1 - u) , 0); const py = lerp(FL - 62, FL - 200, u); line(c, [[1300, py - 700], [1330, py - 20]], 24); line(c, [[1300, py - 700], [1330, py - 20]], 12, SKIN); ell(c, 1345, py - 30, 46, 22, SKIN, 7); pillow(c, 1330, py, 1.35, 0, '#e3b9c4'); strain(c, 1330, FL - 50, t, 200); } c.restore(); },
    // 8 DOG CU: both ears shoot up... ONE EYE OPENS
    (c, t, lt) => { const up = eout(win(t, 9.6, 9.72)), op = t > EYE; c.save(); cam(c, 945, FL - 110, 2.8 + lt * 0.12 + (op ? 0.6 * eout(win(t, EYE, EYE + 0.12)) : 0), -0.08, shakeAt(t, EYE, 10, 0.25), t); kitchen(c, t); dogLie(c, 800, FL + 34, 1.08, t, { eL: up, eR: up, eyeR: op ? 'open' : 'shut', look: [op ? 18 * eio(win(t, 10.25, 10.45)) : 0, 0], up: 8 * up }); if (t > 9.6 && t < 9.85) burst(c, 951, FL - 40, 250, 12, 8); c.restore(); },
    // 9 OVER THE DOG'S SHOULDER: nobody here. Just... a floor lamp. *plop*
    (c, t, lt) => { const d = ein(win(t, 10.75, PLOP)); c.save(); cam(c, 1090, 1240, 1.5 + lt * 0.07, 0.03, shakeAt(t, PLOP, 8, 0.2), t); kitchen(c, t, { bare: 1 });
      if (t < PLOP) { const h = stick(c, HX, HY, HS, 0, { eyes: 'wide', mouth: 'wobble', look: [-24, 10], hL: [-80, -240 + d * 40], hR: [80, -240 + d * 40], arm: [90, 86] }, t); const [sx, sy] = toW(0, lerp(-420, -238, d), HX); shadeP(c, sx, sy, HS * 0.98); mitts(c, h); }
      else lampMan(c, HX, t, { shiver: 0.7, low: t < 11.5 ? 0 : 0.2, st: { eyes: 'wide', look: [lerp(-26, 26, eio(win(t, 11.6, 11.9))), 0], mouth: t > 11.5 ? 'wobble' : 'flat' } });
      dogHead(c, 850, FL + 10, 2.0, t, { eL: 1, eR: 1, eyes: 'half', rot: 0.18, look: [22, -14], sL: Math.sin(t * 5) * 0.1 }); c.restore(); },
    // 10 CU: a hand sneaks up... *click*. The lamp turns ON. Very convincing.
    (c, t, lt) => { const on = t > PULL, r = eio(win(t, 12.4, 12.85)), pl = t > PULL - 0.1 && t < PULL + 0.15 ? 1 : 0; c.save(); cam(c, HX + 20, HY - 330, 2.75 + lt * 0.15, -0.05, 0, t); kitchen(c, t, { bare: 1 });
      const h = lampMan(c, HX, t, { lit: on ? 1 : 0, pull: pl, shiver: on ? 0 : 0.5, st: { eyes: on ? 'happy' : 'wide', look: [r * 22, 4], mouth: on ? 'grin' : 'flat', hR: [lerp(26, 78, r), lerp(-20, -178 + pl * 16, r)], arm: [70, 66] } }); mitts(c, [h[1]]); c.restore(); if (on && t < PULL + 0.12) { c.fillStyle = `rgba(255,244,200,${0.7 * (1 - (t - PULL) / 0.12)})`; c.fillRect(-100, -100, 1300, 2200); } },
    // 11 DOG CU, lit warm: squints... hmm... lamp. Back to sleep
    (c, t, lt) => { const dn = eio(win(t, EYEDN, EYEDN + 0.25)); c.save(); cam(c, 945, FL - 100, 3.0 - lt * 0.1, 0.06, 0, t); kitchen(c, t, { bare: 1 }); warm(c); dogLie(c, 800, FL + 34, 1.08, t, { eL: 1 - dn, eR: 1 - dn, eyes: dn > 0.6 ? 'shut' : 'half', look: [Math.sin(t * 5) * 14, 0], up: 8 * (1 - dn), zz: dn > 0.9 }); c.restore(); },
    // 12 LOW ANGLE: the jar. The LAST cookie. He rises behind it
    (c, t, lt) => { const r = eout(win(t, 15.5, 16.1)); c.save(); cam(c, JX + 20, CT - 150, 2.35 + lt * 0.18, -0.07, 0, t); kitchen(c, t, { bare: 1, noJar: 1 }); const h = stick(c, JX + 30, HY + 120 - r * 120, HS, 0, { eyes: 'wide', mouth: r > 0.9 ? 'grin' : 'o', look: [-6, 26], hL: [(JX - 70 - JX - 30) / HS, (CT - 74 - (HY + 120 - r * 120)) / HS], hR: [66 / HS, (CT - 74 - (HY + 120 - r * 120)) / HS], arm: [74, 70] }, t);
      c.save(); rect(c, 676, CT, 850, 34, TOP, 8, 8); rect(c, 700, CT + 34, 800, 300, CAB, 8); jar(c, JX, CT, { glow: 0.6 + 0.3 * Math.sin(t * 5) }); c.restore(); for (let i = 0; i < 2; i++) ell(c, JX + (i ? 96 : -70), CT - 74, 23, 23, SKIN, 7); sparkle(c, JX + 80, CT - 190, t, 1); c.restore(); },
    // 13 MACRO: the ceramic lid. skrrrrk... millimetre by millimetre
    (c, t, lt) => { const u = win(t, SCRAPE[0], SCRAPE[1]), j = u > 0 && u < 1 ? Math.sin(t * 80) * 0.03 : 0; c.save(); cam(c, JX + 10, CT - 200, 3.6 + lt * 0.3, 0.1, u > 0 && u < 1 ? 4 : 0, t); kitchen(c, t, { bare: 1, noJar: 1 }); stick(c, JX + 60, HY + 30, HS, 0, { eyes: t % 0.5 < 0.25 ? 'squint' : 'shut', mouth: 'grit', sweat: 1, hL: [60, -40], hR: [60, -50] }, t);
      rect(c, 676, CT, 850, 34, TOP, 8, 8); const lf = u * 46; { const pts = [[JX - 260, CT + 10], [JX - 150, CT - 60], [JX - 4, CT - 190 - lf]]; line(c, pts, 23); line(c, pts, 11, SKIN); } jar(c, JX, CT, { lift: lf, lrot: j - u * 0.16, glow: 0.5 }); ell(c, JX - 4, CT - 190 - lf, 24, 22, SKIN, 7); if (u > 0 && u < 1) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) line(c, [[JX + s * 86, CT - 130 - i * 22], [JX + s * (112 + Math.sin(t * 60 + i) * 8), CT - 136 - i * 28]], 6, '#fff'); c.restore(); },
    // 14 GLORY: the cookie, held up to the heavens
    (c, t, lt) => { const r = eout(win(t, 18.45, GLORY)), y = lerp(-120, -286, r); c.save(); cam(c, HX, HY - 260, 1.75 + lt * 0.1, 0.03, 0, t); kitchen(c, t, { bare: 1, jar: { open: 1, empty: 1 } }); const [kx, ky] = toW(0, y - 122, HX, HY + 60);
      c.save(); c.translate(kx, ky); c.rotate(t * 0.6); for (let i = 0; i < 14; i++) { c.rotate(TAU / 14); c.fillStyle = i % 2 ? `rgba(255,236,150,${0.62 * r})` : `rgba(255,255,255,${0.25 * r})`; c.beginPath(); c.moveTo(0, 0); c.lineTo(-110, -1300); c.lineTo(110, -1300); c.closePath(); c.fill(); } c.restore();
      const h = stick(c, HX, HY + 60, HS, 0, { eyes: 'happy', mouth: 'grin', tear: 1, hL: [-34, y - 60], hR: [34, y - 60], arm: [122, 118], tilt: Math.sin(t * 4) * 0.05 }, t); cookie(c, kx, ky, 1.7, Math.sin(t * 3) * 0.1); mitts(c, h); sparkle(c, kx - 100, ky - 60, t, 1.4); sparkle(c, kx + 105, ky + 20, t + 1, 1.2); sparkle(c, kx + 40, ky - 110, t + 2, 1); c.restore(); },
    // 15 DUTCH CU: cookie in mouth, he turns... the elbow nudges the spoon. It tips. Slow motion
    (c, t, lt) => { const f = t > NUDGE ? win(t, NUDGE, 21.4) : 0; c.save(); cam(c, 1235, CT - 150, 2.05 + lt * 0.12, -0.14, 0, t); kitchen(c, t, { bare: 1, noSpoon: 1, jar: { open: 1, empty: 1 } }); const el = Math.sin(win(t, 20.45, 20.95) * Math.PI);
      const h = stick(c, HX - 10 + el * 24, HY, HS, 0, { eyes: t > NUDGE + 0.15 ? 'wide' : 'happy', look: t > NUDGE + 0.15 ? [28, 6] : [0, 0], mouth: 'none', hL: [-60, -70], hR: [70 + el * 34, -96], arm: [76, 72] }, t); mitts(c, h); const [mx, my] = toW(0, -188, HX - 10 + el * 24); cookie(c, mx, my, 0.86, 0.3);
      const e = eout(f); spoonP(c, 1316 + e * 120, CT - 120 - Math.sin(f * 2.2) * 130, 1.15, 0.12 + f * 2.6); if (t > NUDGE && t < NUDGE + 0.2) burst(c, 1300, CT - 110, 50, 6, 6); c.restore(); },
    // 16 FLOOR LEVEL: the toe shoots out... tk. Caught
    (c, t, lt) => { const d = Math.pow(win(t, 21.4, TOE), 1.7), k = eout(win(t, TOE - 0.18, TOE)), b = t > TOE ? Math.sin((t - TOE) * 26) * dec(t, TOE, 7) : 0; c.save(); cam(c, 1290, FL - 170, 2.3 + lt * 0.12, 0.09, shakeAt(t, TOE, 5, 0.15), t); kitchen(c, t, { bare: 1, noSpoon: 1 });
      const lg = [lerp(0.1, 1.05, k), lerp(0, -0.25, k)], hx = HX, f = legEnd(lg), [fx, fy] = toW(f[0], f[1], hx); dogLie(c, 800, FL + 34, 1.08, t, { zz: 1 }); stick(c, hx, HY, HS, 0, { legL: [-0.06, 0.05], legR: lg, eyes: 'wide', look: [24, 26], mouth: 'none' }, t); { const [qx, qy] = toW(0, -188, hx); cookie(c, qx, qy, 0.86, 0.3); } spoonP(c, lerp(1490, fx + 12, d), lerp(CT - 230, fy - 66, d) + b * 20, 1.1, lerp(5, TAU, d) + b * 0.5); if (t > TOE && t < TOE + 0.22) burst(c, fx + 10, fy + 10, 60, 7, 7); c.restore(); },
    // 17 MED: the lid slides off the counter: caught! ...and his head BUMPS the rack
    (c, t, lt) => { const g = eout(win(t, LIDC - 0.2, LIDC)), bp = t > BUMP; c.save(); cam(c, 1090, bp ? 1010 : 1130, 1.75 + lt * 0.08, -0.07, shakeAt(t, BUMP, 14, 0.25), t); kitchen(c, t, { bare: 1, noSpoon: 1, jar: { open: 1, empty: 1 }, sway: bp ? 0.12 : 0 });
      const ly = lerp(CT - 4, FL - 250, ein(win(t, 22.75, LIDC))), lx = lerp(1060, HX - 192, win(t, 22.6, LIDC)); const up = eout(win(t, 23.45, BUMP)) * 60;
      const h = stick(c, HX, HY - up, HS, 0, { eyes: bp ? 'shut' : 'wide', look: [-22, 14], mouth: 'none', legL: [-0.06, 0.05], legR: [1.05, -0.25], hL: [lerp(-80, -128, g), lerp(-90, t < 23.4 ? -50 : -120, g)], hR: [90, -120], arm: [78, 74] }, t); mitts(c, h); const [mx, my] = toW(0, -188, HX, HY - up); cookie(c, mx, my, 0.86, 0.3); const f = legEnd([1.05, -0.25]); spoonP(c, HX + f[0] * HS + 12, HY - up + f[1] * HS - 66, 1, 0.05);
      if (t < LIDC) lidP(c, lx, ly, 1.05, Math.sin(t * 9) * 0.4); else { const [a, b] = toW(-128, t < 23.4 ? -66 : -138, HX, HY - up); lidP(c, a, b, 1.05, Math.sin(t * 12) * 0.12); } if (bp && t < BUMP + 0.25) burst(c, HX, HY - up - 450, 60, 8, 9); c.restore(); },
    // 18 WIDE (MID-POINT): everything falls. He catches ALL of it
    (c, t, lt) => { let n = 2; CATCH.forEach((k, i) => { if (t >= k) n = 3 + i; }); let sh = 0; CATCH.forEach((k) => { sh += shakeAt(t, k, 7, 0.18); }); c.save(); cam(c, HX - 5, lerp(1200, 1090, eio(win(t, 24.4, 25.9))), lerp(1.4, 1.2, eio(win(t, 24.4, 25.9))) + lt * 0.02, 0, sh, t); kitchen(c, t, { bare: 1, noSpoon: 1, jar: { open: 1, empty: 1 }, rack: [0, 0, 0], noCups: 1 }); dogLie(c, 740, FL + 34, 1.0, t, { zz: 1 });
      tower(c, t, n, t < 26 ? 0.1 : 0.05, { eyes: 'wide', look: [0, t > 26 ? 0 : -24] }); const fall = [[1075, 890, HX, HY - 447, 0], [1225, 900, HX + 189, HY - 279, 4], [1370, 900, HX, HY - 545, 2], [1420, 600, HX, HY - 675, 3]];
      fall.forEach(([x0, y0, x1, y1, k], i) => { const a = CATCH[i] - 0.42, u = win(t, a, CATCH[i]); if (t < CATCH[i] && (t > a || i < 3)) pot(c, lerp(x0, x1, u), lerp(y0 - (i > 0 ? 180 : 60), y1, u * u) - Math.sin(u * Math.PI) * 120, 0.98, Math.sin(u * Math.PI) * 1.2 * (i % 2 ? 1 : -1), k); if (t > CATCH[i] && t < CATCH[i] + 0.18) burst(c, x1, y1 - 40, 90, 8, 7); }); c.restore(); },
    // 19 MACRO: silence. Is it over? ...phew
    (c, t, lt) => { const s = t > SIGH; c.save(); cam(c, HX, HY - 330, 3.3 + lt * 0.2, 0.05, 0, t); kitchen(c, t, { bare: 1, noSpoon: 1, jar: { open: 1, empty: 1 }, rack: [0, 0, 0], noCups: 1 }); tower(c, t, 6, 0.035, { eyes: s ? 'happy' : 'fear', sweat: s ? 0 : 1, look: [Math.sin(t * 8) * 22, 0] }); if (s) for (let k = 0; k < 2; k++) { const q = clamp((t - SIGH) / 0.6); c.save(); c.globalAlpha = 1 - q; ell(c, HX + (k ? 1 : -1) * (80 + q * 110), HY - 262, 20 + q * 20, 14 + q * 12, '#fff', 4); c.restore(); } c.restore(); },
    // 20 MACRO: one tiny crumb lets go. It falls... and falls... tik
    (c, t, lt) => { const u = win(t, CRUMB, TIK), hit = t > TIK, z = hit ? 5.5 : 4.2, y0 = HY - 238, y = lerp(y0, FL + 40, u * u * 0.75 + u * 0.25), b = hit ? Math.abs(Math.sin((t - TIK) * 22)) * 16 * dec(t, TIK, 10) : 0; c.save(); cam(c, HX + 20, Math.min(y + 10, FL + 10), z, 0.06, 0, t); kitchen(c, t, { bare: 1, noSpoon: 1, jar: { open: 1, empty: 1 }, rack: [0, 0, 0], noCups: 1 }); tower(c, t, 6, 0.03, { eyes: 'fear', look: [4, 28 ] });
      if (!hit && u > 0.05) for (let i = 0; i < 4; i++) line(c, [[HX + 4 + i * 11, y - 50 - hsh(i) * 30], [HX + 4 + i * 11, y - 110 - hsh(i, 1) * 40]], 3, 'rgba(255,255,255,.6)');
      c.save(); c.translate(HX + 20, y - b); c.rotate(t * 7 * (hit ? 0 : 1)); poly(c, [[-13, -7], [2, -14], [14, -4], [10, 10], [-8, 11]], '#d99b52', 4); ell(c, 2, 0, 4, 4, '#4a2a1c', 0); c.restore(); if (hit) for (let i = 0; i < 2; i++) { const q = (t - TIK - i * 0.08) / 0.25; if (q > 0 && q < 1) { c.save(); c.globalAlpha = 1 - q; c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.ellipse(HX + 20, FL + 46, 20 + q * 90, 6 + q * 22, 0, 0, TAU); c.stroke(); c.restore(); } } c.restore(); },
    // 21 DOG ECU: both eyes SNAP open. FOOD
    (c, t, lt) => { const op = t > SNAP, p = eout(win(t, SNAP, SNAP + 0.1)); c.save(); cam(c, 951, FL - 80, 3.2 + p * 0.9 + lt * 0.15, -0.09 * p, shakeAt(t, SNAP, 26, 0.35), t); kitchen(c, t, { bare: 1 }); dogLie(c, 800, FL + 34, 1.08, t, { eL: p, eR: p, eyes: op ? 'wide' : 'shut', up: 10 * p, look: [op ? 12 * eio(win(t, 30.3, 30.45)) : 0, -4] }); c.restore(); if (op && t < SNAP + 0.6) speed(c, 540, 960, 26, t, 'rgba(255,255,255,.75)'); },
    // 22 TWO-SHOT: the biggest, wettest puppy eyes in the world. Tail: thump. thump
    (c, t, lt) => { c.save(); cam(c, 985, 1205, 1.45 + lt * 0.05, 0.03, 0, t); kitchen(c, t, { bare: 1, noSpoon: 1, jar: { open: 1, empty: 1 }, rack: [0, 0, 0], noCups: 1 }); tower(c, t, 6, 0.05, { eyes: 'wide', look: [-28, 18] }); const on = t > THUMP0 ? 1 : 0; dogSit(c, 850, FL + 40, 1.0, t, { eL: 0.15, eR: 0.15, eyes: 'puppy', look: [14, -12], mouth: 'pant', wag: on * thump(t) * 0.35 }); if (on && thump(t) < -0.6) burst(c, 712, FL - 100, 24, 6, 7); c.restore(); },
    // 23 MACRO on him: no no no no. The tower starts to shiver
    (c, t, lt) => { const k = win(t, 32.5, 33.9); c.save(); cam(c, HX, HY - 350, 2.35 + lt * 0.1, 0.08, 3 + k * 9 * Math.max(0, -thump(t)), t); kitchen(c, t, { bare: 1, noSpoon: 1, jar: { open: 1, empty: 1 }, rack: [0, 0, 0], noCups: 1 }); tower(c, t, 6, 0.06 + k * 0.12, { eyes: 'fear', sweat: 1, look: [-24, 16], tilt: Math.sin(t * 26) * 0.14 }); c.restore(); },
    // 24 LOW ANGLE: tail at full power... CRASH
    (c, t, lt) => { const cr = t > CRASH, u = Math.max(0, t - CRASH); c.save(); cam(c, 1040, 1250, 1.45 + lt * 0.05, -0.1, cr ? shakeAt(t, CRASH, 34, 0.7) : 9 * Math.max(0, -thump(t)), t); kitchen(c, t, { bare: 1, noSpoon: 1, jar: { open: 1, empty: 1 }, rack: [0, 0, 0], noCups: 1 });
      if (!cr) tower(c, t, 6, 0.24, { eyes: 'fear', look: [0, -26] }); else { const h = stick(c, HX + 10, HY, HS, u * 0.5, { eyes: 'shut', mouth: 'scream', hL: [-150, -190], hR: [150, -190], arm: [92, 88], legR: [0.8, -0.4] }, t); mitts(c, h); [[0, -300, 0, -160], [126, -186, 4, 340], [0, -396, 2, 120], [0, -470, 3, -330], [-128, -172, 9, -420], [140, 0, 8, 420]].forEach(([lx, ly, k, vx], i) => { const [a, b] = toW(lx, ly, HX), X = a + vx * u * 1.6, Y = Math.min(FL + 30, b - 420 * u * (1 + i * 0.12) + 2600 * u * u * 0.8); if (k === 9) lidP(c, X, Y, 1.05, u * 9); else if (k === 8) spoonP(c, X, Y, 1, u * 12); else pot(c, X, Y, 1, u * (i % 2 ? 8 : -7), k); }); }
      const ck = clamp(u / (CHOMP - CRASH)), ate = t > CHOMP; dogSit(c, 830, FL + 40 - (cr ? Math.sin(clamp((t - CHOMP + 0.2) / 0.4) * Math.PI) * 70 : 0), 1.0, t, { eL: cr ? 1 : 0.15, eR: cr ? 1 : 0.15, eyes: ate ? 'shut' : cr ? 'wide' : 'puppy', look: [14, -14], mouth: ate ? 'flat' : 'pant', wag: Math.sin(t * 30) * 0.45 }); if (cr && !ate) cookie(c, lerp(HX, 835, ck), lerp(HY - 282, FL - 296, ck * ck) - Math.sin(ck * Math.PI) * 170, 1.15, u * 9); if (ate) { burst(c, 832, FL - 330, 150, 9, 9); for (let i = 0; i < 7; i++) { const q = t - CHOMP, a = -2.8 + i * 0.4; ell(c, 832 + Math.cos(a) * (125 + q * 520), FL - 330 + Math.sin(a) * (120 + q * 420) + q * q * 1500, 9, 8, '#d99b52', 4); } } if (cr && u < 0.35) burst(c, HX, HY - 260, 240, 12, 12); c.restore(); },
    // 25 AT THE LENS: the kettle. CLONNNG
    (c, t, lt) => { const u = clamp((t - 34.9) / (LENS - 34.9)), hit = t > LENS, s = lerp(1.3, 7.4, Math.pow(u, 2.2)); c.save(); cam(c, 540, 960, 1, 0, shakeAt(t, LENS, 40, 0.35), t); c.fillStyle = WALL; c.fillRect(-300, -300, 1700, 2600); c.fillStyle = FLOOR; c.fillRect(-300, 1500, 1700, 900); speed(c, 540, 960, 34, t, 'rgba(255,255,255,.55)');
      pot(c, 540 + 120 * (1 - u), 700 + 300 * u * s * 0.42 + 0 * s, s, (1 - u) * 5, 2); if (hit) { c.save(); c.translate(540, 800); for (let i = 0; i < 11; i++) { const a = i * TAU / 11 + 0.2, r = 260 + hsh(i) * 500; line(c, [[Math.cos(a) * 30, Math.sin(a) * 30], [Math.cos(a + 0.12) * r * 0.5, Math.sin(a + 0.12) * r * 0.5], [Math.cos(a) * r, Math.sin(a) * r]], 9, '#fff'); } c.restore(); } c.restore(); },
    // 26 WIDE: the lid spins... wowowowow... stops. The dog licks his lips. The cookie is gone
    (c, t, lt) => { const sp = clamp((SETTLE - t) / 1.2), h0 = 0.12 + 0.5 * sp * Math.abs(Math.sin(t * (18 + (1 - sp) * 40))); c.save(); cam(c, 1000, 1290, 1.32 + lt * 0.04, 0, 0, t); kitchen(c, t, { bare: 1, noSpoon: 1, jar: { open: 1, empty: 1 }, rack: [0, 0, 0], noCups: 1 });
      const h = stick(c, 1160, HY, HS, 0, { eyes: t < 36.6 ? 'wide' : 'open', mouth: 'frown', look: [t < 36.5 ? 0 : -30, 20], hL: [-70, -50], hR: [70, -50] }, t); mitts(c, h); const [a, b] = toW(0, -324, 1160); pot(c, a, b, 1.05, Math.PI + 0.1, 4);
      dogSit(c, 850, FL + 40, 1.0, t, { eyes: 'half', eL: 0, eR: 0, lick: t * 9, wag: Math.sin(t * 6) * 0.15, look: [0, 0] }); pot(c, 1380, FL + 60, 1, 0.1, 0); pot(c, 1290, FL + 110, 0.9, 1.5, 3); spoonP(c, 1010, FL + 130, 1, 1.4); for (let i = 0; i < 5; i++) poly(c, [[850 + i * 38 - 80, FL + 70 + (i % 2) * 16], [862 + i * 38 - 80, FL + 66 + (i % 2) * 16], [860 + i * 38 - 80, FL + 78 + (i % 2) * 16]], '#d99b52', 0);
      c.save(); c.translate(1060, FL + 86); c.rotate(t * 14 * sp); c.scale(1, h0 + 0.2); ell(c, 0, 0, 74, 74, RED, 7); ell(c, 0, 0, 20, 20, '#f08a7a', 5); c.restore(); c.restore(); },
    // 27 TWO-SHOT CU: *click*. The hall light. Footsteps. They look at each other
    (c, t, lt) => { const on = t > HALL, lk = t > 38.15; c.save(); cam(c, 1005, 1190, 2.0 + lt * 0.12, 0.05, shakeAt(t, 38.0, 4, 0.12) + shakeAt(t, 38.35, 5, 0.12), t); kitchen(c, t, { bare: 1, noSpoon: 1, noJar: 1, rack: [0, 0, 0], noCups: 1 }); if (on) { warm(c); }
      stick(c, 1150, HY, HS, 0, { eyes: on ? 'fear' : 'open', mouth: on ? 'wobble' : 'frown', look: lk ? [-30, 16] : on ? [-30, -4] : [-26, 20], sweat: on ? 1 : 0 }, t); const [a, b] = toW(0, -324, 1150); pot(c, a, b, 1.05, Math.PI + 0.1, 4); dogSit(c, 870, FL - 10, 1.12, t, { eyes: on ? 'wide' : 'half', eL: on ? 0.9 : 0, eR: on ? 0.9 : 0, look: lk ? [26, -16] : [-24, 0] }); c.restore(); },
    // 28 WIDE at the door: two perfectly normal lamps
    (c, t, lt) => { const d = eout(win(t, 38.75, HIDE)); c.save(); cam(c, 330, 1255, 1.5 + lt * 0.05, -0.02, shakeAt(t, HIDE, 8, 0.2), t); kitchen(c, t, { hall: 1, bare: 1 }); hides(c, t, d); const fy = FL + 130, g = win(t, 39.2, 40.3); c.fillStyle = 'rgba(18,18,40,.4)'; c.beginPath(); c.ellipse(60 + g * 40, FL + 60, 60 + g * 60, 26, 0.5, 0, TAU); c.ellipse(-20 + g * 20, FL + 10, 50, 20, 0.5, 0, TAU); c.fill(); c.restore(); },
    // 29 MED: someone else in a nightcap... also on tiptoe. Shhh
    (c, t, lt) => { const x = lerp(-150, 25, eio(win(t, 40.3, 41.5))); c.save(); cam(c, 205, 1190, 1.62 + lt * 0.06, 0.04, 0, t); kitchen(c, t, { hall: 1, bare: 1 }); hides(c, t, 1, 0.4); const o = sneak((t - ENTER) * 6, { eyes: 'squint', mouth: 'smirk', look: [Math.sin(t * 5) * 26, 0] }); const h = stick(c, x, HY, HS, 0.05, o, t); mitts(c, h); nightcap(c, x + 14, HY, HS, t); c.restore(); },
    // 30 MACRO: under the shades: they look at each other
    (c, t, lt) => { const lk = eio(win(t, 42.2, 42.4)); c.save(); cam(c, 405, 1200, 2.15 + lt * 0.15, -0.06, 0, t); kitchen(c, t, { hall: 1, bare: 1 }); hides(c, t, 1, 0.15, lk); c.restore(); },
    // 31 WIDE = frame 0: same sneak, same floorboard... (the loop is the creak)
    (c, t, lt) => { const u = clamp(lt / 1.5), x = lerp(440, 545, u), ph = lerp(-Math.PI * 0.9, 1.1, u); c.save(); cam(c, lerp(560, 718, eio(u)), 1215, 1.25 + u * 0.03, 0, 0, t); kitchen(c, t, { noLamp: 1, rack: [0, 0, 0], jar: { open: 1, empty: 1 } }); lampMan(c, LX, t, { low: 1, st: { eyes: 'shut' } }); dogLamp(c, 800 + Math.floor(lt / 0.3) * 20 + 20 * eio(clamp((lt % 0.3) / 0.15)), t, 0.2, [-24, 0]); const h = stick(c, x, HY, HS, 0.05, sneak(ph, { eyes: 'squint', mouth: 'smirk', look: [20, 4] }), t); mitts(c, h); nightcap(c, x + 14, HY, HS, t); c.restore(); },
  ];
  function dogLamp(c, x, t, shiver, look = [0, 0], eyes = 'wide') { const sh = Math.sin(t * 50) * 3 * shiver; dogSit(c, x + sh, FL + 6, 0.92, t, { eyes, eL: 0, eR: 0, look, wag: Math.sin(t * 12) * 0.2 }); shadeP(c, x + sh, FL + 6 - 306 * 0.92 - 30, 1.15, 0.03, 0); }
  function hides(c, t, d, shiver = 0.6, lk = 0) { const look = lk ? [28 * lk, 14 * lk] : [-26, 0]; const y = (1 - d) * -500; c.save(); if (d < 1) { const x = lerp(700, LX, d); pot(c, x + 150 + d * 260, HY - 520 - Math.sin(d * 3) * 60, 1, Math.PI + d * 5, 4); stick(c, x, HY, HS, -0.2, { eyes: 'wide', mouth: 'grit', legL: [-0.7, 0.2], legR: [0.7, -0.4], hL: [-90, -100], hR: [90, -100] }, t); dogSit(c, x + 200, FL + 6, 0.92, t, { eyes: 'wide', eL: 0.6, eR: 0.6 }); for (let i = 0; i < 4; i++) line(c, [[x + 330, FL - 330 + i * 90], [x + 470, FL - 330 + i * 90]], 8, 'rgba(255,255,255,.5)'); }
    else { lampMan(c, LX, t, { shiver, st: { eyes: 'wide', look, mouth: 'flat' } }); dogLamp(c, LX + 215, t, shiver, lk ? [-26 * lk, -16 * lk] : [-22, -8]); } c.restore(); }
  function badge(c) { c.save(); c.font = '700 58px "Fredoka"'; const s = 'me vs the last cookie at 3am', w = c.measureText(s).width + 80; c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.roundRect(540 - w / 2, 170, w, 96, 48); c.fill(); c.fillStyle = INK; c.textAlign = 'center'; c.fillText(s, 540, 238); c.restore(); }
  function explainer(ctx, Wc, Hc, t) { ctx.save(); ctx.scale(Wc / W, Hc / HH); let i = 0; while (i < SH.length - 1 && t >= CUT[i + 1]) i++; { const lt = t - CUT[i], z = 1.03 + 0.03 * clamp(lt / 1.6) + 0.012 * Math.sin(t * 1.3); ctx.save(); ctx.translate(540 + Math.sin(t * 0.9) * 14, 960 + Math.cos(t * 0.7) * 12); ctx.scale(z, z); ctx.rotate(Math.sin(t * 0.6) * 0.006); ctx.translate(-540, -960); SH[i](ctx, t, lt); ctx.restore(); } badge(ctx); ctx.restore(); }
  function scoreSound(k) { CUT.slice(1, -1).forEach((c) => k.play('swish', c, { gain: 0.05, minor: true })); }
  window.BEATS = SH.map((_, i) => ({ id: 'shot' + (i + 1), s: CUT[i], e: Math.min(DURATION, CUT[i + 1]) }));
  window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
  window.thumbnail = (ctx, Wc, Hc) => explainer(ctx, Wc, Hc, 26.2);
})();
