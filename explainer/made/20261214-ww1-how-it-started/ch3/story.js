// ===== WW1: How It Started (Zorbly) — Chapter 3: "Sarajevo" (28 June 1914) =====
// Serious, non-graphic. No gun is ever fired on screen; the shots are told on quiet cards.
PH = __PH__;
DURATION = PH[PH.length - 1].e + 1.2;

chapterOpen('Chapter 3', ['Sarajevo'], '28 June 1914');

// ---------- chapter-3 props ----------
// the Archduke's car with its passengers seated behind the body (like ch1's cornerScene)
function c3_car(ctx, x, y, s, t, o = {}) {
  const k = s / 1.55, fy = y - 150 * k, ps = 0.95 * k;
  if (!o.empty) {
    PW(ctx, 'sop', x - 330 * k, fy, ps, Object.assign({ dir: 1, mouth: 'flat', noShadow: true }, o.sop || {}), t);
    PW(ctx, 'ff', x - 175 * k, fy, ps * 1.03, Object.assign({ dir: 1, mouth: 'flat', noShadow: true }, o.ff || {}), t);
    if (o.pot) PW(ctx, 'pot', x - 40 * k, fy + 10 * k, ps * 0.95, Object.assign({ dir: 1, mouth: 'flat', noShadow: true }, o.pot), t);
    PW(ctx, 'loj', x + 60 * k, fy + 10 * k, ps, Object.assign({ dir: 1, mouth: 'flat', armR: 'fwd', noShadow: true }, o.loj || {}), t);
  }
  car14(ctx, x, y, s, { dir: 1, flags: true, moving: !!o.moving, roll: o.roll || 0, plate: o.plate });
}
function c3_speed(ctx, t, y0, y1, sp = 600) { ctx.strokeStyle = 'rgba(36,31,28,0.35)'; ctx.lineWidth = 6; for (let i = 0; i < 9; i++) { const x = ((-t * sp + i * 260) % 2340 + 2340) % 2340 - 200, y = y0 + ((i * 97) % (y1 - y0)); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 130, y); ctx.stroke(); } }
function c3_sil(ctx, x, y, s, t, i) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 1.2 + i * 1.7) * 0.025); ctx.fillStyle = '#1d1f24';
  ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(-30, -150); ctx.lineTo(30, -150); ctx.lineTo(34, 0); ctx.lineTo(8, 0); ctx.lineTo(0, -90); ctx.lineTo(-8, 0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-60, -150); ctx.quadraticCurveTo(-66, -290, 0, -300); ctx.quadraticCurveTo(66, -290, 60, -150); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -340, 44, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, -372, 54, 16, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, -392, 38, 26, 0, Math.PI, TAU); ctx.fill();
  ctx.restore();
}
function c3_burst(ctx, x, y, r, p, t) { // cartoon dust cloud + starburst, no debris, no people
  if (p <= 0) return; const u = eout(clamp(p)); ctx.save(); ctx.translate(x, y); ctx.scale(u, u); inkStyle(ctx, 7);
  ctx.fillStyle = C.gold; ctx.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU + t * 0.4, rr_ = i % 2 ? r * 0.55 : r * (1 + 0.08 * Math.sin(t * 9 + i)); ctx.lineTo(Math.cos(a) * rr_, Math.sin(a) * rr_ * 0.75); } ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, d = r * 0.45 + Math.sin(t * 3 + i) * 10; ctx.fillStyle = i % 2 ? '#B9B2A2' : '#9C9586'; ctx.beginPath(); ctx.arc(Math.cos(a) * d, Math.sin(a) * d * 0.6, r * 0.32, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#C9C2AE'; ctx.beginPath(); ctx.arc(0, 0, r * 0.35, 0, TAU); ctx.fill(); ctx.restore();
}
function c3_candle(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const g = ctx.createRadialGradient(0, -150, 10, 0, -150, 360); g.addColorStop(0, `rgba(255,214,140,${0.3 + 0.05 * Math.sin(t * 11)})`); g.addColorStop(1, 'rgba(255,214,140,0)'); ctx.fillStyle = g; ctx.fillRect(-400, -520, 800, 700);
  inkStyle(ctx, 5); ctx.fillStyle = '#EDE3C8'; rr(ctx, -22, -120, 44, 120, 6); ctx.fill(); ctx.stroke(); const fl = Math.sin(t * 13) * 3; ctx.fillStyle = C.gold; ctx.beginPath(); ctx.ellipse(fl * 0.5, -160, 14, 30, Math.sin(t * 5) * 0.1, 0, TAU); ctx.fill(); ctx.fillStyle = '#FFF2C0'; ctx.beginPath(); ctx.ellipse(0, -152, 6, 14, 0, 0, TAU); ctx.fill(); ctx.restore();
}
function c3_sandwich(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 7);
  ctx.fillStyle = '#D9A866'; ctx.beginPath(); ctx.moveTo(-200, 40); ctx.quadraticCurveTo(-210, 100, -150, 110); ctx.lineTo(150, 110); ctx.quadraticCurveTo(210, 100, 200, 40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#C0563E'; rr(ctx, -190, 10, 380, 30, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#E8C65A'; rr(ctx, -200, -14, 400, 26, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#7FA35A'; ctx.beginPath(); ctx.moveTo(-215, -20); for (let i = 0; i <= 12; i++) ctx.lineTo(-215 + i * 36, -20 + (i % 2 ? 18 : -6)); ctx.lineTo(215, -30); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#D9A866'; ctx.beginPath(); ctx.moveTo(-200, -30); ctx.quadraticCurveTo(-210, -130, -80, -140); ctx.lineTo(80, -140); ctx.quadraticCurveTo(210, -130, 200, -30); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#F1E3C0'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(-120 + i * 48, -96 + (i % 2) * 18, 8, 4, 0.4, 0, TAU); ctx.fill(); } ctx.restore();
}
function c3_frame(ctx, x, y, kind, p, name) { // oval frame with a plain dark silhouette (no likeness)
  if (p <= 0) return; ctx.save(); ctx.translate(x, y + (1 - eout(clamp(p))) * 60 + Math.sin(NOW * 0.9 + x) * 4); ctx.globalAlpha = clamp(p * 2); inkStyle(ctx, 9);
  ctx.fillStyle = C.gold; ctx.beginPath(); ctx.ellipse(0, 0, 190, 240, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#CDBF9E'; ctx.beginPath(); ctx.ellipse(0, 0, 158, 208, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.clip(); ctx.fillStyle = '#3a3632'; ctx.beginPath(); ctx.arc(0, -30, 70, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, 190, 150, 140, 0, Math.PI, TAU); ctx.fill();
  if (kind === 'king') { ctx.fillStyle = '#3a3632'; ctx.beginPath(); ctx.moveTo(-60, -84); ctx.lineTo(-70, -150); ctx.lineTo(-34, -118); ctx.lineTo(0, -160); ctx.lineTo(34, -118); ctx.lineTo(70, -150); ctx.lineTo(60, -84); ctx.closePath(); ctx.fill(); }
  if (kind === 'pres') { ctx.fillRect(-56, -190, 112, 100); ctx.fillRect(-90, -98, 180, 18); }
  if (kind === 'emp') { ctx.beginPath(); ctx.ellipse(0, -20, 110, 120, 0, Math.PI * 0.9, Math.PI * 2.1); ctx.fill(); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 26 - 10, -96); ctx.lineTo(i * 26, -128 + Math.abs(i) * 8); ctx.lineTo(i * 26 + 10, -96); ctx.fill(); } }
  ctx.restore(); ctx.restore();
  if (name) { ctx.save(); ctx.globalAlpha = clamp(p * 2); nameplate(ctx, name[0], x, y + 270, 30); txt(ctx, name[1], x, y + 322, 28, { f: F.mono, c: C.paper }); ctx.restore(); }
}

// ---- the route map (top-down, schematic, not to scale) ----
const c3_ry = (x) => 640 + 40 * Math.sin(x * 0.0035 + 0.5); // river centre
const c3_rd = (x) => c3_ry(x) - 100; // the quay road
const C3_MK = [300, 420, 560, 780, 1060, 1320]; // the six assassins
const C3_BR = 1150, C3_HALL = 1770;
function c3_carTop(ctx, x, y, ang, col = '#3E4436', s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); inkStyle(ctx, 5); ctx.fillStyle = C.ink; for (const [a, b] of [[-26, -24], [18, -24], [-26, 16], [18, 16]]) ctx.fillRect(a, b, 14, 8); ctx.fillStyle = col; rr(ctx, -36, -18, 72, 36, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5a3f2e'; rr(ctx, -24, -12, 22, 24, 5); ctx.fill(); ctx.restore(); }
function c3_lab(ctx, s, x, y, px, col) { const w = tw(ctx, s, px, F.slab) + 30; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.03); ctx.fillStyle = 'rgba(42,42,42,0.25)'; rr(ctx, -w / 2 + 4, -px * 0.75 + 5, w, px * 1.5, 6); ctx.fill(); ctx.fillStyle = col || C.ink; rr(ctx, -w / 2, -px * 0.75, w, px * 1.5, 6); ctx.fill(); txt(ctx, s, 0, 2, px, { c: C.paper }); ctx.restore(); }
function c3_route(ctx, t, o = {}) {
  ctx.save();
  { const [fx_, fy_, k] = o.zoom || [1000, 430, 1.1]; ctx.translate(VW / 2, VH / 2); ctx.scale(k, k); ctx.translate(-fx_, -fy_); }
  ctx.fillStyle = '#E6DCC0'; ctx.fillRect(-900, -600, VW + 1800, VH + 1200);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.must, 22, 0.22, 0.79); ctx.globalAlpha = 0.5; ctx.fillRect(-900, -600, VW + 1800, VH + 1200); ctx.restore();
  // old-town blocks north of the quay
  inkStyle(ctx, 4); for (let i = 0; i < 26; i++) { const bx = -100 + (i % 13) * 160, by = 140 + Math.floor(i / 13) * 170; if (Math.abs(bx + 60 - C3_BR) < 90) continue; const h = Math.min(130, c3_rd(bx + 60) - 70 - by); if (h < 30) continue; ctx.fillStyle = i % 3 ? '#D2C29C' : '#C9B48A'; ctx.fillRect(bx, by, 120, h); ctx.strokeRect(bx, by, 120, h); }
  // south bank
  ctx.fillStyle = '#D8D0B4'; ctx.fillRect(-900, 700, VW + 1800, 900); inkStyle(ctx, 4); for (let i = 0; i < 13; i++) { const bx = -60 + i * 160, by = c3_ry(bx + 60) + 110; ctx.fillStyle = i % 2 ? '#CFC4A6' : '#C4B898'; ctx.fillRect(bx, by, 120, 110); ctx.strokeRect(bx, by, 120, 110); }
  // river
  ctx.fillStyle = '#8FA8B4'; ctx.beginPath(); for (let x = -900; x <= VW + 900; x += 40) ctx.lineTo(x, c3_ry(x) - 30); for (let x = VW + 900; x >= -900; x -= 40) ctx.lineTo(x, c3_ry(x) + 55); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 3; for (let i = 0; i < 12; i++) { const x = ((i * 190 + t * 30) % (VW + 300)) - 150, y = c3_ry(x) + 4 + (i % 3) * 14; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 50, y); ctx.stroke(); }
  txt(ctx, 'RIVER MILJACKA', 420, c3_ry(420) + 22, 26, { f: F.mono, c: '#36505e' });
  // quay road
  ctx.strokeStyle = C.ink; ctx.lineWidth = 50; ctx.lineCap = 'butt'; ctx.beginPath(); for (let x = -900; x <= VW + 900; x += 30) ctx.lineTo(x, c3_rd(x)); ctx.stroke(); ctx.strokeStyle = '#BDB49A'; ctx.lineWidth = 40; ctx.stroke();
  // Franz Joseph Street going north from the Latin Bridge
  ctx.strokeStyle = C.ink; ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(C3_BR, c3_rd(C3_BR)); ctx.lineTo(C3_BR, 60); ctx.stroke(); ctx.strokeStyle = '#BDB49A'; ctx.lineWidth = 36; ctx.stroke();
  ctx.save(); ctx.translate(C3_BR - 40, 260); ctx.rotate(-Math.PI / 2); txt(ctx, 'FRANZ JOSEPH ST.', 0, 0, 24, { f: F.mono, c: C.ink }); ctx.restore();
  // Latin Bridge
  inkStyle(ctx, 5); ctx.fillStyle = '#C9BFA5'; ctx.fillRect(C3_BR - 34, c3_ry(C3_BR) - 36, 68, 100); ctx.strokeRect(C3_BR - 34, c3_ry(C3_BR) - 36, 68, 100);
  c3_lab(ctx, 'LATIN BRIDGE', C3_BR + 10, c3_ry(C3_BR) + 110, 26, C.navy);
  // the deli at the corner
  ctx.fillStyle = '#5E6A4E'; ctx.fillRect(C3_BR + 30, c3_rd(C3_BR) - 150, 120, 100); ctx.strokeRect(C3_BR + 30, c3_rd(C3_BR) - 150, 120, 100); txt(ctx, 'DELI', C3_BR + 90, c3_rd(C3_BR) - 100, 28, { f: F.slab, c: C.paper });
  // town hall
  ctx.fillStyle = '#C98B5A'; ctx.fillRect(C3_HALL - 90, c3_rd(C3_HALL) - 190, 180, 140); ctx.strokeRect(C3_HALL - 90, c3_rd(C3_HALL) - 190, 180, 140); ctx.fillStyle = '#E3D6B6'; for (let i = 0; i < 4; i++) ctx.fillRect(C3_HALL - 80 + i * 44, c3_rd(C3_HALL) - 180, 26, 120);
  c3_lab(ctx, 'TOWN HALL', C3_HALL, c3_rd(C3_HALL) - 230, 26, C.ox);
  // routes
  const line = (pts, p, col, dash, w = 14) => { if (p <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) { ctx.setLineDash(dash); ctx.lineDashOffset = -t * 40; } const n = Math.max(2, Math.ceil(pts.length * clamp(p))); ctx.beginPath(); pts.slice(0, n).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore(); };
  const along = (x0, x1) => { const a = []; const st = x1 > x0 ? 20 : -20; for (let x = x0; st > 0 ? x <= x1 : x >= x1; x += st) a.push([x, c3_rd(x) + 8]); return a; };
  if (o.oldRoute) line(along(C3_HALL - 60, C3_BR).concat([[C3_BR, c3_rd(C3_BR) - 40], [C3_BR, 300], [C3_BR, 120]]), o.oldRoute, o.oldCol || 'rgba(36,31,28,0.55)', [26, 18]);
  if (o.newRoute) line(along(C3_HALL - 60, -40), o.newRoute, C.red, null, 16);
  if (o.newRoute > 0.98 && o.newArrow !== false) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(20, c3_rd(20) + 8 - 34); ctx.lineTo(-40, c3_rd(20) + 8); ctx.lineTo(20, c3_rd(20) + 8 + 34); ctx.closePath(); ctx.fill(); }
  if (o.cross) cross(ctx, C3_BR, 300, 90, o.cross);
  // the six
  for (let i = 0; i < 6; i++) { const p = o.marks == null ? 1 : win(o.marks, i * 0.12, i * 0.12 + 0.3); if (p <= 0) continue; const x = C3_MK[i], y = c3_rd(x) - 62, hl = o.hl && o.hl[i]; ctx.save(); ctx.translate(x, y); const k = eback(p) * (hl ? 1.25 + 0.06 * Math.sin(t * 6) : 1); ctx.scale(k, k); inkStyle(ctx, 5); ctx.fillStyle = hl ? C.red : C.ink; ctx.beginPath(); ctx.arc(0, 0, 26, 0, TAU); ctx.fill(); ctx.stroke(); txt(ctx, String(i + 1), 0, 2, 30, { f: F.slab, c: C.paper }); ctx.restore(); if (hl && typeof hl === 'string' && hl.length > 1) c3_lab(ctx, hl, x, y - 70 - (i % 2) * 50, 26, C.red); }
  // the car
  if (o.car != null) { const x = o.car, y = c3_rd(x) + 4 + (o.carDy || 0); if (o.carUp != null) c3_carTop(ctx, C3_BR, o.carUp, -Math.PI / 2); else c3_carTop(ctx, x, y, o.carAng || 0); if (o.convoy) for (let i = 1; i < 6; i++) { const xx = x - o.convoy * i * 90; c3_carTop(ctx, xx, c3_rd(xx) + 4, 0, '#6E7468', 0.85); } }
  if (o.after) o.after();
  ctx.restore();
}

// ================= SCENES =================
{ const L = 'Sunday, June the twenty-eighth', a = at(L, 'sunday'), b = at(L, 'ten');
  sc(L, (ctx, t, lt) => {
    riverside(ctx, t, { riverY: 930 });
    // morning sun
    ctx.save(); ctx.globalAlpha = 0.9; rays(ctx, 1600, 170, 'rgba(224,174,56,0.25)', 16, t); ctx.fillStyle = C.gold; inkStyle(ctx, 6); ctx.beginPath(); ctx.arc(1600, 170, 80, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
    const mm = Math.round(lerp(40, 60, eio(win(t, b - 1.2, b + 0.2)))), hh = mm >= 60 ? 10 : 9;
    clock(ctx, 960, 470, 250, hh, mm % 60);
    if (t > b - 0.1) big(ctx, '10:00 AM', 960, 830, 110, pop(t, b - 0.1), { c: C.gold });
    chip(ctx, 'SUNDAY · 28 JUNE 1914', win(t, a - 0.1, a + 0.3), { col: C.navy });
  });
  fx('tick', at(L) + 0.3, { gain: 0.3 }); fx('bell', b, { gain: 0.35 }); }

{ const L = 'Six cars roll along the river', a = at(L, 'six'), b = at(L, 'river');
  sc(L, (ctx, t, lt) => {
    riverside(ctx, t, { riverY: 960 });
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, VW, 800); ctx.clip(); crowd(ctx, 690, 20, t, { seed: 4 }); ctx.restore();
    const x0 = lerp(-300, 900, win(lt, 0, 3.4));
    for (let i = 5; i >= 0; i--) { const x = x0 - i * 470 + 1100; if (i === 2) c3_car(ctx, x, 940, 0.75, t, { moving: true, ff: { armR: 'wave', waveR: true, mouth: 'smile' }, sop: { mouth: 'smile' }, plate: false }); else car14(ctx, x, 940, 0.75, { dir: 1, moving: true, col: '#5c6050', plate: false }); }
    const ax = x0 - 2 * 470 + 1100;
    if (lt > 0.8) { arrow(ctx, ax - 120, 560, ax - 120, 720, win(lt, 0.8, 1.2), C.red, 18); tag(ctx, 'ARCHDUKE & SOPHIE', ax - 120, 520, { px: 30, col: C.red }); }
    big(ctx, '6 CARS', 960, 150, 120, pop(t, a - 0.1), { c: C.paper });
  });
  fx('roller', at(L), { gain: 0.25, dur: 3, minor: true }); fx('pop', a, { gain: 0.35 }); }

{ const L = 'The weather is lovely', a = at(L, 'lovely'), b = at(L, 'roof'), c = at(L, 'folded');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#AFC2C6', bot: '#E8DDC0', cy: 150 }); ctx.fillStyle = '#A9AE9E'; ctx.fillRect(0, 880, VW, 200);
    ctx.save(); rays(ctx, 1640, 180, 'rgba(224,174,56,0.3)', 16, t); ctx.fillStyle = C.gold; inkStyle(ctx, 6); ctx.beginPath(); ctx.arc(1640, 180, 90 * (1 + 0.15 * pop(t, a)), 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
    c3_speed(ctx, t, 960, 1060, 500);
    c3_car(ctx, 1020, 1010, 1.55, t, { moving: true, ff: { mouth: 'smile' }, sop: { mouth: 'smile' } });
    if (t > b - 0.2) { ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(1020 - 270 * 1.55 + 0, 1010 - 190 * 1.55, 140, 70, 0, 0, TAU * eout(win(t, b - 0.2, b + 0.3))); ctx.stroke(); ctx.restore(); }
    if (t > c - 0.1) { arrow(ctx, 330, 420, 520, 640, win(t, c - 0.1, c + 0.3), C.red, 18); stamp(ctx, 'ROOF: FOLDED DOWN', 420, 330, pop(t, c), { px: 56, col: C.red, rot: -0.06, fill: 'rgba(250,243,225,0.85)' }); }
    if (t > a - 0.1 && t < b) big(ctx, 'LOVELY WEATHER', 760, 200, 90, pop(t, a - 0.1), { c: C.paper });
  });
  fx('sparkle', a, { gain: 0.3 }); fx('stroke', b, { gain: 0.3 }); fx('stamp', c + 0.1, { gain: 0.45 }); }

{ const L = 'Which is great for waving.', a = at(L, 'waving'), b = at(L, 'terrible');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.gold);
    c3_car(ctx, 960, 1040, 1.4, t, { moving: true, ff: { mouth: 'grin', armR: 'wave', waveR: true }, sop: { mouth: 'smile', armR: 'wave', waveR: true } });
    exhibit(ctx, 460, 300, 560, 220, null, pop(t, a - 0.2), (c2, w, h) => { c2.fillStyle = '#E9E0C6'; c2.fillRect(-w / 2, -h / 2, w, h); txt(c2, 'WAVING', -60, 0, 70, { f: F.slab, c: C.ink }); tick(c2, 180, 0, 60, win(t, a, a + 0.4), C.green); }, { rot: -0.04 });
    exhibit(ctx, 1460, 300, 560, 220, null, pop(t, b - 0.2), (c2, w, h) => { c2.fillStyle = '#E9E0C6'; c2.fillRect(-w / 2, -h / 2, w, h); txt(c2, 'SECURITY', -60, 0, 64, { f: F.slab, c: C.ink }); cross(c2, 190, 0, 55, win(t, b + 0.2, b + 0.6)); }, { rot: 0.04 });
  });
  fx('slap', a - 0.15, { gain: 0.4 }); fx('error', b + 0.3, { gain: 0.35 }); }

{ const L = 'There are only about a hundred', a = at(L, 'hundred'), b = at(L, 'police'), c = at(L, 'crowds');
  sc(L, (ctx, t, lt) => {
    riverside(ctx, t, { riverY: 980 });
    const rows = 1 + Math.floor(win(t, c - 0.2, c + 0.8) * 2.99);
    ctx.save(); for (let r = 0; r < rows; r++) crowd(ctx, 820 + r * 110, 18, t + r, { seed: 11 + r * 5, cheer: true }); ctx.restore();
    for (let i = 0; i < 3; i++) PW(ctx, 'asol', 300 + i * 620, 1090, 0.9, { dir: i ? -1 : 1, mouth: 'flat', brows: 'worry' }, t + i);
    const n = Math.round(lerp(0, 120, eio(win(t, a - 0.2, b + 0.1))));
    ctx.save(); ctx.translate(560, 300); inkStyle(ctx, 8); ctx.fillStyle = C.paper; rr(ctx, -330, -150, 660, 300, 14); ctx.fill(); ctx.stroke(); txt(ctx, String(n), 0, -30, 170, { f: F.slab, c: C.navy }); txt(ctx, 'POLICE', 0, 100, 60, { f: F.mono, c: C.ink }); ctx.restore();
    if (t > c - 0.1) { txt(ctx, 'vs.', 1080, 300, 80, { f: F.hand, c: C.ink }); big(ctx, 'THOUSANDS', 1440, 300, 100, pop(t, c - 0.1), { c: C.gold }); }
  });
  fx('count', a, { gain: 0.3, dur: 1.2, minor: true }); fx('pop', c, { gain: 0.35 }); }

{ const L = 'The route was printed', a = at(L, 'route'), b = at(L, 'newspaper'), c = at(L, 'days');
  sc(L, (ctx, t, lt) => {
    wood(ctx);
    const sp = eout(win(lt, 0, 0.9));
    ctx.save(); ctx.translate(960, 560 + (1 - sp) * 600); ctx.rotate(-0.04 + (1 - sp) * 0.5); inkStyle(ctx, 7);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; rr(ctx, -560 + 16, -400 + 18, 1120, 800, 6); ctx.fill(); ctx.fillStyle = '#EFE6CF'; rr(ctx, -560, -400, 1120, 800, 6); ctx.fill(); ctx.stroke();
    txt(ctx, 'THE SARAJEVO DAILY', 0, -330, 70, { f: F.slab, c: C.ink }); ctx.fillStyle = C.ink; ctx.fillRect(-520, -280, 1040, 6); txt(ctx, 'THE ARCHDUKE\'S VISIT: HIS ROUTE', 0, -230, 48, { f: F.slab, c: C.ox });
    // mini route map
    ctx.save(); ctx.translate(-120, 40); ctx.fillStyle = '#DCD2B8'; ctx.fillRect(-380, -200, 760, 400); ctx.strokeRect(-380, -200, 760, 400); ctx.fillStyle = '#8FA8B4'; ctx.fillRect(-380, 40, 760, 60); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.strokeRect(-380, 40, 760, 60);
    ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.setLineDash([26, 14]); ctx.lineDashOffset = -t * 50; ctx.beginPath(); const u = win(t, a - 0.2, a + 1.2); ctx.moveTo(-340, 10); ctx.lineTo(-340 + 600 * u, 10); if (u >= 1) { ctx.lineTo(260, -60); ctx.lineTo(320, -60); } ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    ctx.fillStyle = 'rgba(36,31,28,0.35)'; for (let i = 0; i < 9; i++) ctx.fillRect(320, -150 + i * 40, 200 - (i % 3) * 40, 10);
    ctx.restore();
    if (t > c - 0.1) stamp(ctx, 'DAYS BEFORE', 1520, 880, pop(t, c - 0.1), { px: 70, col: C.red, rot: -0.1 });
  });
  fx('paper', at(L) + 0.1, { gain: 0.45 }); fx('stroke', a, { gain: 0.3 }); fx('stamp', c, { gain: 0.45 }); }

{ const L = 'So everyone knows where the cars', a = at(L, 'everyone'), b = at(L, 'six'), c = at(L, 'assassins');
  sc(L, (ctx, t, lt) => {
    c3_route(ctx, t, { oldRoute: win(t, at(L), a + 1.2), oldCol: 'rgba(179,54,42,0.55)', marks: win(t, b - 0.2, c + 0.6) * 1.0, zoom: [1110, 430, 1.04 + 0.01 * lt] });
    if (t > a - 0.1 && t < b - 0.1) big(ctx, 'EVERYONE KNOWS', VW / 2, 120, 100, pop(t, a - 0.1), { c: C.paper });
    if (t > b - 0.1) big(ctx, '6 ASSASSINS', VW / 2, 120, 110, pop(t, b - 0.1), { c: C.gold });
  });
  fx('pop', b, { gain: 0.35 }); for (let i = 0; i < 6; i++) fx('blip', b + 0.1 + i * 0.12, { gain: 0.2, minor: true }); }

{ const L = 'The car drives past the first one.', a = at(L, 'first'), b = at(L, 'freezes'), c = at(L, 'nothing');
  sc(L, (ctx, t, lt) => {
    const cx = lerp(120, 380, eio(win(lt, 0, 3.4)));
    c3_route(ctx, t, { car: cx, convoy: 0, hl: t > a ? { 0: t > b ? 'FROZE' : '1' } : null, zoom: [400, 520, 2.0] });
    // inset: the first man frozen, sweating
    ctx.save(); ctx.translate(1500, 300); inkStyle(ctx, 8); ctx.fillStyle = '#2C3A50'; rr(ctx, -250, -230, 500, 460, 12); ctx.fill(); ctx.stroke(); ctx.beginPath(); rr(ctx, -250, -230, 500, 460, 12); ctx.clip(); c3_sil(ctx, 0, 260, 1.05, t * 0.2, 1);
    if (t > b) for (let i = 0; i < 3; i++) { const ph = (t * 1.4 + i / 3) % 1; ctx.fillStyle = `rgba(140,190,220,${1 - ph})`; ctx.beginPath(); ctx.ellipse(-70 + i * 70, -120 + ph * 80, 9, 14, 0, 0, TAU); ctx.fill(); }
    ctx.restore(); txt(ctx, 'No. 1', 1500, 570, 44, { f: F.slab, c: C.ink });
    if (t > c - 0.1) stamp(ctx, 'DOES NOTHING', 1500, 680, pop(t, c - 0.1), { px: 60, col: C.red });
  });
  fx('whoosh', at(L) + 0.3, { gain: 0.25 }); fx('tock', b, { gain: 0.35 }); fx('stamp', c, { gain: 0.4 }); }

{ const L = 'Past the second one.', a = at(L, 'second'), b = at(L, 'either');
  sc(L, (ctx, t, lt) => {
    const cx = lerp(380, 520, eio(win(lt, 0, 2.4)));
    c3_route(ctx, t, { car: cx, hl: { 0: 'FROZE', 1: t > b - 0.2 ? 'NOTHING' : '2' }, zoom: [480, 520, 2.0] });
    if (t > b - 0.1) big(ctx, '0 FOR 2', 1500, 220, 120, pop(t, b - 0.1), { c: C.gold });
  });
  fx('whoosh', at(L), { gain: 0.25 }); fx('pop', b, { gain: 0.35 }); }

{ const L = 'Then it reaches the third.', a = at(L, 'čabrinović');
  sc(L, (ctx, t, lt) => {
    if (t < a - 0.25) { c3_route(ctx, t, { car: lerp(520, 545, win(lt, 0, 1.5)), hl: { 2: '3' }, zoom: [560, 520, lerp(2.0, 3.2, eio(win(lt, 0, 1.4)))] }); return; }
    mugshot(ctx, 'cab', 'NEDELJKO ČABRINOVIĆ', t, t - a + 0.25, { p: { mouth: 'flat', brows: 'angry' } });
    stamp(ctx, 'No. 3', 380, 260, pop(t, a), { px: 90, col: C.red, rot: -0.1 });
  });
  fx('shutter', a - 0.25, { gain: 0.5 }); }

{ const L = 'He knocks the cap off', a = at(L, 'knocks'), b = at(L, 'lamp'), c = at(L, 'throws');
  sc(L, (ctx, t, lt) => {
    riverside(ctx, t, { riverY: 960 });
    ctx.save(); ctx.beginPath(); ctx.rect(900, 0, VW, VH); ctx.clip(); crowd(ctx, 760, 14, t, { seed: 9 }); ctx.restore();
    // lamp post close up
    inkStyle(ctx, 10); ctx.fillStyle = '#4a4d45'; ctx.fillRect(680, 240, 34, 720); ctx.strokeRect(680, 240, 34, 720); ctx.fillStyle = '#E8E0C2'; ctx.beginPath(); ctx.arc(697, 220, 46, 0, TAU); ctx.fill(); ctx.stroke();
    const thrown = t > c;
    PW(ctx, 'cab', 520, 1060, 1.6, { dir: 1, mouth: 'grit', brows: 'angry', armR: thrown ? 'up' : t > a ? 'fwd' : 'down', armL: 'down' }, t);
    if (!thrown) { const bx = t > a ? 690 : 640, by = t > a ? 560 : 700; bomb(ctx, bx, by, 34, t, t > b); if (t > a && t < a + 0.6) txt(ctx, 'CLINK!', 820, 520, 60, { f: F.slab, c: C.ink, a: 1 - win(t, a + 0.3, a + 0.6) }); }
    else { const u = win(t, c, c + 1.0), x = lerp(640, 2000, u), y = 420 - Math.sin(u * Math.PI) * 300; ctx.save(); ctx.strokeStyle = 'rgba(179,54,42,0.6)'; ctx.lineWidth = 6; ctx.setLineDash([14, 12]); ctx.beginPath(); for (let k = 0; k <= 20; k++) { const uu = u * k / 20; ctx.lineTo(lerp(640, 2000, uu), 420 - Math.sin(uu * Math.PI) * 300); } ctx.stroke(); ctx.restore(); bomb(ctx, x, y, 30, t, true); }
    if (t > b - 0.1) tag(ctx, 'LAMP POST', 697, 140, { px: 30 });
    tag(ctx, 'ČABRINOVIĆ', 520, 1020, { px: 30 });
  });
  fx('click', a, { gain: 0.5 }); fx('swish', c, { gain: 0.45 }); }

{ const L = 'The driver sees it coming', a = at(L, 'sees'), b = at(L, 'speeds');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#AFC2C6', bot: '#E8DDC0', cy: 150 }); ctx.fillStyle = '#A9AE9E'; ctx.fillRect(0, 880, VW, 200);
    const fast = win(t, b - 0.1, b + 0.6), cx = 960 + fast * 200 + Math.sin(t * 30) * 3 * fast;
    c3_speed(ctx, t, 900, 1070, 500 + fast * 1400);
    c3_car(ctx, cx, 1010, 1.55, t, { moving: true, loj: { mouth: 'o', eyes: 'wide', brows: 'worry', armR: 'fwd', look: -1 }, ff: { mouth: 'o', eyes: 'wide' }, sop: { mouth: 'o' } });
    const u = win(lt, 0, 2.4); bomb(ctx, lerp(-60, 560, u), 380 - Math.sin(u * Math.PI * 0.9) * 200, 34, t, true);
    if (t > a - 0.1) { txt(ctx, '!', cx + 120, 420, 120, { f: F.slab, c: C.red, a: win(t, a - 0.1, a + 0.2) }); }
    if (t > b - 0.1) big(ctx, 'FASTER!', 1400, 200, 120, pop(t, b - 0.1), { c: C.gold });
  });
  fx('whoosh', a, { gain: 0.3 }); fx('riser', b, { gain: 0.25, dur: 1 }); }

{ const L = 'The bomb bounces off the folded roof', a = at(L, 'bounces'), b = at(L, 'rolls'), c = at(L, 'road');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.navy);
    ctx.fillStyle = '#A9A08A'; ctx.fillRect(0, 900, VW, 180); ctx.fillStyle = 'rgba(36,31,28,0.35)'; ctx.fillRect(0, 896, VW, 8);
    const cx = 1180 + win(t, b - 0.5, b + 2) * 900; c3_car(ctx, cx, 900, 1.3, t, { moving: true, ff: { mouth: 'o' }, sop: { mouth: 'o' } });
    const rx = 1180 - 270 * 1.3 * 0 - 300 * 1.3, ry = 900 - 214 * 1.3;  // folded roof position
    // path: in from the left, hit the roof, bounce back and down into the road
    const P = (u) => u < 0.5 ? [lerp(200, rx, u * 2), lerp(260, ry, u * 2) - Math.sin(u * 2 * Math.PI) * 120] : [lerp(rx, rx - 360, (u - 0.5) * 2), ry - Math.sin((u - 0.5) * 2 * Math.PI * 0.55) * 200 + ((u - 0.5) * 2) * (880 - ry)];
    const u = win(t, a - 1.0, b + 0.2);
    ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 7; ctx.setLineDash([16, 12]); ctx.beginPath(); for (let k = 0; k <= 40; k++) { const q = P(u * k / 40); k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); ctx.restore();
    const q = u < 1 ? P(u) : [rx - 360 - (t - b - 0.2) * 120, 870]; bomb(ctx, q[0], q[1], 30, t, true);
    if (t > a - 0.1) { txt(ctx, 'BOINK!', rx, ry - 120, 70, { f: F.slab, c: C.red, a: win(t, a - 0.1, a + 0.2) }); }
    if (t > a) tag(ctx, 'FOLDED ROOF', rx + 40, ry + 260, { px: 28, col: C.navy });
    if (t > c - 0.2) tag(ctx, 'INTO THE ROAD', rx - 380, 980, { px: 32, col: C.red });
  });
  fx('jump', a, { gain: 0.5 }); fx('tick', b, { gain: 0.3 }); fx('tock', c, { gain: 0.25 }); }

{ const L = 'and explodes under the next car', a = at(L, 'explodes'), b = at(L, 'twenty');
  sc(L, (ctx, t, lt) => {
    riverside(ctx, t, { riverY: 1040 });
    car14(ctx, 820, 1020, 1.4, { dir: 1, col: '#5c6050', plate: false });
    c3_burst(ctx, 820, 950, 300, win(t, a - 0.05, a + 0.4), t);
    if (t > a + 0.4) { for (let i = 0; i < 8; i++) { const ph = (t * 0.5 + i / 8) % 1; ctx.save(); ctx.globalAlpha = 0.5 * (1 - ph); ctx.fillStyle = '#9C9586'; ctx.beginPath(); ctx.arc(600 + i * 60, 760 - ph * 400, 40 + ph * 60, 0, TAU); ctx.fill(); ctx.restore(); } }
    tag(ctx, 'THE NEXT CAR', 820, 520, { px: 34, col: C.ink });
    if (t > b - 0.2) cap(ctx, 'around 20 people injured', win(t, b - 0.2, b + 0.3), { px: 52, y: 120 });
  }, { punch: 1.0 });
  fx('impact', a, { gain: 0.6 }); fx('thud', a + 0.05, { gain: 0.5, f: 45 }); }

{ const L = 'Čabrinović swallows his poison', a = at(L, 'poison'), b = at(L, 'jumps'), c = at(L, 'river');
  sc(L, (ctx, t, lt) => {
    riverside(ctx, t, { riverY: 830 });
    // quay wall edge
    inkStyle(ctx, 8); ctx.fillStyle = '#BDB49A'; ctx.fillRect(0, 680, 900, 150); ctx.strokeRect(-10, 680, 910, 400); ctx.fillStyle = '#A59C84'; ctx.fillRect(0, 830, 900, 250);
    const j = win(t, b, b + 1.3), x = lerp(560, 1250, j), y = lerp(690, 1000, j) - Math.sin(j * Math.PI) * 300;
    PW(ctx, 'cab', x, y, 1.3, { dir: 1, mouth: t > a ? 'wavy' : 'flat', brows: 'worry', armL: j > 0 ? 'up' : 'down', armR: j > 0 ? 'up' : 'fwd', rot: j * 0.6, noShadow: j > 0 }, t);
    if (t > a - 0.2 && j <= 0) bottle(ctx, 640, 470, 0.8, -1.2, { col: '#7f9a86' });
    if (t > a - 0.1) tag(ctx, 'POISON', 430, 320, { px: 34, col: C.green });
    if (t > b) { arrow(ctx, 900, 400, 1200, 700, win(t, b, b + 0.4), C.red, 18); }
    if (t > c - 0.1) big(ctx, 'INTO THE RIVER!', 1300, 200, 100, pop(t, c - 0.1), { c: C.paper });
  });
  fx('pop', a, { gain: 0.3 }); fx('jump', b, { gain: 0.45 }); }

{ const L = 'But the poison is old', a = at(L, 'old'), b = at(L, 'sick');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#BFC3B4', C.green);
    bottle(ctx, 560, 820, 2.4, -0.05, { col: '#7f9a86' });
    ctx.save(); ctx.translate(560, 640); ctx.rotate(-0.05); ctx.fillStyle = '#F4EAD0'; inkStyle(ctx, 5); rr(ctx, -80, -50, 160, 100, 6); ctx.fill(); ctx.stroke(); txt(ctx, 'POISON', 0, 2, 30, { f: F.slab, c: C.ink }); ctx.restore();
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.strokeStyle = 'rgba(250,250,250,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(480 + i * 40, 420, 30 + i * 8, 0, 1.2); ctx.stroke(); ctx.restore(); }
    if (t > a - 0.1) stamp(ctx, 'EXPIRED', 600, 700, pop(t, a - 0.05), { px: 80, col: C.red, rot: -0.2 });
    PW(ctx, 'cab', 1360, 1080, 2.0, { dir: -1, mouth: 'wavy', brows: 'worry', eyes: t > b ? 'shut' : null, sweat: t > b - 0.2, armL: 'low', armR: 'low', skin: t > b - 0.2 ? '#C8D4A8' : undefined }, t);
    if (t > b - 0.1) bubble(ctx, 'urgh...', 1560, 250, 1440, 380, pop(t, b - 0.1), { px: 64 });
  });
  fx('stamp', a, { gain: 0.45 }); fx('buzz', b, { gain: 0.2 }); }

{ const L = 'And the river, in a dry summer', a = at(L, 'dry'), b = at(L, 'inches'), c = at(L, 'deep');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.navy);
    // cross-section of the riverbed
    inkStyle(ctx, 8); ctx.fillStyle = '#7a6a52'; ctx.beginPath(); ctx.moveTo(0, 700); ctx.lineTo(260, 700); ctx.lineTo(380, 900); ctx.lineTo(1540, 900); ctx.lineTo(1660, 700); ctx.lineTo(VW, 700); ctx.lineTo(VW, VH); ctx.lineTo(0, VH); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(127,156,180,0.85)'; ctx.fillRect(380, 860, 1160, 40); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 3; for (let i = 0; i < 8; i++) { const x = 400 + ((i * 160 + t * 40) % 1100); ctx.beginPath(); ctx.moveTo(x, 872); ctx.lineTo(x + 50, 872); ctx.stroke(); }
    if (t > a - 0.1) { ctx.save(); ctx.globalAlpha = win(t, a - 0.1, a + 0.3); ctx.fillStyle = C.gold; inkStyle(ctx, 6); ctx.beginPath(); ctx.arc(1560, 180, 80, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); txt(ctx, 'DRY SUMMER', 1560, 310, 44, { f: F.slab, c: C.ink, a: win(t, a, a + 0.3) }); }
    // a ruler, big
    const u = eout(win(t, b - 0.3, b + 0.3)); if (u > 0) { ctx.save(); ctx.translate(1180, 900); ctx.scale(1, u); inkStyle(ctx, 6); ctx.fillStyle = C.gold; ctx.fillRect(-40, -400, 80, 400); ctx.strokeRect(-40, -400, 80, 400); ctx.lineWidth = 4; for (let i = 0; i <= 20; i++) { ctx.beginPath(); ctx.moveTo(-40, -i * 20); ctx.lineTo(i % 5 ? -20 : 0, -i * 20); ctx.stroke(); } ctx.restore(); }
    if (t > b) { arrow(ctx, 1350, 860, 1240, 870, win(t, b, b + 0.3), C.red, 12); big(ctx, 'ABOUT 13 cm', 1500, 400, 90, pop(t, c - 0.1), { c: C.paper }); }
    PW(ctx, 'cab', 760, 900 + 20, 1.5, { dir: 1, mouth: 'o', eyes: 'wide', brows: 'worry', armL: 'shrug', armR: 'shrug' }, t);
    ctx.fillStyle = 'rgba(122,106,82,0.95)'; ctx.fillRect(600, 880, 320, 24); // ankle-deep mud
    if (t > c - 0.1) txt(ctx, '(ankle-deep)', 760, 990, 50, { f: F.hand, c: C.paper, a: win(t, c, c + 0.3) });
  });
  fx('stroke', b, { gain: 0.3 }); fx('slap', c, { gain: 0.4 }); }

{ const L = 'He lands in the mud.', a = at(L, 'mud'), b = at(L, 'crowd'), c = at(L, 'police');
  sc(L, (ctx, t, lt) => {
    riverside(ctx, t, { riverY: 760 });
    ctx.fillStyle = '#7a6a52'; ctx.fillRect(0, 900, VW, 180);
    if (t > b - 0.2) { const p = eout(win(t, b - 0.2, b + 0.4)); ctx.save(); ctx.translate(0, (1 - p) * 300); crowd(ctx, 760, 14, t, { seed: 3, cheer: true }); ctx.restore(); tag(ctx, 'THE CROWD', 360, 330, { px: 34 }); }
    const drag = eio(win(t, c + 0.2, c + 2.5));
    if (t > c - 0.2) { for (const dx of [-250, 250]) PW(ctx, 'asol', 960 + drag * 300 + dx, 1010, 1.35, { dir: dx < 0 ? 1 : -1, mouth: 'grit', brows: 'angry', armR: 'fwd', armL: 'fwd', walk: drag > 0 && drag < 1 }, t); tag(ctx, 'POLICE', 1500, 330, { px: 34, col: C.navy }); }
    PW(ctx, 'cab', 960 + drag * 300, 990, 1.5, { dir: 1, mouth: 'o', brows: 'worry', eyes: 'wide', armL: t > c ? 'up' : 'shrug', armR: t > c ? 'up' : 'shrug', legs: '#6a5a44' }, t);
    if (t > a - 0.1 && t < a + 0.6) { for (let i = 0; i < 8; i++) { const ang = -Math.PI * (0.1 + i * 0.1), d = 150 * win(t, a - 0.1, a + 0.5); ctx.fillStyle = '#6a5a44'; ctx.beginPath(); ctx.arc(960 + Math.cos(ang) * d, 980 + Math.sin(ang) * d, 16, 0, TAU); ctx.fill(); } txt(ctx, 'SPLAT', 960, 560, 90, { f: F.slab, c: C.ink }); }
  });
  fx('slap', a, { gain: 0.5 }); fx('pop', b, { gain: 0.3 }); fx('whoosh', c + 0.2, { gain: 0.3 }); }

{ const L = 'The motorcade races on', a = at(L, 'races'), b = at(L, 'assassins');
  sc(L, (ctx, t, lt) => {
    const cx = lerp(560, C3_HALL - 60, eio(win(lt, 0.2, 3.4)));
    c3_route(ctx, t, { car: cx, convoy: 0.9, hl: { 0: 'FROZE', 1: 'NOTHING', 2: 'CAUGHT' }, zoom: [Math.min(cx, 1400), 520, 1.35] });
    if (t > b - 0.3) for (let i = 3; i < 6; i++) { if (cx > C3_MK[i]) { } }
    if (t > a - 0.1) big(ctx, 'FULL SPEED', VW / 2, 950, 100, pop(t, a - 0.1), { c: C.gold });
  });
  fx('whoosh', a, { gain: 0.4 }); }

{ const L = 'The plot has failed.', a = at(L, 'failed');
  sc(L, (ctx, t, lt) => {
    c3_route(ctx, t, { car: C3_HALL - 60, convoy: 0.9, marks: 1, zoom: [1000, 430, 1.1] });
    ctx.fillStyle = 'rgba(36,31,28,0.25)'; ctx.fillRect(0, 0, VW, VH);
    stamp(ctx, 'PLOT FAILED', VW / 2, 520, pop(t, a - 0.1), { px: 170, col: C.red, rot: -0.1, fill: 'rgba(250,243,225,0.9)' });
  }, { punch: 0.8 });
  fx('stamp', a, { gain: 0.6 }); }

function c3_hall(ctx, t) { // town hall interior: striped arches
  ctx.fillStyle = '#E3D2AE'; ctx.fillRect(0, 0, VW, VH);
  for (let i = 0; i < 6; i++) { const x = 40 + i * 320; inkStyle(ctx, 7); ctx.save(); ctx.beginPath(); ctx.moveTo(x, 860); ctx.lineTo(x, 330); ctx.arc(x + 130, 330, 130, Math.PI, 0); ctx.lineTo(x + 260, 860); ctx.closePath(); ctx.fillStyle = '#C98B5A'; ctx.fill(); ctx.clip(); for (let k = 0; k < 20; k++) { ctx.fillStyle = k % 2 ? '#E3D2AE' : '#B5643F'; ctx.fillRect(x - 10, 180 + k * 36, 290, 18); } ctx.restore(); ctx.beginPath(); ctx.moveTo(x, 860); ctx.lineTo(x, 330); ctx.arc(x + 130, 330, 130, Math.PI, 0); ctx.lineTo(x + 260, 860); ctx.stroke(); }
  ctx.fillStyle = '#7a5a3c'; ctx.fillRect(0, 860, VW, 220); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.ink, 18, 0.25, 0.79); ctx.globalAlpha = 0.5; ctx.fillRect(0, 860, VW, 220); ctx.restore();
}
{ const L = 'At the town hall, the mayor', a = at(L, 'mayor'), b = at(L, 'speech'), c = at(L, 'nothing');
  sc(L, (ctx, t, lt) => {
    c3_hall(ctx, t);
    chip(ctx, 'TOWN HALL', win(lt, 0, 0.3), { col: C.ox });
    PW(ctx, 'mayor', 1300, 1040, 1.7, { dir: -1, mouth: 'grin', talk: t > b, armR: 'fwd', brows: 'up' }, t);
    sheet(ctx, 1080, 640, 200, 260, {});
    podium(ctx, 1300, 1060);
    PW(ctx, 'ff', 420, 1060, 1.6, { dir: 1, mouth: 'frown', brows: 'angry' }, t); PW(ctx, 'sop', 700, 1060, 1.55, { dir: 1, mouth: 'flat' }, t + 1);
    tag(ctx, 'THE MAYOR', 1300, 1010, { px: 30 });
    if (t > b - 0.1) bubble(ctx, 'Welcome, Your Highness!\nOur city is so happy...', 1300, 190, 1280, 330, pop(t, b - 0.1), { px: 48 });
    if (t > c - 0.1) txt(ctx, '(as if nothing happened)', 560, 260, 52, { f: F.hand, c: C.ink, a: win(t, c - 0.1, c + 0.3) });
  });
  fx('paper', b, { gain: 0.3 }); }

{ const L = 'The Archduke cuts him off.', a = at(L, 'off'), q = at('So this is how you welcome', 'welcome'), r = at('So this is how you welcome', 'bombs');
  sc(L, (ctx, t, lt) => {
    c3_hall(ctx, t);
    PW(ctx, 'mayor', 1420, 1060, 1.6, { dir: -1, mouth: t > a ? 'o' : 'grin', brows: t > a ? 'worry' : 'up', eyes: t > a ? 'wide' : null, sweat: t > q }, t);
    podium(ctx, 1420, 1080);
    PW(ctx, 'ff', 640, 1080, 2.2, { dir: 1, mouth: t > a - 0.2 ? 'shout' : 'frown', brows: 'angry', armR: t > a - 0.2 ? 'up' : 'down', armL: 'hip' }, t);
    if (t < a - 0.1) bubble(ctx, 'Your Highness, our hearts...', 1420, 230, 1420, 360, 1, { px: 44 });
    if (t > a - 0.2) bubble(ctx, 'So THIS is how you\nwelcome your guests?\nWITH BOMBS?', 1150, 240, 860, 380, pop(t, Math.max(a - 0.2, q - 0.6)), { px: 58, f: t > r - 0.1 ? F.slab : F.hand, fc: t > r - 0.1 ? C.red : C.ink });
    if (t > a - 0.2 && t < q - 0.6) big(ctx, 'STOP!', 640, 200, 120, pop(t, a - 0.2), { c: C.red });
  }, { punch: 1.2 });
  fx('slap', a - 0.1, { gain: 0.45 }); fx('impact', r, { gain: 0.35 }); }

{ const L = 'Now the big question.', a = at(L, 'question'), b = at(L, 'leave');
  sc(L, (ctx, t, lt) => {
    c3_hall(ctx, t);
    ctx.fillStyle = 'rgba(36,31,28,0.25)'; ctx.fillRect(0, 0, VW, VH);
    PW(ctx, 'ff', 560, 1060, 1.6, { dir: 1, mouth: 'flat', brows: 'worry', armR: 'shrug', armL: 'shrug' }, t); PW(ctx, 'sop', 860, 1060, 1.5, { dir: -1, mouth: 'flat', brows: 'worry' }, t + 1); PW(ctx, 'pot', 1360, 1060, 1.6, { dir: -1, mouth: 'flat' }, t + 2);
    big(ctx, '?', 960, 260, 260, pop(t, a - 0.1), { c: C.gold });
    if (t > b - 0.1) { ctx.save(); ctx.translate(1500, 300); ctx.rotate(0.05); inkStyle(ctx, 7); ctx.fillStyle = C.green; rr(ctx, -200, -60, 400, 120, 10); ctx.fill(); ctx.stroke(); txt(ctx, 'LEAVE?', 0, 4, 70, { f: F.slab, c: C.white }); ctx.restore(); }
  });
  fx('pop', a, { gain: 0.35 }); fx('pop', b, { gain: 0.35 }); }

{ const L = 'The governor, General Potiorek', a = at(L, 'potiorek'), b = at(L, 'safe');
  sc(L, (ctx, t, lt) => {
    mugshot(ctx, 'pot', 'GENERAL OSKAR POTIOREK', t, lt, { p: { mouth: t > b ? 'smile' : 'flat', brows: 'up', armR: t > b ? 'fwd' : 'down' } });
    txt(ctx, 'GOVERNOR OF BOSNIA', 380, 200, 44, { f: F.slab, c: C.ink, a: win(t, a - 0.2, a + 0.2) });
    if (t > b - 0.15) bubble(ctx, 'It\'s perfectly safe.', 1520, 260, 1200, 420, pop(t, b - 0.15), { px: 56 });
  });
  fx('shutter', at(L) - 0.05, { gain: 0.5 }); fx('pop', b, { gain: 0.3 }); }

{ const L = 'The Archduke decides to visit', a = at(L, 'injured'), b = at(L, 'hospital');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#CFC1A0', C.navy);
    // the hospital
    inkStyle(ctx, 8); ctx.fillStyle = '#E8E0CC'; ctx.fillRect(1000, 300, 780, 740); ctx.strokeRect(1000, 300, 780, 740); ctx.fillStyle = '#9FB0B4'; for (let i = 0; i < 8; i++) { const x = 1060 + (i % 4) * 180, y = 380 + Math.floor(i / 4) * 200; ctx.fillRect(x, y, 110, 130); ctx.strokeRect(x, y, 110, 130); }
    ctx.fillStyle = '#6E7468'; ctx.fillRect(1310, 820, 160, 220); ctx.strokeRect(1310, 820, 160, 220);
    ctx.fillStyle = C.navy; rr(ctx, 1140, 220, 500, 70, 8); ctx.fill(); ctx.stroke(); txt(ctx, 'HOSPITAL', 1390, 257, 48, { f: F.slab, c: C.white });
    PW(ctx, 'ff', 560, 1060, 1.8, { dir: 1, mouth: 'flat', brows: 'up', armR: t > b - 0.3 ? 'point' : 'down' }, t);
    if (t > a - 0.1) bubble(ctx, 'First, the injured officers.', 560, 230, 560, 380, pop(t, a - 0.1), { px: 50 });
    if (t > b - 0.1) arrow(ctx, 820, 640, 1180, 640, win(t, b - 0.1, b + 0.4), C.red, 26);
  });
  fx('pop', a, { gain: 0.3 }); fx('whoosh', b, { gain: 0.3 }); }

{ const L = 'Sophie insists on coming', a = at(L, 'insists'), b = at(L, 'coming');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E9D6B0', C.red);
    PW(ctx, 'ff', 700, 1060, 1.8, { dir: 1, mouth: 'smile', armR: 'fwd' }, t);
    const u = eout(win(t, a - 0.3, a + 0.4)); PW(ctx, 'sop', lerp(1700, 1140, u), 1060, 1.8, { dir: -1, mouth: 'flat', brows: 'angry', armL: 'hip', armR: 'hip', walk: u < 1 }, t);
    if (t > b - 0.2) bubble(ctx, 'I\'m coming with you.', 1240, 230, 1150, 380, pop(t, b - 0.2), { px: 54 });
  });
  fx('pop', b, { gain: 0.3 }); }

{ const L = 'So the plan changes.', a = at(L, 'changes'), b = at(L, 'old'), c = at(L, 'straight');
  sc(L, (ctx, t, lt) => {
    c3_route(ctx, t, { oldRoute: 1, cross: win(t, b + 0.4, b + 1.0), newRoute: win(t, c - 0.2, c + 1.6), car: C3_HALL - 60, carAng: Math.PI, marks: 1, zoom: [1030, 470, 1.07] });
    if (t > b - 0.1) tag(ctx, 'OLD PLAN: TURN INTO THE OLD TOWN', 760, 120, { px: 34, col: C.ink });
    if (t > c - 0.1) tag(ctx, 'NEW PLAN: STRAIGHT ALONG THE RIVER', 1100, 960, { px: 38, col: C.red });
    if (t > a - 0.1 && t < b - 0.1) big(ctx, 'NEW PLAN', VW / 2, 160, 110, pop(t, a - 0.1), { c: C.gold });
  });
  fx('erase', b + 0.5, { gain: 0.3 }); fx('stroke', c, { gain: 0.35 }); }

{ const L = 'There\'s just one problem.', a = at(L, 'problem'), b = at(L, 'nobody');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#BFC3B4', C.ox);
    c3_car(ctx, 1060, 1010, 1.55, t, { loj: { mouth: 'smile', eyes: 'happy', armR: 'fwd' }, ff: { mouth: 'flat' }, sop: { mouth: 'flat' } });
    // whistling notes
    for (let i = 0; i < 3; i++) { const ph = (t * 0.8 + i / 3) % 1, nx = 1240 + ph * 120, ny = 480 - ph * 160; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(nx, ny, 16, 12, -0.3, 0, TAU); ctx.fill(); ctx.fillRect(nx + 12, ny - 60, 6, 60); ctx.fillRect(nx + 12, ny - 60, 26, 8); ctx.restore(); }
    if (t > a - 0.1) txt(ctx, 'ONE PROBLEM...', 520, 200, 70, { f: F.slab, c: C.ink, a: win(t, a - 0.1, a + 0.3) });
    if (t > b - 0.1) stamp(ctx, 'NOBODY TELLS THE DRIVER', VW / 2, 340, pop(t, b - 0.05), { px: 90, col: C.red, rot: -0.06, fill: 'rgba(250,243,225,0.88)' });
  });
  fx('stamp', b, { gain: 0.55 }); }

{ const L = 'His name was Leopold Lojka.', a = at(L, 'lojka');
  sc(L, (ctx, t, lt) => {
    mugshot(ctx, 'loj', 'LEOPOLD LOJKA', t, lt, { p: { mouth: 'flat', brows: 'up' } });
    txt(ctx, 'THE DRIVER', 380, 220, 60, { f: F.slab, c: C.ink, a: win(t, a - 0.2, a + 0.2) });
    if (t > a) txt(ctx, 'still on the old plan', 1450, 330, 64, { f: F.hand, c: C.red, a: win(t, a + 0.3, a + 0.6) });
  });
  fx('shutter', at(L) - 0.05, { gain: 0.5 }); }

{ const L = 'At the Latin Bridge', a = at(L, 'latin'), b = at(L, 'old');
  sc(L, (ctx, t, lt) => {
    const u = eio(win(lt, 0.1, 2.6)), x = lerp(C3_HALL - 300, C3_BR + 10, u);
    c3_route(ctx, t, { oldRoute: 1, oldCol: 'rgba(36,31,28,0.4)', newRoute: 1, newArrow: true, car: x, carAng: Math.PI, zoom: [C3_BR + 100, 400, 1.6] });
    if (t > a - 0.1) { const [px, py] = [VW / 2 + (C3_BR - C3_BR - 100) * 1.6, 540 + (c3_ry(C3_BR) - 400) * 1.6]; ctx.save(); ctx.globalAlpha = 0.35 + 0.2 * Math.sin(t * 6); dotsRadial(ctx, px, py, 180, C.red, 18, 0.5); ctx.restore(); }
    if (t > b - 0.1) tag(ctx, 'THE DRIVER FOLLOWS THE OLD PLAN', VW / 2, 110, { px: 40, col: C.ink });
  });
  sc([L, 'turns'], (ctx, t, lt) => {
    street14(ctx, t, { shopX: 1500, fy: 900, sign: 'FRANZ JOSEPH STREET' });
    const u = eout(win(lt, 0, 1.6)); c3_car(ctx, lerp(-400, 820, u), 1050, 1.5, t, { moving: u < 1, ff: { mouth: 'flat' }, sop: { mouth: 'flat' }, loj: { mouth: 'smile' } });
    if (lt > 0.2) { arrow(ctx, 160, 760, 560, 760, win(lt, 0.2, 0.7), C.red, 28); tag(ctx, 'TURNS RIGHT', 360, 680, { px: 34, col: C.red }); }
    ctx.save(); ctx.beginPath(); ctx.rect(1180, 0, VW, VH); ctx.clip(); crowd(ctx, 1040, 14, t, { seed: 7 }); ctx.restore();
  });
  fx('whoosh', at(L, 'turns'), { gain: 0.35 }); }

{ const L = 'Potiorek shouts.', a = at(L, 'wrong'), b = at(L, 'stop');
  sc(L, (ctx, t, lt) => {
    street14(ctx, t, { shopX: 1500, fy: 900, sign: 'FRANZ JOSEPH STREET' });
    ctx.save(); ctx.beginPath(); ctx.rect(1180, 0, VW, VH); ctx.clip(); crowd(ctx, 1040, 14, t, { seed: 7 }); ctx.restore();
    c3_car(ctx, 820 + Math.sin(t * 20) * 2, 1050, 1.5, t, { pot: { dir: 1, mouth: 'shout', brows: 'angry', armR: 'up', armL: 'fwd' }, loj: { mouth: 'o', eyes: 'wide', brows: 'worry' }, ff: { mouth: 'o' }, sop: { mouth: 'o' } });
    bubble(ctx, 'WRONG WAY!', 760, 250, 800, 420, pop(t, a - 0.15), { px: 70, f: F.slab, fc: C.red });
    if (t > b - 0.15) bubble(ctx, 'STOP!', 1240, 200, 900, 420, pop(t, b - 0.15), { px: 90, f: F.slab, fc: C.red });
    tag(ctx, 'POTIOREK', 790, 870, { px: 26 });
  }, { punch: 1.4 });
  fx('slap', a, { gain: 0.45 }); fx('slap', b, { gain: 0.5 }); }

{ const L = 'Lojka hits the brakes.', a = at(L, 'brakes'), b = at(L, 'stops'), c = at(L, 'back');
  sc(L, (ctx, t, lt) => {
    street14(ctx, t, { shopX: 1500, fy: 900 });
    const back = clamp((t - c) / 2.5) * 90, jolt = t > b && t < b + 0.3 ? Math.sin((t - b) * 40) * 6 : 0;
    // skid marks
    if (t > a) { ctx.fillStyle = 'rgba(36,31,28,0.5)'; const w = 260 * win(t, a, b); ctx.fillRect(820 - 340 - w, 1046, w, 10); ctx.fillRect(820 + 300 - w, 1046, w, 10); }
    c3_car(ctx, 820 - back + jolt, 1050, 1.5, t, { roll: -back * 0.02, pot: { mouth: 'frown' }, loj: { mouth: 'grit', eyes: 'wide', brows: 'worry', armR: 'fwd' }, ff: { mouth: 'o' }, sop: { mouth: 'o' } });
    if (t > a - 0.1 && t < b) txt(ctx, 'SCREECH!', 520, 520, 90, { f: F.slab, c: C.ink });
    if (t > b - 0.1) stamp(ctx, 'STOPPED', 820, 260, pop(t, b - 0.05), { px: 90, col: C.red });
    if (t > c - 0.1) { arrow(ctx, 600, 420, 300, 420, win(t, c - 0.1, c + 0.4), C.red, 30); txt(ctx, 'REVERSE...', 300, 360, 52, { f: F.slab, c: C.red, a: win(t, c, c + 0.3) }); }
    ctx.save(); ctx.beginPath(); ctx.rect(1180, 0, VW, VH); ctx.clip(); crowd(ctx, 1040, 14, t, { seed: 7 }); ctx.restore();
  });
  fx('error', a, { gain: 0.3 }); fx('thud', b, { gain: 0.5, f: 60 }); fx('tock', c, { gain: 0.3 }); }

{ const L = 'And it stops right in front of a deli.', a = at(L, 'deli');
  sc(L, (ctx, t, lt) => {
    street14(ctx, t, { shopX: 1100, fy: 900 });
    c3_car(ctx, 900, 1050, 1.45, t, { pot: { mouth: 'flat' }, loj: { mouth: 'flat', brows: 'worry' } });
    if (t > a - 0.15) { arrow(ctx, 1100, 140, 1100, 380, win(t, a - 0.15, a + 0.25), C.red, 30); stamp(ctx, 'THE DELI', 1420, 170, pop(t, a), { px: 70, col: C.red, rot: 0.08 }); }
  }, { punch: 2.2 });
  fx('pop', a, { gain: 0.4 }); }

{ const L = 'Standing outside is Gavrilo Princip.', a = at(L, 'princip');
  sc(L, (ctx, t, lt) => {
    street14(ctx, t, { shopX: 1300, fy: 880 });
    PW(ctx, 'prin', 1300, 1060, 1.75, { dir: -1, mouth: 'flat', brows: 'angry', armL: 'down', armR: 'down' }, t);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 640, VH); ctx.clip(); c3_car(ctx, 420, 1060, 1.45, t, {}); ctx.restore();
    if (t > a - 0.1) tag(ctx, 'GAVRILO PRINCIP', 1300, 300, { px: 44, col: C.ink });
  }, { punch: 2.0 });
  fx('thud', a, { gain: 0.4, f: 50 }); }

{ const L = 'You might have heard', a = at(L, 'sandwich'), b = at('That bit is almost certainly', 'myth'), c = at('That bit is almost certainly', 'decades');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.gold);
    exhibit(ctx, 960, 520, 900, 640, null, 1, (c2, w, h) => { c2.fillStyle = '#F4EAD0'; c2.fillRect(-w / 2, -h / 2, w, h); c3_sandwich(c2, 0, -20 + Math.sin(t * 2) * 8, 1.3); }, { label: t > a - 0.2 ? '"HE WENT IN FOR A SANDWICH"' : 'THE STORY YOU HEARD', lpx: 40 });
    if (t > b - 0.15) stamp(ctx, 'MYTH', 960, 480, pop(t, b - 0.1), { px: 220, col: C.red, rot: -0.14, fill: 'rgba(250,243,225,0.55)' });
    if (t > c - 0.1) cap(ctx, 'invented decades later', win(t, c - 0.1, c + 0.3), { px: 50 });
  }, { punch: 3.6 });
  fx('paper', at(L), { gain: 0.3 }); fx('stamp', b, { gain: 0.65 }); }

{ const L = 'But the rest is true.', a = at(L, 'true'), b = at(L, 'wandered'), c = at(L, 'street');
  sc(L, (ctx, t, lt) => {
    street14(ctx, t, { shopX: 1300, fy: 880, sign: 'FRANZ JOSEPH STREET' });
    // footsteps down the street
    const u = win(t, b - 0.3, c + 0.5); for (let i = 0; i < 10; i++) { if (i / 10 > u) break; ctx.save(); ctx.translate(120 + i * 110, 980 + (i % 2) * 30); ctx.fillStyle = 'rgba(36,31,28,0.55)'; ctx.beginPath(); ctx.ellipse(0, 0, 26, 12, 0, 0, TAU); ctx.fill(); ctx.restore(); }
    PW(ctx, 'prin', lerp(200, 1250, eio(u)), 1060, 1.6, { dir: 1, walk: u > 0 && u < 1, mouth: 'flat', brows: 'worry' }, t);
    if (t > a - 0.1) stamp(ctx, 'TRUE', 420, 260, pop(t, a - 0.05), { px: 110, col: C.green, rot: -0.1 });
  });
  fx('stamp', a, { gain: 0.45 }); }

{ const L = 'And now, the car he\'d come to find', a = at(L, 'stopped'), b = at(L, 'steps');
  sc(L, (ctx, t, lt) => {
    street14(ctx, t, { shopX: 1300, fy: 880 });
    ctx.fillStyle = `rgba(31,35,43,${0.2 * win(lt, 0, 3)})`; ctx.fillRect(0, 0, VW, VH);
    c3_car(ctx, 600, 1060, 1.45, t, { ff: { mouth: 'flat' }, sop: { mouth: 'flat' }, pot: { mouth: 'flat' } });
    PW(ctx, 'prin', 1450, 1060, 1.5, { dir: -1, mouth: 'flat', brows: 'angry', armL: 'down', armR: 'down' }, t);
    if (t > b - 0.3) { ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 6; ctx.setLineDash([18, 12]); ctx.lineDashOffset = -t * 30; const u = eout(win(t, b - 0.3, b + 0.3)); ctx.beginPath(); ctx.moveTo(1390, 1020); ctx.lineTo(1390 - 330 * u, 1020); ctx.stroke(); ctx.restore(); if (u > 0.5) tag(ctx, 'A FEW STEPS', 1220, 950, { px: 36, col: C.red }); }
    if (t > a - 0.1) tag(ctx, 'STOPPED', 600, 520, { px: 34, col: C.ink });
  });
  fx('riser', at(L), { gain: 0.2, dur: 3 }); }

// ---- the shots: told on quiet cards only ----
{ const L = 'He steps forward.', a = at(L, 'twice'), b = at('The first shot hits Sophie.', 'sophie'), c = at('The first shot hits Sophie.', 'second'), s0 = at(L) - 0.12;
  sc(L, (ctx, t, lt) => {
    sombre(ctx, lt, [{ s: 'ABOUT 10:50 AM, FRANZ JOSEPH STREET', px: 40, f: F.mono, at: 0, c: '#B9B2A2' }, { s: 'Two shots.', px: 110, at: a - s0 - 0.1 }, { s: 'The first hit Sophie.', px: 70, at: b - s0 - 0.3 }, { s: 'The second hit Franz Ferdinand.', px: 70, at: c - s0 - 0.1 }], { y: 300 });
  }, { quiet: true });
}
{ const L = 'Then Franz Ferdinand says', a = at(L, 'sophie'), b = at(L, 'stay'), s0 = at(L) - 0.12;
  sc(L, (ctx, t, lt) => {
    sombre(ctx, lt, [{ s: 'Franz Ferdinand\'s last words:', px: 44, f: F.mono, at: 0, c: '#B9B2A2' }, { s: '"Sophie, don\'t die.', px: 90, at: a - s0 - 0.1 }, { s: 'Stay alive for our children."', px: 80, at: b - s0 - 0.1 }], { y: 380 });
  }, { quiet: true });
}
{ const L = 'Within the hour', a = at(L, 'dead'), s0 = at(L) - 0.12;
  sc(L, (ctx, t, lt) => {
    sombre(ctx, lt, [{ s: 'Within the hour, both of them were dead.', px: 64, at: 0.1 }], { y: 230, draw: () => {
      // the empty back seat, the plumed helmet lying on it, two candles
      ctx.save(); ctx.translate(960, 760); inkStyle(ctx, 7); ctx.fillStyle = '#3a2c22'; rr(ctx, -420, -40, 840, 160, 30); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#4a382c'; rr(ctx, -400, -230, 800, 210, 40); ctx.fill(); ctx.stroke();
      ctx.save(); ctx.translate(-40, -70); ctx.rotate(-0.25 + Math.sin(NOW * 0.5) * 0.01); ctx.scale(1.2, 1.2); hats14(ctx, { hat: 'plume' }, 1, '#5d6a74', 6); ctx.restore(); ctx.restore();
      c3_candle(ctx, 380, 980, 1.1, NOW); c3_candle(ctx, 1540, 980, 1.1, NOW + 2);
    } });
  }, { quiet: true });
}

{ const L = 'Because he\'s under twenty', a = at(L, 'twenty'), b = at(L, 'death');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#3a3e46', '#4E6D8B', { a: 0.7 });
    doc14(ctx, 960, 560, ['THE TRIAL', 'OCT. 1914'], 1, { s: 1.45, rot: -0.02, seal: C.must });
    ctx.save(); ctx.translate(960, 600); ctx.rotate(-0.02); txt(ctx, 'GAVRILO PRINCIP', 0, -60, 46, { f: F.mono, c: C.ink }); if (t > a - 0.1) { txt(ctx, 'AGE: 19', 0, 20, 60, { f: F.slab, c: C.ox, a: win(t, a - 0.1, a + 0.3) }); } if (t > b - 0.1) txt(ctx, 'UNDER 20: NO DEATH PENALTY', 0, 110, 29, { f: F.mono, c: C.ink, a: win(t, b - 0.1, b + 0.3) }); ctx.restore();
  });
  fx('paper', at(L), { gain: 0.3 }); }

{ const L = 'He\'ll get twenty years', a = at(L, 'twenty'), b = at(L, 'tuberculosis'), c = at(L, '1918');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#2a2d33', '#4E6D8B', { a: 0.6 });
    // a cell door with a barred window, quiet light
    inkStyle(ctx, 9); ctx.fillStyle = '#5a5f66'; rr(ctx, 360, 170, 560, 860, 10); ctx.fill(); ctx.stroke(); for (let i = 0; i < 5; i++) { ctx.fillStyle = '#444950'; ctx.beginPath(); ctx.arc(400, 230 + i * 190, 10, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(880, 230 + i * 190, 10, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#1a1c20'; ctx.fillRect(520, 280, 240, 180); ctx.strokeRect(520, 280, 240, 180); const g = ctx.createLinearGradient(520, 280, 760, 460); g.addColorStop(0, `rgba(220,210,180,${0.25 + 0.05 * Math.sin(t)})`); g.addColorStop(1, 'rgba(220,210,180,0)'); ctx.fillStyle = g; ctx.fillRect(520, 280, 240, 180); ctx.strokeStyle = '#2a2d33'; ctx.lineWidth = 12; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(520 + i * 48, 280); ctx.lineTo(520 + i * 48, 460); ctx.stroke(); }
    if (t > a - 0.1) { big(ctx, '20 YEARS', 1400, 380, 130, pop(t, a - 0.1), { c: C.paper }); txt(ctx, 'IN PRISON', 1400, 500, 50, { f: F.slab, c: '#B9B2A2', a: win(t, a, a + 0.4) }); }
    if (t > b - 0.2) { txt(ctx, 'Died of tuberculosis in prison,', 1400, 700, 46, { f: F.slab, c: C.paper, a: win(t, b - 0.2, b + 0.6) }); txt(ctx, 'April 1918', 1400, 780, 56, { f: F.slab, c: C.paper, a: win(t, c - 0.2, c + 0.5) }); }
  }, { quiet: true });
}

{ const L = 'Two shots, on a street corner', a = at(L, 'corner'), b = at(L, 'map');
  sc(L, (ctx, t, lt, s) => {
    const cam = mapShot(ctx, t, lt, s, { lon: 18.41, lat: 43.86, z: 420 }, { lon: 15, lat: 49.5, z: 31 }, () => ({ labels: lt > 2.5 ? ['ger14', 'fra14', 'rus', 'ah', 'gbr'] : [], cities: lt < 2 ? ['sarajevo'] : [] }), (cam) => {
      const [x, y] = proj(cam, 18.41, 43.86), k = clamp(cam.z / 300, 0.25, 1.2); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); inkStyle(ctx, 7); ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-60, -80, -50, -150, 0, -150); ctx.bezierCurveTo(50, -150, 60, -80, 0, 0); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(0, -105, 20, 0, TAU); ctx.fill(); ctx.restore();
    });
    txt(ctx, 'ONE STREET CORNER', VW / 2, 130, 56, { f: F.slab, c: C.ink, a: win(t, a - 0.2, a + 0.2) * (1 - win(t, b - 0.6, b - 0.2)) });
    if (t > b - 0.2) big(ctx, 'SARAJEVO... WHERE?', VW / 2, 140, 96, pop(t, b - 0.2), { c: C.paper });
  });
  fx('whoosh', at(L) + 0.6, { gain: 0.3, dur: 2 }); }

{ const L = 'On its own, it was a terrible crime.', a = at(L, 'crime'), b = at(L, 'before');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#2C3A50', '#4E6D8B', { a: 0.8 });
    if (t < b - 0.2) { doc14(ctx, 960, 560, ['CASE: SARAJEVO', '28.06.1914'], 1, { s: 1.4, rot: -0.03, seal: C.ox }); if (t > a - 0.1) stamp(ctx, 'A TERRIBLE CRIME', 960, 640, pop(t, a - 0.1), { px: 80, col: C.red, rot: -0.08 }); }
    else { txt(ctx, 'LEADERS ASSASSINATED BEFORE 1914', VW / 2, 140, 56, { f: F.slab, c: C.paper, a: win(t, b - 0.2, b + 0.2) }); [440, 960, 1480].forEach((x, i) => exhibit(ctx, x, 560, 400, 500, null, 0, () => {}, {})); }
  });
  fx('stamp', at(L, 'crime'), { gain: 0.45 }); }

{ const L = 'Kings, presidents, even an empress.', a = at(L, 'kings'), b = at(L, 'presidents'), c = at(L, 'empress'), d = at(L, 'war');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#2C3A50', '#4E6D8B', { a: 0.8 });
    txt(ctx, 'LEADERS ASSASSINATED BEFORE 1914', VW / 2, 140, 56, { f: F.slab, c: C.paper });
    c3_frame(ctx, 440, 520, 'king', win(t, a - 0.15, a + 0.3), ['KING UMBERTO I', 'ITALY, 1900']);
    c3_frame(ctx, 960, 520, 'pres', win(t, b - 0.15, b + 0.3), ['PRESIDENT McKINLEY', 'USA, 1901']);
    c3_frame(ctx, 1480, 520, 'emp', win(t, c - 0.15, c + 0.3), ['EMPRESS ELISABETH', 'AUSTRIA, 1898']);
    if (t > d - 0.3) big(ctx, 'NO WORLD WAR', VW / 2, 1000, 80, pop(t, d - 0.3), { c: C.gold });
  }, { quiet: true });
}

{ const L = 'So why did this one?', a = at(L, 'why');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'eu14', { lon: 15, lat: 49.5, z: 34 }, () => ({ dim: 0.55, labels: ['ger14', 'fra14', 'rus', 'ah', 'gbr', 'ser'] }), (cam) => { const [x, y] = proj(cam, 18.41, 43.86); ctx.save(); ctx.globalAlpha = 0.35 + 0.2 * Math.sin(t * 5); dotsRadial(ctx, x, y, 180, C.red, 18, 0.5); ctx.restore(); });
    big(ctx, '?', VW / 2, 450, 420, pop(t, at(L) - 0.05), { c: C.gold });
    big(ctx, 'SO WHY DID THIS ONE?', VW / 2, 860, 110, pop(t, a - 0.1), { c: C.paper });
  }, { punch: 0.8 });
  fx('impact', a, { gain: 0.45 }); fx('riser', at(L) - 0.3, { gain: 0.3, dur: 1.4 }); }

kitExport({ timeOffset: 462 });
