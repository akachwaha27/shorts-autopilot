// ===== Kawaii Anime (serious muted winter palette: midnight blue, frost, slate, river teal, brick; no neon), vertical: "Why is escaping North Korea so hard?" =====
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
  const P_ = [{"s": 0.25, "e": 3.34, "text": "Why travel 3,000 miles to escape North Korea?", "words": [["why", 0.25], ["travel", 0.51], ["3000", 1.02], ["miles", 1.37], ["to", 1.79], ["escape", 1.97], ["north", 2.48], ["korea", 2.91]]}, {"s": 3.88, "e": 6.58, "text": "The way south is only four kilometers across.", "words": [["the", 3.88], ["way", 4.1], ["south", 4.32], ["is", 4.68], ["only", 4.83], ["four", 5.12], ["kilometers", 5.41], ["across", 6.14]]}, {"s": 6.98, "e": 8.12, "text": "But that's the DMZ:", "words": [["but", 6.98], ["thats", 7.22], ["the", 7.63], ["dmz", 7.87]]}, {"s": 8.59, "e": 11.1, "text": "mines, fences, and guards on both sides.", "words": [["mines", 8.59], ["fences", 8.99], ["and", 9.48], ["guards", 9.72], ["on", 10.21], ["both", 10.37], ["sides", 10.69]]}, {"s": 11.47, "e": 13.92, "text": "So people cross a river into China instead,", "words": [["so", 11.47], ["people", 11.61], ["cross", 12.03], ["a", 12.38], ["river", 12.45], ["into", 12.8], ["china", 13.08], ["instead", 13.43]]}, {"s": 14.33, "e": 15.24, "text": "wading in summer,", "words": [["wading", 14.33], ["in", 14.72], ["summer", 14.85]]}, {"s": 15.6, "e": 17.24, "text": "creeping over the ice in winter.", "words": [["creeping", 15.6], ["over", 16.11], ["the", 16.36], ["ice", 16.55], ["in", 16.73], ["winter", 16.86]]}, {"s": 17.61, "e": 19.64, "text": "But China calls them illegal migrants,", "words": [["but", 17.61], ["china", 17.8], ["calls", 18.11], ["them", 18.43], ["illegal", 18.68], ["migrants", 19.13]]}, {"s": 20.0, "e": 21.74, "text": "and sends back the ones it catches.", "words": [["and", 20.0], ["sends", 20.18], ["back", 20.5], ["the", 20.75], ["ones", 20.93], ["it", 21.18], ["catches", 21.31]]}, {"s": 22.12, "e": 24.75, "text": "So the real escape is a secret trip through China,", "words": [["so", 22.12], ["the", 22.25], ["real", 22.45], ["escape", 22.71], ["is", 23.1], ["a", 23.24], ["secret", 23.3], ["trip", 23.7], ["through", 23.96], ["china", 24.42]]}, {"s": 25.16, "e": 26.85, "text": "all the way to Southeast Asia.", "words": [["all", 25.16], ["the", 25.37], ["way", 25.58], ["to", 25.79], ["southeast", 25.93], ["asia", 26.57]]}, {"s": 27.23, "e": 30.31, "text": "In 2009, more than twenty-nine hundred made it.", "words": [["in", 27.23], ["2009", 27.39], ["more", 27.73], ["than", 28.06], ["twentynine", 28.39], ["hundred", 29.23], ["made", 29.81], ["it", 30.14]]}, {"s": 30.71, "e": 33.06, "text": "In the first half of 2026?", "words": [["in", 30.71], ["the", 30.95], ["first", 31.3], ["half", 31.88], ["of", 32.35], ["2026", 32.59]]}, {"s": 33.57, "e": 34.54, "text": "Just sixty-three.", "words": [["just", 33.57], ["sixtythree", 33.85]]}, {"s": 34.91, "e": 38.54, "text": "North Korea even lays strips of sand to record footprints.", "words": [["north", 34.91], ["korea", 35.29], ["even", 35.67], ["lays", 35.97], ["strips", 36.27], ["of", 36.73], ["sand", 36.88], ["to", 37.18], ["record", 37.33], ["footprints", 37.79]]}, {"s": 39.01, "e": 41.95, "text": "So, four kilometers, or three thousand miles?", "words": [["so", 39.01], ["four", 39.18], ["kilometers", 39.5], ["or", 40.32], ["three", 40.48], ["thousand", 40.89], ["miles", 41.54]]}];
  const BEATS = P_.map((p) => ({ s: p.s, e: p.e, text: p.text }));
  const DURATION = P_[P_.length - 1].e + 0.95;
  const w = (i, word, n = 1) => { let k = 0; const f = P_[i].words.find((x) => x[0] === word && ++k === n); if (!f) throw new Error('no word ' + word); return f[1]; };

  // ---------- serious winter palette: midnight blue, frost, slate, birch, river teal, brick (no neon) ----------
  const PAL = {
    coat: '#6f7f6a', coatS: '#55644f', hairD: '#2a2426', skin: '#f6dcc6', skinS: '#dfb79c',
    paper: '#efe8d8', paperS: '#d3c8b0', brick: '#a5523f', brickS: '#7e3c2f', gold: '#d8b25a', goldS: '#ad8a3c',
    snow: '#eef2f8', snowS: '#c4cede', snowD: '#a7b3c8', rock: '#6d7590', rockS: '#555c75',
    wood: '#6e5444', woodS: '#523e32', steel: '#6c7a8e', steelS: '#556274', wire: '#3a3f52',
    river: '#4d6e80', riverS: '#3d5a6b', riverL: '#7d9cad', ice: '#d8e6ef', iceS: '#a9c0d0',
    navy: '#3e4a68', navyS: '#2e3852', olive: '#66704f', oliveS: '#4f5840', sand: '#dccaa2', sandS: '#c2ad80',
    land: '#d4c7a4', landS: '#b9aa82', sea: '#9db2c2', seaS: '#86a0b2', lamp: '#f2d9a0', berry: '#9a4a55', berryS: '#783842',
  };
  const TXT = { fill: '#f6f1e6', line: '#3e4a68' };
  const big = (ctx, s, x, y, size, t, t0, o = {}) => kWord(ctx, s, x, y, size, t, t0, 0.03, { outer: C.plum, ow: 0.1, lw: 0.17, track: size * 0.04, fill: TXT.fill, line: TXT.line, ...o });
  const still = (ctx, s, x, y, size, o = {}) => kText(ctx, s, x, y, size, { outer: C.plum, ow: 0.1, lw: 0.17, fill: TXT.fill, line: TXT.line, ...o });
  const label = (ctx, s, x, y, size, t, t0, fill = PAL.paper) => { const p = pop(t, t0); if (p.s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p.sx, p.sy); tag(ctx, 0, 0, s, fill, 1, size); ctx.restore(); };
  const numPop = (ctx, str, x, y, size, t, t0, o = {}) => { const n = pop(t, t0, 1.2); if (n.s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(n.sx, n.sy); kText(ctx, str, 0, 0, size, { fill: o.fill || TXT.fill, line: o.line || TXT.line, outer: C.plum, ow: 0.08, lw: 0.16 }); ctx.restore(); };
  const grow = (t, t0, d) => H.ease.out(H.clamp((t - t0) / d));
  function vign(ctx, a = 0.45) { H.vignette(ctx, W, HH, a, '24,28,44'); }
  function sky(ctx, t, cols, seed, stars = true, cloudA = 0.14) {
    const g = ctx.createLinearGradient(0, 0, 0, HH); cols.forEach((c, i) => g.addColorStop(i / (cols.length - 1), c)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    const r = H.rng(seed);
    if (stars) for (let i = 0; i < 50; i++) { const k = 0.5 + 0.5 * Math.sin(t * r.range(1, 3) + i); ctx.fillStyle = `rgba(240,244,255,${0.12 + 0.45 * k})`; ctx.fill(ellP(r.range(0, W), r.range(0, 950), 2.6, 2.6)); }
    ctx.save(); ctx.globalAlpha = cloudA; ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 4; i++) { const s = r.range(1.2, 2.1), x = ((r.range(0, W + 500) + t * r.range(10, 20)) % (W + 500)) - 250, y = r.range(160, 900); ctx.fill(cloudP(x, y, s)); }
    ctx.restore();
  }
  function moon(ctx, x, y, R) {
    const g = ctx.createRadialGradient(x, y, R * 0.6, x, y, R * 2.6); g.addColorStop(0, 'rgba(240,236,220,0.35)'); g.addColorStop(1, 'rgba(240,236,220,0)');
    ctx.fillStyle = g; ctx.fillRect(x - R * 3, y - R * 3, R * 6, R * 6);
    cel(ctx, ellP(x, y, R, R), '#f3eedc', '#d9d2ba', -R * 0.15, -R * 0.15, 4);
    ctx.fillStyle = 'rgba(190,180,150,0.45)'; ctx.fill(ellP(x + R * 0.3, y + R * 0.2, R * 0.18, R * 0.15)); ctx.fill(ellP(x - R * 0.25, y - R * 0.3, R * 0.12, R * 0.1));
  }
  function hills(ctx, y, col, colS, seed, amp = 60) {
    const r = H.rng(seed), pts = [[-60, HH + 40]];
    for (let x = -60; x <= W + 60; x += 120) pts.push([x, y + Math.sin(x * 0.006 + seed) * amp + r.range(-20, 20)]);
    pts.push([W + 60, HH + 40]);
    cel(ctx, roundPoly(pts, 40), col, colS, -14, -10, 4.5);
  }
  function snowfall(ctx, t, seed, n = 70, a = 0.85, wind = 40) {
    const r = H.rng(seed); ctx.save(); ctx.fillStyle = '#ffffff';
    for (let i = 0; i < n; i++) {
      const sp = r.range(70, 170), x0 = r.range(0, W), y0 = r.range(0, HH), sz = r.range(3, 9);
      const y = (y0 + t * sp) % (HH + 40) - 20, x = (x0 + t * wind + Math.sin(t * 1.3 + i) * 18 + W * 4) % W;
      ctx.globalAlpha = a * r.range(0.4, 1); ctx.fill(ellP(x, y, sz, sz));
    }
    ctx.restore();
  }
  function speedLines(ctx, cx, cy, t, n = 28, col = '#f4f1e8', r0 = 380, alpha = 0.4) {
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
    ctx.fillStyle = 'rgba(255,248,236,0.9)'; ctx.fill(rrP(-tw / 2, -th / 2, tw, th, 18));
    ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.stroke(rrP(-tw / 2, -th / 2, tw, th, 18));
    ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(str, 0, 4);
    ctx.restore();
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

  const ESC = { hs: 'beanie', capCol: PAL.berry, band: '#e9dfc9', coat: '#6f7f6a', coatS: '#55644f', pants: '#3f4556', shirt: '#e9e2d2', iris: '#5a6f8f', hair: '#2a2426', brows: 'worried', mouth: 'flat', long: true, scarf: PAL.gold, scarfS: PAL.goldS, skin: '#f4d8c2', skinS: '#dbb49a' };
  const COP = { hs: 'cap', capCol: PAL.navy, coat: PAL.navy, coatS: PAL.navyS, pants: '#2f3546', shirt: '#dfe3ea', tie: '#2e3350', buttons: true, brows: 'stern', iris: '#4a4a5a', hair: '#1f1c1e', mouth: 'flat' };

  // ---------- props ----------
  function fence(ctx, x0, x1, yb, h, gap = 92, glint = 0) {
    for (let x = x0; x <= x1 + 1; x += gap) cel(ctx, rrP(x - 7, yb - h, 14, h + 6, 4), PAL.steel, PAL.steelS, -2, -2, 3.5);
    ctx.save(); ctx.strokeStyle = PAL.wire; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    for (let k = 1; k <= 4; k++) { const y = yb - h * k / 4.6; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
      for (let x = x0 + 20; x < x1; x += 46) { ctx.beginPath(); ctx.moveTo(x - 6, y - 6); ctx.lineTo(x + 6, y + 6); ctx.moveTo(x + 6, y - 6); ctx.lineTo(x - 6, y + 6); ctx.stroke(); } }
    ctx.lineWidth = 3; for (let x = x0; x < x1; x += 22) { ctx.beginPath(); ctx.ellipse(x + 11, yb - h - 12, 13, 13, 0, 0, TAU); ctx.stroke(); }
    ctx.restore();
    if (glint > 0) { const gx = x0 + (x1 - x0) * glint; sparkle(ctx, gx, yb - h * 0.6, 22, C.white, glint * 3); }
  }
  function tower(ctx, x, yb, s, light = 0, dir = 1, t = 0) {
    ctx.save(); ctx.translate(x, yb); ctx.scale(s, s);
    if (light > 0) { const sw = Math.sin(t * 1.4) * 0.25; ctx.save(); ctx.rotate(sw * dir); ctx.fillStyle = `rgba(242,217,160,${0.22 * light})`; ctx.beginPath(); ctx.moveTo(0, -300); ctx.lineTo(dir * 520, 40); ctx.lineTo(dir * 260, 120); ctx.closePath(); ctx.fill(); ctx.restore(); }
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 6; ctx.lineCap = 'round';
    [[-60, 0, -36, -260], [60, 0, 36, -260], [-52, -60, 46, -140], [52, -60, -46, -140], [-44, -150, 40, -240], [44, -150, -40, -240]].forEach(([a, b, c, d]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); });
    ctx.restore();
    cel(ctx, rrP(-70, -350, 140, 100, 12), PAL.wood, PAL.woodS, -6, -6, 4.5);
    ctx.fillStyle = light > 0 ? PAL.lamp : '#3a3f52'; ctx.fill(rrP(-48, -330, 96, 42, 8));
    cel(ctx, roundPoly([[-96, -346], [0, -410], [96, -346]], 8), '#5c5a66', '#46444f', -4, -4, 4.5);
    ctx.restore();
  }
  function mineSign(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-7, -10, 14, 120, 4), PAL.wood, PAL.woodS, -2, -2, 3.5);
    const tri = roundPoly([[0, -110], [80, 26], [-80, 26]], 14);
    cel(ctx, tri, PAL.brick, PAL.brickS, -4, -4, 4.5);
    cel(ctx, roundPoly([[0, -78], [52, 12], [-52, 12]], 8), '#f3ead8', '#d8ccb4', -2, -2, 0);
    ctx.fillStyle = C.plum; ctx.font = `700 70px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText('!', 0, 6);
    ctx.restore();
  }
  function footprint(ctx, x, y, s, rot, a = 1) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(120,96,64,0.55)';
    ctx.fill(ellP(0, -10, 16, 26)); ctx.fill(ellP(0, 26, 12, 14));
    ctx.restore();
  }
  function bus(ctx, x, y, s, flip = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s);
    cel(ctx, rrP(-80, -52, 160, 86, 22), '#7c8fa8', '#62748c', -5, -5, 4);
    for (let i = 0; i < 3; i++) { ctx.fillStyle = PAL.lamp; ctx.fill(rrP(-62 + i * 44, -38, 34, 28, 6)); }
    cel(ctx, ellP(-46, 36, 16, 16), '#3a3f52', '#2a2e3d', -2, -2, 4); cel(ctx, ellP(46, 36, 16, 16), '#3a3f52', '#2a2e3d', -2, -2, 4);
    ctx.restore();
  }
  function camPole(ctx, x, y, t, s = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-8, 0, 16, 260, 5), PAL.steel, PAL.steelS, -2, -2, 3.5);
    ctx.save(); ctx.translate(0, 4); ctx.rotate(0.35 + Math.sin(t * 1.2) * 0.12);
    cel(ctx, rrP(-80, -34, 120, 60, 14), '#e3e6ec', '#bfc5d0', -4, -4, 4);
    cel(ctx, ellP(-84, -4, 18, 22), '#3a3f52', '#2a2e3d', -2, -2, 4);
    if (Math.floor(t * 2) % 2 === 0) { ctx.fillStyle = '#d9534f'; ctx.fill(ellP(20, -14, 8, 8)); }
    ctx.restore(); ctx.restore();
  }
  function signpost(ctx, x, y, s, str, sz = 64) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-10, -300, 20, 300, 5), PAL.wood, PAL.woodS, -2, -2, 4);
    ctx.font = `700 ${sz}px ${FONT}`; const tw = ctx.measureText(str).width + 70;
    const p = roundPoly([[-tw / 2, -350], [tw / 2, -350], [tw / 2 + 44, -300], [tw / 2, -250], [-tw / 2, -250]], 10);
    cel(ctx, p, PAL.paper, PAL.paperS, -4, -4, 4.5);
    ctx.fillStyle = C.plum; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(str, 10, -298);
    ctx.restore();
  }

  // ---------- the hook frame (also the loop end) ----------
  function hookFrame(ctx, t, o = {}) {
    const z = 1 + 0.035 * Math.min(1, t / 3.5);
    sky(ctx, t, ['#232b45', '#38446a', '#6f7a9c', '#aeb5c9'], 11, true, 0.1);
    moon(ctx, 820, 520, 62);
    ctx.save(); ctx.translate(540, 1300); ctx.scale(z, z); ctx.translate(-540, -1300);
    hills(ctx, 1080, '#8a93ad', '#737c97', 3, 50);
    tower(ctx, 150, 1190, 0.55, 1, 1, t); tower(ctx, 930, 1185, 0.55, 1, -1, t + 1.3);
    fence(ctx, -20, 1100, 1210, 110, 70);
    hills(ctx, 1230, PAL.snow, PAL.snowS, 7, 18);
    // her footprints come from the far right: the long way round
    for (let i = 0; i < 9; i++) { const u = i / 8; footprint(ctx, 980 - u * 360 + (i % 2) * 16, 1300 + u * 330, 0.6 + u * 0.5, -0.9 + u * 0.3, 0.9); }
    signpost(ctx, 870, 1560, 0.85, '3,000 MI', 66);
    const bb = bob(t, 0, 5);
    person(ctx, 480, 1620 + bb * 0.2, 1.28, { ...ESC, look: o.look || [0.1, 0.1], eyes: o.eyes || 'normal', brows: o.brows || 'worried', mouth: o.mouth || 'flat', tilt: Math.sin(t * 1.1) * 0.03 });
    ctx.restore();
    snowfall(ctx, t, 21, 80, 0.8, 30);
    vign(ctx, 0.5);
  }

  // ---------- scenes ----------
  const scenes = [
    // 0 HOOK: finished frame at t=0, hook text full size
    { s: 0, draw(ctx, t) {
      hookFrame(ctx, t);
      still(ctx, 'THE LONG', 540, 330, 136, { fill: '#f6f1e6' });
      still(ctx, 'WAY OUT', 540, 480, 150, { fill: '#ffd9a0' });
      const k = pop(t, w(0, '3000') - 0.15); if (k.s > 0) { sparkle(ctx, 1000, 1150, 26 * k.s, C.butter, t * 2); sparkle(ctx, 760, 1180, 16 * k.s, C.white, -t * 2); }
    } },

    // 1 DMZ: side view of the strip, 4 km, mines / fences / guards
    { s: P_[1].s, draw(ctx, t) {
      const lt = t - P_[1].s, z = 1 + 0.05 * H.clamp(lt / 7);
      sky(ctx, t, ['#9fb0c8', '#c7d0de', '#e4e7ec'], 31, false, 0.4);
      ctx.save(); ctx.translate(540, 1250); ctx.scale(z, z); ctx.translate(-540, -1250);
      hills(ctx, 1060, '#9aa6bd', '#8592aa', 4, 40);
      cel(ctx, rrP(-40, 1200, 1160, 800, 0), '#cfd6c4', '#b6bfaa', -10, -10, 5);
      // the strip
      ctx.save(); ctx.fillStyle = '#c3c39f'; ctx.fillRect(250, 1206, 580, 600); ctx.restore();
      const gl = H.clamp((t - w(3, 'fences') + 0.1) / 0.6);
      fence(ctx, 230, 260, 1220, 150, 30, 0); fence(ctx, 820, 850, 1220, 150, 30, 0);
      fence(ctx, 230, 260, 1500, 150, 30, 0); fence(ctx, 820, 850, 1500, 150, 30, 0);
      const lg = t > w(3, 'guards') - 0.15 ? 1 : 0;
      tower(ctx, 120, 1330, 0.75, lg, 1, t); tower(ctx, 960, 1330, 0.75, t > w(3, 'both') - 0.15 ? 1 : lg, -1, t + 1);
      const ms = w(3, 'mines') - 0.15;
      [[400, 1330], [560, 1460], [700, 1320], [470, 1620], [660, 1640]].forEach(([x, y], i) => { const p = pop(t, ms + i * 0.07); if (p.s > 0) { ctx.save(); ctx.translate(x, y); ctx.scale(p.sx * 0.62, p.sy * 0.62); mineSign(ctx, 0, 0, 1); ctx.restore(); } });
      if (gl > 0 && gl < 1) { sparkle(ctx, 245, 1150, 22, C.white, gl * 4); sparkle(ctx, 835, 1150, 22, C.white, gl * 4); }
      ctx.restore();
      // 4 km dimension
      const dk = grow(t, w(1, 'four') - 0.2, 0.4);
      if (dk > 0) {
        ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 8; ctx.lineCap = 'round'; const cx = 540, hw = 290 * dk;
        ctx.beginPath(); ctx.moveTo(cx - hw, 1000); ctx.lineTo(cx + hw, 1000); ctx.moveTo(cx - hw, 960); ctx.lineTo(cx - hw, 1040); ctx.moveTo(cx + hw, 960); ctx.lineTo(cx + hw, 1040); ctx.stroke(); ctx.restore();
      }
      numPop(ctx, '4 KM', 540, 950, 128, t, w(1, 'four') - 0.15, { fill: '#ffe2a6' });
      big(ctx, 'THE WAY SOUTH', 540, 330, 104, t, P_[1].s - 0.1);
      label(ctx, 'NORTH', 130, 1180 + 0, 44, t, P_[1].s + 0.2, '#e3e7f0');
      label(ctx, 'SOUTH', 950, 1180, 44, t, P_[1].s + 0.3, '#e3e7f0');
      stamp(ctx, 'DMZ', 540, 560, 120, t, w(2, 'dmz') - 0.15, PAL.brick, -0.08);
      label(ctx, 'MINES', 220, 760, 50, t, w(3, 'mines') - 0.15, '#f3d9cf');
      label(ctx, 'FENCES', 540, 760, 50, t, w(3, 'fences') - 0.15, '#e3e7f0');
      label(ctx, 'GUARDS', 860, 760, 50, t, w(3, 'guards') - 0.15, '#f2e6c4');
      vign(ctx, 0.3);
    } },

    // 2 RIVER: wade in summer, creep over the ice in winter
    { s: P_[4].s, draw(ctx, t) {
      const lt = t - P_[4].s, wi = H.clamp((t - (w(6, 'creeping') - 0.25)) / 0.45);
      const skyC = [H.mix('#24324a', '#2a3048', wi), H.mix('#3d5a66', '#4a5373', wi), H.mix('#7e9a94', '#9aa3bb', wi)].map((c) => H.rgba(c));
      sky(ctx, t, skyC, 41, true, 0.1); moon(ctx, 230, 420, 50);
      hills(ctx, 1000, H.rgba(H.mix('#4f6655', '#a9b4c8', wi)), H.rgba(H.mix('#3f5446', '#8d99b0', wi)), 9, 40);
      // river
      const rc = H.rgba(H.mix(PAL.river, PAL.ice, wi)), rs = H.rgba(H.mix(PAL.riverS, PAL.iceS, wi));
      cel(ctx, rrP(-40, 1080, 1160, 460, 0), rc, rs, 0, -10, 0);
      ctx.save(); ctx.strokeStyle = wi < 0.5 ? 'rgba(220,235,240,0.5)' : 'rgba(255,255,255,0.8)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      for (let i = 0; i < 12; i++) { const r = H.rng(100 + i), y = r.range(1110, 1520), x = ((r.range(0, 1200) + (wi < 0.5 ? t * 60 : 0)) % 1300) - 100; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + r.range(60, 140), y + (wi < 0.5 ? 0 : r.range(-20, 20))); ctx.stroke(); }
      ctx.restore();
      // banks
      cel(ctx, roundPoly([[-60, 1040], [140, 1060], [200, 1560], [-60, 1600]], 30), H.rgba(H.mix('#5d6e52', PAL.snow, wi)), H.rgba(H.mix('#4a5942', PAL.snowS, wi)), -8, -8, 4.5);
      cel(ctx, roundPoly([[1140, 1040], [930, 1060], [880, 1560], [1140, 1600]], 30), H.rgba(H.mix('#5d6e52', PAL.snow, wi)), H.rgba(H.mix('#4a5942', PAL.snowS, wi)), -8, -8, 4.5);
      cel(ctx, rrP(-40, 1560, 1160, 400, 0), H.rgba(H.mix('#4a5942', PAL.snowS, wi)), H.rgba(H.mix('#3c4836', PAL.snowD, wi)), 0, -8, 4.5);
      // her crossing
      const sumU = H.clamp((t - P_[4].s) / (w(6, 'creeping') - P_[4].s)), winU = H.clamp((t - w(6, 'creeping') + 0.2) / (P_[6].e - w(6, 'creeping') + 0.6));
      const px = wi < 1 ? 280 + sumU * 260 : 540 + winU * 250, py = wi < 1 ? 1470 : 1420;
      if (wi < 1) {
        person(ctx, px, py, 0.7, { ...ESC, coat: '#7c8b6e', scarf: null, hs: 'beanie', walk: lt * 0.6, look: [0.6, -0.2], tilt: 0.04 });
        // water in front of her legs
        ctx.save(); ctx.globalAlpha = 0.85 * (1 - wi); cel(ctx, rrP(px - 150, py - 130, 300, 150, 40), PAL.river, PAL.riverS, 0, -6, 0); ctx.restore();
        ctx.save(); ctx.strokeStyle = 'rgba(230,240,245,0.85)'; ctx.lineWidth = 5; ctx.globalAlpha = 1 - wi; ctx.beginPath(); ctx.ellipse(px, py - 126, 120 + Math.sin(t * 6) * 8, 18, 0, 0, TAU); ctx.stroke(); ctx.restore();
      } else {
        ctx.save(); ctx.translate(px, py); ctx.rotate(0.22); person(ctx, 0, 0, 0.62, { ...ESC, walk: (t - w(6, 'creeping')) * 0.35, look: [0.5, 0.5], brows: 'worried', mouth: 'wobble' }); ctx.restore();
        sweat(ctx, px - 70, py - 400, 0.9);
        snowfall(ctx, t, 44, 90, 0.85, -20);
      }
      label(ctx, 'NORTH KOREA', 250, 1690 - 60, 44, t, P_[4].s + 0.1, '#e3e7f0');
      label(ctx, 'CHINA', 860, 940, 52, t, w(4, 'china') - 0.15, '#f2e6c4');
      dotted(ctx, bez([200, 800], [380, 700], [640, 700], [820, 840], 40), grow(t, w(4, 'cross') - 0.15, 0.7), PAL.paper, 8, 26, 1);
      if (wi < 1) { ctx.save(); ctx.globalAlpha = 1 - wi; big(ctx, 'SUMMER', 540, 360, 130, t, w(5, 'wading') - 0.15, { fill: '#cdebd8' }); ctx.restore(); }
      if (wi > 0) big(ctx, 'WINTER', 540, 360, 130, t, w(6, 'creeping') - 0.1, { fill: '#e6f1ff' });
      if (wi <= 0) label(ctx, 'WADE', 540, 520, 50, t, w(5, 'wading') - 0.15, '#d6eadf');
      if (wi > 0) label(ctx, 'ON THE ICE', 540, 520, 50, t, w(6, 'ice') - 0.15, '#e6f1ff');
      vign(ctx, 0.4);
    } },

    // 3 CHINA'S RULE: an officer, a stamped paper, sent back
    { s: P_[7].s, draw(ctx, t) {
      const lt = t - P_[7].s, z = 1 + 0.04 * H.clamp(lt / 4);
      sky(ctx, t, ['#b9b4c2', '#cfc9cf', '#e2dccf'], 51, false, 0.25);
      ctx.save(); ctx.translate(540, 1200); ctx.scale(z, z); ctx.translate(-540, -1200);
      cel(ctx, rrP(-40, 1380, 1160, 600, 0), '#8f8a99', '#7a7584', -10, -10, 5);
      cel(ctx, rrP(80, 1230, 920, 160, 20), PAL.wood, PAL.woodS, -6, -6, 4.5);
      person(ctx, 300, 1300, 0.95, { ...COP, look: [0.6, 0.2], mouth: t < P_[7].e ? (Math.sin(t * 18) > 0 ? 'o' : 'flat') : 'flat' });
      cel(ctx, rrP(80, 1230, 920, 70, 20), PAL.wood, PAL.woodS, -6, -6, 4.5);
      // document on the desk
      ctx.save(); ctx.translate(730, 1080); ctx.rotate(0.06);
      cel(ctx, rrP(-190, -230, 380, 400, 16), PAL.paper, PAL.paperS, -5, -5, 4.5);
      ctx.fillStyle = 'rgba(62,74,104,0.35)'; for (let i = 0; i < 7; i++) ctx.fill(rrP(-140, -170 + i * 44, i === 0 ? 180 : 280 - (i % 3) * 40, 14, 7));
      ctx.restore();
      ctx.restore();
      label(ctx, 'CHINA CALLS THEM', 540, 330, 56, t, w(7, 'china') - 0.15, PAL.paper);
      stamp(ctx, 'ILLEGAL', 730, 1020, 92, t, w(7, 'illegal') - 0.15, PAL.brick, -0.1);
      stamp(ctx, 'MIGRANTS', 730, 1150, 80, t, w(7, 'migrants') - 0.15, PAL.brick, -0.1);
      const sb = w(8, 'sends') - 0.2, ap = grow(t, sb, 0.55);
      dotted(ctx, bez([900, 720], [1040, 900], [760, 1060], [560, 820], 50), ap, PAL.brick, 9, 26, ap > 0 ? 1.4 : 0);
      big(ctx, 'SENT BACK', 540, 560, 120, t, w(8, 'back') - 0.15, { fill: '#ffd2c2' });
      vign(ctx, 0.3);
    } },

    // 4 THE REAL ROUTE: schematic map, the secret trip to Southeast Asia
    { s: P_[9].s, draw(ctx, t) {
      const lt = t - P_[9].s, z = 1.08 - 0.08 * H.ease.inOut(H.clamp(lt / 4.6));
      ctx.fillStyle = PAL.sea; ctx.fillRect(0, 0, W, HH);
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 3; for (let y = 200; y < HH; y += 90) { ctx.beginPath(); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, y + Math.sin(x * 0.02 + t * 1.5) * 6); ctx.stroke(); } ctx.restore();
      ctx.save(); ctx.translate(540, 1000); ctx.scale(z, z); ctx.translate(-540, -1000);
      // schematic landmasses (not to scale)
      const china = roundPoly([[60, 300], [520, 230], [780, 300], [900, 430], [840, 560], [880, 760], [820, 980], [700, 1180], [560, 1260], [380, 1300], [180, 1240], [60, 1000]], 60);
      cel(ctx, china, PAL.land, PAL.landS, -12, -10, 4.5);
      const nk = roundPoly([[860, 470], [960, 430], [1010, 520], [960, 600], [900, 620], [870, 560]], 20);
      cel(ctx, nk, '#c9b6a6', '#ae9a89', -5, -5, 4.5);
      const sk = roundPoly([[900, 630], [965, 610], [990, 720], [950, 800], [905, 760]], 18);
      cel(ctx, sk, '#d9d0b8', '#c1b79d', -4, -4, 4.5);
      const sea = roundPoly([[200, 1280], [400, 1310], [560, 1290], [600, 1420], [520, 1560], [430, 1620], [330, 1560], [240, 1460]], 40);
      cel(ctx, sea, '#cbd3a8', '#b0b98c', -6, -6, 4.5);
      const route = bez([900, 520], [700, 520], [820, 900], [560, 980], 50).concat(bez([560, 980], [330, 1050], [480, 1250], [400, 1470], 50).slice(1));
      const rp = grow(t, w(9, 'secret') - 0.2, (w(10, 'asia') - w(9, 'secret')) + 0.1);
      dotted(ctx, route, rp, PAL.brick, 8, 24, rp > 0 ? 1.2 : 0);
      if (rp > 0 && rp < 1) { const [bx, by] = along(route, plen(route) * rp); bus(ctx, bx + 6, by - 54, 0.8, -1); }
      // police checks along the way
      [[740, 640], [560, 980], [430, 1220]].forEach(([x, y], i) => { if (rp * plen(route) > plen(route) * (0.25 + i * 0.28)) { cel(ctx, ellP(x + 60, y - 10, 26, 26), PAL.navy, PAL.navyS, -2, -2, 3.5); ctx.fillStyle = '#f6f1e6'; ctx.font = `700 34px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('!', x + 60, y - 8); } });
      ctx.restore();
      const cnt = Math.round(3000 * H.clamp((t - (w(9, 'secret') - 0.2)) / (w(10, 'asia') - w(9, 'secret'))) / 10) * 10;
      if (t > w(9, 'real') - 0.15) still(ctx, cnt.toLocaleString('en-US') + ' MI', 540, 340, 140, { fill: '#ffe2a6' });
      label(ctx, 'SECRET TRIP', 540, 480, 52, t, w(9, 'secret') - 0.15, PAL.paper);
      label(ctx, 'CHINA', 420, 720, 60, t, w(9, 'china') - 0.15, '#f2e6c4');
      label(ctx, 'N. KOREA', 880, 640, 40, t, P_[9].s, '#e9d6cc');
      label(ctx, 'SOUTHEAST ASIA', 540, 1610, 52, t, w(10, 'southeast') - 0.15, '#dfe8c4');
      vign(ctx, 0.25);
    } },

    // 5 THE NUMBERS: 2009 vs first half of 2026
    { s: P_[11].s, draw(ctx, t) {
      sky(ctx, t, ['#c9cfdc', '#dde0e6', '#ece6da'], 61, false, 0.5);
      cel(ctx, rrP(-40, 1500, 1160, 500, 0), '#b8bccb', '#a3a8b8', -10, -10, 5);
      label(ctx, 'MADE IT TO THE SOUTH', 540, 330, 54, t, P_[11].s - 0.05, PAL.paper);
      const g1 = grow(t, w(11, '2009') - 0.15, 1.6), h1 = 860 * g1;
      if (g1 > 0) { cel(ctx, rrP(200, 1500 - h1, 260, h1 + 10, 26), '#9fb4cf', '#7f96b4', -8, -8, 4.5);
        for (let i = 0; i < Math.floor(h1 / 90); i++) { ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fill(ellP(330, 1460 - i * 90, 22, 22)); ctx.fill(rrP(305, 1475 - i * 90 + 6, 50, 14, 7)); } }
      numPop(ctx, '2,900+', 330, 1500 - 860 - 50, 120, t, w(11, 'twentynine') - 0.15, { fill: '#ffe2a6' });
      still(ctx, '2009', 330, 1600, 70);
      const g2 = grow(t, w(12, '2026') - 0.15, 0.4), h2 = Math.max(4, 860 * 63 / 2900) * g2;
      if (g2 > 0) { cel(ctx, rrP(620, 1500 - h2, 260, h2 + 10, 10), PAL.brick, PAL.brickS, -3, -3, 4.5); still(ctx, '2026', 750, 1600, 70); label(ctx, 'JAN-JUN', 750, 1400, 44, t, w(12, 'first') - 0.1, '#e3e7f0'); }
      numPop(ctx, '63', 750, 1300, 170, t, w(13, 'sixtythree') - 0.15, { fill: '#ffd2c2' });
      if (t > w(13, 'sixtythree')) sweat(ctx, 880, 1180, 1.1);
      vign(ctx, 0.25);
    } },

    // 6 SAND STRIPS: top-down border strip, footprints show every step
    { s: P_[14].s, draw(ctx, t) {
      const lt = t - P_[14].s, z = 1 + 0.06 * H.clamp(lt / 3.8);
      ctx.save(); ctx.translate(540, 1100); ctx.scale(z, z); ctx.translate(-540, -1100);
      ctx.fillStyle = PAL.river; ctx.fillRect(-60, 0, W + 120, 760);
      ctx.save(); ctx.strokeStyle = 'rgba(220,235,240,0.45)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      for (let i = 0; i < 14; i++) { const r = H.rng(300 + i), y = r.range(180, 720), x = ((r.range(0, 1200) + t * 50) % 1300) - 100; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + r.range(60, 140), y); ctx.stroke(); }
      ctx.restore();
      cel(ctx, rrP(-60, 760, W + 120, 520, 0), PAL.sand, PAL.sandS, 0, -10, 4.5);
      ctx.save(); ctx.strokeStyle = 'rgba(160,136,96,0.45)'; ctx.lineWidth = 4; for (let y = 800; y < 1260; y += 34) { ctx.beginPath(); ctx.moveTo(-60, y); ctx.lineTo(W + 60, y); ctx.stroke(); } ctx.restore();
      cel(ctx, rrP(-60, 1280, W + 120, 700, 0), '#7d8a6a', '#677257', 0, -8, 4.5);
      // fence seen from above at the inland edge
      ctx.save(); ctx.strokeStyle = PAL.wire; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-60, 1290); ctx.lineTo(W + 60, 1290); ctx.stroke(); ctx.restore();
      for (let x = 0; x <= W; x += 120) cel(ctx, ellP(x, 1290, 14, 14), PAL.steel, PAL.steelS, -2, -2, 3.5);
      // footprints from the fence to the water
      const f0 = w(14, 'footprints') - 0.7;
      for (let i = 0; i < 9; i++) { const ft = f0 + i * 0.12; if (t < ft) break; const u = i / 8; footprint(ctx, 420 + u * 220 + (i % 2 ? 26 : -26), 1240 - u * 440, 1.1, 0.25, 1); }
      ctx.restore();
      camPole(ctx, 930, 980, t, 1.0);
      big(ctx, 'SAND STRIPS', 540, 330, 120, t, w(14, 'strips') - 0.15, { fill: '#f2e2b8' });
      label(ctx, 'EVERY STEP SHOWS', 540, 480, 52, t, w(14, 'record') - 0.15, PAL.paper);
      label(ctx, 'NORTH KOREA', 540, 1560, 46, t, P_[14].s, '#e3e7f0');
      vign(ctx, 0.3);
    } },

    // 7 END: loop to the hook frame with the choice
    { s: P_[15].s, draw(ctx, t) {
      hookFrame(ctx, t - P_[15].s + 1.0, { brows: 'worried', look: [0, -0.1] });
      const a = pop(t, w(15, 'four') - 0.15), b = pop(t, w(15, 'three') - 0.15);
      if (a.s > 0) { ctx.save(); ctx.translate(540, 330); ctx.scale(a.sx, a.sy); still(ctx, '4 KM', 0, 0, 140, { fill: '#ffe2a6' }); ctx.restore(); }
      if (b.s > 0) { ctx.save(); ctx.translate(540, 490); ctx.scale(b.sx, b.sy); still(ctx, 'OR 3,000 MI?', 0, 0, 112); ctx.restore(); }
      if (t > w(15, 'miles') + 0.1) label(ctx, 'COMMENT BELOW', 540, 640, 52, t, w(15, 'miles') + 0.1, PAL.paper);
    } },
  ];

  // transition: a snow gust sweeps across on a diagonal with anime speed streaks
  function gustWipe(ctx, u, drawB) {
    const e = H.ease.inOut(H.clamp(u)), edge = -400 + e * (W + 800);
    ctx.save(); ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(edge - 200, 0); ctx.lineTo(edge + 200, HH); ctx.lineTo(-10, HH); ctx.closePath(); ctx.clip(); drawB(); ctx.restore();
    const band = new Path2D(); band.moveTo(edge - 260, 0); band.lineTo(edge - 120, 0); band.lineTo(edge + 280, HH); band.lineTo(edge + 140, HH); band.closePath();
    ctx.fillStyle = '#eef2f8'; ctx.fill(band); ol(ctx, band, 4);
    const r = H.rng(Math.floor(u * 30) + 9); ctx.save(); ctx.fillStyle = '#ffffff'; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineCap = 'round';
    for (let i = 0; i < 22; i++) { const y = r.range(0, HH), x = edge - 190 + y * 0.208 + r.range(-200, 120); ctx.lineWidth = r.range(3, 7); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - r.range(90, 220), y); ctx.stroke(); ctx.fill(ellP(x + 20, y + 10, 6, 6)); }
    ctx.restore();
  }
  const CUTS = scenes.slice(1).map((sc) => { const prev = P_.filter((p) => p.e <= sc.s + 0.01).pop(); return { t: (prev.e + sc.s) / 2 }; });
  const CUTW = 0.36;
  function explainer(ctx, W_, H_, t0) {
    const t = q15(t0);
    let i = 0; for (let j = 0; j < CUTS.length; j++) if (t >= CUTS[j].t - CUTW / 2) i = j + 1;
    const c = CUTS[i - 1];
    if (c && t < c.t + CUTW / 2) { scenes[i - 1].draw(ctx, t); gustWipe(ctx, (t - (c.t - CUTW / 2)) / CUTW, () => scenes[i].draw(ctx, t)); }
    else scenes[i].draw(ctx, t);
  }
  function thumbnail(ctx) { scenes[0].draw(ctx, 1.2); }

  function scoreSound(k) {
    const pop_ = (at, f = 600, g = 0.5, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const hit = (at) => { k.play('thud', at, { f: 110, gain: 0.5 }); pop_(at, 500, 0.5, 0, false); };
    CUTS.forEach((c) => { k.noise(c.t - 0.2, { dur: 0.42, color: 'pink', filter: 'bandpass', f: [[0, 1600], [0.42, 600]], q: 0.8, gain: 0.22, a: 0.06 }); });
    // hook: cold wind bed + crunching steps
    k.noise(0.0, { dur: 3.6, color: 'pink', filter: 'lowpass', f: 700, gain: 0.08, a: 0.05 });
    k.play('whoosh', 0.02, { dur: 0.5, gain: 0.2 }); pop_(w(0, '3000') - 0.15, 640, 0.45, 0.3, false);
    for (let i = 0; i < 4; i++) k.play('tick', 0.3 + i * 0.6, { f: 160, gain: 0.12, minor: true });
    // DMZ
    pop_(P_[1].s, 560, 0.35); hit(w(1, 'four') - 0.15); k.play('stamp', w(2, 'dmz') - 0.15, { gain: 0.55 });
    for (let i = 0; i < 5; i++) pop_(w(3, 'mines') - 0.15 + i * 0.07, 520 + i * 40, 0.3, -0.3);
    k.play('ding', w(3, 'fences') - 0.1, { f: 'A4', gain: 0.14 }); k.play('thud', w(3, 'guards') - 0.15, { f: 90, gain: 0.35 }); pop_(w(3, 'both') - 0.15, 600, 0.35, 0.4);
    // river
    k.noise(P_[4].s, { dur: 2.6, color: 'pink', filter: 'bandpass', f: 900, q: 0.6, gain: 0.07, a: 0.2 });
    pop_(w(4, 'china') - 0.15, 620, 0.45, 0.3, false); for (let i = 0; i < 4; i++) k.play('tick', w(5, 'wading') + i * 0.3, { f: 300, gain: 0.1, minor: true });
    k.play('whoosh', w(6, 'creeping') - 0.25, { dur: 0.5, gain: 0.22 }); k.play('ding', w(6, 'ice') - 0.15, { f: 'E5', gain: 0.16 });
    for (let i = 0; i < 4; i++) k.play('tick', w(6, 'creeping') + 0.2 + i * 0.35, { f: 1400, gain: 0.07, minor: true });
    // china
    pop_(w(7, 'china') - 0.15, 580, 0.4); k.play('stamp', w(7, 'illegal') - 0.15, { gain: 0.55 }); k.play('stamp', w(7, 'migrants') - 0.15, { gain: 0.45 });
    k.play('whoosh', w(8, 'sends') - 0.2, { dur: 0.55, gain: 0.25, pan: -0.3 }); hit(w(8, 'back') - 0.15);
    // route
    pop_(w(9, 'secret') - 0.15, 600, 0.4); for (let i = 0; i < 14; i++) k.play('tick', w(9, 'secret') - 0.1 + i * 0.22, { f: 700 + i * 20, gain: 0.08, minor: true });
    pop_(w(9, 'china') - 0.15, 560, 0.35, -0.2); k.play('ding', w(10, 'southeast') - 0.15, { f: 'G4', gain: 0.2 });
    // numbers
    k.play('whoosh', w(11, '2009') - 0.15, { dur: 1.2, gain: 0.18 }); hit(w(11, 'twentynine') - 0.15);
    pop_(w(12, '2026') - 0.15, 420, 0.3); k.play('ding', w(13, 'sixtythree') - 0.15, { f: 'C4', gain: 0.22 }); k.play('thud', w(13, 'sixtythree') - 0.1, { f: 80, gain: 0.35 });
    // sand
    pop_(w(14, 'strips') - 0.15, 600, 0.4); for (let i = 0; i < 9; i++) k.play('tick', w(14, 'footprints') - 0.7 + i * 0.12, { f: 220, gain: 0.12, minor: true });
    pop_(w(14, 'record') - 0.15, 640, 0.35);
    // end
    pop_(w(15, 'four') - 0.15, 600, 0.45, -0.2, false); pop_(w(15, 'three') - 0.15, 660, 0.45, 0.2, false); k.play('ding', w(15, 'miles') + 0.2, { f: 'C5', gain: 0.24 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
