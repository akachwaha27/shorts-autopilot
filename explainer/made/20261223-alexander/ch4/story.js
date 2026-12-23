// Chapter 4: The City Made of Barley (Tyre, the causeway, Egypt, Alexandria's barley plan, Siwa, son of Zeus)
setPH(__PH__); const DURATION = PH[PH.length - 1].e + 1.4;
const T = at;
// ---- chapter props (prefix c4_) ----
function c4_island(x, y, s = 1) { return [st(arcP(x, y, 270 * s, 70 * s, 0, TAU + 0.1), 'contour'), ...walls(x - 180 * s, x + 180 * s, y - 20 * s, 160 * s), ...rect(x - 60 * s, y - 250 * s, 70 * s, 70 * s, 'detail')]; }
function c4_head(x, cy, R, o = {}) { const s = R / 44; const k = stick(x, cy + 150 * s + 120 * s + R * 0.96, s, { face: o.face || 'calm', beard: o.beard, hat: o.hat, arms: ['down', 'down'] }); const out = k.filter((q) => Math.max(...q.p.map((p) => p[1])) < cy + R * 1.6);
  out.push(st([[x - R * 2.6, 900], [x - R * 2.2, cy + R * 1.7], [x - R * 0.4, cy + R * 1.35]], 'contour')); out.push(st([[x + R * 0.4, cy + R * 1.35], [x + R * 2.2, cy + R * 1.7], [x + R * 2.6, 900]], 'contour')); return out; }
function c4_nemes(x, cy, R) { return [st(arcP(x, cy - R * 0.1, R * 1.15, R * 1.12, Math.PI + 0.05, TAU - 0.05), 'contour'), st([[x - R * 1.15, cy - R * 0.1], [x - R * 1.45, cy + R * 1.3], [x - R * 0.85, cy + R * 1.35]], 'contour'), st([[x + R * 1.15, cy - R * 0.1], [x + R * 1.45, cy + R * 1.3], [x + R * 0.85, cy + R * 1.35]], 'contour'),
  ...[0.3, 0.6, 0.9].map((u) => ln(x - R * (1.15 + u * 0.3), cy + R * (-0.1 + u * 1.4), x - R * (0.95 + u * 0.1), cy + R * (-0.1 + u * 1.4), 'fine', RED)), ...[0.3, 0.6, 0.9].map((u) => ln(x + R * (1.15 + u * 0.3), cy + R * (-0.1 + u * 1.4), x + R * (0.95 + u * 0.1), cy + R * (-0.1 + u * 1.4), 'fine', RED)),
  st([[x, cy - R * 0.95], [x - 12, cy - R * 1.3], [x + 10, cy - R * 1.42], [x + 4, cy - R * 1.2]], 'detail', RED)]; }
function c4_globe(x, y, r) { return [circ(x, y, r, r, 'contour'), st(arcP(x, y, r * 0.45, r, -Math.PI / 2, Math.PI / 2), 'detail'), st(arcP(x, y, r * 0.45, r, Math.PI / 2, Math.PI * 1.5), 'detail'), ln(x - r, y, x + r, y, 'detail'), st(arcP(x, y - r * 0.5, r * 0.86, r * 0.12, 0, Math.PI), 'fine'), st(arcP(x, y + r * 0.5, r * 0.86, r * 0.12, 0, Math.PI), 'fine')]; }
function c4_dunes(x0, x1, y, n = 4, c = INK) { const out = []; for (let i = 0; i < n; i++) { const a = lerp(x0, x1, i / n), b = lerp(x0, x1, (i + 1) / n) + 60; out.push(st(qd([a, y + (i % 2) * 30], [(a + b) / 2, y - 120 + (i % 2) * 30], [b, y + (i % 2) * 30]), 'object', c)); } return out; }
function c4_sack(x, y, s = 1) { return [st([[x - 60 * s, y - 120 * s], [x - 80 * s, y - 20 * s], [x - 50 * s, y + 40 * s], [x + 50 * s, y + 40 * s], [x + 80 * s, y - 20 * s], [x + 60 * s, y - 120 * s]], 'contour'), st([[x - 66 * s, y - 120 * s], [x, y - 140 * s], [x + 66 * s, y - 120 * s]], 'detail')]; }
function c4_stop(x, y, s = 1) { const out = [ln(x, y, x, y - 380 * s, 'contour')]; const cy = y - 470 * s, r = 110 * s, oc = []; for (let i = 0; i <= 8; i++) { const a = Math.PI / 8 + i * TAU / 8; oc.push([x + Math.cos(a) * r, cy + Math.sin(a) * r]); } out.push(st(oc, 'contour', RED)); out.push(...write('STOP', x, cy - 26 * s, 52 * s, { align: 'c', c: RED })); return out; }
function c4_flag(x, y, s = 1) { return [ln(x, y, x, y - 300 * s, 'contour'), st([[x, y - 300 * s], [x + 150 * s, y - 260 * s], [x, y - 210 * s]], 'object', RED)]; }
function c4_bolt(x, y, s = 1) { return [st([[x + 40 * s, y - 150 * s], [x - 40 * s, y], [x + 20 * s, y], [x - 50 * s, y + 150 * s]], 'contour', RED)]; }
function c4_rays(x, y, r0, r1, n = 10, c = RED) { const out = []; for (let i = 0; i < n; i++) { const a = -Math.PI * (0.08 + 0.84 * i / (n - 1)); out.push(ln(x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a) * r1, 'detail', c)); } return out; }
function c4_city(x0, x1, y) { const out = [ln(x0, y, x1, y, 'contour')]; const hs = [220, 150, 300, 180, 260, 140, 240]; let x = x0 + 30; hs.forEach((h, i) => { const w = 120 + (i % 3) * 30; out.push(...rect(x, y - h, w, h, 'object')); out.push(...rect(x + w / 2 - 15, y - 60, 30, 60, 'fine')); x += w + 30; }); return out; }
function c4_lighthouse(x, y, s = 1) { return [st([[x - 70 * s, y], [x - 40 * s, y - 420 * s], [x + 40 * s, y - 420 * s], [x + 70 * s, y]], 'contour'), ...rect(x - 45 * s, y - 500 * s, 90 * s, 80 * s, 'object'), ...flames(x, y - 500 * s, 0.6 * s, 1)]; }
function c4_door(x, y, w, h) { return [st([[x, y], [x, y - h], [x + w, y - h], [x + w, y]], 'contour'), ln(x + w / 2, y, x + w / 2, y - h, 'detail'), circ(x + w / 2 - 30, y - h / 2, 12, 12, 'detail'), circ(x + w / 2 + 30, y - h / 2, 12, 12, 'detail'), ln(x - 80, y, x + w + 80, y, 'contour')]; }

chapterCard(4, 'The City Made|of Barley', '332-331 BC');
// ---- Tyre ----
page('Tyre. Three', (P) => {
  P.add(coast('levant'), P.s, { speed: 2.2 });
  P.add(dot('levant', 'tyre', 'TYRE', { side: 'l', cap: 64 }), T('Tyre. Three', 'tyre') + 0.2);
  P.add(write('332 BC', 520, 170, 100, { align: 'c', c: RED, w: 7 }), T('Tyre. Three', 'three'));
});
page('A rich, proud port', (P) => {
  P.add(c4_island(1250, 640, 1.2), P.s);
  P.add(write('TYRE', 1250, 200, 80, { align: 'c', w: 6 }), T('A rich, proud', 'port'));
  P.add(coins(1660, 380, 4, 1.0, RED), T('A rich, proud', 'rich'));
  P.add(write('rich', 1660, 420, 40, { align: 'c', c: RED }), T('A rich, proud', 'rich') + 0.3);
  P.add(waves(700, 1800, 780, 8, BLUE, 'detail'), T('A rich, proud', 'island'));
  P.add([st([[330, 140], [300, 380], [350, 600], [310, 880]], 'contour'), ...[0, 1, 2, 3, 4].map((i) => ln(140, 220 + i * 140, 280, 180 + i * 140, 'fine', GREY))], T('A rich, proud', 'roughly'), { speed: 1.6 });
  P.add(write('coast', 200, 900, 38, { align: 'c', c: GREY }), T('A rich, proud', 'half'), { speed: 1.5 });
  P.add(arrowS(360, 860, 960, 860, { c: RED, w: 'detail' }), T('A rich, proud', 'half') + 0.2);
  P.add(write('half a mile', 660, 790, 44, { align: 'c', c: RED }), T('A rich, proud', 'mile'));
});
page('Its walls rise', (P) => {
  P.add(walls(280, 1640, 760, 460, {}), P.s);
  P.add(write('WALLS', 960, 120, 90, { align: 'c', w: 6.5 }), T('Its walls', 'walls'));
  P.add([...waves(180, 1740, 820, 10, BLUE, 'detail'), ...waves(240, 1700, 880, 9, BLUE, 'fine')], T('Its walls', 'sea') - 0.5);
  P.add(arrowS(1760, 760, 1760, 330, { c: RED, w: 'detail' }), T('Its walls', 'straight'));
});
page('Alexander has almost no navy', (P) => {
  const a = stick(380, 880, 1.25, { hat: 'diadem', face: 'worry', arms: ['hold', 'down'] }); P.add(a, P.s);
  P.add(tr(ship(0, 0, 0.18, 1), a.anchor.hand[0] + 40, a.anchor.hand[1] - 10), T('Alexander has almost', 'navy') - 0.4);
  P.add(write('no navy', 380, 170, 64, { align: 'c', c: RED }), T('Alexander has almost', 'no'));
  P.add([...ship(1260, 500, 0.6, -1, { ram: true }), ...waves(1080, 1440, 540, 4, BLUE)], T('Alexander has almost', 'tyre') - 0.3, { speed: 1.4 });
  P.add([...ship(1540, 760, 0.6, -1, { ram: true }), ...waves(1360, 1720, 800, 4, BLUE)], T('Alexander has almost', 'fleet') - 0.3, { speed: 1.4 });
  P.add(write('a fleet', 1400, 150, 64, { align: 'c' }), T('Alexander has almost', 'tyre') + 0.1);
});
page('So the Tyrians shut', (P) => {
  P.add(walls(560, 1760, 880, 330, { gate: true }), P.s, { speed: 1.4 });
  for (const [x, i] of [[760, 0], [1500, 1], [1660, 2]]) P.add(stick(x, 550, 0.65, { face: 'happy', arms: i ? ['cheer', 'down'] : ['point', 'hip'], dir: -1 }), T('So the Tyrians', 'tyrians') + i * 0.3, { speed: 1.4 });
  P.add([ln(1110, 790, 1230, 790, 'contour', RED), ln(1110, 830, 1230, 830, 'contour', RED)], T('So the Tyrians', 'shut'));
  P.add(write('HA HA', 1220, 180, 80, { align: 'c', c: RED, w: 6 }), T('So the Tyrians', 'laugh'));
  P.add(stick(260, 880, 1.05, { hat: 'diadem', face: 'angry', arms: ['hip', 'hip'] }), T('So the Tyrians', 'gates'));
});
page('And Alexander decides to build', (P) => {
  P.add(stick(330, 880, 1.4, { hat: 'diadem', face: 'smug', arms: ['point', 'down'] }), P.s);
  P.add(waves(640, 1800, 800, 9, BLUE, 'detail'), T('And Alexander decides', 'build') - 0.6, { speed: 1.5 });
  P.add(c4_island(1560, 760, 0.65), T('And Alexander decides', 'build'), { speed: 1.5 });
  const d = []; for (let i = 0; i < 9; i++) d.push(ln(640 + i * 75, 740, 680 + i * 75, 740, 'object', RED)); P.add(d, T('And Alexander decides', 'road'));
  P.add(write('a road across the sea', 1100, 300, 64, { align: 'c', c: RED }), T('And Alexander decides', 'decides'));
});
page('His men haul stones', (P) => {
  P.add([ln(100, 700, 430, 700, 'contour'), ...waves(440, 1800, 760, 10, BLUE, 'detail')], P.s, { speed: 1.6 });
  P.add(c4_island(1600, 730, 0.6), P.s + 0.3, { speed: 1.8 });
  P.add([...stick(250, 700, 0.85, { face: 'worry', arms: ['up', 'up'], hat: 'helmet' }), ...rect(200, 330, 100, 60, 'object')], T('His men haul', 'stones') - 0.6, { speed: 1.4 });
  P.add(write('stones', 250, 260, 40, { align: 'c', c: GREY }), T('His men haul', 'stones'));
  P.add(rect(430, 620, 300, 80, 'contour'), T('His men haul', 'water') - 0.4);
  P.add([...stick(560, 620, 0.8, { face: 'worry', arms: ['hold', 'hold'], hat: 'helmet' }), ln(450, 410, 720, 390, 'contour'), circ(725, 390, 14, 14, 'detail')], T('His men haul', 'trunks') - 0.5, { speed: 1.4 });
  P.add(write('trunks', 590, 240, 40, { align: 'c', c: GREY }), T('His men haul', 'trunks'));
  P.add(write('CAUSEWAY', 960, 120, 70, { align: 'c', c: RED }), T('His men haul', 'water') + 0.2, { speed: 1.5 });
  const b = P.add(rect(780, 480, 120, 80, 'contour'), T('His men haul', 'push') - 0.2);
  P.drag(b, T('His men haul', 'causeway') + 0.1, { dx: -50, dy: 140, dur: 0.7 });
  P.fx('thud', T('His men haul', 'causeway') + 1.25, { gain: 0.3 });
});
page('Then come ships', (P) => {
  P.add(walls(1300, 1800, 820, 480, {}), P.s, { speed: 3 });
  const sh = P.add(ship(480, 820, 0.9, 1, { ram: true }), P.s + 0.2, { speed: 2.4 });
  P.add(waves(100, 1290, 860, 5, BLUE, 'detail'), P.s + 0.4, { speed: 3 });
  P.add(write('RAMS', 600, 200, 80, { align: 'c', c: RED }), T('Then come ships', 'come'), { speed: 2 });
  P.drag(sh, T('Then come ships', 'with'), { dx: 500, dur: 0.6 });
  P.fx('thud', T('Then come ships', 'with') + 1.05, { gain: 0.42 });
});
page('And after seven months', (P) => {
  P.add(walls(420, 1100, 880, 440, {}), P.s, { speed: 1.4 });
  const ch = P.add([st([[1100, 880], [1100, 440], [1400, 440], [1400, 880]], 'contour'), ...rect(1160, 520, 80, 80, 'detail'), ln(1120, 700, 1260, 700, 'fine', GREY)], P.s + 0.4, { speed: 1.4 });
  P.add(write('7 MONTHS', 760, 110, 120, { align: 'c', c: RED, w: 8 }), T('And after seven', 'seven'));
  P.add(write('July 332 BC', 760, 280, 56, { align: 'c' }), T('And after seven', 'july'));
  P.add([st([[1100, 440], [1080, 540], [1120, 620], [1085, 720], [1110, 880]], 'contour', RED)], T('And after seven', 'july') + 0.5, { speed: 1.5 });
  P.drag(ch, T('And after seven', 'finally') - 0.2, { rot: 1.15, pivot: [1400, 880], dur: 0.7 });
  P.fx('impact', T('And after seven', 'finally') + 0.95, { gain: 0.45 });
});
page('The ending is brutal', (P) => {
  P.add(col(walls(560, 1140, 820, 360, {}), GREY), P.s);
  P.add(col(rot([st([[1140, 820], [1140, 460], [1380, 460], [1380, 820]], 'contour')], 1380, 820, 1.25), GREY), P.s + 0.6);
  P.add(write('brutal', 960, 200, 64, { align: 'c', c: GREY }), T('The ending', 'brutal'));
}, { quiet: true, maxSlow: 2 });
page('Ancient writers say about six', (P) => {
  P.add([...held('scroll', [960, 160], 1.0, 1, ARMS.hold)], P.s);
  P.add(write('ancient writers', 960, 220, 40, { align: 'c', c: GREY }), T('Ancient writers', 'writers'));
  P.add(write('6,000', 520, 380, 130, { align: 'c', c: GREY, w: 7 }), T('Ancient writers', 'six'));
  P.add(write('killed', 520, 560, 50, { align: 'c', c: GREY }), T('Ancient writers', 'killed'));
  P.add(write('2,000', 1400, 380, 130, { align: 'c', c: GREY, w: 7 }), T('Ancient writers', 'two'));
  P.add([...write('on the beach', 1400, 560, 46, { align: 'c', c: GREY }), ...waves(1220, 1580, 680, 4, GREY)], T('Ancient writers', 'executed'));
}, { quiet: true, maxSlow: 2 });
page(['Ancient writers say about six', 'thirty'], (P) => {
  P.add(write('30,000', 960, 720, 110, { align: 'c', c: GREY, w: 7 }), P.s, { speed: 1.6 });
  P.add(write('sold into slavery', 960, 860, 46, { align: 'c', c: GREY }), T('Ancient writers', 'sold'));
}, { keep: true, quiet: true, maxSlow: 2 });
page('And the causeway? It', (P) => {
  P.add([ln(100, 640, 460, 640, 'contour'), ...rect(460, 560, 900, 80, 'contour'), ...waves(460, 1800, 700, 7, BLUE, 'detail')], P.s, { speed: 2.5 });
  P.add(c4_island(1560, 660, 0.6), P.s + 0.3, { speed: 2.5 });
  P.add(write('the causeway', 900, 420, 60, { align: 'c' }), T('And the causeway', 'causeway'));
  P.add(ringAround(910, 600, 520, 110), T('And the causeway', 'its') - 0.2);
  P.add(write('still there!', 900, 800, 70, { align: 'c', c: RED }), T('And the causeway', 'still'));
});
page('Sand piled up', (P) => {
  P.add([st([[260, 260], [230, 500], [270, 820]], 'contour'), circ(640, 560, 100, 90, 'contour'), ln(255, 552, 540, 552, 'detail'), ln(255, 572, 540, 572, 'detail')], P.s);
  P.add([...waves(330, 760, 700, 4, BLUE, 'detail'), ...write('coast', 240, 860, 36, { align: 'c', c: GREY }), ...write('Tyre', 640, 680, 40, { align: 'c' })], P.s + 0.3, { speed: 2 });
  P.add(write('then', 450, 180, 50, { align: 'c', c: GREY }), P.s + 0.5);
  P.add(arrowS(800, 560, 1040, 560, { c: RED }), T('Sand piled', 'centuries') - 0.5);
  P.add(write('centuries', 920, 470, 38, { align: 'c', c: RED }), T('Sand piled', 'centuries'));
  P.add([st([[1160, 260], [1130, 500], [1170, 820]], 'contour'), circ(1560, 560, 100, 90, 'contour')], T('Sand piled', 'today') - 0.6);
  const sd = [st([[1150, 380], [1300, 470], [1470, 520]], 'detail'), st([[1150, 740], [1300, 650], [1470, 600]], 'detail')]; for (let i = 0; i < 8; i++) sd.push(ln(1180 + i * 38, 440 + i * 9, 1180 + i * 38, 680 - i * 9, 'fine', GREY)); P.add(sd, T('Sand piled', 'sand'));
  P.add(write('sand', 1300, 300, 40, { align: 'c', c: GREY }), T('Sand piled', 'piled'));
  P.add(write('today', 1360, 180, 50, { align: 'c', c: GREY }), T('Sand piled', 'today'));
  P.add(write('Tyre', 1560, 680, 40, { align: 'c' }), T('Sand piled', 'today') + 0.4);
  P.add(write('no island!', 1360, 820, 60, { align: 'c', c: RED }), T('Sand piled', 'island'));
});
// ---- Egypt ----
page('Then, Egypt.', (P) => {
  P.add(coast('egypt'), P.s, { speed: 2.4 });
  P.add(route('egypt', ['tyre', 'gaza', 'memphis'], { bend: 0.1 }), T('Then, Egypt.', 'egypt'));
  P.add(write('EGYPT', 860, 600, 90, { align: 'c', w: 6.5 }), T('Then, Egypt.', 'egypt') + 0.6);
  P.add([...knife(330, 820, 1.6), ...cross(400, 800, 70)], T('Egypt doesn', 'egypt'));
  P.add(write('no fight', 400, 680, 54, { align: 'c', c: RED }), T('Egypt doesn', 'doesnt'));
});
page(['Egypt doesn', 'egyptians'], (P) => {
  P.add([st([[300, 520], [330, 280], [530, 280], [560, 520], [300, 520]], 'contour'), ln(320, 400, 540, 400, 'detail', RED)], P.s);
  P.add(write('Persian rule', 430, 580, 48, { align: 'c', c: GREY }), T('Egypt doesn', 'persian'));
  P.add(cross(430, 400, 150), T('Egypt doesn', 'tired'));
  for (let i = 0; i < 4; i++) P.add(stick(900 + i * 230, 880, 0.9, { face: 'happy', arms: ['cheer', 'cheer'], dir: i % 2 ? 1 : -1 }), T('Egypt doesn', 'egyptians') + 0.1 + i * 0.25, { speed: 1.5 });
  P.add(write('welcome!', 1250, 160, 76, { align: 'c', c: RED }), T('Egypt doesn', 'welcome'));
});
page("To them he's a pharaoh", (P) => {
  P.add(c4_head(620, 470, 150, { face: 'smug' }), P.s);
  P.add(c4_nemes(620, 470, 150), T("To them he's", 'pharaoh') - 0.6);
  P.add(write('PHARAOH', 1400, 260, 100, { align: 'c', w: 7 }), T("To them he's", 'pharaoh'));
  P.add(c4_rays(620, 470, 260, 360, 9), T("To them he's", 'god') - 0.4, { speed: 1.5 });
  P.add(write('a god on Earth', 1400, 470, 64, { align: 'c', c: RED }), T("To them he's", 'god'));
});
page('On the coast, he picks', (P) => {
  P.add(coast('egypt'), P.s, { speed: 2.4 });
  P.add(dot('egypt', 'alexandria', 'new city', { side: 'd', cap: 50, lc: RED }), T('On the coast', 'new'));
  P.add(arrowS(1010, 350, 1080, 300, { w: 'detail', head: 20 }), T('On the coast', 'mark') - 0.3);
  const g = [...rect(1060, 50, 380, 240, 'detail')]; for (let i = 1; i < 4; i++) { g.push(ln(1060 + i * 95, 60, 1060 + i * 95, 280, 'fine')); } for (let i = 1; i < 3; i++) g.push(ln(1070, 50 + i * 80, 1430, 50 + i * 80, 'fine')); P.add(g, T('On the coast', 'streets') - 0.3, { speed: 1.4 });
  P.add(write('streets', 1040, 130, 44, { align: 'r', c: GREY }), T('On the coast', 'streets'));
  P.add(stick(420, 880, 1.0, { hat: 'diadem', face: 'happy', arms: ['point', 'down'] }), T('On the coast', 'he'), { speed: 1.5 });
});
page('They have no chalk', (P) => {
  P.add(rot(rect(760, 480, 400, 110, 'contour'), 960, 535, -0.25), P.s);
  P.add(write('chalk', 960, 250, 80, { align: 'c' }), T('They have no', 'chalk') - 0.3);
  P.add(cross(960, 540, 220), T('They have no', 'no'));
});
page('So, Plutarch says', (P) => {
  const a = stick(380, 880, 1.25, { face: 'happy', arms: ['reach', 'reach'], hat: 'cap' }); P.add(a, P.s);
  P.add(rot(c4_sack(580, 560, 1.0), 580, 560, 0.7), P.s + 0.5);
  P.add(write('barley flour', 560, 220, 58, { align: 'c', c: RED }), T('So, Plutarch', 'barley'));
  const gr = []; for (let i = 0; i < 6; i++) gr.push(circ(660 + i * 12, 640 + i * 34, 5, 5, 'fine', GREY)); P.add(gr, T('So, Plutarch', 'flour'));
  const L = []; for (let i = 0; i < 4; i++) L.push(ln(720, 760 + i * 40, 1780, 760 + i * 40 - 30, 'detail', GREY)); for (let i = 0; i < 4; i++) L.push(ln(940 + i * 240, 760, 900 + i * 240, 900, 'detail', GREY)); P.add(L, T('So, Plutarch', 'poured'));
  P.add(write('long white lines', 1260, 620, 50, { align: 'c', c: GREY }), T('So, Plutarch', 'lines') - 0.3);
});
page('And then the birds', (P) => {
  for (let i = 0; i < 5; i++) P.add(bird(1250 + i * 110, 200 + (i % 2) * 60, 1.4), P.s + i * 0.2);
  P.add(write('birds!', 1500, 390, 64, { align: 'c', c: RED }), T('And then the birds', 'birds'));
}, { keep: true });
page('Thousands of them', (P) => {
  const L = []; for (let i = 0; i < 4; i++) L.push(ln(420, 760 + i * 40, 1500, 760 + i * 40 - 30, 'detail', GREY)); for (let i = 0; i < 4; i++) L.push(ln(640 + i * 240, 760, 600 + i * 240, 900, 'detail', GREY)); P.add(L, P.s, { speed: 1.8 });
  const B = []; for (let i = 0; i < 16; i++) B.push(...bird(460 + (i % 8) * 130 + (hsh(i, 5) - 0.5) * 50, 200 + Math.floor(i / 8) * 90 + (hsh(i, 7) - 0.5) * 40, 1.1)); const fl = P.add(B, P.s + 0.3, { speed: 1.8 });
  P.add(write('1000s', 1650, 140, 90, { align: 'c', c: RED, w: 7 }), T('Thousands of', 'thousands'));
  P.add([...waves(1580, 1820, 420, 3, BLUE, 'detail'), ...write('river', 1700, 450, 40, { align: 'c', c: BLUE })], T('Thousands of', 'river'));
  P.add([st(arcP(1700, 640, 120, 50, 0, TAU + 0.1), 'detail', BLUE), ...write('lagoon', 1700, 710, 40, { align: 'c', c: BLUE })], T('Thousands of', 'lagoon'));
  P.drag(fl, T('Thousands of', 'they') - 0.2, { dx: 0, dy: 440, dur: 0.9 });
  P.fx('whoosh', T('Thousands of', 'they') + 0.3, { gain: 0.3 });
});
page('No, say his seers', (P) => {
  P.add(stick(380, 880, 1.3, { hat: 'priest', beard: true, robe: true, face: 'happy', arms: ['wave', 'down'] }), P.s);
  P.add(speech(560, 150, 340, 160, 'No!', 80), T('No, say his', 'no'));
  P.add(write('seers', 380, 900 - 20, 40, { align: 'c', c: GREY }), T('No, say his', 'seers'));
  P.add(c4_globe(1360, 560, 220), T('No, say his', 'feed') - 0.8, { speed: 1.4 });
  for (let i = 0; i < 4; i++) { const a = -Math.PI * 0.15 - i * Math.PI * 0.23 + Math.PI * 1.1, x = 1360 + Math.cos(a) * 330, y = 560 + Math.sin(a) * 300 + 90; P.add(stick(x, Math.min(y, 900), 0.45, { face: 'happy', arms: ['cheer', 'cheer'] }), T('No, say his', 'people') + i * 0.2, { speed: 1.6 }); }
  P.add(write('feed the world', 1360, 130, 64, { align: 'c', c: RED }), T('No, say his', 'feed'));
});
page('They were right', (P) => {
  P.add(c4_city(240, 1450, 880), P.s, { speed: 1.4 });
  P.add(c4_lighthouse(1640, 880, 1.0), P.s + 0.6, { speed: 1.4 });
  P.add([st([[180, 200], [230, 260], [330, 130]], 'contour', RED)], T('They were right', 'right'));
  P.add(write('ALEXANDRIA', 900, 170, 110, { align: 'c', w: 8 }), T('They were right', 'alexandria'));
  P.add(underline(500, 1300, 300), T('They were right', 'greatest'));
  P.add(write('one of the greatest', 900, 330, 50, { align: 'c', c: RED }), T('They were right', 'greatest'));
});
page("Today it's the second", (P) => {
  P.add(coast('egypt'), P.s, { speed: 2.4 });
  P.add(dot('egypt', 'alexandria', 'Alexandria', { side: 'l', cap: 48, r: 16 }), T("Today it's", 'today'));
  P.add(write('2nd', 560, 470, 200, { align: 'c', c: RED, w: 10 }), T("Today it's", 'second'));
  P.add(write('biggest city in Egypt', 560, 740, 50, { align: 'c' }), T("Today it's", 'second') + 0.4);
});
// ---- Siwa ----
page('Then Alexander does', (P) => {
  P.add(stick(1360, 880, 1.4, { hat: 'diadem', face: 'smug', legs: 'walk', arms: ['point', 'back'] }), P.s);
  for (let i = 0; i < 3; i++) P.add(stick(300 + i * 210, 880, 1.0, { hat: 'helmet', beard: i !== 1, face: 'worry', arms: ['hip', 'down'] }), T('Then Alexander does', 'generals') - 0.6 + i * 0.2, { speed: 1.5 });
  P.add(write('generals', 510, 900 - 10, 40, { align: 'c', c: GREY }), T('Then Alexander does', 'generals') + 0.2);
  P.add(write('? ? ?', 510, 220, 110, { align: 'c', c: RED, w: 7 }), T('Then Alexander does', 'understand') - 0.4);
});
page('He heads into the desert', (P) => {
  P.add(coast('egypt'), P.s, { speed: 2.4 });
  P.add(route('egypt', ['alexandria', 'siwa'], { bend: 0.15 }), T('He heads into', 'heads'));
  P.add([...c4_dunes(560, 1000, 820, 3, GREY), ...write('desert', 780, 860, 40, { align: 'c', c: GREY })], T('He heads into', 'desert'));
  P.add(palm(700, 760, 0.6), T('He heads into', 'oasis'));
  P.add(dot('egypt', 'siwa', 'SIWA', { side: 'l', cap: 60 }), T('He heads into', 'siwa'));
});
page('There, the oracle of Ammon', (P) => {
  P.add(temple(960, 880, 1.6), P.s);
  P.add(write('AMMON', 960, 60, 80, { align: 'c', w: 6.5 }), T('There, the oracle', 'ammon'));
  P.add(write('oracle', 960, 168, 40, { align: 'c', c: GREY }), T('There, the oracle', 'oracle'));
  P.add([...c4_bolt(300, 470, 1.1), ...write('= ZEUS', 300, 660, 64, { align: 'c', c: RED })], T('There, the oracle', 'zeus') - 0.4);
  P.add(write('?', 1620, 330, 200, { align: 'c', c: RED, w: 10 }), T('There, the oracle', 'questions') - 0.3);
});
page('They get lost', (P) => {
  P.add(c4_dunes(100, 1820, 860, 5), P.s, { speed: 1.6 });
  for (let i = 0; i < 4; i++) P.add(stick(260 + i * 190, 820, 0.9, { face: 'worry', legs: 'walk', hat: i ? 'helmet' : 'diadem' }), P.s + 0.3 + i * 0.15, { speed: 1.6 });
  P.add(write('lost', 540, 220, 80, { align: 'c', c: RED }), T('They get lost', 'lost'));
  const rv = P.add([...bird(1000, 330, 3), ...bird(1180, 250, 3), ...bird(1160, 420, 3)], T('They get lost', 'ravens') - 0.5);
  P.add(write('ravens', 1100, 110, 56, { align: 'c' }), T('They get lost', 'ravens'));
  P.drag(rv, T('They get lost', 'flew'), { dx: 480, dur: 0.9 });
});
page('At the temple, the priest', (P) => {
  P.add(temple(960, 880, 0.9), P.s, { speed: 1.6 });
  P.add(stick(450, 880, 1.3, { hat: 'priest', beard: true, robe: true, face: 'happy', arms: ['wave', 'down'] }), T('At the temple', 'priest') - 0.5);
  P.add(stick(1480, 880, 1.3, { hat: 'diadem', face: 'calm', arms: ['hip', 'down'], dir: -1 }), T('At the temple', 'greets'));
  P.add(speech(560, 200, 360, 150, 'in Greek', 50), T('At the temple', 'greek') - 0.3);
});
page('He means to say', (P) => {
  P.add(c4_head(420, 500, 130, { face: 'happy', beard: true, hat: 'priest' }), P.s);
  P.add(speech(820, 160, 800, 180, 'O paidion', 80), T('He means to say', 'oh') - 0.3);
  P.add(write('= my son', 1220, 420, 64, { align: 'c', c: RED }), T('He means to say', 'my') - 0.2);
});
page("But his Greek isn't", (P) => {
  P.add([st([[560, 430], [550, 470], [570, 470], [560, 430]], 'detail', BLUE)], T("But his Greek", 'perfect') - 0.3);
  P.add(write('oops', 640, 300, 44, { align: 'c', c: GREY }), T("But his Greek", 'perfect'));
  P.add(speech(820, 560, 800, 180, 'O pai Dios', 80, { c: RED }), T("But his Greek", 'oh') - 0.3);
}, { keep: true });
page('O son of Zeus', (P) => {
  P.add(stick(560, 900, 1.6, { hat: 'diadem', face: 'shock', arms: ['cheer', 'cheer'] }), P.s);
  P.add(c4_rays(560, 300, 220, 330, 9), P.s + 0.4, { speed: 1.8 });
  P.add(write('SON OF ZEUS', 1340, 280, 110, { align: 'c', c: RED, w: 8, max: 900 }), T('O son of', 'son'));
  P.add(c4_bolt(1340, 620, 1.2), T('O son of', 'zeus'));
});
page('What else the oracle', (P) => {
  P.add(c4_door(720, 880, 480, 600), P.s, { speed: 1.6 });
  P.add(write('in private', 960, 160, 60, { align: 'c', c: GREY }), T('What else', 'private'));
  P.add(write('?', 1450, 420, 220, { align: 'c', c: RED, w: 10 }), T('What else', 'oracle'));
  P.add(write('nobody knows', 1450, 700, 46, { align: 'c' }), T('What else', 'nobody') + 0.3);
});
page('And from then on', (P) => {
  P.add(stick(400, 880, 0.9, { hat: 'diadem', face: 'calm' }), P.s);
  P.add(write('a man', 400, 420, 50, { align: 'c', c: GREY }), T('And from then', 'alexander'));
  P.add(arrowS(620, 640, 1000, 640, { c: RED }), T('And from then', 'believe'));
  P.add(stick(1360, 880, 1.6, { hat: 'diadem', face: 'smug', arms: ['cheer', 'hip'] }), T('And from then', 'believe') + 0.3);
  P.add(c4_rays(1360, 380, 130, 220, 9), T('And from then', 'something'), { speed: 1.6 });
  P.add(write('more than a man', 1360, 70, 60, { align: 'c', c: RED }), T('And from then', 'more'));
});
page('Domino number four', (P) => {
  const s = 1.35, y = 760, X = (i) => 270 + i * 230;
  for (let i = 0; i < 3; i++) { P.add(rot(domino(X(i), y, s, '', { c: GREY }), X(i) + 47, y, 1.25), P.s, { pre: true }); P.add(write(DOMS[i], X(i), y + 40, 26, { align: 'c', c: GREY, max: 210 }), P.s, { pre: true }); }
  const d4 = P.add(domino(X(3), y, s), P.s);
  for (let i = 4; i < 7; i++) P.add([...domino(X(i), y, s), ...write('?', X(i), y + 40, 34, { align: 'c', c: GREY })], P.s, { pre: true });
  P.add(write(DOMS[3], X(3), y + 40, 30, { align: 'c', c: RED, max: 210 }), P.s + 0.3);
  P.drag(d4, T('Domino number four', 'four'), { rot: 1.25, pivot: [X(3) + 47, y], dur: 0.8 });
  P.fx('thud', T('Domino number four', 'four') + 1.2, { gain: 0.42 });
  P.add(write('Son of Zeus', 960, 200, 80, { align: 'c' }), T('Domino number four', 'number') - 0.2, { speed: 1.6 });
});
page('A man who starts', (P) => {
  P.add(stick(480, 880, 1.45, { hat: 'diadem', face: 'smug', legs: 'walk', arms: ['point', 'back'] }), P.s);
  P.add(c4_rays(480, 300, 190, 270, 7), P.s + 0.5, { speed: 1.8 });
  const sg = P.add(c4_stop(1150, 880, 1.0), T('A man who starts', 'starts'));
  P.add(write('hard to stop', 1150, 120, 64, { align: 'c', c: RED }), T('A man who starts', 'believe'));
  P.drag(sg, T('A man who starts', 'is') - 0.2, { rot: 1.3, pivot: [1150, 880], dur: 0.6 });
  P.fx('thud', T('A man who starts', 'is') + 0.85, { gain: 0.35 });
});
page('And very hard to argue', (P) => {
  P.add(stick(1400, 880, 1.45, { hat: 'diadem', face: 'smug', arms: ['fold', 'fold'], dir: -1 }), P.s, { speed: 2 });
  P.add([...stick(360, 880, 1.0, { hat: 'helmet', beard: true, face: 'worry', arms: ['reach', 'down'] }), ...speech(200, 220, 320, 140, 'but...', 56)], P.s + 0.4, { speed: 2 });
  P.add([...stick(760, 880, 1.0, { hat: 'helmet', face: 'worry', arms: ['reach', 'down'] }), ...speech(620, 300, 320, 140, 'but...', 56)], T('And very hard', 'hard'), { speed: 2 });
  P.add([...cross(360, 290, 90), ...cross(780, 370, 90)], T('And very hard', 'with'));
});
// ---- Darius returns ----
page('Meanwhile, Darius', (P) => {
  P.add(stick(330, 880, 1.45, { hat: 'tiara', beard: true, face: 'angry', arms: ['point', 'hip'] }), P.s);
  P.add(write('DARIUS', 330, 140, 70, { align: 'c', w: 6 }), P.s + 0.3, { speed: 2 });
  P.add(crowd(720, 1800, 880, 7, 0.85, { rows: 3, hat: 'tiara', pikes: true }), T('Meanwhile, Darius', 'gathered') - 0.5, { speed: 3 });
  P.add(write('biggest army', 1260, 120, 70, { align: 'c', c: RED }), T('Meanwhile, Darius', 'has'), { speed: 2 });
});
page('And this time he chose', (P) => {
  P.add(stick(380, 880, 1.4, { hat: 'tiara', beard: true, face: 'smug', arms: ['point', 'down'] }), P.s);
  P.add([ln(600, 880, 1800, 880, 'contour')], P.s + 0.5);
  const fl = P.add(c4_flag(640, 600, 0.9), P.s + 0.6);
  P.drag(fl, T('And this time', 'chose') - 0.3, { dx: 700, dy: 280, dur: 0.7 });
  P.fx('stamp', T('And this time', 'chose') + 0.85, { gain: 0.35 });
  P.add(write('battlefield', 1340, 300, 70, { align: 'c' }), T('And this time', 'time'), { speed: 1.5 });
});
page('A wide, flat plain', (P) => {
  P.add([ln(100, 880, 1820, 880, 'contour'), ...arrowS(800, 920, 120, 920, { c: GREY, w: 'fine', head: 18 }), ...arrowS(1120, 920, 1800, 920, { c: GREY, w: 'fine', head: 18 })], P.s);
  P.add(write('wide, flat plain', 960, 110, 70, { align: 'c' }), T('A wide, flat', 'plain') - 0.3);
  P.add([...cart(760, 880, 1.4, { blades: true }), ...horse(1420, 880, 1.3, 1), ...stick(760, 730, 0.75, { hat: 'tiara', beard: true, face: 'angry', arms: ['reach', 'down'] })], T('A wide, flat', 'chariots') - 0.4, { speed: 1.3 });
  P.add(write('blades', 420, 540, 60, { align: 'c', c: RED }), T('A wide, flat', 'blades'));
  P.add([...ringAround(620, 860, 120, 70), ...ringAround(910, 860, 120, 70)], T('A wide, flat', 'wheels'));
});
kitExport({ thumbnail: () => [...c4_city(160, 1000, 900), ...write('A CITY', 1420, 200, 110, { align: 'c', w: 9 }), ...write('OF BARLEY', 1420, 360, 110, { align: 'c', w: 9, c: RED }), ...bird(1300, 640, 2.4), ...bird(1520, 700, 2.4)] });
