// ===== Kawaii Anime, vertical: "Why can a clownfish switch from male to female?" (size ladder, sex change) =====
(function () {
  // ---------- Kawaii anime underwater: clean plum outlines, one cel-shadow tone, glossy anime eyes; anime clownfish family, swaying anemone, aqua / deep-teal / dusk-blue / sunset reefs ----------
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
  const P_ = [{"s":0.25,"e":3.77,"text":"You were lied to: Nemo's dad would really turn female.","words":[["you",0.25],["were",0.5],["lied",0.84],["to",1.17],["nemos",1.34],["dad",1.76],["would",2.01],["really",2.43],["turn",2.93],["female",3.27]]},{"s":4.2,"e":6.07,"text":"Every clownfish is born male.","words":[["every",4.2],["clownfish",4.59],["is",5.29],["born",5.45],["male",5.76]]},{"s":6.51,"e":8.55,"text":"Each anemone holds one strict line,","words":[["each",6.51],["anemone",6.79],["holds",7.29],["one",7.64],["strict",7.85],["line",8.27]]},{"s":8.98,"e":10.1,"text":"ordered by size.","words":[["ordered",8.98],["by",9.58],["size",9.76]]},{"s":10.53,"e":12.99,"text":"The biggest fish is the female, the boss.","words":[["the",10.53],["biggest",10.76],["fish",11.3],["is",11.61],["the",11.76],["female",11.99],["the",12.46],["boss",12.69]]},{"s":13.44,"e":15.56,"text":"Second biggest is her breeding male.","words":[["second",13.44],["biggest",13.86],["is",14.36],["her",14.5],["breeding",14.71],["male",15.27]]},{"s":15.98,"e":17.52,"text":"Everyone below him waits,","words":[["everyone",15.98],["below",16.57],["him",16.93],["waits",17.15]]},{"s":17.75,"e":18.8,"text":"and never breeds.","words":[["and",17.75],["never",17.97],["breeds",18.35]]},{"s":19.26,"e":21.37,"text":"The little ones stay small on purpose,","words":[["the",19.26],["little",19.46],["ones",19.87],["stay",20.14],["small",20.42],["on",20.76],["purpose",20.89]]},{"s":21.82,"e":24.76,"text":"each about eighty percent the size of the fish above,","words":[["each",21.82],["about",22.09],["eighty",22.43],["percent",22.84],["the",23.32],["size",23.53],["of",23.8],["the",23.94],["fish",24.14],["above",24.42]]},{"s":25.27,"e":27.06,"text":"so the boss never kicks them out.","words":[["so",25.27],["the",25.41],["boss",25.61],["never",25.89],["kicks",26.24],["them",26.58],["out",26.86]]},{"s":27.42,"e":28.6,"text":"When the female dies,","words":[["when",27.42],["the",27.7],["female",27.91],["dies",28.33]]},{"s":28.9,"e":30.76,"text":"her male's brain switches first.","words":[["her",28.9],["males",29.12],["brain",29.47],["switches",29.83],["first",30.4]]},{"s":31.22,"e":33.26,"text":"His body takes months to catch up.","words":[["his",31.22],["body",31.45],["takes",31.75],["months",32.13],["to",32.58],["catch",32.73],["up",33.11]]},{"s":33.67,"e":35.4,"text":"Then the next fish in line moves up,","words":[["then",33.67],["the",33.92],["next",34.11],["fish",34.35],["in",34.6],["line",34.72],["moves",34.97],["up",35.28]]},{"s":35.8,"e":36.82,"text":"to be the new dad.","words":[["to",35.8],["be",35.96],["the",36.12],["new",36.35],["dad",36.58]]},{"s":37.16,"e":38.98,"text":"So in a real Finding Nemo,","words":[["so",37.16],["in",37.34],["a",37.53],["real",37.62],["finding",37.98],["nemo",38.62]]},{"s":39.39,"e":40.58,"text":"who would Marlin become?","words":[["who",39.39],["would",39.57],["marlin",39.87],["become",40.23]]}];
  const w = (i, word, n = 1) => { let k = 0; const f = P_[i].words.find((x) => x[0] === word && ++k === n); if (!f) throw new Error('no word ' + word); return f[1]; };
  const BEATS = [
    { id: 'hook', s: 0, e: P_[0].e, on: 'FULL FRAME at 0 s: sunny reef, big finished anime clownfish dad over a swaying anemone, MALE tag, "DAD BECOMES MOM?!" text; shock eyes + !? on "lied"; sparkle burst, lashes, bow and FEMALE tag on "female"' },
    { id: 'born', s: P_[1].s, e: P_[1].e, on: 'egg clutch on a rock, eggs hatch on "born" into baby fish, BORN MALE, EVERY ONE tag on "male"' },
    { id: 'line', s: P_[2].s, e: P_[7].e, on: 'deep-teal anemone: 5 fish swim in, glide into a size ladder on "ordered" with rank badges; #1 FEMALE + crown on "biggest"; #2 BREEDING MALE + hearts on "second"; WAITING on 3-5, NOT BREEDING on "never"' },
    { id: 'small', s: P_[8].s, e: P_[10].e, on: 'little fish turns away from food (sweat drop), SMALL ON PURPOSE; 80% size bracket with big 80% on "eighty"; EVICTED arrow crossed out on "never", SAFE!' },
    { id: 'switch', s: P_[11].s, e: P_[13].e, on: 'muted dusk-blue: empty top spot, crown drifts down, THE BOSS IS GONE; male fish with brain badge turning blue to pink on "switches", BRAIN FIRST; calendar flips on "months", BODY: MONTHS, lashes appear' },
    { id: 'up', s: P_[14].s, e: P_[15].e, on: 'warm reef ladder: new female on top, everyone glides up one rung on "moves up" with dotted up-arrows, NEW DAD tag + hearts on "dad"' },
    { id: 'end', s: P_[16].s, e: P_[17].e, on: 'sunset reef, the hook fish with ?s, DAD... OR MOM? (loops to hook), COMMENT! on "become"' },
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

  // ---------- palette: clownfish orange, sea blues ----------
  const FO = { b: '#ff9a4a', s: '#ec6a2c' }, INK = '#2b1b14';
  const SEA = {
    sunny: { top: '#9fe6f2', bot: '#3fb8c9', sand: '#ffe3b0', sandS: '#f2c98a', coral: ['#ffb0c8', '#c8b6ff', '#a8eccb'], ray: 0.22 },
    deep: { top: '#5fc2d6', bot: '#1f6f93', sand: '#e9d6b4', sandS: '#cdb48d', coral: ['#f59ab8', '#9d8ef0', '#7fd8b6'], ray: 0.16 },
    dusk: { top: '#8fa2c9', bot: '#3c4f80', sand: '#c9c3c9', sandS: '#a49eac', coral: ['#b9a6c9', '#8f95c4', '#93b3b8'], ray: 0.09 },
    warm: { top: '#bdf0e3', bot: '#4cbfae', sand: '#fff0c2', sandS: '#f0d293', coral: ['#ffc59a', '#ffb0c8', '#c6e88f'], ray: 0.24 },
    sunset: { top: '#ffc9a3', bot: '#4c8fb8', sand: '#ffd9b0', sandS: '#e8b384', coral: ['#ff9fb3', '#c4a8ff', '#ffd27a'], ray: 0.2 },
  };

  // ---------- clownfish (faces +x before dir) ----------
  function edged(ctx, p, base, shade, band = 14) {
    cel(ctx, p, base, shade, -6, -6, 0);
    ctx.save(); ctx.clip(p); ctx.lineWidth = band; ctx.strokeStyle = INK; ctx.stroke(p); ctx.restore();
    ol(ctx, p, 4.5);
  }
  function fish(ctx, x, y, s, o = {}) {
    const t = o.t || 0, dir = o.dir || 1, ph = o.ph || 0;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s * dir * (o.sx || 1), s * (o.sy || 1));
    if (o.dim) ctx.globalAlpha = o.dim;
    const wag = Math.sin(t * 7 + ph) * 0.2;
    // tail
    ctx.save(); ctx.translate(-128, 0); ctx.rotate(wag);
    edged(ctx, roundPoly([[18, -22], [-82, -82], [-58, 0], [-82, 82], [18, 22]], 24), FO.b, FO.s);
    ctx.restore();
    // dorsal + belly fins
    const fl = Math.sin(t * 5 + ph) * 6;
    edged(ctx, roundPoly([[-96, -58], [-52, -122 - fl], [22, -126 - fl], [84, -60]], 32), FO.b, FO.s);
    edged(ctx, roundPoly([[-70, 58], [-30, 112 + fl], [36, 104 + fl], [52, 58]], 26), FO.b, FO.s);
    // body
    const body = ellP(0, 0, 152, 94);
    cel(ctx, body, FO.b, FO.s, -12, -12, 0);
    ctx.save(); ctx.clip(body);
    [[78, 26, 0.18], [-6, 32, -0.05], [-112, 20, 0.1]].forEach(([bx, bw, rot]) => {
      const p = ellP(bx, 0, bw, 118, rot); ctx.fillStyle = C.white; ctx.fill(p); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(p);
    });
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fill(ellP(-20, -60, 90, 16, -0.08));
    ctx.restore();
    ol(ctx, body, 5);
    // pectoral fin flutter
    ctx.save(); ctx.translate(48, 34); ctx.rotate(0.5 + Math.sin(t * 9 + ph) * 0.35);
    edged(ctx, ellP(-26, 0, 34, 18), FO.b, FO.s, 8); ctx.restore();
    // face
    const look = o.look || [0.2, 0];
    eye(ctx, 104, -16, 30, 37, o.iris || '#4a3a8a', o.eyes || 'normal', 1, look);
    if (o.lashes) {
      const k = H.clamp(o.lashes); ctx.save(); ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineWidth = 6; ctx.beginPath();
      [[-0.3, 1.6], [0.25, 1.75], [0.8, 1.6]].forEach(([dx, a]) => { const bx = 104 + dx * 30, by = -16 - 38; ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(-a) * 20 * k + 6 * k, by + Math.sin(-a) * 22 * k); });
      ctx.stroke(); ctx.restore();
    }
    blush(ctx, 112, 30, 15, 8);
    mouth(ctx, 142, 22, 8, o.mouth || 'w');
    if (o.bow) { const k = H.clamp(o.bow); ctx.save(); ctx.translate(40, -118); ctx.scale(k, k); heart(ctx, -20, 0, 22, C.pinkD, -0.9); heart(ctx, 20, 0, 22, C.pinkD, 0.9); cel(ctx, ellP(0, 2, 11, 11), C.pink, C.pinkS, -2, -2, 4); ctx.restore(); }
    if (o.crown) { const k = H.clamp(o.crown); ctx.save(); ctx.translate(-10, -150); ctx.scale(k, k); ctx.rotate(-0.12);
      const cp = roundPoly([[-52, 30], [-60, -26], [-28, 4], [0, -40], [28, 4], [60, -26], [52, 30]], 8); cel(ctx, cp, C.butterD, '#e0a91f', -4, -4, 4.5);
      [[-60, -26], [0, -40], [60, -26]].forEach(([cx, cy]) => cel(ctx, ellP(cx, cy - 4, 9, 9), C.pinkD, '#d9534f', -2, -2, 3.5)); ctx.restore(); }
    if (o.sweat) sweat(ctx, 160, -90, 0.9);
    if (o.vein) vein(ctx, 150, -100, 1.1);
    ctx.restore();
  }

  // ---------- anemone ----------
  function anemone(ctx, cx, by, wd, t, col = ['#c58cf0', '#9b62d6', '#ffd6f4'], n = 22, hgt = 300, seed = 3) {
    const r = H.rng(seed), tips = [];
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1), x0 = cx - wd / 2 + u * wd + r.range(-10, 10), h = hgt * (0.65 + 0.35 * Math.sin(u * Math.PI)) * r.range(0.85, 1.1);
      const sway = Math.sin(t * 1.8 + i * 0.7) * 34 + (u - 0.5) * 80, x1 = x0 + sway, y1 = by - h;
      tips.push([x0, by, x0 + sway * 0.4, by - h * 0.55, x1, y1, r.range(24, 30)]);
    }
    tips.forEach(([a, b, c, d, e, f, lw]) => { ctx.strokeStyle = C.plum; ctx.lineWidth = lw + 10; ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo(c, d, e, f); ctx.stroke(); });
    tips.forEach(([a, b, c, d, e, f, lw]) => { ctx.strokeStyle = col[1]; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo(c, d, e, f); ctx.stroke();
      ctx.strokeStyle = col[0]; ctx.lineWidth = lw * 0.5; ctx.beginPath(); ctx.moveTo(a - lw * 0.18, b); ctx.quadraticCurveTo(c - lw * 0.18, d, e - lw * 0.18, f); ctx.stroke();
      ctx.fillStyle = col[2]; ctx.fill(ellP(e, f, lw * 0.52, lw * 0.52)); });
    ctx.restore();
    cel(ctx, ellP(cx, by + 30, wd * 0.58, 70), col[1], H.rgba(H.mix(col[1], C.plum, 0.3)), -8, -8, 5);
  }

  // ---------- reef background ----------
  function reefBg(ctx, t, pal, seed, o = {}) {
    const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, pal.top); g.addColorStop(1, pal.bot); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    // light rays
    ctx.save(); ctx.globalAlpha = pal.ray;
    for (let i = 0; i < 5; i++) { const x = 120 + i * 230 + Math.sin(t * 0.5 + i) * 40; ctx.fillStyle = C.white; ctx.beginPath(); ctx.moveTo(x - 50, -20); ctx.lineTo(x + 50, -20); ctx.lineTo(x + 230, HH * 0.8); ctx.lineTo(x + 60, HH * 0.8); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    // distant coral blobs (soft, no outline)
    const r = H.rng(seed);
    ctx.save(); ctx.globalAlpha = 0.55;
    for (let i = 0; i < 7; i++) { const x = r.range(-40, W + 40), y = r.range(1380, 1560), s = r.range(0.7, 1.3); ctx.fillStyle = pal.coral[i % 3]; ctx.fill(cloudP(x, y, s)); }
    ctx.restore();
    // sand
    const sand = new Path2D(); sand.moveTo(0, 1560); sand.bezierCurveTo(300, 1500, 700, 1620, W, 1540); sand.lineTo(W, HH); sand.lineTo(0, HH); sand.closePath();
    cel(ctx, sand, pal.sand, pal.sandS, 0, -14, 5);
    ctx.save(); ctx.clip(sand); ctx.strokeStyle = H.rgba(pal.sandS, 0.8); ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let j = 0; j < 4; j++) { ctx.beginPath(); for (let x = 40 + j * 60; x < W; x += 220) { ctx.moveTo(x, 1660 + j * 70); ctx.quadraticCurveTo(x + 50, 1645 + j * 70, x + 100, 1660 + j * 70); } ctx.stroke(); }
    ctx.restore();
    // foreground coral side pieces
    if (o.corals !== false) {
      [[70, 1600, pal.coral[0], 1], [1010, 1610, pal.coral[1], -1]].forEach(([x, y, c, f]) => {
        ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
        const br = new Path2D(); [[0, 0, 0, -220], [0, -120, -60, -200], [0, -90, 60, -170], [0, -180, 30, -260]].forEach(([a, b, c2, d]) => { br.moveTo(a, b); br.lineTo(c2, d); });
        ctx.lineCap = 'round'; ctx.strokeStyle = C.plum; ctx.lineWidth = 46; ctx.stroke(br); ctx.strokeStyle = c; ctx.lineWidth = 34; ctx.stroke(br);
        ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-6, -10); ctx.lineTo(-6, -200); ctx.stroke();
        ctx.restore();
      });
    }
    bubbles(ctx, t, seed + 5, 14);
  }
  function bubbles(ctx, t, seed, n) {
    const r = H.rng(seed);
    ctx.save();
    for (let i = 0; i < n; i++) {
      const x0 = r.range(40, W - 40), sp = r.range(70, 140), R = r.range(8, 22), ph = r() * 3000;
      const y = HH - ((t * sp + ph) % (HH + 200)), x = x0 + Math.sin(t * 2 + i) * 14;
      ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fill(ellP(x - R * 0.35, y - R * 0.35, R * 0.22, R * 0.16, -0.6));
    }
    ctx.restore();
  }
  // bubble iris wipe: circle grows with a bubbly rim
  function bubbleWipe(ctx, u, cx, cy, drawB) {
    const e = u * u * (3 - 2 * u), R = 2100 * e * e + 4;
    const p = ellP(cx, cy, R, R);
    ctx.save(); ctx.clip(p); drawB(); ctx.restore();
    ctx.save(); ctx.lineWidth = 30; ctx.strokeStyle = C.plum; ctx.stroke(p); ctx.lineWidth = 20; ctx.strokeStyle = C.sky; ctx.stroke(p);
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + u * 2, rr = 18 + (i % 3) * 10; const x = cx + Math.cos(a) * (R + 30), y = cy + Math.sin(a) * (R + 30);
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fill(ellP(x, y, rr, rr)); ctx.lineWidth = 5; ctx.strokeStyle = C.white; ctx.stroke(ellP(x, y, rr, rr)); }
    ctx.restore();
  }

  // ---------- props ----------
  function egg(ctx, x, y, s, t, crack) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, ellP(0, 0, 30, 38), '#ffb37a', '#f08a4a', -4, -4, 4);
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fill(ellP(-10, -14, 8, 11, -0.4));
    ctx.fillStyle = INK; ctx.fill(ellP(-9, 4, 4.5, 6)); ctx.fill(ellP(9, 4, 4.5, 6));
    if (crack > 0) { ctx.strokeStyle = C.plum; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-28, -6); ctx.lineTo(-14, -16); ctx.lineTo(-2, -4); ctx.lineTo(10, -18); ctx.lineTo(28, -6); ctx.stroke(); }
    ctx.restore();
  }
  function brainBadge(ctx, x, y, s, k, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, ellP(0, 0, 120, 120), C.white, C.creamS, -6, -6, 5);
    const col = H.rgba(H.mix('#8fc4ff', '#ff9ec7', k)), sh = H.rgba(H.mix('#5c97e0', '#e86fa3', k));
    const bp = new Path2D(); [[-38, -20, 40], [0, -36, 42], [38, -20, 40], [-30, 22, 40], [30, 22, 40], [0, 10, 40]].forEach(([bx, by, br]) => { bp.moveTo(bx + br, by); bp.arc(bx, by, br, 0, TAU); });
    union(ctx, [bp], col, 4.5);
    ctx.save(); ctx.strokeStyle = sh; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -60); ctx.quadraticCurveTo(-12, -10, 0, 40); ctx.moveTo(-50, -10); ctx.quadraticCurveTo(-30, 0, -40, 25); ctx.moveTo(50, -10); ctx.quadraticCurveTo(30, 0, 40, 25); ctx.stroke(); ctx.restore();
    ctx.restore();
  }
  function calendar(ctx, x, y, s, n, flip) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-120, -120, 240, 250, 28), C.white, C.creamS, -6, -6, 5);
    cel(ctx, rrP(-120, -120, 240, 70, 28), C.pinkD, '#e0584b', -4, -4, 5);
    [-60, 60].forEach((rx) => cel(ctx, rrP(rx - 10, -142, 20, 46, 10), C.lav, C.lavS, -2, -2, 4));
    ctx.fillStyle = C.plum; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `700 34px ${FONT}`; ctx.fillStyle = C.white; ctx.fillText('MONTH', 0, -84);
    ctx.fillStyle = C.plum; ctx.font = `700 110px ${FONT}`; ctx.fillText(String(n), 0, 38);
    if (flip > 0 && flip < 1) { ctx.save(); ctx.translate(0, -50); ctx.scale(1, 1 - flip * 2 < 0 ? -(1 - flip * 2) : 1 - flip * 2); cel(ctx, rrP(-120, 0, 240, 180, 24), C.cream, C.creamS, -4, -4, 4.5); ctx.restore(); }
    ctx.restore();
  }
  function food(ctx, x, y, s) { cel(ctx, ellP(x, y, 16 * s, 13 * s), '#c98a5c', '#a46a43', -2, -2, 3.5); }
  function rankBadge(ctx, x, y, n, k, fill = C.white) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); cel(ctx, ellP(0, 0, 40, 40), fill, H.rgba(H.mix(fill, C.plum, 0.15)), -3, -3, 4.5); ctx.fillStyle = C.plum; ctx.font = `700 46px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('#' + n, 0, 3); ctx.restore(); }
  function burst(ctx, x, y, t, t0, R = 260) {
    const u = t - t0; if (u < 0 || u > 1.2) return;
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + 0.2, d = R * H.ease.out(H.clamp(u / 0.6)), k = 1 - H.clamp((u - 0.6) / 0.6);
      sparkle(ctx, x + Math.cos(a) * d, y + Math.sin(a) * d, 26 * k, i % 2 ? C.butter : C.white, a, 3.5); }
  }
  function speedLines(ctx, cx, cy, t, k, col = 'rgba(255,255,255,0.75)') {
    if (k <= 0) return; const r = H.rng(Math.floor(t * 15) + 7);
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round';
    for (let i = 0; i < 26; i++) { const a = r() * TAU, r0 = r.range(430, 520), r1 = r0 + r.range(120, 260) * k; ctx.lineWidth = r.range(4, 10);
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.stroke(); }
    ctx.restore();
  }

  // ---------- ladder layout (each fish ~80% of the one above) ----------
  const LAD = [[540, 640, 1.25], [560, 930, 1.0], [430, 1150, 0.8], [660, 1300, 0.64], [440, 1430, 0.51]];
  const START = [[220, 1240, 0.8], [840, 760, 1.0], [880, 1180, 0.64], [260, 760, 1.25], [560, 1420, 0.51]];
  const ANEM = ['#c58cf0', '#9b62d6', '#ffd6f4'];

  const sceneT = [0, 3.99, 6.29, 19.03, 27.24, 33.46, 36.99];
  const scenes = [
    // 0: hook: full finished fish + hook text from frame 0
    { s: sceneT[0], draw(ctx, t) {
      const push = 1 + t * 0.012;
      ctx.save(); ctx.translate(540, 1000); ctx.scale(push, push); ctx.translate(-540, -1000);
      reefBg(ctx, t, SEA.sunny, 11);
      anemone(ctx, 540, 1600, 760, t, ANEM, 24, 330, 4);
      ctx.restore();
      const li = w(0, 'lied') - 0.15, tu = w(0, 'turn') - 0.15, fe = w(0, 'female') - 0.15;
      speedLines(ctx, 540, 1000, t, t > tu ? 1 - H.clamp((t - tu - 0.6) / 0.5) : 0);
      const sq = squash(t, tu, 0.25);
      const eyes = t > fe ? 'star' : (t > li ? 'shock' : 'normal');
      fish(ctx, 540, 1010 + bob(t, 0, 12), 1.95, { t, eyes, mouth: t > fe ? 'smile' : (t > li ? 'O' : 'w'), sx: sq[0], sy: sq[1], lashes: seg(t, fe, fe + 0.25), bow: pop(t, fe).s, look: [0.3, 0] });
      burst(ctx, 560, 1000, t, tu, 420);
      if (t > li) { qmark(ctx, 930, 760, 120, t, li, 0, '!?'); }
      // MALE -> FEMALE tag
      if (t < fe) tag(ctx, 540, 1330, 'MALE', C.sky, 1, 62);
      else label(ctx, 'FEMALE', 540, 1330, 62, t, fe, C.pink);
      // hook words, full size + opacity at t=0
      ctx.save(); ctx.translate(540, 300); ctx.rotate(Math.sin(t * 3) * 0.015);
      fitText(ctx, 'DAD BECOMES', 0, 0, 118, 960, { fill: C.white, line: C.skyD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
      ctx.save(); ctx.translate(540, 480); ctx.rotate(-0.04 + Math.sin(t * 4) * 0.02);
      fitText(ctx, 'MOM?!', 0, 0, 180, 960, { fill: C.butter, line: C.pinkD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
    } },

    // 1: every clownfish is born male
    { s: sceneT[1], draw(ctx, t) {
      reefBg(ctx, t, SEA.warm, 21);
      // rock
      cel(ctx, roundPoly([[160, 1500], [260, 1150], [560, 1080], [860, 1160], [940, 1500]], 90), '#b9b0c9', '#968cab', -10, -10, 5.5);
      const bo = w(1, 'born') - 0.15, ma = w(1, 'male') - 0.15;

      for (let i = 0; i < 14; i++) {
        const ex = 330 + (i % 5) * 105 + (Math.floor(i / 5) % 2) * 50, ey = 1230 + Math.floor(i / 5) * 80, hatch = bo + i * 0.05;
        if (t < hatch + 0.1) egg(ctx, ex, ey, 1.35, t, t > hatch - 0.25);
        else { const u = t - hatch - 0.1, sx = ex + Math.sin(i * 2.1) * 260 * H.ease.out(H.clamp(u / 1.1)), sy = ey - 380 * H.ease.out(H.clamp(u / 1.1)) - (0.5 + 0.5 * Math.sin(i * 3.7)) * 140 * H.clamp(u);
          fish(ctx, sx, sy + bob(t, i, 8), 0.5 * Math.min(1, pop(t, hatch + 0.1).s), { t, dir: i % 2 ? -1 : 1, ph: i, eyes: 'happy', mouth: 'smile' }); }
      }
      headline(ctx, t, [['BORN MALE', P_[1].s - 0.15]], 300, 132, C.skyD);
      label(ctx, 'EVERY SINGLE ONE', 540, 470, 56, t, ma, C.sky);
    } },

    // 2: the size line inside the anemone (continuous through biggest / second / the rest)
    { s: sceneT[2], draw(ctx, t) {
      const or = w(3, 'ordered') - 0.15, bi = w(4, 'biggest') - 0.15, bs = w(4, 'boss') - 0.15, se = w(5, 'second') - 0.15, br = w(5, 'breeding') - 0.15, ev = w(6, 'everyone') - 0.15, nv = w(7, 'never') - 0.15, li = w(2, 'line') - 0.15;
      // camera focus
      const foc = t < bi ? [1000, 1] : t < se ? [940, 1.07] : t < ev ? [1000, 1.07] : [1055, 1.07];
      const fprev = t < bi ? [1000, 1] : t < se ? [1000, 1] : t < ev ? [940, 1.07] : [1000, 1.07];
      const tc = t < bi ? 0 : t < se ? bi : t < ev ? se : ev, k = seg(t, tc, tc + 0.6);
      const cy = H.lerp(fprev[0], foc[0], k), z = H.lerp(fprev[1], foc[1], k);
      ctx.save(); ctx.translate(540, 1000); ctx.scale(z, z); ctx.translate(-540, -cy);
      reefBg(ctx, t, SEA.deep, 31);
      anemone(ctx, 540, 1640, 820, t, ['#ffb1d0', '#ef7bac', '#fff0f6'], 26, 340, 8);
      const g = seg(t, or, or + 0.9);
      const ord = [3, 1, 0, 2, 4]; // fish i starts at START[ord-index]
      for (let i = 4; i >= 0; i--) {
        const a = START[ord[i]], b = LAD[i], enter = pop(t, P_[2].s - 0.1 + i * 0.12, 0.8).s;
        if (enter <= 0) continue;
        const x = H.lerp(a[0], b[0], g), y = H.lerp(a[1], b[1], g) - Math.sin(g * Math.PI) * 60, s = b[2];
        const isF = i === 0, isM = i === 1, rest = i >= 2;
        const waiting = rest && t > ev;
        fish(ctx, x, y + bob(t, i * 1.3, 8), s * enter, { t, ph: i * 1.7, dir: (g > 0.5 ? (i % 2 ? -1 : 1) : (a[0] > 540 ? -1 : 1)),
          crown: isF ? pop(t, bi + 0.1).s : 0, lashes: isF ? 1 : 0, eyes: waiting ? (t > nv ? 'blink' : 'normal') : (isF && t > bs ? 'happy' : 'normal'), mouth: waiting && t > nv ? 'flat' : 'w', sweat: waiting && t > nv, look: [0.2, rest ? -0.3 : 0] });
        if (g > 0.6) rankBadge(ctx, b[0] + (i % 2 ? -1 : 1) * (190 * s + 40), b[1] - 60 * s, i + 1, pop(t, or + 0.5 + i * 0.08).s, isF ? C.pink : isM ? C.sky : C.white);
      }
      if (t > se + 0.3 && t < ev + 0.5) for (let i = 0; i < 3; i++) { const u = ((t - se) * 0.8 + i / 3) % 1; heart(ctx, 760 + i * 40, 860 - u * 200, 22 * (1 - u), C.pinkD, 0.2); }
      ctx.restore();
      // labels (screen space)
      headline(ctx, t, [['ONE STRICT LINE', P_[2].s - 0.1], ['BY SIZE', w(3, 'size') - 0.15], ['#1 = FEMALE', bi], ['#2 = MALE', se], ['THE REST?', ev]], 300, 120, C.mintD);
      label(ctx, 'THE BOSS', 540, 470, 58, t, bs, C.butter, se - 0.1);
      label(ctx, 'BREEDING MALE', 540, 470, 58, t, br, C.sky, ev - 0.1);
      label(ctx, 'WAITING...', 540, 470, 58, t, ev + 0.2, C.white, nv - 0.1);
      label(ctx, 'NOT BREEDING', 540, 470, 58, t, nv, '#e6b8ec');
    } },

    // 3: little ones stay small on purpose: 80%
    { s: sceneT[3], draw(ctx, t) {
      reefBg(ctx, t, { ...SEA.sunny, top: '#b7ecf5', bot: '#59b3d6' }, 41);
      anemone(ctx, 540, 1640, 700, t, ['#a8eccb', '#5fc79a', '#efffe8'], 22, 260, 12);
      const sm = w(8, 'small') - 0.15, pu = w(8, 'purpose') - 0.15, ei = w(9, 'eighty') - 0.15, ki = w(10, 'kicks') - 0.15, ne = w(10, 'never') - 0.15;
      const cmp = seg(t, ei - 0.5, ei);
      // food pellets drifting to the small fish
      if (t < ei) for (let i = 0; i < 5; i++) food(ctx, 820 - ((t - sceneT[3]) * 50 + i * 40) % 220, 980 + Math.sin(t * 2 + i) * 40 + i * 30, 1.4);
      // small fish: big on screen, refuses food, then shrinks into the comparison
      const fx = H.lerp(560, 640, cmp), fy = H.lerp(1060, 1180, cmp), fs = H.lerp(1.5, 0.8, cmp);
      fish(ctx, fx, fy + bob(t, 0, 10), fs, { t, dir: t > pu && t < ei ? -1 : 1, eyes: t > pu && t < ei ? 'squeeze' : (t > ne ? 'happy' : 'normal'), mouth: t > pu && t < ei ? 'flat' : (t > ne ? 'smile' : 'w'), sweat: t > pu && t < ei, look: [0.3, 0] });
      // big fish above (the one it must not outgrow)
      const bp = pop(t, ei - 0.35, 0.9);
      if (bp.s > 0) {
        fish(ctx, 420, 820 + bob(t, 2, 8), 1.0 * bp.s, { t, ph: 2, vein: t > ki && t < ne, eyes: t > ki && t < ne ? 'squeeze' : 'normal', mouth: t > ne ? 'smile' : 'w', look: [0.4, 0.4] });
        // size bracket: heights 1.0 vs 0.8
        const k = pop(t, ei, 1).s;
        if (k > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, k); ctx.strokeStyle = C.plum; ctx.lineWidth = 8; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(150, 820 - 94); ctx.lineTo(150, 820 + 94); ctx.moveTo(130, 726); ctx.lineTo(170, 726); ctx.moveTo(130, 914); ctx.lineTo(170, 914);
          ctx.moveTo(930, 1180 - 75); ctx.lineTo(930, 1180 + 75); ctx.moveTo(910, 1105); ctx.lineTo(950, 1105); ctx.moveTo(910, 1255); ctx.lineTo(950, 1255); ctx.stroke(); ctx.restore();
          label(ctx, '100%', 150, 640, 46, t, ei, C.white); }
        numPop(ctx, '80%', 860, 980, 150, t, ei, { line: C.pinkD, rot: 0.05 });
      }
      // eviction arrow, crossed out on "never"
      const ap = H.clamp((t - ki) / 0.4);
      if (ap > 0) {
        dotted(ctx, bez([700, 1260], [820, 1380], [930, 1420], [1010, 1500]), ap, C.red, 7, 22, 1.2);
        label(ctx, 'KICKED OUT?', 800, 1560, 46, t, ki, '#ffd0d0', ne - 0.05);
        const xp = pop(t, ne, 1.3); if (xp.s > 0) { ctx.save(); ctx.translate(860, 1400); ctx.scale(xp.sx, xp.sy); ctx.strokeStyle = C.plum; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-70, -70); ctx.lineTo(70, 70); ctx.moveTo(70, -70); ctx.lineTo(-70, 70); ctx.stroke(); ctx.strokeStyle = C.red; ctx.lineWidth = 22; ctx.stroke(); ctx.restore(); }
      }
      headline(ctx, t, [['SMALL', P_[8].s - 0.1], ['ON PURPOSE', pu], ['NEVER TOO BIG', ei - 0.1], ['SO: SAFE!', ne + 0.25]], 300, 124, C.pinkD);
      if (t > ne + 0.2) burst(ctx, fx, fy, t, ne + 0.2, 260);
    } },

    // 4: the female is gone: brain switches first, body takes months (muted dusk palette)
    { s: sceneT[4], draw(ctx, t) {
      reefBg(ctx, t, SEA.dusk, 51);
      anemone(ctx, 540, 1640, 760, t, ['#c9b8de', '#9a86b8', '#efe6f6'], 24, 300, 16);
      const go = P_[11].s, brn = w(12, 'brain') - 0.15, sw = w(12, 'switches') - 0.15, bo = w(13, 'body') - 0.15, mo = w(13, 'months') - 0.15;
      // empty top spot: faint dotted outline where she was, crown sinking gently
      const fade = 1 - seg(t, brn - 0.2, brn + 0.4);
      if (fade > 0) { ctx.save(); ctx.globalAlpha = fade; ctx.setLineDash([18, 16]); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.stroke(ellP(540, 700, 190, 118)); ctx.restore();
        ctx.save(); ctx.globalAlpha = fade; const cy = 560 + seg(t, go, go + 1.6) * 240; ctx.translate(540, cy); ctx.rotate(Math.sin(t * 2) * 0.2);
        const cp = roundPoly([[-52, 30], [-60, -26], [-28, 4], [0, -40], [28, 4], [60, -26], [52, 30]], 8); cel(ctx, cp, C.butterD, '#e0a91f', -4, -4, 4.5); ctx.restore(); }
      // the breeding male rises into view
      const rise = seg(t, brn - 0.4, brn + 0.3);
      const k = seg(t, sw, sw + 0.7), body = seg(t, mo, mo + 1.6);
      if (rise > 0) {
        fish(ctx, 540, H.lerp(1300, 1080, rise) + bob(t, 0, 8), 1.55, { t, eyes: t > sw + 0.7 ? 'happy' : 'normal', mouth: t > sw ? 'o' : 'w', lashes: body, crown: body > 0.95 ? pop(t, mo + 1.6).s : 0, look: [0.2, -0.4] });
        const bb = pop(t, brn, 1.1);
        if (bb.s > 0) { ctx.save(); ctx.translate(800, 760); ctx.scale(bb.sx, bb.sy); brainBadge(ctx, 0, 0, 1, k, t); ctx.restore(); dotted(ctx, bez([740, 860], [700, 920], [680, 960], [650, 990]), Math.min(1, bb.s), C.white, 6, 20, 0.8); }
        if (k > 0 && k < 1) for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + t * 3; sparkle(ctx, 800 + Math.cos(a) * 150, 760 + Math.sin(a) * 150, 22, C.butter, a, 3.5); }
        const cp = pop(t, mo - 0.1, 1);
        if (cp.s > 0) { const n = 1 + Math.min(5, Math.floor(Math.max(0, t - mo) * 3.2)), fl = ((t - mo) * 3.2) % 1; ctx.save(); ctx.translate(250, 780); ctx.scale(cp.sx, cp.sy); calendar(ctx, 0, 0, 0.95, n, n < 6 ? fl : 0); ctx.restore(); }
      }
      headline(ctx, t, [['THE BOSS IS GONE', go - 0.1, 104], ['BRAIN FIRST', brn], ['THEN THE BODY', bo]], 300, 120, C.lavD);
      label(ctx, 'MALE', 540, 470, 56, t, brn + 0.1, C.sky, sw + 0.3);
      label(ctx, 'FEMALE BRAIN', 540, 470, 56, t, sw + 0.4, C.pink, mo - 0.1);
      label(ctx, 'TAKES MONTHS', 540, 470, 56, t, mo, C.butter);
    } },

    // 5: everyone moves up one rung; a new dad
    { s: sceneT[5], draw(ctx, t) {
      reefBg(ctx, t, SEA.warm, 61);
      anemone(ctx, 540, 1640, 820, t, ['#ffd27a', '#f2a93b', '#fff4d6'], 26, 330, 20);
      const mv = w(14, 'moves') - 0.15, nd = w(15, 'new') - 0.15, dd = w(15, 'dad') - 0.15;
      const g = seg(t, mv, mv + 0.7);
      // fish j (old rank j+2) moves from LAD[j+1] to LAD[j]; the new female already at top
      fish(ctx, LAD[0][0], LAD[0][1] + bob(t, 0, 8), LAD[0][2], { t, crown: 1, lashes: 1, eyes: 'happy', mouth: 'smile' });
      rankBadge(ctx, LAD[0][0] + 230, LAD[0][1] - 75, 1, 1, C.pink);
      for (let j = 1; j <= 3; j++) {
        const a = LAD[j + 1], b = LAD[j], x = H.lerp(a[0], b[0], g), y = H.lerp(a[1], b[1], g), s = H.lerp(a[2], b[2], g);
        const isDad = j === 1;
        fish(ctx, x, y + bob(t, j, 8), s, { t, ph: j * 1.7, dir: j % 2 ? -1 : 1, eyes: isDad && t > dd ? 'star' : 'normal', mouth: isDad && t > dd ? 'smile' : 'w', look: [0.2, -0.5] });
        if (g > 0 && g < 1) dotted(ctx, [[a[0] + (j % 2 ? 200 : -200) * a[2], a[1]], [b[0] + (j % 2 ? 200 : -200) * b[2], b[1] + 40]], 1, C.white, 6, 20, 0.8);
        if (g >= 1) rankBadge(ctx, b[0] + (j % 2 ? -1 : 1) * (190 * b[2] + 40), b[1] - 60 * b[2], j + 1, pop(t, mv + 0.7 + j * 0.06).s, isDad ? C.sky : C.white);
      }
      speedLines(ctx, 540, 1000, t, g > 0 && g < 1 ? 0.6 : 0);
      if (t > dd) for (let i = 0; i < 3; i++) { const u = ((t - dd) * 0.9 + i / 3) % 1; heart(ctx, 680 + i * 50, 880 - u * 160, 20 * (1 - u), C.pinkD, 0.2); }
      headline(ctx, t, [['EVERYONE', P_[14].s - 0.1], ['MOVES UP', mv]], 300, 128, C.mintD);
      label(ctx, 'NEW DAD!', 560, 470, 60, t, nd, C.sky);
    } },

    // 6: loop back: who would he become?
    { s: sceneT[6], draw(ctx, t) {
      reefBg(ctx, t, SEA.sunset, 71);
      anemone(ctx, 540, 1600, 760, t, ANEM, 24, 330, 4);
      const re = w(16, 'real') - 0.15, wh = w(17, 'who') - 0.15, be = w(17, 'become') - 0.15;
      fish(ctx, 540, 1010 + bob(t, 0, 12), 1.8, { t, eyes: t > be ? 'happy' : 'normal', mouth: t > be ? 'smile' : 'o', look: [0.2, -0.3] });
      qmark(ctx, 220, 760, 130, t, re, 0); qmark(ctx, 880, 720, 140, t, re + 0.1, 1.4); qmark(ctx, 900, 1260, 100, t, re + 0.2, 2.2);
      headline(ctx, t, [['DAD...', P_[16].s - 0.12, 140], ['OR MOM?', wh, 150]], 320, 140, C.pinkD);
      tag(ctx, 380, 1330, 'DAD', C.sky, 1, 58);
      label(ctx, 'MOM', 700, 1330, 58, t, wh + 0.1, C.pink);
      label(ctx, 'COMMENT!', 540, 1520, 64, t, be, C.mint);
      if (t > be) confetti(ctx, t, be, 540, 900, 30, 91);
    } },
  ];

  const CUTS = scenes.slice(1).map((sc, i) => ({ t: sc.s, shape: ['bubble', 'star', 'bubble', 'bubble', 'star', 'heart'][i] }));
  const CUTW = 0.4;

  function explainer(ctx, W_, H_, t0) {
    const t = q15(t0);
    let i = 0; for (let j = 0; j < CUTS.length; j++) if (t >= CUTS[j].t - CUTW / 2) i = j + 1;
    const c = CUTS[i - 1];
    if (c && t < c.t + CUTW / 2) {
      const u = (t - (c.t - CUTW / 2)) / CUTW;
      scenes[i - 1].draw(ctx, t);
      if (c.shape === 'bubble') bubbleWipe(ctx, u, 540, 1000, () => scenes[i].draw(ctx, t));
      else wipe(ctx, W_, H_, u, c.shape, 540, 1050, () => scenes[i].draw(ctx, t));
    } else scenes[i].draw(ctx, t);
  }
  function thumbnail(ctx) { scenes[0].draw(ctx, 3.6); }

  function scoreSound(k) {
    const pop_ = (at, f = 700, g = 0.6, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const big_ = (at, f = 'E6') => { k.play('ding', at, { f, gain: 0.35 }); pop_(at, 900, 0.8, 0, false); };
    const blub = (at, f = 500, g = 0.16) => k.tone(at, { f: [[0, f], [0.09, f * 2.2]], type: 'sine', dur: 0.11, gain: g, a: 0.004, hold: 0.02, minor: true });
    CUTS.forEach((c) => { k.noise(c.t - 0.2, { dur: 0.38, color: 'pink', filter: 'bandpass', f: [[0, 500], [0.38, 2400]], q: 0.9, gain: 0.26, a: 0.07 }); if (c.shape === 'bubble') { blub(c.t - 0.12, 420, 0.2); blub(c.t - 0.02, 620, 0.2); blub(c.t + 0.08, 820, 0.18); } else k.play('sparkle', c.t, { n: 4, gain: 0.35 }); });
    // hook
    k.play('whoosh', 0.02, { dur: 0.9, gain: 0.25 }); pop_(0.06, 650, 0.6, 0, false);
    for (let i = 0; i < 6; i++) blub(0.2 + i * 0.55, 400 + (i * 137) % 400);
    k.play('error', w(0, 'lied') - 0.15, { f: 'C4', gain: 0.2 }); pop_(w(0, 'lied') - 0.1, 900, 0.5);
    k.play('riser', w(0, 'turn') - 0.6, { dur: 0.5, gain: 0.2 }); k.play('sparkle', w(0, 'turn') - 0.15, { n: 8, gain: 0.5 });
    k.play('success', w(0, 'female') - 0.15, { f: 'E6', gain: 0.4 });
    // born
    big_(P_[1].s - 0.15, 'G5');
    for (let i = 0; i < 14; i++) pop_(w(1, 'born') - 0.05 + i * 0.05, 700 + (i * 97) % 600, 0.35, -0.5 + (i % 5) * 0.25);
    pop_(w(1, 'male') - 0.15, 800, 0.6, 0, false);
    // line
    for (let i = 0; i < 5; i++) k.play('swish', P_[2].s - 0.1 + i * 0.12, { gain: 0.2, minor: true });
    big_(w(2, 'line') - 0.15, 'C6'); k.play('whoosh', w(3, 'ordered') - 0.15, { dur: 0.8, gain: 0.3 });
    for (let i = 0; i < 5; i++) k.play('tock', w(3, 'ordered') + 0.35 + i * 0.08, { f: 600 + i * 120, gain: 0.3, minor: true });
    big_(w(4, 'biggest') - 0.15, 'E6'); k.play('sparkle', w(4, 'biggest') - 0.05, { n: 6, gain: 0.4 }); pop_(w(4, 'boss') - 0.15, 650, 0.6, 0, false);
    big_(w(5, 'second') - 0.15, 'D6'); k.play('ding', w(5, 'breeding') - 0.15, { f: 'A5', gain: 0.25 });
    k.play('whoosh', w(6, 'everyone') - 0.2, { dur: 0.5, gain: 0.2 }); pop_(w(6, 'everyone') + 0.05, 600, 0.5);
    k.play('error', w(7, 'never') - 0.15, { f: 'A3', gain: 0.18 });
    // small
    big_(P_[8].s - 0.1, 'G5'); k.play('swish', w(8, 'purpose') - 0.15, { gain: 0.3 }); blub(w(8, 'purpose'), 300, 0.18);
    k.play('stamp', w(9, 'eighty') - 0.15, { gain: 0.45 }); k.play('ding', w(9, 'eighty') - 0.1, { f: 'C6', gain: 0.3 });
    k.play('whoosh', w(10, 'kicks') - 0.15, { dur: 0.4, gain: 0.25 }); k.play('slap', w(10, 'never') - 0.15, { gain: 0.45 });
    k.play('success', w(10, 'never') + 0.25, { f: 'C6', gain: 0.4 }); k.play('sparkle', w(10, 'never') + 0.3, { n: 6, gain: 0.4 });
    // switch (softer)
    k.play('whoosh', P_[11].s - 0.1, { dur: 1.2, gain: 0.18 }); k.tone(P_[11].s, { f: 330, type: 'sine', dur: 1.2, gain: 0.08, a: 0.3 });
    pop_(w(12, 'brain') - 0.15, 650, 0.6, 0, false); k.play('riser', w(12, 'switches') - 0.3, { dur: 0.5, gain: 0.2 });
    k.play('sparkle', w(12, 'switches') - 0.1, { n: 7, gain: 0.45 }); big_(w(12, 'switches') + 0.3, 'E6');
    for (let i = 0; i < 6; i++) k.play('paper', w(13, 'months') - 0.1 + i * 0.31, { dur: 0.15, gain: 0.3, minor: true });
    k.play('ding', w(13, 'months') + 1.55, { f: 'G6', gain: 0.25 });
    // up
    big_(P_[14].s - 0.1, 'G5'); k.play('whoosh', w(14, 'moves') - 0.15, { dur: 0.7, gain: 0.35 });
    for (let i = 0; i < 3; i++) blub(w(14, 'moves') + i * 0.12, 500 + i * 200, 0.2);
    k.play('success', w(15, 'dad') - 0.15, { f: 'C6', gain: 0.45 }); k.play('sparkle', w(15, 'dad'), { n: 5, gain: 0.4 });
    // end
    big_(P_[16].s - 0.12, 'E6'); [0, 0.1, 0.2].forEach((d, i) => pop_(w(16, 'real') - 0.15 + d, 600 + i * 150, 0.5, -0.4 + i * 0.4));
    big_(w(17, 'who') - 0.15, 'G6');
    k.play('success', w(17, 'become') - 0.1, { f: 'C6', gain: 0.5 }); k.play('sparkle', w(17, 'become'), { n: 8, gain: 0.6 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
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
