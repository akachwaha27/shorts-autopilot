// ===== Kawaii Anime (serious muted dusk palette: grey-blue, slate, sand, olive, lamp amber; no neon), vertical: "How did India and Pakistan's 4-day war end?" =====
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
  const P_ = [{"s": 0.25, "e": 2.47, "text": "Who told the world this four-day war was over?", "words": [["who", 0.25], ["told", 0.43], ["the", 0.68], ["world", 0.87], ["this", 1.17], ["fourday", 1.42], ["war", 1.85], ["was", 2.04], ["over", 2.22]]}, {"s": 2.92, "e": 4.41, "text": "Not India or Pakistan.", "words": [["not", 2.92], ["india", 3.17], ["or", 3.58], ["pakistan", 3.75]]}, {"s": 4.79, "e": 10.0, "text": "In April 2025, gunmen kill twenty-six people in Pahalgam, Kashmir.", "words": [["in", 4.79], ["april", 4.99], ["2025", 5.48], ["gunmen", 5.87], ["kill", 6.46], ["twentysix", 6.85], ["people", 7.74], ["in", 8.33], ["pahalgam", 8.52], ["kashmir", 9.31]]}, {"s": 10.38, "e": 13.27, "text": "India blames militants it says Pakistan backs.", "words": [["india", 10.38], ["blames", 10.75], ["militants", 11.2], ["it", 11.86], ["says", 12.01], ["pakistan", 12.31], ["backs", 12.9]]}, {"s": 13.66, "e": 15.13, "text": "Pakistan denies any role.", "words": [["pakistan", 13.66], ["denies", 14.22], ["any", 14.64], ["role", 14.85]]}, {"s": 15.4, "e": 19.08, "text": "On May 7th, India strikes nine sites it calls militant camps,", "words": [["on", 15.4], ["may", 15.55], ["7th", 15.78], ["india", 16.0], ["strikes", 16.38], ["nine", 16.9], ["sites", 17.2], ["it", 17.58], ["calls", 17.73], ["militant", 18.11], ["camps", 18.71]]}, {"s": 19.42, "e": 20.73, "text": "in about twenty-five minutes.", "words": [["in", 19.42], ["about", 19.53], ["twentyfive", 19.8], ["minutes", 20.35]]}, {"s": 21.2, "e": 22.95, "text": "Pakistan says civilians were hit,", "words": [["pakistan", 21.2], ["says", 21.7], ["civilians", 21.95], ["were", 22.51], ["hit", 22.76]]}, {"s": 23.27, "e": 24.61, "text": "and calls it an act of war.", "words": [["and", 23.27], ["calls", 23.47], ["it", 23.81], ["an", 23.94], ["act", 24.08], ["of", 24.28], ["war", 24.41]]}, {"s": 25.09, "e": 27.85, "text": "For four days, drones and missiles fly both ways.", "words": [["for", 25.09], ["four", 25.3], ["days", 25.58], ["drones", 25.86], ["and", 26.29], ["missiles", 26.5], ["fly", 27.07], ["both", 27.28], ["ways", 27.57]]}, {"s": 28.23, "e": 32.86, "text": "Then on May 10th, President Trump posts that both sides agreed to a ceasefire,", "words": [["then", 28.23], ["on", 28.52], ["may", 28.67], ["10th", 28.89], ["president", 29.19], ["trump", 29.85], ["posts", 30.21], ["that", 30.58], ["both", 30.88], ["sides", 31.17], ["agreed", 31.54], ["to", 31.98], ["a", 32.13], ["ceasefire", 32.2]]}, {"s": 33.21, "e": 34.9, "text": "before either government says a word.", "words": [["before", 33.21], ["either", 33.54], ["government", 33.86], ["says", 34.41], ["a", 34.62], ["word", 34.68]]}, {"s": 35.28, "e": 38.64, "text": "India says it was settled directly, military to military.", "words": [["india", 35.28], ["says", 35.64], ["it", 35.93], ["was", 36.07], ["settled", 36.28], ["directly", 36.78], ["military", 37.36], ["to", 37.93], ["military", 38.07]]}, {"s": 39.03, "e": 40.54, "text": "Pakistan thanks Washington.", "words": [["pakistan", 39.03], ["thanks", 39.53], ["washington", 39.91]]}, {"s": 40.82, "e": 42.23, "text": "Both sides claim victory.", "words": [["both", 40.82], ["sides", 41.09], ["claim", 41.43], ["victory", 41.76]]}, {"s": 42.51, "e": 44.07, "text": "So who really ended this war?", "words": [["so", 42.51], ["who", 42.64], ["really", 42.85], ["ended", 43.25], ["this", 43.59], ["war", 43.86]]}];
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
  const DURATION = P_[P_.length - 1].e + 0.9;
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

  // ---------- this film: dusk grey-blue, slate, sand, olive, muted brick; serious faces, no chibi jokes ----------
  Object.assign(PAL, {
    d1: '#2f3756', d2: '#5b5f84', d3: '#a99aa8', d4: '#e2c9b0',
    phone: '#2b3042', phoneS: '#1e2231', screen: '#f4efe4', screenS: '#ddd5c4', card: '#ffffff',
    meadow: '#8fa07a', meadowS: '#74855f', pineD: '#3f5146', pineDS: '#2f3d35',
    house: '#8c8496', houseS: '#6f6879', win: '#f2cf86', dove: '#f7f5f0', doveS: '#d6d2ca',
    indCoat: '#7d8a6a', indCoatS: '#646f53', pakCoat: '#4f5a6b', pakCoatS: '#3d4655',
  });
  const IND = { hs: 'bob', hair: '#2a2326', coat: PAL.indCoat, coatS: PAL.indCoatS, shirt: '#ece6d6', pants: '#4c5040', iris: '#4a3a30', skin: '#e9c4a4', skinS: '#cfa284', brows: 'stern', mouth: 'flat' };
  const PAK = { hs: 'side', hair: '#26242a', coat: PAL.pakCoat, coatS: PAL.pakCoatS, tie: '#3a3f4a', shirt: '#ece6da', pants: '#3f434c', iris: '#4a3a30', skin: '#e6c2a2', skinS: '#cba083', brows: 'stern', mouth: 'flat' };

  function duskSky(ctx, t, cols, seed, stars) {
    const g = ctx.createLinearGradient(0, 0, 0, HH); cols.forEach((c, i) => g.addColorStop(i / (cols.length - 1), c)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
    const r = H.rng(seed);
    if (stars) for (let i = 0; i < 46; i++) { const k = 0.5 + 0.5 * Math.sin(t * r.range(1, 3) + i); ctx.fillStyle = `rgba(255,244,220,${0.15 + 0.45 * k})`; ctx.fill(ellP(r.range(0, W), r.range(0, 900), 2.6, 2.6)); }
    ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 4; i++) { const s = r.range(1.2, 2.1), x = ((r.range(0, W + 500) + t * r.range(10, 20)) % (W + 500)) - 250, y = r.range(160, 900); ctx.fill(cloudP(x, y, s)); }
    ctx.restore();
  }
  function hills(ctx, y, col, colS, seed, amp = 60) {
    const r = H.rng(seed), pts = [[-60, HH + 40]];
    for (let x = -60; x <= W + 60; x += 120) pts.push([x, y + Math.sin(x * 0.006 + seed) * amp + r.range(-20, 20)]);
    pts.push([W + 60, HH + 40]);
    cel(ctx, roundPoly(pts, 40), col, colS, -14, -10, 4.5);
  }
  function pine(ctx, x, y, s, col = PAL.pineD, colS = PAL.pineDS) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-10, -40, 20, 50, 6), '#5a4636', '#43342a', -2, -2, 4);
    [[-150, 70], [-230, 56], [-300, 42]].forEach(([yy, ww], i) => cel(ctx, roundPoly([[-ww, yy + 100], [0, yy - 10], [ww, yy + 100]], 10), col, colS, -6, -4, 4));
    ctx.restore();
  }
  function candle(ctx, x, y, s, t, i) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, rrP(-18, -70, 36, 70, 8), '#efe6cf', '#cfc4a6', -3, -3, 4);
    const f = 1 + Math.sin(t * 9 + i * 1.7) * 0.08;
    ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = PAL.win; ctx.fill(ellP(0, -98, 40, 40)); ctx.restore();
    const fl = new Path2D(); fl.moveTo(0, -128 * f); fl.quadraticCurveTo(16, -96, 0, -76); fl.quadraticCurveTo(-16, -96, 0, -128 * f); fl.closePath();
    cel(ctx, fl, '#ffe2a6', '#f2b65a', -2, -2, 3);
    ctx.restore();
  }
  // a calm white dove with a big anime eye, facing right
  function dove(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const fl = Math.sin(t * 5) * 0.12;
    ctx.save(); ctx.translate(-10, -10); ctx.rotate(-0.5 + fl); cel(ctx, ellP(-30, -40, 30, 62, -0.4), PAL.dove, PAL.doveS, -4, -4, 4); ctx.restore();
    const b = new Path2D(); b.moveTo(-90, 10); b.quadraticCurveTo(-40, -40, 30, -30); b.quadraticCurveTo(70, -26, 80, 0); b.quadraticCurveTo(60, 40, 0, 40); b.quadraticCurveTo(-60, 40, -90, 10); b.closePath();
    cel(ctx, b, PAL.dove, PAL.doveS, -6, -6, 4);
    cel(ctx, roundPoly([[-88, 6], [-130, -14], [-122, 26]], 6), PAL.dove, PAL.doveS, -2, -2, 4);
    cel(ctx, ellP(62, -24, 30, 28), PAL.dove, PAL.doveS, -4, -4, 4);
    cel(ctx, roundPoly([[88, -26], [108, -18], [88, -12]], 3), '#e6a35a', '#c4813e', -1, -1, 3);
    eye(ctx, 70, -28, 8, 11, '#5a6a8a', 'normal', 1, [0.4, 0]);
    // olive sprig
    ctx.save(); ctx.strokeStyle = '#5f6b45'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(100, -16); ctx.quadraticCurveTo(130, -2, 150, 14); ctx.stroke(); ctx.restore();
    [[118, -2, 0.5], [134, 6, -0.6], [146, 16, 0.4]].forEach(([lx, ly, a]) => cel(ctx, ellP(lx, ly, 10, 5, a), '#8a9a62', '#6b7a48', -1, -1, 2.5));
    ctx.restore();
  }
  // smartphone with a social post; origin = centre. o.card (0..1 pop), o.lines (0..1)
  function phone(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    const pw = 560, ph = 1000;
    cel(ctx, rrP(-pw / 2, -ph / 2, pw, ph, 70), PAL.phone, PAL.phoneS, -10, -10, 5);
    const sc = rrP(-pw / 2 + 26, -ph / 2 + 30, pw - 52, ph - 60, 48);
    ctx.fillStyle = PAL.screen; ctx.fill(sc);
    ctx.save(); ctx.clip(sc);
    ctx.fillStyle = '#e8e1d2'; ctx.fillRect(-pw / 2, -ph / 2, pw, 120);
    ctx.fillStyle = '#c9c0ae'; ctx.fill(rrP(-60, -ph / 2 + 48, 120, 22, 11));
    // faint feed lines below the card
    for (let i = 0; i < 3; i++) { ctx.fillStyle = '#e1d9c8'; ctx.fill(rrP(-220, 300 + i * 52, 440 - i * 90, 26, 13)); }
    ctx.restore();
    ol(ctx, sc, 4);
    const k = o.card == null ? 1 : o.card;
    if (k > 0) {
      ctx.save(); ctx.translate(0, -60); ctx.scale(k, k);
      cel(ctx, rrP(-235, -330, 470, 590, 34), PAL.card, '#e7e1d6', -4, -4, 4);
      // generic avatar + name bars (no likeness)
      cel(ctx, ellP(-170, -265, 40, 40), '#8796ad', '#6d7b91', -3, -3, 4);
      cel(ctx, starP(-170, -267, 20, -Math.PI / 2, 0.5), '#f3ecdc', '#d3c6a6', -1, -1, 2.5);
      ctx.fillStyle = '#3c4256'; ctx.fill(rrP(-112, -290, 190, 22, 11)); ctx.fillStyle = '#a7a39c'; ctx.fill(rrP(-112, -256, 130, 16, 8));
      ctx.save(); ctx.font = `700 76px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = PAL.ink; ctx.fillText('CEASEFIRE', 0, -150); ctx.restore();
      const ln = o.lines == null ? 1 : o.lines;
      [[-190, -70, 380], [-190, -30, 330], [-190, 10, 360]].forEach(([lx, ly, lw], i) => { const p = H.clamp(ln * 3 - i); if (p > 0) { ctx.fillStyle = '#b9b3a8'; ctx.fill(rrP(lx, ly, lw * p, 18, 9)); } });
      dove(ctx, 0, 150, 0.95, t);
      ctx.restore();
    }
    ctx.restore();
  }
  function podium(ctx, x, y, s, col = '#6c6a70', colS = '#55535a') {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    cel(ctx, roundPoly([[-170, 0], [170, 0], [140, 250], [-140, 250]], 16), col, colS, -6, -6, 4.5);
    cel(ctx, rrP(-190, -20, 380, 40, 14), H.rgba(H.mix(col, '#ffffff', 0.15)), col, -3, -3, 4);
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(60, -16); ctx.quadraticCurveTo(80, -80, 40, -120); ctx.stroke(); ctx.restore();
    cel(ctx, ellP(38, -128, 16, 20), '#3a3f4a', '#2a2e36', -2, -2, 3.5);
    ctx.restore();
  }
  function textBubble(ctx, x, y, bw, bh, tail, lines, size, t, t0, fill = C.white) {
    const b = pop(t, t0, 1); if (b.s <= 0) return;
    bubble(ctx, x, y, bw, bh, tail, [b.sx, b.sy], fill);
    ctx.save(); ctx.translate(x, y); ctx.scale(b.sx, b.sy); ctx.fillStyle = C.plum; ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    lines.forEach((l, i) => ctx.fillText(l, 0, (i - (lines.length - 1) / 2) * size * 1.18 + 2)); ctx.restore();
  }
  function question(ctx, x, y, s) {
    if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    kText(ctx, '?', 0, 0, 120, { fill: '#ffe2a6', line: TXT.line, outer: C.plum, ow: 0.1, lw: 0.18 }); ctx.restore();
  }
  function drone(ctx, x, y, s, dir, t, i) {
    ctx.save(); ctx.translate(x, y + Math.sin(t * 3 + i) * 8); ctx.scale(s * dir, s);
    cel(ctx, roundPoly([[-70, 0], [-20, -16], [60, -8], [80, 0], [60, 8], [-20, 16]], 8), '#5d6474', '#474d5a', -3, -3, 4);
    cel(ctx, roundPoly([[-10, -4], [10, -4], [-20, -70], [-40, -70]], 6), '#6d7484', '#535a68', -2, -2, 3.5);
    cel(ctx, roundPoly([[-10, 4], [10, 4], [-20, 70], [-40, 70]], 6), '#6d7484', '#535a68', -2, -2, 3.5);
    cel(ctx, roundPoly([[-62, -4], [-74, -30], [-84, -30], [-76, 0]], 4), '#6d7484', '#535a68', -1, -1, 3);
    ctx.restore();
  }
  function missile(ctx, x0, y0, x1, y1, u, s) {
    if (u <= 0 || u >= 1) return;
    const x = H.lerp(x0, x1, u), y = H.lerp(y0, y1, u) - Math.sin(u * Math.PI) * 160, a = Math.atan2((y1 - y0) - Math.cos(u * Math.PI) * 160 * Math.PI, x1 - x0);
    // soft grey smoke puffs behind (no glow)
    for (let k = 1; k < 9; k++) { const uu = u - k * 0.03; if (uu <= 0) break; const sx = H.lerp(x0, x1, uu), sy = H.lerp(y0, y1, uu) - Math.sin(uu * Math.PI) * 160; ctx.fillStyle = `rgba(225,222,215,${0.55 - k * 0.055})`; ctx.fill(ellP(sx, sy, 14 + k * 3, 14 + k * 3)); }
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
    cel(ctx, rrP(-50, -11, 90, 22, 11), '#c9cdd4', '#9ea3ad', -2, -2, 3.5); cel(ctx, roundPoly([[40, -11], [64, 0], [40, 11]], 4), PAL.brick, PAL.brickS, -1, -1, 3);
    ctx.restore();
  }
  function trophy(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const cup = new Path2D(); cup.moveTo(-60, -90); cup.lineTo(60, -90); cup.quadraticCurveTo(60, 10, 0, 20); cup.quadraticCurveTo(-60, 10, -60, -90); cup.closePath();
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(-62, -50, 30, Math.PI * 0.5, Math.PI * 1.5); ctx.moveTo(62, -80); ctx.arc(62, -50, 30, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
    ctx.strokeStyle = PAL.gold; ctx.lineWidth = 9; ctx.stroke(); ctx.restore();
    cel(ctx, cup, PAL.gold, PAL.goldS, -6, -6, 4.5);
    cel(ctx, rrP(-12, 18, 24, 40, 6), PAL.gold, PAL.goldS, -2, -2, 4); cel(ctx, rrP(-46, 56, 92, 26, 8), PAL.wood, PAL.woodS, -2, -2, 4);
    shine(ctx, -30, -62, 10, 20, -0.2, 0.8);
    ctx.restore();
  }
  function milPhone(ctx, x, y, s, t, ring, flip = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s);
    cel(ctx, roundPoly([[-110, 60], [110, 60], [90, -30], [-90, -30]], 20), '#5f6b4c', '#4b553c', -5, -5, 4.5);
    cel(ctx, ellP(0, 10, 40, 30), '#e9e2cf', '#c9c0a8', -2, -2, 4);
    const lift = ring ? Math.abs(Math.sin(t * 22)) * 10 : 0;
    ctx.save(); ctx.translate(0, -50 - lift);
    const h = new Path2D(); h.moveTo(-120, 0); h.quadraticCurveTo(0, -40, 120, 0); h.lineTo(120, 26); h.quadraticCurveTo(0, -10, -120, 26); h.closePath();
    cel(ctx, h, '#3e4433', '#2e3326', -3, -3, 4.5); cel(ctx, rrP(-140, -6, 52, 46, 16), '#3e4433', '#2e3326', -2, -2, 4); cel(ctx, rrP(88, -6, 52, 46, 16), '#3e4433', '#2e3326', -2, -2, 4);
    ctx.restore();
    ctx.restore();
  }

  // ---------- hook / end frame: phone with the post, two officials looking at it ----------
  function hookBack(ctx, t) {
    duskSky(ctx, t, [PAL.d1, PAL.d2, PAL.d3, PAL.d4], 11, true);
    peak(ctx, 160, 1120, 360, 520, '#6e6a8c', '#5a5677', false); peak(ctx, 930, 1060, 400, 580, '#6e6a8c', '#5a5677', false);
    hills(ctx, 1450, '#5d6080', '#4b4e6b', 3, 50);
    // faint dashed border line across the hills
    ctx.save(); ctx.strokeStyle = 'rgba(240,226,200,0.55)'; ctx.lineWidth = 7; ctx.setLineDash([22, 16]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(540, 1460); ctx.quadraticCurveTo(500, 1650, 560, 1920); ctx.stroke(); ctx.restore();
  }
  function hookFrame(ctx, t, o = {}) {
    const push = 1 + 0.045 * H.clamp(t / 4.4);
    ctx.save(); ctx.translate(540, 1050); ctx.scale(push, push); ctx.translate(-540, -1050);
    hookBack(ctx, t);
    speedLines(ctx, 540, 1060, t, 30, '#f3e6cc', 470, 0.22);
    phone(ctx, 540, 1040 + Math.sin(t * 1.6) * 6, 0.92, t, { rot: Math.sin(t * 1.1) * 0.012 });
    person(ctx, 150, 1760, 0.6, { ...IND, look: [0.8, -0.4], eyes: o.eyes || 'normal', brows: o.brows || 'stern', mouth: o.mouth || 'flat' });
    person(ctx, 930, 1760, 0.6, { ...PAK, flip: -1, look: [-0.8, -0.4], eyes: o.eyes || 'normal', brows: o.brows || 'stern', mouth: o.mouth || 'flat' });
    ctx.restore();
  }

  // ---------- timing (from phrases.json) ----------
  const BEATS = [
    { id: 'hook', s: 0, e: P_[1].e, on: 'FULL FRAME at 0 s: dusk hills, a big smartphone centred showing a CEASEFIRE post with a white dove, two officials (left/right) looking up at it, 4 DAYS. / ONE POST. at full size; camera already pushing; INDIA / PAKISTAN tags + "?" on "not India or Pakistan"' },
    { id: 'pahalgam', s: P_[2].s, e: P_[2].e, on: 'Kashmir meadow with pines and snow peaks, a row of memorial candles; APRIL 2025, 26 KILLED, PAHALGAM, KASHMIR' },
    { id: 'sides', s: P_[3].s, e: P_[4].e, on: 'equal split: INDIA official "PAKISTAN BACKS THEM" / PAKISTAN official "NO ROLE"' },
    { id: 'strikes', s: P_[5].s, e: P_[6].e, on: 'night schematic map, dashed border, 9 target markers pop one by one on the Pakistan side; MAY 7, 9 SITES, clock sweeps ~25 MIN' },
    { id: 'actofwar', s: P_[7].s, e: P_[8].e, on: 'Pakistan official at a podium in front of houses at dusk: CIVILIANS WERE HIT bubble, ACT OF WAR stamp' },
    { id: 'fourdays', s: P_[9].s, e: P_[9].e, on: 'dusk sky: drones and missiles cross both ways over the hills, calendar flips DAY 1 to 4, 4 DAYS' },
    { id: 'post', s: P_[10].s, e: P_[11].e, on: 'phone again: MAY 10, CEASEFIRE post pops on "posts"; below, two empty podiums INDIA / PAKISTAN with silent "..." bubbles: BEFORE EITHER GOVERNMENT' },
    { id: 'accounts', s: P_[12].s, e: P_[13].e, on: 'split: INDIA two field telephones linked by a cord, MILITARY TO MILITARY / PAKISTAN official: THANK YOU, WASHINGTON' },
    { id: 'victory', s: P_[14].s, e: P_[14].e, on: 'split: both officials under trophies, BOTH CLAIM VICTORY' },
    { id: 'end', s: P_[15].s, e: P_[15].e, on: 'loop to the hook frame: WHO REALLY / ENDED IT?, COMMENT BELOW' },
  ];

  const splitBg = (ctx, lc = '#c9cfdc', rc = '#d8cfbf') => {
    ctx.fillStyle = lc; ctx.fillRect(0, 0, W / 2, HH); ctx.fillStyle = rc; ctx.fillRect(W / 2, 0, W / 2, HH);
    ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.28)'; const r = H.rng(31); for (let i = 0; i < 50; i++) ctx.fill(ellP(r.range(0, W), r.range(0, HH), 7, 7)); ctx.restore();
    ctx.fillStyle = C.plum; ctx.fillRect(W / 2 - 7, 0, 14, HH);
  };
  const clipHalf = (ctx, side, fn) => { ctx.save(); ctx.beginPath(); side < 0 ? ctx.rect(0, 0, W / 2 - 7, HH) : ctx.rect(W / 2 + 7, 0, W / 2, HH); ctx.clip(); fn(); ctx.restore(); };

  // map geometry (schematic only: a dashed border, Pakistan to the west/left)
  const BORDER = [[600, 560], [560, 700], [600, 860], [540, 1000], [580, 1150], [520, 1300], [560, 1400]];
  const SITES = [[330, 700], [460, 760], [190, 800], [360, 860], [470, 930], [250, 1010], [400, 1090], [300, 1200], [450, 1280]];
  let MAPN = null;
  function nightMap(ctx) {
    if (!MAPN) {
      MAPN = H.layer(W, HH); const c = MAPN.getContext('2d');
      const g = c.createLinearGradient(0, 0, 0, HH); g.addColorStop(0, '#232a45'); g.addColorStop(1, '#3d4566'); c.fillStyle = g; c.fillRect(0, 0, W, HH);
      cel(c, rrP(40, 520, 1000, 900, 40), '#5b6585', '#4a5371', -10, -10, 5);
      const r = H.rng(78);
      c.save(); c.clip(rrP(40, 520, 1000, 900, 40));
      for (let i = 0; i < 30; i++) { const x = r.range(80, 1000), y = r.range(580, 1400), s = r.range(0.6, 1.1); c.fillStyle = 'rgba(120,130,165,0.6)'; c.fill(roundPoly([[x - 34 * s, y + 18 * s], [x, y - 30 * s], [x + 34 * s, y + 18 * s]], 6)); }
      const left = new Path2D(); left.moveTo(0, 0); BORDER.forEach(([x, y]) => left.lineTo(x, y)); left.lineTo(560, HH); left.lineTo(0, HH); left.closePath();
      c.fillStyle = 'rgba(200,190,160,0.10)'; c.fill(left); c.restore();
      ol(c, rrP(40, 520, 1000, 900, 40), 5);
    }
    ctx.drawImage(MAPN, 0, 0);
    polyline(ctx, BORDER, 1, '#e8dcc0', 7, [22, 16]);
  }
  function polyline(ctx, pts, prog, col, wd, dash) {
    if (prog <= 0) return; const L = plen(pts) * prog;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); let acc = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc + l >= L) { const u = (L - acc) / l; ctx.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u); break; } ctx.lineTo(pts[i][0], pts[i][1]); acc += l; }
    ctx.stroke(); ctx.restore();
  }
  function clock(ctx, x, y, r, prog) {
    cel(ctx, ellP(x, y, r, r), PAL.paper, PAL.paperS, -5, -5, 4.5);
    if (prog > 0) { ctx.save(); ctx.fillStyle = 'rgba(165,82,63,0.45)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * 0.86, -Math.PI / 2, -Math.PI / 2 + prog * TAU * (25 / 60)); ctx.closePath(); ctx.fill(); ctx.restore(); }
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.fillStyle = C.plum; ctx.fill(ellP(x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78, 4, 4)); }
    const a = -Math.PI / 2 + prog * TAU * (25 / 60);
    ctx.save(); ctx.strokeStyle = C.plum; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7); ctx.stroke(); ctx.restore();
    cel(ctx, ellP(x, y, 10, 10), PAL.brick, PAL.brickS, -1, -1, 3);
  }

  // ---------- scenes ----------
  const scenes = [
    // 0 HOOK: finished frame at t = 0
    { s: 0, draw(ctx, t) {
      const nq = w(1, 'not') - 0.15;
      hookFrame(ctx, t, { eyes: t > nq ? 'shock' : 'normal', brows: t > nq ? 'worried' : 'stern' });
      ctx.save(); ctx.translate(540, 300); ctx.rotate(Math.sin(t * 2) * 0.01);
      still(ctx, '4 DAYS.', 0, 0, 132, { fill: '#ffe2a6' }); still(ctx, 'ONE POST.', 0, 150, 124);
      ctx.restore();
      label(ctx, 'INDIA', 170, 1150, 46, t, w(1, 'india') - 0.15, PAL.paper);
      label(ctx, 'PAKISTAN', 910, 1150, 46, t, w(1, 'pakistan') - 0.15, PAL.paper);
      question(ctx, 230, 1080, pop(t, w(1, 'india') - 0.1).s); question(ctx, 850, 1080, pop(t, w(1, 'pakistan') - 0.1).s);
      vign(ctx, 0.3);
    } },

    // 1 PAHALGAM: meadow, pines, memorial candles
    { s: P_[2].s, draw(ctx, t) {
      const lt = t - P_[2].s, z = 1.06 - 0.06 * H.clamp(lt / 5.2);
      duskSky(ctx, t, ['#7f8fb0', '#a9b3c8', '#d9d4cf'], 21, false);
      ctx.save(); ctx.translate(540, 1200); ctx.scale(z, z); ctx.translate(-540, -1200);
      peak(ctx, 220, 760, 380, 640, '#8d93ad', '#767c97'); peak(ctx, 860, 700, 420, 700, '#8d93ad', '#767c97'); peak(ctx, 560, 860, 360, 520, '#9ba0b8', '#8288a2');
      hills(ctx, 1180, PAL.meadow, PAL.meadowS, 7, 40);
      [[90, 1240, 1.0], [210, 1210, 0.8], [960, 1230, 1.05], [840, 1200, 0.75], [700, 1190, 0.6]].forEach(([x, y, s]) => pine(ctx, x, y, s));
      cel(ctx, roundPoly([[-40, 1420], [1120, 1400], [1120, 1920], [-40, 1920]], 30), '#6f7d60', '#5c694f', -10, -10, 5);
      cel(ctx, rrP(120, 1400, 840, 60, 20), '#8c8a86', '#6d6b67', -6, -6, 4.5);
      for (let i = 0; i < 9; i++) candle(ctx, 180 + i * 90, 1410, 0.85, t, i);
      ctx.restore();
      big(ctx, 'APRIL 2025', 540, 320, 124, t, w(2, 'april') - 0.15, { fill: '#f6e6c8' });
      numPop(ctx, '26 KILLED', 540, 500, 110, t, w(2, 'twentysix') - 0.15);
      label(ctx, 'PAHALGAM, KASHMIR', 540, 1580, 52, t, w(2, 'pahalgam') - 0.15, PAL.paper);
      vign(ctx, 0.4);
    } },

    // 2 SIDES: each side's stated position
    { s: P_[3].s, draw(ctx, t) {
      splitBg(ctx);
      const lt = t - P_[3].s, sl = H.ease.out(H.clamp(lt / 0.35));
      clipHalf(ctx, -1, () => { person(ctx, 270 - (1 - sl) * 300, 1440, 0.62, { ...IND, mouth: t > w(3, 'blames') && t < P_[3].e ? 'o' : 'flat', look: [0.6, 0] }); podium(ctx, 270, 1450, 0.85, '#7a6250', '#5f4b3d'); });
      clipHalf(ctx, 1, () => { person(ctx, 810 + (1 - sl) * 300, 1440, 0.62, { ...PAK, flip: -1, mouth: t > w(4, 'denies') && t < P_[4].e ? 'o' : 'flat', look: [-0.6, 0] }); podium(ctx, 810, 1450, 0.85); });
      label(ctx, 'INDIA', 270, 330, 60, t, P_[3].s - 0.05, PAL.paper);
      label(ctx, 'PAKISTAN', 810, 330, 60, t, P_[3].s - 0.05, PAL.paper);
      label(ctx, 'MILITANTS', 270, 470, 44, t, w(3, 'militants') - 0.15, '#f0c9cf');
      textBubble(ctx, 270, 700, 470, 250, [250, 900], ['PAKISTAN', 'BACKS THEM'], 52, t, w(3, 'pakistan') - 0.2);
      textBubble(ctx, 810, 700, 440, 210, [830, 900], ['NO ROLE'], 66, t, w(4, 'denies') - 0.15);
      vign(ctx, 0.3);
    } },

    // 3 STRIKES: night map, nine markers, 25-minute clock
    { s: P_[5].s, draw(ctx, t) {
      const lt = t - P_[5].s, z = 1 + 0.05 * H.clamp(lt / 5.3);
      ctx.save(); ctx.translate(540, 980); ctx.scale(z, z); ctx.translate(-540, -980);
      nightMap(ctx);
      const t9 = w(5, 'nine') - 0.2, span = w(6, 'twentyfive') - t9;
      SITES.forEach(([x, y], i) => { const p = pop(t, t9 + i * span / 9); if (p.s > 0) { ctx.save(); ctx.translate(x, y); ctx.scale(p.sx, p.sy); cel(ctx, ellP(0, 0, 30, 30), PAL.paper, PAL.paperS, -2, -2, 4); cel(ctx, ellP(0, 0, 16, 16), PAL.brick, PAL.brickS, -2, -2, 3.5); ctx.restore(); impactLines(ctx, x, y, 34, t, t9 + i * span / 9, 8, '#efe6cf'); } });
      ctx.restore();
      label(ctx, 'PAKISTAN', 280, 590, 40, t, P_[5].s - 0.05, '#e9e0f5');
      label(ctx, 'INDIA', 820, 590, 40, t, P_[5].s - 0.05, '#e9e0f5');
      big(ctx, 'MAY 7', 540, 330, 140, t, w(5, 'may') - 0.15, { fill: '#ffe2a6' });
      numPop(ctx, '9 SITES', 540, 470, 90, t, w(5, 'nine') - 0.15);
      const ct = w(6, 'twentyfive') - 0.2, cp = pop(t, ct - 0.1);
      if (cp.s > 0) { ctx.save(); ctx.translate(320, 1530); ctx.scale(cp.sx, cp.sy); clock(ctx, 0, 0, 95, H.ease.inOut(H.clamp((t - ct) / 1.3))); ctx.restore(); }
      numPop(ctx, '~25 MIN', 700, 1560, 96, t, ct);
      vign(ctx, 0.35);
    } },

    // 4 ACT OF WAR: Pakistan's statement in front of houses at dusk
    { s: P_[7].s, draw(ctx, t) {
      const lt = t - P_[7].s, z = 1 + 0.04 * H.clamp(lt / 3.4);
      duskSky(ctx, t, ['#4a4f70', '#8a7f9a', '#cdb3a6'], 41, true);
      ctx.save(); ctx.translate(540, 1200); ctx.scale(z, z); ctx.translate(-540, -1200);
      const r = H.rng(42);
      for (let i = 0; i < 7; i++) { const x = 40 + i * 160, hw = r.range(110, 150), hh = r.range(170, 260), y = 1260;
        cel(ctx, rrP(x - hw / 2, y - hh, hw, hh, 10), PAL.house, PAL.houseS, -5, -5, 4.5);
        cel(ctx, roundPoly([[x - hw / 2 - 14, y - hh + 4], [x, y - hh - 60], [x + hw / 2 + 14, y - hh + 4]], 8), '#6b6176', '#564d61', -4, -4, 4.5);
        for (let k = 0; k < 2; k++) { ctx.fillStyle = PAL.win; ctx.fill(rrP(x - 34 + k * 44, y - hh + 50, 26, 34, 5)); } }
      cel(ctx, rrP(-40, 1250, 1160, 700, 0), '#5d5a6e', '#4b4859', -10, -10, 5);
      person(ctx, 540, 1640, 0.68, { ...PAK, look: [0, 0.1], mouth: t < P_[8].e ? (Math.sin(t * 18) > 0 ? 'o' : 'flat') : 'flat' });
      podium(ctx, 540, 1600, 1.0);
      ctx.restore();
      label(ctx, 'PAKISTAN SAYS', 540, 300, 56, t, P_[7].s - 0.05, PAL.paper);
      textBubble(ctx, 540, 560, 600, 240, [600, 760], ['CIVILIANS', 'WERE HIT'], 64, t, w(7, 'civilians') - 0.2);
      stamp(ctx, '"ACT OF WAR"', 540, 820, 80, t, w(8, 'act') - 0.15, PAL.brick, -0.06);
      vign(ctx, 0.35);
    } },

    // 5 FOUR DAYS: drones and missiles both ways, calendar flips
    { s: P_[9].s, draw(ctx, t) {
      const lt = t - P_[9].s, dur = P_[10].s - P_[9].s;
      duskSky(ctx, t, ['#3b4467', '#6c6a8f', '#b49aa2', '#e0c3ad'], 51, true);
      hills(ctx, 1300, '#6a6a88', '#575773', 5, 70);
      hills(ctx, 1480, '#55566f', '#46475c', 9, 50);
      ctx.save(); ctx.strokeStyle = 'rgba(240,226,200,0.5)'; ctx.lineWidth = 7; ctx.setLineDash([22, 16]); ctx.beginPath(); ctx.moveTo(540, 1290); ctx.lineTo(540, 1920); ctx.stroke(); ctx.restore();
      for (let i = 0; i < 4; i++) { const u = ((lt * 0.32 + i * 0.27) % 1.3) - 0.15; drone(ctx, -100 + u * 1280, 640 + i * 120, 0.8, 1, t, i); }
      for (let i = 0; i < 3; i++) { const u = ((lt * 0.3 + i * 0.37 + 0.1) % 1.3) - 0.15; drone(ctx, 1180 - u * 1280, 700 + i * 140, 0.8, -1, t, i + 5); }
      for (let i = 0; i < 4; i++) { const st = w(9, 'missiles') - 0.3 + i * 0.35, u = (t - st) / 1.1, d = i % 2 ? -1 : 1; missile(ctx, d > 0 ? 120 : 960, 1300, d > 0 ? 960 : 120, 1280, u, 1); }
      const day = 1 + Math.min(3, Math.floor(H.clamp(lt / (dur * 0.85)) * 4)), fl = squash(t, P_[9].s + (day - 1) * dur * 0.85 / 4, 0.25);
      ctx.save(); ctx.translate(540, 1560); ctx.scale(fl[0], fl[1]);
      cel(ctx, rrP(-150, -110, 300, 220, 26), PAL.paper, PAL.paperS, -5, -5, 4.5); cel(ctx, rrP(-150, -110, 300, 60, { upperLeft: 26, upperRight: 26, lowerLeft: 0, lowerRight: 0 }), PAL.brick, PAL.brickS, -3, -3, 4.5);
      ctx.fillStyle = C.plum; ctx.font = `700 92px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('DAY ' + day, 0, 34);
      ctx.restore();
      big(ctx, '4 DAYS', 540, 330, 140, t, w(9, 'four') - 0.15, { fill: '#ffe2a6' });
      label(ctx, 'DRONES', 300, 480, 50, t, w(9, 'drones') - 0.15, PAL.paper);
      label(ctx, 'MISSILES', 780, 480, 50, t, w(9, 'missiles') - 0.15, PAL.paper);
      label(ctx, 'BOTH WAYS', 540, 1340, 48, t, w(9, 'both') - 0.15, '#e9e0f5');
      vign(ctx, 0.35);
    } },

    // 6 POST: the ceasefire post, before either government spoke
    { s: P_[10].s, draw(ctx, t) {
      const lt = t - P_[10].s, z = 1 + 0.04 * H.clamp(lt / 6.6);
      duskSky(ctx, t, ['#4a5272', '#8b8aa8', '#d7c3b4'], 61, false);
      ctx.save(); ctx.translate(540, 980); ctx.scale(z, z); ctx.translate(-540, -980);
      speedLines(ctx, 540, 900, t, 26, '#f6ead2', 360, 0.18);
      const tp = w(10, 'posts') - 0.2;
      phone(ctx, 540, 900, 0.72, t, { card: pop(t, tp, 0.8).s, lines: H.clamp((t - w(10, 'agreed') + 0.2) / 0.8) });
      ctx.restore();
      big(ctx, 'MAY 10', 540, 300, 130, t, w(10, 'may') - 0.15, { fill: '#ffe2a6' });
      label(ctx, 'US PRESIDENT POSTS', 540, 440, 50, t, w(10, 'president') - 0.15, PAL.paper);
      const tb = w(11, 'before') - 0.2, pb = pop(t, tb);
      if (pb.s > 0) {
        ctx.save(); ctx.translate(0, (1 - Math.min(pb.s, 1)) * 200);
        podium(ctx, 260, 1440, 0.7, '#7a6250', '#5f4b3d'); podium(ctx, 820, 1440, 0.7);
        ctx.restore();
        textBubble(ctx, 260, 1330, 170, 100, [270, 1420], ['...'], 64, t, tb + 0.1);
        textBubble(ctx, 820, 1330, 170, 100, [810, 1420], ['...'], 64, t, tb + 0.2);
        label(ctx, 'INDIA', 260, 1520, 40, t, tb, PAL.paper); label(ctx, 'PAKISTAN', 820, 1520, 40, t, tb, PAL.paper);
      }
      stamp(ctx, 'BEFORE EITHER GOVERNMENT', 540, 1215, 50, t, w(11, 'government') - 0.15, PAL.brick, -0.04);
      vign(ctx, 0.3);
    } },

    // 7 ACCOUNTS: India: military to military / Pakistan: thanks Washington
    { s: P_[12].s, draw(ctx, t) {
      splitBg(ctx, '#c4ccd6', '#d6cdbd');
      const lt = t - P_[12].s, sl = H.ease.out(H.clamp(lt / 0.35));
      clipHalf(ctx, -1, () => {
        const cord = bez([200, 1080], [120, 1260], [400, 1220], [330, 1420], 40);
        ctx.save(); ctx.strokeStyle = '#2e3326'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); cord.forEach(([x, y], i) => { const wv = Math.sin(i * 1.4) * 10; i ? ctx.lineTo(x + wv, y) : ctx.moveTo(x, y); }); ctx.stroke(); ctx.restore();
        milPhone(ctx, 240 - (1 - sl) * 300, 1040, 0.95, t, t > w(12, 'settled') - 0.2 && t < P_[12].e);
        milPhone(ctx, 300 - (1 - sl) * 300, 1460, 0.95, t, t > w(12, 'settled') - 0.2 && t < P_[12].e, -1);
      });
      clipHalf(ctx, 1, () => { person(ctx, 810 + (1 - sl) * 300, 1600, 0.62, { ...PAK, flip: -1, look: [-0.5, -0.3], brows: 'smug', mouth: t > w(13, 'thanks') - 0.1 ? 'smile' : 'flat' }); });
      label(ctx, 'INDIA SAYS', 270, 330, 52, t, P_[12].s - 0.05, PAL.paper);
      label(ctx, 'PAKISTAN', 810, 330, 56, t, w(13, 'pakistan') - 0.15, PAL.paper);
      const md = pop(t, w(12, 'military') - 0.15);
      if (md.s > 0) { ctx.save(); ctx.translate(270, 560); ctx.scale(md.sx, md.sy); still(ctx, 'MILITARY', 0, 0, 72); still(ctx, 'TO MILITARY', 0, 92, 64); ctx.restore(); }
      label(ctx, 'DIRECTLY', 270, 760, 46, t, w(12, 'directly') - 0.15, '#e9e0f5');
      textBubble(ctx, 810, 700, 460, 260, [820, 960], ['THANK YOU,', 'WASHINGTON'], 54, t, w(13, 'thanks') - 0.2);
      vign(ctx, 0.3);
    } },

    // 8 VICTORY: both claim victory
    { s: P_[14].s, draw(ctx, t) {
      splitBg(ctx, '#c9cfdc', '#d8cfbf');
      const tv = w(14, 'claim') - 0.2;
      person(ctx, 270, 1600, 0.62, { ...IND, look: [0.3, -0.6], brows: 'smug', mouth: 'smile' });
      person(ctx, 810, 1600, 0.62, { ...PAK, flip: -1, look: [-0.3, -0.6], brows: 'smug', mouth: 'smile' });
      [270, 810].forEach((x, i) => { const p = pop(t, tv + i * 0.1); if (p.s > 0) { ctx.save(); ctx.translate(x, 860); ctx.scale(p.sx, p.sy); trophy(ctx, 0, 0, 1.4); ctx.restore(); sparkle(ctx, x - 110, 760, 22 * p.s, C.butter, t * 2); sparkle(ctx, x + 120, 840, 16 * p.s, C.white, -t * 2); } });
      big(ctx, 'BOTH SIDES', 540, 330, 120, t, w(14, 'both') - 0.15);
      label(ctx, 'CLAIM VICTORY', 540, 480, 62, t, w(14, 'victory') - 0.15, '#ffe2a6');
      vign(ctx, 0.3);
    } },

    // 9 END: loop to the hook frame
    { s: P_[15].s, draw(ctx, t) {
      hookFrame(ctx, t - P_[15].s + 1.0, { eyes: 'normal', brows: 'worried' });
      const q = pop(t, w(15, 'who') - 0.15);
      if (q.s > 0) { ctx.save(); ctx.translate(540, 290); ctx.scale(q.sx, q.sy); still(ctx, 'WHO REALLY', 0, 0, 120, { fill: '#ffe2a6' }); still(ctx, 'ENDED IT?', 0, 140, 124); ctx.restore(); }
      if (t > w(15, 'war') + 0.1) label(ctx, 'COMMENT BELOW', 540, 1620, 54, t, w(15, 'war') + 0.1, PAL.paper);
      vign(ctx, 0.3);
    } },
  ];

  // transition: a soft dusk-cloud band sweeps down with anime speed streaks
  function cloudWipe(ctx, u, drawB) {
    const e = H.ease.inOut(H.clamp(u)), edge = -300 + e * (HH + 600);
    ctx.save(); ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(W, -10); ctx.lineTo(W, edge - 120); ctx.lineTo(0, edge + 120); ctx.closePath(); ctx.clip(); drawB(); ctx.restore();
    const band = new Path2D(); band.moveTo(0, edge + 60); band.lineTo(W, edge - 180); band.lineTo(W, edge - 60); band.lineTo(0, edge + 180); band.closePath();
    ctx.fillStyle = '#e9e2d6'; ctx.fill(band); ol(ctx, band, 4);
    const r = H.rng(Math.floor(u * 30) + 3); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineCap = 'round';
    for (let i = 0; i < 14; i++) { const x = r.range(0, W), y = edge + 120 - x * 0.222 + r.range(-160, 160); ctx.lineWidth = r.range(3, 7); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + r.range(80, 200), y - r.range(18, 44)); ctx.stroke(); }
    ctx.restore();
  }
  const CUTS = scenes.slice(1).map((sc) => { const prev = P_.filter((p) => p.e <= sc.s + 0.01).pop(); return { t: (prev.e + sc.s) / 2 }; });
  const CUTW = 0.36;
  function explainer(ctx, W_, H_, t0) {
    const t = q15(t0);
    let i = 0; for (let j = 0; j < CUTS.length; j++) if (t >= CUTS[j].t - CUTW / 2) i = j + 1;
    const c = CUTS[i - 1];
    if (c && t < c.t + CUTW / 2) { scenes[i - 1].draw(ctx, t); cloudWipe(ctx, (t - (c.t - CUTW / 2)) / CUTW, () => scenes[i].draw(ctx, t)); }
    else scenes[i].draw(ctx, t);
  }
  function thumbnail(ctx) { scenes[0].draw(ctx, 1.2); }

  function scoreSound(k) {
    const pop_ = (at, f = 600, g = 0.5, pan = 0, minor = true) => k.play('pop', at, { f, gain: g, pan, minor });
    const hit = (at) => { k.play('thud', at, { f: 110, gain: 0.5 }); pop_(at, 500, 0.5, 0, false); };
    CUTS.forEach((c) => { k.noise(c.t - 0.2, { dur: 0.42, color: 'pink', filter: 'bandpass', f: [[0, 1400], [0.42, 500]], q: 0.8, gain: 0.22, a: 0.06 }); });
    // hook: low wind, a phone buzz
    k.noise(0.0, { dur: 4.4, color: 'pink', filter: 'lowpass', f: 600, gain: 0.07, a: 0.05 });
    k.play('whoosh', 0.02, { dur: 0.5, gain: 0.2 }); for (let i = 0; i < 3; i++) k.play('tick', 0.1 + i * 0.09, { f: 180, gain: 0.14, minor: true });
    pop_(w(1, 'india') - 0.15, 560, 0.45, -0.3, false); pop_(w(1, 'pakistan') - 0.15, 640, 0.45, 0.3, false);
    // pahalgam: quiet
    k.play('ding', w(2, 'april') - 0.15, { f: 'E3', gain: 0.16 }); k.play('ding', w(2, 'twentysix') - 0.1, { f: 'B3', gain: 0.12 }); pop_(w(2, 'pahalgam') - 0.15, 600, 0.3);
    // sides
    k.play('whoosh', P_[3].s, { dur: 0.4, gain: 0.25 }); pop_(w(3, 'militants') - 0.15, 600, 0.3, -0.3); pop_(w(3, 'pakistan') - 0.2, 620, 0.5, -0.3, false); pop_(w(4, 'denies') - 0.15, 620, 0.5, 0.3, false);
    // strikes
    hit(w(5, 'may') - 0.15); const t9 = w(5, 'nine') - 0.2, span = w(6, 'twentyfive') - t9;
    for (let i = 0; i < 9; i++) pop_(t9 + i * span / 9, 480 + i * 30, 0.32, -0.4);
    for (let i = 0; i < 6; i++) k.play('tick', w(6, 'twentyfive') + i * 0.22, { f: 900, gain: 0.09, minor: true });
    // act of war
    pop_(w(7, 'civilians') - 0.2, 600, 0.45, 0, false); k.play('stamp', w(8, 'act') - 0.15, { gain: 0.55 });
    // four days
    hit(w(9, 'four') - 0.15); k.play('whoosh', w(9, 'drones') - 0.1, { dur: 0.8, gain: 0.2, pan: -0.4 }); k.play('whoosh', w(9, 'missiles') - 0.2, { dur: 0.8, gain: 0.2, pan: 0.4 });
    for (let i = 0; i < 4; i++) k.play('tick', P_[9].s + i * (P_[10].s - P_[9].s) * 0.85 / 4, { f: 520, gain: 0.12, minor: true });
    // post
    hit(w(10, 'may') - 0.15); pop_(w(10, 'president') - 0.15, 600, 0.3); k.play('ding', w(10, 'posts') - 0.2, { f: 'G4', gain: 0.22 }); k.play('ding', w(10, 'ceasefire') - 0.1, { f: 'C5', gain: 0.18 });
    pop_(w(11, 'before') - 0.1, 520, 0.35, -0.3); pop_(w(11, 'before') + 0.0, 560, 0.35, 0.3); k.play('stamp', w(11, 'government') - 0.15, { gain: 0.5 });
    // accounts
    k.play('whoosh', P_[12].s, { dur: 0.4, gain: 0.25 }); for (let i = 0; i < 6; i++) k.play('tick', w(12, 'settled') - 0.2 + i * 0.1, { f: 1300, gain: 0.07, minor: true });
    pop_(w(12, 'military') - 0.15, 600, 0.45, -0.3, false); pop_(w(13, 'thanks') - 0.2, 640, 0.45, 0.3, false);
    // victory
    hit(w(14, 'both') - 0.15); k.play('ding', w(14, 'claim') - 0.2, { f: 'E4', gain: 0.2, pan: -0.3 }); k.play('ding', w(14, 'claim') - 0.1, { f: 'E4', gain: 0.2, pan: 0.3 });
    // end
    pop_(w(15, 'who') - 0.15, 600, 0.45, 0, false); k.play('ding', w(15, 'war') + 0.2, { f: 'C5', gain: 0.24 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
