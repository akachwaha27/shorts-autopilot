// ===== Kawaii Anime, vertical: "How can breathing stretch your face?" (mouth breathing and facial growth) =====
(function () {
  // ---------- Kawaii anime: warm-brown outlines, one cel-shadow tone, glossy anime eyes; side-profile x-ray kid, mint-to-dusk morph, sage 1981 lab with a rhesus monkey, sky clinic, butter growth-chart wall ----------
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
  const P_ = [{"s": 0.25, "e": 3.72, "text": "Mouth breathing can stretch your face longer, and you'd never notice.", "words": [["mouth", 0.25], ["breathing", 0.56], ["can", 1.12], ["stretch", 1.3], ["your", 1.74], ["face", 1.98], ["longer", 2.23], ["and", 2.6], ["youd", 2.79], ["never", 3.04], ["notice", 3.35]]}, {"s": 4.12, "e": 5.31, "text": "Breathe through your nose,", "words": [["breathe", 4.12], ["through", 4.5], ["your", 4.88], ["nose", 5.09]]}, {"s": 5.31, "e": 6.45, "text": "and your lips stay closed.", "words": [["and", 5.31], ["your", 5.47], ["lips", 5.69], ["stay", 5.91], ["closed", 6.12]]}, {"s": 6.92, "e": 8.87, "text": "Your tongue rests on the roof of your mouth,", "words": [["your", 6.92], ["tongue", 7.14], ["rests", 7.48], ["on", 7.75], ["the", 7.87], ["roof", 8.03], ["of", 8.26], ["your", 8.37], ["mouth", 8.59]]}, {"s": 9.07, "e": 12.47, "text": "and that soft push helps a growing upper jaw spread wide.", "words": [["and", 9.07], ["that", 9.29], ["soft", 9.59], ["push", 9.88], ["helps", 10.18], ["a", 10.55], ["growing", 10.62], ["upper", 11.14], ["jaw", 11.51], ["spread", 11.73], ["wide", 12.17]]}, {"s": 12.82, "e": 13.93, "text": "But breathe through your mouth,", "words": [["but", 12.82], ["breathe", 12.95], ["through", 13.25], ["your", 13.55], ["mouth", 13.72]]}, {"s": 14.05, "e": 15.4, "text": "and your jaw hangs open.", "words": [["and", 14.05], ["your", 14.26], ["jaw", 14.55], ["hangs", 14.76], ["open", 15.12]]}, {"s": 15.79, "e": 16.44, "text": "Your tongue drops,", "words": [["your", 15.79], ["tongue", 15.97], ["drops", 16.23]]}, {"s": 16.5, "e": 18.65, "text": "and the face can grow longer and narrower.", "words": [["and", 16.5], ["the", 16.69], ["face", 16.88], ["can", 17.13], ["grow", 17.32], ["longer", 17.58], ["and", 17.96], ["narrower", 18.15]]}, {"s": 18.99, "e": 23.87, "text": "In 1981, scientists plugged young monkeys' noses with silicone.", "words": [["in", 18.99], ["1981", 19.18], ["scientists", 19.56], ["plugged", 20.49], ["young", 21.15], ["monkeys", 21.62], ["noses", 22.27], ["with", 22.74], ["silicone", 23.12]]}, {"s": 24.33, "e": 25.38, "text": "Forced to mouth-breathe,", "words": [["forced", 24.33], ["to", 24.65], ["mouthbreathe", 24.75]]}, {"s": 25.59, "e": 28.13, "text": "their faces grew longer and their bites changed.", "words": [["their", 25.59], ["faces", 25.91], ["grew", 26.23], ["longer", 26.48], ["and", 26.86], ["their", 27.05], ["bites", 27.37], ["changed", 27.69]]}, {"s": 28.6, "e": 29.83, "text": "Doctors have a name for it:", "words": [["doctors", 28.6], ["have", 29.01], ["a", 29.24], ["name", 29.3], ["for", 29.54], ["it", 29.71]]}, {"s": 30.07, "e": 31.25, "text": "long face syndrome.", "words": [["long", 30.07], ["face", 30.36], ["syndrome", 30.66]]}, {"s": 31.7, "e": 34.96, "text": "It mostly happens in kids, while faces are still growing.", "words": [["it", 31.7], ["mostly", 31.85], ["happens", 32.27], ["in", 32.77], ["kids", 32.91], ["while", 33.19], ["faces", 33.55], ["are", 33.9], ["still", 34.11], ["growing", 34.47]]}, {"s": 35.33, "e": 37.42, "text": "So, which way are you breathing right now?", "words": [["so", 35.33], ["which", 35.46], ["way", 35.77], ["are", 35.96], ["you", 36.15], ["breathing", 36.34], ["right", 36.91], ["now", 37.23]]}];
  const w = (i, word, n = 1) => { let k = 0; const f = P_[i].words.find((x) => x[0] === word && ++k === n); if (!f) throw new Error('no word ' + word); return f[1]; };
  const BEATS = [
    { id: 'hook', s: 0, e: P_[0].e, on: 'FULL FRAME at 0 s: big finished anime kid, mouth open, lavender breath puffs flowing in, NOSE OR MOUTH? hook text; face stretches with up/down arrows on "stretch", sweat drop on "notice"' },
    { id: 'nose', s: P_[1].s, e: P_[4].e, on: 'side-profile kid on mint: mint air dots flow into the NOSE, lips close on "closed", x-ray lens: tongue rises to the palate on "rests/roof", push arrows on "push", upper-jaw arch card widens on "wide" (WIDE JAW)' },
    { id: 'mouth', s: P_[5].s, e: P_[8].e, on: 'same profile, background morphs to dusk lavender: air flows into the MOUTH, jaw swings open on "open", tongue drops on "drops", lower face stretches and arch narrows on "longer/narrower"' },
    { id: 'monkeys', s: P_[9].s, e: P_[11].e, on: 'sage 1981 lab: anime rhesus monkey; silicone plugs fly into its nostrils on "plugged", mouth opens on "mouth-breathe", face stretches next to a ruler on "longer", tooth chip BITE CHANGED on "bites"' },
    { id: 'name', s: P_[12].s, e: P_[13].e, on: 'sky clinic: chibi doctor with head mirror and clipboard; LONG FACE / SYNDROME written on "long face syndrome"' },
    { id: 'kids', s: P_[14].s, e: P_[14].e, on: 'butter wall growth chart: kid grows taller mark by mark, MOSTLY KIDS on "kids", STILL GROWING on "growing"' },
    { id: 'end', s: P_[15].s, e: P_[15].e, on: 'the hook kid again between NOSE and MOUTH buttons, WHICH WAY? on "which", COMMENT! on "now" (loops to hook)' },
  ];
  const DURATION = P_[P_.length - 1].e + 1.0;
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

  // ---------- palette for this film ----------
  const KID = { hair: ['#8a5a3c', '#6b4229'], shirt: ['#ffb38a', '#f08d62'], iris: '#c0723a' };
  const AIRN = '#43b37c', AIRM = '#8f7fe0';

  // moving air dots along a path (breath stream)
  function flow(ctx, pts, t, col, k = 1, r = 11, gap = 46, speed = 260) {
    if (k <= 0) return;
    const L = plen(pts), off = (t * speed) % gap;
    for (let d = off; d < L * k; d += gap) {
      const [x, y] = along(pts, d), fade = H.clamp(d / 60) * H.clamp((L * k - d) / 60);
      ctx.save(); ctx.globalAlpha = fade; ctx.fillStyle = C.plum; ctx.fill(ellP(x, y, r + 4, r + 4)); ctx.fillStyle = col; ctx.fill(ellP(x, y, r, r)); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fill(ellP(x - r * 0.3, y - r * 0.3, r * 0.3, r * 0.3)); ctx.restore();
    }
  }
  function puff(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); union(ctx, [cloudP(0, 0, 0.45)], col, 4); ctx.restore(); }
  function vArrow(ctx, x, y, len, s, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const shaft = rrP(-12, -len / 2 + 40, 24, len - 80, 12);
    const up = roundPoly([[0, -len / 2], [38, -len / 2 + 50], [-38, -len / 2 + 50]], 8), dn = roundPoly([[0, len / 2], [38, len / 2 - 50], [-38, len / 2 - 50]], 8);
    union(ctx, [shaft, up, dn], col, 4.5); ctx.restore();
  }
  function hArrow(ctx, x, y, len, s, col, dir = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s);
    union(ctx, [rrP(-len / 2, -11, len - 30, 22, 11), roundPoly([[len / 2, 0], [len / 2 - 44, -34], [len / 2 - 44, 34]], 8)], col, 4.5); ctx.restore();
  }

  // ---------- side-profile kid (faces right). o: t, open 0..1, tongue 0..1 (1 = up on the palate), long 0..1, cut (x-ray lens 0..1), eyes, push ----------
  function profile(ctx, x, y, s, o = {}) {
    const t = o.t || 0, L = (o.long || 0) * 70, open = o.open || 0, ang = open * 0.3, nx = 1 - (o.long || 0) * 0.06;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * nx, s);
    // shirt + neck
    cel(ctx, rrP(-250, 255 + L, 420, 380, 140), KID.shirt[0], KID.shirt[1], -10, -10, 5);
    cel(ctx, rrP(-90, 110 + L * 0.6, 110, 190, 40), SK.b, SK.s, -6, -6, 4.5);
    // back hair
    cel(ctx, ellP(-50, -110, 205, 200), KID.hair[0], KID.hair[1], -10, -10, 5);
    cel(ctx, rrP(-220, -90, 120, 200, 60), KID.hair[0], KID.hair[1], -5, -5, 5);
    // mouth interior (shows when the jaw drops)
    const inner = new Path2D(); inner.moveTo(198, 100); inner.lineTo(90, 100); inner.lineTo(90, 172 + L); inner.lineTo(186, 172 + L); inner.closePath();
    ctx.fillStyle = '#7e2f4b'; ctx.fill(inner);
    // lower jaw, rotating about the jaw joint
    ctx.save(); ctx.translate(-70, 40); ctx.rotate(ang); ctx.translate(70, -40);
    const jaw = new Path2D();
    jaw.moveTo(-95, 20); jaw.lineTo(-75, 150 + L); jaw.quadraticCurveTo(10, 212 + L, 150, 200 + L); jaw.quadraticCurveTo(192, 196 + L, 186, 160 + L * 0.85);
    jaw.quadraticCurveTo(180, 140 + L * 0.5, 200, 126 + L * 0.3); jaw.quadraticCurveTo(190, 110, 160, 108); jaw.lineTo(-95, 20); jaw.closePath();
    cel(ctx, jaw, SK.b, SK.s, -6, -8, 5);
    // lower teeth + tongue when open
    ctx.restore();
    // upper head: cranium + face front (nose, upper lip)
    const cran = ellP(0, -95, 195, 185);
    const face = roundPoly([[40, -250], [150, -180], [184, -70], [180, -22], [236, 42], [190, 66], [200, 92], [178, 108], [40, 112], [-80, 60]], 18);
    union(ctx, [cran, face], SK.b, 5);
    // ear
    cel(ctx, ellP(-40, -10, 34, 48), SK.b, SK.s, -4, -4, 4.5);
    ctx.save(); ctx.strokeStyle = SK.d; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(-38, -10, 18, -1.2, 1.4); ctx.stroke(); ctx.restore();
    // bangs + hair shine
    const bang = roundPoly([[-200, -40], [-180, -215], [-40, -295], [120, -265], [196, -160], [166, -118], [146, -150], [124, -92], [86, -142], [46, -108], [6, -160], [-60, -116], [-120, -70]], 30);
    cel(ctx, bang, KID.hair[0], KID.hair[1], -8, -8, 5);
    ctx.save(); ctx.clip(bang); ctx.fillStyle = 'rgba(255,255,255,0.32)'; ctx.fill(ellP(-30, -235, 80, 16, -0.15)); ctx.restore();
    // eye (side view, glossy), brow, blush
    eye(ctx, 122, -36, 25, 44, KID.iris, o.eyes || 'normal', 1, o.look || [0.8, 0]);
    ctx.save(); ctx.strokeStyle = KID.hair[1]; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(98, -104 + (o.worry ? 10 : 0)); ctx.lineTo(156, -98); ctx.stroke(); ctx.restore();
    blush(ctx, 120, 40, 28, 13);
    // nostril + lip line
    ctx.save(); ctx.strokeStyle = SK.d; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(206, 52, 9, 0.2, 2.6); ctx.stroke(); ctx.restore();
    if (o.sweat) sweat(ctx, -150, -230, 1.3);
    // x-ray lens: palate, tongue, teeth
    const cut = o.cut || 0;
    if (cut > 0) {
      const lx = 112, ly = 120 + L * 0.4, R = 108 * cut;
      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, R, 0, TAU); ctx.clip();
      ctx.fillStyle = '#fff3f6'; ctx.fillRect(lx - R, ly - R, R * 2, R * 2);
      // palate (roof of the mouth)
      ctx.lineCap = 'round'; ctx.strokeStyle = C.plum; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(190, 100); ctx.quadraticCurveTo(120, 30, 20, 78); ctx.stroke();
      ctx.strokeStyle = '#f59ab2'; ctx.lineWidth = 16; ctx.stroke();
      // upper teeth
      cel(ctx, rrP(168, 92, 24, 30, 8), C.white, '#e9e2ef', -2, -2, 3.5);
      // lower teeth follow the jaw
      ctx.save(); ctx.translate(-70, 40); ctx.rotate(ang); ctx.translate(70, -40); cel(ctx, rrP(166, 116 + L * 0.3, 24, 28, 8), C.white, '#e9e2ef', -2, -2, 3.5);
      // tongue: up against the palate, or flat on the floor of the mouth
      const tu = o.tongue == null ? 1 : o.tongue, ty = H.lerp(172 + L * 0.5 + open * 40, 84, tu), tr = H.lerp(0.12, -0.08, tu);
      const tongue = ellP(100, ty, 80, 30, tr);
      ctx.restore(); ctx.save();
      cel(ctx, tongue, '#ff8fab', '#e9738f', -4, -4, 4.5);
      ctx.strokeStyle = '#e9738f'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(60, ty - 2); ctx.lineTo(140, ty - 6); ctx.stroke();
      ctx.restore();
      // push arrows from tongue to palate
      if (o.push > 0) for (let i = 0; i < 3; i++) { const px = 60 + i * 45, ph = (t * 2 + i * 0.3) % 1; ctx.save(); ctx.globalAlpha = o.push * (1 - ph); ctx.translate(px, 64 - ph * 18); ctx.fillStyle = C.white; ctx.strokeStyle = C.plum; ctx.lineWidth = 4; const a = roundPoly([[0, -16], [14, 6], [-14, 6]], 4); ctx.fill(a); ctx.stroke(a); ctx.restore(); }
      ctx.restore();
      ctx.save(); ctx.lineWidth = 9; ctx.strokeStyle = C.plum; ctx.beginPath(); ctx.arc(lx, ly, R, 0, TAU); ctx.stroke();
      ctx.setLineDash([18, 14]); ctx.lineDashOffset = -t * 30; ctx.lineWidth = 6; ctx.strokeStyle = C.white; ctx.beginPath(); ctx.arc(lx, ly, R + 2, 0, TAU); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }

  // ---------- upper jaw seen from below (dental arch): wide = 1 is a broad U, 0 is a narrow V ----------
  function archCard(ctx, x, y, s, wide, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-250, -190, 500, 380, 46), C.white, C.creamS, -6, -6, 5);
    const hw = H.lerp(78, 150, wide), dep = H.lerp(240, 190, wide);
    const pt = (u) => { const a = (u - 0.5) * Math.PI; return [Math.sin(a) * hw, -dep / 2 + (1 - Math.cos(a) ** (wide > 0.5 ? 1.2 : 0.7)) * dep + 30]; };
    const pts = Array.from({ length: 41 }, (_, i) => pt(i / 40));
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = C.plum; ctx.lineWidth = 62; ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke();
    ctx.strokeStyle = '#f59ab2'; ctx.lineWidth = 52; ctx.stroke(); ctx.restore();
    for (let i = 0; i <= 12; i++) { const [px, py] = pt(i / 12); cel(ctx, ellP(px, py, 15, 15), C.white, '#e9e2ef', -2, -2, 3.5); }
    ctx.fillStyle = C.plum; ctx.font = `700 40px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('upper jaw', 0, 166);
    ctx.restore();
  }

  // ---------- front-view kid (hook + end) built on girl(), with a face-length stretch ----------
  function frontKid(ctx, x, y, s, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(1, 1 + (o.stretch || 0)); ctx.translate(-x, -y);
    girl(ctx, x, y, s, { t: o.t, short: true, hair: KID.hair, iris: KID.iris, shirt: KID.shirt, clip: false, eyes: o.eyes || 'normal', mouth: o.mouth || 'O', sweat: o.sweat, worry: o.worry, look: o.look || [0, 0] });
    ctx.restore();
  }

  // ---------- anime rhesus monkey (front). o: plugs 0..1, open 0..1, stretch, eyes ----------
  function monkey(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s * (1 + (o.stretch || 0)));
    const fur = ['#c9a27a', '#a8825c'], mask = ['#f6c2b2', '#e39e8a'];
    cel(ctx, rrP(-150, 160, 300, 260, 120), fur[0], fur[1], -8, -8, 5);
    [-1, 1].forEach((d) => { cel(ctx, ellP(d * 205, -10, 52, 58), mask[0], mask[1], -4, -4, 5); cel(ctx, ellP(d * 205, -10, 26, 30), mask[1], mask[1], 0, 0, 0); });
    cel(ctx, ellP(0, -20, 210, 200), fur[0], fur[1], -10, -10, 5);
    ctx.save(); ctx.clip(ellP(0, -20, 210, 200)); ctx.fillStyle = fur[1]; [-40, 0, 40].forEach((dx) => ctx.fill(rrP(dx - 10, -240, 20, 70, 10))); ctx.restore();
    const face = new Path2D(); face.moveTo(0, -120); face.bezierCurveTo(90, -170, 170, -90, 150, 10); face.bezierCurveTo(140, 110, 70, 165, 0, 165); face.bezierCurveTo(-70, 165, -140, 110, -150, 10); face.bezierCurveTo(-170, -90, -90, -170, 0, -120); face.closePath();
    cel(ctx, face, mask[0], mask[1], -6, -6, 5);
    eye(ctx, -62, -24, 36, 46, '#7a4a26', o.eyes || 'normal', -1, o.look || [0, 0]); eye(ctx, 62, -24, 36, 46, '#7a4a26', o.eyes || 'normal', 1, o.look || [0, 0]);
    ctx.save(); ctx.strokeStyle = fur[1]; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-100, -92); ctx.lineTo(-36, -84); ctx.moveTo(100, -92); ctx.lineTo(36, -84); ctx.stroke(); ctx.restore();
    blush(ctx, -105, 50, 24, 11); blush(ctx, 105, 50, 24, 11);
    // nose: two nostrils
    ctx.fillStyle = '#7a4036'; ctx.fill(ellP(-16, 52, 8, 11, 0.3)); ctx.fill(ellP(16, 52, 8, 11, -0.3));
    // silicone plugs fly in
    const pk = o.plugs || 0;
    if (pk > 0) [-1, 1].forEach((d) => { const px = d * (18 + (1 - pk) * 260), py = 52 - (1 - pk) * 120; ctx.save(); ctx.translate(px, py); ctx.rotate(d * (1 - pk) * 2); cel(ctx, rrP(-14, -16, 28, 32, 12), '#bfe9ff', '#7cc4f0', -2, -2, 4); shine(ctx, -4, -6, 4, 7, 0.2); ctx.restore(); });
    const op = o.open || 0;
    if (op > 0.05) mouth(ctx, 0, 112, 26 * (0.6 + op * 0.6), 'O'); else mouth(ctx, 0, 112, 18, 'w');
    if (o.teeth) { ctx.save(); ctx.translate(0, 112); cel(ctx, rrP(-24, -18, 20, 18, 5), C.white, '#e9e2ef', -1, -1, 3); ctx.rotate(0.25); cel(ctx, rrP(4, -10, 20, 18, 5), C.white, '#e9e2ef', -1, -1, 3); ctx.restore(); }
    ctx.restore();
  }
  function ruler(ctx, x, y0, y1, t) {
    cel(ctx, rrP(x - 34, y0, 68, y1 - y0, 14), '#fff1a8', '#f3cf6b', -4, -4, 4.5);
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); for (let yy = y0 + 20, i = 0; yy < y1 - 10; yy += 26, i++) { ctx.moveTo(x - 34, yy); ctx.lineTo(x - 34 + (i % 4 === 0 ? 34 : 18), yy); } ctx.stroke(); ctx.restore();
  }
  function tooth(ctx, x, y, s, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const p = new Path2D(); p.moveTo(-50, -40); p.bezierCurveTo(-60, -90, -10, -90, 0, -64); p.bezierCurveTo(10, -90, 60, -90, 50, -40); p.bezierCurveTo(46, 0, 40, 70, 22, 72); p.bezierCurveTo(8, 72, 8, 20, 0, 20); p.bezierCurveTo(-8, 20, -8, 72, -22, 72); p.bezierCurveTo(-40, 70, -46, 0, -50, -40); p.closePath();
    cel(ctx, p, C.white, '#e2dbe9', -5, -5, 5); eye(ctx, -18, -24, 8, 11, '#555', 'normal'); eye(ctx, 18, -24, 8, 11, '#555', 'normal'); mouth(ctx, 0, 4, 9, 'wobble');
    ctx.restore();
  }

  // ---------- backgrounds ----------
  function softBg(ctx, t, top, bot, dot, seed) {
    const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    const sx = 72, sy = 54, ox = (t * 10) % (sx * 2);
    ctx.fillStyle = dot;
    for (let j = 0; j < HH / sy + 1; j++) for (let i = -2; i < W / sx + 2; i++) { const x = i * sx + (j & 1 ? sx / 2 : 0) + ox, y = j * sy; if (j % 3 === 1) ctx.fill(starP(x, y, 9, (i + j) * 0.4)); else ctx.fill(ellP(x, y, 6, 6)); }
    twinkles(ctx, W, HH, t, seed, 8, (x, y) => x > 180 && x < 900 && y > 560 && y < 1500);
  }
  function labBg(ctx, t) {
    ctx.fillStyle = '#e4efd9'; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.fillStyle = '#d6e6c8'; for (let x = 0; x < W; x += 110) ctx.fillRect(x, 0, 52, 1400); ctx.restore();
    // window with leaves + flask shelf
    cel(ctx, rrP(70, 560, 250, 300, 30), '#cfeaf8', '#a9d6ee', -5, -5, 5);
    ctx.save(); ctx.clip(rrP(70, 560, 250, 300, 30)); [[120, 820, 70], [250, 790, 80]].forEach(([lx, ly, r]) => cel(ctx, ellP(lx, ly, r, r * 0.8), '#9bd8a8', '#6fbf83', -4, -4, 4)); ctx.restore();
    cel(ctx, rrP(740, 760, 300, 24, 10), '#cfdcbf', '#b4c5a1', -3, -3, 4.5);
    [[800, '#ffd1dc'], [890, '#fff1a8'], [980, '#cbe9fb']].forEach(([fx, c]) => { const p = roundPoly([[fx - 14, 650], [fx + 14, 650], [fx + 14, 690], [fx + 40, 760], [fx - 40, 760], [fx - 14, 690]], 12); cel(ctx, p, c, H.rgba(H.mix(c, C.plum, 0.2)), -3, -3, 4.5); });
    cel(ctx, rrP(-40, 1460, W + 80, 600, 0), '#c7d9b3', '#adc296', 0, -14, 6);
    cel(ctx, rrP(-40, 1440, W + 80, 46, 20), '#f5fbef', '#dce9cf', -3, -3, 5);
  }
  function clinicBg(ctx, t) {
    ctx.fillStyle = '#dff1fb'; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.strokeStyle = '#cbe6f6'; ctx.lineWidth = 5; for (let y = 1000; y < 1420; y += 70) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } ctx.restore();
    // eye chart on the wall
    cel(ctx, rrP(780, 560, 220, 300, 22), C.white, C.creamS, -4, -4, 4.5);
    ctx.fillStyle = C.plum; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; [['E', 70, 630], ['F P', 44, 712], ['T O Z', 30, 776], ['L P E D', 22, 826]].forEach(([s_, sz, yy]) => { ctx.font = `700 ${sz}px ${FONT}`; ctx.fillText(s_, 890, yy); });
    cel(ctx, rrP(-40, 1420, W + 80, 700, 0), '#b9dcef', '#9ac8e2', 0, -14, 6);
    const r = H.rng(5); ctx.fillStyle = 'rgba(255,255,255,0.75)'; for (let i = 0; i < 14; i++) ctx.fill(heartP(r.range(40, W - 40), r.range(160, 540), r.range(8, 13)));
  }
  function wallBg(ctx, t) {
    ctx.fillStyle = '#fff4cc'; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.fillStyle = '#fbe7a6'; for (let x = 0; x < W; x += 90) ctx.fillRect(x, 0, 40, 1420); ctx.restore();
    cel(ctx, rrP(-40, 1420, W + 80, 700, 0), '#f3c99c', '#dba878', 0, -14, 6);
    // growth chart strip
    cel(ctx, rrP(640, 520, 140, 920, 30), C.white, C.creamS, -5, -5, 5);
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineCap = 'round'; ctx.lineWidth = 5; for (let i = 0; i < 18; i++) { const yy = 1400 - i * 48; ctx.beginPath(); ctx.moveTo(640, yy); ctx.lineTo(640 + (i % 3 === 0 ? 60 : 30), yy); ctx.stroke(); } ctx.restore();
    [[0, C.pinkD], [3, C.mintD], [6, C.skyD], [9, C.lavD], [12, C.butterD], [15, C.pinkD]].forEach(([i, c]) => { ctx.fillStyle = c; ctx.fill(starP(750, 1400 - i * 48, 12)); });
  }

  // ---------- scenes ----------
  const sceneT = [0, 3.92, 18.82, 28.37, 31.48, 35.15];
  const scenes = [
    // 0: HOOK. Full frame at t=0: finished front-view kid breathing through the mouth + NOSE OR MOUTH?
    { s: sceneT[0], draw(ctx, t) {
      softBg(ctx, t, '#ffe9dc', '#e9e1ff', 'rgba(255,255,255,0.75)', 3);
      const st = w(0, 'stretch') - 0.15, nt = w(0, 'notice') - 0.15;
      const stretch = 0.03 + 0.1 * seg(t, st, st + 0.6) + 0.015 * Math.sin(t * 3);
      // breath puffs flowing into the open mouth (already moving at frame 0)
      for (let i = 0; i < 4; i++) { const u = ((t * 0.7) + i / 4) % 1; puff(ctx, H.lerp(980, 600, u), H.lerp(1420, 1235, u) + Math.sin(u * 8 + i) * 18, 0.8 * (1 - u * 0.6), '#e6defd'); }
      frontKid(ctx, 540, 1050 + bob(t, 0, 6), 1.55, { t, stretch, mouth: 'O', eyes: t > nt ? 'shock' : 'normal', sweat: t > nt, worry: t > nt, look: [0.3, 0] });
      const ap = 1 + 0.12 * Math.abs(Math.sin((t - st) * 5)) * (t > st ? 1 : 0);
      vArrow(ctx, 120, 1050, 560 * (1 + stretch), ap, C.butter); vArrow(ctx, 960, 1050, 560 * (1 + stretch), ap, C.butter);
      for (let i = 0; i < 4; i++) sparkle(ctx, [160, 920, 900, 180][i], [640, 680, 1480, 1500][i] + bob(t, i, 8), 22 + 6 * Math.sin(t * 4 + i), i % 2 ? C.butter : C.white, 0, 4);
      if (t > nt) qmark(ctx, 880, 820, 130, t, nt, 1.3, '!?');
      // hook words: full size + full opacity from frame 0
      ctx.save(); ctx.translate(540, 300); ctx.rotate(Math.sin(t * 3) * 0.015);
      kText(ctx, 'NOSE OR', 0, 0, 132, { fill: C.white, line: AIRN, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
      ctx.save(); ctx.translate(540, 475); ctx.rotate(-0.035 + Math.sin(t * 4) * 0.02);
      fitText(ctx, 'MOUTH?', 0, 0, 176, 960, { fill: C.butter, line: AIRM, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
    } },

    // 1+2: one continuous profile shot: nose breathing (mint) morphs into mouth breathing (dusk lavender)
    { s: sceneT[1], draw(ctx, t) {
      const mt = P_[5].s - 0.2, mk = seg(t, mt, mt + 0.5);
      const top = H.rgba(H.mix('#d8f4e4', '#d9cff5', mk)), bot = H.rgba(H.mix('#f2fbe9', '#ffd9cf', mk));
      softBg(ctx, t, top, bot, 'rgba(255,255,255,0.7)', 11);
      const no = w(1, 'nose') - 0.15, cl = w(2, 'closed') - 0.15, rs = w(3, 'rests') - 0.15, rf = w(3, 'roof') - 0.15, pu = w(4, 'push') - 0.15, wd = w(4, 'wide') - 0.15, up = w(4, 'upper') - 0.15;
      const mo = w(5, 'mouth') - 0.15, op = w(6, 'open') - 0.15, dr = w(7, 'drops') - 0.15, lg = w(8, 'longer') - 0.15, nr = w(8, 'narrower') - 0.15;
      const isMouth = t >= mt;
      const open = isMouth ? seg(t, op - 0.1, op + 0.3) : 0.35 * (1 - seg(t, cl - 0.1, cl + 0.25));
      const tongue = isMouth ? 1 - seg(t, dr - 0.05, dr + 0.3) : seg(t, rs - 0.1, rf + 0.1) * 0.85 + 0.15 * (t > rs ? 1 : 0);
      const long = isMouth ? seg(t, lg - 0.1, nr + 0.4) : 0;
      const cut = seg(t, w(3, 'tongue') - 0.35, w(3, 'tongue') + 0.05);
      const push = !isMouth && t > pu ? H.clamp((t - pu) / 0.3) : 0;
      const cam = 1 + 0.04 * seg(t, P_[1].s, P_[4].e) - 0.04 * mk;
      ctx.save(); ctx.translate(540, 900); ctx.scale(cam, cam); ctx.translate(-540, -900);
      profile(ctx, 470, 860 + bob(t, 0, 5), 1.55, { t, open, tongue, long, cut, push, eyes: isMouth && t > nr ? 'shock' : (t > wd - 0.1 && !isMouth ? 'happy' : 'normal'), worry: isMouth && t > dr, sweat: isMouth && t > nr });
      // air streams into the nose (mint) or into the mouth (lavender)
      ctx.restore();
      const nose = [[1060, 820], [980, 900], [880, 930], [800, 940]], mouthP = [[1060, 1180], [980, 1100], [880, 1060], [790, 1050]];
      flow(ctx, nose, t, AIRN, isMouth ? 1 - mk : H.clamp((t - no + 0.3) / 0.4));
      flow(ctx, mouthP, t, AIRM, isMouth ? H.clamp((t - mo + 0.2) / 0.4) : 0);
      // labels
      if (!isMouth) {
        big(ctx, 'NOSE', 540, 300, 140, t, no, { line: AIRN });
        label(ctx, 'LIPS SHUT', 860, 1250, 52, t, cl, C.mint, rs - 0.1);
        label(ctx, 'TONGUE UP', 860, 1250, 52, t, rs, C.pink, pu - 0.1);
        label(ctx, 'SOFT PUSH', 860, 1250, 52, t, pu, C.butter);
        const ap = pop(t, up - 0.1, 0.9);
        if (ap.s > 0) { ctx.save(); ctx.translate(540, 1500); ctx.scale(ap.sx, ap.sy); archCard(ctx, 0, 0, 0.82, 0.55 + 0.45 * seg(t, w(4, 'spread') - 0.15, wd + 0.2), t); ctx.restore(); }
        if (t > w(4, 'spread') - 0.15) { const k = pop(t, w(4, 'spread') - 0.15).s; hArrow(ctx, 230, 1520, 150 * k, 1, C.mint, -1); hArrow(ctx, 850, 1520, 150 * k, 1, C.mint, 1); }
        label(ctx, 'WIDE JAW', 540, 520, 64, t, wd, C.mint);
        if (t > wd) for (let i = 0; i < 4; i++) sparkle(ctx, 360 + i * 120, 1340 + (i % 2) * 40, 22 * pop(t, wd + i * 0.06).s, C.butter, 0, 4);
      } else {
        big(ctx, 'MOUTH', 540, 300, 140, t, mo, { line: AIRM });
        label(ctx, 'JAW OPEN', 860, 1250, 52, t, op, C.lav, dr - 0.1);
        label(ctx, 'TONGUE DOWN', 840, 1250, 52, t, dr, C.pink, lg - 0.1);
        if (t > lg) { const k = pop(t, lg).s; vArrow(ctx, 150, 1000, 520 * (0.6 + 0.4 * long), k, C.butter); }
        label(ctx, 'LONGER', 540, 520, 64, t, lg, C.butter);
        const ap = pop(t, nr - 0.1, 0.9);
        if (ap.s > 0) { ctx.save(); ctx.translate(540, 1500); ctx.scale(ap.sx, ap.sy); archCard(ctx, 0, 0, 0.82, 1 - seg(t, nr, nr + 0.5), t); ctx.restore(); hArrow(ctx, 260, 1520, 120 * ap.s, 1, C.lav, 1); hArrow(ctx, 820, 1520, 120 * ap.s, 1, C.lav, -1); }
        label(ctx, 'NARROWER', 540, 620, 56, t, nr, C.lav);
      }
    } },

    // 3: 1981: plugged monkey noses
    { s: sceneT[2], draw(ctx, t) {
      labBg(ctx, t);
      const y81 = w(9, '1981') - 0.15, pl = w(9, 'plugged') - 0.15, si = w(9, 'silicone') - 0.15, fo = w(10, 'forced') - 0.15, mb = w(10, 'mouthbreathe') - 0.15, lg = w(11, 'longer') - 0.15, bi = w(11, 'bites') - 0.15;
      const plugs = seg(t, pl, pl + 0.45), open = seg(t, mb, mb + 0.3), stretch = 0.16 * seg(t, lg - 0.1, lg + 0.5);
      monkey(ctx, 540, 1060 + bob(t, 0, 6), 1.6, t, { plugs, open, stretch, eyes: t > pl + 0.45 && t < fo ? 'shock' : 'normal', teeth: t > bi, look: [0, 0.1] });
      if (plugs >= 1 && t < pl + 0.9) impactLines(ctx, 540, 1145, 40, t, pl + 0.45, 8);
      const cp = pop(t, P_[9].s - 0.1);
      if (cp.s > 0) { ctx.save(); ctx.translate(540, 330); ctx.scale(cp.sx, cp.sy); cel(ctx, rrP(-230, -110, 460, 200, 30), C.white, C.creamS, -6, -6, 5); ctx.restore(); }
      numPop(ctx, '1981', 540, 290 + 70, 150, t, y81, { line: C.mintD });
      label(ctx, 'SILICONE PLUGS', 540, 560, 56, t, si, '#bfe9ff', fo - 0.1);
      label(ctx, 'MOUTH ONLY', 540, 560, 60, t, fo, C.lav, lg - 0.1);
      if (open > 0.3) for (let i = 0; i < 3; i++) { const u = ((t * 0.8) + i / 3) % 1; puff(ctx, H.lerp(980, 640, u), H.lerp(1420, 1290, u), 0.6 * (1 - u * 0.5), '#e6defd'); }
      if (t > lg) { const k = pop(t, lg).s; ctx.save(); ctx.translate(140, 1060); ctx.scale(k, k); ruler(ctx, 0, -330, 330 + stretch * 600, t); ctx.restore(); }
      label(ctx, 'LONGER FACE', 540, 560, 60, t, lg, C.butter, bi - 0.1);
      if (t > bi) { const k = pop(t, bi, 1.2); ctx.save(); ctx.translate(900, 1500); ctx.scale(k.sx, k.sy); tooth(ctx, 0, 0, 1.1, 0.25 + Math.sin(t * 5) * 0.08); ctx.restore(); }
      label(ctx, 'BITE CHANGED', 540, 560, 60, t, bi, C.pink);
    } },

    // 4: doctors' name for it
    { s: sceneT[3], draw(ctx, t) {
      clinicBg(ctx, t);
      const dc = w(12, 'doctors') - 0.15, nm = w(12, 'name') - 0.15, lo = w(13, 'long') - 0.15, sy = w(13, 'syndrome') - 0.15;
      girl(ctx, 300, 1130 + bob(t, 0, 6), 0.95, { t, short: true, hair: ['#3d4a6b', '#2c3652'], iris: '#3f93d6', shirt: [C.white, '#dfe7ef'], clip: false, eyes: t > sy ? 'happy' : 'normal', mouth: t > sy ? 'smile' : 'w', look: [0.6, 0] });
      // head mirror
      ctx.save(); ctx.translate(300, 940); cel(ctx, ellP(0, 0, 46, 46), '#e9eef6', '#c3ccdb', -3, -3, 5); shine(ctx, -12, -12, 14, 9, -0.6); ctx.restore();
      // clipboard
      const cp = pop(t, nm, 1.0);
      if (cp.s > 0) {
        ctx.save(); ctx.translate(740, 1180); ctx.rotate(0.05 + Math.sin(t * 2) * 0.01); ctx.scale(cp.sx, cp.sy);
        cel(ctx, rrP(-200, -280, 400, 560, 30), '#d9a36f', '#b8824f', -6, -6, 5);
        cel(ctx, rrP(-170, -240, 340, 490, 18), C.white, C.creamS, -4, -4, 4.5);
        cel(ctx, rrP(-70, -300, 140, 56, 18), '#9aa4b8', '#7c86a0', -3, -3, 4.5);
        // face-shape doodles: round vs long
        ctx.strokeStyle = C.plum; ctx.lineWidth = 8; ctx.stroke(ellP(-80, -60, 60, 70)); ctx.stroke(ellP(80, -40, 48, 110 * (0.6 + 0.4 * seg(t, lo, lo + 0.4))));
        ctx.restore();
      }
      ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 5; ctx.setLineDash([2, 18]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(400, 1040); ctx.quadraticCurveTo(520, 980, 600, 1050); ctx.stroke(); ctx.restore();
      big(ctx, 'LONG FACE', 540, 330, 124, t, lo, { line: C.skyD });
      big(ctx, 'SYNDROME', 540, 500, 118, t, sy, { line: C.pinkD, fill: C.butter });
      if (t < lo) label(ctx, "DOCTORS' NAME", 540, 400, 58, t, dc, C.sky);
      if (t > sy) for (let i = 0; i < 5; i++) sparkle(ctx, 140 + i * 200, 640 + (i % 2) * 40, 22 * pop(t, sy + i * 0.05).s, C.butter, 0, 4);
    } },

    // 5: mostly kids, while faces still grow
    { s: sceneT[4], draw(ctx, t) {
      wallBg(ctx, t);
      const ki = w(14, 'kids') - 0.15, gr = w(14, 'growing') - 0.15, fa = w(14, 'faces') - 0.15;
      const grow = seg(t, P_[14].s, P_[14].e);
      const s = H.lerp(0.62, 0.92, grow), headY = 1420 - 760 * s;
      cel(ctx, rrP(400 - 150 * s, headY + 480 * s, 300 * s, 1440 - (headY + 480 * s), 60 * s), KID.shirt[0], KID.shirt[1], -6, -6, 5);
      frontKid(ctx, 400, headY + 120 * s + bob(t, 0, 4), s * 1.05, { t, mouth: 'w', eyes: t > gr ? 'happy' : 'normal', look: [0.5, -0.2] });
      // height marker on the chart
      const my = headY - 60 * s; hArrow(ctx, 590, my, 120, 1, C.pinkD, 1);
      big(ctx, 'MOSTLY KIDS', 540, 330, 118, t, ki, { line: C.pinkD });
      label(ctx, 'FACES', 820, 640, 52, t, fa, C.sky, gr - 0.1);
      label(ctx, 'STILL GROWING', 540, 520, 62, t, gr, C.mint);
      if (t > gr) for (let i = 0; i < 4; i++) sparkle(ctx, 200 + i * 220, 600 + (i % 2) * 40, 22 * pop(t, gr + i * 0.06).s, C.white, 0, 4);
    } },

    // 6: loop back: which way are you breathing right now?
    { s: sceneT[5], draw(ctx, t) {
      softBg(ctx, t, '#ffe9dc', '#e9e1ff', 'rgba(255,255,255,0.75)', 61);
      const wh = w(15, 'which') - 0.15, nw = w(15, 'now') - 0.15, br = w(15, 'breathing') - 0.15;
      const nose = Math.floor(t * 1.2) % 2 === 0;
      frontKid(ctx, 540, 1000 + bob(t, 0, 6), 1.35, { t, stretch: 0.03, mouth: nose ? 'w' : 'O', eyes: t > nw ? 'star' : 'normal', look: [0, -0.2] });
      if (nose) flow(ctx, [[1040, 880], [860, 1000], [560, 1100]], t, AIRN, 1); else flow(ctx, [[1040, 1330], [860, 1240], [560, 1175]], t, AIRM, 1);
      const b1 = pop(t, br, 1.1), b2 = pop(t, br + 0.12, 1.1);
      if (b1.s > 0) { ctx.save(); ctx.translate(290, 1560); ctx.scale(b1.sx * (nose ? 1.08 : 1), b1.sy * (nose ? 1.08 : 1)); tag(ctx, 0, 0, 'NOSE', C.mint, 1, 70); ctx.restore(); }
      if (b2.s > 0) { ctx.save(); ctx.translate(790, 1560); ctx.scale(b2.sx * (nose ? 1 : 1.08), b2.sy * (nose ? 1 : 1.08)); tag(ctx, 0, 0, 'MOUTH', C.lav, 1, 70); ctx.restore(); }
      big(ctx, 'WHICH WAY?', 540, 320, 124, t, wh, { line: AIRM });
      label(ctx, 'COMMENT!', 540, 500, 62, t, nw, C.butter);
      if (t > nw) confetti(ctx, t, nw, 540, 900, 30, 91);
    } },
  ];

  const CUTS = scenes.slice(1).map((sc, i) => ({ t: sc.s, shape: ['star', 'heart', 'star', 'heart', 'star'][i] }));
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
  function thumbnail(ctx) { scenes[0].draw(ctx, 2.9); }

  function scoreSound(k) {
    const pop_ = (at, f = 700, g = 0.6, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const big_ = (at, f = 'E6') => { k.play('ding', at, { f, gain: 0.35 }); pop_(at, 900, 0.8, 0, false); };
    const breath = (at, dur = 0.7, g = 0.12) => k.noise(at, { dur, color: 'pink', filter: 'bandpass', f: [[0, 600], [dur, 1400]], q: 0.7, gain: g, a: 0.15, minor: true });
    CUTS.forEach((c) => { k.noise(c.t - 0.2, { dur: 0.38, color: 'pink', filter: 'bandpass', f: [[0, 700], [0.38, 3000]], q: 0.9, gain: 0.28, a: 0.07 }); k.play('sparkle', c.t, { n: 4, gain: 0.35 }); });
    // hook
    k.play('whoosh', 0.02, { dur: 0.9, gain: 0.25 }); pop_(0.06, 650, 0.6, 0, false); k.play('sparkle', 0.1, { n: 5, gain: 0.35 });
    breath(0.1, 1.0); breath(1.6, 1.0);
    k.play('jump', w(0, 'stretch') - 0.15, { gain: 0.3 }); k.play('riser', w(0, 'stretch') - 0.1, { dur: 0.6, gain: 0.18 });
    k.play('error', w(0, 'notice') - 0.15, { f: 'C4', gain: 0.22 }); pop_(w(0, 'notice') - 0.1, 900, 0.5);
    // nose
    big_(w(1, 'nose') - 0.15, 'G5'); breath(w(1, 'nose'), 1.0, 0.14);
    k.play('click', w(2, 'closed') - 0.15, { gain: 0.4 }); pop_(w(2, 'closed') - 0.15, 650, 0.5);
    k.play('swish', w(3, 'tongue') - 0.35, { gain: 0.3 }); pop_(w(3, 'rests') - 0.15, 700, 0.6, 0, false);
    pop_(w(3, 'roof') - 0.15, 850, 0.5);
    for (let i = 0; i < 3; i++) k.play('blip', w(4, 'push') - 0.15 + i * 0.18, { f: 'E6', type: 'sine', gain: 0.5, minor: true });
    k.play('whoosh', w(4, 'upper') - 0.1, { dur: 0.4, gain: 0.2 }); pop_(w(4, 'upper') - 0.1, 600, 0.5);
    k.play('riser', w(4, 'spread') - 0.15, { dur: 0.5, gain: 0.2 }); k.play('success', w(4, 'wide') - 0.15, { f: 'C6', gain: 0.45 }); k.play('sparkle', w(4, 'wide'), { n: 5, gain: 0.35 });
    // mouth
    big_(w(5, 'mouth') - 0.15, 'D6'); breath(w(5, 'mouth'), 1.2, 0.16);
    k.play('tock', w(6, 'open') - 0.15, { f: 420, gain: 0.45 }); k.play('swish', w(6, 'open') - 0.1, { gain: 0.3 });
    k.play('error', w(7, 'drops') - 0.15, { f: 'A3', gain: 0.2 }); pop_(w(7, 'drops') - 0.15, 500, 0.6, 0, false);
    k.play('jump', w(8, 'longer') - 0.15, { gain: 0.3 }); big_(w(8, 'longer') - 0.15, 'G5');
    k.play('whoosh', w(8, 'narrower') - 0.15, { dur: 0.4, gain: 0.22 }); pop_(w(8, 'narrower') - 0.1, 750, 0.5);
    // monkeys
    k.play('paper', P_[9].s - 0.1, { gain: 0.35 }); k.play('stamp', w(9, '1981') - 0.15, { gain: 0.4 });
    k.play('swish', w(9, 'plugged') - 0.15, { gain: 0.35 }); pop_(w(9, 'plugged') + 0.3, 900, 0.7, -0.3, false); pop_(w(9, 'plugged') + 0.34, 1000, 0.7, 0.3, false);
    pop_(w(9, 'silicone') - 0.15, 700, 0.5);
    k.play('error', w(10, 'forced') - 0.15, { f: 'C4', gain: 0.18 }); breath(w(10, 'mouthbreathe'), 1.0, 0.16);
    k.play('riser', w(11, 'longer') - 0.2, { dur: 0.6, gain: 0.2 }); big_(w(11, 'longer') - 0.15, 'E6');
    k.play('jump', w(11, 'bites') - 0.15, { gain: 0.3 }); pop_(w(11, 'bites') - 0.15, 800, 0.6);
    // name
    pop_(w(12, 'doctors') - 0.15, 650, 0.5); k.play('paper', w(12, 'name') - 0.15, { gain: 0.35 });
    big_(w(13, 'long') - 0.15, 'G5'); k.play('stamp', w(13, 'syndrome') - 0.15, { gain: 0.45 }); k.play('sparkle', w(13, 'syndrome'), { n: 5, gain: 0.4 });
    // kids
    big_(w(14, 'kids') - 0.15, 'E6');
    for (let i = 0; i < 6; i++) k.play('tick', P_[14].s + i * 0.5, { f: 2200 + i * 120, gain: 0.18, minor: true });
    pop_(w(14, 'faces') - 0.15, 700, 0.5); k.play('success', w(14, 'growing') - 0.15, { f: 'C6', gain: 0.4 });
    // end
    big_(w(15, 'which') - 0.15, 'E6'); pop_(w(15, 'breathing') - 0.15, 600, 0.6, -0.4); pop_(w(15, 'breathing') - 0.03, 750, 0.6, 0.4);
    k.play('success', w(15, 'now') - 0.1, { f: 'C6', gain: 0.5 }); k.play('sparkle', w(15, 'now'), { n: 8, gain: 0.6 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
