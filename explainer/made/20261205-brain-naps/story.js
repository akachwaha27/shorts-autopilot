(function () {
  // ---------- Kawaii anime sleep deprivation: clean plum outlines, one cel-shadow tone, glossy anime eyes; sleepy chibi girl in star pajamas with a pink napping-brain mascot, chibi lab rat, neuron blobs that nap, sugar cube, generic chibi teen with a tear-off calendar, sleepy record book; lavender night / mint / pink / butter / peach / sky palettes, crescent-moon iris wipes ----------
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
  const P_ = [{"s": 0.25, "e": 2.97, "text": "Why do parts of your brain fall asleep while you're awake?", "words": [["why", 0.25], ["do", 0.43], ["parts", 0.55], ["of", 0.84], ["your", 0.96], ["brain", 1.2], ["fall", 1.49], ["asleep", 1.73], ["while", 2.08], ["youre", 2.38], ["awake", 2.67]]}, {"s": 3.43, "e": 6.27, "text": "In 2011, scientists kept rats up late", "words": [["in", 3.43], ["2011", 3.62], ["scientists", 4.0], ["kept", 4.95], ["rats", 5.33], ["up", 5.71], ["late", 5.89]]}, {"s": 6.35, "e": 8.69, "text": "and listened to single brain cells.", "words": [["and", 6.35], ["listened", 6.59], ["to", 7.24], ["single", 7.4], ["brain", 7.88], ["cells", 8.28]]}, {"s": 9.07, "e": 10.31, "text": "The rats were up and moving.", "words": [["the", 9.07], ["rats", 9.24], ["were", 9.47], ["up", 9.69], ["and", 9.8], ["moving", 9.97]]}, {"s": 10.7, "e": 13.87, "text": "But little patches of neurons kept switching off,", "words": [["but", 10.7], ["little", 10.94], ["patches", 11.4], ["of", 11.94], ["neurons", 12.1], ["kept", 12.64], ["switching", 12.95], ["off", 13.64]]}, {"s": 13.93, "e": 15.53, "text": "tiny naps, a split second each.", "words": [["tiny", 13.93], ["naps", 14.2], ["a", 14.47], ["split", 14.53], ["second", 14.87], ["each", 15.27]]}, {"s": 15.97, "e": 17.94, "text": "Their task: grab a sugar pellet.", "words": [["their", 15.97], ["task", 16.37], ["grab", 16.68], ["a", 17.0], ["sugar", 17.08], ["pellet", 17.47]]}, {"s": 18.35, "e": 22.1, "text": "When the movement patch dozed off right before a reach,", "words": [["when", 18.35], ["the", 18.68], ["movement", 18.93], ["patch", 19.6], ["dozed", 20.01], ["off", 20.43], ["right", 20.68], ["before", 21.1], ["a", 21.6], ["reach", 21.68]]}, {"s": 22.1, "e": 25.51, "text": "the rat's chance of success dropped by 37.5 percent.", "words": [["the", 22.1], ["rats", 22.34], ["chance", 22.68], ["of", 23.18], ["success", 23.34], ["dropped", 23.93], ["by", 24.51], ["375", 24.68], ["percent", 24.92]]}, {"s": 25.86, "e": 27.32, "text": "People have pushed it way further.", "words": [["people", 25.86], ["have", 26.17], ["pushed", 26.38], ["it", 26.7], ["way", 26.8], ["further", 26.96]]}, {"s": 27.79, "e": 33.0, "text": "In 1964, a seventeen-year-old stayed up 264 hours.", "words": [["in", 27.79], ["1964", 28.05], ["a", 28.59], ["seventeenyearold", 28.72], ["stayed", 30.86], ["up", 31.66], ["264", 31.93], ["hours", 32.33]]}, {"s": 33.39, "e": 34.28, "text": "Eleven days!", "words": [["eleven", 33.39], ["days", 33.92]]}, {"s": 34.63, "e": 37.79, "text": "Guinness stopped tracking the record in 1996.", "words": [["guinness", 34.63], ["stopped", 35.29], ["tracking", 35.88], ["the", 36.54], ["record", 36.79], ["in", 37.29], ["1996", 37.46]]}, {"s": 38.23, "e": 41.94, "text": "So on your longest night awake, how much of you was really awake?", "words": [["so", 38.23], ["on", 38.38], ["your", 38.52], ["longest", 38.81], ["night", 39.32], ["awake", 39.69], ["how", 40.05], ["much", 40.27], ["of", 40.56], ["you", 40.71], ["was", 40.92], ["really", 41.14], ["awake", 41.58]]}];
  function blobP(r, t, ph, amp = 0.035) {
    const p = new Path2D(), n = 64;
    for (let i = 0; i <= n; i++) {
      const a = i / n * TAU, rr = r * (1 + amp * (Math.sin(3 * a + t * 2.2 + ph) * 0.6 + Math.sin(5 * a - t * 1.7 + ph * 2) * 0.4));
      const x = Math.cos(a) * rr, y = Math.sin(a) * rr * 0.95;
      i ? p.lineTo(x, y) : p.moveTo(x, y);
    }
    p.closePath(); return p;
  }
  const BEATS = [
    { id: 'hook', s: 0, e: P_[0].e, on: 'FULL FRAME at 0 s: lavender night bedroom (window, crescent moon, star pattern); a finished chibi anime girl in mint star pajamas, half-lidded glossy eyes with eye bags, holding a cocoa mug, large and centred; a pink chibi brain mascot floats above her head with three dozing patches (closed eyes, zzz); "EYES OPEN, / BRAIN ZZZ?!" at full size; push-in, bob and rising zzz from frame 0; the patches nod off on "asleep", the girl\'s eyes snap wide on "awake"' },
    { id: 'lab', s: P_[1].s, e: P_[5].e, on: 'mint lab at night, one continuous shot: a chibi white rat with big eyes runs on the floor (speed lines), a wall clock reads 3 o\'clock, 2011 pops on its word, LATE tag; an oscilloscope screen with spiky neuron trace on "listened" (SINGLE NEURONS); on "patches" the camera pushes into the rat\'s head until its brain fills the frame: a grid of little neuron blobs with faces; random ones go grey with closed eyes and a "z" on "switching off" (OFF!), the trace goes flat in those moments; TINY NAPS / SPLIT SECOND tags' },
    { id: 'task', s: P_[6].s, e: P_[8].e, on: 'butter kitchen-lab: SUGAR TASK headline; the rat reaches its paw toward a glittery sugar pellet; a brain inset in the corner shows the MOVEMENT PATCH; on "dozed" that patch falls asleep (zzz), on "reach" the paw swipes and misses (swirl eyes, sweat drop, MISS!); on "37.5" a success meter drops and SUCCESS -37.5% slams in' },
    { id: 'record', s: P_[9].s, e: P_[11].e, on: 'peach stars, a jump back in time: 1964 pops on its word; a generic chibi teen (no likeness) stands wide-eyed with a coffee cup, a tear-off calendar flips day 1 -> 11 while an hour counter runs to 264 HOURS on "264"; 11 DAYS! with burst on "eleven"' },
    { id: 'retired', s: P_[12].s, e: P_[12].e, on: 'sky blue: a big chibi record book with a sleepy face; RECORD RETIRED stamp slams on "stopped", 1996 numeral on its word' },
    { id: 'end', s: P_[13].s, e: P_[13].e, on: 'loops back to the hook: lavender night, the same girl and brain, now more patches dozing; LONGEST NIGHT? then HOW AWAKE WERE YOU? headline; COMMENT! tag and confetti on the last "awake"' },
  ];
  const DURATION = P_[P_.length - 1].e + 1.0;

  // ---------- palette ----------
  const SKIN = '#ffe3d1', SKINS = '#f3bfa3', HAIR = '#5b5f9e', HAIRS = '#43467c', BAG = 'rgba(150,120,200,0.55)';
  const BR = '#ffb6c9', BRS = '#f08aa6', SLEEP = '#cfc8e6', SLEEPS = '#a89fc9';
  const hexOf = (arr) => '#' + arr.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const mixHex = (a, b, u) => hexOf(H.mix(a, b, H.clamp(u)));

  // crescent moon path
  function moonP(cx, cy, R) {
    const p = new Path2D();
    p.arc(cx, cy, R, Math.PI * 0.32, Math.PI * 1.68, false);
    p.arc(cx + R * 0.42, cy - R * 0.12, R * 0.82, Math.PI * 1.55, Math.PI * 0.45, true);
    p.closePath(); return p;
  }
  function moon(ctx, x, y, R, face = true) {
    cel(ctx, moonP(x, y, R), C.butter, C.butterS, -R * 0.06, -R * 0.06, 4);
    if (face) { eye(ctx, x - R * 0.48, y - R * 0.05, R * 0.1, R * 0.06, C.dark, 'blink'); blush(ctx, x - R * 0.55, y + R * 0.25, R * 0.12, R * 0.07); }
  }
  // night background: pastel base + star pattern + small moon in a corner
  function nightBg(ctx, t, th, seed, moonXY) {
    bg(ctx, W, HH, t, th, seed);
    if (moonXY) moon(ctx, moonXY[0], moonXY[1] + Math.sin(t * 1.4) * 6, 70);
  }
  function zzz(ctx, x, y, t, s = 1, ph = 0, col = C.lavD) {
    for (let i = 0; i < 3; i++) {
      const u = ((t * 0.55 + ph + i / 3) % 1), a = Math.sin(u * Math.PI);
      if (a < 0.05) continue;
      ctx.save(); ctx.globalAlpha = a; ctx.translate(x + u * 70 * s + Math.sin(u * 6 + i) * 10 * s, y - u * 150 * s);
      kText(ctx, 'z', 0, 0, (34 + i * 10) * s, { fill: C.white, line: col, outer: C.plum, ow: 0.12, lw: 0.2, shadow: false });
      ctx.restore();
    }
  }
  // half-lidded anime eye: glossy eye + a skin lid closing from the top (lid 0 = open, 1 = shut)
  function sleepyEye(ctx, x, y, rx, ry, iris, lid, side) {
    if (lid >= 0.98) { eye(ctx, x, y + ry * 0.2, rx, ry, iris, 'blink', side); return; }
    eye(ctx, x, y, rx, ry, iris, 'normal', side, [0, 0.4 * lid]);
    if (lid <= 0.01) return;
    ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx * 1.12, ry * 1.1, 0, 0, TAU); ctx.clip();
    const ly = y - ry * 1.1 + ry * 2.2 * lid * 0.62;
    ctx.fillStyle = SKIN; ctx.fillRect(x - rx * 1.3, y - ry * 1.4, rx * 2.6, ly - (y - ry * 1.4));
    ctx.restore();
    ctx.save(); ctx.strokeStyle = C.dark; ctx.lineCap = 'round'; ctx.lineWidth = rx * 0.24; ctx.beginPath();
    const hw = rx * Math.sqrt(Math.max(0.05, 1 - Math.pow((ly - y) / (ry * 1.1), 2))) * 1.08;
    ctx.moveTo(x - hw, ly + ry * 0.04); ctx.quadraticCurveTo(x, ly - ry * 0.12, x + hw, ly + ry * 0.04); ctx.stroke(); ctx.restore();
  }
  // chibi anime girl (bust) in star pajamas holding a mug. o: t, lid, shock, mouth
  function sleepyGirl(ctx, x, y, s, o = {}) {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 1.6) * 0.025);
    // back hair
    const bh = new Path2D(); bh.moveTo(-250, -40); bh.bezierCurveTo(-300, 220, -250, 330, -170, 360); bh.lineTo(170, 360); bh.bezierCurveTo(250, 330, 300, 220, 250, -40); bh.closePath();
    cel(ctx, bh, HAIR, HAIRS, -8, -8, 5);
    // body / pajamas
    const body = new Path2D(); body.moveTo(-230, 520); body.bezierCurveTo(-230, 330, -150, 250, 0, 250); body.bezierCurveTo(150, 250, 230, 330, 230, 520); body.closePath();
    cel(ctx, body, C.mint, C.mintS, -10, -10, 5);
    ctx.save(); ctx.clip(body); const r = H.rng(5); for (let i = 0; i < 14; i++) { ctx.fillStyle = C.butter; ctx.fill(starP(r.range(-220, 220), r.range(290, 510), 14, r() * 2)); } ctx.restore();
    // collar
    const col = new Path2D(); col.moveTo(-90, 262); col.quadraticCurveTo(-40, 330, 0, 290); col.quadraticCurveTo(40, 330, 90, 262); col.closePath(); cel(ctx, col, C.white, C.creamS, -3, -3, 4);
    // neck + face
    cel(ctx, rrP(-50, 190, 100, 80, 30), SKIN, SKINS, -4, -4, 4.5);
    const face = new Path2D(); face.ellipse(0, 0, 215, 200, 0, 0, TAU);
    cel(ctx, face, SKIN, SKINS, -12, -12, 5);
    // bangs + ahoge
    const fr = new Path2D(); fr.moveTo(-232, 40); fr.bezierCurveTo(-262, -300, 262, -300, 232, 40);
    fr.lineTo(196, -30); fr.lineTo(150, 10); fr.lineTo(100, -70); fr.lineTo(50, -20); fr.lineTo(0, -90); fr.lineTo(-50, -24); fr.lineTo(-104, -74); fr.lineTo(-150, 6); fr.lineTo(-196, -34); fr.closePath();
    cel(ctx, fr, HAIR, HAIRS, -8, -8, 5); shine(ctx, -90, -150, 50, 14, -0.25, 0.5); shine(ctx, 60, -168, 26, 9, 0.2, 0.45);
    ctx.save(); ctx.translate(10, -205); ctx.rotate(Math.sin(t * 3) * 0.15);
    const ah = new Path2D(); ah.moveTo(-12, 10); ah.bezierCurveTo(-30, -60, 50, -90, 40, -40); ah.bezierCurveTo(30, -60, 0, -40, 12, 10); ah.closePath(); cel(ctx, ah, HAIR, HAIRS, -3, -3, 4); ctx.restore();
    // eyes, bags, blush, mouth
    const lid = o.lid == null ? 0.45 : o.lid;
    if (o.shock) { eye(ctx, -82, 40, 50, 60, '#7b6fd9', 'shock', -1); eye(ctx, 82, 40, 50, 60, '#7b6fd9', 'shock', 1); }
    else { sleepyEye(ctx, -82, 40, 50, 60, '#7b6fd9', lid, -1); sleepyEye(ctx, 82, 40, 50, 60, '#7b6fd9', lid, 1); }
    ctx.save(); ctx.strokeStyle = BAG; ctx.lineWidth = 7; ctx.lineCap = 'round';
    [-82, 82].forEach((ex) => { ctx.beginPath(); ctx.arc(ex, 70, 52, Math.PI * 0.22, Math.PI * 0.78); ctx.stroke(); ctx.beginPath(); ctx.arc(ex, 78, 46, Math.PI * 0.3, Math.PI * 0.7); ctx.stroke(); });
    ctx.restore();
    blush(ctx, -140, 115, 30, 15); blush(ctx, 140, 115, 30, 15);
    mouth(ctx, 0, 140, 16, o.mouth || 'wobble');
    // hands + mug
    ctx.save(); ctx.translate(0, 400);
    const mug = rrP(-80, -70, 160, 150, 26); cel(ctx, mug, C.pink, C.pinkS, -6, -6, 5);
    ctx.save(); ctx.lineWidth = 22; ctx.strokeStyle = C.plum; ctx.beginPath(); ctx.arc(92, 4, 36, -1.2, 1.2); ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = C.pink; ctx.stroke(); ctx.restore();
    ctx.fillStyle = '#a0623d'; ctx.fill(ellP(0, -66, 70, 12)); heart(ctx, 0, 10, 28, C.pinkD);
    for (let i = 0; i < 2; i++) { const u = (t * 0.6 + i * 0.5) % 1; ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI) * 0.8; ctx.strokeStyle = C.white; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); const sx = -24 + i * 48; ctx.moveTo(sx, -90 - u * 60); ctx.bezierCurveTo(sx - 20, -120 - u * 60, sx + 20, -140 - u * 60, sx, -170 - u * 60); ctx.stroke(); ctx.restore(); }
    [-1, 1].forEach((sd) => cel(ctx, ellP(sd * 78, 20, 36, 40), SKIN, SKINS, -3, -3, 4.5));
    ctx.restore();
    ctx.restore();
  }
  // pink chibi brain mascot; patches: array of 0..1 sleepiness for its patch spots; o: t, eye, mouth, nightcap
  const PATCH_POS = [[-120, -40], [-40, -95], [55, -90], [130, -30], [-95, 50], [10, 10], [105, 60], [-30, 95]];
  function brainGuy(ctx, x, y, s, o = {}) {
    const t = o.t || 0, patches = o.patches || [];
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.sx || 1), s * (o.sy || 1)); ctx.rotate(Math.sin(t * 2) * 0.03);
    const lobes = [ellP(-95, -10, 120, 115), ellP(95, -10, 120, 115), ellP(0, -70, 140, 95), ellP(0, 60, 150, 85), ellP(-150, 50, 70, 60), ellP(150, 50, 70, 60)];
    union(ctx, lobes, BR, 5);
    ctx.save(); const cp = new Path2D(); lobes.forEach((l) => cp.addPath(l)); ctx.clip(cp); ctx.fillStyle = BRS; ctx.globalAlpha = 0.9;
    ctx.fill(ellP(60, 110, 230, 70)); ctx.fill(ellP(200, 40, 60, 140)); ctx.restore();
    // folds
    ctx.save(); ctx.strokeStyle = '#d9667f'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    [[[-190, -10], [-150, -60], [-110, -20], [-80, -80]], [[190, -10], [150, -60], [110, -20], [80, -80]], [[-60, -150], [-20, -110], [30, -150], [70, -120]], [[0, -150], [0, 140]]].forEach((pts) => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.quadraticCurveTo((pts[i - 1][0] + pts[i][0]) / 2 + 10, (pts[i - 1][1] + pts[i][1]) / 2 - 10, pts[i][0], pts[i][1]); ctx.stroke(); });
    ctx.restore();
    // dozing patches
    patches.forEach((z, i) => {
      if (z <= 0.01) return; const [px, py] = PATCH_POS[i % PATCH_POS.length];
      const pk = H.clamp(z * 1.4);
      ctx.save(); ctx.translate(px, py); ctx.scale(0.6 + 0.4 * pk, 0.6 + 0.4 * pk);
      const p = ellP(0, 0, 46, 36); cel(ctx, p, SLEEP, SLEEPS, -4, -4, 3.5);
      eye(ctx, -15, -2, 9, 7, C.dark, 'blink', -1); eye(ctx, 15, -2, 9, 7, C.dark, 'blink', 1);
      ctx.restore();
    });
    // face
    if (o.face !== false) {
      const ek = o.eye || 'normal';
      eye(ctx, -58, 20, 30, 38, '#e0507e', ek, -1, o.look || [0, 0]); eye(ctx, 58, 20, 30, 38, '#e0507e', ek, 1, o.look || [0, 0]);
      blush(ctx, -112, 70, 22, 12); blush(ctx, 112, 70, 22, 12); mouth(ctx, 0, 78, 14, o.mouth || 'w');
    }
    if (o.nightcap) {
      ctx.save(); ctx.translate(-70, -150); ctx.rotate(-0.35);
      const cap = new Path2D(); cap.moveTo(-80, 20); cap.quadraticCurveTo(-10, -150, 130, -110); cap.quadraticCurveTo(40, -70, 80, 20); cap.closePath();
      cel(ctx, cap, C.lav, C.lavS, -4, -4, 4.5); cel(ctx, rrP(-92, 8, 184, 34, 17), C.white, C.creamS, -3, -3, 4); cel(ctx, ellP(134, -112, 24, 24), C.white, C.creamS, -2, -2, 4);
      ctx.restore();
    }
    ctx.restore();
  }
  // chibi white rat. o: t, run (leg phase), reach (0..1 paw forward), eye, mouth, flip
  function ratGuy(ctx, x, y, s, o = {}) {
    const t = o.t || 0, run = o.run || 0, reach = o.reach || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
    // tail
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(-150, 60);
    ctx.bezierCurveTo(-260, 70 + Math.sin(t * 5) * 20, -260, -60, -330, -30 + Math.sin(t * 4) * 30); ctx.stroke(); ctx.strokeStyle = '#ffc0cf'; ctx.lineWidth = 16; ctx.stroke(); ctx.restore();
    // feet
    [-80, 70].forEach((fx, i) => { const k = Math.sin(run + i * Math.PI) * (run ? 18 : 0); cel(ctx, ellP(fx + k, 140, 40, 22), '#ffc0cf', '#f29ab0', -3, -3, 4); });
    // body
    const body = ellP(-20, 50, 170, 120, -0.05); cel(ctx, body, '#fbfaff', '#d9d6ea', -10, -10, 5);
    cel(ctx, ellP(20, 80, 80, 60), '#ffffff', '#ebe8f6', -4, -4, 0);
    // reaching arm
    ctx.save(); ctx.translate(110, 50); ctx.rotate(-0.6 + reach * 0.75); cel(ctx, rrP(-18, -12, 70 + reach * 80, 34, 17), '#fbfaff', '#d9d6ea', -3, -3, 4); cel(ctx, ellP(64 + reach * 80, 5, 24, 20), '#ffc0cf', '#f29ab0', -2, -2, 4); ctx.restore();
    // head
    ctx.save(); ctx.translate(120, -70);
    [[-90, -95], [70, -110]].forEach(([ex, ey]) => { cel(ctx, ellP(ex, ey, 72, 70), '#fbfaff', '#d9d6ea', -5, -5, 5); ctx.fillStyle = '#ffb3c6'; ctx.fill(ellP(ex + 4, ey + 4, 46, 44)); });
    const head = new Path2D(); head.ellipse(0, 0, 140, 118, 0, 0, TAU); cel(ctx, head, '#fbfaff', '#d9d6ea', -10, -10, 5);
    const ek = o.eye || 'normal';
    eye(ctx, -46, -6, 30, 38, '#e0507e', ek, -1, o.look || [0.3, 0]); eye(ctx, 46, -6, 30, 38, '#e0507e', ek, 1, o.look || [0.3, 0]);
    cel(ctx, ellP(118, 30, 22, 17), '#ff8fab', '#e86b8e', -2, -2, 4);
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 4; ctx.lineCap = 'round';
    [[-1, -10], [0, 4], [1, 18]].forEach(([k, dy]) => { ctx.beginPath(); ctx.moveTo(110, 36 + dy * 0.4); ctx.lineTo(200, 26 + dy + k * 12); ctx.stroke(); });
    ctx.restore();
    blush(ctx, -88, 44, 20, 11); blush(ctx, 78, 50, 20, 11); mouth(ctx, 30, 58, 11, o.mouth || 'w');
    if (o.sweat) sweat(ctx, -120, -60, 0.9);
    ctx.restore();
    ctx.restore();
  }
  // generic chibi teen (no likeness): short brown hair, striped tee, coffee cup. o: t, eye, mouth
  function teen(ctx, x, y, s, o = {}) {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 2.2) * 0.03);
    const body = new Path2D(); body.moveTo(-200, 470); body.bezierCurveTo(-200, 300, -130, 230, 0, 230); body.bezierCurveTo(130, 230, 200, 300, 200, 470); body.closePath();
    cel(ctx, body, C.sky, C.skyS, -8, -8, 5);
    ctx.save(); ctx.clip(body); ctx.fillStyle = C.white; for (let i = 0; i < 5; i++) ctx.fillRect(-220, 290 + i * 42, 440, 16); ctx.restore(); ol(ctx, body, 5);
    cel(ctx, rrP(-44, 170, 88, 80, 26), SKIN, SKINS, -4, -4, 4.5);
    cel(ctx, ellP(0, 0, 190, 178), SKIN, SKINS, -10, -10, 5);
    const hr = new Path2D(); hr.moveTo(-200, 30); hr.bezierCurveTo(-232, -268, 232, -268, 200, 30); hr.lineTo(160, -30); hr.lineTo(110, 0); hr.lineTo(70, -60); hr.lineTo(10, -30); hr.lineTo(-40, -70); hr.lineTo(-90, -20); hr.lineTo(-150, -50); hr.closePath();
    cel(ctx, hr, '#8a5a3c', '#66412a', -6, -6, 5); shine(ctx, -70, -130, 40, 11, -0.3, 0.5);
    const ek = o.eye || 'normal';
    if (ek === 'tired') { sleepyEye(ctx, -70, 36, 40, 48, '#4f9a6a', 0.5, -1); sleepyEye(ctx, 70, 36, 40, 48, '#4f9a6a', 0.5, 1); }
    else { eye(ctx, -70, 36, 40, 48, '#4f9a6a', ek, -1); eye(ctx, 70, 36, 40, 48, '#4f9a6a', ek, 1); }
    ctx.save(); ctx.strokeStyle = BAG; ctx.lineWidth = 7; ctx.lineCap = 'round'; [-70, 70].forEach((ex) => { ctx.beginPath(); ctx.arc(ex, 62, 42, Math.PI * 0.22, Math.PI * 0.78); ctx.stroke(); }); ctx.restore();
    blush(ctx, -120, 100, 24, 12); blush(ctx, 120, 100, 24, 12); mouth(ctx, 0, 118, 14, o.mouth || 'wobble');
    // coffee cup in hand
    ctx.save(); ctx.translate(150, 330); ctx.rotate(0.1);
    const cup = new Path2D(); cup.moveTo(-50, -70); cup.lineTo(50, -70); cup.lineTo(38, 70); cup.lineTo(-38, 70); cup.closePath(); cel(ctx, cup, C.cream, C.creamS, -4, -4, 4.5);
    cel(ctx, rrP(-44, -20, 88, 40, 8), C.brown, C.brownS, -2, -2, 3.5); cel(ctx, rrP(-58, -92, 116, 26, 10), C.white, C.creamS, -2, -2, 4);
    cel(ctx, ellP(-50, 30, 32, 36), SKIN, SKINS, -3, -3, 4.5);
    ctx.restore();
    ctx.restore();
  }
  function sugar(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 2) * 0.06);
    const top = new Path2D(); top.moveTo(-50, -40); top.lineTo(10, -70); top.lineTo(70, -40); top.lineTo(10, -10); top.closePath();
    const left = new Path2D(); left.moveTo(-50, -40); left.lineTo(10, -10); left.lineTo(10, 60); left.lineTo(-50, 30); left.closePath();
    const right = new Path2D(); right.moveTo(10, -10); right.lineTo(70, -40); right.lineTo(70, 30); right.lineTo(10, 60); right.closePath();
    cel(ctx, top, '#ffffff', '#f1eefa', 0, 0, 4); cel(ctx, left, '#f3f0ff', '#e3def5', 0, 0, 4); cel(ctx, right, '#e3def5', '#d3cdea', 0, 0, 4);
    eye(ctx, -24, 18, 8, 10, C.lavD, 'happy', -1); eye(ctx, -2, 26, 8, 10, C.lavD, 'happy', 1);
    ctx.restore();
    sparkle(ctx, x + 70 * s, y - 70 * s, 22 * (0.6 + 0.4 * Math.sin(t * 6)), C.butter, 0, 3);
    sparkle(ctx, x - 70 * s, y - 50 * s, 16 * (0.6 + 0.4 * Math.sin(t * 5 + 1)), C.white, 0, 3);
  }
  function wallClock(ctx, x, y, R, t) {
    cel(ctx, ellP(x, y, R, R), C.white, C.creamS, -5, -5, 5); ol(ctx, ellP(x, y, R * 0.86, R * 0.86), 2.5, C.lavS);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.fillStyle = C.plum; ctx.fill(ellP(x + Math.sin(a) * R * 0.72, y - Math.cos(a) * R * 0.72, 5, 5)); }
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineCap = 'round'; ctx.lineWidth = 10;
    const ha = 3 / 12 * TAU, ma = (t * 0.25) % TAU;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(ha) * R * 0.45, y - Math.cos(ha) * R * 0.45); ctx.stroke();
    ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(ma) * R * 0.68, y - Math.cos(ma) * R * 0.68); ctx.stroke(); ctx.restore();
    ctx.fillStyle = C.pinkD; ctx.fill(ellP(x, y, 9, 9));
  }
  // neuron trace screen; flat: function(xu) -> 0..1 how flat at that point
  function scope(ctx, x, y, w_, h_, t, flatAt) {
    cel(ctx, rrP(x - w_ / 2, y - h_ / 2, w_, h_, 34), C.lav, C.lavS, -6, -6, 5);
    const sx = x - w_ / 2 + 30, sy = y - h_ / 2 + 30, sw = w_ - 60, sh = h_ - 60;
    ctx.fillStyle = '#f7f4ff'; ctx.fill(rrP(sx, sy, sw, sh, 20)); ol(ctx, rrP(sx, sy, sw, sh, 20), 3.5);
    ctx.save(); ctx.beginPath(); ctx.rect(sx, sy, sw, sh); ctx.clip();
    ctx.strokeStyle = C.lavS; ctx.lineWidth = 2; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(sx + sw * i / 6, sy); ctx.lineTo(sx + sw * i / 6, sy + sh); ctx.stroke(); }
    ctx.strokeStyle = C.pinkD; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.beginPath();
    const r = H.rng(9); const spikes = Array.from({ length: 40 }, () => r());
    for (let i = 0; i <= 160; i++) {
      const u = i / 160, gx = u * 8 + t * 2.5, k = Math.floor(gx), f = gx - k, flat = flatAt ? flatAt(u) : 0;
      let v = Math.sin(gx * 9) * 0.06; if (spikes[k % 40] > 0.35 && f > 0.45 && f < 0.55) v = (f < 0.5 ? (f - 0.45) / 0.05 : (0.55 - f) / 0.05) * 0.85;
      v *= (1 - flat);
      const px = sx + u * sw, py = sy + sh * 0.6 - v * sh * 0.55; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.stroke(); ctx.restore();
  }
  function calendar(ctx, x, y, s, day, flip) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-130, -150, 260, 300, 28), C.white, C.creamS, -6, -6, 5);
    cel(ctx, rrP(-130, -150, 260, 80, [28, 28, 0, 0]), C.pinkD, '#e0604f', -3, -3, 5);
    [-60, 60].forEach((rx) => cel(ctx, rrP(rx - 12, -176, 24, 50, 12), C.lav, C.lavS, -2, -2, 4));
    ctx.fillStyle = C.white; ctx.font = `700 44px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('DAY', 0, -108);
    kText(ctx, String(day), 0, 80, 150, { fill: C.plum, line: C.white, shadow: false, lw: 0.0001 });
    if (flip > 0 && flip < 0.3 && day > 1) { ctx.save(); ctx.translate(0, -70); ctx.scale(1, Math.cos(flip / 0.3 * Math.PI / 2)); ctx.fillStyle = '#f7f1e6'; ctx.fill(rrP(-130, 0, 260, 220, [0, 0, 28, 28])); ol(ctx, rrP(-130, 0, 260, 220, [0, 0, 28, 28]), 4); kText(ctx, String(day - 1), 0, 150, 150, { fill: C.plum, line: C.white, shadow: false, lw: 0.0001 }); ctx.restore(); }
    ctx.restore();
  }
  function recordBook(ctx, x, y, s, t, sleepy) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 1.8) * 0.03);
    cel(ctx, rrP(-240, -300, 480, 600, 34), '#ffd27a', '#e9ad45', -8, -8, 5);
    cel(ctx, rrP(-250, -300, 60, 600, 24), '#e9ad45', '#c98a2b', -3, -3, 5);
    cel(ctx, rrP(-150, -230, 340, 110, 22), C.cream, C.creamS, -4, -4, 4);
    ctx.fillStyle = C.plum; ctx.font = `700 64px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('RECORDS', 20, -172);
    cel(ctx, starP(20, 200, 60), C.butter, C.butterS, -3, -3, 4);
    if (sleepy) { eye(ctx, -50, 20, 34, 30, C.dark, 'blink', -1); eye(ctx, 90, 20, 34, 30, C.dark, 'blink', 1); }
    else { eye(ctx, -50, 20, 34, 42, '#c98a2b', 'normal', -1); eye(ctx, 90, 20, 34, 42, '#c98a2b', 'normal', 1); }
    blush(ctx, -100, 80, 26, 13); blush(ctx, 140, 80, 26, 13); mouth(ctx, 20, 90, 14, sleepy ? 'o' : 'w');
    ctx.restore();
  }
  function meter(ctx, x, y, w_, h_, v, col) {
    cel(ctx, rrP(x - w_ / 2, y - h_ / 2, w_, h_, h_ / 2), C.white, C.creamS, -3, -3, 4.5);
    if (v > 0.01) { ctx.save(); ctx.clip(rrP(x - w_ / 2, y - h_ / 2, w_, h_, h_ / 2)); cel(ctx, rrP(x - w_ / 2 + 8, y - h_ / 2 + 8, (w_ - 16) * v, h_ - 16, (h_ - 16) / 2), col, H.rgba(H.mix(col, C.plum, 0.2)), -2, -2, 0); ctx.restore(); }
  }
  function bigX(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = C.plum; ctx.lineCap = 'round'; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(-70, -70); ctx.lineTo(70, 70); ctx.moveTo(70, -70); ctx.lineTo(-70, 70); ctx.stroke(); ctx.strokeStyle = C.red; ctx.lineWidth = 22; ctx.stroke(); ctx.restore(); }

  function stampOut(ctx, str, x, y, size, t, t0, t1, fill, rot = -0.06) {
    if (t < t0) return; let p = pop(t, t0, 1.3); const k = t1 != null ? popOut(t, t1) : 1; if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(p.sx * k, p.sy * k); tag(ctx, 0, 0, str, fill, 1, size); ctx.restore();
  }
  // ---------- scenes ----------
  const T = { lab: 3.1, task: 15.75, record: 25.65, retired: 34.45, end: 38.0 };
  const scenes = [
    // 0: hook: finished girl + brain at t = 0
    { s: 0, draw(ctx, t) {
      const as = w(0, 'asleep') - 0.15, aw = w(0, 'awake') - 0.15;
      const push = 1 + t * 0.025;
      ctx.save(); ctx.translate(540, 1100); ctx.scale(push, push); ctx.translate(-540, -1100);
      nightBg(ctx, t, { base: '#ddd6f7', dot: '#cdc4f2', acc: '#ffffff', kind: 'stars' }, 3, [880, 640]);
      speedLines(ctx, 540, 1200, t, 18, 520, 'rgba(255,255,255,0.6)');
      sleepyGirl(ctx, 540, 1240 + bob(t, 0, 6), 0.92, { t, lid: t > aw ? 0 : 0.5, shock: t > aw, mouth: t > aw ? 'O' : 'wobble' });
      const sq = squash(t, aw, 0.12);
      const pz = (i) => H.clamp(i < 3 ? 1 : (t - as) / 0.25 - (i - 3) * 0.4);
      brainGuy(ctx, 540, 770 + bob(t, 1.2, 9), 0.95, { t, patches: [0, 1, 2, 3, 4].map(pz), eye: t > aw ? 'shock' : 'normal', mouth: t > aw ? 'O' : 'w', nightcap: true, sx: sq[0], sy: sq[1] });
      zzz(ctx, 690, 640, t, 1.1, 0); zzz(ctx, 380, 700, t, 0.9, 0.5);
      ctx.restore();
      twinkles(ctx, W, HH, t, 4, 10, (x, y) => y < 560 || y > 1650);
      if (t > aw) { burst(ctx, 540, 1150, t, aw, 430); qmark(ctx, 860, 1060, 130, t, aw, 0, '!?'); }
      ctx.save(); ctx.translate(540, 285); ctx.rotate(Math.sin(t * 3) * 0.015);
      fitText(ctx, 'EYES OPEN,', 0, 0, 132, 960, { fill: C.white, line: C.lavD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
      ctx.save(); ctx.translate(540, 440); ctx.rotate(-0.04 + Math.sin(t * 4) * 0.02);
      fitText(ctx, 'BRAIN ZZZ?!', 0, 0, 150, 960, { fill: C.butter, line: C.pinkD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
    } },

    // 1: the lab, then push into the rat's brain (one continuous shot)
    { s: T.lab, draw(ctx, t) {
      const y11 = w(1, '2011') - 0.15, la = w(1, 'late') - 0.15, li = w(2, 'listened') - 0.15, si = w(2, 'single') - 0.15;
      const mv = w(3, 'moving') - 0.15, pa = w(4, 'patches') - 0.15, sw = w(4, 'switching') - 0.15, na = w(5, 'naps') - 0.15, sp = w(5, 'split') - 0.15;
      const zin = seg(t, pa - 0.6, pa + 0.5);
      // part A: lab (fades by zooming toward the rat's head)
      if (zin < 1) {
        const z = 1 + zin * 3.2, fx = 700, fy = 1270;
        ctx.save(); ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy);
        nightBg(ctx, t, { base: '#d7f2e6', dot: '#c2ead8', acc: '#ffffff', kind: 'hearts' }, 7, null);
        cel(ctx, rrP(-40, 1480, 1160, 600, 0), '#bfe3d2', '#a2d1bc', 0, -10, 5);
        wallClock(ctx, 840, 640, 120, t);
        if (t > li) { const p = pop(t, li, 1).s; ctx.save(); ctx.translate(320, 760); ctx.scale(p, p); ctx.translate(-320, -760); scope(ctx, 320, 760, 480, 300, t, null); ctx.restore(); }
        const runX = 540 + Math.sin(t * 1.3) * 120, running = t < mv + 0.8;
        ratGuy(ctx, runX - 120, 1300 + (running ? -Math.abs(Math.sin(t * 10)) * 18 : 0), 1.0, { t, run: running ? t * 14 : 0, flip: Math.cos(t * 1.3) < 0, eye: 'normal', mouth: 'smile' });
        if (running) speedLines(ctx, runX, 1300, t, 10, 330, 'rgba(255,255,255,0.7)');
        ctx.restore();
      }
      // part B: inside the rat's brain
      if (zin > 0) {
        ctx.save(); ctx.globalAlpha = H.clamp(zin * 1.6);
        nightBg(ctx, t, { base: '#ffe3ec', dot: '#ffd0de', acc: '#ffffff', kind: 'dots' }, 11, null);
        const zb = H.lerp(0.5, 1.0, zin) + seg(t, pa, T.task) * 0.08;
        ctx.save(); ctx.translate(540, 1120); ctx.scale(zb, zb);
        // brain outline (big)
        const lobes = [ellP(-200, -10, 260, 300), ellP(200, -10, 260, 300), ellP(0, -170, 300, 200), ellP(0, 190, 330, 170)];
        union(ctx, lobes, BR, 6);
        ctx.save(); const cp = new Path2D(); lobes.forEach((l) => cp.addPath(l)); ctx.clip(cp); ctx.fillStyle = BRS; ctx.fill(ellP(120, 330, 480, 140)); ctx.restore();
        // neuron blobs in a loose grid; random ones nap for short moments after "switching"
        const r = H.rng(21);
        for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) {
          const nx = -255 + i * 170 + (j % 2) * 40 + r.range(-15, 15), ny = -300 + j * 145 + r.range(-12, 12), ph = r() * 10, per = r.range(1.3, 2.4);
          let nap = 0;
          if (t > sw) { const u = ((t - sw) + ph) % per; nap = u < 0.55 ? Math.sin(u / 0.55 * Math.PI) : 0; if (i === 1 && j === 2 && t - sw < 1.2) nap = 1; }
          const b = blobP(54, t, ph, 0.05);
          ctx.save(); ctx.translate(nx, ny + bob(t, ph, 3));
          cel(ctx, b, mixHex('#ffffff', SLEEP, nap > 0.3 ? 1 : 0), mixHex('#ffd9e4', SLEEPS, nap > 0.3 ? 1 : 0), -5, -5, 4);
          if (nap > 0.3) { eye(ctx, -18, -2, 11, 8, C.dark, 'blink', -1); eye(ctx, 18, -2, 11, 8, C.dark, 'blink', 1); }
          else { eye(ctx, -18, -4, 11, 14, '#e0507e', 'normal', -1); eye(ctx, 18, -4, 11, 14, '#e0507e', 'normal', 1); mouth(ctx, 0, 22, 7, 'w'); }
          ctx.restore();
          if (nap > 0.3) zzz(ctx, nx + 30, ny - 30, t, 0.6, ph);
        }
        ctx.restore();
        ctx.restore();
        // the scope comes along as an inset with flat stretches
        if (t > sw) { const p = pop(t, sw, 1).s; ctx.save(); ctx.translate(540, 1580); ctx.scale(p * 0.85, p * 0.85); ctx.translate(-540, -1580);
          scope(ctx, 540, 1580, 560, 220, t, (u) => { const g = ((u * 8 + t * 2.5) % 5); return g > 3.2 && g < 4.2 ? 1 : 0; }); ctx.restore(); }
      }
      twinkles(ctx, W, HH, t, 13, 8, (x, y) => y < 560 || y > 1650);
      if (zin < 0.5) {
        numPop(ctx, '2011', 270, 1040, 150, t, y11, { line: C.mintD, rot: -0.06 });
        stampOut(ctx, 'UP LATE', 840, 830, 64, t, la, pa - 0.5, C.butter, 0.05);
        stampOut(ctx, 'SINGLE NEURONS', 540, 520, 62, t, si, pa - 0.5, C.lav, -0.03);
      }
      if (zin < 0.5) headline(ctx, t, [['RAT LAB', T.lab + 0.1, 140, C.mintD]], 320);
      else headline(ctx, t, [['NEURONS', pa + 0.1, 140, C.pinkD], ['OFF!', sw + 0.2, 170, C.lavD], ['TINY NAPS', na, 140, C.lavD]], 320);
      stampOut(ctx, 'SPLIT SECOND', 540, 490, 60, t, sp, null, C.butter, 0.04);
    } },

    // 2: the sugar task
    { s: T.task, draw(ctx, t) {
      const gr = w(6, 'grab') - 0.15, su = w(6, 'sugar') - 0.15, mo = w(7, 'movement') - 0.15, dz = w(7, 'dozed') - 0.15, re = w(7, 'reach') - 0.15;
      const ch = w(8, 'chance') - 0.15, n3 = w(8, '375') - 0.15;
      bg(ctx, W, HH, t, { base: '#fff1c4', dot: '#ffe59a', acc: '#ffffff', kind: 'stars' }, 15);
      cel(ctx, rrP(-40, 1440, 1160, 600, 0), '#f6d78c', '#e8c070', 0, -10, 5);
      const reach = t < re ? seg(t, gr, gr + 0.6) * 0.5 : H.clamp(0.5 + (t - re) / 0.18) * (t < re + 0.9 ? 1 : 0.4);
      const miss = t > re + 0.1;
      ratGuy(ctx, 360, 1250, 0.95, { t, reach, eye: miss && t < n3 + 0.6 ? 'swirl' : (t > dz ? 'normal' : 'normal'), mouth: miss ? 'wobble' : 'w', sweat: miss });
      sugar(ctx, 800, miss ? 1190 + Math.min(1, (t - re) * 3) * 30 : 1180, 1.2, t);
      if (miss && t < re + 0.6) impactLines(ctx, 760, 1180, 70, t, re + 0.1, 8);
      // brain inset with the movement patch
      if (t > mo - 0.2) {
        const p = pop(t, mo - 0.2, 1).s;
        ctx.save(); ctx.translate(780, 780); ctx.scale(p, p);
        cel(ctx, ellP(0, 0, 190, 170), C.white, C.creamS, -5, -5, 5);
        brainGuy(ctx, 0, 10, 0.55, { t, face: false, patches: [0, t > dz ? 1 : 0] });
        if (t <= dz) { ctx.save(); ctx.strokeStyle = C.mintD; ctx.lineWidth = 8; ctx.setLineDash([14, 10]); ctx.stroke(ellP(-22, -42, 44, 36)); ctx.restore(); }
        ctx.restore();
        if (t > dz) zzz(ctx, 790, 700, t, 0.8, 0.2);
        stampOut(ctx, 'MOVEMENT PATCH', 780, 1010, 46, t, mo, null, C.mint, 0.03);
      }
      // success meter
      if (t > ch) {
        const v = H.lerp(0.8, 0.5, seg(t, n3, n3 + 0.5));
        const p = pop(t, ch, 1).s; ctx.save(); ctx.translate(540, 1600); ctx.scale(p, p); ctx.translate(-540, -1600);
        meter(ctx, 540, 1600, 700, 70, v, t > n3 ? C.pinkD : C.mintD); ctx.restore();
      }
      twinkles(ctx, W, HH, t, 33, 8, (x, y) => y < 560 || y > 1650);
      if (t < ch) headline(ctx, t, [['SUGAR TASK', T.task + 0.1, 140, C.butterD], ['ZZZ...', dz, 160, C.lavD], ['MISS!', re + 0.1, 180, C.pinkD]], 320);
      else headline(ctx, t, [['SUCCESS', ch, 140, C.mintD]], 300);
      if (t > n3) { numPop(ctx, '−37.5%', 540, 500, 170, t, n3, { line: C.pinkD, fill: C.butter, rot: -0.04 }); burst(ctx, 540, 460, t, n3, 380); }
      if (t > su && t < re) stampOut(ctx, 'SUGAR!', 820, 1040, 56, t, su, re, C.pink, 0.05);
    } },

    // 3: 1964, eleven days awake
    { s: T.record, draw(ctx, t) {
      const pu = w(9, 'pushed') - 0.15, y64 = w(10, '1964') - 0.15, sy = w(10, 'seventeenyearold') - 0.15, h264 = w(10, '264') - 0.15, el = w(11, 'eleven') - 0.15;
      const z = 1.06 - seg(t, T.record, T.retired) * 0.06;
      ctx.save(); ctx.translate(540, 1100); ctx.scale(z, z); ctx.translate(-540, -1100);
      bg(ctx, W, HH, t, { base: '#ffe3cf', dot: '#ffd2b4', acc: '#ffffff', kind: 'stars' }, 25);
      speedLines(ctx, 420, 1150, t, 14, 480, 'rgba(255,255,255,0.6)');
      teen(ctx, 360, 1130, 0.95, { t, eye: t > el ? 'shock' : (t > sy ? 'tired' : 'normal'), mouth: t > el ? 'O' : 'wobble' });
      // calendar flips 1 -> 11 between "stayed" and "eleven"
      const cu = seg(t, sy + 0.3, el), day = Math.max(1, Math.min(11, 1 + Math.floor(cu * 10.999))), fl = (cu * 10.999) % 1;
      if (t > sy) { const p = pop(t, sy, 1).s; ctx.save(); ctx.translate(820, 1150); ctx.scale(p, p); ctx.translate(-820, -1150); calendar(ctx, 820, 1150, 0.95, day, cu < 1 ? fl : 0); ctx.restore(); }
      ctx.restore();
      twinkles(ctx, W, HH, t, 43, 8, (x, y) => y < 560 || y > 1650);
      headline(ctx, t, [['WAY FURTHER', pu, 130, C.pinkD], ['1964', y64, 170, C.skyD]], 320);
      if (t > h264) { const hrs = Math.round(H.lerp(0, 264, H.ease.out(H.clamp((t - h264) / 0.8)))); numPop(ctx, hrs + ' HOURS', 540, 1610, 120, t, h264, { line: C.skyD, rot: -0.03 }); }
      if (t > el) { stampOut(ctx, '11 DAYS!', 820, 900, 72, t, el, null, C.butter, 0.06); burst(ctx, 820, 1150, t, el, 360); }
      if (t > sy && t < h264) stampOut(ctx, 'AGE 17', 540, 500, 64, t, sy, h264, C.mint, -0.04);
    } },

    // 4: the record is retired
    { s: T.retired, draw(ctx, t) {
      const st = w(12, 'stopped') - 0.15, y96 = w(12, '1996') - 0.15;
      bg(ctx, W, HH, t, { base: '#d6ecfb', dot: '#c0e1f8', acc: '#ffffff', kind: 'hearts' }, 29);
      const sq = squash(t, st, 0.12);
      ctx.save(); ctx.translate(540, 1150); ctx.scale(sq[0], sq[1]); ctx.translate(-540, -1150);
      recordBook(ctx, 540, 1150, 1.0, t, t > st);
      ctx.restore();
      if (t > st) zzz(ctx, 700, 840, t, 1.0, 0.3);
      twinkles(ctx, W, HH, t, 53, 8, (x, y) => y < 560 || y > 1650);
      headline(ctx, t, [['THE RECORD', T.retired + 0.1, 140, C.skyD]], 320);
      if (t > st) { stampTag(ctx, 'RETIRED', 560, 1390, 90, t, st, C.pink, -0.12); impactLines(ctx, 560, 1390, 200, t, st, 10); }
      numPop(ctx, '1996', 540, 520, 160, t, y96, { line: C.pinkD, rot: 0.04 });
      if (t > y96) stampOut(ctx, 'TOO HARMFUL', 540, 690, 60, t, y96 + 0.3, null, C.butter, 0.03);
    } },

    // 5: loop back to the hook
    { s: T.end, draw(ctx, t) {
      const lo = w(13, 'longest') - 0.15, ho = w(13, 'how') - 0.15, aw2 = w(13, 'awake', 2) - 0.15;
      const push = 1.08 - seg(t, T.end, DURATION) * 0.06;
      ctx.save(); ctx.translate(540, 1100); ctx.scale(push, push); ctx.translate(-540, -1100);
      nightBg(ctx, t, { base: '#cfc6f2', dot: '#bfb4ec', acc: '#ffffff', kind: 'stars' }, 31, [180, 620]);
      speedLines(ctx, 540, 1200, t, 16, 520, 'rgba(255,255,255,0.55)');
      sleepyGirl(ctx, 540, 1240 + bob(t, 0, 6), 0.92, { t, lid: t > aw2 ? 0.1 : 0.6, mouth: t > aw2 ? 'smile' : 'wobble' });
      const nz = 2 + Math.floor(seg(t, T.end, ho) * 6);
      brainGuy(ctx, 540, 770 + bob(t, 1.2, 9), 0.95, { t, patches: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (i < nz ? 1 : 0)), eye: t > aw2 ? 'happy' : 'normal', mouth: t > aw2 ? 'smile' : 'w', nightcap: true });
      zzz(ctx, 690, 640, t, 1.1, 0); zzz(ctx, 380, 700, t, 0.9, 0.5);
      ctx.restore();
      twinkles(ctx, W, HH, t, 61, 10, (x, y) => y < 560 || y > 1650);
      headline(ctx, t, [['LONGEST NIGHT?', T.end + 0.1, 130, C.lavD], ['HOW AWAKE', ho, 140, C.skyD], ['WERE YOU?', aw2 - 0.4, 150, C.pinkD]], 330);
      stampOut(ctx, 'COMMENT!', 540, 1620, 64, t, aw2, null, C.mint, 0);
      if (t > aw2) confetti(ctx, t, aw2, 540, 900, 30, 91);
    } },
  ];

  const CUTS = scenes.slice(1).map((sc, i) => ({ t: sc.s, shape: ['moon', 'star', 'heart', 'star', 'moon'][i] }));
  const CUTW = 0.4;
  // moon / star / heart iris wipe with a thick candy rim
  function wipe2(ctx, W_, H_, u, shape, cx, cy, drawB) {
    if (shape !== 'moon') return wipe(ctx, W_, H_, u, shape, cx, cy, drawB);
    const e = u * u * (3 - 2 * u), p = moonP(cx, cy, 2100 * e * e + 4);
    ctx.save(); ctx.clip(p); drawB(); ctx.restore();
    ctx.save(); ctx.lineJoin = 'round'; ctx.strokeStyle = C.plum; ctx.lineWidth = 34; ctx.stroke(p); ctx.strokeStyle = C.butter; ctx.lineWidth = 24; ctx.stroke(p);
    ctx.strokeStyle = C.white; ctx.lineWidth = 6; ctx.globalAlpha = 0.8; ctx.stroke(p); ctx.restore();
  }

  function explainer(ctx, W_, H_, t0) {
    const t = q15(t0);
    let i = 0; for (let j = 0; j < CUTS.length; j++) if (t >= CUTS[j].t - CUTW / 2) i = j + 1;
    const c = CUTS[i - 1];
    if (c && t < c.t + CUTW / 2) {
      const u = (t - (c.t - CUTW / 2)) / CUTW;
      scenes[i - 1].draw(ctx, t);
      wipe2(ctx, W_, H_, u, c.shape, 540, 1050, () => scenes[i].draw(ctx, t));
    } else scenes[i].draw(ctx, t);
  }
  function thumbnail(ctx) { scenes[0].draw(ctx, 1.0); }

  function scoreSound(k) {
    const pop_ = (at, f = 700, g = 0.6, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const big_ = (at, f = 'E6') => { k.play('ding', at, { f, gain: 0.35 }); pop_(at, 900, 0.8, 0, false); };
    const boing = (at, g = 0.14) => k.tone(at, { f: [[0, 300], [0.25, 900]], type: 'triangle', dur: 0.26, gain: g, a: 0.005, minor: true });
    const snore = (at) => k.tone(at, { f: [[0, 180], [0.5, 120]], type: 'sine', dur: 0.5, gain: 0.07, a: 0.1, minor: true });
    CUTS.forEach((c) => { k.noise(c.t - 0.2, { dur: 0.38, color: 'pink', filter: 'bandpass', f: [[0, 500], [0.38, 2400]], q: 0.9, gain: 0.24, a: 0.07 }); k.play('sparkle', c.t, { n: 4, gain: 0.32 }); });
    // hook
    k.play('whoosh', 0.02, { dur: 0.9, gain: 0.22 }); pop_(0.06, 650, 0.6, 0, false); k.play('sparkle', 0.1, { n: 5, gain: 0.35 });
    snore(w(0, 'asleep') - 0.15); boing(w(0, 'asleep'), 0.12);
    big_(w(0, 'awake') - 0.15, 'G5'); k.play('error', w(0, 'awake') + 0.05, { f: 'C5', gain: 0.12 });
    // lab
    big_(w(1, '2011') - 0.15, 'E6'); for (let i = 0; i < 6; i++) k.play('tick', w(1, 'late') - 0.15 + i * 0.25, { gain: 0.18, minor: true });
    pop_(w(2, 'listened') - 0.15, 800, 0.5, -0.3, false);
    for (let i = 0; i < 10; i++) k.tone(w(2, 'single') - 0.15 + i * 0.18, { f: 1500, type: 'square', dur: 0.03, gain: 0.04, minor: true });
    for (let i = 0; i < 8; i++) k.play('tick', w(3, 'up') - 0.15 + i * 0.1, { gain: 0.15, minor: true });
    k.play('whoosh', w(4, 'patches') - 0.6, { dur: 0.9, gain: 0.3 }); pop_(w(4, 'neurons') - 0.15, 900, 0.6, 0, false);
    k.play('error', w(4, 'switching') - 0.1, { f: 'A4', gain: 0.14 }); for (let i = 0; i < 5; i++) snore(w(4, 'off') + i * 0.45);
    pop_(w(5, 'naps') - 0.15, 700, 0.6, 0, false); pop_(w(5, 'split') - 0.15, 1000, 0.5, 0.2, false);
    // task
    pop_(w(6, 'task') - 0.15, 700, 0.5, 0, false); k.play('sparkle', w(6, 'sugar') - 0.15, { n: 5, gain: 0.35 });
    pop_(w(7, 'movement') - 0.15, 800, 0.5, 0.3, false); snore(w(7, 'dozed') - 0.15); boing(w(7, 'dozed') - 0.1, 0.12);
    k.play('swish', w(7, 'reach') - 0.15, { gain: 0.3 }); k.play('error', w(7, 'reach') + 0.05, { f: 'C4', gain: 0.18 });
    pop_(w(8, 'chance') - 0.15, 700, 0.5, 0, false); k.tone(w(8, '375') - 0.15, { f: [[0, 800], [0.5, 300]], type: 'triangle', dur: 0.5, gain: 0.1 }); big_(w(8, '375'), 'C5');
    // record
    k.play('whoosh', w(9, 'pushed') - 0.3, { dur: 0.6, gain: 0.25 }); big_(w(10, '1964') - 0.15, 'E6');
    for (let i = 0; i < 10; i++) k.noise(w(10, 'stayed') + i * ((w(11, 'eleven') - w(10, 'stayed')) / 10), { dur: 0.08, color: 'white', filter: 'highpass', f: 2500, gain: 0.07, minor: true });
    for (let i = 0; i < 8; i++) k.play('tick', w(10, '264') - 0.15 + i * 0.1, { gain: 0.2, minor: true });
    k.play('success', w(11, 'eleven') - 0.1, { f: 'E6', gain: 0.4 }); k.play('sparkle', w(11, 'days'), { n: 6, gain: 0.4 });
    // retired
    pop_(w(12, 'guinness') - 0.15, 650, 0.5, 0, false); k.play('slap', w(12, 'stopped') - 0.15, { gain: 0.35 }); big_(w(12, '1996') - 0.15, 'G5');
    // end
    k.play('swish', w(13, 'so') - 0.15, { gain: 0.25 }); pop_(w(13, 'how') - 0.15, 800, 0.5, 0.3, false);
    k.play('success', w(13, 'awake', 2) - 0.1, { f: 'C6', gain: 0.5 }); k.play('sparkle', w(13, 'awake', 2), { n: 8, gain: 0.6 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
