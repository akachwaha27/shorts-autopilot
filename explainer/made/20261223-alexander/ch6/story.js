// Chapter 6: The River He Never Crossed (Persian ways, proskynesis, Philotas + Parmenion, Cleitus, Roxana, Hydaspes, Porus, Bucephalus, Hyphasis)
setPH(__PH__); const DURATION = PH[PH.length - 1].e + 1.4;
const T = at;
// ---- chapter props (prefix c6_) ----
function c6_throne(x, y, s = 1, d = 1) { const P = (a, b) => [x + a * s * d, y + b * s]; return [st([P(-80, 0), P(-80, -420)], 'contour'), st([P(-110, -420), P(-80, -450), P(-50, -420)], 'detail', RED), st([P(-80, -92), P(110, -92)], 'contour'), st([P(100, -92), P(100, 0)], 'object'), st([P(-80, -250), P(-30, -250), P(-30, -92)], 'detail')]; }
function c6_lips(x, y, s = 1) { return [st(qd([x - 70 * s, y], [x, y - 60 * s], [x + 70 * s, y]), 'object', RED), st(qd([x - 70 * s, y], [x, y + 60 * s], [x + 70 * s, y]), 'object', RED), ln(x - 60 * s, y, x + 60 * s, y, 'fine', RED)]; }
function c6_helmet(x, y, s = 1, c = GREY) { const R = 60 * s; return [st([[x - R, y], [x - R * 0.95, y - R * 0.6], [x - R * 0.3, y - R * 1.05], [x + R * 0.4, y - R * 1.03], [x + R * 0.95, y - R * 0.55], [x + R, y], [x - R, y]], 'object', c), st([[x - R * 0.5, y - R * 1.0], [x - R * 0.1, y - R * 1.6], [x + R * 0.7, y - R * 1.55], [x + R * 1.1, y - R * 1.1]], 'detail', c)]; }
function c6_cloak(x, y, s = 1, c = GREY) { return [st([[x - 160 * s, y], [x - 120 * s, y - 50 * s], [x + 130 * s, y - 60 * s], [x + 170 * s, y], [x - 160 * s, y]], 'object', c), st(qd([x - 90 * s, y - 50 * s], [x - 40 * s, y - 20 * s], [x - 10 * s, y - 56 * s]), 'fine', c), st(qd([x + 40 * s, y - 58 * s], [x + 80 * s, y - 20 * s], [x + 110 * s, y - 58 * s]), 'fine', c)]; }
function c6_crown(cx, cy, R, c = RED) { return [st([[cx - R * 0.72, cy], [cx - R * 0.8, cy - R * 0.64], [cx - R * 0.4, cy - R * 0.28], [cx, cy - R * 0.74], [cx + R * 0.4, cy - R * 0.28], [cx + R * 0.8, cy - R * 0.64], [cx + R * 0.72, cy], [cx - R * 0.72, cy]], 'detail', c)]; }
function c6_dog(x, y, s = 1, d = 1) { const P = (a, b) => [x + a * s * d, y + b * s]; return [st([P(-110, -90), P(-60, -110), P(60, -110), P(90, -100), P(95, -60), P(60, -50), P(-90, -50), P(-110, -70), P(-110, -90)], 'contour'), circ(...P(130, -140), 48 * s, 42 * s, 'contour'), st([P(110, -176), P(92, -220), P(132, -184)], 'object'), st([P(150, -178), P(168, -220), P(172, -170)], 'object'), circ(...P(150, -146), 5 * s, 5 * s, 'detail'), circ(...P(176, -128), 8 * s, 7 * s, 'detail'), arc(...P(150, -112), 18 * s, 10 * s, 0.3, 2.8, 'fine'),
  st([P(-80, -52), P(-86, 0)], 'object'), st([P(-50, -52), P(-44, 0)], 'object'), st([P(40, -52), P(36, 0)], 'object'), st([P(70, -52), P(78, 0)], 'object'), st([P(-108, -86), P(-150, -130), P(-160, -170)], 'object')]; }
function c6_rain(x0, x1, y0, y1, n) { const o = []; for (let i = 0; i < n; i++) { const x = x0 + hsh(i, 7) * (x1 - x0), y = y0 + hsh(i, 9) * (y1 - y0); o.push(ln(x, y, x - 18, y + 44, 'fine', GREY)); } return o; }
function c6_bolt(x, y, s = 1) { return [st([[x, y], [x - 60 * s, y + 120 * s], [x + 10 * s, y + 120 * s], [x - 60 * s, y + 260 * s]], 'contour', RED)]; }
function c6_bird(x, y, s = 1, c = INK) { return [st([[x - 40 * s, y - 14 * s], [x - 16 * s, y - 22 * s], [x, y], [x + 18 * s, y - 24 * s], [x + 44 * s, y - 16 * s]], 'object', c)]; }
function c6_heart(x, y, k = 4, c = RED) { const o = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * TAU; o.push([x + 16 * Math.pow(Math.sin(t), 3) * k, y - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * k]); } return [st(o, 'detail', c, 0.3)]; }
function c6_tumble(x, y, r) { const o = [circ(x, y, r, r, 'detail', GREY)]; for (let i = 0; i < 3; i++) o.push(st(arcP(x + (i - 1) * r * 0.3, y, r * 0.6, r * 0.8, i, i + 4.2), 'fine', GREY)); return o; }
// ---- the card ----
chapterCard(6, 'The River|He Never Crossed', '330-326 BC');
// 1. Great King of Persia
page('Alexander isn\'t just', (P) => {
  P.add(stick(520, 900, 1.55, { hat: 'diadem', face: 'smug', arms: ['hip', 'hip'] }), P.s, { speed: 1.4 });
  P.add(write('MACEDONIAN KING', 1300, 230, 64, { align: 'c' }), T('Alexander isn', 'macedonian'));
  P.add([st([[1000, 268], [1600, 262]], 'object', RED)], T('Alexander isn', 'anymore'));
  P.add(write('GREAT KING', 1300, 440, 100, { align: 'c', c: RED, w: 7 }), T('Alexander isn', 'great'));
  P.add(write('of Persia', 1300, 590, 70, { align: 'c' }), T('Alexander isn', 'persia'));
});
page('And he starts acting', (P) => {
  P.add(c6_throne(900, 880, 1.5), P.s, { speed: 1.4 });
  P.add(stick(900, 880, 1.45, { legs: 'sit', hat: 'diadem', face: 'smug', arms: ['hold', 'down'], hold: 'cup' }), P.s + 0.3);
  P.add(write('acting like it', 1480, 260, 60, { align: 'c', c: RED }), T('And he starts', 'acting'));
});
page('Persian robes.', (P) => {
  P.add(stick(330, 900, 1.15, { hat: 'diadem', robe: 'red', face: 'smug', arms: ['hip', 'down'] }), P.s);
  P.add(write('robes', 330, 370, 50, { align: 'c', c: RED }), T('Persian robes', 'robes'));
  P.add(crowd(720, 1110, 900, 4, 0.78, { hat: 'tiara' }), T('Persian robes', 'courtiers') - 0.3, { speed: 1.3 });
  P.add(write('courtiers', 915, 560, 50, { align: 'c' }), T('Persian robes', 'courtiers'));
  P.add(stick(1440, 900, 1.0, { hat: 'tiara', face: 'calm', arms: ['hold', 'down'], hold: 'spear' }), T('Persian robes', 'soldiers') - 0.2);
  P.add(stick(1700, 900, 1.0, { hat: 'helmet', face: 'calm', arms: ['hold', 'down'], hold: 'spear', dir: -1 }), T('Persian robes', 'beside') - 0.3);
  P.add(write('soldiers', 1570, 300, 50, { align: 'c' }), T('Persian robes', 'soldiers'));
  P.add(write('+', 1570, 560, 70, { align: 'c', c: RED }), T('Persian robes', 'beside'));
});
page('His veterans hate', (P) => {
  for (const [x, b] of [[520, true], [960, false], [1400, true]]) P.add(stick(x, 900, 1.2, { hat: 'helmet', beard: b, face: 'angry', arms: ['fold', 'fold'] }), P.s + (x - 520) / 900, { speed: 1.5 });
  P.add(write('HATE IT', 960, 150, 110, { align: 'c', c: RED, w: 8 }), T('His veterans', 'hate'));
  P.add(write('veterans', 960, 330, 46, { align: 'c', c: GREY }), T('His veterans', 'veterans') + 0.2);
});
// 2. proskynesis + the kiss
page('Then he asks for proskynesis', (P) => {
  P.add(c6_throne(1500, 900, 1.25, -1), P.s, { speed: 2 });
  P.add(stick(1500, 900, 1.2, { legs: 'sit', hat: 'diadem', face: 'smug', arms: ['hip', 'down'], dir: -1 }), P.s + 0.3);
  const g = P.add(stick(620, 900, 1.1, { hat: 'tiara', face: 'calm', arms: ['down', 'down'] }), P.s + 0.6);
  P.add(write('PROSKYNESIS', 900, 140, 90, { align: 'c', w: 6.5 }), T('Then he asks', 'proskynesis'));
  P.drag(g, T('Then he asks', 'bowing'), { rot: 1.45, pivot: [620, 900], dur: 0.7 });
  P.add(write('down to the floor', 900, 640, 46, { align: 'c', c: GREY }), T('Then he asks', 'custom'));
  P.add(arrowS(1180, 640, 1180, 760, { c: RED, w: 'detail', head: 22 }), T('Then he asks', 'floor') + 0.3);
});
page('To a Greek, you only bow', (P) => {
  P.add(temple(1350, 880, 1.15), P.s, { speed: 1.4 });
  P.add(stick(560, 900, 1.25, { legs: 'kneel', face: 'calm', arms: ['reach', 'reach'] }), T('To a Greek', 'greek') - 0.3);
  P.add(write('a Greek', 560, 330, 50, { align: 'c', c: GREY }), T('To a Greek', 'greek'));
  P.add(write('only to a god', 1350, 200, 64, { align: 'c', c: RED }), T('To a Greek', 'god') - 0.4);
});
page('The court historian', (P) => {
  P.add(stick(520, 900, 1.45, { face: 'angry', arms: ['hold', 'down'], hold: 'scroll' }), P.s);
  P.add(write('CALLISTHENES', 1250, 150, 80, { align: 'c', w: 6 }), T('The court historian', 'callisthenes'));
  P.add(write('court historian', 1250, 260, 44, { align: 'c', c: GREY }), T('The court historian', 'callisthenes') + 0.5);
  P.add(write('refuses', 900, 440, 54, { align: 'l', c: RED }), T('The court historian', 'refuses'));
  P.add(c6_lips(1400, 640, 1.6), T('The court historian', 'misses'));
  P.add(cross(1400, 640, 110), T('The court historian', 'kiss'));
  P.add(write("the king's kiss", 1400, 800, 44, { align: 'c', c: GREY }), T('The court historian', 'kiss') + 0.3);
});
page('Fine, he says', (P) => {
  const g = P.add([...stick(480, 900, 1.3, { face: 'smug', legs: 'walk', arms: ['hold', 'down'], hold: 'scroll' }), ...speech(200, 190, 620, 170, 'poorer by a kiss', 52)], P.s, { speed: 1.5 });
  P.drag(g, T('Fine, he says', 'away'), { dx: 640, dur: 0.8 });
});
page('Then it gets darker', (P) => {
  P.add(moon(960, 430, 170, 1), P.s);
  P.add(write('darker', 960, 700, 64, { align: 'c', c: GREY }), T('Then it gets', 'darker'));
}, { quiet: true });
// 3. Philotas + Parmenion (quiet pages)
page('His general Philotas', (P) => {
  P.add(c6_helmet(640, 640, 1.6), P.s);
  P.add(write('Philotas', 640, 340, 64, { align: 'c' }), T('His general Philotas', 'philotas'));
  P.add(write('accused of a plot', 640, 160, 54, { align: 'c', c: RED }), T('His general Philotas', 'accused'));
  P.add(write('put to death', 640, 720, 46, { align: 'c', c: GREY }), T('His general Philotas', 'death') - 0.2);
}, { quiet: true });
page('And then the general', (P) => {
  P.add(c6_helmet(1300, 640, 1.9), P.s + 0.2);
  P.add(write('old Parmenion', 1300, 340, 64, { align: 'c' }), T('And then the general', 'parmenion'));
  P.add(arrowS(1130, 560, 820, 560, { c: GREY, w: 'detail' }), T('And then the general', 'father'));
  P.add(write('father', 975, 480, 40, { align: 'c', c: GREY }), T('And then the general', 'father') + 0.3);
  P.add(write('killed as well', 1300, 720, 46, { align: 'c', c: GREY }), T('And then the general', 'killed'));
}, { keep: true, quiet: true });
page('The man who once said', (P) => {
  P.add(col(stick(560, 900, 1.45, { beard: true, hat: 'helmet', face: 'calm', arms: ['point', 'down'] }), GREY), P.s);
  P.add(col(speech(860, 220, 900, 200, 'If I were Alexander...', 56), GREY), T('The man who once', 'said'));
}, { quiet: true });
// 4. Cleitus at Maracanda (the PEAK)
page('Three twenty eight. Maracanda', (P) => {
  P.add(coast('central'), P.s, { speed: 2.2 });
  P.add(dot('central', 'maracanda', 'Maracanda', { side: 'r', cap: 46 }), T('Three twenty eight', 'maracanda'));
  P.add([river('central', 'euphrates'), river('central', 'tigris'), river('central', 'indus')], P.s + 0.5, { speed: 2 });
  P.add(dot('central', 'babylon', 'Babylon', { side: 'r', cap: 34, lc: GREY }), P.s + 0.8, { speed: 2 });
  P.add(route('central', ['babylon', 'bactra', 'maracanda'], { bend: 0.08 }), T('Three twenty eight', 'maracanda') - 0.6);
  P.add(write('328 BC', 1500, 130, 80, { align: 'c', c: RED }), T('Three twenty eight', 'three'));
  const [x, y] = proj('central', ...PL.maracanda); P.add(write('today: Samarkand', x + 24, y + 40, 38, { align: 'l', c: GREY }), T('Three twenty eight', 'samarkand'));
});
page('A banquet. Everyone', (P) => {
  P.add([ln(240, 720, 1680, 720, 'contour'), ln(300, 720, 300, 900, 'object'), ln(1620, 720, 1620, 900, 'object')], P.s, { speed: 1.5 });
  P.add(write('A BANQUET', 960, 120, 80, { align: 'c' }), T('A banquet', 'banquet'));
  for (const [x, l] of [[560, 14], [960, -12], [1360, 16]]) P.add(stick(x, 720, 0.95, { beard: x !== 960, face: 'happy', arms: ['cheer', 'down'], hold: 'cup', lean: l }), T('A banquet', 'everyone') - 0.4 + (x - 560) / 1400, { speed: 1.5 });
  P.add(write('drunk', 1560, 300, 64, { align: 'c', c: RED }), T('A banquet', 'drunk'));
  P.add(write('hic', 700, 330, 40, { align: 'c', c: GREY }), T('A banquet', 'drunk') + 0.4);
});
page('Black Cleitus', (P) => {
  P.add(stick(560, 900, 1.55, { beard: true, face: 'angry', arms: ['up', 'throw'] }), P.s);
  P.add(write('BLACK CLEITUS', 1300, 150, 84, { align: 'c', w: 6.5 }), T('Black Cleitus', 'cleitus'));
  P.add([circ(1060, 470, 60, 60, 'object'), circ(1060, 470, 16, 16, 'fine', RED)], T('Black Cleitus', 'saved') - 0.3);
  P.add(write('saved his life', 1160, 430, 54, { align: 'l', c: RED }), T('Black Cleitus', 'saved'));
  P.add(write('at the Granicus', 1160, 520, 40, { align: 'l', c: GREY }), T('Black Cleitus', 'granicus'));
  for (let i = 0; i < 3; i++) P.add([ln(700, 300 + i * 50, 800, 270 + i * 60, 'detail', RED)], T('Black Cleitus', 'shouting') + i * 0.1);
});
page('He mocks the Persian', (P) => {
  P.add(stick(500, 900, 1.35, { beard: true, face: 'angry', arms: ['point', 'down'] }), P.s);
  P.add(stick(1400, 900, 1.35, { hat: 'diadem', robe: 'red', face: 'angry', arms: ['hip', 'down'], dir: -1 }), P.s + 0.4);
  P.add(write('Persian robes', 1400, 270, 48, { align: 'c', c: GREY }), T('He mocks the Persian', 'robes'));
  P.add(arrowS(1400, 330, 1400, 620, { c: GREY, w: 'fine', head: 18 }), T('He mocks the Persian', 'robes') + 0.3);
  P.add(write('HA!', 850, 260, 90, { align: 'c', c: RED, w: 7 }), T('He mocks the Persian', 'king') - 0.2);
});
page('Alexander grabs a spear', (P) => {
  const a = stick(480, 900, 1.6, { hat: 'diadem', face: 'angry', arms: ['reach', 'back'] }), gd = stick(1500, 900, 1.45, { hat: 'helmet', face: 'shock', arms: ['hold', 'down'], dir: -1 });
  P.add(a, P.s, { speed: 1.4 }); P.add(gd, P.s + 0.3, { speed: 1.4 });
  const sp = P.add(held('spear', gd.anchor.hand, 1.45, -1, ARMS.hold), P.s + 0.6);
  P.add(write('a guard', 1500, 150, 50, { align: 'c', c: GREY }), T('Alexander grabs', 'guard') - 0.3);
  P.drag(sp, T('Alexander grabs', 'grabs'), { dx: a.anchor.hand[0] - gd.anchor.hand[0], dy: a.anchor.hand[1] - gd.anchor.hand[1], dur: 0.7 });
  P.fx('whoosh', T('Alexander grabs', 'grabs') + 0.6, { gain: 0.35 });
  P.add(write('!', 960, 200, 200, { align: 'c', c: RED, w: 10 }), T('Alexander grabs', 'spear') + 0.4);
});
page(['Alexander grabs', 'kills'], (P) => {
  P.add(c6_cloak(960, 760, 2.0), P.s, { speed: 0.8 });
  P.add([...held('cup', [1380, 760], 1.6, 1, ARMS.down)].map((k) => ({ ...k, c: GREY })), P.s + 0.8);
  P.add(write('Cleitus', 960, 360, 70, { align: 'c', c: GREY }), P.s + 0.4);
}, { quiet: true, maxSlow: 2 });
page('Then he tries to turn', (P) => {
  P.add(stick(960, 900, 1.4, { hat: 'diadem', face: 'sad', arms: ['hold', 'down'], hold: 'spear' }), P.s);
  P.add(stick(500, 900, 1.2, { face: 'shock', legs: 'walk', arms: ['reach', 'reach'] }), T('Then he tries', 'friends') - 0.3);
  P.add(stick(1420, 900, 1.2, { face: 'shock', legs: 'walk', arms: ['reach', 'reach'], dir: -1 }), T('Then he tries', 'friends'));
  P.add(write('friends', 500, 380, 44, { align: 'c', c: GREY }), T('Then he tries', 'friends') + 0.4);
  P.add(write('STOP!', 1450, 220, 80, { align: 'c', c: RED, w: 6 }), T('Then he tries', 'stop') - 0.2);
});
page('One writer says he lay', (P) => {
  P.add(tent(860, 880, 1.6), P.s);
  P.add(stick(760, 870, 0.55, { legs: 'lie', face: 'sleep' }), T('One writer', 'tent'));
  P.add(write('3 days', 1520, 260, 90, { align: 'c', c: GREY }), T('One writer', 'three'));
  P.add([st(arcP(1520, 760, 120, 34, 0, TAU + 0.2), 'object', GREY)], T('One writer', 'eat') - 0.4);
  P.add(write('no food', 1520, 820, 40, { align: 'c', c: GREY }), T('One writer', 'eat'));
}, { quiet: true, maxSlow: 2 });
page('The next year he marries', (P) => {
  P.add(stick(640, 900, 1.4, { hat: 'diadem', face: 'happy', arms: ['hold', 'down'] }), P.s);
  P.add(stick(1280, 900, 1.35, { robe: true, face: 'happy', arms: ['hold', 'down'], dir: -1 }), T('The next year', 'roxana') - 0.4);
  P.add(c6_heart(960, 430, 4.2), T('The next year', 'marries'));
  P.add(write('Roxana', 1280, 220, 70, { align: 'c' }), T('The next year', 'roxana'));
  P.add(write('Bactria', 1650, 520, 50, { align: 'c' }), T('The next year', 'bactria'));
  P.add(write('(Afghanistan)', 1650, 590, 36, { align: 'c', c: GREY }), T('The next year', 'afghanistan'));
});
// 5. India, the Hydaspes, Porus
page('And then, India', (P) => {
  P.add(coast('india'), P.s, { speed: 2.4 });
  P.add([river('india', 'indus')], P.s + 0.5);
  P.add(write('INDIA', 1450, 580, 110, { align: 'c', c: RED, w: 8 }), T('And then, India', 'india'));
});
page('May, three twenty six', (P) => {
  P.add([river('india', 'hydaspes')], P.s);
  P.add(dot('india', 'hydaspes', 'Hydaspes', { side: 'r', cap: 48 }), T('May, three', 'hydaspes'));
  P.add(write('May 326 BC', 420, 140, 70, { align: 'c', c: RED }), T('May, three', 'three'));
  const [x, y] = proj('india', ...PL.hydaspes); P.add(write('(Pakistan)', x + 24, y + 40, 38, { align: 'l', c: GREY }), T('May, three', 'pakistan'));
}, { keep: true });
page('On the far bank', (P) => {
  P.add([...waves(100, 1820, 680, 9, BLUE, 'detail'), ...waves(160, 1860, 740, 9, BLUE, 'detail')], P.s, { speed: 1.6 });
  P.add(elephant(1100, 600, 0.85, -1), P.s + 0.4);
  P.add(stick(1120, 600 - 295 * 0.85 + 92 * 0.75, 0.75, { legs: 'sit', hat: 'crown', face: 'calm', arms: ['hold', 'down'], hold: 'spear', dir: -1 }), T('On the far bank', 'porus'));
  P.add(write('King Porus', 1620, 200, 58, { align: 'c' }), T('On the far bank', 'porus') + 0.4);
  P.add(elephant(1560, 600, 0.55, -1), T('On the far bank', 'elephants'));
  P.add(elephant(680, 600, 0.55, -1), T('On the far bank', 'elephants') + 0.4);
  P.add(write('200?', 400, 780, 120, { align: 'c', c: RED, w: 8 }), T('On the far bank', 'two'));
  P.add(write('far bank', 400, 420, 40, { align: 'c', c: GREY }), T('On the far bank', 'far'));
});
page('Horses panic', (P) => {
  P.add(horse(620, 880, 1.3, 1, { rear: true }), P.s);
  P.add(elephant(1480, 880, 1.1, -1), P.s + 0.5);
  P.add(write('!', 980, 360, 130, { align: 'c', c: RED, w: 8 }), T('Horses panic', 'panic'));
  P.add([st(arcP(1000, 600, 46, 24, 0, TAU + 0.1), 'detail'), circ(1000, 600, 10, 10, 'detail')], T('Horses panic', 'sight'));
  for (let i = 0; i < 3; i++) P.add([st(qd([1180, 520 + i * 40], [1100, 490 + i * 40], [1040, 520 + i * 40]), 'fine', GREY)], T('Horses panic', 'smell') + i * 0.1);
  P.add(write("you can't cross", 960, 130, 64, { align: 'c', c: RED }), T('Horses panic', 'cant'));
});
page('So on a stormy night', (P) => {
  P.add(moon(1650, 170, 60, 1), P.s, { speed: 2 });
  P.add(c6_rain(150, 1850, 80, 520, 16), T('So on a stormy', 'stormy'), { speed: 3 });
});
page(['So on a stormy', 'thunder'], (P) => {
  P.add(c6_bolt(720, 90, 1.1), P.s, { speed: 1.5 });
  P.fx('thud', P.s + 0.3, { gain: 0.35 });
  const rv = []; for (let i = 0; i <= 30; i++) rv.push([1000 + Math.sin(i * 0.5) * 40, 80 + i * 28]);
  P.add([st(rv, 'object', BLUE), st(rv.map(([x, y]) => [x + 60, y]), 'object', BLUE)], P.s + 0.3, { speed: 2.5 });
  P.add(elephant(1500, 800, 0.5, -1), P.s + 0.6, { speed: 2 });
  const g = P.add(crowd(320, 660, 880, 4, 0.5, { hat: 'helmet' }), T('So on a stormy', 'noise'), { speed: 2.5 });
  P.add([...arrowS(130, 860, 130, 360, { c: RED, w: 'detail' }), ...write('18 miles', 170, 560, 56, { align: 'l', c: RED })], T('Alexander takes part', 'takes'), { speed: 1.6 });
  P.drag(g, T('Alexander takes part', 'army'), { dy: -470, dur: 0.5 });
  P.drag(g, T('Alexander takes part', 'upstream'), { dx: 830, dur: 0.5 });
}, { keep: true });
page(['Porus, a giant', 'a'], (P) => {
  P.add(elephant(820, 900, 1.45, 1), P.s);
  P.add(stick(780, 900 - 295 * 1.45 + 92 * 1.15, 1.15, { legs: 'sit', hat: 'crown', face: 'angry', arms: ['hold', 'down'], hold: 'spear' }), P.s + 0.6);
  P.add(write('GIANT', 1560, 200, 110, { align: 'c', c: RED, w: 8 }), T('Porus, a giant', 'giant'));
  P.add(write('keeps fighting', 1560, 400, 50, { align: 'c' }), T('Porus, a giant', 'fighting'));
  P.add(write('wounded', 1560, 560, 46, { align: 'c', c: GREY }), T('Porus, a giant', 'wounded'));
});
page('Brought before Alexander', (P) => {
  P.add(stick(1380, 900, 1.65, { face: 'calm', arms: ['down', 'down'], dir: -1 }), P.s);
  P.add(stick(480, 900, 1.25, { hat: 'diadem', face: 'calm', arms: ['point', 'down'] }), T('Brought before', 'alexander') - 0.2);
  P.add(write('Porus', 1500, 420, 50, { align: 'l', c: GREY }), P.s + 0.8);
  P.add(speech(140, 170, 820, 190, 'How do you want to be treated?', 42), T('Brought before', 'how'));
});
page('Like a king.', (P) => {
  P.add(speech(1000, 60, 760, 150, 'Like a king.', 70, { c: RED, tail: -1 }), P.s);
}, { keep: true });
page('And Alexander gives him back', (P) => {
  const a = stick(480, 900, 1.25, { hat: 'diadem', face: 'calm', arms: ['point', 'down'] });
  const R = 44 * 1.65, hy = 900 - 312 * 1.65, cy = hy - R * 0.68, hx = a.anchor.hand[0] + 30, hyy = a.anchor.hand[1] - 10;
  P.add([...a, ...stick(1380, 900, 1.65, { face: 'calm', arms: ['down', 'down'], dir: -1 }), ...speech(1000, 60, 760, 150, 'Like a king.', 70, { c: RED, tail: -1 })], P.s, { pre: true });
  const cr = P.add(c6_crown(hx, hyy, R), P.s);
  P.drag(cr, T('And Alexander gives', 'alexander'), { dx: 1380 - hx, dy: cy - hyy, dur: 0.8 });
  P.add(write('his kingdom', 960, 540, 60, { align: 'c', c: RED }), T('And Alexander gives', 'kingdom'));
  P.fx('ding', T('And Alexander gives', 'kingdom'), { gain: 0.3 });
});
page('But soon after, Bucephalus', (P) => {
  P.add(col(horse(860, 840, 1.6, 1), GREY), P.s);
  P.add(write('Bucephalus', 960, 140, 76, { align: 'c' }), T('But soon after', 'bucephalus'));
  P.add(write('about 30 years old', 1500, 600, 46, { align: 'c', c: GREY }), T('But soon after', 'thirty'));
}, { quiet: true, maxSlow: 2 });
page('Alexander founds a city', (P) => {
  P.add(walls(460, 1460, 880, 280, { gate: true }), P.s, { speed: 1.3 });
  P.add([ln(960, 600, 960, 330, 'object'), ...rect(960, 330, 200, 120, 'detail', RED)], T('Alexander founds', 'names') - 0.3);
  P.add(tr(horse(0, 0, 0.32, 1), 1050, 432), T('Alexander founds', 'horse'));
  P.add(write('BUCEPHALA', 960, 120, 96, { align: 'c', w: 7 }), T('Alexander founds', 'bucephala') - 0.3);
});
page('He also named a city after his dog', (P) => {
  P.add(c6_dog(600, 880, 1.7, 1), P.s);
  P.add([ln(1170, 880, 1170, 560, 'object'), ...rect(1010, 440, 320, 110, 'object')], T('He also named', 'city'));
  P.add(write('PERITAS', 1170, 470, 56, { align: 'c', c: RED }), T('He also named', 'peritas'));
  P.add(write('woof', 380, 330, 46, { align: 'c', c: GREY }), T('He also named', 'dog') + 0.3);
  P.add(stick(1560, 900, 1.2, { beard: true, face: 'happy', arms: ['up', 'down'], hold: 'scroll' }), T('He also named', 'plutarch') - 0.5);
  P.add(write('Plutarch', 1560, 300, 46, { align: 'c' }), T('He also named', 'plutarch'));
  P.add(write("it's true!", 1560, 200, 50, { align: 'c', c: RED }), T('He also named', 'true') - 0.3);
});
// 6. the Hyphasis
page('And now he wants to keep going', (P) => {
  P.add(coast('india'), P.s, { speed: 2.4 });
  P.add([river('india', 'hyphasis'), river('india', 'hydaspes'), river('india', 'indus')], P.s + 0.6, { speed: 1.6 });
  P.add(route('india', ['hyphasis', 'ganges'], { bend: 0.1 }), T('And now he wants', 'going'));
  P.add(dot('india', 'ganges', 'Ganges', { side: 'l', cap: 46 }), T('And now he wants', 'ganges'));
  P.add(arrowS(1620, 700, 1840, 560, { c: RED, w: 'detail' }), T('And now he wants', 'end') - 0.3);
  P.add(write('end of the world', 1500, 130, 60, { align: 'c', c: RED }), T('And now he wants', 'world') - 0.4);
});
page('At the river Hyphasis', (P) => {
  P.add(dot('india', 'hyphasis', 'Hyphasis', { side: 'r', cap: 46 }), T('At the river Hyphasis', 'hyphasis'));
  const [x, y] = proj('india', ...PL.hyphasis); P.add(write('(the Beas)', x + 24, y - 80, 38, { align: 'l', c: GREY }), T('At the river Hyphasis', 'beas'));
  P.add([ln(x + 20, y + 150, x + 170, y + 50, 'contour', RED)], T('At the river Hyphasis', 'stops') - 0.3);
  P.add(write('STOP', 600, 340, 110, { align: 'c', c: RED, w: 8 }), T('At the river Hyphasis', 'stops'));
}, { keep: true });
page('They\'ve marched for eight', (P) => {
  for (let i = 0; i < 4; i++) P.add(stick(560 + i * 300, 900, 1.05, { hat: 'helmet', face: 'sad', legs: 'walk', lean: 34, arms: ['low', 'down'], hold: i % 2 ? 'spear' : undefined }), P.s + i * 0.3, { speed: 1.4 });
  P.add(write('8 years', 400, 150, 100, { align: 'c', c: RED, w: 7 }), T('They\'ve marched', 'eight'));
  const d = []; for (let i = 0; i < 9; i++) d.push(ln(80 + i * 46, 900, 104 + i * 46, 900, 'detail', GREY)); P.add(d, T('They\'ve marched', 'thousands'));
  P.add(write('thousands of miles', 1300, 170, 56, { align: 'c' }), T('They\'ve marched', 'thousands'));
  P.add(write('exhausted', 1300, 290, 50, { align: 'c', c: GREY }), T('They\'ve marched', 'exhausted') - 0.2);
});
page('His officer Coenus', (P) => {
  P.add(stick(620, 900, 1.45, { hat: 'helmet', face: 'calm', arms: ['up', 'down'] }), P.s);
  P.add(write('Coenus', 620, 250, 60, { align: 'c' }), T('His officer', 'coenus'));
  P.add(crowd(1080, 1780, 900, 7, 0.75, { hat: 'helmet' }), T('His officer', 'everyone') - 0.5, { speed: 1.5 });
  P.add(speech(960, 140, 800, 190, 'We want to go home.', 56), T('His officer', 'we') - 0.1);
});
page('Alexander storms off', (P) => {
  P.add(tent(1500, 880, 1.3), P.s, { speed: 1.5 });
  const g = P.add(stick(420, 900, 1.25, { hat: 'diadem', face: 'angry', legs: 'walk', arms: ['fold', 'fold'] }), P.s + 0.2, { speed: 1.4 });
  P.drag(g, T('Alexander storms', 'his'), { dx: 1060, dur: 1.0 });
  P.add(write('sulks', 1500, 260, 60, { align: 'c', c: GREY }), T('Alexander storms', 'sulks'));
  P.add(write('3 DAYS', 620, 260, 110, { align: 'c', c: RED, w: 8 }), T('Alexander storms', 'three'));
});
page('Nobody comes to beg', (P) => {
  P.add(c6_tumble(700, 840, 50), P.s);
  P.add(write('nobody comes', 700, 560, 54, { align: 'c', c: GREY }), T('Nobody comes', 'nobody') + 0.3);
  P.add(write('chirp', 300, 760, 36, { align: 'c', c: GREY }), T('Nobody comes', 'beg'));
}, { keep: true });
page('The omens for the crossing', (P) => {
  P.add(stick(520, 900, 1.45, { hat: 'diadem', face: 'worry', arms: ['point', 'down'] }), P.s);
  for (let i = 0; i < 3; i++) P.add(c6_bird(1100 + i * 220, 380 + (i % 2) * 90, 1.3), T('The omens', 'omens') + i * 0.15);
  P.add(write('bad omens', 1320, 640, 70, { align: 'c', c: RED }), T('The omens', 'bad'));
});
page(['The omens', 'first'], (P) => {
  P.add([st(qd([1500, 860], [1500, 300], [960, 300]), 'contour', RED), st(qd([960, 300], [420, 300], [420, 760]), 'contour', RED), st([[380, 700], [420, 780], [460, 700]], 'contour', RED)], P.s);
  P.add(write('TURNS BACK', 960, 420, 90, { align: 'c', w: 6.5 }), T('The omens', 'turns') - 0.3);
  P.add(write('for the first time', 960, 560, 46, { align: 'c', c: GREY }), P.s + 0.3);
});
page('Not because an enemy', (P) => {
  P.add(stick(500, 900, 1.35, { hat: 'tiara', beard: true, face: 'angry', arms: ['hold', 'down'], hold: 'sword' }), P.s);
  P.add(write('an enemy', 500, 180, 54, { align: 'c' }), T('Not because', 'enemy'));
  P.add(cross(500, 560, 200), T('Not because', 'beat'));
  P.add([ln(960, 120, 960, 880, 'detail', GREY)], T('Not because', 'beat') + 0.4);
  P.add(crowd(1180, 1760, 900, 4, 0.95, { hat: 'helmet' }), T('Not because', 'own') - 0.5, { speed: 1.6 });
  P.add(write('his own men', 1470, 180, 54, { align: 'c' }), T('Not because', 'own'));
  P.add(write('NO', 1470, 300, 100, { align: 'c', c: RED, w: 8 }), T('Not because', 'no') - 0.2);
});
page('Domino number six', (P) => {
  const s = 1.35, y = 700;
  for (let i = 0; i < 5; i++) { const x = 270 + i * 230; P.add([...rot(domino(x, y, s, '', { c: GREY }), x + 35 * s, y, 1.25), ...write(DOMS[i], x + 10 * s, y + 22 * s, 16 * s, { align: 'c', c: GREY, max: 200 })], P.s, { pre: true }); }
  P.add([...domino(270 + 6 * 230, y, s), ...write('?', 270 + 6 * 230, y + 40, 34, { align: 'c', c: GREY })], P.s, { pre: true });
  const x6 = 270 + 5 * 230, d6 = P.add(domino(x6, y, s), P.s, { speed: 1.8 });
  P.add(write(DOMS[5], x6, y + 40, 26, { align: 'c', c: RED }), P.s + 0.4);
  P.drag(d6, T('Domino number six', 'number'), { rot: 1.25, pivot: [x6 + 47 * s, y], dur: 0.8 });
  P.fx('thud', T('Domino number six', 'number') + 1.25, { gain: 0.4 });
  P.add(write('never crossed', 960, 160, 80, { align: 'c', c: RED }), T('Domino number six', 'river'), { speed: 1.5 });
});
page('He had chosen the road home', (P) => {
  P.add([st([[640, 900], [900, 300]], 'contour'), st([[1280, 900], [1020, 300]], 'contour'), ln(960, 840, 960, 760, 'detail', GREY), ln(960, 660, 960, 600, 'detail', GREY), ln(960, 500, 960, 460, 'detail', GREY), ln(200, 300, 1720, 300, 'object', GREY)], P.s);
  P.add([ln(1500, 900, 1500, 520, 'object'), st([[1360, 470], [1700, 470], [1760, 520], [1700, 570], [1360, 570], [1360, 470]], 'object')], T('He had chosen', 'road'));
  P.add(write('HOME', 1540, 495, 54, { align: 'c', c: RED }), T('He had chosen', 'home'));
  P.add(stick(960, 300, 0.4, { face: 'none', legs: 'walk' }), T('He had chosen', 'chosen'));
});
page('It would be worse', (P) => {
  P.add(sun(1500, 250, 110, RED), P.s);
  P.add([st(qd([100, 760], [500, 600], [900, 760]), 'contour'), st(qd([700, 820], [1150, 640], [1820, 800]), 'contour'), st(qd([200, 900], [800, 820], [1400, 900]), 'object', GREY)], P.s + 0.4);
  for (let i = 0; i < 6; i++) P.add([circ(300 + i * 130, 880 - (i % 2) * 24, 10, 6, 'fine', GREY)], T('It would be', 'worse') - 0.6 + i * 0.1);
  P.add(write('worse than any battle', 640, 200, 64, { align: 'c', c: RED }), T('It would be', 'worse'));
});
kitExport({});
