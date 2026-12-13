// ===== WW2 - Zorbly Explains (Part 2) — Chapter 3: Through the Ardennes (10–20 May 1940) =====
PH = __PH__;
DURATION = PH[PH.length - 1].e + 1.2;
chapterOpen('CHAPTER 3', 'Through the Ardennes', '10 – 20 MAY 1940');

CAST.c3fo = { outfit: C.blue, trim: C.gold, hair: 'none', hat: 'cap', hatCol: '#3f5a73', stache: 'bushy', stacheCol: '#3a332c', buttons: true };
CAST.c3old = { outfit: '#7F9BB2', trim: '#5f7c93', hair: 'none', hat: 'helmet', hatCol: '#5f7c93', stache: 'bushy', stacheCol: '#b9b4a8' };
CAST.c3bel = { outfit: '#7f7a5a', trim: '#5e5a40', hair: 'none', hat: 'helmet', hatCol: '#6a6648' };
CAST.c3off = { outfit: '#3E4652', trim: C.white, hair: 'slick', hairCol: '#5a4e40', tie: C.blue, glasses: true };

// ---------- helpers ----------
function c3pop(ctx, x, y, p, fn) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); fn(); ctx.restore(); }
function c3lab(ctx, s, x, y, p, col, px) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); const k = clamp(p, 0, 1.3); ctx.scale(k, k); tag(ctx, s, 0, 0, { px: px || 40, col: col || C.ink }); ctx.restore(); }
function c3wheels(ctx, xs, r) { ctx.fillStyle = '#2c2c2c'; for (const x of xs) { ctx.beginPath(); ctx.arc(x, -r, r, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.fillStyle = C.grey; for (const x of xs) { ctx.beginPath(); ctx.arc(x, -r, r * 0.4, 0, TAU); ctx.fill(); } }
function c3truck(ctx, x, y, s, t, col = '#5d6670') { ctx.save(); ctx.translate(x, y + Math.sin(t * 14 + x) * 1.2); ctx.scale(s, s); inkStyle(ctx, 7); ctx.fillStyle = col; rr(ctx, 40, -150, 110, 110, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#B9CCD3'; rr(ctx, 80, -135, 55, 45, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#7d7a5c'; ctx.beginPath(); ctx.moveTo(-170, -40); ctx.lineTo(-170, -150); ctx.quadraticCurveTo(-65, -200, 40, -150); ctx.lineTo(40, -40); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3a3a3a'; ctx.fillRect(-175, -50, 330, 18); c3wheels(ctx, [-120, 100], 30); ctx.restore(); }
function c3fuel(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y + Math.sin(t * 14 + x) * 1.2); ctx.scale(s, s); inkStyle(ctx, 7); ctx.fillStyle = '#5d6670'; rr(ctx, 40, -150, 110, 110, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#B9CCD3'; rr(ctx, 80, -135, 55, 45, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9a8f6a'; rr(ctx, -175, -150, 205, 100, 50); ctx.fill(); ctx.stroke(); txt(ctx, 'FUEL', -72, -100, 40, { c: C.ink }); ctx.fillStyle = '#3a3a3a'; ctx.fillRect(-175, -50, 330, 18); c3wheels(ctx, [-120, 100], 30); ctx.restore(); }
function c3moto(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y + Math.sin(t * 16 + x) * 1.5); ctx.scale(s, s); inkStyle(ctx, 6); c3wheels(ctx, [-60, 60], 28); ctx.fillStyle = '#4a535c'; ctx.beginPath(); ctx.moveTo(-70, -40); ctx.lineTo(50, -40); ctx.lineTo(70, -70); ctx.lineTo(-40, -80); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.slate; rr(ctx, -30, -150, 44, 76, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.skin; ctx.beginPath(); ctx.arc(-6, -172, 24, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3d4b58'; ctx.beginPath(); ctx.arc(-6, -178, 26, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(10, -130); ctx.lineTo(60, -90); ctx.stroke(); ctx.restore(); }
function c3veh(ctx, k, x, y, s, t) { if (k === 0) tank(ctx, x, y, s * 1.05, C.slate, t); else if (k === 1) c3truck(ctx, x, y, s * 0.9, t); else if (k === 2) c3moto(ctx, x, y, s * 0.85, t); else c3fuel(ctx, x, y, s * 0.9, t); }
function c3row(ctx, y, s, gap, off, t, seq) { const n = Math.ceil(VW / (gap * s)) + 3; for (let i = -1; i < n; i++) { const x = ((i * gap * s + off) % (n * gap * s)) - gap * s; const idx = ((i % seq.length) + seq.length) % seq.length; c3veh(ctx, seq[idx], x, y, s, t); } }
function c3forestStrip(ctx, y, t, seed, s = 0.6) { const r = H.rng(seed); for (let i = 0; i < 22; i++) { const x = i * 92 + r() * 40 - 30; ctx.save(); ctx.translate(x, y + r() * 20); ctx.rotate(Math.sin(t * 0.8 + i) * 0.012); pine(ctx, 0, 0, s + r() * 0.2, false); ctx.restore(); } }
function c3topRoad(ctx, t, lt) {
  ctx.fillStyle = '#56704a'; ctx.fillRect(0, 0, VW, VH); const r = H.rng(9);
  const roadX = (y) => 960 + Math.sin(y * 0.004 + 1) * 260;
  ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 170; ctx.beginPath(); for (let y = -50; y <= VH + 50; y += 20) ctx.lineTo(roadX(y), y); ctx.stroke(); ctx.strokeStyle = '#a89c80'; ctx.lineWidth = 150; ctx.stroke(); ctx.restore();
  const sp = 40, L = VH + 400; for (let i = 0; i < 16; i++) { const y = ((i * 95 + lt * sp) % L) - 200, x = roadX(y), y2 = y + 10, ang = Math.atan2(20, roadX(y2) - x) - Math.PI / 2; const k = i % 4; ctx.save(); ctx.translate(x + (i % 2 ? 28 : -28) * 0, y); ctx.rotate(-ang); inkStyle(ctx, 5); ctx.fillStyle = k === 0 ? C.slate : k === 3 ? '#9a8f6a' : '#6b6e5a'; if (k === 2) { rr(ctx, -14, -30, 28, 60, 8); } else rr(ctx, -34, -44, 68, 88, 10); ctx.fill(); ctx.stroke(); if (k === 0) { ctx.beginPath(); ctx.arc(0, 0, 20, 0, TAU); ctx.fill(); ctx.stroke(); ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 60); ctx.stroke(); } ctx.restore(); }
  for (let i = 0; i < 90; i++) { const x = r() * VW, y = r() * VH, d = Math.abs(x - roadX(y)); if (d < 130) continue; const rad = 34 + r() * 30; ctx.fillStyle = i % 3 ? '#3f5a37' : '#4d6a44'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x + Math.sin(t * 0.8 + i) * 2, y, rad, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.arc(x - rad * 0.3, y - rad * 0.3, rad * 0.4, 0, TAU); ctx.fill(); }
}
function c3river(ctx, t, o = {}) {
  sky(ctx, t, { top: o.top || '#AEBFC4', bot: o.bot || '#DCD5C0', h: 520, n: 3, cy: 80 });
  inkStyle(ctx, 7); ctx.fillStyle = o.far || '#7f8a64'; ctx.beginPath(); ctx.moveTo(0, 640); ctx.lineTo(0, 420); for (let x = 0; x <= VW; x += 60) ctx.lineTo(x, 400 + Math.sin(x * 0.006) * 40); ctx.lineTo(VW, 640); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (const bx of o.bunkers || [380, 960, 1540]) bunker(ctx, bx, 560, 0.75, { col: o.bcol });
  const g = ctx.createLinearGradient(0, 630, 0, 880); g.addColorStop(0, o.w1 || '#7f9a9a'); g.addColorStop(1, o.w2 || '#6a8484'); ctx.fillStyle = g; ctx.fillRect(0, 630, VW, 260);
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 4; const r = H.rng(5); for (let i = 0; i < 30; i++) { const y = 650 + r() * 220, x = ((r() * VW + t * 50) % (VW + 80)) - 40; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 40, y); ctx.stroke(); }
  ctx.fillStyle = o.near || '#8f9a6c'; ctx.beginPath(); ctx.moveTo(0, VH); ctx.lineTo(0, 890); for (let x = 0; x <= VW; x += 80) ctx.lineTo(x, 880 + Math.sin(x * 0.01) * 12); ctx.lineTo(VW, VH); ctx.closePath(); ctx.fill(); inkStyle(ctx, 7); ctx.stroke();
}
function c3cal(ctx, x, y, s, top, big_, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 7); ctx.fillStyle = C.white; rr(ctx, -150, -130, 300, 260, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = col || C.brick; rr(ctx, -150, -130, 300, 70, 12); ctx.fill(); ctx.stroke(); txt(ctx, top, 0, -94, 40, { c: C.white }); txt(ctx, big_, 0, 40, 120); ctx.restore(); }
function c3phone(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 6); ctx.fillStyle = '#2a2a2a'; rr(ctx, -70, -40, 140, 60, 14); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -10, 22, 0, TAU); ctx.fillStyle = '#5a5a5a'; ctx.fill(); ctx.stroke(); ctx.restore(); }
function c3flash(ctx, x, y, f, r = 200) { if (f <= 0 || f >= 1) return; ctx.fillStyle = `rgba(250,220,140,${0.9 * (1 - f)})`; ctx.beginPath(); ctx.arc(x, y, r * (0.3 + f), 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,250,230,${1 - f})`; ctx.beginPath(); ctx.arc(x, y, r * 0.4 * (0.3 + f), 0, TAU); ctx.fill(); }
function c3hq(ctx, t) { room(ctx, '#C9C3B0', '#8f8a7c', { fy: 880, panel: '#aaa48f' }); }
function c3wallMap(ctx, x, y, w, h) { inkStyle(ctx, 9); ctx.fillStyle = '#6b4a2f'; rr(ctx, x - w / 2 - 20, y - h / 2 - 20, w + 40, h + 40, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#B4C1BC'; ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.fillStyle = '#E3D5B6'; ctx.beginPath(); ctx.moveTo(x - w * 0.3, y - h / 2); ctx.lineTo(x + w / 2, y - h / 2); ctx.lineTo(x + w / 2, y + h / 2); ctx.lineTo(x - w * 0.45, y + h / 2); ctx.quadraticCurveTo(x - w * 0.5, y, x - w * 0.3, y - h / 2); ctx.fill(); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.moveTo(x - w * 0.47, y + h * 0.1); ctx.lineTo(x + w * 0.1, y - h * 0.05); ctx.lineTo(x + w * 0.2, y + h / 2); ctx.lineTo(x - w * 0.45, y + h / 2); ctx.closePath(); ctx.fill(); ctx.fillStyle = C.slate; ctx.beginPath(); ctx.moveTo(x + w * 0.25, y - h / 2); ctx.lineTo(x + w / 2, y - h / 2); ctx.lineTo(x + w / 2, y + h / 2); ctx.lineTo(x + w * 0.3, y + h / 2); ctx.quadraticCurveTo(x + w * 0.2, y, x + w * 0.25, y - h / 2); ctx.fill(); ctx.strokeRect(x - w / 2, y - h / 2, w, h); }
function c3pin(ctx, x, y, col, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 4); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -40); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, -46, 15, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
function c3corridor(ctx, cam, p, col) { const top = [[5.3, 49.95], [4.6, 50.05], [3.6, 50.25], [2.6, 50.4], [1.55, 50.35]], bot = [[1.5, 50.0], [2.5, 49.75], [3.6, 49.6], [4.6, 49.5], [5.3, 49.55]]; const n = Math.max(1, Math.ceil(5 * p)); const pts = top.slice(0, n).map((q) => proj(cam, q[0], q[1])); const pb = bot.slice(5 - n).map((q) => proj(cam, q[0], q[1])); ctx.save(); ctx.globalAlpha = 0.75; ctx.fillStyle = col || C.slateL; ctx.beginPath(); [...pts, ...pb].forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; ctx.fillStyle = hatchPat(ctx, C.slate); ctx.fill(); inkStyle(ctx, 5); ctx.stroke(); ctx.restore(); }

// ---------- 1. the jam ----------
{ const L = 'Picture tens of thousands';
  sc(L, (ctx, t, lt) => {
    c3topRoad(ctx, t, lt);
    big(ctx, 'TENS OF THOUSANDS', VW / 2, 170, 120, pop(lt, 0.3), { c: C.paper });
    txt(ctx, 'of vehicles', VW / 2, 300, 70, { f: F.kal, w: 700, c: C.paper, st: C.ink, sw: 12, a: win(lt, 0.8, 1.2) });
  });
  for (let i = 0; i < 4; i++) fx('thud', at(L) + i * 0.7, { gain: 0.15, f: 45, minor: true }); }
{ const L = 'Tanks, trucks, motorbikes', ws = ['tanks', 'trucks', 'motorbikes', 'fuel'].map((w) => at(L, w)), no = at('all squeezed onto', 'nose');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#A9B9B9', bot: '#D8D4C2', n: 3 }); c3forestStrip(ctx, 690, t, 3, 0.8); ctx.fillStyle = '#6f8063'; ctx.fillRect(0, 700, VW, 380); ctx.fillStyle = '#b5a98c'; ctx.fillRect(0, 820, VW, 200); inkStyle(ctx, 6); ctx.beginPath(); ctx.moveTo(0, 820); ctx.lineTo(VW, 820); ctx.moveTo(0, 1020); ctx.lineTo(VW, 1020); ctx.stroke();
    const squeeze = eout(win(t, no - 0.5, no + 0.6)), gap = lerp(560, 400, squeeze), xs = [0, 1, 2, 3, 0, 1, 3, 2];
    for (let i = 0; i < 8; i++) { const x = 190 + i * gap + lt * 18; if (x > VW + 300) continue; c3veh(ctx, xs[i], x, 990, 1.55, t); }
    const labs = ['TANKS', 'TRUCKS', 'MOTORBIKES', 'FUEL LORRIES']; for (let i = 0; i < 4; i++) c3lab(ctx, labs[i], 190 + i * gap + lt * 18, 560, pop(t, ws[i] - 0.1), C.ink, 44);
    big(ctx, 'NOSE TO TAIL', VW / 2, 200, 120, pop(t, no - 0.1), { c: C.gold });
  });
  ws.forEach((w) => fx('pop', w - 0.1, { gain: 0.3 })); fx('thud', no, { gain: 0.35, f: 70 }); }
{ const L = 'At one point the columns', a = at(L, 'two'), g = at(L, 'germany');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'ardennes', { lon: 6.4, lat: 50.2, z: 120 }, () => ({ labels: ['bel', 'lux', 'ger', 'fra'], cities: ['sedan'], over: [{ k: 'ard', col: '#5f7a4e', hatch: '#3f5a33', a: 0.8 }] }), (cam) => {
      const route = [[4.95, 49.75], [5.6, 49.9], [6.3, 50.1], [7.2, 50.3], [8.2, 50.5], [9.0, 50.6]]; const p = win(t, a - 0.4, a + 1.6); const pts = route.map((q) => proj(cam, q[0], q[1])); const n = 1 + Math.floor(p * (pts.length - 1)), f = p * (pts.length - 1) - (n - 1);
      ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i <= n && i < pts.length; i++) { const q = i === n ? [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)] : pts[i]; ctx.lineTo(q[0], q[1]); } ctx.stroke(); ctx.strokeStyle = C.slateL; ctx.lineWidth = 12; ctx.setLineDash([16, 10]); ctx.lineDashOffset = -t * 30; ctx.stroke(); ctx.restore();
    });
    if (t > a - 0.3) { const km = Math.round(250 * clamp((t - a + 0.2) / 1.8)); ctx.save(); inkStyle(ctx, 9); ctx.fillStyle = C.paper; rr(ctx, 1260, 760, 580, 220, 18); ctx.fill(); ctx.stroke(); txt(ctx, 'COLUMN LENGTH', 1550, 808, 34); txt(ctx, '~' + km + ' KM', 1550, 900, 100, { c: C.brick }); ctx.restore(); }
    if (t > g) c3lab(ctx, 'BACK INTO GERMANY', 1450, 360, pop(t, g), C.slate, 46);
  });
  for (let i = 0; i < 8; i++) fx('tick', a - 0.1 + i * 0.22, { gain: 0.3, minor: true }); }
{ const L = 'It was a gigantic traffic jam.', w = at(L, 'war');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#A9B9B9', bot: '#D8D4C2', n: 3 }); c3forestStrip(ctx, 640, t, 5, 0.9); ctx.fillStyle = '#6f8063'; ctx.fillRect(0, 650, VW, 430); ctx.fillStyle = '#b5a98c'; ctx.fillRect(0, 820, VW, 200);
    c3truck(ctx, 1550, 1000, 1.6, t); c3fuel(ctx, 200, 1000, 1.5, t);
    PX(ctx, 'gsol', 860, 790, 0.85, { mouth: 'shout', brows: 'angry', armR: 'up', noShadow: true, sweat: true }, t);
    ctx.save(); ctx.translate(880, 1000); tank(ctx, 0, 0, 2.6, C.slate, t); ctx.restore();
    const h = Math.sin(t * 10) > 0; if (h) txt(ctx, 'HONK!', 1150, 380, 90, { c: C.gold, st: C.ink, sw: 14, rot: -0.1 });
    inkStyle(ctx, 7); ctx.fillStyle = '#6b5a45'; ctx.fillRect(330, 300, 20, 400); ctx.strokeRect(330, 300, 20, 400); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(340, 120); ctx.lineTo(540, 330); ctx.lineTo(140, 330); ctx.closePath(); ctx.fill(); ctx.stroke(); txt(ctx, 'JAM', 340, 260, 70); txt(ctx, '250 km', 340, 310, 30);
    big(ctx, '...IN A WAR.', 1350, 180, 110, pop(t, w - 0.1), { c: C.paper });
  });
  for (let i = 0; i < 4; i++) fx('buzz', at(L) + 0.3 + i * 0.63, { gain: 0.15, dur: 0.25, minor: true }); fx('thud', w, { gain: 0.35, f: 60 }); }
{ const L = 'If Allied bombers had found it', d = at(L, 'disaster');
  sc(L, (ctx, t, lt) => {
    c3topRoad(ctx, t, lt + 3);
    const cx = 960 + Math.sin(lt * 0.9) * 380, cy = 540 + Math.sin(lt * 1.3) * 200; ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(cx, cy, 120, 0, TAU); ctx.moveTo(cx - 170, cy); ctx.lineTo(cx + 170, cy); ctx.moveTo(cx, cy - 170); ctx.lineTo(cx, cy + 170); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.35; plane(ctx, cx + 260, cy - 300, 0.8, '#111', -0.1, { lw: 0 }); ctx.restore();
    big(ctx, 'IF ONLY THEY KNEW...', VW / 2, 160, 100, pop(lt, 0.3), { c: C.paper });
    big(ctx, 'DISASTER?', VW / 2, 940, 120, pop(t, d - 0.1), { c: C.red });
  });
  fx('whoosh', at(L) + 0.3, { gain: 0.25, dur: 1.5 }); fx('impact', d, { gain: 0.3 }); }
// ---------- 2. nobody believed ----------
{ const L = 'A few pilots did report', c = at(L, 'columns');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#9FB3BF', bot: '#D9D2BC', n: 5 });
    fighter(ctx, 1250 + Math.sin(t * 1.2) * 30, 640 + Math.sin(t * 1.7) * 20, 3.2, { kind: 'hurri', col: C.blue, roundel: false, rot: -0.04 });
    PX(ctx, 'rafp', 470, 1080, 2.0, { mouth: 'open', brows: 'up', eyes: 'wide', armR: 2.2, look: 1, talk: true, hatCol: '#5a4632' }, t);
    bubble(ctx, 'Long columns\nin the forest!', 1000, 230, 640, 420, pop(t, c - 0.3), { px: 64 });
    tag(ctx, 'ALLIED PILOT', 470, 1040, { px: 36, col: C.blue });
  });
  fx('pop', c - 0.3, { gain: 0.4 }); }
{ const L = 'Almost nobody believed them.';
  sc(L, (ctx, t, lt) => {
    c3hq(ctx, t); desk(ctx, 1100, 1020, 900, 170); c3phone(ctx, 1300, 860, 1.2);
    PX(ctx, 'c3fo', 760, 1060, 2.0, { mouth: 'smirk', brows: 'flat', eyes: 'shut', armR: 'out', waveR: true, look: 1 }, t);
    bubble(ctx, 'Nonsense.', 1300, 420, 900, 540, pop(lt, 0.3), { px: 80 });
    tag(ctx, 'FRENCH HQ', 1500, 160, { px: 44, col: C.blue });
  });
  fx('error', at(L) + 0.3, { gain: 0.25 }); }
{ const L = 'The French generals were certain', b = at(L, 'belgium');
  sc(L, (ctx, t, lt) => {
    c3hq(ctx, t); c3wallMap(ctx, 1250, 430, 900, 560);
    const pins = [[1180, 270], [1220, 320], [1270, 260], [1150, 340], [1300, 330], [1240, 380], [1330, 280]]; pins.forEach(([x, y], i) => { const p = pop(lt, 0.1 + i * 0.12); if (p > 0) c3pin(ctx, x, y, C.red, p); });
    txt(ctx, 'BELGIUM', 1250, 460, 50, { f: F.fell, c: C.ink }); txt(ctx, 'FRANCE', 1050, 640, 44, { f: F.fell, c: C.ink }); txt(ctx, 'ARDENNES', 1450, 580, 34, { f: F.fell, c: C.ink, a: 0.6 });
    PX(ctx, 'gam', 420, 1060, 2.0, { mouth: 'grin', brows: 'up', armR: 'point', look: 1, talk: true }, t);
    c3lab(ctx, 'THE MAIN ATTACK!', 1250, 120, pop(t, b - 0.1), C.red, 50);
  });
  fx('pop', b - 0.1, { gain: 0.35 }); for (let i = 0; i < 7; i++) fx('click', at(L) + 0.1 + i * 0.12, { gain: 0.2, minor: true }); }
{ const L = 'And by the time the tanks came out', tr = at(L, 'trees'), la = at(L, 'late');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#A9B9B9', bot: '#D8D4C2' }); ctx.fillStyle = '#8f9a6c'; ctx.fillRect(0, 700, VW, 380); forest(ctx, 700, t, { n: 14, s: 1.0, seed: 22 });
    for (let i = 0; i < 3; i++) { const st = tr - 1.2 + i * 0.6, k = eout(clamp((t - st) / 1.8)); c3deTankOut(ctx, lerp(1500 + i * 200, 1000 - i * 380, k), 920 + i * 50, 1.6 - i * 0.1, t, k); }
    stamp(ctx, 'TOO LATE', 960, 260, win(t, la - 0.05, la + 0.2), { px: 140 });
  });
  fx('thud', tr, { gain: 0.4, f: 60 }); fx('stamp', la, { gain: 0.55 }); }
function c3deTankOut(ctx, x, y, s, t, k) { ctx.save(); ctx.translate(x, y); ctx.scale(-1, 1); tank(ctx, 0, 0, s, C.slate, t); ctx.restore(); if (k > 0 && k < 1) { for (let i = 0; i < 4; i++) { const ph = (t * 1.5 + i / 4) % 1; ctx.fillStyle = `rgba(80,90,70,${0.5 * (1 - ph)})`; ctx.beginPath(); ctx.arc(x + 160 * s / 1.6 + ph * 100, y - 40 - ph * 80, 20 + ph * 40, 0, TAU); ctx.fill(); } } }
// ---------- 3. the Meuse at Sedan ----------
{ const L = 'On May the thirteenth', th = at(L, 'thirteenth'), se = at(L, 'sedan');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'ardennes', 'meuse', () => ({ labels: [[4.45, 49.45, 'FRANCE'], [5.35, 50.2, 'BELGIUM']], cities: t > se - 0.2 ? ['sedan'] : [],
      lines: [{ pts: [[4.62, 50.1], [4.75, 49.93], [4.84, 49.79], [4.95, 49.7], [5.08, 49.64], [5.25, 49.55], [5.4, 49.45]], col: C.ink, w: 30 }, { pts: [[4.62, 50.1], [4.75, 49.93], [4.84, 49.79], [4.95, 49.7], [5.08, 49.64], [5.25, 49.55], [5.4, 49.45]], col: '#A9D0E0', w: 18 }] }), (cam) => {
      mapArrow(ctx, cam, [[5.6, 50.0], [5.2, 49.85], [4.98, 49.73]], win(lt, 0.2, 2.0), C.slate, 40);
      const q = proj(cam, 4.7, 50.0); c3lab(ctx, 'RIVER MEUSE', q[0] - 230, q[1], pop(lt, 1.0), '#4f7a86', 44);
    });
    chip(ctx, '13 MAY 1940', pop(t, th - 0.1) > 0 ? 1 : 0, { col: C.slate });
  });
  fx('stamp', th, { gain: 0.4 }); fx('pop', se, { gain: 0.35 }); }
{ const L = "And here's the thing about the River Meuse.";
  sc(L, (ctx, t, lt) => {
    c3river(ctx, t);
    big(ctx, 'THE MEUSE', VW / 2, 180, 130, pop(lt, 0.2), { c: C.paper });
    c3lab(ctx, 'FRENCH BUNKERS', 960, 360, pop(lt, 0.8), C.blue, 40); c3lab(ctx, 'WIDE RIVER', 960, 760, pop(lt, 1.1), '#4f7a86', 40);
  });
  fx('whoosh', at(L) + 0.1, { gain: 0.2, dur: 1 }); }
{ const L = 'French doctrine said', d = at(L, 'days');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9AE97', '#7f735c', { fy: 880 });
    PX(ctx, 'c3fo', 440, 1060, 2.0, { mouth: 'smile', brows: 'up', armR: 1.6, look: 1, talk: true }, t);
    ctx.save(); ctx.translate(720, 640); ctx.rotate(-0.1); inkStyle(ctx, 8); ctx.fillStyle = C.blue; rr(ctx, -110, -150, 220, 300, 10); ctx.fill(); ctx.stroke(); txt(ctx, 'THE', 0, -70, 40, { c: C.white }); txt(ctx, 'RULE', 0, -20, 48, { c: C.white }); txt(ctx, 'BOOK', 0, 30, 48, { c: C.white }); ctx.restore();
    { const n = 1 + Math.min(4, Math.floor(Math.max(0, t - d + 0.1) / 0.5)); c3cal(ctx, 1400, 480, 1.6, 'DAY', t < d - 0.1 ? '?' : String(n)); for (let i = 1; i < n; i++) { ctx.save(); ctx.translate(1400 + 200 + i * 10, 300 - i * 6); ctx.restore(); } }
    big(ctx, 'DAYS TO CROSS', 1400, 860, 90, pop(t, d + 0.3), { c: C.paper });
  });
  for (let i = 0; i < 5; i++) fx('paper', d + i * 0.5, { gain: 0.25, minor: true }); }
{ const L = 'Days that France would use', r = at(L, 'reinforcements');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, {}); ctx.fillStyle = '#8f9a6c'; ctx.fillRect(0, 760, VW, 320); ctx.fillStyle = '#b5a98c'; ctx.fillRect(0, 880, VW, 120);
    for (let i = 0; i < 3; i++) c3truck(ctx, 150 + i * 640 + lt * 25, 950, 1.6, t, '#6f7f92');
    for (let i = 0; i < 4; i++) PX(ctx, 'fsolF', 60 + i * 520 + lt * 25, 1060, 1.0, { walk: true, mouth: 'smile', seed: i }, t + i);
    c3cal(ctx, 1600, 330, 1.1, 'MAY', String(14 + Math.min(3, Math.floor(lt / 1.0))), C.blue);
    c3lab(ctx, 'RESERVES ON THE WAY', 700, 300, pop(lt, 0.3), C.blue, 56);
    txt(ctx, '(slowly)', 700, 420, 70, { f: F.kal, w: 700, c: C.ink, a: win(t, r - 0.1, r + 0.3), rot: -0.04 });
  });
  for (let i = 0; i < 4; i++) fx('tock', at(L) + i * 1.0, { gain: 0.25, minor: true }); }
// ---------- 4. the air force as artillery ----------
{ const L = "The Germans didn't wait";
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, {}); c3forestStrip(ctx, 700, t, 6, 0.8); ctx.fillStyle = '#7f8a64'; ctx.fillRect(0, 700, VW, 380); ctx.fillStyle = '#b5a98c'; ctx.fillRect(0, 800, VW, 70);
    for (let i = 0; i < 7; i++) c3veh(ctx, i % 4, 960 + i * 150, 860, 0.5, t);
    inkStyle(ctx, 6); ctx.fillStyle = '#5a5d57'; ctx.save(); ctx.translate(1750, 860); ctx.beginPath(); ctx.arc(0, -20, 20, 0, TAU); ctx.fill(); ctx.stroke(); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, -25); ctx.lineTo(70, -60); ctx.stroke(); ctx.restore();
    c3lab(ctx, 'HEAVY GUNS: STUCK IN THE JAM', 1360, 600, pop(lt, 0.4), C.slate, 46);
    PX(ctx, 'gud', 480, 1060, 2.0, { mouth: 'grit', brows: 'angry', armL: 1.9, armR: 'hip', look: 1 }, t);
    bubble(ctx, 'No time!', 900, 300, 640, 440, pop(t, at(L, 'wait')), { px: 80 });
  });
  fx('pop', at(L, 'wait'), { gain: 0.4 }); }
{ const L = 'They used the air force', ar = at(L, 'artillery');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#9FB3BF', bot: '#D9D2BC', n: 5 });
    for (let i = 0; i < 9; i++) { const x = ((i % 3) * 420 + Math.floor(i / 3) * 160 + lt * 160) % 2400 - 200, y = 220 + Math.floor(i / 3) * 220 + (i % 3) * 30; fighter(ctx, x, y, 1.2, { kind: 'bomber', col: LUFT }); }
    big(ctx, 'FLYING ARTILLERY', VW / 2, 920, 130, pop(t, ar - 0.1), { c: C.paper });
  });
  fx('whoosh', at(L), { gain: 0.35, dur: 2.0 }); fx('impact', ar, { gain: 0.3 }); }
{ const L = 'All afternoon, hundreds of bombers', h = at(L, 'hundreds'), po = at(L, 'pounded');
  sc(L, (ctx, t, lt) => {
    c3river(ctx, t, { top: '#A39A8A', bot: '#C9BFA8' });
    for (let i = 0; i < 6; i++) { const x = ((i * 380 + lt * 200) % 2400) - 200; fighter(ctx, x, 120 + (i % 3) * 70, 0.6, { kind: 'bomber', col: LUFT }); }
    for (let i = 0; i < 6; i++) { const tb = po - 0.2 + i * 0.55; const f = clamp((t - tb) / 0.7); const x = [380, 960, 1540, 670, 1250, 380][i]; c3flash(ctx, x, 520, f, 220); }
    smokeCols(ctx, t, [300, 900, 1450], 560, { c: '70,70,70' });
    c3lab(ctx, 'HUNDREDS OF BOMBERS', 1450, 330, pop(t, h - 0.1), C.slate, 44);
    clock(ctx, 200, 260, 100, 14 + clamp(lt / 4) * 5, (t * 240) % 60); txt(ctx, 'afternoon', 200, 400, 44, { f: F.kal, w: 700, c: C.ink, st: C.paper, sw: 8 });
  });
  for (let i = 0; i < 6; i++) fx('thud', po - 0.2 + i * 0.55, { gain: 0.4, f: 55 }); }
{ const L = 'Including the Stuka';
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#9FB3BF', bot: '#D9D2BC', n: 4 });
    fighter(ctx, 960 + Math.sin(t) * 30, 560 + Math.sin(t * 1.4) * 20, 4.2, { kind: 'stuka', col: LUFT, rot: -0.03 });
    big(ctx, 'THE STUKA', VW / 2, 170, 130, pop(t, at(L, 'stuka') - 0.1), { c: C.paper });
    c3lab(ctx, 'DIVE BOMBER', 960, 940, pop(t, at(L, 'dive') - 0.1), C.slate, 52);
  });
  fx('pop', at(L, 'stuka') - 0.1, { gain: 0.35 }); }
{ const L = 'The Stuka had sirens', si = at(L, 'sirens'), ho = at(L, 'howled');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#A39A8A', bot: '#D5CBB4', n: 3 }); ctx.fillStyle = '#7f8a64'; ctx.fillRect(0, 900, VW, 180);
    const k = clamp((t - si + 0.6) / 3.6), x = lerp(500, 1250, k), y = lerp(320, 780, k); fighter(ctx, x, y, 2.3, { kind: 'stuka', col: LUFT, rot: 1.0 });
    for (let i = 0; i < 5; i++) { const ph = (t * 1.6 + i / 5) % 1; ctx.strokeStyle = `rgba(178,58,46,${0.8 * (1 - ph)})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x, y, 80 + ph * 360, 0, TAU); ctx.stroke(); }
    c3lab(ctx, 'SIREN FITTED ON PURPOSE', 560, 200, pop(t, si - 0.1), C.red, 42);
    if (t > ho - 0.2) txt(ctx, 'WAAAAAAH!', 1350, 260, 110, { c: C.red, st: C.paper, sw: 14, rot: -0.06 + Math.sin(t * 30) * 0.01, a: win(t, ho - 0.1, ho + 0.2) });
  });
  fx('riser', si, { gain: 0.4, dur: 3.5 }); fx('riser', ho, { gain: 0.35, dur: 2.0 }); }
// ---------- 5. the line breaks ----------
function c3bunkerIn(ctx, t, shake = 0) {
  const sx = Math.sin(t * 40) * shake * 10, sy = Math.cos(t * 33) * shake * 8; ctx.save(); ctx.translate(sx, sy);
  ctx.fillStyle = '#8f8a7c'; ctx.fillRect(-40, -40, VW + 80, VH + 80); ctx.fillStyle = '#7a7568'; ctx.fillRect(-40, 860, VW + 80, 260);
  ctx.fillStyle = '#2f2f2f'; rr(ctx, 560, 230, 800, 90, 20); ctx.fill(); ctx.fillStyle = 'rgba(220,210,180,0.35)'; rr(ctx, 580, 245, 760, 60, 16); ctx.fill();
  ctx.strokeStyle = 'rgba(42,42,42,0.25)'; ctx.lineWidth = 4; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(0, 120 + i * 100); ctx.lineTo(VW, 120 + i * 100); ctx.stroke(); }
  ctx.restore();
}
{ const L = 'Many of the French defenders', tr = at(L, 'training'), aa = at(L, 'anti');
  sc(L, (ctx, t, lt) => {
    c3bunkerIn(ctx, t);
    PX(ctx, 'c3old', 420, 1060, 1.9, { mouth: 'wavy', brows: 'worry', look: 1 }, t); PX(ctx, 'c3old', 820, 1060, 1.7, { mouth: 'flat', brows: 'worry', look: -1, seed: 3, stacheCol: '#d9d4c8' }, t + 1);
    tag(ctx, 'RESERVISTS, MANY OVER 30', 620, 1030, { px: 34, col: C.blue });
    sheet(ctx, 1450, 600, 620, 520, { title: ['CHECKLIST'], tpx: 56, calm: true });
    const row = (s, y, tt, ok) => { if (t < tt - 0.1) return; txt(ctx, s, 1250, y, 50, { al: 'left', f: F.hand, a: win(t, tt - 0.1, tt + 0.2) }); cross(ctx, 1680, y, 30, win(t, tt + 0.1, tt + 0.4)); };
    row('Age: older', 450, at(L) + 0.6); row('Training: little', 560, tr); row('Anti-aircraft guns: few', 680, aa);
  });
  fx('stroke', tr + 0.1, { material: 'marker', gain: 0.35, dur: 0.4 }); fx('stroke', aa + 0.1, { material: 'marker', gain: 0.35, dur: 0.4 }); }
{ const L = 'But after hours of noise', cu = at(L, 'cut'), br = at(L, 'break');
  sc(L, (ctx, t, lt) => {
    const sh = 0.4 + 0.6 * Math.max(0, Math.sin(t * 2.3)); c3bunkerIn(ctx, t, sh);
    const r = H.rng(4); ctx.fillStyle = 'rgba(200,190,170,0.8)'; for (let i = 0; i < 40; i++) { const x = r() * VW, y = (r() * VH + t * (200 + r() * 200)) % VH; ctx.beginPath(); ctx.arc(x, y, 3 + r() * 4, 0, TAU); ctx.fill(); }
    PX(ctx, 'c3old', 520, 1060, 1.9, { mouth: 'grit', brows: 'worry', eyes: 'shut', armL: 2.6, armR: 2.6, sweat: true, tilt: Math.sin(t * 20) * 0.03 }, t);
    // field telephone with its wire
    c3phone(ctx, 1250, 800, 1.6); inkStyle(ctx, 5); const cut = t > cu; ctx.beginPath(); ctx.moveTo(1350, 790); ctx.quadraticCurveTo(1500, 700, cut ? 1580 : 1950, cut ? 660 + Math.sin(t * 6) * 20 : 600); ctx.stroke(); if (cut) { ctx.beginPath(); ctx.moveTo(1950, 560); ctx.quadraticCurveTo(1800, 520, 1700, 560 + Math.sin(t * 6 + 1) * 20); ctx.stroke(); c3lab(ctx, 'CUT OFF', 1500, 500, pop(t, cu), C.red, 50); }
    txt(ctx, 'BOOM', 300 + Math.sin(t * 3) * 40, 200, 80, { c: C.paper, st: C.ink, sw: 12, a: 0.5 + 0.5 * Math.sin(t * 5), rot: -0.1 }); txt(ctx, 'BOOM', 1500 + Math.cos(t * 3) * 40, 180, 70, { c: C.paper, st: C.ink, sw: 12, a: 0.5 + 0.5 * Math.cos(t * 5), rot: 0.1 });
    stamp(ctx, 'THE LINE BREAKS', 1300, 280, win(t, br - 0.05, br + 0.2), { px: 100 });
  });
  for (let i = 0; i < 5; i++) fx('thud', at(L) + i * 1.0, { gain: 0.3, f: 50, minor: true }); fx('error', cu, { gain: 0.3 }); fx('stamp', br, { gain: 0.5 }); }
{ const L = 'That evening, German infantry', bo = at(L, 'boats');
  sc(L, (ctx, t, lt) => {
    c3river(ctx, t, { top: '#6f6a78', bot: '#C9A07A', far: '#5f6a50', near: '#6f7a54', w1: '#5f7a80', w2: '#4f686e', bcol: '#8a867a' });
    for (let i = 0; i < 3; i++) { const k = clamp((lt + i * 0.6) / 5), x = 400 + i * 520 + Math.sin(t + i) * 10, y = lerp(870, 690, k); ctx.save(); ctx.translate(x, y); inkStyle(ctx, 6); ctx.fillStyle = '#3a3f38'; ctx.beginPath(); ctx.ellipse(0, 0, 150, 34, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); for (let j = 0; j < 3; j++) PX(ctx, 'gsol', x - 80 + j * 80, y - 6, 0.42, { mouth: 'grit', brows: 'angry', armR: 1.0 + Math.sin(t * 4 + j) * 0.5, noShadow: true, seed: j }, t + j); }
    c3lab(ctx, 'RUBBER BOATS', 960, 330, pop(t, bo - 0.1), C.slate, 46); txt(ctx, 'evening, 13 May', 960, 210, 60, { f: F.kal, w: 700, c: C.paper, st: C.ink, sw: 10, a: win(lt, 0.2, 0.6) });
  });
  fx('whoosh', bo, { gain: 0.2, dur: 1.2 }); }
{ const L = 'By the next day, engineers', bu = at(L, 'bridges'), ro = at(L, 'rolled');
  sc(L, (ctx, t, lt) => {
    c3river(ctx, t, { bunkers: [] });
    const bp = eout(win(t, bu - 0.6, bu + 0.4)); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, VW * (0.25 + 0.75 * bp), VH); ctx.clip(); inkStyle(ctx, 6); for (let i = 0; i < 14; i++) { ctx.fillStyle = '#4a4f48'; ctx.beginPath(); ctx.ellipse(70 + i * 140, 780, 60, 22, 0, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.fillStyle = '#8a7356'; ctx.fillRect(0, 735, VW, 34); ctx.strokeRect(-10, 735, VW + 20, 34); ctx.restore();
    if (t > ro - 1.2) for (let i = 0; i < 3; i++) { const x = ((t - ro + 1.2) * 220 + i * 520) % 2500 - 300; tank(ctx, x, 735, 1.0, C.slate, t); }
    c3lab(ctx, 'PONTOON BRIDGE', 960, 330, pop(t, bu - 0.1), C.slate, 46); txt(ctx, '14 May', 960, 210, 60, { f: F.kal, w: 700, c: C.ink, st: C.paper, sw: 10, a: win(lt, 0.2, 0.6) });
  });
  fx('tock', bu - 0.4, { gain: 0.3 }); fx('tock', bu - 0.1, { gain: 0.3 }); fx('thud', ro, { gain: 0.35, f: 60 }); }
{ const L = 'France had just lost the war.', lo = at(L, 'lost'), kn = at(L, 'know');
  sc(L, (ctx, t, lt) => {
    c3hq(ctx, t); desk(ctx, 960, 1020, 900, 170);
    PX(ctx, 'gam', 960, 1000, 1.8, { mouth: 'smile', brows: 'flat', eyes: 'happy', armR: 1.6, armL: 1.6, look: 0 }, t);
    sheet(ctx, 960, 660, 460, 260, { title: ['LE JOURNAL'], tpx: 48, lines: 2, calm: true, rot: Math.sin(t) * 0.02 });
    for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i / 3) % 1; ctx.fillStyle = `rgba(255,255,255,${0.6 * (1 - ph)})`; ctx.beginPath(); ctx.arc(1330 + Math.sin(t * 2 + i) * 10, 820 - ph * 80, 14 + ph * 10, 0, TAU); ctx.fill(); } inkStyle(ctx, 6); ctx.fillStyle = C.white; rr(ctx, 1290, 830, 80, 70, 10); ctx.fill(); ctx.stroke();
    stamp(ctx, 'WAR LOST', 960, 220, win(t, lo - 0.05, lo + 0.2), { px: 130 });
    if (t > kn - 0.1) txt(ctx, '(he has no idea)', 1450, 420, 56, { f: F.kal, w: 700, c: C.ink, a: win(t, kn, kn + 0.3), rot: 0.05 });
  }, { punch: lo - at(L) + 0.1 });
  fx('stamp', lo, { gain: 0.6 }); }
// ---------- 6. Guderian and Rommel ----------
{ const L = 'At the front of the charge', g = at(L, 'heinz');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#B4C3C6', bot: '#DCD6C2' }); ctx.fillStyle = '#9aa07c'; ctx.fillRect(0, 780, VW, 300);
    for (let i = 0; i < 4; i++) tank(ctx, 1500 - i * 380 - ((lt * 30) % 380) + 380, 880, 1.1, C.slate, t);
    PX(ctx, 'gud', 760, 860, 1.15, { mouth: 'grin', brows: 'angry', armR: 'point', noShadow: true, look: 1 }, t);
    ctx.save(); ctx.translate(820, 1040); tank(ctx, 0, 0, 2.4, C.slate, t); ctx.restore();
    tag(ctx, 'HEINZ GUDERIAN', 800, 210, { px: 48, col: C.slate });
  });
  fx('pop', g, { gain: 0.35 }); }
{ const L = 'His orders were to stop', st = at(L, 'stop');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#B4C3C6', bot: '#DCD6C2' }); ctx.fillStyle = '#9aa07c'; ctx.fillRect(0, 780, VW, 300);
    for (let i = 0; i < 5; i++) PX(ctx, 'gsol', 1500 + i * 60, 820, 0.3, { walk: true, mouth: 'flat', seed: i }, t + i); c3lab(ctx, 'THE INFANTRY (FAR BEHIND)', 1600, 640, pop(lt, 1.0), C.slate, 32);
    PX(ctx, 'gud', 420, 1060, 2.0, { mouth: 'frown', brows: 'angry', armR: 1.3, look: 1 }, t);
    sheet(ctx, 960, 460, 560, 420, { title: ['ORDERS'], tpx: 60, body: ['STOP.', 'WAIT FOR', 'THE INFANTRY.'], bpx: 58, bf: F.slab, k: pop(t, st - 0.2), rot: 0.04 });
  });
  fx('paper', st - 0.2, { gain: 0.45 }); }
{ const L = 'He kept finding reasons';
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#B4C3C6', bot: '#DCD6C2' }); ctx.fillStyle = '#9aa07c'; ctx.fillRect(0, 780, VW, 300);
    PX(ctx, 'gud', 420, 1060, 2.0, { mouth: 'smirk', brows: 'up', armR: 1.4, look: 1, talk: true }, t);
    const k = eout(win(lt, 0.1, 1.6)); ctx.save(); ctx.beginPath(); ctx.rect(700, 100, 900, 120 + 860 * k); ctx.clip(); sheet(ctx, 1150, 560, 760, 900, { title: ['REASONS NOT TO STOP'], tpx: 46, calm: true }); ['1. The road is open', '2. Lovely weather', '3. Just over that hill', '4. Need a better view', '5. ...'].forEach((s, i) => txt(ctx, s, 820, 340 + i * 105, 54, { al: 'left', f: F.hand })); ctx.restore();
  });
  fx('paper', at(L) + 0.1, { gain: 0.4, dur: 1.4 }); }
{ const L = 'He was, technically', vl = at(L, 'very');
  sc(L, (ctx, t, lt) => {
    const z = lerp(1, 0.6, eout(win(t, vl - 0.3, vl + 1.0))); sky(ctx, t, { top: '#B4C3C6', bot: '#DCD6C2' }); ctx.fillStyle = '#9aa07c'; ctx.fillRect(0, 700, VW, 380);
    ctx.save(); ctx.translate(380, 900); ctx.scale(z, z); for (let i = 0; i < 28; i++) { const row = i % 3, x = 0 + Math.floor(i / 3) * 360 + row * 120 + lt * 40, y = -row * 90; ctx.save(); ctx.translate(x, y); tank(ctx, 0, 0, 1.4, C.slate, t); ctx.restore(); }
    ctx.save(); ctx.translate(lt * 40 + 180, -120); ctx.scale(1.6, 1.6); inkStyle(ctx, 5); ctx.fillStyle = '#6b5a45'; ctx.fillRect(-6, -220, 12, 120); ctx.fillStyle = C.white; rr(ctx, -150, -330, 300, 120, 8); ctx.fill(); ctx.stroke(); txt(ctx, 'RECONNAISSANCE', 0, -295, 30); txt(ctx, 'IN FORCE', 0, -248, 36); ctx.restore(); ctx.restore();
    txt(ctx, 'technically...', 1500, 200, 70, { f: F.kal, w: 700, c: C.ink, a: win(lt, 0.4, 0.8), rot: -0.04 });
    c3lab(ctx, 'A VERY LARGE ONE', 1400, 330, pop(t, vl + 0.4), C.slate, 52);
  });
  for (let i = 0; i < 6; i++) fx('thud', at(L) + i * 0.7, { gain: 0.15, f: 50, minor: true }); fx('whoosh', vl, { gain: 0.3, dur: 1 }); }
{ const L = 'Another commander, Erwin Rommel', ro = at(L, 'rommel'), lo = at(L, 'lost');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#8E8676', '#5f574a', { fy: 860, stripes: true, win: 1720, winCol: '#BFD0D2' });
    ctx.save(); ctx.beginPath(); ctx.rect(1590, 150, 260, 330); ctx.clip(); const zx = 1950 - ((t * 900) % 1400); tank(ctx, zx, 420, 0.7, C.slate, t); ctx.strokeStyle = 'rgba(42,42,42,0.4)'; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(zx + 100, 360 + i * 20); ctx.lineTo(zx + 240, 360 + i * 20); ctx.stroke(); } ctx.restore();
    c3wallMap(ctx, 860, 400, 860, 520);
    const pinX = 600 + clamp((t - at(L)) / 5, 0, 1) * 0, pk = clamp((t - lo + 0.5) / 1.2); if (pk < 1) c3pin(ctx, lerp(1120, 1900, eout(pk)), 380, C.red, 1.4);
    PX(ctx, 'c3off', 470, 1060, 1.8, { mouth: t > lo ? 'o' : 'flat', brows: 'worry', eyes: t > lo ? 'wide' : undefined, armR: 'point', look: 1, sweat: t > lo }, t);
    tag(ctx, 'ERWIN ROMMEL', 1720, 560, { px: 36, col: C.slate });
    if (t > lo) bubble(ctx, 'Where is he NOW?', 1000, 790, 620, 600, pop(t, lo + 0.1), { px: 56 });
  });
  fx('whoosh', ro, { gain: 0.3, dur: 0.4 }); fx('whoosh', lo, { gain: 0.3, dur: 0.5 }); fx('pop', lo + 0.1, { gain: 0.35 }); }
// ---------- 7. to the sea ----------
{ const L = 'Instead of turning toward Paris', w = at(L, 'west'), se = at('Toward the sea.', 'sea');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 3.5, lat: 49.6, z: 170 }, { lon: 3.1, lat: 49.8, z: 200 }, () => ({ labels: [[3.0, 49.0, 'FRANCE'], [4.2, 50.6, 'BELGIUM']], cities: ['sedan', 'paris', 'abbeville'] }), (cam) => {
      ctx.save(); ctx.globalAlpha = 0.6; mapArrow(ctx, cam, [[4.9, 49.6], [3.8, 49.2], [2.6, 48.95]], win(lt, 0.1, 1.0), C.grey, 26); ctx.restore(); const pq = proj(cam, 3.6, 49.15); cross(ctx, pq[0], pq[1], 50, win(lt, 0.9, 1.3));
      mapArrow(ctx, cam, [[4.94, 49.72], [3.4, 49.95], [1.75, 50.12]], win(t, w - 0.1, se + 0.4), C.slate, 44);
      if (t > se) { const q = proj(cam, 0.9, 50.45); c3lab(ctx, 'THE SEA!', q[0], q[1], pop(t, se), '#4f7a86', 52); }
    });
  });
  fx('error', at(L) + 0.9, { gain: 0.25 }); fx('whoosh', w, { gain: 0.4, dur: 1.4 }); }
{ const L = 'They were cutting the Allied armies';
  sc(L, (ctx, t, lt, s) => {
    const cam = mapShot(ctx, t, lt, s, { lon: 3.2, lat: 50.1, z: 200 }, { lon: 3.3, lat: 50.15, z: 240 }, () => ({ labels: [], cities: [] }), (cam) => {
      c3corridor(ctx, cam, 1);
      [[3.0, 50.8, C.dusk], [3.9, 50.75, C.blue], [3.4, 51.0, C.gold], [2.4, 50.7, C.blue]].forEach(([lo, la, c]) => counter(ctx, cam, lo, la, c, 1.2, 'inf'));
      [[2.8, 49.3, C.blue], [3.9, 49.2, C.blue]].forEach(([lo, la, c]) => counter(ctx, cam, lo, la, c, 1.2, 'inf'));
    });
    // scissors running along the corridor
    const k = clamp(lt / 2.4), a = proj(cam, 5.3, 49.75), b = proj(cam, 1.5, 50.2), x = lerp(a[0], b[0], k), y = lerp(a[1], b[1], k); ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI + Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.PI); const op = Math.abs(Math.sin(t * 10)) * 0.4; inkStyle(ctx, 7); ctx.fillStyle = C.grey; for (const sgn of [-1, 1]) { ctx.save(); ctx.rotate(sgn * op); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-220, sgn * 14); ctx.lineTo(-220, sgn * -6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.red; ctx.beginPath(); ctx.ellipse(60, sgn * 30, 40, 26, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.grey; ctx.restore(); } ctx.restore();
    big(ctx, 'CUT IN HALF', VW / 2, 160, 120, pop(lt, 0.6), { c: C.paper });
  });
  for (let i = 0; i < 5; i++) fx('click', at(L) + i * 0.4, { gain: 0.3, minor: true }); }
// ---------- 8. 'We are beaten' ----------
function c3split(ctx, t, lt, ring, beat) {
  ctx.fillStyle = '#B9AE97'; ctx.fillRect(0, 0, 960, VH); ctx.fillStyle = '#9B9384'; ctx.fillRect(960, 0, 960, VH); ctx.fillStyle = 'rgba(42,42,42,0.08)'; for (let x = 40; x < 960; x += 160) ctx.fillRect(x, 0, 60, VH); ctx.fillStyle = '#7f735c'; ctx.fillRect(0, 900, 960, 180); ctx.fillStyle = '#6f675a'; ctx.fillRect(960, 900, 960, 180);
  inkStyle(ctx, 12); ctx.beginPath(); ctx.moveTo(960, 0); ctx.lineTo(960, VH); ctx.stroke();
  txt(ctx, 'PARIS', 480, 110, 60, { c: C.ink, st: C.paper, sw: 10 }); txt(ctx, 'LONDON', 1440, 110, 60, { c: C.ink, st: C.paper, sw: 10 });
  const hs = (h) => { const q = h.L[1] < h.R[1] ? h.L : h.R; ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(-0.6); inkStyle(ctx, 5); ctx.fillStyle = '#2a2a2a'; rr(ctx, -16, -70, 32, 140, 14); ctx.fill(); ctx.stroke(); ctx.restore(); };
  const hr = PX(ctx, 'rey', 480, 1060, 1.9, { mouth: beat ? 'frown' : 'flat', brows: 'worry', armR: 2.4, look: 1, sweat: true, talk: beat && t < beat + 1.4 }, t); hs(hr);
  const pick = ring == null || t > ring; const hc = PX(ctx, 'chu', 1440, 1060, 1.9, { dir: -1, mouth: beat && t > beat ? 'o' : 'flat', brows: beat && t > beat ? 'up' : 'flat', eyes: beat && t > beat ? 'wide' : undefined, cigar: !(beat && t > beat + 0.3), armL: pick ? 2.4 : 'down', look: -1 }, t); if (pick) hs(hc);
  if (!pick) { c3phone(ctx, 1700, 860, 1.3); const sh = Math.sin(t * 40) * 6; txt(ctx, 'RING!', 1700 + sh, 720, 64, { c: C.red, st: C.paper, sw: 10 }); }
}
{ const L = 'On May the fifteenth, the French', ph = at(L, 'phoned');
  sc(L, (ctx, t, lt) => {
    c3split(ctx, t, lt, ph + 0.6, null);
    tag(ctx, 'PAUL REYNAUD', 480, 1030, { px: 36, col: C.blue }); tag(ctx, 'CHURCHILL', 1440, 1030, { px: 36, col: C.dusk });
    chip(ctx, '15 MAY 1940', 1, { col: C.slate, y: 180 });
  });
  for (let i = 0; i < 3; i++) fx('bell', ph - 0.3 + i * 0.4, { gain: 0.25, minor: true }); }
{ const L = 'We have been defeated', b = at(L, 'beaten');
  sc(L, (ctx, t, lt) => {
    c3split(ctx, t, lt, null, b);
    if (t < b - 0.3) bubble(ctx, 'We have been\ndefeated.', 480, 260, 560, 420, pop(lt, 0.1), { px: 56 });
    else bubble(ctx, 'We are beaten.', 500, 270, 560, 420, pop(t, b - 0.3), { px: 66, col: '#F3E0D6' });
  }, { punch: b - at(L) + 0.1 });
  fx('pop', at(L), { gain: 0.35 }); fx('thud', b, { gain: 0.4, f: 60 }); }
{ const L = "Churchill didn't believe it.", fl = at(L, 'flew');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#9FB3BF', bot: '#D9D2BC', n: 5 }); sea(ctx, 820, t);
    const k = clamp((t - fl + 1.0) / 3.5); eiffel(ctx, 1700, 830, lerp(0.45, 0.8, k)); ctx.fillStyle = '#9aa07c'; ctx.fillRect(1500, 820, 420, 30);
    const px_ = lerp(500, 1100, k), py = 470 + Math.sin(t * 1.4) * 20; plane(ctx, px_, py, 2.4, '#6b7680', -0.03, { windows: '#9fb7c4' });
    ctx.save(); ctx.beginPath(); ctx.arc(px_ + 60, py - 10, 30, 0, TAU); ctx.clip(); ctx.restore();
    txt(ctx, "I'll see for myself.", 760, 220, 70, { f: F.kal, w: 700, c: C.ink, st: C.paper, sw: 10, a: win(lt, 0.4, 0.8) });
    c3lab(ctx, 'TO PARIS · 16 MAY', 1500, 980, pop(t, fl), C.dusk, 44);
  });
  fx('whoosh', fl, { gain: 0.35, dur: 1.6 }); }
{ const L = 'At the foreign ministry', bo = at(L, 'bonfires');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#B4C3C6', bot: '#DCD6C2' }); inkStyle(ctx, 8); ctx.fillStyle = '#D9CFB8'; ctx.fillRect(0, 160, VW, 600); ctx.strokeRect(-10, 160, VW + 20, 600); ctx.fillStyle = '#9fb7c4'; for (let i = 0; i < 8; i++) { rr(ctx, 80 + i * 230, 260, 120, 200, 8); ctx.fill(); ctx.stroke(); } ctx.fillStyle = '#8f9a6c'; ctx.fillRect(0, 760, VW, 320);
    for (const fxp of [900, 1450]) { const fl = 0.8 + 0.2 * Math.sin(t * 11 + fxp); ctx.fillStyle = '#5b4a3a'; ctx.fillRect(fxp - 90, 930, 180, 30); for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? '#E8A33C' : '#D2602E'; ctx.beginPath(); ctx.moveTo(fxp - 70 + i * 40, 935); ctx.quadraticCurveTo(fxp - 60 + i * 40, 935 - 180 * fl * (0.7 + 0.3 * Math.sin(t * 9 + i)), fxp - 30 + i * 40, 935); ctx.fill(); } }
    smokeCols(ctx, t, [880, 1430], 800, { c: '80,80,80' });
    for (let i = 0; i < 2; i++) { const ox = [700, 1250][i]; PX(ctx, 'c3off', ox, 1040, 1.15, { mouth: 'flat', brows: 'worry', armR: 1.6 + Math.sin(t * 3 + i) * 0.3, seed: i }, t + i); const ph = (t * 0.8 + i * 0.5) % 1; sheet(ctx, ox + 60 + ph * 140, 720 - Math.sin(ph * Math.PI) * 120, 90, 110, { title: ['SECRET'], tpx: 14, rot: ph * 3 }); }
    PX(ctx, 'chu', 330, 1060, 1.9, { mouth: 'o', brows: 'up', cigar: false, look: 1 }, t);
    c3lab(ctx, 'BURNING SECRET FILES', 1250, 110, pop(t, bo - 0.1), C.brick, 46);
  });
  fx('paper', at(L) + 0.6, { gain: 0.3 }); fx('whoosh', bo, { gain: 0.25, dur: 1.2 }); }
{ const L = 'Never a good sign.';
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#B4C3C6', bot: '#DCD6C2' }); ctx.fillStyle = '#D9CFB8'; ctx.fillRect(0, 160, VW, 600); ctx.fillStyle = '#8f9a6c'; ctx.fillRect(0, 760, VW, 320); smokeCols(ctx, t, [1400], 820, { c: '80,80,80' });
    PX(ctx, 'chu', 560, 1060, 2.1, { mouth: 'flat', brows: 'angry', cigar: true, armR: 'hip', look: 1 }, t);
    const p = pop(lt, 0.2); c3pop(ctx, 1250, 1000, p, () => { inkStyle(ctx, 8); ctx.fillStyle = '#6b5a45'; ctx.fillRect(-12, -500, 24, 500); ctx.strokeRect(-12, -500, 24, 500); ctx.fillStyle = C.white; rr(ctx, -300, -620, 600, 220, 14); ctx.fill(); ctx.stroke(); txt(ctx, 'NOT A', 0, -560, 70, { c: C.red }); txt(ctx, 'GOOD SIGN', 0, -470, 70, { c: C.red }); });
  });
  fx('pop', at('Never a good sign.') + 0.2, { gain: 0.4 }); }
// ---------- 9. 'Aucune' ----------
{ const L = 'He asked the French commander', re = at(L, 'reserve');
  sc(L, (ctx, t, lt) => {
    c3hq(ctx, t); c3wallMap(ctx, 960, 360, 640, 420);
    PX(ctx, 'chu', 480, 1060, 2.0, { mouth: 'flat', brows: 'up', cigar: false, talk: true, armR: 'point', look: 1 }, t); PX(ctx, 'gam', 1440, 1060, 2.0, { dir: -1, mouth: 'wavy', brows: 'worry', sweat: true, look: -1 }, t + 1);
    tag(ctx, 'GENERAL GAMELIN', 1440, 1030, { px: 36, col: C.blue });
    bubble(ctx, 'Where is the\nstrategic reserve?', 960, 690, 640, 560, pop(lt, 0.9), { px: 54 });
  });
  fx('pop', at(L) + 0.9, { gain: 0.35 }); }
{ const L = 'Gamelin shrugged', sh = at(L, 'shrugged');
  sc(L, (ctx, t, lt) => {
    c3hq(ctx, t);
    const s_ = t > sh - 0.1; PX(ctx, 'gam', 960, 1080, 2.4, { mouth: s_ ? 'wavy' : 'flat', brows: 'worry', armL: s_ ? 'shrug' : 'down', armR: s_ ? 'shrug' : 'down', headDy: s_ ? 10 : 0, look: 0 }, t);
    c3lab(ctx, 'ONE WORD', 960, 160, pop(t, at(L, 'one') - 0.1), C.ink, 52);
  });
  fx('whoosh', sh, { gain: 0.2, dur: 0.4 }); }
{ const L = 'There was none.', n = at(L, 'none');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#55606b', '#3b4650');
    ctx.save(); ctx.translate(960, 760); inkStyle(ctx, 10); ctx.fillStyle = '#8a7356'; ctx.beginPath(); ctx.moveTo(-320, -140); ctx.lineTo(320, -140); ctx.lineTo(280, 200); ctx.lineTo(-280, 200); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#4a3a2c'; ctx.beginPath(); ctx.ellipse(0, -140, 320, 50, 0, 0, TAU); ctx.fill(); ctx.stroke(); txt(ctx, 'RESERVE', 0, 60, 70, { c: C.paper }); ctx.strokeStyle = 'rgba(234,223,200,0.6)'; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-260, -150); ctx.lineTo(-260 + Math.cos(i * 0.5) * 90, -150 + Math.sin(i * 0.5) * 90); ctx.stroke(); } ctx.restore();
    big(ctx, '“AUCUNE.”', VW / 2, 260, 200, pop(lt, 0.05), { c: C.paper });
    txt(ctx, '(none)', VW / 2, 440, 80, { f: F.kal, w: 700, c: C.gold, a: win(t, n - 0.1, n + 0.2) });
  }, { punch: 0.3 });
  fx('impact', at('There was none.') + 0.05, { gain: 0.45 }); }
// ---------- 10. the Channel ----------
{ const L = 'On May the twentieth', te = at(L, 'ten');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#D8CDB2', '#B7A88A');
    const d = Math.min(20, 10 + Math.floor(Math.max(0, t - at(L)) / 0.22)); c3cal(ctx, 960, 520, 2.4, 'MAY 1940', String(d));
    if (t > te - 0.2) c3lab(ctx, 'JUST 10 DAYS', 960, 950, pop(t, te), C.brick, 60);
  });
  for (let i = 0; i < 10; i++) fx('paper', at('On May the twentieth') + i * 0.22, { gain: 0.15, minor: true }); }
{ const L = 'German tanks reached the English Channel', so = at(L, 'somme');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#A9BDC4', bot: '#E2DCC8', n: 4 }); sea(ctx, 560, t, {}); beach(ctx, 780, t);
    const k = eout(win(lt, 0, 1.6)); if (k > 0.9) PX(ctx, 'gsol', 1340, 830, 0.8, { mouth: 'o', brows: 'up', eyes: 'wide', armR: 'point', dir: -1, noShadow: true }, t); tank(ctx, lerp(2200, 1300, k), 960, 2.0, C.slate, t);
    for (let i = 0; i < 3; i++) { const x = 300 + i * 260 + Math.sin(t + i) * 60, y = 260 + Math.sin(t * 2 + i) * 20; inkStyle(ctx, 5); ctx.beginPath(); ctx.moveTo(x - 30, y); ctx.quadraticCurveTo(x - 15, y - 16 - Math.sin(t * 8 + i) * 6, x, y); ctx.quadraticCurveTo(x + 15, y - 16 - Math.sin(t * 8 + i) * 6, x + 30, y); ctx.stroke(); }
    big(ctx, 'THE CHANNEL', 640, 420, 110, pop(lt, 0.8), { c: C.paper });
    c3lab(ctx, 'MOUTH OF THE SOMME · 20 MAY', 760, 980, pop(t, so - 0.1), C.slate, 42);
  });
  fx('thud', at(L) + 0.3, { gain: 0.4, f: 60 }); fx('ding', so, { gain: 0.3, f: 'E5' }); }
{ const L = 'And on the wrong side of that line', br = at(L, 'british'), fr = at('a large part of the French army', 'french'), be = at('a large part of the French army', 'belgians');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'dash', { lon: 3.0, lat: 50.55, z: 175 }, () => ({ labels: [[3.4, 49.4, 'FRANCE'], [4.4, 50.95, 'BELGIUM']], cities: ['dunkirk'] }), (cam) => {
      c3corridor(ctx, cam, 1); const q = proj(cam, 3.3, 50.05); c3lab(ctx, 'GERMAN CORRIDOR', q[0], q[1] + 10, 1, C.slate, 36);
      const grp = (tt, pts, c) => pts.forEach(([lo, la], i) => counter(ctx, cam, lo, la, c, 1.3 * clamp(pop(t, tt - 0.1 + i * 0.1)), 'inf'));
      grp(br, [[2.6, 50.75], [3.0, 50.85], [2.8, 50.6]], C.dusk); grp(fr, [[3.4, 50.65], [3.6, 50.45], [2.3, 50.55]], C.blue); grp(be, [[3.6, 51.0], [4.0, 50.9]], C.gold);
    });
    const lg = [['BRITISH', C.dusk, br], ['FRENCH', C.blue, fr], ['BELGIANS', C.gold, be]]; lg.forEach(([s_, c, tt], i) => c3lab(ctx, s_, 1650, 760 + i * 90, pop(t, tt - 0.1), c, 40));
  });
  fx('pop', br - 0.1, { gain: 0.35 }); fx('pop', fr - 0.1, { gain: 0.35 }); fx('pop', be - 0.1, { gain: 0.35 }); }
{ const L = 'Hundreds of thousands of men', tr = at(L, 'trapped'), se = at(L, 'sea');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#A9B4B8', bot: '#D9D3C2', n: 3 }); beach(ctx, 700, t); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 520, VH); ctx.clip(); sea(ctx, 520, t); ctx.restore();
    ctx.fillStyle = 'rgba(180,200,205,0.7)'; ctx.beginPath(); ctx.moveTo(520, 520); for (let y = 520; y <= VH; y += 40) ctx.lineTo(520 + Math.sin(y * 0.02 + t * 2) * 20 + (y - 520) * 0.1, y); ctx.lineTo(0, VH); ctx.lineTo(0, 520); ctx.fill();
    const who = ['bsol', 'fsolF', 'c3bel', 'bsol', 'fsolF', 'bsol', 'c3bel']; for (let i = 0; i < 7; i++) PX(ctx, who[i], 640 + i * 175 + (i % 2) * 20, 1000 + (i % 2) * 40, 1.05, { mouth: i % 3 ? 'wavy' : 'frown', brows: 'worry', look: 1, seed: i, sweat: i % 3 === 0 }, t + i);
    c3lab(ctx, 'THE SEA', 260, 470, 1, '#4f7a86', 40);
    stamp(ctx, 'TRAPPED', 1200, 260, win(t, tr - 0.05, tr + 0.2), { px: 130 });
    if (t > se - 0.1) arrow(ctx, 700, 600, 420, 600, win(t, se - 0.1, se + 0.3), C.red, 24);
  });
  fx('stamp', tr, { gain: 0.55 }); }
{ const L = 'The British commander, Lord Gort', ow = at(L, 'way');
  sc(L, (ctx, t, lt) => {
    c3hq(ctx, t); c3wallMap(ctx, 1250, 430, 900, 560);
    const k = win(t, ow - 0.3, ow + 0.4); ctx.strokeStyle = C.red; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(860, 230, 70 * k + 1, 0, TAU); ctx.stroke(); c3pin(ctx, 860, 250, C.dusk, 1.2);
    PX(ctx, 'gort', 420, 1060, 2.0, { mouth: 'flat', brows: 'worry', armR: 'point', look: 1 }, t); tag(ctx, 'LORD GORT', 420, 1030, { px: 36, col: '#6f6843' });
    c3lab(ctx, 'ONE WAY OUT', 1250, 820, pop(t, ow), C.red, 54);
  });
  fx('stroke', ow - 0.3, { material: 'marker', gain: 0.45, dur: 0.6 }); }
{ const L = 'A port called Dunkirk.', d = at(L, 'dunkirk');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 2.8, lat: 50.7, z: 200 }, 'dunk', () => ({ labels: [], cities: ['dunkirk', 'dover'] }), (cam) => {
      const q = proj(cam, 2.38, 51.03), p = win(t, d - 0.1, d + 0.4); ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(q[0], q[1], 30 + 120 * eout(p), 0, TAU); ctx.stroke();
    });
    big(ctx, 'DUNKIRK', VW / 2, 900, 160, pop(t, d - 0.1), { c: C.paper });
  });
  fx('impact', d, { gain: 0.4 }); }
// ---------- 11. the tanks stop ----------
{ const L = 'And then something strange happened.';
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#A9B9B9', bot: '#D8D4C2' }); ctx.fillStyle = '#9aa07c'; ctx.fillRect(0, 760, VW, 320); ctx.fillStyle = '#b5a98c'; ctx.fillRect(0, 880, VW, 130);
    ctx.fillStyle = '#b5a98c'; ctx.fillRect(0, 840, VW, 200); for (let i = 0; i < 4; i++) tank(ctx, ((i * 600 + lt * 300) % 2400) - 300, 1000, 2.0, C.slate, t);
    for (let i = 0; i < 3; i++) txt(ctx, '?', 600 + i * 360, 380 + Math.sin(t * 3 + i) * 20, 160, { c: C.gold, st: C.ink, sw: 14, a: clamp(pop(lt, 0.5 + i * 0.3)) });
  });
  fx('riser', at('And then something strange happened.'), { gain: 0.3, dur: 2.5 }); }
{ const L = 'The German tanks stopped.', s_ = at(L, 'stopped');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#A9B9B9', bot: '#D8D4C2' }); ctx.fillStyle = '#9aa07c'; ctx.fillRect(0, 760, VW, 320); ctx.fillStyle = '#b5a98c'; ctx.fillRect(0, 880, VW, 130);
    const k = eout(win(t, s_ - 0.6, s_ + 0.4)); for (let i = 0; i < 3; i++) { const x = lerp(-400 + i * 500, 220 + i * 500, k); if (t > s_ + 0.5) PX(ctx, 'gsol', x - 10, 870, 0.7, { mouth: 'o', brows: 'up', armR: 'shrug', armL: 'shrug', noShadow: true, seed: i }, t + i); tank(ctx, x, 1000, 1.7, C.slate, k < 1 ? t : 0); if (k > 0.2 && k < 1) { ctx.strokeStyle = 'rgba(42,42,42,0.5)'; ctx.lineWidth = 6; for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(x - 360, 985 + j * 8); ctx.lineTo(x - 200, 985 + j * 8); ctx.stroke(); } } }
    const p = pop(t, s_ - 0.1); c3pop(ctx, 1600, 560, p, () => { inkStyle(ctx, 10); ctx.fillStyle = '#6b5a45'; ctx.fillRect(-14, 0, 28, 460); ctx.strokeRect(-14, 0, 28, 460); ctx.fillStyle = C.red; ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * TAU / 8; ctx.lineTo(Math.cos(a) * 210, Math.sin(a) * 210 - 60); } ctx.closePath(); ctx.fill(); ctx.stroke(); txt(ctx, 'HALT', 0, -54, 100, { c: C.white }); });
    if (t > s_ + 0.6) txt(ctx, '?!', 760, 400, 200, { c: C.gold, st: C.ink, sw: 14, a: win(t, s_ + 0.6, s_ + 0.9) });
  }, { punch: s_ - at(L) + 0.2 });
  fx('error', s_ - 0.4, { gain: 0.35 }); fx('thud', s_ + 0.2, { gain: 0.5, f: 55 }); fx('stamp', s_, { gain: 0.4 }); }

kitExport({ timeOffset: 421.04 });
