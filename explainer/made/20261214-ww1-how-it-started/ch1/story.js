// ===== WW1: How It Started (Zorbly) — Chapter 1: cold open + "A Very Awkward Family" (1871–1907) =====
// Built on kit.js (passed with build.js --pre). Our own script, drawings and jokes. Halftone Dossier look.
PH = __PH__;
DURATION = PH[PH.length - 1].e + 1.2;
CAST.kw1 = { outfit: '#3E4A5C', trim: C.gold, hair: 'none', hat: 'pickel', hatCol: '#2e3036', beard: 'short', beardCol: '#e8e4da', stache: 'bushy', stacheCol: '#eeeae0', name: 'KING WILHELM I', buttons: true };
CAST.fra = { outfit: C.blue, trim: C.white, hair: 'none', hat: 'beret', hatCol: '#2C3A50', stache: 'thin', name: 'FRANCE', tie: C.red };
CAST.rus = { outfit: C.green, trim: '#4a5e4c', hair: 'none', hat: 'ush', hatCol: '#5a5040', stache: 'big', stacheCol: '#4a3a2c', name: 'RUSSIA', buttons: true };
CAST.bri = { outfit: C.khaki, trim: C.white, hair: 'none', hat: 'bowler', hatCol: C.ink, stache: 'thin', name: 'BRITAIN', tie: C.navy };

// ---- the cold-open corner: street, the car stopped at the turn, the driver, a crowd ----
function cornerScene(ctx, t, lt, o = {}) {
  street14(ctx, t, { shopX: 1500, fy: 900 });
  const back = o.back == null ? clamp((t - 5.9) / 3) * 70 : o.back;
  const cx = 900 - back, cs = 1.55;
  PW(ctx, 'sop', cx - 330, 860, 0.95, { dir: 1, mouth: 'flat', noShadow: true }, t);
  PW(ctx, 'ff', cx - 170, 860, 0.98, { dir: 1, mouth: 'flat', noShadow: true }, t);
  PW(ctx, 'loj', cx + 40, 850, 0.95, { dir: 1, mouth: o.mouth || 'o', brows: 'worry', armR: 'fwd', noShadow: true }, t);
  car14(ctx, cx, 1010, cs, { dir: 1, flags: true, roll: -back * 0.02 });
  // the waiting crowd on the pavement (silhouettes, not detailed)
  ctx.save(); ctx.beginPath(); ctx.rect(1180, 0, VW, VH); ctx.clip(); crowd(ctx, 1010, 14, t, { seed: 7 }); ctx.restore();
}
sc(0, (ctx, t, lt) => {
  cornerScene(ctx, t, lt);
  // curved "wrong turn" arrow
  ctx.save(); ctx.globalAlpha = 0.95; arrow(ctx, 1080, 760, 1080, 760, 0, C.red); ctx.restore();
  { inkStyle(ctx, 12); ctx.strokeStyle = C.red; ctx.setLineDash([26, 18]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.moveTo(380, 660); ctx.quadraticCurveTo(980, 640, 1060, 380); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(1040, 330); ctx.lineTo(1110, 410); ctx.lineTo(1010, 420); ctx.closePath(); ctx.fill(); }
  big(ctx, 'ONE WRONG TURN', 640, 170, 150, 1, { nopop: true, c: C.paper, rot: -0.03 });
  chip(ctx, 'SARAJEVO · 28 JUNE 1914', 1, { col: C.navy, y: 960, x: 60 });
  if (t > at('He stopped the car', 'back') - 0.1) stamp(ctx, 'REVERSE', 470, 470, win(t, at('He stopped the car', 'back') - 0.1, at('He stopped the car', 'back') + 0.15), { px: 70, col: C.red, rot: 0.1 });
}, { lead: 0, id: 'cold' });
fx('thud', 0.2, { gain: 0.4, f: 70 }); fx('stamp', at('He stopped the car', 'back'), { gain: 0.45 });

{ const L = 'And that single wrong turn started the First World War.', a = at(L, 'first');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 18.4, lat: 44, z: 200 }, 'eu14', () => ({ labels: ['ger14', 'ah', 'rus', 'fra14', 'gbr', 'ser'], cities: ['sarajevo'] }), (cam) => { const [x, y] = proj(cam, 18.4, 43.86); ctx.save(); ctx.globalAlpha = 0.5 * (1 - win(lt, 0, 2.5)); dotsRadial(ctx, x, y, 260 + lt * 300, C.red, 22, 0.5); ctx.restore(); });
    big(ctx, 'THE FIRST WORLD WAR', VW / 2, 150, 130, pop(t, a - 0.1), { c: C.paper });
  }, { punch: 2.2 });
  fx('impact', at(L, 'first'), { gain: 0.5 }); fx('riser', at(L) - 0.4, { gain: 0.25, dur: 1.5 }); }

sc('Seriously.', (ctx, t, lt) => {
  printBg(ctx, '#D9C9A2', C.ox, { r: 1100 });
  plateBig(ctx, VW / 2, 520, 1.15 + lt * 0.04, { rot: -0.04 });
  stamp(ctx, 'TRUE STORY', VW / 2 + 260, 720, pop(t, at('Seriously.') + 0.05), { px: 96, col: C.red, rot: -0.14 });
}, { punch: 0.3 });
fx('stamp', at('Seriously.') + 0.05, { gain: 0.5 });

{ const L = 'A wrong turn. Then a stalled car.', a = at(L, 'turn'), b = at(L, 'car'), c = at(L, 'teenager'), d = at(L, 'deli');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#2C3A50', '#4E6D8B', { r: 1200, a: 0.8 });
    exhibit(ctx, 360, 540, 470, 560, 1, pop(t, a - 0.15), (c2, w, h) => { c2.fillStyle = '#E9E0C6'; c2.fillRect(-w / 2, -h / 2, w, h); inkStyle(c2, 26); c2.strokeStyle = C.red; c2.beginPath(); c2.moveTo(-120, 160); c2.lineTo(-120, -20); c2.quadraticCurveTo(-120, -110, -20, -110); c2.lineTo(80, -110); c2.stroke(); c2.fillStyle = C.red; c2.beginPath(); c2.moveTo(80, -170); c2.lineTo(170, -110); c2.lineTo(80, -50); c2.closePath(); c2.fill(); }, { label: 'WRONG TURN', rot: -0.04 });
    exhibit(ctx, 960, 520, 470, 560, 2, pop(t, b - 0.15), (c2, w, h) => { c2.fillStyle = '#E9E0C6'; c2.fillRect(-w / 2, -h / 2, w, h); car14(c2, 10, 70, 0.62, { plate: false }); }, { label: 'STALLED CAR', rot: 0.03 });
    exhibit(ctx, 1560, 540, 470, 560, 3, pop(t, c - 0.15), (c2, w, h) => { c2.fillStyle = '#E9E0C6'; c2.fillRect(-w / 2, -h / 2, w, h); c2.fillStyle = C.ox; c2.fillRect(-w / 2, -h / 2, w, 70); txt(c2, 'DELI', 0, -h / 2 + 36, 44, { f: F.slab, c: C.paper }); PW(c2, 'prin', 0, 240, 0.95, { mouth: 'flat', brows: 'angry', armR: 'down' }, t); }, { label: t > d - 0.1 ? 'OUTSIDE A DELI' : 'A TEENAGER', rot: -0.02 });
  });
  for (const w of [a, b, c]) fx('slap', w - 0.1, { gain: 0.4 }); }

{ const L = 'And within six weeks', a = at(L, 'six'), w = at(L, 'war');
  const seq = [['ah', 0], ['ser', 0.35], ['rus', 0.7], ['ger14', 1.05], ['fra14', 1.4], ['bel', 1.7], ['gbr', 2.0]];
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'eu14', { lon: 14, lat: 49.5, z: 34 }, () => ({ col: Object.fromEntries(Object.keys(COL14).map((k) => [k, hexmix(COL14[k], C.land, 0.65)])), over: seq.map(([k, d]) => ({ k, col: COL14[k], p: win(t, a + d, a + d + 0.5), from: LABELPOS[k] ? [LABELPOS[k][0], LABELPOS[k][1]] : [15, 50], r: 30 })), labels: ['ger14', 'ah', 'rus', 'fra14', 'gbr', 'ser'] }));
    big(ctx, '6 WEEKS', 360, 190, 140, pop(t, a), { c: C.gold });
  }, { punch: 3 });
  seq.forEach(([k, d]) => fx('thud', a + d + 0.1, { gain: 0.3, f: 60 + d * 20, minor: true })); }

sc('Today we', (ctx, t, lt) => {
  printBg(ctx, C.navy, '#4E6D8B', { a: 0.8 });
  const op = eio(win(lt, 0.2, 1.2));
  ctx.save(); ctx.translate(VW / 2, 560); ctx.rotate(-0.02);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; rr(ctx, -640 + 16, -360 + 18, 1280, 720, 14); ctx.fill();
  ctx.fillStyle = '#D9BF86'; ctx.strokeStyle = C.ink; ctx.lineWidth = 8; rr(ctx, -640, -360, 1280, 720, 14); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(-420 + i * 280, 40 + (i % 2) * 30); ctx.rotate((i - 1.5) * 0.06); ctx.fillStyle = '#F4EAD0'; rr(ctx, -110, -150, 220, 300, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(36,31,28,0.35)'; for (let j = 0; j < 6; j++) ctx.fillRect(-80, -100 + j * 36, 160 - (j % 3) * 30, 10); ctx.restore(); }
  ctx.save(); ctx.translate(op * 1500, -op * 120); ctx.rotate(op * 0.25); ctx.fillStyle = '#CDB178'; rr(ctx, -640, -360, 1280, 720, 14); ctx.fill(); ctx.stroke(); txt(ctx, 'WORLD WAR ONE', 0, -40, 130, { f: F.slab, c: C.ink }); txt(ctx, 'HOW IT STARTED', 0, 90, 64, { f: F.mono, c: C.ox }); ctx.restore();
  if (false) { ctx.globalAlpha = win(op, 0.5, 1); for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(-420 + i * 280, 40 + (i % 2) * 30); ctx.rotate((i - 1.5) * 0.06); ctx.fillStyle = '#F4EAD0'; rr(ctx, -110, -150, 220, 300, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(36,31,28,0.35)'; for (let j = 0; j < 6; j++) ctx.fillRect(-80, -100 + j * 36, 160 - (j % 3) * 30, 10); ctx.restore(); } }
  ctx.restore();
  stamp(ctx, 'CASE OPEN', 1500, 250, win(lt, 1.2, 1.45), { px: 80, col: C.red });
});
fx('paper', at('Today we') + 0.3, { gain: 0.4 }); fx('stamp', at('Today we') + 1.3, { gain: 0.4 });

{ const L = 'How a family argument', a = at(L, 'family'), b = at(L, 'promises'), c = at(L, 'afternoon'), d = at(L, 'world');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.must, { r: 1000 });
    exhibit(ctx, 360, 520, 500, 600, 'A', pop(t, a - 0.15), (c2, w, h) => { c2.fillStyle = '#D6C9A6'; c2.fillRect(-w / 2, -h / 2, w, h); PW(c2, 'nic', -140, 270, 0.85, { mouth: 'flat' }, t); PW(c2, 'geo', 140, 270, 0.85, { mouth: 'flat' }, t + 1); PW(c2, 'wil', 0, 320, 0.95, { mouth: t > a + 1.2 ? 'shout' : 'flat', brows: 'angry' }, t + 2); }, { label: 'A FAMILY', rot: -0.04 });
    exhibit(ctx, 960, 500, 500, 600, 'B', pop(t, b - 0.15), (c2, w, h) => { c2.fillStyle = '#D6C9A6'; c2.fillRect(-w / 2, -h / 2, w, h); for (let i = 0; i < 4; i++) doc14(c2, -40 + i * 26, -20 + i * 18, 'TREATY', 1, { rot: (i - 1.5) * 0.12, s: 0.62, seal: C.red }); stamp(c2, 'SECRET', 40, -180, 1, { px: 50, col: C.red }); }, { label: 'PROMISES', rot: 0.03 });
    exhibit(ctx, 1560, 520, 500, 600, 'C', pop(t, c - 0.15), (c2, w, h) => { c2.fillStyle = '#D6C9A6'; c2.fillRect(-w / 2, -h / 2, w, h); clock(c2, 0, -30, 170, 10, 50 + Math.floor(lt * 2) % 10); }, { label: 'ONE AFTERNOON', rot: -0.02 });
    if (t > d - 0.1) { ctx.save(); ctx.globalAlpha = win(t, d - 0.1, d + 0.3) * 0.25; ctx.fillStyle = C.red; ctx.fillRect(0, 0, VW, VH); ctx.restore(); big(ctx, 'THE WHOLE WORLD', VW / 2, 960, 100, pop(t, d - 0.1), { c: C.paper }); }
  });
  for (const w of [a, b, c]) fx('slap', w - 0.1, { gain: 0.4 }); fx('impact', d, { gain: 0.4 }); }

{ const L = 'And stick around', a = at(L, 'plate'), b = at(L, 'coincidence');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#1F232B', '#3d4e68', { a: 0.9, r: 1000 });
    // spotlight on the plate
    const g = ctx.createRadialGradient(VW / 2, 540, 100, VW / 2, 540, 700); g.addColorStop(0, 'rgba(255,240,200,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    plateBig(ctx, VW / 2, 540, 1.3 + lt * 0.03);
    // redaction bar slides over the characters
    const r = eio(win(t, a, a + 0.5)); if (r > 0) { ctx.fillStyle = C.ink; ctx.save(); ctx.translate(VW / 2, 548); ctx.rotate(-0.01); ctx.fillRect(-400, -78, 800 * r, 150); ctx.restore(); }
    if (t > b - 0.2) big(ctx, '???', VW / 2, 870, 130, pop(t, b - 0.2), { c: C.gold });
    txt(ctx, 'EXHIBIT: THE CAR\'S NUMBER PLATE', VW / 2, 180, 46, { f: F.mono, c: C.paper, a: win(lt, 0.2, 0.6) });
  }, { punch: 3.6 });
  fx('tape', at(L, 'plate'), { gain: 0.4 }); fx('riser', at(L, 'coincidence') - 0.8, { gain: 0.25, dur: 1.4 }); }

sc('We\'ll get there.', (ctx, t, lt) => {
  wood(ctx);
  // a filing drawer slides shut over the plate photo
  const sh = eio(win(lt, 0.15, 0.85));
  ctx.save(); ctx.translate(VW / 2, 600); inkStyle(ctx, 9); ctx.fillStyle = '#6E7468'; rr(ctx, -520, -340, 1040, 620, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#585E53'; rr(ctx, -470, -300 + (1 - sh) * -10, 940, 260, 10); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.translate(0, -60 - (1 - sh) * 360); ctx.fillStyle = '#F4EAD0'; rr(ctx, -300, -140, 600, 200, 6); ctx.fill(); ctx.stroke(); plateBig(ctx, 0, -40, 0.62); ctx.restore();
  ctx.fillStyle = '#7A8074'; rr(ctx, -500, -320 + sh * 0, 1000, 300 * sh, 12); ctx.fill(); if (sh > 0.05) ctx.stroke();
  ctx.fillStyle = C.gold; rr(ctx, -90, -190, 180, 50, 8); ctx.fill(); ctx.stroke(); txt(ctx, 'LATER', 0, -164, 34, { f: F.mono, c: C.ink });
  ctx.fillStyle = '#585E53'; rr(ctx, -470, 20, 940, 230, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.gold; rr(ctx, -90, 110, 180, 50, 8); ctx.fill(); ctx.stroke(); txt(ctx, '1871', 0, 136, 34, { f: F.mono, c: C.ink });
  ctx.restore();
});
fx('slap', at('We\'ll get there.') + 0.7, { gain: 0.5 });

// ===== CHAPTER 1 CARD =====
CHAP.push({ num: 'Chapter 1', title: 'A Very Awkward Family', years: '1871 – 1907', t: at('But first') });
sc('But first', (ctx, t, lt) => chapterCard(ctx, t, lt, 'Chapter 1', ['A Very', 'Awkward Family'], '1871 – 1907'), { nopush: true, cardEnd: true, id: 'card1' });

sc('To a palace full of mirrors.', (ctx, t, lt) => {
  mirrorHall(ctx, t);
  big(ctx, 'VERSAILLES', VW / 2, 900, 120, pop(t, at('To a palace full of mirrors.', 'palace')), { c: C.paper });
  for (let i = 0; i < 12; i++) { const ph = (t * 0.6 + i / 12) % 1, x = 140 + (i * 167) % 1700, y = 220 + (i * 97) % 420; ctx.fillStyle = `rgba(255,250,220,${Math.sin(ph * Math.PI)})`; ctx.save(); ctx.translate(x, y); ctx.rotate(ph * 2); ctx.fillRect(-3, -18, 6, 36); ctx.fillRect(-18, -3, 36, 6); ctx.restore(); }
});
fx('sparkle', at('To a palace full of mirrors.') + 0.3, { gain: 0.35 });

{ const L = 'It\'s 1871', a = at(L, 'crushed');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'euw14', { lon: 6.5, lat: 50.2, z: 60 }, () => ({ col: { ger14: C.slate, ah: hexmix(C.must, C.land, 0.5), rus: hexmix(C.green, C.land, 0.5) }, labels: ['fra14', [10.4, 52.3, 'PRUSSIA & ALLIES', 34]], cities: ['berlin', 'paris'] }), (cam) => {
      mapArrow(ctx, cam, [[13.0, 52.4], [8.5, 50.6], [2.6, 48.95]], win(t, a - 0.2, a + 0.9), C.slate, 36);
      if (t > a + 0.6) { const [x, y] = proj(cam, 2.35, 48.85); stamp(ctx, 'DEFEATED', x + 40, y - 120, pop(t, a + 0.7), { px: 60, col: C.red }); }
    });
    chip(ctx, '1870 – 1871', win(lt, 0, 0.3), { col: C.navy });
  });
  fx('thud', a, { gain: 0.5, f: 55 }); fx('stamp', a + 0.7, { gain: 0.4 }); }

{ const L = 'So the Prussian king', a = at('and declares himself', 'emperor'), b = at('Germany.');
  sc(L, (ctx, t, lt) => {
    mirrorHall(ctx, t);
    // officers raising helmets
    for (let i = 0; i < 5; i++) PW(ctx, 'gsol', 1180 + i * 150, 1000, 0.95, { dir: -1, armR: t > a ? 'cheer' : 'down', armL: t > a ? 'up' : 'down', mouth: t > a ? 'open' : 'flat', seed: i }, t + i * 0.3);
    const wx = lerp(-200, 640, eout(win(lt, 0, 3.2)));
    PW(ctx, 'kw1', wx, 1040, 1.55, { dir: 1, walk: lt < 3.2, mouth: 'smirk', armR: t > a ? 'up' : 'down' }, t);
    // crown drops onto his head
    if (t > a - 0.3) { const u = eout(win(t, a - 0.3, a + 0.3)); ctx.save(); ctx.translate(wx + 20, lerp(-100, 470, u)); ctx.scale(1.4, 1.4); inkStyle(ctx, 6); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(-58, -60); ctx.lineTo(-28, -34); ctx.lineTo(0, -72); ctx.lineTo(28, -34); ctx.lineTo(58, -60); ctx.lineTo(50, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    tag(ctx, 'KING OF PRUSSIA', wx, 1000);
    if (t > b - 0.1) { ctx.save(); ctx.globalAlpha = 0.85; rays(ctx, VW / 2, 300, 'rgba(224,174,56,0.25)', 18, t); ctx.restore(); big(ctx, 'GERMANY', VW / 2, 250, 190, pop(t, b - 0.1), { c: C.gold }); stamp(ctx, 'EST. 1871', 1500, 430, win(t, b + 0.3, b + 0.5), { px: 64, col: C.red, rot: 0.08 }); }
  }, { punch: 10.6 });
  fx('typebar', at(L) + 0.2, { gain: 0.15, minor: true }); fx('ding', a, { gain: 0.4 }); fx('impact', b, { gain: 0.55 }); fx('stamp', b + 0.35, { gain: 0.4 }); }

{ const L = 'In France\'s own house.', a = at('Rude.');
  sc(L, (ctx, t, lt) => {
    mirrorHall(ctx, t);
    // France presses its face to the window, fuming
    ctx.save(); ctx.beginPath(); ctx.moveTo(900, 760); ctx.lineTo(900, 260); ctx.arc(1000, 260, 100, Math.PI, 0); ctx.lineTo(1100, 760); ctx.closePath(); ctx.clip();
    PW(ctx, 'fra', 1000, 1080, 2.0, { mouth: t > a ? 'shout' : 'frown', brows: 'angry', armL: 'up', armR: 'up' }, t); ctx.restore();
    if (t > a - 0.1) stamp(ctx, 'RUDE.', 1450, 420, pop(t, a - 0.05), { px: 150, col: C.red, rot: -0.1 });
    big(ctx, 'HALL OF MIRRORS', 480, 900, 90, pop(t, at(L, 'mirrors')), { c: C.paper });
  });
  fx('stamp', at('Rude.'), { gain: 0.55 }); }

{ const L = 'Germany also took two French regions', a = at(L, 'alsace'), b = at(L, 'lorraine');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'alsace', null, () => ({ col: { ger14: C.slate }, over: [{ k: 'al', parent: 'ger14', col: C.blue, a: 1 - win(t, b + 0.3, b + 1.2) }, { k: 'al', parent: 'ger14', col: C.slate, hatch: C.blue, p: win(t, b + 0.3, b + 1.4), from: [7.4, 48.6], r: 4 }], labels: ['al', 'fra14', 'ger14'], cities: ['strasbourg', 'metz', 'paris'] }));
    big(ctx, 'ALSACE', 420, 200, 100, pop(t, a - 0.1), { c: C.paper }); big(ctx, '& LORRAINE', 520, 320, 90, pop(t, b - 0.1), { c: C.paper });
  });
  fx('roller', at(L, 'lorraine') + 0.3, { gain: 0.3 }); }

{ const L = 'And France never, ever forgot it.', a = at(L, 'forgot');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9A985', '#6f5a44', { fy: 840, stripes: true });
    // framed lost provinces with a black mourning ribbon
    ctx.save(); ctx.translate(1300, 400); ctx.rotate(0.03); inkStyle(ctx, 10); ctx.fillStyle = C.gold; rr(ctx, -260, -200, 520, 400, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.slate; rr(ctx, -220, -160, 440, 320, 6); ctx.fill(); ctx.stroke(); txt(ctx, 'ALSACE', 0, -40, 54, { f: F.slab, c: C.paper }); txt(ctx, 'LORRAINE', 0, 40, 54, { f: F.slab, c: C.paper });
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(-260, -200); ctx.lineTo(-170, -200); ctx.lineTo(260, 120); ctx.lineTo(260, 200); ctx.closePath(); ctx.fill(); ctx.restore();
    PW(ctx, 'fra', 560, 1060, 2.1, { dir: 1, mouth: 'frown', brows: 'angry', armL: 'hip', armR: 'hip', look: 1 }, t);
    bubble(ctx, 'I remember.', 820, 260, 640, 420, pop(t, a - 0.1), { px: 64 });
    chip(ctx, 'FOR 43 YEARS', win(t, a, a + 0.3), { col: C.ox });
  });
  fx('pop', at(L, 'forgot'), { gain: 0.4 }); }

{ const L = 'The man behind all this', a = at(L, 'bismarck'), b = at('the chancellor with the big moustache', 'plans');
  sc(L, (ctx, t, lt) => {
    mugshot(ctx, 'bis', 'OTTO VON BISMARCK', t, lt, { sub: 'CHANCELLOR · 1871–1890', p: { mouth: t > b ? 'smirk' : 'flat', brows: 'angry' } });
    if (t > at('the chancellor with the big moustache', 'moustache') - 0.1) { const m = at('the chancellor with the big moustache', 'moustache'); ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(VW / 2 + 30, 560, 230, 90, 0, 0, TAU * eout(win(t, m - 0.1, m + 0.4))); ctx.stroke(); ctx.restore(); txt(ctx, 'big moustache', 1420, 420, 56, { f: F.hand, c: C.red, a: win(t, m, m + 0.3) }); }
    if (t > b - 0.15) { ctx.save(); ctx.translate(380, 700); ctx.rotate(-0.08); const u = eout(win(t, b - 0.15, b + 0.4)); ctx.fillStyle = '#4E6D8B'; inkStyle(ctx, 6); rr(ctx, -200 * u, -140, 400 * u, 280, 6); ctx.fill(); ctx.stroke(); if (u > 0.9) { ctx.strokeStyle = C.white; ctx.lineWidth = 3; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-170, -100 + i * 50); ctx.lineTo(170, -100 + i * 50); ctx.stroke(); } txt(ctx, 'BIGGER PLANS', 0, 0, 44, { f: F.mono, c: C.white }); } ctx.restore(); }
  });
  fx('shutter', at(L, 'bismarck') - 0.1, { gain: 0.5 }); fx('stroke', at('the chancellor with the big moustache', 'moustache'), { gain: 0.3 }); fx('paper', at('the chancellor with the big moustache', 'plans'), { gain: 0.35 }); }

{ const L = 'Bismarck knew one thing.', a = at(L, 'revenge');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#CFC1A0', C.blue);
    PW(ctx, 'bis', 520, 1080, 2.2, { dir: 1, mouth: 'flat', brows: 'worry', look: 1, sweat: t > a }, t);
    PW(ctx, 'fra', 1420, 1080, 2.2, { dir: -1, mouth: t > a ? 'grit' : 'flat', brows: 'angry', armR: t > a ? 'up' : 'hip' }, t);
    bubble(ctx, 'REVENGE.', 1420, 220, 1400, 380, pop(t, a - 0.1), { px: 80, f: F.slab, fc: C.red, thought: true });
  });
  fx('thud', at(L, 'revenge'), { gain: 0.4, f: 50 }); }

{ const L = 'And Germany sat right in the middle', a = at(L, 'france'), b = at(L, 'russia');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'twofront', { lon: 15, lat: 50.5, z: 32 }, () => ({ col: { fra14: C.blue, rus: C.green, ger14: C.slate, ah: hexmix(C.must, C.land, 0.4), gbr: hexmix(C.khaki, C.land, 0.6) }, labels: ['ger14', 'fra14', 'rus'] }), (cam) => {
      const [gx, gy] = proj(cam, 10.4, 51); ctx.save(); ctx.globalAlpha = 0.25 + 0.15 * Math.sin(t * 5); dotsRadial(ctx, gx, gy, 260, C.red, 20, 0.5); ctx.restore();
      mapArrow(ctx, cam, [[-1, 47.5], [3, 49], [6.5, 50.3]], win(t, a, a + 0.8), C.blue, 34);
      mapArrow(ctx, cam, [[33, 53.5], [26, 53], [17.5, 52.2]], win(t, b, b + 0.8), C.green, 34);
    });
  });
  fx('whoosh', at(L, 'france'), { gain: 0.3 }); fx('whoosh', at(L, 'russia'), { gain: 0.3 }); }

{ const L = 'His nightmare was a war on two fronts.', a = at(L, 'two');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#2C3A50', '#4E6D8B', { a: 0.8 });
    // Bismarck in bed, a nightmare
    ctx.save(); inkStyle(ctx, 8); ctx.fillStyle = '#7a5a3c'; rr(ctx, 360, 640, 1200, 120, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#E8E0CC'; rr(ctx, 380, 560, 1160, 110, 30); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.white; rr(ctx, 400, 470, 300, 120, 40); ctx.fill(); ctx.stroke(); ctx.restore();
    PW(ctx, 'bis', 1060, 600, 1.3, { rot: -1.5, hat: 'none', hair: 'bald', hairCol: '#d9d2c4', mouth: 'wavy', eyes: 'shut', sweat: true, noShadow: true }, t);
    ctx.save(); ctx.fillStyle = '#E8E0CC'; inkStyle(ctx, 8); rr(ctx, 700, 520, 840, 150, 40); ctx.fill(); ctx.stroke(); ctx.restore();
    bubble(ctx, '', 1250, 260, 760, 500, pop(t, at(L) + 0.2), { thought: true, px: 120 });
    if (t > at(L) + 0.4) { ctx.save(); ctx.beginPath(); ctx.ellipse(1250, 260, 360, 150, 0, 0, TAU); ctx.clip(); arrow(ctx, 900, 260, 1150, 260, win(t, a - 0.2, a + 0.3), C.blue, 40); arrow(ctx, 1600, 260, 1350, 260, win(t, a, a + 0.5), C.green, 40); ctx.fillStyle = C.slate; ctx.beginPath(); ctx.arc(1250, 260, 60, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
    stamp(ctx, 'TWO FRONTS', 1500, 820, win(t, a + 0.4, a + 0.6), { px: 70, col: C.red });
  });
  fx('stamp', at(L, 'two') + 0.4, { gain: 0.4 }); }

{ const L = 'So Bismarck became a juggler.', a = at(L, 'juggler'), d1 = at('He signed a deal', 'deal', 0), d2 = at('He signed a deal', 'deal', 1), d3 = at('He signed a deal', 'secret');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.must);
    PW(ctx, 'bis', 960, 1120, 1.75, { mouth: 'smirk', armL: 'up', armR: 'up', waveL: true, waveR: true }, t);
    juggle(ctx, 960, 400, ['AUSTRIA', 'RUSSIA', 'ITALY'], t, { h: 300 });
    big(ctx, 'THE JUGGLER', 960, 980, 90, pop(t, a), { c: C.paper });
  });
  sc('He signed a deal', (ctx, t, lt) => {
    wood(ctx);
    doc14(ctx, 400, 560, ['DUAL ALLIANCE', '1879'], pop(t, d1 - 0.1), { rot: -0.08, seal: C.must, sign: true });
    doc14(ctx, 960, 540, ['3 EMPERORS', 'LEAGUE 1881'], pop(t, d2 - 0.1), { rot: 0.05, seal: C.green, sign: true });
    doc14(ctx, 1520, 560, ['REINSURANCE', 'TREATY 1887'], pop(t, d3 - 0.1), { rot: -0.03, seal: C.slate, sign: true });
    stamp(ctx, 'SECRET', 1520, 480, win(t, d3 + 0.4, d3 + 0.6), { px: 80, col: C.red });
  });
  fx('slap', d1, { gain: 0.45 }); fx('slap', d2, { gain: 0.45 }); fx('slap', d3, { gain: 0.45 }); fx('stamp', d3 + 0.45, { gain: 0.4 }); }

{ const L = 'Keep France alone.', a = at(L, 'france'), b = at(L, 'russia'), c = at(L, 'everybody');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'euw14', 'eu14', () => ({ col: Object.assign({}, Object.fromEntries(Object.keys(COL14).map((k) => [k, hexmix(COL14[k], C.land, 0.6)])), { fra14: C.blue, ger14: C.slate, rus: t > b ? C.green : hexmix(C.green, C.land, 0.6) }), labels: ['fra14', 'ger14', 'rus'] }), (cam) => {
      const [fx_, fy] = proj(cam, 2.4, 46.9); ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 8; ctx.setLineDash([20, 14]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.arc(fx_, fy, 150 * cam.z / 42, 0, TAU * eout(win(t, a, a + 0.6))); ctx.stroke(); ctx.restore();
      if (t > b) { const [gx, gy] = proj(cam, 10.4, 51.3), [rx, ry] = proj(cam, 32, 55.5); ctx.save(); ctx.strokeStyle = C.gold; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(lerp(gx, rx, eout(win(t, b, b + 0.6))), lerp(gy, ry, eout(win(t, b, b + 0.6)))); ctx.stroke(); ctx.restore(); }
    });
    if (t > c - 0.1) big(ctx, '?!?', VW - 300, 200, 130, pop(t, c - 0.1), { c: C.gold });
  });
  fx('stroke', a, { gain: 0.3 }); fx('pop', b, { gain: 0.3 }); fx('pop', c, { gain: 0.3 }); }

{ const L = 'And for almost twenty years, it worked.', a = at(L, 'twenty'), b = at(L, 'worked');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.green);
    const yr = Math.round(lerp(1871, 1890, eio(win(t, a - 0.2, b + 0.2))));
    big(ctx, String(yr), VW / 2, 470, 300, 1, { nopop: true, c: C.paper });
    tick(ctx, VW / 2 + 560, 470, 120, win(t, b, b + 0.4), C.green);
    txt(ctx, 'PEACE IN EUROPE, MOSTLY', VW / 2, 760, 60, { f: F.mono, c: C.ink, a: win(lt, 0.3, 0.7) });
  });
  fx('count', a, { gain: 0.3, dur: 1.2, minor: true }); fx('ding', b, { gain: 0.35 }); }

{ const L = 'Then a new emperor showed up.', a = at(L, 'emperor');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9A985', '#6f5a44', { fy: 860, panel: '#8a7656' });
    // double doors burst open
    const o = eout(win(t, a - 0.3, a + 0.2)); inkStyle(ctx, 9); ctx.fillStyle = '#2b2622'; ctx.fillRect(760, 220, 400, 640);
    PW(ctx, 'wil', 960, 860, 1.6, { mouth: 'grin', brows: 'up', armL: 'hip', armR: 'cheer' }, t);
    ctx.fillStyle = '#7a5a3c'; ctx.save(); ctx.translate(760, 220); ctx.scale(1 - o * 0.85, 1); ctx.fillRect(0, 0, 200, 640); ctx.strokeRect(0, 0, 200, 640); ctx.restore(); ctx.save(); ctx.translate(1160, 220); ctx.scale(-(1 - o * 0.85), 1); ctx.fillRect(0, 0, 200, 640); ctx.strokeRect(0, 0, 200, 640); ctx.restore();
    ctx.strokeRect(760, 220, 400, 640);
  }, { punch: 0.9 });
  fx('slap', at(L, 'emperor') - 0.2, { gain: 0.5 }); }

{ const L = 'In 1888, Wilhelm the Second', a = at('He was twenty-nine', 'uniforms'), b = at('He was twenty-nine', 'seriously');
  sc(L, (ctx, t, lt) => mugshot(ctx, 'wil', 'KAISER WILHELM II', t, lt, { sub: 'GERMAN EMPEROR FROM 1888', p: { mouth: 'smirk', brows: 'up' } }));
  sc('He was twenty-nine', (ctx, t, lt) => {
    room(ctx, '#C9B994', '#6f5a44', { fy: 880, stripes: true });
    // a wardrobe of uniforms; the costume changes every 0.7 s after 'uniforms'
    const outfits = [['#6E7468', 'pickel'], ['#F1EBDD', 'pickel'], ['#2C3A50', 'cap'], ['#8E4B3A', 'plume'], ['#E6E0D0', 'kepi'], ['#4E6D8B', 'cap']];
    const k = t > a ? Math.floor((t - a) / 0.7) % outfits.length : 0;
    // mirror
    inkStyle(ctx, 10); ctx.fillStyle = C.gold; rr(ctx, 1150, 150, 520, 760, 20); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#BFD0D2'; rr(ctx, 1190, 190, 440, 680, 12); ctx.fill(); ctx.stroke();
    ctx.save(); rr(ctx, 1190, 190, 440, 680, 12); ctx.clip(); PW(ctx, 'wil', 1410, 1130, 1.9, { dir: -1, outfit: outfits[k][0], hat: outfits[k][1], mouth: 'grin' }, t); ctx.restore();
    PW(ctx, 'wil', 680, 1100, 2.1, { dir: 1, outfit: outfits[k][0], hat: outfits[k][1], mouth: t > b ? 'frown' : 'grin', brows: t > b ? 'angry' : 'up', armR: 'hip' }, t);
    txt(ctx, 'AGE 29', 300, 200, 80, { f: F.slab, c: C.ink, a: win(lt, 0.2, 0.5) });
    if (t > b - 0.1) stamp(ctx, 'VERY SERIOUS', 680, 220, pop(t, b - 0.1), { px: 64, col: C.navy });
  });
  fx('shutter', at(L) - 0.05, { gain: 0.5 }); for (let i = 0; i < 6; i++) fx('pop', a + i * 0.7, { gain: 0.25, minor: true }); fx('stamp', b, { gain: 0.4 }); }

{ const L = 'And Wilhelm did not want an old man', a = at(L, 'old');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9A985', '#6f5a44', { fy: 860, panel: '#8a7656' });
    PW(ctx, 'bis', 520, 1060, 1.9, { dir: 1, talk: true, armR: 'point', brows: 'up' }, t);
    PW(ctx, 'wil', 1380, 1060, 1.9, { dir: -1, mouth: 'frown', brows: 'angry', armL: 2.6, armR: 2.6, eyes: 'shut' }, t);
    bubble(ctx, 'Now, young man...', 620, 250, 560, 470, pop(t, at(L) + 0.2), { px: 58 });
    bubble(ctx, 'LA LA LA', 1420, 250, 1380, 470, pop(t, a), { px: 64, f: F.slab });
  });
  fx('pop', at(L, 'old'), { gain: 0.35 }); }

{ const L = 'So in 1890, he fired Bismarck.', a = at(L, 'fired');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D8CDB0', C.navy);
    exhibit(ctx, 960, 540, 900, 700, null, 1, (c2, w, h) => { c2.fillStyle = '#F4EAD0'; c2.fillRect(-w / 2, -h / 2, w, h); PW(c2, 'bis', -150, 420, 1.2, { mouth: t > a ? 'o' : 'flat', brows: 'worry' }, t); txt(c2, 'OTTO VON', 230, -120, 50, { f: F.mono, c: C.ink }); txt(c2, 'BISMARCK', 230, -60, 60, { f: F.slab, c: C.ink }); txt(c2, 'JOB: CHANCELLOR', 230, 20, 36, { f: F.mono, c: C.ink }); }, {});
    stamp(ctx, 'FIRED', 1100, 640, pop(t, a), { px: 170, col: C.red, rot: -0.15 });
    chip(ctx, '1890', win(lt, 0, 0.3), { col: C.ox });
  }, { punch: 1.2 });
  fx('stamp', at(L, 'fired'), { gain: 0.6 }); }

{ const L = 'The juggler was gone.', a = at(L, 'balls');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.must);
    // empty spot where Bismarck stood; the balls fall and bounce
    juggle(ctx, 960, 470, ['AUSTRIA', 'RUSSIA', 'ITALY'], t, { h: 300, drop: a - 0.2, floor: 960 });
    ctx.fillStyle = 'rgba(36,31,28,0.18)'; ctx.beginPath(); ctx.ellipse(960, 1000, 300, 30, 0, 0, TAU); ctx.fill();
    txt(ctx, 'BISMARCK WAS HERE', 960, 1030, 40, { f: F.mono, c: C.ink, a: 0.7 });
  });
  for (let i = 0; i < 3; i++) fx('jump', at(L, 'balls') + 0.5 + i * 0.25, { gain: 0.25 }); }

{ const L = 'That same year, Germany let its deal', a = at(L, 'out');
  sc(L, (ctx, t, lt) => {
    wood(ctx);
    doc14(ctx, 960, 540, ['REINSURANCE', 'TREATY'], 1, { s: 1.3, rot: -0.03, seal: C.slate });
    // hourglass running out
    ctx.save(); ctx.translate(420, 560); inkStyle(ctx, 8); const u = win(lt, 0, 3); ctx.fillStyle = '#E8E0CC'; ctx.beginPath(); ctx.moveTo(-90, -160); ctx.lineTo(90, -160); ctx.lineTo(10, 0); ctx.lineTo(90, 160); ctx.lineTo(-90, 160); ctx.lineTo(-10, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#C9A04A'; ctx.beginPath(); ctx.moveTo(-90 * (1 - u), -160 + 160 * u); ctx.lineTo(90 * (1 - u), -160 + 160 * u); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(-90, 160); ctx.lineTo(90, 160); ctx.lineTo(90 - 80 * u, 160 - 140 * u); ctx.lineTo(-90 + 80 * u, 160 - 140 * u); ctx.closePath(); ctx.fill(); ctx.restore();
    stamp(ctx, 'EXPIRED', 1000, 600, pop(t, a), { px: 110, col: C.red });
  });
  fx('stamp', at(L, 'out'), { gain: 0.5 }); }

{ const L = 'Russia, now lonely', a = at('And it found one.', 'france');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#BFC3B4', C.navy);
    // park bench, rain cloud
    inkStyle(ctx, 8); ctx.fillStyle = '#7a5a3c'; rr(ctx, 560, 760, 560, 40, 8); ctx.fill(); ctx.stroke(); rr(ctx, 560, 640, 560, 34, 8); ctx.fill(); ctx.stroke(); for (const x of [600, 1080]) { ctx.fillRect(x - 10, 800, 20, 160); ctx.strokeRect(x - 10, 800, 20, 160); }
    PW(ctx, 'rus', 760, 1000, 1.6, { mouth: 'frown', brows: 'worry', armL: 'low', armR: 'low' }, t);
    ctx.fillStyle = '#8a8c88'; ctx.beginPath(); ctx.ellipse(760, 180, 200, 70, 0, 0, TAU); ctx.ellipse(660, 200, 120, 60, 0, 0, TAU); ctx.ellipse(880, 200, 120, 60, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#5e7a96'; ctx.lineWidth = 5; for (let i = 0; i < 16; i++) { const x = 600 + (i * 23) % 320, y = 260 + ((t * 400 + i * 47) % 300); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 26); ctx.stroke(); }
    tag(ctx, 'RUSSIA', 760, 1040);
  });
  sc('And it found one.', (ctx, t, lt) => {
    printBg(ctx, '#E9D6B0', C.ox);
    const u = eout(win(lt, 0, 0.6));
    PW(ctx, 'rus', lerp(600, 760, u), 1050, 1.8, { dir: 1, mouth: 'grin', armR: 'fwd' }, t);
    PW(ctx, 'fra', lerp(1320, 1160, u), 1050, 1.8, { dir: -1, mouth: 'grin', armR: 'fwd' }, t);
    for (let i = 0; i < 6; i++) { const ph = (t * 0.5 + i / 6) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.translate(960 + Math.sin(i * 2 + t) * 120, 520 - ph * 300); ctx.scale(1.4, 1.4); ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(0, 10); ctx.bezierCurveTo(-30, -15, -15, -35, 0, -20); ctx.bezierCurveTo(15, -35, 30, -15, 0, 10); ctx.fill(); ctx.restore(); }
    stamp(ctx, 'ALLIANCE 1894', 960, 200, win(t, a + 0.2, a + 0.45), { px: 80, col: C.red });
  });
  fx('pop', at('And it found one.', 'france'), { gain: 0.4 }); fx('stamp', a + 0.25, { gain: 0.4 }); }

{ const L = 'Bismarck\'s nightmare had come true.', a = at(L, 'both');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 15, lat: 50.5, z: 32 }, { lon: 12, lat: 50.5, z: 36 }, () => ({ col: { fra14: C.blue, rus: C.blue, ger14: C.slate, ah: hexmix(C.must, C.land, 0.4) }, labels: ['ger14', 'fra14', 'rus'] }), (cam) => {
      mapArrow(ctx, cam, [[-1, 47.5], [3, 49], [6.5, 50.3]], win(t, at(L), at(L) + 0.8), C.blue, 36);
      mapArrow(ctx, cam, [[33, 53.5], [26, 53], [17.5, 52.2]], win(t, at(L) + 0.3, at(L) + 1.1), C.blue, 36);
    });
    stamp(ctx, 'NIGHTMARE', VW / 2, 200, win(t, a, a + 0.25), { px: 100, col: C.red });
  }, { punch: 4.5 });
  fx('thud', at(L) + 0.2, { gain: 0.4, f: 50 }); fx('stamp', a, { gain: 0.45 }); }

{ const L = 'Now here\'s the strange part.', L2 = 'The man who ruled Russia', a = at(L2, 'nicholas'), b = at('and the man who would soon rule Britain', 'george'), c = at('were cousins.', 'cousins'), d = at('And Kaiser Wilhelm was related', 'both');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D8CDB0', C.must);
    // a magnifying glass slides over the folder
    ctx.save(); ctx.translate(lerp(400, 1100, eio(win(lt, 0, 1.6))), 560); inkStyle(ctx, 14); ctx.fillStyle = 'rgba(200,220,225,0.5)'; ctx.beginPath(); ctx.arc(0, 0, 220, 0, TAU); ctx.fill(); ctx.stroke(); ctx.lineWidth = 40; ctx.beginPath(); ctx.moveTo(150, 160); ctx.lineTo(340, 360); ctx.stroke(); txt(ctx, 'COUSINS?', 0, 0, 64, { f: F.slab, c: C.ink }); ctx.restore();
  });
  sc(L2, (ctx, t, lt) => {
    room(ctx, '#8E2F2A', '#4a2a22', { fy: 920 }); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.ink, 22, 0.25, 0.79); ctx.globalAlpha = 0.5; ctx.fillRect(0, 0, VW, 920); ctx.restore();
    portrait(ctx, 'nic', 420, 440, 1.05, t, { name: 'TSAR NICHOLAS II', p: {} });
    if (t > b - 0.3) portrait(ctx, 'geo', 1500, 440, 1.05, t + 1, { name: 'KING GEORGE V' });
    if (t > d - 0.3) portrait(ctx, 'wil', 960, 400, 0.9, t + 2, { name: 'KAISER WILHELM II' });
    if (t > c - 0.1) { ctx.save(); ctx.strokeStyle = C.gold; ctx.lineWidth = 12; ctx.setLineDash([24, 16]); ctx.beginPath(); ctx.moveTo(620, 300); ctx.quadraticCurveTo(960, 80 - 60 * eout(win(t, c - 0.1, c + 0.5)), 1300, 300); ctx.stroke(); ctx.restore(); big(ctx, 'COUSINS', 960, 140, 110, pop(t, c - 0.1), { c: C.gold }); }
    if (t > d) { ctx.save(); ctx.strokeStyle = C.paper; ctx.lineWidth = 8; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(780, 520); ctx.lineTo(620, 560); ctx.moveTo(1140, 520); ctx.lineTo(1300, 560); ctx.stroke(); ctx.restore(); }
  });
  fx('shutter', a - 0.1, { gain: 0.35 }); fx('shutter', b - 0.25, { gain: 0.35 }); fx('ding', c, { gain: 0.4 }); fx('shutter', d - 0.25, { gain: 0.35 }); }

{ const L = 'Wilhelm and George were both grandsons', a = at(L, 'victoria');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.navy);
    PW(ctx, 'vic', 960, 640, 1.25, { mouth: 'flat', brows: 'worry' }, t);
    nameplate(ctx, 'QUEEN VICTORIA', 960, 690, 40);
    ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 8; const u = eout(win(t, a, a + 0.8)); ctx.beginPath(); ctx.moveTo(960, 740); ctx.lineTo(960, 790); ctx.lineTo(lerp(960, 520, u), 790); ctx.lineTo(lerp(960, 520, u), 820); ctx.moveTo(960, 790); ctx.lineTo(lerp(960, 1400, u), 790); ctx.lineTo(lerp(960, 1400, u), 820); ctx.stroke(); ctx.restore();
    if (u > 0.6) { PW(ctx, 'wil', 520, 1240, 1.15, { mouth: 'grin' }, t); PW(ctx, 'geo', 1400, 1240, 1.15, { mouth: 'smile' }, t + 1); nameplate(ctx, 'WILHELM', 520, 1020, 34); nameplate(ctx, 'GEORGE', 1400, 1020, 34); }
    txt(ctx, '"THE GRANDMOTHER OF EUROPE"', 960, 110, 50, { f: F.mono, c: C.ink, a: win(lt, 0.3, 0.7) });
  });
  fx('stroke', at(L, 'victoria'), { gain: 0.3 }); }

{ const L = 'They wrote each other letters.', a = at(L, 'letters'), b = at(L, 'weddings');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.blue);
    PW(ctx, 'wil', 380, 1060, 1.8, { dir: 1, mouth: 'grin', armR: 'fwd' }, t); PW(ctx, 'geo', 1540, 1060, 1.8, { dir: -1, mouth: 'smile', armR: 'fwd' }, t + 1);
    for (let i = 0; i < 4; i++) { const ph = ((t - a) * 0.8 + i / 4) % 1; if (t < a) break; const dirn = i % 2 ? -1 : 1, x = dirn > 0 ? lerp(560, 1360, ph) : lerp(1360, 560, ph), y = 420 - Math.sin(ph * Math.PI) * 180; envelope(ctx, x, y, 0.9, Math.sin(ph * 6) * 0.3); }
    if (t > b - 0.1) { ctx.save(); ctx.translate(960, 230); ctx.rotate(Math.sin(t * 8) * 0.15); inkStyle(ctx, 7); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-60, 60); ctx.quadraticCurveTo(-60, -60, 0, -70); ctx.quadraticCurveTo(60, -60, 60, 60); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); txt(ctx, 'WEDDINGS', 960, 380, 56, { f: F.slab, c: C.ink, a: win(t, b, b + 0.3) }); }
  });
  fx('paper', a, { gain: 0.3 }); fx('bell', b, { gain: 0.35 }); }

{ const L = 'Wilhelm and Nicholas signed their telegrams', a = at(L, 'willy'), b = at(L, 'nicky');
  sc(L, (ctx, t, lt) => {
    wood(ctx);
    telegram(ctx, 560, 520, ['DEAR NICKY,', 'YOUR LOVING', 'WILLY'], 1, { rot: -0.06, type: Math.floor((lt) * 16) });
    telegram(ctx, 1360, 560, ['DEAR WILLY,', 'YOURS,', 'NICKY'], pop(t, b - 0.4), { rot: 0.05, type: Math.floor((t - b + 0.4) * 16) });
  });
  fx('typing', at(L), { gain: 0.2, dur: 2.5, minor: true }); }

{ const L = 'Europe was basically one big family.', a = at(L, 'argument');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9A985', '#6f5a44', { fy: 900 });
    ctx.save(); ctx.translate(960, 470); ctx.rotate(-0.02 + (t > a ? Math.sin(t * 30) * 0.01 * (1 - win(t, a, a + 0.5)) : 0)); inkStyle(ctx, 12); ctx.fillStyle = C.gold; rr(ctx, -640, -330, 1280, 660, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#CDBF9E'; rr(ctx, -590, -280, 1180, 560, 6); ctx.fill(); ctx.stroke();
    ctx.save(); rr(ctx, -590, -280, 1180, 560, 6); ctx.clip(); const who = ['nic', 'vic', 'wil', 'geo', 'fj']; who.forEach((w, i) => PW(ctx, w, -440 + i * 220, 400, 0.95, { mouth: t > a ? 'frown' : 'smile', brows: t > a ? 'angry' : null, dir: i < 2 ? 1 : -1 }, t + i)); ctx.restore();
    if (t > a) { ctx.strokeStyle = C.ink; ctx.lineWidth = 6; const u = eout(win(t, a, a + 0.35)); ctx.beginPath(); const pts = [[-600, -180], [-300, -60], [-120, -140], [80, 40], [260, -40], [600, 160]]; for (let i = 0; i < pts.length; i++) { const p = pts[i]; if (i / (pts.length - 1) > u) break; i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); }
    ctx.restore();
    txt(ctx, 'THE FAMILY, 1894', 960, 870, 46, { f: F.mono, c: C.paper });
  }, { punch: 5.3 });
  fx('glitch', at(L, 'argument'), { gain: 0.35 }); }

{ const L = 'Because Wilhelm wanted what his British cousins had.', a = at('An empire.', 'empire'), b = at('An empire.', 'colonies'), c = at('An empire.', 'navy');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#BFC3B4', C.blue);
    PW(ctx, 'geo', 1360, 1060, 1.9, { dir: -1, mouth: 'smile', armR: 'fwd' }, t);
    dreadnought(ctx, 1500, 700, 0.45, { col: C.khaki, col2: '#C8B48A' });
    // Wilhelm peeks from behind a curtain
    PW(ctx, 'wil', 420, 1060, 1.9, { dir: 1, mouth: 'frown', brows: 'angry', look: 1 }, t);
    ctx.fillStyle = C.ox; inkStyle(ctx, 8); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(330, 0); ctx.quadraticCurveTo(300, 540, 360, 1080); ctx.lineTo(0, 1080); ctx.closePath(); ctx.fill(); ctx.stroke();
    bubble(ctx, 'I want one.', 640, 260, 480, 420, pop(t, at(L, 'wanted')), { px: 60, thought: true });
  });
  sc('An empire.', (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.must);
    exhibit(ctx, 360, 520, 460, 520, 1, pop(t, a - 0.15), (c2) => { c2.fillStyle = '#C4CBC0'; c2.fillRect(-300, -300, 600, 600); c2.fillStyle = C.land; c2.beginPath(); c2.arc(0, -30, 150, 0, TAU); c2.fill(); inkStyle(c2, 6); c2.stroke(); c2.fillStyle = C.khaki; c2.beginPath(); c2.ellipse(-40, -60, 60, 40, 0.4, 0, TAU); c2.fill(); c2.stroke(); c2.beginPath(); c2.ellipse(60, 40, 40, 60, 0.2, 0, TAU); c2.fill(); c2.stroke(); }, { label: 'AN EMPIRE' });
    exhibit(ctx, 960, 500, 460, 520, 2, pop(t, b - 0.15), (c2) => { c2.fillStyle = '#E9E0C6'; c2.fillRect(-300, -300, 600, 600); for (let i = 0; i < 5; i++) { const x = -150 + i * 75, y = -100 + Math.sin(i * 2) * 60; c2.fillStyle = C.red; c2.beginPath(); c2.arc(x, y, 18, 0, TAU); c2.fill(); inkStyle(c2, 5); c2.stroke(); c2.beginPath(); c2.moveTo(x, y + 18); c2.lineTo(x, y + 80); c2.stroke(); } }, { label: 'COLONIES' });
    exhibit(ctx, 1560, 520, 460, 520, 3, pop(t, c - 0.15), (c2) => { c2.fillStyle = '#C4CBC0'; c2.fillRect(-300, -300, 600, 600); dreadnought(c2, 0, -20, 0.42, {}); }, { label: 'A NAVY!' });
  });
  for (const w of [a, b, c]) fx('slap', w - 0.1, { gain: 0.4 }); }

{ const L = 'So Germany started building battleships.', L2 = 'Britain, an island';
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#BFC3B4', C.slate);
    // shipyard: crane + hull growing
    inkStyle(ctx, 8); ctx.fillStyle = '#7F8C88'; ctx.fillRect(0, 820, VW, 260);
    const g = eout(win(lt, 0, 2.4)); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 400 + g * 1300, VH); ctx.clip(); dreadnought(ctx, 960, 800, 1.2, {}); ctx.restore();
    ctx.strokeStyle = C.ink; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(240, 820); ctx.lineTo(240, 150); ctx.lineTo(900 + Math.sin(t * 0.8) * 60, 150); ctx.stroke(); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(900 + Math.sin(t * 0.8) * 60, 150); ctx.lineTo(900 + Math.sin(t * 0.8) * 60, 420); ctx.stroke(); ctx.fillStyle = '#5E6356'; ctx.fillRect(860 + Math.sin(t * 0.8) * 60, 420, 80, 50);
    for (let i = 0; i < 8; i++) { const ph = (t * 2 + i / 8) % 1; ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(400 + g * 1300 + Math.cos(i) * ph * 80, 700 - ph * 90 + Math.sin(i) * 30, 5, 0, TAU); ctx.fill(); }
    tag(ctx, 'GERMAN SHIPYARD', 960, 980);
  });
  sc(L2, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.ox);
    PW(ctx, 'bri', 960, 1080, 2.3, { mouth: 'shout', brows: 'worry', eyes: 'wide', armL: 'up', armR: 'up', sweat: true }, t);
    big(ctx, 'PANIC!', 960, 200, 160, pop(t, at(L2, 'panicked')), { c: C.paper });
  });
  fx('press', at(L) + 0.3, { gain: 0.3, minor: true }); fx('buzz', at(L2, 'panicked'), { gain: 0.3 }); }

{ const L = 'In 1906, Britain launched a monster', a = at(L, 'dreadnought'), b = at('a battleship so powerful', 'old');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#B9C4BE', bot: '#E2D8C0', cy: 110 }); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.navy, 24, 0.18, 0.79); ctx.globalAlpha = 0.6; ctx.fillRect(0, 0, VW, 700); ctx.restore();
    sea(ctx, 720, t);
    dreadnought(ctx, lerp(1300, 900, eio(win(lt, 0, 6))), 760, 1.45, { col: '#7A7E72', col2: '#A4A796' });
    if (t > b - 0.3) { dreadnought(ctx, 1650, 820, 0.45, { col: '#9a9282', col2: '#b9b09c' }); stamp(ctx, 'OBSOLETE', 1650, 690, pop(t, b), { px: 54, col: C.red }); }
    big(ctx, 'HMS DREADNOUGHT', 960, 170, 110, pop(t, a), { c: C.paper }); chip(ctx, '1906', win(lt, 0, 0.3), { col: C.navy });
  }, { punch: 2.6 });
  fx('impact', at(L, 'dreadnought'), { gain: 0.45 }); fx('stamp', b, { gain: 0.4 }); }

{ const L = 'So Germany built dreadnoughts too.', L3 = 'Build one.', a = at(L3, 'one'), b = at(L3, 'two'), c = at(L3, 'ten');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.navy);
    const lt2 = t - at(L);
    const nG = t < at(L, 'britain') ? 1 : t < a ? 2 : t < b ? 3 : t < c ? 5 : 10, nB = t < at(L, 'britain') ? 1 : t < a ? 3 : t < b ? 4 : t < c ? 6 : 11;
    txt(ctx, 'GERMANY', 480, 150, 70, { f: F.slab, c: C.slate }); txt(ctx, 'BRITAIN', 1440, 150, 70, { f: F.slab, c: C.khaki });
    for (let i = 0; i < nG; i++) dreadnought(ctx, 230 + (i % 3) * 250, 330 + Math.floor(i / 3) * 170, 0.28, { col: C.slate });
    for (let i = 0; i < nB; i++) dreadnought(ctx, 1190 + (i % 3) * 250, 330 + Math.floor(i / 3) * 170, 0.28, { col: C.khaki, col2: '#C8B48A' });
    ctx.fillStyle = C.ink; ctx.fillRect(955, 120, 10, 900);
    if (t > a - 0.1) big(ctx, t > c ? 'BUILD TEN.' : t > b ? 'BUILD TWO.' : 'BUILD ONE.', 960, 980, 100, 1, { c: C.gold });
  });
  sc('An arms race, out at sea.', (ctx, t, lt) => {
    sky(ctx, t, { top: '#9FAAB0', bot: '#D8D2BE', cy: 110 }); sea(ctx, 700, t);
    for (let i = 0; i < 4; i++) dreadnought(ctx, ((i * 520 + t * 90) % 2400) - 300, 740 + (i % 2) * 120, 0.55, { col: i % 2 ? C.slate : C.khaki, col2: i % 2 ? '#8A9080' : '#C8B48A' });
    for (let i = 0; i < 4; i++) dreadnought(ctx, VW - (((i * 520 + t * 70) % 2400) - 300), 700 + (i % 2) * 140, 0.45, { col: i % 2 ? C.khaki : C.slate, dir: -1 });
    big(ctx, 'ARMS RACE', 960, 200, 140, pop(t, at('An arms race', 'race')), { c: C.paper });
  });
  for (const w of [a, b, c]) fx('slap', w, { gain: 0.4 }); fx('riser', at('An arms race'), { gain: 0.3, dur: 1.6 }); }

{ const L = 'And Britain, which had stayed out', L2 = 'First France, in 1904.', a = at(L2, 'france'), b = at(L2, 'russia');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.khaki);
    // Britain alone on an island, then waves
    ctx.fillStyle = '#7F8C88'; ctx.fillRect(0, 760, VW, 320); ctx.fillStyle = '#C8B48A'; inkStyle(ctx, 8); ctx.beginPath(); ctx.ellipse(960, 800, 420, 80, 0, 0, TAU); ctx.fill(); ctx.stroke();
    PW(ctx, 'bri', 960, 820, 1.7, { mouth: lt > 2 ? 'grin' : 'flat', armR: lt > 2.5 ? 'wave' : 'hip', waveR: lt > 2.5 }, t);
    txt(ctx, '"SPLENDID ISOLATION"', 960, 160, 64, { f: F.slab, c: C.ink, a: win(lt, 0.2, 0.6) });
    if (lt > 2.5) cross(ctx, 960, 160, 180, win(lt, 3.2, 3.6));
  });
  sc(L2, (ctx, t, lt) => {
    printBg(ctx, '#E9D6B0', C.blue);
    PW(ctx, 'bri', 960, 1060, 1.8, { mouth: 'grin', armL: 'fwd', armR: 'fwd' }, t);
    if (t > a - 0.2) PW(ctx, 'fra', lerp(200, 520, eout(win(t, a - 0.2, a + 0.4))), 1060, 1.8, { dir: 1, mouth: 'grin', armR: 'fwd' }, t);
    if (t > b - 0.2) PW(ctx, 'rus', lerp(1720, 1400, eout(win(t, b - 0.2, b + 0.4))), 1060, 1.8, { dir: -1, mouth: 'grin', armR: 'fwd' }, t);
    stamp(ctx, 'FRANCE 1904', 520, 230, win(t, a + 0.3, a + 0.5), { px: 64, col: C.blue }); stamp(ctx, 'RUSSIA 1907', 1400, 230, win(t, b + 0.3, b + 0.5), { px: 64, col: C.green });
  });
  fx('stamp', a + 0.35, { gain: 0.4 }); fx('stamp', b + 0.35, { gain: 0.4 }); }

{ const L = 'So now Europe had two teams.', a = at('On one side, Germany', 'germany'), b = at('On the other side', 'france');
  sc(L, (ctx, t, lt, s) => {
    const tA = t > a - 0.1, tB = t > b - 0.1;
    mapShot(ctx, t, lt, s, 'eu14', { lon: 14, lat: 49.5, z: 34 }, () => ({ col: Object.assign(Object.fromEntries(Object.keys(COL14).map((k) => [k, hexmix(COL14[k], C.land, 0.7)])), tA ? { ger14: C.slate, ah: C.must } : {}, tB ? { fra14: C.blue, rus: C.green, gbr: C.khaki, eire: C.khaki, nire: C.khaki } : {}), over: tA ? [{ k: 'ita', col: C.must, hatch: C.ink, a: 0.5 }] : [], labels: ['ger14', 'ah', 'rus', 'fra14', 'gbr', 'ita'] }));
    if (tA) { chip(ctx, 'TRIPLE ALLIANCE', win(t, a, a + 0.3), { col: C.slate, x: 60, y: 900 }); }
    if (tB) { chip(ctx, 'TRIPLE ENTENTE', win(t, b, b + 0.3), { col: C.blue, x: 1260, y: 900 }); }
    big(ctx, 'TWO TEAMS', VW / 2, 130, 110, pop(t, at(L, 'teams')), { c: C.paper });
  });
  fx('thud', a, { gain: 0.4, f: 60 }); fx('thud', b, { gain: 0.4, f: 70 }); }

{ const L = 'Every country said its alliances', L2 = 'But they also meant', a = at(L2, 'pull');
  const doms = [['SERBIA', C.ox], ['AUSTRIA', C.must], ['RUSSIA', C.green], ['GERMANY', C.slate], ['FRANCE', C.blue], ['BELGIUM', '#B8956A'], ['BRITAIN', C.khaki]];
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.navy);
    doms.forEach(([n, c], i) => domino(ctx, 260 + i * 235, 900, 1.15, n, c, Math.sin(t * 1.3 + i) * 0.015));
    txt(ctx, 'FOR PEACE!', 960, 200, 90, { f: F.slab, c: C.ink, a: win(lt, 0.3, 0.6) });
    for (let i = 0; i < 3; i++) { const ph = (t * 0.25 + i / 3) % 1; ctx.save(); ctx.translate(-100 + ph * (VW + 200), 300 + Math.sin(t * 2 + i) * 40); ctx.fillStyle = C.white; inkStyle(ctx, 5); ctx.beginPath(); ctx.ellipse(0, 0, 40, 22, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-10, -6); ctx.lineTo(-40, -40 + Math.sin(t * 12 + i) * 20); ctx.lineTo(16, -10); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
  });
  sc(L2, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.ox);
    doms.forEach(([n, c], i) => { const wob = t > a ? Math.sin(t * 14 + i) * 0.06 * (i === 0 ? 3 : 1) : 0; domino(ctx, 260 + i * 235, 900, 1.15, n, c, wob + (i === 0 ? -0.12 * win(t, a, a + 0.6) : 0)); });
    if (t > a) { ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(150, 520); ctx.lineTo(1800, 520); ctx.stroke(); ctx.restore(); txt(ctx, 'ONE PUSH = ALL FALL', 960, 380, 70, { f: F.slab, c: C.red, a: win(t, a, a + 0.4) }); }
  });
  fx('tock', a, { gain: 0.4 }); fx('tock', a + 0.3, { gain: 0.3 }); }

{ const L = 'Europe had become a powder keg.', a = at(L, 'keg'), b = at('All it needed was a spark.', 'spark'), c = at('And the spark was waiting', 'balkans');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#2C3A50', '#4E6D8B', { a: 0.85 });
    keg(ctx, 960, 960, 1.5 + lt * 0.03, t > b - 0.2 ? win(t, b - 0.2, c + 1.5) * 0.5 : -1);
    big(ctx, 'POWDER KEG', 960, 150, 130, pop(t, a), { c: C.gold });
  }, { punch: 1.0 });
  sc('All it needed was a spark.', (ctx, t, lt) => {
    printBg(ctx, '#1F232B', C.ox, { a: 0.8 });
    keg(ctx, 960, 960, 1.6, win(t, b - 0.2, b + 3) * 0.5);
    // a match flaring
    ctx.save(); ctx.translate(lerp(1700, 1260, eout(win(lt, 0, 0.8))), 300); ctx.rotate(-0.6); inkStyle(ctx, 6); ctx.fillStyle = '#C9A57A'; rr(ctx, -10, 0, 20, 220, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ox; ctx.beginPath(); ctx.ellipse(0, -6, 18, 26, 0, 0, TAU); ctx.fill(); ctx.stroke(); if (t > b - 0.1) { ctx.fillStyle = C.gold; ctx.beginPath(); ctx.ellipse(0, -46, 24 + Math.sin(t * 30) * 4, 50, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#FFF2C0'; ctx.beginPath(); ctx.ellipse(0, -36, 10, 24, 0, 0, TAU); ctx.fill(); } ctx.restore();
  });
  sc('And the spark was waiting', (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'euw14', 'balkans', () => ({ labels: ['ah', 'ser', 'bos', 'mne', 'rom14', 'bul14'], cities: ['sarajevo', 'belgrade', 'vienna'] }), (cam) => {
      const [x, y] = proj(cam, 19.5, 44); ctx.save(); ctx.globalAlpha = 0.35 + 0.2 * Math.sin(t * 6); dotsRadial(ctx, x, y, 200 + Math.sin(t * 3) * 30, C.red, 18, 0.55); ctx.restore();
      for (let i = 0; i < 8; i++) { const a2 = t * 9 + i * 0.8; ctx.fillStyle = i % 2 ? C.gold : C.red; ctx.beginPath(); ctx.arc(x + Math.cos(a2) * 30, y - 60 + Math.sin(a2) * 30, 7, 0, TAU); ctx.fill(); }
    });
    big(ctx, 'THE BALKANS', VW / 2, 150, 120, pop(t, c - 0.1), { c: C.paper });
  }, { punch: 3.2 });
  fx('impact', a, { gain: 0.4 }); fx('sparkle', b, { gain: 0.4 }); fx('riser', at('And the spark was waiting'), { gain: 0.35, dur: 3 }); }

kitExport({ timeOffset: 0, thumbnail: (ctx) => {
  street14(ctx, 3, { shopX: 1560, fy: 900 });
  PW(ctx, 'ff', 330, 760, 1.25, { dir: 1, mouth: 'o', brows: 'worry', noShadow: true, still: true }, 3);
  PW(ctx, 'loj', 600, 750, 1.3, { dir: 1, mouth: 'shout', brows: 'worry', eyes: 'wide', armR: 'up', armL: 'up', noShadow: true, still: true, sweat: true }, 3);
  car14(ctx, 560, 1040, 1.9, { dir: 1, flags: true });
  ctx.save(); ctx.globalAlpha = 0.9; ctx.fillStyle = 'rgba(20,24,32,0.55)'; ctx.fillRect(1020, 0, 900, VH); ctx.restore();
  big(ctx, 'NOBODY', 1470, 210, 170, 1, { nopop: true, c: C.paper, rot: -0.03 });
  big(ctx, 'TOLD THE', 1470, 400, 150, 1, { nopop: true, c: C.paper, rot: -0.03 });
  big(ctx, 'DRIVER', 1470, 600, 190, 1, { nopop: true, c: C.gold, rot: -0.03 });
  inkStyle(ctx, 16); ctx.strokeStyle = C.red; ctx.beginPath(); ctx.moveTo(1000, 860); ctx.quadraticCurveTo(1300, 860, 1330, 700); ctx.stroke(); ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(1290, 700); ctx.lineTo(1340, 620); ctx.lineTo(1380, 710); ctx.closePath(); ctx.fill();
  stamp(ctx, 'WW1', 1680, 880, 1, { px: 130, col: C.red, rot: 0.12, fill: 'rgba(250,243,225,0.92)' });
} });
