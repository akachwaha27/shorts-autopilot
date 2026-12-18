PH = __PH__; DURATION = PH[PH.length - 1].e + 1.3;
// ===== Chapter 6: Christmas Night (1776-1778)
const c6_P = (t, l, w, n) => pop(t, at(l, w, n));
const c6_G = (t, l, w, n) => ghost(t, at(l, w, n));
const c6_cal = (ctx, x, y, s, top, mid, bot, o = {}) => g(ctx, x, y, s, (c) => { S(c, box(-170, -200, 340, 400, 14), C.white, { lw: 6 }); S(c, box(-170, -200, 340, 110, 14), o.col || C.red, { lw: 5 }); flat(c, box(-170, -100, 340, 10), 'rgba(18,26,44,0.15)'); for (const u of [-1, 1]) S(c, box(u * 90 - 10, -226, 20, 56, 8), C.greyD, { lw: 3 }); if (top) txt(c, top, 0, -142, 56, { f: F.slab, c: C.white, max: 300 }); if (mid) g(c, 0, 20, o.pm == null ? 1 : o.pm, (k) => txt(k, mid, 0, 0, o.mpx || 170, { f: F.slab, max: 300 })); if (bot) txt(c, bot, 0, 145, 56, { c: C.redD, max: 300, a: o.pb == null ? 1 : clamp(o.pb) }); }, o.rot || 0);
const c6_snowNight = (ctx, t, o = {}) => { night(ctx, t, { sky: o.sky || '#2B3A52', floor: o.floor || '#E4EBEE', mx: o.mx || 1560, my: o.my || 210, moon: o.moon }); };
const c6_beer = (ctx, x, y, s, rot = 0) => g(ctx, x, y, s, (c) => { S(c, box(-60, -150, 120, 150, 10), '#E7B040', { lw: 6 }); curve(c, 'M60 -120 Q120 -120 110 -60 Q104 -30 60 -36', 16, C.greyL); S(c, 'M-70 -150 Q-60 -200 -20 -186 Q0 -214 30 -190 Q70 -200 70 -150Z', C.white, { lw: 5 }); flat(c, box(-60, -150, 120, 12), C.greyL); }, rot);
const c6_plate = (ctx, x, y, s) => g(ctx, x, y, s, (c) => { S(c, ell(0, 0, 150, 46), C.white, { lw: 6 }); S(c, ell(0, -4, 100, 28), '#EDE6D6', { lw: 3 }); });
const c6_blanket = (ctx, x, y, s) => g(ctx, x, y, s, (c) => { S(c, 'M-150 -120 L150 -120 L140 120 L-140 120Z', '#9A4A3A', { lw: 6 }); for (let i = 0; i < 5; i++) S(c, ell(-100 + i * 50 + hsh(i, 2) * 20, -40 + hsh(i, 3) * 90, 18, 14), '#EDE6D6', { lw: 2 }); flat(c, box(-150, -80, 300, 16), '#C9A46A'); flat(c, box(-150, 70, 300, 16), '#C9A46A'); });
const c6_foot = (ctx, x, y, s) => g(ctx, x, y, s, (c) => { S(c, 'M-40 -220 L40 -220 L46 -40 Q140 -40 150 0 L-60 0 Q-60 -60 -40 -220Z', C.skin, { lw: 6 }); S(c, 'M-48 -170 L48 -150 L50 -90 L-52 -110Z', C.greyL, { lw: 4 }); S(c, 'M-50 -80 L60 -60 L80 -20 L-56 -30Z', '#B9AE9C', { lw: 4 }); for (let i = 0; i < 4; i++) S(c, ell(110 + i * 12 - 40, -8, 12, 10), C.skin, { lw: 3 }); });
const c6_bottle = (ctx, x, y, s, rot = 0) => g(ctx, x, y, s, (c) => { S(c, 'M-30 0 L-30 -120 Q-30 -150 -12 -170 L-12 -220 L12 -220 L12 -170 Q30 -150 30 -120 L30 0Z', '#3F5A3A', { lw: 5 }); S(c, box(-26, -110, 52, 50, 4), C.paper, { lw: 3 }); S(c, box(-14, -236, 28, 18, 4), C.redD, { lw: 3 }); }, rot);
const c6_glass = (ctx, x, y, s) => g(ctx, x, y, s, (c) => { S(c, 'M-50 -200 L50 -200 Q50 -110 0 -100 Q-50 -110 -50 -200Z', '#F4ECDC', { lw: 5 }); flat(c, 'M-44 -170 L44 -170 Q40 -114 0 -106 Q-40 -114 -44 -170Z', '#8E2A3A'); L(c, [[0, -100], [0, -20]], 8, '#F4ECDC'); S(c, ell(0, -14, 50, 12), '#F4ECDC', { lw: 4 }); });
const c6_ring = (ctx, x, y, s, who) => g(ctx, x, y, s, (c) => { S(c, ell(0, 80, 90, 90), null, { lw: 22, line: C.gold }); portrait(c, who, 0, -40, 70, { bg: C.royL }); });
const c6_snuff = (ctx, x, y, s, who) => g(ctx, x, y, s, (c) => { S(c, box(-150, -30, 300, 90, 16), C.goldD, { lw: 6 }); S(c, box(-160, -70, 320, 50, 16), C.gold, { lw: 6 }); portrait(c, who, 0, -110, 62, { bg: C.tealL }); });
const c6_scissors = (ctx, x, y, s, open) => g(ctx, x, y, s, (c) => { for (const u of [-1, 1]) g(c, 0, 0, 1, (k) => { S(k, 'M0 -10 L260 -4 L260 8 L0 10Z', C.greyL, { lw: 5 }); S(k, ell(-70, 0, 46, 34), null, { lw: 16, line: C.red }); }, u * open); S(c, ell(0, 0, 10), C.ink, { lw: 0 }); });
const c6_heart = (ctx, x, y, r, col = C.red) => S(ctx, `M${x} ${y + r} C${x - r * 1.6} ${y - r * 0.2} ${x - r * 0.8} ${y - r * 1.4} ${x} ${y - r * 0.5} C${x + r * 0.8} ${y - r * 1.4} ${x + r * 1.6} ${y - r * 0.2} ${x} ${y + r}Z`, col, { lw: 4 });
const c6_kingFr = (ctx, x, y, s, o = {}, t) => man(ctx, 'noble2', x, y, s, Object.assign({}, o, { mod: { jac: C.roy, vest: C.white, trim: C.gold, hat: 'crown', hatc: C.gold, sash: C.gold } }), t);
const c6_fallTree = (ctx, x, y, s, a) => g(ctx, x, y, 1, (c) => pine(c, 0, 0, s, C.greenD, true), a);

chapterOpen(6, 'Christmas|Night', '1776-1778', { art: (ctx, t, lt) => { pine(ctx, 230, 930, 0.9, C.greenD, true); pine(ctx, 380, 930, 0.7, C.tealD, true); hut(ctx, 1600, 930, 0.7, { lit: 1 }); weather(ctx, t, 'snow', 30); } });

// ---- L0 Christmas night
sc('Christmas night', (ctx, t, lt, s) => { c6_snowNight(ctx, t, { floor: '#E4EBEE' });
  pines(ctx, 840, 8, 0.75, 6, true); for (let i = 0; i < 3; i++) tent(ctx, 300 + i * 260, 900 + i * 10, 0.9, '#E9E2D2'); campfire(ctx, 1140, 960, 1.0);
  man(ctx, 'wash', 1440, 1070, 1.9, { dir: -1, armR: 'think', armL: 'hip', mouth: 'flat', look: -1 }, t);
  weather(ctx, t, 'snow', 70);
  big(ctx, 'CHRISTMAS NIGHT', 760, 200, 120, c6_G(t, 'Christmas night', 'christmas'), { c: C.navy });
  big(ctx, '1776', 760, 360, 140, c6_P(t, 'Christmas night', '1776'), { c: C.redD });
});
fx('bell', at('Christmas night', 'christmas'), { gain: 0.25 });

// ---- L1 Trenton + Hessians
sc('Across the Delaware', (ctx, t, lt, s) => { mapShot(ctx, lt, s, 'jersey', { lon: -74.8, lat: 40.25, z: 700 }, { fill: { pa: C.roy, nj: '#7FA3C8' }, labels: [[-75.05, 40.02, 'DELAWARE', 44, C.white]], dots: [[...PL.trenton, t > at('Across the Delaware', 'trenton') ? 'Trenton' : '', 'down']] }, (cam) => {
  const [x, y] = proj(cam, ...PL.trenton); g(ctx, x, y, c6_P(t, 'Across the Delaware', 'trenton'), (c) => { unit(c, 'hess', -60, -20, 0.5, 'stand'); unit(c, 'hess', 50, -20, 0.5, 'stand'); });
  const [a, b] = proj(cam, ...PL.mckonkey); flagPole(ctx, a, b, 0.4, 'usa', 260); });
  chip(ctx, 'ACROSS THE DELAWARE', pop(lt, 0.05), { col: C.roy });
});
fx('pop', at('Across the Delaware', 'trenton'), { gain: 0.3 });
sc(['Across the Delaware', 'garrison'], (ctx, t, lt, s) => { c6_snowNight(ctx, t, { floor: '#DCE4E8', sky: '#33445E' });
  for (let i = 0; i < 6; i++) house(ctx, 120 + i * 340, 860, 0.95, { col: shadeHex(brick[i % 5], -0.1), roof: C.white, smoke: i % 2 === 0 });
  army(ctx, 'hess', 960, 1070, { cols: 8, rows: 2, s: 1.45, pose: 'stand' });
  weather(ctx, t, 'snow', 50);
  tag(ctx, 'HESSIAN SOLDIERS', 960, 200, c6_G(t, 'Across the Delaware', 'hessian'), { px: 66, col: C.white, c: C.royD });
  tag(ctx, 'TRENTON', 300, 330, pop(lt, 0.1), { px: 48 });
});
fx('boot', at('Across the Delaware', 'hessian'), { gain: 0.3 });

// ---- L2 the plan
sc("Washington's plan", (ctx, t, lt, s) => { set(ctx, '#C9B59A', '#7A5638', { fy: 900 }); candle(ctx, 1700, 860, 1.3);
  man(ctx, 'wash', 440, 1070, 2.0, { armR: 'point', armL: 'hip', mouth: 'talk' }, t);
  g(ctx, 1130, 500, 1, (c) => { S(c, box(-420, -330, 840, 640, 10), C.paper, { lw: 7 }); txt(c, 'THE PLAN', 0, -260, 72, { f: F.slab, c: C.redD }); flat(c, box(-300, -210, 600, 6), C.ink); }, Math.sin(t) * 0.01);
  const items = [['1. CROSS THE RIVER', 'cross'], ['IN THE DARK', 'dark']]; items.forEach(([s_, w], i) => { const p = c6_P(t, "Washington's plan", w); if (p > 0) txt(ctx, s_, 1130, 420 + i * 120, 70 * clamp(p, 0, 1.2), { f: F.slab, c: i ? C.roy : C.ink }); });
  g(ctx, 1450, 650, c6_P(t, "Washington's plan", 'dark'), (c) => moon(c, 0, 0, 60));
});
fx('click', at("Washington's plan", 'cross'), { gain: 0.3 });
sc(["Washington's plan", 'march'], (ctx, t, lt, s) => { mapShot(ctx, lt, s, { lon: -74.84, lat: 40.26, z: 3000 }, { lon: -74.83, lat: 40.255, z: 3400 }, { fill: { pa: C.roy, nj: '#7FA3C8' }, dots: [[...PL.trenton, 'Trenton', 'down']] }, (cam) => {
  const h = mapRoute(ctx, cam, [[-74.9, 40.296], PL.mckonkey, [-74.84, 40.27], [-74.8, 40.24], PL.trenton], eio(win(t, at("Washington's plan", 'march'), at("Washington's plan", 'dawn'))), { col: C.gold });
  unit(ctx, 'cont', h[0], h[1] + 30, 0.9, 'march');
  counter(ctx, 1500, 260, 9, 'MILES', 170, c6_P(t, "Washington's plan", 'nine'), { c: C.navy });
  const D = c6_P(t, "Washington's plan", 'dawn'); if (D > 0) { g(ctx, 1500, 800, D, (c) => { rays(c, 0, 0, C.goldL, 14, NOW * 0.2, 200, 0.8); S(c, ell(0, 0, 70), C.gold, { lw: 5 }); }); tag(ctx, 'ATTACK AT DAWN', 1500, 930, D, { px: 50, col: C.red, c: C.white }); } });
});
fx('whoosh', at("Washington's plan", 'march'), { gain: 0.25 }); fx('ding', at("Washington's plan", 'dawn'), { gain: 0.3 });
sc('What could possibly', (ctx, t, lt, s) => { c6_snowNight(ctx, t, { floor: '#DCE4E8' });
  for (let i = 0; i < 5; i++) cloud(ctx, 1200 + i * 200 - lt * 120, 140 + (i % 2) * 70, 1.1, '#5A6478');
  man(ctx, 'wash', 760, 1070, 2.1, { armR: 'cheer', armL: 'hip', mouth: 'grin', eyes: 'happy' }, t);
  bubble(ctx, 'What could|go wrong?', 1400, 420, 960, 330, pop(lt, 0.1), { px: 64 });
});
fx('blip', at('What could possibly', 'wrong'), { gain: 0.3 });

// ---- L4 the storm
sc('A storm', (ctx, t, lt, s) => { const R = at('A storm', 'rain'), SL = at('A storm', 'sleet'), SN = at('A storm', 'snow');
  ctx.fillStyle = '#273246'; ctx.fillRect(-60, -60, VW + 120, VH + 120); for (let i = 0; i < 6; i++) cloud(ctx, ((i * 400 + t * 60) % 2400) - 240, 120 + (i % 3) * 60, 1.4, '#46536A');
  iceRiver(ctx, 700, t, { col: '#2E4A5C' });
  durham(ctx, 900, 820, 1.2, (c) => { for (let i = 0; i < 5; i++) man(c, i === 2 ? 'wash' : 'cont', -300 + i * 150, -10, 0.75, { armR: i === 2 ? 'point' : 'hold', mouth: 'grit', brows: 'worry' }, t); });
  iceRiver(ctx, 940, t + 5, { col: '#2E4A5C' });
  if (t < SL) weather(ctx, t, 'rain', 90); else if (t < SN) weather(ctx, t, 'hail', 50); else weather(ctx, t, 'snow', 110);
  if (Math.sin(t * 9) > 0.97 && t < SL) { ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = C.white; ctx.fillRect(-60, -60, VW + 120, VH + 120); ctx.restore(); }
  tag(ctx, 'FREEZING RAIN', 420, 200, c6_P(t, 'A storm', 'rain'), { px: 56, col: C.royL });
  tag(ctx, 'SLEET', 960, 280, c6_P(t, 'A storm', 'sleet'), { px: 56, col: C.white });
  tag(ctx, 'SNOW', 1480, 200, c6_P(t, 'A storm', 'snow'), { px: 56, col: C.white });
});
fx('buzz', at('A storm', 'storm'), { gain: 0.2 }); fx('swish', at('A storm', 'snow'), { gain: 0.25 });
sc(['A storm', 'river'], (ctx, t, lt, s) => { ctx.fillStyle = '#2E3D52'; ctx.fillRect(-60, -60, VW + 120, VH + 120);
  iceRiver(ctx, 200, t * 1.6, { col: '#2E4A5C' }); weather(ctx, t, 'snow', 80);
  for (let i = 0; i < 3; i++) { const x = ((i * 700 + t * 180) % 2400) - 300; g(ctx, x, 560 + i * 180, 1.3, (c) => S(c, 'M-160 0 L-90 -40 L120 -36 L170 10 L60 44 L-120 40Z', C.white, { lw: 6 }), Math.sin(t + i) * 0.08); }
  big(ctx, 'CHUNKS OF ICE', 960, 220, 140, c6_G(t, 'A storm', 'ice'), { c: C.royD });
});
fx('slap', at('A storm', 'chunks'), { gain: 0.3 });

// ---- L5 2,400 men, boats, horses, cannons
sc('About two thousand', (ctx, t, lt, s) => { c6_snowNight(ctx, t, { floor: '#D6DEE4', sky: '#2B3A52' });
  army(ctx, 'cont', 900, 1070, { cols: 9, rows: 3, s: 1.3, pose: 'march', fps: 5 });
  weather(ctx, t, 'snow', 60);
  const T = at('About two thousand', 'hundred'); counter(ctx, 960, 230, lerp(0, 2400, eout(win(t, s.a, T + 0.5))), 'MEN', 190, c6_G(t, 'About two thousand', 'two'));
});
fx('count', at('About two thousand', 'two'), { gain: 0.3 });
sc(['About two thousand', 'cross'], (ctx, t, lt, s) => { c6_snowNight(ctx, t, { floor: null, sky: '#2B3A52', mx: 300, my: 180 });
  iceRiver(ctx, 620, t, { col: '#2E4A5C' });
  durham(ctx, 700, 760, 1.05, (c) => { for (let i = 0; i < 6; i++) man(c, 'cont', -330 + i * 130, -10, 0.68, { armR: 'hold', armL: 'hold', held: i % 2 ? hMusket : null, mouth: 'grit' }, t + i); });
  durham(ctx, 1450, 900, 1.25, (c) => { for (let i = 0; i < 5; i++) man(c, i % 2 ? 'militia' : 'cont', -300 + i * 150, -10, 0.72, { armR: [0.4, 1.2], held: (k) => L(k, [[-160, 0], [220, 0]], 10, C.brown), mouth: 'grit' }, t + i); });
  iceRiver(ctx, 980, t + 3, { col: '#2E4A5C' }); weather(ctx, t, 'snow', 60);
  tag(ctx, 'LONG, HEAVY CARGO BOATS', 960, 160, c6_P(t, 'About two thousand', 'cargo'), { px: 56, col: C.white });
});
fx('slap', at('About two thousand', 'boats'), { gain: 0.25 });
sc(['About two thousand', 'horses'], (ctx, t, lt, s) => { c6_snowNight(ctx, t, { floor: null, sky: '#2B3A52', mx: 1700 });
  iceRiver(ctx, 640, t, { col: '#2E4A5C' });
  durham(ctx, 900, 860, 1.5, (c) => { horse(c, -200, -10, 0.75, { col: C.brownL }); horse(c, 130, -10, 0.75, { col: C.soft, dir: -1 }); g(c, 290, -40, 0.4, (k) => cannon(k, 0, 0, 1, { dir: -1 })); });
  iceRiver(ctx, 990, t + 3, { col: '#2E4A5C' }); weather(ctx, t, 'snow', 60);
  const T = at('About two thousand', 'eighteen'); counter(ctx, 1500, 230, lerp(0, 18, eout(win(t, s.a, T + 0.6))), 'CANNONS', 170, c6_G(t, 'About two thousand', 'eighteen'), { c: C.white, plate: C.navy, lc: C.white });
  tag(ctx, 'HORSES', 420, 200, c6_P(t, 'About two thousand', 'horses'), { px: 56 });
});
fx('count', at('About two thousand', 'eighteen'), { gain: 0.3 });

// ---- L6 late, no shoes
sc("They're hours", (ctx, t, lt, s) => { c6_snowNight(ctx, t, { floor: '#DCE4E8', sky: '#34465F' }); weather(ctx, t, 'snow', 50);
  clock(ctx, 1320, 480, 260, 3 + lt * 2.2, (lt * 132) % 60);
  man(ctx, 'wash', 520, 1070, 2.0, { armR: 'head', armL: 'hip', mouth: 'grit', brows: 'worry', sweat: true }, t);
  stamp(ctx, 'HOURS BEHIND', 1320, 860, c6_P(t, "They're hours", 'behind'), { px: 80 });
});
fx('tock', at("They're hours", 'hours'), { gain: 0.3 });
sc(["They're hours", 'some'], (ctx, t, lt, s) => { set(ctx, '#C8D2DA', '#E9EFF2', { fy: 820, plain: true }); weather(ctx, t, 'snow', 60);
  c6_foot(ctx, 640, 1000, 1.9); c6_foot(ctx, 1120, 1010, 1.9);
  for (let i = 0; i < 6; i++) S(ctx, ell(300 + i * 280, 1050, 90, 18), C.white, { lw: 3 });
  big(ctx, 'NO SHOES', 960, 230, 160, c6_G(t, "They're hours", 'shoes'), { c: C.redD });
});
fx('thud', at("They're hours", 'shoes'), { gain: 0.25 });

// ---- L7 8 am, storm into Trenton
sc('And at about eight', (ctx, t, lt, s) => { const ST = at('And at about eight', 'storm');
  day(ctx, t, { sky: '#E7C9A6', floor: '#E2E8EC', sun: C.gold, sx: 1600, sy: 300, n: 2 });
  for (let i = 0; i < 6; i++) house(ctx, 80 + i * 360, 860, 1.0, { col: brick[i % 5], roof: C.white, smoke: i % 2 === 1 });
  const u = eout(win(t, ST - 0.3, ST + 1.2)); army(ctx, 'cont', lerp(-150, 820, u), 1070, { cols: 8, rows: 3, s: 1.3, pose: 'run' });
  clock(ctx, 1600, 260, 120, 8, 0);
  tag(ctx, '8 IN THE MORNING', 1500, 460, c6_P(t, 'And at about eight', 'eight'), { px: 50 });
  tag(ctx, 'TRENTON', 960, 150, c6_P(t, 'And at about eight', 'trenton'), { px: 64, col: C.red, c: C.white });
});
fx('impact', at('And at about eight', 'storm'), { gain: 0.35 });

// ---- L8-9 myth
sc('You might have heard', (ctx, t, lt, s) => { set(ctx, '#D7B98A', '#7A5638', { fy: 900 });
  pine(ctx, 1560, 900, 1.3, C.greenD); for (let i = 0; i < 7; i++) S(ctx, ell(1480 + hsh(i, 2) * 160, 520 + i * 50, 14), [C.red, C.gold, C.white][i % 3], { lw: 3 });
  man(ctx, 'hessian', 760, 1070, 2.05, { armR: 'cheer', held: (c) => c6_beer(c, 60, 40, 0.7, 1.5), armL: 'hip', mouth: 'grin', eyes: 'happy', lean: Math.sin(t * 2.5) * 0.06 }, t);
  for (let i = 0; i < 3; i++) { const q = (lt * 0.7 + i / 3) % 1; S(ctx, ell(1080 + i * 60, 400 - q * 200, 16 + q * 10), C.white, { lw: 3 }); }
  tag(ctx, 'ALL DRUNK?', 1300, 230, c6_P(t, 'You might have heard', 'drunk'), { px: 72, col: C.goldL });
  tag(ctx, 'THE STORY', 380, 200, pop(lt, 0.1), { px: 48 });
});
fx('pop', at('You might have heard', 'drunk'), { gain: 0.3 });
sc('Historians say', (ctx, t, lt, s) => { set(ctx, '#E5D5B5', null, { rays: '#EFE3C9' });
  c6_beer(ctx, 960, 900, 3.0); cross(ctx, 1000, 640, 300, eout(win(t, at('Historians say', 'probably'), at('Historians say', 'not') + 0.3)), C.red);
  stamp(ctx, 'PROBABLY NOT', 960, 200, c6_P(t, 'Historians say', 'not'), { px: 100 });
});
fx('erase', at('Historians say', 'not'), { gain: 0.35 });
sc(['Historians say', 'exhausted'], (ctx, t, lt, s) => { set(ctx, '#AFC0CF', '#6E7F8F', { fy: 900 });
  bust(ctx, 'hessian', 700, 1700, 3.4, { armR: 'head', mouth: 'o', eyes: 'shut', brows: 'worry', tilt: Math.sin(t * 1.5) * 0.08 }, t);
  for (let i = 0; i < 3; i++) { const q = (lt * 0.6 + i / 3) % 1; txt(ctx, 'z', 1050 + q * 140, 380 - q * 200, 60 + q * 40, { f: F.slab, c: C.navy, a: 1 - q }); }
  g(ctx, 1450, 560, 1 + Math.sin(t * 30) * 0.03, (c) => bell(c, 0, 0, 1.1, { ring: 1 }));
  tag(ctx, 'EXHAUSTED', 700, 200, pop(lt, 0.05), { px: 64, col: C.white, c: C.royD });
  tag(ctx, 'WEEKS OF ALARMS', 1450, 900, c6_P(t, 'Historians say', 'alarms'), { px: 52, col: C.red, c: C.white });
});
fx('bell', at('Historians say', 'alarms'), { gain: 0.25 });

// ---- L10-11 the fight
sc('The fight lasts', (ctx, t, lt, s) => { day(ctx, t, { sky: '#D9D6CC', floor: '#E2E8EC', n: 2 });
  for (let i = 0; i < 5; i++) house(ctx, 100 + i * 430, 860, 1.0, { col: brick[(i + 2) % 5], roof: C.white, smoke: false });
  army(ctx, 'cont', 500, 1080, { cols: 4, rows: 2, s: 1.8, pose: 'aim' }); volley(ctx, 380, 800, 700, 4, (lt * 1.2) % 2.4, 1, 1.5);
  clock(ctx, 1400, 560, 260, 8 + lt * 0.4, (lt * 24) % 60);
  tag(ctx, 'ABOUT AN HOUR', 1400, 900, c6_P(t, 'The fight lasts', 'hour'), { px: 56 });
});
fx('impact', at('The fight lasts', 'fight'), { gain: 0.3 });
sc('Around nine hundred', (ctx, t, lt, s) => { day(ctx, t, { sky: '#DCD9CF', floor: '#E2E8EC', n: 2 });
  army(ctx, 'hess', 960, 1070, { cols: 9, rows: 3, s: 1.25, pose: 'cheer' });
  const T = at('Around nine hundred', 'hundred'); counter(ctx, 960, 230, lerp(0, 900, eout(win(t, s.a, T + 0.4))), 'HESSIANS', 180, c6_G(t, 'Around nine hundred', 'nine'));
  stamp(ctx, 'CAPTURED', 1500, 440, c6_P(t, 'Around nine hundred', 'captured'), { px: 80 });
});
fx('stamp', at('Around nine hundred', 'captured'), { gain: 0.35 });
sc(['Around nine hundred', 'twentytwo'], (ctx, t, lt, s) => { sombre(ctx, t, lt, [{ s: '22 Hessians killed', px: 84 }, { s: 'Americans lost in the fight:', px: 56, at: at('Around nine hundred', 'americans') - s.a }, { s: 'none', px: 84, at: at('Around nine hundred', 'no') - s.a }], { y: 380, gap: 150 }); }, { quiet: true });

// ---- L12 first win
sc("It's a small battle", (ctx, t, lt, s) => { mapShot(ctx, lt, s, 'colonies', { lon: -75.5, lat: 40.0, z: 110 }, { fill: colFill(13), dots: [[...PL.trenton, '']] }, (cam) => {
  const [x, y] = proj(cam, ...PL.trenton); S(ctx, ell(x, y, 90), null, { lw: 12, line: C.gold }); L(ctx, [[x + 64, y + 64], [x + 170, y + 170]], 22, C.gold);
  tag(ctx, 'A SMALL BATTLE', x + 300, y + 230, c6_P(t, "It's a small battle", 'small'), { px: 56 }); });
});
sc(["It's a small battle", 'first'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#F2CF94', floor: '#E2E8EC', sun: C.gold, sx: 960, sy: 520, n: 2 }); rays(ctx, 960, 520, 'rgba(255,240,200,0.35)', 18, t * 0.1);
  army(ctx, 'cont', 960, 1070, { cols: 9, rows: 3, s: 1.2, pose: 'cheer', sync: false }); flagPole(ctx, 1640, 900, 1.1, 'usa', 420);
  big(ctx, 'FIRST WIN', 960, 180, 150, c6_G(t, "It's a small battle", 'first'), { c: C.roy });
  tag(ctx, 'IN MONTHS', 960, 330, c6_P(t, "It's a small battle", 'months'), { px: 56, col: C.red, c: C.white });
  confetti(ctx, t, 40);
}, { trans: 'iris', ix: 960, iy: 520 });
fx('success', at("It's a small battle", 'won'), { gain: 0.35 });

// ---- L13 Princeton
sc('About a week later', (ctx, t, lt, s) => { day(ctx, t, { sky: '#D1DCE2', floor: '#E2E8EC', n: 3 }); pines(ctx, 860, 7, 0.7, 2, true);
  c6_cal(ctx, 1450, 520, 1.2, 'JANUARY', '+7', 'DAYS LATER', { mpx: 150 });
  horse(ctx, lerp(300, 700, eio(win(lt, 0, s.d))), 1050, 1.35, { gait: 'walk', rider: 'wash', riderO: { armR: 'point', mouth: 'smile' } });
  tag(ctx, 'AGAIN!', 640, 220, c6_P(t, 'About a week later', 'again'), { px: 72, col: C.gold });
});
sc(['About a week later', 'beats'], (ctx, t, lt, s) => { mapShot(ctx, lt, s, { lon: -74.75, lat: 40.28, z: 1400 }, { lon: -74.72, lat: 40.3, z: 1500 }, { fill: { pa: C.roy, nj: '#3D6A9A' }, dots: [[...PL.trenton, 'Trenton', 'down'], [...PL.princeton, 'Princeton', 'up']] }, (cam) => {
  mapArrow(ctx, cam, [PL.trenton[0] - 0.01, PL.trenton[1] + 0.01], [PL.princeton[0] - 0.02, PL.princeton[1] - 0.01], eout(win(lt, 0.1, 1.0)), { col: C.gold, w: 18 });
  const [x, y] = proj(cam, ...PL.princeton); tick(ctx, x + 160, y + 40, 70, c6_P(t, 'About a week later', 'princeton'));
  tag(ctx, 'BEATS A BRITISH FORCE', 960, 960, c6_P(t, 'About a week later', 'british'), { px: 54, col: C.white }); });
});
fx('success', at('About a week later', 'princeton'), { gain: 0.3 });
sc('Suddenly', (ctx, t, lt, s) => { set(ctx, '#2F5584', null, { rays: '#3D6A9A', ra: 1 });
  const u = eback(win(lt, 0.0, 0.9)); flagPole(ctx, 860, 1120, 2.4, 'usa', lerp(180, 330, u));
  big(ctx, 'NOT DEAD', 960, 200, 170, c6_G(t, 'Suddenly', 'dead'), { c: C.redD });
  for (let i = 0; i < 4; i++) sparkle(ctx, 500 + i * 300, 500 + (i % 2) * 200, 30 + Math.sin(t * 5 + i) * 10, C.goldL);
  tag(ctx, 'THE REVOLUTION', 960, 360, pop(lt, 0.05), { px: 56, col: C.white });
}, { punch: 1.9 });
fx('success', at('Suddenly', 'dead'), { gain: 0.3 });

// ---- L15-16 Burgoyne's plan
sc('Then comes 1777', (ctx, t, lt, s) => { set(ctx, '#D9C3A0', null, { rays: '#E4D2B4', ra: 1 });
  for (let i = 0; i < 3; i++) { const q = clamp(lt * 2.2 - i); if (q < 1) g(ctx, 960, 560, 1, (c) => c6_cal(c, 0, 0, 1.6, 'YEAR', String(1774 + i), '', { mpx: 130 }), -q * 1.3); }
  c6_cal(ctx, 960, 560, 1.6, 'YEAR', '1777', '', { mpx: 130, pm: c6_G(t, 'Then comes 1777', '1777') });
  flagBrit(ctx, 1500, 300, 1.2); flagUSA(ctx, 240, 300, 1.2);
});
sc(['Then comes 1777', 'british'], (ctx, t, lt, s) => { set(ctx, '#B8574A', '#6E3A30', { fy: 900, panel: C.goldD });
  man(ctx, 'george', 520, 1070, 2.0, { armR: 'point', armL: 'hip', mouth: 'grin', brows: 'angry' }, t);
  frame(ctx, 1280, 480, 700, 520, (c) => { c.save(); c.scale(0.4, 0.4); c.translate(-960, -540); map(c, { lon: -73.2, lat: 42.6, z: 120 }, { fill: colFill(13) }); c.restore(); arrow(c, 0, -230, -20, 60, eout(win(t, at('Then comes 1777', 'plan') - 0.2, at('Then comes 1777', 'plan') + 0.6)), { col: C.red, bend: 0 }); });
  tag(ctx, 'A BIG PLAN', 1280, 900, c6_G(t, 'Then comes 1777', 'big'), { px: 64, col: C.gold });
});
fx('paper', at('Then comes 1777', '1777'), { gain: 0.3 });
sc('An army will march', (ctx, t, lt, s) => { mapShot(ctx, lt, s, { lon: -73.5, lat: 43.6, z: 150 }, { lon: -73.4, lat: 43.0, z: 165 }, { fill: colFill(13), }, (cam) => {
  const h = mapRoute(ctx, cam, [[-73.6, 45.5], [-73.4, 44.6], PL.ticonderoga, PL.saratoga, PL.albany], eio(win(t, s.a, at('An army will march', 'canada') + 1.2)), { col: C.red });
  unit(ctx, 'redc', h[0], h[1] + 30, 0.6, 'march');
  tag(ctx, 'FROM CANADA', 1400, 200, c6_P(t, 'An army will march', 'canada'), { px: 56, col: C.red, c: C.white }); });
});
fx('whoosh', at('An army will march', 'march'), { gain: 0.25 });
sc(['An army will march', 'general'], (ctx, t, lt, s) => { set(ctx, '#C9D6C4', '#8E9F7A', { fy: 900, rays: '#D6E0D0' });
  man(ctx, 'burgoyne', 860, 1070, 2.15, { armR: 'cheer', armL: 'hip', mouth: 'grin' }, t);
  tag(ctx, 'GENERAL JOHN BURGOYNE', 860, 990, c6_G(t, 'An army will march', 'john'), { px: 58, col: C.red, c: C.white });
});
fx('pop', at('An army will march', 'burgoyne'), { gain: 0.3 });
sc(['An army will march', 'cut'], (ctx, t, lt, s) => { const u = eio(win(lt, 0.1, 1.4));
  mapShot(ctx, lt, s, { lon: -72.6, lat: 42.6, z: 190 }, { lon: -72.6, lat: 42.6, z: 190 }, { fill: Object.assign(colFill(13), { nh: C.gold, ma: C.gold, ri: C.gold, ct: C.gold }), labels: [[-71.6, 43.9, 'NEW ENGLAND', 54, C.ink]] }, (cam) => {
  const pts = [[-73.6, 45.2], [-73.4, 43.8], [-73.65, 43.0], [-73.75, 42.0], [-74.0, 40.9]].map((p) => proj(cam, ...p)); ctx.save(); ctx.setLineDash([26, 20]); ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.stroke(); ctx.restore();
  const k = Math.min(pts.length - 1.001, u * (pts.length - 1)), i = Math.floor(k), f = k - i, x = lerp(pts[i][0], pts[i + 1][0], f), y = lerp(pts[i][1], pts[i + 1][1], f);
  c6_scissors(ctx, x, y, 1.4, 0.25 + Math.abs(Math.sin(t * 9)) * 0.25);
  tag(ctx, 'CUT OFF', 1500, 900, c6_P(t, 'An army will march', 'off'), { px: 62, col: C.red, c: C.white }); });
});
fx('slap', at('An army will march', 'cut'), { gain: 0.3 });

// ---- L17-18 wine, forest
sc('Burgoyne brings', (ctx, t, lt, s) => { day(ctx, t, { sky: '#CFE0D6', floor: '#9DB77E', n: 2 }); pines(ctx, 860, 8, 0.8, 5);
  cart(ctx, 1350, 1000, 1.1, { load: 'furniture', horse: 1, roll: 1 });
  man(ctx, 'burgoyne', 560, 1070, 2.0, { armR: [1.4, 1.2], held: (c) => g(c, 40, 0, 0.6, (k) => c6_glass(k, 0, 0, 1), 1.57), armL: 'hip', mouth: 'smile', eyes: 'happy' }, t);
  for (let i = 0; i < 3; i++) c6_bottle(ctx, 160 + i * 70, 1060, 0.8, (i - 1) * 0.1);
  tag(ctx, 'FINE WINE', 560, 160, c6_P(t, 'Burgoyne brings', 'wine'), { px: 58, col: C.plumL });
  tag(ctx, 'A LOT OF LUGGAGE', 1350, 330, c6_P(t, 'Burgoyne brings', 'luggage'), { px: 54 });
});
fx('ding', at('Burgoyne brings', 'wine'), { gain: 0.25 });
sc('He also drags', (ctx, t, lt, s) => { day(ctx, t, { sky: '#B9CDBF', floor: '#7E9468', n: 1 });
  pines(ctx, 760, 12, 1.0, 7);
  army(ctx, 'redc', 960, 1060, { cols: 7, rows: 3, s: 1.5, pose: 'march', fps: 3 });
  pine(ctx, 80, 1180, 1.6, '#4A6B4A'); pine(ctx, 1840, 1180, 1.7, '#4A6B4A');
  tag(ctx, 'THOUSANDS OF MEN', 640, 150, c6_P(t, 'He also drags', 'thousands'), { px: 54, col: C.red, c: C.white });
  tag(ctx, 'THICK FOREST', 1400, 250, c6_P(t, 'He also drags', 'forest'), { px: 54, col: C.greenL });
});
fx('boot', at('He also drags', 'drags'), { gain: 0.3 });
sc(['He also drags', 'americans'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#C9D8C2', floor: '#8E7A52', n: 2 }); pines(ctx, 820, 9, 0.9, 3);
  flat(ctx, box(-80, 880, VW + 160, 120), '#B8A272');
  const C_ = at('He also drags', 'chop'), a = eio(win(t, C_ + 0.4, C_ + 1.3)) * 1.45; c6_fallTree(ctx, 1120, 960, 1.7, a);
  for (let i = 0; i < 2; i++) { const sw = Math.sin(t * 8 + i * 1.5); man(ctx, i ? 'militia2' : 'militia', 700 + i * 760, 1070, 1.7, { dir: i ? -1 : 1, armR: [1.2 + sw * 0.7, 0.4], held: (c) => { L(c, [[-40, 0], [180, 0]], 10, C.brown); S(c, 'M170 -40 L230 -30 L230 30 L170 20Z', C.greyD, { lw: 4 }); }, mouth: 'grin' }, t + i); }
  tag(ctx, 'EVERY ROAD', 960, 180, c6_P(t, 'He also drags', 'road'), { px: 62, col: C.white });
});
fx('thud', at('He also drags', 'trees'), { gain: 0.35 });

// ---- L19-20 Saratoga
sc('And at Saratoga', (ctx, t, lt, s) => { mapShot(ctx, lt, s, { lon: -73.4, lat: 43.0, z: 130 }, { lon: -73.6, lat: 43.0, z: 190 }, { fill: colFill(13), labels: [[-75.3, 42.6, 'NEW YORK', 52, C.white]], dots: [[...PL.saratoga, 'Saratoga', 'left']] }, (cam) => {
  const [x, y] = proj(cam, ...PL.saratoga); unit(ctx, 'redc', x + 40, y + 60, 0.8, 'stand'); unit(ctx, 'redc', x + 100, y + 60, 0.8, 'stand');
  chip(ctx, 'OCTOBER 1777', c6_P(t, 'And at Saratoga', 'october'), { col: C.red }); });
});
fx('pop', at('And at Saratoga', 'saratoga'), { gain: 0.3 });
sc(['And at Saratoga', 'surrounded'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#D5CBB0', floor: '#9DB77E', n: 2 }); pines(ctx, 700, 10, 0.6, 4);
  army(ctx, 'redc', 960, 880, { cols: 5, rows: 3, s: 0.9, pose: 'stand' });
  const r = lerp(1.3, 1, eout(win(lt, 0, 1.0)));
  for (let i = 0; i < 6; i++) unit(ctx, i % 2 ? 'mil' : 'cont', 960 + (i - 2.5) * 300 * r, 1080, 1.4, 'aim', { dir: i < 3 ? 1 : -1 });
  for (let i = 0; i < 4; i++) unit(ctx, 'cont', 960 + (i < 2 ? -1 : 1) * (600 + (i % 2) * 140) * r, 760, 0.9, 'aim', { dir: i < 2 ? 1 : -1 });
  tag(ctx, 'SURROUNDED', 960, 180, pop(lt, 0.05), { px: 70, col: C.red, c: C.white });
});
fx('impact', at('And at Saratoga', 'surrounded'), { gain: 0.3 });
sc('Burgoyne surrenders', (ctx, t, lt, s) => { day(ctx, t, { sky: '#D9D3C2', floor: '#A9BC82', n: 2 });
  army(ctx, 'redc', 960, 780, { cols: 12, rows: 2, s: 0.6, pose: 'stand' });
  man(ctx, 'burgoyne', 560, 1070, 2.0, { armR: 'fwd', held: hSword, mouth: 'frown', brows: 'worry' }, t);
  man(ctx, 'cont', 1350, 1070, 2.0, { dir: -1, armR: 'fwd', armL: 'hip', mouth: 'smile' }, t);
  const T = at('Burgoyne surrenders', 'six'); counter(ctx, 920, 230, lerp(0, 6000, eout(win(t, s.a, T + 0.6))), 'ALMOST', 150, c6_G(t, 'Burgoyne surrenders', 'six'), { c: C.redD });
  stamp(ctx, 'SURRENDER', 1400, 520, c6_P(t, 'Burgoyne surrenders', 'surrenders'), { px: 74 });
}, { trans: 'wipe' });
fx('stamp', at('Burgoyne surrenders', 'surrenders'), { gain: 0.35 });

// ---- L21-24 Franklin in Paris
sc('And across the ocean', (ctx, t, lt, s) => { mapShot(ctx, lt, s, 'americas', 'ocean', { fill: Object.assign(colFill(13), { fra: C.white, gbr: C.red }) }, (cam) => {
  const P0 = proj(cam, -74, 40.7), P1 = proj(cam, 2.35, 48.86); arrow(ctx, P0[0], P0[1], P1[0], P1[1], eout(win(lt, 0.3, 1.6)), { col: C.gold, dash: 1, bend: -0.2 });
  const p = c6_P(t, 'And across the ocean', 'somebody'); g(ctx, P1[0] - 260, P1[1] - 160, p, (c) => { S(c, ell(0, 0, 110, 130), C.gold, { lw: 6 }); S(c, ell(0, 0, 90, 110), C.navy, { lw: 0 }); txt(c, '?', 0, 6, 130, { f: F.slab, c: C.white }); });
  tag(ctx, 'VERY IMPORTANT', 960, 960, c6_P(t, 'And across the ocean', 'important'), { px: 54, col: C.goldL }); });
});
fx('sparkle', at('And across the ocean', 'somebody'), { gain: 0.3 });
sc('Benjamin Franklin', (ctx, t, lt, s) => { day(ctx, t, { sky: '#D4DDE6', floor: '#C9BFA6', n: 2 }); palace(ctx, 960, 820, 0.9, {});
  man(ctx, 'franklinfur', 760, 1070, 2.1, { armR: 'wave', armL: 'hip', mouth: 'smile' }, t);
  chip(ctx, 'PARIS', c6_P(t, 'Benjamin Franklin', 'paris'), { col: C.roy });
  tag(ctx, 'BENJAMIN FRANKLIN', 760, 990, c6_G(t, 'Benjamin Franklin', 'benjamin'), { px: 58, col: C.brown, c: C.white });
});
sc(['Benjamin Franklin', 'french'], (ctx, t, lt, s) => { set(ctx, '#E6C8C0', '#B88A7A', { fy: 900, rays: '#EED7D0' });
  man(ctx, 'franklinfur', 960, 1070, 1.9, { armR: 'wave', armL: 'hip', mouth: 'smile', eyes: 'happy' }, t);
  [['lady', 300, 1], ['noble1', 560, 1], ['lady2', 1360, -1], ['noble3', 1620, -1]].forEach(([w, x, d], i) => man(ctx, w, x, 1080, 1.4, { dir: d, armR: i % 2 ? 'cheer' : 'chest', armL: 'up', mouth: 'open', eyes: 'happy', hop: 8 }, t + i));
  for (let i = 0; i < 6; i++) { const q = (lt * 0.5 + i / 6) % 1; c6_heart(ctx, 260 + i * 290, 620 - q * 420, 30 + q * 10, i % 2 ? C.red : C.rose); }
  tag(ctx, 'THE FRENCH ADORE HIM', 960, 150, c6_P(t, 'Benjamin Franklin', 'adore'), { px: 58, col: C.white, c: C.redD });
});
fx('sparkle', at('Benjamin Franklin', 'adore'), { gain: 0.3 });
sc('He wears a plain', (ctx, t, lt, s) => { set(ctx, '#D8CDB8', null, { rays: '#E4DCCB' });
  bust(ctx, 'franklinfur', 640, 1700, 3.4, { mouth: 'smile', armR: 'chest' }, t);
  g(ctx, 1420, 600, 1.7, (c) => { S(c, ell(0, 120, 100, 30), C.brown, { lw: 5 }); L(c, [[0, 120], [0, -20]], 14, C.brown); S(c, ell(0, -60, 90, 80), C.wig, { lw: 5 }); for (const u of [-1, 1]) for (let k = 0; k < 2; k++) S(c, ell(u * 84, -20 + k * 40, 34, 20), C.wig, { lw: 4 }); S(c, box(-14, 10, 28, 60, 8), C.wig, { lw: 3 }); S(c, ell(0, 20, 26, 14), C.ink, { lw: 0 }); });
  cross(ctx, 1420, 520, 170, c6_P(t, 'He wears a plain', 'wig'), C.red);
  tag(ctx, 'PLAIN FUR CAP', 640, 140, c6_P(t, 'He wears a plain', 'fur'), { px: 56, col: C.brownL, c: C.white });
  tag(ctx, 'NO WIG', 1420, 860, c6_P(t, 'He wears a plain', 'wig'), { px: 54, col: C.red, c: C.white });
});
fx('pop', at('He wears a plain', 'wig'), { gain: 0.3 });
sc(['He wears a plain', 'his'], (ctx, t, lt, s) => { set(ctx, '#2F4A6A', null, { rays: '#3B5A80', ra: 0.8 });
  c6_ring(ctx, 400, 600, c6_G(t, 'He wears a plain', 'rings') * 1.4, 'franklinfur');
  c6_snuff(ctx, 960, 760, c6_G(t, 'He wears a plain', 'snuffboxes') * 1.3, 'franklinfur');
  portrait(ctx, 'franklinfur', 1520, 520, 200 * c6_G(t, 'He wears a plain', 'pictures'), { bg: C.tealL });
  tag(ctx, 'RINGS', 400, 960, c6_P(t, 'He wears a plain', 'rings'), { px: 50 }); tag(ctx, 'SNUFFBOXES', 960, 960, c6_P(t, 'He wears a plain', 'snuffboxes'), { px: 50 }); tag(ctx, 'PICTURES', 1520, 960, c6_P(t, 'He wears a plain', 'pictures'), { px: 50 });
  big(ctx, 'HIS FACE IS ON...', 960, 170, 100, pop(lt, 0.05), { c: C.goldL, plate: C.navy });
});
fx('pop', at('He wears a plain', 'rings'), { gain: 0.25 }); fx('pop', at('He wears a plain', 'snuffboxes'), { gain: 0.25 }); fx('pop', at('He wears a plain', 'pictures'), { gain: 0.25 });
sc("He's basically", (ctx, t, lt, s) => { set(ctx, '#7A3A5A', null, { rays: '#8E4A6C', ra: 1 });
  man(ctx, 'franklinfur', 960, 1070, 2.1, { armR: 'cheer', armL: 'hip', mouth: 'grin', eyes: 'happy' }, t);
  for (let i = 0; i < 8; i++) { const q = (t * 2.3 + hsh(i, 3)) % 1; if (q < 0.3) sparkle(ctx, 200 + hsh(i, 5) * 1500, 200 + hsh(i, 6) * 700, 60 * (1 - q / 0.3), C.white); }
  big(ctx, 'CELEBRITY', 960, 170, 160, c6_G(t, "He's basically", 'celebrity'), { c: C.gold, plate: C.plum });
  for (let i = 0; i < 2; i++) star(ctx, 300 + i * 1320, 520, 70, C.gold);
}, { punch: 1.1 });
fx('shutter', at("He's basically", 'celebrity'), { gain: 0.3 });

// ---- L25-26 France allies
sc('France still hates', (ctx, t, lt, s) => { set(ctx, '#D7C7B0', null, { rays: '#E2D6C2' });
  bust(ctx, 'noble2', 500, 1700, 3.0, { mod: { jac: C.roy, hat: 'crown', hatc: C.gold, sash: C.gold }, brows: 'angry', mouth: 'grit' }, t);
  bust(ctx, 'george', 1420, 1700, 3.0, { dir: -1, brows: 'angry', mouth: 'grit' }, t);
  for (let i = 0; i < 3; i++) { const j = Math.sin(t * 20 + i) * 10; S(ctx, `M${900 + j} ${400 + i * 120} L${960} ${440 + i * 120} L${920 - j} ${470 + i * 120} L${1010} ${520 + i * 120}`, null, { lw: 10, line: C.gold }); }
  tag(ctx, 'FRANCE', 500, 980, pop(lt, 0.05), { px: 52, col: C.roy, c: C.white }); tag(ctx, 'BRITAIN', 1420, 980, c6_P(t, 'France still hates', 'britain'), { px: 52, col: C.red, c: C.white });
  tag(ctx, 'THE LAST WAR', 960, 150, c6_P(t, 'France still hates', 'last'), { px: 56 });
});
fx('buzz', at('France still hates', 'hates'), { gain: 0.25 });
sc(['France still hates', 'saratoga'], (ctx, t, lt, s) => { set(ctx, '#C9D3E6', '#8E9FBE', { fy: 900 });
  c6_kingFr(ctx, 520, 1070, 2.0, { armR: 'hold', armL: 'hold', mouth: 'o', eyes: 'wide', brows: 'up' }, t);
  g(ctx, 1200, 540, 1, (c) => sheet(c, 0, 0, 700, 760, { head: 'GAZETTE', px: 64, lines: 0 }), 0.04);
  txt(ctx, 'SARATOGA:', 1210, 390, 76, { f: F.slab }); txt(ctx, 'AMERICANS', 1210, 480, 70, { f: F.slab, c: C.roy }); txt(ctx, 'CAN WIN!', 1210, 570, 80, { f: F.slab, c: C.redD, a: win(t, at('France still hates', 'win') - 0.2, at('France still hates', 'win') + 0.2) });
  for (let i = 0; i < 5; i++) flat(ctx, box(920, 650 + i * 36, 520 - (i % 2) * 120, 7), C.grey);
  tick(ctx, 1580, 300, 70, c6_P(t, 'France still hates', 'proves'));
});
fx('success', at('France still hates', 'win'), { gain: 0.3 });
sc('So, in February', (ctx, t, lt, s) => { set(ctx, '#D8CBB0', '#8A6243', { fy: 900, panel: C.stoneD });
  c6_cal(ctx, 960, 520, 1.5, 'FEBRUARY', '1778', '', { mpx: 120, pm: c6_G(t, 'So, in February', '1778') });
  man(ctx, 'franklinfur', 340, 1070, 1.6, { armR: 'wave', mouth: 'smile' }, t); c6_kingFr(ctx, 1580, 1070, 1.6, { dir: -1, armR: 'wave', mouth: 'smile' }, t);
}, { trans: 'up' });
fx('paper', at('So, in February', 'february'), { gain: 0.3 });
sc(['So, in February', 'signs'], (ctx, t, lt, s) => { set(ctx, '#C9B59A', '#7A5638', { fy: 900, rays: '#D6C4A6' });
  man(ctx, 'franklin', 640, 1070, 2.0, { armR: 'fwd', armL: 'hip', mouth: 'smile' }, t); man(ctx, 'noble2', 1280, 1070, 2.0, { dir: -1, armR: 'fwd', armL: 'hip', mouth: 'smile' }, t);
  flagPole(ctx, 120, 1000, 1.0, 'usa', 500); flagPole(ctx, 1800, 1000, 1.0, 'fr', 500);
  big(ctx, 'ALLIANCE', 960, 190, 150, c6_G(t, 'So, in February', 'alliance'), { c: C.roy });
  burst(ctx, 960, 560, 80, c6_P(t, 'So, in February', 'alliance'), C.gold);
});
fx('success', at('So, in February', 'alliance'), { gain: 0.3 });
sc(['So, in February', 'ships'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#CFE0E6', n: 2 }); sea(ctx, 700, t);
  g(ctx, 420, 760, c6_G(t, 'So, in February', 'ships'), (c) => ship(c, 0, 0, 0.9, { flag: 'fr' }));
  sea(ctx, 860, t + 2, { col: C.tealD });
  army(ctx, 'frw', 1080, 1060, { cols: 4, rows: 2, s: 1.1 * c6_G(t, 'So, in February', 'soldiers'), pose: 'march' });
  g(ctx, 1640, 1040, c6_G(t, 'So, in February', 'money'), (c) => { bag(c, -80, 0, 1.2); bag(c, 90, 10, 1.0); coins(c, 0, 30, 6, 0.9); });
  tag(ctx, 'SHIPS', 420, 180, c6_P(t, 'So, in February', 'ships'), { px: 56 }); tag(ctx, 'SOLDIERS', 1080, 480, c6_P(t, 'So, in February', 'soldiers'), { px: 56 }); tag(ctx, 'MONEY', 1640, 620, c6_P(t, 'So, in February', 'money'), { px: 56, col: C.gold });
});
fx('pop', at('So, in February', 'ships'), { gain: 0.25 }); fx('pop', at('So, in February', 'soldiers'), { gain: 0.25 }); fx('coin', at('So, in February', 'money'), { gain: 0.3 });

// ---- L27-29 Valley Forge
sc("Washington doesn't", (ctx, t, lt, s) => { set(ctx, '#BFD0DC', '#8E9FB0', { fy: 900 }); confetti(ctx, t, 30);
  man(ctx, 'wash', 820, 1070, 2.1, { armR: 'cheer', armL: 'cheer', mouth: 'grin', eyes: 'happy', hop: t < at("Washington doesn't", 'celebrate') ? 7 : 0 }, t);
  stamp(ctx, 'NOT YET', 1380, 480, c6_P(t, "Washington doesn't", 'yet'), { px: 120 });
});
fx('error', at("Washington doesn't", 'yet'), { gain: 0.3 });
sc('His army spends', (ctx, t, lt, s) => { day(ctx, t, { sky: '#C6CFD6', floor: '#EEF2F4', n: 3, grass: false }); pines(ctx, 760, 10, 0.7, 8, true);
  for (let i = 0; i < 4; i++) g(ctx, 260 + i * 460, 1000 - (i % 2) * 70, c6_G(t, 'His army spends', 'huts'), (c) => hut(c, 0, 0, 1.4 - (i % 2) * 0.2, { lit: i % 2 }));
  weather(ctx, t, 'snow', 60);
  chip(ctx, 'WINTER', pop(lt, 0.05), { col: C.roy });
  tag(ctx, 'VALLEY FORGE', 960, 200, c6_P(t, 'His army spends', 'valley'), { px: 70, col: C.white, c: C.royD });
  tag(ctx, 'WOODEN HUTS', 1500, 400, c6_P(t, 'His army spends', 'huts'), { px: 50 });
});
fx('pop', at('His army spends', 'valley'), { gain: 0.3 });
sc(['His army spends', 'short'], (ctx, t, lt, s) => { set(ctx, '#C9D3DA', '#A8B4BE', { fy: 900, plain: true }); weather(ctx, t, 'snow', 40);
  g(ctx, 400, 700, c6_G(t, 'His army spends', 'food'), (c) => c6_plate(c, 0, 0, 1.5));
  g(ctx, 960, 640, c6_G(t, 'His army spends', 'blankets'), (c) => c6_blanket(c, 0, 0, 1.3));
  g(ctx, 1480, 820, c6_G(t, 'His army spends', 'shoes'), (c) => c6_foot(c, 0, 0, 1.3));
  tag(ctx, 'FOOD', 400, 950, c6_P(t, 'His army spends', 'food'), { px: 54 }); tag(ctx, 'BLANKETS', 960, 950, c6_P(t, 'His army spends', 'blankets'), { px: 54 }); tag(ctx, 'SHOES', 1480, 950, c6_P(t, 'His army spends', 'shoes'), { px: 54 });
  big(ctx, 'SHORT OF...', 960, 200, 130, pop(lt, 0.05), { c: C.navy });
});
fx('blip', at('His army spends', 'food'), { gain: 0.25 }); fx('blip', at('His army spends', 'blankets'), { gain: 0.25 }); fx('blip', at('His army spends', 'shoes'), { gain: 0.25 });
sc('Around two thousand', (ctx, t, lt, s) => { sombre(ctx, t, lt, [{ s: 'Around 2,000 men die', px: 84 }, { s: 'at Valley Forge', px: 60 }, { s: 'mostly of disease', px: 64, at: at('Around two thousand', 'mostly') - s.a }], { y: 380, gap: 150 }); }, { quiet: true });

// ---- L30-34 von Steuben
sc('And then, a strange', (ctx, t, lt, s) => { day(ctx, t, { sky: '#D6DEE4', floor: '#EEF2F4', n: 2, grass: false }); for (let i = 0; i < 3; i++) hut(ctx, 200 + i * 300, 860, 0.7);
  horse(ctx, lerp(2100, 1300, eout(win(lt, 0, 1.6))), 1060, 1.3, { gait: lt < 1.6 ? 'walk' : null, dir: -1, rider: 'steuben', riderO: { armR: 'wave', mouth: 'grin' } });
  for (let i = 0; i < 2; i++) man(ctx, 'cont', 420 + i * 260, 1070, 1.5, { armR: 'shrug', armL: 'hip', mouth: 'o', eyes: 'wide' }, t + i);
  bigQ(ctx, 560, 300, 160, C.redD, c6_P(t, 'And then, a strange', 'strange'));
  tag(ctx, 'A STRANGE MAN', 1300, 220, c6_P(t, 'And then, a strange', 'man'), { px: 56 });
});
fx('jump', at('And then, a strange', 'arrives'), { gain: 0.25 });
sc(['And then, a strange', 'prussian'], (ctx, t, lt, s) => { set(ctx, '#C9C0D8', null, { rays: '#D6CFE2', ra: 1 });
  man(ctx, 'steuben', 860, 1070, 2.2, { armR: 'salute', armL: 'hip', mouth: 'grin' }, t);
  star(ctx, 1460, 420, 110 * c6_P(t, 'And then, a strange', 'officer'), C.gold);
  tag(ctx, 'PRUSSIAN OFFICER', 1460, 640, c6_P(t, 'And then, a strange', 'officer'), { px: 52 });
  tag(ctx, 'BARON VON STEUBEN', 860, 990, c6_G(t, 'And then, a strange', 'baron'), { px: 60, col: C.roy, c: C.white });
});
fx('pop', at('And then, a strange', 'steuben'), { gain: 0.3 });
sc('He barely speaks', (ctx, t, lt, s) => { set(ctx, '#E0D6BE', '#9C8A6A', { fy: 900 });
  man(ctx, 'steuben', 600, 1070, 2.05, { armR: 'shrug', armL: 'shrug', mouth: 'wavy', brows: 'worry' }, t);
  book(ctx, 1320, 600, 0.75, [{ s: 'ENGLISH', px: 50, f: F.slab, y: -120 }], [{ s: '???', px: 80, f: F.slab, c: C.redD, y: -40 }]);
  tag(ctx, 'BARELY SPEAKS ENGLISH', 1320, 220, c6_P(t, 'He barely speaks', 'english'), { px: 50 });
});
fx('blip', at('He barely speaks', 'english'), { gain: 0.25 });
sc(['He barely speaks', 'shouts'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#D6DEE4', floor: '#E6ECEE', n: 2, grass: false });
  army(ctx, 'cont', 1350, 1070, { cols: 4, rows: 2, s: 1.2, pose: 'stand', dir: -1 });
  man(ctx, 'steuben', 520, 1070, 2.05, { armR: 'shake', armL: 'hip', mouth: 'shout', brows: 'angry' }, t);
  bubble(ctx, 'ACHTUNG!', 1000, 260, 700, 330, c6_P(t, 'He barely speaks', 'german'), { px: 80 });
  bubble(ctx, 'SACREBLEU!', 1450, 480, 720, 360, c6_P(t, 'He barely speaks', 'french'), { px: 70 });
});
fx('slap', at('He barely speaks', 'german'), { gain: 0.3 }); fx('slap', at('He barely speaks', 'french'), { gain: 0.3 });
sc(['He barely speaks', 'gets'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#D6DEE4', floor: '#E6ECEE', n: 2, grass: false });
  man(ctx, 'steuben', 440, 1070, 1.9, { armR: 'point', armL: 'hip', mouth: 'shout', brows: 'angry' }, t);
  man(ctx, 'cont', 880, 1070, 1.8, { armR: 'talk', armL: 'hip', mouth: 'shout', mod: { hat: null } }, t);
  army(ctx, 'cont', 1500, 1070, { cols: 3, rows: 2, s: 1.2, pose: 'stand', dir: -1 });
  bubble(ctx, '#@!%&!', 1150, 260, 940, 380, c6_P(t, 'He barely speaks', 'swear'), { px: 90, c: C.redD });
  tag(ctx, 'HIS ASSISTANT', 880, 990, c6_P(t, 'He barely speaks', 'assistant'), { px: 52 });
  tag(ctx, 'IN ENGLISH', 1500, 560, c6_P(t, 'He barely speaks', 'english', 1), { px: 50, col: C.gold });
});
fx('buzz', at('He barely speaks', 'swear'), { gain: 0.25 });
sc('It works.', (ctx, t, lt, s) => { set(ctx, '#BFD7C0', null, { rays: '#CFE3CF', ra: 1 });
  army(ctx, 'cont', 960, 1070, { cols: 8, rows: 2, s: 1.35, pose: 'stand' });
  tick(ctx, 960, 300, 140, ghost(lt, 0.15)); big(ctx, 'IT WORKS', 960, 500, 120, ghost(lt, 0.1), { c: C.greenD });
}, { punch: 0.3 });
fx('success', at('It works.', 'works'), { gain: 0.3 });
sc('He teaches', (ctx, t, lt, s) => { set(ctx, '#E5DCC6', '#B8A878', { fy: 900 });
  for (let i = 0; i < 3; i++) flat(ctx, box(40 + i * 620, 120, 600, 760), ['#CFDCE4', '#E4D7C4', '#D6E0CF'][i]);
  const W = ['march', 'load', 'charge'], P = ['march', 'stand', 'run'];
  for (let i = 0; i < 3; i++) { const p = c6_G(t, 'He teaches', W[i]); unit(ctx, 'cont', 340 + i * 620, 1040, 2.4 * p, P[i]); if (i === 1) unit(ctx, 'cont', 340 + 620 + 150, 1040, 2.4 * p, 'aim'); tag(ctx, W[i].toUpperCase(), 340 + i * 620, 220, c6_P(t, 'He teaches', W[i]), { px: 58, col: i === 2 ? C.red : C.white, c: i === 2 ? C.white : C.ink }); }
  tag(ctx, 'THE SAME WAY', 960, 980, c6_P(t, 'He teaches', 'same'), { px: 50, col: C.gold });
});
fx('click', at('He teaches', 'march'), { gain: 0.3 }); fx('click', at('He teaches', 'load'), { gain: 0.3 }); fx('click', at('He teaches', 'charge'), { gain: 0.3 });
sc('By the spring', (ctx, t, lt, s) => { day(ctx, t, { sky: '#CFE4D6', floor: '#9DC07E', n: 3 }); for (let i = 0; i < 6; i++) tree(ctx, 60 + i * 360, 760, 0.7, [C.rose, C.green][i % 2]);
  army(ctx, 'cont', 960, 1070, { cols: 10, rows: 3, s: 1.2, pose: 'march', fps: 6 });
  man(ctx, 'steuben', 1700, 1070, 1.5, { dir: -1, armR: 'point', mouth: 'smile' }, t);
  chip(ctx, 'SPRING', pop(lt, 0.05), { col: C.greenD });
  tag(ctx, 'FARMERS', 640, 250, c6_P(t, 'By the spring', 'farmers'), { px: 56, col: C.brownL, c: C.white });
  arrow(ctx, 860, 250, 1060, 250, c6_P(t, 'By the spring', 'like'), { col: C.gold, bend: 0 });
  tag(ctx, 'PROFESSIONALS', 1360, 250, c6_P(t, 'By the spring', 'professionals'), { px: 56, col: C.roy, c: C.white });
});
fx('boot', at('By the spring', 'drill'), { gain: 0.3 });
sc("And they'll need it", (ctx, t, lt, s) => { mapShot(ctx, lt, s, 'eastcoast', 'south', { fill: colFill(13) }, (cam) => {
  mapArrow(ctx, cam, [-75.0, 40.4], [-80.4, 33.6], eout(win(t, at("And they'll need it", 'moving') - 0.3, at("And they'll need it", 'south') + 0.4)), { col: C.red, w: 24, bend: 0.15 });
  tag(ctx, 'THE WAR MOVES SOUTH', 960, 950, c6_P(t, "And they'll need it", 'south'), { px: 60, col: C.red, c: C.white }); });
}, { trans: 'wipe' });
fx('whoosh', at("And they'll need it", 'moving'), { gain: 0.3 });

kitExport({ timeOffset: 990 });
