// me vs flat-pack furniture — wordless Zed stickman Short (Zorbly AI), 45 s, 9:16.
// Zed (explainer/stickman/zorbly_stick.js) + Film kit, loaded with build.js --pre.
// One continuous world over story time (living room, cabinet state, Zed state); each shot is a camera setup on it,
// plus inserts (the manual page, the tiny hex key, nails at the lens, the overhead view, the one screw).
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2, DURATION = 45.0;
  const Z = window.ZStick, F = window.Film;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
  const win = (t, a, b) => clamp((t - a) / (b - a));
  const eio = F.ease.inOut, eout = F.ease.out, ein = F.ease.in, eback = F.ease.back;
  const dec = (t, a, d = 6) => (t >= a ? Math.exp(-(t - a) * d) : 0);
  const hsh = (x, y = 0) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  const INK = '#141418';
  const WALL = '#ece3d0', WALL2 = '#ddd2bb', FLOOR = '#c79f74', FLOOR2 = '#b38a60', BOARD = '#e9d3a8', BOARD2 = '#d4b886', EDGE = '#c49e66';
  const CARD = '#c9a06a', CARD2 = '#b0874f', ORANGE = '#f08a2c', STEEL = '#aab3bd', STEEL2 = '#7d8791', LEAF = '#7aa36a', POT = '#c8734a';
  const line = (c, pts, lw, col = INK) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  const ell = (c, x, y, rx, ry, fill, lw = 6, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.stroke(); } };
  const rect = (c, x, y, w, h, fill, lw = 6, r = 0) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } };
  const poly = (c, pts, fill, lw = 6) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } };
  const txt = (c, s, x, y, size, col, align = 'center', wt = 700) => { c.fillStyle = col; c.font = `${wt} ${size}px "Fredoka"`; c.textAlign = align; c.fillText(s, x, y); };

  // ---------------- timeline (story seconds) ----------------
  const T = {
    tear: -1, pour: [-0.6, 1.4], manual: 2.4, wink: 2.95, key: [4.0, 6.8], clock: [4.0, 6.8], mm: 6.95, twitch: 7.5,
    up: 8.15, eyes: 8.7, leanL: 9.3, grabL: 9.6, leanR: 10.1, stretch: 10.4, leanF: 11.0, legUp: 11.35, still: 12.9,
    back: 13.7, nail1: 14.25, bend: 14.45, nail2: 14.95, bounce: 15.0, swing: 15.55, boing: 15.75, nlens: [15.95, 16.6], rain: [16.6, 17.4],
    drill: 18.0, rev1: 18.35, rev2: 18.9, trig: 19.55, spin: [19.95, 21.55], fling: 21.55, land: 21.95,
    doors: [23.0, 24.1], door1: 23.55, door2: 23.95, check: 24.35, flipM: 24.65, grip: 25.05, tip: [25.25, 25.6], fall: [25.75, 26.15],
    boom: 26.15, blink: 26.95, mega1: 27.95, lift: [29.6, 30.45], plant: 31.2, dust: 31.35, cheer: [31.75, 33.1],
    ting: 33.3, freeze: 34.0, crouch: [35.35, 36.1], hold: 36.2, shrug: 36.95, pocket: 37.4, whistle: 37.6, walk: [38.0, 38.9],
    crack: 38.55, coll: [38.75, 39.3], turn: 39.45, mega2: 39.65, tok: 41.2, sigh: 41.8, drop: 42.25, open: 42.9, retear: 44.45,
  };

  // ---------------- the room (world px; floor line at y 1500) ----------------
  const PT = (t) => (t > 44.45 ? t - 45 : t); // pour time: the bag tears again at the end = frame 0
  const FY = 1500, CX = 720, CW = 400, CH = 760, ZX = 380, HIPY = FY - 252, BOXX = 1010, PILEX = 600;
  function room(c, t) {
    c.fillStyle = WALL; c.fillRect(-1200, -300, 3800, FY + 300);
    for (let k = -10; k < 22; k++) line(c, [[k * 120, -300], [k * 120, FY - 210]], 3, 'rgba(160,140,100,0.12)');
    rect(c, -1200, FY - 210, 3800, 210, WALL2, 0); line(c, [[-1200, FY - 210], [2600, FY - 210]], 6);
    // window, left, with warm light
    rect(c, 40, 360, 300, 440, '#cfe3ef', 8, 8); line(c, [[190, 360], [190, 800]], 7); line(c, [[40, 580], [340, 580]], 7);
    c.save(); c.globalAlpha = 0.5; ell(c, 110, 450, 40, 18, '#ffffff', 0); ell(c, 270, 650, 52, 20, '#ffffff', 0); c.restore();
    rect(c, 20, 800, 340, 26, '#bfa47c', 6, 6);
    F.godRays(c, 190, 420, 0.55, 1300, t, 5, 'rgba(255,232,180,0.10)');
    // wall clock, right (its hands whirl while he cranks the hex key)
    const ck = T.clock, spin = t < ck[0] ? 0 : t < ck[1] ? (t - ck[0]) * 18 : (ck[1] - ck[0]) * 18;
    const CKX = 870, CKY = 610; ell(c, CKX, CKY, 70, 70, '#fbf8f0', 7); for (let k = 0; k < 12; k++) { const a = k * TAU / 12; line(c, [[CKX + Math.sin(a) * 54, CKY - Math.cos(a) * 54], [CKX + Math.sin(a) * 62, CKY - Math.cos(a) * 62]], 4); }
    const hA = 1.3 + spin / 12, mA = 0.2 + spin; line(c, [[CKX, CKY], [CKX + Math.sin(hA) * 32, CKY - Math.cos(hA) * 32]], 8); line(c, [[CKX, CKY], [CKX + Math.sin(mA) * 50, CKY - Math.cos(mA) * 50]], 5); ell(c, CKX, CKY, 6, 6, INK, 0);
    if (t > ck[0] && t < ck[1]) { c.save(); c.globalAlpha = 0.5; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(CKX, CKY, 84 + k * 12, mA - 0.9 - k * 0.3, mA); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); } c.restore(); }
    // floor planks
    c.fillStyle = FLOOR; c.fillRect(-1200, FY, 3800, 700); for (let k = 0; k < 9; k++) line(c, [[-1200, FY + 10 + k * k * 8], [2600, FY + 10 + k * k * 8]], 3, FLOOR2);
    line(c, [[-1200, FY], [2600, FY]], 6);
    // small plant far left
    rect(c, -200, FY - 120, 110, 120, POT, 6, 10); for (let i = 0; i < 5; i++) { const a = -1.1 + i * 0.55 + Math.sin(t * 1.3 + i) * 0.04; c.save(); c.translate(-145, FY - 120); c.rotate(a); ell(c, 0, -70, 22, 66, LEAF, 5); c.restore(); }
  }
  function box(c, t) { // the open cardboard box at the right edge
    const x0 = BOXX - 90, x1 = BOXX + 110, top = FY - 230;
    rect(c, x0, top, x1 - x0, 230, CARD, 7, 4); line(c, [[x0 + 10, top + 70], [x1 - 10, top + 70]], 4, CARD2);
    poly(c, [[x0, top], [x0 - 60, top - 70], [x0 + 30, top - 80], [x0 + 60, top]], CARD2, 6);
    poly(c, [[x1, top], [x1 + 40, top - 90], [x1 - 40, top - 96], [x1 - 70, top]], CARD2, 6);
    txt(c, 'FLÅTPAK', (x0 + x1) / 2, top + 150, 34, '#6b4b25');
    for (let k = 0; k < 3; k++) line(c, [[x0 + 30 + k * 18, top + 180], [x0 + 30 + k * 18, top + 210]], 4, '#6b4b25');
  }
  // the screw pile on the floor (grows as they pour, shrinks as they are used)
  function pileH(t) { t = PT(t); if (t < T.pour[0] || t > 3.95) return 0; return 80 * eout(win(t, T.pour[0] + 0.1, T.pour[1] + 0.2)); }
  function screw(c, x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rect(c, -4, -2, 8, 34, STEEL, 3, 2); for (let k = 0; k < 4; k++) line(c, [[-5, 8 + k * 7], [5, 5 + k * 7]], 2, STEEL2); rect(c, -11, -8, 22, 8, STEEL, 3, 3); c.restore(); }
  function pile(c, t) { const h = pileH(t); if (h < 2) return; const w = 90 + h * 1.4;
    c.save(); c.beginPath(); c.moveTo(PILEX - w, FY + 40); c.quadraticCurveTo(PILEX, FY + 40 - h * 2, PILEX + w, FY + 40); c.closePath(); c.fillStyle = STEEL; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); c.clip();
    for (let i = 0; i < 40; i++) screw(c, PILEX - w + hsh(i, 1) * w * 2, FY + 40 - hsh(i, 2) * h * 1.1, 0.8, hsh(i, 3) * 6); c.restore();
    for (let i = 0; i < 6; i++) screw(c, PILEX - w - 20 + hsh(i, 9) * (w * 2 + 40), FY + 46 + hsh(i, 8) * 16, 0.8, 1.57 + hsh(i, 7)); }
  // the board stack (frame 0 and the end): five flat boards lying on the floor
  function stack(c, t, wob = 0) { const x0 = 560, x1 = 960;
    for (let k = 0; k < 5; k++) { const y = FY + 40 - k * 26, dx = (hsh(k, 4) - 0.5) * 50 + Math.sin(t * 30) * wob * (k + 1) * 3; poly(c, [[x0 + dx, y], [x1 + dx, y], [x1 + dx - 30, y - 24], [x0 + dx + 30, y - 24]], k % 2 ? BOARD : BOARD2, 5); line(c, [[x0 + dx + 60, y - 12], [x0 + dx + 76, y - 12]], 5, EDGE); line(c, [[x1 + dx - 76, y - 12], [x1 + dx - 60, y - 12]], 5, EDGE); } }

  // ---------------- the cabinet ----------------
  // state: stage 'stack' | 'frame' | 'back' | 'doors'; shear (top dx), fwd (forward lean, top grows), fall (0..PI/2 toward camera),
  // eyes face, doorsUp (knobs high), open (doors swung 0..1), coll (0..1 collapse)
  function cabState(t) {
    const o = { stage: 'stack', shear: 0, fwd: 0, fall: 0, face: 'look', doorsUp: true, open: 0, coll: 0, sq: 0 };
    if (t < T.up) return o;
    o.stage = t < T.back ? 'frame' : t < T.boing + 0.05 ? 'back' : t < T.door1 ? 'frame' : 'doors';
    // pops upright, then the wobble duel
    o.sq = 0.5 * dec(t, T.up, 7) * Math.cos((t - T.up) * 30);
    if (t > T.eyes - 0.1 && t < T.back) {
      const wb = (a, b, amp) => (t > a && t < b ? amp * Math.sin(win(t, a, b) * Math.PI) : 0);
      o.shear = wb(9.3, 10.1, -120) + wb(10.1, 11.0, 130) + Math.sin(t * 7) * 4 * (t < T.still ? 1 : dec(t, T.still, 3));
      if (t >= 9.6 && t < 10.1) o.shear = -120 * (t < 9.75 ? Math.sin(win(t, 9.3, 10.1) * Math.PI) : 0.25 + 0.1 * Math.sin(t * 20));
      if (t >= 10.4 && t < 11.0) o.shear = lerp(130, 20, eio(win(t, 10.4, 10.75)));
      o.fwd = t > T.leanF && t < T.still ? 0.35 * Math.sin(win(t, T.leanF, T.leanF + 0.6) * Math.PI * 0.5) * (t < T.legUp + 0.2 ? 1 : 0.6 + 0.05 * Math.sin(t * 22)) * (1 - eio(win(t, 12.6, T.still))) : 0;
    }
    if (t > T.swing && t < T.swing + 0.9) o.backWob = dec(t, T.boing, 4);
    if (t > T.bounce && t < T.bounce + 0.5) o.backWob = Math.max(o.backWob || 0, 0.5 * dec(t, T.bounce, 6));
    // eyes
    if (t < T.leanL) o.face = 'look';
    else if (t < T.still) o.face = t > 12.2 ? 'smug' : 'sly';
    else if (t < T.back) o.face = 'innocent';
    else if (t < T.drill) o.face = t > T.rain[0] ? 'smug' : 'look';
    else if (t < T.spin[0]) o.face = 'worried';
    else if (t < T.land + 0.6) o.face = t < T.spin[1] ? 'dizzy' : 'smug';
    else if (t < T.door1) o.face = 'look';
    else if (t < T.tip[0]) o.face = 'sly';
    else if (t < T.boom) o.face = 'evil';
    else if (t < T.lift[1]) o.face = 'shut';
    else if (t < T.ting) o.face = 'sweet';
    else if (t < T.crouch[0]) o.face = 'down';
    else if (t < T.pocket) o.face = 'nervous';
    else if (t < T.crack) o.face = 'nervous';
    else o.face = 'shut';
    // the fall (Keaton): tips toward him, rocks back, then falls flat; he lifts it back up
    if (t > T.tip[0] && t < T.fall[0]) o.fall = 0.22 * Math.sin(win(t, T.tip[0], T.fall[0]) * Math.PI);
    if (t >= T.fall[0] && t < T.lift[0]) o.fall = t < T.boom ? (Math.PI / 2) * ein(win(t, T.fall[0], T.boom)) : Math.PI / 2 - 0.03 * dec(t, T.boom, 8) * Math.abs(Math.sin((t - T.boom) * 40));
    if (t >= T.lift[0] && t < T.lift[1]) o.fall = (Math.PI / 2) * (1 - eio(win(t, ...T.lift)));
    if (t >= T.fall[0] - 0.05 && t < T.lift[0]) o.open = 1;
    o.doorsUp = false;
    if (t > T.coll[0]) { o.coll = win(t, ...T.coll); }
    if (t > T.lift[1] && t < T.coll[1]) o.plant = t > T.plant - 0.25 ? 1 : 0;
    if (t > T.plant - 0.25 && t < T.plant) o.plantY = lerp(-120, 0, eout(win(t, T.plant - 0.25, T.plant)));
    if (t > T.ting && t < T.coll[0]) o.droop = win(t, T.freeze, T.freeze + 1.2);
    return o;
  }
  function eye(c, x, y, r, face, look, t) { // round white knob-eye with a pupil; lids show the mood
    ell(c, x, y, r, r, '#ffffff', 5);
    if (face === 'shut') { line(c, [[x - r * 0.8, y], [x + r * 0.8, y]], 5); return; }
    const blink = (t * 0.8 + x * 0.001) % 3.1 < 0.08; if (blink) { ell(c, x, y, r, r, BOARD2, 5); line(c, [[x - r * 0.8, y], [x + r * 0.8, y]], 5); return; }
    let px = look[0], py = look[1], pr = r * 0.45;
    if (face === 'dizzy') { const a = t * 18; px = Math.cos(a) * r * 0.4; py = Math.sin(a) * r * 0.4; }
    if (face === 'down') { px = -r * 0.2; py = r * 0.45; }
    if (face === 'evil') pr = r * 0.3;
    ell(c, x + px, y + py, pr, pr, INK, 0);
    c.save(); c.beginPath(); c.arc(x, y, r - 2, 0, TAU); c.clip();
    if (face === 'sly' || face === 'smug' || face === 'evil') { c.fillStyle = BOARD2; c.fillRect(x - r, y - r, r * 2, r * (face === 'evil' ? 0.95 : 0.8)); line(c, [[x - r, y - r * 0.2 + (face === 'evil' ? 6 : 0)], [x + r, y - r * 0.2 - (face === 'evil' ? 10 : 0)]], 5); }
    if (face === 'worried' || face === 'nervous') { c.fillStyle = BOARD2; c.beginPath(); c.moveTo(x - r, y - r); c.lineTo(x + r, y - r); c.lineTo(x + r, y - r * 0.9); c.lineTo(x - r, y - r * 0.3); c.closePath(); c.fill(); }
    if (face === 'innocent' || face === 'sweet') { c.fillStyle = BOARD2; c.fillRect(x - r, y + r * 0.35, r * 2, r); line(c, [[x - r, y + r * 0.35], [x + r, y + r * 0.35]], 4); }
    c.restore(); ell(c, x, y, r, r, null, 5);
  }
  // draws the cabinet in world px. eyeTarget: [x, y] world point the eyes look at
  function cabinet(c, t, s, eyeTarget) {
    if (s.stage === 'stack') return;
    const x0 = CX - CW / 2, x1 = CX + CW / 2, sq = s.sq || 0;
    const look = (ex, ey) => { const dx = eyeTarget[0] - ex, dy = eyeTarget[1] - ey, d = Math.hypot(dx, dy) + 1e-6; return [dx / d * 9, dy / d * 9]; };
    if (s.coll > 0) return collapse(c, t, s);
    if (s.fall > 0.02) return fallen(c, t, s, eyeTarget);
    // a quad frame: bottom fixed, top shifted by shear and scaled by forward lean
    const k = 1 + s.fwd * 0.35, top = FY - CH * (1 + sq * 0.06) * (1 - s.fwd * 0.1), sh = s.shear;
    const P = (u, v) => { // u 0..1 across, v 0..1 up
      const w = lerp(CW, CW * k, v), cx = CX + sh * v; return [cx - w / 2 + u * w, lerp(FY, top, v) - s.fwd * 60 * v * v]; };
    const quad = (u0, v0, u1, v1) => [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)];
    F.contactShadow(c, CX, FY + 4, 260, 0, 0.25);
    // back panel
    if (s.stage !== 'frame') { const wb = s.backWob || 0; c.save(); c.translate(Math.sin(t * 40) * wb * 10, 0); poly(c, quad(0.06, 0.03, 0.94, 0.97), '#d8c49e', 4);
      for (let i = 0; i < 6; i++) { const [nx, ny] = P(0.12 + (i % 2) * 0.76, 0.15 + Math.floor(i / 2) * 0.35); if (t < T.boing || t > T.coll[0]) ell(c, nx, ny, 4, 4, STEEL2, 0); }
      if (wb > 0.05) { c.globalAlpha = wb; for (let i = 0; i < 4; i++) { const [mx, my] = P(0.5, 0.2 + i * 0.2); line(c, [[mx - 120, my + Math.sin(t * 50 + i) * 12 * wb], [mx + 120, my - Math.sin(t * 50 + i) * 12 * wb]], 3, 'rgba(0,0,0,.25)'); } }
      c.restore(); }
    else { poly(c, quad(0.06, 0.03, 0.94, 0.97), 'rgba(0,0,0,0)', 0); }
    // side posts, top, bottom, middle shelf
    poly(c, quad(0, 0, 0.08, 1), BOARD, 6); poly(c, quad(0.92, 0, 1, 1), BOARD, 6);
    poly(c, quad(0.04, 0.92, 0.96, 1), BOARD2, 6); poly(c, quad(0.04, 0, 0.96, 0.06), BOARD2, 6); poly(c, quad(0.08, 0.47, 0.92, 0.51), BOARD2, 5);
    // a screw half-in on the left post (the 1 mm screw), and the drill's screw
    if (s.stage === 'frame' || s.stage === 'back') { const [sx, sy] = P(0.04, 0.62); rect(c, sx - 9, sy - 9, 18, 18, STEEL, 3, 4); }
    // eyes: cam holes on the top rail before the doors, the door knobs after
    if (s.stage !== 'doors') { for (const u of [0.36, 0.64]) { const [ex, ey] = P(u, 0.85); eye(c, ex, ey, 30, s.face, look(ex, ey), t); } }
    else { const open = s.open; for (const side of [0, 1]) { const ua = side ? 0.5 : 0.06, ub = side ? 0.94 : 0.5; if (open > 0) continue;
        poly(c, quad(ua, 0.06, ub, 0.92), BOARD, 6); line(c, [P(ua + 0.04, 0.12), P(ub - 0.04, 0.12)], 3, 'rgba(0,0,0,.12)');
        const [ex, ey] = P(side ? ua + 0.08 : ub - 0.08, s.doorsUp ? 0.8 : 0.5); eye(c, ex, ey, 28, s.face, look(ex, ey), t); }
    }
    // plant on top (false victory)
    if (s.plant) { const [px, py] = P(0.5, 1); plant(c, px, py + (s.plantY || 0), t, s.droop || 0); }
    if (s.coll >= 1) return;
  }
  function loosePanel(c, t) { if (t < T.boing + 0.05 || t > T.coll[0]) return; const u = eout(win(t, T.boing + 0.05, T.boing + 0.5)); const x = lerp(CX, 150, u), y = FY; c.save(); c.translate(x, y); c.rotate(lerp(0, -0.12, u)); poly(c, [[-170, 0], [170, 0], [170, -700], [-170, -700]], '#d8c49e', 5); for (let i = 0; i < 3; i++) line(c, [[-140, -200 - i * 180], [140, -200 - i * 180]], 3, 'rgba(0,0,0,.12)'); c.restore(); }
  function plant(c, x, y, t, droop = 0) { rect(c, x - 50, y - 90, 100, 90, POT, 6, 10); for (let i = 0; i < 5; i++) { const a = -1.0 + i * 0.5 + Math.sin(t * 1.5 + i) * 0.05; c.save(); c.translate(x, y - 90); c.rotate(a * (1 - droop * 0.3) + droop * (i < 2 ? -0.6 : 0.6)); ell(c, 0, -62, 20, 58, LEAF, 5); c.restore(); } }
  // the fallen cabinet: front face foreshortened toward the camera, a door opening for him
  function fallen(c, t, s, eyeTarget) { const a = s.fall, D = 270, x0 = CX - CW / 2, x1 = CX + CW / 2;
    const P = (u, v) => { const w = CW * (1 + 0.22 * Math.sin(a) * v), y = FY - CH * Math.cos(a) * v + D * Math.sin(a) * v; return [CX - w / 2 + u * w, y]; };
    const quad = (u0, v0, u1, v1) => [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)];
    if (a > 1.2) F.contactShadow(c, CX, FY + D * 0.55, 330, 0, 0.3);
    c.save(); c.beginPath(); const outer = quad(0, 0, 1, 1), hole = quad(0.1, 0.07, 0.9, 0.9);
    outer.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); hole.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath();
    c.fillStyle = BOARD; c.fill('evenodd'); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); c.restore();
    // side thickness at the near (top) edge and the shelf seen through the hole
    if (a > 0.3) { const [ax, ay] = P(0, 1), [bx, by] = P(1, 1); poly(c, [[ax, ay], [bx, by], [bx, by + 34 * Math.sin(a)], [ax, ay + 34 * Math.sin(a)]], BOARD2, 6); }
    if (!s.open) { for (const side of [0, 1]) { const ua = side ? 0.5 : 0.1, ub = side ? 0.9 : 0.5; poly(c, quad(ua, 0.07, ub, 0.9), BOARD, 6); const [ex, ey] = P(side ? ua + 0.08 : ub - 0.08, s.doorsUp ? 0.8 : 0.5); eye(c, ex, ey, 28, s.face, [0, 9], t); } }
    // the two doors, swung open flat out to the sides
    if (s.open) { for (const side of [-1, 1]) { const [hx0, hy0] = P(side < 0 ? 0 : 1, 0.07), [hx1, hy1] = P(side < 0 ? 0 : 1, 0.9), wv = 170 * Math.min(1, a * 1.2);
        poly(c, [[hx0, hy0], [hx0 + side * wv, hy0 + 10], [hx1 + side * wv * 1.15, hy1 + 10], [hx1, hy1]], BOARD, 6); const [kx, ky] = [hx0 + side * wv * 0.8, lerp(hy0, hy1, 0.8)]; ell(c, kx, ky, 20, 14, '#ffffff', 4); if (s.face !== 'shut') ell(c, kx, ky + 3, 7, 6, INK, 0); else line(c, [[kx - 14, ky], [kx + 14, ky]], 4); } }
    if (s.plant) { const [px, py] = P(0.5, 1); plant(c, px, py, t); }
  }
  // collapse: posts fall out, top drops, everything lands as the board stack
  function collapse(c, t, s) { const u = s.coll;
    if (u >= 1) { stack(c, t, dec(t, T.coll[1], 6)); return; }
    const g = ein(u);
    c.save(); c.translate(CX - CW / 2, FY); c.rotate(-g * 1.45); rect(c, -32, -CH, 32, CH, BOARD, 6); c.restore();
    c.save(); c.translate(CX + CW / 2, FY); c.rotate(g * 1.45); rect(c, 0, -CH, 32, CH, BOARD, 6); c.restore();
    const ty = lerp(FY - CH, FY - 40, g); rect(c, CX - CW / 2 + 20, ty, CW - 40, 36, BOARD2, 6);
    c.save(); c.translate(CX - 90, FY); c.rotate(-g * 0.4); rect(c, -90, -CH * 0.85 * (1 - g * 0.9), 180, CH * 0.85 * (1 - g * 0.9), BOARD, 6); c.restore();
    c.save(); c.translate(CX + 90, FY); c.rotate(g * 0.4); rect(c, -90, -CH * 0.85 * (1 - g * 0.9), 180, CH * 0.85 * (1 - g * 0.9), BOARD, 6); c.restore();
    stack(c, t, 0);
    { const k = eio(u); const px = lerp(CX, BOXX, k), py = lerp(FY - CH, FY - 200, k) - Math.sin(k * Math.PI) * 260; if (u < 0.95) plant(c, px, py, t); } }

  // ---------------- props in his hands ----------------
  function manual(c, x, y, s, rot, open = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    rect(c, -70, -50, 140, 100, '#fdfcf6', 6, 4); line(c, [[0, -48], [0, 48]], 4);
    // tiny happy stick figure + cabinet doodle
    ell(c, -36, -18, 9, 9, '#fff', 3); line(c, [[-36, -9], [-36, 14]], 3); line(c, [[-36, 14], [-44, 30]], 3); line(c, [[-36, 14], [-28, 30]], 3); line(c, [[-36, -2], [-22, -8]], 3);
    rect(c, 14, -30, 40, 56, null, 3, 2); line(c, [[14, -2], [54, -2]], 3); txt(c, '1', -50, 42, 18, INK); c.restore(); }
  function bag(c, x, y, s, n = 1) { c.save(); c.translate(x, y); c.scale(s, s); poly(c, [[-26, -40], [26, -40], [30, 34], [-30, 34]], 'rgba(230,240,250,0.85)', 4); line(c, [[-26, -30], [26, -30]], 3);
    for (let i = 0; i < Math.min(9, n); i++) screw(c, -16 + (i % 3) * 14, -8 + Math.floor(i / 3) * 14, 0.6, i); c.restore(); }
  function hexKey(c, x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); line(c, [[0, 0], [0, -46], [18, -50]], 13); line(c, [[0, 0], [0, -46], [18, -50]], 7, ORANGE); c.restore(); }
  function hammer(c, x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rect(c, -7, -10, 14, 110, '#b9824e', 5, 4); rect(c, -38, -36, 76, 30, STEEL2, 6, 5); c.restore(); }
  function drillP(c, x, y, s, rot, spinA = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    rect(c, -18, -6, 36, 70, ORANGE, 6, 10); rect(c, -40, -50, 110, 50, ORANGE, 6, 16); rect(c, 66, -36, 22, 22, '#3a3f46', 5, 4);
    c.save(); c.translate(98, -25); c.scale(1, 0.4 + 0.6 * Math.abs(Math.cos(spinA))); line(c, [[0, 0], [40, 0]], 7, STEEL2); c.restore(); rect(c, -14, 60, 28, 26, '#3a3f46', 5, 5); c.restore(); }

  // ---------------- Zed's state over time ----------------
  const heldM = (rot = -0.25) => (cc, x, y) => manual(cc, x + 4, y - 40, 1.05, rot);
  const heldB = (n = 9) => (cc, x, y) => bag(cc, x, y - 34, 1.25, n);
  function zed(t) {
    const P = (name, tt, extra) => Object.assign(Z.pose(name, tt), { pocketL: 0, pocketR: 0 }, extra || {});
    const stand = (x, extra) => ({ x, y: FY, p: P('idle', t, extra) });
    // act 1: the manual + screw bag, the pour
    if (t < T.manual || t >= T.open) {
      const torn = t < T.open || t > T.retear, ok = t >= T.open && t < T.retear;
      return stand(ZX, { face: ok ? 'smirk' : 'shocked', look: ok ? [-6, 10] : [10, 14], hL: [-70, -150], hR: [torn ? 130 : 70, torn ? -60 : -140], heldL: heldM(), heldR: torn ? (cc, x, y) => bag(cc, x, y - 34, 1.25, 0) : heldB(9) });
    }
    if (t < T.key[0]) return stand(ZX, { face: t < 3.8 ? 'suspicious' : 'determined', look: [-8, 8], hL: [-70, -150], armR: [0.18, 0.12], heldL: heldM() });
    // the hex key, kneeling at a board
    if (t < T.up - 0.3) { const cr = Math.sin(t * (t > T.clock[0] ? 34 : 18)); return { x: 420, y: FY, p: P('crouch', t, { face: t > T.mm ? (t > T.twitch ? { eyes: 'glare', brows: [-0.6, 0.2, -4, 8], mouth: 'grit', extras: ['vein'] } : 'shocked') : t > T.clock[0] ? { eyes: 'squint', brows: [-0.5, -0.5, -3, -3], mouth: 'grit', extras: ['sweat'] } : 'determined', look: [10, 14], hR: [150 + cr * 22, 90 + Math.cos(t * 34) * 12], heldR: (cc, x, y) => hexKey(cc, x, y + 10, 1, cr * 0.8), hL: [60, 20] }) }; }
    // the wobble duel
    const postL = CX - CW / 2;
    if (t < T.leanL) { const u = eout(win(t, T.up - 0.3, T.up)); return stand(ZX, { face: t > T.eyes ? 'surprised' : 'happy', look: [14, -10], hR: [lerp(60, postL - ZX - 10, u), lerp(-60, -220, u)], armL: [-0.18, -0.12] }); }
    if (t < T.leanR) { const grab = t > T.grabL; return stand(ZX, { face: grab ? 'determined' : 'shocked', look: [14, -14], lean: grab ? 0.08 : 0, hR: [postL - ZX + (grab ? -5 : -60), -240], hL: grab ? [postL - ZX - 20, -320] : [-80, -180] }); }
    if (t < T.leanF) { const st = t > T.stretch; const k = eout(win(t, T.stretch, T.stretch + 0.25)); return stand(ZX, { face: st ? 'scared' : 'shocked', look: [16, -12], lean: 0.12, hR: st ? [lerp(postL - ZX, 560, k), lerp(-240, -330, k)] : [postL - ZX - 5, -240], hL: [postL - ZX - 20, -320], armStretch: st ? 1 : 0 }); }
    if (t < T.still) { const lg = t > T.legUp; return stand(ZX + 40, { face: t > 12.2 ? { eyes: 'squint', brows: [-0.6, -0.6, -4, -4], mouth: 'grit', extras: ['vein', 'sweat'] } : 'scared', look: [16, -12], lean: 0.18, hR: [postL - ZX + 60, -300], hL: [postL - ZX - 10, -260], legR: lg ? [-1.2 + Math.sin(t * 20) * 0.05, 0.2] : undefined }); }
    if (t < T.back) { const u = win(t, T.still, T.back); return stand(ZX + 40 - 40 * u, { face: u < 0.5 ? 'nervous' : 'smirk', look: [16, -10], hR: [postL - ZX + 40 - 100 * u, -260 + 120 * u], hL: [postL - ZX - 30, -260 + 100 * u] }); }
    // the back panel and the hammer
    if (t < T.rain[1]) { const hit = (a) => t > a - 0.15 && t < a + 0.05; const sw = t > T.swing - 0.3 && t < T.swing + 0.1;
      const hy = sw ? lerp(-420, -250, eio(win(t, T.swing - 0.3, T.swing))) : hit(T.nail1) || hit(T.nail2) ? -250 : -330 + Math.sin(t * 9) * 10;
      const face = t > T.boing ? (t > T.rain[0] ? { eyes: 'wide', brows: [0.2, 0.2, 10, 10], mouth: 'o' } : 'scared') : t > T.bounce ? 'confused' : t > T.bend ? 'suspicious' : 'determined';
      return stand(ZX + 10, { face, look: [16, -6], hR: [postL - ZX + 40, hy], hL: [postL - ZX + 30, -240], heldR: (cc, x, y) => hammer(cc, x, y, 0.9, -1.2 + (sw ? 0.6 : 0) - (t > T.bounce && t < T.bounce + 0.4 ? 0.8 * dec(t, T.bounce, 5) : 0)) }); }
    if (t < T.drill) return stand(ZX, { face: t < 17.8 ? { eyes: 'half', brows: [0, 0, -2, -2], mouth: 'flat' } : 'smirk', look: [16, -6], armL: [-0.18, -0.12], hR: t > 17.6 ? [-80, -60] : undefined });
    // the drill: hero reveal, revs, then it spins HIM
    if (t < T.trig) { const rv = (t > T.rev1 && t < T.rev1 + 0.35) || (t > T.rev2 && t < T.rev2 + 0.35); return stand(ZX, { face: rv ? 'excited' : 'smug', look: [14, -8], hR: [90, -200], hL: [60, -150], heldR: (cc, x, y) => drillP(cc, x - 10, y + 20, 0.9, 0, rv ? t * 60 : 0) }); }
    if (t < T.spin[0]) return { special: 'aim' };
    if (t < T.land) return { special: 'spin' };
    if (t < T.doors[0]) return { special: 'box' };
    // the doors, the manual, the tip
    if (t < T.check) { const d2 = t > T.door1 + 0.1; return stand(ZX + 60, { face: 'determined', look: [14, -8], hR: [130, -260], hL: [120, -200], heldR: !d2 ? (cc, x, y) => rect(cc, x - 20, y - 220, 170, 330, BOARD, 6, 4) : null }); }
    if (t < T.grip) { const fl = t > T.flipM; return stand(ZX + 60, { face: fl ? { eyes: 'wide', brows: [0.3, 0.3, 10, 10], mouth: 'o' } : 'confused', look: [-6, 10], hL: [-40, -110], hR: [40, -110], heldL: (cc, x, y) => manual(cc, x + 40, y + 10, 1.4, fl ? Math.PI * eout(win(t, T.flipM, T.flipM + 0.25)) : 0) }); }
    // standing IN FRONT of the cabinet (closer to camera) for the fall
    const FX = CX + 10, FYY = FY + 150;
    if (t < T.fall[0]) { const tug = t > T.tip[0] && t < T.tip[1]; return { x: FX, y: FYY, front: 1, p: P('idle', t, { face: t > T.tip[1] ? 'nervous' : 'determined', look: [0, -16], hL: [-90, -330 + (tug ? 20 : 0)], hR: [90, -330 + (tug ? 20 : 0)], lean: tug ? -0.08 : 0 }) }; }
    if (t < T.boom) return { x: FX, y: FYY, front: 1, p: P('idle', t, { face: 'scared', look: [0, -18], hL: [-80, -200], hR: [80, -200] }) };
    if (t < T.mega1) { const bl = t > T.blink && t < T.blink + 0.1; return { x: FX, y: FYY, front: 1, p: P('idle', t, { face: { eyes: bl ? 'closed' : 'dot', brows: [0, 0, 0, 0], mouth: 'flat' }, look: t > 27.3 ? [Math.sin((t - 27.3) * 6) * 12, 4] : [0, 0], armL: [-0.18, -0.12], armR: [0.18, 0.12] }) }; }
    if (t < 28.7) { const k = win(t, T.mega1, T.mega1 + 0.15); return { x: FX, y: FYY, front: 1, p: P('idle', t, { face: 'mega', headSY: lerp(1, 2.1, eout(k)), hL: [-62 + Math.sin(t * 30) * 4, -250], hR: [62 - Math.sin(t * 30) * 4, -250] }) }; }
    if (t < T.lift[0]) return { x: FX, y: FYY, front: 1, p: P('idle', t, { face: 'nervous', look: [0, 14], armL: [-0.18, -0.12], armR: [0.18, 0.12] }) };
    if (t < T.lift[1] + 0.1) { const u = win(t, ...T.lift); return { x: lerp(FX, ZX + 60, eio(win(t, T.lift[1] - 0.25, T.lift[1] + 0.1))), y: lerp(FYY, FY, eio(win(t, T.lift[1] - 0.25, T.lift[1] + 0.1))), front: u < 0.7 ? 1 : 0, p: P('lift', u, { face: u < 0.6 ? 'pain' : 'determined' }) }; }
    // false victory
    if (t < T.cheer[0]) { const pl = t < T.plant; return stand(ZX + 60, { face: pl ? 'happy' : 'smug', look: [14, -16], hR: pl ? [170, lerp(-260, -420, eout(win(t, T.lift[1], T.plant)))] : [40 + Math.sin(t * 30) * 30, -150], hL: pl ? [150, lerp(-240, -400, eout(win(t, T.lift[1], T.plant)))] : [-20 - Math.sin(t * 30) * 30, -150], heldR: pl && t > T.lift[1] + 0.05 ? (cc, x, y) => plant(cc, x - 10, y + 30, t) : null }); }
    if (t < T.ting) return { x: ZX + 60, y: FY, p: P('celebrate', t, { face: 'joy', extras: ['sparkle'] }) };
    if (t < T.crouch[0]) { const dn = t > T.freeze + 0.3; return stand(ZX + 60, { face: { eyes: 'dot', brows: [0, 0, 0, 0], mouth: t < T.freeze ? 'smile' : 'flat' }, look: dn ? [6, 16] : [0, 0], armL: [-0.18, -0.12], armR: [0.18, 0.12] }); }
    if (t < T.hold) { const u = eio(win(t, ...T.crouch)); return { x: ZX + 60, y: FY, p: Object.assign(Z.blend(P('idle', t), P('crouch', t), Math.sin(u * Math.PI)), { face: 'nervous', look: [10, 16], hR: [lerp(40, 70, u), lerp(-110, 40, Math.sin(u * Math.PI))], pocketL: 0, pocketR: 0 }) }; }
    if (t < T.shrug) return stand(ZX + 60, { face: 'nervous', look: [16, -12], hR: [130, -250], armL: [-0.18, -0.12], heldR: (cc, x, y) => screw(cc, x, y - 30, 1.4, 0.2) });
    if (t < T.walk[0]) { const pk = t > T.pocket; const pk2 = t > T.pocket - 0.25; return pk ? stand(ZX + 60, { face: t > T.whistle ? 'whistle' : 'smirk', look: [-10, -10], pocketR: 1, armL: [-0.18, -0.12] }) : pk2 ? stand(ZX + 60, { face: 'smirk', look: [8, 12], hR: [50, -20], armL: [-0.18, -0.12], heldR: (cc, x, y) => screw(cc, x, y - 20, 1.4, 0.3) }) : { x: ZX + 60, y: FY, p: P('shrug', t, { face: 'smirk', heldR: (cc, x, y) => screw(cc, x, y - 24, 1.4, 0.2) }) }; }
    if (t < T.turn) { const u = win(t, T.walk[0], T.turn); return { x: lerp(ZX + 60, ZX - 120, u), y: FY, p: P('walk', t, { face: 'whistle', flip: -1, pocketR: 1 }) }; }
    if (t < T.tok - 0.4) { const mg = t > T.mega2 && t < 40.6; return mg ? { x: ZX - 120, y: FY, p: P('cry', t, { face: { eyes: 'cry', brows: [-0.6, -0.6, 10, 10], mouth: 'wail', extras: ['tears'] }, squash: 0.92 }) } : stand(ZX - 120, { face: 'shocked', look: [16, 8], armL: [-0.18, -0.12], armR: [0.18, 0.12] }); }
    if (t < T.drop) { const bl = t > T.tok + 0.15 && t < T.tok + 0.25; return stand(ZX - 120 + 500 * eio(win(t, 41.9, 42.4)) * 0, { face: { eyes: bl ? 'closed' : 'dot', brows: [0, 0, 0, 0], mouth: 'flat' }, look: [16, 10], armL: [-0.18, -0.12], armR: [0.18, 0.12] }); }
    { const u = eio(win(t, T.drop, T.open)); return { x: lerp(ZX - 120, ZX, u), y: FY, p: P(u < 1 ? 'walk' : 'idle', t, { face: 'neutral', look: [-6, 10], hL: [-70, -150], hR: [70, -140], heldL: heldM(), heldR: (cc, x, y) => bag(cc, x, y - 34, 1.25, 1) }) }; }
  }
  // spin rig: drill tip on the left post screw; Zed + drill rotate round it
  const TIP = [CX - CW / 2 + 16, FY - 300];
  function spinRig(c, t) {
    let ang = 0, px = TIP[0], py = TIP[1], air = 0, face = 'determined';
    if (t < T.spin[0]) { face = 'determined'; }
    else if (t < T.fling) { const u = win(t, ...T.spin); ang = -TAU * 3.2 * ein(Math.min(1, u * 1.6)) - (u > 0.6 ? (u - 0.6) * TAU * 6 : 0); face = u < 0.12 ? 'surprised' : 'scream'; }
    else { const u = win(t, T.fling, T.land); px = lerp(TIP[0], BOXX, u); py = lerp(TIP[1], FY - 320, u) - Math.sin(u * Math.PI) * 260; ang = -TAU * 3.2 - 1.9 - u * TAU * 1.2; face = 'scream'; }
    c.save(); c.translate(px, py); c.rotate(ang);
    const pose = Object.assign(Z.pose('idle', t), { pocketL: 0, pocketR: 0, face: face === 'scream' ? { eyes: 'wide', brows: [0.3, 0.3, 10, 10], mouth: 'grit' } : face, look: [16, -4], hR: [140, -110], hL: [120, -100], light: -0.3, legL: t > T.spin[0] ? [-0.5, 0.4] : undefined, legR: t > T.spin[0] ? [0.6, -0.3] : undefined });
    const trig = t > T.trig + 0.1;
    Z.draw(c, -265, 414, 1, pose, t);
    if (t < T.fling) drillP(c, -125, 22, 0.9, 0, trig ? t * 80 : 0);
    if (t > T.spin[0] && t < T.fling) { c.globalAlpha = 0.5; for (let k = 1; k < 4; k++) { c.beginPath(); c.arc(0, 0, 200 + k * 90, -0.6, 0.3); c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 8; c.stroke(); } c.globalAlpha = 1; }
    c.restore();
    if (t > T.spin[0] && t < T.fling) F.smear && 0;
    if (t >= T.fling && t < T.land) drillP(c, TIP[0] - 60, TIP[1] + 40 + win(t, T.fling, T.land) * 330, 0.9, win(t, T.fling, T.land) * 4); // drill drops
  }

  // ---------------- the world, drawn in world px ----------------
  function world(c, t, o = {}) {
    room(c, t); box(c, t);
    const cs = cabState(t), z = zed(t);
    loosePanel(c, t);
    const eyeT = z && z.x != null ? [z.x, (z.y || FY) - 520] : [BOXX, FY - 300];
    if (cs.stage === 'stack' || cs.coll >= 1) stack(c, t, 0);
    pile(c, t);
    if (t > T.key[0] - 0.5 && t < T.up - 0.3) { poly(c, [[520, FY + 70], [860, FY + 70], [830, FY + 40], [550, FY + 40]], BOARD, 5); rect(c, 563, FY + 44, 16, 12, STEEL, 3, 3); }
    if (t > T.ting && t < T.hold - 0.3) screw(c, ZX + 140, FY + 40, 1.2, 1.57);
    // dropped drill on the floor after the fling
    if (t > T.land && t < T.doors[0]) drillP(c, TIP[0] - 20, FY + 10, 0.9, -1.45);
    // nails on the floor after the rain
    if (t > T.rain[0] + 0.3 && t < T.doors[0]) for (let i = 0; i < 9; i++) screw(c, 300 + hsh(i, 5) * 560, FY + 30 + hsh(i, 6) * 60, 0.9, 1.57 + hsh(i, 2));
    const over = z && z.front && cs.fall > 0.6 && t < T.boom;
    if (!over) cabinet(c, t, cs, eyeT);
    if (z && z.special === 'aim' || z && z.special === 'spin') spinRig(c, t);
    else if (z && z.special === 'box') { // sitting in the box, legs up, dizzy 'huh'
      const bob = Math.sin(t * 8) * 4 * dec(t, T.land, 2); Z.draw(c, BOXX, FY - 170 + bob, 1, Object.assign(Z.pose('sitFloor', t), { face: { eyes: 'wide', brows: [0.2, 0.2, 8, 8], mouth: 'o' }, look: [Math.sin(t * 9) * 10, Math.cos(t * 9) * 8], legL: [2.4, -0.5], legR: [2.2, -0.3], flip: -1, pocketL: 0, pocketR: 0 }), t);
      box(c, t); // the box front over his hips
    }
    else if (z) { const p = z.p; p.light = -0.35; p.rim = 'rgba(255,240,210,0.55)';
      F.contactShadow(c, z.x, z.y + 4, 90, p.air || 0, 0.22);
      const r0 = Z.draw(c, z.x, z.y, 1, p, t);
      if (t > T.rain[0] + 0.2 && t < T.drill) { const inv = c.getTransform().inverse(); const hd = new DOMPoint(r0.head.x, r0.head.y).matrixTransform(inv); screw(c, hd.x - 18, hd.y - 96, 1.3, 1.57); }
      if (t > T.bend && t < T.boing) { c.save(); c.translate(CX - CW / 2 + 34, HIPY - 240); c.scale(2.2, 2.2); line(c, [[0, 0], [10, 0], [16, -12]], 6); line(c, [[0, 0], [10, 0], [16, -12]], 3, STEEL); rect(c, 14, -20, 6, 10, STEEL, 2, 1); c.restore(); }
    }
    if (over) cabinet(c, t, cs, eyeT);
    // the screws pouring out of the bag
    if (PT(t) > T.pour[0] && PT(t) < T.pour[1]) { const bx = ZX + 135, by = HIPY - 100; for (let i = 0; i < 24; i++) { const ph = (t * 3 + i / 24) % 1; screw(c, lerp(bx, PILEX + (hsh(i) - 0.5) * 80, ph) + Math.sin(i) * 10, lerp(by, FY + 20 - pileH(t), ph * ph), 0.9, i + t * 10); } }
    // nails raining down around him
    if (t > T.rain[0] && t < T.rain[1]) for (let i = 0; i < 12; i++) { const u = clamp((t - T.rain[0]) * 1.6 - hsh(i, 3) * 0.4); if (u <= 0 || u >= 1) continue; screw(c, 300 + hsh(i, 5) * 560, lerp(600, FY + 30 + hsh(i, 6) * 60, u * u), 0.9, u * 12 + i); }
    // dust when it slams down / collapses
    for (const [a, x, y] of [[T.boom, CX, FY + 220], [T.coll[1] - 0.1, CX, FY]]) if (t > a && t < a + 1.4) { const k = win(t, a, a + 1.4); c.save(); c.globalAlpha = 1 - k * k; for (let i = 0; i < 6; i++) { const sd = i < 3 ? -1 : 1, q = i % 3; const r = (44 - q * 8) * (1 + k * 0.6); ell(c, x + sd * (240 + q * 70 + k * 260), y - q * 34 - k * 80, r, r * 0.8, '#fbf6ec', 4); } c.restore(); }
    if (o.fg) o.fg(c);
  }

  // ---------------- camera ----------------
  const shakeAt = (t, th, k = 12, d = 0.3) => (t >= th && t < th + d ? Math.sin((t - th) * 90) * k * (1 - (t - th) / d) : 0);
  function cam(c, fx, fy, z, roll, t, sh = 0) { const hx = F.noise(t * 0.7, 1) * 5, hy = F.noise(t * 0.6, 2) * 5; c.translate(W / 2, HH / 2); c.rotate(roll + F.noise(t * 0.5, 3) * 0.004); c.scale(z, z); c.translate(-(fx + hx + sh), -(fy + hy + sh * 0.6)); }
  const HITS = [T.pour[0] + 0.3, T.up, T.leanF, T.boing, T.land, T.door1, T.door2, T.boom, T.coll[1] - 0.1, T.mega1, T.mega2];
  const hitShake = (t) => HITS.reduce((a, h) => a + shakeAt(t, h, h === T.boom ? 22 : 10, h === T.boom ? 0.45 : 0.28), 0);
  // shot: [start, fx0, fy0, z0, fx1, fy1, z1, roll]
  const SH = [
    [0.0, 590, 1160, 1.62, 590, 1150, 1.68, 0],           // 1 WIDE frame 0: Zed with the manual + screw bag, the board stack
    [1.6, 470, 1010, 2.5, 470, 1000, 2.7, 0.03],           // 2 CU his face: shocked at the screw mountain (fg blur)
    'manual',                                               // 3 MACRO: the manual's smiling man, 'one step'
    [3.4, 380, 960, 2.9, 380, 955, 3.1, -0.04],            // 4 CU: squint
    [4.0, 640, 1110, 1.6, 640, 1110, 1.66, 0],            // 5 MED: cranking a tiny hex key, the wall clock whirls
    'hexkey',                                               // 6 MACRO: the tiny hex key turning and turning
    'onemm',                                                // 7 MACRO: the screw went in 1 mm
    [7.5, 430, 1110, 3.0, 430, 1105, 3.4, -0.12],          // 8 DUTCH ECU: eye twitch
    [8.0, 650, 1120, 1.25, 650, 1120, 1.3, 0],             // 9 WIDE: the frame stands up, its eyes open
    [9.25, 600, 1100, 1.6, 610, 1100, 1.7, 0.03],          // 10 MED: leans left, he grabs; leans right, arm stretch
    [11.0, 640, 1180, 1.45, 640, 1190, 1.38, -0.05],        // 11 LOW MED: it leans forward, he props it with a leg
    [12.2, 600, 1000, 1.75, 600, 1000, 1.85, 0],              // 12 CU 2-shot: his strained face + its smug eyes
    [12.9, 640, 1120, 1.4, 640, 1120, 1.45, 0],            // 13 MED: lets go... it stays. phew
    [13.65, 600, 1050, 1.7, 610, 1050, 1.8, 0],            // 14 MED: back panel, nail 1 bends, nail 2 bounces
    'nailslens',                                            // 15 AT THE LENS: the panel flexes, the nails shoot out at us
    [16.6, 620, 1150, 1.3, 620, 1150, 1.36, 0],            // 16 WIDE: nails rain down; one lands on his head
    [17.4, 400, 960, 2.7, 400, 955, 2.85, 0],              // 17 CU deadpan (fg blur), then a smirk
    [18.0, 430, 1240, 1.9, 430, 1230, 2.05, 0.06],         // 18 LOW-ANGLE HERO: the power drill, rev rev
    'drilltip',                                             // 19 MACRO: drill bit on the screw, trigger
    [19.95, 560, 1080, 1.05, 600, 1080, 1.1, 0],           // 20 WIDE: the drill spins HIM
    [21.5, 820, 1150, 1.2, 860, 1160, 1.3, 0],             // 21 WIDE: flung into the box
    [22.2, 980, 1150, 2.0, 980, 1150, 2.1, 0.04],       // 22 CU in the box: huh
    [23.0, 650, 1120, 1.4, 650, 1120, 1.45, 0],            // 23 MED: hangs the doors (knobs high = eyes)
    [24.3, 470, 1010, 2.1, 470, 1005, 2.25, 0],               // 24 CU: checks the manual... flips it: the doors are upside down
    [25.0, 730, 1240, 1.15, 730, 1240, 1.2, -0.04],        // 25 LOW: grips the top, it tips... rocks back... and falls
    [26.15, 720, 1260, 1.15, 720, 1260, 1.2, 0],           // 26 WIDE: BOOM. he stands in the door hole. silence. blink
    [27.3, 730, 1135, 3.4, 730, 1135, 3.7, 0],             // 27 MACRO eyes: look left, right
    [27.8, 730, 1150, 1.75, 730, 1150, 1.85, 0],           // 28 MED: delayed stretch scream
    'overhead',                                             // 29 OVERHEAD POV: him in the hole, looking up at us
    [29.5, 660, 1150, 1.3, 660, 1150, 1.35, 0],            // 30 MED: lifts it back up (doors fixed)
    [30.6, 650, 1080, 1.2, 640, 1080, 1.26, 0],            // 31 WIDE: plant on top, dusts hands, victory
    'onescrew',                                             // 32 MACRO floor: one screw left. TING. silence
    [33.95, 440, 960, 2.8, 440, 955, 3.0, 0],              // 33 CU: smile freezes, eyes slide down
    [34.6, 800, 1050, 1.9, 800, 1050, 2.05, 0],            // 34 MED cabinet: its eyes slide down too, a sweat drop
    [35.3, 560, 1150, 1.55, 560, 1150, 1.6, 0],            // 35 MED: picks the screw up, holds it up to the cabinet
    [36.9, 450, 1000, 2.4, 450, 995, 2.55, 0],             // 36 CU: shrug, pockets it, whistles
    [38.0, 600, 1150, 1.2, 580, 1150, 1.24, 0],            // 37 WIDE: walks away; behind him it COLLAPSES
    [39.45, 270, 1060, 2.0, 270, 1050, 2.15, -0.05],       // 38 MED low: turns, stretch scream #2
    [40.6, 540, 1200, 1.4, 540, 1200, 1.44, 0],           // 39 WIDE: silence... the last board tips: tok
    [41.75, 300, 980, 2.6, 300, 975, 2.75, 0],             // 40 CU: sigh
    [42.25, 590, 1150, 1.7, 590, 1160, 1.62, 0],          // 41 WIDE = frame 0 (loop): manual + bag again
  ];
  const STARTS = { manual: 2.4, hexkey: 5.2, onemm: 6.85, nailslens: 15.95, drilltip: 19.4, overhead: 28.7, onescrew: 33.2 };
  const CUT = SH.map((s) => (typeof s === 'string' ? STARTS[s] : s[0])); CUT.push(DURATION);

  // ---------------- inserts ----------------
  function mitt(c, x, y, r, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); ell(c, 0, 0, r, r * 0.9, '#ffffff', 8); ell(c, r * 0.75, -r * 0.4, r * 0.38, r * 0.3, '#ffffff', 7, 0.6); c.restore(); }
  function sleeve(c, x0, y0, x1, y1, w) { line(c, [[x0, y0], [x1, y1]], w + 16); line(c, [[x0, y0], [x1, y1]], w, '#ffffff'); }
  function insertManual(c, t) { c.fillStyle = FLOOR; c.fillRect(0, 0, W, HH); const br = F.noise(t, 3) * 6;
    c.save(); c.translate(540 + br, 980); c.rotate(-0.05); rect(c, -440, -560, 880, 1100, '#fdfcf6', 10, 10); line(c, [[0, -550], [0, 530]], 5, '#d8d2c2');
    // left page: a smiling man builds it with one hand, a '10 min' clock
    const bob = Math.sin(t * 6) * 6; ell(c, -230, -260 + bob, 60, 60, '#ffffff', 7); ell(c, -250, -270 + bob, 7, 9, INK, 0); ell(c, -210, -270 + bob, 7, 9, INK, 0);
    if (t > T.wink && t < T.wink + 0.3) { ell(c, -210, -270 + bob, 12, 12, '#ffffff', 0); line(c, [[-222, -270 + bob], [-198, -270 + bob]], 6); }
    c.beginPath(); c.arc(-230, -245 + bob, 26, 0.15 * Math.PI, 0.85 * Math.PI); c.strokeStyle = INK; c.lineWidth = 7; c.stroke();
    line(c, [[-230, -200], [-230, 40]], 9); line(c, [[-230, 40], [-290, 200]], 9); line(c, [[-230, 40], [-170, 200]], 9); line(c, [[-230, -140], [-120, -190]], 9); line(c, [[-230, -140], [-310, -60]], 9);
    rect(c, -110, -330, 160, 260, null, 6, 4); line(c, [[-110, -200], [50, -200]], 5); line(c, [[-30, -330], [-30, -70]], 4);
    ell(c, -230, 330, 70, 70, null, 7); line(c, [[-230, 330], [-230, 285]], 7); line(c, [[-230, 330], [-195, 345]], 7); txt(c, '10', -100, 355, 90, INK);
    // right page: '1' and a thumbs-up
    txt(c, '1', 220, -150, 260, INK); ell(c, 220, 260, 90, 90, null, 7); line(c, [[180, 270], [210, 300], [270, 220]], 14);
    c.restore();
    mitt(c, -40, 1520, 150, -0.3); mitt(c, 1120, 1480, 150, 0.4); }
  function insertHexKey(c, t) { c.fillStyle = BOARD; c.fillRect(0, 0, W, HH); for (let k = 0; k < 14; k++) line(c, [[0, 120 + k * 140 + Math.sin(k) * 20], [W, 140 + k * 140]], 4, 'rgba(160,120,60,0.25)');
    const sp = t * 26; ell(c, 540, 1080, 120, 120, STEEL, 10); for (let k = 0; k < 6; k++) { const a = sp + k * TAU / 6; line(c, [[540, 1080], [540 + Math.cos(a) * 38, 1080 + Math.sin(a) * 38]], 4, STEEL2); } ell(c, 540, 1080, 40, 40, '#4b535c', 6);
    // the hex key: tiny next to his giant mitt, the long arm sweeping round
    const a = sp; c.save(); c.translate(540, 1080); line(c, [[0, 0], [Math.cos(a) * 360, Math.sin(a) * 360 * 0.5 - 80]], 46); line(c, [[0, 0], [Math.cos(a) * 360, Math.sin(a) * 360 * 0.5 - 80]], 30, ORANGE); c.restore();
    const hx = 540 + Math.cos(a) * 380, hy = 1080 + Math.sin(a) * 180 - 80; sleeve(c, hx, hy, hx - 600, hy + 900, 60); mitt(c, hx, hy, 110, a);
    F.zoomLines(c, 540, 1080, t, { n: 16, color: 'rgba(255,255,255,0.25)', r0: 420 }); }
  function insertOneMM(c, t) { c.fillStyle = BOARD; c.fillRect(0, 0, W, HH); const k = eout(win(t, T.mm, T.mm + 0.2)); c.save(); c.translate(540, 1000); c.scale(5, 5);
    rect(c, -90, -10, 180, 140, BOARD2, 2); rect(c, -6, -42 + k * 2, 12, 60, STEEL, 1.5, 2); rect(c, -18, -50 + k * 2, 36, 10, STEEL, 1.5, 3); line(c, [[0, -48], [0, -80], [40, -86]], 5); line(c, [[0, -48], [0, -80], [40, -86]], 2.6, ORANGE); c.restore();
    // a tiny ruler showing 1 mm
    c.save(); c.translate(800, 700); rect(c, -40, -200, 80, 400, '#f5e27a', 6, 6); for (let i = 0; i < 9; i++) line(c, [[-40, -180 + i * 45], [-40 + (i % 2 ? 26 : 44), -180 + i * 45]], 5); c.restore();
    if (t > T.mm) txt(c, '1 mm', 540, 1500, 120, INK); }
  function insertNailsLens(c, t) { const u = win(t, ...T.nlens); c.fillStyle = WALL; c.fillRect(0, 0, W, HH);
    c.save(); c.translate(540, 1050); c.scale(2.3, 2.3); c.translate(-CX, -(FY - 380)); cabinet(c, t, Object.assign(cabState(t), { backWob: 1 }), [CX, 2600]); c.restore();
    F.zoomLines(c, 540, 1000, t, { n: 26, color: 'rgba(255,255,255,0.55)' });
    for (let i = 0; i < 8; i++) { const v = clamp(u * 1.3 - i * 0.05); if (v <= 0) continue; const z = lerp(1, 12, v * v); screw(c, 540 + (hsh(i, 1) - 0.5) * 900 * v, 1000 + (hsh(i, 2) - 0.5) * 1100 * v, z, hsh(i, 3) * 6 + v * 3); }
    if (u > 0.85) F.flash(c, W, HH, (u - 0.85) / 0.15 * 0.5, t); }
  function insertDrillTip(c, t) { c.fillStyle = BOARD; c.fillRect(0, 0, W, HH); ell(c, 360, 1000, 90, 90, STEEL, 9); line(c, [[320, 1000], [400, 1000]], 10, STEEL2); line(c, [[360, 960], [360, 1040]], 10, STEEL2);
    const on = t > T.trig; c.save(); c.translate(400, 1000); line(c, [[0, 0], [300, 0]], 40, STEEL2); c.restore(); rect(c, 680, 900, 520, 200, ORANGE, 10, 30); rect(c, 680, 940, 70, 120, '#3a3f46', 8, 8);
    if (on) { c.save(); c.globalAlpha = 0.6; for (let k = 0; k < 5; k++) line(c, [[420 + k * 50, 940], [440 + k * 50, 1060]], 6, '#ffffff'); c.restore(); }
    sleeve(c, 900, 1100, 1300, 1800, 70); mitt(c, 900, 1120, 120, 0.2); }
  function insertOverhead(c, t) { // looking straight down: the flat cabinet, him in the door hole, looking up at us
    c.fillStyle = FLOOR; c.fillRect(0, 0, W, HH); for (let k = 0; k < 12; k++) line(c, [[k * 110 + 20, 0], [k * 110 + 20, HH]], 4, FLOOR2);
    const br = F.noise(t, 2) * 8; c.save(); c.translate(540 + br, 980); c.rotate(0.04);
    c.beginPath(); c.rect(-330, -620, 660, 1240); c.rect(-260, -520, 520, 1000); c.fillStyle = BOARD; c.fill('evenodd'); c.strokeStyle = INK; c.lineWidth = 10; c.stroke();
    rect(c, -680, -520, 350, 1000, BOARD, 10); rect(c, 330, -520, 350, 1000, BOARD, 10); ell(c, -400, 300, 34, 26, '#fff', 6); ell(c, 400, 300, 34, 26, '#fff', 6); line(c, [[-424, 300], [-376, 300]], 6); line(c, [[376, 300], [424, 300]], 6);
    // Zed from above: shoulders + head with tufts, eyes up at us
    F.contactShadow(c, 0, 140, 260, 0, 0.35); ell(c, -70, 230, 46, 30, '#fff', 6); ell(c, 70, 230, 46, 30, '#fff', 6); ell(c, 0, 60, 190, 90, '#1d1d22', 8); line(c, [[-180, 70], [-200, 170]], 14); line(c, [[-180, 70], [-200, 170]], 7, '#fff'); line(c, [[180, 70], [200, 170]], 14); line(c, [[180, 70], [200, 170]], 7, '#fff'); ell(c, -200, 180, 26, 26, '#fff', 6); ell(c, 200, 180, 26, 26, '#fff', 6);
    Z.head(c, 0, -20, 1.6, { eyes: 'wide', brows: [0.3, 0.3, 10, 10], mouth: 'o' }, t, {}); c.restore();
    c.save(); c.globalAlpha = 0.25 * (1 - win(t, 28.7, 29.3)); c.fillStyle = '#efe6d6'; c.fillRect(0, 0, W, HH); c.restore(); }
  function insertOneScrew(c, t) { c.fillStyle = FLOOR; c.fillRect(0, 0, W, HH); for (let k = 0; k < 7; k++) line(c, [[0, 300 + k * 260], [W, 320 + k * 260]], 5, FLOOR2);
    const u = win(t, T.ting - 0.1, T.ting + 0.6), x = lerp(200, 540, eout(u)), rot = lerp(-6, 1.57, eout(u)) + Math.sin(t * 30) * 0.04 * dec(t, T.ting + 0.6, 4);
    F.contactShadow(c, x, 1120, 220, 0, 0.3); screw(c, x, 1080, 7, rot);
    if (t > T.ting && t < T.ting + 0.4) { c.save(); c.globalAlpha = 1 - win(t, T.ting, T.ting + 0.4); for (let k = 0; k < 8; k++) { const a = k * TAU / 8; line(c, [[x + Math.cos(a) * 200, 1060 + Math.sin(a) * 200], [x + Math.cos(a) * 280, 1060 + Math.sin(a) * 280]], 10, '#ffffff'); } c.restore(); }
    // the cabinet's foot and his sneaker at the edges, blurred
    F.dof(c, 10, (cc) => { rect(cc, 760, 200, 400, 900, BOARD, 10); });
    F.reticle(c, x, 1080, 360, 360, win(t, T.ting + 0.2, T.ting + 0.5), { color: 'rgba(255,255,255,0.9)' }); }

  // ---------------- frame ----------------
  const badgeStr = 'me vs flat-pack furniture';
  function badge(c) { c.save(); c.font = '700 54px "Fredoka"'; const w = c.measureText(badgeStr).width + 80; c.shadowColor = 'rgba(0,0,0,.25)'; c.shadowBlur = 14; c.fillStyle = 'rgba(255,255,255,0.96)'; c.beginPath(); c.roundRect(540 - w / 2, 170, w, 92, 46); c.fill(); c.shadowBlur = 0; c.fillStyle = INK; c.textAlign = 'center'; c.fillText(badgeStr, 540, 234); c.restore(); }
  const FG = { 1: 'L', 11: 'R', 32: 'L' }; // shots with a blurred foreground silhouette (0-based)
  const INS = { manual: insertManual, hexkey: insertHexKey, onemm: insertOneMM, nailslens: insertNailsLens, drilltip: insertDrillTip, overhead: insertOverhead, onescrew: insertOneScrew };
  // time warp: a few stretches play faster (output seconds -> story seconds); sound.py uses the same table
  const WARP = [[9.6, 12.9, 1.5], [31.9, 33.2, 1.6], [40.6, 42.25, 1.6]];
  function toStory(o) { let ts = 0, to = 0; for (const [a, b, sp] of WARP) { if (o < to + (a - ts)) return ts + (o - to); to += a - ts; ts = a; const len = (b - a) / sp; if (o < to + len) return a + (o - to) * sp; to += len; ts = b; } return ts + (o - to); }
  function toOut(x) { let o = x; for (const [a, b, sp] of WARP) { if (x > a) o -= (Math.min(x, b) - a) * (1 - 1 / sp); } return o; }
  const OUTDUR = toOut(DURATION);
  function explainer(ctx, Wc, Hc, to) { return frame(ctx, Wc, Hc, Math.min(DURATION - 1e-3, toStory(to))); }
  function frame(ctx, Wc, Hc, t) { ctx.save(); ctx.scale(Wc / W, Hc / HH); let i = 0; while (i < SH.length - 1 && t >= CUT[i + 1]) i++;
    const s = SH[i], u = (t - CUT[i]) / (CUT[i + 1] - CUT[i]);
    if (typeof s === 'string') { ctx.save(); const dz = 1 + 0.04 * u; ctx.translate(540, 960); ctx.scale(dz, dz); ctx.translate(-540, -960); INS[s](ctx, t); ctx.restore(); F.light(ctx, W, HH, 'indoor', t); }
    else { const e = eio(u); ctx.save(); let fx = lerp(s[1], s[4], e), fy = lerp(s[2], s[5], e), z = lerp(s[3], s[6], e);
      if (i === 0) z += 0.12 * eout(win(t, T.pour[0], T.pour[0] + 0.15));
      if (i === 10) z += 0.25 * eout(win(t, T.leanF, T.leanF + 0.12));
      if (i === 20) z += 0.2 * eout(win(t, T.land, T.land + 0.12));
      if (i === 25) z += 0.3 * eout(win(t, T.boom, T.boom + 0.12));
      if (i === 27) z += 0.4 * eout(win(t, T.mega1, T.mega1 + 0.12));
      if (i === 36) z += 0.15 * eout(win(t, T.coll[1] - 0.1, T.coll[1]));
      if (i === 37) z += 0.4 * eout(win(t, T.mega2, T.mega2 + 0.12));
      cam(ctx, fx, fy, z, s[7], t, hitShake(t)); world(ctx, t); ctx.restore();
      if (FG[i] === 'L') F.fgHead(ctx, -60, 1640, 180, t); if (FG[i] === 'R') F.fgHead(ctx, 1130, 1560, 220, t, { color: 'rgba(70,58,44,0.9)' });
      F.light(ctx, W, HH, 'indoor', t); F.grade(ctx, W, HH); }
    // whoosh frames between fast shots
    for (const ct of [STARTS.nailslens, STARTS.drilltip, T.spin[0], STARTS.overhead, T.coll[0]]) if (t > ct - 0.05 && t < ct + 0.05) F.flash(ctx, W, HH, (t - ct + 0.05) / 0.1, t);
    badge(ctx); ctx.restore(); }
  function scoreSound(k) { }
  window.BEATS = SH.map((_, i) => ({ id: 'shot' + (i + 1), s: toOut(CUT[i]), e: toOut(CUT[i + 1]) }));
  window.DURATION = OUTDUR; window.__toOut = toOut; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
  window.thumbnail = (ctx, Wc, Hc) => frame(ctx, Wc, Hc, 26.6);
  window.__CUTS = CUT; window.__T = T;
})();
