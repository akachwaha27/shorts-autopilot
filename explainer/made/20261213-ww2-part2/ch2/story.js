// ===== WW2 - Zorbly Explains (Part 2) — Chapter 2: The Plan in the Forest (Jan–May 1940) =====
PH = __PH__;
DURATION = PH[PH.length - 1].e + 1.2;
chapterOpen('CHAPTER 2', 'The Plan in the Forest', 'JANUARY – MAY 1940');

CAST.c2maj = { outfit: C.slate, trim: '#32404d', hair: 'none', hat: 'cap', hatCol: '#3d4b58', buttons: true, stache: 'thin', stacheCol: '#5a4e40' };
CAST.c2bel = { outfit: '#7f7a5a', trim: '#5e5a40', hair: 'none', hat: 'helmet', hatCol: '#6a6648' };
CAST.c2fo = { outfit: C.blue, trim: C.gold, hair: 'none', hat: 'cap', hatCol: '#3f5a73', stache: 'bushy', stacheCol: '#3a332c', buttons: true };
CAST.c2gen2 = { outfit: C.slate, trim: '#32404d', hair: 'none', hat: 'cap', hatCol: C.slate, buttons: true, stache: 'bushy', stacheCol: '#9a958a' };
const C2NL = '#C98B4B';

// ---------- helpers ----------
function c2pop(ctx, x, y, p, fn) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); fn(); ctx.restore(); }
function c2lab(ctx, s, x, y, p, col, px) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); const k = clamp(p, 0, 1.3); ctx.scale(k, k); tag(ctx, s, 0, 0, { px: px || 40, col: col || C.ink }); ctx.restore(); }
function c2token(ctx, x, y, s, col, kind) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = 'rgba(0,0,0,0.3)'; rr(ctx, -31 + 5, -23 + 6, 62, 46, 6); ctx.fill();
  ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; rr(ctx, -31, -23, 62, 46, 6); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = C.white; ctx.lineWidth = 4; ctx.beginPath(); if (kind === 'inf') { ctx.moveTo(-19, -13); ctx.lineTo(19, 13); ctx.moveTo(19, -13); ctx.lineTo(-19, 13); } else if (kind === 'art') { ctx.arc(0, 0, 8, 0, TAU); } else { ctx.ellipse(0, 0, 17, 9, 0, 0, TAU); } ctx.stroke(); ctx.restore();
}
function c2card(ctx, x, y, w, h, col, title, p, rot = 0, back = false) {
  if (p <= 0) return; ctx.save(); ctx.translate(x, y + Math.sin(NOW * 1.3 + x) * 4); ctx.rotate(rot + Math.sin(NOW + x) * 0.01); ctx.scale(p, p);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; rr(ctx, -w / 2 + 10, -h / 2 + 12, w, h, 14); ctx.fill(); inkStyle(ctx, 8);
  if (back) { ctx.fillStyle = '#B9AE97'; rr(ctx, -w / 2, -h / 2, w, h, 14); ctx.fill(); ctx.stroke(); txt(ctx, '?', 0, 0, h * 0.4, { c: C.paper, st: C.ink, sw: 10 }); ctx.restore(); return; }
  ctx.fillStyle = C.white; rr(ctx, -w / 2, -h / 2, w, h, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col; rr(ctx, -w / 2 + 16, -h / 2 + 16, w - 32, h * 0.45, 8); ctx.fill(); ctx.stroke();
  { const cy = -h / 2 + 16 + h * 0.225, u = Math.min(w, h) / 300; ctx.strokeStyle = C.white; ctx.lineWidth = 9 * u; ctx.beginPath(); ctx.moveTo(-70 * u, cy - 28 * u); ctx.lineTo(-20 * u, cy + 28 * u); ctx.moveTo(-20 * u, cy - 28 * u); ctx.lineTo(-70 * u, cy + 28 * u); ctx.stroke(); ctx.beginPath(); ctx.ellipse(45 * u, cy, 34 * u, 20 * u, 0, 0, TAU); ctx.stroke(); }
  let px = Math.min(h * 0.13, (w - 40) / (title.length * 0.62)); txt(ctx, title, 0, h * 0.2, px, { c: C.ink }); ctx.restore();
}
function c2paperBg(ctx) { flatBg(ctx, '#EDE4CF', '#DDD1B5'); ctx.strokeStyle = 'rgba(80,110,130,0.18)'; ctx.lineWidth = 2; for (let x = 0; x < VW; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, VH); ctx.stroke(); } for (let y = 0; y < VH; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); } }
function c2ground(ctx, t, o = {}) { sky(ctx, t, { top: o.top || '#B4C3C6', bot: o.bot || '#DCD6C2' }); ctx.fillStyle = o.g || '#9aa07c'; ctx.fillRect(0, o.y || 780, VW, VH - (o.y || 780)); }
function c2frTank(ctx, x, y, s, t, flip) { // the big French Char B1: taller hull, hull gun low in front
  ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1); tank(ctx, 0, 0, s, C.blue, t); ctx.scale(s, s); inkStyle(ctx, 7); ctx.fillStyle = C.blue; rr(ctx, -110, -96, 200, 26, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5f7c93'; rr(ctx, 110, -64, 70, 22, 5); ctx.fill(); ctx.stroke(); ctx.restore();
}
function c2deTank(ctx, x, y, s, t, flip) { ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1); tank(ctx, 0, 0, s, C.slate, t); ctx.restore(); }
function c2glider(ctx, x, y, s = 1, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * (o.flip ? -1 : 1), s); inkStyle(ctx, 6); const col = o.col || LUFT;
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(130, 0); ctx.quadraticCurveTo(122, -24, 82, -26); ctx.lineTo(-140, -12); ctx.lineTo(-172, -54); ctx.lineTo(-192, -54); ctx.lineTo(-182, 4); ctx.lineTo(80, 18); ctx.quadraticCurveTo(126, 16, 130, 0); ctx.closePath(); ctx.fill(); if (!o.sil) ctx.stroke();
  ctx.beginPath(); ctx.moveTo(60, -24); ctx.lineTo(-10, -24); ctx.lineTo(-150, 52); ctx.lineTo(-70, 56); ctx.closePath(); ctx.fill(); if (!o.sil) ctx.stroke();
  if (!o.sil) { ctx.fillStyle = '#B9CCD3'; ctx.beginPath(); ctx.moveTo(108, -14); ctx.quadraticCurveTo(96, -28, 70, -24); ctx.lineTo(74, -10); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(234,223,200,0.75)'; ctx.fillRect(-90, -16, 12, 26); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-20, 18); ctx.lineTo(-30, 30); ctx.lineTo(60, 30); ctx.lineTo(52, 16); ctx.stroke(); }
  ctx.restore();
}
function c2chute(ctx, x, y, s, t) { ctx.save(); ctx.translate(x + Math.sin(t * 2 + x) * 6 * s, y); ctx.rotate(Math.sin(t * 1.7 + x) * 0.1); ctx.scale(s, s); inkStyle(ctx, 5); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(0, -60, 50, Math.PI, 0); ctx.quadraticCurveTo(25, -70, 0, -62); ctx.quadraticCurveTo(-25, -70, -50, -60); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-48, -60); ctx.lineTo(0, 0); ctx.lineTo(48, -60); ctx.moveTo(0, -62); ctx.lineTo(0, 0); ctx.stroke(); ctx.fillStyle = '#6f7a63'; ctx.lineWidth = 4; rr(ctx, -9, -4, 18, 26, 5); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#4b5546'; ctx.beginPath(); ctx.arc(0, -10, 10, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
function c2mill(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 7); ctx.fillStyle = '#8a6d4f'; ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(-45, -300); ctx.lineTo(45, -300); ctx.lineTo(70, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5b4a3a'; ctx.beginPath(); ctx.moveTo(-60, -300); ctx.lineTo(0, -370); ctx.lineTo(60, -300); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3f3428'; rr(ctx, -20, -60, 40, 60, 6); ctx.fill(); ctx.stroke();
  ctx.translate(0, -310); ctx.rotate(t * 0.8); for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * TAU / 4); ctx.fillStyle = '#E8DCC0'; ctx.beginPath(); ctx.rect(8, -14, 230, 36); ctx.fill(); ctx.stroke(); ctx.lineWidth = 3; for (let k = 1; k < 5; k++) { ctx.beginPath(); ctx.moveTo(8 + k * 46, -14); ctx.lineTo(8 + k * 46, 22); ctx.stroke(); } ctx.lineWidth = 7; ctx.restore(); } ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(0, 0, 14, 0, TAU); ctx.fill(); ctx.restore(); }
function c2duck(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 6); ctx.fillStyle = '#E8C547'; ctx.beginPath(); ctx.ellipse(0, -40, 90, 50, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(50, -110, 42, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#D9822F'; ctx.beginPath(); ctx.moveTo(86, -114); ctx.quadraticCurveTo(120, -110, 116, -96); ctx.quadraticCurveTo(100, -92, 84, -98); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(62, -120, 7, 0, TAU); ctx.fill(); ctx.restore(); }
function c2fog(ctx, t, a = 0.7, n = 9) { const r = H.rng(57); for (let i = 0; i < n; i++) { const sp = 30 + r() * 50, w = 380 + r() * 380, y = r() * VH, x = ((r() * (VW + 900) + t * sp) % (VW + 900)) - 450; ctx.fillStyle = `rgba(232,232,226,${a * (0.5 + r() * 0.5)})`; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.28, 0, 0, TAU); ctx.ellipse(x + w * 0.5, y - w * 0.1, w * 0.5, w * 0.22, 0, 0, TAU); ctx.fill(); } }
function c2snowField(ctx, t) { flatBg(ctx, '#C9D0CF', '#E3E3DC'); ctx.fillStyle = '#7d8a7a'; ctx.beginPath(); ctx.moveTo(0, 640); for (let x = 0; x <= VW; x += 60) ctx.lineTo(x, 610 + Math.sin(x * 0.011) * 26); ctx.lineTo(VW, 700); ctx.lineTo(0, 700); ctx.fill(); ctx.fillStyle = '#F2F0EA'; ctx.fillRect(0, 680, VW, 400); const r = H.rng(66); ctx.fillStyle = 'rgba(150,160,165,0.25)'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.ellipse(r() * VW, 720 + r() * 340, 90 + r() * 120, 12 + r() * 10, 0, 0, TAU); ctx.fill(); } ctx.fillStyle = '#6f6a5a'; for (let i = 0; i < 9; i++) { const x = 60 + i * 230; ctx.fillRect(x, 700, 10, 60); } ctx.strokeStyle = '#6f6a5a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(60, 715); ctx.lineTo(1900, 715); ctx.moveTo(60, 735); ctx.lineTo(1900, 735); ctx.stroke(); }
function c2smallPlane(ctx, x, y, s, rot) { fighter(ctx, x, y, s, { kind: 'me109', col: '#7d8790', rot }); }
function c2stove(ctx, x, y, s, t, fire) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 8); ctx.fillStyle = '#3a3a38'; rr(ctx, -110, -300, 220, 300, 30); ctx.fill(); ctx.stroke(); ctx.fillRect(-40, -560, 80, 260); ctx.strokeRect(-40, -560, 80, 260); ctx.fillStyle = '#1e1e1c'; rr(ctx, -70, -200, 140, 110, 10); ctx.fill(); ctx.stroke(); if (fire) { for (let i = 0; i < 4; i++) { const f = Math.sin(t * 12 + i * 2) * 8; ctx.fillStyle = i % 2 ? '#E8A33C' : '#D2602E'; ctx.beginPath(); ctx.moveTo(-50 + i * 30, -95); ctx.quadraticCurveTo(-40 + i * 30, -150 + f, -30 + i * 30 + 10, -95); ctx.fill(); } } ctx.restore(); }
function c2fan(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 6); ctx.fillStyle = '#5f6870'; ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, 0); ctx.lineTo(10, -20); ctx.lineTo(10, -120); ctx.lineTo(-10, -120); ctx.lineTo(-10, -20); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.translate(0, -150); ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); ctx.stroke(); ctx.rotate(t * 14); ctx.fillStyle = '#9fb7c4'; for (let i = 0; i < 3; i++) { ctx.rotate(TAU / 3); ctx.beginPath(); ctx.ellipse(0, -36, 18, 34, 0, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function c2whiteFlag(ctx, x, y, s, t) { flag(ctx, x, y, C.white, s, t); }
function c2rdam(ctx, y, col) { const r = H.rng(77); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, VH); ctx.lineTo(0, y); let x = 0; while (x < VW) { const w = 50 + r() * 110, h = 50 + r() * 120; ctx.lineTo(x, y - h); if (r() > 0.6) { ctx.lineTo(x + w / 2, y - h - 50); } ctx.lineTo(x + w, y - h); x += w; } ctx.lineTo(VW, VH); ctx.closePath(); ctx.fill();
  ctx.fillRect(820, y - 380, 110, 380); ctx.beginPath(); ctx.moveTo(810, y - 380); ctx.lineTo(875, y - 440); ctx.lineTo(940, y - 380); ctx.fill(); ctx.fillRect(600, y - 260, 330, 120);
  ctx.strokeStyle = col; ctx.lineWidth = 14; for (const cx of [1450, 1680]) { ctx.beginPath(); ctx.moveTo(cx, y); ctx.lineTo(cx, y - 300); ctx.lineTo(cx - 180, y - 260); ctx.moveTo(cx, y - 300); ctx.lineTo(cx + 60, y - 280); ctx.stroke(); } }

// ---------- 1. the board ----------
{ const L = "So, here's the board", g = at('On one side, Germany.', 'germany');
  sc(L, (ctx, t, lt) => {
    wood(ctx); ctx.save(); ctx.setLineDash([30, 22]); ctx.strokeStyle = 'rgba(246,240,226,0.6)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(960, 260); ctx.lineTo(960, 1080); ctx.stroke(); ctx.restore();
    big(ctx, 'THE BOARD · MAY 1940', VW / 2, 150, 104, pop(lt, 0.05), { c: C.paper });
    for (let i = 0; i < 4; i++) c2card(ctx, 1180 + (i % 2) * 330, 480 + Math.floor(i / 2) * 330, 260, 290, C.blue, '', 1, (i - 1.5) * 0.04, true);
    const pg = pop(t, g - 0.1); if (pg <= 0) c2card(ctx, 500, 560, 420, 470, C.slate, '', 1, -0.03, true); else c2card(ctx, 500, 560, 420, 470, C.slate, 'GERMANY', pg, -0.03);
    const k = eout(win(t, g, g + 0.8)); const r = H.rng(4);
    for (let i = 0; i < 18; i++) { const sx = 840 + (i % 6) * 48 + Math.sin(i * 7) * 14, sy = 930 + Math.floor(i / 6) * 40 + Math.cos(i * 3) * 10, mine = i < 9, tx = 260 + (i % 5) * 120, ty = 880 + Math.floor(i / 5) * 66; c2token(ctx, mine ? lerp(sx, tx, k) : sx, mine ? lerp(sy, ty, k) : sy, 1.15, mine ? C.slate : [C.blue, C.dusk, C.gold, C2NL][i % 4], i % 3 ? 'inf' : 'arm'); }
  });
  fx('pop', g - 0.1, { gain: 0.4 }); fx('slap', g + 0.3, { gain: 0.3 }); }
{ const L = 'On the other, France', ws = ['france', 'britain', 'belgium', 'netherlands'].map((w) => at(L, w)), cols = [C.blue, C.dusk, C.gold, C2NL], nm = ['FRANCE', 'BRITAIN', 'BELGIUM', 'NETH.'];
  sc(L, (ctx, t, lt) => {
    wood(ctx); c2card(ctx, 260, 560, 300, 340, C.slate, 'GERMANY', 1, -0.03);
    for (let i = 0; i < 4; i++) { const p = pop(t, ws[i] - 0.1), x = 720 + i * 330, y = 520 + (i % 2) * 60; if (p <= 0) c2card(ctx, x, y, 290, 340, C.blue, '', 1, (i - 1.5) * 0.04, true); else c2card(ctx, x, y, 290, 340, cols[i], nm[i], p, (i - 1.5) * 0.04);
      if (p > 0) for (let j = 0; j < 3; j++) c2token(ctx, x - 70 + j * 70, y + 240, 1.0 * clamp(p), cols[i], j === 1 ? 'arm' : 'inf'); }
    big(ctx, 'THE ALLIES', 1215, 150, 100, pop(t, ws[0] - 0.1), { c: C.paper });
  });
  ws.forEach((w) => fx('pop', w - 0.1, { gain: 0.35 })); }
// ---------- 2. on paper ----------
{ const L = 'And on paper, the Allies', a = at(L, 'paper'), b = at(L, 'stronger');
  sc(L, (ctx, t, lt) => {
    c2paperBg(ctx);
    const ang = lerp(0, 0.16, eout(win(t, b - 0.3, b + 0.5))) + Math.sin(t * 2) * 0.01; inkStyle(ctx, 10); ctx.fillStyle = '#6b5a45';
    ctx.beginPath(); ctx.moveTo(860, 1000); ctx.lineTo(1060, 1000); ctx.lineTo(990, 950); ctx.lineTo(990, 330); ctx.lineTo(930, 330); ctx.lineTo(930, 950); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(960, 330); ctx.rotate(ang); rr(ctx, -560, -18, 1120, 36, 14); ctx.fill(); ctx.stroke(); const ends = [[-520, 0], [520, 0]]; ctx.restore();
    ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(960, 330, 30, 0, TAU); ctx.fill(); ctx.stroke();
    ends.forEach(([ex], i) => { const px = 960 + Math.cos(ang) * ex, py = 330 + Math.sin(ang) * ex; inkStyle(ctx, 6); ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 170, py + 300); ctx.moveTo(px, py); ctx.lineTo(px + 170, py + 300); ctx.stroke(); ctx.fillStyle = '#8a7356'; ctx.beginPath(); ctx.moveTo(px - 210, py + 300); ctx.lineTo(px + 210, py + 300); ctx.quadraticCurveTo(px + 160, py + 380, px, py + 380); ctx.quadraticCurveTo(px - 160, py + 380, px - 210, py + 300); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (i === 0) { ctx.fillStyle = C.slate; rr(ctx, px - 90, py + 160, 180, 140, 10); ctx.fill(); ctx.stroke(); txt(ctx, 'GERMANY', px, py + 430, 50, { c: C.ink, st: C.paper, sw: 10 }); }
      else { [C.blue, C.dusk, C.gold, C2NL].forEach((c, j) => { ctx.fillStyle = c; rr(ctx, px - 170 + (j % 2) * 170, py + 300 - 120 - Math.floor(j / 2) * 115, 170, 115, 10); ctx.fill(); ctx.stroke(); }); txt(ctx, 'ALLIES', px, py + 430, 50, { c: C.ink, st: C.paper, sw: 10 }); } });
    txt(ctx, '(on paper)', 960, 140, 76, { f: F.kal, w: 700, c: C.red, a: win(t, a - 0.1, a + 0.3), rot: -0.04 });
  });
  fx('stroke', a, { material: 'pencil', gain: 0.4, dur: 0.5 }); fx('thud', b + 0.2, { gain: 0.4, f: 70 }); }
{ const L = 'More soldiers.', ws = [at(L, 'soldiers'), at(L, 'tanks'), at(L, 'artillery')], ratio = [0.88, 0.6, 0.55], nm = ['SOLDIERS', 'TANKS', 'GUNS'];
  sc(L, (ctx, t, lt) => {
    c2paperBg(ctx);
    inkStyle(ctx, 6); ctx.fillStyle = C.blue; rr(ctx, 1080, 90, 60, 44, 6); ctx.fill(); ctx.stroke(); txt(ctx, 'ALLIES', 1160, 114, 44, { al: 'left' }); ctx.fillStyle = C.slate; rr(ctx, 1440, 90, 60, 44, 6); ctx.fill(); ctx.stroke(); txt(ctx, 'GERMANY', 1520, 114, 44, { al: 'left' });
    for (let i = 0; i < 3; i++) { const y = 330 + i * 250, p = win(t, ws[i] - 0.15, ws[i] + 0.7), e = eout(p);
      txt(ctx, nm[i], 330, y, 60, { c: C.ink, a: 0.35 + 0.65 * clamp(p * 3) });
      if (i === 0) PX(ctx, 'fsolF', 110, y + 95, 0.42, { mouth: 'smile' }, t); else if (i === 1) tank(ctx, 120, y + 30, 0.55, C.blue, t); else { inkStyle(ctx, 6); ctx.fillStyle = '#5a5d57'; ctx.beginPath(); ctx.arc(110, y + 30, 34, 0, TAU); ctx.fill(); ctx.stroke(); ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(110, y + 20); ctx.lineTo(190, y - 40); ctx.stroke(); }
      inkStyle(ctx, 6); ctx.fillStyle = C.blue; rr(ctx, 560, y - 70, Math.max(10, 1220 * e), 62, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.slate; rr(ctx, 560, y + 10, Math.max(10, 1220 * ratio[i] * e), 62, 10); ctx.fill(); ctx.stroke();
      if (p >= 1) tick(ctx, 1830, y - 40, 34, 1, C.olive); }
  });
  ws.forEach((w) => fx('blip', w, { gain: 0.35 })); }
{ const L = 'Many French tanks', a = at(L, 'thicker'), b = at(L, 'bigger'), c = at('On paper.');
  sc(L, (ctx, t, lt) => {
    c2ground(ctx, t, { y: 740 });
    const k = eout(win(lt, 0, 0.8)); c2frTank(ctx, lerp(-400, 560, k), 930, 3.0, t); c2deTank(ctx, lerp(2300, 1520, k), 930, 1.9, t, true);
    tag(ctx, 'FRENCH CHAR B1', 560, 1020, { px: 44, col: C.blue }); tag(ctx, 'GERMAN TANK', 1520, 1020, { px: 44, col: C.slate });
    const pa = pop(t, a - 0.1); if (pa > 0) { arrow(ctx, 380, 300, 470, 600, win(t, a - 0.1, a + 0.3), C.gold, 20); c2lab(ctx, 'THICKER ARMOUR', 400, 230, pa, C.ink, 50); }
    const pb = pop(t, b - 0.1); if (pb > 0) { arrow(ctx, 1080, 320, 1040, 700, win(t, b - 0.1, b + 0.3), C.gold, 20); c2lab(ctx, 'BIGGER GUNS', 1120, 250, pb, C.ink, 50); }
    stamp(ctx, 'ON PAPER', 960, 520, win(t, c - 0.05, c + 0.2), { px: 150 });
  }, { punch: c - at(L) + 0.1 });
  fx('pop', a - 0.1, { gain: 0.35 }); fx('pop', b - 0.1, { gain: 0.35 }); fx('stamp', c, { gain: 0.6 }); }
// ---------- 3. lesson of 1914-18 ----------
{ const L = 'France had learned one big lesson';
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9AE97', '#7f735c', { fy: 880 });
    inkStyle(ctx, 10); ctx.fillStyle = '#6b4a2f'; rr(ctx, 700, 130, 1120, 600, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3d4a3f'; rr(ctx, 730, 160, 1060, 540, 6); ctx.fill();
    const w = win(lt, 0, 0.9); ctx.save(); ctx.beginPath(); ctx.rect(730, 160, 120 + 940 * w, 200); ctx.clip(); txt(ctx, 'LESSON No. 1', 1260, 250, 90, { f: F.hand, c: '#EDEBE2' }); ctx.restore();
    const w2 = win(t, at(L, 'first') - 0.1, at(L, 'war') + 0.4); ctx.save(); ctx.beginPath(); ctx.rect(730, 360, 120 + 940 * w2, 300); ctx.clip(); txt(ctx, '(from 1914–1918)', 1260, 400, 70, { f: F.hand, c: '#EDEBE2' }); ctx.restore();
    ctx.save(); ctx.strokeStyle = '#EDEBE2'; ctx.lineWidth = 6; ctx.lineCap = 'round'; const w3 = win(lt, 0.2, 1.4); ctx.beginPath(); ctx.rect(730, 450, 120 + 940 * w3, 250); ctx.clip(); ctx.beginPath(); ctx.moveTo(900, 520); ctx.lineTo(1000, 520); ctx.lineTo(1030, 640); ctx.lineTo(1490, 640); ctx.lineTo(1520, 520); ctx.lineTo(1620, 520); ctx.stroke(); for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(1100 + i * 90, 610, 18, Math.PI, 0); ctx.stroke(); } txt(ctx, 'trench', 1260, 690, 40, { f: F.hand, c: '#EDEBE2' }); ctx.restore();
    cross(ctx, 1260, 580, 150, win(t, at(L, 'war') + 0.1, at(L, 'war') + 0.6), '#E8A0A0');
    PX(ctx, 'gam', 420, 1050, 2.0, { mouth: 'flat', brows: 'up', armR: 'point', talk: true, look: 1 }, t); tag(ctx, 'THE FRENCH ARMY', 420, 1030, { px: 36, col: C.blue });
  });
  fx('stroke', at(L) + 0.3, { material: 'chalk', gain: 0.4, dur: 1.2 }); }
{ const L = 'Never again would the country', a = at(L, 'four'), b = at(L, 'trenches');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#B9AB8C', '#9F8F70'); ctx.fillStyle = '#6e5a42'; ctx.fillRect(0, 560, VW, 520);
    ctx.fillStyle = '#4f4030'; ctx.beginPath(); ctx.moveTo(160, 560); ctx.lineTo(220, 980); ctx.lineTo(1700, 980); ctx.lineTo(1760, 560); ctx.closePath(); ctx.fill(); inkStyle(ctx, 7); ctx.stroke();
    ctx.fillStyle = '#9a8662'; for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.ellipse(170 + i * 93, 548 - (i % 2) * 18, 52, 24, 0, 0, TAU); ctx.fill(); ctx.stroke(); }
    inkStyle(ctx, 4); for (let i = 0; i < 6; i++) { const x = 120 + i * 340; ctx.beginPath(); ctx.moveTo(x, 520); ctx.lineTo(x, 430); ctx.stroke(); } ctx.beginPath(); for (let x = 120; x < 1820; x += 20) ctx.lineTo(x, 450 + (x % 40 ? -12 : 12)); ctx.stroke();
    for (let i = 0; i < 3; i++) PX(ctx, 'fsolF', 560 + i * 380, 990, 1.05, { mouth: i === 1 ? 'wavy' : 'frown', brows: 'worry', seed: i, outfit: '#8b8f86', hatCol: '#6f726a' }, t + i);
    ctx.strokeStyle = 'rgba(80,80,90,0.45)'; ctx.lineWidth = 3; const r = H.rng(8); for (let i = 0; i < 120; i++) { const x = (r() * VW + t * 120) % VW, y = (r() * VH + t * 900) % VH; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 34); ctx.stroke(); }
    if (t > a - 0.15) { const n = 1 + Math.min(3, Math.floor((t - a + 0.1) / 0.22)); ctx.save(); ctx.translate(1600, 230); inkStyle(ctx, 7); ctx.fillStyle = C.white; rr(ctx, -150, -130, 300, 260, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.brick; rr(ctx, -150, -130, 300, 70, 12); ctx.fill(); ctx.stroke(); txt(ctx, 'YEAR', 0, -94, 44, { c: C.white }); txt(ctx, String(n), 0, 40, 140); ctx.restore(); }
    txt(ctx, '1914 – 1918', 420, 170, 96, { c: '#5a4630', st: '#cdbf9e', sw: 12, a: win(lt, 0, 0.3) });
    stamp(ctx, 'NEVER AGAIN', 860, 330, win(t, b - 0.05, b + 0.2), { px: 120 });
    ctx.fillStyle = 'rgba(120,90,50,0.18)'; ctx.fillRect(0, 0, VW, VH);
  });
  for (let i = 0; i < 4; i++) fx('tock', a + i * 0.22, { gain: 0.35, minor: true }); fx('stamp', b, { gain: 0.55 }); }
// ---------- 4. the Maginot Line ----------
{ const L = 'So it built the Maginot Line.', a = at(L, 'maginot');
  sc(L, (ctx, t, lt) => {
    c2ground(ctx, t, { y: 700, g: '#8f9a6c' }); ctx.fillStyle = '#7f8a5e'; ctx.beginPath(); ctx.moveTo(0, 760); for (let x = 0; x <= VW; x += 80) ctx.lineTo(x, 730 + Math.sin(x * 0.006) * 30); ctx.lineTo(VW, VH); ctx.lineTo(0, VH); ctx.fill();
    for (let i = 0; i < 4; i++) { const g = i < 2 ? 1 : eout(win(lt, 0.1 + (i - 2) * 0.5, 0.7 + (i - 2) * 0.5)); ctx.save(); ctx.translate(270 + i * 460, 830); ctx.scale(1, g); bunker(ctx, 0, 0, 1.75); ctx.restore(); if (g > 0 && g < 1) { ctx.fillStyle = 'rgba(200,190,170,0.6)'; ctx.beginPath(); ctx.arc(270 + i * 460, 820, 160 * (1 - g) + 50, 0, TAU); ctx.fill(); } }
    for (let i = 0; i < 2; i++) PX(ctx, 'civ', ((lt * 90 + i * 900) % 2200) - 150, 1040, 1.0, { walk: true, mouth: 'smile', seed: i, armR: 'fwd', armL: 'fwd' }, t + i);
    big(ctx, 'THE MAGINOT LINE', VW / 2, 200, 130, pop(t, a - 0.1), { c: C.paper });
    cap(ctx, 'Built 1929–1938 · along the German border', win(t, a + 0.4, a + 0.8));
  });
  fx('thud', at(L) + 0.1, { gain: 0.4, f: 70 }); fx('thud', at(L) + 0.5, { gain: 0.4, f: 70 }); fx('impact', a, { gain: 0.35 }); }
function c2magi(ctx, t, ws) {
  sky(ctx, t, { top: '#AFC0C4', bot: '#DCD5C0', h: 400, n: 3, cy: 70 });
  ctx.fillStyle = '#8f9a6c'; ctx.fillRect(0, 360, VW, 50); ctx.fillStyle = '#8a7457'; ctx.fillRect(0, 405, VW, 680); inkStyle(ctx, 7); ctx.beginPath(); ctx.moveTo(0, 405); ctx.lineTo(VW, 405); ctx.stroke();
  const r = H.rng(14); ctx.fillStyle = 'rgba(60,45,30,0.25)'; for (let i = 0; i < 60; i++) { ctx.beginPath(); ctx.arc(r() * VW, 420 + r() * 660, 4 + r() * 8, 0, TAU); ctx.fill(); }
  for (const x of [330, 960, 1590]) { ctx.fillStyle = '#b8b2a2'; inkStyle(ctx, 7); ctx.fillRect(x - 40, 380, 80, 230); ctx.strokeRect(x - 40, 380, 80, 230); bunker(ctx, x, 400, 0.95); }
  const room_ = (x, y, w, h) => { ctx.fillStyle = '#c9c3b2'; inkStyle(ctx, 8); rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.stroke(); };
  room_(80, 600, 560, 230); room_(700, 600, 520, 230); room_(1280, 600, 560, 230); room_(60, 880, 1800, 150);
  // kitchen
  ctx.fillStyle = '#3a3a38'; rr(ctx, 380, 700, 160, 120, 8); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8a8474'; rr(ctx, 410, 660, 100, 46, 8); ctx.fill(); ctx.stroke(); for (let i = 0; i < 4; i++) { const ph = (t * 0.6 + i / 4) % 1; ctx.fillStyle = `rgba(255,255,255,${0.7 * (1 - ph)})`; ctx.beginPath(); ctx.arc(460 + Math.sin(t * 3 + i) * 12, 650 - ph * 50, 12 + ph * 16, 0, TAU); ctx.fill(); }
  PX(ctx, 'fsolF', 230, 826, 0.62, { mouth: 'smile', armR: 'fwd', dir: 1 }, t);
  // hospital
  ctx.fillStyle = C.white; inkStyle(ctx, 6); rr(ctx, 800, 750, 300, 50, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9fb7c4'; rr(ctx, 860, 735, 240, 30, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(830, 730, 26, 0, TAU); ctx.fill(); ctx.stroke(); ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(810, 800); ctx.lineTo(810, 826); ctx.moveTo(1090, 800); ctx.lineTo(1090, 826); ctx.stroke();
  ctx.fillStyle = C.white; rr(ctx, 1110, 630, 80, 80, 8); ctx.fill(); ctx.stroke(); txt(ctx, 'H', 1150, 672, 56, { c: C.red });
  // air conditioning
  PX(ctx, 'fsolF', 1470, 826, 0.62, { mouth: 'grin', eyes: 'happy', armL: 'up', armR: 'up' }, t); c2fan(ctx, 1680, 826, 0.9, t);
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 5; for (let i = 0; i < 4; i++) { const ph = (t * 1.5 + i / 4) % 1, x = 1610 - ph * 140; ctx.globalAlpha = 1 - ph; ctx.beginPath(); ctx.moveTo(x, 650 + i * 22); ctx.quadraticCurveTo(x - 30, 640 + i * 22, x - 60, 650 + i * 22); ctx.stroke(); } ctx.globalAlpha = 1;
  // railway
  ctx.strokeStyle = '#5a5246'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(70, 1010); ctx.lineTo(1850, 1010); ctx.stroke(); const tx = ((t * 160) % 2200) - 300; for (let i = 0; i < 3; i++) { const x = tx - i * 150; if (x < 0 || x > 1800) continue; ctx.save(); ctx.beginPath(); ctx.rect(62, 882, 1796, 146); ctx.clip(); inkStyle(ctx, 5); ctx.fillStyle = i === 0 ? C.brick : '#7a6a55'; rr(ctx, x - 65, 945, 130, 55, 8); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(x - 35, 1003, 11, 0, TAU); ctx.arc(x + 35, 1003, 11, 0, TAU); ctx.fill(); ctx.restore(); }
  const lab = (s, x, y, w) => { if (w == null) return; c2lab(ctx, s, x, y, pop(NOW, w - 0.1), C.ink, 40); };
  lab('CONCRETE FORTS', 960, 300, ws[0]); lab('UNDERGROUND RAILWAY', 420, 975, ws[1]); lab('HOSPITAL', 960, 856, ws[2]); lab('KITCHEN', 360, 856, ws[3]); lab('AIR CONDITIONING!', 1560, 856, ws[4]);
}
{ const L = 'Concrete forts', ws = ['concrete', 'underground', 'hospitals', 'kitchens', 'air'].map((w) => at(L, w));
  sc(L, (ctx, t, lt) => c2magi(ctx, t, ws));
  ws.forEach((w, i) => fx(i === 4 ? 'sparkle' : 'pop', w - 0.1, { gain: 0.35 })); }
// ---------- 5. it worked; they didn't need to ----------
{ const L = 'And it worked.', a = at(L, 'worked'), h = at(L, 'head'), n = at('Because they didn', 'need');
  sc(L, (ctx, t, lt) => {
    c2ground(ctx, t, { y: 820 });
    inkStyle(ctx, 9); ctx.fillStyle = '#A9A495'; ctx.beginPath(); ctx.moveTo(1240, 830); ctx.lineTo(1300, 330); ctx.lineTo(1920, 300); ctx.lineTo(1920, 830); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2f2f2f'; for (let i = 0; i < 3; i++) { rr(ctx, 1380 + i * 170, 460 + i * 10, 110, 26, 8); ctx.fill(); } ctx.fillStyle = '#8f8a7c'; ctx.fillRect(1290, 700, 630, 20);
    txt(ctx, 'MAGINOT LINE', 1600, 620, 52, { c: C.paper, st: C.ink, sw: 10 });
    tick(ctx, 1600, 220, 70, win(t, a - 0.1, a + 0.3), C.olive);
    const sk = clamp((t - at(L)) / Math.max(0.5, h - at(L))), back = t > h + 0.1, sx = back ? lerp(1080, 840, clamp((t - h - 0.1) / 1.6)) : lerp(800, 1080, eout(sk));
    PX(ctx, 'gsol', sx, 1000, 1.0, { walk: sk < 1 || back, dir: back ? -1 : 1, mouth: back ? 'wavy' : 'flat', brows: back ? 'worry' : 'flat', sweat: back }, t);
    if (back) bubble(ctx, 'Nope.', sx + 40, 520, sx, 700, pop(t, h + 0.1), { px: 64 });
    const grin = t > n - 0.15; PX(ctx, 'gen', 480, 1050, 1.9, { mouth: grin ? 'grin' : 'flat', brows: grin ? 'angry' : 'flat', armL: grin ? 'point' : 'down', armR: grin ? 'hip' : 1.9, look: grin ? -1 : 1 }, t);
    if (grin) { const p = pop(t, n - 0.1); c2pop(ctx, 130, 300, p, () => { inkStyle(ctx, 7); ctx.fillStyle = '#6b5a45'; ctx.fillRect(-10, -60, 20, 330); ctx.strokeRect(-10, -60, 20, 330); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-60, -110); ctx.lineTo(200, -110); ctx.lineTo(240, -60); ctx.lineTo(200, -10); ctx.lineTo(-60, -10); ctx.closePath(); ctx.fill(); ctx.stroke(); txt(ctx, 'BELGIUM', 80, -58, 46); }); }
  });
  fx('ding', a, { gain: 0.3, f: 'E5' }); fx('error', h + 0.1, { gain: 0.25 }); fx('pop', n - 0.1, { gain: 0.4 }); }
{ const L = 'The line covered the border', b = at('But it stopped where Belgium began.', 'belgium');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'west40', { lon: 4.9, lat: 49.7, z: 135 }, () => ({ labels: ['fra', 'ger', 'bel', 'lux', 'nld'], over: [{ k: 'magi', parent: 'fra', col: C.ink, hatch: C.gold, p: win(lt, 0.1, 1.6), from: [7.6, 48.6], r: 5 }],
      lines: [{ pts: [[7.55, 47.65], [7.75, 48.3], [8.15, 48.95], [7.4, 49.15], [6.6, 49.25], [5.9, 49.5]], col: C.ink, w: 30, p: win(lt, 0.1, 1.6) }, { pts: [[7.55, 47.65], [7.75, 48.3], [8.15, 48.95], [7.4, 49.15], [6.6, 49.25], [5.9, 49.5]], col: C.gold, w: 18, dash: [10, 8], p: win(lt, 0.1, 1.6) }].concat(t > b - 0.15 ? [{ pts: [[2.55, 51.08], [3.2, 50.75], [4.2, 50.25], [4.85, 50.0], [5.0, 49.75], [5.5, 49.52]], col: C.red, w: 12, dash: [18, 12], p: win(t, b - 0.1, b + 0.6) }] : []) }), (cam) => {
      const m = proj(cam, 7.2, 48.9); if (lt > 1.2) c2lab(ctx, 'FORTS', m[0] + 120, m[1] + 90, pop(lt, 1.2), C.ink, 40);
      if (t > b) { const q = proj(cam, 3.6, 50.5); c2lab(ctx, 'NO FORTS HERE', q[0] - 40, q[1] + 120, pop(t, b + 0.3), C.red, 44); }
    });
  });
  fx('stroke', at(L) + 0.2, { material: 'marker', gain: 0.4, dur: 1.2 }); fx('error', b + 0.1, { gain: 0.3 }); }
// ---------- 6. the French plan ----------
{ const L = 'So the French plan was simple.', a = at(L, 'simple');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#C9C3B0', '#8f8a7c', { fy: 880, panel: '#aaa48f' });
    inkStyle(ctx, 8); ctx.fillStyle = '#6b4a2f'; ctx.beginPath(); ctx.moveTo(1050, 1000); ctx.lineTo(1150, 300); ctx.moveTo(1650, 1000); ctx.lineTo(1550, 300); ctx.stroke();
    sheet(ctx, 1350, 470, 600, 620, { title: ['THE PLAN'], tpx: 70 }); arrow(ctx, 1350, 700, 1350, 420, win(lt, 0, 0.6), C.blue, 40); txt(ctx, 'GO NORTH', 1350, 740, 54, { f: F.kal, w: 700, c: C.blue, a: win(lt, 0.6, 1.0) });
    PX(ctx, 'gam', 520, 1050, 2.0, { mouth: 'smile', brows: 'up', armR: 'point', look: 1, talk: true }, t);
    stamp(ctx, 'SIMPLE', 1350, 880, win(t, a - 0.05, a + 0.2), { px: 80, col: C.olive });
  });
  fx('stroke', at(L) + 0.2, { material: 'marker', gain: 0.4, dur: 0.6 }); fx('stamp', a, { gain: 0.45 }); }
{ const L = 'If Germany attacked through Belgium', a = at(L, '1914');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 4.6, lat: 50.3, z: 105 }, 'west40', () => ({ labels: ['fra', 'ger', 'bel', 'nld'], cities: ['paris', 'brussels'] }), (cam) => {
      mapArrow(ctx, cam, [[7.3, 51.2], [3.6, 51.3], [2.9, 49.5]], win(lt, 0.2, 2.4), C.slate, 34);
      if (t > a - 0.2) { const q = proj(cam, 5.4, 49.2); ctx.save(); ctx.globalAlpha = 0.7; mapArrow(ctx, cam, [[7.3, 51.0], [3.9, 51.0], [3.1, 49.3]], 1, C.grey, 14); ctx.restore(); c2lab(ctx, 'JUST LIKE 1914', q[0], q[1] - 110, pop(t, a - 0.1), C.slate, 46); }
    });
  });
  fx('whoosh', at(L) + 0.2, { gain: 0.3, dur: 1.2 }); fx('pop', a - 0.1, { gain: 0.35 }); }
{ const L = 'the best French armies and the British would', n = at(L, 'north');
  sc(L, (ctx, t, lt) => {
    c2ground(ctx, t, { y: 760 }); ctx.fillStyle = '#b5a98c'; ctx.fillRect(0, 900, VW, 120);
    for (let i = 0; i < 9; i++) { const x = ((i * 320 - lt * 150) % 2880 + 2880) % 2880 - 300; ctx.save(); ctx.translate(x, 780); pine(ctx, 0, 0, 0.6, false); ctx.restore(); }
    const sx = 1460, k = lt * 60; inkStyle(ctx, 7); ctx.fillStyle = '#6b5a45'; ctx.fillRect(sx + 120 - k * 0.2, 420, 22, 480); ctx.strokeRect(sx + 120 - k * 0.2, 420, 22, 480); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(sx - 120 - k * 0.2, 420); ctx.lineTo(sx + 300 - k * 0.2, 420); ctx.lineTo(sx + 360 - k * 0.2, 480); ctx.lineTo(sx + 300 - k * 0.2, 540); ctx.lineTo(sx - 120 - k * 0.2, 540); ctx.closePath(); ctx.fill(); ctx.stroke(); txt(ctx, 'BELGIUM', sx + 100 - k * 0.2, 482, 60);
    c2frTank(ctx, 360 + Math.sin(t) * 10, 960, 0.9, t);
    for (let i = 0; i < 5; i++) PX(ctx, i % 2 ? 'bsol' : 'fsolF', 470 + i * 190 + Math.sin(t * 2 + i) * 14, 1040, 1.2, { walk: true, mouth: 'grin', brows: 'up', armR: 'fwd', seed: i, lean: 0.12 }, t * 1.4 + i);
    big(ctx, 'NORTH, QUICK!', 760, 200, 110, pop(t, n - 0.1), { c: C.paper });
    tag(ctx, 'FRANCE + BRITAIN', 760, 340, { px: 40, col: C.blue });
  });
  fx('whoosh', n - 0.1, { gain: 0.35, dur: 0.6 }); for (let i = 0; i < 5; i++) fx('tock', at(L) + 0.3 + i * 0.5, { gain: 0.15, minor: true }); }
// ---------- 7. Germany's first plan ----------
{ const L = "And Germany's first plan", a = at(L, 'exactly');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#8E8676', '#5f574a', { fy: 860, stripes: true });
    desk(ctx, 960, 1000, 900, 170);
    PX(ctx, 'gen', 300, 1060, 1.9, { mouth: 'smirk', brows: 'up', armR: 'point', look: 1 }, t); PX(ctx, 'c2gen2', 1620, 1060, 1.9, { mouth: 'flat', brows: 'flat', dir: -1, look: -1, armL: 1.2 }, t + 1);
    sheet(ctx, 960, 470, 620, 560, { title: ['PLAN YELLOW', '(version 1)'], tpx: 54, k: pop(lt, 0.05) });
    ctx.save(); ctx.strokeStyle = C.slate; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1180, 500); ctx.quadraticCurveTo(780, 470, 800, 690); ctx.stroke(); ctx.fillStyle = C.slate; ctx.beginPath(); ctx.moveTo(770, 670); ctx.lineTo(830, 670); ctx.lineTo(805, 720); ctx.closePath(); ctx.fill(); ctx.restore();
    stamp(ctx, 'COPY OF 1914', 960, 640, win(t, a - 0.05, a + 0.2), { px: 76 });
  });
  fx('paper', at(L) + 0.1, { gain: 0.4 }); fx('stamp', a, { gain: 0.5 }); }
{ const L = 'A big hook through Belgium';
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 4.4, lat: 50.4, z: 120 }, { lon: 4.6, lat: 50.4, z: 165 }, () => ({ labels: ['fra', 'ger', 'bel', 'nld'], cities: ['paris', 'brussels'] }), (cam) => {
      mapArrow(ctx, cam, [[7.4, 51.6], [3.0, 51.6], [2.4, 49.2]], win(lt, 0.1, 2.2), C.slate, 46);
      mapArrow(ctx, cam, [[7.0, 50.6], [4.4, 50.8], [3.6, 49.4]], win(lt, 0.4, 2.4), C.slate, 30);
      const q = proj(cam, 4.6, 51.95); c2lab(ctx, 'THE BIG HOOK', q[0], Math.max(150, q[1] - 70), pop(lt, 0.8), C.slate, 48);
    });
  });
  fx('whoosh', at(L) + 0.1, { gain: 0.45, dur: 1.6 }); }
// ---------- 8. the plane in the fog ----------
{ const L = 'And then a plane crashed.';
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#A9B2B2', '#D6D8D2'); c2fog(ctx, t, 0.6);
    const x = 600 + lt * 260, y = 480 + Math.sin(lt * 4) * 60; c2smallPlane(ctx, x, y, 2.6, Math.sin(lt * 4) * 0.25);
    for (let i = 0; i < 6; i++) { const ph = (t * 1.2 + i / 6) % 1; ctx.fillStyle = `rgba(90,90,90,${0.5 * (1 - ph)})`; ctx.beginPath(); ctx.arc(x - 150 - ph * 300, y - 10 + Math.sin(i) * 20, 20 + ph * 40, 0, TAU); ctx.fill(); }
    c2fog(ctx, t + 40, 0.45, 5);
    txt(ctx, 'sputter... cough...', 1300, 780, 70, { f: F.kal, w: 700, c: C.ink, a: win(lt, 0.3, 0.6), rot: -0.05 });
  });
  fx('buzz', at(L), { gain: 0.2, dur: 1.4 }); }
{ const L = 'In January 1940, a small German plane', f = at(L, 'fog'), l = at(L, 'landed'), b = at(L, 'belgium');
  sc(L, (ctx, t, lt) => {
    c2snowField(ctx, t); const k = clamp((t - (l - 1.0)) / 1.4);
    let x, y, rot; if (t < l - 1.0) { const u = t - at(L); x = 960 + Math.cos(u * 1.3) * 480; y = 420 + Math.sin(u * 1.3) * 110; rot = Math.cos(u * 1.3) > 0 ? 0.1 : -0.1; } else { const e = eout(k); x = lerp(960 + Math.cos((l - 1 - at(L)) * 1.3) * 480, 1250, e); y = lerp(420, 820, Math.min(1, e * 1.2)); rot = lerp(0.25, 0.05, e); }
    if (k >= 1) { x = 1250 + Math.sin(t * 30) * (t < l + 0.8 ? 2 : 0); y = 820; rot = 0.05; }
    c2smallPlane(ctx, x, y, 2.3, rot);
    if (k > 0.7) { for (let i = 0; i < 8; i++) { const ph = clamp((t - l + 0.2) / 1.5); ctx.fillStyle = `rgba(255,255,255,${0.8 * (1 - ph)})`; ctx.beginPath(); ctx.arc(1100 - i * 40, 850 - ph * 80 * (i % 3), 30 + ph * 50, 0, TAU); ctx.fill(); } }
    if (t < l) { const q = pop(t, f - 0.1); if (q > 0) txt(ctx, '?', x, y - 170, 120, { c: C.ink, a: clamp(q) }); }
    c2fog(ctx, t, 0.55 * (1 - clamp((t - l) / 2)), 7);
    chip(ctx, '10 JANUARY 1940', pop(lt, 0.2) > 0 ? 1 : 0, { col: C.slate });
    const pb = pop(t, b - 0.1); c2pop(ctx, 400, 860, pb, () => { inkStyle(ctx, 7); ctx.fillStyle = '#6b5a45'; ctx.fillRect(-12, -260, 24, 280); ctx.strokeRect(-12, -260, 24, 280); ctx.fillStyle = C.gold; rr(ctx, -200, -330, 400, 110, 10); ctx.fill(); ctx.stroke(); txt(ctx, 'BELGIUM', 0, -272, 64); });
  }, { punch: l - at(L) + 0.3 });
  fx('buzz', at(L), { gain: 0.15, dur: 2.5 }); fx('thud', l + 0.2, { gain: 0.5, f: 60 }); fx('pop', b - 0.1, { gain: 0.35 }); }
{ const L = 'On board was a major', a = at(L, 'secret');
  sc(L, (ctx, t, lt) => {
    c2snowField(ctx, t); c2smallPlane(ctx, 1450, 800, 2.3, 0.05); c2fog(ctx, t, 0.25, 4);
    const pk = pop(t, a - 0.1); PX(ctx, 'c2maj', 640, 1040, 1.9, { mouth: pk > 0 ? 'o' : 'flat', brows: 'worry', eyes: pk > 0 ? 'wide' : undefined, armR: 0.6, sweat: pk > 0, look: 1 }, t);
    ctx.save(); ctx.translate(820, 830); inkStyle(ctx, 7); ctx.fillStyle = '#6b4a2f'; rr(ctx, -80, -60, 160, 120, 12); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-30, -60); ctx.quadraticCurveTo(0, -100, 30, -60); ctx.stroke(); ctx.restore();
    tag(ctx, 'A GERMAN MAJOR', 640, 1020, { px: 36, col: C.slate });
    if (pk > 0) { sheet(ctx, 1150, 380, 520, 420, { k: pk, title: ['TOP SECRET'], tpx: 60, tc: C.red, body: ['the invasion plan', 'for the West'], bpx: 52, rot: 0.05 }); }
  });
  fx('paper', a - 0.1, { gain: 0.45 }); fx('ding', a + 0.1, { gain: 0.3, f: 'C6' }); }
{ const L = 'He tried to burn them in a field.', b = at(L, 'burn');
  sc(L, (ctx, t, lt) => {
    c2snowField(ctx, t);
    PX(ctx, 'c2maj', 820, 1060, 1.9, { mouth: 'grit', brows: 'worry', lean: 0.15, armR: 1.2, armL: 1.0, sweat: true, look: 1 }, t);
    const fl = win(t, b - 0.1, b + 0.2) * (0.6 + 0.4 * Math.sin(t * 9)) * (t > b + 1.2 ? 0.25 : 1);
    sheet(ctx, 1250, 920, 420, 260, { title: ['SECRET'], tpx: 54, lines: 2, rot: -0.12 + Math.sin(t * 5) * 0.04 });
    if (fl > 0) { for (let i = 0; i < 3; i++) { const fx_ = 1080 + i * 60, hh = (150 + i * 30) * fl * (0.8 + 0.2 * Math.sin(t * 13 + i)); ctx.fillStyle = '#E8A33C'; inkStyle(ctx, 5); ctx.beginPath(); ctx.moveTo(fx_ - 34, 810); ctx.quadraticCurveTo(fx_ - 30, 810 - hh * 0.6, fx_ + Math.sin(t * 9 + i) * 14, 810 - hh); ctx.quadraticCurveTo(fx_ + 30, 810 - hh * 0.6, fx_ + 34, 810); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#D2602E'; ctx.beginPath(); ctx.moveTo(fx_ - 16, 810); ctx.quadraticCurveTo(fx_, 810 - hh * 0.6, fx_ + 16, 810); ctx.closePath(); ctx.fill(); } }
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 5; i++) { const ph = (t * 1.3 + i / 5) % 1, x = 1900 - ph * 900; ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.beginPath(); ctx.moveTo(x, 650 + i * 50); ctx.quadraticCurveTo(x - 80, 630 + i * 50, x - 160, 650 + i * 50); ctx.stroke(); } ctx.globalAlpha = 1;
    txt(ctx, 'too windy!', 1450, 380, 90, { f: F.kal, w: 700, c: C.ink, a: win(t, b + 1.0, b + 1.3), rot: -0.05 });
  });
  fx('click', b, { gain: 0.4 }); fx('whoosh', b + 0.9, { gain: 0.3, dur: 0.8 }); }
{ const L = 'Then in a stove.', b = at(L, 'belgians');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9AE97', '#7f735c', { fy: 900, panel: '#a69a80' });
    c2stove(ctx, 960, 960, 1.15, t, true);
    const pulled = t > b - 0.1; PX(ctx, 'c2maj', 520, 1060, 1.7, { mouth: pulled ? 'o' : 'grit', brows: 'worry', eyes: pulled ? 'wide' : undefined, armR: pulled ? 'shrug' : 1.4, sweat: true, look: 1 }, t);
    PX(ctx, 'c2bel', 1420, 1060, 1.7, { dir: -1, mouth: pulled ? 'grin' : 'flat', brows: pulled ? 'up' : 'angry', armL: pulled ? 'up' : 'point', look: -1 }, t + 1);
    if (pulled) { const k = eout(win(t, b - 0.1, b + 0.6)); ctx.save(); sheet(ctx, lerp(960, 1060, k), lerp(820, 300, k), 300, 360, { title: ['PLAN'], tpx: 50, lines: 4, rot: 0.1 }); ctx.restore(); const sx = lerp(960, 1060, k), sy = lerp(820, 300, k); ctx.fillStyle = '#2a2420'; ctx.beginPath(); ctx.moveTo(sx - 160, sy + 60); for (let i = 0; i <= 8; i++) ctx.lineTo(sx - 160 + i * 40, sy + 90 + (i % 2 ? -26 : 10)); ctx.lineTo(sx + 160, sy + 190); ctx.lineTo(sx - 160, sy + 190); ctx.closePath(); ctx.fill(); c2lab(ctx, 'HALF BURNED', sx + 380, sy - 120, pop(t, b + 0.5), C.brick, 40); }
    tag(ctx, 'BELGIAN SOLDIER', 1420, 1030, { px: 34, col: '#5e5a40' });
  });
  fx('whoosh', b - 0.1, { gain: 0.35, dur: 0.5 }); fx('paper', b + 0.1, { gain: 0.45 }); }
{ const L = 'So now the Allies knew the plan.', b = at('Or thought they did.', 'thought');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#C9C3B0', '#8f8a7c', { fy: 880, panel: '#aaa48f' });
    const doubt = t > b - 0.1; PX(ctx, 'gam', 480, 1050, 1.9, { mouth: doubt ? 'wavy' : 'grin', brows: doubt ? 'worry' : 'up', armR: 'fwd', look: 1 }, t); PX(ctx, 'gort', 1440, 1050, 1.9, { mouth: doubt ? 'flat' : 'smile', brows: doubt ? 'worry' : 'up', dir: -1, look: -1, armL: 'fwd' }, t + 1);
    sheet(ctx, 960, 470, 440, 520, { title: ['GERMAN', 'PLAN'], tpx: 60, lines: 4, rot: Math.sin(t) * 0.03 }); ctx.fillStyle = '#2a2420'; ctx.beginPath(); ctx.moveTo(740, 640); ctx.lineTo(800, 610); ctx.lineTo(860, 650); ctx.lineTo(940, 600); ctx.lineTo(1020, 660); ctx.lineTo(1100, 610); ctx.lineTo(1180, 650); ctx.lineTo(1180, 730); ctx.lineTo(740, 730); ctx.closePath(); ctx.fill();
    tick(ctx, 760, 170, 60, win(lt, 0.4, 0.8), C.olive);
    if (doubt) for (let i = 0; i < 2; i++) txt(ctx, '?', [700, 1220][i], 200 + Math.sin(t * 3 + i) * 10, 130, { c: C.gold, st: C.ink, sw: 12, a: clamp(pop(t, b - 0.1 + i * 0.15)) });
  });
  fx('ding', at(L) + 0.5, { gain: 0.3, f: 'E5' }); fx('blip', b, { gain: 0.35 }); }
{ const L = 'Because the Germans changed it.';
  sc(L, (ctx, t, lt) => {
    room(ctx, '#8E8676', '#5f574a', { fy: 860, stripes: true });
    PX(ctx, 'gen', 560, 1060, 1.9, { mouth: 'smirk', brows: 'angry', armR: 'up', look: 1 }, t);
    const k = eout(win(lt, 0.3, 1.1)); ctx.save(); ctx.translate(lerp(820, 1380, k), lerp(380, 860, k) - Math.sin(k * Math.PI) * 220); ctx.scale(1 - 0.5 * k, 1 - 0.5 * k); sheet(ctx, 0, 0, 360, 420, { title: ['PLAN v1'], tpx: 54, lines: 4, rot: k * 2.5 }); ctx.restore();
    inkStyle(ctx, 8); ctx.fillStyle = '#7a6a55'; ctx.beginPath(); ctx.moveTo(1240, 760); ctx.lineTo(1520, 760); ctx.lineTo(1480, 1040); ctx.lineTo(1280, 1040); ctx.closePath(); ctx.fill(); ctx.stroke();
    stamp(ctx, 'CANCELLED', 1100, 260, win(lt, 0.1, 0.35), { px: 96 });
  });
  fx('stamp', at(L) + 0.1, { gain: 0.5 }); fx('whoosh', at(L) + 0.5, { gain: 0.3, dur: 0.5 }); }
// ---------- 9. Manstein ----------
{ const L = 'A general called Erich von Manstein', r = at(L, 'riskier');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#9B9384', '#6f675a', { fy: 860, stripes: true });
    PX(ctx, 'mans', 480, 1050, 2.0, { mouth: 'smirk', brows: 'angry', armR: 'point', look: 1, talk: true }, t); tag(ctx, 'ERICH VON MANSTEIN', 480, 1020, { px: 38, col: C.slate });
    ctx.save(); ctx.translate(1340, 640); inkStyle(ctx, 9); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(0, 0, 360, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    [[C.olive, Math.PI, Math.PI * 1.4], [C.gold, Math.PI * 1.4, Math.PI * 1.7], [C.red, Math.PI * 1.7, TAU]].forEach(([c, a0, a1]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 330, a0, a1); ctx.closePath(); ctx.fill(); ctx.stroke(); });
    ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(0, 0, 150, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    const ang = Math.PI + lerp(0.6, 2.95, eout(win(t, r - 0.4, r + 0.5))) + Math.sin(t * 9) * 0.03 * win(t, r, r + 0.5); ctx.strokeStyle = C.ink; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ang) * 300, Math.sin(ang) * 300); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(0, 0, 26, 0, TAU); ctx.fill();
    txt(ctx, 'RISK-O-METER', 0, 80, 56, { c: C.paper, st: C.ink, sw: 12 }); ctx.restore();
    txt(ctx, 'VERY RISKY', 1590, 240, 52, { c: C.red, st: C.paper, sw: 10, a: win(t, r + 0.3, r + 0.6), rot: 0.08 });
  });
  fx('riser', r - 0.5, { gain: 0.25, dur: 1.0 }); fx('buzz', r + 0.4, { gain: 0.2, dur: 0.5 }); }
{ const L = 'Keep the attack on Belgium.', lo = at(L, 'loud'), mn = at(L, 'main');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'west40', { lon: 5.2, lat: 50.95, z: 200 }, () => ({ labels: ['bel', 'nld', 'ger', 'fra'], cities: ['brussels'] }), (cam) => {
      mapArrow(ctx, cam, [[7.0, 51.5], [5.4, 51.1], [3.9, 50.9]], win(lt, 0.1, 1.4), C.slate, 60);
      if (t > lo - 0.1) { ['BOOM!', 'BANG!', 'CRASH!'].forEach((w, i) => { const q = proj(cam, [5.6, 4.7, 6.2][i], [51.75, 50.45, 50.65][i]); big(ctx, w, q[0], q[1], 80, pop(t, lo - 0.1 + i * 0.15), { c: C.gold, rot: (i - 1) * 0.12 }); }); }
      if (t > mn - 0.15) { const p = pop(t, mn - 0.1); c2pop(ctx, 960, 920, p, () => { inkStyle(ctx, 9); ctx.fillStyle = C.brick; rr(ctx, -440, -90, 880, 180, 20); ctx.fill(); ctx.stroke(); for (let i = 0; i < 22; i++) { const on = Math.floor(t * 8 + i) % 2; ctx.fillStyle = on ? '#F3D98A' : '#7a5a3c'; const a = i / 22 * TAU, xx = Math.cos(a) * 420, yy = Math.sin(a) * 78; ctx.beginPath(); ctx.arc(clamp(xx, -420, 420), clamp(yy, -72, 72), 11, 0, TAU); ctx.fill(); } txt(ctx, 'THE MAIN EVENT?', 0, 6, 72, { c: C.paper }); }); }
    });
  });
  fx('impact', lo, { gain: 0.4 }); fx('thud', lo + 0.2, { gain: 0.4, f: 60 }); fx('ding', mn, { gain: 0.3, f: 'G5' }); }
{ const L = 'But send the real punch', a = at('Through the Ardennes.', 'ardennes'), pu = at(L, 'punch');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 5.2, lat: 50.6, z: 190 }, { lon: 5.5, lat: 50.0, z: 230 }, () => ({ labels: ['bel', 'ger', 'fra', 'lux'], over: [{ k: 'ard', col: '#5f7a4e', hatch: '#3f5a33', p: win(t, a - 0.2, a + 0.7), from: [5.6, 50.0], r: 2.5 }] }), (cam) => {
      ctx.save(); ctx.globalAlpha = 0.35; mapArrow(ctx, cam, [[7.0, 51.5], [5.4, 51.1], [3.9, 50.9]], 1, C.slate, 60); ctx.restore();
      mapArrow(ctx, cam, [[7.4, 50.1], [5.9, 49.95], [4.75, 49.65]], win(t, pu - 0.1, pu + 1.6), C.red, 44);
      if (t > a - 0.1) { const q = proj(cam, 5.5, 50.2); c2lab(ctx, 'THE ARDENNES', q[0] - 80, q[1] + 230, pop(t, a), '#3f5a33', 52); }
    });
    if (t < a) txt(ctx, 'the real punch', 1500, 900, 70, { f: F.kal, w: 700, c: C.red, st: C.paper, sw: 12, a: win(t, pu + 0.2, pu + 0.5), rot: -0.04 });
  }, { punch: a - at(L) + 0.1 });
  fx('whoosh', pu, { gain: 0.4, dur: 1.2 }); fx('impact', a, { gain: 0.45 }); }
function c2ardScene(ctx, t, o = {}) {
  sky(ctx, t, { top: o.top || '#A9B9B9', bot: o.bot || '#D8D4C2', cy: 90 });
  const hills = [[0, 520, '#7f8f73'], [1, 640, '#6f8063'], [2, 760, '#5f7255']]; for (const [i, y, c] of hills) { ctx.fillStyle = c; inkStyle(ctx, 6); ctx.beginPath(); ctx.moveTo(0, VH); for (let x = 0; x <= VW; x += 40) ctx.lineTo(x, y - Math.abs(Math.sin(x * 0.004 + i * 1.7)) * (260 - i * 50) - Math.sin(x * 0.013 + i) * 20); ctx.lineTo(VW, VH); ctx.closePath(); ctx.fill(); ctx.stroke();
    const r = H.rng(30 + i); for (let k = 0; k < 26; k++) { const x = r() * VW, yy = y - Math.abs(Math.sin(x * 0.004 + i * 1.7)) * (260 - i * 50) - Math.sin(x * 0.013 + i) * 20 + 30 + r() * 60; ctx.save(); ctx.translate(x, yy); ctx.rotate(Math.sin(t * 0.8 + k) * 0.015); pine(ctx, 0, 0, 0.32 + i * 0.12, false); ctx.restore(); } }
  // winding road
  ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 50; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const road = new Path2D(); road.moveTo(980, 560); road.bezierCurveTo(1300, 640, 600, 700, 900, 790); road.bezierCurveTo(1200, 880, 500, 940, 760, 1100); ctx.stroke(road); ctx.strokeStyle = '#b5a98c'; ctx.lineWidth = 38; ctx.stroke(road); ctx.restore();
}
{ const L = 'A region of steep hills', ws = [at(L, 'steep'), at(L, 'forest'), at(L, 'roads'), at(L, 'belgium')];
  sc(L, (ctx, t, lt) => {
    c2ardScene(ctx, t);
    const u = (lt * 0.08) % 1, bx = [980, 1300, 600, 900], by = [560, 640, 700, 790]; const cx = Math.pow(1 - u, 3) * bx[0] + 3 * Math.pow(1 - u, 2) * u * bx[1] + 3 * (1 - u) * u * u * bx[2] + u * u * u * bx[3], cy = Math.pow(1 - u, 3) * by[0] + 3 * Math.pow(1 - u, 2) * u * by[1] + 3 * (1 - u) * u * u * by[2] + u * u * u * by[3];
    ctx.save(); ctx.translate(cx, cy); inkStyle(ctx, 4); ctx.fillStyle = '#5d6670'; rr(ctx, -24, -14, 48, 24, 6); ctx.fill(); ctx.stroke(); ctx.restore();
    c2lab(ctx, 'STEEP HILLS', 400, 260, pop(t, ws[0] - 0.1), C.ink, 46); c2lab(ctx, 'THICK FOREST', 1500, 330, pop(t, ws[1] - 0.1), '#3f5a33', 46); c2lab(ctx, 'NARROW, WINDING ROADS', 760, 470, pop(t, ws[2] - 0.1), '#6b5a45', 46);
    c2lab(ctx, 'BELGIUM + LUXEMBOURG', 1450, 980, pop(t, ws[3] - 0.1), C.slate, 42);
  });
  ws.forEach((w) => fx('pop', w - 0.1, { gain: 0.3 })); }
{ const L = 'The French thought tanks', w1 = at('They were wrong.', 'wrong'), w2 = at('They were wrong.', 'wrong', 1);
  sc(L, (ctx, t, lt) => {
    c2ground(ctx, t, { y: 800, g: '#8f9a6c' }); ctx.save(); forest(ctx, 760, t, { n: 12, s: 1.05, seed: 12 }); ctx.restore();
    ctx.save(); forest(ctx, 760, t, { n: 4, s: 1.25, seed: 99 }); ctx.restore();
    const k = eout(win(t, w1 - 0.5, w1 + 0.6)); c2deTank(ctx, lerp(2400, 1520, k), 990, 1.9, t, true);
    if (t > w2 - 0.3) c2deTank(ctx, lerp(2400, 1880, eout(win(t, w2 - 0.3, w2 + 0.5))), 1050, 1.6, t, true);
    const laugh = t < w1 - 0.3; PX(ctx, 'c2fo', 600, 1050, 1.9, { mouth: laugh ? 'grin' : 'o', eyes: laugh ? 'happy' : 'wide', brows: laugh ? 'up' : 'worry', armR: laugh ? 'hip' : 'up', armL: laugh ? 'hip' : 'up', sweat: !laugh, tilt: laugh ? Math.sin(t * 10) * 0.08 : 0 }, t);
    inkStyle(ctx, 7); ctx.fillStyle = '#6b5a45'; ctx.fillRect(1050, 600, 22, 440); ctx.strokeRect(1050, 600, 22, 440); ctx.fillStyle = C.white; rr(ctx, 880, 470, 360, 170, 10); ctx.fill(); ctx.stroke(); txt(ctx, 'NO TANKS', 1060, 530, 54, { c: C.red }); txt(ctx, 'can pass', 1060, 595, 46, { f: F.kal, w: 700 });
    if (laugh) bubble(ctx, 'Ha ha! Impossible!', 640, 190, 620, 360, pop(lt, 0.3), { px: 62 });
    stamp(ctx, 'WRONG', 1520, 140, win(t, w1 - 0.05, w1 + 0.2), { px: 90 }); stamp(ctx, 'VERY WRONG', 1400, 330, win(t, w2 - 0.05, w2 + 0.2), { px: 90, rot: 0.06 });
  });
  fx('buzz', w1 - 0.5, { gain: 0.2, dur: 0.8 }); fx('stamp', w1, { gain: 0.5 }); fx('stamp', w2, { gain: 0.55 }); }
// ---------- 10. Hitler loves it, generals worried ----------
{ const L = 'Hitler loved the plan.', a = at(L, 'loved');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#9B9384', '#6f675a', { fy: 860, stripes: true });
    PX(ctx, 'hit', 560, 1050, 2.0, { mouth: 'grin', brows: 'up', eyes: 'happy', armR: 'cheer', armL: 'cheer', look: 1 }, t);
    sheet(ctx, 1320, 480, 560, 560, { title: ['NEW PLAN'], tpx: 64, k: pop(lt, 0.05) }); ctx.save(); ctx.translate(1320, 520); arrow(ctx, -180, 180, 160, -60, win(lt, 0.1, 0.6), C.red, 26); ctx.restore();
    stamp(ctx, 'APPROVED', 1320, 760, win(t, a, a + 0.25), { px: 80, col: C.olive });
  });
  fx('stamp', a, { gain: 0.5 }); }
{ const L = 'Many of his generals thought', sp = at(L, 'spotter'), du = at(L, 'ducks');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#8E8676', '#5f574a', { fy: 860, stripes: true });
    PX(ctx, 'gen', 250, 1050, 1.45, { mouth: 'wavy', brows: 'worry', sweat: true, look: 1 }, t); PX(ctx, 'c2gen2', 560, 1050, 1.45, { mouth: 'frown', brows: 'worry', sweat: true, armR: 'up', look: 1 }, t + 1);
    txt(ctx, 'MADNESS!', 360, 200, 90, { c: C.red, st: C.paper, sw: 14, a: win(t, at(L, 'madness') - 0.1, at(L, 'madness') + 0.2), rot: -0.06 });
    { const p = pop(lt, 0.0); c2pop(ctx, 1290, 520, p, () => { inkStyle(ctx, 10); ctx.fillStyle = '#B4C3C6'; rr(ctx, -560, -380, 1120, 760, 20); ctx.fill(); ctx.save(); ctx.beginPath(); ctx.rect(-560, -380, 1120, 760); ctx.clip(); ctx.fillStyle = '#6f8063'; ctx.fillRect(-560, 60, 1120, 400); ctx.fillStyle = '#b5a98c'; ctx.fillRect(-560, 170, 1120, 120);
      for (let i = 0; i < 5; i++) { const x = -460 + i * 230; if (t < du - 0.1) { ctx.save(); ctx.translate(x, 260); tank(ctx, 0, 0, 0.6, C.slate, t); ctx.restore(); } else { const q = pop(t, du - 0.1 + i * 0.06); ctx.save(); ctx.translate(x, 260 + Math.sin(t * 3 + i) * 4); ctx.scale(clamp(q), clamp(q)); c2duck(ctx, 0, 0, 0.8); ctx.restore(); } }
      if (t > sp - 0.2) fighter(ctx, lerp(-700, -200, eout(win(t, sp - 0.2, sp + 0.8))) + Math.max(0, t - sp - 0.8) * 60, -200, 1.1, { kind: 'spit', col: C.blue, roundel: false }); ctx.restore(); ctx.strokeRect(-560, -380, 1120, 760);
      if (t > sp - 0.1) { ctx.fillStyle = C.gold; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; rr(ctx, -260, -440, 520, 90, 10); ctx.fill(); ctx.stroke(); txt(ctx, 'ONE SPOTTER PLANE...', 0, -394, 38); } }); }
    if (t > du) c2lab(ctx, 'SITTING DUCKS', 1290, 950, pop(t, du + 0.3), C.brick, 50);
  });
  fx('error', at(L, 'madness'), { gain: 0.3 }); fx('pop', sp - 0.15, { gain: 0.4 }); for (let i = 0; i < 5; i++) fx('pop', du - 0.1 + i * 0.06, { gain: 0.25, minor: true }); }
// ---------- 11. 10 May: Eben-Emael ----------
{ const L = 'On May the tenth, the attack began.', a = at(L, 'tenth');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#C9A07A', '#EBD6AE'); const sy = 900 - lt * 40; ctx.fillStyle = '#F3D98A'; ctx.beginPath(); ctx.arc(1400, sy, 170, 0, TAU); ctx.fill();
    ctx.fillStyle = '#4f5a48'; ctx.beginPath(); ctx.moveTo(0, 820); for (let x = 0; x <= VW; x += 60) ctx.lineTo(x, 800 + Math.sin(x * 0.01) * 20); ctx.lineTo(VW, VH); ctx.lineTo(0, VH); ctx.fill();
    for (let i = 0; i < 7; i++) { const x = ((lt * 220 + i * 300) % 2400) - 300; plane(ctx, x, 260 + (i % 3) * 90, 0.45, '#3a3f45', 0.02, { lw: 0 }); }
    big(ctx, '10 MAY 1940', VW / 2, 470, 170, pop(t, a - 0.1), { c: C.paper });
    txt(ctx, 'dawn', VW / 2, 640, 70, { f: F.kal, w: 700, c: C.ink, a: win(lt, 0.3, 0.7) });
  });
  fx('stamp', a, { gain: 0.5 }); fx('thud', a + 0.3, { gain: 0.4, f: 55 }); }
{ const L = 'And it started with something nobody';
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#B98F72', '#E3C9A2'); ctx.fillStyle = '#F3D98A'; ctx.beginPath(); ctx.arc(1500, 820, 180, 0, TAU); ctx.fill(); ctx.fillStyle = '#4f5a48'; ctx.fillRect(0, 860, VW, 220);
    for (let i = 0; i < 4; i++) { const x = 2100 - ((lt * 180 + i * 520) % 2600), y = 300 + i * 110 + lt * 12; c2glider(ctx, x, y, 0.9, 0.08, { flip: true, col: '#3a3f45', sil: true }); }
    big(ctx, 'NO ENGINES?', 640, 200, 110, pop(lt, 0.4), { c: C.paper });
    txt(ctx, 'shhh...', 1400, 640, 90, { f: F.kal, w: 700, c: C.ink, a: win(lt, 1.2, 1.6), rot: 0.05 });
  });
  fx('whoosh', at(L) + 0.3, { gain: 0.2, dur: 2.0 }); }
function c2eben(ctx, t, o = {}) {
  flatBg(ctx, o.top || '#C2A385', o.bot || '#E7D3AE');
  // canal + cliff on the left
  ctx.fillStyle = '#7f9a9a'; ctx.fillRect(0, 760, 360, 320); ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { const x = ((t * 30 + i * 80) % 360); ctx.beginPath(); ctx.moveTo(x, 800 + i * 40); ctx.lineTo(x + 30, 800 + i * 40); ctx.stroke(); }
  inkStyle(ctx, 8); ctx.fillStyle = '#8a8474'; ctx.beginPath(); ctx.moveTo(-20, 700); ctx.lineTo(340, 700); ctx.lineTo(340, 726); ctx.lineTo(-20, 726); ctx.closePath(); ctx.fill(); ctx.stroke(); for (let x = 40; x < 340; x += 100) { ctx.beginPath(); ctx.moveTo(x, 726); ctx.lineTo(x, 790); ctx.stroke(); }
  // the fort block (cross-section)
  ctx.fillStyle = '#8f9a6c'; ctx.fillRect(340, 430, 1600, 50); ctx.fillStyle = '#9b9585'; ctx.beginPath(); ctx.moveTo(340, 470); ctx.lineTo(1940, 470); ctx.lineTo(1940, 1090); ctx.lineTo(380, 1090); ctx.lineTo(360, 760); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(340, 430); ctx.lineTo(1940, 430); ctx.stroke();
  const r = H.rng(21); ctx.fillStyle = 'rgba(60,55,45,0.2)'; for (let i = 0; i < 50; i++) { ctx.beginPath(); ctx.arc(400 + r() * 1500, 500 + r() * 560, 4 + r() * 6, 0, TAU); ctx.fill(); }
  // tunnels
  ctx.fillStyle = '#4b4a46'; inkStyle(ctx, 6); rr(ctx, 450, 860, 1440, 90, 20); ctx.fill(); ctx.stroke(); for (const x of o.turrets || [720, 1160, 1600]) { ctx.fillStyle = '#4b4a46'; ctx.fillRect(x - 40, 470, 80, 400); ctx.strokeRect(x - 40, 470, 80, 400); }
  // turrets
  (o.turrets || [720, 1160, 1600]).forEach((x, i) => { const dead = o.dead && o.dead[i]; ctx.fillStyle = dead ? '#4a4844' : '#6d6a62'; inkStyle(ctx, 8); ctx.beginPath(); ctx.ellipse(x, 440, 120, 70, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); if (!dead) { ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(x + (i % 2 ? -60 : 60), 410); ctx.lineTo(x + (i % 2 ? -220 : 220), 380 + Math.sin(t * 0.5 + i) * 6); ctx.stroke(); } else { ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - 50, 380); ctx.lineTo(x - 10, 420); ctx.lineTo(x + 30, 390); ctx.lineTo(x + 60, 430); ctx.stroke(); } });
  if (o.gliders) for (const gx of [930, 1380, 1800]) c2glider(ctx, gx, 400, 0.75, 0, { flip: true });
  // little defenders in the tunnels
  if (o.men) { const n = o.men; for (let i = 0; i < n; i++) { const x = 500 + ((i * 97 + Math.sin(t * 1.5 + i) * 20) % 1360), y = 942; ctx.fillStyle = C.gold; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x - 8, y - 46, 16, 30, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.skin; ctx.beginPath(); ctx.arc(x, y - 54, 9, 0, TAU); ctx.fill(); ctx.stroke(); } }
}
{ const L = 'In Belgium sat Fort Eben Emael', g = at('guarding the bridges', 'bridges');
  sc(L, (ctx, t, lt) => {
    c2eben(ctx, t, { men: 14 });
    big(ctx, 'FORT EBEN-EMAEL', 1150, 180, 110, pop(lt, 0.15), { c: C.paper });
    txt(ctx, 'one of the strongest forts on Earth', 1150, 300, 50, { f: F.kal, w: 700, a: win(lt, 1.2, 1.6) });
    if (t > g - 0.2) { const p = win(t, g - 0.1, g + 0.4); ctx.strokeStyle = C.red; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(180, 740, 220 * p, 110 * p, 0, 0, TAU); ctx.stroke(); c2lab(ctx, 'CANAL + BRIDGES', 260, 560, pop(t, g), C.slate, 42); }
  });
  fx('thud', at(L) + 0.2, { gain: 0.4, f: 60 }); fx('stroke', g, { material: 'marker', gain: 0.45, dur: 0.5 }); }
{ const L = 'And at dawn, gliders landed', ro = at(L, 'roof');
  sc(L, (ctx, t, lt) => {
    c2eben(ctx, t, { men: 14, top: '#C9A07A', bot: '#EBD6AE' });
    const land = [[930, ro - 0.6], [1380, ro - 0.3], [1800, ro]]; land.forEach(([x, tl], i) => { const k = clamp((t - (tl - 1.6)) / 1.6), e = eout(k); const gx = lerp(x + 900, x, e), gy = lerp(120 + i * 30, 400, Math.pow(k, 1.4)); c2glider(ctx, gx, gy, 0.75, k < 1 ? 0.15 * (1 - k) : 0, { flip: true });
      if (k >= 1) { const d = clamp((t - tl) / 1.0); for (let j = 0; j < 5; j++) { ctx.fillStyle = `rgba(200,190,170,${0.7 * (1 - d)})`; ctx.beginPath(); ctx.arc(x + 80 + j * 30, 420 - d * 40 * (j % 3), 20 + d * 40, 0, TAU); ctx.fill(); } } });
    big(ctx, 'LANDING ON THE ROOF!', VW / 2, 170, 100, pop(t, ro - 0.1), { c: C.gold });
  }, { punch: ro - at(L) + 0.2 });
  fx('whoosh', at(L) + 0.1, { gain: 0.35, dur: 1.4 }); fx('thud', ro - 0.6, { gain: 0.35, f: 70 }); fx('thud', ro - 0.3, { gain: 0.35, f: 70 }); fx('thud', ro, { gain: 0.45, f: 60 }); }
{ const L = 'About eighty German paratroopers', e8 = at(L, 'eighty');
  sc(L, (ctx, t, lt) => {
    ctx.save(); ctx.translate(960, 600); ctx.scale(1.7, 1.7); ctx.translate(-1200, -400); c2eben(ctx, t, { top: '#C9A07A', bot: '#EBD6AE', gliders: true });
    for (let i = 0; i < 8; i++) { const st = at(L) + i * 0.25, k = clamp((t - st) / 0.5), x = (i < 4 ? 990 : 1440) + (i % 4) * 55 + clamp(t - st - 0.5, 0, 3) * 35 * (i % 2 ? 1 : -1); if (k <= 0) continue; PX(ctx, 'para', x, 432 - Math.sin(k * Math.PI) * 50, 0.4, { walk: k >= 1, mouth: 'grit', brows: 'angry', seed: i }, t + i); }
    ctx.restore();
    if (t > e8 - 0.2) { const n = Math.round(80 * clamp((t - e8 + 0.1) / 1.0)); big(ctx, '~' + n, 960, 820, 190, pop(t, e8 - 0.1), { c: C.paper }); txt(ctx, 'paratroopers', 960, 960, 64, { f: F.kal, w: 700, c: C.ink, st: C.paper, sw: 10, a: win(t, e8, e8 + 0.3) }); }
  });
  for (let i = 0; i < 6; i++) fx('tock', e8 - 0.1 + i * 0.16, { gain: 0.3, minor: true }); }
{ const L = 'and used new hollow charge', ho = at(L, 'hollow'), bl = at(L, 'blast'), ab = at(L, 'above');
  sc(L, (ctx, t, lt) => {
    const dead = [t > bl + 0.1, t > bl + 0.5, t > bl + 0.9]; c2eben(ctx, t, { men: 14, dead, top: '#C9A07A', bot: '#EBD6AE', gliders: true });
    [720, 1160, 1600].forEach((x, i) => { const tb = bl + i * 0.4; if (t > ho - 0.1 && t < tb + 0.05) { inkStyle(ctx, 5); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(x - 30, 372); ctx.lineTo(x + 30, 372); ctx.lineTo(x, 320); ctx.closePath(); ctx.fill(); ctx.stroke(); PX(ctx, 'para', x + 180 + clamp(t - ho, 0, 1.5) * 60, 432, 0.33, { walk: true, mouth: 'grit', dir: 1 }, t + i); }
      const f = clamp((t - tb) / 0.6); if (f > 0 && f < 1) { ctx.fillStyle = `rgba(250,220,140,${1 - f})`; ctx.beginPath(); ctx.arc(x, 360, 60 + 180 * f, 0, TAU); ctx.fill(); }
      if (t > tb) smokeCols(ctx, t, [x - 40], 380, { c: '70,70,70' }); });
    c2lab(ctx, 'HOLLOW CHARGE', 420, 220, pop(t, ho - 0.1), C.brick, 44);
    if (t > ab - 0.2) { arrow(ctx, 1160, 80, 1160, 250, win(t, ab - 0.1, ab + 0.3), C.red, 30); txt(ctx, 'FROM ABOVE', 1500, 160, 64, { c: C.red, st: C.paper, sw: 12, a: win(t, ab, ab + 0.3) }); }
  }, { punch: bl - at(L) + 0.2 });
  fx('pop', ho - 0.1, { gain: 0.3 }); for (let i = 0; i < 3; i++) fx('impact', bl + i * 0.4, { gain: 0.45 }); }
{ const L = 'The fort had hundreds of defenders', h = at(L, 'hundreds'), s_ = at(L, 'surrendered'), d = at(L, 'day');
  sc(L, (ctx, t, lt) => {
    c2eben(ctx, t, { men: 34, dead: [true, true, true], gliders: true }); smokeCols(ctx, t, [700, 1140], 380, { c: '90,90,90' });
    c2lab(ctx, 'HUNDREDS INSIDE', 1160, 800, pop(t, h - 0.1), C.gold, 44); c2lab(ctx, '~80 ON TOP', 1700, 250, pop(t, h + 0.4), C.slate, 44);
    if (t > d - 0.3) { clock(ctx, 560, 220, 110, 6 + clamp((t - d + 0.3) / 1.5) * 24, (t * 300) % 60); txt(ctx, '~1 DAY', 760, 220, 60, { al: 'left', c: C.ink, st: C.paper, sw: 10 }); }
    if (t > s_ - 0.3) { const k = eout(win(t, s_ - 0.2, s_ + 0.6)); ctx.save(); ctx.translate(1160, 440 + (1 - k) * 200); ctx.scale(0.8, 0.8); c2whiteFlag(ctx, 0, 0, 1, t); ctx.restore(); }
  });
  fx('ding', s_, { gain: 0.3, f: 'C5' }); }
// ---------- 12. the Netherlands ----------
{ const L = 'Meanwhile, more paratroopers', br = at(L, 'bridges'), ai = at(L, 'airfields');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 5.0, lat: 51.8, z: 220 }, { lon: 4.7, lat: 51.95, z: 420 }, () => ({ labels: [[5.6, 51.75, 'NETHERLANDS'], [4.35, 51.2, 'BELGIUM']], cities: ['rotterdam'] }), (cam) => {
      const pts = [[4.63, 51.70, br - 0.3], [4.67, 51.81, br], [4.80, 51.75, br + 0.3], [4.44, 51.89, ai - 0.3], [4.37, 52.04, ai], [4.42, 52.17, ai + 0.3], [4.25, 52.06, ai + 0.5]];
      pts.forEach(([lon, lat, tt0], i) => { const tt = at(L) + 1.0 + i * 0.45, q = proj(cam, lon, lat), k = clamp((t - tt + 0.9) / 1.6); if (k <= 0) return; c2chute(ctx, q[0], lerp(q[1] - 520, q[1] - 10, Math.min(1, k)), 1.3, t + i); });
      const q1 = proj(cam, 4.7, 51.72), q2 = proj(cam, 4.35, 52.1); c2lab(ctx, 'BRIDGES', q1[0] + 260, q1[1] + 90, pop(t, br + 0.2), C.slate, 46); c2lab(ctx, 'AIRFIELDS', q2[0] - 300, q2[1] - 40, pop(t, ai + 0.2), C.slate, 46);
    });
  });
  fx('whoosh', br - 0.5, { gain: 0.25, dur: 1 }); fx('whoosh', ai - 0.5, { gain: 0.25, dur: 1 }); }
{ const L = 'The Dutch flooded the land', fl = at(L, 'flooded'), fo = at(L, 'fought');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#A9BDC4', bot: '#DCD9C8' }); ctx.fillStyle = '#8f9a6c'; ctx.fillRect(0, 720, VW, 360);
    c2mill(ctx, 1550, 730, 1.0, t); c2mill(ctx, 1150, 720, 0.55, t + 1);
    const w = eout(win(t, fl - 0.3, fl + 2.2)); ctx.fillStyle = 'rgba(127,154,154,0.9)'; ctx.beginPath(); ctx.moveTo(0, 740); ctx.lineTo(VW * w, 740); for (let x = VW * w; x >= 0; x -= 40) ctx.lineTo(x, 760 + Math.sin(x * 0.02 + t * 2) * 8 + (1 - w) * 0); ctx.closePath(); ctx.fillRect(0, 760, VW * w, 320);
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 4; for (let i = 0; i < 20; i++) { const x = ((i * 113 + t * 40) % (VW * w + 1)); ctx.beginPath(); ctx.moveTo(x, 790 + (i % 5) * 55); ctx.lineTo(x + 40, 790 + (i % 5) * 55); ctx.stroke(); }
    PX(ctx, 'dsol', 520, 1050, 1.9, { mouth: t > fo - 0.1 ? 'grit' : 'flat', brows: 'angry', armR: t > fo - 0.1 ? 'up' : 'hip', look: 1 }, t); tag(ctx, 'DUTCH SOLDIER', 520, 1030, { px: 36, col: '#5e5c44' });
    c2lab(ctx, 'FLOODED!', 1000, 300, pop(t, fl - 0.1), '#4f7a86', 56);
  });
  fx('whoosh', fl, { gain: 0.3, dur: 1.5 }); }
{ const L = 'Then, on May the fourteenth', ro = at(L, 'rotterdam');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#4a4f55', '#7a7066');
    for (let i = 0; i < 5; i++) { const x = 2000 - ((lt * 90 + i * 260) % 2400); plane(ctx, x, 180 + (i % 2) * 60, 0.32, '#2c3136', 0, { lw: 0, flip: true }); }
    smokeCols(ctx, t, [500, 900, 1300], 760, { c: '40,40,44' });
    c2rdam(ctx, 880, '#22272c'); ctx.fillStyle = '#22272c'; ctx.fillRect(0, 880, VW, 220);
    txt(ctx, 'ROTTERDAM · 14 MAY 1940', VW / 2, 980, 60, { c: C.paper, a: win(lt, 0.4, 1.2) });
  }, { quiet: true, nopush: false });
  fx('thud', ro, { gain: 0.25, f: 50 }); }
sc('Hundreds of civilians were killed', (ctx, t, lt) => {
  sombre(ctx, lt, [{ s: 'Hundreds of civilians killed', px: 84, at: 0.2 }, { s: 'Tens of thousands homeless', px: 70, at: 2.2, c: '#C9C2B2' }], { draw: () => { ctx.save(); ctx.globalAlpha = 0.5; c2rdam(ctx, 1010, '#1a2027'); ctx.restore(); } });
}, { quiet: true });
{ const L = 'The next day, the Netherlands surrendered.';
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#9FAAAE', bot: '#D2D0C4' }); ctx.fillStyle = '#7f8a64'; ctx.fillRect(0, 760, VW, 320); ctx.fillStyle = '#879270'; for (let i = 0; i < 6; i++) ctx.fillRect(0, 800 + i * 50, VW, 20);
    c2mill(ctx, 1500, 770, 0.7, t * 0.5);
    ctx.save(); ctx.translate(820, 1000); c2whiteFlag(ctx, 0, 0, 1.4, t); ctx.restore();
    txt(ctx, '15 MAY 1940', VW / 2, 160, 80, { c: C.ink, a: win(lt, 0.3, 0.9) });
  }, { quiet: true });
}
// ---------- 13. exactly as planned ----------
{ const L = 'So the best French armies and the British raced', pl = at(L, 'planned');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'west40', { lon: 3.7, lat: 50.6, z: 175 }, () => ({ labels: ['fra', 'bel', 'nld', 'ger'], cities: ['brussels'] }), (cam) => {
      mapArrow(ctx, cam, [[2.0, 50.3], [3.0, 50.6], [4.3, 50.95]], win(lt, 0.2, 1.8), C.dusk, 34);
      mapArrow(ctx, cam, [[2.8, 49.9], [3.9, 50.3], [4.8, 50.6]], win(lt, 0.5, 2.1), C.blue, 34);
      mapArrow(ctx, cam, [[1.9, 50.8], [3.2, 51.2], [4.3, 51.6]], win(lt, 0.8, 2.4), C.blue, 26);
      [[4.4, 50.95, C.dusk], [4.9, 50.65, C.blue], [4.4, 51.6, C.blue]].forEach(([lo, la, c]) => { if (lt > 2.4) counter(ctx, cam, lo, la, c, 1.1, 'inf'); });
    });
    if (t > pl - 0.2) { tick(ctx, 1500, 760, 70, win(t, pl - 0.1, pl + 0.3), C.olive); big(ctx, 'AS PLANNED', 1500, 900, 90, pop(t, pl), { c: C.oliveL }); }
  });
  fx('whoosh', at(L) + 0.3, { gain: 0.35, dur: 1.5 }); fx('ding', pl, { gain: 0.3, f: 'E5' }); }
{ const L = 'Exactly as Germany wanted.', w = at(L, 'wanted');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#7f776a', '#4f483e', { fy: 860, stripes: true });
    ctx.save(); ctx.translate(960, 380); inkStyle(ctx, 9); ctx.fillStyle = '#E3D5B6'; rr(ctx, -330, -230, 660, 420, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.moveTo(-300, 180); ctx.lineTo(-300, -40); ctx.lineTo(-60, -80); ctx.lineTo(80, 40); ctx.lineTo(300, 60); ctx.lineTo(300, 180); ctx.closePath(); ctx.fill(); ctx.restore();
    arrow(ctx, 760, 400, 880, 260, 1, C.blue, 20); arrow(ctx, 1260, 330, 1000, 470, win(lt, 0.3, 1.0), C.red, 26);
    const g = t > w - 0.2; PX(ctx, 'mans', 360, 1060, 1.9, { mouth: g ? 'grin' : 'smirk', brows: 'angry', armR: 1.3, armL: 1.3, look: 1 }, t); PX(ctx, 'hit', 1560, 1060, 1.9, { mouth: g ? 'grin' : 'smirk', brows: 'angry', dir: -1, armR: 1.3, armL: 1.3, look: -1 }, t + 1);
    if (g) txt(ctx, 'heh heh', 960, 760, 80, { f: F.kal, w: 700, c: C.paper, st: C.ink, sw: 12, a: win(t, w - 0.1, w + 0.2) });
  });
  fx('thud', w - 0.2, { gain: 0.3, f: 60 }); }
{ const L = 'Because behind them, in the forest', j = at('was the longest traffic jam', 'traffic');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#1c2229', '#2d353d'); const r = H.rng(5); ctx.fillStyle = 'rgba(234,223,200,0.7)'; for (let i = 0; i < 40; i++) { ctx.globalAlpha = 0.3 + 0.4 * Math.sin(t * 2 + i); ctx.beginPath(); ctx.arc(r() * VW, r() * 300, 2 + r() * 2, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
    for (let i = 0; i < 16; i++) { const x = i * 125 - 30 + (i % 3) * 20; ctx.fillStyle = '#10151a'; ctx.beginPath(); ctx.moveTo(x - 90, 860); ctx.lineTo(x, 300 - (i % 3) * 60); ctx.lineTo(x + 90, 860); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = '#151a1f'; ctx.fillRect(0, 850, VW, 230); ctx.fillStyle = '#20262c'; ctx.fillRect(0, 880, VW, 90);
    for (let i = 0; i < 16; i++) { const x = ((i * 150 + lt * 40) % 2400) - 240, y = 920 + (i % 2) * 14; const fl = 0.75 + 0.25 * Math.sin(t * 7 + i); const g = ctx.createRadialGradient(x, y, 2, x, y, 120); g.addColorStop(0, `rgba(250,230,160,${0.55 * fl})`); g.addColorStop(1, 'rgba(250,230,160,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 120, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,240,190,${fl})`; ctx.beginPath(); ctx.arc(x - 14, y, 7, 0, TAU); ctx.arc(x + 14, y, 7, 0, TAU); ctx.fill(); }
    for (let i = 0; i < 4; i++) { const x = 150 + i * 560; ctx.fillStyle = '#0b0f12'; ctx.beginPath(); ctx.moveTo(x - 130, 1090); ctx.lineTo(x, 380); ctx.lineTo(x + 130, 1090); ctx.closePath(); ctx.fill(); }
    if (t > j - 0.2) { const p = pop(t, j - 0.1); c2pop(ctx, 960, 330, p, () => { inkStyle(ctx, 10); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(0, -220); ctx.lineTo(240, 180); ctx.lineTo(-240, 180); ctx.closePath(); ctx.fill(); ctx.stroke(); txt(ctx, 'JAM', 0, 40, 96, { c: C.ink }); txt(ctx, 'AHEAD', 0, 130, 54, { c: C.ink }); }); }
    for (let i = 0; i < 3; i++) { const ph = (t * 0.4 + i / 3) % 1; txt(ctx, 'rumble', 450 + i * 560, 1020 - ph * 30, 44, { f: F.kal, w: 700, c: '#8a8f94', a: Math.sin(ph * Math.PI) * 0.8 }); }
  }, { punch: j - at(L) + 0.2 });
  for (let i = 0; i < 5; i++) fx('thud', at(L) + i * 0.9, { gain: 0.18, f: 45, minor: true }); fx('impact', j, { gain: 0.4 }); }

kitExport({ timeOffset: 219.41 });
