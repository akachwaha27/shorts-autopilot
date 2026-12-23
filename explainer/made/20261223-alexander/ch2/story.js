// Chapter 2: King at Twenty (Aegae wedding, Philip killed, revolts, Thebes, Diogenes, the Hellespont spear)
setPH(__PH__); const DURATION = PH[PH.length - 1].e + 1.4;
const T = at;
// chapter props (prefixed)
const c2_head = (x, y, s) => [x, y - 312.24 * s]; // head centre of stick(x, y, s)
function c2_crown(x, y, w, c = RED, wd = 'detail') { const h = w * 0.55; return [st([[x - w / 2, y], [x - w / 2 - w * 0.06, y - h], [x - w / 4, y - h * 0.45], [x, y - h * 1.08], [x + w / 4, y - h * 0.45], [x + w / 2 + w * 0.06, y - h], [x + w / 2, y], [x - w / 2, y]], wd, c)]; }
function c2_flag(x, y, h, c = RED) { return [ln(x, y, x, y - h, 'object'), st([[x, y - h], [x + h * 0.5, y - h * 0.84], [x, y - h * 0.68]], 'detail', c)]; }
function c2_house(x, y, s = 1, c = INK) { const w = 220 * s, h = 170 * s; return [...rect(x - w / 2, y - h, w, h, 'contour', c), st([[x - w / 2 - 20 * s, y - h], [x, y - h - 130 * s], [x + w / 2 + 20 * s, y - h]], 'contour', c), ...rect(x - 30 * s, y - 90 * s, 60 * s, 90 * s, 'detail', c)]; }
function c2_jar(x, y, s = 1) { return [st([[x - 60 * s, y - 230 * s], [x - 110 * s, y - 150 * s], [x - 100 * s, y - 40 * s], [x - 50 * s, y], [x + 50 * s, y], [x + 100 * s, y - 40 * s], [x + 110 * s, y - 150 * s], [x + 60 * s, y - 230 * s]], 'contour'), ln(x - 70 * s, y - 230 * s, x + 70 * s, y - 230 * s, 'object')]; }
function c2_flower(x, y, s = 1) { const out = [st(qd([x, y], [x - 10 * s, y - 60 * s], [x, y - 120 * s]), 'object')]; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; out.push(circ(x + Math.cos(a) * 22 * s, y - 140 * s + Math.sin(a) * 22 * s, 16 * s, 16 * s, 'detail', RED)); } out.push(st(qd([x, y - 50 * s], [x + 40 * s, y - 80 * s], [x + 60 * s, y - 60 * s]), 'detail')); return out; }
function c2_spark(x, y, r = 26, c = RED) { return [ln(x - r, y, x + r, y, 'detail', c), ln(x, y - r, x, y + r, 'detail', c), ln(x - r * 0.6, y - r * 0.6, x + r * 0.6, y + r * 0.6, 'fine', c), ln(x + r * 0.6, y - r * 0.6, x - r * 0.6, y + r * 0.6, 'fine', c)]; }
function c2_dash(x0, y0, x1, y1, c = GREY, seg = 24) { const out = [], L = Math.hypot(x1 - x0, y1 - y0), n = Math.floor(L / seg); for (let i = 0; i < n; i += 2) out.push(ln(lerp(x0, x1, i / n), lerp(y0, y1, i / n), lerp(x0, x1, (i + 1) / n), lerp(y0, y1, (i + 1) / n), 'detail', c)); return out; }

function c2_empire(v, c = RED) { const P = mapPts(v, PERSIA), out = []; let acc = [], L = 0, on = true; for (let i = 0; i < P.length - 1; i++) { const [a, b] = [P[i], P[i + 1]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(d / 14)); for (let k = 0; k < n; k++) { const p = [lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n)]; acc.push(p); L += d / n; if (L > (on ? 70 : 26)) { if (on && acc.length > 1) out.push({ p: acc, w: PW.detail, c }); acc = [p]; L = 0; on = !on; } } } if (on && acc.length > 1) out.push({ p: acc, w: PW.detail, c }); return out; }
function c2_heart(x, y, s = 1, c = RED) { return [st(bez([x, y + 60 * s], [x - 120 * s, y - 20 * s], [x - 70 * s, y - 110 * s], [x, y - 50 * s]), 'object', c), st(bez([x, y - 50 * s], [x + 70 * s, y - 110 * s], [x + 120 * s, y - 20 * s], [x, y + 60 * s]), 'object', c)]; }
function c2_goblet(x, y, s = 1, c = INK) { return [st(bez([x - 90 * s, y - 260 * s], [x - 90 * s, y - 120 * s], [x + 90 * s, y - 120 * s], [x + 90 * s, y - 260 * s]), 'contour', c), ln(x - 90 * s, y - 260 * s, x + 90 * s, y - 260 * s, 'object', c), ln(x, y - 155 * s, x, y - 20 * s, 'contour', c), st([[x - 70 * s, y], [x, y - 24 * s], [x + 70 * s, y], [x - 70 * s, y]], 'object', c)]; }
chapterCard(2, 'King at Twenty', '336-334 BC');

// 1. Aegae
page('Three thirty six B C', (P) => {
  P.add(coast('greece'), P.s, { speed: 2.2 });
  P.add(dot('greece', 'aegae', 'AEGAE', { side: 'l', cap: 56 }), T('Three thirty six', 'aegae'));
  P.add(write('336 BC', 1500, 120, 90, { align: 'c', c: RED, w: 6.5 }), T('Three thirty six', 'three'));
  P.add([...write('old royal city', 330, 720, 44, { align: 'c', c: GREY }), ...arrowS(420, 690, 800, 330, { c: GREY, w: 'fine', bend: -0.1 })], T('Three thirty six', 'royal'));
});
page('Half of Greece', (P) => {
  P.add(crowd(160, 1000, 900, 5, 0.85, { arms: false }), P.s, { speed: 2 });
  P.add([circ(1500, 560, 110, 110, 'contour', RED), circ(1640, 560, 110, 110, 'contour', RED)], T('Half of Greece', 'come') - 0.2);
  P.add(write('a wedding', 1570, 740, 60, { align: 'c' }), T('Half of Greece', 'for'));
  P.add(write('half of Greece', 590, 200, 56, { align: 'c', c: GREY }), T('Half of Greece', 'half'));
});
page("Philip's daughter", (P) => {
  P.add(stick(560, 900, 1.4, { robe: true, face: 'happy', arms: ['hold', 'down'] }), P.s);
  P.add(write('Cleopatra', 560, 190, 64, { align: 'c', c: RED }), T("Philip's daughter", 'cleopatra'));
  P.add(stick(1360, 900, 1.4, { beard: true, hat: 'crown', face: 'happy', arms: ['hold', 'down'], dir: -1 }), T("Philip's daughter", 'marrying') - 0.3);
  P.add(c2_heart(960, 520, 1.2), T("Philip's daughter", 'marrying'));
  P.add([...write('her uncle', 1360, 120, 44, { align: 'c', c: GREY }), ...write('Alexander of Epirus', 1360, 190, 52, { align: 'c' })], T("Philip's daughter", 'uncle') - 0.3, { speed: 1.3 });
});
page('Yes. Another Cleopatra', (P) => {
  P.add(stick(360, 900, 1.3, { face: 'worry', arms: ['up', 'up'] }), P.s, { speed: 1.5 });
  P.add([...write('CLEOPATRA', 1150, 180, 80, { align: 'c', w: 6 }), ...write('x2', 1620, 170, 90, { align: 'c', c: RED, w: 6.5 })], T('Yes. Another', 'another') - 0.2, { speed: 1.4 });
  P.add([...write('ALEXANDER', 1150, 400, 80, { align: 'c', w: 6 }), ...write('x2', 1620, 390, 90, { align: 'c', c: RED, w: 6.5 })], T('Yes. Another', 'alexander') - 0.3, { speed: 1.4 });
  P.add(speech(820, 600, 680, 150, 'stay with me', 54), T('Yes. Another', 'stay') - 0.5, { speed: 1.5 });
});
page('Alexander, the son', (P) => {
  const a = P.add(stick(320, 900, 1.4, { face: 'calm', legs: 'walk', arms: ['reach', 'back'] }), P.s, { speed: 1.4 });
  P.drag(a, T('Alexander, the son', 'back') - 0.1, { dx: 360, dur: 0.8 });
  P.add(write('back from exile', 680, 140, 52, { align: 'c', c: GREY }), T('Alexander, the son', 'exile'));
  P.add(stick(1360, 900, 1.45, { hat: 'crown', beard: true, face: 'calm', arms: ['reach', 'down'], dir: -1 }), P.s + 0.1, { speed: 1.4 });
  P.add(write('sort of...', 1040, 330, 54, { align: 'c', c: RED }), T('Alexander, the son', 'father'));
});
page('At dawn the guests', (P) => {
  for (let i = 0; i < 5; i++) P.add([st(arcP(960, 900, 280 + i * 130, 150 + i * 62, Math.PI + 0.14, TAU - 0.14), 'detail')], P.s + i * 0.12, { speed: 1.6 });
  P.add([st(arcP(1680, 250, 90, 90, Math.PI, TAU), 'object', RED), ln(1560, 250, 1800, 250, 'detail'), ...[0.4, 0.9, 1.4, 1.9, 2.4, 2.9].map((a) => ln(1680 - Math.cos(a) * 115, 250 - Math.sin(a) * 115, 1680 - Math.cos(a) * 150, 250 - Math.sin(a) * 150, 'fine', RED))], T('At dawn', 'dawn'));
  for (let r = 0; r < 2; r++) P.add(crowd(960 - 380 - r * 130, 960 + 380 + r * 130, 790 - r * 62, 7 + r * 2, 0.3, { arms: false }), T('At dawn', 'guests') + r * 0.2, { speed: 2.4 });
  P.add(write('the theatre', 300, 130, 52, { align: 'c' }), T('At dawn', 'pack'));
});
page('Philip walks in', (P) => {
  P.add(stick(960, 880, 1.55, { hat: 'crown', beard: true, face: 'happy', legs: 'walk', arms: ['wave', 'down'] }), P.s);
  P.add(write('smiling', 1360, 230, 48, { align: 'c', c: GREY }), T('Philip walks', 'smiling'));
  P.add(crowd(120, 560, 900, 5, 0.6, { hat: false }), T('Philip walks', 'cheers') - 0.4, { speed: 1.8 });
  P.add(crowd(1360, 1800, 900, 5, 0.6, {}), T('Philip walks', 'crowd') - 0.4, { speed: 1.8 });
  P.add(write('HOORAY!', 340, 380, 56, { align: 'c', c: RED }), T('Philip walks', 'cheers'));
  P.add(write('HOORAY!', 1580, 380, 56, { align: 'c', c: RED }), T('Philip walks', 'crowd'));
});
// PEAK: the knife (no blow is drawn)
page('And one of his own bodyguards', (P) => {
  P.add(stick(1440, 900, 1.45, { hat: 'crown', beard: true, face: 'happy', arms: ['wave', 'down'] }), P.s);
  const pz = stick(420, 900, 1.45, { face: 'angry', legs: 'walk', arms: ['reach', 'back'] }); const hnd = pz.anchor.hand;
  const g = P.add(pz, P.s + 0.3);
  P.add(write('Pausanias', 560, 150, 66, { align: 'c' }), T('And one of his own', 'pausanias'));
  P.add(write('bodyguard', 560, 240, 42, { align: 'c', c: GREY }), T('And one of his own', 'bodyguards'));
  P.drag(g, T('And one of his own', 'pausanias') + 0.3, { dx: 300, dur: 0.75 });
  P.add(knife(hnd[0] + 300, hnd[1], 1.5).map((k) => ({ ...k, c: RED })), T('And one of his own', 'knife') - 0.1);
  P.fx('impact', T('And one of his own', 'knife'), { gain: 0.35 });
});
page('Philip is dead', (P) => {
  P.add([ln(500, 800, 1420, 800, 'detail', GREY)], P.s);
  P.add(rot(c2_crown(960, 790, 260, GREY, 'contour'), 960, 790, 0.35), P.s + 0.3);
  P.add(write('Philip II', 960, 280, 70, { align: 'c', c: GREY }), T('Philip is dead', 'philip') + 0.4);
  P.add(write('336 BC', 960, 400, 46, { align: 'c', c: GREY }), T('Philip is dead', 'everyone') - 0.5);
}, { quiet: true, maxSlow: 2 });
page('Why did he do it', (P) => {
  P.add(stick(560, 900, 1.45, { face: 'angry', arms: ['fold', 'fold'] }), P.s);
  P.add(write('?', 900, 230, 200, { align: 'c', c: RED, w: 10 }), T('Why did he', 'why'));
  P.add(write('a personal grudge', 1400, 260, 60, { align: 'c' }), T('Why did he', 'grudge') - 0.3);
  P.add([...held('scroll', [1250, 700], 1.7, 1, ARMS.hold), ...held('scroll', [1420, 700], 1.7, 1, ARMS.hold), ...held('scroll', [1590, 700], 1.7, 1, ARMS.hold)], T('Why did he', 'sources') - 0.4, { speed: 1.5 });
  P.add(write('sources', 1420, 780, 44, { align: 'c', c: GREY }), T('Why did he', 'sources'));
});
page('But people whispered', (P) => {
  P.add([circ(260, 260, 60, 60, 'object'), circ(420, 260, 60, 60, 'object')], P.s);
  P.add(write('psst', 340, 120, 44, { align: 'c', c: GREY }), T('But people', 'whispered'));
  P.add(stick(860, 900, 1.35, { robe: true, face: 'smug', arms: ['hip', 'down'] }), T('But people', 'blamed') - 0.4);
  P.add(write('Olympias?', 860, 220, 58, { align: 'c', c: RED }), T('But people', 'olympias'));
  P.add(stick(1480, 900, 1.2, { face: 'shock', arms: ['up', 'down'] }), T('But people', 'few') - 0.2);
  P.add(write('Alexander?', 1480, 300, 58, { align: 'c', c: RED }), T('But people', 'alexander'));
});
page('At twenty years old', (P) => {
  const [hx, hy] = c2_head(620, 900, 1.6), R = 44 * 1.6;
  P.add(stick(620, 900, 1.6, { face: 'calm', arms: ['hip', 'down'] }), P.s, { speed: 1.5 });
  P.add(write('20', 1300, 300, 300, { align: 'c', c: RED, w: 14 }), T('At twenty', 'twenty'));
  P.add(write('years old', 1300, 650, 60, { align: 'c' }), T('At twenty', 'years'), { speed: 2 });
  const dia = []; hat(dia, hx + 900, hy - 200, R, 'diadem', 1); const g = P.add(dia, T('At twenty', 'old'));
  P.drag(g, T('At twenty', 'alexander'), { dx: -900, dy: 200, dur: 0.8 });
});
page('And almost everyone expects', (P) => {
  P.add(crowd(180, 1000, 900, 6, 1.0, {}), P.s, { speed: 1.5 });
  for (let i = 0; i < 6; i++) { const x = lerp(180, 1000, i / 5) + (hsh(i, 3) - 0.5) * 16; P.add([arc(x, 900 - 250 + 18, 18, 10, 0.3, Math.PI - 0.3, 'fine')], T('And almost', 'expects') + i * 0.05, { speed: 2 }); }
  P.add([...box(1220, 360, 520, 220, RED, 'contour'), ...write('FAIL', 1480, 400, 130, { align: 'c', c: RED, w: 9 })], T('And almost', 'fail') - 0.3);
  P.fx('stamp', T('And almost', 'fail'), { gain: 0.35 });
});
page('The tribes in the north', (P) => {
  P.add(coast('greece'), P.s, { speed: 3 });
  P.add(crowd(660, 1040, 200, 4, 0.38, { arms: false }), T('The tribes', 'tribes'), { speed: 2 });
  P.add(write('TRIBES', 420, 110, 54, { align: 'c', c: RED }), T('The tribes', 'north'));
  P.add([...arrowS(800, 240, 800, 120, { c: RED, w: 'detail' }), ...arrowS(940, 240, 960, 120, { c: RED, w: 'detail' })], T('The tribes', 'rise'));
  P.add([...dot('greece', 'athens', 'Athens', { side: 'r', cap: 36 }), ...dot('greece', 'thebes', 'Thebes', { side: 'l', cap: 36 })], T('The tribes', 'south'));
  P.add([...c2_spark(1110, 560), ...c2_spark(780, 500, 22)], T('The tribes', 'celebrate') - 0.2);
});
page('And Attalus, the man', (P) => {
  P.add([ln(520, 760, 1400, 760, 'detail', GREY)], P.s);
  P.add(c2_goblet(960, 758, 1.5, GREY), P.s + 0.3);
  P.add(write('Attalus', 960, 160, 74, { align: 'c', c: GREY }), T('And Attalus', 'attalus') + 0.2);
  P.add(write('wedding feast', 960, 270, 42, { align: 'c', c: GREY }), T('And Attalus', 'feast'));
  P.add(cross(1500, 430, 34, GREY), T('And Attalus', 'killed'));
}, { quiet: true });
page('On whose orders', (P) => {
  P.add([...held('scroll', [960, 760], 4.2, 1, ARMS.hold)], P.s);
  P.add(write('?', 960, 470, 150, { align: 'c', c: RED, w: 9 }), T('On whose', 'orders') - 0.2);
  P.add(write('orders', 960, 230, 64, { align: 'c' }), T('On whose', 'orders'));
  P.add([...held('scroll', [360, 700], 2.0, 1, ARMS.hold), ...arrowS(460, 560, 300, 400, { c: GREY, w: 'detail' })], T('On whose', 'sources') - 0.2);
  P.add([...held('scroll', [1560, 700], 2.0, 1, ARMS.hold), ...arrowS(1460, 560, 1620, 400, { c: GREY, w: 'detail' })], T('On whose', 'disagree') - 0.3);
});
page('Then Alexander marches north', (P) => {
  const g = P.add(crowd(120, 560, 900, 5, 0.75, { hat: 'helmet', arms: false }), P.s, { speed: 1.8 });
  P.add(c2_flag(1450, 900, 380, INK), P.s + 0.2, { speed: 1.6 });
  P.drag(g, T('Then Alexander marches', 'alexander') + 0.3, { dx: 560, dur: 0.8 });
  P.add([...write('NORTH', 1100, 120, 66, { align: 'c' }), ...arrowS(1100, 420, 1100, 220, { c: RED })], T('Then Alexander marches', 'north'), { speed: 1.5 });
  P.add(cross(1545, 580, 70, RED), T('Then Alexander marches', 'crushes'));
});
page(['Then Alexander marches', 'so'], (P) => {
  P.add([circ(260, 650, 60, 60, 'object'), circ(420, 650, 60, 60, 'object'), circ(340, 470, 60, 60, 'object')], P.s);
  P.add(stick(1640, 520, 0.6, { face: 'calm', hat: 'diadem' }), P.s + 0.4);
  P.add(c2_dash(500, 560, 1560, 420), T('Then Alexander marches', 'far'));
  P.add(write('so far away', 1030, 350, 52, { align: 'c', c: GREY }), T('Then Alexander marches', 'away'));
  P.add(write('a rumour', 340, 200, 60, { align: 'c', c: RED }), T('Then Alexander marches', 'rumour'));
});
page('Alexander is dead', (P) => {
  P.add([circ(360, 640, 90, 90, 'contour'), circ(600, 660, 90, 90, 'contour'), circ(840, 640, 90, 90, 'contour')], P.s, { speed: 2 });
  P.add(speech(880, 180, 860, 220, 'Alexander is dead!', 64, { c: RED }), P.s + 0.3);
});
page('Thebes believes it', (P) => {
  P.add(walls(360, 1560, 860, 300, { gate: true }), P.s, { speed: 1.4 });
  P.add(write('THEBES', 960, 140, 100, { align: 'c', w: 7 }), T('Thebes believes'));
  P.add(crowd(500, 1300, 534, 6, 0.4, {}), T('Thebes believes', 'believes'), { speed: 1.8 });
  P.add(c2_flag(1450, 534, 260), T('Thebes believes', 'revolts') - 0.3);
  P.add(write('revolt!', 1650, 330, 50, { align: 'c', c: RED }), T('Thebes believes', 'revolts'));
});
page('In three thirty five', (P) => {
  P.add([...walls(260, 640, 860, 240), ...walls(700, 1080, 860, 240)], P.s, { speed: 1.6 });
  const g = P.add(walls(1260, 1540, 860, 240), P.s + 0.2, { speed: 1.6 });
  P.add(write('335 BC', 960, 150, 90, { align: 'c', c: RED, w: 6.5 }), T('In three thirty five', 'three'));
  P.add([...arrowS(340, 360, 480, 520, { c: RED, w: 'detail' }), ...arrowS(1400, 330, 1400, 520, { c: RED, w: 'detail' })], T('In three thirty five', 'stormed'));
  P.drag(g, T('In three thirty five', 'stormed') + 0.2, { rot: 1.2, pivot: [1540, 860], dur: 0.7 });
  P.fx('thud', T('In three thirty five', 'torn'), { gain: 0.4 });
});
// LOW: the numbers, quiet
page('Plutarch writes', (P) => {
  P.add(held('scroll', [300, 520], 2.2, 1, ARMS.hold).map((k) => ({ ...k, c: GREY })), P.s);
  P.add(write('Plutarch', 300, 600, 40, { align: 'c', c: GREY }), T('Plutarch writes', 'plutarch') + 0.3);
  P.add(write('6,000+', 1000, 230, 130, { align: 'c', c: RED, w: 8 }), T('Plutarch writes', 'six'));
  P.add(write('killed', 1000, 400, 46, { align: 'c', c: GREY }), T('Plutarch writes', 'killed'));
  P.add(write('30,000', 1000, 540, 130, { align: 'c', c: RED, w: 8 }), T('Plutarch writes', 'thirty'));
  P.add(write('sold as slaves', 1000, 710, 46, { align: 'c', c: GREY }), T('Plutarch writes', 'slaves') - 0.3);
}, { quiet: true, maxSlow: 2 });
page('Only one house', (P) => {
  const rub = []; for (let i = 0; i < 14; i++) { const x = 180 + i * 115 + (hsh(i, 5) - 0.5) * 40; if (x > 760 && x < 1160) continue; rub.push(st([[x, 860], [x + 30, 820 - hsh(i, 2) * 40], [x + 70, 840], [x + 90, 860]], 'detail', GREY)); }
  P.add(rub, P.s, { speed: 1.4 });
  P.add([...c2_house(960, 860, 1.5), ln(160, 862, 1760, 862, 'detail', GREY)], T('Only one house', 'house') - 0.2);
  P.add(write('left standing', 960, 230, 56, { align: 'c' }), T('Only one house', 'standing'));
  P.add(write('the poet PINDAR', 960, 330, 60, { align: 'c', c: RED }), T('Only one house', 'pindar') - 0.6);
}, { quiet: true });
page('Then, a very strange', (P) => {
  P.add([circ(600, 540, 150, 150, 'contour'), circ(1320, 540, 150, 150, 'contour')], P.s, { speed: 1.5 });
  P.add(write('?', 960, 430, 200, { align: 'c', c: RED, w: 10 }), T('Then, a very', 'very'));
  P.add(write('a strange meeting', 960, 790, 60, { align: 'c' }), T('Then, a very', 'strange'));
});
page('At Corinth', (P) => {
  P.add([...rect(780, 700, 360, 200, 'contour'), ...stick(960, 700, 1.15, { hat: 'diadem', face: 'smug', arms: ['cheer', 'down'] })], P.s);
  P.add(write('Corinth', 260, 120, 60, { align: 'c' }), T('At Corinth', 'corinth'));
  P.add(crowd(140, 640, 900, 5, 0.7, {}), T('At Corinth', 'greeks') - 0.3, { speed: 1.8 });
  P.add(crowd(1280, 1780, 900, 5, 0.7, {}), T('At Corinth', 'greeks'), { speed: 1.8 });
  P.add(write('LEADER', 960, 160, 76, { align: 'c', c: RED }), T('At Corinth', 'leader'));
  P.add([...write('vs Persia', 1560, 300, 54, { align: 'c' }), ...arrowS(1300, 400, 1800, 400, { c: RED })], T('At Corinth', 'persia') - 0.5);
});
page('Everyone wants to meet', (P) => {
  for (let i = 0; i < 6; i++) P.add(stick(220 + i * 170, 900, 0.85, { face: 'happy', arms: ['point', 'down'], dir: 1 }), P.s + i * 0.15, { speed: 1.8 });
  P.add(write('everyone', 640, 300, 56, { align: 'c', c: GREY }), T('Everyone wants', 'everyone') + 0.4);
  P.add(stick(1620, 900, 1.0, { face: 'calm', beard: true, arms: ['fold', 'fold'], dir: -1 }), T('Everyone wants', 'except') - 0.4);
  P.add(ringAround(1610, 700, 170, 280), T('Everyone wants', 'one'));
});
page('Diogenes, a philosopher', (P) => {
  P.add(stick(560, 900, 1.5, { beard: true, robe: true, face: 'smug', arms: ['hip', 'down'] }), P.s);
  P.add(write('DIOGENES', 560, 110, 80, { align: 'c', w: 6 }), P.s + 0.1, { speed: 1.4 });
  P.add(write('philosopher', 560, 210, 42, { align: 'c', c: GREY }), T('Diogenes, a', 'philosopher'));
  P.add(rect(1100, 440, 520, 340, 'contour'), T('Diogenes, a', 'famous'));
  P.add(write('possessions:', 1360, 300, 44, { align: 'c', c: GREY }), T('Diogenes, a', 'owning'));
  P.add([...held('cup', [1360, 760], 1.4, 1, ARMS.down), ...write('almost nothing', 1360, 820, 46, { align: 'c', c: RED })], T('Diogenes, a', 'almost') - 0.3, { speed: 1.5 });
});
page('The story goes that Alexander went', (P) => {
  P.add(stick(1160, 880, 1.25, { legs: 'lie', beard: true, face: 'sleep' }), P.s);
  P.add(sun(1640, 230, 90, RED), P.s + 0.4);
  const g = P.add(stick(160, 900, 1.35, { hat: 'diadem', face: 'calm', legs: 'walk', arms: ['reach', 'back'] }), T('The story goes that', 'alexander') - 0.3);
  P.drag(g, T('The story goes that', 'find') + 0.1, { dx: 820, dur: 0.9 });
  P.add(write('lying in the sun', 1400, 620, 48, { align: 'c', c: GREY }), T('The story goes that', 'went') - 0.3);
});
page('Yes, said Diogenes', (P) => {
  P.add([...stick(1160, 880, 1.25, { legs: 'lie', beard: true, face: 'angry' }), ...sun(1640, 230, 90, RED)], P.s, { pre: true });
  const al = [...stick(980, 900, 1.35, { hat: 'diadem', face: 'calm', arms: ['hip', 'down'] }), ...[0, 1, 2, 3, 4, 5].map((i) => ln(1080 + i * 60, 880, 1040 + i * 60, 920, 'detail', GREY))];
  const g = P.add(al, P.s, { pre: true });
  P.add(speech(220, 140, 680, 200, 'Stand out of my sun!', 50), P.s + 0.1);
  P.drag(g, T('Yes, said Diogenes', 'stand'), { dx: -640, dur: 0.8 });
  P.add(write('ahh', 1400, 640, 54, { align: 'c', c: GREY }), T('Yes, said Diogenes', 'sun') + 0.3);
});
page('The courtiers laughed', (P) => {
  for (let i = 0; i < 4; i++) P.add(stick(220 + i * 220, 900, 0.95, { face: 'happy', arms: ['up', 'hip'] }), P.s + i * 0.15, { speed: 1.7 });
  P.add(write('HA HA', 540, 200, 70, { align: 'c', c: GREY }), T('The courtiers', 'laughed'));
  P.add(stick(1480, 900, 1.5, { hat: 'diadem', face: 'calm', arms: ['fold', 'fold'] }), T('The courtiers', 'alexander') - 0.3);
  P.add(write('...', 1480, 260, 80, { align: 'c', c: RED }), T('The courtiers', 'didnt'));
});
page('If I were not Alexander', (P) => {
  P.add(stick(460, 900, 1.5, { hat: 'diadem', face: 'happy', arms: ['point', 'down'] }), P.s);
  P.add(speech(760, 130, 1000, 200, 'I would be Diogenes', 58), T('If I were not', 'would') - 0.3);
  P.add(stick(1180, 880, 0.95, { legs: 'lie', beard: true, face: 'happy' }), T('If I were not', 'diogenes') - 0.5);
  P.add(sun(1700, 520, 50, RED), T('If I were not', 'diogenes'));
});
page('Spring, three thirty four', (P) => {
  for (let i = 0; i < 5; i++) P.add(c2_flower(260 + i * 340, 900, 1.3), P.s + i * 0.2, { speed: 1.6 });
  P.add(write('SPRING', 960, 140, 70, { align: 'c' }), T('Spring, three', 'spring'));
  P.add(write('334 BC', 960, 300, 140, { align: 'c', c: RED, w: 8 }), T('Spring, three', 'three'));
});
page('He marches fewer', (P) => {
  P.add(coast('aegean'), P.s, { speed: 2.2 });
  P.add(dot('aegean', 'pella', 'Pella', { side: 'l', cap: 36 }), P.s + 0.5);
  P.add(write('fewer than 40,000', 420, 90, 60, { align: 'c', c: RED }), T('He marches fewer', 'forty') - 0.4);
  P.add(route('aegean', ['pella', [24.5, 40.9], 'hellespont'], { bend: 0.1 }), T('He marches fewer', 'hellespont') - 0.6);
  P.add([...dot('aegean', 'hellespont', '', {}), ...write('HELLESPONT', 1000, 200, 48, { align: 'l' }), ...arrowS(1040, 260, 935, 340, { c: GREY, w: 'fine', head: 20 })], T('He marches fewer', 'hellespont'));
  P.add(write('EUROPE', 520, 150, 56, { align: 'c' }), T('He marches fewer', 'europe'));
  P.add(write('ASIA', 1300, 620, 60, { align: 'c' }), T('He marches fewer', 'asia'));
});
page('On the other side waits', (P) => {
  P.add(coast('east'), P.s, { speed: 3 });
  P.add(c2_empire('east'), P.s + 0.3, { speed: 2.6 });
  P.add(write('PERSIAN EMPIRE', 1200, 420, 56, { align: 'c', c: RED }), T('On the other side', 'persian') - 0.3);
});
page('It stretches from Egypt', (P) => {
  P.add(dot('east', 'memphis', 'Egypt', { side: 'l', cap: 44 }), T('It stretches', 'egypt'));
  P.add(dot('east', 'sardis', 'Turkey', { side: 'u', cap: 44 }), T('It stretches', 'turkey'));
  P.add(dot('east', 'hydaspes', 'India', { side: 'r', cap: 44 }), T('It stretches', 'india') - 0.2);
  P.add([...arrowS(640, 700, 1520, 700, { c: RED }), ...arrowS(1520, 700, 640, 700, { c: RED })], T('It stretches', 'all'));
}, { keep: true });
page('Its king, Darius', (P) => {
  P.add(stick(380, 900, 1.5, { hat: 'tiara', beard: true, face: 'smug', arms: ['point', 'hip'] }), P.s);
  P.add(write('DARIUS III', 380, 100, 72, { align: 'c', w: 6 }), T('Its king', 'darius'));
  P.add(crowd(800, 1780, 900, 8, 0.75, { rows: 2, hat: 'tiara', arms: false }), T('Its king', 'armies') - 0.4, { speed: 2.5 });
  P.add(write('many times bigger', 1280, 150, 60, { align: 'c', c: RED }), T('Its king', 'many') - 0.2, { speed: 1.5 });
});
page('As his ship reaches', (P) => {
  P.add(waves(120, 1200, 860, 9, BLUE, 'detail'), P.s, { speed: 1.8 });
  P.add([st([[1350, 900], [1380, 780], [1500, 740], [1840, 740]], 'contour')], P.s + 0.2);
  P.add(write('ASIA', 1660, 790, 60, { align: 'c' }), P.s + 0.4);
  const al = stick(520, 720, 0.95, { hat: 'diadem', face: 'angry', arms: ['throw', 'down'] }); const h = al.anchor.hand;
  const g = P.add([...ship(480, 760, 1.0, 1), ...al], P.s + 0.3);
  P.drag(g, T('As his ship', 'shore') - 0.3, { dx: 360, dur: 1.0 });
  P.add(arrowS(h[0] + 360, h[1] - 20, 1600, 730, { c: RED, bend: -0.25 }), T('As his ship', 'throws'));
  P.add(write('spear', 1260, 200, 50, { align: 'c', c: RED }), T('As his ship', 'throws'));
});
page('It sticks in the ground', (P) => {
  P.add([st([[160, 800], [700, 780], [1200, 800], [1760, 790]], 'contour')], P.s);
  P.add([ln(760, 840, 1240, 160, 'contour'), st([[1220, 210], [1270, 120], [1260, 230]], 'object')], P.s + 0.3);
  P.add([...[0, 1, 2].map((i) => ln(700 + i * 50, 780, 680 + i * 50, 740, 'fine', GREY)), ...[0, 1, 2].map((i) => ln(820 + i * 50, 790, 840 + i * 50, 750, 'fine', GREY))], T('It sticks', 'sticks'));
  P.fx('thud', T('It sticks', 'sticks'), { gain: 0.4 });
  P.add(write('ASIA', 1400, 840, 70, { align: 'c', c: RED, w: 6 }), T('It sticks', 'asia') - 0.3);
});
page('And he jumps off first', (P) => {
  P.add([...ship(400, 800, 0.85, 1, { sail: true }), ...waves(100, 800, 860, 6, BLUE, 'detail')], P.s, { speed: 1.6 });
  P.add([st([[1200, 900], [1240, 800], [1340, 770], [1840, 770]], 'contour')], P.s + 0.2);
  P.add(arrowS(560, 520, 1400, 640, { c: GREY, bend: 0.25, w: 'detail' }), T('And he jumps', 'jumps') - 0.2);
  P.add(stick(1000, 640, 1.2, { hat: 'diadem', face: 'happy', legs: 'run', arms: ['cheer', 'cheer'] }), T('And he jumps', 'jumps'));
  P.add(write('FIRST!', 1560, 300, 90, { align: 'c', c: RED, w: 7 }), T('And he jumps', 'first') - 0.2);
});
page('Domino number two', (P) => {
  const x0 = 270, y0 = 760, s = 1.35;
  P.add([...rot(domino(x0, y0, s, '', { c: GREY }), x0 + 47, y0, 1.25), ...write(DOMS[0], x0, y0 + 40, 24, { align: 'c', c: GREY })], P.s, { pre: true });
  for (let i = 2; i < 7; i++) P.add(domino(x0 + i * 230, y0, s), P.s, { speed: 2 });
  const d2 = P.add(domino(x0 + 230, y0, s), P.s + 0.3);
  P.add(write(DOMS[1], x0 + 230 + 20, y0 + 40, 28, { align: 'c', c: RED }), T('Domino number two', 'domino'));
  P.drag(d2, T('Domino number two', 'two'), { rot: 1.25, pivot: [x0 + 230 + 47, y0], dur: 0.8 });
  P.fx('thud', T('Domino number two', 'two') + 1.2, { gain: 0.4 });
  P.add([...knife(520, 330, 2.2), ...arrowS(840, 300, 1060, 300, { c: RED })], T('Domino number two', 'knife'));
  P.add(write('20', 1220, 200, 120, { align: 'c', c: RED, w: 7 }), T('Domino number two', 'twenty'));
  P.add(c2_crown(1480, 360, 220), T('Domino number two', 'king') - 0.3);
});
page('And a few weeks later', (P) => {
  P.add(coast('aegean'), P.s, { speed: 2.2 });
  P.add(write('a few weeks later', 1480, 800, 52, { align: 'c', c: GREY }), T('And a few weeks', 'weeks'));
  P.add([{ ...river('aegean', 'granicus'), w: 8 }], T('And a few weeks', 'river'));
  P.add([...dot('aegean', 'granicus', '', {}), ...write('GRANICUS', 1060, 395, 48, { align: 'l' })], T('And a few weeks', 'granicus'));
  P.add(crowd(1070, 1330, 610, 5, 0.38, { hat: 'tiara' }), T('And a few weeks', 'persians') - 0.2, { speed: 1.8 });
  P.add(write('Persians', 1370, 520, 46, { align: 'l', c: RED }), T('And a few weeks', 'persians'));
});
page('And they aimed for his head', (P) => {
  const hx = 960, hy = 620, R = 210, o = [circ(hx, hy, R, R, 'contour')];
  hat(o, hx, hy, R, 'helmet', 1);
  o.push(st([[hx - 80, hy - 40], [hx - 80, hy]], 'contour', INK, 0.2), st([[hx + 70, hy - 40], [hx + 70, hy]], 'contour', INK, 0.2), ln(hx - 40, hy + 90, hx + 40, hy + 90, 'detail'));
  o.push(ln(hx, hy + R, hx, 920, 'contour'), st([[hx - 360, 920], [hx - 200, 860], [hx, 850], [hx + 200, 860], [hx + 360, 920]], 'contour'));
  P.add(o, P.s);
  P.add([...arrowS(200, 300, 620, 380, { c: RED }), ...arrowS(1720, 300, 1300, 380, { c: RED })], T('And they aimed', 'aimed'));
  P.add(ringAround(hx, hy - 250, 300, 120), T('And they aimed', 'head') - 0.2);
});
kitExport({});
