(function () {
  // ---------- Kawaii anime night pond: clean plum outlines, one cel-shadow tone, glossy anime eyes; front-view chibi mallards, moonlit indigo / mint lab / teal night / dusk reeds / dawn palettes ----------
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

  const P_ = [{"s":0.25,"e":1.67,"text":"You'd never sneak up on this duck:","words":[["youd",0.25],["never",0.47],["sneak",0.74],["up",1.01],["on",1.12],["this",1.23],["duck",1.45]]},{"s":2.01,"e":3.48,"text":"half its brain never sleeps.","words":[["half",2.01],["its",2.27],["brain",2.46],["never",2.78],["sleeps",3.1]]},{"s":3.85,"e":5.5,"text":"One eye is shut, one is open.","words":[["one",3.85],["eye",4.08],["is",4.32],["shut",4.48],["one",4.79],["is",5.03],["open",5.18]]},{"s":5.92,"e":8.04,"text":"The half wired to the shut eye is asleep.","words":[["the",5.92],["half",6.12],["wired",6.38],["to",6.71],["the",6.85],["shut",7.05],["eye",7.31],["is",7.51],["asleep",7.65]]},{"s":8.4,"e":10.61,"text":"The other half keeps watch through the open eye.","words":[["the",8.4],["other",8.57],["half",8.86],["keeps",9.08],["watch",9.37],["through",9.65],["the",10.05],["open",10.22],["eye",10.44]]},{"s":10.99,"e":14.62,"text":"In 1999, scientists lined up four mallards in a row","words":[["in",10.99],["1999",11.16],["scientists",11.52],["lined",12.4],["up",12.85],["four",13.03],["mallards",13.38],["in",14.09],["a",14.27],["row",14.35]]},{"s":14.62,"e":16.48,"text":"to read their brain waves.","words":[["to",14.62],["read",14.8],["their",15.15],["brain",15.59],["waves",16.04]]},{"s":16.84,"e":18.22,"text":"The middle ducks felt safe.","words":[["the",16.84],["middle",17.03],["ducks",17.4],["felt",17.72],["safe",17.97]]},{"s":18.68,"e":20.0,"text":"But the ducks on the ends","words":[["but",18.68],["the",18.88],["ducks",19.08],["on",19.41],["the",19.54],["ends",19.74]]},{"s":20.3,"e":22.06,"text":"slept with one eye open","words":[["slept",20.3],["with",20.76],["one",21.13],["eye",21.41],["open",21.69]]},{"s":22.06,"e":23.27,"text":"150 percent more.","words":[["150",22.06],["percent",22.31],["more",22.92]]},{"s":23.62,"e":25.28,"text":"And 86 percent of the time,","words":[["and",23.62],["86",23.85],["percent",24.01],["of",24.57],["the",24.72],["time",24.96]]},{"s":25.62,"e":27.32,"text":"that open eye pointed outward,","words":[["that",25.62],["open",25.89],["eye",26.16],["pointed",26.36],["outward",26.84]]},{"s":27.65,"e":28.92,"text":"where a fox would come from.","words":[["where",27.65],["a",27.94],["fox",27.99],["would",28.17],["come",28.46],["from",28.69]]},{"s":29.28,"e":31.08,"text":"The end of the row is the night shift.","words":[["the",29.28],["end",29.46],["of",29.65],["the",29.77],["row",29.96],["is",30.15],["the",30.27],["night",30.46],["shift",30.77]]},{"s":31.5,"e":32.48,"text":"If you were on the end,","words":[["if",31.5],["you",31.62],["were",31.79],["on",32.02],["the",32.14],["end",32.31]]},{"s":32.76,"e":34.03,"text":"which eye would you keep open?","words":[["which",32.76],["eye",33.03],["would",33.19],["you",33.45],["keep",33.61],["open",33.82]]}];
  const BEATS = [
    { id: 'hook', s: 0, e: P_[1].e, on: 'FULL FRAME at 0 s: moonlit pond, big finished front-view anime mallard floating centered, left eye shut with Zzz, right eye wide open; "HALF AWAKE / ALL NIGHT" text; paw-print dotted sneak path on "sneak", eye glint + sparkle on "never sleeps"' },
    { id: 'eyes', s: P_[2].s, e: P_[4].e, on: 'close-up head under a split brain badge; SHUT tag on "shut", OPEN tag on "open"; crossed dotted wire to the lavender ASLEEP half on "wired"/"asleep"; wire from open eye to the butter AWAKE half on "watch"' },
    { id: 'lab', s: P_[5].s, e: P_[6].e, on: 'mint lab pen: 1999 stamp, four mallards pop into a row on "four"/"row" with electrode caps; brain-wave monitor traces draw on "brain waves"' },
    { id: 'ends', s: P_[7].s, e: P_[10].e, on: 'teal night pond row: middle ducks both eyes shut + hearts on "safe"; end ducks ringed on "ends", their outer eyes open on "open"; huge 150% on "150"' },
    { id: 'out', s: P_[11].s, e: P_[13].e, on: 'dusk reed bank: big end duck, 86% counter on "86", gaze cone sweeps outward on "outward", anime fox peeks from reeds on "fox", duck shock !' },
    { id: 'shift', s: P_[14].s, e: P_[14].e, on: 'deep night row: end duck gets a guard cap + ON DUTY tag on "night shift", middle ducks Zzz, moon' },
    { id: 'end', s: P_[15].s, e: P_[16].e, on: 'dawn pond: hook duck looking at viewer, LEFT? / RIGHT? tags, WHICH EYE? (loops to hook), COMMENT! on "open"' },
  ];
  const DURATION = P_[P_.length - 1].e + 1.0;

  // ---------- palette ----------
  const DK = { head: '#4fb07a', headS: '#2f8a5c', fhead: '#c89a6a', fheadS: '#a37548', bill: '#ffc94a', billS: '#e8a52a', fbill: '#f5a05a', fbillS: '#d77f3a',
    body: '#e6ddd0', bodyS: '#bfb3a2', chest: '#b9714f', chestS: '#94553a', wing: '#c9bcab', wingS: '#a3957f', fbody: '#d9b48c', fbodyS: '#b38c63' };
  const POND = {
    moon: { top: '#3d3f78', mid: '#6f6aa8', hor: '#b7a6d6', water: '#5a5e9c', waterB: '#2f3468', trees: '#2a2c5a', moon: true, stars: 1 },
    teal: { top: '#244a63', mid: '#3d7a8f', hor: '#8fc2c4', water: '#3f7d8c', waterB: '#1d4558', trees: '#1a3a4a', moon: false, stars: 0.8 },
    dusk: { top: '#5d6f99', mid: '#9c9ec0', hor: '#e6c9c4', water: '#7d8bb0', waterB: '#47557f', trees: '#3e4a6e', moon: false, stars: 0.3 },
    deep: { top: '#1f2450', mid: '#3e4483', hor: '#7d7bb8', water: '#3b4180', waterB: '#1b1f48', trees: '#161a3e', moon: true, stars: 1 },
    dawn: { top: '#9fb6e6', mid: '#f3c1cf', hor: '#ffe2b8', water: '#9fc4dd', waterB: '#5f8fb8', trees: '#7f86b0', moon: false, stars: 0, sun: true },
  };
  const HOR = 1080;

  function pondBg(ctx, t, pal, seed) {
    const g = ctx.createLinearGradient(0, 0, 0, HOR); g.addColorStop(0, pal.top); g.addColorStop(0.6, pal.mid); g.addColorStop(1, pal.hor);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, HOR);
    const r = H.rng(seed);
    // stars (solid little sparkles, no glow)
    for (let i = 0; i < 26 * pal.stars; i++) { const x = r.range(30, W - 30), y = r.range(170, 820), R = r.range(5, 12), k = 0.55 + 0.45 * Math.sin(t * r.range(2, 4) + i); sparkle(ctx, x, y, R * k, i % 4 ? '#fff6dc' : C.butter, 0, 0); }
    if (pal.moon) { const mx = 830, my = 620; cel(ctx, ellP(mx, my, 92, 92), '#fff3cf', '#efd99c', -10, -10, 5); [[-26, -18, 16], [24, 20, 12], [-8, 34, 9]].forEach(([dx, dy, rr]) => { ctx.fillStyle = 'rgba(214,190,130,0.6)'; ctx.fill(ellP(mx + dx, my + dy, rr, rr)); }); }
    if (pal.sun) { cel(ctx, ellP(300, 960, 120, 120), '#fff1b8', '#ffd27a', -10, -10, 5); }
    // soft clouds
    ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = C.white;
    for (let i = 0; i < 3; i++) { const x = ((r.range(0, W + 300) + t * 10) % (W + 300)) - 150; ctx.fill(cloudP(x, r.range(260, 760), r.range(0.9, 1.4))); }
    ctx.restore();
    // tree line (soft blobs)
    ctx.fillStyle = pal.trees; for (let i = 0; i < 12; i++) { const x = i * 100 - 20 + r.range(-20, 20); ctx.fill(cloudP(x, HOR - 40 + r.range(-20, 20), r.range(0.8, 1.2))); }
    ctx.fillRect(0, HOR - 40, W, 50);
    // water
    const wg = ctx.createLinearGradient(0, HOR, 0, HH); wg.addColorStop(0, pal.water); wg.addColorStop(1, pal.waterB);
    ctx.fillStyle = wg; ctx.fillRect(0, HOR, W, HH - HOR);
    ctx.strokeStyle = C.plum; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, HOR); ctx.lineTo(W, HOR); ctx.stroke();
    // shimmer lines
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.32)'; ctx.lineCap = 'round';
    for (let i = 0; i < 16; i++) { const y = HOR + 40 + i * 52, x = ((r.range(0, W) + t * 22 * (i % 2 ? 1 : -1)) % (W + 200)) - 100, l = r.range(60, 160); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + l, y); ctx.stroke(); }
    ctx.restore();
    if (pal.moon) { ctx.save(); ctx.fillStyle = 'rgba(255,243,207,0.35)'; for (let i = 0; i < 6; i++) ctx.fill(rrP(780 - i * 8 + Math.sin(t * 2 + i) * 10, HOR + 30 + i * 48, 100 + i * 16, 12, 6)); ctx.restore(); }
  }
  function reeds(ctx, t, side, y0 = 1700, n = 6, col = ['#7fb38a', '#5a8f68']) {
    for (let i = 0; i < n; i++) {
      const x = side < 0 ? 20 + i * 34 : W - 20 - i * 34, h = 420 + (i * 97) % 220, sw = Math.sin(t * 1.4 + i) * 16;
      ctx.lineCap = 'round'; ctx.strokeStyle = C.plum; ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(x, y0); ctx.quadraticCurveTo(x + sw * 0.4, y0 - h * 0.5, x + sw, y0 - h); ctx.stroke();
      ctx.strokeStyle = col[i % 2]; ctx.lineWidth = 14; ctx.stroke();
      if (i % 2 === 0) cel(ctx, rrP(x + sw - 16, y0 - h - 30, 32, 110, 16), '#a8734f', '#7f5235', -3, -3, 4);
    }
  }
  function lily(ctx, x, y, s, flower) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s * 0.45);
    const p = new Path2D(); p.moveTo(0, 0); p.arc(0, 0, 90, 0.25, TAU - 0.1); p.closePath(); cel(ctx, p, '#8fd19e', '#5fae76', -6, -6, 5); ctx.restore();
    if (flower) { [0, 1, 2, 3, 4].forEach((i) => cel(ctx, ellP(x + Math.cos(i * 1.25) * 18, y - 18 + Math.sin(i * 1.25) * 8, 20, 12, i * 1.25), '#ffd3e6', '#f5a3c4', -2, -2, 3.5)); cel(ctx, ellP(x, y - 20, 9, 7), C.butterD, '#e0a91f', -1, -1, 3); }
  }

  // ---------- front-view chibi mallard ----------
  // o: L / R = eye kind for the viewer-left / viewer-right eye; fem = brown hen; cap = electrode cap; guard = guard hat; zzz side
  function duck(ctx, x, y, s, o = {}) {
    const t = o.t || 0, ph = o.ph || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.sx || 1), s * (o.sy || 1)); ctx.rotate(o.rot || 0);
    const fem = !!o.fem;
    // clip below waterline
    if (o.water !== false) { ctx.save(); const cp = new Path2D(); cp.rect(-400, -500, 800, 700); ctx.clip(cp); }
    // tail tuft
    cel(ctx, roundPoly([[-40, 120], [0, 40], [40, 120]], 14), fem ? DK.fbody : '#2d2a3d', fem ? DK.fbodyS : '#1c1a28', -3, -3, 4.5);
    // body
    const body = ellP(0, 170, 215, 145);
    cel(ctx, body, fem ? DK.fbody : DK.body, fem ? DK.fbodyS : DK.bodyS, -14, -14, 0);
    ctx.save(); ctx.clip(body);
    if (!fem) { ctx.fillStyle = DK.chestS; ctx.fill(ellP(0, 112, 140, 92)); ctx.fillStyle = DK.chest; ctx.fill(ellP(-8, 104, 126, 82)); }
    else { ctx.strokeStyle = 'rgba(120,80,50,0.55)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 9; i++) { const a = -1.2 + i * 0.3; ctx.beginPath(); ctx.arc(Math.cos(a) * 120, 170 + Math.sin(a) * 80, 14, 0.2, 2.6); ctx.stroke(); } }
    ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fill(ellP(-60, 80, 80, 20, -0.3));
    ctx.restore(); ol(ctx, body, 5);
    // wings
    const fl = Math.sin(t * 3 + ph) * 0.05 + (o.flap || 0);
    [-1, 1].forEach((sd) => { ctx.save(); ctx.translate(sd * 170, 150); ctx.rotate(sd * (0.25 + fl)); const wp = ellP(0, 0, 70, 110); cel(ctx, wp, fem ? '#c99e72' : DK.wing, fem ? '#a37a50' : DK.wingS, -6, -6, 4.5);
      ctx.save(); ctx.clip(wp); ctx.fillStyle = '#5b6fd6'; ctx.fill(rrP(-70, 10, 140, 28, 6)); ctx.fillStyle = C.white; ctx.fill(rrP(-70, 4, 140, 6, 3)); ctx.fill(rrP(-70, 38, 140, 6, 3)); ctx.restore(); ol(ctx, wp, 4.5); ctx.restore(); });
    if (o.water !== false) ctx.restore();
    // neck ring + head
    if (!fem) { cel(ctx, ellP(0, 34, 96, 26), C.white, C.creamS, -3, -3, 4.5); }
    const head = ellP(0, -70, 128, 116);
    cel(ctx, head, fem ? DK.fhead : DK.head, fem ? DK.fheadS : DK.headS, -14, -14, 0);
    ctx.save(); ctx.clip(head); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fill(ellP(-50, -140, 56, 22, -0.4));
    if (fem) { ctx.fillStyle = 'rgba(80,50,30,0.55)'; ctx.fill(rrP(-130, -96, 260, 14, 7)); }
    ctx.restore(); ol(ctx, head, 5);
    // hair tuft
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-6, -184); ctx.quadraticCurveTo(10, -230, 34, -214); ctx.moveTo(6, -186); ctx.quadraticCurveTo(-14, -224, -32, -212); ctx.stroke(); ctx.restore();
    // eyes
    const look = o.look || [0, 0];
    const eyeL = o.L || 'normal', eyeR = o.R || 'normal';
    eye(ctx, -52, -86, 30, 36, fem ? '#7a4a2a' : '#3a3a8a', eyeL, -1, look);
    eye(ctx, 52, -86, 30, 36, fem ? '#7a4a2a' : '#3a3a8a', eyeR, 1, look);
    if (o.ringR) { const k = H.clamp(o.ringR); ctx.save(); ctx.globalAlpha = k; ctx.lineWidth = 9; ctx.strokeStyle = C.butterD; ctx.stroke(ellP(52, -86, 54 + 6 * Math.sin(t * 8), 60 + 6 * Math.sin(t * 8))); ctx.restore(); }
    if (o.ringL) { const k = H.clamp(o.ringL); ctx.save(); ctx.globalAlpha = k; ctx.lineWidth = 9; ctx.strokeStyle = C.butterD; ctx.stroke(ellP(-52, -86, 54 + 6 * Math.sin(t * 8), 60 + 6 * Math.sin(t * 8))); ctx.restore(); }
    blush(ctx, -88, -30, 18, 9); blush(ctx, 88, -30, 18, 9);
    // bill
    const bill = ellP(0, -20, 66, 30);
    cel(ctx, bill, fem ? DK.fbill : DK.bill, fem ? DK.fbillS : DK.billS, -5, -5, 4.5);
    ctx.save(); ctx.strokeStyle = H.rgba(fem ? DK.fbillS : DK.billS); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-44, -16); ctx.quadraticCurveTo(0, o.smile ? 6 : -6, 44, -16); ctx.stroke(); ctx.restore();
    ctx.fillStyle = C.plum; ctx.fill(ellP(-14, -34, 5, 3)); ctx.fill(ellP(14, -34, 5, 3));
    if (o.cap) { ctx.save(); [[-70, -160], [0, -186], [70, -160]].forEach(([cx, cy], i) => { ctx.strokeStyle = C.plum; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.quadraticCurveTo(cx + (i - 1) * 30, cy - 80, (i - 1) * 20, -300); ctx.stroke(); cel(ctx, ellP(cx, cy, 14, 14), C.skyD, '#2c6fa8', -2, -2, 4); }); ctx.restore(); }
    if (o.guard) { const k = H.clamp(o.guard); ctx.save(); ctx.translate(0, -176); ctx.scale(k, k); ctx.rotate(-0.1);
      cel(ctx, rrP(-80, -60, 160, 70, 26), '#4a5aa8', '#34407e', -4, -4, 4.5); cel(ctx, ellP(0, 12, 110, 20), '#34407e', '#262f60', -2, -2, 4.5); cel(ctx, starP(0, -26, 22), C.butterD, '#e0a91f', -2, -2, 3.5); ctx.restore(); }
    if (o.sweat) sweat(ctx, 150, -150, 0.9);
    ctx.restore();
    // ripple ring at the waterline (screen space)
    if (o.water !== false) { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 6; const rp = 1 + 0.04 * Math.sin(t * 2 + ph); ctx.stroke(ellP(x, y + 200 * s, 250 * s * rp, 34 * s * rp)); ctx.restore(); }
  }
  function zzz(ctx, x, y, t, s = 1, ph = 0) {
    for (let i = 0; i < 3; i++) { const u = ((t * 0.6 + i / 3 + ph) % 1), k = Math.sin(u * Math.PI);
      if (k <= 0.05) continue; ctx.save(); ctx.globalAlpha = k; kText(ctx, 'z', x - u * 60 * s, y - u * 160 * s, (34 + i * 10) * s, { fill: C.lav, line: C.lavD, outer: C.plum, lw: 0.2, shadow: false }); ctx.restore(); }
  }
  function brainSplit(ctx, x, y, s, kL, kR, t) {
    // kL / kR: 0 neutral, 1 lit (L = viewer-left half awake butter, R = viewer-right half asleep lavender)
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const half = (sd, col, sh) => { const p = new Path2D(); [[sd * 40, -40, 58], [sd * 88, -6, 54], [sd * 70, 46, 54], [sd * 26, 40, 50], [sd * 28, -2, 52]].forEach(([bx, by, br]) => { p.moveTo(bx + br, by); p.arc(bx, by, br, 0, TAU); });
      ctx.save(); const cl = new Path2D(); cl.rect(sd < 0 ? -200 : 6, -200, 194, 400); ctx.clip(cl); union(ctx, [p], col, 4.5);
      ctx.strokeStyle = sh; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sd * 30, -60); ctx.quadraticCurveTo(sd * 70, -30, sd * 50, 0); ctx.moveTo(sd * 90, 20); ctx.quadraticCurveTo(sd * 60, 40, sd * 70, 80); ctx.stroke(); ctx.restore(); };
    half(-1, H.rgba(H.mix('#f3d9e6', C.butter, kL)), H.rgba(H.mix('#d9b3c6', C.butterS, kL)));
    half(1, H.rgba(H.mix('#f3d9e6', C.lav, kR)), H.rgba(H.mix('#d9b3c6', C.lavS, kR)));
    ctx.restore();
  }
  function fox(ctx, x, y, s, t, shock) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    [-1, 1].forEach((sd) => { cel(ctx, roundPoly([[sd * 40, -60], [sd * 110, -190], [sd * 130, -40]], 18), '#ff9a4a', '#ec6a2c', -4, -4, 4.5); cel(ctx, roundPoly([[sd * 70, -70], [sd * 108, -150], [sd * 116, -60]], 10), '#5a3a2e', '#3d261d', -2, -2, 0); });
    const hp = roundPoly([[-150, -40], [150, -40], [40, 120], [0, 140], [-40, 120]], 60); cel(ctx, hp, '#ff9a4a', '#ec6a2c', -8, -8, 5);
    ctx.save(); ctx.clip(hp); ctx.fillStyle = C.white; ctx.fill(ellP(-70, 70, 80, 60, 0.4)); ctx.fill(ellP(70, 70, 80, 60, -0.4)); ctx.restore(); ol(ctx, hp, 5);
    eye(ctx, -50, 10, 22, 26, '#2f7a4a', 'normal', -1, [-0.6, 0]); eye(ctx, 50, 10, 22, 26, '#2f7a4a', 'normal', 1, [-0.6, 0]);
    ctx.fillStyle = C.plum; ctx.fill(ellP(0, 110, 16, 12));
    ctx.restore();
  }
  function monitor(ctx, x, y, t, prog) {
    ctx.save(); ctx.translate(x, y);
    cel(ctx, rrP(-400, -190, 800, 380, 40), '#f6f1ff', '#d8d0ee', -8, -8, 5.5);
    cel(ctx, rrP(-360, -160, 720, 300, 26), '#3a3f6e', '#2c3058', -4, -4, 4.5);
    const cols = [C.mint, C.butter, C.pink, C.sky];
    for (let i = 0; i < 4; i++) {
      const yy = -110 + i * 70, n = Math.floor(H.clamp(prog - i * 0.08) * 120);
      ctx.strokeStyle = cols[i]; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.beginPath();
      for (let j = 0; j <= n; j++) { const xx = -330 + j * 5.5, amp = (i === 0 || i === 3) ? 22 : 10, v = Math.sin(j * (i === 0 || i === 3 ? 0.55 : 0.25) + i) * amp + Math.sin(j * 1.3 + i * 2) * amp * 0.4; j ? ctx.lineTo(xx, yy + v) : ctx.moveTo(xx, yy + v); }
      ctx.stroke();
    }
    ctx.restore();
  }
  function stampTag(ctx, str, x, y, size, t, t0, fill, rot = -0.08) { const p = pop(t, t0, 1.3); if (p.s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(p.sx, p.sy); tag(ctx, 0, 0, str, fill, 1, size); ctx.restore(); }

  function burst(ctx, x, y, t, t0, R = 260) {
    const u = t - t0; if (u < 0 || u > 1.2) return;
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + 0.2, d = R * H.ease.out(H.clamp(u / 0.6)), k = 1 - H.clamp((u - 0.6) / 0.6);
      sparkle(ctx, x + Math.cos(a) * d, y + Math.sin(a) * d, 26 * k, i % 2 ? C.butter : C.white, a, 3.5); }
  }
  const ROW = [165, 415, 665, 915];
  const ROWY = 1250, ROWS = 0.56;
  const FEM = [false, true, false, true];

  const sceneT = [0, 3.7, 10.84, 16.7, 23.48, 29.14, 31.36];
  const scenes = [
    // 0: hook: finished duck + hook text from frame 0
    { s: sceneT[0], draw(ctx, t) {
      const push = 1 + t * 0.014;
      ctx.save(); ctx.translate(540, 1150); ctx.scale(push, push); ctx.translate(-540, -1150);
      pondBg(ctx, t, POND.moon, 11);
      lily(ctx, 170, 1600, 1.1, true); lily(ctx, 930, 1720, 0.9, false); lily(ctx, 880, 1380, 0.7, false);
      reeds(ctx, t, -1, 1520, 4); reeds(ctx, t, 1, 1500, 4);
      ctx.restore();
      const sn = w(0, 'sneak') - 0.15, nv = w(1, 'never') - 0.15;
      // sneaky paw prints across the bank
      const pp = H.clamp((t - sn) / 1.2);
      for (let i = 0; i < 6; i++) if (pp * 6 > i) { const px = 80 + i * 70, py = 1820 - (i % 2) * 34; ctx.fillStyle = 'rgba(74,51,40,0.7)'; ctx.fill(ellP(px, py, 18, 14)); [-14, 0, 14].forEach((dx) => ctx.fill(ellP(px + dx, py - 22, 6, 7))); }
      const sq = squash(t, nv, 0.12);
      duck(ctx, 540, 1180 + bob(t, 0, 10), 1.75, { t, L: 'blink', R: t > nv ? 'normal' : 'normal', look: [0.5 * Math.sin(t * 1.2), 0], sx: sq[0], sy: sq[1], ringR: t > nv ? 1 - H.clamp((t - nv - 1.2) / 0.4) : 0 });
      zzz(ctx, 360, 920, t, 1.4);
      if (t > nv) { burst(ctx, 631, 1030, t, nv, 220); sparkle(ctx, 660, 1000, 30 * (0.6 + 0.4 * Math.sin(t * 10)), C.white, t, 3.5); }
      // hook words: full size, full opacity at t = 0
      ctx.save(); ctx.translate(540, 300); ctx.rotate(Math.sin(t * 3) * 0.015);
      fitText(ctx, 'HALF AWAKE', 0, 0, 132, 960, { fill: C.white, line: C.lavD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
      ctx.save(); ctx.translate(540, 490); ctx.rotate(-0.04 + Math.sin(t * 4) * 0.02);
      fitText(ctx, 'ALL NIGHT', 0, 0, 160, 960, { fill: C.butter, line: C.pinkD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
    } },

    // 1: eye / brain wiring close-up
    { s: sceneT[1], draw(ctx, t) {
      ctx.fillStyle = '#e9e2ff'; ctx.fillRect(0, 0, W, HH);
      bg(ctx, W, HH, t, { base: '#e9e2ff', dot: '#d9cff7', acc: '#f7d3ea', kind: 'stars' }, 5);
      const sh = w(2, 'shut') - 0.15, op = w(2, 'open') - 0.15, wi = w(3, 'wired') - 0.15, as = w(3, 'asleep') - 0.15, wa = w(4, 'watch') - 0.15, oe = w(4, 'open') - 0.15;
      const zoom = 1 + seg(t, sceneT[1], sceneT[1] + 6) * 0.05;
      ctx.save(); ctx.translate(540, 1400); ctx.scale(zoom, zoom); ctx.translate(-540, -1400);
      duck(ctx, 540, 1480, 2.1, { t, water: false, L: t > sh ? 'blink' : 'normal', R: 'normal', ringR: t > op ? H.clamp((t - op) / 0.2) * (t < wi ? 1 : 0.0) : 0, ringL: t > sh && t < op ? 1 : 0, look: [0, -0.2] });
      if (t > sh) zzz(ctx, 300, 1180, t, 1.1);
      ctx.restore();
      // brain badge above
      const bp = pop(t, wi - 0.25, 1);
      const eL = [431, 1299], eR = [649, 1299];
      if (bp.s > 0) {
        ctx.save(); ctx.translate(540, 720); ctx.scale(bp.sx, bp.sy); ctx.translate(-540, -720);
        cel(ctx, ellP(540, 720, 250, 200), C.white, C.creamS, -8, -8, 5);
        brainSplit(ctx, 540, 730, 1.75, seg(t, wa, wa + 0.4), seg(t, as, as + 0.4), t);
        ctx.restore();
        // crossed wires: shut (viewer-left) eye -> viewer-right half (asleep); open eye -> viewer-left half (awake)
        dotted(ctx, bez(eL, [450, 1080], [640, 1000], [660, 870]), H.clamp((t - wi) / 0.5), C.lavD, 7, 22, 1);
        dotted(ctx, bez(eR, [630, 1080], [440, 1000], [420, 870]), H.clamp((t - wa) / 0.5), C.butterD, 7, 22, 1);
        if (t > as) { zzz(ctx, 830, 600, t, 1, 0.3); }
        if (t > wa) for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + t * 2; sparkle(ctx, 400 + Math.cos(a) * 80, 700 + Math.sin(a) * 80, 18, C.butter, a, 3); }
        stampTag(ctx, 'ASLEEP', 880, 980, 50, t, as, C.lav, 0.08);
        stampTag(ctx, 'AWAKE', 200, 980, 50, t, wa, C.butter, -0.08);
      }
      headline(ctx, t, [['ONE SHUT', P_[2].s - 0.12], ['ONE OPEN', op], ['CROSSED WIRES', wi - 0.05, 112], ['ON GUARD', w(4, 'keeps') - 0.15]], 300, 124, C.lavD);
      if (t < wi - 0.3) { stampTag(ctx, 'SHUT', 330, 1050, 56, t, sh, C.lav); stampTag(ctx, 'OPEN', 750, 1050, 56, t, op, C.butter); }
    } },

    // 2: 1999 lab row
    { s: sceneT[2], draw(ctx, t) {
      ctx.fillStyle = '#d9f2e4'; ctx.fillRect(0, 0, W, HH);
      // tiles
      ctx.strokeStyle = '#bfe3cf'; ctx.lineWidth = 5; for (let y = 0; y < 1180; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      for (let x = 0; x < W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1180); ctx.stroke(); }
      // shallow pen water
      cel(ctx, rrP(-20, 1180, W + 40, 800, 0), '#a7dbe8', '#7fc2d6', 0, -16, 5.5);
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { const yy = 1480 + i * 50, xx = ((i * 173 + t * 30) % 1200) - 100; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 120, yy); ctx.stroke(); } ctx.restore();
      const fo = w(5, 'four') - 0.15, ro = w(5, 'row') - 0.15, br = w(6, 'brain') - 0.15, wv = w(6, 'waves') - 0.15;
      monitor(ctx, 540, 760, t, H.clamp((t - br) / 1.4));
      for (let i = 0; i < 4; i++) {
        const p = pop(t, fo + i * 0.14, 1); if (p.s <= 0) continue;
        const slide = seg(t, ro - 0.2, ro + 0.4), x = H.lerp(540 + (i - 1.5) * 120, ROW[i], slide);
        duck(ctx, x, ROWY + bob(t, i, 6), ROWS * p.s, { t, ph: i, fem: FEM[i], cap: t > br - 0.3, L: 'normal', R: 'normal', look: [0, -0.5] });
      }
      if (t > ro) dotted(ctx, [[100, 1560], [980, 1560]], H.clamp((t - ro) / 0.5), C.white, 7, 24, 1);
      numPop(ctx, '1999', 540, 300, 150, t, P_[5].s - 0.12, { line: C.mintD });
      stampTag(ctx, 'FOUR MALLARDS', 540, 470, 56, t, fo, C.white, 0);
      stampTag(ctx, 'BRAIN WAVES', 540, 1040, 50, t, wv, C.butter, -0.04);
    } },

    // 3: middle ducks safe, end ducks one eye open, 150%
    { s: sceneT[3], draw(ctx, t) {
      pondBg(ctx, t, POND.teal, 31);
      lily(ctx, 540, 1700, 1.0, true);
      const sa = w(7, 'safe') - 0.15, en = w(8, 'ends') - 0.15, op = w(9, 'open') - 0.15, n150 = w(10, '150') - 0.15;
      for (let i = 0; i < 4; i++) {
        const end = i === 0 || i === 3, oo = end && t > op;
        duck(ctx, ROW[i], ROWY + bob(t, i, 6), ROWS, { t, ph: i, fem: FEM[i], L: (i === 0 && oo) ? 'normal' : 'blink', R: (i === 3 && oo) ? 'normal' : 'blink', look: [i === 0 ? -0.6 : 0.6, 0],
          ringL: i === 0 && oo ? 1 : 0, ringR: i === 3 && oo ? 1 : 0, smile: !end });
        if (!end) zzz(ctx, ROW[i] - 20, ROWY - 160, t, 0.7, i * 0.3);
        if (end && t > en) { const k = pop(t, en + i * 0.03).s; ctx.save(); ctx.globalAlpha = Math.min(1, k); ctx.setLineDash([16, 14]); ctx.lineWidth = 8; ctx.strokeStyle = C.butter; ctx.stroke(ellP(ROW[i], ROWY + 30, 150, 200)); ctx.restore(); }
      }
      if (t > sa && t < en + 0.6) for (let i = 0; i < 4; i++) { const u = ((t - sa) * 0.8 + i / 4) % 1; heart(ctx, 470 + (i % 2) * 140, 1040 - u * 220, 24 * (1 - u), C.pinkD, 0.2); }
      headline(ctx, t, [['MIDDLE = SAFE', P_[7].s - 0.12], ['THE ENDS?', en - 0.05], ['ONE EYE OPEN', op]], 300, 120, C.mintD);
      numPop(ctx, '+150%', 540, 680, 190, t, n150, { line: C.pinkD, rot: -0.04 });
      if (t > n150) burst(ctx, 540, 580, t, n150, 320);
    } },

    // 4: open eye points outward toward the fox
    { s: sceneT[4], draw(ctx, t) {
      pondBg(ctx, t, POND.dusk, 41);
      reeds(ctx, t, 1, 1450, 7, ['#8aa98a', '#6a8a70']);
      const n86 = w(11, '86') - 0.15, ou = w(12, 'outward') - 0.15, fx = w(13, 'fox') - 0.15;
      // neighbor duck (sleeping) at left edge
      duck(ctx, 90, 1300 + bob(t, 2, 6), 0.8, { t, ph: 2, fem: true, L: 'blink', R: 'blink', smile: true });
      // end duck: big, its right (outer) eye open
      const shock = t > fx + 0.1;
      duck(ctx, 470, 1260 + bob(t, 0, 8), 1.35, { t, L: 'blink', R: shock ? 'shock' : 'normal', look: [0.8, 0], ringR: t > ou && !shock ? 1 : 0, sweat: shock });
      // gaze cone from open eye to the right
      const g = H.clamp((t - ou) / 0.5);
      if (g > 0) { const ex = 470 + 52 * 1.35, ey = 1260 - 86 * 1.35, L = 520 * g; ctx.save(); ctx.fillStyle = 'rgba(255,241,168,0.35)'; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex + L, ey - 170 * g); ctx.lineTo(ex + L, ey + 170 * g); ctx.closePath(); ctx.fill();
        ctx.setLineDash([16, 14]); ctx.strokeStyle = C.butterD; ctx.lineWidth = 7; ctx.stroke(); ctx.restore(); }
      // fox peeks out of reeds
      const fp = seg(t, fx - 0.3, fx + 0.3);
      if (fp > 0) { ctx.save(); const cl = new Path2D(); cl.rect(0, 0, W, 1250); ctx.clip(cl); fox(ctx, H.lerp(1180, 930, fp), 1120, 0.95, t, false); ctx.restore(); reeds(ctx, t, 1, 1450, 3, ['#8aa98a', '#6a8a70']); }
      if (shock) { qmark(ctx, 600, 880, 130, t, fx + 0.1, 0, '!'); impactLines(ctx, 600, 960, 80, t, fx + 0.1); }
      // counter 0 -> 86%
      if (t > n86) { const v = Math.round(86 * H.ease.out(H.clamp((t - n86) / 0.6))); numPop(ctx, v + '%', 540, 640, 200, t, n86, { line: C.skyD }); }
      headline(ctx, t, [['OF THE TIME', P_[11].s - 0.12], ['EYE POINTS OUT', ou - 0.05, 112], ['FOX SIDE!', fx]], 300, 124, C.skyD);
    } },

    // 5: the end of the row is the night shift
    { s: sceneT[5], draw(ctx, t) {
      pondBg(ctx, t, POND.deep, 51);
      const ni = w(14, 'night') - 0.15, en = w(14, 'end') - 0.15;
      for (let i = 0; i < 4; i++) {
        const end = i === 0 || i === 3;
        duck(ctx, ROW[i], ROWY + bob(t, i, 6), ROWS, { t, ph: i, fem: FEM[i], L: i === 0 ? 'normal' : 'blink', R: i === 3 ? 'normal' : 'blink', look: [i === 0 ? -0.6 : 0.6, 0], guard: end ? pop(t, ni + i * 0.05).s : 0, smile: !end });
        if (!end) zzz(ctx, ROW[i] - 20, ROWY - 160, t, 0.7, i * 0.3);
        if (end) stampTag(ctx, 'ON DUTY', ROW[i], ROWY + 210, 40, t, ni + 0.15, C.butter, i ? 0.06 : -0.06);
      }
      if (t > en) { dotted(ctx, [[560, 1500], [190, 1500]], H.clamp((t - en) / 0.4), C.butter, 7, 24, 1); dotted(ctx, [[520, 1500], [890, 1500]], H.clamp((t - en) / 0.4), C.butter, 7, 24, 1); }
      headline(ctx, t, [['THE ENDS =', P_[14].s - 0.12], ['NIGHT SHIFT', ni]], 300, 128, C.lavD);
    } },

    // 6: loop back to the hook: which eye?
    { s: sceneT[6], draw(ctx, t) {
      pondBg(ctx, t, POND.dawn, 61);
      lily(ctx, 170, 1600, 1.1, true); lily(ctx, 920, 1700, 0.9, true);
      const wh = w(16, 'which') - 0.15, op = w(16, 'open') - 0.15;
      const pick = t > wh ? Math.floor(t * 2.5) % 2 : -1;
      duck(ctx, 540, 1180 + bob(t, 0, 10), 1.7, { t, L: pick === 0 ? 'normal' : 'blink', R: pick === 1 ? 'normal' : (pick === -1 ? 'normal' : 'blink'), look: [0, 0.2], smile: true });
      qmark(ctx, 200, 880, 130, t, P_[15].s, 0); qmark(ctx, 890, 840, 140, t, P_[15].s + 0.1, 1.4);
      headline(ctx, t, [['YOU\'RE ON THE END', P_[15].s - 0.12, 104], ['WHICH EYE?', wh, 150]], 320, 140, C.pinkD);
      stampTag(ctx, 'LEFT?', 330, 1560, 60, t, wh + 0.1, C.sky, -0.06); stampTag(ctx, 'RIGHT?', 760, 1560, 60, t, wh + 0.25, C.pink, 0.06);
      stampTag(ctx, 'COMMENT!', 540, 1740, 62, t, op, C.mint, 0);
      if (t > op) confetti(ctx, t, op, 540, 900, 30, 91);
    } },
  ];

  const CUTS = scenes.slice(1).map((sc, i) => ({ t: sc.s, shape: ['star', 'heart', 'star', 'star', 'heart', 'star'][i] }));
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
  function thumbnail(ctx) { scenes[0].draw(ctx, 3.0); }

  function scoreSound(k) {
    const pop_ = (at, f = 700, g = 0.6, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const big_ = (at, f = 'E6') => { k.play('ding', at, { f, gain: 0.35 }); pop_(at, 900, 0.8, 0, false); };
    const quack = (at, g = 0.18) => k.tone(at, { f: [[0, 520], [0.06, 380], [0.14, 300]], type: 'square', dur: 0.15, gain: g, a: 0.005, hold: 0.03, minor: true });
    CUTS.forEach((c) => { k.noise(c.t - 0.2, { dur: 0.38, color: 'pink', filter: 'bandpass', f: [[0, 500], [0.38, 2400]], q: 0.9, gain: 0.24, a: 0.07 }); k.play('sparkle', c.t, { n: 4, gain: 0.32 }); });
    // hook
    k.play('whoosh', 0.02, { dur: 0.9, gain: 0.22 }); pop_(0.06, 650, 0.6, 0, false);
    for (let i = 0; i < 6; i++) k.play('tock', w(0, 'sneak') - 0.1 + i * 0.2, { f: 300 + i * 30, gain: 0.18, minor: true });
    k.play('riser', w(1, 'never') - 0.5, { dur: 0.45, gain: 0.18 }); k.play('sparkle', w(1, 'never') - 0.1, { n: 7, gain: 0.45 }); big_(w(1, 'sleeps') - 0.1, 'E6');
    // eyes
    pop_(w(2, 'shut') - 0.15, 500, 0.6, -0.4, false); k.play('ding', w(2, 'open') - 0.15, { f: 'A6', gain: 0.3 });
    k.play('whoosh', w(3, 'wired') - 0.25, { dur: 0.5, gain: 0.2 }); pop_(w(3, 'wired') - 0.2, 650, 0.6, 0, false);
    k.tone(w(3, 'asleep') - 0.15, { f: [[0, 440], [0.5, 330]], type: 'sine', dur: 0.55, gain: 0.12, a: 0.05 });
    k.play('success', w(4, 'watch') - 0.15, { f: 'C6', gain: 0.35 }); k.play('sparkle', w(4, 'open') - 0.1, { n: 5, gain: 0.35 });
    // lab
    k.play('stamp', P_[5].s - 0.12, { gain: 0.45 });
    for (let i = 0; i < 4; i++) { pop_(w(5, 'four') - 0.15 + i * 0.14, 600 + i * 120, 0.5, -0.6 + i * 0.4); quack(w(5, 'four') + i * 0.14, 0.12); }
    k.play('swish', w(5, 'row') - 0.2, { gain: 0.25 });
    for (let i = 0; i < 8; i++) k.play('tock', w(6, 'brain') - 0.1 + i * 0.15, { f: 900 + (i % 3) * 200, gain: 0.15, minor: true });
    big_(w(6, 'waves') - 0.15, 'G5');
    // ends
    k.play('success', w(7, 'safe') - 0.15, { f: 'E6', gain: 0.3 });
    big_(w(8, 'ends') - 0.15, 'C6'); k.play('ding', w(9, 'open') - 0.15, { f: 'A6', gain: 0.3 });
    k.play('stamp', w(10, '150') - 0.15, { gain: 0.5 }); k.play('sparkle', w(10, '150') - 0.05, { n: 8, gain: 0.5 });
    // outward + fox
    for (let i = 0; i < 6; i++) k.play('tock', w(11, '86') - 0.15 + i * 0.1, { f: 700 + i * 90, gain: 0.25, minor: true });
    big_(w(11, '86') + 0.45, 'E6');
    k.play('whoosh', w(12, 'outward') - 0.2, { dur: 0.5, gain: 0.3 });
    k.play('swish', w(13, 'fox') - 0.3, { gain: 0.3 }); k.play('error', w(13, 'fox'), { f: 'C4', gain: 0.22 }); quack(w(13, 'fox') + 0.15, 0.22);
    // night shift
    big_(P_[14].s - 0.12, 'G5'); k.play('success', w(14, 'night') - 0.15, { f: 'C6', gain: 0.4 }); pop_(w(14, 'night'), 800, 0.5); pop_(w(14, 'night') + 0.05, 900, 0.5);
    // end
    [0, 0.1].forEach((d, i) => pop_(P_[15].s + d, 600 + i * 150, 0.5, -0.4 + i * 0.8));
    big_(w(16, 'which') - 0.15, 'G6');
    k.play('success', w(16, 'open') - 0.1, { f: 'C6', gain: 0.5 }); k.play('sparkle', w(16, 'open'), { n: 8, gain: 0.6 }); quack(w(16, 'open') + 0.3, 0.2);
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
