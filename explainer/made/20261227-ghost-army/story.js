// ===== Zorbly Short: How Did 4 Men Lift a 30-Ton Tank? (the WW2 Ghost Army). Watercolor Brush look (ink and wash, Normandy field palette).
(function () {
PH = __PH__; DURATION = PH[PH.length - 1].e + 1.0;
const W_ = VW, HH = VH, sin = Math.sin, cos = Math.cos;
const w = (i, word, n) => wordT(i, word, n || 0);
const CUT = { hook: 0, bikes: w(1, 'in') - 0.1, faces: w(1, 'saw') - 0.12, shrug: w(2, 'one') - 0.1, rubber: w(3, 'the') - 0.1, scale: w(4, 'ninetythree') - 0.1,
  ghost: w(5, 'it') - 0.1, artists: w(6, 'eleven') - 0.1, painters: w(7, 'painters') - 0.1, designers: w(7, 'designers') - 0.08, blass: w(7, 'even') - 0.1,
  job: w(8, 'their') - 0.1, inflate: w(9, 'rubber') - 0.1, radio: w(9, 'fake') - 0.1, night: w(10, 'and') - 0.1, rhine: w(11, 'then') - 0.1, count: w(11, 'eleven') - 0.1,
  binoc: w(12, 'the') - 0.1, cross: w(12, 'and') - 0.08, lives: w(13, 'historians') - 0.1, secret: w(14, 'and') - 0.1, files: w(14, 'the') - 0.1, honest: w(15, 'so') - 0.1,
  ask: w(16, 'if') - 0.1, loop: DURATION - 0.45 };
// ---------- camera: slow push between z0 and z1 about (cx, cy) + a small drift, optional punch at time pt
function cam(ctx, t, a, b, o = {}) { const u = eio(clamp((t - a) / Math.max(0.1, b - a))), z = lerp(o.z0 || 1.04, o.z1 || 1.1, u) * (1 + (o.pt ? 0.07 * Math.exp(-Math.pow((t - o.pt) * 5, 2)) : 0)), cx = o.cx || 540, cy = clamp(o.cy || 960, 960 / z - 50, VH - 960 / z + 50);
  const dx = sin(t * 0.37 + a) * 10 + (o.px || 0) * u, dy = cos(t * 0.29 + a) * 8 + (o.py || 0) * u; ctx.translate(540 + dx, 960 + dy); ctx.scale(z, z); ctx.rotate(sin(t * 0.21) * 0.003); ctx.translate(-cx, -cy); }
// label in poster type: Archivo Black with an ink stroke
function lab(ctx, s, x, y, px, o = {}) { const k = o.k == null ? 1 : o.k; if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(k, k); ctx.font = `400 ${px}px "Archivo Black"`; let mw = ctx.measureText(s).width; const mx = o.max || 940; if (mw > mx) { const f = mx / mw; ctx.scale(f, f); } ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = px * 0.24; ctx.strokeStyle = o.st || C.dark; ctx.strokeText(s, 0, 0); ctx.fillStyle = o.c || C.white; ctx.fillText(s, 0, 0); ctx.restore(); }
const S_ = {};
// ---- HOOK: the finished picture at t = 0: four GIs carry a Sherman over their heads across a Normandy wheat field
const HOOKB = (ctx, t, o = {}) => { normandy(ctx, t, { fy: 1060 }); liftGroup(ctx, 470 + sin(t * 0.5) * 10, 1500, 1.1, t, { mouth: o.mouth }); };
S_.hook = (ctx, t) => { cam(ctx, t, 0, CUT.bikes, { z0: 1.0, z1: 1.07, cy: 1000 }); HOOKB(ctx, t); };
// ---- two Frenchmen on bikes on a lane; the GIs with the tank cross the field behind them
S_.bikes = (ctx, t) => { const a = CUT.bikes; cam(ctx, t, a, CUT.faces, { z0: 1.02, z1: 1.1, cy: 1100, px: -30 }); normandy(ctx, t, { fy: 900, road: 1420 });
  g(ctx, 0, 0, 1, (c) => { c.save(); c.translate(600 - (t - a) * 30, 0); liftGroup(c, 0, 1300, 0.62, t); c.restore(); });
  const rx = 170 + (t - a) * 60; for (const [who, dx, col] of [['fr1', 0, '#7A3A30'], ['fr2', 470, '#3E5A6E']]) { bike(ctx, rx + dx, 1760, 1.15, { col }); man(ctx, who, rx + dx - 40, 1760 - 205, 1.15, { sit: 1, armR: [0.95, 0.75], armL: [0.9, 0.8], look: 0.6, eyes: t > w(1, 'two') ? 'wide' : 'dot', mouth: t > w(1, 'bikes') ? 'o' : 'smile', tilt: -0.08, legs: false }, t + dx); }
  chip(ctx, 'NORMANDY, 1944', pop(t, a + 0.15), { y: 190, col: C.fr }); };
// ---- close-up: both men stare, jaws drop; the tank's shadow passes over them
S_.faces = (ctx, t) => { const a = CUT.faces; cam(ctx, t, a, CUT.shrug, { z0: 1.0, z1: 1.12, cy: 980 }); normandy(ctx, t, { fy: 1180 });
  man(ctx, 'fr1', 330, 1900, 2.4, { look: 0.8, eyes: 'wide', brows: 'up', mouth: 'open', armR: 'head' }, t); man(ctx, 'fr2', 790, 1960, 2.3, { dir: -1, look: -0.2, eyes: 'wide', brows: 'up', mouth: 'o', armL: 'chest' }, t + 3);
  ctx.save(); ctx.globalAlpha = 0.22; flat(ctx, ell(1300 - (t - a) * 420, 1500, 520, 140), '#2A2620'); ctx.restore(); };
// ---- one GI under the tank shrugs and winks at them
S_.shrug = (ctx, t) => { const a = CUT.shrug; cam(ctx, t, a, CUT.rubber, { z0: 1.05, z1: 1.14, cy: 1060, pt: w(2, 'shrugged') }); normandy(ctx, t, { fy: 1250 });
  const sh = clamp(win(t, w(2, 'shrugged') - 0.1, w(2, 'shrugged') + 0.25)) * (1 - clamp(win(t, w(2, 'americans') + 0.6, w(2, 'strong')))) ;
  tank(ctx, 420, 1040 - sh * 30, 1.5, {}); man(ctx, 'gi2', 600, 2140, 2.6, { armL: [2.85, 0.1], armR: [0.7 + sh * 0.2, 1.35 + sh * 0.2], mouth: 'smile', brows: t > w(2, 'shrugged') ? 'up' : 'flat', look: -0.5, tilt: sh * 0.12 }, t);
 };
// ---- the tank was rubber: a finger pokes it and it dents, the barrel droops
S_.rubber = (ctx, t) => { const a = CUT.rubber, pk = w(3, 'rubber'), d = Math.max(0, sin(clamp(win(t, pk - 0.15, pk + 0.6)) * Math.PI)); cam(ctx, t, a, CUT.scale, { z0: 1.0, z1: 1.08, cy: 1000, pt: pk });
  normandy(ctx, t, { fy: 1180 }); tank(ctx, 600, 1420, 1.25, { rubber: clamp(win(t, a, pk)), dent: { x: -60, y: -210, r: 120, k: d }, sag: clamp(win(t, pk, pk + 0.5)), squash: d * 0.08 + sin(t * 18) * 0.012 * d });
  man(ctx, 'gi3', 120, 1700, 1.6, { armR: [1.5 - d * 0.1, 0.05], mouth: d > 0.2 ? 'o' : 'smile', eyes: d > 0.2 ? 'wide' : 'dot', look: 1 }, t);
  if (d > 0.05) lab(ctx, 'SQUEAK', 640, 560, 90, { k: eback(clamp(d * 1.5)), c: C.hot, rot: -0.1 }); };
// ---- 93 pounds: the whole tank hangs from a spring scale; then a valve hisses air
S_.scale = (ctx, t) => { const a = CUT.scale, v = 93 * eout(win(t, a + 0.05, w(4, 'pounds'))); cam(ctx, t, a, CUT.ghost, { z0: 1.02, z1: 1.1, cy: 930 }); day(ctx, t, { sky: C.dusk, fy: 1500, floor: C.field, n: 2, sx: 200, sy: 300 });
  L(ctx, [[540, -40], [540, 420]], 10, C.dark); scaleDial(ctx, 540, 420, 1.0, v, ''); big(ctx, Math.round(v) + ' LB', 840, 560, 120, 1, { c: C.stampR, max: 360 });
  L(ctx, [[540, 740], [300, 900]], 6, C.dark); L(ctx, [[540, 740], [780, 900]], 6, C.dark); const sw = sin(t * 2.2) * 0.03;
  g(ctx, 540, 1250, 1, (c) => { c.rotate(sw); tank(c, 0, 0, 0.85, { rubber: 1 }); });
  const air = w(4, 'full'); if (t > air) for (let i = 0; i < 6; i++) { const q = ((t - air) * 1.6 + i / 6) % 1; ctx.save(); ctx.globalAlpha = (1 - q) * 0.8; flat(ctx, ell(90 - q * 160, 1040 - q * 60 + sin(i * 3) * 20, 26 + q * 40, 18 + q * 26), C.white); ctx.restore(); } };
// ---- the Ghost Army: a row of rubber tanks in morning mist, stamped
S_.ghost = (ctx, t) => { const a = CUT.ghost; cam(ctx, t, a, CUT.artists, { z0: 1.12, z1: 1.0, cy: 1000 }); normandy(ctx, t, { fy: 900, sky: '#B9C3C8' });
  for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) tank(ctx, 220 + i * 330 - r * 90 + (r % 2) * 120, 1140 + r * 260, 0.32 + r * 0.1, { rubber: 1, star: true });
  for (let i = 0; i < 4; i++) { ctx.save(); ctx.globalAlpha = 0.32; flat(ctx, ell((i * 380 + t * 40) % 1500 - 200, 1080 + i * 200, 520, 70), C.white); ctx.restore(); }
  stamp(ctx, 'GHOST ARMY', 540, 520, t < w(5, 'ghost') - 0.05 ? 1 : Math.max(1, pop(t, w(5, 'ghost') - 0.05)), { px: 110, col: C.stampR, rot: -0.07 }); };
// ---- 1,100 men, lots of them artists: a crowd of GIs, then sketchbooks and brushes pop up
S_.artists = (ctx, t) => { const a = CUT.artists, v = lerp(200, 1100, eout(win(t, a, w(6, 'hundred') + 0.05))); cam(ctx, t, a, CUT.painters, { z0: 1.02, z1: 1.1, cy: 1100 }); normandy(ctx, t, { fy: 1000 });
  const art = w(6, 'artists'); for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) { const k = r * 5 + i, up = t > art - 0.1 + k * 0.03; man(ctx, ['gicap', 'gi1', 'gicap2', 'gi3', 'gi2'][k % 5], 120 + i * 210 + (r % 2) * 100, 1260 + r * 190, 0.62 + r * 0.14, { armR: up ? 'up' : 'down', mouth: up ? 'smile' : 'flat', held: up ? (c) => { if (k % 2) { L(c, [[0, 0], [70, 0]], 8, C.brownL); S(c, ell(78, 0, 12, 8), [C.stampR, C.roy, C.hot][k % 3], { lw: 2 }); } else S(c, box(10, -40, 70, 90, 4), C.white, { lw: 3 }); } : null }, t + k * 0.3); }
  counter(ctx, 540, 420, Math.round(v), '', 200, 1, { c: C.ink }); };
// ---- painters: a GI paints a field full of tanks at an easel
S_.painters = (ctx, t) => { const a = CUT.painters; cam(ctx, t, a, CUT.designers, { z0: 1.06, z1: 1.14, cy: 1050 }); normandy(ctx, t, { fy: 1150 });
  easel(ctx, 640, 1660, 1.6, t, { p: win(t, a, a + 0.5) }); man(ctx, 'gicap2', 220, 1760, 1.9, { armR: [1.6 + sin(t * 9) * 0.15, 0.3], look: 1, mouth: 'smile', held: (c) => { L(c, [[0, 0], [90, -10]], 9, C.brownL); S(c, ell(98, -11, 14, 9), C.stampR, { lw: 2 }); } }, t); };
// ---- designers: camouflage patterns on a drafting table
S_.designers = (ctx, t) => { const a = CUT.designers; cam(ctx, t, a, CUT.blass, { z0: 1.0, z1: 1.08, cy: 1000 }); ctx.fillStyle = '#C9B48C'; ctx.fillRect(-60, -60, VW + 120, VH + 120); for (let i = 0; i < 9; i++) L(ctx, [[-60, i * 240], [VW + 60, i * 240 - 80]], 4, 'rgba(90,64,40,0.25)', { solid: true });
  S(ctx, box(140, 520, 800, 980, 10), C.white, { lw: 6 }); const p = 0.34 + 0.66 * win(t, a, a + 0.4); for (let i = 0; i < 9; i++) if (p > i / 9) S(ctx, ell(260 + (i % 3) * 270, 680 + Math.floor(i / 3) * 300, 120, 80, i * 0.7), [C.od, C.field, '#8A6A44'][i % 3], { lw: 4, seed: i });
  L(ctx, [[100, 1500], [600 + sin(t * 4) * 120, 1100]], 14, C.dark); S(ctx, ell(600 + sin(t * 4) * 120, 1100, 30), C.skin, { lw: 3 }); };
// ---- even a future fashion star: a soldier sketches an evening gown on the back of an army form
S_.blass = (ctx, t) => { const a = CUT.blass; cam(ctx, t, a, CUT.job, { z0: 1.02, z1: 1.1, cy: 1000 }); ctx.fillStyle = C.odD; ctx.fillRect(-60, -60, VW + 120, VH + 120);
  S(ctx, box(150, 360, 780, 1100, 8), '#EFE6D2', { lw: 6 }); txt(ctx, 'U.S. ARMY', 540, 430, 44, { f: F.mono, c: C.soft });
  const p = 0.75 + 0.25 * win(t, a, a + 0.5); g(ctx, 540, 1350, 1, (c) => { if (p > 0) S(c, 'M-40 -720 Q0 -760 40 -720 L60 -560 Q120 -300 200 0 L-200 0 Q-120 -300 -60 -560 Z', C.stampR, { lw: 5 }); if (p > 0.4) S(c, ell(0, -790, 46, 56), C.skin, { lw: 4 }); if (p > 0.7) curve(c, 'M-60 -560 Q0 -530 60 -560', 4); });
  tag(ctx, 'BILL BLASS', 540, 1560, pop(t, w(7, 'bill')), { px: 56 }); txt(ctx, 'later: fashion designer', 540, 1660, 46, { f: F.script, c: C.paper, a: win(t, w(7, 'bill'), w(7, 'blass')) }); };
// ---- an army that wasn't there: an empty field holding dashed outlines of tanks and men
S_.job = (ctx, t) => { const a = CUT.job; cam(ctx, t, a, CUT.inflate, { z0: 1.0, z1: 1.1, cy: 1100 }); normandy(ctx, t, { fy: 950 });
  const k = 0.5 + 0.5 * sin(t * 6); ctx.save(); ctx.setLineDash([26, 18]); ctx.globalAlpha = 0.75 + 0.25 * k; ctx.strokeStyle = C.ink; ctx.lineWidth = 11;
  for (let i = 0; i < 6; i++) { const x = 200 + (i % 3) * 340, y = 1250 + Math.floor(i / 3) * 330, s = 0.32 + Math.floor(i / 3) * 0.08; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.stroke(new Path2D('M-470 0 L-470 -246 L262 -264 L470 -182 L470 0 Z M-190 -250 Q-214 -372 -70 -392 L110 -394 Q224 -386 236 -300 L246 -250 M236 -340 L640 -340')); ctx.restore(); }
  ctx.restore(); lab(ctx, '?', 540, 560, 260, { k: pop(t, w(8, 'wasnt')), c: C.hot }); };
// ---- rubber tanks: GIs pump, and the tanks rise from flat sheets
S_.inflate = (ctx, t) => { const a = CUT.inflate, u = eout(win(t, a, a + 0.7)); cam(ctx, t, a, CUT.radio, { z0: 1.0, z1: 1.06, cy: 1100 }); normandy(ctx, t, { fy: 1000 });
  for (let i = 0; i < 2; i++) { const s = 0.45 + i * 0.12, x = 700, y = 1150 + i * 380; L(ctx, [[300, y - 140], [x - 500 * s, y - 220 * s]], 7, C.dark); tank(ctx, x, y, s, { rubber: 1, squash: (1 - u) * 0.85 }); pump(ctx, 300, y, 0.8 + i * 0.2, t + i); man(ctx, i ? 'gi1' : 'gi4', 150, y + 10, 0.85 + i * 0.2, { armR: [1.4 + sin(t * 7 + i) * 0.4, 0.4], armL: [1.3 + sin(t * 7 + i) * 0.4, 0.5], mouth: 'flat' }, t + i); } };
// ---- fake radio chatter: an operator taps a morse key
S_.radio = (ctx, t) => { const a = CUT.radio; cam(ctx, t, a, CUT.night, { z0: 1.04, z1: 1.12, cy: 1080 }); ctx.fillStyle = '#7C6E58'; ctx.fillRect(-60, -60, VW + 120, VH + 120); S(ctx, 'M-60 300 L540 60 L1140 300 L1140 2000 L-60 2000Z', '#8E8366', { lw: 6 });
  S(ctx, box(60, 1400, 960, 60, 8), C.brown, { lw: 5 }); radio(ctx, 700, 1400, 1.4, t); man(ctx, 'gicap', 260, 1980, 1.9, { armR: [1.3, 0.9 + (sin(t * 22) > 0.3 ? 0.08 : 0)], look: 1, mouth: 'talk' }, t);
  for (let i = 0; i < 8; i++) { const q = ((t - a) * 1.4 + i / 8) % 1; txt(ctx, i % 3 ? '•' : '—', 760 + q * 260, 760 - q * 340 + sin(i) * 40, 70, { c: C.hot, a: 1 - q }); } };
// ---- at night a speaker half-track blasts tank sounds; a ruler shows 15 miles
S_.night = (ctx, t) => { const a = CUT.night, m = w(10, 'fifteen'); cam(ctx, t, a, CUT.rhine, { z0: 1.0, z1: 1.08, cy: 1080, pt: m }); night(ctx, t, { fy: 1250, sky: C.night, mx: 860, my: 330, floor: '#3E4A3E' });
  hedge(ctx, 1260, 0.6, 3, '#2E3A30'); speakerTruck(ctx, 380, 1560, 0.95, t); const u = clamp(win(t, m - 0.2, m + 0.6));
  if (u > 0) { arrow(ctx, 150, 760, 150 + 780 * u, 760, u, { col: C.hot, bend: 0, w: 14 }); lab(ctx, '15 MILES', 540, 640, 110, { k: eback(u), c: C.hot }); }
  for (let i = 0; i < 3; i++) { const x = 820 + i * 90; tank(ctx, x, 1300, 0.12, { rubber: 1, col: '#2C3328', star: false }); } };
// ---- the Rhine, March 1945: a painted map
const rhinePath = 'M600 -40 Q520 260 640 520 Q760 780 560 1040 Q380 1300 520 1560 Q640 1780 560 2000';
function rhineMap(ctx, t) { ctx.fillStyle = '#E4D8BC'; ctx.fillRect(-60, -60, VW + 120, VH + 120); for (let i = 0; i < 14; i++) flat(ctx, ell(hsh(i, 2) * VW, hsh(i, 5) * VH, 160 + hsh(i, 3) * 120, 100), i % 2 ? '#CFD3B0' : '#D9CBA4');
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#7FA2B6'; ctx.lineWidth = 60; ctx.stroke(new Path2D(rhinePath)); ctx.strokeStyle = '#9DBFCC'; ctx.lineWidth = 34; ctx.stroke(new Path2D(rhinePath)); ctx.restore();
  txt(ctx, 'RHINE', 700, 900, 64, { f: F.slab, c: '#3E6B8F', rot: -1.1 }); txt(ctx, 'GERMANY', 860, 1260, 56, { f: F.slab, c: C.soft, ls: 8 }); txt(ctx, 'ALLIES', 220, 400, 56, { f: F.slab, c: C.soft, ls: 8 }); }
S_.rhine = (ctx, t) => { const a = CUT.rhine; cam(ctx, t, a, CUT.count, { z0: 1.15, z1: 1.0, cy: 960 }); rhineMap(ctx, t); chip(ctx, 'MARCH 1945', pop(t, w(11, '1945') - 0.1), { y: 190, col: C.stampR });
  for (let i = 0; i < 5; i++) tank(ctx, 200 + (i % 3) * 110, 1150 + Math.floor(i / 3) * 120, 0.12, { star: false, rubber: 1 }); };
// ---- MID-POINT: 1,100 men pretend to be 30,000. a small band of real men, then the fake army fills the field
S_.count = (ctx, t) => { const a = CUT.count, th = w(11, 'thirty'), u = eio(win(t, w(11, 'pretended'), th + 0.3)), v = lerp(1100, 30000, u); cam(ctx, t, a, CUT.binoc, { z0: 1.12, z1: 1.0, cy: 1120, pt: th });
  normandy(ctx, t, { fy: 820, sky: '#A9B6C0' }); const n = Math.floor(3 + u * 60); for (let i = n - 1; i >= 0; i--) { const r = Math.floor(i / 9), c = i % 9, s = 0.11 + r * 0.025; tank(ctx, 40 + c * 125 + (r % 2) * 60 + hsh(i, 2) * 20, 900 + r * 95, s, { rubber: i < 3 ? 0 : 1, star: false }); }
  for (let i = 0; i < 6; i++) man(ctx, GIS[i % 4], 260 + i * 110, 1620, 0.75, { armR: i % 2 ? 'point' : 'down', mouth: 'smile' }, t + i);
  counter(ctx, 540, 360, Math.round(v / 100) * 100, '', 210, 1, { c: u > 0.98 ? C.stampR : C.ink }); txt(ctx, u < 0.5 ? 'REAL MEN' : 'WHAT THE ENEMY SAW', 540, 500, 54, { c: C.ink }); };
// ---- the Germans watched the fake army: binocular view of rubber tanks
S_.binoc = (ctx, t) => { const a = CUT.binoc; ctx.fillStyle = '#141412'; ctx.fillRect(0, 0, VW, VH); ctx.save(); const p = new Path2D(); p.arc(345, 980, 330, 0, TAU); p.arc(735, 980, 330, 0, TAU); ctx.clip(p);
  cam(ctx, t, a, CUT.cross, { z0: 1.3, z1: 1.45, cy: 980, px: -60 }); normandy(ctx, t, { fy: 860, sky: '#B9C3C8' }); for (let i = 0; i < 6; i++) tank(ctx, 160 + (i % 3) * 360, 1040 + Math.floor(i / 3) * 200, 0.3, { rubber: 1, star: true, roll: 1 }); ctx.restore();
  ctx.save(); ctx.strokeStyle = '#141412'; ctx.lineWidth = 30; ctx.stroke(p); ctx.restore(); L(ctx, [[345, 940], [345, 1020]], 3, 'rgba(240,240,230,0.5)'); L(ctx, [[305, 980], [385, 980]], 3, 'rgba(240,240,230,0.5)'); };
// ---- and the real army crossed somewhere else: map, fake symbol vs real arrow over the river
S_.cross = (ctx, t) => { const a = CUT.cross, u = eio(win(t, w(12, 'real') - 0.1, w(12, 'crossed') + 0.35)); cam(ctx, t, a, CUT.lives, { z0: 1.0, z1: 1.06, cy: 960 }); rhineMap(ctx, t);
  S(ctx, ell(260, 640, 170, 110), 'rgba(154,58,46,0.22)', { lw: 5, line: C.stampR }); for (let i = 0; i < 4; i++) tank(ctx, 190 + (i % 2) * 120, 640 + Math.floor(i / 2) * 70, 0.1, { rubber: 1, star: false }); txt(ctx, 'FAKE', 260, 480, 64, { c: C.stampR });
  arrow(ctx, 640, 360, 640, 640, 1, { col: '#3B2E2A', bend: 0.3, w: 10 }); txt(ctx, 'EYES HERE', 820, 330, 44, { c: C.ink });
  arrow(ctx, 120, 1330, 860, 1130, Math.max(0.12, u), { col: '#3E6B8F', bend: -0.25, w: 40 }); txt(ctx, 'REAL CROSSING', 400, 1440, 72, { c: '#3E6B8F', a: clamp(u * 2) }); };
// ---- they saved lives: soldiers walking home, families
S_.lives = (ctx, t) => { const a = CUT.lives; cam(ctx, t, a, CUT.secret, { z0: 1.0, z1: 1.08, cy: 1120 }); normandy(ctx, t, { fy: 1000, sky: '#C4CBC6', sx: 900 });
  const n = Math.floor(clamp(win(t, w(13, 'saved') - 0.2, w(13, 'lives'))) * 18); for (let i = 0; i < 18; i++) { const r = Math.floor(i / 6), c = i % 6; man(ctx, GIS[i % 4], 110 + c * 175 + (r % 2) * 80, 1260 + r * 170, 0.5 + r * 0.12, { walk: 6, armL: 'march', armR: i % 3 ? 'march' : 'wave', mouth: 'smile', still: i >= n && i > 2 }, t + i * 0.3); }
  big(ctx, '15,000–30,000', 540, 420, 120, pop(t, w(13, 'fifteen') - 0.1), { max: 960, c: C.ink }); txt(ctx, 'lives saved (estimates)', 540, 560, 52, { f: F.script, c: C.ink, a: win(t, w(13, 'thousand'), w(13, 'lives')) }); };
// ---- they couldn't tell anyone: a GI, finger to lips, his family at the table
S_.secret = (ctx, t) => { const a = CUT.secret; cam(ctx, t, a, CUT.files, { z0: 1.04, z1: 1.12, cy: 1050 }); ctx.fillStyle = '#C8B48E'; ctx.fillRect(-60, -60, VW + 120, VH + 120); wallpaper && 0;
  S(ctx, box(560, 420, 380, 300, 6), '#AFC6D8', { lw: 6 }); L(ctx, [[750, 420], [750, 720]], 6); L(ctx, [[560, 570], [940, 570]], 6);
  man(ctx, 'gicap', 330, 1960, 2.3, { armR: [2.4, 2.45], mouth: 'flat', look: 0.6, brows: 'worry' }, t); man(ctx, 'fr2', 840, 1920, 1.6, { dir: -1, mod: { jac: '#7A6A5C', hat: null }, mouth: 'talk', look: -0.4 }, t + 2);
  S(ctx, box(560, 1500, 520, 60, 8), C.brown, { lw: 5 }); txt(ctx, '?', 900, 1000, 120, { f: F.slab, c: C.ink, a: 0.5 + 0.5 * sin(t * 5) }); };
// ---- the files stayed secret until 1996
S_.files = (ctx, t) => { const a = CUT.files, dk = w(14, '1996'); cam(ctx, t, a, CUT.honest, { z0: 1.0, z1: 1.1, cy: 960, pt: dk }); ctx.fillStyle = C.odD; ctx.fillRect(-60, -60, VW + 120, VH + 120);
  folder(ctx, 540, 980, 1.5, { rot: -0.04 }); stamp(ctx, 'SECRET', 540, 940, pop(t, w(14, 'secret') - 0.05), { px: 140, col: C.stampR, rot: -0.12 }); stamp(ctx, 'DECLASSIFIED 1996', 540, 1290, pop(t, dk - 0.05), { px: 76, col: '#2F4F6A', rot: 0.05, max: 900 }); };
// ---- so be honest: the two Frenchmen turn to the viewer
S_.honest = (ctx, t) => { const a = CUT.honest; cam(ctx, t, a, CUT.ask, { z0: 1.0, z1: 1.06, cy: 1000 }); normandy(ctx, t, { fy: 1180 });
  man(ctx, 'fr1', 360, 1900, 2.3, { look: 0, eyes: 'dot', brows: 'up', mouth: 'smile', armR: 'point' }, t); man(ctx, 'fr2', 780, 1950, 2.2, { dir: -1, look: 0, brows: 'up', mouth: 'o', armL: 'shrug', armR: 'shrug' }, t + 3); };
// ---- the ask: back to the hook picture (seamless loop), a question over it
S_.ask = (ctx, t) => { const a = CUT.ask; cam(ctx, t, a, CUT.loop, { z0: 1.07, z1: 1.0, cy: 1000 }); HOOKB(ctx, t); lab(ctx, 'WOULD YOU?', 540, 290, 140, { k: Math.max(0.6, pop(t, w(16, 'believe') - 0.1)), c: C.hot }); };
S_.loop = (ctx, t) => { cam(ctx, 0, 0, CUT.bikes, { z0: 1.0, z1: 1.07, cy: 1000 }); HOOKB(ctx, t); };
// ---------- captions (word-synced, yellow on the current word) + dispatcher
const WEAK = new Set(['a', 'the', 'to', 'of', 'in', 'on', 'its', 'your', 'for', 'and', 'it', 'that', 'this', 'one', 'no', 'can', 'into', 'by', 'as', 'or', 'so', 'you', 'their', 'them', 'were', 'they', 'would', 'is', 'then', 'at', 'an', 'be']);
const CAPS = (() => { const out = []; PH.forEach((p) => { const tx = p.text.split(/\s+/).map((s, j) => [s.replace(/[.,:!"“”]/g, ''), p.words[j][1], /[.,:?!"]$/.test(s), p.words[j][0]]); const gs = []; let q = []; tx.forEach((x) => { if (q.length && (q.map((y) => y[0]).join(' ').length + 1 + x[0].length > 19 || (q.length >= 3 && q.map((y) => y[0]).join(' ').length + 1 + x[0].length > 14 && !(q.length === 3 && x[2])))) { const mv = []; while (q.length > 1 && WEAK.has(q[q.length - 1][3]) && mv.length < 2 && [q[q.length - 1], ...mv, x].map((y) => y[0]).join(' ').length <= 19) mv.unshift(q.pop()); gs.push(q); q = mv; } q.push(x); if (x[2]) { gs.push(q); q = []; } }); if (q.length) gs.push(q); gs.forEach((grp, i) => out.push({ s: grp[0][1], e: gs[i + 1] ? gs[i + 1][0][1] : p.e + 0.25, grp })); }); window.CAPS_ = out.map((c) => c.grp.map((y) => y[0]).join(' ')); return out; })();
const CUTL = Object.values(CUT).filter((x) => x > 0);
function captions(ctx, t) { if (t < 1.36 || t > CUT.loop) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c) return; const last = c.grp[c.grp.length - 1][1]; if (CUTL.some((x) => x > last + 0.05 && (t >= x || (x > t && x < c.e + 0.16 && t > x - 0.02)))) return; ctx.save(); ctx.font = '400 92px "Archivo Black"'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; const ws = c.grp.map((q) => q[0].toUpperCase()), gap = 28, m = ws.map((s) => ctx.measureText(s).width), tot = m.reduce((a, b) => a + b, 0) + gap * (ws.length - 1), sc = Math.min(1, (W_ - 120) / tot), k = 0.88 + 0.12 * eback(win(t, c.s - 0.05, c.s + 0.12)); ctx.translate(540, 1590); ctx.scale(sc * k, sc * k); let x = -tot / 2; ws.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === ws.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = C.dark; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.hot : C.white; ctx.fillText(s, x, 0); x += m[i] + gap; }); ctx.restore(); }
const TR = { bikes: 'whip', faces: 'cut', shrug: 'whip', rubber: 'cut', scale: 'drop', ghost: 'whip', artists: 'cut', painters: 'whip', designers: 'cut', blass: 'cut', job: 'drop', inflate: 'whip', radio: 'cut', night: 'drop', rhine: 'whip', count: 'cut', binoc: 'cut', cross: 'whip', lives: 'drop', secret: 'whip', files: 'cut', honest: 'whip', ask: 'cut', loop: 'cut' };
const ORDER = Object.keys(CUT).map((k) => [k, CUT[k], TR[k] || 'cut']);
const HALF = { whip: 0.1, drop: 0.12, cut: 0 };
const ht = (ctx, y) => { lab(ctx, '4 MEN.', 540, y, 170, { max: 900, c: C.white }); lab(ctx, '1 TANK.', 540, y + 175, 170, { max: 900, c: C.hot }); };
window.explainer = (ctx, Wd, Hd, t) => { NOW = t; ctx.save(); ctx.scale(Wd / VW, Hd / VH); let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + HALF[ORDER[i + 1][2]]) i++; const cur = ORDER[i], nx = ORDER[i + 1], draw = (n) => { ctx.save(); S_[n](ctx, t); ctx.restore(); };
  if (nx && nx[2] !== 'cut' && t >= nx[1] - HALF[nx[2]]) { const h = HALF[nx[2]], raw = win(t, nx[1] - h, nx[1] + h), u = eio(raw), wp = nx[2] === 'whip'; for (const [n, d] of [[cur[0], -u], [nx[0], 1 - u]]) { ctx.save(); ctx.translate(wp ? d * W_ : 0, wp ? 0 : -d * HH); ctx.beginPath(); ctx.rect(0, 0, W_, HH); ctx.clip(); draw(n); ctx.restore(); } } else draw(cur[0]);
  finish(ctx); if (t < 1.36 || t >= CUT.loop) ht(ctx, 260 + sin(t * 3) * 6); captions(ctx, t); ctx.restore(); };
// ---------- sound: foley spotted on the actions (voiceover mode)
window.scoreSound = (k) => { const fx = (n, tt, o) => k.play(n, Math.max(0.03, tt), o || {});
  ORDER.forEach(([n, a, tr], i) => { if (i && n !== 'loop') fx(tr === 'cut' ? 'swish' : 'whoosh', a, { gain: 0.14, minor: true }); });
  fx('thud', 0.05, { gain: 0.3 }); fx('pop', w(1, 'bikes'), { gain: 0.25 }); fx('ding', w(1, 'bikes') + 0.2, { gain: 0.2 }); fx('slap', w(3, 'rubber'), { gain: 0.5 }); fx('pop', w(4, 'pounds'), { gain: 0.3 }); fx('whoosh', w(4, 'full'), { gain: 0.35 });
  fx('stamp', w(5, 'ghost'), { gain: 0.45 }); fx('pop', w(6, 'artists'), { gain: 0.3 }); fx('tick', w(9, 'rubber'), { gain: 0.25 }); fx('blip', w(9, 'radio'), { gain: 0.3 }); fx('blip', w(9, 'radio') + 0.25, { gain: 0.3 }); fx('blip', w(9, 'chatter'), { gain: 0.3 });
  fx('riser', w(10, 'speakers'), { gain: 0.4 }); fx('impact', w(11, 'thirty'), { gain: 0.5 }); fx('stamp', w(14, 'secret'), { gain: 0.45 }); fx('stamp', w(14, '1996'), { gain: 0.45 }); fx('pop', w(16, 'believe'), { gain: 0.35 }); };
window.BEATS = ORDER.map(([n, a], i) => ({ id: n, s: +a.toFixed(2), e: +(ORDER[i + 1] ? ORDER[i + 1][1] : DURATION).toFixed(2) })); window.DURATION = DURATION;
window.thumbnail = (ctx, Wd, Hd) => { NOW = 0.3; ctx.save(); ctx.scale(Wd / VW, Hd / VH); S_.hook(ctx, 0.3); finish(ctx); ht(ctx, 260); ctx.restore(); };
})();
