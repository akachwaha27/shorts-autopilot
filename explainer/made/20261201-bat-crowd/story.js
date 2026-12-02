(function () {
  // ---------- Kawaii anime bat valley: clean plum outlines, one cel-shadow tone, glossy anime eyes; chibi greater mouse-tailed bats; sunset peach valley / mint echo room / apricot cave mouth / sage field / lilac sky / candy wave lab / blue-hour road / dawn palettes ----------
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

  const P_ = [{"s":0.25,"e":1.57,"text":"Your sonar would fail here.","words":[["your",0.25],["sonar",0.49],["would",0.79],["fail",1.09],["here",1.33]]},{"s":1.92,"e":4.7,"text":"Ninety-four percent of these bats' calls get jammed.","words":[["ninetyfour",1.92],["percent",2.58],["of",3.05],["these",3.18],["bats",3.51],["calls",3.78],["get",4.11],["jammed",4.3]]},{"s":5.13,"e":6.3,"text":"So why don't they crash?","words":[["so",5.13],["why",5.26],["dont",5.45],["they",5.71],["crash",5.97]]},{"s":6.78,"e":8.16,"text":"A bat sees by shouting.","words":[["a",6.78],["bat",6.86],["sees",7.09],["by",7.4],["shouting",7.55]]},{"s":8.58,"e":10.76,"text":"It squeaks, then listens for the echo.","words":[["it",8.58],["squeaks",8.73],["then",9.24],["listens",9.53],["for",10.04],["the",10.25],["echo",10.47]]},{"s":11.19,"e":12.98,"text":"Picture thousands leaving one cave,","words":[["picture",11.19],["thousands",11.6],["leaving",12.14],["one",12.56],["cave",12.74]]},{"s":13.37,"e":14.59,"text":"all shouting at once.","words":[["all",13.37],["shouting",13.58],["at",14.16],["once",14.3]]},{"s":14.94,"e":18.57,"text":"Scientists in Israel put tiny trackers and microphones","words":[["scientists",14.94],["in",15.71],["israel",15.86],["put",16.33],["tiny",16.56],["trackers",16.87],["and",17.49],["microphones",17.72]]},{"s":18.84,"e":21.24,"text":"on greater mouse-tailed bats to find out.","words":[["on",18.84],["greater",18.98],["mousetailed",19.49],["bats",20.3],["to",20.59],["find",20.73],["out",21.02]]},{"s":21.66,"e":23.62,"text":"Within five seconds of leaving the cave,","words":[["within",21.66],["five",22.02],["seconds",22.26],["of",22.67],["leaving",22.79],["the",23.21],["cave",23.39]]},{"s":24.03,"e":26.01,"text":"the bats spread out from the packed middle.","words":[["the",24.03],["bats",24.2],["spread",24.43],["out",24.77],["from",24.94],["the",25.16],["packed",25.33],["middle",25.67]]},{"s":26.36,"e":27.51,"text":"And they changed their calls:","words":[["and",26.36],["they",26.5],["changed",26.7],["their",27.03],["calls",27.27]]},{"s":27.9,"e":29.9,"text":"shorter, quieter, and higher pitched.","words":[["shorter",27.9],["quieter",28.37],["and",28.84],["higher",29.04],["pitched",29.44]]},{"s":30.28,"e":32.29,"text":"Each bat mostly hears the one in front.","words":[["each",30.28],["bat",30.54],["mostly",30.74],["hears",31.13],["the",31.45],["one",31.65],["in",31.84],["front",31.97]]},{"s":32.74,"e":35.5,"text":"It's like driving by watching just the car ahead.","words":[["its",32.74],["like",32.95],["driving",33.23],["by",33.73],["watching",33.87],["just",34.44],["the",34.72],["car",34.93],["ahead",35.14]]},{"s":35.89,"e":37.63,"text":"So if you flew blind in a crowd,","words":[["so",35.89],["if",36.03],["you",36.18],["flew",36.39],["blind",36.68],["in",37.05],["a",37.19],["crowd",37.26]]},{"s":38.06,"e":38.89,"text":"who would you follow?","words":[["who",38.06],["would",38.2],["you",38.45],["follow",38.6]]}];
  const BEATS = [
    { id: 'hook', s: 0, e: P_[2].e, on: 'FULL FRAME at 0 s: sunset valley, cave mouth, big finished chibi bat centered with wings spread, shouting sound arcs, mini-bat swarm with crossed arcs + red jam zigzags; "BLIND / RUSH HOUR" text; 94% + CALLS JAMMED tag on "ninety-four"; swirl eyes + "?!" on "crash"' },
    { id: 'echo', s: P_[3].s, e: P_[4].e, on: 'mint polka room: bat left, cute moth right; SOUND = SIGHT headline; pink squeak arcs fly out on "squeaks", blue echo arcs bounce back on "echo"; tags SQUEAK / ECHO' },
    { id: 'crowd', s: P_[5].s, e: P_[6].e, on: 'apricot cave mouth: stream of mini bats pours out on "thousands"; ONE CAVE on "cave"; arcs everywhere + jam zigzags on "shouting"; ALL AT ONCE + swirl-eyed bat on "once"' },
    { id: 'study', s: P_[7].s, e: P_[8].e, on: 'sage Hula Valley: HULA VALLEY, ISRAEL on "Israel"; tracker backpack pops on "trackers", mic on "microphones"; long tail ring + MOUSE TAIL tag and species headline on "mouse-tailed"' },
    { id: 'spread', s: P_[9].s, e: P_[10].e, on: 'lilac dusk over the cave: packed ball of bats with jam marks, stopwatch 0->5 s on "five"; formation fans out on "spread", jam marks fade; PACKED MIDDLE ring on "packed"' },
    { id: 'calls', s: P_[11].s, e: P_[12].e, on: 'candy wave lab: bat emits one wave; NEW CALLS on "calls"; wave shortens on "shorter", shrinks on "quieter", tightens on "higher"; tags stack' },
    { id: 'front', s: P_[13].s, e: P_[13].e, on: 'blue-hour sky: diagonal line of bats, each beam narrows onto the bat ahead on "one"/"front"' },
    { id: 'cars', s: P_[14].s, e: P_[14].e, on: 'blue-hour road: three anime cars, headlight beams on the car ahead; LIKE TRAFFIC on "driving"; WATCH THIS ONE on "ahead"' },
    { id: 'end', s: P_[15].s, e: P_[16].e, on: 'dawn valley: hook bat in a sleep mask on "blind"; mask pops off, WHO DO YOU FOLLOW? on "who"; COMMENT! + confetti on "follow" (loops to the hook)' },
  ];
  const DURATION = P_[P_.length - 1].e + 1.0;

  // ---------- palette ----------
  const BT = { fur: '#a98a7c', furS: '#866659', belly: '#efd9c6', bellyS: '#d6b9a0', mem: '#bba6cf', memS: '#9580ad', ear: '#ffc2cf', nose: '#e88aa0', iris: '#c8642e' };
  const SKY = {
    sunset: { top: '#8f86c9', mid: '#f2a6b4', hor: '#ffd6a6', hill1: '#c99bb8', hill2: '#a77ea4', rock: '#b9897a', rockS: '#946a5d', sun: true },
    apricot: { top: '#e98c8c', mid: '#ffb98f', hor: '#ffe3b3', hill1: '#e7a98f', hill2: '#c98877', rock: '#c48f74', rockS: '#9e6d55', sun: true },
    sage: { top: '#a9cbe0', mid: '#d6e8d2', hor: '#f4f0cf', hill1: '#a9cf9f', hill2: '#86b183', rock: '#b8a07f', rockS: '#94805f', sun: false, lake: true },
    lilac: { top: '#6c68b0', mid: '#b49cd6', hor: '#f3c3d6', hill1: '#9b84bf', hill2: '#7b67a3', rock: '#a08099', rockS: '#7e6079', sun: false, stars: true },
    blue: { top: '#4f6fb5', mid: '#8fa6dc', hor: '#d9cfee', hill1: '#7d8fc4', hill2: '#5f70a6', rock: '#8e89b0', rockS: '#6d6890', sun: false, stars: true },
    dawn: { top: '#a8c4ee', mid: '#f7c8d4', hor: '#fff0c4', hill1: '#b7d3b0', hill2: '#93b88f', rock: '#c9a88c', rockS: '#a5856b', sun: true },
  };

  function sky(ctx, t, pal, seed, hor = 1250) {
    const g = ctx.createLinearGradient(0, 0, 0, hor); g.addColorStop(0, pal.top); g.addColorStop(0.62, pal.mid); g.addColorStop(1, pal.hor);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    const r = H.rng(seed);
    if (pal.stars) for (let i = 0; i < 22; i++) { const x = r.range(30, W - 30), y = r.range(170, 900), R = r.range(5, 11), k = 0.55 + 0.45 * Math.sin(t * r.range(2, 4) + i); sparkle(ctx, x, y, R * k, i % 4 ? '#fff6dc' : C.butter, 0, 0); }
    if (pal.sun) { cel(ctx, ellP(780, hor - 120, 130, 130), '#fff3c4', '#ffd38a', -12, -12, 5); }
    ctx.save(); ctx.globalAlpha = 0.45; ctx.fillStyle = C.white;
    for (let i = 0; i < 3; i++) { const x = ((r.range(0, W + 300) + t * 12) % (W + 300)) - 150; ctx.fill(cloudP(x, r.range(560, hor - 260), r.range(0.9, 1.5))); }
    ctx.restore();
  }
  // rounded pastel hills with outline
  function hills(ctx, t, pal, y0, seed) {
    const r = H.rng(seed);
    [[pal.hill1, y0 - 80, 0.8], [pal.hill2, y0, 1]].forEach(([col, yy, k], j) => {
      const p = new Path2D(); p.moveTo(-50, HH + 50); p.lineTo(-50, yy);
      for (let x = -50; x <= W + 150; x += 200) { const h = r.range(40, 140) * k; p.quadraticCurveTo(x + 100, yy - h, x + 200, yy); }
      p.lineTo(W + 150, HH + 50); p.closePath(); cel(ctx, p, col, H.rgba(H.mix(col, C.plum, 0.18)), -10, -10, 5);
    });
  }
  // cliff with a cave mouth
  function cliff(ctx, pal, cx, cy, s) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    const rock = new Path2D(); rock.moveTo(-620, 400); rock.lineTo(-560, -60); rock.quadraticCurveTo(-420, -260, -200, -250); rock.quadraticCurveTo(0, -330, 230, -240); rock.quadraticCurveTo(470, -220, 600, -20); rock.lineTo(640, 400); rock.closePath();
    cel(ctx, rock, pal.rock, pal.rockS, -16, -16, 5.5);
    ctx.save(); ctx.clip(rock); ctx.strokeStyle = H.rgba(H.mix(pal.rockS, C.plum, 0.2)); ctx.lineWidth = 6; ctx.lineCap = 'round';
    [[-420, -120, -330, -40], [300, -150, 400, -60], [-300, 160, -200, 220], [380, 160, 470, 120]].forEach(([a, b, c, d]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2, b - 30, c, d); ctx.stroke(); });
    ctx.restore();
    const mouthP = new Path2D(); mouthP.moveTo(-190, 400); mouthP.lineTo(-190, 40); mouthP.quadraticCurveTo(-180, -150, 0, -160); mouthP.quadraticCurveTo(180, -150, 190, 40); mouthP.lineTo(190, 400); mouthP.closePath();
    ctx.fillStyle = '#3b2a3f'; ctx.fill(mouthP); ctx.save(); ctx.clip(mouthP); ctx.fillStyle = '#2a1d30'; ctx.fill(ellP(30, 120, 150, 220)); ctx.restore(); ol(ctx, mouthP, 5.5);
    ctx.restore();
  }

  // ---------- chibi greater mouse-tailed bat (front view) ----------
  function wingP() {
    const p = new Path2D(), F = [[300, -120], [292, 6], [210, 82], [70, 96]];
    p.moveTo(46, -46); p.quadraticCurveTo(150, -175, F[0][0], F[0][1]);
    for (let i = 1; i < F.length; i++) { const a = F[i - 1], b = F[i], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; p.quadraticCurveTo(H.lerp(m[0], 120, 0.38), H.lerp(m[1], -10, 0.38), b[0], b[1]); }
    p.lineTo(40, 60); p.closePath(); return p;
  }
  const WINGP = wingP();
  function bat(ctx, x, y, s, o = {}) {
    const t = o.t || 0, ph = o.ph || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.sx || 1), s * (o.sy || 1)); ctx.rotate(o.rot || 0);
    const flap = o.flap != null ? o.flap : Math.sin(t * 7 + ph) * 0.22;
    // wings
    [-1, 1].forEach((sd) => {
      ctx.save(); ctx.scale(sd, 1); ctx.translate(46, -30); ctx.rotate(-flap); ctx.translate(-46, 30);
      cel(ctx, WINGP, BT.mem, BT.memS, -10, -10, 0);
      ctx.save(); ctx.strokeStyle = H.rgba(H.mix(BT.memS, C.plum, 0.35)); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath();
      ctx.moveTo(176, -132); ctx.lineTo(292, 6); ctx.moveTo(176, -132); ctx.lineTo(210, 82); ctx.moveTo(176, -132); ctx.lineTo(120, 70); ctx.stroke(); ctx.restore();
      ol(ctx, WINGP, 5);
      cel(ctx, ellP(176, -134, 12, 12), BT.fur, BT.furS, -2, -2, 4); // wrist thumb
      ctx.restore();
    });
    // long mouse tail
    ctx.save(); ctx.lineCap = 'round'; const tw = Math.sin(t * 3 + ph) * 26;
    const tail = () => { ctx.beginPath(); ctx.moveTo(0, 120); ctx.bezierCurveTo(10, 200, -40 + tw, 250, 20 + tw, 330); };
    tail(); ctx.strokeStyle = C.plum; ctx.lineWidth = 22; ctx.stroke(); tail(); ctx.strokeStyle = BT.fur; ctx.lineWidth = 11; ctx.stroke();
    if (o.ringTail) { ctx.globalAlpha = H.clamp(o.ringTail); ctx.setLineDash([16, 12]); ctx.lineWidth = 9; ctx.strokeStyle = C.butterD; ctx.stroke(ellP(5 + tw * 0.5, 240, 80, 120)); }
    ctx.restore();
    // feet
    [-1, 1].forEach((sd) => cel(ctx, ellP(sd * 40, 140, 22, 14), BT.fur, BT.furS, -2, -2, 4));
    // body + belly
    const body = ellP(0, 50, 98, 104);
    cel(ctx, body, BT.fur, BT.furS, -12, -12, 0);
    ctx.save(); ctx.clip(body); ctx.fillStyle = BT.bellyS; ctx.fill(ellP(0, 70, 60, 70)); ctx.fillStyle = BT.belly; ctx.fill(ellP(-6, 64, 54, 64));
    ctx.strokeStyle = 'rgba(134,102,89,0.6)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-20 + (i % 2) * 34, 40 + i * 24, 10, 0.3, 2.8); ctx.stroke(); }
    ctx.restore(); ol(ctx, body, 5);
    // tracker backpack (strap + box + antenna) and mic
    if (o.tracker) { const k = H.clamp(o.tracker); ctx.save(); ctx.translate(0, 20); ctx.scale(k, k);
      ctx.strokeStyle = C.plum; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-96, -10); ctx.quadraticCurveTo(0, 30, 96, -10); ctx.stroke(); ctx.strokeStyle = C.mintD; ctx.lineWidth = 8; ctx.stroke();
      cel(ctx, rrP(-44, -16, 88, 56, 14), '#7fd3b0', '#4fae8a', -4, -4, 4.5); ctx.fillStyle = C.white; ctx.fill(rrP(-28, -4, 34, 10, 5));
      ctx.fillStyle = (Math.floor(t * 3) % 2) ? C.red : '#ffb3b3'; ctx.fill(ellP(24, 2, 7, 7));
      ctx.strokeStyle = C.plum; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(36, -12); ctx.quadraticCurveTo(70, -60, 60, -96); ctx.stroke(); cel(ctx, ellP(60, -98, 10, 10), C.butterD, '#e0a91f', -1, -1, 3.5);
      ctx.restore(); }
    if (o.mic) { const k = H.clamp(o.mic); ctx.save(); ctx.translate(-30, 64); ctx.scale(k, k);
      cel(ctx, rrP(-14, -6, 28, 46, 10), '#8b8fb8', '#666a94', -2, -2, 4); cel(ctx, ellP(0, -14, 24, 24), '#cfd3f0', '#a3a8d6', -3, -3, 4);
      ctx.strokeStyle = 'rgba(74,51,40,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); for (let i = -1; i <= 1; i++) { ctx.moveTo(-16, -14 + i * 9); ctx.lineTo(16, -14 + i * 9); } ctx.stroke(); ctx.restore(); }
    // ears
    [-1, 1].forEach((sd) => { const e = roundPoly([[sd * 30, -150], [sd * 112, -300], [sd * 128, -120]], 12); cel(ctx, e, BT.fur, BT.furS, -6 * sd, -6, 5);
      const ei = roundPoly([[sd * 54, -150], [sd * 106, -268], [sd * 114, -142]], 8); cel(ctx, ei, BT.ear, '#f39bb0', -3 * sd, -3, 0); });
    // head
    const head = ellP(0, -100, 124, 106);
    cel(ctx, head, BT.fur, BT.furS, -14, -14, 0);
    ctx.save(); ctx.clip(head); ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fill(ellP(-56, -170, 50, 18, -0.4)); ctx.restore(); ol(ctx, head, 5);
    // fur tuft
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-4, -204); ctx.quadraticCurveTo(14, -236, 32, -224); ctx.moveTo(4, -204); ctx.quadraticCurveTo(-12, -232, -30, -222); ctx.stroke(); ctx.restore();
    // eyes / mask
    const look = o.look || [0, 0];
    if (o.mask) { const k = H.clamp(o.mask); ctx.save(); ctx.translate(0, -108); ctx.scale(k, k);
      cel(ctx, rrP(-128, -40, 256, 80, 38), '#b9a6ff', '#8f7ae0', -4, -4, 5); ctx.strokeStyle = C.plum; ctx.lineWidth = 7; ctx.lineCap = 'round';
      [-52, 52].forEach((ex) => { ctx.beginPath(); ctx.moveTo(ex - 26, 2); ctx.quadraticCurveTo(ex, 20, ex + 26, 2); ctx.stroke(); });
      cel(ctx, starP(0, -6, 18), C.butter, C.butterS, -2, -2, 3.5); ctx.restore(); }
    else { eye(ctx, -50, -104, 32, 38, BT.iris, o.L || 'normal', -1, look); eye(ctx, 50, -104, 32, 38, BT.iris, o.R || 'normal', 1, look); }
    blush(ctx, -86, -52, 18, 9); blush(ctx, 86, -52, 18, 9);
    // snout: small leaf nose
    cel(ctx, ellP(0, -58, 22, 15), BT.nose, '#cf6a84', -2, -2, 4); ctx.fillStyle = C.plum; ctx.fill(ellP(-7, -58, 4, 3)); ctx.fill(ellP(7, -58, 4, 3));
    // mouth + fangs
    const mk = o.mouth || 'smile';
    mouth(ctx, 0, -30, mk === 'O' ? 20 : 18, mk);
    if (mk === 'smile' || mk === 'w') { ctx.save(); ctx.fillStyle = C.white; ctx.strokeStyle = C.dark; ctx.lineWidth = 3; [-9, 9].forEach((fx) => { const f = new Path2D(); f.moveTo(fx - 5, -28); f.lineTo(fx, -16); f.lineTo(fx + 5, -28); f.closePath(); ctx.fill(f); ctx.stroke(f); }); ctx.restore(); }
    if (o.sweat) sweat(ctx, 150, -180, 0.9);
    ctx.restore();
  }
  // mini bat for swarms: simple silhouette, big white eyes
  function mini(ctx, x, y, s, t, ph, col = '#6f5578', swirl = false) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const f = Math.sin(t * 14 + ph) * 0.5;
    [-1, 1].forEach((sd) => { ctx.save(); ctx.scale(sd, 1); ctx.rotate(-f * 0.6);
      const p = new Path2D(); p.moveTo(10, -6); p.quadraticCurveTo(40, -36 - f * 20, 78, -24 - f * 30); p.quadraticCurveTo(62, -8, 66, 8); p.quadraticCurveTo(46, 0, 40, 14); p.quadraticCurveTo(26, 4, 10, 12); p.closePath();
      ctx.fillStyle = col; ctx.fill(p); ol(ctx, p, 3); ctx.restore(); });
    const b = ellP(0, 2, 20, 22); ctx.fillStyle = H.rgba(H.mix(col, '#ffffff', 0.15)); ctx.fill(b); ol(ctx, b, 3);
    [-1, 1].forEach((sd) => { const e = roundPoly([[sd * 4, -14], [sd * 16, -36], [sd * 20, -10]], 5); ctx.fillStyle = H.rgba(H.mix(col, '#ffffff', 0.15)); ctx.fill(e); ol(ctx, e, 3); });
    if (swirl) { ctx.strokeStyle = C.white; ctx.lineWidth = 2.5; [-8, 8].forEach((ex) => { ctx.beginPath(); for (let a = 0; a < 12; a += 0.6) { const rr = a * 0.5; a ? ctx.lineTo(ex + Math.cos(a) * rr, 0 + Math.sin(a) * rr) : ctx.moveTo(ex, 0); } ctx.stroke(); }); }
    else { [-8, 8].forEach((ex) => { ctx.fillStyle = C.white; ctx.fill(ellP(ex, 0, 6.5, 7.5)); ctx.fillStyle = C.dark; ctx.fill(ellP(ex, 1, 3.6, 4.2)); ctx.fillStyle = C.white; ctx.fill(ellP(ex - 1.5, -1.5, 1.4, 1.4)); }); }
    ctx.restore();
  }
  // sound arcs: thick candy arcs with plum outline
  function arcs(ctx, x, y, ang, r0, n, gap, col, prog = 1, spread = 0.55, lw = 12) {
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) { const r = r0 + i * gap; const k = H.clamp(prog * n - i); if (k <= 0) continue;
      ctx.globalAlpha = Math.min(1, k) * (1 - i * 0.12);
      ctx.beginPath(); ctx.arc(x, y, r, ang - spread, ang + spread); ctx.strokeStyle = C.plum; ctx.lineWidth = lw + 7; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); }
    ctx.restore();
  }
  // traveling arc pulse: one arc moving outward from (x,y) along ang, u in 0..1
  function pulse(ctx, x, y, ang, u, dist, col, spread = 0.5, lw = 11) {
    if (u <= 0 || u >= 1) return; const r = 30 + u * dist;
    ctx.save(); ctx.lineCap = 'round'; ctx.globalAlpha = u > 0.8 ? (1 - u) / 0.2 : 1;
    ctx.beginPath(); ctx.arc(x, y, r, ang - spread, ang + spread); ctx.strokeStyle = C.plum; ctx.lineWidth = lw + 7; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.restore();
  }
  function jam(ctx, x, y, s, t, ph = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 9 + ph) * 0.2); ctx.scale(s, s);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const zz = () => { ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-15, -14); ctx.lineTo(0, 10); ctx.lineTo(15, -14); ctx.lineTo(30, 4); };
    zz(); ctx.strokeStyle = C.plum; ctx.lineWidth = 15; ctx.stroke(); zz(); ctx.strokeStyle = C.red; ctx.lineWidth = 8; ctx.stroke();
    ctx.restore();
  }
  function moth(ctx, x, y, s, t, shock) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const f = Math.sin(t * 10) * 0.15;
    [-1, 1].forEach((sd) => { ctx.save(); ctx.scale(sd, 1); ctx.rotate(-f);
      cel(ctx, ellP(70, -40, 80, 62, -0.5), '#ffe7a3', '#f1c56a', -6, -6, 4.5); cel(ctx, ellP(56, 50, 56, 44, 0.5), '#ffd0b3', '#f1a983', -5, -5, 4.5);
      ctx.fillStyle = '#f1a983'; ctx.fill(ellP(84, -46, 18, 18)); ctx.fillStyle = C.white; ctx.fill(ellP(84, -46, 8, 8)); ctx.restore(); });
    cel(ctx, ellP(0, 20, 32, 70), '#f6e2c6', '#d9bf9a', -4, -4, 4.5);
    cel(ctx, ellP(0, -50, 44, 40), '#fff1dc', '#e6cfae', -4, -4, 4.5);
    ctx.strokeStyle = C.plum; ctx.lineWidth = 5; ctx.lineCap = 'round'; [-1, 1].forEach((sd) => { ctx.beginPath(); ctx.moveTo(sd * 14, -86); ctx.quadraticCurveTo(sd * 40, -140, sd * 64, -128); ctx.stroke(); });
    eye(ctx, -16, -52, 13, 16, '#5a6fd6', shock ? 'shock' : 'normal', -1, [-0.4, 0]); eye(ctx, 16, -52, 13, 16, '#5a6fd6', shock ? 'shock' : 'normal', 1, [-0.4, 0]);
    blush(ctx, -30, -34, 8, 4); blush(ctx, 30, -34, 8, 4);
    ctx.restore();
  }
  function car(ctx, x, y, s, col, colS, t, ph, eyes = 'normal') {
    ctx.save(); ctx.translate(x, y + Math.sin(t * 6 + ph) * 3); ctx.scale(s, s);
    // seen from behind-above, driving up the screen
    const body = rrP(-110, -170, 220, 340, 70); cel(ctx, body, col, colS, -10, -10, 5);
    const roof = rrP(-80, -90, 160, 170, 50); cel(ctx, roof, H.rgba(H.mix(col, '#ffffff', 0.25)), col, -6, -6, 4.5);
    cel(ctx, rrP(-70, -120, 140, 40, 18), '#cfe8ff', '#9ec8ee', -3, -3, 4); // windshield
    eye(ctx, -36, -20, 18, 22, '#3a3a8a', eyes, -1, [0, -0.6]); eye(ctx, 36, -20, 18, 22, '#3a3a8a', eyes, 1, [0, -0.6]);
    blush(ctx, -58, 18, 12, 6); blush(ctx, 58, 18, 12, 6);
    [[-118, -100], [118, -100], [-118, 100], [118, 100]].forEach(([wx, wy]) => cel(ctx, rrP(wx - 14, wy - 30, 28, 60, 12), '#4a3a52', '#33283a', -2, -2, 4));
    [-70, 70].forEach((lx) => cel(ctx, ellP(lx, -160, 20, 12), C.butter, C.butterS, -2, -2, 4));
    ctx.restore();
  }
  function beam(ctx, x0, y0, x1, y1, wid, a = 0.4, col = '255,241,168') {
    const ang = Math.atan2(y1 - y0, x1 - x0), d = Math.hypot(x1 - x0, y1 - y0), nx = -Math.sin(ang), ny = Math.cos(ang);
    ctx.save(); ctx.fillStyle = `rgba(${col},${a})`; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 + nx * wid, y1 + ny * wid); ctx.lineTo(x1 - nx * wid, y1 - ny * wid); ctx.closePath(); ctx.fill();
    ctx.setLineDash([16, 14]); ctx.strokeStyle = C.butterD; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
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

  // swarm layout (seeded, fixed)
  const SW = (() => { const r = H.rng(2024), a = []; for (let i = 0; i < 26; i++) { const ang = r() * TAU, rad = Math.sqrt(r()) ; a.push({ ang, rad, ph: r() * TAU, s: r.range(0.75, 1.15), dx: r.range(-1, 1), dy: r.range(-1, 1) }); } return a; })();

  const sceneT = [0, 6.55, 10.98, 14.77, 21.45, 26.19, 30.09, 32.52, 35.7];
  const scenes = [
    // 0: hook: full frame from t=0
    { s: sceneT[0], draw(ctx, t) {
      const push = 1 + t * 0.012;
      ctx.save(); ctx.translate(540, 1100); ctx.scale(push, push); ctx.translate(-540, -1100);
      sky(ctx, t, SKY.sunset, 11, 1300); hills(ctx, t, SKY.sunset, 1420, 3); cliff(ctx, SKY.sunset, 540, 1620, 1.0);
      ctx.restore();
      const nf = w(1, 'ninetyfour') - 0.15, jm = w(1, 'jammed') - 0.15, cr = w(2, 'crash') - 0.15;
      // swarm around the hero
      SW.forEach((b, i) => { const ang = b.ang + t * 0.25 * (i % 2 ? 1 : -1), R = 360 + b.rad * 160;
        const x = 540 + Math.cos(ang) * R * 1.0, y = 1060 + Math.sin(ang) * R * 0.75; if (y < 620 || y > 1640) return;
        mini(ctx, x, y, 0.95 * b.s, t, b.ph, '#6f5578', t > cr && i % 3 === 0);
        if (i % 2 === 0) pulse(ctx, x, y, ang + Math.PI, ((t * 0.9 + b.ph) % 1), 220, i % 4 ? C.sky : C.mint, 0.5, 8); });
      // jam marks between crossing arcs
      const jamK = t > jm ? 1 : 0.6;
      [[290, 760], [800, 740], [230, 1300], [860, 1330], [540, 1560], [180, 1020], [910, 1050]].forEach(([x, y], i) => { if (jamK > 0.7 || i % 2 === 0) jam(ctx, x, y, 1.6 * (0.85 + 0.15 * Math.sin(t * 8 + i)), t, i); });
      // hero: wings spread, shouting
      const sq = squash(t, cr, 0.14);
      arcs(ctx, 540, 1010, -Math.PI / 2, 230, 3, 46, C.pink, H.clamp(0.6 + ((t * 1.4) % 1) * 0.4), 0.42, 12);
      bat(ctx, 540, 1110 + bob(t, 0, 12), 1.25, { t, mouth: t > cr ? 'wobble' : 'O', L: t > cr ? 'swirl' : 'normal', R: t > cr ? 'swirl' : 'normal', look: [0, -0.2], sx: sq[0], sy: sq[1], sweat: t > cr });
      if (t > cr) { qmark(ctx, 210, 900, 140, t, cr, 0, '?'); qmark(ctx, 880, 880, 150, t, cr + 0.08, 1.2, '!'); impactLines(ctx, 540, 1000, 300, t, cr, 12); }
      // 94% jammed
      if (t > nf) { const v = Math.round(94 * H.ease.out(H.clamp((t - nf) / 0.7))); numPop(ctx, v + '%', 540, 1560, 190, t, nf, { line: C.red, rot: -0.04 }); }
      stampTag(ctx, 'CALLS JAMMED', 540, 1645, 50, t, jm, C.butter, 0.03);
      if (t > jm) burst(ctx, 540, 1500, t, jm, 300);
      // hook words: full size, full opacity at t = 0
      ctx.save(); ctx.translate(540, 300); ctx.rotate(Math.sin(t * 3) * 0.015);
      fitText(ctx, 'BLIND', 0, 0, 150, 960, { fill: C.white, line: C.lavD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
      ctx.save(); ctx.translate(540, 480); ctx.rotate(-0.04 + Math.sin(t * 4) * 0.02);
      fitText(ctx, 'RUSH HOUR', 0, 0, 150, 960, { fill: C.butter, line: C.pinkD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
    } },

    // 1: shout + echo
    { s: sceneT[1], draw(ctx, t) {
      bg(ctx, W, HH, t, { base: '#d7f3e6', dot: '#bfe8d4', acc: '#ffd6e3', kind: 'stars' }, 5);
      const sh = w(3, 'shouting') - 0.15, sq = w(4, 'squeaks') - 0.15, li = w(4, 'listens') - 0.15, ec = w(4, 'echo') - 0.15;
      // soft floor
      cel(ctx, rrP(-20, 1440, W + 40, 600, 0), '#bfe3d1', '#9fd0b9', 0, -14, 5);
      const bx = 280, by = 1150, mx = 820, my = 1050;
      bat(ctx, bx, by + bob(t, 0, 10), 0.95, { t, mouth: (t > sq && t < li) || (t > sh && t < sh + 0.6) ? 'O' : 'smile', look: [0.8, 0], L: t > ec ? 'happy' : 'normal', R: t > ec ? 'happy' : 'normal' });
      moth(ctx, mx, my + bob(t, 1, 14), 1.45, t, t > ec + 0.2);
      // outgoing squeaks (pink), returning echoes (sky)
      for (let i = 0; i < 3; i++) { const u = (t - sq - i * 0.28) / 0.9; pulse(ctx, bx + 60, by - 160, -0.2, u, 420, C.pink, 0.5, 13); }
      for (let i = 0; i < 3; i++) { const u = (t - ec - i * 0.28) / 0.9; pulse(ctx, mx - 60, my - 40, Math.PI - 0.1, u, 380, C.skyD, 0.45, 11); }
      if (t > sq + 1.2 && t < ec) arcs(ctx, bx + 60, by - 160, -0.2, 120, 3, 50, C.pink, 1, 0.45, 10);
      if (t > ec + 1.2) arcs(ctx, mx - 60, my - 40, Math.PI - 0.1, 110, 3, 50, C.skyD, 1, 0.42, 10);
      stampTag(ctx, 'SQUEAK!', 300, 800, 56, t, sq, C.pink, -0.08);
      stampTag(ctx, 'ECHO', 800, 1380, 60, t, ec, C.sky, 0.06);
      if (t > ec) { sparkle(ctx, mx + 120, my - 150, 26 * (0.6 + 0.4 * Math.sin(t * 9)), C.butter, t, 3.5); burst(ctx, bx, by - 140, t, ec + 0.6, 200); }
      headline(ctx, t, [['SOUND = SIGHT', P_[3].s - 0.12], ['SHOUT...', sq], ['...LISTEN', li]], 320, 130, C.mintD);
    } },

    // 2: thousands pour out of one cave
    { s: sceneT[2], draw(ctx, t) {
      sky(ctx, t, SKY.apricot, 21, 1320); hills(ctx, t, SKY.apricot, 1480, 7);
      const cx = 540, cy = 1560;
      cliff(ctx, SKY.apricot, cx, cy + 40, 1.05);
      const th = w(5, 'thousands') - 0.15, cv = w(5, 'cave') - 0.15, sh = w(6, 'shouting') - 0.15, on = w(6, 'once') - 0.15;
      const r = H.rng(55);
      for (let i = 0; i < 70; i++) {
        const t0 = th - 0.6 + i * 0.045 + r() * 0.03, lane = r.range(-1, 1), sp = r.range(0.75, 1.1), ph = r() * TAU, sc = r.range(0.75, 1.05);
        const u = ((t - t0) * 0.32 * sp); if (u <= 0) continue; const uu = u % 1.0; if (u > 1 && i > 50) continue;
        const y = cy - 40 - uu * 1450, x = cx + lane * (40 + uu * 440) + Math.sin(uu * 9 + ph) * 40;
        if (y < 600) continue;
        mini(ctx, x, y, sc * (0.6 + uu * 0.6), t, ph, i % 5 ? '#6f5578' : '#86688f', t > on && i % 4 === 0);
        if (t > sh && i % 3 === 0) pulse(ctx, x, y, -Math.PI / 2 + lane, ((t * 1.1 + ph) % 1), 160, i % 2 ? C.sky : C.pink, 0.55, 7);
      }
      if (t > sh) [[300, 900], [760, 860], [460, 1120], [880, 1180], [200, 1210], [620, 700]].forEach(([x, y], i) => { const k = pop(t, sh + i * 0.08).s; if (k > 0) jam(ctx, x, y, 1.1 * Math.min(1, k), t, i); });
      if (t > on) { bat(ctx, 540, 1050, 0.6, { t, L: 'swirl', R: 'swirl', mouth: 'wobble', sweat: true }); qmark(ctx, 760, 900, 120, t, on, 0, '!?'); impactLines(ctx, 540, 990, 170, t, on, 10); }
      headline(ctx, t, [['THOUSANDS', th - 0.05, 150], ['ONE CAVE', cv], ['ALL AT ONCE', on]], 320, 140, C.pinkD);
    } },

    // 3: the study: trackers + mics on greater mouse-tailed bats
    { s: sceneT[3], draw(ctx, t) {
      const z = 1 + seg(t, sceneT[3], sceneT[4]) * 0.06;
      ctx.save(); ctx.translate(540, 1150); ctx.scale(z, z); ctx.translate(-540, -1150);
      sky(ctx, t, SKY.sage, 31, 1300); hills(ctx, t, SKY.sage, 1420, 9);
      cel(ctx, ellP(260, 1560, 240, 60), '#a7d8ea', '#7fbfd8', -6, -6, 5); // Hula lake
      ctx.restore();
      const is = w(7, 'israel') - 0.15, tr = w(7, 'trackers') - 0.15, mi = w(7, 'microphones') - 0.15, mt = w(8, 'mousetailed') - 0.15;
      bat(ctx, 540, 1080 + bob(t, 0, 10), 1.15, { t, tracker: pop(t, tr).s, mic: pop(t, mi).s, ringTail: t > mt ? H.clamp((t - mt) / 0.2) : 0, L: t > mt ? 'star' : 'normal', R: t > mt ? 'star' : 'normal', mouth: t > mt ? 'smile' : 'w', look: [0, -0.1] });
      stampTag(ctx, 'GPS TRACKER', 830, 760, 48, t, tr, C.mint, 0.06);
      if (t > tr) dotted(ctx, bez([780, 800], [700, 860], [640, 900], [600, 960]), H.clamp((t - tr) / 0.4), C.mintD, 6, 20, 0.8);
      stampTag(ctx, 'MIC', 210, 1260, 56, t, mi, C.lav, -0.06);
      if (t > mi) dotted(ctx, bez([280, 1240], [360, 1210], [440, 1180], [490, 1170]), H.clamp((t - mi) / 0.4), C.lavD, 6, 20, 0.8);
      stampTag(ctx, 'MOUSE TAIL!', 820, 1520, 50, t, mt + 0.1, C.butter, 0.05);
      if (t > mt) dotted(ctx, bez([700, 1500], [660, 1470], [620, 1440], [600, 1420]), H.clamp((t - mt - 0.1) / 0.4), C.butterD, 6, 20, 0.8);
      if (t > is) stampTag(ctx, 'HULA VALLEY', 260, 1640, 44, t, is + 0.1, C.sky, -0.04);
      headline(ctx, t, [['ISRAEL', is - 0.05, 140], ['BAT SPIES!', tr], ['MOUSE-TAILED BAT', mt, 112]], 320, 140, C.skyD);
    } },

    // 4: within five seconds they spread out
    { s: sceneT[4], draw(ctx, t) {
      sky(ctx, t, SKY.lilac, 41, 1360); hills(ctx, t, SKY.lilac, 1520, 13);
      cliff(ctx, SKY.lilac, 540, 1720, 0.85);
      const fv = w(9, 'five') - 0.15, spd = w(10, 'spread') - 0.15, pk = w(10, 'packed') - 0.15;
      const k = seg(t, spd, spd + 1.1), cx = 540, cy = 1070 - k * 30;
      SW.forEach((b, i) => { const R = H.lerp(40 + b.rad * 140, 120 + b.rad * 380, k), ang = b.ang + t * 0.15;
        const x = cx + Math.cos(ang) * R * 1.1, y = cy + Math.sin(ang) * R * 0.95;
        mini(ctx, x, y, H.lerp(0.75, 1.1, k) * b.s, t, b.ph, '#5f4a6e'); });
      // jam marks: dense when packed, gone when spread
      const jk = 1 - H.clamp((t - spd - 0.3) / 0.8);
      if (jk > 0) [[470, 1000], [620, 1040], [540, 1150], [440, 1110], [640, 960]].forEach(([x, y], i) => jam(ctx, x, y, 0.9 * jk, t, i));
      if (k > 0.6) for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + t * 0.3; sparkle(ctx, cx + Math.cos(a) * 470, cy + Math.sin(a) * 400, 20 * (0.6 + 0.4 * Math.sin(t * 6 + i)), C.butter, a, 3); }
      if (t > pk) { const p = pop(t, pk).s; ctx.save(); ctx.globalAlpha = Math.min(1, p); ctx.setLineDash([18, 14]); ctx.lineWidth = 9; ctx.strokeStyle = C.butter; ctx.stroke(ellP(cx, cy, 200 * p, 170 * p)); ctx.restore(); stampTag(ctx, 'PACKED MIDDLE', 540, 1330, 48, t, pk + 0.05, C.pink, 0.03); }
      // stopwatch 0 -> 5 s
      const sp = pop(t, fv, 1.2);
      if (sp.s > 0) { ctx.save(); ctx.translate(880, 640); ctx.scale(sp.sx, sp.sy);
        cel(ctx, ellP(0, 0, 110, 110), C.white, C.creamS, -8, -8, 5.5); cel(ctx, rrP(-22, -146, 44, 34, 10), C.pinkD, '#e05a4a', -2, -2, 4.5);
        const u = H.clamp((t - fv) / 1.2), secs = Math.min(5, Math.floor(u * 5 + 1e-6) + (u >= 1 ? 0 : 0));
        ctx.save(); ctx.fillStyle = 'rgba(255,127,110,0.35)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 92, -Math.PI / 2, -Math.PI / 2 + u * TAU); ctx.closePath(); ctx.fill(); ctx.restore();
        kText(ctx, (u >= 1 ? 5 : secs) + 's', 0, 34, 96, { fill: C.white, line: C.pinkD, outer: C.plum, ow: 0.08, lw: 0.16 });
        ctx.restore(); }
      headline(ctx, t, [['IN 5 SECONDS...', P_[9].s - 0.05, 120], ['SPREAD OUT!', spd, 140]], 320, 130, C.lavD);
    } },

    // 5: new calls: one wave morphs: shorter, quieter, higher
    { s: sceneT[5], draw(ctx, t) {
      bg(ctx, W, HH, t, { base: '#dcecff', dot: '#c7defa', acc: '#ffe0ef', kind: 'hearts' }, 9);
      const ca = w(11, 'calls') - 0.15, so = w(12, 'shorter') - 0.15, qu = w(12, 'quieter') - 0.15, hi = w(12, 'higher') - 0.15;
      // screen panel
      cel(ctx, rrP(60, 640, 960, 620, 50), '#ffffff', '#e1e6f7', -8, -8, 5.5);
      cel(ctx, rrP(100, 680, 880, 540, 36), '#3d4378', '#2e3363', -4, -4, 4.5);
      const L = H.lerp(780, 380, seg(t, so, so + 0.4)), A = H.lerp(190, 80, seg(t, qu, qu + 0.4)), F = H.lerp(2.2, 7, seg(t, hi, hi + 0.4));
      const x0 = 160, y0 = 950, prog = H.clamp((t - ca + 0.3) / 0.6);
      ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      const path = () => { ctx.beginPath(); const n = 160; for (let j = 0; j <= n * prog; j++) { const u = j / n, env = Math.sin(u * Math.PI), xx = x0 + u * L, yy = y0 + Math.sin(u * F * TAU + t * 8) * A * env; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } };
      path(); ctx.strokeStyle = '#1f2347'; ctx.lineWidth = 20; ctx.stroke(); path(); ctx.strokeStyle = t > hi ? C.butter : (t > qu ? C.mint : C.pink); ctx.lineWidth = 11; ctx.stroke();
      ctx.restore();
      // grid ticks
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 3; for (let x = 140; x < 960; x += 80) { ctx.beginPath(); ctx.moveTo(x, 700); ctx.lineTo(x, 1200); ctx.stroke(); } ctx.restore();
      bat(ctx, 220, 1500 + bob(t, 0, 8), 0.62, { t, mouth: 'O', look: [0.7, -0.4] });
      if (t > ca) pulse(ctx, 260, 1400, -0.6, ((t - ca) * 1.6) % 1, 260, t > hi ? C.butter : C.pink, 0.4, 9);
      stampTag(ctx, 'SHORTER', 680, 1380, 56, t, so, C.pink, -0.05);
      stampTag(ctx, 'QUIETER', 740, 1500, 56, t, qu, C.mint, 0.04);
      stampTag(ctx, 'HIGHER', 680, 1620, 56, t, hi, C.butter, -0.04);
      if (t > hi) burst(ctx, 460, 950, t, hi + 0.2, 280);
      headline(ctx, t, [['NEW CALLS', ca - 0.05, 140]], 320, 140, C.skyD);
    } },

    // 6: each bat listens to the one in front
    { s: sceneT[6], draw(ctx, t) {
      sky(ctx, t, SKY.blue, 61, 1500); hills(ctx, t, SKY.blue, 1640, 17);
      speedLines(ctx, 540, 1100, t, 22, 520, 'rgba(255,255,255,0.35)');
      const on = w(13, 'one') - 0.15, fr = w(13, 'front') - 0.15;
      const pts = [[260, 1450], [430, 1200], [620, 950], [820, 720]];
      const narrow = seg(t, on, on + 0.4);
      for (let i = 0; i < 3; i++) { const [a, b] = [pts[i], pts[i + 1]]; const wid = H.lerp(150, 34, narrow);
        beam(ctx, a[0], a[1] - 60, b[0], b[1] + 20, wid, 0.42); }
      pts.slice().reverse().forEach(([x, y], ri) => { const i = 3 - ri; bat(ctx, x, y + bob(t, i, 8), 0.5 + (3 - i) * 0.05, { t, ph: i, look: [0.6, -0.8], mouth: 'smile', ringTail: 0 }); });
      if (t > fr) for (let i = 1; i < 4; i++) { const p = pop(t, fr + i * 0.08).s; if (p <= 0) continue; ctx.save(); ctx.globalAlpha = Math.min(1, p); ctx.setLineDash([14, 12]); ctx.lineWidth = 8; ctx.strokeStyle = C.butter; ctx.stroke(ellP(pts[i][0], pts[i][1] - 20, 150 * p, 150 * p)); ctx.restore(); }
      headline(ctx, t, [['ONLY THE', P_[13].s - 0.05, 130], ['NEXT BAT', on, 150]], 320, 130, C.lavD);
    } },

    // 7: like driving: watch the car ahead
    { s: sceneT[7], draw(ctx, t) {
      sky(ctx, t, SKY.blue, 71, 800);
      hills(ctx, t, SKY.blue, 820, 19);
      // road in perspective
      const road = new Path2D(); road.moveTo(420, 700); road.lineTo(660, 700); road.lineTo(1040, HH + 40); road.lineTo(40, HH + 40); road.closePath();
      cel(ctx, road, '#8d86a8', '#6f6890', 0, -10, 5.5);
      ctx.save(); ctx.clip(road); ctx.fillStyle = C.white; for (let i = 0; i < 9; i++) { const u = ((i / 9 + t * 0.5) % 1), y = 700 + u * u * 1260, hgt = 30 + u * 120, wd = 8 + u * 22; ctx.fill(rrP(540 - wd / 2, y, wd, hgt, wd / 2)); } ctx.restore();
      const dr = w(14, 'driving') - 0.15, ah = w(14, 'ahead') - 0.15, ca = w(14, 'car') - 0.15;
      const cars = [[540, 1500, 1.05, C.pink, C.pinkS], [540, 1080, 0.75, C.mint, C.mintS], [540, 830, 0.5, C.butterD, C.butterS]];
      for (let i = 0; i < 2; i++) beam(ctx, cars[i][0], cars[i][1] - 170 * cars[i][2], cars[i + 1][0], cars[i + 1][1] + 120 * cars[i + 1][2], 70 * cars[i + 1][2] + 30, 0.42);
      cars.slice().reverse().forEach((c, ri) => car(ctx, c[0], c[1], c[2], c[3], c[4], t, ri, ri === 2 && t > ah ? 'happy' : 'normal'));
      if (t > ah) { const p = pop(t, ah).s; ctx.save(); ctx.globalAlpha = Math.min(1, p); ctx.setLineDash([16, 12]); ctx.lineWidth = 9; ctx.strokeStyle = C.butter; ctx.stroke(ellP(540, 1080, 230 * p, 240 * p)); ctx.restore(); }
      stampTag(ctx, 'WATCH THIS ONE', 540, 1300, 48, t, ah + 0.05, C.butter, 0.03);
      headline(ctx, t, [['LIKE TRAFFIC', dr - 0.05, 140]], 320, 140, C.pinkD);
      if (t > ca) sparkle(ctx, 700, 960, 26 * (0.6 + 0.4 * Math.sin(t * 9)), C.white, t, 3.5);
    } },

    // 8: loop back: who would you follow?
    { s: sceneT[8], draw(ctx, t) {
      sky(ctx, t, SKY.dawn, 81, 1300); hills(ctx, t, SKY.dawn, 1440, 23); cliff(ctx, SKY.dawn, 540, 1640, 1.0);
      const bl = w(15, 'blind') - 0.15, wh = w(16, 'who') - 0.15, fo = w(16, 'follow') - 0.15;
      SW.slice(0, 12).forEach((b, i) => { const ang = b.ang + t * 0.3, R = 380 + b.rad * 120, x = 540 + Math.cos(ang) * R, y = 1060 + Math.sin(ang) * R * 0.7; if (y < 640 || y > 1600) return; mini(ctx, x, y, 0.9 * b.s, t, b.ph, '#7a6086'); });
      const maskOn = t > bl && t < wh;
      const sq = squash(t, wh, 0.16);
      bat(ctx, 540, 1110 + bob(t, 0, 12), 1.2, { t, mask: maskOn ? pop(t, bl).s : 0, mouth: t > wh ? 'O' : 'w', look: [0, 0.2], sx: sq[0], sy: sq[1] });
      if (t > wh) { qmark(ctx, 200, 900, 130, t, wh, 0); qmark(ctx, 890, 860, 140, t, wh + 0.1, 1.4); }
      headline(ctx, t, [['FLYING BLIND?', P_[15].s - 0.05, 130], ['WHO DO YOU', wh, 140]], 300, 130, C.pinkD);
      if (t > wh) { ctx.save(); ctx.translate(540, 470); ctx.rotate(-0.03); big(ctx, 'FOLLOW?', 0, 0, 140, t, wh + 0.2, { line: C.lavD, fill: C.butter }); ctx.restore(); }
      stampTag(ctx, 'COMMENT!', 540, 1640, 60, t, fo, C.mint, 0);
      if (t > fo) confetti(ctx, t, fo, 540, 900, 30, 91);
    } },
  ];

  const CUTS = scenes.slice(1).map((sc, i) => ({ t: sc.s, shape: ['star', 'heart', 'star', 'heart', 'star', 'star', 'heart', 'star'][i] }));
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
  function thumbnail(ctx) { scenes[0].draw(ctx, 2.0); }

  function scoreSound(k) {
    const pop_ = (at, f = 700, g = 0.6, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const big_ = (at, f = 'E6') => { k.play('ding', at, { f, gain: 0.35 }); pop_(at, 900, 0.8, 0, false); };
    const chirp = (at, g = 0.08, pan = 0) => k.tone(at, { f: [[0, 3400], [0.07, 1700]], type: 'sine', dur: 0.08, gain: g, a: 0.003, pan, minor: true });
    CUTS.forEach((c) => { k.noise(c.t - 0.2, { dur: 0.38, color: 'pink', filter: 'bandpass', f: [[0, 500], [0.38, 2400]], q: 0.9, gain: 0.24, a: 0.07 }); k.play('sparkle', c.t, { n: 4, gain: 0.32 }); });
    // hook: swarm chirps from frame 0
    k.play('whoosh', 0.02, { dur: 0.9, gain: 0.22 }); pop_(0.06, 650, 0.6, 0, false);
    for (let i = 0; i < 14; i++) chirp(0.1 + i * 0.37, 0.06, (i % 3 - 1) * 0.6);
    for (let i = 0; i < 7; i++) k.play('tock', w(1, 'ninetyfour') - 0.15 + i * 0.09, { f: 700 + i * 80, gain: 0.22, minor: true });
    k.play('glitch', w(1, 'jammed') - 0.15, { gain: 0.5 }); k.play('stamp', w(1, 'jammed') - 0.1, { gain: 0.4 });
    k.play('error', w(2, 'crash') - 0.15, { f: 'C4', gain: 0.25 }); k.play('slap', w(2, 'crash') - 0.1, { gain: 0.3 });
    // echo
    big_(P_[3].s - 0.12, 'G5');
    for (let i = 0; i < 3; i++) chirp(w(4, 'squeaks') - 0.15 + i * 0.28, 0.12, -0.5);
    for (let i = 0; i < 3; i++) chirp(w(4, 'echo') - 0.15 + i * 0.28, 0.07, 0.5);
    k.play('success', w(4, 'echo'), { f: 'C6', gain: 0.35 });
    // crowd
    k.play('whoosh', w(5, 'thousands') - 0.4, { dur: 1.2, gain: 0.3 }); pop_(w(5, 'cave') - 0.15, 600, 0.5, 0, false);
    for (let i = 0; i < 18; i++) chirp(w(6, 'shouting') - 0.15 + i * 0.06, 0.05, Math.sin(i * 1.7) * 0.7);
    k.play('glitch', w(6, 'once') - 0.15, { gain: 0.45 }); k.play('error', w(6, 'once'), { f: 'A3', gain: 0.2 });
    // study
    k.play('stamp', w(7, 'israel') - 0.15, { gain: 0.4 });
    pop_(w(7, 'trackers') - 0.15, 700, 0.6, 0.4, false); k.play('blip', w(7, 'trackers'), { f: 'A6', gain: 0.4 });
    pop_(w(7, 'microphones') - 0.15, 800, 0.6, -0.4, false);
    big_(w(8, 'mousetailed') - 0.15, 'E6'); k.play('sparkle', w(8, 'mousetailed'), { n: 6, gain: 0.4 });
    // spread
    for (let i = 0; i < 6; i++) k.play('tick', w(9, 'five') - 0.15 + i * 0.2, { gain: 0.4, minor: true });
    k.play('whoosh', w(10, 'spread') - 0.2, { dur: 0.9, gain: 0.32 }); k.play('success', w(10, 'spread') + 0.6, { f: 'E6', gain: 0.3 });
    pop_(w(10, 'packed') - 0.15, 500, 0.6, 0, false);
    // calls
    big_(w(11, 'calls') - 0.15, 'G5');
    k.tone(w(12, 'shorter') - 0.15, { f: [[0, 600], [0.2, 800]], type: 'triangle', dur: 0.22, gain: 0.12 });
    k.tone(w(12, 'quieter') - 0.15, { f: 900, type: 'triangle', dur: 0.2, gain: 0.06 });
    k.tone(w(12, 'higher') - 0.15, { f: [[0, 900], [0.25, 2200]], type: 'triangle', dur: 0.28, gain: 0.12 }); k.play('sparkle', w(12, 'higher') + 0.2, { n: 7, gain: 0.45 });
    // front
    k.play('swish', w(13, 'one') - 0.2, { gain: 0.3 }); for (let i = 1; i < 4; i++) pop_(w(13, 'front') - 0.15 + i * 0.08, 600 + i * 120, 0.5);
    // cars
    k.tone(w(14, 'driving') - 0.15, { f: [[0, 520], [0.12, 520], [0.14, 660], [0.3, 660]], type: 'square', dur: 0.32, gain: 0.06, hold: 0.2 });
    big_(w(14, 'ahead') - 0.15, 'C6');
    // end
    k.play('swish', w(15, 'blind') - 0.2, { gain: 0.3 }); pop_(w(15, 'blind') - 0.15, 500, 0.6, 0, false);
    big_(w(16, 'who') - 0.15, 'G6');
    k.play('success', w(16, 'follow') - 0.1, { f: 'C6', gain: 0.5 }); k.play('sparkle', w(16, 'follow'), { n: 8, gain: 0.6 }); chirp(w(16, 'follow') + 0.3, 0.12);
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
