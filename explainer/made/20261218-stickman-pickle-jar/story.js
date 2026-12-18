// ===== Wordless stickman comedy Short, 1080x1920, 16 s: "me vs a pickle jar" (original premise and gags) =====
// Shots: wide knuckle-crack, Dutch ECU on the lid, macro on the straining face, POV hot tap (jar squirts out like soap),
// low-angle spoon whack (spoon snaps), mid-point whole-body spin, ECU of the pickles laughing, low-angle slam,
// lid flying at the lens, wide payoff (lid bonks him and screws itself back on; he cracks his knuckles again = loop).
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2, DURATION = 16;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
  const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2), eout = (x) => 1 - Math.pow(1 - x, 3), ein = (x) => x * x * x;
  const win = (t, a, b) => clamp((t - a) / (b - a));
  const hsh = (x, y = 0) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  const INK = '#151517', SKIN = '#a7adb5', WALL = '#d3cbb8', TILE = '#e4ddcc', WOOD = '#c9a77e', CAB = '#8fa08c', FLOOR = '#8c9096', RED = '#d84a3a', PICK = '#79a33f';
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

  // ---------- pickles: the jar's smug little residents ----------
  function pickle(c, x, y, h, rot, mood, t, k) {
    const bob = mood === 'laugh' ? Math.abs(Math.sin(t * 14 + k)) * 14 : mood === 'cheer' ? Math.abs(Math.sin(t * 8 + k)) * 22 : Math.sin(t * 2 + k) * 3;
    c.save(); c.translate(x, y - bob); c.rotate(rot + (mood === 'laugh' ? Math.sin(t * 14 + k) * 0.12 : 0));
    rect(c, -24, -h, 48, h, PICK, 6, 24);
    for (let i = 0; i < 5; i++) ell(c, (hsh(k, i) - 0.5) * 26, -h * (0.15 + 0.15 * i) + 10, 4, 4, '#4f7426', 0);
    const ey = -h + 34;
    for (const u of [-1, 1]) { if (mood === 'laugh') line(c, [[u * 11 - 7, ey + 2], [u * 11, ey - 4], [u * 11 + 7, ey + 2]], 4); else { ell(c, u * 11, ey, 9, 10, '#fff', 4); ell(c, u * 11 + 2, ey - 1 + (mood === 'watch' ? -3 : 0), 4, 4, INK, 0); } }
    if (mood === 'laugh' || mood === 'cheer') ell(c, 0, ey + 24, 11, 9 + Math.sin(t * 28 + k) * 3, '#5a2a30', 4);
    else { c.beginPath(); c.arc(0, ey + 14, 10, 0.2, Math.PI - 0.2); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); }
    c.restore();
  }
  // ---------- the jar (base at y, lid centre at y - 240*s) ----------
  function lidSide(c, w, ang) { rect(c, -w / 2, -22, w, 44, RED, 7, 8); c.save(); c.beginPath(); c.rect(-w / 2, -22, w, 44); c.clip(); for (let i = 0; i < 14; i++) { const xx = -w / 2 + ((i * 15 + ang * 70) % (w + 10) + w + 10) % (w + 10); line(c, [[xx, -16], [xx, 16]], 4, 'rgba(21,21,23,0.45)'); } c.restore(); line(c, [[-w / 2 + 10, -12], [w / 2 - 10, -12]], 4, 'rgba(255,255,255,0.45)'); }
  function jar(c, x, y, s, o = {}, t = 0) {
    c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s);
    if (o.shadow !== false) ell(c, 0, 4, 120, 14, 'rgba(21,21,23,0.18)', 0);
    c.save(); c.beginPath(); c.roundRect(-105, -200, 210, 200, 34); c.clip();
    c.fillStyle = '#e3efe9'; c.fillRect(-110, -210, 220, 220);
    const lvl = -170 + (o.slosh ? Math.sin(t * 18) * 10 : 0); c.fillStyle = 'rgba(196,210,110,0.75)'; c.beginPath(); c.moveTo(-110, lvl + (o.slosh ? Math.sin(t * 18) * 12 : 0)); c.lineTo(110, lvl - (o.slosh ? Math.sin(t * 18) * 12 : 0)); c.lineTo(110, 10); c.lineTo(-110, 10); c.closePath(); c.fill();
    const md = o.mood || 'calm';
    pickle(c, -56, -10, 150, -0.1, md, t, 1); pickle(c, 56, -10, 145, 0.1, md, t, 3); pickle(c, 0, -6, 160, 0.02, md, t, 2);
    c.fillStyle = 'rgba(255,255,255,0.55)'; c.fillRect(-88, -186, 16, 160); c.fillRect(-64, -186, 7, 160);
    c.restore();
    rect(c, -105, -200, 210, 200, null, 8, 34);
    rect(c, -82, -220, 164, 22, '#e3efe9', 7, 4);
    if (!o.noLid) { const ly = o.lidY || 0; c.save(); c.translate(0, -240 + ly); c.rotate(o.lidRot || 0); lidSide(c, 184, o.lidAng || 0); c.restore(); }
    c.restore();
  }
  function lidFace(c, x, y, r, rot) { c.save(); c.translate(x, y); c.rotate(rot); ell(c, 0, 0, r, r, RED, 8); for (let i = 0; i < 36; i++) { const a = i * TAU / 36; line(c, [[Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9], [Math.cos(a) * r, Math.sin(a) * r]], 4, 'rgba(21,21,23,0.5)'); } ell(c, 0, 0, r * 0.72, r * 0.72, '#e46a5a', 5); c.font = `800 ${r * 0.34}px "Alegreya Sans"`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('PICKLES', 0, 0); c.restore(); }
  const speed = (c, cx, cy, n, t, col = 'rgba(21,21,23,0.55)') => { for (let i = 0; i < n; i++) { const a = hsh(i) * TAU, r0 = 480 + ((t * 2400 + hsh(i, 2) * 900) % 900); c.strokeStyle = col; c.lineWidth = 6 + hsh(i, 3) * 6; c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * (r0 + 260), cy + Math.sin(a) * (r0 + 260)); c.stroke(); } };
  const strain = (c, x, y, t, r = 120) => { for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + 0.3, j = Math.sin(t * 40 + i) * 6; line(c, [[x + Math.cos(a) * (r + j), y + Math.sin(a) * (r + j)], [x + Math.cos(a) * (r + 40 + j), y + Math.sin(a) * (r + 40 + j)]], 7); } };
  const stars = (c, x, y, t, r = 120) => { for (let i = 0; i < 4; i++) { const a = t * 6 + i * TAU / 4; c.save(); c.translate(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.3); c.rotate(t * 5); c.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? 10 : 24, b = k * Math.PI / 5; c.lineTo(Math.cos(b) * rr, Math.sin(b) * rr); } c.closePath(); c.fillStyle = '#f2d04a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.restore(); } };
  const drops = (c, x, y, t0, t, n = 14, sp = 900) => { const dt = t - t0; if (dt < 0 || dt > 1.2) return; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (hsh(i, 7) - 0.5) * 1.6, v = sp * (0.5 + hsh(i, 8)); const px = x + Math.cos(a) * v * dt, py = y + Math.sin(a) * v * dt + 1400 * dt * dt; ell(c, px, py, 10, 13, 'rgba(196,210,110,0.95)', 4); } };

  // ---------- the kitchen (world 1080 wide; counter top 1445; he stands behind it, hips 1400) ----------
  const CT = 1445, HX = 540, HY = 1400, HS = 1.5;
  function kitchen(c, t) {
    c.fillStyle = WALL; c.fillRect(-1200, -1200, 3500, 3600);
    c.fillStyle = TILE; c.fillRect(-1200, 1100, 3500, 345); for (let i = -20; i < 40; i++) line(c, [[i * 90, 1100], [i * 90, 1445]], 3, 'rgba(21,21,23,0.12)'); for (let j = 0; j < 4; j++) line(c, [[-1200, 1100 + j * 90], [2300, 1100 + j * 90]], 3, 'rgba(21,21,23,0.12)');
    line(c, [[-1200, 1100], [2300, 1100]], 6);
    // upper cabinets
    for (const x0 of [-300, 40, 700]) { rect(c, x0, 380, 340, 400, CAB, 8, 6); line(c, [[x0 + 170, 380], [x0 + 170, 780]], 6); ell(c, x0 + 150, 720, 8, 8, INK, 0); ell(c, x0 + 190, 720, 8, 8, INK, 0); }
    // window over the sink side and a hanging pan
    rect(c, 70, 840, 250, 210, '#9fc3d8', 8, 4); line(c, [[195, 840], [195, 1050]], 6); line(c, [[70, 945], [320, 945]], 6); ell(c, 120, 880, 40, 18, '#fff', 0);
    line(c, [[880, 800], [880, 870]], 6); ell(c, 880, 940, 70, 70, '#555b63', 8); line(c, [[880, 1010], [880, 1080]], 12);
    // spice shelf
    line(c, [[420, 860], [660, 860]], 10); for (let i = 0; i < 4; i++) rect(c, 432 + i * 58, 790, 40, 70, ['#d6a34a', '#c66a4a', '#8a9a5a', '#e9e4d6'][i], 5, 6);
  }
  function counter(c) {
    rect(c, -1200, CT, 3500, 30, WOOD, 8, 0);
    c.fillStyle = CAB; c.fillRect(-1200, CT + 30, 3500, 300); line(c, [[-1200, CT + 330], [2300, CT + 330]], 8);
    for (let i = -3; i < 8; i++) { rect(c, i * 220 + 30, CT + 60, 180, 240, null, 6, 6); ell(c, i * 220 + 190, CT + 110, 8, 8, INK, 0); }
    c.fillStyle = FLOOR; c.fillRect(-1200, CT + 334, 3500, 1500);
  }
  // full wide scene: kitchen, him, counter, jar, then his mitts on top of the jar
  function scene(c, t, so = {}, jo = {}) { kitchen(c, t); const hands = stick(c, HX, HY + (so.dy || 0), HS, so.rot || 0, so, t); counter(c); if (!jo.hide) jar(c, jo.x || 540, jo.y || CT, jo.s || 1, jo, t); const ov = so.over || jo.over; if (ov) ov(c); mitts(c, so.front === false ? [] : hands); return hands; }
  // hand targets (local, hips 0,0)
  const GRIP = (j = 0, t = 0) => ({ hL: [-62 + Math.sin(t * 60) * j, -130 + Math.cos(t * 55) * j], hR: [62 - Math.sin(t * 60) * j, -130 - Math.cos(t * 51) * j] });
  const KNUCK = (t, ph) => { const k = Math.max(0, Math.sin((t - ph) * 14)) * 8; return { hL: [-14 - k, -95], hR: [14 + k, -95] }; };

  // ---------- camera ----------
  const cam = (c, x, y, z, r = 0, sh = 0, t = 0) => { c.translate(W / 2 + Math.sin(t * 61) * sh, HH / 2 + Math.cos(t * 53) * sh); c.rotate(r); c.scale(z, z); c.translate(-x, -y); };
  const shakeAt = (t, a, amp, d = 0.35) => (t >= a && t < a + d ? amp * (1 - (t - a) / d) : 0);

  // ---------- timeline ----------
  const CUT = [0, 1.6, 2.9, 3.9, 5.9, 7.3, 9.3, 10.5, 11.7, 12.8, 16.01];
  const GRAB = 1.3, SQUIRT = 4.95, CATCH = 5.6, WHACK = [6.45, 6.75, 7.05], SPIN0 = 7.6, SPIN1 = 8.75, SLAM = 11.5, POP = 11.75, BONK = 13.3, LAND = 13.8, SEAL = 14.3;
  const SH = [
    // 1. WIDE: he stares the jar down, cracks his knuckles, grabs the lid
    (c, t, lt) => { const r = eio(win(t, 0.75, GRAB)); const k = KNUCK(t, 0.1), g = GRIP(t > GRAB ? 2 : 0, t); const o = { eyes: 'angry', mouth: t > GRAB ? 'grit' : 'frown', look: [0, 14], hL: [lerp(k.hL[0], g.hL[0], r), lerp(k.hL[1], g.hL[1], r) - Math.sin(r * Math.PI) * 30], hR: [lerp(k.hR[0], g.hR[0], r), lerp(k.hR[1], g.hR[1], r) - Math.sin(r * Math.PI) * 30], sy: 1 - 0.04 * Math.sin(r * Math.PI) }; c.save(); cam(c, 540, 1190, 1.68 + lt * 0.04, 0, 0, t); scene(c, t, o, { mood: 'watch' }); c.restore(); },
    // 2. DUTCH EXTREME CLOSE-UP on the lid: he twists, nothing moves
    (c, t, lt) => { c.save(); cam(c, 540, 1225, 3.0 + lt * 0.15, 0.24, 5, t); scene(c, t, Object.assign({ eyes: 'bulge', mouth: 'grit', red: 0.4, sweat: 1, rot: Math.sin(t * 50) * 0.01 }, GRIP(4, t)), { mood: 'watch', rot: Math.sin(t * 45) * 0.008 }); strain(c, 478, 1205, t, 40); strain(c, 602, 1205, t, 40); c.restore(); },
    // 3. MACRO on the face: bulging eyes, gritted teeth, going red
    (c, t, lt) => { c.save(); cam(c, 540, 1060, 2.9 + lt * 0.25, -0.06, 3, t); scene(c, t, Object.assign({ eyes: 'bulge', mouth: 'grit', red: 0.5 + lt * 0.45, sweat: 1, sy: 0.96 + Math.sin(t * 40) * 0.01 }, GRIP(4, t)), { mood: 'watch' }); c.restore(); },
    // 4. POV over the hot tap: water on the lid, steam... the wet jar squirts out of his hands like soap, he juggles it, catches it
    (c, t, lt) => { c.save(); cam(c, 540, 960, 1, 0.04, shakeAt(t, CATCH, 14), t);
      c.fillStyle = TILE; c.fillRect(-100, -100, 1300, 2200); for (let i = 0; i < 14; i++) line(c, [[i * 90, 0], [i * 90, 1100]], 3, 'rgba(21,21,23,0.12)'); for (let j = 0; j < 13; j++) line(c, [[0, j * 90], [1100, j * 90]], 3, 'rgba(21,21,23,0.12)');
      rect(c, -100, 1100, 1300, 900, '#b9c1c7', 8, 0); ell(c, 540, 1380, 430, 190, '#7f8a93', 8); ell(c, 540, 1420, 60, 22, '#4a525a', 5);
      // faucet
      line(c, [[880, 1110], [880, 640], [700, 560], [600, 640]], 50); line(c, [[880, 1110], [880, 640], [700, 560], [600, 640]], 34, '#c7ccd2'); rect(c, 840, 1040, 80, 70, '#c7ccd2', 7, 8);
      const on = lt < 1.0; if (on) { c.fillStyle = 'rgba(140,200,240,0.8)'; c.fillRect(586 + Math.sin(t * 40) * 3, 660, 28, 380); }
      // jar path: held under the tap, squirts up out of frame, tumbles back, caught
      const u = win(t, SQUIRT, CATCH); let jx = 600, jy = 1270, jr = 0.15, s = 1.15;
      if (t > SQUIRT && t < CATCH) { jy = 1270 - Math.sin(u * Math.PI) * 1250; jx = 600 - Math.sin(u * TAU) * 120; jr = 0.15 + u * TAU * 1.5; }
      if (t >= CATCH) { jy = 1270 - Math.sin(clamp((t - CATCH) * 8) * Math.PI) * 25; jr = 0.15; }
      jar(c, jx, jy, s, { mood: t > SQUIRT ? 'cheer' : 'watch', shadow: false, rot: jr }, t);
      if (on) for (let i = 0; i < 5; i++) { const q = (t * 0.8 + i / 5) % 1; c.save(); c.globalAlpha = (1 - q) * 0.7; ell(c, 600 + Math.sin(q * 6 + i) * 60, 980 - q * 500, 40 + q * 60, 30 + q * 40, '#ffffff', 0); c.restore(); }
      // his arms come in from the bottom of the frame (POV)
      const grab = t < SQUIRT - 0.1 ? 1 : t >= CATCH ? 1 : 0;
      const squeeze = clamp((t - (SQUIRT - 0.4)) / 0.3) * (t < SQUIRT ? 1 : 0);
      for (const u2 of [-1, 1]) { const hx = grab ? jx + u2 * (150 - squeeze * 25) : 540 + u2 * 330 + Math.sin(t * 20 + u2) * 60, hy = grab ? jy - 140 : 980 + Math.cos(t * 18 + u2) * 120;
        line(c, [[540 + u2 * 380, 2100], [hx + u2 * 120, hy + 380], [hx, hy]], 64); line(c, [[540 + u2 * 380, 2100], [hx + u2 * 120, hy + 380], [hx, hy]], 40, SKIN); ell(c, hx, hy, 58, 58, SKIN, 9); }
      if (t > SQUIRT && t < SQUIRT + 0.3) for (let i = 0; i < 8; i++) { const a = i * TAU / 8; line(c, [[600 + Math.cos(a) * 170, 1150 + Math.sin(a) * 170], [600 + Math.cos(a) * 240, 1150 + Math.sin(a) * 240]], 9); }
      c.restore(); },
    // 5. LOW ANGLE: the wooden spoon. Whack, whack... SNAP
    (c, t, lt) => { const snap = t >= WHACK[2]; const hitK = WHACK.reduce((m, w) => Math.min(m, Math.abs(t - w)), 9);
      const raise = t < WHACK[0] - 0.15 ? eio(win(t, CUT[4], WHACK[0] - 0.15)) : clamp(hitK / 0.15);
      const spoon = (k, x, y, a) => { k.save(); k.translate(x, y); k.rotate(lerp(Math.PI / 2, Math.PI + 0.4, raise)); line(k, [[0, -10], [0, snap ? 45 : 90]], 14); line(k, [[0, -10], [0, snap ? 45 : 90]], 7, WOOD); if (!snap) ell(k, 0, 112, 18, 28, WOOD, 5); else line(k, [[-7, 45], [0, 55], [7, 45]], 4); k.restore(); };
      const g = GRIP(0, t); const o = { eyes: 'angry', mouth: 'grit', red: 0.4, hL: [-70, -110], hR: [lerp(118, 110, raise), lerp(-138, -260, raise)], arm: [80, 76], held: spoon, look: [10, 20] };
      c.save(); cam(c, 560, 1180, 1.75, 0.1, shakeAt(t, WHACK[0], 8, 0.15) + shakeAt(t, WHACK[1], 8, 0.15) + shakeAt(t, WHACK[2], 16, 0.3), t); scene(c, t, o, { mood: snap ? 'laugh' : 'watch' });
      for (const w of WHACK) if (t >= w && t < w + 0.18) for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.4; line(c, [[540 + Math.cos(a) * 110, 1190 + Math.sin(a) * 60], [540 + Math.cos(a) * 170, 1190 + Math.sin(a) * 100]], 8); }
      if (snap) { const d = t - WHACK[2]; c.save(); c.translate(560 + d * 900, 1150 - d * 900 + d * d * 2200); c.rotate(d * 20); line(c, [[0, -60], [0, 40]], 16); line(c, [[0, -60], [0, 40]], 9, WOOD); ell(c, 0, 70, 26, 40, WOOD, 6); c.restore(); }
      c.restore(); },
    // 6. MID-POINT: he grips the lid and twists so hard HE spins, not the lid
    (c, t, lt) => { const sp = win(t, SPIN0, SPIN1), ph = ein(clamp(sp * 1.4)) * TAU * 5.5 * (sp < 1 ? 1 : 1); const cs = t < SPIN0 ? 1 : t > SPIN1 ? 1 : Math.cos(ph);
      const crouch = t < SPIN0 ? Math.sin(win(t, CUT[5], SPIN0) * Math.PI) * 0.08 : 0; const dz = t > SPIN1;
      const o = Object.assign({ eyes: dz ? 'dizzy' : 'angry', mouth: dz ? 'o' : 'grit', sx: Math.abs(cs) < 0.08 ? 0.08 : cs, back: cs < 0, sy: 1 - crouch, tilt: dz ? Math.sin(t * 6) * 0.15 : 0, rot: dz ? Math.sin(t * 5) * 0.05 : 0, red: 0.3 }, GRIP(dz ? 0 : 2, t));
      if (dz) { o.hL = [-90, -40 + Math.sin(t * 7) * 20]; o.hR = [90, -40 - Math.sin(t * 7) * 20]; }
      c.save(); cam(c, 540, 1150, lerp(1.5, 1.8, eout(win(t, SPIN0, SPIN0 + 0.25))), 0, sp > 0 && sp < 1 ? 6 : 0, t);
      scene(c, t, o, { mood: dz ? 'laugh' : 'watch' });
      if (sp > 0 && sp < 1) { for (let i = 0; i < 5; i++) { const yy = 920 + i * 70, a0 = ph + i; c.strokeStyle = 'rgba(21,21,23,0.6)'; c.lineWidth = 7; c.beginPath(); c.ellipse(540, yy, 200, 34, 0, a0 % TAU, a0 % TAU + 2.2); c.stroke(); } }
      if (dz) stars(c, 540, 930, t, 140);
      c.restore(); },
    // 7. ECU inside the glass: the pickles are laughing at him
    (c, t, lt) => { c.save(); cam(c, 540, 1330, 2.55 + lt * 0.1, -0.05, 2, t); scene(c, t, Object.assign({ eyes: 'dizzy', mouth: 'o', tilt: Math.sin(t * 6) * 0.15 }, { hL: [-90, -40], hR: [90, -40] }), { mood: 'laugh' }); c.restore(); },
    // 8. LOW ANGLE: he hoists the jar high (anticipation)... SLAM on the counter
    (c, t, lt) => { const up = eio(win(t, CUT[7], 11.15)), dn = ein(win(t, 11.2, SLAM)); const h = up * (1 - dn); const jy = CT - h * 430, s = 1;
      const o = { eyes: 'angry', mouth: h > 0.5 ? 'scream' : 'grit', red: 0.6, arm: [70 + h * 40, 66 + h * 40], hL: [-112, (jy - 120 - HY) / HS], hR: [112, (jy - 120 - HY) / HS], sy: 1 + (dn > 0 && dn < 1 ? 0.06 : 0), look: [0, -16 * h] };
      c.save(); cam(c, 540, 1080, 1.45, -0.08, shakeAt(t, SLAM, 30, 0.25), t); kitchen(c, t); const hands = stick(c, HX, HY, HS, 0, o, t); counter(c); jar(c, 540, jy, s, { mood: 'watch', slosh: 1, shadow: h < 0.05 }, t); mitts(c, hands);
      if (h > 0.2 && dn > 0) for (let i = 0; i < 5; i++) line(c, [[440 + i * 50, jy - 330], [440 + i * 50, jy - 420]], 6, 'rgba(21,21,23,0.5)');
      if (t >= SLAM) for (let i = 0; i < 8; i++) { const a = Math.PI + i * Math.PI / 7; line(c, [[540 + Math.cos(a) * 190, CT + Math.sin(a) * 50], [540 + Math.cos(a) * 280, CT + Math.sin(a) * 90]], 10); }
      c.restore(); },
    // 9. THE LID FLIES AT THE LENS: POP, juice spray, speed lines
    (c, t, lt) => { const popped = t >= POP; c.save(); cam(c, 540, 1120, 1.7, 0.12, popped ? 10 : 0, t); kitchen(c, t); stick(c, HX, HY, HS, 0, { eyes: 'wide', mouth: 'o', look: [0, -20], hL: [-110, -110], hR: [110, -110] }, t); counter(c); jar(c, 540, CT, 1, { mood: popped ? 'cheer' : 'watch', noLid: popped }, t); drops(c, 540, CT - 230, POP, t); c.restore();
      if (popped) { const u = clamp((t - POP) / (CUT[9] - POP)); c.save(); speed(c, 540, 960, 30, t); lidFace(c, lerp(540, 520, u), lerp(1150, 900, u), lerp(70, 1150, ein(u)), u * 9); c.restore(); } },
    // 10. WIDE PAYOFF: the lid falls, BONKS him, bounces, lands on the jar and screws itself shut. He cracks his knuckles. Again.
    (c, t, lt) => { const fall = win(t, CUT[9], BONK), b = win(t, BONK, LAND), sc = win(t, LAND, SEAL);
      const hit = t >= BONK && t < BONK + 0.15; const sealed = t >= SEAL;
      const lp = t < BONK ? [560, lerp(380, 920, fall * fall)] : t < LAND ? [lerp(560, 540, b) + Math.sin(b * Math.PI) * 230, lerp(920, 1205, b) - Math.sin(b * Math.PI) * 330] : [540, 1205];
      const lrot = t < LAND ? t * 14 : 0, lang = t < LAND ? 0 : eout(sc) * 4;
      let o;
      if (t < BONK) o = { eyes: 'wide', mouth: 'grin', look: [6, -26], hL: [-120, -60], hR: [120, -60] };
      else if (t < SEAL) o = { eyes: hit ? 'shut' : 'dizzy', mouth: 'o', sy: hit ? 0.86 : 1, sx: hit ? 1.08 : 1, hL: [-90, -50], hR: [90, -50], look: [0, 20] };
      else if (t < 15.0) o = { eyes: 'open', mouth: 'flat', twitch: 1, look: [0, 22], hL: [-90, -50], hR: [90, -50] };
      else { const k = KNUCK(t, 15.05); o = Object.assign({ eyes: 'angry', mouth: 'frown', look: [0, 14] }, k); }
      c.save(); cam(c, 540, 1130, 1.42 + lt * 0.05, 0, shakeAt(t, BONK, 22, 0.3) + shakeAt(t, LAND, 8, 0.2), t);
      const hands = scene(c, t, o, { mood: t > 14.55 ? 'laugh' : t < BONK ? 'cheer' : 'watch', noLid: true, over: (k) => { if (t < LAND) { k.save(); k.translate(lp[0], lp[1]); k.rotate(lrot); lidSide(k, 184, 0); k.restore(); } else { k.save(); k.translate(540, CT - 240 + (1 - eout(sc)) * -14); lidSide(k, 184, lang); k.restore(); } } });
      if (t >= BONK && t < SEAL) stars(c, 540, 940, t, 140);
      if (t >= LAND && !sealed) for (let i = 0; i < 3; i++) { const a = t * 18 + i * 2.1; line(c, [[540 + Math.cos(a) * 130, 1205 + Math.sin(a) * 20], [540 + Math.cos(a + 0.5) * 130, 1205 + Math.sin(a + 0.5) * 20]], 6); }
      if (sealed && t < SEAL + 0.25) { c.font = '800 90px "Alegreya Sans"'; c.textAlign = 'center'; c.fillStyle = INK; c.fillStyle = '#fff'; c.fillText('click.', 540, 1590); }
      if (t >= BONK && t < BONK + 0.3) { c.font = '800 120px "Alegreya Sans"'; c.textAlign = 'center'; c.fillStyle = INK; c.fillText('BONK!', 640, 790); }
      c.restore(); },
  ];
  function badge(c) { c.save(); c.font = '800 58px "Alegreya Sans"'; const s = 'me vs a pickle jar', w = c.measureText(s).width + 80; c.fillStyle = 'rgba(255,255,255,0.92)'; c.beginPath(); c.roundRect(540 - w / 2, 170, w, 96, 48); c.fill(); c.fillStyle = INK; c.textAlign = 'center'; c.fillText(s, 540, 238); c.restore(); }
  function explainer(ctx, Wc, Hc, t) { ctx.save(); ctx.scale(Wc / W, Hc / HH); let i = 0; while (i < SH.length - 1 && t >= CUT[i + 1]) i++; { const lt = t - CUT[i], z = 1.03 + 0.035 * clamp(lt / 1.6) + 0.012 * Math.sin(t * 1.3); ctx.save(); ctx.translate(540 + Math.sin(t * 0.9) * 14, 960 + Math.cos(t * 0.7) * 12); ctx.scale(z, z); ctx.rotate(Math.sin(t * 0.6) * 0.006); ctx.translate(-540, -960); SH[i](ctx, t, lt); ctx.restore(); } badge(ctx); ctx.restore(); }
  // the real mix is sound.py (library foley + music); this preview track only keeps render.js happy
  function scoreSound(k) { CUT.slice(1, -1).forEach((c) => k.play('swish', c, { gain: 0.05, minor: true })); }
  window.BEATS = SH.map((_, i) => ({ id: 'shot' + (i + 1), s: CUT[i], e: Math.min(DURATION, CUT[i + 1]) }));
  window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
  window.thumbnail = (ctx, Wc, Hc) => explainer(ctx, Wc, Hc, 8.1);
})();
