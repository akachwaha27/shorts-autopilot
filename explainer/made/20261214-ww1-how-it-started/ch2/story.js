// ===== WW1: How It Started (Zorbly) — Chapter 2: "The Powder Keg" (1908–1914) =====
// Built on kit.js. Halftone Dossier look. Own drawings, own jokes (only about absurd true details).
PH = __PH__;
DURATION = PH[PH.length - 1].e + 1.2;
CAST.rus = { outfit: C.green, trim: '#4a5e4c', hair: 'none', hat: 'ush', hatCol: '#5a5040', stache: 'big', stacheCol: '#4a3a2c', name: 'RUSSIA', buttons: true };
CAST.srb = { outfit: C.ox, trim: '#5e2a22', hair: 'none', hat: 'sajk', hatCol: '#4a2a22', stache: 'big', stacheCol: '#2b2622', name: 'SERBIA', buttons: true };
CAST.aut = { outfit: C.must, trim: C.white, hair: 'none', hat: 'cap', hatCol: '#8a6a2a', stache: 'bushy', stacheCol: '#eeeae0', name: 'AUSTRIA-HUNGARY', buttons: true };
CAST.ger = { outfit: C.slate, trim: C.gold, hair: 'none', hat: 'pickel', hatCol: '#3a3d38', stache: 'up', name: 'GERMANY', buttons: true };

chapterOpen('Chapter 2', ['The Powder Keg'], '1908 – 1914');

// ---------- chapter-2 props ----------
const c2_dimAll = (k, keep) => Object.fromEntries(Object.keys(COL14).map((key) => [key, keep && keep[key] ? keep[key] : hexmix(COL14[key], C.land, k)]));
// the "crowded house": 12 windows, a different little person in each
const C2_PEOPLES = [['GERMANS', 'civm', '#6E7468'], ['HUNGARIANS', 'civw', '#8E4B3A'], ['CZECHS', 'civm', '#4E6D8B'], ['POLES', 'civw', '#B3362A'], ['CROATS', 'civm', '#3E4A5C'], ['SERBS', 'civm', '#7D7660'], ['ITALIANS', 'civw', '#5E7A4A'],
  ['', 'civm', '#8a7f6c'], ['', 'civw', '#6a5a7a'], ['', 'civm', '#a07a3c'], ['', 'civw', '#4a6a6a'], ['', 'civm', '#7a4a4a']];
function c2_house(ctx, t, shown, o = {}) {
  const x0 = 960, top = 250, w = 1260, h = 780; inkStyle(ctx, 9);
  // roof
  ctx.fillStyle = '#8E4B3A'; ctx.beginPath(); ctx.moveTo(x0 - w / 2 - 60, top + 10); ctx.lineTo(x0, top - 190); ctx.lineTo(x0 + w / 2 + 60, top + 10); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.clip(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.ink, 16, 0.3, 0.79); ctx.globalAlpha = 0.4; ctx.fillRect(0, 0, VW, VH); ctx.restore();
  // chimney smoke
  ctx.fillStyle = '#6E5A44'; ctx.fillRect(x0 + 330, top - 170, 70, 120); ctx.strokeRect(x0 + 330, top - 170, 70, 120);
  for (let i = 0; i < 4; i++) { const ph = (t * 0.5 + i / 4) % 1; ctx.fillStyle = `rgba(120,116,108,${0.5 * (1 - ph)})`; ctx.beginPath(); ctx.arc(x0 + 365 + ph * 80, top - 190 - ph * 160, 22 + ph * 30, 0, TAU); ctx.fill(); }
  // body
  ctx.fillStyle = '#E3D6B6'; ctx.fillRect(x0 - w / 2, top, w, h); ctx.strokeRect(x0 - w / 2, top, w, h);
  ctx.save(); ctx.beginPath(); ctx.rect(x0 - w / 2, top, w, h); ctx.clip(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.must, 20, 0.3, 0.79); ctx.globalAlpha = 0.5; ctx.fillRect(0, 0, VW, VH); ctx.restore();
  // sign on the roof
  ctx.fillStyle = C.must; rr(ctx, x0 - 330, top - 110, 660, 80, 8); ctx.fill(); ctx.stroke(); txt(ctx, 'AUSTRIA-HUNGARY', x0, top - 68, 50, { f: F.slab, c: C.ink });
  // 12 windows, 4 x 3
  for (let i = 0; i < 12; i++) {
    const c = i % 4, r = Math.floor(i / 4), wx = x0 + (c - 1.5) * 290, wy = top + 70 + r * 235, ww = 200, wh = 160;
    ctx.fillStyle = '#9FB0B4'; ctx.fillRect(wx - ww / 2, wy, ww, wh);
    const p = shown(i);
    if (p > 0) { ctx.save(); ctx.beginPath(); ctx.rect(wx - ww / 2, wy, ww, wh); ctx.clip(); const [lab, who, col] = C2_PEOPLES[i], u = eout(clamp(p * 1.5));
      const lean = o.out ? Math.sin(t * 6 + i) * 0.08 : 0;
      PW(ctx, who, wx + (o.out ? Math.sin(t * 3 + i) * 10 : 0), wy + wh + 230 - u * 100 - (o.out ? 30 : 0), 0.62, { outfit: col, noShadow: true, mouth: o.out ? 'shout' : (i % 3 ? 'smile' : 'flat'), brows: o.out ? 'angry' : null, armR: o.out ? 'up' : 'down', armL: o.out && i % 2 ? 'up' : 'down', rot: lean, talk: !!o.talk }, t + i * 0.7);
      ctx.restore(); }
    inkStyle(ctx, 8); ctx.strokeRect(wx - ww / 2, wy, ww, wh); ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx, wy + wh * 0.35); ctx.stroke();
    ctx.fillStyle = '#7a5a3c'; ctx.fillRect(wx - ww / 2 - 14, wy + wh, ww + 28, 16); ctx.strokeRect(wx - ww / 2 - 14, wy + wh, ww + 28, 16);
    if (p > 0 && C2_PEOPLES[i][0] && !o.notags) tag(ctx, C2_PEOPLES[i][0], wx, wy + wh + 40, { px: 28, col: C.navy });
  }
  if (o.over) o.over(x0, top, w, h);
}
// hooded silhouette for the cellar
function c2_hood(ctx, x, y, s, t, i) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 1.4 + i) * 4); ctx.scale(s, s); ctx.rotate(Math.sin(t * 0.9 + i * 2) * 0.03);
  ctx.fillStyle = '#15171b'; ctx.strokeStyle = '#000'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-150, 0); ctx.quadraticCurveTo(-140, -260, -70, -330); ctx.quadraticCurveTo(0, -470, 70, -330); ctx.quadraticCurveTo(140, -260, 150, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#05060a'; ctx.beginPath(); ctx.ellipse(0, -340, 46, 58, 0, 0, TAU); ctx.fill();
  ctx.restore();
}
function c2_candle(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const g = ctx.createRadialGradient(0, -150, 10, 0, -150, 520); g.addColorStop(0, `rgba(255,214,140,${0.42 + 0.06 * Math.sin(t * 13)})`); g.addColorStop(1, 'rgba(255,214,140,0)'); ctx.fillStyle = g; ctx.fillRect(-600, -700, 1200, 1000);
  inkStyle(ctx, 5); ctx.fillStyle = '#EDE3C8'; rr(ctx, -22, -120, 44, 120, 6); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -120); ctx.lineTo(0, -136); ctx.stroke();
  const fl = Math.sin(t * 17) * 3; ctx.fillStyle = C.gold; ctx.beginPath(); ctx.ellipse(fl * 0.5, -160, 14 + fl * 0.3, 30, Math.sin(t * 7) * 0.1, 0, TAU); ctx.fill(); ctx.fillStyle = '#FFF2C0'; ctx.beginPath(); ctx.ellipse(0, -152, 6, 14, 0, 0, TAU); ctx.fill(); ctx.restore();
}
function c2_hand(ctx, x, y, s, rot, col = C.ink) { // a hand-print, ink stamp
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 40, 110, 125, 0, 0, TAU); ctx.fill();
  const f = [[-95, -40, 26, 95, -0.35], [-42, -95, 26, 110, -0.1], [10, -108, 26, 118, 0.02], [60, -92, 25, 105, 0.14], [128, 20, 26, 80, 0.9]];
  for (const [fx_, fy, rw, rh, a] of f) { ctx.save(); ctx.translate(fx_, fy); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(0, 0, rw, rh * 0.62, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function c2_bee(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 4) * 0.2); inkStyle(ctx, 5);
  ctx.fillStyle = 'rgba(230,240,245,0.85)'; const fl = Math.sin(t * 60) * 0.4; ctx.save(); ctx.rotate(-0.4 + fl); ctx.beginPath(); ctx.ellipse(-10, -40, 22, 36, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); ctx.save(); ctx.rotate(0.4 - fl); ctx.beginPath(); ctx.ellipse(10, -40, 22, 36, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.fillStyle = C.gold; ctx.beginPath(); ctx.ellipse(0, 0, 46, 32, 0, 0, TAU); ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = C.ink; for (const sx of [-14, 12]) ctx.fillRect(sx, -40, 12, 80); ctx.restore(); ctx.beginPath(); ctx.ellipse(0, 0, 46, 32, 0, 0, TAU); ctx.stroke();
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(40, -6, 5, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(-46, 0); ctx.lineTo(-62, 4); ctx.lineTo(-46, 8); ctx.fill(); ctx.restore();
}
function c2_ledger(ctx, x, y, s, n, rot = 0) { // open hunting book filled with tally marks
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); inkStyle(ctx, 7);
  ctx.fillStyle = 'rgba(36,31,28,0.3)'; rr(ctx, -420 + 14, -280 + 16, 840, 560, 14); ctx.fill(); ctx.fillStyle = '#6E3A2C'; rr(ctx, -420, -280, 840, 560, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#F4EAD0'; rr(ctx, -400, -262, 390, 524, 6); ctx.fill(); ctx.stroke(); rr(ctx, 10, -262, 390, 524, 6); ctx.fill(); ctx.stroke();
  txt(ctx, 'HUNTING LOG', -205, -222, 34, { f: F.slab, c: C.ink }); txt(ctx, 'VOL. 37', 205, -222, 30, { f: F.mono, c: C.ink });
  ctx.strokeStyle = C.ink; ctx.lineWidth = 3.5; let k = 0;
  for (let pg = 0; pg < 2; pg++) for (let row = 0; row < 9 && k < n; row++) for (let g = 0; g < 5 && k < n; g++, k++) {
    const gx = (pg ? 40 : -370) + g * 70, gy = -180 + row * 48; ctx.beginPath(); for (let j = 0; j < 4; j++) { ctx.moveTo(gx + j * 11, gy); ctx.lineTo(gx + j * 11 + 2, gy + 34); } ctx.moveTo(gx - 6, gy + 26); ctx.lineTo(gx + 44, gy + 6); ctx.stroke(); }
  ctx.restore();
}
function c2_cal(ctx, x, y, s, o = {}) { // tear-off calendar page 28 JUNE 1914
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) + Math.sin(NOW * 1.1) * 0.01); ctx.scale(s, s); inkStyle(ctx, 8);
  ctx.fillStyle = 'rgba(36,31,28,0.3)'; rr(ctx, -260 + 14, -320 + 16, 520, 640, 12); ctx.fill(); ctx.fillStyle = C.white; rr(ctx, -260, -320, 520, 640, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.red; rr(ctx, -260, -320, 520, 140, 12); ctx.fill(); ctx.stroke(); txt(ctx, 'JUNE', 0, -248, 84, { f: F.slab, c: C.white, ls: 10 });
  for (let i = 0; i < 6; i++) { ctx.fillStyle = '#8a8676'; ctx.beginPath(); ctx.arc(-200 + i * 80, -320, 16, 0, TAU); ctx.fill(); ctx.stroke(); }
  txt(ctx, '28', 0, 40, 300, { f: F.slab, c: C.ink }); txt(ctx, 'SUNDAY · 1914', 0, 250, 44, { f: F.mono, c: C.ink });
  ctx.restore();
}
function c2_sil(ctx, x, y, s, t, i) { // a dark waiting figure, hands in pockets
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 1.2 + i * 1.7) * 0.025); ctx.fillStyle = '#1d1f24'; ctx.strokeStyle = '#0b0c0f'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(-30, -150); ctx.lineTo(30, -150); ctx.lineTo(34, 0); ctx.lineTo(8, 0); ctx.lineTo(0, -90); ctx.lineTo(-8, 0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-60, -150); ctx.quadraticCurveTo(-66, -290, 0, -300); ctx.quadraticCurveTo(66, -290, 60, -150); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -340, 44, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, -372, 54, 16, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, -392, 38, 26, 0, Math.PI, TAU); ctx.fill();
  ctx.restore();
}
// rough outline of the South Slav dream (Slovenia, Croatia, Bosnia, Serbia, Montenegro)
const C2_DREAM = [[13.6, 45.5], [14.6, 46.4], [16.3, 46.6], [17.6, 46.0], [18.9, 45.9], [20.3, 46.1], [21.5, 45.2], [22.6, 44.3], [22.9, 42.9], [22.4, 41.4], [20.6, 41.0], [19.3, 41.9], [18.5, 42.4], [17.0, 43.1], [15.2, 44.2], [13.6, 45.0], [13.6, 45.5]];

function c2_mug(ctx, who, name, t, lt, sub, o = {}) { mugshot(ctx, who, name, t, lt, Object.assign({}, o)); if (sub) { const px = 38, w = tw(ctx, sub, px, F.mono) + 50; ctx.save(); ctx.translate(VW / 2, 120); ctx.fillStyle = C.ink; rr(ctx, -w / 2, -px * 0.8, w, px * 1.6, 6); ctx.fill(); txt(ctx, sub, 0, 2, px, { f: F.mono, c: C.paper }); ctx.restore(); } }
// ================= SCENES =================
{ const L = 'Meet Austria-Hungary.', a = at(L, 'austriahungary'), b = at('On the map', 'huge'), c = at('On the map', 'second');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'eu14', { lon: 17, lat: 47.6, z: 46 }, () => ({ col: c2_dimAll(0.6, { ah: C.must }), over: [{ k: 'ah', col: C.gold, a: t > b ? 0.25 + 0.15 * Math.sin(t * 6) : 0 }], labels: ['ah', 'rus', 'ger14', 'ita', 'ser'], cities: ['vienna', 'budapest'] }), (cam) => {
      if (t > b - 0.1) { const [x, y] = proj(cam, 18, 47.6); ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 9; ctx.setLineDash([22, 14]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.ellipse(x, y, 14 * cam.z * eout(win(t, b - 0.1, b + 0.5)), 8 * cam.z * eout(win(t, b - 0.1, b + 0.5)), -0.15, 0, TAU); ctx.stroke(); ctx.restore(); }
    });
    big(ctx, 'AUSTRIA-HUNGARY', VW / 2, 140, 120, pop(t, a - 0.1), { c: C.gold });
    if (t > c - 0.1) stamp(ctx, 'No. 2 IN SIZE', 1560, 900, pop(t, c), { px: 64, col: C.red, rot: -0.08, fill: 'rgba(250,243,225,0.85)' });
    if (t > c + 0.4) txt(ctx, '(only Russia was bigger)', 1560, 990, 38, { f: F.hand, c: C.ink, a: win(t, c + 0.4, c + 0.8) });
  }, { punch: 1.6 });
  fx('impact', a, { gain: 0.45 }); fx('stroke', b, { gain: 0.3 }); fx('stamp', c, { gain: 0.45 }); }

{ const L = 'But inside, it was a crowded house.', L2 = 'Germans, Hungarians', a = at(L, 'crowded');
  const words = ['germans', 'hungarians', 'czechs', 'poles', 'croats', 'serbs', 'italians'].map((w) => at(L2, w)), more = at(L2, 'more');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#BFC3B4', C.must, { r: 1100 });
    ctx.fillStyle = '#8A9A6A'; ctx.fillRect(0, 1030, VW, 50);
    c2_house(ctx, t, (i) => i < 7 ? win(t, words[i] - 0.15, words[i] + 0.25) : win(t, more - 0.1 + (i - 7) * 0.08, more + 0.3 + (i - 7) * 0.08), { notags: false });
    if (t < words[0]) big(ctx, 'A CROWDED HOUSE', VW / 2, 990, 90, pop(t, a - 0.1), { c: C.paper });
    if (t > more) big(ctx, '...AND MORE!', 1650, 980, 70, pop(t, more), { c: C.gold, rot: -0.05 });
  }, { punch: 2.2 });
  words.forEach((w) => fx('pop', w - 0.1, { gain: 0.3, minor: true })); fx('pop', more, { gain: 0.35 }); }

{ const L = 'A dozen peoples.', a = at(L, 'peoples'), b = at(L, 'languages'), c = at(L, 'emperor');
  const hello = ['Guten Tag', 'Jó napot', 'Dobrý den', 'Dzień dobry', 'Dobar dan', 'Buongiorno'];
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.must);
    exhibit(ctx, 360, 520, 500, 600, 'A', pop(t, Math.min(a - 0.15, at(L) - 0.1)), (c2, w, h) => { c2.fillStyle = '#D6C9A6'; c2.fillRect(-w / 2, -h / 2, w, h); for (let i = 0; i < 12; i++) { const cx = -165 + (i % 4) * 110, cy = -230 + Math.floor(i / 4) * 125; PW(c2, i % 2 ? 'civw' : 'civm', cx, cy + 150, 0.32, { outfit: C2_PEOPLES[i][2], noShadow: true, mouth: 'smile' }, t + i); } }, { label: '12 PEOPLES', rot: -0.04 });
    exhibit(ctx, 960, 500, 500, 600, 'B', pop(t, b - 0.15), (c2, w, h) => { c2.fillStyle = '#D6C9A6'; c2.fillRect(-w / 2, -h / 2, w, h); hello.forEach((s, i) => { const yy = -220 + i * 64, xx = (i % 2 ? 50 : -50) + Math.sin(t * 2 + i) * 6; c2.fillStyle = C.white; c2.strokeStyle = C.ink; c2.lineWidth = 4; rr(c2, xx - 140, yy - 26, 280, 52, 20); c2.fill(); c2.stroke(); txt(c2, s, xx, yy + 2, 32, { f: F.hand, c: C.ink }); }); }, { label: '12 LANGUAGES', rot: 0.03 });
    exhibit(ctx, 1560, 520, 500, 600, 'C', pop(t, c - 0.15), (c2, w, h) => { c2.fillStyle = '#D6C9A6'; c2.fillRect(-w / 2, -h / 2, w, h); PW(c2, 'fj', 0, 200, 0.8, { mouth: 'flat', brows: 'worry' }, t); txt(c2, '1', 150, -200, 90, { f: F.slab, c: C.ox }); }, { label: 'OLD EMPEROR', rot: -0.02 });
  });
  for (const w of [a, b, c]) fx('slap', w - 0.1, { gain: 0.4 }); }

{ const L = 'Franz Joseph had been on the throne', a = at(L, '1848');
  sc(L, (ctx, t, lt) => {
    c2_mug(ctx, 'fj', 'EMPEROR FRANZ JOSEPH', t, lt, 'EMPEROR OF AUSTRIA-HUNGARY', { p: { mouth: 'flat', brows: 'worry' } });
    if (t > a - 0.15) stamp(ctx, 'SINCE 1848', 1520, 300, pop(t, a - 0.1), { px: 90, col: C.red, rot: 0.1 });
  });
  fx('shutter', at(L) - 0.05, { gain: 0.5 }); fx('stamp', a, { gain: 0.45 }); }

{ const L = 'That\'s sixty-six years', a = at(L, 'sixtysix'), b = at(L, '1914');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.must);
    // a throne with a cobweb, and a calendar flipping
    const yr = Math.round(lerp(1848, 1914, eio(win(lt, 0.1, b - at(L) + 0.3))));
    ctx.save(); ctx.translate(520, 980); inkStyle(ctx, 9); ctx.fillStyle = '#8E2F2A'; rr(ctx, -190, -620, 380, 520, 30); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.gold; rr(ctx, -230, -260, 460, 120, 14); ctx.fill(); ctx.stroke(); ctx.fillRect(-200, -140, 40, 140); ctx.strokeRect(-200, -140, 40, 140); ctx.fillRect(160, -140, 40, 140); ctx.strokeRect(160, -140, 40, 140); ctx.restore();
    PW(ctx, 'fj', 520, 860, 1.2, { mouth: 'flat', noShadow: true, eyes: lt > 2.4 ? 'shut' : null }, t);
    ctx.strokeStyle = 'rgba(250,250,250,0.7)'; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(330, 360); ctx.lineTo(330 + Math.cos(i * 0.3) * 130, 360 + Math.sin(i * 0.3) * 130); ctx.stroke(); } for (let r = 30; r < 130; r += 30) { ctx.beginPath(); ctx.arc(330, 360, r, 0, 1.6); ctx.stroke(); }
    big(ctx, String(yr), 1300, 360, 220, 1, { nopop: true, c: C.paper });
    big(ctx, '66 YEARS', 1300, 680, 170, pop(t, a), { c: C.gold });
  }, { punch: 1.2 });
  fx('count', at(L), { gain: 0.3, dur: 1.4, minor: true }); fx('ding', b, { gain: 0.4 }); }

{ const L = 'He\'d lost his brother', a = at(L, 'brother'), b = at(L, 'son'), c = at(L, 'wife'), d = at(L, 'five');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9A985', '#6f5a44', { fy: 880, stripes: true });
    // dawn window
    inkStyle(ctx, 9); const g = ctx.createLinearGradient(0, 160, 0, 560); g.addColorStop(0, '#3E4A6C'); g.addColorStop(1, '#E8B27A'); ctx.fillStyle = g; ctx.fillRect(1380, 160, 380, 400); ctx.strokeRect(1380, 160, 380, 400);
    ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(1570, 560 - win(lt, 0, 5) * 60, 60, Math.PI, TAU); ctx.fill(); ctx.strokeRect(1380, 160, 380, 400); ctx.beginPath(); ctx.moveTo(1570, 160); ctx.lineTo(1570, 560); ctx.moveTo(1380, 360); ctx.lineTo(1760, 360); ctx.stroke();
    // three framed silhouettes with black ribbons (quiet)
    [[a, 'BROTHER', 230], [b, 'SON', 520], [c, 'WIFE', 810]].forEach(([w, lab, x]) => { const p = win(t, w - 0.2, w + 0.2); if (p <= 0) return; ctx.save(); ctx.globalAlpha = p; ctx.translate(x, 290); inkStyle(ctx, 7); ctx.fillStyle = C.gold; rr(ctx, -95, -120, 190, 240, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#CDBF9E'; rr(ctx, -72, -96, 144, 192, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#4a4440'; ctx.beginPath(); ctx.arc(0, -16, 38, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, 90, 60, 60, 0, Math.PI, TAU); ctx.fill(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(-95, -120); ctx.lineTo(-40, -120); ctx.lineTo(95, 30); ctx.lineTo(95, 80); ctx.closePath(); ctx.fill(); ctx.restore(); txt(ctx, lab, x, 450, 36, { f: F.mono, c: C.ink, a: p }); });
    clock(ctx, 1200, 300, 90, 5, 0);
    // the emperor at his desk, papers piling
    PW(ctx, 'fj', 960, 1000, 1.45, { dir: 1, mouth: 'flat', armR: 'fwd', look: 0.4 }, t);
    desk(ctx, 1040, 1010, 760, 200);
    const n = Math.floor(win(t, d - 0.3, d + 3) * 7); for (let i = 0; i < 3 + n; i++) { ctx.save(); ctx.translate(1240 + (i % 2) * 6, 810 - i * 16); ctx.rotate((i % 3 - 1) * 0.03); ctx.fillStyle = '#F4EAD0'; inkStyle(ctx, 4); ctx.fillRect(-120, -10, 240, 18); ctx.strokeRect(-120, -10, 240, 18); ctx.restore(); }
    if (t > d - 0.15) big(ctx, '5:00 AM', 1200, 470, 70, pop(t, d - 0.1), { c: C.gold });
  });
  fx('tock', d, { gain: 0.4 }); fx('tick', d + 0.5, { gain: 0.3, minor: true }); }

{ const L = 'And many of the peoples inside his empire', a = at(L, 'out');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#BFC3B4', C.ox, { r: 1100 });
    ctx.fillStyle = '#8A9A6A'; ctx.fillRect(0, 1030, VW, 50);
    c2_house(ctx, t, () => 1, { out: t > a - 0.3, notags: true, over: (x0, top, w, h) => {
      if (t > a - 0.2) for (let i = 0; i < 6; i++) { const ang = -Math.PI / 2 + (i - 2.5) * 0.55, u = win(t, a - 0.2 + i * 0.06, a + 0.4 + i * 0.06), r0 = 520, r1 = 660; arrow(ctx, x0 + Math.cos(ang) * r0 * 1.3, top + 400 + Math.sin(ang) * r0 * 0.9, x0 + Math.cos(ang) * r1 * 1.35, top + 400 + Math.sin(ang) * r1 * 0.95, u, C.red, 22); }
      // cracks
      ctx.strokeStyle = C.ink; ctx.lineWidth = 5; const u = eout(win(lt, 0.4, 2)); ctx.beginPath(); ctx.moveTo(x0 - 100, top); ctx.lineTo(x0 - 100 + 30 * u, top + 160 * u); ctx.lineTo(x0 - 140 * u, top + 300 * u); ctx.moveTo(x0 + 350, top + h); ctx.lineTo(x0 + 350 - 30 * u, top + h - 180 * u); ctx.stroke(); } });
    if (t > a - 0.1) big(ctx, 'WE WANT OUT!', VW / 2, 990, 90, pop(t, a - 0.1), { c: C.paper });
  });
  fx('buzz', a, { gain: 0.3 }); }

{ const L = 'Just to the south sat a small', a = at(L, 'serbia'), b = at(L, 'proud');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 17, lat: 47, z: 60 }, 'balkans', () => ({ col: c2_dimAll(0.55, { ah: hexmix(C.must, C.land, 0.25), ser: C.ox }), over: [{ k: 'ser', col: C.gold, a: t > a ? 0.2 + 0.15 * Math.sin(t * 6) : 0 }], labels: ['ah', 'bos', 'rom14', 'bul14', 'mne'], cities: ['belgrade', 'vienna'] }), (cam) => {
      const [x, y] = proj(cam, 20.9, 44); arrow(ctx, x, y - 420, x, y - 150, win(lt, 0.2, 1), C.red, 30);
    });
    big(ctx, 'SERBIA', 1240, 880, 130, pop(t, a - 0.1), { c: C.paper });
    if (t > b) stamp(ctx, 'SMALL & PROUD', 520, 880, pop(t, b), { px: 56, col: C.ox, fill: 'rgba(250,243,225,0.85)' });
  }, { punch: 3.4 });
  fx('whoosh', at(L) + 0.2, { gain: 0.3 }); fx('pop', a, { gain: 0.4 }); fx('stamp', b, { gain: 0.35 }); }

{ const L = 'Serbia had won its independence', a = at(L, 'independence'), b = at(L, 'ottoman');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E9D6B0', C.ox);
    // broken chain
    const u = eout(win(t, a - 0.2, a + 0.4));
    ctx.save(); inkStyle(ctx, 10); ctx.strokeStyle = '#6E7468'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(560 + i * 70 - u * 120, 640 + u * 60 * i, 40, 24, 0.3 + u * 0.5, 0, TAU); ctx.stroke(); } for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(1360 - i * 70 + u * 120, 640 + u * 60 * i, 40, 24, -0.3 - u * 0.5, 0, TAU); ctx.stroke(); } ctx.restore();
    PW(ctx, 'srb', 960, 1060, 1.9, { mouth: t > a ? 'grin' : 'grit', armL: t > a ? 'cheer' : 'out', armR: t > a ? 'cheer' : 'out' }, t);
    tag(ctx, 'SERBIA', 960, 1020);
    // the Ottoman Empire walking off, a plain fez-hatted figure
    if (t > b - 0.3) { PW(ctx, 'civm', lerp(1600, 1800, win(t, b, b + 2)), 1060, 1.2, { dir: 1, walk: true, hat: 'fez', hatCol: '#9C8466', outfit: '#9C8466', mouth: 'frown' }, t); tag(ctx, 'OTTOMAN EMPIRE', 1600, 1010, { px: 26 }); }
    stamp(ctx, 'INDEPENDENT', 960, 200, win(t, a + 0.1, a + 0.35), { px: 90, col: C.red, rot: -0.06 });
  });
  fx('glitch', a - 0.1, { gain: 0.25 }); fx('stamp', a + 0.15, { gain: 0.45 }); }

{ const L = 'and it dreamed of uniting the South Slavs', a = at(L, 'serbs'), b = at(L, 'croats'), c = at(L, 'bosnians'), d = at(L, 'country'), e = at(L, 'dreamed');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'balkans', { lon: 18.4, lat: 44, z: 100 }, () => ({ col: c2_dimAll(0.6, { ser: C.ox, ah: hexmix(C.must, C.land, 0.45) }), lines: [{ pts: C2_DREAM, col: C.ox, w: 7, dash: [5, 3], p: win(t, e, d + 0.3) }], labels: [t > a && [20.9, 43.6, 'SERBS', 36], t > b && [16.2, 45.7, 'CROATS', 36], t > c && [17.9, 44.2, 'BOSNIANS', 36]].filter(Boolean), cities: ['belgrade'] }), (cam) => {
      if (t > d - 0.1) { ctx.save(); ctx.globalAlpha = 0.25 * win(t, d - 0.1, d + 0.4); ctx.fillStyle = C.ox; ctx.beginPath(); C2_DREAM.forEach(([lo, la], i) => { const [x, y] = proj(cam, lo, la); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.fill(); ctx.restore(); }
    });
    bubble(ctx, 'One big South Slav country!', 1300, 160, 1250, 340, pop(t, e), { px: 60, thought: true });
    if (t > d) big(ctx, 'THE DREAM', 420, 940, 100, pop(t, d), { c: C.gold });
  });
  [a, b, c].forEach((w) => fx('pop', w, { gain: 0.3 })); fx('stroke', e, { gain: 0.3 }); fx('sparkle', d, { gain: 0.35 }); }

{ const L = 'Many of those people lived inside', a = at(L, 'austriahungary');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 18.4, lat: 44, z: 100 }, { lon: 17.5, lat: 45.3, z: 78 }, () => ({ col: c2_dimAll(0.6, { ser: C.ox, ah: C.must }), over: [{ k: 'ah', col: C.must, hatch: C.ox, p: win(t, a - 0.3, a + 0.8), from: [17.5, 44.8], r: 6 }], lines: [{ pts: C2_DREAM, col: C.ox, w: 7, dash: [5, 3] }], labels: ['ah', 'ser'], cities: ['vienna', 'belgrade'] }), (cam) => {
      const [x, y] = proj(cam, 16.8, 45.2); if (t > a - 0.3) { ctx.save(); ctx.globalAlpha = 0.4 + 0.2 * Math.sin(t * 6); dotsRadial(ctx, x, y, 240, C.red, 18, 0.5); ctx.restore(); }
    });
    big(ctx, 'INSIDE AUSTRIA-HUNGARY', VW / 2, 140, 100, pop(t, a - 0.1), { c: C.paper });
  });
  fx('roller', a, { gain: 0.3 }); }

{ const L = 'So when Serbia dreamed big', a = at(L, 'big'), b = at(L, 'nightmares'), v = at(L, 'vienna');
  sc(L, (ctx, t, lt) => {
    ctx.fillStyle = '#E9D6B0'; ctx.fillRect(0, 0, VW / 2, VH); ctx.fillStyle = '#2C3A50'; ctx.fillRect(VW / 2, 0, VW / 2, VH);
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.5; dotsRadial(ctx, 480, 600, 700, C.ox, 26, 0.5); ctx.restore();
    ctx.fillStyle = C.ink; ctx.fillRect(954, 0, 12, VH);
    PW(ctx, 'srb', 480, 1060, 1.7, { mouth: 'grin', eyes: 'happy', armL: 'cheer', armR: 'cheer' }, t);
    bubble(ctx, 'BIG SERBIA!', 480, 210, 480, 380, pop(t, a - 0.2), { px: 64, f: F.slab, fc: C.ox, thought: true });
    PW(ctx, 'fj', 1440, 1060, 1.7, { mouth: t > b ? 'wavy' : 'flat', brows: 'worry', eyes: t > b ? 'wide' : null, sweat: t > b - 0.2, armL: t > b ? 'up' : 'down', armR: t > b ? 'up' : 'down' }, t);
    tag(ctx, 'VIENNA', 1440, 1020, { col: C.must, fc: C.ink });
    if (t > b - 0.1) { bubble(ctx, '!!!', 1440, 210, 1440, 380, pop(t, b - 0.1), { px: 90, f: F.slab, fc: C.red, thought: true }); stamp(ctx, 'NIGHTMARE', 1440, 880, win(t, b + 0.2, b + 0.45), { px: 70, col: C.red }); }
  });
  fx('sparkle', a, { gain: 0.3 }); fx('buzz', b, { gain: 0.3 }); fx('stamp', b + 0.25, { gain: 0.35 }); }

{ const L = 'In 1908, Austria-Hungary grabbed Bosnia', a = at(L, 'grabbed'), b = at(L, 'good');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'balkans', 'bosnia', () => ({ col: c2_dimAll(0.5, { ah: C.must, ser: C.ox }), over: [{ k: 'bos', parent: 'ah', col: '#B9AE8C', a: 1 }, { k: 'bos', parent: 'ah', col: C.must, p: win(t, a - 0.1, a + 1.2), from: [18.41, 43.86], r: 5 }], labels: ['bos', 'ser', 'ah'], cities: ['sarajevo', 'belgrade'] }), (cam) => {
      // a big mustard hand-arrow pulling Bosnia in
      mapArrow(ctx, cam, [[16.6, 46.8], [17.2, 45.6], [17.9, 44.6]], win(t, a - 0.3, a + 0.4), C.must, 34);
    });
    chip(ctx, '1908', win(lt, 0, 0.3), { col: C.ox });
    if (t > b - 0.1) stamp(ctx, 'ANNEXED 1908', 1360, 220, pop(t, b - 0.1), { px: 100, col: C.red, rot: -0.1, fill: 'rgba(250,243,225,0.85)' });
  }, { punch: 3.6 });
  fx('whoosh', a, { gain: 0.35 }); fx('stamp', b, { gain: 0.55 }); }

{ const L = 'Serbia was furious.', a = at(L, 'furious', 0), b = at(L, 'russia'), c = at(L, 'furious', 1), sl = at(L, 'slavic');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.red, { r: 1100 });
    PW(ctx, 'srb', 600, 1060, 1.9, { dir: 1, mouth: t > a ? 'shout' : 'frown', brows: 'angry', armL: 'up', armR: t > a ? 'up' : 'hip', sweat: false }, t);
    tag(ctx, 'SERBIA', 600, 1020);
    const rx = lerp(1900, 1340, eout(win(t, b - 0.3, b + 0.4)));
    PW(ctx, 'rus', rx, 1060, 1.9, { dir: -1, mouth: t > c ? 'shout' : 'frown', brows: 'angry', armL: 'hip', armR: t > c ? 'up' : 'hip' }, t);
    tag(ctx, 'RUSSIA', rx, 1020);
    if (t > a) { for (let i = 0; i < 3; i++) { const ph = (t * 1.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.fillStyle = '#e8e2d4'; ctx.beginPath(); ctx.arc(600 + (i - 1) * 70, 330 - ph * 140, 26 + ph * 30, 0, TAU); ctx.fill(); ctx.restore(); } }
    bubble(ctx, 'OUTRAGEOUS!', 640, 200, 610, 330, pop(t, a), { px: 64, f: F.slab, fc: C.red });
    if (t > sl - 0.1) txt(ctx, 'big Slavic friend', 1340, 220, 52, { f: F.hand, c: C.ink, a: win(t, sl - 0.1, sl + 0.3) });
    bubble(ctx, 'TOO!', 1640, 330, 1420, 420, pop(t, c), { px: 64, f: F.slab, fc: C.red });
  });
  fx('slap', a, { gain: 0.4 }); fx('whoosh', b - 0.2, { gain: 0.3 }); fx('slap', c, { gain: 0.4 }); }

{ const L = 'But Germany stood behind Austria', a = at(L, 'germany'), b = at(L, 'backed');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#BFC3B4', C.slate, { r: 1100 });
    const gu = eout(win(t, a - 0.2, a + 0.5));
    PW(ctx, 'ger', 560, 1100, 2.4 * (0.6 + 0.4 * gu), { dir: 1, mouth: 'grit', brows: 'angry', armL: 'hip', armR: 'hip' }, t);
    PW(ctx, 'aut', 760, 1060, 1.6, { dir: 1, mouth: t > a ? 'smirk' : 'flat', armR: 'hip' }, t);
    tag(ctx, 'AUSTRIA-HUNGARY', 760, 1020, { col: C.must, fc: C.ink }); if (gu > 0.5) tag(ctx, 'GERMANY', 400, 200, { col: C.slate });
    const back = eio(win(t, b - 0.2, b + 0.8));
    PW(ctx, 'rus', lerp(1420, 1640, back), 1060, 1.6 * (1 - back * 0.2), { dir: -1, mouth: t > b ? 'wavy' : 'frown', brows: t > b ? 'worry' : 'angry', sweat: t > b, armL: t > b ? 'up' : 'hip', armR: t > b ? 'up' : 'hip' }, t);
    tag(ctx, 'RUSSIA', lerp(1420, 1640, back), 1020);
    if (t > b) arrow(ctx, 1500, 380, 1760, 380, win(t, b, b + 0.4), C.green, 26);
    if (t > b + 0.2) stamp(ctx, 'BACKED DOWN', 1500, 250, pop(t, b + 0.2), { px: 64, col: C.green });
  });
  fx('thud', a, { gain: 0.5, f: 50 }); fx('swish', b, { gain: 0.3 }); fx('stamp', b + 0.25, { gain: 0.4 }); }

{ const L = 'Russia was embarrassed.', a = at(L, 'embarrassed'), b = at(L, 'next');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#BFC3B4', C.green);
    PW(ctx, 'rus', 760, 1080, 2.2, { dir: 1, mouth: t > b ? 'grit' : 'wavy', brows: t > b ? 'angry' : 'worry', armL: t > b ? 'fwd' : 'low', armR: t > b ? 'up' : 'low', sweat: t < b }, t);
    // blush
    if (t < b + 1) { ctx.save(); ctx.globalAlpha = 0.45 * win(t, a - 0.1, a + 0.3) * (1 - win(t, b, b + 1)); ctx.fillStyle = C.red; ctx.beginPath(); ctx.ellipse(700, 470, 60, 34, 0, 0, TAU); ctx.ellipse(880, 470, 60, 34, 0, 0, TAU); ctx.fill(); ctx.restore(); }
    if (t > a - 0.1 && t < b) big(ctx, 'EMBARRASSED', 760, 170, 100, pop(t, a - 0.1), { c: C.paper });
    bubble(ctx, 'NEXT TIME,\nwe don\'t back down.', 1420, 330, 1080, 450, pop(t, b - 0.1), { px: 58 });
    if (t > b + 1.2) stamp(ctx, 'NOTED', 1500, 650, pop(t, b + 1.2), { px: 70, col: C.red });
  });
  fx('pop', a, { gain: 0.3 }); fx('thud', b, { gain: 0.4, f: 60 }); fx('stamp', b + 1.25, { gain: 0.4 }); }

{ const L = 'Then came the Balkan Wars', a = at(L, 'balkan'), b = at(L, '1912'), c = at(L, '1913');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'balkans', { lon: 22.5, lat: 42.5, z: 80 }, () => ({ col: c2_dimAll(0.45, { ser: C.ox, tur: '#9C8466', bul14: '#B9A27A', gre14: '#9fb0b4' }), labels: ['ser', 'bul14', 'gre14', 'tur', 'mne', 'rom14'], cities: ['constantinople', 'belgrade'] }), (cam) => {
      const A = (pts, d, col) => mapArrow(ctx, cam, pts, win(t, b + d, b + d + 0.8), col, 26);
      A([[21, 44], [21.5, 42.5], [21.6, 41.6]], 0, C.ox); A([[25.5, 42.5], [26.6, 41.9], [27.5, 41.4]], 0.3, '#8a6a3c'); A([[22, 39.5], [22.6, 40.4], [23, 40.9]], 0.6, C.navy);
      A([[24.8, 42.7], [23.4, 42.2], [22.4, 41.9]], c - b, '#8a6a3c'); A([[21.6, 43.8], [22.3, 43.1], [23, 42.5]], c - b + 0.3, C.ox);
      for (let i = 0; i < 6; i++) { const [x, y] = proj(cam, 21.4 + (i % 3) * 1.6, 41.2 + Math.floor(i / 3) * 1.4), ph = (t * 1.7 + i * 0.37) % 1; if (t < b) continue; ctx.save(); ctx.globalAlpha = 0.7 * (1 - ph); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(x, y, 10 + ph * 40, 0, TAU); ctx.fill(); ctx.restore(); }
    });
    big(ctx, 'THE BALKAN WARS', VW / 2, 140, 110, pop(t, a - 0.1), { c: C.paper });
    chip(ctx, t > c ? '1912 & 1913' : '1912', win(t, b - 0.1, b + 0.2), { col: C.ox, y: 940 });
  });
  fx('thud', b, { gain: 0.4, f: 60 }); fx('thud', c, { gain: 0.4, f: 70 }); }

{ const L = 'Serbia fought, won', a = at(L, 'fought'), b = at(L, 'won'), c = at(L, 'doubled');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 21, lat: 43.2, z: 120 }, { lon: 21, lat: 43, z: 112 }, () => ({ col: c2_dimAll(0.45, { ser: hexmix(C.ox, C.land, 0.7) }), over: [{ k: 'ser', col: C.ox, p: 0.56 + 0.44 * win(t, c - 0.3, c + 1.1), from: [20.6, 44.7], r: 4.5 }], labels: ['ser', 'bul14', 'mne', [20.1, 41.2, 'ALBANIA', 30]], cities: ['belgrade'] }));
    if (t > a - 0.1) tag(ctx, 'FOUGHT', 360, 220, { px: 44, col: C.ink }); if (t > b - 0.1) tag(ctx, 'WON', 360, 320, { px: 44, col: C.ox });
    if (t > c - 0.1) big(ctx, 'x2', 1540, 300, 260, pop(t, c - 0.1), { c: C.gold });
  }, { punch: 3.3 });
  fx('pop', a, { gain: 0.3 }); fx('pop', b, { gain: 0.3 }); fx('roller', c - 0.2, { gain: 0.35 }); fx('impact', c + 0.4, { gain: 0.4 }); }

{ const L = 'Now Vienna was really worried.', a = at(L, 'worried'), b = at(L, 'growing'), c = at(L, 'door');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#CFC1A0', C.ox);
    ctx.fillStyle = '#8A9A6A'; ctx.fillRect(0, 1010, VW, 70);
    const g = 1 + 0.55 * eio(win(t, b - 0.3, c + 0.3));
    PW(ctx, 'srb', 1380, 1060, 1.35 * g, { dir: -1, mouth: 'grin', armL: 'hip', armR: 'hip' }, t);
    tag(ctx, 'SERBIA', 1380, 1030);
    // garden fence
    inkStyle(ctx, 7); ctx.fillStyle = '#C9A57A'; for (let x = 0; x < VW; x += 70) { ctx.beginPath(); ctx.moveTo(x + 6, 1060); ctx.lineTo(x + 6, 790); ctx.lineTo(x + 32, 760); ctx.lineTo(x + 58, 790); ctx.lineTo(x + 58, 1060); ctx.closePath(); ctx.fill(); ctx.stroke(); } ctx.fillRect(0, 830, VW, 26); ctx.strokeRect(-10, 830, VW + 20, 26); ctx.fillRect(0, 960, VW, 26); ctx.strokeRect(-10, 960, VW + 20, 26);
    // Franz Joseph peeking over the fence
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, VW, 830); ctx.clip(); PW(ctx, 'fj', 520, 1180 - 40 * Math.sin(t * 1.2), 1.5, { dir: 1, mouth: 'wavy', brows: 'worry', eyes: 'wide', look: 1, sweat: t > a - 0.2, noShadow: true }, t); ctx.restore();
    if (t > c - 0.1) big(ctx, 'RIGHT NEXT DOOR', VW / 2, 150, 110, pop(t, c - 0.1), { c: C.paper });
    if (t > b - 0.1 && t < c - 0.1) big(ctx, 'GROWING...', 1380, 150, 90, pop(t, b - 0.1), { c: C.gold });
  });
  fx('buzz', a, { gain: 0.25 }); fx('riser', b - 0.2, { gain: 0.25, dur: 1.2 }); fx('thud', c, { gain: 0.4, f: 55 }); }

{ const L = 'Meanwhile, in Belgrade', a = at(L, 'belgrade'), b = at(L, 'secret');
  sc(L, (ctx, t, lt) => {
    ctx.fillStyle = '#1F232B'; ctx.fillRect(0, 0, VW, VH);
    // stone wall
    ctx.strokeStyle = 'rgba(80,84,92,0.5)'; ctx.lineWidth = 4; for (let r = 0; r < 12; r++) for (let c = 0; c < 10; c++) ctx.strokeRect(c * 210 + (r % 2) * 105 - 60, r * 90, 210, 90);
    // arched cellar window with moonlight
    ctx.fillStyle = '#2C3A50'; ctx.beginPath(); ctx.moveTo(1480, 300); ctx.lineTo(1480, 160); ctx.arc(1580, 160, 100, Math.PI, 0); ctx.lineTo(1680, 300); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 8; ctx.stroke(); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(1520 + i * 40, 90); ctx.lineTo(1520 + i * 40, 300); ctx.stroke(); }
    c2_candle(ctx, 960, 800, 1.3, t);
    for (let i = 0; i < 5; i++) { const x = 960 + (i - 2) * 300; if (i === 2) continue; c2_hood(ctx, x, 960, 1.05, t, i); }
    c2_hood(ctx, 960, 900, 1.0, t, 9);
    // table edge in front
    ctx.fillStyle = '#3a2a20'; ctx.fillRect(260, 880, 1400, 220); ctx.strokeStyle = '#000'; ctx.lineWidth = 8; ctx.strokeRect(260, 880, 1400, 220);
    c2_candle(ctx, 960, 900, 1.3, t);
    chip(ctx, 'BELGRADE', win(t, a - 0.1, a + 0.2), { col: C.ox });
    if (t > b - 0.1) stamp(ctx, 'SECRET', 1500, 560, pop(t, b - 0.1), { px: 90, col: C.red, rot: 0.08 });
  });
  fx('tock', at(L) + 0.3, { gain: 0.25 }); fx('stamp', b, { gain: 0.45 }); }

{ const L = 'Its official name was Unification or Death.', a = at(L, 'unification'), b = at('Everyone else called it', 'black'), c = at('Everyone else called it', 'hand');
  sc(L, (ctx, t, lt) => {
    ctx.fillStyle = '#2a2622'; ctx.fillRect(0, 0, VW, VH); c2_candle(ctx, 300, 1000, 1.4, t);
    ctx.save(); ctx.translate(960, 560); ctx.rotate(-0.03); inkStyle(ctx, 8); ctx.fillStyle = 'rgba(0,0,0,0.4)'; rr(ctx, -560 + 16, -380 + 18, 1120, 760, 10); ctx.fill(); ctx.fillStyle = '#E9E0C6'; rr(ctx, -560, -380, 1120, 760, 10); ctx.fill(); ctx.stroke();
    txt(ctx, 'OFFICIAL NAME:', 0, -280, 44, { f: F.mono, c: C.ink });
    ctx.fillStyle = 'rgba(36,31,28,0.3)'; for (let i = 0; i < 4; i++) ctx.fillRect(-440, 140 + i * 50, 880 - (i % 2) * 200, 12);
    ctx.restore();
    if (t > a - 0.15) stamp(ctx, 'UNIFICATION OR DEATH', 960, 420, pop(t, a - 0.1), { px: 84, col: C.red, rot: -0.04 });
    if (t > c - 0.25) { const u = eout(win(t, c - 0.25, c + 0.05)); c2_hand(ctx, 1300, 760, 1.1 * (1 + (1 - u) * 0.8), 0.2, `rgba(20,20,22,${0.92 * u})`); }
    if (t > b - 0.1) big(ctx, '"THE BLACK HAND"', 820, 880, 100, pop(t, b - 0.1), { c: C.paper });
  });
  fx('stamp', a, { gain: 0.5 }); fx('slap', c - 0.05, { gain: 0.6 }); }

{ const L = 'It was run by the head', a = at(L, 'intelligence'), b = at('a colonel the others called', 'apis'), c = at('a colonel the others called', 'bee');
  sc(L, (ctx, t, lt) => {
    c2_mug(ctx, 'apis', 'COLONEL DRAGUTIN DIMITRIJEVIĆ', t, lt, 'HEAD OF SERBIAN MILITARY INTELLIGENCE', { px: 40, p: { mouth: 'flat', brows: 'angry' } });
    if (t > a - 0.1) stamp(ctx, 'SPY CHIEF', 380, 260, pop(t, a - 0.1), { px: 70, col: C.navy, rot: -0.1 });
    if (t > b - 0.1) { big(ctx, 'APIS', 1520, 230, 150, pop(t, b - 0.1), { c: C.gold }); txt(ctx, '= THE BEE', 1520, 360, 60, { f: F.slab, c: C.ink, a: win(t, c - 0.2, c + 0.1) }); }
    if (t > c - 0.3) { const ph = t * 1.3; c2_bee(ctx, 1500 + Math.cos(ph) * 220, 560 + Math.sin(ph * 2) * 90, 1.4, t); }
  });
  fx('shutter', at(L) - 0.05, { gain: 0.5 }); fx('stamp', a, { gain: 0.4 }); fx('pop', b, { gain: 0.4 }); fx('buzz', c, { gain: 0.25 }); }

{ const L = 'And the Black Hand had one goal.', a = at(L, 'goal'), b = at(L, 'greater'), c = at('by any means.', 'means');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 18.4, lat: 44.6, z: 96 }, { lon: 18.8, lat: 44.4, z: 104 }, () => ({ col: c2_dimAll(0.55, { ser: C.ox, ah: hexmix(C.must, C.land, 0.4) }), lines: [{ pts: C2_DREAM, col: C.ox, w: 8, dash: [5, 3], p: win(t, b - 0.4, b + 0.8) }], labels: [], cities: ['belgrade', 'sarajevo'] }), (cam) => {
      if (t > a - 0.2) { mapArrow(ctx, cam, [[16.2, 45.6], [17.6, 45.0], [19.4, 44.6]], win(t, a, a + 0.7), C.ox, 30); mapArrow(ctx, cam, [[17.6, 43.4], [18.6, 43.9], [19.6, 44.2]], win(t, a + 0.3, a + 1), C.ox, 30); }
    });
    ctx.save(); ctx.fillStyle = 'rgba(20,20,24,0.35)'; ctx.fillRect(0, 0, VW, VH); ctx.restore();
    c2_hand(ctx, 1700, 640, 0.7, -0.2, 'rgba(20,20,22,0.9)');
    if (t > a - 0.1) tag(ctx, 'ONE GOAL:', 330, 150, { px: 50, col: C.ink });
    if (t > b - 0.1) big(ctx, 'A GREATER SERBIA', 1080, 150, 96, pop(t, b - 0.1), { c: C.paper });
    if (t > c - 0.15) stamp(ctx, 'BY ANY MEANS', VW / 2, 900, pop(t, c - 0.1), { px: 100, col: C.red, fill: 'rgba(250,243,225,0.85)' });
  });
  fx('stroke', a, { gain: 0.3 }); fx('stamp', c, { gain: 0.55 }); }

{ const L = 'They found willing recruits', a = at(L, 'recruits'), b = at('students who called', 'students'), c = at('students who called', 'young');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#C9B994', '#6f5a44', { fy: 900, stripes: true });
    // a café back room: posters + books
    inkStyle(ctx, 6); ctx.fillStyle = '#E9E0C6'; rr(ctx, 1380, 160, 360, 260, 6); ctx.fill(); ctx.stroke(); txt(ctx, 'POEMS', 1560, 230, 44, { f: F.slab, c: C.ox }); ctx.fillStyle = 'rgba(36,31,28,0.35)'; for (let i = 0; i < 4; i++) ctx.fillRect(1420, 280 + i * 30, 280 - (i % 2) * 60, 10);
    const ppl = [['#4A4640', 'thick'], ['#5a5248', 'side'], ['#3E4652', 'thick'], ['#4a5a4a', 'side'], ['#5a4a42', 'thick']];
    ppl.forEach(([col, hair], i) => { const p = win(t, at(L) - 0.2 + i * 0.12, at(L) + 0.2 + i * 0.12); if (p <= 0) return; PW(ctx, 'civm', 260 + i * 330, 1060 + (1 - eout(p)) * 400, 1.25, { outfit: col, hair, hairCol: '#2b2622', mouth: i % 2 ? 'flat' : 'frown', brows: 'angry', armL: i === 2 ? 'up' : 'down', tie: null, collar: true, talk: i === 2 }, t + i); });
    if (t > b - 0.2) for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(260 + i * 330 + 80, 940); ctx.rotate(-0.2); inkStyle(ctx, 5); ctx.fillStyle = [C.ox, C.navy, C.must, C.green, C.slate][i]; rr(ctx, -40, -54, 80, 108, 4); ctx.fill(); ctx.stroke(); ctx.restore(); }
    if (t > a - 0.1) tag(ctx, 'RECRUITS', 1000, 260, { px: 44, col: C.ink }); if (t > b - 0.1) tag(ctx, 'STUDENTS', 420, 260, { px: 50, col: C.navy });
    if (t > c - 0.1) { ctx.save(); ctx.translate(VW / 2, 120); ctx.rotate(-0.02); const u = eout(win(t, c - 0.1, c + 0.4)); inkStyle(ctx, 7); ctx.fillStyle = C.ox; rr(ctx, -360 * u, -60, 720 * u, 120, 8); ctx.fill(); ctx.stroke(); if (u > 0.8) txt(ctx, 'YOUNG BOSNIA', 0, 4, 70, { f: F.slab, c: C.paper }); ctx.restore(); }
  });
  fx('pop', a, { gain: 0.3 }); fx('paper', b, { gain: 0.3 }); fx('slap', c, { gain: 0.45 }); }

{ const L = 'And one of them was a skinny', a = at(L, 'skinny'), b = at(L, 'nineteen'), c = at(L, 'princip');
  sc(L, (ctx, t, lt) => {
    c2_mug(ctx, 'prin', 'GAVRILO PRINCIP', t, lt, 'STUDENT · YOUNG BOSNIA', { p: { mouth: 'flat', brows: 'angry' }, noflash: lt > 0.3 });
    if (t > a - 0.1) { ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 8; const u = eout(win(t, a - 0.1, a + 0.4)); ctx.beginPath(); ctx.moveTo(VW / 2 - 200, 900); ctx.lineTo(VW / 2 - 200 + 400 * u, 900); ctx.stroke(); ctx.beginPath(); ctx.moveTo(VW / 2 - 200, 870); ctx.lineTo(VW / 2 - 200, 930); ctx.moveTo(VW / 2 - 200 + 400 * u, 870); ctx.lineTo(VW / 2 - 200 + 400 * u, 930); ctx.stroke(); ctx.restore(); txt(ctx, 'skinny', 1300, 820, 64, { f: F.hand, c: C.red, a: win(t, a, a + 0.3) }); }
    if (t > b - 0.1) { big(ctx, '19', 420, 330, 260, pop(t, b - 0.1), { c: C.gold }); txt(ctx, 'YEARS OLD', 420, 500, 50, { f: F.slab, c: C.ink, a: win(t, b, b + 0.3) }); }
    if (t > c - 0.2 && lt > 0.3) { ctx.fillStyle = `rgba(255,255,255,${0.5 * (1 - win(t, c - 0.2, c + 0.1))})`; ctx.fillRect(0, 0, VW, VH); }
  });
  fx('stroke', a, { gain: 0.3 }); fx('pop', b, { gain: 0.4 }); fx('shutter', c - 0.2, { gain: 0.5 }); }

{ const L = 'Now, meet the target.', a = at(L, 'target');
  sc(L, (ctx, t, lt) => {
    wood(ctx);
    const o = eout(win(lt, 0.2, 1.0));
    ctx.save(); ctx.translate(960, 560); ctx.rotate(-0.03); inkStyle(ctx, 9);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; rr(ctx, -600 + 18, -360 + 20, 1200, 720, 14); ctx.fill();
    ctx.fillStyle = '#F4EAD0'; rr(ctx, -580, -340, 1160, 680, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#CDBF9E'; ctx.beginPath(); ctx.ellipse(-280, 0, 190, 240, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5a5248'; ctx.beginPath(); ctx.arc(-280, -40, 90, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(-280, 210, 150, 130, 0, Math.PI, TAU); ctx.fill(); txt(ctx, '?', -280, -30, 140, { f: F.slab, c: C.paper });
    txt(ctx, 'FILE No. 2', 230, -200, 56, { f: F.slab, c: C.ink }); ctx.fillStyle = 'rgba(36,31,28,0.35)'; for (let i = 0; i < 6; i++) ctx.fillRect(40, -110 + i * 50, 380 - (i % 3) * 60, 12);
    // cover sliding off
    ctx.save(); ctx.translate(-o * 1400, o * 120); ctx.rotate(-o * 0.2); ctx.fillStyle = '#CDB178'; rr(ctx, -600, -360, 1200, 720, 14); ctx.fill(); ctx.stroke(); txt(ctx, 'CASE FILE', 0, -20, 110, { f: F.slab, c: C.ink }); ctx.restore();
    ctx.restore();
    if (t > a - 0.1) stamp(ctx, 'THE TARGET', 1250, 820, pop(t, a - 0.1), { px: 90, col: C.red, rot: -0.1 });
  });
  fx('paper', at(L) + 0.2, { gain: 0.4 }); fx('stamp', a, { gain: 0.5 }); }

{ const L = 'Archduke Franz Ferdinand', a = at(L, 'nephew'), b = at(L, 'next');
  sc(L, (ctx, t, lt) => {
    c2_mug(ctx, 'ff', 'ARCHDUKE FRANZ FERDINAND', t, lt, 'HEIR TO THE THRONE OF AUSTRIA-HUNGARY', { px: 42, p: { mouth: 'frown', brows: 'angry' } });
    if (t > a - 0.1) { txt(ctx, "THE EMPEROR'S", 360, 220, 44, { f: F.mono, c: C.ink, a: win(t, a - 0.1, a + 0.2) }); big(ctx, 'NEPHEW', 360, 300, 90, pop(t, a - 0.1), { c: C.paper }); }
    if (t > b - 0.15) { const u = eout(win(t, b - 0.15, b + 0.4)); ctx.save(); ctx.translate(1540, 300); ctx.scale(u, u); inkStyle(ctx, 7); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-90, 40); ctx.lineTo(-104, -70); ctx.lineTo(-50, -20); ctx.lineTo(0, -100); ctx.lineTo(50, -20); ctx.lineTo(104, -70); ctx.lineTo(90, 40); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); txt(ctx, 'NEXT IN LINE', 1540, 420, 50, { f: F.slab, c: C.ink, a: u }); }
  });
  fx('shutter', at(L) - 0.05, { gain: 0.5 }); fx('ding', b, { gain: 0.4 }); }

{ const L = 'He had a famous temper', a = at(L, 'temper'), b = at(L, 'moustache'), c = at(L, 'hunting');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.must);
    exhibit(ctx, 360, 520, 500, 620, 1, pop(t, at(L) - 0.1), (c2, w, h) => { c2.fillStyle = '#D6C9A6'; c2.fillRect(-w / 2, -h / 2, w, h); PW(c2, 'ff', 0, 360, 0.95, { mouth: 'shout', brows: 'angry', armL: 'up', armR: 'up' }, t); for (let i = 0; i < 3; i++) { const ph = (t * 1.5 + i / 3) % 1; c2.save(); c2.globalAlpha = 1 - ph; c2.fillStyle = '#f0ece2'; c2.beginPath(); c2.arc(-100 + i * 100, -190 - ph * 80, 22 + ph * 20, 0, TAU); c2.fill(); c2.restore(); } }, { label: 'TEMPER', rot: -0.04 });
    exhibit(ctx, 960, 500, 500, 620, 2, pop(t, b - 0.15), (c2, w, h) => { c2.fillStyle = '#D6C9A6'; c2.fillRect(-w / 2, -h / 2, w, h); PW(c2, 'ff', 0, 760, 2.1, { mouth: 'flat', noShadow: true }, t); c2.strokeStyle = C.red; c2.lineWidth = 7; c2.beginPath(); c2.ellipse(15, 135, 140, 50, 0, 0, TAU * eout(win(t, b, b + 0.4))); c2.stroke(); }, { label: 'MOUSTACHE', rot: 0.03 });
    exhibit(ctx, 1560, 520, 500, 620, 3, pop(t, c - 0.15), (c2, w, h) => { c2.fillStyle = '#D6C9A6'; c2.fillRect(-w / 2, -h / 2, w, h); c2_ledger(c2, 0, -20, 0.52, 40 + Math.floor((t - c) * 20), -0.05); }, { label: 'A HOBBY', rot: -0.02 });
  });
  for (const w of [a, b, c]) fx('slap', w - 0.1, { gain: 0.4 }); }

{ const L = 'that historians count', a = at(L, 'hundreds'), b = at(L, 'thousands');
  sc(L, (ctx, t, lt) => {
    wood(ctx);
    c2_ledger(ctx, 960, 600, 1.22, Math.min(90, Math.floor(lt * 26)), -0.03);
    if (t > a - 0.1) big(ctx, 'HUNDREDS OF THOUSANDS', VW / 2, 170, 100, pop(t, a - 0.1), { c: C.gold });
    if (t > b + 0.2) cap(ctx, 'his own records: hundreds of thousands of animals shot', win(t, b + 0.2, b + 0.6));
  }, { punch: 2.2 });
  fx('typing', at(L), { gain: 0.15, dur: 3, minor: true }); fx('impact', b, { gain: 0.35 }); }

{ const L = 'He kept count.', a = at(L, 'count'), b = at(L, 'course');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#7E8A6E', '#5a4632', { fy: 880, panel: '#5f6a50' });
    PW(ctx, 'ff', 700, 1000, 1.55, { dir: 1, mouth: 'smirk', brows: 'up', armR: 'fwd', look: 0.5 }, t);
    desk(ctx, 1050, 1010, 700, 190);
    c2_ledger(ctx, 1080, 790, 0.42, 60 + Math.floor(lt * 6), 0.05);
    // pen scribbling
    ctx.save(); ctx.translate(1100 + Math.sin(t * 14) * 30, 740 + Math.cos(t * 9) * 10); ctx.rotate(-0.6); inkStyle(ctx, 5); ctx.fillStyle = C.ink; rr(ctx, -8, -120, 16, 120, 4); ctx.fill(); ctx.restore();
    if (t > b - 0.15) stamp(ctx, 'OF COURSE HE DID', 1100, 260, pop(t, b - 0.1), { px: 76, col: C.red, rot: 0.06 });
    if (t > a - 0.1 && t < b - 0.1) txt(ctx, '+1  +1  +1', 1200, 520, 60, { f: F.hand, c: C.ox, a: 0.5 + 0.5 * Math.sin(t * 8) });
  });
  fx('stroke', a, { gain: 0.3 }); fx('stamp', b, { gain: 0.5 }); }

{ const L = 'But he also fell in love', a = at(L, 'love'), b = at(L, 'wrong');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E9D6B0', C.red);
    const u = eout(win(lt, 0, 0.8));
    PW(ctx, 'ff', lerp(400, 640, u), 1060, 1.8, { dir: 1, mouth: 'grin', eyes: t > a ? 'happy' : null, armR: 'fwd' }, t);
    PW(ctx, 'sop', lerp(1520, 1280, u), 1060, 1.8, { dir: -1, mouth: 'smile', armR: 'fwd' }, t);
    if (t > a - 0.2) for (let i = 0; i < 6; i++) { const ph = (t * 0.5 + i / 6) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.translate(960 + Math.sin(i * 2 + t) * 120, 500 - ph * 300); ctx.scale(1.5, 1.5); ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(0, 10); ctx.bezierCurveTo(-30, -15, -15, -35, 0, -20); ctx.bezierCurveTo(15, -35, 30, -15, 0, 10); ctx.fill(); ctx.restore(); }
    if (t > b - 0.1) { stamp(ctx, 'NOT APPROVED', 960, 130, pop(t, b - 0.05), { px: 76, col: C.navy, rot: -0.06 }); txt(ctx, '(said the court)', 960, 240, 44, { f: F.hand, c: C.ink, a: win(t, b + 0.3, b + 0.6) }); }
  });
  fx('sparkle', a, { gain: 0.35 }); fx('stamp', b, { gain: 0.45 }); }

{ const L = 'Sophie Chotek was a countess', a = at(L, 'countess'), b = at(L, 'fancy'), c = at(L, 'habsburg'), d = at(L, 'enough');
  const ranks = ['EMPEROR', 'ARCHDUKES', 'PRINCES', 'DUKES', '...', 'COUNTESS'];
  sc(L, (ctx, t, lt) => {
    room(ctx, '#8E2F2A', '#4a2a22', { fy: 920 }); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.ink, 22, 0.25, 0.79); ctx.globalAlpha = 0.5; ctx.fillRect(0, 0, VW, 920); ctx.restore();
    portrait(ctx, 'sop', 520, 440, 1.1, t, { name: 'SOPHIE CHOTEK', p: { mouth: 'smile' } });
    if (t > a - 0.1) tag(ctx, 'COUNTESS', 520, 820, { px: 40, col: C.gold, fc: C.ink });
    if (t > b - 0.1 && t < c) for (let i = 0; i < 8; i++) { const ph = (t * 0.7 + i / 8) % 1; ctx.fillStyle = `rgba(255,240,190,${Math.sin(ph * Math.PI)})`; ctx.save(); ctx.translate(520 + Math.cos(i * 0.8) * 260, 440 + Math.sin(i * 1.3) * 300); ctx.rotate(ph * 2); ctx.fillRect(-4, -22, 8, 44); ctx.fillRect(-22, -4, 44, 8); ctx.restore(); }
    // the court ladder of rank
    { const u = 0.35 + 0.65 * eout(win(t, c - 0.3, c + 0.4)); ctx.save(); ctx.globalAlpha = u; ctx.translate(1380, 140); inkStyle(ctx, 7); ctx.fillStyle = '#F4EAD0'; rr(ctx, -300, -40, 600, 760, 10); ctx.fill(); ctx.stroke(); txt(ctx, 'HABSBURG COURT RANKS', 0, 10, 34, { f: F.slab, c: C.ink }); ranks.forEach((r, i) => { const y = 100 + i * 105; ctx.fillStyle = i === 5 ? C.gold : '#E2D5B4'; rr(ctx, -240 + i * 10, y - 38, 480 - i * 20, 76, 8); ctx.fill(); ctx.stroke(); txt(ctx, r, 0, y + 2, 42, { f: F.mono, c: C.ink }); }); ctx.restore(); }
    if (t > d - 0.1) stamp(ctx, 'NOT ENOUGH', 1380, 960, pop(t, d - 0.1), { px: 80, col: C.red, rot: -0.1, fill: 'rgba(250,243,225,0.85)' });
  });
  fx('shutter', at(L), { gain: 0.3 }); fx('sparkle', b, { gain: 0.3 }); fx('paper', c, { gain: 0.3 }); fx('stamp', d, { gain: 0.5 }); }

{ const L = 'The emperor allowed the marriage', a = at(L, 'allowed'), b = at(L, 'rules');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9A985', '#6f5a44', { fy: 900, panel: '#8a7656' });
    PW(ctx, 'fj', 620, 1060, 1.8, { dir: 1, mouth: 'flat', brows: 'angry', armR: 'fwd' }, t);
    if (t > a - 0.1) tick(ctx, 620, 210, 80, win(t, a - 0.1, a + 0.3), C.green);
    // the scroll of rules unrolling to the floor
    const u = eout(win(t, b - 0.4, b + 0.8)); ctx.save(); ctx.translate(1180, 300); inkStyle(ctx, 7); ctx.fillStyle = '#F4EAD0'; ctx.fillRect(-220, 0, 440, 60 + u * 640); ctx.strokeRect(-220, 0, 440, 60 + u * 640); ctx.fillStyle = '#D9C9A2'; rr(ctx, -240, -30, 480, 60, 30); ctx.fill(); ctx.stroke(); rr(ctx, -240, 30 + u * 640, 480, 60, 30); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.rect(-220, 30, 440, u * 640); ctx.clip(); txt(ctx, 'RULES', 0, 100, 70, { f: F.slab, c: C.ox }); ctx.fillStyle = 'rgba(36,31,28,0.4)'; for (let i = 0; i < 12; i++) { ctx.fillRect(-160, 170 + i * 42, 30, 10); ctx.fillRect(-110, 170 + i * 42, 260 - (i % 3) * 50, 10); } ctx.restore(); ctx.restore();
    if (t > b - 0.1) big(ctx, 'BUT...', 1640, 220, 100, pop(t, b - 0.3), { c: C.gold });
  });
  fx('ding', a, { gain: 0.35 }); fx('paper', b - 0.3, { gain: 0.4 }); }

{ const L = 'Their children could never inherit', a = at(L, 'inherit'), b = at(L, 'back'), c = at(L, 'away');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.ox);
    exhibit(ctx, 360, 520, 500, 620, 1, pop(t, at(L) - 0.1), (c2, w, h) => { c2.fillStyle = '#D6C9A6'; c2.fillRect(-w / 2, -h / 2, w, h); for (let i = 0; i < 3; i++) PW(c2, i === 1 ? 'civw' : 'civm', -130 + i * 130, 230, 0.55, { kid: true, outfit: ['#4E6D8B', '#E8A9A0', '#5E7A4A'][i], mouth: 'smile', noShadow: true }, t + i); c2.save(); c2.translate(0, -150); inkStyle(c2, 6); c2.fillStyle = C.gold; c2.beginPath(); c2.moveTo(-90, 40); c2.lineTo(-104, -70); c2.lineTo(-50, -20); c2.lineTo(0, -100); c2.lineTo(50, -20); c2.lineTo(104, -70); c2.lineTo(90, 40); c2.closePath(); c2.fill(); c2.stroke(); c2.restore(); cross(c2, 0, -170, 110, win(t, a - 0.1, a + 0.4)); }, { label: 'NO THRONE', rot: -0.04 });
    exhibit(ctx, 960, 500, 500, 620, 2, pop(t, b - 0.5), (c2, w, h) => { c2.fillStyle = '#D6C9A6'; c2.fillRect(-w / 2, -h / 2, w, h); const who = [['ff', 0.5], ['civm', 0.45], ['civw', 0.45], ['civm', 0.45], ['sop', 0.42]]; who.forEach(([k, s], i) => PW(c2, k, -180 + i * 95 + ((t * 30) % 20), 220, s, { dir: 1, walk: true, noShadow: true, mouth: k === 'sop' ? 'flat' : 'smirk', outfit: k === 'civm' || k === 'civw' ? '#6E7468' : undefined }, t + i)); arrow(c2, 200, -160, 200, -40, win(t, b, b + 0.4), C.red, 16); txt(c2, 'HER', 200, -190, 36, { f: F.slab, c: C.red, a: win(t, b, b + 0.3) }); }, { label: 'AT THE BACK', rot: 0.03 });
    exhibit(ctx, 1560, 520, 500, 620, 3, pop(t, c - 0.5), (c2, w, h) => { c2.fillStyle = '#D6C9A6'; c2.fillRect(-w / 2, -h / 2, w, h); const far = eio(win(t, c - 0.2, c + 1.0)), sx = lerp(20, 200, far); PW(c2, 'ff', -190, 150, 0.42, { dir: 1, mouth: 'frown', noShadow: true }, t); PW(c2, 'sop', sx, 150, 0.4, { dir: -1, mouth: 'flat', noShadow: true }, t); inkStyle(c2, 5); c2.fillStyle = '#7a5a3c'; c2.fillRect(-240, 60, 480, 26); c2.strokeRect(-260, 60, 520, 26); c2.fillRect(-220, 86, 16, 110); c2.fillRect(204, 86, 16, 110); c2.fillStyle = C.white; for (let i = 0; i < 6; i++) { c2.beginPath(); c2.ellipse(-160 + i * 64, 56, 22, 7, 0, 0, TAU); c2.fill(); c2.stroke(); } arrow(c2, -150, -120, sx - 30, -120, win(t, c, c + 0.6), C.red, 12); txt(c2, 'SOPHIE', sx - 10, -170, 30, { f: F.slab, c: C.red, a: win(t, c, c + 0.3) }); }, { label: 'FAR AWAY', rot: -0.02 });
  });
  for (const w of [a, b, c]) fx('slap', w - 0.3, { gain: 0.4 }); }

{ const L = 'But on army trips', a = at(L, 'army'), b = at(L, 'beside');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#BFC3B4', C.green);
    const cx = 960 + Math.sin(t * 0.8) * 20;
    PW(ctx, 'sop', cx - 330, 860, 0.95, { dir: 1, mouth: 'smile', noShadow: true }, t);
    PW(ctx, 'ff', cx - 170, 860, 0.98, { dir: 1, mouth: 'grin', armR: 'wave', waveR: true, noShadow: true }, t);
    PW(ctx, 'loj', cx + 40, 850, 0.95, { dir: 1, mouth: 'flat', armR: 'fwd', noShadow: true }, t);
    car14(ctx, cx, 1010, 1.55, { dir: 1, flags: true, moving: true });
    for (let i = 0; i < 6; i++) { const x = ((-t * 500 + i * 380) % 2300 + 2300) % 2300 - 200; ctx.strokeStyle = 'rgba(36,31,28,0.35)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, 1040); ctx.lineTo(x + 120, 1040); ctx.stroke(); }
    if (t > a - 0.1) stamp(ctx, 'ARMY TRIP: ALLOWED', 960, 180, pop(t, a), { px: 80, col: C.green, rot: -0.05 });
    if (t > b - 0.1) { arrow(ctx, 400, 420, 560, 520, win(t, b - 0.1, b + 0.3), C.red, 18); txt(ctx, 'BESIDE HIM!', 360, 380, 52, { f: F.hand, c: C.red, a: win(t, b, b + 0.3) }); }
  });
  fx('stamp', a + 0.05, { gain: 0.45 }); fx('pop', b, { gain: 0.35 }); }

{ const L = 'But on army trips', a = at(L, 'june'), b = at(L, 'inspect'), c = at(L, 'bosnia');
  sc([L, 'so'], (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 17, lat: 46.5, z: 70 }, { lon: 17.6, lat: 45.4, z: 86 }, () => ({ col: c2_dimAll(0.5, { ah: C.must, ser: C.ox }), over: [{ k: 'bos', parent: 'ah', col: '#C9A04A', a: 1 }], labels: ['bos', 'ser'], cities: ['vienna', 'sarajevo'] }), (cam) => {
      mapArrow(ctx, cam, [[16.37, 48.2], [17.3, 46.2], [18.3, 44.1]], win(t, a - 0.2, c + 0.2), C.red, 30);
    });
    chip(ctx, 'JUNE 1914', win(t, a - 0.1, a + 0.2), { col: C.ox });
    if (t > b - 0.1) stamp(ctx, 'ARMY INSPECTION', 1440, 860, pop(t, b - 0.1), { px: 64, col: C.navy, fill: 'rgba(250,243,225,0.85)' });
  });
  fx('whoosh', a, { gain: 0.3 }); fx('stamp', b, { gain: 0.4 }); }

{ const L = 'And he brought Sophie.', a = at(L, 'sophie');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E9D6B0', C.gold, { r: 1000 });
    // a soft halo, the two of them side by side
    PW(ctx, 'ff', 780, 1060, 1.9, { dir: 1, mouth: 'smile', armR: 'fwd' }, t);
    PW(ctx, 'sop', 1150, 1060, 1.9, { dir: -1, mouth: 'smile', armR: 'fwd' }, t);
    for (let i = 0; i < 4; i++) { const ph = (t * 0.35 + i / 4) % 1; ctx.save(); ctx.globalAlpha = 0.7 * (1 - ph); ctx.translate(960 + Math.sin(i * 2.4 + t * 0.6) * 90, 420 - ph * 220); ctx.scale(1.2, 1.2); ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(0, 10); ctx.bezierCurveTo(-30, -15, -15, -35, 0, -20); ctx.bezierCurveTo(15, -35, 30, -15, 0, 10); ctx.fill(); ctx.restore(); }
    tag(ctx, 'SOPHIE', 1150, 1020, { px: 36 });
  }, { nopush: false });
  fx('ding', a, { gain: 0.25 }); }

{ const L = 'The final stop of the trip', a = at(L, 'sarajevo'), b = at(L, 'final');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'bosnia', { lon: 18.41, lat: 43.9, z: 300 }, () => ({ col: c2_dimAll(0.5, { ah: C.must, ser: C.ox }), labels: ['ser'], cities: ['sarajevo'] }), (cam) => {
      const [x, y] = proj(cam, 18.41, 43.86); const u = eback(win(t, a - 0.2, a + 0.3)); if (u > 0) { ctx.save(); ctx.translate(x, y); ctx.scale(u, u); inkStyle(ctx, 7); ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-60, -80, -50, -150, 0, -150); ctx.bezierCurveTo(50, -150, 60, -80, 0, 0); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(0, -105, 20, 0, TAU); ctx.fill(); ctx.restore(); }
      ctx.save(); ctx.globalAlpha = 0.25 + 0.15 * Math.sin(t * 5); dotsRadial(ctx, x, y, 220, C.red, 18, 0.5); ctx.restore();
    });
    if (t > b - 0.1) tag(ctx, 'FINAL STOP', 360, 160, { px: 50, col: C.navy });
    big(ctx, 'SARAJEVO', VW / 2, 900, 150, pop(t, a - 0.1), { c: C.paper });
  }, { punch: 3.2 });
  fx('pop', a, { gain: 0.5 }); }

{ const L = 'The date was June', a = at(L, 'twentyeighth');
  sc(L, (ctx, t, lt) => {
    wood(ctx);
    // pages flipping, landing on 28
    const n = Math.floor(win(lt, 0, a - at(L)) * 8);
    for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = 0.5; c2_cal(ctx, 960 + (i - 1) * 16, 560 + i * 6, 1.05, { rot: (i - 1) * 0.03 }); ctx.restore(); }
    c2_cal(ctx, 960, 560, 1.1 + 0.08 * pop(t, a) * (1 - win(t, a + 0.3, a + 1)), { rot: -0.02 });
    if (t < a) { ctx.save(); ctx.translate(960, 560); ctx.scale(1.1, 1.1); ctx.fillStyle = C.white; inkStyle(ctx, 8); rr(ctx, -260, -180, 520, 500, 6); ctx.fill(); ctx.stroke(); txt(ctx, String(20 + n), 0, 40, 300, { f: F.slab, c: C.ink }); ctx.restore(); }
  }, { punch: 1.5 });
  fx('paper', at(L) + 0.2, { gain: 0.3 }); fx('thud', a, { gain: 0.45, f: 60 }); }

{ const L = 'For the Serbs, it was a national day', a = at(L, 'national'), b = at(L, 'battle');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.ox);
    c2_cal(ctx, 560, 560, 1.0, { rot: -0.05 });
    if (t > a - 0.1) { big(ctx, 'VIDOVDAN', 1340, 300, 120, pop(t, a - 0.1), { c: C.paper }); txt(ctx, 'SERBIAN NATIONAL DAY', 1340, 420, 46, { f: F.slab, c: C.ink, a: win(t, a, a + 0.3) }); }
    { exhibit(ctx, 1340, 720, 560, 300, null, pop(t, b - 0.3), (c2, w, h) => { c2.fillStyle = '#E9E0C6'; c2.fillRect(-w / 2, -h / 2, w, h); txt(c2, '1389', 0, -50, 100, { f: F.slab, c: C.ox }); txt(c2, 'BATTLE OF KOSOVO', 0, 60, 44, { f: F.mono, c: C.ink }); }, { rot: 0.03 }); }
    // ribbon on the calendar
    if (t > a) { ctx.save(); ctx.translate(560, 560); ctx.rotate(-0.05); ctx.strokeStyle = C.ox; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, 40, 200 * eout(win(t, a, a + 0.5)), 0, TAU); ctx.stroke(); ctx.restore(); }
  });
  fx('stroke', a, { gain: 0.3 }); fx('slap', b - 0.2, { gain: 0.35 }); }

{ const L = 'For Franz Ferdinand and Sophie', a = at(L, 'something'), b = at('Their wedding anniversary.', 'wedding');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E9D6B0', C.red);
    c2_cal(ctx, 1360, 560, 1.0, { rot: 0.05 });
    PW(ctx, 'ff', 360, 1060, 1.55, { dir: 1, mouth: 'smile' }, t); PW(ctx, 'sop', 680, 1060, 1.55, { dir: -1, mouth: 'smile' }, t);
    if (t < b - 0.1) big(ctx, '?', 520, 260, 200, pop(t, a), { c: C.gold });
    if (t > b - 0.1) { const u = eback(win(t, b - 0.1, b + 0.4)); ctx.save(); ctx.translate(1360, 600); ctx.rotate(0.05); ctx.scale(u * (1 + 0.04 * Math.sin(t * 6)), u * (1 + 0.04 * Math.sin(t * 6))); ctx.globalAlpha = 0.85; ctx.strokeStyle = C.red; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, 170); ctx.bezierCurveTo(-300, -40, -170, -260, 0, -120); ctx.bezierCurveTo(170, -260, 300, -40, 0, 170); ctx.stroke(); ctx.restore(); big(ctx, 'WEDDING ANNIVERSARY', 960, 175, 96, pop(t, b), { c: C.paper }); }
  });
  fx('pop', a, { gain: 0.3 }); fx('ding', b, { gain: 0.4 }); }

{ const L = 'Six young men', a = at(L, 'six'), b = at(L, 'river'), c = at(L, 'waiting');
  sc(L, (ctx, t, lt) => {
    riverside(ctx, t, { riverY: 930 });
    ctx.save(); ctx.fillStyle = 'rgba(31,35,43,0.45)'; ctx.fillRect(0, 0, VW, VH); ctx.restore();
    for (let i = 0; i < 6; i++) { const x = 230 + i * 290 + (i % 2) * 20, p = win(t, a - 0.2 + i * 0.12, a + 0.1 + i * 0.12); if (p <= 0) continue; ctx.save(); ctx.globalAlpha = p; c2_sil(ctx, x, 900 - (i % 2) * 14, 1.25, t, i); ctx.restore(); txt(ctx, String(i + 1), x, 340, 56, { f: F.slab, c: C.gold, a: p }); }
    if (t > a - 0.1) big(ctx, 'SIX', 960, 140, 130, pop(t, a - 0.1), { c: C.paper });
    if (t > c - 0.1) tag(ctx, 'WAITING ALONG THE RIVER', 960, 1010, { px: 40, col: C.ink });
  });
  fx('thud', a, { gain: 0.45, f: 50 }); fx('riser', b - 0.6, { gain: 0.25, dur: 1.5 }); }

{ const L = 'What could possibly go wrong?', a = at(L, 'wrong');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#1F232B', C.ox, { a: 0.8 });
    keg(ctx, 960, 1000, 1.2, win(lt, 0, 3) * 0.5, 'SARAJEVO');
    big(ctx, 'What could possibly', VW / 2, 170, 100, pop(t, at(L) + 0.05), { c: C.paper });
    big(ctx, 'go wrong?', VW / 2, 300, 130, pop(t, a - 0.1), { c: C.gold });
    stamp(ctx, '28.06.1914', 1500, 620, win(t, a + 0.4, a + 0.65), { px: 100, col: C.red, rot: -0.12, fill: 'rgba(250,243,225,0.9)' });
  }, { punch: 1.8 });
  fx('riser', at(L) - 0.3, { gain: 0.3, dur: 1.5 }); fx('stamp', a + 0.45, { gain: 0.6 }); }

kitExport({ timeOffset: 257 });
