PH = __PH__; DURATION = PH[PH.length - 1].e + 1.3;
// ===== Chapter 2: Snowballs, Then Tea (1767-1773)
const c2A = (l, w, n) => at(l, w, n);
// ---------- chapter props ----------
// great spinning wheel, base on y, wheel on the left, spindle on the right
const c2_wheel = (ctx, x, y, s = 1, t = NOW) => g(ctx, x, y, s, (c) => {
  L(c, [[-230, -120], [-270, 0]], 18, C.brown); L(c, [[110, -120], [150, 0]], 18, C.brown); L(c, [[-40, -120], [-20, 0]], 18, C.brown);
  S(c, box(-280, -160, 440, 44, 10), C.brownL, { lw: 5 }); L(c, [[-170, -150], [-170, -380]], 20, C.brown);
  L(c, [[-170, -560], [130, -218]], 3, C.paperD); L(c, [[-170, -240], [130, -200]], 3, C.paperD);
  wheel(c, -170, -400, 160, t * 2.6, C.brownL);
  S(c, box(80, -250, 70, 90, 10), C.brown, { lw: 4 }); L(c, [[150, -212], [250, -222]], 7, C.greyD); S(c, ell(205, -218, 34, 22), C.paper, { lw: 4 });
});
// scales of justice: beam tilt (rad); fnL / fnR draw on the pans (pan floor at 0,0)
const c2_scales = (ctx, x, y, s = 1, tilt = 0, fnL, fnR) => g(ctx, x, y, s, (c) => {
  S(c, box(-120, -30, 240, 40, 10), C.goldD, { lw: 5 }); S(c, box(-22, -520, 44, 500, 8), C.gold, { lw: 5 }); S(c, ell(0, -540, 34), C.gold, { lw: 5 });
  g(c, 0, -520, 1, (k) => { S(k, box(-360, -14, 720, 28, 10), C.gold, { lw: 5 }); for (const u of [-1, 1]) g(k, u * 330, 0, 1, (q) => { q.rotate(-tilt); L(q, [[0, 0], [-110, 220]], 4, C.goldD); L(q, [[0, 0], [110, 220]], 4, C.goldD); S(q, 'M-150 220 Q0 290 150 220Z', C.gold, { lw: 5 }); g(q, 0, 222, 1, (z) => { if (u < 0 && fnL) fnL(z); if (u > 0 && fnR) fnR(z); }); }); }, tilt);
});
// a thumb-up fist; m 0..1 = the M brand pops on the thumb
const c2_thumb = (ctx, x, y, s = 1, m = 0) => g(ctx, x, y, s, (c) => {
  S(c, box(-150, -40, 300, 230, 60), C.skin, { lw: 6 }); for (let i = 0; i < 3; i++) curve(c, `M${-110 + i * 0} ${20 + i * 52} Q-20 ${8 + i * 52} 90 ${20 + i * 52}`, 5, C.skinD);
  S(c, 'M-120 -30 Q-140 -250 -40 -280 Q30 -290 40 -200 Q50 -100 40 -30Z', C.skin, { lw: 6 }); S(c, ell(-40, -238, 34, 26, -0.2), '#F7DCC6', { lw: 3 });
  S(c, box(140, -40, 70, 240, 16), C.redD, { lw: 5 });
  if (m > 0) g(c, -40, -140, m, (k) => { S(k, ell(0, 0, 56), C.redL, { lw: 0 }); txt(k, 'M', 0, 4, 76, { f: F.slab, c: C.redD }); });
});
// price tag with a string; text lines split on |
const c2_price = (ctx, x, y, s = 1, text = '£', o = {}) => g(ctx, x, y, s, (c) => {
  L(c, [[0, -240], [0, -120]], 4, C.ink);
  S(c, 'M-130 -120 L0 -170 L130 -120 L130 130 L-130 130Z', o.col || C.goldL, { lw: 6 }); S(c, ell(0, -126, 14), C.paper, { lw: 3 });
  const ls = text.split('|'); ls.forEach((l, i) => txt(c, l, 0, 10 + (i - (ls.length - 1) / 2) * 74, o.px || 70, { f: F.slab, c: o.c || C.ink, max: 230 }));
}, (o.rot || 0) + Math.sin(NOW * 1.7 + x) * 0.05);
// the Custom House: brick front with a royal sign. y = ground
const c2_custom = (ctx, x, y, s = 1, o = {}) => g(ctx, x, y, s, (c) => {
  S(c, box(-420, -560, 840, 560), '#A85A44', { lw: 6 }); S(c, [[-450, -560], [0, -700], [450, -560]], '#5B4A4A', { lw: 6 }); S(c, box(-450, -580, 900, 30, 4), C.stone, { lw: 4 });
  for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { if (r === 1 && i === 2) continue; S(c, box(-370 + i * 170, -500 + r * 230, 90, 140, 6), o.night ? (hsh(i, r) < 0.6 ? C.goldL : C.nightD) : C.royL, { lw: 4 }); flat(c, box(-370 + i * 170, -436 + r * 230, 90, 8), C.stone); }
  S(c, 'M-70 0 V-200 Q0 -260 70 -200 V0Z', C.dark, { lw: 5 }); S(c, box(-140, -20, 280, 26, 4), C.stone, { lw: 4 });
  g(c, 0, -620, 1, (k) => { crown(k, 0, -40, 0.4); });
  if (o.sign !== false) { S(c, box(-250, -300, 500, 70, 6), C.gold, { lw: 5 }); txt(c, 'CUSTOM HOUSE', 0, -263, 50, { f: F.slab, c: C.redD, max: 460 }); }
});
// sentry box (striped)
const c2_box = (ctx, x, y, s = 1) => g(ctx, x, y, s, (c) => { S(c, box(-110, -380, 220, 380), C.paper, { lw: 6 }); for (let i = 0; i < 4; i++) flat(c, box(-110, -340 + i * 90, 220, 36), C.redD); S(c, [[-130, -380], [0, -460], [130, -380]], C.royD, { lw: 6 }); S(c, box(-70, -320, 140, 320), C.nightD, { lw: 3 }); });
// printing press; lever angle a
const c2_press = (ctx, x, y, s = 1, a = 0) => g(ctx, x, y, s, (c) => {
  for (const u of [-1, 1]) S(c, box(u * 230 - 30, -700, 60, 700, 6), C.brown, { lw: 6 }); S(c, box(-290, -760, 580, 80, 10), C.brown, { lw: 6 }); S(c, box(-290, -380, 580, 60, 6), C.brownL, { lw: 5 });
  S(c, box(-24, -690, 48, 200, 6), C.greyD, { lw: 4 }); S(c, box(-180, -500, 360, 60, 6), C.grey, { lw: 5 });
  g(c, 24, -620, 1, (k) => { L(k, [[0, 0], [300, 0]], 16, C.greyD); S(k, ell(300, 0, 22), C.dark, { lw: 3 }); }, a);
  S(c, box(-200, -420, 400, 40, 4), C.white, { lw: 4 });
});
// fish in a little tricorne, faces right
const c2_fish = (ctx, x, y, s = 1) => g(ctx, x, y, s, (c) => { const w = Math.sin(NOW * 8) * 0.3; g(c, -150, 0, 1, (k) => S(k, 'M0 0 L-90 -70 Q-70 0 -90 70Z', C.gold, { lw: 5 }), w); S(c, ell(0, 0, 170, 100), C.gold, { lw: 6 }); S(c, 'M-30 -90 Q10 -160 60 -95Z', C.goldD, { lw: 4 }); S(c, ell(90, -20, 26), C.white, { lw: 3 }); flat(c, ell(98, -18, 12), C.ink); curve(c, 'M120 40 Q140 50 160 36', 6, C.ink); g(c, 60, -96, 0.8, (k) => { S(k, 'M-80 10 Q-60 -60 0 -64 Q60 -60 80 10 Q0 -10 -80 10Z', C.dark, { lw: 4 }); flat(k, ell(40, -20, 9), C.red); }); });
// fish hook on a line from (x, top) down to y
const c2_hook = (ctx, x, y, s = 1) => { L(ctx, [[x, -80], [x, y]], 5, C.ink); g(ctx, x, y, s, (c) => { curve(c, 'M0 0 L0 120 Q0 200 -70 200 Q-130 200 -130 140', 16, C.greyD); S(c, [[-130, 140], [-150, 100], [-110, 120]], C.greyD, { lw: 3 }); S(c, ell(0, 0, 14), C.greyD, { lw: 3 }); }); };
// tax goods icons
const c2_icon = (ctx, kind, x, y, s = 1) => g(ctx, x, y, s, (c) => {
  if (kind === 'glass') { S(c, box(-90, -110, 180, 220, 8), C.brown, { lw: 6 }); for (const [a, b] of [[-74, -94], [4, -94], [-74, 6], [4, 6]]) S(c, box(a, b, 70, 88, 3), C.royL, { lw: 3 }); L(c, [[-60, -40], [-30, -80]], 6, C.white); }
  else if (kind === 'paint') { S(c, 'M-90 -60 L90 -60 L76 110 L-76 110Z', C.greyL, { lw: 6 }); S(c, ell(0, -60, 90, 22), C.red, { lw: 4 }); S(c, 'M40 -50 Q50 20 36 40 Q26 20 30 -50Z', C.red, { lw: 2 }); curve(c, 'M-90 -60 Q0 -170 90 -60', 6, C.greyD); }
  else if (kind === 'paper') { for (let i = 3; i >= 0; i--) S(c, box(-90 + i * 8, -110 + i * 8, 170, 210, 4), i ? C.paperD : C.white, { lw: 4 }); for (let i = 0; i < 5; i++) flat(c, box(-66, -70 + i * 30, 120, 6), C.grey); }
  else teacup(c, 0, 70, 1.25, { steam: false });
});
// warehouse front with stacked chests; fill 0..1
const c2_warehouse = (ctx, x, y, s = 1, fill = 1, o = {}) => g(ctx, x, y, s, (c) => {
  S(c, box(-560, -600, 1120, 600), '#8C6A50', { lw: 7 }); S(c, [[-600, -600], [0, -800], [600, -600]], C.redD, { lw: 7 }); S(c, box(-480, -540, 960, 540), '#3B2E2A', { lw: 4 });
  const n = Math.round(fill * 30); for (let i = 0; i < n; i++) { const r = Math.floor(i / 6), k = i % 6; teaChest(c, -400 + k * 160, -10 - r * 104, 0.8, { label: 'TEA' }); }
  S(c, box(-260, -760, 520, 80, 6), C.gold, { lw: 5 }); txt(c, o.label || 'EAST INDIA CO.', 0, -718, 52, { f: F.slab, c: C.redD, max: 480 });
});
// East India Company flag: red/white stripes + union canton
const c2_eicFlag = (ctx, x, y, s = 1) => g(ctx, x, y, s, (c) => { L(c, [[0, 0], [0, -420]], 10, C.brown); g(c, 4, -420, 1.1, (k) => { const w = (u) => Math.sin(NOW * 5 + u * 0.025) * 8; for (let i = 0; i < 9; i++) S(k, (p) => { const h0 = i * 116 / 9, h1 = h0 + 116 / 9 + 0.5; p.moveTo(0, h0 + w(0)); for (let u = 0; u <= 180; u += 10) p.lineTo(u, h0 + w(u)); for (let u = 180; u >= 0; u -= 10) p.lineTo(u, h1 + w(u)); p.closePath(); }, i % 2 ? C.white : C.red, { lw: 0 }); g(k, 0, w(0), 0.42, (q) => flagBrit(q, 0, 0, 1)); }); });
// soot + blanket over a man drawn at (x, y, s) facing right
const c2_blanket = (ctx, x, y, s = 1, p = 1, col = '#7B5B8C') => { if (p <= 0) return; g(ctx, x, y - 225 * s, s * p, (c) => { S(c, 'M-150 30 Q-60 -10 0 10 Q60 -10 150 30 L190 270 Q0 300 -190 270Z', col, { lw: 6 }); for (let i = 0; i < 3; i++) flat(c, box(-170, 110 + i * 50, 340, 14), 'rgba(251,247,238,0.35)'); }); };
const c2_leaf = (ctx, x, y, r, rot, col = C.green) => g(ctx, x, y, 1, (c) => { S(c, `M${-r} 0 Q0 ${-r * 0.7} ${r} 0 Q0 ${r * 0.7} ${-r} 0Z`, col, { lw: 3 }); L(c, [[-r, 0], [r * 0.8, 0]], 2, C.greenD); }, rot);
// a man with a heavy brow: shortcut
const c2_room = (ctx, wall, floor, o) => set(ctx, wall, floor, o);

// ---------- chapter card ----------
chapterOpen(2, 'Snowballs,|Then Tea', '1767-1773', { art: (ctx, t, lt) => { teaChest(ctx, 300, 935, 1.2, { open: 1 }); teacup(ctx, 300, 760, 0.6); for (let i = 0; i < 6; i++) { const r = i < 3 ? 0 : i < 5 ? 1 : 2, k = r === 0 ? i : r === 1 ? i - 3 : 0; snowball(ctx, 1560 + k * 76 + r * 38, 900 - r * 64, 38); } unit(ctx, 'redc', 1700, 935, 1.0, 'stand', { dir: -1 }); } });

// ---------- 1767: Townshend ----------
const L1 = "It's 1767";
sc(L1, (ctx, t, lt) => { set(ctx, '#D9C3D0', C.brown, { panel: '#C4A9B8', fy: 860 }); big(ctx, '1767', 1360, 300, 240, ghost(t, c2A(L1, '1767'), 0.6)); txt(ctx, 'LONDON', 1360, 470, 64, { c: C.plum }); man(ctx, 'minister', 640, 1120, 1.75, { legs: false, noShadow: true, armR: [0.9 + Math.sin(t * 9) * 0.1, 1.2], held: hQuill, mouth: 'smile', brows: 'up' }, t); desk(ctx, 760, 780, 1100, { h: 300 }); sheet(ctx, 900, 720, 300, 110, { lines: 2 }); taxStamp(ctx, 980, 700, 52, pop(t, c2A(L1, 'taxes'))); txt(ctx, 'NEW TAXES', 1360, 600, 70, { c: C.redD, a: win(t, c2A(L1, 'taxes'), c2A(L1, 'taxes') + 0.3) }); });
fx('pop', c2A(L1, '1767'), { gain: 0.3 }); fx('stamp', c2A(L1, 'taxes'), { gain: 0.35 });
sc([L1, 'townshend'], (ctx, t, lt) => { set(ctx, '#E4D3B2', null, { rays: '#EEE1C6' }); stamped(ctx, 960, 560, 1000, 900, { head: 'TOWNSHEND', px: 84, lines: 0, stamp: pop(t, c2A(L1, 'townshend') + 0.2) }); txt(ctx, 'ACTS', 900, 290, 84, { f: F.slab, c: C.redD }); const K = ['glass', 'paint', 'paper', 'tea']; K.forEach((k, i) => { const q = ghost(t, c2A(L1, 'townshend') + 0.15 + i * 0.18, 0.5); if (q > 0) { c2_icon(ctx, k, 760 + (i % 2) * 400, 520 + Math.floor(i / 2) * 300, 1.15 * q); taxStamp(ctx, 870 + (i % 2) * 400, 410 + Math.floor(i / 2) * 300, 40, q); } }); for (let i = 0; i < 2; i++) { const q = pop(t, c2A(L1, 'acts') + i * 0.3); g(ctx, i ? 1600 : 320, 560, q, (c) => crown(c, 0, 0, 0.9, { rot: Math.sin(t * 3 + i) * 0.1 })); } });
fx('paper', c2A(L1, 'townshend'), { gain: 0.3 }); fx('pop', c2A(L1, 'acts'), { gain: 0.25 });

// ---------- Boycott ----------
const L2 = 'But by now';
sc(L2, (ctx, t, lt) => { boston(ctx, t, { y: 700 }); const b = c2A(L2, 'boycott'); man(ctx, 'colonist', 640, 1100, 2.05, { armR: 'think', armL: 'hip', mouth: t > b ? 'shout' : 'smile', brows: 'up' }, t); bubble(ctx, 'Not again...', 640, 140, 700, 230, pop(t, c2A(L2, 'colonists')) * (t < b ? 1 : 0), { px: 46, thought: true }); g(ctx, 1320, 600, ghost(t, b, 0.7), (c) => { S(c, box(-360, -170, 720, 340, 12), C.paper, { lw: 7 }); txt(c, 'BOYCOTT', 0, 10, 150, { f: F.slab, c: C.redD }); L(c, [[0, 170], [0, 480]], 16, C.brown); }, Math.sin(t * 2.3) * 0.04); teaChest(ctx, 1640, 1060, 1.1); cross(ctx, 1640, 990, 90, win(t, b + 0.2, b + 0.6)); });
fx('stamp', c2A(L2, 'boycott'), { gain: 0.4 });

const L3 = "Women's groups";
sc(L3, (ctx, t, lt) => { set(ctx, '#E9D7B4', '#B98C5E', { fy: 900 }); const W3 = ['woman', 'lady2', 'woman2']; for (let i = 0; i < 3; i++) { const X = 330 + i * 630; c2_wheel(ctx, X - 60, 1000, 0.82, t + i); man(ctx, W3[i], X + 170, 1010, 1.25, { dir: -1, armL: [1.2 + Math.sin(t * 2.6 + i) * 0.3, 0.3], armR: 'fwd', mouth: i === 1 ? 'talk' : 'smile' }, t); } tag(ctx, 'SPINNING BEES', 960, 150, pop(t, c2A(L3, 'spinning')), { px: 60 }); for (let i = 0; i < 4; i++) bee(ctx, 300 + i * 420 + Math.sin(t * 1.3 + i) * 140, 330 + Math.cos(t * 1.9 + i * 2) * 60, 1.1 * pop(t, c2A(L3, 'bees') + i * 0.1), { rot: Math.sin(t * 3 + i) * 0.4 }); const q = pop(t, c2A(L3, 'cloth')); for (let i = 0; i < 3; i++) g(ctx, 900 + i * 70, 1040 - i * 18, q, (c) => { S(c, box(-140, -80, 280, 80, 30), [C.royL, C.redL, C.goldL][i], { lw: 5 }); flat(c, ell(-140, -40, 18, 40), shadeHex([C.royL, C.redL, C.goldL][i], -0.2)); }); });
fx('pop', c2A(L3, 'spinning'), { gain: 0.3 }); fx('sparkle', c2A(L3, 'cloth'), { gain: 0.25 });
sc([L3, 'brew'], (ctx, t, lt) => { set(ctx, '#C9DCC5', C.greenL, { rays: '#D7E6D3', fy: 900 }); teapot(ctx, 960, 980, 2.4, { col: C.white }); for (let i = 0; i < 14; i++) { const q = ((t * 0.5 + hsh(i, 2)) % 1); c2_leaf(ctx, 700 + hsh(i, 3) * 520 + Math.sin(t * 2 + i) * 30, 120 + q * 420, 30 + hsh(i, 4) * 20, t * 2 + i, i % 3 ? C.green : C.greenD); } tag(ctx, 'HERBS', 360, 440, pop(t, c2A(L3, 'herbs')), { px: 64, col: C.greenL }); tag(ctx, 'LEAVES', 1560, 440, pop(t, c2A(L3, 'leaves')), { px: 64, col: C.greenL }); for (let i = 0; i < 3; i++) { const p = pop(t, c2A(L3, 'herbs') + i * 0.15); g(ctx, 260 + i * 110, 820, p, (c) => { L(c, [[0, 0], [0, -170]], 6, C.greenD); for (let k = 0; k < 4; k++) c2_leaf(c, (k % 2 ? 30 : -30), -50 - k * 34, 26, k % 2 ? 0.5 : -0.5); }); } });
fx('pop', c2A(L3, 'herbs'), { gain: 0.25 }); fx('pop', c2A(L3, 'leaves'), { gain: 0.25 });
sc([L3, 'instead'], (ctx, t, lt) => { set(ctx, '#EBCFBF', C.brownL, { fy: 880 }); const b = c2A(L3, 'british'); teaChest(ctx, 1320, 1010, 2.4, { label: 'TEA' }); g(ctx, 1320, 760, pop(t, b - 0.3), (c) => { flagBrit(c, -110, -60, 0.9); }); man(ctx, 'woman', 560, 1120, 2.15, { armR: t > b ? 'out' : 'hip', armL: 'hip', mouth: t > b ? 'flat' : 'smile', brows: t > b ? 'angry' : null }, t); cross(ctx, 1320, 850, 230, win(t, b + 0.15, b + 0.65)); tag(ctx, 'NO THANKS', 560, 140, pop(t, b + 0.2), { px: 58 }); });
fx('error', c2A(L3, 'british') + 0.2, { gain: 0.3 });

// ---------- Soldiers arrive ----------
const L4 = 'Boston gets';
sc(L4, (ctx, t, lt) => { boston(ctx, t, { y: 680, n: 2 }); crowd(ctx, ['colonist', 'militia', 'woman2', 'colonist2', 'militia2', 'sooty', 'merchant'], 120, 1800, 1060, { n: 7, rows: 2, s: 1.15, arms: ['cheer', 'shake', 'up', 'talk'], mouth: 'shout', hop: 1.2 }, t); tag(ctx, 'ROWDY', 960, 160, pop(t, c2A(L4, 'rowdy')), { px: 80, col: C.goldL }); for (let i = 0; i < 2; i++) sign(ctx, 520 + i * 900, 420, 0.95, ['NO TAXES!', 'BOYCOTT!'][i], { px: 54 }); });
fx('pop', c2A(L4, 'rowdy'), { gain: 0.3 });
sc([L4, '1768'], (ctx, t, lt, s) => { const a = c2A(L4, 'london'); mapShot(ctx, lt, s, { lon: -38, lat: 44, z: 13 }, { lon: -40, lat: 45, z: 15 }, { fill: Object.assign({ gbr: C.red }, colFill(13)), dots: [[...PL.london, 'London', 'up'], [...PL.boston, 'Boston', 'down']] }, (cam) => { const u = eio(win(t, a, a + 1.3)); mapArrow(ctx, cam, PL.london, PL.boston, u, { bend: 0.2, col: C.red, w: 16 }); }); big(ctx, '1768', 960, 220, 200, pop(t, c2A(L4, '1768'))); });
fx('whoosh', c2A(L4, 'london'), { gain: 0.3 });
sc([L4, 'soldiers'], (ctx, t, lt) => { harbour(ctx, t, { wy: 620 }); ship(ctx, 340, 780, 1.0, { flag: 'brit' }); S(ctx, box(700, 790, 1400, 400), '#7A5A40', { lw: 6 }); for (let i = 0; i < 10; i++) flat(ctx, box(720 + i * 130, 790, 10, 300), 'rgba(18,26,44,0.16)'); L(ctx, [[540, 690], [760, 810]], 22, C.brownL); for (let i = 0; i < 7; i++) { const x = 600 + ((lt * 150 + i * 190) % 1330); const y = x < 760 ? lerp(690, 800, (x - 600) / 160) : 800; unit(ctx, 'redc', x, y + 4, 1.05, 'march', { ph: i * 0.3 }); } tag(ctx, 'TO KEEP ORDER', 1340, 170, pop(t, c2A(L4, 'order')), { px: 56 }); });
fx('boot', c2A(L4, 'soldiers'), { gain: 0.3 });

const L5 = 'Thousands of them';
sc(L5, (ctx, t, lt) => { ctx.fillStyle = '#E9B8A6'; ctx.fillRect(-60, -60, VW + 120, VH + 120); rays(ctx, 960, 560, '#F0C9BA', 22, t * 0.08, 1800, 1); torn(ctx, 900, '#B98C5E', { seed: 3 }); army(ctx, 'redc', 960 - 80 + lt * 30, 1100, { cols: 10, rows: 5, s: 1.5, pose: 'march', gap: 86, depth: 62 }); big(ctx, 'THOUSANDS', 960, 190, 160, pop(t, c2A(L5, 'thousands'))); tag(ctx, 'BRIGHT RED COATS', 960, 360, pop(t, c2A(L5, 'red')), { px: 54, col: C.redL }); });
fx('boot', c2A(L5, 'thousands'), { gain: 0.35 });
sc([L5, 'town'], (ctx, t, lt) => { boston(ctx, t, { y: 600, n: 2 }); const a = c2A(L5, 'fifteen'); S(ctx, box(380, 140, 1160, 340, 24), C.paper, { lw: 7 }); counter(ctx, 960, 270, lerp(0, 15000, eout(win(t, a - 0.3, a + 0.9))), 'PEOPLE IN TOWN', 190, 1); crowd(ctx, ['colonist', 'woman', 'colonist2', 'woman2', 'merchant', 'militia3', 'lady'], 100, 1820, 1080, { n: 7, rows: 2, s: 1.0, arms: ['down', 'hip', 'talk'] }, t); });
fx('count', c2A(L5, 'fifteen') - 0.3, { gain: 0.3 });

// ---------- Picture it ----------
const L6 = 'Picture it';
sc(L6, (ctx, t, lt) => { day(ctx, t, { sky: '#C6DCE0', floor: C.green, fy: 720, n: 3 }); for (let i = 0; i < 6; i++) tent(ctx, 80 + i * 360, 760, 0.75); for (let i = 0; i < 4; i++) tent(ctx, 200 + i * 520, 990, 1.25); campfire(ctx, 1000, 1030, 1.0); unit(ctx, 'redc', 720, 1070, 1.8, 'stand'); unit(ctx, 'redc', 1290, 1080, 1.8, 'stand', { dir: -1, ph: 1 }); unit(ctx, 'redc', 1590, 980, 1.4, 'cheer', { dir: -1 }); unit(ctx, 'redc', 330, 900, 1.2, 'march'); L(ctx, [[1600, 700], [1880, 740]], 4, C.ink); for (let i = 0; i < 3; i++) S(ctx, box(1630 + i * 80, 712 + i * 5, 54, 80, 4), [C.red, C.white, C.red][i], { lw: 3 }); tag(ctx, 'THE COMMON', 960, 160, pop(t, c2A(L6, 'common')), { px: 60, col: C.greenL }); tag(ctx, 'CAMPED', 400, 330, pop(t, c2A(L6, 'camped')), { px: 52 }); });
fx('pop', c2A(L6, 'camped'), { gain: 0.25 });
sc([L6, 'soldiers', 1], (ctx, t, lt) => { day(ctx, t, { sky: '#D6CBB5', n: 2 }); street(ctx, 760, { n: 6, s: 1.15, seed: 6 }); S(ctx, box(-80, 760, VW + 160, 400), '#BCA88A', { lw: 6 }); for (let i = 0; i < 4; i++) { const p = ghost(t, c2A(L6, 'every') + i * 0.18, 0.7); g(ctx, 220 + i * 500, 1010, p, (c) => unit(c, 'redc', 0, 0, 1.65, 'stand', { dir: i % 2 ? -1 : 1, ph: i })); } man(ctx, 'colonist2', ((lt * 160) % 2200) - 140, 1060, 1.1, { walk: 1, brows: 'angry', mouth: 'flat' }, t); man(ctx, 'woman2', 1900 - ((lt * 130) % 2200), 1070, 1.05, { walk: 1, dir: -1, brows: 'worry', mouth: 'flat' }, t); tag(ctx, 'EVERY CORNER', 960, 150, pop(t, c2A(L6, 'corner')), { px: 60 }); });
fx('tick', c2A(L6, 'every'), { gain: 0.3 });
sc([L6, 'soldiers', 2], (ctx, t, lt) => { set(ctx, '#D8C7A6', '#A98A66', { fy: 880 }); house(ctx, 1620, 880, 1.4, { sign: 'SHOP', smoke: false }); man(ctx, 'redcoat', 700, 1100, 2.05, { armR: 'fwd', armL: 'wave', mouth: 'smile', brows: 'up' }, t); sign(ctx, 1170, 640, 1.15, 'WORK|WANTED', { px: 62 }); tag(ctx, 'SIDE JOBS', 1350, 150, pop(t, c2A(L6, 'side')), { px: 58 }); });
fx('pop', c2A(L6, 'side'), { gain: 0.25 });
sc([L6, 'less'], (ctx, t, lt) => { set(ctx, '#C9D4C6', '#9AA58A', { fy: 900 }); const a = c2A(L6, 'less'), b = c2A(L6, 'locals'); man(ctx, 'militia3', 470, 1110, 1.85, { armL: 'hip', armR: t > b ? 'shake' : 'down', mouth: t > b ? 'shout' : 'flat', brows: t > b ? 'angry' : null }, t); man(ctx, 'redcoat', 1450, 1110, 1.85, { dir: -1, armR: 'wave', armL: 'hip', mouth: 'smile' }, t); c2_price(ctx, 820, 470, 1.0, '££', { col: C.goldL }); c2_price(ctx, 1100, 470 + 70 * eout(win(t, a, a + 0.5)), 0.85 * ghost(t, a, 0.7), '£', { col: C.redL }); txt(ctx, 'LOCAL', 820, 680, 46, { c: C.ink }); txt(ctx, 'SOLDIER', 1100, 680 + 70 * eout(win(t, a, a + 0.5)), 46, { c: C.redD }); big(ctx, 'LESS PAY', 960, 140, 110, pop(t, a + 0.2), { c: C.redD }); });
fx('coin', c2A(L6, 'less'), { gain: 0.3 }); fx('buzz', c2A(L6, 'locals'), { gain: 0.2 });

const L7 = 'Everyone is';
sc(L7, (ctx, t, lt) => { ctx.fillStyle = '#B9CBDA'; ctx.fillRect(-60, -60, 1020, VH + 120); ctx.fillStyle = '#E6B3A4'; ctx.fillRect(960, -60, 1020, VH + 120); rays(ctx, 480, 560, '#C7D6E2', 16, t * 0.1, 900, 1); bust(ctx, 'colonist', 520, 1520, 3.3, { brows: 'angry', mouth: 'grit', armR: 'hip' }, t); bust(ctx, 'redcoat', 1420, 1520, 3.3, { dir: -1, brows: 'angry', mouth: 'grit' }, t); flat(ctx, box(950, -60, 20, VH + 120), C.white); for (const [x, d] of [[300, 1], [1640, -1]]) for (let i = 0; i < 3; i++) { const q = (t * 1.2 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - q; cloud(ctx, x + d * q * 60, 260 - q * 160, 0.25 + q * 0.2, C.white); ctx.restore(); } big(ctx, 'ANNOYED', 960, 960, 130, pop(t, c2A(L7, 'annoyed')), { c: C.redD }); });
fx('buzz', c2A(L7, 'annoyed'), { gain: 0.25 });

// ---------- March 1770 ----------
const L8 = 'Then, on a freezing';
const c2_nightSt = (ctx, t, o = {}) => { night(ctx, t, { floor: '#DCE5EA', mx: o.mx || 1700, my: 150 }); };
sc(L8, (ctx, t, lt) => { c2_nightSt(ctx, t); for (let i = 0; i < 7; i++) house(ctx, 40 + i * 300, 860, 1.05, { col: shadeHex(brick[i % 5], -0.35), roof: C.nightL, lit: 1, smoke: i % 2 === 0 }); weather(ctx, t, 'snow', 70); big(ctx, 'MARCH 1770', 960, 300, 170, ghost(t, c2A(L8, 'march'), 0.55)); tag(ctx, 'FREEZING', 960, 480, pop(t, c2A(L8, 'freezing')), { px: 56, col: C.royL }); chip(ctx, 'BOSTON', pop(t, c2A(L8, 'night')), { col: C.royD }); });
fx('pop', c2A(L8, 'march'), { gain: 0.3 });
sc([L8, 'crowd'], (ctx, t, lt) => { c2_nightSt(ctx, t, { mx: 300 }); c2_custom(ctx, 960, 820, 0.95, { night: 1, sign: false }); const a = c2A(L8, 'lone'); unit(ctx, 'redc', 960, 870, 1.1, 'stand'); crowd(ctx, ['colonist', 'militia', 'sooty', 'colonist2', 'militia2', 'woman2'], -40, 640, 1080, { n: 4, rows: 2, s: 1.15, arms: ['shake', 'fwd', 'hip'], mouth: 'shout', dir: 1 }, t); crowd(ctx, ['militia3', 'colonist', 'militia', 'colonist2', 'sooty', 'woman'], 1280, 1960, 1080, { n: 4, rows: 2, s: 1.15, arms: ['shake', 'fwd', 'hip'], mouth: 'shout', dir: -1 }, t); weather(ctx, t, 'snow', 50); tag(ctx, 'ONE SENTRY', 960, 160, pop(t, a), { px: 56 }); arrow(ctx, 960, 230, 960, 470, win(t, a, a + 0.4), { bend: 0, col: C.gold }); });
fx('pop', c2A(L8, 'lone'), { gain: 0.25 });
sc([L8, 'sentry'], (ctx, t, lt) => { c2_nightSt(ctx, t); c2_custom(ctx, 1150, 960, 1.35, { night: 1, sign: false }); const a = c2A(L8, 'customs'); g(ctx, 1150, 560, pop(t, a), (c) => { S(c, box(-330, -50, 660, 100, 8), C.gold, { lw: 6 }); txt(c, 'CUSTOM HOUSE', 0, 4, 66, { f: F.slab, c: C.redD }); }); c2_box(ctx, 470, 1060, 1.5); man(ctx, 'redcoat', 470, 1110, 1.6, { armR: [0.25, 2.75], held: hMusket, brows: 'worry', mouth: 'flat', sweat: 1 }, t); weather(ctx, t, 'snow', 60); });
fx('ding', c2A(L8, 'customs'), { gain: 0.2 });

const L9 = 'It starts';
sc(L9, (ctx, t, lt) => { ctx.fillStyle = C.nightD; ctx.fillRect(-60, -60, VW + 120, VH + 120); rings(ctx, 1300, 420, ['#22324A', '#2B3D58', '#354A68'], 260, 220); bust(ctx, 'redcoat', 1330, 1530, 3.4, { dir: -1, brows: 'worry', mouth: 'o', sweat: 1 }, t); const a = c2A(L9, 'insults'); const B = [['!@#%', 330, 200], ['$#!!', 660, 400], ['&%@!', 300, 600], ['#!*?', 680, 790]]; B.forEach(([s0, x, y], i) => bubble(ctx, s0, x, y, 1100, 420, i ? pop(t, at(L9) + i * 0.35) : 1, { px: 70, col: [C.white, C.goldL, C.redL, C.white][i] })); tag(ctx, 'INSULTS', 400, 980, pop(t, a), { px: 54 }); weather(ctx, t, 'snow', 40); });
fx('buzz', c2A(L9, 'insults'), { gain: 0.25 });
sc([L9, 'then'], (ctx, t, lt) => { c2_nightSt(ctx, t); c2_custom(ctx, 1350, 880, 1.0, { night: 1 }); unit(ctx, 'redc', 1350, 950, 1.3, 'stand', { dir: -1 }); crowd(ctx, ['colonist', 'militia', 'sooty', 'militia2', 'colonist2'], -20, 640, 1080, { n: 4, rows: 2, s: 1.2, arms: ['up', 'cheer', 'fwd'], mouth: 'shout', dir: 1 }, t); const a = c2A(L9, 'snowballs'), b = c2A(L9, 'chunks'); for (let i = 0; i < 9; i++) { const st = a - 0.2 + i * 0.28, q = (t - st) / 0.9; if (q < 0 || q > 1) continue; const x = lerp(520, 1180 + hsh(i, 2) * 380, q), y = lerp(560, 420 + hsh(i, 3) * 300, q) - Math.sin(q * Math.PI) * 260; if (t > b && i % 2) g(ctx, x, y, 1, (c) => S(c, [[-36, -20], [10, -40], [40, -6], [20, 34], [-30, 26]], '#CFE6F0', { lw: 5 }), t * 5 + i); else snowball(ctx, x, y, 30); } for (let i = 0; i < 6; i++) { const st = a + 0.5 + i * 0.4; if (t > st) for (let k = 0; k < 5; k++) { const q = clamp((t - st) * 3); flat(ctx, ell(1200 + hsh(i, 2) * 380 + Math.cos(k) * q * 50, 420 + hsh(i, 3) * 300 + Math.sin(k * 2) * q * 40, 9), C.white, 1 - clamp((t - st) * 1.5)); } } tag(ctx, 'SNOWBALLS', 640, 150, pop(t, a), { px: 54 }); tag(ctx, 'ICE!', 1700, 380, pop(t, b), { px: 64, col: C.royL }); weather(ctx, t, 'snow', 40); });
fx('swish', c2A(L9, 'snowballs'), { gain: 0.3 }); fx('thud', c2A(L9, 'chunks') + 0.3, { gain: 0.3 });

const L10 = 'More soldiers';
sc(L10, (ctx, t, lt) => { c2_nightSt(ctx, t, { mx: 300 }); c2_custom(ctx, 960, 760, 0.9, { night: 1 }); const u = eout(win(t, c2A(L10, 'more') - 0.1, c2A(L10, 'arrive') + 0.3)); army(ctx, 'redc', 1060 + (1 - u) * 900, 1070, { cols: 7, rows: 1, s: 1.4, pose: u < 1 ? 'march' : 'stand', dir: -1, gap: 92 }); unit(ctx, 'redc', 430, 1000, 1.2, 'stand', { dir: 1 }); weather(ctx, t, 'snow', 50); tag(ctx, 'MORE SOLDIERS', 960, 150, pop(t, c2A(L10, 'soldiers')), { px: 58 }); });
fx('boot', c2A(L10, 'more'), { gain: 0.3 });
sc([L10, 'shouts'], (ctx, t, lt) => { c2_nightSt(ctx, t); army(ctx, 'redc', 1200, 1060, { cols: 6, rows: 1, s: 1.3, pose: 'stand', dir: -1, gap: 100 }); crowd(ctx, ['colonist', 'militia', 'sooty', 'militia2'], 40, 640, 1070, { n: 4, rows: 1, s: 1.2, arms: ['hip', 'down'], mouth: 'o', dir: 1 }, t); const a = c2A(L10, 'fire'), b = c2A(L10, 'nobodys'); bubble(ctx, 'FIRE!', 440, 230, -60, 120, pop(t, a), { px: 110, col: C.goldL }); for (let i = 0; i < 9; i++) bigQ(ctx, 120 + i * 210, 560 + Math.sin(i * 2) * 40, 80, C.white, pop(t, b + i * 0.05)); big(ctx, 'WHO?', 1300, 260, 150, pop(t, c2A(L10, 'who')), { c: C.redD }); });
fx('buzz', c2A(L10, 'fire'), { gain: 0.3 }); fx('pop', c2A(L10, 'nobodys'), { gain: 0.25 });

const L11 = 'The soldiers fire';
sc(L11, (ctx, t, lt) => { night(ctx, t, { floor: '#C9D3D8', sky: '#25354A', mx: 1600, n: 20 }); army(ctx, 'redc', 560, 1075, { cols: 5, rows: 1, s: 1.9, pose: 'aim', gap: 104 }); volley(ctx, 460, 1250, 760, 5, t - c2A(L11, 'fire'), 1, 1.6); weather(ctx, t, 'snow', 40); }, { quiet: true });
sc([L11, 'five'], (ctx, t, lt) => { sombre(ctx, t, lt, [{ s: 'Five men die.', px: 110 }, { s: 'Boston, March 1770', px: 64, at: 0.7, f: F.sans }]); }, { quiet: true });

// ---------- The engraving ----------
const L12 = 'Within weeks';
sc([L12, 'an'], (ctx, t, lt) => { set(ctx, '#D9CBB0', '#8C6A50', { fy: 900 }); const a = c2A(L12, 'massacre'); c2_press(ctx, 650, 1020, 1.15, Math.sin(t * 3) * 0.35 - 0.1); man(ctx, 'worker', 1080, 1080, 1.6, { dir: -1, armL: 'fwd', armR: 'hold', mouth: 'smile' }, t); g(ctx, 1450, 560, ghost(t, a, 0.7), (c) => { S(c, box(-300, -330, 600, 660, 6), C.white, { lw: 7 }); txt(c, 'THE BOSTON', 0, -260, 58, { f: F.slab, c: C.ink }); txt(c, 'MASSACRE', 0, -190, 84, { f: F.slab, c: C.redD }); S(c, box(-240, -130, 480, 400, 4), '#E9E0CC', { lw: 4 }); for (let i = 0; i < 6; i++) unit(c, 'redc', -170 + i * 60, 190, 0.5, 'aim'); for (let i = 0; i < 4; i++) cloud(c, 100 + i * 40, 60 - i * 20, 0.2, C.greyL); }, Math.sin(t * 1.4) * 0.03); tag(ctx, 'ENGRAVING', 650, 150, pop(t, c2A(L12, 'engraving')), { px: 56 }); });
fx('press', c2A(L12, 'engraving'), { gain: 0.3 }); fx('stamp', c2A(L12, 'massacre'), { gain: 0.35 });
sc([L12, 'shows'], (ctx, t, lt) => { set(ctx, '#7C5C64', null, { rays: '#8A6870' }); frame(ctx, 960, 540, 1300, 700, (c) => { c.fillStyle = '#C9D8DC'; c.fillRect(-700, -400, 1400, 800); flat(c, box(-700, 140, 1400, 300), '#B9A98C'); for (let i = 0; i < 5; i++) house(c, -620 + i * 300, 140, 0.8, { smoke: false, col: brick[i] }); const a = c2A(L12, 'firing'); for (let i = 0; i < 7; i++) unit(c, 'redc', -540 + i * 110, 330, 0.95, t > a ? 'aim' : 'stand'); man(c, 'redcoat2', -600, 340, 0.85, { armR: 'up', held: hSword, mouth: 'shout' }, t); if (t > a) volley(c, -480, 140, 160, 7, t - a, 1, 0.85); }); tag(ctx, 'CALMLY', 420, 1000, pop(t, c2A(L12, 'calmly')), { px: 56 }); tag(ctx, 'ON COMMAND', 1420, 1000, pop(t, c2A(L12, 'command')), { px: 56 }); });
fx('pop', c2A(L12, 'calmly'), { gain: 0.25 }); fx('pop', c2A(L12, 'command'), { gain: 0.25 });
const L13 = "It wasn't";
sc(L13, (ctx, t, lt) => { set(ctx, '#5E5A6C', null, { rays: '#6A6678' }); frame(ctx, 960, 540, 1100, 600, (c) => { c.fillStyle = '#C9D8DC'; c.fillRect(-700, -400, 1400, 800); flat(c, box(-700, 120, 1400, 300), '#B9A98C'); for (let i = 0; i < 6; i++) unit(c, 'redc', -470 + i * 100, 290, 0.85, 'aim'); }, { rot: -0.05 }); stamp(ctx, 'NOT QUITE', 960, 560, pop(t, c2A(L13, 'quite'), 0.35), { px: 140, rot: -0.14 }); });
fx('stamp', c2A(L13, 'quite'), { gain: 0.4 });
sc([L13, 'picture'], (ctx, t, lt, s) => { const a = c2A(L13, 'spreads'); mapShot(ctx, lt, s, 'colonies', { lon: -75.5, lat: 39.5, z: 70 }, { fill: colFill(13) }, (cam) => { const P = [PL.boston, PL.newyork, PL.philadelphia, [-72.7, 41.8], [-76.6, 39.3], [-77.4, 37.5], [-79.9, 32.8], [-71.4, 41.8], [-72.2, 43.2], [-74.7, 40.2], [-78.6, 35.8], [-81.1, 32.1], [-73.8, 42.6]]; P.forEach((p, i) => { const [X, Y] = proj(cam, p[0], p[1]), q = pop(t, a - 0.3 + i * 0.12); if (q > 0) g(ctx, X, Y, q * 0.9, (c) => { S(c, box(-46, -60, 92, 120, 4), C.white, { lw: 4 }); flat(c, box(-36, -48, 72, 22), C.redD); for (let k = 0; k < 4; k++) flat(c, box(-36, -14 + k * 16, 72, 6), C.grey); }, Math.sin(i * 3) * 0.15); }); }); big(ctx, 'EVERYWHERE', 960, 170, 140, pop(t, c2A(L13, 'everywhere'))); });
fx('paper', c2A(L13, 'spreads'), { gain: 0.3 });

// ---------- John Adams defends ----------
const L14 = "And here's";
sc([L14, 'twist'], (ctx, t, lt) => { set(ctx, '#C9B38E', '#7A5A40', { panel: '#B49B76', fy: 860 }); const a = c2A(L14, 'court'); desk(ctx, 1480, 700, 640, { h: 360, col: C.brown, col2: '#5E4330' }); for (let i = 0; i < 4; i++) man(ctx, i % 2 ? 'redcoat2' : 'redcoat', 1290 + i * 130, 920, 1.05, { legs: false, noShadow: true, dir: -1, brows: 'worry', mouth: 'flat' }, t); S(ctx, box(1140, 700, 680, 40, 6), C.brownL, { lw: 5 }); for (let i = 0; i < 8; i++) L(ctx, [[1170 + i * 88, 740], [1170 + i * 88, 900]], 12, C.brown); man(ctx, 'adams', 620, 1110, 1.9, { armR: 'point', armL: 'hip', mouth: 'talk' }, t); tag(ctx, 'THE DEFENCE', 620, 150, pop(t, c2A(L14, 'defends')), { px: 54 }); g(ctx, 1480, 300, pop(t, a), (c) => { S(c, box(-130, -60, 260, 120, 8), C.paper, { lw: 5 }); txt(c, 'COURT', 0, 4, 64, { f: F.slab }); }); });
fx('pop', c2A(L14, 'defends'), { gain: 0.25 }); fx('click', c2A(L14, 'court'), { gain: 0.3 });
sc([L14, 'patriot'], (ctx, t, lt) => { set(ctx, '#BFD0DE', null, { rays: '#CDDBE6' }); bust(ctx, 'adams', 820, 1560, 3.5, { armR: 'chest', mouth: 'smile', brows: 'up' }, t); libertyTree(ctx, 1500, 1120, 0.95); tag(ctx, 'PATRIOT', 1400, 200, pop(t, c2A(L14, 'patriot')), { px: 60, col: C.royL }); g(ctx, 1420, 840, pop(t, c2A(L14, 'john')), (c) => { S(c, box(-280, -60, 560, 120, 10), C.paper, { lw: 6 }); txt(c, 'JOHN ADAMS', 0, 4, 76, { f: F.slab, c: C.ink }); }); });
fx('sparkle', c2A(L14, 'patriot'), { gain: 0.3 }); fx('pop', c2A(L14, 'john'), { gain: 0.25 });
const L15 = 'He believes';
sc(L15, (ctx, t, lt) => { set(ctx, '#E1D2B6', null, { rays: '#EADFC8' }); const a = c2A(L15, 'redcoats'), tl = Math.sin(t * 2) * 0.03; c2_scales(ctx, 960, 1060, 1.5, tl, (c) => man(c, 'colonist', 0, 0, 0.7, { armR: 'wave', mouth: 'smile' }, t), (c) => { man(c, 'redcoat', 0, 0, 0.7 * ghost(t, a - 0.2, 0.6), { dir: -1, armL: 'wave', mouth: 'o', brows: 'up' }, t); }); tag(ctx, 'FAIR TRIAL', 960, 150, pop(t, c2A(L15, 'fair')), { px: 62 }); tag(ctx, 'EVEN REDCOATS', 1500, 980, pop(t, a), { px: 50, col: C.redL }); tag(ctx, 'EVERYONE', 420, 980, pop(t, c2A(L15, 'everyone')), { px: 50 }); });
fx('ding', c2A(L15, 'fair'), { gain: 0.25 }); fx('pop', c2A(L15, 'redcoats'), { gain: 0.25 });
const L16 = 'Six soldiers';
sc(L16, (ctx, t, lt) => { set(ctx, '#CBD6C3', '#8E9E7E', { fy: 860 }); const a = c2A(L16, 'cleared'), b = c2A(L16, 'two'); for (let i = 0; i < 8; i++) { const ok = i < 6, x = 160 + i * 228; unit(ctx, 'redc', x, 1010, 1.35, ok && t > a ? 'cheer' : 'stand', { ph: i * 0.3 }); if (ok) tick(ctx, x, 620, 56, pop(t, a - 0.3 + i * 0.1)); else if (t > b) S(ctx, ell(x, 830, 100, 250), null, { lw: 10, line: C.red }); } counter(ctx, 640, 230, 6, 'CLEARED', 170, pop(t, c2A(L16, 'six')), { c: C.greenD }); counter(ctx, 1620, 230, 2, 'CONVICTED', 170, pop(t, b), { c: C.redD }); });
fx('success', c2A(L16, 'cleared'), { gain: 0.3 }); fx('error', c2A(L16, 'two'), { gain: 0.25 });
sc([L16, 'manslaughter'], (ctx, t, lt) => { set(ctx, '#E4CFC0', null, { rays: '#ECDBCF' }); sheet(ctx, 560, 560, 620, 760, { head: 'VERDICT', px: 70, red: 'MANSLAUGHTER', rp: pop(t, c2A(L16, 'manslaughter'), 0.35), rpx: 60 }); c2_thumb(ctx, 1380, 640, 1.45, pop(t, c2A(L16, 'thumb'))); tag(ctx, 'BRANDED', 1380, 150, pop(t, c2A(L16, 'branded')), { px: 58 }); });
fx('stamp', c2A(L16, 'manslaughter'), { gain: 0.35 }); fx('press', c2A(L16, 'thumb'), { gain: 0.3 });
const L17 = 'Adams loses';
sc(L17, (ctx, t, lt) => { set(ctx, '#D8CCE0', '#8C6A50', { fy: 860 }); const a = c2A(L17, 'clients'), b = c2A(L17, 'hell'); for (let i = 0; i < 3; i++) chair(ctx, 1000 + i * 260, 990, 1.3, { dir: -1 }); man(ctx, 'adams', 420, 1110, 1.85, { armR: t > b ? 'shrug' : 'out', armL: t > b ? 'shrug' : 'hip', mouth: t > b ? 'smile' : 'o', brows: t > b ? null : 'worry' }, t); for (let i = 0; i < 2; i++) man(ctx, i ? 'merchant' : 'colonist2', 1500 + (t - a) * 260 + i * 200, 1070, 1.3, { walk: 1, brows: 'angry', mouth: 'flat' }, t); tag(ctx, 'NO CLIENTS', 1250, 160, pop(t, a), { px: 58 }); bubble(ctx, "I'LL BE FINE", 660, 220, 520, 330, pop(t, b), { px: 50 }); });
fx('error', c2A(L17, 'clients'), { gain: 0.2 });
sc([L17, 'becomes'], (ctx, t, lt) => { set(ctx, '#2F5584', null, { rays: '#3D6A9A' }); confetti(ctx, t, 50); man(ctx, 'adams', 960, 1120, 2.0, { armR: 'cheer', armL: 'cheer', mouth: 'open', hop: 1 }, t); g(ctx, 960, 760, pop(t, c2A(L17, 'president')), (c) => { S(c, 'M-200 -160 L-130 -200 L210 180 L140 220Z', C.gold, { lw: 5 }); }); big(ctx, 'PRESIDENT', 960, 170, 150, pop(t, c2A(L17, 'president')), { c: C.royD }); tag(ctx, 'ONE DAY', 1520, 420, pop(t, c2A(L17, 'day')), { px: 54 }); });
fx('success', c2A(L17, 'president'), { gain: 0.35 });

// ---------- London backs down ----------
const L18 = 'And in London';
sc(L18, (ctx, t, lt) => { set(ctx, '#D9C3D0', '#8C6A50', { panel: '#C4A9B8', fy: 870 }); const a = c2A(L18, 'backs'), u = eio(win(t, a, a + 1.2)); man(ctx, 'north', 1150 - u * 500, 1110, 1.9, { dir: 1, armR: 'shrug', armL: 'shrug', mouth: 'o', brows: 'worry', sweat: 1, walk: u > 0 && u < 1 ? 1 : 0 }, t); arrow(ctx, 1500, 990, 500, 990, u, { bend: -0.08, col: C.red, w: 18 }); chip(ctx, 'LONDON', pop(t, c2A(L18, 'london')), { col: C.red }); big(ctx, 'BACKS DOWN', 1380, 200, 110, pop(t, a), { c: C.redD }); tag(ctx, 'AGAIN', 1560, 380, pop(t, c2A(L18, 'again')), { px: 54 }); });
fx('whoosh', c2A(L18, 'backs'), { gain: 0.3 });
const L19 = 'All the new';
sc(L19, (ctx, t, lt) => { set(ctx, '#E4D3B2', null, { rays: '#EEE1C6' }); S(ctx, box(560, 90, 800, 920, 8), C.white, { lw: 7 }); txt(ctx, 'NEW TAXES', 960, 170, 70, { f: F.slab }); const a = c2A(L19, 'cancelled'), b = c2A(L19, 'except'); ['glass', 'paint', 'paper', 'tea'].forEach((k, i) => { const y = 330 + i * 190; c2_icon(ctx, k, 720, y, 0.7); txt(ctx, k.toUpperCase(), 1040, y, 70, { f: F.slab, c: C.ink }); if (i < 3) { const q = win(t, a + i * 0.25, a + i * 0.25 + 0.3); if (q > 0) { ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(620, y); ctx.lineTo(620 + q * 680, y); ctx.stroke(); ctx.restore(); } } else if (t > b) { S(ctx, ell(900, y, 330 + Math.sin(t * 6) * 6, 96), null, { lw: 12, line: C.gold }); } }); tag(ctx, 'CANCELLED', 280, 520, pop(t, a), { px: 52, col: C.redL }); tag(ctx, 'EXCEPT ONE', 1640, 900, pop(t, b), { px: 52, col: C.goldL }); });
fx('erase', c2A(L19, 'cancelled'), { gain: 0.3 }); fx('ding', c2A(L19, 'except'), { gain: 0.3 });
const L20 = 'Tea. Kept';
sc(L20, (ctx, t, lt) => { set(ctx, '#B83A2E', null, { rays: '#C84B3C' }); teacup(ctx, 960, 960, 3.0 * ghost(t, c2A(L20, 'tea'), 0.8)); crown(ctx, 960 + Math.sin(t * 2) * 10, 500, 0.9 * pop(t, c2A(L20, 'tea') + 0.2), { rot: Math.sin(t * 2.5) * 0.08 }); big(ctx, 'TEA', 960, 200, 170, pop(t, c2A(L20, 'tea')), { c: C.redD }); tag(ctx, 'ON PURPOSE', 1560, 700, pop(t, c2A(L20, 'purpose')), { px: 54 }); });
fx('impact', c2A(L20, 'tea'), { gain: 0.35 });
sc([L20, 'prove'], (ctx, t, lt) => { set(ctx, '#D9C3D0', '#8C6A50', { hang: C.red, fy: 880 }); man(ctx, 'george', 820, 1110, 2.0, { armR: 'up', armL: 'hip', mouth: 'smile', brows: 'up', hop: 0.6 }, t); bubble(ctx, 'BECAUSE|WE CAN.', 1380, 330, 1040, 330, pop(t, c2A(L20, 'parliament')), { px: 72 }); tag(ctx, 'PARLIAMENT', 1380, 680, pop(t, c2A(L20, 'parliament') + 0.2), { px: 52, col: C.redL }); });
fx('pop', c2A(L20, 'parliament'), { gain: 0.3 });

// ---------- East India Company ----------
const L21 = 'Now, meet';
sc(L21, (ctx, t, lt) => { day(ctx, t, { sky: '#D9D2BE', floor: '#B9A98C', fy: 900, n: 2 }); palace(ctx, 960, 920, 1.0, { col: '#E6D3A8' }); c2_eicFlag(ctx, 950, 470, 0.9); g(ctx, 960, 760, pop(t, c2A(L21, 'east')), (c) => { S(c, box(-520, -70, 1040, 140, 10), C.gold, { lw: 7 }); txt(c, 'EAST INDIA COMPANY', 0, 6, 80, { f: F.slab, c: C.redD, max: 980 }); }); for (let i = 0; i < 2; i++) man(ctx, 'merchant', 180 + i * 1560, 1080, 1.3, { dir: i ? -1 : 1, armR: 'wave', mouth: 'smile' }, t); });
fx('bell', c2A(L21, 'meet'), { gain: 0.25 });
const L22 = "It's a giant";
sc(L22, (ctx, t, lt) => { day(ctx, t, { sky: '#BFD9DE', n: 3 }); sea(ctx, 600, t, { col: C.teal }); for (let i = 0; i < 6; i++) { const r = i < 3 ? 0 : 1, k = r ? i - 3 : i; ship(ctx, (r ? 360 + k * 780 : 200 + k * 760) + lt * (r ? 50 : 30), r ? 1050 : 760, r ? 1.15 : 0.6, { flag: 'brit' }); } big(ctx, 'GIANT', 960, 200, 170, pop(t, c2A(L22, 'giant'))); tag(ctx, 'BRITISH TRADING COMPANY', 960, 360, pop(t, c2A(L22, 'trading')), { px: 48 }); });
fx('bell', c2A(L22, 'giant'), { gain: 0.25 });
sc([L22, 'and', 0], (ctx, t, lt) => { set(ctx, '#D8CBB3', '#8C6A50', { fy: 900 }); const a = c2A(L22, 'trouble'); book(ctx, 1150, 560, 1.15, [{ s: 'PROFITS', f: F.slab, px: 56 }], [{ s: ' ' }]); const u = win(t, a - 0.3, a + 1.0); ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 16; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); const P0 = [[1290, 340], [1360, 400], [1420, 380], [1480, 520], [1540, 500], [1600, 720]]; const n = u * (P0.length - 1); for (let i = 0; i <= Math.floor(n); i++) ctx.lineTo(...P0[i]); const f = n - Math.floor(n); if (f > 0 && Math.floor(n) + 1 < P0.length) ctx.lineTo(lerp(P0[Math.floor(n)][0], P0[Math.floor(n) + 1][0], f), lerp(P0[Math.floor(n)][1], P0[Math.floor(n) + 1][1], f)); ctx.stroke(); ctx.restore(); for (let i = 0; i < 5; i++) flat(ctx, box(820, 380 + i * 66, 230, 8), C.grey); man(ctx, 'merchant', 380, 1110, 1.9, { armR: 'head', armL: 'hip', mouth: 'o', brows: 'worry', sweat: 1 }, t); tag(ctx, 'IN TROUBLE', 1150, 980, pop(t, a), { px: 58, col: C.redL }); });
fx('error', c2A(L22, 'trouble'), { gain: 0.3 });
sc([L22, 'stuffed'], (ctx, t, lt) => { day(ctx, t, { sky: '#CFC6B0', floor: '#A9967A', fy: 960, n: 2 }); c2_warehouse(ctx, 960, 1060, 1.15, clamp(0.4 + win(t, c2A(L22, 'stuffed') - 0.5, c2A(L22, 'stuffed') + 0.6) * 0.6)); stamp(ctx, "NOBODY'S BUYING", 960, 560, pop(t, c2A(L22, 'nobodys'), 0.35), { px: 100, rot: -0.1 }); });
fx('thud', c2A(L22, 'stuffed'), { gain: 0.3 }); fx('stamp', c2A(L22, 'nobodys'), { gain: 0.35 });

const L23 = 'So in 1773';
sc(L23, (ctx, t, lt) => { set(ctx, '#C9B3C2', '#5E4330', { panel: '#B69CB0', fy: 880 }); crowd(ctx, ['minister', 'north', 'taxman', 'merchant', 'noble2', 'minister'], 80, 1840, 1080, { n: 6, rows: 2, s: 1.25, arms: ['up', 'cheer', 'up', 'hip'], mouth: 'open' }, t); big(ctx, '1773', 960, 240, 220, pop(t, c2A(L23, '1773'))); tag(ctx, 'PARLIAMENT', 960, 430, pop(t, c2A(L23, 'parliament')), { px: 56, col: C.redL }); });
fx('pop', c2A(L23, '1773'), { gain: 0.3 });
sc([L23, 'passes'], (ctx, t, lt) => { set(ctx, '#E4D3B2', null, { rays: '#EEE1C6' }); stamped(ctx, 960, 560, 860, 860, { head: 'THE TEA ACT', px: 76 }); teaChest(ctx, 960, 760, 1.2); stamp(ctx, 'PASSED', 1400, 820, pop(t, c2A(L23, 'act'), 0.35), { px: 110 }); });
fx('stamp', c2A(L23, 'act'), { gain: 0.4 });
const L24 = 'The company can';
sc(L24, (ctx, t, lt, s) => { const a = c2A(L24, 'ship'); mapShot(ctx, lt, s, 'ocean', { lon: -40, lat: 44, z: 14.5 }, { fill: Object.assign({ gbr: C.red }, colFill(13)), dots: [[...PL.london, 'London', 'down']] }, (cam) => { const h = mapRoute(ctx, cam, [PL.london, [-30, 47], PL.boston], eio(win(t, a, c2A(L24, 'america') + 0.3))); g(ctx, h[0], h[1], 0.3, (c) => ship(c, 0, 40, 1, { flag: 'brit', dir: -1 })); }); big(ctx, 'STRAIGHT TO AMERICA', 960, 170, 110, pop(t, c2A(L24, 'straight'))); });
fx('whoosh', c2A(L24, 'ship'), { gain: 0.3 });
sc([L24, 'skip'], (ctx, t, lt) => { set(ctx, '#C7D6C9', '#8E9E7E', { fy: 900 }); const a = c2A(L24, 'skip'); teaChest(ctx, 220, 1000, 1.3); man(ctx, 'colonist', 1740, 1110, 1.6, { dir: -1, armL: 'fwd', mouth: 'smile' }, t); for (let i = 0; i < 3; i++) { const x = 600 + i * 340; man(ctx, ['merchant', 'colonist2', 'taxman'][i], x, 1060, 1.2, { armR: 'fwd', mouth: 'o', brows: 'worry' }, t); cross(ctx, x, 830, 120, win(t, a + 0.3 + i * 0.15, a + 0.6 + i * 0.15)); } arrow(ctx, 300, 760, 1640, 640, win(t, a - 0.2, a + 0.6), { bend: 0.25, col: C.gold, w: 20 }); tag(ctx, 'SKIP THE MIDDLEMEN', 960, 150, pop(t, a), { px: 56 }); });
fx('whoosh', c2A(L24, 'skip'), { gain: 0.3 });

const L25 = 'Which makes';
sc([L25, 'cheaper'], (ctx, t, lt) => { set(ctx, '#E6D7A8', null, { rays: '#EFE3BC' }); const a = c2A(L25, 'cheaper'), b = c2A(L25, 'tax'); teaChest(ctx, 620, 1000, 2.2); const v = lerp(9, 4, eout(win(t, a, a + 0.8))) + (t > b ? 1 : 0); c2_price(ctx, 1300, 560, 1.6, String(Math.round(v)) + 's', { col: C.goldL }); taxStamp(ctx, 1420, 700, 60, pop(t, b)); arrow(ctx, 1600, 380, 1600, 720, win(t, a, a + 0.5), { bend: 0, col: C.greenD }); big(ctx, 'CHEAPER', 620, 200, 150, pop(t, a), { c: C.greenD }); tag(ctx, 'EVEN WITH THE TAX', 1300, 980, pop(t, b), { px: 50 }); });
fx('coin', c2A(L25, 'cheaper'), { gain: 0.3 }); fx('stamp', c2A(L25, 'tax'), { gain: 0.25 });
sc([L25, 'smuggled'], (ctx, t, lt) => { night(ctx, t, { floor: null, mx: 1600, n: 30 }); sea(ctx, 700, t, { col: '#24425A' }); g(ctx, 900, 840 + Math.sin(t * 1.4) * 8, 1.35, (c) => { teaChest(c, -120, -40, 1.0, { label: 'DUTCH' }); man(c, 'sailor', 170, 170, 1.15, { legs: false, noShadow: true, armR: 'fwd', mouth: 'smile', eyes: 'shut' }, t); S(c, 'M-360 -60 L360 -60 Q330 40 260 60 L-260 60 Q-330 40 -360 -60Z', '#5E4330', { lw: 6 }); }); sea(ctx, 900, t, { col: '#24425A' }); big(ctx, 'SMUGGLED', 960, 200, 150, pop(t, c2A(L25, 'smuggled'))); tag(ctx, 'DUTCH TEA', 520, 420, pop(t, c2A(L25, 'dutch')), { px: 54, col: C.goldL }); bubble(ctx, 'shh', 1300, 520, 1140, 600, pop(t, c2A(L25, 'smuggled') + 0.4), { px: 54 }); });
fx('swish', c2A(L25, 'smuggled'), { gain: 0.25 });
sc([L25, 'lots'], (ctx, t, lt) => { set(ctx, '#E7CBA0', '#A98A66', { fy: 880 }); const W5 = ['colonist', 'woman', 'colonist2', 'lady2', 'militia2']; W5.forEach((w, i) => { const x = 230 + i * 365; man(ctx, w, x, 1070, 1.4, { armR: 'hold', mouth: 'smile', eyes: Math.sin(t * 2 + i) > 0.5 ? 'shut' : null }, t); teacup(ctx, x + 70, 690 - Math.max(0, Math.sin(t * 2 + i)) * 20, 0.35, { steam: true }); }); tag(ctx, 'LOTS OF COLONISTS', 960, 150, pop(t, c2A(L25, 'lots')), { px: 58 }); tag(ctx, 'DRINK IT', 960, 300, pop(t, c2A(L25, 'drink')), { px: 50, col: C.goldL }); });
fx('pop', c2A(L25, 'lots'), { gain: 0.25 });

// ---------- the problem ----------
const L26 = "And that's the";
sc(L26, (ctx, t, lt) => { set(ctx, '#3B3346', null, { rays: '#463D52' }); teacup(ctx, 960, 900, 2.6, { band: C.red }); big(ctx, 'THE PROBLEM', 960, 210, 150, pop(t, c2A(L26, 'problem')), { c: C.redD }); tag(ctx, 'IF YOU BUY IT', 960, 1000, pop(t, c2A('Because if', 'buy')), { px: 52 }); });
fx('thud', c2A(L26, 'problem'), { gain: 0.35 });
const L27 = 'Because if';
sc([L27, 'youre'], (ctx, t, lt) => { set(ctx, '#D9C3D0', '#8C6A50', { fy: 900 }); const a = c2A(L27, 'paying'); g(ctx, 1250, 880, 1.2, (c) => { S(c, box(-220, -300, 440, 300, 14), C.red, { lw: 7 }); S(c, box(-80, -312, 160, 20, 6), C.dark, { lw: 0 }); crown(c, 0, -330, 0.5); txt(c, 'TAX', 0, -140, 110, { f: F.slab, c: C.paper }); }); man(ctx, 'colonist', 560, 1110, 1.9, { armR: 'fwd', mouth: 'flat', brows: 'worry' }, t); for (let i = 0; i < 4; i++) { const q = (t - a - i * 0.35) / 0.6; if (q > 0 && q < 1) coin(ctx, lerp(900, 1250, q), lerp(560, 520, q) - Math.sin(q * Math.PI) * 160, 40, { rot: q * 6 }); } tag(ctx, "YOU'RE PAYING THE TAX", 960, 150, pop(t, c2A(L27, 'tax')), { px: 56 }); });
fx('coin', c2A(L27, 'paying'), { gain: 0.3 }); fx('coin', c2A(L27, 'paying') + 0.7, { gain: 0.25 });
sc([L27, 'agreeing'], (ctx, t, lt) => { set(ctx, '#C9D4C6', '#7A6A55', { fy: 880 }); sheet(ctx, 1220, 540, 760, 640, { head: 'LONDON CAN', px: 70, lines: 0 }); txt(ctx, 'TAX YOU', 1220, 420, 96, { f: F.slab, c: C.redD }); for (let i = 0; i < 3; i++) flat(ctx, box(900, 510 + i * 40, 600 - i * 80, 8), C.grey); const a = c2A(L27, 'london'); txt(ctx, 'J. Colonist', 1220, 760, 80 * clamp((t - a) * 1.2), { f: F.script, c: C.ink }); man(ctx, 'colonist', 560, 1110, 1.9, { armR: 'fwd', held: hQuill, mouth: 'flat', eyes: 'shut' }, t); tag(ctx, 'QUIETLY', 420, 160, pop(t, c2A(L27, 'quietly')), { px: 52 }); });
fx('stroke', c2A(L27, 'london'), { gain: 0.3 });
const L28 = 'The cheap tea';
sc(L28, (ctx, t, lt) => { ctx.fillStyle = '#5D9AA6'; ctx.fillRect(-60, -60, VW + 120, VH + 120); for (let i = 0; i < 4; i++) flat(ctx, box(-60, 160 + i * 240, VW + 120, 120), 'rgba(255,255,255,0.05)'); for (let i = 0; i < 12; i++) { const q = (t * 0.3 + hsh(i, 2)) % 1; S(ctx, ell(200 + hsh(i, 3) * 1500, 1100 - q * 1200, 8 + hsh(i, 4) * 12), 'rgba(255,255,255,0.4)', { lw: 0 }); } const b = c2A(L28, 'hook'); teacup(ctx, 870, 830, 1.25, { steam: false }); c2_hook(ctx, 1150, 360, 2.0); c2_fish(ctx, 450 + Math.sin(t * 1.5) * 50, 760, 1.7); tag(ctx, 'BAIT', 870, 990, pop(t, c2A(L28, 'bait')), { px: 70, col: C.goldL }); taxStamp(ctx, 1150, 470, 70, pop(t, c2A(L28, 'tax', 0))); tag(ctx, 'HOOK', 1560, 620, pop(t, b), { px: 70, col: C.redL }); arrow(ctx, 1440, 620, 1210, 640, win(t, b, b + 0.4), { bend: 0.1 }); }, { trans: 'up' });
fx('pop', c2A(L28, 'bait'), { gain: 0.25 }); fx('impact', c2A(L28, 'hook'), { gain: 0.3 });

// ---------- ships turned away ----------
const L29 = 'In New York';
sc(L29, (ctx, t, lt, s) => { const a = c2A(L29, 'turned'), cam0 = { lon: -73.6, lat: 41.0, z: 150 }; mapShot(ctx, lt, s, cam0, { lon: -74.0, lat: 40.9, z: 165 }, { fill: colFill(13), dots: [[...PL.newyork, 'New York', 'up'], [...PL.philadelphia, 'Philadelphia', 'left']] }, (cam) => { for (const [p, sea0, k] of [[PL.newyork, [-71.2, 39.6], 0], [PL.philadelphia, [-72.8, 38.7], 1]]) { const u = win(t, c2A(L29, k ? 'philadelphia' : 'new') - 0.2, a); mapArrow(ctx, cam, sea0, [lerp(sea0[0], p[0], 0.82), lerp(sea0[1], p[1], 0.82)], eio(u), { bend: 0.1, col: C.red, w: 14 }); const v = win(t, a, a + 0.8); if (v > 0) { const q = [lerp(sea0[0], p[0], 0.82), lerp(sea0[1], p[1], 0.82)]; mapArrow(ctx, cam, q, [sea0[0] + 0.6, sea0[1] - 0.3], eio(v), { bend: -0.6, col: C.royD, w: 14 }); } } }); big(ctx, 'TURNED AWAY', 1300, 940, 120, pop(t, a), { c: C.redD }); });
fx('whoosh', c2A(L29, 'turned'), { gain: 0.3 }); fx('error', c2A(L29, 'away'), { gain: 0.2 });
const L30 = 'In Boston, three';
sc(L30, (ctx, t, lt) => { harbour(ctx, t, { wy: 640 }); for (let i = 0; i < 3; i++) ship(ctx, 360 + i * 600, 830, 0.95 * ghost(t, c2A(L30, 'three') + i * 0.12, 0.85), { flag: 'brit' }); S(ctx, box(-80, 930, VW + 160, 200), '#7A5A40', { lw: 6 }); for (let i = 0; i < 14; i++) teaChest(ctx, 100 + i * 140, 1010, 0.5); counter(ctx, 960, 250, 3, 'SHIPS', 170, pop(t, c2A(L30, 'three'))); tag(ctx, 'THE WHARF', 1600, 140, pop(t, c2A(L30, 'wharf')), { px: 50 }); });
fx('bell', c2A(L30, 'ships'), { gain: 0.25 });
sc([L30, 'governor'], (ctx, t, lt) => { harbour(ctx, t, { wy: 620 }); ship(ctx, 1450, 800, 0.9, { flag: 'brit' }); sea(ctx, 860, t); man(ctx, 'minister', 640, 1120, 2.05, { armR: 'chest', armL: 'chest', mouth: 'flat', brows: 'angry', mod: { hat: 'tricorne', hatc: C.dark } }, t); tag(ctx, 'THE GOVERNOR', 640, 140, pop(t, c2A(L30, 'governor')), { px: 54 }); bubble(ctx, 'NOBODY|LEAVES.', 1350, 300, 900, 350, pop(t, c2A(L30, 'wont')), { px: 66 }); });
fx('thud', c2A(L30, 'wont'), { gain: 0.3 });

// ---------- the night ----------
const L31 = 'Thousands of people';
sc(L31, (ctx, t, lt) => { day(ctx, t, { sky: '#C7B9A6', floor: '#B9A98C', fy: 900, n: 2, sx: 300 }); church(ctx, 900, 900, 1.6); for (let i = 0; i < 3; i++) S(ctx, box(950 + i * 106, 740, 50, 60, 4), C.goldL, { lw: 3 }); crowd(ctx, ['colonist', 'woman', 'militia', 'colonist2', 'woman2', 'merchant', 'sooty'], 60, 1860, 1080, { n: 7, rows: 2, s: 1.15, arms: ['cheer', 'talk', 'up'], mouth: 'talk' }, t); tag(ctx, 'THOUSANDS', 1500, 170, pop(t, c2A(L31, 'thousands')), { px: 60 }); tag(ctx, 'MEETING HOUSE', 480, 170, pop(t, c2A(L31, 'meeting')), { px: 50 }); });
fx('pop', c2A(L31, 'thousands'), { gain: 0.25 });
sc([L31, 'deadline'], (ctx, t, lt) => { set(ctx, '#2D4058', null, { rays: '#36506C' }); const a = c2A(L31, 'deadline'), u = win(t, a - 0.3, a + 1.4); clock(ctx, 760, 560, 340, 11, 50 + u * 10); big(ctx, 'DEADLINE', 1440, 380, 120, pop(t, a), { c: C.goldL, plate: C.nightD }); stamp(ctx, 'TIME UP', 1440, 680, pop(t, c2A(L31, 'out'), 0.35), { px: 100 }); });
fx('tock', c2A(L31, 'deadline'), { gain: 0.35 }); fx('stamp', c2A(L31, 'out'), { gain: 0.35 });
const L32 = 'Then comes';
sc(L32, (ctx, t, lt) => { c2_nightSt(ctx, t); church(ctx, 1300, 860, 1.4); const a = c2A(L32, 'signal'); man(ctx, 'sooty', 640, 1110, 1.9, { armR: t > a ? 'up' : 'hip', mouth: t > a ? 'shout' : 'flat', }, t); for (let i = 0; i < 3; i++) if (t > a) ringsOut(ctx, 900, 250, t + i * 0.2, C.goldL, 2, 260, 1.2); big(ctx, 'THE SIGNAL', 1350, 200, 120, pop(t, a), { c: C.goldL, plate: C.nightD }); });
fx('bell', c2A(L32, 'signal'), { gain: 0.35 });
sc([L32, 'heads'], (ctx, t, lt) => { harbour(ctx, t, { night: 1, wy: 640 }); ship(ctx, 1500, 780, 0.75, { flag: 'brit' }); S(ctx, box(-80, 860, VW + 160, 300), '#4A3A30', { lw: 6 }); for (let i = 0; i < 7; i++) { const x = -100 + ((lt * 190 + i * 230) % 1500); man(ctx, ['sooty', 'militia', 'sooty', 'militia2', 'sooty', 'colonist', 'sooty'][i], x, 1060 - (i % 2) * 40, 1.15, { walk: 1, mouth: 'flat' }, t); } tag(ctx, 'TO THE HARBOUR', 960, 150, pop(t, c2A(L32, 'harbour')), { px: 54 }); });
fx('boot', c2A(L32, 'heads'), { gain: 0.25 });
sc([L32, 'soot'], (ctx, t, lt) => { set(ctx, '#3F4F66', null, { rays: '#4A5B73' }); const b = c2A(L32, 'blankets'); bust(ctx, 'sooty', 900, 1560, 3.5, { mouth: 'smile', brows: 'up', armR: 'chest' }, t); c2_blanket(ctx, 900, 1560, 3.5, pop(t, b)); tag(ctx, 'SOOT', 1500, 300, pop(t, c2A(L32, 'soot')), { px: 66 }); tag(ctx, 'BLANKETS', 1500, 700, pop(t, b), { px: 62, col: C.plumL }); arrow(ctx, 1400, 340, 1150, 400, win(t, c2A(L32, 'faces'), c2A(L32, 'faces') + 0.4), { bend: 0.1 }); });
fx('pop', c2A(L32, 'soot'), { gain: 0.25 }); fx('swish', c2A(L32, 'blankets'), { gain: 0.3 });

const L33 = 'They work';
sc(L33, (ctx, t, lt) => { harbour(ctx, t, { night: 1, wy: 700 }); S(ctx, 'M-80 760 L2000 760 L2000 1180 L-80 1180Z', '#6E4A32', { lw: 6 }); for (let i = 0; i < 9; i++) flat(ctx, box(-80, 800 + i * 40, VW + 160, 4), 'rgba(18,26,44,0.2)'); for (let i = 0; i < 5; i++) { const x = 220 + i * 330; man(ctx, 'sooty', x, 1050, 1.25, { armR: 'up', armL: 'up', mouth: 'flat' }, t); } const ph = (t * 0.8) % 1; for (let i = 0; i < 4; i++) teaChest(ctx, lerp(220 + i * 330, 550 + i * 330, ph), 620 - Math.sin(ph * Math.PI) * 40, 0.6); const a = c2A(L33, 'three'); clock(ctx, 1690, 230, 120, 9 + win(t, a - 0.3, a + 1.6) * 3, (t * 600) % 60); tag(ctx, '3 HOURS', 1690, 420, pop(t, a), { px: 48 }); tag(ctx, 'CALM', 280, 180, pop(t, c2A(L33, 'calm')), { px: 60, col: C.royL }); tag(ctx, 'ORGANISED', 780, 180, pop(t, c2A(L33, 'organised')), { px: 60, col: C.greenL }); });
fx('tock', c2A(L33, 'three'), { gain: 0.3 }); fx('pop', c2A(L33, 'calm'), { gain: 0.2 }); fx('pop', c2A(L33, 'organised'), { gain: 0.2 });
sc([L33, 'even'], (ctx, t, lt) => { night(ctx, t, { floor: null, mx: 300 }); S(ctx, box(-80, 700, VW + 160, 500), '#8A6243', { lw: 6 }); for (let i = 0; i < 10; i++) flat(ctx, box(-80, 740 + i * 40, VW + 160, 4), 'rgba(18,26,44,0.2)'); L(ctx, [[1500, 700], [1500, -60]], 22, C.brown); const sw = Math.sin(t * 6) * 0.35; man(ctx, 'sooty', 820, 1100, 1.9, { armR: [0.9 + sw, 0.5], armL: [0.6 + sw, 0.9], mouth: 'smile', eyes: 'happy' }, t); g(ctx, 1080 + sw * 200, 1080, 1.7, (c) => { L(c, [[-60, -330], [-10, -40]], 14, C.brownL); S(c, 'M-90 -40 L70 -40 L110 40 L-130 40Z', C.straw, { lw: 5 }); }, sw * 0.3); for (let i = 0; i < 5; i++) sparkle(ctx, 1200 + i * 120, 980 + Math.sin(t * 3 + i) * 20, 30 * (0.5 + 0.5 * Math.sin(t * 4 + i)), C.goldL); big(ctx, 'THEY EVEN SWEEP', 960, 200, 120, pop(t, c2A(L33, 'sweep'))); });
fx('swish', c2A(L33, 'sweep'), { gain: 0.35 }); fx('sparkle', c2A(L33, 'decks'), { gain: 0.3 });

const L34 = '342';
sc(L34, (ctx, t, lt) => { set(ctx, '#2D4058', '#5E4330', { rays: '#36506C', fy: 920 }); const a = c2A(L34, '342'), b = c2A(L34, 'smashed'); for (let r = 0; r < 3; r++) for (let i = 0; i < 9 - r; i++) teaChest(ctx, 260 + i * 180 + r * 90, 1060 - r * 120, 0.85, { open: r === 0 && i === 4 && t > b }); if (t > b) burst(ctx, 980, 900, 130, eout(win(t, b, b + 0.25)) * (1 - win(t, b + 0.4, b + 0.8)), C.goldL); counter(ctx, 960, 300, lerp(0, 342, eout(win(t, a, a + 1.0))), 'CHESTS OF TEA', 230, 1, { c: C.goldL, plate: C.nightD, lc: C.paper }); tag(ctx, 'SMASHED OPEN', 1560, 560, pop(t, b), { px: 50 }); });
fx('count', c2A(L34, '342'), { gain: 0.35 }); fx('impact', c2A(L34, 'smashed'), { gain: 0.35 });
sc([L34, 'tipped'], (ctx, t, lt) => { harbour(ctx, t, { night: 1, wy: 560 }); const a = c2A(L34, 'tipped'); S(ctx, box(-80, 560, 1100, 60, 6), '#6E4A32', { lw: 6 }); for (let i = 0; i < 4; i++) man(ctx, 'sooty', 140 + i * 230, 600, 1.05, { armR: 'fwd', armL: 'fwd', mouth: 'smile' }, t); for (let i = 0; i < 6; i++) teaDrop(ctx, 920 + i * 80, 540 - (i % 3) * 60, 930, (t - a + 0.6 - i * 0.28) * 1.2, 1.2, i); S(ctx, 'M-80 620 L1020 620 L1000 1180 L-80 1180Z', '#5A3C28', { lw: 6 }); sea(ctx, 920, t, { col: '#24425A' }); big(ctx, 'INTO THE SEA', 1380, 220, 120, pop(t, c2A(L34, 'sea')), { c: C.goldL, plate: C.nightD }); });
fx('whoosh', c2A(L34, 'tipped'), { gain: 0.3 }); fx('thud', c2A(L34, 'tipped') + 0.9, { gain: 0.3 });

// ---------- Adams' diary + the king ----------
const L35 = 'John Adams writes';
sc(L35, (ctx, t, lt) => { set(ctx, '#3E3546', '#5E4330', { fy: 880 }); candle(ctx, 1300, 760, 1.5); man(ctx, 'adams', 760, 1130, 1.9, { legs: false, noShadow: true, armR: [0.8 + Math.sin(t * 8) * 0.12, 1.3], held: hQuill, mouth: 'smile', brows: 'up' }, t); desk(ctx, 960, 770, 1300, { h: 320 }); book(ctx, 1000, 710, 0.4, [], []); tag(ctx, 'HIS DIARY', 960, 160, pop(t, c2A(L35, 'diary')), { px: 56 }); });
fx('stroke', c2A(L35, 'writes'), { gain: 0.3 });
sc([L35, 'most'], (ctx, t, lt) => { set(ctx, '#C9B38E', null, { rays: '#D5C2A0' }); const a = c2A(L35, 'magnificent'); book(ctx, 960, 560, 1.9, [{ s: 'the most', y: -120, px: 64, a: win(t, c2A(L35, 'most') - 0.2, c2A(L35, 'most') + 0.3) }, { s: 'magnificent', y: 10, px: 70, a: win(t, a - 0.2, a + 0.4) }], [{ s: 'Movement', y: -120, px: 70, a: win(t, c2A(L35, 'movement') - 0.2, c2A(L35, 'movement') + 0.4) }, { s: 'of all.', y: 10, px: 64, a: win(t, c2A(L35, 'all') - 0.2, c2A(L35, 'all') + 0.3) }]); });
fx('stroke', c2A(L35, 'magnificent'), { gain: 0.3 });
const L36 = 'In London, King';
sc(L36, (ctx, t, lt) => { set(ctx, '#B83A2E', '#7A2A22', { rays: '#C84B3C', fy: 900 }); const a = c2A(L36, 'not'), u = win(t, a, a + 0.6); man(ctx, 'george', 960, 1120, 2.1, { armR: 'shake', armL: 'shake', mouth: t > a ? 'shout' : 'flat', brows: 'angry', hop: t > a ? 2 : 0, hat: t > a ? null : undefined }, t); if (t > a) { crown(ctx, 960 + u * 300, 160 - Math.sin(u * Math.PI) * 120 + u * 120, 0.55, { rot: u * 5 }); for (const d of [-1, 1]) for (let i = 0; i < 3; i++) { const q = (t * 1.5 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - q; cloud(ctx, 960 + d * (200 + q * 120), 300 - q * 160, 0.3 + q * 0.25, C.white); ctx.restore(); } } tag(ctx, 'DOES NOT AGREE', 1500, 820, pop(t, c2A(L36, 'agree')), { px: 56 }); chip(ctx, 'LONDON', pop(t, c2A(L36, 'london')), { col: C.redD }); });
fx('impact', c2A(L36, 'not'), { gain: 0.4 }); fx('boot', c2A(L36, 'agree') + 0.3, { gain: 0.3 });

kitExport({ timeOffset: 232 });
