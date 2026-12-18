// ===== Wordless stickman comedy Short, 1080x1920, 15 s: "me vs my alarm clock" (original premise; style study of physical-comedy stickman Shorts) =====
// Hard cuts every 1-2 s, each shot its own camera: wide, Dutch extreme close-up, macro eyes, overhead POV slam, low-angle villain, launch, hero wind-up, pillow to camera, wide payoff.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2, DURATION = 15;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
  const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2), eout = (x) => 1 - Math.pow(1 - x, 3), ein = (x) => x * x * x;
  const win = (t, a, b) => clamp((t - a) / (b - a));
  const back = (x) => { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const hsh = (x, y = 0) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  const INK = '#151517', SKIN = '#a7adb5', WALL = '#c8c7bf', FLOOR = '#8c9096', WOOD = '#c9bba8';
  const line = (c, pts, lw, col = INK) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  const ell = (c, x, y, rx, ry, fill, lw = 7, rot = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.stroke(); } };
  const poly = (c, pts, fill, lw = 7) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } };

  // ---------- the stickman: grey round head, big white eyes, thick limbs, mitten hands, oval feet ----------
  // pose in local space, hips at (0,0), up = -y. o: body (rad lean), armL/armR [a1, a2] from straight down (+ = forward), legL/legR [a1, a2], eyes 'open'|'shut'|'wide'|'angry'|'dizzy', look [x,y], mouth 'snore'|'flat'|'scream'|'grin'|'frown'|'o', sx/sy squash
  function stick(c, x, y, s, rot, o = {}, t = 0) {
    c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s * (o.dir || 1) * (o.sx || 1), s * (o.sy || 1));
    const limb = (x0, y0, a1, a2, L1, L2, end) => { const x1 = x0 + Math.sin(a1) * L1, y1 = y0 + Math.cos(a1) * L1, x2 = x1 + Math.sin(a1 + a2) * L2, y2 = y1 + Math.cos(a1 + a2) * L2; line(c, [[x0, y0], [x1, y1], [x2, y2]], 15); line(c, [[x0, y0], [x1, y1], [x2, y2]], 7, SKIN); end(x2, y2, a1 + a2); };
    const foot = (x2, y2, a) => ell(c, x2 + 16 * Math.cos(a), y2 + 4, 30, 15, SKIN, 6, -a * 0.3);
    const hand = (x2, y2) => ell(c, x2, y2, 14, 14, SKIN, 6);
    const body = o.body || 0, nx = Math.sin(body) * -150, ny = -Math.cos(body) * 150;
    limb(-6, 0, ...(o.legL || [-0.15, 0.05]), 75, 75, foot); limb(6, 0, ...(o.legR || [0.15, -0.05]), 75, 75, foot);
    line(c, [[0, 0], [nx, ny]], 16); line(c, [[0, 0], [nx, ny]], 8, SKIN);
    const sx = nx * 0.82, sy = ny * 0.82;
    if (o.armBehind) limb(sx, sy, ...(o.armL || [-0.3, -0.2]), 62, 58, hand);
    // head
    const hx = nx * 1.0 + Math.sin(body) * -78, hy = ny + -Math.cos(body) * 78 + Math.sin(t * 2.4) * 2;
    c.save(); c.translate(hx, hy); c.rotate(body + (o.tilt || 0));
    ell(c, 0, 0, 78, 76, SKIN, 8);
    const [lx, ly] = o.look || [0, 0], e = o.eyes || 'open', blink = e === 'open' && (t * 0.8 + hsh(x)) % 2.7 < 0.1;
    for (const u of [-1, 1]) { const ex = u * 27 + 6, ey = -12;
      if (e === 'shut' || blink) line(c, [[ex - 16, ey + 2], [ex, ey + 8], [ex + 16, ey + 2]], 6);
      else if (e === 'dizzy') { c.save(); c.translate(ex, ey); c.rotate(t * 9 * u); line(c, [[-12, -12], [12, 12]], 6); line(c, [[12, -12], [-12, 12]], 6); c.restore(); }
      else { const R = e === 'wide' ? 26 : 21; ell(c, ex, ey, R, R * 1.1, '#fff', 6); ell(c, ex + lx * 0.5, ey + ly * 0.5, e === 'wide' ? 5 : 7, e === 'wide' ? 5 : 7, INK, 0); if (e === 'angry') line(c, [[ex - 24, ey - 30 - u * 8], [ex + 22, ey - 30 + u * 8]], 7); } }
    const m = o.mouth || 'flat', mx = 8, my = 34;
    if (m === 'snore') { const k = 0.6 + 0.4 * Math.abs(Math.sin(t * 2.6)); ell(c, mx, my, 12 * k, 15 * k, '#5a2a30', 5); }
    else if (m === 'scream') ell(c, mx, my + 4, 26, 30 + Math.sin(t * 30) * 3, '#5a2a30', 6);
    else if (m === 'o') ell(c, mx, my, 10, 12, '#5a2a30', 5);
    else if (m === 'grin') { c.beginPath(); c.moveTo(mx - 30, my - 8); c.quadraticCurveTo(mx, my + 30, mx + 30, my - 8); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); }
    else if (m === 'frown') line(c, [[mx - 18, my + 8], [mx, my - 2], [mx + 18, my + 8]], 6);
    else line(c, [[mx - 16, my], [mx + 16, my]], 6);
    if (o.drool) { const k = clamp(o.drool); c.fillStyle = '#68c6f2'; c.beginPath(); c.moveTo(mx + 4, my + 10); c.quadraticCurveTo(mx + 30, my + 40 + 120 * k, mx + 14, my + 60 + 160 * k); c.quadraticCurveTo(mx - 4, my + 50, mx + 4, my + 10); c.fill(); }
    c.restore();
    if (!o.armBehind) limb(sx, sy, ...(o.armL || [-0.3, -0.2]), 62, 58, hand);
    limb(sx, sy, ...(o.armR || [0.3, 0.2]), 62, 58, (x2, y2, a) => { hand(x2, y2); if (o.held) o.held(c, x2, y2, a); });
    c.restore();
  }
  // ---------- the alarm clock villain ----------
  function clock(c, x, y, s, o = {}, t = 0) {
    const ring = o.ring ? Math.sin(t * 70) * 0.09 : 0, hop = o.ring ? Math.abs(Math.sin(t * 35)) * 10 : 0;
    c.save(); c.translate(x, y - hop * s); c.rotate(ring + (o.rot || 0)); c.scale(s, s * (o.sq || 1));
    for (const u of [-1, 1]) { line(c, [[u * 50, 70], [u * 70, 118]], 12); ell(c, u * 74, 122, 22, 9, INK, 0); }
    for (const u of [-1, 1]) { c.save(); c.translate(u * 70, -88); c.rotate(u * 0.5 + (o.ring ? Math.sin(t * 80 + u) * 0.25 : 0)); ell(c, 0, 0, 40, 30, '#d6a34a', 7); c.restore(); }
    line(c, [[0, -110], [0, -128]], 10); ell(c, 0, -132, 16, 8, '#d6a34a', 5);
    ell(c, 0, 0, 108, 108, '#d84a3a', 9); ell(c, 0, 0, 84, 84, '#f6f1e4', 6);
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12; line(c, [[Math.cos(a) * 70, Math.sin(a) * 70], [Math.cos(a) * 78, Math.sin(a) * 78]], 4); }
    const hm = o.time || [6, 0]; const ah = (hm[0] % 12 + hm[1] / 60) / 12 * TAU - Math.PI / 2, am = hm[1] / 60 * TAU - Math.PI / 2;
    if (!o.face) { line(c, [[0, 0], [Math.cos(ah) * 42, Math.sin(ah) * 42]], 8); line(c, [[0, 0], [Math.cos(am) * 62, Math.sin(am) * 62]], 6); ell(c, 0, 0, 8, 8, INK, 0); }
    else { // evil face
      for (const u of [-1, 1]) { ell(c, u * 30, -14, 18, 15, '#fff', 5); ell(c, u * 30 + 4, -10, 7, 7, INK, 0); line(c, [[u * 52, -44 + (o.face === 'laugh' ? 4 : 0)], [u * 12, -30]], 8); }
      if (o.face === 'laugh') { c.beginPath(); c.moveTo(-40, 18); c.quadraticCurveTo(0, 70 + Math.sin(t * 25) * 6, 40, 18); c.closePath(); c.fillStyle = '#5a2a30'; c.fill(); c.lineWidth = 5; c.stroke(); }
      else { c.beginPath(); c.moveTo(-38, 22); c.quadraticCurveTo(0, 46, 38, 18); c.lineWidth = 7; c.stroke(); }
    }
    if (o.arms) for (const u of [-1, 1]) line(c, [[u * 100, 20], [u * 140, o.arms === 'up' ? -40 : 50], [u * 150, o.arms === 'up' ? -80 : 70]], 10);
    c.restore();
    if (o.ring) for (let i = 0; i < 3; i++) for (const u of [-1, 1]) { const q = (t * 3 + i / 3) % 1; c.save(); c.globalAlpha = 1 - q; c.strokeStyle = INK; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.arc(x, y - 80 * s, (150 + q * 120) * s, u < 0 ? Math.PI + 0.5 : -0.9, u < 0 ? Math.PI + 1.2 : -0.2); c.stroke(); c.restore(); }
  }
  const trumpet = (c, x, y, a, s) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); poly(c, [[0, -10], [120, -14], [170, -50], [170, 50], [120, 14], [0, 10]], '#e2b13c', 6); c.restore(); };
  const pillow = (c, x, y, s, rot) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.beginPath(); c.moveTo(-110, -60); c.quadraticCurveTo(0, -80, 110, -60); c.quadraticCurveTo(130, 0, 110, 60); c.quadraticCurveTo(0, 80, -110, 60); c.quadraticCurveTo(-130, 0, -110, -60); c.fillStyle = '#eef0f6'; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); c.restore(); };
  const zzz = (c, x, y, t, s = 1) => { for (let i = 0; i < 3; i++) { const q = (t * 0.6 + i / 3) % 1; c.save(); c.globalAlpha = 1 - q; c.font = `800 ${(50 + q * 40) * s}px "Alegreya Sans"`; c.fillStyle = INK; c.fillText('z', x + q * 120 * s, y - q * 220 * s); c.restore(); } };
  const speed = (c, cx, cy, n, t, col = 'rgba(21,21,23,0.55)') => { for (let i = 0; i < n; i++) { const a = hsh(i) * TAU, r0 = 520 + ((t * 2400 + hsh(i, 2) * 900) % 900); c.strokeStyle = col; c.lineWidth = 6 + hsh(i, 3) * 6; c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * (r0 + 260), cy + Math.sin(a) * (r0 + 260)); c.stroke(); } };

  // ---------- the bedroom (world 1080 wide, floor at 1330) ----------
  function room(c, t, o = {}) {
    c.fillStyle = WALL; c.fillRect(-1200, -1200, 3500, 2530); c.fillStyle = FLOOR; c.fillRect(-1200, 1330, 3500, 1500); line(c, [[-1200, 1330], [2300, 1330]], 7); ell(c, 470, 1500, 420, 70, '#b5835a', 7); ell(c, 470, 1500, 330, 48, '#c99a6e', 0); for (const u of [0, 1]) { c.save(); c.translate(250 + u * 120, 1460 + u * 30); ell(c, 0, 0, 62, 26, '#7a9fd0', 6); c.restore(); }
    // window with moon, picture frame
    poly(c, [[110, 560], [440, 560], [440, 900], [110, 900]], '#5a6a86', 7); ell(c, 350, 650, 44, 44, '#f4ecc8', 5); line(c, [[275, 560], [275, 900]], 6); line(c, [[110, 730], [440, 730]], 6);
    poly(c, [[620, 600], [860, 600], [860, 820], [620, 820]], '#e9e4d6', 7); ell(c, 740, 700, 46, 46, SKIN, 6); for (const u of [-1, 1]) ell(c, 740 + u * 16, 692, 9, 10, '#fff', 4);
    // bed (side view) and nightstand
    poly(c, [[60, 1090], [780, 1090], [780, 1240], [60, 1240]], WOOD, 8); line(c, [[80, 1240], [80, 1330]], 16); line(c, [[760, 1240], [760, 1330]], 16);
    poly(c, [[40, 900], [100, 900], [100, 1240], [40, 1240]], WOOD, 8);
    poly(c, [[840, 1060], [1040, 1060], [1040, 1330], [840, 1330]], WOOD, 8); line(c, [[860, 1180], [1020, 1180]], 6); ell(c, 940, 1220, 10, 10, INK, 0);
    if (o.lamp !== false) { line(c, [[1000, 1060], [1000, 960]], 8); poly(c, [[950, 960], [1050, 960], [1030, 890], [970, 890]], o.lampOn ? '#f2d27a' : '#d9cfa8', 6); }
  }
  function blanket(c, t, rise = 0) { c.beginPath(); c.moveTo(370, 1090); c.quadraticCurveTo(420, 960 - rise + Math.sin(t * 2.6) * 8, 560, 1010 - rise); c.quadraticCurveTo(700, 1030, 790, 1090); c.closePath(); c.fillStyle = '#6f8fbf'; c.fill(); c.strokeStyle = INK; c.lineWidth = 8; c.stroke(); for (let i = 0; i < 4; i++) line(c, [[180 + i * 140, 1030 - (i < 2 ? 20 : 0)], [210 + i * 140, 1085]], 5, 'rgba(21,21,23,0.35)'); }
  const sleeper = (c, t, o = {}) => { pillow(c, 270, 1062, 0.75, -0.05); stick(c, 580, 1060, 1.3, -Math.PI / 2 + 0.05, Object.assign({ body: 0, eyes: 'shut', mouth: 'snore', armL: [0.2, 0.3], armR: [0.4, 0.2], legL: [0, 0], legR: [0.05, 0], tilt: -0.2 }, o), t); };

  // ---------- camera ----------
  const cam = (c, x, y, z, r = 0, sh = 0, t = 0) => { c.translate(W / 2 + Math.sin(t * 61) * sh, HH / 2 + Math.cos(t * 53) * sh); c.rotate(r); c.scale(z, z); c.translate(-x, -y); };
  const shakeAt = (t, a, amp, d = 0.35) => (t >= a && t < a + d ? amp * (1 - (t - a) / d) : 0);

  // ---------- shots (hard cuts) ----------
  const CUT = [0, 2.0, 3.2, 4.4, 5.7, 7.0, 8.2, 9.4, 10.9, 12.0, 15.01];
  const SLAM = 5.05, BLAST = 7.55, LAUNCH = 8.35, THROW = 10.75, MISS = 11.45;
  const SH = [
    // 1. WIDE eye-level: asleep, drooling, the clock waits. 6:00 hits and it rings.
    (c, t, lt) => { const r = t > 1.25; c.save(); cam(c, 540, 1120, 1.06 + lt * 0.02, 0, r ? 3 : 0, t); room(c, t); sleeper(c, t, { drool: 0.4 + lt * 0.3 }); blanket(c, t); clock(c, 940, 960, 0.55, { ring: r, time: [6, 0] }, t); if (!r) zzz(c, 330, 880, t); c.restore(); },
    // 2. EXTREME CLOSE-UP, Dutch angle: the clock screams
    (c, t, lt) => { c.save(); cam(c, 940, 930, 3.4, 0.22 - lt * 0.05, 10, t); room(c, t); clock(c, 940, 960, 0.55, { ring: 1, time: [6, 0] }, t); c.restore(); },
    // 3. MACRO on the face: eyes snap open
    (c, t, lt) => { const o = lt > 0.25; c.save(); cam(c, 300, 1000, 2.6, -0.05, o ? 4 : 0, t); room(c, t); sleeper(c, t, { eyes: o ? 'angry' : 'shut', mouth: o ? 'frown' : 'snore', look: [20, -10] }); blanket(c, t); c.restore(); },
    // 4. OVERHEAD POV: the hand comes down on the snooze button (slam + shake)
    (c, t, lt) => { const d = ein(win(t, CUT[3] + 0.35, SLAM)); c.save(); cam(c, 540, 960, 1, 0, shakeAt(t, SLAM, 26), t); c.fillStyle = WOOD; c.fillRect(-100, -100, 1300, 2200); for (let i = 0; i < 8; i++) line(c, [[-100, 120 + i * 260], [1300, 160 + i * 260]], 5, 'rgba(21,21,23,0.25)'); ell(c, 540, 1020, 300, 300, '#d84a3a', 10); ell(c, 540, 1020, 240, 240, '#f6f1e4', 8); poly(c, [[400, 600], [680, 600], [680, 700], [400, 700]], '#d6a34a', 8); c.font = '800 54px "Alegreya Sans"'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('SNOOZE', 540, 668); const hy = lerp(-500, 560, d); line(c, [[540, -600], [540, hy - 120]], 60); line(c, [[540, -600], [540, hy - 120]], 36, SKIN); ell(c, 540, hy, 150, 120 * (t > SLAM ? 0.85 : 1), SKIN, 10); if (t > SLAM) { for (let i = 0; i < 8; i++) { const a = i * TAU / 8; line(c, [[540 + Math.cos(a) * 220, 640 + Math.sin(a) * 160], [540 + Math.cos(a) * 320, 640 + Math.sin(a) * 240]], 12); } } c.restore(); },
    // 5. WIDE: back to sleep... the clock turns its head, grows a face and pulls out a trumpet
    (c, t, lt) => { const f = lt > 0.55; c.save(); cam(c, 620, 1100, 1.12, 0, 0, t); room(c, t); sleeper(c, t, { drool: 0.3 }); blanket(c, t); clock(c, 940, 960, 0.55, { face: f ? 'evil' : null, time: [6, 1], arms: f ? 'up' : null }, t); if (f) trumpet(c, 990, 900, -2.6 + Math.sin(t * 3) * 0.05, 0.55 * clamp((lt - 0.55) * 4)); zzz(c, 330, 880, t); c.restore(); },
    // 6. LOW ANGLE close-up, villain: it blows the trumpet (shockwave + shake)
    (c, t, lt) => { const b = t > BLAST; c.save(); cam(c, 920, 900, 2.6, -0.12, b ? 14 : 0, t); room(c, t); clock(c, 940, 960, 0.55, { face: b ? 'laugh' : 'evil', arms: 'up', sq: b ? 0.92 : 1 }, t); trumpet(c, 900, 930, -2.75, 0.6); if (b) for (let i = 0; i < 4; i++) { const q = ((t - BLAST) * 2.2 + i / 4) % 1; c.strokeStyle = `rgba(21,21,23,${1 - q})`; c.lineWidth = 9; c.beginPath(); c.arc(820, 1000, 60 + q * 520, Math.PI * 0.7, Math.PI * 1.25); c.stroke(); } c.restore(); },
    // 7. WIDE: he launches straight up off the bed (stretch), hits the ceiling
    (c, t, lt) => { const u = win(t, LAUNCH, LAUNCH + 0.35), up = eout(u) * 760, sy = u > 0 && u < 1 ? 1.25 : 1; c.save(); cam(c, 540, 900, 1.0, 0, shakeAt(t, LAUNCH + 0.35, 20), t); room(c, t); blanket(c, t, 0); stick(c, 420, 1080 - up * 0.62, 1.3, 0, { eyes: 'wide', mouth: 'scream', armL: [-2.6, 0.2], armR: [2.6, -0.2], legL: [-0.3, 0.4], legR: [0.3, -0.4], sy, sx: 1 / sy }, t); clock(c, 940, 960, 0.55, { face: 'laugh', arms: 'up' }, t); if (u >= 1) { c.font = '800 110px "Alegreya Sans"'; c.textAlign = 'center'; c.fillStyle = INK; c.fillText('BONK!', 760, 420); } c.restore(); },
    // 8. LOW-ANGLE HERO, slow push: he grabs his pillow and winds up
    (c, t, lt) => { const w = eio(clamp(lt / 1.2)); c.save(); cam(c, 470, 900, 1.55 + lt * 0.12, 0.08, 0, t); room(c, t); stick(c, 470, 1300, 1.25, 0, { eyes: 'angry', mouth: 'frown', armR: [lerp(0.4, 3.1, w), lerp(0.2, 0.6, w)], armL: [-0.8, -0.4], legL: [-0.35, 0.1], legR: [0.3, -0.1], body: -0.15 * w, held: (k, x, y) => pillow(k, x, y - 40, 0.9, -0.4) }, t); c.restore(); },
    // 9. PILLOW TO CAMERA: diagonal dive with speed lines... the clock ducks
    (c, t, lt) => { const u = clamp(lt / (CUT[9] - CUT[8])); c.save(); cam(c, 940, 960, 1.6, -0.15, 6, t); room(c, t); clock(c, 940, 1000 + (t > MISS - 0.2 ? 60 : 0), 0.55, { face: 'evil', sq: t > MISS - 0.2 ? 0.55 : 1 }, t); c.restore(); c.save(); speed(c, 540, 960, 26, t); pillow(c, lerp(-150, 1500, ein(u)), lerp(1500, 300, u), lerp(0.8, 3.4, u), u * 3); c.restore(); },
    // 10. WIDE payoff: the pillow takes out his own lamp; the clock laughs; he flops back to sleep
    (c, t, lt) => { const fl = eout(win(t, 13.1, 13.6)); c.save(); cam(c, 540, 1120, 1.08, 0, shakeAt(t, CUT[9], 18), t); room(c, t, { lamp: false }); const q = clamp(lt * 1.8); c.save(); c.translate(1010 + q * 60, 980 + q * 330); c.rotate(q * 2.2); poly(c, [[-50, 0], [50, 0], [30, -70], [-30, -70]], '#d9cfa8', 6); c.restore(); pillow(c, 980, 1290, 0.8, 0.2); blanket(c, t); clock(c, 940, 960, 0.55, { face: 'laugh', arms: 'up', time: [6, 1] }, t); stick(c, 470, 1440, 1.3, lerp(0, Math.PI / 2 - 0.1, fl), { eyes: fl > 0.5 ? 'shut' : 'dizzy', mouth: fl > 0.5 ? 'snore' : 'o', armL: [-0.5, 0], armR: [0.5, 0], legL: [-0.2, 0], legR: [0.2, 0] }, t); if (fl > 0.6) zzz(c, 760, 1300, t); c.restore(); },
  ];
  function badge(c) { c.save(); c.font = '800 58px "Alegreya Sans"'; const s = 'me vs my alarm clock', w = c.measureText(s).width + 80; c.fillStyle = 'rgba(255,255,255,0.92)'; c.beginPath(); c.roundRect(540 - w / 2, 170, w, 96, 48); c.fill(); c.fillStyle = INK; c.textAlign = 'center'; c.fillText(s, 540, 238); c.restore(); }
  function explainer(ctx, Wc, Hc, t) { ctx.save(); ctx.scale(Wc / W, Hc / HH); let i = 0; while (i < SH.length - 1 && t >= CUT[i + 1]) i++; { const lt = t - CUT[i], z = 1.03 + 0.035 * clamp(lt / 1.6) + 0.012 * Math.sin(t * 1.3); ctx.save(); ctx.translate(540 + Math.sin(t * 0.9) * 14, 960 + Math.cos(t * 0.7) * 12); ctx.scale(z, z); ctx.rotate(Math.sin(t * 0.6) * 0.006); ctx.translate(-540, -960); SH[i](ctx, t, lt); ctx.restore(); } badge(ctx); ctx.restore(); }
  function scoreSound(k) {
    for (let i = 0; i < 3; i++) { k.tone(0.2 + i * 0.6, { f: 'A1', type: 'sawtooth', dur: 0.4, gain: 0.09, a: 0.15, filter: 'lowpass', f2: 500 }); }
    for (let i = 0; i < 32; i++) { const tt = 1.25 + i * 0.06; if (tt < 3.15 || (tt > 4.0 && tt < 4.4)) k.play('bell', tt, { gain: 0.16, minor: true }); }
    for (let i = 0; i < 14; i++) k.play('bell', 1.25 + i * 0.13, { gain: 0.12, minor: true });
    k.play('pop', 3.45, { gain: 0.35 }); k.play('whoosh', 4.6, { gain: 0.3 }); k.play('impact', SLAM, { gain: 0.6 }); k.play('slap', SLAM, { gain: 0.5 });
    k.play('select', 6.25, { gain: 0.3 }); for (let i = 0; i < 6; i++) k.tone(BLAST + i * 0.12, { f: ['C4', 'E4', 'G4', 'C5', 'G4', 'C5'][i], type: 'square', dur: 0.2, gain: 0.12, filter: 'lowpass', f2: 2200 });
    k.play('jump', LAUNCH, { gain: 0.45 }); k.play('thud', LAUNCH + 0.35, { gain: 0.6 }); k.play('riser', 9.5, { gain: 0.25, dur: 1.2 }); k.play('whoosh', THROW, { gain: 0.5 }); k.play('swish', MISS - 0.2, { gain: 0.35 }); k.play('impact', CUT[9], { gain: 0.5 }); k.play('error', CUT[9] + 0.3, { gain: 0.25 });
    for (let i = 0; i < 6; i++) k.tone(12.4 + i * 0.16, { f: i % 2 ? 'E5' : 'C5', type: 'triangle', dur: 0.12, gain: 0.1 });
    for (let i = 0; i < 2; i++) k.tone(13.7 + i * 0.6, { f: 'A1', type: 'sawtooth', dur: 0.4, gain: 0.09, a: 0.15, filter: 'lowpass', f2: 500 });
    CUT.slice(1, -1).forEach((c) => k.play('swish', c, { gain: 0.08, minor: true }));
  }
  window.BEATS = SH.map((_, i) => ({ id: 'shot' + (i + 1), s: CUT[i], e: Math.min(DURATION, CUT[i + 1]) }));
  window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
  window.thumbnail = (ctx, Wc, Hc) => explainer(ctx, Wc, Hc, 7.8);
})();
