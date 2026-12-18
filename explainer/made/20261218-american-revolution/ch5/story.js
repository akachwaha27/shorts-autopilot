PH = __PH__; DURATION = PH[PH.length - 1].e + 1.3;
// ===== ch5 Signing Your Own Death Warrant. props prefixed c5_
const c5_M = {}; const W5 = (l, w, n = 0) => { const k = l + '|' + w + '|' + n; return k in c5_M ? c5_M[k] : (c5_M[k] = at(l, w, n)); };
function c5_hall(ctx, t, o = {}) { set(ctx, o.wall || '#C9D5BF', '#8E6A48', { fy: 840 }); for (const x of [300, 960, 1620]) { S(ctx, `M${x - 120} 720 V300 Q${x} 170 ${x + 120} 300 V720Z`, C.white, { lw: 6 }); flat(ctx, `M${x - 98} 700 V306 Q${x} 196 ${x + 98} 306 V700Z`, o.glass || '#BFDCE4'); for (const u of [-33, 33]) flat(ctx, box(x + u - 4, 200, 8, 500), C.white); for (let k = 0; k < 5; k++) flat(ctx, box(x - 100, 350 + k * 76, 200, 8), C.white); } }
function c5_table(ctx, t, who, x0, x1, s, of, yT = 820, cloth = C.greenD) { who.forEach((w, i) => man(ctx, w, lerp(x0, x1, who.length > 1 ? i / (who.length - 1) : 0.5), yT + 205 * s, s, Object.assign({ legs: false, noShadow: true, mouth: 'talk', armR: i % 2 ? 'talk' : 'down', armL: 'talk', dir: i < who.length / 2 ? 1 : -1 }, of ? of(i, w) : {}), t + i * 0.4)); desk(ctx, 960, yT, 2200, { cloth, h: 300 }); }
const c5_cal = (ctx, x, y, s, head, body, o = {}) => g(ctx, x, y, s, (c) => { S(c, box(-180, -210, 360, 420, 14), C.white, { lw: 6 }); S(c, box(-180, -210, 360, 100, 14), o.col || C.red, { lw: 0 }); flat(c, box(-180, -130, 360, 20), o.col || C.red); for (const u of [-100, 100]) S(c, box(u - 10, -236, 20, 50, 8), C.greyD, { lw: 3 }); txt(c, head, 0, -158, 46, { c: C.white, max: 320 }); txt(c, body, 0, 50, o.px || 170, { f: F.slab, c: o.bc || C.ink, max: 320 }); }, o.rot || 0);
const c5_hCandle = (c) => g(c, 30, 0, 0.5, (k) => candle(k, 0, 0, 1), Math.PI / 2);
function c5_crumple(ctx, x, y, r, seed = 0) { S(ctx, (p) => { for (let i = 0; i < 10; i++) { const a = i * TAU / 10, rr = r * (0.75 + hsh(i, seed) * 0.35); i ? p.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : p.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } p.closePath(); }, C.white, { lw: 4 }); for (let i = 0; i < 3; i++) L(ctx, [[x - r * 0.5 + i * r * 0.3, y - r * 0.4], [x - r * 0.2 + i * r * 0.2, y + r * 0.3]], 3, C.greyL); }
function c5_scissors(ctx, x, y, s = 1, open = 0.3, rot = 0) { g(ctx, x, y, s, (c) => { for (const k of [-1, 1]) g(c, 0, 0, 1, (q) => { S(q, `M0 0 L240 ${-10 * k} L250 0 L0 ${14 * k}Z`, C.greyL, { lw: 4 }); S(q, ell(-90, 26 * k, 46, 32), C.red, { lw: 5 }); flat(q, ell(-90, 26 * k, 26, 16), C.paper); }, k * open); S(c, ell(0, 0, 10), C.greyD, { lw: 2 }); }, rot); }
function c5_boat(ctx, x, y, s = 1, n = 4, nat = 'cont') { g(ctx, x, y + Math.sin(NOW * 2 + x * 0.01) * 4 * s, s, (c) => { for (let i = 0; i < n; i++) unit(c, i % 2 ? 'mil' : nat, -150 + i * 100, -10, 0.55, 'stand', { ph: i }); S(c, 'M-230 -40 L230 -40 Q210 20 160 34 L-170 34 Q-220 20 -230 -40Z', '#6E4A32', { lw: 5 }); flat(c, box(-226, -40, 452, 10), '#8A5E40'); const a = Math.sin(NOW * 3 + x) * 0.4; for (const u of [-80, 80]) L(c, [[u, -30], [u + Math.cos(2.2 + a) * 160, -30 + Math.sin(2.2 + a) * 160 * -0.4 + 90]], 7, C.brownL); }, Math.sin(NOW * 1.6 + x) * 0.02); }
function c5_fog(ctx, t, x0, y, a = 1, n = 8) { for (let i = 0; i < n; i++) { const x = x0 + i * 280 + Math.sin(t * 0.4 + i) * 40; cloud(ctx, x, y + (i % 3) * 70, 1.4 + hsh(i, 3) * 0.6, '#DDE3E6', a); } }
function c5_boot(ctx, x, y, s = 1) { g(ctx, x, y, s, (c) => S(c, 'M-40 -160 H40 V-40 Q110 -40 120 0 H-40Z', C.dark, { lw: 5 })); }
function c5_blanket(ctx, x, y, s = 1) { g(ctx, x, y, s, (c) => { for (let i = 0; i < 3; i++) S(c, box(-130, -50 - i * 46, 260, 50, 14), [C.red, C.roy, C.buff][i], { lw: 5 }); }); }
function c5_purse(ctx, x, y, s = 1) { g(ctx, x, y, s, (c) => { S(c, 'M-110 0 Q-140 -130 -50 -160 L50 -160 Q140 -130 110 0Z', C.buff, { lw: 6 }); L(c, [[-56, -150], [56, -150]], 9, C.brown); txt(c, '$', 0, -70, 90, { f: F.slab, c: C.goldD }); }); }
function c5_trench(ctx, x, y, w) { S(ctx, `M${x - w / 2} ${y} Q${x - w / 2 + 60} ${y - 90} ${x - w / 2 + 160} ${y - 100} L${x + w / 2 - 160} ${y - 100} Q${x + w / 2 - 60} ${y - 90} ${x + w / 2} ${y}Z`, '#9C8A5E', { lw: 6 }); flat(ctx, box(x - w / 2 + 160, y - 80, w - 320, 40, 12), '#6E5E3E'); for (let i = 0; i < Math.floor(w / 60); i++) L(ctx, [[x - w / 2 + 80 + i * 60, y - 96], [x - w / 2 + 86 + i * 60, y - 140]], 9, C.brown); }
const c5_card = (ctx, col) => { ctx.fillStyle = col || '#2A3242'; ctx.fillRect(-60, -60, VW + 120, VH + 120); rings(ctx, 960, 540, ['#2E3747', '#333D4F', '#384356'], 300, 260); };

chapterOpen(5, 'Signing Your Own|Death Warrant', '1776', { art: (ctx, t, lt) => { man(ctx, 'jefferson', 300, 930, 1.0, { armR: 'hold', held: hQuill, mouth: 'smile' }, t); declaration(ctx, 1620, 760, 0.33, { hancock: 1 }); } });

// ---------------- the Declaration ----------------
sc('June 1776', (ctx, t, lt) => { // Congress asks...
  c5_hall(ctx, t);
  c5_table(ctx, t, ['adams', 'merchant', 'colonist2', 'hancock', 'franklin', 'jefferson', 'colonist'], 150, 1770, 1.4, (i, w) => (w === 'hancock' ? { armR: 'point', mouth: 'talk', brows: 'up', dir: 1 } : { mouth: 'talk' }), 860);
  chip(ctx, 'JUNE 1776', pop(t, W5('June 1776', 'june'), 0.4));
});
sc(['June 1776', 'small'], (ctx, t, lt) => { // a small committee
  set(ctx, '#E1D2B8', '#A57E58', { fy: 900 });
  const who = ['adams', 'franklin', 'jefferson', 'colonist', 'merchant'];
  who.forEach((w, i) => man(ctx, w, 260 + i * 350, 1100, 1.6, { armR: i === 2 ? 'chest' : 'talk', mouth: 'talk', dir: i < 2 ? 1 : -1, hop: 0 }, t + i));
  tag(ctx, 'A SMALL COMMITTEE', 960, 170, pop(t, W5('June 1776', 'committee')), { px: 62 });
});
sc(['June 1776', 'why'], (ctx, t, lt) => { // why the colonies are leaving
  set(ctx, '#BFD3DA', '#8E6A48', { fy: 860 });
  const lv = W5('June 1776', 'leaving');
  g(ctx, 1260, 860, 1, (c) => { S(c, box(-330, -300, 660, 300, 24), C.brown, { lw: 7 }); S(c, box(-80, -350, 160, 60, 20), null, { lw: 14, line: '#5C3E2A' }); for (const u of [-200, 200]) flat(c, box(u - 14, -300, 28, 300), '#5C3E2A'); txt(c, '13 COLONIES', 0, -150, 64, { f: F.slab, c: C.goldL }); }, Math.sin(t * 6) * 0.015 * (t > lv ? 1 : 0));
  sheet(ctx, 480, 520, 620, 720, { lines: 0 }); txt(ctx, "WHY WE'RE", 480, 250, 70, { f: F.slab }); txt(ctx, 'LEAVING', 480, 330, 70, { f: F.slab, c: C.redD });
  for (let i = 0; i < 6; i++) { const q = win(t, W5('June 1776', 'write') + i * 0.35, W5('June 1776', 'write') + i * 0.35 + 0.4); if (q > 0) flat(ctx, box(220, 400 + i * 60, 520 * q * (i === 5 ? 0.6 : 1), 8), C.grey); }
  tag(ctx, 'LEAVING', 1260, 400, pop(t, lv), { px: 56, col: C.goldL });
});
sc('The job', (ctx, t, lt) => { // the job lands on Jefferson
  set(ctx, '#E5D9BF', '#A57E58', { fy: 900 });
  const ld = W5('The job', 'lands'), u = win(t, at('The job'), ld);
  man(ctx, 'adams', 340, 1100, 1.7, { armR: 'point', mouth: 'talk' }, t); man(ctx, 'franklin', 740, 1100, 1.7, { armR: 'point', mouth: 'smile', eyes: 'happy' }, t + 1);
  const h = man(ctx, 'jefferson', 1420, 1100, 1.8, { dir: -1, armR: t > ld ? 'hold' : 'down', armL: 'down', mouth: t > ld ? 'o' : 'flat', brows: 'up' }, t);
  const px = lerp(500, h.R[0], u), py = lerp(400, h.R[1], u) - Math.sin(u * Math.PI) * 300; g(ctx, px, py, 0.9, (c) => sheet(c, 0, 0, 200, 260, { lines: 6, head: 'JOB', px: 44 }), u * 6.28);
  tag(ctx, 'A QUIET VIRGINIAN', 1420, 170, pop(t, W5('The job', 'quiet')), { px: 54 });
});
sc(['The job', 'thomas'], (ctx, t, lt) => { // Thomas Jefferson, 33
  set(ctx, '#CFE0C6', null, { rays: '#DCE9D4', rx: 640, ry: 520 }); torn(ctx, 960, '#A9BE84', { seed: 5 });
  man(ctx, 'jefferson', 640, 1100, 2.15, { armR: 'hold', held: hQuill, armL: 'hip', mouth: 'smile' }, t);
  tag(ctx, 'THOMAS JEFFERSON', 1360, 250, pop(t, W5('The job', 'jefferson')), { px: 62 });
  const q = W5('The job', 'thirtythree'); counter(ctx, 1360, 620, 33 * eout(win(t, q - 0.2, q + 0.5)), 'YEARS OLD', 260, pop(t, q - 0.2), { c: C.greenD });
});
sc('He writes', (ctx, t, lt) => { // a rented room
  set(ctx, '#D9C3A6', '#8A6243', { fy: 880 });
  S(ctx, box(1360, 220, 360, 420, 8), '#2D4058', { lw: 6 }); flat(ctx, box(1536, 220, 10, 420), C.white); flat(ctx, box(1360, 420, 360, 10), C.white); moon(ctx, 1620, 320, 50);
  man(ctx, 'jefferson', 640, 780 + 205 * 1.75, 1.75, { legs: false, noShadow: true, armR: [0.9 + Math.sin(t * 10) * 0.1, 1.7], held: hQuill, mouth: 'grit', brows: 'angry' }, t);
  desk(ctx, 820, 780, 1100, { h: 320, cloth: '#7A5A3E' }); candle(ctx, 1180, 780, 0.9); sheet(ctx, 860, 750, 300, 70, { lines: 0 });
  for (let i = 0; i < 6; i++) c5_crumple(ctx, 300 + i * 220 + (i % 2) * 40, 1040 - (i % 3) * 18, 40 + (i % 2) * 10, i);
  tag(ctx, 'RENTED ROOM', 1540, 760, pop(t, W5('He writes', 'rented')), { px: 50 });
  tag(ctx, 'PHILADELPHIA', 640, 160, pop(t, W5('He writes', 'philadelphia')), { px: 50, col: C.goldL });
});
sc(['He writes', 'about'], (ctx, t, lt) => { // about 17 days
  set(ctx, '#E9DDC6', null, { rays: '#F0E6D2', rx: 960, ry: 540 });
  const sv = W5('He writes', 'seventeen'), v = Math.round(lerp(1, 17, eout(win(t, at('He writes', 'about') - 0.1, sv + 0.4))));
  for (let i = 3; i >= 1; i--) c5_cal(ctx, 960 + i * 14, 560 - i * 12, 1.5, 'DAYS', '');
  c5_cal(ctx, 960, 560, 1.5, 'DAYS', String(v), { rot: Math.sin(t * 9) * 0.03 * (v < 17 ? 1 : 0), bc: v >= 17 ? C.redD : C.ink });
  for (let i = 0; i < 5; i++) c5_crumple(ctx, 240 + (i % 2) * 140, 300 + i * 150, 50, i + 3);
  man(ctx, 'jefferson', 1550, 1100, 1.7, { dir: -1, armR: 'hold', held: hQuill, mouth: 'grit', sweat: 1 }, t);
});
sc('Benjamin Franklin', (ctx, t, lt) => { // Franklin and Adams edit
  set(ctx, '#D3DCE4', null, {});
  sheet(ctx, 960, 560, 620, 780, { head: 'DRAFT', px: 60, lines: 18 });
  const f = W5('Benjamin Franklin', 'franklin'), a = W5('Benjamin Franklin', 'adams'), ch = W5('Benjamin Franklin', 'changes');
  for (let i = 0; i < 4; i++) { const q = win(t, ch - 0.5 + i * 0.2, ch - 0.2 + i * 0.2); if (q > 0) L(ctx, [[720, 330 + i * 120], [720 + 400 * q, 336 + i * 120]], 9, C.red); }
  man(ctx, 'franklin', 380, 1100, 1.8, { armR: 'fwd', held: hQuill, mouth: 'talk', eyes: 'happy' }, t);
  man(ctx, 'adams', 1560, 1100, 1.8, { dir: -1, armR: 'fwd', held: hQuill, mouth: 'talk', brows: 'up' }, t + 1);
  tag(ctx, 'BENJAMIN FRANKLIN', 380, 190, pop(t, f), { px: 46 }); tag(ctx, 'JOHN ADAMS', 1560, 190, pop(t, a), { px: 46 });
});
sc(['Benjamin Franklin', 'then'], (ctx, t, lt) => { // Congress cuts a quarter
  c5_hall(ctx, t, { wall: '#D2D8C4' });
  const ct = W5('Benjamin Franklin', 'cuts'), q = W5('Benjamin Franklin', 'quarter'), u = win(t, ct - 0.2, q), fall = Math.max(0, t - q);
  ctx.save(); ctx.beginPath(); ctx.rect(-60, -60, VW + 120, 830); ctx.clip(); sheet(ctx, 960, 470, 560, 600, { lines: 14 }); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(-60, 770, VW + 120, 600); ctx.clip(); g(ctx, 960 + fall * 120, 470 + fall * fall * 600, 1, (c) => sheet(c, 0, 0, 560, 600, { lines: 14 }), fall * 0.8); ctx.restore();
  flat(ctx, box(660, 770, 600, 4), C.white);
  c5_scissors(ctx, 620 + u * 700, 770, 1.0, 0.1 + Math.abs(Math.sin(t * 14)) * 0.35 * (u > 0 && u < 1 ? 1 : 0.2));
  tag(ctx, 'ABOUT 1/4 CUT', 1500, 270, pop(t, q), { px: 56, col: C.redL });
});
sc('Jefferson hates', (ctx, t, lt) => { // hates every single cut
  set(ctx, '#C24E3E', null, { rays: '#CE6A58', rx: 760, ry: 460 });
  bust(ctx, 'jefferson', 760, 1640, 3.3, { mouth: 'frown', brows: 'angry', armR: 'chest', armL: 'chest' }, t);
  for (let i = 0; i < 3; i++) { const q = ((t * 0.8 + i / 3) % 1); ctx.save(); ctx.globalAlpha *= 1 - q; cloud(ctx, 560 + i * 200, 220 - q * 160, 0.4 + q * 0.3, C.white); ctx.restore(); }
  const w = ['EVERY.', 'SINGLE.', 'CUT.'], ws = ['every', 'single', 'cut']; w.forEach((s, i) => big(ctx, s, 1500, 330 + i * 190, 140, pop(t, W5('Jefferson hates', ws[i])), { c: C.navy }));
}, { punch: 2.0 });
sc('On July 2nd', (ctx, t, lt) => { // the vote for independence
  c5_hall(ctx, t);
  const v = W5('On July 2nd', 'votes');
  c5_table(ctx, t, ['adams', 'franklin', 'hancock', 'jefferson', 'merchant', 'colonist2', 'colonist'], 150, 1770, 1.3, (i) => ({ armR: t > v + i * 0.05 ? 'up' : 'talk', mouth: t > v ? 'grin' : 'talk' }), 860);
  c5_cal(ctx, 260, 330, 0.75, 'JULY', '2', {});
  stamp(ctx, 'INDEPENDENCE', 1100, 300, pop(t, W5('On July 2nd', 'independence'), 0.3), { px: 110, col: C.roy });
});
sc(['On July 2nd', 'on', 1], (ctx, t, lt) => { // July 4th, approved
  set(ctx, '#E9D3A4', null, { rays: '#F2E2BE', rx: 960, ry: 520 });
  declaration(ctx, 1020, 560, 1.0, { sig: 0 });
  c5_cal(ctx, 320, 520, 1.0, 'JULY', '4', { rot: -0.08 });
  stamp(ctx, 'APPROVED', 1300, 880, pop(t, W5('On July 2nd', 'approves'), 0.3), { px: 100, col: C.greenD });
});
sc('John Adams was', (ctx, t, lt) => { // Adams is sure
  set(ctx, '#D0DAE6', null, {});
  bust(ctx, 'adams', 640, 1640, 3.3, { armR: 'up', mouth: 'grin', eyes: 'happy', brows: 'up' }, t);
  tag(ctx, 'SURE.', 1350, 400, pop(t, W5('John Adams was', 'sure')), { px: 80 });
  tag(ctx, 'AMERICANS WILL...', 1350, 620, pop(t, W5('John Adams was', 'americans')), { px: 50, col: C.goldL });
});
sc(['John Adams was', 'celebrate'], (ctx, t, lt) => { // July 2nd forever!
  night(ctx, t, { floor: '#3E5A4A', fy: 900 });
  for (let i = 0; i < 5; i++) { const q = ((t * 0.7 + i * 0.37) % 1), x = 260 + i * 350, y = 420 - (i % 2) * 120; if (q > 0.3) burst(ctx, x, y, 60 + q * 120, 1, [C.gold, C.red, C.royL, C.white][i % 4], { n: 16, inner: 0.3 }); }
  c5_cal(ctx, 960, 560, 1.4, 'JULY', '2nd', { px: 150 });
  big(ctx, 'FOREVER!', 960, 900, 130, pop(t, W5('John Adams was', 'forever')), { c: C.redD });
  fx;
});
sc(['John Adams was', 'close'], (ctx, t, lt) => { // Close, John.
  night(ctx, t, { floor: '#3E5A4A', fy: 900 });
  const fl = clamp((t - W5('John Adams was', 'close') + 0.1) * 3);
  c5_cal(ctx, 960, 560, 1.4, 'JULY', fl > 0.5 ? '4th' : '2nd', { px: 150, rot: Math.sin(fl * Math.PI) * 0.4 });
  big(ctx, 'Close, John.', 960, 920, 110, pop(t, W5('John Adams was', 'john', 1)), { c: C.gold, plate: C.navy });
}, { punch: 0.5 });
sc('The Declaration says', (ctx, t, lt) => { // all men are created equal
  set(ctx, '#EADDBB', null, { rays: '#F1E8D0', rx: 960, ry: 560 });
  g(ctx, 960, 560, 1, (c) => S(c, 'M-760 -330 Q0 -350 760 -330 L770 330 Q0 350 -770 330Z', '#EDDDB6', { lw: 6 }));
  const ws = [['ALL MEN', 'all'], ['ARE CREATED', 'created'], ['EQUAL', 'equal']];
  ws.forEach(([s, w], i) => big(ctx, s, 960, 380 + i * 170, 140, ghost(t, W5('The Declaration says', w), 0.6), { c: i === 2 ? C.redD : C.ink, f: F.slab }));
  g(ctx, 1600, 900, 1, (c) => hQuill(c), -0.6);
});
sc(['The Declaration says', 'with'], (ctx, t, lt) => { // life, liberty, pursuit of happiness
  set(ctx, '#C9DCD6', null, {});
  const cards = [['LIFE', 'life', C.red], ['LIBERTY', 'liberty', C.roy], ['PURSUIT OF|HAPPINESS', 'pursuit', C.gold]];
  cards.forEach(([s, w, col], i) => { const x = 360 + i * 600, q = ghost(t, W5('The Declaration says', w), 0.75); g(ctx, x, 560, q, (c) => { S(c, box(-250, -320, 500, 640, 24), C.white, { lw: 7 }); S(c, box(-250, -320, 500, 120, 24), col, { lw: 0 }); const ls = s.split('|'); ls.forEach((l, k) => txt(c, l, 0, 40 + (k - (ls.length - 1) / 2) * 90, 84, { f: F.slab, max: 440 })); star(c, 0, -260, 34, C.white, { lw: 0 }); }, (i - 1) * 0.05 + Math.sin(t * 2 + i) * 0.02); });
  tag(ctx, 'THE RIGHT TO...', 960, 140, pop(t, W5('The Declaration says', 'right')), { px: 50 });
});
sc('Then it lists', (ctx, t, lt) => { // the king's wrongs, one by one
  set(ctx, '#DCC9B4', null, {});
  const ls = W5('Then it lists', 'lists'), u = eout(win(t, ls - 0.3, ls + 1.4));
  S(ctx, box(820, 60, 720, 140 + u * 880, 6), '#EDDDB6', { lw: 6 }); S(ctx, ell(1180, 60, 380, 30), '#D9C394', { lw: 5 }); S(ctx, ell(1180, 200 + u * 880, 380, 30), '#D9C394', { lw: 5 });
  txt(ctx, "THE KING'S WRONGS", 1180, 130, 56, { f: F.slab, c: C.redD });
  const ob = W5('Then it lists', 'one'); for (let i = 0; i < 9; i++) { const y = 230 + i * 92; if (y > 170 + u * 880) break; flat(ctx, box(960, y, 420 - (i % 3) * 60, 10), C.grey); flat(ctx, box(960, y + 26, 300 + (i % 2) * 80, 10), C.grey); cross(ctx, 900, y + 18, 26, win(t, ob - 0.3 + i * 0.12, ob - 0.1 + i * 0.12)); }
  bust(ctx, 'george', 420, 1640, 3.0, { mouth: 'frown', brows: 'angry', armR: 'hip', lean: Math.sin(t * 10) * 0.02 }, t);
});
sc("It's a beautiful", (ctx, t, lt) => { // a beautiful idea
  set(ctx, '#2F5584', null, { rays: '#3D6A9A', rx: 960, ry: 520 });
  for (let i = 0; i < 13; i++) { const a = i * TAU / 13 + t * 0.2; star(ctx, 960 + Math.cos(a) * 520, 520 + Math.sin(a) * 400, 30, C.white, { lw: 0 }); }
  declaration(ctx, 960, 540, 0.95, { sig: 0 });
  tag(ctx, 'A BEAUTIFUL IDEA', 960, 990, pop(t, W5("It's a beautiful", 'beautiful')), { px: 60, col: C.goldL });
});
sc(["It's a beautiful", 'also'], (ctx, t, lt) => { // ...also complicated
  set(ctx, '#7D8794', null, {});
  declaration(ctx, 640, 560, 0.85, { sig: 0, rot: -0.05 });
  big(ctx, 'COMPLICATED.', 1340, 540, 120, pop(t, W5("It's a beautiful", 'complicated')), { c: C.navy });
}, { quiet: true });
sc('Jefferson himself', (ctx, t, lt) => { // 600+ enslaved
  c5_card(ctx);
  const q = W5('Jefferson himself', 'six');
  txt(ctx, 'Thomas Jefferson enslaved', 960, 300, 70, { f: F.slab, c: C.paper, a: win(lt, 0, 0.5) });
  big(ctx, 'MORE THAN 600', 960, 520, 170, ghost(t, q - 0.1, 0.6), { c: C.redD, plate: C.paper });
  txt(ctx, 'people during his life', 960, 730, 70, { f: F.slab, c: C.paper, a: win(t, W5('Jefferson himself', 'people'), W5('Jefferson himself', 'people') + 0.5) });
}, { quiet: true });
sc(['Jefferson himself', 'and'], (ctx, t, lt) => { // the promise of liberty doesn't reach them
  c5_card(ctx, '#283040');
  big(ctx, 'LIBERTY', 360, 540, 110, 1, { c: C.royD, plate: C.paper });
  const p = W5('Jefferson himself', 'promise'), u = win(t, p, p + 1.3);
  ctx.save(); ctx.setLineDash([30, 24]); ctx.strokeStyle = C.paper; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(620, 540); ctx.lineTo(620 + u * 420, 540); ctx.stroke(); ctx.restore();
  flat(ctx, box(1080, 300, 24, 480), C.redL);
  const items = [['ENSLAVED PEOPLE', 'them'], ['WOMEN', 'women'], ['NATIVE NATIONS', 'native']];
  items.forEach(([s, w], i) => tag(ctx, s, 1480, 330 + i * 210, ghost(t, W5('Jefferson himself', w), 0.55), { px: 56, free: 1, col: t > W5('Jefferson himself', w) ? C.white : C.greyL }));
}, { quiet: true });
sc('Those fights', (ctx, t, lt) => { // centuries
  c5_card(ctx, '#2A3242');
  const u = lerp(0.2, 1, eio(win(lt, 0, 1.8)));
  arrow(ctx, 200, 620, 200 + u * 1520, 620, u, { col: C.gold, bend: 0, w: 16 });
  txt(ctx, '1776', 200, 720, 56, { f: F.slab, c: C.paper });
  for (let i = 1; i < 8; i++) if (u * 1520 > i * 190) flat(ctx, box(196 + i * 190, 590, 8, 60), C.paper);
  big(ctx, 'CENTURIES', 960, 380, 160, ghost(t, W5('Those fights', 'centuries'), 0.6), { c: C.paper, plate: C.navy });
}, { quiet: true });
sc('And for the men', (ctx, t, lt) => { // very dangerous
  c5_hall(ctx, t, { wall: '#C7C9B5' });
  c5_table(ctx, t, ['adams', 'franklin', 'jefferson', 'hancock', 'colonist'], 260, 1660, 1.35, (i) => ({ armR: 'hold', held: hQuill, mouth: 'wavy', brows: 'worry', sweat: 1, armL: 'down' }), 860);
  const d = W5('And for the men', 'dangerous'); g(ctx, 960, 230, ghost(t, d, 0.7), (c) => { S(c, [[0, -150], [170, 130], [-170, 130]], C.gold, { lw: 7 }); txt(c, '!', 0, 40, 160, { f: F.slab, c: C.ink }); });
  tag(ctx, 'VERY DANGEROUS', 1450, 180, pop(t, d), { px: 54, col: C.redL });
});
sc('To Britain', (ctx, t, lt) => { // treason
  set(ctx, '#D7B8A8', C.redD, { fy: 900, hang: C.red });
  declaration(ctx, 1260, 520, 0.8, { sig: 20, rot: 0.05 });
  man(ctx, 'george', 520, 1110, 2.05, { armR: 'point', armL: 'hip', mouth: 'shout', brows: 'angry', lean: Math.sin(t * 12) * 0.025 }, t);
  stamp(ctx, 'TREASON', 1260, 560, pop(t, W5('To Britain', 'treason'), 0.3), { px: 140 });
});
sc(['To Britain', 'punishment'], (ctx, t, lt) => sombre(ctx, t, lt, [{ s: 'The punishment for treason:', px: 64 }, { s: 'DEATH', px: 150, at: W5('To Britain', 'death') - W5('To Britain', 'punishment') + 0.1, c: C.redL }], { y: 400, gap: 220 }), { quiet: true });
sc('Most of them', (ctx, t, lt) => { // they sign in August
  set(ctx, '#E3D6BC', '#A57E58', { fy: 900 });
  c5_cal(ctx, 1620, 330, 0.8, '1776', 'AUG', { px: 120 });
  declaration(ctx, 1280, 700, 0.55, { sig: 20 });
  for (let i = 0; i < 5; i++) man(ctx, ['franklin', 'adams', 'jefferson', 'colonist', 'merchant'][i], 160 + i * 190, 1080, 1.35, { walk: 6, armR: 'hold', held: hQuill, mouth: i % 2 ? 'wavy' : 'flat', brows: 'worry' }, t + i * 0.3);
  tag(ctx, 'MOST OF THEM SIGN', 640, 200, pop(t, W5('Most of them', 'sign')), { px: 54 });
});
sc(['Most of them', 'john'], (ctx, t, lt) => { // John Hancock signs first
  set(ctx, '#D7C9E0', null, { rays: '#E2D8EA', rx: 700, ry: 520 });
  man(ctx, 'hancock', 640, 1100, 2.1, { armR: 'hold', held: hQuill, mouth: 'grin', brows: 'up', hop: 3 }, t);
  tag(ctx, 'JOHN HANCOCK', 1360, 300, pop(t, W5('Most of them', 'hancock')), { px: 66 });
  big(ctx, 'FIRST', 1360, 560, 170, pop(t, W5('Most of them', 'first')), { c: C.redD });
});
sc(['Most of them', 'big'], (ctx, t, lt) => { // big and bold, in the middle
  set(ctx, '#C9B59A', null, {});
  const b = W5('Most of them', 'big'), hc = eout(win(t, b - 0.1, W5('Most of them', 'bold') + 0.2));
  g(ctx, 960, 560, 1.15, (c) => declaration(c, 0, 0, 1, { sig: 0, hancock: hc }));
  tag(ctx, 'BIG AND BOLD', 1570, 300, pop(t, W5('Most of them', 'bold')), { px: 52 });
  arrow(ctx, 1560, 900, 1260, 720, win(t, W5('Most of them', 'middle') - 0.3, W5('Most of them', 'middle') + 0.2), { col: C.red });
  tag(ctx, 'RIGHT IN THE MIDDLE', 1500, 980, pop(t, W5('Most of them', 'middle')), { px: 46 });
});
// ---------------- New York ----------------
sc('Because now', (ctx, t, lt) => { // Britain is coming for real
  day(ctx, t, { sky: '#E6CDB8', floor: '#A3B27E', fy: 700, n: 2, sx: 400 });
  army(ctx, 'redc', 960, 1060, { cols: 9, rows: 4, s: 1.25, gap: 150, depth: 60, pose: 'march' });
  flagPole(ctx, 1700, 1000, 1.0, 'brit', 520);
  big(ctx, 'FOR REAL.', 960, 200, 150, pop(t, W5('Because now', 'real')), { c: C.redD });
}, { trans: 'wipe' });
sc('In the summer', (ctx, t, lt, s) => mapShot(ctx, lt, s, 'atlantic', 'atlantic', { fill: Object.assign(colFill(13), { gbr: C.red }) }, (cam) => { // the fleet crosses
  chip(ctx, 'SUMMER 1776', pop(t, W5('In the summer', 'summer'), 0.4));
  const u = win(t, W5('In the summer', 'force') - 0.6, W5('In the summer', 'sent') + 0.6);
  for (let i = 0; i < 9; i++) { const k = clamp(u * 1.4 - i * 0.05), a = PL.london, b = PL.newyork, lo = lerp(a[0] - 4, b[0] + 2, k) + (i % 3) * 1.6, la = lerp(a[1] - 2, b[1], k) + Math.sin(k * Math.PI) * 6 + Math.floor(i / 3) * 1.4; const [X, Y] = proj(cam, lo, la); ship(ctx, X, Y, 0.26, { flag: 'brit', dir: -1 }); }
  tag(ctx, 'THE BIGGEST FORCE', 960, 950, pop(t, W5('In the summer', 'biggest')), { px: 54, col: C.redL });
}));
sc(['In the summer', 'britain'], (ctx, t, lt) => { // ever sent overseas
  day(ctx, t, { sky: '#C4D8E2', n: 3, sx: 1600 }); sea(ctx, 560, t, { col: C.teal });
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) ship(ctx, ((i * 360 + r * 160 - lt * 40 * (r + 1)) % 2300 + 2300) % 2300 - 200, 640 + r * 140, 0.35 + r * 0.12, { flag: 'brit', dir: -1 });
  sea(ctx, 980, t + 2, { col: C.teal });
  g(ctx, 1560, 280, pop(t, W5('In the summer', 'ever')), (c) => { for (const u of [-1, 1]) S(c, [[u * 30, 60], [u * 90, 240], [u * 40, 200], [u * 10, 250]], C.red, { lw: 4 }); S(c, starPath(0, 0, 130, 20, 0.85), C.gold, { lw: 6 }); S(c, ell(0, 0, 90), C.goldL, { lw: 4 }); txt(c, 'BIGGEST', 0, -14, 36, { f: F.slab }); txt(c, 'EVER', 0, 28, 40, { f: F.slab, c: C.redD }); });
  tag(ctx, 'OVERSEAS', 520, 220, pop(t, W5('In the summer', 'overseas')), { px: 56 });
});
sc(['In the summer', 'sails'], (ctx, t, lt, s) => mapShot(ctx, lt, s, { lon: -74.0, lat: 40.6, z: 300 }, { lon: -74.0, lat: 40.62, z: 420 }, { fill: colFill(13) }, (cam) => { // into New York
  for (let i = 0; i < 12; i++) { const [X, Y] = proj(cam, -73.95 + (i % 4) * 0.06 - 0.05, 40.45 + Math.floor(i / 4) * 0.045); ship(ctx, X, Y, 0.14, { flag: 'brit' }); }
  const N = proj(cam, ...PL.newyork); tag(ctx, 'NEW YORK', N[0] - 40, N[1] - 120, pop(t, W5('In the summer', 'york')), { px: 54 });
}));
sc('Around four', (ctx, t, lt) => { // 400 ships
  day(ctx, t, { sky: '#C9DCE3', n: 1 }); sea(ctx, 420, t, { col: C.teal });
  const u = win(t, W5('Around four', 'four') - 0.4, W5('Around four', 'ships') + 0.2);
  for (let r = 0; r < 5; r++) for (let i = 0; i < 9; i++) ship(ctx, 80 + i * 230 + (r % 2) * 115, 520 + r * 110, 0.16 + r * 0.07, { flag: 'brit', dir: -1 });
  counter(ctx, 960, 250, lerp(40, 400, eout(u)), 'SHIPS', 200, 1, { c: C.redD, plate: C.white });
});
sc(['Around four', 'more'], (ctx, t, lt) => { // 30,000 soldiers
  day(ctx, t, { sky: '#E3D2BE', floor: '#A3B27E', fy: 560, n: 1 });
  army(ctx, 'redc', 960, 1060, { cols: 13, rows: 7, s: 0.9, gap: 150, depth: 70, pose: 'march' });
  const u = win(t, W5('Around four', 'thirty') - 0.3, W5('Around four', 'soldiers') + 0.2);
  counter(ctx, 960, 200, lerp(3000, 30000, eout(u)), 'SOLDIERS', 170, 1, { c: C.redD, post: u >= 1 ? '+' : '' });
});
sc(['Around four', 'including'], (ctx, t, lt) => { // German troops hired from Hesse
  day(ctx, t, { sky: '#D2D9E6', floor: '#9FB283', fy: 700, n: 2 });
  army(ctx, 'hess', 820, 1050, { cols: 7, rows: 3, s: 1.2, gap: 150, depth: 70, pose: 'stand' });
  const hd = W5('Around four', 'hired'); const k = clamp((t - hd) * 1.5);
  g(ctx, lerp(1900, 1560, eout(k)), 760, 1.0, (c) => { bag(c, 0, 0, 1.1, { col: C.gold }); });
  tag(ctx, 'GERMAN TROOPS', 820, 200, pop(t, W5('Around four', 'german')), { px: 62 });
  tag(ctx, 'HIRED FROM HESSE', 1450, 420, pop(t, W5('Around four', 'hesse')), { px: 50, col: C.goldL });
});
sc('The colonists call', (ctx, t, lt) => { // all "Hessians"
  set(ctx, '#E1D7C3', '#A57E58', { fy: 900 });
  for (let i = 0; i < 4; i++) man(ctx, 'hessian', 900 + i * 260, 1080, 1.45, { dir: -1, armR: 'down', mouth: ['flat', 'o', 'smirk', 'flat'][i], brows: 'up' }, t + i);
  man(ctx, 'colonist', 380, 1100, 1.9, { armR: 'point', mouth: 'shout', brows: 'up' }, t);
  big(ctx, 'HESSIANS!', 1290, 220, 140, pop(t, W5('The colonists call', 'hessians')), { c: C.royD });
});
sc('Washington has around', (ctx, t, lt) => { // 20,000 men
  day(ctx, t, { sky: '#CFE0DA', floor: '#A9BE84', fy: 640, n: 2 });
  army(ctx, 'cont', 620, 1050, { cols: 5, rows: 3, s: 1.05, gap: 150, depth: 70 }); army(ctx, 'mil', 1340, 1050, { cols: 5, rows: 3, s: 1.05, gap: 150, depth: 70, jitter: 30 });
  const u = win(t, W5('Washington has around', 'twenty') - 0.3, W5('Washington has around', 'men'));
  counter(ctx, 960, 230, lerp(2000, 20000, eout(u)), 'MEN', 180, 1, { c: C.royD, pre: '~' });
});
sc(['Washington has around', 'many'], (ctx, t, lt) => { // almost no training
  day(ctx, t, { sky: '#D7E3D3', floor: '#A9BE84', fy: 820, n: 1 });
  man(ctx, 'militia3', 340, 1080, 1.8, { armR: [2.4, -0.4], held: hMusket, mouth: 'o', brows: 'up', lean: Math.sin(t * 5) * 0.05 }, t);
  man(ctx, 'militia', 940, 1080, 1.8, { dir: -1, armR: 'fwd', held: (c) => g(c, 0, 0, 1, hMusket, Math.PI), mouth: 'smile', eyes: 'happy' }, t + 1);
  man(ctx, 'militia2', 1580, 1080, 1.8, { armR: 'head', armL: 'shrug', mouth: 'wavy', brows: 'worry', hop: 4 }, t + 2);
  stamp(ctx, 'NO TRAINING', 960, 220, pop(t, W5('Washington has around', 'training'), 0.3), { px: 100 });
});
sc('In August', (ctx, t, lt, s) => mapShot(ctx, lt, s, { lon: -73.86, lat: 40.66, z: 1100 }, { lon: -73.88, lat: 40.65, z: 1400 }, { fill: {} }, (cam) => { // Long Island: round his side
  chip(ctx, 'AUGUST 1776', pop(t, W5('In August', 'august'), 0.4));
  const B = proj(cam, -73.97, 40.67); S(ctx, box(B[0] - 120, B[1] - 30, 240, 60, 10), C.roy, { lw: 5 }); tag(ctx, 'WASHINGTON', B[0], B[1] + 90, 1, { px: 40, col: C.royL });
  const m = W5('In August', 'march'); mapRoute(ctx, cam, [[-73.98, 40.58], [-73.8, 40.62], [-73.78, 40.69], [-73.95, 40.7]], win(t, m - 0.3, W5('In August', 'side') + 0.2), { col: C.red, w: 16 });
  const I = proj(cam, -73.68, 40.77); tag(ctx, 'LONG ISLAND', I[0], I[1], pop(t, W5('In August', 'long')), { px: 54 });
  const sm = W5('In August', 'smash'); burst(ctx, B[0], B[1], 120, pop(t, sm), C.gold, { n: 14 }); big(ctx, 'SMASH!', B[0] + 40, B[1] + 250, 120, pop(t, sm), { c: C.redD });
}));
sc('Washington is trapped', (ctx, t, lt) => { // a river at his back
  day(ctx, t, { sky: '#D8D3C6', n: 2, sx: 1500 }); sea(ctx, 620, t, { col: '#4F7F8E' });
  torn(ctx, 760, '#9FB283', { seed: 3 });
  man(ctx, 'wash', 1380, 1090, 1.9, { dir: -1, armR: 'out', armL: 'out', mouth: 'grit', brows: 'worry', lean: 0.05 }, t);
  army(ctx, 'redc', 420 + lt * 30, 1060, { cols: 4, rows: 3, s: 1.1, gap: 150, depth: 70, pose: 'march' });
  tag(ctx, 'TRAPPED', 960, 180, pop(t, W5('Washington is trapped', 'trapped')), { px: 66, col: C.redL });
  tag(ctx, 'RIVER', 1500, 540, pop(t, W5('Washington is trapped', 'river')), { px: 50, col: C.royL });
});
sc('So, in a single', (ctx, t, lt) => { // one night, small boats
  night(ctx, t, { floor: null, mx: 1600, my: 200 });
  sea(ctx, 560, t, { col: '#24425A' });
  for (let i = 0; i < 6; i++) { const x = ((i * 380 + lt * 120) % 2300) - 200; c5_boat(ctx, x, 700 + (i % 3) * 120, 0.7 + (i % 3) * 0.15, 4); }
  chip(ctx, 'ONE NIGHT', pop(t, W5('So, in a single', 'night'), 0.4), { col: C.royD });
  tag(ctx, 'SMALL BOATS', 960, 990, pop(t, W5('So, in a single', 'ferries')), { px: 52 });
});
sc(['So, in a single', 'nine'], (ctx, t, lt) => { // 9,000 across the East River
  night(ctx, t, { floor: null, mx: 300, my: 160 });
  S(ctx, 'M-100 1100 L-100 560 L380 540 L560 1100Z', '#3C4E44', { lw: 6 }); S(ctx, 'M2020 1100 L2020 560 L1540 540 L1360 1100Z', '#3C4E44', { lw: 6 });
  for (let i = 0; i < 5; i++) { const q = (lt * 0.25 + i * 0.2) % 1; c5_boat(ctx, lerp(560, 1360, q), 700 + (i % 3) * 120, 0.55, 3); }
  sea(ctx, 980, t + 1, { col: '#24425A' });
  txt(ctx, 'BROOKLYN', 200, 640, 44, { c: C.paper }); txt(ctx, 'MANHATTAN', 1720, 640, 44, { c: C.paper });
  const u = win(t, W5('So, in a single', 'nine') - 0.2, W5('So, in a single', 'men'));
  counter(ctx, 960, 240, lerp(900, 9000, eout(u)), 'MEN', 180, 1, { c: C.gold, plate: C.navy, lc: C.paper, pre: '~' });
  tag(ctx, 'EAST RIVER', 960, 520, pop(t, W5('So, in a single', 'east')), { px: 50, col: C.royL });
});
sc('At dawn', (ctx, t, lt) => { // the fog rolls in
  day(ctx, t, { sky: '#E3D6CF', n: 0, sx: 1500, sy: 520 }); sea(ctx, 560, t, { col: '#5D8592' });
  for (let i = 0; i < 3; i++) c5_boat(ctx, 700 + i * 380 + lt * 40, 760 + (i % 2) * 120, 0.75, 4);
  const f = W5('At dawn', 'fog'), u = eout(win(t, f - 0.3, W5('At dawn', 'hides') + 0.6));
  c5_fog(ctx, t, lerp(-1900, -120, u), 560, 1, 9); c5_fog(ctx, t + 3, lerp(-2200, -300, u), 820, 1, 9);
  chip(ctx, 'DAWN', pop(t, W5('At dawn', 'dawn'), 0.4), { col: C.goldD });
  tag(ctx, 'THICK FOG', 960, 180, pop(t, W5('At dawn', 'thick')), { px: 60 });
});
sc(['At dawn', 'hides'], (ctx, t, lt) => { // hides the last boats
  day(ctx, t, { sky: '#E3D6CF', n: 0, sx: 1500, sy: 520 }); sea(ctx, 560, t, { col: '#5D8592' });
  c5_boat(ctx, 1300 + lt * 60, 820, 1.1, 4);
  c5_fog(ctx, t, -120 + lt * 120, 520, 1, 9); c5_fog(ctx, t + 3, -300 + lt * 200, 800, 1, 9);
  tag(ctx, 'THE LAST BOATS', 1400, 180, pop(t, W5('At dawn', 'last')), { px: 56 });
});
sc('The British wake', (ctx, t, lt) => { // empty trenches
  day(ctx, t, { sky: '#E7DCC8', floor: '#A9BE84', fy: 760, n: 2 });
  c5_trench(ctx, 1100, 900, 1400);
  const wk = W5('The British wake', 'wake'), up = eout(win(t, wk, wk + 0.5));
  g(ctx, 1520, 1000, 1, (c) => man(c, 'redcoat', 0, 0, 1.85, { dir: -1, armL: 'head', armR: 'out', mouth: t > W5('The British wake', 'empty') ? 'o' : 'flat', eyes: t > W5('The British wake', 'empty') ? 'wide' : 'shut', brows: 'up', lean: -0.2 * up }, t));
  big(ctx, 'EMPTY.', 1000, 300, 170, pop(t, W5('The British wake', 'empty')), { c: C.redD });
  for (let i = 0; i < 3; i++) { const x = ((t * 140 + i * 500) % 1600) + 300; g(ctx, x, 830, 0.5, (c) => S(c, ell(0, 0, 50), '#C7B07A', { lw: 4 }), t * 4); }
});
sc("That's the good", (ctx, t, lt) => { // good news...
  set(ctx, C.green, null, { rays: '#86B482', rx: 960, ry: 540 });
  big(ctx, 'THE GOOD NEWS', 960, 540, 170, ghost(t, W5("That's the good", 'good'), 0.7), { c: C.greenD });
});
sc(["That's the good", 'bad'], (ctx, t, lt) => { // ...the bad news
  set(ctx, C.redD, null, { rays: C.red, rx: 960, ry: 540 });
  big(ctx, 'THE BAD NEWS', 960, 420, 170, ghost(t, W5("That's the good", 'bad'), 0.7), { c: C.redD });
  tag(ctx, 'EVERYTHING ELSE', 960, 700, pop(t, W5("That's the good", 'everything')), { px: 62 });
}, { punch: 0.3 });
sc('Washington loses', (ctx, t, lt, s) => { const fj = W5('Washington loses', 'jersey'); return mapShot(ctx, lt, s, { lon: -74.05, lat: 40.75, z: 360 }, { lon: -74.5, lat: 40.6, z: 230 }, { fill: Object.assign(colFill(13), t > fj ? { nj: C.redL, ny: '#3D6A9A' } : {}) }, (cam) => { // New York, the Hudson forts, New Jersey
  const N = proj(cam, ...PL.newyork), F1 = proj(cam, -73.95, 40.85), J = proj(cam, -74.6, 40.35);
  cross(ctx, N[0], N[1], 50, win(t, W5('Washington loses', 'york'), W5('Washington loses', 'york') + 0.4)); tag(ctx, 'NEW YORK', N[0] + 40, N[1] + 100, pop(t, W5('Washington loses', 'new')), { px: 44, free: 1 });
  cross(ctx, F1[0], F1[1], 40, win(t, W5('Washington loses', 'forts'), W5('Washington loses', 'forts') + 0.4)); tag(ctx, 'HUDSON FORTS', F1[0] + 120, F1[1] - 80, pop(t, W5('Washington loses', 'hudson')), { px: 44, free: 1 });
  cross(ctx, J[0], J[1], 70, win(t, fj, fj + 0.4)); tag(ctx, 'NEW JERSEY', J[0], J[1] - 120, pop(t, W5('Washington loses', 'new', 1)), { px: 50, free: 1 });
  });
});
sc('His army retreats', (ctx, t, lt) => { // across the Delaware
  day(ctx, t, { sky: '#C8D2DA', n: 3, v: 2, sx: 300 });
  torn(ctx, 640, '#B9C3B0', { seed: 2, h: 20 }); iceRiver(ctx, 760, t, { col: '#4A6E80' });
  for (let i = 0; i < 3; i++) durham(ctx, 400 + i * 620 + lt * 30, 820 + (i % 2) * 120, 0.55, (c) => { for (let k = 0; k < 5; k++) unit(c, k % 2 ? 'mil' : 'cont', -280 + k * 140, -30, 0.8, 'stand', { ph: k }); });
  tag(ctx, 'DELAWARE RIVER', 600, 200, pop(t, W5('His army retreats', 'delaware')), { px: 54, col: C.royL });
  g(ctx, 1600, 640, 1, (c) => sign(c, 0, -230, 0.9, 'PENNSYLVANIA →', { px: 54 }));
}, { trans: 'wipe' });
sc(['His army retreats', 'short'], (ctx, t, lt) => { // short of boots, blankets and money
  set(ctx, '#D9DDE2', '#B7AC98', { fy: 860 }); weather(ctx, t, 'snow', 40);
  const it = [['BOOTS', 'boots', (c) => c5_boot(c, 0, 60, 1.6)], ['BLANKETS', 'blankets', (c) => c5_blanket(c, 0, 60, 1.3)], ['MONEY', 'money', (c) => c5_purse(c, 0, 60, 1.4)]];
  it.forEach(([s, w, fn], i) => { const x = 360 + i * 600, tw_ = W5('His army retreats', w); g(ctx, x, 560, ghost(t, tw_, 0.7), fn); tag(ctx, s, x, 760, pop(t, tw_), { px: 52 }); cross(ctx, x, 480, 150, win(t, tw_ + 0.15, tw_ + 0.5)); });
  tag(ctx, 'SHORT OF...', 960, 160, pop(t, W5('His army retreats', 'short')), { px: 54 });
});
sc('Men are deserting', (ctx, t, lt) => { // deserting every night
  night(ctx, t, { floor: '#4E5E66', fy: 840 }); tent(ctx, 300, 860, 0.9); tent(ctx, 620, 850, 0.8, C.paperD); campfire(ctx, 470, 960, 0.8);
  for (let i = 0; i < 3; i++) { const x = 900 + i * 280 + lt * 90; man(ctx, ['militia', 'militia2', 'militia3'][i], x, 1060, 1.35, { walk: 8, armR: 'march', armL: [0.3, 2.2], mouth: 'flat', eyes: 'dot', hop: 3 }, t + i); }
  bubble(ctx, 'shh...', 1500, 420, 1300, 560, pop(t, W5('Men are deserting', 'deserting')), { px: 54 });
  tag(ctx, 'EVERY NIGHT', 700, 200, pop(t, W5('Men are deserting', 'every')), { px: 54, col: C.goldL });
});
sc('And on December', (ctx, t, lt) => { // December 31st
  set(ctx, '#C9D4DC', null, {}); weather(ctx, t, 'snow', 40);
  c5_cal(ctx, 680, 560, 1.6, 'DECEMBER', '31', { bc: C.redD });
  clock(ctx, 1360, 540, 200, 11, 58 + Math.min(2, lt * 0.8));
  tag(ctx, 'MOST OF THE REST', 1360, 900, pop(t, W5('And on December', 'most')), { px: 50 });
});
sc(['And on December', 'can'], (ctx, t, lt) => { // time's up: they go home
  day(ctx, t, { sky: '#CBD5DC', floor: C.white, fy: 820, n: 1, sx: 1600 }); weather(ctx, t, 'snow', 40);
  g(ctx, 1640, 900, 1, (c) => sign(c, 0, -300, 1.0, 'HOME →', { px: 70 }));
  for (let i = 0; i < 4; i++) { const x = 300 + i * 300 + lt * 120; man(ctx, ['militia2', 'militia', 'militia3', 'cont'][i], x, 1070, 1.4, { walk: 6, armR: 'wave', armL: 'march', mouth: 'grin', eyes: 'happy' }, t + i); }
  stamp(ctx, "TIME'S UP", 900, 260, pop(t, W5('And on December', 'time'), 0.3), { px: 120 });
});
sc('By Christmas', (ctx, t, lt) => { // only a few thousand left
  day(ctx, t, { sky: '#CBD3DA', floor: C.white, fy: 700, n: 1 }); weather(ctx, t, 'snow', 50);
  const u = eio(win(t, W5('By Christmas', 'only') - 0.3, W5('By Christmas', 'men') + 0.3));
  army(ctx, 'cont', 960, 1060, { cols: 12, rows: 4, s: 1.0, gap: 140, depth: 70, keep: lerp(1, 0.2, u) });
  counter(ctx, 960, 220, lerp(20000, 3000, u), u >= 1 ? 'A FEW THOUSAND LEFT' : 'MEN', 170, 1, { c: C.royD, pre: u >= 1 ? '~' : '' });
  chip(ctx, 'CHRISTMAS', pop(t, W5('By Christmas', 'christmas'), 0.4), { col: C.greenD });
});
sc('Thomas Paine is', (ctx, t, lt) => { // Paine marches with them
  day(ctx, t, { sky: '#C7D1DA', floor: C.white, fy: 820, n: 2, v: 2 }); weather(ctx, t, 'snow', 50);
  for (let i = 0; i < 5; i++) { const x = ((i * 420 - lt * 100) % 2200 + 2200) % 2200 - 200; pine(ctx, x, 830, 0.9, C.greenD, 1); }
  army(ctx, 'cont', 1350, 1040, { cols: 4, rows: 2, s: 1.0, gap: 160, pose: 'march', depth: 60 });
  man(ctx, 'paine', 520, 1080, 1.95, { walk: 6, armR: 'march', armL: 'hold', heldL: hPaper, mouth: 'talk' }, t);
  tag(ctx, 'THOMAS PAINE', 520, 140, pop(t, W5('Thomas Paine is', 'thomas'), 0.3), { px: 56 });
});
sc(['Thomas Paine is', 'and'], (ctx, t, lt) => { // writes a new pamphlet
  night(ctx, t, { floor: '#DCE3E8', fy: 860 }); campfire(ctx, 1180, 1000, 1.2);
  drum(ctx, 720, 1060, 1.0);
  man(ctx, 'paine', 560, 1080, 1.8, { sit: 1, armR: [0.9 + Math.sin(t * 10) * 0.1, 1.6], held: hQuill, mouth: 'grit', brows: 'angry' }, t);
  g(ctx, 1500, 520, pop(t, W5('Thomas Paine is', 'pamphlet')), (c) => pamphlet(c, 0, 0, 1.1, 'NEW|PAMPHLET', { rot: 0.08 }));
});
sc('These are the times', (ctx, t, lt) => { // the famous line
  set(ctx, C.navy, null, { rays: C.night, ra: 0.9, rx: 960, ry: 540 }); weather(ctx, t, 'snow', 60);
  const ws = [['THESE ARE THE TIMES', 'times'], ['THAT TRY', 'try'], ["MEN'S SOULS", 'souls']];
  ws.forEach(([s, w], i) => big(ctx, s, 960, 300 + i * 220, 150, ghost(t, W5('These are the times', w), 0.6), { c: i === 2 ? C.redD : C.navy }));
}, { punch: 2.6 });
sc('Washington has it', (ctx, t, lt) => { // read aloud to the troops
  day(ctx, t, { sky: '#C2CCD6', floor: C.white, fy: 760, n: 1, sx: 300 }); weather(ctx, t, 'snow', 40);
  army(ctx, 'cont', 1260, 1060, { cols: 6, rows: 3, s: 1.05, gap: 150, depth: 70, dir: -1 });
  man(ctx, 'cont', 660, 1080, 1.8, { armR: 'hold', held: hPaper, armL: 'out', mouth: 'talk' }, t);
  man(ctx, 'wash', 220, 1080, 1.8, { armR: 'hip', armL: 'down', mouth: 'flat' }, t);
  tag(ctx, 'READ OUT TO THE TROOPS', 1250, 200, pop(t, W5('Washington has it', 'read')), { px: 52 });
});
sc('Then he makes', (ctx, t, lt) => { // the biggest gamble
  night(ctx, t, { floor: null, mx: 1600, my: 200 }); iceRiver(ctx, 700, t);
  bust(ctx, 'wash', 560, 1650, 3.0, { dir: 1, mouth: 'grit', brows: 'angry', armR: 'hip' }, t);
  const gb = W5('Then he makes', 'gamble'); die(ctx, 1400, 480, 1.6 * ghost(t, gb, 0.5), 5, t * 3); die(ctx, 1620, 560, 1.6 * ghost(t, gb, 0.5), 6, -t * 2.5);
  big(ctx, 'THE BIGGEST GAMBLE', 1260, 220, 96, pop(t, W5('Then he makes', 'biggest')), { c: C.gold, plate: C.navy, max: 1050 });
}, { trans: 'iris', ix: 1500, iy: 520 });
fx('pop', W5('June 1776', 'committee'), { gain: 0.25 });
fx('pop', W5('The job', 'lands'), { gain: 0.3 });
fx('count', W5('He writes', 'about'), { gain: 0.25 });
fx('swish', W5('Benjamin Franklin', 'cuts'), { gain: 0.3 });
fx('stamp', W5('On July 2nd', 'independence'), { gain: 0.35 });
fx('stamp', W5('On July 2nd', 'approves'), { gain: 0.35 });
fx('sparkle', W5('John Adams was', 'forever'), { gain: 0.3 });
fx('stamp', W5('To Britain', 'treason'), { gain: 0.35 });
fx('stroke', W5('Most of them', 'big'), { gain: 0.3 });
fx('count', W5('Around four', 'four'), { gain: 0.25 });
fx('impact', W5('In August', 'smash'), { gain: 0.35 });
fx('whoosh', W5('At dawn', 'fog'), { gain: 0.25 });
fx('error', W5("That's the good", 'bad'), { gain: 0.3 });
fx('stamp', W5('And on December', 'time'), { gain: 0.35 });
fx('stroke', W5('Thomas Paine is', 'writes'), { gain: 0.25 });
fx('impact', W5('Then he makes', 'gamble'), { gain: 0.35 });
kitExport({ timeOffset: 800 });
