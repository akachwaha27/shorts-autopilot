(function () {
  // ---------- Kawaii anime bone healing: clean plum outlines, one cel-shadow tone, glossy anime eyes; chibi bone mascot, broken-bone close-up (clot -> soft callus -> hard callus -> remodelling), mint helper cells, hard-hat bone builders, lavender bone eaters, chibi kid; sky / lilac-butter-sky / peach / mint / pink palettes ----------
  window.FONT_SAMPLE = (window.FONT_SAMPLE || "") + "";
  const TAU = Math.PI * 2;
  const C = {
    plum: '#4a3328', dark: '#2b1b14',
    pink: '#ffc7c2', pinkS: '#f3a19a', pinkD: '#ff7f6e',
    mint: '#c9efd9', mintS: '#93d4b0', mintD: '#43b37c',
    butter: '#fff1a8', butterS: '#f3cf6b', butterD: '#ffcf3d',
    lav: '#dcd6ff', lavS: '#b3a8f0', lavD: '#7f72d9',
    sky: '#cbe9fb', skyS: '#93c9ee', skyD: '#3f93d6',
    cream: '#fff6e8', creamS: '#efdcc2',
    peach: '#ffe0c7', peachS: '#f2b88f', brown: '#c98a5c', brownS: '#a46a43',
    red: '#ff5f5f', white: '#ffffff',
  };
  const TH = {};
  const FONT = '"Fredoka"', KANA = '"Fredoka"';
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
    if (o.shadow !== false) { ctx.shadowColor = o.shadow || 'rgba(78,47,51,0.32)'; ctx.shadowBlur = size * 0.12; ctx.shadowOffsetY = size * 0.07; }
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
  const w = (i, word, n = 1) => { let k = 0; const f = P_[i].words.find((x) => x[0] === word && ++k === n); if (!f) throw new Error('no word ' + word); return f[1]; };
  const big = (ctx, s, x, y, size, t, t0, o = {}) => kWord(ctx, s, x, y, size, t, t0, 0.035, { outer: C.plum, ow: 0.1, lw: 0.17, track: size * 0.05, ...o });
  const label = (ctx, s, x, y, size, t, t0, fill = C.butter, out) => { let p = pop(t, t0); if (p.s <= 0) return; if (out != null) { const k = popOut(t, out); if (k <= 0) return; p = { s: p.s * k, sx: p.sx * k, sy: p.sy * k }; } ctx.save(); ctx.translate(x, y); ctx.scale(p.sx, p.sy); tag(ctx, 0, 0, s, fill, 1, size); ctx.restore(); };
  const numPop = (ctx, str, x, y, size, t, t0, o = {}) => { const n = pop(t, t0, 1.3); if (n.s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(n.sx, n.sy); kText(ctx, str, 0, 0, size, { fill: o.fill || C.white, line: o.line || C.skyD, outer: C.plum, ow: 0.08, lw: 0.16 }); ctx.restore(); };
  function qmark(ctx, x, y, sz, t, t0, ph = 0, txt = '?') {
    const p = pop(t, t0, 1.4); if (p.s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(0.14 * Math.sin(t * 9 + ph)); ctx.scale(p.sx, p.sy);
    kText(ctx, txt, 0, 0, sz, { fill: C.butter, line: C.pinkD, outer: C.plum, lw: 0.2 }); ctx.restore();
  }
  const seg = (t, a, b) => H.ease.inOut(H.clamp((t - a) / (b - a)));
  function fitText(ctx, str, x, y, size, maxW, o) {
    ctx.save(); ctx.font = `700 ${size}px ${FONT}`; const mw = ctx.measureText(str).width * 1.12; ctx.restore();
    const k = Math.min(1, maxW / mw); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); kText(ctx, str, 0, 0, size, o); ctx.restore();
  }
  // headline: switches text at given times; each new text pops in
  function headline(ctx, t, list, y = 300, size = 118, line = C.skyD) {
    let cur = null; list.forEach((h) => { if (t >= h[1]) cur = h; });
    if (!cur) return;
    ctx.save(); ctx.font = `700 ${cur[2] || size}px ${FONT}`; const mw = ctx.measureText(cur[0]).width * 1.15 + cur[0].length * (cur[2] || size) * 0.05; ctx.restore();
    const k = Math.min(1, 980 / mw);
    ctx.save(); ctx.translate(540, y); ctx.scale(k, k); ctx.translate(-540, -y);
    big(ctx, cur[0], 540, y, cur[2] || size, t, cur[1], { line: cur[3] || line });
    ctx.restore();
  }
  function stampTag(ctx, str, x, y, size, t, t0, fill, rot = -0.08) { const p = pop(t, t0, 1.3); if (p.s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(p.sx, p.sy); tag(ctx, 0, 0, str, fill, 1, size); ctx.restore(); }
  function burst(ctx, x, y, t, t0, R = 260) {
    const u = t - t0; if (u < 0 || u > 1.2) return;
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + 0.2, d = R * H.ease.out(H.clamp(u / 0.6)), k = 1 - H.clamp((u - 0.6) / 0.6);
      sparkle(ctx, x + Math.cos(a) * d, y + Math.sin(a) * d, 26 * k, i % 2 ? C.butter : C.white, a, 3.5); }
  }
  function speedLines(ctx, cx, cy, t, n = 26, r0 = 380, col = 'rgba(255,255,255,0.55)') {
    const r = H.rng(77); ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) { const a = r() * TAU, l = r.range(120, 300), o = ((t * r.range(300, 600) + r() * 400) % 400); ctx.lineWidth = r.range(4, 9); const d0 = r0 + o;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * d0, cy + Math.sin(a) * d0); ctx.lineTo(cx + Math.cos(a) * (d0 + l), cy + Math.sin(a) * (d0 + l)); ctx.stroke(); }
    ctx.restore();
  }

  const P_ = [{"s": 0.25, "e": 2.91, "text": "Why does your broken bone heal with zero scars?", "words": [["why", 0.25], ["does", 0.46], ["your", 0.74], ["broken", 1.02], ["bone", 1.44], ["heal", 1.72], ["with", 2.0], ["zero", 2.28], ["scars", 2.56]]}, {"s": 3.48, "e": 4.65, "text": "Your skin can't do that.", "words": [["your", 3.48], ["skin", 3.74], ["cant", 4.0], ["do", 4.26], ["that", 4.39]]}, {"s": 5.09, "e": 7.4, "text": "First, torn blood vessels flood the gap,", "words": [["first", 5.09], ["torn", 5.45], ["blood", 5.74], ["vessels", 6.1], ["flood", 6.61], ["the", 6.97], ["gap", 7.18]]}, {"s": 7.55, "e": 10.12, "text": "and a blood clot forms the very first bridge.", "words": [["and", 7.55], ["a", 7.76], ["blood", 7.84], ["clot", 8.19], ["forms", 8.48], ["the", 8.84], ["very", 9.05], ["first", 9.34], ["bridge", 9.7]]}, {"s": 10.53, "e": 13.97, "text": "About a week later, cells swap that clot for a soft callus,", "words": [["about", 10.53], ["a", 10.91], ["week", 10.98], ["later", 11.28], ["cells", 11.65], ["swap", 12.03], ["that", 12.33], ["clot", 12.63], ["for", 12.93], ["a", 13.15], ["soft", 13.22], ["callus", 13.52]]}, {"s": 14.16, "e": 15.86, "text": "a rubbery patch of cartilage.", "words": [["a", 14.16], ["rubbery", 14.23], ["patch", 14.73], ["of", 15.08], ["cartilage", 15.22]]}, {"s": 16.21, "e": 19.3, "text": "Over the next few weeks, bone builders harden it", "words": [["over", 16.21], ["the", 16.53], ["next", 16.77], ["few", 17.09], ["weeks", 17.32], ["bone", 17.72], ["builders", 18.04], ["harden", 18.67], ["it", 19.15]]}, {"s": 19.36, "e": 20.61, "text": "into a lumpy ring of new bone.", "words": [["into", 19.36], ["a", 19.58], ["lumpy", 19.63], ["ring", 19.9], ["of", 20.12], ["new", 20.23], ["bone", 20.39]]}, {"s": 21.08, "e": 22.29, "text": "And here's the weird part.", "words": [["and", 21.08], ["heres", 21.26], ["the", 21.56], ["weird", 21.74], ["part", 22.05]]}, {"s": 22.74, "e": 25.37, "text": "Bone eaters then chew that extra lump away,", "words": [["bone", 22.74], ["eaters", 23.04], ["then", 23.49], ["chew", 23.79], ["that", 24.09], ["extra", 24.39], ["lump", 24.77], ["away", 25.07]]}, {"s": 25.45, "e": 27.87, "text": "reshaping it for months, even years.", "words": [["reshaping", 25.45], ["it", 26.2], ["for", 26.37], ["months", 26.62], ["even", 27.12], ["years", 27.45]]}, {"s": 28.32, "e": 31.68, "text": "In little kids, it can even straighten a slightly crooked break.", "words": [["in", 28.32], ["little", 28.45], ["kids", 28.84], ["it", 29.1], ["can", 29.23], ["even", 29.42], ["straighten", 29.68], ["a", 30.32], ["slightly", 30.39], ["crooked", 30.9], ["break", 31.36]]}, {"s": 32.12, "e": 33.68, "text": "It's not patched. It's rebuilt.", "words": [["its", 32.12], ["not", 32.32], ["patched", 32.53], ["its", 33.0], ["rebuilt", 33.21]]}, {"s": 34.13, "e": 36.97, "text": "So if you've ever broken a bone, can you still tell where?", "words": [["so", 34.13], ["if", 34.26], ["youve", 34.39], ["ever", 34.71], ["broken", 34.97], ["a", 35.36], ["bone", 35.42], ["can", 35.68], ["you", 35.87], ["still", 36.06], ["tell", 36.39], ["where", 36.64]]}];
  const BEATS = [
    { id: 'hook', s: 0, e: P_[1].e, on: 'FULL FRAME at 0 s: sky-blue polka-dot scene, a finished chibi bone mascot (cream bone, big glossy amber anime eyes, blush, zig-zag crack across its shaft) large and centred, sparkles; "NO TRACE?! / BONE MAGIC" at full size; push-in + bob from frame 0; star eyes + burst on "zero"; a chibi skin patch with a stitched scar and a sweat drop pops in on "skin" with a SKIN = SCAR tag' },
    { id: 'repair', s: P_[2].s, e: P_[7].e, on: 'one continuous close-up of the broken bone (two halves, zig-zag break) while the background moves lilac -> butter -> sky: torn red vessel tubes (TORN VESSELS), candy-red jelly floods the gap on "flood", clot gets a face on "clot" (BLOOD CLOT, BRIDGE #1); ~1 WEEK headline on "week", mint cells walk in on "cells", the clot turns into a pale blue jiggly cartilage cuff on "swap/callus" (SOFT CALLUS), wobbles on "rubbery" (CARTILAGE); WEEKS on "weeks", hard-hat bone builders hammer on "builders", the cuff hardens into a lumpy cream ring on "harden/lumpy" (NEW BONE!)' },
    { id: 'eaters', s: P_[8].s, e: P_[10].e, on: 'peach hearts: WEIRD PART!? on "weird"; lavender bone-eater cells with chomping mouths nibble the lump (BONE EATERS) on "chew", crumbs fly, the lump shrinks back to the bone shape; MONTHS / YEARS numerals pop on their words' },
    { id: 'kids', s: P_[11].s, e: P_[11].e, on: 'mint stars: chibi kid with a cast smiles; a slightly bent healed bone (CROOKED) slowly straightens on "straighten" (STRAIGHT!); LITTLE KIDS headline on "kids"' },
    { id: 'end', s: P_[12].s, e: P_[13].e, on: 'pink stars: whole bone mascot, no crack; PATCHED? with a red X on "patched", REBUILT! + star eyes on "rebuilt"; magnifying glass sweeps over it, WHERE? headline, COMMENT! tag + confetti on "where" (loops to the no-scar hook)' },
  ];
  const DURATION = P_[P_.length - 1].e + 1.0;

  // ---------- palette ----------
  const BONE = { body: '#fff3dc', bodyS: '#ecd2a6', iris: '#d98a2b' };
  const CLOT = '#ff6f86', CLOTS = '#e04f6b', CART = '#c4e6fa', CARTS = '#93c6ea', CALL = '#fff0cf', CALLS = '#e8cc98';
  const hexOf = (arr) => '#' + arr.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const mixHex = (a, b, u) => hexOf(H.mix(a, b, H.clamp(u)));

  function blobP(r, t, ph, amp = 0.035) {
    const p = new Path2D(), n = 64;
    for (let i = 0; i <= n; i++) {
      const a = i / n * TAU, rr = r * (1 + amp * (Math.sin(3 * a + t * 2.2 + ph) * 0.6 + Math.sin(5 * a - t * 1.7 + ph * 2) * 0.4));
      const x = Math.cos(a) * rr, y = Math.sin(a) * rr * 0.95;
      i ? p.lineTo(x, y) : p.moveTo(x, y);
    }
    p.closePath(); return p;
  }
  // ---------- bone ----------
  function boneParts(L, R, kr) {
    return [rrP(-L, -R, 2 * L, 2 * R, R * 0.5), ellP(-L, -R * 0.82, kr, kr), ellP(-L, R * 0.82, kr, kr), ellP(L, -R * 0.82, kr, kr), ellP(L, R * 0.82, kr, kr)];
  }
  function combine(parts) { const c = new Path2D(); parts.forEach((p) => c.addPath(p)); return c; }
  function drawBone(ctx, parts, base = BONE.body, shade = BONE.bodyS, wl = 5) {
    ctx.save(); ctx.lineWidth = (2 * wl) / scaleOf(ctx); ctx.strokeStyle = C.plum; ctx.lineJoin = 'round';
    parts.forEach((p) => ctx.stroke(p)); ctx.restore();
    cel(ctx, combine(parts), base, shade, -10, -12, 0);
  }
  const zig = (amp = 18, step = 38, y0 = -320, y1 = 320) => { const pts = []; let i = 0; for (let y = y0; y <= y1; y += step) pts.push([(i++ % 2 ? amp : -amp), y]); return pts; };
  const ZIG = zig();
  function halfPoly(side) {
    const p = new Path2D(); p.moveTo(side * 1400, -400); p.lineTo(ZIG[0][0], -400);
    ZIG.forEach(([x, y]) => p.lineTo(x, y));
    p.lineTo(ZIG[ZIG.length - 1][0], 400); p.lineTo(side * 1400, 400); p.closePath(); return p;
  }
  function boneSpots(ctx, seed, L, R) {
    const r = H.rng(seed); ctx.save(); ctx.fillStyle = 'rgba(214,170,110,0.35)';
    for (let i = 0; i < 18; i++) ctx.fill(ellP(r.range(-L, L), r.range(-R * 0.6, R * 0.6), r.range(5, 11), r.range(4, 8)));
    ctx.restore();
  }
  // horizontal broken bone (close-up). o: gap, vessels (0..1 visible), heal (0 = broken, 1 = no break line)
  function brokenBone(ctx, x, y, s, o = {}) {
    const L = 330, R = 78, kr = 92, parts = boneParts(L, R, kr), comb = combine(parts), gap = o.gap || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    [-1, 1].forEach((side) => {
      ctx.save(); ctx.translate(side * gap / 2, 0); ctx.clip(halfPoly(side));
      drawBone(ctx, parts);
      ctx.save(); ctx.clip(comb); boneSpots(ctx, 40 + side, L, R);
      shine(ctx, side * 200, -R * 0.55, 60, 10, 0, 0.8);
      if ((o.heal || 0) < 1) { ctx.globalAlpha = 1 - (o.heal || 0); ctx.strokeStyle = C.plum; ctx.lineWidth = 10; ctx.lineJoin = 'round'; ctx.beginPath(); ZIG.forEach(([zx, zy], i) => (i ? ctx.lineTo(zx, zy) : ctx.moveTo(zx, zy))); ctx.stroke(); }
      ctx.restore();
      // surface blood vessel tubes (torn at the break)
      if (o.vessels) {
        ctx.globalAlpha = o.vessels;
        [[-34, 0], [30, 1.6]].forEach(([vy, ph]) => {
          ctx.beginPath(); const x0 = side * 300, x1 = side * 26;
          for (let i = 0; i <= 20; i++) { const xx = H.lerp(x0, x1, i / 20), yy = vy + Math.sin(xx * 0.03 + ph) * 8; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
          ctx.lineCap = 'round'; ctx.strokeStyle = C.plum; ctx.lineWidth = 22; ctx.stroke(); ctx.strokeStyle = '#ff8597'; ctx.lineWidth = 12; ctx.stroke();
        });
      }
      ctx.restore();
    });
    ctx.restore();
  }
  // vertical chibi bone mascot. o: t, eye, mouth, crack (0..1), sweat, sx, sy, look
  function boneGuy(ctx, x, y, s, o = {}) {
    const t = o.t || 0, parts = boneParts(250, 124, 132);
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.sx || 1), s * (o.sy || 1)); ctx.rotate(Math.sin(t * 2.2) * 0.03);
    ctx.save(); ctx.rotate(Math.PI / 2); drawBone(ctx, parts); ctx.restore();
    const vc = new Path2D(), m90 = new DOMMatrix().rotate(90); parts.forEach((p) => vc.addPath(p, m90)); ctx.save(); ctx.clip(vc);
    boneSpots(ctx, 12, 100, 300); ctx.restore();
    shine(ctx, -84, -200, 14, 60, 0, 0.85);
    if (o.crack) {
      ctx.save(); ctx.globalAlpha = o.crack; ctx.strokeStyle = C.plum; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath();
      [[-124, 150], [-80, 128], [-40, 166], [0, 132], [40, 170], [84, 136], [124, 158]].forEach(([cx, cy], i) => (i ? ctx.lineTo(cx, cy) : ctx.moveTo(cx, cy))); ctx.stroke(); ctx.restore();
    }
    const ek = o.eye || 'normal', look = o.look || [0, 0];
    eye(ctx, -48, -40, 32, 40, BONE.iris, ek, -1, look); eye(ctx, 48, -40, 32, 40, BONE.iris, ek, 1, look);
    blush(ctx, -86, 14, 22, 13); blush(ctx, 86, 14, 22, 13);
    mouth(ctx, 0, 30, 15, o.mouth || 'smile');
    if (o.sweat) sweat(ctx, 118, -120, 1.1);
    ctx.restore();
  }
  // tiny chibi cell worker. o: t, ph, col, colS, iris, eye, mouth, hat, hammer (swing phase), chomp, flip
  function cellGuy(ctx, x, y, s, o = {}) {
    const t = o.t || 0, ph = o.ph || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
    if (o.hammer != null) {
      ctx.save(); ctx.translate(58, 0); ctx.rotate(-0.9 + Math.abs(Math.sin(o.hammer)) * 1.3);
      cel(ctx, rrP(-6, -70, 12, 74, 5), '#d9a06a', '#a96d42', -2, -2, 3.5);
      cel(ctx, rrP(-26, -92, 52, 28, 7), '#b9c3d6', '#8f9ab0', -3, -3, 3.5); ctx.restore();
    }
    const body = blobP(64, t, ph, 0.05);
    cel(ctx, body, o.col, o.colS, -8, -8, 4.5);
    if (o.chomp != null) {
      const open = 0.5 + 0.5 * Math.sin(o.chomp);
      const m = new Path2D(); m.ellipse(0, 22, 34, 6 + 22 * open, 0, 0, TAU);
      ctx.fillStyle = '#7b2f5b'; ctx.fill(m); ol(ctx, m, 4);
      ctx.fillStyle = C.white; [-18, 0, 18].forEach((tx) => { ctx.beginPath(); ctx.moveTo(tx - 7, 22 - 6 - 22 * open + 2); ctx.lineTo(tx + 7, 22 - 6 - 22 * open + 2); ctx.lineTo(tx, 22 - 22 * open + 8); ctx.closePath(); ctx.fill(); });
      eye(ctx, -24, -18, 13, 17, o.iris, o.eye || 'normal', -1); eye(ctx, 24, -18, 13, 17, o.iris, o.eye || 'normal', 1);
    } else {
      eye(ctx, -24, -12, 13, 17, o.iris, o.eye || 'normal', -1, [0.3, 0]); eye(ctx, 24, -12, 13, 17, o.iris, o.eye || 'normal', 1, [0.3, 0]);
      mouth(ctx, 0, 22, 9, o.mouth || 'w');
    }
    blush(ctx, -42, 10, 11, 7); blush(ctx, 42, 10, 11, 7);
    if (o.hat) {
      const hp = new Path2D(); hp.moveTo(-50, -38); hp.quadraticCurveTo(-46, -92, 0, -94); hp.quadraticCurveTo(46, -92, 50, -38); hp.closePath();
      cel(ctx, hp, C.butterD, C.butterS, -4, -4, 4); cel(ctx, rrP(-62, -44, 124, 14, 7), C.butterD, C.butterS, -2, -2, 4);
    }
    ctx.restore();
  }
  function skinGuy(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 3) * 0.05);
    const p = rrP(-110, -95, 220, 190, 60);
    cel(ctx, p, C.peach, C.peachS, -8, -8, 5);
    ctx.save(); ctx.strokeStyle = '#d9776f'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-60, 52); ctx.quadraticCurveTo(0, 30, 62, 50); ctx.stroke();
    ctx.lineWidth = 5; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 24, 30 + Math.abs(i) * 3); ctx.lineTo(i * 24 + 4, 58 - Math.abs(i) * 2); ctx.stroke(); } ctx.restore();
    eye(ctx, -36, -22, 18, 22, '#b4693a', 'normal', -1); eye(ctx, 36, -22, 18, 22, '#b4693a', 'normal', 1);
    mouth(ctx, 0, 10, 10, 'wobble'); sweat(ctx, 96, -80, 0.8);
    ctx.restore();
  }
  function kid(ctx, x, y, s, t, happy) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 2.5) * 0.04);
    // arm in a cast (mint) waving
    ctx.save(); ctx.translate(140, 80); ctx.rotate(0.55 + Math.sin(t * 5) * 0.15);
    cel(ctx, rrP(-28, -150, 56, 160, 26), C.mint, C.mintS, -4, -4, 4.5);
    ctx.fillStyle = C.mintD; [-100, -60].forEach((yy) => ctx.fill(rrP(-28, yy, 56, 8, 3)));
    cel(ctx, ellP(0, -165, 30, 28), C.peach, C.peachS, -3, -3, 4); ctx.restore();
    const face = ellP(0, 0, 150, 140);
    cel(ctx, face, C.peach, C.peachS, -10, -10, 5);
    const hair = new Path2D(); hair.moveTo(-158, 10); hair.bezierCurveTo(-170, -150, 170, -170, 158, 10);
    hair.lineTo(120, -40); hair.lineTo(80, -10); hair.lineTo(40, -60); hair.lineTo(0, -20); hair.lineTo(-40, -64); hair.lineTo(-84, -14); hair.lineTo(-120, -44); hair.closePath();
    cel(ctx, hair, '#7a4b3a', '#5a3428', -6, -6, 5); shine(ctx, -60, -110, 30, 10, -0.3, 0.6);
    eye(ctx, -54, 20, 30, 38, '#6a8fd9', happy ? 'happy' : 'normal', -1); eye(ctx, 54, 20, 30, 38, '#6a8fd9', happy ? 'happy' : 'normal', 1);
    blush(ctx, -94, 64, 22, 12); blush(ctx, 94, 64, 22, 12); mouth(ctx, 0, 80, 16, 'smile');
    ctx.restore();
  }
  function stampOut(ctx, str, x, y, size, t, t0, t1, fill, rot = -0.06) {
    if (t < t0) return; let p = pop(t, t0, 1.3); const k = t1 != null ? popOut(t, t1) : 1; if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(p.sx * k, p.sy * k); tag(ctx, 0, 0, str, fill, 1, size); ctx.restore();
  }
  function cuff(ctx, x, y, rx, ry, base, shade, t, amp, wob) {
    if (rx <= 2) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(rx / 150 * (wob ? wob[0] : 1), ry / 150 * (wob ? wob[1] : 1));
    const p = blobP(150, t, 3, amp); cel(ctx, p, base, shade, -12, -12, 5);
    ctx.restore();
  }

  // ---------- scenes ----------
  const sceneT = [0, 4.9, 20.85, 28.1, 31.9];
  const BX = 540, BY = 1130;
  const scenes = [
    // 0: hook: finished cracked bone mascot at t = 0
    { s: sceneT[0], draw(ctx, t) {
      const ze = w(0, 'zero') - 0.15, sk = w(1, 'skin') - 0.15;
      const push = 1 + t * 0.02;
      ctx.save(); ctx.translate(540, 1150); ctx.scale(push, push); ctx.translate(-540, -1150);
      bg(ctx, W, HH, t, { base: '#d7eefc', dot: '#c2e3fa', acc: '#ffffff', kind: 'stars' }, 3);
      speedLines(ctx, 540, 1130, t, 22, 430, 'rgba(255,255,255,0.7)');
      const sq = squash(t, ze, 0.14);
      boneGuy(ctx, 540, 1130 + bob(t, 0, 8), 1.05, { t, eye: t > ze ? 'star' : 'normal', mouth: t > sk ? 'w' : (t > ze ? 'O' : 'o'), crack: 1, sweat: t < ze, sx: sq[0], sy: sq[1], look: [0, -0.2] });
      if (t > sk) { const p = pop(t, sk, 1.2); skinGuy(ctx, 820, 1430, 1.0 * p.s, t); }
      ctx.restore();
      twinkles(ctx, W, HH, t, 4, 10, (x, y) => y < 600 || y > 1650);
      sparkle(ctx, 250, 900, 30 * (0.6 + 0.4 * Math.sin(t * 5)), C.butter, 0, 3.5); sparkle(ctx, 830, 860, 24 * (0.6 + 0.4 * Math.sin(t * 6 + 1)), C.white, 0, 3.5);
      if (t > ze) { burst(ctx, 540, 1130, t, ze, 420); kana(ctx, '0', 210, 1260, 150, -0.15, pop(t, ze, 1.3).s, C.butter); }
      if (t > sk) stampOut(ctx, 'SKIN = SCAR', 820, 1630, 56, t, sk, null, C.pink, 0.04);
      ctx.save(); ctx.translate(540, 300); ctx.rotate(Math.sin(t * 3) * 0.015);
      fitText(ctx, 'NO TRACE?!', 0, 0, 140, 980, { fill: C.white, line: C.skyD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
      ctx.save(); ctx.translate(540, 470); ctx.rotate(-0.04 + Math.sin(t * 4) * 0.02);
      fitText(ctx, 'BONE MAGIC', 0, 0, 150, 960, { fill: C.butter, line: C.pinkD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
    } },

    // 1: one continuous close-up: clot -> soft callus -> hard callus
    { s: sceneT[1], draw(ctx, t) {
      const to = w(2, 'torn') - 0.15, fl = w(2, 'flood') - 0.15, cl = w(3, 'clot') - 0.15, br = w(3, 'bridge') - 0.15;
      const wk = w(4, 'week') - 0.15, ce = w(4, 'cells') - 0.15, sw = w(4, 'swap') - 0.15, ca = w(4, 'callus') - 0.15, ru = w(5, 'rubbery') - 0.15, ct = w(5, 'cartilage') - 0.15;
      const wks = w(6, 'weeks') - 0.15, bu = w(6, 'builders') - 0.15, ha = w(6, 'harden') - 0.15, lu = w(7, 'lumpy') - 0.15, nb = w(7, 'new') - 0.15;
      const u1 = seg(t, wk - 0.5, wk + 0.3), u2 = seg(t, wks - 0.5, wks + 0.3);
      const base = mixHex(mixHex('#ece4ff', '#fff3c8', u1), '#dbefff', u2), dot = mixHex(mixHex('#ddd2ff', '#ffe7a3', u1), '#c4e4fb', u2);
      const z = 1.0 + seg(t, sceneT[1], sceneT[2]) * 0.1;
      ctx.save(); ctx.translate(BX, BY); ctx.scale(z, z); ctx.translate(-BX, -BY);
      bg(ctx, W, HH, t, { base, dot, acc: '#ffffff', kind: u2 > 0.5 ? 'stars' : 'hearts' }, 5);
      const vessels = 1 - seg(t, sw, sw + 0.6);
      brokenBone(ctx, BX, BY, 0.98, { gap: 64, vessels, heal: seg(t, ha, lu + 0.3) });
      // the patch in the gap: red clot -> blue cartilage -> cream bone
      const f = seg(t, fl, fl + 0.9), s1 = seg(t, sw, ca + 0.2), s2 = seg(t, ha, lu + 0.25);
      let rx = H.lerp(20, 70, f), ry = H.lerp(10, 115, f);
      rx = H.lerp(rx, 165, s1); ry = H.lerp(ry, 150, s1); rx = H.lerp(rx, 185, s2); ry = H.lerp(ry, 158, s2);
      const col = mixHex(mixHex(CLOT, CART, s1), CALL, s2), colS = mixHex(mixHex(CLOTS, CARTS, s1), CALLS, s2);
      const wob = squash(t, ru, 0.2), wob2 = squash(t, ru + 0.45, 0.16);
      if (t > fl) cuff(ctx, BX, BY, rx, ry, col, colS, t, 0.03 + 0.06 * s2, t > ru && t < ct + 0.6 ? [wob[0] * wob2[0], wob[1] * wob2[1]] : null);
      // little red droplets drifting into the gap while it floods
      if (t > to && t < sw) { const r = H.rng(3); for (let i = 0; i < 8; i++) { const u = ((t - to) * 0.8 + i / 8) % 1, sd = i % 2 ? 1 : -1; ctx.fillStyle = CLOT; const px = BX + sd * H.lerp(330, 40, u), py = BY + r.range(-60, 60); const p = ellP(px, py, 12, 14); ctx.fill(p); ol(ctx, p, 3); } }
      // faces on the patch
      if (t > cl) {
        const pf = pop(t, cl, 1.2).s, ek = t > ca + 0.2 && t < ha ? 'happy' : 'normal';
        ctx.save(); ctx.translate(BX, BY - 10); ctx.scale(pf, pf);
        const ir = s2 > 0.5 ? BONE.iris : (s1 > 0.5 ? C.skyD : '#a3283f'); eye(ctx, -30, -10, 16, 20, ir, ek, -1); eye(ctx, 30, -10, 16, 20, ir, ek, 1);
        mouth(ctx, 0, 28, 10, t > nb ? 'smile' : 'w'); ctx.restore();
      }
      // mint helper cells carry in cartilage, then hard-hat bone builders hammer
      if (t > ce && t < ha + 0.4) {
        [[-1, 1260, 0], [1, 980, 1], [1, 1290, 2], [-1, 960, 3]].forEach(([sd, yy, i]) => {
          const tb = ce + i * 0.15, u = H.ease.out(H.clamp((t - tb) / 0.9)), k = popOut(t, ha + 0.2, 0.25);
          if (t < tb || k <= 0) return;
          const px = BX + sd * H.lerp(620, 300, u);
          cellGuy(ctx, px, yy + bob(t, i, 6), 0.95 * k, { t, ph: i, col: C.mint, colS: C.mintS, iris: C.mintD, flip: sd > 0, mouth: 'w' });
        });
      }
      if (t > bu) {
        [[-1, 1300, 0], [1, 960, 1], [1, 1300, 2], [-1, 960, 3]].forEach(([sd, yy, i]) => {
          const tb = bu + i * 0.12, u = H.ease.out(H.clamp((t - tb) / 0.6));
          if (t < tb) return;
          const px = BX + sd * H.lerp(640, 290, u);
          cellGuy(ctx, px, yy + bob(t, i, 4), 0.95 * pop(t, tb, 1).s, { t, ph: i + 2, col: C.butter, colS: C.butterS, iris: '#c98a1b', hat: true, hammer: (t - tb) * 9 + i, flip: sd > 0, eye: t > nb ? 'happy' : 'normal' });
          if (t > ha) impactLines(ctx, BX + sd * 200, yy, 30, t, ha + i * 0.25 + Math.floor((t - ha) / 0.6) * 0.6, 6);
        });
      }
      ctx.restore();
      twinkles(ctx, W, HH, t, 23, 8, (x, y) => y < 600 || y > 1650);
      headline(ctx, t, [['DAY 1', sceneT[1] + 0.1, 140, C.pinkD], ['~1 WEEK', wk, 150, C.butterD], ['WEEKS LATER', wks, 130, C.skyD]], 320);
      stampOut(ctx, 'TORN VESSELS', 540, 520, 64, t, to, cl - 0.1, C.pink, -0.05);
      stampOut(ctx, 'BLOOD CLOT', 540, 520, 70, t, cl, wk - 0.2, C.pink, 0.04);
      stampOut(ctx, 'BRIDGE #1', 540, 1520, 64, t, br, wk - 0.2, C.butter, -0.04);
      stampOut(ctx, 'SOFT CALLUS', 540, 520, 70, t, ca, wks - 0.2, C.sky, -0.04);
      stampOut(ctx, 'RUBBERY CARTILAGE', 540, 1540, 54, t, ct, wks - 0.2, C.mint, 0.03);
      stampOut(ctx, 'BONE BUILDERS', 540, 520, 66, t, bu, nb - 0.1, C.butter, 0.04);
      stampOut(ctx, 'NEW BONE!', 540, 520, 76, t, nb, null, C.mint, -0.05);
      if (t > wk) burst(ctx, 540, 320, t, wk, 380);
      if (t > nb) burst(ctx, BX, BY, t, nb, 420);
    } },

    // 2: the weird part: bone eaters chew the lump away
    { s: sceneT[2], draw(ctx, t) {
      const we = w(8, 'weird') - 0.15, ea = w(9, 'eaters') - 0.15, ch = w(9, 'chew') - 0.15, aw = w(9, 'away') - 0.15, mo = w(10, 'months') - 0.15, ye = w(10, 'years') - 0.15;
      const z = 1.12 - seg(t, sceneT[2], sceneT[3]) * 0.1;
      ctx.save(); ctx.translate(BX, BY); ctx.scale(z, z); ctx.translate(-BX, -BY);
      bg(ctx, W, HH, t, { base: '#ffe6d6', dot: '#ffd5bd', acc: '#ffc3a8', kind: 'hearts' }, 9);
      brokenBone(ctx, BX, BY, 0.98, { gap: 0, heal: 1 });
      const shrink = seg(t, ch, ye + 0.6);
      cuff(ctx, BX, BY, H.lerp(185, 85, shrink), H.lerp(158, 68, shrink), CALL, CALLS, t, 0.09 * (1 - shrink) + 0.01, null);
      // crumbs
      if (t > ch) { const r = H.rng(17); for (let i = 0; i < 24; i++) { const tb = ch + r() * (ye + 0.4 - ch), u = (t - tb) / 1.1; if (u < 0 || u > 1) continue; const a = r() * TAU, d = 160 + u * 260; const cx = BX + Math.cos(a) * d, cy = BY + Math.sin(a) * d * 0.8 + u * u * 200; const p = ellP(cx, cy, 9, 7, a); ctx.fillStyle = CALL; ctx.fill(p); ol(ctx, p, 3); } }
      if (t > ea) {
        [[-1, 960, 0], [1, 1300, 1], [1, 960, 2], [-1, 1300, 3]].forEach(([sd, yy, i]) => {
          const tb = ea + i * 0.12, u = H.ease.out(H.clamp((t - tb) / 0.6)); if (t < tb) return;
          const px = BX + sd * H.lerp(640, H.lerp(250, 140, shrink), u), py = H.lerp(yy, BY + (yy - BY) * 0.62, shrink);
          cellGuy(ctx, px, py + bob(t, i, 5), 1.0 * pop(t, tb, 1).s, { t, ph: i + 5, col: C.lav, colS: C.lavS, iris: C.lavD, chomp: t > ch ? (t - ch) * 13 + i : 0, flip: sd > 0, eye: t > aw && i % 2 ? 'happy' : 'normal' });
        });
      }
      ctx.restore();
      twinkles(ctx, W, HH, t, 31, 8, (x, y) => y < 600 || y > 1650);
      if (t > we && t < ea + 0.2) { const k = popOut(t, ea, 0.2); kana(ctx, 'WEIRD PART!?', 540, 330, 120, -0.04, pop(t, we, 1.3).s * k, C.butter); }
      headline(ctx, t, [['BONE EATERS', ea + 0.1, 130, C.lavD]], 330);
      if (t > ch) stampOut(ctx, 'CHOMP CHOMP', 540, 520, 60, t, ch, null, C.lav, 0.04);
      numPop(ctx, 'MONTHS', 300, 1590, 96, t, mo, { line: C.pinkD, rot: -0.06 });
      numPop(ctx, 'YEARS!', 790, 1590, 104, t, ye, { line: C.skyD, rot: 0.06 });
    } },

    // 3: little kids: a crooked break straightens
    { s: sceneT[3], draw(ctx, t) {
      const ki = w(11, 'kids') - 0.15, st = w(11, 'straighten') - 0.15, cr = w(11, 'crooked') - 0.15;
      bg(ctx, W, HH, t, { base: '#d8f5e6', dot: '#c0ecd5', acc: '#ffffff', kind: 'stars' }, 14);
      speedLines(ctx, 540, 1000, t, 16, 470, 'rgba(255,255,255,0.6)');
      kid(ctx, 500, 830, 1.2, t, t > st + 1.4);
      const a = 0.32 * (1 - H.ease.inOut(H.clamp((t - st) / 1.7)));
      const L = 330, R = 78, kr = 92, parts = boneParts(L, R, kr);
      ctx.save(); ctx.translate(540, 1370); ctx.scale(1.0, 1.0);
      [-1, 1].forEach((side) => { ctx.save(); ctx.rotate(-side * a / 2); const cp = new Path2D(); cp.rect(side < 0 ? -1400 : 0, -400, 1400, 800); ctx.clip(cp); drawBone(ctx, parts); ctx.save(); ctx.clip(combine(parts)); boneSpots(ctx, 70 + side, L, R); ctx.restore(); ctx.restore(); });
      cuff(ctx, 0, 0, 80, 92, CALL, CALLS, t, 0.03, null);
      ctx.restore();
      twinkles(ctx, W, HH, t, 41, 8, (x, y) => y < 600 || y > 1650);
      headline(ctx, t, [['LITTLE KIDS', ki, 130, C.mintD]], 330);
      stampOut(ctx, 'CROOKED', 540, 1580, 64, t, sceneT[3] + 0.15, st + 1.5, C.pink, -0.05);
      stampOut(ctx, 'STRAIGHT!', 540, 1580, 70, t, st + 1.55, null, C.mint, 0.04);
      if (t > st + 1.55) burst(ctx, 540, 1370, t, st + 1.55, 430);
      if (t > cr) qmark(ctx, 880, 1220, 110, t, cr, 0, '!');
    } },

    // 4: rebuilt, then the loop question
    { s: sceneT[4], draw(ctx, t) {
      const pa = w(12, 'patched') - 0.15, re = w(12, 'rebuilt') - 0.15, so = w(13, 'so') - 0.15, te = w(13, 'tell') - 0.15, wh = w(13, 'where') - 0.15;
      bg(ctx, W, HH, t, { base: '#ffe1ec', dot: '#ffcade', acc: '#ffffff', kind: 'stars' }, 19);
      speedLines(ctx, 540, 1130, t, 20, 440, 'rgba(255,255,255,0.65)');
      const sq = squash(t, re, 0.16);
      boneGuy(ctx, 540, 1130 + bob(t, 0, 7), 1.0, { t, eye: t > re && t < so ? 'star' : (t > te ? 'shock' : 'normal'), mouth: t > re ? 'smile' : 'w', crack: 0, sx: sq[0], sy: sq[1], look: [0.3, -0.2] });
      // magnifying glass sweeps for the scar
      if (t > so) {
        const u = t - so, gx = 540 + Math.sin(u * 2.2) * 150, gy = 1180 + Math.cos(u * 1.7) * 160, p = pop(t, so, 1.1).s;
        ctx.save(); ctx.translate(gx, gy); ctx.scale(p, p); ctx.rotate(0.6);
        cel(ctx, rrP(-18, 100, 36, 170, 14), '#a46a43', '#7f4f30', -3, -3, 4.5);
        ctx.fillStyle = 'rgba(203,233,251,0.45)'; ctx.fill(ellP(0, 0, 110, 110)); ol(ctx, ellP(0, 0, 110, 110), 5);
        ctx.lineWidth = 16; ctx.strokeStyle = C.lavD; ctx.stroke(ellP(0, 0, 112, 112)); ol(ctx, ellP(0, 0, 122, 122), 4); shine(ctx, -44, -44, 26, 12, -0.8, 0.8);
        ctx.restore();
      }
      twinkles(ctx, W, HH, t, 61, 10, (x, y) => y < 600 || y > 1650);
      if (t < re) { headline(ctx, t, [['PATCHED?', pa, 150, C.pinkD]], 330); if (t > pa + 0.25) { const k = pop(t, pa + 0.25, 1.4).s; ctx.save(); ctx.translate(540, 290); ctx.scale(k, k); ctx.strokeStyle = C.plum; ctx.lineCap = 'round'; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(-90, -90); ctx.lineTo(90, 90); ctx.moveTo(90, -90); ctx.lineTo(-90, 90); ctx.stroke(); ctx.strokeStyle = C.red; ctx.lineWidth = 22; ctx.stroke(); ctx.restore(); } }
      else headline(ctx, t, [['REBUILT!', re, 160, C.mintD], ['CAN YOU TELL', so, 120, C.skyD], ['WHERE?', wh, 170, C.pinkD]], 330);
      if (t > re) burst(ctx, 540, 1130, t, re, 450);
      stampOut(ctx, 'COMMENT!', 540, 1610, 64, t, wh, null, C.mint, 0);
      if (t > wh) confetti(ctx, t, wh, 540, 900, 30, 91);
    } },
  ];

  const CUTS = scenes.slice(1).map((sc, i) => ({ t: sc.s, shape: ['heart', 'star', 'heart', 'star'][i] }));
  const CUTW = 0.4;

  function explainer(ctx, W_, H_, t0) {
    const t = q15(t0);
    let i = 0; for (let j = 0; j < CUTS.length; j++) if (t >= CUTS[j].t - CUTW / 2) i = j + 1;
    const c = CUTS[i - 1];
    if (c && t < c.t + CUTW / 2) {
      const u = (t - (c.t - CUTW / 2)) / CUTW;
      scenes[i - 1].draw(ctx, t);
      wipe(ctx, W_, H_, u, c.shape, 540, 1050, () => scenes[i].draw(ctx, t));
    } else scenes[i].draw(ctx, t);
  }
  function thumbnail(ctx) { scenes[0].draw(ctx, 2.6); }

  function scoreSound(k) {
    const pop_ = (at, f = 700, g = 0.6, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const big_ = (at, f = 'E6') => { k.play('ding', at, { f, gain: 0.35 }); pop_(at, 900, 0.8, 0, false); };
    const boing = (at, g = 0.14) => k.tone(at, { f: [[0, 300], [0.25, 900]], type: 'triangle', dur: 0.26, gain: g, a: 0.005, minor: true });
    CUTS.forEach((c) => { k.noise(c.t - 0.2, { dur: 0.38, color: 'pink', filter: 'bandpass', f: [[0, 500], [0.38, 2400]], q: 0.9, gain: 0.24, a: 0.07 }); k.play('sparkle', c.t, { n: 4, gain: 0.32 }); });
    // hook
    k.play('whoosh', 0.02, { dur: 0.9, gain: 0.22 }); pop_(0.06, 650, 0.6, 0, false); k.play('sparkle', 0.1, { n: 5, gain: 0.35 });
    k.play('slap', w(0, 'broken') - 0.15, { gain: 0.25 });
    big_(w(0, 'zero') - 0.15, 'G5'); k.play('sparkle', w(0, 'scars'), { n: 6, gain: 0.45 });
    boing(w(1, 'skin') - 0.15, 0.16); k.play('error', w(1, 'cant') - 0.1, { f: 'C5', gain: 0.15 });
    // repair
    pop_(w(2, 'torn') - 0.15, 600, 0.5, 0, false);
    for (let i = 0; i < 6; i++) pop_(w(2, 'flood') - 0.15 + i * 0.12, 500 + i * 60, 0.3, (i % 2 ? 0.3 : -0.3), true);
    k.tone(w(2, 'flood') - 0.15, { f: [[0, 260], [0.6, 520]], type: 'sine', dur: 0.6, gain: 0.08, minor: true });
    pop_(w(3, 'clot') - 0.15, 800, 0.6, 0, false); big_(w(3, 'bridge') - 0.15, 'E6');
    k.play('whoosh', w(4, 'week') - 0.4, { dur: 0.6, gain: 0.25 }); pop_(w(4, 'week') - 0.15, 900, 0.6, 0, false);
    for (let i = 0; i < 6; i++) k.play('tick', w(4, 'cells') - 0.1 + i * 0.13, { gain: 0.22, minor: true });
    k.play('swish', w(4, 'swap') - 0.2, { gain: 0.25 }); big_(w(4, 'callus') - 0.15, 'C6');
    boing(w(5, 'rubbery') - 0.15, 0.18); boing(w(5, 'rubbery') + 0.3, 0.12); pop_(w(5, 'cartilage') - 0.15, 750, 0.5, 0, false);
    k.play('whoosh', w(6, 'weeks') - 0.4, { dur: 0.6, gain: 0.25 }); pop_(w(6, 'weeks') - 0.15, 900, 0.6, 0, false);
    pop_(w(6, 'builders') - 0.15, 700, 0.5, 0, false);
    for (let i = 0; i < 8; i++) k.tone(w(6, 'harden') - 0.15 + i * 0.25, { f: i % 2 ? 1400 : 1150, type: 'square', dur: 0.05, gain: 0.06, minor: true });
    k.play('success', w(7, 'new') - 0.1, { f: 'E6', gain: 0.4 });
    // eaters
    k.play('error', w(8, 'weird') - 0.15, { f: 'A4', gain: 0.14 }); boing(w(8, 'weird') - 0.1, 0.18);
    pop_(w(9, 'eaters') - 0.15, 650, 0.6, 0, false);
    for (let i = 0; i < 18; i++) k.noise(w(9, 'chew') - 0.15 + i * 0.16, { dur: 0.06, color: 'white', filter: 'bandpass', f: 1800 + (i % 3) * 300, q: 2, gain: 0.08, minor: true });
    pop_(w(10, 'months') - 0.15, 800, 0.6, -0.3, false); big_(w(10, 'years') - 0.15, 'G5');
    // kids
    pop_(w(11, 'kids') - 0.15, 900, 0.6, 0, false);
    k.tone(w(11, 'straighten') - 0.15, { f: [[0, 400], [1.6, 800]], type: 'triangle', dur: 1.6, gain: 0.06, minor: true });
    k.play('success', w(11, 'straighten') + 1.4, { f: 'C6', gain: 0.4 }); k.play('sparkle', w(11, 'straighten') + 1.45, { n: 6, gain: 0.4 });
    // end
    pop_(w(12, 'patched') - 0.15, 700, 0.5, 0, false); k.play('error', w(12, 'patched') + 0.1, { f: 'C4', gain: 0.16 });
    big_(w(12, 'rebuilt') - 0.15, 'E6'); k.play('sparkle', w(12, 'rebuilt'), { n: 8, gain: 0.5 });
    k.play('swish', w(13, 'so') - 0.15, { gain: 0.25 }); pop_(w(13, 'tell') - 0.15, 800, 0.5, 0.3, false);
    k.play('success', w(13, 'where') - 0.1, { f: 'C6', gain: 0.5 }); k.play('sparkle', w(13, 'where'), { n: 8, gain: 0.6 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
