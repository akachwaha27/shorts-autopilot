(function () {
  // ---------- Kawaii anime "liver regrows": soft cocoa outlines, one cel-shadow tone, glossy anime eyes; chibi liver mascot, sleepy hexagon liver cells, donor + patient, Prometheus and his eagle; mint clinic / rose tissue zoom / butter growth room / lavender cheat lab / peach donor ward / dusk Aegean cliff ----------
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

  const P_ = [{"s": 0.25, "e": 2.88, "text": "Why can you lose two thirds of your liver and get it back?", "words": [["why", 0.25], ["can", 0.43], ["you", 0.6], ["lose", 0.78], ["two", 1.01], ["thirds", 1.19], ["of", 1.54], ["your", 1.65], ["liver", 1.89], ["and", 2.18], ["get", 2.36], ["it", 2.53], ["back", 2.65]]}, {"s": 3.37, "e": 4.95, "text": "Your liver cells usually rest.", "words": [["your", 3.37], ["liver", 3.62], ["cells", 3.94], ["usually", 4.26], ["rest", 4.7]]}, {"s": 5.41, "e": 6.2, "text": "But lose a chunk,", "words": [["but", 5.41], ["lose", 5.59], ["a", 5.84], ["chunk", 5.9]]}, {"s": 6.2, "e": 8.03, "text": "and they wake up and start splitting.", "words": [["and", 6.2], ["they", 6.39], ["wake", 6.63], ["up", 6.87], ["and", 7.0], ["start", 7.18], ["splitting", 7.48]]}, {"s": 8.46, "e": 10.43, "text": "In a few months, it's full size again.", "words": [["in", 8.46], ["a", 8.6], ["few", 8.67], ["months", 8.88], ["its", 9.31], ["full", 9.52], ["size", 9.8], ["again", 10.08]]}, {"s": 10.88, "e": 11.63, "text": "But it cheats.", "words": [["but", 10.88], ["it", 11.08], ["cheats", 11.22]]}, {"s": 11.99, "e": 13.72, "text": "It never rebuilds the missing piece.", "words": [["it", 11.99], ["never", 12.11], ["rebuilds", 12.4], ["the", 12.85], ["missing", 13.03], ["piece", 13.43]]}, {"s": 14.07, "e": 15.58, "text": "The leftover part swells up", "words": [["the", 14.07], ["leftover", 14.26], ["part", 14.79], ["swells", 15.05], ["up", 15.44]]}, {"s": 15.65, "e": 18.2, "text": "until it's the exact size your body needs,", "words": [["until", 15.65], ["its", 16.03], ["the", 16.26], ["exact", 16.5], ["size", 16.88], ["your", 17.19], ["body", 17.5], ["needs", 17.81]]}, {"s": 18.41, "e": 19.6, "text": "then the cells stop.", "words": [["then", 18.41], ["the", 18.7], ["cells", 18.93], ["stop", 19.3]]}, {"s": 19.99, "e": 22.77, "text": "That's why a living donor can give part of their liver", "words": [["thats", 19.99], ["why", 20.31], ["a", 20.51], ["living", 20.57], ["donor", 20.96], ["can", 21.28], ["give", 21.48], ["part", 21.74], ["of", 22.0], ["their", 22.12], ["liver", 22.45]]}, {"s": 22.9, "e": 25.4, "text": "and both people end up with a full-size one.", "words": [["and", 22.9], ["both", 23.12], ["people", 23.42], ["end", 23.86], ["up", 24.08], ["with", 24.23], ["a", 24.52], ["fullsize", 24.59], ["one", 25.18]]}, {"s": 25.82, "e": 27.64, "text": "Ancient Greeks told of an eagle", "words": [["ancient", 25.82], ["greeks", 26.31], ["told", 26.73], ["of", 27.01], ["an", 27.15], ["eagle", 27.29]]}, {"s": 27.7, "e": 29.94, "text": "eating Prometheus's liver every day,", "words": [["eating", 27.7], ["prometheuss", 28.15], ["liver", 28.97], ["every", 29.34], ["day", 29.71]]}, {"s": 30.19, "e": 31.77, "text": "and it grew back every night.", "words": [["and", 30.19], ["it", 30.4], ["grew", 30.53], ["back", 30.81], ["every", 31.08], ["night", 31.43]]}, {"s": 32.15, "e": 34.3, "text": "So did they know, or was it a lucky guess?", "words": [["so", 32.15], ["did", 32.29], ["they", 32.5], ["know", 32.77], ["or", 33.05], ["was", 33.19], ["it", 33.4], ["a", 33.54], ["lucky", 33.61], ["guess", 33.96]]}];
  const BEATS = [
    { id: 'hook', s: 0, e: P_[0].e, on: 'FULL FRAME at 0 s: mint clinic with plus-sign dots, huge chibi liver mascot (coral, glossy anime eyes, blush) centred with a pulsing dashed cut line and scissors; "IT GROWS BACK!?" at full size; "2/3" pops on "two", the big lobe slides away on "liver", ghost outline + regrow arrows on "back"' },
    { id: 'rest', s: P_[1].s, e: P_[1].e, on: 'circle-iris zoom into the chunk: rose tissue honeycomb of hexagon liver cells, all asleep (closed eyes, zzz); LIVER CELLS tag on "cells", ZZZ on "rest"' },
    { id: 'split', s: P_[2].s, e: P_[3].e, on: 'left half of the cells poof away on "lose"; remaining cells wake with "!" on "wake"; on "splitting" they divide and daughter cells slide into the gap column by column with x2 badges' },
    { id: 'months', s: P_[4].s, e: P_[4].e, on: 'whip to butter room: chunk liver grows to the dotted outline of the original size, size bar 33% -> 100%, MONTHS calendar on "months", FULL SIZE! + confetti on "full"' },
    { id: 'cheat', s: P_[5].s, e: P_[9].e, on: 'star wipe to lavender lab: BUT IT CHEATS with wink + sweat drop; missing piece ghost gets a red X on "never"; leftover swells into a rounder shape filling the same area on "swells"; size meter hits BODY NEEDS marker on "exact"; STOP sign on "stop"' },
    { id: 'donor', s: P_[10].s, e: P_[11].e, on: 'whip to peach ward: chibi DONOR and PATIENT, liver badges above them; a liver piece flies along a dotted candy arrow on "give"; both pieces grow to full on "both"; 2 FULL LIVERS on "full-size"' },
    { id: 'myth', s: P_[12].s, e: P_[14].e, on: 'heart wipe to muted dusk Aegean cliff: ANCIENT GREEK MYTH; chibi Prometheus chained to a rock (serious face), anime eagle perched; liver badge shrinks under a sun on "day", sky turns night and it regrows with sparkles on "night"' },
    { id: 'end', s: P_[15].s, e: P_[15].e + 1, on: 'star wipe back to mint clinic (loop to hook): whole liver mascot with laurel wreath, THEY KNEW? headline, ? marks, COMMENT! tag + confetti on "guess"' },
  ];
  const DURATION = P_[P_.length - 1].e + 1.0;
  Object.assign(C, { liver: '#f58f84', liverS: '#d86a68', liverL: '#ffb3a8', rose: '#ffdfe4', roseS: '#f7c3cc' });

  // ---------- liver mascot (local coords, ~650 x 350, centred near 0,0) ----------
  const LIV = (() => { const p = new Path2D();
    p.moveTo(-305, -55);
    p.bezierCurveTo(-292, -165, -70, -195, 70, -152);
    p.bezierCurveTo(190, -125, 300, -118, 328, -72);
    p.bezierCurveTo(342, -38, 262, 4, 158, 36);
    p.bezierCurveTo(52, 70, -70, 168, -190, 160);
    p.bezierCurveTo(-292, 152, -322, 45, -305, -55);
    p.closePath(); return p; })();
  const CUTX = 30, CC = [185, -62]; // cut line + chunk centroid
  const regL = rrP(-420, -320, 420 + CUTX, 640, 0), regR = rrP(CUTX, -320, 420, 640, 0);
  function cutEdge(ctx) { ctx.save(); ctx.clip(LIV); ol(ctx, (() => { const p = new Path2D(); p.moveTo(CUTX, -260); p.lineTo(CUTX, 260); return p; })(), 4.5); ctx.restore(); }
  function lobeLine(ctx) { ctx.save(); ctx.clip(LIV); ctx.strokeStyle = H.rgba(C.liverS, 0.9); ctx.lineWidth = 6 / scaleOf(ctx); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(CUTX + 10, -170); ctx.quadraticCurveTo(CUTX - 20, -40, CUTX + 6, 90); ctx.stroke(); ctx.restore(); }
  function liverBody(ctx, part) {
    if (part === 'full') { cel(ctx, LIV, C.liver, C.liverS, -12, -14, 4.5); lobeLine(ctx); shine(ctx, -150, -105, 70, 16, -0.12, 0.75); shine(ctx, -60, -128, 12, 8, -0.1, 0.9); return; }
    ctx.save(); ctx.clip(part === 'left' ? regL : regR); cel(ctx, LIV, C.liver, C.liverS, -12, -14, 4.5); ctx.restore();
    cutEdge(ctx);
    if (part === 'left') shine(ctx, -150, -105, 70, 16, -0.12, 0.75); else shine(ctx, 150, -110, 40, 11, -0.1, 0.75);
  }
  function ghostLiver(ctx, a = 1, col = C.plum) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fill(LIV); ctx.setLineDash([14 / scaleOf(ctx), 16 / scaleOf(ctx)]); ctx.lineWidth = 6 / scaleOf(ctx); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(LIV); ctx.restore(); }
  function liverFace(ctx, x, y, k, o) {
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    eye(ctx, -50, 0, 27, 35, '#3f8fd0', o.L || 'normal', -1, o.look || [0, 0]);
    eye(ctx, 50, 0, 27, 35, '#3f8fd0', o.R || o.L || 'normal', 1, o.look || [0, 0]);
    blush(ctx, -82, 40, 20, 11); blush(ctx, 82, 40, 20, 11);
    mouth(ctx, 0, 48, 13, o.mouth || 'smile');
    ctx.restore();
  }
  // o: part 'full'|'split'|'chunk', off [dx,dy,rot,alpha] for the removed lobe, grow [sx,sy,tx,ty] for the chunk, face opts
  function liverMascot(ctx, x, y, s, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.sq ? o.sq[0] : 1), s * (o.sq ? o.sq[1] : 1));
    if (o.ghost) ghostLiver(ctx, o.ghost, o.ghostCol);
    let fx = CC[0] - 15, fy = CC[1] - 5, fk = 1;
    if (o.part === 'full' || !o.part) liverBody(ctx, 'full');
    else {
      if (o.part === 'split' && o.off && o.off[3] > 0.01) { ctx.save(); ctx.globalAlpha = o.off[3]; ctx.translate(o.off[0], o.off[1]); ctx.rotate(o.off[2]); liverBody(ctx, 'left'); ctx.restore(); }
      const g = o.grow || [1, 1, 0, 0];
      ctx.save(); ctx.translate(CC[0] + g[2], CC[1] + g[3]); ctx.scale(g[0], g[1]); ctx.translate(-CC[0], -CC[1]); liverBody(ctx, 'right'); ctx.restore();
      fx = CC[0] + g[2] - 15 * g[0]; fy = CC[1] + g[3] - 5 * g[1]; fk = Math.min(1.35, Math.sqrt(g[0] * g[1]));
    }
    if (o.face !== false) liverFace(ctx, fx, fy, 0.95 * fk * (o.faceK || 1), o);
    ctx.restore();
  }
  function laurel(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (const side of [-1, 1]) for (let i = 0; i < 6; i++) {
      const a = Math.PI + side * (0.25 + i * 0.22) , px = Math.cos(a) * 150 * side * -1, py = Math.sin(a) * 60 - 10;
      ctx.save(); ctx.translate(side * (40 + i * 26), -i * i * 2.4 + 10); ctx.rotate(side * (0.5 + i * 0.18) + Math.sin(t * 3 + i) * 0.04);
      cel(ctx, ellP(0, 0, 26, 12), '#9ad48a', '#6cb35d', -2, -2, 3.5); ctx.restore();
    }
    ctx.restore();
  }

  // ---------- backgrounds ----------
  function plusBg(ctx, t, base, dot, acc, seed) {
    ctx.fillStyle = base; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.globalAlpha = 0.75; ctx.fillStyle = C.white; const r = H.rng(seed);
    for (let i = 0; i < 4; i++) { const s = r.range(1.0, 1.7), x = ((r.range(0, W + 300) + t * r.range(8, 16)) % (W + 300)) - 150, y = r.range(120, HH - 120); ctx.fill(cloudP(x, y, s)); }
    ctx.restore();
    const sx = 90, sy = 78, ox = (t * 10) % (sx * 2), oy = (t * 6) % (sy * 2);
    for (let j = -2; j < HH / sy + 2; j++) for (let i = -2; i < W / sx + 2; i++) {
      const x = i * sx + (j & 1 ? sx / 2 : 0) + ox, y = j * sy + oy;
      if (j & 1) { ctx.fillStyle = acc; ctx.fill(rrP(x - 13, y - 4.5, 26, 9, 4)); ctx.fill(rrP(x - 4.5, y - 13, 9, 26, 4)); }
      else { ctx.fillStyle = dot; ctx.fill(ellP(x, y, 7, 7)); }
    }
  }
  const hexPts = (cx, cy, R) => Array.from({ length: 6 }, (_, i) => [cx + Math.cos(i * Math.PI / 3 + Math.PI / 6) * R, cy + Math.sin(i * Math.PI / 3 + Math.PI / 6) * R]);
  function tissueBg(ctx, t) {
    ctx.fillStyle = C.rose; ctx.fillRect(0, 0, W, HH);
    ctx.save(); ctx.strokeStyle = C.roseS; ctx.lineWidth = 5; const R = 64, dx = R * Math.sqrt(3), dy = R * 1.5, oy = (t * 8) % (dy * 2);
    for (let j = -2; j < HH / dy + 2; j++) for (let i = -1; i < W / dx + 2; i++) ctx.stroke(roundPoly(hexPts(i * dx + (j & 1 ? dx / 2 : 0), j * dy + oy, R * 0.9), 10));
    ctx.restore();
    const g = ctx.createRadialGradient(540, 1050, 300, 540, 1050, 1150); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(240,150,170,0.35)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
  }
  function duskBg(ctx, t, night) {
    const g = ctx.createLinearGradient(0, 0, 0, HH);
    g.addColorStop(0, H.rgba(H.mix('#9c8db5', '#3d4670', night))); g.addColorStop(0.45, H.rgba(H.mix('#e8b9a6', '#6e6a96', night))); g.addColorStop(0.62, H.rgba(H.mix('#f3d2b4', '#8b85a8', night)));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    if (night > 0) { const r = H.rng(5); for (let i = 0; i < 26; i++) { const x = r.range(30, W - 30), y = r.range(170, 1000), k = Math.max(0, Math.sin(t * r.range(2, 4) + i)); if (k > 0.15) sparkle(ctx, x, y, r.range(6, 13) * night * (0.5 + 0.5 * k), i % 3 ? C.white : C.butter, 0, 0); } }
    // sea
    ctx.fillStyle = H.rgba(H.mix('#8fb3c4', '#4b5d86', night)); ctx.fillRect(0, 1180, W, 760);
    ctx.save(); ctx.strokeStyle = H.rgba(H.mix('#d8ecef', '#8ea2c8', night), 0.8); ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) { const x = ((i * 210 + j * 90 + t * 20) % 1300) - 110, y = 1220 + j * 70; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 25, y - 12, x + 50, y); ctx.stroke(); }
    ctx.restore();
    // far island
    cel(ctx, (() => { const p = new Path2D(); p.moveTo(-20, 1185); p.quadraticCurveTo(180, 1080, 380, 1185); p.closePath(); return p; })(), H.rgba(H.mix('#b79c8f', '#5d5878', night)), H.rgba(H.mix('#9e8478', '#4f4a68', night)), -4, -4, 4);
  }

  // ---------- small props ----------
  function hexCell(ctx, x, y, R, sc, eyesK, t, ph, mark) {
    if (sc[0] <= 0.01) return;
    ctx.save(); ctx.translate(x, y + Math.sin(t * 2.2 + ph) * 3); ctx.scale(sc[0], sc[1]);
    cel(ctx, roundPoly(hexPts(0, 0, R * 0.9), R * 0.22), '#ffb7ae', '#f0918b', -5, -6, 4);
    shine(ctx, -R * 0.35, -R * 0.42, R * 0.2, R * 0.08, -0.4, 0.8);
    eye(ctx, -R * 0.26, -R * 0.06, R * 0.15, R * 0.19, '#3f8fd0', eyesK, -1); eye(ctx, R * 0.26, -R * 0.06, R * 0.15, R * 0.19, '#3f8fd0', eyesK, 1);
    blush(ctx, -R * 0.45, R * 0.18, R * 0.12, R * 0.07); blush(ctx, R * 0.45, R * 0.18, R * 0.12, R * 0.07);
    mouth(ctx, 0, R * 0.25, R * 0.09, eyesK === 'blink' ? 'w' : 'smile');
    ctx.restore();
    if (mark) kana(ctx, mark, x + R * 0.55, y - R * 0.7, 48, 0.2, 1, mark === '!' ? C.butter : C.lav);
  }
  function scissors(ctx, x, y, s, open) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.PI / 2);
    for (const sd of [-1, 1]) { ctx.save(); ctx.rotate(sd * open);
      cel(ctx, roundPoly([[0, -10 * sd], [150, -4 * sd], [150, 4 * sd], [0, 12 * sd]].map(([a, b]) => [a, b]), 6), '#e8eef7', '#c3cede', -2, -2, 4);
      cel(ctx, ellP(-55, 26 * sd, 30, 22), C.skyD, '#2f74ad', -3, -3, 4); ctx.fillStyle = C.sky; ctx.fill(ellP(-55, 26 * sd, 14, 10)); ol(ctx, ellP(-55, 26 * sd, 14, 10), 3);
      ctx.restore(); }
    cel(ctx, ellP(0, 0, 9, 9), C.butterD, C.butterS, -1, -1, 3);
    ctx.restore();
  }
  function cycleArrows(ctx, x, y, R, t, a) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(t * 1.6);
    for (let i = 0; i < 2; i++) { ctx.rotate(Math.PI); dotted(ctx, arcPts(0, 0, R, 0.25, 2.6, 40), 1, C.mintD, 8, 26, 1.1); }
    ctx.restore();
  }
  function calendar(ctx, x, y, s, t, t0, txt) {
    const p = pop(t, t0); if (p.s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.08); ctx.scale(p.sx * s, p.sy * s);
    cel(ctx, rrP(-110, -100, 220, 210, 26), C.white, C.creamS, -6, -6, 4.5);
    ctx.save(); ctx.clip(rrP(-110, -100, 220, 210, 26)); ctx.fillStyle = C.pinkD; ctx.fillRect(-110, -100, 220, 62); ctx.restore(); ol(ctx, rrP(-110, -100, 220, 210, 26), 4.5);
    for (const rx of [-55, 55]) cel(ctx, rrP(rx - 9, -122, 18, 44, 9), C.lav, C.lavS, -2, -2, 3.5);
    const flip = Math.floor(H.clamp((t - t0) / 0.12, 0, 6));
    kText(ctx, txt, 0, 60, 66, { fill: C.white, line: C.skyD, outer: C.plum, ow: 0.08, lw: 0.16 });
    ctx.restore();
  }
  function meter(ctx, x, y, wd, frac, t, lbl, target) {
    cel(ctx, rrP(x - wd / 2, y - 34, wd, 68, 34), C.white, C.creamS, -4, -4, 4.5);
    const f = H.clamp(frac, 0, 1.0);
    if (f > 0.02) { ctx.save(); ctx.clip(rrP(x - wd / 2 + 8, y - 26, wd - 16, 52, 26)); cel(ctx, rrP(x - wd / 2 + 8, y - 26, (wd - 16) * f, 52, 26), C.mintD, '#2f9566', -3, -3, 0);
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = -2; i < 30; i++) { const sx = x - wd / 2 + i * 44 + (t * 60) % 44; ctx.beginPath(); ctx.moveTo(sx, y + 26); ctx.lineTo(sx + 22, y + 26); ctx.lineTo(sx + 44, y - 26); ctx.lineTo(sx + 22, y - 26); ctx.fill(); } ctx.restore(); }
    if (target) { const tx = x + wd / 2 - 8; ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.setLineDash([2, 14]); ctx.beginPath(); ctx.moveTo(tx, y - 70); ctx.lineTo(tx, y + 70); ctx.stroke(); ctx.restore(); }
    if (lbl) kText(ctx, lbl, x, y + 120, 54, { fill: C.white, line: C.lavD, outer: C.plum, ow: 0.08, lw: 0.16 });
  }
  function stopSign(ctx, x, y, s, t, t0) {
    const p = pop(t, t0, 1.4); if (p.s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(0.08 * Math.sin(t * 5)); ctx.scale(p.sx * s, p.sy * s);
    cel(ctx, rrP(-12, 60, 24, 160, 10), '#d9dde6', '#b4bac7', -2, -2, 4);
    const oc = roundPoly(Array.from({ length: 8 }, (_, i) => [Math.cos(i * Math.PI / 4 + Math.PI / 8) * 120, Math.sin(i * Math.PI / 4 + Math.PI / 8) * 120]), 14);
    cel(ctx, oc, '#ff6b6b', '#e04848', -6, -6, 5);
    ctx.save(); ctx.strokeStyle = C.white; ctx.lineWidth = 8; ctx.stroke(roundPoly(Array.from({ length: 8 }, (_, i) => [Math.cos(i * Math.PI / 4 + Math.PI / 8) * 100, Math.sin(i * Math.PI / 4 + Math.PI / 8) * 100]), 10)); ctx.restore();
    ctx.fillStyle = C.white; ctx.font = `700 70px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('STOP', 0, 4);
    ctx.restore();
  }
  function bigX(ctx, x, y, s, t, t0) {
    const p = pop(t, t0, 1.4); if (p.s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(p.sx * s, p.sy * s); ctx.lineCap = 'round';
    for (const c of [[C.plum, 54], ['#ff6b6b', 34]]) { ctx.strokeStyle = c[0]; ctx.lineWidth = c[1]; ctx.beginPath(); ctx.moveTo(-90, -90); ctx.lineTo(90, 90); ctx.moveTo(90, -90); ctx.lineTo(-90, 90); ctx.stroke(); }
    ctx.restore();
  }
  function badge(ctx, x, y, R, tailTo, drawIn, ring = C.white) {
    const p = ellP(x, y, R, R), tp = new Path2D();
    const a = Math.atan2(tailTo[1] - y, tailTo[0] - x);
    tp.moveTo(x + Math.cos(a - 0.35) * R * 0.9, y + Math.sin(a - 0.35) * R * 0.9); tp.lineTo(tailTo[0], tailTo[1]); tp.lineTo(x + Math.cos(a + 0.35) * R * 0.9, y + Math.sin(a + 0.35) * R * 0.9); tp.closePath();
    union(ctx, [p, tp], ring, 5);
    ctx.save(); ctx.clip(ellP(x, y, R - 12, R - 12)); drawIn(); ctx.restore();
  }
  function sunMoon(ctx, x, y, kind, t, t0) {
    const p = pop(t, t0, 1.3); if (p.s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(p.sx, p.sy);
    if (kind === 'sun') { ctx.save(); ctx.rotate(t * 0.8); for (let i = 0; i < 10; i++) { ctx.rotate(TAU / 10); cel(ctx, roundPoly([[64, -14], [104, 0], [64, 14]], 6), C.butterD, C.butterS, -1, -1, 4); } ctx.restore();
      cel(ctx, ellP(0, 0, 60, 60), C.butterD, '#f0b43a', -6, -6, 5); eye(ctx, -20, -4, 8, 11, '#8a5a3c', 'happy'); eye(ctx, 20, -4, 8, 11, '#8a5a3c', 'happy'); blush(ctx, -34, 16, 10, 6); blush(ctx, 34, 16, 10, 6); }
    else { const m = new Path2D(); m.arc(0, 0, 62, 0, TAU); const c = new Path2D(); c.arc(28, -20, 54, 0, TAU);
      ctx.save(); ctx.clip(m); ctx.fillStyle = '#fff3c2'; ctx.fill(m); ctx.globalCompositeOperation = 'destination-out'; ctx.fill(c); ctx.restore();
      ctx.save(); ctx.lineWidth = 5; ctx.strokeStyle = C.plum; ctx.beginPath(); ctx.arc(0, 0, 62, 0.15, TAU - 1.25, false); ctx.stroke(); ctx.restore();
      eye(ctx, -30, 8, 7, 9, '#8a5a3c', 'blink'); }
    ctx.restore();
  }
  function eagle(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y + Math.sin(t * 2) * 4); ctx.scale(s * (o.flip || 1), s);
    // tail + wings
    cel(ctx, roundPoly([[-40, 60], [-120, 120], [-60, 130], [10, 80]], 14), '#7a5640', '#5e412f', -3, -3, 4.5);
    const wf = o.flap ? Math.sin(t * 14) * 0.25 : 0;
    ctx.save(); ctx.translate(-30, -10); ctx.rotate(-0.3 + wf); cel(ctx, roundPoly([[0, 0], [-150, -60], [-170, 10], [-120, 60], [-20, 70]], 26), '#8c6448', '#6b4a35', -5, -5, 4.5); ctx.restore();
    cel(ctx, ellP(0, 40, 85, 95), '#8c6448', '#6b4a35', -8, -8, 5);
    cel(ctx, ellP(10, 70, 46, 50), '#d9b991', '#c19d74', -4, -4, 4);
    // head
    cel(ctx, ellP(20, -70, 78, 72), C.white, '#e2e4ec', -6, -7, 5);
    const bk = new Path2D(); bk.moveTo(80, -86); bk.quadraticCurveTo(150, -84, 150, -46); bk.quadraticCurveTo(140, -56, 118, -50); bk.quadraticCurveTo(96, -48, 80, -54); bk.closePath();
    cel(ctx, bk, C.butterD, '#e3a92c', -2, -2, 4);
    eye(ctx, 40, -80, 21, 27, '#c98a2c', o.eye || 'normal', 1, [0.5, 0.2]);
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(14, -112); ctx.lineTo(64, -104); ctx.stroke(); ctx.restore();
    // feet
    for (const fx of [-20, 30]) cel(ctx, rrP(fx - 8, 125, 16, 30, 6), C.butterD, '#e3a92c', -1, -1, 3.5);
    ctx.restore();
  }
  function chain(ctx, x0, y0, x1, y1) {
    const n = Math.max(3, Math.round(Math.hypot(x1 - x0, y1 - y0) / 30));
    for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = H.lerp(x0, x1, u), y = H.lerp(y0, y1, u) + Math.sin(u * Math.PI) * 18, a = Math.atan2(y1 - y0, x1 - x0);
      ctx.save(); ctx.translate(x, y); ctx.rotate(a + (i % 2 ? Math.PI / 2 : 0)); ctx.strokeStyle = C.plum; ctx.lineWidth = 11; ctx.stroke(ellP(0, 0, 18, 10)); ctx.strokeStyle = '#b8bfcc'; ctx.lineWidth = 5; ctx.stroke(ellP(0, 0, 18, 10)); ctx.restore(); }
  }
  function column(ctx, x, y, s, night) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const b = H.rgba(H.mix('#f3e6d4', '#a9a3bf', night)), sh = H.rgba(H.mix('#d9c6ad', '#8a84a3', night));
    cel(ctx, rrP(-70, -420, 140, 420, 8), b, sh, -6, -6, 4.5);
    ctx.save(); ctx.strokeStyle = sh; ctx.lineWidth = 5; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 26, -400); ctx.lineTo(i * 26, -20); ctx.stroke(); } ctx.restore();
    cel(ctx, rrP(-100, -460, 200, 50, 12), b, sh, -4, -4, 4.5); cel(ctx, rrP(-95, -24, 190, 34, 10), b, sh, -4, -4, 4.5);
    ctx.restore();
  }

  // ---------- characters ----------
  const DON = { skin: '#ffe0c9', skinS: '#f0bea0', hair: '#5b3a8a', hairS: '#432a6a', top: '#bfe6ff', topS: '#93c9ee', iris: '#7d5bd6', legs: '#5a5f86', legsS: '#444868' };
  const PAT = { skin: '#f1c9a5', skinS: '#d9a77f', hair: '#2f2a2a', hairS: '#1d1919', top: '#c9efd9', topS: '#93d4b0', iris: '#4e9a6e', legs: '#6b5a7a', legsS: '#54466a' };
  const PRO = { skin: '#f2cfae', skinS: '#d8ac87', hair: '#5e4334', hairS: '#45302506', top: '#f4efe6', topS: '#d8cfc0', iris: '#5d6f8a', legs: '#c4a77f', legsS: '#a68b63' };
  PRO.hairS = '#45302a';

  // ---------- honeycomb for the cell scene ----------
  const HR = 84, HDX = HR * Math.sqrt(3), HDY = HR * 1.5;
  const GRID = []; for (let r = 0; r < 8; r++) for (let c = 0; c < 6; c++) { const x = 540 + (c - 2.75) * HDX + (r & 1 ? HDX / 2 : 0), y = 760 + r * HDY; if (x > 70 && x < 1010) GRID.push({ r, c, x, y, left: x < 540 }); }

  const sceneT = [0, P_[1].s - 0.25, P_[4].s - 0.2, P_[5].s - 0.2, P_[10].s - 0.2, P_[12].s - 0.2, P_[15].s - 0.2];
  const scenes = [
    // 0: hook — full frame at t = 0
    { s: 0, draw(ctx, t) {
      plusBg(ctx, t, '#d3f3e6', '#ffffff', '#a9e3c9', 3);
      const tw = w(0, 'two') - 0.15, lv = w(0, 'liver') - 0.15, bk = w(0, 'back') - 0.15;
      const slide = seg(t, lv, lv + 0.45), sp = Math.sin(t * 2.6) * 6;
      const offA = 1 - 0.75 * seg(t, lv + 0.2, bk);
      const [sx, sy] = squash(t, lv, 0.12);
      if (t > lv && t < lv + 0.6) speedLines(ctx, 540, 1040, t, 22, 420, 'rgba(255,255,255,0.7)');
      liverMascot(ctx, 540 + 40 * slide, 1040 + sp, 1.42, { part: t < lv ? 'full' : 'split', off: [-260 * slide, 70 * slide, -0.2 * slide, offA], ghost: t > bk ? H.clamp((t - bk) / 0.25) * 0.9 : 0, sq: [sx, sy],
        L: t < tw ? 'normal' : t < lv ? 'shock' : t < bk ? 'swirl' : 'star', mouth: t < tw ? 'smile' : t < bk ? 'O' : 'smile', look: [-0.6, -0.2] });
      // cut line + scissors (visible from frame 0)
      if (t < lv) { ctx.save(); ctx.setLineDash([26, 18]); ctx.lineDashOffset = -t * 60; ctx.lineCap = 'round'; ctx.strokeStyle = C.plum; ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(540 + CUTX * 1.42, 740); ctx.lineTo(540 + CUTX * 1.42, 1320); ctx.stroke(); ctx.strokeStyle = C.white; ctx.lineWidth = 7; ctx.stroke(); ctx.restore();
        scissors(ctx, 540 + CUTX * 1.42, 690 + seg(t, tw, lv) * 380, 1.15, 0.22 + 0.2 * Math.abs(Math.sin(t * 9))); }
      if (t > tw) numPop(ctx, '2/3', 280, 1500, 150, t, tw, { line: C.pinkD, rot: -0.08 });
      if (t > bk) { cycleArrows(ctx, 370, 1030, 150, t, H.clamp((t - bk) / 0.2)); burst(ctx, 330, 1030, t, bk, 230); }
      if (t > tw && t < lv + 0.3) sweat(ctx, 860, 860, 1.4, 0.3);
      // hook text: full size, full opacity from frame 0
      ctx.save(); ctx.translate(540, 330); ctx.rotate(Math.sin(t * 3) * 0.015); fitText(ctx, 'IT GROWS BACK!?', 0, 0, 132, 990, { fill: C.white, line: C.pinkD, outer: C.plum, ow: 0.1, lw: 0.17 }); ctx.restore();
      twinkles(ctx, W, HH, t, 11, 8, (x, y) => y > 600 && y < 1450);
    } },
    // 1: cells rest -> lose a chunk -> wake + split
    { s: sceneT[1], draw(ctx, t) {
      tissueBg(ctx, t);
      const ce = w(1, 'cells') - 0.15, rs = w(1, 'rest') - 0.15, lo = w(2, 'lose') - 0.15, ch = w(2, 'chunk') - 0.15, wk = w(3, 'wake') - 0.15, spl = w(3, 'splitting') - 0.15;
      const z = 1 + 0.06 * seg(t, sceneT[1], sceneT[1] + 2);
      ctx.save(); ctx.translate(540, 1050); ctx.scale(z, z); ctx.translate(-540, -1050);
      GRID.forEach((g, i) => {
        const ph = i * 0.7;
        let sc = [1, 1], ex = 0, ey = 0;
        if (g.left) {
          const gone = lo + 0.05 * ((g.c + g.r) % 4);
          const back = spl + (2 - Math.min(2, g.c)) * 0.28 + (g.r % 3) * 0.04;
          if (t >= gone && t < back) { const k = popOut(t, gone, 0.18); sc = [k, k]; if (k <= 0) { if (t < gone + 0.5) burst(ctx, g.x, g.y, t, gone, 70); return; } }
          if (t >= back) { const p = pop(t, back, 1.2), u = H.ease.out(H.clamp((t - back) / 0.3)); sc = [p.sx, p.sy]; ex = (1 - u) * HDX * 0.9; }
        }
        const awake = t > wk + 0.04 * (i % 5);
        const kind = !awake ? 'blink' : (t > spl && g.left ? 'happy' : 'normal');
        const mark = awake && t < wk + 0.9 && !g.left && i % 3 === 0 ? '!' : null;
        if (!g.left && t > spl) { const [a, b] = squash(t, spl + 0.07 * (i % 4), 0.18); sc = [a, b]; }
        hexCell(ctx, g.x + ex, g.y + ey, HR, sc, kind, t, ph, mark);
      });
      ctx.restore();
      if (t > rs && t < wk) { [[260, 820], [700, 1120], [420, 1400]].forEach(([x, y], i) => { const u = ((t - rs) * 0.8 + i * 0.33) % 1; kana(ctx, 'z', x + u * 60, y - u * 120, 54 + u * 30, -0.2, 1 - u * 0.2, C.lav); }); }
      if (t > lo && t < spl) { ctx.save(); ctx.setLineDash([18, 16]); ctx.lineWidth = 9; ctx.strokeStyle = C.plum; ctx.strokeRect(70, 690, 450, 1100 * Math.min(1, (t - lo) / 0.3)); ctx.restore(); }
      headline(ctx, t, [['LIVER CELLS', ce, 116, C.pinkD], ['SLEEPING...', rs, 116, C.lavD], ['CHUNK GONE!', lo, 116, C.red], ['WAKE UP!', wk, 120, C.butterS], ['SPLIT! x2', spl, 124, C.mintD]], 330);
      if (t > spl) { [0, 1, 2].forEach((i) => numPop(ctx, 'x2', 200 + i * 190, 1690 - i * 30, 84, t, spl + i * 0.28, { line: C.mintD, rot: -0.1 + i * 0.1 })); }
    } },
    // 2: months -> full size
    { s: sceneT[2], draw(ctx, t) {
      bg(ctx, W, HH, t, { base: '#fff4c4', dot: '#ffe58a', acc: '#ffd1dc', kind: 'stars' }, 21);
      const mo = w(4, 'months') - 0.15, fu = w(4, 'full') - 0.15;
      const g = H.lerp(1, 1.52, H.ease.inOut(H.clamp((t - P_[4].s) / (fu - P_[4].s + 0.05))));
      const gx = H.lerp(0, -CC[0] + 20, H.clamp((g - 1) / 0.52));
      liverMascot(ctx, 540, 1040 + bob(t, 0, 6), 1.35, { part: 'chunk', grow: [g, g, gx, -CC[1] * (g - 1) / 0.52 * 0.35], ghost: 0.95, L: t > fu ? 'star' : 'normal', mouth: t > fu ? 'smile' : 'o', look: [-0.3, -0.4] });
      calendar(ctx, 840, 650, 1.0, t, mo, 'MONTHS');
      const pct = Math.round(H.lerp(33, 100, H.clamp((g - 1) / 0.52)));
      meter(ctx, 540, 1520, 860, pct / 100, t, null, true);
      kText(ctx, pct + '%', 540, 1700, 120, { fill: C.white, line: C.mintD, outer: C.plum, ow: 0.08, lw: 0.16 });
      headline(ctx, t, [['REGROWING...', sceneT[2] + 0.1, 116, C.mintD], ['FULL SIZE!', fu, 132, C.pinkD]], 330);
      if (t > fu) { confetti(ctx, t, fu, 540, 900, 34, 41); burst(ctx, 540, 1040, t, fu, 360); }
    } },
    // 3: it cheats
    { s: sceneT[3], draw(ctx, t) {
      bg(ctx, W, HH, t, { base: '#e7e2ff', dot: '#d3cbff', acc: '#ffd1dc', kind: 'hearts' }, 31);
      const chT = w(5, 'cheats') - 0.15, nv = w(6, 'never') - 0.15, ms = w(6, 'missing') - 0.15, sw = w(7, 'swells') - 0.15, ex = w(8, 'exact') - 0.15, nd = w(8, 'needs') - 0.15, st = w(9, 'stop') - 0.15;
      const gu = H.ease.inOut(H.clamp((t - sw) / (nd - sw)));
      const [sqx, sqy] = t > st ? squash(t, st, 0.15) : [1, 1];
      liverMascot(ctx, 540, 1010 + bob(t, 0, 5), 1.3, { part: 'chunk', ghost: 0.95, grow: [H.lerp(1, 2.05, gu), H.lerp(1, 1.62, gu), H.lerp(0, -CC[0] + 25, gu), H.lerp(0, -CC[1] - 10, gu)], sq: [sqx, sqy],
        L: t < nv ? 'happy' : t < sw ? 'normal' : t < st ? 'normal' : 'happy', R: t < nv ? 'squeeze' : undefined, mouth: t < nv ? 'w' : t < st ? 'smile' : 'smile', look: [-0.5, 0] });
      if (t > chT && t < nv + 0.4) sweat(ctx, 860, 830, 1.3, 0.3);
      if (t > nv && t < sw + 0.2) { bigX(ctx, 540 - 150 * 1.3, 1010, 1.15, t, ms); stampTag(ctx, 'MISSING PIECE', 330, 1300, 50, t, nv, C.pink, -0.06); }
      label(ctx, 'ORIGINAL SHAPE', 540, 700, 46, t, chT + 0.3, C.white, sw);
      if (t > sw) { meter(ctx, 540, 1520, 860, H.lerp(0.33, 1, gu), t, null, true); stampTag(ctx, 'BODY NEEDS', 840, 1420, 44, t, ex, C.butter, 0.04); }
      if (t > ex && t < ex + 0.6) burst(ctx, 960, 1520, t, ex, 120);
      stopSign(ctx, 880, 1180, 0.9, t, st);
      headline(ctx, t, [['BUT IT CHEATS', sceneT[3] + 0.1, 120, C.pinkD], ['NO NEW PIECE', nv, 120, C.red], ['IT SWELLS UP', sw, 124, C.lavD], ['JUST RIGHT', ex, 128, C.mintD]], 330);
    } },
    // 4: donor + patient
    { s: sceneT[4], draw(ctx, t) {
      bg(ctx, W, HH, t, { base: '#ffe6d6', dot: '#ffd1b8', acc: '#cfeede', kind: 'clouds' }, 41);
      const dn = w(10, 'donor') - 0.15, gv = w(10, 'give') - 0.15, pt = w(10, 'part') - 0.15, bo = w(11, 'both') - 0.15, fs = w(11, 'fullsize') - 0.15;
      const fly = H.clamp((t - gv) / (pt - gv + 0.35));
      const grow = H.ease.inOut(H.clamp((t - bo) / (fs - bo + 0.1)));
      person(ctx, 290, 1640, 1.0, { ...DON, style: 'bob', collar: true }, { t, L: t > bo ? 'happy' : 'normal', mouth: t > bo ? 'smile' : 'smile', aL: 0.4, aR: t > gv && t < pt + 0.5 ? -1.9 : -0.4 });
      person(ctx, 790, 1640, 1.0, { ...PAT, style: 'slick' }, { t, L: t > bo ? 'happy' : t > pt ? 'star' : 'normal', mouth: t > pt ? 'smile' : 'o', aL: t > pt && t < bo ? 1.9 : 0.4, aR: -0.4 });
      // badges
      const gs = H.lerp(1, 1.55, grow);
      badge(ctx, 290, 860, 190, [290, 1150], () => { ctx.fillStyle = '#fff8f0'; ctx.fillRect(0, 600, 600, 600);
        if (t < gv) liverMascot(ctx, 290, 870, 0.5, { part: 'full', faceK: 0.9 });
        else liverMascot(ctx, 290 - 90 * gs * 0.5, 885, 0.5, { part: 'chunk', grow: [gs, gs, -CC[0] * (gs - 1) * 0.6, -CC[1] * (gs - 1) * 0.4], ghost: 0.7, faceK: 0.9, L: t > bo ? 'happy' : 'normal' }); });
      badge(ctx, 790, 860, 190, [790, 1150], () => { ctx.fillStyle = '#f2fff6'; ctx.fillRect(500, 600, 600, 600);
        if (t > pt + 0.3) { ctx.save(); ctx.translate(790, 880); ctx.scale(0.5, 0.5); ghostLiver(ctx, 0.7); ctx.translate(150 * (1 - gs * 0.55), 0); ctx.scale(gs * 0.8 + 0.2, gs * 0.75 + 0.25); liverBody(ctx, 'left'); ctx.restore(); }
        else { kText(ctx, '?', 790, 900, 150, { fill: C.butter, line: C.pinkD, outer: C.plum, lw: 0.2 }); } });
      if (t > gv && t < pt + 0.45) { const pts = bez([380, 820], [480, 560], [620, 560], [720, 820]); dotted(ctx, pts, H.clamp(fly * 1.4), C.pinkD, 7, 24, 1);
        const [fx, fy] = along(pts, plen(pts) * H.ease.inOut(fly)); ctx.save(); ctx.translate(fx, fy); ctx.rotate(fly * 0.6); ctx.scale(0.42, 0.42); ctx.translate(150, 0); liverBody(ctx, 'left'); ctx.restore(); }
      label(ctx, 'DONOR', 290, 1230, 52, t, dn, C.sky);
      label(ctx, 'PATIENT', 790, 1230, 52, t, dn + 0.35, C.mint);
      headline(ctx, t, [['LIVING DONOR', sceneT[4] + 0.1, 120, C.skyD], ['2 FULL LIVERS', fs, 124, C.pinkD]], 330);
      if (t > bo) { burst(ctx, 290, 860, t, bo, 230); burst(ctx, 790, 860, t, bo + 0.1, 230); }
      if (t > fs) confetti(ctx, t, fs, 540, 700, 28, 51);
    } },
    // 5: Prometheus myth (muted dusk)
    { s: sceneT[5], draw(ctx, t) {
      const gr = w(12, 'greeks') - 0.15, ea = w(12, 'eagle') - 0.15, pr = w(13, 'prometheuss') - 0.15, dy = w(13, 'day') - 0.15, gw = w(14, 'grew') - 0.15, nt = w(14, 'night') - 0.15;
      const night = H.clamp((t - (nt - 0.3)) / 0.5);
      duskBg(ctx, t, night);
      column(ctx, 140, 1260, 0.8, night);
      // cliff rock
      const rock = roundPoly([[260, 1760], [300, 1050], [470, 930], [700, 960], [860, 1080], [900, 1760]], 40);
      cel(ctx, rock, H.rgba(H.mix('#b39a84', '#6c6585', night)), H.rgba(H.mix('#93796a', '#57506f', night)), -12, -12, 5);
      person(ctx, 560, 1640, 1.0, { ...PRO, style: 'wave', stache: true }, { t, L: t > nt ? 'normal' : t > dy ? 'squeeze' : 'normal', mouth: t > nt ? 'smile' : t > dy ? 'wobble' : 'flat', aL: 2.2, aR: -2.2, look: [0.4, -0.5] });
      chain(ctx, 390, 1260, 300, 1150); chain(ctx, 730, 1260, 820, 1150);
      eagle(ctx, 860, 1010, 0.95, t, { flip: -1, flap: t > ea && t < ea + 0.6, eye: t > dy && t < nt ? 'happy' : 'normal' });
      // the liver badge (day: shrinks, night: regrows)
      const shrink = H.ease.inOut(H.clamp((t - dy) / 0.6)), regrow = H.ease.out(H.clamp((t - gw) / (nt - gw + 0.3)));
      const k = 1 - 0.55 * shrink + 0.55 * regrow;
      badge(ctx, 540, 720, 165, [560, 960], () => { ctx.fillStyle = H.rgba(H.mix('#fff4ea', '#e6e4f5', night)); ctx.fillRect(300, 500, 500, 500);
        ctx.save(); ctx.translate(540, 730); ctx.scale(0.42, 0.42); ghostLiver(ctx, 0.6); ctx.scale(k, k); liverBody(ctx, 'full'); ctx.restore(); });
      if (t > gw) burst(ctx, 540, 720, t, nt, 200);
      sunMoon(ctx, t < nt ? 870 : 870, 700, t < nt ? 'sun' : 'moon', t, t < nt ? dy : nt);
      if (t > dy && t < nt) label(ctx, 'EVERY DAY', 540, 1820 - 80, 50, t, dy, C.butter);
      if (t > nt) label(ctx, 'EVERY NIGHT', 540, 1740, 50, t, nt, C.lav);
      if (t < dy) label(ctx, 'PROMETHEUS', 540, 1740, 50, t, pr, C.white);
      label(ctx, 'EAGLE', 900, 860 - 0, 40, t, ea, C.white, dy - 0.1);
      headline(ctx, t, [['GREEK MYTH', gr, 128, '#9b6f5a']], 330);
    } },
    // 6: end — loop to hook
    { s: sceneT[6], draw(ctx, t) {
      plusBg(ctx, t, '#d3f3e6', '#ffffff', '#a9e3c9', 3);
      const kn = w(15, 'know') - 0.15, lu = w(15, 'or') - 0.15, gs = w(15, 'guess') - 0.15;
      liverMascot(ctx, 540, 1060 + bob(t, 0, 7), 1.35, { part: 'full', L: t > gs ? 'star' : 'normal', mouth: t > gs ? 'smile' : 'o', look: [0, -0.6] });
      qmark(ctx, 170, 760, 150, t, kn, 0); qmark(ctx, 920, 1450, 130, t, kn + 0.15, 1.5);
      headline(ctx, t, [['THEY KNEW?', sceneT[6] + 0.05, 140, C.pinkD], ['OR LUCK?', lu, 140, C.lavD]], 330);
      stampTag(ctx, 'COMMENT!', 540, 1560, 64, t, gs, C.butter, -0.04);
      if (t > gs) confetti(ctx, t, gs, 540, 900, 30, 61);
    } },
  ];
  const CUTS = [
    { t: scenes[1].s, kind: 'zoom', cx: 540 + CC[0] * 1.42, cy: 1040 + CC[1] * 1.42 },
    { t: scenes[2].s, kind: 'whip' }, { t: scenes[3].s, kind: 'star' }, { t: scenes[4].s, kind: 'whip' }, { t: scenes[5].s, kind: 'heart' }, { t: scenes[6].s, kind: 'star' },
  ];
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
  function zoomIris(ctx, u, c, drawA, drawB) {
    const e = H.ease.in(u);
    ctx.save(); ctx.translate(c.cx, c.cy); ctx.scale(1 + e * 2.5, 1 + e * 2.5); ctx.translate(-c.cx, -c.cy); drawA(); ctx.restore();
    const R = 2100 * u * u + 4, p = ellP(c.cx, c.cy, R, R);
    ctx.save(); ctx.clip(p); drawB(); ctx.restore();
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 30; ctx.stroke(p); ctx.strokeStyle = C.pink; ctx.lineWidth = 20; ctx.stroke(p); ctx.restore();
    speedLines(ctx, c.cx, c.cy, u * 3, 24, R + 30);
  }
  function explainer(ctx, W_, H_, t0) {
    const t = q15(t0);
    let i = 0; for (let j = 0; j < CUTS.length; j++) if (t >= CUTS[j].t - CUTW / 2) i = j + 1;
    const c = CUTS[i - 1];
    if (c && t < c.t + CUTW / 2) {
      const u = (t - (c.t - CUTW / 2)) / CUTW;
      if (c.kind === 'whip') whip(ctx, u, () => scenes[i - 1].draw(ctx, t), () => scenes[i].draw(ctx, t));
      else if (c.kind === 'zoom') zoomIris(ctx, u, c, () => scenes[i - 1].draw(ctx, t), () => scenes[i].draw(ctx, t));
      else { scenes[i - 1].draw(ctx, t); wipe(ctx, W_, H_, u, c.kind, 540, 1050, () => scenes[i].draw(ctx, t)); }
    } else scenes[i].draw(ctx, t);
  }
  function thumbnail(ctx) { scenes[0].draw(ctx, 0.0); }
  function scoreSound(k) {
    const pop_ = (at, f = 700, g = 0.6, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const big_ = (at, f = 'E6') => { k.play('ding', at, { f, gain: 0.35 }); pop_(at, 900, 0.8, 0, false); };
    CUTS.forEach((c) => { if (c.kind === 'whip') k.play('whoosh', c.t - 0.2, { dur: 0.4, gain: 0.3 }); else { k.noise(c.t - 0.2, { dur: 0.38, color: 'pink', filter: 'bandpass', f: [[0, 500], [0.38, 2400]], q: 0.9, gain: 0.24, a: 0.07 }); k.play('sparkle', c.t, { n: 4, gain: 0.32 }); } });
    // hook
    pop_(0.04, 650, 0.6, 0, false);
    for (let i = 0; i < 5; i++) k.play('tick', w(0, 'two') - 0.15 + i * 0.12, { gain: 0.3, minor: true });
    big_(w(0, 'two') - 0.12, 'C6');
    k.play('whoosh', w(0, 'liver') - 0.15, { dur: 0.5, gain: 0.35 }); k.play('error', w(0, 'liver') - 0.05, { f: 'C4', gain: 0.18 });
    k.play('sparkle', w(0, 'back') - 0.15, { n: 6, gain: 0.45 });
    // cells
    pop_(w(1, 'cells') - 0.15, 700, 0.5, 0, false);
    k.tone(w(1, 'rest') - 0.15, { f: [[0, 500], [0.6, 300]], type: 'sine', dur: 0.6, gain: 0.08 });
    for (let i = 0; i < 6; i++) pop_(w(2, 'lose') - 0.15 + i * 0.05, 400 + i * 30, 0.4);
    k.play('error', w(2, 'chunk') - 0.15, { f: 'A3', gain: 0.18 });
    k.play('ding', w(3, 'wake') - 0.15, { f: 'A5', gain: 0.25 });
    for (let i = 0; i < 12; i++) pop_(w(3, 'splitting') - 0.15 + i * 0.07, 600 + (i % 4) * 120, 0.45);
    // months
    k.tone(P_[4].s, { f: [[0, 300], [1.6, 900]], type: 'triangle', dur: 1.6, gain: 0.08 });
    k.play('swish', w(4, 'months') - 0.15, { gain: 0.3 });
    k.play('success', w(4, 'full') - 0.1, { f: 'C6', gain: 0.45 }); k.play('sparkle', w(4, 'full'), { n: 6, gain: 0.45 });
    // cheat
    k.play('error', w(5, 'cheats') - 0.15, { f: 'E4', gain: 0.18 });
    k.play('stamp', w(6, 'never') - 0.1, { gain: 0.4 }); k.play('glitch', w(6, 'missing') - 0.15, { gain: 0.25 });
    k.tone(w(7, 'swells') - 0.15, { f: [[0, 250], [1.4, 700]], type: 'sine', dur: 1.4, gain: 0.1 });
    big_(w(8, 'exact') - 0.1, 'E6');
    k.play('stamp', w(9, 'stop') - 0.12, { gain: 0.5 });
    // donor
    pop_(w(10, 'donor') - 0.15, 700, 0.5, 0, false); pop_(w(10, 'donor') + 0.2, 800, 0.5, 0, false);
    k.play('swish', w(10, 'give') - 0.15, { gain: 0.35 }); pop_(w(10, 'part') + 0.2, 900, 0.6, 0, false);
    k.play('sparkle', w(11, 'both') - 0.15, { n: 6, gain: 0.45 });
    k.play('success', w(11, 'fullsize') - 0.1, { f: 'C6', gain: 0.45 });
    // myth
    k.play('ding', w(12, 'greeks') - 0.15, { f: 'D5', gain: 0.22 });
    k.play('whoosh', w(12, 'eagle') - 0.15, { dur: 0.5, gain: 0.25 });
    pop_(w(13, 'prometheuss') - 0.15, 600, 0.5, 0, false);
    k.tone(w(13, 'day') - 0.15, { f: [[0, 700], [0.6, 300]], type: 'triangle', dur: 0.6, gain: 0.1 });
    k.tone(w(14, 'grew') - 0.15, { f: [[0, 300], [0.8, 900]], type: 'triangle', dur: 0.8, gain: 0.1 }); k.play('sparkle', w(14, 'night') - 0.1, { n: 6, gain: 0.45 });
    // end
    pop_(w(15, 'know') - 0.15, 700, 0.6, 0, false); pop_(w(15, 'lucky') - 0.15, 800, 0.6, 0, false);
    k.play('success', w(15, 'guess') - 0.1, { f: 'C6', gain: 0.5 }); k.play('sparkle', w(15, 'guess'), { n: 8, gain: 0.6 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
