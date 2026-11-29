// ===== Kawaii Anime (serious muted winter palette: hazy grey-blue, river-delta green, mustard field, earth), vertical: "1971: why 93,000 surrendered in one afternoon" =====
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
  const P_ = [{"s": 0.25, "e": 3.76, "text": "Why did ninety-three thousand people surrender in one afternoon?", "words": [["why", 0.25], ["did", 0.45], ["ninetythree", 0.64], ["thousand", 1.36], ["people", 1.88], ["surrender", 2.27], ["in", 2.85], ["one", 2.98], ["afternoon", 3.18]]}, {"s": 4.33, "e": 7.28, "text": "In 1971, a crisis in East Pakistan", "words": [["in", 4.33], ["1971", 4.55], ["a", 4.98], ["crisis", 5.09], ["in", 5.75], ["east", 5.97], ["pakistan", 6.4]]}, {"s": 7.35, "e": 11.15, "text": "has pushed ten million refugees into India.", "words": [["has", 7.35], ["pushed", 7.66], ["ten", 8.3], ["million", 8.62], ["refugees", 9.36], ["into", 10.2], ["india", 10.62]]}, {"s": 11.55, "e": 15.07, "text": "India says it must act. Pakistan calls it interference.", "words": [["india", 11.55], ["says", 11.94], ["it", 12.25], ["must", 12.41], ["act", 12.72], ["pakistan", 12.96], ["calls", 13.58], ["it", 13.97], ["interference", 14.13]]}, {"s": 15.47, "e": 20.14, "text": "Thirteen days into the war, Indian and Bangladeshi forces reach Dhaka.", "words": [["thirteen", 15.47], ["days", 16.12], ["into", 16.44], ["the", 16.76], ["war", 17.0], ["indian", 17.24], ["and", 17.73], ["bangladeshi", 17.97], ["forces", 18.85], ["reach", 19.33], ["dhaka", 19.74]]}, {"s": 20.49, "e": 24.93, "text": "One Indian general counted twenty-six thousand Pakistani troops there.", "words": [["one", 20.49], ["indian", 20.71], ["general", 21.15], ["counted", 21.67], ["twentysix", 22.19], ["thousand", 22.86], ["pakistani", 23.45], ["troops", 24.12], ["there", 24.56]]}, {"s": 25.38, "e": 26.91, "text": "He had about three thousand.", "words": [["he", 25.38], ["had", 25.52], ["about", 25.72], ["three", 26.05], ["thousand", 26.38]]}, {"s": 27.34, "e": 29.63, "text": "He gave General Niazi thirty minutes.", "words": [["he", 27.34], ["gave", 27.49], ["general", 27.78], ["niazi", 28.3], ["thirty", 28.67], ["minutes", 29.11]]}, {"s": 30.01, "e": 30.74, "text": "Silence.", "words": [["silence", 30.01]]}, {"s": 31.09, "e": 32.59, "text": "\"I take it as accepted.\"", "words": [["i", 31.09], ["take", 31.18], ["it", 31.53], ["as", 31.71], ["accepted", 31.88]]}, {"s": 33.03, "e": 36.73, "text": "At a racecourse, Niazi signed and handed over his revolver.", "words": [["at", 33.03], ["a", 33.18], ["racecourse", 33.26], ["niazi", 34.03], ["signed", 34.42], ["and", 34.88], ["handed", 35.11], ["over", 35.57], ["his", 35.88], ["revolver", 36.11]]}, {"s": 37.11, "e": 38.53, "text": "Bangladesh was born.", "words": [["bangladesh", 37.11], ["was", 37.94], ["born", 38.19]]}, {"s": 38.92, "e": 40.73, "text": "Thirty minutes. Would you have signed?", "words": [["thirty", 38.92], ["minutes", 39.27], ["would", 39.68], ["you", 39.97], ["have", 40.14], ["signed", 40.38]]}];
  function sky(ctx, t, cols, seed, o = {}) {
    const g = ctx.createLinearGradient(0, 0, 0, HH);
    cols.forEach((c, i) => g.addColorStop(i / (cols.length - 1), c));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    const r = H.rng(seed);
    if (o.stars) { for (let i = 0; i < 40; i++) { const x = r.range(0, W), y = r.range(0, 800), k = 0.5 + 0.5 * Math.sin(t * r.range(1.5, 3) + i); ctx.fillStyle = `rgba(255,244,220,${0.25 + 0.5 * k})`; ctx.fill(ellP(x, y, 3, 3)); } }
    ctx.save(); ctx.globalAlpha = o.cloudA || 0.22; ctx.fillStyle = o.cloud || '#ffffff';
    for (let i = 0; i < 5; i++) { const s = r.range(1.2, 2.2), x = ((r.range(0, W + 500) + t * r.range(10, 22)) % (W + 500)) - 250, y = r.range(120, o.cloudMax || 900); ctx.fill(cloudP(x, y, s)); }
    ctx.restore();
  }
  function vign(ctx, a = 0.45) { H.vignette(ctx, W, HH, a, '30,28,48'); }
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
    if (o.buttons) for (let i = 0; i < 4; i++) cel(ctx, ellP(0, -320 + i * 42, 8, 8), PAL.gold, PAL.goldS, -1, -1, 3);
    if (arms === 'point') { arm(-1, 0.15); arm(1, -1.7, 150); }
    if (arms === 'hold') { arm(-1, -0.7, 130); arm(1, 0.7, 130); }
    if (arms === 'fold') { arm(-1, -1.2, 120); arm(1, 1.2, 120); }
    // head
    ctx.save(); ctx.translate(0, -500); ctx.rotate(o.tilt || 0);
    const hair = o.hair || PAL.hairD, hairS = o.hairS || H.rgba(H.mix(hair, '#000000', 0.25));
    if (o.hs === 'bob') cel(ctx, rrP(-118, -110, 236, 200, 100), hair, hairS, -8, -8, 4.5);
    cel(ctx, ellP(0, 10, 98, 94), skin, skinS, -10, -10, 4.5);
    if (o.hs === 'cap') {
      cel(ctx, rrP(-108, -96, 216, 70, 34), o.capCol || '#6b6458', '#544e44', -6, -6, 4.5);
      cel(ctx, ellP(30, -30, 110, 22, 0), o.capCol || '#6b6458', '#544e44', -4, -4, 4.5);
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
  // a figure seen from behind in a long dark coat (never a face), origin at the feet
  function speedLines(ctx, cx, cy, t, n = 28, col = '#fff4dc', r0 = 380, alpha = 0.45) {
    const r = H.rng(Math.floor(t * 15) + 5);
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.globalAlpha = alpha;
    for (let i = 0; i < n; i++) { const a = i / n * TAU + r() * 0.15, a0 = r0 + r() * 120, len = 140 + r() * 260; ctx.lineWidth = 3 + r() * 6; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * a0, cy + Math.sin(a) * a0); ctx.lineTo(cx + Math.cos(a) * (a0 + len), cy + Math.sin(a) * (a0 + len)); ctx.stroke(); }
    ctx.restore();
  }
  function stamp(ctx, str, x, y, size, t, t0, col = PAL.brick, rot = -0.12) {
    const u = t - t0; if (u < 0) return;
    const s = u < 0.12 ? 2.2 - (u / 0.12) * 1.2 : 1 + Math.exp(-14 * (u - 0.12)) * Math.sin(30 * (u - 0.12)) * 0.06;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.font = `700 ${size}px ${FONT}`; const tw = ctx.measureText(str).width + size * 0.7, th = size * 1.3;
    ctx.fillStyle = 'rgba(255,248,236,0.88)'; ctx.fill(rrP(-tw / 2, -th / 2, tw, th, 18));
    ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.stroke(rrP(-tw / 2, -th / 2, tw, th, 18));
    ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(str, 0, 4);
    ctx.restore();
  }
  function ground(ctx, y, col, colS) { ctx.fillStyle = col; ctx.fillRect(0, y, W, HH - y); ctx.fillStyle = colS; ctx.fillRect(0, y, W, 14); }
  // ---------- serious palette: dusk grey-blue, sand, khaki, lamp amber, earth (no neon) ----------
  const PAL = {
    coat: '#8a7d5c', coatS: '#6e6347', hairD: '#3a2f2a', skin: '#f6dcc6', skinS: '#dfb79c',
    paper: '#efe6cf', paperS: '#d3c6a6', brick: '#a5523f', brickS: '#7e3c2f',
    wood: '#7a553d', woodS: '#5c3f2d', woodL: '#9b7055', gold: '#d8b25a', goldS: '#ad8a3c',
    pine: '#4f5f4a', pineS: '#3c4a38', pineL: '#6b7d62', steel: '#5f7186', steelS: '#4a596b', steelL: '#8698ad',
    leather: '#7a5638', leatherS: '#5a3e28', metal: '#b9bdc4', metalS: '#8e939c', lamp: '#f2cf86',
    grey: '#7d8079', greyS: '#63665f', ink: '#2e3350', sea: '#5d7891', seaS: '#4a627a', seaD: '#34465a',
    sand: '#d9c39a', sandS: '#bfa67b', land: '#cdbb92', landS: '#b29f76', water: '#9db4c4',
  };
  const TXT = { fill: '#fff4dc', line: '#6a4a36' };
  const big = (ctx, s, x, y, size, t, t0, o = {}) => kWord(ctx, s, x, y, size, t, t0, 0.03, { outer: C.plum, ow: 0.1, lw: 0.17, track: size * 0.04, fill: TXT.fill, line: TXT.line, ...o });
  const still = (ctx, s, x, y, size, o = {}) => kText(ctx, s, x, y, size, { outer: C.plum, ow: 0.1, lw: 0.17, fill: TXT.fill, line: TXT.line, ...o });
  const label = (ctx, s, x, y, size, t, t0, fill = PAL.paper) => { const p = pop(t, t0); if (p.s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p.sx, p.sy); tag(ctx, 0, 0, s, fill, 1, size); ctx.restore(); };
  const numPop = (ctx, str, x, y, size, t, t0, o = {}) => { const n = pop(t, t0, 1.2); if (n.s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(n.sx, n.sy); kText(ctx, str, 0, 0, size, { fill: o.fill || TXT.fill, line: o.line || TXT.line, outer: C.plum, ow: 0.08, lw: 0.16 }); ctx.restore(); };
  const grow = (t, t0, d) => H.ease.out(H.clamp((t - t0) / d));
  const w = (i, word, n = 1) => { let k = 0; const f = P_[i].words.find((x) => x[0] === word && ++k === n); if (!f) throw new Error('no word ' + word); return f[1]; };
  const DURATION = P_[P_.length - 1].e + 1.0;

  // ---------- winter-1971 palette tweaks (hazy grey-blue sky, delta greens, mustard fields, earth) ----------
  Object.assign(PAL, { olive: '#6f7651', oliveS: '#585e3f', khaki: '#a28f62', khakiS: '#836f48', grass: '#8d9c72', grassS: '#74835c', haze: '#d7d8d2', river: '#8fa9b5' });
  const OFF_A = { hs: 'cap', capCol: '#585e3f', coat: PAL.olive, coatS: PAL.oliveS, pants: '#585e3f', buttons: true, tie: '#4b4f37', shirt: '#dcd6bf', iris: '#5b4636', hair: '#2b2a2e' };
  const OFF_B = { hs: 'cap', capCol: '#836f48', coat: PAL.khaki, coatS: PAL.khakiS, pants: '#836f48', buttons: true, tie: '#6b5a3a', shirt: '#e6dcc4', iris: '#4a3a30', hair: '#26242a' };

  // ---------- timing (from phrases.json) ----------
  const BEATS = [
    { id: 'hook', s: 0, e: P_[0].e, on: 'FULL FRAME at 0 s: Ramna racecourse, winter haze; the surrender table with the document and two officers, 30 MINUTES / TO DECIDE at full size; 93,000 pops on "ninety-three"' },
    { id: 'crisis', s: P_[1].s, e: P_[2].e, on: 'map of East Pakistan inside India; 1971 on "1971", EAST PAKISTAN tag, refugee arrows with little walkers into India, 10 MILLION on "ten million"' },
    { id: 'sides', s: P_[3].s, e: P_[3].e, on: 'split screen, equal halves: INDIA official "MUST ACT" / PAKISTAN official "INTERFERENCE"' },
    { id: 'march', s: P_[4].s, e: P_[4].e, on: 'map again: day counter 1 -> 13, arrows converge on DHAKA, INDIAN + BANGLADESHI FORCES tag' },
    { id: 'count', s: P_[5].s, e: P_[6].e, on: 'ONE GENERAL\'S COUNT: 72 khaki trooper icons = 26,000 in Dhaka vs 8 olive icons = 3,000' },
    { id: 'deadline', s: P_[7].s, e: P_[9].e, on: 'HQ room: stopwatch 30 MIN, GEN. NIAZI tag; "Silence" = "..." bubble + ticking; "accepted" = Jacob lifts the paper, ACCEPTED stamp' },
    { id: 'sign', s: P_[10].s, e: P_[10].e, on: 'racecourse table: RAMNA RACECOURSE, 16 DEC 1971, signature writes on "signed", revolver slides across on "revolver"' },
    { id: 'born', s: P_[11].s, e: P_[11].e, on: 'dawn over green delta fields, Bangladesh flag rises, BANGLADESH' },
    { id: 'end', s: P_[12].s, e: P_[12].e, on: 'loop back to the hook table + stopwatch, WOULD YOU / HAVE SIGNED?, COMMENT BELOW' },
  ];

  // ---------- map (East Pakistan / Bangladesh region) ----------
  const mx = (lon) => 40 + (lon - 86) * 125, my = (lat) => 600 + (27 - lat) * 125;
  const EP = [[88.05, 24.4], [88.6, 25.2], [88.25, 25.9], [88.6, 26.4], [89.8, 26.0], [90.6, 25.2], [92.0, 25.1], [92.45, 24.2], [91.6, 23.0], [91.9, 22.6], [92.3, 21.4], [92.05, 20.8], [91.4, 22.4], [90.5, 21.9], [89.0, 21.75], [88.75, 22.6], [88.55, 23.6]];
  const SEA = [[86, 21.7], [87.3, 21.6], [88.2, 21.6], [89.0, 21.75], [90.5, 21.9], [91.4, 22.4], [92.05, 20.8], [92.4, 20.3], [93.5, 19.4], [94.5, 18.6], [94.5, 16], [86, 16]];
  const DHAKA = [mx(90.4), my(23.8)];
  const polyP = (pts, r = 10) => roundPoly(pts.map(([lo, la]) => [mx(lo), my(la)]), r);
  let _mapCache = null;
  function mapBase(ctx, t) {
    if (!_mapCache) {
      const c = H.layer(W, HH), g = c.getContext('2d');
      g.fillStyle = '#d6cfb8'; g.fillRect(0, 0, W, HH);
      // faint parchment fibres
      const r = H.rng(71); g.globalAlpha = 0.18; for (let i = 0; i < 260; i++) { g.fillStyle = r.chance(0.5) ? '#bfb69c' : '#ece5d0'; g.fill(ellP(r.range(0, W), r.range(0, HH), r.range(20, 70), r.range(3, 8), r.range(0, 3))); } g.globalAlpha = 1;
      // India land
      cel(g, rrP(-20, my(28.2), W + 40, my(16) - my(28.2), 0), '#cbbf98', '#b6aa82', -6, -6, 0);
      // sea
      cel(g, polyP(SEA, 30), '#9db4c0', '#86a0ae', -8, -8, 5);
      // sea waves
      g.save(); g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 5; g.lineCap = 'round';
      for (let i = 0; i < 6; i++) { const y = my(20.6) + i * 60, x0 = 120 + (i % 2) * 140; g.beginPath(); for (let x = x0; x < x0 + 520; x += 90) { g.moveTo(x, y); g.quadraticCurveTo(x + 22, y - 12, x + 44, y); } g.stroke(); }
      g.restore();
      // rivers (simplified Ganges/Padma + Brahmaputra/Jamuna + Meghna)
      g.save(); g.strokeStyle = '#8fa9b5'; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 9;
      g.beginPath(); g.moveTo(mx(86.2), my(25.3)); g.quadraticCurveTo(mx(88), my(24.9), mx(88.7), my(24.1)); g.quadraticCurveTo(mx(89.6), my(23.6), mx(90.6), my(23.2)); g.lineTo(mx(90.7), my(22.2)); g.stroke();
      g.beginPath(); g.moveTo(mx(89.8), my(26.6)); g.quadraticCurveTo(mx(89.7), my(25.0), mx(89.8), my(23.8)); g.stroke();
      g.beginPath(); g.moveTo(mx(91.8), my(24.9)); g.quadraticCurveTo(mx(91.0), my(24.0), mx(90.7), my(23.2)); g.stroke();
      g.restore();
      _mapCache = c;
    }
    ctx.drawImage(_mapCache, 0, 0);
  }
  function eastPak(ctx, t, glow = 0) {
    const p = polyP(EP, 12);
    cel(ctx, p, '#a7b48a', '#8e9b72', -8, -8, 5.5);
    if (glow > 0) { const k = 0.5 + 0.5 * Math.sin(t * 5); ctx.save(); ctx.strokeStyle = `rgba(216,178,90,${glow * (0.5 + 0.4 * k)})`; ctx.lineWidth = 12; ctx.lineJoin = 'round'; ctx.stroke(p); ctx.restore(); }
  }
  function cityDot(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const k = (t * 1.4) % 1; ctx.strokeStyle = PAL.brick; ctx.globalAlpha = 1 - k; ctx.lineWidth = 6; ctx.stroke(ellP(0, 0, 22 + k * 40, 22 + k * 40)); ctx.globalAlpha = 1; cel(ctx, starP(0, 0, 26), PAL.brick, PAL.brickS, -2, -2, 4); ctx.restore(); }
  function walker(ctx, x, y, s, ph, col) { // tiny refugee figure with a bundle (simple, non-graphic)
    ctx.save(); ctx.translate(x, y + Math.abs(Math.sin(ph * TAU)) * -3); ctx.scale(s, s);
    cel(ctx, rrP(-9, -34, 18, 34, 8), col, H.rgba(H.mix(col, C.plum, 0.3)), -2, -2, 3);
    cel(ctx, ellP(0, -44, 10, 10), PAL.skin, PAL.skinS, -2, -2, 3);
    cel(ctx, ellP(9, -38, 9, 8), '#d9c39a', '#bfa67b', -1, -1, 3);
    ctx.restore();
  }
  function dashArrow(ctx, p0, p1, bend, prog, col, wd = 10) {
    if (prog <= 0) return null;
    const m = [(p0[0] + p1[0]) / 2 + bend[0], (p0[1] + p1[1]) / 2 + bend[1]];
    const pts = bez(p0, m, m, p1, 50);
    const L = plen(pts) * prog;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.lineCap = 'round'; ctx.setLineDash([26, 18]);
    ctx.beginPath(); let acc = 0; ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc + l > L) { const u = (L - acc) / l; ctx.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u); break; } ctx.lineTo(pts[i][0], pts[i][1]); acc += l; }
    ctx.stroke(); ctx.restore();
    const [x, y, a] = along(pts, L), s = 26;
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); cel(ctx, roundPoly([[s, 0], [-s * 0.7, -s * 0.9], [-s * 0.7, s * 0.9]], s * 0.25), col, H.rgba(H.mix(col, C.plum, 0.3)), -2, -2, 4); ctx.restore();
    return pts;
  }

  // ---------- racecourse + table ----------
  let _raceCache = null;
  function racecourse(ctx, t) {
    if (!_raceCache) {
      const c = H.layer(W, HH), g = c.getContext('2d');
      const gr = g.createLinearGradient(0, 0, 0, 1000); gr.addColorStop(0, '#9fb0c0'); gr.addColorStop(0.6, '#cfd3cf'); gr.addColorStop(1, '#e6ddc8'); g.fillStyle = gr; g.fillRect(0, 0, W, 1000);
      // pale winter sun
      const sg = g.createRadialGradient(800, 560, 10, 800, 560, 260); sg.addColorStop(0, 'rgba(255,240,205,0.9)'); sg.addColorStop(0.3, 'rgba(255,236,200,0.45)'); sg.addColorStop(1, 'rgba(255,236,200,0)'); g.fillStyle = sg; g.fillRect(0, 0, W, 1000);
      cel(g, ellP(800, 560, 58, 58), '#fff2d6', '#f0dfba', -6, -6, 0);
      // tree line (soft, outlined blobs)
      const r = H.rng(5);
      for (let i = 0; i < 14; i++) { const x = i * 84 - 20 + r.range(-10, 10), y = 880 + r.range(-20, 10), s = r.range(0.8, 1.15); cel(g, cloudP(x, y, s * 0.9), '#7f8f78', '#6a7a64', -6, -6, 4); }
      g.fillStyle = '#6a7a64'; g.fillRect(0, 900, W, 60);
      // grass field
      const gg = g.createLinearGradient(0, 940, 0, HH); gg.addColorStop(0, '#9aa880'); gg.addColorStop(1, '#7c8b62'); g.fillStyle = gg; g.fillRect(0, 940, W, HH - 940);
      // distant crowd (simple heads + shoulders, muted)
      const cr = H.rng(9), cols = ['#5d6470', '#7a6a58', '#e6dcc4', '#8a7d5c', '#4f5f4a', '#a28f62'];
      for (let row = 0; row < 3; row++) for (let i = 0; i < 26; i++) { const x = i * 44 + (row % 2) * 22 - 10 + cr.range(-6, 6), y = 985 + row * 26; g.fillStyle = cols[cr.int(0, 5)]; g.fill(rrP(x - 15, y - 6, 30, 34, 12)); g.fillStyle = '#4a3a30'; g.fill(ellP(x, y - 14, 10, 11)); }
      // white racecourse rail
      g.save(); g.strokeStyle = C.plum; g.lineWidth = 14; g.beginPath(); g.moveTo(0, 1060); g.lineTo(W, 1060); g.stroke(); g.strokeStyle = '#f5efe2'; g.lineWidth = 8; g.stroke();
      for (let x = 20; x < W; x += 90) { g.strokeStyle = C.plum; g.lineWidth = 12; g.beginPath(); g.moveTo(x, 1060); g.lineTo(x, 1110); g.stroke(); g.strokeStyle = '#f5efe2'; g.lineWidth = 6; g.stroke(); }
      g.restore();
      _raceCache = c;
    }
    ctx.drawImage(_raceCache, 0, 0);
    // drifting haze
    ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 3; i++) ctx.fill(cloudP(((i * 420 + t * 14) % (W + 500)) - 250, 260 + i * 170, 1.9)); ctx.restore();
  }
  function tableFront(ctx, cx, y, wd) { // table top seen slightly from above + cloth front
    const top = new Path2D(); top.moveTo(cx - wd / 2 + 40, y); top.lineTo(cx + wd / 2 - 40, y); top.lineTo(cx + wd / 2, y + 110); top.lineTo(cx - wd / 2, y + 110); top.closePath();
    cel(ctx, top, PAL.woodL, PAL.wood, -6, -6, 5);
    cel(ctx, rrP(cx - wd / 2, y + 106, wd, 300, 10), PAL.wood, PAL.woodS, -8, -6, 5);
    ctx.save(); ctx.strokeStyle = 'rgba(40,26,16,0.35)'; ctx.lineWidth = 5; for (let i = 1; i < 6; i++) { const x = cx - wd / 2 + i * wd / 6; ctx.beginPath(); ctx.moveTo(x, y + 130); ctx.lineTo(x, y + 390); ctx.stroke(); } ctx.restore();
  }
  // paper lying on the table top (y squashed for perspective)
  function docFlat(ctx, x, y, s, sig = 0) {
    ctx.save(); ctx.translate(x, y); ctx.transform(1, 0, -0.08, 0.42, 0, 0); ctx.scale(s, s);
    cel(ctx, rrP(-170, -120, 340, 240, 8), '#f6f0de', '#ddd3b8', -6, -6, 4.5);
    ctx.fillStyle = PAL.ink; ctx.fillRect(-120, -88, 240, 16);
    ctx.fillStyle = '#b8ad98'; for (let i = 0; i < 6; i++) ctx.fillRect(-130, -50 + i * 22, i === 5 ? 140 : 260, 8);
    if (sig > 0) { ctx.save(); ctx.strokeStyle = '#2e3a6a'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); const n = Math.floor(40 * sig); for (let i = 0; i <= n; i++) { const u = i / 40, px = 20 + u * 120, py = 92 + Math.sin(u * 26) * 10 - u * 6; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); }
    ctx.restore();
  }
  function pen(ctx, x, y, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); cel(ctx, rrP(-8, -70, 16, 90, 7), '#2b2f3e', '#1f2230', -2, -2, 3.5); cel(ctx, roundPoly([[-7, 18], [7, 18], [0, 36]], 3), PAL.gold, PAL.goldS, -1, -1, 3); ctx.restore(); }
  function revolver(ctx, x, y, s, rot) { // flat, toy-like silhouette, no violence
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    cel(ctx, rrP(-10, -14, 110, 22, 8), PAL.metal, PAL.metalS, -2, -2, 4);
    cel(ctx, ellP(-14, -2, 26, 22), PAL.metal, PAL.metalS, -3, -3, 4);
    const g = new Path2D(); g.moveTo(-36, 4); g.lineTo(-20, 8); g.lineTo(-30, 70); g.quadraticCurveTo(-56, 74, -62, 60); g.closePath(); cel(ctx, g, PAL.wood, PAL.woodS, -2, -2, 4);
    ctx.restore();
  }
  function tableScene(ctx, t, o = {}) {
    racecourse(ctx, t);
    // officers behind the table (generic, serious)
    person(ctx, 255, 1560, 1.02, { ...OFF_A, brows: 'stern', look: [0.5, 0.3], mouth: 'flat' });
    person(ctx, 825, 1560, 1.02, { ...OFF_B, flip: -1, brows: 'worried', look: [-0.4, 0.5], mouth: 'flat', eyes: o.eyesB || 'normal' });
    tableFront(ctx, 540, 1300, 900);
    docFlat(ctx, 540, 1362, 1.15, o.sig || 0);
    if (o.pen !== false) pen(ctx, 690, 1350, 0.9);
    if (o.rev) revolver(ctx, o.rev[0], o.rev[1], 0.9, -0.1);
  }
  function stopwatch(ctx, x, y, s, frac, t) { // frac = fraction of 30 min left (1 = full)
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-26, -170, 52, 40, 10), PAL.metal, PAL.metalS, -3, -3, 4.5);
    cel(ctx, ellP(0, -178, 40, 16), PAL.metal, PAL.metalS, -3, -3, 4.5);
    cel(ctx, ellP(0, 0, 140, 140), PAL.metal, PAL.metalS, -8, -8, 5.5);
    cel(ctx, ellP(0, 0, 116, 116), '#fbf6ea', '#e5dcc6', -6, -6, 4);
    // remaining-time wedge
    if (frac > 0) { ctx.save(); ctx.fillStyle = 'rgba(165,82,63,0.28)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 104, -Math.PI / 2, -Math.PI / 2 + TAU * frac * 0.5); ctx.closePath(); ctx.fill(); ctx.restore(); }
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.lineWidth = i % 3 ? 4 : 8; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 92, Math.sin(a) * 92); ctx.lineTo(Math.cos(a) * 106, Math.sin(a) * 106); ctx.stroke(); } ctx.restore();
    const a = -Math.PI / 2 + TAU * frac * 0.5;
    ctx.save(); ctx.strokeStyle = PAL.brick; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 88, Math.sin(a) * 88); ctx.stroke(); ctx.restore();
    cel(ctx, ellP(0, 0, 14, 14), C.plum, C.dark, -1, -1, 0);
    shine(ctx, -60, -64, 26, 12, -0.7, 0.6);
    ctx.restore();
  }
  function trooper(ctx, x, y, s, col, colS) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-20, -40, 40, 52, 16), col, colS, -3, -3, 3.5);
    cel(ctx, ellP(0, -54, 16, 16), PAL.skin, PAL.skinS, -2, -2, 3.5);
    cel(ctx, ellP(0, -62, 21, 11), colS, H.rgba(H.mix(colS, C.plum, 0.3)), -2, -2, 3.5);
    ctx.restore();
  }
  function room(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#a9a693'); g.addColorStop(1, '#8a8573'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    ctx.fillStyle = '#7d7866'; ctx.fillRect(0, 1180, W, 30);
    cel(ctx, rrP(90, 760, 300, 360, 14), '#c8d2d6', '#aebcc2', -4, -4, 5);
    ctx.save(); ctx.strokeStyle = PAL.woodL; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(240, 760); ctx.lineTo(240, 1120); ctx.moveTo(90, 940); ctx.lineTo(390, 940); ctx.stroke(); ctx.restore();
    // ceiling fan blur + lamp glow
    const lg = ctx.createRadialGradient(540, 1250, 20, 540, 1250, 760); lg.addColorStop(0, 'rgba(242,207,134,0.32)'); lg.addColorStop(1, 'rgba(242,207,134,0)'); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, HH);
  }
  function flag(ctx, x, y, s, wave, t) { // Bangladesh flag: bottle green field, red disc slightly toward the hoist
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const fw = 300, fh = 180, p = new Path2D(); const n = 16;
    p.moveTo(0, 0); for (let i = 1; i <= n; i++) { const u = i / n; p.lineTo(u * fw, Math.sin(u * 5 - t * 4) * 10 * u * wave); }
    for (let i = n; i >= 0; i--) { const u = i / n; p.lineTo(u * fw, fh + Math.sin(u * 5 - t * 4) * 10 * u * wave); } p.closePath();
    cel(ctx, p, '#2f6b4f', '#265a42', -4, -4, 4.5);
    const dx = fw * 0.45, dy = fh / 2 + Math.sin(0.45 * 5 - t * 4) * 10 * 0.45 * wave;
    ctx.save(); ctx.clip(p); cel(ctx, ellP(dx, dy, fh * 0.33, fh * 0.33), '#c8483e', '#a83a32', -3, -3, 3.5); ctx.restore();
    ctx.restore();
  }

  // ---------- scenes ----------
  const scenes = [
    // 0 HOOK: finished frame at t=0 (table, document, two officers, racecourse) + 30 MINUTES / TO DECIDE
    { s: 0, draw(ctx, t) {
      const push = 1.12 + 0.07 * H.clamp(t / 4.4);
      ctx.save(); ctx.translate(540, 1330); ctx.scale(push, push); ctx.rotate(Math.sin(t * 0.9) * 0.004); ctx.translate(-540, -1330);
      tableScene(ctx, t, {});
      ctx.restore();
      stopwatch(ctx, 905, 700, 0.62, 1 - H.clamp(t / 4.5) * 0.15, t);
      ctx.save(); ctx.translate(540, 300); ctx.rotate(Math.sin(t * 2.1) * 0.01);
      still(ctx, '30 MINUTES', 0, 0, 128, { fill: '#ffe2a6' });
      still(ctx, 'TO DECIDE', 0, 150, 120);
      ctx.restore();
      numPop(ctx, '93,000', 400, 700, 150, t, w(0, 'ninetythree') - 0.15, { rot: -0.05 });
      label(ctx, 'IN ONE AFTERNOON', 400, 820, 50, t, w(0, 'one') - 0.15, PAL.paper);
      vign(ctx, 0.38);
    } },

    // 1 CRISIS: map, 1971, refugees into India
    { s: P_[1].s, draw(ctx, t) {
      const lt = t - P_[1].s, z = 1 + 0.06 * H.clamp(lt / 7);
      ctx.save(); ctx.translate(DHAKA[0], DHAKA[1]); ctx.scale(z, z); ctx.translate(-DHAKA[0], -DHAKA[1]);
      mapBase(ctx, t);
      eastPak(ctx, t, H.smooth(w(1, 'east') - 0.2, w(1, 'east') + 0.2, t));
      const rp = grow(t, w(2, 'pushed') - 0.2, 1.6);
      const routes = [[[mx(89.0), my(23.6)], [mx(86.9), my(23.3)], [0, -60]], [[mx(90.3), my(25.3)], [mx(90.2), my(26.8)], [-60, 0]], [[mx(91.4), my(24.4)], [mx(92.9), my(23.9)], [0, -50]], [[mx(89.4), my(24.6)], [mx(87.6), my(25.6)], [20, -40]]];
      routes.forEach(([a, b, bd], i) => { const pts = dashArrow(ctx, a, b, bd, rp, '#7e3c2f', 9); if (pts && rp > 0.2) for (let k = 0; k < 4; k++) { const u = ((lt * 0.18 + k / 4 + i * 0.13) % 1) * rp; const [x, y] = along(pts, plen(pts) * u); walker(ctx, x, y - 6, 1.0, lt * 1.6 + k, ['#8a7d5c', '#5d6470', '#a5523f', '#4f5f4a'][k]); } });
      ctx.restore();
      label(ctx, 'EAST PAKISTAN', mx(90.1), my(22.95), 50, t, w(1, 'east') - 0.15, '#e9f0d8');
      label(ctx, 'INDIA', mx(87.1), my(24.9), 56, t, w(2, 'india') - 0.2, PAL.paper);
      label(ctx, 'INDIA', mx(92.6), my(25.6), 44, t, w(2, 'india') - 0.1, PAL.paper);
      big(ctx, '1971', 540, 360, 150, t, w(1, '1971') - 0.15);
      numPop(ctx, '10 MILLION', 540, 1600, 120, t, w(2, 'ten') - 0.15, { fill: '#ffe2a6' });
      label(ctx, 'REFUGEES', 540, 1700, 52, t, w(2, 'refugees') - 0.15, '#f0c9cf');
      vign(ctx, 0.3);
    } },

    // 2 SIDES: equal split, each side's stated reason
    { s: P_[3].s, draw(ctx, t) {
      ctx.fillStyle = '#c9d2c4'; ctx.fillRect(0, 0, W, HH / 2); ctx.fillStyle = '#d8ccb6'; ctx.fillRect(0, HH / 2, W, HH / 2);
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.25)'; const r = H.rng(22); for (let i = 0; i < 40; i++) ctx.fill(ellP(r.range(0, W), r.range(0, HH), 8, 8)); ctx.restore();
      ctx.fillStyle = C.plum; ctx.fillRect(0, HH / 2 - 7, W, 14);
      const lt = t - P_[3].s, sl = H.ease.out(H.clamp(lt / 0.35));
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, HH / 2 - 7); ctx.clip();
      person(ctx, 300 - (1 - sl) * 300, 1060, 0.95, { ...OFF_A, hs: 'side', coat: '#e6dcc4', coatS: '#cbbfa3', tie: null, buttons: false, shirt: '#f3ecdc', brows: 'stern', mouth: 'flat', look: [0.6, 0] });
      ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(0, HH / 2 + 7, W, HH / 2); ctx.clip();
      person(ctx, 780 + (1 - sl) * 300, 1980, 0.95, { ...OFF_B, flip: -1, hs: 'side', coat: '#5d6470', coatS: '#4a505a', tie: '#3f4048', buttons: false, brows: 'stern', mouth: 'flat', look: [-0.6, 0] });
      ctx.restore();
      label(ctx, 'INDIA', 300, 300, 64, t, w(3, 'india') - 0.15, '#e9f0d8');
      const b1 = pop(t, w(3, 'must') - 0.2); if (b1.s > 0) { ctx.save(); ctx.translate(730, 600); ctx.scale(b1.sx, b1.sy); bubble(ctx, 0, 0, 470, 200, [-200, 160]); kText(ctx, 'MUST ACT', 0, 22, 84, { fill: TXT.fill, line: TXT.line, outer: C.plum, ow: 0.08, lw: 0.16 }); ctx.restore(); }
      label(ctx, 'PAKISTAN', 780, 1260, 64, t, w(3, 'pakistan') - 0.15, '#efe0c4');
      const b2 = pop(t, w(3, 'interference') - 0.2); if (b2.s > 0) { ctx.save(); ctx.translate(380, 1560); ctx.scale(b2.sx, b2.sy); bubble(ctx, 0, 0, 580, 200, [220, 160]); kText(ctx, 'INTERFERENCE', 0, 22, 74, { fill: TXT.fill, line: TXT.line, outer: C.plum, ow: 0.08, lw: 0.16 }); ctx.restore(); }
      vign(ctx, 0.3);
    } },

    // 3 MARCH: day counter and converging arrows on Dhaka
    { s: P_[4].s, draw(ctx, t) {
      const lt = t - P_[4].s, z = 1 + 0.22 * H.smooth(w(4, 'reach') - 0.6, w(4, 'dhaka') + 0.2, t);
      ctx.save(); ctx.translate(DHAKA[0], DHAKA[1]); ctx.scale(z, z); ctx.translate(-DHAKA[0], -DHAKA[1]);
      mapBase(ctx, t); eastPak(ctx, t, 0);
      const ap = grow(t, w(4, 'indian') - 0.25, 2.2);
      const from = [[mx(88.1), my(23.1), [0, 40]], [mx(89.0), my(25.9), [-40, 0]], [mx(91.3), my(25.2), [30, -10]], [mx(91.9), my(23.3), [10, 40]]];
      from.forEach(([x, y, bd]) => dashArrow(ctx, [x, y], [DHAKA[0] + (x - DHAKA[0]) * 0.14, DHAKA[1] + (y - DHAKA[1]) * 0.14], bd, ap, '#4b5a3a', 11));
      if (t > w(4, 'dhaka') - 0.25) cityDot(ctx, DHAKA[0], DHAKA[1], 1.2, t);
      ctx.restore();
      const day = Math.min(13, Math.max(1, Math.floor(1 + 12 * H.clamp((t - (w(4, 'thirteen') - 0.15)) / 0.9))));
      if (t > w(4, 'thirteen') - 0.15) { const p = pop(t, w(4, 'thirteen') - 0.15, 1.2); ctx.save(); ctx.translate(540, 360); ctx.scale(p.sx, p.sy); kText(ctx, `DAY ${day}`, 0, 0, 150, { fill: day === 13 ? '#ffe2a6' : TXT.fill, line: TXT.line, outer: C.plum, ow: 0.08, lw: 0.16 }); ctx.restore(); }
      label(ctx, 'INDIAN + BANGLADESHI', 540, 1580, 56, t, w(4, 'indian') - 0.15, '#e9f0d8');
      label(ctx, 'FORCES', 540, 1680, 52, t, w(4, 'forces') - 0.15, '#e9f0d8');
      if (t > w(4, 'dhaka') - 0.2) numPop(ctx, 'DHAKA', DHAKA[0] + 10, DHAKA[1] - 110, 96, t, w(4, 'dhaka') - 0.2, { fill: '#ffe2a6' });
      vign(ctx, 0.3);
    } },

    // 4 COUNT: 26,000 vs 3,000 (one general's count)
    { s: P_[5].s, draw(ctx, t) {
      const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#7f8ea0'); g.addColorStop(1, '#c4bfae'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
      // city silhouette
      const r = H.rng(41); ctx.save(); for (let i = 0; i < 12; i++) { const bw = r.range(70, 120), bh = r.range(140, 330), x = i * 92 - 20; cel(ctx, rrP(x, 1720 - bh, bw, bh + 200, 6), '#8b8a82', '#76756e', -4, -4, 4); ctx.fillStyle = 'rgba(242,207,134,0.55)'; for (let k = 0; k < 4; k++) ctx.fillRect(x + 16 + (k % 2) * 34, 1740 - bh + Math.floor(k / 2) * 50, 16, 22); } ctx.restore();
      label(ctx, "ONE GENERAL'S COUNT", 540, 300, 54, t, w(5, 'counted') - 0.2, PAL.paper);
      // left block: 72 troopers (26,000)
      const t0 = w(5, 'twentysix') - 0.15;
      for (let j = 0; j < 9; j++) for (let i = 0; i < 8; i++) { const k = j * 8 + i, p = pop(t, t0 + k * 0.012); if (p.s <= 0) continue; ctx.save(); ctx.translate(70 + i * 62, 700 + j * 88); ctx.scale(p.sx, p.sy); trooper(ctx, 0, 0, 0.95, PAL.khaki, PAL.khakiS); ctx.restore(); }
      numPop(ctx, '26,000', 290, 560, 120, t, t0, { fill: TXT.fill });
      label(ctx, 'PAKISTANI TROOPS', 290, 1560, 44, t, w(5, 'pakistani') - 0.15, '#efe0c4');
      // right block: 8 troopers (3,000)
      const t1 = w(6, 'three') - 0.15;
      for (let i = 0; i < 8; i++) { const p = pop(t, t1 + i * 0.03); if (p.s <= 0) continue; ctx.save(); ctx.translate(745 + (i % 4) * 66, 1140 + Math.floor(i / 4) * 88); ctx.scale(p.sx, p.sy); trooper(ctx, 0, 0, 0.95, PAL.olive, PAL.oliveS); ctx.restore(); }
      numPop(ctx, '3,000', 845, 1000, 120, t, t1, { fill: '#ffe2a6' });
      label(ctx, 'INDIAN TROOPS', 845, 1400, 44, t, w(6, 'three'), '#e9f0d8');
      if (t > t1 + 0.3) { ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 8; ctx.setLineDash([18, 14]); ctx.beginPath(); ctx.moveTo(620, 640); ctx.lineTo(620, 1520); ctx.stroke(); ctx.restore(); }
      vign(ctx, 0.35);
    } },

    // 5 DEADLINE: 30 minutes, silence, "I take it as accepted"
    { s: P_[7].s, draw(ctx, t) {
      room(ctx, t);
      const up = t > w(9, 'i') - 0.2;
      person(ctx, 270, 1640, 1.05, { ...OFF_A, arms: up ? 'point' : 'down', brows: 'stern', look: [0.6, 0.2], mouth: 'flat' });
      person(ctx, 820, 1640, 1.05, { ...OFF_B, flip: -1, brows: 'worried', look: [-0.3, 0.7], mouth: t > P_[8].s - 0.2 ? 'wobble' : 'flat' });
      cel(ctx, rrP(60, 1380, 960, 56, 14), PAL.wood, PAL.woodS, -4, -6, 4.5);
      cel(ctx, rrP(90, 1436, 900, 300, 0), PAL.woodS, '#4a3324', -4, -4, 4.5);
      if (!up) { ctx.save(); ctx.translate(540, 1360); ctx.rotate(-0.04); cel(ctx, rrP(-110, -30, 220, 46, 6), '#f6f0de', '#ddd3b8', -3, -3, 4); ctx.restore(); }
      else { const lp = pop(t, w(9, 'i') - 0.2); ctx.save(); ctx.translate(270 + 231 * 1.05, 1640 - 389 * 1.05 - 120); ctx.rotate(0.05); ctx.scale(lp.sx, lp.sy); cel(ctx, rrP(-110, -150, 220, 300, 8), '#f6f0de', '#ddd3b8', -6, -6, 4.5); ctx.fillStyle = PAL.ink; ctx.fillRect(-80, -120, 160, 14); ctx.fillStyle = '#b8ad98'; for (let i = 0; i < 6; i++) ctx.fillRect(-85, -80 + i * 30, 170, 8); ctx.restore(); speedLines(ctx, 501, 1100, t, 22, '#fff4dc', 330, 0.4); }
      const frac = 1 - H.clamp((t - (w(7, 'thirty') - 0.15)) / 4.0) * 0.999;
      const sp = pop(t, w(7, 'thirty') - 0.15); if (sp.s > 0) { ctx.save(); ctx.translate(540, 640); ctx.scale(sp.sx, sp.sy); stopwatch(ctx, 0, 0, 1.15, frac, t); ctx.restore(); }
      big(ctx, '30 MINUTES', 540, 300, 120, t, w(7, 'thirty') - 0.15, { fill: '#ffe2a6' });
      label(ctx, 'GEN. NIAZI', 820, 960, 50, t, w(7, 'niazi') - 0.2, '#efe0c4');
      if (t < P_[9].s - 0.2) label(ctx, 'GEN. JACOB', 270, 960, 50, t, w(7, 'gave') - 0.15, '#e9f0d8');
      if (t > P_[8].s - 0.15 && t < P_[9].s) { const p = pop(t, P_[8].s - 0.15); ctx.save(); ctx.translate(860, 820); ctx.scale(p.sx * 0.85, p.sy * 0.85); bubble(ctx, 0, 0, 260, 130, [-20, 150]); for (let i = 0; i < 3; i++) { ctx.fillStyle = C.plum; ctx.fill(ellP(-60 + i * 60, 0, 14, 14)); } ctx.restore(); kana(ctx, 'tick... tick...', 240, 860, 52, -0.06, pop(t, P_[8].s).s, '#fff4dc'); }
      if (t > w(9, 'accepted') - 0.15) stamp(ctx, 'ACCEPTED', 640, 1560, 104, t, w(9, 'accepted') - 0.15, PAL.brick, -0.1);
      vign(ctx, 0.42);
    } },

    // 6 SIGN: racecourse, 16 Dec 1971, signature + revolver
    { s: P_[10].s, draw(ctx, t) {
      const lt = t - P_[10].s, z = 1.0 + 0.1 * H.clamp(lt / 3.7);
      const sig = H.clamp((t - (w(10, 'signed') - 0.15)) / 0.6);
      const rv = grow(t, w(10, 'revolver') - 0.35, 0.5);
      ctx.save(); ctx.translate(540, 1350); ctx.scale(z, z); ctx.translate(-540, -1350);
      tableScene(ctx, t, { sig, pen: sig < 1, rev: t > w(10, 'handed') - 0.2 ? [H.lerp(820, 600, rv), 1330] : null });
      ctx.restore();
      big(ctx, '16 DEC 1971', 540, 300, 120, t, P_[10].s - 0.05);
      label(ctx, 'RAMNA RACECOURSE', 540, 440, 54, t, w(10, 'racecourse') - 0.15, PAL.paper);
      label(ctx, 'SIGNED', 330, 1500, 56, t, w(10, 'signed') - 0.1, '#efe0c4');
      label(ctx, 'REVOLVER', 760, 1500, 52, t, w(10, 'revolver') - 0.1, PAL.paper);
      vign(ctx, 0.36);
    } },

    // 7 BORN: dawn over the delta, Bangladesh flag rises
    { s: P_[11].s, draw(ctx, t) {
      const lt = t - P_[11].s;
      const g = ctx.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, '#8fa2b6'); g.addColorStop(0.7, '#e8d2b0'); g.addColorStop(1, '#f2dcb4'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1200);
      cel(ctx, ellP(540, 1150, 150, 150), '#fbe3b0', '#f3d29a', -8, -8, 0);
      const fg = ctx.createLinearGradient(0, 1150, 0, HH); fg.addColorStop(0, '#9fb07c'); fg.addColorStop(1, '#6f8250'); ctx.fillStyle = fg; ctx.fillRect(0, 1150, W, HH);
      ctx.save(); ctx.strokeStyle = 'rgba(214,190,90,0.6)'; ctx.lineWidth = 10; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(540, 1160); ctx.lineTo(-600 + i * 280, HH); ctx.stroke(); } ctx.restore();
      ctx.fillStyle = PAL.river; ctx.beginPath(); ctx.moveTo(0, 1330); ctx.quadraticCurveTo(540, 1250, W, 1360); ctx.lineTo(W, 1400); ctx.quadraticCurveTo(540, 1300, 0, 1380); ctx.fill();
      cel(ctx, rrP(300, 620, 18, 1060, 8), PAL.metal, PAL.metalS, -3, -3, 4.5);
      const rise = H.ease.out(H.clamp((lt + 0.15) / 1.0));
      flag(ctx, 318, H.lerp(1300, 640, rise), 1.35, 1, t);
      big(ctx, 'BANGLADESH', 540, 360, 128, t, w(11, 'bangladesh') - 0.15, { fill: '#ffe2a6' });
      twinkles(ctx, W, HH, t, 77, 6, (x, y) => y > 560);
      vign(ctx, 0.32);
    } },

    // 8 END: loop back to the hook table
    { s: P_[12].s, draw(ctx, t) {
      ctx.save(); ctx.translate(540, 1330); ctx.scale(1.19, 1.19); ctx.translate(-540, -1330);
      tableScene(ctx, t, {});
      ctx.restore();
      const sp = pop(t, w(12, 'thirty') - 0.15); if (sp.s > 0) { ctx.save(); ctx.translate(905, 700); ctx.scale(sp.sx, sp.sy); stopwatch(ctx, 0, 0, 0.62, 1 - H.clamp((t - P_[12].s) / 3) * 0.3, t); ctx.restore(); }
      big(ctx, 'WOULD YOU', 540, 300, 108, t, w(12, 'would') - 0.2);
      big(ctx, 'HAVE SIGNED?', 540, 440, 104, t, w(12, 'signed') - 0.25, { fill: '#ffe2a6' });
      if (t > w(12, 'signed') + 0.3) still(ctx, 'COMMENT BELOW', 540, 1580, 80, {});
      vign(ctx, 0.38);
    } },
  ];

  // transition: a diagonal ink band with anime speed streaks sweeps across, revealing the next scene
  function slashWipe(ctx, u, drawB) {
    const e = H.ease.inOut(H.clamp(u)), edge = -500 + e * (W + 1000);
    const clip = new Path2D(); clip.moveTo(-600, 0); clip.lineTo(edge + 300, 0); clip.lineTo(edge - 300, HH); clip.lineTo(-600, HH); clip.closePath();
    ctx.save(); ctx.clip(clip); drawB(); ctx.restore();
    const band = new Path2D(); band.moveTo(edge + 260, 0); band.lineTo(edge + 360, 0); band.lineTo(edge - 240, HH); band.lineTo(edge - 340, HH); band.closePath();
    ctx.fillStyle = '#2e3350'; ctx.fill(band);
    ctx.save(); ctx.strokeStyle = 'rgba(255,244,220,0.6)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (let i = 0; i < 9; i++) { const yy = 160 + i * 200, xx = edge + 300 - yy * 0.3125 + 50; ctx.beginPath(); ctx.moveTo(xx + 30, yy); ctx.lineTo(xx + 200 + (i % 3) * 60, yy); ctx.stroke(); }
    ctx.restore();
  }
  // camera "flash-cut" (white pop) used between the two map beats and into the flag
  const CUTS = scenes.slice(1).map((sc) => { const prev = P_.filter((p) => p.e <= sc.s + 0.01).pop(); return { t: (prev.e + sc.s) / 2 }; });
  const CUTW = 0.4;
  function explainer(ctx, W_, H_, t0) {
    const t = q15(t0);
    let i = 0; for (let j = 0; j < CUTS.length; j++) if (t >= CUTS[j].t - CUTW / 2) i = j + 1;
    const c = CUTS[i - 1];
    if (c && t < c.t + CUTW / 2) { scenes[i - 1].draw(ctx, t); slashWipe(ctx, (t - (c.t - CUTW / 2)) / CUTW, () => scenes[i].draw(ctx, t)); }
    else scenes[i].draw(ctx, t);
  }
  function thumbnail(ctx) { scenes[0].draw(ctx, 1.2); }

  function scoreSound(k) {
    const pop_ = (at, f = 600, g = 0.5, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const hit = (at) => { k.play('thud', at, { f: 110, gain: 0.5 }); pop_(at, 500, 0.5, 0, false); };
    CUTS.forEach((c) => { k.noise(c.t - 0.2, { dur: 0.4, color: 'pink', filter: 'bandpass', f: [[0, 500], [0.4, 1400]], q: 0.9, gain: 0.26, a: 0.07 }); k.play('thud', c.t + 0.12, { f: 95, gain: 0.25 }); });
    // hook: open-air murmur + clock
    k.noise(0.0, { dur: 4.2, color: 'pink', filter: 'lowpass', f: 900, gain: 0.07, a: 0.05 });
    k.play('whoosh', 0.02, { dur: 0.5, gain: 0.22 }); for (let i = 0; i < 8; i++) k.play('tick', 0.1 + i * 0.5, { f: 1500, gain: 0.12, minor: true });
    hit(w(0, 'ninetythree') - 0.15); pop_(w(0, 'one') - 0.15, 650, 0.4);
    // crisis
    hit(w(1, '1971') - 0.15); k.play('ding', w(1, 'east') - 0.15, { f: 'A3', gain: 0.18 });
    for (let i = 0; i < 10; i++) k.play('tick', w(2, 'pushed') + i * 0.18, { f: 500, gain: 0.08, minor: true });
    k.play('impact', w(2, 'ten') - 0.15, { gain: 0.4 }); pop_(w(2, 'refugees') - 0.15, 600, 0.4); pop_(w(2, 'india') - 0.2, 650, 0.35, -0.3);
    // sides
    k.play('whoosh', P_[3].s, { dur: 0.4, gain: 0.25 }); pop_(w(3, 'india') - 0.15, 600, 0.4, -0.3); pop_(w(3, 'must') - 0.2, 680, 0.5, 0.3, false);
    pop_(w(3, 'pakistan') - 0.15, 600, 0.4, 0.3); pop_(w(3, 'interference') - 0.2, 560, 0.5, -0.3, false);
    // march
    for (let i = 0; i < 12; i++) k.play('tick', w(4, 'thirteen') - 0.15 + i * 0.075, { f: 1200 + i * 40, gain: 0.14, minor: true });
    k.play('ding', w(4, 'thirteen') + 0.75, { f: 'E4', gain: 0.22 }); k.play('whoosh', w(4, 'indian') - 0.25, { dur: 1.0, gain: 0.22 }); hit(w(4, 'dhaka') - 0.2);
    // count
    pop_(w(5, 'counted') - 0.2, 600, 0.35);
    for (let i = 0; i < 14; i++) k.play('tick', w(5, 'twentysix') - 0.15 + i * 0.06, { f: 700, gain: 0.12, minor: true });
    k.play('impact', w(5, 'twentysix') - 0.15, { gain: 0.45 }); hit(w(6, 'three') - 0.15); k.play('error', w(6, 'thousand') + 0.1, { f: 'D3', gain: 0.18 });
    // deadline
    hit(w(7, 'thirty') - 0.15); pop_(w(7, 'niazi') - 0.2, 600, 0.35);
    for (let i = 0; i < 6; i++) k.play('tick', P_[8].s - 0.2 + i * 0.32, { f: 1500, gain: 0.3 });
    k.play('whoosh', w(9, 'i') - 0.2, { dur: 0.4, gain: 0.3 }); k.play('stamp', w(9, 'accepted') - 0.15, { gain: 0.6 });
    // sign
    k.noise(P_[10].s, { dur: 3.6, color: 'pink', filter: 'lowpass', f: 900, gain: 0.06, a: 0.2 });
    pop_(w(10, 'racecourse') - 0.15, 600, 0.35);
    k.noise(w(10, 'signed') - 0.15, { dur: 0.6, color: 'white', filter: 'bandpass', f: 3000, q: 2, gain: 0.12, a: 0.02, minor: true });
    k.play('thud', w(10, 'revolver') - 0.1, { f: 140, gain: 0.35 });
    // born
    k.play('whoosh', P_[11].s - 0.1, { dur: 0.8, gain: 0.25 }); k.play('ding', w(11, 'bangladesh') - 0.1, { f: 'G4', gain: 0.25 }); k.play('ding', w(11, 'born'), { f: 'C5', gain: 0.22 });
    // end
    hit(w(12, 'thirty') - 0.15); pop_(w(12, 'would') - 0.2, 600, 0.4); pop_(w(12, 'signed') - 0.25, 680, 0.5, 0, false); k.play('ding', w(12, 'signed') + 0.3, { f: 'C5', gain: 0.28 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
