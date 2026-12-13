// ===== WW2 - Zorbly Explains (Part 2) — Chapter 4: The Miracle of Dunkirk (24 May – 4 June 1940) =====
// Built on kit.js (passed with build.js --pre). Our own script, drawings and jokes.
PH = __PH__;
DURATION = PH[PH.length - 1].e + 1.2;
chapterOpen('CHAPTER 4', 'The Miracle of Dunkirk', '24 MAY – 4 JUNE 1940');

// ---------------------------------------------------------------- helpers (c4*)
const c4W = (line) => PH[LN(line)].words;
// country road with fields (halt order)
function c4road(ctx, t) {
  sky(ctx, t, { top: '#B4C3C6', bot: '#DCD6C2' });
  ctx.fillStyle = '#9aa07c'; ctx.beginPath(); ctx.moveTo(0, 700); for (let x = 0; x <= VW; x += 80) ctx.lineTo(x, 690 + Math.sin(x * 0.006) * 24); ctx.lineTo(VW, VH); ctx.lineTo(0, VH); ctx.fill();
  // poplars
  for (let i = 0; i < 9; i++) { const x = 80 + i * 230, h = 150 + (i % 3) * 30; ctx.fillStyle = '#6f7d58'; inkStyle(ctx, 5); ctx.beginPath(); ctx.ellipse(x, 690 - h / 2, 34, h / 2, Math.sin(t * 0.8 + i) * 0.03, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#8a8070'; ctx.fillRect(0, 800, VW, 170); ctx.fillStyle = 'rgba(42,42,42,0.25)'; ctx.fillRect(0, 800, VW, 6); ctx.fillRect(0, 964, VW, 6);
  ctx.strokeStyle = 'rgba(234,223,200,0.6)'; ctx.lineWidth = 8; ctx.setLineDash([60, 50]); ctx.beginPath(); ctx.moveTo(0, 885); ctx.lineTo(VW, 885); ctx.stroke(); ctx.setLineDash([]);
}
function c4puff(ctx, t, x, y, col = '60,60,60', k = 1) { for (let i = 0; i < 5; i++) { const ph = (t * 0.9 + i / 5) % 1; ctx.fillStyle = `rgba(${col},${0.5 * (1 - ph)})`; ctx.beginPath(); ctx.arc(x - ph * 120 * k, y - ph * 60 * k, (10 + ph * 34) * k, 0, TAU); ctx.fill(); } }
// sky + sea + beach panorama; hz = horizon, by = top of the sand
function c4shore(ctx, t, o = {}) {
  sky(ctx, t, { top: o.top || '#AEBCC0', bot: o.bot || '#DAD3C0', h: o.hz || 520 });
  sea(ctx, o.hz || 520, t, { top: '#8FA6A8', bot: '#6E878C' });
  if (o.by !== false) beach(ctx, o.by || 820, t);
}
// tiny rowing boat (the smallest little ship); face option
function c4row(ctx, x, y, s = 1, o = {}) {
  const t = NOW; ctx.save(); ctx.translate(x, y + Math.sin(t * 2.6 + x * 0.02) * 5 * s); ctx.rotate(Math.sin(t * 2.1 + x) * 0.05); ctx.scale(s, s); inkStyle(ctx, 6);
  ctx.fillStyle = o.col || '#B98A4E'; ctx.beginPath(); ctx.moveTo(-100, -26); ctx.lineTo(100, -26); ctx.quadraticCurveTo(92, 14, 50, 18); ctx.lineTo(-62, 18); ctx.quadraticCurveTo(-98, 8, -100, -26); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(42,42,42,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-92, -6); ctx.lineTo(92, -6); ctx.stroke(); inkStyle(ctx, 6);
  // oars
  const oa = Math.sin(t * 4) * 0.4; ctx.save(); ctx.translate(-10, -26); ctx.rotate(0.5 + oa); ctx.fillStyle = '#8a6d45'; ctx.fillRect(-4, 0, 8, 90); ctx.strokeRect(-4, 0, 8, 90); ctx.beginPath(); ctx.ellipse(0, 100, 12, 22, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
  if (o.flag) { ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-80, -26); ctx.lineTo(-80, -130); ctx.stroke(); ctx.fillStyle = o.flag; ctx.beginPath(); ctx.moveTo(-80, -130); for (let i = 0; i <= 6; i++) ctx.lineTo(-80 + i * 10, -128 + Math.sin(t * 6 + i) * 4); for (let i = 6; i >= 0; i--) ctx.lineTo(-80 + i * 10, -98 + Math.sin(t * 6 + i + 0.5) * 4); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  if (o.face) { // determined face on the bow
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(58, -4, 7, 0, TAU); ctx.arc(80, -4, 7, 0, TAU); ctx.fill(); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(48, -20); ctx.lineTo(66, -14); ctx.moveTo(90, -20); ctx.lineTo(74, -14); ctx.stroke(); ctx.beginPath(); ctx.moveTo(60, 8); ctx.lineTo(80, 6); ctx.stroke(); }
  if (o.men) for (let i = 0; i < o.men; i++) { const mx = -40 + i * 26; ctx.fillStyle = '#8A8358'; ctx.beginPath(); ctx.roundRect(mx - 9, -48, 18, 22, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#7d7550'; ctx.beginPath(); ctx.ellipse(mx, -54, 13, 5, 0, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
// paddle steamer
function c4paddle(ctx, x, y, s = 1) {
  const t = NOW; ctx.save(); ctx.translate(x, y + Math.sin(t * 1.8 + x * 0.01) * 4 * s); ctx.scale(s, s); inkStyle(ctx, 6);
  ctx.fillStyle = '#3d444b'; ctx.beginPath(); ctx.moveTo(-200, -30); ctx.lineTo(210, -30); ctx.quadraticCurveTo(200, 10, 150, 16); ctx.lineTo(-170, 16); ctx.quadraticCurveTo(-205, 4, -200, -30); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.white; ctx.fillRect(-160, -70, 300, 40); ctx.strokeRect(-160, -70, 300, 40); ctx.fillStyle = '#9fb7c4'; for (let i = 0; i < 7; i++) ctx.fillRect(-145 + i * 40, -60, 22, 18);
  ctx.fillStyle = C.dusk; ctx.fillRect(-20, -150, 40, 80); ctx.strokeRect(-20, -150, 40, 80); ctx.fillStyle = C.ink; ctx.fillRect(-20, -150, 40, 14);
  // paddle box + spinning wheel
  ctx.fillStyle = '#C9A24C'; ctx.beginPath(); ctx.arc(40, -24, 58, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.translate(40, -10); ctx.rotate(t * 3); ctx.lineWidth = 5; for (let k = 0; k < 6; k++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 44); ctx.stroke(); } ctx.restore();
  for (let i = 0; i < 4; i++) { const ph = (t * 0.4 + i / 4) % 1; ctx.fillStyle = `rgba(80,80,80,${0.45 * (1 - ph)})`; ctx.beginPath(); ctx.arc(-ph * 180, -160 - ph * 90, 14 + ph * 30, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// cross-channel ferry
function c4ferry(ctx, x, y, s = 1) {
  const t = NOW; ctx.save(); ctx.translate(x, y + Math.sin(t * 1.5 + x * 0.01) * 4 * s); ctx.scale(s, s); inkStyle(ctx, 6);
  ctx.fillStyle = '#2f3b4d'; ctx.beginPath(); ctx.moveTo(-230, -40); ctx.lineTo(240, -40); ctx.lineTo(270, -66); ctx.lineTo(250, 10); ctx.quadraticCurveTo(0, 24, -220, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.white; ctx.fillRect(-190, -100, 380, 60); ctx.strokeRect(-190, -100, 380, 60); ctx.fillStyle = '#9fb7c4'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(-160 + i * 40, -70, 9, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = C.white; ctx.fillRect(-120, -140, 200, 40); ctx.strokeRect(-120, -140, 200, 40);
  ctx.fillStyle = C.gold; ctx.fillRect(-60, -210, 50, 70); ctx.strokeRect(-60, -210, 50, 70); ctx.fillStyle = C.ink; ctx.fillRect(-60, -210, 50, 14);
  for (let i = 0; i < 4; i++) { const ph = (t * 0.35 + i / 4) % 1; ctx.fillStyle = `rgba(80,80,80,${0.45 * (1 - ph)})`; ctx.beginPath(); ctx.arc(-35 - ph * 200, -220 - ph * 90, 16 + ph * 34, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// abandoned lorry + field gun
function c4truck(ctx, x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); inkStyle(ctx, 7);
  ctx.fillStyle = '#7d7550'; rr(ctx, -200, -170, 260, 140, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6f6843'; rr(ctx, 70, -140, 120, 110, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9fb7c4'; rr(ctx, 110, -126, 60, 44, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2c2c2c'; for (const wx of [-130, 10, 140]) { ctx.beginPath(); ctx.arc(wx, -20, 36, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.restore();
}
function c4gun(ctx, x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); inkStyle(ctx, 7); ctx.fillStyle = '#6f6843';
  ctx.save(); ctx.translate(0, -70); ctx.rotate(-0.25); rr(ctx, -20, -16, 240, 32, 10); ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-40, -90); ctx.lineTo(50, -90); ctx.lineTo(60, -30); ctx.lineTo(-50, -30); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-20, -40); ctx.lineTo(-200, 0); ctx.stroke(); inkStyle(ctx, 7);
  ctx.fillStyle = '#2c2c2c'; ctx.beginPath(); ctx.arc(0, -36, 44, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
}
// cartoon hand pointing down (index finger), fingertip at (x,y)
function c4hand(ctx, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 8);
  ctx.fillStyle = C.dusk; rr(ctx, -70, -420, 140, 200, 16); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.skin; rr(ctx, -80, -240, 160, 150, 50); ctx.fill(); ctx.stroke();
  rr(ctx, -24, -130, 48, 140, 24); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(-50 + i * 50, -96, 22, 30, 0, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = C.skin; ctx.fillRect(-20, -120, 40, 40); ctx.restore();
}
// House of Commons
function c4commons(ctx, t, dim = 0) {
  ctx.fillStyle = '#5b4a3a'; ctx.fillRect(0, 0, VW, VH); ctx.fillStyle = '#4a3a2c'; for (let i = 0; i < 12; i++) ctx.fillRect(i * 170, 0, 18, 520);
  for (let row = 0; row < 3; row++) { ctx.fillStyle = ['#4f6b4a', '#46613f', '#3d5636'][row]; ctx.fillRect(0, 560 + row * 140, VW, 110); ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(0, 660 + row * 140, VW, 12); }
  crowd(ctx, 640, 16, t, { seed: 4 }); crowd(ctx, 780, 14, t, { seed: 8 });
  if (dim) { ctx.fillStyle = `rgba(20,24,28,${dim})`; ctx.fillRect(0, 0, VW, VH); }
}
// white cliffs of Dover seen from the sea side
function c4cliffs(ctx, t) {
  sky(ctx, t, { top: '#A9BCC4', bot: '#E2DAC6', h: 700 });
  inkStyle(ctx, 8); ctx.fillStyle = '#7d8a68'; ctx.beginPath(); ctx.moveTo(0, 380); ctx.quadraticCurveTo(500, 330, 900, 390); ctx.quadraticCurveTo(1400, 430, VW, 360); ctx.lineTo(VW, 470); ctx.lineTo(0, 470); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#EDE8DA'; ctx.beginPath(); ctx.moveTo(0, 430); for (let x = 0; x <= VW; x += 60) ctx.lineTo(x, 420 + Math.sin(x * 0.01) * 20 + Math.sin(x * 0.037) * 8); ctx.lineTo(VW, 760); ctx.lineTo(0, 760); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(42,42,42,0.25)'; ctx.lineWidth = 4; for (let x = 60; x < VW; x += 140) { ctx.beginPath(); ctx.moveTo(x, 450 + Math.sin(x) * 10); ctx.lineTo(x + 30, 720); ctx.stroke(); }
  sea(ctx, 740, t, { top: '#8FA6A8', bot: '#6E878C' });
  // gulls
  ctx.strokeStyle = C.ink; ctx.lineWidth = 5; for (let i = 0; i < 5; i++) { const gx = ((i * 380 + t * (40 + i * 8)) % (VW + 200)) - 100, gy = 160 + i * 40 + Math.sin(t * 2 + i) * 20, f = Math.sin(t * 6 + i) * 10; ctx.beginPath(); ctx.moveTo(gx - 26, gy - f); ctx.quadraticCurveTo(gx - 12, gy - 14, gx, gy); ctx.quadraticCurveTo(gx + 12, gy - 14, gx + 26, gy - f); ctx.stroke(); }
}
// small soldier-head icon (helmet) for crowds
function c4head(ctx, x, y, r, col, helm) { ctx.fillStyle = C.skin; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = helm || col; ctx.beginPath(); ctx.ellipse(x, y - r * 0.35, r * 1.35, r * 0.55, 0, Math.PI, 0); ctx.fill(); ctx.stroke(); }
// tiny boat glyph on a map
function c4dot(ctx, x, y, s, col, ang) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); inkStyle(ctx, 3); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-14, -5); ctx.lineTo(12, -5); ctx.lineTo(18, 0); ctx.lineTo(12, 6); ctx.lineTo(-12, 6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
const C4KHAKI = '#8A8358', C4DUNK = { lon: 2.45, lat: 51.02, z: 820 };
const C4PERIM = [[2.1, 50.99], [2.2, 50.93], [2.42, 50.93], [2.6, 50.99], [2.72, 51.07], [2.74, 51.14]];

// ---------------------------------------------------------------- scenes
// 1. halt order
{ const L = 'On May the twenty fourth', a = at(L, 'halt');
  sc(L, (ctx, t, lt) => {
    c4road(ctx, t);
    const k = eout(win(t, at(L) - 0.2, a)), stopped = t > a;
    for (let i = 0; i < 3; i++) { const x = lerp(-400, 560, k) - i * 430; tank(ctx, x, 950, 1.75, C.slate, stopped ? 0 : t); if (!stopped) c4puff(ctx, t + i, x - 210, 880, '60,60,60', 1.4); }
    if (stopped) { ctx.strokeStyle = 'rgba(42,42,42,0.5)'; ctx.lineWidth = 8; for (let i = 0; i < 3; i++) { const x = 560 - i * 430; ctx.beginPath(); ctx.moveTo(x - 420, 965); ctx.lineTo(x - 220, 965); ctx.stroke(); } }
    PX(ctx, 'gen', 1320, 1000, 1.6, { mouth: stopped ? 'shout' : 'flat', brows: 'angry', armR: 'up', dir: -1, look: -1 }, t);
    // the HALT sign in his raised hand
    ctx.save(); ctx.translate(1180, 380); ctx.rotate(Math.sin(t * 2) * 0.04); inkStyle(ctx, 8); ctx.fillStyle = '#6b5a45'; ctx.fillRect(-8, 0, 16, 200); ctx.strokeRect(-8, 0, 16, 200); ctx.fillStyle = C.red; ctx.beginPath(); for (let i = 0; i < 8; i++) { const an = Math.PI / 8 + i * Math.PI / 4; ctx.lineTo(Math.cos(an) * 120, Math.sin(an) * 120); } ctx.closePath(); ctx.fill(); ctx.stroke(); txt(ctx, 'HALT', 0, 4, 64, { c: C.white }); ctx.restore();
    chip(ctx, '24 MAY 1940', pop(lt, 0.2), { col: C.slate });
    big(ctx, 'STOP!', 1500, 200, 130, pop(t, a), { c: C.red });
  }, { punch: a - at(L) + 0.1 });
  fx('whoosh', at(L), { gain: 0.3, dur: 1.2 }); fx('stamp', a, { gain: 0.6 }); fx('slap', a + 0.05, { gain: 0.3 }); }
// 2. tanks waiting a few km from Dunkirk, three days
{ const L = 'The tanks sat just a few kilometres', a = at('For three days.', 'three');
  sc(L, (ctx, t, lt) => {
    c4road(ctx, t);
    tank(ctx, 330, 950, 1.75, C.slate, t); tank(ctx, 1010, 950, 1.75, C.slate, t);
    c4puff(ctx, t, 110, 890, '60,60,60', 1.4); c4puff(ctx, t + 0.4, 790, 890, '60,60,60', 1.4);
    // mechanic under the first tank: boots sticking out
    inkStyle(ctx, 6); ctx.fillStyle = '#2f2f2f'; for (const bx of [480, 535]) { rr(ctx, bx, 945 + Math.sin(t * 5 + bx) * 3, 46, 24, 8); ctx.fill(); ctx.stroke(); }
    PX(ctx, 'gsol', 1300, 980, 1.15, { mouth: 'flat', brows: 'up', armL: 'fwd', armR: 0.6 + Math.sin(t * 6) * 0.4, dir: -1 }, t);
    PX(ctx, 'gsol', 690, 980, 1.15, { mouth: 'o', eyes: 'shut', armR: 'up', armL: 'up', seed: 3 }, t);
    // signpost
    ctx.save(); ctx.translate(1620, 790); inkStyle(ctx, 8); ctx.fillStyle = '#6b5a45'; ctx.fillRect(-10, -300, 20, 320); ctx.strokeRect(-10, -300, 20, 320); ctx.rotate(Math.sin(t * 1.4) * 0.02); ctx.fillStyle = C.white; ctx.beginPath(); ctx.moveTo(-150, -300); ctx.lineTo(170, -300); ctx.lineTo(230, -250); ctx.lineTo(170, -200); ctx.lineTo(-150, -200); ctx.closePath(); ctx.fill(); ctx.stroke(); txt(ctx, 'DUNKIRK', 30, -248, 54, { c: C.ink }); ctx.restore();
    txt(ctx, 'so close...', 1620, 660, 54, { f: F.kal, w: 700, c: C.ink, st: C.paper, sw: 10, a: win(t, at(L, 'dunkirk'), at(L, 'dunkirk') + 0.4) });
    if (t > a - 0.3) { const p = pop(t, a - 0.15); clock(ctx, 1000, 210, 120 * p, lt * 9, (lt * 108) % 60); big(ctx, '3 DAYS', 1000, 420, 110, pop(t, a), { c: C.gold }); }
  });
  fx('tick', at(L) + 0.6, { gain: 0.25 }); for (let i = 0; i < 6; i++) fx('tick', a + i * 0.18, { gain: 0.3, minor: true }); fx('ding', a + 1.0, { gain: 0.3, f: 'A5' }); }
// 3. historians argue
{ const L = 'Historians still argue';
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9AE97', '#7f735c', { fy: 860, stripes: true });
    // bookshelf
    inkStyle(ctx, 7); ctx.fillStyle = '#6b4a2f'; ctx.fillRect(140, 120, 1640, 520); ctx.strokeRect(140, 120, 1640, 520); const r = H.rng(12); for (let s = 0; s < 3; s++) { let x = 160; while (x < 1750) { const w = 26 + r() * 30, h = 120 + r() * 40; ctx.fillStyle = ['#9A4F3E', '#4A5A6A', '#6B7A4B', '#D2A84C', '#7F9BB2'][Math.floor(r() * 5)]; ctx.fillRect(x, 120 + s * 170 + 160 - h, w, h); ctx.strokeRect(x, 120 + s * 170 + 160 - h, w, h); x += w + 4; } ctx.fillStyle = '#5a3d26'; ctx.fillRect(140, 120 + s * 170 + 160, 1640, 12); }
    const who = ['civ', 'mp', 'civ2'], say = ['Repairs!', 'The French!', 'Göring!'];
    for (let i = 0; i < 3; i++) { const x = 420 + i * 540; PX(ctx, who[i], x, 1060, 1.35, { mouth: 'shout', brows: 'angry', armR: i === 2 ? 'point' : 'fwd', armL: i === 0 ? 'point' : 'hip', dir: i === 0 ? 1 : -1, talk: true, seed: i }, t); bubble(ctx, say[i], x + (i === 0 ? 130 : -60), 330 + (i % 2) * 60, x, 600, pop(lt, 0.15 + i * 0.2), { px: 58 }); }
    big(ctx, 'WHY?!', 960, 140, 120, pop(lt, 0.1), { c: C.gold });
  });
  fx('buzz', at(L) + 0.1, { gain: 0.12, dur: 1.6 }); fx('pop', at(L) + 0.25, { gain: 0.3 }); fx('pop', at(L) + 0.45, { gain: 0.3 }); fx('pop', at(L) + 0.65, { gain: 0.3 }); }
// 4. reason 1: repairs
{ const L = 'The tanks had driven hundreds', a = at(L, 'repairs');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#9B9384', '#6f675a', { fy: 880 });
    // tank on blocks, track off, coughing smoke
    ctx.save(); ctx.translate(860, 900); ctx.rotate(-0.03); tank(ctx, 0, 0, 3.1, C.slate, 0); ctx.restore();
    c4puff(ctx, t, 470, 760, '40,40,40', 2.0);
    // loose track coil + spanners
    inkStyle(ctx, 8); ctx.strokeStyle = '#2f2f2f'; ctx.lineWidth = 26; ctx.beginPath(); ctx.ellipse(1300, 1000, 150, 40, 0, 0, TAU); ctx.stroke(); inkStyle(ctx, 6);
    for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(380 + i * 70, 1000); ctx.rotate(0.4 * i - 0.4); ctx.fillStyle = C.grey; rr(ctx, -6, -40, 12, 80, 4); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -46, 14, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
    PX(ctx, 'gsol', 1600, 900, 1.3, { mouth: 'wavy', brows: 'worry', sweat: true, armR: 0.6 + Math.sin(t * 7) * 0.5, dir: -1 }, t);
    // odometer
    ctx.save(); ctx.translate(560, 260); inkStyle(ctx, 8); ctx.fillStyle = C.ink; rr(ctx, -260, -60, 520, 120, 14); ctx.fill(); ctx.stroke(); const km = 300 + Math.floor(clamp(lt / 3) * 300); for (let i = 0; i < 4; i++) { ctx.fillStyle = C.white; rr(ctx, -230 + i * 100, -44, 80, 88, 8); ctx.fill(); txt(ctx, String(km).padStart(4, '0')[i], -190 + i * 100, 4, 70, { c: C.ink }); } txt(ctx, 'KM', 230, 4, 40, { c: C.white }); ctx.restore();
    tag(ctx, 'REASON 1', 1600, 160, { px: 50, col: C.slate });
    stamp(ctx, 'BROKEN', 1100, 440, win(t, a - 0.1, a + 0.15), { px: 100 });
  });
  for (let i = 0; i < 6; i++) fx('tick', at(L) + 0.3 + i * 0.45, { gain: 0.2, minor: true }); fx('stamp', a, { gain: 0.5 }); }
// 5. reason 2: counterattack from the south
{ const L = 'They feared a French counterattack', a = at(L, 'south');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'frnorth', { lon: 2.6, lat: 49.6, z: 125 }, () => ({ labels: ['bel', 'gbr'], cities: ['dunkirk', 'paris', 'sedan'] }), (cam) => {
      mapArrow(ctx, cam, [[4.9, 49.7], [3.2, 50.2], [1.7, 50.15]], 1, C.slate, 34);
      mapArrow(ctx, cam, [[2.5, 48.6], [2.6, 49.2], [2.9, 49.85]], win(t, a - 0.6, a + 0.4), C.blue, 34);
      const q = proj(cam, 3.6, 49.2); for (let i = 0; i < 3; i++) big(ctx, '?', q[0] + (i - 1) * 110, q[1] - 40 + Math.sin(t * 3 + i) * 12, 130, pop(t, a - 0.3 + i * 0.12), { c: C.gold });
    });
    tag(ctx, 'REASON 2', 1600, 160, { px: 50, col: C.slate });
    txt(ctx, 'a French punch from below?', 960, 960, 56, { f: F.kal, w: 700, c: C.ink, st: C.paper, sw: 12, a: win(lt, 0.5, 0.9) });
  });
  fx('whoosh', a - 0.6, { gain: 0.35 }); fx('pop', a - 0.3, { gain: 0.3 }); }
// 6. reason 3: Göring's promise
{ const L = 'And Hermann Göring', a = at(L, 'promise');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#A99D86', '#6f6450', { fy: 880, stripes: true, win: 1560 });
    // model planes on strings
    for (let i = 0; i < 3; i++) { const x = 300 + i * 260, y = 260 + i * 40 + Math.sin(t * 1.4 + i) * 10; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, y - 20); ctx.stroke(); fighter(ctx, x, y, 0.55, { col: LUFT, kind: i === 1 ? 'stuka' : 'me109', rot: Math.sin(t + i) * 0.08 }); }
    const sw = t > a - 0.2; PX(ctx, 'gor', 980, 1060, 2.0, { mouth: sw ? 'grin' : 'smirk', brows: 'up', armR: sw ? 'up' : 'hip', armL: 'hip', talk: !sw, look: -1 }, t);
    tag(ctx, 'REASON 3', 1600, 160, { px: 50, col: C.slate }); tag(ctx, 'HERMANN GÖRING', 1500, 760, { px: 44, col: C.ink }); tag(ctx, 'AIR FORCE BOSS', 1500, 840, { px: 36, col: C.slate });
    if (sw) { for (let i = 0; i < 6; i++) { const an = -Math.PI / 2 + (i - 2.5) * 0.35, rr2 = 120 + ((t * 2 + i * 0.3) % 1) * 60; ctx.strokeStyle = C.gold; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(1140 + Math.cos(an) * rr2, 330 + Math.sin(an) * rr2); ctx.lineTo(1140 + Math.cos(an) * (rr2 + 40), 330 + Math.sin(an) * (rr2 + 40)); ctx.stroke(); } txt(ctx, 'I PROMISE', 1500, 500, 70, { c: C.gold, st: C.ink, sw: 12, a: pop(t, a), rot: -0.06 }); }
  });
  fx('sparkle', a, { gain: 0.35 }); }
// 7. Göring to Hitler: leave it to my air force
{ const L = 'He told Hitler his planes';
  sc(L, (ctx, t, lt) => {
    room(ctx, '#9B9384', '#6f675a', { fy: 880, stripes: true });
    desk(ctx, 1380, 900, 560, 150);
    PX(ctx, 'gor', 520, 1060, 1.9, { mouth: 'grin', brows: 'up', armR: 'point', armL: 'hip', talk: true, look: 1 }, t);
    PX(ctx, 'hit', 1420, 1060, 1.7, { mouth: lt > 2 ? 'smirk' : 'flat', brows: 'flat', armL: 'hip', dir: -1, look: -1 }, t);
    bubble(ctx, 'Leave it to\nmy air force!', 860, 270, 640, 450, pop(lt, 0.25), { px: 66 });
    if (lt > 1.5) { const k = clamp((lt - 1.5) / 2); for (let i = 0; i < 3; i++) fighter(ctx, lerp(-200, 2200, (k + i * 0.18) % 1), 120 + i * 50, 0.5, { col: LUFT, kind: 'stuka' }); }
  });
  fx('pop', at(L) + 0.25, { gain: 0.4 }); fx('whoosh', at(L) + 1.6, { gain: 0.25, dur: 1.4 }); }
// 8. spoiler: they couldn't
{ const L = 'Spoiler. They couldn', a = at(L, 'couldnt');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#9B9384', '#6f675a', { fy: 880, stripes: true });
    PX(ctx, 'gor', 760, 1060, 2.0, { mouth: t > a ? 'wavy' : 'grin', brows: t > a ? 'worry' : 'up', sweat: t > a, armR: 'hip', look: 1 }, t);
    // a model plane drooping off its string
    const d = clamp((t - a) / 0.6); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1350, 0); ctx.lineTo(1350, 300 + d * 120); ctx.stroke(); fighter(ctx, 1350, 320 + d * 120, 0.9, { col: LUFT, kind: 'me109', rot: d * 1.2 });
    // SPOILER ribbon
    ctx.save(); ctx.translate(960, 150); ctx.rotate(-0.04); inkStyle(ctx, 10); ctx.fillStyle = C.red; rr(ctx, -440, -70, 880, 140, 14); ctx.fill(); ctx.stroke(); txt(ctx, 'SPOILER ALERT', 0, 6, 92, { c: C.white }); ctx.restore();
    big(ctx, 'NOPE.', 1400, 760, 150, pop(t, a), { c: C.paper });
    cross(ctx, 1350, 400, 120, win(t, a, a + 0.4));
  }, { punch: a - at(L) + 0.1 });
  fx('stamp', at(L) + 0.1, { gain: 0.5 }); fx('error', a, { gain: 0.35 }); }
// 9. three days changed everything: calendar
{ const L = 'Whatever the reason';
  sc(L, (ctx, t, lt) => {
    room(ctx, '#C9C3B0', '#8f8a7c', { fy: 900 });
    const days = ['24', '25', '26', '27'];
    for (let i = 3; i >= 0; i--) { const f = i === 3 ? 0 : clamp((lt - 0.4 - i * 0.7) / 0.5); if (f >= 1 && i < 3) continue; ctx.save(); ctx.translate(960 + f * 700, 560 - f * 300 + f * f * 500); ctx.rotate(f * 1.2); inkStyle(ctx, 9); ctx.fillStyle = C.white; rr(ctx, -260, -300, 520, 600, 16); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.red; rr(ctx, -260, -300, 520, 140, 16); ctx.fill(); ctx.stroke(); txt(ctx, 'MAY 1940', 0, -228, 60, { c: C.white }); txt(ctx, days[i], 0, 60, 280, { c: C.ink }); ctx.restore(); }
    big(ctx, 'GAME-CHANGER', 960, 150, 110, pop(t, at(L, 'changed')), { c: C.gold });
  });
  for (let i = 0; i < 3; i++) fx('paper', at(L) + 0.4 + i * 0.7, { gain: 0.45 }); fx('impact', at(L, 'changed'), { gain: 0.35 }); }
// 10. dig in around Dunkirk: perimeter
{ const L = 'The Allies used them to dig in';
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'channel', C4DUNK, () => ({ labels: [[2.1, 51.25, 'NORTH SEA', 40]], cities: ['dunkirk'], lines: [{ pts: C4PERIM, col: C.red, w: 12, dash: [26, 16], p: win(lt, 0.8, 2.8) }] }), (cam) => {
      C4PERIM.forEach((q, i) => { if (lt > 1 + i * 0.35) counter(ctx, cam, q[0], q[1] - 0.012, i % 2 ? C.blue : C4KHAKI, 1.1, 'inf'); });
    });
    big(ctx, 'THE PERIMETER', 960, 150, 100, pop(lt, 1.2), { c: C.paper });
  });
  fx('stroke', at('The Allies used them') + 0.8, { material: 'marker', gain: 0.45, dur: 2 }); }
// 11. rearguards held the line; some captured (calm)
{ const L = 'French and British rearguards', a = at(L, 'captured');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, C4DUNK, { lon: 2.45, lat: 51.0, z: 900 }, () => ({ cities: ['dunkirk'], lines: [{ pts: C4PERIM, col: C.red, w: 12, dash: [26, 16] }] }), (cam) => {
      // German counters waiting outside
      [[2.15, 50.86], [2.4, 50.84], [2.62, 50.9], [2.8, 51.0]].forEach((q) => counter(ctx, cam, q[0], q[1], C.slate, 1.1, 'arm'));
      // rearguard counters: some stay grey (captured) while the arrows behind them run to the beach
      C4PERIM.forEach((q, i) => { const cap_ = i % 2 === 0 && t > a; counter(ctx, cam, q[0], q[1] - 0.012, cap_ ? C.grey : (i % 2 ? C.blue : C4KHAKI), 1.1, 'inf', cap_ ? 0.75 : 1); });
      for (let i = 0; i < 3; i++) mapArrow(ctx, cam, [[[2.22, 2.53, 2.66][i], 50.96], [[2.22, 2.53, 2.66][i] + 0.02, 51.0], [[2.22, 2.53, 2.66][i] + 0.05, 51.05]], win(t, a + 0.4 + i * 0.2, a + 1.4 + i * 0.2), C.gold, 22);
    });
    tag(ctx, 'THE REARGUARD', 360, 170, { px: 46, col: C.ink });
    cap(ctx, 'They stayed, so others could go', win(t, a + 0.3, a + 0.8));
  }, { quiet: true });
}
// 12. Operation Dynamo
{ const L = 'And on May the twenty sixth', a = at(L, 'dynamo');
  sc(L, (ctx, t, lt) => {
    // tunnel room under Dover Castle
    ctx.fillStyle = '#7f7868'; ctx.fillRect(0, 0, VW, VH); ctx.fillStyle = '#6a6455'; ctx.beginPath(); ctx.moveTo(0, 860); ctx.lineTo(0, 300); ctx.quadraticCurveTo(960, -160, VW, 300); ctx.lineTo(VW, 860); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#5a5446'; ctx.fillRect(0, 860, VW, 220);
    for (let i = 0; i < 4; i++) { const lx = 300 + i * 440, sw_ = Math.sin(t * 1.3 + i) * 6; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx + sw_, 120); ctx.stroke(); ctx.fillStyle = '#E8C77A'; ctx.beginPath(); ctx.arc(lx + sw_, 132, 16, 0, TAU); ctx.fill(); }
    // wall chart of the Channel
    ctx.save(); ctx.translate(1340, 430); inkStyle(ctx, 8); ctx.fillStyle = '#B4C1BC'; rr(ctx, -330, -210, 660, 420, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.land; ctx.beginPath(); ctx.moveTo(-330, -210); ctx.lineTo(-40, -210); ctx.quadraticCurveTo(-120, -60, -330, -30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(330, 210); ctx.lineTo(-200, 210); ctx.quadraticCurveTo(0, 60, 330, 20); ctx.closePath(); ctx.fill(); ctx.stroke(); txt(ctx, 'DOVER', -200, -150, 34, { c: C.ink }); txt(ctx, 'DUNKIRK', 180, 160, 34, { c: C.ink }); ctx.setLineDash([16, 12]); ctx.strokeStyle = C.red; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-150, -110); ctx.quadraticCurveTo(40, -40, 150, 110); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    PX(ctx, 'adm', 560, 1060, 1.9, { mouth: 'flat', brows: 'angry', armR: 'point', look: 1, talk: t < a }, t);
    chip(ctx, '26 MAY 1940', pop(lt, 0.2), { col: C.slate });
    stamp(ctx, 'OPERATION DYNAMO', 960, 860, win(t, a - 0.1, a + 0.15), { px: 110, fill: 'rgba(234,223,200,0.9)' });
    cap(ctx, 'Run from tunnels under Dover Castle', win(lt, 0.8, 1.2), { y: 1000 });
  }, { punch: a - at(L) + 0.1 });
  fx('stamp', a, { gain: 0.6 }); fx('riser', at(L), { gain: 0.25, dur: 2.5 }); }
// 13. plan: as many as possible
{ const L = 'The plan was to bring home';
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 1.85, lat: 51.1, z: 560 }, { lon: 1.85, lat: 51.1, z: 700 }, () => ({ labels: [[0.9, 51.32, 'ENGLAND', 40], [2.75, 50.95, 'FRANCE', 40]], cities: [['dover', 'Dover', -1], 'dunkirk'] }), (cam) => {
      for (let i = 0; i < 3; i++) { const p = ((lt * 0.45 + i / 3) % 1); mapArrow(ctx, cam, [[2.3, 51.1 + i * 0.05], [1.9, 51.22 + i * 0.04], [1.45, 51.12 + i * 0.05]], p * 1.3, C.dusk, 26); }
    });
    big(ctx, 'BRING THEM HOME', 960, 160, 110, pop(lt, 0.2), { c: C.paper });
    cap(ctx, 'As many as you can', win(t, at(L, 'many'), at(L, 'many') + 0.4), { px: 50 });
  });
  fx('whoosh', at(L) + 0.3, { gain: 0.25, dur: 1.4 }); }
// 14. the government's hope: 45,000
{ const L = "And the government's hope?", a = at('Maybe forty five thousand.', 'forty');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#C9C3B0', '#8f8a7c', { fy: 880, panel: '#aaa48f' });
    // chalkboard
    inkStyle(ctx, 10); ctx.fillStyle = '#6b4a2f'; rr(ctx, 840, 160, 920, 560, 14); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3e4a42'; rr(ctx, 870, 190, 860, 500, 8); ctx.fill();
    txt(ctx, 'WE HOPE TO SAVE:', 1300, 280, 56, { f: F.kal, w: 700, c: C.white });
    if (t > a - 0.1) { const v = 45000 * eout(clamp((t - a + 0.1) / 1.0)); txt(ctx, Math.round(v).toLocaleString('en-GB'), 1300, 480, 170, { f: F.kal, w: 700, c: C.gold }); } else txt(ctx, '?', 1300, 480, 200, { f: F.kal, w: 700, c: C.white, a: 0.6 + 0.4 * Math.sin(t * 5) });
    PX(ctx, 'min', 440, 1060, 1.9, { mouth: t > a ? 'smile' : 'flat', brows: 'worry', armR: 'point', look: 1 }, t);
    tag(ctx, 'THE OPTIMISTS', 440, 980, { px: 40 });
  });
  for (let i = 0; i < 8; i++) fx('tick', a + i * 0.12, { gain: 0.25, minor: true }); fx('ding', a + 1.0, { gain: 0.3, f: 'E5' }); }
// 15. out of hundreds of thousands
{ const L = "That's it. Out of hundreds", a = at(L, 'hundreds');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#55606b', '#3b4650');
    const cols = 34, rows = 11; inkStyle(ctx, 2.5);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const hi = c < 4; const show = hi || t > a - 0.3 + (c / cols) * 0.8; if (!show) continue; const x = 140 + c * 49 + (r % 2) * 20, y = 330 + r * 58 + Math.sin(t * 3 + c * 0.7 + r) * 3; c4head(ctx, x, y, 15, null, hi ? C.gold : '#8a8f8a'); }
    inkStyle(ctx, 8); ctx.strokeStyle = C.gold; rr(ctx, 110, 290, 220, 680, 20); ctx.stroke();
    txt(ctx, '45,000', 220, 240, 60, { c: C.gold, st: C.ink, sw: 12 });
    big(ctx, '...THAT\'S IT?', 1150, 170, 110, pop(lt, 0.15), { c: C.paper });
    txt(ctx, 'everyone else trapped', 1150, 1020, 56, { f: F.kal, w: 700, c: C.paper, a: win(t, a, a + 0.5) });
  });
  fx('error', at(L) + 0.15, { gain: 0.25 }); fx('riser', a - 0.3, { gain: 0.2, dur: 1 }); }
// 16. Dunkirk had a problem: long, shallow beach
{ const L = 'Now, Dunkirk had a problem.', a = at('The beaches are long', 'long'), b = at('The beaches are long', 'shallow');
  sc(L, (ctx, t, lt) => {
    c4shore(ctx, t, { hz: 520, by: 760 });
    ship(ctx, 1500, 560, 0.45, { col: '#5d6670' }); ship(ctx, 1150, 545, 0.32, { col: '#5d6670' });
    for (let i = 0; i < 14; i++) PX(ctx, 'bsol', 120 + i * 130, 1000 + (i % 2) * 30, 0.5, { mouth: 'flat', seed: i, dir: i % 3 ? 1 : -1 }, t + i);
    big(ctx, 'PROBLEM', 960, 170, 130, pop(lt, 0.15), { c: C.red });
    if (t > a - 0.2) { const p = win(t, a - 0.1, a + 0.6); arrow(ctx, 960, 700, 960 - 860 * p, 700, 1, C.ink, 14); arrow(ctx, 960, 700, 960 + 860 * p, 700, 1, C.ink, 14); txt(ctx, 'MILES OF SAND', 960, 640, 56, { c: C.paper, st: C.ink, sw: 12, a: p }); }
    if (t > b - 0.2) txt(ctx, 'ankle-deep for ages', 960, 360, 60, { f: F.kal, w: 700, c: C.ink, st: C.paper, sw: 12, a: win(t, b, b + 0.4) });
  });
  fx('error', at(L) + 0.2, { gain: 0.3 }); fx('whoosh', a, { gain: 0.25 }); }
// 17. big ships couldn't get near the shore: cross-section
{ const L = "so big ships couldn't", a = at(L, 'shore');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#AEBCC0', bot: '#DAD3C0', h: 520 });
    // water body
    ctx.fillStyle = '#8FA6A8'; ctx.fillRect(0, 520, VW, VH - 520);
    // gently sloping sea bed
    inkStyle(ctx, 8); ctx.fillStyle = '#D8C89F'; ctx.beginPath(); ctx.moveTo(0, 480); ctx.lineTo(260, 520); ctx.quadraticCurveTo(1000, 640, VW, 760); ctx.lineTo(VW, VH); ctx.lineTo(0, VH); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 5; for (let i = 0; i < 8; i++) { const x = ((i * 260 + t * 40) % VW); ctx.beginPath(); ctx.moveTo(x, 520); ctx.quadraticCurveTo(x + 30, 510, x + 60, 520); ctx.stroke(); }
    // the destroyer tries to come in and grounds
    const k = eout(win(lt, 0, 1.6)), bump = t > a ? Math.sin((t - a) * 18) * 4 * Math.exp(-(t - a) * 2) : 0; const sx = lerp(1700, 1380, k) + bump;
    ship(ctx, sx, 540, 1.0, { col: '#5d6670' });
    ctx.fillStyle = 'rgba(93,102,112,0.55)'; ctx.beginPath(); ctx.moveTo(sx - 260, 552); ctx.lineTo(sx + 250, 552); ctx.lineTo(sx + 200, 640); ctx.lineTo(sx - 220, 640); ctx.closePath(); ctx.fill();
    // depth ruler
    ctx.save(); ctx.setLineDash([18, 12]); ctx.strokeStyle = C.red; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(sx - 280, 520); ctx.lineTo(sx - 280, 655); ctx.stroke(); ctx.restore();
    txt(ctx, 'TOO SHALLOW!', 900, 400, 80, { c: C.red, st: C.paper, sw: 14, a: pop(t, a - 0.2) });
    PX(ctx, 'bsol', 180, 520, 0.55, { mouth: 'o', armR: 'wave', waveR: true }, t);
    txt(ctx, 'the beach', 200, 300, 50, { f: F.kal, w: 700, c: C.ink });
  });
  fx('thud', a, { gain: 0.5, f: 60 }); fx('error', a + 0.1, { gain: 0.25 }); }
// 18. queues into the sea
{ const L = 'Soldiers stood in queues', a = at(L, 'shoulders');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#AEBCC0', bot: '#DAD3C0', h: 560 });
    ctx.fillStyle = '#8FA6A8'; ctx.fillRect(0, 520, VW, VH);
    const bed = (x) => x < 560 ? 860 : 860 + (x - 560) * 0.16;
    // sand
    inkStyle(ctx, 8); ctx.fillStyle = '#D8C89F'; ctx.beginPath(); ctx.moveTo(0, 860); ctx.lineTo(560, 860); for (let x = 560; x <= VW; x += 40) ctx.lineTo(x, bed(x) + 10); ctx.lineTo(VW, VH); ctx.lineTo(0, VH); ctx.closePath(); ctx.fill(); ctx.stroke();
    // two queues of soldiers walking into the water
    for (let q = 0; q < 2; q++) for (let i = 0; i < 12; i++) { const x = 1640 - i * 120 - q * 50 + Math.sin(t * 0.8 + i) * 4; PX(ctx, 'bsol', x, bed(x) + 30 * q, 0.62, { mouth: 'flat', brows: i < 3 ? 'worry' : 'flat', armR: i < 2 ? 'up' : 'down', seed: i + q * 20, noShadow: x > 560 }, t + i * 0.3); }
    // water surface over the deep part
    ctx.fillStyle = 'rgba(111,140,145,0.78)'; ctx.beginPath(); ctx.moveTo(560, 860); for (let x = 560; x <= VW; x += 30) ctx.lineTo(x, 856 + Math.sin(x * 0.03 + t * 2) * 6); ctx.lineTo(VW, VH); ctx.lineTo(560, VH); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 5; ctx.beginPath(); for (let x = 560; x <= VW; x += 30) ctx.lineTo(x, 856 + Math.sin(x * 0.03 + t * 2) * 6); ctx.stroke();
    // the boat they're waiting for (far right)
    boat(ctx, 1830 - Math.sin(t * 0.5) * 20, 850, 0.9, { col: '#5d7a8c', men: 2 });
    txt(ctx, 'THE QUEUE', 600, 200, 90, { c: C.paper, st: C.ink, sw: 16, a: win(lt, 0.1, 0.4) });
    if (t > a - 0.2) txt(ctx, 'up to here', 1560, 600, 60, { f: F.kal, w: 700, c: C.ink, st: C.paper, sw: 12, a: win(t, a - 0.1, a + 0.3) });
  });
  fx('whoosh', at(L) + 0.2, { gain: 0.2, dur: 1.5 }); fx('pop', a, { gain: 0.3 }); }
// 19. call for small boats
{ const L = 'So the navy put out a call';
  sc(L, (ctx, t, lt) => {
    room(ctx, '#A9A08A', '#6f6754', { fy: 880, stripes: true });
    radio(ctx, 1460, 860, 1.6, t, true);
    PX(ctx, 'adm', 520, 1060, 1.8, { mouth: 'shout', brows: 'up', armR: 'up', armL: 'hip', talk: true, look: 1 }, t);
    sheet(ctx, 1040, 420, 520, 560, { k: pop(lt, 0.3), rot: 0.04, title: ['WANTED'], tpx: 90, body: ['small boats', 'of any kind', 'ANYTHING', 'THAT FLOATS'], bpx: 58, pad: 70 });
  });
  fx('paper', at(L) + 0.3, { gain: 0.45 }); fx('bell', at(L) + 0.1, { gain: 0.25 }); }
// 20. montage of little ships
{ const L = 'Fishing boats. Ferries.', w = ['fishing', 'ferries', 'paddle', 'lifeboats', 'private'].map((x) => at(L, x));
  sc(L, (ctx, t, lt) => {
    c4shore(ctx, t, { hz: 420, by: false, top: '#B4C3C6' });
    const names = ['FISHING BOAT', 'FERRY', 'PADDLE STEAMER', 'LIFEBOAT', 'YACHT'];
    const xs = [260, 620, 1000, 1360, 1680];
    for (let i = 0; i < 5; i++) { const p = pop(t, w[i] - 0.15); if (p <= 0) continue; const dx = (1 - eout(clamp(p))) * 400 + Math.sin(t * 0.7 + i) * 10, y = 700 + (i % 2) * 190; ctx.save(); ctx.translate(dx, 0);
      if (i === 0) boat(ctx, xs[i], y, 1.5, { col: '#A4573E', men: 0 }); else if (i === 1) c4ferry(ctx, xs[i], y, 0.9); else if (i === 2) c4paddle(ctx, xs[i], y, 1.1); else if (i === 3) boat(ctx, xs[i], y, 1.4, { col: '#3f5a8a', stripe: C.dusk, cab: C.dusk }); else boat(ctx, xs[i], y, 1.4, { col: C.white, kind: 'sail', stripe: C.blue });
      ctx.restore(); tag(ctx, names[i], xs[i], y + 90, { px: 40, col: C.slate, rot: 0 }); }
    big(ctx, 'ANY BOAT WILL DO', 960, 170, 100, pop(lt, 0.1), { c: C.paper });
  });
  w.forEach((x) => fx('pop', x - 0.15, { gain: 0.4 })); }
// 21. the Little Ships crossing (map)
{ const L = 'The Little Ships of Dunkirk.';
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 1.85, lat: 51.15, z: 820 }, { lon: 1.85, lat: 51.12, z: 900 }, () => ({ labels: [[0.95, 51.15, 'ENGLAND', 40], [2.0, 50.86, 'FRANCE', 40]], cities: [['dover', 'Dover', -1], 'dunkirk'] }), (cam) => {
      const r = H.rng(5); for (let i = 0; i < 46; i++) { const src = r() < 0.5 ? [1.4, 51.15] : [1.45, 51.35], sp = 0.08 + r() * 0.06, u = (r() + t * sp) % 1, dir = r() < 0.6 ? 1 : -1, uu = dir > 0 ? u : 1 - u; const lon = lerp(src[0], 2.3 + r() * 0.25, uu), lat = lerp(src[1], 51.06 + r() * 0.04, uu) + Math.sin(uu * Math.PI) * 0.06 * (r() - 0.3); const q = proj(cam, lon, lat); c4dot(ctx, q[0], q[1], 2.0, ['#A4573E', '#5d7a8c', '#C9A24C', C.white, '#6B7A4B'][i % 5], dir > 0 ? 0.15 : Math.PI + 0.15); }
    });
    big(ctx, 'THE LITTLE SHIPS', 960, 170, 120, pop(lt, 0.1), { c: C.gold });
  });
  fx('whoosh', at(L), { gain: 0.3, dur: 1.2 }); fx('ding', at(L) + 0.2, { gain: 0.25, f: 'C6' }); }
// 22. shuttle from beach to big ships
{ const L = 'Little ships carried men';
  sc(L, (ctx, t, lt) => {
    c4shore(ctx, t, { hz: 520, by: false });
    inkStyle(ctx, 8); ctx.fillStyle = '#D8C89F'; ctx.beginPath(); ctx.moveTo(0, 620); ctx.quadraticCurveTo(250, 640, 420, VH); ctx.lineTo(0, VH); ctx.closePath(); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 5; i++) PX(ctx, 'bsol', 60 + i * 60, 720 + i * 60, 0.45, { mouth: 'flat', seed: i }, t + i);
    ship(ctx, 1520, 720, 1.25, { col: '#5d6670', flag: C.dusk });
    for (let i = 0; i < 3; i++) { const ph = (lt * 0.22 + i / 3) % 1, out = ph < 0.5, u = out ? eio(ph * 2) : eio((1 - ph) * 2), x = lerp(430, 1180, u), y = 820 + i * 80; boat(ctx, x, y, 1.05, { col: ['#A4573E', '#C9A24C', '#6B7A4B'][i], men: out ? 4 : 0, flip: !out }); }
    txt(ctx, 'there...', 700, 300, 60, { f: F.kal, w: 700, c: C.ink, a: win(lt, 0.4, 0.8) }); txt(ctx, '...and back again', 1220, 380, 60, { f: F.kal, w: 700, c: C.ink, a: win(lt, 1.6, 2.0) });
  });
  fx('whoosh', at(L) + 0.3, { gain: 0.2 }); }
// 23. smallest under five metres
{ const L = 'The smallest one we know of', a = at(L, 'five');
  sc(L, (ctx, t, lt) => {
    c4shore(ctx, t, { hz: 560, by: false });
    c4row(ctx, 960, 840, 2.2, { men: 2 });
    // tape measure
    if (t > a - 0.3) { const p = eout(win(t, a - 0.3, a + 0.4)); inkStyle(ctx, 6); ctx.fillStyle = C.gold; rr(ctx, 720, 920, 480 * p, 40, 6); ctx.fill(); ctx.stroke(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; for (let x = 730; x < 720 + 480 * p; x += 24) { ctx.beginPath(); ctx.moveTo(x, 920); ctx.lineTo(x, 935 + ((x / 24) % 2 ? 0 : 10)); ctx.stroke(); } ctx.fillStyle = C.grey; inkStyle(ctx, 6); rr(ctx, 650, 900, 80, 80, 14); ctx.fill(); ctx.stroke(); big(ctx, 'UNDER 5 M', 960, 1010, 70, pop(t, a + 0.2), { c: C.gold }); }
    big(ctx, 'THE SMALLEST', 960, 200, 120, pop(lt, 0.1), { c: C.paper });
    cap(ctx, 'An open fishing boat called Tamzine', win(lt, 1.6, 2.0), { y: 340 });
  });
  fx('roller', a - 0.3, { gain: 0.4, dur: 0.6 }); }
// 24. rowing boat with ambition
{ const L = 'Basically a rowing boat';
  sc(L, (ctx, t, lt) => {
    c4shore(ctx, t, { hz: 520, by: false });
    ship(ctx, 1380, 820, 2.0, { col: '#5d6670' });
    const x = 560 + Math.sin(t * 1.2) * 20; c4row(ctx, x, 880, 1.7, { face: true, flag: C.dusk });
    // speed lines
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 6; for (let i = 0; i < 4; i++) { const ph = (t * 2 + i / 4) % 1; ctx.beginPath(); ctx.moveTo(x - 200 - ph * 160, 860 + i * 16); ctx.lineTo(x - 260 - ph * 160, 860 + i * 16); ctx.stroke(); }
    tag(ctx, 'SIZE: TINY', 560, 640, { px: 44, col: C.slate }); tag(ctx, 'AMBITION: HUGE', 560, 720, { px: 44, col: C.red });
  });
  fx('slap', at(L) + 0.3, { gain: 0.3 }); fx('sparkle', at(L, 'ambition'), { gain: 0.35 }); }
// 25. the forgotten part
{ const L = "But here's the part";
  sc(L, (ctx, t, lt) => {
    room(ctx, '#8E8676', '#5f574a', { fy: 900 });
    // filing cabinet with a drawer sliding out
    inkStyle(ctx, 9); ctx.fillStyle = '#7C8B99'; rr(ctx, 560, 240, 520, 700, 10); ctx.fill(); ctx.stroke(); for (let i = 0; i < 3; i++) { rr(ctx, 590, 270 + i * 225, 460, 200, 8); ctx.stroke(); ctx.fillStyle = C.ink; rr(ctx, 770, 350 + i * 225, 100, 20, 8); ctx.fill(); ctx.fillStyle = '#7C8B99'; }
    const k = eout(win(lt, 0.2, 1.0)); ctx.fillStyle = '#8f9ba6'; rr(ctx, 590 + k * 420, 270, 460, 200, 8); ctx.fill(); ctx.stroke();
    // folder popping out
    const p = pop(lt, 1.0); if (p > 0) { ctx.save(); ctx.translate(1440, 640 - p * 40); ctx.scale(p, p); ctx.rotate(0.06); ctx.fillStyle = '#D2A84C'; rr(ctx, -200, -130, 400, 260, 10); ctx.fill(); ctx.stroke(); txt(ctx, 'FORGOTTEN', 0, -30, 54, { c: C.ink }); txt(ctx, 'FILE', 0, 40, 54, { c: C.ink }); ctx.restore(); }
    // dust
    for (let i = 0; i < 12; i++) { const ph = (t * 0.4 + i / 12) % 1; ctx.fillStyle = `rgba(220,210,190,${0.6 * (1 - ph)})`; ctx.beginPath(); ctx.arc(1100 + Math.sin(i * 2.1) * 200 + ph * 80, 380 - ph * 200, 18 + ph * 40, 0, TAU); ctx.fill(); }
    big(ctx, 'PLOT TWIST', 960, 140, 110, pop(lt, 0.1), { c: C.gold });
  });
  fx('slap', at("But here's the part") + 0.2, { gain: 0.3 }); fx('pop', at("But here's the part") + 1.0, { gain: 0.4 }); }
// 26. most didn't leave from the beach
{ const L = "Most soldiers didn't leave";
  sc(L, (ctx, t, lt) => {
    c4shore(ctx, t, { hz: 500, by: 760 });
    for (let i = 0; i < 5; i++) PX(ctx, 'bsol', 140 + i * 170, 1030, 0.8, { mouth: 'flat', seed: i }, t);
    // harbour on the right
    inkStyle(ctx, 7); ctx.fillStyle = '#9a9488'; ctx.fillRect(1260, 560, 660, 200); ctx.strokeRect(1260, 560, 660, 200); for (let i = 0; i < 5; i++) { ctx.fillStyle = '#B8AE9C'; ctx.fillRect(1290 + i * 125, 450 - (i % 2) * 40, 100, 110 + (i % 2) * 40); ctx.strokeRect(1290 + i * 125, 450 - (i % 2) * 40, 100, 110 + (i % 2) * 40); }
    cross(ctx, 520, 760, 220, win(lt, 0.6, 1.1));
    arrow(ctx, 760, 420, 1380, 420, win(lt, 1.0, 1.6), C.gold, 30);
    txt(ctx, 'not here', 520, 400, 70, { f: F.kal, w: 700, c: C.red, st: C.paper, sw: 12, a: win(lt, 0.8, 1.2) });
    txt(ctx, 'HERE', 1590, 360, 90, { c: C.gold, st: C.ink, sw: 16, a: pop(lt, 1.5) });
  });
  fx('error', at("Most soldiers didn't leave") + 0.7, { gain: 0.3 }); fx('whoosh', at("Most soldiers didn't leave") + 1.0, { gain: 0.3 }); }
// 27. the East Mole
{ const L = 'They left from a long, thin breakwater', a = at(L, 'mole');
  sc(L, (ctx, t, lt) => {
    // bird's-eye harbour view
    ctx.fillStyle = '#9DB0AE'; ctx.fillRect(0, 0, VW, VH);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4; for (let i = 0; i < 40; i++) { const x = (i * 197 + t * 20) % VW, y = (i * 113) % VH; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 15, y - 8, x + 30, y); ctx.stroke(); }
    inkStyle(ctx, 8); ctx.fillStyle = C.land; ctx.beginPath(); ctx.moveTo(0, 820); ctx.lineTo(VW, 760); ctx.lineTo(VW, VH); ctx.lineTo(0, VH); ctx.closePath(); ctx.fill(); ctx.stroke();
    // town blocks
    for (let i = 0; i < 9; i++) { ctx.fillStyle = '#B8AE9C'; ctx.fillRect(200 + i * 160, 860 + (i % 3) * 30, 110, 80); ctx.strokeRect(200 + i * 160, 860 + (i % 3) * 30, 110, 80); }
    // the mole: long thin line out to sea, drawn growing
    const p = eout(win(lt, 0.1, 1.2)); ctx.fillStyle = '#C9C0AE'; ctx.save(); ctx.translate(820, 800); ctx.rotate(-0.42); rr(ctx, 0, -14, 1200 * p, 28, 8); ctx.fill(); ctx.stroke(); ctx.restore();
    // west breakwater short
    ctx.save(); ctx.translate(560, 810); ctx.rotate(-0.6); rr(ctx, 0, -12, 360, 24, 8); ctx.fill(); ctx.stroke(); ctx.restore();
    // destroyers alongside
    if (p > 0.8) { ship(ctx, 1500, 450, 0.55, { col: '#5d6670' }); ship(ctx, 1200, 600, 0.5, { col: '#5d6670', flip: true }); }
    tag(ctx, 'THE EAST MOLE', 560, 260, { px: 60, col: C.red });
    if (t > a) { txt(ctx, 'about 1.3 km long', 560, 360, 50, { f: F.kal, w: 700, c: C.ink, st: C.paper, sw: 10, a: win(t, a, a + 0.4) }); }
    tag(ctx, 'DUNKIRK', 300, 1010, { px: 44, col: C.slate });
  });
  fx('stroke', at('They left from a long') + 0.1, { material: 'marker', gain: 0.4, dur: 1.1 }); fx('pop', a, { gain: 0.4 }); }
// 28. single file onto destroyers
{ const L = 'Soldiers walked along it in single file', a = at(L, 'fire'), b = at(L, 'destroyers');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#A9B6BA', bot: '#D4CDBB', h: 640, cc: 'rgba(240,240,240,0.5)' });
    sea(ctx, 620, t, { top: '#7f989b', bot: '#5f7779' });
    // the mole: wooden walkway on piles
    inkStyle(ctx, 7); ctx.fillStyle = '#7a6448'; for (let x = 20; x < 1300; x += 110) { ctx.fillRect(x, 820, 22, 260); ctx.strokeRect(x, 820, 22, 260); }
    ctx.fillStyle = '#A88A62'; ctx.fillRect(0, 790, 1320, 40); ctx.strokeRect(-10, 790, 1330, 40);
    // destroyer alongside
    ship(ctx, 1560, 820, 1.35, { col: '#5d6670', flag: C.dusk });
    // soldiers in single file
    for (let i = 0; i < 9; i++) { const x = ((i * 140 + lt * 60) % 1260); PX(ctx, 'bsol', x, 800, 0.62, { walk: true, mouth: 'flat', seed: i }, t + i * 0.3); }
    // gangplank + soldier climbing
    inkStyle(ctx, 6); ctx.fillStyle = '#8a6d45'; ctx.save(); ctx.translate(1280, 800); ctx.rotate(-0.2); ctx.fillRect(0, -10, 150, 18); ctx.strokeRect(0, -10, 150, 18); ctx.restore();
    // splashes far off (under fire, nobody hit)
    if (t > a - 0.2) for (let i = 0; i < 3; i++) { const ph = ((t - a) * 0.8 + i / 3) % 1, x = 300 + i * 420, y = 660; ctx.fillStyle = `rgba(240,245,245,${0.8 * (1 - ph)})`; ctx.beginPath(); ctx.moveTo(x - 30, y); ctx.quadraticCurveTo(x, y - 160 * Math.sin(ph * Math.PI), x + 30, y); ctx.closePath(); ctx.fill(); }
    txt(ctx, 'SINGLE FILE', 600, 200, 90, { c: C.paper, st: C.ink, sw: 16, a: win(lt, 0.1, 0.4) });
    if (t > b - 0.3) txt(ctx, 'all aboard!', 1560, 360, 64, { f: F.kal, w: 700, c: C.ink, st: C.paper, sw: 12, a: pop(t, b - 0.1) });
  });
  fx('thud', a, { gain: 0.3, f: 60 }); fx('thud', a + 0.7, { gain: 0.25, f: 70 }); fx('ding', b, { gain: 0.25, f: 'G5' }); }
// 29. German air attacks day after day
{ const L = 'The German air force attacked day after day.', a = at(L, 'day');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#9FAAB0', bot: '#D0C9B8', h: 640 });
    sea(ctx, 600, t, { top: '#7f989b', bot: '#5f7779' });
    ship(ctx, 700, 800, 0.9, { col: '#5d6670' }); ship(ctx, 1450, 860, 0.8, { col: '#5d6670', flip: true }); boat(ctx, 1100, 760, 0.7, { col: '#A4573E' });
    for (let i = 0; i < 3; i++) { const u = (lt * 0.25 + i / 3) % 1; fighter(ctx, lerp(2100, -200, u), 140 + i * 90 + Math.sin(u * 6) * 20, 0.8, { col: LUFT, kind: 'stuka', flip: true, rot: 0.1 }); }
    for (let i = 0; i < 4; i++) { const ph = (t * 0.7 + i / 4) % 1, x = 400 + i * 380, y = 700 + (i % 2) * 120; ctx.fillStyle = `rgba(240,245,245,${0.85 * (1 - ph)})`; ctx.beginPath(); ctx.moveTo(x - 40, y); ctx.quadraticCurveTo(x, y - 220 * Math.sin(ph * Math.PI), x + 40, y); ctx.closePath(); ctx.fill(); }
    const days = ['27 MAY', '28 MAY', '29 MAY', '30 MAY', '31 MAY', '1 JUNE']; const di = Math.min(5, Math.floor(clamp((t - a) / 1.6) * 6)); chip(ctx, days[Math.max(0, di)], 1, { col: C.slate });
    big(ctx, 'AGAIN. AND AGAIN.', 1100, 1000, 80, pop(t, a), { c: C.paper });
  });
  fx('whoosh', at('The German air force attacked') + 0.2, { gain: 0.35, dur: 1.5 }); for (let i = 0; i < 4; i++) fx('thud', at('The German air force attacked') + 0.6 + i * 0.6, { gain: 0.25, f: 60, minor: true }); }
// 30. weather + smoke hid the harbour
{ const L = 'But the weather helped.', a = at(L, 'low'), b = at(L, 'smoke');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#8f989c', bot: '#C8C1B0', h: 640 });
    sea(ctx, 620, t, { top: '#7f989b', bot: '#5f7779' });
    // harbour + oil tanks
    inkStyle(ctx, 7); ctx.fillStyle = '#9a9488'; ctx.fillRect(0, 640, 900, 440); ctx.strokeRect(-10, 640, 910, 450); for (let i = 0; i < 4; i++) { ctx.fillStyle = '#B8AE9C'; ctx.fillRect(80 + i * 200, 520, 150, 130); ctx.strokeRect(80 + i * 200, 520, 150, 130); ctx.beginPath(); ctx.ellipse(155 + i * 200, 520, 75, 18, 0, 0, TAU); ctx.fill(); ctx.stroke(); }
    ship(ctx, 1300, 800, 0.9, { col: '#5d6670' });
    if (t > b - 0.3) smokeCols(ctx, t, [150, 450, 700], 520, { c: '40,40,40' });
    // low cloud deck rolling in
    const k = eout(win(t, a - 0.3, a + 1.2)); ctx.fillStyle = 'rgba(200,204,206,0.92)'; for (let i = 0; i < 9; i++) { const x = lerp(-900, 0, k) + i * 260 + Math.sin(t * 0.5 + i) * 20; ctx.beginPath(); ctx.ellipse(x, 180 + (i % 2) * 40, 230, 90, 0, 0, TAU); ctx.fill(); }
    fighter(ctx, 1500 + Math.sin(t) * 60, 100, 0.6, { col: LUFT, kind: 'me109', flip: true });
    big(ctx, '?', 1500, 230, 100, pop(t, b + 0.5), { c: C.gold });
    big(ctx, 'HIDDEN', 1300, 1000, 110, pop(t, b + 0.8), { c: C.paper });
  });
  fx('whoosh', a, { gain: 0.25, dur: 1.5 }); fx('pop', b + 0.5, { gain: 0.3 }); }
// 31. RAF above the clouds
{ const L = 'And above the clouds', a = at(L, 'raf');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#8FB0C8', '#BFD0D8');
    // dogfight above
    const f1 = (u) => [960 + Math.cos(u) * 600, 260 + Math.sin(u * 2) * 120];
    const u = t * 0.6; trail(ctx, f1, u - 0.9, u); const p1 = f1(u), p2 = f1(u + 0.35); fighter(ctx, p1[0], p1[1], 1.0, { kind: 'spit', flip: Math.sin(u) > 0, rot: 0 }); const p3 = f1(u - 0.7); fighter(ctx, p3[0], p3[1] + 60, 0.9, { col: LUFT, kind: 'me109', flip: Math.sin(u - 0.7) > 0 }); fighter(ctx, 960 + Math.sin(t * 0.8) * 500, 400, 0.85, { kind: 'hurri', flip: Math.cos(t * 0.8) < 0 });
    // cloud deck in the middle
    ctx.fillStyle = '#E6E8E6'; for (let i = 0; i < 12; i++) { const x = i * 180 + Math.sin(t * 0.3 + i) * 20; ctx.beginPath(); ctx.ellipse(x, 560 + (i % 2) * 30, 170, 80, 0, 0, TAU); ctx.fill(); } ctx.fillRect(0, 560, VW, 120);
    // the grey beach below
    ctx.fillStyle = '#8a8f8a'; ctx.fillRect(0, 680, VW, 400); ctx.fillStyle = '#C5B992'; ctx.fillRect(0, 900, VW, 180);
    for (let i = 0; i < 12; i++) PX(ctx, 'bsol', 100 + i * 155, 1040, 0.42, { mouth: 'flat', look: 0, seed: i }, t + i);
    tag(ctx, 'RAF UP HERE', 1550, 100, { px: 46, col: C.dusk });
    tag(ctx, 'CAN\'T SEE A THING', 960, 790, { px: 46, col: C.ink });
  });
  fx('whoosh', a, { gain: 0.35 }); fx('whoosh', a + 1.2, { gain: 0.25 }); }
// 32. where's the air force?
{ const L = 'Which is why so many soldiers', a = at(L, 'wheres');
  sc(L, (ctx, t, lt) => {
    c4shore(ctx, t, { hz: 560, by: 780, top: '#A7B3B8' });
    smokeCols(ctx, t, [100], 700, { c: '60,60,60' });
    PX(ctx, 'bsol', 820, 1080, 2.1, { mouth: t > a - 0.2 ? 'shout' : 'frown', brows: 'angry', armR: t > a - 0.2 ? 'up' : 'hip', armL: 'hip', look: -1 }, t);
    PX(ctx, 'bsol', 1500, 1040, 1.2, { mouth: 'frown', brows: 'worry', armR: 'shrug', armL: 'shrug', dir: -1, seed: 5 }, t);
    bubble(ctx, 'Oi! Where\'s\nthe RAF?!', 1240, 260, 980, 380, pop(t, a - 0.2), { px: 72 });
  });
  fx('pop', a - 0.2, { gain: 0.4 }); }
// 33. the count kept climbing: 68,000 in one day
{ const L = 'The count kept climbing.', a = at(L, 'sixty');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#7f7868', '#5a5446', { fy: 900 });
    // scoreboard
    inkStyle(ctx, 10); ctx.fillStyle = '#2f3136'; rr(ctx, 260, 160, 1400, 460, 18); ctx.fill(); ctx.stroke();
    txt(ctx, 'RESCUED SO FAR', 960, 240, 60, { c: C.gold });
    const v = lerp(30000, 260000, eio(clamp(lt / 3.6))); txt(ctx, Math.round(v).toLocaleString('en-GB'), 960, 430, 190, { c: C.white });
    if (t > a - 0.2) { const p = pop(t, a); ctx.save(); ctx.translate(1400, 760); ctx.rotate(-0.06); ctx.scale(p, p); inkStyle(ctx, 9); ctx.fillStyle = C.gold; rr(ctx, -340, -100, 680, 200, 16); ctx.fill(); ctx.stroke(); txt(ctx, 'BEST DAY:', 0, -40, 50, { c: C.ink }); txt(ctx, '68,000', 0, 40, 100, { c: C.ink }); ctx.restore(); }
    PX(ctx, 'waaf', 420, 1060, 1.3, { mouth: 'smile', brows: 'up', armR: 0.8 + Math.sin(t * 5) * 0.3, look: 1 }, t);
  });
  for (let i = 0; i < 14; i++) fx('tick', at('The count kept climbing.') + i * 0.25, { gain: 0.2, minor: true }); fx('ding', a + 0.1, { gain: 0.35, f: 'A5' }); }
// 34. Dynamo ends: 338,226
{ const L = 'When Dynamo ended', a = at('more than three hundred', 'three'), b = at('more than three hundred', 'thousand');
  sc(L, (ctx, t, lt) => {
    // Dover quay: soldiers coming ashore
    sky(ctx, t, { top: '#B4C3C6', bot: '#DCD6C2', h: 700 }); sea(ctx, 640, t);
    ship(ctx, 1400, 760, 1.2, { col: '#5d6670', flag: C.dusk });
    inkStyle(ctx, 7); ctx.fillStyle = '#9a9488'; ctx.fillRect(0, 820, VW, 260); ctx.strokeRect(-10, 820, VW + 20, 270);
    for (let i = 0; i < 10; i++) { const x = ((1100 - i * 130 - lt * 50) % 1300 + 1300) % 1300; PX(ctx, 'bsol', x, 1000, 0.6, { walk: true, mouth: 'smile', seed: i }, t + i * 0.2); }
    chip(ctx, '4 JUNE 1940', pop(lt, 0.2), { col: C.slate });
    const v = t < a ? 260000 : lerp(260000, 338226, eout(clamp((t - a) / (b - a + 0.3))));
    if (t > a - 0.1) { inkStyle(ctx, 10); ctx.fillStyle = 'rgba(42,42,42,0.82)'; rr(ctx, 360, 170, 1200, 300, 24); ctx.fill(); bigCounter(ctx, 960, 290, v, 170, { c: C.gold }); txt(ctx, 'RESCUED', 960, 420, 60, { c: C.paper, a: win(t, b, b + 0.4) }); }
    else big(ctx, 'OPERATION OVER', 960, 260, 110, pop(lt, 0.2), { c: C.paper });
  }, { punch: b - at('When Dynamo ended') + 0.3 });
  for (let i = 0; i < 16; i++) fx('tick', a + i * ((b - a + 0.3) / 16), { gain: 0.25, minor: true }); fx('success', b + 0.35, { gain: 0.4 }); }
// 35. about a third French
{ const L = 'About a third of them', a = at(L, 'third');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#D8CDB2', '#B7A88A');
    const k = eout(win(t, a - 0.3, a + 0.5));
    inkStyle(ctx, 10); ctx.fillStyle = C4KHAKI; rr(ctx, 260, 300, 1400, 200, 20); ctx.fill(); ctx.fillStyle = C.blue; rr(ctx, 260, 300, 1400 / 3 * k, 200, 20); ctx.fill(); rr(ctx, 260, 300, 1400, 200, 20); ctx.stroke();
    if (k > 0.1) { ctx.beginPath(); ctx.moveTo(260 + 1400 / 3 * k, 300); ctx.lineTo(260 + 1400 / 3 * k, 500); ctx.stroke(); }
    if (k > 0.85) txt(ctx, '1/3 FRENCH', 260 + 1400 / 6, 400, 60, { c: C.white, st: C.ink, sw: 10, a: win(k, 0.85, 1) });
    txt(ctx, '2/3 BRITISH', 260 + 1400 * 2 / 3, 400, 60, { c: C.white, st: C.ink, sw: 10 });
    for (let i = 0; i < 3; i++) PX(ctx, 'fsolF', 360 + i * 130, 1040, 0.9, { mouth: 'smile', seed: i }, t + i);
    for (let i = 0; i < 6; i++) PX(ctx, 'bsol', 880 + i * 140, 1040, 0.9, { mouth: 'smile', seed: i + 7 }, t + i);
    big(ctx, 'WHO GOT OUT', 960, 160, 100, pop(lt, 0.1), { c: C.paper });
  });
  fx('roller', a - 0.3, { gain: 0.35, dur: 0.8 }); }
// 36. the miracle of Dunkirk: newspaper
{ const L = 'Britain called it the miracle', a = at(L, 'miracle');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#B8C2C0', '#DCD5C0'); londonSky(ctx, 760, '#8d958f', { clock: true }); ctx.fillStyle = '#8a8070'; ctx.fillRect(0, 760, VW, 320);
    crowd(ctx, 1000, 18, t, { seed: 3, cheer: true });
    const sp = eout(win(lt, 0, 0.8)); ctx.save(); ctx.translate(960, 500); ctx.rotate((1 - sp) * 6 - 0.04); ctx.scale(0.2 + 0.8 * sp, 0.2 + 0.8 * sp); inkStyle(ctx, 9); ctx.fillStyle = '#EFE8D6'; rr(ctx, -520, -360, 1040, 720, 8); ctx.fill(); ctx.stroke();
    txt(ctx, 'THE DAILY TRUMPET', 0, -290, 64, { f: F.fell, c: C.ink, ls: 6 }); ctx.fillStyle = C.ink; ctx.fillRect(-480, -240, 960, 6);
    txt(ctx, 'MIRACLE!', 0, -120, 180, { c: C.ink }); txt(ctx, 'THE ARMY IS HOME', 0, 30, 70, { c: C.brick });
    ctx.strokeStyle = 'rgba(42,42,42,0.4)'; ctx.lineWidth = 6; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-460, 120 + i * 40); ctx.lineTo(-40, 120 + i * 40); ctx.moveTo(40, 120 + i * 40); ctx.lineTo(460, 120 + i * 40); ctx.stroke(); }
    ctx.restore();
  }, { punch: 0.8 });
  fx('paper', at(L), { gain: 0.5 }); fx('impact', at(L) + 0.8, { gain: 0.4 }); }
// 37. Churchill: not too hard
{ const L = 'But Churchill warned';
  sc(L, (ctx, t, lt) => {
    room(ctx, '#BDB39A', '#7f735c', { fy: 880, stripes: true });
    // bunting
    for (let i = 0; i < 16; i++) { const x = i * 125 + 30, y = 80 + Math.sin(i * 0.5) * 20 + Math.sin(t * 2 + i) * 4; ctx.fillStyle = [C.red, C.white, C.blue][i % 3]; inkStyle(ctx, 4); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 100, y); ctx.lineTo(x + 50, y + 80); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    const stop = lt > 1.6;
    PX(ctx, 'civ', 1380, 1060, 1.6, { mouth: stop ? 'o' : 'grin', brows: stop ? 'worry' : 'up', armR: stop ? 'down' : 'cheer', armL: stop ? 'down' : 'cheer', dir: -1, look: -1, sweat: stop }, t);
    // party horn
    ctx.save(); ctx.translate(1280, 560); ctx.rotate(stop ? 0.9 : -0.2); inkStyle(ctx, 5); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-120, -20); ctx.lineTo(-120, 20); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    PX(ctx, 'chu', 560, 1060, 2.0, { mouth: 'frown', brows: 'angry', armR: stop ? 'out' : 'hip', cigar: true, look: 1 }, t);
    if (stop) txt(ctx, 'steady on...', 960, 360, 72, { f: F.kal, w: 700, c: C.ink, st: C.paper, sw: 12, a: pop(lt, 1.7) });
  });
  fx('pop', at('But Churchill warned') + 0.1, { gain: 0.3 }); fx('error', at('But Churchill warned') + 1.6, { gain: 0.25 }); }
// 38. wars are not won by evacuations
{ const L = 'Wars, he said', a = at(L, 'evacuations');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#2c3640', '#4a5761');
    const g = ctx.createRadialGradient(500, 600, 50, 500, 600, 700); g.addColorStop(0, 'rgba(234,223,200,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    podium(ctx, 480, 1080); PX(ctx, 'chu', 480, 940, 1.7, { mouth: 'flat', brows: 'angry', armR: 'up', talk: true, look: 1 }, t);
    const ws = c4W('Wars, he said'), keep = [['WARS ARE', 0], ['NOT WON', 1], ['BY EVACUATIONS', 2]];
    const tt = [ws[0][1], ws[4][1], ws[6][1]];
    keep.forEach(([s, i]) => big(ctx, (i === 0 ? '“' : '') + s + (i === 2 ? '”' : ''), 1330, 320 + i * 170, i === 2 ? 96 : 116, pop(t, tt[i] - 0.1), { c: i === 2 ? C.gold : C.paper }));
    cap(ctx, 'Winston Churchill, 4 June 1940', win(t, a, a + 0.4));
  }, { punch: a - at(L) + 0.2 });
  fx('impact', a, { gain: 0.4 }); }
// 39. left behind: tanks, trucks, guns
{ const L = 'The army had left behind', w = ['tanks', 'trucks', 'guns'].map((x) => at(L, x));
  sc(L, (ctx, t, lt) => {
    c4shore(ctx, t, { hz: 520, by: 700, top: '#A7B3B8' });
    smokeCols(ctx, t, [1700], 640, { c: '70,70,70' });
    ctx.save(); ctx.translate(380, 900); ctx.rotate(0.06); tank(ctx, 0, 0, 1.6, C4KHAKI, 0); ctx.restore();
    c4truck(ctx, 960, 960, 1.3, -0.05); c4gun(ctx, 1520, 960, 1.3, 0.04);
    const L2 = ['TANKS', 'TRUCKS', 'BIG GUNS'], X = [380, 960, 1520];
    for (let i = 0; i < 3; i++) tag(ctx, L2[i], X[i], 640, { px: 46, col: C.slate, a: 1 }) ;
    for (let i = 0; i < 3; i++) stamp(ctx, 'LEFT', X[i], 780, win(t, w[i] - 0.1, w[i] + 0.15), { px: 70 });
    big(ctx, 'ABANDONED', 960, 160, 110, pop(lt, 0.15), { c: C.paper });
  });
  w.forEach((x) => fx('stamp', x, { gain: 0.4 })); }
// 40. tens of thousands taken prisoner (calm)
{ const L = 'And tens of thousands of soldiers';
  sc(L, (ctx, t, lt) => {
    const g = ctx.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, '#5c6670'); g.addColorStop(0.6, '#a39787'); g.addColorStop(1, '#4b4a44'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    ctx.fillStyle = '#3d3c37'; ctx.beginPath(); ctx.moveTo(0, 760); ctx.quadraticCurveTo(960, 720, VW, 770); ctx.lineTo(VW, VH); ctx.lineTo(0, VH); ctx.fill();
    // a long line of silhouettes walking slowly away
    ctx.save(); for (let i = 0; i < 11; i++) { const x = ((i * 210 + lt * 26) % (VW + 400)) - 200, y = 900 + Math.sin(i) * 8; PX(ctx, 'bsol', x, y, 0.8, { walk: true, outfit: '#2c2c2a', trim: '#2c2c2a', hatCol: '#2c2c2a', skin: '#2c2c2a', mouth: 'flat', seed: i, noShadow: true }, t * 0.6 + i); } ctx.restore();
    ctx.fillStyle = 'rgba(39,49,59,0.35)'; ctx.fillRect(0, 0, VW, VH);
    txt(ctx, 'Taken prisoner', 960, 300, 96, { c: C.paper, a: win(lt, 0.3, 1.0) });
    txt(ctx, 'mostly French rearguard troops', 960, 420, 54, { f: F.kal, w: 700, c: C.paper, a: win(lt, 1.0, 1.6) });
  }, { quiet: true }); }
// 41. Churchill in the Commons
{ const L = 'Then Churchill gave one';
  sc(L, (ctx, t, lt) => {
    c4commons(ctx, t);
    PX(ctx, 'chu', 960, 1080, 2.1, { mouth: 'open', brows: 'angry', armR: 'point', armL: 'hip', talk: true, look: 0 }, t);
    // dispatch box
    inkStyle(ctx, 8); ctx.fillStyle = '#6b4a2f'; rr(ctx, 640, 900, 640, 180, 10); ctx.fill(); ctx.stroke();
    big(ctx, 'THE SPEECH', 960, 150, 110, pop(lt, 0.2), { c: C.gold });
    cap(ctx, 'House of Commons, 4 June 1940', win(lt, 0.8, 1.2));
  });
  fx('buzz', at('Then Churchill gave one') + 0.1, { gain: 0.12, dur: 1.2 }); fx('riser', at('Then Churchill gave one') + 1.5, { gain: 0.3, dur: 2.5 }); }
// 42. we shall fight on the beaches ... never surrender
{ const L1 = 'We shall fight on the beaches', L2 = 'We shall never surrender.';
  const w1 = c4W(L1), w2 = c4W(L2);
  const groups = [
    { from: w1[0][1], to: w1[6][1], lines: [[['WE', w1[0]], ['SHALL', w1[1]], ['FIGHT', w1[2]]], [['ON', w1[3]], ['THE', w1[4]], ['BEACHES', w1[5]]]] },
    { from: w1[6][1], to: w2[0][1], lines: [[['WE', w1[6]], ['SHALL', w1[7]], ['FIGHT', w1[8]]], [['ON THE', w1[9]], ['LANDING', w1[11]], ['GROUNDS', w1[12]]]] },
    { from: w2[0][1], to: 1e9, lines: [[['WE', w2[0]], ['SHALL', w2[1]]], [['NEVER', w2[2]], ['SURRENDER', w2[3]]]], gold: true },
  ];
  sc(L1, (ctx, t, lt) => {
    flatBg(ctx, '#2c3640', '#3b4650');
    const g = ctx.createRadialGradient(960, 520, 80, 960, 520, 900); g.addColorStop(0, 'rgba(234,223,200,0.18)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    PX(ctx, 'chu', 260, 1300, 2.4, { mouth: 'open', brows: 'angry', armR: 'point', talk: true, look: 1, noShadow: true }, t);
    for (const G of groups) { if (t < G.from - 0.15 || t > G.to - 0.15) continue; const px = G.gold ? 150 : 120;
      G.lines.forEach((ln, li) => { let lp = px; let W_ = ln.reduce((m, x) => m + tw(ctx, x[0], lp) + lp * 0.3, 0); if (W_ > 1250) { lp *= 1250 / W_; W_ = 1250; } let x = 1180 - W_ / 2; ln.forEach(([s, wd]) => { const w = tw(ctx, s, lp) + lp * 0.3; big(ctx, s, x + w / 2, 360 + li * 220, lp, pop(t, wd[1] - 0.12), { c: G.gold && li === 1 ? C.gold : C.paper }); x += w; }); }); }
  });
  [...w1, ...w2].forEach((wd) => fx('tock', wd[1] - 0.1, { gain: 0.22, minor: true })); fx('impact', w2[3][1], { gain: 0.5 }); }
// 43. fun fact: the recording
{ const L = 'Fun fact.', a = at(L, 'version');
  sc(L, (ctx, t, lt) => {
    if (t < a - 0.1) {
      c4commons(ctx, t, 0.15);
      PX(ctx, 'chu', 960, 1080, 2.0, { mouth: 'open', brows: 'angry', armR: 'point', talk: true }, t);
      // a crossed-out microphone
      ctx.save(); ctx.translate(1500, 420); inkStyle(ctx, 8); ctx.fillStyle = C.grey; rr(ctx, -50, -120, 100, 170, 50); ctx.fill(); ctx.stroke(); ctx.fillRect(-8, 50, 16, 80); ctx.strokeRect(-8, 50, 16, 80); ctx.restore(); cross(ctx, 1500, 420, 140, win(lt, 0.6, 1.0));
      tag(ctx, 'NO RECORDING IN THE COMMONS', 960, 160, { px: 50, col: C.ink });
      chip(ctx, 'FUN FACT', pop(lt, 0.1), { col: C.dusk });
    } else {
      room(ctx, '#8E7F6A', '#5f5444', { fy: 880, stripes: true });
      // record turntable spinning
      ctx.save(); ctx.translate(1450, 760); inkStyle(ctx, 8); ctx.fillStyle = '#6b4a2f'; rr(ctx, -260, -60, 520, 140, 12); ctx.fill(); ctx.stroke(); ctx.scale(1, 0.35); ctx.fillStyle = '#1f1f1f'; ctx.beginPath(); ctx.arc(0, -170, 220, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(0, -170, 60, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 6; const an = t * 5; ctx.beginPath(); ctx.arc(0, -170, 150, an, an + 0.8); ctx.stroke(); ctx.restore();
      // studio microphone
      ctx.save(); ctx.translate(960, 900); inkStyle(ctx, 8); ctx.fillStyle = '#3a3a3a'; ctx.fillRect(-10, -420, 20, 420); ctx.strokeRect(-10, -420, 20, 420); ctx.fillStyle = C.grey; rr(ctx, -60, -560, 120, 170, 50); ctx.fill(); ctx.stroke(); ctx.restore();
      PX(ctx, 'chu', 560, 1060, 2.0, { mouth: 'open', brows: 'flat', armR: 'fwd', talk: true, look: 1, cigar: false }, t);
      tag(ctx, 'RECORDED IN 1949', 1450, 420, { px: 56, col: C.red });
      txt(ctx, '(take two)', 1450, 520, 54, { f: F.kal, w: 700, c: C.paper, a: win(t, a + 0.8, a + 1.2) });
    }
  });
  fx('ding', at('Fun fact.'), { gain: 0.3, f: 'C6' }); fx('slap', a - 0.1, { gain: 0.3 }); fx('typebar', a + 0.5, { gain: 0.25 }); }
// 44. quick one: part 2 of the series
{ const L = 'Quick one, by the way.', a = at('This is Part Two of our', 'two');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#D8CDB2', '#B7A88A');
    // film strip tiles
    const lab = ['PART 1', 'PART 2', 'PART 3'];
    for (let i = 0; i < 3; i++) { const p = pop(lt, 0.2 + i * 0.25); if (p <= 0) continue; ctx.save(); ctx.translate(380 + i * 580, 560 + Math.sin(t * 1.5 + i) * 8); ctx.scale(p, p); ctx.rotate([-0.03, 0.02, -0.02][i]); inkStyle(ctx, 9); ctx.fillStyle = '#2f3136'; rr(ctx, -250, -190, 500, 380, 16); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.paper; for (let k = 0; k < 6; k++) { rr(ctx, -230 + k * 80, -175, 40, 22, 4); ctx.fill(); rr(ctx, -230 + k * 80, 153, 40, 22, 4); ctx.fill(); } ctx.fillStyle = i === 2 ? '#55606b' : [C.slate, C.dusk][i]; rr(ctx, -220, -140, 440, 280, 10); ctx.fill(); txt(ctx, i === 2 ? '?' : lab[i], 0, 0, i === 2 ? 160 : 90, { c: C.white }); ctx.restore(); }
    if (t > a - 0.2) { const p = pop(t, a); txt(ctx, 'YOU ARE HERE', 960, 860, 64, { c: C.red, a: clamp(p) }); arrow(ctx, 960, 820, 960, 780, p, C.red, 20); }
    tag(ctx, 'QUICK ONE', 960, 160, { px: 60, col: C.dusk });
  });
  fx('pop', at('Quick one, by the way.') + 0.2, { gain: 0.35 }); fx('pop', at('Quick one, by the way.') + 0.45, { gain: 0.35 }); fx('pop', at('Quick one, by the way.') + 0.7, { gain: 0.35 }); fx('ding', a, { gain: 0.3, f: 'E6' }); }
// 45. subscribe button
{ const L = 'If you want Part Three', a = at(L, 'subscribe');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#3b4650', '#2a333b'); leaflets(ctx, t, 18, { s: 0.9, seed: 8 });
    const pressed = t > a, d = t > a - 0.25 && t < a + 0.25 ? 18 * Math.sin(clamp((t - a + 0.25) / 0.5) * Math.PI) : 0;
    ctx.save(); ctx.translate(960, 560 + d); const k = 1 + bumpAt(t, a) * 0.08; ctx.scale(k, k); inkStyle(ctx, 12); ctx.fillStyle = 'rgba(0,0,0,0.35)'; rr(ctx, -480 + 14, -130 + 18 - d, 960, 260, 60); ctx.fill(); ctx.fillStyle = pressed ? '#6f6a64' : C.red; rr(ctx, -480, -130, 960, 260, 60); ctx.fill(); ctx.stroke(); txt(ctx, pressed ? 'SUBSCRIBED' : 'SUBSCRIBE', pressed ? -60 : 0, 6, pressed ? 104 : 120, { c: C.white }); if (pressed) tick(ctx, 370, 0, 44, win(t, a, a + 0.3), C.white); ctx.restore();
    // the hand comes down
    const hy = lerp(-200, 520, eout(win(t, a - 0.7, a - 0.05))) - (t > a + 0.3 ? (t - a - 0.3) * 600 : 0); c4hand(ctx, 1180, hy + d, 1.1);
    if (pressed) { const r = H.rng(4); for (let i = 0; i < 40; i++) { const an = r() * TAU, sp = 300 + r() * 500, u = t - a; ctx.fillStyle = [C.gold, C.paper, C.dusk, C.blue][i % 4]; ctx.save(); ctx.translate(960 + Math.cos(an) * sp * u, 560 + Math.sin(an) * sp * u + 300 * u * u); ctx.rotate(u * 6 + i); ctx.fillRect(-10, -5, 20, 10); ctx.restore(); } }
    big(ctx, 'PART 3 IS COMING', 960, 220, 110, pop(t, a + 0.4), { c: C.gold });
    txt(ctx, 'it really helps', 960, 880, 60, { f: F.kal, w: 700, c: C.paper, a: win(t, a + 0.8, a + 1.2) });
  }, { punch: a - at(L) + 0.1 });
  fx('whoosh', a - 0.6, { gain: 0.3 }); fx('click', a, { gain: 0.6 }); fx('success', a + 0.1, { gain: 0.4 }); fx('sparkle', a + 0.3, { gain: 0.3 }); }
// 46. Britain is safe, for the moment
{ const L = 'Because right now, Britain is safe';
  sc(L, (ctx, t, lt) => {
    c4cliffs(ctx, t);
    PX(ctx, 'bsol', 1480, 440, 0.9, { mouth: 'smile', armR: 'hip', armL: 'wave', look: -1, dir: -1 }, t); flag(ctx, 1640, 445, C.dusk, 0.6, t);
    big(ctx, 'SAFE...', 760, 880, 130, pop(t, at(L, 'safe')), { c: C.paper });
    txt(ctx, '...for now', 1240, 920, 80, { f: F.kal, w: 700, c: C.paper, st: C.ink, sw: 12, a: win(t, at(L, 'moment') - 0.2, at(L, 'moment') + 0.3) });
  });
  fx('ding', at(L, 'safe'), { gain: 0.3, f: 'D5' }); }
// 47. France is not
{ const L = 'France is not.';
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'frnorth', { lon: 2.4, lat: 48.3, z: 85 }, () => ({ labels: ['fra'], cities: ['paris', 'dunkirk'], col: { fra: C.blue } }), (cam) => {
      mapArrow(ctx, cam, [[1.8, 50.0], [1.6, 49.3], [1.2, 48.4]], win(lt, 0.1, 1.2), C.slate, 32);
      mapArrow(ctx, cam, [[3.4, 49.95], [3.3, 49.35], [3.2, 48.6]], win(lt, 0.25, 1.35), C.slate, 32);
      mapArrow(ctx, cam, [[4.9, 49.6], [4.8, 49.0], [4.6, 48.3]], win(lt, 0.4, 1.5), C.slate, 32);
    });
    stamp(ctx, 'NEXT', 1500, 820, win(lt, 1.0, 1.25), { px: 110 });
  }, { punch: 1.1 });
  fx('thud', at('France is not.') + 0.1, { gain: 0.5, f: 55 }); fx('stamp', at('France is not.') + 1.0, { gain: 0.5 }); }

kitExport({ timeOffset: 622.14 });
