// ===== WW1: How It Started (Zorbly) — Chapter 6: "The Taxis of the Marne" (September – October 1914) =====
// Built on kit.js (passed with build.js --pre). Our own script, drawings and jokes. Halftone Dossier look.
PH = __PH__;
DURATION = PH[PH.length - 1].e + 1.2;

// ---------- chapter 6 geometry (lon, lat) ----------
const C6_MARNE = [[2.35, 48.82], [2.6, 48.86], [2.85, 48.95], [3.1, 48.97], [3.35, 49.03], [3.6, 49.02], [3.9, 49.05], [4.15, 48.98], [4.4, 48.95], [4.7, 48.85], [4.95, 48.7], [5.0, 48.45]];
const C6_AISNE = [[2.83, 49.42], [3.1, 49.38], [3.35, 49.39], [3.6, 49.42], [3.9, 49.45], [4.2, 49.5], [4.5, 49.5], [4.8, 49.42]];
const C6_FRONT = [[2.75, 51.13], [2.88, 50.86], [2.95, 50.62], [2.8, 50.3], [2.75, 50.0], [2.75, 49.7], [3.0, 49.55], [3.35, 49.42], [3.8, 49.37], [4.05, 49.32], [4.6, 49.22], [5.1, 49.25], [5.38, 49.22], [5.5, 48.95], [5.75, 48.88], [6.1, 48.85], [6.6, 48.55], [7.0, 48.3], [7.1, 48.0], [7.15, 47.7], [7.15, 47.5]];
// the northern half (Aisne -> sea), south to north, for the Race to the Sea
const C6_RACE = C6_FRONT.slice(0, 10).reverse();
const C6_A1 = [[2.6, 50.0], [2.45, 49.25], [3.2, 48.8]], C6_A2 = [[4.3, 50.0], [4.0, 49.3], [3.95, 48.8]], C6_PLAN = [[2.6, 50.0], [1.5, 49.1], [2.1, 48.35]];
const c6_dim = (k = 0.55, extra = {}) => Object.assign(Object.fromEntries(Object.keys(COL14).map((k2) => [k2, hexmix(COL14[k2], C.land, k)])), extra);

// ---------- chapter 6 props ----------
function c6_ruler(ctx, x0, y0, x1, y1, label, p, o = {}) {
  if (p <= 0) return; const u = eout(clamp(p)), ex = lerp(x0, x1, u), ey = lerp(y0, y1, u), ang = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(ex - x0, ey - y0);
  ctx.save(); ctx.translate(x0, y0); ctx.rotate(ang); inkStyle(ctx, 6); ctx.fillStyle = o.col || C.gold; rr(ctx, 0, -26, L, 52, 6); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 4; for (let x = 0; x <= L; x += 24) { ctx.beginPath(); ctx.moveTo(x, -26); ctx.lineTo(x, (x / 24) % 5 ? -12 : 2); ctx.stroke(); } ctx.restore();
  if (u > 0.8 && label) { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2; tag(ctx, label, mx + (o.dx || 0), my + (o.dy == null ? -80 : o.dy), { px: o.px || 56, col: C.ink, fc: C.gold }); }
}
function c6_night(ctx, t, o = {}) {
  flatBg(ctx, o.top || '#141a28', o.bot || '#2c3550');
  const r = H.rng(66); for (let i = 0; i < 70; i++) { const x = r() * VW, y = r() * (o.h || 600), f = 0.4 + 0.6 * Math.abs(Math.sin(t * (0.6 + r()) + i)); ctx.fillStyle = `rgba(250,243,225,${0.55 * f})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + r() * 2.5, 0, TAU); ctx.fill(); }
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = dotPat('#3d4e68', 24, 0.3, 0.79); ctx.globalAlpha = 0.6; ctx.fillRect(0, 0, VW, VH); ctx.restore();
}
// distant flashes on the horizon only (never anything firing on screen)
function c6_flashes(ctx, t, y, x0 = 0, x1 = VW) {
  for (let i = 0; i < 6; i++) { const slot = Math.floor(t * 1.7 + i * 0.37), r = H.rng(slot * 13 + i), ph = (t * 1.7 + i * 0.37) % 1; if (r() > 0.55) continue; const x = lerp(x0, x1, r()), a = Math.max(0, 1 - ph * 3);
    const g = ctx.createRadialGradient(x, y, 5, x, y, 160); g.addColorStop(0, `rgba(255,214,140,${0.75 * a})`); g.addColorStop(1, 'rgba(255,214,140,0)'); ctx.fillStyle = g; ctx.fillRect(x - 170, y - 170, 340, 340); }
}
function c6_truck(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 7); ctx.fillStyle = '#6E7468'; rr(ctx, -200, -200, 260, 150, 8); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5a6054'; rr(ctx, 60, -160, 120, 110, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#C9D4D6'; rr(ctx, 90, -145, 60, 45, 6); ctx.fill(); ctx.stroke();
  for (const wx of [-130, 120]) { ctx.fillStyle = '#2b2a26'; ctx.beginPath(); ctx.arc(wx, -40, 40, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#C9BFA5'; ctx.beginPath(); ctx.arc(wx, -40, 16, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function c6_bulb(ctx, x, y, s, glow, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (glow > 0) { ctx.save(); ctx.globalAlpha = glow; rays(ctx, 0, 0, 'rgba(224,174,56,0.35)', 14, t); ctx.restore(); }
  inkStyle(ctx, 8); ctx.fillStyle = glow > 0.3 ? '#FFE48A' : '#E8E0CC'; ctx.beginPath(); ctx.arc(0, -40, 90, Math.PI * 0.8, Math.PI * 2.2); ctx.lineTo(36, 60); ctx.lineTo(-36, 60); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8a8676'; rr(ctx, -40, 60, 80, 50, 8); ctx.fill(); ctx.stroke(); ctx.lineWidth = 5; for (const yy of [75, 92]) { ctx.beginPath(); ctx.moveTo(-40, yy); ctx.lineTo(40, yy); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-20, 50); ctx.lineTo(-20, -20); ctx.lineTo(0, 0); ctx.lineTo(20, -20); ctx.lineTo(20, 50); ctx.stroke(); ctx.restore(); }
// taxi meter: a brass box with a dial and rolling fare digits
function c6_meter(ctx, x, y, s, fare, t, spin) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 1.3) * 0.02); inkStyle(ctx, 10); ctx.fillStyle = 'rgba(36,31,28,0.3)'; rr(ctx, -260 + 16, -300 + 18, 520, 600, 30); ctx.fill(); ctx.fillStyle = '#C8A24C'; rr(ctx, -260, -300, 520, 600, 30); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(0, -70, 180, 0, TAU); ctx.fill(); ctx.stroke(); ctx.lineWidth = 6; for (let i = 0; i < 20; i++) { const a = i * TAU / 20; ctx.beginPath(); ctx.moveTo(Math.sin(a) * 150, -70 - Math.cos(a) * 150); ctx.lineTo(Math.sin(a) * 170, -70 - Math.cos(a) * 170); ctx.stroke(); }
  ctx.strokeStyle = C.red; ctx.lineWidth = 14; ctx.lineCap = 'round'; const a = spin; ctx.beginPath(); ctx.moveTo(0, -70); ctx.lineTo(Math.sin(a) * 140, -70 - Math.cos(a) * 140); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(0, -70, 16, 0, TAU); ctx.fill();
  inkStyle(ctx, 8); ctx.fillStyle = C.ink; rr(ctx, -200, 150, 400, 110, 12); ctx.fill(); txt(ctx, fare, 0, 207, 80, { f: F.mono, c: C.gold }); txt(ctx, 'TARIF', 0, 118, 36, { f: F.mono, c: C.ink });
  ctx.fillStyle = C.white; rr(ctx, 230, -280, 46, 120, 8); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.red; ctx.fillRect(236, -270, 34, 40); ctx.restore(); }
// a soldier's head with a kepi (for counting passengers)
function c6_head(ctx, x, y, s, p) { if (p <= 0) return; const k = 0.6 + 0.4 * eback(clamp(p)); ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); inkStyle(ctx, 6); ctx.fillStyle = C.skin; ctx.beginPath(); ctx.arc(0, 0, 40, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2F4A73'; rr(ctx, -34, -64, 68, 34, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.red; rr(ctx, -30, -82, 60, 22, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(-13, 4, 5, 0, TAU); ctx.arc(13, 4, 5, 0, TAU); ctx.fill(); ctx.restore(); }
// trench line drawn as a thick dark zigzag on a map, grown to p
function c6_zig(ctx, cam, pts, p, w = 14, col = C.ink) { if (p <= 0) return; const P = []; for (let i = 0; i < pts.length - 1; i++) { const a = proj(cam, ...pts[i]), b = proj(cam, ...pts[i + 1]), n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 14)); for (let j = 0; j < n; j++) P.push([lerp(a[0], b[0], j / n), lerp(a[1], b[1], j / n)]); } P.push(proj(cam, ...pts[pts.length - 1]));
  const n = Math.max(2, Math.floor(P.length * clamp(p))); ctx.save(); ctx.lineJoin = 'miter'; ctx.lineCap = 'round';
  const path = () => { ctx.beginPath(); for (let i = 0; i < n; i++) { const q = P[i], q2 = P[Math.min(P.length - 1, i + 1)], an = Math.atan2(q2[1] - q[1], q2[0] - q[0]) + Math.PI / 2, o = (i % 2 ? 1 : -1) * w * 0.55; const x = q[0] + Math.cos(an) * o, y = q[1] + Math.sin(an) * o; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } };
  ctx.strokeStyle = 'rgba(250,243,225,0.8)'; ctx.lineWidth = w + 10; path(); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore(); return P[n - 1]; }
// pulsing hatched "gap" marker at lon/lat
function c6_gap(ctx, cam, a, t) { if (a <= 0) return; const [x, y] = proj(cam, 3.55, 48.98), r = cam.z * 0.32; ctx.save(); ctx.globalAlpha = a * (0.55 + 0.25 * Math.sin(t * 6)); dotsRadial(ctx, x, y, r * 1.6, C.red, 18, 0.6); ctx.restore(); ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = C.red; ctx.lineWidth = 8; ctx.setLineDash([22, 14]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.ellipse(x, y, r * 1.2, r * 0.9, 0, 0, TAU); ctx.stroke(); ctx.restore(); return [x, y, r]; }
// a German HQ staff board with the right hook drawn on it
function c6_board(ctx, x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.02); inkStyle(ctx, 10); ctx.fillStyle = '#6f563d'; rr(ctx, -420, -300, 840, 600, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.land; rr(ctx, -380, -260, 760, 520, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = hexmix(C.blue, C.land, 0.5); ctx.beginPath(); ctx.moveTo(-380, -60); ctx.lineTo(60, -120); ctx.lineTo(80, 260); ctx.lineTo(-380, 260); ctx.closePath(); ctx.fill(); ctx.fillStyle = hexmix(C.slate, C.land, 0.4); ctx.beginPath(); ctx.moveTo(60, -120); ctx.lineTo(380, -200); ctx.lineTo(380, 260); ctx.lineTo(80, 260); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(-150, 60, 14, 0, TAU); ctx.fill(); txt(ctx, 'PARIS', -150, 100, 34, { f: F.hand, c: C.ink });
  const u = o.p == null ? 1 : o.p; inkStyle(ctx, 30); ctx.strokeStyle = C.slate; ctx.beginPath(); for (let i = 0; i <= 30 * u; i++) { const v = i / 30, px = lerp(250, -250, v) + Math.sin(v * Math.PI) * -40, py = -200 + v * 260 + Math.sin(v * Math.PI) * -120; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
  if (u > 0.95) { ctx.fillStyle = C.slate; ctx.beginPath(); ctx.moveTo(-290, 70); ctx.lineTo(-230, 20); ctx.lineTo(-215, 100); ctx.closePath(); ctx.fill(); }
  ctx.restore(); }

chapterOpen('Chapter 6', ['The Taxis of the Marne'], 'September – October 1914');

// ===== the hole in the hook =====
{ const L = 'Here\'s what the Germans didn\'t know.', a = at(L, 'know');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9A985', '#6f5a44', { fy: 880, panel: '#8a7656' });
    c6_board(ctx, 1220, 520, 0.9, t);
    PW(ctx, 'mol14', 420, 1060, 1.75, { dir: 1, mouth: 'smile', armR: 'point', brows: 'up' }, t);
    tag(ctx, 'GERMAN HQ', 1220, 850);
    // redaction bar lifts to show the line
    txt(ctx, 'WHAT THEY DIDN\'T KNOW', 960, 175, 74, { f: F.slab, c: C.ink });
    const r = eio(win(t, a - 0.3, a + 0.2)); ctx.fillStyle = C.ink; ctx.fillRect(460 + r * 1000, 125, 1000 * (1 - r), 100);
  });
  fx('tape', a - 0.3, { gain: 0.35 }); }

{ const L = 'Their right hook had a hole in it.', a = at(L, 'hook'), b = at(L, 'hole');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'west14', { lon: 3.4, lat: 49.4, z: 110 }, () => ({ col: c6_dim(0.5, { ger14: C.slate, fra14: hexmix(C.blue, C.land, 0.35) }), labels: ['bel', 'fra14'], cities: ['paris'] }), (cam) => {
      mapArrow(ctx, cam, [[6.0, 50.7], [3.2, 50.4], [2.8, 48.9]], win(t, at(L) - 0.2, a + 0.4), C.slate, 46);
      if (t > b - 0.1) { const [x, y] = proj(cam, 3.1, 49.65), u = eback(win(t, b - 0.1, b + 0.25)), R = 70 * u; ctx.save(); ctx.fillStyle = '#3a2c20'; ctx.beginPath(); for (let i = 0; i <= 24; i++) { const an = i * TAU / 24, rr2 = R * (0.85 + 0.25 * ((i * 7) % 3) / 2); i ? ctx.lineTo(x + Math.cos(an) * rr2, y + Math.sin(an) * rr2) : ctx.moveTo(x + Math.cos(an) * rr2, y + Math.sin(an) * rr2); } ctx.closePath(); ctx.fill(); ctx.strokeStyle = C.white; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); }
    });
    if (t > b - 0.1) stamp(ctx, 'A HOLE', 1450, 300, pop(t, b + 0.1), { px: 90, col: C.red, rot: 0.08 });
    big(ctx, 'THE RIGHT HOOK', 600, 150, 100, pop(t, a - 0.1), { c: C.paper });
  }, { punch: 1.6 });
  fx('whoosh', a - 0.2, { gain: 0.3 }); fx('slap', b, { gain: 0.5 }); fx('stamp', b + 0.15, { gain: 0.4 }); }

{ const L = 'The German First Army', a = at(L, 'first'), b = at(L, 'paris'), c = at(L, 'east'), d = at(L, 'instead');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 3.0, lat: 49.3, z: 120 }, 'paris14', () => ({ col: c6_dim(0.55, { ger14: C.slate }), cities: ['paris'] }), (cam) => {
      const [px, py] = proj(cam, 2.35, 48.85); ctx.save(); ctx.globalAlpha = 0.25 + 0.2 * Math.sin(t * 5) * (t > b ? 1 : 0); dotsRadial(ctx, px, py, 150, C.blue, 18, 0.5); ctx.restore();
      // the plan: around the west of Paris (ghost), then crossed out
      ctx.save(); ctx.globalAlpha = 0.55; ctx.setLineDash([20, 14]); const G = C6_PLAN.map((q) => proj(cam, ...q)); inkStyle(ctx, 10); ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.moveTo(...G[0]); ctx.quadraticCurveTo(G[1][0], G[1][1], G[2][0], G[2][1]); ctx.stroke(); ctx.restore();
      { const [gx, gy] = proj(cam, 1.65, 48.9); txt(ctx, 'THE PLAN', gx - 30, gy - 70, 36, { f: F.mono, c: C.ink }); cross(ctx, gx, gy, 70, win(t, d, d + 0.4)); }
      mapArrow(ctx, cam, C6_A1, win(t, a - 0.2, c + 0.4), C.slate, 46);
      { const [ax, ay] = proj(cam, 2.6, 49.9); tag(ctx, '1st ARMY', ax + 150, ay, { px: 40, col: C.slate }); }
      if (t > c - 0.1) { const [ex, ey] = proj(cam, 3.2, 48.8); tag(ctx, 'EAST OF PARIS', ex + 60, ey + 110, { px: 42, col: C.red }); }
    });
  });
  fx('whoosh', a, { gain: 0.3 }); fx('pop', c, { gain: 0.35 }); fx('stroke', d, { gain: 0.35 }); }

{ const L = 'And as it marched, a gap opened', a = at(L, 'gap'), b = at(L, 'second');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'paris14', { lon: 3.4, lat: 49.1, z: 150 }, () => ({ col: c6_dim(0.55, { ger14: C.slate }), cities: ['paris'] }), (cam) => {
      mapArrow(ctx, cam, C6_A1, 1, C.slate, 46);
      mapArrow(ctx, cam, C6_A2, win(t, b - 0.3, b + 0.5), C.slate, 46);
      { const [ax, ay] = proj(cam, 2.55, 49.75); tag(ctx, '1st ARMY', ax - 40, ay, { px: 40, col: C.slate }); }
      if (t > b - 0.3) { const [ax, ay] = proj(cam, 4.25, 49.75); tag(ctx, '2nd ARMY', ax + 60, ay, { px: 40, col: C.slate, }); }
      const g = c6_gap(ctx, cam, win(t, a, a + 0.5), t);
      if (g && t > a + 0.2) txt(ctx, 'GAP', g[0], g[1], 70, { f: F.slab, c: C.red, st: C.white, sw: 12, a: win(t, a + 0.2, a + 0.5) });
    });
  });
  fx('whoosh', b - 0.2, { gain: 0.3 }); fx('glitch', a, { gain: 0.3 }); }

{ const L = 'A gap about fifty kilometres wide.', a = at(L, 'fifty');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 3.4, lat: 49.1, z: 150 }, { lon: 3.55, lat: 49.05, z: 300 }, () => ({ col: c6_dim(0.55, { ger14: C.slate }) }), (cam) => {
      mapArrow(ctx, cam, C6_A1, 1, C.slate, 50); mapArrow(ctx, cam, C6_A2, 1, C.slate, 50);
      c6_gap(ctx, cam, 1, t);
      const [x0, y0] = proj(cam, 3.22, 49.15), [x1] = proj(cam, 3.9, 49.15);
      c6_ruler(ctx, x0, y0 - 200, x1, y0 - 200, '~50 KM', win(t, a - 0.2, a + 0.5), { px: 70 });
    });
  }, { punch: 1.0 });
  fx('roller', a - 0.2, { gain: 0.35 }); fx('ding', a + 0.4, { gain: 0.3 }); }

{ const L = 'French planes spotted it.', a = at(L, 'planes'), b = at(L, 'spotted');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 3.55, lat: 49.05, z: 220 }, { lon: 3.5, lat: 49.0, z: 200 }, () => ({ col: c6_dim(0.55, { ger14: C.slate }), dim: 0.15 }), (cam) => {
      mapArrow(ctx, cam, C6_A1, 1, C.slate, 50); mapArrow(ctx, cam, C6_A2, 1, C.slate, 50);
      c6_gap(ctx, cam, t > b ? 1 : 0.3, t);
    });
    // plane shadow + plane sweeping over
    const px = lerp(-300, 2100, clamp(lt / 3.2)); ctx.save(); ctx.globalAlpha = 0.25; plane(ctx, px - 120, 760, 1.0, C.ink, 0.05, { lw: 0 }); ctx.restore();
    plane(ctx, px, 330 + Math.sin(t * 3) * 14, 1.25, '#C8B48A', 0.05 + Math.sin(t * 2) * 0.03);
    if (t > b - 0.1) stamp(ctx, 'SPOTTED', 1500, 860, pop(t, b), { px: 90, col: C.red, rot: -0.1 });
  });
  fx('whoosh', a, { gain: 0.4, dur: 1.4 }); fx('stamp', b, { gain: 0.45 }); }

{ const L = 'French planes spotted it.', a = at(L, 'so'), b = at(L, 'gallieni');
  sc([L, 'so'], (ctx, t, lt) => {
    mugshot(ctx, 'gal', 'JOSEPH GALLIENI', t, lt, { sub: 'MILITARY GOVERNOR OF PARIS', p: { mouth: 'flat', brows: 'up' } });
    tag(ctx, 'AGE 65', 330, 300, { px: 50, col: C.ox });
    if (t > at(L, 'defending') - 0.1) { const u = win(t, at(L, 'defending') - 0.1, at(L, 'defending') + 0.3); ctx.save(); ctx.globalAlpha = u; eiffel(ctx, 1560, 820, 0.7); ctx.restore(); txt(ctx, 'DEFENDING PARIS', 1560, 860, 42, { f: F.mono, c: C.ink, a: u }); }
  });
  fx('shutter', a - 0.1, { gain: 0.45 }); }

{ const L = 'And Gallieni had an idea.', a = at(L, 'idea');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.gold, { r: 1000 });
    PW(ctx, 'gal', 820, 1090, 2.2, { dir: 1, mouth: t > a ? 'grin' : 'flat', brows: t > a ? 'up' : 'worry', armR: t > a ? 'up' : 'hip', armL: 'hip', eyes: t > a ? 'wide' : null }, t);
    c6_bulb(ctx, 1330, 300, 1.2, win(t, a - 0.1, a + 0.3), t);
    if (t > a) stamp(ctx, 'IDEA', 1560, 640, pop(t, a + 0.1), { px: 100, col: C.red, rot: 0.1 });
  }, { punch: 1.7 });
  fx('ding', at(L, 'idea'), { gain: 0.5 }); fx('stamp', a + 0.15, { gain: 0.35 }); }

// ===== Joffre and lunch =====
{ const L = 'The French commander, General Joffre', a = at(L, 'joffre'), b = at(L, 'big'), c = at(L, 'calm'), d = at(L, 'lunch');
  sc(L, (ctx, t, lt) => {
    mugshot(ctx, 'jof', 'JOSEPH JOFFRE', t, lt, { sub: 'FRENCH COMMANDER-IN-CHIEF', p: { mouth: 'smile', brows: null } });
    if (t > b - 0.1) tag(ctx, 'BIG', 330, 330, { px: 70, col: C.navy });
    if (t > c - 0.1) tag(ctx, 'CALM', 1590, 330, { px: 70, col: C.navy });
    if (t > d - 0.2) { const u = eback(win(t, d - 0.2, d + 0.2)); ctx.save(); ctx.translate(1590, 640); ctx.scale(u, u); inkStyle(ctx, 7); ctx.fillStyle = C.white; ctx.beginPath(); ctx.ellipse(0, 0, 130, 60, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, 80, 34, 0, 0, TAU); ctx.stroke(); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-170, -50); ctx.lineTo(-170, 60); ctx.moveTo(170, -50); ctx.lineTo(170, 60); ctx.stroke(); ctx.restore(); txt(ctx, 'NEVER SKIPS LUNCH', 1590, 760, 44, { f: F.slab, c: C.ink, a: win(t, d, d + 0.3) }); }
  });
  fx('shutter', at(L) - 0.05, { gain: 0.45 }); fx('pop', b, { gain: 0.3 }); fx('pop', c, { gain: 0.3 }); fx('ding', d, { gain: 0.4 }); }

{ const L = 'Even in the middle of the biggest crisis', a = at(L, 'crisis'), b = at(L, 'lunch');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#C9B994', '#6f5a44', { fy: 860, stripes: true });
    clock(ctx, 1640, 230, 120, 12, 0);
    // panicking officers running behind
    for (let i = 0; i < 3; i++) { const ph = (t * 0.35 + i / 3) % 1, dir = i % 2 ? -1 : 1, x = dir > 0 ? lerp(-200, 2100, ph) : lerp(2100, -200, ph); PW(ctx, 'fsol', x, 880, 1.0, { dir, walk: true, mouth: 'shout', brows: 'worry', eyes: 'wide', sweat: true, armL: 'up', armR: 'up', seed: i }, t * 1.6 + i); }
    leaflets(ctx, t, 14, { seed: 6, y1: 860 });
    // Joffre at the table, eating calmly
    const chew = Math.sin(t * 9) > 0;
    PW(ctx, 'jof', 960, 1075, 1.9, { mouth: chew ? 'flat' : 'o', brows: null, eyes: 'happy', armL: 'fwd', armR: 'fwd', noShadow: true }, t);
    ctx.fillStyle = C.white; inkStyle(ctx, 6); ctx.beginPath(); ctx.moveTo(910, 700); ctx.lineTo(1010, 700); ctx.lineTo(960, 790); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#F4EAD0'; inkStyle(ctx, 8); rr(ctx, 500, 800, 920, 60, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#E8DEC4'; ctx.fillRect(520, 860, 880, 220); ctx.strokeRect(520, 860, 880, 220);
    ctx.fillStyle = C.white; ctx.beginPath(); ctx.ellipse(960, 800, 150, 34, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9A5B36'; ctx.beginPath(); ctx.ellipse(960, 792, 70, 18, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(760, 760); ctx.lineTo(760, 830); ctx.moveTo(1160, 760); ctx.lineTo(1160, 830); ctx.stroke();
    if (t > a - 0.1) tag(ctx, 'CRISIS!', 330, 260, { px: 60, col: C.red });
    txt(ctx, '12:00', 1640, 400, 46, { f: F.mono, c: C.ink });
    if (t > b - 0.1) stamp(ctx, 'LUNCH. EVERY DAY.', 960, 200, pop(t, b), { px: 84, col: C.red, rot: -0.05 });
  }, { punch: 4.0 });
  fx('paper', at(L) + 0.3, { gain: 0.3 }); fx('buzz', a, { gain: 0.25 }); fx('stamp', b, { gain: 0.55 }); fx('bell', b + 0.6, { gain: 0.25 }); }

// ===== 5 September: the turn =====
{ const L = 'But he saw the gap too', a = at(L, 'gap'), b = at(L, 'fifth'), c = at(L, 'turned'), d = at('and attacked.', 'attacked');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 3.4, lat: 48.9, z: 130 }, 'paris14', () => ({ col: c6_dim(0.55, { ger14: C.slate, fra14: hexmix(C.blue, C.land, 0.3) }), cities: ['paris'] }), (cam) => {
      mapArrow(ctx, cam, C6_A1, 1, C.slate, 40); mapArrow(ctx, cam, C6_A2, 1, C.slate, 40);
      c6_gap(ctx, cam, win(t, a - 0.2, a + 0.3), t);
      const turn = win(t, c, c + 0.6);
      [[2.55, 4.4], [3.25, 4.4], [4.0, 4.4], [4.8, 4.4]].forEach(([lon], i) => {
        if (turn < 1) { ctx.save(); ctx.globalAlpha = 1 - turn; mapArrow(ctx, cam, [[lon, 48.75], [lon, 48.45]], 1, C.blue, 30); ctx.restore(); }
        if (turn > 0) mapArrow(ctx, cam, [[lon, 48.25], [lon + (i === 0 ? 0.25 : 0), 48.6], [lon + (i === 0 ? 0.45 : 0), 48.75]], win(t, c + i * 0.1, c + 0.8 + i * 0.1), C.blue, 34);
      });
    });
    chip(ctx, '5 SEPTEMBER 1914', win(t, b - 0.2, b + 0.2), { col: C.navy });
    if (t > c) big(ctx, 'ABOUT TURN!', 1360, 170, 100, pop(t, c + 0.1), { c: C.paper });
    if (t > d - 0.1) stamp(ctx, 'ATTACK', 560, 820, pop(t, d), { px: 130, col: C.red, rot: -0.08 });
  }, { punch: 6.2 });
  fx('pop', b, { gain: 0.3 }); fx('swish', c, { gain: 0.4 }); fx('impact', d, { gain: 0.55 }); }

{ const L = 'This was the First Battle of the Marne', a = at(L, 'marne'), b = at(L, 'river');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'paris14', { lon: 3.6, lat: 48.95, z: 130 }, () => ({ col: c6_dim(0.55, { ger14: C.slate, fra14: hexmix(C.blue, C.land, 0.3) }), cities: ['paris', 'reims'], lines: [{ pts: C6_MARNE, col: '#3E6A8E', w: 11, p: win(t, at(L), a + 0.2) }] }), (cam) => {
      if (t > a - 0.1) { const [mx, my] = proj(cam, 3.75, 49.04); big(ctx, 'THE MARNE', mx, my - 110, 130, pop(t, a - 0.05), { c: C.paper }); }
      if (t > b - 0.1) { const [x, y] = proj(cam, 3.6, 49.02); arrow(ctx, x + 120, y + 230, x + 20, y + 40, win(t, b - 0.1, b + 0.3), C.red, 22); txt(ctx, 'RIVER MARNE', x + 150, y + 270, 44, { f: F.mono, c: C.ink, st: C.white, sw: 8, a: win(t, b, b + 0.3) }); }
    });
    chip(ctx, 'FIRST BATTLE OF THE MARNE', win(lt, 0, 0.3), { col: C.ox, y: 960 });
  }, { punch: 1.9 });
  fx('impact', a, { gain: 0.45 }); fx('stroke', b, { gain: 0.3 }); }

{ const L = 'About two million soldiers', a = at(L) + 0.1, b = at(L, 'front'), c = at(L, 'hundred');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.ox, { r: 1100 });
    // a field of tiny soldier dots
    ctx.save(); const r = H.rng(5); for (let i = 0; i < 420; i++) { const x = 80 + (i % 42) * 43 + r() * 10, y = 440 + Math.floor(i / 42) * 34 + Math.sin(t * 3 + i) * 2; if (y > 780) break; ctx.globalAlpha = win(t, a - 0.2 + i * 0.002, a + i * 0.002); ctx.fillStyle = i % 3 ? C.slate : C.blue; ctx.beginPath(); ctx.arc(x, y, 11, 0, TAU); ctx.fill(); } ctx.restore();
    const n = Math.round(2000000 * eio(win(t, a - 0.2, a + 1.0)) / 1000) * 1000;
    bigCounter(ctx, VW / 2, 230, n, 170);
    txt(ctx, 'SOLDIERS', VW / 2, 360, 54, { f: F.mono, c: C.ink, a: win(t, a + 0.6, a + 0.9) });
    c6_ruler(ctx, 160, 930, 1760, 930, '', win(t, b - 0.1, c + 0.4));
    if (t > c - 0.1) tag(ctx, '~200 KM FRONT', 960, 860, { px: 52, col: C.ink, fc: C.gold });
  });
  fx('count', a, { gain: 0.3, dur: 1.2, minor: true }); fx('roller', b, { gain: 0.3 }); fx('ding', c + 0.4, { gain: 0.3 }); }

// ===== the taxis =====
{ const L = 'And Gallieni needed to rush more men', a = at(L, 'rush'), b = at(L, 'right');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9A985', '#6f5a44', { fy: 860, panel: '#8a7656' });
    clock(ctx, 1600, 260, 110, 21, (t * 120) % 60);
    PW(ctx, 'gal', 760, 1080, 1.9, { dir: 1, mouth: t > b ? 'shout' : 'open', brows: 'angry', armR: 'point', armL: 'hip', talk: t < b }, t);
    desk(ctx, 760, 1000, 700, 150);
    arrow(ctx, 1080, 640, 1760, 640, win(t, a - 0.1, a + 0.5), C.blue, 40);
    txt(ctx, 'MORE MEN → FRONT', 1420, 560, 48, { f: F.slab, c: C.ink, a: win(t, a, a + 0.4) });
    bubble(ctx, 'RIGHT NOW!', 1420, 860, 1000, 520, pop(t, b - 0.1), { px: 80, f: F.slab, fc: C.red });
  });
  fx('whoosh', a, { gain: 0.3 }); fx('pop', b, { gain: 0.4 }); fx('tock', at(L) + 0.4, { gain: 0.25, minor: true }); }

{ const L = 'There weren\'t enough trains.', a = at(L, 'trains'), b = at(L, 'trucks');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#BFC3B4', C.navy);
    exhibit(ctx, 560, 520, 700, 520, 1, pop(t, at(L) - 0.1), (c2, w, h) => { c2.fillStyle = '#E9E0C6'; c2.fillRect(-w / 2, -h / 2, w, h); carriage(c2, 0, 120, 0.62, { label: 'TRAINS' }); }, { label: 'TRAINS', rot: -0.03 });
    exhibit(ctx, 1360, 520, 700, 520, 2, pop(t, b - 0.3), (c2, w, h) => { c2.fillStyle = '#E9E0C6'; c2.fillRect(-w / 2, -h / 2, w, h); c6_truck(c2, 20, 110, 1.15); }, { label: 'TRUCKS', rot: 0.03 });
    cross(ctx, 560, 470, 200, win(t, a + 0.2, a + 0.6)); cross(ctx, 1360, 470, 200, win(t, b + 0.2, b + 0.6));
    txt(ctx, 'NOT ENOUGH', 960, 940, 80, { f: F.slab, c: C.ink, a: win(t, a + 0.3, a + 0.6) });
  });
  fx('slap', a - 0.2, { gain: 0.4 }); fx('error', a + 0.3, { gain: 0.3 }); fx('slap', b - 0.2, { gain: 0.4 }); fx('error', b + 0.3, { gain: 0.3 }); }

{ const L = 'But Paris had taxis.', a = at(L, 'taxis');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E9D6B0', C.ox);
    ctx.save(); ctx.globalAlpha = 0.6 + 0.3 * win(t, a - 0.1, a + 0.3); rays(ctx, 960, 640, 'rgba(224,174,56,0.28)', 18, t); ctx.restore();
    eiffel(ctx, 1600, 900, 0.75);
    ctx.fillStyle = '#8a7656'; ctx.fillRect(0, 900, VW, 180); ctx.fillStyle = 'rgba(36,31,28,0.4)'; ctx.fillRect(0, 896, VW, 8);
    taxi14(ctx, lerp(760, 900, eout(win(lt, 0, 1.2))), 900, 1.6 + 0.2 * eback(win(t, a - 0.1, a + 0.3)), {});
    big(ctx, 'BUT PARIS HAD...', 760, 160, 100, pop(t, at(L) + 0.1), { c: C.paper });
    if (t > a - 0.1) big(ctx, 'TAXIS!', 1450, 330, 170, pop(t, a - 0.05), { c: C.gold, rot: 0.05 });
  }, { punch: 1.2 });
  fx('ding', at(L, 'taxis'), { gain: 0.45 }); fx('sparkle', at(L, 'taxis') + 0.1, { gain: 0.3 }); }

{ const L = 'So on the night of September the sixth', a = at(L, 'sixth'), b = at(L, 'requisitioned');
  sc(L, (ctx, t, lt) => {
    c6_night(ctx, t, { h: 500 });
    eiffel(ctx, 1700, 860, 0.8, { col: '#2b3040' });
    // street + lamp post
    ctx.fillStyle = '#3a3a44'; ctx.fillRect(0, 860, VW, 220); inkStyle(ctx, 8); ctx.fillStyle = C.ink; ctx.fillRect(260, 300, 18, 560); ctx.fillStyle = '#FFE8A8'; ctx.beginPath(); ctx.arc(269, 290, 30, 0, TAU); ctx.fill(); ctx.stroke();
    { const g = ctx.createRadialGradient(269, 300, 10, 269, 600, 500); g.addColorStop(0, 'rgba(255,230,160,0.35)'); g.addColorStop(1, 'rgba(255,230,160,0)'); ctx.fillStyle = g; ctx.fillRect(0, 200, 900, 880); }
    taxi14(ctx, 960, 920, 1.3, { lamp: true });
    PW(ctx, 'taxi', 460, 1020, 1.4, { dir: 1, mouth: t > b ? 'o' : 'flat', brows: t > b ? 'up' : null, eyes: t > b ? 'wide' : null }, t);
    PW(ctx, 'fsol', 1450, 1020, 1.4, { dir: -1, mouth: 'flat', armR: t > b - 0.2 ? 'fwd' : 'down' }, t);
    doc14(ctx, 1230, 400, ['REQUISITION', 'ORDER'], pop(t, b - 0.3), { s: 0.6, rot: 0.06, seal: C.blue });
    if (t > b + 0.3) stamp(ctx, 'REQUISITIONED', 700, 300, pop(t, b + 0.4), { px: 70, col: C.red, rot: -0.08 });
    chip(ctx, '6 SEPTEMBER · NIGHT', win(t, a - 0.3, a + 0.1), { col: C.navy });
  });
  fx('paper', b - 0.3, { gain: 0.4 }); fx('stamp', b + 0.4, { gain: 0.5 }); }

{ const L = 'Hundreds of little red Renault cabs', a = at(L, 'hundreds'), b = at(L, 'renault'), c = at(L, 'five');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D9C9A2', C.ox, { r: 1100 });
    const dimG = 1 - 0.75 * win(t, c - 0.2, c + 0.2);
    ctx.save(); ctx.globalAlpha = dimG; for (let i = 0; i < 24; i++) { const col = i % 6, row = Math.floor(i / 6), p = win(t, a - 0.3 + i * 0.05, a + i * 0.05); if (p <= 0) continue; ctx.save(); ctx.globalAlpha = dimG * p; taxi14(ctx, 230 + col * 290 + (row % 2) * 60, 330 + row * 180, 0.55, { moving: true }); ctx.restore(); } ctx.restore();
    if (t < c - 0.2) big(ctx, 'HUNDREDS', 960, 1000, 100, pop(t, a), { c: C.paper });
    if (t > b - 0.1 && t < c - 0.2) tag(ctx, 'LITTLE RED RENAULTS', 960, 130, { px: 50, col: C.red });
    if (t > c - 0.2) {
      const u = eback(win(t, c - 0.2, c + 0.2)); ctx.save(); ctx.translate(800, 900); ctx.scale(u, u); taxi14(ctx, 0, 0, 2.0, {}); ctx.restore();
      // five passengers popping into the cab cut-away
      const hs = [[560, 530], [660, 520], [760, 530], [610, 430], [710, 430]];
      hs.forEach(([x, y], i) => c6_head(ctx, x, y, 0.95, win(t, c + i * 0.18, c + i * 0.18 + 0.2)));
      const k = Math.min(5, Math.floor(clamp((t - c) / 0.18 + 1, 0, 5)));
      big(ctx, '×' + k, 1500, 420, 220, 1, { nopop: true, c: C.gold });
      txt(ctx, 'SOLDIERS PER CAB', 1500, 600, 50, { f: F.mono, c: C.ink, a: win(t, c + 0.8, c + 1.1) });
    }
  });
  fx('pop', a, { gain: 0.3 }); for (let i = 0; i < 5; i++) fx('pop', c + i * 0.18, { gain: 0.3, minor: true }); }

{ const L = 'rattling out of the city in the dark', a = at(L, 'dark'), b = at(L, 'guns');
  sc(L, (ctx, t, lt) => {
    c6_night(ctx, t, { h: 560 });
    // horizon + distant flashes (only far away light)
    c6_flashes(ctx, t, 600, 1100, 1900);
    ctx.fillStyle = '#1e2330'; ctx.beginPath(); ctx.moveTo(0, 620); for (let x = 0; x <= VW; x += 60) ctx.lineTo(x, 610 + Math.sin(x * 0.01) * 14); ctx.lineTo(VW, VH); ctx.lineTo(0, VH); ctx.fill();
    // Paris receding on the left
    eiffel(ctx, 160 - lt * 20, 640, 0.45, { col: '#2b3040' });
    // the road and the convoy
    ctx.fillStyle = '#3a3a44'; ctx.beginPath(); ctx.moveTo(0, 820); ctx.lineTo(VW, 760); ctx.lineTo(VW, 1000); ctx.lineTo(0, 1080); ctx.fill();
    for (let i = 0; i < 6; i++) { const x = ((i * 420 + lt * 260) % 2520) - 300, y = 930 - x * 0.04; taxi14(ctx, x, y, 0.85, { full: true, lamp: true, moving: true }); }
    if (t > b - 0.3) { tag(ctx, 'TO THE FRONT →', 1500, 500, { px: 48, col: C.ox }); }
    txt(ctx, 'IN THE DARK', 520, 200, 70, { f: F.slab, c: C.paper, a: win(t, a - 0.1, a + 0.3) });
  });
  fx('roller', at(L), { gain: 0.25, dur: 3, minor: true }); fx('thud', b, { gain: 0.25, f: 45 }); }

{ const L = 'They carried about five thousand men', a = at(L, 'five'), b = at(L, 'men');
  sc(L, (ctx, t, lt) => {
    c6_night(ctx, t, { h: 1080, top: '#1c2234', bot: '#3a4258' });
    for (let i = 0; i < 5; i++) { const x = ((i * 520 + lt * 300) % 2600) - 300; taxi14(ctx, x, 1000, 0.7, { full: true, lamp: true, moving: true }); }
    const n = Math.round(5000 * eio(win(t, at(L), b + 0.3)) / 10) * 10;
    big(ctx, '~' + n.toLocaleString('en-GB'), VW / 2, 400, 240, 1, { nopop: true, c: C.gold });
    txt(ctx, 'MEN TO THE FRONT', VW / 2, 600, 64, { f: F.slab, c: C.paper, a: win(t, b, b + 0.3) });
  }, { punch: 2.0 });
  fx('count', a, { gain: 0.3, dur: 1.0, minor: true }); fx('ding', b + 0.3, { gain: 0.35 }); }

{ const L = 'And when the drivers got back to Paris', a = at(L, 'read'), b = at(L, 'meters');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#E2D5B4', C.must);
    PW(ctx, 'taxi', 520, 1080, 2.1, { dir: 1, mouth: 'smirk', brows: 'up', armR: 'fwd', look: 1 }, t);
    const sp = win(t, a - 0.3, b + 0.6), fare = (27 + 900 * eio(sp)).toFixed(0);
    c6_meter(ctx, 1320, 520, 0.95, fare + ' F', t, t * (sp > 0 && sp < 1 ? 14 : 0.6));
    txt(ctx, 'THE METER', 1320, 110, 56, { f: F.slab, c: C.ink, a: win(t, b - 0.1, b + 0.2) });
  });
  fx('tick', a, { gain: 0.3 }); fx('count', a, { gain: 0.25, dur: 1.4, minor: true }); }

{ const L = 'and sent the army the bill.', a = at(L, 'bill');
  sc(L, (ctx, t, lt) => {
    wood(ctx);
    doc14(ctx, 820, 540, ['BILL', 'TO: THE ARMY'], pop(t, at(L) - 0.05), { s: 1.35, rot: -0.04 });
    c6_meter(ctx, 1500, 560, 0.55, '927 F', t, t * 0.8);
    if (t > a - 0.05) stamp(ctx, 'PAID BY THE ARMY', 840, 700, pop(t, a + 0.15), { px: 72, col: C.red, rot: -0.12 });
  }, { punch: 1.4 });
  fx('slap', at(L, 'army') - 0.2, { gain: 0.45 }); fx('stamp', a + 0.15, { gain: 0.55 }); fx('coin', a + 0.5, { gain: 0.3 }); }

// ===== honesty beat =====
{ const L = 'Now, honestly?', a = at(L, 'five'), b = at(L, 'two'), c = at(L, 'decide');
  sc([L, 'five'], (ctx, t, lt) => {
    printBg(ctx, '#D8CDB0', C.navy);
    // 2,000 dots = 2,000,000 men ; 5 dots = 5,000 men (1 dot = 1,000)
    ctx.save(); for (let i = 0; i < 2000; i++) { const col = i % 50, row = Math.floor(i / 50), x = 840 + col * 19, y = 220 + row * 17; const p = win(t, b - 0.3 + row * 0.02, b + row * 0.02); ctx.globalAlpha = 0.3 + 0.7 * p; ctx.fillStyle = (i * 7) % 3 ? C.slate : C.blue; ctx.beginPath(); ctx.arc(x, y + Math.sin(t * 2 + i * 0.3) * 1.2, 7, 0, TAU); ctx.fill(); } ctx.restore();
    for (let i = 0; i < 5; i++) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(300 + (i % 3) * 19, 560 + Math.floor(i / 3) * 17, 7 * eback(win(t, a - 0.2 + i * 0.05, a + i * 0.05)), 0, TAU); ctx.fill(); }
    if (t > a) { ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(320, 568, 60, 0, TAU); ctx.stroke(); ctx.restore(); tag(ctx, 'TAXI MEN: 5,000', 330, 700, { px: 40, col: C.red }); }
    if (t > b - 0.1) tag(ctx, 'THE BATTLE: 2,000,000', 1310, 960, { px: 44, col: C.ink });
    txt(ctx, '1 DOT = 1,000 MEN', 360, 400, 42, { f: F.mono, c: C.ink, a: win(lt, 0.3, 0.6) });
    if (t > c - 0.1) stamp(ctx, 'NOT DECISIVE', 400, 900, pop(t, c), { px: 60, col: C.navy, rot: -0.1 });
  });
  fx('pop', a, { gain: 0.3 }); fx('roller', b, { gain: 0.3 }); fx('stamp', c, { gain: 0.35 }); }

{ const L = 'Most reinforcements came by train', a = at(L, 'train'), b = at(L, 'many'), c = at(L, 'reserve');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#B9C4BE', bot: '#E2D8C0', cy: 110 });
    ctx.fillStyle = '#8a7f6c'; ctx.fillRect(0, 760, VW, 320); ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 790); ctx.lineTo(VW, 790); ctx.stroke(); for (let x = -((lt * 300) % 80); x < VW; x += 80) { ctx.fillStyle = '#5a4a3a'; ctx.fillRect(x, 795, 40, 14); }
    for (let i = 0; i < 3; i++) { const x = ((i * 960 + lt * 300) % 2880) - 500; carriage(ctx, x, 780, 0.9, { lit: true, roll: 6, label: 'TROOP TRAIN' }); for (let j = 0; j < 7; j++) c6_head(ctx, x - 352 + j * 100, 540, 0.55, 1); }
    big(ctx, 'MOST CAME BY TRAIN', VW / 2, 170, 100, pop(t, a - 0.1), { c: C.paper });
  });
  sc([L, 'many'], (ctx, t, lt) => {
    room(ctx, '#B9A985', '#6f5a44', { fy: 880 });
    taxi14(ctx, 1500, 960, 0.9, {});
    inkStyle(ctx, 8); ctx.fillStyle = '#7a5a3c'; rr(ctx, 200, 840, 980, 34, 8); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 5; i++) PW(ctx, 'fsol', 300 + i * 190, 960, 1.0, { mouth: i === 2 ? 'o' : 'flat', eyes: i === 2 ? 'shut' : null, brows: 'worry', armL: 'low', armR: 'low', seed: i }, t + i * 0.4);
    if (i6_zz(t)) txt(ctx, 'z z z', 760, 360 - (t * 30) % 40, 50, { f: F.hand, c: C.ink, a: 0.7 });
    if (t > c - 0.1) stamp(ctx, 'IN RESERVE', 700, 220, pop(t, c), { px: 90, col: C.navy, rot: -0.06 });
    tag(ctx, 'TAXI SOLDIERS', 1500, 600, { px: 40, col: C.red });
  });
  fx('roller', a, { gain: 0.3, dur: 2, minor: true }); fx('stamp', c, { gain: 0.45 }); }
function i6_zz(t) { return Math.sin(t * 2) > -0.6; }

{ const L = 'But it gave France a legend', a = at(L, 'legend'), b = at(L, 'moment');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#2C3A50', '#4E6D8B', { a: 0.8 });
    ctx.save(); ctx.globalAlpha = 0.8; rays(ctx, 960, 520, 'rgba(224,174,56,0.22)', 16, t); ctx.restore();
    // pedestal
    inkStyle(ctx, 9); ctx.fillStyle = '#CDBF9E'; rr(ctx, 560, 760, 800, 120, 8); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#BFB08E'; rr(ctx, 500, 870, 920, 210, 8); ctx.fill(); ctx.stroke();
    txt(ctx, 'TAXI DE LA MARNE · 1914', 960, 960, 46, { f: F.mono, c: C.ink });
    taxi14(ctx, 960, 760, 1.5 + lt * 0.02, { col: '#B3362A' });
    for (let i = 0; i < 10; i++) { const ph = (t * 0.6 + i / 10) % 1, x = 960 + Math.cos(i * 2.4) * 420, y = 460 + Math.sin(i * 1.7) * 220; ctx.fillStyle = `rgba(255,236,170,${Math.sin(ph * Math.PI)})`; ctx.save(); ctx.translate(x, y); ctx.rotate(ph * 2); ctx.fillRect(-3, -18, 6, 36); ctx.fillRect(-18, -3, 36, 6); ctx.restore(); }
    if (t > a - 0.1) stamp(ctx, 'A LEGEND', 960, 200, pop(t, a), { px: 120, col: C.gold, rot: -0.06 });
    if (t > b - 0.2) txt(ctx, 'JUST WHEN FRANCE NEEDED ONE', 960, 340, 50, { f: F.slab, c: C.paper, a: win(t, b - 0.2, b + 0.2) });
  }, { punch: 1.5 });
  fx('stamp', a, { gain: 0.5 }); fx('sparkle', a + 0.2, { gain: 0.35 }); }

// ===== the gap decides it =====
{ const L = 'The real damage was done in the gap.', a = at(L, 'gap');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'paris14', { lon: 3.55, lat: 49.0, z: 220 }, () => ({ col: c6_dim(0.55, { ger14: C.slate }), lines: [{ pts: C6_MARNE, col: '#3E6A8E', w: 5 }] }), (cam) => {
      mapArrow(ctx, cam, C6_A1, 1, C.slate, 44); mapArrow(ctx, cam, C6_A2, 1, C.slate, 44);
      const g = c6_gap(ctx, cam, 1, t);
      if (t > a - 0.2) txt(ctx, 'THE GAP', g[0], g[1], 90, { f: F.slab, c: C.red, st: C.white, sw: 14, a: win(t, a - 0.2, a + 0.1) });
    });
    big(ctx, 'THE REAL DAMAGE', VW / 2, 150, 110, pop(t, at(L, 'damage')), { c: C.paper });
  }, { punch: 2.4 });
  fx('thud', a, { gain: 0.4, f: 60 }); }

{ const L = 'French and British troops pushed into it', a = at(L, 'british'), b = at(L, 'pushed'), c = at(L, 'cut');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 3.55, lat: 49.0, z: 220 }, { lon: 3.45, lat: 49.0, z: 170 }, () => ({ col: c6_dim(0.55, { ger14: C.slate }), lines: [{ pts: C6_MARNE, col: '#3E6A8E', w: 5 }] }), (cam) => {
      const sp = t > c ? win(t, c, c + 0.6) * 0.12 : 0, sh = (A, d) => A.map(([x, y]) => [x + d, y]);
      mapArrow(ctx, cam, sh(C6_A1, -sp), 1, C.slate, 44); mapArrow(ctx, cam, sh(C6_A2, sp), 1, C.slate, 44);
      c6_gap(ctx, cam, 0.6, t);
      mapArrow(ctx, cam, [[3.65, 48.45], [3.6, 48.75], [3.6, 49.15]], win(t, at(L) - 0.1, b + 0.6), C.blue, 40);
      mapArrow(ctx, cam, [[3.25, 48.5], [3.35, 48.8], [3.42, 49.2]], win(t, a - 0.2, b + 0.8), C.khaki, 40);
      mapArrow(ctx, cam, [[2.3, 49.0], [2.6, 49.1], [2.85, 49.05]], win(t, b, b + 0.8), C.blue, 34);
      { const [x, y] = proj(cam, 3.6, 48.45); tag(ctx, 'FRENCH', x + 120, y + 30, { px: 38, col: C.blue }); }
      if (t > a - 0.2) { const [x, y] = proj(cam, 3.2, 48.5); tag(ctx, 'BRITISH', x - 120, y + 30, { px: 38, col: '#7d6c43' }); }
      if (t > c - 0.2) { const [x, y] = proj(cam, 3.55, 49.4), [x2, y2] = proj(cam, 3.55, 48.6); ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 10; ctx.setLineDash([30, 18]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(lerp(x, x2, eout(win(t, c - 0.2, c + 0.3))), lerp(y, y2, eout(win(t, c - 0.2, c + 0.3)))); ctx.stroke(); ctx.restore(); }
    });
    if (t > c) stamp(ctx, 'CUT APART?', 1500, 200, pop(t, c + 0.1), { px: 80, col: C.red, rot: 0.06 });
  });
  fx('whoosh', at(L), { gain: 0.3 }); fx('whoosh', a, { gain: 0.3 }); fx('stroke', c, { gain: 0.4 }); fx('stamp', c + 0.15, { gain: 0.4 }); }

{ const L = 'At German headquarters', a = at(L, 'moltke'), b = at(L, 'falling');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#A9A58F', '#5a4e3e', { fy: 880, panel: '#7f7a64' });
    c6_board(ctx, 1450, 400, 0.6, t);
    PW(ctx, 'mol14', 820, 1060, 1.95, { dir: 1, mouth: t > b ? 'wavy' : 'flat', brows: 'worry', sweat: true, eyes: t > b ? 'wide' : null, armL: t > b ? 'up' : 'low', armR: t > b ? 'up' : 'low' }, t);
    desk(ctx, 820, 1000, 760, 150);
    leaflets(ctx, t * (t > b ? 1.6 : 0.6), 18, { seed: 14, y1: 900 });
    nameplate(ctx, 'HELMUTH VON MOLTKE', 820, 230, 44);
    if (t > b - 0.1) stamp(ctx, 'FALLING APART', 1450, 820, pop(t, b + 0.1), { px: 70, col: C.red, rot: -0.08 });
    chip(ctx, 'GERMAN HQ', win(lt, 0, 0.3), { col: C.slate });
  });
  fx('paper', at(L) + 0.3, { gain: 0.3 }); fx('buzz', b, { gain: 0.3 }); fx('stamp', b + 0.15, { gain: 0.4 }); }

{ const L = 'On September the ninth', a = at(L, 'ninth'), b = at(L, 'retreat');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 3.45, lat: 49.0, z: 170 }, { lon: 3.5, lat: 49.15, z: 130 }, () => ({ col: c6_dim(0.55, { ger14: C.slate }), lines: [{ pts: C6_MARNE, col: '#3E6A8E', w: 5 }, { pts: C6_AISNE, col: '#3E6A8E', w: 5 }], cities: ['paris', 'reims'] }), (cam) => {
      const u = win(t, b - 0.6, b + 0.8);
      if (u < 1) { ctx.save(); ctx.globalAlpha = 1 - u; mapArrow(ctx, cam, C6_A1, 1, C.slate, 40); mapArrow(ctx, cam, C6_A2, 1, C.slate, 40); ctx.restore(); }
      mapArrow(ctx, cam, [[3.15, 48.85], [3.1, 49.15], [3.25, 49.45]], u, C.slate, 44);
      mapArrow(ctx, cam, [[3.95, 48.85], [3.95, 49.15], [4.05, 49.5]], win(t, b - 0.4, b + 1.0), C.slate, 44);
    });
    chip(ctx, '9 SEPTEMBER 1914', win(t, a - 0.3, a + 0.1), { col: C.navy });
    if (t > b) stamp(ctx, 'RETREAT', 1500, 820, pop(t, b + 0.1), { px: 110, col: C.red, rot: -0.08 });
  }, { punch: 3.0 });
  fx('pop', a, { gain: 0.3 }); fx('whoosh', b - 0.4, { gain: 0.35 }); fx('stamp', b + 0.15, { gain: 0.5 }); }

{ const L = 'The story goes that Moltke told the Kaiser', a = at(L, 'kaiser'), b = at(L, 'majesty'), c = at(L, 'lost');
  sc(L, (ctx, t, lt) => {
    room(ctx, '#B9A985', '#6f5a44', { fy: 880, stripes: true });
    PW(ctx, 'mol14', 560, 1060, 1.8, { dir: 1, mouth: t > b ? 'wavy' : 'flat', brows: 'worry', sweat: true, talk: t > b, armR: 'fwd' }, t);
    PW(ctx, 'wil', 1380, 1060, 1.8, { dir: -1, mouth: t > c ? 'o' : 'flat', eyes: t > c ? 'wide' : null, brows: t > c ? 'up' : null }, t);
    tag(ctx, '"THE STORY GOES..."', 960, 110, { px: 44, col: C.ink });
    bubble(ctx, 'Your Majesty,\nwe have lost the war.', 900, 300, 640, 430, pop(t, b - 0.2), { px: 56 });
    if (t > a - 0.2) nameplate(ctx, 'THE KAISER', 1380, 1000, 36);
  });
  fx('pop', b - 0.2, { gain: 0.35 }); fx('thud', c, { gain: 0.3, f: 50 }); }

{ const L = 'He probably never said it', a = at(L, 'never'), b = at(L, 'replaced');
  sc(L, (ctx, t, lt) => {
    printBg(ctx, '#D8CDB0', C.navy);
    bubble(ctx, 'Your Majesty,\nwe have lost the war.', 560, 400, 480, 640, 1, { px: 52 });
    if (t > a - 0.1) stamp(ctx, 'PROBABLY NEVER SAID', 560, 560, pop(t, a), { px: 54, col: C.navy, rot: -0.1 });
    portrait(ctx, 'mol14', 1400, 470, 1.15, t, { name: 'MOLTKE', p: { mouth: 'frown', brows: 'worry' } });
    if (t > b - 0.1) stamp(ctx, 'REPLACED', 1400, 520, pop(t, b), { px: 100, col: C.red, rot: 0.12 });
    if (t > b + 0.4) txt(ctx, 'WITHIN DAYS', 1400, 900, 50, { f: F.slab, c: C.ink, a: win(t, b + 0.4, b + 0.7) });
  });
  fx('stamp', a, { gain: 0.45 }); fx('stamp', b, { gain: 0.55 }); }

// ===== the trenches begin =====
{ const L = 'The Germans pulled back to the next river', a = at(L, 'aisne'), b = at(L, 'new');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 3.6, lat: 49.2, z: 180 }, { lon: 3.7, lat: 49.35, z: 220 }, () => ({ col: c6_dim(0.55, { ger14: C.slate }), lines: [{ pts: C6_AISNE, col: '#3E6A8E', w: 11, p: win(t, at(L), a + 0.2) }], cities: ['reims'] }), (cam) => {
      [[2.95, 49.0], [3.5, 49.0], [4.05, 49.0], [4.6, 49.0]].forEach(([lon, lat], i) => { const u = eio(win(t, at(L) + i * 0.15, a + i * 0.1)); counter(ctx, cam, lon, lerp(lat, 49.52, u), C.slate, 1.7); });
      if (t > a - 0.1) { const [x, y] = proj(cam, 3.1, 49.38); tag(ctx, 'THE AISNE', x - 30, y + 80, { px: 46, col: '#3E6A8E' }); }
    });
    if (t > b - 0.1) big(ctx, 'SOMETHING NEW...', VW / 2, 170, 100, pop(t, b - 0.1), { c: C.paper });
  });
  fx('thud', at(L) + 0.3, { gain: 0.3, f: 55, minor: true }); fx('pop', a, { gain: 0.3 }); fx('riser', b - 0.5, { gain: 0.25, dur: 1.2 }); }

function c6_digger(ctx, x, y, s, t, i) { const ph = Math.sin(t * 5 + i * 1.7); const h = PW(ctx, 'gsol', x, y, s, { dir: i % 2 ? -1 : 1, armR: -0.6 + ph * 0.6, armL: -0.3 + ph * 0.5, mouth: 'grit', brows: 'angry', seed: i }, t + i); const d = i % 2 ? -1 : 1;
  if (h && h.R) { const [hx, hy] = h.R; ctx.save(); inkStyle(ctx, 8 * s); ctx.strokeStyle = '#6b4a2f'; ctx.beginPath(); ctx.moveTo(hx, hy); const ex = hx + d * 120 * s, ey = hy + (140 + ph * 50) * s; ctx.lineTo(ex, ey); ctx.stroke(); ctx.fillStyle = '#8a8676'; inkStyle(ctx, 5); ctx.beginPath(); ctx.ellipse(ex, ey + 20 * s, 26 * s, 36 * s, -d * 0.6, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
  // dirt flying up
  for (let k = 0; k < 4; k++) { const q = (t * 1.3 + k / 4 + i * 0.3) % 1; ctx.fillStyle = '#5a4a36'; ctx.beginPath(); ctx.arc(x + d * (80 + q * 200) * s, y - 300 * s - Math.sin(q * Math.PI) * 260 * s, 12 * s, 0, TAU); ctx.fill(); } }

sc('They dug.', (ctx, t, lt) => {
  trench(ctx, t, { top: 560, floor: 960, wire: false });
  for (let i = 0; i < 4; i++) c6_digger(ctx, 300 + i * 440, 980, 1.15, t, i);
  big(ctx, 'THEY DUG.', VW / 2, 200, 150, pop(t, at('They dug.', 'dug')), { c: C.paper });
}, { punch: 0.6 });
fx('thud', at('They dug.', 'dug'), { gain: 0.4, f: 60 });

{ const L = 'They dug trenches, and put machine guns', a = at(L, 'trenches'), b = at(L, 'machine');
  sc(L, (ctx, t, lt) => {
    trench(ctx, t, { top: 560, floor: 960 });
    for (let i = 0; i < 2; i++) c6_digger(ctx, 260 + i * 360, 960, 0.9, t, i);
    PW(ctx, 'gsol', 1150, 960, 0.95, { dir: 1, mouth: 'flat', look: 1 }, t);
    // machine-gun post: only the sandbagged emplacement, gun hidden under a tarp
    ctx.save(); const ex = 1500; inkStyle(ctx, 6); ctx.fillStyle = '#4a4d45'; ctx.beginPath(); ctx.moveTo(ex - 90, 560); ctx.quadraticCurveTo(ex, 470, ex + 110, 540); ctx.lineTo(ex + 110, 560); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    const pp = eback(win(t, b - 0.3, b + 0.1)); if (pp > 0) { ctx.save(); ctx.translate(1500, 566); ctx.scale(pp, pp); sandbags(ctx, -260, 260, 0, 3, '#A8956A'); ctx.restore(); }
    if (t > a - 0.1) tag(ctx, 'TRENCH', 560, 1000, { px: 46, col: C.ink });
    if (t > b - 0.1) { tag(ctx, 'MACHINE-GUN POST', 1500, 300, { px: 46, col: C.red }); arrow(ctx, 1500, 350, 1500, 440, win(t, b, b + 0.3), C.red, 16); }
  });
  fx('thud', a, { gain: 0.3, f: 60 }); fx('slap', b - 0.2, { gain: 0.4 }); }

// ===== Race to the Sea =====
function c6_raceLines(cam, p) { return [{ pts: C6_RACE.map(([x, y]) => [x - 0.07, y]), col: C.blue, w: 13, p }, { pts: C6_RACE.map(([x, y]) => [x + 0.07, y]), col: '#3f443c', w: 13, p }]; }
{ const L = 'So each side tried to go around the other', a = at(L, 'around'), b = at(L, 'north'), L2 = 'Dig. Run north.';
  const W2 = [['dig', 0], ['run', 0], ['dig', 1], ['run', 1]].map(([w, n]) => at(L2, w, n));
  const prog = (t) => { let p = 0.12 + 0.2 * win(t, a - 0.3, b + 0.3); W2.forEach((w, i) => { p += 0.17 * eout(win(t, w - 0.1, w + 0.3)); }); return Math.min(1, p); };
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 3.6, lat: 49.6, z: 110 }, { lon: 3.3, lat: 50.2, z: 95 }, () => ({ col: c6_dim(0.5, { ger14: C.slate, fra14: hexmix(C.blue, C.land, 0.4), bel: hexmix(COL14.bel, C.land, 0.2) }), lines: c6_raceLines(null, prog(t)), labels: [[1.6, 51.4, 'NORTH SEA', 30]] }), (cam) => {
      const p = prog(t), n = C6_RACE.length - 1, f = p * n, i = Math.min(n - 1, Math.floor(f)), u = f - i, tip = [lerp(C6_RACE[i][0], C6_RACE[i + 1][0], u), lerp(C6_RACE[i][1], C6_RACE[i + 1][1], u)];
      if (p < 0.99) { mapArrow(ctx, cam, [[tip[0] - 0.1, tip[1]], [tip[0] - 0.45, tip[1] + 0.2], [tip[0] - 0.3, tip[1] + 0.5]], 0.6 + 0.4 * Math.sin(t * 6), C.blue, 26); mapArrow(ctx, cam, [[tip[0] + 0.1, tip[1]], [tip[0] + 0.35, tip[1] + 0.25], [tip[0] + 0.15, tip[1] + 0.5]], 0.6 + 0.4 * Math.sin(t * 6 + 1.5), C.slate, 26); }
    });
    const lab = ['DIG.', 'RUN.', 'DIG.', 'RUN.']; W2.forEach((w, i) => { if (t > w - 0.1) big(ctx, lab[i], 300 + i * 0 , 300 + i * 150, 90, pop(t, w - 0.1), { c: i % 2 ? C.gold : C.paper, rot: -0.04 }); });
    if (t < W2[0] - 0.1) big(ctx, 'GO AROUND!', 420, 200, 90, pop(t, a - 0.1), { c: C.paper });
    chip(ctx, 'SEPT – OCT 1914', win(lt, 0, 0.3), { col: C.navy, y: 960 });
  });
  W2.forEach((w, i) => fx(i % 2 ? 'whoosh' : 'thud', w, { gain: 0.35, f: 60 })); fx('whoosh', a, { gain: 0.3 }); }

{ const L = 'Historians call it the Race to the Sea.', a = at(L, 'race'), b = at(L, 'sea');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 3.3, lat: 50.2, z: 95 }, { lon: 2.9, lat: 50.7, z: 130 }, () => ({ col: c6_dim(0.5, { ger14: C.slate, fra14: hexmix(C.blue, C.land, 0.4), bel: hexmix(COL14.bel, C.land, 0.2) }), lines: c6_raceLines(null, 1), cities: ['nieuport', 'ypres'] }), (cam) => {
      const [x, y] = proj(cam, 2.4, 51.35); // finish flag on the coast
      ctx.save(); ctx.translate(x, y); inkStyle(ctx, 6); ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -160); ctx.stroke(); for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { ctx.fillStyle = (r + c) % 2 ? C.ink : C.white; ctx.fillRect(c * 18, -160 + r * 18 + Math.sin(t * 6 + c * 0.6) * 4, 18, 18); } ctx.restore();
    });
    big(ctx, 'THE RACE', 1300, 560, 150, pop(t, a - 0.1), { c: C.paper, rot: -0.03 });
    big(ctx, 'TO THE SEA', 1300, 730, 150, pop(t, b - 0.1), { c: C.gold, rot: -0.03 });
  }, { punch: 2.4 });
  fx('impact', a, { gain: 0.4 }); fx('sparkle', b, { gain: 0.3 }); }

{ const L = 'And by the end of October', a = at(L, 'october'), b = at(L, 'land');
  sc(L, (ctx, t, lt) => {
    sky(ctx, t, { top: '#AEBFC4', bot: '#DCD5C0', cy: 120 });
    // beach on the left, sea on the right
    ctx.fillStyle = '#D8C49A'; ctx.fillRect(0, 700, 1300, 380); inkStyle(ctx, 6);
    ctx.fillStyle = '#7F9AA6'; ctx.beginPath(); ctx.moveTo(1300 + Math.sin(t * 2) * 20, 700); for (let y = 700; y <= VH; y += 30) ctx.lineTo(1300 + Math.sin(t * 2 + y * 0.02) * 30, y); ctx.lineTo(VW, VH); ctx.lineTo(VW, 700); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = C.white; ctx.lineWidth = 6; for (let i = 0; i < 6; i++) { const y = 740 + i * 55, x = 1400 + ((t * 80 + i * 90) % 400); ctx.beginPath(); ctx.arc(x, y, 30, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
    const run = eout(win(lt, 0, 2.2)), stopX = 1180;
    PW(ctx, 'fsol', lerp(-100, stopX - 30, run), 1000, 1.15, { dir: 1, walk: run < 1, mouth: run < 1 ? 'open' : 'o', eyes: run < 1 ? null : 'wide', brows: run < 1 ? null : 'up', armL: run < 1 ? 'fwd' : 'up', armR: run < 1 ? 'fwd' : 'up' }, t * 1.6);
    PW(ctx, 'gsol', lerp(-400, stopX - 260, run), 900, 1.05, { dir: 1, walk: run < 1, mouth: run < 1 ? 'open' : 'o', eyes: run < 1 ? null : 'wide', brows: run < 1 ? null : 'up', armL: run < 1 ? 'fwd' : 'up', armR: run < 1 ? 'fwd' : 'up' }, t * 1.6 + 1);
    chip(ctx, 'END OF OCTOBER 1914', win(t, a - 0.3, a + 0.1), { col: C.navy });
    if (t > b - 0.1) stamp(ctx, 'OUT OF LAND', 1500, 330, pop(t, b), { px: 100, col: C.red, rot: 0.08 });
  });
  fx('swish', at(L) + 1.8, { gain: 0.35 }); fx('stamp', b, { gain: 0.5 }); }

// ===== the line =====
{ const L = 'A line of trenches now ran all the way', a = at(L, 'north'), b = at('to the mountains of Switzerland.', 'switzerland');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, { lon: 3.6, lat: 50.4, z: 80 }, 'front', () => ({ col: c6_dim(0.45, { ger14: C.slate, fra14: hexmix(C.blue, C.land, 0.35), bel: hexmix(COL14.bel, C.land, 0.2), che: '#C9B98F' }), cities: t > a - 0.2 ? (t > b - 0.2 ? ['nieuport', 'basel', 'paris'] : ['nieuport', 'paris']) : ['paris'], labels: [[1.9, 51.55, 'NORTH SEA', 30], [8.0, 47.1, 'SWITZERLAND', 28]] }), (cam) => {
      const end = c6_zig(ctx, cam, C6_FRONT, win(t, at(L), b + 0.2), 16);
      if (end && t < b + 0.2) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(end[0], end[1], 14 + Math.sin(t * 10) * 4, 0, TAU); ctx.fill(); }
    });
    big(ctx, 'NORTH SEA → SWITZERLAND', VW / 2, 120, 80, pop(t, b - 0.1), { c: C.paper });
    tag(ctx, 'THE WESTERN FRONT', 420, 980, { px: 44, col: C.ink });
  });
  fx('roller', a - 0.4, { gain: 0.3, dur: 3 }); fx('ding', b, { gain: 0.35 }); }

{ const L = 'More than seven hundred kilometres', a = at(L, 'seven'), b = at(L, 'holes');
  sc(L, (ctx, t, lt, s) => {
    mapShot(ctx, t, lt, s, 'front', { lon: 4.6, lat: 49.4, z: 60 }, () => ({ col: c6_dim(0.45, { ger14: C.slate, fra14: hexmix(C.blue, C.land, 0.35), bel: hexmix(COL14.bel, C.land, 0.2), che: '#C9B98F' }), cities: ['nieuport', 'basel'] }), (cam) => {
      c6_zig(ctx, cam, C6_FRONT, 1, 16);
      const [x0, y0] = proj(cam, 2.75, 51.13), [x1, y1] = proj(cam, 7.15, 47.5); c6_ruler(ctx, x0 + 160, y0 - 40, x1 + 160, y1 - 40, '', win(t, a - 0.3, a + 0.7));
    });
    const n = Math.round(700 * eio(win(t, at(L), a + 1.0)));
    big(ctx, n + (n >= 700 ? '+ KM' : ' KM'), 1430, 330, 130, 1, { nopop: true, c: C.gold });
    if (t > b - 0.1) txt(ctx, 'OF HOLES IN THE GROUND', 1430, 470, 46, { f: F.slab, c: C.ink, st: C.white, sw: 8, a: win(t, b - 0.1, b + 0.2) });
  }, { punch: 1.6 });
  fx('count', a, { gain: 0.3, dur: 1.2, minor: true }); fx('ding', a + 1.2, { gain: 0.3 }); }

{ const L = 'The six-week plan was dead.', a = at(L, 'dead');
  sc(L, (ctx, t, lt) => {
    wood(ctx);
    ctx.save(); ctx.translate(960, 540); ctx.rotate(-0.03); inkStyle(ctx, 8); ctx.fillStyle = '#F4EAD0'; rr(ctx, -560, -380, 1120, 760, 8); ctx.fill(); ctx.stroke(); txt(ctx, 'SCHLIEFFEN PLAN', 0, -310, 70, { f: F.slab, c: C.ink }); txt(ctx, 'FRANCE IN SIX WEEKS', 0, -240, 40, { f: F.mono, c: C.ox }); ctx.restore();
    c6_board(ctx, 960, 610, 0.68, t);
    clock(ctx, 1520, 260, 90, 6, (t * 200) % 60);
    if (t > a - 0.1) stamp(ctx, 'THE SIX-WEEK PLAN IS DEAD', 960, 620, pop(t, a), { px: 74, col: C.red, rot: -0.1 });
  }, { punch: 1.8 });
  fx('stamp', at(L, 'dead'), { gain: 0.6 }); fx('thud', at(L, 'dead'), { gain: 0.35, f: 50 }); }

{ const L = 'And nobody, on either side', a = at(L, 'nobody'), b = at(L, 'break');
  sc(L, (ctx, t, lt) => {
    flatBg(ctx, '#9FA7A6', '#C9C3AE'); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.navy, 24, 0.2, 0.79); ctx.globalAlpha = 0.6; ctx.fillRect(0, 0, VW, 700); ctx.restore();
    for (let i = 0; i < 4; i++) { const ph = (t * 0.03 + i / 4) % 1; ctx.fillStyle = 'rgba(120,115,100,0.2)'; ctx.beginPath(); ctx.ellipse(-200 + ph * (VW + 400), 220 + i * 70, 240, 50, 0, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#7C6A50'; ctx.fillRect(0, 700, VW, 380);
    // craters in no man's land
    for (let i = 0; i < 5; i++) { ctx.fillStyle = '#5E5040'; ctx.beginPath(); ctx.ellipse(600 + i * 180, 740 + (i % 2) * 30, 60, 14, 0, 0, TAU); ctx.fill(); }
    wire(ctx, 520, 1400, 730, t);
    // left trench (French / British), right trench (German): heads peeking over the sandbags
    [['fsol', 140], ['bsol', 330], ['fsol', 510]].forEach(([w, x], i) => PW(ctx, w, x, 1215 - 30 * Math.max(0, Math.sin(t * 0.7 + i)), 1.5, { dir: 1, mouth: 'flat', brows: 'worry', look: 1, noShadow: true }, t + i));
    [['gsol', 1410], ['gsol', 1590], ['gsol', 1780]].forEach(([w, x], i) => PW(ctx, w, x, 1215 - 30 * Math.max(0, Math.sin(t * 0.7 + i + 2)), 1.5, { dir: -1, mouth: 'flat', brows: 'worry', look: -1, noShadow: true }, t + i));
    ctx.fillStyle = '#6E5E48'; ctx.fillRect(0, 930, 640, 200); ctx.fillRect(1280, 930, 640, 200); sandbags(ctx, -20, 660, 940, 2, '#A8956A'); sandbags(ctx, 1260, VW + 20, 940, 2, '#A8956A');
    txt(ctx, 'NO MAN\'S LAND', 960, 900, 44, { f: F.mono, c: C.paper, a: 0.85 });
    for (let i = 0; i < 2; i++) { const x = i ? 1590 : 330, q = Math.sin(t * 2 + i) * 6; txt(ctx, '?', x, 470 + q, 140, { f: F.slab, c: C.ink, a: win(t, a + i * 0.4, a + i * 0.4 + 0.3) }); }
    big(ctx, 'NOBODY KNEW HOW', VW / 2, 150, 100, pop(t, a), { c: C.paper });
    big(ctx, 'TO BREAK THE LINE', VW / 2, 280, 100, pop(t, b - 0.1), { c: C.gold });
  });
  fx('thud', at(L, 'break'), { gain: 0.3, f: 45 }); fx('riser', at(L, 'line'), { gain: 0.2, dur: 1.5 }); }

kitExport({ timeOffset: 1072 });
