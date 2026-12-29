// ===== Zorbly Short: Why Do Moths Circle Your Lamp? Watercolor Brush look (ink and wash on warm paper; summer-night porch palette:
// indigo night, slate-blue clapboards, warm lamp cream, dusty umber moth with one marigold accent = the yellow underwing).
(function () {
PH = __PH__; DURATION = PH[PH.length - 1].e + 1.0;
const W_ = VW, HH = VH, sin = Math.sin, cos = Math.cos, PI = Math.PI;
const w = (i, word, n) => wordT(i, word, n || 0);
Object.assign(C, { nt: '#26304A', ntL: '#3E4C6C', ntD: '#181F33', wall: '#4C5B78', wallD: '#36425C', wallL: '#6A7A96', lampL: '#F7E7BA', lampC: '#F2D488', lampD: '#D9A957',
  brass: '#A9824A', brassD: '#6F5232', moth: '#8F6D4D', mothD: '#5C4433', mothL: '#C8A880', fur: '#DCC6A2', under: '#E3952B', underD: '#3A2A22', eye: '#2A2321',
  grassN: '#33493F', grassL: '#557060', sheet: '#F4ECD8', hot: '#EDA632', dark: '#2A2424', white: '#FBF8F1', mist: '#E9E0CC' });
const CUT = { hook: 0, moon: w(1, 'people') - 0.1, eq: w(1, 'lamps') - 0.12, untested: w(2, 'nobody') - 0.1, lab: w(3, 'in') - 0.1, film: w(3, 'filmed') - 0.12, fps: w(3, 'slow') - 0.12,
  back: w(4, 'a') - 0.1, bright: w(4, 'brightest') - 0.1, sky: w(5, 'for') - 0.1, up: w(6, 'its') - 0.1, lamp: w(7, 'but') - 0.12, here: w(7, 'right') - 0.1,
  tilt: w(8, 'so') - 0.1, orbit: w(8, 'circles') - 0.1, orbit2: w(8, 'circles', 1) - 0.1, stall: w(9, 'some') - 0.1, below: w(10, 'and') - 0.1, flip: w(10, 'flip') - 0.15,
  far: w(11, 'one') - 0.1, dist: w(11, 'eightyfive') - 0.1, two: w(12, 'only') - 0.1, close: w(13, 'lamps') - 0.1, fix: w(14, 'a') - 0.1, sheet: w(14, 'sheet') - 0.12,
  fine: w(15, 'under') - 0.1, ask: w(16, 'so') - 0.1, loop: DURATION - 0.45 };
// ---------- camera: slow push between z0 and z1 about (cx, cy) + drift, optional punch at pt, optional shake at sh
function cam(ctx, t, a, b, o = {}) { const u = eio(clamp((t - a) / Math.max(0.1, b - a))), z = lerp(o.z0 || 1.04, o.z1 || 1.1, u) * (1 + (o.pt ? 0.3 * Math.exp(-Math.pow((t - o.pt) * 4.5, 2)) * (t > o.pt - 0.15 ? 1 : 0.4) : 0)), cy = clamp(o.cy || 960, 960 / z, VH - 960 / z), cx = clamp(o.cx || 540, 540 / z, VW - 540 / z);
  const shk = o.sh && t > o.sh ? Math.exp(-(t - o.sh) * 7) * 22 : 0;
  const dx = sin(t * 0.37 + a) * 10 + (o.px || 0) * u + shk * sin(t * 61), dy = cos(t * 0.29 + a) * 8 + (o.py || 0) * u + shk * cos(t * 53); ctx.translate(540 + dx, 960 + dy); ctx.scale(z, z); ctx.rotate(sin(t * 0.21) * 0.003 + (o.roll || 0)); ctx.translate(-cx, -cy); }
function lab(ctx, s, x, y, px, o = {}) { const k = o.k == null ? 1 : o.k; if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(k, k); ctx.font = `400 ${px}px "Archivo Black"`; let mw = ctx.measureText(s).width; const mx = o.max || 940; if (mw > mx) { const f = mx / mw; ctx.scale(f, f); } ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = px * 0.24; ctx.strokeStyle = o.st || C.dark; ctx.strokeText(s, 0, 0); ctx.fillStyle = o.c || C.white; ctx.fillText(s, 0, 0); ctx.restore(); }
// a hand-written field note on a paper halo, written on left to right, with a pen leader to (lx, ly)
function note(ctx, s, x, y, p, o = {}) { if (p <= 0) return; const px = o.px || 62; ctx.save(); font(ctx, F.script, px, 700); const wd = ctx.measureText(s).width; ctx.beginPath(); ctx.rect(x - wd / 2 - 30, y - px, (wd + 60) * clamp(p * 1.6), px * 2); ctx.clip();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = px * 0.3; ctx.strokeStyle = o.halo || 'rgba(245,238,222,0.92)'; ctx.strokeText(s, x, y); ctx.fillStyle = o.c || C.ink; ctx.fillText(s, x, y); ctx.restore();
  if (o.lx != null) { const q = clamp(p * 1.4 - 0.3); if (q > 0) L(ctx, [[x + (o.ax || 0), y + px * 0.55], [lerp(x + (o.ax || 0), o.lx, q), lerp(y + px * 0.55, o.ly, q)]], 4, o.c || C.ink); if (q >= 1) S(ctx, ell(o.lx, o.ly, 8), o.c || C.ink, { lw: 0 }); } }
const S_ = {};
// ============ the moth ============
// front view (head-on, back = local -y). o.roll: body roll, o.flap speed, o.eyes, o.face ('o' surprised, 'x' dizzy), o.s scale
function mothF(ctx, x, y, s, t, o = {}) { const fl = sin(t * (o.fs || 15) + x * 0.01), up = o.still ? 0.2 : fl; g(ctx, x, y, s, (c) => { c.rotate(o.roll || 0);
  for (const sd of [-1, 1]) { c.save(); c.scale(sd, 1); c.rotate(-0.25 - up * 0.32);
    S(c, 'M18 8 Q120 70 196 64 Q236 52 214 10 Q170 -22 26 -6Z', C.under, { lw: 4, seed: 3 }); curve(c, 'M150 56 Q190 52 206 30', 9, C.underD);
    S(c, 'M16 -6 Q90 -92 222 -96 Q268 -88 256 -40 Q232 0 160 18 Q80 26 20 10Z', C.moth, { lw: 4.5, seed: 5 });
    curve(c, 'M70 -40 Q130 -70 200 -66 M90 -6 Q150 -24 226 -36', 4, C.mothD); S(c, ell(150, -42, 16, 11, -0.3), C.mothL, { lw: 2.5 }); c.restore(); }
  S(c, ell(0, -10, 44, 62), C.fur, { lw: 4.5, seed: 7 }); for (let i = 0; i < 7; i++) curve(c, `M${-34 + i * 11} -64 q4 -12 8 0`, 3, C.mothD);
  S(c, ell(0, 58, 30, 36), C.mothL, { lw: 4 }); for (let i = 0; i < 3; i++) curve(c, `M-24 ${70 + i * 14} Q0 ${78 + i * 14} 24 ${70 + i * 14}`, 3, C.mothD);
  const ey = o.eyes === 'wide' ? 1.25 : 1; for (const sd of [-1, 1]) { S(c, ell(sd * 26, -4, 20 * ey, 22 * ey), C.eye, { lw: 3 }); flat(c, ell(sd * 26 - 6, -12, 6, 7), C.white, 0.9); if (o.face === 'x') { L(c, [[sd * 26 - 10, -14], [sd * 26 + 10, 6]], 5, C.white); L(c, [[sd * 26 + 10, -14], [sd * 26 - 10, 6]], 5, C.white); } }
  if (o.face === 'o') S(c, ell(0, 30, 9, 11), C.eye, { lw: 2 }); else curve(c, 'M-10 28 Q0 34 10 28', 3.5, C.eye);
  for (const sd of [-1, 1]) { const sw = sin(t * 3 + sd) * 0.06; c.save(); c.translate(sd * 14, -64); c.rotate(sd * (0.42 + sw)); curve(c, 'M0 0 Q-6 -60 6 -118', 5, C.mothD); for (let k = 1; k < 9; k++) { const yy = -k * 13, len = 16 - Math.abs(k - 4) * 2; L(c, [[k * 0.8 - 2, yy], [k * 0.8 - 2 - len * 0.7, yy - len * 0.6]], 2.6, C.mothD); L(c, [[k * 0.8 - 2, yy], [k * 0.8 - 2 + len * 0.7, yy - len * 0.6]], 2.6, C.mothD); } c.restore(); } }); }
// top view (dorsal): head = local -y
function mothT(ctx, x, y, s, t, rot = 0, o = {}) { const fl = o.still ? 0.9 : 0.72 + 0.28 * sin(t * (o.fs || 16) + x * 0.01); g(ctx, x, y, s, (c) => { c.rotate(rot);
  for (const sd of [-1, 1]) { c.save(); c.scale(sd * fl, 1);
    S(c, 'M10 10 Q90 30 150 110 Q150 160 96 150 Q40 120 8 60Z', C.under, { lw: 4, seed: 2 }); curve(c, 'M40 120 Q100 150 140 118', 10, C.underD);
    S(c, 'M10 -40 Q110 -70 230 -20 Q250 10 220 60 Q150 100 60 90 Q20 60 10 10Z', C.moth, { lw: 4.5, seed: 4 });
    curve(c, 'M40 -20 Q120 -30 200 0 M50 30 Q120 40 200 40', 4, C.mothD); S(c, ell(150, 10, 18, 12, 0.2), C.mothL, { lw: 2.5 }); flat(c, ell(110, 52, 14, 9), C.mothD, 0.7); c.restore(); }
  S(c, ell(0, 40, 26, 92), C.mothL, { lw: 4, seed: 9 }); for (let i = 0; i < 5; i++) curve(c, `M-20 ${70 + i * 20} Q0 ${76 + i * 20} 20 ${70 + i * 20}`, 3, C.mothD);
  S(c, ell(0, -40, 34, 36), C.fur, { lw: 4 }); S(c, ell(0, -86, 22, 18), C.mothD, { lw: 3.5 }); for (const sd of [-1, 1]) { S(c, ell(sd * 15, -92, 9, 9), C.eye, { lw: 2 }); c.save(); c.translate(sd * 10, -100); c.rotate(sd * 0.5 + sin(t * 3) * 0.04); curve(c, 'M0 0 Q-4 -50 8 -96', 4.5, C.mothD); for (let k = 1; k < 7; k++) { L(c, [[1, -k * 13], [-9, -k * 13 - 9]], 2.4, C.mothD); L(c, [[1, -k * 13], [11, -k * 13 - 9]], 2.4, C.mothD); } c.restore(); } }); }
// side view, facing right, back = local -y. o.rot rotates the whole body (back toward the light), o.fs flap speed
function mothS(ctx, x, y, s, t, o = {}) { const f = o.still ? 0.8 : 0.25 + 0.75 * sin(t * (o.fs || 14) + x * 0.01); g(ctx, x, y, s, (c) => { c.rotate(o.rot || 0);
  c.save(); c.translate(-6, -26); c.scale(1, Math.max(0.2, f * 0.8 + 0.2)); S(c, 'M0 0 Q-30 -70 -110 -96 Q-150 -84 -130 -50 Q-80 -10 -10 10Z', C.under, { lw: 4, seed: 2 }); curve(c, 'M-60 -70 Q-110 -84 -126 -60', 8, C.underD); c.restore();
  S(c, ell(-84, 12, 88, 34, 0.08), C.mothL, { lw: 4.5, seed: 6 }); for (let i = 0; i < 5; i++) curve(c, `M${-140 + i * 26} -12 Q${-146 + i * 26} 12 ${-140 + i * 26} 38`, 3, C.mothD);
  for (let i = 0; i < 3; i++) { const lg = sin(t * 4 + i) * 0.1; L(c, [[-14 + i * 22, 30], [-24 + i * 22 + lg * 40, 74], [-34 + i * 22, 96]], 5, C.mothD); }
  S(c, ell(4, 0, 50, 44), C.fur, { lw: 4.5, seed: 8 }); for (let i = 0; i < 6; i++) curve(c, `M${-34 + i * 13} -40 q4 -12 8 0`, 3, C.mothD);
  S(c, ell(58, 10, 30, 28), C.mothD, { lw: 4 }); S(c, ell(68, 4, 17, 18), C.eye, { lw: 2.5 }); flat(c, ell(63, -2, 5, 6), C.white, 0.9);
  c.save(); c.translate(62, -16); c.rotate(sin(t * 3) * 0.05); curve(c, 'M0 0 Q30 -60 92 -96', 5, C.mothD); for (let k = 1; k < 8; k++) { const px = k * 11, py = -k * 12.5 + k * k * 0.3; L(c, [[px, py], [px - 10, py - 14]], 2.6, C.mothD); L(c, [[px, py], [px + 12, py - 6]], 2.6, C.mothD); } c.restore();
  c.save(); c.translate(0, -30); c.scale(1, f); S(c, 'M0 0 Q-40 -130 -168 -186 Q-212 -166 -192 -118 Q-120 -36 -16 12Z', C.moth, { lw: 4.5, seed: 4 }); curve(c, 'M-40 -60 Q-110 -120 -170 -150 M-30 -20 Q-110 -60 -180 -110', 4, C.mothD); S(c, ell(-110, -100, 16, 11, 0.6), C.mothL, { lw: 2.5 }); c.restore(); }); }
// a BACK arrow out of the moth's back, along its body roll r
function backArrow(ctx, mx, my, r, s, q, o = {}) { const a0 = 70 * s, a1 = (o.len || 330) * s, ux = mx + Math.sin(r) * a0, uy = my - Math.cos(r) * a0, vx = mx + Math.sin(r) * a1, vy = my - Math.cos(r) * a1; arrow(ctx, ux, uy, lerp(ux, vx, eout(clamp(q))), lerp(uy, vy, eout(clamp(q))), q, { col: C.hot, w: 15, bend: 0 }); if (o.label !== false && q > 0.3) tag(ctx, 'BACK', vx + Math.cos(r) * 110, vy + Math.sin(r) * 110, pop(NOW, o.lt || 0), { px: 44, col: C.lampL }); }
// a dashed painted trail along points
function trail(ctx, pts, col = C.lampL, lw = 7, a = 0.7) { ctx.save(); ctx.globalAlpha *= a; ctx.setLineDash([22, 20]); ctx.lineDashOffset = -NOW * 60; ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore(); }
// orbit in the picture plane around (cx, cy): returns [x, y, roll] with the moth's back facing the lamp
const orb = (t, cx, cy, R, sp, ph = 0, e = 0.78) => { const a = t * sp + ph, x = cx + cos(a) * R, y = cy + sin(a) * R * e; return [x, y, Math.atan2(cx - x, -(cy - y))]; };
function orbitTrail(ctx, t, cx, cy, R, sp, ph, e = 0.78, n = 40, span = 2.6) { const pts = []; for (let i = 0; i <= n; i++) { const [x, y] = orb(t - span * (1 - i / n) / Math.abs(sp) * 1.0, cx, cy, R, sp, ph, e); pts.push([x, y]); } trail(ctx, pts); }
// ============ places ============
// warm light painted as soft washes (paper left light), never a glow
function halo(ctx, x, y, r, k = 1) { ctx.save(); for (let i = 5; i >= 0; i--) { ctx.globalAlpha = 0.06 * k; flat(ctx, (p) => { const n = 30, R = r * (0.32 + i * 0.16); for (let j = 0; j <= n; j++) { const a = j / n * TAU, rr = R * (1 + 0.045 * sin(a * 4 + i * 2 + NOW * 0.6) + 0.03 * sin(a * 9 + i)); j ? p.lineTo(x + cos(a) * rr, y + sin(a) * rr) : p.moveTo(x + cos(a) * rr, y + sin(a) * rr); } p.closePath(); }, i < 2 ? C.lampL : C.lampC); } ctx.restore(); }
function porchWall(ctx, t, o = {}) { ctx.fillStyle = C.wallD; ctx.fillRect(-60, -60, VW + 120, VH + 120); for (let i = 0; i < 20; i++) { const y = i * 104 - 20; flat(ctx, box(-60, y, VW + 120, 96), i % 2 ? C.wall : shadeHex(C.wall, -0.06)); L(ctx, [[-60, y + 96], [VW + 60, y + 96 + sin(i) * 4]], 3, C.wallD); }
  // window with night sky at the right
  if (o.win !== false) { const wx = o.wx || 780; S(ctx, box(wx, 230, 420, 560, 8), C.nt, { lw: 6 }); stars(ctx, t, 8, 700, 11); flat(ctx, box(wx + 196, 230, 20, 560), C.wallD); flat(ctx, box(wx, 500, 420, 20), C.wallD); }
  if (o.door !== false) { S(ctx, box(-80, 980, 300, 1000, 6), shadeHex(C.wall, -0.25), { lw: 6 }); S(ctx, ell(170, 1460, 16), C.brass, { lw: 3 }); } }
function lantern(ctx, x, y, s, t, o = {}) { const k = o.k == null ? 1 : o.k; halo(ctx, x, y + 40 * s, 900 * s, 1.15 * k); g(ctx, x, y, s, (c) => { L(c, [[-170, -190], [-170, -40]], 26, C.brassD); L(c, [[-170, -120], [-40, -120]], 16, C.brassD); S(c, box(-210, -230, 80, 220, 10), C.brass, { lw: 4 });
  S(c, 'M-90 -160 L90 -160 L60 -210 L-60 -210Z', C.brassD, { lw: 4 }); S(c, box(-80, -160, 160, 250, 12), C.lampL, { lw: 5, seed: 3 }); S(c, ell(0, -20, 46, 62), '#FFF3D0', { lw: 3 });
  L(c, [[-80, -80], [80, -80]], 6, C.brassD); L(c, [[0, -160], [0, 90]], 5, C.brassD); S(c, 'M-100 90 L100 90 L70 130 L-70 130Z', C.brassD, { lw: 4 }); }); }
function nightSky(ctx, t, o = {}) { night(ctx, t, { fy: o.fy || 1450, sky: o.sky || C.nt, mx: o.mx || 780, my: o.my || 360, n: 40, floor: o.floor || C.grassN }); if (o.hills !== false) { hills(ctx, (o.fy || 1450) - 120, shadeHex(C.ntL, 0.1), 3, 90); hills(ctx, (o.fy || 1450) - 30, C.grassL, 5, 70); torn(ctx, (o.fy || 1450) + 40, C.grassN, { seed: 7 }); }
  for (let i = 0; i < 14; i++) { const gx = hsh(i, 3) * VW, gy = (o.fy || 1450) + 120 + hsh(i, 5) * 300, sw = sin(t * 1.3 + i) * 10; curve(ctx, `M${gx} ${gy} q${sw} -60 ${sw * 2 + 10} -110 M${gx + 14} ${gy} q${sw} -50 ${sw * 2 - 14} -90`, 5, C.grassL); } }
const groundLamp = (ctx, x, y, s, t) => { halo(ctx, x, y - 60 * s, 900 * s, 1.1); g(ctx, x, y, s, (c) => { S(c, 'M-420 40 L420 40 L330 -30 L-330 -30Z', C.sheet, { lw: 5, seed: 6 }); S(c, box(-60, -130, 120, 110, 14), C.greyD, { lw: 4 }); S(c, ell(0, -140, 54, 30), '#FFF3D0', { lw: 3 }); for (let i = 0; i < 4; i++) L(c, [[-40 + i * 26, -150], [-80 + i * 52, -330]], 5, 'rgba(247,231,186,0.6)'); }); };
const flyer = (ctx, t, i, cx, cy, R) => { const a = t * (0.6 + hsh(i, 2) * 0.5) + i * 2.1; mothT(ctx, cx + cos(a) * R * (0.4 + hsh(i, 4) * 0.6), cy + sin(a * 1.3) * R * 0.25, 0.22 + hsh(i, 6) * 0.1, t + i, a + PI / 2); };
// ============ shots ============
// HOOK at t = 0: a big moth caught in orbit round a porch lantern, its painted dashed loop already drawn
const HOOKB = (ctx, t) => { porchWall(ctx, t); lantern(ctx, 570, 1060, 1.8, t); orbitTrail(ctx, t, 560, 1080, 420, 1.7, 0.6, 0.72);
  const [x, y, r] = orb(t, 560, 1080, 420, 1.7, 0.6, 0.72); mothF(ctx, x, y, 1.25, t, { roll: r, eyes: 'wide', face: 'o' }); };
S_.hook = (ctx, t) => { cam(ctx, t, 0, CUT.moon, { z0: 1.0, z1: 1.06, cy: 980, pt: w(0, 'trap') }); HOOKB(ctx, t); };
// the moon idea: the moth hangs between the lamp (down) and the moon (up), a question in pen
S_.moon = (ctx, t) => { const a = CUT.moon; cam(ctx, t, a, CUT.eq, { z0: 1.06, z1: 1.0, cy: 960 }); nightSky(ctx, t, { mx: 760, my: 420, fy: 1500 });
  lantern(ctx, 250, 1240, 0.85, t); mothF(ctx, 560 + sin(t * 1.6) * 30, 900 + cos(t * 1.2) * 20, 0.9, t, { roll: sin(t * 1.4) * 0.25 }); note(ctx, 'the moon?', 760, 610, win(t, w(1, 'moon') - 0.3, w(1, 'moon') + 0.3), { lx: 760, ly: 500, px: 70 }); };
// lamp = moon? the two side by side on a journal page
S_.eq = (ctx, t) => { const a = CUT.eq; cam(ctx, t, a, CUT.untested, { z0: 1.0, z1: 1.08, cy: 900 }); ctx.fillStyle = C.paper; ctx.fillRect(-60, -60, VW + 120, VH + 120); S(ctx, box(70, 380, 940, 1050, 18), C.ntL, { lw: 6, seed: 4 }); stars(ctx, t, 14, 1300, 4);
  lantern(ctx, 300, 900, 0.9, t); moon(ctx, 790, 820, 150 * ghost(t, w(1, 'moon') - 0.2)); lab(ctx, '=', 545, 830, 170, { c: C.lampL, k: pop(t, a + 0.15) }); lab(ctx, '?', 545, 1080, 190, { c: C.hot, k: pop(t, w(1, 'moon') - 0.1), rot: 0.1 }); };
// nobody tested it: the old theory card gets an UNTESTED stamp
S_.untested = (ctx, t) => { const a = CUT.untested; cam(ctx, t, a, CUT.lab, { z0: 1.02, z1: 1.1, cy: 940, pt: w(2, 'tested') }); ctx.fillStyle = '#D8CBAE'; ctx.fillRect(-60, -60, VW + 120, VH + 120); for (let i = 0; i < 12; i++) L(ctx, [[-60, i * 170], [VW + 60, i * 170 - 60]], 3, 'rgba(90,64,40,0.22)');
  g(ctx, 540, 930, 1, (c) => { c.rotate(-0.04); S(c, box(-420, -470, 840, 900, 10), C.paper, { lw: 5, seed: 2 }); for (let i = 0; i < 9; i++) L(c, [[-370, -300 + i * 80], [370, -300 + i * 80]], 2.5, 'rgba(62,107,143,0.35)', { solid: true });
    txt(c, 'Why moths', 0, -380, 74, { f: F.slab, c: C.ink }); txt(c, 'circle lamps:', 0, -300, 74, { f: F.slab, c: C.ink }); txt(c, '"They think', 0, -130, 70, { f: F.script, c: C.royD }); txt(c, "it's the moon.\"", 0, -40, 70, { f: F.script, c: C.royD }); moon(c, 0, 190, 110); mothT(c, 210, 260, 0.3, t, -0.6); });
  stamp(ctx, 'UNTESTED', 560, 1180, t < w(2, 'tested') - 0.05 ? 0 : pop(t, w(2, 'tested') - 0.05), { px: 120, col: C.redD, rot: -0.12 }); };
// 2024: a high-speed camera on a tripod aims at a bulb in a dark test room; the moth wears tiny tracking dots
function camRig(ctx, x, y, s, t) { g(ctx, x, y, s, (c) => { for (const a of [-0.35, 0, 0.35]) L(c, [[0, 0], [sin(a) * 300, 420]], 14, C.dark); S(c, box(-190, -170, 300, 170, 18), C.greyD, { lw: 5 }); S(c, box(110, -140, 120, 110, 10), C.dark, { lw: 4 }); S(c, ell(240, -85, 50), C.ink, { lw: 4 }); S(c, ell(240, -85, 30), C.ntL, { lw: 3 }); flat(c, ell(230, -96, 9), C.white, 0.8); flat(c, ell(-150, -140, 10), t % 0.5 < 0.25 ? C.red : C.redD); }); }
S_.lab = (ctx, t) => { const a = CUT.lab; cam(ctx, t, a, CUT.film, { z0: 1.02, z1: 1.1, cy: 980 }); ctx.fillStyle = C.ntD; ctx.fillRect(-60, -60, VW + 120, VH + 120); flat(ctx, box(-60, 1350, VW + 120, 700), shadeHex(C.ntD, 0.15));
  halo(ctx, 620, 760, 700, 1.0); S(ctx, ell(620, 760, 60, 74), '#FFF3D0', { lw: 4 }); L(ctx, [[620, 680], [620, -60]], 6, C.greyD);
  const [x, y, r] = orb(t, 620, 760, 260, 2.2, 1.4, 0.7); mothF(ctx, x, y, 0.8, t, { roll: r }); for (const [dx, dy] of [[-20, -50], [20, -50], [0, 10]]) flat(ctx, ell(x + dx * 0.8, y + dy * 0.8, 8), C.white);
  camRig(ctx, 330, 1250, 1.05, t); chip(ctx, '2024', pop(t, w(3, '2024') - 0.1), { y: 200, col: C.redD }); note(ctx, 'scientists', 330, 1720, win(t, w(3, 'scientists') - 0.2, w(3, 'scientists') + 0.4), { c: C.lampL, halo: 'rgba(24,31,51,0.85)' }); };
// filmed: a strip of frames runs past, each frame the moth a little more rolled
S_.film = (ctx, t) => { const a = CUT.film; cam(ctx, t, a, CUT.fps, { z0: 1.0, z1: 1.06, cy: 960 }); ctx.fillStyle = C.ntD; ctx.fillRect(-60, -60, VW + 120, VH + 120);
  const off = -((t - a) * 260) % 380; g(ctx, 540, 960, 1, (c) => { c.rotate(-0.12); S(c, box(-300, -1300, 600, 2600, 0), C.dark, { lw: 0 }); for (let i = -5; i < 6; i++) { const yy = i * 380 + off; for (const sx of [-260, 230]) for (let k = 0; k < 4; k++) flat(c, box(sx, yy - 170 + k * 90, 30, 50, 6), C.mist, 0.8);
    S(c, box(-200, yy - 170, 400, 340, 8), C.ntL, { lw: 4 }); halo(c, -120, yy - 90, 160, 0.9); flat(c, ell(-120, yy - 90, 16), '#FFF3D0'); mothF(c, 40, yy + 30, 0.36, 0.1, { roll: ((i + 7) % 6) * 0.5, still: true }); } });
  note(ctx, 'frame by frame', 540, 1500, win(t, a + 0.2, a + 0.8), { c: C.lampL, halo: 'rgba(24,31,51,0.85)', px: 70 }); };
// 1,000 frames a second: a counter and a spinning shutter
S_.fps = (ctx, t) => { const a = CUT.fps; cam(ctx, t, a, CUT.back, { z0: 1.0, z1: 1.12, cy: 960 }); ctx.fillStyle = C.ntD; ctx.fillRect(-60, -60, VW + 120, VH + 120); halo(ctx, 300, 640, 700, 0.9); flat(ctx, ell(300, 640, 40, 50), '#FFF3D0');
  const ts = a + (t - a) * 0.12; for (let k = 3; k >= 1; k--) { ctx.save(); ctx.globalAlpha = 0.18; mothS(ctx, 600, 1060, 1.5, ts - k * 0.02, { rot: -0.5 }); ctx.restore(); } mothS(ctx, 600, 1060, 1.5, ts, { rot: -0.5 });
  lab(ctx, 'SLOW MOTION', 540, 420, 96, { c: C.lampC, k: pop(t, w(3, 'slow') - 0.05) }); const fr = Math.floor((t - a) * 500); txt(ctx, 'frame ' + fr, 540, 1420, 48, { f: F.mono, c: C.lampL }); };
// a moth keeps its back to the brightest thing: big head-on moth, arrow from its back up to a bright patch of sky
S_.back = (ctx, t) => { const a = CUT.back; cam(ctx, t, a, CUT.bright, { z0: 1.04, z1: 1.12, cy: 1000 }); nightSky(ctx, t, { mx: 540, my: 300, fy: 1520, hills: true });
  const my = 1100 + sin(t * 1.5) * 14; mothS(ctx, 560, my, 1.6, t, { rot: sin(t * 1.1) * 0.04 }); backArrow(ctx, 560, my, 0, 1.6, win(t, w(4, 'back') - 0.15, w(4, 'back') + 0.3), { lt: w(4, 'back'), len: 360 }); };
S_.bright = (ctx, t) => { const a = CUT.bright; cam(ctx, t, a, CUT.sky, { z0: 1.1, z1: 1.0, cy: 900 }); nightSky(ctx, t, { mx: 540, my: 420, fy: 1500 }); halo(ctx, 540, 420, 700, 0.8);
  const my = 1180 + sin(t * 1.5) * 14; mothS(ctx, 560, my, 1.1, t, {}); backArrow(ctx, 560, my, 0, 1.1, 1, { len: 520 }); sparkle(ctx, 540, 420, 90 * pop(t, w(4, 'brightest') - 0.05), C.lampL); note(ctx, 'brightest', 820, 280, win(t, w(4, 'brightest'), w(4, 'brightest') + 0.5), { c: C.lampL, halo: 'rgba(24,31,51,0.85)', px: 66 }); };
// for millions of years that was the sky: a wide night meadow, little moths all flying backs-up under the stars; camera tilts up on 'sky'
S_.sky = (ctx, t) => { const a = CUT.sky, tu = eio(win(t, w(5, 'the') - 0.2, w(5, 'sky') + 0.4)); cam(ctx, t, a, CUT.up, { z0: 1.0, z1: 1.0, cy: lerp(1120, 900, tu) }); nightSky(ctx, t, { mx: 300, my: 360, fy: 1380 });
  trees(ctx, 1400, 5, 0.9, 6, C.grassN); for (let i = 0; i < 7; i++) { const x = 140 + i * 130 + sin(t * 0.8 + i) * 30, y = 980 + hsh(i, 3) * 260 + sin(t * 1.1 + i * 2) * 20; mothF(ctx, x, y, 0.26 + hsh(i, 1) * 0.08, t + i, {}); L(ctx, [[x, y - 34], [x, y - 110]], 4, 'rgba(237,166,50,0.7)'); }
  lab(ctx, 'MILLIONS OF YEARS', 540, 640, 80, { c: C.lampL, k: pop(t, w(5, 'millions') - 0.1) }); };
// which way is up: a gust knocks the moth over, it rights itself with its back to the sky
S_.up = (ctx, t) => { const a = CUT.up, gust = win(t, a + 0.1, a + 0.7), back = eio(win(t, w(6, 'knows') - 0.2, w(6, 'up') - 0.1)); cam(ctx, t, a, CUT.lamp, { z0: 1.05, z1: 1.12, cy: 980, roll: (1 - back) * gust * 0.06 }); nightSky(ctx, t, { mx: 760, my: 300, fy: 1520 });
  for (let i = 0; i < 6; i++) { const q = ((t - a) * 1.4 + i / 6) % 1; ctx.save(); ctx.globalAlpha = (1 - back) * (1 - q) * 0.8; curve(ctx, `M${-100 + q * 1300} ${700 + i * 110} q120 -40 240 0`, 8, C.mist); ctx.restore(); }
  const roll = lerp(sin(gust * PI * 1.5) * 2.4 * (gust > 0 ? 1 : 0), 0, back); mothS(ctx, 560 + (1 - back) * gust * 120, 1080, 1.3, t, { rot: roll });
  if (t > w(6, 'up') - 0.2) { backArrow(ctx, 560, 1080, 0, 1.3, win(t, w(6, 'up') - 0.2, w(6, 'up') + 0.2), { label: false, len: 420 }); lab(ctx, 'UP', 560, 360, 150, { c: C.hot, k: pop(t, w(6, 'up')) }); } };
// but your lamp isn't up there: the moth flutters beside the porch lantern; 'right here' punches in on the lamp
S_.lamp = (ctx, t) => { const a = CUT.lamp; cam(ctx, t, a, CUT.tilt, { z0: 1.0, z1: 1.06, cy: 900 }); porchWall(ctx, t, { wx: 640 }); lantern(ctx, 330, 820, 1.2, t);
  mothF(ctx, 760 + sin(t * 2) * 30, 1180 + cos(t * 1.4) * 20, 0.8, t, { eyes: 'wide' }); note(ctx, 'sky', 850, 330, 1, { c: C.lampL, halo: 'rgba(24,31,51,0.85)', px: 60 }); cross(ctx, 850, 330, 70, win(t, w(7, 'isnt') - 0.1, w(7, 'there')), C.hot); };
S_.here = (ctx, t) => { const a = CUT.here; cam(ctx, t, a, CUT.tilt, { z0: 1.25, z1: 1.35, cy: 880, cx: 420, pt: w(7, 'here') }); porchWall(ctx, t, { wx: 640 }); lantern(ctx, 330, 820, 1.2, t); mothF(ctx, 640 + sin(t * 2) * 20, 1040, 0.8, t, { eyes: 'wide' });
  lab(ctx, '2 METERS AWAY', 420, 470, 64, { c: C.lampL, k: pop(t, w(7, 'here') - 0.05) }); };
// it tilts its back toward the lamp: arrow from its back swings round to point at the lantern
S_.tilt = (ctx, t) => { const a = CUT.tilt, q = eio(win(t, w(8, 'tilts') - 0.1, w(8, 'back') + 0.2)), r = -PI / 2 * q; cam(ctx, t, a, CUT.orbit, { z0: 1.02, z1: 1.1, cy: 940 }); porchWall(ctx, t, { win: false }); lantern(ctx, 250, 860, 1.15, t);
  const mx = 760, my = 1000; mothS(ctx, mx, my, 1.05, t, { rot: r }); backArrow(ctx, mx, my, r, 1.05, 1, { len: 300, label: true }); note(ctx, 'back to the light', 540, 420, q, { c: C.lampL, halo: 'rgba(30,38,58,0.85)', px: 64 }); };
// and circles: the orbit, trail painted; second 'circles' = wider shot, more moths caught
S_.orbit = (ctx, t) => { const a = CUT.orbit; cam(ctx, t, a, CUT.orbit2, { z0: 1.15, z1: 1.05, cy: 860 }); porchWall(ctx, t, { win: false }); lantern(ctx, 540, 820, 1.2, t); orbitTrail(ctx, t, 540, 820, 330, 2.4, 0, 0.7); const [x, y, r] = orb(t, 540, 820, 330, 2.4, 0, 0.7); mothF(ctx, x, y, 0.8, t, { roll: r });
  tag(ctx, 'ORBITING', 540, 380, pop(t, w(8, 'circles') - 0.05), { px: 56, col: C.lampL }); };
S_.orbit2 = (ctx, t) => { const a = CUT.orbit2; cam(ctx, t, a, CUT.stall, { z0: 1.0, z1: 0.96, cy: 900, pt: w(8, 'circles', 1) }); porchWall(ctx, t); lantern(ctx, 540, 820, 1.0, t);
  for (let i = 0; i < 3; i++) { const R = [300, 420, 220][i], sp = [3.0, -2.2, 3.6][i]; orbitTrail(ctx, t, 540, 820, R, sp, i * 2, 0.7, 36, 2.2); const [x, y, r] = orb(t, 540, 820, R, sp, i * 2, 0.7); mothF(ctx, x, y, [0.62, 0.5, 0.42][i], t + i, { roll: r }); }
  tag(ctx, 'ORBITING', 540, 300, 1, { px: 56, col: C.lampL }); };
// some climb so steeply they stall: back to the lamp below, it climbs, slows to a hover and drops
S_.stall = (ctx, t) => { const a = CUT.stall, st = w(9, 'stall'), up = eout(win(t, a, st)), dr = ein(win(t, st + 0.3, CUT.below)); cam(ctx, t, a, CUT.below, { z0: 1.0, z1: 1.06, cy: 960 }); porchWall(ctx, t, { win: false, door: false }); lantern(ctx, 280, 1180, 0.95, t);
  const my = 1250 - up * 640 + dr * 520, mx = 680 + up * 40 - dr * 60; trail(ctx, [[680, 1320], [mx, my + 160]]); mothS(ctx, mx, my, 0.85, t, { rot: -PI / 2 - 0.15 + dr * 2.2 + sin(t * 3) * 0.05, fs: lerp(16, 5, up) * (dr > 0 ? 2.6 : 1) });
  if (up < 0.95) for (let i = 0; i < 3; i++) L(ctx, [[mx - 30 + i * 30, my + 190], [mx - 30 + i * 30, my + 190 + 120 * (1 - up)]], 5, 'rgba(247,231,186,0.6)');
  const sp = dr > 0 ? 0 : Math.max(0.05, 1 - up); S(ctx, box(930, 520, 70, 600, 30), C.ntD, { lw: 4 }); flat(ctx, box(940, 530 + 580 * (1 - sp), 50, 580 * sp, 24), C.hot); txt(ctx, 'SPEED', 965, 1180, 40, { c: C.lampL }); tag(ctx, 'STALLING', 540, 330, pop(t, st - 0.05), { px: 56, col: C.lampL }); };
// and if the light is below them? a bulb on a sheet on the ground, shining up; a moth flies over it
S_.below = (ctx, t) => { const a = CUT.below; cam(ctx, t, a, CUT.flip, { z0: 1.0, z1: 1.1, cy: 1000 }); nightSky(ctx, t, { fy: 1250, mx: 860, my: 260, hills: false }); trees(ctx, 1270, 6, 0.8, 8, C.grassN); groundLamp(ctx, 540, 1420, 1.0, t);
  mothS(ctx, 300 + (t - a) * 140, 760 + sin(t * 2) * 20, 0.8, t, {}); lab(ctx, '?', 800, 640, 200, { c: C.hot, k: pop(t, w(10, 'below') - 0.05), rot: 0.12 }); };
// MID-POINT: they flip upside down to keep their backs to it, and crash into the ground
S_.flip = (ctx, t) => { const a = CUT.flip, fq = eio(win(t, w(10, 'flip') - 0.05, w(10, 'down') + 0.05)), dv = ein(win(t, w(10, 'down'), w(10, 'crash'))), hit = w(10, 'crash');
  cam(ctx, t, a, CUT.far, { z0: 1.05, z1: 1.15, cy: 1080, pt: hit, sh: hit, roll: fq * 0.04 }); nightSky(ctx, t, { fy: 1250, mx: 860, my: 260, hills: false }); trees(ctx, 1270, 6, 0.8, 8, C.grassN); groundLamp(ctx, 540, 1420, 1.0, t);
  const after = t > hit; if (after) burst(ctx, 520, 1400, 210 * pop(t, hit), C.hot); const mx = 520 + (1 - dv) * 40, my = after ? 1385 : lerp(800, 1385, dv); mothS(ctx, mx, my - 40, 0.85, t, { rot: PI * fq + (after ? 0.25 : 0) + dv * 0.5, fs: after ? 0 : 18, still: after }); if (fq > 0.3 && !after) backArrow(ctx, mx, my - 40, PI * fq + dv * 0.5, 0.85, 1, { len: 260, label: false });
  if (after) { const q = clamp((t - hit) * 2);  for (let i = 0; i < 4; i++) { const ag = t * 4 + i * TAU / 4; star(ctx, mx + cos(ag) * 110, 1250 + sin(ag) * 30, 18, C.hot); } ctx.save(); ctx.globalAlpha = 1 - q; flat(ctx, ell(mx, 1410, 200 * q + 40, 40), C.mist); ctx.restore(); }
  tag(ctx, 'UPSIDE DOWN', 540, 520, pop(t, w(10, 'upside') - 0.05), { px: 60, col: C.lampL }); };
// 85 meters away: moths let go at the near end of a long field, a lamp tiny at the far end; a measuring line runs up the field
S_.far = (ctx, t) => { cam(ctx, t, CUT.far, CUT.dist, { z0: 1.0, z1: 1.05, cy: 1100, py: -40 }); farB(ctx, t); };
S_.dist = (ctx, t) => { cam(ctx, t, CUT.dist, CUT.two, { z0: 1.12, z1: 1.2, cy: 980, cx: 700, py: -60 }); farB(ctx, t); };
const farB = (ctx, t) => { nightSky(ctx, t, { fy: 560, mx: 820, my: 230, hills: false, floor: C.grassN });
  for (let i = 0; i < 9; i++) { const y = 600 + i * i * 18; L(ctx, [[-60, y], [VW + 60, y]], 3, 'rgba(85,112,96,0.5)'); } halo(ctx, 540, 600, 260, 1.0); flat(ctx, ell(540, 598, 14), '#FFF3D0');
  S(ctx, box(330, 1260, 420, 200, 10), C.brownL, { lw: 5 }); S(ctx, box(330, 1230, 420, 40, 6), C.brown, { lw: 4 }); for (let i = 0; i < 7; i++) { const q = clamp((t - (w(11, 'freed') - 0.1) - i * 0.05) * 0.8); mothF(ctx, 380 + i * 55 + sin(t * 2 + i) * 60 * q, 1200 - q * (150 + hsh(i, 2) * 300), 0.16, t + i, {}); }
  const d = eout(win(t, w(11, 'eightyfive') - 0.2, w(11, 'meters') + 0.2)); const Y = (u) => lerp(1225, 620, 1 - Math.pow(1 - u, 1.8)); L(ctx, [[760, 1225], [lerp(760, 556, d), Y(d)]], 7, C.lampL); for (let i = 1; i < 9; i++) { const u = i / 9; if (d > u) { const x = lerp(760, 556, u), y = Y(u), k = 1 - u * 0.8; L(ctx, [[x - 22 * k, y], [x + 22 * k, y]], 5 * k + 1, C.lampL); } }
  lab(ctx, '85 M AWAY', 760, 900, 120, { c: C.hot, k: pop(t, w(11, 'eightyfive') - 0.05), max: 330, rot: -0.05 }); };
// only 2 of 50 got there: 50 moth marks, 48 turn grey, 2 stay marigold and fly to the lamp
S_.two = (ctx, t) => { const a = CUT.two; cam(ctx, t, a, CUT.close, { z0: 1.0, z1: 1.06, cy: 960, pt: w(12, 'two') }); ctx.fillStyle = C.nt; ctx.fillRect(-60, -60, VW + 120, VH + 120); halo(ctx, 540, 440, 380, 0.9); lantern(ctx, 540, 420, 0.55, t);
  const gr = win(t, w(12, 'fifty') - 0.2, w(12, 'ended')); for (let i = 0; i < 50; i++) { const cx = 150 + (i % 5) * 195, cy = 840 + Math.floor(i / 5) * 72, win2 = i === 12 || i === 37, go = win2 ? eio(win(t, w(12, 'ended') - 0.2, w(12, 'there') + 0.4)) : 0;
    const x = lerp(cx, 540 + (i === 12 ? -140 : 140), go), y = lerp(cy, 470, go); ctx.save(); ctx.globalAlpha = win2 ? 1 : 1 - gr * 0.65; mothT(ctx, x, y, 0.15, t + i, go > 0 ? (i === 12 ? 0.9 : -0.9) : 0, { still: !win2 }); ctx.restore(); }
  counter(ctx, 540, 700, t < w(12, 'two') - 0.05 ? 50 : 2, '', 120, 1, { post: t < w(12, 'fifty') ? '' : ' OF 50', c: C.hot, plate: C.ntD }); };
// it's a trap up close: a ring of a few meters round the lamp, moths caught inside it
S_.close = (ctx, t) => { const a = CUT.close; cam(ctx, t, a, CUT.fix, { z0: 1.12, z1: 1.0, cy: 900 }); porchWall(ctx, t); lantern(ctx, 540, 820, 1.0, t);
  ctx.save(); ctx.setLineDash([30, 24]); ctx.lineDashOffset = t * 30; ctx.strokeStyle = C.hot; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(540, 860, 470, 420 * eout(win(t, a, a + 0.6)) + 1, 0, 0, TAU); ctx.stroke(); ctx.restore();
  for (let i = 0; i < 3; i++) { const [x, y, r] = orb(t, 540, 840, [260, 360, 180][i], [2.6, -2.0, 3.2][i], i * 2, 0.7); mothF(ctx, x, y, 0.4, t + i, { roll: r }); }
  note(ctx, 'far away: no pull', 540, 1380, win(t, w(13, 'far') - 0.3, w(13, 'away') + 0.2), { c: C.lampL, halo: 'rgba(30,38,58,0.85)', px: 62 }); stamp(ctx, 'TRAP', 540, 380, t < w(13, 'trap') - 0.05 ? 0 : pop(t, w(13, 'trap') - 0.05), { px: 130, col: C.redD }); };
// the fix: in a dark forest a shrouded bulb shines UP onto a white sheet stretched overhead, so the sheet becomes a bright sky
function forest(ctx, t) { ctx.fillStyle = C.ntD; ctx.fillRect(-60, -60, VW + 120, VH + 120); for (let i = 0; i < 6; i++) { const x = 60 + i * 200 + hsh(i, 3) * 60; flat(ctx, box(x, -60, 46 + hsh(i, 2) * 30, VH + 120), shadeHex(C.nt, 0.1 + hsh(i, 5) * 0.15)); } torn(ctx, 1500, C.grassN, { seed: 4 }); }
function sheetRig(ctx, t, lit) { halo(ctx, 540, 520, 1100, 0.9 * lit); L(ctx, [[120, 500], [120, 1520]], 12, C.brownD || C.brown); L(ctx, [[960, 500], [960, 1520]], 12, C.brownD || C.brown);
  S(ctx, (p) => { p.moveTo(90, 470); for (let x = 90; x <= 990; x += 30) p.lineTo(x, 470 + sin(x * 0.02 + t * 1.6) * 10); p.lineTo(990, 560); for (let x = 990; x >= 90; x -= 30) p.lineTo(x, 560 + 26 * sin((x - 90) / 900 * PI) + sin(x * 0.02 + t * 1.6) * 10); p.closePath(); }, lit > 0.5 ? '#FFF6DC' : C.sheet, { lw: 5, seed: 3 });
  S(ctx, box(470, 1330, 140, 160, 16), C.greyD, { lw: 4 }); flat(ctx, ell(540, 1325, 60, 20), '#FFF3D0'); ctx.save(); ctx.globalAlpha = 0.25 * lit; flat(ctx, (p) => { p.moveTo(490, 1320); p.lineTo(590, 1320); p.lineTo(990, 580); p.lineTo(90, 580); p.closePath(); }, C.lampL); ctx.restore(); }
S_.fix = (ctx, t) => { const a = CUT.fix, lit = eout(win(t, w(14, 'shining') - 0.2, w(14, 'up') + 0.2)); cam(ctx, t, a, CUT.sheet, { z0: 1.0, z1: 1.05, cy: 960 }); forest(ctx, t); sheetRig(ctx, t, lit); tag(ctx, 'A FIX', 540, 300, pop(t, w(14, 'fix') - 0.05), { px: 60, col: C.lampL }); arrow(ctx, 540, 1300, 540, 640, lit, { col: C.hot, w: 14, bend: 0 }); };
S_.sheet = (ctx, t) => { const a = CUT.sheet; cam(ctx, t, a, CUT.fine, { z0: 1.18, z1: 1.26, cy: 700 }); forest(ctx, t); sheetRig(ctx, t, 1); note(ctx, 'a bright sky', 540, 760, win(t, w(14, 'bright') - 0.2, w(14, 'sky') + 0.2), { c: C.lampL, halo: 'rgba(24,31,51,0.85)', px: 66 }); };
// under it they flew just fine: calm moths drifting under the sheet, backs up, a big tick
S_.fine = (ctx, t) => { const a = CUT.fine; cam(ctx, t, a, CUT.ask, { z0: 1.0, z1: 1.08, cy: 980 }); forest(ctx, t); sheetRig(ctx, t, 1);
  for (let i = 0; i < 5; i++) { const x = 200 + i * 170 + sin(t * 0.9 + i) * 40, y = 820 + hsh(i, 4) * 400 + cos(t * 1.1 + i) * 30; mothF(ctx, x, y, 0.36, t + i, {}); } tick(ctx, 540, 340, 90, win(t, w(15, 'fine') - 0.2, w(15, 'fine') + 0.2), C.hot); };
// the ask: back to the hook lamp (seamless loop): LOVE? or TRAP? cards
S_.ask = (ctx, t) => { const a = CUT.ask; cam(ctx, t, a, CUT.loop + 0.45, { z0: 1.08, z1: 1.0, cy: 980 }); HOOKB(ctx, t);
  tag(ctx, 'LOVE?', 300, 520, pop(t, w(16, 'love') - 0.05), { px: 66, col: C.lampL, rot: -0.05 }); tag(ctx, 'TRAP?', 780, 520, pop(t, w(16, 'trap') - 0.05), { px: 66, col: C.hot, rot: 0.05 }); };
S_.loop = (ctx, t) => { cam(ctx, t, 0, CUT.moon, { z0: 1.0, z1: 1.06, cy: 980 }); HOOKB(ctx, t); };
// ---------- captions (word-synced, marigold on the current word) + dispatcher
const WEAK = new Set(['a', 'the', 'to', 'of', 'in', 'on', 'its', 'your', 'for', 'and', 'it', 'that', 'this', 'one', 'no', 'can', 'into', 'by', 'as', 'or', 'so', 'you', 'their', 'them', 'were', 'they', 'would', 'is', 'then', 'at', 'an', 'be', 'up', 'if']);
const CAPS = (() => { const out = []; PH.forEach((p) => { const tx = p.text.split(/\s+/).map((s, j) => [s.replace(/[.,:!"“”]/g, ''), p.words[j][1], /[.,:?!"]$/.test(s), p.words[j][0]]); const gs = []; let q = []; tx.forEach((x) => { if (q.length && (q.map((y) => y[0]).join(' ').length + 1 + x[0].length > 19 || (q.length >= 3 && q.map((y) => y[0]).join(' ').length + 1 + x[0].length > 14 && !(q.length === 3 && x[2])))) { const mv = []; while (q.length > 1 && WEAK.has(q[q.length - 1][3]) && mv.length < 2 && [q[q.length - 1], ...mv, x].map((y) => y[0]).join(' ').length <= 19) mv.unshift(q.pop()); gs.push(q); q = mv; } q.push(x); if (x[2]) { gs.push(q); q = []; } }); if (q.length) gs.push(q); for (let k = gs.length - 1; k > 0; k--) if (gs[k].length === 1 && WEAK.has(gs[k][0][3]) && gs[k - 1].map((y) => y[0]).join(' ').length + 1 + gs[k][0][0].length <= 22) { gs[k - 1].push(gs[k][0]); gs.splice(k, 1); } gs.forEach((grp, i) => out.push({ s: grp[0][1], e: gs[i + 1] ? gs[i + 1][0][1] : p.e + 0.25, grp })); }); window.CAPS_ = out.map((c) => c.grp.map((y) => y[0]).join(' ')); return out; })();
function captions(ctx, t) { if (t < 1.5 || t > CUT.loop) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c) return; ctx.save(); ctx.font = '400 92px "Archivo Black"'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; const ws = c.grp.map((q) => q[0].toUpperCase()), gap = 28, m = ws.map((s) => ctx.measureText(s).width), tot = m.reduce((a, b) => a + b, 0) + gap * (ws.length - 1), sc = Math.min(1, (W_ - 120) / tot), k = 0.88 + 0.12 * eback(win(t, c.s - 0.05, c.s + 0.12)); ctx.translate(540, 1590); ctx.scale(sc * k, sc * k); let x = -tot / 2; ws.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === ws.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = C.dark; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.hot : C.white; ctx.fillText(s, x, 0); x += m[i] + gap; }); ctx.restore(); }
// transitions: 'wipe' = a wavy brush-edge wipe (the watercolour page turn), 'drop', 'cut'
const TR = { dist: 'cut', moon: 'wipe', eq: 'cut', untested: 'wipe', lab: 'drop', film: 'cut', fps: 'cut', back: 'wipe', bright: 'cut', sky: 'wipe', up: 'cut', lamp: 'wipe', here: 'cut', tilt: 'cut', orbit: 'cut', orbit2: 'cut', stall: 'wipe', below: 'drop', flip: 'cut', far: 'wipe', two: 'cut', close: 'wipe', fix: 'wipe', sheet: 'cut', fine: 'cut', ask: 'wipe', loop: 'cut' };
const ORDER = Object.keys(CUT).map((k) => [k, CUT[k], TR[k] || 'cut']);
const HALF = { wipe: 0.14, drop: 0.12, cut: 0 };
const ht = (ctx, y) => { lab(ctx, 'NOT', 540, y, 170, { max: 900, c: C.white }); lab(ctx, 'ATTRACTED', 540, y + 175, 150, { max: 900, c: C.hot }); };
window.explainer = (ctx, Wd, Hd, t) => { NOW = t; ctx.save(); ctx.scale(Wd / VW, Hd / VH); let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + HALF[ORDER[i + 1][2]]) i++; const cur = ORDER[i], nx = ORDER[i + 1], draw = (n) => { ctx.save(); S_[n](ctx, t); ctx.restore(); };
  if (nx && nx[2] !== 'cut' && t >= nx[1] - HALF[nx[2]]) { const h = HALF[nx[2]], u = eio(win(t, nx[1] - h, nx[1] + h));
    if (nx[2] === 'wipe') { draw(cur[0]); ctx.save(); ctx.beginPath(); const e = u * (W_ + 300) - 150; ctx.moveTo(-10, -10); for (let y = -10; y <= HH + 10; y += 40) ctx.lineTo(e + sin(y * 0.012 + 1) * 60 + sin(y * 0.041) * 22, y); ctx.lineTo(-10, HH + 10); ctx.closePath(); ctx.clip(); draw(nx[0]); ctx.restore(); }
    else for (const [n, d] of [[cur[0], -u], [nx[0], 1 - u]]) { ctx.save(); ctx.translate(0, -d * HH); ctx.beginPath(); ctx.rect(0, 0, W_, HH); ctx.clip(); draw(n); ctx.restore(); } } else draw(cur[0]);
  finish(ctx); if (t < 1.5 || t >= CUT.loop) ht(ctx, 260 + sin(t * 3) * 6); captions(ctx, t); ctx.restore(); };
// ---------- sound: foley spotted on the actions (voiceover mode)
window.scoreSound = (k) => { const fx = (n, tt, o) => k.play(n, Math.max(0.03, tt), o || {});
  ORDER.forEach(([n, a, tr], i) => { if (i && n !== 'loop') fx(tr === 'cut' ? 'swish' : 'whoosh', a, { gain: 0.14, minor: true }); });
  fx('whoosh', 0.05, { gain: 0.25 }); fx('pop', w(0, 'trap'), { gain: 0.3 }); fx('pop', w(1, 'moon'), { gain: 0.25 }); fx('stamp', w(2, 'tested'), { gain: 0.45 }); fx('pop', w(3, '2024'), { gain: 0.25 });
  for (let i = 0; i < 6; i++) fx('tick', w(3, 'filmed') + i * 0.18, { gain: 0.18, minor: true }); fx('ding', w(3, 'motion'), { gain: 0.25 }); fx('whoosh', w(4, 'back'), { gain: 0.25 }); fx('pop', w(4, 'brightest'), { gain: 0.25 });
  fx('whoosh', CUT.up + 0.1, { gain: 0.35 }); fx('pop', w(6, 'up'), { gain: 0.35 }); fx('impact', w(7, 'here'), { gain: 0.3 }); fx('whoosh', w(8, 'tilts'), { gain: 0.25 }); fx('pop', w(8, 'circles'), { gain: 0.25 }); fx('pop', w(8, 'circles', 1), { gain: 0.25 });
  fx('blip', w(9, 'stall'), { gain: 0.3 }); fx('whoosh', w(10, 'flip'), { gain: 0.35 }); fx('impact', w(10, 'crash'), { gain: 0.6 }); fx('thud', w(10, 'crash') + 0.02, { gain: 0.45 });
  fx('pop', w(11, 'eightyfive'), { gain: 0.3 }); fx('pop', w(12, 'two'), { gain: 0.35 }); fx('ding', w(12, 'there'), { gain: 0.3 }); fx('stamp', w(13, 'trap'), { gain: 0.45 }); fx('pop', w(14, 'fix'), { gain: 0.25 }); fx('riser', w(14, 'shining') - 0.3, { gain: 0.3 }); fx('ding', w(15, 'fine'), { gain: 0.3 });
  fx('pop', w(16, 'love'), { gain: 0.3 }); fx('pop', w(16, 'trap'), { gain: 0.35 }); };
window.BEATS = ORDER.map(([n, a], i) => ({ id: n, s: +a.toFixed(2), e: +(ORDER[i + 1] ? ORDER[i + 1][1] : DURATION).toFixed(2) })); window.DURATION = DURATION;
window.thumbnail = (ctx, Wd, Hd) => { NOW = 0.3; ctx.save(); ctx.scale(Wd / VW, Hd / VH); S_.hook(ctx, 0.3); finish(ctx); ht(ctx, 260); ctx.restore(); };
})();
