// ===== Zorbly "Pompeii" kit: RUBBER HOSE (1930s cartoon look, warm sepia film, our own code). Loaded LAST.
// Overrides S (thick boiling ink line, flat fill), rArm (hose arms + white gloves), chapterOpen (iris title card),
// kitExport (adds the sepia film pass). Adds Pompeii props (p*) and the Bay of Naples map (bayMap).
Object.assign(C, { paper: '#EBDDBE', ink: '#20150E', white: '#F8F0DD', ember: '#E06A2C', emberL: '#F3A25A', emberD: '#A8441C',
  ash: '#8E8479', ashD: '#5E564E', ashL: '#C9C0B2', pum: '#D2C9B6', pumD: '#A39A88', stone: '#B9A88C', stoneD: '#8C7A60', stoneL: '#D8CCB2',
  roof: '#B5603E', roofD: '#7E3E28', plaster: '#E8D9B8', plasterD: '#C8B48E', plasterR: '#B8574A', vine: '#7A8540', vineD: '#4C5527', vineL: '#A9B36A',
  brownD: '#3E2A1C', sea: '#A9BDB6', seaD: '#7C9690', land: '#DCC9A0', landD: '#BFA77A', night: '#2E2A26', nightD: '#1E1A16' });
F.slab = '"Alfa Slab One"'; F.title = '"Shrikhand"'; F.deco = '"Limelight"'; F.scrawl = '"Permanent Marker"';
try { for (const f of ['400 40px "Alfa Slab One"', '400 40px "Shrikhand"', '400 40px "Limelight"', '400 40px "Permanent Marker"']) document.fonts.load(f, 'AZ09'); } catch (e) { }
DOMS.splice(0, DOMS.length, 'MOUNTAIN', 'NORMAL', 'WIND', 'COLUMN', 'BURIED', 'FORGOTTEN', 'LETTERS');
const NUMW = ['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT'];

// ---------- THE STYLE: flat fill + thick ink line that "boils" 8x a second (each stroke jitters by ~1 px) ----------
let SK = 0;
function S(ctx, d, fill, o = {}) { const p = P(d), lw = o.lw == null ? LW : o.lw; const m = ctx.getTransform(), k = Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) || 1;
  const fr = Math.floor(NOW * 8), j = ++SK, jx = (hsh(j, fr, 3) - 0.5) * 2.2 / k, jy = (hsh(j, fr, 5) - 0.5) * 2.2 / k;
  if (fill) { ctx.fillStyle = fill; ctx.fill(p); if (o.shade) { ctx.save(); ctx.clip(p); ctx.fillStyle = 'rgba(40,20,10,0.16)'; ctx.fill(P(o.shade)); ctx.restore(); }
    if (lw > 0 && !o.noline) { ctx.save(); ctx.translate(jx, jy); ctx.strokeStyle = o.line || C.ink; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.lineWidth = clamp(lw / 5, 0.5, 1.4) * 6.2 / k; ctx.stroke(p); ctx.restore(); } }
  else if (lw > 0) { ctx.save(); ctx.translate(jx * 0.6, jy * 0.6); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.lineWidth = lw * 0.9; ctx.strokeStyle = o.line || C.ink; ctx.stroke(p); ctx.restore(); } }
// rubber-hose arm: one smooth bend, sleeve cap, white four-finger glove
function rArm(c, sx, sy, a, len, col, u, held, w) { const [s1, s2] = a, x1 = sx + u * Math.sin(s1) * len, y1 = sy + Math.cos(s1) * len, x2 = x1 + u * Math.sin(s1 + s2) * len * 0.95, y2 = y1 + Math.cos(s1 + s2) * len * 0.95;
  const pth = (p) => { p.moveTo(sx, sy); p.quadraticCurveTo(x1, y1, x2, y2); };
  S(c, pth, null, { lw: 30, line: C.ink }); S(c, pth, null, { lw: 21, line: C[w.sk] || C.skin }); S(c, ell(sx, sy + 8, 24, 28), col, { lw: 4 });
  if (held) rHeld(c, x2, y2, Math.atan2(y2 - y1, x2 - x1), held, u);
  const an = Math.atan2(y2 - (y1 + y2) / 2 - (sy - y1) * 0.2, x2 - (x1 + x2) / 2);
  S(c, ell(x2 - Math.cos(an) * 19, y2 - Math.sin(an) * 19, 10, 17, an), C.white, { lw: 3.5 }); S(c, ell(x2, y2, 23, 21), C.white, { lw: 4 });
  for (const q of [-0.55, 0, 0.55]) L(c, [[x2 + Math.cos(an + q) * 7, y2 + Math.sin(an + q) * 7], [x2 + Math.cos(an + q) * 19, y2 + Math.sin(an + q) * 19]], 2.6, C.ink);
  return [x2, y2]; }

// ---------- cast ----------
Object.assign(RC, {
  elder: { tunic: '#9C4A36', toga: '#E8DCC4', stripe: '#9C4A36', hair: 'short', hc: C.hairG, sk: 'skin', fat: 0.55, bald: 1, old: 1, chin: 1 },
  admiral: { tunic: '#9C4A36', armor: 1, cloak: '#6E3A2A', hair: 'short', hc: C.hairG, sk: 'skin', fat: 0.55, bald: 1, old: 1, chin: 1 },
  younger: { tunic: '#C9B48A', hair: 'bowl', hc: C.hairB, sk: 'skin', young: 1 },
  mother: { tunic: '#8E9E86', hair: 'bun', hc: C.hairD, sk: 'skin', fem: 1 },
  rectina: { tunic: '#B98AA0', hair: 'bun', hc: C.hairR, sk: 'skin2', fem: 1 },
  pompon: { tunic: '#B79B6A', hair: 'curly', hc: C.hairD, beard: C.hairD, sk: 'skin2' },
  baker: { tunic: '#E8DCC4', hair: 'bald', hc: C.hairD, sk: 'skin2', apron: 1, fat: 0.3 },
  barmaid: { tunic: '#C98A5A', hair: 'long', hc: C.hairD, sk: 'skin3', fem: 1 },
  succ: { tunic: '#8FA0B5', hair: 'curly', hc: C.hairB, sk: 'skin' },
  sever: { tunic: '#B5A06A', hair: 'short', hc: C.hairD, beard: C.hairD, sk: 'skin2' },
  painter: { tunic: '#D9CFBA', hair: 'fringe', hc: C.hairD, sk: 'skin3', apron: 1 },
  pomp1: { tunic: '#C58A5E', hair: 'short', hc: C.hairD, sk: 'skin2' },
  pomp2: { tunic: '#8FA39A', hair: 'bun', hc: C.hairB, sk: 'skin', fem: 1 },
  pomp3: { tunic: '#B8A27A', hair: 'curly', hc: C.hairD, sk: 'skin3', kid: 1 },
  pomp4: { tunic: '#A0806A', hair: 'bald', hc: C.hairG, beard: C.hairG, sk: 'skin', old: 1 },
  pomp5: { tunic: '#9A8FB0', hair: 'long', hc: C.hairD, sk: 'skin2', fem: 1 },
  slave: { tunic: '#B5A88E', hair: 'crop', hc: C.hairD, sk: 'skin3' },
  strabo: { tunic: '#C9B28A', toga: '#E8DCC4', hair: 'curly', hc: C.hairG, beard: C.hairG, sk: 'skin', old: 1 },
  seneca: { tunic: C.white, toga: C.white, stripe: '#9C4A36', hair: 'bald', hc: C.hairG, beard: C.hairG, sk: 'skin', old: 1 },
  banker: { tunic: '#D2B57A', toga: '#EFE5CF', hair: 'short', hc: C.hairD, sk: 'skin2', fat: 0.4, chin: 1 },
  titus: { tunic: '#6E4A5A', toga: '#6E4A5A', stripe: C.gold, wreath: 'gold', hair: 'short', hc: C.hairD, sk: 'skin', chin: 1 },
  nero: { tunic: '#6E4A5A', toga: '#8A6070', stripe: C.gold, wreath: 'gold', hair: 'fringe', hc: C.hairR, beard: C.hairR, sk: 'skin', fat: 0.3 },
  sailor: { tunic: '#8FA0A8', hair: 'crop', hc: C.hairD, sk: 'skin2' },
  sailor2: { tunic: '#A89878', hair: 'curly', hc: C.hairB, beard: C.hairB, sk: 'skin3' },
  soldier: { tunic: '#9C4A36', armor: 1, helm: 'leg', hair: 'crop', hc: C.hairD, sk: 'skin' },
  ringlady: { tunic: '#9A7E9E', hair: 'bun', hc: C.hairD, sk: 'skin', fem: 1 },
  fontana: { tunic: '#2E2A3A', trousers: '#3A3030', hat: 'bowler', hair: 'short', hc: C.hairD, beard: C.hairD, sk: 'skin' },
  alcub: { tunic: '#7A3A2E', trousers: '#E8DCC4', hat: 'tricorn', hair: 'short', hc: C.hairG, sk: 'skin' },
  fiorelli: { tunic: '#2E2A26', trousers: '#2E2A26', hair: 'short', hc: C.hairD, moust: C.hairD, sk: 'skin' },
  digger: { tunic: '#B8A27A', trousers: '#6B5A44', hat: 'straw', hair: 'crop', hc: C.hairD, sk: 'skin2' },
  scientist: { tunic: '#E8E4DA', trousers: '#5A5A66', hair: 'bun', hc: C.hairB, sk: 'skin', fem: 1 },
  scientist2: { tunic: '#E8E4DA', trousers: '#4A4A56', hair: 'short', hc: C.hairD, sk: 'skin3' },
  student: { tunic: '#7A8EA8', trousers: '#3E4656', hair: 'short', hc: C.hairY, sk: 'skin' },
  pilot: { tunic: '#7A6448', trousers: '#5E4A34', hat: 'pilot', hair: 'crop', hc: C.hairB, sk: 'skin' },
  resident: { tunic: '#B86A4E', trousers: '#3E4656', hair: 'short', hc: C.hairD, sk: 'skin2' },
  resident2: { tunic: '#7E9A8A', trousers: '#5A4E44', hair: 'long', hc: C.hairD, sk: 'skin3', fem: 1 },
});

// ---------- film pass: sepia toning, vignette, gentle flicker, a scratch now and then ----------
const vign = () => cached('vign', VW, VH, (c, w, h) => { const gr = c.createRadialGradient(w / 2, h / 2, h * 0.32, w / 2, h / 2, h * 1.02); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(0.7, '#EFE2CC'); gr.addColorStop(1, '#8E6E4E'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
function film(ctx, t, tone = 0.72) { ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.globalAlpha = tone; ctx.fillStyle = '#9A6A3A'; ctx.fillRect(0, 0, VW, VH); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(vign(), 0, 0, VW, VH); ctx.restore();
  const f = Math.floor(t * 12); ctx.save(); ctx.fillStyle = '#000'; ctx.globalAlpha = 0.006 + hsh(f, 7) * 0.014; ctx.fillRect(0, 0, VW, VH); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(40,25,15,0.28)'; ctx.lineWidth = 1.4; for (let i = 0; i < 2; i++) if (hsh(f, 11 + i) < 0.22) { const x = hsh(f, 13 + i) * VW; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + (hsh(f, 17 + i) - 0.5) * 30, VH); ctx.stroke(); }
  ctx.fillStyle = 'rgba(30,20,12,0.4)'; for (let i = 0; i < 4; i++) if (hsh(f, 23 + i) < 0.45) { ctx.beginPath(); ctx.ellipse(hsh(f, 29 + i) * VW, hsh(f, 31 + i) * VH, 1.5 + hsh(f, 37 + i) * 3, 1 + hsh(f, 41 + i) * 2, hsh(f, 43 + i) * 3, 0, TAU); ctx.fill(); } ctx.restore(); }
function kitExport(o = {}) { kitExport0(o); const E = window.explainer; window.explainer = (ctx, W, H_, t) => { SK = 0; const M = ctx.getTransform(); E(ctx, W, H_, t); ctx.save(); ctx.setTransform(M); ctx.scale(W / VW, H_ / VH); film(ctx, t); ctx.restore(); };
  if (o.thumbnail) { const T0 = window.thumbnail; window.thumbnail = (ctx, W, H_) => { SK = 0; const M = ctx.getTransform(); T0(ctx, W, H_); ctx.save(); ctx.setTransform(M); ctx.scale(W / VW, H_ / VH); film(ctx, 0.5); ctx.restore(); }; } }

// ---------- chapter card: an iris opens on a sunburst, a round title plaque with a ribbon, a little Vesuvius ----------
function chapterOpen(no, title, years, o = {}) { CHAP.push({ no, title, years }); sc(o.at || 0, (ctx, t, lt) => {
  ctx.fillStyle = '#3A2716'; ctx.fillRect(-60, -60, VW + 120, VH + 120); rays(ctx, 960, 540, '#4E3620', 30, t * 0.09, 1900, 1);
  for (let i = 0; i < 3; i++) S(ctx, ell(960, 540, 900 - i * 40, 500 - i * 22), null, { lw: 6, line: i % 2 ? C.paper : '#6E5034' });
  const dr = eback(clamp(lt / 0.6)), wob = Math.sin(t * 2.2) * 0.012;
  g(ctx, 960, 520, 0.4 + 0.6 * dr, (c) => { S(c, ell(0, 0, 560, 380), C.paper, { lw: 9 }); S(c, ell(0, 0, 520, 342), null, { lw: 4, line: C.ink });
    pVesuvius(c, 330, 300, 0.22, { col: '#CDB98E', bare: 1 }); pVesuvius(c, -330, 300, 0.16, { col: '#D8C8A0', bare: 1 });
    S(c, 'M-470 -270 L470 -270 L430 -200 L470 -130 L-470 -130 L-430 -200Z', C.roof, { lw: 6 }); txt(c, 'CHAPTER ' + NUMW[no], 0, -200, 62, { f: F.deco, c: C.white });
    const ls = title.split('|'), px = Math.min(118, ...ls.map((l) => 118 * 820 / tw(c, l, 118, F.title, 400))); const y0 = ls.length > 1 ? -20 : 30;
    ls.forEach((l, i) => { c.save(); font(c, F.title, px, 400); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = px * 0.16; c.strokeStyle = C.ink; c.strokeText(l, 0, y0 + i * px * 1.08); c.fillStyle = C.roofD; c.fillText(l, 0, y0 + i * px * 1.08); c.restore(); });
    txt(c, years, 0, 200, 46, { f: F.slab, c: C.ink }); }, wob);
  rDominoRow(ctx, 210, 1010, 60, 0.42, DOMS.slice(0, no - 1).map(() => ''), () => 1, {}); if (no > 1) rDomino(ctx, 210 + (no - 1) * 60 + 30, 1010, 0.42, 0.3 * Math.sin(t * 2.4), '', { pips: no });
  if (o.art) o.art(ctx, t, lt); }, { card: true, nopush: true, id: 'card', trans: no > 1 ? 'iris' : undefined }); }

// ---------- clouds of puffs with ONE outline (ink pass, then fill pass, then highlights) ----------
function puffs(ctx, pts, col = C.ashL, colD, o = {}) { const ink = o.ink || C.ink; ctx.save(); ctx.fillStyle = ink; ctx.beginPath(); for (const [x, y, r] of pts) { ctx.moveTo(x + r + 6, y); ctx.arc(x, y, r + 6, 0, TAU); } ctx.fill();
  ctx.fillStyle = colD || shadeHex(col, -0.18); ctx.beginPath(); for (const [x, y, r] of pts) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU); } ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); for (const [x, y, r] of pts) { ctx.moveTo(x - r * 0.12 + r * 0.82, y - r * 0.14); ctx.arc(x - r * 0.12, y - r * 0.14, r * 0.82, 0, TAU); } ctx.fill();
  if (!o.noHi) { ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.beginPath(); for (const [x, y, r] of pts) { ctx.moveTo(x - r * 0.35 + r * 0.25, y - r * 0.4); ctx.arc(x - r * 0.35, y - r * 0.4, r * 0.25, 0, TAU); } ctx.fill(); } ctx.restore(); }

// ---------- Vesuvius: wide vine-striped mountain; o.erupt 0..1 column height share, o.top (column top y, local), o.dark,
// o.collapse 0..1 (column falls, surges race down both flanks), o.rim (ghost of the older, bigger volcano), o.flames
function pVesuvius(ctx, x, y, s = 1, o = {}) { g(ctx, x, y, s, (c) => {
  if (o.rim) { c.save(); c.globalAlpha *= o.rim; c.setLineDash([26, 18]); S(c, 'M-900 0 L-260 -880 Q0 -980 260 -880 L900 0', null, { lw: 7, line: C.ink }); c.setLineDash([]); c.restore(); }
  const col = o.col || '#9FA36A'; S(c, 'M-760 0 Q-520 -120 -330 -330 Q-220 -450 -120 -470 L-60 -440 L40 -478 L140 -452 Q260 -400 380 -270 Q560 -90 760 0Z', col, { lw: 7 });
  c.save(); c.clip(P('M-760 0 Q-520 -120 -330 -330 Q-220 -450 -120 -470 L-60 -440 L40 -478 L140 -452 Q260 -400 380 -270 Q560 -90 760 0Z'));
  if (!o.bare) for (let r = 0; r < 9; r++) { const yy = -40 - r * 46; for (let i = 0; i < 26; i++) { const xx = -700 + i * 56 + (r % 2) * 28; flat(c, ell(xx, yy, 13, 9), o.dark ? C.ashD : C.vineD, 0.75); } }
  flat(c, 'M-160 -470 L-60 -440 L40 -478 L140 -452 Q100 -380 0 -370 Q-100 -380 -160 -470Z', o.dark ? C.ashD : '#B9AE90', 0.9);
  if (o.ash) { c.globalAlpha *= o.ash; flat(c, box(-800, -520, 1600, 540), C.ashL); } c.restore();
  if (o.flames) for (let i = 0; i < 4; i++) { const fx = -300 + i * 190, fy = -230 - Math.abs(fx) * -0.1 - 140 + Math.abs(i - 1.5) * 60; flame(c, fx, fy, 0.45 * o.flames * (0.8 + 0.3 * Math.sin(NOW * 4 + i))); }
  const e = clamp(o.erupt || 0); if (e > 0) pColumn(c, -10, -470, (o.top || 560) * e, e, o);
  if (o.collapse) pCollapse(c, o.collapse, o); }); }
// the stone-pine column: trunk of rising puffs, an umbrella head; local base (x, y), height h (px up)
function pColumn(c, x, y, h, e, o = {}) { const T = NOW, dk = o.dark ? 1 : 0, col = dk ? C.ash : C.ashL, colD = dk ? C.ashD : C.ash;
  const pts = []; const n = 30; for (let i = 0; i < n; i++) { const q = ((i / n) + T * 0.06) % 1, yy = y - q * h * 0.86, w = 90 + q * 150; pts.push([x + Math.sin(i * 2.1 + T * 0.7) * w * 0.35, yy, w * 0.72]); }
  const top = y - h * 0.9; for (let i = 0; i < 18; i++) { const a = i / 17, xx = x + (a - 0.5) * (500 + 1100 * e) + Math.sin(T * 0.5 + i) * 20 + (o.drift || 0) * a * 400, yy = top - Math.sin(a * Math.PI) * 120 + hsh(i, 4) * 60; pts.push([xx, yy, 110 + hsh(i, 2) * 90 * e]); }
  puffs(c, pts, col, colD); if (o.glow) { c.save(); c.globalAlpha *= 0.5 * o.glow; flat(c, ell(x, y + 10, 120, 50), C.ember); c.restore(); } }
// surge: puff walls rolling down both flanks to distance u (0..1)
function pCollapse(c, u, o = {}) { const T = NOW; for (const sd of [-1, 1]) { const pts = []; const reach = 120 + u * 900; for (let i = 0; i < 20; i++) { const q = i / 19, xx = sd * (60 + q * reach), yy = -440 + q * (u > 0.6 ? 440 : 440 * q) - 30 + Math.sin(T * 2 + i) * 10; pts.push([xx, yy, 60 + q * 70 + Math.sin(T * 3 + i * 1.7) * 10]); } puffs(c, pts, C.ash, C.ashD); } }
// rolling surge front on flat ground: front at x, ground y, height h, dir +1 moves right
function pSurge(ctx, x, y, h, dir = 1, o = {}) { const T = NOW, pts = []; for (let i = 0; i < 34; i++) { const q = i / 33, xx = x - dir * q * 2200, hh = h * (0.35 + 0.65 * Math.min(1, q * 3)); for (let k = 0; k < 2; k++) pts.push([xx + Math.sin(T * 2.4 + i * 1.3 + k) * 18, y - hh * (0.25 + k * 0.6) + Math.cos(T * 1.8 + i) * 12, hh * (0.32 + 0.12 * hsh(i, k + 2))]); }
  puffs(ctx, pts, o.col || C.ash, o.colD || C.ashD); if (o.glow) { ctx.save(); ctx.globalAlpha *= 0.35; flat(ctx, box(x - dir * 2200, y - 40, 2200, 40), C.ember); ctx.restore(); } }
// falling pumice over the whole frame; dens 0..2
function pPumiceFall(ctx, dens = 1, o = {}) { const n = Math.floor(70 * dens), sp = o.speed || 330; for (let i = 0; i < n; i++) { const x = hsh(i, 1) * (VW + 200) - 100 + Math.sin(NOW + i) * 8, y = ((hsh(i, 2) * (VH + 140) + NOW * sp * (0.7 + hsh(i, 3) * 0.6)) % (VH + 140)) - 70, r = (o.big || 1) * (5 + hsh(i, 4) * 9);
  S(ctx, (p) => { for (let k = 0; k < 7; k++) { const a = k / 7 * TAU + i, rr = r * (0.75 + hsh(i, k + 5) * 0.4); k ? p.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : p.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } p.closePath(); }, o.dark ? C.ashD : C.pum, { lw: 2.6 }); } }
// pumice heap with a lumpy top at ground y, height h, between x0..x1
function pPile(ctx, x0, x1, y, h, seed = 3, col = C.pum) { const pts = []; for (let x = x0; x <= x1 + 1; x += 34) pts.push([x, y - h + Math.sin(x * 0.03 + seed) * 6 + hsh(x, seed) * 10]); S(ctx, (p) => { p.moveTo(x0, y + 20); pts.forEach(([a, b]) => p.lineTo(a, b)); p.lineTo(x1, y + 20); p.closePath(); }, col, { lw: 5 });
  ctx.save(); ctx.clip(P((p) => { p.moveTo(x0, y + 20); pts.forEach(([a, b]) => p.lineTo(a, b)); p.lineTo(x1, y + 20); p.closePath(); })); for (let i = 0; i < (x1 - x0) * h / 900; i++) flat(ctx, ell(x0 + hsh(i, seed, 1) * (x1 - x0), y - hsh(i, seed, 2) * h, 6 + hsh(i, 3) * 6, 4 + hsh(i, 4) * 4), C.pumD, 0.8); ctx.restore(); }

// ---------- the town ----------
// house front: w x h, red tile roof; o: door, win, shop (counter opening), sign, pumice (heap h), roofPile, sag 0..1, col
function pHouse(ctx, x, y, s = 1, o = {}) { g(ctx, x, y, s, (c) => { const w = o.w || 520, h = o.h || 360, col = o.col || C.plaster;
  S(c, box(-w / 2, -h, w, h), col, { lw: 6 }); flat(c, box(-w / 2, -70, w, 70), shadeHex(col, -0.2)); L(c, [[-w / 2, -70], [w / 2, -70]], 4);
  if (o.stripe !== false) flat(c, box(-w / 2, -h + 40, w, 18), C.plasterR, 0.8);
  const sag = clamp(o.sag || 0); if (sag < 0.98) { const dy = sag * 120; S(c, `M${-w / 2 - 40} ${-h} L${w / 2 + 40} ${-h} L${w / 2 - 20} ${-h - 90 + dy} L${-w / 2 + 20} ${-h - 90 + dy * 1.4}Z`, C.roof, { lw: 6 }); for (let i = 1; i < 10; i++) L(c, [[-w / 2 - 40 + i * (w + 80) / 10, -h], [-w / 2 + 20 + i * (w - 40) / 10, -h - 90 + dy * (1.4 - 0.4 * i / 10)]], 3, C.roofD); }
  else { for (let i = 0; i < 6; i++) S(c, box(-w / 2 + 20 + i * w / 6, -h - 20 + hsh(i, 2) * 30, w / 7, 20, 4), C.roof, { lw: 4 }); }
  if (o.roofPile) pPile(c, -w / 2 - 30, w / 2 + 30, -h - 86 + sag * 120, o.roofPile, 5);
  if (o.door !== false) { S(c, (p) => { p.moveTo(-60, 0); p.lineTo(-60, -170); p.arc(0, -170, 60, Math.PI, 0); p.lineTo(60, 0); p.closePath(); }, o.dark ? C.nightD : '#5A3E2A', { lw: 5 }); }
  if (o.shop) S(c, box(-w / 2 + 30, -220, 150, 220), '#4A3424', { lw: 5 });
  if (o.win !== false) for (const u of [-1, 1]) S(c, box(u * w * 0.3 - 30, -h + 90, 60, 50, 6), '#4A3424', { lw: 4 });
  if (o.sign) { S(c, box(-150, -h + 64, 300, 70, 6), C.white, { lw: 4 }); txt(c, o.sign, 0, -h + 100, 40, { f: F.slab, c: C.roofD, max: 280 }); }
  if (o.pumice) pPile(c, -w / 2 - 40, w / 2 + 40, 0, o.pumice, 7); }); }
// a street: high kerbs, basalt paving, 3 stepping stones, cart ruts, water running (o.water)
function pStreet(ctx, y, o = {}) { S(ctx, box(-60, y, VW + 120, VH - y + 60), '#8A7D6A', { lw: 0 }); for (let r = 0; r < 4; r++) for (let i = 0; i < 16; i++) S(ctx, `M${i * 140 - 40 + (r % 2) * 70} ${y + 60 + r * 70} l60 -20 l70 12 l-10 50 l-70 10Z`, shadeHex('#8A7D6A', -0.1 + hsh(i, r) * 0.15), { lw: 3 });
  for (const yy of [y, y + 320]) S(ctx, box(-60, yy - 40, VW + 120, 44), C.stoneL, { lw: 5 });
  if (o.water) { ctx.save(); ctx.strokeStyle = 'rgba(220,235,235,0.8)'; ctx.lineWidth = 5; for (let r = 0; r < 5; r++) { ctx.beginPath(); for (let x = -60; x < VW + 60; x += 30) { const v = y + 40 + r * 55 + Math.sin(x * 0.02 + r + NOW * 5) * 6; x < -40 ? ctx.moveTo(x, v) : ctx.lineTo(x, v); } ctx.stroke(); } ctx.restore(); }
  for (const u of [-1, 1]) L(ctx, [[-60, y + 150 + u * 60], [VW + 60, y + 150 + u * 60]], 6, 'rgba(40,30,20,0.45)');
  const sx = o.sx || 960; for (let i = 0; i < 3; i++) S(ctx, ell(sx, y + 60 + i * 95, 110, 34), C.stone, { lw: 6, shade: ell(sx, y + 72 + i * 95, 110, 30) }); }
// street-food counter (thermopolium) with jars sunk in; o.paint: painted ducks/rooster/dog panel; o.steam
function pCounter(ctx, x, y, s = 1, o = {}) { g(ctx, x, y, s, (c) => { S(c, box(-360, -260, 720, 260, 8), '#D9C9A4', { lw: 6 }); for (let i = 0; i < 40; i++) flat(c, box(-340 + hsh(i, 1) * 660, -240 + hsh(i, 2) * 220, 24, 14, 3), ['#C9A06A', '#A88C6A', '#E3D3B0', '#B98066'][i % 4], 0.9);
  if (o.paint) { S(c, box(-300, -220, 600, 170, 6), '#E8D6AA', { lw: 4 }); pDuck(c, -190, -110, 0.8); pDuck(c, -80, -120, 0.75, -1); pRooster(c, 60, -100, 0.8); pDogPaint(c, 200, -100, 0.75); }
  S(c, box(-380, -300, 760, 44, 8), C.stoneL, { lw: 6 }); for (const u of [-240, 0, 240]) { S(c, ell(u, -292, 70, 22), '#5A3E2A', { lw: 5 }); S(c, ell(u, -296, 54, 14), '#2E2018', { lw: 0 }); }
  if (o.steam) for (let i = 0; i < 3; i++) { const q = (NOW * 0.5 + i / 3) % 1; c.save(); c.globalAlpha *= 0.6 * (1 - q); curve(c, `M${-240 + i * 240} -320 q20 ${-40 - q * 60} 0 ${-90 - q * 120} q-20 -50 0 -100`, 6, C.white); c.restore(); } }); }
const pDuck = (c, x, y, s, u = 1) => g(c, x, y, s, (q) => { q.scale(u, 1); S(q, 'M-50 0 Q-60 -40 -10 -40 Q10 -70 40 -56 Q60 -48 54 -30 L76 -26 L54 -16 Q40 10 -50 0Z', '#C8B27A', { lw: 3.5 }); S(q, ell(30, -50, 18, 14), '#5E7A4E', { lw: 3 }); flat(q, ell(36, -52, 3), C.ink); });
const pRooster = (c, x, y, s) => g(c, x, y, s, (q) => { S(q, 'M-40 10 Q-60 -40 -20 -50 Q-10 -90 20 -80 Q40 -70 30 -40 Q50 -20 30 10Z', '#D08A5A', { lw: 3.5 }); S(q, 'M-40 -30 Q-90 -80 -70 -10Z', '#6A5A3A', { lw: 3 }); S(q, 'M10 -82 l6 -16 l8 12 l8 -10 l2 16Z', C.roof, { lw: 2.5 }); L(q, [[0, 10], [0, 34]], 4); L(q, [[16, 10], [18, 34]], 4); });
const pDogPaint = (c, x, y, s) => g(c, x, y, s, (q) => { S(q, 'M-70 -10 Q-70 -50 -20 -50 L40 -50 Q60 -70 76 -60 Q96 -50 90 -36 L70 -30 L60 -10 Z', '#9A7A54', { lw: 3.5 }); for (const u of [-60, -40, 30, 50]) L(q, [[u, -14], [u, 22]], 6, '#9A7A54'); L(q, [[-70, -40], [-96, -60]], 5, '#9A7A54'); flat(q, ell(78, -50, 3), C.ink); });
// clay jar (dolium/amphora): o.label
function pJar(ctx, x, y, s = 1, o = {}) { g(ctx, x, y, s, (c) => { S(c, 'M-40 -260 L40 -260 L48 -230 Q140 -180 120 -60 Q100 0 0 0 Q-100 0 -120 -60 Q-140 -180 -48 -230Z', o.col || '#C27B52', { lw: 5 }); for (const u of [-1, 1]) curve(c, `M${u * 40} -240 Q${u * 110} -250 ${u * 90} -180`, 10, o.col || '#C27B52'); if (o.label) txt(c, o.label, 0, -120, 46, { f: F.slab, c: C.white, max: 200 }); }); }
// round loaf scored into 8 segments
function pBread(ctx, x, y, s = 1) { g(ctx, x, y, s, (c) => { S(c, ell(0, 0, 120, 70), '#B8834E', { lw: 5, shade: ell(10, 20, 120, 60) }); S(c, ell(0, -6, 30, 18), '#9A6A3A', { lw: 3 }); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; L(c, [[Math.cos(a) * 32, -6 + Math.sin(a) * 19], [Math.cos(a) * 112, -6 + Math.sin(a) * 64]], 4, '#6E4426'); } }); }
// brick oven dome with a glowing mouth
function pOven(ctx, x, y, s = 1, o = {}) { g(ctx, x, y, s, (c) => { S(c, 'M-300 0 L-300 -160 Q-300 -420 0 -430 Q300 -420 300 -160 L300 0Z', '#B9764E', { lw: 6 }); for (let r = 0; r < 6; r++) L(c, [[-290, -40 - r * 55], [290, -40 - r * 55]], 3, '#8E5434'); S(c, (p) => { p.moveTo(-110, -40); p.lineTo(-110, -150); p.arc(0, -150, 110, Math.PI, 0); p.lineTo(110, -40); p.closePath(); }, '#2A1A10', { lw: 6 }); if (o.glow !== false) { c.save(); c.globalAlpha *= 0.55 + 0.2 * Math.sin(NOW * 7); flat(c, ell(0, -90, 80, 50), C.ember); c.restore(); } if (o.loaves) for (let i = 0; i < 3; i++) pBread(c, -60 + i * 60, -60, 0.32); S(c, box(-320, -40, 640, 40, 4), C.stoneL, { lw: 5 }); }); }
// hourglass millstone turned by a donkey; rot = turn angle
function pMill(ctx, x, y, s = 1, rot = 0) { g(ctx, x, y, s, (c) => { S(c, 'M-110 0 L110 0 L60 -150 L-60 -150Z', C.stoneD, { lw: 6 }); S(c, 'M-60 -150 L60 -150 L120 -320 L-120 -320Z', C.stone, { lw: 6 }); const bx = Math.cos(rot) * 240; S(c, `M0 -250 L${bx} ${-250 + Math.sin(rot) * 30}`, null, { lw: 14, line: C.brown }); for (let i = 0; i < 5; i++) flat(c, ell(-80 + i * 40, -250 + hsh(i, 9) * 40, 6), C.stoneD); }); }
function pDonkey(ctx, x, y, s = 1, o = {}) { g2(ctx, x, y, s, o, (c) => { const T = NOW + (o.ph || 0), wk = o.walk || 0, ph = T * 6 * wk;
  for (const [lx, k] of [[-90, 0], [-60, 1], [70, 0.5], [100, 1.5]]) { const sw = Math.sin(ph + k * Math.PI) * 0.35 * (wk ? 1 : 0); S(c, (p) => { p.moveTo(lx, -120); p.quadraticCurveTo(lx + 10, -60, lx + Math.sin(sw) * 70, -8); }, null, { lw: 24, line: C.ink }); S(c, (p) => { p.moveTo(lx, -120); p.quadraticCurveTo(lx + 10, -60, lx + Math.sin(sw) * 70, -8); }, null, { lw: 16, line: '#9A8A78' }); S(c, ell(lx + Math.sin(sw) * 70, -4, 16, 10), C.brownD, { lw: 3 }); }
  S(c, 'M-130 -110 Q-150 -190 -60 -196 L80 -196 Q150 -190 140 -110 Q120 -90 0 -90 Q-110 -88 -130 -110Z', '#9A8A78', { lw: 5 }); S(c, `M-130 -170 Q-180 -150 ${-176 + Math.sin(T * 3) * 8} -100`, null, { lw: 8, line: C.ink });
  g(c, 140, -190, 1, (h) => { h.rotate(Math.sin(T * 2) * 0.08 + (o.nod || 0)); S(h, 'M0 0 Q40 -60 90 -40 Q130 -20 120 20 Q90 50 50 40 Q10 30 0 0Z', '#9A8A78', { lw: 5 }); S(h, ell(110, 22, 22, 16), '#C9BBA6', { lw: 4 }); for (const u of [-1, 1]) S(h, `M${30 + u * 10} -30 Q${10 + u * 20} -150 ${34 + u * 14} -150 Q${50 + u * 10} -100 ${44 + u * 8} -26Z`, '#9A8A78', { lw: 4 }); S(h, ell(70, -10, 10, 15), C.white, { lw: 3 }); flat(h, ell(73, -8, 5, 9), C.ink); if (o.blind) S(h, box(46, -30, 60, 26, 8), C.brownD, { lw: 3 }); }); }); }
// plaster wall with cracks; o.lines: [[text, x, y, px, kind('scratch'|'paint'|'charcoal'), rot]] in local wall coords (top-left origin)
function pWall(ctx, x, y, w, h, o = {}) { S(ctx, box(x, y, w, h, 4), o.col || C.plaster, { lw: 6 }); flat(ctx, box(x, y + h - 60, w, 60), shadeHex(o.col || C.plaster, -0.25)); for (let i = 0; i < 5; i++) curve(ctx, `M${x + hsh(i, 1) * w} ${y + hsh(i, 2) * h} l${20 + hsh(i, 3) * 40} ${30 + hsh(i, 4) * 50} l${-10 + hsh(i, 5) * 30} ${40 + hsh(i, 6) * 40}`, 2.5, 'rgba(60,40,25,0.5)');
  (o.lines || []).forEach(([s, lx, ly, px, kind, rot, p]) => { if (p != null && p <= 0) return; ctx.save(); ctx.translate(x + lx, y + ly); ctx.rotate(rot || 0); const f = kind === 'paint' ? F.slab : F.scrawl; font(ctx, f, px, 400); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const ww = ctx.measureText(s).width, mx = w - 80; if (ww > mx) font(ctx, f, px * mx / ww, 400); if (p != null && p < 1) { ctx.beginPath(); ctx.rect(-w, -px, (ww + 40) * p - ww / 2 - 20 + w, px * 2); ctx.clip(); } ctx.fillStyle = kind === 'paint' ? C.plasterR : kind === 'charcoal' ? '#1A120C' : 'rgba(50,32,20,0.85)'; ctx.fillText(s, 0, 0); ctx.restore(); }); }
// amphitheatre in 3/4 view; o.crowd 0..1, o.fight
function pAmphi(ctx, x, y, s = 1, o = {}) { g(ctx, x, y, s, (c) => { S(c, ell(0, 0, 800, 330), C.stone, { lw: 7 }); for (let i = 0; i < 22; i++) { const a = Math.PI * (0.05 + i * 0.9 / 21); S(c, (p) => { const xx = Math.cos(a) * 800, yy = Math.sin(a) * 330; p.moveTo(xx - 22, yy + 10); p.lineTo(xx - 22, yy - 50); p.arc(xx, yy - 50, 22, Math.PI, 0); p.lineTo(xx + 22, yy + 10); }, '#5A4634', { lw: 3 }); }
  for (let r = 0; r < 4; r++) S(c, ell(0, -40, 700 - r * 70, 270 - r * 30), null, { lw: 3, line: C.stoneD }); S(c, ell(0, -40, 420, 140), '#E0CC9C', { lw: 6 });
  if (o.crowd) for (let i = 0; i < 160 * o.crowd; i++) { const a = hsh(i, 1) * TAU, rr = 0.68 + hsh(i, 2) * 0.28, bob = Math.abs(Math.sin(NOW * 6 + i)) * 6 * (o.fight || 0.3); flat(c, ell(Math.cos(a) * 760 * rr, -40 + Math.sin(a) * 300 * rr - bob, 9, 11), ['#9C4A36', '#6E5546', '#C9A15E', '#7F7A52'][i % 4]); } }); }
// quadrireme warship: hull, ram, painted eye, 4 banks of oars sweeping (o.row 0..1 speed), small sail
function pGalley(ctx, x, y, s = 1, o = {}) { g2(ctx, x, y + Math.sin(NOW * 1.4 + x * 0.01) * 6 * s, s, { dir: o.dir, rot: Math.sin(NOW * 1.1 + x * 0.013) * 0.02 }, (c) => { const T = NOW * (o.row == null ? 1 : o.row);
  L(c, [[-40, -120], [-40, -560]], 14, C.brown); S(c, `M-220 -520 L140 -520 Q${160 + Math.sin(NOW * 2) * 10} -380 140 -240 L-220 -240 Q${-200 + Math.sin(NOW * 2) * 10} -380 -220 -520Z`, o.sail || '#E8DCC4', { lw: 5 }); L(c, [[-230, -520], [150, -520]], 9, C.brown);
  for (let b = 0; b < 4; b++) for (let i = 0; i < 12; i++) { const ox = -380 + i * 64 + b * 8, sw = Math.sin(T * 3 + i * 0.25) * 40; L(c, [[ox, -70 + b * 16], [ox - 40 + sw, 90 + b * 14]], 5, '#6E5034'); }
  S(c, 'M-470 -130 L420 -130 Q470 -130 490 -70 L560 -40 L490 -20 Q420 40 -380 40 Q-470 0 -500 -170 Q-480 -150 -470 -130Z', o.hull || '#7A5236', { lw: 6 }); for (let b = 0; b < 4; b++) L(c, [[-420, -90 + b * 26], [430, -90 + b * 26]], 3, '#4E3422'); S(c, ell(380, -88, 22, 14), C.white, { lw: 3 }); flat(c, ell(386, -88, 8), C.ink); if (o.mark) txt(c, o.mark, -40, -380, 70, { f: F.slab, c: C.roofD }); }); }
// Italian stone pine (umbrella pine)
function pPine(ctx, x, y, s = 1, o = {}) { g(ctx, x, y, s, (c) => { S(c, 'M-24 0 Q-14 -300 -8 -520 L8 -520 Q16 -300 26 0Z', '#7A5A3E', { lw: 5 }); const pts = []; for (let i = 0; i < 11; i++) { const a = i / 10; pts.push([(a - 0.5) * 520 + Math.sin(NOW + i) * 4, -560 - Math.sin(a * Math.PI) * 80 + hsh(i, 3) * 30, 70 + hsh(i, 5) * 30]); } puffs(c, pts, o.col || '#7E8A4E', shadeHex(o.col || '#7E8A4E', -0.25)); }); }
// boat shed arches in the sea wall (no people drawn): o.n arches, o.boat
function pShed(ctx, x, y, s = 1, o = {}) { g(ctx, x, y, s, (c) => { const n = o.n || 5; S(c, box(-n * 170, -420, n * 340, 420), C.stone, { lw: 6 }); for (let r = 0; r < 10; r++) L(c, [[-n * 170, -r * 42], [n * 170, -r * 42]], 2.5, C.stoneD); for (let i = 0; i < n; i++) { const ax = -n * 170 + 170 + i * 340; S(c, (p) => { p.moveTo(ax - 110, 0); p.lineTo(ax - 110, -200); p.arc(ax, -200, 110, Math.PI, 0); p.lineTo(ax + 110, 0); p.closePath(); }, C.nightD, { lw: 6 }); if (o.boat && i === 1) S(c, `M${ax - 90} -30 Q${ax} 10 ${ax + 90} -30 L${ax + 70} -60 L${ax - 70} -60Z`, '#6E5034', { lw: 4 }); } }); }
// study desk with lamp, scrolls and a codex; o.write 0..1 (hand writes)
function pDesk(ctx, x, y, s = 1, o = {}) { g(ctx, x, y, s, (c) => { S(c, box(-320, -40, 640, 40, 6), '#8A6040', { lw: 6 }); for (const u of [-1, 1]) S(c, box(u * 260 - 20, 0, 40, 220), '#6E4A30', { lw: 5 }); for (let i = 0; i < 4; i++) { S(c, ell(-240 + i * 46, -70, 22, 30), C.paperD, { lw: 4 }); } S(c, 'M-20 -50 L200 -60 L210 -48 L-10 -40Z', C.white, { lw: 4 }); for (let i = 0; i < 4; i++) L(c, [[10, -50 + i * 0], [170 - i * 20, -56 + i * 1.5]], 2, C.soft); S(c, box(230, -110, 50, 70, 8), '#C9A15E', { lw: 4 }); flame(c, 255, -112, 0.28 + 0.04 * Math.sin(NOW * 8)); }); }
// ash layer with an abstract hollow (never a body), plaster level u 0..1, bucket pouring when pour > 0
function pHollow(ctx, x, y, w, h, u = 0, o = {}) { S(ctx, box(x, y, w, h), C.ashL, { lw: 6 }); for (let r = 0; r < 7; r++) curve(ctx, `M${x} ${y + 30 + r * h / 7} Q${x + w / 2} ${y + 20 + r * h / 7 + Math.sin(r) * 10} ${x + w} ${y + 34 + r * h / 7}`, 2.5, C.ash);
  const hp = `M${x + w * 0.28} ${y + h * 0.55} Q${x + w * 0.3} ${y + h * 0.38} ${x + w * 0.45} ${y + h * 0.4} Q${x + w * 0.62} ${y + h * 0.36} ${x + w * 0.72} ${y + h * 0.48} Q${x + w * 0.74} ${y + h * 0.66} ${x + w * 0.55} ${y + h * 0.67} Q${x + w * 0.36} ${y + h * 0.7} ${x + w * 0.28} ${y + h * 0.55}Z`;
  S(ctx, hp, '#3A322C', { lw: 5 }); if (u > 0) { ctx.save(); ctx.clip(P(hp)); flat(ctx, box(x, y + h * (0.7 - 0.36 * u), w, h), C.white); ctx.restore(); S(ctx, hp, null, { lw: 5 }); }
  S(ctx, box(x + w * 0.47, y - 10, 40, h * 0.42), '#3A322C', { lw: 4 }); if (o.pour) { ctx.save(); ctx.globalAlpha *= clamp(o.pour); L(ctx, [[x + w * 0.49, y - 140], [x + w * 0.49, y + h * 0.45]], 16, C.white); ctx.restore(); g(ctx, x + w * 0.5 + 40, y - 170, 1, (c) => { c.rotate(-0.9); S(c, 'M-60 -70 L60 -70 L46 50 L-46 50Z', '#9A8A78', { lw: 5 }); L(c, [[-60, -70], [60, -70]], 6); }); } }
// glass display case with an abstract plaster form and a label card
function pCase(ctx, x, y, s = 1, label = 'PLASTER CAST') { g(ctx, x, y, s, (c) => { S(c, box(-360, -40, 720, 80, 6), '#6E4A30', { lw: 5 }); S(c, 'M-300 -40 Q-260 -120 -120 -130 Q0 -170 140 -120 Q280 -110 300 -40Z', '#EFE7D6', { lw: 5 }); c.save(); c.globalAlpha *= 0.25; flat(c, box(-360, -380, 720, 340), '#DDEBEB'); c.restore(); S(c, box(-360, -380, 720, 340), null, { lw: 5 }); L(c, [[-300, -360], [-200, -60]], 3, 'rgba(255,255,255,0.6)'); S(c, box(-140, 60, 280, 60, 4), C.white, { lw: 4 }); txt(c, label, 0, 92, 30, { f: F.slab, c: C.ink, max: 260 }); }); }
// twin-engine bomber (side view), tilt (tipped onto its tail), ash on its wings
function pBomber(ctx, x, y, s = 1, o = {}) { g(ctx, x, y, s, (c) => { c.rotate(-(o.tilt || 0)); S(c, 'M-420 -40 Q-300 -70 300 -60 Q380 -56 400 -30 Q380 0 300 0 L-420 0Z', '#9AA09A', { lw: 6 }); S(c, 'M-420 -40 L-470 -150 L-430 -150 L-370 -50Z', '#9AA09A', { lw: 5 }); S(c, box(-90, -40, 260, 26, 8), '#7E847E', { lw: 5 }); for (const u of [-10, 120]) { S(c, box(u - 30, -66, 120, 46, 18), '#6E746E', { lw: 4 }); } S(c, 'M300 -60 Q350 -80 380 -50Z', '#C9DDE0', { lw: 4 }); for (const u of [-200, 200]) { L(c, [[u, 0], [u, 60]], 8); S(c, ell(u, 70, 26), C.ink, { lw: 0 }); } if (o.ash) pPile(c, -420, 400, -50, 30 * o.ash, 11, C.ashL); }); }
// DNA double helix, height h, rotating
function pDNA(ctx, x, y, h, o = {}) { const n = 18; for (let i = 0; i < n; i++) { const q = i / (n - 1), yy = y - h / 2 + q * h, a = q * 7 + NOW * 1.6, x1 = x + Math.sin(a) * 110, x2 = x - Math.sin(a) * 110; L(ctx, [[x1, yy], [x2, yy]], 6, i % 2 ? C.roof : '#7E8A4E'); S(ctx, ell(x1, yy, 14), C.white, { lw: 4 }); S(ctx, ell(x2, yy, 14), '#C9A15E', { lw: 4 }); } }
// seated / lying silhouettes are NOT drawn for victims. A memorial lamp + count is the quiet image (see sombre in kit_d).

// ---------- the Bay of Naples map ----------
const PLB = { misenum: [14.083, 40.785], naples: [14.25, 40.84], herc: [14.347, 40.806], vesuv: [14.426, 40.821], pompeii: [14.485, 40.75], stabiae: [14.487, 40.70], nuceria: [14.66, 40.745], cumae: [14.055, 40.848], puteoli: [14.12, 40.823], capri: [14.24, 40.55], ostia: [12.29, 41.75] };
const BAYCAM = { lon: 14.36, lat: 40.74, z: 1 };
const bproj = (cam, lon, lat) => [960 + (lon - cam.lon) * 2313 * cam.z, 540 - (lat - cam.lat) * 3055 * cam.z];
// bayMap(ctx, cam, o): o.dots: [[key, label, side]], o.plume 0..1 (ash fan to the south-east), o.wind 0..1 arrow, o.route [[keys], u], o.zone 0..1 red-zone ring, o.surge 0..1 (rings around Vesuvius), o.labels [[lon,lat,text,px]]
function bayMap(ctx, cam, o = {}) { ctx.fillStyle = C.sea; ctx.fillRect(-80, -80, VW + 160, VH + 160); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3; for (let r = 0; r < 14; r++) { ctx.beginPath(); for (let x = -80; x < VW + 80; x += 40) { const v = r * 90 + Math.sin(x * 0.01 + r * 1.7 + NOW * 0.8) * 8; x < -40 ? ctx.moveTo(x, v) : ctx.lineTo(x, v); } ctx.stroke(); } ctx.restore();
  const path = new Path2D(); for (const ring of BAY) { ring.forEach(([lo, la], i) => { const [px, py] = bproj(cam, lo, la); i ? path.lineTo(px, py) : path.moveTo(px, py); }); path.closePath(); }
  S(ctx, path, C.land, { lw: 6 }); ctx.save(); ctx.clip(path); for (let i = 0; i < 90; i++) { const lo = 13.9 + hsh(i, 1) * 1.0, la = 40.5 + hsh(i, 2) * 0.55, [px, py] = bproj(cam, lo, la); flat(ctx, ell(px, py, 16 * cam.z, 10 * cam.z), C.landD, 0.6); } ctx.restore();
  if (o.zone) { const [vx, vy] = bproj(cam, ...PLB.vesuv); ctx.save(); ctx.globalAlpha *= 0.3 * clamp(o.zone); flat(ctx, ell(vx, vy, 360 * cam.z * clamp(o.zone), 300 * cam.z * clamp(o.zone)), C.roof); ctx.restore(); S(ctx, ell(vx, vy, 360 * cam.z * clamp(o.zone), 300 * cam.z * clamp(o.zone)), null, { lw: 7, line: C.roofD }); }
  if (o.plume) { const [vx, vy] = bproj(cam, ...PLB.vesuv), u = clamp(o.plume), L_ = 900 * cam.z * u; ctx.save(); ctx.globalAlpha *= 0.55; S(ctx, (p) => { p.moveTo(vx, vy); p.lineTo(vx + Math.cos(0.42) * L_ - 160 * u, vy + Math.sin(0.42) * L_ - 220 * u); p.quadraticCurveTo(vx + L_ * 1.05, vy + L_ * 0.5, vx + Math.cos(0.82) * L_ + 120 * u, vy + Math.sin(0.82) * L_ + 60 * u); p.closePath(); }, C.ashD, { lw: 0 }); ctx.restore(); for (let i = 0; i < 40 * u; i++) { const a = 0.4 + hsh(i, 3) * 0.45, r = hsh(i, 4) * L_ * 0.95; flat(ctx, ell(vx + Math.cos(a) * r, vy + Math.sin(a) * r, 5, 5), C.ink, 0.5); } }
  if (o.surge) { const [vx, vy] = bproj(cam, ...PLB.vesuv); for (let k = 0; k < 3; k++) { const q = clamp(o.surge - k * 0.15); if (q <= 0) continue; S(ctx, ell(vx, vy, 60 + q * 260 * cam.z, 50 + q * 210 * cam.z), null, { lw: 8 - k * 2, line: C.emberD }); } }
  const [vx, vy] = bproj(cam, ...PLB.vesuv); g(ctx, vx, vy + 30 * cam.z, 0.16 * cam.z, (c) => pVesuvius(c, 0, 0, 1, { erupt: o.erupt || 0, top: 900, col: '#9FA36A' }));
  if (o.route) { const [keys, u] = o.route, pts = keys.map((k) => bproj(cam, ...(Array.isArray(k) ? k : PLB[k]))); ctx.save(); ctx.setLineDash([22, 16]); const tot = pts.length - 1, uu = clamp(u) * tot; S(ctx, (p) => { p.moveTo(...pts[0]); for (let i = 1; i <= Math.ceil(uu); i++) { const q = Math.min(1, uu - (i - 1)); p.lineTo(lerp(pts[i - 1][0], pts[i][0], q), lerp(pts[i - 1][1], pts[i][1], q)); } }, null, { lw: 8, line: C.roofD }); ctx.restore(); const i0 = Math.min(tot - 1, Math.floor(uu)), q = uu - i0; if (u > 0) { const px = lerp(pts[i0][0], pts[i0 + 1][0], q), py = lerp(pts[i0][1], pts[i0 + 1][1], q); pGalley(ctx, px, py + 10, 0.11, { dir: pts[i0 + 1][0] >= pts[i0][0] ? 1 : -1 }); } }
  if (o.wind) { const u = clamp(o.wind), [ax, ay] = bproj(cam, 14.25, 40.92); arrow(ctx, ax, ay, ax + 420 * u, ay + 260 * u, u, { w: 18, col: C.ink, bend: 0.1 }); txt(ctx, 'WIND', ax + 120, ay - 30, 46, { f: F.slab, c: C.ink }); }
  for (const [k, lab, side] of (o.dots || [])) { const [px, py] = bproj(cam, ...(Array.isArray(k) ? k : PLB[k])); S(ctx, ell(px, py, 14), C.roof, { lw: 5 }); const px_ = 44, w = tw(ctx, lab, px_, F.slab, 400); const lx = side === 'left' ? px - 26 - w / 2 : side === 'up' || side === 'down' ? px : px + 26 + w / 2, ly = side === 'up' ? py - 50 : side === 'down' ? py + 54 : py; S(ctx, box(lx - w / 2 - 14, ly - 30, w + 28, 60, 8), C.white, { lw: 4 }); txt(ctx, lab, lx, ly + 2, px_, { f: F.slab, c: C.ink }); }
  for (const [lo, la, s, px] of (o.labels || [])) { const [x, y] = bproj(cam, lo, la); txt(ctx, s, x, y, px || 50, { f: F.deco, c: C.seaD }); } }
const bayCam = (a, b, u) => ({ lon: lerp(a.lon, b.lon, eio(clamp(u))), lat: lerp(a.lat, b.lat, eio(clamp(u))), z: lerp(a.z, b.z, eio(clamp(u))) });
// bayShot(ctx, lt, s, from, to, o): camera move across the scene
const bayShot = (ctx, lt, s, a, b, o = {}) => bayMap(ctx, bayCam(a || BAYCAM, b || a || BAYCAM, lt / Math.max(0.5, s.d)), o);
// rubber-hose sky + rolling hills backdrop: o.dark 0..1 (ash darkness), o.sun
function pSky(ctx, o = {}) { const d = clamp(o.dark || 0); ctx.fillStyle = d > 0 ? mixHex(o.top || '#CFE0DC', '#2A241E', d) : (o.top || '#CFE0DC'); ctx.fillRect(-60, -60, VW + 120, VH + 120); if (o.sun && d < 0.6) { S(ctx, ell(o.sun[0], o.sun[1], 90), '#F4DFA0', { lw: 5 }); for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + NOW * 0.3; L(ctx, [[o.sun[0] + Math.cos(a) * 112, o.sun[1] + Math.sin(a) * 112], [o.sun[0] + Math.cos(a) * 140, o.sun[1] + Math.sin(a) * 140]], 6, C.ink); } } if (!o.noClouds && d < 0.5) for (let i = 0; i < 3; i++) cloud(ctx, ((hsh(i, 8) * 2400 + NOW * 16 * (0.5 + hsh(i, 2))) % 2400) - 240, 110 + hsh(i, 3) * 160, 0.55 + hsh(i, 5) * 0.3, C.white); }
function mixHex(a, b, u) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], u)).toString(16).padStart(2, '0')).join(''); }
function pHills(ctx, y, col = '#B7B47A', seed = 2) { torn(ctx, y, col, { seed, h: 50 }); }
