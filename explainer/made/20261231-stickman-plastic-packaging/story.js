// me vs plastic packaging — wordless Zed stickman Short (Zorbly AI), 43 s, 9:16.
// Zed (explainer/stickman/zorbly_stick.js) + Film kit, loaded with build.js --pre (cat zorbly_stick.js film.js).
// One continuous world over story time (living room, the blister pack, the door, Zed), each shot a camera setup on it,
// plus inserts (the pack's eyes, the teeth, the stomp, the falling ball, the drawer glow, the scissors, the tab, the nested pack).
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2, DURATION = 43.0;
  const Z = window.ZStick, F = window.Film;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
  const win = (t, a, b) => clamp((t - a) / (b - a));
  const eio = F.ease.inOut, eout = F.ease.out, ein = F.ease.in;
  const dec = (t, a, d = 6) => (t >= a ? Math.exp(-(t - a) * d) : 0);
  const hsh = (x, y = 0) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  const INK = '#141418';
  const WALL = '#e6e9e2', WALL2 = '#d3d8cf', FLOOR = '#c9a27a', FLOOR2 = '#b48c62', WOOD = '#b98a5e', WOOD2 = '#9c7149';
  const SOFA = '#8fa3b8', SOFA2 = '#7a8ea4', CARD = '#f7f3ea', BAND = '#3f6fb5', BAND2 = '#335c97', ORANGE = '#f08a2c', DARK = '#3a3f46';
  const PLAST = 'rgba(214,236,250,0.32)', DOORC = '#dcc7a6', DOORC2 = '#c8b08a', BALL = '#5b4fa8', STEEL = '#aab3bd', TAB = '#f4d03f';
  const line = (c, pts, lw, col = INK) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  const ell = (c, x, y, rx, ry, fill, lw = 6, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.stroke(); } };
  const rect = (c, x, y, w, h, fill, lw = 6, r = 0) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } };
  const poly = (c, pts, fill, lw = 6) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } };
  const txt = (c, s, x, y, size, col, align = 'center', wt = 700) => { c.fillStyle = col; c.font = `${wt} ${size}px "Fredoka"`; c.textAlign = align; c.fillText(s, x, y); };

  // ---------------- timeline (story seconds) ----------------
  const T = {
    tug: [-0.6, 2.9], eyes: 2.45, snap: 2.95, smack: 3.12, slide: [3.85, 4.5], twitch: 5.0,
    bite: [5.45, 7.45], slip1: 6.75, slip2: 7.1, buzz: [7.55, 8.5],
    put: 8.75, back: [9.0, 9.4], run: [9.4, 9.95], stomp: 10.25, launch: [10.45, 10.85], ceil: 11.0, sofa: 11.55,
    wedge: [13.0, 13.7], slam: [14.05, 14.3], rebound: [14.3, 14.45], flat: [15.0, 15.75], peel: 15.55, wink: 16.15,
    ball: 16.6, sting: 16.75, drop: 18.0, hit: 18.45, catch: 18.85, sit: 19.0, roll: [19.25, 19.9], strike: 20.45, blink: 20.85,
    idea: 21.25, drawer: 22.2, glow: 23.0, reveal: 24.25, dblink: 25.6, mega: 26.15,
    clack: [28.7, 29.1, 29.5], slip: 29.7, fly: [29.7, 30.85], land: 30.9, sigh: 31.25,
    tab: 32.2, smirk: 33.0, zip: [33.65, 34.3], lid: [34.2, 34.5], cheer: [34.6, 36.3], ting: 36.55, freeze: 37.4, twitch2: 37.9,
    look3: 38.3, cam: 38.9, wail: 39.5, regrab: 40.9, retug: [41.3, 43.0],
  };

  // ---------------- the room (world px; floor line at y 1500) ----------------
  const FY = 1500, ZX = 640, HIP = 252, PH = 330; // PH: pack-centre height above the floor when held
  const DX0 = 56, DW = 258, DTOP = FY - 700, SBX = 360, SBW = 210, SOX = 820;
  function room(c, t) {
    c.fillStyle = WALL; c.fillRect(-1400, -900, 4000, FY + 900);
    for (let k = -12; k < 24; k++) line(c, [[k * 110, -900], [k * 110, FY - 200]], 3, 'rgba(120,140,120,0.10)');
    rect(c, -1400, FY - 200, 4000, 200, WALL2, 0); line(c, [[-1400, FY - 200], [2600, FY - 200]], 6);
    line(c, [[-1400, -40], [2600, -40]], 8, '#c9cec4'); // ceiling line
    ell(c, 640, -40, 90, 22, '#f5f1e4', 6); // ceiling lamp
    // window with daylight
    rect(c, 600, 380, 240, 400, '#cfe3ef', 8, 8); line(c, [[720, 380], [720, 780]], 7); line(c, [[600, 580], [840, 580]], 7);
    c.save(); c.globalAlpha = 0.5; ell(c, 660, 450, 34, 14, '#fff', 0); ell(c, 790, 650, 40, 16, '#fff', 0); c.restore();
    rect(c, 584, 780, 272, 24, '#bfc6b8', 6, 6);
    F.godRays(c, 720, 430, 0.35, 1300, t, 5, 'rgba(255,240,200,0.09)');
    // framed picture
    rect(c, 380, 560, 150, 120, '#f2ecdc', 7, 4); poly(c, [[395, 665], [440, 610], [470, 640], [500, 600], [515, 665]], '#9fbf8f', 4);
    // floor
    c.fillStyle = FLOOR; c.fillRect(-1400, FY, 4000, 900); for (let k = 0; k < 9; k++) line(c, [[-1400, FY + 10 + k * k * 8], [2600, FY + 10 + k * k * 8]], 3, FLOOR2);
    line(c, [[-1400, FY], [2600, FY]], 6);
    // rug
    ell(c, 640, FY + 70, 380, 46, '#d9b8a0', 5); ell(c, 640, FY + 70, 300, 32, null, 3);
  }
  function doorway(c, t, th) { // door frame + hallway behind; th = door angle (0 closed, toward the camera when > 0)
    rect(c, DX0 - 22, DTOP - 22, DW + 44, 722, '#efe9dc', 7, 2);
    rect(c, DX0, DTOP, DW, 700, '#4a4f5a', 5, 0); // dark hallway
    rect(c, DX0 + 30, DTOP + 300, 80, 200, '#565c68', 0, 4);
  }
  function doorPanel(c, t, th, flatZed) {
    const w = DW * Math.cos(th), k = Math.sin(th) * 70, xr = DX0 + w;
    const q = [[DX0, DTOP], [xr, DTOP - k], [xr, FY + k * 0.6], [DX0, FY]];
    poly(c, q, Math.cos(th) > 0 ? DOORC : DOORC2, 7);
    if (Math.cos(th) > 0.15) { // panels + knob
      const P = (u, v) => [DX0 + w * u, lerp(DTOP - k * u, FY + k * 0.6 * u, v)];
      poly(c, [P(0.15, 0.06), P(0.85, 0.06), P(0.85, 0.42), P(0.15, 0.42)], null, 4);
      poly(c, [P(0.15, 0.52), P(0.85, 0.52), P(0.85, 0.94), P(0.15, 0.94)], null, 4);
      const kn = P(0.88, 0.55); ell(c, kn[0], kn[1], 14 * Math.cos(th) + 4, 14, '#e8c35a', 5);
      if (flatZed) flatZed(P, w, k);
    }
  }
  function sideboard(c, t, drawerOut) {
    const x0 = SBX, top = FY - 330;
    rect(c, x0, top, SBW, 330, WOOD, 7, 6);
    for (let k = 0; k < 3; k++) { if (k === 0 && drawerOut > 0) continue; rect(c, x0 + 14, top + 18 + k * 100, SBW - 28, 84, WOOD2, 5, 4); ell(c, x0 + SBW / 2, top + 60 + k * 100, 16, 8, '#e8c35a', 4); }
    // lamp on top
    line(c, [[x0 + 150, top], [x0 + 150, top - 120]], 8); poly(c, [[x0 + 105, top - 120], [x0 + 195, top - 120], [x0 + 175, top - 200], [x0 + 125, top - 200]], '#f3e3b0', 6);
    if (drawerOut > 0) { // the top drawer slides out toward the camera
      const d = drawerOut, y = top + 18 - 10 * d, h = 84 + 26 * d, x = x0 + 14 - 16 * d, ww = SBW - 28 + 32 * d;
      poly(c, [[x0 + 14, top + 18], [x0 + SBW - 14, top + 18], [x + ww, y], [x, y]], '#6e4f33', 4);
      F.godRays(c, x + ww / 2, y, -Math.PI / 2, 700, t, 5, 'rgba(255,240,180,' + (0.16 * d) + ')');
      rect(c, x, y, ww, h, WOOD2, 6, 4); ell(c, x + ww / 2, y + h / 2, 18, 9, '#e8c35a', 4);
    }
  }
  function sofa(c, t) {
    const x0 = SOX, x1 = SOX + 420;
    rect(c, x0, FY - 420, x1 - x0, 260, SOFA2, 7, 30);
    rect(c, x0 + 10, FY - 230, x1 - x0 - 20, 120, SOFA, 7, 20); line(c, [[x0 + 210, FY - 226], [x0 + 210, FY - 114]], 5);
    rect(c, x0 - 40, FY - 300, 80, 200, SOFA2, 7, 26);
    rect(c, x0 + 20, FY - 112, 30, 112, WOOD2, 5, 4); rect(c, x1 - 50, FY - 112, 30, 112, WOOD2, 5, 4);
    rect(c, x0 + 250, FY - 330, 120, 100, '#e6b96b', 6, 26); // cushion
  }

  // ---------------- the blister pack (the villain) ----------------
  // o: { sx (stretch), face, look [x,y], open (lid 0..1), peel (tab strip 0..1), content 'phones'|'scissors'|'none', rot, sq }
  function headphones(c, x, y, s, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    c.beginPath(); c.arc(0, 10, 62, Math.PI * 1.08, Math.PI * 1.92); c.strokeStyle = INK; c.lineWidth = 22; c.stroke(); c.strokeStyle = DARK; c.lineWidth = 12; c.stroke();
    rect(c, -78, -4, 36, 64, ORANGE, 6, 14); rect(c, 42, -4, 36, 64, ORANGE, 6, 14); rect(c, -84, 8, 10, 40, DARK, 4, 4); rect(c, 74, 8, 10, 40, DARK, 4, 4);
    c.restore(); }
  function scissors(c, x, y, s, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    poly(c, [[-6, -10], [6, -10], [2, -120], [-1, -124]], STEEL, 5); poly(c, [[6, -6], [-6, -6], [10, -118], [14, -116]], STEEL, 5);
    ell(c, -26, 30, 24, 30, null, 0); c.lineWidth = 14; c.strokeStyle = INK; c.beginPath(); c.ellipse(-24, 26, 22, 30, 0.3, 0, TAU); c.stroke(); c.strokeStyle = ORANGE; c.lineWidth = 8; c.stroke();
    c.strokeStyle = INK; c.lineWidth = 14; c.beginPath(); c.ellipse(24, 26, 22, 30, -0.3, 0, TAU); c.stroke(); c.strokeStyle = ORANGE; c.lineWidth = 8; c.stroke();
    ell(c, 0, -8, 7, 7, DARK, 3); c.restore(); }
  function pEye(c, x, y, r, face, look, t) {
    ell(c, x, y, r, r, '#ffffff', 5);
    if (face === 'shut') { line(c, [[x - r * 0.8, y], [x + r * 0.8, y]], 5); return; }
    if ((t * 0.9 + x * 0.002) % 3.3 < 0.08 && face !== 'wide') { ell(c, x, y, r, r, BAND2, 5); line(c, [[x - r * 0.8, y], [x + r * 0.8, y]], 5); return; }
    let px = clamp(look[0], -1, 1) * r * 0.42, py = clamp(look[1], -1, 1) * r * 0.42, pr = r * 0.45;
    if (face === 'dart') { px = r * 0.45 * Math.sign(Math.sin(t * 9)); py = r * 0.3; }
    if (face === 'wide') pr = r * 0.32;
    ell(c, x + px, y + py, pr, pr, INK, 0);
    c.save(); c.beginPath(); c.arc(x, y, r - 2, 0, TAU); c.clip();
    if (face === 'sly' || face === 'smug') { c.fillStyle = BAND2; c.fillRect(x - r, y - r, r * 2, r * 0.8); line(c, [[x - r, y - r * 0.2], [x + r, y - r * 0.2]], 5); }
    if (face === 'happy') { c.fillStyle = BAND2; c.fillRect(x - r, y + r * 0.1, r * 2, r); line(c, [[x - r, y + r * 0.1], [x + r, y + r * 0.1]], 4); }
    if (face === 'worried' || face === 'dart') { c.fillStyle = BAND2; c.beginPath(); c.moveTo(x - r, y - r); c.lineTo(x + r, y - r); c.lineTo(x + r, y - r * 0.9); c.lineTo(x - r, y - r * 0.3); c.closePath(); c.fill(); }
    c.restore(); ell(c, x, y, r, r, null, 5);
  }
  function pack(c, x, y, s, o, t) {
    o = o || {}; const sx = 1 + (o.sx || 0), sq = o.sq || 0;
    c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s * sx * (1 + sq), s * (1 - sq * 0.8) * (1 - 0.18 * (sx - 1)));
    const wob = o.sx ? Math.sin(t * 40) * 2 * o.sx : 0;
    rect(c, -120, -170, 240, 340, CARD, 6, 14);
    c.save(); c.beginPath(); c.roundRect(-120, -170, 240, 340, 14); c.clip(); c.fillStyle = BAND; c.fillRect(-120, -170, 240, 86); c.restore();
    line(c, [[-120, -84], [120, -84]], 5); ell(c, 0, -150, 22, 8, WALL2, 4); // hang hole
    if (o.face !== 'none') { const lk = o.look || [0, 0], f = o.face || 'look', w = (f === 'wink' && t % 1 > -1); pEye(c, -48, -126, 26, f === 'wink' ? 'look' : f, lk, t); if (f === 'wink') { ell(c, 48, -126, 26, 26, BAND2, 5); c.beginPath(); c.arc(48, -128, 18, 0.1 * Math.PI, 0.9 * Math.PI); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); } else pEye(c, 48, -126, 26, f, lk, t); }
    // contents
    if (o.content === 'scissors') scissors(c, 0, 50, 0.85, 0.5); else if (o.content !== 'none') headphones(c, 0, 20, 0.95);
    // the clear bubble (lid swings up when opened)
    const op = o.open || 0;
    c.save(); if (op > 0) { c.translate(0, -70); c.transform(1, 0, 0, Math.cos(op * 2.2), 0, 0); c.translate(0, 70); }
    c.beginPath(); c.roundRect(-96 + wob, -70, 192, 220, 34); c.fillStyle = PLAST; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke();
    line(c, [[-70, -50], [-78, 60]], 9, 'rgba(255,255,255,0.85)'); line(c, [[-60, 80], [-62, 110]], 9, 'rgba(255,255,255,0.75)'); line(c, [[70, -48], [62, -30]], 7, 'rgba(255,255,255,0.7)');
    c.restore();
    txt(c, o.content === 'scissors' ? 'SNIP' : 'SOUND+', -30, 160, 24, BAND2);
    // the tiny pull tab, bottom-right corner (always there: the answer was there all along)
    const pl = o.peel || 0;
    poly(c, [[88, 170], [120, 138], [120, 170]], TAB, 4);
    if (pl > 0) { line(c, [[120, 170], [120, 170 - 340 * pl]], 8, CARD); line(c, [[120, 170], [104 - 20 * pl, 170 - 300 * pl]], 6); }
    c.restore();
  }
  // which way its eyes look (towards Zed's head)
  const lookAt = (px, py, tx, ty) => { const dx = tx - px, dy = ty - py, d = Math.hypot(dx, dy) + 1e-6; return [dx / d, dy / d]; };

  // ---------------- Zed's state over time ----------------
  const P = (name, tt, extra) => Object.assign(Z.pose(name, tt), { pocketL: 0, pocketR: 0 }, extra || {});
  const holdHands = (sx, s = 1, dy = 0) => { const hw = 120 * s * (1 + sx) + 4; return { hL: [-hw, -(PH - HIP) + dy], hR: [hw, -(PH - HIP) + dy] }; };
  function tugSx(t) { if (t < T.snap) return lerp(0.35, 0.95, eio(win(t, T.tug[0], T.snap))) + Math.sin(t * 22) * 0.03; if (t >= T.retug[0]) return lerp(0, 0.42, eio(win(t, T.retug[0], T.retug[1]))) + Math.sin(t * 22) * 0.03 * win(t, T.retug[0], T.retug[0] + 0.3); return 0; }
  const STRAIN = { eyes: 'squint', brows: [-0.6, -0.6, -4, -4], mouth: 'grit', extras: ['vein', 'sweat'] };
  // returns { x, y, p, pack: {x, y, s, o} | null, extra packs... }
  function state(t) {
    const st = (x, extra) => ({ x, y: FY, p: P('idle', t, extra) });
    const pk = (x, y, s, o) => ({ x, y, s, o });
    // the tug (frame 0) and the loop
    if (t < T.snap || t >= T.regrab) {
      const loop = t >= T.regrab, sx = tugSx(t), s = loop ? 0.62 : 0.72;
      const grab = loop && t < T.retug[0];
      const z = st(ZX, Object.assign({ face: grab ? 'determined' : (loop ? STRAIN : (t < 1.4 ? STRAIN : STRAIN)), look: [0, 6], lean: -0.02 }, holdHands(sx, s, grab ? 20 : 0)));
      z.hold = 1; z.pack = pk(ZX, FY - PH - (grab ? 20 : 0), s, { sx, face: loop ? (t > 42 ? 'smug' : 'look') : t > T.eyes ? 'sly' : 'shut', look: [0, -1] });
      return z;
    }
    // SNAP: the pack flies back into his face, sticks, slides off
    if (t < T.slide[1] + 0.1) {
      const hit = t >= T.smack, u = win(t, T.snap, T.smack);
      const z = st(ZX - (hit ? 10 * dec(t, T.smack, 5) : 0), { face: hit ? { eyes: 'dot', brows: [0, 0, 0, 0], mouth: 'flat' } : 'shocked', look: [0, 0], lean: hit ? -0.08 * dec(t, T.smack, 3) : 0, hL: [-90, -110], hR: [90, -110] });
      z.faceStick = { u: hit ? 1 : eout(u), slide: win(t, ...T.slide) };
      return z;
    }
    if (t < T.bite[0]) return st(ZX, { face: t > T.twitch ? { eyes: 'glare', brows: [-0.6, 0.2, -4, 8], mouth: 'grit', extras: ['vein'] } : { eyes: 'half', brows: [0, 0, -2, -2], mouth: 'flat' }, look: [0, 4], armL: [-0.15, -0.1], armR: [0.15, 0.1] });
    // BITE: corner in his teeth, tugging with his head; then his head buzzes
    if (t < T.buzz[1]) {
      const buzz = t > T.buzz[0], jit = buzz ? Math.sin(t * 90) * 10 * (1 - win(t, ...T.buzz)) : 0;
      const z = st(ZX + jit, { face: buzz ? { eyes: 'spiral', brows: [0.2, 0.2, 6, 6], mouth: 'wavy' } : { eyes: 'squint', brows: [-0.6, -0.6, -4, -4], mouth: 'grit', extras: ['sweat'] }, look: [10, 0], headTilt: buzz ? Math.sin(t * 70) * 0.12 : -0.25 + Math.sin(t * 9) * 0.06, hL: [40, -360], hR: [150, -330] });
      z.pack = pk(ZX + 140 + jit, FY - 590, 0.6, { face: buzz ? 'happy' : 'sly', look: [-1, -0.2], rot: buzz ? 0.1 : -0.35 + Math.sin(t * 9) * 0.05 });
      return z;
    }
    // STOMP: pack on the floor, he backs off, runs, jumps on it; it launches him; ceiling; sofa
    if (t < T.wedge[0] - 0.2) {
      const PX = 560;
      const fl = pk(PX, FY - 100, 0.6, { face: t < T.stomp ? 'look' : t < T.sofa ? 'wide' : 'smug', look: [1, -0.4], sq: t > T.stomp - 0.05 && t < T.launch[0] + 0.1 ? 0.35 * Math.sin(win(t, T.stomp - 0.05, T.launch[0] + 0.1) * Math.PI) : 0.05 * dec(t, T.launch[0] + 0.1, 3) * Math.sin(t * 40) });
      let z;
      if (t < T.put) { const u = eio(win(t, 8.5, T.put)); z = { x: 680, y: FY, p: Z.blend(P('idle', t, { face: 'determined' }), P('crouch', t, { face: 'determined' }), Math.sin(u * Math.PI)) }; }
      else if (t < T.back[1]) z = { x: lerp(680, 860, eio(win(t, ...T.back))), y: FY, p: P('walk', t, { face: 'determined', flip: 1, view: 'side' }) };
      else if (t < T.run[1]) z = { x: lerp(860, 640, win(t, ...T.run)), y: FY, p: P('run', t, { flip: -1, face: 'determined' }) };
      else if (t < T.stomp) { const u = win(t, T.run[1], T.stomp); z = { x: lerp(640, PX, u), y: FY - 40, p: P('jump', t, { air: Math.sin(u * Math.PI) * 140 + 40, face: 'excited', flip: -1 }) }; }
      else if (t < T.launch[0]) z = { x: PX, y: FY - 60, p: P('idle', t, { squash: 0.75, face: 'shocked', look: [0, 10] }) };
      else if (t < T.ceil + 0.15) { const u = win(t, T.launch[0], T.ceil); z = { x: PX, y: FY, p: P('jump', t, { air: lerp(40, 1700, ein(u) * 0.3 + u * 0.7), squash: 1.25, face: 'scream' }) }; }
      else if (t < T.sofa) { const u = win(t, T.ceil + 0.15, T.sofa); z = { x: lerp(PX + 80, SOX + 200, u), y: FY, p: P('fall', t, { air: lerp(1500, 40, ein(u)), face: { eyes: 'spiral', brows: [0, 0, 4, 4], mouth: 'o' } }) }; }
      else { const b = dec(t, T.sofa, 4) * Math.abs(Math.sin((t - T.sofa) * 14)) * 30; z = { x: SOX + 200, y: FY - 205 - b, p: P('sitChair', t, { view: 'front', face: { eyes: 'spiral', brows: [0.2, 0.2, 6, 6], mouth: 'wavy' }, extras: ['stars'], legL: [-0.35, 0.1], legR: [0.35, -0.1], armL: [-0.5, 0.2], armR: [0.5, -0.2] }) }; }
      z.floorPack = fl; return z;
    }
    // DOOR: he wedges the pack in the doorway, slams; the door bounces back and flattens him onto its face
    if (t < T.flat[1] + 0.1) {
      const dp = { x: DX0 + DW - 40, y: FY - 70, s: 0.42, o: { face: t < T.slam[1] ? 'sly' : 'smug', look: [1, -0.3], rot: -0.2 } };
      let z, th;
      if (t < T.wedge[1]) { const u = eio(win(t, T.wedge[0], T.wedge[1] - 0.2)); th = 1.25; z = { x: 420, y: FY, p: Z.blend(P('idle', t, { face: 'smirk' }), P('crouch', t, { face: 'smirk', flip: -1 }), Math.sin(u * Math.PI)) }; }
      else if (t < T.slam[0]) { th = 1.25; z = st(440, { face: 'smug', look: [-10, 0], hL: [-130, -260], extras: [] }); }
      else if (t < T.slam[1]) { const u = ein(win(t, ...T.slam)); th = lerp(1.25, 0.12, u); z = { x: lerp(440, 380, u), y: FY, p: P('push', t, { flip: -1, face: 'determined' }) }; }
      else if (t < T.rebound[1]) { th = lerp(0.12, 1.12, eout(win(t, ...T.rebound))); z = null; }
      else if (t < T.flat[0]) { th = 1.12 + Math.sin((t - T.rebound[1]) * 30) * 0.05 * dec(t, T.rebound[1], 5); z = null; }
      else { const u = eio(win(t, T.flat[0], T.peel)); th = lerp(1.12, 0, u); z = null; }
      const flat = t > T.rebound[0] + 0.05 && t < T.peel;
      const peel = t >= T.peel ? win(t, T.peel, T.flat[1]) : 0;
      const zz = z || (peel > 0 ? { x: DX0 + DW / 2 + 90 * peel, y: FY, p: P('idle', t, { squash: lerp(0.55, 1, eout(peel)), face: { eyes: 'spiral', brows: [0, 0, 4, 4], mouth: 'wavy' } }) } : { hidden: 1 });
      zz.door = { th, flat }; zz.doorPack = dp; return zz;
    }
    if (t < T.ball) return { hidden: 1, floorPack2: 1 };
    // BOWLING BALL: hero lift, drop, it bounces off the pack straight back; he catches it, sits; it rolls away
    if (t < T.idea) {
      const fp = { x: 800, y: FY - 70, s: 0.42, o: { face: t < T.hit ? 'worried' : t < T.roll[0] ? 'wide' : 'smug', look: [-1, -1], sq: t > T.hit - 0.03 && t < T.hit + 0.2 ? 0.45 * Math.sin(win(t, T.hit - 0.03, T.hit + 0.2) * Math.PI) : 0 } };
      let z, ball = null;
      if (t < T.drop + 0.05) { z = st(ZX, { face: t > T.sting ? { eyes: 'glare', brows: [-0.6, -0.6, -6, -6], mouth: 'grin' } : 'determined', look: [10, 10], hL: [-60, -320 + Math.sin(t * 5) * 6], hR: [60, -320 + Math.sin(t * 5) * 6], squash: 0.97 + Math.sin(t * 6) * 0.01 }); ball = [ZX, FY - 640 + Math.sin(t * 5) * 6]; }
      else if (t < T.hit) { const u = ein(win(t, T.drop + 0.05, T.hit)); z = st(ZX, { face: 'excited', look: [12, 14], hL: [-40, -300], hR: [40, -300] }); ball = [lerp(ZX + 60, 800, u), lerp(FY - 700, FY - 210, u)]; }
      else if (t < T.catch) { const u = win(t, T.hit, T.catch); z = st(ZX, { face: 'shocked', look: [8, -10], hL: [-60, -360], hR: [60, -360] }); ball = [lerp(800, ZX, u), lerp(FY - 210, FY - 610, u) - Math.sin(u * Math.PI) * 260]; }
      else if (t < T.sit) { z = st(ZX, { face: 'pain', squash: 0.85, hL: [-60, -300], hR: [60, -300] }); ball = [ZX, FY - 560]; }
      else { const b = dec(t, T.sit, 6) * Math.abs(Math.sin((t - T.sit) * 18)) * 16; const ru = win(t, ...T.roll);
        z = { x: ZX - 40, y: FY - 60 - b, p: P('sitFloor', t, { view: 'front', legL: [-1.3, 0.3], legR: [1.3, -0.3], armL: [-0.6, 0], armR: [0.6, 0], face: t > T.strike ? (t > T.blink && t < T.blink + 0.1 ? { eyes: 'closed', brows: [0, 0, 0, 0], mouth: 'flat' } : { eyes: 'dot', brows: [0, 0, 2, 2], mouth: 'flat' }) : t > T.roll[0] ? 'confused' : 'dizzy', look: t > T.roll[0] ? [14, 0] : [0, 0] }) };
        ball = ru < 1 ? [lerp(ZX - 40, 1500, ein(ru) * 0.5 + ru * 0.5), FY - 130 + 70 * eout(win(t, T.roll[0], T.roll[0] + 0.2))] : null; }
      z.ball = ball; z.floorPack = fp; return z;
    }
    // IDEA -> the drawer -> the scissors (in their own blister pack) -> scream
    if (t < T.clack[0] - 0.3) {
      const scPack = { x: ZX, y: FY - PH, s: 0.62, o: { content: 'scissors', face: t > 25.2 ? 'smug' : 'look', look: [0, -1] } };
      const op = { x: 800, y: FY - 70, s: 0.42, o: { face: 'smug', look: [-1, -0.6] } };
      if (t < 21.9) return Object.assign({ x: ZX - 40, y: FY - 60, p: P('sitFloor', t, { view: 'front', legL: [-1.3, 0.3], legR: [1.3, -0.3], armL: [-0.6, 0], armR: [-2.6, 0.2], face: { eyes: 'wide', brows: [0.4, 0.4, 14, 14], mouth: 'o' }, extras: t > T.idea ? ['!'] : [] }) }, { floorPack: op });
      if (t < 24.0) { const u = eout(win(t, T.drawer - 0.15, T.drawer + 0.1)); return Object.assign(st(SBX + SBW + 70, { face: t > T.drawer ? 'excited' : 'determined', flip: -1, look: [-14, 6], hR: [lerp(-120, -170, u), -200], hL: [-80, -150] }), { drawer: u, floorPack: op }); }
      if (t < T.dblink + 0.4 || t >= 25.2) {
        const mg = t > T.mega && t < 27.2, k = win(t, T.mega, T.mega + 0.15);
        const z = st(ZX, mg ? { face: 'mega', headSY: lerp(1, 2.1, eout(k)), ...holdHands(0, 0.62, 90) } : { face: t > T.dblink && t < T.dblink + 0.1 ? { eyes: 'closed', brows: [0, 0, 0, 0], mouth: 'flat' } : { eyes: 'dot', brows: [0, 0, 0, 0], mouth: 'flat' }, ...holdHands(0, 0.62) });
        z.hold = 1; z.pack = mg ? Object.assign({}, scPack, { y: FY - PH + 90 + Math.sin(t * 40) * 6 }) : scPack; z.drawer = 1; z.floorPack = op; return z;
      }
    }
    // CYMBALS: he bangs the two packs together; they fly off, ricochet round the room, land back in his hands
    if (t < T.tab - 0.3) {
      const op = (o) => ({ face: 'smug', look: [0, -1], ...o });
      if (t < T.slip) { const ph = (t - 28.35) / 0.4, sep = 60 + 150 * Math.abs(Math.cos(ph * Math.PI)); const hit = T.clack.some((c) => Math.abs(t - c) < 0.06);
        const z = st(ZX, { face: { eyes: 'glare', brows: [-0.6, -0.6, -6, -6], mouth: 'grit', extras: ['vein'] }, look: [0, 4], hL: [-sep - 70, -190], hR: [sep + 70, -190] });
        z.packs = [{ x: ZX - sep, y: FY - 440, s: 0.6, o: op({ face: hit ? 'shut' : 'smug', rot: 0.1 }) }, { x: ZX + sep, y: FY - 440, s: 0.6, o: op({ content: 'scissors', face: hit ? 'shut' : 'smug', rot: -0.1 }) }]; z.drawer = 1; return z; }
      if (t < T.land) { const u = win(t, ...T.fly); const a = [[ZX - 60, FY - 440], [120, 300], [1000, 120], [300, 900], [ZX - 4, FY - 440]], b = [[ZX + 60, FY - 440], [1020, 500], [80, 200], [900, 1000], [ZX + 4, FY - 400]];
        const at = (pts) => { const k = u * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(k)), f = k - i; return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f) - Math.sin(f * Math.PI) * 60]; };
        const pa = at(a), pb = at(b);
        const z = st(ZX, { face: 'scared', look: [Math.sin(t * 8) * 14, -10], hL: [-90, -180], hR: [90, -180] });
        z.packs = [{ x: pa[0], y: pa[1], s: 0.6, o: op({ face: 'wide', rot: u * 14 }) }, { x: pb[0], y: pb[1], s: 0.6, o: op({ content: 'scissors', face: 'wide', rot: -u * 12 }) }]; z.drawer = 1; z.lamp = u; return z; }
      const sl = t > T.sigh - 0.2;
      const z = { x: ZX, y: FY - 60, p: P('sitFloor', t, { view: 'front', legL: [-1.3, 0.3], legR: [1.3, -0.3], hL: [-70, 40], hR: [70, 40], face: sl ? { eyes: 'half', brows: [0.4, 0.4, 2, 2], mouth: 'sad' } : 'dizzy', lean: sl ? 0.12 : 0 }) };
      z.packs = [{ x: ZX + 4, y: FY - 120, s: 0.5, o: op({ face: 'smug', look: [0, -1] }) }, { x: ZX - 4, y: FY - 135, s: 0.5, o: op({ content: 'scissors', face: 'smug', look: [0, -1] }) }]; z.drawer = 1; return z;
    }
    // THE TAB: he notices it, pulls, it unzips; victory with the headphones (still in a small pack)
    if (t < T.cheer[0]) {
      const sm = t > T.smirk + 0.3, pl = win(t, ...T.zip), op = win(t, ...T.lid);
      const z = st(ZX, { face: t > T.zip[0] ? (op > 0 ? 'joy' : 'excited') : sm ? 'smirk' : { eyes: 'half', brows: [0, 0, 0, 0], mouth: 'flat' }, look: sm ? [10, 10] : [0, 4], ...holdHands(0, 0.62, 0), hR: t > T.zip[0] ? [100, -80 - 300 * pl] : holdHands(0, 0.62, 0).hR });
      z.hold = 1; z.pack = { x: ZX, y: FY - PH, s: 0.62, o: { face: t > T.zip[0] ? 'shut' : t > T.tab ? 'dart' : 'smug', look: [0.6, 0.6], peel: pl, open: op } };
      z.floorScissors = 1; z.drawer = 1; return z;
    }
    if (t < T.ting) { const u = win(t, ...T.cheer); const hop = Math.abs(Math.sin(u * Math.PI * 3)) * 40;
      const z = { x: ZX, y: FY, p: P('celebrate', t, { face: 'joy', extras: ['sparkle'], air: hop, hL: [-62, -330], hR: [62, -330] }) };
      z.hold = 1; z.mini = { x: ZX, y: FY - 650 - hop, s: 0.45 }; z.floorScissors = 1; z.floorOpen = 1; z.drawer = 1; return z; }
    // the nested pack: freeze, twitch, look round, wail
    if (t < T.regrab) {
      let z;
      if (t < T.look3) z = st(ZX, { face: { eyes: t > T.twitch2 && (t * 20 | 0) % 2 ? 'squint' : 'dot', brows: [0, 0, 0, 0], mouth: t < T.freeze ? 'smile' : 'flat' }, look: [0, -6], ...holdHands(0, 0.45, 0) });
      else if (t < T.wail) z = st(ZX, { face: { eyes: 'dot', brows: [0, 0, 0, 0], mouth: 'flat' }, look: t < T.cam ? [Math.sin((t - T.look3) * 6) * 14, 8] : [0, 0], ...holdHands(0, 0.45, 0) });
      else z = { x: ZX, y: FY, p: P('cry', t, { face: { eyes: 'cry', brows: [-0.6, -0.6, 10, 10], mouth: 'wail', extras: ['tears'] }, squash: 0.94 }) };
      if (t < T.wail) { z.hold = 1; z.pack = { x: ZX, y: FY - PH, s: 0.45, o: { face: t < T.freeze ? 'look' : 'smug', look: [0, -1] } }; }
      else z.pack = { x: ZX + 170, y: FY - 70, s: 0.42, o: { face: 'smug', look: [-1, -1] } };
      z.floorScissors = 1; z.floorOpen = 1; z.drawer = 1; return z;
    }
    return { hidden: 1 };
  }

  // ---------------- the world, drawn in world px ----------------
  function ballD(c, x, y, s = 1) { ell(c, x, y, 70 * s, 70 * s, BALL, 7); ell(c, x - 18 * s, y - 24 * s, 9 * s, 11 * s, '#2a2450', 0); ell(c, x + 10 * s, y - 30 * s, 9 * s, 11 * s, '#2a2450', 0); ell(c, x - 2 * s, y - 2 * s, 10 * s, 12 * s, '#2a2450', 0); c.save(); c.globalAlpha = 0.35; ell(c, x + 26 * s, y - 30 * s, 16 * s, 10 * s, '#fff', 0, -0.6); c.restore(); }
  function world(c, t) {
    room(c, t);
    const z = state(t);
    const th = z.door ? z.door.th : 0;
    doorway(c, t, th);
    sideboard(c, t, z.drawer || 0);
    sofa(c, t);
    // floor props
    if (z.floorScissors) pack(c, 860, FY - 60, 0.38, { content: 'scissors', face: 'smug', look: [-1, -1], rot: 1.35 }, t);
    if (z.floorOpen) pack(c, 380, FY - 50, 0.4, { face: 'shut', open: 1, peel: 1, content: 'none', rot: -1.4 }, t);
    if (z.floorPack) { F.contactShadow(c, z.floorPack.x, FY + 6, 80, 0, 0.2); pack(c, z.floorPack.x, z.floorPack.y, z.floorPack.s, z.floorPack.o, t); }
    if (z.doorPack) { const dp = z.doorPack; pack(c, dp.x, dp.y, dp.s, dp.o, t); }
    if (z.door) {
      const flatZed = z.door.flat ? (Pf, w, k) => { // Zed pressed flat on the door's face like a poster
        const m = Pf(0.5, 0.62); c.save(); c.translate(m[0], m[1]); c.scale(Math.max(0.05, w / DW) * 1.25, 0.95);
        Z.draw(c, 0, 380, 1, P('idle', t, { armL: [-1.3, 0], armR: [1.3, 0], legL: [-0.35, 0], legR: [0.35, 0], face: { eyes: 'x', brows: [0, 0, 0, 0], mouth: 'wavy' } }), t); c.restore(); } : null;
      doorPanel(c, t, th, flatZed);
    }
    if (!z.hidden) {
      const p = z.p; p.light = -0.3; p.rim = 'rgba(255,240,210,0.5)';
      if (!(z.p && p.anchor === 'hip')) F.contactShadow(c, z.x, FY + 4, 90, p.air || 0, 0.22);
      const r0 = Z.draw(c, z.x, z.y, 1, p, t);
      if (z.pack) pack(c, z.pack.x, z.pack.y, z.pack.s, z.pack.o, t);
      if (z.mini) pack(c, z.mini.x, z.mini.y, z.mini.s, { face: 'look', look: [0, 1] }, t);
      if (z.hold) { const inv = c.getTransform().inverse(); for (const h of r0.hands) { const q = new DOMPoint(h.x, h.y).matrixTransform(inv); ell(c, q.x, q.y, 13, 13, '#ffffff', 5); } }
      if (z.packs) for (const q of z.packs) pack(c, q.x, q.y, q.s, q.o, t);
      if (z.faceStick) { const inv = c.getTransform().inverse(), hd = new DOMPoint(r0.head.x, r0.head.y).matrixTransform(inv);
        const fs = z.faceStick, sy = hd.y + 20 + 260 * eio(fs.slide), sx0 = lerp(ZX, hd.x, fs.u), y0 = lerp(FY - PH, sy, fs.u);
        if (fs.slide < 1) pack(c, sx0, y0, lerp(0.72, 0.8, fs.u), { face: fs.u >= 1 ? 'happy' : 'sly', look: [0, -1], sq: fs.u >= 1 ? 0.1 * dec(t, T.smack, 8) : 0 }, t);
        else pack(c, ZX + 30, FY - 70, 0.42, { face: 'smug', look: [-1, -1], rot: 0.15 }, t); }
      if (z.ball) ballD(c, z.ball[0], z.ball[1]);
            if (z.p && z.p.packHere) pack(c, ZX, FY - PH - 30, 0.72, { face: 'smug', look: [0, -1] }, t);
    } else if (z.floorPack2) pack(c, DX0 + DW - 40, FY - 70, 0.42, { face: 'smug', look: [1, -0.3], rot: -0.2 }, t);
    if (z.ball && z.hidden) ballD(c, z.ball[0], z.ball[1]);
    // plaster dust from the ceiling bump
    if (t > T.ceil && t < T.ceil + 1.2) { const k = win(t, T.ceil, T.ceil + 1.2); c.save(); c.globalAlpha = 1 - k; for (let i = 0; i < 9; i++) ell(c, 520 + hsh(i, 2) * 140, -20 + k * k * 900 * (0.5 + hsh(i, 3)), 8, 8, '#f6f3ea', 3); c.restore(); }
    // impact puffs
    for (const [a, x, y] of [[T.sit, ZX - 40, FY - 10], [T.sofa, SOX + 200, FY - 180]]) if (t > a && t < a + 0.9) { const k = win(t, a, a + 0.9); c.save(); c.globalAlpha = 1 - k * k; for (let i = 0; i < 4; i++) { const sd = i < 2 ? -1 : 1, q = i % 2; ell(c, x + sd * (110 + q * 60 + k * 120), y - q * 30 - k * 50, (34 - q * 8) * (1 + k * 0.5), (26 - q * 6) * (1 + k * 0.5), '#fbf6ec', 4); } c.restore(); }
  }

  // ---------------- camera ----------------
  const shakeAt = (t, th, k = 12, d = 0.3) => (t >= th && t < th + d ? Math.sin((t - th) * 90) * k * (1 - (t - th) / d) : 0);
  function cam(c, fx, fy, z, roll, t, sh = 0) { const hx = F.noise(t * 0.7, 1) * 5, hy = F.noise(t * 0.6, 2) * 5; c.translate(W / 2, HH / 2); c.rotate(roll + F.noise(t * 0.5, 3) * 0.004); c.scale(z, z); c.translate(-(fx + hx + sh), -(fy + hy + sh * 0.6)); }
  const HITS = [[T.smack, 14, 0.3], [T.stomp, 10, 0.25], [T.ceil, 22, 0.4], [T.sofa, 12, 0.3], [T.slam[1], 22, 0.4], [T.rebound[1], 14, 0.3], [T.hit, 12, 0.25], [T.sit, 16, 0.35], [T.mega, 10, 0.3], ...T.clack.map((c) => [c, 8, 0.2]), [T.land, 8, 0.25]];
  const hitShake = (t) => HITS.reduce((a, [h, k, d]) => a + shakeAt(t, h, k, d), 0);
  // shot: [start, fx0, fy0, z0, fx1, fy1, z1, roll]
  const SH = [
    [0.0, 640, 1160, 1.8, 640, 1150, 1.88, 0],          // 1 WIDE frame 0: tugging the pack, it stretches like taffy
    [1.4, 640, 990, 2.6, 640, 985, 2.8, 0.03],           // 2 CU strain face (fg blur)
    'eyes',                                               // 3 MACRO: the pack's eyes open. sly
    [2.9, 640, 1020, 1.9, 640, 1015, 2.0, 0],            // 4 MED: SNAP, it slaps onto his face
    [3.6, 640, 960, 2.9, 640, 960, 3.0, 0],              // 5 CU: pack stuck on his face slides down: deadpan
    [4.6, 650, 970, 3.4, 650, 965, 3.7, -0.12],          // 6 DUTCH ECU: eye twitch
    [5.4, 700, 990, 2.0, 710, 985, 2.1, 0.03],           // 7 MED: he bites the corner and tugs with his head
    'teeth',                                              // 8 MACRO: teeth slipping on plastic
    [7.5, 700, 980, 2.3, 700, 975, 2.45, 0],             // 9 CU 2-shot: his head buzzes, the pack is amused
    [8.6, 680, 1150, 1.3, 680, 1150, 1.34, 0],           // 10 WIDE: pack on the floor, he backs off and runs
    'stomp',                                              // 11 FLOOR LEVEL: his sneaker comes down on it
    [10.4, 640, 760, 0.95, 680, 820, 1.0, 0],            // 12 WIDE tall: it launches him through the roof... thud, onto the sofa
    [12.0, 1030, 1080, 2.3, 1030, 1075, 2.45, 0.04],     // 13 CU on the sofa: dizzy
    [12.8, 330, 1150, 1.5, 320, 1150, 1.56, 0],          // 14 MED doorway: he wedges the pack in the door
    [14.0, 360, 1150, 1.25, 360, 1150, 1.3, 0],          // 15 WIDE: slam... the door bounces back
    [15.0, 230, 1080, 1.55, 230, 1075, 1.62, 0],         // 16 MED: the door swings shut: he is flat on it, peels off
    'wink',                                               // 17 MACRO floor: the pack winks
    [16.6, 640, 1120, 1.45, 640, 1110, 1.55, 0.06],       // 18 LOW HERO: bowling ball overhead, evil grin
    'balllens',                                           // 19 PACK POV: the ball falls at the lens
    [18.4, 700, 1150, 1.3, 700, 1150, 1.34, 0],          // 20 WIDE: it bounces straight back, he catches it, sits; it rolls away
    [19.8, 600, 1290, 2.3, 600, 1290, 2.4, 0],           // 21 CU: looks off right... offscreen STRIKE. blink
    [21.1, 600, 1250, 2.6, 600, 1245, 2.9, -0.04],       // 22 CU: idea! (fg blur)
    [21.9, 560, 1150, 1.6, 560, 1145, 1.68, 0],          // 23 MED sideboard: yanks the drawer open
    'glow',                                               // 24 MACRO drawer: scissors glowing
    'reveal',                                             // 25 MACRO: the scissors are in a blister pack too
    [25.2, 640, 970, 2.8, 640, 965, 2.95, 0],            // 26 CU deadpan blink
    [26.0, 640, 1060, 1.8, 640, 1060, 1.9, 0],           // 27 MED: delayed stretch scream
    'overhead',                                           // 28 OVERHEAD: him between two smug packs
    [28.4, 620, 1020, 1.3, 630, 1020, 1.36, 0],          // 29 WIDE: cymbals... they fly round the room, land back in his hands
    [31.0, 640, 1260, 2.4, 640, 1255, 2.5, 0],           // 30 CU: slumped, sigh
    'tab',                                                // 31 MACRO: the tiny PULL tab; the pack's eyes dart
    [32.7, 640, 980, 3.0, 640, 975, 3.2, 0],             // 32 CU: his eyes slide down, slow smirk (fg blur)
    [33.4, 650, 1040, 1.9, 650, 1040, 2.0, 0],           // 33 MED: pull... zzzip, it opens
    [34.6, 640, 1000, 1.25, 640, 990, 1.3, 0],           // 34 WIDE: victory!
    'nested',                                             // 35 MACRO: ...inside another pack. TING
    [37.3, 640, 920, 2.9, 640, 915, 3.05, 0],            // 36 CU: smile freezes, twitch
    [38.2, 660, 1150, 1.65, 660, 1150, 1.72, 0],          // 37 MED: looks at all of them... then at us
    [39.4, 640, 1050, 2.0, 640, 1040, 2.15, -0.05],      // 38 MED low: wail with tears
    [40.5, 640, 1170, 1.95, 640, 1160, 2.05, 0],         // 39 WIDE = frame 0 (loop): grabs the new pack and tugs
  ];
  const STARTS = { eyes: 2.2, teeth: 6.5, stomp: 9.9, wink: 15.9, balllens: 17.8, glow: 23.0, reveal: 24.0, overhead: 27.2, tab: 31.9, nested: 36.3 };
  const CUT = SH.map((s) => (typeof s === 'string' ? STARTS[s] : s[0])); CUT.push(DURATION);

  // ---------------- inserts ----------------
  function mitt(c, x, y, r, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); ell(c, 0, 0, r, r * 0.9, '#ffffff', 8); ell(c, r * 0.75, -r * 0.4, r * 0.38, r * 0.3, '#ffffff', 7, 0.6); c.restore(); }
  function sleeve(c, x0, y0, x1, y1, w) { line(c, [[x0, y0], [x1, y1]], w + 16); line(c, [[x0, y0], [x1, y1]], w, '#ffffff'); }
  const bg = (c, col) => { c.fillStyle = col; c.fillRect(0, 0, W, HH); };
  function insertEyes(c, t) { bg(c, WALL); F.dof(c, 8, (cc) => { rect(cc, 560, 300, 260, 420, '#cfe3ef', 0, 8); });
    const o = win(t, T.eyes - 0.05, T.eyes + 0.12); c.save(); c.translate(540, 1300); c.scale(4.2, 4.2); c.translate(0, 40);
    pack(c, 0, 0, 1, { sx: tugSx(t) * 0.4, face: o < 1 ? 'shut' : 'sly', look: [0.4, 0.2] }, t); c.restore();
    mitt(c, -30, 1500, 160, 0.3); mitt(c, 1110, 1500, 160, -0.3); }
  function insertTeeth(c, t) { bg(c, WALL); const sl = Math.max(dec(t, T.slip1, 8), dec(t, T.slip2, 8));
    c.save(); c.translate(380, 1100); c.rotate(-0.3); c.scale(3.2, 3.2); pack(c, 0, 0, 1, { face: 'sly', look: [-1, 0] }, t); c.restore();
    // giant lower face: teeth gripping the corner, slipping
    const jx = 830 + sl * 40 * Math.sin(t * 60), jy = 1000; ell(c, jx + 120, jy, 420, 460, '#ffffff', 10);
    ell(c, jx - 40, jy - 300, 30, 36, INK, 0); line(c, [[jx - 90, jy - 370], [jx + 10, jy - 350]], 10); rect(c, jx - 260 - sl * 60, jy - 70, 300, 150, '#5a1f24', 9, 60);
    for (let i = 0; i < 4; i++) { rect(c, jx - 240 + i * 66 - sl * 60, jy - 70, 56, 52, '#fff', 6, 8); rect(c, jx - 240 + i * 66 - sl * 60, jy + 28, 56, 52, '#fff', 6, 8); }
    if (sl > 0.3) { c.save(); c.globalAlpha = sl; line(c, [[jx - 330, jy - 120], [jx - 400, jy - 170]], 8); line(c, [[jx - 330, jy + 120], [jx - 400, jy + 170]], 8); c.restore(); } }
  function insertStomp(c, t) { bg(c, WALL); c.fillStyle = FLOOR; c.fillRect(0, 1250, W, 700); line(c, [[0, 1250], [W, 1250]], 8);
    F.dof(c, 10, (cc) => { rect(cc, 700, 700, 380, 420, SOFA2, 0, 30); });
    const u = ein(win(t, 9.9, T.stomp)), sq = t > T.stomp ? 0.4 * dec(t, T.stomp, 5) : 0;
    c.save(); c.translate(540, 1180); c.scale(3, 3); pack(c, 0, 0, 1, { face: t > T.stomp ? 'wide' : 'worried', look: [0, -1], sq }, t); c.restore();
    // his sneaker from above
    const sy = lerp(-300, 760, u); c.save(); c.translate(560, sy); c.scale(4, 4); line(c, [[0, -200], [0, -30]], 22); line(c, [[0, -200], [0, -30]], 12, '#fff');
    poly(c, [[-40, -30], [50, -30], [60, 0], [-46, 6]], '#fff', 6); line(c, [[-46, 0], [60, -4]], 4); c.restore();
    if (u > 0.2 && u < 1) F.zoomLines(c, 540, 1100, t, { n: 18, color: 'rgba(255,255,255,0.5)' }); }
  function insertWink(c, t) { bg(c, FLOOR); for (let k = 0; k < 7; k++) line(c, [[0, 300 + k * 260], [W, 320 + k * 260]], 5, FLOOR2);
    F.dof(c, 10, (cc) => rect(cc, -100, 200, 420, 1500, DOORC, 0));
    c.save(); c.translate(560, 1050); c.rotate(-0.12); c.scale(3.4, 3.4); pack(c, 0, 0, 1, { face: t > T.wink && t < T.wink + 0.35 ? 'wink' : 'smug', look: [0.6, -0.8] }, t); c.restore(); }
  function insertBallLens(c, t) { bg(c, WALL); const u = win(t, ...[17.8, T.hit]);
    c.save(); c.translate(540, 2050); c.scale(1.2, 1.2); Z.draw(c, 0, 0, 1.6, P('idle', t, { face: { eyes: 'glare', brows: [-0.6, -0.6, -6, -6], mouth: 'grin' }, look: [0, 14], hL: [-60, -320], hR: [60, -320] }), t); c.restore();
    F.zoomLines(c, 540, 960, t, { n: 26, color: 'rgba(255,255,255,0.55)' });
    const s = lerp(1.9, 14, ein(u)); ballD(c, 540, lerp(820, 1000, ein(u)), s);
    F.reticle(c, 540, 960, 520, 520, win(t, 17.8, 18.0), { color: 'rgba(255,255,255,0.9)' }); if (u > 0.85) F.flash(c, W, HH, (u - 0.85) / 0.15 * 0.6, t); }
  function insertGlow(c, t) { bg(c, '#6e4f33'); rect(c, 60, 380, 960, 1160, '#5a3f28', 10, 10);
    F.godRays(c, 540, 1100, -Math.PI / 2, 1600, t, 7, 'rgba(255,240,180,0.22)');
    c.save(); c.translate(540, 1080); c.rotate(0.4); c.scale(3.2, 3.2); scissors(c, 0, 0, 1, 0); c.restore();
    for (let k = 0; k < 6; k++) { const a = t * 2 + k; c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 9 + k); txt(c, '✦', 540 + Math.cos(a) * 360, 1080 + Math.sin(a * 1.3) * 300, 70, '#fff3c4'); c.restore(); }
    const u = eout(win(t, 23.3, 23.9)); sleeve(c, lerp(1300, 820, u), lerp(1900, 1350, u), 1400, 2200, 70); mitt(c, lerp(1300, 820, u), lerp(1900, 1350, u), 120, -0.5); }
  function insertReveal(c, t) { bg(c, WALL); const u = eout(win(t, 24.0, T.reveal));
    c.save(); c.translate(540, lerp(1500, 1040, u)); c.rotate(lerp(0.3, -0.05, u)); c.scale(3.4, 3.4); pack(c, 0, 0, 1, { content: 'scissors', face: t > T.reveal + 0.35 ? 'smug' : 'look', look: [0, 0.4] }, t); c.restore();
    mitt(c, 120, lerp(1900, 1450, u), 140, 0.4); mitt(c, 960, lerp(1900, 1450, u), 140, -0.4);
    F.reticle(c, 540, 1000, 700, 900, win(t, T.reveal, T.reveal + 0.3), { color: 'rgba(255,255,255,0.9)' }); }
  function insertOverhead(c, t) { bg(c, FLOOR); for (let k = 0; k < 12; k++) line(c, [[k * 110 + 20, 0], [k * 110 + 20, HH]], 4, FLOOR2);
    ell(c, 540, 1000, 460, 520, '#d9b8a0', 7); const br = F.noise(t, 2) * 8; c.save(); c.translate(540 + br, 980);
    pack(c, -330, 260, 1.1, { face: 'smug', look: [0.7, -0.3], rot: -0.3 }, t); pack(c, 330, 260, 1.1, { content: 'scissors', face: 'smug', look: [-0.7, -0.3], rot: 0.3 }, t);
    F.contactShadow(c, 0, 0, 260, 0, 0.3); ell(c, 0, 60, 190, 90, '#1d1d22', 8); ell(c, -200, 160, 26, 26, '#fff', 6); ell(c, 200, 160, 26, 26, '#fff', 6);
    Z.head(c, 0, -60, 1.6, { eyes: 'sad', brows: [0.5, 0.5, 8, 8], mouth: 'sad' }, t, {}); c.restore(); }
  function insertTab(c, t) { bg(c, WALL); c.save(); c.translate(370, 760); c.scale(3.2, 3.2); pack(c, 0, 0, 1, { face: t > T.tab ? 'dart' : 'smug', look: [1, 1] }, t); c.restore();
    const k = win(t, T.tab + 0.2, T.tab + 0.5); F.reticle(c, 370 + 106 * 3.2, 760 + 158 * 3.2, 240, 240, k, { color: 'rgba(255,255,255,0.95)' });
    if (t > T.tab + 0.35) { c.save(); c.globalAlpha = k; txt(c, 'PULL', 760, 1120, 70, INK); line(c, [[740, 1145], [722, 1210]], 10); c.restore(); } }
  function insertNested(c, t) { bg(c, '#dfe6ec'); F.godRays(c, 540, 0, Math.PI / 2, 1700, t, 5, 'rgba(255,240,200,0.18)');
    c.save(); c.translate(540, 1020 + Math.sin(t * 3) * 6); c.scale(3.6, 3.6); pack(c, 0, 0, 1, { face: t > T.ting + 0.3 ? 'smug' : 'look', look: [0, 1] }, t); c.restore();
    mitt(c, 90, 1400, 150, 0.5); mitt(c, 990, 1400, 150, -0.5);
    if (t > T.ting && t < T.ting + 0.4) { c.save(); c.globalAlpha = 1 - win(t, T.ting, T.ting + 0.4); for (let k = 0; k < 10; k++) { const a = k * TAU / 10; line(c, [[540 + Math.cos(a) * 560, 1000 + Math.sin(a) * 700], [540 + Math.cos(a) * 640, 1000 + Math.sin(a) * 790]], 10, '#ffffff'); } c.restore(); } }

  // ---------------- frame ----------------
  const badgeStr = 'me vs plastic packaging';
  function badge(c) { c.save(); c.font = '700 54px "Fredoka"'; const w = c.measureText(badgeStr).width + 80; c.shadowColor = 'rgba(0,0,0,.25)'; c.shadowBlur = 14; c.fillStyle = 'rgba(255,255,255,0.96)'; c.beginPath(); c.roundRect(540 - w / 2, 170, w, 92, 46); c.fill(); c.shadowBlur = 0; c.fillStyle = INK; c.textAlign = 'center'; c.fillText(badgeStr, 540, 234); c.restore(); }
  const FG = { 1: 'L', 21: 'R', 31: 'L' };
  const INS = { eyes: insertEyes, teeth: insertTeeth, stomp: insertStomp, wink: insertWink, balllens: insertBallLens, glow: insertGlow, reveal: insertReveal, overhead: insertOverhead, tab: insertTab, nested: insertNested };
  const PUNCH = { 3: [T.smack, 0.25], 11: [T.ceil, 0.15], 14: [T.slam[1], 0.15], 19: [T.sit, 0.15], 26: [T.mega, 0.4], 28: [T.clack[0], 0.06] };
  function frame(ctx, Wc, Hc, t) { ctx.save(); ctx.scale(Wc / W, Hc / HH); let i = 0; while (i < SH.length - 1 && t >= CUT[i + 1]) i++;
    const s = SH[i], u = (t - CUT[i]) / (CUT[i + 1] - CUT[i]);
    if (typeof s === 'string') { ctx.save(); const dz = 1 + 0.05 * u; ctx.translate(540, 960); ctx.scale(dz, dz); ctx.translate(-540, -960); INS[s](ctx, t); ctx.restore(); F.light(ctx, W, HH, 'indoor', t); }
    else { const e = eio(u); ctx.save(); let fx = lerp(s[1], s[4], e), fy = lerp(s[2], s[5], e), z = lerp(s[3], s[6], e);
      if (PUNCH[i]) z += PUNCH[i][1] * eout(win(t, PUNCH[i][0], PUNCH[i][0] + 0.12));
      cam(ctx, fx, fy, z, s[7], t, hitShake(t)); world(ctx, t); ctx.restore();
      if (FG[i] === 'L') F.fgHead(ctx, -60, 1640, 180, t); if (FG[i] === 'R') F.fgHead(ctx, 1130, 1580, 220, t, { color: 'rgba(70,58,44,0.9)' });
      F.light(ctx, W, HH, 'indoor', t); F.grade(ctx, W, HH); }
    for (const ct of [STARTS.stomp, T.launch[0], STARTS.balllens, STARTS.reveal, T.fly[0]]) if (t > ct - 0.05 && t < ct + 0.05) F.flash(ctx, W, HH, (t - ct + 0.05) / 0.1, t);
    badge(ctx); ctx.restore(); }
  function explainer(ctx, Wc, Hc, t) { return frame(ctx, Wc, Hc, Math.min(DURATION - 1e-3, t)); }
  function scoreSound(k) { }
  window.BEATS = SH.map((_, i) => ({ id: 'shot' + (i + 1), s: CUT[i], e: CUT[i + 1] }));
  window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
  window.thumbnail = (ctx, Wc, Hc) => frame(ctx, Wc, Hc, 24.6);
  window.__CUTS = CUT; window.__T = T;
})();
