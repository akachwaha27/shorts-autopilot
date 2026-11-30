// ===== Kawaii Anime (serious muted Himalayan palette: slate blue, violet dusk, snow, yak brown, maroon wool), vertical: "Kargil 1999: why a lost yak exposed a war" =====
(function () {
  // ---------- Kawaii anime: flat 2D chibi illustration, soft plum outlines, one cel-shadow tone, glossy anime eyes ----------
  // make sure the kana subset of Zen Maru Gothic is fetched before the first frame (H.loadFonts reads FONT_SAMPLE)
  window.FONT_SAMPLE = (window.FONT_SAMPLE || "") + "";
  const TAU = Math.PI * 2;
  const C = {
    plum: '#2e3350', dark: '#1f2238',
    pink: '#ffbfd2', pinkS: '#f597b7', pinkD: '#ff6f9c',
    mint: '#bff0dc', mintS: '#86d6b9', mintD: '#3fb98e',
    butter: '#fff0a6', butterS: '#f5d06a', butterD: '#ffd84d',
    lav: '#ded2ff', lavS: '#b7a2f2', lavD: '#8f74e6',
    sky: '#c6e7ff', skyS: '#8cc6f2', skyD: '#5aa9ea',
    cream: '#fffaf4', creamS: '#e4d8f6',
    peach: '#ffe2cf', peachS: '#f2b996', brown: '#dca07a', brownS: '#b97b5a',
    red: '#ff6b8a', white: '#ffffff',
  };
  const TH = {
    hall: { base: '#e3e9f5', dot: '#d3dcef', acc: '#fbe7c6', kind: 'dots' },
    lab: { base: '#efe9ff', dot: '#e2d8ff', acc: '#ffe1b8', kind: 'stars' },
    sage: { base: '#e4f2e6', dot: '#d0e8d4', acc: '#fff0b8', kind: 'clouds' },
    peach: { base: '#fff0e2', dot: '#ffe0c7', acc: '#c9dcff', kind: 'stars' },
  };
  const FONT = '"Fredoka"', KANA = '"Zen Maru Gothic"';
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
    if (o.shadow !== false) { ctx.shadowColor = o.shadow || 'rgba(46,51,80,0.32)'; ctx.shadowBlur = size * 0.12; ctx.shadowOffsetY = size * 0.07; }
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
  // ---------- format ----------
  const W = 1080, HH = 1920;
  const P_ = [{"s": 0.25, "e": 2.92, "text": "Why did a shepherd's lost yak expose a war?", "words": [["why", 0.25], ["did", 0.49], ["a", 0.73], ["shepherds", 0.82], ["lost", 1.54], ["yak", 1.87], ["expose", 2.11], ["a", 2.59], ["war", 2.67]]}, {"s": 3.45, "e": 5.61, "text": "Ladakh, 1999.", "words": [["ladakh", 3.45], ["1999", 4.75]]}, {"s": 5.93, "e": 8.08, "text": "Tashi Namgyal climbs after his yak", "words": [["tashi", 5.93], ["namgyal", 6.31], ["climbs", 6.82], ["after", 7.27], ["his", 7.64], ["yak", 7.86]]}, {"s": 8.17, "e": 11.18, "text": "and spots armed men digging bunkers on the peaks.", "words": [["and", 8.17], ["spots", 8.4], ["armed", 8.78], ["men", 9.15], ["digging", 9.38], ["bunkers", 9.9], ["on", 10.43], ["the", 10.58], ["peaks", 10.8]]}, {"s": 11.54, "e": 14.44, "text": "India's troops left these frozen heights every winter.", "words": [["indias", 11.54], ["troops", 11.93], ["left", 12.31], ["these", 12.57], ["frozen", 12.89], ["heights", 13.28], ["every", 13.73], ["winter", 14.05]]}, {"s": 14.85, "e": 16.84, "text": "This time, someone moved in first.", "words": [["this", 14.85], ["time", 15.14], ["someone", 15.44], ["moved", 15.96], ["in", 16.32], ["first", 16.47]]}, {"s": 17.29, "e": 19.26, "text": "India said Pakistani soldiers.", "words": [["india", 17.29], ["said", 17.67], ["pakistani", 17.97], ["soldiers", 18.65]]}, {"s": 19.64, "e": 21.96, "text": "Pakistan first said Kashmiri fighters.", "words": [["pakistan", 19.64], ["first", 20.2], ["said", 20.55], ["kashmiri", 20.83], ["fighters", 21.4]]}, {"s": 22.38, "e": 24.49, "text": "Their guns now covered the road to Leh.", "words": [["their", 22.38], ["guns", 22.72], ["now", 23.0], ["covered", 23.2], ["the", 23.68], ["road", 23.88], ["to", 24.15], ["leh", 24.29]]}, {"s": 24.97, "e": 26.73, "text": "So Indian troops climbed at night,", "words": [["so", 24.97], ["indian", 25.1], ["troops", 25.48], ["climbed", 25.85], ["at", 26.29], ["night", 26.42]]}, {"s": 27.25, "e": 28.9, "text": "nearly eighteen thousand feet up,", "words": [["nearly", 27.25], ["eighteen", 27.61], ["thousand", 28.08], ["feet", 28.55], ["up", 28.78]]}, {"s": 29.4, "e": 32.07, "text": "roping up a thousand-foot cliff on Tiger Hill.", "words": [["roping", 29.4], ["up", 29.84], ["a", 29.98], ["thousandfoot", 30.05], ["cliff", 30.92], ["on", 31.28], ["tiger", 31.42], ["hill", 31.78]]}, {"s": 32.46, "e": 35.48, "text": "By late July, Pakistan's forces pulled back.", "words": [["by", 32.46], ["late", 32.64], ["july", 32.98], ["pakistans", 33.33], ["forces", 34.1], ["pulled", 34.62], ["back", 35.14]]}, {"s": 35.87, "e": 38.24, "text": "Hundreds on both sides never came home.", "words": [["hundreds", 35.87], ["on", 36.47], ["both", 36.61], ["sides", 36.91], ["never", 37.28], ["came", 37.65], ["home", 37.95]]}, {"s": 38.6, "e": 40.37, "text": "All because of one lost yak.", "words": [["all", 38.6], ["because", 38.84], ["of", 39.41], ["one", 39.57], ["lost", 39.81], ["yak", 40.13]]}, {"s": 40.83, "e": 42.46, "text": "Would you have climbed down to tell?", "words": [["would", 40.83], ["you", 41.11], ["have", 41.28], ["climbed", 41.51], ["down", 41.9], ["to", 42.13], ["tell", 42.24]]}];
  function sky(ctx, t, cols, seed, o = {}) {
    const g = ctx.createLinearGradient(0, 0, 0, HH);
    cols.forEach((c, i) => g.addColorStop(i / (cols.length - 1), c));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    const r = H.rng(seed);
    if (o.stars) { for (let i = 0; i < 40; i++) { const x = r.range(0, W), y = r.range(0, 800), k = 0.5 + 0.5 * Math.sin(t * r.range(1.5, 3) + i); ctx.fillStyle = `rgba(255,244,220,${0.25 + 0.5 * k})`; ctx.fill(ellP(x, y, 3, 3)); } }
    ctx.save(); ctx.globalAlpha = o.cloudA || 0.22; ctx.fillStyle = o.cloud || '#ffffff';
    for (let i = 0; i < 5; i++) { const s = r.range(1.2, 2.2), x = ((r.range(0, W + 500) + t * r.range(10, 22)) % (W + 500)) - 250, y = r.range(120, o.cloudMax || 900); ctx.fill(cloudP(x, y, s)); }
    ctx.restore();
  }
  function vign(ctx, a = 0.45) { H.vignette(ctx, W, HH, a, '30,28,48'); }
  function person(ctx, x, y, s, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip || 1), s);
    const wp = o.walk == null ? null : o.walk, sw = wp == null ? 0 : Math.sin(wp * TAU);
    ctx.translate(0, wp == null ? 0 : -Math.abs(Math.cos(wp * TAU)) * 8);
    const coat = o.coat || PAL.coat, coatS = o.coatS || PAL.coatS, pants = o.pants || '#4a4f63', skin = o.skin || PAL.skin, skinS = o.skinS || PAL.skinS;
    const leg = (dx, a) => { ctx.save(); ctx.translate(dx, -160); ctx.rotate(a); cel(ctx, rrP(-24, 0, 48, 150, 20), pants, H.rgba(H.mix(pants, C.plum, 0.3)), -5, -4, 4.5); cel(ctx, rrP(-30, 128, 64, 30, 14), '#3a3036', '#2a2228', -3, -3, 4.5); ctx.restore(); };
    leg(-30, sw * 0.35); leg(30, -sw * 0.35);
    const arm = (side, a, len = 150) => { ctx.save(); ctx.translate(side * 82, -370); ctx.rotate(a); cel(ctx, rrP(-21, -10, 42, len, 20), coat, coatS, -5, -4, 4.5); cel(ctx, ellP(0, len - 2, 21, 21), skin, skinS, -3, -3, 4); ctx.restore(); };
    const arms = o.arms || 'down';
    if (arms === 'down') { arm(-1, 0.12 + sw * 0.3); arm(1, -0.12 - sw * 0.3); }
    const torso = new Path2D(); torso.moveTo(-86, -385); torso.quadraticCurveTo(0, -405, 86, -385); torso.lineTo(o.long ? 112 : 100, o.long ? -110 : -150); torso.quadraticCurveTo(0, o.long ? -92 : -134, o.long ? -112 : -100, o.long ? -110 : -150); torso.closePath();
    cel(ctx, torso, coat, coatS, -12, -8, 4.5);
    // collar / shirt / tie
    cel(ctx, roundPoly([[-36, -392], [0, -330], [36, -392]], 6), o.shirt || '#efe9dc', '#cfc7b6', -2, -2, 3.5);
    if (o.tie) cel(ctx, roundPoly([[-9, -372], [9, -372], [12, -300], [0, -284], [-12, -300]], 4), o.tie, H.rgba(H.mix(o.tie, C.plum, 0.3)), -2, -2, 3);
    if (o.buttons) for (let i = 0; i < 4; i++) cel(ctx, ellP(0, -320 + i * 42, 8, 8), PAL.gold, PAL.goldS, -1, -1, 3);
    if (arms === 'point') { arm(-1, 0.15); arm(1, -1.7, 150); }
    if (arms === 'hold') { arm(-1, -0.7, 130); arm(1, 0.7, 130); }
    if (arms === 'fold') { arm(-1, -1.2, 120); arm(1, 1.2, 120); }
    // head
    ctx.save(); ctx.translate(0, -500); ctx.rotate(o.tilt || 0);
    const hair = o.hair || PAL.hairD, hairS = o.hairS || H.rgba(H.mix(hair, '#000000', 0.25));
    if (o.hs === 'bob') cel(ctx, rrP(-118, -110, 236, 200, 100), hair, hairS, -8, -8, 4.5);
    cel(ctx, ellP(0, 10, 98, 94), skin, skinS, -10, -10, 4.5);
    if (o.hs === 'cap') {
      cel(ctx, rrP(-108, -96, 216, 70, 34), o.capCol || '#6b6458', '#544e44', -6, -6, 4.5);
      cel(ctx, ellP(30, -30, 110, 22, 0), o.capCol || '#6b6458', '#544e44', -4, -4, 4.5);
    } else if (o.hs === 'wool') { // Ladakhi wool hat with ear flaps
      cel(ctx, ellP(-92, 30, 26, 52, 0.15), o.capCol, H.rgba(H.mix(o.capCol, C.plum, 0.3)), -3, -3, 4.5);
      cel(ctx, ellP(92, 30, 26, 52, -0.15), o.capCol, H.rgba(H.mix(o.capCol, C.plum, 0.3)), -3, -3, 4.5);
      const hp = new Path2D(); hp.moveTo(-108, -20); hp.quadraticCurveTo(-110, -130, 0, -134); hp.quadraticCurveTo(110, -130, 108, -20); hp.closePath();
      cel(ctx, hp, o.capCol, H.rgba(H.mix(o.capCol, C.plum, 0.3)), -8, -8, 4.5);
      cel(ctx, rrP(-112, -40, 224, 36, 18), o.band || '#e8dcc2', '#c9b998', -3, -3, 4.5);
      cel(ctx, ellP(0, -140, 18, 18), o.band || '#e8dcc2', '#c9b998', -2, -2, 4);
    } else if (o.hs === 'crew') {
      cel(ctx, rrP(-92, -92, 184, 70, 30), hair, hairS, -6, -6, 4.5);
    } else if (o.hs === 'bob') {
      const b = new Path2D(); b.moveTo(-108, 20); b.quadraticCurveTo(-120, -110, 0, -112); b.quadraticCurveTo(120, -110, 108, 20); b.lineTo(80, -30); b.lineTo(50, 0); b.lineTo(20, -40); b.lineTo(-10, -4); b.lineTo(-40, -42); b.lineTo(-70, 2); b.lineTo(-92, -24); b.closePath();
      cel(ctx, b, hair, hairS, -6, -8, 4.5);
    } else { // slick side part
      const b = new Path2D(); b.moveTo(-104, 10); b.quadraticCurveTo(-112, -108, 10, -110); b.quadraticCurveTo(112, -104, 104, 0); b.quadraticCurveTo(60, -60, -20, -56); b.quadraticCurveTo(-70, -40, -104, 10); b.closePath();
      cel(ctx, b, hair, hairS, -6, -8, 4.5);
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, -10, 86, Math.PI * 1.2, Math.PI * 1.38); ctx.stroke(); ctx.restore();
    }
    const ey = 22, ex = 40, ik = o.eyes || 'normal';
    eye(ctx, -ex, ey, o.er || 20, (o.er || 20) * 1.3, o.iris || '#6b7fa8', ik, -1, o.look || [0, 0]);
    eye(ctx, ex, ey, o.er || 20, (o.er || 20) * 1.3, o.iris || '#6b7fa8', ik, 1, o.look || [0, 0]);
    // brows
    ctx.save(); ctx.strokeStyle = C.dark; ctx.lineWidth = 7; ctx.lineCap = 'round';
    const bw = o.brows || 'stern';
    [-1, 1].forEach((sd) => { ctx.beginPath();
      if (bw === 'worried') { ctx.moveTo(sd * 18, -14); ctx.lineTo(sd * 62, -4); }
      else if (bw === 'smug') { ctx.moveTo(sd * 20, -10); ctx.quadraticCurveTo(sd * 42, -24, sd * 64, -12); }
      else { ctx.moveTo(sd * 18, -6); ctx.lineTo(sd * 62, -16); }
      ctx.stroke(); });
    ctx.restore();
    if (o.stache === 'walrus') {
      const m = new Path2D(); m.moveTo(0, 58); m.bezierCurveTo(-30, 46, -70, 52, -78, 84); m.bezierCurveTo(-50, 74, -24, 80, 0, 72); m.bezierCurveTo(24, 80, 50, 74, 78, 84); m.bezierCurveTo(70, 52, 30, 46, 0, 58); m.closePath();
      cel(ctx, m, '#eeeae2', '#c9c3b8', -3, -3, 4);
    } else mouth(ctx, 0, 70, 10, o.mouth || 'flat');
    ctx.restore();
    ctx.restore();
  }
  // a figure seen from behind in a long dark coat (never a face), origin at the feet
  function speedLines(ctx, cx, cy, t, n = 28, col = '#fff4dc', r0 = 380, alpha = 0.45) {
    const r = H.rng(Math.floor(t * 15) + 5);
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.globalAlpha = alpha;
    for (let i = 0; i < n; i++) { const a = i / n * TAU + r() * 0.15, a0 = r0 + r() * 120, len = 140 + r() * 260; ctx.lineWidth = 3 + r() * 6; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * a0, cy + Math.sin(a) * a0); ctx.lineTo(cx + Math.cos(a) * (a0 + len), cy + Math.sin(a) * (a0 + len)); ctx.stroke(); }
    ctx.restore();
  }
  function stamp(ctx, str, x, y, size, t, t0, col = PAL.brick, rot = -0.12) {
    const u = t - t0; if (u < 0) return;
    const s = u < 0.12 ? 2.2 - (u / 0.12) * 1.2 : 1 + Math.exp(-14 * (u - 0.12)) * Math.sin(30 * (u - 0.12)) * 0.06;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.font = `700 ${size}px ${FONT}`; const tw = ctx.measureText(str).width + size * 0.7, th = size * 1.3;
    ctx.fillStyle = 'rgba(255,248,236,0.88)'; ctx.fill(rrP(-tw / 2, -th / 2, tw, th, 18));
    ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.stroke(rrP(-tw / 2, -th / 2, tw, th, 18));
    ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(str, 0, 4);
    ctx.restore();
  }
  function ground(ctx, y, col, colS) { ctx.fillStyle = col; ctx.fillRect(0, y, W, HH - y); ctx.fillStyle = colS; ctx.fillRect(0, y, W, 14); }
  // ---------- serious palette: dusk grey-blue, sand, khaki, lamp amber, earth (no neon) ----------
  const PAL = {
    coat: '#8a7d5c', coatS: '#6e6347', hairD: '#3a2f2a', skin: '#f6dcc6', skinS: '#dfb79c',
    paper: '#efe6cf', paperS: '#d3c6a6', brick: '#a5523f', brickS: '#7e3c2f',
    wood: '#7a553d', woodS: '#5c3f2d', woodL: '#9b7055', gold: '#d8b25a', goldS: '#ad8a3c',
    pine: '#4f5f4a', pineS: '#3c4a38', pineL: '#6b7d62', steel: '#5f7186', steelS: '#4a596b', steelL: '#8698ad',
    leather: '#7a5638', leatherS: '#5a3e28', metal: '#b9bdc4', metalS: '#8e939c', lamp: '#f2cf86',
    grey: '#7d8079', greyS: '#63665f', ink: '#2e3350', sea: '#5d7891', seaS: '#4a627a', seaD: '#34465a',
    sand: '#d9c39a', sandS: '#bfa67b', land: '#cdbb92', landS: '#b29f76', water: '#9db4c4',
  };
  const TXT = { fill: '#fff4dc', line: '#6a4a36' };
  const big = (ctx, s, x, y, size, t, t0, o = {}) => kWord(ctx, s, x, y, size, t, t0, 0.03, { outer: C.plum, ow: 0.1, lw: 0.17, track: size * 0.04, fill: TXT.fill, line: TXT.line, ...o });
  const still = (ctx, s, x, y, size, o = {}) => kText(ctx, s, x, y, size, { outer: C.plum, ow: 0.1, lw: 0.17, fill: TXT.fill, line: TXT.line, ...o });
  const label = (ctx, s, x, y, size, t, t0, fill = PAL.paper) => { const p = pop(t, t0); if (p.s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p.sx, p.sy); tag(ctx, 0, 0, s, fill, 1, size); ctx.restore(); };
  const numPop = (ctx, str, x, y, size, t, t0, o = {}) => { const n = pop(t, t0, 1.2); if (n.s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(n.sx, n.sy); kText(ctx, str, 0, 0, size, { fill: o.fill || TXT.fill, line: o.line || TXT.line, outer: C.plum, ow: 0.08, lw: 0.16 }); ctx.restore(); };
  const grow = (t, t0, d) => H.ease.out(H.clamp((t - t0) / d));
  const w = (i, word, n = 1) => { let k = 0; const f = P_[i].words.find((x) => x[0] === word && ++k === n); if (!f) throw new Error('no word ' + word); return f[1]; };
  const DURATION = P_[P_.length - 1].e + 1.0;

  // ---------- Himalayan palette: slate blue, violet dusk, snow, yak brown, maroon wool, earth (no neon) ----------
  Object.assign(PAL, {
    snow: '#f4f6fb', snowS: '#c9d2e4', rock: '#7a7f93', rockS: '#5d6276', rockD: '#474b5c', rockL: '#9a9fb2',
    slate: '#5d6b8a', slateS: '#47536e', dusk1: '#3b4467', dusk2: '#7a6f96', dusk3: '#d9a7a0', dusk4: '#f1d3b4',
    yak: '#4a3a32', yakS: '#33281f', yakL: '#6a5446', horn: '#efe3c8', hornS: '#cbbb98', muzzle: '#b9a594',
    maroon: '#8a3b3e', maroonS: '#6a2a2e', olive: '#66704f', oliveS: '#4f5840', sandbag: '#b9a37a', sandbagS: '#9a855e',
    lamp: '#f6c76a', terrain: '#d8ccb0', terrainS: '#c3b593', loc: '#6a4a36',
  });
  const SHEP = { hs: 'wool', capCol: PAL.maroon, band: '#e6d8bb', coat: PAL.maroon, coatS: PAL.maroonS, pants: '#4e4540', shirt: '#e6d8bb', iris: '#5a4030', hair: '#221d1c', long: true, brows: 'worried', mouth: 'flat', skin: '#efcfb2', skinS: '#d4ab8c' };

  // ---------- drawing pieces ----------
  function peak(ctx, x, y, wd, h, col, colS, snow = true) {
    const p = roundPoly([[x - wd, y + h], [x - wd * 0.12, y + h * 0.04], [x, y], [x + wd * 0.1, y + h * 0.05], [x + wd, y + h]], 18);
    cel(ctx, p, col, colS, -wd * 0.12, -6, 4.5);
    if (snow) {
      const s = roundPoly([[x, y], [x + wd * 0.36, y + h * 0.36], [x + wd * 0.2, y + h * 0.3], [x + wd * 0.06, y + h * 0.42], [x - wd * 0.1, y + h * 0.3], [x - wd * 0.24, y + h * 0.4], [x - wd * 0.36, y + h * 0.36]], 10);
      cel(ctx, s, PAL.snow, PAL.snowS, -wd * 0.06, -4, 4);
    }
  }
  function snowfall(ctx, t, seed, n = 70, a = 0.85, wind = 40) {
    const r = H.rng(seed); ctx.save(); ctx.fillStyle = '#ffffff';
    for (let i = 0; i < n; i++) {
      const sp = r.range(70, 170), x0 = r.range(0, W), y0 = r.range(0, HH), sz = r.range(3, 9);
      const y = (y0 + t * sp) % (HH + 40) - 20, x = (x0 + t * wind + Math.sin(t * 1.3 + i) * 18 + W * 4) % W;
      ctx.globalAlpha = a * r.range(0.4, 1); ctx.fill(ellP(x, y, sz, sz));
    }
    ctx.restore();
  }
  // big chibi yak, origin at the feet (centre), facing right; ~560 wide at s = 1
  function yak(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip || 1), s);
    const br = Math.sin(t * 2.2) * 4, wp = o.walk;
    const leg = (dx, a) => { ctx.save(); ctx.translate(dx, -90); ctx.rotate(a); cel(ctx, rrP(-24, 0, 48, 92, 18), PAL.yakS, '#261d17', -3, -3, 4.5); cel(ctx, rrP(-27, 72, 54, 22, 10), '#2a2420', '#1d1814', -2, -2, 4); ctx.restore(); };
    const sw = wp == null ? 0 : Math.sin(wp * TAU) * 0.25;
    leg(-170, sw); leg(-90, -sw); leg(90, -sw); leg(170, sw);
    // tail tuft
    ctx.save(); ctx.translate(-250, -250); ctx.rotate(Math.sin(t * 3) * 0.2 - 0.3); cel(ctx, ellP(-20, 40, 34, 70, 0.3), PAL.yakL, PAL.yakS, -6, -6, 4.5); ctx.restore();
    // shaggy body with a fringe skirt
    const b = new Path2D(); b.moveTo(-250, -150);
    b.bezierCurveTo(-280, -330, -120, -390 - br, 20, -380 - br); b.bezierCurveTo(170, -390 - br, 260, -330, 250, -200);
    const n = 12; for (let i = 0; i <= n; i++) { const xx = 250 - i * (500 / n), yy = -70 + (i % 2 ? -24 : 18) + Math.sin(t * 2 + i) * 3; b.lineTo(xx, yy); }
    b.closePath(); cel(ctx, b, PAL.yak, PAL.yakS, -18, -14, 4.5);
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.13)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let i = 0; i < 9; i++) { const xx = -200 + i * 48; ctx.beginPath(); ctx.moveTo(xx, -300 + (i % 3) * 20); ctx.quadraticCurveTo(xx + 10, -220, xx - 4, -150 + (i % 2) * 20); ctx.stroke(); }
    ctx.restore();
    // hump highlight
    shine(ctx, -60, -340 - br, 70, 16, -0.15, 0.16);
    // head
    ctx.save(); ctx.translate(250, -250 + (o.headDy || 0)); ctx.rotate(o.tilt || 0);
    const hornL = new Path2D(); hornL.moveTo(-70, -60); hornL.bezierCurveTo(-150, -70, -160, -150, -110, -190); hornL.bezierCurveTo(-120, -140, -100, -100, -40, -90); hornL.closePath();
    const hornR = new Path2D(); hornR.moveTo(70, -60); hornR.bezierCurveTo(150, -70, 160, -150, 110, -190); hornR.bezierCurveTo(120, -140, 100, -100, 40, -90); hornR.closePath();
    cel(ctx, hornL, PAL.horn, PAL.hornS, -5, -5, 4); cel(ctx, hornR, PAL.horn, PAL.hornS, -5, -5, 4);
    cel(ctx, ellP(-112, -20, 40, 20, -0.4), PAL.yakL, PAL.yakS, -3, -3, 4); cel(ctx, ellP(112, -20, 40, 20, 0.4), PAL.yakL, PAL.yakS, -3, -3, 4);
    cel(ctx, ellP(0, 10, 112, 118), PAL.yakL, PAL.yak, -12, -12, 4.5);
    // forelock
    const f = new Path2D(); f.moveTo(-74, -86); f.quadraticCurveTo(0, -140, 74, -86); f.lineTo(50, -66); f.lineTo(26, -80); f.lineTo(0, -60); f.lineTo(-26, -80); f.lineTo(-50, -66); f.closePath();
    cel(ctx, f, PAL.yak, PAL.yakS, -4, -4, 4);
    cel(ctx, ellP(0, 84, 72, 50), PAL.muzzle, '#9c8877', -6, -6, 4.5);
    ctx.fillStyle = C.dark; ctx.fill(ellP(-26, 80, 9, 12)); ctx.fill(ellP(26, 80, 9, 12));
    const ek = o.eyes || 'normal', blink = (o.blink !== false) && ((t + 0.7) % 3.6) < 0.12;
    eye(ctx, -46, 6, 26, 33, '#9b7a55', blink ? 'blink' : ek, -1, o.look || [0.3, 0]);
    eye(ctx, 46, 6, 26, 33, '#9b7a55', blink ? 'blink' : ek, 1, o.look || [0.3, 0]);
    if (o.blush) { blush(ctx, -70, 50, 18, 10); blush(ctx, 70, 50, 18, 10); }
    if (o.mouth) mouth(ctx, 0, 118, 12, o.mouth);
    ctx.restore();
    ctx.restore();
  }
  function rockLedge(ctx, x, y, wd, h, seed) {
    const r = H.rng(seed), pts = [];
    for (let i = 0; i <= 8; i++) pts.push([x - wd / 2 + i * wd / 8, y - r.range(0, h * 0.25)]);
    pts.push([x + wd / 2 + 30, y + h], [x - wd / 2 - 30, y + h]);
    cel(ctx, roundPoly(pts, 16), PAL.rock, PAL.rockS, -14, -10, 4.5);
    const s = []; for (let i = 0; i <= 8; i++) s.push([pts[i][0], pts[i][1]]); for (let i = 8; i >= 0; i--) s.push([pts[i][0], pts[i][1] + 26 + (i % 2) * 12]);
    cel(ctx, roundPoly(s, 8), PAL.snow, PAL.snowS, -4, -4, 4);
  }
  // little silhouette figure (no face) with helmet; dig = shovel phase
  function digger(ctx, x, y, s, ph, col = '#3b3f4f') {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const k = Math.sin(ph * TAU);
    ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = 'round';
    ctx.fill(rrP(-16, -70, 32, 52, 12)); ctx.fill(rrP(-14, -22, 11, 24, 5)); ctx.fill(rrP(3, -22, 11, 24, 5));
    ctx.fill(ellP(0, -86, 17, 17)); ctx.beginPath(); ctx.ellipse(0, -92, 22, 13, 0, Math.PI, TAU); ctx.fill();
    ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(4, -56); ctx.lineTo(30, -40 + k * 14); ctx.stroke();
    ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(18, -60 + k * 10); ctx.lineTo(44, -6 + k * 10); ctx.stroke();
    ctx.fill(roundPoly([[38, -10 + k * 10], [56, -12 + k * 10], [52, 6 + k * 10], [40, 6 + k * 10]], 3));
    ctx.restore();
  }
  function sandbags(ctx, x, y, s, n = 7) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (let row = 0; row < 2; row++) for (let i = 0; i < n - row; i++) cel(ctx, ellP(-((n - 1 - row) * 22) + i * 44, -row * 26, 26, 15), PAL.sandbag, PAL.sandbagS, -3, -3, 3.5);
    ctx.restore();
  }
  function hut(ctx, x, y, s, snowy) { // stone post with a flat roof
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-130, -150, 260, 150, 18), '#8c8a86', '#6d6b67', -10, -8, 4.5);
    ctx.save(); ctx.strokeStyle = 'rgba(46,51,80,0.35)'; ctx.lineWidth = 4;
    for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) { ctx.strokeRect(-126 + i * 54 + (r % 2) * 26, -146 + r * 36, 50, 34); }
    ctx.restore();
    cel(ctx, rrP(-40, -96, 80, 22, 6), '#2c2f3e', '#22242f', -2, -2, 4);
    cel(ctx, rrP(-150, -180, 300, 38, 14), '#6e5a48', '#56463a', -4, -4, 4.5);
    if (snowy) { cel(ctx, roundPoly([[-160, -176], [-110, -214], [0, -224], [120, -212], [162, -176]], 20), PAL.snow, PAL.snowS, -6, -6, 4.5); cel(ctx, rrP(-170, -10, 340, 40, 20), PAL.snow, PAL.snowS, -4, -4, 4); }
    ctx.restore();
  }
  function climber(ctx, x, y, s, ph) { // soldier from behind on a rope: helmet, pack, arms up
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const k = Math.sin(ph * TAU);
    const arm = (side, a) => { ctx.save(); ctx.translate(side * 22, -88); ctx.rotate(a); cel(ctx, rrP(-9, -60, 18, 64, 9), PAL.olive, PAL.oliveS, -2, -2, 3.5); ctx.restore(); };
    arm(-1, 0.25 + k * 0.15); arm(1, -0.25 - k * 0.15);
    cel(ctx, rrP(-14, -30, 13, 44, 6), '#4b513c', '#3a3f2e', -2, -2, 3.5); cel(ctx, rrP(2, -30 + k * 6, 13, 44, 6), '#4b513c', '#3a3f2e', -2, -2, 3.5);
    cel(ctx, rrP(-28, -100, 56, 76, 20), PAL.olive, PAL.oliveS, -5, -5, 4);
    cel(ctx, rrP(-22, -92, 44, 52, 12), '#7d6b4c', '#5f5139', -3, -3, 3.5);
    cel(ctx, ellP(0, -112, 22, 20), '#5b6248', '#454b37', -4, -4, 4);
    ctx.restore();
  }
  function lampRow(ctx, x0, y, n, gap, t) {
    for (let i = 0; i < n; i++) {
      const x = x0 + i * gap, fl = 1 + Math.sin(t * 9 + i * 1.7) * 0.08 + Math.sin(t * 13 + i) * 0.05;
      const g = ctx.createRadialGradient(x, y - 40, 4, x, y - 40, 90); g.addColorStop(0, 'rgba(246,199,106,0.45)'); g.addColorStop(1, 'rgba(246,199,106,0)');
      ctx.fillStyle = g; ctx.fillRect(x - 90, y - 130, 180, 180);
      cel(ctx, roundPoly([[x - 34, y - 26], [x + 34, y - 26], [x + 20, y + 6], [x - 20, y + 6]], 6), PAL.gold, PAL.goldS, -3, -3, 3.5);
      ctx.save(); ctx.translate(x, y - 30); ctx.scale(fl, fl);
      const fp = new Path2D(); fp.moveTo(0, -46); fp.quadraticCurveTo(18, -14, 0, 0); fp.quadraticCurveTo(-18, -14, 0, -46); fp.closePath();
      ctx.fillStyle = '#ffdf96'; ctx.fill(fp); ctx.fillStyle = '#fff6dc'; ctx.fill(ellP(0, -12, 5, 10)); ctx.restore();
    }
  }
  function prayerFlags(ctx, x0, y0, x1, y1, t, n = 11) {
    const cols = ['#6f8fb6', '#efe6cf', '#b5574c', '#6f8d63', '#d8b25a'];
    ctx.save(); ctx.strokeStyle = '#3a3a48'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + 90, x1, y1); ctx.stroke(); ctx.restore();
    for (let i = 1; i < n; i++) {
      const u = i / n, x = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * (x0 + x1) / 2 + u * u * x1, y = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * (Math.max(y0, y1) + 90) + u * u * y1;
      const fl = Math.sin(t * 4 + i) * 0.15;
      ctx.save(); ctx.translate(x, y); ctx.rotate(fl);
      cel(ctx, rrP(-22, 2, 44, 56, 4), cols[i % 5], H.rgba(H.mix(cols[i % 5], C.plum, 0.2)), -2, -2, 3);
      ctx.restore();
    }
  }
  function moon(ctx, x, y, r) {
    const g = ctx.createRadialGradient(x, y, r * 0.6, x, y, r * 2.6); g.addColorStop(0, 'rgba(244,238,214,0.35)'); g.addColorStop(1, 'rgba(244,238,214,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
    cel(ctx, ellP(x, y, r, r), '#f3ecd6', '#d9cfae', -r * 0.15, -r * 0.15, 4);
    ctx.fillStyle = 'rgba(160,150,120,0.3)'; ctx.fill(ellP(x + r * 0.3, y + r * 0.2, r * 0.18, r * 0.15)); ctx.fill(ellP(x - r * 0.25, y - r * 0.3, r * 0.12, r * 0.1));
  }
  function exclaim(ctx, x, y, s) {
    if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, roundPoly([[-16, -90], [16, -90], [9, -10], [-9, -10]], 8), C.butterD, C.butterS, -2, -2, 4.5); cel(ctx, ellP(0, 16, 14, 14), C.butterD, C.butterS, -2, -2, 4.5);
    ctx.restore();
  }

  // ---------- map (schematic Ladakh: Srinagar - Kargil - Leh road, LoC approximate) ----------
  const mx = (lon) => 90 + (lon - 74.6) * 290, my = (lat) => 760 + (35.3 - lat) * 290;
  const LL = (a) => a.map(([lo, la]) => [mx(lo), my(la)]);
  const ROAD = LL([[74.8, 34.08], [75.3, 34.3], [75.47, 34.28], [75.75, 34.43], [76.13, 34.55], [76.5, 34.4], [76.77, 34.28], [77.2, 34.2], [77.58, 34.16]]);
  const LOC = LL([[74.3, 34.45], [75.0, 34.56], [75.5, 34.64], [75.9, 34.68], [76.3, 34.8], [76.6, 34.94], [76.9, 35.1], [77.3, 35.3]]);
  const POS = LL([[75.68, 34.56], [75.95, 34.63], [76.28, 34.73], [76.48, 34.82]]);
  const HITS = [ROAD[3], ROAD[4], ROAD[4], ROAD[5]];
  function polyline(ctx, pts, prog, col, wd, dash) {
    if (prog <= 0) return; const L = plen(pts) * prog;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); let acc = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc + l >= L) { const u = (L - acc) / l; ctx.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u); break; } ctx.lineTo(pts[i][0], pts[i][1]); acc += l; }
    ctx.stroke(); ctx.restore();
  }
  let MAPC = null;
  function mapBase(ctx, t) {
    if (!MAPC) {
      MAPC = H.layer(W, HH); const c = MAPC.getContext('2d');
      c.fillStyle = '#cbd3df'; c.fillRect(0, 0, W, HH);
      // paper sheet
      cel(c, rrP(40, 520, 1000, 900, 40), PAL.terrain, PAL.terrainS, -10, -10, 5);
      const r = H.rng(77);
      for (let i = 0; i < 34; i++) { const x = r.range(100, 990), y = r.range(600, 1380), s = r.range(0.6, 1.1); c.fillStyle = 'rgba(150,138,108,0.45)'; c.fill(roundPoly([[x - 34 * s, y + 18 * s], [x, y - 30 * s], [x + 34 * s, y + 18 * s]], 6)); c.fillStyle = 'rgba(255,255,255,0.6)'; c.fill(roundPoly([[x - 11 * s, y - 14 * s], [x, y - 30 * s], [x + 11 * s, y - 14 * s]], 3)); }
      // Indian side tint below the LoC, Pakistan side above (both neutral earth tones)
      c.save(); c.clip(rrP(40, 520, 1000, 900, 40));
      const top = new Path2D(); top.moveTo(0, 0); LOC.forEach(([x, y]) => top.lineTo(x, y)); top.lineTo(W, 0); top.closePath();
      c.fillStyle = 'rgba(120,110,150,0.16)'; c.fill(top); c.restore();
      ol(c, rrP(40, 520, 1000, 900, 40), 5);
    }
    ctx.drawImage(MAPC, 0, 0);
    polyline(ctx, LOC, 1, PAL.loc, 7, [22, 16]);
  }
  function town(ctx, x, y, name, t, t0, dx = 0, dy = -48) {
    const p = pop(t, t0); if (p.s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(p.sx, p.sy); cel(ctx, ellP(0, 0, 15, 15), PAL.paper, PAL.paperS, -2, -2, 4.5); ctx.restore();
    label(ctx, name, x + dx, y + dy, 36, t, t0);
  }

  // ---------- timing (from phrases.json) ----------
  const BEATS = [
    { id: 'hook', s: 0, e: P_[0].e, on: 'FULL FRAME at 0 s: dusk Himalayan ridge, shepherd + big-eyed yak centred, far peak with tiny bunker silhouettes, WAR ABOVE / THE CLOUDS at full size; camera already pushing; "!" over the yak on "war"' },
    { id: 'climb', s: P_[1].s, e: P_[2].e, on: 'LADAKH, 1999; shepherd climbs a snowy slope after the yak (camera tilts up), TASHI NAMGYAL tag' },
    { id: 'spot', s: P_[3].s, e: P_[3].e, on: 'shepherd peeks over a rock, shocked; round "view" shows a peak with silhouettes digging behind sandbags; ARMED MEN / BUNKERS tags' },
    { id: 'winter', s: P_[4].s, e: P_[5].e, on: 'snowstorm over an empty stone post, EVERY WINTER + POSTS LEFT EMPTY; snow clears on "this time": footprints, sandbags, silhouettes, SOMEONE MOVED IN stamp' },
    { id: 'sides', s: P_[6].s, e: P_[7].e, on: 'equal left/right split: INDIA official "PAKISTANI SOLDIERS" / PAKISTAN official "KASHMIRI FIGHTERS" (at first)' },
    { id: 'road', s: P_[8].s, e: P_[8].e, on: 'schematic map: LoC, Srinagar-Kargil-Leh road draws on, ridge positions, dotted range arcs onto the road, ROAD TO LEH' },
    { id: 'cliff', s: P_[9].s, e: P_[11].e, on: 'night cliff, moon; soldiers from behind climbing on ropes, camera tilts up; AT NIGHT, ~18,000 FT, TIGER HILL, 1,000 FT CLIFF bracket' },
    { id: 'back', s: P_[12].s, e: P_[12].e, on: 'map again: arrows back across the LoC, LATE JULY 1999, PULLED BACK' },
    { id: 'cost', s: P_[13].s, e: P_[13].e, on: 'quiet dusk ridge, prayer flags, a row of butter lamps; HUNDREDS / ON BOTH SIDES' },
    { id: 'end', s: P_[14].s, e: P_[15].e, on: 'loop to the hook ridge at sunrise: shepherd + yak, ONE LOST YAK, WOULD YOU / TELL?, COMMENT BELOW' },
  ];

  // hook / end backdrop: dusk sky, far range, the bunker peak, near ridge
  let DUSK = null;
  function duskBack(ctx, t, warm = 0) {
    if (!DUSK) {
      DUSK = H.layer(W, HH); const c = DUSK.getContext('2d');
      const g = c.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, PAL.dusk1); g.addColorStop(0.35, PAL.dusk2); g.addColorStop(0.62, PAL.dusk3); g.addColorStop(1, PAL.dusk4);
      c.fillStyle = g; c.fillRect(0, 0, W, HH);
      const r = H.rng(5); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,244,220,${r.range(0.2, 0.7)})`; c.fill(ellP(r.range(0, W), r.range(0, 600), 3, 3)); }
      peak(c, 120, 820, 330, 520, '#8a86a8', '#706c8f'); peak(c, 980, 760, 360, 600, '#8a86a8', '#706c8f');
      peak(c, 560, 640, 420, 760, PAL.rockL, PAL.rock);
      peak(c, -40, 1080, 360, 400, '#7d7a99', '#66637f'); peak(c, 1140, 1040, 380, 440, '#7d7a99', '#66637f');
    }
    ctx.drawImage(DUSK, 0, 0);
    if (warm) { ctx.save(); ctx.globalAlpha = warm; ctx.fillStyle = 'rgba(255,200,140,0.35)'; ctx.fillRect(0, 0, W, HH); ctx.restore(); }
  }
  function bunkerOnPeak(ctx, t, x, y, s) {
    sandbags(ctx, x, y, s, 6);
    digger(ctx, x - 50 * s, y - 20 * s, s * 0.9, t * 0.9); digger(ctx, x + 60 * s, y - 20 * s, s * 0.9, t * 0.9 + 0.5);
  }
  function hookFrame(ctx, t, o = {}) {
    const push = 1.0 + 0.05 * H.clamp(t / 3.2);
    ctx.save(); ctx.translate(540, 1100); ctx.scale(push, push); ctx.translate(-540, -1100);
    duskBack(ctx, t, o.warm || 0);
    if (!o.noBunker) bunkerOnPeak(ctx, t, 560, 670, 0.55);
    rockLedge(ctx, 540, 1440, 1300, 520, 11);
    yak(ctx, 650, 1470, 0.82, t, { eyes: o.yakEyes || 'normal', look: o.look || [-0.5, -0.6], tilt: -0.08, blush: o.blush, mouth: o.yakMouth });
    person(ctx, 250, 1490, 0.78, { ...SHEP, look: [0.6, -0.8], eyes: o.shepEyes || 'normal', brows: o.brows || 'worried', mouth: o.shepMouth || 'flat' });
    ctx.restore();
  }

  // ---------- scenes ----------
  const scenes = [
    // 0 HOOK: finished frame at t = 0
    { s: 0, draw(ctx, t) {
      hookFrame(ctx, t, { shepEyes: t > w(0, 'war') - 0.15 ? 'shock' : 'normal', yakEyes: t > w(0, 'war') - 0.15 ? 'shock' : 'normal' });
      exclaim(ctx, 880, 1000, pop(t, w(0, 'war') - 0.15).s);
      ctx.save(); ctx.translate(540, 300); ctx.rotate(Math.sin(t * 2) * 0.01);
      still(ctx, 'WAR ABOVE', 0, 0, 128, { fill: '#ffe2a6' }); still(ctx, 'THE CLOUDS', 0, 140, 118);
      ctx.restore();
      label(ctx, 'LOST YAK', 650, 1580, 48, t, w(0, 'yak') - 0.15, PAL.paper);
      vign(ctx, 0.32);
    } },

    // 1 CLIMB: Ladakh 1999, shepherd climbs after the yak, tilt up
    { s: P_[1].s, draw(ctx, t) {
      const lt = t - P_[1].s, cam = -H.ease.inOut(H.clamp(lt / 4.6)) * 260;
      const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#9fb1cf'); g.addColorStop(1, '#e4e2ea'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
      ctx.save(); ctx.translate(0, -cam * 0.3); peak(ctx, 260, 520, 380, 700, '#a9a6c2', '#8f8baa'); peak(ctx, 860, 440, 400, 780, '#a9a6c2', '#8f8baa'); ctx.restore();
      snowfall(ctx, t, 3, 30, 0.5, 30);
      ctx.save(); ctx.translate(0, -cam);
      // slope rising to the upper right
      const sl = roundPoly([[-60, 1900], [-60, 1500], [1140, 820], [1140, 2300], [-60, 2300]], 30); cel(ctx, sl, PAL.snow, PAL.snowS, -20, -20, 5);
      const r = H.rng(9); for (let i = 0; i < 8; i++) { const x = r.range(60, 1000), y = 1500 - x * 0.57 + r.range(40, 260); cel(ctx, ellP(x, y, r.range(30, 60), r.range(16, 26)), PAL.rock, PAL.rockS, -4, -4, 4); }
      // footprints
      for (let i = 0; i < 9; i++) { const x = 160 + i * 52, y = 1500 - x * 0.57 + 70 + (i % 2) * 18; if (x < 140 + lt * 120) { ctx.fillStyle = 'rgba(93,107,138,0.4)'; ctx.fill(ellP(x, y, 14, 7, -0.5)); } }
      const prog = H.clamp(lt / 4.6), sx = 180 + prog * 360, sy = 1500 - sx * 0.57 + 120;
      yak(ctx, 860, 1500 - 860 * 0.57 + 90, 0.5, t, { flip: -1, look: [0.5, 0.4], walk: lt * 0.4 });
      person(ctx, sx, sy, 0.62, { ...SHEP, walk: lt * 1.1, look: [0.7, -0.5], brows: 'stern', tilt: 0.06 });
      ctx.restore();
      big(ctx, 'LADAKH', 540, 330, 140, t, w(1, 'ladakh') - 0.15);
      numPop(ctx, '1999', 540, 490, 130, t, w(1, '1999') - 0.15, { fill: '#ffe2a6' });
      label(ctx, 'TASHI NAMGYAL, SHEPHERD', 540, 1560, 46, t, w(2, 'tashi') - 0.15, PAL.paper);
      vign(ctx, 0.3);
    } },

    // 2 SPOT: shepherd peeks, round view on the bunkers
    { s: P_[3].s, draw(ctx, t) {
      const lt = t - P_[3].s;
      const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#7f8db0'); g.addColorStop(1, '#cfd3e2'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
      // round "view"
      const vs = pop(t, P_[3].s - 0.05).s, vx = 560, vy = 760, R = 380 * vs;
      if (R > 2) {
        ctx.save(); const vp = ellP(vx, vy, R, R); ctx.clip(vp);
        ctx.fillStyle = '#b9c2da'; ctx.fillRect(vx - 400, vy - 400, 800, 800);
        const zz = 1 + 0.08 * H.clamp(lt / 3); ctx.translate(vx, vy); ctx.scale(zz, zz); ctx.translate(-vx, -vy);
        peak(ctx, vx, vy - 230, 460, 700, PAL.rockL, PAL.rock);
        const show = H.clamp((t - (w(3, 'armed') - 0.2)) / 0.25);
        ctx.globalAlpha = 1; sandbags(ctx, vx, vy + 30, 1.2, 6);
        if (show > 0) { ctx.save(); ctx.globalAlpha = show; digger(ctx, vx - 120, vy, 1.6, t * 1.1); digger(ctx, vx + 20, vy - 10, 1.6, t * 1.1 + 0.4); digger(ctx, vx + 150, vy + 5, 1.6, t * 1.1 + 0.7); ctx.restore(); }
        if (t > w(3, 'digging') - 0.15) { const r = H.rng(Math.floor(t * 15)); ctx.fillStyle = 'rgba(200,190,170,0.8)'; for (let i = 0; i < 8; i++) ctx.fill(ellP(vx - 80 + r.range(-80, 260), vy - 30 - r.range(0, 60), 8, 8)); }
        ctx.restore();
        ctx.save(); ctx.lineWidth = 26; ctx.strokeStyle = C.plum; ctx.stroke(ellP(vx, vy, R, R)); ctx.lineWidth = 12; ctx.strokeStyle = '#e8e2d2'; ctx.stroke(ellP(vx, vy, R, R)); ctx.restore();
      }
      // shepherd peeking over rock (bottom)
      person(ctx, 330, 1770, 0.95, { ...SHEP, eyes: 'shock', brows: 'worried', mouth: 'o', look: [0.4, -1] });
      rockLedge(ctx, 540, 1560, 1400, 500, 21);
      impactLines(ctx, 330, 1290, 150, t, w(3, 'spots') - 0.1, 10, C.plum);
      sweat(ctx, 450, 1250, 1.1);
      label(ctx, 'ARMED MEN', 300, 1200, 52, t, w(3, 'armed') - 0.15, '#f0c9cf');
      label(ctx, 'BUNKERS', 790, 1200, 52, t, w(3, 'bunkers') - 0.15, PAL.paper);
      vign(ctx, 0.3);
    } },

    // 3 WINTER: empty post in a snowstorm, then someone moved in
    { s: P_[4].s, draw(ctx, t) {
      const tm = w(5, 'this') - 0.15, k = H.smooth(tm - 0.1, tm + 0.5, t);
      const g = ctx.createLinearGradient(0, 0, 0, HH);
      g.addColorStop(0, H.rgba(H.mix('#5c6684', '#8fa3c6', k))); g.addColorStop(1, H.rgba(H.mix('#a8b0c6', '#e7e3d8', k)));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
      const lt = t - P_[4].s, z = 1 + 0.05 * H.clamp(lt / 5.3);
      ctx.save(); ctx.translate(540, 1200); ctx.scale(z, z); ctx.translate(-540, -1200);
      peak(ctx, 160, 760, 360, 600, '#9a9cb6', '#7f819c'); peak(ctx, 940, 700, 380, 660, '#9a9cb6', '#7f819c');
      peak(ctx, 540, 820, 700, 1100, PAL.rockL, PAL.rock);
      cel(ctx, roundPoly([[60, 1300], [1020, 1300], [1100, 1920], [-20, 1920]], 30), PAL.snow, PAL.snowS, -10, -10, 5);
      hut(ctx, 540, 1300, 1.25, k < 0.5);
      if (k > 0) {
        ctx.save(); ctx.globalAlpha = k;
        sandbags(ctx, 300, 1330, 1.1, 5); sandbags(ctx, 790, 1330, 1.1, 5);
        digger(ctx, 300, 1290, 1.5, t * 0.3); digger(ctx, 800, 1290, 1.5, t * 0.3 + 0.5);
        for (let i = 0; i < 8; i++) { const x = 560 + Math.sin(i * 1.4) * 40, y = 1880 - i * 70; ctx.fillStyle = 'rgba(71,83,110,0.45)'; ctx.fill(ellP(x + (i % 2 ? 24 : -24), y, 16, 9)); }
        ctx.restore();
      }
      ctx.restore();
      snowfall(ctx, t, 4, Math.round(130 * (1 - k)), 0.9, 160);
      big(ctx, 'EVERY WINTER', 540, 330, 120, t, P_[4].s - 0.05);
      label(ctx, 'INDIAN POSTS LEFT EMPTY', 540, 470, 48, t, w(4, 'left') - 0.15, PAL.paper);
      stamp(ctx, 'SOMEONE MOVED IN', 540, 1560, 74, t, w(5, 'moved') - 0.15, PAL.brick, -0.06);
      vign(ctx, 0.32);
    } },

    // 4 SIDES: equal left/right split, each side's stated claim
    { s: P_[6].s, draw(ctx, t) {
      ctx.fillStyle = '#c9cfdc'; ctx.fillRect(0, 0, W / 2, HH); ctx.fillStyle = '#d8cfbf'; ctx.fillRect(W / 2, 0, W / 2, HH);
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.28)'; const r = H.rng(31); for (let i = 0; i < 50; i++) ctx.fill(ellP(r.range(0, W), r.range(0, HH), 7, 7)); ctx.restore();
      ctx.fillStyle = C.plum; ctx.fillRect(W / 2 - 7, 0, 14, HH);
      const lt = t - P_[6].s, sl = H.ease.out(H.clamp(lt / 0.35));
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2 - 7, HH); ctx.clip();
      cel(ctx, rrP(110, 1430, 320, 240, 20), '#7a6250', '#5f4b3d', -6, -6, 4.5);
      person(ctx, 270 - (1 - sl) * 300, 1440, 0.62, { hs: 'side', coat: '#e6dcc4', coatS: '#cbbfa3', shirt: '#f3ecdc', pants: '#5a5550', brows: 'stern', mouth: t > w(6, 'said') && t < P_[6].e ? 'o' : 'flat', look: [0.6, 0], iris: '#4a3a30', hair: '#2b2a2e' });
      cel(ctx, rrP(110, 1440, 320, 230, 20), '#7a6250', '#5f4b3d', -6, -6, 4.5);
      ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(W / 2 + 7, 0, W / 2, HH); ctx.clip();
      person(ctx, 810 + (1 - sl) * 300, 1440, 0.62, { flip: -1, hs: 'side', coat: '#5d6470', coatS: '#4a505a', tie: '#3f4048', shirt: '#ece6da', pants: '#45474e', brows: 'stern', mouth: t > w(7, 'said') && t < P_[7].e ? 'o' : 'flat', look: [-0.6, 0], iris: '#4a3a30', hair: '#26242a' });
      cel(ctx, rrP(650, 1440, 320, 230, 20), '#6c6a70', '#55535a', -6, -6, 4.5);
      ctx.restore();
      label(ctx, 'INDIA', 270, 330, 60, t, P_[6].s - 0.05, PAL.paper);
      label(ctx, 'PAKISTAN', 810, 330, 60, t, P_[6].s - 0.05, PAL.paper);
      const b1 = pop(t, w(6, 'pakistani') - 0.2, 1);
      if (b1.s > 0) { bubble(ctx, 270, 690, 470, 250, [250, 900], [b1.sx, b1.sy]); ctx.save(); ctx.translate(270, 690); ctx.scale(b1.sx, b1.sy); ctx.fillStyle = C.plum; ctx.font = `700 54px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PAKISTANI', 0, -32); ctx.fillText('SOLDIERS', 0, 36); ctx.restore(); }
      const b2 = pop(t, w(7, 'kashmiri') - 0.2, 1);
      if (b2.s > 0) { bubble(ctx, 810, 690, 470, 250, [830, 900], [b2.sx, b2.sy]); ctx.save(); ctx.translate(810, 690); ctx.scale(b2.sx, b2.sy); ctx.fillStyle = C.plum; ctx.font = `700 54px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('KASHMIRI', 0, -32); ctx.fillText('FIGHTERS', 0, 36); ctx.restore(); }
      label(ctx, 'AT FIRST', 810, 900, 42, t, w(7, 'first') - 0.15, '#e9e0f5');
      vign(ctx, 0.3);
    } },

    // 5 ROAD: map, road to Leh in range
    { s: P_[8].s, draw(ctx, t) {
      const lt = t - P_[8].s, z = 1 + 0.05 * H.clamp(lt / 2.2);
      ctx.save(); ctx.translate(560, 980); ctx.scale(z, z); ctx.translate(-560, -980);
      mapBase(ctx, t);
      polyline(ctx, ROAD, 1, '#7a553d', 18); polyline(ctx, ROAD, 1, '#efe6cf', 7, [16, 14]);
      town(ctx, ROAD[0][0], ROAD[0][1], 'SRINAGAR', t, P_[8].s - 0.05, 40, 56);
      town(ctx, ROAD[4][0], ROAD[4][1], 'KARGIL', t, P_[8].s - 0.05, 30, 60);
      town(ctx, ROAD[8][0], ROAD[8][1], 'LEH', t, w(8, 'leh') - 0.15, -20, 56);
      POS.forEach(([x, y], i) => { const p = pop(t, w(8, 'guns') - 0.15 + i * 0.06); if (p.s > 0) { ctx.save(); ctx.translate(x, y); ctx.scale(p.sx, p.sy); cel(ctx, starP(0, 0, 24), PAL.brick, PAL.brickS, -2, -2, 4); ctx.restore(); } });
      const ap = grow(t, w(8, 'covered') - 0.2, 0.6);
      POS.forEach(([x, y], i) => { const [hx, hy] = HITS[i]; dotted(ctx, bez([x, y], [x + 20, y - 60], [hx + 10, hy - 80], [hx, hy - 4], 30), ap, PAL.brick, 5, 18, 0.7); });
      ctx.restore();
      label(ctx, 'LINE OF CONTROL', 300, 700, 40, t, P_[8].s - 0.05, '#e9e0f5');
      big(ctx, 'ROAD TO LEH', 540, 340, 120, t, w(8, 'road') - 0.15);
      label(ctx, 'IN RANGE', 540, 1540, 60, t, w(8, 'covered') + 0.2, '#f0c9cf');
      vign(ctx, 0.25);
    } },

    // 6 CLIFF: night climb, tilt up the cliff
    { s: P_[9].s, draw(ctx, t) {
      const lt = t - P_[9].s, dur = P_[11].e - P_[9].s, cam = H.ease.inOut(H.clamp(lt / dur)) * 1300;
      const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#1f2540'); g.addColorStop(1, '#46507a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
      const r = H.rng(61); for (let i = 0; i < 60; i++) { const k = 0.5 + 0.5 * Math.sin(t * r.range(1, 3) + i); ctx.fillStyle = `rgba(255,244,220,${0.2 + 0.6 * k})`; ctx.fill(ellP(r.range(0, W), r.range(0, HH), 2.5, 2.5)); }
      moon(ctx, 860, 520 + cam * 0.05, 80);
      ctx.save(); ctx.translate(0, cam);
      // far ridge (parallax handled by drawing before translate is fine: keep simple)
      // the cliff face: world coords from y = -1500 (top) to 1920
      const cliff = roundPoly([[120, 2100], [160, 600], [220, -300], [300, -1300], [380, -1500], [560, -1560], [700, -1460], [760, -1200], [820, -200], [900, 900], [980, 2100]], 40);
      cel(ctx, cliff, '#59607d', '#454b65', -30, -14, 5);
      ctx.save(); ctx.clip(cliff); ctx.strokeStyle = 'rgba(30,34,56,0.35)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      const rr = H.rng(62); for (let i = 0; i < 40; i++) { const x = rr.range(200, 900), y = rr.range(-1500, 2000); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + rr.range(-40, 40), y + rr.range(60, 160)); ctx.stroke(); }
      ctx.restore();
      cel(ctx, roundPoly([[380, -1500], [460, -1600], [560, -1620], [680, -1550], [700, -1460], [560, -1500]], 20), PAL.snow, PAL.snowS, -6, -6, 4.5);
      // ropes + climbers
      [430, 640].forEach((rx, j) => { ctx.save(); ctx.strokeStyle = '#d9c9a2'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(rx, 2000); ctx.quadraticCurveTo(rx + 30 * Math.sin(t + j), 300, rx + (j ? -40 : 30), -1450); ctx.stroke(); ctx.restore(); });
      for (let i = 0; i < 7; i++) { const j = i % 2, rx = j ? 640 : 430, yy = 1700 - i * 420 - lt * 26; climber(ctx, rx + (j ? -10 * (i / 7) : 6 * (i / 7)), yy, 1.15, lt * 0.8 + i * 0.37); }
      ctx.restore();
      snowfall(ctx, t, 8, 40, 0.5, -60);
      if (t > w(11, 'roping') - 0.4) speedLines(ctx, 540, 1000, t, 22, '#e8ecf6', 420, 0.18);
      label(ctx, 'AT NIGHT', 540, 330, 60, t, w(9, 'night') - 0.15, '#d9e0f5');
      numPop(ctx, '~18,000 FT', 540, 520, 130, t, w(10, 'eighteen') - 0.15, { fill: '#ffe2a6' });
      label(ctx, 'TIGER HILL', 540, 680, 56, t, w(11, 'tiger') - 0.15, PAL.paper);
      const bp = grow(t, w(11, 'thousandfoot') - 0.2, 0.5);
      if (bp > 0) { ctx.save(); ctx.strokeStyle = '#ffe2a6'; ctx.lineWidth = 9; ctx.lineCap = 'round'; const y0 = 1560, y1 = 1560 - 760 * bp; ctx.beginPath(); ctx.moveTo(150, y0); ctx.lineTo(150, y1); ctx.moveTo(120, y0); ctx.lineTo(180, y0); ctx.moveTo(120, y1); ctx.lineTo(180, y1); ctx.stroke(); ctx.restore(); }
      numPop(ctx, '1,000 FT', 340, 1180, 76, t, w(11, 'thousandfoot') - 0.1, { rot: -0.08 });
      vign(ctx, 0.4);
    } },

    // 7 BACK: arrows back across the LoC
    { s: P_[12].s, draw(ctx, t) {
      const lt = t - P_[12].s;
      ctx.save(); ctx.translate(560, 980); ctx.scale(1.05, 1.05); ctx.translate(-560, -980);
      mapBase(ctx, t);
      polyline(ctx, ROAD, 1, '#7a553d', 18); polyline(ctx, ROAD, 1, '#efe6cf', 7, [16, 14]);
      const ap = grow(t, w(12, 'pulled') - 0.25, 0.8);
      POS.forEach(([x, y], i) => {
        const a = H.clamp(1 - ap * 1.4); if (a > 0) { ctx.save(); ctx.globalAlpha = a; cel(ctx, starP(x, y, 24), PAL.brick, PAL.brickS, -2, -2, 4); ctx.restore(); }
        dotted(ctx, bez([x, y], [x, y - 60], [x + 10, y - 120], [x + 20, y - 190], 30), ap, '#6a5a86', 6, 20, 0.9);
      });
      ctx.restore();
      big(ctx, 'LATE JULY 1999', 540, 340, 110, t, w(12, 'late') - 0.15);
      label(ctx, 'PULLED BACK', 540, 600, 60, t, w(12, 'pulled') - 0.1, '#e9e0f5');
      label(ctx, 'LINE OF CONTROL', 300, 700, 40, t, P_[12].s, '#e9e0f5');
      vign(ctx, 0.25);
    } },

    // 8 COST: quiet dusk, prayer flags, butter lamps
    { s: P_[13].s, draw(ctx, t) {
      const lt = t - P_[13].s, z = 1.04 - 0.04 * H.clamp(lt / 2.5);
      const g = ctx.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#2c3352'); g.addColorStop(0.55, '#6c6488'); g.addColorStop(1, '#a98f8c'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
      ctx.save(); ctx.translate(540, 1300); ctx.scale(z, z); ctx.translate(-540, -1300);
      peak(ctx, 200, 820, 420, 700, '#5f6283', '#4c4f6d'); peak(ctx, 880, 760, 420, 760, '#5f6283', '#4c4f6d');
      prayerFlags(ctx, -20, 900, 1100, 820, t);
      cel(ctx, roundPoly([[-40, 1360], [1120, 1320], [1120, 1920], [-40, 1920]], 30), '#5a5870', '#474559', -10, -10, 5);
      cel(ctx, rrP(80, 1290, 920, 80, 20), '#8c8a86', '#6d6b67', -6, -6, 4.5);
      lampRow(ctx, 160, 1300, 8, 108, t);
      ctx.restore();
      big(ctx, 'HUNDREDS', 540, 340, 130, t, w(13, 'hundreds') - 0.15, { fill: '#f6e6c8' });
      label(ctx, 'ON BOTH SIDES', 540, 490, 56, t, w(13, 'both') - 0.15, PAL.paper);
      vign(ctx, 0.45);
    } },

    // 9 END: loop to the hook ridge, sunrise
    { s: P_[14].s, draw(ctx, t) {
      const lt = t - P_[14].s;
      hookFrame(ctx, t - P_[14].s + 1.5, { warm: 0.6, noBunker: true, yakEyes: t > w(14, 'yak') - 0.1 ? 'happy' : 'normal', blush: t > w(14, 'yak') - 0.1, yakMouth: t > w(14, 'yak') - 0.1 ? 'w' : null, shepEyes: t > w(15, 'would') - 0.15 ? 'normal' : 'normal', brows: 'smug', look: [-0.8, -0.3] });
      if (t > w(14, 'yak') - 0.1) { heart(ctx, 900, 1000 - 30 * Math.sin((t - w(14, 'yak')) * 3), 30, '#d98a8a'); sparkle(ctx, 960, 1080, 22, C.butter, t); }
      big(ctx, 'ONE LOST YAK', 540, 320, 118, t, w(14, 'one') - 0.15, { fill: '#ffe2a6' });
      const q = pop(t, w(15, 'would') - 0.15);
      if (q.s > 0) { ctx.save(); ctx.translate(540, 520); ctx.scale(q.sx, q.sy); still(ctx, 'WOULD YOU TELL?', 0, 0, 100); ctx.restore(); }
      if (t > w(15, 'tell') + 0.2) label(ctx, 'COMMENT BELOW', 540, 640, 54, t, w(15, 'tell') + 0.2, PAL.paper);
      vign(ctx, 0.3);
    } },
  ];

  // transition: a gust of snow sweeps down, revealing the next scene
  function snowWipe(ctx, u, drawB) {
    const e = H.ease.inOut(H.clamp(u)), edge = -300 + e * (HH + 600);
    ctx.save(); ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(W, -10); ctx.lineTo(W, edge - 120); ctx.lineTo(0, edge + 120); ctx.closePath(); ctx.clip(); drawB(); ctx.restore();
    const band = new Path2D(); band.moveTo(0, edge + 60); band.lineTo(W, edge - 180); band.lineTo(W, edge - 60); band.lineTo(0, edge + 180); band.closePath();
    ctx.fillStyle = '#eef1f8'; ctx.fill(band); ol(ctx, band, 4);
    const r = H.rng(Math.floor(u * 30) + 3); ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 40; i++) { const x = r.range(0, W), y = edge + 120 - x * 0.222 + r.range(-200, 200); ctx.fill(ellP(x, y, r.range(4, 12), r.range(4, 12))); }
  }
  const CUTS = scenes.slice(1).map((sc) => { const prev = P_.filter((p) => p.e <= sc.s + 0.01).pop(); return { t: (prev.e + sc.s) / 2 }; });
  const CUTW = 0.4;
  function explainer(ctx, W_, H_, t0) {
    const t = q15(t0);
    let i = 0; for (let j = 0; j < CUTS.length; j++) if (t >= CUTS[j].t - CUTW / 2) i = j + 1;
    const c = CUTS[i - 1];
    if (c && t < c.t + CUTW / 2) { scenes[i - 1].draw(ctx, t); snowWipe(ctx, (t - (c.t - CUTW / 2)) / CUTW, () => scenes[i].draw(ctx, t)); }
    else scenes[i].draw(ctx, t);
  }
  function thumbnail(ctx) { scenes[0].draw(ctx, 1.2); }

  function scoreSound(k) {
    const pop_ = (at, f = 600, g = 0.5, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const hit = (at) => { k.play('thud', at, { f: 110, gain: 0.5 }); pop_(at, 500, 0.5, 0, false); };
    CUTS.forEach((c) => { k.noise(c.t - 0.2, { dur: 0.45, color: 'pink', filter: 'bandpass', f: [[0, 1400], [0.45, 500]], q: 0.8, gain: 0.24, a: 0.06 }); });
    // hook: mountain wind
    k.noise(0.0, { dur: 3.2, color: 'pink', filter: 'lowpass', f: 700, gain: 0.08, a: 0.05 });
    k.play('whoosh', 0.02, { dur: 0.5, gain: 0.2 }); pop_(w(0, 'yak') - 0.15, 620, 0.4); hit(w(0, 'war') - 0.15);
    // climb
    hit(w(1, 'ladakh') - 0.15); k.play('ding', w(1, '1999') - 0.15, { f: 'A3', gain: 0.18 });
    for (let i = 0; i < 8; i++) k.play('tick', P_[2].s + i * 0.28, { f: 420, gain: 0.08, minor: true });
    pop_(w(2, 'tashi') - 0.15, 600, 0.35);
    // spot
    k.play('whoosh', P_[3].s - 0.05, { dur: 0.4, gain: 0.25 }); k.play('impact', w(3, 'spots') - 0.1, { gain: 0.4 });
    pop_(w(3, 'armed') - 0.15, 560, 0.45, -0.3, false); for (let i = 0; i < 5; i++) k.play('tick', w(3, 'digging') + i * 0.3, { f: 300, gain: 0.12, minor: true }); pop_(w(3, 'bunkers') - 0.15, 640, 0.45, 0.3);
    // winter
    k.noise(P_[4].s, { dur: 3.3, color: 'pink', filter: 'bandpass', f: 900, q: 0.6, gain: 0.12, a: 0.3 });
    pop_(w(4, 'left') - 0.15, 600, 0.35); k.play('stamp', w(5, 'moved') - 0.15, { gain: 0.55 });
    // sides
    k.play('whoosh', P_[6].s, { dur: 0.4, gain: 0.25 }); pop_(w(6, 'pakistani') - 0.2, 620, 0.5, -0.3, false); pop_(w(7, 'kashmiri') - 0.2, 620, 0.5, 0.3, false); pop_(w(7, 'first') - 0.15, 700, 0.3, 0.3);
    // road
    hit(w(8, 'road') - 0.15); for (let i = 0; i < 4; i++) pop_(w(8, 'guns') - 0.15 + i * 0.06, 520 + i * 40, 0.3);
    k.play('whoosh', w(8, 'covered') - 0.2, { dur: 0.6, gain: 0.2 }); k.play('error', w(8, 'covered') + 0.2, { f: 'D3', gain: 0.16 });
    // cliff
    k.noise(P_[9].s, { dur: 7.0, color: 'pink', filter: 'lowpass', f: 600, gain: 0.07, a: 0.4 });
    pop_(w(9, 'night') - 0.15, 600, 0.35); k.play('impact', w(10, 'eighteen') - 0.15, { gain: 0.45 });
    for (let i = 0; i < 6; i++) k.play('tick', w(10, 'eighteen') + 0.2 + i * 0.22, { f: 900, gain: 0.08, minor: true });
    pop_(w(11, 'tiger') - 0.15, 600, 0.4); k.play('whoosh', w(11, 'thousandfoot') - 0.2, { dur: 0.6, gain: 0.25 }); hit(w(11, 'thousandfoot') - 0.1);
    // back
    hit(w(12, 'late') - 0.15); k.play('whoosh', w(12, 'pulled') - 0.25, { dur: 0.8, gain: 0.22 });
    // cost: quiet
    k.play('ding', w(13, 'hundreds') - 0.1, { f: 'E3', gain: 0.16 }); k.play('ding', w(13, 'both') - 0.1, { f: 'B3', gain: 0.12 });
    // end
    hit(w(14, 'one') - 0.15); k.play('ding', w(14, 'yak') - 0.1, { f: 'G4', gain: 0.22 });
    pop_(w(15, 'would') - 0.15, 600, 0.45, 0, false); k.play('ding', w(15, 'tell') + 0.3, { f: 'C5', gain: 0.26 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
