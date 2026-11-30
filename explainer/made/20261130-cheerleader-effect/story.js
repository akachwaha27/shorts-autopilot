// ===== Kawaii Anime, vertical: "Why does your face lose points when you're alone?" (the cheerleader effect) =====
(function () {
  // ---------- Kawaii anime: warm-brown outlines, one cel-shadow tone, glossy anime eyes; coral photo booth with teal curtains, lilac lecture room, mint polaroid table, sky brain, pink vanity mirror, stadium cheer trio, butter percentile ruler ----------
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

  // ---------- palette: warm skin, tear blue, dusk lavender bedroom, butter kitchen, lilac lab, green park, sunset ----------
  const SK = { b: '#ffe1cf', s: '#f4b99a', d: '#dd9077' };
  const TEAR = { b: '#bfe7ff', s: '#7cc4f0', d: '#3f93d6' };
  const HAIR = { navy: ['#4d5f9e', '#3a4980'], pink: ['#f7a6bf', '#e07f9d'] };

  // ---------- anime tear streams (waterfall tears from the lower lid) ----------
  function tearStream(ctx, x, y, len, t, side, wide = 26) {
    if (len <= 2) return;
    const p = new Path2D(), n = 14;
    const left = [], right = [];
    for (let i = 0; i <= n; i++) { const u = i / n, yy = y + u * len, wob = Math.sin(u * 9 - t * 10 + side) * 5 * u, ww = wide * (0.55 + 0.45 * Math.sin(u * Math.PI * 0.9 + 0.3)); left.push([x + side * u * 18 + wob - ww / 2, yy]); right.push([x + side * u * 18 + wob + ww / 2, yy]); }
    p.moveTo(left[0][0], left[0][1]); left.forEach((q) => p.lineTo(q[0], q[1]));
    const end = left[n]; p.arc((end[0] + right[n][0]) / 2, end[1], (right[n][0] - end[0]) / 2, Math.PI, 0, true);
    for (let i = n; i >= 0; i--) p.lineTo(right[i][0], right[i][1]); p.closePath();
    cel(ctx, p, TEAR.b, TEAR.s, -4, -4, 3.5);
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(left[2][0] + 7, left[2][1]); ctx.lineTo(left[Math.floor(n * 0.7)][0] + 7, left[Math.floor(n * 0.7)][1]); ctx.stroke(); ctx.restore();
  }
  function tearDrop(ctx, x, y, s) {
    const p = new Path2D(); p.moveTo(0, -30); p.bezierCurveTo(8, -12, 20, 2, 20, 14); p.arc(0, 14, 20, 0, Math.PI); p.bezierCurveTo(-20, 2, -8, -12, 0, -30); p.closePath();
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cel(ctx, p, TEAR.b, TEAR.s, -4, -4, 4); shine(ctx, -6, 12, 4, 7, 0.3); ctx.restore();
  }

  // ---------- anime girl (head + shoulders). o: t, eyes, mouth, look, tears (0..1 stream length), drop (single tear 0..1), hair, short, shirt, sweat ----------
  function girl(ctx, x, y, s, o = {}) {
    const t = o.t || 0, hc = o.hair || HAIR.navy;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    // back hair
    if (!o.short) cel(ctx, rrP(-200, -170, 400, 470, 170), hc[0], hc[1], -10, -10, 5);
    else cel(ctx, ellP(0, -30, 200, 205), hc[0], hc[1], -10, -10, 5);
    // shoulders / shirt
    const shirt = o.shirt || ['#ffd1dc', '#f2a9bb'];
    cel(ctx, rrP(-190, 200, 380, 320, 130), shirt[0], shirt[1], -10, -10, 5);
    cel(ctx, rrP(-44, 150, 88, 90, 30), SK.b, SK.s, -4, -4, 4.5); // neck
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-70, 215); ctx.quadraticCurveTo(0, 270, 70, 215); ctx.stroke(); ctx.restore();
    // face
    const face = roundPoly([[-158, -70], [158, -70], [150, 60], [70, 170], [0, 190], [-70, 170], [-150, 60]], 60);
    cel(ctx, face, SK.b, SK.s, -10, -10, 5);
    // bangs
    const bang = new Path2D(); bang.moveTo(-182, 30); bang.bezierCurveTo(-190, -235, 190, -235, 182, 30);
    [[140, -40], [104, -6], [70, -72], [30, -14], [-10, -80], [-50, -18], [-90, -68], [-126, -12], [-152, -44], [-182, 30]].forEach(([px, py]) => bang.lineTo(px, py)); bang.closePath();
    cel(ctx, bang, hc[0], hc[1], -8, -8, 5);
    ctx.save(); ctx.clip(bang); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fill(ellP(-60, -150, 70, 16, -0.3)); ctx.fill(ellP(50, -160, 40, 12, 0.25)); ctx.restore();
    if (!o.short) { cel(ctx, rrP(-196, -40, 52, 250, 26), hc[0], hc[1], -4, -4, 5); cel(ctx, rrP(144, -40, 52, 250, 26), hc[0], hc[1], -4, -4, 5); }
    else { cel(ctx, roundPoly([[-190, -30], [-140, -30], [-150, 110]], 20), hc[0], hc[1], -4, -4, 5); cel(ctx, roundPoly([[190, -30], [140, -30], [150, 110]], 20), hc[0], hc[1], -4, -4, 5); }
    // hair clip
    if (o.clip !== false) { const cp = starP(118, -80, 26, -Math.PI / 2 + 0.2); cel(ctx, cp, C.butter, C.butterS, -2, -2, 4); }
    // eyes
    const look = o.look || [0, 0], ek = o.eyes || 'normal';
    eye(ctx, -64, 24, 44, 56, o.iris || '#5b8fd6', ek, -1, look);
    eye(ctx, 64, 24, 44, 56, o.iris || '#5b8fd6', ek, 1, look);
    // brows
    ctx.save(); ctx.strokeStyle = hc[1]; ctx.lineWidth = 8; ctx.lineCap = 'round'; const bt = o.worry ? 12 : 0;
    ctx.beginPath(); ctx.moveTo(-100, -48 + bt); ctx.lineTo(-40, -52 - bt); ctx.moveTo(100, -48 + bt); ctx.lineTo(40, -52 - bt); ctx.stroke(); ctx.restore();
    blush(ctx, -104, 92, 26, 13); blush(ctx, 104, 92, 26, 13);
    mouth(ctx, 0, 122, 15, o.mouth || 'w');
    // tears
    const tl = (o.tears || 0) * 330;
    if (tl > 0) { tearStream(ctx, -70, 74, tl, t, -1); tearStream(ctx, 70, 74, tl, t, 1); }
    if (o.drop > 0) { const u = (t * 0.7) % 1; tearDrop(ctx, -88 - u * 6, 92 + u * 120 * o.drop, 1.2); }
    if (o.sweat) sweat(ctx, 175, -90, 1.3);
    ctx.restore();
  }

  // ---------- format ----------
  const W = 1080, HH = 1920;
  const P_ = [{"s": 0.25, "e": 2.38, "text": "Why does your face lose points when you're alone?", "words": [["why", 0.25], ["does", 0.41], ["your", 0.63], ["face", 0.85], ["lose", 1.07], ["points", 1.29], ["when", 1.62], ["youre", 1.84], ["alone", 2.11]]}, {"s": 2.84, "e": 4.51, "text": "Scientists actually measured it.", "words": [["scientists", 2.84], ["actually", 3.44], ["measured", 3.92], ["it", 4.39]]}, {"s": 4.91, "e": 10.06, "text": "In 2013, researchers in San Diego showed students a hundred faces,", "words": [["in", 4.91], ["2013", 5.1], ["researchers", 5.48], ["in", 6.53], ["san", 6.72], ["diego", 7.01], ["showed", 7.48], ["students", 8.05], ["a", 8.82], ["hundred", 8.91], ["faces", 9.58]]}, {"s": 10.51, "e": 13.2, "text": "once in a group photo, once cropped alone.", "words": [["once", 10.51], ["in", 10.83], ["a", 11.0], ["group", 11.08], ["photo", 11.49], ["once", 11.89], ["cropped", 12.22], ["alone", 12.79]]}, {"s": 13.56, "e": 16.54, "text": "On average, the same face scored higher in the group.", "words": [["on", 13.56], ["average", 13.71], ["the", 14.2], ["same", 14.41], ["face", 14.7], ["scored", 14.98], ["higher", 15.4], ["in", 15.83], ["the", 15.97], ["group", 16.18]]}, {"s": 16.99, "e": 19.33, "text": "Why? Your brain gets lazy with crowds.", "words": [["why", 16.99], ["your", 17.22], ["brain", 17.53], ["gets", 17.92], ["lazy", 18.24], ["with", 18.55], ["crowds", 18.86]]}, {"s": 19.69, "e": 21.15, "text": "It doesn't study every face.", "words": [["it", 19.69], ["doesnt", 19.83], ["study", 20.22], ["every", 20.55], ["face", 20.89]]}, {"s": 21.51, "e": 23.66, "text": "It blends them into one average face,", "words": [["it", 21.51], ["blends", 21.65], ["them", 22.08], ["into", 22.37], ["one", 22.66], ["average", 22.87], ["face", 23.37]]}, {"s": 24.05, "e": 25.83, "text": "and judges everyone a little like it.", "words": [["and", 24.05], ["judges", 24.23], ["everyone", 24.58], ["a", 25.06], ["little", 25.12], ["like", 25.47], ["it", 25.71]]}, {"s": 26.19, "e": 27.6, "text": "Average faces look good,", "words": [["average", 26.19], ["faces", 26.69], ["look", 27.04], ["good", 27.32]]}, {"s": 27.99, "e": 31.12, "text": "because blending smooths out each person's odd little quirks.", "words": [["because", 27.99], ["blending", 28.42], ["smooths", 28.91], ["out", 29.34], ["each", 29.53], ["persons", 29.77], ["odd", 30.2], ["little", 30.39], ["quirks", 30.75]]}, {"s": 31.55, "e": 34.03, "text": "A sitcom named it: the cheerleader effect.", "words": [["a", 31.55], ["sitcom", 31.62], ["named", 32.06], ["it", 32.42], ["the", 32.57], ["cheerleader", 32.79], ["effect", 33.59]]}, {"s": 34.39, "e": 37.43, "text": "But the boost is tiny, about two percentile points.", "words": [["but", 34.39], ["the", 34.61], ["boost", 34.83], ["is", 35.2], ["tiny", 35.35], ["about", 35.65], ["two", 36.02], ["percentile", 36.24], ["points", 36.99]]}, {"s": 37.87, "e": 40.63, "text": "So, who in your group photo is making you look good?", "words": [["so", 37.87], ["who", 38.0], ["in", 38.21], ["your", 38.35], ["group", 38.63], ["photo", 38.97], ["is", 39.32], ["making", 39.45], ["you", 39.87], ["look", 40.08], ["good", 40.35]]}];
  const w = (i, word, n = 1) => { let k = 0; const f = P_[i].words.find((x) => x[0] === word && ++k === n); if (!f) throw new Error('no word ' + word); return f[1]; };
  const sceneT = [0, 2.6, 10.3, 16.8, 25.95, 31.35, 34.2, 37.65];
  const BEATS = [
    { id: 'hook', s: 0, e: sceneT[1], on: 'FULL FRAME at 0 s: three finished anime friends posing in a coral photo booth, CUTER IN A GROUP? hook text, flash sparkles; on "alone" the two friends whoosh out and the middle girl sweats while her heart meter drops' },
    { id: 'study', s: sceneT[1], e: sceneT[2], on: 'lilac lecture room: researcher with glasses + clipboard, 2013 on "2013", SAN DIEGO tag with palm on "San", projector grid of 100 mini faces fills on "hundred", 100 FACES on "faces"' },
    { id: 'test', s: sceneT[2], e: sceneT[3], on: 'mint table: GROUP polaroid on "group", ALONE polaroid of the same face on "cropped/alone", SAME FACE on "same", heart meters fill and the group one ends higher on "scored higher"' },
    { id: 'brain', s: sceneT[3], e: sceneT[4], on: 'sky: WHY? then a sleepy chibi brain on "lazy" (Zzz), magnifier skips a row of faces on "every face", the three faces slide together and merge into one AVERAGE FACE on "blends/average", dotted arrows back to each face on "judges everyone"' },
    { id: 'quirks', s: sceneT[4], e: sceneT[5], on: 'pink vanity: average face in an oval mirror, LOOKS GOOD on "good", shine sweep on "smooths", three faces with circled quirks (mole, odd brow, cowlick) pop on "each/odd/little", QUIRKS on "quirks", then the marks fade' },
    { id: 'name', s: sceneT[5], e: sceneT[6], on: 'stadium: retro TV labelled SITCOM on "sitcom", shrinks away as a cheer trio with pom-poms pops on "cheerleader", CHEERLEADER / EFFECT headline, confetti' },
    { id: 'tiny', s: sceneT[6], e: sceneT[7], on: 'butter room: BOOST arrow on "boost", TINY! on "tiny", percentile ruler with a magnifier inset, marker slides 49th to 51st on "two percentile points"' },
    { id: 'end', s: sceneT[7], e: P_[13].e + 1, on: 'the hook photo booth again (loop): friends pose, flash, WHO\'S IN YOUR PHOTO? on "who/photo", COMMENT! on "good", confetti' },
  ];
  const DURATION = P_[P_.length - 1].e + 1.0;
  const big = (ctx, s, x, y, size, t, t0, o = {}) => kWord(ctx, s, x, y, size, t, t0, 0.035, { outer: C.plum, ow: 0.1, lw: 0.17, track: size * 0.05, ...o });
  const label = (ctx, s, x, y, size, t, t0, fill = C.butter, out) => { let p = pop(t, t0); if (p.s <= 0) return; if (out != null) { const k = popOut(t, out); if (k <= 0) return; p = { s: p.s * k, sx: p.sx * k, sy: p.sy * k }; } ctx.save(); ctx.translate(x, y); ctx.scale(p.sx, p.sy); tag(ctx, 0, 0, s, fill, 1, size); ctx.restore(); };
  const numPop = (ctx, str, x, y, size, t, t0, o = {}) => { const n = pop(t, t0, 1.3); if (n.s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(n.sx, n.sy); kText(ctx, str, 0, 0, size, { fill: o.fill || C.white, line: o.line || C.skyD, outer: C.plum, ow: 0.08, lw: 0.16 }); ctx.restore(); };
  const seg = (t, a, b) => H.ease.inOut(H.clamp((t - a) / (b - a)));
  function fitText(ctx, str, x, y, size, maxW, o) {
    ctx.save(); ctx.font = `700 ${size}px ${FONT}`; const mw = ctx.measureText(str).width * 1.12; ctx.restore();
    const k = Math.min(1, maxW / mw); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); kText(ctx, str, 0, 0, size, o); ctx.restore();
  }

  // ---------- cast: three friends with their own designs + the blended "average" face ----------
  const TEAL = '#2fb3a0', CORAL = '#ff7a6b';
  const A = { hair: ['#ff9e8f', '#e7756a'], iris: '#3f93d6', shirt: ['#a6eadf', '#6fcdbd'] };            // "you": coral hair, teal top
  const B = { hair: ['#3d4a6b', '#2c3652'], iris: '#7f5fd0', shirt: ['#fff1a8', '#f3cf6b'], short: true, clip: false }; // navy short hair
  const Cc = { hair: ['#b9a6f2', '#927ad9'], iris: '#2f9e74', shirt: ['#cbe9fb', '#93c9ee'] };          // lavender long hair
  const AVG = { hair: [H.rgba(H.mix(H.mix(A.hair[0], B.hair[0], 0.33), Cc.hair[0], 0.33)), H.rgba(H.mix(H.mix(A.hair[1], B.hair[1], 0.33), Cc.hair[1], 0.33))], iris: '#4f8fbf', shirt: ['#ffd1dc', '#f2a9bb'] };
  // person = girl() + extras drawn in the same local frame (glasses, quirks, pom-poms, lab coat)
  function person(ctx, x, y, s, base, o = {}) {
    girl(ctx, x, y, s, { hair: base.hair, iris: base.iris, shirt: o.shirt || base.shirt, short: base.short, clip: base.clip, ...o });
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (o.glasses) { ctx.strokeStyle = C.plum; ctx.lineWidth = 9; ctx.stroke(rrP(-122, -30, 112, 100, 30)); ctx.stroke(rrP(10, -30, 112, 100, 30)); ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fill(rrP(-122, -30, 112, 100, 30)); ctx.fill(rrP(10, -30, 112, 100, 30)); }
    if (o.coat) { const l = roundPoly([[-190, 520], [-190, 250], [-60, 215], [-10, 520]], 30), r = roundPoly([[190, 520], [190, 250], [60, 215], [10, 520]], 30); cel(ctx, l, C.white, '#dfe7ef', -6, -6, 5); cel(ctx, r, C.white, '#dfe7ef', -6, -6, 5); }
    const q = o.quirk || {};
    if (q.mole > 0) { ctx.globalAlpha = q.mole; ctx.fillStyle = '#6b4229'; ctx.fill(ellP(88, 132, 9, 9)); ctx.globalAlpha = 1; }
    if (q.brow > 0) { ctx.globalAlpha = q.brow; ctx.strokeStyle = base.hair[1]; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(44, -70); ctx.quadraticCurveTo(80, -112, 112, -86); ctx.stroke(); ctx.globalAlpha = 1; }
    if (q.lick > 0) { ctx.globalAlpha = q.lick; const p = new Path2D(); p.moveTo(-10, -205); p.bezierCurveTo(-30, -300, 70, -320, 60, -260); p.bezierCurveTo(40, -290, 10, -270, 18, -205); p.closePath(); cel(ctx, p, base.hair[0], base.hair[1], -3, -3, 5); ctx.globalAlpha = 1; }
    if (o.poms > 0) { const k = o.poms, sw = Math.sin((o.t || 0) * 9) * 18; [[-230, 330 + sw], [230, 330 - sw]].forEach(([px, py], i) => { ctx.save(); ctx.translate(px, py); ctx.scale(k, k); union(ctx, [cloudP(0, 0, 0.95)], i ? C.pinkD : C.butterD, 5); ctx.fillStyle = 'rgba(255,255,255,0.6)'; for (let j = 0; j < 6; j++) ctx.fill(ellP(Math.cos(j) * 40, Math.sin(j * 1.7) * 30, 7, 7)); ctx.restore(); }); }
    ctx.restore();
  }
  function ring(ctx, x, y, r, k, col = C.red) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = C.white; ctx.lineWidth = 14; ctx.stroke(ellP(0, 0, r, r * 0.86)); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.setLineDash([16, 10]); ctx.stroke(ellP(0, 0, r, r * 0.86)); ctx.restore(); }

  // ---------- props ----------
  function polaroid(ctx, x, y, s, rot, drawPhoto, cap) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.save(); ctx.fillStyle = 'rgba(74,51,40,0.18)'; ctx.fill(rrP(-200, -228, 420, 520, 16)); ctx.restore();
    cel(ctx, rrP(-210, -250, 420, 520, 16), C.white, C.creamS, -5, -5, 5);
    const ph = rrP(-180, -220, 360, 380, 8);
    ctx.save(); ctx.clip(ph); drawPhoto(ctx); ctx.restore(); ol(ctx, ph, 4);
    if (cap) { ctx.fillStyle = C.plum; ctx.font = `700 46px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(cap, 0, 215); }
    ctx.restore();
  }
  function meter(ctx, x, y, h, val, col) {
    const tube = rrP(x - 44, y - h, 88, h, 44);
    cel(ctx, tube, C.white, C.creamS, -4, -4, 5);
    const fh = Math.max(0, (h - 16) * val);
    ctx.save(); ctx.clip(tube); cel(ctx, rrP(x - 36, y - 8 - fh, 72, fh + 60, 36), col, H.rgba(H.mix(col, C.plum, 0.22)), -5, -5, 0); ctx.restore();
    ol(ctx, tube, 5);
    if (val > 0.02) heart(ctx, x, y - 8 - fh, 34, col);
  }
  function hmeter(ctx, cx, cy, wd, val, col) {
    const tube = rrP(cx - wd / 2, cy - 40, wd, 80, 40);
    cel(ctx, tube, C.white, C.creamS, -4, -4, 5);
    const fw = (wd - 16) * val;
    ctx.save(); ctx.clip(tube); cel(ctx, rrP(cx - wd / 2 - 60, cy - 32, fw + 68, 64, 32), col, H.rgba(H.mix(col, C.plum, 0.22)), -5, -5, 0); ctx.restore();
    ol(ctx, tube, 5);
    heart(ctx, cx - wd / 2 + 8 + fw, cy, 40, col);
  }
  function brain(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const lobes = [[-130, -40, 120], [-40, -110, 120], [80, -100, 125], [150, -10, 110], [80, 70, 115], [-60, 70, 120], [-160, 50, 95]].map(([a, b, r]) => ellP(a, b, r, r * 0.9));
    union(ctx, lobes, '#ffc0d3', 6);
    ctx.save(); ctx.strokeStyle = '#e88aa8'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    [[[-190, -60], [-120, -100], [-60, -40]], [[20, -180], [10, -110], [80, -70]], [[150, -110], [130, -40], [200, -20]], [[-120, 100], [-60, 40], [0, 110]], [[60, 120], [110, 60], [170, 80]]].forEach(([a, b, c]) => { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(b[0], b[1], c[0], c[1]); ctx.stroke(); });
    ctx.restore();
    shine(ctx, -120, -110, 40, 22, -0.5, 0.8);
    eye(ctx, -60, 10, 34, 42, '#c0507a', o.eyes || 'normal', -1, o.look || [0, 0]);
    eye(ctx, 60, 10, 34, 42, '#c0507a', o.eyes || 'normal', 1, o.look || [0, 0]);
    blush(ctx, -110, 64, 24, 12); blush(ctx, 110, 64, 24, 12);
    mouth(ctx, 0, 84, 14, o.mouth || 'w');
    ctx.restore();
  }
  function magnifier(ctx, x, y, s, rot = 0.6) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    cel(ctx, rrP(-22, 92, 44, 150, 22), '#c98a5c', '#a46a43', -4, -4, 5);
    const lens = ellP(0, 0, 100, 100); ctx.save(); ctx.fillStyle = 'rgba(203,233,251,0.45)'; ctx.fill(lens); ctx.restore();
    ctx.lineWidth = 30; ctx.strokeStyle = C.plum; ctx.stroke(lens); ctx.lineWidth = 20; ctx.strokeStyle = C.butterD; ctx.stroke(lens);
    shine(ctx, -40, -40, 26, 14, -0.7, 0.9);
    ctx.restore();
  }
  function tv(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = C.plum; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-20, -230); ctx.lineTo(-110, -360); ctx.moveTo(20, -230); ctx.lineTo(110, -360); ctx.stroke();
    cel(ctx, ellP(-110, -360, 18, 18), C.pinkD, C.pinkS, -2, -2, 4); cel(ctx, ellP(110, -360, 18, 18), C.butterD, C.butterS, -2, -2, 4);
    cel(ctx, rrP(-300, -240, 600, 440, 60), '#f6a77a', '#d9845a', -8, -8, 6);
    const scr = rrP(-250, -195, 400, 340, 50); cel(ctx, scr, '#bfe9ff', '#93c9ee', -6, -6, 5);
    ctx.save(); ctx.clip(scr); heart(ctx, -50, -20 + Math.sin(t * 4) * 8, 70, C.pinkD); ctx.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 6; i++) ctx.fillRect(-250, -190 + i * 60 + ((t * 40) % 60), 400, 10); ctx.restore();
    cel(ctx, ellP(225, -110, 30, 30), C.butter, C.butterS, -3, -3, 4); cel(ctx, ellP(225, -10, 30, 30), C.mint, C.mintS, -3, -3, 4);
    cel(ctx, rrP(-230, 200, 60, 70, 16), '#d9845a', '#b8673f', -3, -3, 5); cel(ctx, rrP(170, 200, 60, 70, 16), '#d9845a', '#b8673f', -3, -3, 5);
    ctx.restore();
  }
  function palm(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const trunk = new Path2D(); trunk.moveTo(-14, 0); trunk.quadraticCurveTo(-30, -120, 6, -230); trunk.lineTo(26, -226); trunk.quadraticCurveTo(-6, -120, 14, 0); trunk.closePath();
    cel(ctx, trunk, '#d9a36f', '#b8824f', -3, -3, 4.5);
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.62; ctx.save(); ctx.translate(16, -230); ctx.rotate(a); cel(ctx, ellP(70, 0, 76, 22), C.mintD, '#2f8f60', -3, -3, 4.5); ctx.restore(); }
    ctx.restore();
  }
  function arrowUp(ctx, x, y, len, s, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    union(ctx, [rrP(-20, -len / 2 + 50, 40, len - 50, 20), roundPoly([[0, -len / 2], [60, -len / 2 + 70], [-60, -len / 2 + 70]], 10)], col, 5); ctx.restore();
  }

  // ---------- backgrounds (a new setting per scene) ----------
  function dotsBg(ctx, t, top, bot, dot, seed, kind = 'dots') {
    const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    const sx = 80, sy = 60, ox = (t * 9) % (sx * 2);
    ctx.fillStyle = dot;
    for (let j = 0; j < HH / sy + 1; j++) for (let i = -2; i < W / sx + 2; i++) { const x = i * sx + (j & 1 ? sx / 2 : 0) + ox, y = j * sy; if (kind === 'hearts' && j % 2) ctx.fill(heartP(x, y, 9)); else if (kind === 'stars' && j % 3 === 1) ctx.fill(starP(x, y, 10, (i + j) * 0.4)); else ctx.fill(ellP(x, y, 6, 6)); }
    twinkles(ctx, W, HH, t, seed, 8, (x, y) => x > 160 && x < 920 && y > 560 && y < 1500);
  }
  function bunting(ctx, y, t, cols) {
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-20, y); ctx.quadraticCurveTo(540, y + 90, 1100, y); ctx.stroke(); ctx.restore();
    for (let i = 0; i < 10; i++) { const u = (i + 0.5) / 10, x = -20 + u * 1120, yy = y + 4 * 90 * u * (1 - u) * 0.5 * 2 * 0.5 + 2 * 90 * u * (1 - u) - 90 * u * (1 - u), sw = Math.sin(t * 3 + i) * 0.08;
      const yb = y + 180 * u * (1 - u); ctx.save(); ctx.translate(x, yb); ctx.rotate(sw); cel(ctx, roundPoly([[-34, 0], [34, 0], [0, 64]], 8), cols[i % cols.length], H.rgba(H.mix(cols[i % cols.length], C.plum, 0.2)), -3, -3, 4); ctx.restore(); }
  }
  function boothBg(ctx, t) {
    dotsBg(ctx, t, '#ffd9cc', '#ffeede', 'rgba(255,255,255,0.7)', 3, 'stars');
    // teal curtains on both sides, scalloped
    [[0, 1], [W, -1]].forEach(([x0, d]) => { ctx.save(); ctx.translate(x0, 0); ctx.scale(d, 1); const p = new Path2D(); p.moveTo(-10, 0); p.lineTo(150, 0); p.bezierCurveTo(120, 500, 190, 1000, 110, 1700); p.lineTo(-10, 1700); p.closePath(); cel(ctx, p, '#7fd6c8', '#4fb5a5', -8, 0, 5); ctx.strokeStyle = 'rgba(47,140,128,0.6)'; ctx.lineWidth = 6; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(30 + i * 36, 40); ctx.quadraticCurveTo(50 + i * 36 + Math.sin(t * 1.5 + i) * 6, 800, 20 + i * 30, 1650); ctx.stroke(); } ctx.restore(); });
    bunting(ctx, 175, t, [C.pinkD, C.butterD, TEAL, C.lavD]);
  }
  function boothLedge(ctx) { cel(ctx, rrP(-40, 1440, W + 80, 540, 0), '#f6a77a', '#d9845a', 0, -12, 6); cel(ctx, rrP(-40, 1420, W + 80, 44, 20), '#ffd0b0', '#f2b88f', -3, -3, 5); }
  function lectureBg(ctx, t) {
    dotsBg(ctx, t, '#e6defd', '#f5f0ff', 'rgba(255,255,255,0.6)', 13);
    cel(ctx, rrP(-40, 1440, W + 80, 600, 0), '#c8b8f0', '#ad9be0', 0, -12, 6);
  }
  function tableBg(ctx, t) {
    ctx.fillStyle = '#d7f3e6'; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.strokeStyle = '#c3ead8'; ctx.lineWidth = 8; for (let x = -40; x < W + 40; x += 120) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 60, HH); ctx.stroke(); } ctx.restore();
    const r = H.rng(21); for (let i = 0; i < 16; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.8)' : 'rgba(255,170,190,0.6)'; ctx.fill(heartP(r.range(30, W - 30), r.range(170, 1700), r.range(9, 14), r.range(-0.4, 0.4))); }
  }
  function skyBg(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#bfe6ff'); g.addColorStop(1, '#eaf7ff'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    const r = H.rng(31); ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.9)'; for (let i = 0; i < 6; i++) { const s = r.range(0.8, 1.4), x = ((r.range(0, W + 300) + t * r.range(10, 22)) % (W + 300)) - 150; ctx.fill(cloudP(x, r.range(200, 1700), s)); } ctx.restore();
    twinkles(ctx, W, HH, t, 33, 9, (x, y) => x > 160 && x < 920 && y > 560 && y < 1500);
  }
  function vanityBg(ctx, t) {
    dotsBg(ctx, t, '#ffd6e4', '#fff0f5', 'rgba(255,255,255,0.75)', 41, 'hearts');
    cel(ctx, rrP(-40, 1560, W + 80, 500, 0), '#f7b7cb', '#e597b0', 0, -12, 6);
  }
  function stadiumBg(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#ffe3c2'); g.addColorStop(1, '#ffc9b5'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#f3a19a' : '#ffb7a8'; ctx.fillRect(0, 700 + i * 70, W, 70); }
    const r = H.rng(51); for (let i = 0; i < 70; i++) { const x = r.range(0, W), y = 720 + r.int(0, 5) * 70 + 20; ctx.fillStyle = [C.butter, C.sky, C.lav, C.white][i % 4]; ctx.fill(ellP(x, y + Math.sin(t * 8 + i) * 5, 14, 14)); }
    ctx.fillStyle = '#9edb9b'; ctx.fillRect(0, 1120, W, HH); ctx.fillStyle = '#8acf87'; for (let x = 0; x < W; x += 180) ctx.fillRect(x, 1120, 90, HH);
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 1500); ctx.lineTo(W, 1500); ctx.stroke();
  }
  function butterBg(ctx, t) { dotsBg(ctx, t, '#fff1c2', '#fffaf0', 'rgba(243,207,107,0.45)', 61, 'stars'); }

  // ---------- scenes ----------
  const flashSpark = (ctx, t, pts) => pts.forEach(([x, y, R, ph], i) => { const k = Math.max(0, Math.sin(t * 3.2 + ph)); if (k > 0.15) sparkle(ctx, x, y, R * (0.5 + 0.5 * k), i % 2 ? C.butter : C.white, 0, 4); });
  function trio(ctx, t, o = {}) {
    const out = o.out || 0, ex = out * 700;
    person(ctx, 210 - ex, 1010 + bob(t, 1.2, 6), 0.92, B, { t, eyes: o.eyesB || 'happy', mouth: 'smile', look: [0.3, 0], ...(o.extra || {}) });
    person(ctx, 870 + ex, 1010 + bob(t, 2.4, 6), 0.92, Cc, { t, eyes: o.eyesC || 'normal', mouth: 'w', look: [-0.3, 0], ...(o.extra || {}) });
    person(ctx, 540, 940 + bob(t, 0, 6), 1.12, A, { t, eyes: o.eyesA || 'normal', mouth: o.mouthA || 'smile', worry: o.worry, sweat: o.sweat, ...(o.extra || {}) });
  }
  const scenes = [
    // 0: HOOK: full frame at t = 0: the finished trio in a photo booth + CUTER IN A GROUP?
    { s: sceneT[0], draw(ctx, t) {
      boothBg(ctx, t);
      const al = w(0, 'alone') - 0.15, lo = w(0, 'lose') - 0.15;
      const out = seg(t, al, al + 0.4);
      trio(ctx, t, { out, eyesA: t > al + 0.2 ? 'shock' : 'normal', mouthA: t > al + 0.2 ? 'wobble' : 'smile', worry: t > al, sweat: t > al + 0.2 });
      boothLedge(ctx);
      // heart meter beside "you": full, drops on "lose" and again on "alone"
      const v = 0.86 - 0.18 * seg(t, lo, lo + 0.35) - 0.2 * seg(t, al, al + 0.35);
      hmeter(ctx, 540, 1545, 620, v, CORAL);
      flashSpark(ctx, t, [[200, 640, 30, 0], [880, 620, 34, 1.7], [330, 1580, 26, 3.1], [760, 1600, 28, 4.4]]);
      if (t > al) for (let i = 0; i < 6; i++) { const y = 900 + i * 90, u = (t * 3 + i * 0.37) % 1; ctx.save(); ctx.strokeStyle = 'rgba(74,51,40,0.55)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(60 + u * 120, y); ctx.lineTo(160 + u * 120, y); ctx.moveTo(1020 - u * 120, y + 40); ctx.lineTo(920 - u * 120, y + 40); ctx.stroke(); ctx.restore(); }
      // hook words: full size + full opacity from frame 0
      ctx.save(); ctx.translate(540, 330); ctx.rotate(-0.02 + Math.sin(t * 3) * 0.012);
      kText(ctx, 'CUTER IN', 0, 0, 140, { fill: C.white, line: TEAL, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
      ctx.save(); ctx.translate(540, 500); ctx.rotate(0.03 + Math.sin(t * 4) * 0.015);
      fitText(ctx, 'A GROUP?', 0, 0, 160, 940, { fill: C.butter, line: CORAL, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
    } },

    // 1: the 2013 study
    { s: sceneT[1], draw(ctx, t) {
      lectureBg(ctx, t);
      const sc = w(1, 'scientists') - 0.15, me = w(1, 'measured') - 0.15, y13 = w(2, '2013') - 0.15, sd = w(2, 'san') - 0.15, st = w(2, 'students') - 0.15, hu = w(2, 'hundred') - 0.15, fa = w(2, 'faces') - 0.15;
      // projector screen
      const sp = pop(t, sceneT[1] + 0.05, 0.6);
      if (sp.s > 0) {
        ctx.save(); ctx.translate(540, 820); ctx.scale(sp.sx, sp.sy);
        cel(ctx, rrP(-400, -250, 800, 500, 30), C.white, '#e8e2f7', -6, -6, 5);
        cel(ctx, rrP(-420, -280, 840, 44, 22), '#9aa4b8', '#7c86a0', -3, -3, 5);
        // grid of 100 mini faces fills from "hundred"
        const fill = seg(t, hu - 0.1, fa + 0.2), cols = [A.hair[0], B.hair[0], Cc.hair[0], '#c98a5c', '#f7c77a'];
        for (let i = 0; i < 100; i++) {
          if (i / 100 >= fill) break;
          const gx = -342 + (i % 10) * 76, gy = -205 + Math.floor(i / 10) * 45;
          ctx.fillStyle = cols[(i * 7) % 5]; ctx.fill(ellP(gx, gy - 6, 22, 16)); ctx.fillStyle = SK.b; ctx.fill(ellP(gx, gy + 4, 16, 14)); ctx.fillStyle = C.dark; ctx.fill(ellP(gx - 6, gy + 3, 2.6, 3.5)); ctx.fill(ellP(gx + 6, gy + 3, 2.6, 3.5));
        }
        if (t < hu - 0.1) { // "measuring" chart before the faces
          const k = seg(t, me, me + 0.5);
          [0.45, 0.7, 0.55, 0.9].forEach((h, i) => cel(ctx, rrP(-260 + i * 140, 180 - 330 * h * k, 90, 330 * h * k + 1, 14), [C.pinkD, TEAL, C.butterD, C.lavD][i], H.rgba(H.mix([C.pinkD, TEAL, C.butterD, C.lavD][i], C.plum, 0.2)), -4, -4, 4));
        }
        ctx.restore();
      }
      person(ctx, 300, 1330 + bob(t, 0, 5), 0.62, { hair: ['#5a3d2b', '#43291b'], iris: '#8a5a3c', shirt: ['#cbe9fb', '#93c9ee'], short: true, clip: false }, { t, glasses: true, coat: true, eyes: t > fa ? 'happy' : 'normal', mouth: t > fa ? 'smile' : 'w', look: [0.6, -0.3] });
      // clipboard
      ctx.save(); ctx.translate(510, 1480); ctx.rotate(0.12); cel(ctx, rrP(-70, -90, 140, 180, 16), '#d9a36f', '#b8824f', -4, -4, 4.5); cel(ctx, rrP(-55, -70, 110, 150, 8), C.white, C.creamS, -3, -3, 4); ctx.strokeStyle = C.plum; ctx.lineWidth = 5; for (let i = 0; i < 4; i++) { const k = seg(t, me + i * 0.2, me + i * 0.2 + 0.2); ctx.beginPath(); ctx.moveTo(-38, -40 + i * 32); ctx.lineTo(-38 + 76 * k, -40 + i * 32); ctx.stroke(); } ctx.restore();
      if (t < y13) label(ctx, 'SCIENCE!', 540, 360, 70, t, sc, C.lav);
      numPop(ctx, '2013', 540, 400, 170, t, y13, { line: C.lavD });
      if (t > sd) { const k = pop(t, sd); ctx.save(); ctx.translate(820, 1240); ctx.scale(k.sx, k.sy); palm(ctx, 60, 120, 0.9); tag(ctx, 0, 140, 'SAN DIEGO', C.butter, 1, 48); ctx.restore(); }
      label(ctx, 'STUDENTS RATE', 820, 1560, 44, t, st, C.pink, fa - 0.05);
      label(ctx, '100 FACES', 820, 1560, 60, t, fa, C.mint);
    } },

    // 2: group photo vs cropped alone
    { s: sceneT[2], draw(ctx, t) {
      tableBg(ctx, t);
      const gr = w(3, 'group') - 0.15, cr = w(3, 'cropped') - 0.15, al = w(3, 'alone') - 0.15, sa = w(4, 'same') - 0.15, so = w(4, 'scored') - 0.15, hi = w(4, 'higher') - 0.15, av = w(4, 'average') - 0.15;
      const p1 = pop(t, gr - 0.2, 0.8), p2 = pop(t, cr, 0.8);
      const drawGroup = (c) => { c.fillStyle = '#ffd9cc'; c.fillRect(-180, -220, 360, 380); person(c, -95, 10, 0.3, B, { t, eyes: 'happy', mouth: 'smile' }); person(c, 95, 10, 0.3, Cc, { t, mouth: 'w' }); person(c, 0, 0, 0.34, A, { t, mouth: 'smile' }); };
      const drawAlone = (c) => { c.fillStyle = '#fff1c2'; c.fillRect(-180, -220, 360, 380); person(c, 0, 20, 0.62, A, { t, mouth: 'smile' }); };
      if (p1.s > 0) { ctx.save(); ctx.translate(290, 860); ctx.scale(p1.sx, p1.sy); polaroid(ctx, 0, 0, 1, -0.07 + Math.sin(t * 1.5) * 0.01, drawGroup, 'GROUP'); ctx.restore(); }
      if (p2.s > 0) { ctx.save(); ctx.translate(790, 900); ctx.scale(p2.sx, p2.sy); polaroid(ctx, 0, 0, 1, 0.06 + Math.sin(t * 1.4 + 1) * 0.01, drawAlone, 'ALONE'); ctx.restore(); }
      // dotted crop line from the group face to the solo photo
      dotted(ctx, bez([300, 760], [420, 620], [600, 620], [700, 700]), seg(t, cr - 0.1, cr + 0.4), CORAL, 7, 24, 1);
      if (t > al && t < al + 0.6) impactLines(ctx, 790, 900, 250, t, al, 10);
      // meters
      const m = seg(t, so - 0.1, hi + 0.4);
      if (t > so - 0.2) { const k = pop(t, so - 0.2, 0.7).s; ctx.save(); ctx.translate(0, (1 - k) * 200); meter(ctx, 290, 1640, 380, 0.15 + 0.68 * m, TEAL); meter(ctx, 790, 1640, 380, 0.15 + 0.5 * m, C.lavD); ctx.restore(); }
      if (t > hi + 0.25) { const c = pop(t, hi + 0.25, 1.2); ctx.save(); ctx.translate(540, 1330); ctx.scale(c.sx, c.sy); cel(ctx, starP(0, 0, 60), C.butterD, C.butterS, -4, -4, 5); ctx.restore(); for (let i = 0; i < 4; i++) sparkle(ctx, 420 + i * 80, 1250 + (i % 2) * 160, 20 * pop(t, hi + 0.3 + i * 0.05).s, C.white, 0, 4); label(ctx, 'HIGHER!', 540, 1450, 52, t, hi + 0.25, C.mint); }
      if (t < sa) label(ctx, 'PHOTO TEST', 540, 380, 70, t, sceneT[2] + 0.05, C.peach);
      big(ctx, 'SAME FACE', 540, 400, 130, t, sa, { line: CORAL });
      if (t > av && t < sa) label(ctx, 'ON AVERAGE', 540, 520, 52, t, av, C.butter);
    } },

    // 3: lazy brain blends faces into one average face
    { s: sceneT[3], draw(ctx, t) {
      skyBg(ctx, t);
      const wy = w(5, 'why') - 0.15, la = w(5, 'lazy') - 0.15, st = w(6, 'study') - 0.15, ev = w(6, 'every') - 0.15, bl = w(7, 'blends') - 0.15, avg = w(7, 'average') - 0.15, ju = w(8, 'judges') - 0.15, eo = w(8, 'everyone') - 0.15;
      const mv = seg(t, bl - 0.1, bl + 0.6);
      // brain: big in the middle, then shrinks into a thinking icon
      const bx = 540, by = H.lerp(960, 600, mv), bs = H.lerp(1.25, 0.42, mv);
      const lazy = t > la && t < bl;
      brain(ctx, bx, by + bob(t, 0, lazy ? 3 : 8), bs, t, { eyes: lazy ? 'blink' : (t > avg ? 'happy' : 'normal'), mouth: lazy ? 'o' : 'w', look: [0, 0.3] });
      if (lazy) { kana(ctx, 'z', 760 + Math.sin(t * 2) * 6, 760 - ((t * 40) % 40), 70, 0.2, 1, C.lav); kana(ctx, 'Z', 840, 680 - ((t * 30) % 30), 96, 0.25, pop(t, la + 0.15).s, C.lav); label(ctx, 'LAZY', 540, 1300, 70, t, la, C.lav, ev - 0.1); }
      // three faces: a row (magnifier skips), then they slide together and merge
      const fx = [220, 540, 860], who = [B, A, Cc];
      const rowK = pop(t, ev - 0.1, 0.8).s;
      const merge = seg(t, bl, avg + 0.1);
      if (rowK > 0 && t < avg + 0.35) {
        for (let i = 0; i < 3; i++) {
          const x = H.lerp(fx[i], 540, merge), y = H.lerp(1460, 1100, merge), s = H.lerp(0.33, 0.62, merge) * rowK;
          ctx.save(); ctx.globalAlpha = H.lerp(1, 0.45, merge) * (1 - seg(t, avg, avg + 0.35)); person(ctx, x, y + bob(t, i, 4), s, who[i], { t, mouth: 'w', eyes: i === 0 ? 'happy' : 'normal' }); ctx.restore();
        }
        if (t < bl) { const mx = H.lerp(140, 940, ((t - ev) * 1.6) % 1); magnifier(ctx, mx, 1400, 0.7); if (t > ev + 0.2) label(ctx, 'NO DETAILS', 540, 1720 - 120, 56, t, ev + 0.2, C.pink); }
        if (merge > 0 && merge < 1) { ctx.save(); ctx.strokeStyle = C.white; ctx.lineWidth = 10; ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = t * 6 + i * TAU / 8, r0 = 330 - merge * 120; ctx.beginPath(); ctx.arc(540, 1100, r0, a, a + 0.5); ctx.stroke(); } ctx.restore(); }
      }
      if (t > avg) {
        const p = pop(t, avg, 0.8);
        ctx.save(); ctx.translate(540, H.lerp(1100, 1000, seg(t, ju - 0.2, ju + 0.3))); ctx.scale(p.sx, p.sy);
        person(ctx, 0, bob(t, 0, 5), 0.66, AVG, { t, eyes: 'normal', mouth: 'smile', look: [0, 0] });
        ctx.restore();
        for (let i = 0; i < 5; i++) sparkle(ctx, 300 + i * 120, 800 + (i % 2) * 60, 26 * pop(t, avg + i * 0.05).s, i % 2 ? C.butter : C.white, 0, 4);
        // judges everyone like it: dotted arrows back to each face
        if (t > ju) {
          for (let i = 0; i < 3; i++) {
            const k = pop(t, eo + i * 0.12, 0.8).s; if (k <= 0) continue;
            const tx = [200, 540, 880][i];
            dotted(ctx, bez([540, 1340], [540, 1400], [tx, 1380], [tx, 1440]), seg(t, ju + i * 0.1, ju + i * 0.1 + 0.4), TEAL, 6, 22, 0.8);
            person(ctx, tx, 1510, 0.27 * k, who[i], { t, mouth: 'smile', eyes: 'happy' });
            heart(ctx, tx + 70, 1430, 24 * pop(t, eo + 0.4 + i * 0.12).s, C.pinkD);
          }
        }
      }
      if (t < avg) big(ctx, 'WHY?', 540, 360, 160, t, wy, { line: C.skyD, fill: C.butter });
      else big(ctx, 'AVERAGE FACE', 540, 360, 112, t, avg, { line: TEAL });
      if (t > st && t < ev) label(ctx, 'EVERY FACE?', 540, 1480, 56, t, st, C.white);
    } },

    // 4: average faces look good: quirks smooth out
    { s: sceneT[4], draw(ctx, t) {
      vanityBg(ctx, t);
      const go = w(9, 'good') - 0.15, sm = w(10, 'smooths') - 0.15, ea = w(10, 'each') - 0.15, pe = w(10, 'persons') - 0.15, od = w(10, 'odd') - 0.15, li = w(10, 'little') - 0.15, qu = w(10, 'quirks') - 0.15;
      const zoom = 1 - 0.18 * seg(t, ea - 0.2, ea + 0.3);
      ctx.save(); ctx.translate(540, 560); ctx.scale(zoom, zoom); ctx.translate(-540, -560);
      // mirror with bulbs (no glow: flat cream bulbs)
      cel(ctx, ellP(540, 960, 340, 420), '#f6a77a', '#d9845a', -8, -8, 6);
      for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, k = 0.7 + 0.3 * Math.max(0, Math.sin(t * 3 + i)); cel(ctx, ellP(540 + Math.cos(a) * 320, 960 + Math.sin(a) * 400, 20 * k, 20 * k), C.cream, C.creamS, -2, -2, 3.5); }
      const glass = ellP(540, 960, 280, 360);
      cel(ctx, glass, '#e7f6ff', '#c7e6f6', -6, -6, 5);
      ctx.save(); ctx.clip(glass);
      person(ctx, 540, 960 + bob(t, 0, 5), 0.72, AVG, { t, eyes: t > go ? 'star' : 'normal', mouth: 'smile' });
      // shine sweep on "smooths"
      const sw = seg(t, sm, sm + 0.6); if (sw > 0 && sw < 1) { ctx.save(); ctx.translate(H.lerp(140, 940, sw), 960); ctx.rotate(0.4); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillRect(-40, -600, 80, 1200); ctx.fillRect(60, -600, 26, 1200); ctx.restore(); }
      ctx.restore();
      ol(ctx, glass, 5);
      ctx.restore();
      label(ctx, 'LOOKS GOOD', 540, 360, 76, t, go, C.pink, ea - 0.1);
      if (t > go) for (let i = 0; i < 4; i++) sparkle(ctx, [250, 830, 870, 210][i], [700, 760, 1180, 1220][i], 26 * pop(t, go + i * 0.06).s, C.butter, 0, 4);
      label(ctx, 'SMOOTH', 860, 560, 54, t, sm, C.sky, ea - 0.1);
      // three faces with circled quirks, then the marks fade (blended away)
      const fade = 1 - seg(t, qu + 0.25, qu + 0.6);
      const qa = [pop(t, pe).s, pop(t, od).s, pop(t, li).s];
      const who = [A, B, Cc], qx = [210, 540, 870];
      for (let i = 0; i < 3; i++) {
        const k = pop(t, ea + i * 0.08, 0.8).s; if (k <= 0) continue;
        const q = i === 0 ? { mole: Math.min(1, qa[0]) * fade } : i === 1 ? { brow: Math.min(1, qa[1]) * fade } : { lick: Math.min(1, qa[2]) * fade };
        person(ctx, qx[i], 1400, 0.42 * k, who[i], { t, mouth: 'w', eyes: fade < 0.5 ? 'happy' : 'normal', quirk: q });
        const rp = i === 0 ? [qx[i] + 37, 1455, 40] : i === 1 ? [qx[i] + 33, 1360, 46] : [qx[i] + 10, 1280, 50];
        ring(ctx, rp[0], rp[1], rp[2], Math.min(1, qa[i]) * fade);
      }
      if (fade < 1) for (let i = 0; i < 6; i++) sparkle(ctx, 150 + i * 156, 1330 + (i % 2) * 70, 22 * pop(t, qu + 0.3 + i * 0.04).s, C.white, 0, 4);
      big(ctx, 'QUIRKS', 540, 400, 130, t, qu, { line: CORAL, fill: C.white });
      if (t > qu + 0.35) label(ctx, 'BLENDED AWAY', 540, 540, 52, t, qu + 0.35, C.mint);
    } },

    // 5: a sitcom named it: the cheerleader effect
    { s: sceneT[5], draw(ctx, t) {
      stadiumBg(ctx, t);
      const si = w(11, 'sitcom') - 0.15, nm = w(11, 'named') - 0.15, ch = w(11, 'cheerleader') - 0.15, ef = w(11, 'effect') - 0.15;
      const away = seg(t, ch - 0.1, ch + 0.35);
      const tp = pop(t, si - 0.1, 0.8).s;
      if (tp > 0) tv(ctx, H.lerp(540, 900, away), H.lerp(1080, 690, away), H.lerp(1.1, 0.32, away) * tp, t);
      if (t < ch) label(ctx, 'SITCOM', 540, 1560, 70, t, si, C.butter);
      if (t > ch - 0.05) {
        const k = pop(t, ch - 0.05, 0.9);
        ctx.save(); ctx.translate(540, 1200); ctx.scale(k.sx, k.sy); ctx.translate(-540, -1200);
        const jump = (ph) => -Math.abs(Math.sin(t * 5 + ph)) * 30;
        person(ctx, 230, 1180 + jump(0.8), 0.7, B, { t, eyes: 'happy', mouth: 'smile', shirt: [C.pinkD, '#e0604f'], poms: 1 });
        person(ctx, 850, 1180 + jump(1.6), 0.7, Cc, { t, eyes: 'happy', mouth: 'smile', shirt: [C.pinkD, '#e0604f'], poms: 1 });
        person(ctx, 540, 1120 + jump(0), 0.82, A, { t, eyes: 'star', mouth: 'smile', shirt: [TEAL, '#23907f'], poms: 1 });
        ctx.restore();
        confetti(ctx, t, ch, 540, 1000, 40, 77, 1.2);
      }
      if (t < ch) label(ctx, 'NAMED BY TV', 540, 400, 68, t, nm, C.lav);
      big(ctx, 'CHEERLEADER', 540, 340, 108, t, ch, { line: C.pinkD, fill: C.white });
      big(ctx, 'EFFECT', 540, 500, 120, t, ef, { line: TEAL, fill: C.butter });
    } },

    // 6: but the boost is tiny: 49th -> 51st percentile
    { s: sceneT[6], draw(ctx, t) {
      butterBg(ctx, t);
      const bo = w(12, 'boost') - 0.15, ti = w(12, 'tiny') - 0.15, tw = w(12, 'two') - 0.15, pc = w(12, 'percentile') - 0.15, po = w(12, 'points') - 0.15;
      if (t > bo && t < ti + 0.3) { const k = pop(t, bo).s; arrowUp(ctx, 540, 900, 420 * k * (1 - 0.6 * seg(t, ti - 0.1, ti + 0.25)), 1, CORAL); }
      big(ctx, 'TINY!', 540, 380, 170, t, ti, { line: CORAL, fill: C.white });
      if (t < ti) label(ctx, 'THE BOOST', 540, 380, 80, t, sceneT[6] + 0.1, C.peach);
      // percentile ruler
      const rp = pop(t, ti + 0.1, 0.7).s;
      const mk = H.lerp(49, 51, seg(t, tw, po + 0.2));
      if (rp > 0) {
        ctx.save(); ctx.translate(540, 760); ctx.scale(rp, rp); ctx.translate(-540, -760);
        cel(ctx, rrP(110, 720, 860, 80, 40), C.white, C.creamS, -4, -4, 5);
        ctx.strokeStyle = C.plum; ctx.lineCap = 'round';
        for (let i = 0; i <= 20; i++) { const x = 150 + i * 39; ctx.lineWidth = i % 10 === 0 ? 7 : 4; ctx.beginPath(); ctx.moveTo(x, 735); ctx.lineTo(x, i % 5 === 0 ? 785 : 765); ctx.stroke(); }
        ctx.fillStyle = C.plum; ctx.font = `700 44px ${FONT}`; ctx.textAlign = 'center'; [[0, 150], [50, 540], [100, 930]].forEach(([n, x]) => ctx.fillText(String(n), x, 860));
        const mx = 150 + mk * 7.8; cel(ctx, roundPoly([[mx, 720], [mx - 26, 680], [mx + 26, 680]], 6), CORAL, '#e0604f', -2, -2, 4);
        ctx.restore();
        // magnifier inset: zoom on 45..55
        const zx = 540, zy = 1260, R = 300;
        ctx.save(); ctx.beginPath(); ctx.arc(zx, zy, R, 0, TAU); ctx.fillStyle = C.white; ctx.fill(); ctx.clip();
        ctx.fillStyle = '#fffaf0'; ctx.fillRect(zx - R, zy - R, 2 * R, 2 * R);
        ctx.strokeStyle = C.plum; ctx.lineCap = 'round';
        for (let n = 44; n <= 56; n++) { const x = zx + (n - 50) * 54; ctx.lineWidth = n % 5 === 0 ? 9 : 6; ctx.beginPath(); ctx.moveTo(x, zy - 40); ctx.lineTo(x, zy + (n % 5 === 0 ? 60 : 30)); ctx.stroke(); }
        const zmx = zx + (mk - 50) * 54; cel(ctx, roundPoly([[zmx, zy - 50], [zmx - 40, zy - 120], [zmx + 40, zy - 120]], 8), CORAL, '#e0604f', -3, -3, 5);
        ctx.restore();
        ctx.save(); ctx.lineWidth = 34; ctx.strokeStyle = C.plum; ctx.beginPath(); ctx.arc(zx, zy, R, 0, TAU); ctx.stroke(); ctx.lineWidth = 22; ctx.strokeStyle = C.butterD; ctx.stroke(); ctx.restore();
        cel(ctx, rrP(zx + 200, zy + 200, 60, 200, 30), '#c98a5c', '#a46a43', -4, -4, 5);
      }
      numPop(ctx, '49th', 400, 1440, 84, t, tw - 0.1, { line: C.lavD });
      numPop(ctx, '51st', 680, 1440, 84, t, pc, { line: TEAL });
      if (t > po) label(ctx, '+2 PERCENTILE', 540, 560, 60, t, po, C.mint);
    } },

    // 7: loop: who in your group photo is making you look good?
    { s: sceneT[7], draw(ctx, t) {
      boothBg(ctx, t);
      const wh = w(13, 'who') - 0.15, ph = w(13, 'photo') - 0.15, go = w(13, 'good') - 0.15;
      trio(ctx, t, { eyesA: t > go ? 'star' : 'happy', eyesB: 'happy', eyesC: 'happy', mouthA: 'smile' });
      boothLedge(ctx);
      // camera flash on "photo"
      const fl = 1 - H.clamp((t - ph) / 0.35); if (t > ph && fl > 0) { ctx.save(); ctx.globalAlpha = fl * 0.85; ctx.fillStyle = C.white; ctx.fillRect(0, 0, W, HH); ctx.restore(); }
      flashSpark(ctx, t, [[200, 640, 30, 0], [880, 620, 34, 1.7], [330, 1580, 26, 3.1], [760, 1600, 28, 4.4]]);
      big(ctx, "WHO'S IN", 540, 320, 132, t, wh, { line: TEAL });
      big(ctx, 'YOUR PHOTO?', 540, 480, 118, t, ph, { line: CORAL, fill: C.butter });
      label(ctx, 'COMMENT!', 540, 620, 62, t, go, C.mint);
      if (t > go) confetti(ctx, t, go, 540, 900, 34, 91);
    } },
  ];

  // transitions: camera flash and a slide with speed lines, alternating
  const CUTW = 0.4;
  function explainer(ctx, W_, H_, t0) {
    const t = q15(t0);
    let i = 0; for (let j = 1; j < scenes.length; j++) if (t >= scenes[j].s - CUTW / 2) i = j;
    const T = scenes[i].s;
    if (i > 0 && t < T + CUTW / 2) {
      const u = H.clamp((t - (T - CUTW / 2)) / CUTW);
      if (i % 2 === 1) { // flash
        scenes[t < T ? i - 1 : i].draw(ctx, t);
        const a = 1 - Math.abs(u - 0.5) * 2;
        ctx.save(); ctx.globalAlpha = Math.min(1, a * 1.3); ctx.fillStyle = '#fffaf2'; ctx.fillRect(0, 0, W, HH); ctx.restore();
        if (a > 0.2) { sparkle(ctx, 540, 960, 420 * a, C.white, u * 0.6, 8); sparkle(ctx, 540, 960, 200 * a, C.butter, -u * 0.6, 6); }
      } else { // slide
        const e = H.ease.inOut(u);
        ctx.save(); ctx.translate(-e * W, 0); scenes[i - 1].draw(ctx, t); ctx.restore();
        ctx.save(); ctx.translate((1 - e) * W, 0); scenes[i].draw(ctx, t); ctx.restore();
        ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineCap = 'round'; const r = H.rng(Math.floor(t * 15) + 5);
        for (let k = 0; k < 14; k++) { const y = r.range(100, 1800), x = r.range(0, W), l = r.range(120, 320); ctx.lineWidth = r.range(5, 12); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + l, y); ctx.stroke(); }
        ctx.restore();
      }
    } else scenes[i].draw(ctx, t);
  }
  function thumbnail(ctx) { scenes[0].draw(ctx, 0.6); }

  function scoreSound(k) {
    const pop_ = (at, f = 700, g = 0.6, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const big_ = (at, f = 'E6') => { k.play('ding', at, { f, gain: 0.35 }); pop_(at, 900, 0.8, 0, false); };
    const shutter = (at) => { k.play('click', at, { gain: 0.5 }); k.noise(at + 0.02, { dur: 0.12, color: 'white', filter: 'highpass', f: [[0, 3000], [0.12, 6000]], q: 0.7, gain: 0.2, a: 0.005 }); };
    scenes.slice(1).forEach((sc, i) => { const T = sc.s; if ((i + 1) % 2 === 1) { shutter(T - 0.05); k.play('sparkle', T, { n: 4, gain: 0.35 }); } else k.play('whoosh', T - 0.2, { dur: 0.4, gain: 0.3 }); });
    // hook
    shutter(0.02); k.play('sparkle', 0.08, { n: 5, gain: 0.35 }); pop_(0.1, 650, 0.6, 0, false);
    k.play('error', w(0, 'lose') - 0.15, { f: 'C4', gain: 0.22 });
    k.play('whoosh', w(0, 'alone') - 0.15, { dur: 0.5, gain: 0.3 }); pop_(w(0, 'alone'), 500, 0.6, 0, false);
    // study
    pop_(w(1, 'scientists') - 0.15, 700, 0.5);
    for (let i = 0; i < 4; i++) k.play('tick', w(1, 'measured') - 0.15 + i * 0.2, { f: 2000 + i * 150, gain: 0.2, minor: true });
    k.play('stamp', w(2, '2013') - 0.15, { gain: 0.4 }); big_(w(2, '2013') - 0.1, 'G5');
    pop_(w(2, 'san') - 0.15, 800, 0.6, 0.4, false);
    for (let i = 0; i < 10; i++) k.play('blip', w(2, 'hundred') - 0.1 + i * 0.08, { f: 'E6', type: 'sine', gain: 0.35, minor: true });
    k.play('success', w(2, 'faces') - 0.15, { f: 'C6', gain: 0.4 });
    // test
    k.play('paper', w(3, 'group') - 0.35, { gain: 0.4 }); shutter(w(3, 'group') - 0.15);
    k.play('swish', w(3, 'cropped') - 0.15, { gain: 0.35 }); k.play('paper', w(3, 'cropped') - 0.1, { gain: 0.35 });
    pop_(w(3, 'alone') - 0.15, 600, 0.6, 0.3, false);
    big_(w(4, 'same') - 0.15, 'D6');
    k.play('riser', w(4, 'scored') - 0.2, { dur: 0.8, gain: 0.22 }); k.play('success', w(4, 'higher') + 0.1, { f: 'E6', gain: 0.45 }); k.play('sparkle', w(4, 'higher') + 0.2, { n: 5, gain: 0.4 });
    // brain
    big_(w(5, 'why') - 0.15, 'G5');
    k.play('error', w(5, 'lazy') - 0.15, { f: 'A3', gain: 0.18 }); k.noise(w(5, 'lazy'), { dur: 0.9, color: 'pink', filter: 'lowpass', f: [[0, 500], [0.9, 300]], q: 0.5, gain: 0.12, a: 0.2, minor: true });
    pop_(w(6, 'every') - 0.15, 650, 0.5); k.play('swish', w(6, 'every'), { gain: 0.25 });
    k.play('riser', w(7, 'blends') - 0.15, { dur: 1.0, gain: 0.25 }); k.play('whoosh', w(7, 'blends'), { dur: 0.8, gain: 0.25 });
    big_(w(7, 'average') - 0.15, 'E6'); k.play('sparkle', w(7, 'average'), { n: 6, gain: 0.45 });
    for (let i = 0; i < 3; i++) pop_(w(8, 'everyone') - 0.15 + i * 0.12, 700 + i * 120, 0.55, (i - 1) * 0.5);
    // quirks
    k.play('ding', w(9, 'good') - 0.15, { f: 'C6', gain: 0.35 }); k.play('sparkle', w(9, 'good'), { n: 4, gain: 0.35 });
    k.play('swish', w(10, 'smooths') - 0.15, { gain: 0.35 });
    pop_(w(10, 'each') - 0.15, 600, 0.5); pop_(w(10, 'persons') - 0.15, 900, 0.6, -0.4); pop_(w(10, 'odd') - 0.15, 1000, 0.6); pop_(w(10, 'little') - 0.15, 1100, 0.6, 0.4);
    big_(w(10, 'quirks') - 0.15, 'G5'); k.play('sparkle', w(10, 'quirks') + 0.3, { n: 6, gain: 0.4 });
    // name
    pop_(w(11, 'sitcom') - 0.15, 650, 0.6, 0, false); k.play('blip', w(11, 'sitcom'), { f: 'A5', type: 'square', gain: 0.25 });
    k.play('jump', w(11, 'cheerleader') - 0.15, { gain: 0.35 }); big_(w(11, 'cheerleader') - 0.1, 'E6');
    k.play('success', w(11, 'effect') - 0.15, { f: 'C6', gain: 0.45 }); k.play('sparkle', w(11, 'effect'), { n: 6, gain: 0.45 });
    // tiny
    k.play('riser', w(12, 'boost') - 0.15, { dur: 0.4, gain: 0.2 }); k.play('error', w(12, 'tiny') - 0.1, { f: 'C4', gain: 0.25 }); pop_(w(12, 'tiny') - 0.15, 500, 0.6, 0, false);
    k.play('tock', w(12, 'two') - 0.15, { f: 600, gain: 0.4 }); k.play('tock', w(12, 'percentile') - 0.15, { f: 760, gain: 0.4 });
    pop_(w(12, 'points') - 0.15, 900, 0.6);
    // end
    big_(w(13, 'who') - 0.15, 'E6'); shutter(w(13, 'photo') - 0.15);
    k.play('success', w(13, 'good') - 0.1, { f: 'C6', gain: 0.5 }); k.play('sparkle', w(13, 'good'), { n: 8, gain: 0.6 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
