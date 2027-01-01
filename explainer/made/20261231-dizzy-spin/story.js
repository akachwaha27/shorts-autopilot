// ===== Claymation Set, "evening den" palette (sage-teal wall, honey wood, terracotta hoodie, coral inner-ear set, slate night, mauve stage), vertical 1080x1920:
// "Why do you get dizzy?" (semicircular canals: fluid lags, catches up, keeps swirling after you stop, hairs bend the other way; eyes flick,
// room turns; Nigmatullina et al. 2013, Imperial College: 29 ballet dancers vs 20 rowers spun in a dark room, dizzy feeling shorter, a cerebellum
// area smaller in dancers) =====
// Plasticine stop-motion on twos (12 fps). Clay engine carried over from Zorbly's 20261213-moldy-bread / 20261226-eiffel-sold;
// every set, character, prop and scene here is new.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09%?!')); } catch (e) { /* render anyway */ }
  const P = [{"s": 0.25, "e": 3.42, "t": "Why do you get dizzy? Your ears keep spinning after you stop.", "w": [["why", 0.25], ["do", 0.45], ["you", 0.58], ["get", 0.78], ["dizzy", 0.98], ["your", 1.31], ["ears", 1.57], ["keep", 1.84], ["spinning", 2.1], ["after", 2.63], ["you", 2.96], ["stop", 3.16]]}, {"s": 3.76, "e": 6.82, "t": "Deep in each ear are three tiny loops, filled with fluid.", "w": [["deep", 3.76], ["in", 4.04], ["each", 4.17], ["ear", 4.44], ["are", 4.65], ["three", 4.85], ["tiny", 5.19], ["loops", 5.46], ["filled", 5.8], ["with", 6.21], ["fluid", 6.48]]}, {"s": 7.07, "e": 9.9, "t": "Inside, tiny hairs sway in it, like seaweed.", "w": [["inside", 7.07], ["tiny", 7.57], ["hairs", 7.9], ["sway", 8.32], ["in", 8.65], ["it", 8.82], ["like", 8.99], ["seaweed", 9.32]]}, {"s": 10.35, "e": 14.17, "t": "Start spinning, and the fluid lags behind, and bends the hairs.", "w": [["start", 10.35], ["spinning", 10.73], ["and", 11.34], ["the", 11.57], ["fluid", 11.8], ["lags", 12.18], ["behind", 12.49], ["and", 12.95], ["bends", 13.18], ["the", 13.56], ["hairs", 13.79]]}, {"s": 14.51, "e": 16.26, "t": "That's the signal: you're turning.", "w": [["thats", 14.51], ["the", 14.84], ["signal", 15.05], ["youre", 15.45], ["turning", 15.79]]}, {"s": 16.76, "e": 19.93, "t": "Keep spinning, and the fluid catches up. The hairs straighten.", "w": [["keep", 16.76], ["spinning", 17.02], ["and", 17.52], ["the", 17.71], ["fluid", 17.9], ["catches", 18.22], ["up", 18.66], ["the", 18.79], ["hairs", 18.98], ["straighten", 19.3]]}, {"s": 20.81, "e": 21.66, "t": "Then you stop.", "w": [["then", 20.81], ["you", 21.12], ["stop", 21.35]]}, {"s": 22.27, "e": 23.55, "t": "But the fluid doesn't.", "w": [["but", 22.27], ["the", 22.5], ["fluid", 22.72], ["doesnt", 23.1]]}, {"s": 23.81, "e": 26.2, "t": "It keeps swirling, like tea after you stir it.", "w": [["it", 23.81], ["keeps", 23.94], ["swirling", 24.27], ["like", 24.8], ["tea", 25.07], ["after", 25.27], ["you", 25.6], ["stir", 25.8], ["it", 26.06]]}, {"s": 26.77, "e": 28.45, "t": "Now the hairs bend the other way.", "w": [["now", 26.77], ["the", 26.96], ["hairs", 27.16], ["bend", 27.48], ["the", 27.74], ["other", 27.93], ["way", 28.26]]}, {"s": 28.91, "e": 31.17, "t": "Your brain feels a spin that isn't happening.", "w": [["your", 28.91], ["brain", 29.16], ["feels", 29.48], ["a", 29.79], ["spin", 29.85], ["that", 30.1], ["isnt", 30.35], ["happening", 30.6]]}, {"s": 31.55, "e": 34.53, "t": "Your eyes flick sideways. The room turns. You wobble.", "w": [["your", 31.55], ["eyes", 31.83], ["flick", 32.11], ["sideways", 32.47], ["the", 33.04], ["room", 33.25], ["turns", 33.54], ["you", 33.89], ["wobble", 34.11]]}, {"s": 35.33, "e": 37.86, "t": "So how do ballet dancers spin and walk straight?", "w": [["so", 35.33], ["how", 35.46], ["do", 35.65], ["ballet", 35.78], ["dancers", 36.17], ["spin", 36.63], ["and", 36.89], ["walk", 37.08], ["straight", 37.34]]}, {"s": 38.42, "e": 43.38, "t": "In 2013, scientists spun 29 ballet dancers in the dark.", "w": [["in", 38.42], ["2013", 38.64], ["scientists", 39.09], ["spun", 40.22], ["29", 40.67], ["ballet", 40.9], ["dancers", 41.57], ["in", 42.36], ["the", 42.59], ["dark", 42.93]]}, {"s": 43.68, "e": 46.5, "t": "Their dizzy feeling faded faster than rowers' did.", "w": [["their", 43.68], ["dizzy", 44.02], ["feeling", 44.36], ["faded", 44.85], ["faster", 45.19], ["than", 45.6], ["rowers", 45.88], ["did", 46.29]]}, {"s": 46.65, "e": 49.82, "t": "And a brain area handling the spin signal was smaller.", "w": [["and", 46.65], ["a", 46.86], ["brain", 46.94], ["area", 47.3], ["handling", 47.59], ["the", 48.16], ["spin", 48.38], ["signal", 48.67], ["was", 49.1], ["smaller", 49.32]]}, {"s": 50.07, "e": 51.68, "t": "Training seems to turn it down.", "w": [["training", 50.07], ["seems", 50.58], ["to", 50.91], ["turn", 51.03], ["it", 51.29], ["down", 51.42]]}, {"s": 52.06, "e": 54.55, "t": "How many spins can you do before the room moves?", "w": [["how", 52.06], ["many", 52.26], ["spins", 52.52], ["can", 52.85], ["you", 53.04], ["do", 53.24], ["before", 53.37], ["the", 53.76], ["room", 53.96], ["moves", 54.22]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.t }));
  const w = (i, word, n = 0) => { const xs = P[i].w.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = {
    loops: P[1].s - 0.06, hairs: P[2].s - 0.06, start: P[3].s - 0.06, signal: P[4].s - 0.06, catchup: P[5].s - 0.06,
    stop: P[6].s - 0.3, doesnt: P[7].s - 0.06, tea: P[8].s - 0.06, other: P[9].s - 0.06, ghost: P[10].s - 0.06,
    eyes: P[11].s - 0.06, ballet: P[12].s - 0.08, study: P[13].s - 0.06, rowers: P[14].s - 0.06, brain: P[15].s - 0.06,
    train: P[16].s - 0.06, end: P[17].s - 0.08,
  };
  const SLIDE = 0.34;
  const C = { yellow: '#ffd34d', cream: '#f2e8d2', brick: '#b5503f', ink: '#2a1f1c', green: '#6f9a5e', blue: '#7fb6cc', mem: '#eab4a6', pink: '#e39aa0' };
  const SETS = {
    room: ['#6f9b93', '#a0704c', 13], ear: ['#d39a8c', '#9c5a52', 23], kitchen: ['#d9bc84', '#7d5b40', 33], night: ['#56668a', '#3b435e', 43],
    stage: ['#9a83a6', '#6b4f5c', 53], dark: ['#3a404f', '#2a2d36', 63], river: ['#8eb2c2', '#4f7288', 73],
  };
  // ---------- helpers ----------
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const step = (t) => Math.floor(t * 12 + 1e-6) / 12; // on twos
  const nrm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const LIGHT = nrm([-0.5, -0.66, 0.58]), HALF = nrm([LIGHT[0], LIGHT[1], LIGHT[2] + 1]);
  // ---------- clay engine (from the Claymation Set reference: heightfield-lit baked lumps) ----------
  const CLX = {};
  const cnz = () => CLX.nz || (CLX.nz = H.makeNoise(8));
  const bake = (key, w_, h_, o) => {
    if (CLX[key]) return CLX[key];
    const nz = cnz(), R = o.R || 14, pad = Math.ceil(R * 2 + 6);
    const W2 = Math.ceil(w_ + pad * 2), H2 = Math.ceil(h_ + pad * 2);
    const M = H.layer(W2, H2), mc = M.getContext('2d', { willReadFrequently: true });
    mc.translate(pad, pad); mc.fillStyle = '#fff'; mc.strokeStyle = '#fff'; o.draw(mc);
    const ds = 3, sw = Math.ceil(W2 / ds), sh = Math.ceil(H2 / ds);
    const Bs = H.layer(sw, sh), bsc = Bs.getContext('2d'); bsc.filter = `blur(${R / ds}px)`; bsc.drawImage(M, 0, 0, sw, sh);
    const B = H.layer(W2, H2), bc = B.getContext('2d', { willReadFrequently: true }); bc.drawImage(Bs, 0, 0, W2, H2);
    const md = mc.getImageData(0, 0, W2, H2).data, bd = bc.getImageData(0, 0, W2, H2).data;
    const Hh = new Float32Array(W2 * H2), A = new Float32Array(W2 * H2), lump = o.lump ?? 1.2, seed = o.seed || 1;
    for (let y = 0; y < H2; y++) for (let x = 0; x < W2; x++) {
      const i = y * W2 + x, a = bd[i * 4 + 3] / 255, ap = H.clamp((a - 0.42) / 0.58);
      A[i] = ap;
      if (!md[i * 4 + 3]) continue;
      Hh[i] = Math.sqrt(1 - (1 - ap) * (1 - ap)) * R * (o.dome ?? 1.1) + nz.n2(x * 0.025 + seed, y * 0.025) * lump + nz.n2(x * 0.11 + (o.boil || 0) * 1.7, y * 0.11 + seed) * 0.35;
    }
    (o.fps || []).forEach((f) => { // thumbprints
      const R2 = f[2], ang = f[3], ca = Math.cos(ang), sa = Math.sin(ang);
      for (let y = Math.max(0, Math.floor(f[1] + pad - R2)); y <= Math.min(H2 - 1, f[1] + pad + R2); y++) for (let x = Math.max(0, Math.floor(f[0] + pad - R2)); x <= Math.min(W2 - 1, f[0] + pad + R2); x++) {
        const dx0 = x - pad - f[0], dy0 = y - pad - f[1], dx = dx0 * ca + dy0 * sa, dy = (-dx0 * sa + dy0 * ca) * 1.45, d = Math.hypot(dx, dy);
        if (d >= R2) continue;
        Hh[y * W2 + x] += Math.sin(d * 1.6 + nz.n2(dx * 0.06 + ang, dy * 0.06) * 2.5) * 0.22 * Math.pow(1 - d / R2, 1.5) * H.smooth(-0.6, 0.4, Math.cos(Math.atan2(dy, dx) - ang * 2));
      }
    });
    (o.marks || []).forEach((m) => { // tool marks / grooves
      const ax = m[0] + pad, ay = m[1] + pad, bx = m[2] + pad, by = m[3] + pad, vx = bx - ax, vy = by - ay, L2 = vx * vx + vy * vy || 1, dep = m[4] || 1.2;
      for (let y = Math.max(0, Math.floor(Math.min(ay, by) - 9)); y <= Math.min(H2 - 1, Math.max(ay, by) + 9); y++) for (let x = Math.max(0, Math.floor(Math.min(ax, bx) - 9)); x <= Math.min(W2 - 1, Math.max(ax, bx) + 9); x++) {
        const u = H.clamp(((x - ax) * vx + (y - ay) * vy) / L2), d = Math.hypot(x - ax - vx * u, y - ay - vy * u);
        if (d > 8) continue;
        Hh[y * W2 + x] += Math.sin(Math.PI * Math.min(1, u * 1.05 + 0.02)) * (-dep * Math.exp((-d * d) / (o.markW || 3.2)) + 0.4 * dep * Math.exp(-((d - 3.4) ** 2) / 2));
      }
    });
    const out = mc.createImageData(W2, H2), od = out.data, base = H.hex(o.color), sss = o.sss || [1.12, 0.92, 0.85];
    for (let y = 1; y < H2 - 1; y++) for (let x = 1; x < W2 - 1; x++) {
      const i = y * W2 + x, ma = md[i * 4 + 3];
      if (!ma) continue;
      const n = nrm([-(Hh[i + 1] - Hh[i - 1]) * 0.5, -(Hh[i + W2] - Hh[i - W2]) * 0.5, 1]);
      const diff = H.clamp((n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2] + 0.42) / 1.42);
      const spec = Math.pow(Math.max(0, n[0] * HALF[0] + n[1] * HALF[1] + n[2] * HALF[2]), 26) * (o.spec ?? 0.3);
      const k = (0.3 + 0.86 * diff) * (0.72 + 0.28 * Math.min(1, A[i] * 1.4)), sh2 = 1 - diff, k4 = i * 4;
      od[k4] = Math.min(255, base[0] * k * (1 + (sss[0] - 1) * sh2) + spec * 255);
      od[k4 + 1] = Math.min(255, base[1] * k * (1 + (sss[1] - 1) * sh2) + spec * 245);
      od[k4 + 2] = Math.min(255, base[2] * k * (1 + (sss[2] - 1) * sh2) + spec * 230);
      od[k4 + 3] = ma;
    }
    const O = H.layer(W2, H2); O.getContext('2d').putImageData(out, 0, 0); O.pad = pad; O.w = w_; O.h = h_;
    return (CLX[key] = O);
  };
  // place a sprite: (x,y) = top-left of its shape box; (ax,ay) = local anchor for squash/rotate
  const place = (ctx, spr, x, y, o = {}) => {
    if (!spr) return;
    const ax = o.ax ?? spr.w / 2, ay = o.ay ?? spr.h;
    ctx.save();
    if (o.shadow !== false) { const s = o.shadow || {}; ctx.shadowColor = `rgba(40,20,10,${s.a ?? 0.4})`; ctx.shadowBlur = s.blur ?? 10; ctx.shadowOffsetX = s.dx ?? 6; ctx.shadowOffsetY = s.dy ?? 7; }
    if (o.alpha != null) ctx.globalAlpha = o.alpha;
    ctx.translate(x + ax, y + ay); if (o.rot) ctx.rotate(o.rot); ctx.scale(o.sx ?? 1, o.sy ?? 1); ctx.translate(-ax, -ay);
    ctx.drawImage(spr, -spr.pad, -spr.pad); ctx.restore();
  };
  // place by a local anchor point at screen (px,py)
  const at = (ctx, spr, px, py, ax, ay, o = {}) => place(ctx, spr, px - ax, py - ay, Object.assign({ ax, ay }, o));
  const prn = (seed, w_, h_, n, R) => { const r = H.rng(seed); return Array.from({ length: n }, () => [r.range(w_ * 0.15, w_ * 0.85), r.range(h_ * 0.15, h_ * 0.85), R * r.range(0.7, 1.2), r() * 50]); };
  const FR = (px) => `700 ${px}px "Fredoka"`;
  const mctx = () => CLX.m || (CLX.m = H.layer(4, 4).getContext('2d'));
  const fontOK = () => { try { return document.fonts.check(FR(60)); } catch (e) { return true; } };
  const glyph = (ch, px, col) => {
    if (!fontOK()) return null; // never cache a fallback-font glyph
    const c = mctx(); c.font = FR(px); const gw = Math.ceil(c.measureText(ch).width) + 4, gh = Math.ceil(px * 1.05);
    return bake('g' + ch + px + col, gw, gh, { R: Math.max(4, px * 0.075), dome: 1.3, lump: 0.8, seed: ch.charCodeAt(0), color: col, draw: (x) => { x.font = FR(px); x.fillText(ch, 2, px * 0.82); }, fps: px > 60 ? prn(ch.charCodeAt(0) + px, gw, gh, 1, px * 0.18) : [] });
  };
  const wordW = (str, px) => { const c = mctx(); c.font = FR(px); let s = 0; for (const ch of str) s += c.measureText(ch).width + px * 0.04; return s; };
  const SEQ = [[0.5, 0.42], [1.16, 0.8], [0.9, 1.14], [1.04, 0.97], [1, 1]];
  // stepped life of a piece: null before st; pops on (squash & stretch); after en it falls off / slides away
  const life = (tq, st, en = 99, seed = 0, mode = 'fall') => {
    if (tq + 1e-6 < st) return null;
    const k = Math.floor((tq - st) * 12 + 1e-6), e = st <= -1 ? [1, 1] : SEQ[Math.min(4, k >> 1)];
    let dx = 0, dy = 0, rot = 0;
    if (tq >= en) {
      const d = tq - en + 1 / 12;
      if (mode === 'fall') { dy = 2400 * d * d; rot = ((((seed * 37) % 10) / 10) - 0.5) * d * 5; }
      else if (mode === 'up') dy = -2600 * d * d;
      else if (mode === 'shrink') { const s = Math.max(0, 1 - d * 5); if (s <= 0) return null; return { sx: s, sy: s, dx: 0, dy: 0, rot: 0 }; }
      if (dy > 1800 || dy < -1800) return null;
    }
    return { sx: e[0], sy: e[1], dx, dy, rot };
  };
  // pressed clay letters; str centred at cx when align='c'
  const word = (ctx, tq, str, x, y, px, st, en, cols, o = {}) => {
    const c = mctx(); c.font = FR(px);
    if (o.align === 'c') x -= wordW(str, px) / 2;
    let cx = x, i = 0;
    for (const ch of str) {
      const gw = c.measureText(ch).width;
      if (ch !== ' ') {
        const L = life(tq, st + i * (o.step ?? 1 / 24), en == null ? 99 : en + i * (1 / 24), i + (o.seed || 0), o.mode || 'fall');
        if (L) {
          const jr = H.rng(ch.charCodeAt(0) * 7 + i + (o.seed || 0));
          const col = typeof cols === 'string' ? cols : cols[i % cols.length];
          place(ctx, glyph(ch, px, col), cx + L.dx, y - px * 0.82 + L.dy, { sx: L.sx, sy: L.sy, rot: (jr() - 0.5) * 0.12 + L.rot, shadow: { blur: px * 0.09, dx: px * 0.05, dy: px * 0.07, a: 0.45 } });
        }
      }
      cx += gw + px * 0.04; i++;
    }
  };
  // smooth closed path through points (midpoint quadratics)
  const smoothPath = (c, pts, sx = 1, sy = 1, ox = 0, oy = 0) => {
    const n = pts.length, p = (i) => [pts[(i + n) % n][0] * sx + ox, pts[(i + n) % n][1] * sy + oy];
    c.beginPath(); const m0 = p(0), m1 = p(1); c.moveTo((m0[0] + m1[0]) / 2, (m0[1] + m1[1]) / 2);
    for (let i = 1; i <= n; i++) { const a = p(i), b = p(i + 1); c.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
    c.closePath();
  };
  const polyline = (c, pts) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); };
  const along = (pts, u) => { // point at fraction u of a polyline
    let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
    let d = H.clamp(u) * L; for (let i = 0; i < seg.length; i++) { if (d <= seg[i] || i === seg.length - 1) { const k = seg[i] ? d / seg[i] : 0; return [H.lerp(pts[i][0], pts[i + 1][0], k), H.lerp(pts[i][1], pts[i + 1][1], k)]; } d -= seg[i]; }
    return pts[pts.length - 1];
  };
  const bez = (a, c1, b, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * c1[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * c1[1] + u * u * b[1]]; });
  const contact = (ctx, cx, cy, rx, ry, a = 0.4) => { ctx.save(); ctx.globalAlpha = a; ctx.filter = 'blur(10px)'; ctx.fillStyle = 'rgb(60,25,10)'; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.fill(); ctx.restore(); };

  // ---------- camera by keyframes [t, cx, cy, z] (eased), drift, shake, punches; stepped on twos ----------
  function camKF(ctx, tq, kf, shake = 0, punches = []) {
    let a = kf[0], b = kf[kf.length - 1];
    for (let i = 0; i < kf.length - 1; i++) if (tq >= kf[i][0] && tq <= kf[i + 1][0]) { a = kf[i]; b = kf[i + 1]; break; }
    if (tq > kf[kf.length - 1][0]) a = b;
    if (tq < kf[0][0]) b = a;
    const u = a === b ? 1 : EI(tq, a[0], b[0]);
    let cx = H.lerp(a[1], b[1], u), cy = H.lerp(a[2], b[2], u), z = H.lerp(a[3], b[3], u);
    punches.forEach((tp) => { if (tq >= tp && tq < tp + 0.35) z *= [1.06, 1.04, 1.02, 1.01][Math.min(3, Math.floor((tq - tp) * 12))]; });
    const dx = Math.sin(tq * 0.9) * 11, dy = Math.cos(tq * 0.67) * 9;
    const GZ = 1.12; // global framing: subjects fill the 9:16 frame, captions fall on the lower body/table
    ctx.translate(540 + dx + shake, 960 + dy + shake * 0.5); ctx.scale(z * GZ, z * GZ); ctx.translate(-cx, -cy);
  }
  const shakeAt = (tq, t0, dur = 0.45, amp = 14) => (tq >= t0 && tq < t0 + dur ? (Math.floor(tq * 12) % 2 ? 1 : -1) * amp * (1 - (tq - t0) / dur) : 0);
  const blinkAt = (tq, seed) => { const per = 2.3 + (seed % 5) * 0.37, q = (tq + seed * 0.71) % per; return q < 0.17; };
  const popK = (tq, st) => { if (tq < st) return 0; const k = Math.floor((tq - st) * 12 + 1e-6); return SEQ[Math.min(4, k >> 1)][0]; };

  const setLayer = (name) => CLX['set' + name] || (CLX['set' + name] = (() => {
    const [wc, tc, sd] = SETS[name], nz = cnz();
    const Cv = H.layer(W, HH), c = Cv.getContext('2d');
    const wall = bake('wall' + name, 540, 960, { R: 3, dome: 0, lump: 2.6, seed: sd, color: wc, spec: 0.1, draw: (x) => x.fillRect(-20, -20, 580, 1000), fps: prn(sd, 540, 900, 9, 18), marks: (() => { const r = H.rng(sd + 1); return Array.from({ length: 5 }, () => { const x = r.range(20, 520), y = r.range(30, 560), a = r() * TAU, l = r.range(30, 70); return [x, y, x + Math.cos(a) * l, y + Math.sin(a) * l, 1.0]; }); })(), markW: 6 });
    c.save(); c.filter = 'blur(2.2px)'; c.drawImage(wall, -wall.pad * 2, -wall.pad * 2, wall.width * 2, wall.height * 2); c.restore();
    const g = c.createRadialGradient(540, 620, 60, 540, 760, 1250); g.addColorStop(0, 'rgba(255,240,205,0.26)'); g.addColorStop(1, 'rgba(15,20,35,0.38)');
    c.fillStyle = g; c.fillRect(0, 0, W, HH);
    const tab = bake('table' + name, 600, 400, { R: 12, dome: 1.0, lump: 1.8, seed: sd + 5, color: tc, draw: (x) => { x.beginPath(); x.moveTo(0, 10); for (let X = 0; X <= 600; X += 12) x.lineTo(X, 5 + nz.n2(X * 0.02, sd) * 5); x.lineTo(600, 460); x.lineTo(0, 460); x.closePath(); x.fill(); }, fps: prn(sd + 6, 600, 360, 5, 18), marks: (() => { const r = H.rng(sd + 7); return Array.from({ length: 5 }, () => { const x = r.range(30, 560), y = r.range(40, 330), a = r() * TAU, l = r.range(30, 60); return [x, y, x + Math.cos(a) * l, y + Math.sin(a) * l, 1.2]; }); })(), markW: 8 });
    c.save(); c.shadowColor = 'rgba(40,20,10,0.4)'; c.shadowBlur = 40; c.shadowOffsetY = -14; c.drawImage(tab, -20 - tab.pad * 2, 1170 - tab.pad * 2, tab.width * 2, tab.height * 2); c.restore();
    const g2 = c.createLinearGradient(0, 1260, 0, HH); g2.addColorStop(0, 'rgba(40,15,10,0)'); g2.addColorStop(1, 'rgba(40,15,10,0.45)');
    c.fillStyle = g2; c.fillRect(0, 1260, W, HH - 1260);
    return Cv;
  })());
  // ---------- clay coils (rolled-clay threads, arrows): shadow, body, highlight ----------
  function coil(ctx, pts, wd, col, u = 1, o = {}) {
    if (u <= 0 || pts.length < 2) return;
    let L = 0; const seg = [0]; for (let i = 1; i < pts.length; i++) { L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(L); }
    const lim = L * H.clamp(u), q = [pts[0]];
    for (let i = 1; i < pts.length; i++) { if (seg[i] <= lim) q.push(pts[i]); else { const k = (lim - seg[i - 1]) / (seg[i] - seg[i - 1] || 1); q.push([H.lerp(pts[i - 1][0], pts[i][0], k), H.lerp(pts[i - 1][1], pts[i][1], k)]); break; } }
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.save(); ctx.translate(wd * 0.18, wd * 0.24); ctx.strokeStyle = 'rgba(40,20,10,0.35)'; ctx.lineWidth = wd * 1.05; ctx.filter = `blur(${Math.max(1, wd * 0.25)}px)`; polyline(ctx, q); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = H.rgba(H.mix(col, '#1b120c', 0.35)); ctx.lineWidth = wd; polyline(ctx, q); ctx.stroke();
    ctx.strokeStyle = col; ctx.lineWidth = wd * 0.72; ctx.save(); ctx.translate(-wd * 0.06, -wd * 0.08); polyline(ctx, q); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = H.rgba(H.mix(col, '#ffffff', 0.55), 0.7); ctx.lineWidth = wd * 0.22; ctx.save(); ctx.translate(-wd * 0.18, -wd * 0.22); polyline(ctx, q); ctx.stroke(); ctx.restore();
    if (o.tipBall && u > 0.02) { const e = q[q.length - 1]; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(e[0], e[1], wd * 0.62, 0, TAU); ctx.fill(); }
    ctx.restore();
  }

  const ell = (c, x, y, rx, ry, a = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, TAU); c.fill(); };
  const B = {
    eyeW: () => bake('eyeW', 100, 116, { R: 14, dome: 1.2, lump: 0.3, seed: 71, color: '#f6f0e6', sss: [1.03, 1, 1], spec: 0.6, draw: (c) => ell(c, 50, 58, 50, 58) }),
    pupil: () => bake('pupil', 52, 52, { R: 9, dome: 1.5, lump: 0.2, seed: 72, color: '#231c22', spec: 1.0, draw: (c) => ell(c, 26, 26, 26, 26) }),
    brow: (col) => bake('brow' + col, 120, 40, { R: 7, dome: 1.3, lump: 0.5, seed: 143, color: col, draw: (c) => { c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(12, 26); c.quadraticCurveTo(60, 12, 108, 22); c.stroke(); } }),
    mouth: (kind) => bake('m' + kind, 160, 90, { R: 7, dome: 1.3, lump: 0.4, seed: 140, color: '#7a2b33', draw: (c) => {
      c.lineWidth = 18; c.lineCap = 'round'; c.beginPath();
      if (kind === 'smile') { c.moveTo(18, 22); c.quadraticCurveTo(80, 78, 142, 22); c.stroke(); }
      else if (kind === 'smirk') { c.moveTo(22, 44); c.quadraticCurveTo(84, 58, 140, 18); c.stroke(); }
      else if (kind === 'flat') { c.moveTo(30, 44); c.quadraticCurveTo(80, 52, 130, 44); c.stroke(); }
      else if (kind === 'worry') { c.moveTo(20, 56); c.bezierCurveTo(50, 26, 70, 62, 92, 40); c.quadraticCurveTo(114, 26, 140, 50); c.stroke(); }
      else if (kind === 'frown') { c.moveTo(28, 64); c.quadraticCurveTo(80, 20, 132, 64); c.stroke(); }
      else if (kind === 'O') { ell(c, 80, 46, 30, 38); }
      else if (kind === 'blow') { ell(c, 80, 46, 18, 18); }
    } }),
    coat: (col) => bake('coat' + col, 340, 430, { R: 16, lump: 1.4, seed: 201, color: col, draw: (c) => { c.beginPath(); c.moveTo(40, 80); c.quadraticCurveTo(40, 10, 115, 8); c.lineTo(225, 8); c.quadraticCurveTo(300, 10, 300, 80); c.lineTo(322, 430); c.lineTo(18, 430); c.closePath(); c.fill(); }, marks: [[170, 14, 118, 210, 1.6], [170, 14, 222, 210, 1.6], [170, 230, 170, 420, 1.0]], fps: prn(202, 340, 430, 2, 26) }),
    shirt: () => bake('shirt', 110, 170, { R: 8, lump: 0.6, seed: 205, color: '#e9e0cc', draw: (c) => { c.beginPath(); c.moveTo(0, 0); c.lineTo(110, 0); c.lineTo(55, 170); c.closePath(); c.fill(); } }),
    tie: (col) => bake('tie' + col, 44, 150, { R: 7, lump: 0.5, seed: 206, color: col, draw: (c) => { c.beginPath(); c.moveTo(10, 0); c.lineTo(34, 0); c.lineTo(28, 24); c.lineTo(40, 120); c.lineTo(22, 150); c.lineTo(4, 120); c.lineTo(16, 24); c.closePath(); c.fill(); } }),
    leg: (col) => bake('leg' + col, 92, 300, { R: 12, lump: 1.0, seed: 207, color: col, draw: (c) => { c.beginPath(); c.roundRect(0, 0, 92, 300, 30); c.fill(); } }),
    shoe: () => bake('shoe', 130, 60, { R: 10, lump: 0.6, seed: 208, color: '#2d2426', spec: 0.6, draw: (c) => ell(c, 65, 30, 65, 30) }),
    head: (col) => bake('head' + col, 220, 260, { R: 22, lump: 1.0, seed: 209, color: col, draw: (c) => ell(c, 110, 130, 110, 130), fps: prn(210, 220, 260, 2, 30) }),
    ear: (col) => bake('ear' + col, 50, 72, { R: 10, lump: 0.5, seed: 211, color: col, draw: (c) => ell(c, 25, 36, 25, 36) }),
    nose: (col) => bake('nose' + col, 64, 60, { R: 12, dome: 1.4, lump: 0.4, seed: 212, color: col, draw: (c) => ell(c, 32, 30, 32, 28) }),
    hair: (col) => bake('hair' + col, 244, 150, { R: 12, lump: 1.0, seed: 213, color: col, draw: (c) => { c.beginPath(); c.ellipse(122, 112, 122, 104, 0, Math.PI, TAU); c.lineTo(244, 140); c.quadraticCurveTo(150, 48, 70, 70); c.quadraticCurveTo(20, 90, 0, 140); c.closePath(); c.fill(); }, marks: [[60, 30, 140, 70, 1.2], [90, 18, 190, 60, 1.2], [130, 14, 225, 70, 1.0]] }),
    bald: (col) => bake('bald' + col, 244, 150, { R: 10, lump: 1.0, seed: 214, color: col, draw: (c) => { ell(c, 14, 104, 24, 40, -0.2); ell(c, 230, 104, 24, 40, 0.2); } }),
    must: (col) => bake('must' + col, 140, 46, { R: 7, lump: 0.6, seed: 215, color: col, draw: (c) => { ell(c, 40, 22, 38, 15, 0.22); ell(c, 100, 22, 38, 15, -0.22); } }),
    hand: (col) => bake('hand' + col, 72, 72, { R: 12, dome: 1.3, lump: 0.5, seed: 216, color: col, draw: (c) => ell(c, 36, 36, 36, 34) }),
    // ---- new sprites for this film ----
    puff: () => bake('puff', 130, 120, { R: 16, dome: 1.2, lump: 1.0, seed: 251, color: '#cfcbc4', draw: (c) => { ell(c, 45, 70, 42, 40); ell(c, 82, 52, 46, 44); ell(c, 70, 84, 40, 34); } }),
    seat: (col) => bake('seat' + col, 380, 110, { R: 14, dome: 1.1, lump: 1.0, seed: 301, color: col, draw: (c) => { c.beginPath(); c.roundRect(0, 0, 380, 110, 50); c.fill(); }, marks: [[30, 40, 350, 40, 1.2]] }),
    cback: (col) => bake('cback' + col, 330, 380, { R: 16, dome: 1.1, lump: 1.2, seed: 302, color: col, draw: (c) => { c.beginPath(); c.roundRect(0, 0, 330, 380, 90); c.fill(); }, marks: [[60, 80, 270, 80, 1.0], [60, 300, 270, 300, 1.0]], fps: prn(303, 330, 380, 2, 26) }),
    wheelS: () => bake('wheelS', 60, 60, { R: 9, dome: 1.2, lump: 0.4, seed: 304, color: '#2f2c30', spec: 0.7, draw: (c) => ell(c, 30, 30, 30, 30) }),
    earBig: () => bake('earBig', 520, 760, { R: 26, dome: 1.2, lump: 1.6, seed: 305, color: '#e0a985', draw: (c) => {
      c.beginPath(); c.moveTo(150, 60); c.bezierCurveTo(420, -40, 560, 240, 460, 420); c.bezierCurveTo(400, 540, 330, 560, 330, 660); c.bezierCurveTo(330, 760, 160, 780, 120, 640);
      c.bezierCurveTo(90, 560, 200, 560, 220, 470); c.bezierCurveTo(240, 380, 60, 360, 60, 220); c.bezierCurveTo(60, 120, 110, 75, 150, 60); c.fill();
    }, marks: [[170, 120, 380, 110, 3.2], [380, 110, 430, 300, 3.2], [430, 300, 340, 460, 3.2], [250, 300, 330, 380, 2.6]], markW: 14, fps: prn(306, 520, 760, 2, 40) }),
    blob: (col, k) => bake('blob' + col + k, 200, 160, { R: 18, dome: 1.2, lump: 1.0, seed: 307 + k, color: col, draw: (c) => ell(c, 100, 80, 100, 80), fps: prn(308 + k, 200, 160, 1, 26) }),
    brain: () => bake('brain', 600, 440, { R: 22, dome: 1.2, lump: 1.8, seed: 310, color: '#e3a3a6', sss: [1.1, 0.95, 0.92], draw: (c) => { ell(c, 290, 190, 285, 178); ell(c, 330, 300, 190, 100); }, marks: (() => { const r = H.rng(311), m = []; for (let i = 0; i < 6; i++) { const x = r.range(60, 520), y = r.range(50, 350), a = r.range(-1.2, 1.2), l = r.range(50, 110); m.push([x, y, x + Math.cos(a) * l, y + Math.sin(a) * l, 2.4]); } m.push([40, 230, 540, 160, 3.0]); return m; })(), markW: 7 }),
    cereb: (col) => bake('cereb' + col, 240, 170, { R: 16, dome: 1.2, lump: 1.0, seed: 312, color: col, draw: (c) => ell(c, 120, 85, 120, 85), marks: [[30, 60, 210, 50, 1.8], [25, 95, 215, 90, 1.8], [40, 128, 200, 125, 1.8]], markW: 5 }),
    stem: () => bake('stem', 90, 220, { R: 12, lump: 0.8, seed: 313, color: '#d99396', draw: (c) => { c.beginPath(); c.roundRect(0, 0, 90, 220, 40); c.fill(); } }),
    cup: () => bake('cup', 460, 300, { R: 18, dome: 1.1, lump: 1.0, seed: 314, color: '#eef0ec', spec: 0.7, sss: [1.02, 1.02, 1.04], draw: (c) => { c.beginPath(); c.moveTo(20, 40); c.bezierCurveTo(30, 260, 380, 260, 390, 40); c.closePath(); c.fill(); c.lineWidth = 34; c.beginPath(); c.ellipse(400, 120, 52, 62, 0, -1.4, 1.6); c.stroke(); }, marks: [[60, 90, 350, 90, 1.4]] }),
    saucer: () => bake('saucer', 640, 130, { R: 14, dome: 1.0, lump: 0.8, seed: 315, color: '#e6e8e3', spec: 0.6, draw: (c) => ell(c, 320, 65, 320, 62) }),
    spoon: () => bake('spoon', 60, 420, { R: 8, dome: 1.2, lump: 0.3, seed: 316, color: '#b9c0c6', spec: 1.0, draw: (c) => { c.beginPath(); c.roundRect(20, 0, 20, 330, 10); c.fill(); ell(c, 30, 370, 30, 50); } }),
    tutu: (col) => bake('tutu' + col, 420, 120, { R: 14, dome: 1.0, lump: 1.0, seed: 317, color: col, draw: (c) => { c.beginPath(); c.moveTo(0, 60); for (let i = 0; i <= 14; i++) c.lineTo(i * 30, i % 2 ? 110 : 80); c.lineTo(420, 60); c.quadraticCurveTo(210, 0, 0, 60); c.fill(); }, marks: [[40, 70, 380, 70, 1.2], [100, 60, 80, 100, 1.0], [210, 50, 210, 100, 1.0], [320, 60, 340, 100, 1.0]] }),
    bun: (col) => bake('bun' + col, 110, 100, { R: 12, dome: 1.2, lump: 0.8, seed: 318, color: col, draw: (c) => ell(c, 55, 50, 55, 48), marks: [[20, 50, 90, 40, 1.6]] }),
    oar: () => bake('oar', 60, 560, { R: 8, lump: 0.6, seed: 319, color: '#c9a36a', draw: (c) => { c.beginPath(); c.roundRect(22, 0, 16, 440, 8); c.fill(); c.beginPath(); c.roundRect(0, 420, 60, 140, 20); c.fill(); } }),
    boat: () => bake('boat', 760, 120, { R: 12, lump: 0.8, seed: 320, color: '#e7e2d6', draw: (c) => { c.beginPath(); c.moveTo(0, 30); c.quadraticCurveTo(380, 0, 760, 30); c.quadraticCurveTo(380, 150, 0, 30); c.fill(); }, marks: [[40, 40, 720, 40, 1.4]] }),
    knob: () => bake('knob', 300, 300, { R: 16, dome: 1.3, lump: 0.8, seed: 321, color: '#5a6e86', spec: 0.6, draw: (c) => ell(c, 150, 150, 150, 150), marks: (() => { const m = []; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; m.push([150 + Math.cos(a) * 128, 150 + Math.sin(a) * 128, 150 + Math.cos(a) * 146, 150 + Math.sin(a) * 146, 2.0]); } return m; })() }),
    plate: () => bake('plate', 760, 360, { R: 14, lump: 1.0, seed: 322, color: '#e6dcc4', draw: (c) => { c.beginPath(); c.roundRect(0, 0, 760, 360, 30); c.fill(); } }),
    bar: (col) => bake('bar' + col, 600, 90, { R: 12, dome: 1.1, lump: 0.8, seed: 323, color: col, draw: (c) => { c.beginPath(); c.roundRect(0, 0, 600, 90, 40); c.fill(); } }),
    lamp: () => bake('lamp', 300, 200, { R: 12, lump: 0.8, seed: 324, color: '#c7b27a', spec: 0.5, draw: (c) => { c.beginPath(); c.moveTo(60, 0); c.lineTo(240, 0); c.lineTo(300, 200); c.lineTo(0, 200); c.closePath(); c.fill(); } }),
    sofa: () => bake('sofa', 900, 380, { R: 18, lump: 1.4, seed: 325, color: '#c9a35d', draw: (c) => { c.beginPath(); c.roundRect(0, 120, 900, 260, 50); c.fill(); c.beginPath(); c.roundRect(60, 0, 780, 200, 60); c.fill(); }, marks: [[450, 20, 450, 190, 2.0], [80, 230, 820, 230, 1.4]], fps: prn(326, 900, 380, 3, 30) }),
    frame: (col) => bake('frame' + col, 240, 300, { R: 10, lump: 0.8, seed: 327, color: col, draw: (c) => { c.beginPath(); c.roundRect(0, 0, 240, 300, 10); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.roundRect(30, 30, 180, 240, 6); c.fill(); } }),
    plant: () => bake('plant', 240, 420, { R: 12, lump: 1.0, seed: 328, color: '#5f8a57', draw: (c) => { for (let i = 0; i < 7; i++) { const a = -1.5 + (i - 3) * 0.32; c.save(); c.translate(120, 300); c.rotate(a + 1.57); ell(c, 0, -120, 30, 110); c.restore(); } } }),
    pot: () => bake('pot', 180, 160, { R: 12, lump: 0.8, seed: 329, color: '#b5674a', draw: (c) => { c.beginPath(); c.moveTo(0, 0); c.lineTo(180, 0); c.lineTo(150, 160); c.lineTo(30, 160); c.closePath(); c.fill(); }, marks: [[10, 30, 170, 30, 1.6]] }),
  };

  // ======================= characters (one clay rig, front view, with a turntable turn) =======================
  const CAST = {
    kid: { coat: '#cf6a4c', trou: '#3f5a78', skin: '#e0a985', hair: '#3a2a22', hood: true },
    dancer: { coat: '#c98fa0', trou: '#e8c8c0', skin: '#b98264', hair: '#2a1f1c', bun: true, tutu: '#eec3c8', slim: 0.78 },
    rower: { coat: '#4f7a8c', trou: '#35404a', skin: '#d9a27f', hair: '#8a6a4a', slim: 0.9 },
  };
  const HANG = { L: [-190, -330], R: [190, -330] };
  const pt = (x, y, s, lx, ly, flip) => [x + lx * s * (flip ? -1 : 1), y + ly * s];
  // local units: feet at (0,0), head centre (0,-800), shoulders (+-150,-650); o.turn = turntable angle (0 = facing us)
  function person(ctx, tq, who, x, y, s, o = {}) {
    const K = CAST[who], f = o.flip ? -1 : 1, br = 1 + Math.sin(tq * 2.4 + x * 0.01) * 0.012;
    const cs = Math.cos(o.turn || 0), back = cs < 0, tx = Math.max(0.34, Math.abs(cs));
    const L = o.L || HANG.L, R = o.R || HANG.R, sl = K.slim || 1;
    ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(s * f * tx, s * br);
    const sh = { blur: 10, dx: 5 * f, dy: 7, a: 0.38 };
    if (!o.seated) {
      const lk = o.legKick || 0;
      place(ctx, B.leg(K.trou), -100 * sl, -300 - lk, { shadow: sh, sx: sl }); place(ctx, B.leg(K.trou), 8 * sl, -300 + lk * 0.3, { shadow: sh, sx: sl });
      place(ctx, B.shoe(), -130 * sl, -42 - lk, { shadow: sh, sx: sl }); place(ctx, B.shoe(), 0, -42 + lk * 0.3, { shadow: sh, sx: sl });
    }
    ctx.save(); ctx.scale(sl, 1); place(ctx, B.coat(K.coat), -170, -690, { shadow: sh }); ctx.restore();
    if (K.hood && !back) coil(ctx, bez([-110, -672], [0, -600], [110, -672], 10), 40, H.rgba(H.mix(K.coat, '#2a1f1c', 0.15)), 1);
    if (K.tutu) place(ctx, B.tutu(K.tutu), -210, -360, { shadow: sh, sy: 1 + Math.sin(tq * 9) * 0.05 * (o.twirl || 0) });
    const hy = -800 + (o.nod || 0), hx = o.lean || 0;
    ctx.save(); ctx.translate(hx, 0); if (o.tilt) { ctx.translate(0, hy); ctx.rotate(o.tilt); ctx.translate(0, -hy); }
    place(ctx, B.ear(K.skin), -137, hy - 36, { shadow: false }); place(ctx, B.ear(K.skin), 87, hy - 36, { shadow: false });
    place(ctx, B.head(K.skin), -110, hy - 130, { shadow: sh });
    if (back) {
      place(ctx, B.head(K.hair), -112, hy - 134, { shadow: false, sx: 1.02, sy: 0.92 });
      if (K.bun) place(ctx, B.bun(K.hair), -55, hy - 190, { shadow: sh });
    } else {
      if (o.blush) { ctx.save(); ctx.globalAlpha = 0.5 * o.blush; ctx.fillStyle = '#d0605a'; ctx.filter = 'blur(8px)'; ell(ctx, -62, hy + 30, 30, 20); ell(ctx, 62, hy + 30, 30, 20); ctx.restore(); }
      place(ctx, B.hair(K.hair), -122, hy - 142, { shadow: { blur: 6, dx: 3, dy: 4, a: 0.3 } });
      if (K.bun) place(ctx, B.bun(K.hair), -55, hy - 205, { shadow: sh });
      const look = o.look || [0, 0];
      eyesC(ctx, tq, look[0] * 6, hy - 18, 0.42, [look[0] * f, look[1]], o.blink != null ? o.blink : blinkAt(tq, (who.length * 3) % 7), o.brow || 0, 230, K.hair, o.lid, o.browUp || 0, o.dizzy);
      place(ctx, B.nose(K.skin), -32, hy - 4, { shadow: { blur: 6, dx: 3, dy: 4, a: 0.3 } });
      const mk = o.mouth || 'flat'; at(ctx, B.mouth(mk), 0, hy + 92, 80, 46, { sx: 0.62, sy: 0.62, shadow: false });
    }
    ctx.restore();
    [[-1, L], [1, R]].forEach(([sd, hp]) => {
      if (!hp) return;
      const s0 = [sd * 150 * sl, -650], mid = [(s0[0] + hp[0]) / 2 + sd * 46, (s0[1] + hp[1]) / 2 + 26];
      coil(ctx, bez(s0, mid, hp, 16), 64 * (sl < 1 ? 0.8 : 1), K.coat, 1);
      at(ctx, B.hand(K.skin), hp[0], hp[1], 36, 36, { shadow: sh });
    });
    if (o.sweat) at(ctx, B.sweat(), 128, hy - 60 + ((tq * 60) % 40), 20, 30, { shadow: false });
    ctx.restore();
  }
  function eyesC(ctx, tq, x, y, s, look, blink, brow, gap, browCol, lid, bu = 0, dizzy = 0) {
    [-1, 1].forEach((sd) => {
      const ex = x + sd * gap / 2 * s, sy = blink && !dizzy ? 0.12 : (lid || 1);
      at(ctx, B.eyeW(), ex, y, 50, 58, { sx: s * 1.0, sy: s * sy, shadow: { blur: 6, dx: 3, dy: 4, a: 0.3 } });
      if (!blink || dizzy) {
        let lx = look[0], ly = look[1];
        if (dizzy) { const a = tq * 9 * dizzy + sd * 1.3; lx = Math.cos(a) * 0.9; ly = Math.sin(a) * 0.8; }
        at(ctx, B.pupil(), ex + lx * 20 * s, y + ly * 22 * s * (lid || 1), 26, 26, { sx: s, sy: s * Math.min(1, (lid || 1) + 0.25), shadow: false });
      }
      at(ctx, B.brow(browCol), ex, y - (lid && lid < 0.8 ? 46 : 78) * s - bu * s, 60, 20, { sx: s * (sd < 0 ? -1 : 1), sy: s, rot: sd * brow * 0.32, shadow: { blur: 5, dx: 2, dy: 3, a: 0.3 } });
    });
  }
  // ---------- swivel chair with the kid on it (x,y = floor point under the pole); turn spins chair + kid ----------
  function chairKid(ctx, tq, x, y, s, o = {}) {
    const turn = o.turn || 0, cs = Math.cos(turn), sn = Math.sin(turn), tx = Math.max(0.34, Math.abs(cs)), back = cs < 0;
    const seatY = y - 330 * s;
    contact(ctx, x, y + 4, 240 * s, 26 * s, 0.35);
    // star base: 5 legs rotating with the chair
    for (let i = 0; i < 5; i++) { const a = turn + i / 5 * TAU, ex = x + Math.sin(a) * 200 * s, ey = y - 30 * s + Math.cos(a) * 34 * s; coil(ctx, [[x, y - 60 * s], [ex, ey]], 30 * s, '#3b3a40', 1); at(ctx, B.wheelS(), ex, ey + 18 * s, 30, 30, { sx: s, sy: s, shadow: { blur: 5, dx: 2, dy: 3, a: 0.3 } }); }
    coil(ctx, [[x, y - 60 * s], [x, seatY + 20 * s]], 38 * s, '#55545c', 1);
    const drawBack = () => { ctx.save(); ctx.translate(x, seatY - 40 * s); ctx.scale(tx, 1); place(ctx, B.cback(o.chairC || '#5d7fa0'), -165 * s, -380 * s, { sx: s, sy: s, ax: 0, ay: 0, shadow: { blur: 12, dx: 6, dy: 8, a: 0.35 } }); ctx.restore(); };
    drawBack();
    const ps = s * 0.82;
    person(ctx, tq, o.who || 'kid', x + (o.dx || 0), seatY + 250 * ps, ps, Object.assign({ seated: true }, o.p || {}, { turn }));
    // legs dangling forward from the seat front (only when facing us)
    if (!back) {
      const lx = [-60, 60];
      lx.forEach((l, i) => { const sw = Math.sin(tq * 3 + i) * 6 * (o.swing || 1); place(ctx, B.leg(CAST[o.who || 'kid'].trou), x + (l * tx - 46) * ps + sw, seatY - 10 * s, { sx: ps * tx * 0.9, sy: ps * 0.62, ax: 0, ay: 0, shadow: { blur: 8, dx: 4, dy: 6, a: 0.35 } }); place(ctx, B.shoe(), x + (l * tx - 65) * ps + sw, seatY - 10 * s + 170 * ps, { sx: ps * tx, sy: ps, ax: 0, ay: 0 }); });
    }
    ctx.save(); ctx.translate(x, seatY); place(ctx, B.seat(o.seatC || '#3f5f80'), -190 * s * (0.6 + 0.4 * tx), -40 * s, { sx: s * (0.6 + 0.4 * tx), sy: s, ax: 0, ay: 0, shadow: { blur: 10, dx: 4, dy: 8, a: 0.35 } }); ctx.restore();
  }
  // motion swirl coils around a point (spin lines)
  function swirl(ctx, tq, cx, cy, r, n, col, sp = 4, wd = 14, ry = 0.35) {
    for (let i = 0; i < n; i++) { const a0 = tq * sp + i / n * TAU, pts = []; for (let k = 0; k <= 10; k++) { const a = a0 + k * 0.11; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * ry]); } coil(ctx, pts, wd, col, 1); }
  }
  // ---------- small helpers ----------
  const label = (ctx, tq, str, x, y, px, st, cols, o = {}) => word(ctx, tq, str, x, y, px, st, o.en == null ? 99 : o.en, cols, Object.assign({ align: 'c' }, o));
  function arrowCoil(ctx, a, b, wd, col, u) { const pts = [a, b]; coil(ctx, pts, wd, col, u); if (u >= 1) { const ang = Math.atan2(b[1] - a[1], b[0] - a[0]); coil(ctx, [[b[0] - Math.cos(ang - 0.6) * 60, b[1] - Math.sin(ang - 0.6) * 60], b, [b[0] - Math.cos(ang + 0.6) * 60, b[1] - Math.sin(ang + 0.6) * 60]], wd, col, 1); } }
  function clouds(ctx, tq, list) { list.forEach(([x, y, s, i, sp]) => at(ctx, B.cloud(i), x + Math.sin(tq * 0.3 + i) * 14 + tq * (sp || 6), y, 190, 75, { sx: s, sy: s, shadow: { blur: 14, dx: 6, dy: 8, a: 0.2 } })); }
  function stampWord(ctx, tq, str, x, y, px, st, rot, col) {
    if (tq < st) return; const k = popK(tq, st), sc = k ? (k > 1 ? 1.25 : k) : 1;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
    const wd = wordW(str, px) + 60; ctx.translate(0, 0);
    coil(ctx, [[-wd / 2, -px * 0.78], [wd / 2, -px * 0.78], [wd / 2, px * 0.34], [-wd / 2, px * 0.34], [-wd / 2, -px * 0.78]], 16, col, 1);
    word(ctx, tq, str, 0, px * 0.14, px, -9, 99, col, { align: 'c', seed: 77 });
    ctx.restore();
  }
  function checkMark(ctx, x, y, s, u) { coil(ctx, [[x - 90 * s, y], [x - 20 * s, y + 70 * s], [x + 110 * s, y - 90 * s]], 52 * s, C.green, u); }
  function redX(ctx, x, y, s, u) { coil(ctx, [[x - 90 * s, y - 90 * s], [x + 90 * s, y + 90 * s]], 48 * s, C.brick, H.clamp(u * 2)); coil(ctx, [[x + 90 * s, y - 90 * s], [x - 90 * s, y + 90 * s]], 48 * s, C.brick, H.clamp(u * 2 - 1)); }
  function moneyStack(ctx, x, y, n, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); for (let i = 0; i < n; i++) place(ctx, B.notes(), -140 * s, -i * 16 * s - 130 * s, { sx: s, sy: s, ax: 0, ay: 0, shadow: { blur: 6, dx: 3, dy: 4, a: 0.3 } }); ctx.restore(); }
  function deedAt(ctx, tq, x, y, s, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    place(ctx, B.deed(), -125, -160, { shadow: { blur: 10, dx: 5, dy: 7, a: 0.35 } });
    word(ctx, tq, 'DEED', 0, -72, 58, -9, 99, C.ink, { align: 'c', seed: 9 });
    ctx.restore();
  }
  function tagAt(ctx, tq, x, y, s, str, swing, col = C.brick) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(swing);
    coil(ctx, [[0, 0], [-100 * s, 70 * s]], 8, '#8a7a5a', 1); coil(ctx, [[0, 0], [100 * s, 70 * s]], 8, '#8a7a5a', 1);
    ctx.translate(0, 70 * s + 75 * s); ctx.scale(s, s);
    place(ctx, B.tag(), -145, -75, { shadow: { blur: 10, dx: 5, dy: 7, a: 0.35 } });
    word(ctx, tq, str, 20, 30, 84, -9, 99, col, { align: 'c', seed: 3 });
    ctx.restore();
  }

  // ======================= the inner-ear canal (one clay loop seen face-on) =======================
  // o.ring = wall angle (notches), o.fluid = fluid angle (particles), o.bend = hair bend (-1 left .. 1 right),
  // o.fill = fluid drawn 0..1, o.amp = draw the hair bulge, o.trail = particle trail length (rad), o.sx/o.sy squash
  function ellPts(cx, cy, rx, ry, n = 56) { const out = []; for (let i = 0; i <= n; i++) { const a = i / n * TAU; out.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return out; }
  function canal(ctx, tq, cx, cy, R, o = {}) {
    const rx = R * (o.sx ?? 1), ry = R * (o.sy ?? 1), wd = Math.max(26, R * 0.4), fw = wd * 0.62;
    const P2 = (a, k = 1) => [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
    coil(ctx, ellPts(cx, cy, rx, ry), wd, o.memC || C.mem, 1);
    if ((o.fill ?? 1) > 0) coil(ctx, ellPts(cx, cy, rx, ry).map((p, i, a) => a[(i + 14) % a.length]), fw, C.blue, o.fill ?? 1);
    const d = wd * 0.5 / R;
    if (o.notch !== false) for (let i = 0; i < 10; i++) { const a = (o.ring || 0) + i / 10 * TAU; coil(ctx, [P2(a, 1 - d), P2(a, 1 + d)], Math.max(6, wd * 0.12), '#a9675f', 1); }
    if ((o.fill ?? 1) >= 1 && o.parts !== false) {
      for (let i = 0; i < 9; i++) {
        const a = (o.fluid || 0) + i / 9 * TAU;
        if (o.trail) { const pts = []; for (let k = 0; k <= 8; k++) pts.push(P2(a - o.trail * (k / 8))); coil(ctx, pts.reverse(), fw * 0.32, '#c4e3ee', 1); }
        const p = P2(a); coil(ctx, [p, [p[0] + 0.5, p[1] + 0.5]], fw * 0.55, '#f7fbfb', 1);
      }
    }
    if (o.amp) ampulla(ctx, tq, cx, cy + ry, R, o.bend || 0, o.jelly ?? 1);
  }
  function ampulla(ctx, tq, x, y, R, b, jelly = 1) {
    const s = R / 300;
    at(ctx, B.blob(C.mem, 1), x, y, 100, 80, { sx: 1.55 * s, sy: 1.45 * s, shadow: { blur: 12, dx: 5, dy: 8, a: 0.35 } });
    ctx.save(); ctx.fillStyle = H.rgba(C.blue); ell(ctx, x, y + 6 * s, 125 * s, 88 * s); ctx.restore();
    // jelly sail (cupula) leaning with the bend, then the hairs
    const top = [x + b * 70 * s, y - 80 * s];
    if (jelly) { ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = '#f6eadc'; ctx.beginPath(); ctx.moveTo(x - 70 * s, y + 52 * s); ctx.quadraticCurveTo(x - 60 * s + b * 40 * s, y - 40 * s, top[0], top[1]); ctx.quadraticCurveTo(x + 60 * s + b * 40 * s, y - 40 * s, x + 70 * s, y + 52 * s); ctx.closePath(); ctx.fill(); ctx.restore(); }
    for (let i = 0; i < 5; i++) { const bx = x + (i - 2) * 24 * s, by = y + 50 * s, tx2 = bx + b * (70 + i * 4) * s + Math.sin(tq * 3 + i) * 4 * s, ty2 = y - 60 * s + Math.abs(b) * 18 * s; coil(ctx, bez([bx, by], [bx + b * 10 * s, y - 10 * s], [tx2, ty2], 10), 12 * s + 3, '#fbf3e4', 1); }
    coil(ctx, [[x - 80 * s, y + 56 * s], [x + 80 * s, y + 56 * s]], 22 * s, '#c98a7e', 1);
  }
  // yellow arc arrow along an ellipse from a0 to a1
  function arcArrow(ctx, cx, cy, rx, ry, a0, a1, wd, col, u = 1) {
    if (u <= 0) return; const n = 20, aa = a0 + (a1 - a0) * H.clamp(u), pts = []; for (let i = 0; i <= n; i++) { const a = a0 + (aa - a0) * i / n; pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
    coil(ctx, pts, wd, col, 1); if (u >= 1) { const e = pts[n], p = pts[n - 2], ang = Math.atan2(e[1] - p[1], e[0] - p[0]); coil(ctx, [[e[0] - Math.cos(ang - 0.6) * wd * 2.2, e[1] - Math.sin(ang - 0.6) * wd * 2.2], e, [e[0] - Math.cos(ang + 0.6) * wd * 2.2, e[1] - Math.sin(ang + 0.6) * wd * 2.2]], wd, col, 1); }
  }
  function plateBadge(ctx, cx, cy, r) { ctx.save(); ctx.shadowColor = 'rgba(30,15,10,0.45)'; ctx.shadowBlur = 22; ctx.shadowOffsetX = 6; ctx.shadowOffsetY = 10; ctx.fillStyle = '#efe4cc'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill(); ctx.restore(); coil(ctx, ellPts(cx, cy, r, r), 18, '#c9b48a', 1); }
  // spin state of the chair in the canal scenes (accelerates from the 'spinning' word)
  const spin0 = () => w(3, 'start') - 0.05;
  const spinA = (tq) => { const d = Math.max(0, tq - spin0()); return d < 1.2 ? 1.6 * d * d : 2.3 + 3.84 * (d - 1.2); };

  // ======================= living room =======================
  function room(ctx, tq) {
    place(ctx, B.frame('#8a5b3c'), 120, 380, { ax: 0, ay: 0, sx: 0.9, sy: 0.9, shadow: { blur: 12, dx: 6, dy: 8, a: 0.35 } });
    ctx.save(); ctx.fillStyle = '#d9b77a'; ctx.fillRect(147, 407, 162, 216); ctx.fillStyle = '#7fa07a'; ctx.beginPath(); ctx.moveTo(147, 623); ctx.lineTo(210, 520); ctx.lineTo(260, 580); ctx.lineTo(309, 500); ctx.lineTo(309, 623); ctx.fill(); ctx.restore();
    place(ctx, B.lamp(), 820, 360, { ax: 0, ay: 0, sx: 0.8, sy: 0.8, rot: Math.sin(tq * 0.8) * 0.02 });
    coil(ctx, [[940, 200], [940, 362]], 10, '#6b5a3c', 1);
    place(ctx, B.pot(), 860, 1240, { ax: 0, ay: 0, sx: 0.9, sy: 0.9 });
    place(ctx, B.plant(), 830, 900, { ax: 120, ay: 300, sx: 0.9, sy: 0.9, rot: Math.sin(tq * 1.1) * 0.03 });
  }
  const FLOOR = 1500;
  // ---------- hook staging (shared with the end for the loop) ----------
  function hookStage(ctx, tq, o = {}) {
    room(ctx, tq);
    const turn = Math.sin(tq * 2.1) * 0.55, kx = 440;
    chairKid(ctx, tq, kx, FLOOR, 1.15, { turn, p: { dizzy: 1, mouth: 'O', brow: 0.9, browUp: 10, tilt: Math.sin(tq * 2.6) * 0.1, L: [-260, -560 + Math.sin(tq * 5) * 20], R: [240, -600 + Math.cos(tq * 5) * 20] } });
    const hy = FLOOR - 330 * 1.15 + 250 * 0.94 - 800 * 0.94;
    swirl(ctx, tq, kx, hy - 150, 170, 3, '#f2e8d2', 5, 16);
    // the ear cutaway: a clay plate beside his ear with the loop inside, fluid still swirling
    const bx = 800, by = 860, br = 185;
    coil(ctx, bez([kx + 110, hy - 10], [660, hy + 40], [bx - br + 20, by - 40], 12), 16, '#efe4cc', 1);
    plateBadge(ctx, bx, by, br);
    canal(ctx, tq, bx, by - 30, 105, { ring: 0, fluid: tq * 3.2, trail: 0.5, amp: true, bend: -0.75 });
  }
  const S = {};
  const set = (ctx, name) => ctx.drawImage(setLayer(name), 0, 0);
  // 0. HOOK (finished at t=0): the kid, dizzy on his stopped swivel chair, with a cutaway of his inner ear still swirling
  S.hook = (ctx, t) => {
    const tq = step(t), ea = w(0, 'ears') - 0.06, st = w(0, 'stop') - 0.06;
    set(ctx, 'room');
    ctx.save(); camKF(ctx, tq, [[0, 540, 880, 1.04], [0.9, 545, 875, 1.07], [ea, 600, 860, 1.12], [ea + 0.35, 650, 840, 1.34], [st, 655, 835, 1.38], [CUT.loops, 660, 835, 1.4]], shakeAt(tq, st, 0.3, 7), [ea + 0.3, st]);
    hookStage(ctx, tq);
    ctx.restore();
    const px = 108;
    word(ctx, tq, 'THE ROOM', 540, 240, px, -9, 1.45, ['#fff6e6', '#f3ead8'], { seed: 1, mode: 'shrink', align: 'c' });
    word(ctx, tq, "ISN'T MOVING", 540, 360, px, -9, 1.5, ['#ffd34d', '#f2c641'], { seed: 7, mode: 'shrink', align: 'c' });
  };
  // 1. LOOPS: push into a big clay ear, then the three loops pop on 'three / tiny / loops' and fill with blue on 'filled'
  S.loops = (ctx, t) => {
    const tq = step(t), th = w(1, 'three') - 0.06, fl = w(1, 'filled') - 0.06;
    set(ctx, 'ear');
    if (tq < th) {
      ctx.save(); camKF(ctx, tq, [[CUT.loops, 540, 960, 1.0], [th, 600, 1000, 1.7]]);
      at(ctx, B.earBig(), 540, 960, 260, 380, { sx: 1.25, sy: 1.25, shadow: { blur: 24, dx: 10, dy: 14, a: 0.4 } });
      coil(ctx, bez([400, 760], [700, 560], [760, 900], 20), 46, '#cf9372', 1); coil(ctx, bez([760, 900], [760, 1040], [640, 1120], 14), 40, '#cf9372', 1);
      ctx.save(); ctx.fillStyle = '#5a2a2a'; ctx.filter = 'blur(6px)'; ell(ctx, 590, 1010, 60, 80, 0.3); ctx.restore();
      ctx.restore();
      return;
    }
    ctx.save(); camKF(ctx, tq, [[th, 540, 940, 1.02], [CUT.hairs, 540, 910, 1.1]], 0, [th, w(1, 'tiny') - 0.06, w(1, 'loops') - 0.06, fl]);
    const fillU = ph(tq, fl, fl + 0.5), k = (i) => { const st = [th, w(1, 'tiny') - 0.06, w(1, 'loops') - 0.06][i]; return tq >= st ? (popK(tq, st) || 1) : 0; };
    at(ctx, B.blob(C.mem, 3), 540, 1200, 100, 80, { sx: 1.9, sy: 1.5 });
    const L = [[540, 840, 230, { sx: 1, sy: 1 }], [540, 850, 270, { sx: 0.36, sy: 1 }], [540, 880, 300, { sx: 1, sy: 0.34 }]];
    L.forEach(([x, y, R, sq], i) => { const s = k(i); if (!s) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); canal(ctx, tq, 0, 0, R, Object.assign({ fill: fillU, fluid: tq * 0.6 + i, notch: false }, sq)); ctx.restore(); });
    ctx.restore();
  };
  // 2. HAIRS: one loop big; camera dives to the bulge where a tuft of hairs sways; a seaweed sprig pops beside it on 'seaweed'
  S.hairs = (ctx, t) => {
    const tq = step(t), hr = w(2, 'hairs') - 0.1, sw = w(2, 'seaweed') - 0.06;
    set(ctx, 'ear');
    ctx.save(); camKF(ctx, tq, [[CUT.hairs, 540, 900, 1.0], [hr, 540, 1020, 1.45], [w(2, 'sway'), 540, 1080, 1.75], [CUT.start, 580, 1080, 1.8]], 0, [hr, sw]);
    const b = Math.sin(tq * 2.2) * 0.28;
    canal(ctx, tq, 540, 760, 320, { ring: 0, fluid: 0.2, amp: true, bend: b });
    if (tq >= sw) { const s = popK(tq, sw) || 1; for (let i = 0; i < 3; i++) { const x0 = 730 + i * 26, pts = []; for (let k = 0; k <= 8; k++) pts.push([x0 + Math.sin(tq * 2.2 + k * 0.5) * k * 2.6 * s + b * k * 6, 1150 - k * 22 * s]); coil(ctx, pts, 16, '#5f8a57', 1); } }
    ctx.restore();
  };
  // PIP badge (screen space): the kid on his chair, spinning with the canal scenes
  function pip(ctx, tq, turn, face = {}) {
    const x = 230, y = 430, r = 150;
    plateBadge(ctx, x, y, r);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 10, 0, TAU); ctx.clip();
    ctx.fillStyle = '#6f9b93'; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    chairKid(ctx, tq, x, y + 150, 0.34, { turn, p: face });
    ctx.restore();
  }
  // 3. START: the chair starts to spin (PIP); the loop's wall turns, the fluid lags behind and bends the hairs
  S.start = (ctx, t) => {
    const tq = step(t), lg = w(3, 'lags') - 0.06, bd = w(3, 'bends') - 0.06;
    set(ctx, 'ear');
    ctx.save(); camKF(ctx, tq, [[CUT.start, 540, 900, 1.0], [bd - 0.15, 540, 940, 1.08], [bd + 0.2, 540, 1130, 1.6], [CUT.signal, 540, 1140, 1.65]], 0, [bd]);
    const ra = spinA(tq), lag = H.clamp((tq - spin0()) / 2.4) * 0.9, bend = H.ease.out(ph(tq, lg, lg + 0.6)) * 0.85;
    canal(ctx, tq, 540, 820, 300, { ring: ra, fluid: ra - lag, amp: true, bend });
    arcArrow(ctx, 540, 820, 420, 420, -2.3, -0.9, 24, C.yellow, ph(tq, w(3, 'spinning') - 0.06, w(3, 'spinning') + 0.2));
    if (tq >= lg) { const L = life(tq, lg); ctx.save(); ctx.translate(540, 1255); ctx.scale(L.sx, L.sy); arrowCoil(ctx, [-100, 0], [100, 0], 22, '#e9f3f6', 1); ctx.restore(); }
    ctx.restore();
    pip(ctx, tq, ra * 1.0, { mouth: 'smile', look: [0, 0] });
  };
  // 4. SIGNAL: a zap runs up the nerve from the loop to the brain; the brain lights a turning arrow on 'turning'
  function brainAt(ctx, tq, x, y, s, o = {}) {
    at(ctx, B.stem(), x + 60 * s, y + 160 * s, 45, 0, { sx: s, sy: s });
    const cs = o.cereb ?? 1;
    at(ctx, B.brain(), x, y, 300, 220, { sx: s * (1 + Math.sin(tq * 2) * 0.01), sy: s, shadow: { blur: 20, dx: 8, dy: 12, a: 0.4 } });
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const r = H.rng(77);
    for (let i = 0; i < 9; i++) { const y0 = -150 + i * 34, x0 = -230 + Math.abs(i - 4) * 22, pts = []; for (let k = 0; k <= 14; k++) { const xx = x0 + k * (460 - Math.abs(i - 4) * 44) / 14; pts.push([xx, y0 + Math.sin(k * 1.3 + i) * 12 + (i > 5 ? (xx + 250) * 0.05 : 0)]); } if (i !== 5) coil(ctx, pts, 9, '#c87e86', 1); }
    coil(ctx, bez([-180, 60], [0, 40], [170, 110], 14), 14, '#b86e76', 1); ctx.restore();
    at(ctx, B.cereb(o.cerebC || '#d48b90'), x + 150 * s, y + 160 * s, 120, 85, { sx: s * cs, sy: s * cs });
  }
  S.signal = (ctx, t) => {
    const tq = step(t), sg = w(4, 'signal') - 0.3, tn = w(4, 'turning') - 0.06;
    set(ctx, 'night');
    ctx.save(); camKF(ctx, tq, [[CUT.signal, 540, 940, 1.0], [tn - 0.05, 560, 900, 1.06], [CUT.catchup, 560, 880, 1.12]], shakeAt(tq, tn, 0.25, 6), [tn]);
    const nerve = bez([250, 1270], [330, 1120], [640, 1180], 24);
    coil(ctx, nerve, 22, '#e7c9a4', 1);
    canal(ctx, tq, 230, 1230, 90, { ring: spinA(tq), fluid: spinA(tq) - 0.9, amp: false, notch: true });
    brainAt(ctx, tq, 580, 760, 1.4 * (tq >= tn ? (popK(tq, tn) || 1) : 1));
    const u = ph(tq, sg, sg + 0.55); if (u > 0 && u < 1) { const p = along(nerve, u); at(ctx, B.blob(C.yellow, 4), p[0], p[1], 100, 80, { sx: 0.4, sy: 0.5 }); }
    if (tq >= tn) { const a0 = tq * 3; arcArrow(ctx, 580, 760, 470, 370, a0, a0 + 2.2, 28, C.yellow, 1); }
    ctx.restore();
  };
  // 5. CATCHUP: the fluid catches up with the wall (particles now ride with the notches); the hairs spring straight on 'straighten'
  S.catchup = (ctx, t) => {
    const tq = step(t), ct = w(5, 'catches') - 0.06, hs = w(5, 'hairs') - 0.06, sr = w(5, 'straighten') - 0.06;
    set(ctx, 'ear');
    ctx.save(); camKF(ctx, tq, [[CUT.catchup, 540, 880, 1.0], [hs - 0.1, 540, 900, 1.06], [hs + 0.2, 540, 1130, 1.6], [CUT.stop, 540, 1140, 1.66]], 0, [ct, sr]);
    const ra = spinA(tq), lag = 0.9 * (1 - H.ease.inOut(ph(tq, ct, ct + 0.7)));
    let bend = 0.85 * (1 - H.ease.inOut(ph(tq, ct, sr)));
    if (tq >= sr) bend = Math.sin((tq - sr) * 16) * 0.22 * Math.exp(-(tq - sr) * 4);
    canal(ctx, tq, 540, 820, 300, { ring: ra, fluid: ra - lag, amp: true, bend });
    arcArrow(ctx, 540, 820, 420, 420, -2.3, -0.9, 24, C.yellow, 1);
    ctx.restore();
    pip(ctx, tq, ra, { mouth: 'smile', look: [0.2, 0] });
  };
  // 6. STOP: back in the room; the spinning chair slams to a halt on 'stop' (shake + dust)
  S.stop = (ctx, t) => {
    const tq = step(t), sp = w(6, 'stop') - 0.08;
    set(ctx, 'room');
    ctx.save(); camKF(ctx, tq, [[CUT.stop, 540, 960, 1.0], [sp - 0.05, 540, 960, 1.02], [sp + 0.08, 470, 900, 1.2], [CUT.doesnt, 470, 890, 1.24]], shakeAt(tq, sp, 0.4, 14), [sp]);
    room(ctx, tq);
    const a0 = sp * 9, tgt = Math.ceil(a0 / TAU) * TAU;
    const turn = tq < sp ? tq * 9 : tgt + Math.sin((tq - sp) * 14) * 0.25 * Math.exp(-(tq - sp) * 5);
    chairKid(ctx, tq, 440, FLOOR, 1.15, { turn, p: { mouth: tq < sp ? 'smile' : 'O', brow: tq < sp ? -0.2 : 0.9, dizzy: tq >= sp ? 1 : 0, L: [-260, -500], R: [260, -500] } });
    if (tq < sp) swirl(ctx, tq, 440, 1100, 330, 4, '#f2e8d2', 8, 18, 0.25);
    if (tq >= sp && tq < sp + 0.7) { const d = tq - sp; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI, r = 200 + d * 300; at(ctx, B.puff(), 440 + Math.cos(a) * r, FLOOR - 20 - Math.sin(a) * 60 - d * 80, 65, 60, { sx: 0.5 + d, sy: 0.5 + d, alpha: 1 - d / 0.7, shadow: false }); } }
    ctx.restore();
  };
  // 7. DOESN'T: close on the top of the loop: the wall's notches stand still while the fluid keeps racing (trails)
  S.doesnt = (ctx, t) => {
    const tq = step(t), dn = w(7, 'doesnt') - 0.06;
    set(ctx, 'ear');
    ctx.save(); camKF(ctx, tq, [[CUT.doesnt, 540, 700, 1.35], [dn - 0.05, 540, 660, 1.45], [dn + 0.1, 540, 600, 1.75], [CUT.tea, 540, 600, 1.8]], shakeAt(tq, dn, 0.25, 8), [dn]);
    canal(ctx, tq, 540, 820, 300, { ring: 0.3, fluid: tq * 3.0, trail: 0.7, amp: true, bend: -0.2 });
    stampWord(ctx, tq, 'STOPPED', 540, 470, 62, CUT.doesnt + 0.08, -0.06, C.brick);
    ctx.restore();
  };
  // 8. TEA: a cup of tea; the spoon stirs, lifts out on 'stir', and the tea keeps swirling (a leaf keeps circling)
  S.tea = (ctx, t) => {
    const tq = step(t), sr = w(8, 'stir') - 0.06, te = w(8, 'tea') - 0.06;
    set(ctx, 'kitchen');
    ctx.save(); camKF(ctx, tq, [[CUT.tea, 540, 960, 1.05], [te, 540, 920, 1.18], [sr, 540, 900, 1.3], [CUT.other, 540, 880, 1.36]], 0, [te, sr]);
    const s = 1.5, cx = 540, cy = 1060, rx = 178 * s, ry = 80 * s;
    at(ctx, B.saucer(), cx + 20, cy + 250, 320, 65, { sx: s, sy: s });
    at(ctx, B.cup(), cx + 60, cy + 90, 230, 150, { sx: s, sy: s });
    ctx.save(); ctx.fillStyle = '#d9dbd6'; ell(ctx, cx, cy - 92, rx + 14, ry + 10); ctx.fillStyle = '#8a5434'; ell(ctx, cx, cy - 88, rx, ry); ctx.restore();
    const sa = tq * 4.2;
    for (let i = 0; i < 4; i++) { const pts = []; for (let k = 0; k <= 10; k++) { const a = sa + i * TAU / 4 + k * 0.12, rr = 0.35 + i * 0.15; pts.push([cx + Math.cos(a) * rx * rr, cy - 88 + Math.sin(a) * ry * rr]); } coil(ctx, pts, 12, '#b57a52', 1); }
    const la = sa * 0.9; at(ctx, B.blob('#6f9a5e', 5), cx + Math.cos(la) * rx * 0.6, cy - 88 + Math.sin(la) * ry * 0.6, 100, 80, { sx: 0.32, sy: 0.18, rot: la });
    // spoon: circles in the tea until 'stir', then lifts out and rests on the saucer
    const up = H.ease.inOut(ph(tq, sr, sr + 0.45));
    const sx0 = cx + Math.cos(sa * 1.0) * rx * 0.5, sy0 = cy - 88 + Math.sin(sa * 1.0) * ry * 0.5;
    const lx = H.lerp(sx0, cx + 330, up), ly = H.lerp(sy0, cy + 200, up);
    place(ctx, B.spoon(), lx - 30, ly - 380 * (1 - up) - 30 * up, { ax: 30, ay: 380, sx: 1.1, sy: 1.1, rot: H.lerp(0.35, 1.45, up) });
    ctx.restore();
  };
  // 9. OTHER WAY: the fluid now pushes the hairs the other way (arrow), the wall still stopped
  S.other = (ctx, t) => {
    const tq = step(t), bd = w(9, 'bend') - 0.06;
    set(ctx, 'ear');
    ctx.save(); camKF(ctx, tq, [[CUT.other, 540, 1020, 1.3], [bd, 540, 1100, 1.6], [CUT.ghost, 540, 1120, 1.7]], 0, [bd]);
    const b = -0.2 - 0.75 * H.ease.back(ph(tq, bd, bd + 0.3));
    canal(ctx, tq, 540, 820, 300, { ring: 0.3, fluid: tq * 2.2, trail: 0.45, amp: true, bend: b });
    if (tq >= bd) { const L = life(tq, bd); ctx.save(); ctx.translate(540, 1240); ctx.scale(L.sx, L.sy); arrowCoil(ctx, [110, 0], [-110, 0], 26, C.yellow, 1); ctx.restore(); }
    ctx.restore();
  };
  // 10. GHOST SPIN: the chair is still, but his thought bubble shows the chair spinning; STILL stamps on his real chair on 'isn't'
  S.ghost = (ctx, t) => {
    const tq = step(t), bn = w(10, 'brain') - 0.06, is = w(10, 'isnt') - 0.06;
    set(ctx, 'room');
    ctx.save(); camKF(ctx, tq, [[CUT.ghost, 560, 940, 1.02], [is - 0.1, 560, 960, 1.06], [CUT.eyes, 560, 980, 1.12]], 0, [bn, is]);
    room(ctx, tq);
    chairKid(ctx, tq, 380, FLOOR, 1.1, { turn: 0, swing: 0, p: { dizzy: 0.7, mouth: 'worry', brow: 1, tilt: Math.sin(tq * 3) * 0.08 } });
    const k = tq >= bn ? (popK(tq, bn) || 1) : 0;
    if (k) {
      [[650, 760, 0.25], [700, 690, 0.38]].forEach(([x, y, s]) => at(ctx, B.puff(), x, y, 65, 60, { sx: s * k, sy: s * k }));
      ctx.save(); ctx.translate(820, 520); ctx.scale(k, k);
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; at(ctx, B.puff(), Math.cos(a) * 150, Math.sin(a) * 125, 65, 60, { sx: 1.4, sy: 1.4 }); }
      ctx.fillStyle = '#d6d2cb'; ell(ctx, 0, 0, 180, 150);
      ctx.beginPath(); ctx.ellipse(0, 0, 175, 145, 0, 0, TAU); ctx.clip();
      chairKid(ctx, tq, 0, 130, 0.36, { turn: tq * 8, p: { dizzy: 1, mouth: 'O' } });
      swirl(ctx, tq, 0, 20, 120, 3, '#8a7e70', 8, 10, 0.3);
      ctx.restore();
    }
    if (tq >= is) stampWord(ctx, tq, 'STILL', 380, 1240, 74, is, -0.08, '#4f7a46');
    ctx.restore();
  };
  // 11. EYES / ROOM / WOBBLE: extreme close-up of eyes flicking sideways; the room rolls; he stands up and wobbles
  S.eyes = (ctx, t) => {
    const tq = step(t), rm = w(11, 'the') - 0.06, wb = w(11, 'you') - 0.06;
    set(ctx, 'room');
    if (tq < rm) {
      ctx.save(); camKF(ctx, tq, [[CUT.eyes, 440, 560, 2.5], [rm, 440, 560, 2.62]], 0, [w(11, 'flick') - 0.06]);
      room(ctx, tq);
      const ph2 = ((tq - CUT.eyes) * 2.4) % 1, lx = ph2 < 0.78 ? H.lerp(-0.9, 0.9, ph2 / 0.78) : H.lerp(0.9, -0.9, (ph2 - 0.78) / 0.22);
      chairKid(ctx, tq, 440, FLOOR, 1.15, { turn: 0, p: { look: [lx, 0], brow: 1, mouth: 'worry', blink: false } });
      if (ph2 >= 0.78) { for (let i = -1; i <= 1; i += 2) coil(ctx, [[440 + i * 48 + 40, 580], [440 + i * 48 + 80, 580]], 6, '#fff6e6', 1); }
      ctx.restore();
      return;
    }
    const roll = tq < wb ? (tq - rm) * 0.9 : 0;
    ctx.save(); ctx.translate(540, 960); ctx.rotate(roll); ctx.translate(-540, -960);
    if (tq < wb) {
      ctx.save(); ctx.translate(540, 960); ctx.scale(1.35, 1.35); ctx.translate(-540, -960); set(ctx, 'room'); ctx.restore();
      ctx.save(); camKF(ctx, tq, [[rm, 480, 960, 1.0], [wb, 480, 960, 1.05]]);
      room(ctx, tq);
      chairKid(ctx, tq, 440, FLOOR, 1.15, { turn: 0, p: { dizzy: 1.2, mouth: 'O', brow: 1 } });
      ctx.restore();
    } else {
      set(ctx, 'room');
      ctx.save(); camKF(ctx, tq, [[wb, 540, 960, 1.0], [CUT.ballet, 560, 990, 1.1]], 0, [wb]);
      room(ctx, tq);
      const d = tq - wb, wob = Math.sin(d * 5) * 0.2, x = 480 + Math.sin(d * 2.5) * 90;
      contact(ctx, x, FLOOR - 4, 130, 16);
      person(ctx, tq, 'kid', x, FLOOR - 40, 1.0, { rot: wob, dizzy: 1.2, mouth: 'worry', brow: 1, L: [-380, -620 + Math.sin(d * 7) * 40], R: [380, -620 - Math.sin(d * 7) * 40], legKick: Math.max(0, Math.sin(d * 5)) * 40 });
      ctx.restore();
    }
    ctx.restore();
  };
  // 12. BALLET (mid-point twist): a dancer pirouettes, lands facing us, then walks a straight taped line toward the camera
  S.ballet = (ctx, t) => {
    const tq = step(t), hw = w(12, 'how') - 0.06, wk = w(12, 'walk') - 0.06;
    set(ctx, 'stage');
    ctx.save(); camKF(ctx, tq, [[CUT.ballet, 540, 920, 1.0], [hw + 0.1, 540, 900, 1.12], [wk, 540, 930, 1.05], [CUT.study, 540, 1010, 1.12]], shakeAt(tq, hw, 0.3, 8), [hw, wk]);
    // spotlight
    ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#fff3d6'; ctx.beginPath(); ctx.moveTo(460, 0); ctx.lineTo(620, 0); ctx.lineTo(820, 1560); ctx.lineTo(260, 1560); ctx.closePath(); ctx.fill(); ctx.restore();
    coil(ctx, [[540, 1440], [540, 1900]], 22, '#efe4cc', 1);
    const a0 = wk * 12, tgt = Math.ceil(a0 / TAU) * TAU;
    const turn = tq < wk ? (tq - CUT.ballet) * 12 : tgt;
    const d = Math.max(0, tq - wk), y = 1440 + H.ease.inOut(H.clamp(d / 1.3)) * 160, s = 0.86 + H.clamp(d / 1.3) * 0.12;
    contact(ctx, 540, y - 4, 130, 16);
    const arms = tq < wk ? { L: [-120, -1020], R: [120, -1020] } : { L: [-330, -600], R: [330, -600] };
    person(ctx, tq, 'dancer', 540, y, s, Object.assign({ turn, twirl: tq < wk ? 1 : 0, mouth: 'smile', brow: -0.1, look: [0, 0], legKick: tq >= wk ? Math.max(0, Math.sin(d * 9)) * 30 : 0 }, arms));
    if (tq < wk) swirl(ctx, tq, 540, 1100, 260, 3, '#f7ecd8', 10, 14, 0.25);
    if (tq >= hw) { const L = life(tq, hw, wk - 0.2, 3, 'up'); if (L) { ctx.save(); ctx.translate(850, 640 + L.dy); ctx.rotate(Math.sin(tq * 4) * 0.1); ctx.scale(L.sx, L.sy); label(ctx, tq, '?', 0, 0, 260, -9, ['#ffd34d'], { seed: 81 }); ctx.restore(); } }
    if (tq >= wk + 0.3) checkMark(ctx, 860, 760, 0.9, ph(tq, wk + 0.3, wk + 0.5));
    ctx.restore();
  };
  // 13. STUDY: a dark test room, a dancer on a swivel chair, 2013; then 29 dancers pop on '29'; lights dim on 'dark'
  S.study = (ctx, t) => {
    const tq = step(t), yr = w(13, '2013') - 0.06, sp = w(13, 'spun') - 0.06, n29 = w(13, '29') - 0.1, dk = w(13, 'dark') - 0.06;
    set(ctx, 'dark');
    if (tq < n29) {
      ctx.save(); camKF(ctx, tq, [[CUT.study, 540, 960, 1.0], [sp, 540, 940, 1.08], [n29, 540, 920, 1.14]], 0, [yr, sp]);
      ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = '#fff1d0'; ctx.beginPath(); ctx.moveTo(470, 0); ctx.lineTo(610, 0); ctx.lineTo(820, 1560); ctx.lineTo(260, 1560); ctx.closePath(); ctx.fill(); ctx.restore();
      const turn = tq < sp ? 0.15 : (tq - sp) * (tq - sp) * 6;
      chairKid(ctx, tq, 540, FLOOR, 1.1, { who: 'dancer', turn, chairC: '#6b6f7a', seatC: '#4d515c', p: { mouth: 'flat', look: [0, 0], brow: 0 } });
      if (tq >= yr) label(ctx, tq, '2013', 540, 460, 150, yr, ['#ffd34d', '#f2c641'], { seed: 131 });
      ctx.restore();
      return;
    }
    ctx.save(); camKF(ctx, tq, [[n29, 540, 900, 1.0], [dk, 540, 920, 1.05], [CUT.rowers, 540, 930, 1.08]], 0, [n29]);
    for (let i = 0; i < 29; i++) {
      const col = i % 6, row = Math.floor(i / 6), x = 190 + col * 140 + (row % 2) * 20, y = 790 + row * 145, st = n29 + i * 0.012;
      if (tq < st) continue; const k = popK(tq, st) || 1;
      person(ctx, tq, 'dancer', x, y, 0.15 * k, { mouth: 'smile', turn: Math.sin(tq * 3 + i) * 0.3 });
    }
    label(ctx, tq, '29 DANCERS', 540, 580, 110, n29, ['#fff6e6', '#f3ead8'], { seed: 133 });
    ctx.restore();
    const dim = H.clamp((tq - dk) * 4) * 0.55; if (dim > 0) { ctx.fillStyle = `rgba(10,12,22,${dim})`; ctx.fillRect(0, 0, W, HH); }
  };
  // 14. ROWERS: two clay bars "DIZZY FEELING" start equal; the dancers' bar drains fast on 'faded faster', the rowers' slower on 'rowers'
  S.rowers = (ctx, t) => {
    const tq = step(t), fd = w(14, 'faded') - 0.06, rw = w(14, 'rowers') - 0.06;
    set(ctx, 'river');
    ctx.save(); camKF(ctx, tq, [[CUT.rowers, 540, 960, 1.0], [fd, 560, 960, 1.05], [CUT.brain, 560, 960, 1.1]], 0, [fd, rw]);
    label(ctx, tq, 'HOW LONG IT LASTED', 540, 500, 68, -9, ['#fff6e6', '#f3ead8'], { seed: 141 });
    const dB = 1 - 0.97 * H.ease.inOut(ph(tq, fd, fd + 0.9)), rB = 1 - 0.55 * H.ease.inOut(ph(tq, fd, rw + 0.9));
    const row = (y, who, frac, col, name) => {
      person(ctx, tq, who, 190, y + 150, 0.27, { mouth: 'smile', look: [0.6, 0], R: who === 'rower' ? [150, -500] : HANG.R, L: who === 'dancer' ? [-120, -1020] : HANG.L });
      if (who === 'rower') place(ctx, B.oar(), 190 + 40, y - 120, { ax: 30, ay: 0, sx: 0.5, sy: 0.5, rot: -0.5 + Math.sin(tq * 3) * 0.15 });
      coil(ctx, [[330, y], [930, y]], 90, '#3c4d5c', 1);
      ctx.save(); ctx.beginPath(); ctx.rect(300, y - 60, 30 + 600 * frac + 20, 120); ctx.clip(); place(ctx, B.bar(col), 300, y - 45, { ax: 0, ay: 0, shadow: { blur: 8, dx: 4, dy: 6, a: 0.35 } }); ctx.restore();
      label(ctx, tq, name, 630, y + 130, 64, -9, ['#fff6e6'], { seed: y });
    };
    row(820, 'dancer', dB, '#e39aa0', 'DANCERS');
    row(1200, 'rower', rB, '#7fb6cc', 'ROWERS');
    label(ctx, tq, '1 STUDY, 2013', 540, 600, 50, -9, ['#dfe8ee'], { seed: 149 });
    ctx.restore();
  };
  // 15. BRAIN: the dancers' brain; the balance area glows on 'area' and shrinks inside a dashed ghost of its old size on 'smaller'
  S.brain = (ctx, t) => {
    const tq = step(t), ar = w(15, 'area') - 0.06, sm = w(15, 'smaller') - 0.06;
    set(ctx, 'night');
    ctx.save(); camKF(ctx, tq, [[CUT.brain, 540, 920, 1.0], [ar, 560, 940, 1.06], [sm - 0.1, 600, 980, 1.22], [CUT.train, 610, 985, 1.26]], shakeAt(tq, sm, 0.25, 6), [ar, sm]);
    const cs = 0.78;
    brainAt(ctx, tq, 520, 820, 1.15, { cereb: cs, cerebC: tq >= ar ? '#e8b04e' : '#d48b90' });
    const cx = 520 + 150 * 1.15, cy = 820 + 160 * 1.15;
    if (tq >= sm) { label(ctx, tq, 'ROWERS', cx + 40, cy + 185, 46, sm, ['#efe4cc'], { seed: 155 }); label(ctx, tq, 'DANCERS', cx - 250, cy + 40, 46, sm, ['#ffd34d'], { seed: 157 }); }
    if (tq >= sm) for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; coil(ctx, [[cx + Math.cos(a) * 140, cy + Math.sin(a) * 100], [cx + Math.cos(a + 0.22) * 140, cy + Math.sin(a + 0.22) * 100]], 10, '#efe4cc', 1); }
    if (tq >= ar && tq < sm) { const pu = 1 + Math.sin(tq * 10) * 0.05; coil(ctx, ellPts(cx, cy, 160 * pu, 118 * pu), 12, C.yellow, 1); }
    ctx.restore();
    label(ctx, tq, 'DANCERS vs ROWERS', 540, 330, 80, -9, ['#fff6e6', '#f3ead8'], { seed: 151 });
  };
  // 16. TRAINING: the dancer spins beside a big DIZZY knob that turns down on 'down'
  S.train = (ctx, t) => {
    const tq = step(t), dn = w(16, 'turn') - 0.06;
    set(ctx, 'stage');
    ctx.save(); camKF(ctx, tq, [[CUT.train, 540, 960, 1.0], [dn, 580, 940, 1.08], [CUT.end, 600, 930, 1.12]], 0, [dn]);
    contact(ctx, 390, FLOOR - 4, 110, 14);
    person(ctx, tq, 'dancer', 390, FLOOR, 0.72, { turn: (tq - CUT.train) * 11, twirl: 1, mouth: 'smile', L: [-120, -1020], R: [120, -1020] });
    swirl(ctx, tq, 390, 1130, 200, 3, '#f7ecd8', 10, 12, 0.25);
    const kx = 790, ky = 930, a = H.lerp(2.3, -0.2, H.ease.back(ph(tq, dn, dn + 0.55)));
    label(ctx, tq, 'DIZZY', kx, ky - 240, 84, -9, ['#fff6e6'], { seed: 161 });
    at(ctx, B.knob(), kx, ky, 150, 150, { sx: 1.15, sy: 1.15 });
    const pa = -Math.PI / 2 + (a - 1.05);
    coil(ctx, [[kx, ky], [kx + Math.cos(pa) * 135, ky + Math.sin(pa) * 135]], 26, C.yellow, 1);
    label(ctx, tq, 'HI', kx + 150, ky - 120, 48, -9, ['#f0d4d4'], { seed: 163 }); label(ctx, tq, 'LO', kx - 150, ky - 120, 48, -9, ['#d4e8f0'], { seed: 165 });
    ctx.restore();
  };
  // 17. END: the hook staging again; three number chips pop as the question is asked; he starts to wobble back into frame 0
  S.end = (ctx, t) => {
    const tq = step(t);
    set(ctx, 'room');
    const back = DURATION - 0.6;
    ctx.save(); camKF(ctx, tq, [[CUT.end, 560, 960, 1.1], [back, 545, 935, 1.05], [DURATION, 540, 930, 1.04]]);
    hookStage(ctx, tq);
    ctx.restore();
    [['5?', w(17, 'many') - 0.06, 280], ['10?', w(17, 'spins') - 0.06, 540], ['20+?', w(17, 'can') - 0.06, 800]].forEach(([s, st, x], i) => {
      if (tq < st || tq > back) return; const k = popK(tq, st) || 1;
      ctx.save(); ctx.translate(x, 300); ctx.scale(k, k); ctx.rotate((i - 1) * 0.06);
      at(ctx, B.blob(['#e39aa0', '#ffd34d', '#7fb6cc'][i], 6 + i), 0, 0, 100, 80, { sx: 1.15, sy: 1.0 });
      label(ctx, tq, s, 0, 30, 80, -9, C.ink, { seed: 171 + i });
      ctx.restore();
    });
  };

  // ---------- captions: word-synced, yellow on the spoken word (outside the camera), hand-set groups ----------
  const GROUPS = [[5, 4, 3], [4, 4, 3], [3, 3, 2], [2, 5, 4], [3, 2], [2, 5, 3], [3], [4], [3, 2, 4], [4, 3], [5, 3], [4, 3, 2], [5, 4], [4, 3, 3], [4, 4], [4, 4, 2], [2, 4], [6, 4]];
  const CAPS = (() => { const out = []; P.forEach((p, pi) => { const ws = p.w, tx = p.t.split(/\s+/).filter(Boolean).map((s) => s.replace(/[,.!?:]+$/, ''));
    const n = Math.min(tx.length, ws.length); let i = 0; (GROUPS[pi] || []).forEach((len) => { if (i >= n) return; len = Math.min(len, n - i); const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; }); }); return out; })();
  const CUTLIST = Object.values(CUT).sort((a, b) => a - b);
  function captions(ctx, t) {
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.2); if (!c) return;
    if (CUTLIST.some((k) => k > c.s + 0.05 && t >= k && k > c.e - 0.16)) return;
    const size = 84, y = 1585; ctx.save(); ctx.font = FR(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 22, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 100) / total);
    const k = 0.86 + 0.14 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, y); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04; const cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.lineJoin = 'round'; ctx.lineWidth = 18; ctx.strokeStyle = 'rgba(30,22,24,0.94)'; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.yellow : '#fffaf0'; ctx.globalAlpha = on ? 1 : 0.6; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  // ---------- dispatcher ----------
  const ORDER = [['hook', 0]].concat(Object.entries(CUT).sort((a, b) => a[1] - b[1]));
  const HARD = { loops: 1, signal: 1, stop: 1, doesnt: 1, other: 1, eyes: 1, ballet: 1, rowers: 1, brain: 1, end: 1 };
  let GR = null;
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1]) i++;
    const cur = ORDER[i], prev = ORDER[i - 1], tq = step(t);
    if (prev && !HARD[cur[0]] && tq < cur[1] + SLIDE) {
      const u = H.ease.inOut(ph(tq, cur[1], cur[1] + SLIDE)), ox = -W * u;
      ctx.save(); ctx.translate(ox, 0); S[prev[0]](ctx, cur[1] - 0.01); ctx.restore();
      ctx.save(); ctx.translate(ox + W, 0); S[cur[0]](ctx, t); ctx.restore();
    } else S[cur[0]](ctx, t);
    captions(ctx, t);
    ctx.save(); ctx.globalCompositeOperation = 'soft-light';
    const gg = ctx.createLinearGradient(0, 0, Wd, Hd); gg.addColorStop(0, 'rgba(255,228,196,0.34)'); gg.addColorStop(1, 'rgba(40,70,90,0.3)');
    ctx.fillStyle = gg; ctx.fillRect(0, 0, Wd, Hd); ctx.restore();
    H.vignette(ctx, Wd, Hd, 0.4, '18,14,16');
    { const fr = Math.floor(t * 12), f = (H.rng(900 + fr)() - 0.5) * 0.05; ctx.fillStyle = f > 0 ? `rgba(255,240,220,${f})` : `rgba(0,0,0,${-f})`; ctx.fillRect(0, 0, Wd, Hd); }
    if (!GR || GR.width !== Wd) { GR = H.layer(Wd, Hd); const gc = GR.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 0.03 * 255, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.min(255, Math.abs(n) * (n > 0 ? 4 : 1.2)); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GR, 0, 0);
  }

  // ---------- sound: clay foley on every on-screen action ----------
  function scoreSound(k) {
    const popAt = (t, f = 520, g = 0.5, p = 0, minor = true) => k.play('pop', t, { f, gain: g, pan: p, minor });
    const slide = (t) => { k.play('whoosh', t - 0.05, { dur: 0.45, gain: 0.45, top: 1400 }); k.play('roller', t, { dur: 0.3, gain: 0.25 }); };
    const cut = (t) => k.play('swish', t - 0.04, { gain: 0.35 });
    const letters = (t0, n, st, g = 0.3, pan = 0) => { for (let i = 0; i < n; i++) popAt(t0 + i * st, 420 + (i % 3) * 60, g, pan + (i - n / 2) * 0.04); };
    const creak = (t, dur = 0.5, g = 0.12) => k.noise(t, { dur, color: 'pink', filter: 'bandpass', f: [[0, 700], [dur, 1100]], q: 6, gain: g, a: 0.05 });
    const slosh = (t, dur = 1.2, g = 0.1) => k.noise(t, { dur, color: 'brown', filter: 'bandpass', f: [[0, 500], [dur * 0.5, 900], [dur, 450]], q: 1.2, gain: g, a: 0.2 });
    const spinWhoosh = (t0, n, per, g = 0.3) => { for (let i = 0; i < n; i++) k.play('whoosh', t0 + i * per, { dur: per * 0.9, gain: g, top: 1800, minor: i % 2 === 1 }); };
    // HOOK
    creak(0.0, 0.6, 0.14); slosh(0.1, 3.2, 0.08); letters(1.45, 14, 1 / 30, 0.15);
    k.play('whoosh', w(0, 'ears') - 0.25, { dur: 0.3, gain: 0.35, top: 2600 }); k.play('blip', w(0, 'ears') + 0.05, { f: 'E5', gain: 0.25 });
    k.play('thud', w(0, 'stop') - 0.06, { f: 90, gain: 0.35 });
    // LOOPS
    cut(CUT.loops); k.play('whoosh', CUT.loops + 0.1, { dur: 0.9, gain: 0.35, top: 900 });
    ['three', 'tiny', 'loops'].forEach((x, i) => { k.play('press', w(1, x) - 0.06, { gain: 0.55, pan: [-0.1, -0.4, 0.4][i] }); popAt(w(1, x) - 0.04, 380 + i * 90, 0.35, 0, false); });
    slosh(w(1, 'filled') - 0.06, 0.8, 0.16); k.play('pop', w(1, 'fluid') - 0.02, { f: 260, gain: 0.3 });
    // HAIRS
    slide(CUT.hairs); k.play('whoosh', w(2, 'hairs') - 0.15, { dur: 0.5, gain: 0.3, top: 700 });
    slosh(w(2, 'sway') - 0.1, 1.4, 0.08); k.play('press', w(2, 'seaweed') - 0.06, { gain: 0.5 }); popAt(w(2, 'seaweed'), 600, 0.3, 0.4, false);
    // START
    slide(CUT.start); creak(w(3, 'start') - 0.05, 0.6, 0.15); spinWhoosh(w(3, 'spinning') - 0.1, 5, 0.7, 0.22);
    slosh(w(3, 'lags') - 0.1, 0.9, 0.14); k.play('tape', w(3, 'bends') - 0.06, { dur: 0.25, gain: 0.35 }); k.play('whoosh', w(3, 'bends') - 0.2, { dur: 0.3, gain: 0.3, top: 700 });
    // SIGNAL
    cut(CUT.signal); k.play('buzz', w(4, 'signal') - 0.3, { f: 140, dur: 0.55, gain: 0.25 }); k.tone(w(4, 'signal') - 0.3, { f: [[0, 600], [0.55, 1600]], type: 'triangle', dur: 0.55, gain: 0.08 });
    k.play('ding', w(4, 'turning') - 0.06, { f: 'A5', gain: 0.3 }); k.play('impact', w(4, 'turning') - 0.06, { gain: 0.35 });
    // CATCHUP
    slide(CUT.catchup); spinWhoosh(CUT.catchup + 0.2, 5, 0.75, 0.2); slosh(w(5, 'catches') - 0.1, 0.8, 0.12);
    k.play('jump', w(5, 'straighten') - 0.06, { gain: 0.45 }); k.play('tock', w(5, 'straighten') - 0.02, { f: 1400, gain: 0.35 });
    // STOP
    cut(CUT.stop); spinWhoosh(CUT.stop, 2, 0.22, 0.35); k.play('impact', w(6, 'stop') - 0.08, { gain: 0.9 }); k.play('thud', w(6, 'stop') - 0.07, { f: 70, gain: 0.7 }); creak(w(6, 'stop') - 0.02, 0.35, 0.2);
    k.noise(w(6, 'stop'), { dur: 0.6, color: 'pink', filter: 'lowpass', f: 900, gain: 0.12, a: 0.02 });
    // DOESN'T
    cut(CUT.doesnt); k.play('stamp', CUT.doesnt + 0.08, { gain: 0.6 }); slosh(CUT.doesnt + 0.2, 1.4, 0.18); k.play('whoosh', w(7, 'doesnt') - 0.15, { dur: 0.4, gain: 0.35, top: 1200 });
    // TEA
    slide(CUT.tea); for (let i = 0; i < 6; i++) k.tone(CUT.tea + 0.15 + i * 0.3, { f: 3200 + (i % 2) * 400, dur: 0.18, gain: 0.05, verb: 0.2 });
    slosh(CUT.tea + 0.1, 2.8, 0.12); k.play('tock', w(8, 'stir') - 0.06, { f: 3600, gain: 0.35 }); k.tone(w(8, 'stir') + 0.4, { f: 4200, dur: 0.4, gain: 0.07, verb: 0.3 });
    // OTHER WAY
    cut(CUT.other); slosh(CUT.other, 1.6, 0.1); k.play('tape', w(9, 'bend') - 0.06, { dur: 0.3, gain: 0.4 }); k.play('whoosh', w(9, 'bend') - 0.12, { dur: 0.3, gain: 0.3, top: 800 });
    // GHOST
    slide(CUT.ghost); popAt(w(10, 'brain') - 0.06, 500, 0.4, 0.5, false); popAt(w(10, 'brain') + 0.04, 650, 0.35, 0.6, false); spinWhoosh(w(10, 'brain'), 3, 0.5, 0.15);
    k.play('stamp', w(10, 'isnt') - 0.06, { gain: 0.6 });
    // EYES / ROOM / WOBBLE
    cut(CUT.eyes); for (let i = 0; i < 4; i++) k.play('tick', CUT.eyes + (0.78 + i) / 2.4, { gain: 0.35 });
    k.play('whoosh', w(11, 'the') - 0.06, { dur: 0.8, gain: 0.4, top: 600 }); k.play('riser', w(11, 'the') - 0.06, { dur: 0.8, gain: 0.12 });
    for (let i = 0; i < 4; i++) k.play('press', w(11, 'you') + i * 0.31, { gain: 0.3, pan: i % 2 ? 0.3 : -0.3 });
    // BALLET (mid-point twist)
    cut(CUT.ballet); k.play('impact', w(12, 'how') - 0.06, { gain: 0.6 }); k.play('sparkle', w(12, 'ballet') - 0.06, { n: 8, gain: 0.3 }); spinWhoosh(CUT.ballet + 0.1, 3, 0.5, 0.25);
    for (let i = 0; i < 4; i++) k.play('tock', w(12, 'walk') + i * 0.34, { f: 900, gain: 0.25, minor: true }); k.play('success', w(12, 'straight') + 0.05, { gain: 0.3 });
    // STUDY
    slide(CUT.study); letters(w(13, '2013') - 0.06, 4, 1 / 24, 0.3); creak(w(13, 'spun') - 0.06, 0.8, 0.14); spinWhoosh(w(13, 'spun'), 2, 0.3, 0.2);
    for (let i = 0; i < 29; i += 2) popAt(w(13, '29') - 0.1 + i * 0.012, 500 + (i % 5) * 80, 0.2, (i % 6) / 3 - 0.8);
    k.play('click', w(13, 'dark') - 0.06, { gain: 0.5 }); k.play('thud', w(13, 'dark') - 0.04, { f: 60, gain: 0.3 });
    // ROWERS
    cut(CUT.rowers); k.play('roller', w(14, 'faded') - 0.06, { dur: 0.7, gain: 0.3 }); k.play('roller', w(14, 'rowers') - 0.06, { dur: 0.9, gain: 0.25 });
    // BRAIN
    cut(CUT.brain); k.play('blip', w(15, 'area') - 0.06, { f: 'C5', gain: 0.3 }); k.play('riser', w(15, 'smaller') - 1.0, { dur: 0.9, gain: 0.15 });
    k.play('press', w(15, 'smaller') - 0.06, { gain: 0.6 }); k.play('success', w(15, 'smaller') + 0.1, { gain: 0.35 });
    // TRAINING
    slide(CUT.train); spinWhoosh(CUT.train + 0.1, 3, 0.55, 0.18); for (let i = 0; i < 6; i++) k.play('click', w(16, 'turn') - 0.06 + i * 0.08, { gain: 0.35, minor: i > 0 });
    // END
    cut(CUT.end); ['many', 'spins', 'can'].forEach((x, i) => { k.play('press', w(17, x) - 0.06, { gain: 0.5, pan: [-0.5, 0, 0.5][i] }); popAt(w(17, x) - 0.03, 480 + i * 120, 0.3, [-0.5, 0, 0.5][i], false); });
    creak(DURATION - 0.6, 0.6, 0.12);
  }

  function thumbnail(ctx, Wd, Hd) { explainer(ctx, Wd, Hd, 0.3); }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail;
})();
