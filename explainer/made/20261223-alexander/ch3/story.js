// Chapter 3: The Knot and the King Who Ran (Granicus, Cleitus, the Gordian knot, Issus, Darius' family, the offer)
setPH(__PH__); const DURATION = PH[PH.length - 1].e + 1.4;
const T = at;
// chapter props (prefixed)
const c3_head = (x, y, s) => [x, y - 312.24 * s];
function c3_rider(hx, hy, hs, rs, o = {}) { const sy = hy - 170 * hs; return stick(hx - 10 * hs * (o.dir || 1), sy - 6 + 92 * rs, rs, { legs: 'sit', ...o }); } // rider on horse(hx, hy, hs)
function c3_horseman(x, y, hs, d, o = {}) { return [...horse(x, y, hs, d), ...c3_rider(x, y, hs, hs * 0.75, { dir: d, ...o })]; }
function c3_axe(x, y, s = 1, c = INK) { return [ln(x, y + 40 * s, x + 10 * s, y - 200 * s, 'object', c), st([[x + 8 * s, y - 195 * s], [x + 60 * s, y - 230 * s], [x + 85 * s, y - 175 * s], [x + 60 * s, y - 120 * s], [x + 8 * s, y - 150 * s]], 'object', c), st([[x + 8 * s, y - 195 * s], [x - 44 * s, y - 230 * s], [x - 69 * s, y - 175 * s], [x - 44 * s, y - 120 * s], [x + 8 * s, y - 150 * s]], 'object', c)]; }
function c3_chariot(x, y, s = 1, d = 1) { const P = (a, b) => [x + a * s * d, y + b * s]; return [st([P(-90, -150), P(-90, -50), P(90, -50), P(90, -120)], 'contour'), circ(...P(0, -40), 44 * s, 44 * s, 'object'), ln(...P(90, -70), ...P(230, -90), 'object'), ...horse(x + 330 * s * d, y, 0.62 * s, d)]; }
function c3_flag(x, y, h, c = RED) { return [ln(x, y, x, y - h, 'detail'), st([[x, y - h], [x + h * 0.55, y - h * 0.82], [x, y - h * 0.64]], 'detail', c)]; }
function c3_heart(x, y, s = 1, c = RED) { return [st(bez([x, y + 60 * s], [x - 120 * s, y - 20 * s], [x - 70 * s, y - 110 * s], [x, y - 50 * s]), 'object', c), st(bez([x, y - 50 * s], [x + 70 * s, y - 110 * s], [x + 120 * s, y - 20 * s], [x, y + 60 * s]), 'object', c)]; }
function c3_tears(x, y, s = 1) { return [st([[x - 30 * s, y], [x - 34 * s, y + 40 * s]], 'detail', BLUE), st([[x + 26 * s, y], [x + 30 * s, y + 40 * s]], 'detail', BLUE)]; }
function c3_mount(x0, x1, y, h, n) { const p = []; for (let i = 0; i <= n * 2; i++) p.push([lerp(x0, x1, i / (n * 2)), y - (i % 2 ? h * (0.7 + hsh(i, 4) * 0.3) : 0)]); return [st(p, 'contour')]; }
function c3_letter(x, y, w, h) { return [...rect(x - w / 2, y - h / 2, w, h, 'contour'), st([[x - w / 2, y - h / 2], [x, y + h * 0.08], [x + w / 2, y - h / 2]], 'object'), circ(x, y + h * 0.08, 22, 22, 'detail', RED)]; }
function c3_empire(v, c = RED) { const P = mapPts(v, PERSIA), out = []; let acc = [], L = 0, on = true; for (let i = 0; i < P.length - 1; i++) { const [a, b] = [P[i], P[i + 1]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(d / 14)); for (let k = 0; k < n; k++) { const p = [lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n)]; acc.push(p); L += d / n; if (L > (on ? 70 : 26)) { if (on && acc.length > 1) out.push({ p: acc, w: PW.detail, c }); acc = [p]; L = 0; on = !on; } } } if (on && acc.length > 1) out.push({ p: acc, w: PW.detail, c }); return out; }
function c3_crown(x, y, w, c = RED, wd = 'detail') { const h = w * 0.55; return [st([[x - w / 2, y], [x - w / 2 - w * 0.06, y - h], [x - w / 4, y - h * 0.45], [x, y - h * 1.08], [x + w / 4, y - h * 0.45], [x + w / 2 + w * 0.06, y - h], [x + w / 2, y], [x - w / 2, y]], wd, c)]; }
const c3_river = () => [st([[100, 470], [500, 450], [900, 480], [1400, 455], [1820, 475]], 'contour'), st([[100, 660], [520, 645], [950, 670], [1400, 650], [1820, 665]], 'contour'), ...waves(140, 1780, 540, 9, BLUE, 'detail'), ...waves(200, 1720, 600, 8, BLUE, 'detail')];
const c3_pt = (v, lon, lat) => proj(v, lon, lat);

chapterCard(3, 'The Knot and|the King Who Ran', '334-333 BC');

// ---- Granicus ----
page(['May, three thirty four', 'thirty'], (P) => {
  P.add([st([[100, 470], [500, 450], [900, 480], [1400, 455], [1820, 475]], 'contour'), st([[100, 660], [520, 645], [950, 670], [1400, 650], [1820, 665]], 'contour')], P.s, { speed: 1.4 });
  P.add([...waves(140, 1780, 540, 9, BLUE, 'detail'), ...waves(200, 1720, 600, 8, BLUE, 'detail')], P.s + 0.3, { speed: 2 });
  P.add(write('May 334 BC', 960, 110, 80, { align: 'c', c: RED, w: 6 }), P.s + 0.2);
  P.add(write('the river GRANICUS', 1400, 720, 56, { align: 'c', c: BLUE }), T('May, three', 'river') - 0.2);
});
page('The Persian cavalry', (P) => {
  for (let i = 0; i < 3; i++) P.add(c3_horseman(1000 + i * 300, 462, 0.5, -1, { hat: 'tiara', face: 'none', arms: ['hold', 'down'] }), P.s + i * 0.2, { speed: 2.2 });
  P.add(write('Persian cavalry', 560, 260, 54, { align: 'c' }), T('The Persian cavalry', 'persian'));
  P.add(write('waiting...', 560, 340, 42, { align: 'c', c: GREY }), T('The Persian cavalry', 'waiting') - 0.3);
}, { keep: true });
page("Alexander doesn't wait", (P) => {
  P.add([...c3_river(), ...write('the river GRANICUS', 1400, 720, 56, { align: 'c', c: BLUE })], P.s, { pre: true });
  const g = P.add(c3_horseman(260, 900, 0.8, 1, { hat: 'helmet', face: 'angry', arms: ['point', 'down'] }), P.s);
  P.add(write('CHARGE!', 900, 800, 70, { align: 'c', c: RED }), T("Alexander doesn't", 'charges') - 0.2);
  P.drag(g, T("Alexander doesn't", 'charges'), { dx: 500, dy: -250, dur: 1.0 });
  P.add(arrowS(1000, 560, 1150, 420, { c: RED, w: 'detail' }), T("Alexander doesn't", 'across'));
  P.fx('whoosh', T("Alexander doesn't", 'charges') + 0.5, { gain: 0.3 });
}, { keep: true });
page('A javelin pierces', (P) => {
  P.add([st([[760, 260], [700, 330], [690, 760], [1230, 760], [1220, 330], [1160, 260], [1060, 300], [960, 320], [860, 300], [760, 260]], 'contour'), cv([820, 420], [960, 470], [1100, 420], 'detail'), ln(960, 480, 960, 740, 'detail')], P.s);
  P.add(write('breastplate', 960, 820, 48, { align: 'c', c: GREY }), T('A javelin', 'breastplate') - 0.4);
  P.add(arrowS(140, 160, 700, 320, { c: INK, w: 'contour', head: 40 }), T('A javelin', 'javelin'));
  P.add(write('javelin', 260, 240, 48, { align: 'c' }), T('A javelin', 'pierces'));
  P.add(ringAround(730, 320, 80, 80), T('A javelin', 'joint'));
  P.add(write('the joint', 560, 450, 46, { align: 'c', c: RED }), T('A javelin', 'joint') + 0.3);
});
page('A Persian noble', (P) => {
  P.add(c3_horseman(430, 900, 1.2, 1, { hat: 'helmet', face: 'shock', arms: ['hold', 'down'] }), P.s, { speed: 1.4 });
  const sp = c3_rider(1420, 900, 1.2, 1.2 * 0.75, { dir: -1, hat: 'tiara', beard: true, face: 'angry', arms: ['up', 'down'] }); const h = sp.anchor.hand;
  P.add([...horse(1420, 900, 1.2, -1), ...sp], T('A Persian noble', 'persian'), { speed: 1.4 });
  P.add(write('Spithridates', 1000, 110, 60, { align: 'c' }), T('A Persian noble', 'spithridates'));
  P.add(arrowS(1100, 560, 860, 560, { c: GREY, w: 'detail' }), T('A Persian noble', 'beside'));
  P.add(c3_axe(h[0], h[1], 1.0, RED), T('A Persian noble', 'swings'));
  P.add(write('battle axe', 1700, 200, 46, { align: 'c', c: RED }), T('A Persian noble', 'axe') - 0.1);
});
// PEAK: the helmet splits (an empty helmet, no head)
page('It splits his helmet', (P) => {
  const L = [st(arcP(960, 640, 300, 330, Math.PI, Math.PI * 1.5), 'contour'), st([[660, 640], [670, 760], [800, 800], [820, 640]], 'contour'), st([[960, 310], [900, 190], [760, 170], [660, 260]], 'detail', RED)];
  const Rr = [st(arcP(960, 640, 300, 330, Math.PI * 1.5, TAU), 'contour'), st([[1260, 640], [1250, 760], [1120, 800], [1100, 640]], 'contour'), st([[960, 310], [1050, 180], [1200, 190], [1280, 300]], 'detail', RED)];
  P.add(L, P.s, { speed: 1.6 });
  const g = P.add(Rr, P.s + 0.1, { speed: 1.6 });
  P.add([st([[960, 300], [935, 380], [985, 450], [940, 530], [975, 620]], 'contour', RED)], P.s + 0.3);
  P.drag(g, T('It splits', 'splits') - 0.1, { dx: 150, dy: 30, dur: 0.5 });
  P.fx('impact', T('It splits', 'splits') + 0.5, { gain: 0.42 });
});
page('And then a spear goes', (P) => {
  P.add([ln(400, 800, 1520, 800, 'detail', GREY)], P.s);
  P.add([st([[760, 790], [780, 680], [880, 680], [900, 790]], 'detail', GREY), ln(780, 735, 880, 735, 'fine', GREY)], P.s + 0.3);
  P.add(rot(c3_axe(1150, 760, 1.0, GREY), 1150, 760, 1.35), P.s + 0.8);
  P.add(write('the Persian', 960, 330, 56, { align: 'c', c: GREY }), T('And then a spear', 'persian') - 0.4);
}, { quiet: true });
page('Black Cleitus', (P) => {
  P.add(stick(560, 900, 1.6, { hat: 'helmet', beard: true, face: 'angry', arms: ['hold', 'down'], hold: 'spear' }), P.s);
  P.add(write('BLACK CLEITUS', 1320, 160, 80, { align: 'c', w: 6 }), T('Black Cleitus', 'cleitus') - 0.2);
  P.add(write("one of Alexander's officers", 1320, 280, 40, { align: 'c', c: GREY }), T('Black Cleitus', 'officers') - 0.5);
  P.add(stick(1320, 900, 1.0, { hat: 'helmet', face: 'happy', arms: ['cheer', 'down'] }), T('Black Cleitus', 'saved') - 0.5);
  P.add(write('saved the king', 1320, 420, 56, { align: 'c', c: RED }), T('Black Cleitus', 'saved'));
});
page('Remember Cleitus', (P) => {
  P.add([...rect(660, 260, 600, 560, 'contour'), circ(960, 560, 120, 120, 'contour')], P.s);
  const f = []; hat(f, 960, 560, 120, 'helmet', 1); f.push(cv([960 - 84, 620], [960, 727], [960 + 84, 620], 'detail'), ln(920, 540, 920, 560, 'detail'), ln(1000, 540, 1000, 560, 'detail')); P.add(f, P.s + 0.4);
  P.add(write('REMEMBER', 960, 140, 76, { align: 'c', c: RED, w: 6 }), T('Remember Cleitus', 'remember'));
  P.add(write('does not end well', 960, 860, 46, { align: 'c', c: GREY }), T('Remember Cleitus', 'end') - 0.5);
});
page('The Persians break', (P) => {
  P.add(coast('asiaminor'), P.s, { speed: 3 });
  const [gx, gy] = proj('asiaminor', ...PL.granicus);
  P.add([...arrowS(gx + 20, gy + 10, gx + 260, gy - 40, { c: GREY, w: 'detail', head: 20 }), ...arrowS(gx + 20, gy + 20, gx + 250, gy + 90, { c: GREY, w: 'detail', head: 20 })], T('The Persians break', 'break') - 0.2);
  P.add(write('western Turkey', 1000, 440, 52, { align: 'l' }), T('The Persians break', 'western'));
  const cities = [['sardis', 'Sardis'], [[27.34, 37.94], 'Ephesus'], [[27.28, 37.53], 'Miletus'], [[27.43, 37.04], 'Halicarnassus']];
  cities.forEach(([k, n], i) => { const [x, y] = Array.isArray(k) ? proj('asiaminor', ...k) : proj('asiaminor', ...PL[k]); P.add([circ(x, y, 11, 11, 'detail', RED), ...c3_flag(x + 34, y, 80)], T('The Persians break', 'falling') - 0.3 + i * 0.5, { speed: 1.4 }); });
  P.add(write('one after another', 1300, 760, 50, { align: 'c', c: RED }), T('The Persians break', 'one') - 0.3);
});
// ---- Gordium ----
page('Spring, three thirty three', (P) => {
  P.add(temple(960, 880, 1.25), P.s, { speed: 1.4 });
  P.add(write('333 BC', 380, 160, 90, { align: 'c', c: RED, w: 6.5 }), T('Spring, three', 'three'));
  P.add(write('GORDIUM', 1550, 160, 80, { align: 'c', w: 6 }), T('Spring, three', 'gordium') - 0.2);
});
page('In a temple stands', (P) => {
  P.add(columnsRow(160, 1760, 900, 620, 2), P.s, { speed: 1.6 });
  P.add(cart(760, 840, 1.6, {}), T('In a temple', 'ancient') - 0.3);
  P.add(write('an ancient ox cart', 760, 240, 60, { align: 'c' }), T('In a temple', 'ox') - 0.2);
  P.add(write('pole', 1360, 780, 44, { align: 'c', c: GREY }), T('In a temple', 'pole') - 0.2);
});
page(['In a temple stands', 'knot'], (P) => {
  P.add(knot(960, 520, 4.2), P.s, { speed: 1.2 });
  P.add([ln(160, 560, 700, 520, 'contour'), ln(1220, 520, 1760, 480, 'contour')], P.s + 0.3);
  P.add(write('?', 560, 220, 130, { align: 'c', c: RED, w: 8 }), T('In a temple', 'nobody'));
  P.add(write('?', 1360, 220, 130, { align: 'c', c: RED, w: 8 }), T('In a temple', 'find'));
  P.add(write('no ends', 960, 790, 60, { align: 'c', c: RED }), T('In a temple', 'ends') - 0.3);
});
page('The legend says', (P) => {
  P.add(knot(380, 520, 2.4), P.s, { speed: 1.4 });
  P.add(write('undo it', 380, 720, 50, { align: 'c' }), T('The legend', 'undoes') - 0.2);
  P.add(arrowS(620, 520, 1060, 520, { c: RED }), T('The legend', 'will'));
  P.add(c3_crown(1400, 600, 360), T('The legend', 'rule') - 0.2);
  P.add(write('rule ASIA', 1400, 680, 70, { align: 'c', c: RED }), T('The legend', 'asia') - 0.3);
  P.add(write('the legend', 960, 140, 50, { align: 'c', c: GREY }), T('The legend', 'legend'));
});
page('Alexander tries', (P) => {
  P.add(knot(1250, 560, 2.6), P.s, { speed: 1.6 });
  P.add(stick(620, 900, 1.5, { hat: 'diadem', face: 'worry', arms: ['reach', 'reach'], lean: 20 }), P.s + 0.3);
  P.add(write('tries...', 1250, 180, 60, { align: 'c', c: GREY }), T('Alexander tries', 'tries'));
  P.add([st([[520, 380], [510, 410]], 'detail', BLUE), st([[740, 360], [750, 392]], 'detail', BLUE)], T('Alexander tries', 'and'));
  P.add(write('and tries', 1250, 270, 60, { align: 'c', c: RED }), T('Alexander tries', 'and') + 0.2);
});
page('Then, most writers say', (P) => {
  const kl = rot(knot(1180, 600, 2.6), 1180, 600, 0).filter((k, i) => i % 2 === 0), kr = knot(1180, 600, 2.6).filter((k, i) => i % 2 === 1);
  P.add(kl, P.s, { speed: 1.6 }); const g = P.add(kr, P.s + 0.1, { speed: 1.6 });
  P.add(stick(560, 900, 1.5, { hat: 'diadem', face: 'angry', arms: ['up', 'down'], hold: 'sword' }), P.s + 0.3);
  P.add(write('most writers', 1500, 160, 46, { align: 'c', c: GREY }), T('Then, most', 'writers'));
  P.add(write('SWORD', 300, 140, 60, { align: 'c', c: RED }), T('Then, most', 'pulls') - 0.2);
  P.add([st([[1060, 380], [1300, 820]], 'detail', RED)], T('Then, most', 'out'));
  P.drag(g, T('Then, most', 'sword'), { dx: 220, dy: 90, dur: 0.5 });
  P.fx('swish', T('Then, most', 'cuts'), { gain: 0.35 });
});
page('Problem solved', (P) => {
  P.add([...knot(560, 560, 1.8), ...knot(820, 620, 1.8)], P.s, { pre: true });
  P.add([st([[1100, 520], [1220, 660], [1500, 300]], 'contour', RED)], P.s);
  P.add(write('PROBLEM SOLVED', 960, 790, 76, { align: 'c', w: 6 }), P.s + 0.3);
  P.fx('ding', P.s + 0.4, { gain: 0.3 });
});
page('One writer, Aristobulus', (P) => {
  P.add(stick(340, 900, 1.3, { beard: true, robe: true, face: 'calm', arms: ['hold', 'down'], hold: 'scroll' }), P.s);
  P.add(write('Aristobulus', 340, 180, 54, { align: 'c' }), T('One writer', 'aristobulus'));
  P.add([ln(760, 620, 1780, 600, 'contour'), ...knot(1260, 600, 1.8)], T('One writer', 'simply') - 0.4);
  const pin = P.add([ln(1260, 450, 1260, 760, 'contour', RED), ln(1235, 450, 1285, 450, 'object', RED)], T('One writer', 'pin') - 0.3);
  P.add(write('the pin', 1420, 760, 46, { align: 'c', c: RED }), T('One writer', 'pin'));
  P.drag(pin, T('One writer', 'held'), { dy: -260, dur: 0.8 });
  P.add(write('pole', 1650, 520, 44, { align: 'c', c: GREY }), T('One writer', 'pole') - 0.4);
});
page('Less dramatic', (P) => {
  P.add([ln(960, 200, 960, 700, 'contour', RED), ln(920, 200, 1000, 200, 'object', RED)], P.s);
  P.add(write('less dramatic', 520, 380, 60, { align: 'c', c: GREY }), T('Less dramatic', 'dramatic') - 0.3);
  P.add(write('possibly true', 1420, 380, 60, { align: 'c', c: RED }), T('Less dramatic', 'possibly'));
  P.add(write('?', 1420, 470, 110, { align: 'c', c: RED, w: 7 }), T('Less dramatic', 'true'));
});
// ---- Issus ----
page('And Darius the Third', (P) => {
  P.add(stick(560, 900, 1.6, { hat: 'tiara', beard: true, face: 'angry', arms: ['hip', 'hip'] }), P.s);
  P.add(write('DARIUS III', 1300, 150, 84, { align: 'c', w: 6 }), T('And Darius the Third', 'darius'));
  P.add(write('King of Kings', 1300, 290, 64, { align: 'c', c: RED }), T('And Darius the Third', 'king') - 0.2);
  P.add(speech(1000, 480, 640, 170, 'Enough!', 64), T('And Darius the Third', 'heard') - 0.2);
});
page('He gathers an army', (P) => {
  const big = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) big.push(circ(960 + c * 110 + (r % 2) * 40, 330 + r * 120, 36, 36, 'object'));
  P.add(big, P.s, { speed: 2.6 });
  P.add(write('Darius', 1340, 870, 48, { align: 'c' }), P.s + 0.5);
  const sm = []; for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) sm.push(circ(260 + c * 100, 600 + r * 110, 32, 32, 'object', RED));
  P.add(sm, T('He gathers', 'alexanders') - 0.6, { speed: 2 });
  P.add(write('Alexander', 360, 870, 48, { align: 'c', c: RED }), T('He gathers', 'alexanders') - 0.2);
  P.add(write('far bigger', 1340, 120, 66, { align: 'c', c: RED }), T('He gathers', 'far') - 0.2);
});
page('And in November', (P) => {
  P.add(coast('asiaminor'), P.s, { speed: 3 });
  P.add(write('Nov 333 BC', 1500, 110, 70, { align: 'c', c: RED }), T('And in November', 'november'));
  P.add(arrowS(760, 470, 1290, 600, { c: RED, bend: 0.1 }), T('And in November', 'two') - 0.3);
  P.add(arrowS(1800, 520, 1345, 615, { c: INK, bend: -0.1 }), T('And in November', 'kings'));
  P.add([...dot('asiaminor', 'issus', '', {}), ...write('ISSUS', 1400, 660, 54, { align: 'l', c: RED })], T('And in November', 'issus') - 0.3);
});
page('on a narrow plain', (P) => {
  P.add(c3_mount(1080, 1820, 840, 420, 4), P.s, { speed: 1.4 });
  P.add([...waves(100, 700, 640, 5, BLUE, 'detail'), ...waves(120, 680, 740, 5, BLUE, 'detail'), ...waves(100, 700, 840, 5, BLUE, 'detail')], P.s + 0.3, { speed: 1.8 });
  P.add(write('narrow plain', 890, 220, 56, { align: 'c', c: RED }), T('on a narrow', 'plain'));
  P.add([...arrowS(720, 520, 840, 520, { c: RED, w: 'detail', head: 22 }), ...arrowS(1060, 520, 940, 520, { c: RED, w: 'detail', head: 22 })], T('on a narrow', 'squeezed'));
  P.add(write('mountains', 1450, 880, 46, { align: 'c', c: GREY }), T('on a narrow', 'mountains') - 0.2);
  P.add(write('sea', 400, 880, 46, { align: 'c', c: BLUE }), T('on a narrow', 'sea') - 0.3);
});
page('Alexander leads his cavalry', (P) => {
  for (let i = 0; i < 7; i++) P.add(rect(200 + i * 220, 230, 170, 70, 'object'), P.s + i * 0.08, { speed: 2 });
  P.add(c3_crown(960 - 90 + 85 + 5, 220, 90), P.s + 0.6);
  for (let i = 0; i < 3; i++) P.add(rect(520 + i * 220, 700, 170, 70, 'object', GREY), P.s + 0.8, { speed: 2 });
  const wedge = P.add([st([[1560, 640], [1660, 820], [1460, 820], [1560, 640]], 'contour', RED)], P.s + 0.9);
  P.add(write('cavalry', 1560, 860, 40, { align: 'c', c: RED }), T('Alexander leads', 'cavalry'));
  P.add(write('the centre', 960, 110, 52, { align: 'c' }), T('Alexander leads', 'leads'));
  P.drag(wedge, T('Alexander leads', 'cavalry') + 0.1, { dx: -600, dy: -420, dur: 0.8 });
});
page('Straight at Darius', (P) => {
  P.add(ringAround(960, 250, 160, 100), P.s);
  P.add(write('DARIUS', 1250, 420, 70, { align: 'c', c: RED }), T('Straight at', 'darius') - 0.2);
}, { keep: true });
page('And Darius turns his chariot', (P) => {
  const g = P.add([...c3_chariot(560, 880, 1.2, 1), ...stick(540, 800, 1.05, { hat: 'tiara', beard: true, face: 'shock', arms: ['up', 'hold'], dir: -1 })], P.s);
  P.add(write('turns...', 1500, 160, 56, { align: 'c', c: GREY }), T('And Darius turns', 'turns'));
  P.drag(g, T('And Darius turns', 'his'), { dx: 760, dur: 0.7 });
  P.add(write('RUNS!', 600, 300, 90, { align: 'c', c: RED, w: 7 }), T('And Darius turns', 'runs'));
  P.fx('whoosh', T('And Darius turns', 'his') + 0.5, { gain: 0.35 });
});
page('He leaves behind', (P) => {
  P.add(c3_chariot(380, 880, 0.9, 1).slice(0, 3), P.s);
  P.add(write('chariot', 300, 640, 44, { align: 'c', c: GREY }), T('He leaves', 'chariot'));
  P.add(held('bow', [920, 700], 2.6, 1, ARMS.down), T('He leaves', 'bow') - 0.4);
  P.add(write('bow', 800, 560, 44, { align: 'c', c: GREY }), T('He leaves', 'bow'));
  P.add([...stick(1380, 900, 0.95, { face: 'calm' }), ...stick(1640, 900, 0.65, { face: 'calm' })], T('He leaves', 'bow') + 0.3, { speed: 2 });
  P.add(write('family', 1500, 420, 52, { align: 'c', c: RED }), T('He leaves', 'family') - 0.3);
});
// LOW: the family in tears
page('In the Persian camp', (P) => {
  P.add(tent(1700, 420, 0.5), P.s, { speed: 2 });
  const fam = [[480, 1.25, 'mother'], [880, 1.25, 'wife'], [1260, 0.9, ''], [1500, 0.9, '']];
  fam.forEach(([x, s, n], i) => { const [hx, hy] = c3_head(x, 900, s); P.add([...stick(x, 900, s, { robe: true, face: i < 2 ? 'sad' : 'calm', arms: ['fold', 'fold'] }), ...c3_tears(hx, hy + 10 * s, s)], T('In the Persian camp', i === 0 ? 'persian' : i === 1 ? 'mother' : i === 2 ? 'wife' : 'two') - 0.2, { speed: 1.6 }); if (n) P.add(write(n, x, hy - 44 * s - 80, 40, { align: 'c', c: GREY }), T('In the Persian camp', n) + 0.3); });
  P.add(write('two daughters', 1380, 440, 40, { align: 'c', c: GREY }), T('In the Persian camp', 'daughters'));
}, { quiet: true, maxSlow: 2 });
page("They think he's dead", (P) => {
  P.add([st(arcP(960, 190, 260, 120, 0, TAU + 0.1), 'detail', GREY), circ(760, 330, 16, 16, 'fine', GREY), circ(730, 370, 10, 10, 'fine', GREY)], P.s);
  P.add(rot([st([[900, 220], [910, 140], [1010, 140], [1020, 220], [900, 220]], 'detail', GREY)], 960, 220, 0.5), P.s + 0.4);
}, { keep: true, quiet: true });
page('Alexander sends a messenger', (P) => {
  P.add(tent(1600, 900, 0.9), P.s, { speed: 1.6 });
  const g = P.add(stick(260, 900, 1.1, { face: 'happy', legs: 'run', arms: ['hold', 'back'], hold: 'scroll' }), P.s + 0.3);
  P.drag(g, T('Alexander sends', 'messenger'), { dx: 780, dur: 0.8 });
  P.add(speech(640, 140, 760, 190, 'Darius is alive!', 56), T('Alexander sends', 'alive') - 0.4);
  P.add(write('nothing to fear', 1020, 420, 50, { align: 'c', c: RED }), T('Alexander sends', 'you'));
});
page('Later he visits them', (P) => {
  P.add(stick(760, 900, 1.25, { hat: 'diadem', face: 'happy', legs: 'walk', arms: ['hold', 'down'] }), P.s);
  P.add(write('Alexander', 760, 320, 48, { align: 'c' }), T('Later he visits', 'himself'));
  P.add(stick(1120, 900, 1.5, { face: 'happy', legs: 'walk', arms: ['down', 'hold'] }), T('Later he visits', 'best') - 0.4);
  P.add(c3_heart(940, 500, 0.6), T('Later he visits', 'friend'));
  P.add(write('HEPHAESTION', 1300, 150, 70, { align: 'c', w: 6, c: RED }), T('Later he visits', 'hephaestion') - 0.2);
});
page('Hephaestion is the taller', (P) => {
  P.add(stick(560, 900, 1.15, { hat: 'diadem', face: 'calm', arms: ['down', 'down'] }), P.s);
  P.add(stick(900, 900, 1.55, { face: 'calm', arms: ['down', 'down'] }), P.s + 0.3);
  P.add([...arrowS(1080, 860, 1080, 380, { c: RED, w: 'detail', head: 22 }), ...write('taller', 1190, 560, 44, { align: 'l', c: RED })], T('Hephaestion is', 'taller'));
  const m = P.add(stick(1660, 900, 1.15, { robe: true, face: 'calm', arms: ['reach', 'reach'], dir: -1 }), T('Hephaestion is', 'mother') - 0.4);
  P.drag(m, T('Hephaestion is', 'bows'), { rot: -0.4, pivot: [1660, 900], dur: 0.7 });
  P.add(write('by mistake', 1560, 200, 52, { align: 'c', c: RED }), T('Hephaestion is', 'mistake') - 0.3);
});
page("She's mortified", (P) => {
  const hx = 820, hy = 520, R = 250; P.add([circ(hx, hy, R, R, 'contour'), st([[hx - 90, hy - 60], [hx - 90, hy - 20]], 'contour', INK, 0.2), st([[hx + 80, hy - 60], [hx + 80, hy - 20]], 'contour', INK, 0.2), circ(hx, hy + 110, 30, 38, 'detail')], P.s);
  P.add([...[0, 1, 2].map((i) => ln(hx - 170 + i * 30, hy + 30, hx - 190 + i * 30, hy + 70, 'detail', RED)), ...[0, 1, 2].map((i) => ln(hx + 120 + i * 30, hy + 30, hx + 100 + i * 30, hy + 70, 'detail', RED))], T("She's mortified", 'mortified') - 0.3);
  P.add(write('mortified', 1450, 300, 70, { align: 'c', c: RED }), T("She's mortified", 'mortified'));
  P.add(write('Alexander:', 1450, 600, 50, { align: 'c' }), T("She's mortified", 'alexander'));
});
page("Don't worry", (P) => {
  P.add(stick(700, 900, 1.3, { hat: 'diadem', face: 'happy', arms: ['down', [1.9, 0.5]] }), P.s);
  P.add(stick(980, 900, 1.6, { face: 'happy', arms: ['down', 'down'], dir: -1 }), P.s + 0.3);
  P.add(speech(1150, 160, 680, 220, 'He is Alexander too.', 52), T("Don't worry", 'worry') - 0.2, { speed: 1.4 });
  P.fx('pop', T("Don't worry", 'too'), { gain: 0.25 });
});
page('Arrian himself', (P) => {
  P.add(stick(420, 900, 1.35, { beard: true, robe: true, face: 'worry', arms: ['hold', 'down'], hold: 'book' }), P.s);
  P.add(write('Arrian', 420, 220, 56, { align: 'c' }), T('Arrian himself', 'arrian') + 0.2);
  P.add(write('not sure', 800, 300, 52, { align: 'c', c: GREY }), T('Arrian himself', 'sure'));
  P.add([circ(1260, 540, 110, 110, 'contour'), circ(1520, 540, 110, 110, 'contour'), ...c3_heart(1390, 340, 0.8)], T('Arrian himself', 'shows') - 0.3);
  P.add(write('this close', 1390, 720, 54, { align: 'c', c: RED }), T('Arrian himself', 'close') - 0.3);
});
page('Months later, Darius sends', (P) => {
  P.add(stick(300, 900, 1.3, { hat: 'tiara', beard: true, face: 'calm', arms: ['point', 'down'] }), P.s);
  P.add(write('months later', 1300, 150, 54, { align: 'c', c: GREY }), T('Months later', 'months'));
  const g = P.add(c3_letter(600, 600, 260, 170), P.s + 0.3);
  P.drag(g, T('Months later', 'darius'), { dx: 900, dy: -80, dur: 0.8 });
});
page('He offers ten thousand', (P) => {
  for (let i = 0; i < 4; i++) P.add(talent(560 + i * 260, 860, 1.5), P.s + i * 0.25, { speed: 1.6 });
  for (let i = 0; i < 3; i++) P.add(talent(690 + i * 260, 780, 1.5), P.s + 1 + i * 0.25, { speed: 1.6 });
  P.add(write('10,000 TALENTS', 960, 160, 110, { align: 'c', c: RED, w: 7 }), T('He offers ten', 'ten') - 0.2);
  P.add(write('for his family', 960, 330, 50, { align: 'c', c: GREY }), T('He offers ten', 'get') - 0.2, { speed: 1.4 });
});
page(['He offers ten thousand', 'thats'], (P) => {
  P.add([st([[760, 820], [820, 500], [1100, 500], [1160, 820], [760, 820]], 'contour'), circ(960, 450, 50, 40, 'object')], P.s);
  P.add(write('250', 960, 600, 110, { align: 'c', c: RED, w: 7 }), T('He offers ten', 'two') - 0.2);
  P.add(write('tons of silver', 960, 870 - 2, 50, { align: 'c' }), T('He offers ten', 'tons') - 0.2);
});
page('Every land west', (P) => {
  P.add(coast('east'), P.s, { speed: 3 });
  P.add([{ ...river('east', 'euphrates'), w: 8 }], P.s + 0.3);
  P.add(write('Euphrates', 860, 330, 40, { align: 'l', c: BLUE }), T('Every land', 'euphrates') - 0.4);
  const h = []; for (let i = 0; i < 9; i++) h.push(ln(430 + i * 40, 420, 470 + i * 40, 300, 'fine', RED)); P.add(h, T('Every land', 'every'), { speed: 1.5 });
  P.add(arrowS(760, 200, 480, 200, { c: RED }), T('Every land', 'west'));
  P.add(write('every land west', 130, 620, 44, { align: 'l', c: RED }), T('Every land', 'west') + 0.2);
});
page("And his daughter's hand", (P) => {
  P.add(stick(700, 900, 1.5, { robe: true, face: 'calm', arms: ['reach', 'down'] }), P.s);
  P.add(write('his daughter', 700, 200, 56, { align: 'c' }), T("And his daughter's", 'daughters'));
  P.add([circ(1300, 520, 120, 120, 'contour', RED), st([[1240, 400], [1300, 340], [1360, 400]], 'detail', RED)], T("And his daughter's", 'marriage') - 0.6);
  P.add(write('marriage', 1300, 720, 56, { align: 'c', c: RED }), T("And his daughter's", 'marriage') - 0.2);
});
page('Half an empire', (P) => {
  P.add([circ(700, 520, 280, 280, 'contour'), ln(700, 240, 700, 800, 'contour')], P.s);
  const hh = []; for (let i = 0; i < 7; i++) { const y = 300 + i * 70, w = Math.sqrt(Math.max(0, 270 * 270 - (y - 520) ** 2)); hh.push(ln(700 - w, y, 690, y, 'fine', RED)); } P.add(hh, T('Half an empire', 'half'), { speed: 1.6 });
  P.add(write('half an empire', 700, 860 - 20, 52, { align: 'c', c: RED }), T('Half an empire', 'empire') - 0.2);
  P.add([ln(1250, 300, 1550, 650, 'contour'), ln(1550, 300, 1250, 650, 'contour'), ...cross(1400, 475, 160, RED)], T('Half an empire', 'without'));
  P.add(write('no battle', 1400, 720, 52, { align: 'c' }), T('Half an empire', 'battle') - 0.3);
});
page('Parmenion, his father', (P) => {
  P.add(stick(460, 900, 1.5, { hat: 'helmet', beard: true, face: 'calm', arms: ['point', 'down'] }), P.s);
  P.add(write('PARMENION', 460, 120, 70, { align: 'c', w: 6 }), T('Parmenion, his', 'parmenion') + 0.2);
  P.add(write('most experienced', 460, 210, 40, { align: 'c', c: GREY }), T('Parmenion, his', 'experienced') - 0.3);
  P.add(write('If I were Alexander,', 1300, 280, 54, { align: 'c' }), T('Parmenion, his', 'if') - 0.3);
  P.add(speech(960, 400, 680, 190, 'I would accept.', 64), T('Parmenion, his', 'would') - 0.6, { speed: 1.3 });
});
page('So would I', (P) => {
  P.add(stick(1300, 900, 1.6, { hat: 'diadem', face: 'smug', arms: ['hip', 'hip'] }), P.s);
  P.add(speech(220, 160, 820, 240, 'So would I...', 66), T('So would I', 'so') + 0.3);
  P.add(write('...if I were Parmenion', 560, 520, 56, { align: 'c', c: RED }), T('So would I', 'if') - 0.2);
  P.add(stick(400, 900, 0.8, { hat: 'helmet', beard: true, face: 'shock', arms: ['up', 'down'] }), T('So would I', 'parmenion'));
});
page('He says no', (P) => {
  P.add(c3_letter(560, 520, 560, 380), P.s);
  P.add([...box(300, 400, 520, 240, RED, 'contour'), ...write('NO', 560, 430, 170, { align: 'c', c: RED, w: 11 })], T('He says no', 'no') - 0.2);
  P.fx('stamp', T('He says no', 'no') + 0.4, { gain: 0.4 });
  P.add([circ(1300, 520, 90, 90, 'contour', RED), st([[1250, 430], [1300, 380], [1350, 430]], 'detail', RED)], T('He says no', 'marry') - 0.3);
  P.add(write('anyway', 1300, 650, 56, { align: 'c', c: RED }), T('He says no', 'anyway'));
  P.add(stick(1660, 900, 0.75, { hat: 'tiara', beard: true, face: 'angry', arms: ['hip', 'hip'] }), T('He says no', 'darius') - 0.3);
});
page('Domino number three', (P) => {
  const x0 = 270, y0 = 760, s = 1.35;
  P.add([...rot(domino(x0, y0, s, '', { c: GREY }), x0 + 47, y0, 1.25), ...rot(domino(x0 + 230, y0, s, '', { c: GREY }), x0 + 230 + 47, y0, 1.25), ...write(DOMS[0], x0 - 10, y0 + 40, 24, { align: 'c', c: GREY }), ...write(DOMS[1], x0 + 240, y0 + 40, 24, { align: 'c', c: GREY })], P.s, { pre: true });
  for (let i = 3; i < 7; i++) P.add(domino(x0 + i * 230, y0, s), P.s, { speed: 2 });
  const d3 = P.add(domino(x0 + 460, y0, s), P.s + 0.3);
  P.add(write(DOMS[2], x0 + 480, y0 + 40, 28, { align: 'c', c: RED }), T('Domino number three', 'domino'));
  P.drag(d3, T('Domino number three', 'three'), { rot: 1.25, pivot: [x0 + 460 + 47, y0], dur: 0.8 });
  P.fx('thud', T('Domino number three', 'three') + 1.2, { gain: 0.4 });
  P.add(stick(1500, 380, 0.75, { hat: 'tiara', beard: true, face: 'shock', legs: 'run', arms: ['up', 'back'] }), T('Domino number three', 'king') - 0.3);
  P.add(arrowS(1600, 300, 1800, 300, { c: GREY, w: 'detail' }), T('Domino number three', 'ran'));
  P.add(write('ran away', 1700, 400, 44, { align: 'c', c: GREY }), T('Domino number three', 'away'));
});
page("Now Alexander didn't want half", (P) => {
  P.add(coast('east'), P.s, { speed: 3 });
  P.add(c3_empire('east'), P.s + 0.3, { speed: 2.6 });
  P.add([...write('half', 1250, 300, 60, { align: 'c', c: GREY }), ln(1170, 330, 1330, 330, 'object', RED)], T("Now Alexander didn't", 'half') - 0.2);
  P.add(write('ALL OF IT', 1200, 420, 80, { align: 'c', c: RED, w: 6 }), T("Now Alexander didn't", 'all') - 0.2);
});
page('And on an island off the coast', (P) => {
  P.add([st([[100, 760], [400, 740], [560, 600], [620, 920]], 'contour')], P.s);
  P.add([...waves(620, 1820, 820, 7, BLUE, 'detail'), ...waves(660, 1780, 880, 6, BLUE, 'detail')], P.s + 0.3, { speed: 1.8 });
  P.add([st([[1000, 800], [1060, 720], [1640, 720], [1700, 800]], 'contour'), ...walls(1080, 1620, 720, 260)], T('And on an island', 'island') - 0.2);
  P.add(write('an island', 1350, 80, 56, { align: 'c' }), T('And on an island', 'island') + 0.4);
  P.add(write('a proud city', 1350, 170, 56, { align: 'c', c: RED }), T('And on an island', 'proud'));
});
page('A city that believed', (P) => {
  P.add(crowd(1140, 1560, 434, 5, 0.42, { arms: false }), P.s, { speed: 1.6 });
  P.add(speech(300, 120, 760, 220, 'Nobody can take us!', 52, { c: RED }), T('A city that', 'nobody') - 0.3);
  P.add(write('?', 900, 520, 150, { align: 'c', c: RED, w: 9 }), T('A city that', 'could'), { speed: 1.5 });
}, { keep: true, maxSlow: 1 });
kitExport({});
