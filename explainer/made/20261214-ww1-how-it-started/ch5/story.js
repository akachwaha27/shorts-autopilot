// ===== WW1: How It Started (Zorbly) — Chapter 5: "Six Weeks to Paris" (August 1914) =====
// Built on kit.js (passed with build.js --pre). Our own script, drawings and jokes. Halftone Dossier look.
PH = __PH__;
DURATION = PH[PH.length - 1].e + 1.2;
CAST.fra = { outfit: C.blue, trim: C.white, hair: 'none', hat: 'beret', hatCol: '#2C3A50', stache: 'thin', name: 'FRANCE', tie: C.red };
CAST.rus = { outfit: C.green, trim: '#4a5e4c', hair: 'none', hat: 'ush', hatCol: '#5a5040', stache: 'big', stacheCol: '#4a3a2c', name: 'RUSSIA', buttons: true };
CAST.ger = { outfit: C.slate, trim: C.gold, hair: 'none', hat: 'pickel', hatCol: '#3a3d38', stache: 'up', name: 'GERMANY', buttons: true };
CAST.c5_schl = { outfit: '#6E7468', trim: C.gold, hair: 'bald', hairCol: '#e8e4da', hat: 'pickel', hatCol: '#3a3d38', stache: 'bushy', stacheCol: '#f2efe6', name: 'SCHLIEFFEN', buttons: true };

chapterOpen('Chapter 5', ['Six Weeks to Paris'], 'August 1914');

// ---------- chapter props ----------
const C5HOOK = [[6.9, 51.0], [2.2, 51.7], [2.5, 49.15]];
function c5_train(ctx, x, y, s = 1, o = {}) {
  const t = NOW; ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); inkStyle(ctx, 8);
  const nc = o.cars == null ? 2 : o.cars;
  for (let c = 0; c < nc; c++) { const cx = -330 - c * 400; ctx.fillStyle = o.carCol || '#5E4B3A'; rr(ctx, cx - 180, -250, 360, 200, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#4a3a2c'; rr(ctx, cx - 190, -270, 380, 30, 8); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 3; i++) { ctx.fillStyle = '#BFD0D2'; rr(ctx, cx - 162 + i * 120, -220, 84, 80, 8); ctx.fill(); ctx.stroke(); if (o.load) { ctx.fillStyle = o.load; ctx.beginPath(); ctx.ellipse(cx - 120 + i * 120, -186, 26, 10, 0, 0, TAU); ctx.fill(); ctx.stroke(); } }
    for (const wx of [cx - 110, cx + 110]) { ctx.fillStyle = '#2c2c2c'; ctx.beginPath(); ctx.arc(wx, -40, 40, 0, TAU); ctx.fill(); ctx.stroke(); ctx.save(); ctx.translate(wx, -40); ctx.rotate(o.moving ? t * 6 : 0); ctx.strokeStyle = C.grey; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(30, 0); ctx.moveTo(0, -30); ctx.lineTo(0, 30); ctx.stroke(); ctx.restore(); }
    ctx.strokeStyle = C.ink; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(cx + 180, -90); ctx.lineTo(cx + 220, -90); ctx.stroke(); ctx.lineWidth = 8; }
  ctx.fillStyle = o.locoCol || '#3a3d38'; rr(ctx, -130, -290, 170, 240, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#BFD0D2'; rr(ctx, -100, -260, 100, 80, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = o.locoCol || '#3a3d38'; rr(ctx, 40, -220, 300, 150, 60); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5a5d55'; rr(ctx, 250, -310, 50, 100, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.gold; ctx.fillRect(60, -160, 270, 14); ctx.strokeRect(60, -160, 270, 14);
  ctx.fillStyle = '#2c2c2c'; ctx.beginPath(); ctx.moveTo(340, -70); ctx.lineTo(400, -30); ctx.lineTo(340, -30); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (const wx of [-60, 110, 260]) { ctx.fillStyle = '#2c2c2c'; ctx.beginPath(); ctx.arc(wx, -40, wx === 110 ? 52 : 40, 0, TAU); ctx.fill(); ctx.stroke(); }
  if (o.smoke !== false) for (let i = 0; i < 7; i++) { const ph = (t * (o.moving ? 0.7 : 0.35) + i / 7) % 1; ctx.fillStyle = `rgba(90,88,82,${0.5 * (1 - ph)})`; ctx.beginPath(); ctx.arc(275 - ph * 420, -330 - ph * 170, 26 + ph * 60, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function c5_rails(ctx, y, t, speed = 0) { ctx.save(); ctx.fillStyle = '#8a7f6c'; ctx.fillRect(0, y, VW, VH - y); ctx.fillStyle = '#6b5a45'; for (let x = -((t * speed) % 90) - 90; x < VW + 90; x += 90) ctx.fillRect(x, y + 6, 50, 22); ctx.fillStyle = C.ink; ctx.fillRect(0, y, VW, 8); ctx.restore(); }
// stopwatch: frac = hand position (0..1 per lap), late = red overflow 0..1
function c5_stopwatch(ctx, x, y, r, frac, o = {}) {
  ctx.save(); ctx.translate(x, y); inkStyle(ctx, Math.max(6, r * 0.05));
  ctx.fillStyle = '#9aa0a0'; rr(ctx, -r * 0.16, -r * 1.32, r * 0.32, r * 0.24, 6); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -r * 1.05, r * 0.14, 0, TAU); ctx.stroke();
  ctx.fillStyle = 'rgba(36,31,28,0.3)'; ctx.beginPath(); ctx.arc(r * 0.06, r * 0.08, r, 0, TAU); ctx.fill();
  ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#F4EAD0'; ctx.beginPath(); ctx.arc(0, 0, r * 0.86, 0, TAU); ctx.fill(); ctx.stroke();
  if (o.late > 0) { ctx.fillStyle = 'rgba(179,54,42,0.55)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 0.86, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(o.late)); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle = C.ink; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.lineWidth = r * 0.03; ctx.beginPath(); ctx.moveTo(Math.sin(a) * r * 0.72, -Math.cos(a) * r * 0.72); ctx.lineTo(Math.sin(a) * r * 0.82, -Math.cos(a) * r * 0.82); ctx.stroke(); }
  if (o.label) { let px = r * 0.24; const w = tw(ctx, o.label, px); if (w > r * 1.2) px *= r * 1.2 / w; txt(ctx, o.label, 0, r * 0.36, px, { f: F.slab, c: o.lc || C.ink }); }
  const a = frac * TAU; ctx.strokeStyle = C.red; ctx.lineWidth = r * 0.05; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a) * r * 0.7, -Math.cos(a) * r * 0.7); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(0, 0, r * 0.07, 0, TAU); ctx.fill();
  ctx.restore();
}
// a little fort icon (screen space)
function c5_fort(ctx, x, y, s, p = 1, o = {}) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); const k = s * eback(clamp(p)); ctx.scale(k, k); inkStyle(ctx, 5); ctx.fillStyle = o.col || '#8a8676'; ctx.beginPath(); ctx.moveTo(-30, 20); ctx.lineTo(-30, -14); for (let i = 0; i < 4; i++) { ctx.lineTo(-30 + i * 16, -26); ctx.lineTo(-30 + i * 16 + 8, -26); ctx.lineTo(-30 + i * 16 + 8, -14); ctx.lineTo(-30 + i * 16 + 16, -14); } ctx.lineTo(30, -26); ctx.lineTo(30, 20); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.fillRect(-7, 0, 14, 20); if (o.fallen) cross(ctx, 0, 0, 30, o.fallen); ctx.restore(); }
// a mass of heads (a crowd block) for size comparisons
function c5_mass(ctx, x, y, cols, rows, gap, col, t, seed = 1) { const r = H.rng(seed); for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const hx = x + i * gap + (j % 2) * gap * 0.5 + (r() - 0.5) * 6, hy = y + j * gap * 0.8 + Math.sin(t * 5 + i + j * 2) * 2; ctx.fillStyle = C.skin; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(hx, hy, gap * 0.36, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(hx, hy - gap * 0.26, gap * 0.38, gap * 0.16, 0, 0, TAU); ctx.fill(); ctx.stroke(); } }
// a newspaper sheet with a headline
function c5_paper(ctx, x, y, s, rot, head, sub) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); inkStyle(ctx, 6); ctx.fillStyle = 'rgba(36,31,28,0.3)'; rr(ctx, -300 + 12, -380 + 14, 600, 760, 6); ctx.fill(); ctx.fillStyle = '#F2EAD6'; rr(ctx, -300, -380, 600, 760, 6); ctx.fill(); ctx.stroke(); txt(ctx, 'THE DAILY WORLD', 0, -330, 40, { f: F.slab, c: C.ink }); ctx.fillStyle = C.ink; ctx.fillRect(-270, -300, 540, 5); const lines = [].concat(head); lines.forEach((l, i) => { let px = 76; const w = tw(ctx, l, px); if (w > 520) px *= 520 / w; txt(ctx, l, 0, -230 + i * 86, px, { f: F.slab, c: C.ink }); }); if (sub) txt(ctx, sub, 0, -230 + lines.length * 86, 30, { f: F.mono, c: C.ink }); ctx.fillStyle = 'rgba(36,31,28,0.3)'; for (let i = 0; i < 9; i++) ctx.fillRect(-260 + (i % 2) * 275, 30 + Math.floor(i / 2) * 50, 240, 12); ctx.restore(); }

// ===== the plan =====
{ const L = 'Germany had a plan', a = at(L, 'plan'), b = at(L, 'years');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 6.5, lat: 50.3, z: 62 }, 'west14', () => ({ col: { ger14: C.slate, fra14: C.blue, bel: '#D9B78A' }, labels: ['ger14', 'fra14', 'bel'], cities: ['paris'] }), (cam) => {
      mapArrow(ctx, cam, C5HOOK, win(t, a - 0.1, a + 1.4), C.slate, 60);
    });
    stamp(ctx, 'TOP SECRET', 1500, 200, pop(t, a + 0.2), { px: 70, col: C.red, rot: 0.08 });
    if (t > b - 0.3) chip(ctx, 'IN THE WORKS SINCE 1905', win(t, b - 0.3, b), { col: C.slate, y: 960 });
  }, { punch: 1.0 });
  fx('whoosh', at(L, 'plan'), { gain: 0.35 }); fx('stamp', at(L, 'plan') + 0.2, { gain: 0.4 }); }

{ const L = 'It was named after an old general', a = at(L, 'old'), b = at(L, 'schlieffen');
  sc(L, (ctx, t, lt) => {
    mugshot(ctx, 'c5_schl', 'ALFRED VON SCHLIEFFEN', t, lt, { sub: 'ARMY CHIEF OF STAFF 1891–1906', p: { mouth: 'flat', brows: 'angry' } });
    if (t > a - 0.1) { txt(ctx, 'old general', 1460, 360, 60, { f: F.hand, c: C.red, a: win(t, a - 0.1, a + 0.2) }); ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(1380, 400); ctx.quadraticCurveTo(1300, 460, 1200, 520 * 1); ctx.stroke(); ctx.restore(); }
    if (t > b - 0.1) stamp(ctx, 'THE SCHLIEFFEN PLAN', 520, 260, pop(t, b + 0.1), { px: 56, col: C.red, rot: -0.07 });
  });
  fx('shutter', at(L) - 0.05, { gain: 0.45 }); fx('stamp', at(L, 'schlieffen') + 0.1, { gain: 0.4 }); }

{ const L = 'Russia is huge and slow.', a = at(L, 'huge'), b = at(L, 'slow'), c = at(L, 'weeks');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'twofront', { lon: 30, lat: 54, z: 22 }, () => ({ col: { rus: C.green, ger14: C.slate, fra14: C.blue }, labels: ['rus', 'ger14'] }), (cam) => {
      if (t > a) { const [x, y] = proj(cam, 40, 57); ctx.save(); ctx.globalAlpha = 0.3 * win(t, a, a + 0.4); dotsRadial(ctx, x, y, 520, C.gold, 24, 0.5); ctx.restore(); }
    });
    big(ctx, 'HUGE', 1300, 200, 140, pop(t, a - 0.1), { c: C.paper });
    if (t > b - 0.3) { ctx.save(); ctx.globalAlpha = win(t, b - 0.3, b); ctx.fillStyle = 'rgba(244,234,208,0.92)'; ctx.fillRect(0, 860, VW, 220); ctx.restore(); c5_rails(ctx, 1030, t, 4); c5_train(ctx, 260 + (t - b) * 30, 1030, 0.5, { cars: 3, carCol: '#4E6B48', moving: true }); txt(ctx, 'S L O W', 1100, 940, 64, { f: F.slab, c: C.ink, a: win(t, b, b + 0.3) }); }
    if (t > c - 0.1) stamp(ctx, 'WEEKS', 1580, 940, pop(t, c), { px: 70, col: C.red, rot: -0.06 });
  });
  fx('impact', at(L, 'huge'), { gain: 0.35 }); fx('stamp', at(L, 'weeks'), { gain: 0.4 }); }

{ const L = 'So hit France first.', a = at(L, 'hit'), b = at(L, 'hard'), c = at(L, 'fast'), d = at(L, 'six');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'euw14', 'west14', () => ({ col: { ger14: C.slate, fra14: C.blue, bel: '#D9B78A' }, labels: ['fra14', 'ger14'], cities: ['paris'] }), (cam) => {
      mapArrow(ctx, cam, C5HOOK, win(t, a - 0.1, a + 0.6), C.slate, 52);
    });
    stamp(ctx, 'HARD.', 360, 230, pop(t, b - 0.05), { px: 90, col: C.red, rot: -0.08 });
    stamp(ctx, 'FAST.', 360, 400, pop(t, c - 0.05), { px: 90, col: C.red, rot: 0.06 });
    if (t > d - 0.3) { const sp = eout(win(t, d - 0.3, d + 0.1)); ctx.save(); ctx.translate(1560, 760); ctx.scale(sp, sp); c5_stopwatch(ctx, 0, 0, 200, (t - d) * 0.6, { label: '6 WEEKS' }); ctx.restore(); }
  }, { punch: 1.0 });
  fx('impact', a, { gain: 0.4 }); fx('stamp', b, { gain: 0.45 }); fx('stamp', c, { gain: 0.45 }); fx('tick', d, { gain: 0.35 }); fx('tick', d + 0.5, { gain: 0.3 }); }

{ const L = 'Then put the whole army on trains', a = at(L, 'trains'), b = at(L, 'east'), c = at(L, 'russia');
  sc(L, (ctx, t, lt, s) => {
    const u = eio(win(t, a, c + 0.6));
    mapShot(ctx, t, lt, s, { lon: 6, lat: 50, z: 46 }, 'twofront', () => ({ col: { ger14: C.slate, fra14: C.blue, rus: C.green }, labels: ['fra14', 'ger14', 'rus'], lines: [{ pts: [[5.5, 49.8], [9, 50.6], [13.4, 52.5], [18, 53], [21, 53.4]], col: C.ink, w: 8, dash: [18, 12], p: u }] }), (cam) => {
      const P = [[5.5, 49.8], [9, 50.6], [13.4, 52.5], [18, 53], [21, 53.4]].map((q) => proj(cam, q[0], q[1])); const f = u * (P.length - 1), i = Math.min(P.length - 2, Math.floor(f)), k = f - i, x = lerp(P[i][0], P[i + 1][0], k), y = lerp(P[i][1], P[i + 1][1], k);
      if (t > a - 0.1) { ctx.save(); ctx.translate(x, y - 20); ctx.scale(0.18, 0.18); c5_train(ctx, 0, 0, 1, { cars: 2, carCol: C.slate, moving: true }); ctx.restore(); }
      if (t > c - 0.2) mapArrow(ctx, cam, [[19, 53.2], [22, 53.6], [25, 53.8]], win(t, c - 0.2, c + 0.5), C.slate, 40);
    });
    if (t > b - 0.1) big(ctx, 'RACE EAST!', 960, 170, 120, pop(t, b - 0.1), { c: C.paper });
  });
  fx('whoosh', at(L, 'trains'), { gain: 0.3 }); fx('whoosh', at(L, 'east'), { gain: 0.3 }); }

{ const L = 'Two enemies.', a = at(L, 'two'), b = at(L, 'one'), c = at(L, 'wrong');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.slate);
    PW(ctx, 'fra', 360, 1060, 1.6, { dir: 1, mouth: 'frown', brows: 'angry', armL: 'hip', armR: 'hip' }, t);
    PW(ctx, 'rus', 1560, 1060, 1.6, { dir: -1, mouth: 'frown', brows: 'angry', armL: 'hip', armR: 'hip' }, t + 1);
    const look = t > b + 0.6 ? 1 : -1;
    PW(ctx, 'ger', 960, 1060, 1.75, { dir: look, mouth: t > c ? 'wavy' : 'smirk', brows: t > c ? 'worry' : 'up', sweat: t > c, armR: 'point' }, t + 2);
    nameplate(ctx, '1', 360, 280, 70); nameplate(ctx, '2', 1560, 280, 70);
    big(ctx, 'TWO ENEMIES', 960, 140, 100, pop(t, a - 0.05), { c: C.paper });
    if (t > c - 0.4) bubble(ctx, 'What could go wrong?', 960, 330, 980, 430, pop(t, c - 0.5), { px: 46, thought: true });
  });
  fx('pop', a, { gain: 0.3 }); fx('pop', b, { gain: 0.3 }); fx('pop', c - 0.5, { gain: 0.3 }); }

// ===== around the forts, through Belgium =====
const C5FORTS = [[5.38, 49.16], [5.6, 48.9], [5.89, 48.68], [6.2, 48.42], [6.45, 48.17], [6.65, 47.9], [6.86, 47.64]];
{ const L = 'There was one problem.', a = at(L, 'problem'), b = at(L, 'french'), c = at(L, 'forts');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'west14', { lon: 5.6, lat: 48.6, z: 120 }, () => ({ col: { ger14: C.slate, fra14: C.blue, bel: '#D9B78A' }, labels: ['fra14', 'ger14'], cities: ['verdun', 'basel'], lines: [{ pts: [[5.9, 49.5], [6.4, 49.2], [7.1, 48.6], [7.0, 47.9], [7.2, 47.5]], col: C.red, w: 9, dash: [18, 12], p: win(t, b - 0.2, b + 0.6) }] }), (cam) => {
      C5FORTS.forEach((q, i) => { const [x, y] = proj(cam, q[0], q[1]); c5_fort(ctx, x - 30, y, 1.2, win(t, c - 0.4 + i * 0.1, c - 0.2 + i * 0.1)); });
    });
    big(ctx, 'ONE PROBLEM', 960, 170, 110, pop(t, a - 0.1), { c: C.paper });
    if (t > c - 0.1) chip(ctx, 'FORTS ALL ALONG THE BORDER', win(t, c, c + 0.3), { col: C.blue, y: 960 });
  });
  fx('pop', a, { gain: 0.3 }); for (let i = 0; i < 7; i++) fx('click', at(L, 'forts') - 0.4 + i * 0.1, { gain: 0.25, minor: true }); }

{ const L = 'So the plan went around them.', a = at(L, 'around'), b = at(L, 'belgium');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 5.6, lat: 48.6, z: 120 }, 'west14', () => ({ col: { ger14: C.slate, fra14: C.blue, bel: t > b ? '#E0A24A' : '#D9B78A' }, labels: ['fra14', 'ger14', 'bel'] }), (cam) => {
      C5FORTS.forEach((q) => { const [x, y] = proj(cam, q[0], q[1]); c5_fort(ctx, x - 20, y, 0.9, 1); });
      mapArrow(ctx, cam, [[7.0, 50.6], [4.0, 50.9], [3.2, 49.6]], win(t, a - 0.2, b + 0.5), C.slate, 44);
    });
    if (t > b - 0.1) big(ctx, 'THROUGH BELGIUM', 960, 170, 110, pop(t, b - 0.1), { c: C.paper });
  });
  fx('whoosh', at(L, 'around'), { gain: 0.35 }); fx('pop', at(L, 'belgium'), { gain: 0.35 }); }

{ const L = 'A giant right hook', a = at(L, 'hook'), b = at(L, 'paris');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'west14', { lon: 4.2, lat: 50.0, z: 88 }, () => ({ col: { ger14: C.slate, fra14: C.blue, bel: '#D9B78A' }, labels: ['fra14', 'ger14', 'bel'], cities: ['paris'] }), (cam) => {
      const p = win(t, a - 0.4, b + 0.2); mapArrow(ctx, cam, C5HOOK, p, C.slate, 64);
      // a boxing glove riding on the arrow head
      const P = C5HOOK.map((q) => proj(cam, q[0], q[1])), u = eout(clamp(p)), m = 1 - u, x = m * m * P[0][0] + 2 * m * u * P[1][0] + u * u * P[2][0], y = m * m * P[0][1] + 2 * m * u * P[1][1] + u * u * P[2][1];
      if (p > 0.05) { ctx.save(); ctx.translate(x, y + 40); ctx.rotate(Math.PI / 2 * u); inkStyle(ctx, 7); ctx.fillStyle = C.red; ctx.beginPath(); ctx.ellipse(0, 0, 70, 56, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(-30, -40, 30, 24, -0.4, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.white; ctx.fillRect(-100, -30, 34, 60); ctx.strokeRect(-100, -30, 34, 60); ctx.restore(); }
      if (t > b) { const [px, py] = proj(cam, ...CITY.paris); ctx.save(); ctx.globalAlpha = 0.4 * (1 - win(t, b, b + 1.2)); dotsRadial(ctx, px, py, 120 + 260 * win(t, b, b + 1.2), C.red, 18, 0.6); ctx.restore(); }
    });
    big(ctx, 'THE RIGHT HOOK', 960, 160, 110, pop(t, a - 0.1), { c: C.paper });
  }, { punch: 3.9 });
  fx('riser', at(L), { gain: 0.25, dur: 2.5 }); fx('impact', at(L, 'paris'), { gain: 0.5 }); }

{ const L = 'On August the fourth', a = at(L, 'fourth'), b = at(L, 'crossed'), c = at(L, 'stroll');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 4.2, lat: 50.0, z: 88 }, 'belg', () => ({ col: { ger14: C.slate, bel: '#D9B78A', fra14: hexmix(C.blue, C.land, 0.4) }, labels: ['bel', 'ger14'], cities: ['liege', 'brussels'] }), (cam) => {
      mapArrow(ctx, cam, [[6.6, 50.75], [6.0, 50.7], [5.4, 50.65]], win(t, b - 0.1, b + 0.8), C.slate, 46);
      for (let i = 0; i < 4; i++) if (t > b + i * 0.2) counter(ctx, cam, 6.6 + (i % 2) * 0.35, 50.4 + i * 0.18, C.slate, 1.1, 'inf', win(t, b + i * 0.2, b + i * 0.2 + 0.2));
    });
    chip(ctx, '4 AUGUST 1914', win(t, a - 0.1, a + 0.2), { col: C.slate });
    if (t > c - 0.2) { ctx.save(); ctx.translate(1450, 830); inkStyle(ctx, 7); ctx.fillStyle = C.paper; rr(ctx, -330, -90, 660, 180, 12); ctx.fill(); ctx.stroke(); ctx.restore(); txt(ctx, 'EXPECTED:', 1450, 790, 40, { f: F.mono, c: C.ink }); txt(ctx, 'AN EASY STROLL', 1450, 860, 64, { f: F.slab, c: C.slate }); }
  });
  fx('thud', at(L, 'crossed'), { gain: 0.4, f: 55 }); fx('pop', at(L, 'stroll') - 0.2, { gain: 0.3 }); }

sc('Belgium fought back.', (ctx, t, lt) => {
  printBg(ctx, '#D9C9A2', '#B8956A');
  for (let i = 0; i < 3; i++) PW(ctx, 'belsol', 560 + i * 400, 1060, 1.5, { dir: i === 2 ? -1 : 1, mouth: 'grit', brows: 'angry', armL: 'hip', armR: 'hip' }, t + i);
  big(ctx, 'BELGIUM FIGHTS BACK', 960, 190, 110, pop(t, at('Belgium fought back.', 'fought') - 0.1), { c: C.paper });
  stamp(ctx, 'NOT A STROLL', 960, 380, pop(t, at('Belgium fought back.', 'back')), { px: 64, col: C.red, rot: -0.05 });
}, { punch: 0.8 });
fx('stamp', at('Belgium fought back.', 'back'), { gain: 0.45 });

// ===== Liège =====
function c5_liege(ctx, t, nFort, fallen) {
  ctx.fillStyle = '#D8CBA6'; ctx.fillRect(0, 0, VW, VH); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat('#8a7a56', 20, 0.22, 0.79); ctx.globalAlpha = 0.6; ctx.fillRect(0, 0, VW, VH); ctx.restore();
  // the river Meuse
  ctx.strokeStyle = '#7F9AA4'; ctx.lineWidth = 46; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(300, 1100); ctx.bezierCurveTo(700, 760, 820, 620, 960, 540); ctx.bezierCurveTo(1100, 460, 1300, 300, 1640, -40); ctx.stroke(); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.globalAlpha = 0.5; ctx.stroke(); ctx.globalAlpha = 1;
  txt(ctx, 'River Meuse', 1360, 210, 40, { f: F.hand, c: '#3d5866' });
  // the city
  inkStyle(ctx, 7); ctx.fillStyle = '#B9A47A'; ctx.beginPath(); ctx.ellipse(960, 540, 150, 110, 0.3, 0, TAU); ctx.fill(); ctx.stroke(); txt(ctx, 'LIÈGE', 960, 540, 64, { f: F.slab, c: C.ink });
  // the ring
  ctx.save(); ctx.strokeStyle = 'rgba(36,31,28,0.4)'; ctx.lineWidth = 5; ctx.setLineDash([16, 12]); ctx.lineDashOffset = -t * 20; ctx.beginPath(); ctx.ellipse(960, 540, 430, 360, 0, 0, TAU); ctx.stroke(); ctx.restore();
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + 0.2, x = 960 + Math.cos(a) * 430, y = 540 + Math.sin(a) * 360; c5_fort(ctx, x, y, 1.5, nFort(i), { fallen: fallen(i) }); }
}
{ const L = 'The city of Liège', a = at(L, 'liège'), b = at(L, 'ringed'), c = at(L, 'twelve');
  sc(L, (ctx, t, lt) => {
    c5_liege(ctx, t, (i) => win(t, c - 0.4 + i * 0.07, c - 0.2 + i * 0.07), () => 0);
    if (t > c - 0.1) big(ctx, '12 FORTS', 1580, 900, 100, pop(t, c - 0.1), { c: C.paper });
    chip(ctx, 'BELGIUM · AUGUST 1914', win(t, a - 0.1, a + 0.2), { col: C.navy });
  });
  for (let i = 0; i < 12; i++) fx('click', at(L, 'twelve') - 0.4 + i * 0.07, { gain: 0.2, minor: true }); }

{ const L = 'It took them about eleven days', a = at(L, 'eleven'), b = at(L, 'days'), c = at(L, 'monster');
  sc(L, (ctx, t, lt) => {
    const day = Math.round(lerp(1, 11, eio(win(t, a - 0.2, b + 1.6))));
    c5_liege(ctx, t, () => 1, (i) => (i < Math.floor((day - 1) * 12 / 10) ? 1 : 0));
    ctx.save(); ctx.translate(250, 260); inkStyle(ctx, 8); ctx.fillStyle = C.paper; rr(ctx, -170, -120, 340, 240, 14); ctx.fill(); ctx.stroke(); txt(ctx, 'DAY', 0, -70, 44, { f: F.mono, c: C.ink }); txt(ctx, String(day), 0, 30, 130, { f: F.slab, c: C.red }); ctx.restore();
    if (t > c - 0.2) { ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = '#22252E'; ctx.fillRect(0, 760, VW, 320); ctx.restore(); howitzer(ctx, 1500, 1040, 0.9, 0); txt(ctx, 'MONSTER SIEGE GUNS', 700, 920, 70, { f: F.slab, c: C.gold, a: win(t, c - 0.2, c + 0.2) }); }
  });
  fx('count', at(L, 'eleven') - 0.2, { gain: 0.3, dur: 1.8 }); fx('thud', at(L, 'monster'), { gain: 0.5, f: 45 }); }

{ const L = 'howitzers so big', a = at(L, 'big'), b = at(L, 'pieces'), c = at(L, 'firing'), d = at(L, 'ton');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#BFC3B4', C.slate);
    ctx.fillStyle = '#8a7f6c'; ctx.fillRect(0, 900, VW, 180); ctx.fillStyle = C.ink; ctx.fillRect(0, 896, VW, 8);
    const rec = t > c ? Math.max(0, 1 - (t - c) * 2.5) : 0;
    howitzer(ctx, 760, 900, 2.0, rec);
    // a person for scale
    PW(ctx, 'gsol', 1720, 900, 0.85, { dir: -1, mouth: 'o', brows: 'up', eyes: 'wide' }, t);
    tag(ctx, 'FOR SCALE', 1720, 950);
    if (t > b - 0.2) { ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 7; ctx.setLineDash([22, 14]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.moveTo(500, 380); ctx.lineTo(540, 900); ctx.moveTo(900, 300); ctx.lineTo(880, 900); ctx.stroke(); ctx.restore(); stamp(ctx, 'MOVED IN PIECES', 700, 150, pop(t, b), { px: 60, col: C.red, rot: -0.05 }); }
    if (t > c) { const u = win(t, c, c + 1.2); ctx.save(); ctx.globalAlpha = 0.6 * (1 - u); ctx.fillStyle = '#8a8676'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(1360 + i * 40 + u * 200, 260 - u * 120 + Math.sin(i) * 40, 40 + u * 80, 0, TAU); ctx.fill(); } ctx.restore(); }
    if (t > d - 0.4) { ctx.save(); ctx.translate(1380, 560); ctx.rotate(-0.1); inkStyle(ctx, 7); ctx.fillStyle = '#6E7468'; ctx.beginPath(); ctx.moveTo(-60, 120); ctx.lineTo(-60, -60); ctx.quadraticCurveTo(0, -170, 60, -60); ctx.lineTo(60, 120); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); stamp(ctx, 'NEARLY A TONNE', 1380, 760, pop(t, d - 0.2), { px: 54, col: C.red, rot: 0.05 }); txt(ctx, 'ONE SHELL:', 1380, 380, 40, { f: F.mono, c: C.ink, a: win(t, d - 0.4, d - 0.1) }); }
  });
  fx('slap', at(L, 'pieces'), { gain: 0.35 }); fx('thud', at(L, 'firing'), { gain: 0.6, f: 40 }); fx('stamp', at(L, 'ton') - 0.2, { gain: 0.45 }); }

{ const L = 'Eleven days doesn', a = at(L, 'much'), b = at(L, 'stopwatch');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.red);
    c5_stopwatch(ctx, 960, 580, 320, lt * 0.35, { late: win(lt, 0.5, b - at(L) + 0.6) * 0.3, label: '6 WEEKS' });
    txt(ctx, '+11 DAYS', 1560, 420, 90, { f: F.slab, c: C.red, a: win(t, a - 0.3, a) });
    if (t > b - 0.1) stamp(ctx, 'BEHIND SCHEDULE', 960, 990, pop(t, b), { px: 70, col: C.red, rot: -0.04 });
  });
  for (let i = 0; i < 8; i++) fx('tick', at(L) + i * 0.6, { gain: 0.25, minor: true }); fx('stamp', at(L, 'stopwatch'), { gain: 0.45 }); }

// ===== civilians (quiet) =====
sc('As the German army pushed on', (ctx, t, lt) => {
  sombre(ctx, lt, [{ s: 'BELGIUM · AUGUST 1914', px: 50, f: F.mono, at: 0.05 }, { s: 'Towns were burned.', px: 80, at: at('As the German army pushed on', 'revenge') - at('As the German army pushed on') }, { s: 'Civilians were killed.', px: 80, at: at('As the German army pushed on', 'towns') - at('As the German army pushed on') + 0.3 }], { y: 380, draw: () => { ctx.save(); ctx.fillStyle = '#171a20'; for (let i = 0; i < 9; i++) { const x = 120 + i * 210, h = 120 + (i * 53) % 90; ctx.fillRect(x, 1080 - h, 170, h); ctx.beginPath(); ctx.moveTo(x - 10, 1080 - h); ctx.lineTo(x + 85, 1080 - h - 70); ctx.lineTo(x + 180, 1080 - h); ctx.fill(); } ctx.restore(); } });
}, { quiet: true, nopush: true });

sc('Historians estimate', (ctx, t, lt) => {
  const L = 'Historians estimate', b = at(L, 'civilians') - at(L), c = at(L, 'killed') - at(L);
  sombre(ctx, lt, [{ s: 'about', px: 60, f: F.mono, at: 0.1 }, { s: '6,500', px: 220, at: 0.5 }, { s: 'civilians', px: 80, at: b }, { s: 'in Belgium and France were killed that autumn', px: 46, f: F.mono, at: c - 0.3 }], { y: 300, draw: () => { const x = 960, y = 950; ctx.save(); ctx.fillStyle = 'rgba(255,220,140,0.12)'; ctx.beginPath(); ctx.arc(x, y - 70, 90, 0, TAU); ctx.fill(); ctx.fillStyle = '#E8E0CC'; ctx.fillRect(x - 16, y - 50, 32, 80); ctx.fillStyle = '#F2B03A'; ctx.beginPath(); ctx.ellipse(x, y - 66, 8, 16 + Math.sin(NOW * 7) * 2, 0, 0, TAU); ctx.fill(); ctx.restore(); } });
}, { quiet: true, nopush: true });

{ const L = 'Newspapers around the world', a = at(L, 'world'), b = at(L, 'neutral'), c = at(L, 'germany');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#BDB7A6', '#6b6f73', { a: 0.6 });
    c5_paper(ctx, 520, 560, 0.95, -0.07, ['BELGIUM', 'INVADED'], 'LONDON');
    c5_paper(ctx, 960, 540, 0.95 * win(t, a - 0.3, a), 0.03, ['TOWNS', 'BURNED'], 'NEW YORK');
    if (t > a + 0.2) c5_paper(ctx, 1400, 560, 0.95 * win(t, a + 0.2, a + 0.5), 0.08, ['NEUTRAL', 'NATIONS', 'OUTRAGED'], 'AMSTERDAM');
    if (t > c - 0.1) chip(ctx, 'OPINION TURNS AGAINST GERMANY', win(t, c - 0.1, c + 0.2), { col: C.slate, y: 960 });
  });
  fx('paper', at(L), { gain: 0.3 }); fx('paper', a, { gain: 0.3 }); fx('paper', a + 0.2, { gain: 0.3 }); }

// ===== Plan 17 =====
{ const L = 'Meanwhile, France had a plan too.', a = at(L, 'plan', 1), b = at(L, 'seventeen');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9A985', '#6f5a44', { fy: 900, stripes: true });
    PW(ctx, 'jof', 560, 1060, 1.65, { dir: 1, mouth: 'grin', brows: 'up', armR: 'fwd' }, t);
    doc14(ctx, 1240, 500, ['PLAN XVII'], 1, { s: 1.15, rot: 0.04, seal: C.blue });
    if (t > b - 0.1) big(ctx, '17', 1240, 600, 240, pop(t, b - 0.1), { c: C.blue });
    nameplate(ctx, 'GENERAL JOFFRE', 560, 220, 44);
  });
  fx('paper', at(L), { gain: 0.3 }); fx('impact', at(L, 'seventeen'), { gain: 0.4 }); }

{ const L = 'Forget Belgium.', a = at(L, 'forget'), b = at(L, 'charge'), c = at(L, 'alsace'), d = at(L, 'lorraine'), e = at(L, '1871');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'west14', 'alsace', () => ({ col: { ger14: C.slate, fra14: C.blue, bel: t > a ? '#B8B0A0' : '#D9B78A' }, over: [{ k: 'al', parent: 'ger14', col: C.slate, hatch: C.blue, p: win(t, c - 0.2, d + 0.3), from: [7.0, 48.5], r: 3 }], labels: ['al', 'fra14', 'ger14'], cities: ['strasbourg', 'metz'] }), (cam) => {
      mapArrow(ctx, cam, [[5.6, 48.2], [6.6, 48.5], [7.5, 48.6]], win(t, b - 0.1, b + 0.6), C.blue, 40);
      mapArrow(ctx, cam, [[5.6, 49.0], [6.2, 49.0], [6.9, 49.1]], win(t, b + 0.2, b + 0.8), C.blue, 40);
      mapArrow(ctx, cam, [[6.3, 47.6], [7.0, 47.7], [7.4, 47.9]], win(t, b + 0.4, b + 1.0), C.blue, 40);
    });
    if (t > a - 0.1) stamp(ctx, 'FORGET BELGIUM', 420, 200, pop(t, a), { px: 50, col: C.navy, rot: -0.07 });
    if (t > b - 0.1) big(ctx, 'CHARGE!', 1460, 180, 120, pop(t, b - 0.1), { c: C.paper });
    if (t > e - 0.3) chip(ctx, 'LOST IN 1871', win(t, e - 0.3, e), { col: C.ox, y: 960 });
  });
  fx('pop', a, { gain: 0.3 }); fx('whoosh', b, { gain: 0.35 }); fx('whoosh', b + 0.4, { gain: 0.3 }); }

{ const L = 'And the French soldiers charged in style.', a = at(L, 'style');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#B9C4BE', bot: '#E2D8C0', cy: 120 }); ctx.fillStyle = '#9DA48A'; ctx.fillRect(0, 760, VW, 320); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.green, 18, 0.26, 0.79); ctx.globalAlpha = 0.6; ctx.fillRect(0, 760, VW, 320); ctx.restore();
    const off = (t * 120) % 360;
    for (let i = -1; i < 6; i++) PW(ctx, 'fsol', i * 360 + off, 1010, 1.2, { dir: 1, walk: true, mouth: 'grin', brows: 'up', armR: 'fwd' }, t + i * 0.3);
    if (t > a - 0.2) { for (let i = 0; i < 8; i++) { const ph = (t * 1.5 + i / 8) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.translate(200 + i * 220, 600 - ph * 200); ctx.rotate(ph * 3); ctx.fillStyle = C.gold; ctx.fillRect(-4, -18, 8, 36); ctx.fillRect(-18, -4, 36, 8); ctx.restore(); } big(ctx, 'IN STYLE', 960, 190, 130, pop(t, a - 0.2), { c: C.paper }); }
  });
  fx('sparkle', at(L, 'style'), { gain: 0.35 }); }

{ const L = 'Bright blue coats.', a = at(L, 'blue'), b = at(L, 'red');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.blue);
    PW(ctx, 'fsol', 960, 1080, 2.1, { dir: 1, mouth: 'grin', brows: 'up', armL: 'hip', armR: 'hip' }, t);
    if (t > a - 0.1) { arrow(ctx, 380, 520, 760, 640, win(t, a - 0.1, a + 0.2), C.ink, 14); big(ctx, 'BLUE COAT', 340, 440, 80, pop(t, a - 0.1), { c: C.blue }); }
    if (t > b - 0.1) { arrow(ctx, 1560, 820, 1090, 990, win(t, b - 0.1, b + 0.2), C.ink, 14); big(ctx, 'RED TROUSERS', 1520, 740, 80, pop(t, b - 0.1), { c: C.red }); }
  });
  fx('pop', at(L, 'blue'), { gain: 0.35 }); fx('pop', at(L, 'red'), { gain: 0.35 }); }

{ const L = 'Very smart.', a = at(L, 'smart'), b = at(L, 'see');
  sc(L, (ctx, t, lt) => {
    // binocular view across a green field: one bright red spot
    ctx.fillStyle = '#9DA48A'; ctx.fillRect(0, 0, VW, VH); sky(ctx, t, { top: '#B9C4BE', bot: '#D8D2BE', h: 420 }); ctx.fillStyle = '#9DA48A'; ctx.fillRect(0, 420, VW, VH);
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.green, 18, 0.3, 0.79); ctx.globalAlpha = 0.6; ctx.fillRect(0, 420, VW, 660); ctx.restore();
    const x = 960 + Math.sin(t * 0.8) * 120; PW(ctx, 'fsol', x, 820, 0.9, { dir: 1, walk: true, mouth: 'grin' }, t);
    // binocular mask
    ctx.save(); ctx.beginPath(); ctx.rect(-200, -200, VW + 400, VH + 400); ctx.moveTo(1620, 560); ctx.arc(1220, 560, 400, 0, TAU); ctx.clip('evenodd'); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.rect(-200, -200, VW + 400, VH + 400); ctx.moveTo(1100, 560); ctx.arc(700, 560, 400, 0, TAU); ctx.fill('evenodd'); ctx.restore();
    if (t > b - 0.3) { ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(x, 720, 130, 160, 0, 0, TAU * eout(win(t, b - 0.3, b + 0.2))); ctx.stroke(); ctx.restore(); }
    stamp(ctx, 'VERY SMART', 480, 180, pop(t, a - 0.1), { px: 60, col: C.navy, rot: -0.06 });
    if (t > b - 0.1) stamp(ctx, 'VERY EASY TO SEE', 1440, 920, pop(t, b), { px: 60, col: C.red, rot: 0.05 });
  });
  fx('stamp', at(L, 'smart'), { gain: 0.35 }); fx('stamp', at(L, 'see'), { gain: 0.4 }); }

{ const L = 'The French generals believed', a = at(L, 'attack'), b = at(L, 'courage'), c = at(L, 'machine');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.blue);
    PW(ctx, 'jof', 380, 1060, 1.5, { dir: 1, mouth: 'shout', brows: 'angry', armR: 'up' }, t);
    if (t > a - 0.1) bubble(ctx, 'ATTACK!', 420, 230, 400, 420, pop(t, a - 0.1), { px: 70, f: F.slab });
    // a balance: COURAGE vs MACHINE GUNS (they are just labels)
    const tip = 0; ctx.save(); ctx.translate(1220, 640); inkStyle(ctx, 8); ctx.fillStyle = '#6b5a45'; ctx.fillRect(-14, 0, 28, 340); ctx.strokeRect(-14, 0, 28, 340); ctx.rotate(Math.sin(t * 1.4) * 0.04); ctx.fillRect(-420, -12, 840, 24); ctx.strokeRect(-420, -12, 840, 24);
    for (const [sx, lab, p, col] of [[-1, 'COURAGE', b, C.blue], [1, 'MACHINE GUNS', c, C.slate]]) { if (t < p - 0.15) continue; ctx.save(); ctx.translate(sx * 380, 10); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-110, 160); ctx.moveTo(0, 0); ctx.lineTo(110, 160); ctx.stroke(); ctx.fillStyle = '#9aa0a0'; ctx.fillRect(-130, 160, 260, 16); ctx.strokeRect(-130, 160, 260, 16); ctx.fillStyle = col; rr(ctx, -120, 50, 240, 110, 10); ctx.fill(); ctx.stroke(); let px = 40; const w = tw(ctx, lab, px); if (w > 220) px *= 220 / w; txt(ctx, lab, 0, 106, px, { f: F.slab, c: C.white }); ctx.restore(); }
    ctx.restore();
  });
  fx('pop', at(L, 'attack'), { gain: 0.35 }); fx('slap', at(L, 'courage') - 0.15, { gain: 0.3 }); fx('slap', at(L, 'machine') - 0.15, { gain: 0.3 }); }

sc('It didn\'t.', (ctx, t, lt) => {
  printBg(ctx, '#5d5a52', '#2c2c2c', { a: 0.7 });
  ctx.save(); ctx.translate(960, 600); inkStyle(ctx, 8); ctx.fillStyle = '#4a4238'; ctx.fillRect(-14, 0, 28, 340); ctx.strokeRect(-14, 0, 28, 340); const tip = eio(win(lt, 0, 0.6)) * 0.28; ctx.rotate(tip); ctx.fillRect(-420, -12, 840, 24); ctx.strokeRect(-420, -12, 840, 24);
  for (const [sx, lab, col] of [[-1, 'COURAGE', '#5a6a80'], [1, 'MACHINE GUNS', '#4a4e48']]) { ctx.save(); ctx.translate(sx * 380, 10); ctx.rotate(-tip); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-110, 160); ctx.moveTo(0, 0); ctx.lineTo(110, 160); ctx.stroke(); ctx.fillStyle = col; rr(ctx, -120, 50, 240, 110, 10); ctx.fill(); ctx.stroke(); let px = 40; const w = tw(ctx, lab, px); if (w > 220) px *= 220 / w; txt(ctx, lab, 0, 106, px, { f: F.slab, c: '#d8d2c4' }); ctx.restore(); }
  ctx.restore();
  txt(ctx, 'IT DIDN\'T.', 960, 260, 110, { f: F.slab, c: C.paper, a: win(lt, 0.2, 0.5) });
}, { quiet: true, nopush: true });
fx('thud', at('It didn\'t.') + 0.2, { gain: 0.35, f: 45 });

{ const L = 'On August the twenty-second', a = at(L, 'twentysecond'), b = at(L, 'twentyseven'), c = at(L, 'killed'), d = at(L, 'single');
  sc(L, (ctx, t, lt) => {
    const z = at(L);
    sombre(ctx, lt, [{ s: '22 AUGUST 1914', px: 54, f: F.mono, at: 0.05 }, { s: 'about', px: 56, f: F.mono, at: b - z - 0.5 }, { s: '27,000', px: 210, at: b - z }, { s: 'French soldiers were killed', px: 66, at: c - z - 0.6 }, { s: 'in a single day', px: 66, at: d - z - 0.2 }], { y: 230 });
  }, { quiet: true, nopush: true }); }

sc('It is still the deadliest day', (ctx, t, lt) => {
  sombre(ctx, lt, [{ s: 'Still the deadliest day', px: 80, at: 0.2 }, { s: 'in French military history.', px: 66, at: 1.2 }], { y: 330, draw: () => { for (let i = 0; i < 5; i++) { const x = 560 + i * 200, y = 930; ctx.save(); ctx.fillStyle = 'rgba(255,220,140,0.10)'; ctx.beginPath(); ctx.arc(x, y - 70, 70, 0, TAU); ctx.fill(); ctx.fillStyle = '#E8E0CC'; ctx.fillRect(x - 12, y - 50, 24, 70); ctx.fillStyle = '#F2B03A'; ctx.beginPath(); ctx.ellipse(x, y - 64, 7, 13 + Math.sin(NOW * 7 + i) * 2, 0, 0, TAU); ctx.fill(); ctx.restore(); } } });
}, { quiet: true, nopush: true });

// ===== the British =====
{ const L = 'Further north, a small British army', a = at(L, 'british'), b = at(L, 'landed');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'front', 'west14', () => ({ col: { gbr: C.khaki, fra14: C.blue, ger14: C.slate, bel: '#D9B78A' }, labels: ['gbr', 'fra14', 'bel'], cities: ['london', 'mons'] }), (cam) => {
      mapArrow(ctx, cam, [[0.6, 51.4], [2.4, 51.2], [3.9, 50.55]], win(t, a - 0.1, b + 0.3), C.khaki, 34);
      if (t > b) counter(ctx, cam, 3.7, 50.4, C.khaki, 0.9, 'inf', win(t, b, b + 0.2));
    });
    big(ctx, 'A SMALL BRITISH ARMY', 960, 160, 96, pop(t, a - 0.1), { c: C.paper });
  });
  fx('whoosh', at(L, 'british'), { gain: 0.3 }); fx('pop', at(L, 'landed'), { gain: 0.3 }); }

{ const L = 'About eighty thousand men', a = at(L, 'eighty'), b = at(L, 'tiny'), c = at(L, 'giant'), d = at(L, 'france'), e = at(L, 'germany');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.khaki);
    c5_mass(ctx, 140, 640, 5, 4, 46, C.khaki, t, 3);
    txt(ctx, 'BRITAIN', 240, 860, 54, { f: F.slab, c: C.ink }); big(ctx, '~80,000', 240, 560, 76, pop(t, a - 0.1), { c: C.khaki });
    if (t > d - 0.2) { ctx.save(); ctx.beginPath(); ctx.rect(560, 180, 640, 640); ctx.clip(); c5_mass(ctx, 580, 210, 14, 16, 46, C.blue, t, 5); ctx.restore(); txt(ctx, 'FRANCE', 880, 880, 54, { f: F.slab, c: C.blue, a: win(t, d - 0.2, d) }); }
    if (t > e - 0.2) { ctx.save(); ctx.beginPath(); ctx.rect(1240, 160, 600, 660); ctx.clip(); c5_mass(ctx, 1260, 190, 14, 17, 46, C.slate, t, 7); ctx.restore(); txt(ctx, 'GERMANY', 1540, 880, 54, { f: F.slab, c: C.slate, a: win(t, e - 0.2, e) }); }
    if (t > b - 0.1) stamp(ctx, 'TINY', 240, 420, pop(t, b), { px: 80, col: C.red, rot: -0.1 });
    if (t > c - 0.2 && t < d - 0.2) big(ctx, 'GIANT ARMIES', 1240, 500, 110, pop(t, c - 0.2), { c: C.paper });
  });
  fx('pop', at(L, 'eighty'), { gain: 0.3 }); fx('stamp', at(L, 'tiny'), { gain: 0.4 }); fx('whoosh', at(L, 'france') - 0.2, { gain: 0.3 }); fx('whoosh', at(L, 'germany') - 0.2, { gain: 0.3 }); }

{ const L = 'The story goes that the Kaiser', a = at(L, 'contemptible'), b = at(L, 'probably');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#C9B994', '#6f5a44', { fy: 900, panel: '#8a7656' });
    PW(ctx, 'wil', 560, 1060, 1.9, { dir: 1, mouth: t < b ? 'smirk' : 'flat', brows: 'angry', armR: 'point' }, t);
    bubble(ctx, '"A contemptible little army!"', 1240, 330, 800, 420, pop(t, a - 0.5), { px: 54 });
    if (t > b - 0.1) stamp(ctx, 'PROBABLY NEVER SAID', 1340, 840, pop(t, b), { px: 56, col: C.red, rot: -0.07 });
    chip(ctx, 'THE STORY GOES...', win(lt, 0, 0.3), { col: C.slate });
  });
  fx('pop', at(L, 'contemptible') - 0.5, { gain: 0.35 }); fx('stamp', at(L, 'probably'), { gain: 0.5 }); }

{ const L = 'They started calling themselves', a = at(L, 'old');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.khaki);
    for (let i = 0; i < 3; i++) { const x = 520 + i * 440; PW(ctx, 'bsol', x, 1060, 1.5, { dir: i === 2 ? -1 : 1, mouth: 'grin', brows: 'up', armL: 'hip', armR: 'hip' }, t + i);
      if (t > a - 0.2) { const p = eback(win(t, a - 0.2 + i * 0.12, a + i * 0.12 + 0.2)); ctx.save(); ctx.translate(x + 40, 800); ctx.scale(p, p); inkStyle(ctx, 5); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(-20, 40); ctx.lineTo(-30, 90); ctx.lineTo(-6, 76); ctx.lineTo(0, 40); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(20, 40); ctx.lineTo(30, 90); ctx.lineTo(6, 76); ctx.lineTo(0, 40); ctx.fill(); ctx.stroke(); txt(ctx, 'OLD', 0, -8, 20, { f: F.slab, c: C.ink }); txt(ctx, 'CONT.', 0, 14, 16, { f: F.slab, c: C.ink }); ctx.restore(); } }
    big(ctx, 'THE OLD CONTEMPTIBLES', 960, 180, 100, pop(t, a - 0.1), { c: C.gold });
  });
  fx('ding', at(L, 'old'), { gain: 0.4 }); }

{ const L = 'At the Belgian town of Mons', a = at(L, 'mons'), b = at(L, 'slowed'), c = at(L, 'retreat');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'west14', { lon: 3.7, lat: 50.2, z: 170 }, () => ({ col: { fra14: C.blue, ger14: C.slate, bel: '#D9B78A' }, labels: ['bel', 'fra14'], cities: ['mons', 'brussels'], lines: [{ pts: [[3.3, 50.45], [3.95, 50.43], [4.3, 50.38]], col: C.khaki, w: 16, p: win(t, a - 0.2, a + 0.4) }] }), (cam) => {
      const stop = t > b ? 0.55 + 0.05 * Math.sin(t * 6) : win(t, at(L), b) * 0.55;
      mapArrow(ctx, cam, [[4.3, 51.0], [4.0, 50.8], [3.8, 50.5]], Math.min(stop, 0.75), C.slate, 46);
      if (t > c - 0.2) mapArrow(ctx, cam, [[3.8, 50.3], [3.7, 50.0], [3.5, 49.7]], win(t, c - 0.2, c + 0.6), C.khaki, 34);
    });
    chip(ctx, 'MONS · 23 AUGUST 1914', win(t, a - 0.1, a + 0.2), { col: C.khaki });
    if (t > b - 0.1) stamp(ctx, 'SLOWED DOWN', 1500, 440, pop(t, b + 0.2), { px: 60, col: C.navy, rot: 0.06 });
    if (t > c - 0.1) stamp(ctx, 'RETREAT', 460, 820, pop(t, c), { px: 70, col: C.red, rot: -0.06 });
  });
  fx('thud', at(L, 'slowed'), { gain: 0.4, f: 55 }); fx('stamp', at(L, 'retreat'), { gain: 0.4 }); }

// ===== the east =====
{ const L = 'And then, a surprise.', a = at(L, 'surprise'), b = at(L, 'east');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'west14', 'east14', () => ({ col: { ger14: C.slate, rus: C.green, fra14: C.blue }, labels: ['ger14', 'rus', 'eprus'] }));
    big(ctx, 'SURPRISE!', 960, 200, 140, pop(t, a - 0.1), { c: C.gold });
    if (t > b - 0.1) big(ctx, 'OUT EAST', 960, 900, 90, pop(t, b - 0.1), { c: C.paper });
  });
  fx('whoosh', at(L), { gain: 0.35 }); fx('impact', at(L, 'surprise'), { gain: 0.4 }); }

{ const L = 'Russia had mobilised much faster', a = at(L, 'faster'), b = at(L, 'expected');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.green);
    // speed lines
    ctx.strokeStyle = 'rgba(36,31,28,0.35)'; ctx.lineWidth = 8; for (let i = 0; i < 10; i++) { const y = 300 + i * 70, x = (VW - ((t * 1400 + i * 300) % (VW + 600))); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 260, y); ctx.stroke(); }
    PW(ctx, 'rus', 980 + Math.sin(t * 3) * 30, 1060, 1.9, { dir: -1, walk: true, mouth: 'grit', brows: 'angry', lean: -0.15, armL: 'fwd', armR: 'fwd' }, t * 2);
    txt(ctx, 'RUSSIA', 980, 230, 70, { f: F.slab, c: C.ink });
    if (t > a - 0.1) stamp(ctx, 'FASTER', 420, 300, pop(t, a), { px: 90, col: C.green, rot: -0.08 });
    if (t > b - 0.1) stamp(ctx, 'THAN EXPECTED', 1500, 300, pop(t, b), { px: 64, col: C.red, rot: 0.06 });
  });
  fx('whoosh', at(L), { gain: 0.4 }); fx('stamp', at(L, 'faster'), { gain: 0.4 }); fx('stamp', at(L, 'expected'), { gain: 0.4 }); }

{ const L = 'Two Russian armies marched', a = at(L, 'two'), b = at(L, 'marched'), c = at(L, 'prussia');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 21.5, lat: 53.5, z: 60 }, 'east14', () => ({ col: { ger14: C.slate, rus: C.green }, over: [{ k: 'eprus', parent: 'ger14', col: hexmix(C.slate, C.gold, 0.35), p: win(t, c - 0.3, c + 0.3), from: [21, 54.2], r: 3 }], labels: ['eprus', 'rus', 'ger14'] }), (cam) => {
      mapArrow(ctx, cam, [[25.5, 55.0], [24, 54.6], [22.3, 54.5]], win(t, b - 0.2, b + 0.7), C.green, 44);
      mapArrow(ctx, cam, [[21.5, 52.0], [21, 52.8], [20.4, 53.4]], win(t, b, b + 0.9), C.green, 44);
      nameplate(ctx, '1ST ARMY', ...proj(cam, 25.6, 55.6), 30); nameplate(ctx, '2ND ARMY', ...proj(cam, 21.8, 51.6), 30);
    });
    chip(ctx, 'AUGUST 1914', win(t, a - 0.1, a + 0.2), { col: C.green });
  });
  fx('whoosh', at(L, 'marched'), { gain: 0.35 }); fx('whoosh', at(L, 'marched') + 0.2, { gain: 0.3 }); }

{ const L = 'Germany panicked', a = at(L, 'panicked'), b = at(L, 'pulled'), c = at(L, 'east');
  sc(L, (ctx, t, lt, s) => {
    const u = eio(win(t, b - 0.1, c + 0.4));
    mapShot(ctx, t, lt, s, 'east14', 'twofront', () => ({ col: { ger14: C.slate, rus: C.green, fra14: C.blue }, labels: ['ger14', 'fra14', 'rus'], lines: [{ pts: [[4, 49.6], [8.5, 50.3], [13.4, 52.5], [18, 53.6], [20.5, 53.8]], col: C.ink, w: 8, dash: [18, 12], p: u }] }), (cam) => {
      const P = [[4, 49.6], [8.5, 50.3], [13.4, 52.5], [18, 53.6], [20.5, 53.8]].map((q) => proj(cam, q[0], q[1])); const f = u * (P.length - 1), i = Math.min(P.length - 2, Math.floor(f)), k = f - i, x = lerp(P[i][0], P[i + 1][0], k), y = lerp(P[i][1], P[i + 1][1], k);
      if (t > b - 0.2) { ctx.save(); ctx.translate(x, y - 20); ctx.scale(0.18, 0.18); c5_train(ctx, 0, 0, 1, { cars: 2, carCol: C.slate, moving: true }); ctx.restore(); }
      for (let j = 0; j < 3; j++) counter(ctx, cam, 3.5 + j * 0.8, 49.3 + j * 0.3, C.slate, 0.9, 'inf', 1 - win(t, b + j * 0.2, b + j * 0.2 + 0.3));
    });
    big(ctx, 'PANIC!', 960, 170, 140, pop(t, a - 0.1), { c: C.red });
  });
  fx('buzz', at(L, 'panicked'), { gain: 0.35 }); fx('whoosh', at(L, 'pulled'), { gain: 0.3 }); }

{ const L = 'At Tannenberg', a = at(L, 'tannenberg'), b = at(L, 'august'), c = at(L, 'surrounded');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'east14', { lon: 20.2, lat: 53.6, z: 150 }, () => ({ col: { ger14: C.slate, rus: C.green }, labels: ['eprus'], cities: ['tannenberg'] }), (cam) => {
      const [x, y] = proj(cam, 20.5, 53.35);
      for (let j = 0; j < 4; j++) counter(ctx, cam, 20.3 + (j % 2) * 0.4, 53.2 + Math.floor(j / 2) * 0.25, C.green, 1.1);
      if (t > c - 0.3) { const p = eout(win(t, c - 0.3, c + 0.9)); ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 60; ctx.beginPath(); ctx.arc(x + 40, y, 300, -Math.PI / 2, -Math.PI / 2 + TAU * 0.92 * p); ctx.stroke(); ctx.strokeStyle = C.slate; ctx.lineWidth = 44; ctx.stroke(); ctx.restore(); if (p > 0.95) stamp(ctx, 'SURROUNDED', x + 40, y + 380, pop(t, c + 0.9), { px: 60, col: C.red }); }
    });
    chip(ctx, 'TANNENBERG · END OF AUGUST 1914', win(t, a - 0.1, a + 0.2), { col: C.slate });
  });
  fx('whoosh', at(L, 'surrounded') - 0.3, { gain: 0.35 }); fx('stamp', at(L, 'surrounded') + 0.9, { gain: 0.4 }); }

{ const L = 'and took around ninety thousand', a = at(L, 'ninety'), b = at(L, 'prisoners');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.slate);
    c5_mass(ctx, 160, 760, 36, 4, 46, '#5f6a4c', t, 11);
    const n = Math.round(lerp(5000, 90000, eio(win(t, at(L) - 0.1, a + 1.0))) / 1000) * 1000;
    big(ctx, '~' + n.toLocaleString('en-US'), 960, 360, 200, 1, { nopop: true, c: C.paper });
    txt(ctx, 'RUSSIAN PRISONERS', 960, 560, 80, { f: F.slab, c: C.ink, a: win(t, b - 0.2, b + 0.1) });
  });
  fx('count', at(L, 'ninety') - 0.3, { gain: 0.3, dur: 1.3 }); fx('ding', at(L, 'prisoners'), { gain: 0.35 }); }

{ const L = 'A huge German win.', a = at(L, 'win'), b = at(L, 'missing'), c = at(L, 'hook');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'twofront', 'west14', () => ({ col: { ger14: C.slate, fra14: C.blue, bel: '#D9B78A' }, labels: ['fra14', 'ger14', 'bel'], cities: ['paris'] }), (cam) => {
      // the right hook, drawn as two halves with a gap where the soldiers went
      const P = C5HOOK.map((q) => proj(cam, q[0], q[1])), q = (u) => { const m = 1 - u; return [m * m * P[0][0] + 2 * m * u * P[1][0] + u * u * P[2][0], m * m * P[0][1] + 2 * m * u * P[1][1] + u * u * P[2][1]]; };
      const gap = t > b - 0.2 ? win(t, b - 0.2, b + 0.4) : 0;
      ctx.save(); ctx.lineCap = 'butt'; for (const [u0, u1] of [[0, 0.42 - 0.1 * gap], [0.42 + 0.1 * gap, 0.97]]) { for (const [lw, col] of [[60, C.ink], [46, C.slate]]) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const [x, y] = q(lerp(u0, u1, i / 20)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } } ctx.restore();
      mapArrow(ctx, cam, [[2.48, 49.6], [2.5, 49.4], [2.5, 49.15]], 1, C.slate, 46);
      if (gap > 0) { const [x, y] = q(0.42); ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 8; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.arc(x, y, 110, 0, TAU); ctx.stroke(); ctx.restore(); stamp(ctx, 'MISSING', x + 40, y + 170, pop(t, b + 0.2), { px: 60, col: C.red, rot: 0.06 }); }
    });
    big(ctx, 'A HUGE GERMAN WIN', 960, 160, 96, pop(t, a - 0.1), { c: C.paper });
    if (t > b) big(ctx, '...BUT', 1500, 900, 90, pop(t, b - 0.6), { c: C.gold });
  });
  fx('ding', at(L, 'win'), { gain: 0.35 }); fx('glitch', at(L, 'missing'), { gain: 0.35 }); }

{ const L = 'By early September', a = at(L, 'september'), b = at(L, 'fifty'), c = at(L, 'paris');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'paris14', { lon: 2.9, lat: 49.05, z: 480 }, () => ({ col: { fra14: C.blue, ger14: C.slate, bel: '#D9B78A' }, cities: ['paris'], lines: [{ pts: [[0.8, 49.45], [1.8, 49.35], [2.6, 49.3], [3.4, 49.15], [4.2, 49.1], [5.0, 49.2]], col: C.slate, w: 26, p: win(lt, 0, 1.2) }] }), (cam) => {
      { const pts = [[0.8, 49.45], [1.8, 49.35], [2.6, 49.3], [3.4, 49.15], [4.2, 49.1], [5.0, 49.2]].map((q) => proj(cam, q[0], q[1])); ctx.save(); ctx.globalAlpha = 0.45 * win(lt, 0, 1.2); ctx.fillStyle = C.slate; ctx.beginPath(); ctx.moveTo(pts[0][0], -200); pts.forEach((q) => ctx.lineTo(q[0], q[1])); ctx.lineTo(pts[pts.length - 1][0], -200); ctx.closePath(); ctx.fill(); ctx.restore(); const [lx, ly] = proj(cam, 3.6, 49.5); txt(ctx, 'GERMAN ARMIES', lx, ly, 60, { f: F.slab, c: C.paper, st: C.ink, sw: 10, a: win(lt, 0.5, 1.0) }); txt(ctx, 'GERMAN ARMIES', lx, ly, 60, { f: F.slab, c: C.paper, a: win(lt, 0.5, 1.0) }); const [px_, py_] = proj(cam, 2.35, 48.86); txt(ctx, 'PARIS', px_ - 30, py_ + 70, 64, { f: F.slab, c: C.paper, st: C.ink, sw: 10 }); txt(ctx, 'PARIS', px_ - 30, py_ + 70, 64, { f: F.slab, c: C.paper }); }
      if (t > b - 0.2) { const [x0, y0] = proj(cam, 2.35, 48.86), [x1, y1] = proj(cam, 2.55, 49.3), u = eout(win(t, b - 0.2, b + 0.4)); ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 34; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, u), lerp(y0, y1, u)); ctx.stroke(); ctx.strokeStyle = C.gold; ctx.lineWidth = 24; ctx.stroke(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; for (let i = 0; i <= 10; i++) { const k = i / 10 * u, x = lerp(x0, x1, k), y = lerp(y0, y1, k); ctx.beginPath(); ctx.moveTo(x - 12, y); ctx.lineTo(x + 12, y); ctx.stroke(); } ctx.restore(); if (u > 0.9) { ctx.save(); ctx.translate((x0 + x1) / 2 + 60, (y0 + y1) / 2); inkStyle(ctx, 6); ctx.fillStyle = C.paper; rr(ctx, 0, -50, 300, 100, 10); ctx.fill(); ctx.stroke(); txt(ctx, '< 50 KM', 150, 2, 54, { f: F.slab, c: C.red }); ctx.restore(); } }
    });
    chip(ctx, 'EARLY SEPTEMBER 1914', win(t, a - 0.1, a + 0.2), { col: C.slate });
  }, { punch: 3.4 });
  fx('stroke', at(L, 'fifty') - 0.2, { gain: 0.35 }); fx('impact', at(L, 'paris'), { gain: 0.4 }); }

{ const L = 'The French government packed', a = at(L, 'packed'), b = at(L, 'bordeaux');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#B9C4BE', bot: '#E2D8C0', cy: 110 });
    c5_rails(ctx, 900, t, 0);
    c5_train(ctx, 1300 + Math.max(0, t - b) * 400, 900, 0.8, { cars: 2, carCol: C.navy, moving: t > b });
    // a station sign
    ctx.save(); ctx.translate(1300, 260); inkStyle(ctx, 7); ctx.fillStyle = C.navy; rr(ctx, -260, -50, 520, 100, 10); ctx.fill(); ctx.stroke(); txt(ctx, 'TO BORDEAUX', 0, 4, 56, { f: F.slab, c: C.white }); ctx.restore();
    // ministers hurrying with suitcases
    for (let i = 0; i < 3; i++) { const x = lerp(-200 + i * 180, 520 + i * 160, eio(win(lt, 0, 2.2))); PW(ctx, 'civm', x, 900, 0.95, { dir: 1, walk: lt < 2.2, hat: 'top', hatCol: C.ink, outfit: '#2f3136', mouth: 'o', brows: 'worry', sweat: true }, t + i); ctx.save(); ctx.translate(x + 60, 760); inkStyle(ctx, 5); ctx.fillStyle = [C.ox, '#5E6A4E', C.must][i]; rr(ctx, -50, -10, 100, 80, 8); ctx.fill(); ctx.stroke(); ctx.restore(); }
    tag(ctx, 'THE FRENCH GOVERNMENT', 520, 960);
    if (t > a - 0.1) stamp(ctx, 'PACKED', 420, 220, pop(t, a), { px: 70, col: C.red, rot: -0.06 });
  });
  fx('slap', at(L, 'packed'), { gain: 0.35 }); fx('bell', at(L, 'bordeaux'), { gain: 0.3 }); }

{ const L = 'Paris was about to fall.', a = at(L, 'fall');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#BFC3B4', C.red);
    eiffel(ctx, 360, 1080, 1.1);
    const sp = eout(win(lt, 0, 0.6)); ctx.save(); ctx.translate(1120, 560); ctx.rotate((1 - sp) * 6); ctx.scale(sp, sp); c5_paper(ctx, 0, 0, 1.1, -0.04, ['PARIS', 'ABOUT', 'TO FALL?'], 'SEPTEMBER 1914'); ctx.restore();
    if (t > a - 0.1) stamp(ctx, 'DANGER', 1580, 900, pop(t, a), { px: 70, col: C.red, rot: 0.08 });
  });
  fx('whoosh', at(L), { gain: 0.35 }); fx('stamp', at(L, 'fall'), { gain: 0.45 }); }

{ const L = 'Unless somebody found', a = at(L, 'thousand'), b = at(L, 'fast');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#2C3A50', '#4E6D8B', { a: 0.8 });
    clock(ctx, 560, 520, 260, 11, Math.floor(lt * 4) % 60);
    big(ctx, '?', 1320, 500, 420, 1, { nopop: true, c: C.gold, rot: Math.sin(t * 2) * 0.05 });
    if (t > a - 0.2) txt(ctx, 'A FEW THOUSAND MORE SOLDIERS', 960, 900, 64, { f: F.slab, c: C.paper, a: win(t, a - 0.2, a + 0.2) });
    if (t > b - 0.1) stamp(ctx, 'FAST.', 1560, 200, pop(t, b), { px: 110, col: C.red, rot: 0.08 });
  });
  for (let i = 0; i < 6; i++) fx('tock', at(L) + i * 0.7, { gain: 0.3, minor: true }); fx('stamp', at(L, 'fast'), { gain: 0.5 }); }

kitExport({ timeOffset: 875 });
