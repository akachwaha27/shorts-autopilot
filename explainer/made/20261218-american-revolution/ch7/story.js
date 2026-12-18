PH = __PH__; DURATION = PH[PH.length - 1].e + 1.3;
// ===== Chapter 7: The World Turned Upside Down (1780-1783)
const c7_P = (t, l, w, n) => pop(t, at(l, w, n));
const c7_G = (t, l, w, n) => ghost(t, at(l, w, n));
const c7_hFlagB = (c) => { L(c, [[-90, 0], [300, 0]], 10, C.brown, { solid: true }); g(c, 296, 0, 0.85, (k) => flagBrit(k, 0, 0, 1), Math.PI / 2); };
const c7_hShovel = (c) => { L(c, [[-70, 0], [190, 0]], 11, C.brown, { solid: true }); S(c, 'M186 -30 L262 -24 Q292 0 262 24 L186 30Z', C.greyD, { lw: 4 }); };
const c7_hFife = (c) => { L(c, [[-10, 0], [150, 0]], 9, C.brownL, { solid: true }); for (let i = 0; i < 4; i++) flat(c, ell(60 + i * 22, -1, 3), C.ink); };
const c7_hMug = (c) => g(c, 60, -20, 0.42, (k) => mug(k, 0, 40, 1), -0.2);
const c7_cal = (ctx, x, y, s, top, mid, bot, o = {}) => g(ctx, x, y, s, (c) => { S(c, box(-170, -200, 340, 400, 14), C.white, { lw: 6 }); S(c, box(-170, -200, 340, 110, 14), o.col || C.red, { lw: 5 }); flat(c, box(-170, -100, 340, 10), 'rgba(18,26,44,0.15)'); for (const u of [-1, 1]) S(c, box(u * 90 - 10, -226, 20, 56, 8), C.greyD, { lw: 3 }); if (top) txt(c, top, 0, -142, 58, { f: F.slab, c: C.white, max: 300, a: o.pt == null ? 1 : clamp(o.pt) }); if (mid) g(c, 0, 20, o.pm == null ? 1 : o.pm, (k) => txt(k, mid, 0, 0, 170, { f: F.slab, max: 300 })); if (bot) txt(c, bot, 0, 145, 60, { c: C.redD, max: 300, a: o.pb == null ? 1 : clamp(o.pb) }); }, o.rot || 0);
const c7_boot = (ctx, x, y, s, up) => g(ctx, x, y, s, (c) => { g(c, 40, -330 - up, 1, (k) => { S(k, box(-70, -150, 140, 190, 4), C.white, { lw: 5 }); txt(k, 'PLANS', 0, -118, 32, { f: F.slab, c: C.redD }); for (let i = 0; i < 4; i++) flat(k, box(-50, -84 + i * 26, 100 - (i % 2) * 24, 6), C.grey); S(k, box(-46, 0, 92, 30, 3), null, { lw: 3, line: C.roy }); }, 0.12 + Math.sin(NOW * 3) * 0.03); S(c, 'M-90 -360 L90 -360 L96 -90 L250 -70 Q300 -50 292 0 L-100 0 Q-110 -200 -90 -360Z', '#3B2A22', { lw: 7 }); S(c, box(-104, -392, 208, 52, 8), '#58402F', { lw: 5 }); flat(c, box(-100, -16, 392, 16), '#241913'); });
const c7_barrel = (ctx, x, y, s, lab = 'TOBACCO') => g(ctx, x, y, s, (c) => { S(c, 'M-110 0 Q-130 -130 -110 -260 L110 -260 Q130 -130 110 0Z', '#A97A4A', { lw: 6 }); for (const yy of [-220, -40]) flat(c, box(-122, yy, 244, 14), C.greyD); txt(c, lab, 0, -128, 40, { f: F.slab, c: C.ink, max: 210 }); S(c, ell(0, -260, 110, 18), '#C99A62', { lw: 4 }); });
const c7_noteM = (ctx, x, y, s, col = C.ink) => g(ctx, x, y, s, (c) => { S(c, ell(0, 0, 26, 19, -0.4), col, { lw: 0 }); L(c, [[22, -6], [22, -110], [62, -80]], 9, col, { solid: true }); });
const c7_priceTag = (ctx, x, y, s, text, rot = 0) => g(ctx, x, y, s, (c) => { curve(c, 'M-330 0 Q-420 -120 -520 -60', 7, C.ink); S(c, 'M-300 -170 L300 -170 Q330 -170 330 -140 L330 140 Q330 170 300 170 L-300 170 L-420 0Z', C.goldL, { lw: 7 }); S(c, ell(-330, 0, 22), C.paper, { lw: 4 }); txt(c, text, 50, 8, 150, { f: F.slab, c: C.redD, max: 560 }); }, rot);
const c7_receipt = (ctx, x, y, s, len) => g(ctx, x, y, s, (c) => { S(c, (p) => { p.moveTo(-220, -len); p.lineTo(220, -len); p.lineTo(220, 0); for (let i = 0; i < 11; i++) { p.lineTo(220 - i * 40 - 20, 22); p.lineTo(220 - (i + 1) * 40, 0); } p.closePath(); }, C.white, { lw: 7 }); txt(c, 'THE BILL', 0, -len + 70, 72, { f: F.slab, c: C.redD }); for (let i = 0; -len + 170 + i * 56 < -150; i++) { flat(c, box(-170, -len + 160 + i * 56, 210 - hsh(i, 2) * 80, 9), C.grey); coin(c, 150, -len + 165 + i * 56, 18); } flat(c, box(-180, -130, 360, 7), C.ink); txt(c, 'A FORTUNE', 0, -70, 60, { f: F.slab, c: C.ink }); });
const c7_scale = (ctx, x, y, s, tilt, Lf, Rf) => g(ctx, x, y, s, (c) => { S(c, 'M-160 0 L160 0 L90 -50 L-90 -50Z', C.goldD, { lw: 5 }); S(c, box(-16, -560, 32, 520, 6), C.gold, { lw: 5 }); S(c, ell(0, -575, 32), C.gold, { lw: 4 }); g(c, 0, -540, 1, (k) => S(k, box(-430, -14, 860, 28, 12), C.goldD, { lw: 5 }), tilt); for (const u of [-1, 1]) { const px = u * 410 * Math.cos(tilt), py = -540 + u * 410 * Math.sin(tilt); L(c, [[px, py], [px - 130, py + 230]], 5, C.goldD, { solid: true }); L(c, [[px, py], [px + 130, py + 230]], 5, C.goldD, { solid: true }); (u < 0 ? Lf : Rf)(c, px, py + 228); S(c, `M${px - 190} ${py + 228} Q${px} ${py + 330} ${px + 190} ${py + 228}Z`, C.gold, { lw: 6 }); } });
const c7_kingFr = (ctx, x, y, s, o = {}, t) => man(ctx, 'noble2', x, y, s, Object.assign({}, o, { mod: { jac: C.roy, vest: C.white, trim: C.gold, hat: 'crown', hatc: C.gold, sash: C.gold } }), t);
const c7_glasses = (ctx, x, y, s, rot) => g(ctx, x, y, s, (c) => { curve(c, ell(-30, 0, 24, 18), 6, C.ink); curve(c, ell(30, 0, 24, 18), 6, C.ink); L(c, [[-6, -4], [6, -4]], 6, C.ink); }, rot);
const c7_feet = (ctx, x, y, s, rot) => g(ctx, x, y, s, (c) => { S(c, ell(0, 0, 16, 30), '#7A5A3A', { lw: 0 }); for (let i = 0; i < 4; i++) flat(c, ell(-12 + i * 8, -38, 5), '#7A5A3A'); }, rot);
const c7_land = (ctx, x0, col) => S(ctx, (p) => { p.moveTo(-80, 1160); p.lineTo(-80, 700); p.lineTo(x0, 700); p.quadraticCurveTo(x0 + 200, 780, x0 + 280, 1160); p.closePath(); }, col, { lw: 6 });

chapterOpen(7, 'The World Turned|Upside Down', '1780-1783', { art: (ctx, t, lt) => { drum(ctx, 230, 930, 0.7, { beat: 1 }); cannon(ctx, 370, 930, 0.55, { dir: 1 }); flagPole(ctx, 1520, 930, 0.85, 'usa', 380); flagPole(ctx, 1700, 930, 0.85, 'fr', 330); } });

// ---- L0 Britain's new plan
sc('By 1780', (ctx, t, lt, s) => { set(ctx, '#D9C3A0', '#8A6243', { fy: 880, panel: C.goldD });
  for (const u of [-1, 1]) L(ctx, [[1240 + u * 300, 760], [1240 + u * 380, 1000]], 18, C.brown);
  frame(ctx, 1240, 430, 760, 520, (c) => { c.save(); c.scale(0.42, 0.42); c.translate(-960, -540); map(c, { lon: -76.5, lat: 38.5, z: 62 }, { fill: colFill(13) }); c.restore(); txt(c, '?', 60, 120, 140, { f: F.slab, c: C.red, a: clamp(c7_P(t, 'By 1780', 'plan')) }); });
  man(ctx, 'george', 470, 1070, 2.05, { armR: 'point', armL: 'hip', mouth: 'talk', brows: 'angry' }, t);
  chip(ctx, '1780', c7_P(t, 'By 1780', '1780') || pop(lt, 0.05));
  tag(ctx, 'A NEW PLAN', 1240, 860, c7_G(t, 'By 1780', 'plan'), { px: 60, col: C.goldL });
});
fx('paper', at('By 1780', 'plan'), { gain: 0.3 });
sc(['By 1780', 'go'], (ctx, t, lt, s) => { const T = at('By 1780', 'go');
  mapShot(ctx, lt, s, 'eastcoast', { lon: -78.2, lat: 37.2, z: 72 }, { fill: Object.assign(colFill(13), t > at('By 1780', 'south') ? { nc: C.gold, sc: C.gold, ga: C.gold } : {}) }, (cam) => {
    mapArrow(ctx, cam, [-74.3, 41.0], [-81.0, 33.6], eout(win(t, T + 0.1, T + 1.1)), { col: C.red, w: 22, bend: 0.18 });
    const [x, y] = proj(cam, -74.2, 41.4); flagPole(ctx, x, y, 0.5, 'brit', 260);
    tag(ctx, 'GO SOUTH', 1360, 820, c7_G(t, 'By 1780', 'south'), { px: 74, col: C.white, c: C.redD }); });
});
fx('whoosh', at('By 1780', 'go'), { gain: 0.3 });
sc(['By 1780', 'people'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#F1D9A8', floor: '#D9BE86', sx: 960, sy: 260, n: 2 });
  for (let i = 0; i < 4; i++) palm(ctx, 120 + i * 560, 860, 1.1);
  house(ctx, 1530, 860, 1.1, { col: '#F2E3C4', roof: C.redD, smoke: false }); house(ctx, 400, 860, 1.0, { col: '#E9D7B0', roof: C.soft, smoke: false });
  const L0 = c7_P(t, 'By 1780', 'loyal');
  [['colonist', 340, 'up', 1], ['woman', 640, 'cheer', 0], ['merchant', 960, 'up', 1], ['colonist2', 1280, 'cheer', 0], ['militia3', 1590, 'think', 0]].forEach(([w, x, a, f], i) => man(ctx, w, x, 1060, 1.55, { dir: i > 2 ? -1 : 1, armR: f ? a : (i === 4 ? 'think' : 'cheer'), armL: i === 4 ? 'hip' : 'down', held: f ? c7_hFlagB : null, hop: i < 4 && L0 > 0 ? 7 : 0, mouth: i === 4 ? 'flat' : 'open', brows: i === 4 ? 'worry' : 'up' }, t + i * 0.4));
  g(ctx, 960, 210, ghost(t, at('By 1780', 'king')) * 0.75, (c) => crown(c, 0, 60, 1, { rot: Math.sin(t * 3) * 0.08 }));
  tag(ctx, 'LOYAL TO THE KING?', 960, 360, L0, { px: 64 });
  bigQ(ctx, 1700, 300, 170, C.redD, c7_P(t, 'By 1780', 'king'));
});
fx('pop', at('By 1780', 'loyal'), { gain: 0.3 });

// ---- L1 Charleston
sc('It captures', (ctx, t, lt, s) => { mapShot(ctx, lt, s, { lon: -79.0, lat: 33.6, z: 150 }, { lon: -79.6, lat: 32.9, z: 330 }, { fill: colFill(13), dots: [[...PL.charleston, 'Charleston', 'left']] }, (cam) => {
  const T = at('It captures', 'captures'); for (let i = 0; i < 4; i++) { const u = eout(win(t, T + i * 0.15, T + 1.2 + i * 0.15)), [x0, y0] = proj(cam, -77.6 + i * 0.25, 31.6 - i * 0.2), [x1, y1] = proj(cam, -79.75 + i * 0.12, 32.55 - i * 0.08); ship(ctx, lerp(x0, x1, u), lerp(y0, y1, u), 0.28, { flag: 'brit', dir: -1 }); }
  const [x, y] = proj(cam, ...PL.charleston); g(ctx, x, y, c7_P(t, 'It captures', 'charleston'), (c) => flagPole(c, 0, 0, 0.9, 'brit', 300));
  tag(ctx, 'CAPTURED', 1300, 900, c7_P(t, 'It captures', 'captures'), { px: 66, col: C.red, c: C.white }); });
});
fx('impact', at('It captures', 'charleston'), { gain: 0.3 });
sc(['It captures', 'five'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#C9DDE0', floor: '#D2B77E', sx: 300, sy: 200, n: 2 });
  flagPole(ctx, 1720, 1000, 1.2, 'brit', 520);
  army(ctx, 'cont', 820, 1070, { cols: 9, rows: 3, s: 1.45, pose: 'stand', jitter: 20 });
  const T = at('It captures', 'five'); counter(ctx, 820, 230, lerp(0, 5000, eout(win(t, s.a, T + 0.8))), 'AMERICAN SOLDIERS', 180, ghost(t, T), { post: '+' });
  stamp(ctx, 'CAPTURED', 1500, 480, c7_P(t, 'It captures', 'soldiers'), { px: 80 });
});
fx('count', at('It captures', 'five'), { gain: 0.3 }); fx('stamp', at('It captures', 'soldiers'), { gain: 0.35 });

// ---- L2 freedom promise (text only)
sc('Britain also promises', (ctx, t, lt, s) => { set(ctx, '#C9B59A', null, { rays: '#D6C4A6' });
  g(ctx, 960, 560, 1, (c) => { sheet(c, 0, 0, 1080, 840, { head: 'PROCLAMATION', px: 76, lines: 0 }); S(c, ell(-430, -330, 62), C.red, { lw: 5 }); crown(c, -430, -322, 0.28); flat(c, box(-420, -250, 840, 6), C.ink);
    big(c, 'FREEDOM', 0, -60, 190, c7_G(t, 'Britain also promises', 'freedom'), { c: C.redD });
    txt(c, 'to enslaved people', 0, 120, 74, { f: F.script, a: win(t, at('Britain also promises', 'enslaved'), at('Britain also promises', 'enslaved') + 0.4) });
    txt(c, 'who escape and join', 0, 220, 74, { f: F.script, a: win(t, at('Britain also promises', 'who'), at('Britain also promises', 'who') + 0.4) });
    for (let i = 0; i < 6; i++) flat(c, box(-380, 300 + i * 18, 760 - (i % 3) * 140, 6), C.grey); }, -0.015 + Math.sin(t * 0.8) * 0.01);
  flagBrit(ctx, 140, 160, 0.9);
});
fx('paper', at('Britain also promises', 'promises'), { gain: 0.3 });
sc(['Britain also promises', 'escape'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#F0C890', floor: '#B89A62', sx: 1500, sy: 380, sun: 1, n: 2, grass: false });
  hills(ctx, 760, '#C7A56A', 3, 60); torn(ctx, 850, '#B89A62', { seed: 5 });
  for (let i = 0; i < 3; i++) tent(ctx, 1340 + i * 200, 830 - i * 10, 1.05, C.white); flagPole(ctx, 1800, 830, 1.1, 'brit', 420);
  for (let k = 0; k < 6; k++) { const u = eout(win(lt, k * 0.25, 1.6 + k * 0.25)), y0 = 560 + k * 100, y1 = 800 + (k % 2) * 30, x1 = 1230 + (k % 3) * 30; for (let i = 0; i < 26; i++) { const q = i / 25; if (q > u) break; const x = lerp(-60, x1, q), y = lerp(y0, y1, q) - Math.sin(q * Math.PI) * (60 - k * 14); flat(ctx, ell(x, y, 11 - q * 5), [C.white, C.goldL, C.paper][k % 3]); } }
  tag(ctx, 'ESCAPE AND JOIN', 720, 200, pop(lt, 0.1), { px: 62 });
  big(ctx, 'THOUSANDS DO.', 720, 420, 145, c7_G(t, 'Britain also promises', 'thousands'), { c: C.redD });
});
fx('pop', at('Britain also promises', 'thousands'), { gain: 0.3 });

// ---- L3 betrayal
sc('And then, a betrayal', (ctx, t, lt, s) => { set(ctx, '#2D3346', null, { rays: '#3B4460', ra: 0.6, rx: 640, ry: 500 });
  bust(ctx, 'arnold', 640, 1680, 3.4, { look: 1, brows: 'angry', mouth: 'smirk', armR: 'chest' }, t);
  stamp(ctx, 'BETRAYAL', 1360, 520, c7_P(t, 'And then, a betrayal', 'betrayal'), { px: 130, col: C.red, fill: C.paper });
}, { trans: 'iris', ix: 640, iy: 460 });
fx('impact', at('And then, a betrayal', 'betrayal'), { gain: 0.4 });

// ---- L4 Arnold, West Point
sc('One of Washington', (ctx, t, lt, s) => { day(ctx, t, { sky: '#BBD3D6', floor: C.green, n: 3 }); tent(ctx, 1700, 860, 1.0); tent(ctx, 200, 860, 0.9);
  man(ctx, 'wash', 600, 1070, 2.0, { armR: [1.25, 0.2], armL: 'hip', mouth: 'smile' }, t);
  man(ctx, 'arnold', 1240, 1070, 2.0, { dir: -1, armR: 'salute', mouth: 'grin', brows: 'up' }, t);
  const B = c7_P(t, 'One of Washington', 'best'); burst(ctx, 930, 260, 150, B, C.gold); txt(ctx, 'BEST', 930, 250, 70 * B, { f: F.slab, c: C.redD, a: clamp(B) }); for (let i = 0; i < 3; i++) star(ctx, 860 + i * 70, 330, 22 * B, C.white);
  tag(ctx, 'BENEDICT ARNOLD', 1240, 990, c7_G(t, 'One of Washington', 'benedict'), { px: 58, col: C.roy, c: C.white });
});
fx('ding', at('One of Washington', 'best'), { gain: 0.3 });
sc(['One of Washington', 'tries'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#C2D6CF', n: 2, sx: 300 });
  S(ctx, 'M900 640 Q1100 380 1500 360 Q1800 360 2000 420 L2000 700 L900 700Z', '#8A9A6A', { lw: 6 }); fort(ctx, 1480, 420, 0.75, { flag: 'usa' });
  const H = c7_P(t, 'One of Washington', 'hand'); if (H > 0) g(ctx, 1480, 320, H, (c) => { L(c, [[-60, -30], [-20, -80]], 4, C.ink); L(c, [[60, -30], [20, -80]], 4, C.ink); S(c, box(-130, -40, 260, 90, 6), C.paper, { lw: 5 }); txt(c, 'FOR SALE', 0, 6, 46, { f: F.slab, c: C.redD }); });
  sea(ctx, 620, t, { col: C.teal }); torn(ctx, 830, C.green, { seed: 6 });
  const gv = t > at('One of Washington', 'british');
  man(ctx, 'arnold', 560, 1060, 1.85, { armR: 'fwd', armL: 'hip', held: gv ? null : hPaper, mouth: 'smirk', look: -1 }, t);
  man(ctx, 'redcoat', 1080, 1060, 1.85, { dir: -1, armR: 'fwd', held: gv ? hPaper : null, mouth: gv ? 'grin' : 'o' }, t);
  tag(ctx, 'WEST POINT', 1480, 560, c7_G(t, 'One of Washington', 'west'), { px: 54 });
});
fx('slap', at('One of Washington', 'british'), { gain: 0.3 });

// ---- L5 discovered, escapes, switches
sc('The plot', (ctx, t, lt, s) => { set(ctx, '#C8B48C', '#7A5638', { fy: 900 }); lantern(ctx, 1600, -260, 1.0);
  c7_boot(ctx, 760, 1040, 1.75, eout(win(lt, 0.1, 1.0)) * 170);
  stamp(ctx, 'DISCOVERED', 1340, 560, c7_P(t, 'The plot', 'discovered'), { px: 100 });
});
fx('stamp', at('The plot', 'discovered'), { gain: 0.35 });
sc(['The plot', 'escapes'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#BFD3DA', n: 2 }); sea(ctx, 640, t); ship(ctx, 1560, 770, 0.9, { flag: 'brit', dir: -1 }); sea(ctx, 860, t + 3, { col: C.tealD }); c7_land(ctx, 1000, '#B8A06A');
  const F_ = at('The plot', 'fights'), red = t > F_ + 0.1, x = lerp(260, 820, eio(win(lt, 0, s.d)));
  if (red) g(ctx, 1240, 420, c7_P(t, 'The plot', 'britain'), (c) => flagBrit(c, -90, -60, 1));
  man(ctx, 'arnold', x, 1050, 1.75, { walk: 15, armL: 'run', armR: 'run', sweat: !red, mouth: red ? 'grin' : 'o', mod: red ? { jac: C.red, lapel: C.white, leg: C.white } : {} }, t);
  const q = t - F_; if (q > -0.05 && q < 0.6) for (let i = 0; i < 6; i++) cloud(ctx, x + Math.cos(i) * 120 * (0.4 + q), 700 + Math.sin(i * 2) * 160 * (0.4 + q), 0.4, C.white, 1 - q / 0.6);
  tag(ctx, 'NOW FIGHTS FOR BRITAIN', 1240, 210, c7_P(t, 'The plot', 'fights'), { px: 56, col: C.red, c: C.white });
});
fx('whoosh', at('The plot', 'fights'), { gain: 0.3 });

// ---- L6 traitor
sc('To this day', (ctx, t, lt, s) => { day(ctx, t, { sky: '#D6E4E2', floor: '#C8BFA8', n: 2 }); for (let i = 0; i < 7; i++) house(ctx, 40 + i * 300, 860, 0.9, { smoke: false });
  chip(ctx, 'TO THIS DAY', pop(lt, 0.05), { col: C.roy });
  man(ctx, 'colonist', 600, 1070, 1.95, { armR: 'point', armL: 'hip', mouth: 'shout', brows: 'angry' }, t);
  man(ctx, 'colonist2', 1330, 1070, 1.95, { dir: -1, armR: 'chest', armL: 'shrug', mouth: 'o', eyes: 'wide', brows: 'up' }, t);
  bubble(ctx, 'You... you...', 960, 250, 760, 330, c7_P(t, 'To this day', 'calling'), { px: 60 });
});
fx('pop', at('To this day', 'calling'), { gain: 0.3 });
sc(['To this day', 'benedict'], (ctx, t, lt, s) => { set(ctx, '#E5D5B5', null, { rays: '#EFE3C9' });
  book(ctx, 960, 560, 1.7, [], []);
  g(ctx, 960, 560, 1.7, (c) => { txt(c, 'Benedict Arnold', -190, -150, 50, { f: F.script, max: 300 }); txt(c, '(noun)', -190, -96, 30, { c: C.soft }); for (let i = 0; i < 5; i++) flat(c, box(-320, -40 + i * 40, 240 - (i % 2) * 60, 5), C.greyL); txt(c, 'means:', 190, -150, 34, { c: C.soft }); });
  big(ctx, 'TRAITOR', 1290, 560, 120, c7_G(t, 'To this day', 'traitor'), { c: C.redD });
  tag(ctx, 'BENEDICT ARNOLD', 640, 960, c7_G(t, 'To this day', 'benedict'), { px: 50, col: C.roy, c: C.white });
}, { trans: 'up' });
fx('stamp', at('To this day', 'traitor'), { gain: 0.35 });

// ---- L7 Cornwallis
sc('In the south', (ctx, t, lt, s) => { day(ctx, t, { sky: '#C9DCCB', floor: '#C7B07A', sx: 1600, n: 2 }); palm(ctx, 160, 880, 1.3); palm(ctx, 1780, 880, 1.2); pines(ctx, 870, 6, 0.6, 3);
  const W = t > at('In the south', 'wins') - 0.05;
  man(ctx, 'cornwallis', 640, 1070, 2.1, { armR: W ? 'cheer' : 'hip', armL: 'hip', mouth: W ? 'grin' : 'smirk', hop: W ? 6 : 0 }, t);
  tag(ctx, 'LORD CORNWALLIS', 640, 990, c7_G(t, 'In the south', 'lord'), { px: 56, col: C.red, c: C.white });
  for (let i = 0; i < 3; i++) { const p = pop(t, at('In the south', 'wins') + i * 0.3); g(ctx, 1200 + i * 230, 420 + (i % 2) * 120, Math.max(p, 0.6), (c) => { flagBrit(c, -90, -60, 0.9); tick(c, 40, 140, 50, 1); }); }
  tag(ctx, 'WINS BATTLES', 1430, 820, c7_P(t, 'In the south', 'battles'), { px: 56 });
});
fx('success', at('In the south', 'wins'), { gain: 0.3 });
sc(['In the south', 'keeps'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#D8D0BE', floor: '#B4A276', n: 2, sx: 500 });
  const T = at('In the south', 'losing'), k = lerp(1, 0.3, eio(win(t, T - 0.2, T + 1.4)));
  army(ctx, 'redc', 960, 1080, { cols: 10, rows: 2, s: 1.75, pose: 'march', keep: k });
  for (let i = 0; i < 5; i++) { const q = t - (T + i * 0.22); if (q > 0 && q < 1.4) txt(ctx, '-1', 300 + i * 330 + hsh(i, 4) * 80, 560 - q * 160, 80, { f: F.slab, c: C.redD, a: 1 - q / 1.4 }); }
  tag(ctx, "CAN'T REPLACE THEM", 960, 200, c7_P(t, 'In the south', 'replace'), { px: 62, col: C.red, c: C.white });
});
fx('buzz', at('In the south', 'losing'), { gain: 0.2 });

// ---- L8 Virginia, Yorktown
sc('In 1781', (ctx, t, lt, s) => { const V = at('In 1781', 'virginia');
  mapShot(ctx, lt, s, { lon: -79.2, lat: 35.0, z: 105 }, { lon: -77.6, lat: 36.3, z: 135 }, () => ({ fill: Object.assign(colFill(13), t > V ? { va: C.gold } : {}), labels: t > V ? [[-78.9, 37.6, 'VIRGINIA', 66, C.ink]] : [] }), (cam) => {
    const h = mapRoute(ctx, cam, [[-80.6, 34.2], [-79.8, 36.0], [-77.9, 37.3], PL.yorktown], eio(win(t, at('In 1781', 'marches') - 0.2, V + 0.6)), { col: C.red });
    unit(ctx, 'redc', h[0], h[1] + 30, 0.9, 'march'); });
  chip(ctx, '1781', pop(lt, 0.05));
});
fx('whoosh', at('In 1781', 'marches'), { gain: 0.25 });
sc(['In 1781', 'digs'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#CFDDE0', floor: '#9C7A52', n: 2 });
  redoubt(ctx, 960, 900, 1.25);
  for (let i = 0; i < 3; i++) { const x = 450 + i * 520, a = Math.sin(t * 7 + i * 2); man(ctx, i === 1 ? 'redcoat2' : 'redcoat', x, 1070, 1.5, { armR: [0.6 + a * 0.45, 1.0 + a * 0.3], armL: [0.3 + a * 0.3, 1.4], held: c7_hShovel, mouth: 'grit' }, t + i);
    for (let k = 0; k < 3; k++) { const q = (t * 1.1 + k / 3 + i * 0.2) % 1; S(ctx, ell(x + 160 + q * 220, 960 - Math.sin(q * Math.PI) * 260, 16), C.brown, { lw: 3 }); } }
  tag(ctx, 'DIG IN', 960, 220, pop(t, at('In 1781', 'digs')), { px: 80 });
});
fx('thud', at('In 1781', 'digs'), { gain: 0.3 });
sc(['In 1781', 'tobacco'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#C5DCE0', n: 2, sx: 1600 }); sea(ctx, 560, t);
  ship(ctx, 1500, 700, 0.6, { flag: 'brit' }); for (let i = 0; i < 6; i++) house(ctx, 180 + i * 210, 760, 0.6, { col: shadeHex(brick[i % 5], 0.25), smoke: false });
  wharf(ctx, 760, t); flat(ctx, box(-80, 790, VW + 160, 400), '#C9B58F');
  for (let i = 0; i < 5; i++) c7_barrel(ctx, 260 + (i % 3) * 230 + (i > 2 ? 115 : 0), i > 2 ? 820 : 1060, i > 2 ? 0.9 : 1.05);
  tag(ctx, 'LITTLE TOBACCO PORT', 640, 220, c7_P(t, 'In 1781', 'tobacco'), { px: 56 });
  g(ctx, 1380, 1040, c7_G(t, 'In 1781', 'yorktown'), (c) => sign(c, 0, -280, 1.2, 'YORKTOWN', { px: 76, col: C.paper, c: C.ink }));
});
fx('pop', at('In 1781', 'yorktown'), { gain: 0.3 });

// ---- L9 sea at his back
sc('With the sea', (ctx, t, lt, s) => { day(ctx, t, { sky: '#BBD3D6', n: 3 }); sea(ctx, 640, t);
  const R = at('With the sea', 'royal'), u = eout(win(t, R - 0.4, R + 1.6));
  arrow(ctx, 1900, 580, lerp(1880, 1300, u), 600, u, { col: C.white, dash: 1, bend: 0.05, w: 10 });
  ship(ctx, lerp(2050, 1420, u), 760, 0.85, { flag: 'brit', dir: -1 }); sea(ctx, 900, t + 2, { col: C.tealD });
  c7_land(ctx, 760, '#A88E5E'); redoubt(ctx, 300, 800, 0.6);
  man(ctx, 'cornwallis', 560, 1070, 2.0, { dir: -1, armL: 'hip', armR: [1.3, 0.3], mouth: 'smile' }, t);
  arrow(ctx, 900, 470, 1220, 470, c7_P(t, 'With the sea', 'back'), { col: C.gold, w: 14, bend: 0 }); tag(ctx, 'THE SEA', 1060, 400, c7_P(t, 'With the sea', 'sea'), { px: 48 });
  tag(ctx, 'ROYAL NAVY', 1450, 200, c7_P(t, 'With the sea', 'royal'), { px: 60, col: C.red, c: C.white });
});
fx('swish', at('With the sea', 'royal'), { gain: 0.3 });
sc("That's the plan", (ctx, t, lt, s) => { set(ctx, '#E6D3AE', '#9C7A52', { fy: 880 }); tent(ctx, 1520, 880, 2.0, '#F2E9D6');
  chair(ctx, 760, 1050, 1.5); man(ctx, 'cornwallis', 760, 1010, 1.9, { sit: true, armR: 'fan', armL: 'hip', mouth: 'smirk', eyes: 'happy' }, t);
  S(ctx, box(1040, 830, 200, 26, 8), C.brownL, { lw: 4 }); L(ctx, [[1140, 850], [1140, 1050]], 14, C.brown); teacup(ctx, 1140, 826, 0.65);
  bubble(ctx, 'The navy|will come.', 1260, 300, 900, 420, pop(lt, 0.05), { px: 54, thought: true });
  stamp(ctx, '...ANYWAY', 1340, 720, c7_P(t, "That's the plan", 'anyway'), { px: 74, rot: -0.12 });
});
fx('tick', at("That's the plan", 'anyway'), { gain: 0.3 });

// ---- L11 Washington far away with Rochambeau
sc('Washington is far', (ctx, t, lt, s) => { mapShot(ctx, lt, s, 'eastcoast', { lon: -75.6, lat: 39.2, z: 78 }, { fill: colFill(13), dots: [[...PL.newyork, 'New York'], [...PL.yorktown, 'Yorktown', 'left']] }, (cam) => {
  const [a, b] = proj(cam, ...PL.newyork), [c, d] = proj(cam, ...PL.yorktown); flagPole(ctx, a, b, 0.45, 'usa', 240); flagPole(ctx, c, d, 0.45, 'brit', 240);
  const u = eio(win(t, at('Washington is far', 'far') - 0.1, at('Washington is far', 'far') + 0.7)); arrow(ctx, a - 40, b + 60, c + 50, d - 50, u, { col: C.gold, bend: -0.25 }); arrow(ctx, c + 50, d - 50, a - 40, b + 60, u, { col: C.gold, bend: 0.25 });
  tag(ctx, 'FAR AWAY', 1450, 640, c7_P(t, 'Washington is far', 'far'), { px: 64 }); });
});
sc(['Washington is far', 'french'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#CADCE4', floor: '#9DB77E', n: 2 });
  army(ctx, 'frw', 1240, 800, { cols: 9, rows: 2, s: 0.6, pose: 'stand' }); army(ctx, 'cont', 420, 800, { cols: 6, rows: 2, s: 0.6, pose: 'stand' });
  flagPole(ctx, 120, 820, 0.9, 'usa', 420); flagPole(ctx, 1800, 820, 0.9, 'fr', 420);
  man(ctx, 'wash', 640, 1070, 1.95, { armR: 'fwd', armL: 'hip', mouth: 'smile' }, t); man(ctx, 'rochambeau', 1260, 1070, 1.95, { dir: -1, armR: 'fwd', armL: 'hip', mouth: 'talk' }, t);
  tag(ctx, 'FRENCH ARMY', 1240, 470, c7_P(t, 'Washington is far', 'french'), { px: 50, col: C.white });
  tag(ctx, 'GENERAL ROCHAMBEAU', 1260, 990, c7_G(t, 'Washington is far', 'rochambeau'), { px: 52, col: C.roy, c: C.white });
});
fx('pop', at('Washington is far', 'rochambeau'), { gain: 0.3 });

// ---- L12 news + French fleet
sc('Then the news', (ctx, t, lt, s) => { day(ctx, t, { sky: '#D9E2CF', floor: '#A9BC82', n: 3, v: 6 });
  for (let i = 0; i < 6; i++) tree(ctx, ((i * 380 - t * 520) % 2280 + 2280) % 2280 - 180, 880, 0.9);
  flat(ctx, box(-80, 940, VW + 160, 60), '#C9B58F');
  horse(ctx, 900, 1000, 1.25, { gait: 'gallop', rider: 'cont', riderO: { armR: 'up', held: hLetter, mouth: 'shout' } });
  bubble(ctx, 'NEWS!', 1450, 300, 1100, 420, c7_P(t, 'Then the news', 'news'), { px: 90 });
});
fx('jump', at('Then the news', 'news'), { gain: 0.25 });
sc(['Then the news', 'big'], (ctx, t, lt, s) => { mapShot(ctx, lt, s, { lon: -70, lat: 27, z: 24 }, { lon: -71.5, lat: 29, z: 27 }, { fill: colFill(13) }, (cam) => {
  const u = eio(win(t, at('Then the news', 'sailing') - 0.2, at('Then the news', 'chesapeake') + 0.3)), h = mapRoute(ctx, cam, [[-62, 15.5], [-66, 23], [-72, 32], PL.capes], u, { col: C.roy });
  for (let i = 0; i < 5; i++) ship(ctx, h[0] + (i % 3 - 1) * 110, h[1] + 40 + Math.floor(i / 3) * 90 - (i % 2) * 40, 0.3, { flag: 'fr' });
  const [cx, cy] = proj(cam, -64, 15); tag(ctx, 'CARIBBEAN', cx, cy + 40, c7_P(t, 'Then the news', 'caribbean'), { px: 50 });
  const [bx, by] = proj(cam, ...PL.capes); tag(ctx, 'CHESAPEAKE BAY', bx - 310, by - 20, c7_P(t, 'Then the news', 'chesapeake'), { px: 50, col: C.gold });
  tag(ctx, 'BIG FRENCH FLEET', 1350, 170, c7_G(t, 'Then the news', 'fleet'), { px: 70, col: C.roy, c: C.white }); });
});
fx('whoosh', at('Then the news', 'sailing'), { gain: 0.25 });

// ---- L13 march south
sc('So Washington and', (ctx, t, lt, s) => { day(ctx, t, { sky: '#E6CFA2', floor: '#B98F5A', n: 2, v: 4 });
  for (let i = 0; i < 7; i++) tree(ctx, ((i * 330 - t * 160) % 2310 + 2310) % 2310 - 200, 860, 0.8, [C.gold, C.red, C.goldD][i % 3]);
  army(ctx, 'frw', 1180, 900, { cols: 9, rows: 2, s: 0.62, pose: 'march' }); army(ctx, 'cont', 600, 900, { cols: 8, rows: 2, s: 0.62, pose: 'march' });
  man(ctx, 'wash', 760, 1070, 1.75, { walk: 7, armL: 'march', armR: 'point', mouth: 'flat' }, t); man(ctx, 'rochambeau', 1180, 1070, 1.75, { walk: 7, armL: 'march', armR: 'march', mouth: 'smile' }, t + 0.3);
  tag(ctx, 'MARCH!', 960, 200, c7_P(t, 'So Washington and', 'march'), { px: 70 });
});
fx('boot', at('So Washington and', 'march'), { gain: 0.3 });
sc(['So Washington and', 'hundreds'], (ctx, t, lt, s) => { mapShot(ctx, lt, s, { lon: -74.8, lat: 39.6, z: 92 }, { lon: -75.8, lat: 38.8, z: 92 }, { fill: colFill(13), dots: [[...PL.newyork, ''], [...PL.yorktown, 'Yorktown', 'left']] }, (cam) => {
  const h = mapRoute(ctx, cam, [PL.newyork, PL.philadelphia, [-76.6, 39.3], [-76.7, 38.4], PL.yorktown], eio(win(lt, 0.1, s.d - 0.2)), { col: C.gold });
  unit(ctx, 'cont', h[0] - 20, h[1] + 30, 0.42, 'run'); unit(ctx, 'frw', h[0] + 30, h[1] + 40, 0.42, 'run');
  tag(ctx, 'HUNDREDS OF MILES', 1380, 170, pop(lt, 0.05), { px: 56 });
  tag(ctx, 'FAST', 1500, 860, c7_P(t, 'So Washington and', 'fast'), { px: 64, col: C.gold });
  bubble(ctx, 'Shh...', 380, 620, h[0] - 60, h[1] - 30, c7_P(t, 'So Washington and', 'quietly'), { px: 64 }); });
});
fx('swish', at('So Washington and', 'fast'), { gain: 0.3 });

// ---- L14 sea battle, mouth of the bay
sc('In September', (ctx, t, lt, s) => { day(ctx, t, { sky: '#C8D2D4', n: 3, sx: 960, sy: 200 }); sea(ctx, 640, t);
  const B = at('In September', 'beats'), u = eio(win(t, B, B + 1.5));
  ship(ctx, 470, 820, 1.0, { flag: 'fr' }); ship(ctx, 160, 760, 0.7, { flag: 'fr' });
  ship(ctx, 1440 + u * 300, 820, 1.0, { flag: 'brit', dir: -1, rot: u * 0.12 }); ship(ctx, 1760 + u * 200, 760, 0.7, { flag: 'brit', dir: -1 });
  for (let i = 0; i < 4; i++) { const q = (lt * 0.8 + i * 0.25) % 1; cloud(ctx, 760 + i * 130, 700 - q * 80, 0.35 + q * 0.3, '#ECE6DA', 1 - q); cloud(ctx, 1180 - i * 110, 690 - q * 70, 0.3 + q * 0.3, '#ECE6DA', (1 - q) * (1 - u)); }
  sea(ctx, 930, t + 1, { col: C.tealD });
  chip(ctx, 'SEPTEMBER', pop(lt, 0.05), { col: C.roy });
  tag(ctx, 'FRENCH FLEET WINS', 600, 330, c7_P(t, 'In September', 'beats'), { px: 54, col: C.white, c: C.roy });
});
fx('impact', at('In September', 'french'), { gain: 0.3 }); fx('success', at('In September', 'beats'), { gain: 0.25 });
sc(['In September', 'mouth'], (ctx, t, lt, s) => { mapShot(ctx, lt, s, { lon: -76.2, lat: 37.4, z: 300 }, { lon: -76.1, lat: 37.2, z: 380 }, { fill: colFill(13), dots: [[...PL.yorktown, 'Yorktown', 'left']] }, (cam) => {
  for (let i = 0; i < 5; i++) { const [x, y] = proj(cam, -75.97 + i * 0.02, 37.12 - i * 0.045); ship(ctx, x + 60, y, 0.34, { flag: 'fr' }); }
  const [a, b] = proj(cam, -75.6, 37.0), u = eout(win(lt, 0.2, 1.2)); arrow(ctx, a + 40, b, a + 360, b + 140, u, { col: C.red, bend: -0.3 });
  tag(ctx, 'MOUTH OF THE BAY', 1350, 200, pop(lt, 0.05), { px: 56 }); });
});

// ---- L15 no rescue
sc('No rescue', (ctx, t, lt, s) => { day(ctx, t, { sky: '#B9C4C8', n: 2, sx: 1500 }); sea(ctx, 640, t, { col: '#5C8A8C' }); c7_land(ctx, 700, '#A88E5E');
  man(ctx, 'cornwallis', 520, 1070, 2.05, { armR: [1.45, 0.05], armL: [1.2, 1.6], held: hTele, mouth: 'frown', brows: 'worry' }, t);
  stamp(ctx, 'NO RESCUE', 1340, 420, c7_P(t, 'No rescue', 'rescue'), { px: 110 });
});
fx('stamp', at('No rescue', 'rescue'), { gain: 0.4 });

// ---- L16 siege
sc('About seventeen', (ctx, t, lt, s) => { day(ctx, t, { sky: '#CBD9DC', floor: '#93AE72', n: 2 });
  army(ctx, 'cont', 500, 1080, { cols: 5, rows: 3, s: 1.5, pose: 'stand' }); army(ctx, 'frw', 1420, 1080, { cols: 5, rows: 3, s: 1.5, pose: 'stand' });
  flagPole(ctx, 120, 900, 0.8, 'usa', 400); flagPole(ctx, 1810, 900, 0.8, 'fr', 400);
  const T = at('About seventeen', 'seventeen'); counter(ctx, 960, 230, lerp(0, 17000, eout(win(t, s.a, T + 0.8))), 'TROOPS', 180, ghost(t, T));
  tag(ctx, 'AMERICAN', 520, 520, c7_P(t, 'About seventeen', 'american'), { px: 48, col: C.roy, c: C.white }); tag(ctx, 'FRENCH', 1400, 520, c7_P(t, 'About seventeen', 'french'), { px: 48 });
});
fx('count', at('About seventeen', 'seventeen'), { gain: 0.3 });
sc(['About seventeen', 'surround'], (ctx, t, lt, s) => { mapShot(ctx, lt, s, { lon: -76.55, lat: 37.22, z: 520 }, { lon: -76.53, lat: 37.22, z: 640 }, { fill: colFill(13), dots: [[...PL.yorktown, 'Yorktown', 'up']] }, (cam) => {
  const [x, y] = proj(cam, ...PL.yorktown), r = lerp(470, 220, eio(win(lt, 0, 1.3))), G_ = at('About seventeen', 'guns');
  for (let i = 0; i < 22; i++) { const a = Math.PI * 0.35 + i / 21 * Math.PI * 1.25, X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r * 0.8; unit(ctx, i % 2 ? 'frw' : 'cont', X, Y + 30, 0.34, 'aim', { dir: Math.cos(a) > 0 ? -1 : 1 }); if (t > G_ && i % 3 === 0) { const q = ((t - G_) * 1.4 + i * 0.3) % 1; cloud(ctx, X + (x - X) * 0.25 * q, Y + (y - Y) * 0.25 * q - 30, 0.18 + q * 0.2, C.white, 1 - q); } }
  tag(ctx, 'SURROUNDED', 1500, 900, pop(lt, 0.3), { px: 56, col: C.red, c: C.white }); });
});
fx('impact', at('About seventeen', 'guns'), { gain: 0.35 });
sc('Day and night', (ctx, t, lt, s) => { const N = Math.floor(lt * 1.6) % 2;
  if (N) night(ctx, t, { floor: '#41523F', mx: 1500, my: 200 }); else day(ctx, t, { sky: '#C9DCE0', floor: '#93AE72', sun: 1, sx: 1500, sy: 220, n: 2 });
  for (let i = 0; i < 2; i++) { const f = (lt * 1.6 + i * 0.5) % 1; cannon(ctx, 420 + i * 760, 1040 - i * 40, 1.9, { fire: f }); unit(ctx, i % 2 ? 'frw' : 'cont', 120 + i * 760, 1040 - i * 40, 1.4, 'stand'); if (f < 0.9) cannonball(ctx, 420 + i * 760 + 600 + f * 1400, 800 - Math.sin(f * 2.5) * 500, 30); }
  const d = Math.min(9, 1 + Math.floor(lt * 3.2)); big(ctx, 'DAY ' + d, 380, 220, 120, pop(lt, 0.05), { c: N ? C.goldL : C.ink, plate: N ? C.night : C.white });
  tag(ctx, 'MORE THAN A WEEK', 1250, 300, c7_P(t, 'Day and night', 'more'), { px: 56 });
});
fx('thud', at('Day and night', 'day'), { gain: 0.3 }); fx('thud', at('Day and night', 'night'), { gain: 0.3 });

// ---- L18 surrender
sc('On October 19th', (ctx, t, lt, s) => { day(ctx, t, { sky: '#D6DEDB', floor: '#A99A6A', n: 2, sx: 1500 });
  redoubt(ctx, 1300, 960, 1.0); for (let i = 0; i < 4; i++) unit(ctx, 'redc', 1000 + i * 190, 760, 0.7, 'stand');
  const S_ = at('On October 19th', 'surrenders'), h = lerp(80, 420, eout(win(t, S_ - 0.3, S_ + 1.2)));
  L(ctx, [[1300, 720], [1300, 220]], 12, C.brown); flagW(ctx, 1306, 720 - h, 1.2, [C.white]);
  c7_cal(ctx, 480, 560, 1.35, 'OCTOBER', '19', '1781', { pt: c7_G(t, 'On October 19th', 'october'), pm: c7_G(t, 'On October 19th', '19th'), pb: c7_P(t, 'On October 19th', '1781'), rot: -0.04 });
  tag(ctx, 'CORNWALLIS SURRENDERS', 1300, 960, c7_P(t, 'On October 19th', 'surrenders'), { px: 54, col: C.white, c: C.redD });
});
fx('bell', at('On October 19th', 'surrenders'), { gain: 0.3 });
sc(['On October 19th', 'around'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#C8D8DA', n: 2 }); sea(ctx, 600, t); ship(ctx, 1550, 720, 0.6, { flag: 'brit', dir: -1 }); ship(ctx, 300, 700, 0.5, { flag: 'brit' }); flat(ctx, box(-80, 780, VW + 160, 400), '#B9A46E');
  army(ctx, 'redc', 780, 1080, { cols: 8, rows: 3, s: 1.3, pose: 'stand' });
  for (let i = 0; i < 3; i++) man(ctx, 'sailor', 1500 + i * 130, 1060 - i * 40, 1.0, { dir: -1, armR: 'down', mouth: 'flat' }, t + i);
  const k = Math.floor(clamp(lt / 3) * 14); for (let i = 0; i < k; i++) g(ctx, 960 + (hsh(i, 2) - 0.5) * 260, 1050 - (i % 4) * 14, 0.55, (c) => hMusket(c), (hsh(i, 3) - 0.5) * 0.5);
  const T = at('On October 19th', 'eight'); counter(ctx, 820, 240, lerp(0, 8000, eout(win(t, s.a, T + 0.8))), '', 180, ghost(t, T));
  tag(ctx, 'SOLDIERS AND SAILORS', 820, 400, c7_P(t, 'On October 19th', 'soldiers'), { px: 52 });
});
fx('count', at('On October 19th', 'eight'), { gain: 0.3 });

// ---- L19-23 the awkward surrender
sc('And even the surrender', (ctx, t, lt, s) => { day(ctx, t, { sky: '#D3DCD5', floor: '#A9BC82', n: 2 });
  army(ctx, 'redc', 330, 1080, { cols: 3, rows: 3, s: 1.6, pose: 'stand' }); army(ctx, 'cont', 1590, 1080, { cols: 3, rows: 3, s: 1.6, pose: 'stand', dir: -1 });
  for (let i = 0; i < 3; i++) { const q = (lt * 0.9 + i / 3) % 1; S(ctx, ell(820 + i * 140, 520 + q * 90, 12, 18), '#C5DEE0', { lw: 3 }); }
  big(ctx, 'AWKWARD.', 960, 380, 170, c7_G(t, 'And even the surrender', 'awkward'), { c: C.plum });
  txt(ctx, '...cough', 960, 860, 50, { f: F.script, c: C.soft, a: win(lt, 1.0, 1.5) });
});
fx('blip', at('And even the surrender', 'awkward'), { gain: 0.3 });
sc('Cornwallis says', (ctx, t, lt, s) => { set(ctx, '#EADCBA', '#9C7A52', { fy: 880, plain: true }); for (let i = 0; i < 6; i++) flat(ctx, box(-60 + i * 340, -60, 170, 940), 'rgba(160,120,70,0.10)');
  bust(ctx, 'cornwallis', 820, 1690, 3.2, { armR: 'chest', armL: 'down', mouth: 'wavy', eyes: 'shut', sweat: true, brows: 'worry' }, t);
  S(ctx, 'M380 1100 Q420 820 640 760 Q820 860 1000 760 Q1220 820 1260 1100Z', C.roy, { lw: 6 }); for (let i = 0; i < 4; i++) flat(ctx, box(470 + i * 190, 820, 50, 300), 'rgba(255,255,255,0.18)');
  bubble(ctx, "I'm... ill.", 1460, 330, 1060, 380, c7_P(t, 'Cornwallis says', 'ill'), { px: 72 });
  for (let i = 0; i < 2; i++) { const q = (lt * 0.7 + i * 0.5) % 1; txt(ctx, 'cough', 1300 + q * 160, 620 - q * 120 + i * 60, 52, { f: F.script, c: C.soft, a: 1 - q }); }
});
fx('blip', at('Cornwallis says', 'ill'), { gain: 0.25 });
sc(['Cornwallis says', 'sends'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#D3DCD5', floor: '#A9BC82', n: 2 }); tent(ctx, 260, 880, 1.8, '#F2E9D6');
  man(ctx, 'cornwallis', 330, 1000, 1.2, { armR: 'point', armL: 'chest', mouth: 'wavy', sweat: true }, t);
  man(ctx, 'ohara', lerp(900, 1100, eout(win(lt, 0, 1.6))), 1070, 2.05, { walk: lt < 1.6 ? 6 : 0, armR: 'fwd', held: hSword, mouth: 'frown', brows: 'worry' }, t);
  tag(ctx, 'HIS DEPUTY', 1500, 260, c7_P(t, 'Cornwallis says', 'deputy'), { px: 56 });
  tag(ctx, "CHARLES O'HARA", 1100, 990, c7_G(t, 'Cornwallis says', 'charles'), { px: 56, col: C.red, c: C.white });
});
fx('pop', at('Cornwallis says', 'charles'), { gain: 0.3 });
sc("O'Hara tries", (ctx, t, lt, s) => { day(ctx, t, { sky: '#D6E0D8', floor: '#A9BC82', n: 2 }); army(ctx, 'redc', 300, 790, { cols: 6, rows: 2, s: 0.5 }); army(ctx, 'frw', 1620, 790, { cols: 6, rows: 2, s: 0.5, dir: -1 });
  man(ctx, 'ohara', 640, 1070, 2.0, { armR: 'fwd', held: hSword, mouth: 'flat', brows: 'worry' }, t);
  man(ctx, 'rochambeau', 1300, 1070, 2.0, { dir: -1, armR: [1.2, 1.9], armL: 'hip', mouth: 'flat', brows: 'up' }, t);
  sparkle(ctx, 1010, 640, 30 + Math.sin(t * 6) * 8, C.white);
  tag(ctx, 'THE FRENCH GENERAL', 1300, 990, c7_P(t, "O'Hara tries", 'french'), { px: 52, col: C.white, c: C.roy });
});
fx('swish', at("O'Hara tries", 'sword'), { gain: 0.3 });
sc(["O'Hara tries", 'points'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#DCE3D2', floor: '#A9BC82', n: 2 });
  man(ctx, 'ohara', 170, 1070, 1.8, { armR: 'fwd', held: hSword, mouth: 'o' }, t);
  man(ctx, 'rochambeau', 760, 1070, 2.0, { armR: 'point', armL: 'hip', mouth: 'talk' }, t);
  man(ctx, 'wash', 1560, 1070, 2.0, { dir: -1, armR: 'chest', mouth: 'o', eyes: 'wide' }, t);
  arrow(ctx, 1120, 420, 1360, 420, eout(win(lt, 0.1, 0.6)), { col: C.gold, bend: 0 });
  tag(ctx, 'WASHINGTON', 1560, 990, pop(lt, 0.3), { px: 52, col: C.roy, c: C.white });
});
fx('swish', at("O'Hara tries", 'points'), { gain: 0.3 });
sc('And Washington points', (ctx, t, lt, s) => { set(ctx, '#C9D6C4', '#A9BC82', { fy: 880, rays: '#D6E0D0' });
  man(ctx, 'wash', 560, 1070, 2.05, { armR: 'point', armL: 'hip', mouth: 'smile' }, t);
  man(ctx, 'lincoln', 1340, 1070, 2.05, { dir: -1, armR: 'chest', armL: 'shrug', mouth: 'o', eyes: 'wide', brows: 'up' }, t);
  arrow(ctx, 900, 400, 1130, 400, eout(win(t, at('And Washington points', 'points'), at('And Washington points', 'points') + 0.5)), { col: C.gold, bend: 0 });
  bubble(ctx, 'Me?', 1700, 260, 1440, 320, c7_P(t, 'And Washington points', 'own'), { px: 70 });
  tag(ctx, 'HIS DEPUTY', 1340, 990, c7_G(t, 'And Washington points', 'deputy'), { px: 56, col: C.roy, c: C.white });
});
fx('pop', at('And Washington points', 'deputy'), { gain: 0.3 });
sc('Because a deputy', (ctx, t, lt, s) => { set(ctx, '#E9D8A8', null, { rays: '#F2E3BC' });
  const H = at('Because a deputy', 'surrenders'), gv = t > H + 0.3;
  man(ctx, 'ohara', 560, 1070, 2.05, { armR: 'fwd', held: gv ? null : hSword, mouth: 'flat' }, t);
  man(ctx, 'lincoln', 1360, 1070, 2.05, { dir: -1, armR: 'fwd', held: gv ? hSword : null, mouth: gv ? 'smile' : 'flat' }, t);
  tag(ctx, 'DEPUTY', 560, 140, c7_P(t, 'Because a deputy', 'deputy'), { px: 58, col: C.red, c: C.white });
  tag(ctx, 'DEPUTY', 1360, 140, c7_P(t, 'Because a deputy', 'deputy', 1), { px: 58, col: C.roy, c: C.white });
  big(ctx, '=', 960, 160, 160, c7_P(t, 'Because a deputy', 'deputy', 1), { c: C.ink });
}, { trans: 'iris', ix: 960, iy: 600 });
fx('ding', at('Because a deputy', 'deputy', 1), { gain: 0.3 });

// ---- L24 the band, upside down
sc('The story goes', (ctx, t, lt, s) => { day(ctx, t, { sky: '#D8E0D2', floor: '#B8A878', n: 2 });
  for (let i = 0; i < 4; i++) { const x = 330 + i * 420; if (i % 2 === 0) { man(ctx, 'redcoat', x, 1070, 1.6, { armR: [0.9 + Math.sin(t * 14 + i) * 0.3, 1.4], armL: [0.9 + Math.sin(t * 14 + i + 3) * 0.3, 1.4], mouth: 'flat' }, t + i); drum(ctx, x + 50, 930, 0.9); } else man(ctx, 'redcoat2', x, 1070, 1.6, { armR: [1.25, 1.9], armL: [1.35, 1.8], held: c7_hFife, mouth: 'o', eyes: 'shut' }, t + i); }
  for (let i = 0; i < 7; i++) { const q = (t * 0.35 + i / 7) % 1; c7_noteM(ctx, 200 + i * 260 + Math.sin(t * 2 + i) * 30, 520 - q * 400, 0.9, i % 2 ? C.redD : C.ink); }
  tag(ctx, 'THE BRITISH BAND', 960, 120, c7_P(t, 'The story goes', 'band'), { px: 54 });
});
fx('ding', at('The story goes', 'played'), { gain: 0.25, f: 'G4' });
sc(['The story goes', 'called'], (ctx, t, lt, s) => { ctx.fillStyle = C.sea; ctx.fillRect(-60, -60, VW + 120, VH + 120);
  const u = eio(win(t, at('The story goes', 'turned'), at('The story goes', 'down') + 0.3));
  ctx.save(); ctx.translate(960, 540); ctx.rotate(Math.PI * u); ctx.scale(1.22, 1.22); ctx.translate(-960, -540); map(ctx, { lon: -38, lat: 38, z: 9.5 }, { fill: Object.assign(colFill(13), { gbr: C.red, fra: C.white }) }); ctx.restore();
  for (let i = 0; i < 4; i++) c7_noteM(ctx, 300 + i * 450, 200 + Math.sin(t * 3 + i) * 30, 0.8, C.ink);
  big(ctx, 'THE WORLD TURNED', 960, 170, 110, c7_G(t, 'The story goes', 'world'), { c: C.roy });
  big(ctx, 'UPSIDE DOWN', 960, 920, 120, c7_P(t, 'The story goes', 'upside'), { c: C.redD, rot: Math.PI * clamp((t - at('The story goes', 'down')) * 2) });
});
fx('whoosh', at('The story goes', 'turned'), { gain: 0.3 });

// ---- L25 Lord North
sc('In London', (ctx, t, lt, s) => { set(ctx, '#5E7A6A', '#6E4A32', { fy: 900, panel: '#4A6355' });
  g(ctx, 1450, 420, 1, (c) => { S(c, box(-230, -280, 460, 520, 8), C.brownL, { lw: 6 }); flat(c, box(-200, -250, 400, 460), '#9DB0BC'); c.save(); c.beginPath(); c.rect(-200, -250, 400, 460); c.clip(); for (let i = 0; i < 26; i++) { const q = (t * 1.4 + hsh(i, 1)) % 1; L(c, [[-200 + hsh(i, 2) * 420, -250 + q * 480], [-210 + hsh(i, 2) * 420, -210 + q * 480]], 4, C.royD, { solid: true }); } c.restore(); L(c, [[0, -250], [0, 210]], 10, C.brownL); L(c, [[-200, -20], [200, -20]], 10, C.brownL); });
  chip(ctx, 'LONDON', pop(lt, 0.05), { col: C.red });
  man(ctx, 'north', 700, 1070, 2.05, { armR: 'hold', armL: 'hold', held: hLetter, mouth: 'flat', brows: 'up' }, t);
  tag(ctx, 'THE PRIME MINISTER', 700, 990, c7_P(t, 'In London', 'prime'), { px: 54, col: C.white });
  tag(ctx, 'NEWS: YORKTOWN', 1450, 860, c7_P(t, 'In London', 'news'), { px: 50, col: C.red, c: C.white });
});
fx('paper', at('In London', 'hears'), { gain: 0.3 });
sc(['In London', 'reportedly'], (ctx, t, lt, s) => { set(ctx, '#3F5A4C', null, { rays: '#4E6A5A', rx: 700, ry: 460 });
  const O = at('In London', 'oh');
  bust(ctx, 'north', 700, 1720, 3.5, { armR: t > O ? 'head' : 'chest', armL: t > O ? 'head' : 'down', mouth: t > O ? 'o' : 'flat', eyes: t > O ? 'wide' : 'dot', mod: t > O ? { glasses: 0 } : {} }, t);
  if (t > O) { const q = t - O; c7_glasses(ctx, 760 + q * 80, 500 + q * q * 900, 2.0, q * 3); }
  bubble(ctx, "Oh God,|it's all over.", 1420, 330, 1000, 520, c7_P(t, 'In London', 'oh'), { px: 72 });
});
fx('error', at('In London', 'oh'), { gain: 0.3 });

// ---- L26 Treaty of Paris
sc('And it is.', (ctx, t, lt, s) => { set(ctx, '#B9C8DE', '#7A5638', { fy: 900, panel: '#9BAECB' });
  desk(ctx, 960, 900, 1400, { cloth: C.royD });
  sheet(ctx, 960, 560, 900, 700, { head: 'TREATY OF PARIS', px: 72, lines: 12, sign: 'J. Adams  B. Franklin' });
  for (let i = 0; i < 3; i++) { const p = pop(t, at('And it is.', 'treaty') + 0.3 + i * 0.35); if (p > 0) g(ctx, 700 + i * 260, 830, p, (c) => { S(c, starPath(0, 0, 50, 12, 0.82), C.red, { lw: 4 }); S(c, ell(0, 0, 30), C.redD, { lw: 0 }); }); }
  g(ctx, 1240 + Math.sin(t * 8) * 40, 760 + Math.cos(t * 6) * 10, 1.4, (c) => hQuill(c));
  chip(ctx, '1783', c7_P(t, 'And it is.', '1783'));
});
fx('stroke', at('And it is.', 'treaty'), { gain: 0.3 });
sc(['And it is.', 'united'], (ctx, t, lt, s) => { set(ctx, C.roy, null, { rays: '#3D6A9A', ra: 0.9 }); confetti(ctx, t, 50);
  flagUSA(ctx, 700, 520, 2.8);
  big(ctx, 'THE UNITED STATES', 960, 200, 120, c7_G(t, 'And it is.', 'united'), { c: C.navy });
  big(ctx, 'OF AMERICA', 960, 940, 130, c7_P(t, 'And it is.', 'america'), { c: C.redD });
  stamp(ctx, 'RECOGNISED', 1450, 560, pop(lt, 0.4), { px: 70, rot: 0.1 });
}, { punch: 0.3 });
fx('success', at('And it is.', 'united'), { gain: 0.35 });

// ---- L27-28 Washington resigns
sc('Then Washington does', (ctx, t, lt, s) => { set(ctx, '#E2C99A', '#9C7A52', { fy: 880 });
  const K = at('Then Washington does', 'shocks'), k = t > K;
  crowd(ctx, ['colonist', 'colonist2', 'merchant', 'woman', 'militia', 'lady'], 120, 1800, 1020, { rows: 2, n: 7, s: 1.15, arms: k ? ['head', 'up', 'shrug'] : ['down', 'hip'], mouth: k ? 'o' : 'smile', brows: k ? 'up' : 'flat', hop: k ? 9 : 0 });
  for (let i = 0; i < 4; i++) big(ctx, i % 2 ? '?!' : '!!', 280 + i * 450, 280 + (i % 2) * 70, 110, pop(t, K + i * 0.12), { c: C.redD });
  tag(ctx, 'SHOCK', 960, 160, c7_P(t, 'Then Washington does', 'shocks'), { px: 60, col: C.red, c: C.white });
});
fx('pop', at('Then Washington does', 'shocks'), { gain: 0.3 });
sc('He could probably', (ctx, t, lt, s) => { set(ctx, '#C99A86', '#7A3A30', { fy: 900, hang: C.redD });
  man(ctx, 'wash', 960, 1120, 2.3, { armR: 'hip', armL: 'hip', mouth: 'flat', look: 1, hat: null }, t);
  g(ctx, 960, 170 + Math.sin(t * 2.4) * 14, ghost(t, at('He could probably', 'king')) * 0.9, (c) => { crown(c, 0, 0, 1); sparkle(c, 140, -120, 30 + Math.sin(t * 7) * 8, C.white); });
  tag(ctx, 'KING WASHINGTON?', 960, 880, c7_P(t, 'He could probably', 'king'), { px: 64, col: C.gold });
});
fx('sparkle', at('He could probably', 'king'), { gain: 0.3 });
sc(['He could probably', 'instead'], (ctx, t, lt, s) => { set(ctx, '#D8CBB0', '#8A6243', { fy: 880, panel: C.stoneD });
  man(ctx, 'colonist2', 1280, 1000, 1.6, { dir: -1, legs: false, noShadow: true, armR: 'fwd', mouth: 'o' }, t); man(ctx, 'merchant', 1600, 1000, 1.6, { dir: -1, legs: false, noShadow: true, armR: 'chest', mouth: 'o' }, t);
  desk(ctx, 1420, 760, 900, { cloth: C.greenD });
  const u = eio(win(t, at('He could probably', 'resigns') - 0.2, at('He could probably', 'resigns') + 0.6));
  man(ctx, 'wash', 560, 1070, 2.0, { armR: 'fwd', armL: 'down', hat: null, mouth: 'smile' }, t);
  g(ctx, lerp(900, 1180, u), lerp(560, 730, u), 1, (c) => { S(c, box(-110, -70, 220, 140, 4), C.white, { lw: 5 }); txt(c, 'COMMISSION', 0, -30, 26, { f: F.slab }); for (let i = 0; i < 3; i++) flat(c, box(-80, 0 + i * 18, 160, 5), C.grey); }, u * 0.3);
  stamp(ctx, 'RESIGNS', 960, 220, c7_P(t, 'He could probably', 'resigns'), { px: 110 });
});
fx('stamp', at('He could probably', 'resigns'), { gain: 0.35 });
sc(['He could probably', 'goes'], (ctx, t, lt, s) => { day(ctx, t, { sky: '#F0C590', floor: '#9DB77E', sun: C.gold, sx: 1500, sy: 420, n: 2 });
  farm(ctx, 1420, 880, 0.9); for (let i = 0; i < 3; i++) tree(ctx, 1800 - i * 80, 880, 0.8);
  man(ctx, 'washcivil', lerp(380, 760, eio(win(lt, 0, s.d))), 1070, 1.9, { walk: 6, armL: 'march', armR: 'wave', mouth: 'smile', hat: 'tricorne', hatc: C.dark }, t);
  tag(ctx, 'HOME TO THE FARM', 900, 200, c7_P(t, 'He could probably', 'home'), { px: 60 });
});

// ---- L29 King George
sc('King George reportedly', (ctx, t, lt, s) => { set(ctx, '#B8574A', '#6E3A30', { fy: 900, panel: C.goldD });
  man(ctx, 'george', 560, 1070, 2.05, { armR: 'fwd', armL: 'fwd', mouth: 'o', eyes: 'wide', brows: 'up' }, t);
  g(ctx, 1150, 560, 1, (c) => sheet(c, 0, 0, 620, 720, { head: 'GAZETTE', px: 64, lines: 0 }), 0.05 + Math.sin(t * 1.5) * 0.02);
  txt(ctx, 'WASHINGTON', 1150, 400, 62, { f: F.slab, max: 540 }); txt(ctx, 'RESIGNS!', 1150, 480, 76, { f: F.slab, c: C.redD });
  for (let i = 0; i < 7; i++) flat(ctx, box(900, 560 + i * 36, 480 - (i % 3) * 90, 7), C.grey);
  bubble(ctx, 'If he really|does that...', 1560, 220, 760, 300, c7_P(t, 'King George reportedly', 'if'), { px: 50 });
});
fx('paper', at('King George reportedly', 'king'), { gain: 0.3 });
sc(['King George reportedly', 'hell'], (ctx, t, lt, s) => { set(ctx, '#8E3A32', null, { rays: '#9E4A40', rx: 620, ry: 500 });
  bust(ctx, 'george', 620, 1720, 3.5, { armR: 'chest', mouth: 'wavy', brows: 'worry', eyes: 'shut', tilt: Math.sin(t * 7) * 0.06 }, t);
  bubble(ctx, "he'll be the|GREATEST MAN|in the world...", 1380, 430, 980, 560, c7_P(t, 'King George reportedly', 'greatest'), { px: 66 });
});
fx('sparkle', at('King George reportedly', 'greatest'), { gain: 0.25 });

// ==== PAYOFF ====
sc('So, back to the tea', (ctx, t, lt, s) => { set(ctx, '#E9D8B4', null, { rays: '#F3E6C8', ra: 1 });
  for (let i = 0; i < 2; i++) S(ctx, [[260 + i * 90, 380], [180 + i * 90, 440], [260 + i * 90, 500]], C.redD, { lw: 4 });
  teacup(ctx, 960, 900, 2.6 * (0.8 + 0.2 * eback(clamp(lt / 0.4))));
  big(ctx, 'BACK TO THE TEA', 1060, 200, 120, c7_G(t, 'So, back to the tea', 'tea'), { c: C.redD });
}, { trans: 'iris', ix: 960, iy: 700 });
fx('riser', at('So, back to the tea', 'so'), { gain: 0.25 });
sc('Why throw away', (ctx, t, lt, s) => { harbour(ctx, t, { night: 1, wy: 760 });
  ship(ctx, 760, 820, 1.25, { flag: 'brit' });
  for (let i = 0; i < 4; i++) teaDrop(ctx, 600 + i * 120, 600, 830, (lt * 0.9 + i * 0.45) % 2, 0.7, i);
  sea(ctx, 900, t + 2, { col: '#24425A' });
  bigQ(ctx, 1600, 330, 300, C.gold, pop(lt, 0.05));
  tag(ctx, 'THE CHEAPEST TEA IN AMERICA', 960, 980, c7_G(t, 'Why throw away', 'cheapest'), { px: 52, col: C.goldL });
});
fx('slap', at('Why throw away', 'throw'), { gain: 0.3 });
sc('Because it was never', (ctx, t, lt, s) => { set(ctx, '#BFD0B0', null, { rays: '#CBDABE' });
  c7_priceTag(ctx, 1040, 540, 1.6, 'PRICE', Math.sin(t * 1.4) * 0.04);
  cross(ctx, 1080, 540, 300, eout(win(t, at('Because it was never', 'price'), at('Because it was never', 'price') + 0.5)), C.red);
  big(ctx, 'NEVER', 960, 140, 110, c7_P(t, 'Because it was never', 'never'), { c: C.redD });
});
fx('erase', at('Because it was never', 'price'), { gain: 0.35 });
sc('It was about who', (ctx, t, lt, s) => { set(ctx, '#E2D4B6', '#B89A62', { fy: 900 });
  man(ctx, 'george', 520, 1070, 1.9, { armR: 'chest', armL: 'hip', mouth: 'shout', brows: 'angry' }, t);
  man(ctx, 'colonist', 1400, 1070, 1.9, { dir: -1, armR: 'chest', armL: 'hip', mouth: 'shout', brows: 'angry' }, t);
  big(ctx, 'WHO DECIDES?', 960, 210, 150, c7_G(t, 'It was about who', 'who'), { c: C.ink });
  bubble(ctx, 'ME!', 860, 470, 640, 520, pop(t, at('It was about who', 'decide')), { px: 64 }); bubble(ctx, 'ME!', 1080, 470, 1290, 520, pop(t, at('It was about who', 'decide') + 0.2), { px: 64 });
});
fx('pop', at('It was about who', 'decide'), { gain: 0.3 });
sc(['It was about who', 'few'], (ctx, t, lt, s) => { set(ctx, '#D7C59A', null, { rays: '#E3D3AC' });
  for (let i = 0; i < 3; i++) { const p = ghost(lt, 0.05 + i * 0.15); if (p > 0) coin(ctx, 520 + i * 300, 640 + (i % 2) * 60, 130 * p, { rot: Math.sin(t * 2 + i) * 0.2 }); }
  taxStamp(ctx, 1500, 600, 190, ghost(t, at('It was about who', 'tax')));
  big(ctx, 'A FEW PENNIES', 820, 220, 130, c7_G(t, 'It was about who', 'pennies'), { c: C.ink });
});
fx('coin', at('It was about who', 'pennies'), { gain: 0.35 });
sc(['It was about who', 'london'], (ctx, t, lt, s) => {
  flat(ctx, box(-60, -60, 1040, 1200), '#C98A7A'); flat(ctx, box(980, -60, 1000, 1200), '#9FB8CF');
  flat(ctx, box(-60, 900, 1040, 300), '#8E3A32'); flat(ctx, box(980, 900, 1000, 300), '#6E8AA6');
  man(ctx, 'george', 330, 1060, 1.75, { armR: [1.0, 1.4], armL: 'hip', held: hQuill, mouth: 'smirk' }, t);
  g(ctx, 700, 600, 1, (c) => { sheet(c, 0, 0, 380, 560, { head: 'THE RULES', px: 50, lines: Math.floor(4 + lt * 4) }); }, 0.04);
  ballot(ctx, 1580, 1000, 1.1, { label: 'VOTE' }); g(ctx, 1580, 590, 1, (c) => { curve(c, 'M-60 0 V-60 Q0 -120 60 -60 V0', 18, C.greyD); S(c, box(-80, 0, 160, 130, 12), C.gold, { lw: 5 }); flat(c, ell(0, 60, 16), C.ink); });
  man(ctx, 'colonist2', 1200, 1060, 1.7, { armR: 'shrug', armL: 'shrug', mouth: 'frown', brows: 'worry' }, t);
  for (let i = 0; i < 9; i++) L(ctx, [[980 + (i % 2) * 30, i * 130 - 60], [980 + ((i + 1) % 2) * 30, i * 130 + 70]], 14, C.white, { solid: true });
  tag(ctx, 'LONDON', 480, 160, c7_G(t, 'It was about who', 'london'), { px: 56, col: C.red, c: C.white });
  tag(ctx, 'COLONISTS', 1440, 160, c7_P(t, 'It was about who', 'colonists'), { px: 56, col: C.roy, c: C.white });
  stamp(ctx, 'NO VOTE', 1560, 870, c7_P(t, 'It was about who', 'no'), { px: 90 });
});
fx('stamp', at('It was about who', 'vote'), { gain: 0.35 });
sc('Thirteen colonies', (ctx, t, lt, s) => { const T = at('Thirteen colonies', 'thirteen'), n = Math.round(clamp((t - T + 0.1) / 1.0) * 13);
  mapShot(ctx, lt, s, 'colonies', { lon: -76.5, lat: 38.4, z: 66 }, { fill: colFill(n) }, (cam) => {
    counter(ctx, 1480, 620, n, 'COLONIES', 230, pop(lt, 0.05), { c: C.navy }); tag(ctx, 'DECIDED', 1480, 920, c7_P(t, 'Thirteen colonies', 'decided'), { px: 56, col: C.red, c: C.white }); });
});
fx('count', at('Thirteen colonies', 'thirteen'), { gain: 0.3 });
sc(['Thirteen colonies', 'principle'], (ctx, t, lt, s) => { set(ctx, '#EADCC0', null, { rays: '#F3E8D2' });
  const k = eback(win(t, at('Thirteen colonies', 'more') - 0.1, at('Thirteen colonies', 'more') + 0.6)), tilt = lerp(0, -0.22, k) + Math.sin(t * 2) * 0.01;
  c7_scale(ctx, 960, 1060, 1.0, tilt, (c, x, y) => { ballot(c, x, y - 2, 0.55, { label: 'VOTE' }); }, (c, x, y) => { teacup(c, x - 30, y - 4, 0.6, { steam: false }); g(c, x + 80, y - 60, 0.3, (k2) => c7_priceTag(k2, 0, 0, 1, '-5%')); });
  tag(ctx, 'PRINCIPLE', 960 - 410 * Math.cos(tilt), 1040 - 540 + 410 * Math.sin(-tilt) + 420, pop(lt, 0.05), { px: 56, col: C.roy, c: C.white });
  tag(ctx, 'DISCOUNT', 960 + 410 * Math.cos(tilt), 1040 - 540 - 410 * Math.sin(-tilt) + 420, c7_P(t, 'Thirteen colonies', 'discount'), { px: 52, col: C.goldL });
  big(ctx, 'WORTH MORE', 960, 160, 110, c7_P(t, 'Thirteen colonies', 'worth'), { c: C.roy });
});
fx('thud', at('Thirteen colonies', 'more'), { gain: 0.35 });

// ---- L35 Adams + coffee
sc('And the tea?', (ctx, t, lt, s) => { set(ctx, '#D9CBA9', '#7A5638', { fy: 900 }); candle(ctx, 1560, 760, 1.2);
  man(ctx, 'adams', 640, 1000, 2.05, { legs: false, noShadow: true, armR: [0.9, 1.6], held: hQuill, mouth: 'flat', look: 1 }, t);
  desk(ctx, 960, 780, 1500, {}); g(ctx, 1080, 700, 1, (c) => { S(c, box(-260, -150, 520, 230, 4), C.white, { lw: 5 }); txt(c, 'My dearest Abigail,', -40, -100, 44, { f: F.script, a: win(lt, 0.4, 0.9) }); for (let i = 0; i < 3; i++) flat(c, box(-220, -40 + i * 34, 380 * clamp(lt - 0.8 - i * 0.4), 5), C.grey); }, -0.04);
  teacup(ctx, 1560, 770, 0.6); bigQ(ctx, 1560, 500, 160, C.redD, pop(lt, 0.05));
  tag(ctx, 'JOHN ADAMS', 640, 960, c7_P(t, 'And the tea?', 'john'), { px: 56 });
  tag(ctx, 'TO HIS WIFE', 1080, 420, c7_P(t, 'And the tea?', 'wife'), { px: 50, col: C.roy, c: C.white });
});
fx('stroke', at('And the tea?', 'wrote'), { gain: 0.3 });
sc(['And the tea?', 'tea', 1], (ctx, t, lt, s) => { set(ctx, '#F1E6CC', null, { plain: true }); for (let i = 0; i < 11; i++) flat(ctx, box(-60, 90 + i * 90, VW + 120, 4), 'rgba(80,110,160,0.25)');
  teacup(ctx, 960, 760, 2.4);
  cross(ctx, 960, 620, 260, eout(win(t, at('And the tea?', 'given'), at('And the tea?', 'up') + 0.3)), C.red);
  big(ctx, 'Tea must be given up', 960, 190, 120, c7_G(t, 'And the tea?', 'must'), { f: F.script, c: C.ink });
});
fx('erase', at('And the tea?', 'given'), { gain: 0.3 });
sc(['And the tea?', 'coffee'], (ctx, t, lt, s) => { set(ctx, '#C9B08A', '#7A5638', { fy: 900 }); clock(ctx, 1500, 380, 190, 3, 0);
  man(ctx, 'adams', 720, 1070, 2.05, { armR: [1.0, 1.9], held: c7_hMug, mouth: 'smile', eyes: 'happy' }, t);
  tag(ctx, 'COFFEE', 1100, 260, c7_G(t, 'And the tea?', 'coffee'), { px: 64, col: C.brown, c: C.white });
  tag(ctx, 'EVERY AFTERNOON', 1500, 700, c7_P(t, 'And the tea?', 'every'), { px: 52 });
});
fx('pop', at('And the tea?', 'coffee'), { gain: 0.3 });
sc('Today, Americans', (ctx, t, lt, s) => { set(ctx, '#DCE6E3', '#B8C4BE', { fy: 940, plain: true });
  const u = Math.max(0.12, eout(win(t, at('Today, Americans', 'coffee'), at('Today, Americans', 'coffee') + 0.8))), v = Math.max(0.12, eout(win(t, at('Today, Americans', 'tea'), at('Today, Americans', 'tea') + 0.6)));
  S(ctx, box(560, 940 - 580 * u, 300, 580 * u + 10, 8), C.brown, { lw: 6 }); mug(ctx, 710, 935 - 580 * u, 1.25);
  S(ctx, box(1060, 940 - 160 * v, 300, 160 * v + 10, 8), C.green, { lw: 6 }); teacup(ctx, 1210, 935 - 160 * v, 1.25);
  txt(ctx, 'COFFEE', 710, 1000, 54, { f: F.slab }); txt(ctx, 'TEA', 1210, 1000, 54, { f: F.slab });
  chip(ctx, 'TODAY', pop(lt, 0.05), { col: C.roy }); big(ctx, 'AMERICANS DRINK', 1000, 150, 90, pop(lt, 0.1), { c: C.navy });
  tag(ctx, 'FAR MORE', 1500, 300, c7_P(t, 'Today, Americans', 'far'), { px: 56, col: C.gold });
});
fx('riser', at('Today, Americans', 'coffee'), { gain: 0.25 });
sc(['Today, Americans', 'coincidence'], (ctx, t, lt, s) => { set(ctx, '#D8CDE0', '#A895B4', { fy: 900, plain: true });
  portrait(ctx, 'adams', 420, 520, 230, { name: 'ADAMS' }); mug(ctx, 420, 1000, 0.7);
  big(ctx, 'COINCIDENCE?', 960, 170, 120, pop(lt, 0.05), { c: C.plum });
  const H_ = at('Today, Americans', 'historians');
  man(ctx, 'scholar', 1060, 1070, 1.6, { armR: 'point', armL: 'hip', mouth: t > H_ ? 'shout' : 'flat', brows: 'angry' }, t);
  man(ctx, 'scholar2', 1600, 1070, 1.6, { dir: -1, armR: 'talk', armL: 'shrug', mouth: t > H_ ? 'talk' : 'flat' }, t);
  bubble(ctx, 'YES!', 1060, 400, 1080, 520, pop(t, H_ + 0.3), { px: 54 }); bubble(ctx, 'NO!', 1640, 400, 1600, 520, pop(t, H_ + 0.6), { px: 54 });
  tag(ctx, 'HISTORIANS ARGUE', 1330, 980, c7_P(t, 'Today, Americans', 'argue'), { px: 48 });
});
fx('buzz', at('Today, Americans', 'argue'), { gain: 0.2 });

// ---- L37-38 France's bill
sc('One last thing', (ctx, t, lt, s) => { day(ctx, t, { sky: '#D6E2E6', n: 2 }); sea(ctx, 700, t);
  c7_land(ctx, 380, '#9DB77E'); S(ctx, 'M2000 1160 L2000 700 L1560 700 Q1460 780 1400 1160Z', '#B9A46E', { lw: 6 }); flagPole(ctx, 1700, 760, 0.8, 'usa', 380);
  c7_kingFr(ctx, 300, 1070, 1.8, { armR: 'cheer', armL: 'hip', mouth: 'grin' }, t);
  for (let i = 0; i < 5; i++) { const q = (lt * 0.7 + i * 0.2) % 1; bag(ctx, lerp(480, 1600, q), 820 - Math.sin(q * Math.PI) * 520, 0.75); }
  tag(ctx, 'ONE LAST THING', 960, 130, pop(lt, 0.05), { px: 56, col: C.white });
  tag(ctx, 'A FORTUNE', 1000, 940, c7_P(t, 'One last thing', 'fortune'), { px: 64, col: C.gold });
  tag(ctx, 'FRANCE', 300, 990, c7_P(t, 'One last thing', 'france'), { px: 48, col: C.roy, c: C.white });
});
fx('coin', at('One last thing', 'fortune'), { gain: 0.35 });
sc('And just eight', (ctx, t, lt, s) => { set(ctx, '#C9D3E6', '#8E9FBE', { fy: 900 });
  for (let i = 0; i < 8; i++) { const q = clamp(lt * 3.4 - i); if (q < 1) g(ctx, 960, 560, 1, (c) => c7_cal(c, 0, 0, 1.4, 'YEAR', String(i + 1), ''), -q * 1.2); }
  big(ctx, '8 YEARS LATER', 960, 160, 110, c7_G(t, 'And just eight', 'later'), { c: C.navy });
});
fx('paper', at('And just eight', 'eight'), { gain: 0.3 });
sc(['And just eight', 'bill'], (ctx, t, lt, s) => { set(ctx, '#B9C4DD', '#6E7FA0', { fy: 900, hang: C.roy });
  const L_ = at('And just eight', 'landed'), u = ein(win(t, L_ - 0.5, L_)), hit = t > L_;
  c7_kingFr(ctx, 960, 1080 + (hit ? 20 : 0), 1.7, { armR: hit ? 'up' : 'hip', armL: hit ? 'up' : 'hip', mouth: hit ? 'o' : 'smile', eyes: hit ? 'wide' : 'dot', brows: 'up' }, t);
  c7_receipt(ctx, 960, lerp(200, 430, u), 1.0, 370);
  if (hit && t - L_ < 0.5) burst(ctx, 960, 450, 200, 1 - (t - L_) * 2, C.white);
  tag(ctx, 'THE KING OF FRANCE', 960, 990, c7_P(t, 'And just eight', 'king'), { px: 56, col: C.roy, c: C.white });
});
fx('impact', at('And just eight', 'landed'), { gain: 0.4 });

// ---- L39 tease + subscribe
sc('That story is right here', (ctx, t, lt, s) => { set(ctx, '#2F5584', null, { rays: '#3D6A9A', ra: 0.8 });
  frame(ctx, 900, 470, 980, 560, (c) => { flat(c, box(-500, -300, 1000, 600), '#E9D8B4'); note(c, 0, 0, 0.95, { glow: 1 }); });
  big(ctx, 'How 1 Banknote Caught the King of France', 900, 940, 80, pop(lt, 0.2), { c: C.navy, max: 1500 });
  arrow(ctx, 1760, 160, 1480, 360, c7_P(t, 'That story is right here', 'right'), { col: C.gold, w: 16 });
  tag(ctx, 'RIGHT HERE', 1640, 110, c7_P(t, 'That story is right here', 'here'), { px: 48, col: C.goldL });
}, { trans: 'wipe' });
fx('ding', at('That story is right here', 'here'), { gain: 0.3 });
sc(['That story is right here', 'subscribe'], (ctx, t, lt, s) => { set(ctx, '#E9D8B4', '#C9B08A', { fy: 920, rays: '#F3E6C8' });
  man(ctx, 'wash', 280, 1070, 1.6, { armR: 'wave', mouth: 'smile' }, t); man(ctx, 'george', 1640, 1070, 1.6, { dir: -1, armR: 'wave', mouth: 'wavy', brows: 'worry' }, t);
  const p = pop(lt, 0.05); g(ctx, 960, 540, p, (c) => { S(c, box(-430, -110, 860, 220, 40), C.red, { lw: 8 }); txt(c, 'SUBSCRIBE', 60, 6, 120, { f: F.slab, c: C.white }); S(c, 'M-360 -50 L-360 50 L-280 0Z', C.white, { lw: 0 }); }, Math.sin(t * 2) * 0.02);
  big(ctx, 'ZORBLY', 960, 270, 130, c7_G(t, 'That story is right here', 'zorbly'), { c: C.navy });
  teacup(ctx, 760, 900, 0.6); mug(ctx, 1160, 900, 0.6);
}, { punch: 0.25 });
fx('success', at('That story is right here', 'subscribe'), { gain: 0.3 });

kitExport({ timeOffset: 1180 });
