// ===== Kawaii Anime, vertical: "Why does a toddler have 60% more brain links?" (synaptic pruning) =====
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

  // ================= Brain pruning: toddler, neuron net, lab, graph, garden, languages =================
  const W = 1080, HH = 1920;
  const P_ = [{"s": 0.25, "e": 4.31, "text": "A toddler has up to sixty percent more brain connections than you. Why?", "words": [["a", 0.25], ["toddler", 0.32], ["has", 0.82], ["up", 1.03], ["to", 1.18], ["sixty", 1.32], ["percent", 1.67], ["more", 2.17], ["brain", 2.46], ["connections", 2.81], ["than", 3.59], ["you", 3.88], ["why", 4.09]]}, {"s": 4.8, "e": 7.66, "text": "As a baby, your brain wired itself like crazy,", "words": [["as", 4.8], ["a", 4.96], ["baby", 5.04], ["your", 5.36], ["brain", 5.68], ["wired", 6.08], ["itself", 6.47], ["like", 6.95], ["crazy", 7.27]]}, {"s": 8.13, "e": 10.39, "text": "thousands of new links every single second.", "words": [["thousands", 8.13], ["of", 8.7], ["new", 8.82], ["links", 9.01], ["every", 9.32], ["single", 9.64], ["second", 10.01]]}, {"s": 10.76, "e": 12.29, "text": "Then it started deleting them.", "words": [["then", 10.76], ["it", 11.0], ["started", 11.12], ["deleting", 11.55], ["them", 12.05]]}, {"s": 12.66, "e": 18.54, "text": "In the 1970s, neurologist Peter Huttenlocher counted synapses under a microscope,", "words": [["in", 12.66], ["the", 12.83], ["1970s", 13.08], ["neurologist", 13.51], ["peter", 14.45], ["huttenlocher", 14.87], ["counted", 15.9], ["synapses", 16.49], ["under", 17.17], ["a", 17.6], ["microscope", 17.69]]}, {"s": 18.61, "e": 21.33, "text": "and watched the numbers rise, then fall.", "words": [["and", 18.61], ["watched", 18.86], ["the", 19.46], ["numbers", 19.71], ["rise", 20.31], ["then", 20.65], ["fall", 20.99]]}, {"s": 21.68, "e": 22.97, "text": "So why throw them away?", "words": [["so", 21.68], ["why", 21.82], ["throw", 22.04], ["them", 22.4], ["away", 22.68]]}, {"s": 23.54, "e": 26.37, "text": "Because a brain that keeps everything is slow and noisy.", "words": [["because", 23.54], ["a", 23.97], ["brain", 24.03], ["that", 24.34], ["keeps", 24.59], ["everything", 24.89], ["is", 25.51], ["slow", 25.63], ["and", 25.88], ["noisy", 26.06]]}, {"s": 26.82, "e": 28.29, "text": "Links you use get stronger.", "words": [["links", 26.82], ["you", 27.15], ["use", 27.35], ["get", 27.55], ["stronger", 27.75]]}, {"s": 28.72, "e": 32.71, "text": "The ones you don't get trimmed away, like pruning a bush, right into your teens.", "words": [["the", 28.72], ["ones", 28.91], ["you", 29.17], ["dont", 29.36], ["get", 29.62], ["trimmed", 29.81], ["away", 30.26], ["like", 30.52], ["pruning", 30.78], ["a", 31.23], ["bush", 31.29], ["right", 31.55], ["into", 31.87], ["your", 32.13], ["teens", 32.39]]}, {"s": 33.08, "e": 35.81, "text": "It's part of why kids pick up languages so fast.", "words": [["its", 33.08], ["part", 33.3], ["of", 33.6], ["why", 33.74], ["kids", 33.97], ["pick", 34.26], ["up", 34.56], ["languages", 34.7], ["so", 35.37], ["fast", 35.52]]}, {"s": 36.27, "e": 39.37, "text": "So which skill do you wish you'd practiced before the trimming started?", "words": [["so", 36.27], ["which", 36.38], ["skill", 36.65], ["do", 36.91], ["you", 37.02], ["wish", 37.18], ["youd", 37.39], ["practiced", 37.61], ["before", 38.09], ["the", 38.41], ["trimming", 38.57], ["started", 38.99]]}];
  const w = (i, word, n = 1) => { let k = 0; const f = P_[i].words.find((x) => x[0] === word && ++k === n); if (!f) throw new Error('no word ' + word); return f[1]; };
  const sceneT = [0, 4.55, 12.47, 21.5, 26.6, 32.9, 36.05];
  const BEATS = [
    { id: 'hook', s: 0, e: sceneT[1], on: 'FULL FRAME at 0 s: finished chibi toddler in a mint onesie under a huge pastel brain packed with connections, YOU PEAKED / AT 2? hook text; +60% badge on "sixty", small YOU NOW brain with sparse links on "you", ?! on "why"' },
    { id: 'wiring', s: sceneT[1], e: sceneT[2], on: 'lavender star space: baby brain with chibi face, links multiply on "wired", speed lines on "crazy", 1,000s / SECOND counter on "thousands/second"; on "deleting" links snip and fade, DELETE! tag, brain shocked' },
    { id: 'lab', s: sceneT[2], e: sceneT[3], on: 'cream lab: scientist seen from behind at a big microscope, 1970s on "1970s", lens inset of synapse dots on "synapses/microscope"; graph card slides in on "watched": curve rises to PEAK ~AGE 2 on "rise", falls to ADULT on "fall"' },
    { id: 'why', s: sceneT[3], e: sceneT[4], on: 'butter room: WHY TOSS THEM? on "why", tangled overfull brain with swirl eyes and sweat; SLOW tag with snail on "slow", NOISY with squiggles on "noisy"' },
    { id: 'garden', s: sceneT[4], e: sceneT[5], on: 'green garden: bush shaped like a neuron tree; used branches thicken with sparkles + USED = STRONGER on "stronger"; scissors snip dull branches on "trimmed", PRUNING on "pruning", UNTIL YOUR TEENS on "teens"' },
    { id: 'lang', s: sceneT[5], e: sceneT[6], on: 'sky classroom: kid chibi with HOLA! / BONJOUR! / CIAO! bubbles on "languages", FAST! with speed lines on "fast"' },
    { id: 'end', s: sceneT[6], e: P_[11].e + 1, on: 'loop to the hook toddler: WHICH SKILL? on "skill", COMMENT! on "started", confetti' },
  ];
  const DURATION = P_[P_.length - 1].e + 1.0;
  const big = (ctx, s, x, y, size, t, t0, o = {}) => kWord(ctx, s, x, y, size, t, t0, 0.035, { outer: C.plum, ow: 0.1, lw: 0.17, track: size * 0.05, ...o });
  const still = (ctx, s, x, y, size, o = {}) => kText(ctx, s, x, y, size, { outer: C.plum, ow: 0.1, lw: 0.17, ...o });
  const label = (ctx, s, x, y, size, t, t0, fill = C.butter, out) => { let p = pop(t, t0); if (p.s <= 0) return; if (out != null) { const k = popOut(t, out); if (k <= 0) return; p = { s: p.s * k, sx: p.sx * k, sy: p.sy * k }; } ctx.save(); ctx.translate(x, y); ctx.scale(p.sx, p.sy); tag(ctx, 0, 0, s, fill, 1, size); ctx.restore(); };
  const numPop = (ctx, str, x, y, size, t, t0, o = {}) => { const n = pop(t, t0, 1.3); if (n.s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(n.sx, n.sy); kText(ctx, str, 0, 0, size, { fill: o.fill || C.white, line: o.line || C.skyD, outer: C.plum, ow: 0.08, lw: 0.16 }); ctx.restore(); };
  const seg = (t, a, b) => H.ease.inOut(H.clamp((t - a) / (b - a)));
  const SK = { b: '#ffe4d2', s: '#f5bd9f' };

  // ---------- brain + neuron network ----------
  const LOBES = [[-130, -40, 120], [-40, -110, 120], [80, -100, 125], [150, -10, 110], [80, 70, 115], [-60, 70, 120], [-160, 50, 95]];
  const lobePaths = LOBES.map(([a, b, r]) => ellP(a, b, r, r * 0.9));
  const inBrain = (x, y) => LOBES.some(([a, b, r]) => ((x - a) / (r * 0.86)) ** 2 + ((y - b) / (r * 0.78)) ** 2 < 1);
  const NET = (() => {
    const r = H.rng(2026), nodes = [];
    let guard = 0;
    while (nodes.length < 46 && guard++ < 5000) { const x = r.range(-270, 270), y = r.range(-220, 170); if (inBrain(x, y) && nodes.every((n) => Math.hypot(n[0] - x, n[1] - y) > 52)) nodes.push([x, y]); }
    const links = [], seen = new Set();
    nodes.forEach((n, i) => {
      const near = nodes.map((m, j) => [j, Math.hypot(m[0] - n[0], m[1] - n[1])]).filter((q) => q[0] !== i).sort((a, b) => a[1] - b[1]).slice(0, 4);
      near.forEach(([j]) => { const key = Math.min(i, j) + '-' + Math.max(i, j); if (!seen.has(key)) { seen.add(key); links.push({ a: i, b: j, born: r(), keep: r() > 0.4, cut: r(), bend: r.range(-18, 18) }); } });
    });
    return { nodes, links };
  })();
  // grow: 0..1 share of links born; prune: 0..1 share of the doomed links removed; strong: 0..1 used links thicken
  function brain(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const base = o.color || '#ffc9d9', vein = o.vein || '#f09cb6';
    union(ctx, lobePaths, base, 6);
    ctx.save();
    const clip = new Path2D(); lobePaths.forEach((p) => clip.addPath(p)); ctx.clip(clip);
    // soft folds
    ctx.strokeStyle = vein; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.globalAlpha = 0.55;
    [[[-190, -60], [-120, -100], [-60, -40]], [[20, -180], [10, -110], [80, -70]], [[150, -110], [130, -40], [200, -20]], [[-120, 100], [-60, 40], [0, 110]], [[60, 120], [110, 60], [170, 80]]].forEach(([a, b, c]) => { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(b[0], b[1], c[0], c[1]); ctx.stroke(); });
    ctx.globalAlpha = 1;
    // network
    const grow = o.grow == null ? 1 : o.grow, prune = o.prune || 0, strong = o.strong || 0, density = o.density == null ? 1 : o.density;
    const wig = (i) => Math.sin(t * 2.2 + i) * 3;
    NET.links.forEach((L, i) => {
      if (L.born > grow * density) return;
      let a = 1, cutT = 0;
      if (!L.keep && prune > 0) { const u = H.clamp((prune - L.cut * 0.85) / 0.15); if (u >= 1) return; a = 1 - u; cutT = u; }
      const A = NET.nodes[L.a], B = NET.nodes[L.b], mx = (A[0] + B[0]) / 2 + L.bend, my = (A[1] + B[1]) / 2 - L.bend;
      const fresh = H.clamp((grow * density - L.born) / 0.06);
      const ex = A[0] + (B[0] - A[0]) * fresh, ey = A[1] + (B[1] - A[1]) * fresh;
      ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round';
      const th = L.keep ? 1 + strong * 0.9 : 1;
      ctx.beginPath(); ctx.moveTo(A[0], A[1] + wig(L.a)); ctx.quadraticCurveTo(mx, my, ex, ey + wig(L.b) * fresh);
      ctx.strokeStyle = C.plum; ctx.lineWidth = 9 * th; ctx.stroke();
      ctx.strokeStyle = L.keep && strong > 0 ? H.rgba(H.mix('#b9a6f2', '#ffcf3d', strong)) : '#b9a6f2'; ctx.lineWidth = 4.5 * th; ctx.stroke();
      if (cutT > 0 && cutT < 1) { ctx.globalAlpha = 1 - cutT; ctx.fillStyle = C.white; ctx.fill(spark4P(mx, my, 16 * (1 - cutT) + 6, cutT * 2)); }
      ctx.restore();
    });
    NET.nodes.forEach((n, i) => {
      const born = NET.links.some((L) => (L.a === i || L.b === i) && L.born <= grow * density);
      if (!born && i % 3) return;
      const pulse = 1 + Math.max(0, Math.sin(t * 3.2 + i * 1.7)) * 0.25;
      ctx.fillStyle = C.plum; ctx.fill(ellP(n[0], n[1] + wig(i), 13 * pulse, 13 * pulse));
      ctx.fillStyle = i % 4 === 0 ? '#ffe17a' : '#fff6fb'; ctx.fill(ellP(n[0], n[1] + wig(i), 8.5 * pulse, 8.5 * pulse));
    });
    ctx.restore();
    shine(ctx, -150, -120, 44, 22, -0.5, 0.75);
    if (o.face) {
      eye(ctx, -70, 30, 36, 44, '#c0507a', o.eyes || 'normal', -1, o.look || [0, 0]);
      eye(ctx, 70, 30, 36, 44, '#c0507a', o.eyes || 'normal', 1, o.look || [0, 0]);
      blush(ctx, -120, 86, 24, 12); blush(ctx, 120, 86, 24, 12);
      mouth(ctx, 0, 100, 14, o.mouth || 'w');
      if (o.sweat) sweat(ctx, 200, -150, 1.3);
    }
    ctx.restore();
  }

  // ---------- chibi toddler (mint onesie, butter tuft, rattle) ----------
  const HAIR_T = ['#8a5a44', '#6c4434'];
  function toddler(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    // body (sitting)
    const onesie = o.onesie || ['#bfeedd', '#8fd5bd'];
    cel(ctx, ellP(-80, 330, 70, 44), onesie[0], onesie[1], -5, -5, 5); cel(ctx, ellP(80, 330, 70, 44), onesie[0], onesie[1], -5, -5, 5);
    cel(ctx, ellP(-130, 352, 40, 32), SK.b, SK.s, -3, -3, 5); cel(ctx, ellP(130, 352, 40, 32), SK.b, SK.s, -3, -3, 5);
    cel(ctx, rrP(-130, 140, 260, 220, 110), onesie[0], onesie[1], -8, -8, 5);
    cel(ctx, starP(0, 250, 44, -Math.PI / 2 + Math.sin(t * 2) * 0.1), C.butter, C.butterS, -3, -3, 4);
    // arms: left waves the rattle
    const wv = Math.sin(t * 7) * 0.35;
    ctx.save(); ctx.translate(-120, 190); ctx.rotate(-0.9 + wv);
    cel(ctx, rrP(-30, -150, 60, 160, 30), onesie[0], onesie[1], -4, -4, 5); cel(ctx, ellP(0, -160, 34, 32), SK.b, SK.s, -3, -3, 5);
    ctx.strokeStyle = C.plum; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, -170); ctx.lineTo(0, -240); ctx.stroke();
    cel(ctx, ellP(0, -262, 34, 34), C.pinkD, C.pinkS, -3, -3, 5); shine(ctx, -10, -272, 9, 6, -0.5);
    ctx.restore();
    ctx.save(); ctx.translate(120, 200); ctx.rotate(0.5); cel(ctx, rrP(-30, -20, 60, 150, 30), onesie[0], onesie[1], -4, -4, 5); cel(ctx, ellP(0, 140, 34, 32), SK.b, SK.s, -3, -3, 5); ctx.restore();
    // head
    cel(ctx, ellP(-178, 0, 34, 42), SK.b, SK.s, -3, -3, 5); cel(ctx, ellP(178, 0, 34, 42), SK.b, SK.s, -3, -3, 5);
    const head = ellP(0, -10, 185, 165); cel(ctx, head, SK.b, SK.s, -12, -12, 5);
    // hair: soft cap + curl tuft
    const cap = new Path2D(); cap.moveTo(-175, -40); cap.bezierCurveTo(-180, -190, 180, -190, 175, -40);
    [[130, -100], [90, -78], [50, -112], [10, -84], [-30, -116], [-70, -82], [-110, -110], [-150, -84]].forEach(([px, py]) => cap.lineTo(px, py)); cap.closePath();
    cel(ctx, cap, HAIR_T[0], HAIR_T[1], -6, -6, 5);
    const tuft = new Path2D(); tuft.moveTo(-14, -160); tuft.bezierCurveTo(-40, -250, 60, -270, 40, -205); tuft.bezierCurveTo(26, -228, 0, -220, 16, -162); tuft.closePath();
    cel(ctx, tuft, HAIR_T[0], HAIR_T[1], -3, -3, 5);
    ctx.save(); ctx.clip(cap); ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fill(ellP(-60, -130, 60, 14, -0.3)); ctx.restore();
    const ek = o.eyes || 'normal', look = o.look || [0, 0];
    eye(ctx, -72, 20, 50, 62, '#4f8fd6', ek, -1, look); eye(ctx, 72, 20, 50, 62, '#4f8fd6', ek, 1, look);
    blush(ctx, -120, 92, 28, 14); blush(ctx, 120, 92, 28, 14);
    mouth(ctx, 0, 110, 16, o.mouth || 'smile');
    ctx.restore();
  }

  // ---------- props ----------
  function microscope(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-200, 260, 400, 80, 30), '#9aa7d9', '#7584bd', -5, -5, 5);           // base
    const arm = new Path2D(); arm.moveTo(60, 270); arm.bezierCurveTo(200, 160, 190, -80, 80, -170); arm.lineTo(20, -120); arm.bezierCurveTo(110, -40, 110, 140, 0, 270); arm.closePath();
    cel(ctx, arm, '#c6cdf3', '#9aa7d9', -6, -6, 5);
    cel(ctx, rrP(-150, 120, 260, 40, 14), '#e4e8fb', '#c6cdf3', -3, -3, 5);           // stage
    cel(ctx, rrP(-70, 100, 120, 26, 8), '#cbe9fb', '#93c9ee', -2, -2, 4);              // slide
    ctx.save(); ctx.translate(-10, -60); ctx.rotate(-0.42);
    cel(ctx, rrP(-50, -150, 100, 250, 30), '#f3a7c0', '#de7f9f', -5, -5, 5);           // tube
    cel(ctx, rrP(-36, -230, 72, 100, 20), '#fff1a8', '#f3cf6b', -3, -3, 5);           // eyepiece
    cel(ctx, rrP(-34, 96, 68, 70, 16), '#e4e8fb', '#c6cdf3', -3, -3, 5);
    ctx.restore();
    cel(ctx, ellP(150, 120, 34, 34), C.butter, C.butterS, -3, -3, 4); // knob
    ctx.restore();
  }
  function scientistBack(ctx, x, y, s, t) {
    // seen from behind, leaning into the eyepiece: short brown hair, ears, lab coat
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(0.12 + Math.sin(t * 1.4) * 0.02);
    const coat = roundPoly([[-230, 520], [-200, 200], [-80, 140], [80, 140], [200, 200], [230, 520]], 60);
    cel(ctx, coat, C.white, '#dfe5f2', -8, -8, 5);
    ctx.strokeStyle = C.plum; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 170); ctx.lineTo(0, 520); ctx.stroke();
    cel(ctx, ellP(-150, 20, 30, 40), SK.b, SK.s, -3, -3, 5); cel(ctx, ellP(150, 20, 30, 40), SK.b, SK.s, -3, -3, 5);
    cel(ctx, rrP(-50, 90, 100, 80, 26), SK.b, SK.s, -3, -3, 4.5);
    const hair = ellP(0, -10, 158, 150); cel(ctx, hair, '#7b5a4a', '#5e4336', -10, -10, 5);
    ctx.save(); ctx.clip(hair); ctx.strokeStyle = '#5e4336'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 36, -150); ctx.quadraticCurveTo(i * 46, -40, i * 30, 120); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.fill(ellP(-50, -100, 60, 16, -0.4)); ctx.restore();
    // glasses arms peeking
    ctx.strokeStyle = C.plum; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-150, -6); ctx.lineTo(-170, 10); ctx.moveTo(150, -6); ctx.lineTo(170, 10); ctx.stroke();
    ctx.restore();
  }
  function scissors(ctx, x, y, s, open, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    [1, -1].forEach((d) => {
      ctx.save(); ctx.rotate(d * open * 0.45);
      cel(ctx, roundPoly([[0, -10 * d], [210, -4 * d], [0, 18 * d]].map(([a, b]) => [a, b]), 6), '#e4e8fb', '#b5bfe4', -2, -2, 4.5);
      const ring = ellP(-70, 34 * d, 46, 32); ctx.save(); ctx.lineWidth = 30; ctx.strokeStyle = C.plum; ctx.stroke(ring); ctx.lineWidth = 20; ctx.strokeStyle = d > 0 ? C.pinkD : C.skyD; ctx.stroke(ring); ctx.restore();
      ctx.restore();
    });
    cel(ctx, ellP(0, 0, 14, 14), C.butter, C.butterS, -2, -2, 4);
    ctx.restore();
  }
  function snail(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const body = new Path2D(); body.moveTo(-120, 40); body.quadraticCurveTo(-60, 60, 120, 50); body.quadraticCurveTo(150, 20, 130, -30); body.quadraticCurveTo(110, -60, 90, -20); body.lineTo(-110, 10); body.closePath();
    cel(ctx, body, '#ffe0c7', '#f2b88f', -4, -4, 5);
    ctx.strokeStyle = C.plum; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(110, -40); ctx.lineTo(100, -90); ctx.moveTo(130, -38); ctx.lineTo(150, -84); ctx.stroke();
    ctx.fillStyle = C.plum; ctx.fill(ellP(100, -94, 9, 9)); ctx.fill(ellP(152, -88, 9, 9));
    cel(ctx, ellP(-20, -40, 80, 74), C.lav, C.lavS, -6, -6, 5);
    ctx.strokeStyle = C.lavD; ctx.lineWidth = 7; ctx.beginPath(); for (let a = 0; a < 12; a += 0.2) { const r = 60 - a * 4.6; const px = -20 + Math.cos(a) * r, py = -40 + Math.sin(a) * r * 0.92; a === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py); } ctx.stroke();
    ctx.restore();
  }
  function speechB(ctx, x, y, str, size, fill, k, tail) {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.font = `700 ${size}px ${FONT}`; const bw = ctx.measureText(str).width + size * 1.2, bh = size * 1.7;
    bubble(ctx, 0, 0, bw, bh, tail ? [(tail[0] - x) / k, (tail[1] - y) / k] : [0, bh], [1, 1], fill);
    ctx.fillStyle = C.plum; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(str, 0, 3);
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
  function nurseryBg(ctx, t) {
    patBg(ctx, t, '#ffe2d3', '#fff3ea', 'rgba(255,255,255,0.8)', 3, 'stars');
    // window with morning sky top-left, rug
    cel(ctx, rrP(-40, 1480, W + 80, 520, 0), '#ffcdb8', '#f3ad94', 0, -12, 6);
    ctx.save(); ctx.globalAlpha = 0.9; for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 2 ? '#ffd9c9' : '#ffeadf'; ctx.fill(ellP(540, 1640, 520 - i * 70, 110 - i * 14)); } ctx.restore();
    cel(ctx, ellP(150, 1520, 70, 54), C.lav, C.lavS, -4, -4, 5); kText(ctx, 'A', 150, 1540, 64, { line: C.lavD, fill: C.white, shadow: false, lw: 0.14 });
    cel(ctx, rrP(860, 1460, 120, 120, 24), C.sky, C.skyS, -4, -4, 5); kText(ctx, 'B', 920, 1545, 64, { line: C.skyD, fill: C.white, shadow: false, lw: 0.14 });
  }
  function spaceBg(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#d9d1fb'); g.addColorStop(1, '#f1ecff'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    const r = H.rng(77); for (let i = 0; i < 26; i++) { const x = r.range(0, W), y = r.range(120, HH - 200), R = r.range(8, 16), k = 0.6 + 0.4 * Math.sin(t * r.range(2, 4) + i); ctx.fillStyle = i % 3 ? 'rgba(255,255,255,0.9)' : 'rgba(255,225,122,0.9)'; ctx.fill(starP(x, y, R * k, i)); }
    ctx.save(); ctx.globalAlpha = 0.8; ctx.fillStyle = C.white; for (let i = 0; i < 3; i++) ctx.fill(cloudP(((i * 420 + t * 14) % (W + 300)) - 150, 1560 + i * 60, 1.4)); ctx.restore();
  }
  function labBg(ctx, t) {
    ctx.fillStyle = '#fff4e2'; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.strokeStyle = '#f6e3c5'; ctx.lineWidth = 4; for (let y = 160; y < HH; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } for (let x = 0; x < W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, HH); ctx.stroke(); } ctx.restore();
    // shelf with flasks
    cel(ctx, rrP(-20, 640, 300, 26, 10), '#d9a36f', '#b8824f', -3, -3, 5);
    [[60, C.mint, C.mintS], [140, C.pink, C.pinkS], [215, C.sky, C.skyS]].forEach(([x, a, b], i) => { const p = new Path2D(); p.moveTo(x - 14, 560); p.lineTo(x - 14, 590); p.lineTo(x - 34, 640); p.lineTo(x + 34, 640); p.lineTo(x + 14, 590); p.lineTo(x + 14, 560); p.closePath(); cel(ctx, p, a, b, -3, -3, 4); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fill(ellP(x + Math.sin(t * 3 + i) * 6, 610, 5, 5)); });
    cel(ctx, rrP(-40, 1440, W + 80, 600, 0), '#f2d5b0', '#e2bd92', 0, -12, 6);
  }
  function butterBg(ctx, t) { patBg(ctx, t, '#fff0bd', '#fffaf0', 'rgba(243,207,107,0.45)', 61, 'hearts'); }
  function gardenBg(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, '#cdeffc'); g.addColorStop(1, '#eefaff'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.95)'; [[180, 300, 1.1], [820, 240, 1.3], [600, 520, 0.8]].forEach(([x, y, s], i) => ctx.fill(cloudP(((x + t * (10 + i * 4)) % (W + 300)) - 150, y, s))); ctx.restore();
    cel(ctx, ellP(260, 1330, 520, 180), '#b8e6a8', '#94d283', -6, -6, 0); cel(ctx, ellP(860, 1360, 480, 170), '#a6dd96', '#86c975', -6, -6, 0);
    cel(ctx, rrP(-40, 1380, W + 80, 600, 0), '#9ed68d', '#84c473', 0, -12, 6);
    const r = H.rng(88); for (let i = 0; i < 14; i++) { const x = r.range(30, W - 30), y = r.range(1480, 1880); ctx.fillStyle = [C.white, C.butter, C.pink][i % 3]; for (let k = 0; k < 5; k++) ctx.fill(ellP(x + Math.cos(k * 1.256) * 11, y + Math.sin(k * 1.256) * 11, 8, 8)); ctx.fillStyle = C.butterD; ctx.fill(ellP(x, y, 6, 6)); }
  }
  function classBg(ctx, t) {
    patBg(ctx, t, '#cfeaff', '#f2faff', 'rgba(255,255,255,0.75)', 91);
    cel(ctx, rrP(140, 230, 800, 300, 30), '#5f9e83', '#4c866d', -6, -6, 6);
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(200, 470); ctx.quadraticCurveTo(300, 430, 380, 480); ctx.moveTo(760, 300); ctx.lineTo(880, 300); ctx.stroke(); ctx.restore();
    cel(ctx, rrP(-40, 1500, W + 80, 500, 0), '#ffd9a8', '#f2bd85', 0, -12, 6);
  }

  // ---------- scenes ----------
  const hookText = (ctx, t, o = {}) => {
    const wob = Math.sin(t * 3) * 0.02;
    ctx.save(); ctx.translate(540, 330); ctx.rotate(wob); still(ctx, 'YOU PEAKED', 0, 0, 132, { line: '#ff8fb1', fill: C.white }); ctx.restore();
    ctx.save(); ctx.translate(540, 490); ctx.rotate(-wob); still(ctx, 'AT 2?', 0, 0, 150, { line: '#43b37c', fill: C.butter }); ctx.restore();
  };
  function hookScene(ctx, t, o = {}) {
    nurseryBg(ctx, t);
    // big brain above the toddler, already packed with connections at t = 0
    const by = 880 + bob(t, 0.4, 10);
    toddler(ctx, 540, 1235 + bob(t, 1.3, 6), 0.95, t, { eyes: o.eyes || 'normal', mouth: o.mouth || 'smile', look: o.look || [0, -0.6] });
    // thought dots from head to brain
    [[600, 1060, 16], [640, 1010, 22]].forEach(([x, y, r]) => union(ctx, [ellP(x, y + bob(t, x, 4), r, r)], C.white, 4));
    brain(ctx, 540, by, 1.32, t, { grow: 1 });
    flashSpark(ctx, t, [[150, 760, 30, 0], [930, 730, 34, 1.7], [210, 1060, 24, 3.1], [880, 1100, 26, 4.4]]);
  }
  const flashSpark = (ctx, t, pts) => pts.forEach(([x, y, R, ph], i) => { const k = Math.max(0, Math.sin(t * 3.2 + ph)); if (k > 0.15) sparkle(ctx, x, y, R * (0.5 + 0.5 * k), i % 2 ? C.butter : C.white, 0, 4); });
  function adultBrain(ctx, x, y, s, t) { brain(ctx, x, y, s, t, { grow: 1, prune: 1, color: '#e9dcff', vein: '#c6b4f0' }); }

  const scenes = [
    // 0: hook (full frame at t = 0)
    { s: 0, draw(ctx, t) {
      const sx = w(0, 'sixty') - 0.15, yo = w(0, 'you') - 0.15, wh = w(0, 'why') - 0.1;
      hookScene(ctx, t, { eyes: t > wh ? 'shock' : 'normal', mouth: t > wh ? 'o' : 'smile' });
      hookText(ctx, t);
      // +60% badge lands on "sixty"
      if (t > sx) { const p = pop(t, sx, 1.2); ctx.save(); ctx.translate(880, 660); ctx.rotate(0.12); ctx.scale(p.sx, p.sy); cel(ctx, starP(0, 0, 140, -Math.PI / 2, 0.62, 8), C.butterD, C.butterS, -6, -6, 5); kText(ctx, '+60%', 0, 22, 70, { line: C.pinkD, fill: C.white, outer: C.plum, ow: 0.08, lw: 0.14 }); ctx.restore(); impactLines(ctx, 880, 660, 150, t, sx); }
      // "you now": small adult brain with fewer links on "you"
      if (t > yo) { const p = pop(t, yo); ctx.save(); ctx.translate(170, 1330); ctx.scale(p.sx, p.sy); adultBrain(ctx, 0, 0, 0.36, t); ctx.restore(); label(ctx, 'YOU NOW', 170, 1440, 46, t, yo + 0.05, C.lav); }
      if (t > wh) { kana(ctx, '?!', 830, 1050, 110, 0.2, pop(t, wh).s, C.pinkD); sweat(ctx, 760, 1010, 1.1 * pop(t, wh).s); }
    } },
    // 1: baby brain wiring like crazy, then deleting
    { s: sceneT[1], draw(ctx, t) {
      spaceBg(ctx, t);
      const wi = w(1, 'wired') - 0.15, cr = w(1, 'crazy') - 0.15, th = w(2, 'thousands') - 0.15, sc = w(2, 'second') - 0.15, de = w(3, 'deleting') - 0.15, T = sceneT[1];
      const grow = H.lerp(0.25, 1, seg(t, wi, sc + 0.4)), prune = seg(t, de, de + 1.3);
      const zoom = 1 + 0.08 * seg(t, T, sceneT[2]);
      ctx.save(); ctx.translate(540, 1000); ctx.scale(zoom, zoom); ctx.translate(-540, -1000);
      if (t > cr && t < de) speedLines(ctx, t, 540, 1000, 11, 'rgba(255,255,255,0.95)');
      const [qx, qy] = squash(t, de, 0.18);
      ctx.save(); ctx.translate(540, 1000); ctx.scale(qx, qy);
      brain(ctx, 0, bob(t, 0, 8), 1.6, t, { grow, prune, face: true, eyes: t > de ? 'shock' : (t > cr ? 'star' : 'happy'), mouth: t > de ? 'O' : 'smile', sweat: t > de + 0.3 });
      ctx.restore();
      ctx.restore();
      label(ctx, 'BABY BRAIN', 540, 330, 64, t, T + 0.1, C.mint, th);
      // counter
      if (t > th && t < de) {
        const n = Math.floor(H.lerp(0, 1000, seg(t, th, sc + 0.1)) / 10) * 10;
        numPop(ctx, (n >= 1000 ? '1,000s' : String(n)), 540, 400, 140, t, th, { line: C.lavD });
        label(ctx, 'EVERY SECOND', 540, 520, 58, t, sc - 0.05, C.butter);
      }
      if (t > de) { big(ctx, 'DELETE!', 540, 440, 150, t, de, { line: C.red, fill: C.white }); impactLines(ctx, 540, 1000, 420, t, de, 12); }
    } },
    // 2: lab: microscope, then the rise-and-fall graph
    { s: sceneT[2], draw(ctx, t) {
      labBg(ctx, t);
      const sev = w(4, '1970s') - 0.15, sy = w(4, 'synapses') - 0.15, mi = w(4, 'microscope') - 0.15, wa = w(5, 'watched') - 0.2, ri = w(5, 'rise') - 0.15, fa = w(5, 'fall') - 0.15;
      const away = seg(t, wa - 0.2, wa + 0.45);
      // microscope + scientist slide to the left and shrink when the graph arrives
      ctx.save(); ctx.translate(540 - 340 * away, 1140 + 260 * away); ctx.scale(1 - 0.55 * away, 1 - 0.55 * away); ctx.translate(-540, -1140);
      microscope(ctx, 640, 1080, 1.25, t);
      scientistBack(ctx, 330, 1050, 0.95, t);
      ctx.restore();
      if (away < 1) {
        numPop(ctx, '1970s', 540, 380, 150, t, sev, { line: C.pinkD, fill: C.butter });
        // lens view of synapses
        const lp = pop(t, sy, 0.9).s * (1 - away);
        if (lp > 0) {
          ctx.save(); ctx.translate(800, 690); ctx.scale(lp, lp);
          const lens = ellP(0, 0, 190, 190); ctx.save(); ctx.clip(lens); ctx.fillStyle = '#fbe9f2'; ctx.fillRect(-200, -200, 400, 400);
          const r = H.rng(5); for (let i = 0; i < 14; i++) { const x = r.range(-150, 150), y = r.range(-150, 150), a = r() * TAU; ctx.strokeStyle = C.plum; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * 50, y - Math.sin(a) * 50); ctx.lineTo(x, y); ctx.stroke(); ctx.strokeStyle = '#b9a6f2'; ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = C.plum; ctx.fill(ellP(x, y, 14, 14)); ctx.fillStyle = '#ffe17a'; ctx.fill(ellP(x, y, 9, 9)); }
          ctx.restore(); ctx.lineWidth = 30; ctx.strokeStyle = C.plum; ctx.stroke(lens); ctx.lineWidth = 20; ctx.strokeStyle = C.butterD; ctx.stroke(lens); shine(ctx, -80, -90, 30, 16, -0.6);
          ctx.restore();
          label(ctx, 'SYNAPSES', 800, 930, 52, t, sy + 0.05, C.pink);
        }
        if (t > mi && away < 0.5) sparkle(ctx, 610, 840, 30 + 10 * Math.sin(t * 8), C.white, t, 4);
      }
      // graph card
      const gp = pop(t, wa, 0.8).s;
      if (gp > 0) {
        ctx.save(); ctx.translate(560, 820); ctx.scale(gp, gp); ctx.translate(-560, -820);
        cel(ctx, rrP(110, 480, 900, 700, 40), C.white, '#f4ead8', -6, -6, 6);
        ctx.fillStyle = C.plum; ctx.font = `700 46px ${FONT}`; ctx.textAlign = 'center';
        ctx.save(); ctx.translate(170, 830); ctx.rotate(-Math.PI / 2); ctx.fillText('SYNAPSES', 0, 0); ctx.restore();
        ctx.strokeStyle = C.plum; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(230, 540); ctx.lineTo(230, 1060); ctx.lineTo(970, 1060); ctx.stroke();
        const X = [250, 420, 690, 930], lab = ['BIRTH', 'AGE 2', 'TEENS', 'ADULT'];
        ctx.font = `700 44px ${FONT}`; lab.forEach((s, i) => ctx.fillText(s, X[i], 1125));
        // curve: rises to a peak near age 2 (about 1.6x the adult level), falls to adult
        const pts = bez([250, 900], [330, 880], [340, 620], [420, 610], 30).concat(bez([420, 610], [520, 600], [600, 760], [690, 800], 30).slice(1)).concat(bez([690, 800], [780, 830], [860, 830], [930, 835], 30).slice(1));
        const prog = H.clamp(0.5 * seg(t, ri, ri + 0.4) + 0.5 * seg(t, fa, fa + 0.55));
        if (prog > 0) {
          const n = Math.max(2, Math.floor(pts.length * prog));
          ctx.beginPath(); pts.slice(0, n).forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
          ctx.strokeStyle = C.plum; ctx.lineWidth = 22; ctx.stroke(); ctx.strokeStyle = '#ff8fb1'; ctx.lineWidth = 12; ctx.stroke();
          const tip = pts[n - 1]; cel(ctx, ellP(tip[0], tip[1], 20, 20), C.butterD, C.butterS, -3, -3, 5);
        }
        if (prog >= 0.5) { const p = pop(t, ri + 0.4).s; ctx.save(); ctx.translate(420, 610); ctx.scale(p, p); cel(ctx, starP(0, 0, 40), C.butterD, C.butterS, -3, -3, 4.5); ctx.restore(); label(ctx, 'PEAK', 420, 540, 50, t, ri + 0.4, C.butter); }
        if (prog > 0.95) label(ctx, 'ADULT', 860, 740, 46, t, fa + 0.55, C.lav);
        ctx.restore();
        big(ctx, 'RISE', 330, 360, 120, t, ri, { line: C.mintD });
        big(ctx, 'FALL', 760, 360, 120, t, fa, { line: C.red, fill: C.white });
      }
    } },
    // 3: why throw them away? a brain that keeps everything is slow and noisy
    { s: sceneT[3], draw(ctx, t) {
      butterBg(ctx, t);
      const wh = w(6, 'why') - 0.15, ev = w(7, 'everything') - 0.15, sl = w(7, 'slow') - 0.15, no = w(7, 'noisy') - 0.15;
      big(ctx, 'WHY TOSS', 540, 330, 120, t, wh, { line: C.pinkD });
      big(ctx, 'THEM?', 540, 480, 130, t, wh + 0.25, { line: C.skyD, fill: C.butter });
      const tangle = seg(t, ev, ev + 0.6), shake = t > no ? Math.sin(t * 40) * 6 : 0;
      ctx.save(); ctx.translate(540 + shake, 1050);
      // extra tangled scribbles for "keeps everything"
      brain(ctx, 0, bob(t, 0.3, 6), 1.45, t, { grow: 1, face: true, eyes: t > sl ? 'swirl' : 'normal', mouth: t > sl ? 'wobble' : 'w', sweat: t > sl });
      if (tangle > 0) {
        const r = H.rng(44); ctx.save(); ctx.globalAlpha = tangle; ctx.strokeStyle = '#a78bdc'; ctx.lineWidth = 6; ctx.lineCap = 'round';
        for (let i = 0; i < 9; i++) { ctx.beginPath(); let x = r.range(-260, 260), y = r.range(-230, 150); ctx.moveTo(x, y); for (let k = 0; k < 6; k++) { x += r.range(-90, 90); y += r.range(-70, 70); ctx.lineTo(H.clamp(x, -300, 300), H.clamp(y, -260, 190)); } ctx.stroke(); }
        ctx.restore();
      }
      ctx.restore();
      if (t > sl) { snail(ctx, 250 + (t - sl) * 18, 1540, 1.0 * pop(t, sl).s, t); label(ctx, 'SLOW', 250, 1400, 64, t, sl, C.peach); }
      if (t > no) {
        const k = pop(t, no).s; ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 8; ctx.lineCap = 'round';
        for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let x = 0; x <= 160; x += 8) { const y = Math.sin(x * 0.12 + t * 20 + i) * 18 * k; x ? ctx.lineTo(720 + x, 1380 + i * 60 + y) : ctx.moveTo(720 + x, 1380 + i * 60 + y); } ctx.stroke(); }
        ctx.restore(); label(ctx, 'NOISY', 800, 1580, 64, t, no, C.pink);
      }
    } },
    // 4: garden: links you use get stronger, the rest get pruned
    { s: sceneT[4], draw(ctx, t) {
      gardenBg(ctx, t);
      const li = w(8, 'links') - 0.15, st = w(8, 'stronger') - 0.15, tr = w(9, 'trimmed') - 0.15, pr = w(9, 'pruning') - 0.15, te = w(9, 'teens') - 0.15;
      const strong = seg(t, st - 0.2, st + 0.5), prune = seg(t, tr - 0.05, te + 0.2);
      // neuron-shaped bush: trunk + branches, doomed branches get snipped
      ctx.save(); ctx.translate(540, 1580); ctx.scale(1.15, 1.15);
      const trunk = new Path2D(); trunk.moveTo(-50, 0); trunk.quadraticCurveTo(-30, -200, -20, -330); trunk.lineTo(20, -330); trunk.quadraticCurveTo(30, -200, 50, 0); trunk.closePath();
      cel(ctx, trunk, '#c98a5c', '#a46a43', -4, -4, 5);
      const r = H.rng(9), BR = [];
      for (let i = 0; i < 14; i++) { const a = -Math.PI / 2 + (i - 6.5) * 0.2 + r.range(-0.05, 0.05), len = r.range(260, 460), keep = [0, 2, 3, 5, 7, 8, 10, 12].includes(i); BR.push({ a, len, keep, cut: r() }); }
      BR.forEach((b, i) => {
        let alpha = 1, drop = 0;
        if (!b.keep) { const u = H.clamp((prune - b.cut * 0.8) / 0.2); alpha = 1 - u; drop = u; if (u >= 1) return; }
        const ex = Math.cos(b.a) * b.len, ey = -330 + Math.sin(b.a) * b.len, mx = Math.cos(b.a) * b.len * 0.5 + (i % 2 ? 30 : -30), my = -330 + Math.sin(b.a) * b.len * 0.5;
        ctx.save(); ctx.globalAlpha = alpha; ctx.translate(drop * (i % 2 ? 60 : -60), drop * 260); ctx.rotate(drop * (i % 2 ? 0.5 : -0.5));
        const wdt = b.keep ? 14 + strong * 12 : 12;
        ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -330); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.strokeStyle = C.plum; ctx.lineWidth = wdt + 10; ctx.stroke(); ctx.strokeStyle = b.keep ? H.rgba(H.mix('#a46a43', '#e0a060', strong)) : '#b49a8a'; ctx.lineWidth = wdt; ctx.stroke();
        const leafC = b.keep ? H.rgba(H.mix('#7fd08a', '#5cc06d', strong)) : '#c9d3a8';
        cel(ctx, ellP(ex, ey, 62 + (b.keep ? strong * 16 : 0), 52 + (b.keep ? strong * 14 : 0)), leafC, H.rgba(H.mix(leafC, C.plum, 0.2)), -5, -5, 5);
        if (b.keep && strong > 0.5) sparkle(ctx, ex + 30, ey - 40, 18 + 6 * Math.sin(t * 6 + i), C.butter, 0, 3.5);
        ctx.restore();
      });
      ctx.restore();
      // scissors snipping the dull branches
      if (t > tr - 0.2 && t < te + 0.6) {
        const live = BR.filter((b) => !b.keep).sort((a, b) => a.cut - b.cut);
        const idx = Math.min(live.length - 1, Math.floor(H.clamp((prune) / 0.95) * live.length)), b = live[idx];
        const sx = 540 + 1.15 * Math.cos(b.a) * b.len * 0.55, sy = 1580 + 1.15 * (-330 + Math.sin(b.a) * b.len * 0.55);
        scissors(ctx, sx + 40, sy + 30, 1.3, Math.abs(Math.sin(t * 12)), -2.2);
      }
      label(ctx, 'USED = STRONGER', 540, 300, 66, t, st, C.mint);
      if (t > tr) big(ctx, 'PRUNING', 540, 470, 120, t, pr, { line: C.mintD, fill: C.butter });
      if (t > te) label(ctx, 'UNTIL YOUR TEENS', 540, 580, 54, t, te, C.peach);
      if (t > li && t < st) label(ctx, 'USE IT', 540, 450, 70, t, li, C.butter);
    } },
    // 5: why kids pick up languages so fast
    { s: sceneT[5], draw(ctx, t) {
      classBg(ctx, t);
      const la = w(10, 'languages') - 0.15, fa = w(10, 'fast') - 0.15, ki = w(10, 'kids') - 0.15;
      if (t > fa) speedLines(ctx, t, 540, 1200, 21, 'rgba(255,255,255,0.95)', 30, 430);
      toddler(ctx, 540, 1150 + bob(t, 0, 10), 1.0, t, { eyes: t > fa ? 'star' : 'happy', mouth: 'smile', onesie: ['#ffd1dc', '#f2a9bb'] });
      speechB(ctx, 230, 760, 'HOLA!', 68, C.butter, pop(t, la).s, [330, 880]);
      speechB(ctx, 820, 700, 'BONJOUR!', 62, C.mint, pop(t, la + 0.22).s, [740, 860]);
      speechB(ctx, 560, 620, 'CIAO!', 68, C.pink, pop(t, la + 0.44).s, [560, 760]);
      ctx.save(); ctx.fillStyle = C.white; ctx.font = `700 64px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('A  B  C', 540, 410); ctx.restore();
      if (t > fa) big(ctx, 'FAST!', 540, 1610, 120, t, fa, { line: C.pinkD, fill: C.white });
      if (t < la) label(ctx, 'KIDS', 540, 700, 70, t, ki, C.sky);
    } },
    // 6: loop to the hook
    { s: sceneT[6], draw(ctx, t) {
      const sk = w(11, 'skill') - 0.15, st = w(11, 'started') - 0.15;
      hookScene(ctx, t, { eyes: t > st ? 'star' : 'normal' });
      big(ctx, 'WHICH', 540, 330, 132, t, sk - 0.25, { line: '#ff8fb1' });
      big(ctx, 'SKILL?', 540, 490, 150, t, sk, { line: '#43b37c', fill: C.butter });
      label(ctx, 'COMMENT!', 540, 1700 - 40, 62, t, st, C.mint);
      if (t > st) confetti(ctx, t, st, 540, 900, 36, 91);
    } },
  ];
  // transitions: star / heart iris wipes (the style's own), alternating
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
    const snip = (at) => { k.play('click', at, { gain: 0.45, minor: true }); k.noise(at + 0.01, { dur: 0.06, color: 'white', filter: 'highpass', f: [[0, 4000], [0.06, 7000]], q: 0.7, gain: 0.15, a: 0.003, minor: true }); };
    scenes.slice(1).forEach((sc) => { k.play('whoosh', sc.s - 0.22, { dur: 0.45, gain: 0.3 }); k.play('sparkle', sc.s, { n: 4, gain: 0.3 }); });
    // hook
    k.play('sparkle', 0.05, { n: 5, gain: 0.35 }); pop_(0.08, 650, 0.6, 0, false);
    big_(w(0, 'sixty') - 0.15, 'G5'); k.play('stamp', w(0, 'sixty') - 0.1, { gain: 0.35 });
    pop_(w(0, 'you') - 0.15, 500, 0.6, -0.4, false); k.play('error', w(0, 'why') - 0.1, { f: 'C4', gain: 0.2 });
    // wiring
    k.play('riser', w(1, 'wired') - 0.15, { dur: 1.4, gain: 0.22 });
    for (let i = 0; i < 16; i++) k.play('blip', w(1, 'wired') + i * 0.14, { f: 'E6', type: 'sine', gain: 0.3, minor: true });
    k.play('sparkle', w(1, 'crazy') - 0.1, { n: 6, gain: 0.4 });
    for (let i = 0; i < 12; i++) k.play('tick', w(2, 'thousands') - 0.15 + i * 0.16, { f: 1800 + i * 80, gain: 0.2, minor: true });
    k.play('success', w(2, 'second') - 0.1, { f: 'C6', gain: 0.4 });
    k.play('error', w(3, 'deleting') - 0.15, { f: 'A3', gain: 0.3 }); for (let i = 0; i < 6; i++) snip(w(3, 'deleting') + i * 0.18);
    // lab
    k.play('stamp', w(4, '1970s') - 0.15, { gain: 0.4 }); big_(w(4, '1970s') - 0.1, 'G5');
    pop_(w(4, 'synapses') - 0.15, 800, 0.6, 0.4, false); k.play('click', w(4, 'microscope') - 0.1, { gain: 0.4 });
    k.play('paper', w(5, 'watched') - 0.25, { gain: 0.4 });
    k.play('riser', w(5, 'rise') - 0.15, { dur: 0.5, gain: 0.3 }); big_(w(5, 'rise') + 0.25, 'C6');
    k.noise(w(5, 'fall') - 0.15, { dur: 0.6, color: 'pink', filter: 'lowpass', f: [[0, 2000], [0.6, 300]], q: 0.6, gain: 0.18, a: 0.02 }); k.play('tock', w(5, 'fall') + 0.4, { f: 400, gain: 0.4 });
    // why
    big_(w(6, 'why') - 0.15, 'E6');
    for (let i = 0; i < 5; i++) k.play('swish', w(7, 'everything') - 0.15 + i * 0.1, { gain: 0.2, minor: true });
    k.play('error', w(7, 'slow') - 0.15, { f: 'A3', gain: 0.22 });
    for (let i = 0; i < 8; i++) k.play('blip', w(7, 'noisy') - 0.15 + i * 0.05, { f: i % 2 ? 'C5' : 'F5', type: 'square', gain: 0.18, minor: true });
    // garden
    pop_(w(8, 'links') - 0.15, 700, 0.5); k.play('success', w(8, 'stronger') - 0.1, { f: 'E6', gain: 0.4 }); k.play('sparkle', w(8, 'stronger'), { n: 6, gain: 0.4 });
    for (let i = 0; i < 6; i++) snip(w(9, 'trimmed') - 0.1 + i * 0.4);
    big_(w(9, 'pruning') - 0.15, 'G5'); pop_(w(9, 'teens') - 0.15, 900, 0.6, 0, false);
    // languages
    [0, 0.22, 0.44].forEach((d, i) => pop_(w(10, 'languages') - 0.15 + d, 700 + i * 160, 0.6, (i - 1) * 0.5, false));
    k.play('whoosh', w(10, 'fast') - 0.2, { dur: 0.4, gain: 0.35 }); k.play('jump', w(10, 'fast') - 0.1, { gain: 0.3 });
    // end
    big_(w(11, 'skill') - 0.15, 'E6');
    k.play('success', w(11, 'started') - 0.1, { f: 'C6', gain: 0.5 }); k.play('sparkle', w(11, 'started'), { n: 8, gain: 0.6 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
