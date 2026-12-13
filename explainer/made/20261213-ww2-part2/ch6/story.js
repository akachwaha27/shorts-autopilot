// ===== WW2 - Zorbly Explains (Part 2) — Chapter 6: The Few (July – September 1940) =====
// Built on kit.js. Our own script, drawings and jokes.
PH = __PH__;
DURATION = PH[PH.length - 1].e + 1.2;
chapterOpen('CHAPTER 6', 'The Few', 'JULY – SEPTEMBER 1940');

// ---------------- chapter 6 helpers ----------------
// the operations room: tote board, sector clock, balcony with officers, the big map table with WAAF plotters + rakes
function c6ops(ctx, t, o = {}) {
  ctx.fillStyle = '#5d6b72'; ctx.fillRect(0, 0, VW, VH);
  ctx.fillStyle = 'rgba(42,42,42,0.08)'; for (let x = 40; x < VW; x += 180) ctx.fillRect(x, 0, 70, 600);
  // sector clock
  clock(ctx, 230, 170, 105, 3 + t * 0.02, (t * 6) % 60);
  { ctx.save(); ctx.translate(230, 170); for (let i = 0; i < 12; i++) { ctx.fillStyle = ['rgba(178,58,46,0.35)', 'rgba(210,168,76,0.35)', 'rgba(127,155,178,0.35)'][i % 3]; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 100, i * TAU / 12 - Math.PI / 2, (i + 0.5) * TAU / 12 - Math.PI / 2); ctx.closePath(); ctx.fill(); } ctx.restore(); }
  // tote board with squadron lamps
  inkStyle(ctx, 7); ctx.fillStyle = '#2f3438'; rr(ctx, 1200, 50, 640, 240, 10); ctx.fill(); ctx.stroke();
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { const on = o.allRed ? 1 : ((Math.floor(t * 0.8 + r * 3.3 + c * 5.7) % 3) === 0 ? 1 : 0); ctx.fillStyle = on ? (o.allRed ? (Math.sin(t * 6 + r + c) > -0.6 ? C.red : '#7a2a22') : C.gold) : '#55605a'; ctx.beginPath(); ctx.arc(1250 + c * 66, 90 + r * 54, 17, 0, TAU); ctx.fill(); ctx.lineWidth = 4; ctx.stroke(); }
  // officers on the balcony (legs hidden by the balcony wall)
  const off = o.officers || [['dow', 620], ['gen2', 860]];
  for (const [w, x] of off) { if (w === 'chu') PX(ctx, 'chu', x, 470, 0.72, { mouth: o.chuMouth || 'flat', brows: o.chuBrows || 'flat', cigar: true, look: 0, talk: !!o.chuTalk }, t); else PX(ctx, w === 'gen2' ? 'dow' : w, x, 450, 0.62, Object.assign({ mouth: 'flat', brows: 'flat', look: 0, seed: x }, w === 'gen2' ? { outfit: '#4d5f78', hair: 'side', stache: 'none' } : {}), t + x); }
  ctx.fillStyle = '#4a5358'; ctx.fillRect(0, 330, VW, 70); inkStyle(ctx, 7); ctx.beginPath(); ctx.moveTo(0, 330); ctx.lineTo(VW, 330); ctx.moveTo(0, 400); ctx.lineTo(VW, 400); ctx.stroke();
  ctx.fillStyle = 'rgba(191,208,210,0.18)'; ctx.fillRect(0, 230, VW, 100);
  // floor
  ctx.fillStyle = '#7a6f5e'; ctx.fillRect(0, 400, VW, VH - 400);
  // table geometry
  const T = (u, v) => [lerp(lerp(330, 40, v), lerp(1590, 1880, v), u), lerp(600, 1010, v)];
  const markers = []; const n = o.raids || 6;
  for (let i = 0; i < n; i++) { const r = H.rng(40 + i), u = 0.12 + r() * 0.76, ph = ((t * (0.05 + r() * 0.03) + r()) % 1), v = lerp(0.9, 0.38, ph); markers.push([u + Math.sin(t * 0.3 + i) * 0.02, v, i % 3 === 2 ? RAF : C.red]); }
  // WAAFs behind the table (drawn first so the table hides their legs)
  const back = [[620, 0], [1000, 1], [1340, 2]];
  for (const [x, k] of back) PX(ctx, 'waaf', x, 720, 0.8, { mouth: 'flat', brows: 'flat', armR: 1.9, armL: 0.4, look: 0, seed: k }, t + k);
  // table
  inkStyle(ctx, 9); ctx.fillStyle = '#6b4a2f'; ctx.beginPath(); ctx.moveTo(310, 585); ctx.lineTo(1610, 585); ctx.lineTo(1905, 1030); ctx.lineTo(15, 1030); ctx.closePath(); ctx.fill(); ctx.stroke();
  const poly = (pts, col) => { ctx.fillStyle = col; ctx.beginPath(); pts.forEach((q, i) => { const p = T(q[0], q[1]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fill(); ctx.lineWidth = 5; ctx.stroke(); };
  poly([[0, 0], [1, 0], [1, 1], [0, 1]], C.sea);
  poly([[0, 0], [1, 0], [1, 0.28], [0.82, 0.34], [0.62, 0.42], [0.42, 0.38], [0.22, 0.44], [0, 0.4]], '#C9C29A');
  poly([[0.28, 1], [0.34, 0.82], [0.56, 0.74], [0.8, 0.72], [1, 0.66], [1, 1]], '#C9C29A');
  // grid
  ctx.strokeStyle = 'rgba(42,42,42,0.2)'; ctx.lineWidth = 2; for (let i = 1; i < 8; i++) { const a = T(i / 8, 0), b = T(i / 8, 1); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  // markers
  for (const [u, v, col] of markers) { const p = T(u, v), sz = lerp(22, 34, v); ctx.fillStyle = col; inkStyle(ctx, 4); rr(ctx, p[0] - sz, p[1] - sz * 0.6, sz * 2, sz * 1.2, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.white; ctx.fillRect(p[0] - sz * 0.6, p[1] - sz * 0.15, sz * 1.2, sz * 0.3); }
  // rakes from the WAAFs behind
  ctx.strokeStyle = '#8a6d45'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  back.forEach(([x], k) => { const m = markers[k * 2 % markers.length], p = T(m[0], m[1]); ctx.beginPath(); ctx.moveTo(x + 50, 575); ctx.lineTo(p[0], p[1] - 20); ctx.stroke(); ctx.beginPath(); ctx.moveTo(p[0] - 26, p[1] - 22); ctx.lineTo(p[0] + 26, p[1] - 18); ctx.stroke(); });
  // two plotters at the front corners
  PX(ctx, 'waaf', 150, 1120, 1.15, { mouth: 'flat', brows: 'flat', armR: 1.7, look: 1, seed: 7 }, t);
  PX(ctx, 'waaf', 1770, 1120, 1.15, { mouth: 'flat', brows: 'flat', armL: 1.7, dir: -1, look: -1, seed: 9 }, t + 2);
  { const m = markers[1], p = T(m[0], m[1]); ctx.strokeStyle = '#8a6d45'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(260, 820); ctx.lineTo(p[0], p[1]); ctx.stroke(); }
  { const m = markers[4 % markers.length], p = T(m[0], m[1]); ctx.strokeStyle = '#8a6d45'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(1660, 820); ctx.lineTo(p[0], p[1]); ctx.stroke(); }
}
// an airfield: sky, grass, hangars, parked fighters; craters optional
function c6air(ctx, t, o = {}) {
  sky(ctx, t, { top: o.top || '#A9BCC4', bot: o.bot || '#DCD5C0', cy: 110 });
  ctx.fillStyle = '#8d9a6a'; ctx.beginPath(); ctx.moveTo(0, 640); ctx.quadraticCurveTo(960, 600, VW, 650); ctx.lineTo(VW, VH); ctx.lineTo(0, VH); ctx.fill();
  ctx.fillStyle = '#9aa77a'; ctx.fillRect(0, 760, VW, 320);
  // hangars
  inkStyle(ctx, 7); for (const hx of o.hangars || [260, 760]) { ctx.fillStyle = '#7d8178'; ctx.beginPath(); ctx.moveTo(hx - 200, 680); ctx.lineTo(hx - 200, 520); ctx.quadraticCurveTo(hx, 400, hx + 200, 520); ctx.lineTo(hx + 200, 680); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3d4248'; ctx.fillRect(hx - 120, 560, 240, 120); ctx.strokeRect(hx - 120, 560, 240, 120); }
  // windsock
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1180, 700); ctx.lineTo(1180, 520); ctx.stroke(); ctx.fillStyle = C.dusk; ctx.beginPath(); ctx.moveTo(1180, 525); for (let i = 0; i <= 6; i++) ctx.lineTo(1180 + i * 18, 525 + Math.sin(t * 4 + i) * 5 + i * 2); for (let i = 6; i >= 0; i--) ctx.lineTo(1180 + i * 18, 555 + Math.sin(t * 4 + i + 0.4) * 5 - i * 1.5); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (o.craters) { const r = H.rng(o.seed || 12); for (let i = 0; i < o.craters; i++) { const x = 120 + r() * 1700, y = 800 + r() * 220, w = (70 + r() * 70) * (o.fill == null ? 1 : 1 - o.fill * 0.85); if (w < 8) continue; ctx.fillStyle = '#6b5a45'; ctx.beginPath(); ctx.ellipse(x, y, w * 1.25, w * 0.4, 0, 0, TAU); ctx.fill(); ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = '#4a3d30'; ctx.beginPath(); ctx.ellipse(x, y + 4, w * 0.8, w * 0.22, 0, 0, TAU); ctx.fill(); } }
}
// night London: gradient, stars, searchlights, skyline; glow optional (red horizon glow for the Blitz)
function c6night(ctx, t, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, '#1e262e'); g.addColorStop(1, o.glow ? '#4a3434' : '#33404b'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
  const r = H.rng(5); ctx.fillStyle = 'rgba(234,223,200,0.8)'; for (let i = 0; i < 50; i++) { ctx.globalAlpha = 0.25 + 0.4 * (0.5 + 0.5 * Math.sin(t * 1.7 + i)); ctx.beginPath(); ctx.arc(r() * VW, r() * 500, 1.5 + r() * 2, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
  if (o.glow) { const k = 0.5 + 0.5 * Math.sin(t * 0.9); const gg = ctx.createRadialGradient(VW / 2, VH, 100, VW / 2, VH, 1100); gg.addColorStop(0, `rgba(190,90,60,${0.35 + 0.12 * k})`); gg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gg; ctx.fillRect(0, 0, VW, VH); }
  searchlights(ctx, t, o.lights || 4, { y: o.ly || 900 });
  londonSky(ctx, o.y || 880, '#161b20', { lit: false });
  ctx.fillStyle = '#12161a'; ctx.fillRect(0, o.y || 880, VW, VH);
}
// the Sea Lion folder with a doodled sea lion; p = 0..1 pop, o.stamps = [[text, p, col]]
function c6folder(ctx, x, y, s, p, o = {}) {
  if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * p, s * p); ctx.rotate((o.rot || -0.03) + Math.sin(NOW * 1.3) * 0.01);
  inkStyle(ctx, 8); ctx.fillStyle = 'rgba(42,42,42,0.25)'; rr(ctx, -300 + 12, -220 + 14, 600, 440, 12); ctx.fill();
  ctx.fillStyle = '#C9A86A'; ctx.beginPath(); ctx.moveTo(-300, -220); ctx.lineTo(-120, -220); ctx.lineTo(-90, -250); ctx.lineTo(60, -250); ctx.lineTo(90, -220); ctx.lineTo(300, -220); ctx.lineTo(300, 220); ctx.lineTo(-300, 220); ctx.closePath(); ctx.fill(); ctx.stroke();
  txt(ctx, 'OPERATION', 0, -160, 44, { c: C.ink }); txt(ctx, 'SEA LION', 0, -100, 76, { c: C.ink });
  // doodle: a sea lion balancing a ball
  ctx.save(); ctx.translate(0, 80); const sad = o.sad ? 1 : 0; ctx.rotate(sad ? 0.25 : Math.sin(NOW * 2) * 0.05); inkStyle(ctx, 6);
  ctx.fillStyle = '#7a7f86'; ctx.beginPath(); ctx.ellipse(0, 40, 110, 50, -0.2, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(70, -20, 40, 60, 0.4, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(95, -80, 34, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(104, -88, 5, 0, TAU); ctx.fill();
  if (sad) { ctx.beginPath(); ctx.arc(116, -60, 10, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); } else { ctx.beginPath(); ctx.arc(116, -70, 9, 0.2, Math.PI - 0.2); ctx.stroke(); }
  if (!sad) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(110, -140 + Math.abs(Math.sin(NOW * 4)) * -14, 24, 0, TAU); ctx.fill(); ctx.stroke(); }
  else { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(-150, 70, 24, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#7a7f86'; ctx.beginPath(); ctx.ellipse(-100, 70, 40, 14, 0.5, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.restore();
  for (const [s2, q, col, yy] of o.stamps || []) if (q > 0) stamp(ctx, s2, 0, yy || 40, q, { px: 70, col: col || C.red, rot: -0.15 });
  ctx.restore();
}
// a river barge with a few helmeted soldiers; bow to +x; s=1 ~ 420 px
function c6barge(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); inkStyle(ctx, 6);
  for (let i = 0; i < (o.men || 4); i++) { const mx = -140 + i * 80, bob = Math.sin(t * 3 + i) * 3; ctx.fillStyle = C.slate; rr(ctx, mx - 16, -78 + bob, 32, 40, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = (o.sick === i) ? '#A8C08A' : C.skin; ctx.beginPath(); ctx.arc(mx, -92 + bob, 17, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3d4b58'; ctx.beginPath(); ctx.ellipse(mx, -104 + bob, 22, 9, 0, Math.PI, 0); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#6b5a45'; ctx.beginPath(); ctx.moveTo(-210, -40); ctx.lineTo(200, -40); ctx.lineTo(215, -10); ctx.lineTo(200, 14); ctx.lineTo(-200, 14); ctx.lineTo(-215, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#8a7660'; ctx.fillRect(-200, -32, 400, 12); txt(ctx, o.label || 'RHEIN 7', 0, -2, 22, { f: F.hand, c: C.paper });
  ctx.restore();
}
function c6tug(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); inkStyle(ctx, 6);
  ctx.fillStyle = '#5d6670'; ctx.beginPath(); ctx.moveTo(-110, -30); ctx.lineTo(100, -30); ctx.quadraticCurveTo(130, -20, 120, 10); ctx.lineTo(-100, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#E8DCC0'; ctx.fillRect(-40, -80, 80, 50); ctx.strokeRect(-40, -80, 80, 50); ctx.fillStyle = '#3d444b'; ctx.fillRect(-80, -100, 26, 70); ctx.strokeRect(-80, -100, 26, 70);
  for (let i = 0; i < 4; i++) { const ph = (t * 0.5 + i / 4) % 1; ctx.fillStyle = `rgba(80,80,80,${0.5 * (1 - ph)})`; ctx.beginPath(); ctx.arc(-67 - ph * 80, -110 - ph * 90, 12 + ph * 26, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// rows of little plane icons (counts as a pictogram)
function c6icons(ctx, x0, y0, cols, nshow, col, s = 0.32, gapX = 92, gapY = 62) {
  for (let i = 0; i < nshow; i++) { const cx = x0 + (i % cols) * gapX, cy = y0 + Math.floor(i / cols) * gapY + Math.sin(NOW * 2 + i) * 3; fighter(ctx, cx, cy, s, { col, kind: col === RAF ? 'spit' : 'me109' }); }
}
function c6commons(ctx, t) {
  ctx.fillStyle = '#5b4a3a'; ctx.fillRect(0, 0, VW, VH); ctx.fillStyle = '#4a3a2c'; for (let i = 0; i < 12; i++) ctx.fillRect(i * 170, 0, 18, 520);
  for (let row = 0; row < 3; row++) { ctx.fillStyle = ['#4f6b4a', '#46613f', '#3d5636'][row]; ctx.fillRect(0, 560 + row * 140, VW, 110); ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(0, 660 + row * 140, VW, 12); }
  crowd(ctx, 640, 16, t, { seed: 14 });
}
// a gear wheel
function c6gear(ctx, x, y, r, a, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); inkStyle(ctx, 8); ctx.fillStyle = col; ctx.beginPath(); const n = Math.max(8, Math.round(r / 22)); for (let i = 0; i < n * 2; i++) { const a0 = i * Math.PI / n, rr2 = i % 2 ? r : r + 26; ctx.lineTo(Math.cos(a0 - 0.12) * rr2, Math.sin(a0 - 0.12) * rr2); ctx.lineTo(Math.cos(a0 + 0.12) * rr2, Math.sin(a0 + 0.12) * rr2); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3d444b'; ctx.beginPath(); ctx.arc(0, 0, r * 0.28, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
// a fighter flying along a path with a contrail; f(u) -> [x, y]
function c6fly(ctx, f, u, s, o = {}) { const p = f(u), q = f(u + 0.01), ang = Math.atan2(q[1] - p[1], q[0] - p[0]), flip = q[0] < p[0]; trail(ctx, f, Math.max(0, u - (o.len || 0.25)), u, o.tc || 'rgba(255,255,255,0.8)', o.tw || 10); fighter(ctx, p[0], p[1], s, Object.assign({}, o, { flip, rot: flip ? ang - Math.PI : ang })); }

// ================= SCENES =================
// Hitler expected Britain to make peace.
{ const L = 'Hitler expected Britain to make peace.', a = at(L, 'peace');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#9B9384', '#6f675a', { fy: 840, stripes: true });
    desk(ctx, 1300, 960, 700, 170);
    PX(ctx, 'hit', 560, 1050, 2.0, { mouth: 'smirk', brows: 'up', armR: 'hip', armL: 1.0, look: 1 }, t);
    sheet(ctx, 1300, 560, 520, 560, { title: ['PEACE', 'TERMS'], tpx: 70, lines: 4, pad: 60, rot: 0.03 });
    // dotted line waiting for a signature
    ctx.save(); ctx.translate(1300, 740); ctx.rotate(0.03); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.moveTo(-180, 0); ctx.lineTo(180, 0); ctx.stroke(); ctx.setLineDash([]); txt(ctx, 'sign here, Britain', 0, 36, 34, { f: F.hand }); ctx.restore();
    // pen bobbing, waiting
    ctx.save(); ctx.translate(1520, 690 + Math.sin(t * 3) * 10); ctx.rotate(0.7); inkStyle(ctx, 6); ctx.fillStyle = C.ink; rr(ctx, -10, -90, 20, 150, 6); ctx.fill(); ctx.fillStyle = C.gold; ctx.fillRect(-10, -90, 20, 22); ctx.restore();
    big(ctx, 'JULY 1940', 1300, 170, 90, pop(t, a - 0.1), { c: C.paper });
  });
  fx('paper', at(L) + 0.2, { gain: 0.4 }); fx('pop', a - 0.1, { gain: 0.3 }); }
// The speech: an appeal to reason
{ const L = 'In July, he gave a speech', a = at(L, 'appeal');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#7d7466', '#5a5348');
    // a long plain banner
    ctx.save(); ctx.translate(960, 170); ctx.rotate(Math.sin(t * 1.1) * 0.006); inkStyle(ctx, 8); ctx.fillStyle = '#8a3a30'; rr(ctx, -760, -90, 1520, 180, 10); ctx.fill(); ctx.stroke(); ctx.restore();
    const pa = win(t, a - 0.15, a + 0.4); txt(ctx, '“AN APPEAL TO REASON”', 960, 172, 84, { c: C.paper, a: pa, st: C.ink, sw: 10 });
    podium(ctx, 960, 900, '#5a4a3a');
    PX(ctx, 'hit', 960, 760, 1.35, { mouth: 'shout', brows: 'angry', armR: t > a ? 'up' : 'point', armL: 'fwd', talk: true }, t);
    crowd(ctx, 980, 12, t, { seed: 31, cheer: true });
    chip(ctx, 'BERLIN · 19 JULY 1940', win(lt, 0.3, 0.7), { col: C.slate, y: 300 });
  }, { punch: a - at(L) + 0.3 });
  fx('buzz', at(L) + 0.3, { gain: 0.12, dur: 1.2 }); fx('pop', a, { gain: 0.35 }); }
// The BBC answer, within the hour
{ const L = "Britain's answer came within the hour", a = at(L, 'hour'), b = at(L, 'bbc');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#C9C3B0', '#7f735c', { fy: 860 });
    // acoustic panels
    inkStyle(ctx, 5); for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#b3ab95' : '#bdb59f'; rr(ctx, 90 + i * 300, 120, 250, 520, 8); ctx.fill(); ctx.stroke(); }
    // ON AIR light
    const on = t > b - 0.2; inkStyle(ctx, 7); ctx.fillStyle = on ? (Math.sin(t * 5) > -0.3 ? C.red : '#8a2a22') : '#5a4a46'; rr(ctx, 1380, 80, 340, 110, 14); ctx.fill(); ctx.stroke(); txt(ctx, 'ON AIR', 1550, 138, 64, { c: on ? C.white : '#9a8a86' });
    // clock: an hour passing
    const mm = clamp((t - at(L) + 0.2) / 2.6) * 52; clock(ctx, 420, 330, 150, 9, mm);
    txt(ctx, '< 1 HOUR', 420, 540, 54, { c: C.ink, a: win(t, a - 0.2, a + 0.2) });
    PX(ctx, 'civ', 1150, 1030, 1.5, { mouth: 'smirk', brows: 'up', bow: C.ink, look: -1, dir: -1, armL: 1.2 }, t);
    desk(ctx, 1150, 1040, 760, 190);
    // big ribbon microphone
    inkStyle(ctx, 7); ctx.fillStyle = '#3a3a36'; ctx.fillRect(860, 640, 18, 230); ctx.strokeRect(860, 640, 18, 230); ctx.fillStyle = '#8c8c86'; rr(ctx, 815, 520, 108, 150, 30); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(42,42,42,0.5)'; ctx.lineWidth = 4; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(830, 545 + i * 25); ctx.lineTo(908, 545 + i * 25); ctx.stroke(); }
    cap(ctx, 'BBC radio, the same evening', win(t, b, b + 0.4));
  });
  fx('tick', at(L) + 0.2, { gain: 0.25 }); for (let i = 0; i < 6; i++) fx('tick', at(L) + 0.5 + i * 0.35, { gain: 0.2, minor: true }); fx('blip', b - 0.2, { gain: 0.3 }); }
// No.
{ const L = 'No.', a = at(L);
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#C9C3B0', '#9b9282');
    // shock lines
    ctx.save(); ctx.translate(960, 520); for (let i = 0; i < 24; i++) { const an = i * TAU / 24 + t * 0.2, r0 = 420 + Math.sin(t * 9 + i) * 20; ctx.strokeStyle = 'rgba(42,42,42,0.25)'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(Math.cos(an) * r0, Math.sin(an) * r0 * 0.7); ctx.lineTo(Math.cos(an) * (r0 + 300), Math.sin(an) * (r0 + 300) * 0.7); ctx.stroke(); } ctx.restore();
    leaflets(ctx, lt, 18, { s: 1.0, seed: 6 });
    // the microphone, shaking
    ctx.save(); ctx.translate(250 + Math.sin(t * 40) * 3, 900); inkStyle(ctx, 7); ctx.fillStyle = '#3a3a36'; ctx.fillRect(-9, -200, 18, 230); ctx.strokeRect(-9, -200, 18, 230); ctx.fillStyle = '#8c8c86'; rr(ctx, -54, -340, 108, 150, 30); ctx.fill(); ctx.stroke(); ctx.restore();
    big(ctx, 'NO.', 1000, 540, 520, pop(t, a - 0.08, 0.2), { c: C.red, rot: -0.04 });
  }, { punch: 0.35 });
  fx('impact', a, { gain: 0.6 }); fx('thud', a + 0.02, { gain: 0.5, f: 55 }); }
// Operation Sea Lion
{ const L = 'So Hitler ordered an invasion', a = at(L, 'operation'), b = at(L, 'invasion');
  sc(['So Hitler ordered an invasion', 'ordered'], (ctx, t, lt) => {
    room(ctx, '#8E8676', '#5f574a', { fy: 860, stripes: true });
    // wall map of the Channel with a big arrow
    ctx.save(); ctx.translate(560, 390); inkStyle(ctx, 8); ctx.fillStyle = '#6b4a2f'; rr(ctx, -380, -250, 760, 500, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.sea; ctx.fillRect(-350, -220, 700, 440); ctx.fillStyle = C.land; ctx.beginPath(); ctx.moveTo(-350, -220); ctx.lineTo(350, -220); ctx.lineTo(350, -110); ctx.quadraticCurveTo(100, -40, -100, -80); ctx.quadraticCurveTo(-250, -90, -350, -60); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-350, 220); ctx.lineTo(-350, 120); ctx.quadraticCurveTo(0, 60, 350, 100); ctx.lineTo(350, 220); ctx.closePath(); ctx.fill(); ctx.stroke();
    txt(ctx, 'BRITAIN', 0, -170, 40, { f: F.fell }); txt(ctx, 'FRANCE', 0, 180, 40, { f: F.fell }); ctx.restore();
    arrow(ctx, 560, 560, 600, 300, win(t, b - 0.1, b + 0.6), C.slate, 30);
    PX(ctx, 'hit', 380, 1060, 1.7, { mouth: 'shout', brows: 'angry', armR: 'point', look: 1, talk: true }, t);
    c6folder(ctx, 1420, 520, 1.15, pop(t, a - 0.1));
  });
  fx('whoosh', b, { gain: 0.3 }); fx('slap', a, { gain: 0.5 }); }
// Twenty miles of sea
{ const L = 'There was just one problem.', a = at(L, 'twenty'), b = at(L, 'one');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 1.5, lat: 51.06, z: 380 }, { lon: 1.58, lat: 51.04, z: 560 }, () => ({ labels: ['gbr', 'fra'], cities: [['dover', 'Dover', -1], ['calais', 'Calais', 1]] }), (cam) => {
      const d = proj(cam, 1.31, 51.13), c = proj(cam, 1.86, 50.95), p = eout(win(t, a - 0.2, a + 0.5));
      if (p > 0) { const ang = Math.atan2(c[1] - d[1], c[0] - d[0]), len = Math.hypot(c[0] - d[0], c[1] - d[1]); ctx.save(); ctx.translate(d[0], d[1]); ctx.rotate(ang); inkStyle(ctx, 6); ctx.fillStyle = '#E8D9A8'; rr(ctx, -10, -30, (len + 20) * p, 60, 6); ctx.fill(); ctx.stroke(); ctx.lineWidth = 4; for (let i = 0; i <= 20; i++) { const x = i * len / 20; if (x > (len + 10) * p) break; ctx.beginPath(); ctx.moveTo(x, -30); ctx.lineTo(x, i % 5 ? -14 : 0); ctx.stroke(); } ctx.restore(); }
      big(ctx, '~20 MILES', (d[0] + c[0]) / 2, Math.min(d[1], c[1]) - 170, 110, pop(t, a + 0.1), { c: C.paper });
    });
    big(ctx, 'ONE PROBLEM:', 960, 150, 90, pop(t, b - 0.1), { c: C.gold });
  });
  fx('pop', b - 0.1, { gain: 0.3 }); fx('stroke', a - 0.2, { material: 'marker', gain: 0.4, dur: 0.6 }); fx('ding', a + 0.2, { gain: 0.3, f: 'E5' }); }
// German navy damaged vs Royal Navy
{ const L = 'After Norway, the German navy was badly damaged', a = at(L, 'damaged'), b = at('and the Royal Navy was still the biggest', 'royal'), c = at('and the Royal Navy was still the biggest', 'biggest');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#A9BCC4', bot: '#D6D3C2' }); sea(ctx, 640, t);
    // damaged German ship: listing, smoke, patches
    const gx = t > b ? lerp(560, 360, eout(win(t, b, b + 0.8))) : 560;
    ship(ctx, gx, 820, 0.8, { col: '#55606b', deck: '#6b7680', list: 0.06 });
    smokeCols(ctx, t, [gx - 100], 760, { c: '60,60,60' });
    if (t > a - 0.3) { inkStyle(ctx, 5); ctx.fillStyle = C.white; for (const [px_, py_] of [[-120, -12], [60, -6], [160, -18]]) { ctx.save(); ctx.translate(gx + px_ * 0.8, 820 + py_); ctx.rotate(0.4); ctx.fillRect(-26, -9, 52, 18); ctx.strokeRect(-26, -9, 52, 18); ctx.rotate(-0.8); ctx.fillRect(-26, -9, 52, 18); ctx.strokeRect(-26, -9, 52, 18); ctx.restore(); } }
    tag(ctx, 'GERMAN NAVY', gx, 940, { px: 40, col: C.slate });
    if (t > a - 0.3) txt(ctx, 'damaged', gx, 1010, 50, { f: F.kal, w: 700, c: C.red, a: win(t, a - 0.2, a + 0.2) });
    // the Royal Navy fleet steaming in
    const k = eout(win(t, b - 0.2, b + 1.0));
    if (k > 0) { for (let i = 0; i < 6; i++) { const x = lerp(2400, 1000 + (i % 3) * 300, k) + Math.floor(i / 3) * 140, y = 740 + Math.floor(i / 3) * 170; ship(ctx, x, y, 0.62 + Math.floor(i / 3) * 0.12, { col: '#4f5a63', flag: C.dusk, flip: true }); }
      tag(ctx, 'ROYAL NAVY', 1460, 1010, { px: 44, col: C.dusk });
      big(ctx, 'No. 1 IN THE WORLD', 1300, 190, 90, pop(t, c), { c: C.gold }); }
  });
  fx('thud', a, { gain: 0.4, f: 60 }); fx('whoosh', b - 0.2, { gain: 0.35, dur: 1 }); fx('ding', c, { gain: 0.3, f: 'G5' }); }
// River barges towed by tugs
{ const L = 'Many of the invasion boats were river barges', a = at(L, 'barges'), b = at(L, 'tugs');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#B4C3C6', bot: '#DCD6C2' });
    // river banks with poplars
    ctx.fillStyle = '#8d9a6a'; ctx.fillRect(0, 520, VW, 140); for (let i = 0; i < 14; i++) { const x = 60 + i * 140; inkStyle(ctx, 5); ctx.fillStyle = '#5b4a3a'; ctx.fillRect(x - 5, 470, 10, 60); ctx.fillStyle = '#6B7A4B'; ctx.beginPath(); ctx.ellipse(x, 430, 34, 70 + Math.sin(t + i) * 3, 0, 0, TAU); ctx.fill(); ctx.stroke(); }
    sea(ctx, 650, t, { top: '#8FA6A0', bot: '#7a9590', n: 30 });
    const dx = (lt * 40) % 2600;
    const tx = 1500 + lt * 40, b1 = tx - 560, b2 = b1 - 470;
    c6tug(ctx, tx, 800, 1.3, t);
    inkStyle(ctx, 5); ctx.strokeStyle = '#5b4a3a'; ctx.beginPath(); ctx.moveTo(tx - 140, 790); ctx.quadraticCurveTo(tx - 260, 820, b1 + 270, 790); ctx.moveTo(b1 - 270, 790); ctx.quadraticCurveTo(b1 - 330, 820, b2 + 270, 790); ctx.stroke();
    c6barge(ctx, b1, 820, 1.25, t, { label: 'RHEIN 7' }); c6barge(ctx, b2, 830, 1.25, t + 1, { label: 'ELBE 12' });
    tag(ctx, 'RIVER BARGE', b1, 960, { px: 44, col: C.slate }); if (t > b - 0.2) tag(ctx, 'TUG', tx, 950, { px: 44, col: C.ink });
    big(ctx, 'THE INVASION FLEET...', 960, 170, 100, pop(lt, 0.15), { c: C.paper });
  });
  fx('whoosh', at(L) + 0.1, { gain: 0.2, dur: 1 }); fx('pop', b, { gain: 0.3 }); }
// Not ideal for the English Channel
{ const L = 'Not ideal for the English Channel.', a = at(L, 'ideal');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#7f8f98', bot: '#B7BDB6', cc: 'rgba(90,100,110,0.5)' });
    // big choppy waves
    const wave = (x, base, amp) => base + Math.sin(x * 0.006 + t * 2.2) * amp + Math.sin(x * 0.013 - t * 3.1) * amp * 0.4;
    ctx.fillStyle = '#6E878C'; ctx.beginPath(); ctx.moveTo(0, VH); for (let x = 0; x <= VW; x += 20) ctx.lineTo(x, wave(x, 640, 50)); ctx.lineTo(VW, VH); ctx.closePath(); ctx.fill(); inkStyle(ctx, 6); ctx.stroke();
    const by = wave(900, 640, 50), ang = Math.atan2(wave(940, 640, 50) - wave(860, 640, 50), 80);
    c6barge(ctx, 900, by + 10, 1.6, t, { rot: ang * 1.4, sick: 2, label: 'RHEIN 7' });
    c6tug(ctx, 1620, wave(1620, 640, 50) + 6, 1.2, t, { rot: Math.atan2(wave(1660, 640, 50) - wave(1580, 640, 50), 80) * 1.4 });
    ctx.fillStyle = '#5f787d'; ctx.beginPath(); ctx.moveTo(0, VH); for (let x = 0; x <= VW; x += 20) ctx.lineTo(x, wave(x + 400, 840, 60)); ctx.lineTo(VW, VH); ctx.closePath(); ctx.fill(); ctx.stroke();
    // spray
    const r = H.rng(3); ctx.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 30; i++) { const ph = (t * 1.3 + r()) % 1, x = 600 + r() * 800, y = by - ph * 200; ctx.globalAlpha = 1 - ph; ctx.beginPath(); ctx.arc(x + ph * 60, y, 6 + r() * 6, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
    stamp(ctx, 'NOT IDEAL', 1400, 230, win(t, a - 0.15, a + 0.1), { px: 110 });
    txt(ctx, '(he is fine)', 800, 420, 44, { f: F.kal, w: 700, c: C.paper, a: win(lt, 1.2, 1.6), st: C.ink, sw: 8 });
  });
  fx('stamp', a - 0.15, { gain: 0.5 }); fx('whoosh', at(L) + 0.1, { gain: 0.25, dur: 1 }); }
// The navy demands control of the sky
{ const L = 'So the navy said they could only cross', a = at(L, 'air'), b = at(L, 'sky');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#9FB3BF', bot: '#D9D2BC' }); sea(ctx, 820, t);
    // the empty sky above with a big question mark
    inkStyle(ctx, 6); ctx.setLineDash([20, 14]); ctx.strokeStyle = 'rgba(42,42,42,0.5)'; rr(ctx, 620, 70, 700, 330, 30); ctx.stroke(); ctx.setLineDash([]);
    txt(ctx, 'THE SKY', 970, 130, 54, { c: C.ink });
    if (t < a) big(ctx, '?', 970, 270, 160, pop(lt, 0.3), { c: C.gold }); else { for (let i = 0; i < 4; i++) fighter(ctx, 760 + i * 140 + Math.sin(t * 2 + i) * 10, 260 + (i % 2) * 50, 0.6, { col: LUFT, kind: 'me109' }); }
    PX(ctx, 'adm', 420, 1060, 1.8, { outfit: '#2c3646', mouth: 'flat', brows: 'angry', armR: 2.3, look: 1, name: '' }, t);
    tag(ctx, 'GERMAN NAVY', 420, 1010, { px: 38, col: '#2c3646' });
    bubble(ctx, 'Sky first.\nThen boats.', 680, 560, 520, 650, pop(lt, 0.6), { px: 54 });
    if (t > a - 0.3) { PX(ctx, 'gor', 1520, 1060, 1.8, { mouth: 'grin', brows: 'up', armL: 'cheer', dir: -1, look: -1 }, t); tag(ctx, 'GÖRING · AIR FORCE', 1500, 1010, { px: 36, col: C.slate }); }
  });
  fx('pop', at(L) + 0.6, { gain: 0.3 }); fx('whoosh', a, { gain: 0.3 }); }
// First, destroy the RAF
{ const L = 'First, they had to destroy the Royal Air Force.', a = at(L, 'destroy');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#A9BCC4', bot: '#DCD5C0' });
    ctx.fillStyle = '#9aa07c'; ctx.beginPath(); ctx.moveTo(0, 900); ctx.quadraticCurveTo(960, 840, VW, 900); ctx.lineTo(VW, VH); ctx.lineTo(0, VH); ctx.fill();
    for (let i = 0; i < 3; i++) fighter(ctx, 540 + i * 380 + Math.sin(t + i) * 30, 520 + Math.sin(t * 1.4 + i) * 40 + (i % 2) * 90, 1.1, { kind: i === 1 ? 'hurri' : 'spit', rot: -0.05 });
    // crosshair sliding onto them
    const k = eout(win(lt, 0, 1.0)), cx = lerp(1700, 920 + Math.sin(t * 1.3) * 40, k), cy = lerp(250, 560 + Math.sin(t * 1.7) * 30, k);
    ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(cx, cy, 230, 0, TAU); ctx.stroke(); ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(cx, cy, 110, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(cx - 300, cy); ctx.lineTo(cx - 60, cy); ctx.moveTo(cx + 60, cy); ctx.lineTo(cx + 300, cy); ctx.moveTo(cx, cy - 300); ctx.lineTo(cx, cy - 60); ctx.moveTo(cx, cy + 60); ctx.lineTo(cx, cy + 300); ctx.stroke(); ctx.restore();
    big(ctx, 'STEP 1: THE RAF', 960, 150, 100, pop(t, a - 0.1), { c: C.red });
  });
  fx('blip', at(L) + 0.2, { gain: 0.3 }); fx('thud', a, { gain: 0.4, f: 70 }); }
// Göring confident: 2,550 aircraft
{ const L = 'Göring was confident.', a = at(L, 'two'), b = at(L, 'aircraft');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#A39A88', '#6f675a', { fy: 860, stripes: true });
    PX(ctx, 'gor', 430, 1060, 2.0, { mouth: 'grin', brows: 'up', armR: 'hip', armL: 'hip', look: 1, eyes: t > b ? 'happy' : undefined }, t);
    const n = Math.round(2550 * eout(clamp((t - a + 0.1) / 1.6)));
    inkStyle(ctx, 8); ctx.fillStyle = C.paper; rr(ctx, 850, 120, 1000, 760, 18); ctx.fill(); ctx.stroke();
    if (t > a - 0.2) { bigCounter(ctx, 1350, 240, n, 150, { c: C.slate }); txt(ctx, 'GERMAN AIRCRAFT', 1350, 360, 52, { c: C.ink }); c6icons(ctx, 950, 450, 9, Math.round(45 * clamp(n / 2550)), LUFT, 0.3, 100, 70); }
    else { txt(ctx, 'HOW MANY', 1350, 420, 100, { c: C.slate }); txt(ctx, 'PLANES?', 1350, 560, 100, { c: C.slate }); }
  });
  for (let i = 0; i < 8; i++) fx('count', a + i * 0.2, { gain: 0.2, minor: true }); fx('ding', a + 1.7, { gain: 0.3, f: 'C6' }); }
// RAF: 749 fighters
{ const L = 'At the height of the battle', a = at(L, 'seven');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#D8CDB2', '#B7A88A');
    inkStyle(ctx, 8); ctx.fillStyle = C.paper; rr(ctx, 70, 110, 860, 820, 18); ctx.fill(); ctx.stroke(); rr(ctx, 990, 110, 860, 820, 18); ctx.fill(); ctx.stroke();
    bigCounter(ctx, 500, 230, 2550, 130, { c: C.slate }); txt(ctx, 'GERMAN AIRCRAFT', 500, 340, 46); c6icons(ctx, 150, 430, 8, 45, LUFT, 0.27, 96, 74);
    const n = Math.round(749 * eout(clamp((t - a + 0.1) / 1.3)));
    if (t > a - 0.3) { bigCounter(ctx, 1420, 230, n, 130, { c: C.dusk }); txt(ctx, 'RAF FIGHTERS', 1420, 340, 46); c6icons(ctx, 1080, 430, 8, Math.round(13 * clamp(n / 749)), RAF, 0.27, 96, 74); }
    else { txt(ctx, 'RAF', 1420, 450, 120, { c: C.dusk, a: pop(lt, 0.2) }); txt(ctx, '?', 1420, 650, 160, { c: C.ink, a: pop(lt, 0.4) }); }
    txt(ctx, 'VS', 960, 520, 80, { c: C.red, st: C.paper, sw: 14 });
  });
  for (let i = 0; i < 6; i++) fx('count', a + i * 0.2, { gain: 0.2, minor: true }); fx('thud', a + 1.3, { gain: 0.4, f: 60 }); }
// A secret system: Chain Home masts on the coast
{ const L = 'But Britain had a secret system.', a = at(L, 'secret'), b = at('Along the coast stood tall masts', 'masts'), c = at('Along the coast stood tall masts', 'chain');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#9FB3BF', bot: '#E2D8C0' }); sea(ctx, 760, t);
    // white cliffs on the left
    inkStyle(ctx, 7); ctx.fillStyle = '#EDE7D8'; ctx.beginPath(); ctx.moveTo(0, 640); ctx.lineTo(980, 600); ctx.lineTo(1060, 700); ctx.lineTo(1020, 900); ctx.lineTo(1100, VH); ctx.lineTo(0, VH); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#8d9a6a'; ctx.beginPath(); ctx.moveTo(0, 640); ctx.lineTo(980, 600); ctx.lineTo(990, 625); ctx.lineTo(0, 670); ctx.closePath(); ctx.fill(); ctx.stroke();
    const rev = eout(win(t, b - 0.4, b + 0.6));
    for (let i = 0; i < 3; i++) { const x = 220 + i * 300, y = 650 - i * 14; if (rev > 0) { ctx.save(); ctx.globalAlpha = 1; radarMast(ctx, x, y, 0.85, { pulse: rev > 0.9, reach: 900 }); ctx.restore(); }
      // covers being pulled off
      if (rev < 1) { ctx.save(); ctx.translate(x, y - 260 - rev * 600); ctx.rotate(rev * 0.8 * (i % 2 ? 1 : -1)); inkStyle(ctx, 6); ctx.fillStyle = C.slateL; ctx.beginPath(); ctx.moveTo(-110, 270); ctx.quadraticCurveTo(-60 + Math.sin(t * 3 + i) * 10, -40, 0, -230); ctx.quadraticCurveTo(60, -40, 110 + Math.sin(t * 3 + i) * 10, 270); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } }
    if (rev < 0.5) stamp(ctx, 'TOP SECRET', 520, 330, win(t, a - 0.1, a + 0.15), { px: 100 });
    if (t > c - 0.3) tag(ctx, 'CHAIN HOME', 520, 980, { px: 60, col: C.dusk });
  });
  fx('stamp', a - 0.1, { gain: 0.5 }); fx('whoosh', b - 0.4, { gain: 0.4, dur: 0.8 }); fx('blip', b + 0.6, { gain: 0.3 }); fx('pop', c, { gain: 0.3 }); }
// Radar: 80 miles
{ const L = 'Radar. It could spot planes', a = at(L, 'planes'), b = at(L, 'eighty'), c = at(L, 'crossed');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 0.6, lat: 51.3, z: 125 }, { lon: 1.4, lat: 51.0, z: 140 }, () => ({ labels: ['fra', 'bel'], cities: ['london', 'dover'] }), (cam) => {
      const st = [[1.4, 52.0], [1.31, 51.15], [0.33, 50.82], [-0.5, 50.82]], R = 1.85 * cam.z;
      for (const q of st) { const [x, y] = proj(cam, q[0], q[1]); ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R, -0.95, 1.6); ctx.closePath(); ctx.fill(); ctx.restore();
        for (let i = 0; i < 2; i++) { const ph = (t * 0.5 + i / 2 + q[0]) % 1; ctx.strokeStyle = `rgba(210,168,76,${0.9 * (1 - ph)})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, ph * R, -0.95, 1.6); ctx.stroke(); }
        ctx.fillStyle = C.ink; ctx.fillRect(x - 6, y - 26, 12, 26); }
      // incoming raid over France, blips once inside range
      const k = clamp((t - a + 0.3) / 5);
      for (let i = 0; i < 5; i++) { const lon = 3.6 - k * 1.4 + (i % 3) * 0.25, lat = 50.2 + i * 0.12 + k * 0.4, [x, y] = proj(cam, lon, lat); if (t < a - 0.3) continue; fighter(ctx, x, y, 0.32, { col: LUFT, kind: 'bomber', flip: true }); if (t > b) { const bl = (t * 2 + i * 0.3) % 1; ctx.strokeStyle = `rgba(178,58,46,${1 - bl})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, 30 + bl * 50, 0, TAU); ctx.stroke(); } }
    });
    big(ctx, 'RADAR', 960, 150, 120, pop(lt, 0.15), { c: C.paper });
    if (t > b - 0.2) big(ctx, '~80 MILES', 1500, 900, 100, pop(t, b), { c: C.gold });
  });
  fx('blip', at(L) + 0.2, { gain: 0.35 }); fx('blip', b, { gain: 0.35, f: 'A5' }); fx('blip', b + 0.6, { gain: 0.25, minor: true }); }
// The operations room
{ const L = 'Every report went to operations rooms', a = at(L, 'women'), b = at(L, 'markers');
  sc(L, (ctx, t, lt) => {
    c6ops(ctx, t);
    if (t > a - 0.2) tag(ctx, "WOMEN'S AUXILIARY AIR FORCE", 960, 548, { px: 40, col: C.dusk });
    cap(ctx, 'An RAF operations room', win(lt, 0.4, 0.8), { y: 1010 });
  }, { punch: b - at(L) + 0.2 });
  fx('typing', at(L) + 0.2, { gain: 0.15, dur: 1.5 }); fx('slap', b, { gain: 0.3 }); }
// Commanders see the whole battle (top-down table)
{ const L = 'so commanders could see the whole battle';
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 0.6, lat: 51.15, z: 300 }, { lon: 0.6, lat: 51.15, z: 260 }, () => ({ cities: ['london', 'biggin', 'dover'] }), (cam) => {
      for (let i = 0; i < 6; i++) { const r = H.rng(70 + i), ph = (t * 0.08 + r()) % 1, lon = 2.0 - ph * 1.6 + r() * 0.3, lat = 50.6 + r() * 0.7; counter(ctx, cam, lon, lat, C.red, 1.1, 'arm'); }
      for (let i = 0; i < 4; i++) { const r = H.rng(90 + i), ph = (t * 0.1 + r()) % 1, lon = 0.2 + ph * 0.9 + r() * 0.2, lat = 50.95 + r() * 0.25; counter(ctx, cam, lon, lat, RAF, 1.1, 'inf'); }
    });
    // wooden table edge frame + rakes reaching in
    inkStyle(ctx, 10); ctx.fillStyle = '#6b4a2f'; ctx.beginPath(); ctx.rect(0, 0, VW, VH); ctx.rect(70, 70, VW - 140, VH - 140); ctx.fill('evenodd'); ctx.strokeRect(70, 70, VW - 140, VH - 140);
    ctx.strokeStyle = '#8a6d45'; ctx.lineWidth = 12; for (const [x0, y0, x1, y1] of [[0, 1080, 520 + Math.sin(t) * 40, 760], [1920, 1080, 1400 + Math.sin(t * 1.2) * 40, 780]]) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x1 - 40, y1 - 10); ctx.lineTo(x1 + 40, y1 + 10); ctx.stroke(); }
    big(ctx, 'THE WHOLE PICTURE', 960, 180, 100, pop(lt, 0.3), { c: C.paper });
  });
  fx('slap', at(L) + 0.4, { gain: 0.25 }); }
// The system bought them minutes
{ const L = 'And the system bought them minutes.', a = at(L, 'minutes');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#55606b', '#3b4650');
    radarMast(ctx, 300, 1000, 0.9, { reach: 600 });
    // stopwatch
    ctx.save(); ctx.translate(1100, 560); ctx.rotate(Math.sin(t * 2) * 0.03); inkStyle(ctx, 10); ctx.fillStyle = C.grey; rr(ctx, -40, -400, 80, 70, 12); ctx.fill(); ctx.stroke(); ctx.restore();
    clock(ctx, 1100, 580, 300, 0, (lt * 12) % 60, { col: C.paper });
    // price tag
    ctx.save(); ctx.translate(1480, 330); ctx.rotate(0.2 + Math.sin(t * 2) * 0.05); inkStyle(ctx, 6); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-40, -60); ctx.lineTo(160, -60); ctx.lineTo(160, 60); ctx.lineTo(-40, 60); ctx.lineTo(-90, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); txt(ctx, 'PAID', 60, 4, 50, { c: C.ink }); ctx.restore();
    big(ctx, '+ MINUTES', 1100, 990, 110, pop(t, a), { c: C.gold });
  });
  fx('tick', at(L) + 0.2, { gain: 0.25 }); fx('ding', at(L, 'bought'), { gain: 0.3, f: 'E6' }); fx('pop', a, { gain: 0.3 }); }
// Raid 20 min vs fighters 16 min
{ const L = 'A raid took about twenty minutes', a = at(L, 'twenty'), b = at('Fighters needed about sixteen', 'sixteen'), c0 = at('Fighters needed about sixteen');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#D8CDB2', '#B7A88A');
    const X0 = 420, PXM = 62; // px per minute
    inkStyle(ctx, 4); ctx.strokeStyle = 'rgba(42,42,42,0.25)'; for (let m = 0; m <= 20; m += 5) { const x = X0 + m * PXM; ctx.beginPath(); ctx.moveTo(x, 230); ctx.lineTo(x, 900); ctx.stroke(); txt(ctx, m + ' min', x, 950, 38, { f: F.hand }); }
    // row 1: raid
    const p1 = eout(win(t, a - 0.3, a + 0.8)); inkStyle(ctx, 7); ctx.fillStyle = C.red; rr(ctx, X0, 330, 20 * PXM * p1, 120, 14); ctx.fill(); ctx.stroke();
    fighter(ctx, 230, 380, 0.75, { col: LUFT, kind: 'bomber' }); txt(ctx, 'RAID', 230, 480, 46, { c: C.red });
    if (p1 > 0.9) txt(ctx, '20', X0 + 20 * PXM - 70, 392, 80, { c: C.white });
    // row 2: fighters climbing
    const p2 = eout(win(t, Math.min(b - 0.3, c0 + 0.2), b + 0.8)); if (t > c0 - 0.2) { ctx.fillStyle = RAF; rr(ctx, X0, 620, Math.max(1, 16 * PXM * p2), 120, 14); ctx.fill(); ctx.stroke(); fighter(ctx, 230, 670, 0.75, { kind: 'spit', rot: -0.15 }); txt(ctx, 'FIGHTERS', 230, 770, 46, { c: C.olive }); if (p2 > 0.9) txt(ctx, '16', X0 + 16 * PXM - 70, 682, 80, { c: C.white }); }
    // a little plane flying along row 1
    const u = (lt * 0.12) % 1; fighter(ctx, X0 + 20 * PXM * p1 * u, 300, 0.35, { col: LUFT, kind: 'bomber' });
    big(ctx, 'THE RACE', 960, 150, 100, pop(lt, 0.15), { c: C.paper });
  });
  fx('roller', a - 0.3, { gain: 0.3, dur: 1 }); fx('roller', b - 0.3, { gain: 0.3, dur: 1 }); }
// 4 minutes to decide
{ const L = 'So the RAF had roughly four minutes', a = at(L, 'four'), b = at(L, 'decide');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#55606b', '#3b4650');
    PX(ctx, 'dow', 600, 1040, 1.6, { mouth: 'grit', brows: 'worry', sweat: true, armR: 'fwd', look: 1, name: '' }, t);
    desk(ctx, 600, 1050, 760, 200);
    // telephone on the desk, ringing
    { const sh = Math.sin(t * 40) * (Math.sin(t * 3) > 0 ? 4 : 0); ctx.save(); ctx.translate(800 + sh, 840); inkStyle(ctx, 6); ctx.fillStyle = C.ink; rr(ctx, -70, -50, 140, 60, 14); ctx.fill(); ctx.stroke(); rr(ctx, -90, -90, 180, 36, 16); ctx.fill(); ctx.stroke(); ctx.restore(); }
    const sec = Math.floor(lt * 2) % 60; clock(ctx, 1400, 520, 230, 0, sec, { col: C.paper, hand: C.red });
    big(ctx, '4 MINUTES', 1400, 150, 130, pop(t, a), { c: C.gold });
    big(ctx, 'TO DECIDE', 1400, 900, 100, pop(t, b - 0.2), { c: C.paper });
  }, { punch: a - at(L) + 0.2 });
  for (let i = 0; i < 8; i++) fx('tock', at(L) + 0.2 + i * 0.45, { gain: 0.3, minor: true }); fx('impact', a, { gain: 0.4 }); }
// July: battles over the Channel
{ const L = 'The battle began over the Channel in July.';
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#9FB3BF', bot: '#D9D2BC' }); sea(ctx, 860, t);
    for (let i = 0; i < 4; i++) ship(ctx, 300 + i * 420 - lt * 15, 960, 0.3, { col: '#6b6f73', smoke: true });
    const A = (u) => [960 + Math.cos(u * TAU) * 520, 460 + Math.sin(u * TAU) * 220];
    const u0 = (lt * 0.14) % 1;
    c6fly(ctx, A, u0 + 0.5, 0.95, { kind: 'spit' }); c6fly(ctx, A, u0 + 0.42, 0.95, { col: LUFT, kind: 'me109' });
    const B2 = (u) => [960 + Math.cos(-u * TAU + 1) * 380, 380 + Math.sin(-u * TAU + 1) * 160];
    c6fly(ctx, B2, (lt * 0.12) % 1 + 1, 0.7, { kind: 'hurri' });
    chip(ctx, 'JULY 1940', win(lt, 0.2, 0.6), { col: C.slate });
    txt(ctx, 'convoys in the Channel', 960, 1000, 46, { f: F.kal, w: 700, c: C.paper, st: C.ink, sw: 8, a: win(lt, 1.0, 1.4) });
  });
  fx('whoosh', at(L) + 0.3, { gain: 0.35, dur: 1.2 }); fx('whoosh', at(L) + 2.0, { gain: 0.25, dur: 1 }); }
// August: airfields and radar stations
{ const L = 'In August, the Germans went after the airfields', a = at(L, 'airfields'), b = at(L, 'radar');
  sc(L, (ctx, t, lt) => {
    c6air(ctx, t, { hangars: [300, 800] });
    if (t > a - 0.2) smokeCols(ctx, t, [250, 820], 600);
    radarMast(ctx, 1600, 700, 0.7, { pulse: t < b });
    if (t > b - 0.1) smokeCols(ctx, t, [1560], 640, { c: '70,70,70' });
    // Stukas diving
    for (let i = 0; i < 3; i++) { const ph = (lt * 0.3 + i / 3) % 1, x = 1700 - ph * 1500 + i * 60, y = 100 + ph * 360; fighter(ctx, x, y, 0.75, { col: LUFT, kind: 'stuka', flip: true, rot: -0.35 }); }
    chip(ctx, 'AUGUST 1940', win(lt, 0.2, 0.6), { col: C.slate });
    if (t > a - 0.1) tag(ctx, 'AIRFIELDS', 560, 820, { px: 50, col: C.slate });
    if (t > b - 0.1) tag(ctx, 'RADAR', 1600, 820, { px: 50, col: C.slate });
  });
  fx('whoosh', at(L) + 0.2, { gain: 0.3 }); fx('thud', a, { gain: 0.4, f: 55 }); fx('thud', b, { gain: 0.4, f: 55 }); }
// Eagle Day ... It wasn't.
{ const L = 'August the thirteenth, Eagle Day', a = at(L, 'eagle'), b = at(L, 'knockout'), c = at('It wasn', 'wasnt');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#B4C3C6', '#DCD6C2');
    ctx.fillStyle = '#9aa07c'; ctx.fillRect(0, 900, VW, 180);
    const miss = t > c - 0.2;
    PX(ctx, 'gor', 480, 1050, 1.9, { mouth: miss ? 'o' : 'grin', brows: miss ? 'worry' : 'angry', eyes: miss ? 'wide' : undefined, armR: 1.3, look: 1, sweat: miss }, t);
    // the giant boxing glove
    const k = eio(win(t, b - 0.3, b + 0.3)), back = miss ? eout(win(t, c - 0.2, c + 0.3)) : 0, gx = lerp(1000, 1380, k) - back * 300;
    ctx.save(); inkStyle(ctx, 8); ctx.fillStyle = '#8a7660'; ctx.fillRect(700, 570, gx - 840, 60); ctx.strokeRect(700, 570, gx - 840, 60); ctx.translate(gx, 600); ctx.fillStyle = C.red; ctx.beginPath(); ctx.ellipse(0, 0, 150, 120, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(-30, -110, 60, 40, -0.3, 0, TAU); ctx.fill(); ctx.stroke(); txt(ctx, 'EAGLE DAY', 0, 10, 40, { c: C.white }); ctx.restore();
    // the Spitfire: ducks out of the way
    const dodge = eout(win(t, b - 0.1, b + 0.2)); fighter(ctx, 1500, 600 - dodge * 300 + Math.sin(t * 2) * 10, 1.3, { kind: 'spit', flip: true, rot: dodge * 0.2 });
    stamp(ctx, '13 AUGUST', 1450, 170, win(t, at(L, 'thirteenth') - 0.1, at(L, 'thirteenth') + 0.15), { px: 80 });
    if (miss) { big(ctx, 'MISSED.', 1200, 860, 140, pop(t, c - 0.05), { c: C.red, rot: -0.04 }); for (let i = 0; i < 4; i++) { const an = t * 4 + i * TAU / 4; txt(ctx, '★', 480 + Math.cos(an) * 110, 300 + Math.sin(an) * 30, 50, { c: C.gold }); } }
  }, { punch: c - at(L) + 0.1 });
  fx('stamp', at(L, 'thirteenth'), { gain: 0.5 }); fx('whoosh', b - 0.3, { gain: 0.5, dur: 0.5 }); fx('error', c, { gain: 0.35 }); fx('slap', c + 0.15, { gain: 0.4 }); }
// The Few
{ const L = 'The pilots who fought it are remembered', a = at(L, 'few');
  sc(L, (ctx, t, lt) => {
    c6air(ctx, t, { hangars: [1650] });
    fighter(ctx, 960, 640, 2.0, { kind: 'spit' });
    for (let i = 0; i < 6; i++) PX(ctx, 'rafp', 260 + i * 280, 1040, 1.0, { mouth: i % 2 ? 'smile' : 'grin', brows: 'up', seed: i, armR: i === 2 ? 'wave' : 'down', waveR: i === 2 }, t + i);
    big(ctx, 'THE FEW', 960, 170, 170, pop(t, a - 0.1), { c: C.gold });
  }, { punch: a - at(L) + 0.2 });
  fx('success', a, { gain: 0.3 }); }
// Average age ~20
{ const L = 'The average RAF fighter pilot', a = at(L, 'twenty');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#A9BCC4', '#DCD5C0');
    PX(ctx, 'rafp', 560, 1180, 2.6, { mouth: 'grin', brows: 'up', look: 1, noShadow: true }, t);
    // birthday cake with candles
    ctx.save(); ctx.translate(1400, 900); inkStyle(ctx, 7); ctx.fillStyle = C.paper; rr(ctx, -260, -170, 520, 170, 20); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.rose; rr(ctx, -260, -170, 520, 50, 20); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 10; i++) { const x = -225 + i * 50; ctx.fillStyle = i % 2 ? C.blue : C.gold; ctx.fillRect(x - 7, -250, 14, 80); ctx.strokeRect(x - 7, -250, 14, 80); ctx.fillStyle = '#F2B84B'; ctx.beginPath(); ctx.ellipse(x + Math.sin(t * 8 + i) * 2, -270, 9, 16, 0, 0, TAU); ctx.fill(); }
    ctx.restore();
    big(ctx, 'AVERAGE AGE', 1400, 230, 90, pop(lt, 0.2), { c: C.paper });
    big(ctx, '~20', 1400, 420, 200, pop(t, a), { c: C.dusk });
  });
  fx('pop', a, { gain: 0.4 }); fx('sparkle', a + 0.1, { gain: 0.25 }); }
// One in five
{ const L = 'And about one in five of them', a = at(L, 'one'), b = at(L, 'british');
  sc(L, (ctx, t, lt) => {
    c6air(ctx, t, { hangars: [] });
    for (let i = 0; i < 5; i++) { const hi = i === 3 && t > a - 0.1, jump = hi ? Math.abs(Math.sin(t * 5)) * 30 : 0; if (hi) { const g = ctx.createRadialGradient(260 + i * 350, 700, 50, 260 + i * 350, 700, 380); g.addColorStop(0, 'rgba(255,240,190,0.6)'); g.addColorStop(1, 'rgba(255,240,190,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); }
      PX(ctx, 'rafp', 260 + i * 350, 1030 - jump, 1.2, { mouth: hi ? 'grin' : 'smile', brows: 'up', seed: i, armR: hi ? 'cheer' : 'down' }, t + i); }
    big(ctx, '1 IN 5', 1310, 200, 150, pop(t, a), { c: C.gold });
    if (t > b - 0.2) txt(ctx, 'from abroad', 1310, 340, 64, { f: F.kal, w: 700, c: C.ink, st: C.paper, sw: 10, a: win(t, b - 0.2, b + 0.2) });
  });
  fx('pop', a, { gain: 0.4 }); fx('ding', b, { gain: 0.25, f: 'G5' }); }
// Poles, Czechs, New Zealanders ...
{ const L = 'Poles, Czechs, New Zealanders', words = [['poles', 'POLAND', '#B23A2E'], ['czechs', 'CZECHOSLOVAKIA', '#3f5a8a'], ['new', 'NEW ZEALAND', '#2f3b4d'], ['canadians', 'CANADA', '#9A4F3E'], ['australians', 'AUSTRALIA', '#4A5A6A'], ['south', 'SOUTH AFRICA', '#6B7A4B'], ['americans', 'USA', '#C9774B']];
  const T = words.map((w) => at(L, w[0]));
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#B9C4BE', '#E2D8C0'); ctx.fillStyle = '#9aa77a'; ctx.fillRect(0, 860, VW, 220);
    for (let i = 0; i < 7; i++) { const x = 170 + i * 263, p = pop(t, T[i] - 0.1); PX(ctx, 'rafp', x, 1000, 0.95, { mouth: p > 0 ? 'grin' : 'flat', brows: 'up', seed: i, armR: p > 0 && t < T[i] + 0.8 ? 'wave' : 'down', waveR: true }, t + i);
      if (p > 0) { ctx.save(); ctx.translate(x, i % 2 ? 330 : 200); ctx.scale(p, p); tag(ctx, words[i][1], 0, 0, { px: words[i][1].length > 11 ? 26 : 34, col: words[i][2] }); ctx.restore(); inkStyle(ctx, 4); ctx.strokeStyle = 'rgba(42,42,42,0.4)'; ctx.beginPath(); ctx.moveTo(x, (i % 2 ? 330 : 200) + 30); ctx.lineTo(x, 610); ctx.stroke(); } }
    if (t > T[6] - 0.3) txt(ctx, '(just a handful)', 1750, 470, 36, { f: F.kal, w: 700, c: C.ink, a: win(t, T[6], T[6] + 0.3) });
  });
  T.forEach((x) => fx('pop', x - 0.1, { gain: 0.3 })); }
// Polish 303 Squadron
{ const L = 'The Polish 303 Squadron', a = at(L, '303'), b = at(L, 'more');
  sc(L, (ctx, t, lt) => {
    c6air(ctx, t, { hangars: [300] });
    fighter(ctx, 700, 560, 2.3, { kind: 'hurri' });
    txt(ctx, '303', 620, 560, 64, { c: C.white, st: C.ink, sw: 8, a: clamp(pop(t, a - 0.1)) });
    for (let i = 0; i < 4; i++) PX(ctx, 'rafp', 260 + i * 220, 1050, 0.8, { mouth: 'grin', brows: 'up', armR: t > b ? 'cheer' : 'down', armL: t > b && i % 2 ? 'cheer' : 'down', seed: i + 3 }, t + i);
    tag(ctx, 'POLISH · 303 SQUADRON', 620, 200, { px: 50, col: '#B23A2E' });
    // bar chart: squadrons in the battle
    inkStyle(ctx, 7); ctx.fillStyle = C.paper; rr(ctx, 1260, 260, 600, 640, 14); ctx.fill(); ctx.stroke();
    const vals = [0.45, 0.62, 0.38, 1.0, 0.55], g = eout(win(t, b - 1.0, b + 0.6));
    vals.forEach((v, i) => { const h = 440 * v * g, x = 1310 + i * 108; ctx.fillStyle = i === 3 ? C.red : C.slateL; rr(ctx, x, 840 - h, 80, Math.max(2, h), 6); ctx.fill(); ctx.stroke(); });
    if (g > 0.9) { txt(ctx, '303', 1310 + 3 * 108 + 40, 370, 40, { c: C.red }); txt(ctx, 'TOP SCORER', 1560, 310, 40, { c: C.ink }); }
  });
  fx('pop', a, { gain: 0.3 }); fx('roller', b - 0.4, { gain: 0.3, dur: 1.2 }); fx('success', b + 0.9, { gain: 0.3 }); }
// Late August: serious trouble
{ const L = 'By late August, the RAF was in serious trouble.', a = at(L, 'trouble');
  sc(L, (ctx, t, lt) => {
    c6air(ctx, t, { craters: 7, hangars: [300], top: '#9aa8ad', bot: '#cfc9b6' });
    smokeCols(ctx, t, [300], 560, { c: '70,70,70' });
    // pilots asleep in deckchairs
    for (let i = 0; i < 3; i++) { const x = 900 + i * 330, y = 1000; inkStyle(ctx, 6); ctx.fillStyle = ['#C9774B', '#7F9BB2', '#6B7A4B'][i]; ctx.beginPath(); ctx.moveTo(x - 90, y - 40); ctx.lineTo(x + 30, y - 240); ctx.lineTo(x + 90, y - 220); ctx.lineTo(x - 20, y - 20); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x - 90, y); ctx.lineTo(x + 40, y - 120); ctx.moveTo(x + 70, y); ctx.lineTo(x - 40, y - 120); ctx.stroke();
      PX(ctx, 'rafp', x + 10, y - 20, 0.75, { eyes: 'shut', mouth: 'o', brows: 'flat', rot: -0.45, seed: i, noShadow: true }, t * 0.3 + i);
      for (let z = 0; z < 3; z++) { const ph = (t * 0.5 + z / 3 + i * 0.2) % 1; txt(ctx, 'z', x + 60 + ph * 60, y - 320 - ph * 120, 30 + ph * 30, { c: C.ink, a: 1 - ph }); } }
    chip(ctx, 'LATE AUGUST 1940', win(lt, 0.2, 0.6), { col: C.slate });
    big(ctx, 'RUNNING ON EMPTY', 1200, 200, 90, pop(t, a), { c: C.red });
  });
  fx('thud', a, { gain: 0.3, f: 60 }); }
// Churchill tells Parliament
{ const L = 'On August the twentieth, Churchill told Parliament';
  sc(L, (ctx, t, lt) => {
    c6commons(ctx, t);
    PX(ctx, 'chu', 960, 1080, 1.6, { mouth: 'flat', brows: 'angry', armR: 'point', talk: true, look: 0 }, t);
    desk(ctx, 960, 1090, 900, 200, '#6b4a2f');
    cap(ctx, 'House of Commons, 20 August 1940', win(lt, 0.4, 0.8));
  });
  fx('buzz', at(L) + 0.2, { gain: 0.12, dur: 1.2 }); }
// The quote
{ const L = 'never in the field of human conflict', a = at(L, 'never'), b = at(L, 'was'), c = at(L, 'to');
  sc(L, (ctx, t, lt) => {
    const g = ctx.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, '#5a6a7a'); g.addColorStop(0.7, '#C9774B'); g.addColorStop(1, '#E0A47F'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    for (let i = 0; i < 3; i++) { const x = (lt * 70 + i * 120) % (VW + 600) - 300; fighter(ctx, x, 860 + i * 40 + Math.sin(t + i) * 8, 0.5, { col: '#2f3438', roundel: false }); }
    ctx.fillStyle = '#2f3438'; ctx.beginPath(); ctx.moveTo(0, 1000); ctx.quadraticCurveTo(960, 940, VW, 1000); ctx.lineTo(VW, VH); ctx.lineTo(0, VH); ctx.fill();
    txt(ctx, '“Never in the field of human conflict', 960, 250, 74, { c: C.paper, st: C.ink, sw: 12, a: win(t, a - 0.1, a + 0.5) });
    txt(ctx, 'was so much owed by so many', 960, 420, 90, { c: C.paper, st: C.ink, sw: 14, a: win(t, b - 0.1, b + 0.5) });
    big(ctx, 'TO SO FEW.”', 960, 620, 170, pop(t, c), { c: C.gold });
    cap(ctx, 'Winston Churchill, 20 August 1940', win(t, c + 0.3, c + 0.7), { y: 960 });
  }, { punch: c - at(L) + 0.3 });
  fx('riser', at(L), { gain: 0.25, dur: 4.5 }); fx('impact', c, { gain: 0.4 }); }
// And then, a mistake: lost bombers at night
{ const L = 'And then, a mistake.', a = at(L, 'mistake'), b = at('On the night of August the twenty fourth', 'lost'), d = at('On the night of August the twenty fourth', 'august');
  sc(L, (ctx, t, lt) => {
    const g = ctx.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, '#1e262e'); g.addColorStop(1, '#3a4854'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    const r = H.rng(8); ctx.fillStyle = 'rgba(234,223,200,0.8)'; for (let i = 0; i < 60; i++) { ctx.globalAlpha = 0.3 + 0.4 * Math.sin(t * 2 + i); ctx.beginPath(); ctx.arc(r() * VW, r() * VH * 0.8, 1.5 + r() * 2, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(234,223,200,0.9)'; ctx.beginPath(); ctx.arc(1650, 170, 60, 0, TAU); ctx.fill();
    // wandering path of the lost formation
    const W = (u) => [300 + u * 1300 + Math.sin(u * 14) * 120, 520 + Math.cos(u * 11) * 140];
    const u = clamp(lt / 7) * 0.85 + 0.08;
    ctx.save(); ctx.setLineDash([14, 14]); ctx.strokeStyle = 'rgba(234,223,200,0.6)'; ctx.lineWidth = 6; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const q = W(u * i / 60); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); ctx.restore();
    const p = W(u), q = W(u + 0.01), fl = q[0] < p[0]; fighter(ctx, p[0], p[1], 0.9, { col: '#2f3438', kind: 'bomber', flip: fl, rot: clamp((q[1] - p[1]) / Math.max(1, Math.abs(q[0] - p[0])), -0.4, 0.4) * (fl ? -1 : 1) });
    for (let i = 0; i < 3; i++) txt(ctx, '?', p[0] - 80 + i * 80, p[1] - 140 - Math.abs(Math.sin(t * 3 + i)) * 20, 70, { c: C.gold, a: win(t, b - 0.4, b) });
    big(ctx, 'A MISTAKE', 1150, 200, 120, pop(t, a - 0.1), { c: C.paper });
    chip(ctx, 'NIGHT OF 24 AUGUST 1940', win(t, d - 0.1, d + 0.3), { col: C.slate });
    // the navigator with an upside-down map (bottom right inset)
    if (t > b - 1.2) { const k = pop(t, b - 1.2); ctx.save(); ctx.translate(1560, 860); ctx.scale(k, k); inkStyle(ctx, 7); ctx.fillStyle = '#3a4854'; ctx.beginPath(); ctx.arc(0, 0, 200, 0, TAU); ctx.fill(); ctx.stroke(); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 196, 0, TAU); ctx.clip(); PX(ctx, 'lwp', 0, 330, 1.05, { mouth: 'wavy', brows: 'worry', sweat: true, armL: 1.6, armR: 1.6, noShadow: true }, t); ctx.save(); ctx.translate(0, 100); ctx.rotate(Math.PI + Math.sin(t * 2) * 0.2); sheet(ctx, 0, 0, 200, 140, { title: ['MAP'], tpx: 40, lines: 2, calm: true }); ctx.restore(); ctx.restore(); ctx.restore(); }
  });
  fx('thud', a, { gain: 0.3, f: 70 }); fx('paper', b - 1.0, { gain: 0.35 }); }
// ...and dropped their bombs on London (quiet)
{ const L = 'and dropped their bombs on London.';
  sc(L, (ctx, t, lt) => {
    c6night(ctx, t, { lights: 3 });
    for (let i = 0; i < 3; i++) fighter(ctx, 1500 - lt * 60 - i * 200, 220 + i * 50, 0.55, { col: '#151a1f', kind: 'bomber', flip: true, roundel: false });
    const r = H.rng(2); for (let i = 0; i < 4; i++) { const ph = (lt * 0.6 + r()) % 1, x = 300 + r() * 1300; ctx.fillStyle = `rgba(232,180,110,${0.5 * (1 - ph)})`; ctx.beginPath(); ctx.arc(x, 880, 40 + ph * 80, Math.PI, 0); ctx.fill(); }
    txt(ctx, 'LONDON', 960, 150, 80, { f: F.fell, c: C.paper, ls: 12, a: win(lt, 0.2, 0.7) });
  }, { quiet: true, nopush: true });
}
// Hitler had forbidden it / Britain didn't know
{ const L = 'Hitler had forbidden attacks on the capital.', a = at(L, 'forbidden'), b = at("Britain didn't know that.", 'know');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#9B9384', '#6f675a', { fy: 860, stripes: true });
    PX(ctx, 'hit', 360, 1050, 1.6, { mouth: 'frown', brows: 'angry', armR: 'point', look: 1 }, t);
    sheet(ctx, 720, 480, 340, 420, { title: ['ORDER'], tpx: 54, pad: 50, k: pop(t, a - 0.1), rot: -0.03 });
    if (t > a) { ctx.save(); ctx.translate(720, 540); inkStyle(ctx, 6); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(0, 0, 30, 60, 0, 0, TAU); ctx.fill(); ctx.restore(); txt(ctx, 'LONDON', 720, 640, 40, { c: C.ink }); cross(ctx, 720, 540, 90, win(t, a + 0.1, a + 0.5)); }
    // the wall
    inkStyle(ctx, 6); for (let r = 0; r < 14; r++) for (let c = 0; c < 2; c++) { ctx.fillStyle = (r + c) % 2 ? '#9A4F3E' : '#8a4536'; ctx.fillRect(1000 + c * 90 + (r % 2) * 45 - 45, 80 + r * 60, 90, 60); ctx.strokeRect(1000 + c * 90 + (r % 2) * 45 - 45, 80 + r * 60, 90, 60); }
    PX(ctx, 'chu', 1550, 1050, 1.6, { mouth: t > b ? 'frown' : 'flat', brows: t > b ? 'angry' : 'up', cigar: true, dir: -1, look: -1 }, t);
    if (t > at("Britain didn't know that.") - 0.2) { big(ctx, '?', 1550, 200, 160, pop(t, at("Britain didn't know that.")), { c: C.gold }); txt(ctx, "can't see it", 1550, 360, 54, { f: F.kal, w: 700, c: C.ink, st: C.paper, sw: 10, a: win(t, b - 0.2, b + 0.2) }); }
  });
  fx('stamp', a, { gain: 0.4 }); fx('pop', at("Britain didn't know that."), { gain: 0.3 }); }
// RAF bombers to Berlin; Hitler furious
{ const L = 'The next night, RAF bombers flew all the way to Berlin.', a = at(L, 'flew'), b = at(L, 'berlin');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 5.5, lat: 52.0, z: 62 }, { lon: 6.5, lat: 52.2, z: 66 }, () => ({ labels: ['gbr', 'ger', 'nld'], cities: ['london', 'berlin'] }), (cam) => {
      ctx.fillStyle = 'rgba(20,30,45,0.42)'; ctx.fillRect(0, 0, VW, VH);
      mapArrow(ctx, cam, [[-0.1, 51.5], [6.5, 53.6], [13.2, 52.6]], win(t, a - 0.4, b + 0.2), RAF, 28);
      const [bx, by] = proj(cam, 13.4, 52.5); const k = win(t, b - 0.1, b + 0.3); if (k > 0) { ctx.strokeStyle = C.gold; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(bx, by, 40 + k * 40, 0, TAU); ctx.stroke(); }
    });
    if (t > b - 0.6) { const p = pop(t, b - 0.6); ctx.save(); ctx.translate(1740, 1070); ctx.scale(p, p); PX(ctx, 'hit', 0, 0, 1.05, { mouth: 'shout', brows: 'angry', armR: 'up', armL: 'up', sweat: true, look: -1, dir: -1 }, t); ctx.restore(); }
    chip(ctx, '25 AUGUST 1940', win(lt, 0.2, 0.6), { col: C.slate });
  });
  fx('whoosh', a - 0.4, { gain: 0.35, dur: 1.4 }); fx('impact', b - 0.6, { gain: 0.3 }); }
// 7 September: the switch to London
{ const L = 'And on September the seventh', a = at(L, 'switched'), d = at(L, 'seventh');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#8E8676', '#5f574a', { fy: 860, stripes: true });
    PX(ctx, 'hit', 330, 1060, 1.7, { mouth: 'shout', brows: 'angry', armR: 'point', look: 1, talk: true }, t);
    PX(ctx, 'gor', 760, 1060, 1.5, { mouth: 'flat', brows: 'worry', look: -1, dir: -1, sweat: t > a }, t);
    // cork board with two cards and a moving target pin
    inkStyle(ctx, 8); ctx.fillStyle = '#B08A5A'; rr(ctx, 1000, 140, 820, 640, 12); ctx.fill(); ctx.stroke();
    sheet(ctx, 1210, 470, 330, 230, { title: ['AIRFIELDS'], tpx: 48, lines: 2, calm: true, rot: -0.04 });
    sheet(ctx, 1610, 470, 330, 230, { title: ['LONDON'], tpx: 56, lines: 2, calm: true, rot: 0.04 });
    const k = eio(win(t, a - 0.1, a + 0.6)), px_ = lerp(1210, 1610, k), py_ = 470 - Math.sin(k * Math.PI) * 220;
    ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(px_, py_, 120, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(px_ - 160, py_); ctx.lineTo(px_ + 160, py_); ctx.moveTo(px_, py_ - 160); ctx.lineTo(px_, py_ + 160); ctx.stroke(); ctx.restore();
    chip(ctx, '7 SEPTEMBER 1940', win(t, d - 0.1, d + 0.3), { col: C.slate });
  });
  fx('whoosh', a - 0.1, { gain: 0.4, dur: 0.6 }); fx('thud', a + 0.5, { gain: 0.4, f: 60 }); }
// From the airfields, to London (map)
{ const L = 'From the airfields, to London.', a = at(L, 'london');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'seEng', { lon: 0.2, lat: 51.4, z: 280 }, () => ({ labels: ['fra'], cities: [['london', 'London', -1], 'biggin', 'dover'] }), (cam) => {
      const A = proj(cam, 0.03, 51.33), B = proj(cam, -0.1, 51.5), k = eio(win(t, at(L) + 0.2, a + 0.2));
      const x = lerp(A[0], B[0], k), y = lerp(A[1], B[1], k);
      mapArrow(ctx, cam, [[2.2, 50.9], [1.0, 51.5], [lerp(0.03, -0.1, k), lerp(51.33, 51.5, k)]], 1, C.slate, 22);
      ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(x, y, 70, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 100, y); ctx.lineTo(x + 100, y); ctx.moveTo(x, y - 100); ctx.lineTo(x, y + 100); ctx.stroke(); ctx.restore();
    });
  });
  fx('whoosh', at(L) + 0.2, { gain: 0.3 }); }
// The start of the Blitz (quiet)
{ const L = 'It was the start of the Blitz.', a = at(L, 'blitz');
  sc(L, (ctx, t, lt) => {
    c6night(ctx, t, { glow: true, lights: 5 });
    smokeCols(ctx, t, [500, 1200], 900, { c: '30,30,34' });
    txt(ctx, 'THE BLITZ', 960, 230, 130, { c: C.paper, a: win(t, a - 0.1, a + 0.6), ls: 10 });
    txt(ctx, 'from 7 September 1940', 960, 360, 54, { f: F.fell, c: C.paper, a: win(t, a + 0.6, a + 1.2) });
  }, { quiet: true, nopush: true });
}
// Night after night (quiet): docks, factories, calendar months
{ const L = 'Night after night, for months', a = at(L, 'months');
  const M = ['SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB', 'MAR', 'APR', 'MAY'];
  sc(L, (ctx, t, lt) => {
    c6night(ctx, t, { glow: true, lights: 4, y: 900 });
    // dock cranes + chimneys silhouettes
    ctx.fillStyle = '#161b20'; ctx.strokeStyle = '#161b20'; ctx.lineWidth = 14; for (const x of [260, 520, 1500]) { ctx.beginPath(); ctx.moveTo(x, 900); ctx.lineTo(x, 560); ctx.lineTo(x + 220, 560); ctx.moveTo(x, 640); ctx.lineTo(x + 120, 560); ctx.stroke(); } for (const x of [900, 1000, 1700]) ctx.fillRect(x, 600, 46, 300);
    const i = Math.min(M.length - 1, Math.floor(Math.max(0, t - a + 0.4) / 0.45)), f = ((Math.max(0, t - a + 0.4)) / 0.45) % 1;
    ctx.save(); ctx.translate(960, 400); inkStyle(ctx, 7); ctx.fillStyle = C.paper; rr(ctx, -150, -150, 300, 300, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.brick; rr(ctx, -150, -150, 300, 70, 12); ctx.fill(); ctx.stroke(); txt(ctx, i < 4 ? '1940' : '1941', 0, -114, 40, { c: C.white }); txt(ctx, M[i], 0, 40, 100, { c: C.ink }); ctx.restore();
    if (t > a - 0.4 && i < M.length - 1) { ctx.save(); ctx.translate(960, 400 - f * 200); ctx.rotate(f * 0.8); ctx.globalAlpha = 1 - f; inkStyle(ctx, 7); ctx.fillStyle = C.paper; rr(ctx, -150, -80, 300, 230, 12); ctx.fill(); ctx.stroke(); ctx.restore(); }
    txt(ctx, 'homes · docks · factories', 960, 1000, 54, { f: F.fell, c: C.paper, a: win(lt, 2.4, 3.0) });
  }, { quiet: true, nopush: true });
}
// sombre card: 40,000 civilians
{ const L = 'By May 1941, more than forty thousand';
  const o0 = at(L);
  sc(L, (ctx, t, lt) => sombre(ctx, lt, [{ s: 'BY MAY 1941', px: 64, at: at(L, 'may') - o0 + 0.1, c: C.paper, f: F.fell }, { s: 'MORE THAN 40,000', px: 130, at: at(L, 'forty') - o0 + 0.1, c: C.paper }, { s: 'civilians killed across Britain', px: 60, at: at(L, 'civilians') - o0 + 0.1, c: C.slateL, f: F.fell }], { y: 360 }), { quiet: true, nopush: true });
}
// Breathing space
{ const L = 'But for the RAF, it was the breathing space', a = at(L, 'breathing');
  sc(L, (ctx, t, lt) => {
    c6air(ctx, t, { hangars: [300, 800], craters: 5, seed: 30 });
    PX(ctx, 'rafp', 1300, 1040, 1.7, { mouth: 'o', brows: 'up', eyes: 'shut', armR: 'out', armL: 'out', look: 0 }, t);
    // big exhale cloud
    const k = win(t, a, a + 0.8); if (k > 0) { ctx.save(); ctx.globalAlpha = 0.85 * (1 - Math.max(0, k - 0.6) * 1.5); ctx.fillStyle = C.white; inkStyle(ctx, 5); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(1500 + i * 70 * k, 470 - i * 30 * k, 40 + 30 * k, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.restore(); }
    big(ctx, 'PHEW.', 1560, 250, 120, pop(t, a + 0.2), { c: C.paper });
    big(ctx, 'A PAUSE', 600, 250, 110, pop(t, a - 0.1), { c: C.gold });
  });
  fx('whoosh', a, { gain: 0.3, dur: 1 }); }
// Airfields repaired, squadrons rebuilt
{ const L = 'But for the RAF, it was the breathing space', a = at(L, 'repaired'), b = at(L, 'rebuilt'), s0 = at(L, 'the', 2);
  sc(s0, (ctx, t, lt) => {
    const f = eout(win(t, s0 + 0.2, a + 0.6));
    c6air(ctx, t, { hangars: [300], craters: 5, seed: 30, fill: f });
    for (let i = 0; i < 3; i++) { const x = 600 + i * 380, dig = Math.sin(t * 5 + i) ; PX(ctx, 'civ', x, 1040, 0.95, { mouth: 'grit', brows: 'flat', armR: 1.2 + dig * 0.4, armL: 0.9 + dig * 0.4, lean: 0.1, seed: i }, t + i); inkStyle(ctx, 6); ctx.strokeStyle = '#6b5a45'; ctx.beginPath(); ctx.moveTo(x + 60, 860 - dig * 20); ctx.lineTo(x + 150, 1000); ctx.stroke(); ctx.fillStyle = C.grey; ctx.beginPath(); ctx.ellipse(x + 155, 1005, 22, 12, 0.4, 0, TAU); ctx.fill(); ctx.stroke(); }
    // new fighters taxiing in
    const k = eout(win(t, b - 0.9, b + 0.4)); for (let i = 0; i < 3; i++) fighter(ctx, lerp(2300 + i * 260, 1350 + i * 200, k), 690 + i * 22, 0.8, { kind: 'spit', flip: true });
    inkStyle(ctx, 7); ctx.fillStyle = C.paper; rr(ctx, 1240, 120, 600, 260, 14); ctx.fill(); ctx.stroke();
    txt(ctx, 'AIRFIELDS', 1440, 190, 50, { al: 'center' }); tick(ctx, 1730, 190, 36, win(t, a, a + 0.3));
    txt(ctx, 'SQUADRONS', 1440, 300, 50, { al: 'center' }); tick(ctx, 1730, 300, 36, win(t, b - 0.1, b + 0.2));
  });
  fx('tick', a, { gain: 0.4 }); fx('tick', b - 0.1, { gain: 0.4 }); fx('roller', b - 0.9, { gain: 0.25, dur: 1 }); }
// 15 September: everything at London, in daylight
{ const L = 'On September the fifteenth, the Luftwaffe threw everything', a = at(L, 'everything'), d = at(L, 'fifteenth');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#9FB3BF', bot: '#E2D8C0', n: 3 });
    londonSky(ctx, 1000, '#7d8580', { clock: true }); ctx.fillStyle = '#7d8580'; ctx.fillRect(0, 1000, VW, 80);
    const n = 6 + Math.round(18 * win(t, a - 0.5, a + 0.6));
    for (let i = 0; i < n; i++) { const r = H.rng(100 + i), x = 2000 - ((lt * (60 + r() * 20) + r() * 1600) % 2400) + 200, y = 130 + r() * 560; fighter(ctx, x, y, 0.45 + r() * 0.2, { col: LUFT, kind: i % 4 === 3 ? 'me109' : 'bomber', flip: true }); }
    chip(ctx, '15 SEPTEMBER 1940', win(t, d - 0.1, d + 0.3), { col: C.slate });
    big(ctx, 'ALL IN', 960, 860, 160, pop(t, a), { c: C.red });
  });
  fx('riser', at(L), { gain: 0.25, dur: 3.5 }); fx('impact', a, { gain: 0.35 }); }
// The RAF met them with every fighter it had
{ const L = 'The RAF met them with every fighter it had.', a = at(L, 'every');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#9FB3BF', bot: '#E2D8C0' }); ctx.fillStyle = '#9aa77a'; ctx.beginPath(); ctx.moveTo(0, 940); ctx.quadraticCurveTo(960, 900, VW, 950); ctx.lineTo(VW, VH); ctx.lineTo(0, VH); ctx.fill();
    const n = 5 + Math.round(9 * win(t, a - 0.4, a + 0.8));
    for (let i = 0; i < n; i++) { const r = H.rng(200 + i), x0 = 100 + r() * 1700, u = ((lt * (0.18 + r() * 0.08)) + r() * 0.5) % 1, f = (v) => [x0 + v * 500, 1040 - v * 1100]; c6fly(ctx, f, u, 0.55, { kind: i % 3 === 1 ? 'hurri' : 'spit', len: 0.3, tw: 8 }); }
    for (let i = 0; i < 6; i++) fighter(ctx, 1600 - ((lt * 50 + i * 300) % 1800), 120 + (i % 3) * 50, 0.4, { col: LUFT, kind: 'bomber', flip: true });
    big(ctx, 'EVERY LAST ONE', 960, 540, 120, pop(t, a), { c: C.gold });
  });
  fx('whoosh', at(L) + 0.2, { gain: 0.35, dur: 1 }); fx('whoosh', a, { gain: 0.4, dur: 1.2 }); }
// Churchill in the ops room: reserves? NONE.
{ const L = 'Churchill was in the operations room', a = at(L, 'reserves'), b = at('The answer was none.', 'none');
  sc(L, (ctx, t, lt) => {
    c6ops(ctx, t, { officers: [['chu', 720], ['dow', 1000]], allRed: true, chuTalk: t > a - 1 && t < a + 1, chuMouth: t > b ? 'o' : 'flat', chuBrows: t > b ? 'worry' : 'up', raids: 9 });
    bubble(ctx, 'Reserves?', 470, 150, 640, 260, pop(t, a - 0.3), { px: 60 });
    tag(ctx, 'ALL SQUADRONS UP', 1520, 330, { px: 36, col: C.red });
    if (t > b - 0.1) { ctx.fillStyle = 'rgba(30,34,40,0.35)'; ctx.fillRect(0, 0, VW, VH); big(ctx, 'NONE.', 960, 640, 360, pop(t, b - 0.05, 0.2), { c: C.red }); }
    chip(ctx, '15 SEPTEMBER 1940', win(lt, 0.2, 0.6), { col: C.slate, y: 420 });
  }, { punch: b - at(L) + 0.2 });
  fx('pop', a - 0.3, { gain: 0.3 }); fx('impact', b, { gain: 0.55 }); fx('thud', b + 0.02, { gain: 0.5, f: 50 }); }
// It worked: raids broken up and turned back
{ const L = 'But it worked.', a = at(L, 'turned');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#A9BCC4', bot: '#E2D8C0' });
    londonSky(ctx, 1010, '#8d958f'); ctx.fillStyle = '#8d958f'; ctx.fillRect(0, 1010, VW, 70);
    for (let i = 0; i < 7; i++) { const r = H.rng(300 + i), turn = eio(win(t, a - 0.6 + r() * 0.4, a + 0.3 + r() * 0.4)), y = 160 + r() * 500, x = 900 + r() * 600 - (1 - turn) * lt * 40 + turn * (t - a + 0.6) * 260 + Math.sin(i) * 60; fighter(ctx, x, y + Math.sin(turn * Math.PI) * -60, 0.55, { col: LUFT, kind: 'bomber', flip: turn < 0.5 }); if (turn > 0.4) { ctx.fillStyle = 'rgba(80,80,80,0.35)'; ctx.beginPath(); ctx.arc(x - 80, y, 24, 0, TAU); ctx.fill(); } }
    for (let i = 0; i < 3; i++) fighter(ctx, 300 + i * 200 + Math.sin(t + i) * 30, 420 + i * 80, 0.6, { kind: 'spit', rot: -0.1 });
    big(ctx, 'BROKEN UP', 600, 180, 100, pop(t, at(L, 'broken') - 0.1), { c: C.paper });
    big(ctx, 'TURNED BACK', 1300, 860, 110, pop(t, a), { c: C.gold });
  });
  fx('success', at(L, 'worked'), { gain: 0.3 }); fx('whoosh', a - 0.3, { gain: 0.35, dur: 1 }); }
// Sea Lion postponed. Indefinitely.
{ const L = 'Two days later, Hitler postponed', a = at(L, 'postponed'), b = at(L, 'indefinitely');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#8E8676', '#5f574a', { fy: 860, stripes: true });
    desk(ctx, 1200, 1040, 900, 170);
    PX(ctx, 'hit', 380, 1060, 1.8, { mouth: 'frown', brows: 'angry', armL: 'hip', armR: 'hip', look: 1 }, t);
    c6folder(ctx, 1200, 560, 1.15, 1, { sad: t > a, stamps: [['POSTPONED', win(t, a - 0.1, a + 0.15), C.red, -10], ['INDEFINITELY', win(t, b - 0.1, b + 0.15), C.slate, 130]] });
    chip(ctx, '17 SEPTEMBER 1940', win(lt, 0.2, 0.6), { col: C.slate });
  }, { punch: b - at(L) + 0.2 });
  fx('stamp', a - 0.1, { gain: 0.6 }); fx('stamp', b - 0.1, { gain: 0.6 }); }
// The first time Hitler's war machine had been stopped
{ const L = "It was the first time Hitler's war machine", a = at(L, 'stopped'), m = at(L, 'machine');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#55606b', '#3b4650');
    // angle slows to a halt by 'stopped'
    const T0 = at(L), T1 = a, ang = (tt) => { const d = T1 - T0; if (tt < T0) return 0; const x = Math.min(tt, T1) - T0; return 1.2 * (x - x * x / (2 * d)); };
    const A = ang(t), jam = t > a - 0.1 ? Math.sin(t * 40) * 0.01 * Math.max(0, 1 - (t - a) * 2) : 0;
    c6gear(ctx, 700, 560, 260, A + jam, '#7C8B99'); c6gear(ctx, 1150, 380, 170, -A * 1.53 + 0.2, '#9a8f80'); c6gear(ctx, 1180, 800, 150, -A * 1.73, '#8a7f6c');
    // a spanner jammed in the teeth, marked RAF
    const k = eout(win(t, m - 0.4, m + 0.3)); ctx.save(); ctx.translate(lerp(1800, 965, k), lerp(-100, 560, k)); ctx.rotate(-0.9); inkStyle(ctx, 8); ctx.fillStyle = C.grey; rr(ctx, -30, -260, 60, 420, 20); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -290, 70, 0.6, Math.PI * 2 - 0.6 + Math.PI); ctx.fill(); ctx.stroke(); txt(ctx, 'RAF', 0, -40, 46, { c: C.ink, rot: Math.PI / 2 }); ctx.restore();
    if (t > a - 0.1) { for (let i = 0; i < 6; i++) { const ph = (t * 0.6 + i / 6) % 1; ctx.fillStyle = `rgba(200,200,200,${0.4 * (1 - ph)})`; ctx.beginPath(); ctx.arc(960 + Math.sin(i) * 40, 560 - ph * 300, 30 + ph * 50, 0, TAU); ctx.fill(); } }
    big(ctx, 'STOPPED.', 960, 950, 160, pop(t, a), { c: C.gold });
    txt(ctx, 'for the first time', 960, 140, 60, { f: F.fell, c: C.paper, a: win(lt, 0.3, 0.8) });
  });
  fx('roller', at(L), { gain: 0.25, dur: 2.5 }); fx('slap', m, { gain: 0.4 }); fx('thud', a, { gain: 0.6, f: 45 }); fx('impact', a, { gain: 0.4 }); }

kitExport({ timeOffset: 1056.70 });
