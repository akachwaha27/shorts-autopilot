(function () {
  // ---------- Kawaii anime "unfinished task": clean brown outlines, one cel-shadow tone, glossy anime eyes; chibi girl, 1920s waiter, Bluma Zeigarnik; lavender night study / amber dusk cafe / mint 1927 lab / rain-blue window / peach morning desk ----------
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

  const P_ = [{"s": 0.25, "e": 2.9, "text": "Why can't you forget the task you never finished?", "words": [["why", 0.25], ["cant", 0.45], ["you", 0.73], ["forget", 0.93], ["the", 1.34], ["task", 1.54], ["you", 1.82], ["never", 2.02], ["finished", 2.36]]}, {"s": 3.47, "e": 7.22, "text": "The story goes, a waiter remembered every unpaid order.", "words": [["the", 3.47], ["story", 3.72], ["goes", 4.14], ["a", 4.47], ["waiter", 4.56], ["remembered", 5.06], ["every", 5.89], ["unpaid", 6.3], ["order", 6.8]]}, {"s": 7.68, "e": 10.1, "text": "But once the bill was paid, it vanished.", "words": [["but", 7.68], ["once", 7.92], ["the", 8.23], ["bill", 8.46], ["was", 8.77], ["paid", 9.01], ["it", 9.32], ["vanished", 9.47]]}, {"s": 10.45, "e": 11.86, "text": "In nineteen twenty-seven,", "words": [["in", 10.45], ["nineteen", 10.59], ["twentyseven", 11.12]]}, {"s": 12.18, "e": 13.93, "text": "Bluma Zeigarnik tested it.", "words": [["bluma", 12.18], ["zeigarnik", 12.58], ["tested", 13.29], ["it", 13.77]]}, {"s": 14.4, "e": 16.62, "text": "She gave people twenty-two quick tasks", "words": [["she", 14.4], ["gave", 14.61], ["people", 14.89], ["twentytwo", 15.3], ["quick", 15.93], ["tasks", 16.28]]}, {"s": 16.94, "e": 18.61, "text": "and stopped half of them halfway.", "words": [["and", 16.94], ["stopped", 17.13], ["half", 17.56], ["of", 17.81], ["them", 17.93], ["halfway", 18.18]]}, {"s": 19.07, "e": 23.13, "text": "Later, they recalled the unfinished ones roughly twice as often.", "words": [["later", 19.07], ["they", 19.45], ["recalled", 19.76], ["the", 20.37], ["unfinished", 20.6], ["ones", 21.37], ["roughly", 21.67], ["twice", 22.21], ["as", 22.59], ["often", 22.75]]}, {"s": 23.6, "e": 24.87, "text": "But here's the catch.", "words": [["but", 23.6], ["heres", 23.83], ["the", 24.23], ["catch", 24.47]]}, {"s": 25.2, "e": 29.27, "text": "A twenty twenty-five review says the boost doesn't always show up.", "words": [["a", 25.2], ["twenty", 25.28], ["twentyfive", 25.74], ["review", 26.51], ["says", 26.97], ["the", 27.27], ["boost", 27.5], ["doesnt", 27.89], ["always", 28.35], ["show", 28.81], ["up", 29.12]]}, {"s": 29.67, "e": 32.79, "text": "What does hold up is the itch to go back and finish.", "words": [["what", 29.67], ["does", 29.98], ["hold", 30.29], ["up", 30.6], ["is", 30.76], ["the", 30.92], ["itch", 31.15], ["to", 31.46], ["go", 31.62], ["back", 31.78], ["and", 32.09], ["finish", 32.32]]}, {"s": 33.19, "e": 35.11, "text": "The fix? Write down a plan.", "words": [["the", 33.19], ["fix", 33.47], ["write", 33.76], ["down", 34.24], ["a", 34.63], ["plan", 34.72]]}, {"s": 35.53, "e": 38.01, "text": "One study found a plan quiets the nagging,", "words": [["one", 35.53], ["study", 35.75], ["found", 36.11], ["a", 36.48], ["plan", 36.55], ["quiets", 36.84], ["the", 37.28], ["nagging", 37.5]]}, {"s": 38.35, "e": 39.71, "text": "before anything is done.", "words": [["before", 38.35], ["anything", 38.76], ["is", 39.3], ["done", 39.43]]}, {"s": 40.13, "e": 42.74, "text": "So which task is stuck in your head right now?", "words": [["so", 40.13], ["which", 40.27], ["task", 40.64], ["is", 40.93], ["stuck", 41.07], ["in", 41.43], ["your", 41.58], ["head", 41.87], ["right", 42.16], ["now", 42.52]]}];
  const BEATS = [
    { id: 'hook', s: 0, e: P_[0].e, on: 'FULL FRAME at 0 s: lavender night study, chibi anime girl at her desk under a warm lamp, huge thought bubble above her holding a checklist (2 ticked, 1 empty box with a wobbling ?), sweat drop; "STUCK ON / REPEAT" at full size; swirl eyes on "forget", the empty box shakes on "never"' },
    { id: 'waiter', s: P_[1].s, e: P_[2].e, on: 'amber dusk cafe: 1920s chibi waiter with tray, three order tickets (coffee, cake, pretzel) orbiting his head with UNPAID tags; WAITER tag on "waiter"; PAID stamp slams on "paid", tickets poof into sparkles on "vanished", waiter goes blank with "?"' },
    { id: 'lab', s: P_[3].s, e: P_[6].e, on: 'mint 1927 lab: chalkboard, "1927" on "twenty-seven"; Bluma Zeigarnik with clipboard + name tag on "Bluma"; camera slides to a 22-card grid popping in on "twenty-two" (22 TASKS); on "stopped" half the cards get a pause mark and a half bar, the rest get ticks' },
    { id: 'recall', s: P_[7].s, e: P_[7].e, on: 'same lab, continuous: two bar characters DONE vs UNFINISHED grow on "recalled"; UNFINISHED bar shoots to double height + "x2" on "twice"' },
    { id: 'catch', s: P_[8].s, e: P_[10].e, on: 'muted rain-blue window: "BUT..." on "catch"; paper stack "2025 REVIEW" with magnifier on "review"; x2 badge tilts and gets NOT ALWAYS stamp on "doesn\'t"; puzzle with a missing slot, a puzzle-piece character pulled toward it on "itch" + URGE TO FINISH tag' },
    { id: 'plan', s: P_[11].s, e: P_[13].e, on: 'peach morning desk: grumpy nag-cloud with !! over the girl; notebook pops in with PLAN on "write", 3 lines tick in; on "quiets" the cloud shrinks and falls asleep (zzz); BEFORE IT\'S DONE tag on "before"' },
    { id: 'end', s: P_[14].s, e: P_[14].e, on: 'night study again (loop to hook): girl with the thought bubble, empty box blinking; WHAT\'S YOURS? headline; COMMENT! tag + confetti on "now"' },
  ];
  const DURATION = P_[P_.length - 1].e + 1.0;

  // ---------- palettes ----------
  const GIRL = { skin: '#ffe3cf', skinS: '#f4c3a6', hair: '#3d4f7a', hairS: '#2c3a5e', top: '#ffb3c7', topS: '#ef8fa9', iris: '#5a7bd6' };
  const WAIT = { skin: '#ffdcc4', skinS: '#efbb9b', hair: '#6b4630', hairS: '#4e3121', top: '#ffffff', topS: '#e7dfd6', vest: '#3b3f5c', vestS: '#2a2d44', iris: '#4e9a6e' };
  const BLU = { skin: '#ffe0c9', skinS: '#f0bea0', hair: '#4a3328', hairS: '#33231b', top: '#f6f7ff', topS: '#d9dcf0', iris: '#8a5a3c' };

  // ---------- chibi person (origin = feet centre) ----------
  function limb(ctx, sx, sy, ang, len, wd, col, colS, hand) {
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(ang);
    cel(ctx, rrP(-wd / 2, 0, wd, len, wd / 2), col, colS, -4, -4, 4);
    if (hand) cel(ctx, ellP(0, len, wd * 0.62, wd * 0.62), hand[0], hand[1], -3, -3, 4);
    ctx.restore();
  }
  function person(ctx, x, y, s, P, o = {}) {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.sx || 1), s * (o.sy || 1));
    const hy = -330, hr = 125;
    // back hair
    if (P.style === 'bob') cel(ctx, rrP(-150, hy - 140, 300, 250, [140, 140, 50, 50]), P.hair, P.hairS, -10, -10, 5);
    if (P.style === 'wave') cel(ctx, rrP(-148, hy - 135, 296, 215, [140, 140, 70, 70]), P.hair, P.hairS, -10, -10, 5);
    // legs + body
    if (!o.noLegs) { limb(ctx, -38, -80, 0, 80, 36, P.legs || '#5a5f86', P.legsS || '#444868'); limb(ctx, 38, -80, 0, 80, 36, P.legs || '#5a5f86', P.legsS || '#444868'); }
    const aL = o.aL != null ? o.aL : 0.35, aR = o.aR != null ? o.aR : -0.35;
    limb(ctx, -78, -200, aL, 105, 34, P.top, P.topS, [P.skin, P.skinS]);
    limb(ctx, 78, -200, aR, 105, 34, P.top, P.topS, [P.skin, P.skinS]);
    const body = roundPoly([[-80, -215], [80, -215], [100, -70], [-100, -70]], 30);
    cel(ctx, body, P.top, P.topS, -8, -8, 5);
    if (P.vest) { const v = roundPoly([[-70, -205], [-18, -205], [0, -120], [18, -205], [70, -205], [88, -80], [-88, -80]], 18); cel(ctx, v, P.vest, P.vestS, -6, -6, 4.5); }
    if (P.apron) cel(ctx, rrP(-80, -110, 160, 120, 14), '#ffffff', '#e4ddd4', -5, -5, 4);
    if (P.coat) { ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, -205); ctx.lineTo(0, -75); ctx.stroke(); ctx.restore(); cel(ctx, rrP(36, -170, 30, 26, 6), C.sky, C.skyS, -2, -2, 3.5); }
    if (P.bow) { const b = new Path2D(); b.moveTo(0, -205); b.lineTo(-34, -222); b.lineTo(-34, -188); b.closePath(); b.moveTo(0, -205); b.lineTo(34, -222); b.lineTo(34, -188); b.closePath(); cel(ctx, b, '#c0475a', '#97303f', -2, -2, 4); cel(ctx, ellP(0, -205, 9, 9), '#c0475a', '#97303f', -1, -1, 3.5); }
    if (P.collar) { const c = new Path2D(); c.moveTo(-50, -215); c.quadraticCurveTo(-20, -180, 0, -210); c.quadraticCurveTo(20, -180, 50, -215); c.closePath(); cel(ctx, c, '#ffffff', '#ece6f0', -2, -2, 4); }
    // head
    cel(ctx, ellP(-hr + 4, hy + 10, 22, 30), P.skin, P.skinS, -3, -3, 4); cel(ctx, ellP(hr - 4, hy + 10, 22, 30), P.skin, P.skinS, -3, -3, 4);
    cel(ctx, ellP(0, hy, hr, hr * 0.96), P.skin, P.skinS, -10, -12, 5);
    // front hair
    if (P.style === 'bob' || P.style === 'wave') {
      const f = new Path2D(); f.moveTo(-hr - 18, hy + 30); f.bezierCurveTo(-hr - 20, hy - 150, hr + 20, hy - 150, hr + 18, hy + 30);
      const n = 6; for (let i = n; i >= 0; i--) { const xx = -hr - 18 + (2 * hr + 36) * i / n, yy = hy - 40 + (i % 2 ? 26 : -4) + (i === 0 || i === n ? 70 : 0); f.lineTo(xx, yy); }
      f.closePath(); cel(ctx, f, P.hair, P.hairS, -8, -10, 5);
      shine(ctx, -50, hy - 85, 30, 9, -0.25, 0.7);
      if (P.clip) { sparkle(ctx, 92, hy - 72, 22, C.butter, 0.2, 3.5); }
    } else if (P.style === 'slick') {
      const f = new Path2D(); f.moveTo(-hr - 6, hy + 10); f.bezierCurveTo(-hr - 14, hy - 150, hr + 14, hy - 150, hr + 6, hy + 10); f.quadraticCurveTo(hr - 20, hy - 60, 10, hy - 72); f.quadraticCurveTo(-60, hy - 90, -hr - 6, hy + 10); f.closePath();
      cel(ctx, f, P.hair, P.hairS, -8, -10, 5); shine(ctx, -30, hy - 100, 34, 9, -0.2, 0.75);
    }
    // face
    const look = o.look || [0, 0];
    eye(ctx, -50, hy + 8, 33, 42, P.iris, o.L || 'normal', -1, look);
    eye(ctx, 50, hy + 8, 33, 42, P.iris, o.R || o.L || 'normal', 1, look);
    if (P.glasses) { ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(-50, hy + 8, 48, 0, TAU); ctx.moveTo(98, hy + 8); ctx.arc(50, hy + 8, 48, 0, TAU); ctx.moveTo(-2, hy + 4); ctx.lineTo(2, hy + 4); ctx.stroke(); ctx.restore(); }
    blush(ctx, -82, hy + 52, 22, 12); blush(ctx, 82, hy + 52, 22, 12);
    mouth(ctx, 0, hy + 66, 16, o.mouth || 'smile');
    if (P.stache) { const m = new Path2D(); m.moveTo(0, hy + 48); m.bezierCurveTo(-20, hy + 36, -50, hy + 40, -58, hy + 58); m.bezierCurveTo(-36, hy + 52, -16, hy + 58, 0, hy + 54); m.bezierCurveTo(16, hy + 58, 36, hy + 52, 58, hy + 58); m.bezierCurveTo(50, hy + 40, 20, hy + 36, 0, hy + 48); cel(ctx, m, P.hair, P.hairS, -2, -2, 3.5); }
    ctx.restore();
  }
  const girl = (ctx, x, y, s, o) => person(ctx, x, y, s, { ...GIRL, style: 'bob', clip: true, collar: true }, o);
  const waiter = (ctx, x, y, s, o) => person(ctx, x, y, s, { ...WAIT, style: 'slick', vest: true, bow: true, apron: true, stache: true, legs: '#3b3f5c', legsS: '#2a2d44' }, o);
  const bluma = (ctx, x, y, s, o) => person(ctx, x, y, s, { ...BLU, style: 'wave', coat: true, collar: false, glasses: true, legs: '#6b5a7a', legsS: '#54466a' }, o);

  // ---------- props ----------
  function checkMark(ctx, x, y, s, col = C.mintD) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(-6, 18); ctx.lineTo(26, -20);
    ctx.strokeStyle = C.plum; ctx.lineWidth = 17; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.stroke(); ctx.restore();
  }
  // hook checklist bubble
  function listBubble(ctx, x, y, s, t, shakeT, tickK = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    union(ctx, [cloudP(0, 0, 3.6)], C.white, 5);
    const rows = [['HOMEWORK', 1], ['EMAILS', 1], ['THAT ONE TASK', 0]];
    rows.forEach(([lbl, done], i) => {
      const yy = -110 + i * 110; let dx = 0, rot = 0;
      if (!done && t > shakeT) { const u = t - shakeT; dx = Math.sin(u * 40) * 10 * Math.exp(-u * 1.5) + Math.sin(t * 7) * 3; rot = Math.sin(u * 30) * 0.06 * Math.exp(-u * 2); }
      ctx.save(); ctx.translate(dx, 0); ctx.rotate(rot);
      cel(ctx, rrP(-250, yy - 36, 72, 72, 16), done ? C.mint : C.pink, done ? C.mintS : C.pinkS, -3, -3, 4.5);
      if (done || tickK > 0.5) checkMark(ctx, -214, yy, 1.1);
      ctx.font = `700 ${i === 2 ? 52 : 48}px ${FONT}`; ctx.fillStyle = done ? H.rgba(C.plum, 0.55) : C.plum; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(lbl, -150, yy + 3);
      if (done) { ctx.strokeStyle = H.rgba(C.plum, 0.55); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-154, yy + 2); ctx.lineTo(-150 + ctx.measureText(lbl).width + 4, yy + 2); ctx.stroke(); }
      ctx.restore();
    });
    if (tickK <= 0.5) qmark(ctx, 300, -150, 130, t, -1, 0.7);
    ctx.restore();
    // trailing thought dots
    union(ctx, [ellP(x - 150 * s, y + 330 * s, 30 * s, 26 * s)], C.white, 5); union(ctx, [ellP(x - 200 * s, y + 420 * s, 18 * s, 16 * s)], C.white, 5);
  }
  function desk(ctx, y, top = '#d9a77c', topS = '#b7845c') {
    cel(ctx, rrP(-40, y, W + 80, 60, 18), top, topS, -6, -6, 5);
    cel(ctx, rrP(60, y + 60, 60, 400, 10), topS, H.rgba(H.mix(topS, C.plum, 0.25)), -4, -4, 5);
    cel(ctx, rrP(W - 120, y + 60, 60, 400, 10), topS, H.rgba(H.mix(topS, C.plum, 0.25)), -4, -4, 5);
  }
  function lamp(ctx, x, y, s, t, glow = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const g = ctx.createRadialGradient(40, -150, 10, 40, -60, 380); g.addColorStop(0, `rgba(255,236,170,${0.55 * glow})`); g.addColorStop(1, 'rgba(255,236,170,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-20, -170); ctx.lineTo(260, 120); ctx.lineTo(-260, 120); ctx.closePath(); ctx.fill();
    ctx.lineCap = 'round'; ctx.strokeStyle = C.plum; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-60, -150); ctx.lineTo(20, -230); ctx.stroke();
    ctx.strokeStyle = '#7fb6c9'; ctx.lineWidth = 12; ctx.stroke();
    cel(ctx, rrP(-70, -10, 140, 26, 12), '#7fb6c9', '#5a93a8', -3, -3, 4.5);
    const sh = new Path2D(); sh.moveTo(-10, -260); sh.lineTo(70, -250); sh.lineTo(110, -160); sh.lineTo(-40, -180); sh.closePath();
    cel(ctx, roundPoly([[-10, -265], [70, -255], [115, -160], [-45, -182]], 16), C.butter, C.butterS, -4, -4, 4.5);
    ctx.restore();
  }
  function nightRoom(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#6c63a8'); g.addColorStop(0.55, '#a99bd6'); g.addColorStop(1, '#d9c6e8');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    // window with moon
    cel(ctx, rrP(700, 1000, 300, 340, 30), '#3c3f86', '#2e3170', -6, -6, 5);
    ctx.save(); ctx.clip(rrP(700, 1000, 300, 340, 30)); ctx.fillStyle = '#fff6d6'; ctx.fill(ellP(900, 1090, 46, 46)); ctx.fillStyle = '#3c3f86'; ctx.fill(ellP(922, 1078, 42, 42)); ctx.restore();
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(850, 1000); ctx.lineTo(850, 1340); ctx.moveTo(700, 1170); ctx.lineTo(1000, 1170); ctx.stroke(); ctx.restore();
    twinkles(ctx, W, HH, t, 41, 14, (x, y) => y > 600 && y < 1500 && x > 120 && x < 960);
    // shelf
    cel(ctx, rrP(60, 1060, 260, 22, 8), '#c99a72', '#a87a55', -3, -3, 4);
    [['#ff9db4', 40], ['#93d4b0', 34], ['#ffe08a', 46], ['#b3a8f0', 30]].forEach(([c, wd], i) => cel(ctx, rrP(80 + i * 56, 1060 - 90 - (i % 2) * 14, wd, 90 + (i % 2) * 14, 6), c, H.rgba(H.mix(c, C.plum, 0.2)), -2, -2, 4));
  }
  // order ticket
  function ticket(ctx, x, y, s, icon, rot = 0, unpaid = true) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const p = new Path2D(); p.moveTo(-90, -110); p.lineTo(90, -110); p.lineTo(90, 100);
    for (let i = 0; i < 6; i++) p.lineTo(90 - 30 * i - 15, 100 + (i % 2 ? 0 : 14)), p.lineTo(90 - 30 * (i + 1), 100);
    p.closePath(); cel(ctx, p, C.cream, C.creamS, -5, -5, 4.5);
    ctx.save(); ctx.translate(0, -20);
    if (icon === 'coffee') { cel(ctx, rrP(-40, -30, 80, 70, [6, 6, 26, 26]), C.white, C.creamS, -3, -3, 4); ctx.save(); ctx.lineWidth = 9; ctx.strokeStyle = C.plum; ctx.beginPath(); ctx.arc(46, 4, 18, -1.3, 1.3); ctx.stroke(); ctx.restore(); cel(ctx, ellP(0, -30, 40, 10), '#8a5a3c', '#6b4630', 0, 0, 4); cel(ctx, ellP(0, 46, 64, 12), C.white, C.creamS, -2, -2, 4); }
    if (icon === 'cake') { const c = new Path2D(); c.moveTo(-55, 40); c.lineTo(55, 40); c.lineTo(55, -10); c.lineTo(-55, -40); c.closePath(); cel(ctx, c, '#ffe0c7', C.peachS, -3, -3, 4); cel(ctx, rrP(-55, 2, 110, 12, 4), C.pinkD, C.pinkS, 0, 0, 3); cel(ctx, ellP(-30, -50, 14, 14), C.red, '#d43f3f', -2, -2, 3.5); }
    if (icon === 'pretzel') { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = C.plum; ctx.lineWidth = 30; const pp = () => { ctx.beginPath(); ctx.moveTo(-40, 40); ctx.bezierCurveTo(-90, -10, -60, -60, -20, -40); ctx.bezierCurveTo(20, -20, 30, 30, 0, 40); ctx.bezierCurveTo(-30, 30, -20, -20, 20, -40); ctx.bezierCurveTo(60, -60, 90, -10, 40, 40); }; pp(); ctx.stroke(); ctx.strokeStyle = '#c98a5c'; ctx.lineWidth = 18; pp(); ctx.stroke(); ctx.restore(); }
    ctx.restore();
    if (unpaid) { ctx.save(); ctx.rotate(-0.12); tag(ctx, 0, 62, 'UNPAID', C.butter, 1, 30); ctx.restore(); }
    ctx.restore();
  }
  function stampPaid(ctx, x, y, t, t0) {
    const u = t - t0; if (u < 0) return;
    const k = u < 0.12 ? 2.4 - 1.4 * (u / 0.12) : 1 + Math.exp(-u * 10) * Math.sin(u * 40) * 0.05;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.18); ctx.scale(k, k);
    ctx.lineJoin = 'round'; ctx.strokeStyle = C.red; ctx.lineWidth = 14; ctx.strokeRect(-210, -80, 420, 160);
    kText(ctx, 'PAID!', 0, 40, 120, { fill: C.red, line: C.white, outer: C.plum, ow: 0.08, lw: 0.14 });
    ctx.restore();
  }
  function poof(ctx, x, y, t, t0, seed) {
    const u = t - t0; if (u < 0 || u > 0.9) return;
    const r = H.rng(seed); ctx.save(); ctx.globalAlpha = 1 - u / 0.9;
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + r() * 0.5, d = 30 + u * 150; ctx.fillStyle = C.white; const p = ellP(x + Math.cos(a) * d, y + Math.sin(a) * d, 40 * (1 - u * 0.6), 40 * (1 - u * 0.6)); ctx.fill(p); ol(ctx, p, 3); }
    ctx.restore();
    for (let i = 0; i < 4; i++) sparkle(ctx, x + Math.cos(i * 1.6) * (40 + u * 200), y + Math.sin(i * 1.6) * (40 + u * 200), 26 * (1 - u), C.butter, u * 3, 3.5);
  }
  function cafe(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#f6c88c'); g.addColorStop(1, '#eaa36d'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    // dusk window
    cel(ctx, rrP(120, 520, 840, 560, 40), '#7fa6d9', '#6a8fc4', -6, -6, 6);
    ctx.save(); ctx.clip(rrP(120, 520, 840, 560, 40));
    const sg = ctx.createLinearGradient(0, 520, 0, 1080); sg.addColorStop(0, '#6e7fc8'); sg.addColorStop(0.6, '#e9a7b8'); sg.addColorStop(1, '#ffd29a'); ctx.fillStyle = sg; ctx.fillRect(120, 520, 840, 560);
    ctx.fillStyle = '#8c6f9e'; [[140, 860, 120, 220], [270, 800, 90, 280], [370, 880, 150, 200], [530, 780, 110, 300], [650, 840, 140, 240], [800, 800, 130, 280]].forEach(([x, y, w_, h_]) => { ctx.fillRect(x, y, w_, h_); ctx.fillRect(x + w_ * 0.3, y - 40, w_ * 0.4, 40); });
    ctx.fillStyle = 'rgba(255,240,180,0.9)'; const r = H.rng(5); for (let i = 0; i < 26; i++) ctx.fillRect(r.range(150, 920), r.range(820, 1060), 14, 18);
    ctx.restore();
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(540, 520); ctx.lineTo(540, 1080); ctx.stroke(); ctx.restore();
    kText(ctx, 'CAFÉ', 540, 640, 64, { fill: C.butter, line: '#c0475a', outer: C.plum, ow: 0.08, lw: 0.16 });
    // wainscot
    cel(ctx, rrP(-20, 1360, W + 40, 600, 0), '#4f9a94', '#3d7e79', -8, -8, 5);
    ctx.save(); ctx.strokeStyle = H.rgba(C.plum, 0.5); ctx.lineWidth = 5; for (let x = 60; x < W; x += 160) { ctx.strokeRect(x, 1420, 110, 300); } ctx.restore();
    // hanging lamps
    [220, 860].forEach((lx, i) => { ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, 200 + Math.sin(t * 1.5 + i) * 4); ctx.stroke(); ctx.restore();
      const lg = ctx.createRadialGradient(lx, 250, 10, lx, 260, 260); lg.addColorStop(0, 'rgba(255,240,190,0.6)'); lg.addColorStop(1, 'rgba(255,240,190,0)'); ctx.fillStyle = lg; ctx.fillRect(lx - 260, 0, 520, 520);
      cel(ctx, roundPoly([[lx - 30, 200], [lx + 30, 200], [lx + 80, 270], [lx - 80, 270]], 12), '#c0475a', '#97303f', -3, -3, 4.5); cel(ctx, ellP(lx, 276, 22, 16), C.butter, C.butterS, -2, -2, 3.5); });
  }
  // 1927 lab
  function lab(ctx, t, camX = 0) {
    ctx.fillStyle = '#d7f1e4'; ctx.fillRect(0, 0, W, HH);
    const sx = 66, sy = 48; ctx.fillStyle = '#c3e8d5';
    for (let j = 0; j < HH / sy + 1; j++) for (let i = -1; i < W / sx + 2; i++) ctx.fill(ellP(i * sx + (j & 1 ? sx / 2 : 0) - (camX * 0.3) % sx, j * sy, 7, 7));
    ctx.save(); ctx.translate(-camX * 0.5, 0);
    cel(ctx, rrP(80, 470, 920, 420, 30), '#3f6b5c', '#335a4d', -6, -6, 6);
    cel(ctx, rrP(80, 470, 920, 420, 30), '#4b7a69', '#3f6b5c', -6, -6, 0);
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(140, 820); ctx.lineTo(260, 820); ctx.moveTo(820, 560); ctx.lineTo(950, 560); ctx.moveTo(840, 610); ctx.lineTo(930, 610); ctx.stroke(); ctx.restore();
    cel(ctx, rrP(-40, 1500, W + 900, 500, 0), '#c9a3e0', '#ad86c8', -8, -8, 5);
    ctx.restore();
  }
  function taskCard(ctx, x, y, s, state, k, t, i) {
    // state: 0 plain, 1 done (tick), 2 interrupted (half bar + pause)
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const cols = [C.sky, C.pink, C.butter, C.lav, C.mint];
    const c = cols[i % 5], cS = [C.skyS, C.pinkS, C.butterS, C.lavS, C.mintS][i % 5];
    cel(ctx, rrP(-58, -58, 116, 116, 18), c, cS, -4, -4, 4.5);
    // tiny icon: puzzle-ish dots
    ctx.fillStyle = H.rgba(C.plum, 0.6); for (let j = 0; j < 3; j++) ctx.fill(ellP(-26 + j * 26, -18, 9, 9));
    cel(ctx, rrP(-42, 18, 84, 20, 10), C.white, C.creamS, 0, 0, 3.5);
    const fill = state === 1 ? 1 : state === 2 ? 0.5 : 0;
    if (fill > 0) { ctx.save(); ctx.fillStyle = state === 1 ? C.mintD : C.pinkD; ctx.fill(rrP(-40, 20, 80 * fill * k, 16, 8)); ctx.restore(); }
    ctx.restore();
    if (state === 1 && k > 0.6) checkMark(ctx, x + 40 * s, y - 44 * s, 0.9 * s);
    if (state === 2 && k > 0.6) { ctx.save(); ctx.translate(x + 42 * s, y - 44 * s); cel(ctx, ellP(0, 0, 26 * s, 26 * s), C.red, '#d43f3f', -2, -2, 4); ctx.fillStyle = C.white; ctx.fillRect(-11 * s, -12 * s, 8 * s, 24 * s); ctx.fillRect(3 * s, -12 * s, 8 * s, 24 * s); ctx.restore(); }
  }
  const GRID = (() => { const out = []; const rows = [6, 6, 5, 5]; rows.forEach((n, r) => { for (let c = 0; c < n; c++) out.push([540 + (c - (n - 1) / 2) * 150, 860 + r * 150]); }); return out; })();
  function barGuy(ctx, x, base, hgt, col, colS, lbl, t, face, ph) {
    if (hgt <= 2) return;
    cel(ctx, rrP(x - 110, base - hgt, 220, hgt, [40, 40, 10, 10]), col, colS, -8, -8, 5);
    const fy = base - hgt + Math.min(90, hgt * 0.5);
    if (hgt > 80) { eye(ctx, x - 40, fy, 20, 26, '#4a3328', face, -1, [0, -0.2]); eye(ctx, x + 40, fy, 20, 26, '#4a3328', face, 1, [0, -0.2]); mouth(ctx, x, fy + 42, 12, face === 'happy' ? 'smile' : 'w'); }
    tag(ctx, x, base + 60, lbl, C.white, 1, 46);
  }
  function rainWindow(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#5e6f8f'); g.addColorStop(1, '#a7b4c8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.strokeStyle = 'rgba(225,235,250,0.5)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; const r = H.rng(23);
    for (let i = 0; i < 60; i++) { const x = r.range(0, W), sp = r.range(900, 1400), y = (r.range(0, HH) + t * sp) % (HH + 100) - 50; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 50); ctx.stroke(); }
    ctx.restore();
    cel(ctx, rrP(-40, 1480, W + 80, 500, 0), '#8796ad', '#6f7d94', -8, -8, 5);
  }
  function paperStack(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (let i = 4; i >= 0; i--) cel(ctx, rrP(-170 + i * 8, -200 + i * 14, 340, 420, 16), C.white, '#e1e5ee', -4, -4, 4.5);
    kText(ctx, '2025', 0, -90, 92, { fill: C.butter, line: C.skyD, outer: C.plum, ow: 0.08, lw: 0.16 });
    kText(ctx, 'REVIEW', 0, 0, 64, { fill: C.white, line: C.skyD, outer: C.plum, ow: 0.08, lw: 0.16 });
    ctx.fillStyle = H.rgba(C.plum, 0.35); for (let i = 0; i < 4; i++) ctx.fillRect(-120, 50 + i * 34, 240 - (i % 2) * 60, 12);
    ctx.restore();
  }
  function magnifier(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.rotate(0.8); cel(ctx, rrP(-18, 70, 36, 150, 16), '#c0475a', '#97303f', -3, -3, 4.5); ctx.restore();
    ctx.save(); ctx.fillStyle = 'rgba(210,235,255,0.5)'; ctx.fill(ellP(0, 0, 80, 80)); ctx.restore(); ol(ctx, ellP(0, 0, 80, 80), 9); ol(ctx, ellP(0, 0, 80, 80), 4, '#ffd27a');
    shine(ctx, -30, -30, 22, 10, -0.7, 0.8); ctx.restore();
  }
  function puzzlePieceP(sz) {
    const p = new Path2D(), k = sz;
    p.moveTo(-k, -k); p.lineTo(-k * 0.3, -k); p.arc(0, -k, k * 0.3, Math.PI, 0); p.lineTo(k, -k); p.lineTo(k, -k * 0.3); p.arc(k, 0, k * 0.3, -Math.PI / 2, Math.PI / 2); p.lineTo(k, k); p.lineTo(-k, k); p.closePath();
    return p;
  }
  function puzzle(ctx, x, y, s, t, pieceK, pieceT) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const cols = [[C.mint, C.mintS], [C.sky, C.skyS], [C.butter, C.butterS], [C.lav, C.lavS], [C.peach, C.peachS], [C.pink, C.pinkS]];
    let n = 0; for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { const px = (i - 1) * 180, py = (j - 0.5) * 180; if (i === 2 && j === 1) { ctx.save(); ctx.setLineDash([16, 14]); ol(ctx, rrP(px - 85, py - 85, 170, 170, 14), 4, C.plum); ctx.restore(); continue; } cel(ctx, rrP(px - 85, py - 85, 170, 170, 14), cols[n][0], cols[n][1], -5, -5, 4.5); n++; }
    // the missing piece, pulled toward its slot
    const tx = 180, ty = 90, sx = 360, sy = 560, u = H.ease.out(H.clamp(pieceK));
    const px = H.lerp(sx, tx, u * 0.75), py = H.lerp(sy, ty, u * 0.75) + Math.sin(t * 6) * 6;
    ctx.save(); ctx.translate(px, py); ctx.rotate(0.25 * (1 - u));
    cel(ctx, puzzlePieceP(78), C.pink, C.pinkS, -5, -5, 5);
    eye(ctx, -26, -6, 15, 19, '#c0475a', 'normal', -1, [-0.6, -0.6]); eye(ctx, 22, -6, 15, 19, '#c0475a', 'normal', 1, [-0.6, -0.6]); mouth(ctx, -2, 30, 10, 'o');
    ctx.restore();
    if (u > 0.05) { speedLinesDir(ctx, px + 60, py + 60, -0.9, t); }
    ctx.restore();
  }
  function speedLinesDir(ctx, x, y, ang, t) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang + Math.PI); ctx.strokeStyle = C.white; ctx.lineCap = 'round';
    for (let i = 0; i < 5; i++) { const o = (t * 600 + i * 80) % 200; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(40 + o, (i - 2) * 30); ctx.lineTo(120 + o, (i - 2) * 30); ctx.stroke(); }
    ctx.restore();
  }
  function morningRoom(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#ffd9c2'); g.addColorStop(1, '#ffeedd'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#fff8e0';
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(900 - i * 120, 0); ctx.lineTo(1080 - i * 120, 0); ctx.lineTo(500 - i * 160, HH); ctx.lineTo(300 - i * 160, HH); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    // plant
    cel(ctx, rrP(860, 1130, 120, 120, [10, 10, 30, 30]), '#e08a6a', '#c46f52', -4, -4, 4.5);
    [[-0.6, 920], [0, 920], [0.6, 920]].forEach(([a]) => { ctx.save(); ctx.translate(920, 1135); ctx.rotate(a); cel(ctx, ellP(0, -80, 30, 80), '#8fd19e', '#6cb27e', -4, -4, 4); ctx.restore(); });
  }
  function nagCloud(ctx, x, y, s, t, calm) {
    // calm 0 = angry rumble, 1 = asleep and small
    const sc = s * H.lerp(1, 0.55, calm), sh = (1 - calm) * Math.sin(t * 40) * 6;
    ctx.save(); ctx.translate(x + sh, y); ctx.scale(sc, sc);
    const col = H.rgba(H.mix('#8f8fb3', '#dcd6ff', calm)), colS = H.rgba(H.mix('#6f6f96', '#b3a8f0', calm));
    cel(ctx, cloudP(0, 0, 1.6), col, colS, -8, -8, 5);
    if (calm < 0.5) { eye(ctx, -50, 0, 18, 22, '#333', 'normal', -1, [0, 0]); eye(ctx, 50, 0, 18, 22, '#333', 'normal', 1, [0, 0]); ctx.save(); ctx.strokeStyle = C.dark; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-76, -40); ctx.lineTo(-26, -22); ctx.moveTo(76, -40); ctx.lineTo(26, -22); ctx.stroke(); ctx.restore(); mouth(ctx, 0, 50, 18, 'wobble'); }
    else { eye(ctx, -50, 0, 18, 22, '#333', 'blink', -1); eye(ctx, 50, 0, 18, 22, '#333', 'blink', 1); mouth(ctx, 0, 44, 10, 'w'); }
    ctx.restore();
    if (calm < 0.5) { kana(ctx, '!!', x + 200 * s, y - 120 * s, 110 * s, 0.2, 1, C.butter); vein(ctx, x - 180 * s, y - 110 * s, 1.4 * s); }
    else zzz(ctx, x + 90 * sc, y - 60 * sc, t);
  }
  function zzz(ctx, x, y, t) { for (let i = 0; i < 3; i++) { const u = ((t * 0.6 + i / 3) % 1); ctx.save(); ctx.globalAlpha = u < 0.8 ? 1 : (1 - u) / 0.2; kText(ctx, 'z', x + u * 90 + i * 10, y - u * 160, 54 + i * 12, { fill: C.lav, line: C.lavD, outer: C.plum, ow: 0.08, lw: 0.18, shadow: false }); ctx.restore(); } }
  function notebook(ctx, x, y, s, t, t0, lines) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.04);
    cel(ctx, rrP(-260, -300, 520, 600, 24), C.white, '#ece6f0', -6, -6, 5);
    ctx.save(); ctx.strokeStyle = '#a9c8ef'; ctx.lineWidth = 4; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(-230, -160 + i * 70); ctx.lineTo(230, -160 + i * 70); ctx.stroke(); } ctx.restore();
    for (let i = 0; i < 6; i++) cel(ctx, ellP(-200 + i * 80, -300, 16, 22), '#c9c3d6', '#a8a1ba', 0, 0, 4);
    kText(ctx, 'PLAN', 0, -180, 100, { fill: C.butter, line: C.pinkD, outer: C.plum, ow: 0.08, lw: 0.16 });
    lines.forEach(([str, tl], i) => { if (t < tl) return; const p = pop(t, tl, 1.2); const yy = -60 + i * 120;
      ctx.save(); ctx.translate(-190, yy); ctx.scale(p.sx, p.sy); cel(ctx, rrP(-30, -30, 60, 60, 12), C.mint, C.mintS, -3, -3, 4); ctx.restore();
      ctx.font = `700 54px ${FONT}`; ctx.fillStyle = C.plum; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      const full = ctx.measureText(str).width, k = H.clamp((t - tl) / 0.45);
      ctx.save(); ctx.beginPath(); ctx.rect(-140, yy - 40, full * k + 4, 80); ctx.clip(); ctx.fillText(str, -140, yy + 2); ctx.restore(); });
    ctx.restore();
  }
  function pencil(ctx, x, y, s, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    cel(ctx, rrP(-16, -200, 32, 170, 6), C.butterD, C.butterS, -3, -3, 4.5);
    const tip = new Path2D(); tip.moveTo(-16, -30); tip.lineTo(16, -30); tip.lineTo(0, 10); tip.closePath(); cel(ctx, tip, C.peach, C.peachS, -2, -2, 4);
    cel(ctx, rrP(-16, -232, 32, 34, 8), C.pink, C.pinkS, -2, -2, 4.5);
    ctx.restore();
  }

  // ---------- scenes ----------
  const sceneT = [0, P_[1].s - 0.2, P_[3].s - 0.15, P_[8].s - 0.15, P_[11].s - 0.15, P_[14].s - 0.15];
  const push = (ctx, t, s0, dur, z = 0.06, cx = 540, cy = 1000) => { const k = 1 + z * H.ease.inOut(H.clamp((t - s0) / dur)); ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-cx, -cy); };
  const scenes = [
    // 0: hook (complete at t = 0)
    { s: sceneT[0], draw(ctx, t) {
      nightRoom(ctx, t);
      const fg = w(0, 'forget') - 0.15, nv = w(0, 'never') - 0.15;
      ctx.save(); push(ctx, t, 0, 3.4, 0.05, 540, 1050);
      lamp(ctx, 170, 1420, 1.0, t, 1);
      girl(ctx, 540, 1700 + Math.sin(t * 2.4) * 4, 1.25, { t, L: t > fg ? 'swirl' : 'normal', mouth: t > fg ? 'wobble' : 'o', look: [0.2, -0.8], aL: 0.9, aR: -0.9 });
      desk(ctx, 1480, '#c99572', '#a87452');
      cel(ctx, rrP(770, 1420, 210, 64, 10), C.sky, C.skyS, -3, -3, 4.5); cel(ctx, rrP(790, 1376, 180, 48, 10), C.pink, C.pinkS, -3, -3, 4.5);
      sweat(ctx, 700, 1150, 1.4, 0.3);
      listBubble(ctx, 560, 820 + Math.sin(t * 2) * 6, 0.95, t, nv);
      if (t > fg) impactLines(ctx, 540, 1250, 230, t, fg, 12);
      ctx.restore();
      ctx.save(); ctx.translate(540, 285); ctx.rotate(Math.sin(t * 3) * 0.015);
      fitText(ctx, 'STUCK ON', 0, 0, 130, 960, { fill: C.white, line: C.lavD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
      ctx.save(); ctx.translate(540, 445); ctx.rotate(-0.04 + Math.sin(t * 4) * 0.02);
      fitText(ctx, 'REPEAT?!', 0, 0, 160, 960, { fill: C.butter, line: C.pinkD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
    } },
    // 1: waiter
    { s: sceneT[1], draw(ctx, t) {
      cafe(ctx, t);
      const wa = w(1, 'waiter') - 0.15, un = w(1, 'unpaid') - 0.15, pa = w(2, 'paid') - 0.15, va = w(2, 'vanished') - 0.15;
      ctx.save(); push(ctx, t, sceneT[1], 7, 0.07, 540, 1150);
      const blank = t > va;
      waiter(ctx, 540, 1720 + Math.sin(t * 2.6) * 4, 1.3, { t, L: blank ? 'shock' : 'happy', mouth: blank ? 'flat' : 'smile', aL: 0.25, aR: -0.25, look: [0, -0.3] });
      // orbiting tickets
      const icons = ['coffee', 'cake', 'pretzel'];
      icons.forEach((ic, i) => {
        const a = -Math.PI / 2 + (i - 1) * 0.95 + Math.sin(t * 1.4 + i) * 0.05, R = 400;
        const x = 540 + Math.cos(a) * R, y = 1060 + Math.sin(a) * R * 0.75;
        const tl = un + i * 0.12, pp = pop(t, tl, 1.2);
        if (t > va) return;
        if (pp.s <= 0 && t < tl) { if (t > P_[1].s + 0.4) return; }
        const s0 = t < tl ? (t > wa ? 0 : 0) : 1;
        const sc = t >= tl ? Math.min(pp.sx, 1.2) : 0;
        if (sc <= 0) return;
        ticket(ctx, x, y, 0.95 * sc, ic, (i - 1) * 0.18, t < pa);
      });
      ctx.restore();
      if (t > wa) label(ctx, 'THE WAITER', 540, 1610, 50, t, wa, C.butter);
      if (t > pa && t < va + 0.2) stampPaid(ctx, 540, 820, t, pa);
      if (t > va) { [-0.95, 0, 0.95].forEach((d, i) => { const a = -Math.PI / 2 + d; poof(ctx, 540 + Math.cos(a) * 400, 1060 + Math.sin(a) * 300, t, va, 30 + i); }); qmark(ctx, 820, 900, 150, t, va + 0.15, 0.4); qmark(ctx, 260, 920, 120, t, va + 0.25, 1.2); }
      headline(ctx, t, [['EVERY ORDER', w(1, 'every') - 0.15, 120, C.pinkD], ['PAID = GONE', pa, 130, '#c0475a']], 300);
    } },
    // 2: lab (1927, Bluma, 22 tasks, recall bars)
    { s: sceneT[2], draw(ctx, t) {
      const y27 = w(3, 'twentyseven') - 0.15, bl = w(4, 'bluma') - 0.15, tw = w(5, 'twentytwo') - 0.15, st = w(6, 'stopped') - 0.15, ha = w(6, 'half') - 0.15;
      const rc = w(7, 'recalled') - 0.15, un = w(7, 'unfinished') - 0.15, tc = w(7, 'twice') - 0.15;
      const pan = seg(t, tw - 0.5, tw + 0.1); // camera slides from Bluma to the grid
      const toBars = seg(t, P_[7].s - 0.35, P_[7].s + 0.15);
      lab(ctx, t, pan * 400);
      // year on chalkboard
      ctx.save(); ctx.translate(-pan * 200, 0);
      if (pan < 0.4) { ctx.globalAlpha = 1 - pan / 0.4; numPop(ctx, '1927', 540, 740, 220, t, y27, { line: C.mintD, fill: C.white }); }
      ctx.restore();
      // Bluma walks off-left as camera pans
      ctx.save(); ctx.translate(-pan * 800, 0);
      const bp = pop(t, P_[3].s - 0.1, 0.8);
      if (bp.s > 0) bluma(ctx, 540, 1760 + Math.sin(t * 2.2) * 4, 1.25 * Math.min(1, bp.s), { t, L: 'normal', mouth: 'smile', aR: -1.0, aL: 0.4, look: [0.5, -0.3] });
      if (bp.s > 0) { ctx.save(); ctx.translate(720, 1430); ctx.rotate(0.15); cel(ctx, rrP(-70, -90, 140, 180, 12), '#c99a72', '#a87a55', -3, -3, 4.5); cel(ctx, rrP(-55, -70, 110, 150, 6), C.white, C.creamS, -2, -2, 3.5); ctx.restore(); }
      if (t > bl) label(ctx, 'BLUMA ZEIGARNIK', 540, 1610, 50, t, bl, C.butter);
      ctx.restore();
      // the 22 task grid
      if (pan > 0 && toBars < 1) {
        ctx.save(); ctx.globalAlpha = 1 - toBars; ctx.translate((1 - pan) * 700, -toBars * 200);
        GRID.forEach(([x, y], i) => {
          const tl = tw + i * 0.03, p = pop(t, tl, 1);
          if (p.s <= 0) return;
          const state = t < st ? 0 : (i % 2 ? 2 : 1);
          const k = H.clamp((t - (st + (i % 11) * 0.06)) / 0.4);
          ctx.save(); ctx.translate(x, y); ctx.scale(p.sx, p.sy); taskCard(ctx, 0, 0, 1, state, state ? k : 0, t, i); ctx.restore();
        });
        ctx.restore();
        if (toBars < 0.5) { numPop(ctx, '22 TASKS', 540, 680, 130, t, tw, { line: C.skyD, fill: C.butter }); }
        if (t > ha && toBars < 0.5) { stampTag(ctx, 'HALF STOPPED', 540, 1520, 56, t, ha, C.pink, -0.04); }
      }
      // recall bars
      if (toBars > 0) {
        const base = 1440;
        const g1 = seg(t, rc, rc + 0.6) * 300, g2 = seg(t, un, un + 0.5) * 300 + seg(t, tc, tc + 0.35) * 300;
        barGuy(ctx, 300, base, g1, C.mint, C.mintS, 'DONE', t, 'normal', 0);
        barGuy(ctx, 780, base, g2, C.pink, C.pinkS, 'UNFINISHED', t, t > tc ? 'star' : 'normal', 1);
        if (t > tc) { numPop(ctx, '×2', 780, base - g2 - 60, 170, t, tc, { line: C.pinkD, fill: C.butter, rot: -0.08 }); burst(ctx, 780, base - g2 - 120, t, tc, 220); }
        headline(ctx, t, [['REMEMBERED', rc, 120, C.mintD]], 360);
      }
    } },
    // 3: the catch (muted)
    { s: sceneT[3], draw(ctx, t) {
      rainWindow(ctx, t);
      const ca = w(8, 'catch') - 0.15, rv = w(9, 'review') - 0.15, dn = w(9, 'doesnt') - 0.15, it = w(10, 'itch') - 0.15, fi = w(10, 'finish') - 0.15;
      const toPuz = seg(t, P_[10].s - 0.35, P_[10].s + 0.1);
      ctx.save(); ctx.translate(-toPuz * W, 0);
      if (t > rv - 0.05) { const p = pop(t, rv, 0.9); ctx.save(); ctx.translate(430, 1150); ctx.scale(p.sx, p.sy); paperStack(ctx, 0, 0, 1.15, t); ctx.restore(); magnifier(ctx, 660 + Math.sin(t * 2) * 20, 1330 + Math.cos(t * 2) * 14, 1.1 * Math.min(1, pop(t, rv + 0.2).s)); }
      // x2 badge carried over, then doubted
      const bx = 820, by = 820, tilt = seg(t, dn, dn + 0.3);
      ctx.save(); ctx.translate(bx, by); ctx.rotate(-0.08 + tilt * 0.35); ctx.translate(0, tilt * 30);
      kText(ctx, '×2', 0, 0, 160, { fill: H.rgba(H.mix(C.butter, '#b8c2d4', tilt)), line: H.rgba(H.mix(C.pinkD, '#7a869c', tilt)), outer: C.plum, ow: 0.08, lw: 0.16 });
      ctx.restore();
      if (t > dn) { qmark(ctx, bx + 120, by - 110, 110, t, dn + 0.1, 0.5); stampTag(ctx, 'NOT ALWAYS', 640, 1560, 64, t, dn, '#dfe6f2', -0.08); }
      ctx.restore();
      if (t > ca && t < P_[10].s) headline(ctx, t, [['BUT...', ca, 170, '#5a6a8a']], 380);
      // puzzle: the urge to finish
      if (toPuz > 0) {
        ctx.save(); ctx.translate((1 - toPuz) * W, 0);
        puzzle(ctx, 540, 980, 1.25, t, seg(t, it, it + 0.9), it);
        ctx.restore();
        headline(ctx, t, [['WHAT HOLDS UP', P_[10].s, 110, C.skyD], ['URGE TO FINISH', it, 120, C.pinkD]], 360);
        if (t > fi) stampTag(ctx, 'IT STICKS!', 540, 1590, 62, t, fi, C.butter, 0.04);
      }
    } },
    // 4: plan (peach morning)
    { s: sceneT[4], draw(ctx, t) {
      morningRoom(ctx, t);
      const wr = w(11, 'write') - 0.15, pl = w(11, 'plan') - 0.15, qu = w(12, 'quiets') - 0.15, bf = w(13, 'before') - 0.15;
      const calm = seg(t, qu, qu + 0.6);
      ctx.save(); push(ctx, t, sceneT[4], 6.5, 0.05, 540, 1100);
      girl(ctx, 260, 1780, 0.95, { t, L: calm > 0.5 ? 'happy' : 'normal', mouth: calm > 0.5 ? 'smile' : 'flat', aR: -1.2, aL: 0.5, look: [0.8, 0.2] });
      desk(ctx, 1560, '#e8b88e', '#c99570');
      const np = pop(t, wr, 0.9);
      if (np.s > 0) { ctx.save(); ctx.translate(640, 1230); ctx.scale(np.sx, np.sy); notebook(ctx, 0, 0, 1, t, wr, [['FIRST STEP', pl + 0.1], ['WHEN', pl + 0.7], ['WHERE', qu - 0.1]]); ctx.restore();
        pencil(ctx, 860 + Math.sin(t * 9) * 10, 1300 + Math.cos(t * 9) * 6, 1.0, 0.5); }
      ctx.restore();
      nagCloud(ctx, 300, 640, 1.0, t, calm);
      if (t < wr) headline(ctx, t, [['THE FIX?', P_[11].s - 0.05, 140, C.pinkD]], 340);
      else headline(ctx, t, [['MAKE A PLAN', wr, 130, C.mintD], ['NAGGING: OFF', qu, 120, C.lavD]], 340);
      if (t > bf) stampTag(ctx, "BEFORE IT'S DONE", 600, 1610, 54, t, bf, C.butter, -0.04);
      if (t > qu && t < qu + 1.4) burst(ctx, 300, 640, t, qu, 240);
    } },
    // 5: end (loop to hook)
    { s: sceneT[5], draw(ctx, t) {
      nightRoom(ctx, t);
      const ta = w(14, 'task') - 0.15, hd = w(14, 'head') - 0.15, nw = w(14, 'now') - 0.15;
      lamp(ctx, 170, 1420, 1.0, t, 1);
      girl(ctx, 540, 1700 + Math.sin(t * 2.4) * 4, 1.25, { t, L: t > nw ? 'happy' : 'normal', mouth: t > nw ? 'smile' : 'o', look: [0.2, -0.8], aL: 0.9, aR: -0.9 });
      desk(ctx, 1480, '#c99572', '#a87452');
      listBubble(ctx, 560, 840 + Math.sin(t * 2) * 6, 0.9, t, ta);
      headline(ctx, t, [["WHAT'S YOURS?", P_[14].s - 0.05, 140, C.pinkD]], 340);
      stampTag(ctx, 'COMMENT!', 540, 1580, 60, t, hd, C.mint, 0);
      if (t > nw) confetti(ctx, t, nw, 540, 900, 30, 91);
    } },
  ];
  // transitions: anime whip-pan (with speed lines) and star iris, alternating
  const CUTS = scenes.slice(1).map((sc, i) => ({ t: sc.s, kind: ['whip', 'star', 'whip', 'heart', 'whip'][i] }));
  const CUTW = 0.4;
  function whip(ctx, u, drawA, drawB) {
    const e = H.ease.inOut(u);
    ctx.save(); ctx.translate(-e * W, 0); drawA(); ctx.restore();
    ctx.save(); ctx.translate((1 - e) * W, 0); drawB(); ctx.restore();
    const k = Math.sin(u * Math.PI); if (k < 0.05) return;
    ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineCap = 'round'; const r = H.rng(9);
    for (let i = 0; i < 26; i++) { const y = r.range(0, HH), x = r.range(-200, W), l = r.range(200, 600); ctx.lineWidth = r.range(4, 12); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + l, y); ctx.stroke(); }
    ctx.restore();
  }
  function explainer(ctx, W_, H_, t0) {
    const t = q15(t0);
    let i = 0; for (let j = 0; j < CUTS.length; j++) if (t >= CUTS[j].t - CUTW / 2) i = j + 1;
    const c = CUTS[i - 1];
    if (c && t < c.t + CUTW / 2) {
      const u = (t - (c.t - CUTW / 2)) / CUTW;
      if (c.kind === 'whip') whip(ctx, u, () => scenes[i - 1].draw(ctx, t), () => scenes[i].draw(ctx, t));
      else { scenes[i - 1].draw(ctx, t); wipe(ctx, W_, H_, u, c.kind, 540, 1050, () => scenes[i].draw(ctx, t)); }
    } else scenes[i].draw(ctx, t);
  }
  function thumbnail(ctx) { scenes[0].draw(ctx, 2.0); }
  function scoreSound(k) {
    const pop_ = (at, f = 700, g = 0.6, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const big_ = (at, f = 'E6') => { k.play('ding', at, { f, gain: 0.35 }); pop_(at, 900, 0.8, 0, false); };
    CUTS.forEach((c) => { if (c.kind === 'whip') k.play('whoosh', c.t - 0.2, { dur: 0.4, gain: 0.3 }); else { k.noise(c.t - 0.2, { dur: 0.38, color: 'pink', filter: 'bandpass', f: [[0, 500], [0.38, 2400]], q: 0.9, gain: 0.24, a: 0.07 }); k.play('sparkle', c.t, { n: 4, gain: 0.32 }); } });
    // hook
    k.play('whoosh', 0.02, { dur: 0.8, gain: 0.22 }); pop_(0.06, 650, 0.6, 0, false);
    k.play('error', w(0, 'forget') - 0.15, { f: 'C4', gain: 0.2 });
    for (let i = 0; i < 6; i++) k.play('tick', w(0, 'never') - 0.15 + i * 0.07, { gain: 0.3, minor: true });
    // waiter
    pop_(w(1, 'waiter') - 0.15, 700, 0.5, 0, false);
    [0, 1, 2].forEach((i) => pop_(w(1, 'unpaid') - 0.15 + i * 0.12, 600 + i * 150, 0.5, (i - 1) * 0.4));
    k.play('stamp', w(2, 'paid') - 0.15, { gain: 0.5 });
    k.play('sparkle', w(2, 'vanished') - 0.15, { n: 6, gain: 0.45 }); k.tone(w(2, 'vanished') - 0.1, { f: [[0, 900], [0.4, 300]], type: 'triangle', dur: 0.4, gain: 0.1 });
    // lab
    big_(w(3, 'twentyseven') - 0.15, 'G5');
    pop_(w(4, 'bluma') - 0.15, 700, 0.5, 0, false);
    k.play('swish', w(5, 'twentytwo') - 0.5, { gain: 0.3 });
    for (let i = 0; i < 22; i++) pop_(w(5, 'twentytwo') - 0.15 + i * 0.03, 500 + i * 30, 0.25, ((i % 6) - 2.5) * 0.15);
    k.play('error', w(6, 'stopped') - 0.15, { f: 'A3', gain: 0.18 });
    k.play('stamp', w(6, 'half') - 0.15, { gain: 0.35 });
    // recall
    k.tone(w(7, 'recalled') - 0.15, { f: [[0, 400], [0.6, 800]], type: 'triangle', dur: 0.6, gain: 0.1 });
    k.tone(w(7, 'unfinished') - 0.15, { f: [[0, 400], [0.5, 900]], type: 'triangle', dur: 0.5, gain: 0.1 });
    k.tone(w(7, 'twice') - 0.15, { f: [[0, 900], [0.35, 1800]], type: 'triangle', dur: 0.35, gain: 0.12 }); big_(w(7, 'twice') - 0.05, 'E6');
    // catch
    k.play('error', w(8, 'catch') - 0.15, { f: 'E3', gain: 0.25 });
    pop_(w(9, 'review') - 0.15, 650, 0.5, 0, false); k.play('swish', w(9, 'review'), { gain: 0.2 });
    k.play('glitch', w(9, 'doesnt') - 0.15, { gain: 0.3 }); k.play('stamp', w(9, 'doesnt') - 0.05, { gain: 0.4 });
    k.play('whoosh', w(10, 'itch') - 0.15, { dur: 0.8, gain: 0.3 }); k.play('success', w(10, 'finish') - 0.1, { f: 'C6', gain: 0.35 });
    // plan
    pop_(w(11, 'fix') - 0.15, 600, 0.5, 0, false);
    k.play('swish', w(11, 'write') - 0.15, { gain: 0.3 });
    for (let i = 0; i < 14; i++) k.play('tick', w(11, 'plan') + i * 0.11, { gain: 0.25, minor: true });
    k.tone(w(12, 'quiets') - 0.15, { f: [[0, 700], [0.6, 250]], type: 'sine', dur: 0.6, gain: 0.12 }); k.play('sparkle', w(12, 'quiets'), { n: 5, gain: 0.35 });
    pop_(w(13, 'before') - 0.15, 800, 0.6, 0, false);
    // end
    pop_(w(14, 'head') - 0.15, 700, 0.6, 0, false);
    k.play('success', w(14, 'now') - 0.1, { f: 'C6', gain: 0.5 }); k.play('sparkle', w(14, 'now'), { n: 8, gain: 0.6 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
