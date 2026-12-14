// ===== WW1: How It Started (Zorbly) — Chapter 7: "Over by Christmas" (December 1914 – 1918) =====
// Built on kit.js (passed with build.js --pre). Our own script, drawings and jokes. Halftone Dossier look.
PH = __PH__;
DURATION = PH[PH.length - 1].e + 1.2;
CAST.c7_bgen = { outfit: C.khaki, trim: C.red, hair: 'none', hat: 'cap', hatCol: '#8a774b', stache: 'bushy', stacheCol: '#e8e4da', buttons: true, fat: 1.25 };
CAST.c7_ggen = { outfit: '#6E7468', trim: C.red, hair: 'none', hat: 'pickel', hatCol: '#3a3d38', stache: 'up', stacheCol: '#e8e4da', buttons: true, fat: 1.25 };

// ---------- chapter 7 props ----------
// trench cross-section: two trenches facing across no man's land. o.people() draws the men (before the parapets).
function c7_field(ctx, t, o = {}) {
  const gy = o.gy || 600, L = o.L == null ? 380 : o.L, R = o.R == null ? 1540 : o.R;
  if (o.night) { flatBg(ctx, '#121828', '#28304a'); const r = H.rng(77); for (let i = 0; i < 90; i++) { const x = r() * VW, y = r() * gy, f = 0.4 + 0.6 * Math.abs(Math.sin(t * (0.5 + r()) + i)); ctx.fillStyle = `rgba(250,243,225,${0.6 * f})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + r() * 2.5, 0, TAU); ctx.fill(); } ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = dotPat('#3d4e68', 24, 0.3, 0.79); ctx.globalAlpha = 0.5; ctx.fillRect(0, 0, VW, VH); ctx.restore(); }
  else { flatBg(ctx, o.frost ? '#C3CBCB' : '#A9B3B0', o.frost ? '#E6E2D6' : '#D6CFBA'); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.navy, 24, 0.18, 0.79); ctx.globalAlpha = 0.55; ctx.fillRect(0, 0, VW, gy); ctx.restore();
    for (let i = 0; i < 4; i++) { const ph = (t * 0.03 + i / 4) % 1; ctx.fillStyle = 'rgba(120,115,100,0.18)'; ctx.beginPath(); ctx.ellipse(-200 + ph * (VW + 400), 160 + i * 70, 240, 50, 0, 0, TAU); ctx.fill(); } }
  if (o.flash) c7_flashes(ctx, t, gy - 10);
  const ground = o.night ? '#3a3428' : o.frost ? '#B8B0A0' : '#7C6A50', pit = o.night ? '#221e18' : '#4E4234';
  ctx.fillStyle = ground; ctx.fillRect(0, gy, VW, VH - gy);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.ink, 16, 0.3, 0.5); ctx.globalAlpha = 0.35; ctx.fillRect(0, gy, VW, VH); ctx.restore();
  ctx.fillStyle = pit; ctx.fillRect(L - 360, gy + 6, 320, VH); ctx.fillRect(R + 40, gy + 6, 320, VH);
  ctx.strokeStyle = 'rgba(36,31,28,0.35)'; ctx.lineWidth = 4; for (let y = gy + 60; y < VH; y += 46) { ctx.beginPath(); ctx.moveTo(L - 360, y); ctx.lineTo(L - 40, y); ctx.moveTo(R + 40, y); ctx.lineTo(R + 360, y); ctx.stroke(); }
  // craters in no man's land
  for (let i = 0; i < 6; i++) { const x = lerp(L + 140, R - 140, i / 5), w = 70 + (i % 3) * 20; ctx.fillStyle = o.night ? '#2a251e' : o.frost ? '#9E968A' : '#5E5040'; ctx.beginPath(); ctx.ellipse(x, gy + 18 + (i % 2) * 22, w, 16, 0, 0, TAU); ctx.fill(); }
  if (o.wire !== false) wire(ctx, L + 120, R - 120, gy + 4, t);
  if (o.people) o.people();
  const sb = o.night ? '#6a604a' : '#A8956A'; sandbags(ctx, L - 90, L + 40, gy + 8, 3, sb); sandbags(ctx, R - 40, R + 90, gy + 8, 3, sb);
}
function c7_flashes(ctx, t, y) {
  for (let i = 0; i < 6; i++) { const slot = Math.floor(t * 1.5 + i * 0.37), r = H.rng(slot * 17 + i), ph = (t * 1.5 + i * 0.37) % 1; if (r() > 0.6) continue; const x = 100 + r() * 1720, a = Math.max(0, 1 - ph * 3);
    const g = ctx.createRadialGradient(x, y, 5, x, y, 170); g.addColorStop(0, `rgba(255,214,140,${0.7 * a})`); g.addColorStop(1, 'rgba(255,214,140,0)'); ctx.fillStyle = g; ctx.fillRect(x - 180, y - 180, 360, 360); }
}
// music notes drifting from x0 towards x1
function c7_notes(ctx, t, x0, x1, y, p, col = C.gold) { if (p <= 0) return; for (let i = 0; i < 9; i++) { const ph = (t * 0.28 + i / 9) % 1, x = lerp(x0, x1, ph), yy = y - Math.sin(ph * Math.PI) * 120 + Math.sin(t * 3 + i) * 20; ctx.save(); ctx.globalAlpha = p * Math.sin(ph * Math.PI); ctx.translate(x, yy); ctx.rotate(Math.sin(t * 2 + i) * 0.2); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, 0, 16, 12, -0.4, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillRect(12, -58, 7, 58); ctx.strokeRect(12, -58, 7, 58); if (i % 2) { ctx.beginPath(); ctx.moveTo(19, -58); ctx.quadraticCurveTo(40, -40, 34, -20); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.stroke(); } ctx.restore(); } }
// a tear-off calendar page
function c7_cal(ctx, x, y, s, top, mid, bot, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); inkStyle(ctx, 8); ctx.fillStyle = 'rgba(36,31,28,0.3)'; rr(ctx, -200 + 14, -250 + 16, 400, 500, 12); ctx.fill(); ctx.fillStyle = C.white; rr(ctx, -200, -250, 400, 500, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = o.col || C.red; rr(ctx, -200, -250, 400, 120, 12); ctx.fill(); ctx.stroke();
  for (const rx of [-110, 110]) { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(rx, -250, 14, 0, TAU); ctx.fill(); }
  { let px = 64; const w = tw(ctx, top, px, F.slab); if (w > 360) px *= 360 / w; txt(ctx, top, 0, -188, px, { f: F.slab, c: C.white }); }
  { let px = o.midPx || 210; const w = tw(ctx, mid, px, F.slab); if (w > 360) px *= 360 / w; txt(ctx, mid, 0, 20, px, { f: F.slab, c: C.ink }); }
  if (bot) { let px = 56; const w = tw(ctx, bot, px, F.mono); if (w > 360) px *= 360 / w; txt(ctx, bot, 0, 180, px, { f: F.mono, c: C.ox }); }
  ctx.restore(); }
// a page flipping away (peel) for calendar flips: u 0..1
function c7_flip(ctx, x, y, s, u, top, mid, bot, o) { if (u >= 1) return; ctx.save(); ctx.translate(x, y - 250 * s); ctx.rotate(-u * 1.4); ctx.translate(u * 300, -u * 500); ctx.globalAlpha = 1 - u; c7_cal(ctx, 0, 250 * s, s, top, mid, bot, o); ctx.restore(); }
function c7_crown(ctx, x, y, s, col = C.gold, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); inkStyle(ctx, 7); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-90, 50); ctx.lineTo(-104, -60); ctx.lineTo(-50, -10); ctx.lineTo(0, -90); ctx.lineTo(50, -10); ctx.lineTo(104, -60); ctx.lineTo(90, 50); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#C9A04A'; rr(ctx, -96, 40, 192, 34, 6); ctx.fill(); ctx.stroke(); for (const [cx, cy] of [[-104, -66], [0, -98], [104, -66]]) { ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(cx, cy, 11, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(0, 57, 9, 0, TAU); ctx.fill(); ctx.restore(); }
function c7_candle(ctx, x, y, s, t, i = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const f = 0.75 + 0.25 * Math.sin(t * 7 + i * 1.9); const g = ctx.createRadialGradient(0, -120, 4, 0, -120, 120); g.addColorStop(0, `rgba(255,220,140,${0.4 * f})`); g.addColorStop(1, 'rgba(255,220,140,0)'); ctx.fillStyle = g; ctx.fillRect(-130, -250, 260, 260); inkStyle(ctx, 5); ctx.fillStyle = '#EDE4CE'; rr(ctx, -22, -100, 44, 100, 4); ctx.fill(); ctx.stroke(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -100); ctx.lineTo(0, -112); ctx.stroke(); ctx.fillStyle = '#F2B03A'; ctx.beginPath(); ctx.ellipse(Math.sin(t * 5 + i) * 2, -128, 9, 18 * f, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#FFF2C0'; ctx.beginPath(); ctx.ellipse(0, -124, 4, 9 * f, 0, 0, TAU); ctx.fill(); ctx.restore(); }
function c7_lamp(ctx, x, y, t, i, p) { if (p <= 0) return; const f = 0.7 + 0.3 * Math.sin(t * 8 + i * 2.1); const g = ctx.createRadialGradient(x, y, 2, x, y, 60); g.addColorStop(0, `rgba(255,224,150,${0.8 * f * p})`); g.addColorStop(1, 'rgba(255,224,150,0)'); ctx.fillStyle = g; ctx.fillRect(x - 60, y - 60, 120, 120); ctx.fillStyle = `rgba(255,242,192,${p})`; ctx.beginPath(); ctx.ellipse(x, y, 5, 9 * f, 0, 0, TAU); ctx.fill(); }
// the plate's characters: centre x of char i in 'A III 118' for plateBig at (x, y, s)
function c7_charX(ctx, X, s, i) { const cw = tw(ctx, 'A III 118', 128, F.mono) / 9; return X + (i - 4) * cw * s; }
function c7_charW(ctx, s) { return tw(ctx, 'A III 118', 128, F.mono) / 9 * s; }
function c7_rat(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 5); ctx.fillStyle = '#6a625a'; ctx.beginPath(); ctx.ellipse(0, 0, 70, 38, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(60, -10); ctx.lineTo(118, 6); ctx.lineTo(60, 22); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#c9a0a0'; ctx.beginPath(); ctx.arc(50, -34, 16, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(86, -2, 5, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(118, 6, 5, 0, TAU); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-68, 0); ctx.quadraticCurveTo(-130, -10 + Math.sin(t * 6) * 20, -150, 30); ctx.stroke(); ctx.restore(); }
// a quick icon card for the trench-life list
function c7_icon(ctx, k, t) { inkStyle(ctx, 6);
  if (k === 'mud' || k === 'more') { const sc2 = k === 'more' ? 1.3 : 1; ctx.fillStyle = '#5E4A34'; ctx.beginPath(); ctx.ellipse(0, 40, 130 * sc2, 46 * sc2, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#7a6046'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-50 + i * 50, 30 - Math.abs(Math.sin(t * 3 + i)) * 20, 12, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.fillStyle = C.ink; rr(ctx, 30, -80, 60, 110, 10); ctx.fill(); }
  else if (k === 'rain') { ctx.fillStyle = '#8a8c88'; ctx.beginPath(); ctx.ellipse(0, -50, 110, 44, 0, 0, TAU); ctx.ellipse(-60, -30, 60, 36, 0, 0, TAU); ctx.ellipse(60, -30, 60, 36, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#4E6D8B'; ctx.lineWidth = 6; for (let i = 0; i < 7; i++) { const x = -90 + i * 30, y = 10 + ((t * 300 + i * 40) % 100); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 22); ctx.stroke(); } }
  else if (k === 'rats') c7_rat(ctx, -10, 20, 1.0, t);
  else if (k === 'lice') { ctx.fillStyle = '#E9D6B0'; rr(ctx, -110, -70, 220, 160, 12); ctx.fill(); ctx.stroke(); for (let i = 0; i < 8; i++) { const x = -80 + (i * 47) % 160 + Math.sin(t * 9 + i) * 6, y = -40 + (i * 31) % 110 + Math.cos(t * 8 + i) * 6; ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(x, y, 7, 5, 0, 0, TAU); ctx.fill(); } }
  else if (k === 'tea') { ctx.fillStyle = C.white; ctx.beginPath(); ctx.moveTo(-80, -40); ctx.lineTo(80, -40); ctx.quadraticCurveTo(76, 70, 0, 74); ctx.quadraticCurveTo(-76, 70, -80, -40); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(92, 6, 26, -1.2, 1.4); ctx.stroke(); ctx.fillStyle = '#9A6B3E'; ctx.beginPath(); ctx.ellipse(0, -36, 76, 12, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#4E6D8B'; ctx.lineWidth = 6; ctx.beginPath(); for (let a = 0; a < 6; a++) { ctx.moveTo(0, -110); ctx.lineTo(Math.cos(a) * 34, -110 + Math.sin(a) * 34); } ctx.stroke(); }
  else if (k === 'bis') { ctx.fillStyle = '#D9B77A'; rr(ctx, -100, -70, 200, 140, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9a7a46'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(-60 + (i % 3) * 60, -36 + Math.floor(i / 3) * 36, 6, 0, TAU); ctx.fill(); } ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(40, -70); ctx.lineTo(10, -10); ctx.lineTo(50, 30); ctx.stroke(); }
}
// a case-file thumbnail (for the WATCH NEXT frame)
function c7_thumb(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 0.8) * 0.01); inkStyle(ctx, 8); ctx.fillStyle = C.navy; rr(ctx, -400, -225, 800, 450, 12); ctx.fill(); ctx.stroke(); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = dotPat('#3d4e68', 20, 0.34, 0.79); ctx.fillRect(-400, -225, 800, 450); ctx.restore();
  ctx.fillStyle = '#D9BF86'; ctx.beginPath(); ctx.moveTo(-330, -150); ctx.lineTo(-330, 190); ctx.lineTo(330, 190); ctx.lineTo(330, -150); ctx.lineTo(-40, -150); ctx.lineTo(-70, -185); ctx.lineTo(-300, -185); ctx.closePath(); ctx.fill(); ctx.stroke();
  txt(ctx, 'CASE FILE 1939', -300, -120, 24, { f: F.mono, al: 'left', c: C.ink }); txt(ctx, 'WW2', -10, 0, 190, { f: F.slab, c: C.ink, sh: C.over }); txt(ctx, 'ZORBLY EXPLAINS · PART 1', 0, 130, 34, { f: F.mono, c: C.ox });
  ctx.fillStyle = 'rgba(179,54,42,0.92)'; ctx.beginPath(); ctx.arc(250, 110, 56, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.white; ctx.beginPath(); ctx.moveTo(232, 82); ctx.lineTo(280, 110); ctx.lineTo(232, 138); ctx.closePath(); ctx.fill(); ctx.restore(); }

chapterOpen('Chapter 7', ['Over by Christmas'], 'December 1914 – 1918');

// ===== the Western Front =====
{ const L = 'Welcome to the Western Front.', a = at(L, 'western');
  sc(L, (ctx, t, lt) => {
    c7_field(ctx, t, { flash: true, people: () => { for (let i = 0; i < 2; i++) PW(ctx, 'bsol', 120 + i * 140, 970, 1.15, { dir: 1, mouth: 'flat', seed: i }, t + i); for (let i = 0; i < 2; i++) PW(ctx, 'gsol', 1660 + i * 140, 970, 1.15, { dir: -1, mouth: 'flat', seed: i }, t + i); } });
    big(ctx, 'THE WESTERN FRONT', VW / 2, 220, 130, pop(t, a - 0.1), { c: C.paper });
    tag(ctx, 'WELCOME', VW / 2, 90, { px: 40, col: C.ox });
  }, { punch: 1.6 });
  fx('impact', a, { gain: 0.4 }); }

{ const L = 'Two lines of trenches', a = at(L, 'trenches'), b = at(L, 'facing'), c = at(L, 'tornup');
  sc(L, (ctx, t, lt) => {
    c7_field(ctx, t, { people: () => { for (let i = 0; i < 2; i++) PW(ctx, 'bsol', 120 + i * 140, 970, 1.15, { dir: 1, mouth: 'flat', look: 1, seed: i }, t + i); for (let i = 0; i < 2; i++) PW(ctx, 'gsol', 1660 + i * 140, 970, 1.15, { dir: -1, mouth: 'flat', look: -1, seed: i }, t + i); } });
    if (t > a - 0.2) { tag(ctx, 'TRENCH', 200, 1010, { px: 44, col: C.khaki }); tag(ctx, 'TRENCH', 1720, 1010, { px: 44, col: C.slate }); }
    if (t > b - 0.1) { arrow(ctx, 560, 380, 860, 380, win(t, b, b + 0.4), C.ink, 18); arrow(ctx, 1360, 380, 1060, 380, win(t, b, b + 0.4), C.ink, 18); txt(ctx, 'FACING EACH OTHER', 960, 300, 54, { f: F.slab, c: C.ink, a: win(t, b, b + 0.3) }); }
    if (t > c - 0.1) txt(ctx, 'TORN-UP GROUND', 960, 760, 50, { f: F.mono, c: C.paper, st: C.ink, sw: 8, a: win(t, c, c + 0.3) });
  });
  fx('thud', a, { gain: 0.3, f: 60 }); fx('swish', b, { gain: 0.3 }); }

{ const L = 'The soldiers called it no man', a = at(L, 'no');
  sc(L, (ctx, t, lt) => {
    c7_field(ctx, t, { people: () => { PW(ctx, 'bsol', 220, 900, 1.15, { dir: 1, mouth: 'flat', look: 1 }, t); PW(ctx, 'gsol', 1700, 900, 1.15, { dir: -1, mouth: 'flat', look: -1 }, t); } });
    const u = eout(win(t, a - 0.1, a + 0.4)); ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 8; ctx.setLineDash([24, 14]); ctx.lineDashOffset = -t * 40; ctx.strokeRect(lerp(960, 470, u), 470, lerp(0, 980, u), 260); ctx.restore();
    big(ctx, 'NO MAN\'S LAND', VW / 2, 250, 140, pop(t, a - 0.1), { c: C.paper });
  }, { punch: 2.0 });
  fx('stamp', a, { gain: 0.4 }); }

{ const L = 'In some places it was hundreds', a = at(L, 'hundreds'), b = at(L, 'others'), c = at(L, 'hear');
  sc(L, (ctx, t, lt) => {
    const nar = eio(win(t, b - 0.1, b + 0.8)), Lx = lerp(380, 760, nar), Rx = lerp(1540, 1160, nar);
    c7_field(ctx, t, { L: Lx, R: Rx, people: () => { PW(ctx, 'bsol', Lx - 180, 900, 1.15, { dir: 1, mouth: 'flat', look: 1 }, t); PW(ctx, 'gsol', Rx + 180, 900, 1.15, { dir: -1, mouth: t > c ? 'open' : 'flat', talk: t > c, look: -1 }, t); } });
    if (nar < 0.5) c6r(ctx, Lx + 60, Rx - 60, 360, 'HUNDREDS OF METRES', win(t, a - 0.2, a + 0.4));
    if (t > c - 0.2) { ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let i = 0; i < 4; i++) { const ph = (t * 1.2 + i / 4) % 1; ctx.globalAlpha = 1 - ph; ctx.beginPath(); ctx.arc(Rx + 120, 560, 40 + ph * 260, Math.PI - 0.5, Math.PI + 0.5); ctx.stroke(); } ctx.restore(); bubble(ctx, 'blah blah...', 960, 300, Rx + 60, 520, pop(t, c - 0.1), { px: 54 }); txt(ctx, 'VOICES CARRY', 960, 150, 64, { f: F.slab, c: C.ink, a: win(t, c, c + 0.3) }); }
  });
  fx('roller', a, { gain: 0.3 }); fx('swish', b, { gain: 0.3 }); fx('pop', c, { gain: 0.3 }); }
// ruler between two x positions at y (screen space)
function c6r(ctx, x0, x1, y, label, p) { if (p <= 0) return; const u = eout(clamp(p)), L = (x1 - x0) * u; ctx.save(); inkStyle(ctx, 6); ctx.fillStyle = C.gold; rr(ctx, x0, y - 26, L, 52, 6); ctx.fill(); ctx.stroke(); ctx.lineWidth = 4; for (let x = 0; x <= L; x += 24) { ctx.beginPath(); ctx.moveTo(x0 + x, y - 26); ctx.lineTo(x0 + x, (x / 24) % 5 ? y - 12 : y + 2); ctx.stroke(); } ctx.restore(); if (u > 0.8) tag(ctx, label, (x0 + x1) / 2, y - 90, { px: 50, col: C.ink, fc: C.gold }); }

{ const L = 'Life in a trench was mostly waiting.', a = at(L, 'waiting');
  sc(L, (ctx, t, lt) => {
    trench(ctx, t, { top: 520, floor: 980 });
    PW(ctx, 'bsol', 700, 980, 1.25, { dir: 1, mouth: t > a ? 'o' : 'flat', eyes: t > a ? 'shut' : null, armL: 'low', armR: 'low' }, t);
    PW(ctx, 'bsol', 1100, 980, 1.25, { dir: -1, mouth: 'flat', brows: 'worry', armL: 'hip', armR: 'hip', seed: 3 }, t + 1);
    clock(ctx, 1560, 250, 110, 3, (lt * 40) % 60, { col: C.white });
    if (t > a - 0.1) big(ctx, 'WAITING...', 600, 230, 120, pop(t, a - 0.1), { c: C.paper });
  });
  fx('tock', at(L) + 0.5, { gain: 0.25 }); fx('tock', at(L) + 1.5, { gain: 0.25 }); }

{ const L = 'Mud. Rain. Rats.', W = [['mud', 0, 'MUD', 'mud'], ['rain', 0, 'RAIN', 'rain'], ['rats', 0, 'RATS', 'rats'], ['lice', 0, 'LICE', 'lice'], ['tea', 0, 'COLD TEA', 'tea'], ['biscuits', 0, 'BAD BISCUITS', 'bis'], ['mud', 1, 'MORE MUD', 'more']];
  sc(L, (ctx, t, lt) => {
    trench(ctx, t, { top: 900, floor: 1060, rain: true, wire: false });
    W.forEach(([w, n, lab, k], i) => { const tw0 = at(L, w, n), col = i % 4, row = Math.floor(i / 4), x = row ? 450 + col * 340 + 0 : 300 + col * 440, y = row ? 650 : 280; exhibit(ctx, row ? 450 + col * 510 : x, y, 380, 300, i + 1, pop(t, tw0 - 0.12), (c2, ww, hh) => { c2.fillStyle = '#E9E0C6'; c2.fillRect(-ww / 2, -hh / 2, ww, hh); c2.save(); c2.translate(0, -30); c2.scale(0.8, 0.8); c7_icon(c2, k, t); c2.restore(); }, { label: lab, lpx: 40, rot: ((i * 37) % 5 - 2) * 0.015 }); });
  });
  W.forEach(([w, n]) => fx('slap', at(L, w, n) - 0.1, { gain: 0.3, minor: true })); }

{ const L = 'And all the while, the shelling', a = at(L, 'shelling'), b = at(L, 'stopped');
  sc(L, (ctx, t, lt) => {
    c7_field(ctx, t, { flash: true, people: () => { for (let i = 0; i < 3; i++) PW(ctx, i === 1 ? 'fsol' : 'bsol', 90 + i * 110, 990, 1.05, { dir: 1, mouth: 'frown', brows: 'worry', seed: i, sweat: i === 2 }, t + i); for (let i = 0; i < 3; i++) PW(ctx, 'gsol', 1620 + i * 110, 990, 1.05, { dir: -1, mouth: 'frown', brows: 'worry', seed: i }, t + i); } });
    txt(ctx, 'DISTANT GUNS, DAY AND NIGHT', 960, 130, 56, { f: F.slab, c: C.ink, a: win(t, a - 0.1, a + 0.3) });
    if (t > b - 0.1) stamp(ctx, 'NEVER STOPPED', 960, 330, pop(t, b), { px: 80, col: C.red, rot: -0.05 });
  });
  for (let i = 0; i < 4; i++) fx('thud', at(L) + 0.6 + i * 0.8, { gain: 0.18, f: 40, minor: true }); fx('stamp', b, { gain: 0.35 }); }

{ const L = 'So, how was everyone doing', a = at(L, 'promise'), b = at(L, 'christmas');
  sc(L, (ctx, t, lt) => {
    trench(ctx, t, { top: 560, floor: 1000, rain: true });
    PW(ctx, 'bsol', 560, 1000, 1.6, { dir: 1, mouth: 'flat', brows: 'up', armL: 'shrug', armR: 'shrug' }, t);
    c7_cal(ctx, 1350, 520, 1.0, 'DECEMBER', '24', '1914', { rot: 0.04 });
    if (t > a - 0.1) bubble(ctx, '"HOME BY\nCHRISTMAS"?', 820, 230, 600, 440, pop(t, a - 0.1), { px: 56, f: F.slab });
    if (t > b) stamp(ctx, '?', 1560, 300, pop(t, b + 0.1), { px: 120, col: C.red });
  });
  fx('pop', a, { gain: 0.3 }); fx('slap', b + 0.1, { gain: 0.35 }); }

// ===== Christmas Eve =====
{ const L = 'Christmas Eve, 1914.', a = at(L, 'eve');
  sc(L, (ctx, t, lt) => {
    c7_field(ctx, t, { night: true, people: () => { PW(ctx, 'bsol', 220, 970, 1.15, { dir: 1, mouth: 'flat' }, t); PW(ctx, 'gsol', 1700, 970, 1.15, { dir: -1, mouth: 'flat' }, t); } });
    big(ctx, 'CHRISTMAS EVE', VW / 2, 260, 140, pop(t, at(L) + 0.1), { c: C.paper });
    txt(ctx, '1914', VW / 2, 410, 80, { f: F.slab, c: C.gold, a: win(t, at(L, '1914') - 0.1, at(L, '1914') + 0.2) });
    chip(ctx, '24 DECEMBER 1914', win(t, a, a + 0.3), { col: C.ox });
  });
  fx('bell', at(L) + 0.1, { gain: 0.3 }); }

{ const L = 'In parts of the line in Belgium', a = at(L, 'belgium'), b = at(L, 'british'), c = at(L, 'strange');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'front', { lon: 3.2, lat: 50.6, z: 150 }, () => ({ col: { ger14: C.slate, fra14: hexmix(C.blue, C.land, 0.35), bel: COL14.bel }, labels: ['bel', 'fra14'], cities: ['ypres', 'nieuport'], lines: [{ pts: [[2.75, 51.13], [2.88, 50.86], [2.95, 50.62], [2.8, 50.3], [2.75, 50.0], [2.75, 49.7], [3.0, 49.55], [3.35, 49.42], [3.8, 49.37], [4.05, 49.32], [4.6, 49.22], [5.38, 49.22], [5.5, 48.95], [6.1, 48.85], [7.0, 48.3], [7.15, 47.5]], col: C.ink, w: 9 }] }), (cam) => {
      const [x, y] = proj(cam, 2.92, 50.72); ctx.save(); ctx.globalAlpha = win(t, a - 0.1, a + 0.3) * (0.5 + 0.3 * Math.sin(t * 5)); dotsRadial(ctx, x, y, 160, C.gold, 18, 0.6); ctx.restore();
    });
    exhibit(ctx, 1500, 560, 440, 520, null, pop(t, b - 0.15), (c2, w, h) => { c2.fillStyle = '#2C3A50'; c2.fillRect(-w / 2, -h / 2, w, h); PW(c2, 'bsol', 0, 330, 1.05, { mouth: t > c ? 'o' : 'flat', eyes: t > c ? 'wide' : null, brows: 'up' }, t); }, { label: 'BRITISH', rot: 0.03, col: C.white });
    if (t > c - 0.1) big(ctx, '?!', 1500, 190, 120, pop(t, c - 0.1), { c: C.gold });
  });
  fx('pop', a, { gain: 0.3 }); fx('slap', b - 0.1, { gain: 0.35 }); fx('glitch', c, { gain: 0.25 }); }

{ const L = 'Little lights, appearing', a = at(L, 'lights'), b = at(L, 'german');
  sc(L, (ctx, t, lt) => {
    c7_field(ctx, t, { night: true, people: () => { PW(ctx, 'bsol', 230, 870, 1.15, { dir: 1, mouth: 'o', eyes: 'wide', look: 1 }, t); PW(ctx, 'bsol', 110, 890, 1.15, { dir: 1, mouth: 'flat', brows: 'up', look: 1, seed: 2 }, t + 1); } });
    for (let i = 0; i < 9; i++) c7_lamp(ctx, 1200 + i * 80, 530 + Math.sin(i) * 8, t, i, win(t, a - 0.2 + i * 0.25, a + i * 0.25));
    if (t > b - 0.1) { tag(ctx, 'GERMAN TRENCHES', 1560, 730, { px: 40, col: C.slate }); }
    txt(ctx, 'LITTLE LIGHTS...', 700, 200, 80, { f: F.slab, c: C.gold, a: win(t, a, a + 0.4) });
  });
  for (let i = 0; i < 5; i++) fx('sparkle', at(L, 'lights') + i * 0.5, { gain: 0.15, minor: true }); }

{ const L = 'Christmas trees, with candles', a = at(L, 'trees'), b = at(L, 'candles');
  sc(L, (ctx, t, lt) => {
    c7_field(ctx, t, { night: true, L: 300, R: 1100, people: () => { PW(ctx, 'gsol', 1380, 900, 1.2, { dir: -1, mouth: 'smile', eyes: 'happy', seed: 1 }, t); PW(ctx, 'gsol', 1620, 900, 1.2, { dir: -1, mouth: 'smile', seed: 2 }, t + 1); } });
    for (let i = 0; i < 3; i++) { const p = eback(win(t, at(L) - 0.1 + i * 0.25, at(L) + 0.2 + i * 0.25)); if (p > 0) { ctx.save(); ctx.translate(1180 + i * 280, 585); ctx.scale(p, p); xtree(ctx, 0, 0, 1.05, t + i); ctx.restore(); } }
    big(ctx, 'CHRISTMAS TREES', 620, 220, 110, pop(t, a - 0.1), { c: C.paper });
    if (t > b - 0.1) txt(ctx, '...WITH CANDLES', 620, 360, 70, { f: F.slab, c: C.gold, a: win(t, b - 0.1, b + 0.3) });
  }, { punch: 1.0 });
  fx('sparkle', at(L), { gain: 0.35 }); fx('bell', b, { gain: 0.2 }); }

{ const L = 'Then they heard singing.', a = at(L, 'singing'), b = at(L, 'stille'), c = at(L, 'silent');
  sc(L, (ctx, t, lt) => {
    c7_field(ctx, t, { night: true, people: () => { PW(ctx, 'bsol', 230, 870, 1.15, { dir: 1, mouth: 'o', brows: 'up', look: 1 }, t); PW(ctx, 'gsol', 1690, 870, 1.15, { dir: -1, mouth: 'open', eyes: 'shut', talk: true }, t); PW(ctx, 'gsol', 1820, 890, 1.15, { dir: -1, mouth: 'open', eyes: 'shut', talk: true, seed: 3 }, t + 0.5); } });
    xtree(ctx, 1500, 585, 0.95, t);
    c7_notes(ctx, t, 1500, 420, 440, win(t, a - 0.3, a + 0.3), C.gold);
    if (t > b - 0.1) big(ctx, '"STILLE NACHT"', 960, 190, 110, pop(t, b - 0.1), { c: C.gold });
    if (t > c - 0.1) txt(ctx, 'SILENT NIGHT', 960, 310, 60, { f: F.slab, c: C.paper, a: win(t, c - 0.1, c + 0.3) });
  });
  fx('bell', a, { gain: 0.25 }); fx('sparkle', b, { gain: 0.25 }); }

{ const L = 'The British sang back.', a = at(L, 'sang');
  sc(L, (ctx, t, lt) => {
    c7_field(ctx, t, { night: true, people: () => { for (let i = 0; i < 3; i++) PW(ctx, 'bsol', 80 + i * 110, 870 + (i % 2) * 20, 1.15, { dir: 1, mouth: 'open', eyes: 'shut', talk: t > a, seed: i }, t + i * 0.4); PW(ctx, 'gsol', 1700, 870, 1.15, { dir: -1, mouth: 'smile', eyes: 'happy' }, t); } });
    xtree(ctx, 1500, 585, 0.95, t);
    c7_notes(ctx, t, 1500, 500, 420, 0.5, C.gold);
    c7_notes(ctx, t + 1.7, 380, 1400, 360, win(t, a - 0.2, a + 0.4), C.white);
    big(ctx, 'THE BRITISH SANG BACK', VW / 2, 170, 100, pop(t, a - 0.1), { c: C.paper });
  });
  fx('bell', a, { gain: 0.25 }); }

{ const L = 'Then somebody did the craziest', a = at(L, 'craziest'), b = at(L, 'climbed');
  sc(L, (ctx, t, lt) => {
    c7_field(ctx, t, { night: true, people: () => {
      PW(ctx, 'bsol', 200, 870, 1.15, { dir: 1, mouth: 'o', eyes: 'wide', look: 1 }, t);
      const u = eout(win(t, b - 0.2, b + 0.8)); PW(ctx, 'gsol', lerp(1700, 1420, u), lerp(930, 640, u), 1.15, { dir: -1, mouth: 'flat', brows: 'worry', armL: u > 0.6 ? 'up' : 'fwd', armR: u > 0.6 ? 'up' : 'fwd' }, t); } });
    xtree(ctx, 1640, 585, 0.9, t);
    if (t > a - 0.1) big(ctx, 'THE CRAZIEST THING', 760, 200, 100, pop(t, a - 0.1), { c: C.paper });
    if (t > b) stamp(ctx, 'HE CLIMBED OUT', 760, 340, pop(t, b + 0.2), { px: 64, col: C.red, rot: -0.06 });
  });
  fx('swish', b, { gain: 0.35 }); fx('stamp', b + 0.25, { gain: 0.35 }); }

{ const L = 'And nobody shot him.', a = at(L, 'nobody');
  sc(L, (ctx, t, lt) => {
    c7_field(ctx, t, { night: true, people: () => { PW(ctx, 'bsol', 200, 870, 1.15, { dir: 1, mouth: 'o', eyes: 'wide', look: 1 }, t); PW(ctx, 'bsol', 320, 880, 1.15, { dir: 1, mouth: 'smile', look: 1, seed: 2 }, t + 1); } });
    PW(ctx, 'gsol', 1300 - lt * 30, 650, 1.2, { dir: -1, mouth: 'smile', armR: 'wave', waveR: true, armL: 'hip' }, t);
    xtree(ctx, 1640, 585, 0.9, t);
    big(ctx, 'NOBODY SHOT.', 760, 200, 110, pop(t, a), { c: C.gold });
    txt(ctx, '...SILENCE...', 760, 330, 50, { f: F.mono, c: C.paper, a: win(lt, 0.5, 0.9) });
  });
  fx('tick', at(L, 'shot'), { gain: 0.2 }); }

// ===== Christmas Day =====
{ const L = 'On Christmas Day', a = at(L, 'day'), b = at(L, 'met');
  sc(L, (ctx, t, lt) => {
    c7_field(ctx, t, { frost: true, wire: false });
    const u = eio(win(t, at(L) + 0.2, b + 0.3));
    for (let i = 0; i < 4; i++) PW(ctx, i % 2 ? 'fsol' : 'bsol', lerp(120 - i * 110, 820 - i * 120, u), 760 + (i % 2) * 40, 1.15, { dir: 1, walk: u < 1, mouth: 'smile', seed: i, noShadow: false }, t + i * 0.3);
    for (let i = 0; i < 4; i++) PW(ctx, 'gsol', lerp(1800 + i * 110, 1100 + i * 120, u), 760 + (i % 2) * 40, 1.15, { dir: -1, walk: u < 1, mouth: 'smile', seed: i + 4 }, t + i * 0.3);
    chip(ctx, '25 DECEMBER 1914', win(t, a - 0.2, a + 0.1), { col: C.ox });
    if (t > b - 0.1) big(ctx, 'MEETING IN NO MAN\'S LAND', VW / 2, 230, 90, pop(t, b - 0.1), { c: C.paper });
  });
  fx('bell', a, { gain: 0.3 }); }

{ const L = 'They shook hands.', a = at(L, 'hands'), W = [['cigarettes', 'CIGARETTES'], ['chocolate', 'CHOCOLATE'], ['buttons', 'BUTTONS'], ['caps', 'CAPS']].map(([w, l]) => [at(L, w), l]), cp = at(L, 'caps');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2DCCB', C.gold, { r: 1000 });
    const swap = t > cp - 0.05;
    PW(ctx, 'bsol', 740, 1080, 2.1, { dir: 1, mouth: 'grin', armR: 'fwd', hat: swap ? 'pickel' : 'cap', hatCol: swap ? '#4a4d45' : '#8a774b' }, t);
    PW(ctx, 'gsol', 1180, 1080, 2.1, { dir: -1, mouth: 'grin', armR: 'fwd', hat: swap ? 'cap' : 'pickel', hatCol: swap ? '#8a774b' : '#4a4d45' }, t + 1);
    if (t > a - 0.1) { ctx.save(); const sh = Math.sin(t * 14) * 10; ctx.fillStyle = C.skin; inkStyle(ctx, 6); ctx.beginPath(); ctx.ellipse(960, 700 + sh, 46, 34, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
    W.forEach(([w, l], i) => { if (t > w - 0.15) tag(ctx, l, 300 + i * 440, 150 + (i % 2) * 70, { px: 42, col: [C.ox, '#6b4a2f', C.navy, C.slate][i] }); });
    if (swap) stamp(ctx, 'SWAPPED!', 1620, 640, pop(t, cp), { px: 80, col: C.red, rot: 0.08 });
  });
  fx('slap', a, { gain: 0.4 }); W.forEach(([w]) => fx('pop', w, { gain: 0.3, minor: true })); fx('stamp', cp, { gain: 0.4 }); }

{ const L = 'And in a few places, letters home say', a = at(L, 'letters'), b = at(L, 'kickabout'), c = at(L, 'football');
  sc([L, 'letters'], (ctx, t, lt) => {
    c7_field(ctx, t, { frost: true, wire: false });
    // ball bounces between a British and a German soldier
    const per = 1.6, ph = ((t - b) / per) % 2, go = ph < 1, u = go ? ph : ph - 1, bx = go ? lerp(640, 1280, u) : lerp(1280, 640, u), by = 840 - Math.sin(u * Math.PI) * 260;
    PW(ctx, 'bsol', 520, 880, 1.4, { dir: 1, mouth: 'grin', armL: 'up', armR: t > b && !go && u > 0.8 ? 'cheer' : 'hip', walk: t > b && !go && u > 0.7 }, t);
    PW(ctx, 'gsol', 1400, 880, 1.4, { dir: -1, mouth: 'grin', armL: 'up', armR: t > b && go && u > 0.8 ? 'cheer' : 'hip', walk: t > b && go && u > 0.7 }, t + 1);
    football(ctx, t > b ? bx : 960, t > b ? by : 850, 40, t * 6);
    for (const [x0, y0] of [[300, 660], [1640, 660]]) { inkStyle(ctx, 6); ctx.fillStyle = '#6b4a2f'; ctx.fillRect(x0 - 6, y0 - 100, 12, 110); ctx.strokeRect(x0 - 6, y0 - 100, 12, 110); }
    doc14(ctx, 1560, 330, ['LETTER', 'HOME'], pop(t, a - 0.2), { s: 0.55, rot: 0.08 });
    if (t > b - 0.1) big(ctx, 'A KICK-ABOUT', 620, 220, 110, pop(t, b - 0.1), { c: C.paper });
  });
  fx('paper', a, { gain: 0.35 }); for (let i = 0; i < 2; i++) fx('jump', at(L, 'kickabout') + i * 1.6, { gain: 0.25 }); }

{ const L = 'Historians think tens of thousands', a = at(L, 'tens'), b = at(L, 'hundred');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.ox, { r: 1100 });
    crowd(ctx, 1000, 22, t, { seed: 9, cheer: t > b });
    const n = t < b ? 10000 + 20000 * eio(win(t, a - 0.1, a + 0.9)) : 30000 + 70000 * eio(win(t, b - 0.2, b + 0.8));
    big(ctx, (t > b ? 'UP TO ' : '') + (Math.round(n / 1000) * 1000).toLocaleString('en-GB'), VW / 2, 340, 170, 1, { nopop: true, c: C.gold });
    txt(ctx, 'MEN TOOK PART', VW / 2, 500, 60, { f: F.slab, c: C.ink, a: win(t, a + 0.4, a + 0.8) });
    txt(ctx, 'HISTORIANS\' ESTIMATE', VW / 2, 120, 44, { f: F.mono, c: C.ink, a: win(lt, 0.1, 0.4) });
  });
  fx('count', a, { gain: 0.3, dur: 0.9, minor: true }); fx('count', b - 0.2, { gain: 0.3, dur: 1.0, minor: true }); fx('ding', b + 0.8, { gain: 0.3 }); }

{ const L = 'The generals were not amused.', a = at(L, 'amused');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9A985', '#6f5a44', { fy: 880, panel: '#8a7656' });
    PW(ctx, 'c7_bgen', 620, 1070, 1.85, { dir: 1, mouth: 'frown', brows: 'angry', armL: 'hip', armR: 'hip' }, t);
    PW(ctx, 'c7_ggen', 1300, 1070, 1.85, { dir: -1, mouth: 'frown', brows: 'angry', armL: 'hip', armR: 'hip' }, t + 1);
    tag(ctx, 'THE GENERALS', 960, 130, { px: 50, col: C.ink });
    if (t > a - 0.1) stamp(ctx, 'NOT AMUSED', 960, 280, pop(t, a), { px: 90, col: C.red, rot: -0.06 });
  });
  fx('stamp', a, { gain: 0.45 }); }

{ const L = 'It was never allowed', a = at(L, 'never'), b = at(L, 'again');
  sc(L, (ctx, t, lt) => {
    wood(ctx);
    doc14(ctx, 820, 540, ['ORDER:', 'NO TRUCES'], pop(t, at(L) - 0.05), { s: 1.3, rot: -0.04, seal: C.red, sign: true });
    if (t > b - 0.3) stamp(ctx, 'NEVER AGAIN', 1420, 780, pop(t, b - 0.2), { px: 84, col: C.red, rot: -0.12 });
    txt(ctx, 'ON THIS SCALE', 1400, 250, 56, { f: F.slab, c: C.paper, a: win(t, a, a + 0.4) });
  });
  fx('paper', at(L), { gain: 0.35 }); fx('stamp', b - 0.15, { gain: 0.55 }); }

// ===== more than four years =====
{ const L = 'And it would not be over by Christmas.', c1 = at(L, 'christmas', 0), c2 = at(L, 'christmas', 1), n3 = at(L, 'three');
  const flips = [c1 + 0.2, c2 - 0.1, n3 - 0.5, n3 - 0.1];
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#BFC3B4', C.navy);
    const yrs = ['1914', '1915', '1916', '1917', '1917'];
    const k = flips.filter((f) => t > f + 0.4).length;
    c7_cal(ctx, 960, 560, 1.3, 'DECEMBER', '25', yrs[Math.min(4, k + 1)], {});
    flips.forEach((f, i) => { if (i >= k && t > f) c7_flip(ctx, 960, 560, 1.3, win(t, f, f + 0.4), 'DECEMBER', '25', yrs[i], {}); });
    if (k === 0 && t < flips[0]) c7_cal(ctx, 960, 560, 1.3, 'DECEMBER', '25', '1914', {});
    big(ctx, 'NOT OVER BY CHRISTMAS', VW / 2, 120, 100, pop(t, at(L, 'not') - 0.1), { c: C.paper });
    if (t > n3 + 0.2) txt(ctx, 'OR THE NEXT THREE', 1560, 900, 50, { f: F.slab, c: C.ink, a: win(t, n3 + 0.2, n3 + 0.5) });
  });
  flips.forEach((f) => fx('paper', f, { gain: 0.3, minor: true })); }

{ const L = 'The war would last more than four years.', a = at(L, 'four');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.ox);
    const yr = Math.round(lerp(1914, 1918, eio(win(t, at(L) + 0.1, a + 0.2))));
    big(ctx, String(yr), VW / 2, 430, 300, 1, { nopop: true, c: C.paper });
    for (let y = 1914; y <= 1918; y++) { const i = y - 1914, on = yr >= y; ctx.fillStyle = on ? C.red : 'rgba(36,31,28,0.2)'; inkStyle(ctx, 5); rr(ctx, 460 + i * 210, 640, 180, 60, 8); ctx.fill(); if (on) ctx.stroke(); txt(ctx, String(y), 550 + i * 210, 672, 40, { f: F.mono, c: on ? C.white : C.ink }); }
    if (t > a - 0.1) stamp(ctx, 'MORE THAN 4 YEARS', VW / 2, 870, pop(t, a), { px: 80, col: C.red, rot: -0.04 });
  });
  fx('count', at(L) + 0.1, { gain: 0.3, dur: 1.4, minor: true }); fx('stamp', a, { gain: 0.45 }); }

{ const L = 'It would pull in countries', L2 = 'from the Ottoman Empire', a = at(L, 'countries'), o = at(L2, 'ottoman'), j = at(L2, 'japan'), c = at(L2, 'canada'), i = at(L2, 'india'), u = at(L2, 'states');
  const seq = [['ger14', C.slate], ['ah', C.must], ['fra14', C.blue], ['rus', C.green], ['gbr', C.khaki], ['eire', C.khaki], ['nire', C.khaki], ['bel', COL14.bel], ['ser', C.ox], ['ita', C.blue], ['bul14', C.must], ['rom14', C.blue], ['prt', C.blue], ['gre14', C.blue]];
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'euw14', { lon: 18, lat: 46, z: 26 }, () => ({ col: Object.assign(Object.fromEntries(Object.keys(COL14).map((k) => [k, hexmix(COL14[k], C.land, 0.7)])), { ger14: C.slate, ah: C.must, fra14: C.blue, rus: C.green, gbr: C.khaki, eire: C.khaki, nire: C.khaki }), over: seq.slice(7).map(([k, cl], n) => ({ k, col: cl, p: win(t, a + n * 0.2, a + n * 0.2 + 0.5), from: [15, 46], r: 18 })), labels: ['ger14', 'ah', 'fra14', 'rus'] }));
    big(ctx, 'EVERY CONTINENT', VW / 2, 130, 100, pop(t, at(L, 'continent') - 0.1), { c: C.paper });
  });
  sc(L2, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 18, lat: 46, z: 26 }, { lon: 22, lat: 44, z: 24 }, () => ({ col: Object.assign(Object.fromEntries(Object.keys(COL14).map((k) => [k, hexmix(COL14[k], C.land, 0.7)])), Object.fromEntries(seq), { tur: t > o - 0.1 ? C.must : hexmix(COL14.tur, C.land, 0.7) }), labels: t > o - 0.1 ? ['tur', 'ger14', 'fra14', 'rus'] : ['ger14', 'fra14', 'rus'] }));
    chip(ctx, 'OTTOMAN EMPIRE', win(t, o - 0.1, o + 0.2), { col: C.must, x: 1240, y: 900, fc: C.ink });
    chip(ctx, 'JAPAN', win(t, j - 0.1, j + 0.2), { col: C.red, x: 1500, y: 300 });
    chip(ctx, 'CANADA', win(t, c - 0.1, c + 0.2), { col: C.khaki, x: 60, y: 200 });
    chip(ctx, 'INDIA', win(t, i - 0.1, i + 0.2), { col: C.khaki, x: 1520, y: 560 });
    chip(ctx, 'USA', win(t, u - 0.4, u - 0.1), { col: C.navy, x: 60, y: 420 });
  });
  for (const w of [o, j, c, i, u - 0.3]) fx('pop', w, { gain: 0.3 }); }

sc('Around nine million soldiers', (ctx, t, lt) => {
  const L = 'Around nine million soldiers', a = at(L) - 0.12;
  sombre(ctx, lt, [{ s: 'Around 9 million soldiers died,', px: 76, at: at(L, 'nine') - a - 0.2 }, { s: 'and millions of civilians.', px: 64, at: at(L, 'millions') - a - 0.2, c: '#C9C3B4' }], { y: 330, draw: () => { for (let i = 0; i < 7; i++) c7_candle(ctx, 420 + i * 180, 900 + (i % 2) * 20, 0.9, t, i); } });
}, { quiet: true, nopush: true });

{ const L = 'Four empires would collapse.', W = [['germany', 'GERMANY', C.slate], ['austriahungary', 'AUSTRIA-HUNGARY', C.must], ['russia', 'RUSSIA', C.green], ['ottomans', 'OTTOMANS', '#9C8466']];
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#2C3A50', '#4E6D8B', { a: 0.8 }); ctx.fillStyle = '#1F232B'; ctx.fillRect(0, 900, VW, 180);
    W.forEach(([w, lab, col], i) => { const tw0 = at(L, w), x = 330 + i * 420, f = eio(win(t, tw0 - 0.1, tw0 + 0.6)), y = lerp(380, 845, f) + (f >= 1 ? 0 : 0);
      ctx.save(); ctx.fillStyle = col; inkStyle(ctx, 6); rr(ctx, x - 150, 480, 300, 30, 6); ctx.fill(); ctx.stroke(); ctx.restore();
      c7_crown(ctx, x + f * 60, y, 1.25, C.gold, f * 0.45);
      txt(ctx, lab, x, 560, lab.length > 10 ? 38 : 48, { f: F.slab, c: C.paper });
    });
    big(ctx, 'FOUR EMPIRES COLLAPSE', VW / 2, 150, 100, pop(t, at(L, 'collapse') - 0.1), { c: C.gold });
  });
  W.forEach(([w]) => fx('thud', at(L, w) + 0.5, { gain: 0.35, f: 50 })); }

{ const L = 'And the peace that ended it', a = at(L, 'peace'), b = at(L, 'start'), c = at(L, 'twenty');
  sc(L, (ctx, t, lt) => {
    wood(ctx);
    doc14(ctx, 760, 560, ['PEACE', 'TREATY', '1919'], pop(t, at(L) - 0.05), { s: 1.35, rot: -0.03, seal: C.red, sign: true });
    const u = eout(win(t, b - 0.2, b + 0.8)); if (u > 0) { ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 9; ctx.lineJoin = 'miter'; const pts = [[800, 210], [760, 320], [820, 420], [740, 540], [800, 650], [730, 780], [780, 900]]; ctx.beginPath(); pts.forEach((q, i) => { if (i / (pts.length - 1) <= u) i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); }
    if (t > c - 0.2) { arrow(ctx, 1080, 620, 1440, 620, win(t, c - 0.2, c + 0.3), C.red, 30); txt(ctx, 'THE NEXT WAR', 1560, 440, 56, { f: F.slab, c: C.paper, a: win(t, c, c + 0.3) }); txt(ctx, '20 YEARS LATER', 1560, 520, 46, { f: F.mono, c: C.gold, a: win(t, c + 0.2, c + 0.5) }); }
  });
  fx('paper', a, { gain: 0.35 }); fx('glitch', b, { gain: 0.3 }); }

// ===== was it the wrong turn? =====
{ const L = 'So, did one wrong turn really', a = at(L, 'wrong');
  sc(L, (ctx, t, lt) => {
    street14(ctx, t, { shopX: 1500, fy: 900 });
    car14(ctx, 820, 1010, 1.4, { dir: 1, flags: true });
    inkStyle(ctx, 12); ctx.strokeStyle = C.red; ctx.setLineDash([26, 18]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.moveTo(300, 640); ctx.quadraticCurveTo(980, 620, 1060, 380); ctx.stroke(); ctx.setLineDash([]);
    if (t > a - 0.1) big(ctx, 'ONE WRONG TURN?', 960, 170, 120, pop(t, a - 0.1), { c: C.paper });
    txt(ctx, '= ALL OF THAT?', 1460, 360, 60, { f: F.slab, c: C.gold, st: C.ink, sw: 10, a: win(t, at(L, 'all') - 0.1, at(L, 'all') + 0.2) });
  });
  fx('whoosh', a, { gain: 0.3 }); }

sc('Not on its own.', (ctx, t, lt) => {
  street14(ctx, t, { shopX: 1500, fy: 900 }); ctx.fillStyle = 'rgba(30,34,40,0.45)'; ctx.fillRect(0, 0, VW, VH);
  car14(ctx, 820, 1010, 1.4, { dir: 1, flags: true });
  stamp(ctx, 'NOT ON ITS OWN', 960, 400, pop(t, at('Not on its own.') + 0.05), { px: 110, col: C.red, rot: -0.08, fill: 'rgba(250,243,225,0.9)' });
}, { punch: 0.5 });
fx('stamp', at('Not on its own.') + 0.05, { gain: 0.55 });

{ const L = 'The alliances, the arms race', W = [['alliances', 'ALLIANCES', 330, 330], ['race', 'ARMS RACE', 1590, 330], ['empires', 'EMPIRES', 330, 700], ['fears', 'FEARS', 1590, 700]], k = at(L, 'keg');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#2C3A50', '#4E6D8B', { a: 0.85 });
    keg(ctx, 960, 980, 1.55, -1, 'EUROPE');
    W.forEach(([w, lab, x, y], i) => { const p = pop(t, at(L, w) - 0.1); if (p <= 0) return; tag(ctx, lab, x, y, { px: 60, col: [C.slate, C.navy, C.ox, C.must][i] }); ctx.save(); ctx.globalAlpha = clamp(p); ctx.strokeStyle = C.paper; ctx.lineWidth = 5; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(x < 960 ? x + 180 : x - 180, y + 20); ctx.lineTo(960 + (x < 960 ? -200 : 200), 700); ctx.stroke(); ctx.restore(); });
    if (t > k - 0.1) big(ctx, 'THE POWDER KEG', VW / 2, 120, 110, pop(t, k - 0.1), { c: C.gold });
  });
  W.forEach(([w]) => fx('slap', at(L, w) - 0.1, { gain: 0.35, minor: true })); fx('impact', k, { gain: 0.4 }); }

function c7_match(ctx, x, y, t, lit, label) { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.6); inkStyle(ctx, 6); ctx.fillStyle = '#C9A57A'; rr(ctx, -12, 0, 24, 300, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ox; ctx.beginPath(); ctx.ellipse(0, -8, 22, 30, 0, 0, TAU); ctx.fill(); ctx.stroke(); if (lit) { ctx.fillStyle = C.gold; ctx.beginPath(); ctx.ellipse(0, -52, 28 + Math.sin(t * 30) * 4, 58, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#FFF2C0'; ctx.beginPath(); ctx.ellipse(0, -40, 12, 28, 0, 0, TAU); ctx.fill(); } ctx.restore(); if (label) tag(ctx, label, x + 120, y + 210, { px: 46, col: C.red }); }
{ const L = 'The wrong turn was just the match.', a = at(L, 'match');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#1F232B', C.ox, { a: 0.8 });
    keg(ctx, 760, 980, 1.5, t > a ? 0.05 : -1, 'EUROPE');
    c7_match(ctx, lerp(1700, 1320, eout(win(lt, 0, 0.8))), 330, t, t > a - 0.1, 'WRONG TURN');
    if (t > a - 0.1) big(ctx, 'JUST THE MATCH', 760, 150, 110, pop(t, a - 0.1), { c: C.paper });
  });
  fx('sparkle', a, { gain: 0.4 }); }

sc('But it was a very strange match.', (ctx, t, lt) => {
  const L = 'But it was a very strange match.', a = at(L, 'strange');
  printBg(ctx, '#15181e', '#3d4e68', { a: 0.9 });
  const g = ctx.createRadialGradient(960, 540, 60, 960, 540, 700); g.addColorStop(0, 'rgba(255,240,200,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
  c7_match(ctx, 960, 420, t, true, '');
  if (t > a - 0.1) big(ctx, 'A VERY STRANGE MATCH', VW / 2, 170, 100, pop(t, a - 0.1), { c: C.gold });
  for (let i = 0; i < 3; i++) { const q = Math.sin(t * 2 + i * 2) * 10; txt(ctx, '?', 420 + i * 540, 860 + q, 130, { f: F.slab, c: C.paper, a: win(t, a + i * 0.15, a + i * 0.15 + 0.3) * 0.8 }); }
});
fx('riser', at('But it was a very strange match.', 'strange') - 0.4, { gain: 0.25, dur: 1.4 });

// ===== the payoff: the plate =====
sc('Remember the Archduke', (ctx, t, lt) => {
  printBg(ctx, '#1F232B', '#3d4e68', { a: 0.9, r: 1000 });
  const g = ctx.createRadialGradient(960, 760, 80, 960, 760, 800); g.addColorStop(0, 'rgba(255,240,200,0.3)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
  car14(ctx, 960, 980, 1.7 + lt * 0.03, { dir: 1, flags: true });
  big(ctx, 'THE ARCHDUKE\'S CAR', VW / 2, 250, 110, pop(t, at('Remember the Archduke', 'car') - 0.1), { c: C.paper });
  chip(ctx, 'SARAJEVO · 28 JUNE 1914', win(lt, 0.2, 0.5), { col: C.ox });
});
fx('shutter', at('Remember the Archduke', 'car'), { gain: 0.4 });

{ const L = 'It\'s in a museum in Vienna', a = at(L, 'museum'), b = at(L, 'vienna'), c = at(L, 'number');
  sc(L, (ctx, t, lt) => {
    const z = eio(win(t, c - 0.4, c + 0.9)), cx = 960 + 300 * 1.2, cy = 950 - 70 * 1.2;
    ctx.save(); ctx.translate(lerp(0, VW / 2 - cx * 3.2, z), lerp(0, VH / 2 - cy * 3.2, z)); ctx.scale(lerp(1, 3.2, z), lerp(1, 3.2, z));
    room(ctx, '#C9BFA8', '#8a7a62', { fy: 950, stripes: true });
    // marble plinth, car, rope barrier
    inkStyle(ctx, 8); ctx.fillStyle = '#DDD6C6'; rr(ctx, 400, 950, 1120, 50, 6); ctx.fill(); ctx.stroke();
    car14(ctx, 960, 950, 1.2, { dir: -1, flags: true });
    ctx.save(); ctx.translate(cx, cy); ctx.scale(1.2, 1.2); ctx.fillStyle = C.white; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; rr(ctx, -82, -24, 164, 48, 6); ctx.fill(); ctx.stroke(); txt(ctx, 'A III 118', 0, 2, 24, { f: F.mono, c: C.ink }); ctx.restore();
    for (const px of [260, 960, 1660]) { ctx.fillStyle = C.gold; rr(ctx, px - 10, 900, 20, 120, 4); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(px, 895, 18, 0, TAU); ctx.fill(); ctx.stroke(); }
    ctx.strokeStyle = C.red; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(260, 905); ctx.quadraticCurveTo(610, 975 + Math.sin(t * 1.5) * 6, 960, 905); ctx.quadraticCurveTo(1310, 975 + Math.sin(t * 1.5 + 1) * 6, 1660, 905); ctx.stroke();
    // plaque
    ctx.fillStyle = '#C8A24C'; inkStyle(ctx, 6); rr(ctx, 1260, 220, 480, 200, 10); ctx.fill(); ctx.stroke(); txt(ctx, 'MUSEUM · VIENNA', 1500, 280, 40, { f: F.slab, c: C.ink, a: win(t, b - 0.2, b + 0.2) }); txt(ctx, 'THE CAR OF SARAJEVO', 1500, 340, 30, { f: F.mono, c: C.ink }); txt(ctx, '1914', 1500, 385, 30, { f: F.mono, c: C.ink });
    ctx.restore();
    if (t > a - 0.1 && z < 0.2) tag(ctx, 'MUSEUM', 360, 200, { px: 54, col: C.ink });
    if (z > 0.95) stamp(ctx, 'ORIGINAL PLATE', 1460, 860, pop(t, c + 0.9), { px: 60, col: C.red, rot: -0.08 });
  });
  fx('shutter', a, { gain: 0.35 }); fx('whoosh', c - 0.3, { gain: 0.35 }); }

// plate scene helper: plate at (960, 470), scale 1.7, highlight boxes
const C7P = { x: 960, y: 470, s: 1.7 };
function c7_hl(ctx, i0, i1, col, p, label) { if (p <= 0) return; const w = c7_charW(ctx, C7P.s), x0 = c7_charX(ctx, C7P.x, C7P.s, i0) - w * 0.55, x1 = c7_charX(ctx, C7P.x, C7P.s, i1) + w * 0.55, y0 = C7P.y + 8 * C7P.s - 80 * C7P.s, h = 160 * C7P.s; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.strokeStyle = col; ctx.lineWidth = 10; rr(ctx, x0, y0, (x1 - x0) * eout(clamp(p)), h, 14); ctx.stroke(); ctx.fillStyle = H.rgba(col, 0.18); ctx.fill(); ctx.restore(); if (label && p > 0.5) txt(ctx, label, (x0 + x1) / 2, y0 - 70, 64, { f: F.slab, c: col, st: C.white, sw: 10 }); }

{ const L = 'A. Then three straight strokes.', a = at(L, 'a'), b = at(L, 'strokes'), c = at(L, 'one', 0), d = at(L, 'eight');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#1F232B', '#3d4e68', { a: 0.9, r: 1000 });
    const g = ctx.createRadialGradient(960, 480, 100, 960, 480, 800); g.addColorStop(0, 'rgba(255,240,200,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    plateBig(ctx, C7P.x, C7P.y, C7P.s);
    c7_hl(ctx, 0, 0, C.red, win(t, a - 0.1, a + 0.2), 'A');
    for (let i = 0; i < 3; i++) c7_hl(ctx, 2 + i, 2 + i, C.navy, win(t, at(L, 'three') - 0.1 + i * 0.3, at(L, 'three') + 0.1 + i * 0.3), '');
    if (t > b - 0.1) txt(ctx, '3 STRAIGHT STROKES', c7_charX(ctx, C7P.x, C7P.s, 3), 820, 54, { f: F.slab, c: C.paper, a: win(t, b - 0.1, b + 0.2) });
    c7_hl(ctx, 6, 8, C.ox, win(t, c - 0.1, d + 0.2), '1 1 8');
  });
  fx('tick', a, { gain: 0.3 }); for (let i = 0; i < 3; i++) fx('tick', at(L, 'three') + i * 0.3, { gain: 0.3, minor: true }); fx('tick', c, { gain: 0.3 }); }

{ const L = 'Now forget it', a = at(L, 'forget'), b = at(L, 'count');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#1F232B', '#3d4e68', { a: 0.9, r: 1000 });
    plateBig(ctx, C7P.x, C7P.y, C7P.s);
    if (t > a) { ctx.save(); ctx.globalAlpha = win(t, a, a + 0.3); ctx.fillStyle = 'rgba(31,35,43,0.55)'; ctx.fillRect(0, 0, VW, VH); ctx.restore(); }
    if (t > a - 0.1) stamp(ctx, 'NOT A PLATE', 520, 830, pop(t, a), { px: 60, col: C.red, rot: -0.1 });
    if (t > b - 0.1) { for (let i = 2; i <= 8; i++) { if (i === 5) continue; const x = c7_charX(ctx, C7P.x, C7P.s, i), p = win(t, b + (i - 2) * 0.1, b + (i - 2) * 0.1 + 0.2); ctx.save(); ctx.globalAlpha = p; ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(x, 260, 14, 0, TAU); ctx.fill(); ctx.restore(); } big(ctx, 'COUNT THE MARKS', 1320, 830, 80, pop(t, b - 0.1), { c: C.gold }); }
  });
  fx('erase', a, { gain: 0.3 }); fx('tick', b, { gain: 0.3 }); }

{ const L = 'One, one. One, one. One, eight.', o = [0, 1, 2, 3, 4].map((n) => at(L, 'one', n)), e = at(L, 'eight');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#1F232B', '#3d4e68', { a: 0.9, r: 1000 });
    plateBig(ctx, C7P.x, 400, C7P.s);
    const pairs = [[2, 3, o[0], o[1], C.red], [4, 6, o[2], o[3], C.gold], [7, 8, o[4], e, '#7FA6C9']];
    const yy = C7P.y; C7P.y = 400;
    pairs.forEach(([i0, i1, t0, t1, col]) => c7_hl(ctx, i0, i1, col, win(t, t0 - 0.1, t1 + 0.1), ''));
    C7P.y = yy;
    // re-laid characters below: A · 11 · 11 · 18
    const parts = [['A', at(L) - 0.1, C.paper], ['11', o[1] - 0.05, C.red], ['11', o[3] - 0.05, C.gold], ['18', e - 0.05, '#7FA6C9']];
    parts.forEach(([s2, tt, col], i) => { const x = 420 + i * 360; if (i) txt(ctx, '·', x - 180, 820, 120, { f: F.slab, c: C.paper, a: win(t, tt, tt + 0.2) }); big(ctx, s2, x, 820, 190, pop(t, tt), { c: col }); });
  }, { punch: 2.2 });
  o.forEach((w) => fx('tick', w, { gain: 0.35, minor: true })); fx('ding', e, { gain: 0.45 }); }

{ const L = 'The war finally ended with an armistice', a = at(L, 'armistice'), b = at(L, 'ceasefire');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#B9C4BE', bot: '#E2D8C0', cy: 110 });
    ctx.fillStyle = '#5E6B4E'; ctx.fillRect(0, 800, VW, 280); for (let i = 0; i < 9; i++) pine(ctx, 100 + i * 230, 800, 0.9 + (i % 3) * 0.15, false);
    carriage(ctx, 960, 880, 1.1, {});
    tag(ctx, 'COMPIÈGNE FOREST, FRANCE', 960, 960, { px: 40, col: C.ink });
    doc14(ctx, 1500, 400, ['ARMISTICE'], pop(t, a - 0.2), { s: 0.8, rot: 0.06, seal: C.red, sign: true });
    if (t > b - 0.1) stamp(ctx, 'CEASEFIRE', 520, 300, pop(t, b), { px: 100, col: C.red, rot: -0.08 });
  });
  fx('paper', a - 0.2, { gain: 0.4 }); fx('stamp', b, { gain: 0.5 }); }

{ const L = 'at eleven in the morning', a = at(L, 'eleven'), b = at(L, 'eleventh'), c = at(L, 'november'), d = at('nineteen eighteen.', 'eighteen');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.ox);
    const mm = t < a ? 55 + (t - at(L)) * 30 : 0; clock(ctx, 560, 520, 260, t < a ? 10 : 11, Math.min(59, Math.max(0, mm)));
    txt(ctx, '11:00', 560, 860, 80, { f: F.slab, c: C.ink, a: win(t, a - 0.1, a + 0.2) });
    c7_cal(ctx, 1360, 520, 1.25, t > c - 0.1 ? 'NOVEMBER' : '', t > b - 0.1 ? '11' : '', t > d - 0.1 ? '1918' : '', {});
  });
  sc('nineteen eighteen.', (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.ox);
    clock(ctx, 560, 520, 260, 11, 0); txt(ctx, '11:00', 560, 860, 80, { f: F.slab, c: C.ink });
    c7_cal(ctx, 1360, 520, 1.25, 'NOVEMBER', '11', t > d - 0.1 ? '1918' : '', {});
    if (t > d - 0.1) big(ctx, 'ARMISTICE 11 · 11 · 18', VW / 2, 120, 100, pop(t, d - 0.1), { c: C.gold });
  }, { punch: 0.9 });
  fx('bell', a, { gain: 0.4 }); fx('slap', b, { gain: 0.35 }); fx('slap', c, { gain: 0.3 }); fx('impact', d, { gain: 0.45 }); }

{ const L = 'A for armistice.', a = at(L, 'armistice'), e1 = at(L, 'eleven', 0), e2 = at(L, 'eleven', 1), e3 = at(L, 'eighteen');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#1F232B', C.gold, { a: 0.6, r: 1000 });
    plateBig(ctx, 960, 290, 1.1);
    const row = [['A', at(L) - 0.1, C.red, 'ARMISTICE'], ['11', e1 - 0.05, C.paper, 'DAY'], ['11', e2 - 0.05, C.paper, 'MONTH'], ['18', e3 - 0.05, C.paper, 'YEAR']];
    row.forEach(([s2, tt, col, sub], i) => { const x = 420 + i * 360; big(ctx, s2, x, 640, 200, pop(t, tt), { c: col }); txt(ctx, sub, x, 790, 44, { f: F.mono, c: C.gold, a: win(t, tt + 0.1, tt + 0.4) }); });
    if (t > a - 0.1) big(ctx, 'A FOR ARMISTICE', VW / 2, 950, 110, pop(t, a - 0.1), { c: C.gold });
  }, { punch: 0.5 });
  fx('impact', at(L) , { gain: 0.4 }); for (const w of [e1, e2, e3]) fx('slap', w, { gain: 0.35 }); }

{ const L = 'It\'s a coincidence', a = at(L, 'coincidence'), b = at(L, 'creepiest');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#15181e', '#3d4e68', { a: 0.9 });
    const g = ctx.createRadialGradient(960, 480, 60, 960, 480, 700); g.addColorStop(0, `rgba(255,240,200,${0.22 + 0.06 * Math.sin(t * 9)})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    plateBig(ctx, 960, 470, 1.3 + lt * 0.03);
    txt(ctx, 'A · 11 · 11 · 18', 960, 700, 70, { f: F.mono, c: C.gold });
    if (t > a - 0.1) stamp(ctx, 'IT\'S A COINCIDENCE', 960, 200, pop(t, a), { px: 80, col: C.paper, rot: -0.05 });
    if (t > b - 0.1) big(ctx, 'THE CREEPIEST ONE IN HISTORY', VW / 2, 900, 90, pop(t, b - 0.1), { c: C.red });
  });
  fx('stamp', a, { gain: 0.45 }); fx('riser', b - 0.6, { gain: 0.3, dur: 1.2 }); fx('impact', b, { gain: 0.4 }); }

// ===== Part 2 tease + end card =====
{ const L = 'In Part Two', a = at(L, 'two'), b = at(L, 'break');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, C.navy, '#4E6D8B', { a: 0.8 });
    ctx.save(); ctx.translate(960 + (1 - eout(win(lt, 0, 0.5))) * 900, 560); ctx.rotate(-0.02); inkStyle(ctx, 8); ctx.fillStyle = 'rgba(0,0,0,0.35)'; rr(ctx, -700 + 16, -380 + 18, 1400, 780, 14); ctx.fill(); ctx.fillStyle = '#D9BF86'; rr(ctx, -700, -380, 1400, 780, 14); ctx.fill(); ctx.stroke();
    txt(ctx, 'CASE FILE  1915–1918', -640, -330, 34, { f: F.mono, al: 'left', c: C.ink });
    // a big battle map pinned inside
    ctx.fillStyle = C.land; rr(ctx, -40, -270, 680, 560, 6); ctx.fill(); ctx.stroke(); ctx.strokeStyle = C.ink; ctx.lineWidth = 12; ctx.beginPath(); for (let i = 0; i <= 12; i++) { const y = -240 + i * 42, x = 300 + Math.sin(i * 1.3) * 40 + (i % 2 ? 10 : -10); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    ctx.restore();
    const cam0 = null; arrow(ctx, 1080, 700, 1220, 560, win(t, b - 0.2, b + 0.3), C.blue, 26); arrow(ctx, 1520, 420, 1360, 560, win(t, b - 0.1, b + 0.4), C.slate, 26);
    txt(ctx, 'PART 2', 600, 380, 160, { f: F.slab, c: C.ink, sh: C.over });
    txt(ctx, 'HOW DO YOU', 560, 560, 64, { f: F.slab, c: C.ox, a: win(t, b - 0.4, b) }); txt(ctx, 'BREAK THE LINE?', 560, 640, 64, { f: F.slab, c: C.ox, a: win(t, b - 0.2, b + 0.2) });
    stamp(ctx, 'COMING NEXT', 560, 820, win(t, a, a + 0.25), { px: 64, col: C.red, rot: -0.1 });
  });
  fx('paper', at(L), { gain: 0.35 }); fx('stamp', a, { gain: 0.4 }); }

{ const L = 'with poison gas, giant battles', a = at(L, 'gas'), b = at(L, 'battles'), c = at(L, 'machine'), d = at(L, 'seen');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D8CDB0', C.navy);
    exhibit(ctx, 360, 520, 480, 560, 1, pop(t, at(L) - 0.1), (c2, w, h) => { c2.fillStyle = '#CFC9B4'; c2.fillRect(-w / 2, -h / 2, w, h); for (let i = 0; i < 9; i++) { const ph = (t * 0.2 + i / 9) % 1; c2.fillStyle = `rgba(190,190,90,${0.55 * Math.sin(ph * Math.PI)})`; c2.beginPath(); c2.arc(-260 + ph * 520, -40 + Math.sin(i * 2.1) * 80, 70 + ph * 40, 0, TAU); c2.fill(); } }, { label: 'POISON GAS', rot: -0.03 });
    exhibit(ctx, 960, 500, 480, 560, 2, pop(t, b - 0.3), (c2, w, h) => { c2.fillStyle = C.land; c2.fillRect(-w / 2, -h / 2, w, h); c2.strokeStyle = C.ink; c2.lineWidth = 10; c2.beginPath(); for (let i = 0; i <= 10; i++) { const y = -240 + i * 46, x = Math.sin(i * 1.3) * 30 + (i % 2 ? 8 : -8); i ? c2.lineTo(x, y) : c2.moveTo(x, y); } c2.stroke(); arrow(c2, -200, 60, -40, -20, 1, C.blue, 22); arrow(c2, 200, -100, 40, -40, 1, C.slate, 22); }, { label: 'GIANT BATTLES', rot: 0.03 });
    exhibit(ctx, 1560, 520, 480, 560, 3, pop(t, c - 0.3), (c2, w, h) => { c2.fillStyle = '#2C3A50'; c2.fillRect(-w / 2, -h / 2, w, h); inkStyle(c2, 7); c2.fillStyle = '#8a8676'; c2.beginPath(); c2.moveTo(-190, 90); c2.quadraticCurveTo(-200, -60, -60, -90); c2.quadraticCurveTo(80, -130, 190, -40); c2.lineTo(200, 90); for (let x = 200; x >= -190; x -= 40) c2.lineTo(x - 20, 90 + ((x / 40) % 2 ? 14 : 0) + Math.sin(t * 2 + x) * 3); c2.closePath(); c2.fill(); c2.stroke(); txt(c2, '?', 0, -10, 150, { f: F.slab, c: C.gold }); }, { label: 'A SECRET MACHINE', lpx: 40, rot: -0.02, col: C.white });
    if (t > d - 0.1) stamp(ctx, 'NEVER SEEN BEFORE', 960, 950, pop(t, d), { px: 60, col: C.red, rot: -0.06 });
  });
  for (const w of [a, b, c]) fx('slap', w - 0.2, { gain: 0.4 }); fx('stamp', d, { gain: 0.4 }); }

{ const L = 'And if you want to see what happened', a = at(L, 'twenty'), b = at(L, 'later');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#BFC3B4', C.navy);
    const yr = Math.round(lerp(1918, 1939, eio(win(t, a - 0.3, b + 0.3))));
    c7_cal(ctx, 960, 560, 1.3, 'YEAR', String(yr), yr >= 1939 ? 'A NEW WAR' : '', { midPx: 150, col: C.navy });
    if (t > a - 0.1) big(ctx, '20 YEARS LATER...', VW / 2, 110, 100, pop(t, a - 0.1), { c: C.paper });
  });
  fx('count', a - 0.3, { gain: 0.3, dur: 1.2, minor: true }); }

function c7_watch(ctx, t, lt, p) { printBg(ctx, C.navy, '#4E6D8B', { a: 0.8 }); ctx.save(); ctx.globalAlpha = 0.5; rays(ctx, 960, 560, 'rgba(224,174,56,0.12)', 16, t); ctx.restore();
  const u = eout(clamp(p)); ctx.save(); ctx.translate(960, 560 + (1 - u) * 500); inkStyle(ctx, 10); ctx.fillStyle = C.white; rr(ctx, -520, -380, 1040, 700, 18); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.red; rr(ctx, -520, -380, 1040, 90, 18); ctx.fill(); ctx.stroke(); txt(ctx, 'WATCH NEXT', 0, -334, 54, { f: F.slab, c: C.white }); ctx.restore();
  c7_thumb(ctx, 960, 520 + (1 - u) * 500, 1.0, t); txt(ctx, 'WW2 - Zorbly Explains (Part 1)', 960, 820 + (1 - u) * 500, 48, { f: F.slab, c: C.ink }); }
{ const L = 'the story of how World War Two began', a = at(L, 'here');
  sc(L, (ctx, t, lt) => {
    c7_watch(ctx, t, lt, win(lt, 0, 0.6));
    if (t > a - 0.1) { const bounce = Math.abs(Math.sin(t * 5)) * 20; arrow(ctx, 1840 + bounce, 560, 1600 + bounce, 560, 1, C.gold, 30); txt(ctx, 'RIGHT HERE', 1690, 660, 52, { f: F.slab, c: C.gold }); }
  });
  fx('whoosh', at(L), { gain: 0.35 }); fx('pop', a, { gain: 0.4 }); }

{ const L = 'Subscribe, and I', a = at(L, 'subscribe'), b = at(L, 'front');
  sc(L, (ctx, t, lt) => {
    c7_watch(ctx, t, lt, 1);
    stamp(ctx, 'SUBSCRIBE', 960, 540 + Math.sin(t * 3) * 6, pop(t, a + 0.05), { px: 160, col: C.red, rot: -0.1 + Math.sin(t * 2) * 0.01, fill: 'rgba(250,243,225,0.92)' });
    if (t > b - 0.3) { PW(ctx, 'bsol', 220, 1120, 1.2, { dir: 1, mouth: 'grin', armR: 'wave', waveR: true }, t); PW(ctx, 'gsol', 1700, 1120, 1.2, { dir: -1, mouth: 'grin', armR: 'wave', waveR: true }, t + 1); }
    txt(ctx, 'SEE YOU ON THE WESTERN FRONT', 960, 1030, 44, { f: F.mono, c: C.paper, a: win(t, at(L, 'see') - 0.1, at(L, 'see') + 0.3) });
  }, { punch: 0.4 });
  fx('stamp', a + 0.05, { gain: 0.6 }); fx('success', b + 0.4, { gain: 0.3 }); }

kitExport({ timeOffset: 1247 });
