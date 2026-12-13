// ===== WW2 - Zorbly Explains (Part 2) — Chapter 7: Cat's Eyes and the Road East (October – December 1940) =====
// Built on kit.js. Our own script, drawings and jokes. Last chapter: the end card keeps the right 45% calm.
PH = __PH__;
DURATION = PH[PH.length - 1].e + 1.2;
chapterOpen('CHAPTER 7', "Cat's Eyes and the Road East", 'OCTOBER – DECEMBER 1940', { px: 84 });

// ---------------- chapter 7 helpers ----------------
function c7night(ctx, t, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, o.top || '#1a2129'); g.addColorStop(1, o.bot || '#2e3a45'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
  const r = H.rng(o.seed || 4); ctx.fillStyle = 'rgba(234,223,200,0.85)'; for (let i = 0; i < 70; i++) { ctx.globalAlpha = 0.2 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.6 + i * 1.3)); ctx.beginPath(); ctx.arc(r() * VW, r() * VH * 0.75, 1.5 + r() * 2.2, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
  if (o.moon !== false) { ctx.fillStyle = 'rgba(234,223,200,0.9)'; ctx.beginPath(); ctx.arc(o.mx || 1650, o.my || 170, 56, 0, TAU); ctx.fill(); }
}
// a newspaper front page (invented masthead); centre (x, y)
function c7news(ctx, x, y, s, rot, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); inkStyle(ctx, 7);
  ctx.fillStyle = 'rgba(42,42,42,0.25)'; rr(ctx, -380 + 14, -480 + 16, 760, 960, 6); ctx.fill();
  ctx.fillStyle = '#EFE6D0'; rr(ctx, -380, -480, 760, 960, 6); ctx.fill(); ctx.stroke();
  txt(ctx, o.mast || 'THE EVENING LAMP', 0, -420, 54, { f: F.fell, c: C.ink, ls: 4 }); ctx.fillStyle = C.ink; ctx.fillRect(-340, -380, 680, 6); ctx.fillRect(-340, -368, 680, 2);
  txt(ctx, o.date || 'NOVEMBER 1940 · ONE PENNY', 0, -345, 24, { f: F.fell, c: C.ink });
  if (o.h1) txt(ctx, o.h1, 0, -270, o.h1px || 78, { c: C.ink }); if (o.h2) txt(ctx, o.h2, 0, -180, o.h2px || 78, { c: C.red });
  // photo box
  ctx.fillStyle = '#C9C0AA'; ctx.fillRect(-320, -120, 330, 360); ctx.strokeRect(-320, -120, 330, 360);
  if (o.photo) { ctx.save(); ctx.beginPath(); ctx.rect(-320, -120, 330, 360); ctx.clip(); o.photo(); ctx.restore(); }
  ctx.strokeStyle = 'rgba(42,42,42,0.45)'; ctx.lineWidth = 6; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(40, -100 + i * 40); ctx.lineTo(330 - (i % 3) * 30, -100 + i * 40); ctx.stroke(); }
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-320, 290 + i * 40); ctx.lineTo(330 - (i % 2) * 60, 290 + i * 40); ctx.stroke(); }
  ctx.restore();
}
// our own cheerful carrot character (face, little arms), holding a torch if o.torch
function c7carrotGuy(ctx, x, y, s, t, o = {}) {
  carrot(ctx, x, y, s, Math.sin(t * 2) * 0.06);
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2) * 0.06); ctx.scale(s, s); inkStyle(ctx, 5);
  ctx.fillStyle = C.ink; for (const ex of [-10, 10]) { ctx.beginPath(); ctx.arc(ex, -28, 5, 0, TAU); ctx.fill(); }
  ctx.beginPath(); ctx.arc(0, -14, 9, 0.2, Math.PI - 0.2); ctx.stroke();
  ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(-48, -20 + Math.sin(t * 5) * 8); ctx.moveTo(18, 0); ctx.lineTo(48, -30); ctx.stroke();
  if (o.torch) { ctx.fillStyle = C.grey; ctx.save(); ctx.translate(52, -34); ctx.rotate(-0.5); rr(ctx, -8, -24, 16, 34, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(242,214,120,0.45)'; ctx.beginPath(); ctx.moveTo(-8, -24); ctx.lineTo(-60, -160); ctx.lineTo(60, -160); ctx.lineTo(8, -24); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
// a manila folder; title lines; p pop
function c7folder(ctx, x, y, s, p, o = {}) {
  if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * p, s * p); ctx.rotate((o.rot || -0.03) + Math.sin(NOW * 1.2) * 0.01); inkStyle(ctx, 8);
  ctx.fillStyle = 'rgba(42,42,42,0.25)'; rr(ctx, -300 + 12, -210 + 14, 600, 420, 12); ctx.fill();
  ctx.fillStyle = o.col || '#C9A86A'; ctx.beginPath(); ctx.moveTo(-300, -210); ctx.lineTo(-120, -210); ctx.lineTo(-90, -240); ctx.lineTo(60, -240); ctx.lineTo(90, -210); ctx.lineTo(300, -210); ctx.lineTo(300, 210); ctx.lineTo(-300, 210); ctx.closePath(); ctx.fill(); ctx.stroke();
  (o.title || []).forEach((l, i) => txt(ctx, l, 0, -120 + i * 90, i === 0 ? 50 : 80, { c: C.ink }));
  if (o.lines) { ctx.strokeStyle = 'rgba(42,42,42,0.4)'; ctx.lineWidth = 6; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-200, 60 + i * 40); ctx.lineTo(200 - i * 50, 60 + i * 40); ctx.stroke(); } }
  for (const [s2, q, col, yy, px] of o.stamps || []) if (q > 0) stamp(ctx, s2, 0, yy || 40, q, { px: px || 66, col: col || C.red, rot: -0.12 });
  ctx.restore();
}
// rain streaks
function c7rain(ctx, t, n = 120, a = 0.45) { const r = H.rng(17); ctx.save(); ctx.strokeStyle = `rgba(220,228,232,${a})`; ctx.lineWidth = 3; for (let i = 0; i < n; i++) { const sp = 900 + r() * 500, x0 = r() * (VW + 200), y = (r() * VH + t * sp) % (VH + 100) - 50, x = (x0 - t * 120 + VW * 10) % (VW + 200) - 100; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 36); ctx.stroke(); } ctx.restore(); }
// the 1940 board: which countries Germany had conquered (p values reveal them)
function c7board(t, ps, extra = {}) {
  const T = [['dnk', [9.5, 56], 4], ['nor', [10.7, 61], 13], ['nld', [5.3, 52.2], 3], ['bel', [4.5, 50.7], 3], ['lux', [6.1, 49.7], 1.5], ['occ', [2.3, 48.6], 9]];
  return Object.assign({ over: T.map(([k, f, r], i) => Object.assign({ k, col: '#5d6c7c', hatch: 'rgba(42,54,66,0.55)', p: ps[i], from: f, r }, k === 'occ' ? { parent: 'fra' } : {})), col: { ita: '#8a9a6a' } }, extra);
}
function c7vhand(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); inkStyle(ctx, 6); ctx.fillStyle = C.skin;
  ctx.save(); ctx.rotate(-0.22); rr(ctx, -16, -120, 30, 110, 15); ctx.fill(); ctx.stroke(); ctx.restore(); ctx.save(); ctx.rotate(0.22); rr(ctx, -14, -120, 30, 110, 15); ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }

const C7VX = 1108, C7VY = 505;
// ================= SCENES =================
// Battle of Britain over by end of October
{ const L = 'The Battle of Britain was officially over', a = at(L, 'over'), b = at(L, 'october');
  sc(L, (ctx, t, lt) => {
    const g = ctx.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, '#6f8090'); g.addColorStop(0.75, '#D9A07A'); g.addColorStop(1, '#E8C29A'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    ctx.fillStyle = '#5d6b5a'; ctx.beginPath(); ctx.moveTo(0, 900); ctx.quadraticCurveTo(960, 840, VW, 910); ctx.lineTo(VW, VH); ctx.lineTo(0, VH); ctx.fill();
    fighter(ctx, 300 + lt * 120, 620 - lt * 30, 1.0, { kind: 'spit', rot: -0.08 });
    // calendar
    ctx.save(); ctx.translate(1450, 520); ctx.rotate(0.04); inkStyle(ctx, 8); ctx.fillStyle = C.paper; rr(ctx, -220, -230, 440, 460, 14); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.brick; rr(ctx, -220, -230, 440, 110, 14); ctx.fill(); ctx.stroke(); txt(ctx, 'OCTOBER', 0, -174, 60, { c: C.white }); txt(ctx, '31', 0, 40, 200, { c: C.ink }); ctx.restore();
    big(ctx, 'BATTLE OF BRITAIN', 700, 170, 110, pop(lt, 0.15), { c: C.paper });
    stamp(ctx, 'OVER', 1450, 560, win(t, a - 0.1, a + 0.15), { px: 120 });
    txt(ctx, '1940', 1450, 840, 60, { f: F.fell, c: C.ink, a: win(t, b - 0.2, b + 0.2) });
  });
  fx('whoosh', at(L) + 0.2, { gain: 0.25, dur: 1.2 }); fx('stamp', a - 0.1, { gain: 0.5 }); }
// Losses as calm tallies
{ const L = 'Germany had lost close to two thousand aircraft.', a = at(L, 'two'), b = at(L, 'thousand', 1), c0 = at(L, 'fighter');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#C9C3B0', '#A89F8A');
    inkStyle(ctx, 8); ctx.fillStyle = C.paper; rr(ctx, 80, 150, 840, 780, 18); ctx.fill(); ctx.stroke(); rr(ctx, 1000, 150, 840, 780, 18); ctx.fill(); ctx.stroke();
    txt(ctx, 'GERMAN AIR FORCE', 500, 230, 50, { c: C.slate }); txt(ctx, 'RAF FIGHTER COMMAND', 1420, 230, 50, { c: C.dusk });
    if (t < a - 0.2) txt(ctx, '?', 500, 560, 220, { c: C.slateL, a: pop(lt, 0.2) }); if (t < b - 0.5) txt(ctx, '?', 1420, 560, 220, { c: C.duskL, a: pop(lt, 0.4) });
    const n1 = Math.round(2000 * eout(clamp((t - a + 0.1) / 1.4))); if (t > a - 0.2) { bigCounter(ctx, 500, 380, n1, 140, { c: C.slate, pre: '~' }); txt(ctx, 'aircraft lost', 500, 490, 50, { f: F.kal, w: 700 }); for (let i = 0; i < Math.round(20 * n1 / 2000); i++) fighter(ctx, 190 + (i % 5) * 160, 600 + Math.floor(i / 5) * 80, 0.3, { col: '#8a949c', kind: 'bomber' }); }
    const n2 = Math.round(1000 * eout(clamp((t - b + 0.4) / 1.0))); if (t > c0 - 0.2) { txt(ctx, 'aircraft lost', 1420, 490, 50, { f: F.kal, w: 700 }); if (t > b - 0.5) { bigCounter(ctx, 1420, 380, n2, 140, { c: C.dusk, pre: '~' }); for (let i = 0; i < Math.round(10 * n2 / 1000); i++) fighter(ctx, 1110 + (i % 5) * 160, 600 + Math.floor(i / 5) * 80, 0.3, { col: '#9aa490', roundel: false }); } }
  });
  for (let i = 0; i < 6; i++) fx('count', a + i * 0.22, { gain: 0.15, minor: true }); for (let i = 0; i < 4; i++) fx('count', b - 0.4 + i * 0.22, { gain: 0.15, minor: true }); }
// sombre: 544 RAF aircrew killed
{ const L = 'Five hundred and forty four RAF', o0 = at(L);
  sc(L, (ctx, t, lt) => sombre(ctx, lt, [{ s: '544', px: 190, at: at(L, 'five') - o0 + 0.3, c: C.paper }, { s: 'RAF Fighter Command aircrew killed', px: 62, at: at(L, 'aircrew') - o0, c: C.slateL, f: F.fell }], { y: 400 }), { quiet: true, nopush: true }); }
// sombre: thousands of German airmen
{ const L = 'And thousands of German airmen', o0 = at(L);
  sc(L, (ctx, t, lt) => sombre(ctx, lt, [{ s: 'THOUSANDS', px: 150, at: at(L, 'thousands') - o0, c: C.paper }, { s: 'of German airmen killed or captured', px: 62, at: at(L, 'killed') - o0, c: C.slateL, f: F.fell }], { y: 420 }), { quiet: true, nopush: true }); }
// Bombing moves to the night
{ const L = "But the bombing didn't stop.", a = at(L, 'night'), b = at(L, 'moved');
  sc(L, (ctx, t, lt) => {
    const k = eio(win(t, b - 0.4, a + 0.4));
    const g = ctx.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, hexmix('#A9BCC4', '#1a2129', k)); g.addColorStop(1, hexmix('#E2D8C0', '#33404b', k)); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    // sun sinking, moon rising
    ctx.fillStyle = '#F2C66B'; ctx.beginPath(); ctx.arc(400, lerp(260, 1100, k), 80, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(234,223,200,0.95)'; ctx.beginPath(); ctx.arc(1550, lerp(1150, 200, k), 60, 0, TAU); ctx.fill();
    if (k > 0.5) { const r = H.rng(3); ctx.fillStyle = C.paper; for (let i = 0; i < 40; i++) { ctx.globalAlpha = (k - 0.5) * 1.6 * (0.5 + 0.5 * Math.sin(t * 2 + i)); ctx.beginPath(); ctx.arc(r() * VW, r() * 600, 2, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }
    for (let i = 0; i < 4; i++) fighter(ctx, 1700 - lt * 70 - i * 230, 300 + i * 60, 0.55, { col: hexmix(LUFT, '#151a1f', k), kind: 'bomber', flip: true });
    londonSky(ctx, 900, hexmix('#7d8580', '#12161a', k), { lit: k > 0.6 }); ctx.fillStyle = hexmix('#7d8580', '#12161a', k); ctx.fillRect(0, 900, VW, 180);
    big(ctx, 'DAY', 600, 160, 110, k < 0.5 ? pop(lt, 0.15) : 0, { c: C.paper }); big(ctx, '→ NIGHT', 1000, 160, 110, pop(t, a - 0.1), { c: C.gold });
  });
  fx('whoosh', b - 0.4, { gain: 0.3, dur: 1.4 }); }
// At night, fighters can't see the bombers
{ const L = 'And at night, fighters had a problem.', a = at(L, 'couldnt'), b = at(L, 'problem');
  sc(L, (ctx, t, lt) => {
    c7night(ctx, t, { top: '#0f1419', bot: '#1d252d', moon: false });
    // the bomber, barely visible
    ctx.save(); ctx.globalAlpha = 0.18 + 0.06 * Math.sin(t * 2); fighter(ctx, 1450 + Math.sin(t * 0.7) * 60, 300, 0.9, { col: '#2a3036', kind: 'bomber', flip: true }); ctx.restore();
    // our fighter and the squinting pilot
    fighter(ctx, 620, 700, 2.4, { kind: 'spit', col: '#3d4640', rot: -0.03 });
    PX(ctx, 'rafp', 640, 980, 1.5, { mouth: 'wavy', brows: 'worry', armR: 2.3, look: 1, noShadow: true, sweat: t > a }, t);
    for (let i = 0; i < 3; i++) txt(ctx, '?', 1150 + i * 120, 360 - Math.abs(Math.sin(t * 3 + i)) * 30, 120, { c: C.gold, a: win(t, b - 0.1, b + 0.3) });
    big(ctx, "CAN'T SEE A THING", 1300, 900, 100, pop(t, a), { c: C.paper });
  });
  fx('pop', b, { gain: 0.3 }); fx('error', a, { gain: 0.25 }); }
// Radar sets inside night fighters (cutaway)
{ const L = 'So Britain started fitting small radar sets', a = at(L, 'radar'), b = at(L, 'fitting');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#3a4854', '#27313B');
    // hangar floor
    ctx.fillStyle = '#4a4f52'; ctx.fillRect(0, 860, VW, 220);
    plane(ctx, 960, 560, 3.4, '#3d4640', 0, { windows: '#2a3036' });
    // cutaway panel with the glowing radar screen
    const k = eout(win(t, b - 0.3, b + 0.5)); ctx.save(); ctx.translate(900, 520); ctx.scale(k, k); inkStyle(ctx, 8); ctx.fillStyle = '#1d2226'; rr(ctx, -230, -150, 460, 300, 20); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#5c6268'; rr(ctx, -190, -120, 380, 240, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1f3a2a'; ctx.beginPath(); ctx.arc(-50, 0, 95, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(140,230,150,0.35)'; ctx.lineWidth = 3; for (const rr_ of [30, 60, 90]) { ctx.beginPath(); ctx.arc(-50, 0, rr_, 0, TAU); ctx.stroke(); }
    const sw = t * 2.2; ctx.strokeStyle = 'rgba(160,250,170,0.9)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(-50 + Math.cos(sw) * 90, Math.sin(sw) * 90); ctx.stroke();
    const bl = 0.5 + 0.5 * Math.sin(t * 4); ctx.fillStyle = `rgba(170,255,180,${0.4 + 0.6 * bl})`; ctx.beginPath(); ctx.arc(-10, -40, 12, 0, TAU); ctx.fill();
    ctx.fillStyle = C.gold; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(120, -60 + i * 60, 16, 0, TAU); ctx.fill(); ctx.stroke(); }
    ctx.restore();
    // mechanic with a spanner
    const sp = Math.sin(t * 6) * 0.3; PX(ctx, 'civ', 1500, 1040, 1.4, { mouth: 'grit', brows: 'flat', armL: 1.6 + sp, dir: -1, look: -1, outfit: '#5a6a7e' }, t);
    big(ctx, 'AIRBORNE RADAR', 960, 170, 110, pop(t, a), { c: C.gold });
    cap(ctx, 'small enough to fit in a plane', win(t, a + 0.6, a + 1.0));
  });
  fx('key', b, { gain: 0.3 }); fx('blip', a, { gain: 0.35 }); fx('blip', a + 0.9, { gain: 0.25, minor: true }); }
// The newspapers start telling a story
{ const L = 'And then the newspapers started telling a story.', a = at(L, 'newspapers');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#55606b', '#3b4650');
    // printing press rollers
    inkStyle(ctx, 9); for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(380, 300 + i * 230); ctx.fillStyle = '#6f7378'; ctx.beginPath(); ctx.arc(0, 0, 100, 0, TAU); ctx.fill(); ctx.stroke(); ctx.rotate(t * 6 * (i % 2 ? -1 : 1)); ctx.lineWidth = 8; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(k * Math.PI / 2) * 90, Math.sin(k * Math.PI / 2) * 90); ctx.stroke(); } ctx.restore(); }
    // sheets streaming out
    for (let i = 0; i < 6; i++) { const ph = (lt * 0.6 + i / 6) % 1; c7news(ctx, lerp(500, 2100, ph), 540 + Math.sin(i * 2 + ph * 4) * 120, 0.35, ph * 2 + i, { h1: 'EXTRA', h2: '' }); }
    // the big one spinning in
    const k = eout(win(t, a - 0.2, a + 0.6)); c7news(ctx, 1250, 540, 0.85 * k + 0.001, (1 - k) * 6, { h1: 'NIGHT HERO', h2: '...?' });
  });
  fx('roller', at(L), { gain: 0.3, dur: 1.5 }); fx('whoosh', a - 0.2, { gain: 0.4, dur: 0.6 }); fx('paper', a + 0.4, { gain: 0.4 }); }
// John Cunningham shooting down bombers in the dark
{ const L = 'A night fighter pilot called John Cunningham', a = at(L, 'cunningham'), b = at(L, 'shooting');
  sc(L, (ctx, t, lt) => {
    c7night(ctx, t, { top: '#2a3440', bot: '#4a5662', moon: false });
    ctx.fillStyle = '#3a443a'; ctx.fillRect(0, 880, VW, 200);
    plane(ctx, 1250, 640, 2.4, '#3d4640', 0, { windows: '#2a3036' });
    // kill tally painted on the nose
    const n = Math.min(6, Math.max(0, Math.floor((t - b + 0.2) / 0.3) + 1)); for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(1380 + i * 80, 560); ctx.scale(0.26, 0.26); plane(ctx, 0, 0, 1, C.paper, 0, { lw: 0 }); ctx.restore(); }
    PX(ctx, 'cun', 520, 1040, 1.9, { mouth: 'smile', brows: 'up', armR: 'hip', look: 1 }, t);
    if (t > a - 0.2) tag(ctx, 'JOHN CUNNINGHAM', 520, 1010, { px: 46, col: '#4d5f78' });
    big(ctx, 'NIGHT FIGHTER ACE', 1250, 220, 90, pop(t, b), { c: C.gold });
  });
  fx('pop', a, { gain: 0.3 }); for (let i = 0; i < 5; i++) fx('tick', at(L, 'shooting') + i * 0.3, { gain: 0.3, minor: true }); }
// His nickname was Cat's Eyes (front page)
{ const L = "His nickname was Cat's Eyes.", a = at(L, 'cats');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#2a3440', '#1a2129');
    const k = eout(win(lt, 0, 0.5));
    c7news(ctx, 820, 540, 1.0 * k + 0.001, (1 - k) * 5 - 0.03, { h1: "CAT'S EYES", h2: 'CUNNINGHAM', h2px: 76, photo: () => { ctx.fillStyle = '#3a4854'; ctx.fillRect(-320, -120, 330, 360); PX(ctx, 'cun', -155, 330, 1.05, { mouth: 'smile', brows: 'up', noShadow: true, bob: 0 }, t); } });
    // a pair of glowing cat eyes
    const e = win(t, a - 0.1, a + 0.3); if (e > 0) { const bl = Math.abs(Math.sin(t * 0.9)) > 0.06 ? 1 : 0.1; for (const ex of [1450, 1640]) { ctx.save(); ctx.globalAlpha = e; ctx.fillStyle = '#E8D06A'; ctx.beginPath(); ctx.ellipse(ex, 470, 80, 56 * bl, 0, 0, TAU); ctx.fill(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(ex, 470, 14, 50 * bl, 0, 0, TAU); ctx.fill(); ctx.restore(); } }
  }, { punch: a - at(L) + 0.2 });
  fx('paper', at(L), { gain: 0.4 }); fx('sparkle', a, { gain: 0.3 }); }
// His secret: carrots
{ const L = 'And his secret, the papers said, was carrots.', a = at(L, 'carrots'), b = at(L, 'secret');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#D8CDB2', '#B7A88A');
    PX(ctx, 'cun', 560, 1080, 2.2, { mouth: t > a + 0.3 ? 'grin' : 'smirk', brows: 'up', armR: t > a ? 1.9 : 'down', look: 1 }, t);
    big(ctx, 'THE SECRET:', 1350, 220, 110, pop(t, b), { c: C.paper });
    const p = pop(t, a - 0.1); if (p > 0) { ctx.save(); ctx.translate(1350, 600); ctx.scale(p, p); carrot(ctx, 0, 0, 2.6, 0.5 + Math.sin(t * 3) * 0.1); ctx.restore(); }
    if (t > a + 0.4) { const ch = Math.floor(t * 6) % 2; txt(ctx, 'CRUNCH', 980 + ch * 6, 380, 60, { c: C.dusk, st: C.ink, sw: 10, rot: -0.1 }); }
  }, { punch: a - at(L) + 0.2 });
  fx('pop', a - 0.1, { gain: 0.45 }); fx('slap', a + 0.4, { gain: 0.3 }); }
// Lots and lots of carrots
{ const L = 'Lots and lots of carrots.';
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#B9C4BE', '#E2D8C0');
    const h = eout(clamp(lt / 1.8)) * 360;
    PX(ctx, 'cun', 960, 1080, 1.8, { mouth: 'o', brows: 'up', eyes: 'wide', armR: 'up', armL: 'up' }, t);
    // the pile
    ctx.fillStyle = '#C9772F'; inkStyle(ctx, 6); ctx.beginPath(); ctx.moveTo(0, VH); ctx.quadraticCurveTo(960, VH - h * 2, VW, VH); ctx.closePath(); ctx.fill(); ctx.stroke();
    const r = H.rng(9); for (let i = 0; i < 40; i++) { const x = r() * VW, top = VH - h * 2 * (1 - Math.pow((x - 960) / 960, 2)) * 0.5; carrot(ctx, x, top + 30 + r() * 80, 0.6, r() * 6); }
    for (let i = 0; i < 28; i++) { const sp = 500 + r() * 400, x = r() * VW, y = ((r() * VH + lt * sp) % (VH + 200)) - 150; carrot(ctx, x, y, 0.7, r() * 6 + lt * 3); }
  });
  fx('slap', at(L) + 0.2, { gain: 0.3 }); for (let i = 0; i < 6; i++) fx('pop', at(L) + 0.3 + i * 0.25, { gain: 0.15, minor: true }); }
// The government loved it: our own carrot poster
{ const L = 'The government loved it.', a = at(L, 'loved'), c = at(L, 'carrots');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9AE97', '#7f735c', { fy: 860, stripes: true });
    ctx.save(); ctx.translate(1180, 450); ctx.rotate(-0.02); inkStyle(ctx, 9); ctx.fillStyle = 'rgba(42,42,42,0.25)'; rr(ctx, -330 + 14, -380 + 16, 660, 760, 10); ctx.fill(); ctx.fillStyle = '#2c3a4a'; rr(ctx, -330, -380, 660, 760, 10); ctx.fill(); ctx.stroke();
    txt(ctx, 'EAT CARROTS', 0, -300, 84, { c: '#F2B84B', st: C.ink, sw: 12 });
    for (let i = 0; i < 12; i++) { ctx.fillStyle = 'rgba(234,223,200,0.7)'; ctx.beginPath(); ctx.arc(-280 + (i * 97) % 560, -200 + (i * 53) % 330, 3, 0, TAU); ctx.fill(); }
    c7carrotGuy(ctx, 0, 60, 2.2, t, { torch: true });
    txt(ctx, 'SEE IN THE DARK', 0, 310, 70, { c: C.paper, st: C.ink, sw: 10 }); ctx.restore();
    PX(ctx, 'min', 430, 1060, 1.8, { mouth: 'grin', brows: 'up', armR: t > a ? 'cheer' : 'hip', look: 1 }, t);
    if (t > c - 0.3) { inkStyle(ctx, 6); for (let i = 0; i < 5; i++) carrot(ctx, 200 + i * 70, 1010 - (i % 2) * 20, 0.55, 1.4 + i * 0.1); txt(ctx, 'plenty of these', 340, 930, 40, { f: F.kal, w: 700, a: win(t, c - 0.2, c + 0.2) }); }
  });
  fx('pop', a, { gain: 0.35 }); fx('success', a + 0.2, { gain: 0.25 }); }
// ... and the story helped keep the radar quiet
{ const L = 'The government loved it.', s0 = at(L, 'and'), a = at(L, 'radar'), b = at(L, 'quiet');
  sc(s0, (ctx, t, lt) => {
    flatBg(ctx, '#55606b', '#3b4650');
    // SECRET folder sliding behind a giant carrot
    const k = eio(win(t, s0 + 0.2, a + 0.2));
    c7folder(ctx, lerp(1450, 960, k), 560, 1.1, 1, { title: ['RADAR', 'SECRET'], col: '#C9A86A', rot: 0.05 });
    { const ca = 0.04 + Math.sin(t * 1.5) * 0.02; carrot(ctx, 960, 640, 4.2, ca);
      // the carrot looks innocent
      ctx.save(); ctx.translate(960, 640); ctx.rotate(ca); ctx.scale(4.2, 4.2); ctx.fillStyle = C.ink; for (const ex of [-9, 9]) { ctx.beginPath(); ctx.arc(ex, -38, 3.2, 0, TAU); ctx.fill(); } ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-8, -20); ctx.lineTo(8, -21); ctx.stroke(); ctx.restore(); }
    if (t > b - 0.2) { txt(ctx, 'shh.', 1300, 330, 90, { f: F.kal, w: 700, c: C.paper, a: win(t, b - 0.2, b + 0.2) }); }
    big(ctx, 'COVER STORY', 960, 150, 110, pop(lt, 0.2), { c: C.gold });
  });
  fx('whoosh', s0 + 0.2, { gain: 0.3, dur: 1 }); fx('blip', b, { gain: 0.2 }); }
// Does it work? No.
{ const L = 'Does it work? No.', a = at(L, 'no'), b = at(L, 'vision');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#D8CDB2', '#B7A88A');
    carrot(ctx, 360, 520, 2.4, 0.4 + Math.sin(t * 2) * 0.05);
    txt(ctx, '+', 640, 520, 160, { c: C.ink });
    // an eye
    ctx.save(); ctx.translate(920, 520); inkStyle(ctx, 9); ctx.fillStyle = C.white; ctx.beginPath(); ctx.moveTo(-170, 0); ctx.quadraticCurveTo(0, -150, 170, 0); ctx.quadraticCurveTo(0, 150, -170, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(Math.sin(t * 1.5) * 20, 0, 60, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(Math.sin(t * 1.5) * 20, 0, 26, 0, TAU); ctx.fill(); ctx.restore();
    txt(ctx, '=', 1180, 520, 160, { c: C.ink });
    txt(ctx, 'NIGHT', 1530, 460, 100, { c: C.slate }); txt(ctx, 'VISION?', 1530, 580, 100, { c: C.slate });
    cross(ctx, 1530, 520, 230, win(t, a - 0.05, a + 0.4));
    big(ctx, 'NOPE.', 960, 900, 150, pop(t, a), { c: C.red });
    big(ctx, 'DOES IT WORK?', 960, 150, 100, pop(lt, 0.1), { c: C.paper });
  }, { punch: a - at(L) + 0.2 });
  fx('error', a, { gain: 0.45 }); fx('stroke', a, { material: 'marker', gain: 0.4, dur: 0.4 }); }
// Historians doubt the Germans fell for it
{ const L = 'And historians doubt the Germans', a = at(L, 'doubt'), b = at(L, 'germans');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#8E8676', '#5f574a', { fy: 860, stripes: true });
    PX(ctx, 'gen', 640, 1060, 2.0, { mouth: 'flat', brows: 'angry', armR: 1.3, armL: 1.1, look: 1 }, t);
    c7news(ctx, 1250, 520, 0.62, 0.06 + Math.sin(t * 1.2) * 0.02, { h1: "CAT'S EYES", h2: 'CUNNINGHAM', h2px: 76 });
    // magnifying glass
    const mx = 1200 + Math.sin(t * 1.3) * 80, my = 420 + Math.cos(t * 1.1) * 40; inkStyle(ctx, 10); ctx.strokeStyle = C.ink; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(mx + 80, my + 80); ctx.lineTo(mx + 200, my + 200); ctx.stroke(); ctx.fillStyle = 'rgba(191,208,210,0.35)'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(mx, my, 110, 0, TAU); ctx.fill(); ctx.stroke();
    stamp(ctx, 'UNCONVINCED', 1250, 880, win(t, a - 0.1, a + 0.15), { px: 80, col: C.slate });
    if (t > b - 0.2) tag(ctx, 'GERMAN INTELLIGENCE', 640, 1010, { px: 38, col: C.slate });
  });
  fx('stamp', a - 0.1, { gain: 0.45 }); fx('paper', at(L), { gain: 0.3 }); }
// But a lot of grandparents did
{ const L = 'But a lot of grandparents did.', a = at(L, 'did'), b = at(L, 'parents');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#C9B79A', '#8a7660', { fy: 860, win: 1500, panel: '#b3a283' });
    desk(ctx, 1000, 1000, 760, 140, '#8a6d45');
    // plate of carrots pushed toward the kid
    const push = Math.sin(t * 3) * 20; ctx.save(); ctx.translate(1000 + push, 850); inkStyle(ctx, 6); ctx.fillStyle = C.white; ctx.beginPath(); ctx.ellipse(0, 0, 150, 34, 0, 0, TAU); ctx.fill(); ctx.stroke(); for (let i = 0; i < 5; i++) carrot(ctx, -80 + i * 40, -20, 0.5, 1.5 + i * 0.15); ctx.restore();
    PX(ctx, 'civ2', 560, 1060, 1.8, { hairCol: '#d8d2c6', glasses: true, mouth: 'grin', brows: 'up', armR: 1.3, look: 1, outfit: '#7b6a63' }, t);
    PX(ctx, 'kid', 1450, 1060, 1.6, { mouth: 'wavy', brows: 'worry', sweat: true, dir: -1, look: -1, armL: 'shrug' }, t);
    bubble(ctx, "Eat up! You'll see\nin the dark!", 700, 260, 600, 420, pop(t, a - 0.2), { px: 54 });
    if (t > b - 0.3) txt(ctx, '(said every gran, ever)', 1400, 110, 44, { f: F.kal, w: 700, a: win(t, b - 0.3, b + 0.1) });
  });
  fx('pop', a - 0.2, { gain: 0.35 }); }
// THE BOARD at the end of 1940
{ const L = "So, here's the board at the end of 1940.", a = at(L, 'board');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 8, lat: 52, z: 24 }, { lon: 8, lat: 53.5, z: 27 }, () => ({ labels: ['ger', 'gbr', 'fra', 'ita', 'ussr', 'esp', 'swe'], cities: ['berlin', 'london'] }));
    // board-game frame
    inkStyle(ctx, 12); ctx.fillStyle = '#6b4a2f'; ctx.beginPath(); ctx.rect(0, 0, VW, VH); ctx.rect(60, 60, VW - 120, VH - 120); ctx.fill('evenodd'); ctx.strokeRect(60, 60, VW - 120, VH - 120);
    const p = pop(t, a - 0.1); if (p > 0) { ctx.save(); ctx.translate(960, 180); ctx.scale(p, p); inkStyle(ctx, 8); ctx.fillStyle = C.paper; rr(ctx, -420, -70, 840, 140, 14); ctx.fill(); ctx.stroke(); txt(ctx, 'THE BOARD · END OF 1940', 0, 4, 56, { c: C.ink }); ctx.restore(); }
  });
  fx('slap', a, { gain: 0.4 }); }
// Germany had conquered: Denmark, Norway, Netherlands, Belgium, Luxembourg, France
{ const L = 'In eight months, Germany had conquered', W = ['denmark', 'norway', 'netherlands', 'belgium', 'luxembourg', 'france'].map((w) => at(L, w)), m = at(L, 'eight');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 8, lat: 53.5, z: 27 }, { lon: 6, lat: 54, z: 25 }, () => c7board(t, W.map((w) => win(t, w - 0.15, w + 0.5)), { labels: ['ger', 'gbr', 'ita', 'swe', 'esp', 'ussr'], cities: ['berlin'] }));
    big(ctx, '8 MONTHS', 960, 160, 100, pop(t, m), { c: C.paper });
    const names = ['DENMARK', 'NORWAY', 'NETHERLANDS', 'BELGIUM', 'LUXEMBOURG', 'FRANCE']; names.forEach((n, i) => { const p = pop(t, W[i] - 0.1); if (p > 0) { ctx.save(); ctx.translate(1660, 330 + i * 92); ctx.scale(p, p); tag(ctx, n, 0, 0, { px: 36, col: C.slate }); ctx.restore(); } });
  });
  W.forEach((w) => fx('stamp', w - 0.1, { gain: 0.25 })); }
// From the Arctic to the Pyrenees
{ const L = 'From the Arctic to the Pyrenees', a = at(L, 'arctic'), b = at(L, 'pyrenees'), c = at(L, 'ruled');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 6, lat: 54, z: 25 }, { lon: 6, lat: 57.5, z: 19 }, () => c7board(t, [1, 1, 1, 1, 1, 1], { labels: ['ger', 'gbr', 'ita', 'swe', 'esp'] }), (cam) => {
      const A = proj(cam, 23, 70.2), P = proj(cam, 0.5, 42.7);
      if (t > a - 0.2) { const q = pop(t, a - 0.1); ctx.save(); ctx.translate(A[0], A[1]); ctx.scale(q, q); tag(ctx, 'THE ARCTIC', 0, -10, { px: 40, col: C.ice, fc: C.ink }); ctx.restore(); }
      if (t > b - 0.2) { const q = pop(t, b - 0.1); ctx.save(); ctx.translate(P[0], P[1]); ctx.scale(q, q); tag(ctx, 'THE PYRENEES', 0, 40, { px: 40, col: C.brick }); ctx.restore(); }
      const k = eout(win(t, a, b + 0.3)); if (k > 0) { ctx.save(); ctx.strokeStyle = C.gold; ctx.lineWidth = 12; ctx.setLineDash([26, 18]); ctx.beginPath(); ctx.moveTo(A[0], A[1] + 30); ctx.lineTo(lerp(A[0], P[0], k), lerp(A[1] + 30, P[1], k)); ctx.stroke(); ctx.restore(); }
    });
    big(ctx, "HITLER'S EUROPE", 1400, 940, 90, pop(t, c), { c: C.paper });
  });
  fx('pop', a - 0.1, { gain: 0.3 }); fx('pop', b - 0.1, { gain: 0.3 }); fx('stroke', a, { material: 'marker', gain: 0.35, dur: 1.2 }); }
// The Tripartite Pact
{ const L = 'And in September, Germany, Italy and Japan', g = at(L, 'germany'), i_ = at(L, 'italy'), j = at(L, 'japan'), s_ = at(L, 'signed');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#9B9384', '#6f675a', { fy: 860, stripes: true });
    const F3 = [[g, C.slate, 'GERMANY', 440], [i_, '#8a9a6a', 'ITALY', 960], [j, C.paper, 'JAPAN', 1480]];
    for (const [w, col, n, x] of F3) { const p = pop(t, w - 0.1); if (p <= 0) continue; ctx.save(); ctx.translate(x, 820); ctx.scale(p, p); flag(ctx, -120, 0, col, 1.15, t); ctx.restore(); tag(ctx, n, x, 900, { px: 44, col: C.ink }); }
    // the pact sheet with three signatures
    { const p = pop(lt, 0.1); sheet(ctx, 960, 200, 560, 230, { k: p, title: ['THE PACT'], tpx: 52, pad: 30, rot: -0.02 }); ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; for (let q = 0; q < 3; q++) { const w = win(t, s_ + q * 0.35, s_ + q * 0.35 + 0.3); if (w <= 0) continue; ctx.beginPath(); for (let u = 0; u <= w; u += 0.05) { const x = 760 + q * 150 + u * 110, y = 250 + Math.sin(u * 18 + q) * 10; u ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } ctx.restore(); }
    chip(ctx, 'SEPTEMBER 1940', win(lt, 0.2, 0.6), { col: C.slate, y: 960 });
    txt(ctx, 'stand together', 1300, 1000, 50, { f: F.kal, w: 700, c: C.paper, st: C.ink, sw: 8, a: win(t, at(L, 'stand') - 0.2, at(L, 'stand') + 0.2) });
  });
  [g, i_, j].forEach((w) => fx('pop', w - 0.1, { gain: 0.3 })); fx('stroke', s_, { material: 'pen', gain: 0.4, dur: 1.0 }); }
// But one country was still fighting
{ const L = 'But one country was still fighting.', a = at(L, 'fighting'), b = at(L, 'one');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 4, lat: 52.5, z: 34 }, { lon: 0, lat: 53, z: 48 }, () => c7board(t, [1, 1, 1, 1, 1, 1], { labels: ['gbr', 'ger', 'fra'] }), (cam) => {
      const [x, y] = proj(cam, -2, 53.5); const k = win(t, b - 0.1, b + 0.4); for (let i = 0; i < 2; i++) { const ph = (t * 0.7 + i / 2) % 1; ctx.strokeStyle = `rgba(201,119,75,${k * (1 - ph)})`; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(x, y, 160 + ph * 220, 0, TAU); ctx.stroke(); }
    });
    big(ctx, 'STILL FIGHTING', 960, 940, 110, pop(t, a), { c: C.dusk });
  });
  fx('ding', b, { gain: 0.3, f: 'D5' }); fx('thud', a, { gain: 0.35, f: 70 }); }
// And it was still there: Churchill, V sign, in the rain
{ const L = 'And it was still there.', a = at(L, 'there');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#6d7880', '#9aa3a6'); londonSky(ctx, 880, '#4d565c', { clock: true }); ctx.fillStyle = '#4d565c'; ctx.fillRect(0, 880, VW, 200);
    PX(ctx, 'chu', 760, 1080, 2.2, { mouth: 'smirk', brows: 'angry', cigar: true, armR: 2.15, look: 1 }, t);
    // (V hand placed by test)
    c7vhand(ctx, C7VX + Math.sin(t * 2) * 3, C7VY, 1.25, 0.25);
    c7rain(ctx, t, 140, 0.5);
    big(ctx, 'STILL HERE.', 1450, 220, 130, pop(t, a - 0.1), { c: C.paper });
  }, { punch: a - at(L) + 0.2 });
  fx('impact', a, { gain: 0.35 }); }
// USA not in the war
{ const L = 'Across the Atlantic, the United States', a = at(L, 'united'), b = at(L, 'wasnt');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#A9BCC4', bot: '#DCD5C0' }); sea(ctx, 640, t);
    // America shore (left) and Europe (right, faint)
    inkStyle(ctx, 7); ctx.fillStyle = '#9aa77a'; ctx.beginPath(); ctx.moveTo(0, 600); ctx.lineTo(520, 610); ctx.quadraticCurveTo(620, 760, 560, VH); ctx.lineTo(0, VH); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(154,167,122,0.6)'; ctx.beginPath(); ctx.moveTo(VW, 620); ctx.lineTo(1780, 630); ctx.lineTo(1720, 700); ctx.lineTo(VW, 720); ctx.closePath(); ctx.fill();
    PX(ctx, 'roo', 320, 1040, 1.5, { mouth: 'smile', brows: 'up', armR: 'hip', look: 1 }, t);
    tag(ctx, 'USA', 320, 380, { px: 50, col: '#3f5a8a' }); tag(ctx, 'EUROPE', 1760, 560, { px: 40, col: C.slate });
    // a sign on the shore
    ctx.save(); ctx.translate(560, 820); ctx.rotate(0.05 + Math.sin(t) * 0.02); inkStyle(ctx, 7); ctx.fillStyle = '#6b5a45'; ctx.fillRect(-10, -40, 20, 220); ctx.strokeRect(-10, -40, 20, 220); ctx.fillStyle = C.paper; rr(ctx, -150, -150, 300, 120, 10); ctx.fill(); ctx.stroke(); txt(ctx, 'NOT AT WAR', 0, -88, 40, { c: C.ink }); ctx.restore();
    big(ctx, 'THE ATLANTIC', 1150, 420, 90, pop(lt, 0.2), { c: C.white });
    if (t > a - 0.2) tag(ctx, 'PRESIDENT ROOSEVELT', 320, 1010, { px: 34, col: C.ink });
    txt(ctx, '(yet)', 790, 720, 44, { f: F.kal, w: 700, a: win(t, b + 0.3, b + 0.7) });
  });
  fx('whoosh', at(L) + 0.2, { gain: 0.25, dur: 1 }); fx('pop', b, { gain: 0.3 }); }
// Roosevelt sending help: old destroyers
{ const L = 'But President Roosevelt was sending more and more help', a = at(L, 'help'), b = at(L, 'sending');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#A9BCC4', bot: '#DCD5C0' }); sea(ctx, 560, t);
    for (let i = 0; i < 6; i++) { const x = ((lt * 110 + i * 360) % 2300) - 250, y = 680 + (i % 2) * 150; ship(ctx, x, y, 0.55, { col: '#6b7078', deck: '#848a90', flag: '#3f5a8a' }); ctx.save(); ctx.translate(x + 40, y - 60); inkStyle(ctx, 5); ctx.fillStyle = '#B08A5A'; ctx.fillRect(-36, -30, 72, 40); ctx.strokeRect(-36, -30, 72, 40); txt(ctx, 'HELP', 0, -8, 22, { c: C.ink }); ctx.restore(); }
    PX(ctx, 'roo', 220, 1080, 1.4, { mouth: 'grin', brows: 'up', armR: 'wave', waveR: true, look: 1 }, t);
    big(ctx, '50 OLD DESTROYERS', 1150, 200, 100, pop(t, b), { c: C.paper });
    big(ctx, '+ MORE HELP', 1350, 1000, 80, pop(t, a - 0.1), { c: C.gold });
    cap(ctx, 'September 1940: old US warships, swapped for bases', win(t, b + 0.5, b + 0.9), { y: 330 });
  });
  fx('whoosh', b, { gain: 0.25, dur: 1.2 }); fx('ding', a, { gain: 0.3, f: 'G5' }); }
// Mussolini: eager to show he didn't need Hitler; invades Egypt and Greece
{ const L = 'And Mussolini, eager to show', h = at(L, 'hitler'), e = at('had just invaded Egypt', 'egypt'), g = at('had just invaded Egypt', 'greece');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#B9C9CF', bot: '#E8DCC0' }); ctx.fillStyle = '#C9B07A'; ctx.fillRect(0, 860, VW, 220);
    const sx = 760 + Math.sin(t * 2) * 30;
    PX(ctx, 'mus', sx, 1060, 2.0, { mouth: 'smirk', brows: 'up', armR: 'hip', armL: 'hip', walk: true, tilt: -0.08, look: 1 }, t);
    // Hitler offering a hand, ignored
    if (t < e - 0.5) { PX(ctx, 'hit', 1650, 1060, 1.3, { mouth: 'flat', brows: 'up', armL: 'fwd', dir: -1, look: -1 }, t); txt(ctx, 'need help?', 1600, 560, 44, { f: F.kal, w: 700, a: win(lt, 0.4, 0.8) }); if (t > h - 0.2) bubble(ctx, 'No thanks!', 1050, 330, 900, 460, pop(t, h - 0.1), { px: 60 }); }
    // two signposts
    const post = (x, label, sub, p) => { if (p <= 0) return; ctx.save(); ctx.translate(x, 860); ctx.scale(p, p); inkStyle(ctx, 7); ctx.fillStyle = '#6b5a45'; ctx.fillRect(-10, -420, 20, 420); ctx.strokeRect(-10, -420, 20, 420); ctx.fillStyle = C.paper; ctx.beginPath(); ctx.moveTo(-160, -420); ctx.lineTo(160, -420); ctx.lineTo(210, -360); ctx.lineTo(160, -300); ctx.lineTo(-160, -300); ctx.closePath(); ctx.fill(); ctx.stroke(); txt(ctx, label, 10, -360, 52, { c: C.ink }); txt(ctx, sub, 10, -260, 34, { f: F.kal, w: 700, c: C.ink }); ctx.restore(); };
    post(1300, 'EGYPT', 'from Libya', pop(t, e - 0.1)); post(1680, 'GREECE', 'from Albania', pop(t, g - 0.1));
    chip(ctx, 'AUTUMN 1940', win(lt, 0.2, 0.6), { col: C.slate });
  });
  fx('pop', h - 0.1, { gain: 0.3 }); fx('thud', e - 0.1, { gain: 0.35, f: 70 }); fx('thud', g - 0.1, { gain: 0.35, f: 70 }); }
// Both about to go terribly wrong. Hold that thought.
{ const L = 'Both are about to go terribly wrong', a = at(L, 'wrong'), b = at(L, 'hold');
  sc(L, (ctx, t, lt) => {
    sky(ctx, 0, { top: '#B9C9CF', bot: '#E8DCC0', clouds: false }); ctx.fillStyle = '#C9B07A'; ctx.fillRect(0, 860, VW, 220);
    PX(ctx, 'mus', 760, 1060, 2.0, { mouth: 'smirk', brows: 'up', armR: 'hip', armL: 'hip', tilt: -0.08, look: 1, bob: 0 }, 1.0);
    // greyed freeze frame once we pause
    const fz = win(t, b - 0.2, b + 0.2); if (fz > 0) { ctx.fillStyle = `rgba(80,86,92,${0.45 * fz})`; ctx.fillRect(0, 0, VW, VH); inkStyle(ctx, 8); ctx.fillStyle = C.paper; ctx.globalAlpha = fz; rr(ctx, 1380, 360, 90, 300, 12); ctx.fill(); ctx.stroke(); rr(ctx, 1530, 360, 90, 300, 12); ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1; }
    // sticky note slapped on him
    const p = pop(t, b + 0.4); if (p > 0) { ctx.save(); ctx.translate(780, 640); ctx.rotate(-0.12); ctx.scale(p, p); inkStyle(ctx, 6); ctx.fillStyle = '#F2D86B'; ctx.fillRect(-150, -110, 300, 220); ctx.strokeRect(-150, -110, 300, 220); txt(ctx, 'LATER...', 0, -20, 56, { f: F.kal, w: 700, c: C.ink }); txt(ctx, '(Part 3)', 0, 50, 40, { f: F.kal, w: 700, c: C.ink }); ctx.restore(); }
    // ominous storm cloud gathering above him
    const k = eout(win(t, a - 0.6, a + 0.3)); if (k > 0) { ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#4d5660'; inkStyle(ctx, 6); for (const [dx, dy, r] of [[-120, 0, 90], [0, -40, 110], [120, 0, 90], [40, 30, 90]]) { ctx.beginPath(); ctx.arc(760 + dx + Math.sin(t + dx) * 6, 200 + dy, r, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.restore(); if (fz < 1 && Math.sin(t * 7) > 0.85) { ctx.strokeStyle = C.gold; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(760, 270); ctx.lineTo(720, 350); ctx.lineTo(780, 350); ctx.lineTo(740, 440); ctx.stroke(); } }
    big(ctx, 'UH-OH', 1400, 200, 120, fz < 0.5 ? pop(t, a) : 0, { c: C.red });
  });
  fx('thud', a, { gain: 0.3, f: 50 }); fx('click', b - 0.2, { gain: 0.4 }); fx('slap', b + 0.4, { gain: 0.4 }); }
// And Hitler? Can't cross twenty miles of water.
{ const L = 'And Hitler?', a = at('He couldn', 'twenty');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#9FB3BF', bot: '#E2D8C0' }); sea(ctx, 700, t);
    // white cliffs far away on the horizon
    inkStyle(ctx, 5); ctx.fillStyle = '#EDE7D8'; ctx.beginPath(); ctx.moveTo(1150, 700); ctx.lineTo(1250, 650); ctx.lineTo(1700, 640); ctx.lineTo(1800, 700); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8d9a6a'; ctx.fillRect(1250, 636, 450, 12);
    txt(ctx, 'BRITAIN', 1480, 590, 44, { f: F.fell, c: C.ink });
    // French clifftop (left foreground)
    ctx.fillStyle = '#9aa07c'; ctx.beginPath(); ctx.moveTo(0, 800); ctx.lineTo(820, 820); ctx.lineTo(900, VH); ctx.lineTo(0, VH); ctx.closePath(); ctx.fill(); ctx.stroke();
    PX(ctx, 'hit', 520, 1000, 1.7, { mouth: t > a ? 'frown' : 'flat', brows: 'angry', armR: 'point', armL: 'hip', look: 1, sweat: t > a + 0.6 }, t);
    // ruler across the water
    const p = eout(win(t, a - 0.2, a + 0.5)); if (p > 0) { inkStyle(ctx, 6); ctx.fillStyle = '#E8D9A8'; rr(ctx, 860, 740, 400 * p, 50, 6); ctx.fill(); ctx.stroke(); for (let i = 0; i <= 20; i++) { const x = 860 + i * 20; if (x > 860 + 400 * p) break; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, 740); ctx.lineTo(x, i % 5 ? 754 : 766); ctx.stroke(); } }
    big(ctx, 'STILL ~20 MILES', 1300, 900, 90, pop(t, a + 0.2), { c: C.paper });
    big(ctx, 'AND HITLER?', 960, 170, 100, pop(lt, 0.1), { c: C.gold });
  });
  fx('pop', at(L) + 0.1, { gain: 0.3 }); fx('stroke', a - 0.2, { material: 'marker', gain: 0.35, dur: 0.6 }); }
// He turned around and looked at the map the other way
{ const L = 'So he turned around', a = at(L, 'turned'), b = at(L, 'map');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 1.5, lat: 50.5, z: 70 }, { lon: 20, lat: 53, z: 34 }, () => ({ labels: ['gbr', 'fra', 'ger', 'pol', 'ussr'], cities: ['berlin', 'london', 'moscow'] }));
    // Hitler inset turning around
    const turned = t > a + 0.2; ctx.save(); ctx.translate(250, 1060); inkStyle(ctx, 7); PX(ctx, 'hit', 0, 0, 1.15, { mouth: turned ? 'smirk' : 'frown', brows: 'angry', dir: turned ? 1 : -1, look: turned ? 1 : -1, armR: turned ? 'point' : 'down' }, t); ctx.restore();
    big(ctx, 'THE OTHER WAY →', 1200, 170, 100, pop(t, b - 0.1), { c: C.paper });
  });
  fx('whoosh', a, { gain: 0.35, dur: 1.6 }); }
// The country he'd signed a deal with ... The Soviet Union.
{ const L = "At the country he'd signed a deal with", a = at(L, 'deal'), b = at('The Soviet Union.', 'soviet');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 20, lat: 53, z: 34 }, { lon: 26, lat: 54, z: 30 }, () => ({ labels: ['ger', 'ussr', 'pol'], cities: ['berlin', 'moscow'], col: { ussr: hexmix(C.brick, '#c46a52', 0.5 + 0.5 * Math.sin(t * 3)) } }));
    const p = pop(t, a - 0.1); if (p > 0) sheet(ctx, 700, 760, 360, 260, { k: p, title: ['THE PACT'], tpx: 46, body: ['August 1939'], bpx: 40, pad: 40, rot: -0.05 });
    if (t > b - 0.2) { const q = pop(t, b - 0.15); ctx.save(); ctx.translate(1620, 1080); ctx.scale(q, q); PX(ctx, 'sta', 0, 0, 1.5, { mouth: 'smirk', brows: 'angry', armR: 'hip', armL: 'hip', dir: -1, look: -1 }, t); ctx.restore(); big(ctx, 'THE SOVIET UNION', 960, 170, 110, q, { c: C.brick }); }
  });
  fx('paper', a - 0.1, { gain: 0.35 }); fx('impact', b, { gain: 0.4 }); }
// Remember Finland?
{ const L = 'Remember how badly the Red Army did in Finland?', a = at(L, 'finland');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#A9BFCB', '#DCE6E8'); ctx.fillStyle = C.white; ctx.beginPath(); ctx.moveTo(0, 860); ctx.quadraticCurveTo(700, 800, 1200, 850); ctx.quadraticCurveTo(1600, 890, VW, 840); ctx.lineTo(VW, VH); ctx.lineTo(0, VH); ctx.fill();
    for (let i = 0; i < 4; i++) pine(ctx, 1350 + i * 160, 860 + (i % 2) * 20, 1 + (i % 2) * 0.3);
    const r = H.rng(6); ctx.fillStyle = 'rgba(255,255,255,0.9)'; for (let i = 0; i < 70; i++) { const x = (r() * VW + Math.sin(t + i) * 30) % VW, y = (r() * VH + t * (50 + r() * 60)) % VH; ctx.beginPath(); ctx.arc(x, y, 3 + r() * 4, 0, TAU); ctx.fill(); }
    PX(ctx, 'ssol', 560, 1100, 1.6, { mouth: 'frown', brows: 'worry', sweat: true, look: 1 }, t);
    ctx.fillStyle = C.white; inkStyle(ctx, 5); ctx.beginPath(); ctx.ellipse(560, 1060, 220, 80, 0, Math.PI, 0); ctx.fill(); ctx.stroke(); // stuck in the snow
    const sk = Math.sin(t * 2.2) * 200; PX(ctx, 'fsol', 1200 + sk, 1000, 0.85, { mouth: 'smirk', brows: 'angry', dir: Math.cos(t * 2.2) > 0 ? 1 : -1, walk: true }, t);
    big(ctx, 'REMEMBER?', 960, 170, 120, pop(lt, 0.15), { c: C.slate });
    if (t > a - 0.2) tag(ctx, 'FINLAND · WINTER 1939–40', 1300, 330, { px: 40, col: C.slate });
  });
  fx('whoosh', at(L) + 0.3, { gain: 0.25, dur: 0.8 }); }
// Hitler remembered too (callback: his notes)
{ const L = 'Hitler remembered too.', a = at(L, 'remembered');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9AE97', '#7f735c', { fy: 860, stripes: true });
    PX(ctx, 'hit', 620, 1040, 2.0, { mouth: 'smirk', brows: 'angry', armR: 1.1, look: 1, eyes: Math.sin(t * 4) > 0.9 ? 'shut' : undefined }, t);
    const p = pop(t, a - 0.1); sheet(ctx, 1260, 520, 520, 600, { k: p, rot: 0.04, title: ['NOTES'], tpx: 60, body: ['Red Army:', 'not so', 'scary?'], bpx: 70, pad: 70 });
    if (t > a + 0.3) { ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 10; const k = win(t, a + 0.3, a + 0.8); ctx.beginPath(); ctx.ellipse(1260, 560, 230 * k, 170 * k, 0.04, 0, TAU); ctx.stroke(); ctx.restore(); }
  });
  fx('paper', a - 0.1, { gain: 0.4 }); fx('stroke', a + 0.3, { material: 'marker', gain: 0.4, dur: 0.5 }); }
// December 1940: the secret order
{ const L = 'In December 1940, he signed a secret order', a = at(L, 'secret'), b = at(L, 'biggest'), sg = at(L, 'signed');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#8E8676', '#5f574a', { fy: 860, stripes: true });
    // calendar on the wall
    ctx.save(); ctx.translate(1640, 440); inkStyle(ctx, 7); ctx.fillStyle = C.paper; rr(ctx, -160, -150, 320, 300, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.brick; rr(ctx, -160, -150, 320, 80, 12); ctx.fill(); ctx.stroke(); txt(ctx, 'DECEMBER', 0, -108, 40, { c: C.white }); txt(ctx, '1940', 0, 40, 90, { c: C.ink }); ctx.restore();
    PX(ctx, 'hit', 520, 1000, 1.7, { mouth: 'smirk', brows: 'angry', armR: 1.2, look: 1 }, t);
    desk(ctx, 900, 1060, 900, 220);
    c7folder(ctx, 1000, 700, 0.9, 1, { title: ['ORDER No. 21'], lines: true, rot: -0.04, stamps: [['TOP SECRET', win(t, a - 0.1, a + 0.15), C.red, -10, 70]] });
    // pen signing
    const k = win(t, sg - 0.1, sg + 0.6); ctx.save(); ctx.translate(900 + k * 220, 800 + Math.sin(k * 30) * 8); ctx.rotate(0.6); inkStyle(ctx, 6); ctx.fillStyle = C.ink; rr(ctx, -10, -110, 20, 150, 6); ctx.fill(); ctx.restore();
    if (t > b - 0.2) big(ctx, 'THE BIGGEST INVASION EVER', 760, 150, 84, pop(t, b), { c: C.gold });
  });
  fx('stroke', sg, { material: 'pen', gain: 0.4, dur: 0.6 }); fx('stamp', a - 0.1, { gain: 0.5 }); fx('riser', b, { gain: 0.25, dur: 2.5 }); }
// He called it Operation Barbarossa
{ const L = 'He called it Operation Barbarossa.', a = at(L, 'barbarossa'), o = at(L, 'operation');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#3b4650', '#27313B');
    // the map east behind, faint
    ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 5; i++) arrow(ctx, 200, 300 + i * 120, 1700, 260 + i * 130, 1, C.slateL, 30); ctx.restore();
    c7folder(ctx, 960, 560, 1.5, 1, { title: ['OPERATION', ''], rot: -0.02, stamps: [['BARBAROSSA', win(t, a - 0.1, a + 0.15), C.red, 40, 80]] });
  }, { punch: a - at(L) + 0.2 });
  fx('stamp', a - 0.1, { gain: 0.6 }); fx('impact', a, { gain: 0.4 }); }
// That's Part Three.
{ const L = "That's Part Three.";
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#C9774B', '#9a5a38');
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; for (let i = -4; i < 30; i++) { ctx.beginPath(); ctx.moveTo(i * 160 + lt * 40, 0); ctx.lineTo(i * 160 + 80 + lt * 40, 0); ctx.lineTo(i * 160 - 400 + lt * 40, VH); ctx.lineTo(i * 160 - 480 + lt * 40, VH); ctx.closePath(); ctx.fill(); }
    big(ctx, 'COMING IN', 960, 380, 110, pop(lt, 0.1), { c: C.paper });
    ctx.save(); ctx.translate(960, 600); ctx.rotate(-0.04); ctx.scale(pop(lt, 0.3), pop(lt, 0.3)); inkStyle(ctx, 14); ctx.fillStyle = C.slate; rr(ctx, -330, -100, 660, 200, 18); ctx.fill(); ctx.stroke(); txt(ctx, 'PART 3', 0, 6, 170, { c: C.white }); ctx.restore();
  }, { punch: 0.5 });
  fx('pop', at(L) + 0.3, { gain: 0.4 }); fx('ding', at(L) + 0.35, { gain: 0.3, f: 'A5' }); }
// The stolen railway carriage and a promise of revenge (callback)
{ const L = 'The story began with a stolen railway carriage', a = at(L, 'revenge'), c = at(L, 'carriage');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#CDBF9E', '#B3A27F'); ctx.save(); ctx.globalAlpha = 0.8; forest(ctx, 520, t, { n: 16, s: 1.1, seed: 9 }); ctx.restore();
    ctx.fillStyle = '#A8956F'; ctx.fillRect(0, 760, VW, 320);
    inkStyle(ctx, 8); ctx.strokeStyle = '#5a5246'; for (const y of [905, 960]) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }
    carriage(ctx, 1150, 900, 0.95, {});
    PX(ctx, 'hit', 380, 1040, 1.6, { mouth: 'smirk', brows: 'angry', armR: 'point', look: 1 }, t);
    if (t > c - 0.2) tag(ctx, 'THE CARRIAGE', 1150, 420, { px: 46, col: C.ink });
    stamp(ctx, 'REVENGE', 1150, 640, win(t, a - 0.1, a + 0.15), { px: 110 });
    cap(ctx, 'Compiègne, June 1940', win(lt, 0.4, 0.8));
    ctx.fillStyle = 'rgba(120,90,50,0.15)'; ctx.fillRect(0, 0, VW, VH);
  });
  fx('stamp', a - 0.1, { gain: 0.5 }); }
// Revenge in the west was only ever the warm up (right 45% kept calm for the end screen)
{ const L = 'But revenge in the west was only ever the warm up.', a = at(L, 'warm'), w = at(L, 'west');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#3b4650', '#2c3640');
    // left stage
    ctx.fillStyle = '#4a5560'; ctx.fillRect(0, 880, 1000, 200);
    const st = t > a - 0.3, bounce = st ? Math.abs(Math.sin(t * 5)) * 30 : 0;
    PX(ctx, 'hit', 420, 1060 - bounce, 1.8, { mouth: st ? 'grit' : 'smirk', brows: 'angry', armR: st ? (Math.sin(t * 5) > 0 ? 'up' : 'out') : 'hip', armL: st ? (Math.sin(t * 5) > 0 ? 'up' : 'out') : 'hip', look: 1 }, t);
    // the arrow east, on the left half only
    arrow(ctx, 640, 640, 980, 520, win(t, w - 0.2, w + 0.6), C.brick, 34);
    txt(ctx, 'EAST', 860, 470, 54, { c: C.paper, a: win(t, w + 0.3, w + 0.6) });
    big(ctx, 'JUST THE WARM-UP', 520, 200, 80, pop(t, a), { c: C.gold });
  }, { nopush: true });
  fx('whoosh', w - 0.2, { gain: 0.3 }); fx('pop', a, { gain: 0.3 }); }
// End card: SUBSCRIBE (left) + calm WW2 PART 1 box (right)
{ const L = "Subscribe so you don't miss Part Three", a = at(L, 'subscribe'), r = at('and if you missed it', 'here'), p1 = at('and if you missed it', 'one');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#3b4650', '#2c3640');
    // calm right box (YouTube end-screen element sits here)
    inkStyle(ctx, 8); ctx.fillStyle = '#2a333b'; rr(ctx, 1110, 300, 700, 400, 18); ctx.fill(); ctx.strokeStyle = 'rgba(234,223,200,0.6)'; ctx.stroke();
    txt(ctx, 'WW2', 1460, 440, 110, { c: C.paper }); txt(ctx, 'PART 1', 1460, 570, 90, { c: C.gold });
    // left: subscribe button
    const p = pop(t, a - 0.1), pulse = 1 + 0.04 * Math.sin(t * 5);
    ctx.save(); ctx.translate(520, 470); ctx.scale(p * pulse, p * pulse); inkStyle(ctx, 10); ctx.fillStyle = 'rgba(0,0,0,0.3)'; rr(ctx, -360 + 12, -100 + 14, 720, 200, 30); ctx.fill(); ctx.fillStyle = C.red; rr(ctx, -360, -100, 720, 200, 30); ctx.fill(); ctx.stroke(); txt(ctx, 'SUBSCRIBE', 0, 6, 110, { c: C.white }); ctx.restore();
    txt(ctx, 'Part 3 is coming', 520, 660, 60, { f: F.kal, w: 700, c: C.paper, a: win(t, a + 0.6, a + 1.0) });
    PX(ctx, 'chu', 260, 1080, 1.0, { mouth: 'smirk', brows: 'up', cigar: true, armR: 'wave', waveR: true, look: 1 }, t);
    PX(ctx, 'hit', 720, 1080, 0.95, { mouth: 'frown', brows: 'angry', look: -1, dir: -1 }, t);
    // arrow pointing to the box (stays on the left)
    if (t > p1 - 0.4) arrow(ctx, 840, 720, 1060, 600, win(t, p1 - 0.3, r), C.gold, 26);
  }, { nopush: true });
  fx('pop', a - 0.1, { gain: 0.45 }); fx('ding', a, { gain: 0.3, f: 'C6' }); fx('whoosh', p1 - 0.3, { gain: 0.25 }); }

kitExport({ timeOffset: 1287.28 });
