PH = __PH__; DURATION = PH[PH.length - 1].e + 1.3;
// ===== ch4 The Man in the Uniform. props prefixed c4_
const c4_M = {}; const W4 = (l, w, n = 0) => { const k = l + '|' + w + '|' + n; return k in c4_M ? c4_M[k] : (c4_M[k] = at(l, w, n)); };
const c4_hShovel = (c) => { L(c, [[-70, 0], [190, 0]], 10, C.brown); S(c, 'M186 -26 L262 -20 Q290 0 262 20 L186 26Z', C.greyL, { lw: 4 }); };
const c4_hHammer = (c) => { L(c, [[-20, 0], [130, 0]], 11, C.brown); S(c, box(118, -34, 44, 68, 5), C.greyD, { lw: 3 }); };
const c4_hBook = (c) => { S(c, 'M10 -50 L80 -60 L150 -50 L150 40 L80 30 L10 40Z', C.white, { lw: 4 }); L(c, [[80, -60], [80, 30]], 4, C.grey); flat(c, box(4, 36, 152, 10), C.redD); };
const c4_hRod = (c) => { L(c, [[-40, 0], [330, 0]], 6, C.brown); };
function c4_hall(ctx, t, o = {}) { set(ctx, o.wall || '#C9D5BF', '#8E6A48', { fy: 840 }); for (const x of [300, 960, 1620]) { S(ctx, `M${x - 120} 720 V300 Q${x} 170 ${x + 120} 300 V720Z`, C.white, { lw: 6 }); flat(ctx, `M${x - 98} 700 V306 Q${x} 196 ${x + 98} 306 V700Z`, o.glass || '#BFDCE4'); for (const u of [-33, 33]) flat(ctx, box(x + u - 4, 200, 8, 500), C.white); for (let k = 0; k < 5; k++) flat(ctx, box(x - 100, 350 + k * 76, 200, 8), C.white); if (o.sun) { ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = C.goldL; ctx.beginPath(); ctx.moveTo(x - 98, 320); ctx.lineTo(x + 98, 320); ctx.lineTo(x + 420, 1100); ctx.lineTo(x + 60, 1100); ctx.fill(); ctx.restore(); } } }
// delegates behind a long green table (desk top y 770)
function c4_table(ctx, t, who, x0, x1, s, of, yT = 770) { who.forEach((w, i) => man(ctx, w, lerp(x0, x1, who.length > 1 ? i / (who.length - 1) : 0.5), yT + 205 * s, s, Object.assign({ legs: false, noShadow: true, mouth: 'talk', armR: i % 2 ? 'talk' : 'down', armL: 'talk', dir: i < who.length / 2 ? 1 : -1 }, of ? of(i, w) : {}), t + i * 0.4)); desk(ctx, 960, yT, 2200, { cloth: C.greenD, h: 300 }); }
const c4_cal = (ctx, x, y, s, head, body, o = {}) => g(ctx, x, y, s, (c) => { S(c, box(-180, -210, 360, 420, 14), C.white, { lw: 6 }); S(c, box(-180, -210, 360, 100, 14), o.col || C.red, { lw: 0 }); flat(c, box(-180, -130, 360, 20), o.col || C.red); for (const u of [-100, 100]) S(c, box(u - 10, -236, 20, 50, 8), C.greyD, { lw: 3 }); txt(c, head, 0, -158, 46, { c: C.white, max: 320 }); txt(c, body, 0, 50, o.px || 170, { f: F.slab, c: o.bc || C.ink, max: 320 }); }, o.rot || 0);
const c4_price = (ctx, x, y, s, text, rot = 0, col = C.goldL) => g(ctx, x, y, s, (c) => { L(c, [[-170, 0], [-250, -70]], 5, C.ink); S(c, 'M-170 0 L-110 -70 H170 V70 H-110Z', col, { lw: 6 }); flat(c, ell(-122, 0, 13), C.ink); txt(c, text, 30, 4, 70, { f: F.slab, c: C.redD, max: 260 }); }, rot + Math.sin(NOW * 2 + x) * 0.05);
const c4_olive = (ctx, x, y, s = 1, rot = 0) => g(ctx, x, y, s, (c) => { curve(c, 'M-230 70 Q0 10 230 -60', 11, C.brown); for (let i = 0; i < 10; i++) { const u = -200 + i * 44, v = 58 - i * 13, sd = i % 2 ? 1 : -1; S(c, ell(u + 8, v + sd * 28, 38, 13, sd * 0.6 - 0.3), i % 3 ? C.green : C.greenD, { lw: 3 }); } for (const [u, v] of [[-70, 66], [70, 26], [160, -26]]) S(c, ell(u, v + 30, 15, 19), '#4E6A3A', { lw: 3 }); }, rot);
function c4_shelf(ctx, x, y, w, h) { S(ctx, box(x - w / 2, y - h, w, h, 6), C.brown, { lw: 6 }); const rows = Math.floor(h / 170); for (let r = 0; r < rows; r++) { const yy = y - h + 20 + r * 170; flat(ctx, box(x - w / 2 + 14, yy + 140, w - 28, 16), '#5C3E2A'); let u = x - w / 2 + 22, i = 0; while (u < x + w / 2 - 56) { const bw = 26 + hsh(i, r, x) * 26, bh = 96 + hsh(i, r, 2) * 38; S(ctx, box(u, yy + 140 - bh, bw, bh, 3), ['#8E2A22', '#2F5584', '#3F7155', '#AD7F2C', '#70485F', '#C8402F'][Math.floor(hsh(i, r, 5) * 6)], { lw: 3 }); u += bw + 4; i++; } } }
function c4_stack(ctx, x, y, n, titles, p = 1) { for (let i = 0; i < n; i++) { const q = clamp(p * n - i); if (q <= 0) break; const w = 380 + hsh(i, 4) * 90, xx = x + (hsh(i, 2) - 0.5) * 50, yy = y - (i + 1) * 64 + (1 - eout(q)) * -120; S(ctx, box(xx - w / 2, yy, w, 60, 6), [C.redD, C.roy, C.greenD, C.goldD, C.plum][i % 5], { lw: 4 }); flat(ctx, box(xx - w / 2 + 16, yy + 8, w - 32, 44, 3), 'rgba(255,250,238,0.16)'); txt(ctx, titles[i % titles.length], xx, yy + 32, 30, { c: C.goldL, max: w - 50 }); } }
function c4_horn(ctx, x, y, s = 1, rot = 0) { g(ctx, x, y, s, (c) => { S(c, 'M-140 -34 Q0 -84 130 -10 L136 16 Q0 -30 -126 40 Q-160 4 -140 -34Z', '#EEE2C4', { lw: 5 }); S(c, ell(-136, 4, 16, 40, 0.2), C.brown, { lw: 4 }); S(c, box(128, -12, 30, 24, 6), C.brown, { lw: 3 }); curve(c, 'M-120 -30 Q-20 -120 100 -20', 4, C.brown); }, rot); }
function c4_mortar(ctx, x, y, s = 1) { g(ctx, x, y, s, (c) => { S(c, box(-120, -70, 240, 70, 6), C.brown, { lw: 5 }); S(c, 'M-80 -60 L-104 -200 L104 -200 L80 -60Z', '#6F7A70', { lw: 5 }); S(c, ell(0, -200, 104, 26), '#6F7A70', { lw: 4 }); flat(c, ell(0, -200, 78, 16), '#2E2B2B'); }, -0.12); }
const c4_pile = (ctx, x, y, s, n = 5) => { for (let i = 0; i < n; i++) cannon(ctx, x + (i - (n - 1) / 2) * 190 * s + (i % 2) * 30 * s, y - (i % 2) * 60 * s, s * (0.9 + hsh(i, 3) * 0.2), { dir: i % 3 ? 1 : -1 }); };
// a hill slope used by the battle scenes
const c4_sY = (x) => 1010 - x * 0.22;
function c4_slope(ctx, col = '#8FAE6F') { S(ctx, (p) => { p.moveTo(-80, c4_sY(-80)); for (let x = -80; x <= 2000; x += 60) p.lineTo(x, c4_sY(x) + Math.sin(x * 0.01) * 10); p.lineTo(2000, 1200); p.lineTo(-80, 1200); p.closePath(); }, col, { lw: 6 }); }
// dashed outline of a missing cannon
function c4_ghostGun(ctx, x, y, s) { g(ctx, x, y, s, (c) => { c.save(); c.setLineDash([22, 16]); c.lineDashOffset = -NOW * 30; c.strokeStyle = C.white; c.lineWidth = 9; c.stroke(P('M-86 -128 Q-96 -100 -80 -74 L190 -90 L192 -130 Q60 -140 -86 -128Z')); c.stroke(P(ell(10, -66, 66))); c.restore(); }); }

chapterOpen(4, 'The Man in|the Uniform', '1775-1776', { art: (ctx, t, lt) => { man(ctx, 'wash', 300, 930, 1.05, { armR: 'salute', mouth: 'smile' }, t); sled(ctx, 1620, 930, 0.42, { snow: 1 }); cannon(ctx, 1600, 800, 0.6, { dir: -1 }); } });

// ---------------- Washington chosen ----------------
sc('May 1775', (ctx, t, lt, s) => { // the State House, the delegates arrive
  day(ctx, t, { sky: '#C7DDE0', floor: '#9DBB7E', fy: 900, n: 3 });
  g(ctx, 960, 900, 1.05, (c) => { S(c, box(-560, -330, 1120, 330), '#B8573D', { lw: 6 }); for (let i = 0; i < 9; i++) for (let k = 0; k < 2; k++) S(c, box(-500 + i * 118, -290 + k * 150, 62, 100, 4), '#DDEBEE', { lw: 3 }); S(c, [[-590, -330], [0, -400], [590, -330]], C.navy, { lw: 5 }); }); steeple(ctx, 960, 610, 0.72, {});
  chip(ctx, 'MAY 1775', pop(t, W4('May 1775', 'may'), 0.4));
  tag(ctx, 'SECOND CONTINENTAL CONGRESS', 1250, 180, pop(t, W4('May 1775', 'second')), { px: 52, col: C.white, c: C.redD });
  for (let i = 0; i < 4; i++) { const u = (lt * 0.18 + i * 0.25) % 1; man(ctx, ['adams', 'franklin', 'hancock', 'jefferson'][i], lerp(-100, 700, u) + (i % 2) * 1400 * (1 - 2 * u) * 0, 1060, 0.62, { walk: 7, armR: 'march', armL: 'march', mouth: 'talk' }, t + i); }
});
sc(['May 1775', 'congress'], (ctx, t, lt, s) => mapShot(ctx, lt, s, 'eastcoast', { lon: -75.3, lat: 40.6, z: 120 }, { fill: colFill(13), labels: [[-76.9, 42.8, '13 COLONIES', 44, C.white]] }, (cam) => {
  const P0 = proj(cam, ...PL.philadelphia); for (const [k, from] of [[0, PL.boston], [1, [-77.5, 37.5]], [2, [-73.0, 41.3]], [3, [-76.6, 39.3]]]) mapArrow(ctx, cam, from, PL.philadelphia, win(lt, 0.2 + k * 0.25, 1.2 + k * 0.25), { w: 10, bend: 0.15, col: C.gold });
  const q = pop(t, W4('May 1775', 'philadelphia')); S(ctx, ell(P0[0], P0[1], 22 * Math.max(0.5, q)), C.red, { lw: 5 }); tag(ctx, 'PHILADELPHIA', P0[0], P0[1] + 90, q, { px: 50 });
}));
sc('It needs', (ctx, t, lt) => { // a camp with no general
  day(ctx, t, { sky: '#CFE0DA', floor: '#A7BF85', fy: 820, n: 2 });
  for (let i = 0; i < 5; i++) house(ctx, 1150 + i * 160, 700, 0.45, { col: brick[i % 5], roof: C.soft, smoke: false, h: 240 }); steeple(ctx, 1520, 690, 0.4, {});
  tag(ctx, 'BOSTON', 1500, 340, pop(t, W4('It needs', 'boston')), { px: 46 });
  tent(ctx, 260, 860, 0.9); tent(ctx, 620, 840, 0.75, C.paperD);
  crowd(ctx, ['militia', 'militia2', 'militia3'], 120, 980, 1050, { n: 5, rows: 2, s: 1.05, arms: ['hip', 'talk', 'shrug', 'down'], mouth: 'talk' }, t);
  g(ctx, 1450, 980, ghost(t, W4('It needs', 'lead'), 0.85), (c) => notice(c, 0, -380, 520, 330, ['WANTED:', 'A GENERAL'], { post: 1, px: 74, cs: [C.ink, C.redD] }));
});
sc('And one', (ctx, t, lt) => { // one delegate in uniform
  c4_hall(ctx, t);
  c4_table(ctx, t, ['adams', 'franklin', 'hancock', 'wash', 'merchant', 'colonist2', 'paine'], 150, 1770, 1.42, (i, w) => (w === 'wash' ? { armR: 'hip', armL: 'down', mouth: 'smile', dir: 1 } : { dir: i < 3 ? 1 : -1 }), 860);
  const u = W4('And one', 'uniform'); arrow(ctx, 1300, 180, 1100, 300, win(t, u - 0.3, u + 0.15), { col: C.gold, w: 16, bend: -0.2 });
  tag(ctx, 'UNIFORM', 1430, 170, pop(t, u), { px: 58, col: C.gold });
  tag(ctx, 'DELEGATE', 400, 1000, pop(t, W4('And one', 'delegate')), { px: 44 });
});
sc('Subtle', (ctx, t, lt) => {
  set(ctx, C.royD, null, { rays: C.roy, ra: 0.9, rx: 700, ry: 420 });
  bust(ctx, 'wash', 700, 1640, 3.4, { mouth: 'smirk', brows: 'up', armR: 'hip' }, t);
  big(ctx, 'Subtle.', 1430, 470, 190, pop(t, W4('Subtle', 'subtle'), 0.22), { c: C.redD, rot: -0.06 });
}, { punch: 0.25 });
sc("It's George", (ctx, t, lt) => {
  set(ctx, '#E7D3A8', null, { rays: '#F0E2C0', rx: 640, ry: 500 });
  torn(ctx, 960, '#C9A979', { seed: 6 });
  man(ctx, 'wash', 640, 1100, 2.15, { armR: 'hip', mouth: 'smile', armL: 'down', hop: 2 }, t);
  tag(ctx, 'GEORGE WASHINGTON', 1340, 440, pop(t, W4("It's George", 'washington')), { px: 66, col: C.white, c: C.royD });
});
sc(["It's George", 'young'], (ctx, t, lt) => { // 1754 vs 1775
  const tw_ = W4("It's George", 'twenty');
  ctx.save(); ctx.beginPath(); ctx.rect(-60, -60, 1020, VH + 120); ctx.clip(); day(ctx, t, { sky: '#CFE2D2', floor: '#7FA56E', fy: 860, n: 1, sx: 300 }); pines(ctx, 870, 7, 0.95, 3); man(ctx, 'washyoung', 480, 1060, 1.75, { armR: 'fwd', held: hMusket, mouth: 'smile' }, t); big(ctx, '1754', 480, 190, 140, 1, { c: C.redD }); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(960, -60, 1020, VH + 120); ctx.clip(); set(ctx, '#C9D5BF', '#8E6A48', { fy: 900 }); g(ctx, 1440, 1060, ghost(t, tw_, 0.7), (c) => man(c, 'wash', 0, 0, 1.75, { armR: 'hip', mouth: 'smile' }, t)); big(ctx, '1775', 1440, 190, 140, 1, { c: C.royD }); ctx.restore();
  flat(ctx, box(950, -60, 20, VH + 120), C.white);
  tag(ctx, '+20 YEARS', 960, 560, pop(t, tw_), { px: 60, col: C.gold });
});
sc(["It's George", 'rich'], (ctx, t, lt) => { // rich, tall, calm
  day(ctx, t, { sky: '#D4E3E6', floor: '#9DBB7E', fy: 880, n: 2, sx: 1500 });
  house(ctx, 1560, 860, 1.15, { col: C.white, roof: C.redD, h: 300, w: 300, smoke: true });
  const r = W4("It's George", 'rich'), tl = W4("It's George", 'tall'), cm = W4("It's George", 'calm');
  g(ctx, 360, 1030, ghost(t, r, 0.7), (c) => { coins(c, -90, 0, 9, 1.1); coins(c, 90, 0, 6, 1.1); bag(c, 0, 10, 1.0, { col: C.gold }); }); tag(ctx, 'RICH', 360, 620, pop(t, r), { px: 54 });
  man(ctx, 'wash', 960, 1080, 2.0, { armR: 'hip', armL: 'down', eyes: t > cm ? 'happy' : 'dot', mouth: 'smile' }, t);
  const q = pop(t, tl); if (q > 0) { L(ctx, [[1230, 1070], [1230, lerp(1070, 160, clamp(q))]], 10, C.redD); for (const yy of [160, 1070]) L(ctx, [[1200, yy], [1260, yy]], 10, C.redD); }
  tag(ctx, 'TALL', 1350, 420, pop(t, tl), { px: 54 });
  tag(ctx, 'VERY CALM', 1560, 230, pop(t, cm), { px: 54, col: C.tealL });
});
sc('Congress picks', (ctx, t, lt) => { // the vote
  c4_hall(ctx, t, { wall: '#D3D9C4' });
  const pk = W4('Congress picks', 'picks');
  c4_table(ctx, t, ['adams', 'franklin', 'hancock', 'jefferson', 'merchant', 'colonist'], 760, 1780, 1.0, (i) => ({ armR: t > pk + i * 0.06 ? 'up' : 'talk', armL: 'down', dir: -1, mouth: t > pk ? 'grin' : 'talk' }));
  man(ctx, 'wash', 330, 1120, 1.95, { armR: 'chest', mouth: 'o', brows: 'up' }, t);
  stamp(ctx, 'CHOSEN', 960, 230, pop(t, W4('Congress picks', 'him'), 0.3), { px: 110, col: C.redD });
});
sc(['Congress picks', 'doesnt'], (ctx, t, lt) => { // not equal to the job
  set(ctx, '#D7CFE0', null, {});
  bust(ctx, 'wash', 640, 1630, 3.4, { mouth: 'wavy', brows: 'worry', armR: 'chest', sweat: 1 }, t);
  bubble(ctx, 'NOT EQUAL|TO THE JOB', 1400, 390, 1020, 470, pop(t, W4('Congress picks', 'equal')), { px: 74 });
});
sc(['Congress picks', 'turns'], (ctx, t, lt) => { // no salary, only expenses
  set(ctx, '#E3D3B5', '#A57E58', { fy: 880 });
  const h = man(ctx, 'hancock', 1420, 1080, 1.9, { dir: -1, armR: 'fwd', mouth: 'talk' }, t);
  bag(ctx, h.R[0] - 30, h.R[1] + 140, 1.15, { col: C.gold }); tag(ctx, 'SALARY', h.R[0] - 30, h.R[1] - 120, 1, { px: 50, col: C.goldL });
  cross(ctx, h.R[0] - 30, h.R[1] + 50, 120, win(t, W4('Congress picks', 'salary'), W4('Congress picks', 'salary') + 0.4));
  man(ctx, 'wash', 500, 1080, 1.9, { armR: [1.2, 0.5], armL: 'down', mouth: 'flat', brows: 'up' }, t);
  const e = pop(t, W4('Congress picks', 'expenses')); g(ctx, 290, 580, Math.max(0.0001, e), (c) => sheet(c, 0, 0, 320, 520, { head: 'EXPENSES', px: 46, lines: 11 }), -0.06);
});
sc('But before', (ctx, t, lt) => { // riding north, a battle ahead
  day(ctx, t, { sky: '#D7E4DE', floor: '#A9BE84', fy: 820, n: 3, v: 3 });
  for (let i = 0; i < 6; i++) { const x = ((i * 420 - lt * 260) % 2520 + 2520) % 2520 - 300; tree(ctx, x, 830, 0.9, [C.green, C.greenD][i % 2]); }
  const b = W4('But before', 'battle'); smoke(ctx, 1600, 760, 1.1, t, C.greyL, 6); if (t > b) burst(ctx, 1620, 620, 140, pop(t, b), C.gold, { n: 12 });
  big(ctx, 'BATTLE!', 1560, 330, 150, pop(t, b), { c: C.redD });
  horse(ctx, 620, 1010, 1.45, { gait: 'gallop', rider: 'wash', riderO: { armR: 'point' } });
});
// ---------------- Bunker Hill ----------------
sc('In June', (ctx, t, lt) => { // digging overnight
  night(ctx, t, { floor: '#4E6152', fy: 820, mx: lerp(1700, 1300, clamp(lt / 5)), my: 220 });
  chip(ctx, 'JUNE 1775', pop(t, W4('In June', 'june'), 0.4), { col: C.royD });
  const d = W4('In June', 'dig'), grow = 0.75 + 0.25 * win(t, d, d + 3);
  redoubt(ctx, 960, 900, 1.1 * grow);
  for (let i = 0; i < 4; i++) { const ph = t * 5 + i * 1.7, x = 330 + i * 420 + (i > 1 ? 120 : 0); man(ctx, ['militia', 'militia2', 'militia3', 'militia'][i], x, 1050, 1.35, { dir: i < 2 ? 1 : -1, armR: [0.6 + Math.sin(ph) * 0.55, 0.9], armL: [0.9 + Math.sin(ph) * 0.4, 1.2], held: c4_hShovel, mouth: 'grit', sweat: i === 1 }, t); const q = (t * 1.2 + i * 0.3) % 1; flat(ctx, ell(x + (i < 2 ? 1 : -1) * (120 + q * 160), 880 - Math.sin(q * Math.PI) * 220, 16), '#9C8A5E'); }
  tag(ctx, 'OVERNIGHT', 1500, 400, pop(t, W4('In June', 'overnight')), { px: 54, col: C.goldL });
});
sc(['In June', 'hill'], (ctx, t, lt) => { // a hill overlooking Boston
  night(ctx, t, { floor: null, mx: 300, my: 200, sky: '#3B5170' });
  sea(ctx, 760, t, { col: '#2E5068' });
  for (let i = 0; i < 6; i++) house(ctx, 1180 + i * 150, 790, 0.5, { col: shadeHex(brick[i % 5], -0.35), roof: C.navy, smoke: false, h: 240 }); steeple(ctx, 1500, 780, 0.45, {});
  for (let i = 0; i < 6; i++) flat(ctx, box(1170 + i * 150, 690, 18, 22), C.goldL);
  sea(ctx, 900, t + 3, { col: '#2E5068' });
  S(ctx, 'M-100 1100 L-100 620 Q200 470 520 470 Q760 480 980 1100Z', '#4E6152', { lw: 6 });
  redoubt(ctx, 380, 560, 0.48); army(ctx, 'mil', 380, 470, { cols: 6, rows: 1, s: 0.42, gap: 70 });
  const b = W4('In June', 'boston'); arrow(ctx, 600, 470, 1300, 600, win(t, W4('In June', 'overlooking'), b), { col: C.gold, bend: -0.2 });
  tag(ctx, 'BOSTON', 1480, 470, pop(t, b), { px: 58 });
  big(ctx, 'THE HILL', 380, 300, 90, pop(t, W4('In June', 'hill')), { c: C.navy });
}, { trans: 'iris', ix: 380, iy: 520 });
sc("It's remembered", (ctx, t, lt) => { // Bunker Hill sign
  day(ctx, t, { sky: '#CFE0E2', n: 2, sx: 400 });
  torn(ctx, 760, '#9DBB7E', { seed: 3, h: 120 });
  const ph = Math.sin(t * 8); man(ctx, 'militia2', 520, 1080, 2.0, { armR: [1.9 + ph * 0.5, 1.4], held: c4_hHammer, mouth: 'grit', brows: 'angry' }, t);
  g(ctx, 1220, 740, ghost(t, W4("It's remembered", 'bunker'), 0.8), (c) => sign(c, 0, 0, 1.5, 'BUNKER HILL', { px: 90 }));
});
sc(["It's remembered", 'fighting'], (ctx, t, lt) => { // ...actually Breed's Hill
  day(ctx, t, { sky: '#D5E2DC', n: 2, sx: 1500 });
  S(ctx, 'M-100 900 Q300 380 700 420 Q1000 470 1200 900Z', '#8FAE6F', { lw: 6 });
  S(ctx, 'M700 1100 Q1100 520 1500 560 Q1800 600 2050 1100Z', '#A3C080', { lw: 6 });
  torn(ctx, 980, '#7F9F64', { seed: 4 });
  sign(ctx, 420, 430, 0.75, 'BUNKER HILL', { px: 60 });
  redoubt(ctx, 1450, 600, 0.55); smoke(ctx, 1450, 520, 1.2, t, C.greyL, 6);
  const br = W4("It's remembered", 'breeds'); g(ctx, 1200, 640, ghost(t, br, 0.7), (c) => sign(c, 0, 0, 0.95, "BREED'S HILL", { px: 66, c: C.royD }));
  tag(ctx, 'MOST OF THE FIGHTING', 1460, 210, pop(t, W4("It's remembered", 'fighting')), { px: 46 });
  arrow(ctx, 760, 260, 1090, 420, win(t, W4("It's remembered", 'next'), W4("It's remembered", 'next') + 0.4), { col: C.red });
  tag(ctx, 'NEXT DOOR', 640, 220, pop(t, W4("It's remembered", 'next')), { px: 46, col: C.goldL });
});
sc('The redcoats', (ctx, t, lt) => { // neat lines uphill
  day(ctx, t, { sky: '#D9E2D6', n: 2, sx: 1600, sy: 220 });
  c4_slope(ctx);
  redoubt(ctx, 1720, c4_sY(1720) + 40, 0.5); army(ctx, 'mil', 1720, c4_sY(1720) - 50, { cols: 5, rows: 1, s: 0.45, gap: 70, pose: 'aim', dir: -1 });
  for (let r = 2; r >= 0; r--) for (let i = 0; i < 9; i++) { const x = -60 + i * 118 - r * 70 + lt * 45, y = c4_sY(x) + 90 + r * 70; unit(ctx, 'redc', x, y, 1.05, 'march', { ph: r * 0.2 }); }
  tag(ctx, 'NEAT LINES', 520, 300, pop(t, W4('The redcoats', 'neat')), { px: 58 });
  tag(ctx, 'UPHILL', 1180, 250, pop(t, W4('The redcoats', 'uphill')), { px: 50, col: C.goldL });
});
sc(['The redcoats', 'straight'], (ctx, t, lt) => { // driven back, twice
  day(ctx, t, { sky: '#DCE4D9', n: 1, sx: 1500, sy: 200 });
  torn(ctx, 680, '#A3C080', { seed: 2 });
  const tw2 = W4('The redcoats', 'twice'), dv = W4('The redcoats', 'driven');
  for (const [k, ft] of [[0, tw2 - 0.4], [1, dv - 0.2]]) volley(ctx, 420, 1300, 600, 6, t - ft, 1, 1.2);
  for (let i = 0; i < 6; i++) unit(ctx, i % 2 ? 'mil' : 'mil2', 200 + i * 190, 1010, 1.75, 'aim', { ph: i * 0.3 });
  S(ctx, box(-80, 840, 2080, 300, 8), '#9C8A5E', { lw: 6 }); for (let i = 0; i < 24; i++) L(ctx, [[-40 + i * 86, 846], [-30 + i * 86, 790]], 12, C.brown);
  big(ctx, 'TWICE', 1540, 210, 150, pop(t, tw2), { c: C.redD });
  for (let k = 0; k < 2; k++) { const q = pop(t, [tw2, dv][k]); if (q > 0) g(ctx, 1440 + k * 200, 470, q, (c) => { S(c, ell(0, 0, 70), C.white, { lw: 6 }); txt(c, String(k + 1), 0, 6, 90, { f: F.slab, c: C.royD }); }); }
  tag(ctx, 'DRIVEN BACK', 1540, 640, pop(t, W4('The redcoats', 'back')), { px: 50, col: C.goldL });
});
sc('On the third', (ctx, t, lt) => { // out of gunpowder
  set(ctx, '#E6D7B5', null, { rays: '#EFE3C7', rx: 700, ry: 500 });
  const h = bust(ctx, 'militia', 560, 1640, 3.2, { armR: [1.45 + Math.sin(t * 14) * 0.1, 0.5], mouth: 'wavy', brows: 'worry', sweat: 1 }, t);
  const gp = W4('On the third', 'gunpowder'); c4_horn(ctx, h.R[0] + 90, h.R[1] - 20, 1.9, -2.6 + Math.sin(t * 14) * 0.15);
  if (t > gp) { const q = ((t - gp) * 1.2) % 1; flat(ctx, ell(h.R[0] + 40, h.R[1] + 80 + q * 300, 8), C.dark); }
  big(ctx, '3RD TRY', 1450, 260, 150, pop(t, W4('On the third', 'third')), { c: C.redD });
  stamp(ctx, 'EMPTY', 1450, 640, pop(t, gp, 0.3), { px: 120 });
});
sc(['On the third', 'british'], (ctx, t, lt) => { // the British take the hill
  day(ctx, t, { sky: '#E0D5C3', n: 2, sx: 960, sy: 260 });
  S(ctx, 'M-100 1100 L-100 820 Q500 560 960 540 Q1420 560 2020 820 L2020 1100Z', '#8FAE6F', { lw: 6 }); redoubt(ctx, 960, 640, 0.6);
  const tk = W4('On the third', 'take'); flagPole(ctx, 960, 560, 1.0, 'brit', lerp(120, 420, eout(win(t, tk, tk + 0.8))));
  army(ctx, 'redc', 960, 1000, { cols: 9, rows: 2, s: 1.0, gap: 150, pose: t > tk ? 'cheer' : 'march', depth: 80 });
});
sc('Britain wins', (ctx, t, lt) => sombre(ctx, t, lt, [{ s: 'Britain wins.', px: 74 }, { s: 'More than 1,000 men', px: 92, at: W4('Britain wins', 'loses') - at('Britain wins') }, { s: 'killed or wounded', px: 66, at: W4('Britain wins', 'killed') - at('Britain wins'), c: C.greyL }], { y: 380, gap: 150 }), { quiet: true });
sc(['Britain wins', 'thats'], (ctx, t, lt) => sombre(ctx, t, lt, [{ s: 'Over twice the American losses', px: 62 }], { y: 300, draw: (c) => { const u = eout(win(lt, 0.3, 1.6)); txt(c, 'BRITISH', 620, 560, 46, { al: 'left', c: C.redL }); S(c, box(620, 600, 1040 * u, 90, 8), C.red, { lw: 4 }); txt(c, 'AMERICAN', 620, 760, 46, { al: 'left', c: C.royL }); S(c, box(620, 800, 440 * u, 90, 8), C.roy, { lw: 4 }); } }), { quiet: true });
sc('One British', (ctx, t, lt) => { // a general writes home
  set(ctx, '#E8D9B8', null, {}); candle(ctx, 1700, 760, 1.2);
  const h = man(ctx, 'howe', 470, 770 + 205 * 1.85, 1.85, { legs: false, noShadow: true, armR: [0.9 + Math.sin(t * 9) * 0.08, 1.7], held: hQuill, mouth: 'flat', brows: 'worry' }, t);
  desk(ctx, 900, 770, 1500, { cloth: C.redD, h: 320 });
  g(ctx, 1180, 470, 1, (c) => { sheet(c, 0, 0, 720, 560, { lines: 0 }); const f = W4('One British', 'few'), v = W4('One British', 'victories'); txt(c, 'A few more', -40, -140, 84, { f: F.script, a: win(t, f - 0.3, f + 0.2) }); txt(c, 'victories', 0, -20, 84, { f: F.script, a: win(t, v - 0.2, v + 0.3) }); txt(c, 'like that...', 20, 100, 84, { f: F.script, a: win(t, v + 0.6, v + 1.0) }); }, 0.04);
  tag(ctx, 'BRITISH GENERAL', 520, 170, pop(t, W4('One British', 'general')), { px: 48, col: C.redL });
});
sc(['One British', 'would'], (ctx, t, lt, s) => mapShot(ctx, lt, s, 'colonies', 'colonies', { fill: colFill(13) }, (cam) => { // the crown slides off America
  const e = W4('One British', 'end'), u = ein(win(t, e, e + 1.4)); g(ctx, 900 + u * 900, 470 + u * 520, 1.6, (c) => crown(c, 0, 0, 1), u * 1.3 + Math.sin(t * 9) * 0.06 * (1 - u));
  tag(ctx, 'BRITISH RULE', 600, 150, 1, { px: 56, col: C.redL });
  stamp(ctx, 'THE END?', 760, 760, pop(t, W4('One British', 'rule'), 0.3), { px: 110 });
}));
sc('Even now', (ctx, t, lt) => { // not asking for independence
  c4_hall(ctx, t, { wall: '#CCD8D0' });
  notice(ctx, 1360, 420, 760, 360, ['INDEPENDENCE?'], { px: 92 });
  const ind = W4('Even now', 'independence'); cross(ctx, 1360, 420, 140, win(t, ind, ind + 0.5));
  tag(ctx, 'NOT YET', 1360, 680, pop(t, ind + 0.3), { px: 54, col: C.goldL });
  for (let i = 0; i < 3; i++) man(ctx, ['adams', 'franklin', 'hancock'][i], 260 + i * 290, 1100, 1.6, { dir: 1, armR: i === 0 ? 'out' : 'shrug', armL: 'shrug', mouth: i === 0 ? 'talk' : 'flat', look: Math.sin(t * 6 + i) }, t + i);
});
sc('In July', (ctx, t, lt, s) => mapShot(ctx, lt, s, 'atlantic', 'atlantic', { fill: Object.assign(colFill(13), { gbr: C.red }) }, (cam) => { // the letter crosses the ocean
  chip(ctx, 'JULY 1775', pop(t, W4('In July', 'july'), 0.4));
  const hd = mapRoute(ctx, cam, [PL.philadelphia, [-40, 46], PL.london], win(t, W4('In July', 'sends'), W4('In July', 'called')), { col: C.gold });
  letter(ctx, hd[0], hd[1] - 20, 0.6, Math.sin(t * 3) * 0.1);
  const L0 = proj(cam, ...PL.london); g(ctx, L0[0] + 150, L0[1] + 10, pop(t, W4('In July', 'king')), (c) => crown(c, 0, 0, 0.6));
  tag(ctx, 'LETTER', 960, 900, pop(t, W4('In July', 'letter')), { px: 50 });
}));
sc(['In July', 'olive'], (ctx, t, lt) => { // the Olive Branch Petition
  set(ctx, '#BFD3A6', null, { rays: '#CFE0B8', rx: 960, ry: 520 });
  sheet(ctx, 960, 590, 900, 700, { lines: 12 });
  c4_olive(ctx, 960, 680, 1.6 * ghost(t, W4('In July', 'olive'), 0.8), -0.08);
  big(ctx, 'OLIVE BRANCH PETITION', 960, 250, 100, pop(t, W4('In July', 'branch')), { c: C.greenD });
}, { punch: 0.3 });
sc(['In July', 'basically'], (ctx, t, lt) => { // please?
  set(ctx, '#F0D9C4', '#B98E66', { fy: 900 });
  man(ctx, 'adams', 520, 1110, 1.95, { armR: 'chest', armL: 'chest', brows: 'worry', mouth: 'o', hop: 3 }, t);
  man(ctx, 'franklin', 980, 1110, 1.95, { armR: 'chest', armL: 'chest', brows: 'worry', mouth: 'smile', eyes: 'happy' }, t + 1);
  bubble(ctx, 'Can we please|fix this?', 1520, 360, 1120, 520, pop(t, W4('In July', 'can')), { px: 70 });
});
sc('The king', (ctx, t, lt) => { // won't even read it
  set(ctx, '#D8B5A6', C.redD, { fy: 880, hang: C.red });
  throne(ctx, 1000, 980, 1.1);
  man(ctx, 'george', 1000, 980, 1.55, { sit: 1, dir: -1, armR: 'chest', armL: 'chest', mouth: 'frown', eyes: 'shut', brows: 'angry' }, t);
  letter(ctx, 520, 860, 1.1, -0.1); c4_olive(ctx, 520, 800, 0.5, 0.2);
  stamp(ctx, 'UNREAD', 520, 640, pop(t, W4('The king', 'read'), 0.3), { px: 100 });
});
sc('Instead', (ctx, t, lt) => { // open rebellion
  set(ctx, '#E2C4B0', null, { rays: '#ECD3C1', rx: 520, ry: 420 });
  man(ctx, 'george', 520, 1110, 2.1, { armR: 'point', armL: 'hip', mouth: 'shout', brows: 'angry', lean: Math.sin(t * 13) * 0.03 }, t);
  const d = W4('Instead', 'declares'); g(ctx, 1330, 520, ghost(t, d, 0.75), (c) => notice(c, 0, 0, 820, 620, ['PROCLAMATION', 'OPEN', 'REBELLION'], { px: 96, gap: 150, cs: [C.ink, C.redD, C.redD] }));
  stamp(ctx, 'BY THE KING', 1330, 900, pop(t, W4('Instead', 'rebellion') + 0.2, 0.3), { px: 60 });
});
// ---------------- Knox ----------------
sc('Washington now', (ctx, t, lt) => { // an army of farmers
  day(ctx, t, { sky: '#D2E2D4', floor: '#A9BE84', fy: 800, n: 2 });
  tent(ctx, 1500, 800, 0.8); tent(ctx, 1780, 820, 0.7, C.paperD); tent(ctx, 260, 790, 0.6, C.paperD);
  crowd(ctx, ['militia3', 'militia2', 'militia', 'colonist2'], 980, 1840, 1050, { n: 5, rows: 2, s: 1.15, arms: ['hip', 'talk', 'down', 'shrug'], mouth: 'talk', dir: -1 }, t);
  sheep(ctx, 1320, 1070, 0.7, { dir: -1 }); rooster(ctx, 1730, 1070, 0.8, { dir: -1 });
  man(ctx, 'wash', 330, 1080, 1.95, { armR: 'fwd', armL: 'hip', mouth: 'talk' }, t);
  tag(ctx, 'AN ARMY OF FARMERS', 1260, 200, pop(t, W4('Washington now', 'farmers')), { px: 58 });
});
sc(['Washington now', 'but'], (ctx, t, lt) => { // no big guns
  day(ctx, t, { sky: '#CBDDE0', n: 1, sx: 1600, sy: 200 });
  sea(ctx, 640, t, { col: C.teal }); for (let i = 0; i < 6; i++) house(ctx, 1150 + i * 150, 650, 0.48, { col: brick[i % 5], roof: C.soft, smoke: false, h: 240 }); steeple(ctx, 1450, 650, 0.42, {});
  ship(ctx, 1250, 760, 0.45, { flag: 'brit' }); ship(ctx, 1720, 780, 0.4, { flag: 'brit', dir: -1 });
  torn(ctx, 880, '#9DBB7E', { seed: 5, h: 40 });
  c4_ghostGun(ctx, 470, 990, 1.3); bigQ(ctx, 500, 690, 160, C.white, 1);
  man(ctx, 'wash', 1020, 1100, 1.9, { armR: [1.5, 0.3], held: hTele, mouth: 'flat', brows: 'worry' }, t);
  stamp(ctx, 'NO BIG GUNS', 560, 260, pop(t, W4('Washington now', 'guns'), 0.3), { px: 100 });
  tag(ctx, 'THE CITY', 1500, 420, pop(t, W4('Washington now', 'city')), { px: 46 });
});
sc('And then', (ctx, t, lt) => { // the bookseller
  set(ctx, '#E5D2B0', '#9A7552', { fy: 900 });
  c4_shelf(ctx, 280, 900, 460, 760); c4_shelf(ctx, 1640, 900, 460, 760);
  man(ctx, 'knox', 960, 1100, 2.05, { armR: 'hold', held: c4_hBook, mouth: 'smile', armL: 'down' }, t);
  counter(ctx, 600, 260, 25 * eout(win(t, W4('And then', 'twentyfiveyearold'), W4('And then', 'twentyfiveyearold') + 0.6)), 'YEARS OLD', 150, pop(t, W4('And then', 'twentyfiveyearold')), { c: C.redD });
  tag(ctx, 'BOOKSELLER', 1360, 260, pop(t, W4('And then', 'bookseller')), { px: 56 });
});
sc(['And then', 'called'], (ctx, t, lt) => { // Henry Knox has an idea
  set(ctx, '#2F5584', null, { rays: '#3D6A9A', rx: 760, ry: 380 });
  const id = W4('And then', 'idea'); burst(ctx, 1080, 260, 110, pop(t, id), C.gold, { n: 14 }); big(ctx, '!', 1080, 270, 150, pop(t, id), { c: C.redD });
  bust(ctx, 'knox', 760, 1640, 3.3, { mouth: t > id ? 'grin' : 'smile', eyes: t > id ? 'wide' : 'dot', brows: 'up', armR: 'think' }, t);
  tag(ctx, 'HENRY KNOX', 1480, 700, pop(t, W4('And then', 'henry')), { px: 66 });
});
sc('Knox had', (ctx, t, lt) => { // never fought a battle
  set(ctx, '#D9DDE6', null, {});
  man(ctx, 'knox', 560, 1100, 2.0, { armR: 'shrug', armL: 'shrug', mouth: 'smirk', brows: 'up' }, t);
  counter(ctx, 1340, 470, 0, 'BATTLES FOUGHT', 300, pop(t, W4('Knox had', 'never')), { c: C.redD });
});
sc(['Knox had', 'hed'], (ctx, t, lt) => { // books about cannons
  set(ctx, '#E9DCC0', '#A57E58', { fy: 960 });
  const a = W4('Knox had', 'awful'); const p = 0.45 + 0.55 * eout(win(t, a - 0.4, a + 0.8));
  c4_stack(ctx, 960, 1060, 8, ['CANNONS', 'MORE CANNONS', 'CANNONS II', 'BIG GUNS', 'ON CANNONS', 'CANNONS III'], p);
  const top = 1060 - Math.ceil(8 * p) * 64 + 8; man(ctx, 'knox', 960, top, 1.15, { sit: 1, armR: 'hold', held: c4_hBook, armL: 'hold', mouth: 'o', brows: 'up' }, t);
  tag(ctx, 'AN AWFUL LOT', 1530, 300, pop(t, a), { px: 54 });
});
sc('Way up', (ctx, t, lt, s) => mapShot(ctx, lt, s, { lon: -72.2, lat: 42.6, z: 200 }, { lon: -72.8, lat: 43.2, z: 230 }, { fill: colFill(13) }, (cam) => { // Fort Ticonderoga
  const n = W4('Way up', 'north'); mapArrow(ctx, cam, PL.boston, PL.ticonderoga, win(t, n - 0.2, n + 0.8), { col: C.red, bend: 0.12 });
  const B = proj(cam, ...PL.boston); tag(ctx, 'BOSTON', B[0], B[1] + 70, 1, { px: 44 });
  const T0 = proj(cam, ...PL.ticonderoga), q = pop(t, W4('Way up', 'ticonderoga')); S(ctx, ell(T0[0], T0[1], 22 * Math.max(0.4, q)), C.red, { lw: 5 }); tag(ctx, 'FORT TICONDEROGA', T0[0], T0[1] - 80, q, { px: 52 });
}));
sc(['Way up', 'americans'], (ctx, t, lt) => { // the captured guns
  day(ctx, t, { sky: '#CDDDE4', floor: '#9DBB7E', fy: 860, n: 2, sx: 360 });
  peaks(ctx, 700, { h: 300, seed: 2, layers: 1 });
  fort(ctx, 960, 860, 1.25, { flag: 'usa' });
  army(ctx, 'mil', 960, 640, { cols: 6, rows: 1, s: 0.55, gap: 110, pose: t > W4('Way up', 'captured') ? 'cheer' : 'stand' });
  g(ctx, 960, 1060, ghost(t, W4('Way up', 'pile'), 0.75), (c) => c4_pile(c, 0, 0, 0.95, 5));
  tag(ctx, 'BRITISH ARTILLERY', 960, 180, pop(t, W4('Way up', 'artillery')), { px: 58, col: C.redL });
});
sc('So that winter', (ctx, t, lt) => { // Knox goes to fetch it
  day(ctx, t, { sky: '#C9D8E0', floor: C.white, fy: 840, n: 2, sx: 1500 });
  for (let i = 0; i < 6; i++) { const x = ((i * 400 - lt * 140) % 2400 + 2400) % 2400 - 240; pine(ctx, x, 850, 1.0, C.greenD, 1); }
  weather(ctx, t, 'snow', 70);
  man(ctx, 'knox', 860, 1080, 1.95, { walk: 6, armR: 'march', armL: 'march', mouth: 'smile', brows: 'up' }, t);
  g(ctx, 1520, 1050, 1, (c) => sign(c, 0, -260, 1.0, 'TICONDEROGA →', { px: 56 }));
  tag(ctx, 'WINTER', 420, 200, pop(t, W4('So that winter', 'winter')), { px: 58, col: C.royL });
  tag(ctx, 'FETCH IT', 1500, 230, pop(t, W4('So that winter', 'fetch')), { px: 52 });
}, { trans: 'wipe' });
sc('About sixty', (ctx, t, lt) => { // sixty cannons and mortars
  set(ctx, '#DCE3E6', C.white, { fy: 760 });
  for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) cannon(ctx, 150 + i * 330 + r * 160, 900 + r * 150, 0.62, { dir: i % 2 ? -1 : 1 });
  const m = W4('About sixty', 'mortars'); for (let i = 0; i < 4; i++) g(ctx, 300 + i * 440, 760, ghost(t, m + i * 0.08, 0.7), (c) => c4_mortar(c, 0, 0, 0.7));
  const s0 = W4('About sixty', 'sixty'); counter(ctx, 960, 280, lerp(20, 60, eout(win(t, s0 - 0.6, s0 + 0.5))), 'CANNONS AND MORTARS', 200, 1, { c: C.redD, pre: '~' });
});
sc(['About sixty', 'around'], (ctx, t, lt) => { // sixty tons of iron and bronze
  set(ctx, '#E2D6C2', '#A57E58', { fy: 920 });
  const tn = W4('About sixty', 'tons'), d = eout(win(t, tn - 0.3, tn + 0.3));
  g(ctx, 960, lerp(500, 900, d), 1, (c) => { S(c, 'M-300 0 L-230 -340 L230 -340 L300 0Z', '#4E5458', { lw: 8 }); S(c, box(-90, -420, 180, 90, 30), '#4E5458', { lw: 6 }); flat(c, ell(0, -400, 50, 22), '#E2D6C2'); txt(c, '60 TONS', 0, -150, 110, { f: F.slab, c: C.white }); });
  if (d >= 1) for (let i = 0; i < 8; i++) { const q = clamp((t - tn - 0.3) * 1.8); flat(ctx, ell(960 + (i - 3.5) * (90 + q * 60), 930 - Math.sin(q * Math.PI) * 90 * (1 + i % 2), 12), C.brownL); }
  g(ctx, 330, 900, ghost(t, W4('About sixty', 'iron'), 0.7), (c) => { for (let i = 0; i < 6; i++) cannonball(c, (i % 3 - 1) * 70 + Math.floor(i / 3) * 35, -40 - Math.floor(i / 3) * 62, 38); });
  tag(ctx, 'IRON', 330, 680, pop(t, W4('About sixty', 'iron')), { px: 52, col: C.greyL });
  g(ctx, 1620, 920, ghost(t, W4('About sixty', 'bronze'), 0.7), (c) => cannon(c, 0, 0, 0.85, { dir: -1 }));
  tag(ctx, 'BRONZE', 1620, 680, pop(t, W4('About sixty', 'bronze')), { px: 52, col: C.goldL });
});
sc('Three hundred', (ctx, t, lt, s) => mapShot(ctx, lt, s, { lon: -73.0, lat: 43.0, z: 220 }, { lon: -72.6, lat: 42.8, z: 200 }, { fill: colFill(13, '#E9EEF2') }, (cam) => { // 300 miles
  const hd = mapRoute(ctx, cam, [PL.ticonderoga, [-73.8, 43.3], PL.albany, [-73.2, 42.3], [-72.2, 42.25], PL.boston], win(t, at('Three hundred'), W4('Three hundred', 'sleds')), { col: C.red });
  sled(ctx, hd[0], hd[1] + 10, 0.18, {});
  for (const [lo, la, a] of [[-73.4, 42.45, W4('Three hundred', 'mountains')], [-72.6, 42.6, W4('Three hundred', 'mountains') + 0.15]]) { const [X, Y] = proj(cam, lo, la), q = pop(t, a); if (q > 0) g(ctx, X, Y, q * 0.4, (c) => { S(c, [[-150, 60], [0, -150], [150, 60]], '#7D8FA0', { lw: 5 }); S(c, [[-52, -78], [0, -150], [52, -78], [20, -60], [0, -84], [-24, -58]], C.white, { lw: 2 }); }); }
  weather(ctx, t, 'snow', 40);
  const T0 = proj(cam, ...PL.ticonderoga), B = proj(cam, ...PL.boston); tag(ctx, 'TICONDEROGA', T0[0], T0[1] - 70, 1, { px: 42 }); tag(ctx, 'BOSTON', B[0], B[1] + 70, 1, { px: 42 });
  counter(ctx, 500, 820, lerp(100, 300, eout(win(t, at('Three hundred') - 0.2, W4('Three hundred', 'miles') + 0.3))), 'MILES', 160, 1, { c: C.redD });
}));
sc(['Three hundred', 'on'], (ctx, t, lt) => { // sleds, oxen, horses
  day(ctx, t, { sky: '#C9D7E2', n: 1, sx: 1500, sy: 200 });
  peaks(ctx, 720, { h: 420, seed: 4 }); torn(ctx, 760, C.white, { seed: 2, h: 30 });
  weather(ctx, t, 'snow', 60);
  const x = 520 + lt * 40;
  sled(ctx, x, 1010, 1.0, { snow: 1 }); L(ctx, [[x + 330, 960], [x + 520, 900]], 8, C.brown);
  ox(ctx, x + 720, 1010, 1.0, { gait: 'walk' }); horse(ctx, x + 1120, 1010, 0.95, { gait: 'walk', col: '#5B3B28' });
  man(ctx, 'militia', x - 200, 1030, 1.2, { walk: 5, armR: 'march', armL: 'march', mouth: 'grit' }, t);
  tag(ctx, 'OXEN', x + 720, 560, pop(t, W4('Three hundred', 'oxen')), { px: 48 });
  tag(ctx, 'HORSES', x + 1120, 560, pop(t, W4('Three hundred', 'horses')), { px: 48 });
  tag(ctx, 'SLEDS', x, 720, pop(t, W4('Three hundred', 'sleds')), { px: 48 });
});
sc('They cross', (ctx, t, lt) => { // the frozen Hudson
  day(ctx, t, { sky: '#D3DFE6', n: 2, sx: 300, sy: 200 });
  pines(ctx, 560, 10, 0.6, 7, 1); torn(ctx, 560, '#E4EEF2', { seed: 7, h: 10 });
  for (let i = 0; i < 9; i++) L(ctx, [[hsh(i, 1) * 1900, 640 + hsh(i, 2) * 400], [hsh(i, 1) * 1900 + 120, 650 + hsh(i, 2) * 400 + 30], [hsh(i, 1) * 1900 + 200, 640 + hsh(i, 2) * 400 + 10]], 4, '#9DB7C4');
  const x = 300 + lt * 70; sled(ctx, x, 960, 1.2, { snow: 1 }); L(ctx, [[x + 390, 900], [x + 560, 860]], 8, C.brown); ox(ctx, x + 820, 960, 1.15, { gait: 'walk' }); man(ctx, 'militia2', x + 1180, 980, 1.3, { walk: 5, armR: 'march', armL: 'march', mouth: 'grit' }, t);
  tag(ctx, 'FROZEN HUDSON RIVER', 1160, 220, pop(t, W4('They cross', 'hudson')), { px: 58, col: C.royL });
  for (let k = 0; k < 2; k++) big(ctx, k ? 'AND AGAIN' : 'AGAIN', 380 + k * 520, 420 - k * 0, 100, pop(t, W4('They cross', 'again', k)), { c: C.royD, rot: -0.05 + k * 0.08 });
});
sc(['They cross', 'one'], (ctx, t, lt) => { // crashes through the ice
  set(ctx, '#D6E2E8', '#E8F0F4', { fy: 600, plain: 1 }); pines(ctx, 610, 9, 0.5, 2, 1);
  const cr = W4('They cross', 'crashes'), u = win(t, cr, cr + 0.6);
  for (let i = 0; i < 7; i++) { const a = i * TAU / 7 + 0.3; L(ctx, [[1000, 860], [1000 + Math.cos(a) * 400 * clamp((t - cr + 0.8) * 1.4), 860 + Math.sin(a) * 140 * clamp((t - cr + 0.8) * 1.4)]], 5, '#7F9DB0'); }
  if (u > 0) { S(ctx, ell(1000, 860, 300 * eout(u), 80 * eout(u)), '#2E5068', { lw: 6 }); }
  ctx.save(); if (u > 0) { ctx.beginPath(); ctx.rect(-60, -60, VW + 120, 860 + 60); ctx.clip(); } g(ctx, 1000, 830 + ein(u) * 320, 1.15, (c) => cannon(c, 0, 0, 1, { dir: -1 }), u * 0.7); ctx.restore();
  if (u > 0.4) for (let i = 0; i < 7; i++) { const q = clamp((t - cr - 0.3) * 1.5), a = -Math.PI / 2 + (i - 3) * 0.3; flat(ctx, ell(1000 + Math.cos(a) * q * 260, 820 + Math.sin(a) * q * 260 * (1 - q) * 2, 16), C.white); }
  for (let i = 0; i < 2; i++) man(ctx, ['militia2', 'militia3'][i], 260 + i * 330, 1050, 1.5, { armR: t > cr ? 'up' : 'fwd', armL: t > cr ? 'head' : 'down', mouth: t > cr ? 'shout' : 'flat', eyes: t > cr ? 'wide' : 'dot', brows: 'up' }, t);
  big(ctx, 'CRACK!', 1440, 300, 160, pop(t, cr), { c: C.redD, rot: 0.08 });
});
sc(['They cross', 'and', 1], (ctx, t, lt) => { // fished back out
  set(ctx, '#D6E2E8', '#E8F0F4', { fy: 600, plain: 1 }); pines(ctx, 610, 9, 0.5, 5, 1);
  S(ctx, ell(1500, 860, 300, 80), '#2E5068', { lw: 6 });
  const f = W4('They cross', 'fished'), up = eout(win(t, f, f + 1.2));
  ctx.save(); ctx.beginPath(); ctx.rect(-60, -60, VW + 120, 880); ctx.clip(); g(ctx, 1500, lerp(1060, 840, up), 1.0, (c) => cannon(c, 0, 0, 1, { dir: -1 }), lerp(1.0, 0.2, up)); ctx.restore();
  L(ctx, [[1400, 800 + (1 - up) * 80], [300, 780]], 9, C.straw);
  for (let i = 0; i < 3; i++) man(ctx, ['militia', 'cont', 'militia2'][i], 380 + i * 280, 1040, 1.45, { dir: 1, lean: -0.12, armR: [1.2, 0.2], armL: [1.0, 0.3], mouth: 'grit', brows: 'angry', sweat: i === 1 }, t + i);
  man(ctx, 'militia3', 1220, 1050, 1.25, { armR: [2.2, 0.4], held: c4_hRod, mouth: 'smirk' }, t);
  tag(ctx, 'FISHED BACK OUT', 960, 200, pop(t, f), { px: 58 });
});
sc('Knox thought', (ctx, t, lt) => { // two weeks... forty days
  set(ctx, '#DDE3D3', null, {});
  man(ctx, 'knox', 480, 1100, 2.0, { armR: 'think', mouth: 'smile', brows: 'up' }, t);
  const tw2 = W4('Knox thought', 'two'), fo = W4('Knox thought', 'forty');
  bubble(ctx, '2 WEEKS?', 820, 230, 660, 380, pop(t, tw2), { thought: 1, px: 60 });
  const u = win(t, W4('Knox thought', 'takes'), fo + 0.3), v = Math.round(lerp(14, 40, u)), fl = (t * 8) % 1;
  for (let i = 3; i >= 1; i--) c4_cal(ctx, 1380 + i * 12, 560 - i * 10, 1.25, 'DAYS', '', {});
  c4_cal(ctx, 1380, 560, 1.25, 'DAYS', String(v), { rot: Math.sin(t * 3) * 0.02 + (u > 0 && u < 1 ? (fl - 0.5) * 0.2 : 0), bc: v >= 40 ? C.redD : C.ink });
  stamp(ctx, '40 DAYS', 1380, 940, pop(t, W4('Knox thought', 'days'), 0.3), { px: 90 });
});
// ---------------- Boston freed ----------------
sc('Then, in', (ctx, t, lt) => { // one night in March 1776
  night(ctx, t, { floor: '#3C4E44', fy: 760, mx: 1500, my: 230 });
  for (let i = 0; i < 8; i++) { house(ctx, 120 + i * 240, 900, 0.5, { col: shadeHex(brick[i % 5], -0.4), roof: C.navy, smoke: false, h: 240 }); flat(ctx, box(110 + i * 240, 800, 20, 24), C.goldL); }
  sea(ctx, 920, t, { col: '#24425A' });
  chip(ctx, 'MARCH 1776', pop(t, W4('Then, in', 'march'), 0.4), { col: C.royD });
  torn(ctx, 930, '#3C4E44', { seed: 9, h: 30 }); for (let i = 0; i < 7; i++) { const x = ((i * 300 + lt * 90) % 2200) - 140; unit(ctx, 'cont', x, 1070, 1.2, 'march', { ph: i * 0.2 }); }
  bubble(ctx, 'Shh!', 1500, 620, 1380, 800, pop(t, W4('Then, in', '1776')), { px: 56 });
  tag(ctx, 'ONE NIGHT', 960, 330, pop(t, W4('Then, in', 'night')), { px: 66, col: C.goldL });
}, { trans: 'up' });
sc(['Then, in', 'washingtons'], (ctx, t, lt) => { // hauling the guns up
  night(ctx, t, { floor: null, mx: 300, my: 180, sky: '#34496A' });
  S(ctx, 'M-100 1200 L-100 1060 L2020 636 L2020 1200Z', '#3C4E44', { lw: 6 });
  const y = (x) => 1060 - (x + 100) * 0.2, cx = 560 + lt * 30;
  g(ctx, cx, y(cx) + 10, 1.0, (c) => sled(c, 0, 0, 0.8, {}), -0.2);
  L(ctx, [[cx + 200, y(cx + 200) - 40], [cx + 1100, y(cx + 1100) - 60]], 9, C.straw);
  for (let i = 0; i < 4; i++) { const x = cx + 450 + i * 220; man(ctx, ['cont', 'militia', 'cont', 'militia2'][i], x, y(x) + 30, 1.15, { lean: 0.22, armR: [1.3, 0.2], armL: [1.1, 0.4], walk: 3, mouth: 'grit', sweat: i % 2 }, t + i); }
  for (let i = 0; i < 3; i++) { const x = cx - 220 - i * 200; man(ctx, 'cont', x, y(x) + 30, 1.1, { lean: 0.3, armR: [1.5, 1.4], armL: [1.3, 1.5], mouth: 'grit', walk: 3 }, t + i * 0.7); }
  tag(ctx, 'HAUL', 520, 300, pop(t, W4('Then, in', 'haul')), { px: 60, col: C.goldL });
  arrow(ctx, 1200, 640, 1600, 420, win(t, W4('Then, in', 'up'), W4('Then, in', 'up') + 0.5), { col: C.gold });
});
sc(['Then, in', 'hills'], (ctx, t, lt) => { // the guns above Boston
  night(ctx, t, { floor: null, mx: 1700, my: 160, sky: '#3B5578' });
  sea(ctx, 700, t, { col: '#24425A' }); for (let i = 0; i < 6; i++) { house(ctx, 1000 + i * 150, 720, 0.42, { col: shadeHex(brick[i % 5], -0.4), roof: C.navy, smoke: false, h: 240 }); flat(ctx, box(992 + i * 150, 640, 16, 20), C.goldL); }
  ship(ctx, 1100, 860, 0.4, { flag: 'brit' }); ship(ctx, 1600, 900, 0.45, { flag: 'brit', dir: -1 });
  S(ctx, 'M-100 1100 L-100 620 Q300 500 760 560 Q980 620 1060 1100Z', '#3C4E44', { lw: 6 });
  for (let i = 0; i < 3; i++) g(ctx, 160 + i * 250, 590 + i * 14, 0.72, (c) => cannon(c, 0, 0, 1, {}), 0.2);
  army(ctx, 'cont', 420, 700, { cols: 5, rows: 1, s: 0.6, gap: 160 });
  tag(ctx, 'ABOVE BOSTON', 1250, 280, pop(t, W4('Then, in', 'above')), { px: 58, col: C.goldL });
});
sc('The next', (ctx, t, lt) => { // the British general looks up
  day(ctx, t, { sky: '#F0C9A8', n: 2, sx: 1600, sy: 380 });
  ship(ctx, 1500, 860, 0.9, { flag: 'brit', dir: -1 }); sea(ctx, 820, t, { col: C.teal });
  S(ctx, box(-80, 700, 2080, 60, 6), C.brown, { lw: 5 }); for (let i = 0; i < 13; i++) S(ctx, box(-20 + i * 160, 760, 30, 330), C.brownL, { lw: 4 }); S(ctx, box(-80, 860, 2080, 260), '#6E4A32', { lw: 6 });
  const lk = W4('The next', 'looks');
  man(ctx, 'howe', 640, 700 + 205 * 2.05, 2.05, { legs: false, noShadow: true, armR: t > lk ? [2.1, 0.2] : 'hip', held: t > lk ? hTele : null, mouth: t > lk ? 'o' : 'smile', eyes: t > lk + 0.6 ? 'wide' : 'dot', brows: t > lk ? 'up' : 'flat' }, t);
  chip(ctx, 'NEXT MORNING', pop(t, W4('The next', 'morning'), 0.4));
  tag(ctx, 'BRITISH GENERAL', 1450, 200, pop(t, W4('The next', 'general')), { px: 48, col: C.redL });
});
sc(['The next', 'sees'], (ctx, t, lt) => { // cannons pointing down at his ships
  day(ctx, t, { sky: '#EED2B4', n: 1, sx: 300, sy: 200 });
  sea(ctx, 680, t, { col: C.teal });
  for (let i = 0; i < 3; i++) ship(ctx, 1100 + i * 300, 860 + (i % 2) * 60, 0.5, { flag: 'brit', dir: -1 });
  S(ctx, 'M-100 1100 L-100 300 Q300 280 620 420 Q780 520 900 1100Z', '#8FAE6F', { lw: 6 });
  const pt = W4('The next', 'pointing');
  for (let i = 0; i < 3; i++) g(ctx, 120 + i * 220, 360 + i * 60, 0.7, (c) => cannon(c, 0, 0, 1, {}), 0.42);
  for (let i = 0; i < 3; i++) arrow(ctx, 420 + i * 200, 380 + i * 70, 1080 + i * 300, 780 + (i % 2) * 60, win(t, pt + i * 0.12, pt + 0.7 + i * 0.12), { col: C.red, w: 9, bend: -0.1, dash: 1 });
  tag(ctx, 'HIS SHIPS', 1400, 560, pop(t, W4('The next', 'ships')), { px: 52 });
  big(ctx, 'UH-OH.', 1500, 250, 120, pop(t, W4('The next', 'down')), { c: C.redD });
});
sc('Less than', (ctx, t, lt) => { // the British sail out for good
  day(ctx, t, { sky: '#C9DFE3', n: 3, sx: 1600, sy: 230 });
  sea(ctx, 640, t, { col: C.teal });
  const sl = W4('Less than', 'sail'), u = clamp((t - sl + 0.6) / 3);
  for (let i = 0; i < 3; i++) ship(ctx, 900 + i * 280 + u * (500 + i * 120), 760 + i * 30, 0.55 * (1 - u * 0.35), { flag: 'brit' });
  torn(ctx, 900, '#9DBB7E', { seed: 8 });
  crowd(ctx, ['militia', 'cont', 'militia2', 'militia3'], 120, 1000, 1060, { n: 5, rows: 1, s: 1.15, arms: ['cheer', 'wave', 'up'], mouth: 'grin', hop: 6 }, t);
  tag(ctx, 'LESS THAN 2 WEEKS LATER', 960, 170, pop(t, W4('Less than', 'less'), 0.4), { px: 52 });
  stamp(ctx, 'FOR GOOD', 1450, 450, pop(t, W4('Less than', 'for'), 0.3), { px: 110 });
});
sc('And if', (ctx, t, lt) => { // subscribe is free
  set(ctx, '#F2DCA8', null, { rays: '#F7E8C3', rx: 960, ry: 520 });
  const sb = W4('And if', 'subscribe'), q = ghost(t, sb, 0.85);
  g(ctx, 960, 520, q, (c) => { S(c, box(-420, -110, 840, 220, 60), C.red, { lw: 8 }); txt(c, 'SUBSCRIBE', 0, 6, 130, { f: F.slab, c: C.white }); });
  g(ctx, 1400, 800, ghost(t, W4('And if', 'free'), 0.0001), (c) => c4_price(c, 0, 0, 1.2, 'FREE', -0.12, C.goldL));
  man(ctx, 'knox', 330, 1110, 1.7, { armR: 'wave', mouth: 'grin', eyes: 'happy' }, t);
});
sc(['And if', 'unlike'], (ctx, t, lt) => { // unlike sixty tons of cannon
  day(ctx, t, { sky: '#D2DFE6', floor: C.white, fy: 820, n: 1 });
  c4_pile(ctx, 1300, 960, 0.9, 5); c4_pile(ctx, 1300, 820, 0.7, 4);
  c4_price(ctx, 1460, 420, 1.15, '60 TONS', 0.1, C.white);
  const kh = man(ctx, 'knox', 420, 1080, 1.8, { lean: -0.15, armR: [1.2, 0.2], armL: [1.0, 0.3], mouth: 'grit', brows: 'angry', sweat: 1 }, t);
  L(ctx, [[1000, 900], kh.R], 9, C.straw);
});
// ---------------- Common Sense ----------------
sc('Meanwhile', (ctx, t, lt) => { // a pamphlet everywhere
  boston(ctx, t, { y: 700, n: 2 });
  crowd(ctx, ['colonist', 'woman', 'merchant', 'colonist2', 'woman2'], 140, 1780, 1060, { n: 6, rows: 2, s: 1.05, arms: ['hold'], held: hPaper, every: 1, mouth: 'o' }, t);
  const ev = W4('Meanwhile', 'everywhere'), n = 6 + Math.floor(clamp((t - ev + 0.6) * 1.5) * 10);
  for (let i = 0; i < n; i++) { const q = (t * (0.15 + hsh(i, 2) * 0.1) + hsh(i, 1)) % 1; pamphlet(ctx, hsh(i, 3) * 1800 + 60, -120 + q * 1100, 0.34, 'COMMON|SENSE', { rot: Math.sin(t * 2 + i) * 0.6 }); }
  tag(ctx, 'EVERYWHERE', 960, 170, pop(t, ev), { px: 60 });
});
sc(['Meanwhile', 'called', 0], (ctx, t, lt) => { // Common Sense by Thomas Paine
  set(ctx, '#C9D8C9', '#9A7552', { fy: 900 });
  pamphlet(ctx, 560, 520, 1.55, 'COMMON|SENSE', { rot: -0.06 });
  candle(ctx, 1000, 920, 0.9);
  man(ctx, 'paine', 1400, 1100, 1.95, { dir: -1, armR: [1.0 + Math.sin(t * 9) * 0.1, 1.6], held: hQuill, mouth: 'smile', brows: 'up' }, t);
  tag(ctx, 'THOMAS PAINE', 1400, 140, pop(t, W4('Meanwhile', 'thomas')), { px: 56 });
  tag(ctx, 'NEWCOMER', 1000, 330, pop(t, W4('Meanwhile', 'newcomer')), { px: 46, col: C.goldL });
});
sc('It says', (ctx, t, lt) => { // nobody dared say it so plainly
  set(ctx, '#E7D4BD', '#A57E58', { fy: 860 });
  const dr = W4('It says', 'dared');
  for (let i = 0; i < 3; i++) { const sh = t > dr + i * 0.15; man(ctx, ['colonist', 'woman', 'merchant'][i], 400 + i * 560, 1100, 1.75, { armR: 'hold', held: hPaper, armL: sh ? 'head' : 'down', mouth: sh ? 'o' : 'flat', eyes: sh ? 'wide' : 'dot', brows: sh ? 'up' : 'flat', hop: sh ? 4 : 0 }, t + i); }
  for (let i = 0; i < 3; i++) big(ctx, '!', 560 + i * 560, 190, 120, pop(t, dr + i * 0.15), { c: C.redD });
  tag(ctx, 'SO PLAINLY', 960, 970, pop(t, W4('It says', 'plainly')), { px: 50 });
});
sc(['It says', 'why'], (ctx, t, lt, s) => mapShot(ctx, lt, s, { lon: -42, lat: 45, z: 12.5 }, { lon: -44, lat: 44, z: 12 }, { fill: Object.assign({ usa: '#3D6A9A', can: '#5C82AE' }, colFill(13), { gbr: C.red, ire: '#D9C6A0' }) }, (cam) => { // island vs continent
  const G = proj(cam, -2, 54), U = proj(cam, -98, 46);
  g(ctx, G[0], G[1] - 130, 1, (c) => crown(c, 0, 0, 0.45), Math.sin(t * 3) * 0.08);
  tag(ctx, 'ISLAND', G[0] - 20, G[1] + 120, pop(t, W4('It says', 'island')), { px: 50, col: C.redL });
  big(ctx, 'CONTINENT', U[0] + 200, U[1], 110, pop(t, W4('It says', 'continent')), { c: C.royD });
  bigQ(ctx, 960, 300, 200, C.redD, pop(t, W4('It says', 'rule')));
}));
sc('Forget', (ctx, t, lt) => { // forget fixing things with the king
  set(ctx, '#D8C3B8', null, {});
  const u = eout(win(t, W4('Forget', 'forget'), W4('Forget', 'forget') + 0.6));
  for (const k of [-1, 1]) { ctx.save(); ctx.beginPath(); ctx.rect(k < 0 ? -60 : 960, -60, 1020, VH + 120); ctx.clip(); g(ctx, 960 + k * u * 260, 560 + u * 60, 1, (c) => { sheet(c, 0, 0, 760, 600, { lines: 10 }); c4_olive(c, 0, 80, 1.3, -0.08); }, k * u * 0.18); ctx.restore(); }
  g(ctx, 960, 180, 1, (c) => crown(c, 0, 0, 0.6), Math.sin(t * 5) * 0.1);
  cross(ctx, 960, 180, 100, win(t, W4('Forget', 'king'), W4('Forget', 'king') + 0.4));
});
sc('Leave', (ctx, t, lt) => {
  set(ctx, C.redD, null, { rays: C.red, ra: 0.8, rx: 960, ry: 540 });
  big(ctx, 'LEAVE.', 960, 540, 360, ghost(t, W4('Leave', 'leave'), 0.75), { c: C.navy });
}, { punch: 0.2 });
sc('Historians', (ctx, t, lt) => { // historians think
  set(ctx, '#D9DFE6', '#A57E58', { fy: 900 });
  man(ctx, 'scholar', 560, 1100, 1.9, { armR: 'think', mouth: 'flat', brows: 'up' }, t);
  man(ctx, 'scholar3', 1180, 1100, 1.9, { dir: -1, armR: 'talk', mouth: 'talk' }, t + 1);
  tag(ctx, 'HISTORIANS', 870, 160, pop(t, W4('Historians', 'historians'), 0.3), { px: 56 });
  g(ctx, 1600, 760, 1, (c) => c4_stack(c, 0, 200, 5, ['COMMON SENSE'], 1));
}, { trans: 'wipe' });
sc(['Historians', 'hundred'], (ctx, t, lt) => { // over 100,000 copies
  set(ctx, '#F0E3C6', '#A57E58', { fy: 860 });
  const h = W4('Historians', 'hundred'), u = eout(win(t, h - 0.2, W4('Historians', 'copies') + 0.3));
  counter(ctx, 960, 300, 100000 * u, 'COPIES SOLD', 210, 1, { post: u >= 1 ? '+' : '', c: C.redD });
  for (let k = 0; k < 7; k++) { const n = Math.floor(u * (5 + (k % 3) * 2)); for (let i = 0; i < n; i++) pamphlet(ctx, 180 + k * 260, 1040 - i * 34, 0.36, 'COMMON|SENSE', { rot: 1.5708 + (hsh(i, k) - 0.5) * 0.1 }); }
  tag(ctx, 'FIRST MONTHS', 960, 560, pop(t, W4('Historians', 'months')), { px: 46 });
});
sc('And by the summer', (ctx, t, lt) => { // ready to say it out loud
  c4_hall(ctx, t, { wall: '#D8D6B8', glass: '#F3E3A6', sun: 1 });
  const ld = W4('And by the summer', 'loud'), rd = W4('And by the summer', 'ready');
  c4_table(ctx, t, ['franklin', 'jefferson', 'adams', 'hancock', 'colonist'], 240, 1680, 1.45, (i) => ({ armR: t > rd + i * 0.08 ? 'cheer' : 'talk', armL: i === 1 ? 'hold' : 'down', heldL: i === 1 ? hQuill : null, mouth: i === 2 && t > ld - 0.4 ? 'shout' : 'grin', dir: i < 2 ? 1 : -1 }), 870);
  chip(ctx, 'SUMMER 1776', pop(t, W4('And by the summer', 'summer'), 0.4));
  bubble(ctx, 'OUT LOUD!', 1300, 200, 1020, 330, pop(t, W4('And by the summer', 'say')), { px: 70 });
});
fx('impact', at('Subtle'), { gain: 0.3 });
fx('stamp', W4('Congress picks', 'him'), { gain: 0.35 });
fx('thud', W4('But before', 'battle'), { gain: 0.35 });
fx('pop', W4("It's remembered", 'breeds'), { gain: 0.3 });
fx('stamp', W4('On the third', 'gunpowder'), { gain: 0.3 });
fx('stamp', W4('The king', 'read'), { gain: 0.35 });
fx('impact', W4('Instead', 'declares'), { gain: 0.3 });
fx('ding', W4('And then', 'idea'), { gain: 0.35 });
fx('thud', W4('About sixty', 'tons'), { gain: 0.4 });
fx('impact', W4('They cross', 'crashes'), { gain: 0.4 });
fx('count', W4('Knox thought', 'forty') - 0.5, { gain: 0.25 });
fx('stamp', W4('Less than', 'for'), { gain: 0.35 });
fx('coin', W4('And if', 'free'), { gain: 0.3 });
fx('paper', W4('Meanwhile', 'pamphlet'), { gain: 0.3 });
fx('paper', W4('Forget', 'forget'), { gain: 0.35 });
fx('impact', at('Leave'), { gain: 0.4 });
fx('count', W4('Historians', 'hundred'), { gain: 0.25 });
fx('success', W4('And by the summer', 'loud'), { gain: 0.3 });
kitExport({ timeOffset: 610 });
