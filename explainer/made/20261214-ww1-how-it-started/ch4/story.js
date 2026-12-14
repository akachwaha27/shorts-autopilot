// ===== WW1: How It Started (Zorbly) — Chapter 4: "Thirty-Seven Days" (July – August 1914) =====
// Built on kit.js (passed with build.js --pre). Our own script, drawings and jokes. Halftone Dossier look.
PH = __PH__;
DURATION = PH[PH.length - 1].e + 1.2;
CAST.fra = { outfit: C.blue, trim: C.white, hair: 'none', hat: 'beret', hatCol: '#2C3A50', stache: 'thin', name: 'FRANCE', tie: C.red };
CAST.rus = { outfit: C.green, trim: '#4a5e4c', hair: 'none', hat: 'ush', hatCol: '#5a5040', stache: 'big', stacheCol: '#4a3a2c', name: 'RUSSIA', buttons: true };
CAST.bri = { outfit: C.khaki, trim: C.white, hair: 'none', hat: 'bowler', hatCol: C.ink, stache: 'thin', name: 'BRITAIN', tie: C.navy };
CAST.aus = { outfit: C.must, trim: '#8a6d2a', hair: 'none', hat: 'cap', hatCol: '#6f5a2a', stache: 'up', stacheCol: '#4a3a2c', name: 'AUSTRIA-HUNGARY', buttons: true };
CAST.ger = { outfit: C.slate, trim: C.gold, hair: 'none', hat: 'pickel', hatCol: '#3a3d38', stache: 'up', name: 'GERMANY', buttons: true };
CAST.ser = { outfit: C.ox, trim: '#5a2a22', hair: 'none', hat: 'sajk', hatCol: '#4a2a22', stache: 'big', stacheCol: '#3a2a20', name: 'SERBIA', buttons: true };
CAST.c4_conrad = { outfit: '#8FA0AE', trim: C.gold, hair: 'none', hat: 'cap', hatCol: '#6f7f8c', stache: 'bushy', stacheCol: '#eeeae0', name: 'CONRAD', buttons: true };
CAST.c4_hoyos = { outfit: '#2f3136', trim: C.white, hair: 'side', hairCol: '#5a4e40', hat: 'top', hatCol: C.ink, collar: true, tie: C.ox, name: 'MESSENGER' };

chapterOpen('Chapter 4', ['Thirty-Seven Days'], 'July – August 1914');

// ---------- chapter props ----------
// a framed map hanging on a wall; drawMap rendered into the frame (no labels: we label by hand)
function c4_wallMap(ctx, x, y, w, h, cam, st, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); inkStyle(ctx, 12); ctx.fillStyle = 'rgba(36,31,28,0.3)'; rr(ctx, -w / 2 - 20 + 14, -h / 2 - 20 + 16, w + 40, h + 40, 10); ctx.fill(); ctx.fillStyle = '#7a5a3c'; rr(ctx, -w / 2 - 20, -h / 2 - 20, w + 40, h + 40, 10); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h); ctx.clip(); const k = Math.max(w / VW, h / VH); ctx.scale(k, k); ctx.translate(-VW / 2, -VH / 2); drawMap(ctx, cam, st || {}, t); ctx.restore();
  ctx.lineWidth = 6; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.restore();
  return (lon, lat) => { const [px, py] = proj(cam, lon, lat), k = Math.max(w / VW, h / VH); const lx = (px - VW / 2) * k, ly = (py - VH / 2) * k, r = o.rot || 0; return [x + lx * Math.cos(r) - ly * Math.sin(r), y + lx * Math.sin(r) + ly * Math.cos(r)]; };
}
// tear-off wall calendar
function c4_cal(ctx, x, y, s, month, day, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || Math.sin(NOW * 0.9 + x) * 0.015); ctx.scale(s, s); inkStyle(ctx, 8);
  ctx.fillStyle = 'rgba(36,31,28,0.3)'; rr(ctx, -170 + 12, -200 + 14, 340, 400, 12); ctx.fill();
  ctx.fillStyle = '#F4EAD0'; rr(ctx, -170, -200, 340, 400, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = o.col || C.red; rr(ctx, -170, -200, 340, 100, 12); ctx.fill(); ctx.stroke();
  let px = 54; const ww = tw(ctx, month, px); if (ww > 290) px *= 290 / ww; txt(ctx, month, 0, -148, px, { f: F.slab, c: C.white });
  let dp = 190; const dw = tw(ctx, String(day), dp); if (dw > 300) dp *= 300 / dw; txt(ctx, String(day), 0, 60, dp, { f: F.slab, c: C.ink });
  if (o.year) txt(ctx, o.year, 0, 165, 38, { f: F.mono, c: C.ink });
  for (const rx of [-90, 90]) { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(rx, -200, 12, 0, TAU); ctx.fill(); }
  // a page being torn off (flip 0..1)
  if (o.flip > 0 && o.flip < 1) { const u = eio(o.flip); ctx.save(); ctx.translate(0, -100); ctx.rotate(-u * 1.6); ctx.translate(u * 200, u * 300); ctx.globalAlpha = 1 - u; ctx.fillStyle = '#F4EAD0'; rr(ctx, -170, 0, 340, 300, 8); ctx.fill(); ctx.stroke(); txt(ctx, String(o.prev || ''), 0, 150, 150, { f: F.slab, c: C.ink }); ctx.restore(); }
  ctx.restore();
}
// steam train, side view, facing +x; s=1 ~ 1100 px long. o.wave: soldiers waving from windows (cols for caps)
function c4_train(ctx, x, y, s = 1, o = {}) {
  const t = NOW; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 8);
  const nc = o.cars == null ? 2 : o.cars;
  for (let c = 0; c < nc; c++) { const cx = -330 - c * 400; ctx.fillStyle = o.carCol || '#5E4B3A'; rr(ctx, cx - 180, -250, 360, 200, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#4a3a2c'; rr(ctx, cx - 190, -270, 380, 30, 8); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 3; i++) { const wx = cx - 120 + i * 120; ctx.fillStyle = '#BFD0D2'; rr(ctx, wx - 42, -220, 84, 80, 8); ctx.fill(); ctx.stroke();
      if (o.wave) { const bob = Math.sin(t * 6 + i + c * 2) * 4; ctx.save(); rr(ctx, wx - 42, -220, 84, 80, 8); ctx.clip(); ctx.fillStyle = C.skin; ctx.beginPath(); ctx.arc(wx, -170 + bob, 24, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = (o.capCols || [C.slate, C.blue, C.khaki])[(i + c) % 3]; ctx.beginPath(); ctx.ellipse(wx, -192 + bob, 26, 10, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
        ctx.save(); ctx.translate(wx + 30, -160); ctx.rotate(-0.4 + Math.sin(t * 9 + i * 2 + c) * 0.45); ctx.strokeStyle = C.ink; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -70); ctx.stroke(); ctx.strokeStyle = C.skin; ctx.lineWidth = 10; ctx.stroke(); ctx.restore(); } }
    for (const wx of [cx - 110, cx + 110]) { ctx.fillStyle = '#2c2c2c'; ctx.beginPath(); ctx.arc(wx, -40, 40, 0, TAU); ctx.fill(); ctx.stroke(); ctx.save(); ctx.translate(wx, -40); ctx.rotate(o.moving ? t * 6 : 0); ctx.strokeStyle = C.grey; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(30, 0); ctx.moveTo(0, -30); ctx.lineTo(0, 30); ctx.stroke(); ctx.restore(); }
    ctx.strokeStyle = C.ink; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(cx + 180, -90); ctx.lineTo(cx + 220, -90); ctx.stroke(); ctx.lineWidth = 8; }
  // locomotive
  ctx.fillStyle = o.locoCol || '#3a3d38'; rr(ctx, -130, -290, 170, 240, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#BFD0D2'; rr(ctx, -100, -260, 100, 80, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = o.locoCol || '#3a3d38'; rr(ctx, 40, -220, 300, 150, 60); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5a5d55'; rr(ctx, 250, -310, 50, 100, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.gold; ctx.fillRect(60, -160, 270, 14); ctx.strokeRect(60, -160, 270, 14);
  ctx.fillStyle = '#2c2c2c'; ctx.beginPath(); ctx.moveTo(340, -70); ctx.lineTo(400, -30); ctx.lineTo(340, -30); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (const wx of [-60, 110, 260]) { ctx.fillStyle = '#2c2c2c'; ctx.beginPath(); ctx.arc(wx, -40, wx === 110 ? 52 : 40, 0, TAU); ctx.fill(); ctx.stroke(); ctx.save(); ctx.translate(wx, -40); ctx.rotate(o.moving ? t * 6 : 0); ctx.strokeStyle = C.grey; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(30, 0); ctx.moveTo(0, -30); ctx.lineTo(0, 30); ctx.stroke(); ctx.restore(); }
  { const rod = Math.sin(o.moving ? t * 6 : 0) * 20; ctx.strokeStyle = C.grey; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-60 + rod, -40); ctx.lineTo(260 + rod, -40); ctx.stroke(); }
  if (o.smoke !== false) for (let i = 0; i < 7; i++) { const ph = (t * (o.moving ? 0.7 : 0.35) + i / 7) % 1; ctx.fillStyle = `rgba(90,88,82,${0.5 * (1 - ph)})`; ctx.beginPath(); ctx.arc(275 - ph * 420, -330 - ph * 170, 26 + ph * 60, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// railway track line across the screen
function c4_rails(ctx, y, t, speed = 0) { ctx.save(); ctx.fillStyle = '#8a7f6c'; ctx.fillRect(0, y, VW, VH - y); ctx.fillStyle = '#6b5a45'; for (let x = -((t * speed) % 90) - 90; x < VW + 90; x += 90) { ctx.fillRect(x, y + 6, 50, 22); } ctx.fillStyle = C.ink; ctx.fillRect(0, y, VW, 8); ctx.restore(); }
// a scrawled signature
function c4_sig(ctx, x, y, s, p, col = C.navy) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); const n = Math.floor(60 * clamp(p)); for (let i = 0; i <= n; i++) { const u = i / 60, px = -160 + u * 320, py = Math.sin(u * 22) * 26 * (1 - u * 0.5) + Math.sin(u * 5) * 12; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); }
// cork evidence board background
function c4_cork(ctx) { ctx.fillStyle = '#B48E5E'; ctx.fillRect(0, 0, VW, VH); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat('#6b4a2f', 14, 0.35, 0.4); ctx.globalAlpha = 0.5; ctx.fillRect(0, 0, VW, VH); ctx.restore(); vign(ctx, 0.35); }
function c4_pin(ctx, x, y) { ctx.fillStyle = C.red; inkStyle(ctx, 4); ctx.beginPath(); ctx.arc(x, y, 14, 0, TAU); ctx.fill(); ctx.stroke(); }
function c4_string(ctx, x0, y0, x1, y1, p) { if (p <= 0) return; const u = eout(clamp(p)); ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x0, y0); const mx = lerp(x0, x1, 0.5), my = Math.max(y0, y1) + 50; const q = (a) => [(1 - a) * (1 - a) * x0 + 2 * (1 - a) * a * mx + a * a * x1, (1 - a) * (1 - a) * y0 + 2 * (1 - a) * a * my + a * a * y1]; for (let i = 1; i <= 24; i++) { const [px, py] = q(u * i / 24); ctx.lineTo(px, py); } ctx.stroke(); ctx.restore(); }
// the domino chain: one fall time per domino (filled in below once the times are known)
const C4DOM = [['SERBIA', C.ox], ['AUSTRIA', C.must], ['RUSSIA', C.green], ['GERMANY', C.slate], ['FRANCE', C.blue], ['BELGIUM', '#B8956A'], ['BRITAIN', C.khaki]];
const C4FALL = [];
function c4_doms(ctx, x0, y, s, gap, t) { C4DOM.forEach(([n, c], i) => { const f = C4FALL[i], last = i === C4DOM.length - 1; let ang = 0; if (f != null && t > f) { const u = clamp((t - f) / 0.35); ang = (last ? 1.45 : 0.72) * (u * u) - (u >= 1 ? Math.sin(clamp((t - f - 0.35) / 0.3) * Math.PI) * 0.05 : 0); } else ang = Math.sin(t * 1.3 + i) * 0.012; domino(ctx, x0 + i * gap, y, s, n, c, ang); }); }
function c4_domStrip(ctx, t) { ctx.save(); ctx.translate(VW - 780, 950); ctx.fillStyle = 'rgba(244,234,208,0.92)'; inkStyle(ctx, 6); rr(ctx, 0, -80, 720, 160, 10); ctx.fill(); ctx.stroke(); ctx.restore(); c4_doms(ctx, VW - 720, 1012, 0.4, 100, t); }
// shared: the five reasons cards
const C4WHO = [['aus', 'AUSTRIA', ['PUNISHING', 'TERROR']], ['rus', 'RUSSIA', ['PROTECTING A', 'SLAVIC BROTHER']], ['ger', 'GERMANY', ['STANDING BY', 'ITS ALLY']], ['fra', 'FRANCE', ['WE WERE', 'ATTACKED']], ['bri', 'BRITAIN', ['DEFENDING', 'LITTLE BELGIUM']]];

// ===== Vienna =====
{ const L = 'In Vienna, the leaders', a = at(L, 'vienna'), b = at(L, 'answer'), c = at(L, 'funerals');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9A985', '#6f5a44', { fy: 900, stripes: true });
    const P = c4_wallMap(ctx, 1320, 400, 820, 480, { lon: 18.5, lat: 46, z: 62 }, { col: { ser: t > b ? C.ox : hexmix(C.ox, C.land, 0.5) } }, t);
    { const [x, y] = P(21, 44.2); txt(ctx, 'SERBIA', x, y, 40, { f: F.slab, c: C.paper, st: C.ink, sw: 8 }); txt(ctx, 'SERBIA', x, y, 40, { f: F.slab, c: C.paper }); const [vx, vy] = P(16.37, 48.21); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(vx, vy, 10, 0, TAU); ctx.fill(); txt(ctx, 'Vienna', vx + 14, vy - 24, 34, { f: F.hand, al: 'left', c: C.ink }); }
    if (t > c - 0.2) { portrait(ctx, 'ff', 210, 380, 0.7, t, { p: { mouth: 'flat' } }); ctx.save(); ctx.translate(210, 380); ctx.fillStyle = C.ink; ctx.rotate(-0.7); ctx.globalAlpha = win(t, c - 0.2, c + 0.2); ctx.fillRect(-190, -20, 380, 40); ctx.restore(); }
    PW(ctx, 'fj', 540, 1040, 1.55, { dir: 1, mouth: 'frown', brows: 'angry' }, t);
    PW(ctx, 'ber', 860, 1040, 1.55, { dir: 1, mouth: t > b ? 'grit' : 'flat', brows: 'angry', armR: t > b - 0.2 ? 'point' : 'down' }, t + 1);
    chip(ctx, 'VIENNA · JULY 1914', win(t, a, a + 0.3), { col: C.navy, x: 60, y: 980 });
  });
  fx('paper', a, { gain: 0.3 }); fx('tock', c, { gain: 0.3 }); }

{ const L = 'Serbia did this.', a = at(L, 'serbia'), b = at(L, 'punished');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9A985', '#6f5a44', { fy: 960, stripes: true });
    const P = c4_wallMap(ctx, 820, 420, 1180, 620, { lon: 19.6, lat: 45.2, z: 92 }, { col: { ser: C.ox } }, t, { rot: -0.01 });
    { const [x, y] = P(20.9, 44.0); ctx.save(); ctx.globalAlpha = 0.35 + 0.2 * Math.sin(t * 6); dotsRadial(ctx, x, y, 200, C.red, 18, 0.55); ctx.restore(); txt(ctx, 'SERBIA', x, y, 60, { f: F.slab, c: C.paper, st: C.ink, sw: 10 }); txt(ctx, 'SERBIA', x, y, 60, { f: F.slab, c: C.paper }); }
    PW(ctx, 'ber', 1620, 1180, 2.0, { dir: -1, mouth: 'shout', brows: 'angry', armR: 'point' }, t);
    bubble(ctx, 'Serbia did this.', 1560, 170, 1620, 330, pop(t, a - 0.1), { px: 52 });
    stamp(ctx, 'SERBIA MUST BE PUNISHED', 820, 860, pop(t, b - 0.05), { px: 72, col: C.red, rot: -0.05 });
  }, { punch: 2.7 });
  fx('stamp', b, { gain: 0.55 }); }

// ===== evidence board =====
{ const L = 'Their guns and bombs', a = at(L, 'guns'), b = at(L, 'bombs'), c = at(L, 'belgrade'), d = at(L, 'black');
  sc(L, (ctx, t, lt) => {
    c4_cork(ctx);
    exhibit(ctx, 330, 300, 400, 330, 1, pop(t, a - 0.15), (c2, w, h) => { c2.fillStyle = '#E9E0C6'; c2.fillRect(-w / 2, -h / 2, w, h); c2.save(); c2.translate(-10, -30); inkStyle(c2, 6); c2.fillStyle = '#4a4d45'; rr(c2, -110, -40, 220, 44, 8); c2.fill(); c2.stroke(); c2.beginPath(); c2.moveTo(-90, 0); c2.lineTo(-40, 0); c2.lineTo(-60, 90); c2.lineTo(-110, 90); c2.closePath(); c2.fill(); c2.stroke(); c2.restore(); }, { label: 'PISTOLS', rot: -0.04 });
    exhibit(ctx, 330, 760, 400, 330, 2, pop(t, b - 0.15), (c2, w, h) => { c2.fillStyle = '#E9E0C6'; c2.fillRect(-w / 2, -h / 2, w, h); bomb(c2, -60, -10, 50, t, false); bomb(c2, 70, 0, 44, t, false); }, { label: 'BOMBS', rot: 0.03 });
    exhibit(ctx, 1000, 520, 440, 400, 3, pop(t, c - 0.15), (c2, w, h) => { c2.fillStyle = '#C4CBC0'; c2.fillRect(-w / 2, -h / 2, w, h); c2.fillStyle = C.ox; inkStyle(c2, 6); c2.beginPath(); c2.moveTo(-120, -110); c2.lineTo(60, -130); c2.lineTo(130, -20); c2.lineTo(90, 90); c2.lineTo(-60, 70); c2.lineTo(-140, -10); c2.closePath(); c2.fill(); c2.stroke(); c2.fillStyle = C.ink; c2.beginPath(); c2.arc(-20, -70, 16, 0, TAU); c2.fill(); }, { label: 'BELGRADE', rot: -0.02 });
    exhibit(ctx, 1580, 520, 440, 400, 4, pop(t, d - 0.15), (c2, w, h) => { c2.fillStyle = '#2b2622'; c2.fillRect(-w / 2, -h / 2, w, h); c2.fillStyle = '#0f0d0c'; c2.strokeStyle = '#5a524a'; c2.lineWidth = 4; c2.beginPath(); c2.ellipse(0, 20, 70, 80, 0, 0, TAU); c2.fill(); c2.stroke(); for (let i = 0; i < 4; i++) { c2.save(); c2.translate(-48 + i * 32, -50); c2.rotate((i - 1.5) * 0.12); rr(c2, -14, -100, 28, 110, 14); c2.fill(); c2.stroke(); c2.restore(); } c2.save(); c2.translate(-75, 20); c2.rotate(-0.8); rr(c2, -14, -80, 28, 90, 14); c2.fill(); c2.stroke(); c2.restore(); }, { label: 'THE BLACK HAND', rot: 0.03, col: '#E9E0C6' });
    if (t > c - 0.1) { c4_string(ctx, 480, 300, 820, 420, win(t, c - 0.1, c + 0.4)); c4_string(ctx, 480, 760, 820, 600, win(t, c, c + 0.5)); }
    if (t > d - 0.1) c4_string(ctx, 1180, 480, 1400, 480, win(t, d - 0.1, d + 0.4));
    for (const [x, y] of [[330, 160], [330, 620], [1000, 340], [1580, 340]]) c4_pin(ctx, x, y);
  });
  for (const w of [a, b, c, d]) fx('slap', w - 0.1, { gain: 0.35 }); fx('stroke', c + 0.1, { gain: 0.3 }); }

{ const L = 'How much the Serbian government knew', a = at(L, 'serbian'), b = at(L, 'knew'), c = at(L, 'argued'), d = at(L, 'historians');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.navy);
    exhibit(ctx, 960, 560, 420, 560, '?', 1, (c2, w, h) => { c2.fillStyle = '#D6C9A6'; c2.fillRect(-w / 2, -h / 2, w, h); txt(c2, '?', 0, -10 + Math.sin(t * 3) * 8, 320, { f: F.slab, c: C.ox }); }, { label: 'SERBIAN GOV\'T', rot: -0.02, lpx: 40 });
    exhibit(ctx, 380, 600, 440, 380, 'A', pop(t, b - 0.1), (c2, w, h) => { c2.fillStyle = '#E9E0C6'; c2.fillRect(-w / 2, -h / 2, w, h); PW(c2, 'civm', 0, 110, 0.6, { armR: 'point', brows: 'up', hat: 'homburg', talk: true }, t); }, { label: 'KNEW A LOT?', rot: -0.05, lpx: 40 });
    exhibit(ctx, 1540, 600, 440, 380, 'B', pop(t, c - 0.1), (c2, w, h) => { c2.fillStyle = '#E9E0C6'; c2.fillRect(-w / 2, -h / 2, w, h); PW(c2, 'civm', 0, 110, 0.6, { armL: 'shrug', armR: 'shrug', brows: 'worry', hat: 'bowler', talk: true, outfit: '#5a6a6e' }, t + 1); }, { label: 'KNEW LITTLE?', rot: 0.05, lpx: 40 });
    if (t > c) { ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 8; ctx.setLineDash([18, 12]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.moveTo(620, 480); ctx.lineTo(740, 480); ctx.moveTo(1180, 480); ctx.lineTo(1300, 480); ctx.stroke(); ctx.restore(); }
    big(ctx, 'HISTORIANS STILL ARGUE', VW / 2, 160, 100, pop(t, d - 0.6), { c: C.paper });
  });
  fx('slap', b - 0.1, { gain: 0.35 }); fx('slap', c - 0.1, { gain: 0.35 }); fx('ding', d - 0.6, { gain: 0.3 }); }

{ const L = 'For Vienna, it didn', a = at(L, 'matter');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9A985', '#6f5a44', { fy: 900, stripes: true });
    // the question-mark exhibit gets flicked away
    const u = eio(win(t, a - 0.3, a + 0.4)); exhibit(ctx, 960 + u * 1300, 420 - u * 300, 300, 400, '?', 1, (c2, w, h) => { c2.fillStyle = '#D6C9A6'; c2.fillRect(-w / 2, -h / 2, w, h); txt(c2, '?', 0, -20, 220, { f: F.slab, c: C.ox }); }, { rot: u * 1.5 });
    PW(ctx, 'fj', 560, 1050, 1.7, { dir: 1, mouth: 'flat', brows: 'angry', armL: 'shrug', armR: 'shrug' }, t);
    PW(ctx, 'ber', 1360, 1050, 1.7, { dir: -1, mouth: 'smirk', armL: 'shrug', armR: 'shrug' }, t + 1);
    bubble(ctx, 'Doesn\'t matter.', 1360, 210, 1360, 360, pop(t, a - 0.2), { px: 52 });
  });
  fx('whoosh', a - 0.2, { gain: 0.35 }); }

{ const L = 'Here was the excuse', a = at(L, 'excuse'), b = at(L, 'crush');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'vienna', 'balkans', () => ({ col: { ser: C.ox, ah: C.must }, labels: ['ah', 'ser'], cities: ['vienna', 'belgrade'] }), (cam) => {
      mapArrow(ctx, cam, [CITY.vienna, [18.5, 46.5], [20.5, 44.6]], win(t, b - 0.2, b + 0.6), C.must, 40);
      if (t > b + 0.3) { const [x, y] = proj(cam, 20.6, 44.0); ctx.save(); ctx.globalAlpha = 0.4 * (1 - win(t, b + 0.3, b + 1.5)); dotsRadial(ctx, x, y, 150 + 300 * win(t, b + 0.3, b + 1.5), C.red, 20, 0.6); ctx.restore(); }
    });
    big(ctx, 'THE EXCUSE', VW / 2, 170, 130, pop(t, a - 0.1), { c: C.paper });
  }, { punch: 1.6 });
  fx('impact', b + 0.3, { gain: 0.45 }); fx('pop', a, { gain: 0.3 }); }

{ const L = 'There was just one catch.', a = at(L, 'catch'), b = at(L, 'attacked'), c = at(L, 'russia'), d = at(L, 'defend');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'balkans', { lon: 24, lat: 48, z: 40 }, () => ({ col: { ser: C.ox, ah: C.must, rus: C.green }, labels: ['ah', 'ser', 'rus'] }), (cam) => {
      mapArrow(ctx, cam, [[17, 47.6], [19.5, 46.5], [20.6, 44.6]], win(t, b - 0.2, b + 0.5), C.must, 34);
      mapArrow(ctx, cam, [[30, 50], [26, 47.5], [21.5, 44.6]], win(t, c - 0.1, d + 0.4), C.green, 40);
      if (t > d) { const [x, y] = proj(cam, 21, 43.8); ctx.save(); ctx.strokeStyle = C.green; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(x, y, 90 + Math.sin(t * 5) * 6, 0, TAU * eout(win(t, d, d + 0.5))); ctx.stroke(); ctx.restore(); }
    });
    big(ctx, 'ONE CATCH', VW / 2, 160, 120, pop(t, a - 0.1), { c: C.paper });
  });
  fx('pop', a, { gain: 0.35 }); fx('whoosh', b, { gain: 0.3 }); fx('whoosh', c, { gain: 0.35 }); }

{ const L = 'And Austria couldn', a = at(L, 'russia'), b = at(L, 'alone');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.green);
    const g = eout(win(t, a - 0.2, a + 0.4));
    PW(ctx, 'rus', 1300, 1120, 2.0 + g * 0.6, { dir: -1, mouth: 'grit', brows: 'angry', armL: 'hip', armR: 'hip' }, t);
    PW(ctx, 'aus', 520, 1060, 1.35, { dir: 1, mouth: 'wavy', brows: 'worry', eyes: 'wide', sweat: t > a, armL: 'low', armR: 'low' }, t);
    tag(ctx, 'AUSTRIA-HUNGARY', 520, 1010);
    stamp(ctx, 'NOT ALONE', 520, 260, pop(t, b - 0.05), { px: 80, col: C.red, rot: -0.08 });
  });
  fx('thud', a, { gain: 0.45, f: 50 }); fx('stamp', b, { gain: 0.45 }); }

// ===== the blank cheque =====
{ const L = 'So on July the fifth', a = at(L, 'fifth'), b = at(L, 'messenger'), c = at(L, 'berlin'), d = at(L, 'kaiser');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'vienna', { lon: 14.8, lat: 50.1, z: 60 }, () => ({ col: { ah: C.must, ger14: C.slate }, labels: ['ah', 'ger14'], cities: ['vienna', 'berlin'], lines: [{ pts: [CITY.vienna, [16, 49.6], [14.6, 51], CITY.berlin], col: C.ink, w: 7, dash: [16, 12], p: win(t, b, c + 0.4) }] }), (cam) => {
      const u = eio(win(t, b, c + 0.4)), P0 = proj(cam, ...CITY.vienna), P1 = proj(cam, ...CITY.berlin), x = lerp(P0[0], P1[0], u), y = lerp(P0[1], P1[1], u);
      if (t > b - 0.1) { ctx.save(); ctx.translate(x, y - 40); ctx.scale(0.2, 0.2); c4_train(ctx, 0, 0, 1, { cars: 1, moving: true }); ctx.restore(); envelope(ctx, x + 60, y - 120, 0.35, Math.sin(t * 4) * 0.2); }
      if (t > d - 0.1) { big(ctx, '?', P1[0] + 130, P1[1] + 20, 180, pop(t, d - 0.1), { c: C.gold }); }
    });
    chip(ctx, '5 JULY 1914', win(t, a, a + 0.3), { col: C.navy });
  });
  fx('whoosh', b, { gain: 0.3 }); fx('pop', d, { gain: 0.3 }); }

{ const L = 'If Russia gets involved', a = at(L, 'russia'), b = at(L, 'back');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#C9B994', '#6f5a44', { fy: 900, panel: '#8a7656' });
    PW(ctx, 'c4_hoyos', 560, 1050, 1.7, { dir: 1, talk: true, brows: 'worry', armR: 'fwd' }, t);
    PW(ctx, 'wil', 1360, 1050, 1.8, { dir: -1, mouth: 'flat', brows: 'up', armL: 'hip', armR: 'hip' }, t + 1);
    tag(ctx, 'FROM VIENNA', 560, 1000); tag(ctx, 'KAISER WILHELM II', 1360, 1000);
    bubble(ctx, 'If Russia gets involved...', 520, 140, 560, 300, pop(t, a - 0.2), { px: 46 });
    if (t > b - 0.3) bubble(ctx, '...got our back?', 960, 300, 700, 360, pop(t, b - 0.3), { px: 54, f: F.slab });
  });
  fx('pop', a - 0.2, { gain: 0.3 }); fx('pop', b - 0.3, { gain: 0.35 }); }

{ const L = 'And Germany said yes.', a = at(L, 'yes'), b = at(L, 'whatever'), c = at(L, 'stand');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#C9B994', '#6f5a44', { fy: 900, panel: '#8a7656' });
    PW(ctx, 'c4_hoyos', 460, 1050, 1.7, { dir: 1, mouth: t > a ? 'grin' : 'flat', brows: 'up', armL: t > a ? 'cheer' : 'down' }, t);
    PW(ctx, 'wil', 1480, 1050, 1.8, { dir: -1, mouth: 'grin', brows: 'up', armL: t > a ? 'up' : 'hip', armR: 'fwd' }, t + 1);
    bubble(ctx, 'YES!', 1420, 190, 1460, 330, pop(t, a - 0.1), { px: 96, f: F.slab });
    if (t > b - 0.2) bubble(ctx, 'Whatever you decide,', 960, 430, 1290, 470, pop(t, b - 0.2), { px: 44 });
    if (t > c - 0.2) bubble(ctx, 'we\'ll stand by you!', 960, 580, 1290, 520, pop(t, c - 0.3), { px: 44 });
  }, { punch: 0.6 });
  fx('ding', a, { gain: 0.4 }); fx('pop', b - 0.2, { gain: 0.3 }); fx('pop', c - 0.3, { gain: 0.3 }); }

{ const L = 'Historians call it the blank cheque.', a = at(L, 'blank'), b = at(L, 'cheque');
  sc(L, (ctx, t, lt) => {
    wood(ctx);
    ctx.save(); ctx.translate(960, 520); ctx.rotate(-0.03 + Math.sin(t * 0.8) * 0.006); inkStyle(ctx, 9);
    ctx.fillStyle = 'rgba(36,31,28,0.35)'; rr(ctx, -720 + 16, -300 + 18, 1440, 600, 12); ctx.fill();
    ctx.fillStyle = '#E8DDB8'; rr(ctx, -720, -300, 1440, 600, 12); ctx.fill(); ctx.stroke(); ctx.lineWidth = 4; rr(ctx, -690, -270, 1380, 540, 8); ctx.stroke();
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.green, 16, 0.2, 0.79); ctx.globalAlpha = 0.5; ctx.fillRect(-690, -270, 1380, 540); ctx.restore();
    txt(ctx, 'CHEQUE', -470, -200, 60, { f: F.slab, c: C.ink, ls: 10 }); txt(ctx, 'BERLIN, 5 JULY 1914', 400, -200, 36, { f: F.mono, c: C.ink });
    txt(ctx, 'PAY TO:', -560, -80, 40, { f: F.mono, c: C.ink, al: 'left' }); txt(ctx, 'AUSTRIA-HUNGARY', -330, -80, 54, { f: F.hand, c: C.navy, al: 'left' }); ctx.fillStyle = C.ink; ctx.fillRect(-340, -50, 780, 4);
    txt(ctx, 'AMOUNT:', -560, 50, 40, { f: F.mono, c: C.ink, al: 'left' }); ctx.fillStyle = '#F4EAD0'; rr(ctx, -330, 0, 520, 100, 8); ctx.fill(); ctx.stroke();
    if (t > a - 0.1) { ctx.strokeStyle = C.red; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(-70, 50, 330, 90, 0, 0, TAU * eout(win(t, a - 0.1, a + 0.4))); ctx.stroke(); txt(ctx, 'empty!', 330, 50, 60, { f: F.hand, c: C.red, a: win(t, a, a + 0.3) }); }
    c4_sig(ctx, 360, 190, 0.9, win(lt, 0.1, 1.4)); ctx.fillStyle = C.ink; ctx.fillRect(160, 225, 420, 4); txt(ctx, 'WILHELM II', 370, 250, 28, { f: F.mono, c: C.ink });
    ctx.restore();
    big(ctx, 'THE BLANK CHEQUE', VW / 2, 940, 110, pop(t, b - 0.2), { c: C.gold });
  }, { punch: 2.0 });
  fx('stroke', at(L) + 0.1, { gain: 0.3 }); fx('stamp', b - 0.2, { gain: 0.4 }); }

// ===== holidays =====
{ const L = 'Then, believe it or not', a = at(L, 'holiday');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9A985', '#6f5a44', { fy: 900, stripes: true });
    // office door with a hanging sign that flips
    inkStyle(ctx, 9); ctx.fillStyle = '#7a5a3c'; rr(ctx, 700, 180, 520, 720, 8); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#BFD0D2'; rr(ctx, 780, 250, 360, 200, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(1150, 580, 18, 0, TAU); ctx.fill(); ctx.stroke();
    const f = win(t, a - 0.3, a); ctx.save(); ctx.translate(960, 470); ctx.rotate(Math.sin(t * 3) * 0.06); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(0, -60); ctx.lineTo(120, 0); ctx.stroke(); ctx.scale(Math.abs(Math.cos(f * Math.PI)), 1); ctx.fillStyle = f > 0.5 ? C.red : C.paper; inkStyle(ctx, 6); rr(ctx, -240, 0, 480, 140, 10); ctx.fill(); ctx.stroke(); if (f > 0.5) { txt(ctx, 'GONE ON', 0, 44, 48, { f: F.slab, c: C.white }); txt(ctx, 'HOLIDAY', 0, 100, 48, { f: F.slab, c: C.white }); } else txt(ctx, 'OPEN', 0, 72, 70, { f: F.slab, c: C.ink }); ctx.restore();
    // suitcases
    for (const [x, c] of [[420, C.ox], [520, '#5E6A4E'], [1440, C.navy]]) { ctx.fillStyle = c; inkStyle(ctx, 7); rr(ctx, x - 70, 780, 140, 120, 10); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 30, 780); ctx.lineTo(x - 30, 750); ctx.lineTo(x + 30, 750); ctx.lineTo(x + 30, 780); ctx.stroke(); }
    c4_cal(ctx, 1560, 360, 0.6, 'JULY', 1914);
  });
  fx('swish', a - 0.15, { gain: 0.3 }); fx('ding', a, { gain: 0.35 }); }

{ const L = 'The Kaiser sailed off', a = at(L, 'yacht'), b = at(L, 'norway');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#AFC0C6', bot: '#E2D8C0', cy: 120 }); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.navy, 24, 0.16, 0.79); ctx.globalAlpha = 0.5; ctx.fillRect(0, 0, VW, 640); ctx.restore();
    // fjord hills
    ctx.fillStyle = '#8D9A86'; inkStyle(ctx, 6); ctx.beginPath(); ctx.moveTo(1100, 640); ctx.lineTo(1300, 380); ctx.lineTo(1480, 470); ctx.lineTo(1650, 320); ctx.lineTo(VW + 20, 420); ctx.lineTo(VW + 20, 640); ctx.closePath(); ctx.fill(); ctx.stroke();
    sea(ctx, 640, t);
    const bx = lerp(380, 820, eio(win(lt, 0, 3)));
    PW(ctx, 'wil', bx - 40, 780, 0.95, { dir: 1, mouth: 'grin', armR: 'wave', waveR: true, noShadow: true }, t);
    boat(ctx, bx, 820, 3.0, { kind: 'sail', col: C.white, stripe: C.navy });
    // deck chair
    ctx.save(); ctx.translate(bx + 150, 760 + Math.sin(t * 2.4 + bx * 0.02) * 18); inkStyle(ctx, 6); ctx.fillStyle = C.ox; ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(30, -90); ctx.lineTo(60, -70); ctx.lineTo(-10, 10); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    // signpost
    ctx.save(); ctx.translate(1600, 300); ctx.rotate(0.04); inkStyle(ctx, 8); ctx.fillStyle = '#7a5a3c'; ctx.fillRect(-12, 0, 24, 320); ctx.strokeRect(-12, 0, 24, 320); ctx.fillStyle = C.paper; ctx.beginPath(); ctx.moveTo(-180, -60); ctx.lineTo(150, -60); ctx.lineTo(200, 0); ctx.lineTo(150, 60); ctx.lineTo(-180, 60); ctx.closePath(); ctx.fill(); ctx.stroke(); txt(ctx, 'NORWAY', -10, 2, 56, { f: F.slab, c: C.ink }); ctx.restore();
    for (let i = 0; i < 3; i++) { const x = ((t * 80 + i * 500) % 2200) - 140, y = 220 + i * 60 + Math.sin(t * 2 + i) * 20, w = Math.sin(t * 10 + i) * 18; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - 30, y - w); ctx.quadraticCurveTo(x - 12, y - 10, x, y); ctx.quadraticCurveTo(x + 12, y - 10, x + 30, y - w); ctx.stroke(); }
    if (t > a - 0.1) tag(ctx, 'THE KAISER\'S YACHT', bx, 980);
    chip(ctx, 'JULY 1914', win(lt, 0, 0.3), { col: C.navy });
    if (t > b - 0.1) stamp(ctx, 'ON HOLIDAY', 1300, 820, pop(t, b), { px: 70, col: C.red, rot: -0.08 });
  });
  fx('whoosh', at(L) + 0.2, { gain: 0.25 }); fx('stamp', b, { gain: 0.4 }); }

{ const L = 'Austria\'s top general', a = at(L, 'general'), b = at(L, 'leave');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.must);
    const x = lerp(800, 1250, eio(win(t, b - 0.2, b + 1.6)));
    PW(ctx, 'c4_conrad', x, 1050, 1.8, { dir: 1, walk: t > b - 0.2, mouth: 'smile', armL: 'down', armR: 'hip' }, t);
    ctx.save(); ctx.translate(x - 230, 870); inkStyle(ctx, 7); ctx.fillStyle = C.ox; rr(ctx, -80, -40, 160, 130, 10); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-30, -40); ctx.lineTo(-30, -70); ctx.lineTo(30, -70); ctx.lineTo(30, -40); ctx.stroke(); ctx.restore();
    nameplate(ctx, 'CONRAD · ARMY CHIEF', 520, 200, 42);
    stamp(ctx, 'ON LEAVE', 520, 420, pop(t, b - 0.05), { px: 96, col: C.red, rot: -0.1 });
  });
  fx('stamp', b, { gain: 0.45 }); }

{ const L = 'Austria\'s top general', a = at(L, 'half'), b = at(L, 'harvest'), c0 = at(L, 'and');
  sc([L, 'and'], (ctx, t, lt) => {
    sky(ctx, t, { top: '#C9D0C4', bot: '#EADBB0', cy: 110 });
    ctx.fillStyle = '#D9B45A'; ctx.fillRect(0, 560, VW, VH); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat('#8a6a2a', 16, 0.3, 0.6); ctx.globalAlpha = 0.6; ctx.fillRect(0, 560, VW, VH); ctx.restore();
    ctx.strokeStyle = '#8a6a2a'; ctx.lineWidth = 4; for (let i = 0; i < 90; i++) { const x = (i * 53) % VW, y = 580 + (i * 37) % 120, sw = Math.sin(t * 2 + i) * 8; ctx.beginPath(); ctx.moveTo(x, y + 60); ctx.quadraticCurveTo(x + sw, y + 20, x + sw * 1.5, y); ctx.stroke(); }
    for (let i = 0; i < 4; i++) { const x = 330 + i * 420, sw = Math.sin(t * 3 + i) * 0.5; const P = PW(ctx, 'asol', x, 1000, 1.25, { dir: i % 2 ? -1 : 1, mouth: 'smile', armR: 'fwd', armL: 'fwd' }, t + i);
      ctx.save(); ctx.translate(x + (i % 2 ? -120 : 120), 880); ctx.rotate((i % 2 ? -1 : 1) * (0.35 + sw * 0.3)); ctx.scale(i % 2 ? -1 : 1, 1); inkStyle(ctx, 8); ctx.strokeStyle = '#6b4a2f'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, -120); ctx.lineTo(0, 160); ctx.stroke(); ctx.fillStyle = '#9aa0a0'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, -120); ctx.quadraticCurveTo(120, -150, 180, -60); ctx.quadraticCurveTo(110, -110, 0, -100); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    big(ctx, 'HALF THE SOLDIERS', VW / 2, 170, 100, pop(t, a - 0.1), { c: C.paper });
    if (t > b - 0.1) stamp(ctx, 'HARVEST LEAVE', VW / 2, 330, pop(t, b - 0.1), { px: 70, col: C.red, rot: 0.05 });
  });
  fx('swish', b - 0.1, { gain: 0.3 }); fx('stamp', b, { gain: 0.4 }); }

{ const L = 'Behind the curtains', a = at(L, 'letter'), b = at(L, 'never');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#3E3A36', '#4a3a2c', { fy: 900 });
    const lp = eio(win(t, a - 0.2, a + 1.2));
    doc14(ctx, 1160, 500, ['TO SERBIA'], 1, { s: 0.75 + lp * 0.35, rot: 0.04 });
    PW(ctx, 'ber', 660, 1060, 1.7, { dir: 1, mouth: 'smirk', brows: 'angry', armR: 'fwd' }, t);
    desk(ctx, 860, 900, 900, 160);
    // quill scribbling
    ctx.save(); ctx.translate(1000 + Math.sin(t * 14) * 30, 740 + Math.cos(t * 11) * 8); ctx.rotate(-0.6); inkStyle(ctx, 5); ctx.fillStyle = C.white; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(30, -120, 10, -200); ctx.quadraticCurveTo(-20, -110, 0, 0); ctx.fill(); ctx.stroke(); ctx.restore();
    // curtains opening
    const o = eout(win(lt, 0, 1.0)); ctx.fillStyle = C.ox; inkStyle(ctx, 8); for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd < 0 ? 0 : VW, 0); ctx.scale(sd, 1); const w = lerp(960, 260, o); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w, 0); for (let i = 0; i <= 8; i++) ctx.lineTo(w - 40 + Math.sin(i * 1.7 + t) * 20 + i * 10, i * 135); ctx.lineTo(0, VH); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    if (t > b - 0.1) stamp(ctx, 'UNACCEPTABLE', 1500, 830, pop(t, b - 0.05), { px: 54, col: C.red, rot: -0.07 });
  });
  fx('swish', at(L) + 0.1, { gain: 0.3 }); fx('stroke', a, { gain: 0.3 }); fx('stamp', b, { gain: 0.4 }); }

// ===== the ultimatum =====
{ const L = 'On July the twenty-third', a = at(L, 'twentythird'), b = at(L, 'delivered');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 18.5, lat: 46.5, z: 80 }, 'balkans', () => ({ col: { ser: C.ox, ah: C.must }, labels: ['ah', 'ser'], cities: ['vienna', 'belgrade'] }), (cam) => {
      const u = eio(win(lt, 0.2, b - at(L) + 0.1)), P0 = proj(cam, ...CITY.vienna), P1 = proj(cam, ...CITY.belgrade), x = lerp(P0[0], P1[0], u), y = lerp(P0[1], P1[1], u) - Math.sin(u * Math.PI) * 160;
      envelope(ctx, x, y - 30, 0.6, Math.sin(t * 5) * 0.15 + u * 0.3);
      if (t > b - 0.1) stamp(ctx, 'DELIVERED', P1[0] + 40, P1[1] + 140, pop(t, b), { px: 60, col: C.red });
    });
    chip(ctx, '23 JULY 1914', win(t, a, a + 0.3), { col: C.navy });
  });
  fx('whoosh', at(L) + 0.3, { gain: 0.3 }); fx('stamp', b, { gain: 0.4 }); }

{ const L = 'An ultimatum.', a = at(L, 'ultimatum'), b = at(L, 'ten'), c = at(L, 'fortyeight');
  sc(L, (ctx, t, lt) => {
    wood(ctx);
    doc14(ctx, 480, 540, ['ULTIMATUM'], pop(t, a - 0.15), { s: 1.35, rot: -0.05, seal: C.must, sign: true });
    if (t > b - 0.1) { big(ctx, '10', 1150, 380, 300, pop(t, b - 0.1), { c: C.red }); txt(ctx, 'DEMANDS', 1560, 400, 90, { f: F.slab, c: C.paper, a: win(t, b, b + 0.3) }); }
    if (t > c - 0.1) { const rem = Math.max(0, 48 * 3600 - Math.max(0, t - c) * 2400), hh = Math.floor(rem / 3600), mm = Math.floor(rem / 60) % 60, ss = Math.floor(rem) % 60; ctx.save(); ctx.globalAlpha = win(t, c - 0.1, c + 0.2); ctx.fillStyle = C.ink; inkStyle(ctx, 8); rr(ctx, 960, 640, 800, 200, 16); ctx.fill(); ctx.restore(); txt(ctx, `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`, 1360, 744, 130, { f: F.mono, c: C.gold, a: win(t, c - 0.1, c + 0.2) }); txt(ctx, '48 HOURS TO ANSWER', 1360, 900, 50, { f: F.mono, c: C.paper, a: win(t, c + 0.3, c + 0.6) }); }
  }, { punch: 3.9 });
  fx('slap', a - 0.1, { gain: 0.45 }); fx('impact', b, { gain: 0.4 }); fx('tick', c, { gain: 0.3 }); for (let i = 1; i < 5; i++) fx('tick', c + i * 0.5, { gain: 0.2, minor: true }); }

{ const L = 'Shut down newspapers.', a = at(L, 'newspapers'), b = at(L, 'ban');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.ox);
    exhibit(ctx, 520, 520, 600, 620, 1, pop(t, at(L) - 0.1), (c2, w, h) => { c2.fillStyle = '#E9E0C6'; c2.fillRect(-w / 2, -h / 2, w, h); c2.save(); c2.rotate(-0.05); c2.fillStyle = '#F4EAD0'; inkStyle(c2, 6); rr(c2, -200, -220, 400, 330, 6); c2.fill(); c2.stroke(); txt(c2, 'THE NEWS', 0, -170, 50, { f: F.slab, c: C.ink }); c2.fillStyle = 'rgba(36,31,28,0.35)'; for (let i = 0; i < 6; i++) c2.fillRect(-170, -110 + i * 34, 340 - (i % 3) * 60, 12); c2.restore(); cross(c2, 0, -50, 150, win(t, a, a + 0.4)); }, { label: 'SHUT NEWSPAPERS', rot: -0.03, lpx: 44 });
    exhibit(ctx, 1400, 520, 600, 620, 2, pop(t, b - 0.15), (c2, w, h) => { c2.fillStyle = '#E9E0C6'; c2.fillRect(-w / 2, -h / 2, w, h); for (let i = 0; i < 5; i++) PW(c2, 'civm', -160 + i * 80, 90, 0.42, { mouth: 'frown', hat: i % 2 ? 'flat' : 'none', outfit: ['#6a6257', '#5a6a6e', '#7b6a55'][i % 3] }, t + i); c2.save(); c2.strokeStyle = C.red; c2.lineWidth = 22; c2.beginPath(); c2.arc(0, -60, 170, 0, TAU * eout(win(t, b + 0.1, b + 0.4))); c2.stroke(); if (t > b + 0.3) { c2.beginPath(); c2.moveTo(-120, 60); c2.lineTo(120, -180); c2.stroke(); } c2.restore(); }, { label: 'BAN THE GROUPS', rot: 0.03, lpx: 44 });
  });
  fx('slap', a - 0.3, { gain: 0.4 }); fx('slap', b - 0.15, { gain: 0.4 }); }

{ const L = 'And let Austrian officials', a = at(L, 'officials'), b = at(L, 'serbia'), c = at(L, 'investigation');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#BFC8C4', bot: '#E2D8C0', cy: 110 });
    ctx.fillStyle = hexmix(C.must, C.land, 0.4); ctx.fillRect(0, 760, 960, 320); ctx.fillStyle = hexmix(C.ox, C.land, 0.5); ctx.fillRect(960, 760, 960, 320); ctx.fillStyle = C.ink; ctx.fillRect(0, 756, VW, 8);
    // border barrier lifting
    const lift = eio(win(t, a - 0.2, a + 0.4)); ctx.save(); ctx.translate(960, 760); inkStyle(ctx, 8); ctx.fillStyle = '#6b5a45'; ctx.fillRect(-20, -220, 40, 220); ctx.strokeRect(-20, -220, 40, 220); ctx.translate(0, -180); ctx.rotate(-lift * 1.0); for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? C.white : C.red; ctx.fillRect(20 + i * 70, -14, 70, 28); ctx.strokeRect(20 + i * 70, -14, 70, 28); } ctx.restore();
    ctx.save(); ctx.translate(1500, 560); inkStyle(ctx, 7); ctx.fillStyle = '#7a5a3c'; ctx.fillRect(-10, 0, 20, 200); ctx.fillStyle = C.paper; rr(ctx, -170, -60, 340, 90, 8); ctx.fill(); ctx.stroke(); txt(ctx, 'SERBIA', 0, -14, 56, { f: F.slab, c: C.ox }); ctx.restore();
    const wx = lerp(460, 1100, eio(win(t, a, c + 0.5)));
    PW(ctx, 'civm', wx, 1000, 1.05, { dir: 1, walk: true, outfit: C.must, hat: 'bowler', mouth: 'smirk' }, t);
    PW(ctx, 'civm', wx - 200, 1010, 1.05, { dir: 1, walk: true, outfit: '#8a6d2a', hat: 'homburg', mouth: 'flat' }, t + 0.4);
    if (t > c - 0.2) { ctx.save(); ctx.translate(wx + 130, 640); ctx.rotate(-0.3); inkStyle(ctx, 10); ctx.fillStyle = 'rgba(200,220,225,0.5)'; ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); ctx.fill(); ctx.stroke(); ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(50, 50); ctx.lineTo(120, 120); ctx.stroke(); ctx.restore(); }
    big(ctx, 'AUSTRIAN OFFICIALS', 560, 170, 80, pop(t, a - 0.1), { c: C.paper });
    if (t > c - 0.1) stamp(ctx, 'INVESTIGATION', 1400, 330, pop(t, c - 0.1), { px: 60, col: C.navy, rot: 0.06 });
  });
  fx('swish', a - 0.1, { gain: 0.3 }); fx('stamp', c, { gain: 0.4 }); }

{ const L = 'Serbia\'s reply came', a = at(L, 'reply'), b = at(L, 'deadline');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.ox);
    const rem = Math.max(5, 180 - lt * 55), mm = Math.floor(rem / 60), ss = Math.floor(rem) % 60;
    ctx.fillStyle = C.ink; inkStyle(ctx, 8); rr(ctx, 560, 90, 800, 190, 16); ctx.fill(); txt(ctx, `00:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`, 960, 190, 130, { f: F.mono, c: rem < 60 ? C.red : C.gold });
    const x = lerp(260, 1300, eout(win(lt, 0, 3.0)));
    PW(ctx, 'ser', x, 1060, 1.6, { dir: 1, walk: lt < 3, mouth: 'open', brows: 'worry', sweat: true, armR: 'fwd' }, t);
    envelope(ctx, x + 160, 640, 0.7, Math.sin(t * 8) * 0.1, { label: 'REPLY' });
    tag(ctx, 'SERBIA', x, 1010);
    if (t > b - 0.1) stamp(ctx, 'JUST IN TIME', 960, 420, pop(t, b), { px: 80, col: C.green, rot: -0.06 });
  });
  fx('tick', a, { gain: 0.3 }); fx('tick', a + 0.5, { gain: 0.3 }); fx('tick', a + 1, { gain: 0.3 }); fx('stamp', b, { gain: 0.4 }); }

{ const L = 'And it said yes.', a = at(L, 'yes'), b = at(L, 'almost');
  const rows = ['SHUT NEWSPAPERS', 'BAN THE GROUPS', 'SACK OFFICERS', 'CHANGE SCHOOLBOOKS', 'ARREST SUSPECTS', 'STOP ARMS SMUGGLING', 'EXPLAIN SPEECHES', 'REPORT BACK', 'PUNISH BORDER GUARDS', 'AUSTRIAN OFFICIALS IN SERBIA'];
  sc(L, (ctx, t, lt) => {
    wood(ctx);
    ctx.save(); ctx.translate(820, 540); ctx.rotate(-0.02); inkStyle(ctx, 7); ctx.fillStyle = '#F4EAD0'; rr(ctx, -520, -480, 1040, 960, 8); ctx.fill(); ctx.stroke(); txt(ctx, 'SERBIA\'S REPLY', 0, -420, 54, { f: F.slab, c: C.ink });
    rows.forEach((r, i) => { const y = -330 + i * 82; txt(ctx, (i + 1) + '. ' + r, -460, y, 36, { f: F.mono, c: C.ink, al: 'left' }); if (i < 9) tick(ctx, 400, y, 26, win(t, a + i * 0.12, a + i * 0.12 + 0.2), C.green); else if (t > b) txt(ctx, '?', 400, y, 60, { f: F.slab, c: C.red, a: win(t, b, b + 0.3) }); });
    ctx.restore();
    big(ctx, 'YES', 1620, 380, 170, pop(t, a - 0.05), { c: C.green });
    if (t > b - 0.1) big(ctx, '...ALMOST', 1600, 600, 90, pop(t, b - 0.1), { c: C.paper });
  });
  for (let i = 0; i < 9; i++) fx('tick', at(L, 'yes') + i * 0.12, { gain: 0.2, minor: true }); fx('ding', at(L, 'yes'), { gain: 0.35 }); }

{ const L = 'Only the demand', a = at(L, 'officials'), b = at(L, 'refused');
  sc(L, (ctx, t, lt) => {
    wood(ctx);
    ctx.save(); ctx.translate(960, 540); ctx.rotate(-0.02); inkStyle(ctx, 7); ctx.fillStyle = '#F4EAD0'; rr(ctx, -820, -300, 1640, 600, 8); ctx.fill(); ctx.stroke();
    ctx.globalAlpha = 0.4; txt(ctx, '9. PUNISH BORDER GUARDS', -740, -200, 50, { f: F.mono, c: C.ink, al: 'left' }); tick(ctx, 680, -200, 34, 1, C.green); ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(224,174,56,0.35)'; ctx.fillRect(-790, -60, 1580, 130 * eout(win(t, a - 0.3, a + 0.2)));
    txt(ctx, '10. AUSTRIAN OFFICIALS', -740, -10, 64, { f: F.mono, c: C.ink, al: 'left' }); txt(ctx, 'WORKING INSIDE SERBIA', -660, 60, 50, { f: F.mono, c: C.ink, al: 'left' });
    cross(ctx, 650, 20, 80, win(t, b - 0.1, b + 0.3));
    ctx.restore();
    if (t > b) stamp(ctx, 'REFUSED', 1340, 860, pop(t, b + 0.15), { px: 110, col: C.red, rot: -0.1 });
  }, { punch: 4.8 });
  fx('stroke', at(L, 'refused') - 0.1, { gain: 0.35 }); fx('stamp', at(L, 'refused') + 0.15, { gain: 0.5 }); }

{ const L = 'When the Kaiser came home', a = at(L, 'home'), b = at(L, 'read'), c = at(L, 'wrote'), d = at(L, 'every');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#C9B994', '#6f5a44', { fy: 900, panel: '#8a7656' });
    ctx.save(); ctx.translate(300, 840); inkStyle(ctx, 7); ctx.fillStyle = C.navy; rr(ctx, -110, -60, 220, 160, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.paper; ctx.beginPath(); ctx.arc(0, 20, 44, 0, TAU); ctx.fill(); ctx.stroke(); txt(ctx, 'NORWAY', 0, 22, 20, { f: F.slab, c: C.ink }); ctx.restore();
    PW(ctx, 'wil', 900, 1080, 2.0, { dir: 1, mouth: t > d ? 'grin' : 'flat', brows: t > d ? 'up' : null, armL: 'fwd', armR: 'fwd', look: 1 }, t);
    sheet(ctx, 1180, 660, 260, 340, { title: 'REPLY', lines: 6, rot: 0.1 });
    if (t > c - 0.1) { ctx.save(); ctx.translate(1200 + Math.sin(t * 14) * 30, 700); ctx.rotate(-0.7); inkStyle(ctx, 4); ctx.fillStyle = C.ink; ctx.fillRect(-6, -110, 12, 120); ctx.restore(); }
    bubble(ctx, 'Every reason for war is gone!', 1300, 220, 1040, 400, pop(t, d - 0.1), { px: 46 });
    chip(ctx, 'THE KAISER, BACK HOME', win(t, a, a + 0.3), { col: C.slate });
  });
  fx('paper', b, { gain: 0.3 }); fx('stroke', c, { gain: 0.25 }); fx('pop', d, { gain: 0.35 }); }

{ const L = 'Too late.', a = at(L, 'too'), b = at(L, 'cut');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D8CDB0', C.ox);
    // two buildings and a cord between them; scissors cut on 'cut'
    for (const [x, n, c] of [[340, 'VIENNA', C.must], [1580, 'BELGRADE', C.ox]]) { ctx.save(); ctx.translate(x, 900); inkStyle(ctx, 8); ctx.fillStyle = c; ctx.fillRect(-180, -360, 360, 360); ctx.strokeRect(-180, -360, 360, 360); ctx.beginPath(); ctx.moveTo(-200, -360); ctx.lineTo(0, -480); ctx.lineTo(200, -360); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#BFD0D2'; for (let i = 0; i < 4; i++) { ctx.fillRect(-130 + (i % 2) * 160, -300 + Math.floor(i / 2) * 140, 100, 100); ctx.strokeRect(-130 + (i % 2) * 160, -300 + Math.floor(i / 2) * 140, 100, 100); } ctx.restore(); txt(ctx, n, x, 960, 54, { f: F.slab, c: C.ink }); }
    const cu = t > b ? eout(win(t, b, b + 0.6)) : 0; ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(520, 600); ctx.quadraticCurveTo(740, 680 + cu * 200, 960 - 10, 640 + cu * 260); ctx.moveTo(960 + 10, 640 + cu * 260); ctx.quadraticCurveTo(1180, 680 + cu * 200, 1400, 600); ctx.stroke();
    txt(ctx, 'DIPLOMATIC TIES', 960, 560, 44, { f: F.mono, c: C.ink });
    if (t > b - 0.4) { const sn = Math.abs(Math.sin((t - b) * 12)) * 0.4; ctx.save(); ctx.translate(960, 660); inkStyle(ctx, 6); for (const sd of [-1, 1]) { ctx.save(); ctx.rotate(sd * sn); ctx.fillStyle = '#9aa0a0'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(sd * 10, -150); ctx.lineTo(sd * 24, -150); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.red; ctx.beginPath(); ctx.ellipse(sd * 30, 60, 26, 36, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); } ctx.restore(); }
    stamp(ctx, 'TOO LATE', 960, 260, pop(t, a), { px: 150, col: C.red, rot: -0.06 });
  }, { punch: 0.3 });
  fx('stamp', at(L, 'too'), { gain: 0.6 }); fx('click', at(L, 'cut'), { gain: 0.5 }); }

{ const L = 'On July the twenty-eighth', a = at(L, 'twentyeighth'), b = at(L, 'month'), c = at(L, 'sarajevo');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.navy);
    const flipping = t < a; const day = t > a ? 28 : 28 - (t < a - 0.6 ? 0 : 0);
    c4_cal(ctx, 960, 520, 1.35, t > a - 0.3 ? 'JULY' : 'JUNE', day, { year: '1914', flip: win(t, a - 0.3, a + 0.3), prev: 28 });
    if (t > b - 0.1) big(ctx, '1 MONTH LATER', 960, 950, 100, pop(t, b - 0.1), { c: C.paper });
    if (t > c - 0.2) { ctx.save(); ctx.globalAlpha = win(t, c - 0.2, c + 0.2); c4_cal(ctx, 380, 420, 0.65, 'JUNE', 28, { year: 'SARAJEVO', col: C.slate, rot: -0.08 }); ctx.restore(); }
  });
  fx('paper', a - 0.3, { gain: 0.4 }); fx('pop', b, { gain: 0.3 }); }

{ const L = 'Austria-Hungary declared war on Serbia.', a = at(L, 'declared'), b = at(L, 'war');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'balkans', { lon: 19.8, lat: 45.2, z: 110 }, () => ({ col: { ser: C.ox, ah: C.must }, labels: ['ah', 'ser'], cities: ['belgrade'] }), (cam) => {
      mapArrow(ctx, cam, [[18.5, 46.8], [19.8, 45.8], [20.5, 44.9]], win(t, a - 0.2, a + 0.5), C.must, 44);
      const [x, y] = proj(cam, 21, 44.0); stamp(ctx, 'WAR', x + 40, y + 40, pop(t, b), { px: 140, col: C.red, rot: -0.08 });
    });
    chip(ctx, '28 JULY 1914', 1, { col: C.navy });
  }, { punch: 1.2 });
  fx('impact', at(L, 'war'), { gain: 0.55 }); fx('stamp', at(L, 'war') + 0.05, { gain: 0.4 }); }

sc('By telegram.', (ctx, t, lt) => {
  wood(ctx);
  telegram(ctx, 960, 540, ['AUSTRIA-HUNGARY', 'DECLARES WAR', 'ON SERBIA.'], 1, { rot: -0.04, type: Math.floor(lt * 34), w: 900 });
  txt(ctx, 'by telegram!', 1500, 900, 64, { f: F.hand, c: C.paper, a: win(lt, 0.4, 0.7) });
});
fx('typing', at('By telegram.'), { gain: 0.3, dur: 1.1 });

// ===== dominoes =====
C4FALL.push(at('And now the alliances', 'falling'), at('And now the alliances', 'dominoes'), at('Russia ordered its army', 'mobilise'), at('On August the first', 'first'), at('On August the third', 'third'), at('And on August the fourth', 'belgium'), at('That night, Britain declared', 'britain'));
{ const L = 'And now the alliances', a = at(L, 'alliances');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.ox);
    c4_doms(ctx, 260, 900, 1.15, 235, t);
    big(ctx, 'THE DOMINOES', 960, 200, 120, pop(t, a), { c: C.paper });
  }, { punch: 2.9 });
  fx('tock', C4FALL[0], { gain: 0.45 }); fx('tock', C4FALL[1], { gain: 0.45 }); }

{ const L = 'Russia ordered its army', a = at(L, 'mobilise'), b = at(L, 'protect');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'eu14', { lon: 24, lat: 50, z: 34 }, () => ({ col: { rus: C.green, ser: C.ox, ah: C.must, ger14: C.slate }, labels: ['rus', 'ser', 'ah', 'ger14'] }), (cam) => {
      const pts = [[24, 55], [26, 52.5], [25, 50.5], [28, 49], [30, 53.5], [31, 51], [29.5, 56], [33, 50]]; pts.forEach((q, i) => { if (t > a + i * 0.15) counter(ctx, cam, q[0], q[1], C.green, 1.2, 'inf', win(t, a + i * 0.15, a + i * 0.15 + 0.2)); });
      mapArrow(ctx, cam, [[28, 48], [24, 46], [21.5, 44.4]], win(t, b - 0.1, b + 0.6), C.green, 34);
    });
    chip(ctx, 'RUSSIA MOBILISES', win(t, a, a + 0.3), { col: C.green });
    c4_domStrip(ctx, t);
  });
  for (let i = 0; i < 8; i++) fx('pop', at(L, 'mobilise') + i * 0.15, { gain: 0.18, minor: true }); fx('tock', C4FALL[2], { gain: 0.4 }); }

{ const L = 'And here\'s the thing about Russia.', a = at(L, 'gigantic'), b = at(L, 'slow');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 24, lat: 50, z: 34 }, { lon: 34, lat: 55, z: 20 }, () => ({ col: { rus: C.green }, labels: ['rus', 'ger14', 'fra14'] }), (cam) => {
      if (t > a) { const [x, y] = proj(cam, 40, 57); ctx.save(); ctx.globalAlpha = 0.3 * win(t, a, a + 0.4); dotsRadial(ctx, x, y, 500, C.gold, 24, 0.5); ctx.restore(); }
    });
    big(ctx, 'GIGANTIC', 1240, 200, 140, pop(t, a - 0.1), { c: C.paper });
    // a very slow train crawls along the bottom
    if (t > b - 0.4) { ctx.save(); ctx.globalAlpha = win(t, b - 0.4, b); ctx.fillStyle = 'rgba(244,234,208,0.9)'; ctx.fillRect(0, 860, VW, 220); ctx.restore(); c4_rails(ctx, 1030, t, 6); c4_train(ctx, 300 + (t - b) * 40, 1030, 0.5, { cars: 3, carCol: '#4E6B48', moving: true }); txt(ctx, 'S L O W . . .', 1400, 940, 70, { f: F.slab, c: C.ink, a: win(t, b, b + 0.3) }); }
  });
  fx('impact', at(L, 'gigantic'), { gain: 0.4 }); fx('whoosh', at(L, 'slow') - 0.3, { gain: 0.2 }); }

{ const L = 'So Russia started early', a = at(L, 'early'), b = at(L, 'terrified');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.green);
    PW(ctx, 'rus', lerp(300, 620, eio(win(lt, 0, 2))), 1060, 1.9, { dir: 1, walk: lt < 2, mouth: 'grit', brows: 'angry' }, t);
    PW(ctx, 'wil', 1420, 1060, 1.9, { dir: -1, mouth: t > b ? 'shout' : 'o', brows: 'worry', eyes: t > b ? 'wide' : null, sweat: t > b - 0.3, armL: t > b ? 'up' : 'low', armR: t > b ? 'up' : 'low' }, t);
    tag(ctx, 'RUSSIA', lerp(300, 620, eio(win(lt, 0, 2))), 1010); tag(ctx, 'GERMANY', 1420, 1010);
    stamp(ctx, 'EARLY START', 560, 220, pop(t, a - 0.05), { px: 70, col: C.green, rot: -0.07 });
    if (t > b - 0.1) big(ctx, 'EEK!', 1440, 200, 130, pop(t, b - 0.1), { c: C.paper });
  });
  fx('stamp', at(L, 'early'), { gain: 0.4 }); fx('buzz', at(L, 'terrified'), { gain: 0.3 }); }

{ const L = 'Meanwhile, Willy and Nicky', a = at(L, 'willy'), b = at(L, 'nicky'), c = at(L, 'telegrams');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.blue);
    PW(ctx, 'wil', 380, 1060, 1.8, { dir: 1, talk: true, brows: 'worry', armR: 'fwd' }, t);
    PW(ctx, 'nic', 1540, 1060, 1.8, { dir: -1, talk: true, brows: 'worry', armR: 'fwd' }, t + 1);
    nameplate(ctx, 'WILLY', 380, 220, 48); if (t > b - 0.2) nameplate(ctx, 'NICKY', 1540, 220, 48);
    if (t > c - 0.4) for (let i = 0; i < 4; i++) { const ph = ((t - c + 0.4) * 0.9 + i / 4) % 1, dirn = i % 2 ? -1 : 1, x = dirn > 0 ? lerp(560, 1360, ph) : lerp(1360, 560, ph), y = 440 - Math.sin(ph * Math.PI) * 200; telegram(ctx, x, y, ['STOP'], 1, { w: 260, rot: Math.sin(ph * 6) * 0.2 }); }
  });
  fx('typing', at(L, 'telegrams'), { gain: 0.2, dur: 1.5, minor: true }); }

{ const L = 'Please stop.', w1 = at(L, 'please'), w2 = at(L, 'first'), w3 = at(L, 'cant'), w4 = at(L, 'stop', 3);
  const msgs = [[w1, 'PLEASE STOP.', 1], [w2 - 0.4, 'YOU STOP FIRST.', -1], [w3 - 0.1, 'I CAN\'T STOP.', 1], [w4 - 0.4, 'YOU STOP!', -1]];
  sc(L, (ctx, t, lt) => {
    wood(ctx);
    PW(ctx, 'wil', 200, 1180, 1.6, { dir: 1, mouth: 'shout', brows: 'angry', armR: 'fwd' }, t);
    PW(ctx, 'nic', 1720, 1180, 1.6, { dir: -1, mouth: 'shout', brows: 'angry', armR: 'fwd' }, t + 1);
    msgs.forEach(([tm, s, d], i) => { if (t < tm - 0.1) return; const u = eout(win(t, tm - 0.1, tm + 0.35)), x = d > 0 ? lerp(-300, 920 + i * 20, u) : lerp(VW + 300, 1000 - i * 20, u); telegram(ctx, x, 230 + i * 180, [s], 1, { w: 640, rot: d * 0.04 }); });
  });
  msgs.forEach(([tm]) => fx('swish', tm - 0.1, { gain: 0.3 })); }

{ const L = 'It didn\'t work.', a = at(L, 'work');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D8CDB0', C.ox);
    // waste bin with crumpled telegrams dropping in
    ctx.save(); ctx.translate(960, 980); inkStyle(ctx, 9); ctx.fillStyle = '#6E7468'; ctx.beginPath(); ctx.moveTo(-220, -360); ctx.lineTo(220, -360); ctx.lineTo(170, 0); ctx.lineTo(-170, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    for (let i = 0; i < 4; i++) { const u = clamp((lt - i * 0.18) * 1.8); if (u <= 0) continue; const y = lerp(-80, 640, u * u); if (u < 1) { ctx.save(); ctx.translate(900 + i * 40, y); ctx.rotate(u * 4 + i); inkStyle(ctx, 5); ctx.fillStyle = '#F2E6C4'; ctx.beginPath(); for (let k = 0; k < 9; k++) { const r = 50 + (k % 2) * 16; ctx.lineTo(Math.cos(k / 9 * TAU) * r, Math.sin(k / 9 * TAU) * r); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } }
    stamp(ctx, 'DIDN\'T WORK', 960, 300, pop(t, a - 0.1), { px: 110, col: C.red, rot: -0.06 });
  });
  fx('stamp', at(L, 'work'), { gain: 0.45 }); }

// ===== the declarations =====
{ const L = 'On August the first', a = at(L, 'first'), b = at(L, 'declared');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'twofront', { lon: 18, lat: 52, z: 38 }, () => ({ col: { ger14: C.slate, rus: C.green, fra14: hexmix(C.blue, C.land, 0.5) }, labels: ['ger14', 'rus'], cities: ['berlin'] }), (cam) => {
      mapArrow(ctx, cam, [[13.5, 52.4], [18, 53.2], [24, 53.5]], win(t, b - 0.1, b + 0.6), C.slate, 42);
      const [x, y] = proj(cam, 28, 56); stamp(ctx, 'WAR', x, y, pop(t, b + 0.5), { px: 90, col: C.red, rot: 0.06 });
    });
    chip(ctx, '1 AUGUST 1914', win(t, a - 0.1, a + 0.2), { col: C.slate });
    c4_domStrip(ctx, t);
  });
  fx('tock', C4FALL[3], { gain: 0.4 }); fx('whoosh', at(L, 'declared'), { gain: 0.3 }); fx('stamp', at(L, 'declared') + 0.5, { gain: 0.4 }); }

{ const L = 'On August the third', a = at(L, 'third'), b = at(L, 'declared');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 18, lat: 52, z: 38 }, { lon: 7, lat: 50, z: 44 }, () => ({ col: { ger14: C.slate, rus: C.green, fra14: C.blue }, labels: ['ger14', 'fra14', 'rus'], cities: ['berlin', 'paris'] }), (cam) => {
      mapArrow(ctx, cam, [[11, 51.5], [7, 50], [4, 48.5]], win(t, b - 0.1, b + 0.6), C.slate, 42);
      const [x, y] = proj(cam, 1.5, 47); stamp(ctx, 'WAR', x, y, pop(t, b + 0.5), { px: 90, col: C.red, rot: -0.06 });
    });
    chip(ctx, '3 AUGUST 1914', win(t, a - 0.1, a + 0.2), { col: C.slate });
    c4_domStrip(ctx, t);
  });
  fx('tock', C4FALL[4], { gain: 0.4 }); fx('whoosh', at(L, 'declared'), { gain: 0.3 }); fx('stamp', at(L, 'declared') + 0.5, { gain: 0.4 }); }

{ const L = 'And on August the fourth', a = at(L, 'fourth'), b = at(L, 'marched'), c = at(L, 'belgium');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 7, lat: 50, z: 44 }, 'belg', () => ({ col: { ger14: C.slate, bel: '#D9B78A', fra14: hexmix(C.blue, C.land, 0.4) }, labels: ['bel', 'ger14'], cities: ['liege', 'brussels'] }), (cam) => {
      mapArrow(ctx, cam, [[6.6, 50.75], [6.0, 50.7], [5.3, 50.6]], win(t, b - 0.1, b + 0.8), C.slate, 46);
      for (let i = 0; i < 4; i++) if (t > b + i * 0.2) counter(ctx, cam, 6.6 + (i % 2) * 0.35, 50.4 + i * 0.18, C.slate, 1.1, 'inf', win(t, b + i * 0.2, b + i * 0.2 + 0.2));
      if (t > c - 0.1) { const [x, y] = proj(cam, 4.6, 50.8); ctx.save(); ctx.globalAlpha = 0.35 + 0.2 * Math.sin(t * 6); dotsRadial(ctx, x, y, 220, C.red, 18, 0.5); ctx.restore(); }
    });
    chip(ctx, '4 AUGUST 1914', win(t, a - 0.1, a + 0.2), { col: C.slate });
    c4_domStrip(ctx, t);
  });
  fx('thud', at(L, 'marched'), { gain: 0.4, f: 55 }); fx('tock', C4FALL[5], { gain: 0.4 }); }

{ const L = 'Belgium was neutral.', a = at(L, 'neutral'), b = at(L, 'britain'), c = at(L, 'treaty'), d = at(L, '1839');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', '#B8956A');
    PW(ctx, 'belsol', 420, 1060, 1.75, { dir: 1, mouth: 'flat', brows: 'up', armL: 'up', armR: 'up' }, t);
    // NEUTRAL sign held up
    ctx.save(); ctx.translate(420, 300 + Math.sin(t * 2) * 6); inkStyle(ctx, 8); ctx.fillStyle = C.white; rr(ctx, -220, -70, 440, 140, 10); ctx.fill(); ctx.stroke(); txt(ctx, 'NEUTRAL', 0, 4, 76, { f: F.slab, c: C.ink, a: win(t, a - 0.2, a + 0.1) }); ctx.restore();
    tag(ctx, 'BELGIUM', 420, 1010);
    if (t > b - 0.2) { PW(ctx, 'bri', lerp(1900, 1520, eout(win(t, b - 0.2, b + 0.4))), 1060, 1.75, { dir: -1, mouth: 'smile', armR: 'fwd' }, t); tag(ctx, 'BRITAIN', lerp(1900, 1520, eout(win(t, b - 0.2, b + 0.4))), 1010); }
    doc14(ctx, 980, 520, ['TREATY OF', 'LONDON'], pop(t, c - 0.15), { s: 1.05, rot: 0.04, seal: C.khaki, sign: true });
    if (t > d - 0.2) chip(ctx, 'SIGNED 1839', win(t, d - 0.2, d + 0.1), { col: C.navy, x: 820, y: 900 });
  });
  fx('pop', a, { gain: 0.3 }); fx('slap', c - 0.15, { gain: 0.45 }); }

{ const L = 'The German chancellor', a = at(L, 'chancellor'), b = at(L, 'reportedly'), c = at(L, 'scrap');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9A985', '#6f5a44', { fy: 900, stripes: true });
    PW(ctx, 'beth', 760, 1070, 1.9, { dir: 1, mouth: t > c ? 'smirk' : 'flat', brows: 'up', armR: 'up' }, t);
    // he holds the treaty up between two fingers
    doc14(ctx, 1130, 400 + Math.sin(t * 2) * 8, ['TREATY', '1839'], 1, { s: 0.6, rot: 0.15 + Math.sin(t * 3) * 0.04 });
    nameplate(ctx, 'BETHMANN HOLLWEG · CHANCELLOR', 760, 140, 38);
    if (t > b - 0.1) stamp(ctx, 'REPORTEDLY', 360, 420, pop(t, b - 0.1), { px: 50, col: C.navy, rot: -0.1 });
    if (t > c - 0.3) bubble(ctx, 'A scrap of paper?', 1500, 640, 1250, 520, pop(t, c - 0.3), { px: 56, f: F.slab });
  });
  fx('paper', at(L) + 0.2, { gain: 0.3 }); fx('pop', c - 0.3, { gain: 0.35 }); }

{ const L = 'That night, Britain declared', a = at(L, 'night'), b = at(L, 'declared');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#1F2433', '#2C3A50'); for (let i = 0; i < 40; i++) { const x = (i * 211) % VW, y = (i * 97) % 600; ctx.fillStyle = `rgba(255,250,220,${0.3 + 0.3 * Math.sin(t * 2 + i)})`; ctx.fillRect(x, y, 4, 4); }
    // clock tower
    ctx.save(); ctx.translate(560, VH); inkStyle(ctx, 8); ctx.fillStyle = '#5E5640'; ctx.fillRect(-120, -820, 240, 820); ctx.strokeRect(-120, -820, 240, 820); ctx.beginPath(); ctx.moveTo(-140, -820); ctx.lineTo(0, -1060); ctx.lineTo(140, -820); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,230,160,0.25)'; ctx.beginPath(); ctx.arc(0, -660, 150, 0, TAU); ctx.fill(); ctx.restore();
    clock(ctx, 560, 420, 110, 11, 0);
    ctx.fillStyle = '#2b2a2e'; inkStyle(ctx, 6); ctx.fillRect(0, 900, VW, 180); for (let i = 0; i < 10; i++) { ctx.fillStyle = '#E8C77A'; ctx.fillRect(820 + i * 110, 940 + (i % 2) * 30, 40, 40); }
    chip(ctx, '4 AUGUST 1914 · 11 PM', win(t, a, a + 0.3), { col: C.khaki });
    if (t > b - 0.1) { big(ctx, 'BRITAIN', 1300, 300, 130, pop(t, b - 0.1), { c: C.paper }); big(ctx, 'DECLARES WAR', 1300, 450, 100, pop(t, b + 0.1), { c: C.gold }); }
    c4_domStrip(ctx, t);
  });
  fx('bell', at(L) + 0.1, { gain: 0.35 }); fx('tock', C4FALL[6], { gain: 0.45 }); fx('impact', at(L, 'declared'), { gain: 0.45 }); }

{ const L = 'So, in just thirty-seven days', a = at(L, 'thirtyseven'), b = at(L, 'murder'), c = at(L, 'five');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.ox);
    const n = t < a - 0.2 ? 1 : Math.round(lerp(1, 37, eio(win(t, a - 0.2, a + 0.9))));
    big(ctx, String(n), 660, 420, 320, 1, { nopop: true, c: C.red }); txt(ctx, 'DAYS', 660, 640, 90, { f: F.slab, c: C.ink });
    if (t > b - 0.2) { ctx.save(); ctx.globalAlpha = win(t, b - 0.2, b + 0.2); ctx.translate(1350, 360); inkStyle(ctx, 7); ctx.fillStyle = C.navy; rr(ctx, -260, -60, 520, 120, 8); ctx.fill(); ctx.stroke(); txt(ctx, 'A STREET CORNER', 0, 2, 46, { f: F.mono, c: C.white }); ctx.fillStyle = '#6b5a45'; ctx.fillRect(-10, 60, 20, 160); ctx.strokeRect(-10, 60, 20, 160); ctx.restore(); txt(ctx, '28 JUNE 1914', 1600, 500, 44, { f: F.mono, c: C.ink, a: win(t, b, b + 0.3) }); }
    if (t > c - 0.2) { ctx.save(); ctx.globalAlpha = 0.92; ctx.fillStyle = '#E2D5B4'; ctx.fillRect(0, 680, VW, 400); ctx.restore(); [C.must, C.green, C.slate, C.blue, C.khaki].forEach((col, i) => { if (t > c - 0.2 + i * 0.12) flag(ctx, 280 + i * 300, 1060, col, 0.6 * eback(win(t, c - 0.2 + i * 0.12, c + i * 0.12 + 0.2)), t + i); }); big(ctx, '5 GREAT POWERS', 960, 745, 76, pop(t, c + 0.4), { c: C.paper }); }
  });
  fx('count', at(L, 'thirtyseven') - 0.2, { gain: 0.3, dur: 1.1 }); for (let i = 0; i < 5; i++) fx('pop', at(L, 'five') - 0.2 + i * 0.12, { gain: 0.25, minor: true }); }

{ const L = 'And every side told its people', a = at(L, 'same'), b = at(L, 'defending');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.navy);
    C4WHO.forEach(([w, n], i) => { const x = 260 + i * 350; PW(ctx, w, x, 1060, 1.2, { dir: i < 2 ? 1 : i > 2 ? -1 : 1, mouth: t > b ? 'shout' : 'flat', brows: t > b ? 'angry' : null, armR: t > b ? 'up' : 'down' }, t + i); tag(ctx, n, x, 1010); });
    if (t > a - 0.1) big(ctx, 'THE SAME STORY', 960, 150, 100, pop(t, a - 0.1), { c: C.paper });
    if (t > b - 0.2) bubble(ctx, 'We\'re the ones defending ourselves!', 960, 330, 960, 480, pop(t, b - 0.2), { px: 52, f: F.slab });
  });
  fx('pop', at(L, 'defending') - 0.2, { gain: 0.4 }); }

{ const T = [at('Austria said it was punishing', 'austria'), at('Austria said it was punishing', 'russia'), at('Germany said it was standing', 'germany'), at('France said it had been attacked', 'france'), at('France said it had been attacked', 'britain')];
  const reasons = (ctx, t, focus) => {
    printBg(ctx, '#D8CDB0', C.navy);
    txt(ctx, 'WHAT EACH SIDE SAID', 960, 120, 60, { f: F.slab, c: C.ink });
    C4WHO.forEach(([w, n, lines], i) => { const x = 280 + i * 340; exhibit(ctx, x, 560, 300, 660, i + 1, pop(t, T[i] - 0.15), (c2, cw, ch) => { c2.fillStyle = hexmix(CAST[w].outfit, '#F4EAD0', 0.75); c2.fillRect(-cw / 2, -ch / 2, cw, ch); PW(c2, w, 0, 110, 0.78, { talk: focus === i, brows: 'up', noShadow: true }, t + i); c2.fillStyle = '#F4EAD0'; c2.fillRect(-cw / 2, 110, cw, ch / 2 - 110); c2.fillStyle = C.ink; c2.fillRect(-cw / 2, 108, cw, 5); lines.forEach((l, k) => { let px = 34; const ww = tw(c2, l, px, F.mono); if (ww > cw - 30) px *= (cw - 30) / ww; txt(c2, l, 0, 150 + k * 44, px, { f: F.mono, c: C.ink }); }); txt(c2, n, 0, ch / 2 - 40, 38, { f: F.slab, c: C.ink }); }, { rot: (i - 2) * 0.015 }); });
  };
  sc('Austria said it was punishing', (ctx, t, lt) => reasons(ctx, t, t > T[1] ? 1 : 0));
  sc('Germany said it was standing', (ctx, t, lt) => reasons(ctx, t, 2));
  sc('France said it had been attacked', (ctx, t, lt) => reasons(ctx, t, t > T[4] ? 4 : 3));
  T.forEach((w) => fx('slap', w - 0.15, { gain: 0.35 })); }

{ const L = 'And crowds in every capital', a = at(L, 'capital'), b = at(L, 'cheered');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.red);
    [C.must, C.green, C.slate, C.blue, C.khaki].forEach((col, i) => flag(ctx, 160 + i * 400, 720, col, 0.9, t + i));
    crowd(ctx, 880, 12, t, { seed: 4, cheer: t > b - 0.2 });
    crowd(ctx, 1000, 10, t + 0.5, { seed: 9, cheer: t > b - 0.2 });
    ['VIENNA', 'ST PETERSBURG', 'BERLIN', 'PARIS', 'LONDON'].forEach((n, i) => { if (t > a - 0.3 + i * 0.15) nameplate(ctx, n, 280 + i * 340, 150 + (i % 2) * 80, 40); });
    for (let i = 0; i < 10; i++) { const ph = (t * 0.6 + i / 10) % 1; if (t < b) break; ctx.save(); ctx.translate(100 + i * 190 + Math.sin(t + i) * 30, 900 - ph * 700); ctx.rotate(t * 3 + i); ctx.fillStyle = [C.must, C.green, C.slate, C.blue, C.khaki][i % 5]; ctx.fillRect(-12, -18, 24, 36); ctx.restore(); }
  });
  fx('riser', at(L), { gain: 0.25, dur: 1.5 }); fx('success', at(L, 'cheered'), { gain: 0.35 }); }

// ===== midpoint: subscribe ask =====
{ const L = 'Quick pause.', a = at(L, 'part'), b = at(L, 'zorblys');
  sc(L, (ctx, t, lt) => {
    wood(ctx);
    ctx.save(); ctx.translate(960, 560); ctx.rotate(-0.03); inkStyle(ctx, 9); ctx.fillStyle = 'rgba(0,0,0,0.35)'; rr(ctx, -600 + 16, -360 + 18, 1200, 720, 14); ctx.fill(); ctx.fillStyle = '#D9BF86'; rr(ctx, -470, -420, 300, 90, 12); ctx.fill(); ctx.stroke(); rr(ctx, -600, -360, 1200, 720, 14); ctx.fill(); ctx.stroke();
    txt(ctx, 'PART 1', -320, -378, 44, { f: F.mono, c: C.ink }); txt(ctx, 'WORLD WAR ONE', 0, -60, 120, { f: F.slab, c: C.ink }); txt(ctx, 'HOW IT STARTED', 0, 60, 60, { f: F.mono, c: C.ox });
    ctx.restore();
    if (t > a - 0.1) stamp(ctx, 'PART ONE', 1350, 260, pop(t, a - 0.1), { px: 70, col: C.red, rot: 0.1 });
    if (t > b - 0.1) txt(ctx, 'a Zorbly AI story', 960, 820, 56, { f: F.hand, c: C.ink, a: win(t, b - 0.1, b + 0.3) });
    big(ctx, 'QUICK PAUSE', 960, 990, 80, pop(t, at(L) - 0.05), { c: C.paper });
  });
  fx('paper', at(L), { gain: 0.35 }); fx('stamp', at(L, 'part') - 0.1, { gain: 0.4 }); }

{ const L = 'and Part Two is already', a = at(L, 'two'), b = at(L, 'way');
  sc(L, (ctx, t, lt) => {
    wood(ctx);
    const u = eout(win(t, a - 0.3, a + 0.3));
    for (const [k, x0, lab, col] of [[0, 640, 'PART 1', '#D9BF86'], [1, 1280, 'PART 2', '#C9A97A']]) { const x = k ? lerp(2400, x0, u) : x0; ctx.save(); ctx.translate(x, 560); ctx.rotate(k ? 0.03 : -0.04); inkStyle(ctx, 9); ctx.fillStyle = 'rgba(0,0,0,0.35)'; rr(ctx, -380 + 14, -300 + 16, 760, 600, 14); ctx.fill(); ctx.fillStyle = col; rr(ctx, -300, -360, 260, 80, 12); ctx.fill(); ctx.stroke(); rr(ctx, -380, -300, 760, 600, 14); ctx.fill(); ctx.stroke(); txt(ctx, lab, -170, -322, 40, { f: F.mono, c: C.ink }); txt(ctx, k ? '?' : 'HOW IT', 0, k ? 0 : -40, k ? 260 : 84, { f: F.slab, c: C.ink }); if (!k) txt(ctx, 'STARTED', 0, 60, 84, { f: F.slab, c: C.ink }); ctx.restore(); }
    if (t > b - 0.2) stamp(ctx, 'PART 2 COMING', 1280, 880, pop(t, b - 0.2), { px: 70, col: C.red, rot: -0.06 });
  });
  fx('whoosh', at(L, 'two') - 0.3, { gain: 0.35 }); fx('stamp', at(L, 'way') - 0.2, { gain: 0.4 }); }

{ const L = 'If you want to see how this war', a = at(L, 'ended'), b = at(L, 'subscribe'), c = at(L, 'miss');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E9E0C6', C.red, { r: 1000, a: 0.35 });
    txt(ctx, 'HOW DID IT END?', 960, 200, 80, { f: F.slab, c: C.ink, a: win(t, a - 0.2, a + 0.2) });
    const press = t > b && t < b + 0.25 ? 1 : 0, done = t > b + 0.15;
    ctx.save(); ctx.translate(960, 540); const k = 1 + 0.04 * Math.sin(t * 4) * (done ? 0 : 1) - press * 0.06; ctx.scale(k, k); inkStyle(ctx, 10); ctx.fillStyle = 'rgba(0,0,0,0.3)'; rr(ctx, -420 + 12, -110 + 16 - press * 10, 840, 220, 40); ctx.fill(); ctx.fillStyle = done ? '#7a7468' : C.red; rr(ctx, -420, -110 + press * 8, 840, 220, 40); ctx.fill(); ctx.stroke(); txt(ctx, done ? 'SUBSCRIBED' : 'SUBSCRIBE', 0, press * 8, 100, { f: F.slab, c: C.white }); ctx.restore();
    // cursor hand moves onto the button
    const u = eio(win(t, b - 1.0, b - 0.05)); const cx = lerp(1700, 1080, u), cy = lerp(950, 600, u) + press * 10; ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.4); inkStyle(ctx, 6); ctx.fillStyle = C.white; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 110); ctx.lineTo(28, 84); ctx.lineTo(48, 130); ctx.lineTo(68, 120); ctx.lineTo(48, 76); ctx.lineTo(86, 74); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    if (done) { for (let i = 0; i < 12; i++) { const a2 = i / 12 * TAU, r = 300 + eout(win(t, b + 0.15, b + 0.8)) * 260; ctx.fillStyle = i % 2 ? C.gold : C.red; ctx.globalAlpha = 1 - win(t, b + 0.6, b + 1.2); ctx.beginPath(); ctx.arc(960 + Math.cos(a2) * r * 1.6, 540 + Math.sin(a2) * r * 0.8, 12, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }
    txt(ctx, 'PART 2 IS COMING', 960, 860, 60, { f: F.mono, c: C.ox, a: win(t, c - 0.3, c) });
  }, { punch: 3.4 });
  fx('click', at(L, 'subscribe'), { gain: 0.6 }); fx('success', at(L, 'subscribe') + 0.15, { gain: 0.35 }); }

// ===== home by Christmas =====
{ const L = 'Because the generals', a = at(L, 'generals'), b = at(L, 'promised');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.gold);
    PW(ctx, 'mol14', 420, 1060, 1.6, { dir: 1, mouth: 'grin', armR: t > b ? 'up' : 'hip' }, t);
    PW(ctx, 'jof', 960, 1060, 1.6, { dir: 1, mouth: 'grin', armR: t > b ? 'up' : 'hip' }, t + 1);
    PW(ctx, 'c4_conrad', 1500, 1060, 1.6, { dir: -1, mouth: 'grin', armR: t > b ? 'up' : 'hip' }, t + 2);
    tag(ctx, 'GERMANY', 420, 1010); tag(ctx, 'FRANCE', 960, 1010); tag(ctx, 'AUSTRIA', 1500, 1010);
    big(ctx, 'THE GENERALS', 960, 150, 100, pop(t, a - 0.1), { c: C.paper });
    if (t > b - 0.1) stamp(ctx, 'PROMISED', 960, 300, pop(t, b), { px: 70, col: C.navy, rot: -0.05 });
  });
  fx('stamp', at(L, 'promised'), { gain: 0.4 }); }

{ const L = 'The boys will be home', a = at(L, 'home'), b = at(L, 'christmas');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#B9C4BE', bot: '#E2D8C0', cy: 100 });
    c4_rails(ctx, 960, t, 300);
    c4_train(ctx, lerp(1300, 1500, eio(win(lt, 0, 4))), 960, 0.85, { cars: 3, wave: true, moving: true });
    c4_cal(ctx, 1640, 300, 0.75, 'DECEMBER', 25, { year: '1914', col: '#4E6B48' });
    big(ctx, 'HOME BY', 620, 190, 130, pop(t, a - 0.1), { c: C.paper });
    big(ctx, 'CHRISTMAS', 620, 350, 150, pop(t, b - 0.1), { c: C.gold });
  }, { punch: 2.6 });
  fx('bell', at(L, 'christmas'), { gain: 0.4 }); fx('whoosh', at(L), { gain: 0.25 }); }

kitExport({ timeOffset: 659 });
