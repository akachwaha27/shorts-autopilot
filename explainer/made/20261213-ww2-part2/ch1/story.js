// ===== WW2 - Zorbly Explains (Part 2) — Chapter 1: cold open + "Missed the Bus" (Jan–May 1940) =====
// Built on kit.js (passed with build.js --pre). Our own script, drawings and jokes.
PH = __PH__;
DURATION = PH[PH.length - 1].e + 1.2;
CAST.foch = { outfit: C.blue, trim: C.gold, hair: 'none', hat: 'cap', hatCol: '#5c6f80', stache: 'bushy', stacheCol: '#e8e2d4', buttons: true, name: 'FOCH' };
CAST.gdel = { outfit: '#4A4A48', trim: C.white, hair: 'bald', hairCol: '#5a5048', name: '', tie: C.ink };

// --- the museum wall + carriage being hauled out (cold open, finished at frame 0) ---
function museumScene(ctx, t, lt, o = {}) {
  sky(ctx, t, { top: '#B9C4BE', bot: '#E2D8C0', cy: 110 });
  // forest behind
  ctx.fillStyle = '#7d8a68'; ctx.beginPath(); ctx.moveTo(0, 640); for (let x = 0; x <= VW; x += 60) ctx.lineTo(x, 600 + Math.sin(x * 0.013) * 40 + Math.sin(x * 0.05) * 14); ctx.lineTo(VW, 760); ctx.lineTo(0, 760); ctx.fill();
  ctx.fillStyle = '#9a9a7a'; ctx.fillRect(0, 760, VW, 320);
  // rails
  inkStyle(ctx, 8); ctx.strokeStyle = '#5a5246'; for (const y of [905, 960]) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); } ctx.lineWidth = 14; for (let x = -40; x < VW; x += 90) { ctx.beginPath(); ctx.moveTo(x, 900); ctx.lineTo(x - 18, 970); ctx.stroke(); }
  // the museum building (right) with a smashed wall
  ctx.save(); ctx.translate(1450, 0); inkStyle(ctx, 8); ctx.fillStyle = '#D9CFB8'; ctx.fillRect(-60, 330, 640, 600); ctx.strokeRect(-60, 330, 640, 600);
  ctx.fillStyle = '#8a5a46'; ctx.beginPath(); ctx.moveTo(-100, 340); ctx.lineTo(260, 200); ctx.lineTo(620, 340); ctx.closePath(); ctx.fill(); ctx.stroke();
  txt(ctx, 'MUSÉE', 260, 300, 46, { f: F.fell, ls: 10, c: C.ink });
  // the hole
  ctx.fillStyle = '#2d2a26'; ctx.beginPath(); ctx.moveTo(-60, 470); ctx.lineTo(10, 440); ctx.lineTo(40, 500); ctx.lineTo(90, 455); ctx.lineTo(120, 560); ctx.lineTo(110, 930); ctx.lineTo(-60, 930); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
  // rubble + dust
  const r = H.rng(5); ctx.fillStyle = '#BDB29A'; inkStyle(ctx, 5); for (let i = 0; i < 16; i++) { const x = 1250 + r() * 300, y = 930 + r() * 60, w = 20 + r() * 50; ctx.beginPath(); ctx.roundRect(x, y - w * 0.5, w, w * 0.6, 6); ctx.fill(); ctx.stroke(); }
  for (let i = 0; i < 10; i++) { const ph = (t * 0.25 + i / 10) % 1; ctx.fillStyle = `rgba(200,190,170,${0.5 * (1 - ph)})`; ctx.beginPath(); ctx.arc(1400 + Math.sin(i * 3) * 120 + ph * 80, 900 - ph * 300, 30 + ph * 60, 0, TAU); ctx.fill(); }
  // the carriage, half out of the hole, inching left
  const cx = (o.cx == null ? 1080 : o.cx) - Math.min(lt, 10) * 6;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1392 + 30, VH); ctx.clip(); carriage(ctx, cx, 900, 0.95, { roll: -0.5 }); ctx.restore();
  // soldiers hauling ropes
  const rope = [cx - 430, 760]; inkStyle(ctx, 7); ctx.strokeStyle = '#8a6d45';
  for (let i = 0; i < 3; i++) { const sx = 300 + i * 150 + Math.sin(t * 2 + i) * 6; ctx.beginPath(); ctx.moveTo(rope[0], rope[1]); ctx.quadraticCurveTo((rope[0] + sx) / 2, 820, sx + 30, 840); ctx.stroke(); }
  for (let i = 0; i < 3; i++) PX(ctx, 'gsol', 300 + i * 150, 1000, 0.9, { dir: -1, lean: 0.25, armL: 1.3, armR: 1.4, mouth: 'grit', brows: 'angry', seed: i }, t + i);
}
sc(0, (ctx, t, lt) => {
  museumScene(ctx, t, lt);
  big(ctx, 'THEY STOLE', 560, 200, 150, 1, { c: C.paper, nopop: true, rot: -0.03 });
  big(ctx, 'A TRAIN CARRIAGE', 620, 360, 120, 1, { c: C.gold, nopop: true, rot: -0.03 });
  cap(ctx, 'Compiègne, France · June 1940', win(lt, 1.2, 1.6));
}, { lead: 0, id: 'cold' });
fx('thud', 0.3, { gain: 0.5, f: 70 }); fx('impact', 2.62, { gain: 0.45 }); for (let i = 0; i < 4; i++) fx('stroke', 4 + i * 0.9, { material: 'pencil', gain: 0.25, minor: true, dur: 0.4 });

// Not gold. Not paintings. A train carriage.
{ const L = 'Not gold.', a = at(L), b = at(L, 'paintings'), c = at(L, 'train');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#D8CDB2', '#B7A88A');
    // gold bars
    const p1 = pop(t, a - 0.1); if (p1 > 0) { ctx.save(); ctx.translate(420, 520); ctx.scale(p1, p1); inkStyle(ctx, 7); for (let i = 0; i < 6; i++) { const x = (i % 3) * 120 - 120 + (i > 2 ? 60 : 0), y = i > 2 ? -70 : 0; ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(x - 50, y + 30); ctx.lineTo(x - 36, y - 20); ctx.lineTo(x + 36, y - 20); ctx.lineTo(x + 50, y + 30); ctx.closePath(); ctx.fill(); ctx.stroke(); } ctx.restore(); cross(ctx, 420, 500, 170, win(t, a + 0.3, a + 0.6)); txt(ctx, 'gold', 420, 740, 70, { f: F.kal, w: 700 }); }
    const p2 = pop(t, b - 0.1); if (p2 > 0) { ctx.save(); ctx.translate(960, 500); ctx.scale(p2, p2); ctx.rotate(Math.sin(t * 1.2) * 0.02); inkStyle(ctx, 8); ctx.fillStyle = '#9a6b3c'; ctx.fillRect(-170, -130, 340, 260); ctx.strokeRect(-170, -130, 340, 260); ctx.fillStyle = '#A9BFCB'; ctx.fillRect(-140, -100, 280, 200); ctx.fillStyle = '#7d8a68'; ctx.beginPath(); ctx.moveTo(-140, 100); ctx.lineTo(-40, -10); ctx.lineTo(40, 60); ctx.lineTo(90, 20); ctx.lineTo(140, 100); ctx.fill(); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(80, -50, 26, 0, TAU); ctx.fill(); ctx.restore(); cross(ctx, 960, 500, 170, win(t, b + 0.3, b + 0.6)); txt(ctx, 'paintings', 960, 740, 70, { f: F.kal, w: 700 }); }
    const p3 = pop(t, c - 0.1); if (p3 > 0) { ctx.save(); ctx.translate(1500, 560); ctx.scale(p3 * 0.42, p3 * 0.42); carriage(ctx, 0, 200, 1, {}); ctx.restore(); tick(ctx, 1500, 380, 80, win(t, c + 0.3, c + 0.6)); txt(ctx, 'THIS', 1500, 740, 90, { c: C.red }); }
  });
  fx('error', a + 0.3, { gain: 0.3 }); fx('error', b + 0.3, { gain: 0.3 }); fx('ding', c + 0.3, { gain: 0.35, f: 'E6' }); }
// Yep. Really.
sc('Yep. Really.', (ctx, t, lt) => {
  museumScene(ctx, t, lt + 9, { cx: 900 });
  bubble(ctx, 'Orders are orders.', 760, 520, 600, 700, pop(lt, 0.1), { px: 60 });
});
// 1918 flashback
{ const L = 'Because in that exact carriage', a = at(L, '1918');
  sc(L, (ctx, t, lt) => {
    // sepia forest clearing
    flatBg(ctx, '#CDBF9E', '#B3A27F'); ctx.save(); ctx.globalAlpha = 0.85; forest(ctx, 520, t, { n: 16, s: 1.1, seed: 9 }); ctx.restore();
    ctx.fillStyle = '#A8956F'; ctx.fillRect(0, 760, VW, 320);
    ctx.save(); ctx.translate(960, 1000); ctx.scale(1.4, 1.4); ctx.translate(-960, -900); carriage(ctx, 960, 900, 1.0, { lit: true, col: '#6b5643' });
    // through the windows: delegates at a table
    PX(ctx, 'foch', 700, 870, 0.62, { mouth: 'flat', brows: 'angry', dir: 1, armR: 1.1 }, t);
    PX(ctx, 'gdel', 1200, 870, 0.62, { mouth: 'frown', brows: 'worry', dir: -1, armL: 1.2, sweat: true }, t + 1);
    sheet(ctx, 960, 740, 180, 120, { title: ['ARMISTICE'], tpx: 24, lines: 3, pad: 26 }); ctx.restore();
    big(ctx, '11 NOVEMBER 1918', 960, 170, 110, pop(t, a - 0.15), { c: C.paper });
    txt(ctx, 'Germany surrenders. In this carriage.', 960, 300, 56, { f: F.kal, w: 700, a: win(t, a + 0.5, a + 0.9) });
    ctx.fillStyle = 'rgba(120,90,50,0.18)'; ctx.fillRect(0, 0, VW, VH);
  }, { punch: 2.6 });
  fx('stamp', a, { gain: 0.5 }); }
// Hitler wants it back / Revenge / same seat
{ const L = 'And Hitler wanted it back', a = at('Revenge.'), b = at('He wanted France to surrender', 'seat');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#9B9384', '#6f675a', { fy: 840, stripes: true });
    // a framed photo of the carriage on the wall
    ctx.save(); ctx.translate(1300, 380); ctx.rotate(-0.03 + Math.sin(t) * 0.01); inkStyle(ctx, 8); ctx.fillStyle = '#6b4a2f'; ctx.fillRect(-300, -190, 600, 380); ctx.strokeRect(-300, -190, 600, 380); ctx.fillStyle = '#D9CDB0'; ctx.fillRect(-270, -160, 540, 320); ctx.save(); ctx.translate(0, 110); ctx.scale(0.5, 0.5); carriage(ctx, 0, 0, 1, {}); ctx.restore(); ctx.restore();
    const angry = t > a - 0.1; PX(ctx, 'hit', 560, 1040, 2.0, { mouth: angry ? 'shout' : 'grit', brows: 'angry', armR: angry ? 'point' : 'hip', look: 1, talk: !angry }, t);
    stamp(ctx, 'REVENGE', 1300, 700, win(t, a - 0.1, a + 0.15), { px: 120 });
    if (t > b - 1.5) { const p = pop(t, b - 0.4); ctx.save(); ctx.translate(1300, 380); ctx.strokeStyle = C.red; ctx.lineWidth = 14; ctx.beginPath(); ctx.ellipse(-60, 60, 120 * p, 80 * p, 0, 0, TAU); ctx.stroke(); ctx.restore(); txt(ctx, 'same seat', 1050, 560, 70, { f: F.kal, w: 700, c: C.red, a: p, rot: -0.05 }); }
  }, { punch: 3.6 });
  fx('stamp', a, { gain: 0.6 }); fx('stroke', b - 0.4, { material: 'marker', gain: 0.5, dur: 0.5 }); }
// France was strong
{ const L = 'France had one of the biggest armies', a = at('It had more tanks', 'tanks'), b = at('It had more tanks', 'forts');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#B4C3C6', bot: '#DCD6C2' }); ctx.fillStyle = '#9aa07c'; ctx.fillRect(0, 780, VW, 300);
    // marching rows of French soldiers
    for (let i = 0; i < 9; i++) PX(ctx, 'fsolF', 140 + i * 120 - ((t * 30) % 120), 760, 0.55, { walk: true, mouth: 'smile', seed: i }, t + i * 0.4);
    PX(ctx, 'fsolF', 560, 1060, 2.0, { mouth: 'grin', brows: 'up', armR: 'cheer', look: 1 }, t);
    const pa = pop(t, a - 0.1); if (pa > 0) { for (let i = 0; i < 3; i++) tank(ctx, 1150 + i * 270 - (1 - eout(clamp(pa))) * 600, 950, 0.9, C.blue, t); txt(ctx, 'MORE TANKS', 1420, 820, 70, { c: C.blue, st: C.paper, sw: 14 }); }
    const pb = pop(t, b - 0.1); if (pb > 0) { for (let i = 0; i < 4; i++) bunker(ctx, 1100 + i * 230, 620, 0.7 * pb); txt(ctx, 'THE MAGINOT LINE', 1440, 470, 64, { c: C.ink, st: C.paper, sw: 14, a: clamp(pb) }); }
  });
  fx('thud', a, { gain: 0.4, f: 80 }); fx('thud', b, { gain: 0.4, f: 70 }); }
{ const L = 'And it was beaten in six weeks.', a = at(L, 'six');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#55606b', '#3b4650');
    const a0 = at(L) - 0.1, st = Math.min(a - 0.2, a0 + 0.1), dt = (a + 0.9 - st) / 6;
    for (let i = 0; i < 6; i++) { const p = pop(t, st + i * dt); if (p <= 0) continue; ctx.save(); ctx.translate(330 + i * 252, 560 + Math.sin(t * 2 + i) * 6); ctx.rotate(Math.sin(t + i) * 0.03); ctx.scale(p, p); inkStyle(ctx, 7); ctx.fillStyle = C.white; rr(ctx, -110, -140, 220, 280, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.dusk; rr(ctx, -110, -140, 220, 70, 12); ctx.fill(); ctx.stroke(); txt(ctx, 'WEEK', 0, -104, 40, { c: C.white }); txt(ctx, String(i + 1), 0, 30, 140); ctx.restore(); }
    big(ctx, t < a + 1.0 ? 'FRANCE LASTED...' : 'SIX WEEKS', VW / 2, 200, 130, t < a + 1.0 ? pop(lt, 0.05) : pop(t, a + 1.0), { c: C.paper });
    stamp(ctx, 'BEATEN', VW / 2, 900, win(t, a + 1.3, a + 1.5), { px: 110 });
  });
  for (let i = 0; i < 6; i++) fx('tock', a - 0.2 + i * 0.2, { gain: 0.35, minor: true }); fx('stamp', a + 1.3, { gain: 0.5 }); }
sc('So how does that happen?', (ctx, t, lt, s) => {
  mapShot(ctx, t, lt, s, 'west40', { lon: 3.5, lat: 49.5, z: 105 }, () => ({ labels: ['fra', 'ger', 'gbr', 'bel', 'nld'] }));
  for (let i = 0; i < 3; i++) { const p = pop(lt, 0.1 + i * 0.15); big(ctx, '?', [700, 1000, 1280][i], [500, 380, 560][i], 220, p, { c: C.gold, rot: Math.sin(t * 2 + i) * 0.1 }); }
});
fx('pop', at('So how does that happen?') + 0.1, { gain: 0.4 });
// promise: three panels
{ const L = 'By the end of this film', a = at(L), b = at('how more than three hundred thousand'), c = at('and how a few thousand pilots');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#D8CDB2', '#B7A88A'); ctx.fillStyle = 'rgba(42,42,42,0.06)'; for (let i = -4; i < 30; i++) { ctx.beginPath(); ctx.moveTo(i * 160 + lt * 40, 0); ctx.lineTo(i * 160 + 80 + lt * 40, 0); ctx.lineTo(i * 160 - 400 + lt * 40, VH); ctx.lineTo(i * 160 - 480 + lt * 40, VH); ctx.closePath(); ctx.fill(); }
    const panel = (i, p, draw, label) => { if (p <= 0) return; const x = 330 + i * 630, y = 500; ctx.save(); ctx.translate(x, y + (1 - eout(clamp(p))) * 600); ctx.rotate([-0.03, 0.02, -0.015][i]); inkStyle(ctx, 9); ctx.fillStyle = 'rgba(42,42,42,0.25)'; rr(ctx, -270 + 12, -320 + 14, 540, 640, 12); ctx.fill(); ctx.fillStyle = C.white; rr(ctx, -270, -320, 540, 640, 12); ctx.fill(); ctx.stroke(); ctx.save(); ctx.beginPath(); ctx.rect(-250, -300, 500, 470); ctx.clip(); ctx.translate(-250, -300); draw(); ctx.restore(); ctx.strokeRect(-250, -300, 500, 470); txt(ctx, label, 0, 250, 64, { c: C.ink }); ctx.restore(); };
    panel(0, pop(t, a + 0.15), () => { ctx.fillStyle = C.blue; ctx.fillRect(0, 0, 500, 470); txt(ctx, '46', 250, 200, 220, { c: C.white, st: C.ink, sw: 20 }); txt(ctx, 'DAYS', 250, 360, 90, { c: C.white, st: C.ink, sw: 14 }); }, 'France falls');
    panel(1, pop(t, b + 0.3), () => { sky(ctx, t, { top: '#B4C3C6', bot: '#DCD6C2', h: 470, clouds: false }); ctx.save(); ctx.scale(500 / VW, 470 / VH); sea(ctx, 420, t); for (let i = 0; i < 4; i++) boat(ctx, 300 + i * 420, 600 + (i % 2) * 120, 1.4, { col: ['#A4573E', '#5d7a8c', '#C9A24C', '#6B7A4B'][i], kind: i === 2 ? 'sail' : 'motor', men: 3 }); ctx.restore(); }, '338,000 home');
    panel(2, pop(t, c + 0.3), () => { sky(ctx, t, { top: '#9FB3BF', bot: '#D9D2BC', h: 470, clouds: false }); fighter(ctx, 250 + Math.sin(t * 1.5) * 20, 230 + Math.sin(t * 2) * 15, 1.5, { kind: 'spit', rot: -0.08 }); }, 'Pilots of ~20');
  });
  fx('pop', a + 0.15, { gain: 0.4 }); fx('pop', b + 0.3, { gain: 0.4 }); fx('pop', c + 0.3, { gain: 0.4 }); }
// title card
sc('Welcome to World War Two.', (ctx, t, lt) => {
  flatBg(ctx, '#3b4650', '#2a333b'); leaflets(ctx, t, 26, { s: 1.0, seed: 4 });
  const p = eout(win(lt, 0, 0.4)); ctx.save(); ctx.translate(VW / 2, VH / 2); ctx.scale(0.85 + 0.15 * p, 0.85 + 0.15 * p); ctx.globalAlpha = p;
  big(ctx, 'WORLD WAR 2', 0, -150, 200, 1, { nopop: true, c: C.paper });
  ctx.save(); ctx.rotate(-0.04); inkStyle(ctx, 14); ctx.fillStyle = C.dusk; rr(ctx, -330, 0, 660, 200, 18); ctx.fill(); ctx.stroke(); txt(ctx, 'PART 2', 0, 106, 170, { c: C.white }); ctx.restore();
  txt(ctx, '1940', 0, 330, 90, { f: F.fell, c: C.gold, ls: 20 }); ctx.restore();
}, { cardEnd: true, nopush: false });
// chapter 1 card
sc('Quick recap.', (ctx, t, lt) => chapterCard(ctx, t, lt, 'CHAPTER 1', 'Missed the Bus', 'SEPTEMBER 1939 – MAY 1940'), { cardEnd: true });
CHAP.push({ num: 'CHAPTER 1', title: 'Missed the Bus', years: '1939–1940' });
// Poland split
{ const L = 'In September 1939, Germany and the Soviet Union split Poland', a = at(L, 'split');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'east', 'poland', () => ({ over: [{ k: 'polw', col: C.slateL, hatch: C.slate, p: win(t, a - 0.2, a + 0.9), from: [15.5, 52.5], r: 9 }, { k: 'pole', col: '#B97A68', hatch: C.brick, p: win(t, a, a + 1.1), from: [25, 52.5], r: 9 }], labels: ['ger', 'ussr'], cities: ['warsaw'] }));
    tag(ctx, 'SEPTEMBER 1939', 330, 140, { px: 44, col: C.slate });
  });
  fx('paper', a, { gain: 0.5 }); }
// war declared ... nothing happened: phoney war football
{ const L = 'Britain and France declared war on Germany', b = at('and then, for months, almost nothing happened.', 'nothing');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#C9C3B0', '#8f8a7c', { fy: 860, panel: '#aaa48f' });
    PX(ctx, 'cha', 520, 1030, 1.8, { mouth: 'flat', brows: 'angry', armR: 'point', talk: t < b, look: 1 }, t); PX(ctx, 'dal', 1400, 1030, 1.8, { mouth: 'flat', brows: 'angry', armL: 'point', dir: -1, talk: t < b, look: -1 }, t + 1);
    const p = pop(t, at(L, 'war') - 0.1); sheet(ctx, 960, 420, 420, 300, { title: ['WAR', 'DECLARED'], tpx: 56, lines: 2, k: p, seal: true });
    if (t > b - 0.3) { clock(ctx, 960, 760, 120, (lt * 3) % 12, (lt * 60) % 60); txt(ctx, '...', 960, 560, 120, { a: win(t, b, b + 0.4) }); }
  });
  fx('stamp', at(L, 'war'), { gain: 0.5 }); for (let i = 0; i < 6; i++) fx('tick', b + i * 0.4, { gain: 0.3, minor: true }); }
{ const L = 'Soldiers played football.', b = at(L, 'bombers');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#B4C3C6', bot: '#DCD6C2' }); ctx.fillStyle = '#9aa07c'; ctx.fillRect(0, 760, VW, 320);
    // border posts in the middle
    inkStyle(ctx, 7); for (let y = 700; y < 1080; y += 90) { ctx.fillStyle = (Math.floor(y / 90) % 2) ? C.white : C.red; rr(ctx, 946, y, 28, 70, 6); ctx.fill(); ctx.stroke(); }
    const bx = 960 + Math.sin(t * 1.6) * 560, by = 960 - Math.abs(Math.sin(t * 3.2)) * 220;
    PX(ctx, 'fsolF', 380 + Math.sin(t * 1.6 + 0.4) * 60, 1000, 1.1, { mouth: 'grin', armR: 'up', walk: true }, t);
    PX(ctx, 'gsol', 1540 + Math.sin(t * 1.6 + 3.5) * 60, 1000, 1.1, { mouth: 'grin', armL: 'up', dir: -1, walk: true }, t + 1);
    ctx.fillStyle = C.white; inkStyle(ctx, 6); ctx.beginPath(); ctx.arc(bx, by, 36, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(bx, by, 14, 0, TAU); ctx.fillStyle = C.ink; ctx.fill();
    if (t > b - 0.2) { leaflets(ctx, t - b, 40, { s: 1.1, seed: 7 }); plane(ctx, 1500 - (t - b) * 200, 200, 0.9, '#3a444d', 0.02); }
    big(ctx, 'THE PHONEY WAR', VW / 2, 180, 110, pop(t, at('People called it the Phoney War.', 'phoney') - 0.1), { c: C.gold });
  });
  fx('slap', at(L, 'football'), { gain: 0.4 }); fx('paper', b, { gain: 0.5 }); }
// Finland
{ const L = 'Up north, the Soviet Union invaded Finland';
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#A9BFCB', '#DCE6E8'); ctx.fillStyle = C.white; ctx.beginPath(); ctx.moveTo(0, 860); ctx.quadraticCurveTo(600, 800, 1100, 850); ctx.quadraticCurveTo(1500, 900, VW, 840); ctx.lineTo(VW, VH); ctx.lineTo(0, VH); ctx.fill();
    for (let i = 0; i < 4; i++) pine(ctx, 1300 + i * 170, 860 + (i % 2) * 20, 1 + (i % 2) * 0.3);
    const r = H.rng(6); ctx.fillStyle = 'rgba(255,255,255,0.9)'; for (let i = 0; i < 70; i++) { const x = (r() * VW + Math.sin(t + i) * 30) % VW, y = (r() * VH + t * (50 + r() * 60)) % VH; ctx.beginPath(); ctx.arc(x, y, 3 + r() * 4, 0, TAU); ctx.fill(); }
    PX(ctx, 'ssol', 480, 1760, 3.4, { mouth: 'frown', brows: 'worry', look: 1, noShadow: true, sweat: t > at('and the tiny Finnish army') }, t);
    const sk = Math.sin(t * 2.2) * 180; PX(ctx, 'fsol', 1250 + sk, 1000, 0.8, { mouth: 'smirk', brows: 'angry', dir: Math.cos(t * 2.2) > 0 ? 1 : -1, walk: true }, t);
    big(ctx, 'STANDSTILL', 1300, 260, 110, pop(t, at('and the tiny Finnish army', 'standstill') - 0.1), { c: C.slate });
  });
  fx('whoosh', at('and the tiny Finnish army') + 0.2, { gain: 0.3, dur: 0.6 }); }
{ const L = 'In March 1940, Finland finally signed a peace', a = at('and gave up about a tenth', 'tenth');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'fin', 'karelia', () => ({ labels: ['fin', 'ussr'], cities: ['helsinki', 'leningrad'], over: [{ k: 'fin', col: '#B97A68', hatch: C.brick, a: 0.0 }] }), (cam) => {
      // the ceded strip (Karelia): drawn as a hatched red band along the border near Ladoga
      const pts = [[27.8, 60.5], [29.2, 61.3], [30.6, 61.9], [31.6, 62.9], [30.6, 60.5], [29.0, 60.2]].map((q) => proj(cam, q[0], q[1])); const p = win(t, a - 0.3, a + 0.6); if (p > 0) { ctx.save(); ctx.globalAlpha = p; ctx.fillStyle = 'rgba(154,79,62,0.7)'; inkStyle(ctx, 6); ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    });
    big(ctx, '~1/10 OF FINLAND', 960, 180, 100, pop(t, a), { c: C.brick });
  });
  fx('stroke', a, { material: 'marker', gain: 0.5, dur: 0.5 }); }
{ const L = 'But it kept its independence.', a = at(L, 'hitler');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9AE97', '#7f735c', { fy: 860, stripes: true, win: 1500 });
    if (t < a - 0.2) { PX(ctx, 'fsol', 760, 1040, 1.9, { mouth: 'grin', brows: 'up', armR: 'cheer', armL: 'cheer' }, t); flag(ctx, 1200, 1040, C.white, 1.3, t, { band: '#3f5a8a' }); big(ctx, 'STILL INDEPENDENT', VW / 2, 180, 100, pop(lt, 0.2), { c: C.paper }); }
    else { PX(ctx, 'hit', 620, 1040, 2.0, { mouth: 'smirk', brows: 'angry', armR: 1.1, look: 1 }, t); const p = pop(t, a + 0.3); sheet(ctx, 1260, 520, 520, 600, { k: p, rot: 0.04, title: ['NOTES'], tpx: 60, body: ['Red Army:', 'not so', 'scary?'], bpx: 70, pad: 70 }); }
  });
  fx('pop', a + 0.3, { gain: 0.4 }); fx('stroke', a + 0.8, { material: 'pencil', gain: 0.4, dur: 0.8 }); }
// Chamberlain: missed the bus
{ const L = 'Now, in London, Prime Minister Neville Chamberlain', a = at('On April the fourth', 'bus');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#B8C2C0', '#DCD5C0'); londonSky(ctx, 760, '#8d958f', { clock: true });
    ctx.fillStyle = '#8a8070'; ctx.fillRect(0, 760, VW, 320);
    // bus stop sign
    inkStyle(ctx, 8); ctx.fillStyle = '#6b5a45'; ctx.fillRect(1380, 420, 24, 560); ctx.strokeRect(1380, 420, 24, 560); ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(1392, 400, 90, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.white; ctx.fillRect(1300, 380, 184, 40); txt(ctx, 'BUS STOP', 1392, 402, 30, { c: C.ink });
    podium(ctx, 640, 1040);
    PX(ctx, 'cha', 640, 900, 1.6, { mouth: t > a - 1 ? 'grin' : 'smile', brows: 'up', armR: t > a - 1 ? 'up' : 'point', talk: true, look: 1 }, t);
    bubble(ctx, 'Hitler has\nmissed the bus!', 1000, 330, 760, 520, pop(t, a - 0.6), { px: 64 });
    cap(ctx, 'Neville Chamberlain, 4 April 1940', win(t, a, a + 0.4));
  });
  fx('pop', a - 0.6, { gain: 0.4 }); }
{ const L = 'Five days later, the bus arrived.', a = at(L, 'bus');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#B8C2C0', '#DCD5C0'); londonSky(ctx, 760, '#8d958f', { clock: true }); ctx.fillStyle = '#8a8070'; ctx.fillRect(0, 760, VW, 320);
    inkStyle(ctx, 8); ctx.fillStyle = '#6b5a45'; ctx.fillRect(1380, 420, 24, 560); ctx.strokeRect(1380, 420, 24, 560); ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(1392, 400, 90, 0, TAU); ctx.fill(); ctx.stroke();
    const k = eout(win(t, a - 0.6, a + 0.3)), bx = lerp(-700, 820, k) + (k >= 1 ? Math.sin(t * 20) * 2 : 0);
    PX(ctx, 'cha', 1650, 1000, 1.4, { mouth: 'o', brows: 'up', eyes: 'wide', dir: -1, look: -1, sweat: k > 0.9 }, t);
    // the bus: grey, labelled 9 APRIL
    ctx.save(); ctx.translate(bx, 1000); inkStyle(ctx, 9); ctx.fillStyle = C.slate; rr(ctx, -420, -400, 840, 360, 30); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#BFD0D2'; for (let i = 0; i < 5; i++) { rr(ctx, -380 + i * 150, -360, 120, 110, 10); ctx.fill(); ctx.stroke(); } ctx.fillStyle = C.paper; rr(ctx, -380, -220, 520, 80, 8); ctx.fill(); ctx.stroke(); txt(ctx, '9 APRIL 1940', -120, -178, 54, { c: C.ink });
    ctx.fillStyle = '#2c2c2c'; for (const wx of [-260, 260]) { ctx.beginPath(); ctx.arc(wx, -30, 64, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.restore();
    if (k > 0.95) big(ctx, 'NORWAY + DENMARK', 820, 200, 100, pop(t, a + 0.3), { c: C.paper });
  }, { punch: 1.6 });
  fx('whoosh', a - 0.6, { gain: 0.5, dur: 0.8 }); fx('thud', a + 0.3, { gain: 0.5, f: 60 }); fx('ding', a + 0.35, { gain: 0.3, f: 'G5' }); }
// Map: Denmark + Norway invaded
{ const L = 'On April the ninth, Germany invaded Denmark and Norway', a = at(L, 'denmark'), b = at(L, 'norway'), c = at('Denmark surrendered in about six hours.', 'six');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'scand', { lon: 11, lat: 60, z: 36 }, () => ({ labels: ['nor', 'swe', 'dnk', 'ger', 'gbr'], cities: ['oslo', 'copenhagen'], over: [{ k: 'dnk', col: C.slate, p: win(t, c - 0.2, c + 0.8), from: [9.5, 54.9], r: 6 }] }), (cam) => {
      mapArrow(ctx, cam, [[10, 54], [10.5, 55.2], [10.8, 56.5]], win(t, a - 0.2, a + 0.6), C.slate, 26);
      mapArrow(ctx, cam, [[11, 55.5], [10.8, 57.5], [10.7, 59.5]], win(t, b - 0.2, b + 0.8), C.slate, 26);
      mapArrow(ctx, cam, [[8, 55], [4, 58], [5.2, 60.3]], win(t, b, b + 1.0), C.slate, 22);
      mapArrow(ctx, cam, [[8, 56], [4, 63], [10.3, 63.4]], win(t, b + 0.2, b + 1.2), C.slate, 22);
      mapArrow(ctx, cam, [[9, 57], [8, 66], [17.3, 68.4]], win(t, b + 0.4, b + 1.4), C.slate, 22);
    });
    if (t > c - 0.4) { clock(ctx, 1640, 300, 130, 4 + clamp((t - c) / 1.2) * 6, 15); big(ctx, '~6 HOURS', 1640, 500, 80, pop(t, c), { c: C.slate }); }
  });
  fx('whoosh', a, { gain: 0.3 }); fx('whoosh', b, { gain: 0.3 }); for (let i = 0; i < 5; i++) fx('tick', c + i * 0.25, { gain: 0.3, minor: true }); }
// the fjord at night
function fjord(ctx, t, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, '#26303a'); g.addColorStop(1, '#3d4a55'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
  const r = H.rng(3); ctx.fillStyle = 'rgba(234,223,200,0.8)'; for (let i = 0; i < 60; i++) { const x = r() * VW, y = r() * 420, tw_ = 0.5 + 0.5 * Math.sin(t * 2 + i); ctx.globalAlpha = 0.3 + 0.5 * tw_; ctx.beginPath(); ctx.arc(x, y, 1.5 + r() * 2, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
  // hills both sides
  ctx.fillStyle = '#1d252c'; ctx.beginPath(); ctx.moveTo(0, 520); ctx.quadraticCurveTo(300, 380, 620, 560); ctx.lineTo(620, 720); ctx.lineTo(0, 720); ctx.fill(); ctx.beginPath(); ctx.moveTo(VW, 480); ctx.quadraticCurveTo(1500, 360, 1240, 580); ctx.lineTo(1240, 720); ctx.lineTo(VW, 720); ctx.fill();
  sea(ctx, 690, t, { top: '#34414b', bot: '#26313a', n: 40 });
}
{ const L = 'German warships sailed straight up the fjord';
  sc(L, (ctx, t, lt) => {
    fjord(ctx, t); ship(ctx, 1250 - lt * 40, 820, 1.55, { col: '#4a535c', deck: '#5f6870', flag: null });
    big(ctx, 'OSLOFJORD · 9 APRIL', 960, 160, 80, pop(lt, 0.2), { c: C.paper });
    PX(ctx, 'haa', 240, 1060, 1.35, { mouth: 'flat', brows: 'worry', look: 1 }, t); tag(ctx, 'KING HAAKON', 300, 470, { px: 34, col: '#3f4e6a' });
  });
  fx('whoosh', at(L), { gain: 0.25, dur: 1.4 }); }
{ const L = 'And waiting for them was an old fortress called Oscarsborg', a = at('with cannons from the eighteen nineties', 'eighteen'), b = at('with cannons from the eighteen nineties', 'torpedoes');
  sc(L, (ctx, t, lt) => {
    fjord(ctx, t);
    // the fortress on its island
    ctx.save(); ctx.translate(700, 760); ctx.scale(1.45, 1.45); ctx.translate(-700, -760); inkStyle(ctx, 8); ctx.fillStyle = '#5e5a50'; ctx.beginPath(); ctx.moveTo(300, 760); ctx.quadraticCurveTo(700, 560, 1100, 760); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8a8474'; ctx.fillRect(480, 600, 440, 120); ctx.strokeRect(480, 600, 440, 120); for (let i = 0; i < 8; i++) ctx.strokeRect(480 + i * 55, 580, 30, 20);
    for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(560 + i * 140, 640); ctx.rotate(-0.12 + Math.sin(t * 0.6 + i) * 0.02); ctx.fillStyle = '#3a3a36'; rr(ctx, 0, -14, 200, 28, 8); ctx.fill(); ctx.stroke(); ctx.restore(); }
    ctx.restore(); txt(ctx, 'OSCARSBORG', 700, 330, 80, { c: C.paper, st: C.ink, sw: 12 });
    tag(ctx, 'GUNS: 1893', 1450, 360, { px: 50, col: C.dusk }); if (t > b - 0.2) tag(ctx, 'TORPEDOES: ~40 YEARS OLD', 1400, 480, { px: 46, col: C.slate });
    // cobwebs gag on a cannon
    ctx.strokeStyle = 'rgba(234,223,200,0.6)'; ctx.lineWidth = 2; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(760, 626); ctx.lineTo(760 + Math.cos(i) * 40, 626 + Math.sin(i) * 30); ctx.stroke(); }
  });
  fx('tock', a, { gain: 0.4 }); fx('tock', b, { gain: 0.4 }); }
{ const L = 'The fortress fired anyway.', a = at(L, 'fired');
  sc(L, (ctx, t, lt) => {
    fjord(ctx, t); ship(ctx, 1250, 820, 1.5, { col: '#4a535c', deck: '#5f6870' });
    // muzzle flash from left edge + shell arc
    const f = win(t, a - 0.1, a + 0.6); if (f > 0 && f < 1) { ctx.fillStyle = `rgba(240,200,120,${1 - f})`; ctx.beginPath(); ctx.arc(80, 600, 160 * (0.5 + f), 0, TAU); ctx.fill(); const x = lerp(80, 1250, f), y = 600 - Math.sin(f * Math.PI) * 180; ctx.fillStyle = C.paper; ctx.beginPath(); ctx.arc(x, y, 10, 0, TAU); ctx.fill(); }
    if (t > a + 0.6) { const q = clamp((t - a - 0.6) / 0.5); ctx.fillStyle = `rgba(240,180,90,${0.8 * (1 - q)})`; ctx.beginPath(); ctx.arc(1250, 720, 220 * (0.4 + q), 0, TAU); ctx.fill(); smokeCols(ctx, t, [1200], 700, { c: '50,50,50' }); }
    big(ctx, 'BOOM', 960, 220, 140, pop(t, a + 0.6), { c: C.gold });
  }, { punch: 0.8 });
  fx('impact', a, { gain: 0.6 }); fx('thud', a + 0.6, { gain: 0.6, f: 50 }); }
{ const L = 'The brand new German cruiser Blücher', b = at('And while it burned', 'king');
  sc(L, (ctx, t, lt) => {
    fjord(ctx, t);
    const sink = clamp(lt / 9) * 0.35; ctx.save(); ctx.beginPath(); ctx.rect(0, 0, VW, 835); ctx.clip(); ship(ctx, 1150, 820 + sink * 160, 1.5, { col: '#4a535c', deck: '#5f6870', list: sink * 0.2, smoke: false }); ctx.restore();
    smokeCols(ctx, t, [1000, 1150], 700, { c: '45,45,45' });
    tag(ctx, 'BLÜCHER', 1100, 360, { px: 50, col: C.slate });
    if (t > b - 0.3) { // the king's car escaping on the shore road (left)
      const k = clamp((t - b + 0.3) / 3); ctx.save(); ctx.translate(lerp(560, -100, k), 650); inkStyle(ctx, 6); ctx.fillStyle = '#2a2f36'; rr(ctx, -90, -50, 180, 50, 12); ctx.fill(); ctx.stroke(); rr(ctx, -50, -86, 100, 40, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#E8C77A'; ctx.beginPath(); ctx.arc(-92, -24, 8, 0, TAU); ctx.fill(); ctx.fillStyle = '#111'; for (const wx of [-50, 50]) { ctx.beginPath(); ctx.arc(wx, 0, 18, 0, TAU); ctx.fill(); } ctx.restore();
      txt(ctx, 'the king escapes', 360, 520, 56, { f: F.kal, w: 700, c: C.paper, a: win(t, b, b + 0.4) }); }
  });
  fx('whoosh', b, { gain: 0.3, dur: 1 }); }
// why Norway: iron
{ const L = 'So why did Germany even want Norway?', a = at('Iron.');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#55606b', '#3b4650');
    big(ctx, 'WHY NORWAY?', VW / 2, 300, 150, pop(lt, 0.1), { c: C.paper });
    if (t > a - 0.2) { const p = pop(t, a - 0.1); ctx.save(); ctx.translate(VW / 2, 680); ctx.scale(p, p); ctx.rotate(Math.sin(t * 1.4) * 0.05); inkStyle(ctx, 9); ctx.fillStyle = '#6d6a66'; ctx.beginPath(); ctx.moveTo(-170, 60); ctx.lineTo(-120, -90); ctx.lineTo(20, -130); ctx.lineTo(160, -60); ctx.lineTo(180, 70); ctx.lineTo(10, 120); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9a4f3e'; ctx.beginPath(); ctx.arc(-40, -20, 26, 0, TAU); ctx.arc(70, 30, 18, 0, TAU); ctx.fill(); ctx.restore(); txt(ctx, 'IRON ORE', VW / 2, 900, 80, { c: C.gold, a: p }); }
  }, { punch: 0.9 });
  fx('thud', at('Iron.'), { gain: 0.6, f: 60 }); }
{ const L = 'Swedish iron ore reached Germany', a = at('and German factories needed it');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 14, lat: 63, z: 30 }, { lon: 13, lat: 61, z: 32 }, () => ({ labels: ['nor', 'swe', 'ger'], cities: ['narvik', 'kiruna'] }), (cam) => {
      // rail line Kiruna -> Narvik, then ore ships south along the coast to Germany
      const k1 = proj(cam, 20.22, 67.86), n1 = proj(cam, 17.43, 68.44); ctx.save(); inkStyle(ctx, 10); ctx.setLineDash([22, 14]); ctx.beginPath(); ctx.moveTo(k1[0], k1[1]); ctx.lineTo(n1[0], n1[1]); ctx.stroke(); ctx.restore();
      mapArrow(ctx, cam, [[16.5, 68.6], [5, 63], [8.5, 54.5]], win(lt, 0.5, 3.0), C.brick, 26);
      // little ore train moving
      const u = (t * 0.3) % 1, tx = lerp(k1[0], n1[0], u), ty = lerp(k1[1], n1[1], u); ctx.fillStyle = C.ink; ctx.fillRect(tx - 18, ty - 12, 36, 24);
    });
    if (t > a - 0.2) { const p = pop(t, a); ctx.save(); ctx.translate(1550, 760); ctx.scale(p * 0.9, p * 0.9); factory(ctx, 0, 200, 1, '#8a7f6c', t); ctx.restore(); txt(ctx, 'tanks · guns · ships', 1550, 1000, 50, { f: F.kal, w: 700, a: p, st: C.paper, sw: 10 }); }
  });
  fx('tick', at(L) + 0.5, { gain: 0.3 }); }
// Narvik
{ const L = 'British, French and Polish troops landed', a = at('and at Narvik the Royal Navy sank ten', 'ten');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#9FB0B6', '#D4D6CC');
    // snowy mountains
    inkStyle(ctx, 7); for (const [mx, mw, mh] of [[200, 520, 420], [700, 600, 330], [1250, 640, 450], [1750, 520, 380]]) { ctx.fillStyle = '#6f7d84'; ctx.beginPath(); ctx.moveTo(mx - mw / 2, 660); ctx.lineTo(mx, 660 - mh); ctx.lineTo(mx + mw / 2, 660); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#EEF2F3'; ctx.beginPath(); ctx.moveTo(mx - mw * 0.16, 660 - mh * 0.68); ctx.lineTo(mx, 660 - mh); ctx.lineTo(mx + mw * 0.16, 660 - mh * 0.68); ctx.lineTo(mx + mw * 0.05, 660 - mh * 0.62); ctx.lineTo(mx - mw * 0.06, 660 - mh * 0.7); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    sea(ctx, 640, t, { top: '#7e949a', bot: '#5f7479' });
    ship(ctx, 700, 760, 0.8, { col: '#5d6670', flag: C.dusk }); ship(ctx, 1250, 860, 0.7, { col: '#5d6670', flag: C.dusk, flip: true });
    for (let i = 0; i < 3; i++) PX(ctx, ['bsol', 'fsolF', 'psol'][i], 200 + i * 150, 1030, 0.9, { walk: true, mouth: 'flat', seed: i }, t + i);
    const n = Math.round(10 * clamp((t - a + 0.3) / 1.6)); if (t > a - 0.4) { hud(ctx, 'GERMAN DESTROYERS SUNK', n, 1, bumpAt(t, a + 1.3), { w: 760 }); }
  });
  for (let i = 0; i < 10; i++) fx('tick', a - 0.3 + i * 0.16, { gain: 0.3, minor: true }); }
{ const L = 'But on land, the campaign fell apart.';
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'norsouth', { lon: 11, lat: 61.5, z: 70 }, () => ({ over: [{ k: 'nor', col: C.slateL, hatch: C.slate, p: win(lt, 0, 2.5), from: [10.7, 59.9], r: 9 }], labels: ['nor', 'swe'] }), (cam) => {
      mapArrow(ctx, cam, [[10.4, 62.5], [7, 63], [1, 60]], win(lt, 0.6, 2.2), C.dusk, 26);
    });
    stamp(ctx, 'RETREAT', 1500, 860, win(lt, 1.0, 1.3), { px: 90 });
  });
  fx('stamp', at(L) + 1.1, { gain: 0.4 }); }
// Parliament
function commons(ctx, t) {
  ctx.fillStyle = '#5b4a3a'; ctx.fillRect(0, 0, VW, VH); ctx.fillStyle = '#4a3a2c'; for (let i = 0; i < 12; i++) ctx.fillRect(i * 170, 0, 18, 520);
  for (let row = 0; row < 3; row++) { ctx.fillStyle = ['#4f6b4a', '#46613f', '#3d5636'][row]; ctx.fillRect(0, 560 + row * 140, VW, 110); ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(0, 660 + row * 140, VW, 12); }
  crowd(ctx, 640, 16, t, { seed: 4 }); crowd(ctx, 780, 14, t, { seed: 8, cheer: true });
}
{ const L = 'And back in London, people were furious.';
  sc(L, (ctx, t, lt) => { commons(ctx, t); big(ctx, 'THE NORWAY DEBATE', VW / 2, 200, 110, pop(lt, 0.2), { c: C.paper }); cap(ctx, 'House of Commons, 7–8 May 1940', win(lt, 1.5, 1.9)); });
  fx('buzz', at(L), { gain: 0.15, dur: 1.5 }); }
{ const L = 'One MP turned to Chamberlain', a = at('In the name of God, go.', 'go');
  sc(L, (ctx, t, lt) => {
    commons(ctx, t);
    PX(ctx, 'amy', 1400, 1080, 2.0, { mouth: t > a - 1.6 ? 'shout' : 'flat', brows: 'angry', armL: 'point', dir: -1, look: -1, talk: t < a - 1.6 }, t);
    PX(ctx, 'cha', 470, 1080, 1.8, { mouth: 'wavy', brows: 'worry', sweat: true, look: 1 }, t);
    if (t > a - 1.8) { big(ctx, '“IN THE NAME OF GOD,', VW / 2, 200, 96, pop(t, a - 1.7), { c: C.paper }); big(ctx, 'GO.”', VW / 2, 340, 150, pop(t, a - 0.1), { c: C.red }); }
    cap(ctx, 'Leo Amery MP, quoting Oliver Cromwell', win(lt, 0.8, 1.2));
  }, { punch: 5.6 });
  fx('impact', at('In the name of God, go.', 'go'), { gain: 0.45 }); }
{ const L = "Chamberlain's majority collapsed.", b = at('The obvious successor');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#BDB39A', '#7f735c', { fy: 860, panel: '#aaa48f' });
    // majority bar shrinking
    const k = eout(win(lt, 0.2, 1.4)); inkStyle(ctx, 8); ctx.fillStyle = C.white; rr(ctx, 260, 180, 1400, 120, 14); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.olive; rr(ctx, 270, 190, lerp(1380, 81 * 1380 / 213, k), 100, 10); ctx.fill(); txt(ctx, 'MAJORITY: ' + Math.round(lerp(213, 81, k)), 960, 240, 56, { c: C.ink });
    if (t < b - 0.1) PX(ctx, 'cha', 960, 1060, 2.1, { mouth: 'frown', brows: 'worry', sweat: true }, t);
    else { PX(ctx, 'hal', 760, 1060, 2.0, { mouth: 'flat', brows: 'up', armR: 'out', armL: 'out' }, t); bubble(ctx, 'No, thank you.', 1300, 560, 900, 640, pop(t, b + 0.6), { px: 70 }); tag(ctx, 'LORD HALIFAX', 1300, 760, { px: 44 }); }
  });
  fx('buzz', at(L) + 0.2, { gain: 0.2, dur: 1.0 }); fx('pop', b + 0.6, { gain: 0.4 }); }
{ const L = 'So it went to a sixty five year old politician', a = at('Winston Churchill.');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#2c3640', '#4a5761');
    const lit = win(t, a - 0.2, a + 0.4);
    // spotlight
    const g = ctx.createRadialGradient(960, 600, 50, 960, 600, 700); g.addColorStop(0, `rgba(234,223,200,${0.15 + 0.35 * lit})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    ctx.save(); if (lit < 1) { ctx.globalAlpha = 1; } PX(ctx, 'chu', 960, 1070, 2.3, { mouth: lit > 0.5 ? 'smirk' : 'flat', brows: lit > 0.5 ? 'angry' : 'flat', cigar: true, armR: 'hip', look: 0 }, t); ctx.restore();
    if (lit < 1) { ctx.fillStyle = `rgba(20,24,28,${0.85 * (1 - lit)})`; ctx.fillRect(0, 0, VW, VH); txt(ctx, '?', 960, 560, 300, { c: C.paper, a: 1 - lit }); }
    big(ctx, 'WINSTON CHURCHILL', VW / 2, 170, 110, pop(t, a), { c: C.gold });
    if (t < a) { txt(ctx, 'age 65 · not trusted · ran the navy in Norway', VW / 2, 950, 52, { f: F.kal, w: 700, c: C.paper, a: win(lt, 0.4, 0.8) }); }
  }, { punch: 6.0 });
  fx('riser', at(L) + 1.5, { gain: 0.3, dur: 4 }); fx('impact', at('Winston Churchill.'), { gain: 0.5 }); }
{ const L = 'He became Prime Minister on May the tenth', a = at(L, 'tenth');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#8E8676', '#5f574a', { fy: 860, stripes: true });
    // 10 Downing Street door
    inkStyle(ctx, 9); ctx.fillStyle = '#1f2326'; rr(ctx, 1240, 260, 360, 600, 10); ctx.fill(); ctx.stroke(); txt(ctx, '10', 1420, 380, 110, { c: C.white }); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(1420, 560, 22, 0, TAU); ctx.fill(); ctx.stroke();
    PX(ctx, 'chu', 640, 1060, 2.2, { mouth: 'smirk', brows: 'up', cigar: true, armR: 'wave', waveR: true, look: 1 }, t);
    stamp(ctx, '10 MAY 1940', 1420, 760, win(t, a, a + 0.25), { px: 64, col: C.red });
  });
  fx('stamp', at('He became Prime Minister on May the tenth', 'tenth'), { gain: 0.5 }); }
{ const L = 'And on that very same morning', a = at('the German army attacked in the west.', 'attacked');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'west40', 'lowc', () => ({ labels: ['ger', 'fra', 'bel', 'nld', 'lux'], cities: ['paris', 'brussels', 'rotterdam'] }), (cam) => {
      mapArrow(ctx, cam, [[7.2, 52.2], [6.0, 52.0], [4.8, 52.0]], win(t, a - 0.1, a + 0.7), C.slate, 30);
      mapArrow(ctx, cam, [[6.6, 51.0], [5.6, 50.9], [4.6, 50.85]], win(t, a + 0.1, a + 0.9), C.slate, 30);
      mapArrow(ctx, cam, [[6.8, 49.9], [6.2, 49.7], [5.6, 49.6]], win(t, a + 0.3, a + 1.1), C.slate, 26);
    });
    big(ctx, '10 MAY 1940', VW / 2, 170, 100, pop(t, a), { c: C.paper });
  }, { punch: 2.5 });
  fx('thud', at('the German army attacked in the west.', 'attacked'), { gain: 0.6, f: 55 }); fx('riser', at('And on that very same morning'), { gain: 0.3, dur: 2.5 }); }

kitExport({ timeOffset: 0, thumbnail: (ctx) => {
  museumScene(ctx, 3, 3);
  ctx.fillStyle = 'rgba(30,34,40,0.25)'; ctx.fillRect(0, 0, VW, VH);
  big(ctx, 'WW2 PART 2', 600, 170, 150, 1, { nopop: true, c: C.paper });
  ctx.save(); ctx.translate(560, 360); ctx.rotate(-0.04); inkStyle(ctx, 14); ctx.fillStyle = C.red; rr(ctx, -330, -80, 660, 160, 18); ctx.fill(); ctx.stroke(); txt(ctx, 'IN 6 WEEKS', 0, 6, 120, { c: C.white }); ctx.restore();
} });
