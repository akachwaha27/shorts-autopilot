// ===== Kawaii Anime (serious muted highland-dusk palette: adobe ochre, terracotta, slate concrete, dusk violet, earth browns; no neon), vertical: "How do you vanish from a cell with cameras on you 24/7?" =====
(function () {
  // ---------- Kawaii anime: flat 2D chibi illustration, soft plum outlines, one cel-shadow tone, glossy anime eyes ----------
  // make sure the kana subset of Zen Maru Gothic is fetched before the first frame (H.loadFonts reads FONT_SAMPLE)
  window.FONT_SAMPLE = (window.FONT_SAMPLE || "") + "";
  const TAU = Math.PI * 2;
  const C = {
    plum: '#2e3350', dark: '#1f2238',
    pink: '#ffbfd2', pinkS: '#f597b7', pinkD: '#ff6f9c',
    mint: '#bff0dc', mintS: '#86d6b9', mintD: '#3fb98e',
    butter: '#fff0a6', butterS: '#f5d06a', butterD: '#ffd84d',
    lav: '#ded2ff', lavS: '#b7a2f2', lavD: '#8f74e6',
    sky: '#c6e7ff', skyS: '#8cc6f2', skyD: '#5aa9ea',
    cream: '#fffaf4', creamS: '#e4d8f6',
    peach: '#ffe2cf', peachS: '#f2b996', brown: '#dca07a', brownS: '#b97b5a',
    red: '#ff6b8a', white: '#ffffff',
  };
  const TH = {
    hall: { base: '#e3e9f5', dot: '#d3dcef', acc: '#fbe7c6', kind: 'dots' },
    lab: { base: '#efe9ff', dot: '#e2d8ff', acc: '#ffe1b8', kind: 'stars' },
    sage: { base: '#e4f2e6', dot: '#d0e8d4', acc: '#fff0b8', kind: 'clouds' },
    peach: { base: '#fff0e2', dot: '#ffe0c7', acc: '#c9dcff', kind: 'stars' },
  };
  const FONT = '"Fredoka"', KANA = '"Zen Maru Gothic"';
  const q15 = (t) => Math.floor(t * 15 + 1e-6) / 15; // anime "on twos" at 30 fps

  // ---------- paths ----------
  const scaleOf = (ctx) => { const m = ctx.getTransform(); return Math.hypot(m.a, m.b) || 1; };
  const rrP = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
  const ellP = (x, y, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, rot, 0, TAU); return p; };
  function roundPoly(pts, rad) {
    const p = new Path2D(), n = pts.length, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const s = mid(pts[n - 1], pts[0]); p.moveTo(s[0], s[1]);
    for (let i = 0; i < n; i++) { const c = pts[i], m = mid(c, pts[(i + 1) % n]); p.arcTo(c[0], c[1], m[0], m[1], rad); }
    p.closePath(); return p;
  }
  const starPts = (cx, cy, R, r, n = 5, rot = -Math.PI / 2) => {
    const out = [];
    for (let i = 0; i < n * 2; i++) { const a = rot + i * Math.PI / n, rr = i % 2 ? r : R; out.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
    return out;
  };
  const starP = (cx, cy, R, rot = -Math.PI / 2, ratio = 0.5, n = 5) => roundPoly(starPts(cx, cy, R, R * ratio, n, rot), R * 0.12);
  function heartP(cx, cy, s, rot = 0) {
    const p = new Path2D(), m = new DOMMatrix().translate(cx, cy).rotate(rot * 180 / Math.PI).scale(s, s), q = new Path2D();
    q.moveTo(0, 0.9);
    q.bezierCurveTo(-0.15, 0.75, -1, 0.3, -1, -0.25);
    q.bezierCurveTo(-1, -0.78, -0.35, -0.98, 0, -0.5);
    q.bezierCurveTo(0.35, -0.98, 1, -0.78, 1, -0.25);
    q.bezierCurveTo(1, 0.3, 0.15, 0.75, 0, 0.9);
    q.closePath(); p.addPath(q, m); return p;
  }
  function spark4P(cx, cy, R, rot = 0) {
    const p = new Path2D(), k = R * 0.16, pts = [[0, -R], [R, 0], [0, R], [-R, 0]], cs = [[k, -k], [k, k], [-k, k], [-k, -k]];
    const tr = ([x, y]) => [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)];
    const s0 = tr(pts[0]); p.moveTo(s0[0], s0[1]);
    for (let i = 0; i < 4; i++) { const c = tr(cs[i]), e = tr(pts[(i + 1) % 4]); p.quadraticCurveTo(c[0], c[1], e[0], e[1]); }
    p.closePath(); return p;
  }
  function cloudP(cx, cy, s) {
    const p = new Path2D();
    [[-70, 10, 42], [-30, -18, 52], [22, -26, 58], [70, 4, 44], [30, 22, 46], [-22, 24, 44]].forEach(([x, y, r]) => { p.moveTo(cx + (x + r) * s, cy + y * s); p.arc(cx + x * s, cy + y * s, r * s, 0, TAU); });
    return p;
  }

  // ---------- inking ----------
  function ol(ctx, p, w = 4.5, col = C.plum) { ctx.save(); ctx.lineWidth = (w * 1.3) / scaleOf(ctx); ctx.strokeStyle = col; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(p); ctx.restore(); }
  // flat fill + ONE cel-shadow tone (light from top-left: the base is shifted up-left inside the shape, shade remains bottom-right)
  function cel(ctx, p, base, shade, dx = -8, dy = -8, w = 4.5) {
    ctx.save(); ctx.fillStyle = shade; ctx.fill(p); ctx.clip(p); ctx.translate(dx, dy); ctx.fillStyle = base; ctx.fill(p); ctx.restore();
    if (w) ol(ctx, p, w);
  }
  // union outline: outline every sub-shape, then fill them all (interior seams vanish)
  function union(ctx, paths, fill, w = 4.5) {
    ctx.save(); ctx.lineWidth = (2 * w) / scaleOf(ctx); ctx.strokeStyle = C.plum; ctx.lineJoin = 'round';
    paths.forEach((p) => ctx.stroke(p)); ctx.fillStyle = fill; paths.forEach((p) => ctx.fill(p)); ctx.restore();
  }
  function shine(ctx, x, y, rx, ry, rot = -0.6, a = 0.95) { ctx.save(); ctx.fillStyle = `rgba(255,255,255,${a})`; ctx.fill(ellP(x, y, rx, ry, rot)); ctx.restore(); }

  // ---------- motion grammar ----------
  // bouncy pop: 0 -> overshoot -> settle, with squash & stretch
  function pop(t, t0, k = 1) {
    const u = t - t0;
    if (u <= 0) return { s: 0, sx: 0, sy: 0, u };
    const s = 1 - Math.exp(-9 * u) * Math.cos(18 * u), q = Math.exp(-8 * u) * Math.sin(18 * u) * 0.28 * k;
    return { s, sx: s * (1 + q), sy: s * (1 - q), u };
  }
  const popOut = (t, t1, d = 0.2) => 1 - H.clamp((t - t1) / d);
  function squash(t, tl, amp = 0.22) { const u = t - tl; if (u < 0) return [1, 1]; const q = Math.exp(-7 * u) * Math.cos(16 * u) * amp; return [1 + q, 1 - q]; }
  const bob = (t, ph = 0, a = 8) => Math.sin(t * TAU * 0.85 + ph) * a;

  // ---------- lettering: bold rounded type, colored outline, soft drop shadow ----------
  function kText(ctx, str, x, y, size, o = {}) {
    ctx.save();
    ctx.font = `${o.weight || 700} ${size}px ${o.font || FONT}`; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'alphabetic';
    ctx.lineJoin = 'round'; ctx.miterLimit = 2;
    const lw = size * (o.lw || 0.24);
    if (o.outer) { ctx.strokeStyle = o.outer; ctx.lineWidth = lw + size * (o.ow || 0.13); ctx.strokeText(str, x, y); }
    if (o.shadow !== false) { ctx.shadowColor = o.shadow || 'rgba(46,51,80,0.32)'; ctx.shadowBlur = size * 0.12; ctx.shadowOffsetY = size * 0.07; }
    ctx.strokeStyle = o.line || C.pinkD; ctx.lineWidth = lw; ctx.strokeText(str, x, y);
    ctx.shadowColor = 'transparent'; ctx.fillStyle = o.fill || C.white; ctx.fillText(str, x, y);
    ctx.restore();
  }
  // per-letter bounce-in (each glyph pops on its own, anchored at the baseline)
  function kWord(ctx, str, cx, y, size, t, t0, stg, o = {}) {
    ctx.save(); ctx.font = `${o.weight || 700} ${size}px ${o.font || FONT}`;
    const ws = [...str].map((c) => ctx.measureText(c).width), tot = ws.reduce((a, b) => a + b, 0) + (o.track || 0) * (str.length - 1);
    ctx.restore();
    let x = o.align === 'left' ? cx : cx - tot / 2;
    const fills = o.fills;
    [...str].forEach((c, i) => {
      const w = ws[i]; const p = pop(t, t0 + i * stg, 1.3);
      if (c !== ' ' && p.s > 0) {
        const hop = p.u < 0.25 ? -Math.sin((p.u / 0.25) * Math.PI) * size * 0.18 : 0;
        ctx.save(); ctx.translate(x + w / 2, y + hop); ctx.rotate((o.wob || 0) * Math.sin(t * 6 + i * 1.3)); ctx.scale(Math.min(p.sx, p.s, 1), p.sy);
        kText(ctx, c, 0, 0, size, { ...o, fill: fills ? fills[i % fills.length] : o.fill });
        ctx.restore();
      }
      x += w + (o.track || 0);
    });
    return tot;
  }
  function kana(ctx, str, x, y, size, rot, s, fill) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    kText(ctx, str, 0, 0, size, { font: FONT, weight: 700, fill, line: C.white, outer: C.plum, lw: 0.22 });
    ctx.restore();
  }

  // ---------- anime face parts ----------
  function eye(ctx, x, y, rx, ry, iris, kind = 'normal', side = 1, look = [0, 0]) {
    ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = C.dark;
    if (kind === 'happy' || kind === 'blink') {
      ctx.beginPath();
      if (kind === 'happy') { ctx.moveTo(-rx * 0.95, ry * 0.18); ctx.quadraticCurveTo(0, -ry * 0.85, rx * 0.95, ry * 0.18); }
      else { ctx.moveTo(-rx * 0.95, -ry * 0.05); ctx.quadraticCurveTo(0, ry * 0.45, rx * 0.95, -ry * 0.05); }
      ctx.lineWidth = rx * 0.32; ctx.stroke();
    } else if (kind === 'squeeze') {
      ctx.beginPath(); ctx.moveTo(-rx * 0.65 * side, -ry * 0.5); ctx.lineTo(rx * 0.6 * side, 0); ctx.lineTo(-rx * 0.65 * side, ry * 0.5);
      ctx.lineWidth = rx * 0.3; ctx.stroke();
    } else if (kind === 'swirl') {
      ctx.beginPath();
      for (let a = 0; a <= Math.PI * 5.2; a += 0.15) { const r = rx * 0.95 * a / (Math.PI * 5.2), px = Math.cos(a * side) * r, py = Math.sin(a * side) * r * ry / rx; a === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py); }
      ctx.lineWidth = rx * 0.17; ctx.stroke();
    } else if (kind === 'star') {
      const p = starP(0, 0, rx * 1.2, -Math.PI / 2, 0.5);
      ctx.fillStyle = C.butterD; ctx.fill(p); ctx.lineWidth = rx * 0.15; ctx.stroke(p);
      shine(ctx, -rx * 0.22, -rx * 0.28, rx * 0.2, rx * 0.14, -0.5, 1);
    } else if (kind === 'shock') {
      ctx.fillStyle = C.white; ctx.fill(ellP(0, 0, rx * 0.78, ry * 0.82)); ctx.lineWidth = rx * 0.14; ctx.stroke(ellP(0, 0, rx * 0.78, ry * 0.82));
      ctx.fillStyle = C.dark; ctx.fill(ellP(look[0] * rx * 0.2, look[1] * ry * 0.2, rx * 0.17, ry * 0.17));
    } else {
      // glossy anime eye: dark lid shape, gradient iris, big pupil, two white highlight dots, top lash
      const lx = look[0] * rx * 0.16, ly = look[1] * ry * 0.12;
      ctx.fillStyle = C.dark; ctx.fill(ellP(0, 0, rx, ry));
      const g = ctx.createLinearGradient(0, -ry, 0, ry);
      g.addColorStop(0, C.dark); g.addColorStop(0.42, H.rgba(H.mix(iris, C.dark, 0.35))); g.addColorStop(1, H.rgba(H.mix(iris, '#ffffff', 0.45)));
      ctx.fillStyle = g; ctx.fill(ellP(lx, ly + ry * 0.06, rx * 0.8, ry * 0.82));
      ctx.fillStyle = '#28142c'; ctx.fill(ellP(lx, ly + ry * 0.02, rx * 0.42, ry * 0.44));
      ctx.fillStyle = H.rgba(H.mix(iris, '#ffffff', 0.65), 0.9); ctx.fill(ellP(lx, ly + ry * 0.6, rx * 0.46, ry * 0.16));
      ctx.fillStyle = C.white;
      ctx.fill(ellP(lx - rx * 0.3, ly - ry * 0.36, rx * 0.34, ry * 0.28));
      ctx.fill(ellP(lx + rx * 0.34, ly + ry * 0.3, rx * 0.14, ry * 0.12));
      ctx.beginPath(); ctx.ellipse(0, 0, rx * 1.06, ry * 1.04, 0, Math.PI * 1.13, Math.PI * 1.87); ctx.lineWidth = rx * 0.22; ctx.stroke();
    }
    ctx.restore();
  }
  function mouth(ctx, x, y, w, kind = 'smile') {
    ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = C.dark; ctx.lineWidth = w * 0.26;
    const inner = '#b8456f';
    if (kind === 'w') { ctx.beginPath(); ctx.moveTo(-w, -w * 0.15); ctx.quadraticCurveTo(-w * 0.5, w * 0.75, 0, 0); ctx.quadraticCurveTo(w * 0.5, w * 0.75, w, -w * 0.15); ctx.stroke(); }
    else if (kind === 'flat') { ctx.beginPath(); ctx.moveTo(-w * 0.5, 0); ctx.lineTo(w * 0.5, 0); ctx.stroke(); }
    else if (kind === 'wobble') { ctx.beginPath(); ctx.moveTo(-w, 0); for (let i = 1; i <= 4; i++) ctx.quadraticCurveTo(-w + (i - 0.5) * w / 2, (i % 2 ? -1 : 1) * w * 0.4, -w + i * w / 2, 0); ctx.stroke(); }
    else if (kind === 'o' || kind === 'O') {
      const k = kind === 'O' ? 0.8 : 0.5, p = ellP(0, 0, w * k, w * k * 1.15);
      ctx.fillStyle = inner; ctx.fill(p); ctx.save(); ctx.clip(p); ctx.fillStyle = '#ff8fab'; ctx.fill(ellP(0, w * k * 0.9, w * k * 0.7, w * k * 0.5)); ctx.restore(); ctx.lineWidth = w * 0.22; ctx.stroke(p);
    } else { // open smile with tongue
      const p = new Path2D(); p.moveTo(-w, -w * 0.2); p.quadraticCurveTo(0, w * 1.7, w, -w * 0.2); p.closePath();
      ctx.fillStyle = inner; ctx.fill(p); ctx.save(); ctx.clip(p); ctx.fillStyle = '#ff8fab'; ctx.fill(ellP(0, w * 0.85, w * 0.6, w * 0.42)); ctx.restore(); ctx.lineWidth = w * 0.22; ctx.stroke(p);
    }
    ctx.restore();
  }
  function blush(ctx, x, y, rx, ry) {
    ctx.save(); ctx.fillStyle = 'rgba(255,135,170,0.55)'; ctx.fill(ellP(x, y, rx, ry));
    ctx.strokeStyle = 'rgba(255,95,145,0.85)'; ctx.lineWidth = rx * 0.13; ctx.lineCap = 'round'; ctx.beginPath();
    for (let i = -1; i <= 1; i++) { ctx.moveTo(x + i * rx * 0.45 - rx * 0.1, y + ry * 0.35); ctx.lineTo(x + i * rx * 0.45 + rx * 0.1, y - ry * 0.35); }
    ctx.stroke(); ctx.restore();
  }

  // ---------- props / emotes ----------
  function tag(ctx, x, y, label, fill, flip = 1, size = 28) {
    ctx.save(); ctx.translate(x, y); ctx.scale(flip, 1);
    ctx.font = `700 ${size}px ${FONT}`; const w = Math.max(ctx.measureText(label).width + size * 1.1, size * 1.6), h = size * 1.5;
    cel(ctx, rrP(-w / 2, -h / 2, w, h, h / 2), fill, H.rgba(H.mix(fill, C.plum, 0.15)), -3, -3, 3.5);
    ctx.fillStyle = C.plum; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, 0, 2);
    ctx.restore();
  }
  function bubble(ctx, x, y, w, h, tail, s = [1, 1], fill = C.white) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s[0], s[1]);
    const p = rrP(-w / 2, -h / 2, w, h, h * 0.46), tx = tail[0] - x, ty = tail[1] - y;
    const bx = H.clamp(tx * 0.45, -w / 2 + 34, w / 2 - 34), tp = new Path2D();
    tp.moveTo(bx - 24, h / 2 - 8); tp.quadraticCurveTo(bx - 6, (h / 2 + ty) / 2 + 4, tx, ty); tp.quadraticCurveTo(bx + 4, (h / 2 + ty) / 2 - 6, bx + 22, h / 2 - 8); tp.closePath();
    union(ctx, [p, tp], fill);
    ctx.restore();
  }
  function thought(ctx, x, y, s, tail, dots, tq) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    union(ctx, [cloudP(0, 0, 1.05)], C.white);
    const [tx, ty] = [(tail[0] - x) / s, (tail[1] - y) / s];
    union(ctx, [ellP(tx * 0.55, ty * 0.55 + 20, 16, 14)], C.white); union(ctx, [ellP(tx * 0.85, ty * 0.85, 10, 9)], C.white);
    for (let i = 0; i < dots; i++) { ctx.fillStyle = C.plum; ctx.fill(ellP(-34 + i * 34, 4 + Math.sin(tq * 8 + i) * 3, 9, 9)); }
    ctx.restore();
  }
  function sweat(ctx, x, y, s, rot = 0.25) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const p = new Path2D(); p.moveTo(0, -30); p.bezierCurveTo(8, -12, 20, 2, 20, 14); p.arc(0, 14, 20, 0, Math.PI); p.bezierCurveTo(-20, 2, -8, -12, 0, -30); p.closePath();
    cel(ctx, p, C.sky, C.skyS, -4, -4, 4); shine(ctx, -6, 12, 4, 7, 0.3);
    ctx.restore();
  }
  function vein(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = C.red; ctx.lineCap = 'round'; ctx.lineWidth = 7;
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2 + Math.PI / 4); ctx.beginPath(); ctx.moveTo(-14, -6); ctx.quadraticCurveTo(-6, -6, -6, -14); ctx.translate(0, 0); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  }
  function sparkle(ctx, x, y, R, fill = C.white, rot = 0, w = 3.5) { const p = spark4P(x, y, R, rot); ctx.fillStyle = fill; ctx.fill(p); if (w) ol(ctx, p, w); }
  function heart(ctx, x, y, s, fill = C.pinkD, rot = 0) { cel(ctx, heartP(x, y, s, rot), fill, H.rgba(H.mix(fill, C.plum, 0.25)), -s * 0.12, -s * 0.12, 3.5); shine(ctx, x - s * 0.45, y - s * 0.35, s * 0.18, s * 0.12, -0.6); }
  function impactLines(ctx, x, y, r0, t, t0, n = 8, col = C.plum) {
    const u = (t - t0) / 0.3; if (u < 0 || u > 1) return;
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 6; ctx.globalAlpha = 1 - u * 0.6; ctx.beginPath();
    for (let i = 0; i < n; i++) { const a = i / n * TAU + 0.3, a0 = r0 + u * 30, a1 = r0 + 24 + u * 46; ctx.moveTo(x + Math.cos(a) * a0, y + Math.sin(a) * a0); ctx.lineTo(x + Math.cos(a) * a1, y + Math.sin(a) * a1); }
    ctx.stroke(); ctx.restore();
  }
  function confetti(ctx, t, t0, x, y, n, seed, spread = 1) {
    const tau = t - t0; if (tau < 0 || tau > 2.4) return;
    const r = H.rng(seed), cols = [C.pinkD, C.mintD, C.butterD, C.skyD, C.lavD, C.pink];
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (r() - 0.5) * 2.6 * spread, v = r.range(380, 820), rs = r.range(-8, 8), c = cols[i % cols.length], kind = i % 4, sz = r.range(9, 15);
      const px = x + Math.cos(a) * v * tau * 0.8, py = y + Math.sin(a) * v * tau * 0.8 + 520 * tau * tau;
      if (py > 1900) continue;
      ctx.save(); ctx.translate(px, py); ctx.rotate(rs * tau); ctx.scale(1, Math.cos(tau * 9 + i));
      if (kind === 0) { ctx.fillStyle = c; ctx.fill(rrP(-sz * 0.6, -sz * 0.35, sz * 1.2, sz * 0.7, 3)); }
      else if (kind === 1) { ctx.fillStyle = c; ctx.fill(ellP(0, 0, sz * 0.45, sz * 0.45)); }
      else if (kind === 2) { ctx.fillStyle = c; ctx.fill(starP(0, 0, sz * 0.7)); }
      else { ctx.fillStyle = c; ctx.fill(heartP(0, 0, sz * 0.5)); }
      ctx.restore();
    }
  }
  // dotted connector that draws on, chunky rounded arrowhead at the tip
  const bez = (p0, p1, p2, p3, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n, v = 1 - u; return [v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]; });
  const arcPts = (cx, cy, r, a0, a1, n = 50) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
  function along(pts, d) {
    let acc = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc + l >= d) { const u = (d - acc) / l; return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u, Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0])]; } acc += l; }
    const a = pts[pts.length - 1], b = pts[pts.length - 2]; return [a[0], a[1], Math.atan2(a[1] - b[1], a[0] - b[0])];
  }
  const plen = (pts) => pts.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
  function dotted(ctx, pts, prog, col, r = 6, gap = 22, head = 1) {
    if (prog <= 0) return;
    const L = plen(pts) * prog;
    for (let d = 0; d < L - (head ? 16 : 0); d += gap) { const [x, y] = along(pts, d); ctx.fillStyle = col; ctx.fill(ellP(x, y, r, r)); }
    if (head) {
      const [x, y, a] = along(pts, L), s = 20 * head;
      ctx.save(); ctx.translate(x, y); ctx.rotate(a);
      const p = roundPoly([[s * 0.9, 0], [-s * 0.6, -s * 0.85], [-s * 0.6, s * 0.85]], s * 0.25);
      cel(ctx, p, col, H.rgba(H.mix(col, C.plum, 0.25)), -2, -2, 4); ctx.restore();
    }
  }

  // ---------- backgrounds: soft pastel with simple patterns ----------
  function bg(ctx, W, H_, t, th, seed = 1) {
    ctx.fillStyle = th.base; ctx.fillRect(0, 0, W, H_);
    const r = H.rng(seed);
    // big soft clouds (no outline) drifting
    ctx.save(); ctx.globalAlpha = th.kind === 'clouds' ? 0.95 : 0.7; ctx.fillStyle = C.white;
    const nc = th.kind === 'clouds' ? 6 : 3;
    for (let i = 0; i < nc; i++) { const s = r.range(0.9, 1.6), x = ((r.range(0, W + 300) + t * r.range(8, 16)) % (W + 300)) - 150, y = r.range(60, H_ - 40); ctx.fill(cloudP(x, y, s)); }
    ctx.restore();
    const sx = 66, sy = 48, ox = (t * 12) % (sx * 2), oy = (t * 7) % (sy * 2);
    for (let j = -2; j < H_ / sy + 2; j++) for (let i = -2; i < W / sx + 2; i++) {
      const x = i * sx + (j & 1 ? sx / 2 : 0) + ox, y = j * sy + oy;
      if ((j & 1) && th.kind !== 'dots' && th.kind !== 'clouds') {
        ctx.fillStyle = th.acc;
        if (th.kind === 'stars') ctx.fill(starP(x, y, 10, -Math.PI / 2 + (i + j) * 0.3));
        else ctx.fill(heartP(x, y, 9));
      } else { ctx.fillStyle = th.dot; ctx.fill(ellP(x, y, 8, 8)); }
    }
  }
  function twinkles(ctx, W, H_, t, seed, n = 9, avoid) {
    const r = H.rng(seed);
    for (let i = 0; i < n; i++) {
      const x = r.range(40, W - 40), y = r.range(40, H_ - 40), R = r.range(9, 18), ph = r() * TAU, sp = r.range(2.5, 4.5);
      if (avoid && avoid(x, y)) continue;
      const k = Math.max(0, Math.sin(t * sp + ph)); if (k < 0.1) continue;
      sparkle(ctx, x, y, R * (0.4 + 0.6 * k), i % 3 ? C.white : C.butter, 0, 0);
    }
  }
  // star / heart iris wipe with a thick candy rim
  function wipe(ctx, W, H_, u, shape, cx, cy, drawB) {
    const e = u * u * (3 - 2 * u), rot = -Math.PI / 2 + u * 0.9;
    const p = shape === 'heart' ? heartP(cx, cy, 1900 * e * e + 4, 0) : starP(cx, cy, 1800 * e * e + 4, rot, 0.52);
    ctx.save(); ctx.clip(p); drawB(); ctx.restore();
    ctx.save(); ctx.lineJoin = 'round'; ctx.strokeStyle = C.plum; ctx.lineWidth = 34; ctx.stroke(p); ctx.strokeStyle = shape === 'heart' ? C.pink : C.butter; ctx.lineWidth = 24; ctx.stroke(p);
    ctx.strokeStyle = C.white; ctx.lineWidth = 6; ctx.globalAlpha = 0.8; ctx.stroke(p); ctx.restore();
  }


  // ---------- format ----------
  const W = 1080, HH = 1920;
  const P_ = [{"s":0.25,"e":3.98,"text":"How do you vanish from a cell with cameras on you twenty-four seven?","words":[["how",0.25],["do",0.46],["you",0.6],["vanish",0.8],["from",1.22],["a",1.49],["cell",1.56],["with",1.84],["cameras",2.11],["on",2.6],["you",2.74],["twentyfour",2.94],["seven",3.63]]},{"s":4.48,"e":6.45,"text":"El Chapo's answer was his shower.","words":[["el",4.48],["chapos",4.63],["answer",5.09],["was",5.54],["his",5.77],["shower",6.0]]},{"s":6.79,"e":10.43,"text":"July 2015, Mexico's toughest prison.","words":[["july",6.79],["2015",7.29],["mexicos",7.8],["toughest",8.68],["prison",9.68]]},{"s":10.83,"e":12.46,"text":"The cameras saw everything","words":[["the",10.83],["cameras",11.04],["saw",11.53],["everything",11.75]]},{"s":12.53,"e":15.45,"text":"except one corner, behind the shower's low wall.","words":[["except",12.53],["one",12.99],["corner",13.22],["behind",13.68],["the",14.14],["showers",14.37],["low",14.91],["wall",15.14]]},{"s":15.8,"e":17.27,"text":"That night he stepped behind it","words":[["that",15.8],["night",16.03],["he",16.31],["stepped",16.42],["behind",16.82],["it",17.16]]},{"s":17.58,"e":18.69,"text":"and never came back.","words":[["and",17.58],["never",17.79],["came",18.14],["back",18.41]]},{"s":19.09,"e":22.36,"text":"Under the floor, a ladder dropped three stories","words":[["under",19.09],["the",19.51],["floor",19.77],["a",20.18],["ladder",20.27],["dropped",20.77],["three",21.36],["stories",21.78]]},{"s":22.42,"e":24.86,"text":"into a tunnel nearly a mile long,","words":[["into",22.42],["a",22.8],["tunnel",22.89],["nearly",23.46],["a",24.02],["mile",24.11],["long",24.49]]},{"s":24.93,"e":26.2,"text":"with lights, air pipes,","words":[["with",24.93],["lights",25.22],["air",25.64],["pipes",25.85]]},{"s":26.48,"e":29.17,"text":"and a motorcycle on rails to haul out dirt.","words":[["and",26.48],["a",26.72],["motorcycle",26.8],["on",27.59],["rails",27.75],["to",28.15],["haul",28.3],["out",28.62],["dirt",28.86]]},{"s":29.64,"e":32.17,"text":"Guards took eighteen minutes to reach the cell.","words":[["guards",29.64],["took",30.03],["eighteen",30.29],["minutes",30.81],["to",31.26],["reach",31.39],["the",31.72],["cell",31.91]]},{"s":32.61,"e":33.49,"text":"He was gone.","words":[["he",32.61],["was",32.8],["gone",33.1]]},{"s":33.88,"e":35.06,"text":"Caught six months later,","words":[["caught",33.88],["six",34.23],["months",34.41],["later",34.76]]},{"s":35.16,"e":37.89,"text":"he's now serving life in a U.S. prison.","words":[["hes",35.16],["now",35.45],["serving",35.74],["life",36.43],["in",36.82],["a",37.01],["us",37.11],["prison",37.31]]},{"s":38.24,"e":40.48,"text":"So how do you dig a mile toward a prison","words":[["so",38.24],["how",38.38],["do",38.6],["you",38.74],["dig",38.96],["a",39.18],["mile",39.25],["toward",39.54],["a",39.97],["prison",40.04]]},{"s":40.89,"e":42.3,"text":"without anyone noticing?","words":[["without",40.89],["anyone",41.36],["noticing",41.76]]}];
  const BEATS = P_.map((p) => ({ s: p.s, e: p.e, text: p.text }));
  const DURATION = P_[P_.length - 1].e + 1.0;
  const w = (i, word, n = 1) => { let k = 0; const f = P_[i].words.find((x) => x[0] === word && ++k === n); if (!f) throw new Error('no word ' + word); return f[1]; };

  // ---------- serious highland-dusk palette: adobe ochre, terracotta, slate concrete, dusk violet, earth browns (no neon) ----------
  const PAL = {
    paper: '#f1e6d2', paperS: '#d6c6a8', terra: '#b4613f', terraS: '#8c4930', ochre: '#d7a85a', ochreS: '#b0853d',
    conc: '#b9b2a6', concS: '#9c958a', concL: '#d2ccc0', concD: '#7d776e', floor: '#8e857a', floorS: '#766e64',
    tile: '#c9d0cf', tileS: '#a9b2b1', tileL: '#e1e6e4', water: '#bcd6e0',
    earth: '#8a6446', earthS: '#6e4e36', earthD: '#4e3626', earthL: '#a87f5a', soil: '#5c4130',
    dusk1: '#3b3352', dusk2: '#6b5470', dusk3: '#b9806a', dusk4: '#e0b48a', mount: '#6e5c72', mountS: '#5a4a5f',
    steel: '#7f8791', steelS: '#636b75', steelL: '#c8ced6', bar: '#565c66', barS: '#43484f',
    khaki: '#c9b48c', khakiS: '#a8936c', navy: '#3f4a63', navyS: '#2f384c', lamp: '#f4d9a2', rec: '#c8503c',
    skin: '#e9c3a1', skinS: '#cc9f7d', hairD: '#231d1c', wood: '#8d6b4e', woodS: '#6e5139',
  };
  const TXT = { fill: '#f7efe2', line: '#4a3a4e' };
  const big = (ctx, s, x, y, size, t, t0, o = {}) => kWord(ctx, s, x, y, size, t, t0, 0.03, { outer: C.plum, ow: 0.1, lw: 0.17, track: size * 0.04, fill: TXT.fill, line: TXT.line, ...o });
  const still = (ctx, s, x, y, size, o = {}) => kText(ctx, s, x, y, size, { outer: C.plum, ow: 0.1, lw: 0.17, fill: TXT.fill, line: TXT.line, ...o });
  const label = (ctx, s, x, y, size, t, t0, fill = PAL.paper) => { const p = pop(t, t0); if (p.s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p.sx, p.sy); tag(ctx, 0, 0, s, fill, 1, size); ctx.restore(); };
  const numPop = (ctx, str, x, y, size, t, t0, o = {}) => { const n = pop(t, t0, 1.2); if (n.s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(n.sx, n.sy); kText(ctx, str, 0, 0, size, { fill: o.fill || TXT.fill, line: o.line || TXT.line, outer: C.plum, ow: 0.08, lw: 0.16 }); ctx.restore(); };
  const grow = (t, t0, d) => H.ease.out(H.clamp((t - t0) / d));
  function vign(ctx, a = 0.45) { H.vignette(ctx, W, HH, a, '36,26,34'); }
  function stamp(ctx, str, x, y, size, t, t0, col = PAL.terra, rot = -0.12) {
    const u = t - t0; if (u < 0) return;
    const s = u < 0.12 ? 2.2 - (u / 0.12) * 1.2 : 1 + Math.exp(-14 * (u - 0.12)) * Math.sin(30 * (u - 0.12)) * 0.06;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.font = `700 ${size}px ${FONT}`; const tw = ctx.measureText(str).width + size * 0.7, th = size * 1.3;
    ctx.fillStyle = 'rgba(255,248,236,0.93)'; ctx.fill(rrP(-tw / 2, -th / 2, tw, th, 18));
    ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.stroke(rrP(-tw / 2, -th / 2, tw, th, 18));
    ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(str, 0, 4);
    ctx.restore();
  }
  function speedLines(ctx, cx, cy, t, n = 28, col = '#f4f1e8', r0 = 380, alpha = 0.35) {
    const r = H.rng(Math.floor(t * 15) + 5);
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.globalAlpha = alpha;
    for (let i = 0; i < n; i++) { const a = i / n * TAU + r() * 0.15, a0 = r0 + r() * 120, len = 140 + r() * 260; ctx.lineWidth = 3 + r() * 6; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * a0, cy + Math.sin(a) * a0); ctx.lineTo(cx + Math.cos(a) * (a0 + len), cy + Math.sin(a) * (a0 + len)); ctx.stroke(); }
    ctx.restore();
  }
  function dust(ctx, t, seed, x0, x1, y0, y1, n = 14, col = 'rgba(240,222,190,0.55)') {
    const r = H.rng(seed);
    for (let i = 0; i < n; i++) { const x = r.range(x0, x1) + Math.sin(t * r.range(0.4, 1) + i) * 30, y = y0 + ((r.range(0, y1 - y0) - t * r.range(6, 18)) % (y1 - y0) + (y1 - y0)) % (y1 - y0); ctx.fillStyle = col; ctx.fill(ellP(x, y, r.range(2, 5), r.range(2, 5))); }
  }

      function person(ctx, x, y, s, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip || 1), s);
    const wp = o.walk == null ? null : o.walk, sw = wp == null ? 0 : Math.sin(wp * TAU);
    ctx.translate(0, wp == null ? 0 : -Math.abs(Math.cos(wp * TAU)) * 8);
    const coat = o.coat || PAL.coat, coatS = o.coatS || PAL.coatS, pants = o.pants || '#4a4f63', skin = o.skin || PAL.skin, skinS = o.skinS || PAL.skinS;
    const leg = (dx, a) => { ctx.save(); ctx.translate(dx, -160); ctx.rotate(a); cel(ctx, rrP(-24, 0, 48, 150, 20), pants, H.rgba(H.mix(pants, C.plum, 0.3)), -5, -4, 4.5); cel(ctx, rrP(-30, 128, 64, 30, 14), '#3a3036', '#2a2228', -3, -3, 4.5); ctx.restore(); };
    leg(-30, sw * 0.35); leg(30, -sw * 0.35);
    const arm = (side, a, len = 150) => { ctx.save(); ctx.translate(side * 82, -370); ctx.rotate(a); cel(ctx, rrP(-21, -10, 42, len, 20), coat, coatS, -5, -4, 4.5); cel(ctx, ellP(0, len - 2, 21, 21), skin, skinS, -3, -3, 4); ctx.restore(); };
    const arms = o.arms || 'down';
    if (arms === 'down') { arm(-1, 0.12 + sw * 0.3); arm(1, -0.12 - sw * 0.3); }
    const torso = new Path2D(); torso.moveTo(-86, -385); torso.quadraticCurveTo(0, -405, 86, -385); torso.lineTo(o.long ? 112 : 100, o.long ? -110 : -150); torso.quadraticCurveTo(0, o.long ? -92 : -134, o.long ? -112 : -100, o.long ? -110 : -150); torso.closePath();
    cel(ctx, torso, coat, coatS, -12, -8, 4.5);
    // collar / shirt / tie
    cel(ctx, roundPoly([[-36, -392], [0, -330], [36, -392]], 6), o.shirt || '#efe9dc', '#cfc7b6', -2, -2, 3.5);
    if (o.tie) cel(ctx, roundPoly([[-9, -372], [9, -372], [12, -300], [0, -284], [-12, -300]], 4), o.tie, H.rgba(H.mix(o.tie, C.plum, 0.3)), -2, -2, 3);
    if (o.scarf) { cel(ctx, rrP(-78, -414, 156, 50, 24), o.scarf, o.scarfS || H.rgba(H.mix(o.scarf, C.plum, 0.3)), -4, -4, 4.5); cel(ctx, rrP(24, -390, 44, 120, 18), o.scarf, o.scarfS || H.rgba(H.mix(o.scarf, C.plum, 0.3)), -3, -3, 4.5); }
    if (o.buttons) for (let i = 0; i < 4; i++) cel(ctx, ellP(0, -320 + i * 42, 8, 8), PAL.gold, PAL.goldS, -1, -1, 3);
    if (arms === 'point') { arm(-1, 0.15); arm(1, -1.7, 150); }
    if (arms === 'hold') { arm(-1, -0.7, 130); arm(1, 0.7, 130); }
    if (arms === 'fold') { arm(-1, -1.2, 120); arm(1, 1.2, 120); }
    if (arms === 'raise') { arm(-1, 0.14); arm(1, -2.5, 150); }
    // head
    ctx.save(); ctx.translate(0, -500); ctx.rotate(o.tilt || 0);
    const hair = o.hair || PAL.hairD, hairS = o.hairS || H.rgba(H.mix(hair, '#000000', 0.25));
    if (o.hs === 'bob' || o.hs === 'beanie') cel(ctx, rrP(-118, -110, 236, 200, 100), hair, hairS, -8, -8, 4.5);
    cel(ctx, ellP(0, 10, 98, 94), skin, skinS, -10, -10, 4.5);
    if (o.hs === 'cap') {
      cel(ctx, rrP(-108, -96, 216, 70, 34), o.capCol || '#6b6458', '#544e44', -6, -6, 4.5);
      cel(ctx, ellP(30, -30, 110, 22, 0), o.capCol || '#6b6458', '#544e44', -4, -4, 4.5);
    } else if (o.hs === 'wool') { // Ladakhi wool hat with ear flaps
      cel(ctx, ellP(-92, 30, 26, 52, 0.15), o.capCol, H.rgba(H.mix(o.capCol, C.plum, 0.3)), -3, -3, 4.5);
      cel(ctx, ellP(92, 30, 26, 52, -0.15), o.capCol, H.rgba(H.mix(o.capCol, C.plum, 0.3)), -3, -3, 4.5);
      const hp = new Path2D(); hp.moveTo(-108, -20); hp.quadraticCurveTo(-110, -130, 0, -134); hp.quadraticCurveTo(110, -130, 108, -20); hp.closePath();
      cel(ctx, hp, o.capCol, H.rgba(H.mix(o.capCol, C.plum, 0.3)), -8, -8, 4.5);
      cel(ctx, rrP(-112, -40, 224, 36, 18), o.band || '#e8dcc2', '#c9b998', -3, -3, 4.5);
      cel(ctx, ellP(0, -140, 18, 18), o.band || '#e8dcc2', '#c9b998', -2, -2, 4);
    } else if (o.hs === 'beanie') {
      const hb = new Path2D(); hb.moveTo(-104, 40); hb.quadraticCurveTo(-110, -40, -60, -50); hb.lineTo(60, -50); hb.quadraticCurveTo(110, -40, 104, 40); hb.lineTo(80, 0); hb.lineTo(40, -22); hb.lineTo(0, 8); hb.lineTo(-40, -22); hb.lineTo(-80, 0); hb.closePath();
      cel(ctx, hb, hair, hairS, -4, -4, 4.5);
      const bs = H.rgba(H.mix(o.capCol, C.plum, 0.3)), bnd = o.band || '#e9dfc9', bndS = H.rgba(H.mix(bnd, C.plum, 0.2));
      const bp = new Path2D(); bp.moveTo(-112, -24); bp.quadraticCurveTo(-112, -138, 0, -140); bp.quadraticCurveTo(112, -138, 112, -24); bp.closePath();
      cel(ctx, bp, o.capCol, bs, -8, -8, 4.5);
      ctx.save(); ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 5; for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * 28, -128 + Math.abs(k) * 4); ctx.lineTo(k * 32, -56); ctx.stroke(); } ctx.restore();
      cel(ctx, rrP(-118, -60, 236, 46, 22), bnd, bndS, -3, -3, 4.5);
      cel(ctx, ellP(0, -148, 28, 26), bnd, bndS, -3, -3, 4);
    } else if (o.hs === 'crew') {
      cel(ctx, rrP(-92, -92, 184, 70, 30), hair, hairS, -6, -6, 4.5);
    } else if (o.hs === 'bob') {
      const b = new Path2D(); b.moveTo(-108, 20); b.quadraticCurveTo(-120, -110, 0, -112); b.quadraticCurveTo(120, -110, 108, 20); b.lineTo(80, -30); b.lineTo(50, 0); b.lineTo(20, -40); b.lineTo(-10, -4); b.lineTo(-40, -42); b.lineTo(-70, 2); b.lineTo(-92, -24); b.closePath();
      cel(ctx, b, hair, hairS, -6, -8, 4.5);
    } else { // slick side part
      const b = new Path2D(); b.moveTo(-104, 10); b.quadraticCurveTo(-112, -108, 10, -110); b.quadraticCurveTo(112, -104, 104, 0); b.quadraticCurveTo(60, -60, -20, -56); b.quadraticCurveTo(-70, -40, -104, 10); b.closePath();
      cel(ctx, b, hair, hairS, -6, -8, 4.5);
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, -10, 86, Math.PI * 1.2, Math.PI * 1.38); ctx.stroke(); ctx.restore();
    }
    const ey = 22, ex = 40, ik = o.eyes || 'normal';
    eye(ctx, -ex, ey, o.er || 20, (o.er || 20) * 1.3, o.iris || '#6b7fa8', ik, -1, o.look || [0, 0]);
    eye(ctx, ex, ey, o.er || 20, (o.er || 20) * 1.3, o.iris || '#6b7fa8', ik, 1, o.look || [0, 0]);
    // brows
    ctx.save(); ctx.strokeStyle = C.dark; ctx.lineWidth = 7; ctx.lineCap = 'round';
    const bw = o.brows || 'stern';
    [-1, 1].forEach((sd) => { ctx.beginPath();
      if (bw === 'worried') { ctx.moveTo(sd * 18, -14); ctx.lineTo(sd * 62, -4); }
      else if (bw === 'smug') { ctx.moveTo(sd * 20, -10); ctx.quadraticCurveTo(sd * 42, -24, sd * 64, -12); }
      else { ctx.moveTo(sd * 18, -6); ctx.lineTo(sd * 62, -16); }
      ctx.stroke(); });
    ctx.restore();
    if (o.stache === 'walrus') {
      const m = new Path2D(); m.moveTo(0, 58); m.bezierCurveTo(-30, 46, -70, 52, -78, 84); m.bezierCurveTo(-50, 74, -24, 80, 0, 72); m.bezierCurveTo(24, 80, 50, 74, 78, 84); m.bezierCurveTo(70, 52, 30, 46, 0, 58); m.closePath();
      cel(ctx, m, '#eeeae2', '#c9c3b8', -3, -3, 4);
    } else mouth(ctx, 0, 70, 10, o.mouth || 'flat');
    ctx.restore();
    ctx.restore();
  }

  const INM = { hs: 'crew', coat: PAL.khaki, coatS: PAL.khakiS, pants: '#a38f69', shirt: '#e8dcc4', skin: PAL.skin, skinS: PAL.skinS, iris: '#6a4e3c', hair: PAL.hairD, brows: 'stern', mouth: 'flat' };
  const GUARD = { hs: 'cap', capCol: PAL.navy, coat: PAL.navy, coatS: PAL.navyS, pants: '#2f3546', shirt: '#dfe3ea', skin: '#e2b896', skinS: '#c2967a', buttons: true, brows: 'stern', iris: '#4a3a32', hair: '#1f1c1e', mouth: 'flat' };

  // ---------- props ----------
  // concrete cell, front view: panel seams, floor
  function cellRoom(ctx, t, tone = 0) {
    const cl = H.rgba(H.mix(PAL.conc, '#4a3f55', tone)), cs = H.rgba(H.mix(PAL.concS, '#3a3145', tone));
    ctx.fillStyle = cl; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.strokeStyle = cs; ctx.lineWidth = 5;
    for (let x = 0; x < W; x += 270) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1480); ctx.stroke(); }
    for (let y = 300; y < 1480; y += 400) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.restore();
    cel(ctx, rrP(-40, 1480, W + 80, 500, 0), H.rgba(H.mix(PAL.floor, '#3a3040', tone)), H.rgba(H.mix(PAL.floorS, '#2c2434', tone)), 0, -10, 4.5);
  }
  // ceiling CCTV camera with a blinking red dot and a soft view cone
  function cctv(ctx, x, y, s, aim = 0.5, t = 0, cone = 0.0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (cone > 0) { ctx.save(); ctx.rotate(aim); ctx.globalAlpha = cone; const g = ctx.createLinearGradient(0, 0, 900, 0); g.addColorStop(0, 'rgba(255,236,190,0.5)'); g.addColorStop(1, 'rgba(255,236,190,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(60, 0); ctx.lineTo(900, -300); ctx.lineTo(900, 300); ctx.closePath(); ctx.fill(); ctx.restore(); }
    cel(ctx, rrP(-14, -70, 28, 70, 8), PAL.steel, PAL.steelS, -2, -2, 4);
    ctx.rotate(aim);
    cel(ctx, rrP(-40, -34, 150, 68, 22), PAL.steelL, PAL.steel, -5, -5, 4.5);
    cel(ctx, ellP(110, 0, 22, 26), '#2a2a33', '#1b1b22', -2, -2, 4); shine(ctx, 104, -8, 6, 5, -0.4, 0.8);
    const on = Math.sin(t * 5) > -0.2; ctx.fillStyle = on ? PAL.rec : '#6b3a32'; ctx.fill(ellP(-10, -12, 9, 9));
    ctx.restore();
  }
  // tiled shower corner: low wall at front, shower head, drain/hole
  function showerCorner(ctx, x, y, s, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    // back tiles
    cel(ctx, rrP(-200, -760, 400, 760, 6), PAL.tile, PAL.tileS, -6, -6, 4.5);
    ctx.save(); ctx.strokeStyle = PAL.tileS; ctx.lineWidth = 3; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-200 + i * 80, -760); ctx.lineTo(-200 + i * 80, 0); ctx.stroke(); } for (let j = 1; j < 10; j++) { ctx.beginPath(); ctx.moveTo(-200, -j * 76); ctx.lineTo(200, -j * 76); ctx.stroke(); } ctx.restore();
    // pipe + head
    cel(ctx, rrP(80, -720, 20, 140, 8), PAL.steel, PAL.steelS, -2, -2, 3.5);
    cel(ctx, rrP(-20, -730, 120, 22, 10), PAL.steel, PAL.steelS, -2, -2, 3.5);
    cel(ctx, ellP(-30, -700, 44, 24, -0.3), PAL.steelL, PAL.steel, -3, -3, 4);
    if (o.water) { const r = H.rng(Math.floor((o.t || 0) * 15)); ctx.save(); ctx.strokeStyle = 'rgba(214,236,244,0.85)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 14; i++) { const xx = -70 + r.range(0, 90), yy = -660 + r.range(0, 500); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx - 6, yy + 40); ctx.stroke(); } ctx.restore(); }
    // floor + hole
    cel(ctx, ellP(0, -40, 180, 40), PAL.tileL, PAL.tileS, -4, -4, 4);
    if (o.hole) { const hs = o.hole; ctx.fillStyle = '#16120f'; ctx.fill(rrP(-60 * hs, -62 * hs + 22 * (1 - hs), 120 * hs, 44 * hs, 6)); ctx.strokeStyle = C.plum; ctx.lineWidth = 4; ctx.stroke(rrP(-60 * hs, -62 * hs + 22 * (1 - hs), 120 * hs, 44 * hs, 6)); }
    ctx.restore();
  }
  function lowWall(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cel(ctx, rrP(-230, -360, 460, 380, 10), PAL.concL, PAL.concS, -8, -8, 4.5); ctx.save(); ctx.strokeStyle = PAL.concS; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-230, -300); ctx.lineTo(230, -300); ctx.stroke(); ctx.restore(); ctx.restore(); }
  function bunk(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cel(ctx, rrP(-260, -120, 520, 120, 12), PAL.concL, PAL.concS, -6, -6, 4.5); cel(ctx, rrP(-250, -170, 500, 60, 24), '#9a9eaa', '#7d818c', -4, -4, 4.5); cel(ctx, rrP(-240, -200, 130, 50, 22), '#e6e1d6', '#c8c2b5', -3, -3, 4); ctx.restore(); }
  function ladder(ctx, x, y0, y1, s = 1) {
    ctx.save(); ctx.translate(x, 0);
    cel(ctx, rrP(-44 * s, y0, 14 * s, y1 - y0, 6), PAL.steel, PAL.steelS, -2, 0, 3.5); cel(ctx, rrP(30 * s, y0, 14 * s, y1 - y0, 6), PAL.steel, PAL.steelS, -2, 0, 3.5);
    for (let y = y0 + 40; y < y1 - 10; y += 60 * s) cel(ctx, rrP(-40 * s, y, 80 * s, 10 * s, 4), PAL.steelL, PAL.steel, -1, -1, 3);
    ctx.restore();
  }
  function bulb(ctx, x, y, s, k = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.globalAlpha = 0.25 * k; const g = ctx.createRadialGradient(0, 18, 4, 0, 18, 120); g.addColorStop(0, PAL.lamp); g.addColorStop(1, 'rgba(244,217,162,0)'); ctx.fillStyle = g; ctx.fill(ellP(0, 18, 120, 120)); ctx.restore();
    cel(ctx, rrP(-8, -18, 16, 18, 4), PAL.steel, PAL.steelS, -1, -1, 3); cel(ctx, ellP(0, 14, 16, 20), PAL.lamp, PAL.ochre, -3, -3, 3.5); shine(ctx, -5, 8, 4, 6, -0.3, 0.9);
    ctx.restore();
  }
  // little motorbike on a rail cart, pulling a dirt cart (side view)
  function railBike(ctx, x, y, s, t = 0, flip = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s);
    // dirt cart behind
    cel(ctx, roundPoly([[-470, -140], [-250, -140], [-270, -20], [-450, -20]], 12), PAL.steelS, '#4f5660', -5, -5, 4.5);
    cel(ctx, cloudP(-360, -150, 0.85), PAL.earthL, PAL.earth, -5, -5, 4);
    [-420, -300].forEach((wx) => { cel(ctx, ellP(wx, -6, 26, 26), '#3b3d44', '#2a2b31', -2, -2, 4); });
    cel(ctx, rrP(-260, -70, 60, 12, 5), PAL.steel, PAL.steelS, -1, -1, 3);
    // bike on its cart
    cel(ctx, rrP(-200, -60, 380, 50, 12), PAL.steel, PAL.steelS, -4, -4, 4.5);
    [-150, 130].forEach((wx) => { ctx.save(); ctx.translate(wx, -6); ctx.rotate(t * 10); cel(ctx, ellP(0, 0, 30, 30), '#3b3d44', '#2a2b31', -2, -2, 4); ctx.strokeStyle = '#8b8f98'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.moveTo(0, -20); ctx.lineTo(0, 20); ctx.stroke(); ctx.restore(); });
    [-90, 90].forEach((wx) => { cel(ctx, ellP(wx, -110, 56, 56), '#2f3036', '#222227', -3, -3, 4.5); cel(ctx, ellP(wx, -110, 22, 22), '#a3a8b0', '#80858d', -2, -2, 3.5); });
    cel(ctx, roundPoly([[-120, -150], [80, -170], [110, -120], [-60, -100]], 18), PAL.terra, PAL.terraS, -5, -5, 4.5);
    cel(ctx, rrP(-110, -190, 110, 34, 16), '#3a3036', '#2a2228', -3, -3, 4);
    cel(ctx, rrP(80, -230, 12, 110, 5), PAL.steel, PAL.steelS, -1, -1, 3); cel(ctx, rrP(60, -236, 60, 12, 5), PAL.steel, PAL.steelS, -1, -1, 3);
    cel(ctx, ellP(118, -170, 16, 14), PAL.lamp, PAL.ochre, -2, -2, 3.5);
    ctx.restore();
  }
  function rails(ctx, y, x0, x1) { cel(ctx, rrP(x0, y, x1 - x0, 12, 4), PAL.steelL, PAL.steel, 0, -2, 3.5); for (let x = x0; x < x1; x += 70) cel(ctx, rrP(x, y + 10, 40, 14, 4), PAL.wood, PAL.woodS, -1, -1, 3); }
  // a highland prison complex at dusk (front 3/4 view)
  function prison(ctx, x, y, s, t = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-460, -150, 920, 150, 6), PAL.concL, PAL.concS, -8, -8, 4.5);
    for (let i = 0; i < 4; i++) cel(ctx, rrP(-380 + i * 200, -320, 160, 180, 6), PAL.conc, PAL.concS, -6, -6, 4.5);
    for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) { ctx.fillStyle = Math.sin(i * 3 + k * 7) > 0.2 ? PAL.lamp : '#5b5560'; ctx.fill(rrP(-360 + i * 200 + k * 46, -280, 26, 18, 3)); }
    [-500, 500].forEach((tx) => { cel(ctx, rrP(tx - 36, -360, 72, 360, 6), PAL.concL, PAL.concS, -5, -5, 4.5); cel(ctx, roundPoly([[tx - 64, -360], [tx + 64, -360], [tx + 40, -420], [tx - 40, -420]], 8), PAL.concD, '#625d56', -4, -4, 4.5); ctx.fillStyle = PAL.lamp; ctx.fill(rrP(tx - 26, -350, 52, 22, 4)); });
    // searchlight sweep
    ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = PAL.lamp; const a = Math.sin(t * 0.9) * 0.5 - 1.2; ctx.translate(-500, -360); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(900, -70); ctx.lineTo(900, 70); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.restore();
  }
  function house(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cel(ctx, rrP(-110, -160, 220, 160, 6), '#cdb79a', '#ad977a', -6, -6, 4.5); ctx.fillStyle = '#5b4a3e'; ctx.fill(rrP(-80, -130, 50, 40, 4)); ctx.fill(rrP(30, -130, 50, 40, 4)); ctx.save(); ctx.strokeStyle = PAL.woodS; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-130, -160); ctx.lineTo(-130, -240); ctx.moveTo(130, -160); ctx.lineTo(130, -240); ctx.moveTo(-130, -200); ctx.lineTo(130, -200); ctx.stroke(); ctx.restore(); ctx.restore(); }
  function monitor(ctx, x, y, mw, mh, drawIn) {
    ctx.save(); ctx.translate(x, y);
    cel(ctx, rrP(-mw / 2 - 26, -mh / 2 - 26, mw + 52, mh + 52, 22), '#4a4652', '#38343f', -6, -6, 4.5);
    ctx.save(); ctx.beginPath(); ctx.rect(-mw / 2, -mh / 2, mw, mh); ctx.clip(); ctx.translate(-mw / 2, -mh / 2); drawIn(mw, mh); ctx.restore();
    // scanlines (soft, not glowing)
    ctx.save(); ctx.globalAlpha = 0.08; ctx.fillStyle = '#000'; for (let yy = -mh / 2; yy < mh / 2; yy += 8) ctx.fillRect(-mw / 2, yy, mw, 3); ctx.restore();
    ctx.restore();
  }
  function gavel(ctx, x, y, s, rot = -0.4) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); cel(ctx, rrP(-14, -10, 28, 240, 12), PAL.wood, PAL.woodS, -3, -3, 4); cel(ctx, rrP(-90, -70, 180, 80, 26), PAL.wood, PAL.woodS, -6, -6, 4.5); cel(ctx, rrP(-100, -70, 24, 80, 8), PAL.ochre, PAL.ochreS, -2, -2, 3.5); cel(ctx, rrP(76, -70, 24, 80, 8), PAL.ochre, PAL.ochreS, -2, -2, 3.5); ctx.restore(); }
  function calendar(ctx, x, y, s, mon, n) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cel(ctx, rrP(-130, -150, 260, 300, 22), PAL.paper, PAL.paperS, -5, -5, 4.5); cel(ctx, rrP(-130, -150, 260, 80, [22, 22, 0, 0]), PAL.terra, PAL.terraS, -3, -3, 4.5); ctx.fillStyle = '#fff6ea'; ctx.font = `700 48px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(mon, 0, -108); ctx.fillStyle = C.plum; ctx.font = `700 120px ${FONT}`; ctx.fillText(n, 0, 40); ctx.restore(); }

  // ---------- the hook frame: finished at t = 0, also the loop end ----------
  function hookFrame(ctx, t, o = {}) {
    const z = 1.02 + 0.05 * Math.min(1, t / 3.6);
    cellRoom(ctx, t, 0.22);
    ctx.save(); ctx.globalAlpha = 0.14 + 0.04 * Math.sin(t * 2); ctx.fillStyle = PAL.lamp; ctx.beginPath(); ctx.moveTo(380, 0); ctx.lineTo(700, 0); ctx.lineTo(1000, 1500); ctx.lineTo(120, 1500); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(540, 1250); ctx.scale(z, z); ctx.translate(-540, -1250);
    showerCorner(ctx, 820, 1560, 0.95, { hole: o.hole || 0, water: false });
    lowWall(ctx, 820, 1600, 0.8);
    cctv(ctx, 180, 760, 1.1, 0.55 + Math.sin(t * 0.8) * 0.12, t, 0.7);
    speedLines(ctx, 470, 1150, t, 24, '#f4ede2', 480, 0.2);
    const bb = bob(t, 0, 5);
    person(ctx, 430, 1700 + bb * 0.2, 1.42, { ...INM, er: 24, look: o.look || [0.5, -0.1], eyes: 'normal', brows: o.brows || 'stern', mouth: o.mouth || 'flat', tilt: 0.03 + Math.sin(t * 1.1) * 0.02 });
    ctx.restore();
    vign(ctx, 0.5);
  }

  // ---------- scenes ----------
  const scenes = [
    // 0 HOOK: finished frame at t=0, hook text at full size (different words from the spoken hook)
    { s: 0, draw(ctx, t) {
      hookFrame(ctx, t);
      still(ctx, 'NO BLIND', 540, 330, 140, { fill: '#f7efe2' });
      still(ctx, 'SPOT?', 540, 490, 170, { fill: '#f2c98a' });
      label(ctx, 'REC  24/7', 540, 625, 50, t, w(0, 'cameras') - 0.15, '#f1d9cf');
    } },

    // 1 THE SHOWER: push in on the shower corner, water running
    { s: P_[1].s, draw(ctx, t) {
      const lt = t - P_[1].s, z = 1.0 + 0.1 * H.ease.inOut(H.clamp(lt / 2.2));
      cellRoom(ctx, t, 0.1);
      ctx.save(); ctx.translate(540, 1300); ctx.scale(z, z); ctx.translate(-540, -1300);
      showerCorner(ctx, 540, 1600, 1.45, { water: true, t });
      lowWall(ctx, 540, 1660, 1.15);
      ctx.restore();
      label(ctx, 'EL CHAPO', 540, 340, 58, t, w(1, 'chapos') - 0.15, '#e9dccb');
      big(ctx, 'THE SHOWER', 540, 520, 140, t, w(1, 'shower') - 0.15, { fill: '#cfe5ec' });
      if (t > w(1, 'shower')) { sparkle(ctx, 300, 900, 22, C.white, t * 2); sparkle(ctx, 790, 820, 16, C.white, -t * 2); }
      vign(ctx, 0.35);
    } },

    // 2 JULY 2015: the prison on the highland plain at dusk
    { s: P_[2].s, draw(ctx, t) {
      const lt = t - P_[2].s, z = 1.08 - 0.08 * H.ease.inOut(H.clamp(lt / 3.6));
      const g = ctx.createLinearGradient(0, 0, 0, HH); [PAL.dusk1, PAL.dusk2, PAL.dusk3, PAL.dusk4].forEach((c, i) => g.addColorStop(i / 3, c)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
      const r = H.rng(4); for (let i = 0; i < 30; i++) { ctx.fillStyle = `rgba(250,240,230,${0.2 + 0.3 * Math.max(0, Math.sin(t * 2 + i))})`; ctx.fill(ellP(r.range(0, W), r.range(100, 700), 2.5, 2.5)); }
      ctx.save(); ctx.translate(540, 1100); ctx.scale(z, z); ctx.translate(-540, -1100);
      cel(ctx, roundPoly([[-100, 1180], [160, 900], [330, 1010], [520, 840], [760, 1000], [960, 880], [1200, 1180]], 60), PAL.mount, PAL.mountS, -10, -10, 4.5);
      cel(ctx, rrP(-60, 1150, W + 120, 900, 0), '#a08166', '#87694f', 0, -10, 4.5);
      prison(ctx, 540, 1330, 0.95, t);
      ctx.restore();
      dust(ctx, t, 8, 0, W, 1300, 1700, 16);
      numPop(ctx, 'JULY 2015', 540, 360, 150, t, w(2, 'july') - 0.15, { fill: '#f2c98a' });
      label(ctx, 'MEXICO', 540, 510, 54, t, w(2, 'mexicos') - 0.15, PAL.paper);
      stamp(ctx, 'MAX SECURITY', 540, 1560, 70, t, w(2, 'toughest') - 0.15, PAL.terra, -0.05);
      vign(ctx, 0.35);
    } },

    // 3 THE BLIND SPOT: the security monitor's top-down view of the cell, cone covers all but the shower corner
    { s: P_[3].s, draw(ctx, t) {
      const lt = t - P_[3].s;
      ctx.fillStyle = '#4b4152'; ctx.fillRect(0, 0, W, HH);
      ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#3a3242'; for (let y = 0; y < HH; y += 120) ctx.fillRect(0, y, W, 60); ctx.restore();
      monitor(ctx, 540, 1080, 860, 860, (mw, mh) => {
        ctx.fillStyle = '#8f9488'; ctx.fillRect(0, 0, mw, mh);
        ctx.strokeStyle = '#7b8075'; ctx.lineWidth = 3; for (let x = 0; x < mw; x += 86) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, mh); ctx.stroke(); } for (let y = 0; y < mh; y += 86) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(mw, y); ctx.stroke(); }
        // bunk (top-down) and toilet
        cel(ctx, rrP(60, 90, 220, 480, 18), '#9a9eaa', '#7d818c', -4, -4, 4); cel(ctx, rrP(80, 110, 180, 90, 22), '#e6e1d6', '#c8c2b5', -3, -3, 3.5);
        // shower corner bottom-right with low wall
        cel(ctx, rrP(560, 560, 300, 300, 0), PAL.tile, PAL.tileS, -4, -4, 4);
        cel(ctx, rrP(540, 540, 26, 320, 6), PAL.concL, PAL.concS, -2, -2, 3.5);
        // camera cone from top-left, sweeping in
        const cp = grow(t, w(3, 'cameras') - 0.15, 0.5);
        if (cp > 0) {
          ctx.save(); ctx.globalAlpha = 0.45 * cp; ctx.fillStyle = '#f4e3b6';
          const path = new Path2D(); path.moveTo(30, 30); path.lineTo(mw, 30); path.lineTo(mw, 540); path.lineTo(552, 540); path.lineTo(552, mh); path.lineTo(30, mh); path.closePath(); ctx.fill(path); ctx.restore();
        }
        // blind-spot hatch
        const bs = grow(t, w(4, 'corner') - 0.15, 0.4);
        if (bs > 0) { ctx.save(); ctx.beginPath(); ctx.rect(566, 560, 294, 300); ctx.clip(); ctx.globalAlpha = bs; ctx.fillStyle = 'rgba(40,30,44,0.55)'; ctx.fillRect(566, 560, 294, 300); ctx.strokeStyle = PAL.rec; ctx.lineWidth = 8; for (let k = -300; k < 300; k += 40) { ctx.beginPath(); ctx.moveTo(566 + k, 560); ctx.lineTo(566 + k + 300, 860); ctx.stroke(); } ctx.restore(); }
        // prisoner dot (top-down head)
        const px = H.lerp(420, 420, 0), py = 360 + Math.sin(t * 1.4) * 10;
        cel(ctx, ellP(px, py, 40, 40), PAL.hairD, '#141010', -3, -3, 4); cel(ctx, ellP(px, py + 40, 60, 30), PAL.khaki, PAL.khakiS, -3, -3, 4);
        cctv(ctx, 30, 30, 0.6, 0.7, t, 0);
        ctx.fillStyle = PAL.rec; ctx.fill(ellP(mw - 120, 50, 12, 12)); ctx.font = `700 34px ${FONT}`; ctx.textAlign = 'left'; ctx.fillStyle = '#f6efe4'; ctx.fillText('REC', mw - 100, 62);
      });
      big(ctx, 'SAW EVERYTHING', 540, 380, 104, t, w(3, 'saw') - 0.15, { fill: '#f7efe2' });
      label(ctx, 'EXCEPT HERE', 540, 520, 56, t, w(4, 'except') - 0.15, '#f1d9cf');
      stamp(ctx, 'BLIND SPOT', 680, 1640, 74, t, w(4, 'corner') - 0.1, PAL.terra, -0.08);
      dotted(ctx, bez([540, 560], [800, 640], [900, 900], [880, 1280], 40), grow(t, w(4, 'behind') - 0.15, 0.6), PAL.ochre, 7, 24, 1);
      vign(ctx, 0.3);
    } },

    // 4 GONE BEHIND THE WALL: side view, he steps behind the low wall and vanishes
    { s: P_[5].s, draw(ctx, t) {
      const lt = t - P_[5].s;
      cellRoom(ctx, t, 0.5);
      const walk = H.clamp((t - w(5, 'stepped') + 0.1) / 0.9), sink = H.clamp((t - w(6, 'never') + 0.1) / 0.6);
      showerCorner(ctx, 760, 1560, 1.0, { hole: 0.0 });
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1520); ctx.clip();
      ctx.globalAlpha = 1 - H.clamp(sink * 1.6);
      if (sink < 1) person(ctx, H.lerp(260, 760, H.ease.inOut(walk)), 1700 + H.ease.in(sink) * 700, 1.1, { ...INM, er: 23, flip: 1, walk: walk > 0 && walk < 1 ? t * 1.6 : null, look: [0.6, 0], brows: 'stern' });
      ctx.restore(); ctx.globalAlpha = 1;
      lowWall(ctx, 760, 1600, 0.95);
      bunk(ctx, 200, 1560, 0.8);
      big(ctx, 'THAT NIGHT', 540, 360, 120, t, w(5, 'night') - 0.15, { fill: '#f2c98a' });
      if (t > w(6, 'never') - 0.15) { stamp(ctx, 'NEVER CAME BACK', 540, 560, 76, t, w(6, 'never') - 0.15, PAL.terra, -0.05); kana(ctx, '…', 760, 1080, 140, 0, pop(t, w(6, 'back') - 0.1).s, '#f7efe2'); }
      vign(ctx, 0.5);
    } },

    // 5 THE SHAFT AND THE TUNNEL: underground cross-section, camera dives down then pans along the tunnel
    { s: P_[7].s, draw(ctx, t) {
      const lt = t - P_[7].s;
      const dive = H.ease.inOut(H.clamp((t - P_[7].s) / 1.6)), pan = H.ease.inOut(H.clamp((t - w(8, 'tunnel') + 0.3) / 1.8));
      ctx.fillStyle = PAL.earth; ctx.fillRect(0, 0, W, HH);
      ctx.save(); ctx.translate(-pan * 1500, -dive * 260);
      // sky strip + surface
      const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, PAL.dusk1); g.addColorStop(1, PAL.dusk3); ctx.fillStyle = g; ctx.fillRect(-200, 0, 3200, 700);
      cel(ctx, rrP(-200, 690, 3200, 40, 0), '#a08166', '#87694f', 0, -6, 4.5);
      // soil strata
      [[730, PAL.earthL], [980, PAL.earth], [1340, PAL.earthS], [1700, PAL.earthD]].forEach(([y, c]) => { ctx.fillStyle = c; ctx.fillRect(-200, y, 3200, 2000); });
      const r = H.rng(13); for (let i = 0; i < 90; i++) { ctx.fillStyle = 'rgba(60,40,28,0.35)'; ctx.fill(ellP(r.range(-200, 3000), r.range(760, 2200), r.range(8, 22), r.range(6, 14))); }
      // prison on the surface (left), the shaft under the cell
      prison(ctx, 380, 690, 0.42, t);
      const sx = 330, sy0 = 700, sy1 = 1400;
      const sh = grow(t, w(7, 'ladder') - 0.2, 0.8);
      ctx.fillStyle = '#2b1f17'; ctx.fill(rrP(sx - 60, sy0, 120, (sy1 - sy0) * sh + 20, 6));
      if (sh > 0) ladder(ctx, sx, sy0, sy0 + (sy1 - sy0) * sh, 1);
      // tunnel to the right
      const tl = grow(t, w(8, 'tunnel') - 0.15, 2.0);
      const tx0 = sx - 60, tx1 = tx0 + 2300 * tl;
      ctx.fillStyle = '#2b1f17'; ctx.fill(rrP(tx0, sy1 - 110, tx1 - tx0, 130, 40));
      if (tl > 0) { for (let x = tx0 + 120; x < tx1 - 40; x += 240) bulb(ctx, x, sy1 - 96, 0.8, 0.8); rails(ctx, sy1 + 2, tx0 + 40, tx1 - 20); }
      // the far end: an unfinished building
      house(ctx, 2580, 690, 1.0);
      if (tl > 0.98) { ctx.fillStyle = '#2b1f17'; ctx.fill(rrP(2540, 700, 90, sy1 - 700, 6)); ladder(ctx, 2585, 700, sy1, 0.9); }
      ctx.restore();
      // depth marker (screen-space)
      if (sh > 0.3 && pan < 0.3) { ctx.save(); ctx.globalAlpha = 1 - pan / 0.3; dotted(ctx, [[520, 460], [520, 1160]], H.clamp((sh - 0.3) / 0.7), PAL.paper, 7, 24, 1); ctx.restore(); }
      numPop(ctx, '3 STORIES DOWN', 540, 340, 110, t, w(7, 'three') - 0.15, { fill: '#f2c98a' });
      if (t > w(8, 'mile') - 0.15) { ctx.save(); ctx.fillStyle = 'rgba(40,28,36,0.0)'; ctx.restore(); numPop(ctx, '~1.5 KM', 540, 520, 150, t, w(8, 'mile') - 0.15, { fill: '#f7efe2' }); label(ctx, 'NEARLY A MILE', 540, 650, 52, t, w(8, 'mile') - 0.05, PAL.paper); }
      label(ctx, 'LADDER', 220, 1180 - dive * 260, 46, t, w(7, 'ladder') - 0.1, PAL.paper);
      vign(ctx, 0.4);
    } },

    // 6 INSIDE THE TUNNEL: perspective, lights, an air pipe, the motorbike on rails rolls toward us
    { s: P_[9].s, draw(ctx, t) {
      const lt = t - P_[9].s;
      ctx.fillStyle = PAL.earthD; ctx.fillRect(0, 0, W, HH);
      const vx = 540, vy = 1050;
      // tunnel rings receding (one-point perspective), dolly forward
      const dz = (lt * 0.6) % 1;
      for (let i = 9; i >= 0; i--) {
        const d = i + 1 - dz, k = 1 / (d * 0.55 + 0.25);
        const rw = 330 * k, rh = 420 * k;
        const c = H.rgba(H.mix(PAL.earthL, PAL.earthD, H.clamp(d / 8)));
        cel(ctx, rrP(vx - rw, vy - rh, rw * 2, rh * 2, rw * 0.5), c, H.rgba(H.mix(c, '#000', 0.2)), 0, 0, 3);
        ctx.fillStyle = 'rgba(30,20,14,0.75)'; ctx.fill(rrP(vx - rw * 0.86, vy - rh * 0.88, rw * 1.72, rh * 1.76, rw * 0.44));
      }
      // floor rails converging
      ctx.save(); ctx.strokeStyle = PAL.steelL; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(vx - 34, vy + 120); ctx.lineTo(160, HH); ctx.moveTo(vx + 34, vy + 120); ctx.lineTo(920, HH); ctx.stroke(); ctx.restore();
      for (let i = 0; i < 9; i++) { const d = i + 1 - dz, k = 1 / (d * 0.55 + 0.25), y = vy + 120 + (HH - vy - 120) * (k / 4); if (y > HH) continue; ctx.fillStyle = PAL.woodS; ctx.fillRect(vx - 330 * k * 0.9, y, 660 * k * 0.9, 14 * k); }
      // lights along the ceiling
      const lp = pop(t, w(9, 'lights') - 0.15);
      if (lp.s > 0) for (let i = 0; i < 6; i++) { const d = i + 1 - dz, k = 1 / (d * 0.55 + 0.25); bulb(ctx, vx, vy - 420 * k * 0.8, 0.9 * k * lp.s, 1); }
      // air pipe along the left wall
      const ap = grow(t, w(9, 'air') - 0.15, 0.5);
      if (ap > 0) { ctx.save(); ctx.globalAlpha = ap; ctx.strokeStyle = '#d6cfc0'; ctx.lineCap = 'round'; ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(vx - 120, vy - 40); ctx.lineTo(-40, 700); ctx.stroke(); ctx.strokeStyle = C.plum; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
      // motorbike rolls toward camera
      const bp = H.clamp((t - w(10, 'motorcycle') + 0.15) / 2.4);
      if (bp > 0) { const s = 0.3 + 0.95 * H.ease.in(bp); railBike(ctx, vx + 40 * s, vy + 140 + 520 * H.ease.in(bp), s, t, -1); }
      dust(ctx, t, 21, 120, 960, 600, 1700, 18, 'rgba(240,214,170,0.45)');
      label(ctx, 'LIGHTS', 760, 640, 50, t, w(9, 'lights') - 0.15, PAL.paper);
      label(ctx, 'AIR PIPE', 250, 560, 50, t, w(9, 'pipes') - 0.2, PAL.paper);
      big(ctx, 'MOTORBIKE', 540, 330, 124, t, w(10, 'motorcycle') - 0.15, { fill: '#f2c98a' });
      label(ctx, 'ON RAILS', 540, 470, 56, t, w(10, 'rails') - 0.15, '#f1d9cf');
      label(ctx, 'HAULED THE DIRT', 540, 1600, 52, t, w(10, 'haul') - 0.15, PAL.paper);
      vign(ctx, 0.55);
    } },

    // 7 18 MINUTES: guards run down the corridor; the empty shower with its hole
    { s: P_[11].s, draw(ctx, t) {
      const lt = t - P_[11].s, gone = t > w(12, 'gone') - 0.15;
      if (!gone) {
        ctx.fillStyle = '#9a9386'; ctx.fillRect(0, 0, W, HH);
        // corridor perspective
        ctx.fillStyle = '#857e72'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(380, 760); ctx.lineTo(380, 1180); ctx.lineTo(0, HH); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(W, 0); ctx.lineTo(700, 760); ctx.lineTo(700, 1180); ctx.lineTo(W, HH); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#6f685d'; ctx.beginPath(); ctx.moveTo(0, HH); ctx.lineTo(380, 1180); ctx.lineTo(700, 1180); ctx.lineTo(W, HH); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#4c4652'; ctx.fillRect(380, 760, 320, 420);
        speedLines(ctx, 540, 970, t, 30, '#f4ede2', 260, 0.35);
        for (let i = 0; i < 2; i++) { const run = t * 2.4 + i * 0.5; person(ctx, 380 + i * 330, 1760 + Math.abs(Math.sin(run * Math.PI)) * -20, 0.95, { ...GUARD, walk: run, look: [0, 0], eyes: 'normal', mouth: 'o', brows: 'worried' }); sweat(ctx, 300 + i * 330, 1060, 0.8); }
        const mins = Math.min(18, Math.floor(H.clamp((t - w(11, 'eighteen') + 0.3) / 1.4) * 18));
        numPop(ctx, `${mins} MIN`, 540, 420, 190, t, w(11, 'eighteen') - 0.15, { fill: '#f2c98a' });
        label(ctx, 'TO REACH THE CELL', 540, 560, 52, t, w(11, 'reach') - 0.15, PAL.paper);
      } else {
        cellRoom(ctx, t, 0.15);
        const z = 1 + 0.08 * H.clamp((t - w(12, 'gone')) / 1);
        ctx.save(); ctx.translate(540, 1500); ctx.scale(z, z); ctx.translate(-540, -1500);
        showerCorner(ctx, 540, 1640, 1.5, { hole: 1 });
        ctx.restore();
        speedLines(ctx, 540, 1500, t, 26, '#f4ede2', 300, 0.3);
        stamp(ctx, 'GONE', 540, 480, 150, t, w(12, 'gone') - 0.15, PAL.terra, -0.08);
        label(ctx, 'A HOLE IN THE SHOWER FLOOR', 540, 700, 46, t, w(12, 'gone'), PAL.paper);
      }
      vign(ctx, 0.4);
    } },

    // 8 CAUGHT, THEN LIFE: calendar flips six months, a gavel lands
    { s: P_[13].s, draw(ctx, t) {
      const lt = t - P_[13].s;
      const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#e9dccb'); g.addColorStop(1, '#cdb79a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
      ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#d8c6ac'; for (let i = 0; i < 12; i++) ctx.fill(ellP((i * 197) % W, 300 + (i * 331) % 1400, 120, 120)); ctx.restore();
      const flip = H.clamp((t - w(13, 'six') + 0.1) / 0.6), months = ['JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN'];
      const mi = Math.min(6, Math.floor(flip * 6.99));
      const cs = pop(t, P_[13].s - 0.2);
      if (t < w(14, 'life') - 0.15) {
        ctx.save(); ctx.translate(540, 1080); ctx.scale(cs.sx * 1.6, cs.sy * 1.6); calendar(ctx, 0, 0, 1, months[mi], mi === 6 ? '2016' : '2015'); ctx.restore();
        numPop(ctx, '6 MONTHS', 540, 380, 150, t, w(13, 'six') - 0.15, { fill: '#f7efe2' });
        stamp(ctx, 'CAUGHT', 540, 1520, 110, t, w(13, 'caught') + 0.55, PAL.navy, -0.08);
      } else {
        const gp = pop(t, w(14, 'life') - 0.15);
        ctx.save(); ctx.translate(540, 1150); ctx.scale(gp.sx, gp.sy);
        cel(ctx, rrP(-300, 120, 600, 90, 20), PAL.wood, PAL.woodS, -6, -6, 4.5);
        gavel(ctx, 40, -40, 1.6, -0.5 + Math.exp(-6 * Math.max(0, t - w(14, 'life'))) * Math.cos(14 * (t - w(14, 'life'))) * 0.3);
        ctx.restore();
        impactLines(ctx, 540, 1250, 120, t, w(14, 'life') - 0.05, 10, C.plum);
        big(ctx, 'LIFE', 540, 400, 200, t, w(14, 'life') - 0.15, { fill: '#f2c98a' });
        label(ctx, 'IN A U.S. PRISON', 540, 560, 56, t, w(14, 'us') - 0.15, PAL.paper);
      }
      vign(ctx, 0.3);
    } },

    // 9 END: back to the hook frame, the open question
    { s: P_[15].s, draw(ctx, t) {
      hookFrame(ctx, t - P_[15].s + 1.0, { look: [0.1, -0.2], hole: 1 });
      const a = pop(t, w(15, 'mile') - 0.15), b = pop(t, w(16, 'noticing') - 0.15);
      if (a.s > 0) { ctx.save(); ctx.translate(540, 330); ctx.scale(a.sx, a.sy); still(ctx, 'A MILE OF DIRT', 0, 0, 116, { fill: '#f7efe2' }); ctx.restore(); }
      if (b.s > 0) { ctx.save(); ctx.translate(540, 490); ctx.scale(b.sx, b.sy); still(ctx, 'NOBODY HEARD?', 0, 0, 116, { fill: '#f2c98a' }); ctx.restore(); }
      if (t > w(16, 'noticing') + 0.2) label(ctx, 'COMMENT BELOW', 540, 640, 52, t, w(16, 'noticing') + 0.2, PAL.paper);
    } },
  ];

  // transition: a curtain of falling soil drops from the top with anime speed streaks
  function dirtWipe(ctx, u, drawB) {
    const e = H.ease.inOut(H.clamp(u)), edge = -260 + e * (HH + 520);
    ctx.save(); ctx.beginPath(); ctx.rect(0, -10, W, edge + 10); ctx.clip(); drawB(); ctx.restore();
    ctx.save(); ctx.fillStyle = PAL.earthS; ctx.fillRect(0, edge - 150, W, 160);
    for (let x = -60; x < W + 120; x += 140) { const p = cloudP(x, edge + 10 + Math.sin(x * 0.02) * 24, 1.1); ctx.fillStyle = PAL.earth; ctx.fill(p); ol(ctx, p, 3.5, 'rgba(46,51,80,0.6)'); ctx.fill(p); }
    const r = H.rng(Math.floor(u * 30) + 9); ctx.strokeStyle = 'rgba(255,240,220,0.8)'; ctx.lineCap = 'round';
    for (let i = 0; i < 18; i++) { const x = r.range(0, W), y = edge - r.range(100, 320); ctx.lineWidth = r.range(3, 7); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - r.range(90, 240)); ctx.stroke(); }
    for (let i = 0; i < 16; i++) { ctx.fillStyle = PAL.soil; ctx.fill(ellP(r.range(0, W), edge + r.range(10, 160), r.range(5, 12), r.range(5, 12))); }
    ctx.restore();
  }
  const CUTS = scenes.slice(1).map((sc) => { const prev = P_.filter((p) => p.e <= sc.s + 0.01).pop(); return { t: (prev.e + sc.s) / 2 }; });
  const CUTW = 0.36;
  function explainer(ctx, W_, H_, t0) {
    const t = q15(t0);
    let i = 0; for (let j = 0; j < CUTS.length; j++) if (t >= CUTS[j].t - CUTW / 2) i = j + 1;
    const c = CUTS[i - 1];
    if (c && t < c.t + CUTW / 2) { scenes[i - 1].draw(ctx, t); dirtWipe(ctx, (t - (c.t - CUTW / 2)) / CUTW, () => scenes[i].draw(ctx, t)); }
    else scenes[i].draw(ctx, t);
  }
  function thumbnail(ctx) { scenes[0].draw(ctx, 1.2); }

  function scoreSound(k) {
    const pop_ = (at, f = 600, g = 0.5, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const hit = (at) => { k.play('thud', at, { f: 110, gain: 0.5 }); pop_(at, 500, 0.5, 0, false); };
    CUTS.forEach((c) => { k.noise(c.t - 0.2, { dur: 0.42, color: 'brown', filter: 'lowpass', f: [[0, 900], [0.42, 300]], q: 0.7, gain: 0.22, a: 0.06 }); });
    // hook: room hum, camera beep
    k.noise(0.0, { dur: 4.0, color: 'brown', filter: 'lowpass', f: 380, gain: 0.07, a: 0.05 });
    k.play('whoosh', 0.02, { dur: 0.45, gain: 0.2 }); k.play('ding', w(0, 'cameras') - 0.1, { f: 'A5', gain: 0.14 });
    // shower
    pop_(w(1, 'chapos') - 0.15, 560, 0.4); k.noise(w(1, 'shower') - 0.2, { dur: 1.2, color: 'white', filter: 'bandpass', f: 3000, q: 0.8, gain: 0.06, a: 0.1 }); hit(w(1, 'shower') - 0.15);
    // prison
    hit(w(2, 'july') - 0.15); k.play('stamp', w(2, 'toughest') - 0.15, { gain: 0.5 }); pop_(w(2, 'mexicos') - 0.15, 600, 0.35);
    // monitor
    k.play('whoosh', w(3, 'cameras') - 0.15, { dur: 0.4, gain: 0.18 }); pop_(w(3, 'saw') - 0.15, 620, 0.4); k.play('stamp', w(4, 'corner') - 0.1, { gain: 0.55 });
    // gone behind wall
    for (let i = 0; i < 4; i++) k.play('tick', w(5, 'stepped') + i * 0.25, { f: 320, gain: 0.12, minor: true });
    k.play('stamp', w(6, 'never') - 0.15, { gain: 0.5 });
    // shaft + tunnel
    k.play('whoosh', P_[7].s, { dur: 0.8, gain: 0.22 }); for (let i = 0; i < 6; i++) k.play('tick', w(7, 'ladder') + i * 0.16, { f: 1400, gain: 0.08, minor: true }); hit(w(7, 'three') - 0.15);
    k.noise(w(8, 'tunnel') - 0.15, { dur: 2.0, color: 'brown', filter: 'lowpass', f: 500, gain: 0.1, a: 0.3 }); hit(w(8, 'mile') - 0.15);
    // inside
    pop_(w(9, 'lights') - 0.15, 700, 0.4, 0.3); pop_(w(9, 'pipes') - 0.2, 520, 0.4, -0.3);
    k.noise(w(10, 'motorcycle') - 0.15, { dur: 2.4, color: 'pink', filter: 'bandpass', f: [[0, 180], [2.4, 320]], q: 1.5, gain: 0.12, a: 0.3 }); pop_(w(10, 'rails') - 0.15, 600, 0.35);
    // 18 minutes
    for (let i = 0; i < 10; i++) k.play('tick', w(11, 'guards') + i * 0.28, { f: 260, gain: 0.12, minor: true }); hit(w(11, 'eighteen') - 0.15);
    k.play('stamp', w(12, 'gone') - 0.15, { gain: 0.65 });
    // caught, life
    for (let i = 0; i < 6; i++) k.play('tick', w(13, 'six') + i * 0.1, { f: 900, gain: 0.1, minor: true }); k.play('stamp', w(13, 'caught') + 0.55, { gain: 0.5 });
    k.play('thud', w(14, 'life') - 0.05, { f: 80, gain: 0.6 }); pop_(w(14, 'us') - 0.15, 600, 0.35);
    // end
    pop_(w(15, 'mile') - 0.15, 600, 0.45, -0.2, false); pop_(w(16, 'noticing') - 0.15, 660, 0.45, 0.2, false); k.play('ding', w(16, 'noticing') + 0.4, { f: 'C5', gain: 0.22 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
