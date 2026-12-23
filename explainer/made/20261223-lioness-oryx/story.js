// ===== Flat-Vector Science (Samburu dry-season palette: apricot sky, red earth, straw grass, acacia olive, tawny lioness, fawn oryx; no neon), vertical 1080x1920:
// "Why would a lion adopt the baby she should eat?" Kamunyak ('the blessed one'), Samburu National Reserve, Kenya, 2002: adopted oryx calves
// (five since January per VOA Nov 2002, plus the first in late Dec 2001), protected them from other lions, stopped hunting to guard them,
// oryx mothers too scared to come and feed them; a weak calf was tranquilised and moved to Lewa Downs sanctuary (AWF, Feb 2002);
// press photos ran on a local front page; scientists never settled why (VOA; Dawn/Reuters Jan 2002; Save the Elephants 2003). =====
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%:-=×,~')); } catch (e) { /* render anyway */ }
  const PH = __PHRASES__;
  const P = PH.map((p) => ({ s: p.s, e: p.e, t: p.text, w: p.words }));
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.t }));
  const w = (i, word, n = 0) => { const xs = P[i].w.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = {
    kenya: P[1].s - 0.15, find: w(1, 'a') - 0.12, alone: w(1, 'oryx') - 0.15, deal: P[2].s - 0.15, didnt: P[3].s - 0.2,
    walk: P[4].s - 0.12, slept: w(4, 'slept') - 0.12, chased: P[5].s - 0.15, photo: P[6].s - 0.15, name: P[7].s - 0.12, blessed: P[8].s - 0.1,
    scared: P[9].s - 0.08, hunt: P[10].s - 0.08, hungry: P[11].s - 0.08, took: P[12].s - 0.1, another: P[13].s - 0.2, weak: P[14].s - 0.08, rangers: w(14, 'rangers') - 0.12,
    another2: P[15].s - 0.08, six: P[16].s - 0.08, why: P[17].s - 0.08, cubs: P[18].s - 0.1, end: P[19].s - 0.08,
    loop: DURATION - 0.55,
  };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, d = 0.28) => (t <= a ? 0 : H.ease.back(ph(t, a, a + d)));
  const C = {
    ink: '#3a2a22', white: '#ffffff', cream: '#fbf0de',
    sky0: '#f7d9a8', sky1: '#f2b27a', skyN0: '#3d4a6b', skyN1: '#8a6a7a', sun: '#fff0c4',
    earth: '#c8743f', earthD: '#a85a2e', earthL: '#dc9461', straw: '#e2b55a', strawD: '#c4943c', strawL: '#f0d08a',
    acacia: '#6f7d4a', acaciaD: '#566238', bark: '#5b3d2b', hill: '#d79a6e', hillD: '#c4825a',
    lion: '#d6a05a', lionD: '#b47c3c', lionL: '#efcf98', lionM: '#f5e2bd', mane: '#7a4a26', maneD: '#5e3519', nose: '#8a4f43',
    calf: '#cfa679', calfD: '#ac8457', calfL: '#f1dcbc', ory: '#c3b39c', oryD: '#9e8e78', oryB: '#2f2620', oryW: '#f6f0e6',
    red: '#c8463a', teal: '#3f7f86', tealL: '#9cc6c4', olive: '#6d7a43', khaki: '#b9a36b', khakiD: '#8f7c4b', truck: '#56703f', truckD: '#3f5530',
    skin: '#8d5a3c', skinD: '#6e4430', paper: '#f4ecdc', paperD: '#d9cdb6',
  };
  const rr = (ctx, x, y, a, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, a, h, r); };
  const fillRR = (ctx, x, y, a, h, r, col) => { rr(ctx, x, y, a, h, r); ctx.fillStyle = col; ctx.fill(); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const ell = (ctx, x, y, rx, ry, rot, col) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const poly = (ctx, pts, col) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const line = (ctx, pts, lw, col, cap = 'round') => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.stroke(); };
  const curve = (ctx, a, c1, c2, b, lw, col) => { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], b[0], b[1]); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); };
  const at = (ctx, x, y, s, r, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r || 0); if (Array.isArray(s)) ctx.scale(s[0], s[1]); else ctx.scale(s, s); fn(); ctx.restore(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(58,42,34,0.10)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, wt = 700) => `${wt} ${size}px "Fredoka"`;
  const text = (ctx, s, x, y, size, col, align = 'center', wt = 700) => { ctx.save(); ctx.font = font(size, wt); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size) => { ctx.save(); ctx.font = font(size); const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const pill = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; let size = o.size || 64; while (measure(ctx, s, size) + size * 1.2 > W - 80) size -= 2; const wd = measure(ctx, s, size) + size * 1.2, h = size * 1.6;
    x = H.clamp(x, wd / 2 + 40, W - wd / 2 - 40);
    at(ctx, x, y, k, o.rot || 0, () => { longShadow(ctx, (c) => fillRR(ctx, -wd / 2, -h / 2, wd, h, h / 2, c || o.bg || C.cream), 15); text(ctx, s, 0, 4, size, o.col || C.ink); }); };
  const chip = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; const r = o.r || 60; at(ctx, x, y, k, o.rot || 0, () => { circle(ctx, 6, 10, r, 'rgba(58,42,34,0.22)'); circle(ctx, 0, 0, r, o.bg || C.straw); text(ctx, String(s), 0, 4, r * (o.fs || 1.0), o.col || C.ink); }); };
  const cam = (ctx, t, a, b, o = {}) => { const u = EI(t, a, b); let z = H.lerp(o.z0 ?? 1.02, o.z1 ?? 1.1, u); (o.punch || []).forEach((p) => { z *= 1 + (o.pk || 0.05) * EO(t, p - 0.04, p + 0.14) * (1 - 0.7 * ph(t, p + 0.3, p + 1)); });
    const sh = o.shake ? o.shake * Math.max(0, 1 - (t - o.shakeT) / 0.4) * (t > o.shakeT ? 1 : 0) : 0;
    const cx = o.cx ?? 540, cy = o.cy ?? 900; ctx.translate(cx + H.lerp(0, o.dx || 0, u) + Math.sin(t * 1.3) * 10 + Math.sin(t * 47) * sh, cy + H.lerp(0, o.dy || 0, u) + Math.cos(t * 1.1) * 9 + Math.cos(t * 53) * sh); ctx.rotate(Math.sin(t * 0.8) * 0.008 + (o.tilt || 0)); ctx.scale(z, z); ctx.translate(-cx, -cy); };
  const grad = (ctx, c0, c1, y0 = 0, y1 = HH) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, HH + 1200); };
  const band = (ctx, y0, c0, c1, y1 = HH + 600) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1 || c0); ctx.fillStyle = g; ctx.fillRect(-600, y0, W + 1200, y1 - y0); };

  // ---------- savanna set: sky, sun, hills, acacia, red earth with straw tufts ----------
  const TUFT = (() => { const r = H.rng('tuft'), o = []; for (let i = 0; i < 46; i++) o.push([r.range(-300, 1380), r(), r.range(0.6, 1.3), r() * TAU]); return o; })();
  function acacia(ctx, x, y, s, t) { at(ctx, x, y, s, 0, () => {
    poly(ctx, [[-14, 0], [14, 0], [8, -200], [60, -300], [50, -306], [0, -220], [-50, -300], [-60, -296], [-8, -200]], C.bark);
    const sw = Math.sin(t * 0.9) * 4; ell(ctx, sw, -330, 260, 52, 0, C.acaciaD); ell(ctx, sw - 20, -350, 220, 40, 0, C.acacia); ell(ctx, sw + 90, -322, 120, 26, 0, C.acacia);
  }); }
  function savanna(ctx, t, o = {}) {
    const gy = o.gy ?? 1300, night = o.night || 0;
    grad(ctx, night ? C.skyN0 : (o.s0 || C.sky0), night ? C.skyN1 : (o.s1 || C.sky1), -200, gy);
    if (!o.noSun) { const sx = o.sunX ?? 760, sy = o.sunY ?? gy - 380; ctx.save(); ctx.globalAlpha = night ? 0.9 : 0.55; circle(ctx, sx, sy, 230 + Math.sin(t * 1.2) * 6, night ? 'rgba(255,240,210,0.12)' : 'rgba(255,240,196,0.5)'); ctx.restore(); circle(ctx, sx, sy, night ? 70 : 150, night ? '#f3ead2' : C.sun); }
    if (night) { const r = H.rng('stars'); for (let i = 0; i < 40; i++) { const x = r.range(0, W), y = r.range(0, gy - 300); circle(ctx, x, y, 3 + 2 * Math.abs(Math.sin(t * 2 + i)), 'rgba(255,245,220,0.8)'); } }
    poly(ctx, [[-600, gy], [-600, gy - 120], [100, gy - 210], [380, gy - 150], [700, gy - 260], [1100, gy - 160], [1700, gy - 200], [1700, gy]], night ? '#4e4a5e' : C.hill);
    poly(ctx, [[-600, gy], [-600, gy - 60], [300, gy - 110], [800, gy - 70], [1700, gy - 120], [1700, gy]], night ? '#5a4c55' : C.hillD);
    if (!o.noTree) acacia(ctx, o.treeX ?? 200, gy - 40, o.treeS ?? 1.1, t);
    band(ctx, gy, night ? '#7a4c3c' : C.earthL, night ? '#5b3428' : C.earth);
    const tc = night ? ['#8a6a4a', '#6e5238'] : [C.straw, C.strawD];
    TUFT.forEach(([x, f, s, ph0], i) => { const y = gy + 30 + f * f * 640, sc = s * (0.5 + f * 0.9), sway = Math.sin(t * 1.6 + ph0) * 6 * sc;
      for (let k = -2; k <= 2; k++) line(ctx, [[x + k * 9 * sc, y], [x + k * 22 * sc + sway, y - (42 - Math.abs(k) * 8) * sc]], 7 * sc, tc[(i + k + 9) % 2]); });
  }

  // ---------- lion, side view facing right; origin on the ground under the body ----------
  // o: pose stand|walk|run|lie, mane, roar 0..1, sleep, look (rad, + = nose down), seed, thin, tail, flip, eyeTo (pupil x offset)
  function leg(ctx, x0, y0, x1, y1, wd, col, paw) { line(ctx, [[x0, y0], [H.lerp(x0, x1, 0.55) + 6, H.lerp(y0, y1, 0.55)], [x1, y1]], wd, col); ell(ctx, x1 + 14, y1 + 2, wd * 0.72, wd * 0.34, 0, paw || col); }
  function lion(ctx, x, y, s, t, o = {}) {
    const sd = o.seed || 0, pose = o.pose || 'stand', lie = pose === 'lie', br = Math.sin(t * 2.2 + sd) * (lie ? 4 : 3);
    const spd = pose === 'run' ? 12 : 6.5, sw = pose === 'walk' ? 38 : pose === 'run' ? 80 : 0, bob = pose === 'run' ? Math.abs(Math.sin(t * spd)) * -26 : pose === 'walk' ? Math.abs(Math.sin(t * spd)) * -6 : 0;
    at(ctx, x, y, [s * (o.flip ? -1 : 1), s], 0, () => {
      ell(ctx, 20, 6, lie ? 330 : 260, 26, 0, 'rgba(58,42,34,0.16)');
      ctx.translate(0, bob);
      const bodyY = lie ? -95 : -205, ry = (lie ? 80 : 86) * (o.thin ? 0.86 : 1);
      // tail
      const tw = Math.sin(t * (o.tailFast ? 5 : 1.8) + sd) * 40 * (o.tail ?? 1);
      if (lie) curve(ctx, [-210, bodyY - 10], [-320, bodyY + 10], [-360 + tw * 0.4, -10], [-430 + tw, -30 - Math.abs(tw) * 0.5], 22, C.lionD);
      else curve(ctx, [-205, bodyY - 30], [-300, bodyY - 20], [-320 + tw * 0.4, -110], [-340 + tw, -70], 22, C.lionD);
      at(ctx, lie ? -430 + tw : -340 + tw, lie ? -30 - Math.abs(tw) * 0.5 : -70, 1, 0, () => ell(ctx, 0, 0, 22, 34, 0.3, C.mane));
      // far legs
      if (!lie) { const a = Math.sin(t * spd + sd), b2 = Math.sin(t * spd + sd + Math.PI);
        leg(ctx, 120, bodyY + 30, 140 + a * sw, -10 + Math.min(0, a) * sw * 0.25, 48, C.lionD); leg(ctx, -150, bodyY + 30, -150 + b2 * sw, -10 + Math.min(0, b2) * sw * 0.25, 52, C.lionD); }
      else { leg(ctx, 120, -70, 330, -18, 44, C.lionD); }
      // body
      ell(ctx, 0, bodyY + br * 0.3, 215, ry + br, 0, C.lion);
      ell(ctx, -150, bodyY + 6, 100, ry + 6, 0, C.lion); ell(ctx, 140, bodyY + 2, 100, ry + 10, 0, C.lion);
      ell(ctx, 10, bodyY + ry * 0.55, 170, ry * 0.42, 0, C.lionL);
      if (o.thin) for (let i = 0; i < 3; i++) curve(ctx, [-60 + i * 40, bodyY - 20], [-50 + i * 40, bodyY + 10], [-55 + i * 40, bodyY + 30], [-70 + i * 40, bodyY + 50], 6, C.lionD);
      // near legs
      if (!lie) { const a = Math.sin(t * spd + sd + Math.PI), b2 = Math.sin(t * spd + sd);
        leg(ctx, 155, bodyY + 30, 165 + a * sw, -10 + Math.min(0, a) * sw * 0.25, 52, C.lion, C.lionL); leg(ctx, -120, bodyY + 30, -115 + b2 * sw, -10 + Math.min(0, b2) * sw * 0.25, 56, C.lion, C.lionL); }
      else { ell(ctx, -130, -70, 100, 70, 0, C.lion); ell(ctx, -60, -16, 70, 20, 0, C.lionL); leg(ctx, 150, -60, 360, -16, 50, C.lion, C.lionL); }
      // neck + head
      const hx = lie ? 300 : 300, hy = lie ? -230 : -320, look = (o.look || 0) + Math.sin(t * 1.3 + sd) * 0.04;
      poly(ctx, [[110, bodyY - 60], [hx - 40, hy - 40], [hx + 10, hy + 50], [170, bodyY + 60]], C.lion);
      if (o.mane) { const mr = 1 + Math.sin(t * 2 + sd) * 0.02; at(ctx, hx - 50, hy + 10, mr, 0, () => { ell(ctx, 0, 0, 150, 160, 0.2, C.maneD); ell(ctx, 10, -6, 128, 140, 0.2, C.mane); for (let i = 0; i < 10; i++) { const a = -2.2 + i * 0.5; ell(ctx, Math.cos(a) * 130, Math.sin(a) * 138, 40, 26, a, C.mane); } }); }
      at(ctx, hx, hy, 1, look, () => lionHead(ctx, t, o));
    });
  }
  function lionHead(ctx, t, o) {
    const sd = o.seed || 0, blink = !o.sleep && t > 0.4 && ((t + sd * 1.7) % 3.4) < 0.13, roar = o.roar || 0;
    ell(ctx, -36, -58, 26, 26, 0, C.lionD); ell(ctx, -36, -58, 14, 14, 0, C.nose); ell(ctx, 6, -66, 24, 24, 0, C.lionD); ell(ctx, 6, -66, 12, 12, 0, C.nose); // ears
    ell(ctx, 0, 0, 90, 76, 0, C.lion); ell(ctx, 20, -30, 40, 22, -0.2, C.lionL);
    // jaw opens for a roar
    if (roar > 0.01) { at(ctx, 40, 40, 1, roar * 0.55, () => { poly(ctx, [[-10, 0], [90, -6], [96, 24], [20, 40]], C.lion); ell(ctx, 50, 18, 46, 22, 0, C.lionM); }); ell(ctx, 84, 40 + roar * 26, 44, 8 + roar * 30, 0.15, '#5a2a24'); ell(ctx, 80, 50 + roar * 40, 26, 6 + roar * 10, 0.15, '#b0544c'); [[56, 30], [108, 28]].forEach(([x, y]) => poly(ctx, [[x - 6, y], [x + 6, y], [x, y + 18]], C.white)); }
    ell(ctx, 70, 24, 58, 40, 0.05, C.lionM); ell(ctx, 56, 52, 34, 20, 0.1, C.lionM);
    poly(ctx, [[104, -6], [128, 2], [120, 22], [100, 18]], C.nose);
    line(ctx, [[112, 22], [104, 40]], 5, C.ink); if (!roar) { ctx.beginPath(); ctx.arc(88, 40, 18, 0.3, 1.5); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); }
    for (let i = 0; i < 3; i++) line(ctx, [[86, 22 + i * 9], [146, 12 + i * 16]], 3, 'rgba(255,255,255,0.7)');
    // eye: amber almond, dark rim, heavy upper lid
    const ex = 40, ey = -14;
    if (o.sleep || blink) { ctx.beginPath(); ctx.arc(ex, ey - 6, 18, 0.3, Math.PI - 0.3); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); }
    else { const big = o.soft ? 1.18 : 1; ell(ctx, ex, ey, 21 * big, 15 * big * (o.soft ? 1.15 : 1), -0.1, C.ink); ell(ctx, ex, ey, 17 * big, 11.5 * big * (o.soft ? 1.15 : 1), -0.1, '#e8a93a'); circle(ctx, ex + 4 + (o.eyeTo || 0), ey + 1, o.soft ? 10 : 7, C.ink); circle(ctx, ex + 1 + (o.eyeTo || 0), ey - 3, 3, C.white); if (!o.soft) line(ctx, o.fierce ? [[ex - 22, ey - 10], [ex + 20, ey - 15]] : [[ex - 21, ey - 15], [ex + 19, ey - 11]], 6, C.ink);
      if (o.soft) { ctx.beginPath(); ctx.arc(ex, ey + 4, 26, -2.6, -0.5); ctx.lineWidth = 5; ctx.strokeStyle = C.lionD; ctx.stroke(); } else if (o.fierce) line(ctx, [[ex - 20, ey - 34], [ex + 20, ey - 20]], 8, C.ink); }
  }

  // ---------- oryx, side view facing right; origin on the ground ----------
  // o: adult, pose stand|walk|run|lie, coat, tremble, seed, flip, weak, look
  function oryx(ctx, x, y, s, t, o = {}) {
    const ad = !!o.adult, sd = o.seed || 0, pose = o.pose || 'stand', lie = pose === 'lie', spd = pose === 'run' ? 13 : 7, sw = pose === 'walk' ? 26 : pose === 'run' ? 60 : 0;
    const trem = o.tremble ? Math.sin(t * 40 + sd) * 3 * o.tremble : 0, br = Math.sin(t * 2.6 + sd) * 2;
    const coat = o.coat || (ad ? C.ory : C.calf), coatD = ad ? C.oryD : C.calfD, belly = ad ? C.oryW : C.calfL;
    at(ctx, x + trem, y, [s * (o.flip ? -1 : 1), s], 0, () => {
      ell(ctx, 10, 4, lie ? 150 : 140, 16, 0, 'rgba(58,42,34,0.16)');
      const by = lie ? -60 : -175, L = lie ? 0 : 140;
      const legc = (i, near) => { const a = Math.sin(t * spd + sd + (i % 2 ? Math.PI : 0) + (near ? Math.PI : 0)); const lx = (i < 2 ? 82 : -82) + (near ? 12 : -10);
        line(ctx, [[lx, by + 20], [lx + a * sw * 0.5, by + 20 + L * 0.5], [lx + a * sw, -6 + Math.min(0, a) * sw * 0.2]], ad ? 18 : 15, near ? coat : coatD);
        if (ad) line(ctx, [[lx + a * sw * 0.25, by + 50], [lx + a * sw * 0.5, by + 20 + L * 0.5]], 18, C.oryB);
        ell(ctx, lx + a * sw + 5, -4, 10, 6, 0, C.oryB); };
      if (!lie) { legc(0, false); legc(3, false); }
      // tail
      line(ctx, [[-118, by - 14], [-138 + Math.sin(t * 4 + sd) * 8, by + 40]], 9, ad ? C.oryB : coatD);
      ell(ctx, 0, by + br * 0.3, 128, 58 + br * 0.5, 0, coat); ell(ctx, 0, by + 30, 104, 24, 0, belly);
      if (ad) line(ctx, [[-110, by + 18], [110, by + 14]], 12, C.oryB);
      if (!lie) { legc(1, true); legc(2, true); } else { ell(ctx, 70, -14, 46, 14, 0, coatD); ell(ctx, -60, -16, 56, 18, 0, coatD); }
      // neck + head
      const hx = lie ? 150 : 165, hy = lie ? -150 : (ad ? -290 : -270), look = (o.look || 0) + Math.sin(t * 1.5 + sd) * 0.05 + (o.weak ? 0.5 : 0);
      poly(ctx, [[70, by - 40], [hx - 26, hy - 20], [hx + 14, hy + 20], [104, by + 26]], coat);
      at(ctx, hx, hy, 1, look, () => {
        const ear = Math.sin(t * 3 + sd) * 0.12 + (t + sd) % 2.6 < 0.15 ? 0.25 : 0;
        if (ad) { line(ctx, [[-4, -24], [-90, -250]], 9, C.oryB); line(ctx, [[10, -26], [-70, -252]], 9, C.oryB); }
        else { line(ctx, [[0, -26], [-6, -40]], 8, C.oryB); }
        at(ctx, -16, -24, 1, -0.9 + ear, () => { ell(ctx, -22, 0, 34, 13, 0, coatD); ell(ctx, -20, 0, 24, 7, 0, belly); });
        ell(ctx, 18, 0, 58, 32, 0.35, ad ? C.oryW : coat);
        ell(ctx, 64, 22, 24, 18, 0.35, ad ? C.oryW : belly);
        if (ad) { poly(ctx, [[-14, -16], [6, -26], [78, 18], [64, 34]], C.oryB); ell(ctx, 74, 30, 12, 9, 0.3, C.oryB); }
        else { ctx.save(); ctx.globalAlpha = 0.35; poly(ctx, [[-4, -14], [12, -20], [70, 18], [60, 30]], C.calfD); ctx.restore(); circle(ctx, 80, 28, 7, C.oryB); }
        const blink = !o.sleep && t > 0.4 && ((t * 1.1 + sd * 2.3) % 3.1) < 0.12, er = ad ? 9 : 13;
        if (o.sleep || blink) { ctx.beginPath(); ctx.arc(14, -6, er, 0.2, Math.PI - 0.2); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); }
        else { circle(ctx, 14, -6, er, C.ink); circle(ctx, 10, -11, er * 0.36, C.white); if (o.weak) line(ctx, [[0, -16], [28, -12]], 6, coatD); if (o.scared) line(ctx, [[2, -26], [26, -30]], 5, C.ink); }
      });
    });
  }

  // ---------- small props ----------
  function zzz(ctx, x, y, t, k = 1) { for (let i = 0; i < 3; i++) { const u = ((t * 0.5 + i / 3) % 1); ctx.save(); ctx.globalAlpha = k * (1 - u); text(ctx, 'z', x + u * 80 + i * 10, y - u * 160, 50 + i * 16, C.white); ctx.restore(); } }
  function heart(ctx, x, y, s, col) { at(ctx, x, y, s, 0, () => { ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -40, -60, 0, -30); ctx.bezierCurveTo(40, -60, 60, -10, 0, 30); ctx.fillStyle = col || C.red; ctx.fill(); }); }
  function meter(ctx, x, y, label, v, k, col) { if (k <= 0.01) return; at(ctx, x, y, k, 0, () => { longShadow(ctx, (c) => fillRR(ctx, -170, -50, 340, 100, 50, c || C.cream), 12); fillRR(ctx, -150, -16, 300, 32, 16, '#e3d2b8');
    fillRR(ctx, -150, -16, Math.max(32, 300 * v), 32, 16, v < 0.3 ? C.red : col || C.olive); text(ctx, label, 0, -78, 46, C.ink); }); }
  function ranger(ctx, x, y, s, t, o = {}) { at(ctx, x, y, [s * (o.flip ? -1 : 1), s], 0, () => { const b = Math.sin(t * 2.4 + (o.seed || 0)) * 4, blink = (t + (o.seed || 0)) % 2.8 < 0.12;
    fillRR(ctx, -40, -250 - b, 34, 250, 16, C.khakiD); fillRR(ctx, 6, -250 - b, 34, 250, 16, C.khakiD);
    fillRR(ctx, -95, -560 - b, 190, 330, 70, C.khaki); fillRR(ctx, -30, -600 - b, 60, 60, 20, C.skinD); ell(ctx, 0, -660 - b, 80, 88, 0, C.skin);
    ell(ctx, 0, -722 - b, 110, 26, 0, C.olive); fillRR(ctx, -66, -790 - b, 132, 74, 30, C.olive);
    if (blink) line(ctx, [[30, -665 - b], [54, -665 - b]], 7, C.ink); else circle(ctx, 42, -665 - b, 9, C.ink); ctx.beginPath(); ctx.arc(46, -630 - b, 16, 0.2, 1.4); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
    line(ctx, [[60, -500 - b], [150, o.armY ?? -420], [230, (o.armY ?? -420) - 10]], 44, C.khaki); circle(ctx, 236, (o.armY ?? -420) - 10, 26, C.skin); }); }
  function truck(ctx, x, y, s, t, o = {}) { at(ctx, x, y, s, 0, () => { const bob = Math.sin(t * 14) * 3 * (o.moving ? 1 : 0.2);
    ell(ctx, 0, 6, 420, 26, 0, 'rgba(58,42,34,0.2)'); ctx.translate(0, bob);
    fillRR(ctx, -380, -270, 760, 200, 30, C.truck); fillRR(ctx, 40, -400, 280, 150, [30, 60, 0, 0], C.truck); fillRR(ctx, 70, -380, 220, 100, 16, C.tealL); fillRR(ctx, -380, -110, 760, 40, 16, C.truckD);
    fillRR(ctx, -360, -300, 380, 40, 12, C.truckD); text(ctx, 'RANGERS', -20, -170, 54, C.cream);
    [-240, 230].forEach((wx) => { circle(ctx, wx, -60, 72, C.ink); circle(ctx, wx, -60, 34, '#8f8a80'); at(ctx, wx, -60, 1, t * (o.moving ? 8 : 0), () => line(ctx, [[-30, 0], [30, 0]], 8, C.ink)); });
    if (o.calf) oryx(ctx, -200, -300, 0.55, t, { pose: 'lie', seed: 4, coat: '#d3ad83' });
    if (o.moving) for (let i = 0; i < 6; i++) { const u = (t * 2 + i / 6) % 1; circle(ctx, -420 - u * 300, -30 - u * 60, 20 + u * 50, 'rgba(220,170,120,' + (0.5 * (1 - u)) + ')'); } }); }

  // ---------- scenes ----------
  const S = {};
  // hook set: the lioness lies with a calf tucked against her chest
  function hookSet(ctx, t, o = {}) {
    savanna(ctx, t, { gy: 1330, treeX: 120, treeS: 1.15, sunX: 820, sunY: 760 });
    lion(ctx, 150, 1430, 2.05, t, { pose: 'lie', look: o.look ?? 0.38, seed: 0.3, soft: true, eyeTo: -3 });
    oryx(ctx, 555, 1520, 1.85, t, { pose: 'lie', seed: 1.1, look: -0.1 });
  }
  S.hook = (ctx, t) => {
    cam(ctx, t, 0, CUT.kenya, { z0: 1.12, z1: 1.2, cy: 1200, cx: 620, punch: [w(0, 'adopt'), w(0, 'eat')] });
    hookSet(ctx, t, { look: 0.38 + 0.08 * Math.sin(t * 1.4) });
    const kh = EO(t, w(0, 'adopt') - 0.1, w(0, 'adopt') + 0.3); if (kh > 0) heart(ctx, 640, 1160 - kh * 80, 0.9 * kh, C.red);
    const k = 1 - EO(t, 1.5, 1.72); if (k > 0.01) { ctx.save(); ctx.setTransform(BASE); pill(ctx, "SHE WON'T EAT IT", 540, 330, k * (1 + 0.04 * Math.sin(t * 5)), { size: 100, bg: C.straw }); ctx.restore(); }
  };
  // Kenya map with a pin on Samburu
  const KEN = [[330, 300], [470, 330], [600, 270], [700, 330], [760, 300], [800, 420], [720, 560], [720, 720], [800, 900], [760, 1040], [700, 1120], [560, 1230], [440, 1180], [280, 1060], [250, 900], [290, 760], [240, 600], [280, 440]];
  S.kenya = (ctx, t) => {
    grad(ctx, C.tealL, C.teal); cam(ctx, t, CUT.kenya, CUT.find, { z0: 1.0, z1: 1.1, cy: 820, cx: 520, punch: [w(1, '2001')] });
    at(ctx, 540, 860, 1.05, 0, () => { ctx.translate(-520, -760); poly(ctx, KEN.map(([x, y]) => [x + 22, y + 26]), 'rgba(58,42,34,0.22)'); poly(ctx, KEN, C.earthL); poly(ctx, KEN.slice(0, 9).concat([[560, 700], [300, 720]]), C.straw);
      const kp = 0.7 + 0.3 * pop(t, w(1, 'kenya') - 0.1, 0.3); at(ctx, 560, 560 - 10 * Math.abs(Math.sin(t * 4)), kp, 0, () => { circle(ctx, 0, -60, 52, C.red); poly(ctx, [[-36, -30], [36, -30], [0, 30]], C.red); circle(ctx, 0, -60, 20, C.cream); }); text(ctx, 'SAMBURU', 560, 650, 56, C.ink); });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'KENYA', 540, 330, Math.max(0.7, pop(t, w(1, 'kenya') - 0.15)), { size: 96, bg: C.cream }); chip(ctx, '2001', 820, 1450, Math.max(0.6, pop(t, w(1, '2001') - 0.15, 0.3)), { r: 130, fs: 0.6, bg: C.straw, rot: Math.sin(t * 3) * 0.05 }); ctx.restore();
  };
  // a lioness pads out of the long grass toward a calf standing alone
  S.find = (ctx, t) => {
    cam(ctx, t, CUT.find, CUT.alone, { z0: 1.0, z1: 1.08, cy: 1150, cx: 600 });
    savanna(ctx, t, { gy: 1250, treeX: 820, treeS: 1.25, sunX: 300, sunY: 820 });
    const u = ph(t, CUT.find - 0.6, CUT.alone + 0.4);
    lion(ctx, H.lerp(-120, 200, u), 1460, 1.15, t, { pose: 'walk', seed: 2, look: 0.15 });
    oryx(ctx, 820, 1400, 1.2, t, { pose: 'stand', seed: 0.4, flip: true, tremble: 0.6, scared: true });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'A LIONESS', 540, 330, pop(t, w(1, 'lioness') - 0.12), { size: 90, bg: C.cream }); ctx.restore();
  };
  S.alone = (ctx, t) => {
    cam(ctx, t, CUT.alone, CUT.deal, { z0: 1.05, z1: 1.16, cy: 1050, punch: [w(1, 'alone')] });
    savanna(ctx, t, { gy: 1280, noTree: true, sunX: 540, sunY: 900, s0: '#f6d2a0', s1: '#eea06c' });
    for (let i = 0; i < 3; i++) acacia(ctx, 80 + i * 460, 1250, 0.6, t + i);
    oryx(ctx, 640, 1500, 1.9, t, { pose: 'stand', seed: 0.4, flip: true, tremble: 0.5, look: 0.12 });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'BABY ORYX', 540, 330, Math.max(0.75, pop(t, w(1, 'oryx') - 0.12)), { size: 90, bg: C.cream }); pill(ctx, 'ALL ALONE', 540, 480, pop(t, w(1, 'alone') - 0.12), { size: 74, bg: C.teal, col: C.white }); ctx.restore();
  };
  // the deal: lions chase oryx
  S.deal = (ctx, t) => {
    const u = ph(t, CUT.deal, CUT.didnt); cam(ctx, t, CUT.deal, CUT.didnt, { z0: 1.05, z1: 1.12, cy: 1100, shake: 6, shakeT: w(2, 'eat') });
    savanna(ctx, t, { gy: 1200, noTree: true, sunX: 900, sunY: 760, s0: '#f8dcaa', s1: '#efa46a' });
    for (let i = 0; i < 10; i++) { const v = (t * 1.6 + i / 10) % 1; circle(ctx, 1100 - v * 1300, 1430 - (i % 3) * 30, 30 + v * 40, 'rgba(220,160,110,' + (0.45 * (1 - v)) + ')'); }
    oryx(ctx, 760 + u * 80, 1480, 1.25, t, { adult: true, pose: 'run', seed: 3 });
    lion(ctx, 230 + u * 120, 1520, 1.05, t, { pose: 'run', seed: 5, look: 0.1, fierce: true });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'LION', 290, 330, pop(t, w(2, 'lions') - 0.1), { size: 80, bg: C.cream }); pill(ctx, 'EATS', 590, 330, pop(t, w(2, 'eat') - 0.1), { size: 80, bg: C.red, col: C.white }); pill(ctx, 'ORYX', 850, 330, pop(t, w(2, 'oryx') - 0.1), { size: 80, bg: C.cream });
    pill(ctx, "THAT'S THE DEAL", 540, 490, pop(t, w(2, 'deal') - 0.15), { size: 66, bg: C.straw }); ctx.restore();
  };
  // she didn't: close on her face over the calf, jaw closes, a lick
  S.didnt = (ctx, t) => {
    cam(ctx, t, CUT.didnt, CUT.walk, { z0: 1.0, z1: 1.08, cy: 1000, punch: [w(3, 'didnt')], pk: 0.09 });
    grad(ctx, '#f6cf96', '#e89a62');
    const nz = EI(t, w(3, 'didnt') - 0.2, w(3, 'didnt') + 0.3);
    lion(ctx, -140, 1560, 3.2, t, { pose: 'lie', look: 0.42 + 0.16 * nz, seed: 0.7, soft: true, sleep: nz > 0.6 });
    const kh = pop(t, w(3, 'didnt'), 0.3); if (kh > 0) heart(ctx, 700, 1060 - 60 * ph(t, w(3, 'didnt'), CUT.walk), 1.3 * kh, C.red);
    oryx(ctx, 780, 1690, 2.4, t, { pose: 'lie', seed: 2.2, look: -0.25 });
    ctx.save(); ctx.setTransform(BASE); chip(ctx, 'NOPE', 850, 560, pop(t, w(3, 'didnt') - 0.05, 0.3), { r: 120, fs: 0.48, bg: C.red, col: C.white, rot: -0.1 + Math.sin(t * 6) * 0.05 }); ctx.restore();
  };
  S.walk = (ctx, t) => {
    cam(ctx, t, CUT.walk, CUT.slept, { z0: 1.12, z1: 1.18, cy: 1150, cx: 540 });
    savanna(ctx, t, { gy: 1210, treeX: 900 - (t - CUT.walk) * 120, sunX: 260, sunY: 860 });
    lion(ctx, 360, 1500, 1.15, t, { pose: 'walk', seed: 1, look: 0.25, soft: true });
    oryx(ctx, 800, 1560, 1.05, t, { pose: 'walk', seed: 1.3 });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'SIDE BY SIDE', 540, 330, pop(t, w(4, 'walked') - 0.1), { size: 84, bg: C.cream }); ctx.restore();
  };
  S.slept = (ctx, t) => {
    cam(ctx, t, CUT.slept, CUT.chased, { z0: 1.12, z1: 1.2, cy: 1250, cx: 600 });
    savanna(ctx, t, { gy: 1290, night: 1, treeX: 160, sunX: 830, sunY: 600 });
    lion(ctx, 230, 1470, 1.9, t, { pose: 'lie', sleep: true, look: 0.42, seed: 3, tail: 0.3 });
    oryx(ctx, 720, 1530, 1.55, t, { pose: 'lie', sleep: true, seed: 3.5, look: 0.2 });
    zzz(ctx, 830, 1100, t, EO(t, CUT.slept, CUT.slept + 0.3));
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'SLEPT TOGETHER', 540, 330, pop(t, w(4, 'slept') - 0.1), { size: 80, bg: C.cream }); ctx.restore();
  };
  S.chased = (ctx, t) => {
    const tr = w(5, 'chased') - 0.1, roar = EO(t, tr, tr + 0.2) * (1 - 0.3 * ph(t, w(5, 'away'), w(5, 'away') + 0.4));
    cam(ctx, t, CUT.chased, CUT.photo, { z0: 1.06, z1: 1.14, cy: 1150, shake: 14, shakeT: tr });
    savanna(ctx, t, { gy: 1230, noTree: true, sunX: 540, sunY: 800, s0: '#f4c98e', s1: '#dd8a55' });
    const back = EO(t, w(5, 'lions') - 0.2, w(5, 'away') + 0.3);
    lion(ctx, 1010 + back * 220, 1390, 0.75, t, { pose: back > 0.05 && back < 0.98 ? 'walk' : 'stand', flip: true, mane: true, seed: 6, look: 0.15 + back * 0.2 });
    oryx(ctx, 60, 1590, 0.9, t, { pose: 'stand', seed: 0.9, tremble: 0.4 });
    lion(ctx, 120, 1520, 1.25, t, { pose: 'stand', seed: 1.4, roar, fierce: true, look: -0.15 * roar, tailFast: true });
    if (roar > 0.2) for (let i = 0; i < 3; i++) { const u = (t * 2.4 + i / 3) % 1; ctx.beginPath(); ctx.arc(640, 1150, 60 + u * 220, -0.7, 0.7); ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(58,42,34,' + (0.5 * (1 - u)) + ')'; ctx.stroke(); }
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'BACK OFF!', 540, 330, pop(t, w(5, 'chased') - 0.1), { size: 96, bg: C.red, col: C.white, rot: -0.04 }); ctx.restore();
  };
  // the front page
  function miniPhoto(ctx, t) { savanna(ctx, t, { gy: 1330, treeX: 120, sunX: 820, sunY: 760 }); lion(ctx, 260, 1430, 2.05, t, { pose: 'lie', look: 0.38, seed: 0.3, soft: true }); oryx(ctx, 700, 1500, 1.7, t, { pose: 'lie', seed: 1.1 }); }
  S.photo = (ctx, t) => {
    grad(ctx, '#e8dccb', '#cdbca4'); cam(ctx, t, CUT.photo, CUT.name, { z0: 1.0, z1: 1.08, cy: 900, punch: [w(6, 'front')] });
    const u = EO(t, CUT.photo - 0.1, CUT.photo + 0.45);
    at(ctx, 540, 930, 0.6 + 0.4 * u, (1 - u) * -2.2 - 0.04, () => { longShadow(ctx, (c) => fillRR(ctx, -420, -620, 840, 1240, 10, c || C.paper), 24);
      text(ctx, 'THE DAILY SAVANNA', 0, -540, 66, C.ink); line(ctx, [[-380, -490], [380, -490]], 6, C.ink); line(ctx, [[-380, -476], [380, -476]], 2, C.ink);
      text(ctx, 'LIONESS ADOPTS', 0, -410, 80, C.ink); text(ctx, 'BABY ORYX!', 0, -320, 80, C.red);
      ctx.save(); ctx.beginPath(); ctx.rect(-380, -260, 760, 520); ctx.clip(); ctx.translate(-380, -260); ctx.scale(760 / 1080, 760 / 1080); ctx.translate(-80, -820); miniPhoto(ctx, t); ctx.restore();
      ctx.beginPath(); ctx.rect(-380, -260, 760, 520); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
      for (let i = 0; i < 6; i++) { fillRR(ctx, -380, 300 + i * 46, 360, 18, 9, C.paperD); fillRR(ctx, 20, 300 + i * 46, 360, 18, 9, C.paperD); } });
    const fl = t - w(6, 'photo') + 0.05; if (fl > 0 && fl < 0.25) { ctx.save(); ctx.globalAlpha = 0.8 * (1 - fl / 0.25); ctx.fillStyle = C.white; ctx.fillRect(-600, -600, W + 1200, HH + 1200); ctx.restore(); }
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'FRONT PAGE', 540, 1640 - 20, 0, {}); ctx.restore();
  };
  S.name = (ctx, t) => {
    grad(ctx, C.sky0, C.straw); cam(ctx, t, CUT.name, CUT.blessed, { z0: 1.02, z1: 1.1, cy: 1000, punch: [w(7, 'kamunyak')] });
    for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + t * 0.15; poly(ctx, [[540, 1000], [540 + Math.cos(a) * 1600, 1000 + Math.sin(a) * 1600], [540 + Math.cos(a + 0.12) * 1600, 1000 + Math.sin(a + 0.12) * 1600]], 'rgba(255,244,214,0.35)'); }
    // portrait: big head of the lioness in a round frame
    at(ctx, 540, 1000, 1, 0, () => { circle(ctx, 14, 18, 380, 'rgba(58,42,34,0.18)'); circle(ctx, 0, 0, 380, C.cream); circle(ctx, 0, 0, 350, C.earthL); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 350, 0, TAU); ctx.clip();
      lion(ctx, -800, 690, 2.7, t, { pose: 'lie', seed: 2.4, look: 0.05, soft: true }); ctx.restore(); });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'KAMUNYAK', 540, 360, Math.max(0.5, pop(t, w(7, 'kamunyak') - 0.12, 0.3)), { size: 120, bg: C.straw }); ctx.restore();
  };
  S.blessed = (ctx, t) => {
    cam(ctx, t, CUT.blessed, CUT.scared, { z0: 1.12, z1: 1.2, cy: 1200, cx: 620, punch: [w(8, 'blessed')] });
    hookSet(ctx, t, { look: 0.42 });
    for (let i = 0; i < 9; i++) { const u = (t * 0.7 + i / 9) % 1, x = 300 + (i * 137) % 600; ctx.save(); ctx.globalAlpha = 1 - u; at(ctx, x, 1300 - u * 400, 0.5 + 0.4 * Math.sin(i), t + i, () => poly(ctx, [[0, -30], [7, -7], [30, 0], [7, 7], [0, 30], [-7, 7], [-30, 0], [-7, -7]], C.white)); ctx.restore(); }
    ctx.save(); ctx.setTransform(BASE); pill(ctx, '"THE BLESSED ONE"', 540, 340, Math.max(0.6, pop(t, w(8, 'blessed') - 0.12)), { size: 84, bg: C.cream }); ctx.restore();
  };
  // mom too scared: the real mother watches from behind a bush
  S.scared = (ctx, t) => {
    cam(ctx, t, CUT.scared, CUT.hunt, { z0: 1.0, z1: 1.08, cy: 1150, cx: 560, dx: 30, punch: [w(9, 'scared')] });
    savanna(ctx, t, { gy: 1240, noTree: true, sunX: 560, sunY: 820 });
    oryx(ctx, 900, 1215, 0.5, t, { adult: true, flip: true, seed: 7, tremble: t > w(9, 'scared') - 0.1 ? 1 : 0.2, scared: true, look: 0.1 });
    lion(ctx, 150, 1560, 1.0, t, { pose: 'lie', seed: 4, look: 0.1, eyeTo: 3, soft: true });
    oryx(ctx, 520, 1610, 1.15, t, { pose: 'stand', seed: 1.6, look: -0.05 });
    const kd = EO(t, w(9, 'mom') - 0.1, w(9, 'mom') + 0.4); if (kd > 0) { ctx.setLineDash([24, 20]); line(ctx, [[640, 1330], [H.lerp(640, 850, kd), H.lerp(1330, 1150, kd)]], 10, C.ink); ctx.setLineDash([]); }
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'REAL MOM', 800, 1010, pop(t, w(9, 'mom') - 0.12), { size: 80, bg: C.cream }); pill(ctx, 'TOO SCARED', 540, 330, pop(t, w(9, 'scared') - 0.12), { size: 84, bg: C.red, col: C.white, rot: 0.03 }); ctx.restore();
  };
  // she stops hunting: a herd walks right past her
  S.hunt = (ctx, t) => {
    cam(ctx, t, CUT.hunt, CUT.hungry, { z0: 1.05, z1: 1.12, cy: 1150, punch: [w(10, 'barely')] });
    savanna(ctx, t, { gy: 1180, treeX: 950, treeS: 0.9, sunX: 280, sunY: 760, s0: '#f7d7a2', s1: '#eaa66f' });
    for (let i = 0; i < 4; i++) oryx(ctx, ((t - CUT.hunt) * 110 + i * 300) % 1500 - 200, 1215 + (i % 2) * 12, 0.4, t, { adult: true, pose: 'walk', seed: 8 + i });
    lion(ctx, 200, 1580, 1.3, t, { pose: 'lie', seed: 5, look: 0.25, eyeTo: -3, soft: true });
    oryx(ctx, 760, 1640, 1.2, t, { pose: 'lie', seed: 2.7, look: -0.1 });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'BARELY HUNTED', 540, 330, pop(t, w(10, 'barely') - 0.12), { size: 88, bg: C.cream }); pill(ctx, 'ON GUARD', 540, 1440, pop(t, w(10, 'guard') - 0.1), { size: 70, bg: C.straw }); ctx.restore();
  };
  // both hungry: mid-point punch
  S.hungry = (ctx, t) => {
    const th = w(11, 'hungry') - 0.1; cam(ctx, t, CUT.hungry, CUT.weak, { z0: 1.04, z1: 1.1, cy: 1100, punch: [th], pk: 0.12, shake: 10, shakeT: th });
    grad(ctx, '#e9b985', '#c98856'); band(ctx, 1320, C.earth, C.earthD);
    lion(ctx, 150, 1480, 1.25, t, { pose: 'stand', seed: 6, thin: true, look: 0.4, soft: true });
    oryx(ctx, 930, 1500, 1.25, t, { pose: 'stand', seed: 3.1, weak: true, flip: true });
    const v = 0.85 - 0.75 * EI(t, w(11, 'both') - 0.1, th + 0.3);
    meter(ctx, 300, 640, 'LIONESS', v, pop(t, CUT.hungry, 0.25), C.olive); meter(ctx, 780, 640, 'CALF', v * 0.9, pop(t, CUT.hungry + 0.1, 0.25), C.olive);
    if (t > th) for (let i = 0; i < 3; i++) { const u = ((t - th) * 3 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.arc(150, 1280, 60 + u * 90, -0.9, 0.9); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore(); }
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'BOTH HUNGRY', 540, 330, pop(t, th, 0.3), { size: 100, bg: C.red, col: C.white, rot: -0.03 }); ctx.restore();
  };
  // one night, while she slept, a male lion took that calf (nothing shown: an empty dent and a shape walking off)
  S.took = (ctx, t) => {
    cam(ctx, t, CUT.took, CUT.another, { z0: 1.12, z1: 1.2, cy: 1250, cx: 560 });
    savanna(ctx, t, { gy: 1290, night: 1, treeX: 900, sunX: 300, sunY: 600 });
    const u = ph(t, CUT.took, CUT.another); lion(ctx, 820 + u * 260, 1292, 0.3, t, { pose: 'walk', mane: true, seed: 9, look: 0.2 });
    const wake = EO(t, w(12, 'calf') - 0.3, w(12, 'calf') + 0.1);
    lion(ctx, 160, 1480, 1.8, t, { pose: 'lie', sleep: wake < 0.5, look: 0.42 - 0.3 * wake, seed: 3, tail: 0.3, soft: true });
    const kd = 0.35 + 0.65 * EO(t, w(12, 'took') - 0.2, w(12, 'took') + 0.3); ctx.save(); ctx.globalAlpha = kd; ctx.setLineDash([22, 16]); ctx.beginPath(); ctx.ellipse(760, 1500, 170, 70, 0, 0, TAU); ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(255,245,220,0.8)'; ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    if (wake < 0.5) zzz(ctx, 780, 1080, t, 1 - wake * 2);
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'WHILE SHE SLEPT', 540, 330, pop(t, w(12, 'slept') - 0.12), { size: 80, bg: C.cream }); pill(ctx, 'GONE', 760, 1250, pop(t, w(12, 'took') - 0.05, 0.3), { size: 80, bg: C.skyN0, col: C.white }); ctx.restore();
  };
  // the next calf grew too weak; rangers moved it to a sanctuary
  S.weak = (ctx, t) => {
    cam(ctx, t, CUT.weak, CUT.rangers, { z0: 1.12, z1: 1.2, cy: 1250, cx: 560, punch: [w(14, 'weak')] });
    savanna(ctx, t, { gy: 1300, treeX: 140, sunX: 840, sunY: 900, s0: '#f2c48e', s1: '#d9895a' });
    oryx(ctx, 640, 1560, 1.6, t, { pose: 'lie', seed: 5.3, weak: true, look: 0.35 });
    lion(ctx, 70, 1520, 1.35, t, { pose: 'stand', seed: 2.2, look: 0.55 + Math.sin(t * 3) * 0.05, soft: true });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'TOO WEAK', 540, 330, pop(t, w(14, 'weak') - 0.12), { size: 96, bg: C.cream }); ctx.restore();
  };
  S.rangers = (ctx, t) => {
    const u = ph(t, w(14, 'moved') - 0.1, CUT.another);
    cam(ctx, t, CUT.rangers, CUT.another, { z0: 1.02, z1: 1.06, cy: 1150 });
    savanna(ctx, t, { gy: 1240, treeX: 900, treeS: 0.95, sunX: 300, sunY: 820 });
    // sanctuary gate on the right
    at(ctx, 780, 1240, 1, 0, () => { fillRR(ctx, -20, -420, 40, 420, 10, C.bark); fillRR(ctx, 180, -420, 40, 420, 10, C.bark); fillRR(ctx, -60, -480, 320, 100, 20, C.cream); text(ctx, 'SANCTUARY', 100, -430, 46, C.ink); });
    truck(ctx, H.lerp(380, 600, u), 1560, 0.95, t, { moving: u > 0 && u < 1, calf: true });
    if (u <= 0) ranger(ctx, 930, 1600, 0.55, t, { seed: 1, flip: true, armY: -470 });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'RANGERS', 540, 330, Math.max(0.6, pop(t, w(14, 'rangers') - 0.12)), { size: 92, bg: C.cream }); ctx.restore();
  };
  // then another: the mid-to-late peak
  S.another = (ctx, t) => {
    cam(ctx, t, CUT.another, CUT.another2, { z0: 1.05, z1: 1.14, cy: 1200, cx: 600, punch: [w(13, 'another')], pk: 0.1 });
    savanna(ctx, t, { gy: 1300, treeX: 920, treeS: 1.1, sunX: 300, sunY: 760, s0: '#f9e0b0', s1: '#f0b27a' });
    lion(ctx, 240, 1440, 1.9, t, { pose: 'lie', seed: 6.6, look: 0.4, soft: true });
    oryx(ctx, 700, 1510, 1.6, t, { pose: 'lie', seed: 6.1, coat: '#d9b48a', look: -0.12 });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'AGAIN!', 540, 340, pop(t, w(13, 'another') - 0.12, 0.3), { size: 130, bg: C.red, col: C.white, rot: -0.05 }); ctx.restore();
  };
  S.another2 = (ctx, t) => {
    cam(ctx, t, CUT.another2, CUT.six, { z0: 1.1, z1: 1.18, cy: 1200, cx: 540, punch: [w(15, 'another'), w(15, 'another', 1)], pk: 0.1 });
    savanna(ctx, t, { gy: 1260, noTree: true, sunX: 800, sunY: 820, s0: '#f4cf98', s1: '#e1925f' });
    lion(ctx, 230, 1460, 1.5, t, { pose: 'walk', seed: 7.2, look: 0.25, soft: true });
    oryx(ctx, 760, 1520, 1.25, t, { pose: 'walk', seed: 7.7, coat: '#c99e70' });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'AND ANOTHER!', 540, 340, pop(t, w(15, 'another') - 0.12, 0.3), { size: 110, bg: C.straw, rot: 0.04 }); pill(ctx, 'AND ANOTHER!', 540, 500, pop(t, w(15, 'another', 1) - 0.12, 0.3), { size: 90, bg: C.cream, rot: -0.04 }); ctx.restore();
  };
  const COATS = ['#cfa679', '#d9b48a', '#c99e70', '#d3ad83', '#c6a074', '#dbb98f'];
  S.six = (ctx, t) => {
    cam(ctx, t, CUT.six, CUT.why, { z0: 1.0, z1: 1.06, cy: 960, punch: [w(16, 'six'), w(16, 'year')] });
    grad(ctx, C.sky0, C.strawL); band(ctx, 1380, C.earthL, C.earth);
    const n = Math.max(1, Math.min(6, 1 + Math.floor((t - (w(16, 'six') - 0.2)) / 0.09)));
    for (let i = 0; i < 6; i++) { const k = i < n ? pop(t, w(16, 'six') - 0.25 + i * 0.09, 0.25) : 0, x = 220 + (i % 3) * 320, y = 880 + Math.floor(i / 3) * 420;
      if (k > 0) oryx(ctx, x - 40, y + 140, 0.85 * k, t, { pose: 'stand', seed: i * 1.3, coat: COATS[i] }); else { ctx.save(); ctx.globalAlpha = 0.25; oryx(ctx, x - 40, y + 140, 0.85, t * 0, { pose: 'stand', seed: i * 1.3, coat: C.calfD }); ctx.restore(); } }
    ctx.save(); ctx.setTransform(BASE); chip(ctx, t < w(16, 'six') - 0.2 ? '?' : n, 540, 420, 0.8 + 0.2 * pop(t, w(16, 'six') - 0.2, 0.3), { r: 140, fs: 1.2, bg: C.straw, rot: Math.sin(t * 4) * 0.04 });
    pill(ctx, '~1 YEAR', 540, 1520, pop(t, w(16, 'year') - 0.12), { size: 84, bg: C.cream }); ctx.restore();
  };
  S.why = (ctx, t) => {
    cam(ctx, t, CUT.why, CUT.cubs, { z0: 1.05, z1: 1.14, cy: 1000, punch: [w(17, 'why')] });
    grad(ctx, '#f2c88e', '#d98d58');
    lion(ctx, -240, 1700, 2.9, t, { pose: 'lie', seed: 8, soft: true, look: 0.05 + Math.sin(t * 1.2) * 0.06, eyeTo: Math.sin(t * 1.5) * 5 });
    for (let i = 0; i < 5; i++) { const k = pop(t, w(17, 'nobody') - 0.1 + i * 0.12, 0.3), a = -2.6 + i * 0.5; if (k > 0) text(ctx, '?', 600 + Math.cos(a) * 420, 760 + Math.sin(a) * 300 + Math.sin(t * 3 + i) * 12, 130 * k, i % 2 ? C.cream : C.ink); }
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'NOBODY KNOWS', 540, 330, pop(t, w(17, 'nobody') - 0.12), { size: 90, bg: C.cream }); ctx.restore();
  };
  S.cubs = (ctx, t) => {
    cam(ctx, t, CUT.cubs, CUT.end, { z0: 1.1, z1: 1.18, cy: 1200, cx: 560 });
    savanna(ctx, t, { gy: 1260, noTree: true, sunX: 540, sunY: 1000, s0: '#e9b487', s1: '#c9785a' });
    lion(ctx, 160, 1520, 1.6, t, { pose: 'lie', seed: 9, look: 0.3, soft: true, tail: 0.2 });
    // thought bubble with the cubs she never had (pale, dashed)
    const kb = EO(t, w(18, 'cubs') - 0.5, w(18, 'cubs') - 0.1); if (kb > 0) { ctx.save(); ctx.globalAlpha = kb;
      [[620, 1160, 22], [680, 1080, 34]].forEach(([x, y, r]) => circle(ctx, x, y, r, C.cream)); ell(ctx, 740, 840, 300, 190, 0, C.cream);
      ctx.globalAlpha = kb * 0.6; for (let i = 0; i < 2; i++) at(ctx, 640 + i * 200, 930, 0.5, 0, () => lion(ctx, 0, 0, 1, t, { pose: 'stand', seed: 10 + i, look: 0.1 })); ctx.restore(); }
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'NO CUBS?', 540, 330, pop(t, w(18, 'cubs') - 0.12), { size: 92, bg: C.cream }); ctx.restore();
  };
  S.end = (ctx, t) => {
    cam(ctx, t, CUT.end, CUT.loop, { z0: 1.12, z1: 1.18, cy: 1200, cx: 620, punch: [w(19, 'lonely'), w(19, 'mom')] });
    hookSet(ctx, t, { look: 0.38 + 0.08 * Math.sin(t * 1.4) });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'LONELY?', 300, 340, pop(t, w(19, 'lonely') - 0.1), { size: 96, bg: C.teal, col: C.white, rot: -0.05 }); pill(ctx, 'OR A MOM?', 770, 340, pop(t, w(19, 'mom') - 0.1), { size: 96, bg: C.red, col: C.white, rot: 0.05 }); ctx.restore();
  };
  // loop: the last half-second is the opening shot, so a replay runs straight on
  S.loop = (ctx, t) => { cam(ctx, t, CUT.loop, DURATION, { z0: 1.12, z1: 1.12, cy: 1200, cx: 620 }); hookSet(ctx, t, { look: 0.38 + 0.08 * Math.sin(t * 1.4) }); };

  // ---------- captions (hand-set groups per phrase) ----------
  const GROUPS = [[4, 3, 3], [2, 2, 3, 5], [3, 3], [2], [4, 4], [4], [3, 3], [4], [3], [5, 3, 5], [3, 2, 4], [4, 2], [2, 3, 3, 3], [4], [5, 3, 3], [2, 2], [3, 4], [3], [3, 5], [4, 4, 5]];
  const CAPS = (() => { const out = []; P.forEach((p, i) => { const tx = p.t.split(/\s+/), g = GROUPS[i] || [tx.length]; let j = 0;
    g.forEach((n) => { const ws = tx.slice(j, j + n).map((s, q) => [s.replace(/[.,:!?]/g, ''), p.w[j + q][1]]); const nx = j + n < p.w.length ? p.w[j + n][1] : p.e + 0.25; out.push({ s: ws[0][1], e: nx, grp: ws }); j += n; }); }); return out; })();
  const CUTS = Object.values(CUT);
  function captions(ctx, t) {
    if (t < 1.72) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c || !c.grp.length) return; const last = c.grp[c.grp.length - 1][1];
    if (CUTS.some((x) => x > last + 0.05 && t >= x)) return; if (CUTS.some((x) => x > c.s && x < c.e && x - t < 0.16 && x > t && x > last)) return;
    const size = 92; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 110) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, 1620); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? '#ffd76a' : C.white; ctx.globalAlpha = on ? 1 : 0.6; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }
  // ---------- transitions: dust wipes, whips and hard cuts ----------
  const ORDER = [['hook', 0], ['kenya', CUT.kenya, 'cut'], ['find', CUT.find, 'whip'], ['alone', CUT.alone, 'cut'], ['deal', CUT.deal, 'dust', 540, 1100], ['didnt', CUT.didnt, 'cut'],
    ['walk', CUT.walk, 'whip'], ['slept', CUT.slept, 'dust', 600, 1200], ['chased', CUT.chased, 'cut'], ['photo', CUT.photo, 'whip'], ['name', CUT.name, 'cut'], ['blessed', CUT.blessed, 'dust', 540, 1000],
    ['scared', CUT.scared, 'whip'], ['hunt', CUT.hunt, 'cut'], ['hungry', CUT.hungry, 'cut'], ['took', CUT.took, 'dust', 760, 1500], ['another', CUT.another, 'dust', 600, 1200], ['weak', CUT.weak, 'cut'], ['rangers', CUT.rangers, 'whip'],
    ['another2', CUT.another2, 'cut'], ['six', CUT.six, 'whip'], ['why', CUT.why, 'cut'], ['cubs', CUT.cubs, 'dust', 540, 1100], ['end', CUT.end, 'whip'], ['loop', CUT.loop, 'cut']];
  const HALF = { dust: 0.18, whip: 0.13, cut: 0 }; let GRN = null, BASE = null;
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + HALF[ORDER[i + 1][2]]) i++;
    const cur = ORDER[i], nx = ORDER[i + 1], draw = (n) => { ctx.save(); BASE = ctx.getTransform(); S[n](ctx, t); ctx.restore(); };
    if (nx && nx[2] !== 'cut' && t >= nx[1] - HALF[nx[2]]) { const h = HALF[nx[2]], u = EI(t, nx[1] - h, nx[1] + h);
      if (nx[2] === 'whip') { [[cur[0], -u * W], [nx[0], (1 - u) * W]].forEach(([n, x]) => { ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W, HH); ctx.clip(); ctx.translate(x, 0); draw(n); ctx.restore(); }); }
      else { const x = nx[3] || 540, y = nx[4] || 900, r = u * 1500; draw(cur[0]); if (r > 1) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); draw(nx[0]); ctx.restore();
        for (let j = 0; j < 20; j++) { const a = (j / 20) * TAU + u * 2; circle(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, 46 + 20 * Math.sin(j * 2.3), j % 2 ? 'rgba(220,160,110,0.85)' : 'rgba(240,200,150,0.85)'); } } }
    } else draw(cur[0]);
    captions(ctx, t); H.vignette(ctx, Wd, Hd, 0.16, '58,42,34');
    if (!GRN || GRN.width !== Wd) { GRN = H.layer(Wd, Hd); const gc = GRN.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 7, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.abs(n) * (n > 0 ? 3 : 1.2); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GRN, 0, 0);
  }
  // ---------- sound: every action its real sound (synthesized, modelled on the source) ----------
  function scoreSound(k) {
    const pp = (t, f = 620, g = 0.45, minor = true) => k.play('pop', Math.max(0, t), { f, gain: g, minor });
    // big padded paws on dry earth: soft low thumps plus a grit scuff
    const paws = (t, n = 6, g = 0.5, gap = 0.3) => { for (let i = 0; i < n; i++) { k.noise(t + i * gap, { dur: 0.07, color: 'pink', filter: 'lowpass', f: 380, gain: 0.3 * g, a: 0.004, minor: true }); k.noise(t + i * gap + 0.02, { dur: 0.05, color: 'white', filter: 'bandpass', f: 2600, q: 1.5, gain: 0.06 * g, minor: true }); } };
    // small hooves: quick dry clicks
    const hooves = (t, n = 8, g = 0.5, gap = 0.12) => { for (let i = 0; i < n; i++) k.noise(t + i * gap, { dur: 0.03, color: 'white', filter: 'bandpass', f: 1800 + (i % 2) * 500, q: 3, gain: 0.16 * g, a: 0.002, minor: true }); };
    // a lion roar: a low growl that swells (filtered noise + a low saw tone sliding down)
    const roar = (t, g = 1) => { k.noise(t, { dur: 1.1, color: 'brown', filter: 'lowpass', f: 520, gain: 0.55 * g, a: 0.08 }); k.tone(t, { f: [[0, 140], [0.4, 120], [1.0, 80]], type: 'sawtooth', dur: 1.1, gain: 0.14 * g, a: 0.06, filter: 'lowpass', f2: 700 }); };
    // grass rustle
    const rustle = (t, dur = 0.8, g = 0.4) => k.noise(t, { dur, color: 'pink', filter: 'bandpass', f: 3200, q: 0.8, gain: 0.12 * g, a: 0.1, minor: true });
    // stomach growl: a low wobbling tone
    const growl = (t, g = 1) => k.tone(t, { f: [[0, 95], [0.15, 70], [0.3, 110], [0.5, 65], [0.7, 90]], type: 'triangle', dur: 0.8, gain: 0.35 * g, a: 0.05, filter: 'lowpass', f2: 400 });
    ORDER.slice(1).forEach(([, c, m]) => { if (m === 'whip') k.play('whoosh', c - 0.2, { dur: 0.42, gain: 0.4, top: 1700 }); else if (m === 'dust') k.play('whoosh', c - 0.22, { dur: 0.5, gain: 0.35, top: 900 }); else k.play('swish', c - 0.05, { dur: 0.14, gain: 0.22, minor: true }); });
    rustle(0.05, 1.2); k.play('pop', w(0, 'adopt') - 0.05, { f: 520, gain: 0.4 }); k.play('ding', w(0, 'eat') - 0.02, { f: 'E5', gain: 0.18 });
    k.play('stamp', w(1, 'kenya') - 0.05, { gain: 0.35 }); k.play('ding', w(1, '2001'), { f: 'G5', gain: 0.18 });
    paws(CUT.find + 0.05, 4, 0.6); rustle(CUT.find, 1.0, 0.6); hooves(w(1, 'oryx') - 0.1, 4, 0.5, 0.18); k.play('sparkle', w(1, 'alone') - 0.05, { gain: 0.15, minor: true });
    hooves(CUT.deal, 14, 0.8, 0.1); paws(CUT.deal + 0.05, 7, 0.9, 0.18); k.play('impact', w(2, 'eat') - 0.05, { gain: 0.35 }); k.play('stamp', w(2, 'deal') - 0.05, { gain: 0.3 });
    k.play('riser', CUT.didnt - 0.45, { dur: 0.45, gain: 0.18 }); k.noise(w(3, 'didnt') - 0.12, { dur: 0.06, color: 'pink', filter: 'lowpass', f: 600, gain: 0.4 }); k.play('error', w(3, 'didnt') + 0.08, { gain: 0.3 });
    paws(CUT.walk + 0.05, 4, 0.6, 0.25); hooves(CUT.walk + 0.1, 6, 0.5, 0.16);
    for (let i = 0; i < 4; i++) k.noise(CUT.slept + 0.2 + i * 0.3, { dur: 0.05, color: 'white', filter: 'highpass', f: 5000, gain: 0.05, minor: true }); // crickets
    k.noise(w(4, 'slept') + 0.1, { dur: 0.9, color: 'pink', filter: 'lowpass', f: 300, gain: 0.18, a: 0.3 }); // slow breath
    roar(w(5, 'chased') - 0.12, 1); paws(w(5, 'lions'), 3, 0.7, 0.25);
    k.play('shutter', w(6, 'photo') - 0.05, { gain: 0.45 }); k.play('paper', CUT.photo + 0.05, { dur: 0.3, gain: 0.35 }); k.play('stamp', w(6, 'front') - 0.05, { gain: 0.35 });
    k.play('ding', w(7, 'kamunyak'), { f: 'C6', gain: 0.22 }); k.play('sparkle', w(8, 'blessed') - 0.1, { gain: 0.25 }); k.play('bell', w(8, 'one'), { gain: 0.12, minor: true });
    rustle(w(9, 'mom') - 0.1, 0.6, 0.6); hooves(w(9, 'scared') - 0.05, 6, 0.6, 0.06); k.play('error', w(9, 'scared') + 0.05, { gain: 0.22 });
    hooves(CUT.hunt + 0.1, 16, 0.35, 0.14); k.play('stamp', w(10, 'barely') - 0.05, { gain: 0.3 }); pp(w(10, 'guard') - 0.08, 520, 0.4);
    k.play('riser', CUT.hungry - 0.2, { dur: 0.4, gain: 0.15 }); growl(w(11, 'hungry') - 0.12, 1.2); k.play('impact', w(11, 'hungry') - 0.08, { gain: 0.45 }); k.play('buzz', w(11, 'hungry') + 0.2, { gain: 0.18 });
    for (let i = 0; i < 6; i++) k.noise(CUT.took + 0.2 + i * 0.35, { dur: 0.05, color: 'white', filter: 'highpass', f: 5000, gain: 0.05, minor: true }); paws(w(12, 'lion') - 0.1, 4, 0.35, 0.3); k.tone(w(12, 'took') - 0.05, { f: 110, type: 'sine', dur: 1.2, gain: 0.18, a: 0.1 });
    k.noise(w(14, 'weak') - 0.05, { dur: 0.6, color: 'pink', filter: 'lowpass', f: 500, gain: 0.15, a: 0.1 });
    k.noise(w(14, 'moved') - 0.1, { dur: 2.2, color: 'brown', filter: 'lowpass', f: 220, gain: 0.35, a: 0.25 }); k.tone(w(14, 'moved') - 0.1, { f: [[0, 55], [2.2, 70]], type: 'sawtooth', dur: 2.2, gain: 0.06, a: 0.25, filter: 'lowpass', f2: 300 }); // truck engine
    k.play('click', w(14, 'rangers') - 0.05, { gain: 0.35 }); k.play('success', w(14, 'sanctuary') + 0.1, { gain: 0.18 });
    k.play('impact', w(13, 'another') - 0.08, { gain: 0.5 }); k.play('jump', w(13, 'another') + 0.05, { gain: 0.2 }); k.play('impact', w(15, 'another') - 0.08, { gain: 0.4 }); k.play('impact', w(15, 'another', 1) - 0.08, { gain: 0.4 }); hooves(CUT.another2 + 0.05, 5, 0.5, 0.15);
    for (let i = 0; i < 6; i++) pp(w(16, 'six') - 0.25 + i * 0.09, 420 + i * 60, 0.35); k.play('ding', w(16, 'year'), { f: 'A5', gain: 0.2 });
    for (let i = 0; i < 5; i++) pp(w(17, 'nobody') - 0.1 + i * 0.12, 700 - i * 40, 0.3);
    k.play('sparkle', w(18, 'cubs') - 0.4, { gain: 0.15, minor: true });
    rustle(CUT.end, 0.8); k.play('pop', w(19, 'lonely') - 0.05, { f: 520, gain: 0.45 }); k.play('pop', w(19, 'mom') - 0.05, { f: 760, gain: 0.5 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.CUTS_ = CUT;
})();
