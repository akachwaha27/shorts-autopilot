// Chapter 1: The Horse Afraid of Its Shadow (cold open + Macedonia, Philip, Olympias, Bucephalus, Aristotle, the wedding quarrel)
setPH(__PH__); const DURATION = PH[PH.length - 1].e + 1.4;
const T = at;
// 1. hook: frame 0 already shows the finished bed + king + the hook words (pre); the pen then counts the days
page(0, (P) => {
  P.add(deathbed(760, 820, 1.85), 0, { pre: true });
  P.add(write('NO DECAY?', 1420, 170, 92, { align: 'c', c: RED, w: 6.5 }), 0, { pre: true });
  P.add(write('Alexander the Great, 323 BC', 760, 860, 44, { align: 'c', c: GREY }), 0, { pre: true });
  for (let i = 0; i < 6; i++) P.add([ln(1180 + i * 44, 330, 1180 + i * 44, 440, 'object', INK)], 0.3 + i * 0.5);
  P.add(write('days', 1300, 470, 46, { align: 'c' }), 3.2);
  P.add([...held('scroll', [300, 380], 1.6, 1, ARMS.hold)], T('At least', 'ancient'));
  P.add(write('ancient writers', 300, 470, 40, { align: 'c', c: GREY }), T('At least', 'writers'));
});
page('Babylon. June', (P) => {
  const z = (x, y, w, h) => rect(x - w / 2, y - h, w, h, 'contour');
  P.add([...z(960, 820, 760, 140), ...z(960, 680, 520, 130), ...z(960, 550, 300, 120)], P.s);
  P.add(write('BABYLON', 960, 180, 110, { align: 'c', w: 7 }), T('Babylon. June'));
  P.add(write('June 323 BC', 960, 320, 56, { align: 'c', c: RED }), T('Babylon. June', 'june'));
});
page('The most powerful man', (P) => {
  P.add(columnsRow(380, 1540, 760, 520, 6), P.s, { speed: 1.6 });
  P.add([ln(330, 240, 1590, 240, 'contour'), ln(330, 770, 1590, 770, 'contour')], P.s);
  P.add(deathbed(960, 760, 1.3), T('The most powerful', 'bed'));
  P.add(waves(380, 1540, 870, 8, BLUE, 'detail'), T('The most powerful', 'euphrates'));
  P.add(write('Euphrates', 1540, 885, 36, { align: 'r', c: BLUE }), T('The most powerful', 'euphrates') + 0.6);
});
page('He is thirty two', (P) => {
  P.add(stick(620, 880, 1.45, { hat: 'diadem', face: 'calm', arms: ['hip', 'down'] }), P.s);
  P.add(write('32', 1250, 240, 330, { align: 'c', c: RED, w: 14 }), T('He is thirty', 'thirty'));
  P.add(write('years old', 1250, 640, 64, { align: 'c' }), T('He is thirty', 'years'));
});
page('And for days, in the', (P) => {
  P.add(sun(1540, 230, 90, RED), P.s);
  for (let i = 0; i < 4; i++) P.add([st(qd([1240 + i * 70, 420], [1260 + i * 70, 470], [1240 + i * 70, 520]), 'detail', RED)], T('And for days', 'heat'));
  P.add(deathbed(760, 860, 1.7), T('And for days', 'days'));
  P.add(write('summer heat', 1540, 420, 46, { align: 'c', c: RED }), T('And for days', 'summer'));
});
page('And, they wrote, it stays', (P) => {
  P.add(deathbed(720, 860, 1.7), P.s, { speed: 1.5 });
  P.add(write('still fresh', 1450, 300, 80, { align: 'c' }), T('And, they wrote', 'fresh') - 0.3);
  P.add(ringAround(1450, 340, 260, 90), T('And, they wrote', 'fresh') + 0.5);
});
page('The Greek writer Plutarch', (P) => {
  P.add(stick(480, 860, 1.15, { beard: true, arms: ['hold', 'down'], hold: 'scroll', face: 'calm' }), P.s);
  P.add(write('Plutarch', 480, 180, 54, { align: 'c' }), T('The Greek writer', 'plutarch'));
  P.add(write('"many days"', 480, 260, 44, { align: 'c', c: RED }), T('The Greek writer', 'many'));
  P.add(stick(1380, 860, 1.15, { arms: ['hold', 'down'], hold: 'book', face: 'calm' }), T('The Greek writer', 'roman'));
  P.add(write('Curtius', 1380, 180, 54, { align: 'c' }), T('The Greek writer', 'curtius'));
  P.add(write('"about a week"', 1380, 260, 44, { align: 'c', c: RED }), T('The Greek writer', 'week') - 0.3);
});
page('The ancients called it', (P) => {
  P.add(stick(960, 880, 1.5, { hat: 'diadem', face: 'calm', arms: ['cheer', 'cheer'] }), P.s);
  for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.15 + i * 0.0875); P.add([ln(960 + Math.cos(a) * 280, 360 + Math.sin(a) * 280, 960 + Math.cos(a) * 380, 360 + Math.sin(a) * 380, 'detail', RED)], T('The ancients', 'sign')); }
  P.add(write('a god?', 1450, 440, 78, { align: 'c' }), T('The ancients', 'god'));
});
page('But a few years ago', (P) => {
  P.add(stick(620, 880, 1.45, { face: 'worry', arms: ['hold', 'down'], hold: 'book' }), P.s);
  P.add([circ(620, 520, 36, 36, 'detail'), st([[620, 556], [620, 600], [580, 640], [540, 600], [540, 560]], 'detail')], T('But a few', 'doctor') - 0.3);
  P.add(write('a doctor', 1280, 250, 64, { align: 'c' }), T('But a few', 'doctor'));
  P.add(write('New Zealand', 1280, 350, 52, { align: 'c', c: GREY }), T('But a few', 'new'));
  P.add([st([[1180, 560], [1230, 520], [1260, 600], [1300, 660]], 'detail'), st([[1330, 650], [1360, 700], [1300, 790], [1240, 820]], 'detail')], T('But a few', 'new') + 0.5);
  P.add(write('a darker idea', 1280, 860, 46, { align: 'c', c: RED }), T('But a few', 'darker'));
});
page('What if he didn', (P) => {
  P.add(deathbed(640, 860, 1.6), P.s, { speed: 1.6 });
  const ekg = []; for (let i = 0; i <= 60; i++) { const x = 1080 + i * 12, u = i % 15; ekg.push([x, 380 - (u === 6 ? 60 : u === 7 ? -30 : 0) * (1 - i / 90)]); }
  P.add([st(ekg, 'detail', GREY)], T('What if', 'rot'));
  P.add(write('NOT DEAD YET?', 1440, 520, 76, { align: 'c', c: RED, w: 6 }), T('What if', 'dead'));
});
page('We\'ll come back', (P) => {
  P.add([...rect(780, 260, 360, 600, 'contour'), circ(1090, 580, 14, 14, 'detail')], P.s);
  P.add(write('Babylon, 323 BC', 960, 180, 48, { align: 'c' }), T("We'll come", 'room') - 0.4);
  P.add(write('we will come back', 1520, 500, 44, { align: 'c', c: RED, max: 560 }), T("We'll come", 'promise') - 0.4);
  P.add(arrowS(1400, 560, 1160, 560, { c: RED, bend: -0.2 }), T("We'll come", 'promise'));
});
page('Because first you need', (P) => {
  P.add(coast('east'), P.s, { speed: 2.2 });
  P.add(dot('east', 'pella', 'Macedonia', { side: 'u', cap: 34 }), T('Because first', 'boy'));
  P.add(route('east', ['pella', 'gordium', 'babylon', 'persepolis', 'hydaspes'], { bend: 0.06 }), T('ended up ruling', 'ruling'));
  P.add(dot('east', 'hydaspes', 'India', { side: 'r', cap: 34 }), T('ended up ruling', 'india'));
  P.add(write('11 years', 1500, 120, 64, { align: 'c', c: RED }), T('ended up ruling', 'eleven'));
});
page('And why, the moment', (P) => {
  for (let i = 0; i < 6; i++) { const x = 500 + i * 240, y = 330 + (i % 2) * 120; P.add([st([[x, y - 80], [x + 30, y - 30], [x - 10, y + 10], [x + 26, y + 70]], 'object', RED)], T('And why', 'shattered') - 0.6 + i * 0.12); }
  P.add(write('shattered', 960, 800, 70, { align: 'c', c: RED }), T('And why', 'shattered'));
}, { keep: true });
page("It's a chain", (P) => {
  for (let i = 0; i < 7; i++) P.add(domino(270 + i * 230, 720, 1.35), P.s + i * 0.25);
  P.add(write('7 dominoes', 960, 200, 80, { align: 'c' }), T("It's a chain", 'seven'));
});
page('And the first one is a horse', (P) => {
  P.add(tr(horse(0, 0, 0.55, 1), 270, 480), T('And the first', 'horse') - 0.5);
  P.add(ringAround(270, 620, 130, 200), T('And the first', 'horse') + 0.3);
}, { keep: true });
page('Macedonia, around', (P) => {
  P.add(coast('greece'), P.s, { speed: 2.4 });
  P.add(dot('greece', 'pella', 'MACEDONIA', { side: 'u', cap: 48 }), T('Macedonia, around'));
  P.add(write('c. 350 BC', 1650, 120, 56, { align: 'c', c: RED }), T('Macedonia, around', 'three'));
});
page('To the proud city', (P) => {
  P.add(dot('greece', 'athens', 'Athens', { side: 'r', cap: 36 }), T('To the proud', 'athens'));
  P.add(dot('greece', 'sparta', 'Sparta', { side: 'l', cap: 36 }), T('To the proud', 'sparta'));
  P.add(dot('greece', 'thebes', 'Thebes', { side: 'l', cap: 36 }), T('To the proud', 'thebes'));
  const [x, y] = proj('greece', ...PL.pella); P.add(write('backwater', 200, 90, 56, { align: 'l', c: RED }), T('Macedonia was a backwater', 'backwater') - 0.3);
  P.add(arrowS(480, 160, x - 30, y - 60, { c: RED, bend: -0.15 }), T('Macedonia was a backwater', 'backwater') + 0.3);
}, { keep: true });
page('Timber, sheep', (P) => {
  P.add([...palm(380, 820, 0.0001).slice(0, 0), st([[380, 820], [380, 520]], 'contour'), circ(380, 440, 130, 120, 'contour')], P.s);
  P.add(write('timber', 380, 860, 44, { align: 'c', c: GREY }), T('Timber', 'timber'));
  P.add([st([[860, 620], [880, 560], [960, 540], [1040, 560], [1070, 620], [1040, 680], [900, 690], [860, 620]], 'contour'), circ(1110, 590, 40, 32, 'object'), ln(900, 690, 900, 780, 'object'), ln(1030, 690, 1030, 780, 'object')], T('Timber', 'sheep'));
  P.add(write('sheep', 960, 860, 44, { align: 'c', c: GREY }), T('Timber', 'sheep') + 0.3);
  P.add(stick(1530, 880, 1.15, { hat: 'crown', face: 'happy', arms: ['cheer', 'down'], hold: 'cup', beard: true }), T('Timber', 'kings'));
});
page('But its king, Philip', (P) => {
  P.add(stick(640, 900, 1.55, { hat: 'crown', beard: true, face: 'smug', arms: ['point', 'hip'] }), P.s);
  P.add(write('PHILIP II', 1300, 240, 90, { align: 'c', w: 6.5 }), T('But its king', 'philip'));
  P.add([...rect(1120, 420, 360, 300, 'object'), ...write('PLAN', 1300, 520, 70, { align: 'c', c: RED }), ln(1170, 650, 1430, 650, 'fine'), ln(1170, 690, 1380, 690, 'fine')], T('But its king', 'plan') - 0.3);
});
page('He gave his farmers', (P) => {
  P.add(stick(420, 900, 1.35, { face: 'shock', arms: ['reach', 'reach'], hat: 'cap' }), P.s);
  P.add([st([[520, 690], [1720, 640]], 'contour'), st([[1700, 610], [1790, 636], [1700, 668]], 'detail')], T('He gave his farmers', 'sarissa'));
  P.add(write('SARISSA', 1150, 520, 70, { align: 'c' }), T('He gave his farmers', 'sarissa') + 0.4);
  P.add(arrowS(560, 790, 1760, 740, { c: RED, w: 'fine' }), T('He gave his farmers', 'twenty') - 0.3);
  P.add(write('about 20 ft', 1150, 800, 50, { align: 'c', c: RED }), T('He gave his farmers', 'feet'));
});
page('Line up thousands', (P) => {
  const ph = crowd(150, 1000, 880, 10, 0.9, { rows: 2, pikes: 'level', hat: 'helmet' }); const g = P.add(ph, P.s, { speed: 1.4 });
  P.add(stick(1640, 860, 1.0, { face: 'shock', arms: ['up', 'up'] }), T('Line up', 'enemy'));
  P.add(write('a wall of points', 1100, 170, 60, { align: 'c', c: RED }), T('Line up', 'wall'));
  P.drag(g, T('before he can'), { dx: 140, dur: 0.9 });
});
page('Philip turned shepherds', (P) => {
  P.add(stick(420, 880, 1.3, { face: 'calm', arms: ['hold', 'down'], hat: 'cap' }), P.s);
  P.add([st([[505, 720], [520, 330], [500, 290], [470, 300]], 'object')], P.s + 0.5);
  P.add(write('shepherd', 420, 940 - 50, 40, { align: 'c', c: GREY }), T('Philip turned', 'shepherds'));
  P.add(arrowS(700, 600, 1150, 600, { c: RED }), T('Philip turned', 'into'));
  P.add(stick(1460, 880, 1.3, { face: 'angry', arms: ['hold', 'down'], hold: 'sarissa', hat: 'helmet' }), T('Philip turned', 'into') + 0.2);
  P.add(write('best army', 1460, 890, 46, { align: 'c', c: RED }), T('Philip turned', 'best'));
});
page('In three fifty six', (P) => {
  P.add(stick(760, 900, 1.45, { face: 'happy', robe: true, arms: ['hold', 'hold'] }), P.s);
  P.add([circ(870, 600, 34, 34, 'object'), st(arcP(870, 650, 60, 30, 0.2, Math.PI - 0.2), 'detail')], T('In three fifty', 'son'));
  P.add(write('Olympias', 760, 180, 64, { align: 'c' }), T('In three fifty', 'olympias'));
  P.add(write('356 BC', 1450, 360, 80, { align: 'c', c: RED }), T('In three fifty', 'three'));
});
page('They called him Alexander', (P) => {
  P.add([circ(960, 470, 120, 120, 'contour'), arc(920, 450, 14, 8, 0.2, 2.9, 'detail'), arc(1000, 450, 14, 8, 0.2, 2.9, 'detail'), arc(960, 510, 30, 16, 0.3, 2.8, 'detail'), st(arcP(960, 640, 240, 110, 0.1, Math.PI - 0.1), 'contour')], P.s);
  P.add(write('ALEXANDER', 960, 770, 96, { align: 'c', w: 7 }), T('They called', 'alexander') - 0.2);
  P.add(underline(700, 1220, 890), T('They called', 'alexander') + 0.6);
});
page('Olympias told strange', (P) => {
  P.add(stick(560, 900, 1.45, { face: 'smug', robe: true, arms: ['wave', 'down'] }), P.s);
  P.add(speech(880, 230, 700, 220, 'he is special', 56), T('Olympias told', 'stories'));
});
page('She said she dreamed', (P) => {
  P.add(stick(520, 900, 1.3, { legs: 'sit', face: 'sleep', robe: true }), P.s);
  for (let i = 0; i < 3; i++) P.add([circ(700 + i * 60, 420 - i * 60, 12 + i * 6, 12 + i * 6, 'detail')], P.s + 0.2);
  P.add([st(arcP(1200, 330, 380, 200, 0, TAU + 0.15), 'detail')], T('She said', 'dreamed'));
  P.add([st([[1240, 180], [1140, 330], [1230, 330], [1130, 480]], 'contour', RED)], T('She said', 'thunderbolt'));
  P.add(write('wedding night', 1200, 590, 44, { align: 'c', c: GREY }), T('She said', 'wedding'));
});
page('And people whispered', (P) => {
  P.add(deathbed(900, 860, 1.5, { hat: 'none' }), P.s, { speed: 1.4 });
  const sn = []; for (let i = 0; i <= 40; i++) sn.push([1030 + i * 14, 690 - Math.sin(i * 0.6) * 18]); P.add([st(sn, 'object'), circ(1600, 690, 16, 12, 'detail'), st([[1616, 690], [1650, 684], [1660, 676]], 'fine', RED)], T('And people', 'snake'));
  P.add([circ(380, 300, 50, 50, 'object'), circ(520, 300, 50, 50, 'object')], T('And people', 'whispered'));
  P.add(write('psst', 450, 180, 40, { align: 'c', c: GREY }), T('And people', 'whispered') + 0.5);
});
page('Philip, understandably', (P) => {
  P.add([...bed(560, 820, 0.9), st([[420, 700], [700, 702]], 'detail')], P.s);
  const g = P.add([...stick(1100, 880, 1.25, { hat: 'crown', beard: true, face: 'worry', legs: 'walk', arms: ['hold', 'hold'] }), ...rect(1180, 600, 110, 60, 'detail')], P.s + 0.4);
  P.add(write('zzz', 1700, 300, 70, { align: 'c', c: GREY }), T('Philip, understandably', 'sleeping'));
  P.drag(g, T('Philip, understandably', 'somewhere') - 0.2, { dx: 380, dur: 1.0 });
});
page('Which brings us to the horse', (P) => {
  P.add(horse(900, 820, 1.7, 1), P.s);
  P.add(write('the horse', 1500, 200, 70, { align: 'c', c: RED }), T('Which brings', 'horse'));
});
page('When Alexander was about twelve', (P) => {
  P.add(horse(1100, 860, 1.35, 1), P.s);
  P.add(stick(560, 880, 1.25, { face: 'smug', beard: true, arms: ['reach', 'down'] }), T('When Alexander', 'dealer'));
  P.add([st([[640, 640], [900, 560], [1340, 520]], 'fine')], T('When Alexander', 'dealer') + 0.6);
  P.add(stick(260, 880, 0.8, { face: 'calm' }), T('When Alexander', 'twelve'));
  P.add(write('age 12', 260, 470, 40, { align: 'c', c: GREY }), T('When Alexander', 'twelve') + 0.3);
});
page('The price was thirteen', (P) => {
  for (let i = 0; i < 5; i++) P.add(talent(500 + i * 170, 820, 1.1), P.s + i * 0.3);
  P.add(write('13 TALENTS', 960, 260, 120, { align: 'c', c: RED, w: 7 }), T('The price', 'thirteen'));
  P.add(write('a fortune', 960, 450, 56, { align: 'c' }), T('The price', 'fortune'));
});
page('But nobody could ride', (P) => {
  P.add(horse(800, 880, 1.5, 1, { rear: true }), P.s);
  P.add(rot(stick(1450, 600, 0.95, { face: 'shock', arms: ['up', 'up'] }), 1450, 450, 0.9), T('But nobody', 'threw'));
  for (let i = 0; i < 3; i++) P.add([st(qd([1180 + i * 40, 520 - i * 50], [1260, 430 - i * 40], [1340, 420 - i * 30]), 'fine', GREY)], T('But nobody', 'threw') + 0.5);
  P.add(write('reared, kicked, threw', 760, 160, 50, { align: 'c', c: RED }), T('But nobody', 'reared'));
});
page('And his son said', (P) => {
  P.add(stick(500, 900, 1.2, { face: 'happy', arms: ['point', 'down'] }), P.s);
  P.add(speech(760, 200, 1000, 260, 'What a horse they are losing!', 52), T('And his son', 'what') - 0.2);
  P.add(write("they can't manage him", 1260, 560, 44, { align: 'c', c: GREY }), T('And his son', 'manage'));
});
page('Alexander had noticed', (P) => {
  P.add(stick(420, 900, 1.3, { face: 'calm', arms: ['point', 'down'], look: 1 }), P.s);
  P.add(horse(1200, 860, 1.3, -1), P.s + 0.5);
  P.add(write('?', 700, 340, 140, { align: 'c', c: RED, w: 8 }), T('Alexander had', 'noticed'));
});
page('The horse was afraid', (P) => {
  P.add(horse(1100, 760, 1.5, -1), P.s, { speed: 1.4 });
  const sh = []; for (let i = 0; i < 12; i++) sh.push(ln(820 + i * 50, 800, 760 + i * 50, 880, 'detail', GREY)); P.add(sh, T('The horse was', 'shadow') - 0.6);
  P.add(write('its own shadow', 980, 940 - 30, 46, { align: 'c', c: GREY }), T('The horse was', 'shadow') - 0.2);
  P.add(write('!', 1500, 250, 140, { align: 'c', c: RED, w: 8 }), T('The horse was', 'afraid'));
});
page('So he turned its head', (P) => {
  P.add(sun(1650, 250, 80, RED), P.s);
  P.add(horse(1050, 800, 1.35, 1), P.s + 0.3);
  const sh = []; for (let i = 0; i < 9; i++) sh.push(ln(620 + i * 40, 840, 560 + i * 40, 900, 'detail', GREY)); P.add(sh, T('So he turned', 'shadow'));
  P.add(write('shadow behind', 700, 740, 40, { align: 'c', c: GREY }), T('So he turned', 'behind'));
  P.add(arrowS(1380, 420, 1560, 320, { c: RED, w: 'detail' }), T('So he turned', 'sun'));
});
page('He stroked it', (P) => {
  P.add(horse(980, 860, 1.6, 1), P.s);
  const a = horse(0, 0, 1.6, 1).anchor; P.add(stick(a.saddle[0] + 980, 690, 1.05, { legs: 'sit', face: 'happy', arms: ['cheer', 'hold'] }).map((k) => k), T('He stroked', 'swung'));
});
page('Philip, the story goes, wept', (P) => {
  P.add(stick(960, 900, 1.6, { hat: 'crown', beard: true, face: 'happy', arms: ['fold', 'fold'] }), P.s);
  P.add([st([[920, 470], [915, 520]], 'detail', BLUE), st([[1010, 470], [1015, 520]], 'detail', BLUE)], T('Philip, the story', 'wept'));
});
page('My son, find a kingdom', (P) => {
  P.add(stick(420, 900, 1.3, { hat: 'crown', beard: true, face: 'happy', arms: ['point', 'down'] }), P.s);
  P.add(speech(700, 160, 1100, 200, 'find a kingdom equal to yourself', 46), T('My son', 'find'));
  P.add([st([[1100, 760], [1160, 700], [1260, 710], [1300, 780], [1230, 830], [1120, 820], [1100, 760]], 'object')], T('Macedonia is too', 'macedonia'));
  P.add(write('Macedonia', 1200, 860, 34, { align: 'c', c: GREY }), T('Macedonia is too', 'macedonia') + 0.3);
  P.add(stick(1560, 900, 1.25, { face: 'smug', arms: ['hip', 'hip'] }), T('Macedonia is too', 'too') - 0.3);
  P.add(write('TOO SMALL', 1300, 450, 74, { align: 'c', c: RED }), T('Macedonia is too', 'small'));
});
page('The horse was called', (P) => {
  P.add(horse(620, 860, 1.4, 1), P.s);
  P.add(write('BUCEPHALUS', 1350, 230, 90, { align: 'c', w: 6.5 }), T('The horse was called', 'bucephalus'));
  P.add([circ(1350, 560, 90, 70, 'contour'), st([[1270, 520], [1200, 450], [1230, 420]], 'object'), st([[1430, 520], [1500, 450], [1470, 420]], 'object'), circ(1320, 560, 6, 6, 'detail'), circ(1380, 560, 6, 6, 'detail')], T('The horse was called', 'ox'));
  P.add(write('= ox-head', 1350, 700, 54, { align: 'c', c: RED }), T('The horse was called', 'head'));
});
page('A horse, and five words', (P) => {
  const ds = []; for (let i = 0; i < 7; i++) ds.push(P.add(domino(270 + i * 230, 760, 1.35), P.s + i * 0.2, { speed: 1.6 }));
  P.add(write('Too small for you', 960, 220, 70, { align: 'c' }), T('A horse, and five', 'too'));
  P.add(write(DOMS[0], 270, 800, 30, { align: 'c', c: RED }), T("That's domino number one") - 0.3);
  P.drag(ds[0], T("That's domino number one", 'one') - 0.1, { rot: 1.25, pivot: [270 + 47, 760], dur: 0.8 });
  P.fx('thud', T("That's domino number one", 'one') + 0.95, { gain: 0.4 });
});
page('Philip wanted the boy', (P) => {
  P.add(stick(1300, 900, 1.5, { beard: true, face: 'calm', arms: ['point', 'down'], robe: true }), P.s);
  P.add(stick(560, 900, 1.05, { face: 'calm', arms: ['down', 'down'] }), T('Philip wanted', 'boy'));
  P.add(write('age 13', 560, 430, 44, { align: 'c', c: GREY }), T('Philip wanted', 'thirteen'));
  P.add(write('ARISTOTLE', 1300, 170, 84, { align: 'c', w: 6.5 }), T('The philosopher Aristotle', 'aristotle'));
});
page('For about three years', (P) => {
  for (const [x, s] of [[260, 1], [1660, 1.1], [1460, 0.8]]) { const cn = []; for (let i = 0; i <= 64; i++) { const a = -Math.PI / 2 + i / 64 * TAU * 1.02, r = (1 + 0.13 * Math.sin(i / 64 * TAU * 7)) ; cn.push([x + Math.cos(a) * 115 * s * r, 510 + Math.sin(a) * 100 * s * r]); } P.add([st([[x, 880], [x - 6, 600]], 'object'), st([[x - 4, 700], [x - 50, 640]], 'detail'), st(cn, 'object')], P.s); }
  P.add(stick(1000, 880, 1.2, { legs: 'sit', beard: true, face: 'calm', arms: ['point', 'down'], dir: -1 }), P.s + 0.6);
  P.add(stick(620, 880, 0.95, { legs: 'sit', face: 'calm', arms: ['hold', 'down'], hold: 'book' }), P.s + 0.9);
  P.add(write('Mieza', 960, 160, 70, { align: 'c' }), T('For about', 'mieza'));
  P.add(write('3 years', 960, 260, 50, { align: 'c', c: RED }), T('For about', 'three'));
});
page('They read Homer', (P) => {
  P.add([...rect(300, 300, 420, 520, 'contour'), ...write('ILIAD', 510, 420, 70, { align: 'c' }), ln(380, 560, 640, 560, 'fine'), ln(380, 610, 620, 610, 'fine'), ln(380, 660, 640, 660, 'fine')], P.s);
  P.add(write('Homer', 510, 220, 50, { align: 'c', c: GREY }), T('They read', 'homer'));
  P.add([st([[900, 720], [880, 620], [1380, 620], [1400, 720], [900, 720]], 'contour'), ...stick(1010, 640, 0.9, { legs: 'lie', face: 'sleep' }).slice(0, 4)], T('he is said', 'pillow') - 1.0);
  P.add(knife(1450, 760, 1.6), T('he is said', 'dagger'));
  P.add(write('pillow', 1140, 760, 40, { align: 'c', c: GREY }), T('he is said', 'pillow'));
});
page('His hero was Achilles', (P) => {
  P.add(stick(620, 900, 1.55, { hat: 'helmet', face: 'angry', arms: ['hold', 'hold'], hold: 'spear', holdB: 'shield' }), P.s);
  P.add(write('ACHILLES', 1300, 200, 90, { align: 'c', w: 6.5 }), T('His hero', 'achilles'));
  P.add(write('chose glory', 1300, 420, 64, { align: 'c', c: RED }), T('Who chose', 'glory'));
  P.add(write('died young', 1300, 560, 54, { align: 'c', c: GREY }), T('Who chose', 'died'));
});
page('At eighteen, he rode', (P) => {
  P.add(crowd(120, 820, 880, 6, 0.85, { hat: 'helmet', pikes: 'level' }), P.s, { speed: 1.4 });
  P.add(crowd(1160, 1800, 880, 6, 0.85, {}), T('At eighteen', 'athens') - 0.5, { speed: 1.4 });
  P.add(write('Chaeronea, 338 BC', 960, 150, 60, { align: 'c' }), T('At eighteen', 'chaeronea'));
  P.add(write('Macedonia', 470, 920 - 20, 38, { align: 'c', c: RED }), T('At eighteen', 'father'));
  P.add(write('Athens + Thebes', 1460, 920 - 20, 38, { align: 'c' }), T('At eighteen', 'athens'));
});
page('And Alexander, it was said, was the first', (P) => {
  const sh = []; for (let i = 0; i < 6; i++) sh.push(circ(1150 + i * 110, 640, 52, 52, 'object')); P.add(sh, P.s);
  P.add(write('Sacred Band', 1430, 420, 58, { align: 'c' }), T('And Alexander, it was', 'sacred'));
  P.add(horse(620, 880, 1.25, 1), P.s + 0.6);
  P.add(stick(620 - 10, 880 - 260, 0.85, { legs: 'sit', face: 'angry', arms: ['point', 'hold'], hat: 'helmet' }), T('And Alexander, it was', 'first'));
  P.add([st([[1340, 520], [1370, 610], [1330, 680], [1380, 780]], 'contour', RED)], T('And Alexander, it was', 'break'));
});
page('And then, in three thirty seven', (P) => {
  P.add(stick(700, 900, 1.45, { hat: 'crown', beard: true, face: 'happy', arms: ['hold', 'down'] }), P.s);
  P.add(stick(1220, 900, 1.35, { face: 'happy', robe: true, arms: ['hold', 'down'], dir: -1 }), T('And then, in three', 'married'));
  P.add([st([[960, 390], [920, 340], [960, 320], [960, 350], [1000, 320], [1040, 340], [960, 420]], 'detail', RED)], T('And then, in three', 'again'));
  P.add(write('337 BC', 960, 160, 64, { align: 'c', c: GREY }), T('And then, in three', 'three'));
});
page('A young noblewoman', (P) => {
  P.add(stick(500, 900, 1.3, { beard: true, face: 'smug', arms: ['hip', 'down'] }), P.s);
  P.add(write('Attalus', 500, 220, 60, { align: 'c' }), T('A young', 'attalus') - 0.5);
  P.add(stick(1400, 900, 1.3, { face: 'calm', robe: true }), T('A young', 'cleopatra') - 0.5);
  P.add(write('Cleopatra', 1400, 220, 60, { align: 'c', c: RED }), T('A young', 'cleopatra'));
  P.add(arrowS(700, 500, 1200, 500, { w: 'detail' }), T('A young', 'niece'));
  P.add(write('his niece', 950, 420, 40, { align: 'c', c: GREY }), T('A young', 'niece') + 0.3);
});
page('At the wedding feast', (P) => {
  P.add([ln(260, 760, 1660, 760, 'contour'), ln(320, 760, 320, 900, 'object'), ln(1600, 760, 1600, 900, 'object')], P.s);
  P.add(stick(960, 760, 1.15, { beard: true, face: 'happy', arms: ['cheer', 'down'], hold: 'cup', lean: 10 }), T('At the wedding', 'drunk') - 0.5);
  P.add(write('hic', 1110, 260, 40, { align: 'c', c: GREY }), T('At the wedding', 'drunk'));
  P.add(speech(1220, 160, 600, 200, 'a LEGITIMATE heir!', 44), T('and prayed for', 'legitimate'));
});
page('Legitimate.', (P) => {
  P.add(ringAround(1520, 260, 320, 90), P.s);
  P.add(stick(380, 900, 1.2, { face: 'angry', arms: ['hip', 'hip'] }), P.s + 0.3);
}, { keep: true });
page('Alexander threw his cup', (P) => {
  P.add(stick(420, 900, 1.35, { face: 'angry', arms: ['throw', 'down'] }), P.s);
  P.add(stick(1500, 900, 1.25, { beard: true, face: 'shock', arms: ['up', 'down'] }), P.s + 0.4);
  P.add([...arrowS(560, 400, 1380, 440, { bend: -0.15, c: GREY, w: 'fine' }), ...held('cup', [1380, 460], 1.4, 1, ARMS.down)], T('Alexander threw', 'cup'));
  P.add(write('Do you take me for a bastard?', 960, 160, 50, { align: 'c', c: RED }), T('Alexander threw', 'do'));
});
page('Philip drew his sword', (P) => {
  P.add(stick(500, 900, 1.25, { face: 'calm', arms: ['hip', 'down'], dir: 1 }), P.s);
  const g = P.add(stick(1350, 900, 1.35, { hat: 'crown', beard: true, face: 'angry', legs: 'walk', arms: ['reach', 'back'], hold: 'sword', dir: -1 }), P.s + 0.2);
  P.add(write('drunk', 1350, 150, 44, { align: 'c', c: GREY }), T('Philip drew', 'sword'));
  P.drag(g, T('tripped'), { rot: -1.35, pivot: [1300, 900], dur: 0.6 });
  P.fx('thud', T('tripped', 'crashed'), { gain: 0.45 });
});
page('Alexander sneered', (P) => {
  P.add(stick(1300, 880, 0.95, { legs: 'lie', hat: 'crown', face: 'worry' }), P.s);
  P.add(stick(560, 900, 1.3, { face: 'smug', arms: ['point', 'hip'] }), P.s + 0.4);
  P.add(write('Europe', 720, 170, 50, { align: 'c' }), T('Here is the man', 'europe'));
  P.add(arrowS(880, 200, 1430, 200, { c: RED }), T('Here is the man', 'asia') - 0.3);
  P.add(write('Asia', 1560, 170, 50, { align: 'c' }), T('Here is the man', 'asia'));
  P.add([...rect(1000, 600, 160, 60, 'detail'), ...rect(1380, 600, 160, 60, 'detail')], T('and he can', 'couch') - 0.5);
  P.add(arrowS(1180, 560, 1360, 560, { c: RED, w: 'fine', head: 18 }), T('and he can', 'next'));
});
page('He left that night', (P) => {
  P.add(stick(1120, 880, 1.25, { face: 'angry', legs: 'walk', dir: 1 }), P.s);
  P.add(stick(820, 880, 1.25, { face: 'sad', robe: true, legs: 'walk', dir: 1 }), T('He left', 'mother'));
  P.add(arrowS(1300, 900, 1780, 900, { c: RED }), T('He left', 'exile'));
  P.add(write('exile', 1560, 600, 70, { align: 'c', c: RED }), T('He left', 'exile'));
  P.add([circ(260, 200, 70, 70, 'object', GREY)], P.s + 0.8);
});
page('The family was broken', (P) => {
  P.add([circ(660, 420, 110, 110, 'contour'), circ(960, 420, 110, 110, 'contour'), circ(1260, 420, 110, 110, 'contour')], P.s);
  P.add([st([[960, 220], [930, 320], [990, 420], [940, 520], [980, 640]], 'contour', RED)], T('The family', 'broken'));
  P.add(write('Philip', 660, 590, 44, { align: 'c' }), P.s + 0.6); P.add(write('Olympias', 960, 590, 44, { align: 'c' }), P.s + 0.8); P.add(write('Alexander', 1260, 590, 44, { align: 'c' }), P.s + 1.0);
});
page('And within a year', (P) => {
  for (let i = 0; i < 5; i++) P.add([st(arcP(960, 900, 260 + i * 120, 140 + i * 60, Math.PI + 0.15, TAU - 0.15), 'detail')], P.s + i * 0.15, { speed: 1.5 });
  P.add(write('within a year', 960, 160, 70, { align: 'c' }), T('And within', 'year'));
  P.add(stick(960, 900, 0.95, { hat: 'crown', beard: true, face: 'happy', arms: ['wave', 'down'] }), T('And within', 'theatre'));
  P.add(write('?', 1220, 520, 160, { align: 'c', c: RED, w: 9 }), T('And within', 'dead'));
});
kitExport({ thumbnail: () => [...deathbed(560, 900, 1.75), ...write('NOT DEAD', 1390, 150, 150, { align: 'c', w: 12 }), ...write('YET?', 1390, 360, 190, { align: 'c', w: 14, c: RED }), ...write('323 BC', 1390, 620, 70, { align: 'c', c: GREY, w: 5 })] });
