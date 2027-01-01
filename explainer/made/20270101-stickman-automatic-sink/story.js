// me vs the automatic sink — wordless Zed stickman Short (Zorbly AI), 40.5 s, 9:16.
// Zed (explainer/stickman/zorbly_stick.js) + Film kit, loaded with build.js --pre (cat zorbly_stick.js film.js).
// One continuous world over story time (public restroom: counter, sensor tap with ONE eye, soap dispenser, jet hand
// dryer, a fly), each shot a camera setup on it, plus inserts (the tap's eye, the nozzle POV, Zed's eye, the sensor POV,
// the fly landing, the fly taking off, the cupped hands).
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2, DURATION = 40.5;
  const Z = window.ZStick, F = window.Film;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
  const win = (t, a, b) => clamp((t - a) / (b - a));
  const eio = F.ease.inOut, eout = F.ease.out, ein = F.ease.in;
  const dec = (t, a, d = 6) => (t >= a ? Math.exp(-(t - a) * d) : 0);
  const hsh = (x, y = 0) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  const INK = '#141418'; const LIGHTK = -0.15; const LITE = { shade: 'rgba(200,205,230,0.9)', vig: 0.14, amb: 'rgba(255,240,220,0.03)' };
  const TILE = '#cfdcd6', TILE2 = '#bccbc4', GROUT = 'rgba(90,110,100,0.18)', FLOOR = '#9aa7ae', FLOOR2 = '#8a97a0';
  const STONE = '#eef0ec', STONE2 = '#d6dad4', CAB = '#7e8f98', CAB2 = '#6d7e87', CHROME = '#c9d1d8', CHROME2 = '#9aa6b1';
  const GLASS = '#2b3340', RED = '#ff3b3b', MIRROR = '#d9e8f0', WATER = 'rgba(120,190,235,0.75)', WATERL = 'rgba(210,240,255,0.9)';
  const BOX = '#f4f4f0', BOX2 = '#dedfd8', FOAM = '#fbfdff', FOAM2 = '#dfeaf3';
  const line = (c, pts, lw, col = INK) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  const ell = (c, x, y, rx, ry, fill, lw = 6, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.stroke(); } };
  const rect = (c, x, y, w, h, fill, lw = 6, r = 0) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } };
  const poly = (c, pts, fill, lw = 6) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } };

  // ---------------- timeline (story seconds) ----------------
  const T = {
    eyeLook: 1.55, eyeAway: 1.95, pull: 3.15, gush: 3.25, freeze: 3.7, back: 4.02,
    dance: [[4.55, 4.9], [5.2, 5.45], [5.7, 5.9], [6.08, 6.22]], happy: 6.55, twitch: 7.25,
    march: [7.7, 8.2], reach: 8.3, knock: [8.55, 8.75], peer: 9.05, sly: 9.75, splat: 10.15, blink: 11.25, drip: 11.65,
    back2: [12.0, 12.6], lean: [12.6, 13.4], tick: 14.25, wide: 15.0, sweat: 15.7, lock: 16.25,
    jet: 16.62, fly: [16.62, 17.35], wall: 17.35, dryer: 17.6, roar: [17.8, 19.4], up: [19.6, 20.2], step: [20.3, 20.9], drip2: 21.1,
    glare: 21.7, flyIn: [22.4, 22.95], flow: 23.15, rub: [23.3, 25.0], mega: 25.65, flyOff: 26.9, idea: 27.4,
    clap: 28.2, tiptoe: [28.45, 29.2], open: 29.55, heart: 29.75, flow2: 29.95, splash: 30.25, hops: [30.9, 31.5, 32.1],
    flyAway: 32.6, walkD: [32.75, 33.35], handsUp: 33.45, peek: 33.55, ting: 34.0, freeze2: 34.4, twitch2: 34.75,
    look3: 35.1, sigh: 35.85, wipe: [36.0, 36.6], walkOut: [36.65, 37.0], sneakOn: 37.12, whip: 37.38, off: 37.45, squint: 38.05,
    storm: [38.5, 39.2], wave2: 39.2,
  };

  // ---------------- the restroom (world px; floor line at y 1500) ----------------
  const FY = 1500, CT = FY - 330, TX = 250, SPX = 352, SPY = FY - 498, BX = SPX, EYE = [TX, FY - 440], ZX = 460;
  const DSX = 600, DSY = FY - 640, DRX = 980, DRY = FY - 760;
  function room(c, t) {
    c.fillStyle = TILE; c.fillRect(-1400, -900, 4000, FY + 900);
    for (let k = -14; k < 30; k++) line(c, [[k * 90, -900], [k * 90, FY]], 3, GROUT);
    for (let k = -10; k < 18; k++) line(c, [[-1400, FY - k * 90], [2600, FY - k * 90]], 3, GROUT);
    c.fillStyle = TILE2; c.fillRect(-1400, FY - 180, 4000, 180); line(c, [[-1400, FY - 180], [2600, FY - 180]], 5);
    line(c, [[-1400, 250], [2600, 250]], 8, '#aebdb6'); // ceiling line
    // high frosted window with daylight
    rect(c, 720, 330, 200, 150, '#eaf4f7', 7, 6); line(c, [[820, 330], [820, 480]], 6);
    F.godRays(c, 820, 400, 2.2, 1300, t, 5, 'rgba(255,245,215,0.08)');
    // exit sign over the far right
    rect(c, 1130, 420, 150, 60, '#2f8f5b', 5, 6); c.fillStyle = '#fff'; c.font = '700 34px "Fredoka"'; c.textAlign = 'center'; c.fillText('EXIT', 1205, 462);
    // floor
    c.fillStyle = FLOOR; c.fillRect(-1400, FY, 4000, 900);
    for (let k = -14; k < 30; k++) line(c, [[k * 120, FY], [k * 240 - 1300, FY + 900]], 3, FLOOR2);
    for (let k = 0; k < 6; k++) line(c, [[-1400, FY + 20 + k * k * 14], [2600, FY + 20 + k * k * 14]], 3, FLOOR2);
    line(c, [[-1400, FY], [2600, FY]], 6);
    // mirror
    rect(c, 110, FY - 1010, 400, 420, MIRROR, 8, 10);
    c.save(); c.globalAlpha = 0.6; line(c, [[180, FY - 940], [300, FY - 1000 + 20]], 14, '#ffffff'); line(c, [[160, FY - 860], [330, FY - 990]], 8, '#ffffff'); line(c, [[380, FY - 650], [470, FY - 740]], 10, '#ffffff'); c.restore();
  }
  function counter(c, t) {
    rect(c, 50, CT + 36, 680, FY - CT - 36, CAB, 7, 4); // vanity
    rect(c, 80, CT + 66, 300, FY - CT - 96, CAB2, 5, 4); rect(c, 400, CT + 66, 300, FY - CT - 96, CAB2, 5, 4);
    ell(c, 360, CT + 190, 8, 8, CHROME, 4); ell(c, 420, CT + 190, 8, 8, CHROME, 4);
    rect(c, 30, CT, 720, 40, STONE, 7, 8); // counter slab
    ell(c, BX, CT + 8, 120, 22, '#9fb0bb', 6); ell(c, BX, CT + 12, 96, 14, '#7f909b', 0); ell(c, BX, CT + 14, 14, 5, '#5a6670', 3); // basin
  }
  // ---------------- the sensor tap (the villain: ONE eye in its sensor window) ----------------
  // face: 'bored' | 'look' | 'happy' | 'smug' | 'narrow' | 'wide' | 'shut' | 'heart' | 'angry'
  function tEye(c, x, y, r, face, look, t) {
    ell(c, x, y, r * 1.35, r * 1.35, GLASS, 6);
    ell(c, x, y, r, r, '#ffffff', 5);
    if (face === 'shut') { c.save(); c.beginPath(); c.arc(x, y, r - 2, 0, TAU); c.clip(); c.fillStyle = CHROME2; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); ell(c, x, y, r, r, null, 5); c.beginPath(); c.arc(x, y - r * 0.2, r * 0.7, 0.15 * Math.PI, 0.85 * Math.PI); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); return; }
    if (face === 'heart') { c.save(); c.translate(x, y + r * 0.1); c.scale(r / 30, r / 30); c.beginPath(); c.moveTo(0, 18); c.bezierCurveTo(-34, -4, -18, -30, 0, -12); c.bezierCurveTo(18, -30, 34, -4, 0, 18); c.fillStyle = RED; c.fill(); c.restore(); ell(c, x, y, r, r, null, 5); return; }
    const blink = (t * 0.8 + 0.37) % 3.1 < 0.08 && face !== 'wide' && face !== 'narrow';
    let px = clamp(look[0], -1, 1) * r * 0.45, py = clamp(look[1], -1, 1) * r * 0.45, pr = r * 0.46;
    if (face === 'wide') pr = r * 0.26;
    ell(c, x + px, y + py, pr, pr, INK, 0);
    ell(c, x + px + pr * 0.35, y + py - pr * 0.35, pr * 0.28, pr * 0.28, RED, 0); // the sensor's red glint (accent)
    c.save(); c.beginPath(); c.arc(x, y, r - 2, 0, TAU); c.clip(); c.fillStyle = CHROME2;
    const lid = blink ? 2 : face === 'bored' ? 0.95 : face === 'smug' ? 0.75 : face === 'narrow' ? 0.8 : face === 'angry' ? 0.6 : 0;
    if (lid > 0) { if (face === 'angry') { c.beginPath(); c.moveTo(x - r, y - r); c.lineTo(x + r, y - r); c.lineTo(x + r, y - r * 0.05); c.lineTo(x - r, y - r * 0.6); c.closePath(); c.fill(); line(c, [[x - r, y - r * 0.6], [x + r, y - r * 0.05]], 5); }
      else { c.fillRect(x - r, y - r, r * 2, r * lid); line(c, [[x - r, y - r + r * lid], [x + r, y - r + r * lid]], 5); } }
    if (face === 'narrow') { c.fillRect(x - r, y + r * 0.35, r * 2, r); line(c, [[x - r, y + r * 0.35], [x + r, y + r * 0.35]], 5); }
    if (face === 'happy') { c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); ell(c, x, y, r, r, null, 5); const j = Math.sin(t * 30) * 2; c.beginPath(); c.arc(x, y + r * 0.35 + j, r * 0.6, 1.15 * Math.PI, 1.85 * Math.PI); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); return; }
    if (face === 'smug') { c.fillRect(x - r, y + r * 0.25, r * 2, r); c.beginPath(); c.arc(x, y + r * 1.25, r * 1.05, 1.2 * Math.PI, 1.8 * Math.PI); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); }
    c.restore(); ell(c, x, y, r, r, null, 5);
  }
  function tap(c, s, face, look, t, o = {}) { // drawn at (TX, counter top); s = scale
    c.save(); c.translate(TX, CT); c.scale(s, s);
    ell(c, 0, 2, 46, 12, CHROME2, 5);
    rect(c, -26, -190, 52, 192, CHROME, 6, 18);
    line(c, [[-14, -176], [-14, -20]], 7, 'rgba(255,255,255,0.75)');
    // spout: curved to the right
    c.beginPath(); c.moveTo(-26, -160); c.quadraticCurveTo(-24, -210, 30, -212); c.lineTo(SPX - TX + 10, -206); c.lineTo(SPX - TX + 10, -160); c.lineTo(30, -164); c.quadraticCurveTo(20, -166, 26, -140); c.closePath();
    c.fillStyle = CHROME; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.lineJoin = 'round'; c.stroke();
    rect(c, SPX - TX - 14, -170, 30, 14, CHROME2, 4, 4);
    tEye(c, 0, -110, 22, face, look, t);
    c.restore();
  }
  // water from the spout: mode 'off' | 'drip' | 'on' | 'gush' | 'gentle' | 'jet'
  function waterState(t) {
    if (t >= T.gush && t < T.back) return { m: 'gush', k: win(t, T.gush, T.gush + 0.08) };
    for (const [a, b] of T.dance) if (t >= a && t < b) return { m: 'gush', k: win(t, a, a + 0.05) };
    if (t >= T.jet - 0.05 && t < T.fly[1]) return { m: 'jet', k: win(t, T.jet - 0.05, T.jet) * (1 - win(t, T.fly[1] - 0.12, T.fly[1])) };
    if (t >= T.flow && t < T.flyOff) return { m: 'gentle', k: win(t, T.flow, T.flow + 0.3) };
    if (t >= T.flow2 && t < T.flyAway + 0.1) return { m: 'on', k: win(t, T.flow2, T.flow2 + 0.1) };
    if (t >= T.sneakOn && t < T.off) return { m: 'gush', k: win(t, T.sneakOn, T.sneakOn + 0.05) };
    return { m: 'off', k: 0 };
  }
  function water(c, t) {
    const w = waterState(t), x = SPX, y0 = SPY + 44;
    if (w.m === 'off') { if ((t > T.dance[3][1] && t < 6.9) || (t > T.off && t < 38.2)) { const u = ((t * 1.6) % 1); ell(c, x, y0 + u * u * 160, 6, 8, WATER, 3); } return; }
    if (w.m === 'jet') { // a horizontal fire-hose blast to the right
      const L = 900 * w.k; c.save(); c.globalAlpha = 0.9;
      poly(c, [[x + 8, y0 - 30], [x + L, y0 - 70 - 30 * Math.sin(t * 30)], [x + L, y0 + 50], [x + 8, y0 - 4]], WATER, 5);
      for (let i = 0; i < 7; i++) line(c, [[x + 30 + i * 110, y0 - 22 + (i % 3) * 10], [x + 90 + i * 110, y0 - 30 + (i % 3) * 10]], 5, WATERL);
      for (let i = 0; i < 10; i++) ell(c, x + L - 40 + hsh(i, 1) * 80, y0 - 60 + hsh(i, 2) * 120 + Math.sin(t * 20 + i) * 20, 10, 10, WATERL, 3);
      c.restore(); return; }
    const wd = w.m === 'gush' ? 30 : w.m === 'on' ? 18 : 9, len = (CT - y0) * w.k, wob = Math.sin(t * 40) * (w.m === 'gush' ? 4 : 1.5);
    c.save(); c.globalAlpha = 0.85; c.beginPath(); c.moveTo(x - wd / 2, y0); c.lineTo(x + wd / 2, y0); c.lineTo(x + wd / 2 + wob + (w.m === 'gush' ? 8 : 2), y0 + len); c.lineTo(x - wd / 2 + wob - (w.m === 'gush' ? 8 : 2), y0 + len); c.closePath();
    c.fillStyle = WATER; c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke();
    line(c, [[x - wd / 6, y0 + 6], [x - wd / 6 + wob, y0 + len - 6]], 4, WATERL); c.restore();
    if (w.k >= 1) { const n = w.m === 'gush' ? 7 : w.m === 'on' ? 4 : 2; for (let i = 0; i < n; i++) { const a = (t * 3 + i / n) % 1, sd = i % 2 ? 1 : -1; ell(c, x + sd * (20 + a * (w.m === 'gush' ? 110 : 50)), CT - Math.sin(a * Math.PI) * (w.m === 'gush' ? 70 : 30), 6, 6, WATERL, 3); } }
    if (w.m === 'gentle') for (let k = 0; k < 4; k++) { const a = t * 2 + k * 1.6; c.save(); c.globalAlpha = 0.5 + 0.5 * Math.sin(t * 8 + k); c.fillStyle = '#fff7cf'; c.font = '700 34px "Fredoka"'; c.textAlign = 'center'; c.fillText('✦', x + Math.cos(a) * 80, y0 + 60 + Math.sin(a * 1.3) * 60); c.restore(); }
  }
  function tapFace(t) { // [face, look]
    const zLook = [1, 0.5];
    if (t < T.eyeLook) return ['bored', [-1, -0.7]];
    if (t < T.eyeAway) return ['bored', [0.9, 0.9]];
    if (t < T.pull) return ['bored', [-1, -0.7]];
    if (t < T.twitch) return ['happy', zLook];
    if (t < T.lean[1]) return ['smug', t > T.march[0] ? [1, -0.2] : zLook];
    if (t < T.wide) return ['narrow', [1, -0.2]];
    if (t < T.jet) return ['wide', [1, -0.1]];
    if (t < T.flyIn[1]) return ['smug', [1, 0]];
    if (t < T.flyOff) return ['happy', [0.6, -1]];
    if (t < T.open) return ['look', [1, 0]];
    if (t < T.heart) return ['wide', [1, 0.1]];
    if (t < T.flow2) return ['heart', [0, 0]];
    if (t < T.flyAway) return ['happy', [0.8, -0.8]];
    if (t < T.sneakOn) return ['smug', [1, 0]];
    if (t < T.off) return ['happy', [1, 0]];
    if (t < T.storm[0]) return ['shut', [0, 0]];
    if (t < T.wave2) return ['smug', [1, 0]];
    return ['bored', [-1, -0.7]];
  }
  // ---------------- the soap dispenser and the hand dryer (two eyes each) ----------------
  function smallEye(c, x, y, r, face, look, lidCol) {
    ell(c, x, y, r, r, '#ffffff', 4);
    if (face === 'shut') { c.save(); c.beginPath(); c.arc(x, y, r - 1, 0, TAU); c.clip(); c.fillStyle = lidCol; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); ell(c, x, y, r, r, null, 4); line(c, [[x - r * 0.7, y + r * 0.1], [x + r * 0.7, y + r * 0.1]], 4); return; }
    const pr = face === 'wide' ? r * 0.3 : r * 0.48; ell(c, x + look[0] * r * 0.4, y + look[1] * r * 0.4, pr, pr, INK, 0);
    c.save(); c.beginPath(); c.arc(x, y, r - 1, 0, TAU); c.clip(); c.fillStyle = lidCol;
    if (face === 'sly') { c.fillRect(x - r, y - r, r * 2, r * 0.85); line(c, [[x - r, y - r * 0.15], [x + r, y - r * 0.15]], 4); }
    if (face === 'happy') { c.fillRect(x - r, y + r * 0.2, r * 2, r); line(c, [[x - r, y + r * 0.2], [x + r, y + r * 0.2]], 4); }
    c.restore(); ell(c, x, y, r, r, null, 4);
  }
  function dispenser(c, t, face, look) {
    rect(c, DSX - 50, DSY - 70, 100, 140, BOX, 6, 14); rect(c, DSX - 50, DSY + 20, 100, 50, BOX2, 5, 10);
    rect(c, DSX - 14, DSY + 70, 28, 20, CHROME2, 4, 4); // nozzle
    rect(c, DSX - 30, DSY - 56, 60, 16, '#9fd9b4', 4, 6); // soap window (greenish)
    smallEye(c, DSX - 20, DSY - 6, 14, face, look, BOX2); smallEye(c, DSX + 20, DSY - 6, 14, face, look, BOX2);
  }
  function dryer(c, t, face, look, roar) {
    rect(c, DRX - 80, DRY - 100, 160, 200, '#e9ecef', 7, 20); rect(c, DRX - 60, DRY + 80, 120, 30, CHROME2, 5, 8); // nozzle
    for (let i = 0; i < 5; i++) line(c, [[DRX - 40, DRY + 50 + i * 6], [DRX + 40, DRY + 50 + i * 6]], 3, 'rgba(0,0,0,0.25)');
    smallEye(c, DRX - 30, DRY - 30, 20, face, look, '#cfd4d8'); smallEye(c, DRX + 30, DRY - 30, 20, face, look, '#cfd4d8');
    if (roar > 0) { const jit = Math.sin(t * 80) * 2 * roar; c.save(); c.translate(jit, 0); c.globalAlpha = roar;
      for (let i = 0; i < 7; i++) { const u = ((t * 3 + i / 7) % 1), y = DRY + 120 + u * 380, hw = 50 + u * 130; c.globalAlpha = roar * (1 - u * 0.7);
        c.beginPath(); for (let k = 0; k <= 16; k++) { const x = DRX - hw + (2 * hw) * k / 16, yy = y + Math.sin(k * 1.4 + t * 25) * 8; k ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 7; c.stroke(); c.strokeStyle = 'rgba(60,90,120,0.35)'; c.lineWidth = 2; c.stroke(); }
      c.restore(); }
  }
  function dispFace(t) { if (t < T.reach) return ['look', [-0.6, 0.3]]; if (t < T.sly - 0.1) return ['shut', [0, 0]]; if (t < T.splat) return ['sly', [0, 1]]; if (t < 12.6) return ['happy', [0.5, 1]]; return ['look', [-0.8, 0.4]]; }
  function dryFace(t) {
    if (t >= T.dryer && t < T.roar[1]) return ['happy', [-0.2, 1]];
    if (t >= T.peek && t < T.ting) return ['look', [0, 1]];
    if (t >= T.sneakOn && t < T.off) return ['happy', [-1, 0.6]];
    if (t >= T.up[0] && t < T.glare) return ['sly', [-0.6, 1]];
    return ['shut', [0, 0]];
  }
  const dryRoar = (t) => (t >= T.roar[0] && t < T.roar[1] ? win(t, T.roar[0], T.roar[0] + 0.1) * (1 - win(t, T.roar[1] - 0.1, T.roar[1])) : 0) + (t >= T.sneakOn && t < T.off ? 1 : 0) + (t >= 24.3 && t < 24.6 ? 0.25 : 0);

  // ---------------- the fly ----------------
  function fly(c, x, y, s, t, o = {}) {
    c.save(); c.translate(x, y); c.scale(s * (o.flip || 1), s);
    const fl = o.rest ? 0.15 : Math.sin(t * 90);
    c.save(); c.globalAlpha = 0.55; ell(c, -4, -10 - fl * 4, 10, 5 + fl * 2, '#eaf6ff', 2, -0.5 + fl * 0.4); ell(c, 4, -10 - fl * 4, 10, 5 + fl * 2, '#eaf6ff', 2, 0.5 - fl * 0.4); c.restore();
    ell(c, 0, 0, 11, 8, '#30343a', 3); ell(c, 10, -2, 6, 6, '#30343a', 3);
    ell(c, 12, -4, 3.2, 3.2, '#ffffff', 0); ell(c, 12.6 + (o.lookX || 0), -4, 1.6, 1.6, INK, 0);
    if (o.rub) { const r = Math.sin(t * 40) * 2; line(c, [[8, 4], [16 + r, 8]], 2); line(c, [[8, 4], [16 - r, 9]], 2); }
    else { line(c, [[4, 6], [10, 11]], 2); line(c, [[-2, 7], [-2, 12]], 2); }
    c.restore();
  }
  function flyPos(t) { // world position, or null (hidden in his hands)
    if (t < T.flyIn[0]) return null;
    if (t < T.flyIn[1]) { const u = eout(win(t, ...T.flyIn)); return { x: lerp(760, SPX - 18, u) + Math.sin(t * 17) * 20 * (1 - u), y: lerp(SPY - 160, SPY - 8, u) + Math.cos(t * 13) * 18 * (1 - u), flip: -1, rest: u >= 1 }; }
    if (t < T.flyOff) { const inS = t > T.rub[0] && t < T.rub[1], k = eio(win(t, T.rub[0], T.rub[0] + 0.3)) * (1 - eio(win(t, T.rub[1] - 0.3, T.rub[1]))); return { x: SPX - 18 - 14 * k, y: SPY - 8 + 110 * k, flip: -1, rest: !inS, rub: inS }; }
    if (t < T.clap) { const u = win(t, T.flyOff, T.clap), a = t * 7; return { x: lerp(SPX, 860, eout(Math.min(1, u * 2))) + Math.cos(a) * 175 * Math.min(1, u * 2), y: lerp(SPY, 880, eout(Math.min(1, u * 2))) + Math.sin(a * 1.3) * 50, flip: Math.cos(a) > 0 ? -1 : 1 }; }
    if (t < T.open) return null;
    if (t < T.flow2) return { hand: 1 };
    if (t < T.flyAway) return { head: 1, rest: 1 };
    if (t < T.flyAway + 1.2) { const u = win(t, T.flyAway, T.flyAway + 1.2); return { head: 1, dx: u * 700, dy: -u * 600 + Math.sin(t * 20) * 20 }; }
    return null;
  }

  // ---------------- Zed's state over time ----------------
  const P = (name, tt, extra) => Object.assign(Z.pose(name, tt), { pocketL: 0, pocketR: 0 }, extra || {});
  const BORED = { eyes: 'half', brows: [0.1, -0.2, 0, 0], mouth: 'flat' };
  const GLARE = { eyes: 'glare', brows: [-0.6, -0.6, -6, -6], mouth: 'grit', extras: ['vein'] };
  const DEAD = { eyes: 'dot', brows: [0, 0, 0, 0], mouth: 'flat' };
  const inDance = (t) => { for (const [a, b] of T.dance) if (t >= a - 0.06 && t < b - 0.06) return 0; return 1; };
  function waveHands(t, k = 1) { const w = Math.sin(t * 11) * 22 * k, v = Math.cos(t * 9) * 12 * k; return { hL: [-118 + w, -128 + v], hR: [-96 - w, -140 - v] }; }
  function sinkState(t) { // standing at the sink, facing it (front view, looking left)
    const st = (extra) => ({ x: ZX, y: FY, p: P('idle', t, Object.assign({ look: [10, 4], view: 'side', flip: -1 }, extra)) });
    if (t < T.pull) return st(Object.assign({ face: t < 2.2 ? BORED : { eyes: 'squint', brows: [-0.4, -0.4, -2, -2], mouth: 'grit' } }, waveHands(t, t < 2.2 ? 0.7 : 1.4)));
    if (t < T.freeze) { const u = eout(win(t, T.pull, T.pull + 0.15)); return st({ face: { eyes: 'half', brows: [0, 0, 0, 0], mouth: 'flat' }, hL: [lerp(-118, -40, u), lerp(-128, -170, u)], hR: [lerp(-96, -20, u), lerp(-140, -175, u)] }); }
    if (t < T.back) return st({ face: DEAD, look: [14, 8], hL: [-40, -170], hR: [-20, -175] });
    if (t < T.dance[0][0] - 0.06) return st({ face: { eyes: 'dot', brows: [0, 0, 2, 2], mouth: 'flat' }, hL: [-112, -130], hR: [-96, -140] });
    if (t < T.happy) { const k = inDance(t), bob = Math.abs(Math.sin(t * 9)) * 10; return st({ face: { eyes: 'dot', brows: [0.2, 0.2, 4, 4], mouth: 'o' }, hL: [lerp(-40, -112, k), lerp(-170, -130, k) + bob], hR: [lerp(-20, -96, k), lerp(-175, -140, k) + bob], lean: Math.sin(t * 9) * 0.05, air: bob * 0.4 }); }
    return st({ face: t > T.twitch ? GLARE : { eyes: 'half', brows: [0, 0, -2, -2], mouth: 'flat' }, hL: [-112, -130], hR: [-96, -140] });
  }
  function state(t) {
    const at = (x, extra, name = 'idle') => ({ x, y: FY, p: P(name, t, extra) });
    if (t < T.march[0]) return sinkState(t);
    // the soap dispenser
    if (t < T.march[1]) return { x: lerp(ZX, 680, eio(win(t, ...T.march))), y: FY, p: P('walk', t, { face: GLARE, flip: 1 }) };
    if (t < T.splat) {
      const kn = t > T.knock[0] && t < T.knock[1] ? Math.abs(Math.sin((t - T.knock[0]) * 30)) * 14 : 0, pe = eio(win(t, T.peer - 0.2, T.peer + 0.2));
      return at(680, { face: t < T.peer ? { eyes: 'squint', brows: [-0.4, -0.4, -2, -2], mouth: 'flat' } : { eyes: 'wide', brows: [0.3, 0.3, 6, 6], mouth: 'flat' }, look: [10, -14], view: 'side', flip: -1, headTilt: 0.25 * pe, lean: -0.06 * pe, hR: t < T.peer ? [-115, -255 + kn] : [-40, -110], hL: [-30, -110] });
    }
    if (t < T.back2[0]) { const r = dec(t, T.splat, 5); const z = at(680 + 12 * r, { face: t < T.blink ? { eyes: 'closed', brows: [0, 0, 0, 0], mouth: 'flat' } : (t > T.blink + 0.12 ? DEAD : { eyes: 'closed', brows: [0, 0, 0, 0], mouth: 'flat' }), look: [0, 0], squash: 1 - 0.15 * r, lean: 0.1 * r, armL: [-0.3, 0.1], armR: [0.3, -0.1] }); z.foam = 1; return z; }
    // back to the sink, nose to the sensor
    if (t < T.back2[1]) { const z = { x: lerp(680, 545, eio(win(t, ...T.back2))), y: FY, p: P('walk', t, { face: GLARE, flip: -1 }) }; z.foam = 1; return z; }
    if (t < T.jet) {
      const u = eio(win(t, ...T.lean)); void 0, sw = t > T.sweat ? ['sweat'] : [];
      const z = at(545, { face: t < T.wide ? { eyes: 'glare', brows: [-0.6, -0.6, -6, -6], mouth: 'flat', extras: sw } : { eyes: 'wide', brows: [0.3, 0.3, 8, 8], mouth: 'flat', extras: sw }, look: [14, 2], view: 'side', flip: -1, lean: -0.55 * u, hL: [-90, -60 + 40 * u], hR: [-70, -50 + 40 * u] });
      z.foam = 1; return z;
    }
    // blasted across the room by the jet, into the wall under the hand dryer
    if (t < T.wall) { const u = win(t, ...T.fly); return { x: lerp(500, DRX, eout(u)), y: FY, p: P('fall', t, { air: 250 - 40 * u, rot: -1.2 - u * 0.4, face: 'scream' }), wet: 1 }; }
    if (t < T.up[0]) {
      const roar = dryRoar(t), rip = roar * Math.sin(t * 46);
      const z = { x: DRX - 10, y: FY - 60 - dec(t, T.wall, 8) * 30, p: P('sitFloor', t, { view: 'front', legL: [-1.3, 0.3], legR: [1.3, -0.3], armL: [-0.6, 0.1], armR: [0.6, -0.1], squash: 1 - 0.08 * roar + 0.04 * rip, headSY: 1 - 0.12 * roar + 0.08 * rip, wind: roar,
        face: roar > 0.2 ? { eyes: 'squint', brows: [0.4 * rip, -0.4 * rip, 6, 6], mouth: (t * 14 | 0) % 2 ? 'wavy' : 'o' } : t < T.dryer ? { eyes: 'spiral', brows: [0, 0, 4, 4], mouth: 'wavy' } : DEAD, look: [0, -6] }) };
      z.wet = t < T.roar[0] + 0.6; z.poof = win(t, T.roar[0] + 0.3, T.roar[1]); return z;
    }
    if (t < T.step[1]) {
      let z;
      if (t < T.up[1]) { const u = eio(win(t, ...T.up)); z = { x: DRX - 10, y: lerp(FY - 60, FY, u), p: Z.blend(P('sitFloor', t, { view: 'front', legL: [-1.3, 0.3], legR: [1.3, -0.3], face: DEAD }), P('idle', t, { face: DEAD }), u) }; if (u > 0.5) z.p.anchor = 'feet'; if (u <= 0.5) z.p.anchor = 'hip'; z.y = u > 0.5 ? FY : FY - 60; }
      else if (t < T.step[0]) z = at(DRX - 10, { face: DEAD, look: [0, 0] });
      else z = { x: lerp(DRX - 10, 860, eio(win(t, ...T.step))), y: FY, p: P('walk', t, { face: DEAD, flip: -1 }) };
      z.poof = 1; return z;
    }
    if (t < T.clap - 0.3) {
      let face = t < T.glare ? DEAD : GLARE, look = [-14, 2], extra = {};
      if (t > T.flyIn[0] && t < T.flow) { face = { eyes: 'dot', brows: [0.2, 0.2, 4, 4], mouth: 'flat' }; look = [-14, -4]; }
      if (t > T.flow && t < T.mega) face = { eyes: 'dot', brows: [0, 0, 0, 0], mouth: 'flat' };
      if (t > T.mega - 0.02 && t < 26.6) { const k = win(t, T.mega, T.mega + 0.15); face = 'mega'; extra = { headSY: lerp(1, 2.1, eout(k)), squash: 0.95, hL: [-120, -300], hR: [120, -300] }; }
      if (t > 26.6 && t < T.idea) { face = { eyes: 'half', brows: [0.3, 0.3, 2, 2], mouth: 'sad' }; }
      if (t > T.flyOff) { const fp = flyPos(t); if (fp && fp.x !== undefined) look = [clamp((fp.x - 860) / 8, -14, 14), clamp((fp.y - 990) / 6, -12, 10)]; }
      if (t > T.idea) { face = { eyes: 'wide', brows: [0.4, 0.4, 12, 12], mouth: 'smile', extras: ['!'] }; }
      const z = at(860, Object.assign({ face, look }, extra)); z.poof = 1; return z;
    }
    // the catch and the tiptoe to the sink
    if (t < T.tiptoe[0]) { const u = eout(win(t, T.clap - 0.3, T.clap)); const z = at(860, { face: { eyes: 'squint', brows: [-0.3, -0.3, -2, -2], mouth: 'grit' }, look: [0, -10], hL: [lerp(-150, -8, u), lerp(-200, -215, u)], hR: [lerp(150, 8, u), lerp(-200, -215, u)], air: 20 * u, squash: 1 + 0.05 * u }); z.poof = 1; z.cup = 1; return z; }
    if (t < T.tiptoe[1]) { const z = { x: lerp(860, 470, eio(win(t, ...T.tiptoe))), y: FY, p: P('tiptoe', t, { face: { eyes: 'dot', brows: [0.2, 0.2, 4, 4], mouth: 'smirk' }, flip: -1, hL: [60, -170], hR: [70, -176] }) }; z.poof = 1; z.cup = 1; return z; }
    if (t < T.flow2) { const op = win(t, T.open, T.open + 0.2); const z = at(470, { face: 'smirk', look: [14, 4], view: 'side', flip: -1, hL: [-110, -150 - 10 * op], hR: [-96, -140 + 10 * op] }); z.poof = 1; z.cup = 1 - op; return z; }
    // false victory: washing his hands, the fly riding on his head
    if (t < T.flyAway) {
      const hop = T.hops.reduce((a, h) => a + (t > h && t < h + 0.3 ? Math.sin(win(t, h, h + 0.3) * Math.PI) * 36 : 0), 0), r = Math.sin(t * 24) * 10;
      const sp = t > T.splash && t < T.splash + 0.35;
      const z = at(ZX, { face: 'joy', look: [10, 6], view: 'side', flip: -1, air: hop, hL: sp ? [-20, -330] : [-112 + r, -132], hR: sp ? [10, -330] : [-96 - r, -138], extras: ['sparkle'] });
      z.poof = 1 - win(t, T.splash + 0.05, T.splash + 0.3); return z;
    }
    // the hand dryer ignores him
    if (t < T.walkD[1]) return { x: lerp(ZX, 900, eio(win(t, ...T.walkD))), y: FY, p: P('walk', t, { face: 'happy', flip: 1 }), drip: 1 };
    if (t < T.look3) {
      const up = eout(win(t, T.walkD[1], T.handsUp)), tw = t > T.twitch2 && (t * 20 | 0) % 2;
      return Object.assign(at(900, { face: t < T.ting ? 'happy' : { eyes: tw ? 'squint' : 'dot', brows: [0, 0, 0, 0], mouth: t < T.freeze2 ? 'smile' : 'flat' }, look: [4, -10], hL: [lerp(-40, -95, up), lerp(-100, -330, up)], hR: [lerp(40, 95, up), lerp(-100, -330, up)] }), { drip: 1 });
    }
    if (t < T.wipe[0]) { const lk = t < 35.45 ? [0, 10] : t < 35.75 ? [Math.sin((t - 35.45) * 20) * 14, 4] : [0, 0];
      return Object.assign(at(900, { face: t < T.sigh ? DEAD : { eyes: 'half', brows: [0.4, 0.4, 2, 2], mouth: 'sad' }, look: lk, hL: [-40, -170], hR: [40, -170], lean: t > T.sigh ? 0.08 : 0 }), { drip: 1 }); }
    if (t < T.walkOut[0]) { const w = Math.sin((t - T.wipe[0]) * 26) * 30; return at(900, { face: { eyes: 'half', brows: [0.4, 0.4, 2, 2], mouth: 'flat' }, look: [0, 8], armL: [-0.14 - w / 300, -0.25], armR: [0.14 + w / 300, 0.25], headTilt: 0.1 }); }
    if (t < T.whip) return { x: lerp(900, 1080, eio(win(t, ...T.walkOut))), y: FY, p: P('walk', t, { face: { eyes: 'half', brows: [0.4, 0.4, 2, 2], mouth: 'flat' }, flip: 1 }) };
    if (t < T.storm[0]) { const u = win(t, T.whip, T.whip + 0.08); return at(1080, { face: t < T.squint ? { eyes: 'wide', brows: [0.4, 0.4, 10, 10], mouth: 'o' } : GLARE, look: [-14, 0], squash: 1 + 0.08 * dec(t, T.whip, 8), hL: [-60, -160 * u], hR: [60, -160 * u] }); }
    if (t < T.wave2) return { x: lerp(1080, ZX, win(t, ...T.storm)), y: FY, p: P('run', t, { face: GLARE, flip: -1 }) };
    return sinkState(t - T.wave2);
  }

  // ---------------- props drawn on him ----------------
  function foamOn(c, hx, hy, r, t, k = 1) { // a big cloud of soap foam over his face
    c.save(); c.globalAlpha = k;
    const pts = [[-0.7, -0.2, 0.55], [0, -0.45, 0.6], [0.7, -0.15, 0.55], [-0.5, 0.45, 0.55], [0.45, 0.5, 0.6], [0, 0.1, 0.7], [0.95, 0.5, 0.35], [-0.95, 0.55, 0.35], [0.1, 0.95, 0.4]];
    for (const [dx, dy, s] of pts) ell(c, hx + dx * r, hy + dy * r + Math.sin(t * 3 + dx * 5) * 2, s * r, s * r * 0.9, FOAM, 6);
    c.globalAlpha = k; for (const [dx, dy, s] of pts) ell(c, hx + dx * r, hy + dy * r + Math.sin(t * 3 + dx * 5) * 2, s * r - 3, s * r * 0.9 - 3, FOAM, 0);
    for (let i = 0; i < 7; i++) ell(c, hx + (hsh(i, 4) - 0.5) * r * 1.6, hy + (hsh(i, 5) - 0.5) * r * 1.4, 5 + hsh(i, 6) * 8, 5 + hsh(i, 6) * 8, null, 3);
    c.restore();
  }
  function poofOn(c, hx, hy, r, t, k) { // static-frizz hair after the dryer: a big white puff above his head
    if (k <= 0) return; c.save(); const s = k;
    for (let i = 0; i < 11; i++) { const a = Math.PI * (1.05 + i / 10 * 0.9), rr = r * (1.0 + 0.2 * hsh(i, 8)); ell(c, hx + Math.cos(a) * rr * 0.95 * (0.5 + 0.5 * s), hy - r * 0.7 + Math.sin(a) * rr * (0.5 + 0.5 * s), r * 0.42 * s, r * 0.42 * s, '#ffffff', 6); }
    for (let i = 0; i < 11; i++) { const a = Math.PI * (1.05 + i / 10 * 0.9), rr = r * (1.0 + 0.2 * hsh(i, 8)); ell(c, hx + Math.cos(a) * rr * 0.95 * (0.5 + 0.5 * s), hy - r * 0.7 + Math.sin(a) * rr * (0.5 + 0.5 * s), r * 0.42 * s - 3, r * 0.42 * s - 3, '#ffffff', 0); }
    if (s > 0.6) for (let i = 0; i < 6; i++) { const a = Math.PI * (1.1 + i / 5 * 0.8), x = hx + Math.cos(a) * r * 1.6, y = hy - r * 0.4 + Math.sin(a) * r * 1.5; line(c, [[x, y], [x + Math.cos(a) * 18, y + Math.sin(a) * 18]], 4); }
    c.restore();
  }
  function mittAt(c, x, y, r, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); ell(c, 0, 0, r, r * 0.9, '#ffffff', 5); c.restore(); }

  // ---------------- the world, drawn in world px ----------------
  function world(c, t) {
    room(c, t);
    const df = dispFace(t), rf = dryFace(t), tf = tapFace(t);
    dispenser(c, t, df[0], df[1]);
    dryer(c, t, rf[0], rf[1], dryRoar(t));
    counter(c, t);
    const z = state(t);
    // the soap blast: a thick column of foam from the nozzle
    if (t > T.splat - 0.06 && t < T.splat + 0.25) { const u = win(t, T.splat - 0.06, T.splat + 0.05); c.save(); rect(c, DSX - 22, DSY + 86, 44, 200 * u, FOAM, 5, 20); c.restore(); }
    // splashes of foam on the floor after the splat
    if (t > T.splat && t < T.back2[1]) for (let i = 0; i < 4; i++) ell(c, 640 + i * 40 + hsh(i) * 30, FY + 8, 22 - i * 3, 7, FOAM, 4);
    // the puddle he leaves under the dryer
    if (t > T.wall) { const k = Math.min(1, win(t, T.wall, T.wall + 0.3)) * (1 - win(t, 24, 30)); if (k > 0) ell(c, DRX - 10, FY + 14, 130 * k, 14 * k, 'rgba(150,200,235,0.7)', 3); }
    tap(c, 1, tf[0], tf[1], t);
    water(c, t);
    if (!z.hidden) {
      const p = z.p; p.light = LIGHTK; p.rim = 'rgba(255,245,220,0.45)';
      const anchorHip = p.anchor === 'hip';
      F.contactShadow(c, z.x, FY + 4, 90, anchorHip ? 0 : (p.air || 0), 0.22);
      const r0 = Z.draw(c, z.x, z.y, 1, p, t);
      const inv = c.getTransform().inverse(), hd = new DOMPoint(r0.head.x, r0.head.y).matrixTransform(inv), hr = 82;
      if (z.foam) foamOn(c, hd.x, hd.y, hr * 1.05, t);
      if (z.foam && t > T.blink) { const bl = t > T.blink && t < T.blink + 0.1; for (const dx of [-26, 26]) { ell(c, hd.x + dx - 12, hd.y - 6, 16, bl ? 2 : 16, '#ffffff', 4); if (!bl) ell(c, hd.x + dx - 16, hd.y - 6, 7, 7, INK, 0); } }
      if (z.poof) poofOn(c, hd.x, hd.y, hr, t, z.poof);
      if (z.wet || z.drip) for (let i = 0; i < 3; i++) { const u = ((t * 1.3 + i / 3) % 1); const hs = r0.hands.map((h) => new DOMPoint(h.x, h.y).matrixTransform(inv)); const src = z.drip ? hs[i % 2] : { x: hd.x + (i - 1) * 50, y: hd.y + 60 }; ell(c, src.x + (i - 1) * 4, src.y + 20 + u * u * 200, 5, 7, WATER, 2); }
      if (z.cup) { const hs = r0.hands.map((h) => new DOMPoint(h.x, h.y).matrixTransform(inv)); const mx = (hs[0].x + hs[1].x) / 2, my = (hs[0].y + hs[1].y) / 2; ell(c, mx, my, 40, 30, '#ffffff', 6); line(c, [[mx - 30, my], [mx + 30, my]], 4); if (Math.sin(t * 30) > 0.3) { line(c, [[mx - 50, my - 30], [mx - 62, my - 40]], 3); line(c, [[mx + 50, my - 30], [mx + 62, my - 40]], 3); } }
      const fp = flyPos(t);
      if (fp && fp.head) fly(c, hd.x + (fp.dx || 0) + 10, hd.y - hr - 6 + (fp.dy || 0), 1.8, t, { rest: fp.rest, flip: 1 });
      if (fp && fp.hand) { const hs = r0.hands.map((h) => new DOMPoint(h.x, h.y).matrixTransform(inv)); fly(c, (hs[0].x + hs[1].x) / 2, (hs[0].y + hs[1].y) / 2 - 24, 1.8, t, { rest: 1, flip: -1 }); }
    }
    const fp = flyPos(t); if (fp && fp.x !== undefined) fly(c, fp.x, fp.y, 1.8, t, fp);
    // the jet knocks his foam off in a burst
    if (t > T.jet && t < T.jet + 0.8) { const k = win(t, T.jet, T.jet + 0.8); c.save(); c.globalAlpha = 1 - k; for (let i = 0; i < 8; i++) ell(c, 420 + k * (300 + hsh(i, 1) * 400), 1040 - 100 * Math.sin(k * 3) + (hsh(i, 2) - 0.5) * 300, 26 * (1 - k * 0.5), 22 * (1 - k * 0.5), FOAM, 4); c.restore(); }
    // impact puff at the wall
    if (t > T.wall && t < T.wall + 0.8) { const k = win(t, T.wall, T.wall + 0.8); c.save(); c.globalAlpha = 1 - k * k; for (let i = 0; i < 4; i++) { const sd = i < 2 ? -1 : 1, q = i % 2; ell(c, DRX + sd * (110 + q * 60 + k * 120), FY - 20 - q * 30 - k * 50, (34 - q * 8) * (1 + k * 0.5), (26 - q * 6) * (1 + k * 0.5), '#fbf6ec', 4); } c.restore(); }
  }

  // ---------------- camera ----------------
  const shakeAt = (t, th, k = 12, d = 0.3) => (t >= th && t < th + d ? Math.sin((t - th) * 90) * k * (1 - (t - th) / d) : 0);
  function cam(c, fx, fy, z, roll, t, sh = 0) { const hx = F.noise(t * 0.7, 1) * 5, hy = F.noise(t * 0.6, 2) * 5; c.translate(W / 2, HH / 2); c.rotate(roll + F.noise(t * 0.5, 3) * 0.004); c.scale(z, z); c.translate(-(fx + hx + sh), -(fy + hy + sh * 0.6)); }
  const HITS = [[T.gush, 6, 0.2], [T.splat, 16, 0.35], [T.jet, 24, 0.45], [T.wall, 18, 0.35], [T.mega, 10, 0.3], [T.clap, 8, 0.2], [T.sneakOn, 10, 0.3], [T.whip, 8, 0.2]];
  const hitShake = (t) => HITS.reduce((a, [h, k, d]) => a + shakeAt(t, h, k, d), 0) + dryRoar(t) * Math.sin(t * 70) * 3;
  // shot: [start, fx0, fy0, z0, fx1, fy1, z1, roll]
  const SH = [
    [0.0, 420, 1090, 1.75, 420, 1080, 1.82, 0],       // 1 WIDE frame 0: waving under the sensor tap, nothing
    'eye',                                             // 2 MACRO: the tap's eye glances at his hands... looks away
    [2.2, 440, 1010, 2.8, 440, 1005, 2.95, 0.03],     // 3 CU: he waves harder (fg blur)
    [3.0, 380, 1130, 2.0, 380, 1125, 2.1, 0],         // 4 MED: gives up, pulls his hands away... GUSH
    [3.7, 450, 1010, 2.9, 450, 1005, 3.0, 0],         // 5 CU: eyes slide to the water; hands in: it stops
    [4.4, 410, 1110, 1.9, 410, 1100, 2.0, 0],         // 6 MED: in, out, in, out: it becomes a dance
    'eye',                                             // 7 MACRO: the eye is amused
    [7.0, 462, 990, 3.6, 462, 985, 3.9, -0.12],       // 8 DUTCH ECU: eye twitch
    [7.7, 620, 1130, 1.6, 630, 1125, 1.66, 0],        // 9 MED: marches to the soap dispenser, knocks on it
    [8.9, 650, 960, 2.7, 650, 955, 2.85, 0.04],       // 10 CU: peers up into the nozzle
    'nozzle',                                          // 11 DISPENSER POV + reticle: his eye fills the frame
    [10.1, 660, 1020, 2.1, 660, 1015, 2.2, 0],        // 12 MED + punch: SPLAT, foam face
    [10.9, 680, 990, 3.0, 680, 985, 3.15, 0],         // 13 CU: blinks out of the foam
    [12.0, 470, 1120, 1.55, 440, 1110, 1.62, 0],      // 14 MED: back to the sink, leans nose to the sensor
    [13.6, 400, 1030, 2.6, 400, 1028, 2.85, 0],        // 15 ECU 2-shot: staring contest, foam face vs the eye
    'eye',                                             // 16 MACRO: the eye goes wide (inhale)
    'myeye',                                           // 17 MACRO: his eye through the foam, sweat drop
    'tappov',                                          // 18 SENSOR POV + reticle: locked on
    [16.6, 660, 1000, 1.15, 720, 1000, 1.2, 0],       // 19 WIDE + big shake: the JET blasts him across the room
    [17.3, 930, 1180, 1.7, 940, 1180, 1.78, 0],       // 20 MED: into the wall under the dryer; its eyes pop open
    [17.8, 975, 1160, 2.6, 975, 1155, 2.8, 0],        // 21 CU: the dryer ROARS, his face ripples
    [19.4, 900, 1130, 1.5, 880, 1125, 1.55, 0],       // 22 WIDE: it stops; he stands up... a frizz poof
    [20.6, 870, 960, 2.5, 870, 955, 2.65, 0],         // 23 CU: deadpan under the poof
    [21.6, 560, 1040, 1.4, 560, 1035, 1.45, 0],       // 24 MED 2-shot: he glares at the tap, it is smug
    'flyin',                                           // 25 MACRO: a fly lands on the spout
    [23.0, 330, 1060, 2.5, 330, 1055, 2.62, 0],       // 26 MED on the tap: water for the fly, gently, sparkles; it washes its hands
    [25.2, 860, 1010, 1.9, 860, 1005, 2.0, 0],        // 27 MED: deadpan... delayed stretch scream
    'flyoff',                                          // 28 MACRO: the fly looks at us, takes off
    [27.2, 860, 990, 2.7, 860, 985, 2.9, -0.04],      // 29 CU: tracks the fly... idea! (fg blur)
    [27.9, 700, 1120, 1.45, 560, 1110, 1.5, 0],       // 30 MED: clap-catch, tiptoes to the sink
    'cup',                                             // 31 MACRO: he opens his hands at the sensor; heart eye
    [29.9, 430, 1090, 1.6, 430, 1080, 1.68, 0],       // 32 WIDE: water! washing, the fly on his head, hops
    [32.6, 700, 1110, 1.45, 820, 1100, 1.5, 0],       // 33 MED: the fly leaves; the dryer ignores him. TING
    [34.2, 905, 930, 2.3, 905, 925, 2.42, 0],         // 34 CU: smile freezes, twitch
    [35.0, 900, 1110, 1.8, 900, 1105, 1.86, 0],       // 35 MED: looks round, sighs, wipes his hands on his shorts
    [36.6, 700, 1090, 1.0, 700, 1090, 1.04, 0],       // 36 WIDE: walks out; behind him: GUSH + ROAR; whip round: off
    [37.9, 1080, 1000, 2.7, 1080, 995, 2.85, 0],      // 37 CU: squint, vein
    [38.5, 420, 1090, 1.75, 420, 1080, 1.82, 0],      // 38 WIDE = frame 0: storms back, waves under the tap (loop)
  ];
  const STARTS = { eye: [1.3, 6.4, 14.8], nozzle: 9.6, myeye: 15.5, tappov: 16.0, flyin: 22.4, flyoff: 26.6, cup: 29.2 };
  let eyeN = 0; const CUT = SH.map((s) => (typeof s === 'string' ? (s === 'eye' ? STARTS.eye[eyeN++] : STARTS[s]) : s[0])); CUT.push(DURATION);

  // ---------------- inserts ----------------
  const bg = (c, col) => { c.fillStyle = col; c.fillRect(0, 0, W, HH); };
  function tileBg(c) { bg(c, TILE); for (let k = 0; k < 14; k++) { line(c, [[k * 180 - 60, 0], [k * 180 - 60, HH]], 5, GROUT); line(c, [[0, k * 180], [W, k * 180]], 5, GROUT); } }
  function insertEye(c, t) { tileBg(c); F.dof(c, 10, (cc) => { rect(cc, -100, 100, 700, 700, MIRROR, 0, 10); });
    const tf = tapFace(t); c.save(); c.translate(470, 1060 + 110 * 4.6); c.scale(4.6, 4.6); c.translate(-TX, -CT); tap(c, 1, tf[0], tf[1], t); c.restore();
    if (t < 2.2) { const w = waveHands(t, 0.7); mittAt(c, 950 + w.hL[0] * 1.2 + 118, 1500 + w.hL[1] * 0.5 + 60, 110, -0.3); mittAt(c, 1060 + w.hR[0] * 1.2 + 92, 1620 + w.hR[1] * 0.5 + 70, 110, -0.2); }
    if (t > 14.8 && t < 15.5) { const k = win(t, T.wide, T.wide + 0.5); c.save(); c.globalAlpha = k * 0.5; for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + t; line(c, [[540 + Math.cos(a) * 700, 1400 + Math.sin(a) * 700], [540 + Math.cos(a) * (560 - 200 * k), 1400 + Math.sin(a) * (560 - 200 * k)]], 6, '#ffffff'); } c.restore(); } }
  function bigFace(c, x, y, s, face, t, o = {}) { Z.head(c, x, y, s, face, t, o); }
  function insertNozzle(c, t) { // looking down out of the nozzle at his upturned face
    bg(c, TILE); const u = win(t, 9.6, T.splat);
    bigFace(c, 540, 1120, 5.2, { eyes: 'wide', brows: [0.3, 0.3, 6, 6], mouth: 'flat' }, t, { look: [0, -10] });
    F.zoomLines(c, 540, 960, t, { n: 22, color: 'rgba(255,255,255,0.45)' });
    F.reticle(c, 540, 1000, 520, 520, win(t, 9.6, 9.85), { color: 'rgba(255,255,255,0.95)' });
    // the nozzle rim framing the shot (dark ring)
    c.save(); c.beginPath(); c.rect(0, 0, W, HH); c.arc(540, 980, 700, 0, TAU, true); c.fillStyle = 'rgba(40,48,58,0.85)'; c.fill('evenodd'); c.restore();
    if (t > T.splat - 0.06) F.flash(c, W, HH, win(t, T.splat - 0.06, T.splat), t); }
  function insertMyEye(c, t) { tileBg(c); const s = 7.5; c.save(); c.translate(560, 1000); bigFace(c, 0, 0, s, { eyes: 'glare', brows: [-0.6, -0.6, -6, -6], mouth: 'flat' }, t, { look: [-10, 0] }); foamOn(c, 0, 0, 82 * s * 1.05, t); c.restore();
    // eye poking out of the foam + a sweat drop sliding down the foam
    ell(c, 420, 880, 120, 120, '#ffffff', 10); ell(c, 380, 880, 52, 52, INK, 0); line(c, [[300, 740], [520, 780]], 16);
    const u = eio(win(t, T.sweat, T.sweat + 0.35)); c.save(); c.translate(640, 760 + 220 * u); c.beginPath(); c.moveTo(0, -60); c.quadraticCurveTo(40, 10, 0, 40); c.quadraticCurveTo(-40, 10, 0, -60); c.fillStyle = '#a8dcff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); c.restore(); }
  function insertTapPov(c, t) { tileBg(c); const s = 6.2 + 0.6 * win(t, 16.0, 16.6); c.save(); c.translate(540, 1040); bigFace(c, 0, 0, s, { eyes: 'wide', brows: [0.3, 0.3, 8, 8], mouth: 'o' }, t, { look: [0, 0] }); foamOn(c, 0, 0, 82 * s * 1.05, t);
    ell(c, -150, -40, 80, 80, '#ffffff', 9); ell(c, 150, -40, 80, 80, '#ffffff', 9); ell(c, -150, -40, 26, 26, INK, 0); ell(c, 150, -40, 26, 26, INK, 0); c.restore();
    c.save(); c.fillStyle = 'rgba(255,40,40,0.06)'; c.fillRect(0, 0, W, HH); c.restore();
    F.zoomLines(c, 540, 1000, t, { n: 26, color: 'rgba(255,255,255,0.5)' }); F.reticle(c, 540, 980, 620, 620, win(t, 16.0, T.lock), { color: 'rgba(255,80,80,0.95)' });
  }
  function insertFlyIn(c, t) { tileBg(c); F.dof(c, 10, (cc) => rect(cc, 0, 200, 800, 600, MIRROR, 0, 10));
    const tf = tapFace(t); c.save(); c.translate(500, 1500); c.scale(4.2, 4.2); c.translate(-SPX + 40, -SPY); tap(c, 1, tf[0], tf[1], t); c.restore();
    const u = eout(win(t, ...T.flyIn)); fly(c, lerp(1150, 620, u) + Math.sin(t * 17) * 60 * (1 - u), lerp(700, 1380, u) + Math.cos(t * 13) * 50 * (1 - u), 7, t, { flip: -1, rest: u >= 1 }); }
  function insertFlyOff(c, t) { tileBg(c); F.dof(c, 10, (cc) => rect(cc, 0, 200, 800, 600, MIRROR, 0, 10));
    const tf = tapFace(t); c.save(); c.translate(500, 1500); c.scale(4.2, 4.2); c.translate(-SPX + 40, -SPY); tap(c, 1, tf[0], tf[1], t); c.restore();
    const go = t > T.flyOff, u = win(t, T.flyOff, T.flyOff + 0.3);
    fly(c, 620 + (go ? u * 700 : 0), 1380 - (go ? u * 900 : 0), 7, t, { flip: -1, rest: !go, rub: !go, lookX: 1.5 }); }
  function insertCup(c, t) { tileBg(c); const tf = tapFace(t); c.save(); c.translate(360, 1700); c.scale(4.4, 4.4); c.translate(-TX, -(CT - 110)); tap(c, 1, tf[0], tf[1], t); c.restore();
    const op = eout(win(t, T.open, T.open + 0.2)); c.save(); c.translate(850, 1250);
    line(c, [[120, 80], [400, 600]], 90); line(c, [[120, 80], [400, 600]], 64, '#1d1d22');
    ell(c, 0, 20 + op * 40, 170, 110, '#ffffff', 9, 0.15); ell(c, 10, -30 - op * 60, 165, 100, '#ffffff', 9, -0.2);
    if (op > 0.2) fly(c, -60, -10, 6, t, { flip: -1, rest: 1, lookX: -1 }); c.restore(); }

  // ---------------- frame ----------------
  const badgeStr = 'me vs the automatic sink';
  function badge(c) { c.save(); c.font = '700 54px "Fredoka"'; const w = c.measureText(badgeStr).width + 80; c.shadowColor = 'rgba(0,0,0,.25)'; c.shadowBlur = 14; c.fillStyle = 'rgba(255,255,255,0.96)'; c.beginPath(); c.roundRect(540 - w / 2, 170, w, 92, 46); c.fill(); c.shadowBlur = 0; c.fillStyle = INK; c.textAlign = 'center'; c.fillText(badgeStr, 540, 234); c.restore(); }
  const FG = { 2: 'L', 14: 'R', 28: 'R' };
  const INS = { eye: insertEye, nozzle: insertNozzle, myeye: insertMyEye, tappov: insertTapPov, flyin: insertFlyIn, flyoff: insertFlyOff, cup: insertCup };
  const PUNCH = { 3: [T.gush, 0.15], 11: [T.splat, 0.3], 18: [T.jet, 0.12], 19: [T.wall, 0.15], 26: [T.mega, 0.4], 29: [T.clap, 0.12], 35: [T.sneakOn, 0.12] };
  function frame(ctx, Wc, Hc, t) { ctx.save(); ctx.scale(Wc / W, Hc / HH); let i = 0; while (i < SH.length - 1 && t >= CUT[i + 1]) i++;
    const s = SH[i], u = (t - CUT[i]) / (CUT[i + 1] - CUT[i]);
    if (typeof s === 'string') { ctx.save(); const dz = 1 + 0.05 * u; ctx.translate(540, 960); ctx.scale(dz, dz); ctx.translate(-540, -960); INS[s](ctx, t); ctx.restore(); F.light(ctx, W, HH, 'indoor', t, LITE); }
    else { const e = eio(u); ctx.save(); let fx = lerp(s[1], s[4], e), fy = lerp(s[2], s[5], e), z = lerp(s[3], s[6], e);
      if (PUNCH[i]) z += PUNCH[i][1] * eout(win(t, PUNCH[i][0], PUNCH[i][0] + 0.12));
      cam(ctx, fx, fy, z, s[7], t, hitShake(t)); world(ctx, t); ctx.restore();
      if (FG[i] === 'L') F.fgHead(ctx, -60, 1640, 180, t); if (FG[i] === 'R') F.fgHead(ctx, 1130, 1580, 220, t, { color: 'rgba(60,70,76,0.9)' });
      F.light(ctx, W, HH, 'indoor', t, LITE); F.grade(ctx, W, HH, 'rgba(255,190,140,0.08)', 'rgba(40,70,120,0.04)'); }
    for (const ct of [STARTS.nozzle, T.splat, T.jet, STARTS.flyin, STARTS.cup]) if (t > ct - 0.05 && t < ct + 0.05) F.flash(ctx, W, HH, (t - ct + 0.05) / 0.1, t);
    badge(ctx); ctx.restore(); }
  function explainer(ctx, Wc, Hc, t) { return frame(ctx, Wc, Hc, Math.min(DURATION - 1e-3, t)); }
  function scoreSound(k) { }
  window.BEATS = SH.map((_, i) => ({ id: 'shot' + (i + 1), s: CUT[i], e: CUT[i + 1] }));
  window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
  window.thumbnail = (ctx, Wc, Hc) => frame(ctx, Wc, Hc, 10.5);
  window.__CUTS = CUT; window.__T = T;
})();
