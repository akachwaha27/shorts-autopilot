// Chapter 7: Six Days in Babylon (Malli, Gedrosia, Susa, Hephaestion, the fever, the ring, that room, the stolen body, the domino replay)
setPH(__PH__); const DURATION = PH[PH.length - 1].e + 1.4;
const T = at;
// ---- chapter props (prefix c7_) ----
function c7_ladder(x0, y0, x1, y1, n = 6, c = INK) { const o = [], dx = 34; o.push(ln(x0 - dx, y0, x1 - dx, y1, 'object', c)); o.push(ln(x0 + dx, y0, x1 + dx, y1, 'object', c)); for (let i = 1; i < n; i++) { const u = i / n; o.push(ln(lerp(x0, x1, u) - dx, lerp(y0, y1, u), lerp(x0, x1, u) + dx, lerp(y0, y1, u), 'detail', c)); } return o; }
function c7_arrowP(x, y, L, c = INK) { return [ln(x, y, x + L, y, 'object', c), st([[x + L - 30, y - 18], [x + L, y], [x + L - 30, y + 18]], 'object', c), ln(x + 30, y, x + 4, y - 24, 'detail', c), ln(x + 30, y, x + 4, y + 24, 'detail', c), ln(x + 52, y, x + 26, y - 24, 'detail', c), ln(x + 52, y, x + 26, y + 24, 'detail', c)]; }
function c7_lungs(x, y, s = 1, c = INK) { const P = (a, b) => [x + a * s, y + b * s]; return [ln(...P(0, -170), ...P(0, -60), 'object', c), st([P(0, -60), P(-30, -40), P(-60, -50)], 'detail', c), st([P(0, -60), P(30, -40), P(60, -50)], 'detail', c), st([P(-30, -110), P(-110, -90), P(-150, 20), P(-130, 90), P(-40, 80), P(-30, -110)], 'contour', c), st([P(30, -110), P(110, -90), P(150, 20), P(130, 90), P(40, 80), P(30, -110)], 'contour', c)]; }
function c7_ring(x, y, r = 40, c = RED) { return [circ(x, y, r, r * 0.9, 'object', c), st([[x - r * 0.4, y - r * 0.9], [x, y - r * 1.5], [x + r * 0.4, y - r * 0.9]], 'detail', c)]; }
function c7_thermo(x, y, s = 1) { return [st([[x - 20 * s, y - 40 * s], [x - 20 * s, y - 260 * s], [x, y - 280 * s], [x + 20 * s, y - 260 * s], [x + 20 * s, y - 40 * s]], 'object'), circ(x, y - 10 * s, 38 * s, 38 * s, 'object'), st([[x, y - 20 * s], [x, y - 230 * s]], 'contour', RED), circ(x, y - 10 * s, 20 * s, 20 * s, 'detail', RED)]; }
function c7_scissors(x, y, s = 1) { return [circ(x - 40 * s, y + 40 * s, 22 * s, 22 * s, 'object'), circ(x + 40 * s, y + 40 * s, 22 * s, 22 * s, 'object'), ln(x - 26 * s, y + 24 * s, x + 50 * s, y - 120 * s, 'object'), ln(x + 26 * s, y + 24 * s, x - 50 * s, y - 120 * s, 'object')]; }
function c7_mosq(x, y, s = 1) { return [st(arcP(x, y, 40 * s, 14 * s, 0, TAU + 0.2), 'object'), circ(x + 50 * s, y - 4 * s, 12 * s, 12 * s, 'object'), ln(x + 60 * s, y, x + 110 * s, y + 20 * s, 'detail'), st(arcP(x - 10 * s, y - 34 * s, 34 * s, 22 * s, Math.PI, TAU), 'fine'), st(arcP(x + 14 * s, y - 34 * s, 30 * s, 20 * s, Math.PI, TAU), 'fine'), ln(x - 20 * s, y + 12 * s, x - 40 * s, y + 50 * s, 'fine'), ln(x, y + 14 * s, x - 6 * s, y + 54 * s, 'fine'), ln(x + 20 * s, y + 12 * s, x + 30 * s, y + 50 * s, 'fine')]; }
function c7_glass(x, y, s = 1) { const o = [st([[x - 50 * s, y - 180 * s], [x - 40 * s, y], [x + 40 * s, y], [x + 50 * s, y - 180 * s]], 'object'), st(qd([x - 46 * s, y - 120 * s], [x, y - 140 * s], [x + 46 * s, y - 120 * s]), 'detail', BLUE)]; for (let i = 0; i < 3; i++) o.push(circ(x - 20 * s + i * 20 * s, y - 70 * s + (i % 2) * 24 * s, 7 * s, 7 * s, 'fine', RED)); return o; }
function c7_bottle(x, y, s = 1) { return [st([[x - 60 * s, y], [x - 60 * s, y - 120 * s], [x - 20 * s, y - 160 * s], [x - 20 * s, y - 210 * s], [x + 20 * s, y - 210 * s], [x + 20 * s, y - 160 * s], [x + 60 * s, y - 120 * s], [x + 60 * s, y], [x - 60 * s, y]], 'object'), ...rect(x - 28 * s, y - 240 * s, 56 * s, 30 * s, 'detail'), circ(x, y - 70 * s, 22 * s, 20 * s, 'detail', RED), ln(x - 30 * s, y - 30 * s, x + 30 * s, y - 10 * s, 'detail', RED), ln(x + 30 * s, y - 30 * s, x - 30 * s, y - 10 * s, 'detail', RED)]; }
function c7_coffin(x, y, s = 1, c = GREY) { const P = (a, b) => [x + a * s, y + b * s]; return [st([P(-260, 0), P(-300, -80), P(-200, -150), P(260, -150), P(300, -60), P(260, 0), P(-260, 0)], 'contour', c), st([P(-200, -150), P(-160, -110), P(220, -110), P(260, -150)], 'detail', c)]; }
function c7_candle(x, y, s = 1, c = GREY) { return [...rect(x - 30 * s, y - 200 * s, 60 * s, 200 * s, 'object', c), ln(x, y - 200 * s, x, y - 230 * s, 'detail', c), st([[x, y - 240 * s], [x - 14 * s, y - 280 * s], [x + 10 * s, y - 320 * s], [x - 8 * s, y - 360 * s]], 'fine', c)]; }
function c7_bricks(x, y, s = 1, rows = 4, c = INK) { const o = []; for (let r = 0; r < rows; r++) { const n = rows - r; for (let i = 0; i < n; i++) o.push(...rect(x - n * 50 * s + i * 100 * s, y - (r + 1) * 50 * s, 100 * s, 50 * s, 'detail', c)); } return o; }
function c7_bell(x, y, s = 1, c = INK) { return [st([[x - 60 * s, y], [x - 50 * s, y - 40 * s], [x - 44 * s, y - 100 * s], [x, y - 124 * s], [x + 44 * s, y - 100 * s], [x + 50 * s, y - 40 * s], [x + 60 * s, y], [x - 60 * s, y]], 'object', c), circ(x, y + 16 * s, 14 * s, 12 * s, 'detail', c), ln(x, y - 124 * s, x, y - 140 * s, 'detail', c)]; }
function c7_tablet(x, y, s = 1) { const o = [...rect(x - 90 * s, y - 130 * s, 180 * s, 130 * s, 'object')]; for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) { const xx = x - 70 * s + i * 32 * s, yy = y - 110 * s + r * 28 * s; o.push(st([[xx, yy], [xx + 14 * s, yy + 6 * s], [xx, yy + 14 * s]], 'fine')); } return o; }
function c7_cloud(x, y, s = 1, c = GREY) { return [st([[x - 140 * s, y], [x - 150 * s, y - 50 * s], [x - 90 * s, y - 80 * s], [x - 50 * s, y - 120 * s], [x + 20 * s, y - 110 * s], [x + 60 * s, y - 80 * s], [x + 130 * s, y - 70 * s], [x + 150 * s, y], [x - 140 * s, y]], 'object', c)]; }
function c7_star(x, y, r = 16, c = INK) { return [ln(x - r, y, x + r, y, 'fine', c), ln(x, y - r, x, y + r, 'fine', c), ln(x - r * 0.6, y - r * 0.6, x + r * 0.6, y + r * 0.6, 'fine', c)]; }
function c7_hourglass(x, y, s = 1) { return [ln(x - 90 * s, y - 300 * s, x + 90 * s, y - 300 * s, 'contour'), ln(x - 90 * s, y, x + 90 * s, y, 'contour'), st([[x - 70 * s, y - 300 * s], [x - 70 * s, y - 230 * s], [x - 10 * s, y - 150 * s], [x - 70 * s, y - 70 * s], [x - 70 * s, y]], 'object'), st([[x + 70 * s, y - 300 * s], [x + 70 * s, y - 230 * s], [x + 10 * s, y - 150 * s], [x + 70 * s, y - 70 * s], [x + 70 * s, y]], 'object'), st([[x - 50 * s, y - 10 * s], [x, y - 60 * s], [x + 50 * s, y - 10 * s]], 'detail', RED), ln(x, y - 150 * s, x, y - 70 * s, 'fine', RED)]; }
function c7_tick(x, y, s = 1, c = RED) { return [st([[x - 40 * s, y], [x - 10 * s, y + 34 * s], [x + 50 * s, y - 40 * s]], 'contour', c)]; }
function c7_heart(x, y, k = 4, c = RED) { const o = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * TAU; o.push([x + 16 * Math.pow(Math.sin(t), 3) * k, y - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * k]); } return [st(o, 'object', c, 0.3)]; }
function c7_bolt(x, y, s = 1) { return [st([[x, y], [x - 60 * s, y + 120 * s], [x + 10 * s, y + 120 * s], [x - 60 * s, y + 260 * s]], 'contour', RED)]; }
function c7_tiara(x, y, s = 1, c = INK) { return [st([[x - 50 * s, y], [x - 38 * s, y - 110 * s], [x + 38 * s, y - 110 * s], [x + 50 * s, y], [x - 50 * s, y]], 'object', c), ln(x - 42 * s, y - 50 * s, x + 42 * s, y - 50 * s, 'detail', RED)]; }
function c7_ekg(x0, y, w, amp, c = GREY) { const p = []; for (let i = 0; i <= 60; i++) { const x = x0 + i * w / 60, u = i % 15; p.push([x, y - (u === 6 ? amp : u === 7 ? -amp * 0.5 : 0)]); } return [st(p, 'detail', c)]; }
function c7_zig(x, y, s = 1) { const z = (cx, cy, w, h) => rect(cx - w / 2, cy - h, w, h, 'contour'); return [...z(x, y, 760 * s, 140 * s), ...z(x, y - 140 * s, 520 * s, 130 * s), ...z(x, y - 270 * s, 300 * s, 120 * s)]; }
// ---- the card ----
chapterCard(7, 'The Last Days|in Babylon', '325 BC and after');
// 1. the Malli town
page('On the way down the river Indus', (P) => {
  P.add(coast('india'), P.s, { speed: 2.4 });
  P.add([river('india', 'indus'), river('india', 'hydaspes')], P.s + 0.5, { speed: 1.5 });
  P.add(route('india', ['hydaspes', 'malli', [70.4, 28.8], 'indusmouth'], { bend: 0.05 }), T('On the way down', 'down'));
  P.add(dot('india', 'malli', 'Malli', { side: 'r', cap: 52 }), T('On the way down', 'malli') - 0.3);
  P.add(write('Indus', 820, 620, 46, { align: 'c', c: BLUE }), T('On the way down', 'indus'));
});
page('The ladders break', (P) => {
  P.add([...walls(760, 1100, 900, 500)], P.s, { speed: 1.5 });
  P.add(c7_ladder(440, 900, 740, 420), P.s + 0.3, { speed: 1.4 });
  P.add([st([[570, 700], [610, 660], [590, 630], [640, 590]], 'contour', RED)], T('The ladders', 'break'));
  P.add(write('outside', 380, 160, 44, { align: 'c', c: GREY }), T('The ladders', 'break') + 0.2);
  P.add(write('inside', 1460, 160, 44, { align: 'c', c: GREY }), T('The ladders', 'break') + 0.4);
  P.add(stick(930, 400, 0.75, { hat: 'helmet', face: 'calm', arms: ['hold', 'down'], hold: 'shield' }), T('The ladders', 'alexander') - 0.2);
  P.add(write('ALONE', 1450, 380, 90, { align: 'c', c: RED, w: 7 }), T('The ladders', 'alone'));
});
page('And he jumps down', (P) => {
  P.add([...walls(760, 1100, 900, 500), ...c7_ladder(440, 900, 740, 420), st([[570, 700], [610, 660], [590, 630], [640, 590]], 'contour', RED), ...write('outside', 380, 160, 44, { align: 'c', c: GREY }), ...write('inside', 1460, 160, 44, { align: 'c', c: GREY })], P.s, { pre: true });
  const g = P.add(stick(930, 400, 0.75, { hat: 'helmet', face: 'calm', arms: ['hold', 'down'], hold: 'shield' }), P.s, { pre: true });
  P.drag(g, T('And he jumps', 'jumps'), { dx: 520, dy: 500, dur: 0.6 });
  P.fx('thud', T('And he jumps', 'down') + 0.6, { gain: 0.35 });
});
page('An arrow goes through', (P) => {
  P.add(c7_lungs(1100, 640, 1.6), P.s);
  P.add(c7_arrowP(240, 520, 520), T('An arrow', 'arrow') - 0.2);
  P.add(write('lung', 1460, 440, 60, { align: 'l', c: RED }), T('An arrow', 'lung'));
  P.add(arrowS(1450, 470, 1250, 560, { c: RED, w: 'detail', head: 22 }), T('An arrow', 'lung') + 0.3);
});
page(['An arrow goes', 'survives'], (P) => {
  P.add(stick(620, 900, 1.5, { hat: 'diadem', face: 'worry', arms: ['fold', 'down'] }), P.s);
  P.add(write('survives', 1300, 260, 80, { align: 'c' }), T('An arrow goes', 'survives'));
  P.add(write('never fully recovered?', 1300, 470, 56, { align: 'c', c: GREY }), T('An arrow goes', 'never') - 0.2);
});
// 2. desert, Susa, Hephaestion
page('Then comes the Gedrosian', (P) => {
  P.add(coast('persia'), P.s, { speed: 2.4 });
  P.add(route('persia', [[67.5, 25.6], 'gedrosia', 'pura', 'persepolis'], { bend: 0.06 }), T('Then comes the Gedrosian', 'gedrosian') - 0.3);
  P.add(dot('persia', 'gedrosia', 'Gedrosia', { side: 'd', cap: 50 }), T('Then comes the Gedrosian', 'gedrosian'));
  P.add(write('Pakistan + Iran', 1400, 260, 44, { align: 'c', c: GREY }), T('Then comes the Gedrosian', 'pakistan'));
});
page(['Then comes the Gedrosian', 'sixty'], (P) => {
  P.add(sun(1600, 220, 100, RED), P.s);
  P.add(write('60 DAYS', 700, 160, 140, { align: 'c', c: RED, w: 9 }), P.s + 0.1);
  P.add([st(qd([80, 760], [480, 620], [900, 760]), 'contour'), st(qd([760, 820], [1250, 660], [1840, 800]), 'contour')], T('Then comes the Gedrosian', 'sand') - 0.4, { speed: 1.4 });
  for (let i = 0; i < 4; i++) P.add(stick(900 + i * 200, 860, 0.6, { hat: 'helmet', face: 'sad', legs: 'walk', lean: 20 }), T('Then comes the Gedrosian', 'marching') + i * 0.2, { speed: 1.5 });
  for (let i = 0; i < 4; i++) P.add([st(qd([1330 + i * 40, 420], [1350 + i * 40, 460], [1330 + i * 40, 500]), 'detail', RED)], T('Then comes the Gedrosian', 'heat'));
});
page('Arrian says the losses', (P) => {
  P.add(stick(420, 900, 1.3, { beard: true, face: 'sad', arms: ['hold', 'down'], hold: 'scroll' }), P.s);
  P.add(write('Arrian', 420, 340, 54, { align: 'c' }), T('Arrian says', 'arrian'));
  P.add(write('huge losses', 1250, 180, 70, { align: 'c', c: GREY }), T('Arrian says', 'huge'));
  P.add(col(crowd(860, 1300, 880, 4, 0.7, {}), GREY), T('Arrian says', 'camp') - 0.4, { speed: 2 });
  P.add(write('camp followers', 1080, 560, 40, { align: 'c', c: GREY }), T('Arrian says', 'followers'));
  P.add(col([...mule(1600, 880, 1.5, -1)], GREY), T('Arrian says', 'animals') - 0.6, { speed: 1.6 });
  P.add(write('animals', 1600, 600, 40, { align: 'c', c: GREY }), T('Arrian says', 'animals'));
}, { quiet: true });
page('Then, Susa, three twenty four', (P) => {
  P.add([...columnsRow(400, 1520, 820, 420, 6), ln(330, 390, 1590, 390, 'contour'), ln(330, 830, 1590, 830, 'contour')], P.s, { speed: 1.6 });
  P.add(write('SUSA', 960, 150, 100, { align: 'c', w: 7 }), T('Then, Susa', 'susa'));
  P.add(write('324 BC', 960, 280, 56, { align: 'c', c: RED }), T('Then, Susa', 'three'));
  for (let i = 0; i < 4; i++) P.add([st(qd([400 + i * 280, 400], [540 + i * 280, 480], [680 + i * 280, 400]), 'detail', RED)], T('Then, Susa', 'party') - 0.3 + i * 0.1);
  for (let i = 0; i < 10; i++) P.add([ln(380 + hsh(i, 2) * 1160, 520 + hsh(i, 5) * 260, 394 + hsh(i, 2) * 1160, 532 + hsh(i, 5) * 260, 'detail', i % 2 ? RED : GREY)], T('Then, Susa', 'unlike') + i * 0.04);
});
page('Alexander marries two Persian', (P) => {
  P.add(stick(960, 900, 1.4, { hat: 'diadem', face: 'happy', arms: ['hold', 'hold'] }), P.s, { speed: 1.5 });
  P.add(stick(560, 900, 1.25, { robe: true, hat: 'tiara', face: 'happy', arms: ['hold', 'down'] }), T('Alexander marries', 'two') - 0.2, { speed: 1.5 });
  P.add(stick(1360, 900, 1.25, { robe: true, hat: 'tiara', face: 'happy', arms: ['hold', 'down'], dir: -1 }), T('Alexander marries', 'persian'), { speed: 1.5 });
  P.add(write('2', 960, 120, 130, { align: 'c', c: RED, w: 8 }), T('Alexander marries', 'two'));
  P.add(write('princesses', 1500, 200, 50, { align: 'c' }), T('Alexander marries', 'princesses'));
});
page(['Alexander marries', 'one'], (P) => {
  P.add(write("Darius's daughter", 560, 240, 46, { align: 'c', c: RED }), T('Alexander marries', 'dariuss'));
  P.add(ringAround(560, 600, 150, 330), T('Alexander marries', 'daughter'));
  P.add(write('once offered', 1560, 420, 40, { align: 'c', c: GREY }), T('Alexander marries', 'offered') - 0.3);
}, { keep: true });
page('Then, in October, at Ecbatana', (P) => {
  P.add([...bed(960, 860, 1.4), ...stick(960 - 210 * 1.4, 860 - 70 * 1.4, 1.3, { legs: 'lie', face: 'sad' })], P.s);
  P.add(write('Hephaestion', 960, 170, 80, { align: 'c' }), T('Then, in October', 'hephaestion'));
  P.add(write('October, Ecbatana', 960, 290, 46, { align: 'c', c: GREY }), T('Then, in October', 'ecbatana'));
  P.add([...held('cup', [1560, 620], 1.5, 1, ARMS.down)], T('Then, in October', 'drinking') - 0.3);
});
page(['Then, in October', 'dies'], (P) => {
  P.add(stick(760, 900, 1.45, { hat: 'diadem', face: 'sad', arms: ['hold', 'down'] }), P.s);
  P.add(col(stick(1180, 900, 1.45, { face: 'calm', arms: ['hold', 'down'], dir: -1 }), GREY), T('His closest', 'his') - 0.2);
  P.add(write('the other Alexander', 960, 200, 64, { align: 'c', c: GREY }), T('His closest', 'other'));
}, { quiet: true, maxSlow: 2 });
page('His grief knows no limits', (P) => {
  P.add(stick(560, 900, 1.5, { hat: 'diadem', face: 'sad', arms: ['hold', 'down'] }), P.s);
  for (let i = 0; i < 5; i++) P.add([st(qd([930 + i * 26, 560], [950 + i * 26, 610], [925 + i * 26, 660]), 'fine', GREY)], T('His grief', 'hair') + i * 0.05);
  P.add(c7_scissors(980, 420, 1.3), T('His grief', 'cuts'));
  P.add(write('no limits', 1400, 200, 70, { align: 'c', c: RED }), T('His grief', 'limits') - 0.3);
});
page(['His grief knows', 'manes'], (P) => {
  P.add(horse(620, 860, 1.4, 1), P.s);
  P.add(mule(1420, 860, 2.0, -1), T('His grief knows', 'mule') - 0.5);
  P.add(c7_scissors(820, 420, 0.9), T('His grief knows', 'manes'));
  P.add(c7_scissors(1290, 520, 0.9), T('His grief knows', 'cut'));
  P.add(write('manes + tails', 960, 140, 60, { align: 'c' }), T('His grief knows', 'tails'));
});
page('Eight months later', (P) => {
  P.add(c7_hourglass(560, 820, 1.6), P.s);
  P.add(write('8 months', 1300, 300, 110, { align: 'c', c: RED, w: 7 }), T('Eight months', 'eight'));
  P.add(write('his turn', 1300, 520, 70, { align: 'c' }), T('Eight months', 'turn') - 0.3);
});
// 3. Babylon, the fever, the ring
page('Spring, three twenty three', (P) => {
  P.add(c7_zig(960, 860, 1.1), P.s, { speed: 1.4 });
  P.add(write('BABYLON', 960, 150, 110, { align: 'c', w: 7 }), T('Spring, three', 'babylon') - 0.4);
  P.add(write('spring 323 BC', 960, 300, 56, { align: 'c', c: RED }), T('Spring, three', 'three'));
});
page('Then, after a night of drinking', (P) => {
  P.add(stick(640, 900, 1.35, { hat: 'diadem', face: 'happy', arms: ['cheer', 'down'], hold: 'cup', lean: 12 }), P.s);
  P.add(stick(1260, 900, 1.35, { face: 'happy', arms: ['cheer', 'down'], hold: 'cup', dir: -1, lean: -12 }), T('Then, after a night', 'friend') - 0.4);
  P.add(moon(1650, 200, 60, 0), T('Then, after a night', 'night'));
  P.add(write('a night of drinking', 960, 140, 56, { align: 'c', c: GREY }), T('Then, after a night', 'drinking'));
});
page(['Then, after a night', 'fever'], (P) => {
  P.add([...bed(760, 860, 1.4), ...stick(760 - 210 * 1.4, 860 - 70 * 1.4, 1.3, { legs: 'lie', hat: 'diadem', face: 'sad' })], P.s, { speed: 1.4 });
  P.add(c7_thermo(1460, 760, 1.4), P.s + 0.4);
  P.add(write('FEVER', 1460, 220, 80, { align: 'c', c: RED, w: 6 }), P.s + 0.6);
  P.add(speech(240, 220, 380, 150, '. . .', 60), T('Then, after a night', 'speak') - 0.4);
  P.add(write("can't speak", 430, 420, 44, { align: 'c', c: GREY }), T('Then, after a night', 'speak'));
});
page('The story goes that he pulled off his ring', (P) => {
  P.add([...bed(700, 880, 1.3), ...stick(700 - 210 * 1.3, 880 - 70 * 1.3, 1.2, { legs: 'lie', hat: 'diadem', face: 'sad' })], P.s, { speed: 1.5 });
  const pd = stick(1450, 880, 1.35, { hat: 'helmet', face: 'shock', arms: ['reach', 'down'], dir: -1 });
  P.add(pd, T('The story goes that he', 'ring') - 0.3);
  const rx = 520, ry = 600, rg = P.add(c7_ring(rx, ry, 34), T('The story goes that he', 'ring'));
  P.drag(rg, T('The story goes that he', 'handed'), { dx: pd.anchor.hand[0] - rx, dy: pd.anchor.hand[1] - 20 - ry, dur: 0.9 });
  P.add(write('Perdiccas', 1450, 280, 60, { align: 'c' }), T('The story goes that he', 'perdiccas'));
});
page('Who gets the kingdom', (P) => {
  P.add([st([[760, 640], [740, 400], [860, 520], [960, 360], [1060, 520], [1180, 400], [1160, 640], [760, 640]], 'contour', RED)], P.s);
  P.add(write('?', 1400, 330, 220, { align: 'c', c: RED, w: 11 }), T('Who gets', 'kingdom') - 0.3);
  P.add(crowd(200, 620, 900, 3, 1.0, { hat: 'helmet' }), P.s + 0.5, { speed: 1.6 });
});
page('To the strongest.', (P) => {
  P.add(write('TO THE', 960, 260, 130, { align: 'c', w: 9 }), P.s);
  P.add(write('STRONGEST', 960, 450, 170, { align: 'c', c: RED, w: 11 }), T('To the strongest', 'strongest'));
  P.add(underline(560, 1360, 680), T('To the strongest', 'strongest') + 0.6);
});
page('At least, that\'s what', (P) => {
  P.add(stick(500, 900, 1.3, { beard: true, face: 'calm', arms: ['hold', 'down'], hold: 'scroll' }), P.s);
  P.add(write('one writer', 500, 330, 50, { align: 'c' }), T('At least', 'writer'));
  for (let i = 0; i < 3; i++) P.add(stick(1150 + i * 260, 900, 1.1, { face: 'worry', arms: ['hip', 'hip'], beard: i === 1, dir: -1 }), T('At least', 'others') - 0.4 + i * 0.2, { speed: 1.4 });
  P.add(write('not so sure', 1410, 260, 60, { align: 'c', c: RED }), T('At least', 'sure') - 0.3);
});
page('On the tenth or eleventh', (P) => {
  P.add([...rect(560, 260, 800, 560, 'contour'), ln(560, 380, 1360, 380, 'object'), circ(700, 260, 16, 16, 'detail'), circ(1220, 260, 16, 16, 'detail')], P.s);
  P.add(write('JUNE', 960, 290, 70, { align: 'c' }), T('On the tenth', 'june') - 0.3);
  P.add(write('10', 800, 480, 160, { align: 'c', c: RED, w: 8 }), T('On the tenth', 'tenth'));
  P.add(write('or 11', 1140, 540, 90, { align: 'c', c: RED }), T('On the tenth', 'eleventh'));
  P.add(write('323 BC', 960, 860, 56, { align: 'c', c: GREY }), T('On the tenth', 'three'));
});
page(['On the tenth', 'declared'], (P) => {
  P.add([st(arcP(960, 620, 200, 60, 0, TAU + 0.15), 'contour', GREY), st([[770, 640], [700, 740]], 'detail', GREY), st([[790, 650], [760, 760]], 'detail', GREY)], P.s);
  P.add(write('declared dead', 960, 300, 80, { align: 'c', c: GREY }), T('On the tenth', 'dead') - 0.3);
  P.add(write('age 32', 960, 780, 56, { align: 'c', c: GREY }), T('On the tenth', 'thirty'));
}, { quiet: true });
page('That night, a Babylonian astronomer', (P) => {
  P.add(stick(460, 900, 1.35, { beard: true, face: 'worry', arms: ['up', 'down'], look: -1 }), P.s);
  P.add(c7_tablet(820, 880, 1.2), T('That night', 'wrote') - 0.4);
  for (let i = 0; i < 4; i++) P.add(c7_star(1000 + i * 220, 160 + (i % 2) * 90), T('That night', 'skies') - 0.6 + i * 0.1);
  P.add([...c7_cloud(1150, 330, 1.3), ...c7_cloud(1550, 300, 1.1)], T('That night', 'clouds'));
  P.add(write('clouds', 1350, 420, 56, { align: 'c', c: GREY }), T('That night', 'clouds') + 0.5);
  P.add(write('astronomer', 460, 300, 46, { align: 'c', c: GREY }), T('That night', 'astronomer'));
});
// 4. THAT ROOM (the PEAK): the deathbed of the cold open again
page('So now, that room', (P) => {
  P.add(deathbed(760, 860, 2.1), P.s);
  P.add([...rect(1560, 360, 260, 500, 'contour'), circ(1600, 620, 12, 12, 'detail')], T('So now', 'that') - 0.2);
  P.add(write('THAT ROOM', 1200, 170, 100, { align: 'c', c: RED, w: 7 }), T('So now', 'room') - 0.3);
});
page('The generals argue', (P) => {
  P.add(deathbed(960, 900, 1.25), P.s, { speed: 1.8 });
  for (const [x, d] of [[300, 1], [1620, -1]]) P.add(stick(x, 900, 1.05, { hat: 'helmet', face: 'angry', arms: ['point', 'hip'], dir: d }), P.s + 0.5 + (x > 960 ? 0.3 : 0), { speed: 1.5 });
  P.add(write('for days', 960, 150, 56, { align: 'c', c: GREY }), T('The generals', 'days'));
  P.add(write('NO DECAY', 960, 260, 100, { align: 'c', c: RED, w: 7 }), T('The generals', 'decay') - 0.3);
});
page('Doctor Katherine Hall', (P) => {
  P.add(stick(480, 900, 1.45, { robe: true, face: 'calm', arms: ['point', 'down'], hold: 'book' }), P.s);
  P.add(write('Dr Katherine Hall', 1250, 150, 70, { align: 'c' }), T('Doctor Katherine', 'hall') - 0.3);
  P.add(write('University of Otago', 1250, 270, 46, { align: 'c', c: GREY }), T('Doctor Katherine', 'otago'));
  P.add([st([[1150, 420], [1200, 380], [1230, 460], [1270, 520]], 'detail'), st([[1300, 510], [1330, 560], [1270, 650], [1210, 680]], 'detail')], T('Doctor Katherine', 'new'));
  P.add(write('New Zealand', 1250, 700, 40, { align: 'c', c: GREY }), T('Doctor Katherine', 'zealand'));
  P.add([circ(1620, 470, 60, 60, 'object', RED), ln(1600, 540, 1640, 540, 'detail', RED), ln(1605, 560, 1635, 560, 'detail', RED)], T('Doctor Katherine', 'theory') - 0.3);
  P.add(write('a theory', 1620, 600, 44, { align: 'c', c: RED }), T('Doctor Katherine', 'theory'));
});
page('A rare illness', (P) => {
  P.add(write('a rare illness', 960, 200, 56, { align: 'c', c: GREY }), P.s);
  P.add(write('GUILLAIN-BARRÉ', 960, 360, 140, { align: 'c', w: 9, max: 1700 }), T('A rare illness', 'ghee') - 0.2);
  P.add(write('syndrome', 960, 590, 80, { align: 'c', c: RED }), T('A rare illness', 'syndrome') - 0.2);
  P.add(underline(420, 1500, 540), T('A rare illness', 'syndrome') + 0.4);
});
page('It can paralyse the body', (P) => {
  // the body big (head left, feet right), paralysis creeping from the feet upward (a red marker dragged feet -> neck)
  const S = 2.2, s2 = S * 0.95, X0 = 1000 - 210 * S, Y0 = 860 - 70 * S, R = 44 * s2;
  P.add(deathbed(1000, 860, S, { face: 'calm' }), P.s, { speed: 2 });
  const feet = X0 + 360 * s2, neck = X0 + 90 * s2;
  const mk = P.add([...arrowS(feet + 40, 500, feet - 100, 500, { c: RED, w: 'contour', head: 34 })], P.s + 0.5);
  P.drag(mk, T('It can paralyse', 'paralyse') + 0.2, { dx: -(feet - neck - 60), dur: 1.0 });
  const hs = []; for (let i = 0; i < 10; i++) { const x = feet - 30 - i * (feet - neck) / 10; hs.push(ln(x + 12, 590, x - 12, 680, 'detail', RED)); }
  P.add(hs, T('It can paralyse', 'feet'), { speed: 3 });
  P.add(write('feet upward', (feet + neck) / 2, 380, 64, { align: 'c', c: RED }), T('It can paralyse', 'upward'));
  P.add(ringAround(X0, Y0 - R, 140, 130, INK), T('It can paralyse', 'mind') - 0.2);
  P.add(write('mind clear', X0, 300, 60, { align: 'c' }), T('It can paralyse', 'clear') - 0.3);
});
page('Ancient doctors judged death', (P) => {
  P.add([ln(960, 120, 960, 880, 'detail', GREY)], P.s);
  P.add([circ(420, 520, 120, 120, 'contour'), circ(390, 500, 8, 8, 'detail'), ln(470, 580, 520, 580, 'detail')], P.s + 0.2);
  for (let i = 0; i < 3; i++) P.add([st(qd([570, 560 + i * 30], [650, 520 + i * 30], [730, 570 + i * 30]), 'detail', GREY)], T('Ancient doctors', 'breath') + i * 0.1);
  P.add(write('BREATH', 520, 220, 80, { align: 'c', w: 6 }), T('Ancient doctors', 'breath'));
  P.add(c7_tick(780, 260, 1.2), T('Ancient doctors', 'breath') + 0.6);
  P.add(c7_heart(1440, 530, 11, INK), T('Ancient doctors', 'pulse') - 0.6);
  P.add(write('PULSE', 1440, 220, 80, { align: 'c', w: 6 }), T('Ancient doctors', 'pulse') - 0.2);
  P.add(cross(1440, 520, 150), T('Ancient doctors', 'pulse') + 0.4);
  P.add(write('ancient doctors', 520, 800, 44, { align: 'c', c: GREY }), T('Ancient doctors', 'doctors'));
});
page('A paralysed man, barely', (P) => {
  P.add(deathbed(760, 860, 1.6, { face: 'calm' }), P.s, { speed: 1.4 });
  P.add([st(qd([380, 640], [330, 600], [380, 560]), 'fine', GREY)], T('A paralysed', 'barely'));
  P.add(c7_ekg(1180, 420, 560, 12), T('A paralysed', 'breathing'));
  P.add(write('looks dead', 1460, 560, 70, { align: 'c', c: GREY }), T('A paralysed', 'look') - 0.2);
});
page('If she\'s right', (P) => {
  P.add(deathbed(760, 870, 2.1, { face: 'worry' }), P.s);
  P.add(write('unable to move', 1500, 140, 50, { align: 'c', c: GREY }), T("If she's right", 'unable'));
  P.add(write('STILL ALIVE?', 1300, 260, 110, { align: 'c', c: RED, w: 8 }), T("If she's right", 'still'));
  for (let i = 0; i < 6; i++) P.add([ln(1450 + i * 50, 420, 1450 + i * 50, 520, 'object', RED)], T("If she's right", 'days') - 0.6 + i * 0.12);
  P.add(write('for days', 1580, 540, 50, { align: 'c', c: RED }), T("If she's right", 'days') + 0.2);
  P.fx('riser', T("If she's right", 'alive') - 0.8, { gain: 0.25 });
});
page('Other scholars call it', (P) => {
  for (const [x, d] of [[520, 1], [1400, -1]]) P.add(stick(x, 900, 1.3, { beard: x < 960, face: 'calm', arms: ['hold', 'down'], hold: 'book', dir: d }), P.s + (x > 960 ? 0.5 : 0));
  P.add(write('interesting...', 960, 180, 64, { align: 'c' }), T('Other scholars', 'interesting'));
  P.add(write('impossible to prove', 960, 320, 56, { align: 'c', c: RED }), T('Other scholars', 'impossible'));
  P.add(write('?', 960, 480, 160, { align: 'c', c: GREY, w: 8 }), T('Other scholars', 'prove'));
});
page('Others blame malaria', (P) => {
  P.add(c7_mosq(320, 520, 1.6), P.s, { speed: 1.8 });
  P.add(write('malaria', 320, 700, 46, { align: 'c' }), T('Others blame', 'malaria'));
  P.add(c7_glass(800, 640, 1.3), T('Others blame', 'typhoid') - 0.3, { speed: 1.8 });
  P.add(write('typhoid', 800, 700, 46, { align: 'c' }), T('Others blame', 'typhoid'));
  P.add(c7_arrowP(1140, 520, 300), T('Others blame', 'arrow') - 0.3, { speed: 1.8 });
  P.add(write('old arrow wound', 1290, 700, 46, { align: 'c' }), T('Others blame', 'wound'));
});
page(['Others blame', 'which'], (P) => {
  P.add([...c7_bottle(1700, 640, 1.2), ...write('poison', 1700, 700, 46, { align: 'c' })], P.s, { speed: 1.6 });
  P.add([...rect(1480, 160, 420, 110, 'contour', RED), ...write('FABRICATION', 1690, 190, 50, { align: 'c', c: RED, max: 380 })], T('Others blame', 'fabrication') - 0.4);
  P.add(write('Plutarch:', 1690, 90, 40, { align: 'c', c: GREY }), T('Others blame', 'plutarch'));
  P.fx('stamp', T('Others blame', 'fabrication'), { gain: 0.35 });
}, { keep: true });
page('We will never know', (P) => {
  P.add(c7_coffin(960, 800, 1.8), P.s);
  P.add(write('?', 960, 160, 220, { align: 'c', c: RED, w: 11 }), T('We will never', 'know'));
  P.add(write('they lost the body', 960, 860, 50, { align: 'c', c: GREY }), T('We will never', 'lost'));
});
// 5. the funeral cart, the hijack, the nose
page('His generals built him a golden', (P) => {
  P.add(tr(cart(0, 0, 1), 700, 820, 1.4, -1).map((k) => k), P.s, { speed: 1.4 });
  P.add([...columnsRow(520, 880, 660, 220, 4), st([[480, 440], [700, 330], [920, 440], [480, 440]], 'contour', RED)], T('His generals built', 'golden'));
  P.add(write('golden funeral cart', 700, 200, 60, { align: 'c', c: RED }), T('His generals built', 'funeral'));
  for (let i = 0; i < 3; i++) P.add(mule(1380 + i * 200, 840, 1.15, 1), T('His generals built', 'mules') - 1.0 + i * 0.25, { speed: 1.5 });
  P.add(write('64 mules', 1560, 560, 80, { align: 'c', c: RED }), T('His generals built', 'sixty'));
});
page('In three twenty one', (P) => {
  P.add(coast('levant'), P.s, { speed: 2.4 });
  P.add(write('321 BC', 360, 130, 70, { align: 'c', c: RED }), T('In three twenty', 'three'));
  const [dx0, dy0] = proj('levant', ...PL.damascus), cx = dx0 + 60, cy = dy0 + 140;
  P.add([...arrowS(dx0 - 40, dy0 - 20, 920, 110, { c: GREY, w: 'detail', bend: 0.1 }), ...write('to Macedonia', 890, 70, 36, { align: 'r', c: GREY })], P.s + 0.6);
  const g = P.add([...tr(cart(0, 0, 1), cx, cy, 0.45, -1), ...stick(cx - 230, cy + 10, 0.5, { face: 'smug', legs: 'walk', arms: ['back', 'down'], dir: -1 }), ...write('Ptolemy', cx - 230, cy + 30, 40, { align: 'c', c: RED })], T('In three twenty', 'ptolemy') - 0.5, { speed: 1.4 });
  const tx = 650, ty = 760;
  P.drag(g, T('In three twenty', 'hijacked'), { dx: tx - cx, dy: ty - cy, dur: 1.2 });
  P.add(write('Egypt', 220, 690, 60, { align: 'c' }), T('In three twenty', 'egypt'));
  P.add(dot('levant', 'alexandria', 'Alexandria', { side: 'u', cap: 46 }), T('In three twenty', 'alexandria') - 0.3);
});
page('Yes. They stole his corpse', (P) => {
  P.add([...tr(cart(0, 0, 1), 1250, 820, 1.4, -1), ...c7_coffin(1250, 680, 0.6, INK)], P.s, { speed: 1.6 });
  P.add(stick(560, 880, 1.3, { face: 'smug', legs: 'walk', arms: ['back', 'down'], dir: -1 }), P.s + 0.3);
  P.add(write('Ptolemy', 560, 300, 50, { align: 'c' }), P.s + 0.5);
  P.add([...rot([...rect(1000, 330, 440, 140, 'contour', RED), ...write('STOLEN', 1220, 365, 80, { align: 'c', c: RED, w: 7 })], 1220, 400, -0.12)], T('Yes. They stole', 'stole'));
  P.fx('stamp', T('Yes. They stole', 'stole') + 0.4, { gain: 0.4 });
});
page('Three hundred years later', (P) => {
  P.add(c7_coffin(1220, 860, 1.4), P.s, { speed: 1.5 });
  P.add(write('300 years later', 1220, 160, 64, { align: 'c', c: RED }), T('Three hundred', 'three'));
  P.add(stick(460, 900, 1.4, { face: 'happy', arms: ['reach', 'down'], robe: true }), T('Three hundred', 'augustus') - 0.5);
  P.add([st(arcP(460, 900 - 312 * 1.4, 70, 60, Math.PI + 0.2, TAU - 0.2), 'detail', INK)], T('Three hundred', 'augustus') - 0.1);
  P.add(write('Augustus', 460, 270, 56, { align: 'c' }), T('Three hundred', 'augustus'));
});
page(['Three hundred years', 'accidentally'], (P) => {
  P.add([circ(1060, 520, 190, 200, 'contour'), circ(1010, 470, 10, 10, 'detail'), ln(990, 610, 1060, 612, 'detail'), st(arcP(1060, 470, 196, 120, Math.PI + 0.2, TAU - 0.2), 'detail', RED)], P.s);
  const n = P.add([st([[870, 470], [810, 545], [878, 552]], 'contour')], P.s + 0.4);
  P.add(stick(1620, 900, 1.15, { face: 'shock', arms: ['reach', 'down'], dir: -1 }), P.s + 0.6, { speed: 2 });
  P.drag(n, T('Three hundred years', 'broke'), { dx: -110, dy: 330, dur: 0.6 });
  P.add(write('oops', 1620, 330, 56, { align: 'c', c: GREY }), T('Three hundred years', 'nose') + 0.2);
  P.add(write('the nose', 620, 380, 50, { align: 'c', c: RED }), P.s + 1.0);
});
page('After the year two hundred', (P) => {
  P.add([...rect(560, 300, 800, 300, 'contour'), ln(620, 380, 1300, 380, 'fine'), ln(620, 430, 1250, 430, 'fine'), ln(620, 480, 900, 480, 'fine')], P.s);
  P.add(write('AD 215', 960, 160, 90, { align: 'c', c: RED, w: 7 }), T('After the year', 'two'));
  P.add(write('. . . silent', 1100, 520, 50, { align: 'c', c: GREY }), T('After the year', 'silent'));
});
page(['After the year', 'tomb'], (P) => {
  P.add(coast('egypt'), P.s, { speed: 2.4 });
  P.add(dot('egypt', 'alexandria', 'Alexandria', { side: 'u', cap: 50 }), P.s + 0.5);
  const [x, y] = proj('egypt', ...PL.alexandria);
  for (let i = 0; i < 3; i++) P.add(write('?', x - 120 + i * 120, y - 240, 80, { align: 'c', c: RED }), T('After the year', 'never') - 0.3 + i * 0.15);
  P.add(write('never found', 600, 640, 60, { align: 'c', c: RED }), T('After the year', 'found'));
});
// 6. the domino replay: the whole chain, tipped one per line
const c7_DY = 780, c7_S = 1.45, c7_X = (i) => 250 + i * 225;
function c7_icon(i) { const x = c7_X(i);
  if (i === 0) return tr(horse(0, 0, 0.36, 1), x - 10, 480);
  if (i === 1) return knife(x - 55, 420, 1.1);
  if (i === 2) return stick(x, 500, 0.42, { hat: 'tiara', legs: 'run', face: 'shock', dir: -1, arms: ['up', 'up'] });
  if (i === 3) return c7_bolt(x + 30, 250, 0.9);
  if (i === 4) return [...rot(c7_tiara(x, 480, 0.9), x, 480, 0.5), ln(x - 60, 490, x + 70, 490, 'detail', GREY)];
  if (i === 5) return [...waves(x - 90, x + 90, 470, 3, BLUE, 'detail'), ...write('NO', x, 360, 60, { align: 'c', c: RED })];
  return [...c7_ring(x, 430, 40), ...write('?', x + 70, 330, 60, { align: 'c', c: RED })]; }
const c7_dom = (i, fallen) => { const x = c7_X(i); const d = fallen ? rot(domino(x, c7_DY, c7_S, '', { c: GREY }), x + 47 * c7_S, c7_DY, 1.25) : domino(x, c7_DY, c7_S); return d; };
const c7_lab = (i, fallen) => write(DOMS[i], c7_X(i) + 6, c7_DY + 40, 22, { align: 'c', c: fallen ? GREY : INK, max: 200 });
const c7_LINES = [['A boy tames', 'small'], ['A knife in', 'king'], ['At Issus', 'runs'], ['At Siwa', 'calls'], ['At Gaugamela', 'falls'], ['At the Hyphasis', 'no'], ['Just a ring', 'strongest']];
function c7_tip(P, i) { const x = c7_X(i); const g = P.add(c7_dom(i, false), P.s, { pre: true }); const [pf, w] = c7_LINES[i]; P.drag(g, T(pf, w), { rot: 1.25, pivot: [x + 47 * c7_S, c7_DY], dur: 0.6 }); P.fx('thud', T(pf, w) + 1.0, { gain: i === 6 ? 0.45 : 0.3 }); }
page('So, how did he rise', (P) => {
  P.add(arrowS(160, 520, 160, 220, { c: RED }), T('So, how did he rise', 'rise'));
  P.add([st([[1780, 220], [1750, 300], [1800, 380], [1760, 500]], 'contour', RED)], T('So, how did he rise', 'fall'));
  for (let i = 0; i < 7; i++) P.add(c7_dom(i, false), P.s + i * 0.15, { speed: 1.6 });
  P.add(write('watch the dominoes', 960, 140, 70, { align: 'c', c: RED }), T('So, how did he rise', 'dominoes') - 0.3);
});
page('A boy tames a horse', (P) => {
  for (let i = 4; i < 7; i++) P.add(c7_dom(i, false), P.s, { pre: true });
  P.add(write('watch the dominoes', 960, 140, 70, { align: 'c', c: RED }), P.s, { pre: true });
  for (const [i, pf] of [[0, 'A boy tames'], [1, 'A knife in'], [2, 'At Issus'], [3, 'At Siwa']]) { P.add([...c7_icon(i), ...c7_lab(i, false)], T(pf), { speed: 1.5 }); c7_tip(P, i); }
});
page('At Gaugamela', (P) => {
  for (let i = 0; i < 4; i++) P.add([...c7_dom(i, true), ...c7_icon(i), ...c7_lab(i, false)], P.s, { pre: true });
  P.add(write('watch the dominoes', 960, 140, 70, { align: 'c', c: RED }), P.s, { pre: true });
  for (const [i, pf] of [[4, 'At Gaugamela'], [5, 'At the Hyphasis'], [6, 'And in Babylon']]) { P.add([...c7_icon(i), ...c7_lab(i, false)], T(pf), { speed: 1.5 }); c7_tip(P, i); }
  P.add(write('no grown son', c7_X(6) - 80, 870, 40, { align: 'c', c: RED }), T('And in Babylon', 'son') - 0.3);
});
// 7. aftermath
page('His wife Roxana was six months', (P) => {
  P.add([...stick(560, 900, 1.4, { robe: true, face: 'worry', arms: ['hold', 'down'] }), st(arcP(600, 700, 60, 80, -1.3, 1.3), 'detail')], P.s);
  P.add(write('Roxana', 560, 260, 56, { align: 'c' }), T('His wife Roxana', 'roxana'));
  P.add(write('6 months', 900, 560, 50, { align: 'l', c: RED }), T('His wife Roxana', 'six'));
  P.add(stick(1450, 900, 1.3, { face: 'worry', arms: ['hold', 'down'], dir: -1 }), T('His wife Roxana', 'half') - 0.3);
  P.add(write('half brother', 1450, 280, 50, { align: 'c' }), T('His wife Roxana', 'brother'));
  P.add(write('?', 1650, 420, 120, { align: 'c', c: RED, w: 7 }), T('His wife Roxana', 'alone'));
});
page('So the strongest fought', (P) => {
  const E = empire('east'), W = E.filter((k) => k.p[0][0] < 860), Ea = E.filter((k) => k.p[0][0] >= 860);
  P.add(coast('east', { c: GREY }), P.s, { speed: 2.4 });
  P.add(W, P.s + 0.4, { speed: 2.5 }); const ge = P.add(Ea, P.s + 0.6, { speed: 2.5 });
  P.add(write('40 years', 1600, 80, 70, { align: 'c', c: RED, w: 7 }), T('So the strongest', 'forty'));
  P.add([st([[880, 260], [840, 380], [900, 480], [850, 600], [890, 760]], 'contour', RED)], T('So the strongest', 'tore') - 0.6);
  P.drag(ge, T('So the strongest', 'tore'), { dx: 130, dur: 0.6 });
});
page('His mother was murdered', (P) => {
  P.add(c7_candle(700, 820, 1.4), P.s);
  P.add(write('his mother', 700, 870, 46, { align: 'c', c: GREY }), T('His mother', 'mother'));
  P.add(c7_candle(1220, 820, 1.2), T('His mother', 'son') - 0.6);
  P.add(write('his son', 1220, 870, 46, { align: 'c', c: GREY }), T('His mother', 'son'));
}, { quiet: true, maxSlow: 2 });
page('He built it in eleven years', (P) => {
  P.add(c7_bricks(520, 820, 1.4, 4), P.s, { speed: 1.6 });
  P.add(write('11 years', 520, 220, 90, { align: 'c', w: 7 }), T('He built it', 'eleven'));
  P.add(arrowS(900, 560, 1100, 560, { c: RED }), T('He built it', 'apart') - 0.4);
  P.add([...rot(rect(1300, 760, 140, 70, 'detail'), 1370, 795, 0.4), ...rot(rect(1480, 790, 140, 70, 'detail'), 1550, 825, -0.3), ...rect(1640, 820, 140, 70, 'detail')], T('He built it', 'apart'));
  P.add(c7_thermo(1400, 600, 0.9), T('He built it', 'fever'));
  P.add(write('about 10 days', 1550, 220, 70, { align: 'c', c: RED }), T('He built it', 'ten'));
});
page('Like his hero Achilles', (P) => {
  P.add(col(stick(1300, 900, 1.5, { hat: 'helmet', face: 'calm', arms: ['hold', 'hold'], hold: 'spear', holdB: 'shield', dir: -1 }), GREY), P.s);
  P.add(write('Achilles', 1300, 180, 56, { align: 'c', c: GREY }), T('Like his hero', 'achilles'));
  P.add(stick(620, 900, 1.5, { hat: 'diadem', face: 'calm', arms: ['hold', 'down'] }), T('Like his hero', 'he') - 0.2);
  P.add(write('chose glory', 620, 120, 64, { align: 'c', c: RED }), T('Like his hero', 'glory') - 0.2);
  P.add(write('died young', 620, 230, 50, { align: 'c', c: GREY }), T('Like his hero', 'young') - 0.2);
}, { maxSlow: 2 });
page('Ptolemy\'s family ruled', (P) => {
  P.add([...pyramid(560, 860, 1.6), ...pyramid(980, 860, 1.1)], P.s, { speed: 1.4 });
  P.add([...waves(1150, 1800, 860, 5, BLUE, 'detail')], P.s + 0.5);
  P.add(write("Ptolemy's family", 1380, 200, 64, { align: 'c' }), T("Ptolemy's family", 'family'));
  P.add(write('almost 300 years', 1380, 330, 60, { align: 'c', c: RED }), T("Ptolemy's family", 'three'));
});
page(['Ptolemy\'s family', 'last'], (P) => {
  P.add(stick(760, 900, 1.6, { robe: 'red', hat: 'crown', face: 'smug', arms: ['hip', 'down'] }), P.s);
  P.add(write('CLEOPATRA', 1360, 300, 100, { align: 'c', w: 7 }), T("Ptolemy's family", 'cleopatra') - 0.3);
  P.add(write('the last', 1360, 460, 56, { align: 'c', c: GREY }), T("Ptolemy's family", 'last') + 0.2);
});
page('If you want to see another empire fall', (P) => {
  P.add([...rect(980, 240, 820, 470, 'contour'), st([[1320, 380], [1320, 570], [1490, 475], [1320, 380]], 'contour', RED)], P.s);
  P.add(temple(520, 760, 0.9), P.s + 0.3, { speed: 2 });
  for (let i = 0; i < 5; i++) P.add(i < 3 ? rot(domino(220 + i * 150, 900, 0.7, '', { c: GREY }), 220 + i * 150 + 33, 900, 1.25) : domino(220 + i * 150, 900, 0.7), T('If you want', 'domino') - 0.4 + i * 0.1, { speed: 1.8 });
  P.add(write('THE FALL OF ROME', 1390, 760, 64, { align: 'c', w: 5.5 }), T('If you want', 'film'));
  P.add(write('watch next', 1390, 140, 60, { align: 'c', c: RED }), T('If you want', 'watch'));
});
page('And subscribe', (P) => {
  const b = [st([[620, 420], [1300, 420], [1340, 460], [1340, 600], [1300, 640], [620, 640], [580, 600], [580, 460], [620, 420]], 'contour', RED), ...write('SUBSCRIBE', 960, 480, 90, { align: 'c', c: RED, w: 7 })];
  P.add(tr(b, -480, -264, 1.5), P.s);
  P.add(stick(230, 900, 1.2, { face: 'happy', arms: ['point', 'down'] }), P.s + 0.8, { speed: 1.5 });
  P.add(c7_bell(1640, 640, 1.6), T('And subscribe', 'miss') - 0.4);
  P.add(write('the next one', 960, 760, 60, { align: 'c', c: GREY }), T('And subscribe', 'next'));
  P.fx('ding', T('And subscribe', 'miss'), { gain: 0.3 });
});
kitExport({});
