// ===== Kawaii Anime (muted 1939 autumn palette: steel-blue dusk, ochre, khaki, brick roofs, cream paper), vertical: "Why did British bombers drop paper in 1939?" =====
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


  const W = 1080, HH = 1920;
  const P_ = [{"s": 0.25, "e": 2.31, "text": "Why did Britain bomb Germany with paper?", "words": [["why", 0.25], ["did", 0.44], ["britain", 0.62], ["bomb", 1.06], ["germany", 1.31], ["with", 1.74], ["paper", 1.99]]}, {"s": 2.88, "e": 4.33, "text": "Germany invaded Poland,", "words": [["germany", 2.88], ["invaded", 3.39], ["poland", 3.9]]}, {"s": 4.44, "e": 6.42, "text": "so Britain and France declared war.", "words": [["so", 4.44], ["britain", 4.58], ["and", 5.06], ["france", 5.26], ["declared", 5.67], ["war", 6.21]]}, {"s": 6.76, "e": 8.08, "text": "Then almost nothing happened.", "words": [["then", 6.76], ["almost", 6.97], ["nothing", 7.29], ["happened", 7.66]]}, {"s": 8.46, "e": 11.17, "text": "French troops pushed eight kilometers into Germany,", "words": [["french", 8.46], ["troops", 8.83], ["pushed", 9.2], ["eight", 9.57], ["kilometers", 9.88], ["into", 10.49], ["germany", 10.74]]}, {"s": 11.31, "e": 12.92, "text": "took a dozen villages,", "words": [["took", 11.31], ["a", 11.67], ["dozen", 11.76], ["villages", 12.21]]}, {"s": 13.01, "e": 13.49, "text": "and walked back.", "words": [["and", 13.01], ["walked", 13.12], ["back", 13.35]]}, {"s": 13.86, "e": 16.57, "text": "RAF bombers flew over German towns", "words": [["raf", 13.86], ["bombers", 14.15], ["flew", 14.8], ["over", 15.17], ["german", 15.55], ["towns", 16.11]]}, {"s": 16.63, "e": 18.3, "text": "dropping leaflets, not bombs.", "words": [["dropping", 16.63], ["leaflets", 17.19], ["not", 17.75], ["bombs", 17.95]]}, {"s": 18.76, "e": 20.49, "text": "The press called it the Confetti War.", "words": [["the", 18.76], ["press", 18.94], ["called", 19.22], ["it", 19.57], ["the", 19.68], ["confetti", 19.86], ["war", 20.32]]}, {"s": 20.97, "e": 21.63, "text": "Why wait?", "words": [["why", 20.97], ["wait", 21.25]]}, {"s": 22.17, "e": 23.95, "text": "France planned a defensive war,", "words": [["france", 22.17], ["planned", 22.58], ["a", 23.06], ["defensive", 23.12], ["war", 23.74]]}, {"s": 24.1, "e": 26.39, "text": "Britain was still building its army,", "words": [["britain", 24.1], ["was", 24.63], ["still", 24.86], ["building", 25.24], ["its", 25.85], ["army", 26.08]]}, {"s": 26.46, "e": 28.31, "text": "and both feared bombs on their own cities.", "words": [["and", 26.46], ["both", 26.62], ["feared", 26.84], ["bombs", 27.16], ["on", 27.44], ["their", 27.55], ["own", 27.82], ["cities", 27.98]]}, {"s": 28.73, "e": 31.88, "text": "One MP proposed burning a forest full of ammunition.", "words": [["one", 28.73], ["mp", 28.95], ["proposed", 29.1], ["burning", 29.68], ["a", 30.2], ["forest", 30.27], ["full", 30.71], ["of", 31.0], ["ammunition", 31.15]]}, {"s": 32.24, "e": 34.12, "text": "The Air Minister reportedly refused.", "words": [["the", 32.24], ["air", 32.42], ["minister", 32.6], ["reportedly", 33.09], ["refused", 33.7]]}, {"s": 34.5, "e": 35.68, "text": "It was private property.", "words": [["it", 34.5], ["was", 34.62], ["private", 34.8], ["property", 35.21]]}, {"s": 36.05, "e": 37.78, "text": "The quiet lasted eight months,", "words": [["the", 36.05], ["quiet", 36.26], ["lasted", 36.6], ["eight", 37.02], ["months", 37.37]]}, {"s": 37.94, "e": 41.09, "text": "until Germany struck France in May 1940.", "words": [["until", 37.94], ["germany", 38.42], ["struck", 39.08], ["france", 39.66], ["in", 40.23], ["may", 40.42], ["1940", 40.71]]}, {"s": 41.48, "e": 43.16, "text": "Smart patience, or a missed chance?", "words": [["smart", 41.48], ["patience", 41.78], ["or", 42.26], ["a", 42.38], ["missed", 42.44], ["chance", 42.8]]}];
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
    } else if (o.hs === 'wool') { // Ladakhi wool hat with ear flaps
      cel(ctx, ellP(-92, 30, 26, 52, 0.15), o.capCol, H.rgba(H.mix(o.capCol, C.plum, 0.3)), -3, -3, 4.5);
      cel(ctx, ellP(92, 30, 26, 52, -0.15), o.capCol, H.rgba(H.mix(o.capCol, C.plum, 0.3)), -3, -3, 4.5);
      const hp = new Path2D(); hp.moveTo(-108, -20); hp.quadraticCurveTo(-110, -130, 0, -134); hp.quadraticCurveTo(110, -130, 108, -20); hp.closePath();
      cel(ctx, hp, o.capCol, H.rgba(H.mix(o.capCol, C.plum, 0.3)), -8, -8, 4.5);
      cel(ctx, rrP(-112, -40, 224, 36, 18), o.band || '#e8dcc2', '#c9b998', -3, -3, 4.5);
      cel(ctx, ellP(0, -140, 18, 18), o.band || '#e8dcc2', '#c9b998', -2, -2, 4);
    } else if (o.hs === 'adrian' || o.hs === 'brodie' || o.hs === 'pilot') {
      const hc = o.capCol || '#6f7458', hcS = H.rgba(H.mix(hc, C.plum, 0.3));
      if (o.hs === 'adrian') { // French Adrian helmet: dome, crest, front + back brim
        cel(ctx, ellP(0, -36, 128, 20), hc, hcS, -3, -3, 4.5);
        const d = new Path2D(); d.moveTo(-100, -34); d.quadraticCurveTo(-100, -138, 0, -140); d.quadraticCurveTo(100, -138, 100, -34); d.closePath(); cel(ctx, d, hc, hcS, -8, -8, 4.5);
        cel(ctx, rrP(-14, -168, 28, 60, 14), hc, hcS, -2, -2, 4);
      } else if (o.hs === 'brodie') { // British Brodie 'soup bowl'
        cel(ctx, ellP(0, -40, 150, 26), hc, hcS, -3, -3, 4.5);
        const d = new Path2D(); d.moveTo(-92, -40); d.quadraticCurveTo(-92, -128, 0, -128); d.quadraticCurveTo(92, -128, 92, -40); d.closePath(); cel(ctx, d, hc, hcS, -8, -8, 4.5);
      } else { // leather flying helmet + goggles on the forehead
        const d = new Path2D(); d.moveTo(-104, 40); d.quadraticCurveTo(-112, -120, 0, -122); d.quadraticCurveTo(112, -120, 104, 40); d.lineTo(80, 40); d.quadraticCurveTo(80, -40, 0, -46); d.quadraticCurveTo(-80, -40, -80, 40); d.closePath();
        cel(ctx, d, '#7a5638', '#5a3e28', -6, -6, 4.5);
        [-40, 40].forEach((gx) => { cel(ctx, ellP(gx, -62, 30, 22), '#a9c3d4', '#7f9bb0', -3, -3, 4.5); shine(ctx, gx - 8, -68, 8, 5, -0.5); });
      }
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
    const GL = () => { if (o.glasses) { ctx.save(); ctx.strokeStyle = C.dark; ctx.lineWidth = 5; [-40, 40].forEach((gx) => { ctx.beginPath(); ctx.arc(gx, 22, 32, 0, TAU); ctx.stroke(); }); ctx.beginPath(); ctx.moveTo(-8, 18); ctx.lineTo(8, 18); ctx.stroke(); ctx.restore(); } };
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
    GL();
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

  // ---------- 1939 autumn palette: overcast steel blue, ochre dusk, khaki, brick roofs, cream paper (muted, no neon) ----------
  Object.assign(PAL, {
    sky1: '#56677f', sky2: '#8a96a6', sky3: '#c9b48e', sky4: '#e3cfa6',
    raf: '#6c7253', rafS: '#535840', rafL: '#878d6c', rafB: '#3f4352', glass: '#b8cdd8', glassS: '#89a3b3',
    roof: '#9a5544', roofS: '#77402f', wallA: '#eadfc6', wallB: '#d9c7a4', beam: '#6a4a36',
    leaf: '#f4ecd8', leafS: '#d8cbb0', rust: '#b06a3c', rustS: '#8a5030', field: '#a8a171', fieldS: '#8c8659',
    blueF: '#5e7397', blueFS: '#4a5d7d', khaki: '#8e8660', khakiS: '#706947', navy: '#3d4a66',
    uk: '#c9b28a', ukS: '#ad9670', fr: '#bfc8b0', frS: '#a2ab92', de: '#b9a7a1', deS: '#9c8a84', pl: '#d5c3a0', plS: '#bba985', seaM: '#9fb2c0',
  });
  const SOLDIER_FR = { hs: 'adrian', capCol: '#7d7b5c', coat: PAL.khaki, coatS: PAL.khakiS, pants: '#6d6848', shirt: '#d9d2bc', iris: '#5a6a8a', hair: '#3a2f2a', brows: 'stern', mouth: 'flat', long: true };
  const PILOT = { hs: 'pilot', coat: '#7a5638', coatS: '#5a3e28', iris: '#6b7fa8', brows: 'stern', mouth: 'flat' };
  const MP = { coat: '#4f566a', coatS: '#3d4354', pants: '#3f4454', shirt: '#f0ece2', tie: '#8a3b3e', iris: '#5a4a3a', hair: '#5a4636', brows: 'stern', mouth: 'flat' };
  const MIN = { hs: 'crew', coat: '#3d4152', coatS: '#2f3240', pants: '#33364a', shirt: '#f0ece2', tie: '#4a5d7d', iris: '#4a5a6a', hair: '#8a8580', glasses: true, brows: 'smug', mouth: 'flat' };
  const TOWNSW = { hs: 'bob', coat: '#7d5a5a', coatS: '#624545', pants: '#4f4545', shirt: '#efe6cf', iris: '#6b5a8a', hair: '#8a6a3c', brows: 'worried', mouth: 'o', long: true };

  // ---------- props ----------
  // one leaflet: cream sheet with printed lines; flutter = width squash
  function leaflet(ctx, x, y, s, rot, fl = 1) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * fl, s);
    const p = rrP(-34, -24, 68, 48, 5); cel(ctx, p, PAL.leaf, PAL.leafS, -3, -3, 3);
    ctx.fillStyle = 'rgba(62,58,70,0.55)'; ctx.fillRect(-24, -14, 48, 6);
    for (let i = 0; i < 3; i++) ctx.fillRect(-24, -2 + i * 8, 48 - (i === 2 ? 20 : 0), 3);
    ctx.restore();
  }
  // leaflets falling through a region; pure function of t (each sheet loops on its own period)
  function leafRain(ctx, t, seed, n, x0, x1, y0, y1, o = {}) {
    const r = H.rng(seed);
    for (let i = 0; i < n; i++) {
      const bx = r.range(x0, x1), sp = r.range(110, 190) * (o.speed || 1), ph = r(), sw = r.range(30, 70), sc = r.range(0.7, 1.15) * (o.scale || 1), fr = r.range(2.5, 4.5);
      const span = y1 - y0, yy = y0 + ((ph * span + t * sp) % span);
      const x = bx + Math.sin(t * fr * 0.7 + i) * sw + (o.drift || 0) * (yy - y0) / span;
      leaflet(ctx, x, yy, sc, Math.sin(t * fr + i * 1.7) * 0.6, Math.cos(t * fr * 1.3 + i));
    }
  }
  function propDisc(ctx, x, y, r, t) {
    ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#e8e4da'; ctx.fill(ellP(x, y, r * 0.22, r)); ctx.restore();
    const a = t * 40; ctx.save(); ctx.strokeStyle = 'rgba(46,51,80,0.55)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y - Math.cos(a) * r); ctx.lineTo(x, y + Math.cos(a) * r); ctx.stroke(); ctx.restore();
    cel(ctx, ellP(x + 8, y, 14, 18), PAL.rafB, '#2c2f3c', -2, -2, 3.5);
  }
  // twin-engine RAF bomber in side view, facing right (Whitley-like), origin at fuselage centre
  function bomber(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y + Math.sin(t * 1.6) * 8); ctx.rotate(o.rot || 0); ctx.scale(s * (o.flip || 1), s);
    // far wing + far engine
    cel(ctx, roundPoly([[-40, -6], [120, -20], [140, -6], [-20, 8]], 10), PAL.rafS, PAL.rafB, -3, -3, 4);
    // twin tail fins
    cel(ctx, roundPoly([[-400, -18], [-440, -130], [-392, -136], [-350, -20]], 12), PAL.raf, PAL.rafS, -5, -5, 4.5);
    // fuselage
    const f = new Path2D(); f.moveTo(-420, -26); f.quadraticCurveTo(-200, -78, 140, -70); f.quadraticCurveTo(300, -66, 330, -10); f.quadraticCurveTo(320, 40, 230, 52); f.lineTo(-150, 46); f.quadraticCurveTo(-330, 30, -430, 2); f.closePath();
    cel(ctx, f, PAL.raf, PAL.rafS, -10, -12, 5);
    // underside stripe (night-bomber black belly)
    ctx.save(); ctx.clip(f); ctx.fillStyle = PAL.rafB; ctx.fillRect(-460, 22, 820, 60); ctx.restore(); ol(ctx, f, 5);
    // tailplane + near fin
    cel(ctx, roundPoly([[-440, -6], [-330, -14], [-320, 6], [-436, 14]], 8), PAL.rafL, PAL.raf, -3, -3, 4);
    cel(ctx, roundPoly([[-380, -14], [-418, -120], [-370, -126], [-330, -16]], 12), PAL.rafL, PAL.raf, -5, -5, 4.5);
    // glazed nose + cockpit with the pilot
    const n = new Path2D(); n.moveTo(250, -58); n.quadraticCurveTo(320, -50, 332, -10); n.quadraticCurveTo(300, 0, 262, -8); n.closePath(); cel(ctx, n, PAL.glass, PAL.glassS, -3, -3, 4);
    const ck = rrP(110, -112, 120, 56, 24); cel(ctx, ck, PAL.glass, PAL.glassS, -4, -4, 4.5);
    ctx.save(); ctx.clip(ck);
    ctx.translate(168, -40); ctx.scale(0.3, 0.3);
    cel(ctx, ellP(0, -60, 98, 94), PAL.skin, PAL.skinS, -8, -8, 6);
    const hd = new Path2D(); hd.moveTo(-104, -20); hd.quadraticCurveTo(-112, -180, 0, -182); hd.quadraticCurveTo(112, -180, 104, -20); hd.lineTo(80, -20); hd.quadraticCurveTo(80, -100, 0, -106); hd.quadraticCurveTo(-80, -100, -80, -20); hd.closePath();
    cel(ctx, hd, '#7a5638', '#5a3e28', -6, -6, 6);
    eye(ctx, 6, -48, 20, 26, '#6b7fa8', o.pilotEyes || 'normal', -1, o.look || [0.6, 0.4]); eye(ctx, 70, -48, 20, 26, '#6b7fa8', o.pilotEyes || 'normal', 1, o.look || [0.6, 0.4]);
    ctx.restore();
    shine(ctx, 200, -98, 18, 7, -0.2, 0.7);
    // RAF roundel (muted blue / cream / red)
    [[44, '#3f4e6e'], [28, '#e8dcc2'], [14, '#9a4a3e']].forEach(([r, c]) => { ctx.fillStyle = c; ctx.fill(ellP(-150, -10, r, r)); }); ol(ctx, ellP(-150, -10, 44, 44), 3.5);
    // bomb bay (open when o.bay)
    if (o.bay) { const b = rrP(-60, 40, 150, 20, 6); ctx.fillStyle = '#25283a'; ctx.fill(b); cel(ctx, roundPoly([[-62, 46], [-40, 46], [-70, 96], [-86, 92]], 4), PAL.rafS, PAL.rafB, -2, -2, 3.5); cel(ctx, roundPoly([[92, 46], [70, 46], [104, 96], [118, 90]], 4), PAL.rafS, PAL.rafB, -2, -2, 3.5); }
    // near wing + near engine nacelle with propeller
    cel(ctx, roundPoly([[-70, -10], [150, -26], [200, -6], [-40, 18]], 12), PAL.rafL, PAL.raf, -5, -5, 4.5);
    cel(ctx, rrP(40, -2, 150, 44, 22), PAL.raf, PAL.rafS, -4, -6, 4.5);
    propDisc(ctx, 196, 20, 70, t);
    ctx.restore();
  }
  // German town with gabled half-timber houses and a steeple; seeded, origin at ground line
  function house(ctx, x, y, w_, h, col, roofH, seed, lit) {
    const r = H.rng(seed);
    cel(ctx, rrP(x - w_ / 2, y - h, w_, h, 6), col, H.rgba(H.mix(col, C.plum, 0.18)), -5, -5, 4);
    ctx.save(); ctx.strokeStyle = PAL.beam; ctx.lineWidth = 6; ctx.beginPath();
    ctx.moveTo(x - w_ / 2 + 6, y - h * 0.5); ctx.lineTo(x + w_ / 2 - 6, y - h * 0.5);
    ctx.moveTo(x - w_ / 2 + 10, y - h + 8); ctx.lineTo(x - w_ / 4, y - h * 0.5); ctx.moveTo(x + w_ / 2 - 10, y - h + 8); ctx.lineTo(x + w_ / 4, y - h * 0.5); ctx.stroke(); ctx.restore();
    cel(ctx, roundPoly([[x - w_ / 2 - 14, y - h + 4], [x, y - h - roofH], [x + w_ / 2 + 14, y - h + 4]], 8), PAL.roof, PAL.roofS, -5, -5, 4.5);
    const nw = Math.max(1, Math.floor(w_ / 60));
    for (let i = 0; i < nw; i++) { const wx = x - w_ / 2 + (i + 0.5) * w_ / nw; [0.32, 0.78].forEach((fy) => { cel(ctx, rrP(wx - 13, y - h * fy - 16, 26, 32, 5), lit && r.chance(0.5) ? '#f2d58e' : '#7d8ea3', '#5f6f84', -2, -2, 3); }); }
  }
  let TOWN = null;
  function townRow(ctx, y, s = 1) {
    if (!TOWN) {
      TOWN = H.layer(W, 700); const c = TOWN.getContext('2d'); const r = H.rng(31), base = 680;
      // steeple
      cel(c, rrP(480, base - 470, 90, 470, 8), PAL.wallB, '#bfae8b', -5, -5, 4.5);
      cel(c, roundPoly([[468, base - 466], [525, base - 640], [582, base - 466]], 8), '#5d6b6a', '#47524f', -5, -5, 4.5);
      cel(c, ellP(525, base - 380, 26, 26), '#efe6cf', '#cfc4a8', -2, -2, 4);
      let x = -40;
      while (x < W + 60) { const w_ = r.range(120, 190), h = r.range(180, 300); if (!(x > 420 && x < 640)) house(c, x + w_ / 2, base, w_, h, r.pick([PAL.wallA, PAL.wallB, '#e3d3b8']), r.range(70, 120), r.int(1, 999), false); x += w_ + r.range(4, 18); }
      c.fillStyle = '#6d6a5e'; c.fillRect(0, base, W, 20);
    }
    ctx.save(); ctx.translate(W / 2, y); ctx.scale(s, s); ctx.drawImage(TOWN, -W / 2, -680); ctx.restore();
  }
  function skyGrad(ctx, cols) { const g = ctx.createLinearGradient(0, 0, 0, HH); cols.forEach((c, i) => g.addColorStop(i / (cols.length - 1), c)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH); }
  function softClouds(ctx, t, seed, n, y0, y1, a = 0.25) { const r = H.rng(seed); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#f4ecdc'; for (let i = 0; i < n; i++) { const s = r.range(1.3, 2.4), x = ((r.range(0, W + 600) - t * r.range(30, 60)) % (W + 600) + W + 600) % (W + 600) - 300, y = r.range(y0, y1); ctx.fill(cloudP(x, y, s)); } ctx.restore(); }
  function hSpeed(ctx, t, y0, y1, n = 18, a = 0.35) { // horizontal anime speed lines (plane flies right => lines stream left)
    const r = H.rng(77); ctx.save(); ctx.strokeStyle = '#fff4dc'; ctx.lineCap = 'round'; ctx.globalAlpha = a;
    for (let i = 0; i < n; i++) { const y = r.range(y0, y1), len = r.range(160, 420), sp = r.range(900, 1500), x = W + 300 - ((r() * (W + 800) + t * sp) % (W + 800)); ctx.lineWidth = r.range(3, 7); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke(); }
    ctx.restore();
  }
  function emote(ctx, str, x, y, size, s, col = '#f6e6c8') { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); kText(ctx, str, 0, 0, size, { fill: col, line: TXT.line, outer: C.plum, ow: 0.1, lw: 0.18 }); ctx.restore(); }

  // ---------- schematic map of 1939 Europe (lon/lat -> frame) ----------
  const MX = (lo) => 40 + (lo + 7) * 29.4, MY = (la) => 560 + (59 - la) * 45.7;
  const LL = (a) => a.map(([lo, la]) => [MX(lo), MY(la)]);
  const GB = LL([[-5.7, 50.0], [1.4, 51.1], [1.7, 52.7], [0.2, 53.5], [-1.6, 55.6], [-2.1, 57.6], [-3.1, 58.6], [-5.1, 58.5], [-6.1, 56.6], [-4.9, 54.8], [-3.2, 54.1], [-4.6, 53.2], [-5.3, 51.7]]);
  const FR = LL([[-4.7, 48.4], [-1.4, 48.7], [1.6, 50.9], [2.6, 51.1], [4.2, 49.9], [6.3, 49.5], [8.2, 48.9], [7.6, 47.6], [6.1, 46.2], [7.0, 45.9], [7.0, 44.1], [7.5, 43.8], [3.2, 43.1], [3.0, 42.4], [-1.8, 43.3], [-1.2, 46.0], [-2.5, 47.3]]);
  const DE = LL([[6.0, 51.8], [7.0, 53.5], [8.6, 53.9], [9.9, 54.8], [11.0, 54.0], [14.2, 53.9], [14.6, 52.6], [15.0, 51.1], [16.3, 50.6], [13.8, 48.7], [13.0, 47.5], [10.5, 47.5], [7.6, 47.6], [8.2, 48.9], [6.3, 49.5], [6.1, 50.7]]);
  const PL = LL([[14.2, 53.9], [18.5, 54.8], [19.7, 54.4], [23.5, 54.1], [26.5, 53.2], [26.2, 51.2], [24.0, 49.2], [22.6, 49.1], [19.4, 49.5], [18.8, 49.5], [16.3, 50.6], [15.0, 51.1], [14.6, 52.6]]);
  const CEN = { GB: [MX(-1.8), MY(53)], FR: [MX(2.4), MY(46.8)], DE: [MX(10.4), MY(51)], PL: [MX(20.6), MY(52)] };
  function mapBase(ctx, t, o = {}) {
    ctx.fillStyle = PAL.seaM; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 3; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.moveTo(0, 520 + i * 70 + Math.sin(t + i) * 4); for (let x = 0; x <= W; x += 60) ctx.lineTo(x, 520 + i * 70 + Math.sin(t * 1.3 + x * 0.01 + i) * 6); ctx.stroke(); } ctx.restore();
    const land = (pts, c, cs, hl) => { const p = roundPoly(pts, 10); cel(ctx, p, hl ? H.rgba(H.mix(c, '#fff4dc', 0.3 * hl)) : c, cs, -6, -6, 4.5); };
    land(GB, PAL.uk, PAL.ukS, o.hlUK || 0); land(FR, PAL.fr, PAL.frS, o.hlFR || 0); land(DE, PAL.de, PAL.deS, 0); land(PL, PAL.pl, PAL.plS, 0);
  }

  // ---------- timing (from phrases.json) ----------
  const BEATS = [
    { id: 'hook', s: 0, e: P_[0].e, on: 'FULL FRAME at 0 s: RAF bomber centred over a German town at dusk, bay open, leaflets already falling, 8 MONTHS / NO BATTLE at full size; plane bobbing, speed lines; PAPER?! tag on "paper"' },
    { id: 'declare', s: P_[1].s, e: P_[2].e, on: 'schematic map: arrow Germany -> Poland on "invaded", POLAND / 1 SEPT 1939; UK + FRANCE light up on their names, WAR DECLARED stamp + 3 SEPT' },
    { id: 'nothing', s: P_[3].s, e: P_[3].e, on: 'French soldier on a quiet bunker wall at the border, yawns, leaves drift, "..." bubble, ...NOTHING' },
    { id: 'saar', s: P_[4].s, e: P_[6].e, on: 'side view across the border: French column marches right, 8 KM bar fills, village houses pop with 12 VILLAGES counter, then they turn and walk back (arrow back)' },
    { id: 'leaflets', s: P_[7].s, e: P_[9].e, on: 'street level in a German town: bomber passes overhead, leaflets rain down, woman catches one, LEAFLETS / NOT BOMBS; newspaper slides in: "CONFETTI WAR"' },
    { id: 'why', s: P_[10].s, e: P_[13].e, on: 'WHY WAIT? then three stacked cards on their words: FRANCE: DEFENCE (bunker + shield), BRITAIN: STILL ARMING (helmets counter), BOTH: FEARED BOMBS (city with searchlights)' },
    { id: 'forest', s: P_[14].s, e: P_[16].e, on: 'office: MP points at a forest with ammo crates, BURN THE FOREST?; minister with glasses says NO (sweat), PRIVATE PROPERTY stamp, MP shock' },
    { id: 'months', s: P_[17].s, e: P_[18].e, on: 'calendar pages flip SEP -> MAY with month counter to 8 MONTHS; then map: arrows into France, 10 MAY 1940 stamp' },
    { id: 'end', s: P_[19].s, e: P_[19].e, on: 'loop to the hook bomber at dusk: SMART PATIENCE? vs MISSED CHANCE? tags, COMMENT BELOW' },
  ];

  // ---------- hook frame (also the end frame) ----------
  let DUSKT = null;
  function hookFrame(ctx, t, o = {}) {
    if (!DUSKT) { DUSKT = H.layer(W, HH); const c = DUSKT.getContext('2d'); const g = c.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#4c5a74'); g.addColorStop(0.45, '#8b8fa0'); g.addColorStop(0.72, '#d4b48a'); g.addColorStop(1, '#e8cfa2'); c.fillStyle = g; c.fillRect(0, 0, W, HH); }
    ctx.drawImage(DUSKT, 0, 0);
    if (o.warm) { ctx.save(); ctx.globalAlpha = o.warm; ctx.fillStyle = 'rgba(255,196,140,0.3)'; ctx.fillRect(0, 0, W, HH); ctx.restore(); }
    softClouds(ctx, t, 4, 6, 500, 1100, 0.28);
    const push = 1 + 0.04 * Math.sin(Math.min(t, 3) * 0.6);
    ctx.save(); ctx.translate(540, 1500); ctx.scale(push, push); ctx.translate(-540, -1500);
    townRow(ctx, 1660, 1);
    ctx.fillStyle = '#5f5b50'; ctx.fillRect(0, 1660, W, 260);
    ctx.restore();
    // leaflets below and around the plane (already falling at t = 0)
    leafRain(ctx, t + 3, 12, 22, 120, 1000, 940, 1640, { speed: 1.1 });
    hSpeed(ctx, t, 640, 1060, 16, 0.32);
    bomber(ctx, 600 + Math.sin(t * 0.8) * 14, 870, 1.32, t, { bay: true, pilotEyes: o.pilotEyes, look: o.look, rot: -0.03 });
    leafRain(ctx, t + 1.3, 13, 8, 380, 760, 920, 1300, { speed: 0.9, scale: 1.25 });
  }

  // ---------- scenes ----------
  const scenes = [
    // 0 HOOK: finished frame at t = 0
    { s: 0, draw(ctx, t) {
      const surprised = t > w(0, 'paper') - 0.15;
      hookFrame(ctx, t, { pilotEyes: surprised ? 'shock' : 'normal' });
      ctx.save(); ctx.translate(540, 330); ctx.rotate(Math.sin(t * 2) * 0.012);
      still(ctx, '8 MONTHS,', 0, 0, 136, { fill: '#ffe2a6' }); still(ctx, 'NO BATTLE', 0, 150, 128);
      ctx.restore();
      label(ctx, 'PAPER?!', 300, 1250, 60, t, w(0, 'paper') - 0.15, PAL.leaf);
      if (surprised) emote(ctx, '!?', 880, 700, 96, pop(t, w(0, 'paper') - 0.15).s);
      vign(ctx, 0.3);
    } },

    // 1 DECLARE: map, Germany invades Poland, UK + France declare war
    { s: P_[1].s, draw(ctx, t) {
      const lt = t - P_[1].s, z = 1.03 + 0.05 * H.ease.inOut(H.clamp(lt / 3.6));
      const hl = (t0) => H.clamp((t - t0) / 0.25);
      ctx.save(); ctx.translate(540, 950); ctx.scale(z, z); ctx.translate(-540, -950);
      mapBase(ctx, t, { hlUK: hl(w(2, 'britain') - 0.15), hlFR: hl(w(2, 'france') - 0.15) });
      // invasion arrow
      const a0 = w(1, 'invaded') - 0.15, prog = grow(t, a0, 0.6);
      if (prog > 0) { const pts = bez([CEN.DE[0] + 30, CEN.DE[1] - 20], [CEN.DE[0] + 110, CEN.DE[1] - 90], [CEN.PL[0] - 120, CEN.PL[1] - 70], [CEN.PL[0] - 10, CEN.PL[1]]); dotted(ctx, pts, prog, PAL.brick, 9, 26, 1.4); }
      [['GERMANY', CEN.DE, P_[1].s - 0.1, PAL.de], ['POLAND', CEN.PL, w(1, 'poland') - 0.15, PAL.pl], ['BRITAIN', CEN.GB, w(2, 'britain') - 0.15, PAL.uk], ['FRANCE', CEN.FR, w(2, 'france') - 0.15, PAL.fr]].forEach(([n, c, t0, f]) => label(ctx, n, c[0], c[1] + 10, 40, t, t0, '#fff4dc'));
      ctx.restore();
      big(ctx, '1 SEPT 1939', 540, 370, 112, t, w(1, 'germany') - 0.15, { fill: '#ffe2a6' });
      stamp(ctx, 'WAR DECLARED', 540, 1560, 84, t, w(2, 'war') - 0.15, PAL.brick, -0.08);
      if (t > w(2, 'war') - 0.15) label(ctx, '3 SEPT 1939', 540, 1690, 46, t, w(2, 'war') + 0.1, PAL.paper);
      vign(ctx, 0.3);
    } },

    // 2 NOTHING: French soldier on a quiet border wall, yawning
    { s: P_[3].s, draw(ctx, t) {
      const lt = t - P_[3].s;
      skyGrad(ctx, ['#8796ab', '#b7bcc0', '#d9ccae']);
      softClouds(ctx, t * 0.3, 21, 5, 400, 1000, 0.35);
      // far hills, autumn trees
      cel(ctx, roundPoly([[-60, 1240], [300, 1100], [700, 1160], [1140, 1060], [1140, 1500], [-60, 1500]], 60), '#9ea07a', '#86886a', -8, -8, 4.5);
      const r = H.rng(8); for (let i = 0; i < 7; i++) { const x = 60 + i * 160 + r.range(-30, 30), y = 1180 + r.range(-30, 30); cel(ctx, rrP(x - 8, y, 16, 60, 6), PAL.wood, PAL.woodS, -2, -2, 3.5); cel(ctx, ellP(x, y - 10, 46, 58), i % 2 ? PAL.rust : '#c89a52', i % 2 ? PAL.rustS : '#a67c3e', -6, -6, 4); }
      // concrete bunker wall (Maginot-style) with a gun slit
      cel(ctx, roundPoly([[-40, 1900], [-40, 1380], [1120, 1340], [1120, 1900]], 40), '#a9a79e', '#8d8b83', -14, -12, 5);
      cel(ctx, rrP(640, 1450, 300, 56, 26), '#3f4352', '#2f3240', -3, -3, 4.5);
      const yawn = t > w(3, 'nothing') - 0.1 && t < P_[3].e + 0.2;
      person(ctx, 360, 1420, 0.72, { ...SOLDIER_FR, arms: 'fold', eyes: yawn ? 'blink' : 'normal', mouth: yawn ? 'O' : 'flat', brows: 'worried', tilt: yawn ? -0.1 : 0.03 * Math.sin(t * 2) });
      thought(ctx, 720, 760, 1.15, [520, 960], 3, t);
      // drifting leaves
      const rr = H.rng(4); for (let i = 0; i < 10; i++) { const x = ((rr.range(0, W) - t * rr.range(40, 90)) % W + W) % W, y = rr.range(500, 1300) + Math.sin(t * 2 + i) * 30; cel(ctx, ellP(x, y, 12, 7, t * 2 + i), i % 2 ? PAL.rust : '#c89a52', PAL.rustS, -1, -1, 3); }
      big(ctx, '...NOTHING', 540, 380, 132, t, w(3, 'nothing') - 0.15, { fill: '#ffe2a6' });
      label(ctx, 'FRANCE-GERMANY BORDER', 540, 520, 44, t, P_[3].s - 0.1, PAL.paper);
      vign(ctx, 0.35);
    } },

    // 3 SAAR: French troops 8 km into Germany, a dozen villages, then back
    { s: P_[4].s, draw(ctx, t) {
      const lt = t - P_[4].s, tBack = w(6, 'walked') - 0.15;
      skyGrad(ctx, ['#7d8ea8', '#aeb5bd', '#dccba6']);
      softClouds(ctx, t, 33, 5, 420, 900, 0.3);
      // fields
      cel(ctx, roundPoly([[-60, 1900], [-60, 1180], [1140, 1150], [1140, 1900]], 30), PAL.field, PAL.fieldS, -10, -10, 4.5);
      for (let i = 0; i < 6; i++) { ctx.strokeStyle = 'rgba(110,104,70,0.35)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-20, 1240 + i * 80); ctx.lineTo(1100, 1220 + i * 84); ctx.stroke(); }
      // border post on the left
      cel(ctx, rrP(120, 1000, 26, 230, 8), '#e8dcc2', '#c9b998', -3, -3, 4);
      [0, 1, 2, 3, 4].forEach((i) => { ctx.fillStyle = i % 2 ? '#e8dcc2' : '#3f4e6e'; ctx.fillRect(122, 1004 + i * 44, 22, 22); });
      label(ctx, 'BORDER', 133, 960, 38, t, P_[4].s - 0.1, PAL.paper);
      // villages pop in on "dozen villages" (12 small houses on the German side)
      const vS = w(5, 'dozen') - 0.15, r = H.rng(51);
      for (let i = 0; i < 12; i++) { const x = 300 + (i % 6) * 128 + r.range(-20, 20), y = 1140 + Math.floor(i / 6) * 120 + r.range(-10, 10); const p = pop(t, vS + i * 0.06); if (p.s <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.scale(p.sx * 0.42, p.sy * 0.42); house(ctx, 0, 0, 150, 150, i % 2 ? PAL.wallA : PAL.wallB, 90, i + 3, false); ctx.restore(); }
      // distance bar 0 -> 8 km
      const dP = grow(t, w(4, 'eight') - 0.15, 1.2), back = H.ease.inOut(H.clamp((t - tBack) / 0.9));
      ctx.save(); cel(ctx, rrP(140, 820, 800, 40, 20), '#efe6cf', '#d3c6a6', -3, -3, 4);
      ctx.fillStyle = PAL.blueF; ctx.fill(rrP(146, 826, Math.max(0, 788 * dP * (1 - back)), 28, 14)); ctx.restore();
      numPop(ctx, '8 KM', 540 + 0 * dP, 760, 120, t, w(4, 'kilometers') - 0.15);
      // marching column
      const xFront = 160 + 700 * dP - 700 * back;
      for (let i = 0; i < 4; i++) { const x = xFront - i * 120; if (x < 60) continue; person(ctx, x, 1560 + (i % 2) * 30, 0.42, { ...SOLDIER_FR, flip: t > tBack ? -1 : 1, walk: lt * 1.6 + i * 0.25, arms: 'down', brows: t > tBack ? 'worried' : 'stern' }); }
      if (t > tBack) { const pts = [[860, 940], [300, 940]]; dotted(ctx, pts, grow(t, tBack, 0.5), PAL.brick, 8, 24, 1.2); }
      numPop(ctx, '12 VILLAGES', 540, 620, 104, t, w(5, 'villages') - 0.15, { fill: '#ffe2a6' });
      label(ctx, 'SAAR, SEPT 1939', 540, 400, 52, t, P_[4].s - 0.1, PAL.paper);
      if (t > tBack) stamp(ctx, "BACK BY OCT", 760, 1380, 58, t, tBack + 0.1, PAL.brick, 0.08);
      vign(ctx, 0.32);
    } },

    // 4 LEAFLETS: street level, bomber overhead, leaflets rain, newspaper headline
    { s: P_[7].s, draw(ctx, t) {
      const lt = t - P_[7].s, tPaper = w(9, 'the') - 0.2;
      skyGrad(ctx, ['#495771', '#7f8698', '#c7ad86']);
      softClouds(ctx, t, 44, 5, 300, 800, 0.22);
      // camera tilts down slightly from plane to street
      const cam = H.ease.inOut(H.clamp(lt / 3)) * 120;
      ctx.save(); ctx.translate(0, -cam * 0.4);
      bomber(ctx, -300 + lt * 260, 560, 0.72, t, { bay: true, rot: -0.02 });
      ctx.restore();
      ctx.save(); ctx.translate(0, cam * 0.2); townRow(ctx, 1500, 1.25); ctx.restore();
      ctx.fillStyle = '#6d695d'; ctx.fillRect(0, 1500 + cam * 0.2, W, 500); ctx.fillStyle = '#5c584e'; for (let i = 0; i < 8; i++) ctx.fillRect(i * 150, 1560 + cam * 0.2, 110, 12);
      leafRain(ctx, Math.max(0, t - P_[7].s + 0.4) + 0.01, 41, Math.min(30, Math.floor(6 + lt * 8)), 0, W, 500, 1800, { speed: 1.2 });
      person(ctx, 700, 1760, 0.6, { ...TOWNSW, arms: 'hold', look: [0, -1], eyes: t > w(8, 'leaflets') - 0.15 ? 'shock' : 'normal' });
      leaflet(ctx, 700, 1300 + Math.sin(t * 3) * 6, 2.2, Math.sin(t * 2) * 0.12, 1);
      if (t > w(8, 'leaflets')) emote(ctx, '?', 870, 1180, 110, pop(t, w(8, 'leaflets')).s);
      big(ctx, 'LEAFLETS,', 540, 360, 120, t, w(8, 'leaflets') - 0.15, { fill: '#fff4dc' });
      big(ctx, 'NOT BOMBS', 540, 500, 112, t, w(8, 'not') - 0.15, { fill: '#ffe2a6' });
      // British newspaper slides in
      const np = H.ease.back(H.clamp((t - tPaper) / 0.45));
      if (np > 0) {
        ctx.save(); ctx.translate(540, 1000 + (1 - np) * 1200); ctx.rotate(-0.06);
        cel(ctx, rrP(-400, -300, 800, 560, 10), '#efe6cf', '#d3c6a6', -6, -6, 5);
        ctx.fillStyle = '#3e3a46'; ctx.font = `700 40px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('THE DAILY PRESS  ·  1939', 0, -240);
        ctx.fillRect(-360, -220, 720, 6);
        still(ctx, 'CONFETTI', 0, -90, 132, { fill: '#fff4dc' }); still(ctx, 'WAR', 0, 60, 140, { fill: '#ffe2a6' });
        ctx.fillStyle = 'rgba(62,58,70,0.45)'; for (let i = 0; i < 4; i++) { ctx.fillRect(-360, 120 + i * 30, 330, 12); ctx.fillRect(30, 120 + i * 30, 330, 12); }
        ctx.restore();
        label(ctx, "'PAMPHLET RAIDS'", 540, 1360, 46, t, w(9, 'war') + 0.05, PAL.paper);
      }
      vign(ctx, 0.32);
    } },

    // 5 WHY WAIT: three reason cards
    { s: P_[10].s, draw(ctx, t) {
      skyGrad(ctx, ['#e6dcc6', '#d9ccb0']);
      const r = H.rng(6); ctx.fillStyle = 'rgba(160,140,110,0.18)'; for (let j = 0; j < 40; j++) for (let i = 0; i < 18; i++) if ((i + j) % 2) ctx.fill(ellP(i * 66 + (j % 2) * 33, j * 48, 7, 7));
      const tq = w(10, 'wait') - 0.15;
      ctx.save(); const q = pop(t, P_[10].s - 0.1); if (q.s > 0) { ctx.translate(540, 360); ctx.scale(q.sx, q.sy); still(ctx, 'WHY WAIT?', 0, 0, 132, { fill: '#ffe2a6' }); } ctx.restore();
      const card = (i, t0, title, sub, draw) => {
        const p = pop(t, t0); if (p.s <= 0) return; const y = 600 + i * 380;
        ctx.save(); ctx.translate(540, y + 150); ctx.scale(p.sx, p.sy); ctx.translate(-540, -(y + 150));
        cel(ctx, rrP(90, y, 900, 330, 40), '#fff8ec', '#e6dac4', -6, -6, 5);
        draw(260, y + 165);
        kText(ctx, title, 640, y + 140, 66, { fill: '#fff4dc', line: TXT.line, outer: C.plum, ow: 0.1, lw: 0.18 });
        kText(ctx, sub, 640, y + 230, 50, { fill: '#f6e6c8', line: TXT.line, outer: C.plum, ow: 0.1, lw: 0.18 });
        ctx.restore();
      };
      card(0, w(11, 'france') - 0.15, 'FRANCE', 'PLANNED DEFENCE', (x, y) => {
        cel(ctx, roundPoly([[x - 120, y + 90], [x - 120, y - 20], [x - 60, y - 70], [x + 60, y - 70], [x + 120, y - 20], [x + 120, y + 90]], 18), '#a9a79e', '#8d8b83', -6, -6, 4.5);
        cel(ctx, rrP(x - 70, y - 20, 140, 24, 12), '#3f4352', '#2f3240', -2, -2, 3.5);
        const sh = new Path2D(); sh.moveTo(x, y - 110); sh.quadraticCurveTo(x + 60, y - 100, x + 60, y - 80); sh.quadraticCurveTo(x + 60, y - 20, x, y); sh.quadraticCurveTo(x - 60, y - 20, x - 60, y - 80); sh.quadraticCurveTo(x - 60, y - 100, x, y - 110);
        ctx.save(); ctx.translate(70, -10); cel(ctx, sh, '#c3cbd8', '#9aa6b8', -4, -4, 4); ctx.restore();
      });
      card(1, w(12, 'britain') - 0.15, 'BRITAIN', 'STILL ARMING', (x, y) => {
        const n = Math.floor(H.clamp((t - w(12, 'building') + 0.15) / 1.2) * 6);
        for (let i = 0; i < 6; i++) { const hx = x - 110 + (i % 3) * 110, hy = y - 40 + Math.floor(i / 3) * 90; const on = i < Math.max(2, n); ctx.save(); ctx.globalAlpha = on ? 1 : 0.25; cel(ctx, ellP(hx, hy + 18, 52, 12), '#6f7458', '#555a43', -2, -2, 3.5); const d = new Path2D(); d.moveTo(hx - 34, hy + 18); d.quadraticCurveTo(hx - 34, hy - 26, hx, hy - 26); d.quadraticCurveTo(hx + 34, hy - 26, hx + 34, hy + 18); d.closePath(); cel(ctx, d, '#6f7458', '#555a43', -4, -4, 3.5); ctx.restore(); }
      });
      card(2, w(13, 'both') - 0.15, 'BOTH', 'FEARED BOMBS', (x, y) => {
        ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#f2d58e'; ctx.lineWidth = 14; ctx.lineCap = 'round';
        [[-60, -0.5], [50, 0.35]].forEach(([dx, a]) => { const aa = a + Math.sin(t * 1.5 + dx) * 0.2; ctx.beginPath(); ctx.moveTo(x + dx, y + 60); ctx.lineTo(x + dx + Math.sin(aa) * 200, y + 60 - Math.cos(aa) * 200); ctx.stroke(); }); ctx.restore();
        [[-110, 70], [-50, 120], [10, 90], [70, 140], [120, 80]].forEach(([dx, h]) => cel(ctx, rrP(x + dx - 26, y + 90 - h, 52, h, 6), '#5d6276', '#474b5c', -3, -3, 3.5));
        eye(ctx, x - 22, y + 30, 11, 14, '#6b7fa8', 'normal', -1, [0, -1]); eye(ctx, x + 22, y + 30, 11, 14, '#6b7fa8', 'normal', 1, [0, -1]);
        sweat(ctx, x + 110, y - 30, 0.8);
      });
      if (t > tq) emote(ctx, '?', 900, 300, 110, pop(t, tq).s);
      vign(ctx, 0.22);
    } },

    // 6 FOREST: the MP's idea and the minister's answer
    { s: P_[14].s, draw(ctx, t) {
      const lt = t - P_[14].s, tNo = w(15, 'refused') - 0.15, tPriv = w(16, 'private') - 0.15;
      // wood-panelled office
      skyGrad(ctx, ['#7a5a44', '#8d6a52', '#6e5140']);
      ctx.fillStyle = 'rgba(0,0,0,0.12)'; for (let i = 0; i < 9; i++) ctx.fillRect(i * 130, 0, 8, HH);
      // window with dusk light
      cel(ctx, rrP(80, 560, 300, 420, 20), '#c9b48e', '#a99670', -4, -4, 5); ctx.fillStyle = PAL.wood; ctx.fillRect(224, 560, 12, 420); ctx.fillRect(80, 760, 300, 12);
      // map board with forest + ammo crates
      const mb = pop(t, P_[14].s - 0.1);
      if (mb.s > 0) { ctx.save(); ctx.translate(700, 760); ctx.scale(mb.sx, mb.sy);
        cel(ctx, rrP(-300, -220, 600, 440, 20), '#efe6cf', '#d3c6a6', -6, -6, 5);
        const r = H.rng(14); for (let i = 0; i < 16; i++) { const x = r.range(-250, 250), y = r.range(-170, 120); cel(ctx, roundPoly([[x, y - 60], [x + 34, y + 20], [x - 34, y + 20]], 8), '#5f7a55', '#4a6243', -3, -3, 3.5); }
        [[-90, 150], [0, 160], [90, 150]].forEach(([x, y]) => { cel(ctx, rrP(x - 40, y - 34, 80, 56, 6), PAL.wood, PAL.woodS, -3, -3, 4); ctx.fillStyle = '#efe6cf'; ctx.font = `700 22px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('AMMO', x, y + 2); });
        ctx.restore(); label(ctx, 'BLACK FOREST', 700, 560, 40, t, P_[14].s, PAL.paper); }
      // desk
      cel(ctx, rrP(-40, 1500, 1160, 420, 20), PAL.wood, PAL.woodS, -10, -10, 5);
      person(ctx, 250, 1580, 0.62, { ...MP, arms: 'point', look: [0.6, -0.2], eyes: t > tPriv + 0.1 ? 'shock' : 'normal', mouth: t > tPriv + 0.1 ? 'O' : 'flat', brows: t > tPriv ? 'worried' : 'stern' });
      const minOn = t > tNo - 0.4;
      person(ctx, 820, 1600, 0.66, { ...MIN, flip: -1, arms: minOn ? 'fold' : 'down', look: [-0.5, 0], eyes: t > tPriv ? 'happy' : 'normal', brows: minOn ? 'smug' : 'stern', mouth: 'flat' });
      if (t > tNo) sweat(ctx, 930, 1040, 0.9);
      label(ctx, 'AN MP', 250, 1660, 44, t, w(14, 'mp') - 0.15, PAL.paper);
      label(ctx, 'AIR MINISTER', 820, 1660, 44, t, w(15, 'air') - 0.15, PAL.paper);
      // speech bubbles
      const b1 = pop(t, w(14, 'burning') - 0.15); if (b1.s > 0 && t < tNo + 0.1) { bubble(ctx, 400, 1060, 520, 170, [300, 1180], [b1.sx, b1.sy]); kText(ctx, 'BURN IT?', 400, 1085, 76, { fill: '#ffe2a6', line: TXT.line, outer: C.plum, ow: 0.1, lw: 0.18 }); }
      const b2 = pop(t, tNo); if (b2.s > 0) { bubble(ctx, 720, 1080, 340, 170, [800, 1200], [b2.sx, b2.sy]); kText(ctx, 'NO.', 720, 1110, 96, { fill: '#fff4dc', line: TXT.line, outer: C.plum, ow: 0.1, lw: 0.18 }); }
      big(ctx, 'BURN THE FOREST?', 540, 380, 100, t, w(14, 'burning') - 0.15, { fill: '#fff4dc' });
      stamp(ctx, 'PRIVATE PROPERTY', 540, 1340, 84, t, tPriv, PAL.brick, -0.07);
      if (t > tNo) label(ctx, '(REPORTEDLY)', 540, 500, 44, t, w(15, 'reportedly') - 0.15, PAL.paper);
      vign(ctx, 0.38);
    } },

    // 7 EIGHT MONTHS: calendar flips, then the attack date
    { s: P_[17].s, draw(ctx, t) {
      const lt = t - P_[17].s, tMay = w(18, 'germany') - 0.15;
      if (t < tMay) {
        skyGrad(ctx, ['#d9ccb0', '#c9b896']);
        const months = ['SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB', 'MAR', 'APR', 'MAY'];
        const f0 = w(17, 'lasted') - 0.15, f1 = w(17, 'months') + 0.1, k = H.clamp((t - f0) / (f1 - f0)) * 8, idx = Math.floor(k), fr = k - idx;
        // calendar block
        cel(ctx, rrP(240, 760, 600, 640, 40), '#fff8ec', '#e6dac4', -8, -8, 5);
        cel(ctx, rrP(240, 760, 600, 150, 40), PAL.brick, PAL.brickS, -6, -6, 5);
        [340, 740].forEach((x) => cel(ctx, rrP(x - 14, 720, 28, 90, 14), '#8e939c', '#6e737c', -2, -2, 4));
        const cur = months[Math.min(8, idx)];
        kText(ctx, idx < 4 ? '1939' : '1940', 540, 865, 70, { fill: '#fff4dc', line: '#6a2a2e', outer: C.plum, ow: 0.08, lw: 0.16 });
        kText(ctx, cur, 540, 1180, 220, { fill: '#fff4dc', line: TXT.line, outer: C.plum, ow: 0.08, lw: 0.16 });
        if (idx < 8 && fr > 0.5) { ctx.save(); ctx.translate(540, 910); ctx.scale(1, -Math.cos((fr - 0.5) * Math.PI)); cel(ctx, rrP(-300, 0, 600, 480, 30), '#f4ecd8', '#e0d4b8', -4, -4, 4); ctx.restore(); }
        const n = Math.min(8, Math.max(0, idx));
        numPop(ctx, n + (n === 1 ? ' MONTH' : ' MONTHS'), 540, 1600, 116, t, w(17, 'eight') - 0.15, { fill: '#ffe2a6' });
        big(ctx, 'THE QUIET', 540, 400, 124, t, P_[17].s - 0.1, { fill: '#fff4dc' });
      } else {
        const z = 1 + 0.08 * H.ease.out(H.clamp((t - tMay) / 2));
        ctx.save(); ctx.translate(540, 1000); ctx.scale(z, z); ctx.translate(-540, -1000);
        mapBase(ctx, t, {});
        const from = [[CEN.DE[0] - 40, CEN.DE[1] - 60], [CEN.DE[0] - 60, CEN.DE[1] + 40], [CEN.DE[0] - 30, CEN.DE[1] + 120]];
        from.forEach((f, i) => { const pts = bez(f, [f[0] - 60, f[1] - 30], [CEN.FR[0] + 100, CEN.FR[1] - 140 + i * 50], [CEN.FR[0] + 30, CEN.FR[1] - 90 + i * 60]); dotted(ctx, pts, grow(t, w(18, 'struck') - 0.15 + i * 0.12, 0.6), PAL.brick, 9, 26, 1.3); });
        label(ctx, 'FRANCE', CEN.FR[0], CEN.FR[1] + 40, 40, t, tMay, '#fff4dc'); label(ctx, 'GERMANY', CEN.DE[0], CEN.DE[1] + 10, 40, t, tMay, '#fff4dc');
        ctx.restore();
        stamp(ctx, '10 MAY 1940', 540, 400, 110, t, w(18, 'may') - 0.15, PAL.brick, -0.06);
        label(ctx, 'THE PHONEY WAR ENDS', 540, 1560, 52, t, w(18, '1940') - 0.1, PAL.paper);
      }
      vign(ctx, 0.3);
    } },

    // 8 END: loop to the hook frame
    { s: P_[19].s, draw(ctx, t) {
      hookFrame(ctx, t - P_[19].s + 2.2, { warm: 0.5, look: [-0.4, 0.5] });
      big(ctx, 'SMART PATIENCE?', 540, 330, 104, t, w(19, 'smart') - 0.15, { fill: '#fff4dc' });
      big(ctx, 'MISSED CHANCE?', 540, 470, 104, t, w(19, 'missed') - 0.15, { fill: '#ffe2a6' });
      if (t > w(19, 'chance') + 0.2) label(ctx, 'COMMENT BELOW', 540, 1250, 56, t, w(19, 'chance') + 0.2, PAL.leaf);
      vign(ctx, 0.3);
    } },
  ];

  // transition: a flurry of leaflets sweeps across diagonally, revealing the next scene
  function paperWipe(ctx, u, drawB) {
    const e = H.ease.inOut(H.clamp(u)), edge = -400 + e * (W + 800);
    ctx.save(); ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(edge + 300, 0); ctx.lineTo(edge - 300, HH); ctx.lineTo(-10, HH); ctx.closePath(); ctx.clip(); drawB(); ctx.restore();
    const r = H.rng(Math.floor(u * 20) + 9);
    for (let i = 0; i < 46; i++) { const yy = r.range(0, HH), xx = edge + 300 - yy * (600 / HH) + r.range(-160, 160); leaflet(ctx, xx, yy, r.range(1.2, 2.2), r.range(-1, 1), r.range(0.3, 1)); }
  }
  const CUTS = scenes.slice(1).map((sc) => { const prev = P_.filter((p) => p.e <= sc.s + 0.01).pop(); return { t: (prev.e + sc.s) / 2 }; });
  const CUTW = 0.4;
  function explainer(ctx, W_, H_, t0) {
    const t = q15(t0);
    let i = 0; for (let j = 0; j < CUTS.length; j++) if (t >= CUTS[j].t - CUTW / 2) i = j + 1;
    const c = CUTS[i - 1];
    if (c && t < c.t + CUTW / 2) { scenes[i - 1].draw(ctx, t); paperWipe(ctx, (t - (c.t - CUTW / 2)) / CUTW, () => scenes[i].draw(ctx, t)); }
    else scenes[i].draw(ctx, t);
  }
  function thumbnail(ctx) { scenes[0].draw(ctx, 1.2); }

  function scoreSound(k) {
    const pop_ = (at, f = 600, g = 0.5, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const hit = (at) => { k.play('thud', at, { f: 110, gain: 0.5 }); pop_(at, 500, 0.5, 0, false); };
    const rustle = (at, dur = 0.35, g = 0.16) => k.noise(at, { dur, color: 'white', filter: 'bandpass', f: 3200, q: 1.2, gain: g, a: 0.02, minor: true });
    CUTS.forEach((c) => { k.play('whoosh', c.t - 0.2, { dur: 0.45, gain: 0.22 }); rustle(c.t - 0.15, 0.4, 0.14); });
    // hook: engine drone + paper
    k.noise(0.0, { dur: 2.6, color: 'brown', filter: 'lowpass', f: 260, gain: 0.12, a: 0.02 });
    for (let i = 0; i < 6; i++) rustle(0.1 + i * 0.4, 0.25, 0.1);
    hit(w(0, 'paper') - 0.15); k.play('ding', w(0, 'paper') + 0.05, { f: 'E4', gain: 0.18 });
    // declare
    k.play('whoosh', w(1, 'invaded') - 0.2, { dur: 0.6, gain: 0.25 }); pop_(w(1, 'poland') - 0.15, 600, 0.4);
    pop_(w(2, 'britain') - 0.15, 640, 0.4, -0.3); pop_(w(2, 'france') - 0.15, 680, 0.4, 0.3); k.play('stamp', w(2, 'war') - 0.15, { gain: 0.55 });
    // nothing
    for (let i = 0; i < 3; i++) k.play('tick', P_[3].s + i * 0.45, { f: 500, gain: 0.08, minor: true });
    pop_(w(3, 'nothing') - 0.15, 420, 0.35, 0, false);
    // saar
    for (let i = 0; i < 14; i++) k.play('tick', P_[4].s + i * 0.32, { f: 260, gain: 0.08, minor: true });
    k.play('impact', w(4, 'kilometers') - 0.15, { gain: 0.4 });
    for (let i = 0; i < 12; i++) pop_(w(5, 'dozen') - 0.15 + i * 0.06, 520 + i * 25, 0.25);
    k.play('error', w(6, 'walked') - 0.1, { f: 'D3', gain: 0.18 });
    // leaflets
    k.noise(P_[7].s, { dur: 2.6, color: 'brown', filter: 'lowpass', f: 240, gain: 0.1, a: 0.3 });
    for (let i = 0; i < 10; i++) rustle(w(8, 'dropping') + i * 0.18, 0.2, 0.09);
    pop_(w(8, 'leaflets') - 0.15, 620, 0.45, -0.2, false); hit(w(8, 'not') - 0.15);
    k.play('whoosh', w(9, 'the') - 0.2, { dur: 0.5, gain: 0.28 }); k.play('stamp', w(9, 'confetti') - 0.15, { gain: 0.5 });
    // why
    pop_(P_[10].s - 0.1, 640, 0.45, 0, false);
    pop_(w(11, 'france') - 0.15, 600, 0.45); pop_(w(12, 'britain') - 0.15, 640, 0.45); pop_(w(13, 'both') - 0.15, 680, 0.45);
    for (let i = 0; i < 6; i++) k.play('tick', w(12, 'building') + i * 0.2, { f: 700, gain: 0.08, minor: true });
    // forest
    pop_(P_[14].s, 560, 0.35); k.play('whoosh', w(14, 'burning') - 0.2, { dur: 0.4, gain: 0.2 }); pop_(w(14, 'burning') - 0.15, 640, 0.45, -0.3, false);
    k.play('error', w(15, 'refused') - 0.1, { f: 'C3', gain: 0.2 }); k.play('stamp', w(16, 'private') - 0.15, { gain: 0.6 });
    // months
    for (let i = 0; i < 8; i++) rustle(w(17, 'lasted') - 0.15 + i * 0.19, 0.12, 0.12);
    k.play('ding', w(17, 'months') - 0.1, { f: 'A3', gain: 0.2 }); k.play('impact', w(18, 'struck') - 0.15, { gain: 0.45 }); k.play('stamp', w(18, 'may') - 0.15, { gain: 0.55 });
    // end
    pop_(w(19, 'smart') - 0.15, 600, 0.45, -0.2, false); pop_(w(19, 'missed') - 0.15, 640, 0.45, 0.2, false); k.play('ding', w(19, 'chance') + 0.3, { f: 'C5', gain: 0.26 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
