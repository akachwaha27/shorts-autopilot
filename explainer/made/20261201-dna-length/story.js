// ===== Kawaii Anime, vertical: "How does 2 meters of DNA fit in every cell?" (DNA packing) =====
(function () {
  // nursery peach, lavender star space, cream lab, butter room, green garden, sky classroom; deep-violet outlines
  window.FONT_SAMPLE = (window.FONT_SAMPLE || '') + '';
  const TAU = Math.PI * 2;
  const C = {
    plum: '#4b3a66', dark: '#2a1f3d',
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

  // ================= DNA packing: cell, height, histone spools, fiber, chromosomes, Sun trips =================
  const W = 1080, HH = 1920;
  const P_ = [{"s": 0.25, "e": 3.77, "text": "Every one of your cells hides two meters of DNA.", "words": [["every", 0.25], ["one", 0.71], ["of", 0.99], ["your", 1.18], ["cells", 1.55], ["hides", 2.01], ["two", 2.47], ["meters", 2.75], ["of", 3.31], ["dna", 3.49]]}, {"s": 4.16, "e": 5.47, "text": "How doesn't it burst?", "words": [["how", 4.16], ["doesnt", 4.4], ["it", 4.9], ["burst", 5.06]]}, {"s": 5.95, "e": 7.51, "text": "That's taller than most people,", "words": [["thats", 5.95], ["taller", 6.26], ["than", 6.63], ["most", 6.88], ["people", 7.13]]}, {"s": 7.83, "e": 10.22, "text": "crammed into a nucleus thinner than a hair.", "words": [["crammed", 7.83], ["into", 8.31], ["a", 8.58], ["nucleus", 8.65], ["thinner", 9.13], ["than", 9.61], ["a", 9.88], ["hair", 9.95]]}, {"s": 10.65, "e": 15.47, "text": "First, the strand wraps around tiny protein spools called histones,", "words": [["first", 10.65], ["the", 11.08], ["strand", 11.34], ["wraps", 11.86], ["around", 12.29], ["tiny", 12.8], ["protein", 13.15], ["spools", 13.75], ["called", 14.27], ["histones", 14.78]]}, {"s": 15.55, "e": 16.85, "text": "almost twice around each one,", "words": [["almost", 15.55], ["twice", 15.88], ["around", 16.15], ["each", 16.47], ["one", 16.69]]}, {"s": 17.2, "e": 19.6, "text": "like thread on millions of bobbins.", "words": [["like", 17.2], ["thread", 17.53], ["on", 18.03], ["millions", 18.2], ["of", 18.86], ["bobbins", 19.02]]}, {"s": 19.94, "e": 22.0, "text": "Those beads coil into a thick fiber,", "words": [["those", 19.94], ["beads", 20.3], ["coil", 20.65], ["into", 20.94], ["a", 21.22], ["thick", 21.29], ["fiber", 21.65]]}, {"s": 22.34, "e": 25.04, "text": "and the fiber loops and folds again and again.", "words": [["and", 22.34], ["the", 22.56], ["fiber", 22.78], ["loops", 23.15], ["and", 23.51], ["folds", 23.73], ["again", 24.09], ["and", 24.46], ["again", 24.67]]}, {"s": 25.47, "e": 26.57, "text": "When a cell divides,", "words": [["when", 25.47], ["a", 25.74], ["cell", 25.81], ["divides", 26.09]]}, {"s": 26.91, "e": 29.8, "text": "it squeezes into those X-shaped chromosomes.", "words": [["it", 26.91], ["squeezes", 27.06], ["into", 27.69], ["those", 28.0], ["xshaped", 28.39], ["chromosomes", 28.94]]}, {"s": 30.28, "e": 32.94, "text": "Now line up the DNA from all your cells.", "words": [["now", 30.28], ["line", 30.53], ["up", 30.88], ["the", 31.05], ["dna", 31.31], ["from", 31.57], ["all", 31.91], ["your", 32.17], ["cells", 32.51]]}, {"s": 33.36, "e": 37.66, "text": "Even a low estimate reaches the Sun and back about sixty times.", "words": [["even", 33.36], ["a", 33.7], ["low", 33.78], ["estimate", 34.03], ["reaches", 34.71], ["the", 35.3], ["sun", 35.55], ["and", 35.81], ["back", 36.06], ["about", 36.4], ["sixty", 36.82], ["times", 37.24]]}, {"s": 38.14, "e": 39.2, "text": "So which is wilder,", "words": [["so", 38.14], ["which", 38.28], ["is", 38.63], ["wilder", 38.77]]}, {"s": 39.48, "e": 42.51, "text": "two meters in one cell, or sixty trips to the Sun?", "words": [["two", 39.48], ["meters", 39.72], ["in", 40.2], ["one", 40.36], ["cell", 40.59], ["or", 40.91], ["sixty", 41.07], ["trips", 41.47], ["to", 41.87], ["the", 42.03], ["sun", 42.27]]}];
  const w = (i, word, n = 1) => { let k = 0; const f = P_[i].words.find((x) => x[0] === word && ++k === n); if (!f) throw new Error('no word ' + word); return f[1]; };
  const sceneT = [0, 5.71, 10.43, 19.77, 25.25, 30.04, 37.9];
  const BEATS = [
    { id: 'hook', s: 0, e: sceneT[1], on: 'FULL FRAME at 0 s: aqua cell, chibi nucleus with a long pastel double helix spiralling out past the cell edge; TOO BIG / TO FIT? hook text; 2 m tape tag on "two meters"; nucleus puffs up shocked with ?! on "burst"' },
    { id: 'height', s: sceneT[1], e: sceneT[2], on: 'sky room: chibi kid next to a taller vertical helix with ruler, 2 m on "taller", YOU tag; on "crammed" kid slides away, magnifier: thick hair strand vs tiny nucleus, NUCLEUS on "nucleus", HAIR on "hair"' },
    { id: 'spool', s: sceneT[2], e: sceneT[3], on: 'cream gingham sewing table: histone ball with face, DNA tube wraps around it on "wraps", HISTONES on "histones", 1.65 TURNS on "twice"; pull back to beads on a string + wooden bobbin, MILLIONS on "millions"' },
    { id: 'fiber', s: sceneT[3], e: sceneT[4], on: 'lavender: bead string morphs into a coiled fiber on "coil", FIBER on "fiber"; zoom out, fiber loops into a rosette, LOOPS / FOLDS / AGAIN & AGAIN' },
    { id: 'chromo', s: sceneT[4], e: sceneT[5], on: 'peach: cell pinching in two on "divides"; on "squeezes" a chibi X chromosome pair pops in, CHROMOSOMES on "chromosomes"' },
    { id: 'sun', s: sceneT[5], e: sceneT[6], on: 'pastel dusk space: chibi Earth and Sun, a DNA ribbon stretches Earth to Sun on "line up", ALL YOUR CELLS, LOW ESTIMATE, back on "back", x60 on "sixty"' },
    { id: 'end', s: sceneT[6], e: P_[14].e + 1, on: 'loop to the hook cell: WHICH IS / WILDER? on "which/wilder", 2 m IN 1 CELL on "two", 60 SUN TRIPS on "sixty", confetti' },
  ];
  const DURATION = P_[P_.length - 1].e + 1.0;
  const big = (ctx, s, x, y, size, t, t0, o = {}) => kWord(ctx, s, x, y, size, t, t0, 0.035, { outer: C.plum, ow: 0.1, lw: 0.17, track: size * 0.05, ...o });
  const still = (ctx, s, x, y, size, o = {}) => kText(ctx, s, x, y, size, { outer: C.plum, ow: 0.1, lw: 0.17, ...o });
  const label = (ctx, s, x, y, size, t, t0, fill = C.butter, out) => { let p = pop(t, t0); if (p.s <= 0) return; if (out != null) { const k = popOut(t, out); if (k <= 0) return; p = { s: p.s * k, sx: p.sx * k, sy: p.sy * k }; } ctx.save(); ctx.translate(x, y); ctx.scale(p.sx, p.sy); tag(ctx, 0, 0, s, fill, 1, size); ctx.restore(); };
  const numPop = (ctx, str, x, y, size, t, t0, o = {}) => { const n = pop(t, t0, 1.3); if (n.s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(n.sx, n.sy); kText(ctx, str, 0, 0, size, { fill: o.fill || C.white, line: o.line || C.skyD, outer: C.plum, ow: 0.08, lw: 0.16 }); ctx.restore(); };
  const seg = (t, a, b) => H.ease.inOut(H.clamp((t - a) / (b - a)));
  const SK = { b: '#ffe4d2', s: '#f5bd9f' };
  const DNA = { a: '#ff9fbd', b: '#86c8f2', rung: ['#ffe17a', '#9fe3c0', '#c9b8ff', '#ffc2a1'] };

  // ---------- geometry ----------
  function resample(pts, ds = 5) {
    const out = [pts[0]]; let carry = 0;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], l = Math.hypot(x1 - x0, y1 - y0); let d = ds - carry;
      while (d <= l) { out.push([x0 + (x1 - x0) * d / l, y0 + (y1 - y0) * d / l]); d += ds; }
      carry = l - (d - ds);
    }
    return out;
  }
  function polyline(ctx, run) { ctx.beginPath(); run.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); }
  function runsOf(S, front) {
    const out = []; let cur = null;
    S.forEach((p) => { if ((p[2] >= 0) === front) { if (!cur) { cur = []; out.push(cur); } cur.push(p); } else { if (cur) cur.push(p); cur = null; } });
    return out;
  }
  // pastel double helix along a centreline (pts already resampled at ds px)
  function helix(ctx, pts, r, t, o = {}) {
    const ds = o.ds || 5, per = o.per || 110, sp = o.sp == null ? 2.2 : o.sp, prog = o.prog == null ? 1 : o.prog, wd = o.wd || 13;
    const n = Math.min(pts.length, Math.max(2, Math.floor(pts.length * prog))); if (prog <= 0 || n < 2) return;
    const A = [], B = [];
    for (let i = 0; i < n; i++) {
      const p = pts[i], q = pts[Math.min(i + 1, pts.length - 1)], pp = pts[Math.max(i - 1, 0)];
      const dx = q[0] - pp[0], dy = q[1] - pp[1], m = Math.hypot(dx, dy) || 1, nx = -dy / m, ny = dx / m;
      const ph = (i * ds) / per * TAU - t * sp, s = Math.sin(ph), c = Math.cos(ph);
      A.push([p[0] + nx * r * s, p[1] + ny * r * s, c]); B.push([p[0] - nx * r * s, p[1] - ny * r * s, -c]);
    }
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const back = (col) => H.rgba(H.mix(col, C.plum, 0.22));
    const strand = (S, col, front) => runsOf(S, front).forEach((run) => { if (run.length < 2) return; polyline(ctx, run); ctx.strokeStyle = C.plum; ctx.lineWidth = wd + 9; ctx.stroke(); ctx.strokeStyle = front ? col : back(col); ctx.lineWidth = wd; ctx.stroke(); if (front) { ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = wd * 0.28; ctx.stroke(); } });
    strand(A, DNA.a, false); strand(B, DNA.b, false);
    const every = Math.max(2, Math.round(per / 7 / ds));
    for (let i = 0; i < n; i += every) {
      ctx.beginPath(); ctx.moveTo(A[i][0], A[i][1]); ctx.lineTo(B[i][0], B[i][1]);
      ctx.strokeStyle = C.plum; ctx.lineWidth = wd * 0.75 + 6; ctx.stroke(); ctx.strokeStyle = DNA.rung[(i / every) % 4 | 0]; ctx.lineWidth = wd * 0.75; ctx.stroke();
    }
    strand(A, DNA.a, true); strand(B, DNA.b, true);
    ctx.restore();
  }
  // chunky DNA tube (zoomed-out DNA): pink tube with butter base-pair dashes
  function tube(ctx, run, wd, col = DNA.a) {
    if (run.length < 2) return;
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; polyline(ctx, run);
    ctx.strokeStyle = C.plum; ctx.lineWidth = wd + 9; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.stroke();
    ctx.setLineDash([wd * 0.35, wd * 0.75]); ctx.strokeStyle = '#ffe17a'; ctx.lineWidth = wd * 0.5; ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
  }

  // ---------- characters ----------
  function face(ctx, x, y, s, iris, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const ek = o.eyes || 'normal', look = o.look || [0, 0];
    eye(ctx, -58, 0, 34, 42, iris, ek, -1, look); eye(ctx, 58, 0, 34, 42, iris, ek, 1, look);
    blush(ctx, -100, 50, 22, 11); blush(ctx, 100, 50, 22, 11);
    mouth(ctx, 0, 62, 13, o.mouth || 'w');
    ctx.restore();
  }
  // nucleus: lavender ball with a nucleolus spot and a face
  function nucleus(ctx, x, y, r, t, o = {}) {
    const [qx, qy] = o.sq || [1, 1];
    ctx.save(); ctx.translate(x, y); ctx.scale(qx * (o.puff || 1), qy * (o.puff || 1));
    const p = ellP(0, 0, r, r * 0.95);
    cel(ctx, p, '#d9ccff', '#b6a3f0', -r * 0.07, -r * 0.07, 6);
    ctx.save(); ctx.clip(p); ctx.fillStyle = 'rgba(160,140,230,0.35)'; const rr = H.rng(31); for (let i = 0; i < 18; i++) ctx.fill(ellP(rr.range(-r, r), rr.range(-r, r), rr.range(6, 12), rr.range(6, 12))); ctx.restore();
    cel(ctx, ellP(r * 0.45, -r * 0.5, r * 0.16, r * 0.14), '#a58ee8', '#8b72d9', -3, -3, 4);
    shine(ctx, -r * 0.5, -r * 0.55, r * 0.2, r * 0.1, -0.6, 0.85);
    face(ctx, 0, r * 0.12, r / 230, '#7a5bd6', o);
    ctx.restore();
  }
  function kid(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-72, -175, 58, 175, 26), '#7d8fd6', '#5f71bd', -3, -3, 5); cel(ctx, rrP(14, -175, 58, 175, 26), '#7d8fd6', '#5f71bd', -3, -3, 5);
    cel(ctx, ellP(-48, -6, 50, 24), C.white, '#dfe5f2', -3, -3, 5); cel(ctx, ellP(48, -6, 50, 24), C.white, '#dfe5f2', -3, -3, 5);
    const sw = Math.sin(t * 3) * 0.06;
    ctx.save(); ctx.translate(-120, -400); ctx.rotate(0.18 + sw); cel(ctx, rrP(-28, 0, 56, 200, 28), '#9fdcc6', '#74c4a8', -4, -4, 5); cel(ctx, ellP(0, 205, 30, 28), SK.b, SK.s, -3, -3, 5); ctx.restore();
    ctx.save(); ctx.translate(120, -400); ctx.rotate(-0.18 - sw); cel(ctx, rrP(-28, 0, 56, 200, 28), '#9fdcc6', '#74c4a8', -4, -4, 5); cel(ctx, ellP(0, 205, 30, 28), SK.b, SK.s, -3, -3, 5); ctx.restore();
    cel(ctx, rrP(-125, -440, 250, 290, 90), '#9fdcc6', '#74c4a8', -8, -8, 5);
    cel(ctx, rrP(-70, -260, 140, 60, 26), '#b9eadb', '#8fd5bd', -3, -3, 4);
    cel(ctx, starP(0, -360, 34), C.butter, C.butterS, -3, -3, 4);
    // head
    const head = ellP(0, -630, 175, 160); cel(ctx, head, SK.b, SK.s, -12, -12, 5);
    const hair = new Path2D(); hair.moveTo(-182, -610); hair.bezierCurveTo(-200, -830, 200, -830, 182, -610);
    [[150, -680], [112, -615], [74, -700], [32, -628], [-8, -706], [-52, -622], [-98, -692], [-146, -628]].forEach(([px, py]) => hair.lineTo(px, py)); hair.closePath();
    cel(ctx, hair, '#4a5590', '#36406f', -6, -6, 5);
    const ah = new Path2D(); ah.moveTo(-10, -778); ah.bezierCurveTo(-30, -880, 70, -900, 60, -830); ah.bezierCurveTo(40, -860, 10, -850, 18, -776); ah.closePath(); cel(ctx, ah, '#4a5590', '#36406f', -3, -3, 5);
    ctx.save(); ctx.clip(hair); ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fill(ellP(-60, -750, 64, 14, -0.3)); ctx.restore();
    face(ctx, 0, -600, 1.05, '#3f7fd0', o);
    ctx.restore();
  }
  // histone octamer: 8 puffy balls (4 kinds, 2 each) with a face
  const OCT = [[-62, -44, 0], [0, -56, 1], [62, -44, 2], [-74, 22, 3], [74, 22, 0], [-26, 52, 1], [26, 52, 2], [0, 0, 3]];
  const OCT_C = [['#d4c6ff', '#b3a0ef'], ['#ffd0dc', '#f3a9be'], ['#c9efd9', '#93d4b0'], ['#fff1a8', '#f3cf6b']];
  function octamer(ctx, s, t, o = {}) {
    ctx.save(); ctx.scale(s, s);
    union(ctx, OCT.map(([x, y]) => ellP(x, y, 58, 54)), '#e6dcff', 6);
    OCT.forEach(([x, y, k]) => { const pth = ellP(x, y, 50, 46); ctx.save(); ctx.fillStyle = OCT_C[k][1]; ctx.fill(pth); ctx.clip(pth); ctx.fillStyle = OCT_C[k][0]; ctx.fill(ellP(x - 6, y - 6, 50, 46)); ctx.restore(); });
    shine(ctx, -70, -70, 20, 10, -0.6, 0.8);
    if (o.face !== false) face(ctx, 0, 6, 0.5, '#8a5bd0', o);
    ctx.restore();
  }
  // nucleosome: octamer with DNA tube wrapped ~1.65 turns. wrap 0..1 = share of the coil drawn
  function nucleosome(ctx, x, y, s, t, o = {}) {
    const wrap = o.wrap == null ? 1 : o.wrap, Rx = 150, Ry = 46, turns = 1.65, wd = o.wd || 30;
    const coil = [];
    const a0 = Math.PI, a1 = Math.PI + turns * TAU;
    for (let a = a0; a <= a1 + 1e-6; a += 0.06) { const u = (a - a0) / (a1 - a0); coil.push([Rx * Math.cos(a), -60 + u * 120 + Ry * Math.sin(a), Math.sin(a)]); }
    const entry = o.entry || 0, exit = o.exit || 0, c0 = coil[0], c1 = coil[coil.length - 1];
    const ent = entry ? [[c0[0] - entry, c0[1], 1], [c0[0] - 1, c0[1], 1]] : [];
    const nC = Math.floor(coil.length * wrap);
    const pts = ent.concat(coil.slice(0, nC));
    if (wrap >= 1 && exit) pts.push([c1[0] + exit, c1[1], 1]);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    runsOf(pts, false).forEach((r) => tube(ctx, r, wd, '#e88aa8'));
    octamer(ctx, 1, t, o);
    runsOf(pts, true).forEach((r) => tube(ctx, r, wd));
    if (wrap > 0 && wrap < 1 && nC > 0) { const tip = coil[nC - 1]; sparkle(ctx, tip[0], tip[1], 22, C.white, t * 4, 3.5); }
    ctx.restore();
    return [x + (c1[0] + exit) * s, y + c1[1] * s];
  }
  function chromo(ctx, x, y, s, t, col, shade, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    [-0.38, 0.38].forEach((rot) => {
      ctx.save(); ctx.rotate(rot);
      const p = rrP(-62, -300, 124, 600, 62); cel(ctx, p, col, shade, -7, -7, 0);
      ctx.save(); ctx.clip(p); ctx.fillStyle = H.rgba(H.mix(col, C.plum, 0.2)); [-230, -150, -95, 110, 170, 235].forEach((b) => ctx.fillRect(-70, b, 140, 20)); ctx.restore();
      ol(ctx, p, 5); shine(ctx, -28, -230, 12, 34, 0, 0.7);
      ctx.restore();
    });
    cel(ctx, ellP(0, 0, 66, 46), H.rgba(H.mix(col, C.plum, 0.12)), shade, -4, -4, 5);
    eye(ctx, -26, -4, 15, 19, '#8a4bd0', o.eyes || 'normal', -1); eye(ctx, 26, -4, 15, 19, '#8a4bd0', o.eyes || 'normal', 1);
    mouth(ctx, 0, 24, 7, o.mouth || 'w');
    ctx.restore();
  }
  function earth(ctx, x, y, r, t, o = {}) {
    ctx.save(); ctx.translate(x, y);
    const p = ellP(0, 0, r, r); cel(ctx, p, '#9fd6f5', '#6fb7e6', -r * 0.08, -r * 0.08, 0);
    ctx.save(); ctx.clip(p); ctx.fillStyle = '#9ee08f'; [[-0.5, -0.4, 0.42, 0.3], [0.45, 0.1, 0.35, 0.45], [-0.3, 0.55, 0.3, 0.2]].forEach(([a, b, c, d]) => ctx.fill(ellP(a * r, b * r, c * r, d * r, 0.4))); ctx.restore();
    ol(ctx, p, 5); shine(ctx, -r * 0.45, -r * 0.5, r * 0.18, r * 0.09, -0.6);
    face(ctx, 0, r * 0.1, r / 260, '#3f7fd0', o);
    ctx.restore();
  }
  function sun(ctx, x, y, r, t, o = {}) {
    ctx.save(); ctx.translate(x, y);
    ctx.save(); ctx.rotate(t * 0.3);
    for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate(i * TAU / 12); cel(ctx, roundPoly([[r * 1.08, -r * 0.16], [r * 1.42, 0], [r * 1.08, r * 0.16]], 10), '#ffcf7a', '#f3a95b', -2, -2, 4.5); ctx.restore(); }
    ctx.restore();
    cel(ctx, ellP(0, 0, r, r), '#fff1a8', '#ffd36b', -r * 0.08, -r * 0.08, 5.5);
    shine(ctx, -r * 0.45, -r * 0.5, r * 0.18, r * 0.09, -0.6);
    face(ctx, 0, r * 0.1, r / 250, '#e08a3c', { eyes: o.eyes || 'happy', mouth: o.mouth || 'smile' });
    ctx.restore();
  }
  function bobbin(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.15);
    cel(ctx, ellP(0, -110, 110, 34), '#e7b57f', '#c98a5c', -4, -4, 5);
    const th = rrP(-80, -112, 160, 220, 20); cel(ctx, th, '#ff9fbd', '#e88aa8', -6, -6, 0);
    ctx.save(); ctx.clip(th); ctx.strokeStyle = 'rgba(180,70,110,0.45)'; ctx.lineWidth = 4; for (let yy = -110; yy < 110; yy += 12) { ctx.beginPath(); ctx.moveTo(-80, yy); ctx.lineTo(80, yy + 6); ctx.stroke(); } ctx.restore(); ol(ctx, th, 5);
    cel(ctx, ellP(0, 110, 110, 34), '#e7b57f', '#c98a5c', -4, -4, 5);
    ctx.strokeStyle = C.plum; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(80, 20); ctx.quadraticCurveTo(160, 40, 190, 130); ctx.stroke(); ctx.strokeStyle = '#ff9fbd'; ctx.lineWidth = 5; ctx.stroke();
    ctx.restore();
  }
  function speedLines(ctx, t, cx, cy, seed, col = 'rgba(255,255,255,0.9)', n = 26, r0 = 470) {
    const r = H.rng(seed + Math.floor(t * 15)); ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) { const a = r() * TAU, a0 = r0 + r() * 160, a1 = a0 + 200 + r() * 340; ctx.lineWidth = r.range(4, 12); ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * a0, cy + Math.sin(a) * a0); ctx.lineTo(cx + Math.cos(a) * a1, cy + Math.sin(a) * a1); ctx.stroke(); }
    ctx.restore();
  }

  // ---------- backgrounds ----------
  function patBg(ctx, t, top, bot, dot, seed, kind = 'dots') {
    const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    const sx = 84, sy = 64, ox = (t * 10) % (sx * 2);
    ctx.fillStyle = dot;
    for (let j = 0; j < HH / sy + 1; j++) for (let i = -2; i < W / sx + 2; i++) { const x = i * sx + (j & 1 ? sx / 2 : 0) + ox, y = j * sy; if (kind === 'stars' && j % 3 === 1) ctx.fill(starP(x, y, 11, (i + j) * 0.4)); else if (kind === 'hearts' && j % 2) ctx.fill(heartP(x, y, 9)); else ctx.fill(ellP(x, y, 6, 6)); }
    twinkles(ctx, W, HH, t, seed, 8, (x, y) => x > 140 && x < 940 && y > 520 && y < 1500);
  }
  function cellBg(ctx, t) {
    patBg(ctx, t, '#d3f3ec', '#f0fbf7', 'rgba(255,255,255,0.7)', 12);
    // drifting organelles
    const r = H.rng(404);
    for (let i = 0; i < 9; i++) {
      const x = r.range(60, W - 60) + Math.sin(t * 0.6 + i) * 20, y = r.range(200, HH - 200) + Math.cos(t * 0.5 + i) * 16, rot = r() * TAU + t * 0.2;
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      if (i % 3 === 0) { const p = rrP(-60, -26, 120, 52, 26); cel(ctx, p, '#ffd6c2', '#f2b392', -3, -3, 4); ctx.strokeStyle = '#e59a78'; ctx.lineWidth = 4; ctx.beginPath(); for (let k = -45; k <= 45; k += 15) { ctx.moveTo(k, -14); ctx.lineTo(k + 8, 14); } ctx.stroke(); }
      else cel(ctx, ellP(0, 0, 14, 14), i % 2 ? '#c9b8ff' : '#ffe17a', i % 2 ? '#a996ea' : '#f3cf6b', -2, -2, 3.5);
      ctx.restore();
    }
  }
  function cellBody(ctx, t, cx, cy, R) {
    const p = ellP(cx, cy, R, R * 1.05);
    ctx.save(); ctx.lineWidth = 46; ctx.strokeStyle = C.plum; ctx.stroke(p); ctx.lineWidth = 34; ctx.strokeStyle = '#ffc9b5'; ctx.stroke(p); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.stroke(p); ctx.restore();
    ctx.save(); ctx.clip(p); ctx.fillStyle = 'rgba(255,248,240,0.55)'; ctx.fillRect(cx - R, cy - R * 1.1, R * 2, R * 2.2); ctx.restore();
  }
  function roomBg(ctx, t) {
    patBg(ctx, t, '#d9ecff', '#f5faff', 'rgba(255,255,255,0.85)', 22);
    cel(ctx, rrP(-40, 1600, W + 80, 400, 0), '#ffd9a8', '#f2bd85', 0, -12, 6);
    ctx.save(); ctx.globalAlpha = 0.9; ctx.fillStyle = C.white; [[200, 330, 1.1], [860, 260, 1.2]].forEach(([x, y, s], i) => ctx.fill(cloudP(((x + t * (12 + i * 5)) % (W + 300)) - 150, y, s))); ctx.restore();
  }
  function sewBg(ctx, t) {
    ctx.fillStyle = '#fff5e6'; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.fillStyle = 'rgba(255,170,190,0.18)';
    for (let x = 0; x < W; x += 120) ctx.fillRect(x, 0, 60, HH);
    for (let y = 0; y < HH; y += 120) ctx.fillRect(0, y, W, 60);
    ctx.restore();
    twinkles(ctx, W, HH, t, 51, 8, (x, y) => x > 140 && x < 940 && y > 520 && y < 1500);
    cel(ctx, rrP(-40, 1640, W + 80, 400, 0), '#e7b57f', '#c98a5c', 0, -12, 6);
  }
  function fiberBg(ctx, t) { patBg(ctx, t, '#e2dcff', '#f6f3ff', 'rgba(255,255,255,0.85)', 33, 'stars'); }
  function divideBg(ctx, t) { patBg(ctx, t, '#ffe1cf', '#fff6ee', 'rgba(255,255,255,0.8)', 44, 'hearts'); }
  function duskBg(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#cfc8f5'); g.addColorStop(0.55, '#f2d3e6'); g.addColorStop(1, '#ffe2c8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    const r = H.rng(707); for (let i = 0; i < 34; i++) { const x = r.range(0, W), y = r.range(160, HH - 260), R = r.range(6, 14), k = 0.55 + 0.45 * Math.sin(t * r.range(2, 4) + i); ctx.fillStyle = i % 3 ? 'rgba(255,255,255,0.95)' : 'rgba(255,236,160,0.95)'; ctx.fill(starP(x, y, R * k, i)); }
    ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = C.white; for (let i = 0; i < 3; i++) ctx.fill(cloudP(((i * 420 + t * 14) % (W + 300)) - 150, 1680 + i * 50, 1.5)); ctx.restore();
  }

  // ---------- the spiralling DNA of the hook ----------
  const SPIRAL = resample((() => { const out = []; for (let u = 0; u <= 1.0001; u += 0.002) { const a = u * TAU * 1.75 - Math.PI / 2, rad = 170 + 330 * u; out.push([540 + Math.cos(a) * rad, 1010 + Math.sin(a) * rad * 1.18]); } return out; })(), 5);
  function hookScene(ctx, t, o = {}) {
    cellBg(ctx, t);
    cellBody(ctx, t, 540, 1010, 420);
    helix(ctx, SPIRAL, 24, t, { per: 120, wd: 12 });
    const by = bob(t, 0.4, 8);
    nucleus(ctx, 540, 1010 + by, 210, t, o);
    flashSpark(ctx, t, [[140, 640, 30, 0], [950, 700, 34, 1.7], [170, 1500, 26, 3.1], [930, 1460, 28, 4.4]]);
  }
  const flashSpark = (ctx, t, pts) => pts.forEach(([x, y, R, ph], i) => { const k = Math.max(0, Math.sin(t * 3.2 + ph)); if (k > 0.15) sparkle(ctx, x, y, R * (0.5 + 0.5 * k), i % 2 ? C.butter : C.white, 0, 4); });
  const hookText = (ctx, t) => {
    const wob = Math.sin(t * 3) * 0.02;
    ctx.save(); ctx.translate(540, 320); ctx.rotate(wob); still(ctx, 'TOO BIG', 0, 0, 140, { line: '#ff8fb1', fill: C.white }); ctx.restore();
    ctx.save(); ctx.translate(540, 480); ctx.rotate(-wob); still(ctx, 'TO FIT?', 0, 0, 150, { line: '#3fb3a0', fill: C.butter }); ctx.restore();
  };
  // beads on a string / fiber / rosette
  const NB = 26;
  function beadPos(i, coil) {
    const sx = -40 + i * 46, sy = 1000 + Math.sin(i * 0.9) * 26;
    const a = i * 0.8, hx = 540 + 150 * Math.cos(a), hy = 640 + i * 30, d = Math.sin(a);
    return [H.lerp(sx, hx, coil), H.lerp(sy, hy, coil), coil * d];
  }
  function beadString(ctx, t, coil, scale = 0.24, wd = 70) {
    const P = Array.from({ length: NB }, (_, i) => beadPos(i, coil));
    // linker DNA first
    const line = resample(P.map((p) => [p[0], p[1]]), 6);
    tube(ctx, line, wd * scale);
    P.map((p, i) => [p, i]).sort((a, b) => a[0][2] - b[0][2]).forEach(([p, i]) => {
      ctx.save(); ctx.globalAlpha = 1; nucleosome(ctx, p[0], p[1], scale * (1 + 0.15 * p[2]), t, { face: false, wd: 34 }); ctx.restore();
    });
  }
  function rosette(ctx, t, cx, cy, s, prog) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.rotate(t * 0.15);
    const N = 9;
    for (let k = 0; k < N; k++) {
      const u = H.clamp(prog * N - k); if (u <= 0) continue;
      const th = k / N * TAU, R = 400, sp = 0.3;
      const pts = resample(bez([0, 0], [Math.cos(th - sp) * R * 1.25, Math.sin(th - sp) * R * 1.25], [Math.cos(th + sp) * R * 1.25, Math.sin(th + sp) * R * 1.25], [0, 0], 40), 6);
      const run = pts.slice(0, Math.max(2, Math.floor(pts.length * u)));
      ctx.save(); ctx.lineCap = 'round'; polyline(ctx, run); ctx.strokeStyle = C.plum; ctx.lineWidth = 52; ctx.stroke(); ctx.strokeStyle = ['#c9b8ff', '#ffc2d4', '#a8e6cf'][k % 3]; ctx.lineWidth = 42; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.55)'; for (let j = 0; j < run.length; j += 6) ctx.fill(ellP(run[j][0] - 6, run[j][1] - 6, 9, 9));
      ctx.restore();
    }
    cel(ctx, ellP(0, 0, 70, 70), C.butter, C.butterS, -4, -4, 5);
    ctx.restore();
  }

  const scenes = [
    // 0: hook (full finished frame at t = 0)
    { s: 0, draw(ctx, t) {
      const two = w(0, 'two') - 0.15, bu = w(1, 'burst') - 0.15;
      const puff = t > bu ? 1 + 0.12 * Math.min(1, (t - bu) / 0.25) - 0.05 * Math.max(0, Math.min(1, (t - bu - 0.25) / 0.3)) : 1;
      hookScene(ctx, t, { eyes: t > bu ? 'shock' : 'normal', mouth: t > bu ? 'O' : 'w', look: [0, -0.4], puff });
      hookText(ctx, t);
      if (t > two) {
        const p = pop(t, two, 1.2); ctx.save(); ctx.translate(850, 690); ctx.rotate(0.14); ctx.scale(p.sx, p.sy);
        cel(ctx, starP(0, 0, 135, -Math.PI / 2, 0.62, 8), C.butterD, C.butterS, -6, -6, 5); kText(ctx, '2 m', 0, 24, 80, { line: C.pinkD, fill: C.white, outer: C.plum, ow: 0.08, lw: 0.14 }); ctx.restore();
        impactLines(ctx, 850, 690, 145, t, two);
      }
      if (t > bu) { kana(ctx, '?!', 820, 1300, 120, 0.2, pop(t, bu).s, C.pinkD); sweat(ctx, 300, 820, 1.2 * pop(t, bu).s); impactLines(ctx, 540, 1010, 250, t, bu, 12); }
    } },
    // 1: taller than you, thinner than a hair
    { s: sceneT[1], draw(ctx, t) {
      roomBg(ctx, t);
      const ta = w(2, 'taller') - 0.15, cr = w(3, 'crammed') - 0.2, nu = w(3, 'nucleus') - 0.15, hr = w(3, 'hair') - 0.15, T = sceneT[1];
      const away = seg(t, cr - 0.1, cr + 0.4);
      if (away < 1) {
        ctx.save(); ctx.translate(-700 * away, 0);
        kid(ctx, 330, 1620, 1.0, t, { eyes: t > ta ? 'shock' : 'happy', mouth: t > ta ? 'o' : 'smile', look: [0.6, -0.6] });
        label(ctx, 'YOU', 330, 1540, 56, t, T + 0.15, C.mint);
        // vertical helix taller than the kid, with a ruler
        const top = 560, bot = 1620, grow = seg(t, T, ta + 0.1);
        const pts = resample([[760, bot], [760, H.lerp(bot, top, grow)]], 5);
        ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(900, bot); ctx.lineTo(900, H.lerp(bot, top, grow)); ctx.stroke();
        for (let y = bot; y >= H.lerp(bot, top, grow); y -= 53) { ctx.beginPath(); ctx.moveTo(900, y); ctx.lineTo((Math.round((bot - y) / 53) % 5) ? 925 : 945, y); ctx.stroke(); }
        ctx.restore();
        helix(ctx, pts, 34, t, { per: 150, wd: 14 });
        if (t > ta) { numPop(ctx, '2 m', 780, 480, 130, t, ta, { line: C.pinkD, fill: C.butter }); impactLines(ctx, 760, 560, 60, t, ta); }
        ctx.restore();
      }
      // magnifier: hair vs nucleus
      const mp = pop(t, cr, 0.9).s;
      if (mp > 0) {
        ctx.save(); ctx.translate(540, 1060); ctx.scale(mp, mp);
        const lens = ellP(0, 0, 400, 400);
        ctx.save(); ctx.clip(lens); ctx.fillStyle = '#fff7ee'; ctx.fillRect(-420, -420, 840, 840);
        // hair strand: thick band with cuticle scales (appears on "thinner")
        const hk = seg(t, cr + 0.3, w(3, 'thinner'));
        if (hk > 0) {
          ctx.save(); ctx.rotate(-0.5); ctx.translate(-120 + (1 - hk) * -500, 0);
          const band = rrP(-700, -130, 1400, 260, 120); cel(ctx, band, '#9a6a52', '#7a5040', -8, -8, 6);
          ctx.save(); ctx.clip(band); ctx.strokeStyle = 'rgba(70,40,30,0.45)'; ctx.lineWidth = 6; for (let x = -700; x < 700; x += 70) { ctx.beginPath(); ctx.moveTo(x, -130); ctx.quadraticCurveTo(x + 40, 0, x, 130); ctx.stroke(); } ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(-700, -100, 1400, 30); ctx.restore();
          ctx.restore();
        }
        // tiny nucleus (to scale-ish: ~10x thinner than the hair)
        nucleus(ctx, 210, 190, 26, t, { eyes: 'happy', mouth: 'w' });
        ctx.restore();
        ctx.lineWidth = 40; ctx.strokeStyle = C.plum; ctx.stroke(lens); ctx.lineWidth = 28; ctx.strokeStyle = '#7fd3c2'; ctx.stroke(lens); shine(ctx, -200, -230, 60, 26, -0.6);
        const hdl = rrP(250, 300, 70, 260, 30); ctx.save(); ctx.rotate(-Math.PI / 4); cel(ctx, rrP(-38, 415, 76, 240, 34), '#ffb3a7', '#f28c80', -4, -4, 6); ctx.restore();
        ctx.restore();
        if (t > nu) { dotted(ctx, bez([420, 1540], [540, 1520], [690, 1420], [735, 1300]), seg(t, nu, nu + 0.4), C.lavD); label(ctx, 'NUCLEUS', 300, 1580, 58, t, nu, C.lav); }
        if (t > hr) label(ctx, 'HAIR', 330, 640, 64, t, hr, C.peach);
        big(ctx, 'TINY!', 760, 600, 110, t, cr + 0.1, { line: C.pinkD });
      }
    } },
    // 2: histone spools, 1.65 turns, millions of bobbins
    { s: sceneT[2], draw(ctx, t) {
      sewBg(ctx, t);
      const fi = w(4, 'first') - 0.15, wr = w(4, 'wraps') - 0.15, hi = w(4, 'histones') - 0.15, tw = w(5, 'twice') - 0.15, th = w(6, 'thread') - 0.2, mi = w(6, 'millions') - 0.15, bo = w(6, 'bobbins') - 0.15, T = sceneT[2];
      const wrap = seg(t, wr, wr + 1.6), back = seg(t, th, th + 0.6);
      // pull back: the big spool shrinks up and the bead string fills in
      const s = H.lerp(1.85, 0.62, back), cy = H.lerp(1040, 760, back);
      if (back > 0) { ctx.save(); ctx.globalAlpha = back; const r = resample([[-60, 820], [1140, 720]], 6); ctx.restore(); }
      if (back > 0) {
        // other beads on the string either side
        const k = back;
        [[-1, 380, 860], [-2, 120, 950], [1, 720, 690], [2, 980, 640]].forEach(([d, x, y], i) => { const pp = pop(t, th + 0.15 + i * 0.08, 0.8).s; if (pp <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, pp); nucleosome(ctx, H.lerp(540, x, k), H.lerp(cy, y, k), 0.5 * pp, t, { entry: 70, exit: 70, eyes: 'happy', mouth: 'smile' }); ctx.restore(); });
      }
      const ent = 220 + (1 - back) * 300;
      nucleosome(ctx, 540, cy + bob(t, 0, 6), s * pop(t, T - 0.05, 0.6).s, t, { wrap, entry: ent, exit: wrap >= 1 ? 220 : 0, eyes: t > hi ? 'star' : (wrap > 0 && wrap < 1 ? 'squeeze' : 'normal'), mouth: t > hi ? 'smile' : 'w', wd: 30 });
      if (t > hi) label(ctx, 'HISTONES', 540, 1500 - 560 * back, 70, t, hi, C.lav, th);
      if (t > tw && t < th + 0.3) { numPop(ctx, '1.65', 540, 420, 150, t, tw, { line: C.pinkD, fill: C.butter }); label(ctx, 'TURNS', 540, 520, 62, t, tw + 0.1, C.mint); }
      if (t < wr) label(ctx, 'DNA', 200, 860, 64, t, fi, C.pink);
      if (t > mi) { big(ctx, 'MILLIONS', 540, 420, 128, t, mi, { line: C.lavD, fill: C.white }); }
      if (t > bo) { const p = pop(t, bo); ctx.save(); ctx.translate(300, 1340); ctx.scale(p.sx, p.sy); bobbin(ctx, 0, 0, 1.1, t); ctx.restore(); label(ctx, 'LIKE BOBBINS', 680, 1400, 58, t, bo + 0.1, C.butter); }
    } },
    // 3: coil into a fiber, then loops and folds
    { s: sceneT[3], draw(ctx, t) {
      fiberBg(ctx, t);
      const be = w(7, 'beads') - 0.15, co = w(7, 'coil') - 0.15, fb = w(7, 'fiber') - 0.15, lo = w(8, 'loops') - 0.15, fo = w(8, 'folds') - 0.15, ag = w(8, 'again') - 0.15, ag2 = w(8, 'again', 2) - 0.15, T = sceneT[3];
      const coil = seg(t, co - 0.1, fb + 0.4), out = seg(t, lo - 0.25, lo + 0.3);
      if (out < 1) {
        ctx.save(); ctx.translate(540, 1030); const sc = 1 - 0.75 * out; ctx.scale(sc, sc); ctx.translate(-540, -1030); ctx.globalAlpha = 1 - out * 0.6;
        beadString(ctx, t, coil, 0.24);
        ctx.restore();
      }
      if (out > 0) rosette(ctx, t, 540, 1060, 0.95, H.clamp(0.15 + 0.85 * seg(t, lo - 0.1, ag2 + 0.5)));
      if (t < co) label(ctx, 'BEADS', 540, 760, 70, t, be, C.pink);
      if (t > fb && out < 0.5) big(ctx, 'FIBER', 540, 470, 130, t, fb, { line: C.lavD, fill: C.butter });
      if (t > lo) label(ctx, 'LOOPS', 290, 420, 70, t, lo, C.mint);
      if (t > fo) label(ctx, 'FOLDS', 790, 420, 70, t, fo, C.pink);
      if (t > ag) big(ctx, 'AGAIN & AGAIN', 540, 1610, 96, t, ag, { line: C.pinkD });
      if (t > co && t < lo) speedLines(ctx, t, 540, 1030, 7, 'rgba(255,255,255,0.85)', 20, 520);
    } },
    // 4: dividing cell, X chromosomes
    { s: sceneT[4], draw(ctx, t) {
      divideBg(ctx, t);
      const di = w(9, 'divides') - 0.15, sq = w(10, 'squeezes') - 0.15, xs = w(10, 'xshaped') - 0.15, ch = w(10, 'chromosomes') - 0.15, T = sceneT[4];
      const split = seg(t, di, sq), gone = seg(t, sq, sq + 0.3);
      if (gone < 1) {
        ctx.save(); ctx.translate(540, 1050); const z = 1 + gone * 1.4; ctx.scale(z, z); ctx.globalAlpha = 1 - gone;
        const d = H.lerp(60, 230, split), R = 300 - 60 * split;
        union(ctx, [ellP(-d, 0, R, R * 1.02), ellP(d, 0, R, R * 1.02)], '#ffd2c2', 7);
        [-d, d].forEach((x, i) => { nucleus(ctx, x, 0, 90 + 30 * (1 - split), t, { eyes: split > 0.3 ? 'happy' : 'normal', mouth: 'w' }); });
        ctx.restore();
        label(ctx, 'DIVIDING', 540, 1540, 66, t, di, C.peach, sq);
      }
      if (t > sq) {
        const p = pop(t, sq + 0.1, 1.2);
        ctx.save(); ctx.translate(540, 1060); ctx.scale(p.sx, p.sy);
        chromo(ctx, -170, 0, 1.0, t, '#c9b8ff', '#a996ea', { rot: -0.08 + Math.sin(t * 2) * 0.03, eyes: t > ch ? 'happy' : 'normal' });
        chromo(ctx, 190, 30, 0.92, t, '#ffc2d4', '#f3a0b8', { rot: 0.1 - Math.sin(t * 2) * 0.03, eyes: t > ch ? 'happy' : 'normal', mouth: 'smile' });
        ctx.restore();
        impactLines(ctx, 540, 1060, 380, t, sq + 0.1, 12);
      }
      if (t > xs) big(ctx, 'X', 540, 520, 220, t, xs, { line: C.pinkD, fill: C.butter });
      if (t > ch) label(ctx, 'CHROMOSOMES', 540, 1560, 70, t, ch, C.lav);
      if (t > ch) sparkle(ctx, 860, 720, 30 + 8 * Math.sin(t * 8), C.white, t, 4);
    } },
    // 5: line it all up: Earth to the Sun and back about 60 times
    { s: sceneT[5], draw(ctx, t) {
      duskBg(ctx, t);
      const li = w(11, 'line') - 0.15, al = w(11, 'all') - 0.15, es = w(12, 'estimate') - 0.15, su = w(12, 'sun') - 0.15, bk = w(12, 'back') - 0.15, sx = w(12, 'sixty') - 0.15, T = sceneT[5];
      const E = [250, 1380], S = [790, 700];
      sun(ctx, S[0], S[1] + bob(t, 1, 6), 175, t, { eyes: t > sx ? 'star' : 'happy' });
      earth(ctx, E[0], E[1] + bob(t, 0, 6), 135, t, { eyes: t > su ? 'shock' : 'normal', mouth: t > su ? 'o' : 'w', look: [0.6, -0.6] });
      const go = seg(t, li, su + 0.2), ret = seg(t, bk - 0.05, bk + 0.6);
      const A = [E[0] + 110, E[1] - 90], B = [S[0] - 150, S[1] + 120];
      const lineA = resample(bez(A, [A[0] + 40, A[1] - 250], [B[0] - 260, B[1] + 60], B, 40), 5);
      helix(ctx, lineA, 18, t, { per: 90, wd: 9, prog: go, sp: 4 });
      if (ret > 0) { const lineB = resample(bez([B[0] + 10, B[1] + 40], [B[0] - 120, B[1] + 330], [A[0] + 260, A[1] - 40], [A[0] + 20, A[1] + 10], 40), 5); helix(ctx, lineB, 18, t, { per: 90, wd: 9, prog: ret, sp: 4 }); }
      if (t > sx) { // many more trips: faint arcs fanning out
        const k = seg(t, sx, sx + 0.8); ctx.save(); ctx.globalAlpha = 0.5 * k; ctx.strokeStyle = '#ff9fbd'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        for (let i = 0; i < 14; i++) { const o = (i - 7) * 26; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.bezierCurveTo(A[0] + 40 + o, A[1] - 250 - o, B[0] - 260 - o, B[1] + 60 + o, B[0], B[1]); ctx.stroke(); }
        ctx.restore();
        numPop(ctx, '×60', 640, 1260, 200, t, sx, { line: C.pinkD, fill: C.butter, rot: -0.08 }); impactLines(ctx, 640, 1200, 160, t, sx, 12);
      }
      label(ctx, 'ALL YOUR CELLS', 540, 300, 64, t, al, C.mint, es);
      if (t > es) label(ctx, 'LOW ESTIMATE', 540, 300, 64, t, es, C.butter);
      if (t > su && t < sx) label(ctx, 'TO THE SUN', 760, 440, 58, t, su, C.peach);
      if (t > bk && t < sx) label(ctx, '& BACK', 300, 1580, 58, t, bk, C.pink);
      if (t > sx) label(ctx, 'SUN TRIPS', 640, 1400, 62, t, sx + 0.1, C.pink);
    } },
    // 6: loop to the hook
    { s: sceneT[6], draw(ctx, t) {
      const wh = w(13, 'which') - 0.15, wi = w(13, 'wilder') - 0.15, tw = w(14, 'two') - 0.15, sx = w(14, 'sixty') - 0.15, sn = w(14, 'sun') - 0.15;
      hookScene(ctx, t, { eyes: t > sn ? 'star' : 'normal', mouth: 'smile', look: [0, -0.4] });
      big(ctx, 'WHICH IS', 540, 320, 132, t, wh, { line: '#ff8fb1' });
      big(ctx, 'WILDER?', 540, 480, 150, t, wi, { line: '#3fb3a0', fill: C.butter });
      label(ctx, '2 m IN 1 CELL', 290, 1560, 54, t, tw, C.lav);
      label(ctx, '60 SUN TRIPS', 790, 1560, 54, t, sx, C.butter);
      if (t > sx) { const p = pop(t, sx); ctx.save(); ctx.translate(880, 1400); ctx.scale(p.s * 0.5, p.s * 0.5); sun(ctx, 0, 0, 90, t); ctx.restore(); }
      if (t > sn) confetti(ctx, t, sn, 540, 900, 36, 91);
    } },
  ];
  const CUTW = 0.45;
  function explainer(ctx, W_, H_, t0) {
    const t = q15(t0);
    let i = 0; for (let j = 1; j < scenes.length; j++) if (t >= scenes[j].s - CUTW / 2) i = j;
    const T = scenes[i].s;
    if (i > 0 && t < T + CUTW / 2) {
      const u = H.clamp((t - (T - CUTW / 2)) / CUTW);
      scenes[i - 1].draw(ctx, t);
      wipe(ctx, W, HH, u, i % 2 ? 'star' : 'heart', 540, 1000, () => scenes[i].draw(ctx, t));
    } else scenes[i].draw(ctx, t);
  }
  function thumbnail(ctx) { scenes[0].draw(ctx, 0.6); }
  function scoreSound(k) {
    const pop_ = (at, f = 700, g = 0.6, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const big_ = (at, f = 'E6') => { k.play('ding', at, { f, gain: 0.35 }); pop_(at, 900, 0.8, 0, false); };
    scenes.slice(1).forEach((sc) => { k.play('whoosh', sc.s - 0.22, { dur: 0.45, gain: 0.3 }); k.play('sparkle', sc.s, { n: 4, gain: 0.3 }); });
    // hook
    k.play('sparkle', 0.05, { n: 5, gain: 0.35 }); pop_(0.08, 650, 0.6, 0, false);
    big_(w(0, 'two') - 0.15, 'G5'); k.play('stamp', w(0, 'two') - 0.1, { gain: 0.35 });
    k.play('error', w(1, 'burst') - 0.15, { f: 'C4', gain: 0.25 }); k.play('jump', w(1, 'burst') - 0.1, { gain: 0.25 });
    // height
    k.play('riser', sceneT[1], { dur: 1.6, gain: 0.2 }); big_(w(2, 'taller') - 0.15, 'C6');
    k.play('whoosh', w(3, 'crammed') - 0.2, { dur: 0.35, gain: 0.3 }); pop_(w(3, 'crammed') - 0.1, 600, 0.6, 0, false);
    pop_(w(3, 'nucleus') - 0.15, 900, 0.6, -0.4, false); k.play('swish', w(3, 'thinner') - 0.15, { gain: 0.3 }); pop_(w(3, 'hair') - 0.15, 500, 0.6, 0.3, false);
    // spool
    pop_(w(4, 'first') - 0.15, 700, 0.5, -0.5);
    for (let i = 0; i < 10; i++) k.play('swish', w(4, 'wraps') - 0.15 + i * 0.16, { gain: 0.16, minor: true });
    big_(w(4, 'histones') - 0.15, 'E6');
    k.play('stamp', w(5, 'twice') - 0.15, { gain: 0.35 }); k.play('ding', w(5, 'twice') - 0.1, { f: 'G5', gain: 0.3 });
    k.play('whoosh', w(6, 'thread') - 0.2, { dur: 0.5, gain: 0.3 });
    [0, 0.08, 0.16, 0.24].forEach((d, i) => pop_(w(6, 'thread') + d, 600 + i * 120, 0.5, (i - 1.5) * 0.4));
    big_(w(6, 'millions') - 0.15, 'G5'); k.play('tock', w(6, 'bobbins') - 0.15, { f: 500, gain: 0.4 });
    // fiber
    pop_(w(7, 'beads') - 0.15, 800, 0.5);
    k.play('riser', w(7, 'coil') - 0.2, { dur: 1.0, gain: 0.25 }); for (let i = 0; i < 12; i++) k.play('blip', w(7, 'coil') + i * 0.09, { f: 'E6', type: 'sine', gain: 0.22, minor: true });
    big_(w(7, 'fiber') - 0.15, 'C6');
    pop_(w(8, 'loops') - 0.15, 700, 0.6, -0.4, false); pop_(w(8, 'folds') - 0.15, 900, 0.6, 0.4, false);
    k.play('success', w(8, 'again') - 0.1, { f: 'E6', gain: 0.35 });
    // chromosomes
    pop_(w(9, 'divides') - 0.15, 500, 0.6, 0, false); k.noise(w(9, 'divides'), { dur: 0.5, color: 'pink', filter: 'lowpass', f: [[0, 600], [0.5, 1800]], q: 0.6, gain: 0.14, a: 0.05 });
    k.play('whoosh', w(10, 'squeezes') - 0.2, { dur: 0.35, gain: 0.35 }); k.play('stamp', w(10, 'squeezes') - 0.05, { gain: 0.35 });
    big_(w(10, 'xshaped') - 0.15, 'G5'); k.play('sparkle', w(10, 'chromosomes') - 0.1, { n: 6, gain: 0.4 });
    // sun
    k.play('riser', w(11, 'line') - 0.15, { dur: 2.6, gain: 0.2 }); pop_(w(11, 'all') - 0.15, 700, 0.5, 0, false);
    pop_(w(12, 'estimate') - 0.15, 600, 0.5, 0, false); k.play('ding', w(12, 'sun') - 0.1, { f: 'C6', gain: 0.3 });
    k.play('whoosh', w(12, 'back') - 0.1, { dur: 0.5, gain: 0.3 });
    big_(w(12, 'sixty') - 0.15, 'E6'); k.play('success', w(12, 'sixty') - 0.05, { f: 'C6', gain: 0.45 });
    // end
    big_(w(13, 'which') - 0.15, 'E6'); pop_(w(14, 'two') - 0.15, 700, 0.6, -0.4, false); pop_(w(14, 'sixty') - 0.15, 900, 0.6, 0.4, false);
    k.play('success', w(14, 'sun') - 0.1, { f: 'C6', gain: 0.5 }); k.play('sparkle', w(14, 'sun'), { n: 8, gain: 0.6 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
