// ===== Kawaii Anime (serious muted dusk-bay palette: fog grey-blue, cell-block sage, rust, lamplight; no neon), vertical: "How do you break out of Alcatraz with a spoon?" =====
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

  // ---------- format ----------
  const W = 1080, HH = 1920;
  const P_ = [{"s": 0.25, "e": 2.88, "text": "How do you break out of Alcatraz with a spoon?", "words": [["how", 0.25], ["do", 0.47], ["you", 0.62], ["break", 0.83], ["out", 1.2], ["of", 1.42], ["alcatraz", 1.57], ["with", 2.15], ["a", 2.44], ["spoon", 2.52]]}, {"s": 3.38, "e": 7.25, "text": "In nineteen sixty-two, Frank Morris and the Anglin brothers", "words": [["in", 3.38], ["nineteen", 3.54], ["sixtytwo", 4.17], ["frank", 4.81], ["morris", 5.2], ["and", 5.67], ["the", 5.91], ["anglin", 6.15], ["brothers", 6.62]]}, {"s": 7.4, "e": 9.45, "text": "chipped around their cell vents for months,", "words": [["chipped", 7.4], ["around", 7.8], ["their", 8.14], ["cell", 8.43], ["vents", 8.66], ["for", 8.94], ["months", 9.11]]}, {"s": 9.89, "e": 13.48, "text": "with sharpened spoons and a homemade vacuum-motor drill.", "words": [["with", 9.89], ["sharpened", 10.2], ["spoons", 10.89], ["and", 11.34], ["a", 11.57], ["homemade", 11.65], ["vacuummotor", 12.26], ["drill", 13.1]]}, {"s": 13.89, "e": 15.99, "text": "In their beds, they left dummy heads,", "words": [["in", 13.89], ["their", 14.03], ["beds", 14.39], ["they", 14.68], ["left", 14.97], ["dummy", 15.26], ["heads", 15.62]]}, {"s": 16.34, "e": 19.89, "text": "made of soap, paper, and real hair from the prison barbershop.", "words": [["made", 16.34], ["of", 16.63], ["soap", 16.77], ["paper", 17.06], ["and", 17.42], ["real", 17.64], ["hair", 17.93], ["from", 18.22], ["the", 18.51], ["prison", 18.73], ["barbershop", 19.16]]}, {"s": 20.24, "e": 22.89, "text": "They stitched over fifty raincoats into a raft,", "words": [["they", 20.24], ["stitched", 20.51], ["over", 21.05], ["fifty", 21.33], ["raincoats", 21.67], ["into", 22.28], ["a", 22.55], ["raft", 22.62]]}, {"s": 23.27, "e": 26.38, "text": "climbed to the roof, and paddled into the cold bay.", "words": [["climbed", 23.27], ["to", 23.81], ["the", 23.97], ["roof", 24.2], ["and", 24.51], ["paddled", 24.75], ["into", 25.29], ["the", 25.6], ["cold", 25.83], ["bay", 26.14]]}, {"s": 26.83, "e": 29.94, "text": "At the morning count, guards found only the heads.", "words": [["at", 26.83], ["the", 26.98], ["morning", 27.22], ["count", 27.76], ["guards", 28.15], ["found", 28.62], ["only", 29.0], ["the", 29.31], ["heads", 29.55]]}, {"s": 30.35, "e": 33.39, "text": "The FBI hunted for seventeen years.", "words": [["the", 30.35], ["fbi", 30.66], ["hunted", 30.97], ["for", 31.6], ["seventeen", 31.92], ["years", 32.86]]}, {"s": 33.77, "e": 36.38, "text": "A paddle and a life vest washed up.", "words": [["a", 33.77], ["paddle", 33.87], ["and", 34.45], ["a", 34.74], ["life", 34.83], ["vest", 35.22], ["washed", 35.6], ["up", 36.18]]}, {"s": 36.81, "e": 39.05, "text": "The three men were never found.", "words": [["the", 36.81], ["three", 37.08], ["men", 37.53], ["were", 37.79], ["never", 38.15], ["found", 38.6]]}, {"s": 39.41, "e": 41.57, "text": "So did they drown, or make it?", "words": [["so", 39.41], ["did", 39.6], ["they", 39.9], ["drown", 40.29], ["or", 40.79], ["make", 40.98], ["it", 41.38]]}];
  const BEATS = P_.map((p) => ({ s: p.s, e: p.e, text: p.text }));
  const DURATION = P_[P_.length - 1].e + 1.0;
  const w = (i, word, n = 1) => { let k = 0; const f = P_[i].words.find((x) => x[0] === word && ++k === n); if (!f) throw new Error('no word ' + word); return f[1]; };

  // ---------- serious dusk-bay palette: fog grey-blue, cell-block sage, rust, lamplight, denim (no neon) ----------
  const PAL = {
    paper: '#efe8d8', paperS: '#d3c8b0', brick: '#a5523f', brickS: '#7e3c2f', gold: '#d8b25a', goldS: '#ad8a3c',
    wall: '#aab9a9', wallS: '#93a392', wallL: '#c0ccbd', floor: '#7f8a84', floorS: '#6a746f',
    steel: '#7b8796', steelS: '#5f6a78', steelL: '#c9d2dc', bar: '#4c5566', barS: '#3a4150',
    denim: '#8aa3bf', denimS: '#6f88a6', navy: '#3e4a68', navyS: '#2e3852',
    sea: '#4f6a80', seaS: '#3e576b', seaL: '#86a0b3', fog: '#e7ebef', fogS: '#c3cbd4',
    rock: '#8c8478', rockS: '#6f685e', house: '#d9d2c2', houseS: '#b9b1a0', lamp: '#f2d9a0',
    coatY: '#c9b15e', coatYS: '#a48f45', rubber: '#4a4a52', wood: '#8a6a4f', woodS: '#6b513c',
    skin: '#f6dcc6', skinS: '#dfb79c', hairD: '#2a2426', coat: '#8aa3bf', coatS: '#6f88a6',
    blanket: '#6f7f99', blanketS: '#5a6880', sheet: '#e8e4da', sheetS: '#cbc6ba', land: '#cdbf9c', landS: '#b2a37f',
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
    if (stars) for (let i = 0; i < 40; i++) { const k = 0.5 + 0.5 * Math.sin(t * r.range(1, 3) + i); ctx.fillStyle = `rgba(240,244,255,${0.1 + 0.4 * k})`; ctx.fill(ellP(r.range(0, W), r.range(0, 800), 2.6, 2.6)); }
    ctx.save(); ctx.globalAlpha = cloudA; ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 4; i++) { const s = r.range(1.2, 2.1), x = ((r.range(0, W + 500) + t * r.range(10, 20)) % (W + 500)) - 250, y = r.range(160, 900); ctx.fill(cloudP(x, y, s)); }
    ctx.restore();
  }
  function stamp(ctx, str, x, y, size, t, t0, col = PAL.brick, rot = -0.12) {
    const u = t - t0; if (u < 0) return;
    const s = u < 0.12 ? 2.2 - (u / 0.12) * 1.2 : 1 + Math.exp(-14 * (u - 0.12)) * Math.sin(30 * (u - 0.12)) * 0.06;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.font = `700 ${size}px ${FONT}`; const tw = ctx.measureText(str).width + size * 0.7, th = size * 1.3;
    ctx.fillStyle = 'rgba(255,248,236,0.92)'; ctx.fill(rrP(-tw / 2, -th / 2, tw, th, 18));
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
  function fogDrift(ctx, t, seed, y0, y1, a = 0.35, n = 5) {
    const r = H.rng(seed); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = PAL.fog;
    for (let i = 0; i < n; i++) { const s = r.range(1.4, 2.6), x = ((r.range(0, W + 600) + t * r.range(14, 30)) % (W + 600)) - 300, y = r.range(y0, y1); ctx.fill(cloudP(x, y, s)); }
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


  const INM = { hs: 'crew', coat: PAL.denim, coatS: PAL.denimS, pants: '#56607a', shirt: '#dfe6ee', iris: '#5b6e8c', hair: '#3a2c26', brows: 'stern', mouth: 'flat' };
  const GUARD = { hs: 'cap', capCol: PAL.navy, coat: PAL.navy, coatS: PAL.navyS, pants: '#2f3546', shirt: '#dfe3ea', tie: '#2e3350', buttons: true, brows: 'stern', iris: '#4a4a5a', hair: '#1f1c1e', mouth: 'flat' };

  // ---------- props ----------
  function cellWall(ctx, t, tone = 0) {
    const wl = H.rgba(H.mix(PAL.wall, '#3c4660', tone)), ws = H.rgba(H.mix(PAL.wallS, '#2f374d', tone));
    ctx.fillStyle = wl; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.strokeStyle = ws; ctx.lineWidth = 5;
    for (let y = 120, j = 0; y < 1500; y += 110, j++) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); for (let x = (j % 2) * 120; x < W; x += 240) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 110); ctx.stroke(); } }
    ctx.restore();
    cel(ctx, rrP(-40, 1480, W + 80, 500, 0), H.rgba(H.mix(PAL.floor, '#2a3044', tone)), H.rgba(H.mix(PAL.floorS, '#20263a', tone)), 0, -10, 4.5);
  }
  function bars(ctx, x0, x1, y0, y1, gap = 92) {
    for (let x = x0; x <= x1 + 1; x += gap) { cel(ctx, rrP(x - 11, y0, 22, y1 - y0, 10), PAL.bar, PAL.barS, -3, 0, 4); shine(ctx, x - 4, (y0 + y1) / 2, 3, (y1 - y0) * 0.35, 0, 0.35); }
    cel(ctx, rrP(x0 - 30, y0 + 120, x1 - x0 + 60, 26, 10), PAL.bar, PAL.barS, -2, -2, 4);
    cel(ctx, rrP(x0 - 30, y1 - 160, x1 - x0 + 60, 26, 10), PAL.bar, PAL.barS, -2, -2, 4);
  }
  // the air vent: grille with slots; holes chipped around its edge (prog 0..1), open (0..1) slides it out
  function vent(ctx, x, y, vw, vh, prog = 0, open = 0) {
    ctx.save(); ctx.translate(x, y);
    cel(ctx, rrP(-vw / 2 - 26, -vh / 2 - 26, vw + 52, vh + 52, 14), PAL.wallL, PAL.wallS, -4, -4, 4);
    ctx.fillStyle = '#20242e'; ctx.fill(rrP(-vw / 2, -vh / 2, vw, vh, 8));
    ctx.save(); ctx.translate(open * vw * 0.18, open * vh * 0.9); ctx.rotate(open * 0.25);
    cel(ctx, rrP(-vw / 2, -vh / 2, vw, vh, 8), PAL.steel, PAL.steelS, -6, -6, 4.5);
    for (let i = 0; i < 7; i++) { const yy = -vh / 2 + vh * (i + 0.8) / 8.2; ctx.fillStyle = '#2b303c'; ctx.fill(rrP(-vw / 2 + 34, yy, vw - 68, vh / 16, 6)); }
    ctx.restore();
    // chipped holes around the frame
    const per = 2 * (vw + vh), n = 44, k = Math.floor(n * prog);
    for (let i = 0; i < k; i++) {
      let d = (i / n) * per, px, py;
      if (d < vw) { px = -vw / 2 + d; py = -vh / 2 - 13; } else if ((d -= vw) < vh) { px = vw / 2 + 13; py = -vh / 2 + d; } else if ((d -= vh) < vw) { px = vw / 2 - d; py = vh / 2 + 13; } else { d -= vw; px = -vw / 2 - 13; py = vh / 2 - d; }
      ctx.fillStyle = '#2a2e38'; ctx.fill(ellP(px, py, 8, 8));
    }
    ctx.restore();
  }
  function ventPoint(vw, vh, prog) {
    const per = 2 * (vw + vh); let d = per * prog;
    if (d < vw) return [-vw / 2 + d, -vh / 2 - 13]; if ((d -= vw) < vh) return [vw / 2 + 13, -vh / 2 + d];
    if ((d -= vh) < vw) return [vw / 2 - d, vh / 2 + 13]; d -= vw; return [-vw / 2 - 13, vh / 2 - d];
  }
  function spoon(ctx, x, y, s, rot = 0, glint = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const h = new Path2D(); h.moveTo(-10, 0); h.quadraticCurveTo(-14, 120, -9, 230); h.quadraticCurveTo(0, 246, 9, 230); h.quadraticCurveTo(14, 120, 10, 0); h.closePath();
    cel(ctx, h, PAL.steelL, PAL.steel, -3, -3, 4);
    const b = new Path2D(); b.moveTo(0, -150); b.quadraticCurveTo(46, -120, 42, -50); b.quadraticCurveTo(36, 6, 0, 10); b.quadraticCurveTo(-36, 6, -42, -50); b.quadraticCurveTo(-46, -120, 0, -150); b.closePath();
    cel(ctx, b, PAL.steelL, PAL.steel, -6, -6, 4.5);
    shine(ctx, -14, -80, 8, 30, 0.2, 0.9);
    // sharpened edge
    ctx.save(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-30, -118); ctx.quadraticCurveTo(0, -158, 30, -118); ctx.stroke(); ctx.restore();
    ctx.restore();
    if (glint > 0) sparkle(ctx, x + Math.sin(rot) * 140 * s, y - Math.cos(rot) * 140 * s, 30 * glint, C.white, glint * 2);
  }
  function drill(ctx, x, y, s, spin = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-120, -70, 200, 140, 40), '#8a8f7c', '#6f7464', -8, -8, 4.5);
    for (let i = 0; i < 5; i++) { ctx.fillStyle = '#5a5f50'; ctx.fill(rrP(-96 + i * 30, -50, 14, 100, 7)); }
    cel(ctx, rrP(-60, 60, 70, 120, 20), PAL.wood, PAL.woodS, -4, -4, 4.5);
    cel(ctx, rrP(80, -24, 50, 48, 10), PAL.steel, PAL.steelS, -3, -3, 4);
    ctx.save(); ctx.translate(130, 0);
    const bit = new Path2D(); bit.moveTo(0, -10); bit.lineTo(120, -4); bit.lineTo(140, 0); bit.lineTo(120, 4); bit.lineTo(0, 10); bit.closePath();
    cel(ctx, bit, PAL.steelL, PAL.steel, -2, -2, 3.5);
    ctx.strokeStyle = PAL.steelS; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { const xx = 14 + ((i * 20 + spin * 120) % 110); ctx.beginPath(); ctx.moveTo(xx, -8); ctx.lineTo(xx + 10, 8); ctx.stroke(); }
    ctx.restore();
    // cord
    ctx.save(); ctx.strokeStyle = '#3a3f52'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-120, 0); ctx.bezierCurveTo(-220, 20, -200, 160, -300, 180); ctx.stroke(); ctx.restore();
    ctx.restore();
  }
  function dummyHead(ctx, x, y, s, t = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, ellP(0, 10, 98, 94), '#efcfb4', '#d4ae92', -10, -10, 4.5);
    const b = new Path2D(); b.moveTo(-102, 0); b.quadraticCurveTo(-110, -108, 6, -110); b.quadraticCurveTo(110, -104, 102, -4); b.quadraticCurveTo(64, -54, -10, -52); b.quadraticCurveTo(-66, -40, -102, 0); b.closePath();
    cel(ctx, b, '#4a3328', '#33231c', -6, -8, 4.5);
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-70 + i * 26, -86 + Math.abs(i - 2.5) * 6); ctx.lineTo(-56 + i * 26, -60); ctx.stroke(); } ctx.restore();
    eye(ctx, -40, 26, 20, 26, '#6b7fa8', 'blink'); eye(ctx, 40, 26, 20, 26, '#6b7fa8', 'blink');
    mouth(ctx, 0, 70, 10, 'flat');
    ctx.restore();
  }
  function bed(ctx, x, y, s, headIn = true, t = 0, flat = false) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-430, 40, 860, 70, 16), PAL.steel, PAL.steelS, -4, -4, 4.5);
    cel(ctx, rrP(-420, 100, 24, 160, 8), PAL.steel, PAL.steelS, -2, -2, 4); cel(ctx, rrP(396, 100, 24, 160, 8), PAL.steel, PAL.steelS, -2, -2, 4);
    cel(ctx, rrP(-410, -20, 820, 80, 30), PAL.sheet, PAL.sheetS, -6, -6, 4.5);
    cel(ctx, rrP(-400, -110, 260, 120, 50), '#f2efe7', '#d4cfc3', -6, -6, 4.5);
    if (headIn) dummyHead(ctx, -270, -150, 0.95, t);
    const bl = new Path2D(); bl.moveTo(-190, -40); if (flat) { bl.quadraticCurveTo(100, -60, 410, -30); } else { bl.quadraticCurveTo(-60, -150, 90, -110); bl.quadraticCurveTo(250, -80, 410, -40); } bl.lineTo(410, 70); bl.lineTo(-200, 70); bl.closePath();
    cel(ctx, bl, PAL.blanket, PAL.blanketS, -8, -8, 4.5);
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-150, 0); ctx.lineTo(380, 10); ctx.stroke(); ctx.restore();
    ctx.restore();
  }
  function soap(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cel(ctx, rrP(-80, -46, 160, 92, 30), '#f4ecd2', '#d8cda8', -6, -6, 4.5); shine(ctx, -36, -18, 18, 8, -0.2, 0.8); [[50, -60, 14], [74, -84, 9], [30, -88, 7]].forEach(([a, b, r]) => { ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fill(ellP(a, b, r, r)); ol(ctx, ellP(a, b, r, r), 3); }); ctx.restore(); }
  function paperStack(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); [[-12, 12, 0.08], [8, 0, -0.06], [0, -10, 0.02]].forEach(([a, b, r]) => { ctx.save(); ctx.translate(a, b); ctx.rotate(r); cel(ctx, rrP(-66, -84, 132, 168, 8), PAL.paper, PAL.paperS, -4, -4, 4); ctx.restore(); }); ctx.fillStyle = 'rgba(62,74,104,0.3)'; for (let i = 0; i < 5; i++) ctx.fill(rrP(-44, -60 + i * 26, 88 - (i % 2) * 20, 9, 4)); ctx.restore(); }
  function hairTuft(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const p = new Path2D(); p.moveTo(-80, 40); p.bezierCurveTo(-90, -40, -30, -90, 10, -70); p.bezierCurveTo(60, -100, 100, -30, 80, 40); p.quadraticCurveTo(0, 20, -80, 40); p.closePath(); cel(ctx, p, '#4a3328', '#33231c', -6, -6, 4.5); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-50 + i * 24, 20); ctx.quadraticCurveTo(-40 + i * 24, -30, -20 + i * 22, -56); ctx.stroke(); } ctx.restore(); }
  function raincoat(ctx, x, y, s, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const p = roundPoly([[-40, -90], [40, -90], [96, -60], [120, 40], [80, 50], [70, 0], [74, 100], [-74, 100], [-70, 0], [-80, 50], [-120, 40], [-96, -60]], 14);
    cel(ctx, p, PAL.coatY, PAL.coatYS, -6, -6, 4.5);
    ctx.strokeStyle = 'rgba(46,51,80,0.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -84); ctx.lineTo(0, 96); ctx.stroke();
    for (let i = 0; i < 3; i++) { ctx.fillStyle = C.plum; ctx.fill(ellP(12, -40 + i * 40, 6, 6)); }
    ctx.restore();
  }
  function raft(ctx, x, y, s, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    cel(ctx, rrP(-260, -60, 520, 120, 60), PAL.coatY, PAL.coatYS, -8, -8, 5);
    cel(ctx, rrP(-200, -24, 400, 48, 24), '#b49c50', '#98833f', -4, -4, 3.5);
    ctx.save(); ctx.strokeStyle = 'rgba(46,51,80,0.55)'; ctx.lineWidth = 4; ctx.setLineDash([12, 10]); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 90, -58); ctx.lineTo(i * 90, 58); ctx.stroke(); } ctx.restore();
    ctx.restore();
  }
  function island(ctx, x, y, s, lit = 1, t = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, roundPoly([[-330, 40], [-260, -40], [-120, -80], [100, -90], [240, -50], [330, 40]], 30), PAL.rock, PAL.rockS, -10, -8, 4.5);
    cel(ctx, rrP(-200, -200, 330, 130, 8), PAL.house, PAL.houseS, -6, -6, 4.5);
    cel(ctx, roundPoly([[-212, -196], [-35, -236], [142, -196]], 6), '#8e8a84', '#74706a', -3, -3, 4);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 9; j++) { ctx.fillStyle = lit > 0 && (i * 7 + j * 3) % 5 !== 0 ? H.rgba(PAL.lamp, 0.4 + 0.6 * lit) : '#5a5f6e'; ctx.fill(rrP(-182 + j * 34, -186 + i * 28, 18, 16, 3)); }
    // lighthouse
    cel(ctx, roundPoly([[160, -90], [200, -90], [192, -290], [168, -290]], 6), '#efeae0', '#cfc8b8', -3, -3, 4);
    cel(ctx, rrP(156, -330, 48, 44, 8), '#5c5a66', '#46444f', -2, -2, 4);
    ctx.fillStyle = PAL.lamp; ctx.fill(rrP(164, -322, 32, 26, 6));
    if (lit > 0) { const a = t * 1.2; ctx.save(); ctx.globalAlpha = 0.18 * lit; ctx.fillStyle = PAL.lamp; ctx.beginPath(); ctx.moveTo(180, -309); ctx.lineTo(180 + Math.cos(a) * 700, -309 + Math.sin(a) * 90 - 40); ctx.lineTo(180 + Math.cos(a) * 700, -309 + Math.sin(a) * 90 + 40); ctx.closePath(); ctx.fill(); ctx.restore(); }
    // water tower
    cel(ctx, rrP(-300, -170, 70, 60, 10), '#9d9a92', '#7f7c75', -3, -3, 4);
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-292, -110); ctx.lineTo(-300, -60); ctx.moveTo(-238, -110); ctx.lineTo(-230, -60); ctx.stroke(); ctx.restore();
    ctx.restore();
  }
  function waves(ctx, t, y0, y1, col = 'rgba(220,232,240,0.45)', sp = 40) {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (let i = 0; i < 16; i++) { const r = H.rng(500 + i), y = r.range(y0, y1), x = ((r.range(0, 1300) + t * sp) % 1300) - 110; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 40, y - 12, x + r.range(80, 150), y); ctx.stroke(); }
    ctx.restore();
  }
  function paddleIcon(ctx, x, y, s, rot = 0.5) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cel(ctx, rrP(-9, -120, 18, 170, 8), PAL.wood, PAL.woodS, -2, -2, 4); cel(ctx, rrP(-32, 40, 64, 110, 28), PAL.wood, PAL.woodS, -4, -4, 4.5); ctx.restore(); }
  function vestIcon(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const p = roundPoly([[-70, -80], [-24, -80], [0, -40], [24, -80], [70, -80], [80, 80], [-80, 80]], 16); cel(ctx, p, PAL.coatY, PAL.coatYS, -5, -5, 4.5); ctx.strokeStyle = 'rgba(46,51,80,0.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-70, 10); ctx.lineTo(70, 10); ctx.moveTo(-74, 46); ctx.lineTo(74, 46); ctx.stroke(); ctx.restore(); }

  // ---------- the hook frame (finished at t = 0; also the loop end) ----------
  function hookFrame(ctx, t, o = {}) {
    const z = 1.02 + 0.04 * Math.min(1, t / 3.2), sw = Math.sin(t * 1.4) * 0.05;
    cellWall(ctx, t, 0.25);
    // window slit light
    ctx.save(); ctx.globalAlpha = 0.16 + 0.04 * Math.sin(t * 2); ctx.fillStyle = PAL.lamp; ctx.beginPath(); ctx.moveTo(760, 160); ctx.lineTo(980, 160); ctx.lineTo(1080, 1500); ctx.lineTo(560, 1500); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(540, 1250); ctx.scale(z, z); ctx.translate(-540, -1250);
    vent(ctx, 880, 1060, 230, 190, 0.62, 0);
    bars(ctx, 40, 224, 560, 1500, 92);
    speedLines(ctx, 560, 1000, t, 26, '#eef1f4', 470, 0.22);
    const bb = bob(t, 0, 5);
    person(ctx, 500, 1660 + bb * 0.2, 1.5, { ...INM, er: 24, arms: 'raise', look: o.look || [0.35, -0.35], eyes: 'normal', brows: o.brows || 'stern', mouth: o.mouth || 'flat', tilt: 0.04 + Math.sin(t * 1.1) * 0.02 });
    const hx = 500 + 176 * 1.5, hy = 1660 + bb * 0.2 - 500 * 1.5;
    spoon(ctx, hx, hy - 30, 1.3, 0.28 + sw, 0.6 + 0.4 * Math.max(0, Math.sin(t * 3.2)));
    ctx.restore();
    vign(ctx, 0.5);
  }

  // ---------- scenes ----------
  const scenes = [
    // 0 HOOK: finished frame at t=0, hook text at full size
    { s: 0, draw(ctx, t) {
      hookFrame(ctx, t);
      still(ctx, 'THE SPOON', 540, 330, 140, { fill: '#f6f1e6' });
      still(ctx, 'ESCAPE', 540, 490, 170, { fill: '#ffd9a0' });
      const k = pop(t, w(0, 'alcatraz') - 0.15); if (k.s > 0) label(ctx, 'ALCATRAZ', 540, 620, 54, t, w(0, 'alcatraz') - 0.15, '#e3e7f0');
    } },

    // 1 THE ROCK, 1962: the island at dusk, three inmates step in
    { s: P_[1].s, draw(ctx, t) {
      const lt = t - P_[1].s, z = 1.06 - 0.06 * H.ease.inOut(H.clamp(lt / 3.6));
      sky(ctx, t, ['#2f3a58', '#5a6684', '#b59a8e', '#d8b898'], 12, true, 0.12);
      ctx.save(); ctx.translate(540, 900); ctx.scale(z, z); ctx.translate(-540, -900);
      cel(ctx, rrP(-40, 920, W + 80, 1100, 0), PAL.sea, PAL.seaS, 0, -10, 4.5);
      waves(ctx, t, 940, 1200);
      island(ctx, 540, 960, 1.15, 1, t);
      fogDrift(ctx, t, 7, 860, 1060, 0.3, 4);
      ctx.restore();
      cel(ctx, rrP(-40, 1440, W + 80, 600, 0), '#5a6474', '#4a5362', 0, -8, 4.5);
      const ppl = [[220, '#2c2420', 'crew', 'frank', 'MORRIS'], [540, '#3a2a22', 'slick', 'anglin', 'ANGLIN'], [860, '#33261f', 'crew', 'brothers', 'ANGLIN']];
      ppl.forEach(([x, hair, hs, word, nm], i) => {
        const p = pop(t, w(1, word) - 0.15 + (i === 2 ? 0.1 : 0)); if (p.s <= 0) return;
        ctx.save(); ctx.translate(x, 1640); ctx.scale(p.sx, p.sy);
        person(ctx, 0, 0, 0.82, { ...INM, er: 23, hair, hs, look: [i === 0 ? 0.4 : i === 2 ? -0.4 : 0, 0], tilt: Math.sin(t * 1.1 + i) * 0.02 });
        ctx.restore();
        label(ctx, nm, x, 1080, 46, t, w(1, word) - 0.1 + (i === 2 ? 0.1 : 0), '#e3e7f0');
      });
      numPop(ctx, '1962', 540, 360, 180, t, w(1, 'nineteen') - 0.15, { fill: '#ffe2a6' });
      label(ctx, 'THE ROCK', 540, 500, 52, t, P_[1].s + 0.05, PAL.paper);
      vign(ctx, 0.35);
    } },

    // 2 THE VENT: spoons chip around the grille for months, then the vacuum-motor drill
    { s: P_[2].s, draw(ctx, t) {
      const lt = t - P_[2].s, z = 1.0 + 0.05 * H.clamp(lt / 6);
      cellWall(ctx, t, 0.1);
      ctx.save(); ctx.translate(540, 1100); ctx.scale(z, z); ctx.translate(-540, -1100);
      const vw = 560, vh = 440, prog = H.clamp((t - w(2, 'chipped') + 0.15) / (P_[3].e - w(2, 'chipped')));
      vent(ctx, 540, 1080, vw, vh, prog, 0);
      const [px, py] = ventPoint(vw, vh, Math.min(prog, 0.999));
      const scrape = Math.sin(t * 22) * 0.12;
      if (t < w(3, 'vacuummotor') - 0.2) { const ra = -0.5 + scrape; spoon(ctx, 540 + px - Math.sin(ra) * 135, 1080 + py + Math.cos(ra) * 135, 0.9, ra, 0); }
      else { const d = pop(t, w(3, 'vacuummotor') - 0.15); if (d.s > 0) { ctx.save(); ctx.translate(540 + px - 120, 1080 + py + 40); ctx.scale(d.sx, d.sy); drill(ctx, 0, 0, 0.9, t); ctx.restore(); impactLines(ctx, 540 + px, 1080 + py, 30, t, w(3, 'drill') - 0.1, 10, '#f4f1e8'); } }
      // dust flecks
      const r = H.rng(Math.floor(t * 15)); for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(230,232,220,0.8)'; ctx.fill(ellP(540 + px + r.range(-40, 40), 1080 + py + r.range(-30, 50), 5, 5)); }
      ctx.restore();
      big(ctx, 'MONTHS', 540, 340, 150, t, w(2, 'months') - 0.15, { fill: '#ffe2a6' });
      label(ctx, 'CELL VENT', 540, 490, 52, t, w(2, 'vents') - 0.15, '#e3e7f0');
      label(ctx, 'SHARPENED SPOONS', 540, 1460, 50, t, w(3, 'spoons') - 0.15, PAL.paper);
      label(ctx, 'VACUUM-MOTOR DRILL', 540, 1560, 50, t, w(3, 'vacuummotor') - 0.15, '#f2e6c4');
      vign(ctx, 0.35);
    } },

    // 3 DUMMY HEADS: a head on the pillow, and what it was made of
    { s: P_[4].s, draw(ctx, t) {
      const lt = t - P_[4].s, z = 1.0 + 0.05 * H.clamp(lt / 6);
      cellWall(ctx, t, 0.55);
      ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#10141f'; for (let x = 60; x < W; x += 150) ctx.fillRect(x, 0, 34, HH); ctx.restore();
      ctx.save(); ctx.translate(540, 1300); ctx.scale(z, z); ctx.translate(-540, -1300);
      bed(ctx, 560, 1330, 1.05, true, t);
      ctx.restore();
      big(ctx, 'DUMMY HEADS', 540, 340, 124, t, w(4, 'dummy') - 0.15, { fill: '#f2e2b8' });
      const items = [['soap', 220, 'SOAP', (c, x, y, s) => soap(c, x, y, s)], ['paper', 540, 'PAPER', (c, x, y, s) => paperStack(c, x, y, s)], ['hair', 860, 'REAL HAIR', (c, x, y, s) => hairTuft(c, x, y, s)]];
      items.forEach(([word, x, nm, fn]) => {
        const p = pop(t, w(5, word) - 0.15); if (p.s <= 0) return;
        ctx.save(); ctx.translate(x, 640 + bob(t, x, 6)); ctx.scale(p.sx, p.sy);
        cel(ctx, ellP(0, 0, 130, 130), '#eef0f2', '#d3d8de', -6, -6, 4.5); fn(ctx, 0, 0, 0.95);
        ctx.restore();
        label(ctx, nm, x, 830, 46, t, w(5, word) - 0.1, word === 'hair' ? '#f2e6c4' : PAL.paper);
      });
      if (t > w(5, 'hair')) { sparkle(ctx, 960, 540, 22, C.butter, t * 2); sparkle(ctx, 770, 560, 14, C.white, -t * 2); }
      label(ctx, 'FROM THE BARBERSHOP', 540, 960, 46, t, w(5, 'barbershop') - 0.15, '#e3e7f0');
      vign(ctx, 0.45);
    } },

    // 4 THE RAFT: raincoats stitched together, 50+
    { s: P_[6].s, draw(ctx, t) {
      const lt = t - P_[6].s;
      cellWall(ctx, t, 0.4);
      cel(ctx, rrP(80, 900, 920, 640, 30), '#6d6a64', '#57544f', -8, -8, 4.5);
      const m = H.clamp((t - (w(6, 'raft') - 0.2)) / 0.45);
      const coats = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) coats.push([230 + i * 207, 1040 + j * 200]);
      coats.forEach(([x, y], i) => { const p = pop(t, P_[6].s + 0.05 + i * 0.07); if (p.s <= 0) return; const tx = H.lerp(x, 540, m * 0.6), ty = H.lerp(y, 1240, m * 0.6); ctx.save(); ctx.globalAlpha = 1 - m; ctx.translate(tx, ty); ctx.scale(p.sx * 0.78, p.sy * 0.78); raincoat(ctx, 0, 0, 1, (i % 3 - 1) * 0.08); ctx.restore(); });
      // stitches grow between the coats
      const st = grow(t, w(6, 'stitched') - 0.15, 1.2);
      if (st > 0 && m < 1) { ctx.save(); ctx.globalAlpha = 1 - m; ctx.strokeStyle = C.plum; ctx.lineWidth = 6; ctx.setLineDash([16, 12]); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(333 + i * 207, 950); ctx.lineTo(333 + i * 207, 950 + 520 * st); ctx.stroke(); } for (let j = 0; j < 2; j++) { ctx.beginPath(); ctx.moveTo(140, 1140 + j * 200); ctx.lineTo(140 + 800 * st, 1140 + j * 200); ctx.stroke(); } ctx.restore(); }
      if (m > 0) { const p = pop(t, w(6, 'raft') - 0.2); ctx.save(); ctx.translate(540, 1230); ctx.scale(p.sx, p.sy); raft(ctx, 0, 0, 1.45, -0.03); ctx.restore(); }
      numPop(ctx, '50+', 540, 400, 200, t, w(6, 'fifty') - 0.15, { fill: '#ffe2a6' });
      label(ctx, 'RAINCOATS', 540, 560, 56, t, w(6, 'raincoats') - 0.15, PAL.paper);
      label(ctx, 'RAFT', 540, 1520, 60, t, w(6, 'raft') - 0.1, '#f2e6c4');
      vign(ctx, 0.4);
    } },

    // 5 THE NIGHT: over the roof, down to the shore, out into the cold bay
    { s: P_[7].s, draw(ctx, t) {
      const lt = t - P_[7].s, pan = H.ease.inOut(H.clamp(lt / 3.0));
      sky(ctx, t, ['#141a2c', '#25304a', '#3d4a66'], 33, true, 0.08);
      ctx.save(); ctx.translate(-pan * 160, 0);
      cel(ctx, rrP(-200, 1000, W + 600, 1000, 0), PAL.seaS, '#2f4556', 0, -10, 4.5);
      waves(ctx, t, 1030, 1600, 'rgba(180,200,215,0.35)', 50);
      island(ctx, 380, 1060, 1.25, 0.6, t);
      const route = [[330, 790], [520, 770], [600, 980], [760, 1120]];
      const rp = grow(t, w(7, 'climbed') - 0.15, (w(7, 'paddled') - w(7, 'climbed')) + 0.2);
      dotted(ctx, bez(route[0], route[1], route[2], route[3], 40), rp, PAL.lamp, 8, 26, rp > 0 ? 1 : 0);
      // raft with three small figures
      const rr = H.clamp((t - w(7, 'paddled') + 0.15) / 2.6), rx = 820 + rr * 300, ry = 1300 + Math.sin(t * 2.2) * 8;
      if (t > w(7, 'paddled') - 0.15) {
        raft(ctx, rx, ry, 0.55, Math.sin(t * 2.2) * 0.04);
        for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(rx - 90 + i * 90, ry - 30); cel(ctx, rrP(-24, -70, 48, 70, 18), PAL.denimS, '#56708c', -3, -3, 4); cel(ctx, ellP(0, -94, 26, 26), '#2a2430', '#1d1922', -3, -3, 4); ctx.restore(); }
        paddleIcon(ctx, rx + 120, ry - 20, 0.5, 0.6 + Math.sin(t * 4) * 0.3);
      }
      ctx.restore();
      fogDrift(ctx, t, 19, 1100, 1500, 0.28, 5);
      big(ctx, 'THE ROOF', 540, 330, 120, t, w(7, 'roof') - 0.15, { fill: '#e6eef8' });
      label(ctx, 'COLD BAY', 540, 1580, 56, t, w(7, 'cold') - 0.15, '#d8e6ef');
      label(ctx, 'NIGHT OF JUNE 11', 540, 480, 46, t, P_[7].s + 0.05, PAL.paper);
      vign(ctx, 0.5);
    } },

    // 6 MORNING COUNT: the guard finds only a head
    { s: P_[8].s, draw(ctx, t) {
      const lt = t - P_[8].s, z = 1 + 0.06 * H.clamp(lt / 3);
      cellWall(ctx, t, 0.05);
      ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = '#fff3d6'; ctx.beginPath(); ctx.moveTo(0, 300); ctx.lineTo(500, 300); ctx.lineTo(1080, 1500); ctx.lineTo(0, 1500); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(540, 1300); ctx.scale(z, z); ctx.translate(-540, -1300);
      bed(ctx, 690, 1400, 0.82, true, t, true);
      const shocked = t > w(8, 'found') - 0.15;
      person(ctx, 170, 1660, 0.9, { ...GUARD, look: [0.7, 0.3], eyes: shocked ? 'shock' : 'normal', mouth: shocked ? 'o' : 'flat', brows: shocked ? 'worried' : 'stern' });
      if (shocked) { kana(ctx, '!?', 340, 1000, 110, -0.15, pop(t, w(8, 'found') - 0.15).s, '#ffe2a6'); sweat(ctx, 110, 1080, 0.9); speedLines(ctx, 420, 1170, t, 20, '#ffffff', 300, 0.25); }
      ctx.restore();
      label(ctx, 'MORNING COUNT', 540, 330, 56, t, P_[8].s, PAL.paper);
      big(ctx, 'ONLY THE HEADS', 540, 500, 104, t, w(8, 'heads') - 0.15, { fill: '#ffd2c2' });
      vign(ctx, 0.3);
    } },

    // 7 THE HUNT: schematic bay map, 17 years, a paddle and a life vest, never found
    { s: P_[9].s, draw(ctx, t) {
      const lt = t - P_[9].s, z = 1.06 - 0.06 * H.ease.inOut(H.clamp(lt / 6));
      ctx.fillStyle = PAL.sea; ctx.fillRect(0, 0, W, HH);
      waves(ctx, t, 300, 1700, 'rgba(255,255,255,0.18)', 20);
      ctx.save(); ctx.translate(540, 1050); ctx.scale(z, z); ctx.translate(-540, -1050);
      // schematic shores (not to scale): Marin top-left, San Francisco bottom, Angel Island upper right
      cel(ctx, roundPoly([[-80, 560], [380, 600], [460, 720], [300, 860], [120, 900], [-80, 940]], 50), PAL.land, PAL.landS, -10, -10, 4.5);
      cel(ctx, roundPoly([[-80, 1380], [300, 1340], [700, 1360], [1160, 1320], [1160, 2000], [-80, 2000]], 50), PAL.land, PAL.landS, -10, -10, 4.5);
      cel(ctx, roundPoly([[650, 700], [820, 650], [900, 760], [820, 860], [680, 840]], 40), '#c4b897', '#a99c79', -6, -6, 4.5);
      cel(ctx, ellP(560, 1060, 60, 34), PAL.rock, PAL.rockS, -4, -4, 4.5);
      cel(ctx, rrP(530, 1022, 56, 24, 4), PAL.house, PAL.houseS, -2, -2, 3.5);
      // search ring sweeping
      const sr = grow(t, w(9, 'hunted') - 0.15, 0.6);
      if (sr > 0) { ctx.save(); ctx.strokeStyle = 'rgba(246,241,230,0.8)'; ctx.lineWidth = 8; ctx.setLineDash([22, 16]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.arc(560, 1060, 260 * sr + Math.sin(t * 2) * 12, 0, TAU); ctx.stroke(); ctx.restore(); }
      const pp = pop(t, w(10, 'paddle') - 0.15); if (pp.s > 0) { ctx.save(); ctx.translate(800, 760); ctx.scale(pp.sx, pp.sy); paddleIcon(ctx, 0, 0, 0.9, 0.8); ctx.restore(); }
      const vp = pop(t, w(10, 'vest') - 0.15); if (vp.s > 0) { ctx.save(); ctx.translate(170, 760); ctx.scale(vp.sx, vp.sy); vestIcon(ctx, 0, 0, 0.8); ctx.restore(); }
      ctx.restore();
      label(ctx, 'ALCATRAZ', 560, 1180, 42, t, P_[9].s + 0.05, '#e3e7f0');
      label(ctx, 'ANGEL ISLAND', 790, 620, 40, t, w(10, 'paddle') - 0.1, PAL.paper);
      label(ctx, 'LIFE VEST', 190, 640, 40, t, w(10, 'vest') - 0.1, PAL.paper);
      stamp(ctx, 'FBI', 230, 330, 96, t, w(9, 'fbi') - 0.15, PAL.navy, -0.1);
      numPop(ctx, '17 YEARS', 640, 350, 120, t, w(9, 'seventeen') - 0.15, { fill: '#ffe2a6' });
      stamp(ctx, 'NEVER FOUND', 540, 1500, 78, t, w(11, 'never') - 0.15, PAL.brick, -0.06);
      vign(ctx, 0.3);
    } },

    // 8 END: back to the hook frame, the open question
    { s: P_[12].s, draw(ctx, t) {
      hookFrame(ctx, t - P_[12].s + 1.0, { look: [0, -0.1] });
      const a = pop(t, w(12, 'drown') - 0.15), b = pop(t, w(12, 'make') - 0.15);
      if (a.s > 0) { ctx.save(); ctx.translate(540, 330); ctx.scale(a.sx, a.sy); still(ctx, 'DROWNED?', 0, 0, 130, { fill: '#d8e6ef' }); ctx.restore(); }
      if (b.s > 0) { ctx.save(); ctx.translate(540, 490); ctx.scale(b.sx, b.sy); still(ctx, 'OR MADE IT?', 0, 0, 120, { fill: '#ffe2a6' }); ctx.restore(); }
      if (t > w(12, 'it') + 0.1) label(ctx, 'COMMENT BELOW', 540, 640, 52, t, w(12, 'it') + 0.1, PAL.paper);
    } },
  ];

  // transition: a bank of bay fog rolls across with anime speed streaks
  function fogWipe(ctx, u, drawB) {
    const e = H.ease.inOut(H.clamp(u)), edge = -300 + e * (W + 600);
    ctx.save(); ctx.beginPath(); ctx.rect(-10, 0, edge + 10, HH); ctx.clip(); drawB(); ctx.restore();
    ctx.save(); ctx.fillStyle = PAL.fog; ctx.fillRect(edge - 140, 0, 160, HH);
    for (let y = -60; y < HH + 120; y += 150) { const p = cloudP(edge + 10 + Math.sin(y * 0.01) * 30, y, 1.25); ctx.fill(p); ol(ctx, p, 3.5, 'rgba(46,51,80,0.6)'); ctx.fill(p); }
    const r = H.rng(Math.floor(u * 30) + 9); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineCap = 'round';
    for (let i = 0; i < 18; i++) { const y = r.range(0, HH), x = edge - r.range(100, 320); ctx.lineWidth = r.range(3, 7); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - r.range(90, 240), y); ctx.stroke(); }
    ctx.restore();
  }
  const CUTS = scenes.slice(1).map((sc) => { const prev = P_.filter((p) => p.e <= sc.s + 0.01).pop(); return { t: (prev.e + sc.s) / 2 }; });
  const CUTW = 0.36;
  function explainer(ctx, W_, H_, t0) {
    const t = q15(t0);
    let i = 0; for (let j = 0; j < CUTS.length; j++) if (t >= CUTS[j].t - CUTW / 2) i = j + 1;
    const c = CUTS[i - 1];
    if (c && t < c.t + CUTW / 2) { scenes[i - 1].draw(ctx, t); fogWipe(ctx, (t - (c.t - CUTW / 2)) / CUTW, () => scenes[i].draw(ctx, t)); }
    else scenes[i].draw(ctx, t);
  }
  function thumbnail(ctx) { scenes[0].draw(ctx, 1.2); }

  function scoreSound(k) {
    const pop_ = (at, f = 600, g = 0.5, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const hit = (at) => { k.play('thud', at, { f: 110, gain: 0.5 }); pop_(at, 500, 0.5, 0, false); };
    CUTS.forEach((c) => { k.noise(c.t - 0.2, { dur: 0.42, color: 'pink', filter: 'bandpass', f: [[0, 1400], [0.42, 500]], q: 0.7, gain: 0.2, a: 0.06 }); });
    // hook: low room tone, spoon glint
    k.noise(0.0, { dur: 3.2, color: 'brown', filter: 'lowpass', f: 400, gain: 0.07, a: 0.05 });
    k.play('whoosh', 0.02, { dur: 0.45, gain: 0.2 }); k.play('ding', w(0, 'spoon') - 0.1, { f: 'E5', gain: 0.2 }); pop_(w(0, 'alcatraz') - 0.15, 600, 0.4, 0, false);
    // 1962
    hit(w(1, 'nineteen') - 0.15); pop_(w(1, 'frank') - 0.15, 560, 0.4, -0.4); pop_(w(1, 'anglin') - 0.15, 600, 0.4, 0); pop_(w(1, 'brothers') - 0.05, 640, 0.4, 0.4);
    // vent scraping
    for (let i = 0; i < 18; i++) k.play('tick', w(2, 'chipped') + i * 0.24, { f: 1800 + (i % 3) * 200, gain: 0.08, minor: true });
    hit(w(2, 'months') - 0.15); pop_(w(3, 'spoons') - 0.15, 620, 0.35);
    k.noise(w(3, 'vacuummotor') - 0.15, { dur: 1.4, color: 'white', filter: 'bandpass', f: 2200, q: 2, gain: 0.07, a: 0.05 }); pop_(w(3, 'vacuummotor') - 0.15, 520, 0.4);
    // heads
    hit(w(4, 'dummy') - 0.15); pop_(w(5, 'soap') - 0.15, 580, 0.4, -0.4); pop_(w(5, 'paper') - 0.15, 620, 0.4); pop_(w(5, 'hair') - 0.15, 680, 0.45, 0.4, false); k.play('ding', w(5, 'barbershop') - 0.1, { f: 'G4', gain: 0.16 });
    // raft
    for (let i = 0; i < 12; i++) pop_(P_[6].s + 0.05 + i * 0.07, 480 + i * 25, 0.22, (i % 4 - 1.5) * 0.25);
    hit(w(6, 'fifty') - 0.15); k.play('whoosh', w(6, 'raft') - 0.2, { dur: 0.5, gain: 0.22 });
    // night
    for (let i = 0; i < 8; i++) k.play('tick', w(7, 'climbed') + i * 0.25, { f: 300, gain: 0.1, minor: true });
    k.noise(w(7, 'paddled') - 0.15, { dur: 2.6, color: 'pink', filter: 'bandpass', f: 700, q: 0.6, gain: 0.08, a: 0.3 }); pop_(w(7, 'cold') - 0.15, 540, 0.35);
    // morning
    pop_(P_[8].s, 560, 0.35); k.play('thud', w(8, 'found') - 0.15, { f: 90, gain: 0.4 }); k.play('ding', w(8, 'heads') - 0.15, { f: 'C4', gain: 0.22 });
    // hunt
    k.play('stamp', w(9, 'fbi') - 0.15, { gain: 0.5 }); k.play('whoosh', w(9, 'hunted') - 0.15, { dur: 0.6, gain: 0.18 }); hit(w(9, 'seventeen') - 0.15);
    pop_(w(10, 'paddle') - 0.15, 600, 0.4, 0.4); pop_(w(10, 'vest') - 0.15, 640, 0.4, -0.4); k.play('stamp', w(11, 'never') - 0.15, { gain: 0.6 });
    // end
    pop_(w(12, 'drown') - 0.15, 600, 0.45, -0.2, false); pop_(w(12, 'make') - 0.15, 660, 0.45, 0.2, false); k.play('ding', w(12, 'it') + 0.2, { f: 'C5', gain: 0.24 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
