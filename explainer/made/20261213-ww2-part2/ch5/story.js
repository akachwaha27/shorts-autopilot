// ===== WW2 - Zorbly Explains (Part 2) — Chapter 5: Forty-Six Days (June – July 1940) =====
// Built on kit.js (passed with build.js --pre). Our own script, drawings and jokes.
PH = __PH__;
DURATION = PH[PH.length - 1].e + 1.2;
chapterOpen('CHAPTER 5', 'Forty-Six Days', 'JUNE – JULY 1940');

// ---------------------------------------------------------------- helpers (c5*)
const c5W = (line) => PH[LN(line)].words;
CAST.foch5 = { outfit: C.blue, trim: C.gold, hair: 'none', hat: 'cap', hatCol: '#5c6f80', stache: 'bushy', stacheCol: '#e8e2d4', buttons: true, name: 'FOCH' };
const C5SIL = { outfit: '#2c2c2a', trim: '#2c2c2a', hatCol: '#2c2c2a', skin: '#2c2c2a', hairCol: '#2c2c2a', noShadow: true };
// field + sky
function c5field(ctx, t, o = {}) {
  sky(ctx, t, { top: o.top || '#B4C3C6', bot: o.bot || '#DCD6C2' });
  ctx.fillStyle = o.g || '#9aa07c'; ctx.beginPath(); ctx.moveTo(0, o.y || 760); for (let x = 0; x <= VW; x += 80) ctx.lineTo(x, (o.y || 760) - 10 + Math.sin(x * 0.006) * 20); ctx.lineTo(VW, VH); ctx.lineTo(0, VH); ctx.fill();
}
// a Paris skyline strip (y = ground) with the Eiffel tower at ex
function c5paris(ctx, t, y, o = {}) {
  const r = H.rng(o.seed || 17); ctx.fillStyle = o.col || '#8a8274'; inkStyle(ctx, 5);
  let x = -20; while (x < VW) { const w = 90 + r() * 110, h = 90 + r() * 120; ctx.fillRect(x, y - h, w, h); ctx.strokeRect(x, y - h, w, h); ctx.fillStyle = '#6f675a'; ctx.beginPath(); ctx.moveTo(x - 6, y - h); ctx.lineTo(x + w / 2, y - h - 30); ctx.lineTo(x + w + 6, y - h); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(234,223,200,0.55)'; for (let k = 0; k < 3; k++) ctx.fillRect(x + 14 + k * (w - 28) / 3, y - h + 24, 16, 22); ctx.fillStyle = o.col || '#8a8274'; x += w + 6; }
}
// a stone balcony facade (Mussolini)
function c5balcony(ctx, t) {
  ctx.fillStyle = '#C9BBA0'; ctx.fillRect(0, 0, VW, VH); ctx.fillStyle = 'rgba(42,42,42,0.08)'; for (let y = 0; y < 760; y += 80) ctx.fillRect(0, y, VW, 4);
  inkStyle(ctx, 8); ctx.fillStyle = '#b3a487'; for (const x of [260, 1660]) { ctx.fillRect(x - 60, 0, 120, 760); ctx.strokeRect(x - 60, 0, 120, 760); }
  ctx.fillStyle = '#5a4a3a'; rr(ctx, 700, 160, 520, 560, 20); ctx.fill(); ctx.stroke();
}
function c5rail(ctx, x0, x1, y) { inkStyle(ctx, 8); ctx.fillStyle = '#d8ccb2'; ctx.fillRect(x0, y, x1 - x0, 40); ctx.strokeRect(x0, y, x1 - x0, 40); for (let x = x0 + 30; x < x1 - 20; x += 70) { ctx.beginPath(); ctx.ellipse(x, y + 120, 18, 70, 0, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.fillRect(x0, y + 190, x1 - x0, 40); ctx.strokeRect(x0, y + 190, x1 - x0, 40); }
// a refugee cart, bike, car with a mattress
function c5cart(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 7); ctx.fillStyle = '#8a6d45'; ctx.fillRect(-160, -120, 300, 80); ctx.strokeRect(-160, -120, 300, 80); ctx.fillStyle = '#B9AE97'; ctx.beginPath(); ctx.ellipse(-60, -150, 80, 40, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#7b6a63'; ctx.beginPath(); ctx.ellipse(40, -150, 60, 36, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(140, -80); ctx.lineTo(260, -60); ctx.stroke(); inkStyle(ctx, 7); ctx.fillStyle = '#5b4a3a'; ctx.save(); ctx.translate(-10, -30); ctx.rotate(t * 1.5); ctx.beginPath(); ctx.arc(0, 0, 50, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(50, 0); ctx.moveTo(0, -50); ctx.lineTo(0, 50); ctx.stroke(); ctx.restore(); ctx.restore(); }
function c5bike(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 6); for (const wx of [-70, 70]) { ctx.save(); ctx.translate(wx, -45); ctx.rotate(t * 3); ctx.beginPath(); ctx.arc(0, 0, 45, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-45, 0); ctx.lineTo(45, 0); ctx.stroke(); ctx.restore(); } ctx.beginPath(); ctx.moveTo(-70, -45); ctx.lineTo(-10, -120); ctx.lineTo(60, -120); ctx.lineTo(70, -45); ctx.moveTo(-10, -120); ctx.lineTo(0, -45); ctx.lineTo(70, -45); ctx.stroke(); ctx.fillStyle = '#B9AE97'; rr(ctx, -110, -110, 60, 50, 6); ctx.fill(); ctx.stroke(); ctx.restore(); }
function c5car(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 7); ctx.fillStyle = '#4d5a52'; rr(ctx, -200, -110, 400, 80, 20); ctx.fill(); ctx.stroke(); rr(ctx, -110, -180, 220, 80, 18); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9fb7c4'; rr(ctx, -90, -166, 80, 52, 8); ctx.fill(); ctx.stroke(); rr(ctx, 10, -166, 80, 52, 8); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#E8DCC0'; rr(ctx, -150, -230, 300, 50, 14); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(42,42,42,0.35)'; ctx.lineWidth = 4; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-130 + i * 60, -226); ctx.lineTo(-130 + i * 60, -184); ctx.stroke(); } inkStyle(ctx, 7); ctx.fillStyle = '#2c2c2c'; for (const wx of [-120, 120]) { ctx.beginPath(); ctx.arc(wx, -30, 40, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.restore(); }
// a bundle on a stick / suitcase carried
function c5bundle(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 5); ctx.fillStyle = '#C9A24C'; ctx.beginPath(); ctx.arc(0, 0, 34, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-10, -30); ctx.lineTo(10, -50); ctx.lineTo(18, -26); ctx.stroke(); ctx.restore(); }
// forest clearing at Compiègne
function c5clear(ctx, t, o = {}) {
  sky(ctx, t, { top: '#B9C4BE', bot: '#E2D8C0', cy: 100 }); forest(ctx, 600, t, { n: 18, s: 1.15, seed: 21 });
  ctx.fillStyle = '#A8A07E'; ctx.fillRect(0, 720, VW, 360);
  if (o.rails !== false) { inkStyle(ctx, 8); ctx.strokeStyle = '#5a5246'; for (const y of [915, 965]) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); } ctx.lineWidth = 14; for (let x = -40; x < VW; x += 90) { ctx.beginPath(); ctx.moveTo(x, 905); ctx.lineTo(x - 18, 975); ctx.stroke(); } }
}
// the monument slab (no imagery)
function c5monument(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 8); ctx.fillStyle = '#BDB5A3'; ctx.fillRect(-200, -60, 400, 60); ctx.strokeRect(-200, -60, 400, 60); ctx.fillStyle = '#CFC8B6'; ctx.beginPath(); ctx.moveTo(-130, -60); ctx.lineTo(-100, -460); ctx.lineTo(100, -460); ctx.lineTo(130, -60); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(42,42,42,0.35)'; ctx.lineWidth = 5; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-70, -380 + i * 50); ctx.lineTo(70, -380 + i * 50); ctx.stroke(); } txt(ctx, '1918', 0, -120, 54, { f: F.fell, c: C.ink }); ctx.restore(); }
// Mers-el-Kébir harbour (side view)
function c5harbour(ctx, t, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, 600); g.addColorStop(0, o.top || '#C9B79A'); g.addColorStop(1, o.bot || '#E3D3B4'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, 600);
  inkStyle(ctx, 7); ctx.fillStyle = '#A88D6A'; ctx.beginPath(); ctx.moveTo(0, 560); ctx.quadraticCurveTo(300, 330, 640, 470); ctx.quadraticCurveTo(900, 380, 1150, 500); ctx.lineTo(1150, 600); ctx.lineTo(0, 600); ctx.closePath(); ctx.fill(); ctx.stroke();
  sea(ctx, 580, t, { top: '#7f989b', bot: '#5f7779' });
  // breakwater
  ctx.fillStyle = '#9a9488'; ctx.fillRect(0, 640, 1250, 26); ctx.strokeRect(-10, 640, 1260, 26);
  for (let i = 0; i < 4; i++) ship(ctx, 210 + i * 300, 780 + (i % 2) * 60, 0.62, { col: '#6d7680', flag: C.blue, smoke: false });
  if (o.brit !== false) for (let i = 0; i < 3; i++) ship(ctx, 1500 + i * 160, 600, 0.22, { col: '#4d5560', smoke: true, flip: true });
}

// ---------------------------------------------------------------- scenes
// 1. France after Dunkirk: an empty tank park
{ const L = 'After Dunkirk, France had lost', a = at(L, 'tanks');
  sc(L, (ctx, t, lt) => {
    c5field(ctx, t, { y: 700, g: '#a8a283' });
    // fenced lot with painted bays
    inkStyle(ctx, 6); ctx.fillStyle = '#9a9488'; ctx.beginPath(); ctx.moveTo(120, 760); ctx.lineTo(1800, 760); ctx.lineTo(1900, 1060); ctx.lineTo(20, 1060); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(234,223,200,0.8)'; ctx.lineWidth = 8; for (let i = 0; i < 9; i++) { const x = 200 + i * 190; ctx.beginPath(); ctx.moveTo(x, 770); ctx.lineTo(x - 40 + i * 2, 1050); ctx.stroke(); }
    tank(ctx, 1640, 1000, 1.1, C.blue, t);
    // tumbleweed
    const tx = ((lt * 220) % 2300) - 200; ctx.save(); ctx.translate(tx, 990 - Math.abs(Math.sin(lt * 4)) * 50); ctx.rotate(lt * 5); ctx.strokeStyle = '#8a6d45'; ctx.lineWidth = 5; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(0, 0, 40 - i * 4, i, i + 4); ctx.stroke(); } ctx.restore();
    // sign
    ctx.save(); ctx.translate(380, 700); inkStyle(ctx, 8); ctx.fillStyle = '#6b5a45'; ctx.fillRect(-10, -260, 20, 280); ctx.strokeRect(-10, -260, 20, 280); ctx.rotate(Math.sin(t * 1.3) * 0.03); ctx.fillStyle = C.white; rr(ctx, -200, -360, 400, 120, 10); ctx.fill(); ctx.stroke(); txt(ctx, 'TANK PARK', 0, -300, 54, { c: C.ink }); ctx.restore();
    PX(ctx, 'fsolF', 980, 1050, 1.25, { mouth: 'frown', brows: 'worry', armR: 'shrug', armL: 'shrug', look: 1 }, t);
    big(ctx, 'SPACES: PLENTY', 1300, 200, 100, pop(t, a - 0.1), { c: C.paper });
  });
  fx('whoosh', at(L) + 0.3, { gain: 0.15, dur: 2 }); fx('error', a, { gain: 0.25 }); }
// 2. General Weygand, 73: birthday cake
{ const L = 'The French now had a new commander', a = at(L, 'seventy');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9AE97', '#7f735c', { fy: 880, stripes: true });
    PX(ctx, 'wey', 560, 1060, 2.0, { mouth: t > a ? 'o' : 'flat', brows: t > a ? 'up' : 'angry', eyes: t > a ? 'wide' : undefined, look: 1, armR: 'hip' }, t);
    tag(ctx, 'GENERAL WEYGAND', 560, 990, { px: 44, col: C.blue });
    if (t > a - 0.3) { const p = pop(t, a - 0.2); ctx.save(); ctx.translate(1340, 900); ctx.scale(p, p); inkStyle(ctx, 8); ctx.fillStyle = '#E8DCC0'; rr(ctx, -330, -200, 660, 200, 20); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#C79A88'; rr(ctx, -260, -350, 520, 150, 20); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.white; ctx.beginPath(); for (let x = -260; x <= 260; x += 40) ctx.lineTo(x, -350 + ((x / 40) % 2 ? 26 : 8)); ctx.lineTo(260, -350); ctx.closePath(); ctx.fill();
      // a forest of 73 candles
      for (let i = 0; i < 73; i++) { const row = Math.floor(i / 25), cx = -240 + (i % 25) * 20 + row * 10, cy = -350 - row * 14; ctx.fillStyle = [C.blue, C.red, C.gold][i % 3]; ctx.fillRect(cx - 4, cy - 50, 8, 50); ctx.fillStyle = `rgba(240,190,90,${0.7 + 0.3 * Math.sin(t * 20 + i)})`; ctx.beginPath(); ctx.ellipse(cx, cy - 60 + Math.sin(t * 15 + i) * 2, 5, 10, 0, 0, TAU); ctx.fill(); }
      ctx.restore(); big(ctx, 'AGE 73', 1340, 300, 130, pop(t, a), { c: C.gold }); }
    else big(ctx, 'NEW BOSS', 1340, 300, 130, pop(lt, 0.2), { c: C.paper });
  });
  fx('ding', at(L) + 0.2, { gain: 0.25, f: 'C6' }); fx('sparkle', a, { gain: 0.4 }); }
// 3. 5 June: the Weygand line attacked
const C5LINE = [[1.6, 50.12], [2.3, 49.95], [3.0, 49.62], [3.7, 49.45], [4.4, 49.48], [5.2, 49.55]];
{ const L = 'On June the fifth', a = at(L, 'attacked');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'frnorth', { lon: 3.0, lat: 49.3, z: 140 }, () => ({ labels: ['bel'], cities: ['paris', 'abbeville'], lines: [{ pts: C5LINE, col: C.gold, w: 16, dash: [30, 14], p: win(lt, 0, 1.2) }] }), (cam) => {
      for (let i = 0; i < 4; i++) { const lon = 1.9 + i * 0.95; mapArrow(ctx, cam, [[lon, 50.5], [lon + 0.05, 50.0], [lon + 0.1, 49.45]], win(t, a - 0.2 + i * 0.12, a + 0.8 + i * 0.12), C.slate, 30); }
    });
    chip(ctx, '5 JUNE 1940', pop(lt, 0.2), { col: C.slate });
    tag(ctx, 'THE WEYGAND LINE', 1460, 900, { px: 46, col: C.gold, fc: C.ink });
  });
  fx('stroke', at(L) + 0.1, { material: 'marker', gain: 0.4, dur: 1.1 }); fx('whoosh', a, { gain: 0.35 }); fx('thud', a + 0.4, { gain: 0.4, f: 60 }); }
// 4. the French fought hard... but it wasn't enough
{ const L = 'In places, the French fought hard', a = at(L, 'days'), b = at("But it wasn't enough.", 'enough');
  sc(L, (ctx, t, lt) => {
    c5field(ctx, t, { y: 640, g: '#a8a283', top: '#AEB8BA' });
    // sandbag wall
    const crack = t > b - 0.1;
    for (let i = 0; i < 4; i++) PX(ctx, 'fsolF', 300 + i * 420, 880, 1.05, { mouth: 'grit', brows: 'angry', armR: 'fwd', seed: i, noShadow: true }, t + i);
    inkStyle(ctx, 6);
    for (let row = 0; row < 3; row++) for (let i = 0; i < 12; i++) { const x = 80 + i * 150 + (row % 2) * 75, y = 900 - row * 60, dx = crack && i > 5 && i < 8 ? (i === 6 ? -1 : 1) * 30 * clamp((t - b) * 3) : 0; ctx.fillStyle = '#B9A77E'; rr(ctx, x - 70 + dx, y - 30, 140, 60, 26); ctx.fill(); ctx.stroke(); }
    inkStyle(ctx, 6);
    for (let i = 0; i < 12; i++) { const x = 80 + i * 150, dx = crack && i > 5 && i < 8 ? (i === 6 ? -1 : 1) * 30 * clamp((t - b) * 3) : 0; ctx.fillStyle = '#C4B289'; rr(ctx, x - 70 + dx, 930, 140, 60, 26); ctx.fill(); ctx.stroke(); }
    // day tally
    const n = Math.min(4, Math.max(0, Math.floor((t - a + 0.4) / 0.35) + 1)); if (t > a - 0.4) { ctx.save(); ctx.translate(1500, 200); inkStyle(ctx, 8); ctx.fillStyle = C.white; rr(ctx, -260, -90, 520, 180, 14); ctx.fill(); ctx.stroke(); txt(ctx, 'HELD:', -120, 0, 54, { c: C.ink }); ctx.strokeStyle = C.ink; ctx.lineWidth = 12; for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.moveTo(40 + i * 40, -50); ctx.lineTo(40 + i * 40, 50); ctx.stroke(); } ctx.restore(); }
    if (crack) { ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(1010, 780); ctx.lineTo(980, 850); ctx.lineTo(1040, 900); ctx.lineTo(1000, 1000); ctx.stroke(); big(ctx, 'NOT ENOUGH', 760, 260, 120, pop(t, b), { c: C.red }); }
  }, { punch: b - at(L) + 0.1 });
  for (let i = 0; i < 4; i++) fx('tick', a - 0.4 + i * 0.35, { gain: 0.3 }); fx('thud', b, { gain: 0.5, f: 60 }); }
// 5. someone else joined in (knock knock)
{ const L = 'And then, on June the tenth', a = at(L, 'someone');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#9B9384', '#6f675a', { fy: 900, stripes: true });
    // a door creaking open with a silhouette
    const k = eout(win(t, a - 0.3, a + 0.6)); inkStyle(ctx, 9); ctx.fillStyle = '#1f2326'; rr(ctx, 760, 200, 400, 700, 8); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.rect(760, 200, 400, 700); ctx.clip(); PX(ctx, 'mus', 960, 960, 1.6, Object.assign({}, C5SIL, { look: 1, sash: '#2c2c2a' }), t); ctx.restore();
    ctx.fillStyle = '#7a5a3c'; ctx.beginPath(); ctx.moveTo(760, 200); ctx.lineTo(760 + 400 * (1 - k * 0.85), 200 + 40 * k); ctx.lineTo(760 + 400 * (1 - k * 0.85), 900 - 40 * k); ctx.lineTo(760, 900); ctx.closePath(); ctx.fill(); ctx.stroke();
    PX(ctx, 'fsolF', 340, 1060, 1.5, { mouth: t > a ? 'o' : 'frown', brows: t > a ? 'up' : 'worry', eyes: t > a ? 'wide' : undefined, look: 1, sweat: t > a }, t);
    PX(ctx, 'bsol', 1580, 1060, 1.5, { mouth: t > a ? 'o' : 'frown', brows: t > a ? 'up' : 'worry', dir: -1, look: -1, sweat: t > a }, t);
    chip(ctx, '10 JUNE 1940', pop(lt, 0.2), { col: C.slate });
    big(ctx, 'KNOCK KNOCK', 960, 120, 100, pop(lt, 0.15), { c: C.paper });
  });
  fx('tock', at(L) + 0.1, { gain: 0.5 }); fx('tock', at(L) + 0.35, { gain: 0.5 }); fx('swish', a - 0.2, { gain: 0.3, dur: 0.8 }); }
// 6. Mussolini declares war from a balcony
{ const L = 'Benito Mussolini', a = at(L, 'war');
  sc(L, (ctx, t, lt) => {
    c5balcony(ctx, t);
    PX(ctx, 'mus', 960, 700, 1.45, { mouth: t > a - 0.2 ? 'shout' : 'smirk', brows: 'angry', armR: t > a - 0.2 ? 'up' : 'hip', armL: 'hip', talk: true }, t);
    c5rail(ctx, 620, 1300, 600);
    // crowd below
    crowd(ctx, 1010, 18, t, { seed: 9, cheer: t > a });
    tag(ctx, 'MUSSOLINI', 960, 120, { px: 50, col: '#3C3F3A' });
    if (t > a - 0.2) { const p = pop(t, a - 0.1); sheet(ctx, 1560, 420, 420, 300, { k: p, rot: 0.05, title: ['WAR ON', 'FRANCE +', 'BRITAIN'], tpx: 56, pad: 50 }); }
    cap(ctx, 'Rome, 10 June 1940', win(lt, 0.6, 1.0), { y: 160, x: 400 });
  }, { punch: a - at(L) + 0.1 });
  fx('buzz', at(L) + 0.2, { gain: 0.12, dur: 1.5 }); fx('stamp', a, { gain: 0.5 }); }
// 7. he waited until France was clearly losing (vulture gag)
{ const L = "He'd waited until France", a = at(L, 'losing');
  sc(L, (ctx, t, lt) => {
    c5field(ctx, t, { y: 760, top: '#C2C6BC' });
    // scoreboard
    ctx.save(); ctx.translate(1350, 380); inkStyle(ctx, 9); ctx.fillStyle = '#2f3136'; rr(ctx, -380, -200, 760, 400, 16); ctx.fill(); ctx.stroke(); txt(ctx, 'HOW IS FRANCE DOING?', 0, -140, 40, { c: C.gold });
    const m = clamp(lt / 2.6); ctx.fillStyle = '#3e4a42'; rr(ctx, -320, -60, 640, 90, 10); ctx.fill(); ctx.fillStyle = m > 0.8 ? C.red : C.gold; rr(ctx, -320, -60, 640 * (1 - m * 0.9), 90, 10); ctx.fill(); txt(ctx, m > 0.8 ? 'BADLY' : 'HMM...', 0, 120, 70, { c: C.white }); ctx.restore();
    // the fence with Mussolini peeking, plus a vulture doing the same
    PX(ctx, 'mus', 620, 1040, 1.6, { mouth: t > a ? 'grin' : 'smirk', brows: t > a ? 'up' : 'flat', look: 1, armR: t > a ? 'up' : 'down' }, t);
    inkStyle(ctx, 7); ctx.fillStyle = '#8a6d45'; for (let x = -20; x < VW; x += 70) { ctx.beginPath(); ctx.moveTo(x, 1080); ctx.lineTo(x, 790); ctx.lineTo(x + 25, 760); ctx.lineTo(x + 50, 790); ctx.lineTo(x + 50, 1080); ctx.closePath(); ctx.fill(); ctx.stroke(); } ctx.fillRect(0, 830, VW, 30); ctx.strokeRect(-10, 830, VW + 20, 30); ctx.fillRect(0, 960, VW, 30); ctx.strokeRect(-10, 960, VW + 20, 30);
    // vulture on the fence
    ctx.save(); ctx.translate(980, 760 + Math.sin(t * 2) * 3); inkStyle(ctx, 6); ctx.fillStyle = '#4a4038'; ctx.beginPath(); ctx.ellipse(0, -50, 46, 60, 0.2, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#C79A88'; ctx.beginPath(); ctx.arc(30, -130, 24, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(50, -134); ctx.lineTo(80, -122); ctx.lineTo(50, -118); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(36, -136, 4, 0, TAU); ctx.fill(); ctx.fillStyle = C.white; ctx.beginPath(); ctx.ellipse(10, -100, 34, 12, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
    tag(ctx, 'JUST WAITING...', 760, 300, { px: 46, col: C.ink });
  });
  fx('tick', at("He'd waited until France") + 0.5, { gain: 0.3 }); fx('tick', at("He'd waited until France") + 1.2, { gain: 0.3 }); fx('ding', a, { gain: 0.3, f: 'A5' }); }
// 8. the end coming fast + the government flees south
{ const L = 'But in the north, the end', a = at('The French government left Paris', 'tours'), b = at('The French government left Paris', 'bordeaux'), c = at('The French government left Paris', 'paris');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'frnorth', 'france', () => ({ cities: ['paris', 'tours', 'bordeaux'], labels: ['bel', 'esp'] }), (cam) => {
      for (let i = 0; i < 3; i++) mapArrow(ctx, cam, [[1.5 + i * 1.6, 50.0], [1.6 + i * 1.6, 49.4], [1.8 + i * 1.4, 48.9 - (i === 1 ? 0.1 : 0)]], win(lt, 0.1 + i * 0.15, 1.6 + i * 0.15), C.slate, 30);
      // the government car: Paris -> Tours -> Bordeaux
      const P1 = proj(cam, 2.35, 48.85), P2 = proj(cam, 0.69, 47.39), P3 = proj(cam, -0.58, 44.84);
      const u1 = eio(win(t, c, a)), u2 = eio(win(t, a + 0.2, b)); let q = P1; if (t > c) q = u2 > 0 ? [lerp(P2[0], P3[0], u2), lerp(P2[1], P3[1], u2)] : [lerp(P1[0], P2[0], u1), lerp(P1[1], P2[1], u1)];
      if (t > c - 0.2) { ctx.save(); ctx.setLineDash([16, 12]); ctx.strokeStyle = C.blue; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(P1[0], P1[1]); if (u1 > 0) ctx.lineTo(lerp(P1[0], P2[0], u1), lerp(P1[1], P2[1], u1)); if (u2 > 0) ctx.lineTo(lerp(P2[0], P3[0], u2), lerp(P2[1], P3[1], u2)); ctx.stroke(); ctx.restore(); c5car(ctx, q[0], q[1] + 12, 0.35); }
    });
    if (t < c - 0.2) { clock(ctx, 1640, 260, 120, lt * 6, (lt * 72) % 60); big(ctx, 'FAST', 1640, 470, 90, pop(lt, 0.3), { c: C.slate }); }
    else tag(ctx, 'THE GOVERNMENT, LEAVING', 1450, 160, { px: 44, col: C.blue });
  });
  for (let i = 0; i < 5; i++) fx('tick', at(L) + 0.3 + i * 0.3, { gain: 0.25, minor: true }); fx('whoosh', c, { gain: 0.3 }); fx('whoosh', a + 0.2, { gain: 0.3 }); }
// 9. millions fled: the road (calm)
{ const L = 'Millions of ordinary people fled';
  sc(L, (ctx, t, lt) => {
    c5field(ctx, t, { y: 520, top: '#A9AFAE', bot: '#CFC8B8', g: '#8f9378' });
    // road receding to the horizon
    ctx.fillStyle = '#8a8070'; ctx.beginPath(); ctx.moveTo(900, 520); ctx.lineTo(1020, 520); ctx.lineTo(1700, VH); ctx.lineTo(220, VH); ctx.closePath(); ctx.fill();
    // a stream of tiny figures walking toward us
    for (let i = 0; i < 70; i++) { const u = ((i * 0.137 + lt * 0.05) % 1), d = Math.pow(u, 2), y = 530 + d * 560, half = lerp(60, 740, d), x = 960 + (((i * 37) % 100) / 100 - 0.5) * half * 1.7, s = lerp(0.06, 0.6, d); PX(ctx, i % 3 ? 'civ' : 'civ2', x, y, s, Object.assign({}, C5SIL, { walk: true, outfit: '#4a4a46', skin: '#4a4a46', hairCol: '#4a4a46', seed: i }), t * 0.5 + i); }
    txt(ctx, 'Millions on the road', 960, 200, 90, { c: C.paper, st: C.ink, sw: 14, a: win(lt, 0.2, 0.8) });
  }, { quiet: true }); }
// 10. carts, bikes, cars and people on foot (calm)
{ const L = 'Roads filled with cars', w = ['cars', 'carts', 'bikes', 'foot'].map((x) => at(L, x));
  sc(L, (ctx, t, lt) => {
    c5field(ctx, t, { y: 640, top: '#A9AFAE', bot: '#CFC8B8', g: '#8f9378' });
    for (let i = 0; i < 16; i++) { const x = ((i * 137 - lt * 12) % (VW + 100) + VW + 100) % (VW + 100) - 50; PX(ctx, i % 2 ? 'civ' : 'civ2', x, 700 + (i % 3) * 8, 0.3, Object.assign({}, C5SIL, { walk: true, outfit: '#5a5d57', skin: '#5a5d57', hairCol: '#5a5d57', dir: -1, seed: i }), t * 0.5 + i); }
    ctx.fillStyle = '#8a8070'; ctx.fillRect(0, 760, VW, 320);
    const sh = -lt * 30;
    c5car(ctx, 1640 + sh, 1040, 1.3);
    c5cart(ctx, 920 + sh, 1040, 1.25, t); PX(ctx, 'civ', 1270 + sh, 1050, 1.2, { walk: true, mouth: 'flat', brows: 'worry', dir: -1, armL: 1.0 }, t);
    c5bike(ctx, 470 + sh, 1050, 1.5, t); PX(ctx, 'civ2', 470 + sh, 1000, 1.1, { mouth: 'flat', brows: 'worry', dir: -1, noShadow: true }, t);
    PX(ctx, 'civ', 160 + sh, 1060, 1.2, { walk: true, mouth: 'flat', brows: 'worry', dir: -1, armR: 0.3 }, t + 1); c5bundle(ctx, 70 + sh, 760, 1.6);
    PX(ctx, 'kid', 1980 + sh * 1.1, 1060, 1.1, { walk: true, mouth: 'flat', brows: 'worry', dir: -1 }, t + 2);
    ctx.fillStyle = 'rgba(60,64,70,0.18)'; ctx.fillRect(0, 0, VW, VH);
    txt(ctx, 'carrying what they could', 960, 200, 70, { f: F.kal, w: 700, c: C.paper, st: C.ink, sw: 12, a: win(t, at(L, 'carrying'), at(L, 'carrying') + 0.6) });
  }, { quiet: true }); }
// 11. 14 June: German troops march into Paris
{ const L = 'On June the fourteenth', a = at(L, 'paris');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#B4BFC2', bot: '#DCD5C2', h: 760 });
    eiffel(ctx, 1500, 760, 0.85, { col: '#7d776b' }); c5paris(ctx, t, 760, { seed: 5 });
    ctx.fillStyle = '#9a9488'; ctx.fillRect(0, 760, VW, 320);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const x = ((i * 230 + lt * 70) % (VW + 300)) - 200 + r * 110; PX(ctx, 'gsol', x, 900 + r * 120, 0.75 + r * 0.15, { walk: true, mouth: 'flat', seed: i + r * 9 }, t * 1.2 + i * 0.1); }
    chip(ctx, '14 JUNE 1940', pop(lt, 0.2), { col: C.slate });
    big(ctx, 'PARIS', 760, 230, 140, pop(t, a - 0.1), { c: C.paper });
  });
  for (let i = 0; i < 8; i++) fx('tock', at(L) + 0.3 + i * 0.45, { gain: 0.2, minor: true }); }
// 12. open city: nobody fought for it
{ const L = 'The city had been declared open', a = at(L, 'open'), b = at(L, 'destroyed');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#B4BFC2', bot: '#DCD5C2', h: 760 }); c5paris(ctx, t, 820, { seed: 11 }); ctx.fillStyle = '#9a9488'; ctx.fillRect(0, 820, VW, 260);
    // a notice pasted on a wall + a big open gate
    inkStyle(ctx, 9); ctx.fillStyle = '#6b4a2f'; for (const sx of [-1, 1]) { ctx.save(); ctx.translate(960 + sx * 330, 820); ctx.fillRect(-30, -560, 60, 560); ctx.strokeRect(-30, -560, 60, 560); ctx.restore(); }
    const k = eout(win(t, a - 0.3, a + 0.6)); ctx.strokeStyle = C.ink; ctx.lineWidth = 9; for (const sx of [-1, 1]) { ctx.save(); ctx.translate(960 + sx * 300, 300); ctx.scale(sx * (1 - k * 0.8), 1); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-i * 50, 0); ctx.lineTo(-i * 50, 500); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(-270, 20); ctx.moveTo(0, 480); ctx.lineTo(-270, 480); ctx.stroke(); ctx.restore(); }
    sheet(ctx, 960, 470, 420, 300, { k: pop(t, a), rot: -0.04, title: ['OPEN CITY'], tpx: 64, body: ['no fighting here'], bpx: 52, pad: 70 });
    if (t > b - 0.3) { tick(ctx, 1600, 420, 70, win(t, b - 0.2, b + 0.3)); txt(ctx, 'still standing', 1600, 560, 56, { f: F.kal, w: 700, c: C.ink, st: C.paper, sw: 10, a: win(t, b, b + 0.4) }); }
  });
  fx('paper', a, { gain: 0.45 }); fx('ding', b, { gain: 0.3, f: 'G5' }); }
// 13. the flag on the Eiffel Tower + lifts out of order
{ const L = 'Soon a German flag hung', a = at(L, 'flag'), b = at('The French had disabled the lifts', 'lifts'), c = at('The French had disabled the lifts', 'climb');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#AEBCC2', bot: '#DCD5C2' }); c5paris(ctx, t, 1000, { seed: 3, col: '#9a9282' });
    eiffel(ctx, 960, 1080, 1.2, { col: '#6f6a60' });
    // a plain dark flag rising up a short pole at the top
    const fu = eout(win(t, a - 0.2, a + 0.8)); inkStyle(ctx, 7); ctx.beginPath(); ctx.moveTo(960, 200); ctx.lineTo(960, 50); ctx.stroke(); { const fy = lerp(150, 52, fu); ctx.fillStyle = C.slate; ctx.beginPath(); ctx.moveTo(963, fy); for (let i = 0; i <= 8; i++) ctx.lineTo(963 + i * 16, fy + Math.sin(t * 4 + i * 0.7) * 6 * i / 8); for (let i = 8; i >= 0; i--) ctx.lineTo(963 + i * 16, fy + 76 + Math.sin(t * 4 + i * 0.7 + 0.5) * 6 * i / 8); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    // the sign
    if (t > b - 0.3) { const p = pop(t, b - 0.1); ctx.save(); ctx.translate(1500, 820); ctx.rotate(0.05 + Math.sin(t * 2) * 0.02); ctx.scale(p, p); inkStyle(ctx, 8); ctx.fillStyle = '#6b5a45'; ctx.fillRect(-10, 0, 20, 220); ctx.strokeRect(-10, 0, 20, 220); ctx.fillStyle = C.white; rr(ctx, -240, -130, 480, 150, 12); ctx.fill(); ctx.stroke(); txt(ctx, 'LIFT', 0, -88, 50, { c: C.ink }); txt(ctx, 'OUT OF ORDER', 0, -30, 50, { c: C.red }); ctx.restore(); }
    // soldiers climbing the leg stairs
    if (t > b) for (let i = 0; i < 4; i++) { const u = clamp(((t - b) * 0.18 + i * 0.12) % 0.7), x = lerp(720, 915, u), y = lerp(1070, 560, u); PX(ctx, 'gsol', x, y, 0.32, { walk: true, mouth: 'wavy', sweat: true, seed: i }, t + i); }
    if (t > c - 0.2) txt(ctx, '1,665 steps...', 480, 300, 64, { f: F.kal, w: 700, c: C.ink, st: C.paper, sw: 12, a: win(t, c, c + 0.4) });
  });
  fx('tape', a, { gain: 0.3 }); fx('error', b, { gain: 0.3 }); }
// 14. Bordeaux: the government argues
{ const L = 'In Bordeaux, the government argued';
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9AE97', '#7f735c', { fy: 860, stripes: true, win: [400, 1520] });
    desk(ctx, 960, 1000, 1300, 180, '#6b4a2f');
    const who = ['civ', 'rey', 'pet', 'mp', 'civ2'], X = [260, 620, 960, 1300, 1660];
    for (let i = 0; i < 5; i++) PX(ctx, who[i], X[i], 900, 1.05, { mouth: 'shout', brows: 'angry', armR: i % 2 ? 'point' : 'up', dir: i < 2 ? 1 : -1, talk: true, seed: i }, t + i);
    // redraw the desk top over them
    inkStyle(ctx, 8); ctx.fillStyle = '#7a5a3c'; ctx.fillRect(310, 880, 1300, 60); ctx.strokeRect(310, 880, 1300, 60);
    for (let i = 0; i < 4; i++) { const ph = (lt * 1.3 + i * 0.25) % 1; txt(ctx, ['!', '?!', '!!', '?'][i], 300 + i * 440, 300 - ph * 80, 90, { c: C.red, a: 1 - ph * 0.7, st: C.paper, sw: 10 }); }
    chip(ctx, 'BORDEAUX', pop(lt, 0.2), { col: C.blue });
  });
  fx('buzz', at('In Bordeaux, the government argued') + 0.1, { gain: 0.15, dur: 2.5 }); }
// 15. Reynaud: fight on from North Africa
{ const L = 'Prime Minister Reynaud', a = at(L, 'africa');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#A99D86', '#6f6450', { fy: 880, stripes: true });
    // hand-drawn wall map: France top, sea, North Africa bottom
    ctx.save(); ctx.translate(1240, 470); inkStyle(ctx, 8); ctx.fillStyle = '#B4C1BC'; rr(ctx, -440, -340, 880, 680, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = C.blue; ctx.beginPath(); ctx.moveTo(-300, -340); ctx.lineTo(260, -340); ctx.lineTo(300, -170); ctx.quadraticCurveTo(120, -110, 40, -150); ctx.quadraticCurveTo(-140, -120, -300, -170); ctx.closePath(); ctx.fill(); ctx.stroke(); txt(ctx, 'FRANCE', 0, -250, 50, { f: F.fell, c: C.ink });
    ctx.fillStyle = C.land; ctx.beginPath(); ctx.moveTo(-440, 180); ctx.quadraticCurveTo(-100, 120, 200, 170); ctx.quadraticCurveTo(320, 150, 440, 190); ctx.lineTo(440, 340); ctx.lineTo(-440, 340); ctx.closePath(); ctx.fill(); ctx.stroke(); txt(ctx, 'NORTH AFRICA', 0, 270, 50, { f: F.fell, c: C.ink });
    ctx.restore();
    arrow(ctx, 1240, 340, 1240, 640, win(t, a - 0.5, a + 0.3), C.dusk, 30);
    PX(ctx, 'rey', 480, 1060, 1.9, { mouth: 'open', brows: 'angry', armR: 'point', talk: true, look: 1 }, t);
    tag(ctx, 'PAUL REYNAUD · PRIME MINISTER', 520, 160, { px: 42, col: C.ink });
    big(ctx, 'KEEP GOING!', 1240, 900, 90, pop(t, a), { c: C.gold });
  });
  fx('whoosh', a - 0.5, { gain: 0.3 }); }
// 16. Britain's wild idea: two countries, one flag
{ const L = 'And Britain came up with a wild idea', a = at(L, 'wild'), b = at('What if Britain and France', 'one');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#8E8676', '#5f574a', { fy: 880, stripes: true });
    PX(ctx, 'chu', 420, 1060, 1.8, { mouth: t > a ? 'grin' : 'smirk', brows: 'up', cigar: true, armR: t > a ? 'up' : 'hip', look: 1 }, t);
    // light bulb
    if (t > a - 0.2) { const p = pop(t, a - 0.1); ctx.save(); ctx.translate(560, 220); ctx.scale(p, p); inkStyle(ctx, 7); ctx.fillStyle = `rgba(240,210,120,${0.85 + 0.15 * Math.sin(t * 9)})`; ctx.beginPath(); ctx.arc(0, 0, 60, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.grey; ctx.fillRect(-26, 54, 52, 36); ctx.strokeRect(-26, 54, 52, 36); ctx.restore(); }
    // two plain flags sliding together into one
    const m = eio(win(t, b - 0.6, b + 0.4));
    flag(ctx, lerp(940, 1240, m), 920, C.blue, 1.1, t); flag(ctx, lerp(1540, 1240, m), 920, C.dusk, 1.1, t + 1);
    big(ctx, 'ONE COUNTRY?', 1300, 170, 110, pop(t, b), { c: C.gold });
    tag(ctx, 'FRANCE', 1000, 980, { px: 40, col: C.blue }); tag(ctx, 'BRITAIN', 1560, 980, { px: 40, col: C.dusk });
  });
  fx('ding', a, { gain: 0.35, f: 'E6' }); fx('whoosh', b - 0.6, { gain: 0.3 }); fx('pop', b + 0.4, { gain: 0.4 }); }
// 17. seriously: Declaration of Union, 16 June
{ const L = 'Seriously. It was a real offer', a = at(L, 'sixteenth');
  sc(L, (ctx, t, lt) => {
    wood(ctx);
    sheet(ctx, 900, 560, 760, 880, { title: ['DECLARATION', 'OF UNION'], tpx: 72, lines: 9, pad: 80, seal: true });
    stamp(ctx, 'REAL OFFER', 1460, 560, win(lt, 0.15, 0.4), { px: 90 });
    stamp(ctx, '16 JUNE 1940', 1580, 840, win(t, a, a + 0.25), { px: 60, col: C.slate, rot: 0.08 });
    txt(ctx, 'seriously.', 1500, 300, 70, { f: F.kal, w: 700, c: C.paper, st: C.ink, sw: 12, rot: -0.1 });
  });
  fx('stamp', at('Seriously. It was a real offer') + 0.15, { gain: 0.5 }); fx('stamp', a, { gain: 0.4 }); }
// 18. Pétain: "a marriage with a corpse" (reportedly)
{ const L = 'One minister, Marshal Philippe', a = at(L, 'marriage');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9AE97', '#7f735c', { fy: 880, stripes: true });
    PX(ctx, 'pet', 600, 1060, 2.0, { mouth: 'frown', brows: 'angry', armR: 'shrug', look: 1, talk: t > a - 0.5 }, t);
    tag(ctx, 'MARSHAL PÉTAIN', 600, 990, { px: 44, col: C.blue });
    bubble(ctx, '“A marriage\nwith a corpse.”', 1320, 380, 900, 520, pop(t, a - 0.3), { px: 70 });
    if (t > a - 0.3) tag(ctx, 'REPORTEDLY', 1460, 610, { px: 38, col: C.slate });
  });
  fx('pop', a - 0.3, { gain: 0.4 }); }
// 19. Reynaud resigns that night
{ const L = 'That same night, Reynaud resigned.', a = at(L, 'resigned');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#5f6670', '#3f454c', { fy: 880, win: 1500, winCol: '#2c3a4a' });
    ctx.fillStyle = C.paper; ctx.beginPath(); ctx.arc(1540, 240, 40, 0, TAU); ctx.fill();
    // doorway
    inkStyle(ctx, 9); ctx.fillStyle = '#E8C77A'; rr(ctx, 200, 260, 360, 620, 8); ctx.fill(); ctx.stroke();
    const k = eout(win(lt, 0.2, 2.2)); PX(ctx, 'rey', lerp(980, 380, k), 1000, 1.6, { mouth: 'frown', brows: 'worry', dir: -1, walk: k < 1, armR: 'low' }, t);
    ctx.save(); ctx.translate(lerp(980, 380, k) - 120, 800); inkStyle(ctx, 6); ctx.fillStyle = '#B9AE97'; rr(ctx, -70, -50, 140, 100, 8); ctx.fill(); ctx.stroke(); ctx.restore();
    stamp(ctx, 'RESIGNED', 1160, 520, win(t, a - 0.1, a + 0.15), { px: 110 });
  });
  fx('stamp', a, { gain: 0.5 }); }
// 20. his replacement: Pétain, 84, hero of the last war
{ const L = 'His replacement was', a = at('Eighty four years old', 'eighty'), b = at('Eighty four years old', 'hero');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#55606b', '#3b4650');
    const g = ctx.createRadialGradient(760, 560, 50, 760, 560, 700); g.addColorStop(0, 'rgba(234,223,200,0.3)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    PX(ctx, 'pet', 700, 1070, 2.2, { mouth: 'flat', brows: 'flat', armR: 'hip', look: 1 }, t);
    // medal
    const mp = pop(t, b - 0.1); if (mp > 0) { ctx.save(); ctx.translate(800, 690); ctx.scale(mp, mp); inkStyle(ctx, 6); ctx.fillStyle = C.red; ctx.fillRect(-20, -70, 40, 50); ctx.strokeRect(-20, -70, 40, 50); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(0, 0, 34, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); for (let i = 0; i < 6; i++) { const an = t * 2 + i; ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(800 + Math.cos(an) * 80, 690 + Math.sin(an) * 80, 6, 0, TAU); ctx.fill(); } }
    big(ctx, 'THE NEW BOSS', 1360, 200, 100, pop(lt, 0.2), { c: C.paper });
    if (t > a - 0.2) big(ctx, 'AGE 84', 1360, 440, 150, pop(t, a), { c: C.gold });
    if (t > b - 0.2) tag(ctx, 'HERO OF VERDUN, 1916', 1360, 650, { px: 50, col: C.blue });
  });
  fx('riser', at('His replacement was') - 0.1, { gain: 0.25, dur: 2 }); fx('ding', a, { gain: 0.3, f: 'C5' }); fx('sparkle', b, { gain: 0.4 }); }
// 21. Pétain asks for an armistice (calm)
{ const L = 'And Pétain asked Germany', a = at(L, 'armistice');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#9B9384', '#6f675a', { fy: 880 });
    desk(ctx, 720, 980, 700, 160);
    PX(ctx, 'pet', 720, 860, 1.5, { mouth: 'flat', brows: 'worry', armR: 'fwd', look: 1, noShadow: true }, t);
    inkStyle(ctx, 8); ctx.fillStyle = '#7a5a3c'; ctx.fillRect(370, 860, 700, 50); ctx.strokeRect(370, 860, 700, 50);
    // a sealed envelope drifting away
    const k = eout(win(lt, 0.6, 3.0)); envelope(ctx, lerp(1000, 1500, k), lerp(820, 360, k), 1.1, -0.1 + Math.sin(t * 2) * 0.05, { label: 'ARMISTICE?' });
    txt(ctx, 'asking to stop', 1500, 160, 70, { f: F.kal, w: 700, c: C.ink, st: C.paper, sw: 12, a: win(t, a, a + 0.5) });
    chip(ctx, '17 JUNE 1940', pop(lt, 0.2), { col: C.blue });
  }, { quiet: true }); }
// 22. one officer refused: de Gaulle flies to London
{ const L = 'But one French officer refused', a = at(L, 'refused'), b = at('A junior general called Charles de Gaulle', 'london');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9AE97', '#7f735c', { fy: 880, stripes: true });
    for (let i = 0; i < 4; i++) PX(ctx, 'fsolF', 240 + i * 260, 1040, 1.15, { mouth: 'frown', brows: 'worry', lean: -0.1, seed: i, look: 1 }, t + i);
    const gone = clamp((t - b + 0.6) / 1.2);
    PX(ctx, 'deg', lerp(1450, 2300, eio(gone)), 1060, 1.8, { mouth: 'flat', brows: 'angry', armR: t > a ? 'point' : 'hip', armL: 'hip', dir: gone > 0 ? 1 : -1, walk: gone > 0 && gone < 1 }, t);
    if (t > a - 0.1 && gone < 0.2) { txt(ctx, 'NON.', 1450, 220, 120, { c: C.red, st: C.paper, sw: 16, a: pop(t, a) }); }
    tag(ctx, 'CHARLES DE GAULLE', 1450, 990, { px: 44, col: '#6f7254' });
    if (t > b - 0.8) { const u = clamp((t - b + 0.8) / 2.5); fighter(ctx, lerp(900, 2000, u), lerp(400, 160, u), 0.8, { col: '#8a8f8a', kind: 'bomber', roundel: false }); txt(ctx, '→ LONDON', 1500, 380, 70, { c: C.dusk, st: C.ink, sw: 12, a: win(t, b, b + 0.4) }); }
  });
  fx('stamp', a, { gain: 0.45 }); fx('whoosh', b - 0.6, { gain: 0.35, dur: 1.4 }); }
// 23. 18 June: de Gaulle at the BBC microphone
{ const L = 'On June the eighteenth, he spoke', a = at(L, 'bbc');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#7f7868', '#5a5446', { fy: 900, stripes: true });
    // ON AIR light
    inkStyle(ctx, 8); ctx.fillStyle = (Math.floor(t * 2) % 2 && t > a) ? C.red : '#5a2a24'; rr(ctx, 1320, 140, 340, 110, 14); ctx.fill(); ctx.stroke(); txt(ctx, 'ON AIR', 1490, 198, 60, { c: C.white });
    // microphone on a desk
    desk(ctx, 1150, 1000, 700, 140); ctx.save(); ctx.translate(1100, 880); inkStyle(ctx, 8); ctx.fillStyle = '#3a3a3a'; ctx.fillRect(-10, -260, 20, 260); ctx.strokeRect(-10, -260, 20, 260); ctx.fillStyle = C.grey; rr(ctx, -70, -420, 140, 180, 60); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.fillRect(-60, -350, 120, 30); txt(ctx, 'BBC', 0, -335, 30, { c: C.white }); ctx.restore();
    PX(ctx, 'deg', 640, 1060, 1.9, { mouth: 'open', brows: 'angry', armR: 'fwd', talk: true, look: 1 }, t);
    chip(ctx, '18 JUNE 1940 · LONDON', pop(lt, 0.2), { col: C.dusk });
  });
  fx('click', at('On June the eighteenth, he spoke') + 0.2, { gain: 0.4 }); fx('bell', a, { gain: 0.2 }); }
// 24. "France has lost a battle. But France has not lost the war."
{ const L = 'France has lost a battle', ws = c5W('France has lost a battle'), b = ws[6][1];
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#2c3640', '#3b4650'); const g = ctx.createRadialGradient(960, 520, 80, 960, 520, 900); g.addColorStop(0, 'rgba(234,223,200,0.18)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    PX(ctx, 'deg', 250, 1320, 2.3, { mouth: 'open', brows: 'angry', armR: 'fwd', talk: true, look: 1, noShadow: true }, t);
    big(ctx, '“FRANCE HAS LOST', 1180, 300, 100, pop(t, ws[0][1] - 0.1), { c: C.paper });
    big(ctx, 'A BATTLE.', 1180, 430, 100, pop(t, ws[3][1] - 0.1), { c: C.paper });
    big(ctx, 'BUT FRANCE HAS NOT', 1180, 640, 100, pop(t, b - 0.1), { c: C.gold });
    big(ctx, 'LOST THE WAR.”', 1180, 780, 120, pop(t, ws[ws.length - 2][1] - 0.1), { c: C.gold });
    cap(ctx, 'Charles de Gaulle, 18 June 1940', win(t, b, b + 0.4));
  }, { punch: b - at(L) + 0.3 });
  fx('impact', ws[ws.length - 1][1], { gain: 0.45 }); }
// 25. few heard it live... but it made him the face of the Free French
{ const L = 'Very few people in France heard it live', a = at('But it would make him the face', 'face');
  sc(L, (ctx, t, lt) => {
    // night village, one lit window with a radio
    const g = ctx.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, '#1f2833'); g.addColorStop(1, '#3a4552'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    const r = H.rng(8); ctx.fillStyle = 'rgba(234,223,200,0.8)'; for (let i = 0; i < 50; i++) { ctx.globalAlpha = 0.3 + 0.4 * Math.sin(t * 2 + i); ctx.beginPath(); ctx.arc(r() * VW, r() * 400, 2 + r() * 2, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
    inkStyle(ctx, 6); for (let i = 0; i < 7; i++) { const x = 60 + i * 270, h = 260 + (i % 3) * 50; ctx.fillStyle = '#2f3a46'; ctx.fillRect(x, 1000 - h, 220, h); ctx.strokeRect(x, 1000 - h, 220, h); ctx.beginPath(); ctx.moveTo(x - 10, 1000 - h); ctx.lineTo(x + 110, 1000 - h - 90); ctx.lineTo(x + 230, 1000 - h); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = i === 4 ? '#E8C77A' : '#1c232b'; ctx.fillRect(x + 70, 1000 - h + 60, 80, 70); ctx.strokeRect(x + 70, 1000 - h + 60, 80, 70); }
    ctx.fillStyle = '#2a2f33'; ctx.fillRect(0, 1000, VW, 80);
    // waves from the lit window
    ctx.strokeStyle = 'rgba(232,199,122,0.8)'; ctx.lineWidth = 5; for (let i = 0; i < 3; i++) { const ph = (t * 0.8 + i / 3) % 1; ctx.globalAlpha = 1 - ph; ctx.beginPath(); ctx.arc(60 + 4 * 270 + 110, 1000 - 310 + 95, 50 + ph * 120, -2.4, -0.7); ctx.stroke(); } ctx.globalAlpha = 1;
    txt(ctx, 'listening live: hardly anyone', 560, 180, 60, { f: F.kal, w: 700, c: C.paper, a: win(lt, 0.3, 0.8) });
    // poster
    if (t > a - 0.4) { const p = pop(t, a - 0.3); ctx.save(); ctx.translate(1450, 560); ctx.rotate(0.04); ctx.scale(p * 1.25, p * 1.25); inkStyle(ctx, 9); ctx.fillStyle = C.paper; rr(ctx, -260, -360, 520, 720, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.blue; ctx.fillRect(-230, -330, 460, 120); txt(ctx, 'FREE FRENCH', 0, -270, 58, { c: C.white }); ctx.save(); ctx.beginPath(); ctx.rect(-230, -200, 460, 470); ctx.clip(); PX(ctx, 'deg', 0, 470, 1.25, { mouth: 'flat', brows: 'angry', still: true }, t); ctx.restore(); ctx.strokeRect(-230, -200, 460, 470); ctx.restore(); }
  });
  fx('pop', a - 0.3, { gain: 0.4 }); fx('ding', a, { gain: 0.3, f: 'E5' }); }
// 26. back to where we started: rewind
{ const L = 'Which brings us back';
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#3b4650', '#2a333b');
    ctx.save(); ctx.translate(960, 640); ctx.scale(0.75, 0.75); carriage(ctx, 0, 200, 1, { roll: 6 }); ctx.restore();
    // VHS-style rewind stripes
    for (let i = 0; i < 6; i++) { const y = ((i * 197 + lt * 900) % VH); ctx.fillStyle = 'rgba(234,223,200,0.12)'; ctx.fillRect(0, y, VW, 14); }
    const bl = Math.floor(t * 3) % 2; txt(ctx, '◀◀ REWIND', 300, 120, 64, { c: C.white, a: bl ? 1 : 0.5, al: 'left' });
    big(ctx, 'REMEMBER THIS?', 960, 900, 110, pop(lt, 0.2), { c: C.gold });
  });
  fx('whoosh', at('Which brings us back') + 0.05, { gain: 0.35, dur: 1.2 }); fx('riser', at('Which brings us back') + 0.05, { gain: 0.25, dur: 2 }); }
// 27. 21 June: the forest of Compiègne
{ const L = 'On June the twenty first, in the forest';
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'france', { lon: 2.7, lat: 49.2, z: 260 }, () => ({ cities: ['paris', 'compiegne'] }), (cam) => {
      const q = proj(cam, 2.83, 49.42); ctx.save(); ctx.translate(q[0], q[1] - 30 - Math.abs(Math.sin(t * 3)) * 10); inkStyle(ctx, 7); ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(0, -60, 40, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-30, -40); ctx.lineTo(0, 20); ctx.lineTo(30, -40); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(0, -60, 15, 0, TAU); ctx.fill(); ctx.restore();
      for (let i = 0; i < 8; i++) { const a2 = i * TAU / 8 + t * 0.2; pine(ctx, q[0] + Math.cos(a2) * 220, q[1] + Math.sin(a2) * 110 + 60, 0.5, false); }
    });
    chip(ctx, '21 JUNE 1940', pop(lt, 0.2), { col: C.slate });
    big(ctx, 'COMPIÈGNE FOREST', 960, 900, 100, pop(t, at(L, 'compiègne')), { c: C.paper });
  });
  fx('pop', at('On June the twenty first, in the forest') + 0.5, { gain: 0.3 }); }
// 28. Hitler arrives at the clearing
{ const L = 'Hitler arrived at the clearing', a = at(L, '1918');
  sc(L, (ctx, t, lt) => {
    c5clear(ctx, t, { rails: false });
    c5monument(ctx, 1500, 860, 1.0);
    // stone slab in the ground
    inkStyle(ctx, 7); ctx.fillStyle = '#BDB5A3'; ctx.beginPath(); ctx.ellipse(700, 960, 420, 70, 0, 0, TAU); ctx.fill(); ctx.stroke();
    const k = eout(win(lt, 0, 2.2)); PX(ctx, 'hit', lerp(-200, 560, k), 1040, 1.5, { walk: k < 1, mouth: 'smirk', brows: 'angry', armR: 'hip' }, t); PX(ctx, 'gen', lerp(-460, 300, k), 1040, 1.3, { walk: k < 1, mouth: 'flat' }, t + 1);
    if (t > a - 0.3) { sheet(ctx, 1500, 260, 520, 200, { k: pop(t, a - 0.2), title: ['GERMANY', 'SURRENDERED HERE'], tpx: 42, pad: 40, rot: -0.03 }); }
    tag(ctx, 'THE CLEARING', 960, 120, { px: 50, col: C.slate });
  });
  fx('tock', at('Hitler arrived at the clearing') + 0.5, { gain: 0.3 }); fx('tock', at('Hitler arrived at the clearing') + 1.0, { gain: 0.3 }); fx('pop', a - 0.2, { gain: 0.35 }); }
// 29. the carriage hauled out of the museum and put back on the exact spot
{ const L = 'His engineers had pulled the old', a = at(L, 'museum'), b = at('and put it back on the exact spot.', 'exact');
  sc(L, (ctx, t, lt) => {
    c5clear(ctx, t);
    // museum wall on the right with a hole
    inkStyle(ctx, 8); ctx.fillStyle = '#D9CFB8'; ctx.fillRect(1500, 330, 520, 600); ctx.strokeRect(1500, 330, 520, 600); ctx.fillStyle = '#8a5a46'; ctx.beginPath(); ctx.moveTo(1460, 340); ctx.lineTo(1820, 200); ctx.lineTo(2100, 340); ctx.closePath(); ctx.fill(); ctx.stroke(); txt(ctx, 'MUSÉE', 1760, 300, 46, { f: F.fell, ls: 10, c: C.ink }); ctx.fillStyle = '#2d2a26'; ctx.beginPath(); ctx.moveTo(1500, 470); ctx.lineTo(1570, 440); ctx.lineTo(1600, 500); ctx.lineTo(1650, 455); ctx.lineTo(1680, 560); ctx.lineTo(1670, 930); ctx.lineTo(1500, 930); ctx.closePath(); ctx.fill(); ctx.stroke();
    const k = eio(win(t, at(L) + 0.2, b)); const cx = lerp(1450, 760, k);
    // big X on the exact spot
    ctx.strokeStyle = C.red; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(680, 900); ctx.lineTo(840, 980); ctx.moveTo(840, 900); ctx.lineTo(680, 980); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1530, VH); ctx.clip(); carriage(ctx, cx, 915, 0.9, { roll: k > 0 && k < 1 ? -0.6 : 0 }); ctx.restore();
    for (let i = 0; i < 3; i++) PX(ctx, 'gsol', cx - 650 + i * 120, 1050, 0.75, { dir: -1, lean: 0.25, armL: 1.3, armR: 1.4, mouth: 'grit', brows: 'angry', seed: i, walk: k < 1 }, t + i);
    if (t > b - 0.2) { big(ctx, 'EXACT SPOT', 760, 180, 110, pop(t, b), { c: C.red }); tick(ctx, 1160, 180, 50, win(t, b + 0.2, b + 0.6)); }
    else big(ctx, 'OUT OF THE MUSEUM', 760, 180, 96, pop(t, a - 0.2), { c: C.paper });
  });
  fx('thud', at('His engineers had pulled the old') + 0.3, { gain: 0.4, f: 60 }); for (let i = 0; i < 4; i++) fx('stroke', at('His engineers had pulled the old') + 1 + i * 1.0, { material: 'pencil', gain: 0.2, dur: 0.4, minor: true }); fx('ding', b, { gain: 0.35, f: 'E6' }); }
// 30. Hitler sits in Foch's chair
{ const L = 'Hitler sat in the same chair', a = at(L, 'chair'), b = at(L, 'twenty');
  sc(L, (ctx, t, lt) => {
    // carriage interior: wood panels, windows to the forest
    ctx.fillStyle = '#6b5643'; ctx.fillRect(0, 0, VW, VH); ctx.fillStyle = '#5a4636'; for (let i = 0; i < 6; i++) ctx.fillRect(i * 340, 0, 20, 760);
    inkStyle(ctx, 8); for (let i = 0; i < 4; i++) { ctx.fillStyle = '#9fb7a4'; rr(ctx, 120 + i * 460, 140, 260, 300, 14); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = '#4a3a2c'; ctx.fillRect(0, 760, VW, 320);
    // the chair (back visible above the table)
    ctx.save(); ctx.translate(960, 760); inkStyle(ctx, 8); ctx.fillStyle = '#8a5a3c'; rr(ctx, -150, -420, 300, 380, 30); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9A4F3E'; rr(ctx, -110, -380, 220, 300, 20); ctx.fill(); ctx.stroke(); ctx.restore();
    PX(ctx, 'hit', 960, 960, 1.25, { mouth: 'smirk', brows: 'angry', armR: 'fwd', armL: 'fwd', noShadow: true }, t);
    // the table in front
    inkStyle(ctx, 9); ctx.fillStyle = '#5E7F5A'; ctx.fillRect(300, 820, 1320, 90); ctx.strokeRect(300, 820, 1320, 90); ctx.fillStyle = '#4a3a2c'; ctx.fillRect(360, 910, 40, 170); ctx.fillRect(1520, 910, 40, 170);
    sheet(ctx, 1260, 800, 220, 100, { lines: 2, rot: 0.05, calm: true });
    if (t > a - 0.3) { tag(ctx, "Foch's chair, 1918", 1400, 520, { px: 46, col: C.blue }); arrow(ctx, 1260, 560, 1110, 600, win(t, a - 0.2, a + 0.3), C.gold, 16); }
    if (t > b - 0.2) big(ctx, '22 YEARS LATER', 960, 160, 110, pop(t, b), { c: C.paper });
  }, { punch: a - at(L) + 0.2 });
  fx('pop', a - 0.2, { gain: 0.4 }); fx('impact', b, { gain: 0.3 }); }
// 31. next day: France signs
{ const L = 'The next day, France signed.', a = at(L, 'signed');
  sc(L, (ctx, t, lt) => {
    wood(ctx, '#5E7F5A', '#557352');
    sheet(ctx, 960, 560, 900, 880, { title: ['ARMISTICE'], tpx: 90, lines: 8, pad: 90, calm: true });
    // signature being written
    const p = win(t, a - 0.3, a + 0.7); ctx.save(); ctx.strokeStyle = '#2f3b6a'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); const n = Math.floor(40 * p); for (let i = 0; i <= n; i++) { const u = i / 40, x = 820 + u * 300, y = 860 + Math.sin(u * 22) * 18 - u * 20; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
    // the pen
    const u = clamp(p), px = 820 + u * 300, py = 860 + Math.sin(u * 22) * 18 - u * 20; ctx.save(); ctx.translate(px, py); ctx.rotate(-0.7); inkStyle(ctx, 6); ctx.fillStyle = C.ink; rr(ctx, -10, -200, 20, 190, 8); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-10, -10); ctx.lineTo(0, 12); ctx.lineTo(10, -10); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    chip(ctx, '22 JUNE 1940', pop(lt, 0.2), { col: C.slate });
  }, { quiet: true });
  fx('stroke', a - 0.3, { material: 'pencil', gain: 0.4, dur: 1.0 }); }
// 32. the monument blown up (no people)
{ const L = 'Then the Germans blew up the monument', a = at(L, 'blew');
  sc(L, (ctx, t, lt) => {
    c5clear(ctx, t, { rails: false });
    const k = clamp((t - a) / 0.4);
    if (k < 1) c5monument(ctx, 960, 900, 1.15);
    if (t > a) { const q = clamp((t - a) / 3); for (let i = 0; i < 16; i++) { const an = i / 16 * TAU, r = 80 + q * 360 + Math.sin(i * 3) * 40; ctx.fillStyle = `rgba(${150 + (i % 3) * 20},${145 + (i % 3) * 18},${135},${0.85 - q * 0.4})`; ctx.beginPath(); ctx.arc(960 + Math.cos(an) * r * 0.9, 640 + Math.sin(an) * r * 0.55 - q * 120, 120 + q * 140, 0, TAU); ctx.fill(); }
      const r2 = H.rng(3); ctx.fillStyle = '#BDB5A3'; inkStyle(ctx, 5); for (let i = 0; i < 14; i++) { const x = 960 + (r2() - 0.5) * 900 * Math.min(1, q * 2), y = 900 + r2() * 120; ctx.beginPath(); ctx.roundRect(x, y - 20, 30 + r2() * 40, 24, 6); ctx.fill(); ctx.stroke(); } }
    tag(ctx, 'THE 1918 MONUMENT', 960, 140, { px: 50, col: C.slate });
  }, { punch: a - at(L) + 0.2 });
  fx('impact', a, { gain: 0.6 }); fx('thud', a + 0.05, { gain: 0.6, f: 45 }); }
// 33. the carriage taken to Berlin as a trophy
{ const L = 'and took the carriage back to Berlin', a = at(L, 'trophy');
  sc(L, (ctx, t, lt) => {
    c5field(ctx, t, { y: 700, g: '#a8a283' }); ctx.fillStyle = '#8a8070'; ctx.fillRect(0, 860, VW, 180);
    const x = lerp(300, 1250, eio(clamp(lt / 3.8)));
    ctx.save(); ctx.translate(x, 0); inkStyle(ctx, 8); ctx.fillStyle = '#4a4f55'; ctx.fillRect(-560, 900, 1000, 40); ctx.strokeRect(-560, 900, 1000, 40); ctx.fillStyle = '#556472'; rr(ctx, 450, 760, 200, 180, 14); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9fb7c4'; rr(ctx, 500, 780, 110, 70, 8); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2c2c2c'; for (const wx of [-480, -320, 260, 380, 560]) { ctx.beginPath(); ctx.arc(wx, 960, 38, 0, TAU); ctx.fill(); ctx.stroke(); }
    carriage(ctx, -60, 910, 0.62, {}); ctx.restore();
    // road sign
    ctx.save(); ctx.translate(1700, 860); inkStyle(ctx, 8); ctx.fillStyle = '#6b5a45'; ctx.fillRect(-10, -300, 20, 300); ctx.strokeRect(-10, -300, 20, 300); ctx.fillStyle = C.white; ctx.beginPath(); ctx.moveTo(-170, -380); ctx.lineTo(130, -380); ctx.lineTo(190, -330); ctx.lineTo(130, -280); ctx.lineTo(-170, -280); ctx.closePath(); ctx.fill(); ctx.stroke(); txt(ctx, 'BERLIN', 0, -328, 56, { c: C.ink }); ctx.restore();
    stamp(ctx, 'TROPHY', 760, 300, win(t, a - 0.1, a + 0.15), { px: 110, col: C.gold });
  });
  fx('whoosh', at('and took the carriage back') + 0.1, { gain: 0.25, dur: 2 }); fx('stamp', a, { gain: 0.45 }); }
// 34. forty six days
{ const L = 'Forty six days.', a = at(L, 'forty');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#55606b', '#3b4650');
    const n = Math.max(1, Math.round(46 * eout(clamp((t - a + 0.1) / 1.2))));
    ctx.save(); ctx.translate(960, 560); ctx.rotate(Math.sin(t) * 0.02); inkStyle(ctx, 10); ctx.fillStyle = C.white; rr(ctx, -330, -330, 660, 660, 20); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.red; rr(ctx, -330, -330, 660, 150, 20); ctx.fill(); ctx.stroke(); txt(ctx, 'DAY', 0, -255, 80, { c: C.white }); txt(ctx, String(n), 0, 90, 330, { c: C.ink }); ctx.restore();
    txt(ctx, '10 MAY', 300, 560, 64, { f: F.fell, c: C.paper }); txt(ctx, '25 JUNE', 1620, 560, 64, { f: F.fell, c: C.paper, a: n >= 46 ? 1 : 0.3 });
    big(ctx, 'THAT\'S ALL IT TOOK', 960, 120, 90, pop(t, a + 1.3), { c: C.gold });
  }, { punch: 1.6 });
  for (let i = 0; i < 12; i++) fx('tick', a + i * 0.1, { gain: 0.25, minor: true }); fx('stamp', a + 1.3, { gain: 0.5 }); }
// 35. France cut in two: the occupied zone
{ const L = 'France was cut in two.', a = at(L, 'two'), b = at('Germany occupied the north', 'atlantic');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'france', { lon: 2.0, lat: 46.9, z: 78 }, () => ({ over: [{ k: 'occ', parent: 'fra', col: C.slateL, hatch: C.slate, p: win(t, a - 0.2, a + 1.6), from: [3, 50.5], r: 14 }], labels: t > a + 1 ? ['occx', 'esp', 'ita'] : ['fra', 'esp', 'ita'], cities: ['paris', 'bordeaux'] }), (cam) => {
      if (t > b - 0.3) { const P = [[-2.0, 47.4], [-1.1, 46.2], [-1.2, 44.4]].map((q) => proj(cam, q[0], q[1])); ctx.save(); ctx.strokeStyle = C.gold; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 5); ctx.beginPath(); const u = win(t, b - 0.3, b + 0.5); ctx.moveTo(P[0][0], P[0][1]); ctx.lineTo(lerp(P[0][0], P[1][0], clamp(u * 2)), lerp(P[0][1], P[1][1], clamp(u * 2))); if (u > 0.5) ctx.lineTo(lerp(P[1][0], P[2][0], (u - 0.5) * 2), lerp(P[1][1], P[2][1], (u - 0.5) * 2)); ctx.stroke(); ctx.restore(); }
    });
    if (t > b - 0.2) tag(ctx, 'THE WHOLE ATLANTIC COAST', 520, 940, { px: 42, col: C.slate });
    big(ctx, 'CUT IN TWO', 1400, 160, 100, pop(t, a), { c: C.paper });
  });
  fx('paper', a, { gain: 0.5 }); fx('stroke', b - 0.3, { material: 'marker', gain: 0.4, dur: 0.8 }); }
// 36. Vichy
{ const L = "In the south, Pétain's new government", a = at(L, 'vichy');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 2.0, lat: 46.9, z: 78 }, { lon: 2.6, lat: 46.2, z: 110 }, () => ({ over: [{ k: 'occ', parent: 'fra', col: C.slateL, hatch: C.slate }], col: { fra: '#9FB3C4' }, labels: ['occx', 'vichyx'], cities: t > a - 0.3 ? ['vichy', 'paris'] : ['paris'] }), (cam) => {
      if (t > a - 0.3) { const q = proj(cam, 3.43, 46.13); ctx.save(); ctx.translate(q[0] + 160, q[1] - 120); ctx.scale(pop(t, a - 0.2), pop(t, a - 0.2)); inkStyle(ctx, 6); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.moveTo(-36, -60); ctx.lineTo(36, -60); ctx.lineTo(26, 50); ctx.lineTo(-26, 50); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9fc4d6'; ctx.fillRect(-30, -20, 60, 64); ctx.restore(); txt(ctx, 'spa town', q[0] + 160, q[1] - 10, 44, { f: F.kal, w: 700, c: C.ink, st: C.paper, sw: 10 }); }
    });
    PX(ctx, 'pet', 1700, 1080, 1.1, { mouth: 'flat', brows: 'flat', dir: -1, look: -1 }, t);
    tag(ctx, "PÉTAIN'S FRANCE", 1600, 150, { px: 44, col: C.blue });
  });
  fx('pop', a - 0.2, { gain: 0.4 }); }
// 37. nearly two million prisoners (calm)
{ const L = 'Nearly two million French soldiers', a = at(L, 'million');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#3a434c', '#2a3138');
    const a0 = at(L, 'two'); for (let r = 0; r < 6; r++) for (let i = 0; i < 26; i++) { const lit = t > a0 + (r * 26 + i) * 0.008; ctx.save(); ctx.globalAlpha = lit ? 1 : 0.35; PX(ctx, 'fsolF', 110 + i * 66 + (r % 2) * 30, 480 + r * 100, 0.22, Object.assign({}, C5SIL, { outfit: lit ? '#7c8792' : '#5c6772', skin: lit ? '#7c8792' : '#5c6772', hatCol: lit ? '#7c8792' : '#5c6772', seed: r * 26 + i }), t + i); ctx.restore(); }
    const v = 1800000 * eout(clamp((t - a0) / 1.6)); if (t > a0 - 0.05) txt(ctx, (Math.round(v / 10000) * 10000).toLocaleString('en-GB'), 960, 220, 140, { c: C.paper });
    txt(ctx, 'French soldiers held as prisoners', 960, 340, 54, { f: F.kal, w: 700, c: C.paper, a: win(t, a, a + 0.5) });
  }, { quiet: true }); }
// 38. Hitler's dawn tour of Paris
{ const L = 'Early one morning, Hitler toured Paris', a = at(L, 'three'), b = at(L, 'never');
  sc(L, (ctx, t, lt) => {
    const g = ctx.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, '#5d6a80'); g.addColorStop(0.55, '#d9a58a'); g.addColorStop(1, '#e8c79a'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    ctx.fillStyle = 'rgba(240,200,140,0.8)'; ctx.beginPath(); ctx.arc(1500, 820, 110 + Math.sin(t) * 3, 0, TAU); ctx.fill();
    eiffel(ctx, 1150, 1000, 1.15, { col: '#3e3a40' }); c5paris(ctx, t, 1000, { col: '#4a4650', seed: 9 }); ctx.fillStyle = '#3a363c'; ctx.fillRect(0, 1000, VW, 80);
    // three small dark figures in front
    for (let i = 0; i < 3; i++) PX(ctx, i === 1 ? 'hit' : 'gen', 420 + i * 120 + lt * 8, 1040, 0.55, Object.assign({}, C5SIL, { outfit: '#1f1d22', skin: '#1f1d22', hatCol: '#1f1d22', hairCol: '#1f1d22', seed: i }), t + i);
    clock(ctx, 360, 300, 120, 5 + clamp((t - a + 0.5) / 2) * 3, (clamp((t - a + 0.5) / 2) * 180) % 60);
    if (t > a - 0.2) big(ctx, '~3 HOURS', 360, 500, 80, pop(t, a), { c: C.paper });
    if (t > b - 0.2) txt(ctx, 'and never came back', 600, 680, 72, { f: F.kal, w: 700, c: C.paper, st: C.ink, sw: 12, a: win(t, b, b + 0.5) });
    chip(ctx, '23 JUNE 1940 · DAWN', pop(lt, 0.2), { col: C.slate, x: 1300 });
  });
  for (let i = 0; i < 6; i++) fx('tick', a + i * 0.3, { gain: 0.2, minor: true }); }
// 39. the saddest moment between two allies (calm)
{ const L = 'Then came one of the saddest moments';
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#3a434c', '#2a3138'); sea(ctx, 640, t, { top: '#4a5560', bot: '#2f3840' });
    ship(ctx, 560, 760, 1.0, { col: '#5d6670', flag: C.dusk, smoke: false }); ship(ctx, 1360, 760, 1.0, { col: '#6d7680', flag: C.blue, smoke: false, flip: true });
    txt(ctx, 'Two allies', 960, 260, 90, { c: C.paper, a: win(lt, 0.4, 1.2) });
    tag(ctx, 'BRITAIN', 560, 890, { px: 40, col: C.dusk }); tag(ctx, 'FRANCE', 1360, 890, { px: 40, col: C.blue });
  }, { quiet: true }); }
// 40. Britain feared the French fleet would fall to Germany (calm)
{ const L = 'Britain was terrified', a = at(L, 'german');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#55606b', '#3b4650');
    // a row of French ships as counters on a table chart
    inkStyle(ctx, 8); ctx.fillStyle = '#B4C1BC'; rr(ctx, 160, 300, 1600, 620, 12); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 5; i++) ship(ctx, 380 + i * 290, 640 + (i % 2) * 70, 0.42, { col: '#6d7680', flag: C.blue, smoke: false });
    // a dashed arrow from the fleet towards a slate block marked '?'
    if (t > a - 0.5) { arrow(ctx, 1100, 760, 1560, 820, win(t, a - 0.5, a + 0.4), C.slate, 18); ctx.save(); ctx.translate(1620, 820); inkStyle(ctx, 7); ctx.fillStyle = C.slate; rr(ctx, -60, -50, 120, 100, 10); ctx.fill(); ctx.stroke(); txt(ctx, '?', 0, 4, 70, { c: C.white }); ctx.restore(); }
    txt(ctx, 'The French fleet', 960, 200, 80, { c: C.paper, a: win(lt, 0.2, 0.7) });
    txt(ctx, 'what if Germany took it?', 960, 1000, 56, { f: F.kal, w: 700, c: C.paper, a: win(t, a, a + 0.5) });
  }, { quiet: true }); }
// 41. Mers-el-Kébir, 3 July (calm)
{ const L = 'On July the third, at Mers el', a = at(L, 'ultimatum');
  sc(L, (ctx, t, lt) => {
    c5harbour(ctx, t);
    tag(ctx, 'MERS-EL-KÉBIR · ALGERIA', 560, 150, { px: 46, col: C.blue });
    chip(ctx, '3 JULY 1940', pop(lt, 0.2), { col: C.slate, x: 1350 });
    tag(ctx, 'THE BRITISH', 1660, 500, { px: 36, col: C.dusk });
    if (t > a - 0.2) { const p = win(t, a - 0.2, a + 0.4); envelope(ctx, lerp(1650, 1100, p), lerp(480, 420, p), 0.8, -0.05, {}); }
  }, { quiet: true });
  fx('paper', a, { gain: 0.35 }); }
// 42. the ultimatum: three options (calm)
{ const L = 'Join us, sail away', ws = ['join', 'sail', 'scuttle'].map((x) => at(L, x));
  sc(L, (ctx, t, lt) => {
    wood(ctx, '#5d4a38', '#4f3f30');
    sheet(ctx, 960, 560, 1000, 860, { title: ['ULTIMATUM'], tpx: 90, pad: 80, calm: true });
    const opt = ['1. JOIN THE BRITISH', '2. SAIL FAR AWAY', '3. SINK YOUR OWN SHIPS'];
    for (let i = 0; i < 3; i++) txt(ctx, opt[i], 960, 470 + i * 150, 62, { c: C.ink, a: win(t, ws[i] - 0.15, ws[i] + 0.25) });
    txt(ctx, 'or else', 960, 900, 54, { f: F.kal, w: 700, c: C.brick, a: win(lt, 2.6, 3.0) });
  }, { quiet: true });
  ws.forEach((x) => fx('typebar', x - 0.1, { gain: 0.3 })); }
// 43. the talks failed; the British opened fire (calm, distant)
{ const L = 'The talks failed', a = at(L, 'fire');
  sc(L, (ctx, t, lt) => {
    c5harbour(ctx, t, { top: '#9a8f80', bot: '#bfae94' });
    // distant muzzle flashes from the British ships on the horizon
    if (t > a - 0.1) for (let i = 0; i < 3; i++) { const ph = ((t - a) * 1.2 + i * 0.33) % 1; if (ph < 0.25) { ctx.fillStyle = `rgba(250,220,150,${1 - ph * 4})`; ctx.beginPath(); ctx.arc(1440 + i * 160, 585, 26, 0, TAU); ctx.fill(); } }
    if (t > a + 0.6) smokeCols(ctx, t, [300, 700], 760, { c: '50,50,50' });
    ctx.fillStyle = 'rgba(39,49,59,0.3)'; ctx.fillRect(0, 0, VW, VH);
    txt(ctx, 'The talks failed', 960, 200, 80, { c: C.paper, st: C.ink, sw: 12, a: win(lt, 0.2, 0.8) });
  }, { quiet: true });
  fx('thud', a + 0.1, { gain: 0.3, f: 50 }); fx('thud', a + 0.5, { gain: 0.25, f: 45 }); }
// 44. sombre card: the sailors
{ const L = 'Nearly thirteen hundred French sailors';
  sc(L, (ctx, t, lt) => sombre(ctx, lt, [{ s: 'Mers-el-Kébir, 3 July 1940', px: 50, f: F.fell, at: -0.6, c: C.slateL }, { s: 'Nearly 1,300', px: 130, at: -0.2 }, { s: 'French sailors were killed', px: 70, at: 0.8 }], { y: 380 }), { quiet: true }); }
// 45. Britain stood alone
{ const L = 'And Britain, with its empire, now stood alone.', a = at(L, 'alone');
  const grey = {}; ORDER.forEach((k) => { grey[k] = '#A9A79E'; }); grey.gbr = C.dusk; grey.nire = C.dusk;
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 6, lat: 50, z: 40 }, { lon: 4, lat: 50.5, z: 46 }, () => ({ col: grey, labels: ['gbr', 'ger', 'fra'], dim: 0.15 }));
    // white cliff edge + a lone soldier, bottom-left
    inkStyle(ctx, 8); ctx.fillStyle = '#EDE8DA'; ctx.beginPath(); ctx.moveTo(0, 820); ctx.lineTo(420, 840); ctx.lineTo(560, 1080); ctx.lineTo(0, 1080); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#7d8a68'; ctx.beginPath(); ctx.moveTo(0, 800); ctx.lineTo(430, 822); ctx.lineTo(420, 845); ctx.lineTo(0, 826); ctx.closePath(); ctx.fill(); ctx.stroke();
    PX(ctx, 'bsol', 260, 830, 1.0, { mouth: 'flat', brows: 'flat', look: 1, armR: 'hip' }, t);
    big(ctx, 'ALONE', 1200, 900, 150, pop(t, a), { c: C.paper });
  });
  fx('thud', a, { gain: 0.4, f: 50 }); }

kitExport({ timeOffset: 829.22 });
