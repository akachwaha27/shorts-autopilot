(function () {
  // ---------- Kawaii anime white blood cells: clean plum outlines, one cel-shadow tone, glossy anime eyes; chibi neutrophil with lobed nucleus + granules, grumpy rod germs, red blood cell discs; rose plasma / cream marrow / skin cross-section / lilac tissue + vessel / mint gulp / dusky lilac web / peach finale palettes ----------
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

  const P_ = [{"s":0.25,"e":3.19,"text":"Why do some of your white blood cells explode on purpose?","words":[["why",0.25],["do",0.44],["some",0.57],["of",0.82],["your",0.95],["white",1.21],["blood",1.53],["cells",1.85],["explode",2.17],["on",2.61],["purpose",2.74]]},{"s":3.67,"e":4.95,"text":"They're called neutrophils,","words":[["theyre",3.67],["called",4.0],["neutrophils",4.33]]},{"s":5.32,"e":8.73,"text":"and your bone marrow makes about a hundred billion of them every day.","words":[["and",5.32],["your",5.5],["bone",5.74],["marrow",5.99],["makes",6.35],["about",6.66],["a",6.96],["hundred",7.02],["billion",7.45],["of",7.88],["them",8.0],["every",8.24],["day",8.55]]},{"s":9.12,"e":10.62,"text":"Say a splinter breaks your skin.","words":[["say",9.12],["a",9.3],["splinter",9.35],["breaks",9.81],["your",10.16],["skin",10.39]]},{"s":11.09,"e":13.15,"text":"The hurt cells leak chemical alarms.","words":[["the",11.09],["hurt",11.3],["cells",11.57],["leak",11.92],["chemical",12.19],["alarms",12.74]]},{"s":13.62,"e":15.13,"text":"Neutrophils sniff that trail,","words":[["neutrophils",13.62],["sniff",14.28],["that",14.58],["trail",14.83]]},{"s":15.48,"e":17.31,"text":"squeeze right out of your blood vessels,","words":[["squeeze",15.48],["right",15.87],["out",16.14],["of",16.31],["your",16.42],["blood",16.64],["vessels",16.92]]},{"s":17.52,"e":18.95,"text":"and crawl straight at the germs.","words":[["and",17.52],["crawl",17.68],["straight",17.96],["at",18.4],["the",18.51],["germs",18.67]]},{"s":19.43,"e":21.15,"text":"Usually, they just swallow them whole","words":[["usually",19.43],["they",19.82],["just",20.04],["swallow",20.26],["them",20.65],["whole",20.87]]},{"s":21.48,"e":23.49,"text":"and melt them with bleach-like chemicals.","words":[["and",21.48],["melt",21.66],["them",21.89],["with",22.13],["bleachlike",22.37],["chemicals",22.96]]},{"s":23.97,"e":25.41,"text":"But when the germs keep coming,","words":[["but",23.97],["when",24.14],["the",24.37],["germs",24.55],["keep",24.83],["coming",25.06]]},{"s":25.84,"e":27.22,"text":"a neutrophil can burst open","words":[["a",25.84],["neutrophil",25.9],["can",26.5],["burst",26.68],["open",26.98]]},{"s":27.28,"e":30.59,"text":"and fling out its own DNA like a sticky spider web.","words":[["and",27.28],["fling",27.53],["out",27.94],["its",28.19],["own",28.44],["dna",28.69],["like",28.93],["a",29.26],["sticky",29.35],["spider",29.84],["web",30.34]]},{"s":31.04,"e":32.72,"text":"The germs get tangled and die.","words":[["the",31.04],["germs",31.25],["get",31.6],["tangled",31.81],["and",32.3],["die",32.51]]},{"s":33.18,"e":35.42,"text":"So would you blow yourself up to stop a splinter?","words":[["so",33.18],["would",33.3],["you",33.58],["blow",33.76],["yourself",33.99],["up",34.44],["to",34.56],["stop",34.67],["a",34.9],["splinter",34.96]]}];
  const BEATS = [
    { id: 'hook', s: 0, e: P_[1].e, on: 'FULL FRAME at 0 s: rose blood-plasma scene, a finished chibi neutrophil (white blob, lilac lobed nucleus, pink granules, huge violet anime eyes, determined brows) large and centred, red blood cell discs drifting, three grumpy green rod germs around it; "SELF-DESTRUCT / HEROES" at full size; speed lines + push-in from frame 0; squash, impact lines and "!!" on "explode", "?!" on "purpose", NEUTROPHIL tag on "neutrophils"' },
    { id: 'marrow', s: P_[2].s, e: P_[2].e, on: 'cream spongy bone with red marrow pockets; a stream of baby neutrophils pops out of the big marrow hole and floats up; BONE MARROW headline on "bone", 100 BILLION on "hundred", A DAY stamp on "every"' },
    { id: 'splinter', s: P_[3].s, e: P_[4].e, on: 'skin cross-section (sky, peach skin band, pink tissue cells asleep): a wooden splinter stabs in on "splinter" carrying 3 germs, impact + skin cracks on "breaks", OUCH! on "skin"; nearby tissue cells wake shocked on "hurt", butter chemical rings ripple out on "leak", ALARM! stamp on "alarms"' },
    { id: 'trail', s: P_[5].s, e: P_[7].e, on: 'lilac tissue with a blood vessel across the top (red blood cells flowing): the neutrophil inside sniffs ("sniff!") and a dotted scent trail draws down to the germs on "trail"; BLOOD VESSEL tag on "blood"; it squashes through the vessel wall on "squeeze" (SQUEEZE!), crawls along the trail with speed lines on "crawl"; germs shock + GERMS tag on "germs"' },
    { id: 'swallow', s: P_[8].s, e: P_[9].e, on: 'mint scene: big neutrophil reaches out and pulls a germ in on "swallow", germ sits in a bubble inside it on "whole" (GULP!); bubbles fizz and the germ greys out with swirl eyes on "melt"; SWALLOW / MELT headline, BLEACH-LIKE tag on "bleachlike"' },
    { id: 'burst', s: P_[10].s, e: P_[13].e, on: 'dusky lilac: germs keep popping in around a sweating neutrophil (TOO MANY!), determined face on "neutrophil", white star flash + BOOM! on "burst"; a beaded DNA web shoots out radially on "fling" (DNA WEB headline on "dna"), finishes on "web"; trapped germs freeze, swirl eyes on "tangled" (STUCK!), grey out on "die" (non-graphic)' },
    { id: 'end', s: P_[14].s, e: P_[14].e, on: 'peach hearts: a new neutrophil with star eyes next to a little splinter; WOULD YOU? headline, COMMENT! tag + confetti on "splinter" (loops back to the hook question)' },
  ];
  const DURATION = P_[P_.length - 1].e + 1.0;

  // ---------- palette ----------
  const NU = { body: '#fdfbff', bodyS: '#e2d9f5', nuc: '#c9b6f2', nucS: '#a993e0', gran: '#f4b6cf', iris: '#9b6ad8' };
  const GERM = { body: '#b6e36b', bodyS: '#8cc24a', spot: '#7fb043', iris: '#3f7f2f' };
  const RBC = { body: '#ff9b9b', bodyS: '#e97575', dimple: '#f27c7c' };
  const hexOf = (arr) => '#' + arr.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

  // ---------- characters ----------
  function blobP(r, t, ph, amp = 0.035) {
    const p = new Path2D(), n = 64;
    for (let i = 0; i <= n; i++) {
      const a = i / n * TAU, rr = r * (1 + amp * (Math.sin(3 * a + t * 2.2 + ph) * 0.6 + Math.sin(5 * a - t * 1.7 + ph * 2) * 0.4));
      const x = Math.cos(a) * rr, y = Math.sin(a) * rr * 0.95;
      i ? p.lineTo(x, y) : p.moveTo(x, y);
    }
    p.closePath(); return p;
  }
  // chibi neutrophil. o: t, ph, eye ('normal'|'star'|'happy'|'shock'|'swirl'|'squeeze'), mouth, brow ('none'|'det'|'worry'), sweat, reach (0..1 right arm), sx, sy, look
  function neut(ctx, x, y, s, o = {}) {
    const t = o.t || 0, ph = o.ph || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.sx || 1), s * (o.sy || 1));
    // pseudopod arms
    const wig = Math.sin(t * 5 + ph) * 0.15, reach = o.reach || 0;
    const armL = ellP(-150, 50, 58, 34, -0.5 + wig), armR = ellP(150 + reach * 110, 50 - reach * 10, 58 + reach * 70, 34, 0.5 - wig - reach * 0.5);
    cel(ctx, armL, NU.body, NU.bodyS, -6, -6, 5); cel(ctx, armR, NU.body, NU.bodyS, -6, -6, 5);
    const body = blobP(150, t, ph);
    cel(ctx, body, NU.body, NU.bodyS, -12, -12, 5);
    ctx.save(); ctx.clip(body);
    // lobed nucleus, seen through the cell
    ctx.globalAlpha = 0.75;
    const lobes = [[-62, 92, 34, 26], [0, 104, 36, 27], [62, 92, 34, 26]];
    ctx.lineWidth = 16; ctx.strokeStyle = NU.nuc; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-62, 92); ctx.quadraticCurveTo(0, 116, 62, 92); ctx.stroke();
    lobes.forEach(([lx, ly, rx, ry]) => cel(ctx, ellP(lx, ly, rx, ry), NU.nuc, NU.nucS, -4, -4, 0));
    ctx.globalAlpha = 1;
    // granules
    const r = H.rng(31);
    for (let i = 0; i < 30; i++) {
      const a = r() * TAU, d = r.range(40, 132), gx = Math.cos(a) * d, gy = Math.sin(a) * d;
      if (Math.abs(gx) < 100 && gy > -80 && gy < 60) continue;
      ctx.fillStyle = H.rgba(NU.gran, 0.85); ctx.fill(ellP(gx, gy, r.range(4, 7), r.range(4, 7)));
    }
    ctx.restore();
    // face
    const ek = o.eye || 'normal', look = o.look || [0, 0];
    eye(ctx, -50, -22, 30, 38, NU.iris, ek, -1, look); eye(ctx, 50, -22, 30, 38, NU.iris, ek, 1, look);
    if (o.brow === 'det' || o.brow === 'worry') {
      ctx.save(); ctx.strokeStyle = C.dark; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath();
      const k = o.brow === 'det' ? 1 : -1;
      ctx.moveTo(-82, -78 - 8 * k); ctx.lineTo(-24, -70 + 8 * k); ctx.moveTo(82, -78 - 8 * k); ctx.lineTo(24, -70 + 8 * k); ctx.stroke(); ctx.restore();
    }
    blush(ctx, -92, 22, 22, 13); blush(ctx, 92, 22, 22, 13);
    mouth(ctx, 0, 30, 16, o.mouth || 'smile');
    if (o.sweat) sweat(ctx, 128, -96, 1.1);
    ctx.restore();
  }
  // grumpy rod germ. o: t, ph, eye ('mad'|'shock'|'swirl'), dead (0..1), rot, flip
  function germ(ctx, x, y, s, o = {}) {
    const t = o.t || 0, ph = o.ph || 0, dead = o.dead || 0;
    const body = hexOf(H.mix(GERM.body, '#b9b4c4', dead)), bodyS = hexOf(H.mix(GERM.bodyS, '#9590a6', dead));
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s * (o.flip ? -1 : 1), s);
    // flagella
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 4; ctx.lineCap = 'round';
    const wv = dead > 0.5 ? 0 : 1;
    for (let k = -1; k <= 1; k++) {
      ctx.beginPath(); ctx.moveTo(58, k * 14);
      for (let i = 1; i <= 10; i++) ctx.lineTo(58 + i * 7, k * 14 + k * i * 2 + Math.sin(i * 0.9 - t * 14 * wv + ph + k) * 7);
      ctx.stroke();
    }
    ctx.restore();
    const p = rrP(-64, -32, 128, 64, 32);
    cel(ctx, p, body, bodyS, -6, -6, 4.5);
    ctx.save(); ctx.clip(p); ctx.fillStyle = hexOf(H.mix(GERM.spot, '#a29db2', dead));
    [[18, 14, 9], [36, -10, 6], [6, -16, 5]].forEach(([sx, sy, rr]) => ctx.fill(ellP(sx, sy, rr, rr))); ctx.restore();
    const ek = o.eye || 'mad';
    if (ek === 'swirl') { eye(ctx, -34, -4, 12, 12, GERM.iris, 'swirl', -1); eye(ctx, -6, -4, 12, 12, GERM.iris, 'swirl', 1); mouth(ctx, -20, 16, 8, 'wobble'); }
    else if (ek === 'shock') { eye(ctx, -34, -6, 12, 14, GERM.iris, 'shock'); eye(ctx, -6, -6, 12, 14, GERM.iris, 'shock'); mouth(ctx, -20, 16, 9, 'o'); }
    else {
      eye(ctx, -34, -2, 10, 12, GERM.iris, 'normal'); eye(ctx, -6, -2, 10, 12, GERM.iris, 'normal');
      ctx.save(); ctx.strokeStyle = C.dark; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath();
      ctx.moveTo(-46, -22); ctx.lineTo(-26, -15); ctx.moveTo(6, -22); ctx.lineTo(-14, -15); ctx.stroke(); ctx.restore();
      mouth(ctx, -20, 17, 8, 'flat');
    }
    ctx.restore();
  }
  function rbc(ctx, x, y, s, rot = 0, face = false) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    cel(ctx, ellP(0, 0, 70, 56), RBC.body, RBC.bodyS, -6, -6, 4.5);
    ctx.fillStyle = RBC.dimple; ctx.fill(ellP(4, 4, 34, 24)); ol(ctx, ellP(4, 4, 34, 24), 2.5, H.rgba(C.plum, 0.5));
    shine(ctx, -36, -24, 12, 7, -0.5, 0.9);
    if (face) { ctx.fillStyle = C.dark; ctx.fill(ellP(-14, -2, 5, 7)); ctx.fill(ellP(18, -2, 5, 7)); mouth(ctx, 2, 12, 6, 'w'); }
    ctx.restore();
  }
  function flowRBC(ctx, t, seed, n, x0, x1, y0, y1, v, s0, s1) {
    const r = H.rng(seed), span = x1 - x0;
    for (let i = 0; i < n; i++) {
      const bx = r.range(0, span), y = r.range(y0, y1), sp = v * r.range(0.7, 1.3), s = r.range(s0, s1), rot = r.range(-0.6, 0.6) + Math.sin(t * 1.3 + i) * 0.15;
      const x = x0 + ((bx + t * sp) % span + span) % span;
      rbc(ctx, x, y + Math.sin(t * 2 + i) * 8, s, rot);
    }
  }
  function splinterP(len, wid) {
    const p = new Path2D(); p.moveTo(0, 0); p.lineTo(-wid * 0.35, -len * 0.25); p.lineTo(-wid * 0.5, -len); p.lineTo(wid * 0.5, -len); p.lineTo(wid * 0.3, -len * 0.3); p.closePath(); return p;
  }
  function splinter(ctx, x, y, s, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const p = splinterP(820, 80);
    cel(ctx, p, '#d9a06a', '#a96d42', -8, 0, 5);
    ctx.save(); ctx.clip(p); ctx.strokeStyle = 'rgba(122,74,40,0.55)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    [[-14, 0.25], [6, 0.4], [22, 0.6], [-24, 0.7]].forEach(([dx, f]) => { ctx.beginPath(); ctx.moveTo(dx, -820 * f); ctx.quadraticCurveTo(dx + 8, -820 * f + 120, dx * 0.6, -820 * f + 260); ctx.stroke(); });
    ctx.restore(); ctx.restore();
  }
  const tipOf = (x, y) => [x, y];

  // ---------- scenes ----------
  const sceneT = [0, 5.13, 8.93, 13.38, 19.19, 23.73, 32.95];
  const scenes = [
    // 0: hook: full frame at t = 0
    { s: sceneT[0], draw(ctx, t) {
      const ex = w(0, 'explode') - 0.15, pu = w(0, 'purpose') - 0.15, ne = w(1, 'neutrophils') - 0.15;
      const push = 1 + t * 0.022;
      ctx.save(); ctx.translate(540, 1160); ctx.scale(push, push); ctx.translate(-540, -1160);
      const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#ffe2d8'); g.addColorStop(1, '#ffb9ae');
      ctx.fillStyle = g; ctx.fillRect(-80, -80, W + 160, HH + 160);
      ctx.save(); ctx.globalAlpha = 0.28; const rr = H.rng(8);
      for (let i = 0; i < 9; i++) { ctx.fillStyle = '#ff9f95'; ctx.fill(ellP(rr.range(0, W), rr.range(600, 1800), rr.range(60, 130), rr.range(50, 100))); }
      ctx.restore();
      flowRBC(ctx, t, 12, 9, -120, W + 120, 640, 1720, 60, 0.6, 1.05);
      speedLines(ctx, 540, 1160, t, 24, 400, 'rgba(255,255,255,0.65)');
      const shock = t > ex;
      germ(ctx, 170, 1520, 1.15, { t, eye: shock ? 'shock' : 'mad', rot: -0.25 });
      germ(ctx, 920, 1470, 1.1, { t, eye: shock ? 'shock' : 'mad', flip: true, rot: 0.2, ph: 1 });
      germ(ctx, 890, 800, 1.0, { t, eye: shock ? 'shock' : 'mad', flip: true, rot: -0.15, ph: 2 });
      const sq = squash(t, ex, 0.16);
      neut(ctx, 540, 1170 + bob(t, 0, 8), 1.7, { t, brow: 'det', eye: 'normal', look: [0, -0.2], mouth: t > ex ? 'O' : 'w', sx: sq[0], sy: sq[1] });
      ctx.restore();
      twinkles(ctx, W, HH, t, 4, 10, (x, y) => y < 600 || y > 1650);
      sparkle(ctx, 860, 950, 30 * (0.6 + 0.4 * Math.sin(t * 5)), C.white, 0, 3.5); sparkle(ctx, 240, 1000, 22 * (0.6 + 0.4 * Math.sin(t * 6 + 1)), C.butter, 0, 3.5);
      if (t > ex) { impactLines(ctx, 540, 1170, 330, t, ex, 12); burst(ctx, 540, 1170, t, ex, 380); kana(ctx, '!!', 830, 900, 110, 0.15, pop(t, ex, 1.3).s, C.butter); }
      if (t > pu) qmark(ctx, 250, 880, 130, t, pu, 0, '?!');
      if (t > ne) label(ctx, 'NEUTROPHIL', 540, 1580, 66, t, ne, C.lav);
      ctx.save(); ctx.translate(540, 300); ctx.rotate(Math.sin(t * 3) * 0.015);
      fitText(ctx, 'SELF-DESTRUCT', 0, 0, 130, 980, { fill: C.white, line: C.pinkD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
      ctx.save(); ctx.translate(540, 470); ctx.rotate(-0.04 + Math.sin(t * 4) * 0.02);
      fitText(ctx, 'HEROES', 0, 0, 180, 960, { fill: C.butter, line: C.skyD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
    } },

    // 1: bone marrow factory, 100 billion a day
    { s: sceneT[1], draw(ctx, t) {
      const bo = w(2, 'bone') - 0.15, hu = w(2, 'hundred') - 0.15, ev = w(2, 'every') - 0.15;
      const z = 1 + seg(t, sceneT[1], sceneT[2]) * 0.06;
      ctx.save(); ctx.translate(540, 1200); ctx.scale(z, z); ctx.translate(-540, -1200);
      ctx.fillStyle = '#fff1d6'; ctx.fillRect(-80, -80, W + 160, HH + 160);
      const r = H.rng(21);
      for (let i = 0; i < 46; i++) {
        const x = r.range(-40, W + 40), y = r.range(560, 1900), rx = r.range(28, 74), ry = rx * r.range(0.6, 0.9);
        if (Math.hypot((x - 540) / 380, (y - 1330) / 230) < 1.1) continue;
        cel(ctx, ellP(x, y, rx, ry, r.range(-0.5, 0.5)), '#ffc4bb', '#f29d93', 5, 5, 3.5);
      }
      cel(ctx, ellP(540, 1330, 320, 180), '#f59c96', '#de7a75', 10, 10, 5);
      ctx.fillStyle = '#c95f63'; ctx.fill(ellP(540, 1345, 250, 125));
      // baby neutrophils popping out of the marrow and floating up
      for (let i = 0; i < 16; i++) {
        const tb = bo - 0.4 + i * 0.22; if (t < tb) continue;
        const u = (t - tb) / 2.4; if (u > 1) continue;
        const sway = Math.sin(i * 2.1 + u * 4) * 150 * u + (i % 2 ? 1 : -1) * 90 * u;
        const px = 540 + ((i * 97) % 300 - 150) * 0.5 + sway, py = 1320 - u * 560;
        const p = pop(t, tb, 1.2), k = popOut(t, tb + 2.2, 0.2);
        neut(ctx, px, py, 0.34 * p.s * k, { t, ph: i, eye: i % 3 ? 'normal' : 'happy', mouth: 'w', look: [0, -0.4] });
      }
      ctx.restore();
      twinkles(ctx, W, HH, t, 22, 8, (x, y) => y < 560 || y > 1650);
      headline(ctx, t, [['BONE MARROW', bo, 110, C.pinkD], ['100 BILLION', hu, 150, C.skyD]], 330);
      stampTag(ctx, 'EVERY DAY', 540, 520, 70, t, ev, C.butter, -0.06);
      if (t > hu) burst(ctx, 540, 300, t, hu, 420);
    } },

    // 2: splinter breaks the skin, alarms
    { s: sceneT[2], draw(ctx, t) {
      const sp = w(3, 'splinter') - 0.15, br = w(3, 'breaks') - 0.15, sk = w(3, 'skin') - 0.15, hc = w(4, 'hurt') - 0.15, le = w(4, 'leak') - 0.15, al = w(4, 'alarms') - 0.15;
      const z = 1 + seg(t, br, sceneT[3]) * 0.07;
      ctx.save(); ctx.translate(560, 1100); ctx.scale(z, z); ctx.translate(-560, -1100);
      const g = ctx.createLinearGradient(0, 0, 0, 820); g.addColorStop(0, '#bfe3fb'); g.addColorStop(1, '#e8f6ff');
      ctx.fillStyle = g; ctx.fillRect(-80, -80, W + 160, 920);
      ctx.save(); ctx.globalAlpha = 0.8; ctx.fillStyle = C.white; ctx.fill(cloudP(220, 640, 1.0)); ctx.fill(cloudP(880, 560, 0.8)); ctx.restore();
      // dermis + tissue cells
      cel(ctx, rrP(-80, 900, W + 160, 1100, 0), '#ffd0cb', '#f6b3ad', 0, -10, 5);
      const tip = [600, 1010];
      const r = H.rng(5), cells = [];
      for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) {
        const cx = 90 + i * 180 + (j % 2 ? 90 : 0) + r.range(-14, 14), cy = 1060 + j * 150 + r.range(-10, 10);
        if (cx > W + 60) continue; cells.push([cx, cy, Math.hypot(cx - tip[0], cy - tip[1])]);
      }
      cells.forEach(([cx, cy, d], i) => {
        const hurt = d < 300 && t > hc;
        cel(ctx, roundPoly([[cx - 70, cy - 52], [cx + 70, cy - 56], [cx + 74, cy + 54], [cx - 72, cy + 56]], 34), '#ffb6b0', '#f0948f', -5, -5, 4);
        if (hurt) { eye(ctx, cx - 22, cy - 6, 12, 14, '#c0506a', 'shock'); eye(ctx, cx + 22, cy - 6, 12, 14, '#c0506a', 'shock'); mouth(ctx, cx, cy + 22, 8, 'o'); sweat(ctx, cx + 56, cy - 40, 0.55); }
        else { eye(ctx, cx - 22, cy, 11, 10, '#c0506a', 'blink'); eye(ctx, cx + 22, cy, 11, 10, '#c0506a', 'blink'); }
      });
      // chemical alarm rings
      if (t > le) {
        for (let k = 0; k < 4; k++) {
          const u = ((t - le) * 0.9 + k * 0.25) % 1, R = 80 + u * 520;
          ctx.save(); ctx.globalAlpha = (1 - u) * 0.95; ctx.setLineDash([4, 26]); ctx.lineCap = 'round'; ctx.lineWidth = 16; ctx.strokeStyle = C.butterD;
          ctx.beginPath(); ctx.arc(tip[0], tip[1] + 60, R, 0, TAU); ctx.stroke(); ctx.restore();
        }
      }
      // epidermis band (on top of the cells' top edge)
      cel(ctx, rrP(-80, 820, W + 160, 120, 0), '#ffe0c6', '#f2bd94', 0, -8, 5);
      ctx.save(); ctx.strokeStyle = 'rgba(200,140,100,0.5)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      for (let i = 0; i < 12; i++) { const x = 40 + i * 92; ctx.beginPath(); ctx.moveTo(x, 860); ctx.quadraticCurveTo(x + 20, 872, x + 44, 864); ctx.stroke(); }
      ctx.restore();
      // splinter slides in from top-right
      const rot = 0.62, off = (1 - H.ease.out(seg(t, sp, br + 0.05))) * 900;
      const sx = tip[0] + Math.sin(rot) * off, sy = tip[1] - Math.cos(rot) * off;
      if (t > sp - 0.4) splinter(ctx, sx, sy, 1, rot);
      if (t > br) { impactLines(ctx, 600, 880, 70, t, br, 10);
        ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(560, 850); ctx.lineTo(500, 830); ctx.moveTo(640, 856); ctx.lineTo(700, 836); ctx.stroke(); ctx.restore(); }
      // germs hitching a ride, then falling into the tissue
      [[0, -120, 0.5, 520, 1120], [24, -260, 0.45, 700, 1180], [-10, -380, 0.42, 610, 1240]].forEach(([dx, dd, s, gx, gy], i) => {
        const ox = sx + Math.sin(rot) * -dd + dx, oy = sy - Math.cos(rot) * -dd;
        const u = H.ease.inOut(seg(t, br + 0.1 + i * 0.1, br + 0.8 + i * 0.1));
        if (t > sp - 0.4) germ(ctx, H.lerp(ox, gx, u), H.lerp(oy, gy, u) + (u > 0.99 ? bob(t, i, 6) : 0), s, { t, ph: i, rot: H.lerp(rot - Math.PI / 2, 0.2 * (i - 1), u), eye: 'mad' });
      });
      ctx.restore();
      if (t > hc) { qmark(ctx, 330, 1200, 100, t, hc, 0, '!'); qmark(ctx, 860, 1220, 100, t, hc + 0.12, 1.2, '!'); }
      stampTag(ctx, 'OUCH!', 300, 640, 72, t, sk, C.pink, -0.1);
      stampTag(ctx, 'ALARM!', 540, 1600, 76, t, al, C.butter, 0.05);
      if (t > al) burst(ctx, 540, 1600, t, al, 260);
    } },

    // 3: sniff the trail, squeeze out of the vessel, crawl at the germs
    { s: sceneT[3], draw(ctx, t) {
      const sn = w(5, 'sniff') - 0.15, tr = w(5, 'trail') - 0.15, sq = w(6, 'squeeze') - 0.15, bl = w(6, 'blood') - 0.15, ve = w(6, 'vessels') - 0.15, cr = w(7, 'crawl') - 0.15, gm = w(7, 'germs') - 0.15;
      bg(ctx, W, HH, t, { base: '#ece6ff', dot: '#ddd4fb', acc: '#d4c8f7', kind: 'dots' }, 7);
      // vessel
      cel(ctx, rrP(-80, 560, W + 160, 330, 0), '#ff9f9f', '#e47d7d', 0, -10, 5);
      ctx.fillStyle = '#ffd6d1'; ctx.fillRect(-80, 600, W + 160, 250); ol(ctx, rrP(-80, 600, W + 160, 250, 0), 4);
      ctx.save(); ctx.strokeStyle = 'rgba(122,50,60,0.45)'; ctx.lineWidth = 4;
      for (let i = 0; i < 14; i++) { const x = i * 90 + 30; ctx.beginPath(); ctx.moveTo(x, 566); ctx.lineTo(x, 596); ctx.moveTo(x + 45, 854); ctx.lineTo(x + 45, 884); ctx.stroke(); }
      ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(-80, 600, W + 160, 250); ctx.clip();
      flowRBC(ctx, t, 41, 8, -160, W + 160, 650, 800, 200, 0.5, 0.65);
      ctx.restore();
      // scent trail and germs
      const gx = 820, gy = 1460;
      const trail = bez([330, 900], [300, 1150], [620, 1180], [gx - 110, gy - 40], 80);
      dotted(ctx, trail, seg(t, sn, tr + 0.4), C.butterD, 9, 30, 1.2);
      const gshock = t > gm;
      [[gx, gy, 0.75, 0], [gx + 120, gy - 110, 0.6, 1], [gx + 70, gy + 120, 0.62, 2]].forEach(([x, y, s, i]) => germ(ctx, x, y + bob(t, i, 5), s, { t, ph: i, eye: gshock ? 'shock' : 'mad', flip: true, rot: (i - 1) * 0.2 }));
      if (gshock) { sweat(ctx, gx + 40, gy - 90, 0.8); }
      // neutrophil path: vessel -> through the wall -> along the trail
      let nx = 330, ny = 725, ns = 0.62, sxk = 1, syk = 1;
      if (t < sq) { nx = 250 + (t - sceneT[3]) * 40; }
      else if (t < cr) {
        const u = H.ease.inOut(seg(t, sq, ve + 0.3)); nx = H.lerp(250 + (sq - sceneT[3]) * 40, 330, u); ny = H.lerp(725, 990, u);
        const k = H.clamp(1 - Math.abs(ny - 872) / 110); sxk = 1 - 0.45 * k; syk = 1 + 0.4 * k;
      } else {
        const L = plen(trail), u = H.ease.inOut(seg(t, cr, gm + 0.15)); const [px, py] = along(trail, 70 + u * (L - 210)); nx = px; ny = py + 60; ns = H.lerp(0.62, 0.72, u);
        if (t < gm + 0.4) { ctx.save(); ctx.translate(nx, ny); const a = Math.atan2(gy - ny, gx - nx); ctx.rotate(a + Math.PI);
          ctx.strokeStyle = 'rgba(122,90,170,0.6)'; ctx.lineCap = 'round'; ctx.lineWidth = 8;
          for (let i = 0; i < 5; i++) { const o2 = (i - 2) * 34, d = 120 + ((t * 600 + i * 70) % 120); ctx.beginPath(); ctx.moveTo(d, o2); ctx.lineTo(d + 90, o2); ctx.stroke(); }
          ctx.restore(); }
      }
      // in the vessel the wall's front lip is drawn over the cell while it squeezes
      neut(ctx, nx, ny, ns, { t, sx: sxk, sy: syk, eye: t > sn && t < sq ? 'happy' : (t > sq && t < cr ? 'squeeze' : 'normal'), brow: t > cr ? 'det' : 'none', mouth: t > sq && t < cr ? 'wobble' : 'w', look: [0.5, 0.5] });
      if (t > sq && t < cr + 0.2) { ctx.save(); ctx.beginPath(); ctx.rect(-80, 850, W + 160, 40); ctx.clip(); cel(ctx, rrP(-80, 560, W + 160, 330, 0), '#ff9f9f', '#e47d7d', 0, -10, 5); ctx.restore();
        ctx.save(); ctx.globalCompositeOperation = 'source-over'; ctx.beginPath(); ctx.rect(nx - 140, 850, 280, 40); ctx.clip(); neut(ctx, nx, ny, ns, { t, sx: sxk, sy: syk, eye: 'squeeze', mouth: 'wobble' }); ctx.restore(); }
      if (t > sn && t < sq) kana(ctx, 'sniff!', 600, 520, 76, -0.08, pop(t, sn, 1.3).s, C.mint);
      label(ctx, 'BLOOD VESSEL', 760, 500, 52, t, bl, C.pink);
      if (t > sq && t < cr + 0.3) kana(ctx, 'SQUEEZE!', 640, 1020, 84, 0.06, pop(t, sq, 1.3).s, C.butter);
      label(ctx, 'GERMS', 860, 1640, 60, t, gm, C.mint);
      headline(ctx, t, [['FOLLOW THE TRAIL', tr, 100, C.lavD], ['CHARGE!', cr, 140, C.pinkD]], 300);
    } },

    // 4: swallow and melt
    { s: sceneT[4], draw(ctx, t) {
      const sw = w(8, 'swallow') - 0.15, wh = w(8, 'whole') - 0.15, me = w(9, 'melt') - 0.15, bl = w(9, 'bleachlike') - 0.15;
      bg(ctx, W, HH, t, { base: '#d9f5e5', dot: '#c2ecd5', acc: '#ade2c4', kind: 'stars' }, 9);
      const z = 1 + seg(t, sceneT[4], sceneT[5]) * 0.05;
      ctx.save(); ctx.translate(540, 1150); ctx.scale(z, z); ctx.translate(-540, -1150);
      const NX = 470, NY = 1160, S = 1.45;
      const u = H.ease.inOut(seg(t, sw, wh + 0.05)), inside = t > wh;
      const reach = Math.sin(H.clamp(seg(t, sw - 0.3, wh + 0.1)) * Math.PI) * 1.0;
      if (!inside) germ(ctx, H.lerp(870, NX + 60, u), H.lerp(1180, NY + 70, u) + bob(t, 1, 6), H.lerp(1.25, 0.7, u), { t, eye: t > sw ? 'shock' : 'mad', flip: true, rot: 0.1 });
      const sq = squash(t, wh, 0.14);
      neut(ctx, NX, NY + bob(t, 0, 6), S, { t, reach, eye: t > wh && t < me ? 'happy' : 'normal', mouth: t > sw && t < wh ? 'O' : 'w', look: [0.6, 0.1], sx: sq[0], sy: sq[1] });
      if (inside) {
        const px = NX + 30, py = NY + 110, d = seg(t, me, me + 1.4);
        const pb = ellP(px, py, 96, 84);
        ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fill(pb); ctx.restore();
        ctx.save(); ctx.clip(pb);
        germ(ctx, px - 6, py + 4, 0.7 * (1 - 0.35 * d), { t, eye: t > me ? 'swirl' : 'shock', dead: d, flip: true });
        if (t > me) { const r = H.rng(3); for (let i = 0; i < 12; i++) { const bu = ((t - me) * r.range(0.6, 1.1) + r()) % 1, bx = px + r.range(-70, 70), by = py + 70 - bu * 150, br = r.range(6, 13) * (0.5 + bu);
          ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fill(ellP(bx, by, br, br)); ol(ctx, ellP(bx, by, br, br), 2.5, H.rgba(C.plum, 0.6)); } }
        ctx.restore();
        ol(ctx, pb, 4);
      }
      ctx.restore();
      if (t > wh && t < me + 0.2) kana(ctx, 'GULP!', 800, 860, 100, 0.1, pop(t, wh, 1.3).s, C.butter);
      headline(ctx, t, [['SWALLOW', sw, 140, C.mintD], ['MELT', me, 160, C.pinkD]], 330);
      stampTag(ctx, 'BLEACH-LIKE!', 540, 1600, 70, t, bl, C.sky, -0.04);
      if (t > me) twinkles(ctx, W, HH, t, 33, 8, (x, y) => y < 600 || y > 1650);
    } },

    // 5: too many germs -> burst -> DNA web -> germs tangled
    { s: sceneT[5], draw(ctx, t) {
      const gs = w(10, 'germs') - 0.15, kp = w(10, 'keep') - 0.15, nn = w(11, 'neutrophil') - 0.15, bu = w(11, 'burst') - 0.15, fl = w(12, 'fling') - 0.15, dn = w(12, 'dna') - 0.15, wb = w(12, 'web') - 0.15, tg = w(13, 'tangled') - 0.15, di = w(13, 'die') - 0.15;
      const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#d8d0ef'); g.addColorStop(1, '#b6acd8');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
      ctx.save(); ctx.globalAlpha = 0.35; const rr = H.rng(17);
      for (let i = 0; i < 60; i++) { ctx.fillStyle = '#efeaff'; const x = rr.range(0, W), y = rr.range(0, HH); ctx.fill(ellP(x + Math.sin(t + i) * 6, y, 7, 7)); }
      ctx.restore();
      const CX = 540, CY = 1100, R = 480;
      const shake = t > bu && t < bu + 0.35 ? Math.sin(t * 90) * 12 * (1 - (t - bu) / 0.35) : 0;
      ctx.save(); ctx.translate(shake, 0);
      // web progress
      const pr = H.ease.out(seg(t, fl, wb + 0.25));
      if (t > fl) {
        const r = H.rng(52), N = 12;
        const strands = Array.from({ length: N }, (_, i) => { const a = i / N * TAU + r.range(-0.12, 0.12); return Array.from({ length: 30 }, (_, j) => { const d = 30 + j / 29 * R; return [CX + Math.cos(a) * d + Math.sin(j * 0.9 + i) * 10, CY + Math.sin(a) * d * 0.98 + Math.cos(j * 0.8 + i) * 10]; }); });
        const ringR = [150, 260, 370, 460];
        ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        const stroke2 = (pts) => { ctx.beginPath(); pts.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.strokeStyle = C.plum; ctx.lineWidth = 12; ctx.stroke(); ctx.strokeStyle = '#fbf8ff'; ctx.lineWidth = 6; ctx.stroke(); };
        strands.forEach((s) => { const n = Math.max(2, Math.round(s.length * pr)); stroke2(s.slice(0, n)); });
        ringR.forEach((rad, k) => { const f = H.clamp((pr * R - rad) / 140); if (f <= 0) return; const pts = arcPts(CX, CY, rad, -Math.PI / 2, -Math.PI / 2 + TAU * f, 90).map(([x, y], j) => { const a = -Math.PI / 2 + TAU * f * j / 90; return [x + Math.sin(a * 7 + k) * 8, y + Math.cos(a * 6 + k) * 8]; }); stroke2(pts); });
        ctx.restore();
        // beads (DNA wrapped on proteins) along strands
        strands.forEach((s, i) => { const n = Math.round(s.length * pr); for (let j = 3; j < n; j += 5) { const [x, y] = s[j]; cel(ctx, ellP(x, y, 10, 10), NU.nuc, NU.nucS, -2, -2, 3); } });
        cel(ctx, ellP(CX, CY, 46, 40), NU.nuc, NU.nucS, -4, -4, 4.5);
      }
      // germs swarming in
      const r2 = H.rng(9), NG = 14;
      for (let i = 0; i < NG; i++) {
        const a = i / NG * TAU + r2.range(-0.15, 0.15), d0 = r2.range(330, 440), tb = gs - 0.2 + i * ((kp + 0.9 - gs) / NG);
        if (t < tb) continue;
        const stuckAt = fl + (d0 / R) * (wb + 0.25 - fl) * 0.7, stuck = t > stuckAt && t > fl;
        const tt = stuck ? stuckAt : t;
        const d = d0 - Math.min(60, (tt - tb) * 22);
        const x = CX + Math.cos(a) * d, y = CY + Math.sin(a) * d * 0.98;
        const p = pop(t, tb, 1.1), dead = seg(t, di - 0.1, di + 0.6);
        const jig = stuck ? 0 : Math.sin(t * 10 + i) * 6;
        const eyeK = t > tg ? 'swirl' : (stuck ? 'shock' : 'mad');
        germ(ctx, x + jig, y, 0.76 * p.s * (1 - 0.15 * dead), { t: stuck ? stuckAt : t, ph: i, eye: eyeK, dead, rot: a + Math.PI, flip: false });
      }
      // the neutrophil, then the burst
      if (t < bu + 0.12) {
        const grow = 1 + seg(t, bu - 0.12, bu + 0.12) * 0.35;
        neut(ctx, CX, CY + bob(t, 0, 5), 1.15 * grow, { t, eye: t > nn ? 'normal' : 'shock', brow: t > nn ? 'det' : 'worry', sweat: t < nn, mouth: t > nn ? 'flat' : 'wobble', look: [0, 0] });
      }
      if (t > bu - 0.05 && t < bu + 0.8) {
        const u = (t - bu + 0.05) / 0.85, rad = 120 + 600 * H.ease.out(u);
        ctx.save(); ctx.globalAlpha = 1 - u; const sp = starP(CX, CY, rad, -Math.PI / 2 + u, 0.55, 8); ctx.fillStyle = '#fffaf0'; ctx.fill(sp); ol(ctx, sp, 5); ctx.restore();
      }
      impactLines(ctx, CX, CY, 260, t, bu, 14);
      ctx.restore();
      if (t > bu && t < dn) kana(ctx, 'BOOM!', 540, 620, 150, -0.06, pop(t, bu, 1.4).s, C.butter);
      headline(ctx, t, [['TOO MANY!', kp, 130, C.pinkD], ['DNA WEB', dn, 150, C.lavD], ['STUCK!', tg, 150, C.mintD]], 330);
      if (t > wb) burst(ctx, CX, CY, t, wb, 520);
    } },

    // 6: end question, loops back to the hook
    { s: sceneT[6], draw(ctx, t) {
      const bl = w(14, 'blow') - 0.15, sp = w(14, 'splinter') - 0.15;
      bg(ctx, W, HH, t, { base: '#ffe4cf', dot: '#ffd2b4', acc: '#ffc0a6', kind: 'hearts' }, 13);
      speedLines(ctx, 520, 1180, t, 18, 430, 'rgba(255,255,255,0.6)');
      splinter(ctx, 870, 1560, 0.42, 0.5);
      const sq = squash(t, bl, 0.14);
      neut(ctx, 500, 1180 + bob(t, 0, 7), 1.4, { t, eye: t > bl ? 'star' : 'normal', brow: 'det', mouth: 'w', look: [0.4, -0.2], sx: sq[0], sy: sq[1] });
      qmark(ctx, 850, 960, 140, t, bl + 0.1, 0, '?');
      twinkles(ctx, W, HH, t, 61, 10, (x, y) => y < 600 || y > 1650);
      headline(ctx, t, [['WOULD YOU?', sceneT[6] + 0.1, 160, C.pinkD]], 360);
      stampTag(ctx, 'COMMENT!', 540, 1620, 64, t, sp, C.mint, 0);
      if (t > sp) confetti(ctx, t, sp, 540, 900, 30, 91);
    } },
  ];

  const CUTS = scenes.slice(1).map((sc, i) => ({ t: sc.s, shape: ['star', 'heart', 'star', 'heart', 'star', 'heart'][i] }));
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
  function thumbnail(ctx) { scenes[0].draw(ctx, 1.0); }

  function scoreSound(k) {
    const pop_ = (at, f = 700, g = 0.6, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const big_ = (at, f = 'E6') => { k.play('ding', at, { f, gain: 0.35 }); pop_(at, 900, 0.8, 0, false); };
    const boing = (at, g = 0.14) => k.tone(at, { f: [[0, 300], [0.25, 900]], type: 'triangle', dur: 0.26, gain: g, a: 0.005, minor: true });
    CUTS.forEach((c) => { k.noise(c.t - 0.2, { dur: 0.38, color: 'pink', filter: 'bandpass', f: [[0, 500], [0.38, 2400]], q: 0.9, gain: 0.24, a: 0.07 }); k.play('sparkle', c.t, { n: 4, gain: 0.32 }); });
    // hook
    k.play('whoosh', 0.02, { dur: 0.9, gain: 0.22 }); pop_(0.06, 650, 0.6, 0, false); k.play('sparkle', 0.1, { n: 5, gain: 0.35 });
    boing(w(0, 'explode') - 0.15, 0.18); k.noise(w(0, 'explode') - 0.15, { dur: 0.35, color: 'brown', filter: 'lowpass', f: 700, gain: 0.3, a: 0.005 });
    pop_(w(0, 'purpose') - 0.15, 900, 0.6, 0.3, false);
    big_(w(1, 'neutrophils') - 0.15, 'G5');
    // marrow
    pop_(w(2, 'bone') - 0.15, 700, 0.5, 0, false);
    for (let i = 0; i < 16; i++) pop_(w(2, 'bone') - 0.4 + i * 0.22, 800 + (i % 5) * 90, 0.3, (i % 2 ? 0.4 : -0.4), true);
    big_(w(2, 'hundred') - 0.15, 'E6'); k.play('sparkle', w(2, 'billion'), { n: 6, gain: 0.45 });
    pop_(w(2, 'every') - 0.15, 900, 0.6, 0, false);
    // splinter
    k.play('whoosh', w(3, 'splinter') - 0.3, { dur: 0.5, gain: 0.3 }); k.play('slap', w(3, 'breaks') - 0.15, { gain: 0.45 });
    pop_(w(3, 'skin') - 0.15, 600, 0.5, -0.3, false);
    k.play('error', w(4, 'hurt') - 0.15, { f: 'C5', gain: 0.18 });
    for (let i = 0; i < 6; i++) k.tone(w(4, 'leak') - 0.15 + i * 0.28, { f: i % 2 ? 1100 : 880, type: 'square', dur: 0.12, gain: 0.05, minor: true });
    k.play('blip', w(4, 'alarms') - 0.15, { f: 'A5', gain: 0.4 }); pop_(w(4, 'alarms') - 0.1, 900, 0.6, 0, false);
    // trail
    for (let i = 0; i < 3; i++) k.noise(w(5, 'sniff') - 0.15 + i * 0.16, { dur: 0.1, color: 'white', filter: 'highpass', f: 3000, gain: 0.12, minor: true });
    k.play('swish', w(5, 'trail') - 0.2, { gain: 0.25 });
    pop_(w(6, 'blood') - 0.15, 700, 0.4, 0.3, true);
    k.tone(w(6, 'squeeze') - 0.15, { f: [[0, 500], [0.7, 260]], type: 'triangle', dur: 0.7, gain: 0.1, minor: true }); boing(w(6, 'vessels'), 0.15);
    k.play('whoosh', w(7, 'crawl') - 0.15, { dur: 0.8, gain: 0.3 });
    for (let i = 0; i < 6; i++) k.play('tick', w(7, 'crawl') - 0.1 + i * 0.11, { gain: 0.25, minor: true });
    k.play('error', w(7, 'germs') - 0.15, { f: 'E4', gain: 0.15 }); pop_(w(7, 'germs') - 0.1, 800, 0.5, 0.3, false);
    // swallow
    k.play('swish', w(8, 'swallow') - 0.2, { gain: 0.3 }); boing(w(8, 'whole') - 0.15, 0.16); pop_(w(8, 'whole') - 0.1, 500, 0.7, 0, false);
    for (let i = 0; i < 8; i++) pop_(w(9, 'melt') - 0.1 + i * 0.13, 1200 + (i % 3) * 200, 0.25, (i % 2 ? 0.3 : -0.3), true);
    big_(w(9, 'bleachlike') - 0.15, 'C6');
    // burst + web
    for (let i = 0; i < 14; i++) pop_(w(10, 'germs') - 0.2 + i * 0.1, 600 + (i % 4) * 80, 0.35, (i % 2 ? 0.4 : -0.4), true);
    k.play('error', w(10, 'coming') - 0.15, { f: 'A3', gain: 0.15 });
    pop_(w(11, 'neutrophil') - 0.15, 700, 0.5, 0, false);
    k.noise(w(11, 'burst') - 0.15, { dur: 0.6, color: 'brown', filter: 'lowpass', f: [[0, 1800], [0.6, 200]], gain: 0.5, a: 0.003 });
    k.tone(w(11, 'burst') - 0.15, { f: [[0, 160], [0.4, 50]], type: 'sine', dur: 0.45, gain: 0.35, a: 0.003 });
    k.play('whoosh', w(12, 'fling') - 0.15, { dur: 1.0, gain: 0.35 }); k.play('sparkle', w(12, 'dna'), { n: 6, gain: 0.45 });
    big_(w(12, 'dna') - 0.15, 'G5'); k.play('success', w(12, 'web') - 0.1, { f: 'E6', gain: 0.4 });
    k.play('error', w(13, 'tangled') - 0.15, { f: 'C4', gain: 0.15 });
    k.tone(w(13, 'die') - 0.15, { f: [[0, 700], [0.5, 300]], type: 'sine', dur: 0.5, gain: 0.08, minor: true });
    // end
    boing(w(14, 'blow') - 0.15, 0.16);
    k.play('success', w(14, 'splinter') - 0.1, { f: 'C6', gain: 0.5 }); k.play('sparkle', w(14, 'splinter'), { n: 8, gain: 0.6 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
