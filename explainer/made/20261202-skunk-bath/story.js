(function () {
  // ---------- Kawaii anime skunk night: clean plum outlines, one cel-shadow tone, glossy anime eyes; chibi striped + spotted skunks, bath-time puppy; moonlit garden / mint lab / golden meadow / coral rocks / blue fence yard / lilac lab / night tank / bubble bathroom palettes ----------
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

  const P_ = [{"s":0.25,"e":3.02,"text":"Why does your skunked dog stink again after a bath?","words":[["why",0.25],["does",0.45],["your",0.72],["skunked",0.99],["dog",1.46],["stink",1.67],["again",2.0],["after",2.34],["a",2.68],["bath",2.75]]},{"s":3.53,"e":5.51,"text":"The spray is loaded with thiols,","words":[["the",3.53],["spray",3.75],["is",4.14],["loaded",4.29],["with",4.74],["thiols",5.05]]},{"s":5.93,"e":8.94,"text":"sulfur molecules you can smell half a mile away.","words":[["sulfur",5.93],["molecules",6.39],["you",7.09],["can",7.32],["smell",7.55],["half",7.94],["a",8.25],["mile",8.32],["away",8.63]]},{"s":9.31,"e":10.76,"text":"But skunks hate wasting it.","words":[["but",9.31],["skunks",9.51],["hate",9.9],["wasting",10.17],["it",10.62]]},{"s":11.2,"e":12.59,"text":"First they stamp and hiss,","words":[["first",11.2],["they",11.53],["stamp",11.8],["and",12.13],["hiss",12.33]]},{"s":12.9,"e":14.02,"text":"then lift the tail.","words":[["then",12.9],["lift",13.2],["the",13.5],["tail",13.72]]},{"s":14.46,"e":16.66,"text":"Spotted skunks even do a handstand.","words":[["spotted",14.46],["skunks",14.99],["even",15.45],["do",15.75],["a",15.9],["handstand",15.98]]},{"s":17.14,"e":20.91,"text":"Ignore that, and two tiny nozzles fire about ten feet.","words":[["ignore",17.14],["that",17.66],["and",18.01],["two",18.28],["tiny",18.54],["nozzles",18.89],["fire",19.51],["about",19.86],["ten",20.3],["feet",20.56]]},{"s":21.39,"e":23.36,"text":"Some of the spray is thioacetates,","words":[["some",21.39],["of",21.67],["the",21.82],["spray",22.03],["is",22.38],["thioacetates",22.52]]},{"s":23.7,"e":25.17,"text":"which barely smell at all.","words":[["which",23.7],["barely",24.05],["smell",24.47],["at",24.82],["all",24.96]]},{"s":25.6,"e":28.25,"text":"Add water, and they turn into fresh thiols.","words":[["add",25.6],["water",25.83],["and",26.22],["they",26.46],["turn",26.77],["into",27.08],["fresh",27.39],["thiols",27.78]]},{"s":28.71,"e":30.58,"text":"So the bath wakes the stink back up.","words":[["so",28.71],["the",28.84],["bath",29.04],["wakes",29.31],["the",29.64],["stink",29.84],["back",30.18],["up",30.44]]},{"s":30.94,"e":33.24,"text":"One big blast nearly empties the tank,","words":[["one",30.94],["big",31.16],["blast",31.38],["nearly",31.75],["empties",32.2],["the",32.72],["tank",32.94]]},{"s":33.74,"e":35.73,"text":"and refilling takes up to ten days.","words":[["and",33.74],["refilling",33.95],["takes",34.59],["up",34.95],["to",35.09],["ten",35.23],["days",35.45]]},{"s":36.12,"e":37.93,"text":"So, would you still grab the hose?","words":[["so",36.12],["would",36.26],["you",36.61],["still",36.82],["grab",37.16],["the",37.44],["hose",37.65]]}];
  const BEATS = [
    { id: 'hook', s: 0, e: P_[0].e, on: 'FULL FRAME at 0 s: moonlit lilac bathroom window, big finished clawfoot tub centered with a soaked chibi puppy in suds, green stink waves curling up, skunk peeking in the window; "JUST ADD / WATER?!" at full size; puppy squeezes eyes on "stink", tub bubbles pop on "bath"' },
    { id: 'thiols', s: P_[1].s, e: P_[2].e, on: 'mint lab: skunk tail sprays a cloud that zooms into a smiling thiol molecule (S + H + carbon chain); THIOLS on "thiols", SULFUR tag on "sulfur"; ruler slides out with a tiny skunk and a big nose; "1/2 MILE" number on "half"' },
    { id: 'warn', s: P_[3].s, e: P_[5].e, on: 'golden meadow: big skunk centred; HATES WASTING IT headline; stomp impact + STOMP! on "stamp", HISS! bubble on "hiss", tail swings up + TAIL UP tag on "tail"' },
    { id: 'hand', s: P_[6].s, e: P_[6].e, on: 'coral rock sunset: spotted skunk pops into a handstand with tail arched overhead on "handstand", sparkles, SPOTTED SKUNK tag' },
    { id: 'fire', s: P_[7].s, e: P_[7].e, on: 'blue fence yard, side view: skunk tail up, two nozzle rings + x2 tag on "nozzles", green spray arc shoots on "fire", ruler + 10 FT on "ten"' },
    { id: 'water', s: P_[8].s, e: P_[11].e, on: 'lilac lab: sleepy thioacetate molecule (zzz) on "thioacetates"; nose sniffs ODOR ~0 on "barely"; water drop splashes on "water", molecule wakes into angry thiol with stink aura on "fresh"; camera drops to a bathtub with stink rising on "bath"/"stink"' },
    { id: 'tank', s: P_[12].s, e: P_[13].e, on: 'pastel night: skunk with a STINK TANK gauge, needle FULL -> EMPTY on "empties", skunk sweats; calendar flips 1 -> 10 and 10 DAYS on "ten days"' },
    { id: 'end', s: P_[14].s, e: P_[14].e, on: 'bubble bathroom: puppy in tub, hose pops up on "grab", GRAB THE HOSE? headline, COMMENT! + confetti on "hose" (loops to the hook)' },
  ];
  const DURATION = P_[P_.length - 1].e + 1.0;

  // ---------- palette ----------
  const SK = { fur: '#4a4466', furS: '#332e4a', wh: '#fffaf2', whS: '#e4d9cc', nose: '#ff9db4', iris: '#3fb59a', ear: '#ffc2cf' };
  const PUP = { fur: '#f7e6c8', furS: '#e2c59b', ear: '#c98a5c', earS: '#a46a43', iris: '#6a4cc9' };
  const STK = '#b6e36b', STKD = '#7cc23e';
  const SKY = {
    moon: { top: '#5b5aa6', mid: '#9a8fd0', hor: '#e8c4dc' },
    gold: { top: '#9fd0ee', mid: '#ffe1a8', hor: '#ffd08a', hill1: '#b8dc8a', hill2: '#93c36b' },
    coral: { top: '#f59a9a', mid: '#ffc0a0', hor: '#ffe6bd', hill1: '#e7a98f', hill2: '#c98877' },
    yard: { top: '#9ed2f5', mid: '#cbe9fb', hor: '#f3f8ff', hill1: '#a9d8a0', hill2: '#86bf82' },
    night: { top: '#3e4a8f', mid: '#6f78bf', hor: '#c8b9e8' },
  };
  function skyG(ctx, pal, hor, t, seed, stars) {
    const g = ctx.createLinearGradient(0, 0, 0, hor); g.addColorStop(0, pal.top); g.addColorStop(0.6, pal.mid); g.addColorStop(1, pal.hor);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    const r = H.rng(seed);
    if (stars) for (let i = 0; i < 24; i++) { const x = r.range(30, W - 30), y = r.range(160, hor - 80), R = r.range(5, 11), k = 0.55 + 0.45 * Math.sin(t * r.range(2, 4) + i); sparkle(ctx, x, y, R * k, i % 4 ? '#fff6dc' : C.butter, 0, 0); }
    ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = C.white;
    for (let i = 0; i < 3; i++) { const x = ((r.range(0, W + 300) + t * 14) % (W + 300)) - 150; ctx.fill(cloudP(x, r.range(520, hor - 200), r.range(0.9, 1.5))); }
    ctx.restore();
  }
  function hills(ctx, pal, y0, seed) {
    const r = H.rng(seed);
    [[pal.hill1, y0 - 80, 0.8], [pal.hill2, y0, 1]].forEach(([col, yy, k]) => {
      const p = new Path2D(); p.moveTo(-50, HH + 50); p.lineTo(-50, yy);
      for (let x = -50; x <= W + 150; x += 220) { const h = r.range(40, 130) * k; p.quadraticCurveTo(x + 110, yy - h, x + 220, yy); }
      p.lineTo(W + 150, HH + 50); p.closePath(); cel(ctx, p, col, H.rgba(H.mix(col, C.plum, 0.18)), -10, -10, 5);
    });
  }
  function tiles(ctx, base, line, t, y0 = 0, y1 = HH) {
    ctx.fillStyle = base; ctx.fillRect(0, y0, W, y1 - y0);
    ctx.save(); ctx.strokeStyle = line; ctx.lineWidth = 6;
    for (let y = y0; y < y1; y += 120) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    for (let x = 0; x < W + 120; x += 120) { ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke(); }
    ctx.restore();
  }
  // floating bubbles (decor)
  function bubbles(ctx, t, seed, n, x0, x1, y0, y1) {
    const r = H.rng(seed);
    for (let i = 0; i < n; i++) {
      const x = r.range(x0, x1), sp = r.range(40, 90), R = r.range(12, 34), ph = r() * 10;
      const y = y1 - ((t * sp + ph * 80) % (y1 - y0));
      const p = ellP(x + Math.sin(t * 2 + i) * 14, y, R, R);
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fill(p); ol(ctx, p, 3, '#7f8fd0'); shine(ctx, x - R * 0.35 + Math.sin(t * 2 + i) * 14, y - R * 0.35, R * 0.28, R * 0.18, -0.6, 0.9); ctx.restore();
    }
  }
  // stink waves: wobbly green ribbons rising
  function stink(ctx, x, y, t, n = 3, spread = 140, hgt = 380, k = 1, seed = 1) {
    if (k <= 0) return;
    const r = H.rng(seed);
    for (let i = 0; i < n; i++) {
      const bx = x + (n === 1 ? 0 : (i / (n - 1) - 0.5) * spread), ph = r() * TAU, hh = hgt * (0.8 + r() * 0.4) * k;
      const path = () => { ctx.beginPath(); for (let j = 0; j <= 30; j++) { const u = j / 30, yy = y - u * hh, xx = bx + Math.sin(u * 7 + t * 5 + ph) * 26 * (0.4 + u); j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } };
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      path(); ctx.strokeStyle = C.plum; ctx.lineWidth = 24; ctx.stroke();
      path(); ctx.strokeStyle = i % 2 ? STK : '#cdef8c'; ctx.lineWidth = 14; ctx.stroke();
      ctx.restore();
    }
  }
  function stinkPuff(ctx, x, y, s, t, ph = 0) {
    ctx.save(); ctx.translate(x, y + Math.sin(t * 3 + ph) * 8); ctx.scale(s, s);
    const p = cloudP(0, 0, 0.8); cel(ctx, p, '#d4f29a', STK, -6, -6, 4);
    ctx.restore();
  }

  // ---------- chibi skunk (front 3/4) ----------
  function tailP() {
    const p = new Path2D(); p.moveTo(-34, 0); p.bezierCurveTo(-140, -110, -130, -300, -10, -370); p.bezierCurveTo(110, -420, 190, -300, 130, -210); p.bezierCurveTo(90, -150, 70, -70, 40, 0); p.closePath(); return p;
  }
  function tailStripeP() {
    const p = new Path2D(); p.moveTo(-6, -10); p.bezierCurveTo(-70, -120, -60, -280, 10, -330); p.bezierCurveTo(70, -360, 110, -300, 80, -250); p.bezierCurveTo(40, -200, 30, -100, 14, -10); p.closePath(); return p;
  }
  const TAILP = tailP(), TSTRP = tailStripeP();
  function skunk(ctx, x, y, s, o = {}) {
    const t = o.t || 0, ph = o.ph || 0, spotted = !!o.spotted;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.sx || 1), s * (o.sy || 1)); if (o.flip) ctx.scale(-1, 1); ctx.rotate(o.rot || 0);
    const hand = H.clamp(o.hand || 0);
    // tail: raise 0 = lying out to the side, 1 = straight up behind
    const raise = o.tail != null ? o.tail : 0.8;
    const tAng = H.lerp(1.25, 0.12, raise) + Math.sin(t * 2.4 + ph) * 0.05;
    const bodyY = H.lerp(70, -230, hand);
    ctx.save(); ctx.translate(70, bodyY + 30); ctx.rotate(tAng + hand * -0.5); ctx.scale(1.0 + hand * 0.05, 1);
    cel(ctx, TAILP, SK.fur, SK.furS, -12, -12, 5.5);
    ctx.save(); ctx.clip(TAILP); if (!spotted) { cel(ctx, TSTRP, SK.wh, SK.whS, -6, -6, 0); } else { [[-40, -120], [10, -230], [70, -300], [-30, -280], [60, -170]].forEach(([a, b]) => cel(ctx, ellP(a, b, 22, 16), SK.wh, SK.whS, -3, -3, 0)); }
    ctx.restore(); ol(ctx, TAILP, 5.5);
    // fluffy tufts
    ctx.strokeStyle = C.plum; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-20, -372); ctx.quadraticCurveTo(10, -400, 30, -384); ctx.moveTo(150, -250); ctx.quadraticCurveTo(176, -236, 168, -212); ctx.stroke();
    ctx.restore();
    // hind feet (on ground, or up in the air when doing a handstand)
    const st = o.stamp || 0;
    if (hand > 0.5) { [-1, 1].forEach((sd) => cel(ctx, ellP(sd * 52, bodyY - 92, 20, 28, sd * 0.3), SK.fur, SK.furS, -2, -2, 4.5)); }
    else [-1, 1].forEach((sd, i) => cel(ctx, ellP(sd * 58, 158 - (i === 0 ? st : 0), 30, 18), SK.fur, SK.furS, -3, -3, 4.5));
    // body
    const body = ellP(0, bodyY, 108, 100);
    cel(ctx, body, SK.fur, SK.furS, -12, -12, 0);
    ctx.save(); ctx.clip(body);
    if (!spotted) { ctx.fillStyle = SK.wh; [-1, 1].forEach((sd) => ctx.fill(ellP(sd * 70, bodyY - 40, 18, 90, sd * 0.35))); }
    else { [[-60, -40], [56, -20], [-30, 30], [40, 50]].forEach(([a, b]) => { ctx.fillStyle = SK.wh; ctx.fill(ellP(a, bodyY + b, 15, 26, a > 0 ? 0.4 : -0.4)); }); }
    ctx.restore(); ol(ctx, body, 5);
    if (o.nozzles) { const k = H.clamp(o.nozzles); [[92, 128], [112, 160]].forEach(([nx, ny]) => { ctx.save(); ctx.globalAlpha = k; ctx.setLineDash([10, 8]); ctx.lineWidth = 7; ctx.strokeStyle = C.butterD; ctx.stroke(ellP(nx, ny, 26 * k, 26 * k)); ctx.restore(); cel(ctx, ellP(nx, ny, 11, 9), SK.nose, '#e8708e', -2, -2, 3.5); }); }
    // front paws
    const fy = hand > 0.5 ? 44 : 140;
    [-1, 1].forEach((sd) => cel(ctx, ellP(sd * 34, fy, 24, 18), SK.fur, SK.furS, -2, -2, 4.5));
    // ears
    [-1, 1].forEach((sd) => { const e = roundPoly([[sd * 46, -150], [sd * 104, -238], [sd * 122, -122]], 18); cel(ctx, e, SK.fur, SK.furS, -5 * sd, -5, 5); cel(ctx, roundPoly([[sd * 66, -146], [sd * 102, -212], [sd * 110, -138]], 10), SK.ear, '#f39bb0', -2 * sd, -2, 0); });
    // head
    const head = ellP(0, -70, 132, 110);
    cel(ctx, head, SK.fur, SK.furS, -14, -14, 0);
    ctx.save(); ctx.clip(head);
    ctx.fillStyle = SK.wh; const blaze = new Path2D(); blaze.moveTo(-14, -190); blaze.quadraticCurveTo(0, -205, 14, -190); blaze.lineTo(9, -96); blaze.quadraticCurveTo(0, -84, -9, -96); blaze.closePath(); ctx.fill(blaze);
    if (spotted) { ctx.fill(ellP(-70, -150, 16, 10, -0.4)); ctx.fill(ellP(70, -150, 16, 10, 0.4)); }
    ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fill(ellP(-60, -140, 50, 16, -0.4));
    ctx.fillStyle = '#5f597d'; ctx.fill(ellP(0, -22, 58, 40)); // muzzle
    ctx.restore(); ol(ctx, head, 5);
    // face
    const look = o.look || [0, 0];
    eye(ctx, -54, -76, 33, 39, SK.iris, o.L || 'normal', -1, look); eye(ctx, 54, -76, 33, 39, SK.iris, o.R || 'normal', 1, look);
    if (o.brows) { ctx.save(); ctx.strokeStyle = C.white; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-86, -132); ctx.lineTo(-28, -116); ctx.moveTo(86, -132); ctx.lineTo(28, -116); ctx.stroke(); ctx.restore(); }
    blush(ctx, -94, -26, 18, 9); blush(ctx, 94, -26, 18, 9);
    cel(ctx, ellP(0, -38, 18, 12), SK.nose, '#e8708e', -2, -2, 4);
    mouth(ctx, 0, -12, 16, o.mouth || 'w');
    if (o.mouth === 'O' && o.fang) { ctx.save(); ctx.fillStyle = C.white; ctx.strokeStyle = C.dark; ctx.lineWidth = 3; [-8, 8].forEach((fx) => { const f = new Path2D(); f.moveTo(fx - 5, -14); f.lineTo(fx, -2); f.lineTo(fx + 5, -14); f.closePath(); ctx.fill(f); ctx.stroke(f); }); ctx.restore(); }
    if (o.sweat) sweat(ctx, 150, -170, 0.9);
    if (o.vein) vein(ctx, 120, -150, 1.1);
    ctx.restore();
  }

  // ---------- chibi puppy in a tub ----------
  function puppy(ctx, x, y, s, o = {}) {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.sx || 1), s * (o.sy || 1)); ctx.rotate(o.rot || 0);
    // body (only shoulders show above the water)
    cel(ctx, ellP(0, 150, 130, 110), PUP.fur, PUP.furS, -12, -12, 5);
    // floppy ears
    const flop = Math.sin(t * 3) * 0.06;
    [-1, 1].forEach((sd) => { ctx.save(); ctx.translate(sd * 104, -96); ctx.rotate(sd * (0.25 + flop));
      const e = new Path2D(); e.moveTo(-36 * sd, -20); e.bezierCurveTo(-10 * sd, -60, 50 * sd, -40, 52 * sd, 40); e.bezierCurveTo(54 * sd, 110, 10 * sd, 130, -6 * sd, 90); e.bezierCurveTo(-24 * sd, 50, -40 * sd, 10, -36 * sd, -20); e.closePath();
      cel(ctx, e, PUP.ear, PUP.earS, -6 * sd, -6, 5); ctx.restore(); });
    const head = ellP(0, -40, 132, 116);
    cel(ctx, head, PUP.fur, PUP.furS, -14, -14, 0);
    ctx.save(); ctx.clip(head); ctx.fillStyle = '#fff4e0'; ctx.fill(ellP(0, 20, 70, 50)); ctx.fillStyle = PUP.ear; ctx.fill(ellP(60, -90, 44, 34, 0.4)); ctx.restore(); ol(ctx, head, 5);
    const look = o.look || [0, 0];
    eye(ctx, -50, -50, 31, 37, PUP.iris, o.L || 'normal', -1, look); eye(ctx, 50, -50, 31, 37, PUP.iris, o.R || 'normal', 1, look);
    blush(ctx, -90, 0, 18, 9); blush(ctx, 90, 0, 18, 9);
    cel(ctx, ellP(0, -2, 22, 15), '#5a3d36', '#3e2924', -2, -2, 4); shine(ctx, -6, -6, 6, 4, -0.5);
    mouth(ctx, 0, 26, 16, o.mouth || 'wobble');
    // suds on head
    if (o.suds !== false) { [[-50, -150, 34], [-10, -166, 40], [36, -152, 32], [70, -136, 22], [-84, -130, 22]].forEach(([a, b, r], i) => { const p = ellP(a, b + Math.sin(t * 2 + i) * 3, r, r * 0.9); ctx.fillStyle = C.white; ctx.fill(p); ol(ctx, p, 3.5, '#8f9ad8'); }); }
    if (o.tear) { const tr = ((t * 1.2) % 1); ctx.save(); ctx.fillStyle = '#8fd0ff'; ctx.fill(ellP(-78, -20 + tr * 60, 9, 13)); ctx.fill(ellP(78, -20 + ((tr + 0.5) % 1) * 60, 9, 13)); ctx.restore(); }
    if (o.sweat) sweat(ctx, 150, -150, 0.9);
    ctx.restore();
  }
  function tub(ctx, x, y, s, t, front) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (!front) {
      // back rim + inside
      cel(ctx, ellP(0, -20, 420, 70), '#e9eefc', '#c9d2ee', -6, -6, 5);
      cel(ctx, ellP(0, -14, 380, 52), '#9fd2f2', '#7bb8e2', -4, -4, 0);
    } else {
      // tub body
      const b = new Path2D(); b.moveTo(-430, -20); b.quadraticCurveTo(-420, 240, -260, 270); b.lineTo(260, 270); b.quadraticCurveTo(420, 240, 430, -20); b.closePath();
      // feet
      [-1, 1].forEach((sd) => cel(ctx, rrP(sd * 290 - 30, 240, 60, 90, 24), C.butterD, '#e0a91f', -3, -3, 4.5));
      cel(ctx, b, '#ffffff', '#d6ddf3', -12, -12, 5.5);
      cel(ctx, rrP(-440, -42, 880, 44, 22), '#f3f6ff', '#d6ddf3', -4, -4, 5);
      // foam along the rim
      const r = H.rng(5);
      for (let i = 0; i < 16; i++) { const bx = -400 + i * 53 + r.range(-10, 10), R = r.range(26, 44); const p = ellP(bx, -48 + Math.sin(t * 2.5 + i) * 4, R, R * 0.85); ctx.fillStyle = C.white; ctx.fill(p); ol(ctx, p, 3.5, '#8f9ad8'); }
      ctx.fillStyle = C.pink; ctx.fill(heartP(0, 140, 34)); ol(ctx, heartP(0, 140, 34), 4);
    }
    ctx.restore();
  }
  // ---------- molecules ----------
  function atom(ctx, x, y, r, fill, shade, lbl, face, t = 0, ph = 0) {
    const p = ellP(x, y, r, r); cel(ctx, p, fill, shade, -r * 0.14, -r * 0.14, 5); shine(ctx, x - r * 0.4, y - r * 0.42, r * 0.2, r * 0.13, -0.6);
    if (face) {
      const ex = r * 0.34, ey = y - r * 0.08;
      if (face === 'sleep') { eye(ctx, x - ex, ey, r * 0.16, r * 0.18, '#555', 'blink'); eye(ctx, x + ex, ey, r * 0.16, r * 0.18, '#555', 'blink'); mouth(ctx, x, y + r * 0.34, r * 0.1, 'o'); }
      else if (face === 'angry') { eye(ctx, x - ex, ey, r * 0.17, r * 0.2, '#3a8f3a', 'normal', -1); eye(ctx, x + ex, ey, r * 0.17, r * 0.2, '#3a8f3a', 'normal', 1);
        ctx.save(); ctx.strokeStyle = C.dark; ctx.lineWidth = r * 0.07; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - ex - r * 0.2, ey - r * 0.34); ctx.lineTo(x - ex + r * 0.14, ey - r * 0.22); ctx.moveTo(x + ex + r * 0.2, ey - r * 0.34); ctx.lineTo(x + ex - r * 0.14, ey - r * 0.22); ctx.stroke(); ctx.restore();
        mouth(ctx, x, y + r * 0.36, r * 0.14, 'wobble'); }
      else { eye(ctx, x - ex, ey, r * 0.16, r * 0.19, '#8a6a1a', 'normal'); eye(ctx, x + ex, ey, r * 0.16, r * 0.19, '#8a6a1a', 'normal'); mouth(ctx, x, y + r * 0.34, r * 0.12, 'smile'); }
      if (lbl) kText(ctx, lbl, x + r * 0.62, y + r * 0.86, r * 0.42, { fill: C.white, line: C.plum, lw: 0.22, shadow: false });
    } else if (lbl) {
      kText(ctx, lbl, x, y + r * 0.34, r * 0.95, { fill: C.white, line: C.plum, lw: 0.2, shadow: false });
    }
  }
  function bond(ctx, a, b, dbl) {
    ctx.save(); ctx.lineCap = 'round';
    const dx = b[1] - a[1], dy = a[0] - b[0], L = Math.hypot(dx, dy) || 1, nx = dx / L * 12, ny = dy / L * 12;
    const one = (ox, oy) => { ctx.beginPath(); ctx.moveTo(a[0] + ox, a[1] + oy); ctx.lineTo(b[0] + ox, b[1] + oy); ctx.strokeStyle = C.plum; ctx.lineWidth = 22; ctx.stroke(); ctx.strokeStyle = '#efe6ff'; ctx.lineWidth = 12; ctx.stroke(); };
    if (dbl) { one(nx, ny); one(-nx, -ny); } else one(0, 0);
    ctx.restore();
  }
  const GREY = ['#c9c6d8', '#a4a0ba'], SUL = [C.butterD, '#e0a91f'], HYD = ['#ffffff', '#dfe3f3'], OXY = ['#ff8a8a', '#e86060'];
  // thiol: C-C-S-H chain, sulfur has the face
  function thiol(ctx, x, y, s, t, face = 'happy') {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const c1 = [-300, 60], c2 = [-140, -10], S = [40, 40], Hh = [190, -40];
    bond(ctx, c1, c2); bond(ctx, c2, S); bond(ctx, S, Hh);
    atom(ctx, c1[0], c1[1], 62, GREY[0], GREY[1], 'C'); atom(ctx, c2[0], c2[1], 62, GREY[0], GREY[1], 'C');
    atom(ctx, Hh[0], Hh[1], 46, HYD[0], HYD[1], 'H');
    atom(ctx, S[0], S[1], 108, face === 'angry' ? '#c9ef7c' : SUL[0], face === 'angry' ? STKD : SUL[1], 'S', face, t);
    ctx.restore();
  }
  // thioacetate: C-C-S-C(=O)-C, sulfur sleeps
  function thioacetate(ctx, x, y, s, t, face = 'sleep') {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const c1 = [-330, 70], c2 = [-180, 0], S = [0, 40], Ca = [170, -20], O = [190, -190], Cm = [320, 50];
    bond(ctx, c1, c2); bond(ctx, c2, S); bond(ctx, S, Ca); bond(ctx, Ca, O, true); bond(ctx, Ca, Cm);
    atom(ctx, c1[0], c1[1], 58, GREY[0], GREY[1], 'C'); atom(ctx, c2[0], c2[1], 58, GREY[0], GREY[1], 'C');
    atom(ctx, Ca[0], Ca[1], 58, GREY[0], GREY[1], 'C'); atom(ctx, Cm[0], Cm[1], 58, GREY[0], GREY[1], 'C'); atom(ctx, O[0], O[1], 60, OXY[0], OXY[1], 'O');
    atom(ctx, S[0], S[1], 104, '#e9d98a', '#cdb85e', 'S', face, t);
    ctx.restore();
  }
  function zzz(ctx, x, y, t) { for (let i = 0; i < 3; i++) { const u = ((t * 0.6 + i / 3) % 1); ctx.save(); ctx.globalAlpha = u < 0.8 ? 1 : (1 - u) / 0.2; kText(ctx, 'z', x + u * 90 + i * 10, y - u * 160, 50 + i * 12, { fill: C.lav, line: C.lavD, outer: C.plum, ow: 0.08, lw: 0.18, shadow: false }); ctx.restore(); } }
  function nose(ctx, x, y, s, happy) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const p = new Path2D(); p.moveTo(-20, -120); p.quadraticCurveTo(-30, -20, -70, 30); p.quadraticCurveTo(-80, 70, -40, 70); p.quadraticCurveTo(0, 90, 40, 70); p.quadraticCurveTo(80, 70, 70, 30); p.quadraticCurveTo(30, -20, 20, -120); p.closePath();
    cel(ctx, p, '#ffd9c0', '#f2b88f', -8, -8, 5); ctx.fillStyle = '#b86a5a'; ctx.fill(ellP(-26, 58, 12, 8)); ctx.fill(ellP(26, 58, 12, 8));
    ctx.restore();
  }
  function drop(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const p = new Path2D(); p.moveTo(0, -60); p.bezierCurveTo(14, -30, 40, 0, 40, 22); p.arc(0, 22, 40, 0, Math.PI); p.bezierCurveTo(-40, 0, -14, -30, 0, -60); p.closePath();
    cel(ctx, p, '#9fdcff', '#5fb0e6', -5, -5, 5); shine(ctx, -12, 18, 8, 13, 0.3);
    eye(ctx, -14, 18, 7, 9, '#2a5fa0', 'happy'); eye(ctx, 14, 18, 7, 9, '#2a5fa0', 'happy');
    ctx.restore();
  }
  function splash(ctx, x, y, t, t0) {
    const u = (t - t0) / 0.6; if (u < 0 || u > 1) return;
    for (let i = 0; i < 9; i++) { const a = -Math.PI + i / 8 * Math.PI, d = 40 + u * 200; ctx.save(); ctx.globalAlpha = 1 - u; drop(ctx, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8 + u * u * 120, 0.35); ctx.restore(); }
  }
  function ruler(ctx, x0, x1, y, prog, label, t, t0) {
    if (prog <= 0) return;
    const xe = H.lerp(x0, x1, prog);
    cel(ctx, rrP(x0, y - 26, xe - x0, 52, 26), C.butter, C.butterS, -3, -3, 4.5);
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 4; for (let x = x0 + 40; x < xe - 10; x += 40) { ctx.beginPath(); ctx.moveTo(x, y - 26); ctx.lineTo(x, y - (x % 120 < 40 ? 0 : 10)); ctx.stroke(); } ctx.restore();
  }
  function gauge(ctx, x, y, s, v, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-210, -180, 420, 260, 60), C.white, C.creamS, -8, -8, 5.5);
    const segs = [[C.red, Math.PI, Math.PI * 1.25], [C.butterD, Math.PI * 1.25, Math.PI * 1.6], [STKD, Math.PI * 1.6, Math.PI * 2]];
    segs.forEach(([c, a0, a1]) => { ctx.beginPath(); ctx.arc(0, 30, 150, a0, a1); ctx.strokeStyle = C.plum; ctx.lineWidth = 46; ctx.stroke(); ctx.strokeStyle = c; ctx.lineWidth = 34; ctx.stroke(); });
    kText(ctx, 'E', -150, 80, 50, { fill: C.white, line: C.red, lw: 0.2, shadow: false }); kText(ctx, 'F', 150, 80, 50, { fill: C.white, line: STKD, lw: 0.2, shadow: false });
    const a = Math.PI + v * Math.PI + Math.sin(t * 20) * 0.02;
    ctx.save(); ctx.translate(0, 30); ctx.rotate(a); const n = roundPoly([[140, 0], [0, -16], [-20, 0], [0, 16]], 6); cel(ctx, n, C.pinkD, '#e05a4a', -2, -2, 4); ctx.restore();
    cel(ctx, ellP(0, 30, 24, 24), C.plum, C.dark, -2, -2, 0);
    ctx.restore();
  }
  function calendar(ctx, x, y, s, n, flipU) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-150, -160, 300, 320, 40), C.white, C.creamS, -8, -8, 5.5);
    cel(ctx, rrP(-150, -160, 300, 90, [40, 40, 0, 0]), C.pinkD, '#e05a4a', -4, -4, 5);
    [-80, 80].forEach((rx) => cel(ctx, rrP(rx - 12, -190, 24, 60, 12), C.lav, C.lavS, -2, -2, 4));
    ctx.save(); ctx.scale(1, 1 - 0.8 * Math.sin(Math.PI * H.clamp(flipU))); kText(ctx, String(n), 0, 70, 150, { fill: C.white, line: C.skyD, outer: C.plum, ow: 0.08, lw: 0.16, shadow: false }); ctx.restore();
    kText(ctx, 'DAY', 0, -98, 46, { fill: C.white, line: C.plum, lw: 0.16, shadow: false });
    ctx.restore();
  }
  function hose(ctx, x, y, s, t, spray) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-60, 300); ctx.bezierCurveTo(-140, 160, 80, 120, 0, 0); ctx.strokeStyle = C.plum; ctx.lineWidth = 46; ctx.stroke(); ctx.strokeStyle = STKD; ctx.lineWidth = 32; ctx.stroke();
    cel(ctx, rrP(-30, -70, 60, 90, 16), C.butterD, '#e0a91f', -3, -3, 4.5);
    if (spray > 0) for (let i = 0; i < 10; i++) { const u = ((t * 2 + i / 10) % 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.fillStyle = '#9fdcff'; const p = ellP(Math.sin(i * 2.3) * 40 * u, -90 - u * 260, 14, 18); ctx.fill(p); ol(ctx, p, 3, '#5fb0e6'); ctx.restore(); }
    ctx.restore();
  }
  function windowFrame(ctx, x, y, w_, h_, t, inside) {
    const fr = rrP(x - w_ / 2, y - h_ / 2, w_, h_, 40);
    cel(ctx, fr, '#f6e7ff', '#d8c4ef', -6, -6, 5.5);
    const gl = rrP(x - w_ / 2 + 26, y - h_ / 2 + 26, w_ - 52, h_ - 52, 24);
    ctx.save(); ctx.clip(gl); inside(); ctx.restore(); ol(ctx, gl, 5);
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x, y - h_ / 2 + 26); ctx.lineTo(x, y + h_ / 2 - 26); ctx.stroke(); ctx.strokeStyle = '#f6e7ff'; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
  }

  const sceneT = [0, 3.28, 9.12, 14.24, 16.9, 21.15, 30.76, 35.93];
  const scenes = [
    // 0: hook: full frame at t = 0
    { s: sceneT[0], draw(ctx, t) {
      const push = 1 + t * 0.014;
      ctx.save(); ctx.translate(540, 1150); ctx.scale(push, push); ctx.translate(-540, -1150);
      tiles(ctx, '#e5dcff', '#cfc2f5', t);
      cel(ctx, rrP(-20, 1420, W + 40, 600, 0), '#bfd8f7', '#9fbfe8', 0, -14, 5); // floor
      // window with the moonlit garden and a peeking skunk
      windowFrame(ctx, 790, 760, 420, 380, t, () => {
        skyG(ctx, SKY.moon, 1000, t, 3, true);
        cel(ctx, ellP(900, 650, 50, 50), '#fff3c4', '#ffd38a', -6, -6, 4);
        skunk(ctx, 780, 960 + Math.sin(t * 2) * 6, 0.62, { t, tail: 1, look: [-0.6, 0.2], mouth: 'w' });
      });
      tub(ctx, 520, 1330, 1.0, t, false);
      stink(ctx, 520, 1100, t, 4, 520, 470, 1, 7);
      const sk = w(0, 'stink') - 0.15, ba = w(0, 'bath') - 0.15;
      const sq = squash(t, sk, 0.12);
      puppy(ctx, 520, 1180 + Math.sin(t * 2.2) * 6, 1.25, { t, L: t > sk ? 'squeeze' : 'normal', R: t > sk ? 'squeeze' : 'normal', mouth: t > sk ? 'wobble' : 'O', look: [0.4, -0.2], tear: true, sx: sq[0], sy: sq[1] });
      tub(ctx, 520, 1330, 1.0, t, true);
      stinkPuff(ctx, 170, 960, 0.9, t, 0); stinkPuff(ctx, 300, 760, 0.6, t, 1.5);
      if (t > sk) { impactLines(ctx, 520, 1100, 280, t, sk, 12, STKD); }
      ctx.restore();
      bubbles(ctx, t, 12, 9, 120, 960, 900, 1500);
      if (t > ba) burst(ctx, 520, 1240, t, ba, 330);
      // hook words: full size and opacity at t = 0
      ctx.save(); ctx.translate(540, 300); ctx.rotate(Math.sin(t * 3) * 0.015);
      fitText(ctx, 'JUST ADD', 0, 0, 140, 960, { fill: C.white, line: C.skyD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
      ctx.save(); ctx.translate(540, 470); ctx.rotate(-0.04 + Math.sin(t * 4) * 0.02);
      fitText(ctx, 'WATER?!', 0, 0, 170, 960, { fill: '#d4f29a', line: STKD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
    } },

    // 1: thiols + half a mile
    { s: sceneT[1], draw(ctx, t) {
      bg(ctx, W, HH, t, { base: '#d7f3e6', dot: '#bfe8d4', acc: '#fff1a8', kind: 'stars' }, 5);
      const th = w(1, 'thiols') - 0.15, su = w(2, 'sulfur') - 0.15, ha = w(2, 'half') - 0.15, sm = w(2, 'smell') - 0.15;
      const k = seg(t, sm - 0.4, sm + 0.3); // molecule shrinks up, ruler arrives
      const mx = 560, my = H.lerp(1050, 820, k), ms = H.lerp(1.15, 0.8, k);
      // spray cloud bursting into the molecule
      const cp = pop(t, P_[1].s - 0.05).s;
      if (t < th + 0.3) { ctx.save(); ctx.globalAlpha = 1 - H.clamp((t - th) / 0.3); stinkPuff(ctx, 540, 1050, 2.2 * Math.min(1, cp), t); ctx.restore(); }
      const tp = pop(t, th, 1.2);
      if (tp.s > 0) { ctx.save(); ctx.translate(mx, my); ctx.scale(tp.sx * ms, tp.sy * ms); thiol(ctx, 0, 0, 1, t, 'happy'); ctx.restore(); }
      stink(ctx, mx + 40, my - 120 * ms, t, 3, 200, 220, H.clamp((t - th) / 0.4), 3);
      if (t > su) { label(ctx, 'SULFUR!', 820, my + 200 * ms, 54, t, su, C.butter); }
      // half-mile ruler: tiny skunk -> giant nose
      if (k > 0) {
        const rp = seg(t, sm - 0.2, ha + 0.3);
        skunk(ctx, 170, 1330, 0.36, { t, tail: 1, mouth: 'w' });
        ruler(ctx, 260, 820, 1380, rp, '', t, ha);
        if (rp > 0.1) stink(ctx, H.lerp(260, 820, rp) - 40, 1350, t, 1, 0, 160, rp, 9);
        const np = pop(t, sm, 1.2); if (np.s > 0) { ctx.save(); ctx.translate(920, 1350); ctx.scale(np.sx, np.sy); nose(ctx, 0, 0, 1.0, true); ctx.restore(); }
        if (t > ha) numPop(ctx, '1/2 MILE', 540, 1560, 130, t, ha, { line: STKD, rot: -0.03 });
      }
      headline(ctx, t, [['STINK MOLECULE', P_[1].s, 112], ['THIOLS', th, 160], ['SULFUR POWER', su, 120], ['SMELL IT FROM...', sm, 112]], 320, 130, C.mintD);
    } },

    // 2: warnings: stamp, hiss, tail up
    { s: sceneT[2], draw(ctx, t) {
      const z = 1 + seg(t, sceneT[2], sceneT[3]) * 0.05;
      ctx.save(); ctx.translate(540, 1200); ctx.scale(z, z); ctx.translate(-540, -1200);
      skyG(ctx, SKY.gold, 1300, t, 21, false); hills(ctx, SKY.gold, 1460, 4);
      ctx.restore();
      const wa = w(3, 'wasting') - 0.15, stp = w(4, 'stamp') - 0.15, hs = w(4, 'hiss') - 0.15, ta = w(5, 'tail') - 0.15, li = w(5, 'lift') - 0.15;
      const stamps = [stp, stp + 0.32, stp + 0.64];
      let st = 0; stamps.forEach((s0) => { const u = t - s0; if (u > 0 && u < 0.3) st = Math.sin(u / 0.3 * Math.PI) * 40; });
      const raise = H.lerp(0.15, 1, seg(t, li, ta + 0.25));
      const shake = t > stp && t < stp + 1 ? Math.sin(t * 60) * 3 : 0;
      skunk(ctx, 540 + shake, 1200, 1.3, { t, tail: raise, stamp: st, mouth: t > hs && t < hs + 0.8 ? 'O' : (t > wa ? 'flat' : 'w'), fang: true, brows: t > stp, L: t < wa ? 'happy' : 'normal', R: t < wa ? 'happy' : 'normal', vein: t > ta });
      stamps.forEach((s0, i) => { impactLines(ctx, 465, 1420, 50, t, s0 + 0.15, 8); });
      stampTag(ctx, 'STOMP!', 250, 1560, 62, t, stp, C.butter, -0.08);
      if (t > hs) { const p = pop(t, hs); ctx.save(); ctx.translate(800, 900); ctx.scale(p.sx, p.sy); bubble(ctx, 0, 0, 300, 150, [-150, 140]); kText(ctx, 'HISS!', 0, 26, 80, { fill: C.white, line: C.pinkD, outer: C.plum, ow: 0.08, lw: 0.16, shadow: false }); ctx.restore(); }
      stampTag(ctx, 'TAIL UP = LAST WARNING', 540, 1640, 46, t, ta + 0.1, C.pink, 0.02);
      headline(ctx, t, [['HATES WASTING IT', P_[3].s - 0.05, 120], ['WARNING 1, 2...', stp, 120], ['...3!', ta, 160]], 320, 130, C.pinkD);
    } },

    // 3: spotted skunk handstand
    { s: sceneT[3], draw(ctx, t) {
      skyG(ctx, SKY.coral, 1300, t, 31, false); hills(ctx, SKY.coral, 1500, 8);
      cel(ctx, roundPoly([[120, 1700], [260, 1480], [520, 1440], [820, 1470], [980, 1700]], 60), '#c79a86', '#a47766', -10, -10, 5.5);
      const sp = w(6, 'spotted') - 0.15, hd = w(6, 'handstand') - 0.15;
      const h = seg(t, hd - 0.1, hd + 0.35);
      const p = squash(t, hd + 0.35, 0.18);
      skunk(ctx, 540, 1210 + h * 150, 1.15, { t, spotted: true, hand: h, tail: 1, mouth: h > 0.5 ? 'smile' : 'w', L: h > 0.5 ? 'star' : 'normal', R: h > 0.5 ? 'star' : 'normal', sx: p[0], sy: p[1] });
      if (t > hd) { burst(ctx, 540, 900, t, hd + 0.3, 320); speedLines(ctx, 540, 1000, t, 20, 460, 'rgba(255,255,255,0.6)'); }
      stampTag(ctx, 'SPOTTED SKUNK', 540, 1600, 52, t, sp, C.butter, -0.03);
      headline(ctx, t, [['SPOTTED SKUNK', P_[6].s - 0.05, 120], ['HANDSTAND!', hd, 160]], 320, 130, C.lavD);
    } },

    // 4: two nozzles fire ~10 feet (side view)
    { s: sceneT[4], draw(ctx, t) {
      skyG(ctx, SKY.yard, 1250, t, 41, false);
      // picket fence
      for (let i = -1; i < 12; i++) { const x = i * 100 + 20; cel(ctx, roundPoly([[x, 1360], [x, 1060], [x + 35, 1020], [x + 70, 1060], [x + 70, 1360]], 12), '#fff6e8', '#efdcc2', -5, -5, 4.5); }
      cel(ctx, rrP(-20, 1120, W + 40, 40, 10), '#fff6e8', '#efdcc2', -3, -3, 4.5);
      cel(ctx, rrP(-20, 1320, W + 40, 700, 0), '#a9d8a0', '#86bf82', 0, -14, 5);
      const ig = w(7, 'ignore') - 0.15, nz = w(7, 'nozzles') - 0.15, fi = w(7, 'fire') - 0.15, te = w(7, 'ten') - 0.15;
      // skunk faces away (flipped) so the tail points at the viewer side; spray goes right
      skunk(ctx, 250, 1260, 0.92, { t, tail: 1, flip: true, nozzles: pop(t, nz).s, look: [-0.8, 0], mouth: 'flat', brows: true, rot: 0 });
      if (t > fi) {
        const u = H.clamp((t - fi) / 0.5);
        const pts = bez([150, 1390], [260, 760], [760, 820], [990, 1300]);
        dotted(ctx, pts, u, STKD, 14, 30, 0);
        const r = H.rng(4); for (let i = 0; i < 14; i++) { const d = r(); if (d > u) continue; const [x, y] = along(pts, plen(pts) * d); stinkPuff(ctx, x, y, 0.35 + r() * 0.2, t, i); }
        impactLines(ctx, 990, 1300, 60, t, fi + 0.45, 10, STKD);
      }
      ruler(ctx, 300, 990, 1480, seg(t, fi + 0.2, te + 0.1), '', t, te);
      if (t > te) numPop(ctx, '10 FT', 650, 1630, 140, t, te, { line: STKD, rot: -0.03 });
      stampTag(ctx, 'x2 NOZZLES', 330, 760, 52, t, nz, C.pink, -0.05);
      if (t > nz) dotted(ctx, bez([330, 810], [420, 1000], [260, 1250], [175, 1370]), H.clamp((t - nz) / 0.4), C.pinkD, 6, 20, 0.8);
      headline(ctx, t, [['IGNORE IT?', P_[7].s - 0.05, 140], ['FIRE!', fi, 170]], 320, 140, C.skyD);
    } },

    // 5: thioacetates sleep, water wakes them, the bath stinks again (continuous, camera drops)
    { s: sceneT[5], draw(ctx, t) {
      const ta = w(8, 'thioacetates') - 0.15, br = w(9, 'barely') - 0.15, wa = w(10, 'water') - 0.15, fr = w(10, 'fresh') - 0.15, bath = w(11, 'bath') - 0.15, sk = w(11, 'stink') - 0.15;
      const cam = seg(t, bath - 0.35, bath + 0.25) * 900;
      ctx.save(); ctx.translate(0, -cam);
      bg(ctx, W, HH + 900, t, { base: '#ece6ff', dot: '#dcd3fb', acc: '#ffe0ef', kind: 'hearts' }, 9);
      tiles(ctx, '#d8f0ff', '#b7dcf3', t, 1950, HH + 960);
      const awake = t > fr;
      const mp = pop(t, ta, 1.2), wob = awake ? squash(t, fr, 0.25) : [1, 1];
      if (mp.s > 0) { ctx.save(); ctx.translate(560, 1040); ctx.scale(mp.sx * 1.05 * wob[0], mp.sy * 1.05 * wob[1]);
        if (!awake) thioacetate(ctx, 0, 0, 1, t, 'sleep'); else thiol(ctx, 0, 0, 1.1, t, 'angry');
        ctx.restore(); }
      if (!awake && t > ta + 0.3) zzz(ctx, 640, 880, t);
      if (awake) { stink(ctx, 600, 920, t, 4, 360, 300, H.clamp((t - fr) / 0.4), 11); impactLines(ctx, 600, 1060, 160, t, fr, 12, STKD); }
      // nose: barely any smell
      if (t > br && t < wa + 0.4) { const p = pop(t, br); ctx.save(); ctx.translate(840, 1450); ctx.scale(p.sx * 0.8, p.sy * 0.8); nose(ctx, 0, 0, 1, true); ctx.restore(); stampTag(ctx, 'SMELL: ~0', 360, 1480, 56, t, br + 0.05, C.mint, -0.05); }
      // water drop falls
      if (t > wa - 0.5 && t < wa + 0.1) { const u = H.clamp((t - (wa - 0.5)) / 0.55); drop(ctx, 560, H.lerp(560, 940, u * u), 1.1); }
      splash(ctx, 560, 950, t, wa + 0.05);
      if (t > fr) stampTag(ctx, 'THIOL AGAIN!', 540, 1460, 60, t, fr + 0.05, '#d4f29a', 0.03);
      // the bath below
      if (cam > 0) {
        tub(ctx, 540, 2560, 1.0, t, false);
        puppy(ctx, 540, 2410 + Math.sin(t * 2) * 5, 1.2, { t, L: 'swirl', R: 'swirl', mouth: 'wobble', sweat: true });
        tub(ctx, 540, 2560, 1.0, t, true);
        stink(ctx, 540, 2280, t, 5, 640, 520, H.clamp((t - sk) / 0.4), 13);
        bubbles(ctx, t, 21, 8, 120, 960, 2000, 2700);
      }
      ctx.restore();
      if (t > sk) impactLines(ctx, 540, 1500, 340, t, sk, 14, STKD);
      headline(ctx, t, [['THIOACETATES', ta - 0.05, 120], ['SECRET STINK', br, 130], ['+ WATER', wa, 160], ['= STINK AGAIN', bath, 130]], 320, 130, C.lavD);
    } },

    // 6: the tank empties, 10 days to refill
    { s: sceneT[6], draw(ctx, t) {
      skyG(ctx, SKY.night, 1350, t, 61, true);
      hills(ctx, { hill1: '#8a86c4', hill2: '#6c68a8' }, 1520, 17);
      const bl = w(12, 'blast') - 0.15, em = w(12, 'empties') - 0.15, rf = w(13, 'refilling') - 0.15, te = w(13, 'ten') - 0.15, dy = w(13, 'days') - 0.15;
      const v = H.lerp(1, 0.04, seg(t, em, em + 0.6));
      const leftK = seg(t, rf - 0.3, rf + 0.2);
      skunk(ctx, H.lerp(540, 330, leftK), 1290, H.lerp(1.0, 0.85, leftK), { t, tail: H.lerp(1, 0.3, seg(t, em, em + 0.6)), mouth: t > em ? 'wobble' : 'w', sweat: t > em, L: t > em ? 'squeeze' : 'normal', R: t > em ? 'squeeze' : 'normal' });
      if (t > bl && t < em + 0.8) stink(ctx, 640, 1100, t, 3, 200, 300, 1 - H.clamp((t - em) / 0.8), 15);
      const gp = pop(t, P_[12].s - 0.05);
      if (gp.s > 0) { ctx.save(); ctx.translate(H.lerp(540, 330, leftK), 760); ctx.scale(gp.sx * 0.95, gp.sy * 0.95); gauge(ctx, 0, 0, 1, v, t); ctx.restore(); }
      stampTag(ctx, 'STINK TANK', H.lerp(540, 330, leftK), 560, 50, t, P_[12].s, C.butter, -0.03);
      if (t > rf) {
        const n = Math.max(1, Math.min(10, Math.floor(1 + 9 * H.clamp((t - rf) / (te - rf + 0.1)))));
        const cp = pop(t, rf, 1.2); ctx.save(); ctx.translate(800, 1100); ctx.scale(cp.sx, cp.sy); calendar(ctx, 0, 0, 1, n, ((t - rf) * 6) % 1); ctx.restore();
      }
      if (t > te) numPop(ctx, '10 DAYS', 760, 1520, 120, t, te, { line: C.lavD, rot: -0.03 });
      headline(ctx, t, [['ONE BIG BLAST', P_[12].s - 0.05, 130], ['TANK EMPTY!', em, 140], ['REFILL TIME', rf, 130]], 320, 130, C.skyD);
    } },

    // 7: loop back: grab the hose?
    { s: sceneT[7], draw(ctx, t) {
      tiles(ctx, '#ffe3ee', '#f6c6d8', t);
      cel(ctx, rrP(-20, 1420, W + 40, 600, 0), '#c9efd9', '#93d4b0', 0, -14, 5);
      const gr = w(14, 'grab') - 0.15, ho = w(14, 'hose') - 0.15;
      tub(ctx, 520, 1330, 1.0, t, false);
      stink(ctx, 520, 1100, t, 3, 420, 380, 1, 19);
      const sq = squash(t, gr, 0.14);
      puppy(ctx, 520, 1180 + Math.sin(t * 2.2) * 6, 1.2, { t, L: t > gr ? 'shock' : 'normal', R: t > gr ? 'shock' : 'normal', mouth: t > gr ? 'O' : 'wobble', look: [0.6, -0.2], sx: sq[0], sy: sq[1] });
      tub(ctx, 520, 1330, 1.0, t, true);
      const hp = pop(t, gr, 1.3); if (hp.s > 0) { ctx.save(); ctx.translate(900, 1250); ctx.rotate(-0.4); ctx.scale(hp.sx, hp.sy); hose(ctx, 0, 0, 0.9, t, t > ho ? 1 : 0); ctx.restore(); }
      skunk(ctx, 150, 1560, 0.45, { t, tail: 1, look: [0.8, -0.4], mouth: 'smile', L: 'happy', R: 'happy' });
      bubbles(ctx, t, 31, 8, 120, 960, 900, 1500);
      if (t > gr) { qmark(ctx, 200, 880, 130, t, gr, 0); qmark(ctx, 900, 860, 140, t, gr + 0.1, 1.4); }
      headline(ctx, t, [['STILL GRAB', P_[14].s - 0.05, 140]], 300, 140, C.pinkD);
      ctx.save(); ctx.translate(540, 470); ctx.rotate(-0.03); big(ctx, 'THE HOSE?', 0, 0, 140, t, P_[14].s + 0.15, { line: C.skyD, fill: C.butter }); ctx.restore();
      stampTag(ctx, 'COMMENT!', 540, 1640, 60, t, ho, C.mint, 0);
      if (t > ho) confetti(ctx, t, ho, 540, 900, 30, 91);
    } },
  ];

  const CUTS = scenes.slice(1).map((sc, i) => ({ t: sc.s, shape: ['heart', 'star', 'heart', 'star', 'heart', 'star', 'heart'][i] }));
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
    const bub = (at, g = 0.3) => k.tone(at, { f: [[0, 500], [0.08, 1100]], type: 'sine', dur: 0.1, gain: g, a: 0.003, minor: true });
    const fart = (at, g = 0.18) => k.tone(at, { f: [[0, 140], [0.35, 90]], type: 'sawtooth', dur: 0.38, gain: g, a: 0.01, minor: true });
    CUTS.forEach((c) => { k.noise(c.t - 0.2, { dur: 0.38, color: 'pink', filter: 'bandpass', f: [[0, 500], [0.38, 2400]], q: 0.9, gain: 0.24, a: 0.07 }); k.play('sparkle', c.t, { n: 4, gain: 0.32 }); });
    // hook
    k.play('whoosh', 0.02, { dur: 0.9, gain: 0.22 }); pop_(0.06, 650, 0.6, 0, false);
    for (let i = 0; i < 8; i++) bub(0.15 + i * 0.36, 0.12);
    k.play('error', w(0, 'stink') - 0.15, { f: 'C4', gain: 0.22 }); fart(w(0, 'stink') - 0.1, 0.12);
    k.play('sparkle', w(0, 'bath') - 0.15, { n: 6, gain: 0.4 });
    // thiols
    k.play('whoosh', P_[1].s - 0.1, { dur: 0.6, gain: 0.25 }); big_(w(1, 'thiols') - 0.15, 'G5');
    pop_(w(2, 'sulfur') - 0.15, 800, 0.6, 0.3, false);
    k.play('swish', w(2, 'smell') - 0.25, { gain: 0.3 });
    for (let i = 0; i < 6; i++) k.play('tick', w(2, 'smell') - 0.1 + i * 0.12, { gain: 0.35, minor: true });
    big_(w(2, 'half') - 0.15, 'E6');
    // warnings
    pop_(P_[3].s - 0.05, 600, 0.5, 0, false);
    for (let i = 0; i < 3; i++) k.play('slap', w(4, 'stamp') - 0.15 + i * 0.32 + 0.15, { gain: 0.35 });
    k.noise(w(4, 'hiss') - 0.15, { dur: 0.5, color: 'white', filter: 'highpass', f: 3500, gain: 0.12, a: 0.03 });
    k.play('swish', w(5, 'lift') - 0.15, { gain: 0.3 }); k.play('stamp', w(5, 'tail') - 0.05, { gain: 0.4 });
    // handstand
    pop_(w(6, 'spotted') - 0.15, 700, 0.5, 0, false);
    k.tone(w(6, 'handstand') - 0.15, { f: [[0, 500], [0.3, 1400]], type: 'triangle', dur: 0.32, gain: 0.12 }); k.play('success', w(6, 'handstand') + 0.3, { f: 'E6', gain: 0.35 });
    // fire
    pop_(w(7, 'nozzles') - 0.15, 800, 0.6, -0.3, false);
    k.play('whoosh', w(7, 'fire') - 0.15, { dur: 0.6, gain: 0.35 }); fart(w(7, 'fire'), 0.1);
    big_(w(7, 'ten') - 0.15, 'C6');
    // water
    pop_(w(8, 'thioacetates') - 0.15, 600, 0.6, 0, false);
    for (let i = 0; i < 3; i++) k.tone(w(8, 'thioacetates') + 0.4 + i * 0.5, { f: 300, type: 'sine', dur: 0.25, gain: 0.05, minor: true });
    pop_(w(9, 'barely') - 0.15, 900, 0.5, 0.3, false);
    k.tone(w(10, 'water') - 0.6, { f: [[0, 1600], [0.5, 500]], type: 'sine', dur: 0.5, gain: 0.08, minor: true });
    k.play('blip', w(10, 'water') - 0.05, { f: 'C6', gain: 0.45 });
    k.play('glitch', w(10, 'fresh') - 0.15, { gain: 0.4 }); k.play('error', w(10, 'fresh'), { f: 'A3', gain: 0.22 });
    k.play('whoosh', w(11, 'bath') - 0.4, { dur: 0.7, gain: 0.3 }); fart(w(11, 'stink') - 0.1, 0.12);
    // tank
    big_(P_[12].s - 0.05, 'G5');
    k.tone(w(12, 'empties') - 0.15, { f: [[0, 900], [0.6, 200]], type: 'triangle', dur: 0.6, gain: 0.12 });
    for (let i = 0; i < 9; i++) k.play('tick', w(13, 'refilling') - 0.15 + i * ((w(13, 'ten') - w(13, 'refilling')) / 9), { gain: 0.35, minor: true });
    big_(w(13, 'ten') - 0.15, 'E6');
    // end
    k.play('swish', w(14, 'grab') - 0.2, { gain: 0.3 }); pop_(w(14, 'grab') - 0.15, 600, 0.6, 0, false);
    k.play('success', w(14, 'hose') - 0.1, { f: 'C6', gain: 0.5 }); k.play('sparkle', w(14, 'hose'), { n: 8, gain: 0.6 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
