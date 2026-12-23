// Chapter 5: The Battle He Overslept (Gaugamela, the eclipse, the gap, the treasure, Persepolis, Darius's end, the cloak)
setPH(__PH__); const DURATION = PH[PH.length - 1].e + 1.4;
const T = at;
// ---- chapter props (prefix c5_) ----
function c5_head(x, cy, R, o = {}) { const s = R / 44; const k = stick(x, cy + 150 * s + 120 * s + R * 0.96, s, { face: o.face || 'calm', beard: o.beard, hat: o.hat, arms: ['down', 'down'] }); const out = k.filter((q) => Math.max(...q.p.map((p) => p[1])) < cy + R * 1.6);
  out.push(st([[x - R * 2.6, 900], [x - R * 2.2, cy + R * 1.7], [x - R * 0.4, cy + R * 1.35]], 'contour')); out.push(st([[x + R * 0.4, cy + R * 1.35], [x + R * 2.2, cy + R * 1.7], [x + R * 2.6, 900]], 'contour')); return out; }
function c5_crown(x, y, s = 1, c = RED) { return [st([[x - 80 * s, y], [x - 95 * s, y - 110 * s], [x - 45 * s, y - 55 * s], [x, y - 130 * s], [x + 45 * s, y - 55 * s], [x + 95 * s, y - 110 * s], [x + 80 * s, y], [x - 80 * s, y]], 'contour', c)]; }
function c5_tiara(x, y, s = 1, c = INK) { return [st([[x - 70 * s, y], [x - 52 * s, y - 170 * s], [x + 52 * s, y - 170 * s], [x + 70 * s, y], [x - 70 * s, y]], 'contour', c), ln(x - 60 * s, y - 80 * s, x + 60 * s, y - 80 * s, 'detail', c === INK ? RED : c)]; }
function c5_bush(x, y, s = 1) { return [st(arcP(x, y, 50 * s, 40 * s, Math.PI, TAU), 'object'), st(arcP(x + 50 * s, y, 40 * s, 32 * s, Math.PI, TAU), 'object')]; }
function c5_cloud(x, y, r = 50, c = GREY) { const p = []; for (let i = 0; i <= 40; i++) { const a = i * 0.5, rr = r * (0.2 + i / 50); p.push([x + Math.cos(a) * rr * 1.4, y + Math.sin(a) * rr]); } return [st(p, 'detail', c, 0.6)]; }
function c5_car(x, y, s = 1) { return [...rect(x - 34 * s, y - 22 * s, 68 * s, 44 * s, 'detail'), ln(x - 34 * s, y + 22 * s, x - 70 * s, y + 46 * s, 'detail', RED), ln(x + 34 * s, y + 22 * s, x + 70 * s, y + 46 * s, 'detail', RED), ln(x, y + 22 * s, x, y + 70 * s, 'detail')]; }
function c5_chest(x, y, s = 1) { return [...rect(x - 220 * s, y - 220 * s, 440 * s, 220 * s, 'contour'), st(arcP(x, y - 220 * s, 220 * s, 110 * s, Math.PI, TAU), 'contour'), ln(x - 220 * s, y - 130 * s, x + 220 * s, y - 130 * s, 'detail'), ...rect(x - 30 * s, y - 160 * s, 60 * s, 60 * s, 'detail', RED)]; }
function c5_tablet(x, y, s = 1) { const out = [st([[x - 150 * s, y - 210 * s], [x + 150 * s, y - 210 * s], [x + 165 * s, y + 190 * s], [x - 160 * s, y + 200 * s], [x - 150 * s, y - 210 * s]], 'contour')]; for (let r = 0; r < 5; r++) for (let i = 0; i < 4; i++) { const xx = x - 110 * s + i * 52 * s + (r % 2) * 14 * s, yy = y - 160 * s + r * 58 * s; out.push(st([[xx, yy], [xx + 22 * s, yy + 8 * s], [xx, yy + 18 * s]], 'fine')); } return out; }
function c5_palace(x0, x1, y, h = 420) { return [...columnsRow(x0 + 40, x1 - 40, y, h, 7), st([[x0, y - h - 10], [x1, y - h - 10]], 'contour'), st([[x0 + 20, y - h - 60], [x1 - 20, y - h - 60], [x1, y - h - 10], [x0, y - h - 10], [x0 + 20, y - h - 60]], 'contour'), ln(x0 - 30, y, x1 + 30, y, 'contour')]; }
function c5_cloak(x, y, s = 1, c = RED) { return [st([[x - 260 * s, y], [x - 200 * s, y - 90 * s], [x - 60 * s, y - 120 * s], [x + 120 * s, y - 110 * s], [x + 250 * s, y - 70 * s], [x + 290 * s, y]], 'contour', c), ln(x - 300 * s, y, x + 330 * s, y, 'object', c), st([[x - 120 * s, y - 100 * s], [x - 90 * s, y - 20 * s]], 'fine', c), st([[x + 60 * s, y - 108 * s], [x + 90 * s, y - 20 * s]], 'fine', c)]; }
function c5_hourglass(x, y, s = 1, c = GREY) { return [ln(x - 110 * s, y - 300 * s, x + 110 * s, y - 300 * s, 'contour', c), ln(x - 110 * s, y, x + 110 * s, y, 'contour', c), st([[x - 90 * s, y - 300 * s], [x - 10 * s, y - 150 * s], [x - 90 * s, y]], 'object', c), st([[x + 90 * s, y - 300 * s], [x + 10 * s, y - 150 * s], [x + 90 * s, y]], 'object', c), st(arcP(x, y - 10 * s, 60 * s, 30 * s, Math.PI, TAU), 'detail', c)]; }
// top-down battle field (Gaugamela): Persian line top, Macedonian line bottom, Alexander's wedge (red) on the right
const C5PX = (i) => 260 + i * 108, C5MX = (i) => 520 + i * 110;
const c5_pers = (a, b) => { const o = []; for (let i = a; i < b; i++) o.push(...rect(C5PX(i), 230, 90, 50, 'object')); return o; };
const c5_darius = () => [circ(953, 330, 22, 22, 'detail'), st([[938, 314], [940, 286], [966, 286], [968, 314]], 'fine', RED), ...write('DARIUS', 953, 364, 30, { align: 'c' })];
const c5_mac = (a, b) => { const o = []; for (let i = a; i < b; i++) o.push(...rect(C5MX(i), 600, 90, 50, 'object')); return o; };
const c5_wedge = (x = 1620) => [st([[x - 50, 660], [x, 570], [x + 50, 660], [x - 50, 660]], 'contour', RED)];

chapterCard(5, 'The Battle|He Overslept', '331-330 BC');
// ---- the omen ----
page('Northern Iraq', (P) => {
  P.add(coast('mesop'), P.s, { speed: 2.4 });
  P.add([river('mesop', 'tigris'), river('mesop', 'euphrates')], P.s + 0.4, { speed: 2 });
  P.add(write('Northern Iraq', 1100, 320, 44, { align: 'c', c: GREY }), T('Northern Iraq', 'iraq') + 0.6);
  P.add(dot('mesop', 'gaugamela', 'GAUGAMELA', { side: 'r', cap: 60, r: 16 }), T('Northern Iraq', 'iraq'));
});
page('September, three', (P) => {
  P.add([...rect(660, 220, 600, 560, 'contour'), ln(660, 340, 1260, 340, 'contour'), ...[0, 1, 2, 3].map((i) => ln(740 + i * 150, 190, 740 + i * 150, 250, 'contour'))], P.s);
  P.add(write('SEPTEMBER', 960, 260, 60, { align: 'c', c: RED }), T('September, three', 'september'));
  const g = []; for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) g.push(circ(730 + i * 92, 400 + r * 90, 6, 6, 'fine', GREY)); P.add(g, T('September, three', 'september') + 0.5, { speed: 2 });
  P.add(write('331 BC', 960, 820, 80, { align: 'c', w: 6 }), T('September, three', 'three'));
});
page('Eleven nights', (P) => {
  const m = moon(1240, 460, 230, 1); P.add([m[0]], P.s);
  for (let i = 0; i < 11; i++) P.add([ln(200 + i * 40, 320, 200 + i * 40, 420, 'object')], T('Eleven nights', 'eleven') + i * 0.04, { speed: 2 });
  P.add(write('11 nights before', 400, 470, 50, { align: 'c', c: RED }), T('Eleven nights', 'nights'));
  P.add([...bird(1700, 160, 0.5, GREY), circ(380, 180, 6, 6, 'fine'), circ(1620, 820, 6, 6, 'fine'), circ(820, 760, 6, 6, 'fine')], T('Eleven nights', 'battle'));
  P.add(m.slice(1), T('Eleven nights', 'moon') - 0.2);
  P.add(write('dark', 1240, 760, 60, { align: 'c', c: RED }), T('Eleven nights', 'dark') - 0.3);
});
page('A lunar eclipse', (P) => {
  P.add(sun(300, 470, 110, RED), P.s);
  P.add([circ(960, 470, 120, 120, 'contour'), st([[1040, 380], [1600, 420]], 'fine', GREY), st([[1040, 560], [1600, 520]], 'fine', GREY)], P.s + 0.3);
  P.add(moon(1600, 470, 70, 1), P.s + 0.6);
  P.add(write('LUNAR ECLIPSE', 960, 760, 80, { align: 'c', w: 6 }), T('A lunar', 'eclipse') - 0.4);
});
page('In Babylon, the sky', (P) => {
  const z = (x, y, w, h) => rect(x - w / 2, y - h, w, h, 'contour');
  P.add([...z(560, 880, 700, 120), ...z(560, 760, 480, 110), ...z(560, 650, 260, 100)], P.s, { speed: 1.6 });
  P.add(write('Babylon', 560, 890, 36, { align: 'c', c: GREY }), T('In Babylon', 'babylon'));
  P.add(stick(560, 550, 0.75, { beard: true, robe: true, face: 'shock', arms: ['up', 'hold'], hold: 'scroll', hat: 'priest' }), T('In Babylon', 'sky'));
  P.add(write('sky watchers', 560, 120, 50, { align: 'c' }), T('In Babylon', 'watchers'));
  P.add(write('a sign', 1400, 150, 60, { align: 'c', c: RED }), T('In Babylon', 'sign') - 0.3);
  const cr = P.add(c5_crown(1400, 420, 1.3), T('In Babylon', 'sign'));
  P.drag(cr, T('In Babylon', 'king') - 0.1, { dy: 420, rot: 0.5, pivot: [1400, 380], dur: 0.8 });
  P.fx('thud', T('In Babylon', 'king') + 1.15, { gain: 0.3 });
});
page('Darius has had his men', (P) => {
  P.add(stick(1500, 880, 1.35, { hat: 'tiara', beard: true, face: 'smug', arms: ['point', 'hip'], dir: -1 }), P.s);
  P.add([st([[120, 760], [220, 700], [300, 760], [380, 680], [470, 760], [560, 720], [640, 760]], 'contour')], T('Darius has had', 'flatten') - 0.4);
  P.add(write('bump', 380, 600, 40, { align: 'c', c: GREY }), T('Darius has had', 'bump'));
  P.add([...c5_bush(200, 700, 1), ...c5_bush(520, 718, 1)], T('Darius has had', 'bush') - 0.3, { speed: 1.5 });
  P.add(arrowS(700, 720, 880, 720, { c: RED }), T('Darius has had', 'plain'));
  P.add([ln(920, 760, 1280, 760, 'contour')], T('Darius has had', 'plain') + 0.3);
  P.add(write('flat', 1100, 640, 50, { align: 'c' }), T('Darius has had', 'every'));
  P.add(write('GONE', 380, 220, 100, { align: 'c', c: RED, w: 7 }), T('Darius has had', 'bush') - 0.2, { speed: 1.5 });
});
page('So that about two hundred', (P) => {
  P.add([ln(100, 880, 1820, 880, 'contour')], P.s);
  P.add(write('200', 1450, 150, 180, { align: 'c', c: RED, w: 10 }), T('So that about', 'about'), { speed: 1.5 });
  const ch = P.add([...cart(420, 880, 1.15, { blades: true }), ...horse(1000, 880, 1.15, 1), ...stick(420, 755, 0.62, { hat: 'tiara', beard: true, face: 'angry', arms: ['reach', 'down'] })], T('So that about', 'two'), { speed: 3 });
  P.add(write('scythed chariots', 1450, 380, 54, { align: 'c' }), T('So that about', 'scythed'), { speed: 1.5 });
  P.drag(ch, T('So that about', 'charge') - 0.5, { dx: 420, dur: 0.6 });
  P.fx('whoosh', T('So that about', 'charge'), { gain: 0.35 });
});
page('Ancient writers claim', (P) => {
  P.add(crowd(140, 1780, 900, 10, 0.6, { rows: 2, hat: 'tiara' }), P.s, { speed: 3 });
  P.add(write('ancient writers', 480, 120, 44, { align: 'c', c: GREY }), T('Ancient writers claim', 'writers'));
  P.add(write('1,000,000', 480, 200, 110, { align: 'c', w: 7 }), T('Ancient writers claim', 'million') - 0.3);
  P.add([ln(200, 260, 760, 260, 'object', RED)], T('Ancient writers claim', 'modern'));
  P.add(write('modern historians', 1400, 120, 44, { align: 'c', c: GREY }), T('Ancient writers claim', 'historians'));
  P.add(write('50,000-100,000', 1400, 200, 90, { align: 'c', c: RED, w: 6, max: 760 }), T('Ancient writers claim', 'guess'), { speed: 2 });
});
page('Alexander has about forty', (P) => {
  P.add(crowd(980, 1800, 880, 9, 0.7, { rows: 3, hat: 'tiara' }), P.s, { speed: 3 });
  P.add(write('50,000-100,000', 1390, 160, 50, { align: 'c', c: GREY }), P.s + 0.3);
  P.add(crowd(150, 560, 880, 4, 0.7, { rows: 2, hat: 'helmet', pikes: 'level' }), T('Alexander has about', 'forty') - 0.3, { speed: 3 });
  P.add(write('40,000', 420, 200, 120, { align: 'c', c: RED, w: 7 }), T('Alexander has about', 'alexander'));
});
// ---- he oversleeps ----
page('And on the morning', (P) => {
  P.add([...bed(760, 860, 1.1), ...stick(500, 790, 1.0, { legs: 'lie', hat: 'diadem', face: 'sleep' })], P.s);
  P.add(sun(1650, 220, 70, RED), T('And on the morning', 'morning'));
  P.add(write('biggest battle', 1500, 420, 50, { align: 'c' }), T('And on the morning', 'biggest'));
  P.add(write('Plutarch', 300, 140, 44, { align: 'c', c: GREY }), T('And on the morning', 'life'), { speed: 1.5 });
  P.add(write('OVERSLEEPS', 960, 200, 90, { align: 'c', c: RED, w: 7 }), T('And on the morning', 'plutarch'), { speed: 1.5 });
  P.add(write('zzz', 760, 400, 90, { align: 'c', c: GREY, w: 5 }), T('And on the morning', 'oversleeps') - 0.2);
});
page('Parmenion has to call', (P) => {
  P.add([...bed(560, 860, 1.0), ...stick(320, 790, 0.9, { legs: 'lie', hat: 'diadem', face: 'sleep' }), ...write('zzz', 560, 520, 70, { align: 'c', c: GREY })], P.s, { pre: true });
  P.add(stick(1500, 880, 1.35, { hat: 'helmet', beard: true, face: 'shock', arms: ['up', 'hip'], dir: -1 }), P.s, { speed: 1.8 });
  P.add(write('Parmenion', 1500, 900 - 30, 40, { align: 'c', c: GREY }), T('Parmenion has', 'parmenion') + 0.3, { speed: 1.6 });
  P.add(speech(1000, 150, 380, 120, 'Alexander!', 46), T('Parmenion has', 'call'));
  P.add(speech(1000, 320, 240, 120, '!!', 60), T('Parmenion has', 'two'), { speed: 1.5 });
  P.add(speech(820, 490, 300, 130, '!!!', 70, { c: RED }), T('Parmenion has', 'three'));
});
page('How can you sleep', (P) => {
  P.add(c5_head(560, 460, 150, { face: 'worry', beard: true, hat: 'helmet' }), P.s);
  P.add(speech(980, 160, 820, 200, 'How can you sleep?', 60), T('How can you', 'how') + 0.2);
});
page('And Alexander smiles', (P) => {
  P.add(c5_head(1300, 460, 150, { face: 'happy', hat: 'diadem' }), P.s);
  P.add(write('smiles', 1300, 120, 50, { align: 'c', c: GREY }), T('And Alexander smiles', 'smiles'));
  P.add(speech(160, 220, 760, 220, 'We have won.', 76, { c: RED }), T('And Alexander smiles', 'we') - 0.3);
});
page('Darius is finally standing', (P) => {
  P.add(stick(1300, 880, 1.55, { hat: 'tiara', beard: true, face: 'angry', arms: ['hold', 'hip'], hold: 'spear' }), P.s);
  P.add(write('DARIUS', 1690, 420, 64, { align: 'c', w: 6 }), T('Darius is finally', 'darius') + 0.3);
  P.add([...arrowS(200, 700, 760, 700, { c: GREY, w: 'detail' }), ...write('ran at Issus', 480, 600, 40, { align: 'c', c: GREY })], T('Darius is finally', 'finally'));
  P.add([...cross(860, 700, 60), ln(1050, 880, 1550, 880, 'contour')], T('Darius is finally', 'finally') + 0.6);
  P.add(write('stands to fight', 600, 300, 64, { align: 'c', c: RED }), T('Darius is finally', 'is'), { speed: 1.5 });
});
// ---- the battle, top-down ----
page('The first of October', (P) => {
  P.add(write('1 October 331 BC', 960, 30, 50, { align: 'c', c: RED }), P.s);
  P.add([...c5_pers(0, 13), ...c5_darius()], P.s + 0.3, { speed: 2.6 });
  P.add(write('Persians', 150, 160, 40, { align: 'l', c: GREY }), T('The first of', 'battle'));
  P.add([...c5_mac(0, 8), ...c5_wedge(1620)], T('The first of', 'lines') - 0.3, { speed: 2.6 });
  P.add(write('Macedonians', 520, 680, 40, { align: 'l', c: GREY }), T('The first of', 'lines') + 0.3);
  P.add(arrowS(200, 190, 1720, 190, { c: GREY, w: 'fine', head: 18 }), T('The first of', 'four') - 0.3);
  P.add(write('4 miles', 960, 110, 44, { align: 'c' }), T('The first of', 'miles'));
  P.add([...c5_cloud(420, 470), ...c5_cloud(1000, 480), ...c5_cloud(1580, 470), ...c5_cloud(1700, 800)], T('The first of', 'dust') - 0.3, { speed: 1.8 });
});
page('The chariots charge', (P) => {
  const cs = P.add([...c5_car(850, 400), ...c5_car(1100, 400), ...c5_car(1350, 400)], P.s, { speed: 3 });
  P.drag(cs, T('The chariots', 'chariots') - 0.1, { dy: 140, dur: 0.45 });
  P.fx('whoosh', T('The chariots', 'charge'), { gain: 0.35 });
}, { keep: true });
page('And the Macedonian lines', (P) => {
  P.add([...c5_pers(0, 13), ...c5_darius(), ...c5_mac(0, 4), ...c5_wedge(1620)], P.s, { pre: true });
  const R = P.add(c5_mac(4, 8), P.s, { pre: true });
  P.add(c5_car(1030, 470), P.s);
  P.drag(R, T('And the Macedonian', 'lines'), { dx: 150, dur: 0.4 });
  P.add(arrowS(1030, 560, 1030, 880, { c: RED, w: 'detail' }), T('And the Macedonian', 'through') - 0.2, { speed: 2.4 });
  P.drag(R, T('And the Macedonian', 'and', 1) - 0.1, { dx: -150, dur: 0.4 });
});
page('Then Alexander rides', (P) => {
  P.add([...c5_pers(0, 13), ...c5_darius(), ...c5_mac(0, 8)], P.s, { pre: true });
  const w = P.add([...c5_wedge(1620), ...write('Alexander', 1620, 690, 36, { align: 'c', c: RED })], P.s, { pre: true });
  P.drag(w, T('Then Alexander rides', 'rides') - 0.1, { dx: 80, dur: 0.5 });
  P.drag(w, T('Then Alexander rides', 'further'), { dx: 60, dur: 0.5 });
});
page('The Persians slide', (P) => {
  P.add([...c5_pers(0, 7), ...c5_darius(), ...c5_mac(0, 8), ...c5_wedge(1760), ...write('Alexander', 1760, 690, 36, { align: 'c', c: RED })], P.s, { pre: true });
  const R = P.add(c5_pers(7, 13), P.s, { pre: true });
  P.add(arrowS(1300, 330, 1640, 400, { c: GREY, w: 'fine', bend: -0.2, head: 18 }), P.s + 0.1);
  P.drag(R, T('The Persians slide', 'slide'), { dx: 80, dur: 0.6 });
  P.add(write('stretches', 1500, 120, 50, { align: 'c', c: RED }), T('The Persians slide', 'line') - 0.3);
  P.drag(R, T('The Persians slide', 'stretches') - 0.1, { dx: 80, dur: 0.6 });
});
page('Until a gap opens', (P) => {
  P.add([...c5_pers(0, 7), ...tr(c5_pers(7, 13), 160, 0), ...c5_darius(), ...c5_mac(0, 8), ...c5_wedge(1760)], P.s, { pre: true });
  P.add(ringAround(1087, 255, 110, 70), P.s + 0.2);
  P.add(write('GAP', 1087, 420, 110, { align: 'c', c: RED, w: 8 }), T('Until a gap', 'gap'));
  P.add(write('middle', 1087, 125, 40, { align: 'c', c: GREY }), T('Until a gap', 'middle') - 0.3);
});
page('Alexander wheels his horsemen', (P) => {
  const H = horse(0, 0, 1.6, 1).anchor; const a = P.add([...horse(520, 880, 1.6, 1), ...stick(520 + H.saddle[0], 700, 1.1, { legs: 'sit', hat: 'helmet', face: 'angry', arms: ['hold', 'back'], hold: 'spear' })], P.s, { speed: 1.4 });
  P.add(write('horsemen', 1650, 500, 40, { align: 'c', c: GREY }), T('Alexander wheels', 'horsemen'));
  const tri = []; for (let r = 0; r < 4; r++) for (let i = 0; i <= r; i++) tri.push(circ(1650 - r * 34 + i * 68, 150 + r * 62, 18, 18, 'detail', RED)); P.add(tri, T('Alexander wheels', 'into') - 0.4, { speed: 1.8 });
  P.add(write('WEDGE', 1650, 420, 64, { align: 'c', c: RED }), T('Alexander wheels', 'wedge'));
  P.drag(a, T('Alexander wheels', 'drives') - 0.2, { dx: 560, dur: 0.7 });
  P.fx('impact', T('Alexander wheels', 'gap') - 0.4, { gain: 0.4 });
});
page('Straight at Darius', (P) => {
  P.add([...cart(1180, 880, 1.3), ...stick(1110, 740, 1.15, { hat: 'tiara', beard: true, face: 'shock', arms: ['up', 'up'] })], P.s, { speed: 1.4 });
  P.add(arrowS(160, 520, 860, 520, { c: RED, w: 'contour', head: 44 }), T('Straight at', 'at') - 0.4);
  P.add(write('DARIUS', 1240, 120, 80, { align: 'c', w: 6 }), T('Straight at', 'darius'));
});
page('And for the second time', (P) => {
  const d = P.add(stick(1300, 880, 1.5, { hat: 'tiara', beard: true, face: 'shock', legs: 'run', arms: ['up', 'back'], dir: -1 }), P.s);
  for (let i = 0; i < 3; i++) P.add([ln(1440 + i * 40, 600 + i * 90, 1620 + i * 40, 600 + i * 90, 'fine', GREY)], P.s + 0.4);
  P.add(write('2nd time', 500, 200, 90, { align: 'c', c: RED, w: 6 }), T('And for the second', 'second') - 0.3);
  P.drag(d, T('And for the second', 'darius') - 0.2, { dx: -1500, dur: 0.5 });
});
page('Or, as a Babylonian', (P) => {
  P.add(c5_tablet(400, 520, 1.3), P.s, { speed: 1.6 });
  P.add(write('Babylonian tablet', 400, 820, 40, { align: 'c', c: GREY }), T('Or, as a', 'tablet'));
  P.add(stick(1100, 880, 1.0, { hat: 'tiara', beard: true, face: 'sad', arms: ['reach', 'down'] }), T('Or, as a', 'puts'));
  for (let i = 0; i < 3; i++) P.add(stick(1440 + i * 130, 880, 0.75, { hat: 'tiara', legs: 'walk', face: 'none', dir: 1 }), T('Or, as a', 'abandoned') + i * 0.12, { speed: 2 });
  P.add(write('abandoned their king', 1300, 220, 56, { align: 'c', c: RED }), T('Or, as a', 'troops'), { speed: 1.5 });
});
page('The Persian Empire, more', (P) => {
  P.add(coast('east'), P.s, { speed: 2.6 });
  P.add(empire('east'), P.s + 0.4, { speed: 2.2 });
  P.add(write('200+ years', 1500, 120, 70, { align: 'c', c: RED }), T('The Persian Empire', 'two'));
  P.add([st([[800, 250], [770, 350], [830, 450], [780, 560], [840, 680]], 'contour', RED)], T('The Persian Empire', 'breaks') - 0.3, { speed: 1.5 });
  P.add(write('in an afternoon', 1500, 220, 44, { align: 'c' }), T('The Persian Empire', 'breaks'));
});
// ---- the treasure ----
page('And then comes the treasure', (P) => {
  P.add(c5_chest(960, 820, 1.4), P.s);
  P.add(write('TREASURE', 960, 120, 100, { align: 'c', c: RED, w: 7 }), T('And then comes', 'treasure') - 0.3);
});
page('At Susa he finds', (P) => {
  for (let i = 0; i < 6; i++) P.add(talent(450 + i * 200, 860, 1.2), P.s + i * 0.1, { speed: 2 });
  for (let i = 0; i < 4; i++) P.add(talent(550 + i * 200, 790, 1.2), P.s + 0.6 + i * 0.1, { speed: 2 });
  P.add(write('SUSA', 960, 120, 70, { align: 'c' }), T('At Susa', 'susa'));
  P.add(write('40,000', 960, 250, 160, { align: 'c', c: RED, w: 9 }), T('At Susa', 'forty'));
  P.add(write('talents of coins', 960, 460, 54, { align: 'c' }), T('At Susa', 'talents') - 0.3);
});
page('At Persepolis there', (P) => {
  P.add(c5_palace(220, 1100, 880, 440), P.s, { speed: 2.6 });
  P.add(write('PERSEPOLIS', 660, 140, 70, { align: 'c', w: 6 }), T('At Persepolis', 'persepolis'));
  P.add([...coins(1380, 860, 6, 1.4, RED), ...write('gold', 1380, 640, 50, { align: 'c', c: RED })], T('At Persepolis', 'much') - 0.3, { speed: 1.8 });
  P.add([...coins(1660, 860, 5, 1.2, GREY), ...write('silver', 1660, 640, 50, { align: 'c', c: GREY })], T('At Persepolis', 'gold'), { speed: 1.8 });
});
page('that moving it takes', (P) => {
  const m = []; for (let i = 0; i < 5; i++) m.push(...mule(260 + i * 250, 520, 1.4, 1)); const mg = P.add(m, P.s, { speed: 2 });
  P.add(write('10,000 pairs of mules', 760, 120, 60, { align: 'c', c: RED }), T('that moving', 'ten'));
  P.add(camel(1000, 880, 1.6, 1).concat(camel(1450, 880, 1.6, 1)), T('that moving', 'and') - 0.2, { speed: 3 });
  P.add(write('5,000 camels', 480, 720, 56, { align: 'c', c: RED }), T('that moving', 'five') - 0.5, { speed: 1.5 });
  P.drag(mg, T('that moving', 'pairs'), { dx: 260, dur: 0.6 });
});
page('Then, in three thirty', (P) => {
  P.add(c5_palace(440, 1480, 880, 460), P.s, { speed: 1.5 });
  P.add(write('330 BC', 960, 90, 80, { align: 'c', c: RED, w: 6 }), T('Then, in three', 'three'));
  P.add(write('great palace', 960, 892, 36, { align: 'c', c: GREY }), T('Then, in three', 'palace'));
  P.add([...flames(700, 380, 1.3, 3), ...flames(1220, 380, 1.3, 3)], T('Then, in three', 'burns') - 0.6, { speed: 1.4 });
  P.fx('whoosh', T('Then, in three', 'burns'), { gain: 0.3 });
});
page('Was it a drunken party', (P) => {
  P.add(stick(520, 880, 1.2, { face: 'happy', arms: ['cheer', 'down'], hold: 'cup', lean: 14, beard: true }), P.s);
  P.add(write('hic', 640, 250, 44, { align: 'c', c: GREY }), T('Was it a drunken', 'drunken'));
  P.add(stick(1180, 880, 1.3, { robe: true, face: 'smug', arms: ['cheer', 'down'], hold: 'torch' }), T('Was it a drunken', 'egged') - 0.3);
  P.add(write('Thais', 1290, 620, 50, { align: 'l' }), T('Was it a drunken', 'thais') - 0.3);
  P.add(write('Athenian', 1600, 420, 44, { align: 'c', c: GREY }), T('Was it a drunken', 'athenian'));
  P.add(write('?', 1600, 180, 160, { align: 'c', c: RED, w: 9 }), T('Was it a drunken', 'party'));
});
page('Or cold revenge', (P) => {
  P.add([...temple(420, 800, 0.9), ...col(flames(420, 450, 0.8, 3), GREY)], P.s, { speed: 2 });
  P.add(write('Athens', 420, 820, 44, { align: 'c' }), T('Or cold revenge', 'athens') - 0.4);
  P.add(write('burned by Persians', 420, 150, 40, { align: 'c', c: GREY }), T('Or cold revenge', 'persians'));
  P.add(arrowS(760, 560, 1180, 560, { c: RED }), T('Or cold revenge', 'hundred') - 0.4);
  P.add(write('150 years before', 970, 470, 40, { align: 'c', c: RED }), T('Or cold revenge', 'hundred'), { speed: 1.5 });
  P.add([...c5_palace(1260, 1760, 800, 320), ...flames(1510, 430, 0.8, 3)], T('Or cold revenge', 'revenge'), { speed: 2.6 });
  P.add(write('revenge?', 1510, 150, 56, { align: 'c', c: RED }), T('Or cold revenge', 'revenge') + 0.4);
});
page('The ancient writers disagree', (P) => {
  P.add([...stick(420, 880, 1.2, { beard: true, robe: true, face: 'angry', arms: ['point', 'hold'], hold: 'scroll' }), ...speech(560, 200, 330, 130, 'party!', 50)], P.s, { speed: 1.6 });
  P.add([...stick(1500, 880, 1.2, { beard: true, robe: true, face: 'angry', arms: ['point', 'hold'], hold: 'scroll', dir: -1 }), ...speech(1030, 200, 360, 130, 'revenge!', 50)], T('The ancient writers', 'disagree') - 0.5, { speed: 1.6 });
  P.add(write('?', 960, 430, 200, { align: 'c', c: RED, w: 10 }), T('The ancient writers', 'nobody'));
  P.add(col([...columnsRow(820, 1100, 880, 110, 4), ln(780, 880, 1140, 880, 'object')], GREY), T('The ancient writers', 'knows'), { speed: 1.6 });
  P.add(write('palace: gone', 960, 690, 44, { align: 'c', c: GREY }), T('The ancient writers', 'but'), { speed: 1.5 });
});
// ---- Darius's end ----
page('And Darius? He', (P) => {
  P.add(coast('east'), P.s, { speed: 2.8 });
  P.add(route('east', ['gaugamela', 'ecbatana', [58, 36], [64, 36.5]], { bend: 0.06 }), T('And Darius? He', 'running') - 0.6);
  P.add(write('Darius', 1180, 280, 50, { align: 'c' }), T('And Darius? He', 'darius'));
  P.add(write('EAST', 1500, 470, 70, { align: 'c', c: RED }), T('And Darius? He', 'east') - 0.3);
});
page('In July three thirty', (P) => {
  const H = horse(0, 0, 1.3, 1).anchor; const a = P.add([...horse(420, 880, 1.3, 1), ...stick(420 + H.saddle[0], 730, 0.95, { legs: 'sit', hat: 'diadem', face: 'angry', arms: ['point', 'hold'] })], P.s, { speed: 1.4 });
  P.add(write('July 330 BC', 1300, 140, 80, { align: 'c', c: RED, w: 6 }), T('In July three', 'july'));
  P.add([...cart(1550, 880, 1.0), ...write('?', 1550, 560, 100, { align: 'c', c: GREY })], T('In July three', 'finally') - 0.5, { speed: 1.6 });
  P.drag(a, T('In July three', 'catches') - 0.2, { dx: 500, dur: 0.7 });
});
page("He's too late", (P) => {
  P.add(c5_hourglass(960, 760, 1.3), P.s);
  P.add(write('too late', 960, 140, 70, { align: 'c', c: GREY }), T("He's too", 'late') - 0.3);
}, { quiet: true, maxSlow: 2 });
page("Darius's own nobles", (P) => {
  P.add(col(cart(560, 860, 1.4), GREY), P.s);
  P.add(write('wagon', 560, 880, 40, { align: 'c', c: GREY }), T("Darius's own", 'wagon') - 0.4);
  for (let i = 0; i < 3; i++) P.add(col(stick(1250 + i * 180, 860, 0.95, { hat: 'tiara', beard: i !== 1, legs: 'walk', face: 'none', dir: 1 }), GREY), T("Darius's own", 'nobles') + i * 0.2);
  P.add(write('Bessus', 1250, 330, 50, { align: 'c', c: GREY }), T("Darius's own", 'bessus') - 0.2);
  P.add(write('turned on their king', 960, 130, 56, { align: 'c', c: GREY }), T("Darius's own", 'turned'));
}, { quiet: true, maxSlow: 2 });
page('By the time Alexander', (P) => {
  P.add([...rot(c5_tiara(960, 850, 1.3, GREY), 1050, 850, 0.4), ln(560, 860, 1360, 860, 'object', GREY)], P.s);
  P.add(write('Darius is dead', 960, 240, 70, { align: 'c', c: GREY }), T('By the time', 'darius') - 0.3);
}, { quiet: true, maxSlow: 2 });
page('And he does something', (P) => {
  P.add(stick(960, 880, 1.6, { hat: 'diadem', face: 'sad', arms: ['down', 'down'], cape: 'red' }), P.s);
  P.add(write('?', 1400, 300, 160, { align: 'c', c: GREY, w: 8 }), T('And he does', 'nobody'));
}, { quiet: true, maxSlow: 2 });
page('He takes off his own cloak', (P) => {
  P.add(stick(420, 880, 1.4, { hat: 'diadem', face: 'sad', arms: ['reach', 'down'] }), P.s);
  P.add([ln(820, 880, 1780, 880, 'object', GREY)], P.s + 0.5);
  P.add(rot(c5_tiara(1720, 880, 0.6, GREY), 1760, 880, 0.4), P.s + 0.6);
  const ck = P.add(c5_cloak(760, 560, 0.9), T('He takes off', 'cloak') - 0.5);
  P.add(write('his own cloak', 760, 380, 50, { align: 'c', c: RED }), T('He takes off', 'cloak'));
  P.drag(ck, T('He takes off', 'lays') - 0.2, { dx: 480, dy: 320, dur: 1.3 });
}, { quiet: true, maxSlow: 2 });
page('Domino number five', (P) => {
  const s = 1.35, y = 760, X = (i) => 270 + i * 230;
  for (let i = 0; i < 4; i++) { P.add(rot(domino(X(i), y, s, '', { c: GREY }), X(i) + 47, y, 1.25), P.s, { pre: true }); P.add(write(DOMS[i], X(i), y + 40, 26, { align: 'c', c: GREY, max: 210 }), P.s, { pre: true }); }
  for (let i = 5; i < 7; i++) P.add([...domino(X(i), y, s), ...write('?', X(i), y + 40, 34, { align: 'c', c: GREY })], P.s, { pre: true });
  const d5 = P.add(domino(X(4), y, s), P.s);
  P.add(write(DOMS[4], X(4), y + 40, 30, { align: 'c', c: RED, max: 210 }), P.s + 0.3);
  P.drag(d5, T('Domino number five', 'five'), { rot: 1.25, pivot: [X(4) + 47, y], dur: 0.8 });
  P.fx('thud', T('Domino number five', 'five') + 1.2, { gain: 0.42 });
  P.add(write('Persian Empire', 700, 180, 64, { align: 'c' }), T('Domino number five', 'persian'));
  P.add(arrowS(1000, 220, 1240, 220, { c: RED }), T('Domino number five', 'belongs'));
  P.add(write('Alexander', 1450, 180, 64, { align: 'c', c: RED }), T('Domino number five', 'alexander') - 0.4);
});
page('But his own men', (P) => {
  P.add(crowd(140, 1000, 880, 6, 0.85, { rows: 2, hat: 'helmet' }), P.s, { speed: 1.8 });
  P.add(stick(1500, 880, 1.3, { hat: 'diadem', face: 'calm', arms: ['hip', 'down'], dir: -1 }), P.s + 0.5);
  P.add(write('his own men', 560, 140, 56, { align: 'c' }), T('But his own', 'men'));
  P.add(write('! ! !', 560, 280, 90, { align: 'c', c: RED, w: 7 }), T('But his own', 'notice') - 0.4);
});
page('Their king is beginning', (P) => {
  P.add(stick(560, 900, 1.5, { hat: 'diadem', face: 'smug', robe: 'red', arms: ['hip', 'hip'] }), P.s);
  P.add(write('their king', 560, 140, 50, { align: 'c', c: GREY }), T('Their king', 'king'));
  P.add([ln(880, 520, 1040, 520, 'contour', RED), ln(880, 580, 1040, 580, 'contour', RED)], T('Their king', 'dress') - 0.3);
  P.add(stick(1360, 900, 1.5, { hat: 'tiara', beard: true, face: 'smug', robe: 'red', arms: ['hip', 'hip'], dir: -1 }), T('Their king', 'dress'));
  P.add(write('the enemy', 1360, 140, 60, { align: 'c', c: RED }), T('Their king', 'enemy') - 0.4);
});
kitExport({ thumbnail: () => [...bed(560, 880, 1.2), ...stick(280, 800, 1.1, { legs: 'lie', hat: 'diadem', face: 'sleep' }), ...write('zzz', 560, 480, 90, { align: 'c', c: GREY }), ...write('HE OVERSLEPT', 1380, 200, 100, { align: 'c', w: 9, max: 900 }), ...write('GAUGAMELA', 1380, 360, 100, { align: 'c', w: 9, c: RED, max: 900 })] });
