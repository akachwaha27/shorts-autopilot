(function () {
  // ---------- Kawaii anime mosquito magnets: clean plum outlines, one cel-shadow tone, glossy anime eyes; chibi Aedes mosquito with striped legs, two chibi kids, nylon stocking, two-choice lab tube, bar chart, carboxylic-acid molecule mascot, soap + food, smell-gene switch; dusk backyard / mint lab / butter / lavender skin / peach / sky palettes ----------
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

  const P_ = [{"s": 0.25, "e": 3.48, "text": "Why can mosquitoes love you a hundred times more than your friend?", "words": [["why", 0.25], ["can", 0.43], ["mosquitoes", 0.61], ["love", 1.21], ["you", 1.45], ["a", 1.63], ["hundred", 1.69], ["times", 2.11], ["more", 2.4], ["than", 2.64], ["your", 2.88], ["friend", 3.12]]}, {"s": 3.98, "e": 5.27, "text": "It's the smell of your skin.", "words": [["its", 3.98], ["the", 4.17], ["smell", 4.35], ["of", 4.66], ["your", 4.78], ["skin", 5.03]]}, {"s": 5.72, "e": 8.4, "text": "Scientists in New York had sixty-four people", "words": [["scientists", 5.72], ["in", 6.45], ["new", 6.59], ["york", 6.81], ["had", 7.1], ["sixtyfour", 7.32], ["people", 7.97]]}, {"s": 8.75, "e": 11.57, "text": "wear nylon stockings on their arms for six hours.", "words": [["wear", 8.75], ["nylon", 9.04], ["stockings", 9.39], ["on", 10.02], ["their", 10.16], ["arms", 10.51], ["for", 10.8], ["six", 11.01], ["hours", 11.22]]}, {"s": 11.97, "e": 13.88, "text": "Then they let hungry mosquitoes choose.", "words": [["then", 11.97], ["they", 12.2], ["let", 12.43], ["hungry", 12.61], ["mosquitoes", 12.95], ["choose", 13.53]]}, {"s": 14.32, "e": 15.88, "text": "One volunteer, Subject 33,", "words": [["one", 14.32], ["volunteer", 14.54], ["subject", 15.21], ["33", 15.73]]}, {"s": 15.94, "e": 19.61, "text": "beat the least popular one by over a hundred times.", "words": [["beat", 15.94], ["the", 16.3], ["least", 16.56], ["popular", 17.01], ["one", 17.64], ["by", 17.91], ["over", 18.09], ["a", 18.44], ["hundred", 18.53], ["times", 19.16]]}, {"s": 20.04, "e": 22.06, "text": "The secret? Carboxylic acids,", "words": [["the", 20.04], ["secret", 20.29], ["carboxylic", 20.79], ["acids", 21.64]]}, {"s": 22.3, "e": 23.91, "text": "in the oily sebum on your skin.", "words": [["in", 22.3], ["the", 22.43], ["oily", 22.63], ["sebum", 22.9], ["on", 23.24], ["your", 23.37], ["skin", 23.64]]}, {"s": 24.39, "e": 25.67, "text": "Magnets make way more.", "words": [["magnets", 24.39], ["make", 24.89], ["way", 25.17], ["more", 25.39]]}, {"s": 25.97, "e": 27.03, "text": "And here's the catch.", "words": [["and", 25.97], ["heres", 26.17], ["the", 26.5], ["catch", 26.7]]}, {"s": 27.41, "e": 29.67, "text": "Changing soap or food didn't seem to help,", "words": [["changing", 27.41], ["soap", 27.96], ["or", 28.23], ["food", 28.37], ["didnt", 28.64], ["seem", 28.99], ["to", 29.26], ["help", 29.4]]}, {"s": 29.75, "e": 32.23, "text": "and the magnets stayed magnets for years.", "words": [["and", 29.75], ["the", 29.97], ["magnets", 30.19], ["stayed", 30.7], ["magnets", 31.14], ["for", 31.65], ["years", 31.86]]}, {"s": 32.7, "e": 34.77, "text": "Even mosquitoes with a key smell gene switched off", "words": [["even", 32.7], ["mosquitoes", 32.9], ["with", 33.39], ["a", 33.59], ["key", 33.64], ["smell", 33.78], ["gene", 34.03], ["switched", 34.23], ["off", 34.62]]}, {"s": 35.02, "e": 36.65, "text": "still picked them out.", "words": [["still", 35.02], ["picked", 35.47], ["them", 36.01], ["out", 36.38]]}, {"s": 37.04, "e": 38.98, "text": "So, are you the one they always bite?", "words": [["so", 37.04], ["are", 37.17], ["you", 37.38], ["the", 37.59], ["one", 37.8], ["they", 38.01], ["always", 38.29], ["bite", 38.7]]}];
  const BEATS = [
    { id: 'hook', s: 0, e: P_[1].e, on: 'FULL FRAME at 0 s: dusk backyard (peach-to-lavender sky, fence, paper lanterns, grass), a finished chibi Aedes mosquito (slate body, white-striped legs, big glossy heart-sparkle eyes, wings fluttering) large and centred, chibi YOU (sweating) bottom-left and FRIEND (relaxed) bottom-right; "BITE MAGNET?!" at full size; push-in + bob from frame 0; 100x pops on "hundred"; FRIEND shrugs on "friend"; scent ribbons rise from YOU on "smell" with SKIN SMELL tag' },
    { id: 'lab', s: P_[2].s, e: P_[4].e, on: 'mint lab tiles: 64 counter + 8x8 grid of tiny chibi heads on "sixty-four"; an arm with a nylon stocking sliding on on "stockings" (NYLON STOCKING); a clock spins to 6 HOURS on "six"; a two-choice tube with stocking boxes A and B, mosquitoes fly into A on "choose"' },
    { id: 'subject33', s: P_[5].s, e: P_[6].e, on: 'butter stars: SUBJECT 33 headline; two bars rise, #33 towering, LEAST tiny; swarm circles #33; 100x numeral pops on "hundred"' },
    { id: 'secret', s: P_[7].s, e: P_[9].e, on: 'lavender: THE SECRET? headline; carboxylic-acid molecule mascot (zigzag carbon chain + COOH head with face) pops on "carboxylic" (CARBOXYLIC ACIDS); skin strip with glossy sebum droplets on "sebum" (SEBUM = SKIN OIL); on "magnets" many small molecules float up from the skin (WAY MORE!)' },
    { id: 'catch', s: P_[10].s, e: P_[12].e, on: 'peach: THE CATCH headline; soap bar on "soap", rice bowl on "food", red X on "didn\'t"; then YOU with mosquitoes still circling and a flipping calendar, YEARS on "years"' },
    { id: 'gene', s: P_[13].s, e: P_[14].e, on: 'sky clouds: mosquito with a SMELL GENE switch that flips OFF on "switched"; swirl eyes, then on "picked" heart eyes and it zooms to the magnet kid; STILL FOUND THEM!' },
    { id: 'end', s: P_[15].s, e: P_[15].e, on: 'dusk backyard again: YOU centred, mosquitoes circling with hearts; ARE YOU / THE ONE? headline; COMMENT! tag + confetti on "bite" (loops to the hook)' },
  ];
  const DURATION = P_[P_.length - 1].e + 1.0;

  // ---------- palette ----------
  const MQ = { body: '#6c7a99', bodyS: '#4d5a78', stripe: '#ffffff', wing: 'rgba(214,236,255,0.55)', iris: '#ff6f9a' };
  const SKIN = '#ffd9c0', SKINS = '#f2b897', NYL = 'rgba(232,196,160,0.78)', NYLS = 'rgba(200,158,120,0.85)';
  const hexOf = (arr) => '#' + arr.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const mixHex = (a, b, u) => hexOf(H.mix(a, b, H.clamp(u)));

  // ---------- characters ----------
  // chibi Aedes mosquito; origin = thorax centre; faces left (flip = -1 faces right)
  function mosquito(ctx, x, y, s, o = {}) {
    const t = o.t || 0, fl = o.flip || 1;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * fl, s); ctx.rotate(o.rot || 0);
    if (o.sx) ctx.scale(o.sx, o.sy);
    // legs (behind): dark with white bands
    const legs = [[-30, 40, -90, 120, -120, 190], [0, 48, -20, 140, -40, 215], [30, 42, 80, 130, 110, 205], [-20, 40, -130, 80, -175, 120], [10, 45, 40, 150, 50, 230], [40, 38, 140, 90, 190, 140]];
    legs.forEach(([x0, y0, x1, y1, x2, y2], i) => {
      const k = Math.sin(t * 5 + i) * 6;
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x1, y1 + k, x2, y2 + k);
      ctx.strokeStyle = C.plum; ctx.lineWidth = 15; ctx.stroke(); ctx.strokeStyle = MQ.bodyS; ctx.lineWidth = 8; ctx.stroke();
      ctx.setLineDash([10, 18]); ctx.lineDashOffset = 4; ctx.strokeStyle = MQ.stripe; ctx.stroke(); ctx.restore();
    });
    // abdomen with white Aedes bands
    const ab = ellP(118, 34, 122, 46, 0.32);
    cel(ctx, ab, MQ.body, MQ.bodyS, -6, -6, 5);
    ctx.save(); ctx.clip(ab); ctx.fillStyle = 'rgba(255,255,255,0.92)';
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(72 + i * 46, 18 + i * 15); ctx.rotate(0.32); ctx.fillRect(-7, -60, 14, 120); ctx.restore(); }
    ctx.restore(); ol(ctx, ab, 5);
    // wings (flutter on twos)
    const fla = Math.abs(Math.sin(t * 22));
    [[-0.9, 1], [-0.55, 0.9]].forEach(([a, k], i) => {
      ctx.save(); ctx.translate(20, -40); ctx.rotate(a - fla * 0.35 * (i ? 0.8 : 1)); ctx.scale(1, 0.55 + fla * 0.45);
      const p = ellP(110 * k, 0, 120 * k, 40);
      ctx.fillStyle = MQ.wing; ctx.fill(p); ol(ctx, p, 3.5, 'rgba(74,51,40,0.75)');
      ctx.strokeStyle = 'rgba(74,51,40,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(200 * k, -4); ctx.moveTo(40, 6); ctx.lineTo(190 * k, 22); ctx.stroke();
      shine(ctx, 80 * k, -14, 26, 7, 0.1, 0.8); ctx.restore();
    });
    // thorax
    const th = ellP(0, 0, 70, 60);
    cel(ctx, th, MQ.body, MQ.bodyS, -8, -8, 5);
    ctx.save(); ctx.clip(th); ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.moveTo(-6, -58); ctx.quadraticCurveTo(14, -20, -4, 30); ctx.lineTo(8, 30); ctx.quadraticCurveTo(26, -20, 6, -58); ctx.fill(); ctx.restore();
    // proboscis
    ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-140, -6); ctx.quadraticCurveTo(-200, 10, -262, 34);
    ctx.strokeStyle = C.plum; ctx.lineWidth = 13; ctx.stroke(); ctx.strokeStyle = MQ.bodyS; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
    // antennae (feathery)
    const ant = o.antOff ? 0 : 1;
    [[-100, -80, -150, -170], [-80, -84, -86, -185]].forEach(([x0, y0, x1, y1], i) => {
      ctx.save(); ctx.lineCap = 'round'; const wv = Math.sin(t * 4 + i) * 8;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + wv, (y0 + y1) / 2, x1 + wv, y1);
      ctx.strokeStyle = C.plum; ctx.lineWidth = 8; ctx.stroke();
      ctx.lineWidth = 4; for (let j = 1; j < 6; j++) { const u = j / 6, px = H.lerp(x0, x1 + wv, u), py = H.lerp(y0, y1, u); ctx.beginPath(); ctx.moveTo(px - 12, py + 4); ctx.lineTo(px + 12, py - 4); ctx.stroke(); }
      if (ant) { ctx.fillStyle = C.butter; const p = ellP(x1 + wv, y1, 9, 9); ctx.fill(p); ol(ctx, p, 3); }
      ctx.restore();
    });
    // head
    const hd = ellP(-92, -18, 66, 62);
    cel(ctx, hd, MQ.body, MQ.bodyS, -6, -6, 5);
    const ek = o.eye || 'normal';
    if (ek === 'heart') { heart(ctx, -118, -26, 26, C.pinkD, -0.1); heart(ctx, -64, -26, 24, C.pinkD, 0.1); }
    else { eye(ctx, -118, -24, 22, 28, MQ.iris, ek, -1, o.look || [-0.5, 0]); eye(ctx, -66, -24, 20, 26, MQ.iris, ek, 1, o.look || [-0.5, 0]); }
    blush(ctx, -128, 14, 16, 9); blush(ctx, -54, 14, 14, 8);
    mouth(ctx, -92, 18, 9, o.mouth || 'w');
    ctx.restore();
  }
  // chibi kid; origin = feet centre
  function kid(ctx, x, y, s, o = {}) {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip || 1), s);
    if (o.sx) ctx.scale(o.sx, o.sy);
    const shirt = o.shirt || C.pink, shirtS = H.rgba(H.mix(shirt, C.plum, 0.22)), hair = o.hair || C.brown, hairS = H.rgba(H.mix(hair, C.plum, 0.3));
    // legs + shoes
    cel(ctx, rrP(-48, -80, 36, 70, 14), C.skyD, H.rgba(H.mix(C.skyD, C.plum, 0.3)), -3, -3, 4);
    cel(ctx, rrP(12, -80, 36, 70, 14), C.skyD, H.rgba(H.mix(C.skyD, C.plum, 0.3)), -3, -3, 4);
    cel(ctx, rrP(-58, -20, 52, 24, 12), C.white, C.creamS, -2, -2, 4); cel(ctx, rrP(6, -20, 52, 24, 12), C.white, C.creamS, -2, -2, 4);
    // arms (wave via o.arm)
    const aw = o.arm || 0;
    [[-1, aw], [1, o.arm2 || 0]].forEach(([sd, a]) => {
      ctx.save(); ctx.translate(sd * 78, -205); ctx.rotate(sd * (0.55 + a));
      cel(ctx, rrP(-18, 0, 36, 110, 18), SKIN, SKINS, -3, -3, 4); ctx.restore();
    });
    // body
    cel(ctx, rrP(-78, -230, 156, 160, 50), shirt, shirtS, -6, -6, 4.5);
    // head
    const hy = -340 + bob(t, o.ph || 0, 3);
    cel(ctx, ellP(0, hy, 118, 108), SKIN, SKINS, -6, -6, 4.5);
    // hair cap
    const hp = new Path2D(); hp.moveTo(-122, hy + 10); hp.bezierCurveTo(-130, hy - 120, 130, hy - 130, 122, hy + 10);
    hp.quadraticCurveTo(90, hy - 40, 40, hy - 46); hp.quadraticCurveTo(0, hy - 10, -30, hy - 52); hp.quadraticCurveTo(-80, hy - 40, -122, hy + 10); hp.closePath();
    cel(ctx, hp, hair, hairS, -4, -4, 4.5);
    shine(ctx, -40, hy - 80, 30, 9, -0.2, 0.7);
    const ek = o.eye || 'normal';
    eye(ctx, -42, hy + 18, 22, 28, o.iris || C.brown, ek, -1, o.look || [0, 0]); eye(ctx, 42, hy + 18, 22, 28, o.iris || C.brown, ek, 1, o.look || [0, 0]);
    blush(ctx, -70, hy + 52, 18, 10); blush(ctx, 70, hy + 52, 18, 10);
    mouth(ctx, 0, hy + 62, 12, o.mouth || 'smile');
    if (o.sweat) sweat(ctx, 108, hy - 30, 1.1);
    ctx.restore();
  }
  function stocking(ctx, x, y, s, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const p = new Path2D(); p.moveTo(-40, -120); p.lineTo(40, -120); p.lineTo(46, 70); p.quadraticCurveTo(50, 120, 100, 124); p.quadraticCurveTo(130, 130, 128, 156); p.quadraticCurveTo(124, 178, 70, 176); p.lineTo(10, 176); p.quadraticCurveTo(-40, 176, -42, 120); p.closePath();
    cel(ctx, p, NYL, NYLS, -4, -4, 4.5);
    ctx.save(); ctx.clip(p); ctx.strokeStyle = 'rgba(74,51,40,0.18)'; ctx.lineWidth = 2;
    for (let i = -10; i < 20; i++) { ctx.beginPath(); ctx.moveTo(-60, -130 + i * 16); ctx.lineTo(150, -60 + i * 16); ctx.stroke(); }
    ctx.restore();
    cel(ctx, rrP(-46, -132, 92, 26, 10), '#e9b98d', '#cf9a6c', -2, -2, 4);
    ctx.restore();
  }
  // carboxylic acid molecule mascot: zigzag carbon tail + COOH head with a face
  function molecule(ctx, x, y, s, o = {}) {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    const pts = [[-260, 30], [-200, -20], [-140, 30], [-80, -20], [-20, 30]].map(([px, py], i) => [px, py + Math.sin(t * 4 + i) * 6]);
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.lineTo(40, 0);
    ctx.strokeStyle = C.plum; ctx.lineWidth = 22; ctx.stroke(); ctx.strokeStyle = C.white; ctx.lineWidth = 11; ctx.stroke(); ctx.restore();
    pts.forEach((p) => { cel(ctx, ellP(p[0], p[1], 24, 24), '#8d8fa8', '#6c6d86', -3, -3, 4); shine(ctx, p[0] - 7, p[1] - 8, 7, 4, -0.6); });
    // COOH head
    const hd = ellP(100, -6, 92, 84);
    cel(ctx, hd, o.col || C.butterD, H.rgba(H.mix(o.col || C.butterD, C.plum, 0.25)), -7, -7, 5);
    // two oxygen buns
    cel(ctx, ellP(150, -96, 34, 34), C.pinkD, H.rgba(H.mix(C.pinkD, C.plum, 0.25)), -3, -3, 4);
    cel(ctx, ellP(190, 30, 30, 30), C.pinkD, H.rgba(H.mix(C.pinkD, C.plum, 0.25)), -3, -3, 4);
    ctx.save(); ctx.font = `700 26px ${FONT}`; ctx.fillStyle = C.white; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('O', 150, -94); ctx.fillText('OH', 190, 32); ctx.restore();
    eye(ctx, 70, -14, 18, 23, C.brown, o.eye || 'normal', -1); eye(ctx, 124, -14, 17, 22, C.brown, o.eye || 'normal', 1);
    blush(ctx, 52, 22, 13, 8); blush(ctx, 142, 22, 13, 8);
    mouth(ctx, 97, 30, 9, o.mouth || 'smile');
    ctx.restore();
  }
  function stampOut(ctx, str, x, y, size, t, t0, t1, fill, rot = -0.06) {
    let p = pop(t, t0, 1.3); if (p.s <= 0) return; if (t1 != null) { const k = popOut(t, t1); if (k <= 0) return; p = { sx: p.sx * k, sy: p.sy * k }; }
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(p.sx, p.sy); tag(ctx, 0, 0, str, fill, 1, size); ctx.restore();
  }
  function redX(ctx, x, y, R, k) {
    if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-R, -R); ctx.lineTo(R, R); ctx.moveTo(R, -R); ctx.lineTo(-R, R);
    ctx.strokeStyle = C.plum; ctx.lineWidth = 36; ctx.stroke(); ctx.strokeStyle = C.red; ctx.lineWidth = 22; ctx.stroke(); ctx.restore();
  }
  // tiny mosquito swarm circling a point
  function swarm(ctx, cx, cy, t, n, R, seed, s = 0.22, k = 1) {
    if (k <= 0) return; const r = H.rng(seed);
    for (let i = 0; i < n; i++) {
      const a = t * r.range(1.2, 2.2) * (i % 2 ? 1 : -1) + r() * TAU, rr = R * r.range(0.6, 1.1);
      const px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr * 0.55;
      mosquito(ctx, px, py, s * k, { t: t + i, flip: Math.sin(a) * (i % 2 ? 1 : -1) > 0 ? 1 : -1, eye: i % 3 ? 'normal' : 'heart', look: [-0.3, 0] });
    }
  }
  function scent(ctx, x, y, t, t0, n = 3, col = 'rgba(255,255,255,0.85)') {
    const u = t - t0; if (u <= 0) return;
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const ph = i * 0.9, L = Math.min(1, u / 0.6) * 260;
      ctx.beginPath();
      for (let d = 0; d <= L; d += 10) { const px = x + (i - (n - 1) / 2) * 60 + Math.sin(d * 0.03 + t * 4 + ph) * 24, py = y - d; d ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.strokeStyle = C.plum; ctx.lineWidth = 18; ctx.stroke(); ctx.strokeStyle = i % 2 ? C.lav : C.pink; ctx.lineWidth = 10; ctx.stroke();
    }
    ctx.restore();
  }
  // dusk backyard background (cached static layer)
  let duskCache = null;
  function dusk(ctx, t) {
    if (!duskCache) {
      duskCache = H.layer(W, HH); const c = duskCache.getContext('2d');
      const g = c.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#b9a8e6'); g.addColorStop(0.45, '#f6b8c4'); g.addColorStop(0.72, '#ffd7a8'); g.addColorStop(1, '#ffd7a8');
      c.fillStyle = g; c.fillRect(0, 0, W, HH);
      // setting sun disc (flat, no glow)
      c.fillStyle = '#ffeab8'; c.fill(ellP(820, 1260, 150, 150)); c.fillStyle = '#ffe1a0'; c.fill(ellP(820, 1260, 120, 120));
      // fence
      for (let i = -1; i < 12; i++) { const fx = i * 100 + 20, p = roundPoly([[fx, 1500], [fx, 1330], [fx + 40, 1290], [fx + 80, 1330], [fx + 80, 1500]], 10); c.fillStyle = '#e8c3a8'; c.fill(p); c.lineWidth = 6; c.strokeStyle = C.plum; c.stroke(p); }
      c.fillStyle = '#e8c3a8'; c.fillRect(0, 1370, W, 30); c.lineWidth = 6; c.strokeStyle = C.plum; c.strokeRect(-10, 1370, W + 20, 30);
      // grass
      const gp = new Path2D(); gp.moveTo(0, 1480); for (let x = 0; x <= W; x += 40) gp.quadraticCurveTo(x + 20, 1450, x + 40, 1480); gp.lineTo(W, HH); gp.lineTo(0, HH); gp.closePath();
      c.fillStyle = '#9fd9a8'; c.fill(gp); c.lineWidth = 6; c.strokeStyle = C.plum; c.stroke(gp);
      c.fillStyle = '#86c995'; c.fillRect(0, 1700, W, 220);
      // first evening stars
      const r = H.rng(12); c.fillStyle = 'rgba(255,255,255,0.9)'; for (let i = 0; i < 14; i++) c.fill(starP(r.range(40, W - 40), r.range(170, 560), r.range(6, 11)));
    }
    ctx.drawImage(duskCache, 0, 0);
    // paper lanterns on a string, swaying (flat colours, no glow)
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-20, 640); ctx.quadraticCurveTo(540, 760, 1100, 640); ctx.stroke(); ctx.restore();
    [[120, 672, C.pink], [330, 712, C.butter], [540, 724, C.mint], [750, 712, C.lav], [960, 672, C.pink]].forEach(([lx, ly, col], i) => {
      ctx.save(); ctx.translate(lx, ly); ctx.rotate(Math.sin(t * 1.6 + i) * 0.08);
      cel(ctx, rrP(-28, 6, 56, 64, 24), col, H.rgba(H.mix(col, C.plum, 0.2)), -3, -3, 4); ctx.restore();
    });
  }
  function tiles(ctx, base, line, t, seed) {
    ctx.fillStyle = base; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.strokeStyle = line; ctx.lineWidth = 4; const s = 120, o = (t * 10) % s;
    for (let x = -s; x < W + s; x += s) { ctx.beginPath(); ctx.moveTo(x + o, 0); ctx.lineTo(x + o, HH); ctx.stroke(); }
    for (let y = -s; y < HH + s; y += s) { ctx.beginPath(); ctx.moveTo(0, y + o * 0.5); ctx.lineTo(W, y + o * 0.5); ctx.stroke(); }
    ctx.restore();
  }

  // ---------- scenes ----------
  const sceneT = [0, 5.5, 14.1, 19.85, 25.8, 32.45, 36.85];
  const scenes = [
    // 0: hook: finished mosquito + two kids at t = 0
    { s: sceneT[0], draw(ctx, t) {
      const hu = w(0, 'hundred') - 0.15, fr = w(0, 'friend') - 0.15, sm = w(1, 'smell') - 0.15, sk = w(1, 'skin') - 0.15;
      const push = 1 + t * 0.018;
      ctx.save(); ctx.translate(540, 1150); ctx.scale(push, push); ctx.translate(-540, -1150);
      dusk(ctx, t);
      speedLines(ctx, 560, 1000, t, 18, 420, 'rgba(255,255,255,0.55)');
      kid(ctx, 270, 1650, 0.9, { t, shirt: C.pink, hair: C.brown, eye: t > sm ? 'shock' : 'normal', mouth: t > sm ? 'O' : 'wobble', sweat: true, look: [0.5, -0.6], arm: -0.2, ph: 0 });
      const fs = squash(t, fr, 0.12);
      kid(ctx, 820, 1650, 0.86, { t, shirt: C.mint, hair: '#3b2a3f', iris: '#5a4a8a', eye: t > fr ? 'happy' : 'normal', mouth: 'smile', arm: t > fr ? -0.9 : 0, arm2: t > fr ? -0.9 : 0, sx: fs[0], sy: fs[1], ph: 1.5 });
      if (t > sm) scent(ctx, 270, 1240, t, sm, 3);
      const sq = squash(t, hu, 0.12);
      mosquito(ctx, 600 + Math.sin(t * 1.3) * 18, 1000 + bob(t, 0, 14), 1.45, { t, eye: 'heart', mouth: t > hu ? 'smile' : 'w', rot: -0.12, sx: sq[0], sy: sq[1] });
      ctx.restore();
      twinkles(ctx, W, HH, t, 4, 8, (x, y) => y < 600 || y > 1300);
      for (let i = 0; i < 3; i++) { const u = ((t * 0.6 + i / 3) % 1); ctx.save(); ctx.globalAlpha = 1 - u; heart(ctx, 420 - u * 90 + i * 20, 920 - u * 180, 20 + i * 4, C.pinkD, -0.2); ctx.restore(); }
      ctx.save(); ctx.translate(270, 1215); ctx.rotate(-0.05); tag(ctx, 0, 0, 'YOU', C.pink, 1, 50); ctx.restore();
      ctx.save(); ctx.translate(820, 1225); ctx.rotate(0.05); tag(ctx, 0, 0, 'FRIEND', C.mint, 1, 46); ctx.restore();
      if (t > hu) { burst(ctx, 600, 1000, t, hu, 420); kana(ctx, '100x', 860, 820, 120, 0.12, pop(t, hu, 1.3).s, C.butter); }
      if (t > sk) stampOut(ctx, 'SKIN SMELL', 330, 1050, 52, t, sk, null, C.lav, -0.06);
      ctx.save(); ctx.translate(540, 300); ctx.rotate(Math.sin(t * 3) * 0.015);
      fitText(ctx, 'BITE', 0, 0, 150, 980, { fill: C.white, line: C.pinkD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
      ctx.save(); ctx.translate(540, 470); ctx.rotate(-0.04 + Math.sin(t * 4) * 0.02);
      fitText(ctx, 'MAGNET?!', 0, 0, 160, 980, { fill: C.butter, line: C.lavD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
    } },

    // 1: the lab: 64 people, stockings, 6 hours, two-choice tube
    { s: sceneT[1], draw(ctx, t) {
      const sc = w(2, 'scientists') - 0.15, sx = w(2, 'sixtyfour') - 0.15, we = w(3, 'wear') - 0.15, st = w(3, 'stockings') - 0.15, six = w(3, 'six') - 0.15;
      const th = w(4, 'then') - 0.15, hg = w(4, 'hungry') - 0.15, ch = w(4, 'choose') - 0.15;
      const z = 1 + seg(t, sceneT[1], sceneT[2]) * 0.06;
      ctx.save(); ctx.translate(540, 1100); ctx.scale(z, z); ctx.translate(-540, -1100);
      tiles(ctx, '#d9f4e6', '#c2ead5', t, 2);
      // lab bench
      cel(ctx, rrP(-20, 1480, 1120, 60, 14), '#b8e3cd', '#93cfb1', -3, -3, 5); ctx.fillStyle = '#a6d9be'; ctx.fillRect(0, 1540, W, 400);
      // A: the 64 grid
      const kA = popOut(t, we - 0.1, 0.3);
      if (t < we + 0.3 && kA > 0) {
        for (let i = 0; i < 64; i++) {
          const cx = 255 + (i % 8) * 82, cy = 760 + Math.floor(i / 8) * 86, p = pop(t, sx + i * 0.012, 1.1);
          if (p.s <= 0) continue; const sc_ = p.s * kA;
          ctx.save(); ctx.translate(cx, cy + bob(t, i, 3)); ctx.scale(sc_, sc_);
          const col = [C.peach, '#f3c39e', '#d9a07a', '#ffe3cf'][i % 4], hc = [C.brown, '#3b2a3f', C.butterS, '#7a4b33'][(i * 3) % 4];
          cel(ctx, ellP(0, 0, 32, 30), col, H.rgba(H.mix(col, C.plum, 0.2)), -2, -2, 3.5);
          const hp = new Path2D(); hp.ellipse(0, -8, 33, 24, 0, Math.PI, 0); hp.closePath(); cel(ctx, hp, hc, H.rgba(H.mix(hc, C.plum, 0.3)), -2, -2, 3.5);
          ctx.fillStyle = C.dark; ctx.fill(ellP(-11, 6, 4, 6)); ctx.fill(ellP(11, 6, 4, 6)); ctx.restore();
        }
        if (t > sx) { const k = kA; ctx.save(); ctx.globalAlpha = 1; numPop(ctx, '64', 540, 1430, 170 * k, t, sx, { line: C.mintD }); ctx.restore(); }
      }
      // B: arm + stocking + clock
      const kB = t < th ? 1 : popOut(t, ch - 0.3, 0.3);
      if (t > we && kB > 0) {
        const pb = pop(t, we, 0.8).s * kB;
        ctx.save(); ctx.translate(540, 1000); ctx.scale(pb, pb); ctx.translate(-540, -1000);
        // arm from the left
        cel(ctx, rrP(-60, 920, 760, 150, 75), SKIN, SKINS, -6, -6, 5);
        cel(ctx, ellP(720, 995, 90, 82), SKIN, SKINS, -6, -6, 5);
        [[-1, 0], [1, 0]].forEach(() => {});
        // stocking slides on over the forearm
        const u = seg(t, st, st + 0.8), sx0 = H.lerp(900, 360, u);
        ctx.save(); ctx.beginPath(); ctx.rect(0, 860, 900, 280); ctx.clip();
        const sp = rrP(sx0, 905, 430, 180, 60); cel(ctx, sp, NYL, NYLS, -4, -4, 4.5);
        ctx.save(); ctx.clip(sp); ctx.strokeStyle = 'rgba(74,51,40,0.2)'; ctx.lineWidth = 2; for (let i = -20; i < 40; i++) { ctx.beginPath(); ctx.moveTo(sx0 + i * 16, 900); ctx.lineTo(sx0 + i * 16 + 80, 1090); ctx.stroke(); } ctx.restore();
        cel(ctx, rrP(sx0 - 6, 900, 34, 190, 12), '#e9b98d', '#cf9a6c', -2, -2, 4);
        ctx.restore();
        ctx.restore();
        if (t > st) stampOut(ctx, 'NYLON STOCKING', 540, 820, 54, t, st + 0.3, ch - 0.3, C.peach, -0.04);
        if (t > six) {
          const pc = pop(t, six, 1.2).s * kB; ctx.save(); ctx.translate(540, 1300); ctx.scale(pc, pc);
          cel(ctx, ellP(0, 0, 110, 110), C.white, C.creamS, -5, -5, 5);
          for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.fillStyle = C.plum; ctx.fill(ellP(Math.cos(a) * 86, Math.sin(a) * 86, 6, 6)); }
          const sp = seg(t, six, six + 1.0) * TAU * 6; ctx.strokeStyle = C.plum; ctx.lineCap = 'round';
          ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(sp / 12) * 50, -Math.cos(sp / 12) * 50); ctx.stroke();
          ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(sp) * 78, -Math.cos(sp) * 78); ctx.stroke();
          ctx.fillStyle = C.pinkD; ctx.fill(ellP(0, 0, 12, 12)); ctx.restore();
          stampOut(ctx, '6 HOURS', 800, 1320, 60, t, six + 0.15, ch - 0.3, C.butter, 0.06);
        }
      }
      // C: two-choice tube
      if (t > th) {
        const pc = pop(t, th, 0.8).s;
        ctx.save(); ctx.translate(540, 1080); ctx.scale(pc, pc); ctx.translate(-540, -1080);
        const tube = new Path2D(); tube.moveTo(470, 1440); tube.lineTo(470, 1180); tube.lineTo(250, 980); tube.lineTo(320, 920); tube.lineTo(540, 1110); tube.lineTo(760, 920); tube.lineTo(830, 980); tube.lineTo(610, 1180); tube.lineTo(610, 1440); tube.closePath();
        ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fill(tube); ol(ctx, tube, 5);
        shine(ctx, 500, 1300, 8, 90, 0, 0.8);
        [[230, 'A', C.pink], [850, 'B', C.sky]].forEach(([bx, lb, col]) => {
          cel(ctx, rrP(bx - 130, 700, 260, 240, 40), col, H.rgba(H.mix(col, C.plum, 0.18)), -5, -5, 5);
          stocking(ctx, bx - 10, 800, 0.62, 0.15);
          tag(ctx, bx, 660, lb, C.white, 1, 50);
        });
        // mosquitoes fly up the stem and into A
        for (let i = 0; i < 5; i++) {
          const t0 = hg + i * 0.1, u = H.ease.inOut(H.clamp((t - ch - i * 0.08) / 0.9));
          if (t < t0) continue;
          const sx_ = 520 + (i % 3) * 20, sy_ = 1400 - i * 50 + Math.sin(t * 6 + i) * 12;
          const ex = 230 + (i - 2) * 40, ey = 820 + (i % 2) * 40;
          mosquito(ctx, H.lerp(sx_, ex, u), H.lerp(sy_, ey, u), 0.24 * pop(t, t0, 1).s, { t: t + i, eye: u > 0.7 ? 'heart' : 'normal', look: [-0.6, -0.6] });
        }
        ctx.restore();
      }
      ctx.restore();
      if (t < we - 0.1) headline(ctx, t, [['NEW YORK LAB', sc, 112, C.mintD], ['64 PEOPLE', sx, 130, C.mintD]], 330);
      else if (t < th) headline(ctx, t, [['ON THEIR ARMS', we, 118, C.pinkD]], 330);
      else headline(ctx, t, [['HUNGRY', hg, 130, C.pinkD], ['PICK ONE!', ch, 140, C.skyD]], 330);
      twinkles(ctx, W, HH, t, 21, 8, (x, y) => y < 560 || y > 1600);
    } },

    // 2: Subject 33 vs the least popular
    { s: sceneT[2], draw(ctx, t) {
      const sj = w(5, 'subject') - 0.15, n33 = w(5, '33') - 0.15, be = w(6, 'beat') - 0.15, le = w(6, 'least') - 0.15, hu = w(6, 'hundred') - 0.15;
      ctx.save(); const z = 1.04 - seg(t, sceneT[2], sceneT[3]) * 0.04; ctx.translate(540, 1100); ctx.scale(z, z); ctx.translate(-540, -1100);
      bg(ctx, W, HH, t, { base: '#fff4c4', dot: '#ffe89a', acc: '#ffffff', kind: 'stars' }, 9);
      // floor
      cel(ctx, rrP(80, 1560, 920, 40, 18), C.butterS, '#d9ad45', -2, -2, 5);
      // bars
      const hA = H.ease.out(seg(t, be, be + 1.2)) * 760 + 40, hB = 40 + H.ease.out(seg(t, le, le + 0.6)) * 8;
      const pa = rrP(220, 1560 - hA, 240, hA, 30); cel(ctx, pa, C.pinkD, H.rgba(H.mix(C.pinkD, C.plum, 0.25)), -8, -8, 5); shine(ctx, 260, 1560 - hA + 60, 10, 30, 0, 0.8);
      const pb = rrP(640, 1560 - hB, 240, hB, 20); cel(ctx, pb, C.sky, C.skyS, -4, -4, 5);
      // stockings as heads of the bars
      stocking(ctx, 340, 1560 - hA - 120, 0.62, 0.1); stocking(ctx, 760, 1560 - hB - 120, 0.62, -0.1);
      stampOut(ctx, '#33', 340, 1500, 62, t, n33, null, C.white, -0.04);
      if (t > le) stampOut(ctx, 'LEAST', 760, 1500 - 70, 52, t, le, null, C.white, 0.04);
      swarm(ctx, 350, 1560 - hA - 120, t, 7, 210, 33, 0.24, pop(t, sj, 1).s);
      ctx.restore();
      if (t > hu) { burst(ctx, 740, 920, t, hu, 300); numPop(ctx, '100x', 740, 980, 210, t, hu, { line: C.pinkD, rot: 0.08 }); }
      headline(ctx, t, [['ONE VOLUNTEER', sceneT[2] + 0.2, 110, C.butterS], ['SUBJECT 33', sj, 140, C.pinkD], ['MORE THAN', hu - 0.6, 130, C.pinkD]], 330);
      twinkles(ctx, W, HH, t, 31, 8, (x, y) => y < 560 || y > 1600);
    } },

    // 3: the secret: carboxylic acids in sebum
    { s: sceneT[3], draw(ctx, t) {
      const se = w(7, 'secret') - 0.15, ca = w(7, 'carboxylic') - 0.15, oi = w(8, 'oily') - 0.15, sb = w(8, 'sebum') - 0.15, mg = w(9, 'magnets') - 0.15, wy = w(9, 'way') - 0.15;
      const u = seg(t, mg - 0.4, mg + 0.4);
      bg(ctx, W, HH, t, { base: mixHex('#e9e3ff', '#ffe1ea', u), dot: mixHex('#d8cfff', '#ffcadb', u), acc: '#ffffff', kind: 'hearts' }, 13);
      // skin strip with pores and glossy sebum drops
      const ps = pop(t, oi, 0.7).s;
      if (ps > 0) {
        ctx.save(); ctx.translate(540, 1500); ctx.scale(1, ps); ctx.translate(-540, -1500);
        const sp = new Path2D(); sp.moveTo(-20, 1440); for (let x = -20; x <= 1100; x += 90) sp.quadraticCurveTo(x + 45, 1410, x + 90, 1440); sp.lineTo(1100, 1660); sp.lineTo(-20, 1660); sp.closePath();
        cel(ctx, sp, SKIN, SKINS, 0, -14, 5);
        const r = H.rng(5);
        for (let i = 0; i < 9; i++) { const dx = 70 + i * 118 + r.range(-20, 20), dy = 1430 + Math.sin(i) * 8, rr = r.range(18, 28) * pop(t, sb + i * 0.05, 1).s; if (rr <= 0) continue;
          const d = new Path2D(); d.moveTo(dx, dy - rr * 1.5); d.quadraticCurveTo(dx + rr, dy - rr * 0.3, dx + rr, dy); d.arc(dx, dy, rr, 0, Math.PI); d.quadraticCurveTo(dx - rr, dy - rr * 0.3, dx, dy - rr * 1.5); d.closePath();
          cel(ctx, d, '#fff0a8', '#f3cf6b', -3, -3, 4); shine(ctx, dx - rr * 0.35, dy - rr * 0.2, rr * 0.22, rr * 0.35, 0.3); }
        ctx.restore();
        stampOut(ctx, 'SEBUM = SKIN OIL', 540, 1600, 50, t, sb, null, C.butter, 0);
      }
      // magnets make way more: small molecules float up from the skin
      if (t > mg) {
        const r = H.rng(8);
        for (let i = 0; i < 12; i++) { const t0 = mg + i * 0.08, uu = ((t - t0) * 0.45) % 1; if (t < t0) continue;
          const px = r.range(80, 1000), py = 1420 - uu * 640; if (py > 1350 && py < 1450 && uu < 0.05) continue;
          ctx.save(); ctx.globalAlpha = 1 - Math.max(0, (uu - 0.75) / 0.25); molecule(ctx, px, py, 0.26, { t: t + i, eye: 'happy', rot: Math.sin(t + i) * 0.3 }); ctx.restore(); }
      }
      // the molecule mascot
      const pm = pop(t, ca, 1.2); const sq = squash(t, wy, 0.12);
      if (pm.s > 0) {
        ctx.save(); ctx.translate(560, 900 + bob(t, 0, 10)); ctx.scale(pm.sx * sq[0], pm.sy * sq[1]);
        molecule(ctx, 0, 0, 1.6, { t, eye: t > wy ? 'happy' : 'normal', mouth: t > mg ? 'smile' : 'w' }); ctx.restore();
        stampOut(ctx, 'CARBOXYLIC ACIDS', 540, 1180, 56, t, ca + 0.3, null, C.lav, -0.03);
      } else { qmark(ctx, 540, 1000, 300, t, se, 0); }
      if (t < mg) headline(ctx, t, [['THE SECRET?', se, 140, C.lavD], ['SKIN ACIDS', ca, 140, C.lavD]], 330);
      else headline(ctx, t, [['MAGNETS', mg, 140, C.pinkD], ['WAY MORE!', wy, 150, C.pinkD]], 330);
      if (t > wy) burst(ctx, 540, 940, t, wy, 420);
      twinkles(ctx, W, HH, t, 41, 8, (x, y) => y < 560 || y > 1400);
    } },

    // 4: the catch: soap, food, years
    { s: sceneT[4], draw(ctx, t) {
      const ct = w(10, 'catch') - 0.15, so = w(11, 'soap') - 0.15, fo = w(11, 'food') - 0.15, dn = w(11, 'didnt') - 0.15, an = w(12, 'and') - 0.15, sy = w(12, 'stayed') - 0.15, yr = w(12, 'years') - 0.15;
      bg(ctx, W, HH, t, { base: '#ffe6d2', dot: '#ffd2b3', acc: '#ffffff', kind: 'dots' }, 17);
      // shelf
      const kA = popOut(t, an, 0.3);
      if (kA > 0) {
        cel(ctx, rrP(80, 1180, 920, 36, 14), C.brown, C.brownS, -2, -2, 5);
        // soap bar with bubbles
        const ps = pop(t, so, 1.2).s * kA;
        if (ps > 0) { ctx.save(); ctx.translate(320, 1090); ctx.scale(ps, ps);
          cel(ctx, rrP(-140, -80, 280, 160, 60), C.sky, C.skyS, -6, -6, 5); ctx.save(); ctx.font = `700 54px ${FONT}`; ctx.fillStyle = C.white; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SOAP', 0, 4); ctx.restore();
          for (let i = 0; i < 5; i++) { const uu = (t * 0.7 + i / 5) % 1, bx = -100 + i * 50 + Math.sin(t * 3 + i) * 10, by = -100 - uu * 220, br = 14 + i % 3 * 8; ctx.save(); ctx.globalAlpha = 1 - uu; const p = ellP(bx, by, br, br); ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fill(p); ol(ctx, p, 3); ctx.restore(); }
          ctx.restore(); }
        // rice bowl
        const pf = pop(t, fo, 1.2).s * kA;
        if (pf > 0) { ctx.save(); ctx.translate(760, 1090); ctx.scale(pf, pf);
          cel(ctx, ellP(0, -60, 130, 70), C.white, C.creamS, -4, -4, 5);
          const bw = new Path2D(); bw.moveTo(-150, -50); bw.quadraticCurveTo(-140, 80, 0, 86); bw.quadraticCurveTo(140, 80, 150, -50); bw.closePath(); cel(ctx, bw, C.pinkD, H.rgba(H.mix(C.pinkD, C.plum, 0.25)), -6, -6, 5);
          ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = C.plum; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(40, -100); ctx.lineTo(200, -230); ctx.moveTo(70, -90); ctx.lineTo(220, -200); ctx.stroke(); ctx.strokeStyle = C.brown; ctx.lineWidth = 7; ctx.stroke(); ctx.restore();
          eye(ctx, -40, 10, 14, 18, C.brown, 'happy', -1); eye(ctx, 40, 10, 14, 18, C.brown, 'happy', 1); blush(ctx, -70, 36, 12, 7); blush(ctx, 70, 36, 12, 7);
          ctx.restore(); }
        redX(ctx, 320, 1090, 110, pop(t, dn, 1.3).s * kA); redX(ctx, 760, 1090, 110, pop(t, dn + 0.12, 1.3).s * kA);
        if (t > dn) stampOut(ctx, 'NO HELP', 540, 1400, 64, t, dn + 0.2, an, C.white, -0.05);
      }
      // B: still a magnet, years later
      if (t > an) {
        const pk = pop(t, an, 0.9).s;
        ctx.save(); ctx.translate(380, 1640); ctx.scale(pk, pk); ctx.translate(-380, -1640);
        kid(ctx, 380, 1640, 1.05, { t, shirt: C.pink, hair: C.brown, eye: 'swirl', mouth: 'wobble', sweat: true, arm: -0.6 + Math.sin(t * 8) * 0.3 });
        ctx.restore();
        swarm(ctx, 380, 1020, t, 6, 260, 44, 0.24, pk);
        // flipping calendar
        const pc = pop(t, sy, 1.1).s;
        if (pc > 0) { ctx.save(); ctx.translate(800, 1000); ctx.scale(pc, pc);
          cel(ctx, rrP(-150, -150, 300, 320, 30), C.white, C.creamS, -5, -5, 5); cel(ctx, rrP(-150, -150, 300, 80, 30), C.red, '#d94444', -3, -3, 5);
          const pages = Math.floor(H.clamp((t - sy) / 0.25, 0, 7));
          const fu = ((t - sy) / 0.25) % 1; if (t < sy + 1.75 && Math.cos(fu * Math.PI) < 0) { ctx.save(); ctx.translate(0, -70); ctx.scale(1, Math.cos(fu * Math.PI)); cel(ctx, rrP(-150, 0, 300, 230, 24), '#fff8ee', C.creamS, -3, -3, 4); ctx.restore(); }
          ctx.save(); ctx.font = `700 110px ${FONT}`; ctx.fillStyle = C.plum; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(['JAN', 'MAY', 'SEP', 'JAN', 'MAY', 'SEP', 'JAN', 'MAY'][pages], 0, 60); ctx.restore();
          ctx.restore(); }
        if (t > yr) stampOut(ctx, 'FOR YEARS', 800, 1270, 64, t, yr, null, C.butter, 0.05);
      }
      if (t < an) headline(ctx, t, [['THE CATCH', ct, 150, C.pinkD], ['SOAP?', so, 150, C.skyD], ['FOOD?', fo, 150, C.pinkD], ['NOPE!', dn, 160, C.red]], 330);
      else headline(ctx, t, [['STILL A', an, 140, C.pinkD], ['MAGNET!', sy, 160, C.pinkD]], 330);
      twinkles(ctx, W, HH, t, 51, 8, (x, y) => y < 560 || y > 1600);
    } },

    // 5: smell gene switched off, still finds them
    { s: sceneT[5], draw(ctx, t) {
      const ke = w(13, 'key') - 0.15, ge = w(13, 'gene') - 0.15, sw = w(13, 'switched') - 0.15, stl = w(14, 'still') - 0.15, pk = w(14, 'picked') - 0.15;
      bg(ctx, W, HH, t, { base: '#d3ecfc', dot: '#bfe2fa', acc: '#ffffff', kind: 'clouds' }, 19);
      const fly = H.ease.inOut(seg(t, pk, pk + 0.9));
      // magnet kid on the right enters on "still"
      const pkid = pop(t, stl, 0.9).s;
      if (pkid > 0) { kid(ctx, 800, 1650, 0.95 * pkid, { t, shirt: C.pink, hair: C.brown, eye: t > pk + 0.6 ? 'shock' : 'normal', mouth: t > pk + 0.6 ? 'O' : 'flat', sweat: true, look: [-0.6, -0.4] }); stampOut(ctx, 'MAGNET', 800, 1150, 50, t, stl + 0.15, null, C.pink, 0.05); }
      // the mosquito
      const mx = H.lerp(430, 450, fly), my = H.lerp(1000, 1180, fly), ms = H.lerp(1.25, 0.8, fly);
      const off = t > sw;
      mosquito(ctx, mx, my + bob(t, 0, 10), ms, { t, flip: t > stl ? -1 : 1, eye: t > pk ? 'heart' : (off && t < stl ? 'swirl' : 'normal'), mouth: t > pk ? 'smile' : (off ? 'wobble' : 'w'), antOff: off, look: [-0.3, -0.5] });
      if (t > pk) speedLines(ctx, mx, my, t, 16, 260, 'rgba(255,255,255,0.75)');
      // the switch
      const kS = popOut(t, stl + 0.2, 0.3), pS = pop(t, ke, 1.1).s * kS;
      if (pS > 0) {
        ctx.save(); ctx.translate(800, 860); ctx.scale(pS, pS);
        cel(ctx, rrP(-110, -150, 220, 300, 40), C.white, C.creamS, -5, -5, 5);
        const on = !off, ky = on ? -50 : 50;
        cel(ctx, rrP(-40, -110, 80, 220, 40), on ? C.mintD : C.red, on ? '#2f9463' : '#d94444', -3, -3, 4);
        cel(ctx, ellP(0, ky, 52, 52), C.white, C.creamS, -4, -4, 4);
        ctx.restore();
        stampOut(ctx, off ? 'OFF' : 'SMELL GENE', 800, 1080, off ? 70 : 46, t, off ? sw : ge, stl + 0.2, off ? C.red : C.mint, 0.04);
        if (off) impactLines(ctx, 800, 860, 170, t, sw, 10);
      }
      if (t < stl) headline(ctx, t, [['SMELL GENE', ke, 140, C.skyD], ['SWITCHED OFF', sw, 130, C.red]], 330);
      else headline(ctx, t, [['STILL', stl, 150, C.mintD], ['FOUND THEM!', pk, 140, C.mintD]], 330);
      if (t > pk + 0.8) burst(ctx, 660, 1200, t, pk + 0.8, 300);
      twinkles(ctx, W, HH, t, 61, 8, (x, y) => y < 560 || y > 1600);
    } },

    // 6: end: are you the one?
    { s: sceneT[6], draw(ctx, t) {
      const yo = w(15, 'you') - 0.15, on = w(15, 'one') - 0.15, bi = w(15, 'bite') - 0.15;
      const z = 1 + seg(t, sceneT[6], DURATION) * 0.05;
      ctx.save(); ctx.translate(540, 1200); ctx.scale(z, z); ctx.translate(-540, -1200);
      dusk(ctx, t);
      const sq = squash(t, yo, 0.12);
      kid(ctx, 540, 1650, 1.1, { t, shirt: C.pink, hair: C.brown, eye: t > bi ? 'swirl' : 'shock', mouth: t > bi ? 'wobble' : 'O', sweat: true, look: [0, -0.6], arm: -1.6 + Math.sin(t * 9) * 0.3, arm2: -1.6 + Math.sin(t * 9 + 1) * 0.3, sx: sq[0], sy: sq[1] });
      swarm(ctx, 540, 960, t, 8, 320, 66, 0.26, 1);
      ctx.restore();
      for (let i = 0; i < 4; i++) { const u = ((t * 0.5 + i / 4) % 1); ctx.save(); ctx.globalAlpha = 1 - u; heart(ctx, 300 + i * 160, 1000 - u * 200, 22, C.pinkD, 0); ctx.restore(); }
      headline(ctx, t, [['SO...', sceneT[6] + 0.2, 150, C.lavD], ['ARE YOU', yo, 150, C.lavD], ['THE ONE?', on, 160, C.pinkD]], 330);
      stampOut(ctx, 'COMMENT!', 540, 1560, 64, t, bi, null, C.mint, 0);
      if (t > bi) confetti(ctx, t, bi, 540, 900, 30, 91);
      twinkles(ctx, W, HH, t, 71, 8, (x, y) => y < 560 || y > 1300);
    } },
  ];

  const CUTS = scenes.slice(1).map((sc, i) => ({ t: sc.s, shape: ['heart', 'star', 'heart', 'star', 'heart', 'star'][i] }));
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
  function thumbnail(ctx) { scenes[0].draw(ctx, 2.4); }

  function scoreSound(k) {
    const pop_ = (at, f = 700, g = 0.6, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const big_ = (at, f = 'E6') => { k.play('ding', at, { f, gain: 0.35 }); pop_(at, 900, 0.8, 0, false); };
    const boing = (at, g = 0.14) => k.tone(at, { f: [[0, 300], [0.25, 900]], type: 'triangle', dur: 0.26, gain: g, a: 0.005, minor: true });
    const buzz = (at, dur = 0.8, g = 0.05) => k.tone(at, { f: [[0, 520], [dur * 0.5, 600], [dur, 540]], type: 'sawtooth', dur, gain: g, a: 0.05, minor: true });
    CUTS.forEach((c) => { k.noise(c.t - 0.2, { dur: 0.38, color: 'pink', filter: 'bandpass', f: [[0, 500], [0.38, 2400]], q: 0.9, gain: 0.24, a: 0.07 }); k.play('sparkle', c.t, { n: 4, gain: 0.32 }); });
    // hook
    k.play('whoosh', 0.02, { dur: 0.9, gain: 0.22 }); pop_(0.06, 650, 0.6, 0, false); k.play('sparkle', 0.1, { n: 5, gain: 0.35 }); buzz(0.1, 1.2, 0.04);
    big_(w(0, 'hundred') - 0.15, 'G5'); boing(w(0, 'friend') - 0.15, 0.14);
    k.play('swish', w(1, 'smell') - 0.2, { gain: 0.22 }); pop_(w(1, 'skin') - 0.15, 800, 0.5, -0.3, false);
    // lab
    pop_(w(2, 'scientists') - 0.15, 700, 0.5, 0, false);
    for (let i = 0; i < 8; i++) k.play('tick', w(2, 'sixtyfour') - 0.15 + i * 0.08, { gain: 0.2, minor: true });
    big_(w(2, 'sixtyfour') - 0.1, 'E6');
    k.play('swish', w(3, 'stockings') - 0.15, { gain: 0.28 }); pop_(w(3, 'arms') - 0.15, 650, 0.5, 0, false);
    for (let i = 0; i < 6; i++) k.play('tick', w(3, 'six') - 0.15 + i * 0.16, { gain: 0.22, minor: true });
    k.play('ding', w(3, 'hours') - 0.1, { f: 'C6', gain: 0.3 });
    pop_(w(4, 'then') - 0.15, 700, 0.5, 0, false); buzz(w(4, 'hungry') - 0.15, 1.3, 0.05);
    k.play('success', w(4, 'choose') + 0.5, { f: 'E6', gain: 0.35 });
    // subject 33
    big_(w(5, '33') - 0.15, 'C6');
    k.tone(w(6, 'beat') - 0.15, { f: [[0, 300], [1.2, 900]], type: 'triangle', dur: 1.2, gain: 0.07, minor: true });
    k.play('error', w(6, 'least') - 0.1, { f: 'A4', gain: 0.12 });
    big_(w(6, 'hundred') - 0.15, 'G6'); k.play('sparkle', w(6, 'times'), { n: 6, gain: 0.45 });
    // secret
    k.play('swish', w(7, 'secret') - 0.2, { gain: 0.25 }); big_(w(7, 'carboxylic') - 0.15, 'E6');
    for (let i = 0; i < 6; i++) pop_(w(8, 'sebum') - 0.15 + i * 0.06, 600 + i * 70, 0.3, (i % 2 ? 0.3 : -0.3), true);
    for (let i = 0; i < 8; i++) pop_(w(9, 'magnets') - 0.1 + i * 0.09, 800 + i * 60, 0.25, (i % 2 ? 0.4 : -0.4), true);
    k.play('success', w(9, 'way') - 0.1, { f: 'E6', gain: 0.35 });
    // catch
    k.play('error', w(10, 'catch') - 0.15, { f: 'A4', gain: 0.14 }); boing(w(10, 'catch') - 0.05, 0.16);
    pop_(w(11, 'soap') - 0.15, 750, 0.5, -0.3, false); pop_(w(11, 'food') - 0.15, 850, 0.5, 0.3, false);
    k.play('error', w(11, 'didnt') - 0.1, { f: 'C4', gain: 0.18 });
    k.play('whoosh', w(12, 'and') - 0.2, { dur: 0.5, gain: 0.2 }); buzz(w(12, 'magnets') - 0.15, 1.5, 0.05);
    for (let i = 0; i < 7; i++) k.noise(w(12, 'stayed') - 0.1 + i * 0.25, { dur: 0.08, color: 'white', filter: 'bandpass', f: 2600, q: 1.5, gain: 0.08, minor: true });
    pop_(w(12, 'years') - 0.15, 900, 0.6, 0, false);
    // gene
    pop_(w(13, 'key') - 0.15, 700, 0.5, 0.3, false);
    k.tone(w(13, 'switched') - 0.1, { f: 180, type: 'square', dur: 0.06, gain: 0.12, minor: false }); k.play('error', w(13, 'off') - 0.1, { f: 'C4', gain: 0.14 });
    big_(w(14, 'still') - 0.15, 'C6'); k.play('whoosh', w(14, 'picked') - 0.15, { dur: 0.7, gain: 0.25 }); buzz(w(14, 'picked') - 0.1, 0.9, 0.05);
    k.play('success', w(14, 'out') - 0.1, { f: 'E6', gain: 0.35 });
    // end
    k.play('swish', w(15, 'so') - 0.15, { gain: 0.25 }); pop_(w(15, 'you') - 0.15, 800, 0.5, 0.3, false); buzz(w(15, 'one') - 0.15, 1.0, 0.04);
    k.play('success', w(15, 'bite') - 0.1, { f: 'C6', gain: 0.5 }); k.play('sparkle', w(15, 'bite'), { n: 8, gain: 0.6 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
