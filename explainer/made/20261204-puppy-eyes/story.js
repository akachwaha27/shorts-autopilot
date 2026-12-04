(function () {
  // ---------- Kawaii anime wolves-to-dogs: clean plum outlines, one cel-shadow tone, glossy anime eyes; chibi grey wolf + golden dog with liftable inner brows; sunset meadow / snowy dusk camp / mint generations / lilac lab / sky diagram / butter close-up / pink shelter street / golden porch palettes ----------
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
  const P_ = [{"s":0.25,"e":2.23,"text":"Wolves can't really do puppy eyes.","words":[["wolves",0.25],["cant",0.69],["really",0.98],["do",1.42],["puppy",1.57],["eyes",1.94]]},{"s":2.61,"e":3.81,"text":"Your dog can. Why?","words":[["your",2.61],["dog",2.98],["can",3.25],["why",3.53]]},{"s":4.33,"e":6.11,"text":"At least fifteen thousand years ago,","words":[["at",4.33],["least",4.45],["fifteen",4.75],["thousand",5.17],["years",5.64],["ago",5.94]]},{"s":6.59,"e":9.35,"text":"some wolves started hanging around human camps.","words":[["some",6.59],["wolves",6.87],["started",7.28],["hanging",7.77],["around",8.25],["human",8.66],["camps",9.01]]},{"s":9.72,"e":11.55,"text":"The shy ones kept their distance.","words":[["the",9.72],["shy",9.93],["ones",10.13],["kept",10.4],["their",10.67],["distance",11.01]]},{"s":12.03,"e":14.33,"text":"The bold, friendly ones got the scraps.","words":[["the",12.03],["bold",12.25],["friendly",12.55],["ones",13.14],["got",13.44],["the",13.66],["scraps",13.89]]},{"s":14.77,"e":16.41,"text":"Generation after generation,","words":[["generation",14.77],["after",15.43],["generation",15.76]]},{"s":16.83,"e":18.82,"text":"friendly wolves had friendlier pups,","words":[["friendly",16.83],["wolves",17.34],["had",17.73],["friendlier",17.92],["pups",18.56]]},{"s":19.17,"e":21.52,"text":"and slowly, wolves became dogs.","words":[["and",19.17],["slowly",19.45],["wolves",20.02],["became",20.58],["dogs",21.15]]},{"s":21.93,"e":27.06,"text":"Then in 2019, scientists dissected six dogs and four wolves.","words":[["then",21.93],["in",22.35],["2019",22.56],["scientists",22.98],["dissected",24.03],["six",24.97],["dogs",25.28],["and",25.7],["four",26.02],["wolves",26.43]]},{"s":27.53,"e":30.44,"text":"Every dog had a muscle that lifts the inner eyebrow.","words":[["every",27.53],["dog",27.87],["had",28.08],["a",28.29],["muscle",28.36],["that",28.77],["lifts",29.05],["the",29.4],["inner",29.61],["eyebrow",29.95]]},{"s":30.79,"e":32.29,"text":"The wolves barely had one.","words":[["the",30.79],["wolves",31.0],["barely",31.43],["had",31.86],["one",32.08]]},{"s":32.75,"e":35.32,"text":"That tiny lift makes eyes look big and sad,","words":[["that",32.75],["tiny",33.05],["lift",33.35],["makes",33.66],["eyes",34.03],["look",34.34],["big",34.64],["and",34.87],["sad",35.09]]},{"s":35.69,"e":36.56,"text":"like a baby's.","words":[["like",35.69],["a",36.04],["babys",36.12]]},{"s":36.98,"e":38.33,"text":"And in one shelter study,","words":[["and",36.98],["in",37.18],["one",37.32],["shelter",37.52],["study",37.99]]},{"s":38.76,"e":41.23,"text":"dogs that did it more got adopted faster.","words":[["dogs",38.76],["that",39.06],["did",39.36],["it",39.58],["more",39.73],["got",40.03],["adopted",40.26],["faster",40.78]]},{"s":41.64,"e":42.87,"text":"So did we tame dogs,","words":[["so",41.64],["did",41.8],["we",42.05],["tame",42.21],["dogs",42.54]]},{"s":43.03,"e":44.44,"text":"or did dogs tame us?","words":[["or",43.03],["did",43.22],["dogs",43.5],["tame",43.88],["us",44.25]]}];
  const BEATS = [
    { id: 'hook', s: 0, e: P_[1].e, on: 'FULL FRAME at 0 s: golden sunset meadow, a finished golden anime dog sitting large and centred doing puppy eyes (inner brows up, huge glossy eyes, sparkles), a smaller grey wolf beside it; "THE SECRET / EYEBROW" at full size; speed lines + push-in from frame 0; wolf tries and gets swirl eyes + sweat on "cant", dog brows pop up + sparkle burst on "can", "?!" on "why"' },
    { id: 'camp', s: P_[2].s, e: P_[3].e, on: 'snowy dusk Ice Age camp: campfire, hide tent, chibi human by the fire; "15,000+" number on "fifteen", YEARS AGO tag on "years"; wolves pop out of the snowy pines on "wolves", HUMAN CAMP tag on "camps"' },
    { id: 'shy-bold', s: P_[4].s, e: P_[5].e, on: 'same camp, camera trucks: shy wolf with sweat drop backs off into the trees on "shy" (SHY tag), bold wolf trots up wagging on "bold" (BOLD + FRIENDLY), human tosses a bone it catches on "scraps"' },
    { id: 'gens', s: P_[6].s, e: P_[8].e, on: 'mint polka-dot field: a row of canines pops in one by one on each "generation", ears go from pointy to floppy, fur grey to gold; GEN counter climbs; final dog pops large with heart burst on "dogs"; headline WOLF -> DOG' },
    { id: 'lab', s: P_[9].s, e: P_[9].e, on: 'lilac lab with a clipboard: "2019" number on "2019"; six dog head icons pop on "six", four wolf head icons on "four"; tags 6 DOGS / 4 WOLVES (no dissection imagery)' },
    { id: 'muscle', s: P_[10].s, e: P_[11].e, on: 'sky-blue diagram: dog face large with a glowing pink muscle band over each inner eye on "muscle", arrow up + LIFTS INNER BROW on "lifts"; wolf face slides in on "wolves" with a faint dotted band and BARELY tag on "barely"; check vs tiny mark' },
    { id: 'eyes', s: P_[12].s, e: P_[13].e, on: 'butter close-up of the dog face: brows lift on "lift", eyes grow big on "big", glossy sad tear-shine on "sad"; chibi baby face pops in beside it on "babys" with = sign' },
    { id: 'shelter', s: P_[14].s, e: P_[15].e, on: 'pink shelter street: SHELTER house, dog in front doing puppy eyes on "did", heart pops on "more", ADOPTED! stamp + confetti on "adopted", FASTER tag on "faster"' },
    { id: 'end', s: P_[16].s, e: P_[17].e, on: 'golden porch at sunset: chibi human and the dog face each other, both with heart eyes; WHO TAMED / WHO? headline, COMMENT! tag on "us" (loops back to the hook)' },
  ];
  const DURATION = P_[P_.length - 1].e + 0.5;

  // ---------- palette ----------
  const WOLF = { fur: '#a9b0c4', furS: '#838ba3', wh: '#f4f2f8', whS: '#d7d3e2', iris: '#e8a33b', ear: '#f6c9cf', nose: '#3a2c38' };
  const DOG = { fur: '#f5c98d', furS: '#dca468', wh: '#fff4e0', whS: '#f0d8b4', iris: '#8a4f2a', ear: '#c9844e', earS: '#a8673a', nose: '#3a2726' };
  const SKIN = '#ffd9bf', SKINS = '#f2b993', HAIR = '#6b3e2e';
  function mixPal(a, b, k) { const o = {}; Object.keys(a).forEach((key) => { o[key] = b[key] ? '#' + H.mix(a[key], b[key], k).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('') : a[key]; }); return o; }
  const SKY = {
    sunset: { top: '#f6a7a0', mid: '#ffc9a3', hor: '#ffe9b8', hill1: '#c9dd8f', hill2: '#a6c56f' },
    dusk: { top: '#4e5c96', mid: '#8f8fc4', hor: '#f0c3c9' },
    porch: { top: '#ffb48a', mid: '#ffd3a0', hor: '#fff0c4' },
  };
  function skyG(ctx, pal, hor, t, seed, stars, clouds = true) {
    const g = ctx.createLinearGradient(0, 0, 0, hor); g.addColorStop(0, pal.top); g.addColorStop(0.6, pal.mid); g.addColorStop(1, pal.hor);
    ctx.fillStyle = g; ctx.fillRect(-60, -60, W + 120, HH + 120);
    const r = H.rng(seed);
    if (stars) for (let i = 0; i < 26; i++) { const x = r.range(30, W - 30), y = r.range(160, hor - 120), R = r.range(5, 11), k = 0.55 + 0.45 * Math.sin(t * r.range(2, 4) + i); sparkle(ctx, x, y, R * k, i % 4 ? '#fff6dc' : C.butter, 0, 0); }
    if (clouds) { ctx.save(); ctx.globalAlpha = 0.55; ctx.fillStyle = C.white;
      for (let i = 0; i < 3; i++) { const x = ((r.range(0, W + 300) + t * 14) % (W + 300)) - 150; ctx.fill(cloudP(x, r.range(560, hor - 220), r.range(0.9, 1.5))); }
      ctx.restore(); }
  }
  function hills(ctx, pal, y0, seed) {
    const r = H.rng(seed);
    [[pal.hill1, y0 - 80, 0.8], [pal.hill2, y0, 1]].forEach(([col, yy, k]) => {
      const p = new Path2D(); p.moveTo(-60, HH + 60); p.lineTo(-60, yy);
      for (let x = -60; x <= W + 160; x += 220) { const h = r.range(40, 130) * k; p.quadraticCurveTo(x + 110, yy - h, x + 220, yy); }
      p.lineTo(W + 160, HH + 60); p.closePath(); cel(ctx, p, col, H.rgba(H.mix(col, C.plum, 0.18)), -10, -10, 5);
    });
  }
  function grassTufts(ctx, t, seed, y0, y1, col) {
    const r = H.rng(seed); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let i = 0; i < 16; i++) { const x = r.range(30, W - 30), y = r.range(y0, y1), sw = Math.sin(t * 2 + i) * 4;
      ctx.beginPath(); ctx.moveTo(x - 12, y); ctx.quadraticCurveTo(x - 14 + sw, y - 20, x - 18 + sw, y - 30); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sw, y - 26, x + sw, y - 40); ctx.moveTo(x + 12, y); ctx.quadraticCurveTo(x + 14 + sw, y - 20, x + 18 + sw, y - 30); ctx.stroke(); }
    ctx.restore();
  }

  // ---------- chibi canine (front, sitting): wolf <-> dog via o.k (0 wolf .. 1 dog) ----------
  function canine(ctx, x, y, s, o = {}) {
    const t = o.t || 0, k = o.k != null ? o.k : 1, pal = o.pal || mixPal(WOLF, DOG, k);
    const brow = H.clamp(o.brow || 0), es = (o.eyeScale || 1) * (1 + 0.12 * brow);
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.sx || 1), s * (o.sy || 1)); if (o.flip) ctx.scale(-1, 1); ctx.rotate(o.rot || 0);
    // tail (behind, wagging)
    const wag = Math.sin(t * (o.wagSp || 9)) * (o.wag != null ? o.wag : 0.25);
    ctx.save(); ctx.translate(80, 150); ctx.rotate(-0.5 + wag);
    const tail = new Path2D(); tail.moveTo(-10, 10); tail.bezierCurveTo(40, -20, 120, -60, 140 - 30 * k, -150 + 40 * k); tail.bezierCurveTo(150, -110, 110, -20, 30, 40); tail.closePath();
    cel(ctx, tail, pal.fur, pal.furS, -6, -6, 5); ctx.save(); ctx.clip(tail); ctx.fillStyle = pal.wh; ctx.fill(ellP(140 - 30 * k, -140 + 40 * k, 34, 30)); ctx.restore(); ol(ctx, tail, 5);
    ctx.restore();
    // body + chest
    const body = ellP(0, 110, 112, 120);
    cel(ctx, body, pal.fur, pal.furS, -12, -12, 0);
    ctx.save(); ctx.clip(body); ctx.fillStyle = pal.wh; ctx.fill(ellP(0, 70, 58, 90)); ctx.restore(); ol(ctx, body, 5);
    [-1, 1].forEach((sd) => cel(ctx, ellP(sd * 70, 222, 40, 22), pal.fur, pal.furS, -3, -3, 4.5));
    [-1, 1].forEach((sd) => { cel(ctx, rrP(sd * 38 - 24, 120, 48, 110, 24), pal.fur, pal.furS, -4, -4, 4.5); cel(ctx, ellP(sd * 38, 228, 30, 18), pal.wh, pal.whS, -2, -2, 4.5); });
    // ears: pointy (wolf) -> floppy (dog)
    const flop = H.clamp((k - 0.35) / 0.65);
    [-1, 1].forEach((sd) => {
      ctx.save(); ctx.translate(sd * 86, -200); ctx.rotate(sd * H.lerp(0.18, 2.5, flop) + Math.sin(t * 3 + sd) * 0.04);
      const len = H.lerp(140 - 20 * k, 130, flop), wd = H.lerp(56, 50, flop);
      const e = flop < 0.5 ? roundPoly([[-wd, 20], [0, -len], [wd, 20]], 18) : ellP(0, -len * 0.48, wd, len * 0.6);
      cel(ctx, e, flop < 0.5 ? pal.fur : DOG.ear, flop < 0.5 ? pal.furS : DOG.earS, -5 * sd, -5, 5);
      if (flop < 0.5) cel(ctx, roundPoly([[-wd * 0.5, 6], [0, -len * 0.7], [wd * 0.5, 6]], 10), pal.ear, '#ea9faa', -2, -2, 0);
      ctx.restore();
    });
    // wolf ruff: spiky cheek fur behind the head
    if (k < 0.7) { const rk = 1 - k / 0.7; [-1, 1].forEach((sd) => { const pts = []; for (let i = 0; i <= 6; i++) { const a = -0.5 + i * 0.32, rr = (i % 2 ? 150 : 150 + 46 * rk); pts.push([sd * Math.cos(a) * rr, -95 + Math.sin(a) * rr * 0.85]); } pts.push([sd * 40, -40]); pts.push([sd * 40, -150]); cel(ctx, roundPoly(pts, 10), pal.fur, pal.furS, -4 * sd, -4, 5); }); }
    // head
    const head = ellP(0, -120, 142, 122);
    cel(ctx, head, pal.fur, pal.furS, -14, -14, 0);
    ctx.save(); ctx.clip(head);
    if (k < 0.6) { ctx.fillStyle = H.rgba(pal.wh, 1 - k); [-1, 1].forEach((sd) => ctx.fill(ellP(sd * 90, -60, 70, 46, sd * -0.4))); ctx.fill(ellP(0, -235, 24, 60)); }
    ctx.fillStyle = pal.wh; ctx.fill(ellP(0, -62, 72, 52));
    if (k < 0.6) { ctx.fillStyle = pal.furS; ctx.fill(ellP(0, -250, 150, 60)); }
    ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fill(ellP(-64, -192, 52, 16, -0.4));
    ctx.restore(); ol(ctx, head, 5);
    // wolf snout: longer muzzle that shrinks as k -> 1
    const sn = 1 - k;
    if (sn > 0.02) { const sp = ellP(0, -66 + 16 * sn, 60, 44 + 20 * sn); cel(ctx, sp, pal.wh, pal.whS, -4, -4, 4.5); }
    const ny = -88 + 30 * sn;
    if (o.under) o.under(ctx);
    // eyes
    const look = o.look || [0, 0];
    const ry = H.lerp(30, 40, k) * es, rx = H.lerp(28, 33, k) * es;
    eye(ctx, -54, -132, rx, ry, pal.iris, o.L || 'normal', -1, look); eye(ctx, 54, -132, rx, ry, pal.iris, o.R || 'normal', 1, look);
    if (o.tear) { ctx.save(); ctx.fillStyle = 'rgba(160,215,255,0.85)'; [-1, 1].forEach((sd) => ctx.fill(ellP(sd * 54, -132 + ry * 0.75, rx * 0.8, ry * 0.18))); ctx.restore(); }
    // brows: inner ends lift with o.brow (that is the LAOM movement)
    if (o.brows !== false) {
      ctx.save(); ctx.strokeStyle = C.dark; ctx.lineCap = 'round'; ctx.lineWidth = 10;
      [-1, 1].forEach((sd) => { const yb = -132 - ry - 22; ctx.beginPath(); ctx.moveTo(sd * 88, yb + 6 + brow * 4); ctx.quadraticCurveTo(sd * 60, yb - 4 - brow * 10, sd * 26, yb + 2 - brow * 30 + (1 - k) * 18); ctx.stroke(); });
      ctx.restore();
    }
    if (o.over) o.over(ctx, ry);
    if (o.blush !== false) { blush(ctx, -100, -74, 20, 10); blush(ctx, 100, -74, 20, 10); }
    cel(ctx, roundPoly([[-24, ny], [24, ny], [0, ny + 22]], 12), pal.nose, '#1e1418', -2, -2, 3.5);
    shine(ctx, -8, ny + 4, 7, 4, -0.2, 0.8);
    mouth(ctx, 0, ny + 38, 16, o.mouth || 'w');
    if (o.tongue) { cel(ctx, rrP(-14, ny + 44, 28, 36, 14), '#ff8fab', '#e86d8d', -2, -2, 3.5); }
    if (o.sweat) sweat(ctx, 158, -210, 0.9);
    ctx.restore();
  }
  // icon head (for counting)
  function canineHead(ctx, x, y, s, k, t, ph = 0) {
    ctx.save(); ctx.translate(x, y + Math.sin(t * 3 + ph) * 4); ctx.scale(s, s); ctx.translate(0, 120);
    ctx.save(); ctx.beginPath(); ctx.rect(-260, -420, 520, 400); ctx.clip();
    canine(ctx, 0, 0, 1, { t, k, wag: 0, L: k > 0.5 ? 'normal' : 'normal', mouth: k > 0.5 ? 'smile' : 'w' });
    ctx.restore(); ctx.restore();
  }

  // ---------- chibi human (Ice Age poncho or modern hoodie) ----------
  function human(ctx, x, y, s, o = {}) {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.flip) ctx.scale(-1, 1);
    const coat = o.coat || '#b9835a', coatS = o.coatS || '#956443';
    // legs
    [-1, 1].forEach((sd) => cel(ctx, rrP(sd * 34 - 20, 120, 40, 90, 18), o.legs || '#7a5a48', '#5e4436', -3, -3, 4.5));
    // body
    const bd = roundPoly([[-90, 150], [-60, -20], [60, -20], [90, 150]], 30);
    cel(ctx, bd, coat, coatS, -8, -8, 5);
    if (o.fur) { ctx.save(); ctx.clip(bd); ctx.fillStyle = '#f4e6d0'; for (let i = -4; i <= 4; i++) ctx.fill(ellP(i * 24, -14, 18, 14)); ctx.restore(); ol(ctx, bd, 5); }
    // arm (throwing / waving)
    const arm = o.arm || 0;
    ctx.save(); ctx.translate(58, 20); ctx.rotate(H.lerp(0.4, -1.9, arm));
    cel(ctx, rrP(-18, 0, 36, 100, 18), coat, coatS, -3, -3, 4.5); cel(ctx, ellP(0, 104, 22, 20), SKIN, SKINS, -2, -2, 4);
    if (o.hold) o.hold(ctx);
    ctx.restore();
    ctx.save(); ctx.translate(-58, 20); ctx.rotate(0.35); cel(ctx, rrP(-18, 0, 36, 100, 18), coat, coatS, -3, -3, 4.5); cel(ctx, ellP(0, 104, 22, 20), SKIN, SKINS, -2, -2, 4); ctx.restore();
    // head
    const hd = ellP(0, -110, 100, 92);
    cel(ctx, hd, SKIN, SKINS, -10, -10, 5);
    const hair = new Path2D(); hair.moveTo(-104, -100); hair.bezierCurveTo(-120, -230, 120, -240, 104, -100); hair.quadraticCurveTo(70, -170, 20, -160); hair.quadraticCurveTo(-10, -190, -40, -150); hair.quadraticCurveTo(-80, -160, -104, -100); hair.closePath();
    cel(ctx, hair, o.hair || HAIR, H.rgba(H.mix(o.hair || HAIR, C.dark, 0.3)), -5, -5, 5);
    const look = o.look || [0, 0];
    eye(ctx, -38, -100, 22, 27, o.iris || '#5a7bd6', o.L || 'normal', -1, look); eye(ctx, 38, -100, 22, 27, o.iris || '#5a7bd6', o.R || 'normal', 1, look);
    blush(ctx, -64, -66, 16, 8); blush(ctx, 64, -66, 16, 8);
    mouth(ctx, 0, -52, 12, o.mouth || 'smile');
    ctx.restore();
  }

  // ---------- props ----------
  function pine(ctx, x, y, s, snow = true) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-16, -10, 32, 70, 8), '#8a6450', '#6c4c3c', -3, -3, 4.5);
    [[0, -40, 120], [0, -130, 96], [0, -210, 70]].forEach(([px, py, wd]) => {
      const p = roundPoly([[px - wd, py + 30], [px, py - 90], [px + wd, py + 30]], 16);
      cel(ctx, p, '#5f9e8f', '#467d71', -6, -6, 4.5);
      if (snow) { ctx.save(); ctx.clip(p); ctx.fillStyle = '#f6f8ff'; ctx.fill(ellP(px, py - 70, wd * 0.5, 34)); ctx.restore(); ol(ctx, p, 4.5); }
    });
    ctx.restore();
  }
  function campfire(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const gl = ctx.createRadialGradient(0, -40, 10, 0, -40, 260); gl.addColorStop(0, 'rgba(255,214,140,0.55)'); gl.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = gl; ctx.fillRect(-280, -300, 560, 420);
    [[-0.35], [0.35]].forEach(([r]) => { ctx.save(); ctx.rotate(r); cel(ctx, rrP(-90, -14, 180, 30, 15), '#9a6a4c', '#7a4f37', -3, -3, 4.5); ctx.restore(); });
    const tq = q15(t);
    [[0, 1, '#ff8a5c', '#ff6a3d'], [0, 0.66, '#ffcf3d', '#f5a623'], [0, 0.36, '#fff4b0', '#ffe27a']].forEach(([fx, k, c1, c2], i) => {
      const f = new Path2D(), hgt = 150 * k * (1 + 0.08 * Math.sin(tq * 14 + i)), wd = 70 * k;
      f.moveTo(-wd, 0); f.bezierCurveTo(-wd, -hgt * 0.5, -wd * 0.2 + Math.sin(tq * 9 + i) * 10, -hgt * 0.7, Math.sin(tq * 11 + i) * 12, -hgt);
      f.bezierCurveTo(wd * 0.3, -hgt * 0.6, wd, -hgt * 0.45, wd, 0); f.closePath();
      cel(ctx, f, c1, c2, -4, -4, i === 0 ? 4.5 : 0);
    });
    ctx.restore();
  }
  function tent(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const p = roundPoly([[-160, 0], [0, -230], [160, 0]], 20);
    cel(ctx, p, '#d9b48c', '#b8916b', -8, -8, 5);
    cel(ctx, roundPoly([[-50, 0], [0, -110], [50, 0]], 10), '#5a4038', '#3e2a24', -2, -2, 4);
    ctx.strokeStyle = C.plum; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-20, -250); ctx.lineTo(0, -222); ctx.lineTo(24, -256); ctx.stroke();
    ctx.restore();
  }
  function boneP(len = 110, r = 22) {
    const p = new Path2D(); p.addPath(rrP(-len / 2, -r * 0.5, len, r, r * 0.5));
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([a, b]) => { p.moveTo(a * len / 2 + r * 0.7, b * r * 0.55); p.arc(a * len / 2, b * r * 0.55, r * 0.7, 0, TAU); });
    return p;
  }
  function bone(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); union(ctx, [boneP()], '#fff6e0', 4.5); ctx.restore(); }
  function clipboard(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-330, -380, 660, 760, 40), '#c99b6c', '#a77c52', -8, -8, 5);
    cel(ctx, rrP(-290, -330, 580, 680, 24), C.white, '#e9e3f5', -4, -4, 4.5);
    cel(ctx, rrP(-110, -410, 220, 70, 24), '#b3a8f0', '#8e82d9', -3, -3, 4.5);
    ctx.restore();
  }
  function baby(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const hd = ellP(0, 0, 120, 112); cel(ctx, hd, SKIN, SKINS, -10, -10, 5);
    ctx.strokeStyle = C.plum; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-6, -110); ctx.quadraticCurveTo(20, -150, 30, -116); ctx.stroke();
    eye(ctx, -44, 6, 34, 42, '#5a7bd6', 'normal', -1, [0, 0.1]); eye(ctx, 44, 6, 34, 42, '#5a7bd6', 'normal', 1, [0, 0.1]);
    ctx.save(); ctx.strokeStyle = C.dark; ctx.lineWidth = 7; ctx.lineCap = 'round'; [-1, 1].forEach((sd) => { ctx.beginPath(); ctx.moveTo(sd * 70, -50); ctx.quadraticCurveTo(sd * 46, -58, sd * 22, -70); ctx.stroke(); }); ctx.restore();
    blush(ctx, -78, 50, 18, 9); blush(ctx, 78, 50, 18, 9);
    mouth(ctx, 0, 64, 10, 'o');
    ctx.restore();
  }
  function house(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-300, -260, 600, 420, 26), '#fff1d6', '#efd8b2', -8, -8, 5);
    cel(ctx, roundPoly([[-360, -240], [0, -470], [360, -240]], 26), '#ff9f9f', '#e67f86', -8, -8, 5);
    cel(ctx, rrP(-70, -40, 140, 200, 60), '#a6d8f0', '#7fbfe0', -4, -4, 4.5);
    [[-200, -150], [200, -150]].forEach(([wx, wy]) => { cel(ctx, rrP(wx - 60, wy - 50, 120, 100, 18), '#cbe9fb', '#93c9ee', -4, -4, 4.5); });
    cel(ctx, rrP(-200, -380, 400, 80, 30), C.white, '#e8e2f2', -3, -3, 4.5);
    kText(ctx, 'SHELTER', 0, -322, 52, { fill: C.pinkD, line: C.white, lw: 0.12, shadow: false });
    ctx.restore();
  }
  function crowd(ctx, n, x0, x1, y, s, t, seed) { const r = H.rng(seed); for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (n === 1 ? 0.5 : i / (n - 1)); human(ctx, x, y + r.range(-10, 10), s, { t, coat: r.pick(['#8fc7ff', '#ffb3c7', '#b6e36b', '#d8c7ff']), coatS: '#7f8fd0', hair: r.pick(['#6b3e2e', '#2b1b14', '#c98a5c']), legs: '#6c6fa8' }); } }

  // ---------- scenes ----------
  const sceneT = [0, 4.2, 9.6, 14.62, 21.75, 27.35, 32.55, 36.8, 41.45];
  const scenes = [
    // 0: hook: full frame at t = 0
    { s: sceneT[0], draw(ctx, t) {
      const push = 1 + t * 0.018;
      const ca = w(0, 'cant') - 0.15, ey = w(0, 'eyes') - 0.15, dg = w(1, 'dog') - 0.15, cn = w(1, 'can') - 0.15, wy = w(1, 'why') - 0.15;
      ctx.save(); ctx.translate(540, 1150); ctx.scale(push, push); ctx.translate(-540, -1150);
      skyG(ctx, SKY.sunset, 1250, t, 3, false); hills(ctx, SKY.sunset, 1430, 5);
      cel(ctx, ellP(840, 760, 90, 90), '#fff3c4', '#ffd38a', -8, -8, 4.5);
      speedLines(ctx, 600, 1120, t, 22, 470, 'rgba(255,255,255,0.6)');
      grassTufts(ctx, t, 6, 1500, 1640, '#7fa64f');
      // wolf (smaller, left): tries the face and fails
      const fail = t > ca;
      canine(ctx, 215, 1370 + bob(t, 1, 4), 0.78, { t, k: 0, wag: 0.05, L: fail ? 'swirl' : 'normal', R: fail ? 'swirl' : 'normal', mouth: fail ? 'wobble' : 'flat', sweat: fail, brows: true, brow: 0, look: [0.5, 0] });
      // dog (main subject, large, centred): puppy eyes already on at t = 0, then a bigger lift on "can"
      const lift = 0.75 + 0.25 * seg(t, cn - 0.1, cn + 0.2), sq = squash(t, cn, 0.12);
      canine(ctx, 620, 1290 + bob(t, 0, 6), 1.55, { t, k: 1, brow: lift, wag: 0.35, mouth: 'w', look: [-0.15, -0.35], tear: t > cn, sx: sq[0], sy: sq[1] });
      ctx.restore();
      twinkles(ctx, W, HH, t, 4, 10, (x, y) => y < 560 || y > 1650);
      sparkle(ctx, 880, 860, 30 * (0.6 + 0.4 * Math.sin(t * 5)), C.white, 0, 3.5); sparkle(ctx, 380, 900, 22 * (0.6 + 0.4 * Math.sin(t * 6 + 1)), C.butter, 0, 3.5);
      if (t > cn) burst(ctx, 620, 1060, t, cn, 330);
      if (t > ey && t < dg) stampTag(ctx, 'NOPE', 215, 960, 54, t, ey, C.sky, -0.08);
      if (t > wy) { qmark(ctx, 900, 1000, 140, t, wy, 0, '?!'); }
      // hook words: full size and opacity at t = 0
      ctx.save(); ctx.translate(540, 310); ctx.rotate(Math.sin(t * 3) * 0.015);
      fitText(ctx, 'THE SECRET', 0, 0, 140, 960, { fill: C.white, line: C.pinkD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
      ctx.save(); ctx.translate(540, 480); ctx.rotate(-0.04 + Math.sin(t * 4) * 0.02);
      fitText(ctx, 'EYEBROW', 0, 0, 175, 960, { fill: C.butter, line: C.skyD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
    } },

    // 1: Ice Age camp, 15,000+ years ago, wolves appear
    { s: sceneT[1], draw(ctx, t) {
      const fi = w(2, 'fifteen') - 0.15, yr = w(2, 'years') - 0.15, wo = w(3, 'wolves') - 0.15, cp = w(3, 'camps') - 0.15;
      const z = 1 + seg(t, sceneT[1], sceneT[2]) * 0.05;
      ctx.save(); ctx.translate(540, 1300); ctx.scale(z, z); ctx.translate(-540, -1300);
      skyG(ctx, SKY.dusk, 1250, t, 11, true, false);
      cel(ctx, rrP(-60, 1240, W + 120, 900, 0), '#eef1ff', '#cfd4f2', 0, -14, 5);
      [[80, 1250, 1.0], [960, 1230, 1.1], [250, 1180, 0.7], [820, 1170, 0.7]].forEach(([x, y, s]) => pine(ctx, x, y, s));
      tent(ctx, 300, 1470, 1.0);
      campfire(ctx, 640, 1560, 1.05, t);
      human(ctx, 820, 1470, 0.85, { t, coat: '#b9835a', fur: true, look: [-0.6, 0.2], mouth: 'smile' });
      // wolves peek out of the pines
      const wp = pop(t, wo, 1.1);
      if (wp.s > 0) {
        [[150, 1265, 0.42, 1], [940, 1240, 0.46, -1]].forEach(([x, y, s, f], i) => { ctx.save(); ctx.translate(x, y); ctx.scale(wp.sx, wp.sy); canine(ctx, 0, 0, s, { t, k: 0, flip: f < 0, wag: 0.1, look: [f * 0.7, 0.2], mouth: 'flat', ph: i }); ctx.restore(); });
        qmark(ctx, 150, 1050, 90, t, wo + 0.1, 0); qmark(ctx, 950, 1030, 90, t, wo + 0.2, 1.3);
      }
      ctx.restore();
      if (t > fi) numPop(ctx, '15,000+', 540, 720, 190, t, fi, { line: C.lavD, rot: -0.03 });
      stampTag(ctx, 'YEARS AGO', 540, 860, 60, t, yr, C.butter, 0.03);
      stampTag(ctx, 'HUMAN CAMP', 300, 1640, 52, t, cp, C.peach, -0.04);
      headline(ctx, t, [['ICE AGE', P_[2].s - 0.05, 150], ['WOLVES SHOW UP', wo, 120]], 320, 140, C.skyD);
    } },

    // 2: shy vs bold (same camp, camera trucks right)
    { s: sceneT[2], draw(ctx, t) {
      const sh = w(4, 'shy') - 0.15, di = w(4, 'distance') - 0.15, bo = w(5, 'bold') - 0.15, fr = w(5, 'friendly') - 0.15, sc = w(5, 'scraps') - 0.15;
      const tr = seg(t, sceneT[2], sceneT[3]) * 60;
      ctx.save(); ctx.translate(-tr, 0);
      skyG(ctx, SKY.dusk, 1250, t, 12, true, false);
      cel(ctx, rrP(-60, 1240, W + 200, 900, 0), '#eef1ff', '#cfd4f2', 0, -14, 5);
      [[40, 1250, 1.0], [210, 1190, 0.75], [1060, 1240, 1.0]].forEach(([x, y, s]) => pine(ctx, x, y, s));
      campfire(ctx, 900, 1600, 0.9, t);
      // human throws a bone on "scraps"
      const thr = seg(t, sc - 0.35, sc - 0.05);
      human(ctx, 930, 1430, 0.8, { t, flip: true, coat: '#b9835a', fur: true, arm: thr, look: [-0.7, 0.3], mouth: t > sc ? 'smile' : 'w' });
      // shy wolf backs off to the left
      const away = seg(t, sh, di + 0.4);
      canine(ctx, H.lerp(260, 120, away), 1420 - away * 60, H.lerp(0.62, 0.48, away), { t, k: 0, wag: 0, L: 'squeeze', R: 'squeeze', mouth: 'wobble', sweat: t > sh, look: [-0.6, 0] });
      // bold wolf trots in
      const inK = seg(t, bo - 0.3, bo + 0.4);
      const bx = H.lerp(320, 600, inK), hopY = inK > 0 && inK < 1 ? -Math.abs(Math.sin(t * 12)) * 26 : 0;
      if (t > bo - 0.3) {
        const caught = t > sc + 0.3;
        canine(ctx, bx, 1480 + hopY, 0.72, { t, k: 0.12, wag: 0.5, wagSp: 14, L: caught ? 'happy' : 'normal', R: caught ? 'happy' : 'normal', mouth: caught ? 'smile' : 'w', look: [0.6, -0.2],
          over: caught ? (c2) => bone(c2, 0, -40, 1.0, 0.1) : null });
        if (caught) { impactLines(ctx, bx - tr * 0, 1430, 120, t, sc + 0.3, 10); heart(ctx, bx + 120, 1180 + Math.sin(t * 4) * 8, 34); }
      }
      // bone in flight
      if (t > sc - 0.05 && t < sc + 0.3) { const u = H.clamp((t - (sc - 0.05)) / 0.35); bone(ctx, H.lerp(860, 600, u), 1330 - Math.sin(u * Math.PI) * 220, 0.9, u * 9); }
      ctx.restore();
      stampTag(ctx, 'SHY', 230, 1700, 70, t, sh, C.sky, -0.06);
      if (t > bo) stampTag(ctx, 'BOLD', 560, 1110, 70, t, bo, C.butter, 0.05);
      stampTag(ctx, 'FRIENDLY', 560, 1700, 62, t, fr, C.pink, -0.03);
      headline(ctx, t, [['SHY = HUNGRY', sh, 130], ['BOLD = FED', bo, 140], ['FREE SCRAPS!', sc, 130]], 320, 140, C.pinkD);
    } },

    // 3: generations: wolf -> dog (ears flop, fur goes gold)
    { s: sceneT[3], draw(ctx, t) {
      bg(ctx, W, HH, t, { base: '#d7f3e6', dot: '#bfe8d4', acc: '#fff1a8', kind: 'stars' }, 15);
      const g1 = w(6, 'generation', 1) - 0.15, g2 = w(6, 'generation', 2) - 0.15, fy = w(7, 'friendly') - 0.15, pu = w(7, 'pups') - 0.15, sl = w(8, 'slowly') - 0.15, dg = w(8, 'dogs') - 0.15;
      const times = [g1, g2, fy, pu];
      const ks = [0, 0.3, 0.6, 0.85];
      const fin = seg(t, dg - 0.1, dg + 0.25);
      // a winding path of generations
      const pos = [[230, 1000], [800, 1080], [270, 1360], [810, 1450]];
      dotted(ctx, [[230, 1000], [520, 1040], [800, 1080]], seg(t, g2 - 0.3, g2), C.mintD, 7, 24, 0.8);
      dotted(ctx, [[800, 1080], [540, 1220], [270, 1360]], seg(t, fy - 0.3, fy), C.mintD, 7, 24, 0.8);
      dotted(ctx, [[270, 1360], [540, 1400], [810, 1450]], seg(t, pu - 0.3, pu), C.mintD, 7, 24, 0.8);
      ctx.save(); ctx.globalAlpha = 1 - fin * 0.85;
      times.forEach((t0, i) => { const p = pop(t, t0, 1.2); if (p.s <= 0) return; ctx.save(); ctx.translate(pos[i][0], pos[i][1]); ctx.scale(p.sx, p.sy);
        canine(ctx, 0, 0, 0.5 + i * 0.03, { t, k: ks[i], wag: 0.15 + i * 0.12, mouth: i > 1 ? 'smile' : 'w', L: i === 3 ? 'happy' : 'normal', R: i === 3 ? 'happy' : 'normal', look: [0, 0.2] }); ctx.restore();
        stampTag(ctx, 'GEN ' + ['1', '2', '50', '500+'][i], pos[i][0], pos[i][1] + 170, 40, t, t0 + 0.1, [C.sky, C.lav, C.peach, C.butter][i], 0.03); });
      ctx.restore();
      if (fin > 0) {
        const p = pop(t, dg - 0.1, 1.2);
        ctx.save(); ctx.translate(540, 1280); ctx.scale(p.sx, p.sy); canine(ctx, 0, 0, 1.25, { t, k: 1, wag: 0.5, wagSp: 14, mouth: 'smile', tongue: true, L: 'happy', R: 'happy' }); ctx.restore();
        burst(ctx, 540, 1100, t, dg, 360); confetti(ctx, t, dg, 540, 1000, 26, 33);
      }
      headline(ctx, t, [['GENERATION', g1 - 0.05, 140], ['AFTER GENERATION', g2, 110], ['FRIENDLIER PUPS', fy, 116], ['WOLF → DOG', sl, 150]], 320, 140, C.mintD);
    } },

    // 4: 2019 lab: six dogs, four wolves
    { s: sceneT[4], draw(ctx, t) {
      bg(ctx, W, HH, t, { base: '#ece6ff', dot: '#dcd3fb', acc: '#ffe0ef', kind: 'hearts' }, 21);
      const yr = w(9, '2019') - 0.15, sx_ = w(9, 'six') - 0.15, fo = w(9, 'four') - 0.15, wv = w(9, 'wolves') - 0.15, sci = w(9, 'scientists') - 0.15;
      const cp = pop(t, P_[9].s - 0.05);
      ctx.save(); ctx.translate(540, 1200); ctx.scale(cp.sx, cp.sy); clipboard(ctx, 0, 0, 1.15); ctx.restore();
      if (t > yr) numPop(ctx, '2019', 540, 760, 170, t, yr, { line: C.lavD, rot: -0.03 });
      if (t > sci && t < sx_) { const p = pop(t, sci, 1.2), out = popOut(t, sx_ - 0.2, 0.2); ctx.save(); ctx.translate(540, 1230); ctx.scale(p.sx * out, p.sy * out);
        canineHead(ctx, -150, 0, 0.75, 1, t, 0); canineHead(ctx, 150, 0, 0.75, 0, t, 1); kText(ctx, 'VS', 0, 30, 90, { fill: C.butter, line: C.lavD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
        stampTag(ctx, 'FACE MUSCLES', 540, 1500, 56, t, w(9, 'dissected') - 0.15, C.pink, -0.03); }
      for (let i = 0; i < 6; i++) { const p = pop(t, sx_ + i * 0.08, 1.2); if (p.s <= 0) continue; const x = 300 + (i % 3) * 240, y = 1000 + Math.floor(i / 3) * 210;
        ctx.save(); ctx.translate(x, y); ctx.scale(p.sx, p.sy); canineHead(ctx, 0, 0, 0.42, 1, t, i); ctx.restore(); }
      for (let i = 0; i < 4; i++) { const p = pop(t, fo + i * 0.08, 1.2); if (p.s <= 0) continue; const x = 360 + (i % 2) * 360, y = 1460 + Math.floor(i / 2) * 0 ; const xx = 210 + i * 220;
        ctx.save(); ctx.translate(xx, 1470); ctx.scale(p.sx, p.sy); canineHead(ctx, 0, 0, 0.42, 0, t, i + 3); ctx.restore(); }
      stampTag(ctx, '6 DOGS', 540, 1300, 56, t, sx_ + 0.3, C.butter, -0.02);
      stampTag(ctx, '4 WOLVES', 540, 1650, 56, t, fo + 0.3, C.sky, 0.02);
      if (t > sci) { const p = pop(t, sci); ctx.save(); ctx.translate(880, 560); ctx.scale(p.sx * 0.9, p.sy * 0.9); ctx.restore(); }
      headline(ctx, t, [['SCIENCE TIME', P_[9].s - 0.05, 140], ['FACE CHECK', sci + 0.3, 140]], 320, 140, C.lavD);
    } },

    // 5: the muscle: dog has it, wolf barely
    { s: sceneT[5], draw(ctx, t) {
      bg(ctx, W, HH, t, { base: '#d9efff', dot: '#c2e3fb', acc: '#fff1a8', kind: 'dots' }, 27);
      const mu = w(10, 'muscle') - 0.15, li = w(10, 'lifts') - 0.15, inn = w(10, 'inner') - 0.15, wv = w(11, 'wolves') - 0.15, ba = w(11, 'barely') - 0.15;
      const side = seg(t, wv - 0.3, wv + 0.2);
      const dx = H.lerp(540, 300, side), ds = H.lerp(1.45, 0.92, side);
      const band = (c2, ry, k, faint) => { // the levator anguli oculi medialis, drawn as a pink band over each inner eye
        [-1, 1].forEach((sd) => { const yb = -132 - ry - 14; const p = new Path2D(); p.moveTo(sd * 24, yb + 22); p.quadraticCurveTo(sd * 20, yb - 12, sd * 40, yb - 38);
          c2.save(); c2.lineCap = 'round';
          if (faint) { c2.setLineDash([4, 14]); c2.strokeStyle = 'rgba(255,95,130,0.85)'; c2.lineWidth = 8; c2.globalAlpha = k; c2.stroke(p); }
          else { c2.globalAlpha = k; c2.strokeStyle = C.plum; c2.lineWidth = 24; c2.stroke(p); c2.strokeStyle = '#ff7f9f'; c2.lineWidth = 15; c2.stroke(p); c2.strokeStyle = 'rgba(255,255,255,0.7)'; c2.lineWidth = 5; c2.stroke(p); }
          c2.restore(); }); };
      const mk = H.clamp((t - mu) / 0.3), lift = seg(t, li, inn + 0.2);
      canine(ctx, dx, 1260, ds, { t, k: 1, wag: 0.3, brow: lift, mouth: 'w', look: [0, -0.3], over: (c2, ry) => band(c2, ry, mk, false) });
      if (t > mu) { const p = pop(t, mu); if (side < 0.5) { ctx.save(); ctx.translate(540, 760); ctx.scale(p.sx, p.sy); tag(ctx, 0, 0, 'BROW MUSCLE', C.pink, 1, 58); ctx.restore(); } }
      if (t > li && side < 0.5) { dotted(ctx, [[860, 1100], [880, 960], [870, 840]], seg(t, li, li + 0.3), C.pinkD, 8, 26, 1.1); stampTag(ctx, 'LIFTS INNER BROW', 540, 1680, 54, t, inn, C.butter, -0.02); }
      if (side > 0) {
        canine(ctx, H.lerp(1300, 790, side), 1260, 0.92, { t, k: 0, wag: 0.05, mouth: 'flat', look: [0, -0.2], over: (c2, ry) => band(c2, ry, t > ba ? 1 : 0, true) });
        stampTag(ctx, 'DOG ✔', 300, 1600, 56, t, wv, C.mint, -0.03);
        if (t > ba) stampTag(ctx, 'WOLF: BARELY', 790, 1600, 50, t, ba, C.sky, 0.03);
      }
      headline(ctx, t, [['EVERY DOG HAD', P_[10].s - 0.05, 130], ['A BROW MUSCLE', mu, 130], ['WOLVES?', wv, 160], ['BARELY!', ba, 160]], 320, 140, C.skyD);
    } },

    // 6: puppy eyes = baby face
    { s: sceneT[6], draw(ctx, t) {
      bg(ctx, W, HH, t, { base: '#fff4c9', dot: '#ffe9a0', acc: '#ffd0dc', kind: 'hearts' }, 33);
      const ti = w(12, 'tiny') - 0.15, li = w(12, 'lift') - 0.15, bg_ = w(12, 'big') - 0.15, sd = w(12, 'sad') - 0.15, bb = w(13, 'babys') - 0.15, lk = w(13, 'like') - 0.15;
      const lift = seg(t, li - 0.1, li + 0.25), grow = 1 + 0.18 * seg(t, bg_ - 0.1, bg_ + 0.2);
      const side = seg(t, lk - 0.25, lk + 0.15);
      const z = H.lerp(1.9, 1.05, side);
      ctx.save(); ctx.translate(H.lerp(540, 320, side), H.lerp(1500, 1250, side)); ctx.scale(z, z);
      canine(ctx, 0, 0, 1, { t, k: 1, wag: 0.3, brow: lift, eyeScale: grow, tear: t > sd, mouth: t > sd ? 'wobble' : 'w', look: [0, -0.4] });
      ctx.restore();
      if (t > sd && side < 0.5) sparkle(ctx, 720, 980, 34 * (0.6 + 0.4 * Math.sin(t * 7)), C.white, 0, 3.5);
      if (t > bg_ && side < 0.5) { impactLines(ctx, 540, 1060, 300, t, bg_, 12, C.pinkD); }
      if (side > 0) {
        const p = pop(t, bb - 0.05, 1.2);
        if (p.s > 0) { ctx.save(); ctx.translate(800, 1120); ctx.scale(p.sx, p.sy); baby(ctx, 0, 0, 1.0, t); ctx.restore(); }
        numPop(ctx, '=', 560, 1160, 150, t, lk, { line: C.pinkD });
        stampTag(ctx, 'BABY FACE', 800, 1360, 52, t, bb + 0.1, C.pink, 0.03);
        heart(ctx, 560, 900 + Math.sin(t * 4) * 8, 40);
      }
      headline(ctx, t, [['TINY LIFT...', ti - 0.05, 140], ['BIG EYES', bg_, 150], ['SAD EYES', sd, 150], ['= BABY FACE', bb, 140]], 320, 140, C.pinkD);
    } },

    // 7: shelter: adopted faster
    { s: sceneT[7], draw(ctx, t) {
      skyG(ctx, { top: '#ffc6d9', mid: '#ffe0ea', hor: '#fff3f7' }, 1250, t, 41, false);
      cel(ctx, rrP(-60, 1440, W + 120, 700, 0), '#c9efd9', '#93d4b0', 0, -14, 5);
      const sh = w(14, 'shelter') - 0.15, di = w(15, 'did') - 0.15, mo = w(15, 'more') - 0.15, ad = w(15, 'adopted') - 0.15, fa = w(15, 'faster') - 0.15;
      house(ctx, 540, 1250, 1.05, t);
      const lift = seg(t, di - 0.1, di + 0.2);
      const leave = seg(t, fa, fa + 0.6);
      canine(ctx, H.lerp(400, 560, leave), 1560, 0.82, { t, k: 1, brow: lift, wag: 0.3 + 0.3 * (t > ad ? 1 : 0), wagSp: 14, tear: t > di && t < ad, mouth: t > ad ? 'smile' : 'w', L: t > ad ? 'happy' : 'normal', R: t > ad ? 'happy' : 'normal', look: [0.6, -0.4] });
      const hin = seg(t, mo - 0.6, mo);
      human(ctx, H.lerp(1250, 800, hin), 1500, 0.9, { t, flip: true, coat: '#8fc7ff', coatS: '#6fa6e0', hair: '#2b1b14', legs: '#6c6fa8', arm: t > ad ? 0.6 : 0, look: [-0.6, 0.3], L: t > mo ? 'star' : 'normal', R: t > mo ? 'star' : 'normal', mouth: t > mo ? 'smile' : 'w' });
      if (t > mo) { heart(ctx, 640, 1170 + Math.sin(t * 4) * 8, 44); heart(ctx, 720, 1100 + Math.sin(t * 5) * 8, 28, C.pink); }
      if (t > ad) { ctx.save(); ctx.translate(540, 780); const p = pop(t, ad, 1.4); ctx.rotate(-0.08); ctx.scale(p.sx, p.sy); kText(ctx, 'ADOPTED!', 0, 0, 150, { fill: C.white, line: C.mintD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore(); confetti(ctx, t, ad, 540, 900, 30, 44); }
      stampTag(ctx, 'FASTER', 860, 940, 62, t, fa, C.butter, 0.06);
      headline(ctx, t, [['SHELTER STUDY', P_[14].s - 0.05, 130], ['MORE BROWS...', di, 130]], 320, 140, C.pinkD);
    } },

    // 8: loop back: who tamed who?
    { s: sceneT[8], draw(ctx, t) {
      const z = 1 + (t - sceneT[8]) * 0.02;
      ctx.save(); ctx.translate(540, 1300); ctx.scale(z, z); ctx.translate(-540, -1300);
      skyG(ctx, SKY.porch, 1250, t, 51, false); hills(ctx, { hill1: '#e7c58f', hill2: '#cfa86f' }, 1420, 9);
      cel(ctx, rrP(-60, 1500, W + 120, 600, 0), '#d9a879', '#b98a5e', 0, -14, 5);
      for (let i = 0; i < 12; i++) { ctx.strokeStyle = 'rgba(74,51,40,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(i * 100, 1520); ctx.lineTo(i * 100 - 40, 1920); ctx.stroke(); }
      const tm = w(16, 'tame') - 0.15, us = w(17, 'us') - 0.15, dg2 = w(17, 'dogs') - 0.15;
      human(ctx, 330, 1420, 1.05, { t, coat: '#ffb3c7', coatS: '#f08fa8', look: [0.7, 0.3], L: t > dg2 ? 'happy' : 'normal', R: t > dg2 ? 'happy' : 'normal', mouth: 'smile' });
      canine(ctx, 760, 1480, 1.0, { t, k: 1, brow: 1, wag: 0.5, wagSp: 13, look: [-0.7, -0.4], mouth: 'w', flip: false });
      ctx.restore();
      if (t > tm) { heart(ctx, 540, 1060 + Math.sin(t * 4) * 10, 40); }
      if (t > dg2) { qmark(ctx, 200, 1000, 120, t, dg2, 0); qmark(ctx, 900, 1000, 130, t, dg2 + 0.1, 1.4); }
      headline(ctx, t, [['WHO TAMED', P_[16].s - 0.05, 150]], 300, 150, C.pinkD);
      ctx.save(); ctx.translate(540, 480); ctx.rotate(-0.03); big(ctx, 'WHO?', 0, 0, 170, t, P_[16].s + 0.2, { line: C.skyD, fill: C.butter }); ctx.restore();
      stampTag(ctx, 'COMMENT!', 540, 1640, 62, t, us, C.mint, 0);
      if (t > us) confetti(ctx, t, us, 540, 900, 30, 91);
    } },
  ];

  const CUTS = scenes.slice(1).map((sc, i) => ({ t: sc.s, shape: ['star', 'heart', 'star', 'heart', 'star', 'heart', 'star', 'heart'][i] }));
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
  function thumbnail(ctx) { scenes[0].draw(ctx, 3.6); }

  function scoreSound(k) {
    const pop_ = (at, f = 700, g = 0.6, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const big_ = (at, f = 'E6') => { k.play('ding', at, { f, gain: 0.35 }); pop_(at, 900, 0.8, 0, false); };
    const boing = (at, g = 0.14) => k.tone(at, { f: [[0, 300], [0.25, 900]], type: 'triangle', dur: 0.26, gain: g, a: 0.005, minor: true });
    CUTS.forEach((c) => { k.noise(c.t - 0.2, { dur: 0.38, color: 'pink', filter: 'bandpass', f: [[0, 500], [0.38, 2400]], q: 0.9, gain: 0.24, a: 0.07 }); k.play('sparkle', c.t, { n: 4, gain: 0.32 }); });
    // hook
    k.play('whoosh', 0.02, { dur: 0.9, gain: 0.22 }); pop_(0.06, 650, 0.6, 0, false); k.play('sparkle', 0.1, { n: 5, gain: 0.35 });
    k.play('error', w(0, 'cant') - 0.15, { f: 'C4', gain: 0.22 });
    pop_(w(0, 'eyes') - 0.15, 500, 0.5, -0.3, false);
    boing(w(1, 'can') - 0.15, 0.16); k.play('success', w(1, 'can') - 0.05, { f: 'E6', gain: 0.4 });
    pop_(w(1, 'why') - 0.15, 900, 0.6, 0.3, false);
    // camp
    big_(w(2, 'fifteen') - 0.15, 'G5'); pop_(w(2, 'years') - 0.15, 700, 0.5, 0, true);
    k.noise(P_[2].s, { dur: 3.0, color: 'brown', filter: 'lowpass', f: 900, gain: 0.05, a: 0.4, minor: true });
    pop_(w(3, 'wolves') - 0.15, 600, 0.6, -0.4, false); pop_(w(3, 'wolves') - 0.05, 650, 0.6, 0.4, false);
    pop_(w(3, 'camps') - 0.15, 800, 0.5, -0.2, true);
    // shy / bold
    k.play('swish', w(4, 'shy') - 0.15, { gain: 0.25 }); k.play('error', w(4, 'distance') - 0.15, { f: 'A3', gain: 0.12 });
    for (let i = 0; i < 4; i++) k.play('tick', w(5, 'bold') - 0.25 + i * 0.12, { gain: 0.3, minor: true });
    pop_(w(5, 'bold') - 0.15, 800, 0.6, 0, false); pop_(w(5, 'friendly') - 0.15, 900, 0.5, 0, true);
    k.play('whoosh', w(5, 'scraps') - 0.1, { dur: 0.4, gain: 0.25 }); k.play('slap', w(5, 'scraps') + 0.3, { gain: 0.3 }); k.play('success', w(5, 'scraps') + 0.35, { f: 'C6', gain: 0.3 });
    // generations
    [w(6, 'generation', 1), w(6, 'generation', 2), w(7, 'friendly'), w(7, 'pups')].forEach((a, i) => { pop_(a - 0.15, 600 + i * 120, 0.6, (i % 2 ? 0.3 : -0.3), false); });
    big_(w(8, 'dogs') - 0.15, 'E6'); k.play('sparkle', w(8, 'dogs'), { n: 7, gain: 0.5 });
    // lab
    big_(w(9, '2019') - 0.15, 'G5');
    for (let i = 0; i < 6; i++) pop_(w(9, 'six') - 0.15 + i * 0.08, 900 + i * 40, 0.4, 0, true);
    for (let i = 0; i < 4; i++) pop_(w(9, 'four') - 0.15 + i * 0.08, 600 + i * 40, 0.4, 0, true);
    // muscle
    k.play('blip', w(10, 'muscle') - 0.15, { f: 'C6', gain: 0.4 }); k.play('swish', w(10, 'lifts') - 0.15, { gain: 0.3 }); boing(w(10, 'lifts') - 0.1, 0.12);
    pop_(w(10, 'inner') - 0.15, 800, 0.5, 0, true);
    k.play('whoosh', w(11, 'wolves') - 0.35, { dur: 0.5, gain: 0.25 }); k.play('error', w(11, 'barely') - 0.15, { f: 'C4', gain: 0.18 });
    // eyes
    boing(w(12, 'lift') - 0.15, 0.14); big_(w(12, 'big') - 0.15, 'C6');
    k.tone(w(12, 'sad') - 0.15, { f: [[0, 800], [0.5, 500]], type: 'sine', dur: 0.5, gain: 0.08, minor: true });
    pop_(w(13, 'babys') - 0.15, 900, 0.6, 0.3, false); k.play('sparkle', w(13, 'babys'), { n: 5, gain: 0.35 });
    // shelter
    pop_(w(14, 'shelter') - 0.15, 700, 0.5, 0, false);
    boing(w(15, 'did') - 0.15, 0.12); pop_(w(15, 'more') - 0.15, 1000, 0.5, 0.2, true);
    k.play('success', w(15, 'adopted') - 0.15, { f: 'E6', gain: 0.5 }); k.play('sparkle', w(15, 'adopted'), { n: 8, gain: 0.5 });
    pop_(w(15, 'faster') - 0.15, 900, 0.6, 0.3, false);
    // end
    pop_(w(16, 'tame') - 0.15, 650, 0.5, 0, false);
    pop_(w(17, 'dogs') - 0.15, 800, 0.5, -0.2, true);
    k.play('success', w(17, 'us') - 0.1, { f: 'C6', gain: 0.5 }); k.play('sparkle', w(17, 'us'), { n: 8, gain: 0.6 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
