// ===== Kawaii Anime, vertical: "Why do you cry when you're not even sad?" (three kinds of tears) =====
(function () {
  // ---------- Kawaii anime: clean warm-brown outlines, one cel-shadow tone, glossy anime eyes; navy-haired girl, tear-drop trio, dusk bedroom, butter kitchen, lilac lab, green park, sunset bench ----------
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
  const P_ = [{"s":0.25,"e":2.13,"text":"Why do you cry when you're not even sad?","words":[["why",0.25],["do",0.44],["you",0.56],["cry",0.75],["when",0.94],["youre",1.19],["not",1.5],["even",1.69],["sad",1.94]]},{"s":2.62,"e":4.78,"text":"Because your eyes make three kinds of tears.","words":[["because",2.62],["your",3.04],["eyes",3.28],["make",3.52],["three",3.76],["kinds",4.06],["of",4.36],["tears",4.48]]},{"s":5.14,"e":6.68,"text":"The first kind never stops.","words":[["the",5.14],["first",5.35],["kind",5.7],["never",5.98],["stops",6.33]]},{"s":7.05,"e":9.55,"text":"Every blink spreads basal tears,","words":[["every",7.05],["blink",7.51],["spreads",7.97],["basal",8.62],["tears",9.08]]},{"s":9.64,"e":10.6,"text":"oil, water and mucus,","words":[["oil",9.64],["water",9.82],["and",10.12],["mucus",10.3]]},{"s":10.89,"e":12.42,"text":"so your eyes don't dry out.","words":[["so",10.89],["your",11.04],["eyes",11.34],["dont",11.65],["dry",11.96],["out",12.19]]},{"s":12.8,"e":14.81,"text":"The second kind is reflex tears.","words":[["the",12.8],["second",13.03],["kind",13.5],["is",13.81],["reflex",13.96],["tears",14.43]]},{"s":15.24,"e":18.06,"text":"Chop an onion, and your eyes flood to wash it away.","words":[["chop",15.24],["an",15.53],["onion",15.67],["and",16.03],["your",16.25],["eyes",16.54],["flood",16.83],["to",17.19],["wash",17.34],["it",17.63],["away",17.77]]},{"s":18.52,"e":19.9,"text":"The third kind is weird.","words":[["the",18.52],["third",18.74],["kind",19.1],["is",19.39],["weird",19.54]]},{"s":20.27,"e":23.85,"text":"In 1981, scientists compared onion tears","words":[["in",20.27],["1981",20.48],["scientists",20.91],["compared",21.96],["onion",22.8],["tears",23.33]]},{"s":23.92,"e":25.52,"text":"with tears from sad movies.","words":[["with",23.92],["tears",24.21],["from",24.58],["sad",24.87],["movies",25.08]]},{"s":25.86,"e":27.73,"text":"The sad tears carried more protein.","words":[["the",25.86],["sad",26.05],["tears",26.24],["carried",26.57],["more",27.02],["protein",27.27]]},{"s":28.08,"e":31.44,"text":"Humans seem to be the only animals that cry from feelings.","words":[["humans",28.08],["seem",28.51],["to",28.79],["be",28.94],["the",29.08],["only",29.29],["animals",29.58],["that",30.08],["cry",30.37],["from",30.58],["feelings",30.87]]},{"s":31.88,"e":33.44,"text":"Scientists think it's a signal,","words":[["scientists",31.88],["think",32.5],["its",32.81],["a",33.0],["signal",33.06]]},{"s":33.8,"e":35.55,"text":"a way to ask for help without a word.","words":[["a",33.8],["way",33.86],["to",34.05],["ask",34.17],["for",34.36],["help",34.55],["without",34.8],["a",35.24],["word",35.3]]},{"s":36.03,"e":37.79,"text":"So which kind did you cry last?","words":[["so",36.03],["which",36.17],["kind",36.54],["did",36.83],["you",37.05],["cry",37.27],["last",37.49]]}];
  const w = (i, word, n = 1) => { let k = 0; const f = P_[i].words.find((x) => x[0] === word && ++k === n); if (!f) throw new Error('no word ' + word); return f[1]; };
  const BEATS = [
    { id: 'hook', s: 0, e: P_[1].e, on: 'FULL FRAME at 0 s: big finished anime girl, smiling while tears stream down, "3 SECRET TEARS" text; ?! on "sad"; three numbered tear-drop characters pop on "three"' },
    { id: 'basal', s: P_[2].s, e: P_[5].e, on: 'giant anime eye close-up, TEAR #1 / NONSTOP, blinks on "blink", BASAL; cross-section panel builds OIL / WATER / MUCUS on each word; NEVER DRY' },
    { id: 'reflex', s: P_[6].s, e: P_[7].e, on: 'warm kitchen: girl over a cutting board, cheeky onion, knife chops on "chop", fumes rise, tears flood on "flood", REFLEX, WASH IT AWAY' },
    { id: 'weird', s: P_[8].s, e: P_[8].e, on: 'tear #3 character with a heart, TEAR #3, WEIRD? sparkles' },
    { id: 'lab', s: P_[9].s, e: P_[11].e, on: 'lilac 1981 lab: ONION tube vs SAD MOVIE tube (mini TV with rain cloud); protein dots fill the sad tube, MORE PROTEIN' },
    { id: 'humans', s: P_[12].s, e: P_[12].e, on: 'green park: girl cries a single tear, puzzled cat and dog with dry eyes, ONLY HUMANS?, heart on "feelings"' },
    { id: 'signal', s: P_[13].s, e: P_[14].e, on: 'sunset bench: friend notices, signal rings from the tear, A SIGNAL, empty "..." bubble on "without a word", hug' },
    { id: 'end', s: P_[15].s, e: P_[15].e, on: 'three tear characters 1/2/3 (BASAL, REFLEX, FEELINGS), WHICH ONE?, COMMENT! (loops to hook)' },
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

  // ---------- tear-drop character ----------
  function tearChar(ctx, x, y, s, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s * (o.sx || 1), s * (o.sy || 1));
    const p = new Path2D(); p.moveTo(0, -95); p.bezierCurveTo(28, -46, 64, -8, 64, 30); p.arc(0, 30, 64, 0, Math.PI); p.bezierCurveTo(-64, -8, -28, -46, 0, -95); p.closePath();
    const col = o.col || [TEAR.b, TEAR.s];
    cel(ctx, p, col[0], col[1], -8, -8, 5); shine(ctx, -26, 6, 10, 20, 0.3);
    eye(ctx, -21, 24, 12, 16, '#2f6fa8', o.eyes || 'normal', -1, o.look || [0, 0]); eye(ctx, 21, 24, 12, 16, '#2f6fa8', o.eyes || 'normal', 1, o.look || [0, 0]);
    blush(ctx, -38, 50, 10, 6); blush(ctx, 38, 50, 10, 6);
    mouth(ctx, 0, 54, 8, o.mouth || 'w');
    if (o.num) { cel(ctx, ellP(0, -150, 40, 40), C.white, C.creamS, -3, -3, 4.5); ctx.fillStyle = C.plum; ctx.font = `700 52px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.num, 0, -146); }
    if (o.heart) heart(ctx, 52, -70, 26, C.pinkD, 0.2);
    ctx.restore();
  }

  // ---------- backgrounds ----------
  function bedroomBg(ctx, t, seed) {
    const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#e9e1ff'); g.addColorStop(1, '#ffe3ec'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    // wallpaper stars
    const r = H.rng(seed); ctx.fillStyle = 'rgba(255,255,255,0.7)';
    for (let i = 0; i < 26; i++) ctx.fill(starP(r.range(30, W - 30), r.range(140, 1300), r.range(8, 15), r() * 3));
    // window with dusk sky and moon
    cel(ctx, rrP(640, 560, 340, 420, 40), '#c6b8f2', '#a998e4', -6, -6, 5);
    ctx.save(); ctx.clip(rrP(640, 560, 340, 420, 40)); ctx.fillStyle = '#ffd9a8'; ctx.fillRect(640, 860, 340, 140); cel(ctx, ellP(880, 660, 40, 40), '#fff6d8', '#f3e2a8', -3, -3, 0); ctx.restore();
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(810, 560); ctx.lineTo(810, 980); ctx.moveTo(640, 770); ctx.lineTo(980, 770); ctx.stroke(); ctx.restore();
    // shelf + plush
    cel(ctx, rrP(60, 760, 300, 26, 10), '#f6cfa8', '#e0b088', -3, -3, 4.5);
    cel(ctx, ellP(150, 712, 52, 46), '#fff1a8', '#f3cf6b', -4, -4, 4.5); eye(ctx, 132, 708, 7, 9, '#7d5d40', 'happy'); eye(ctx, 168, 708, 7, 9, '#7d5d40', 'happy');
    cel(ctx, rrP(250, 690, 60, 70, 12), '#c9efd9', '#93d4b0', -3, -3, 4.5);
    // bed blanket at the bottom
    cel(ctx, rrP(-60, 1500, W + 120, 600, 90), '#cfe0ff', '#a9c3f2', -10, -12, 5.5);
    ctx.save(); ctx.clip(rrP(-60, 1500, W + 120, 600, 90)); ctx.fillStyle = 'rgba(255,255,255,0.6)'; for (let j = 0; j < 4; j++) for (let i = -1; i < 9; i++) ctx.fill(heartP(i * 140 + (j % 2) * 70 + 30, 1600 + j * 110, 14)); ctx.restore();
    twinkles(ctx, W, 1300, t, seed, 7, (x, y) => x > 200 && x < 880 && y > 400);
  }
  function eyeArea(ctx, t, blinkK, film) {
    // skin close-up
    ctx.fillStyle = '#ffe6d6'; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.fillStyle = 'rgba(244,185,154,0.35)'; ctx.fill(ellP(540, 1150, 620, 300)); ctx.restore();
    const cx = 540, cy = 820, hw = 430;
    const almond = new Path2D(); almond.moveTo(cx - hw, cy); almond.bezierCurveTo(cx - 240, cy - 330, cx + 240, cy - 330, cx + hw, cy - 10); almond.bezierCurveTo(cx + 250, cy + 250, cx - 260, cy + 250, cx - hw, cy); almond.closePath();
    // brow
    ctx.save(); ctx.strokeStyle = HAIR.navy[0]; ctx.lineWidth = 40; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - 400, cy - 330); ctx.quadraticCurveTo(cx, cy - 470, cx + 410, cy - 360); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.clip(almond);
    ctx.fillStyle = '#ffffff'; ctx.fill(almond); ctx.fillStyle = '#e5edf7'; ctx.fill(ellP(cx, cy - 170, 470, 120));
    // iris (glossy anime)
    const ix = cx + Math.sin(t * 0.8) * 14, iy = cy - 10;
    const g = ctx.createLinearGradient(0, iy - 200, 0, iy + 200); g.addColorStop(0, '#1f2a4f'); g.addColorStop(0.45, '#3f6fbf'); g.addColorStop(1, '#a9d8ff');
    ctx.fillStyle = g; ctx.fill(ellP(ix, iy, 200, 205)); ctx.lineWidth = 8; ctx.strokeStyle = C.dark; ctx.stroke(ellP(ix, iy, 200, 205));
    ctx.fillStyle = '#1a1430'; ctx.fill(ellP(ix, iy, 92, 96));
    ctx.fillStyle = 'rgba(200,235,255,0.7)'; ctx.fill(ellP(ix, iy + 120, 110, 40));
    ctx.fillStyle = C.white; ctx.fill(ellP(ix - 70, iy - 80, 58, 46)); ctx.fill(ellP(ix + 80, iy + 60, 22, 18));
    // tear film shimmer
    if (film > 0) { ctx.save(); ctx.globalAlpha = 0.45 * film; ctx.fillStyle = TEAR.b; ctx.fill(almond); ctx.restore(); ctx.save(); ctx.globalAlpha = film; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy + 520, 760, -Math.PI * 0.68, -Math.PI * 0.6); ctx.stroke(); ctx.restore(); }
    // eyelid closing from the top
    if (blinkK > 0) { const ly = (cy - 280) + blinkK * 520; ctx.fillStyle = SK.b; ctx.fillRect(0, 0, W, ly); ctx.fillStyle = SK.s; ctx.fillRect(0, ly - 30, W, 30); ctx.strokeStyle = C.dark; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, ly); ctx.quadraticCurveTo(cx, ly + 40, W, ly); ctx.stroke(); }
    ctx.restore();
    // lid line + lashes
    ctx.save(); ctx.strokeStyle = C.dark; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const top = (u) => { const v = 1 - u; return [v * v * v * (cx - hw) + 3 * v * v * u * (cx - 240) + 3 * v * u * u * (cx + 240) + u * u * u * (cx + hw), v * v * v * cy + 3 * v * v * u * (cy - 330) + 3 * v * u * u * (cy - 330) + u * u * u * (cy - 10)]; };
    if (blinkK < 0.98) {
      ctx.lineWidth = 26; ctx.beginPath(); for (let i = 0; i <= 30; i++) { const [px, py] = top(i / 30); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
      ctx.lineWidth = 14; for (let i = 0; i < 6; i++) { const u = 0.55 + i * 0.08, [px, py] = top(u); ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + 30, py - 40, px + 60 + i * 6, py - 50 - i * 4); ctx.stroke(); }
      ctx.lineWidth = 7; ctx.strokeStyle = SK.d; ctx.beginPath(); ctx.moveTo(cx - hw + 20, cy + 10); ctx.bezierCurveTo(cx - 250, cy + 240, cx + 250, cy + 240, cx + hw - 20, cy); ctx.stroke();
    }
    ctx.restore();
  }
  function kitchenBg(ctx, t, seed) {
    ctx.fillStyle = '#fff3cf'; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.strokeStyle = '#f5e1a6'; ctx.lineWidth = 6; ctx.beginPath(); for (let x = 0; x <= W; x += 120) { ctx.moveTo(x, 900); ctx.lineTo(x, 1300); } for (let y = 900; y <= 1300; y += 100) { ctx.moveTo(0, y); ctx.lineTo(W, y); } ctx.stroke(); ctx.restore();
    // hanging pans + window with green leaves
    cel(ctx, rrP(80, 260, 260, 300, 30), '#d9f2e3', '#b5e0c7', -5, -5, 5);
    ctx.save(); ctx.clip(rrP(80, 260, 260, 300, 30)); [[140, 500, 60], [260, 470, 80], [200, 540, 50]].forEach(([lx, ly, r]) => cel(ctx, ellP(lx, ly, r, r * 0.8), '#9bd8a8', '#6fbf83', -4, -4, 4)); ctx.restore();
    [[905, 700, 68], [1012, 740, 54]].forEach(([px, py, r]) => { ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(px, 560); ctx.lineTo(px, py - r); ctx.stroke(); ctx.restore(); cel(ctx, ellP(px, py, r, r), '#ff9f8a', '#e57a63', -6, -6, 5); cel(ctx, ellP(px, py, r * 0.65, r * 0.65), '#5d6178', '#43465a', -3, -3, 4); });
    // counter
    cel(ctx, rrP(-40, 1300, W + 80, 700, 0), '#f3c99c', '#dba878', 0, -14, 6);
    cel(ctx, rrP(-40, 1280, W + 80, 50, 20), '#fff8ea', '#e8d9bd', -3, -3, 5);
  }
  function onion(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const body = new Path2D(); body.moveTo(0, -150); body.bezierCurveTo(60, -90, 150, -60, 150, 30); body.bezierCurveTo(150, 120, 80, 150, 0, 150); body.bezierCurveTo(-80, 150, -150, 120, -150, 30); body.bezierCurveTo(-150, -60, -60, -90, 0, -150); body.closePath();
    cel(ctx, body, '#e6b8ec', '#c58fd0', -10, -10, 5.5);
    ctx.save(); ctx.clip(body); ctx.strokeStyle = '#b77cc4'; ctx.lineWidth = 5; [-80, -30, 30, 80].forEach((dx) => { ctx.beginPath(); ctx.moveTo(dx * 0.2, -140); ctx.quadraticCurveTo(dx * 1.4, 0, dx * 0.6, 150); ctx.stroke(); }); ctx.restore();
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -150); ctx.quadraticCurveTo(-10, -200, 10, -230); ctx.moveTo(0, -150); ctx.quadraticCurveTo(20, -190, 50, -205); ctx.stroke(); ctx.strokeStyle = '#7fcf8e'; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
    eye(ctx, -46, 30, 18, 22, '#8a3fa0', o.eyes || 'happy', -1); eye(ctx, 46, 30, 18, 22, '#8a3fa0', o.eyes || 'happy', 1);
    blush(ctx, -78, 70, 16, 9); blush(ctx, 78, 70, 16, 9); mouth(ctx, 0, 80, 12, o.mouth || 'smile');
    ctx.restore();
  }
  function knife(ctx, x, y, s, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const blade = new Path2D(); blade.moveTo(-20, 0); blade.lineTo(260, 0); blade.quadraticCurveTo(250, 70, 180, 80); blade.lineTo(-20, 80); blade.closePath();
    cel(ctx, blade, '#e9eef6', '#c3ccdb', -5, -5, 5); shine(ctx, 80, 22, 60, 8, 0, 0.9);
    cel(ctx, rrP(-190, 18, 180, 50, 22), '#c98a5c', '#a46a43', -4, -4, 5);
    ctx.restore();
  }
  function fumes(ctx, x0, y0, x1, y1, t, k) {
    if (k <= 0) return;
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const p = new Path2D(), ox = (i - 1) * 70;
      for (let j = 0; j <= 20; j++) { const u = j / 20, x = H.lerp(x0 + ox, x1 + ox * 0.5, u) + Math.sin(u * 10 - t * 6 + i) * 26, y = H.lerp(y0, y1, u * k); j ? p.lineTo(x, y) : p.moveTo(x, y); }
      ctx.strokeStyle = C.plum; ctx.lineWidth = 24; ctx.globalAlpha = 0.9; ctx.stroke(p); ctx.strokeStyle = '#d9c2f5'; ctx.lineWidth = 15; ctx.stroke(p);
    }
    ctx.restore();
  }
  function labBg(ctx, t, seed) {
    ctx.fillStyle = '#ece6fb'; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.fillStyle = '#e0d8f6'; for (let y = 0; y < 1350; y += 120) ctx.fillRect(0, y, W, 56); ctx.restore();
    // shelf with flasks
    cel(ctx, rrP(600, 620, 420, 24, 10), '#d8cdf3', '#bdb0e6', -3, -3, 4.5);
    [[660, '#c9efd9'], [760, '#ffd1dc'], [880, '#fff1a8'], [970, '#cbe9fb']].forEach(([fx, c], i) => { const p = roundPoly([[fx - 14, 620 - 110], [fx + 14, 620 - 110], [fx + 14, 620 - 70], [fx + 42, 620], [fx - 42, 620], [fx - 14, 620 - 70]], 12); cel(ctx, p, c, H.rgba(H.mix(c, C.plum, 0.2)), -3, -3, 4.5); });
    cel(ctx, rrP(-40, 1340, W + 80, 700, 0), '#cfc3ea', '#b3a5db', 0, -14, 6);
    cel(ctx, rrP(-40, 1320, W + 80, 46, 20), '#f6f2ff', '#ddd3f3', -3, -3, 5);
  }
  function tube(ctx, x, y, s, fillCol, level, dots, seed, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const tp = rrP(-70, -380, 140, 460, 70);
    ctx.save(); ctx.clip(tp); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fill(tp);
    const ly = 80 - 400 * level; ctx.fillStyle = fillCol; ctx.fillRect(-80, ly, 160, 500);
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(-80, ly, 160, 10);
    const r = H.rng(seed);
    for (let i = 0; i < dots; i++) { const dx = r.range(-45, 45), dy = r.range(ly + 30, 60) + Math.sin(t * 3 + i) * 4; cel(ctx, ellP(dx, dy, 13, 11), '#ff9fb8', '#e9738f', -2, -2, 3); }
    ctx.restore();
    ol(ctx, tp, 5); shine(ctx, -38, -240, 9, 70, 0, 0.8);
    cel(ctx, rrP(-86, -404, 172, 40, 18), '#f6f2ff', '#ddd3f3', -2, -2, 4.5);
    ctx.restore();
  }
  function miniTV(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-110, -80, 220, 160, 30), '#ffb3c7', '#e98ca6', -5, -5, 5);
    cel(ctx, rrP(-86, -60, 172, 120, 18), '#8ca0d8', '#6f82bd', -3, -3, 4);
    ctx.save(); ctx.clip(rrP(-86, -60, 172, 120, 18)); union(ctx, [cloudP(0, -20, 0.55)], '#dfe6f7', 3);
    ctx.strokeStyle = '#cfe6ff'; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let i = 0; i < 5; i++) { const yy = ((t * 120 + i * 25) % 60); ctx.beginPath(); ctx.moveTo(-40 + i * 20, 5 + yy); ctx.lineTo(-46 + i * 20, 20 + yy); ctx.stroke(); } ctx.restore();
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-30, -80); ctx.lineTo(-60, -130); ctx.moveTo(30, -80); ctx.lineTo(60, -130); ctx.stroke(); ctx.restore();
    ctx.restore();
  }
  function parkBg(ctx, t, seed) {
    const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, '#bfe6fb'); g.addColorStop(1, '#e6f6ff'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.fillStyle = C.white; [[200, 420, 1.3], [820, 300, 1.0]].forEach(([cx, cy, s], i) => ctx.fill(cloudP(cx + Math.sin(t * 0.3 + i) * 20, cy, s))); ctx.restore();
    cel(ctx, ellP(250, 1240, 600, 220), '#a8e0a0', '#86c97f', -8, -8, 5);
    cel(ctx, ellP(900, 1260, 520, 200), '#b9e8ad', '#93d18a', -8, -8, 5);
    cel(ctx, rrP(-40, 1280, W + 80, 700, 0), '#9fd99a', '#7fc27a', 0, -14, 6);
    const r = H.rng(seed); for (let i = 0; i < 14; i++) { const fx = r.range(30, W - 30), fy = r.range(1700, 1880); ctx.fillStyle = r.pick([C.white, C.butter, C.pink]); ctx.fill(starP(fx, fy, 12, 0, 0.5, 5)); }
  }
  function cat(ctx, x, y, s, t, ph) {
    ctx.save(); ctx.translate(x, y + bob(t, ph, 5)); ctx.scale(s, s);
    cel(ctx, rrP(-80, 40, 160, 150, 70), '#f6c58f', '#e0a56b', -5, -5, 5);
    cel(ctx, roundPoly([[-100, -40], [-80, -140], [-20, -90]], 16), '#f6c58f', '#e0a56b', -3, -3, 5);
    cel(ctx, roundPoly([[100, -40], [80, -140], [20, -90]], 16), '#f6c58f', '#e0a56b', -3, -3, 5);
    cel(ctx, ellP(0, 0, 115, 100), '#f6c58f', '#e0a56b', -6, -6, 5);
    ctx.save(); ctx.clip(ellP(0, 0, 115, 100)); ctx.fillStyle = '#e0a56b'; [-30, 0, 30].forEach((dx) => ctx.fill(rrP(dx - 8, -100, 16, 40, 8))); ctx.restore();
    eye(ctx, -40, 4, 18, 24, '#6fbf83', 'normal', -1, [0.6, -0.2]); eye(ctx, 40, 4, 18, 24, '#6fbf83', 'normal', 1, [0.6, -0.2]);
    cel(ctx, roundPoly([[-10, 38], [10, 38], [0, 50]], 4), '#ff8fab', '#e9738f', 0, 0, 3); mouth(ctx, 0, 56, 9, 'w');
    ctx.restore();
  }
  function dog(ctx, x, y, s, t, ph) {
    ctx.save(); ctx.translate(x, y + bob(t, ph, 5)); ctx.scale(s, s);
    cel(ctx, rrP(-85, 40, 170, 150, 70), '#ffffff', '#e3dccf', -5, -5, 5);
    cel(ctx, ellP(0, 0, 120, 105), '#ffffff', '#e3dccf', -6, -6, 5);
    cel(ctx, ellP(-112, 10, 38, 80, 0.35), '#b98a66', '#9a6e4e', -3, -3, 5); cel(ctx, ellP(112, 10, 38, 80, -0.35), '#b98a66', '#9a6e4e', -3, -3, 5);
    cel(ctx, ellP(40, -20, 36, 32), '#e8c9a8', '#d2ad88', -2, -2, 0);
    eye(ctx, -40, 0, 18, 24, '#7d5d40', 'normal', -1, [-0.6, -0.2]); eye(ctx, 40, 0, 18, 24, '#7d5d40', 'normal', 1, [-0.6, -0.2]);
    cel(ctx, ellP(0, 40, 18, 13), C.dark, '#000000', -2, -2, 0); mouth(ctx, 0, 62, 10, 'w');
    ctx.restore();
  }
  function sunsetBg(ctx, t, seed) {
    const g = ctx.createLinearGradient(0, 0, 0, 1350); g.addColorStop(0, '#c9b8ef'); g.addColorStop(0.55, '#ffc9b8'); g.addColorStop(1, '#ffe2b0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    cel(ctx, ellP(540, 1180, 190, 190), '#fff1c4', '#ffd98f', -6, -6, 0);
    ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fill(cloudP(230 + Math.sin(t * 0.3) * 15, 520, 1.1)); ctx.fill(cloudP(860, 700, 0.9)); ctx.restore();
    cel(ctx, rrP(-40, 1250, W + 80, 800, 0), '#b9a3d9', '#9c86c4', 0, -14, 6);
    // lamp post
    cel(ctx, rrP(930, 560, 26, 700, 12), '#6f6a8f', '#58537a', -3, -3, 4.5); cel(ctx, ellP(943, 540, 46, 46), '#fff6d8', '#f3e2a8', -3, -3, 4.5);
  }
  function bench(ctx, y) {
    cel(ctx, rrP(110, y - 140, 860, 40, 18), '#d39a6a', '#b07a4f', -3, -3, 5);
    cel(ctx, rrP(110, y - 80, 860, 40, 18), '#d39a6a', '#b07a4f', -3, -3, 5);
    cel(ctx, rrP(90, y, 900, 50, 20), '#e3ab7a', '#c08a5c', -3, -3, 5);
    [180, 900].forEach((lx) => cel(ctx, rrP(lx - 16, y + 40, 32, 160, 10), '#6f6a8f', '#58537a', -2, -2, 4.5));
  }
  function rings(ctx, x, y, t, t0, col) {
    if (t < t0) return;
    for (let i = 0; i < 3; i++) { const u = ((t - t0) * 0.9 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - u; ctx.strokeStyle = C.plum; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(x, y, 60 + u * 260, -Math.PI * 0.85, -Math.PI * 0.15); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); }
  }
  function tearWipe(ctx, u, cx, cy, drawB) {
    const e = u * u * (3 - 2 * u), R = 2100 * e * e + 4, p = new Path2D();
    p.moveTo(cx, cy - R * 1.5); p.bezierCurveTo(cx + R * 0.45, cy - R * 0.7, cx + R, cy - R * 0.1, cx + R, cy + R * 0.45); p.arc(cx, cy + R * 0.45, R, 0, Math.PI); p.bezierCurveTo(cx - R, cy - R * 0.1, cx - R * 0.45, cy - R * 0.7, cx, cy - R * 1.5); p.closePath();
    ctx.save(); ctx.clip(p); drawB(); ctx.restore();
    ctx.save(); ctx.lineJoin = 'round'; ctx.strokeStyle = C.plum; ctx.lineWidth = 34; ctx.stroke(p); ctx.strokeStyle = TEAR.b; ctx.lineWidth = 24; ctx.stroke(p); ctx.strokeStyle = C.white; ctx.lineWidth = 6; ctx.stroke(p); ctx.restore();
  }

  const blinkAt = (t, tb, d = 0.32) => { const u = (t - tb) / d; return u <= 0 || u >= 1 ? 0 : Math.sin(u * Math.PI); };

  const sceneT = [0, 4.95, 12.6, 18.3, 20.08, 27.9, 31.66, 35.8];
  const scenes = [
    // 0: HOOK. Full frame at t=0: girl smiling while tears stream + "3 SECRET TEARS"
    { s: sceneT[0], draw(ctx, t) {
      bedroomBg(ctx, t, 3);
      const sd = w(0, 'sad') - 0.15, th = w(1, 'three') - 0.15;
      const shocked = t > sd && t < sd + 1.4;
      girl(ctx, 540, 1080 + bob(t, 0, 8), 1.55, { t, tears: 1, eyes: shocked ? 'shock' : 'normal', mouth: shocked ? 'o' : 'smile', look: [0, 0.2], sweat: shocked, rot: Math.sin(t * 1.6) * 0.02 });
      for (let i = 0; i < 4; i++) sparkle(ctx, [150, 930, 880, 200][i], [620, 900, 1250, 1180][i] + bob(t, i, 8), 24 + 6 * Math.sin(t * 4 + i), i % 2 ? C.butter : C.white, 0, 4);
      if (t > sd) { qmark(ctx, 200, 900, 130, t, sd, 0, '?'); qmark(ctx, 890, 860, 140, t, sd + 0.08, 1.5, '!?'); }
      // three numbered tear characters pop on "three"
      [[260, '1', [TEAR.b, TEAR.s]], [540, '2', ['#d6f2ff', '#9ad3f0']], [820, '3', ['#e3dcff', '#b9adf0']]].forEach(([x, n, col], i) => {
        const p = pop(t, th + i * 0.12, 1.2); if (p.s <= 0) return;
        tearChar(ctx, x, 1560 + bob(t, i, 6), 0.95 * p.s, { num: n, col, eyes: i === 2 ? 'normal' : 'happy', mouth: 'w', heart: i === 2 && t > th + 0.6 });
      });
      // hook words: full size + full opacity from frame 0
      ctx.save(); ctx.translate(540, 300); ctx.rotate(Math.sin(t * 3) * 0.015);
      kText(ctx, '3 SECRET', 0, 0, 128, { fill: C.white, line: C.skyD, outer: C.plum, ow: 0.1, lw: 0.17 });
      ctx.restore();
      ctx.save(); ctx.translate(540, 470); ctx.rotate(-0.04 + Math.sin(t * 4) * 0.02);
      fitText(ctx, 'TEARS?!', 0, 0, 170, 960, { fill: C.butter, line: C.pinkD, outer: C.plum, ow: 0.1, lw: 0.17 });
      ctx.restore();
    } },

    // 1: basal tears: giant eye, blink, three-layer film
    { s: sceneT[1], draw(ctx, t) {
      const bl = w(3, 'blink') - 0.12;
      const bk = Math.max(blinkAt(t, bl), blinkAt(t, w(5, 'dry') - 0.1), blinkAt(t, P_[2].s + 0.6));
      const film = H.clamp((t - bl - 0.15) / 0.4);
      const zoom = 1 + seg(t, sceneT[1], w(4, 'oil')) * 0.05;
      ctx.save(); ctx.translate(540, 820); ctx.scale(zoom, zoom); ctx.translate(-540, -820); eyeArea(ctx, t, bk, film); ctx.restore();
      if (film > 0.2) for (let i = 0; i < 4; i++) sparkle(ctx, 300 + i * 160, 640 + (i % 2) * 60, 22 * pop(t, bl + 0.2 + i * 0.06).s, C.white, 0, 4);
      big(ctx, t < w(3, 'basal') - 0.15 ? 'TEAR #1' : 'BASAL', 540, 300, 128, t, t < w(3, 'basal') - 0.15 ? P_[2].s - 0.1 : w(3, 'basal') - 0.15, { line: C.skyD });
      label(ctx, t < w(5, 'dry') - 0.15 ? 'NONSTOP' : 'NEVER DRY', 540, 470, 58, t, t < w(5, 'dry') - 0.15 ? w(2, 'never') - 0.15 : w(5, 'dry') - 0.15, C.mint);
      // cross-section panel builds layer by layer
      const pp = pop(t, w(4, 'oil') - 0.3, 0.8);
      if (pp.s > 0) {
        ctx.save(); ctx.translate(540, 1400); ctx.scale(pp.sx, pp.sy);
        cel(ctx, rrP(-430, -230, 860, 460, 50), C.white, C.creamS, -6, -6, 5.5);
        const layers = [['OIL', '#fff1a8', '#f3cf6b', w(4, 'oil')], ['WATER', TEAR.b, TEAR.s, w(4, 'water')], ['MUCUS', '#ffd1dc', '#f2a9bb', w(4, 'mucus')]];
        layers.forEach(([nm, c, cs, at], i) => {
          const q = pop(t, at - 0.15, 1.1); if (q.s <= 0) return;
          const yy = -190 + i * 110, hgt = i === 1 ? 100 : 90;
          ctx.save(); ctx.translate(0, yy + hgt / 2); ctx.scale(1, q.sy);
          const band = rrP(-390, -hgt / 2, 780, hgt, 24); cel(ctx, band, c, cs, -4, -4, 4.5);
          ctx.save(); ctx.clip(band); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 5; ctx.beginPath(); for (let x = -390; x < 390; x += 40) { ctx.moveTo(x, Math.sin(x * 0.05 + t * 3 + i) * 6); ctx.lineTo(x + 20, Math.sin((x + 20) * 0.05 + t * 3 + i) * 6); } ctx.stroke(); ctx.restore();
          ctx.fillStyle = C.plum; ctx.font = `700 56px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(nm, 0, 4);
          ctx.restore();
        });
        // eye surface under the layers
        cel(ctx, rrP(-390, 140, 780, 60, 24), '#e5edf7', '#c9d6e8', -3, -3, 4.5);
        ctx.fillStyle = C.plum; ctx.font = `600 40px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('your eye', 0, 172);
        ctx.restore();
      }
    } },

    // 2: reflex tears: onion in the kitchen
    { s: sceneT[2], draw(ctx, t) {
      kitchenBg(ctx, t, 21);
      const ch = w(7, 'chop') - 0.12, fl = w(7, 'flood') - 0.15, wa = w(7, 'wash') - 0.15;
      const chopU = t > ch ? (Math.sin((t - ch) * 14) * 0.5 + 0.5) : 0;
      const fumeK = H.clamp((t - w(7, 'onion')) / 0.8);
      const tears = seg(t, fl, fl + 0.6);
      girl(ctx, 540, 830 + bob(t, 0, 6), 1.05, { t, tears, hair: HAIR.navy, eyes: t > fl ? 'squeeze' : (fumeK > 0.3 ? 'blink' : 'normal'), mouth: t > fl ? 'wobble' : 'w', worry: fumeK > 0.3, shirt: ['#c9efd9', '#93d4b0'] });
      cel(ctx, rrP(180, 1330, 720, 120, 40), '#f6dcb8', '#dfbf95', -6, -6, 5); // board
      onion(ctx, 500, 1300 + bob(t, 1, 4), 0.95, t, { eyes: t > ch ? 'happy' : 'normal', mouth: 'smile' });
      knife(ctx, 760, 1170 - chopU * 60, 1.0, -0.25 + chopU * 0.2);
      if (t > ch && t < ch + 1.6) impactLines(ctx, 640, 1330, 30, t, ch + Math.floor((t - ch) * 14 / (2 * Math.PI)) * (2 * Math.PI / 14), 6, C.plum);
      fumes(ctx, 500, 1130, 540, 960, t, fumeK);
      if (tears > 0.6) for (let i = 0; i < 5; i++) { const u = ((t - fl) * 1.4 + i / 5) % 1; tearDrop(ctx, 420 + i * 60, 1060 + u * 220, 0.9); }
      big(ctx, t < w(6, 'reflex') - 0.15 ? 'TEAR #2' : 'REFLEX', 540, 300, 128, t, t < w(6, 'reflex') - 0.15 ? P_[6].s - 0.1 : w(6, 'reflex') - 0.15, { line: '#e2725b' });
      label(ctx, 'ONION ATTACK', 540, 1560, 56, t, w(7, 'onion') - 0.15, '#e6b8ec', wa - 0.1);
      label(ctx, 'WASH IT AWAY', 540, 1560, 60, t, wa, C.sky);
    } },

    // 3: tear #3 is the weird one
    { s: sceneT[3], draw(ctx, t) {
      bg(ctx, W, HH, t, { base: '#efe9ff', dot: '#ddd3fb', acc: '#cfc2f6', kind: 'hearts' }, 31);
      const wd = w(8, 'weird') - 0.15;
      const sq = squash(t, wd, 0.3);
      tearChar(ctx, 540, 1060 + bob(t, 0, 10), 2.6, { col: ['#e3dcff', '#b9adf0'], eyes: t > wd ? 'star' : 'normal', mouth: t > wd ? 'o' : 'w', heart: true, sx: sq[0], sy: sq[1], look: [0, -0.3] });
      for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + t * 0.8; sparkle(ctx, 540 + Math.cos(a) * 330, 1060 + Math.sin(a) * 330, 26, i % 2 ? C.butter : C.white, a, 4); }
      big(ctx, 'TEAR #3', 540, 300, 128, t, P_[8].s - 0.15, { line: C.lavD });
      label(ctx, 'THE WEIRD ONE', 540, 1560, 60, t, wd, C.lav);
      if (t > wd) { qmark(ctx, 200, 820, 120, t, wd, 0); qmark(ctx, 880, 780, 130, t, wd + 0.06, 1.3); }
    } },

    // 4: 1981 lab: onion tears vs sad-movie tears, more protein
    { s: sceneT[4], draw(ctx, t) {
      labBg(ctx, t, 41);
      const y81 = w(9, '1981') - 0.15, sc = w(9, 'scientists') - 0.15, on = w(9, 'onion') - 0.15, sm = w(10, 'sad') - 0.15, pr = w(11, 'protein') - 0.15, mo = w(11, 'more') - 0.15;
      const cp = pop(t, P_[9].s - 0.1);
      if (cp.s > 0) { ctx.save(); ctx.translate(240, 640); ctx.rotate(-0.06); ctx.scale(cp.sx, cp.sy); cel(ctx, rrP(-150, -140, 300, 270, 26), C.white, C.creamS, -6, -6, 5); cel(ctx, rrP(-150, -140, 300, 76, 26), C.lavD, '#6458b8', -4, -4, 5); ctx.restore(); }
      numPop(ctx, '1981', 240, 720, 112, t, y81, { line: C.lavD, rot: -0.06 });
      const fill = seg(t, pr, pr + 0.6);
      const t1 = pop(t, on, 1.0), t2 = pop(t, sm, 1.0);
      if (t1.s > 0) { ctx.save(); ctx.translate(320, 1330); ctx.scale(t1.sx, t1.sy); tube(ctx, 0, 0, 1, H.rgba(TEAR.b, 0.95), 0.55, 4, 5, t); ctx.restore(); onion(ctx, 320, 1480, 0.42, t, { eyes: 'happy' }); }
      if (t2.s > 0) { ctx.save(); ctx.translate(760, 1330); ctx.scale(t2.sx, t2.sy); tube(ctx, 0, 0, 1, H.rgba(TEAR.b, 0.95), 0.55, 4 + Math.round(fill * 12), 9, t); ctx.restore(); miniTV(ctx, 760, 1530, 0.62, t); }
      label(ctx, 'ONION', 320, 830, 54, t, on + 0.05, '#e6b8ec');
      label(ctx, 'SAD MOVIE', 760, 830, 54, t, sm + 0.05, C.sky);
      big(ctx, t < mo ? 'THE TEST' : 'MORE PROTEIN', 540, 300, t < mo ? 128 : 104, t, t < mo ? sc : mo, { line: C.lavD });
      const pp = pop(t, pr, 1.3);
      if (pp.s > 0) { confetti(ctx, t, pr, 760, 1100, 22, 47); }
      if (t > sm) for (let i = 0; i < 2; i++) tearDrop(ctx, 900 + i * 40, 1420 + ((t * 1.3 + i * 0.5) % 1) * 60, 0.7);
    } },

    // 5: only humans cry from feelings
    { s: sceneT[5], draw(ctx, t) {
      parkBg(ctx, t, 51);
      const on = w(12, 'only') - 0.15, an = w(12, 'animals') - 0.15, fe = w(12, 'feelings') - 0.15;
      girl(ctx, 540, 1060 + bob(t, 0, 6), 1.05, { t, drop: 1, eyes: 'normal', mouth: 'wobble', worry: true, hair: HAIR.navy, shirt: ['#fff1a8', '#f3cf6b'], look: [0, 0.3] });
      const cp = pop(t, an, 1.1), dp = pop(t, an + 0.12, 1.1);
      if (cp.s > 0) { ctx.save(); ctx.translate(190, 1520); ctx.scale(cp.sx, cp.sy); cat(ctx, 0, 0, 1.15, t, 0); ctx.restore(); qmark(ctx, 190, 1290, 100, t, an + 0.25, 0); }
      if (dp.s > 0) { ctx.save(); ctx.translate(890, 1520); ctx.scale(dp.sx, dp.sy); dog(ctx, 0, 0, 1.15, t, 1); ctx.restore(); qmark(ctx, 890, 1290, 100, t, an + 0.35, 1.2); }
      big(ctx, 'ONLY HUMANS?', 540, 300, 112, t, on, { line: C.mintD });
      const hp = pop(t, fe, 1.3);
      if (hp.s > 0) { ctx.save(); ctx.translate(540, 560); ctx.scale(hp.sx, hp.sy); heart(ctx, 0, 0, 70, C.pinkD, Math.sin(t * 4) * 0.1); ctx.restore(); label(ctx, 'FEELINGS', 540, 690, 56, t, fe + 0.05, C.pink); }
      if (t > an + 0.3) { label(ctx, 'NO TEARS', 190, 1760 - 120, 44, t, an + 0.4, C.white); label(ctx, 'NO TEARS', 890, 1760 - 120, 44, t, an + 0.5, C.white); }
    } },

    // 6: a signal: friend notices, rings from the tear, no words needed
    { s: sceneT[6], draw(ctx, t) {
      sunsetBg(ctx, t, 61);
      bench(ctx, 1500);
      const sg = w(13, 'signal') - 0.15, hl = w(14, 'help') - 0.15, wo = w(14, 'without') - 0.15;
      const lean = seg(t, hl, hl + 0.6);
      girl(ctx, 330, 1180, 0.95, { t, drop: 1, eyes: t > wo + 0.5 ? 'happy' : 'normal', mouth: t > wo + 0.5 ? 'smile' : 'wobble', worry: t < wo + 0.5, hair: HAIR.navy, shirt: ['#cbe9fb', '#93c9ee'], look: [0.4, 0.2] });
      girl(ctx, 760 - lean * 90, 1180, 0.95, { t: t + 1, short: true, hair: HAIR.pink, clip: false, iris: '#43b37c', eyes: t > sg ? (t > wo + 0.5 ? 'happy' : 'normal') : 'normal', mouth: t > wo + 0.5 ? 'smile' : (t > sg ? 'o' : 'w'), look: [-0.6, 0.1], shirt: ['#fff1a8', '#f3cf6b'], rot: -lean * 0.08 });
      rings(ctx, 255, 1120, t, sg, TEAR.b);
      big(ctx, 'A SIGNAL', 540, 300, 128, t, sg, { line: '#e2725b' });
      const bp = pop(t, wo, 1.1);
      if (bp.s > 0) { bubble(ctx, 720, 760, 260, 150, [700, 900], [bp.sx, bp.sy]); for (let i = 0; i < 3; i++) { ctx.fillStyle = C.plum; ctx.fill(ellP(650 + i * 70, 760 + Math.sin(t * 8 + i) * 4, 14, 14)); } }
      label(ctx, 'HELP?', 300, 820, 60, t, hl, C.sky);
      if (t > wo + 0.5) for (let i = 0; i < 3; i++) heart(ctx, 545 + (i - 1) * 70, 1000 - ((t - wo - 0.5) * 120 + i * 40) % 200, 22 * pop(t, wo + 0.5 + i * 0.1).s, C.pinkD, 0);
    } },

    // 7: loop back: which kind did you cry last?
    { s: sceneT[7], draw(ctx, t) {
      bedroomBg(ctx, t, 71);
      const wh = w(15, 'which') - 0.15, ls = w(15, 'last') - 0.15;
      [[220, '1', 'BASAL', [TEAR.b, TEAR.s]], [540, '2', 'REFLEX', ['#d6f2ff', '#9ad3f0']], [860, '3', 'FEELINGS', ['#e3dcff', '#b9adf0']]].forEach(([x, n, nm, col], i) => {
        const p = pop(t, P_[15].s - 0.15 + i * 0.1, 1.2); if (p.s <= 0) return;
        const hop = t > ls ? Math.abs(Math.sin((t - ls) * 6 + i)) * -30 : 0;
        tearChar(ctx, x, 1150 + hop + bob(t, i, 6), 1.35 * p.s, { num: n, col, eyes: t > ls ? 'happy' : 'normal', mouth: t > ls ? 'smile' : 'w', heart: i === 2, look: [0, -0.4] });
        label(ctx, nm, x, 1400, 46, t, P_[15].s + i * 0.1, i === 2 ? C.pink : C.sky);
      });
      big(ctx, 'WHICH ONE?', 540, 300, 124, t, wh, { line: C.lavD });
      label(ctx, 'COMMENT!', 540, 1580, 62, t, ls, C.mint);
      if (t > ls) confetti(ctx, t, ls, 540, 900, 30, 91);
    } },
  ];

  const CUTS = scenes.slice(1).map((sc, i) => ({ t: sc.s, shape: ['tear', 'star', 'heart', 'tear', 'star', 'heart', 'tear'][i] }));
  const CUTW = 0.4;

  function explainer(ctx, W_, H_, t0) {
    const t = q15(t0);
    let i = 0; for (let j = 0; j < CUTS.length; j++) if (t >= CUTS[j].t - CUTW / 2) i = j + 1;
    const c = CUTS[i - 1];
    if (c && t < c.t + CUTW / 2) {
      const u = (t - (c.t - CUTW / 2)) / CUTW;
      scenes[i - 1].draw(ctx, t);
      if (c.shape === 'tear') tearWipe(ctx, u, 540, 1000, () => scenes[i].draw(ctx, t));
      else wipe(ctx, W_, H_, u, c.shape, 540, 1050, () => scenes[i].draw(ctx, t));
    } else scenes[i].draw(ctx, t);
  }
  function thumbnail(ctx) { scenes[0].draw(ctx, 4.6); }

  function scoreSound(k) {
    const pop_ = (at, f = 700, g = 0.6, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const big_ = (at, f = 'E6') => { k.play('ding', at, { f, gain: 0.35 }); pop_(at, 900, 0.8, 0, false); };
    const drip = (at, f = 900, g = 0.16) => k.tone(at, { f: [[0, f], [0.1, f * 1.9]], type: 'sine', dur: 0.12, gain: g, a: 0.004, hold: 0.02, minor: true });
    CUTS.forEach((c) => { k.noise(c.t - 0.2, { dur: 0.38, color: 'pink', filter: 'bandpass', f: [[0, 700], [0.38, 3000]], q: 0.9, gain: 0.28, a: 0.07 }); if (c.shape === 'tear') { drip(c.t - 0.1, 700, 0.2); drip(c.t, 1100, 0.18); } else k.play('sparkle', c.t, { n: 4, gain: 0.35 }); });
    // hook
    k.play('whoosh', 0.02, { dur: 0.9, gain: 0.25 }); pop_(0.06, 650, 0.6, 0, false); k.play('sparkle', 0.1, { n: 5, gain: 0.35 });
    for (let i = 0; i < 6; i++) drip(0.3 + i * 0.6, 800 + (i * 137) % 500);
    k.play('error', w(0, 'sad') - 0.15, { f: 'C4', gain: 0.22 }); pop_(w(0, 'sad') - 0.1, 900, 0.5);
    [0, 0.12, 0.24].forEach((d, i) => pop_(w(1, 'three') - 0.15 + d, 600 + i * 150, 0.6, -0.4 + i * 0.4, false));
    k.play('sparkle', w(1, 'three') + 0.45, { n: 4, gain: 0.35 });
    // basal
    big_(P_[2].s - 0.1, 'G5'); pop_(w(2, 'never') - 0.15, 700, 0.5);
    k.play('swish', w(3, 'blink') - 0.12, { gain: 0.35 }); k.play('sparkle', w(3, 'blink') + 0.2, { n: 5, gain: 0.35 });
    big_(w(3, 'basal') - 0.15, 'C6'); k.play('whoosh', w(4, 'oil') - 0.3, { dur: 0.4, gain: 0.2 });
    pop_(w(4, 'oil') - 0.15, 600, 0.6); pop_(w(4, 'water') - 0.15, 750, 0.6); pop_(w(4, 'mucus') - 0.15, 900, 0.6);
    k.play('swish', w(5, 'dry') - 0.1, { gain: 0.3 }); k.play('ding', w(5, 'dry') - 0.15, { f: 'A5', gain: 0.25 });
    // reflex
    big_(P_[6].s - 0.1, 'G5'); big_(w(6, 'reflex') - 0.15, 'D6');
    for (let i = 0; i < 6; i++) k.play('tock', w(7, 'chop') - 0.12 + i * (2 * Math.PI / 14), { f: 700, gain: 0.35, minor: true });
    k.play('riser', w(7, 'onion'), { dur: 0.7, gain: 0.18 }); pop_(w(7, 'onion') - 0.15, 650, 0.5);
    for (let i = 0; i < 5; i++) drip(w(7, 'flood') - 0.1 + i * 0.12, 700 + i * 90, 0.2);
    k.play('whoosh', w(7, 'wash') - 0.15, { dur: 0.5, gain: 0.3 }); pop_(w(7, 'wash') - 0.15, 800, 0.5);
    // weird
    big_(P_[8].s - 0.15, 'E6'); k.play('jump', w(8, 'weird') - 0.15, { gain: 0.3 }); k.play('sparkle', w(8, 'weird'), { n: 6, gain: 0.4 });
    // lab
    k.play('paper', P_[9].s - 0.1, { gain: 0.35 }); k.play('stamp', w(9, '1981') - 0.15, { gain: 0.4 });
    pop_(w(9, 'scientists') - 0.15, 650, 0.5); k.play('click', w(9, 'onion') - 0.15, { gain: 0.4 }); k.play('click', w(10, 'sad') - 0.15, { gain: 0.4 });
    big_(w(11, 'more') - 0.15, 'G5');
    for (let i = 0; i < 8; i++) k.play('tick', w(11, 'protein') - 0.15 + i * 0.07, { f: 2600, gain: 0.2, minor: true });
    k.play('success', w(11, 'protein') - 0.15, { f: 'C6', gain: 0.45 });
    // humans
    big_(w(12, 'only') - 0.15, 'E6'); pop_(w(12, 'animals') - 0.15, 600, 0.6, -0.5); pop_(w(12, 'animals') - 0.03, 750, 0.6, 0.5);
    k.play('error', w(12, 'animals') + 0.25, { f: 'A3', gain: 0.18 });
    k.play('ding', w(12, 'feelings') - 0.15, { f: 'C6', gain: 0.35 }); k.play('sparkle', w(12, 'feelings'), { n: 5, gain: 0.4 });
    // signal
    big_(w(13, 'signal') - 0.15, 'G5'); for (let i = 0; i < 3; i++) k.play('blip', w(13, 'signal') + i * 0.35, { f: 'E6', type: 'sine', gain: 0.6, minor: true });
    pop_(w(14, 'help') - 0.15, 700, 0.5); k.play('whoosh', w(14, 'help'), { dur: 0.5, gain: 0.2 });
    pop_(w(14, 'without') - 0.15, 600, 0.6, 0, false); k.play('text', w(14, 'without'), { n: 3, rate: 0.12, gain: 0.5 });
    k.play('sparkle', w(14, 'without') + 0.5, { n: 6, gain: 0.4 });
    // end
    [0, 0.1, 0.2].forEach((d, i) => pop_(P_[15].s - 0.15 + d, 600 + i * 150, 0.6, -0.4 + i * 0.4));
    big_(w(15, 'which') - 0.15, 'E6');
    k.play('success', w(15, 'last') - 0.1, { f: 'C6', gain: 0.5 }); k.play('sparkle', w(15, 'last'), { n: 8, gain: 0.6 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
