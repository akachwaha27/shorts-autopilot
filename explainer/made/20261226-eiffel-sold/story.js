// ===== Claymation Set, Paris 1925 dusk palette (slate blue-grey sky, rose-grey stone, umber, ochre, muted brick), vertical 1080x1920:
// "How did a con man sell the Eiffel Tower?" (Victor Lustig, 1925: fake official, scrap dealers in a hotel, ~7,000 tons, the bribe that
// convinced Andre Poisson, flight to Austria, the silent victim, the second try reported to police, America and Alcatraz) =====
// Plasticine stop-motion on twos (12 fps): every piece is a baked clay lump (heightfield shading, thumbprints, tool marks).
// Clay engine carried over from Zorbly's own 20261213-moldy-bread story.js; every set, character, prop and scene here is new.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09%?!É')); } catch (e) { /* render anyway */ }

  // ---------- BEATS: phrases.json from the Kokoro voiceover (am_fenrir, natural mode) ----------
  const P = [{"s": 0.25, "e": 4.86, "t": "In 1925, a man sold the Eiffel Tower. It wasn't his.", "w": [["in", 0.25], ["1925", 0.49], ["a", 0.98], ["man", 1.1], ["sold", 1.46], ["the", 1.95], ["eiffel", 2.31], ["tower", 3.04], ["it", 3.65], ["wasnt", 3.89], ["his", 4.5]]}, {"s": 4.94, "e": 6.57, "t": "And the buyer never told the police.", "w": [["and", 4.94], ["the", 5.11], ["buyer", 5.28], ["never", 5.56], ["told", 5.84], ["the", 6.06], ["police", 6.23]]}, {"s": 6.76, "e": 11.37, "t": "The con man, Victor Lustig, had read that the tower needed costly repairs.", "w": [["the", 6.76], ["con", 7.0], ["man", 7.23], ["victor", 7.47], ["lustig", 7.93], ["had", 8.4], ["read", 8.64], ["that", 8.95], ["the", 9.26], ["tower", 9.5], ["needed", 9.89], ["costly", 10.36], ["repairs", 10.83]]}, {"s": 11.49, "e": 13.35, "t": "So he posed as a government official,", "w": [["so", 11.49], ["he", 11.61], ["posed", 11.73], ["as", 12.04], ["a", 12.17], ["government", 12.23], ["official", 12.85]]}, {"s": 13.56, "e": 16.23, "t": "and invited scrap dealers to a fancy hotel.", "w": [["and", 13.56], ["invited", 13.79], ["scrap", 14.32], ["dealers", 14.7], ["to", 15.23], ["a", 15.39], ["fancy", 15.46], ["hotel", 15.84]]}, {"s": 16.44, "e": 19.47, "t": "Quietly, he said Paris was selling the tower for scrap.", "w": [["quietly", 16.44], ["he", 16.92], ["said", 17.06], ["paris", 17.33], ["was", 17.68], ["selling", 17.88], ["the", 18.36], ["tower", 18.57], ["for", 18.92], ["scrap", 19.12]]}, {"s": 19.83, "e": 21.59, "t": "About seven thousand tons of iron.", "w": [["about", 19.83], ["seven", 20.15], ["thousand", 20.46], ["tons", 20.96], ["of", 21.22], ["iron", 21.34]]}, {"s": 22.02, "e": 24.14, "t": "One dealer, André Poisson, took the bait.", "w": [["one", 22.02], ["dealer", 22.22], ["andré", 22.62], ["poisson", 22.95], ["took", 23.41], ["the", 23.67], ["bait", 23.87]]}, {"s": 24.64, "e": 26.18, "t": "Lustig did something strange.", "w": [["lustig", 24.64], ["did", 25.01], ["something", 25.2], ["strange", 25.75]]}, {"s": 26.37, "e": 27.44, "t": "He asked for a bribe.", "w": [["he", 26.37], ["asked", 26.5], ["for", 26.84], ["a", 27.04], ["bribe", 27.11]]}, {"s": 27.77, "e": 29.33, "t": "Officials earn so little, he said.", "w": [["officials", 27.77], ["earn", 28.29], ["so", 28.52], ["little", 28.64], ["he", 28.98], ["said", 29.1]]}, {"s": 30.2, "e": 31.73, "t": "And that's what convinced Poisson.", "w": [["and", 30.2], ["thats", 30.37], ["what", 30.64], ["convinced", 30.86], ["poisson", 31.35]]}, {"s": 32.02, "e": 34.11, "t": "A crooked official seemed like a real one.", "w": [["a", 32.02], ["crooked", 32.09], ["official", 32.52], ["seemed", 33.01], ["like", 33.37], ["a", 33.62], ["real", 33.68], ["one", 33.93]]}, {"s": 34.29, "e": 35.94, "t": "So Poisson paid, bribe and all.", "w": [["so", 34.29], ["poisson", 34.43], ["paid", 34.91], ["bribe", 35.19], ["and", 35.53], ["all", 35.74]]}, {"s": 36.21, "e": 38.08, "t": "Lustig left for Austria within the hour.", "w": [["lustig", 36.21], ["left", 36.55], ["for", 36.78], ["austria", 36.95], ["within", 37.35], ["the", 37.69], ["hour", 37.86]]}, {"s": 38.25, "e": 40.16, "t": "And Poisson? Too embarrassed to report it.", "w": [["and", 38.25], ["poisson", 38.41], ["too", 38.81], ["embarrassed", 38.98], ["to", 39.59], ["report", 39.71], ["it", 40.04]]}, {"s": 40.4, "e": 42.25, "t": "Later, Lustig came back and tried again.", "w": [["later", 40.4], ["lustig", 40.69], ["came", 41.04], ["back", 41.27], ["and", 41.5], ["tried", 41.67], ["again", 41.96]]}, {"s": 42.42, "e": 44.15, "t": "This time, the police were tipped off.", "w": [["this", 42.42], ["time", 42.65], ["the", 42.88], ["police", 43.05], ["were", 43.4], ["tipped", 43.63], ["off", 43.97]]}, {"s": 44.82, "e": 48.67, "t": "He fled to America, and was later jailed in Alcatraz, for counterfeiting.", "w": [["he", 44.82], ["fled", 44.95], ["to", 45.21], ["america", 45.34], ["and", 45.8], ["was", 46.0], ["later", 46.19], ["jailed", 46.52], ["in", 46.91], ["alcatraz", 47.04], ["for", 47.56], ["counterfeiting", 47.76]]}, {"s": 49.59, "e": 51.2, "t": "Would you have bought the Eiffel Tower?", "w": [["would", 49.59], ["you", 49.84], ["have", 49.99], ["bought", 50.2], ["the", 50.5], ["eiffel", 50.65], ["tower", 50.95]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.t }));
  const w = (i, word, n = 0) => { const xs = P[i].w.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  // scene cuts, all keyed to words (sit in the gaps before the first word of their line)
  const CUT = {
    quiet: P[1].s - 0.05, news: P[2].s - 0.05, official: P[3].s - 0.05, hotel: P[4].s - 0.05, whisper: P[5].s - 0.05,
    tons: P[6].s - 0.08, poisson: P[7].s - 0.06, strange: P[8].s - 0.12, bribe: P[9].s - 0.08, sigh: P[10].s - 0.05,
    convinced: P[11].s - 0.12, crooked: P[12].s - 0.06, paid: P[13].s - 0.06, train: P[14].s - 0.06, shame: P[15].s - 0.05,
    again: P[16].s - 0.06, police: P[17].s - 0.05, ship: P[18].s - 0.1, alcatraz: w(18, 'later') - 0.08, end: P[19].s - 0.3,
  };
  const SLIDE = 0.34;
  const C = {
    yellow: '#ffd34d', cream: '#efe4cc', brick: '#a8473c', ink: '#2a1f1c', gold: '#c9a25a', green: '#6f9a5e',
  };
  // ---------- sets: [wall colour, floor colour, seed] (muted Paris dusk) ----------
  const SETS = {
    dusk: ['#7f8fa6', '#6e6560', 12], quiet: ['#8d917f', '#5b4b3f', 22], cafe: ['#b48d6a', '#5e4434', 32], office: ['#6f7e91', '#6b4a35', 42],
    hotel: ['#4f6656', '#7a5236', 52], rose: ['#a6786f', '#5b4334', 62], night: ['#4c5871', '#57514b', 72], sea: ['#8aa0b3', '#3f5f73', 82],
    bay: ['#66748a', '#4a5560', 92],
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

  // ---------- sets: sculpted wall + table (new palettes for this film) ----------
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

  // ======================= sprites =======================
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
    top: (col) => bake('top' + col, 250, 250, { R: 10, lump: 0.8, seed: 217, color: col, spec: 0.5, draw: (c) => { c.beginPath(); c.roundRect(50, 0, 150, 215, 14); c.fill(); ell(c, 125, 222, 125, 24); }, marks: [[52, 178, 198, 178, 2.2]] }),
    bowler: (col) => bake('bowl' + col, 260, 150, { R: 12, lump: 0.8, seed: 218, color: col, spec: 0.5, draw: (c) => { c.beginPath(); c.ellipse(130, 118, 96, 112, 0, Math.PI, TAU); c.fill(); ell(c, 130, 124, 130, 22); }, marks: [[40, 110, 220, 110, 1.6]] }),
    flat: (col) => bake('flat' + col, 260, 110, { R: 12, lump: 1.2, seed: 219, color: col, draw: (c) => { ell(c, 118, 64, 118, 46); ell(c, 196, 90, 66, 16, -0.1); } }),
    kepi: (col) => bake('kepi' + col, 200, 150, { R: 10, lump: 0.7, seed: 220, color: col, draw: (c) => { c.beginPath(); c.moveTo(12, 56); c.lineTo(188, 40); c.lineTo(168, 128); c.lineTo(32, 128); c.closePath(); c.fill(); ell(c, 100, 132, 100, 18); }, marks: [[30, 100, 170, 100, 2.0]] }),
    tower: () => bake('tower', 520, 1160, { R: 10, dome: 1.0, lump: 1.4, seed: 230, color: '#7c5a44', spec: 0.25, draw: (c) => {
      const L = [[257, 0], [249, 92], [236, 300], [186, 713], [110, 930], [8, 1155]];
      c.beginPath(); c.moveTo(L[0][0], L[0][1]); for (let i = 1; i < L.length; i++) c.lineTo(L[i][0], L[i][1]);
      c.lineTo(512, 1155); for (let i = L.length - 1; i >= 0; i--) c.lineTo(520 - L[i][0], L[i][1]); c.closePath(); c.fill();
      c.globalCompositeOperation = 'destination-out';
      c.beginPath(); c.ellipse(260, 1160, 170, 205, 0, 0, TAU); c.fill(); // the great arch
      const hw = (y) => { for (let i = 1; i < L.length; i++) if (y <= L[i][1]) { const k = (y - L[i - 1][1]) / (L[i][1] - L[i - 1][1]); return 260 - H.lerp(L[i - 1][0], L[i][0], k); } return 252; };
      const holes = (y0, y1, n) => { const dy = (y1 - y0) / n; for (let r = 0; r < n; r++) { const y = y0 + dy * (r + 0.5), h = hw(y), cols = Math.max(1, Math.round(h * 2 / Math.max(dy * 1.3, 22))), dx = (h * 2 - 18) / cols; for (let q = 0; q < cols; q++) { const x = 260 - h + 9 + dx * (q + 0.5); c.beginPath(); c.moveTo(x, y - dy * 0.36); c.lineTo(x + dx * 0.36, y); c.lineTo(x, y + dy * 0.36); c.lineTo(x - dx * 0.36, y); c.closePath(); c.fill(); } } };
      holes(105, 290, 7); holes(318, 700, 10); holes(728, 918, 5);
      // leg lattice beside the arch
      for (const sd of [-1, 1]) for (let r = 0; r < 5; r++) { const y = 960 + r * 40, h = hw(y), x = 260 + sd * (h - 34 - r * 6); c.beginPath(); c.moveTo(x, y - 14); c.lineTo(x + 12, y); c.lineTo(x, y + 14); c.lineTo(x - 12, y); c.closePath(); c.fill(); }
      c.globalCompositeOperation = 'source-over';
      c.beginPath(); c.roundRect(260 - 170, 918, 340, 30, 6); c.fill();
      c.beginPath(); c.roundRect(260 - 92, 703, 184, 24, 6); c.fill();
      c.beginPath(); c.roundRect(260 - 30, 86, 60, 18, 5); c.fill();
      c.lineWidth = 10; c.beginPath(); c.moveTo(260, 2); c.lineTo(260, -40); c.stroke();
    } }),
    tag: () => bake('tag', 290, 150, { R: 10, lump: 0.9, seed: 231, color: '#e2d3b0', draw: (c) => { c.beginPath(); c.moveTo(40, 0); c.lineTo(290, 0); c.lineTo(290, 150); c.lineTo(40, 150); c.lineTo(0, 75); c.closePath(); c.fill(); c.globalCompositeOperation = 'destination-out'; ell(c, 34, 75, 11, 11); }, fps: prn(232, 290, 150, 1, 24) }),
    deed: () => bake('deed', 250, 320, { R: 9, lump: 0.8, seed: 233, color: '#e6dbc1', draw: (c) => { c.beginPath(); c.roundRect(0, 0, 250, 320, 8); c.fill(); }, marks: [[30, 120, 220, 120, 1.0], [30, 160, 220, 160, 1.0], [30, 200, 200, 200, 1.0], [30, 240, 220, 240, 1.0], [130, 285, 220, 280, 1.4]] }),
    news: () => bake('news', 820, 600, { R: 10, lump: 1.0, seed: 234, color: '#e1d6bc', draw: (c) => { c.beginPath(); c.roundRect(0, 0, 820, 600, 6); c.fill(); }, marks: (() => { const m = []; for (let col = 0; col < 3; col++) for (let r = 0; r < 7; r++) m.push([40 + col * 260, 330 + r * 36, 40 + col * 260 + 210 - (r % 3) * 30, 330 + r * 36, 0.9]); m.push([30, 300, 790, 300, 1.6]); return m; })() }),
    notes: () => bake('notes', 280, 130, { R: 8, lump: 0.8, seed: 235, color: '#8d9a74', draw: (c) => { c.beginPath(); c.roundRect(0, 0, 280, 130, 8); c.fill(); }, marks: [[20, 20, 260, 20, 1.0], [20, 110, 260, 110, 1.0], [140, 40, 140, 90, 1.4]] }),
    coin: () => bake('coin', 80, 80, { R: 10, dome: 1.2, lump: 0.4, seed: 236, color: '#c49a4a', spec: 0.8, draw: (c) => ell(c, 40, 40, 40, 40), marks: [[24, 40, 56, 40, 1.4]] }),
    env: () => bake('env', 260, 160, { R: 9, lump: 0.7, seed: 237, color: '#d9c8a0', draw: (c) => { c.beginPath(); c.roundRect(0, 0, 260, 160, 8); c.fill(); }, marks: [[6, 6, 130, 92, 1.6], [254, 6, 130, 92, 1.6]] }),
    badge: () => bake('badge', 340, 210, { R: 12, dome: 1.1, lump: 0.6, seed: 238, color: '#b8924e', spec: 0.7, draw: (c) => { c.beginPath(); c.roundRect(0, 0, 340, 210, 40); c.fill(); } }),
    seal: () => bake('seal', 130, 130, { R: 14, dome: 1.3, lump: 1.4, seed: 239, color: '#9c3a32', spec: 0.5, draw: (c) => { const r = H.rng(240); c.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * TAU, d = 58 + r.range(-7, 6); i ? c.lineTo(65 + Math.cos(a) * d, 65 + Math.sin(a) * d) : c.moveTo(65 + d, 65); } c.fill(); }, marks: [[40, 65, 90, 65, 2.0], [65, 40, 65, 90, 2.0]] }),
    letter: () => bake('letter', 520, 660, { R: 10, lump: 0.8, seed: 241, color: '#ebe1c8', draw: (c) => { c.beginPath(); c.roundRect(0, 0, 520, 660, 8); c.fill(); }, marks: (() => { const m = [[40, 170, 480, 170, 1.6]]; for (let r = 0; r < 9; r++) m.push([50, 230 + r * 40, 470 - (r % 4) * 40, 230 + r * 40, 0.9]); return m; })() }),
    chand: () => bake('chand', 380, 260, { R: 9, lump: 0.8, seed: 242, color: '#c09a55', spec: 0.8, draw: (c) => { c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(190, 0); c.lineTo(190, 120); c.stroke(); c.beginPath(); c.moveTo(30, 130); c.quadraticCurveTo(190, 230, 350, 130); c.stroke(); ell(c, 190, 150, 50, 36); [30, 110, 270, 350].forEach((x) => { c.beginPath(); c.roundRect(x - 10, 72, 20, 60, 6); c.fill(); }); for (let i = 0; i < 9; i++) ell(c, 60 + i * 32, 200 + Math.sin(i) * 10, 9, 13); } }),
    flame: () => bake('flame', 26, 40, { R: 6, dome: 1.5, lump: 0.2, seed: 243, color: '#efc36a', spec: 0.9, sss: [1.1, 1, 0.8], draw: (c) => { c.beginPath(); c.moveTo(13, 0); c.quadraticCurveTo(26, 26, 13, 40); c.quadraticCurveTo(0, 26, 13, 0); c.fill(); } }),
    gframe: () => bake('gframe', 300, 380, { R: 10, lump: 0.9, seed: 244, color: '#b9944f', spec: 0.6, draw: (c) => { c.beginPath(); c.roundRect(0, 0, 300, 380, 10); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.roundRect(36, 36, 228, 308, 6); c.fill(); } }),
    htable: () => bake('htable', 1040, 330, { R: 14, lump: 1.0, seed: 245, color: '#dccfb2', draw: (c) => { c.beginPath(); c.moveTo(30, 40); c.quadraticCurveTo(520, 0, 1010, 40); c.lineTo(1040, 330); c.lineTo(0, 330); c.closePath(); c.fill(); }, marks: [[200, 90, 190, 320, 1.4], [420, 80, 420, 320, 1.4], [640, 80, 640, 320, 1.4], [860, 90, 870, 320, 1.4]] }),
    ctable: () => bake('ctable', 760, 220, { R: 14, lump: 1.2, seed: 246, color: '#6e4d37', draw: (c) => { ell(c, 380, 60, 380, 60); c.beginPath(); c.roundRect(340, 60, 80, 160, 10); c.fill(); } }),
    gird: () => bake('gird', 190, 40, { R: 7, lump: 0.8, seed: 247, color: '#7c5a44', draw: (c) => { c.beginPath(); c.roundRect(0, 0, 190, 40, 6); c.fill(); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(16 + i * 28, 8); c.lineTo(28 + i * 28, 20); c.lineTo(16 + i * 28, 32); c.lineTo(4 + i * 28, 20); c.closePath(); c.fill(); } } }),
    loco: () => bake('loco', 660, 380, { R: 14, lump: 1.0, seed: 248, color: '#3e4652', spec: 0.5, draw: (c) => { c.beginPath(); c.roundRect(0, 150, 470, 170, 60); c.fill(); c.beginPath(); c.roundRect(420, 40, 240, 290, 14); c.fill(); c.beginPath(); c.roundRect(70, 30, 70, 140, 10); c.fill(); c.beginPath(); c.roundRect(50, 10, 110, 40, 12); c.fill(); c.beginPath(); c.roundRect(0, 320, 660, 40, 10); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.roundRect(470, 80, 140, 110, 12); c.fill(); }, marks: [[180, 160, 180, 310, 2.0], [300, 160, 300, 310, 2.0]] }),
    carr: () => bake('carr', 560, 330, { R: 14, lump: 1.0, seed: 249, color: '#6e403a', draw: (c) => { c.beginPath(); c.roundRect(0, 20, 560, 290, 22); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.roundRect(60, 70, 190, 130, 14); c.fill(); c.beginPath(); c.roundRect(310, 70, 190, 130, 14); c.fill(); }, marks: [[20, 240, 540, 240, 1.6]] }),
    wheel: () => bake('wheel', 130, 130, { R: 12, dome: 1.0, lump: 0.6, seed: 250, color: '#2c2c31', spec: 0.6, draw: (c) => ell(c, 65, 65, 65, 65), marks: [[65, 12, 65, 118, 2.4], [12, 65, 118, 65, 2.4], [28, 28, 102, 102, 2.0]] }),
    puff: () => bake('puff', 130, 120, { R: 16, dome: 1.2, lump: 1.0, seed: 251, color: '#cfcbc4', draw: (c) => { ell(c, 45, 70, 42, 40); ell(c, 82, 52, 46, 44); ell(c, 70, 84, 40, 34); } }),
    clock: () => bake('clock', 230, 230, { R: 12, dome: 1.1, lump: 0.7, seed: 252, color: '#e8dec6', draw: (c) => ell(c, 115, 115, 115, 115), marks: [[115, 18, 115, 40, 1.8], [115, 190, 115, 212, 1.8], [18, 115, 40, 115, 1.8], [190, 115, 212, 115, 1.8]] }),
    door: () => bake('door', 340, 640, { R: 12, lump: 1.0, seed: 253, color: '#45506a', draw: (c) => { c.beginPath(); c.roundRect(0, 0, 340, 640, [120, 120, 6, 6]); c.fill(); }, marks: [[60, 160, 280, 160, 1.6], [60, 160, 60, 600, 1.6], [280, 160, 280, 600, 1.6], [170, 180, 170, 600, 1.4]] }),
    whistle: () => bake('whis', 120, 56, { R: 8, dome: 1.2, lump: 0.4, seed: 254, color: '#b8bfc6', spec: 0.9, draw: (c) => { ell(c, 84, 28, 34, 28); c.beginPath(); c.roundRect(0, 14, 80, 26, 8); c.fill(); } }),
    hull: () => bake('hull', 840, 240, { R: 14, lump: 1.0, seed: 255, color: '#3f4754', draw: (c) => { c.beginPath(); c.moveTo(0, 30); c.lineTo(840, 0); c.lineTo(760, 240); c.lineTo(70, 240); c.closePath(); c.fill(); }, marks: [[10, 70, 820, 44, 2.6]] }),
    deck: () => bake('deck', 520, 130, { R: 10, lump: 0.8, seed: 256, color: '#ded4bd', draw: (c) => { c.beginPath(); c.roundRect(0, 40, 520, 90, 8); c.fill(); c.beginPath(); c.roundRect(80, 0, 340, 50, 8); c.fill(); }, marks: [[30, 80, 490, 80, 1.2]] }),
    funnel: () => bake('funnel', 84, 170, { R: 10, lump: 0.7, seed: 257, color: '#9a4b3f', draw: (c) => { c.beginPath(); c.roundRect(0, 0, 84, 170, 10); c.fill(); }, marks: [[0, 26, 84, 26, 2.2]] }),
    rock: () => bake('rock', 1000, 330, { R: 16, lump: 3.0, seed: 258, color: '#6f675c', draw: (c) => { const r = H.rng(259); c.beginPath(); c.moveTo(0, 330); for (let i = 0; i <= 20; i++) { const x = i * 50, y = 90 + Math.sin(i * 0.5) * 30 + r.range(-24, 24) + (i < 3 || i > 17 ? 120 : 0); c.lineTo(x, y); } c.lineTo(1000, 330); c.closePath(); c.fill(); }, fps: prn(260, 1000, 330, 4, 34) }),
    prison: () => bake('prison', 560, 220, { R: 10, lump: 0.9, seed: 261, color: '#cbc2ad', draw: (c) => { c.beginPath(); c.roundRect(0, 40, 560, 180, 6); c.fill(); c.beginPath(); c.roundRect(150, 0, 260, 60, 6); c.fill(); }, marks: (() => { const m = []; for (let r = 0; r < 3; r++) for (let q = 0; q < 10; q++) m.push([30 + q * 52, 80 + r * 46, 30 + q * 52, 104 + r * 46, 2.4]); return m; })() }),
    lhouse: () => bake('lh', 70, 310, { R: 8, lump: 0.6, seed: 262, color: '#d9d1c0', draw: (c) => { c.beginPath(); c.moveTo(15, 310); c.lineTo(25, 40); c.lineTo(45, 40); c.lineTo(55, 310); c.closePath(); c.fill(); c.beginPath(); c.roundRect(14, 0, 42, 46, 8); c.fill(); } }),
    cloud: (i) => bake('cloud' + i, 380, 150, { R: 16, dome: 1.1, lump: 1.4, seed: 263 + i, color: '#c8ceda', draw: (c) => { const r = H.rng(264 + i); for (let k = 0; k < 6; k++) ell(c, 60 + k * 52, 90 + r.range(-20, 15), r.range(42, 62), r.range(36, 52)); } }),
    pocket: () => bake('pocket', 90, 110, { R: 10, lump: 0.8, seed: 266, color: '#e6dcc6', draw: (c) => { c.beginPath(); c.moveTo(0, 0); c.lineTo(90, 0); c.quadraticCurveTo(95, 90, 45, 110); c.quadraticCurveTo(-5, 90, 0, 0); c.fill(); } }),
    sweat: () => bake('sweat', 40, 60, { R: 8, dome: 1.5, lump: 0.2, seed: 267, color: '#b9d3e0', spec: 1.0, draw: (c) => { c.beginPath(); c.moveTo(20, 0); c.quadraticCurveTo(40, 40, 20, 60); c.quadraticCurveTo(0, 40, 20, 0); c.fill(); } }),
    sash: () => bake('sash', 300, 470, { R: 10, lump: 0.7, seed: 268, color: '#a8473c', draw: (c) => { c.lineWidth = 70; c.lineCap = 'butt'; c.beginPath(); c.moveTo(20, 10); c.lineTo(280, 460); c.stroke(); } }),
  };
  const TOWER = () => B.tower();
  function tower(ctx, x, y, s, o = {}) { // (x,y) = feet centre
    at(ctx, TOWER(), x, y, 260, 1155, { sx: s, sy: s, rot: o.rot || 0, shadow: { blur: 16, dx: 10, dy: 10, a: 0.35 } });
  }

  // ======================= characters (one clay rig, front view) =======================
  const CAST = {
    lustig: { coat: '#4a5468', trou: '#383f4e', skin: '#d6a07c', hair: '#2a201c', hat: 'top', hatC: '#2b2a2e', must: '#2a201c', tie: '#8c3a36' },
    poisson: { coat: '#7c5b3f', trou: '#5b4532', skin: '#e2ae8c', hair: '#7a5c46', bald: true, hat: 'bowler', hatC: '#4a3a2e', tie: '#5d7a58', cheek: true },
    d1: { coat: '#5d6b5a', trou: '#454f43', skin: '#c99272', hair: '#4a3a30', hat: 'flat', hatC: '#59534a', tie: '#7a6a4a' },
    d2: { coat: '#6c5a68', trou: '#4f4350', skin: '#dba889', hair: '#8f8a84', must: '#8f8a84', tie: '#3f4a5c' },
    d3: { coat: '#5a6577', trou: '#434c5a', skin: '#b98466', hair: '#3b2c24', hat: 'bowler', hatC: '#2f2c2c', tie: '#8a6a3a' },
    cop: { coat: '#34405a', trou: '#2c3448', skin: '#d4a07e', hair: '#3a2a20', hat: 'kepi', hatC: '#2e3a55', tie: '#2e3a55' },
  };
  const HANG = { L: [-190, -330], R: [190, -330] };
  // local units: feet at (0,0), head centre (0,-800), shoulders (+-150,-650); s scales; flip mirrors
  function person(ctx, tq, who, x, y, s, o = {}) {
    const K = CAST[who], f = o.flip ? -1 : 1, br = 1 + Math.sin(tq * 2.4 + x * 0.01) * 0.012;
    const L = o.L || HANG.L, R = o.R || HANG.R;
    ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(s * f, s * br);
    const sh = { blur: 10, dx: 5 * f, dy: 7, a: 0.38 };
    if (!o.seated) {
      place(ctx, B.leg(K.trou), -100, -300, { shadow: sh }); place(ctx, B.leg(K.trou), 8, -300, { shadow: sh });
      place(ctx, B.shoe(), -130, -42, { shadow: sh }); place(ctx, B.shoe(), 0, -42, { shadow: sh });
    }
    place(ctx, B.coat(K.coat), -170, -690, { shadow: sh });
    if (o.sash) place(ctx, B.sash(), -150, -670, { shadow: { blur: 6, dx: 3, dy: 4, a: 0.3 } });
    place(ctx, B.shirt(), -55, -688, { shadow: false }); place(ctx, B.tie(K.tie), -22, -682, { shadow: { blur: 4, dx: 2, dy: 3, a: 0.3 } });
    const hy = -800 + (o.nod || 0), hx = o.lean || 0;
    ctx.save(); ctx.translate(hx, 0); if (o.tilt) { ctx.translate(0, hy); ctx.rotate(o.tilt); ctx.translate(0, -hy); }
    place(ctx, B.ear(K.skin), -137, hy - 36, { shadow: false }); place(ctx, B.ear(K.skin), 87, hy - 36, { shadow: false });
    place(ctx, B.head(K.skin), -110, hy - 130, { shadow: sh });
    if (K.cheek || o.blush) { ctx.save(); ctx.globalAlpha = o.blush ? 0.55 * o.blush + 0.15 : 0.22; ctx.fillStyle = '#d0605a'; ctx.filter = 'blur(8px)'; ell(ctx, -62, hy + 30, 30, 20); ell(ctx, 62, hy + 30, 30, 20); ctx.restore(); }
    place(ctx, B[K.bald ? 'bald' : 'hair'](K.hair), -122, hy - 142, { shadow: { blur: 6, dx: 3, dy: 4, a: 0.3 } });
    const look = o.look || [0, 0];
    eyesC(ctx, tq, (look[0] * 6), hy - 18, 0.42, [look[0] * f, look[1]], o.blink != null ? o.blink : blinkAt(tq, (who.length * 3) % 7), o.brow || 0, 230, K.hair, o.lid, o.browUp || 0);
    place(ctx, B.nose(K.skin), -32, hy - 4, { shadow: { blur: 6, dx: 3, dy: 4, a: 0.3 } });
    if (K.must) place(ctx, B.must(K.must), -70, hy + 42, { shadow: { blur: 5, dx: 2, dy: 3, a: 0.3 } });
    const mk = o.mouth || 'flat'; at(ctx, B.mouth(mk), 0, hy + 92, 80, 46, { sx: 0.62, sy: 0.62, shadow: false });
    if (K.hat && !o.noHat) {
      const hl = o.hatLift || 0;
      if (K.hat === 'top') place(ctx, B.top(K.hatC), -125, hy - 105 - 222 - hl, { rot: o.hatRot || 0, ax: 125, ay: 222, shadow: sh });
      if (K.hat === 'bowler') place(ctx, B.bowler(K.hatC), -130, hy - 112 - 124 - hl, { rot: o.hatRot || 0, ax: 130, ay: 124, shadow: sh });
      if (K.hat === 'flat') place(ctx, B.flat(K.hatC), -125, hy - 170, { shadow: sh });
      if (K.hat === 'kepi') { place(ctx, B.kepi(K.hatC), -100, hy - 230, { shadow: sh }); coil(ctx, [[-78, hy - 130], [78, hy - 136]], 18, '#a8473c', 1); }
    }
    ctx.restore();
    // arms: rolled sleeve coils + clay hands
    [[-1, L], [1, R]].forEach(([sd, hp]) => {
      if (!hp) return;
      const s0 = [sd * 150, -650], mid = [(s0[0] + hp[0]) / 2 + sd * 46, (s0[1] + hp[1]) / 2 + 26];
      coil(ctx, bez(s0, mid, hp, 16), 64, K.coat, 1);
      at(ctx, B.hand(K.skin), hp[0], hp[1], 36, 36, { shadow: sh });
    });
    if (o.sweat) at(ctx, B.sweat(), 128, hy - 60 + ((tq * 60) % 40), 20, 30, { shadow: false });
    ctx.restore();
  }
  // a local point of a person -> world
  const pt = (x, y, s, lx, ly, flip) => [x + lx * s * (flip ? -1 : 1), y + ly * s];
  function eyesC(ctx, tq, x, y, s, look, blink, brow, gap, browCol, lid, bu = 0) {
    [-1, 1].forEach((sd) => {
      const ex = x + sd * gap / 2 * s, sy = blink ? 0.12 : (lid || 1);
      at(ctx, B.eyeW(), ex, y, 50, 58, { sx: s * 1.0, sy: s * sy, shadow: { blur: 6, dx: 3, dy: 4, a: 0.3 } });
      if (!blink) at(ctx, B.pupil(), ex + look[0] * 20 * s, y + look[1] * 22 * s * (lid || 1), 26, 26, { sx: s, sy: s * Math.min(1, (lid || 1) + 0.25), shadow: false });
      at(ctx, B.brow(browCol), ex, y - (lid && lid < 0.8 ? 46 : 78) * s - bu * s, 60, 20, { sx: s * (sd < 0 ? -1 : 1), sy: s, rot: sd * brow * 0.32, shadow: { blur: 5, dx: 2, dy: 3, a: 0.3 } });
    });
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


  // ======================= scenes =======================
  const S = {};
  const GY = 1440; // standing feet line (world)
  const set = (ctx, name) => ctx.drawImage(setLayer(name), 0, 0);
  const lt = (tq, a) => tq - a;
  const HK = { tx: 400, tw: 0.97, lx: 700, ls: 0.64 };
  // hook staging, shared with the end scene so the last frame loops into the first
  function hookStage(ctx, tq, o = {}) {
    clouds(ctx, tq, [[170, 360, 1.0, 0, 5], [840, 520, 0.8, 1, 4], [420, 700, 0.6, 2, 6]]);
    contact(ctx, HK.tx, GY - 4, 290, 24, 0.35);
    tower(ctx, HK.tx, GY, HK.tw);
    tagAt(ctx, tq, HK.tx - 70 * HK.tw, GY - 442 * HK.tw, 1.0, o.tag || 'SOLD', Math.sin(tq * 1.7) * 0.07);
    contact(ctx, HK.lx, GY - 4, 120, 16);
    const wave = Math.sin(tq * 3.1) * 14;
    const R = [210 + wave * 0.4, -560 + wave], Lh = [-150, -380];
    person(ctx, tq, 'lustig', HK.lx, GY, HK.ls, { look: o.look || [-0.55, -0.1], mouth: o.mouth || 'smirk', brow: -0.3, R, L: Lh, hatLift: o.hatLift || 0 });
    const [dx, dy] = pt(HK.lx, GY, HK.ls, R[0], R[1]);
    deedAt(ctx, tq, dx + 18, dy - 110, 0.78, 0.08 + wave * 0.004);
    if (o.fake != null) stampWord(ctx, tq, 'FAKE', dx + 20, dy - 75, 50, o.fake, -0.28, C.brick);
    // re-draw the holding hand over the deed
    at(ctx, B.hand(CAST.lustig.skin), dx, dy, 36, 36, { sx: HK.ls, sy: HK.ls, shadow: { blur: 6, dx: 3, dy: 4, a: 0.3 } });
  }
  // 0. HOOK: finished at t=0: the Eiffel Tower with a SOLD tag, the con man holding up its deed, + "SOLD FOR SCRAP"
  S.hook = (ctx, t) => {
    const tq = step(t), fk = w(0, 'wasnt') - 0.05;
    set(ctx, 'dusk');
    ctx.save(); camKF(ctx, tq, [[0, 550, 1010, 1.08], [w(0, 'eiffel'), 555, 1005, 1.11], [CUT.quiet, 600, 1030, 1.2]], shakeAt(tq, fk, 0.35, 9), [fk]);
    hookStage(ctx, tq, { fake: fk, look: tq > fk ? [0.2, 0] : [-0.55, -0.1] });
    ctx.restore();
    const px = 108, a = 'NOT FOR ', tot = wordW('NOT FOR SALE', px), x0 = 540 - tot / 2;
    word(ctx, tq, a, x0, 330, px, -9, 1.6, ['#fff6e6', '#f3ead8'], { seed: 1, mode: 'up' });
    word(ctx, tq, 'SALE', x0 + wordW(a, px), 330, px, -9, 1.68, ['#ffd34d', '#f2c641'], { seed: 7, mode: 'up' });
  };
  // police wall + door (used by quiet, shame, police)
  function policeWall(ctx, tq, dx = 110) {
    place(ctx, B.door(), dx, 780, { sx: 0.9, sy: 0.9, ax: 0, ay: 0, shadow: { blur: 16, dx: 8, dy: 8, a: 0.35 } });
    label(ctx, tq, 'POLICE', dx + 153, 735, 78, -9, ['#efe4cc', '#e8dcc0'], { seed: 21 });
  }
  // 1. QUIET: the buyer clutches the deed, finger on his lips, beside the police door; a red X slaps on the door
  S.quiet = (ctx, t) => {
    const tq = step(t), L0 = lt(tq, CUT.quiet), xT = w(1, 'police') - 0.04;
    set(ctx, 'quiet');
    ctx.save(); camKF(ctx, tq, [[CUT.quiet, 540, 990, 1.0], [CUT.news, 560, 970, 1.07]], shakeAt(tq, xT, 0.3, 8), [xT]);
    policeWall(ctx, tq);
    if (tq >= xT) redX(ctx, 263, 1080, 1.1, ph(tq, xT, xT + 0.2));
    const shake = tq > w(1, 'never') - 0.05 && tq < w(1, 'police') ? Math.sin(tq * 20) * 18 : 0;
    contact(ctx, 690, GY + 56, 150, 18);
    person(ctx, tq, 'poisson', 690, GY + 60, 0.92, { look: [-0.85, 0.1], mouth: 'worry', brow: 1, lean: shake, R: [40, -720], L: [-210, -520], sweat: true });
    const [hx, hy] = pt(690, GY + 60, 0.92, -210, -520);
    deedAt(ctx, tq, hx - 10, hy - 40, 0.72, -0.15);
    at(ctx, B.hand(CAST.poisson.skin), hx, hy, 36, 36, { sx: 0.92, sy: 0.92, shadow: { blur: 6, dx: 3, dy: 4, a: 0.3 } });
    ctx.restore();
  };
  // 2. NEWS: the con man peeks over a newspaper: TOWER REPAIRS; his name pops; coins stack on 'costly'
  S.news = (ctx, t) => {
    const tq = step(t), tw = w(2, 'tower'), cs = w(2, 'costly') - 0.06, sly = w(2, 'con') - 0.05;
    set(ctx, 'cafe');
    ctx.save(); camKF(ctx, tq, [[CUT.news, 540, 930, 1.0], [w(2, 'read') - 0.05, 540, 940, 1.02], [tw - 0.12, 600, 1040, 1.24], [cs - 0.1, 620, 1080, 1.26], [CUT.official, 600, 1060, 1.2]], 0, [tw - 0.12, cs]);
    const lift = tq > w(2, 'read') - 0.05 ? Math.sin(H.clamp((tq - w(2, 'read') + 0.05) * 3) * Math.PI) * -16 : 0;
    const look = tq > sly ? [0.85, 0.25] : [0, 0.6];
    person(ctx, tq, 'lustig', 540, 1420, 0.9, { seated: true, look, lid: tq > sly ? 0.62 : 1, brow: tq > sly ? -0.7 : 0, mouth: tq > sly ? 'smirk' : 'flat', L: [-430, -570 + lift / 0.9], R: [430, -570 + lift / 0.9] });
    ctx.save(); ctx.translate(0, lift);
    place(ctx, B.news(), 130, 885, { ax: 0, ay: 0, shadow: { blur: 18, dx: 8, dy: 10, a: 0.35 } });
    tower(ctx, 235, 1165, 0.2);
    label(ctx, tq, 'DAILY NEWS', 540, 940, 40, -9, '#5a5048', { seed: 37 });
    const pk = tq >= tw - 0.06 ? popK(tq, tw - 0.06) || 1 : 1;
    ctx.save(); ctx.translate(620, 1040); ctx.scale(pk, pk); label(ctx, tq, 'TOWER', 0, 0, 112, -9, C.ink, { seed: 31 }); ctx.restore();
    label(ctx, tq, 'REPAIRS', 620, 1140, 80, -9, '#8c3a36', { seed: 33 });
    ctx.restore();
    at(ctx, B.hand(CAST.lustig.skin), 153, 907 + lift, 36, 36, { sx: 0.9, sy: 0.9 }); at(ctx, B.hand(CAST.lustig.skin), 927, 907 + lift, 36, 36, { sx: 0.9, sy: 0.9 });
    for (let i = 0; i < 7; i++) { const st = cs + i * 0.1, L = life(tq, st); if (!L) continue; place(ctx, B.coin(), 690 + (i % 2) * 18 - 40, 1430 - i * 22, { ax: 40, ay: 40, sx: L.sx * 1.2, sy: L.sy * 0.6 * 1.2, shadow: { blur: 6, dx: 3, dy: 4, a: 0.35 } }); }
    for (let i = 0; i < 5; i++) { const st = cs + 0.15 + i * 0.1, L = life(tq, st); if (!L) continue; place(ctx, B.coin(), 820 + (i % 2) * 14 - 40, 1440 - i * 22, { ax: 40, ay: 40, sx: L.sx * 1.2, sy: L.sy * 0.6 * 1.2, shadow: { blur: 6, dx: 3, dy: 4, a: 0.35 } }); }
    ctx.restore();
    ctx.save(); camKF(ctx, tq, [[CUT.news, 540, 930, 1.0]]);
    label(ctx, tq, 'VICTOR LUSTIG', 540, 330, 82, w(2, 'victor') - 0.08, ['#fff6e6', '#f3ead8'], { seed: 35, en: w(2, 'tower') - 0.3, mode: 'up' });
    ctx.restore();
  };
  // 3. OFFICIAL: a ministry letterhead; the sash drops on him; a red wax seal slams on 'official'
  S.official = (ctx, t) => {
    const tq = step(t), sa = w(3, 'posed') - 0.05, se = w(3, 'official') - 0.06;
    set(ctx, 'office');
    ctx.save(); camKF(ctx, tq, [[CUT.official, 560, 960, 1.0], [CUT.hotel, 520, 950, 1.07]], shakeAt(tq, se, 0.3, 8), [sa, se]);
    place(ctx, B.letter(), 50, 620, { ax: 0, ay: 0, sx: 0.86, sy: 0.86, rot: -0.04, shadow: { blur: 14, dx: 7, dy: 9, a: 0.35 } });
    label(ctx, tq, 'MINISTRY', 274, 730, 62, -9, C.ink, { seed: 41 });
    label(ctx, tq, 'OF POSTS', 274, 795, 46, -9, '#5a5048', { seed: 43 });
    const L = life(tq, se); if (L) at(ctx, B.seal(), 360, 1060, 65, 65, { sx: L.sx * 1.2, sy: L.sy * 1.2 });
    contact(ctx, 780, GY - 4, 130, 16);
    const sashK = tq >= sa ? Math.max(0, 1 - (tq - sa) * 6) : 1;
    person(ctx, tq, 'lustig', 780, GY, 0.78, { look: [-0.7, 0.2], mouth: 'smirk', brow: -0.4, sash: tq >= sa, L: [-340, -560], R: [180, -330], nod: tq >= sa && tq < sa + 0.3 ? 10 : 0 });
    if (tq < sa + 0.2) { ctx.save(); ctx.globalAlpha = 1; place(ctx, B.sash(), 780 - 150 * 0.78, GY - 670 * 0.78 - 400 * sashK - (tq < sa ? 2000 : 0), { ax: 0, ay: 0, sx: 0.78, sy: 0.78 }); ctx.restore(); }
    ctx.restore();
  };
  // 4. HOTEL: chandelier, gold frames; four dealers at a white table look up on 'dealers'
  const DEAL = [['d1', 210, 0.6], ['d2', 420, 0.62], ['d3', 650, 0.6], ['poisson', 870, 0.62]];
  function hotelRoom(ctx, tq, swing) {
    place(ctx, B.gframe(), 70, 430, { ax: 0, ay: 0, sx: 0.8, sy: 0.8, shadow: { blur: 12, dx: 6, dy: 8, a: 0.35 } });
    place(ctx, B.gframe(), 770, 430, { ax: 0, ay: 0, sx: 0.8, sy: 0.8, shadow: { blur: 12, dx: 6, dy: 8, a: 0.35 } });
    coil(ctx, [[540, 120], [540 + Math.sin(swing) * 90, 290]], 10, '#a8874a', 1);
    ctx.save(); ctx.translate(540, 120); ctx.rotate(-swing * 0.45); ctx.translate(-540, -120);
    place(ctx, B.chand(), 540 - 190, 290, { ax: 190, ay: 0, shadow: { blur: 14, dx: 6, dy: 10, a: 0.3 } });
    [380, 460, 620, 700].forEach((x, i) => at(ctx, B.flame(), x - 10 + 10, 290 + 60 + Math.sin(tq * 9 + i) * 2, 13, 40, { sx: 1, sy: 1 + Math.sin(tq * 11 + i) * 0.12, shadow: false }));
    ctx.restore();
  }
  S.hotel = (ctx, t) => {
    const tq = step(t), dl = w(4, 'dealers') - 0.1, fy = w(4, 'fancy') - 0.08;
    set(ctx, 'hotel');
    ctx.save(); camKF(ctx, tq, [[CUT.hotel, 540, 920, 1.0], [fy - 0.1, 540, 860, 1.06], [CUT.whisper, 540, 820, 1.1]], 0, [fy]);
    hotelRoom(ctx, tq, Math.sin(tq * 1.4) * 0.05 + (tq > fy ? Math.sin((tq - fy) * 7) * 0.25 * Math.exp(-(tq - fy) * 1.5) : 0));
    if (tq > fy && tq < fy + 0.8) { const r = H.rng(44); for (let i = 0; i < 6; i++) { const a = r() * TAU, d = 120 + (tq - fy) * 260; at(ctx, B.flame(), 540 + Math.cos(a) * d, 470 + Math.sin(a) * d * 0.6, 13, 20, { sx: 0.7, sy: 0.7, alpha: 1 - (tq - fy) / 0.8, shadow: false }); } }
    DEAL.forEach(([who, x, s], i) => { const up = tq >= dl + i * 0.1, k = up ? popK(tq, dl + i * 0.1) || 1 : 1;
      person(ctx, tq, who, x, 1340, s * (up ? (k > 1 ? 1.04 : k < 1 ? 0.97 : 1) : 1), { seated: true, look: up ? [0, -0.2] : [0, 0.9], mouth: up ? 'O' : 'flat', L: [-170, -470], R: [170, -470] }); });
    place(ctx, B.htable(), 20, 1180, { ax: 0, ay: 0, shadow: { blur: 18, dx: 0, dy: -10, a: 0.35 } });
    ctx.restore();
  };
  // 5. WHISPER: the con man whispers across the table; the model tower topples into a scrap pile on 'scrap'
  S.whisper = (ctx, t) => {
    const tq = step(t), sc = w(5, 'scrap') - 0.3, tw = w(5, 'tower') - 0.06;
    set(ctx, 'hotel');
    ctx.save(); camKF(ctx, tq, [[CUT.whisper, 540, 960, 1.0], [tw - 0.1, 540, 1000, 1.06], [sc + 0.22, 560, 1060, 1.16], [CUT.tons, 560, 1060, 1.18]], shakeAt(tq, sc + 0.25, 0.35, 10), [sc + 0.25]);
    hotelRoom(ctx, tq, Math.sin(tq * 1.4) * 0.05);
    person(ctx, tq, 'lustig', 290, 1600, 0.95, { seated: true, look: [0.9, 0.1], lid: 0.8, brow: -0.5, mouth: 'smirk', R: [150, -700], L: [-120, -440], lean: 18 });
    person(ctx, tq, 'd2', 830, 1600, 0.88, { seated: true, look: [-0.9, 0.05], mouth: 'O', brow: 0.6, L: [-150, -460], R: [170, -460], lean: -14 });
    if (tq > w(5, 'quietly') - 0.1 && tq < w(5, 'was')) for (let i = 0; i < 3; i++) { const k = ((tq * 2.2 + i / 3) % 1); coil(ctx, bez([430 + k * 80, 820 + i * 34], [460 + k * 80, 800 + i * 34], [490 + k * 80, 830 + i * 34], 6), 10, '#efe4cc', 1 - k); }
    place(ctx, B.htable(), 20, 1250, { ax: 0, ay: 0, shadow: { blur: 18, dx: 0, dy: -10, a: 0.35 } });
    const fall = H.ease.in(ph(tq, sc, sc + 0.25));
    if (fall < 1) { const k = tq >= tw ? (popK(tq, tw) || 1) : 1; tower(ctx, 560, 1300, 0.32 * k, { rot: fall * 1.45 }); }
    else {
      const r = H.rng(55);
      for (let i = 0; i < 9; i++) { const d = tq - sc - 0.25, jx = r.range(-150, 150), jy = r.range(-40, 10), rot = r.range(-0.9, 0.9); place(ctx, B.gird(), 560 + jx * Math.min(1, d * 5) - 95, 1290 + jy - Math.max(0, 0.08 - d) * 300, { ax: 95, ay: 20, rot, sx: 0.75, sy: 0.75, shadow: { blur: 6, dx: 3, dy: 4, a: 0.35 } }); }
      label(ctx, tq, 'SCRAP', 560, 1180, 96, sc + 0.3, ['#ffd34d', '#f2c641'], { seed: 57 });
    }
    ctx.restore();
  };
  // 6. TONS: a mountain of iron girders on a weighbridge: ABOUT 7,000 TONS; a last girder slams on 'iron'
  const PILE = (() => { const r = H.rng(61), out = []; for (let row = 0; row < 9; row++) { const n = 9 - row; for (let i = 0; i < n; i++) out.push([500 + (i - (n - 1) / 2) * 104 + r.range(-20, 20), 1420 - row * 44 + r.range(-8, 8), r.range(-0.25, 0.25)]); } return out; })();
  S.tons = (ctx, t) => {
    const tq = step(t), sv = w(6, 'seven') - 0.06, th = w(6, 'thousand') - 0.06, tn = w(6, 'tons') - 0.06, ir = w(6, 'iron') - 0.06;
    set(ctx, 'rose');
    ctx.save(); camKF(ctx, tq, [[CUT.tons, 540, 960, 1.0], [CUT.poisson, 540, 990, 1.07]], shakeAt(tq, ir + 0.2, 0.4, 12), [sv, th, ir + 0.2]);
    coil(ctx, [[110, 1450], [970, 1450]], 46, '#4a423c', 1);
    PILE.forEach(([x, y, rot], i) => place(ctx, B.gird(), x - 95, y - 20 + Math.sin(tq * 3 + i) * 1.5, { ax: 95, ay: 20, rot, sx: 0.7, sy: 0.9, shadow: { blur: 6, dx: 3, dy: 4, a: 0.35 } }));
    const fd = ph(tq, ir, ir + 0.2); if (tq >= ir - 0.4) place(ctx, B.gird(), 540 - 95, 1050 - 20 - (1 - H.ease.in(fd)) * 700, { ax: 95, ay: 20, rot: 0.1, sx: 1.2, sy: 1.2 });
    person(ctx, tq, 'd1', 880, 1450, 0.3, { look: [-0.7, -0.8], mouth: 'O', brow: 0.8 });
    label(ctx, tq, 'ABOUT', 540, 470, 64, -9, ['#efe4cc', '#e8dcc0'], { seed: 63 });
    label(ctx, tq, '7', 330, 700, 220, sv, ['#ffd34d'], { seed: 65 });
    word(ctx, tq, ',000', 400, 700, 220, th, 99, ['#ffd34d', '#f2c641'], { seed: 66 });
    label(ctx, tq, 'TONS', 540, 880, 140, tn, ['#fff6e6', '#f3ead8'], { seed: 67 });
    if (tq < sv) label(ctx, tq, '?', 540, 700, 220, -9, ['#efe4cc'], { seed: 68 });
    ctx.restore();
  };
  // 7. POISSON: the eager dealer, name pops; a thought bubble with the tower; he leans in on 'badly'
  S.poisson = (ctx, t) => {
    const tq = step(t), nm = w(7, 'andré') - 0.08, wt = w(7, 'took') - 0.06, bd = w(7, 'bait') - 0.06;
    set(ctx, 'rose');
    ctx.save(); camKF(ctx, tq, [[CUT.poisson, 540, 990, 1.0], [bd - 0.1, 540, 950, 1.06], [CUT.strange, 540, 930, 1.12]], 0, [bd]);
    const eager = tq >= wt;
    person(ctx, tq, 'poisson', 470, 1640, 1.02, { look: eager ? [0.7, -0.6] : [0, 0], mouth: eager ? 'smile' : 'flat', brow: eager ? -0.3 : 0.4, L: eager ? [-70, -560] : HANG.L, R: eager ? [70, -560] : HANG.R, lean: tq >= bd ? 16 : 0 });
    const bk = tq >= wt ? popK(tq, wt) || 1 : 0.0;
    if (bk) {
      [[690, 860, 0.3], [740, 790, 0.45]].forEach(([x, y, s]) => at(ctx, B.puff(), x, y, 65, 60, { sx: s * bk, sy: s * bk }));
      ctx.save(); ctx.translate(850, 640); ctx.scale(bk, bk);
      for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; at(ctx, B.puff(), Math.cos(a) * 120, Math.sin(a) * 100, 65, 60, { sx: 1.25, sy: 1.25 }); }
      ctx.fillStyle = '#d6d2cb'; ell(ctx, 0, 0, 150, 120);
      tower(ctx, 0, 120, 0.2 * (tq >= bd ? 1 + Math.sin((tq - bd) * 12) * 0.05 : 1));
      ctx.restore();
    }
    ctx.restore();
    ctx.save(); camKF(ctx, tq, [[CUT.poisson, 540, 990, 1.0]]);
    label(ctx, tq, 'ANDRÉ POISSON', 540, 330, 80, nm, ['#fff6e6', '#f3ead8'], { seed: 71 });
    ctx.restore();
  };
  // 8. STRANGE: the con man raises a finger; a big clay '?' bounces in on 'strange'
  S.strange = (ctx, t) => {
    const tq = step(t), st = w(8, 'strange') - 0.08;
    set(ctx, 'office');
    ctx.save(); camKF(ctx, tq, [[CUT.strange, 540, 960, 1.0], [CUT.bribe, 520, 940, 1.06]], 0, [st]);
    person(ctx, tq, 'lustig', 440, 1620, 1.05, { look: [0.7, -0.5], mouth: tq >= w(8, 'lustig') ? 'smirk' : 'flat', brow: -0.5, R: [220, -930 + Math.sin(tq * 6) * 10], L: [-200, -350] });
    const L = life(tq, st); if (L) { ctx.save(); ctx.translate(840, 700); ctx.rotate(Math.sin(tq * 4) * 0.08); ctx.scale(L.sx, L.sy); label(ctx, tq, '?', 0, 0, 320, -9, ['#ffd34d'], { seed: 81 }); ctx.restore(); }
    ctx.restore();
  };
  // 9. BRIBE: his open palm held out toward the dealer; BRIBE pops over it
  S.bribe = (ctx, t) => {
    const tq = step(t), bb = w(9, 'bribe') - 0.06, as = w(9, 'asked') - 0.06;
    set(ctx, 'office');
    ctx.save(); camKF(ctx, tq, [[CUT.bribe, 540, 980, 1.0], [CUT.sigh, 560, 960, 1.08]], 0, [bb]);
    const out = H.ease.out(ph(tq, as, as + 0.25));
    person(ctx, tq, 'lustig', 330, GY + 40, 0.88, { look: [0.8, 0], mouth: 'smirk', brow: -0.4, R: [H.lerp(190, 330, out), H.lerp(-330, -560, out)] });
    person(ctx, tq, 'poisson', 820, GY + 40, 0.86, { look: [-0.8, 0.2], mouth: tq >= bb ? 'O' : 'flat', brow: tq >= bb ? 0.9 : 0.2 });
    const [hx, hy] = pt(330, GY + 40, 0.88, H.lerp(190, 330, out), H.lerp(-330, -560, out));
    at(ctx, B.hand(CAST.lustig.skin), hx, hy, 36, 36, { sx: 1.5, sy: 1.2 });
    const L = life(tq, bb); if (L) { ctx.save(); ctx.translate(590, 410); ctx.scale(L.sx, L.sy); label(ctx, tq, 'BRIBE', 0, 0, 104, -9, ['#ffd34d', '#f2c641'], { seed: 91 }); ctx.restore(); }
    ctx.restore();
  };
  // 10. SIGH: he shrugs, pockets turned out; a single coin drops on 'little'
  S.sigh = (ctx, t) => {
    const tq = step(t), li = w(10, 'little') - 0.06, sg = w(10, 'said') - 0.06;
    set(ctx, 'office');
    ctx.save(); camKF(ctx, tq, [[CUT.sigh, 540, 960, 1.0], [CUT.convinced, 540, 990, 1.08]]);
    const shrug = Math.sin(tq * 2.2) * 14, sad = tq >= sg;
    person(ctx, tq, 'lustig', 540, GY + 30, 0.95, { look: [0, 0.6], lid: 0.55, brow: 1, mouth: 'frown', tilt: sad ? 0.12 : 0.05, L: [-270, -760 - shrug], R: [270, -760 - shrug] });
    [-1, 1].forEach((sd) => place(ctx, B.pocket(), 540 + sd * 120 * 0.95 - 45, GY + 30 - 300 * 0.95, { ax: 45, ay: 0, sx: 0.95, sy: 0.95 + Math.sin(tq * 5 + sd) * 0.04 }));
    if (tq >= li) { const d = tq - li, y0 = GY + 30 - 230 * 0.95, yb = GY + 10; let y = y0 + 1600 * d * d; if (y > yb) { const d2 = d - Math.sqrt((yb - y0) / 1600); y = yb - Math.abs(Math.sin(d2 * 9)) * 60 * Math.exp(-d2 * 4); }
      place(ctx, B.coin(), 540 + 120 * 0.95 - 40 + d * 40, y - 40, { ax: 40, ay: 40, sx: 0.9, sy: 0.9 }); }
    ctx.restore();
  };
  // 11. CONVINCED (mid-point): the dealer's suspicious squint flips to wide eyes; a green clay check slaps on
  S.convinced = (ctx, t) => {
    const tq = step(t), cv = w(11, 'convinced') - 0.08;
    set(ctx, 'rose');
    ctx.save(); camKF(ctx, tq, [[CUT.convinced, 540, 860, 1.0], [cv - 0.05, 540, 840, 1.02], [cv + 0.1, 540, 800, 1.14], [CUT.crooked, 540, 790, 1.16]], shakeAt(tq, cv, 0.35, 12), [cv]);
    const yes = tq >= cv;
    if (yes) { const k = ph(tq, cv, cv + 0.25); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; coil(ctx, [[540 + Math.cos(a) * 330, 640 + Math.sin(a) * 330], [540 + Math.cos(a) * (330 + 200 * k), 640 + Math.sin(a) * (330 + 200 * k)]], 22, '#e8c46a', 1); } }
    person(ctx, tq, 'poisson', 540, 1740, 1.4, { look: yes ? [0, -0.2] : [0.5, 0], lid: yes ? 1.08 : 0.55, brow: yes ? 0.15 : -0.5, browUp: yes ? 26 : 0, mouth: yes ? 'smile' : 'flat', hatLift: yes ? 30 * Math.exp(-(tq - cv) * 3) : 0, L: [-260, -560], R: [260, -560] });
    if (yes) { const u = ph(tq, cv, cv + 0.18); checkMark(ctx, 790, 470, 1.0, u); }
    ctx.restore();
  };
  // 12. CROOKED: he holds up an OFFICIAL badge; it tilts crooked on 'crooked'; REAL is stamped on 'real'
  S.crooked = (ctx, t) => {
    const tq = step(t), cr = w(12, 'crooked') - 0.05, re = w(12, 'real') - 0.06;
    set(ctx, 'office');
    ctx.save(); camKF(ctx, tq, [[CUT.crooked, 540, 980, 1.0], [cr + 0.15, 540, 1000, 1.08], [re - 0.1, 540, 1010, 1.14], [CUT.paid, 540, 1010, 1.16]], 0, [cr, re]);
    const tilt = tq >= cr ? 0.32 + Math.sin((tq - cr) * 10) * 0.12 * Math.exp(-(tq - cr) * 2.5) : 0;
    const Lh = [-200, -520], Rh = [200, -520];
    person(ctx, tq, 'lustig', 540, GY + 40, 0.85, { look: [0, 0.1], mouth: 'smirk', brow: -0.3, L: Lh, R: Rh, tilt: tilt * 0.3 });
    const bx = 540, by = GY + 40 - 520 * 0.85;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(tilt);
    place(ctx, B.badge(), -170, -105, { ax: 170, ay: 105, sx: 1.05, sy: 1.05, shadow: { blur: 12, dx: 6, dy: 8, a: 0.4 } });
    label(ctx, tq, 'OFFICIAL', 0, 22, 58, -9, '#4a3a22', { seed: 101 });
    ctx.restore();
    [Lh, Rh].forEach((h) => { const [hx, hy] = pt(540, GY + 40, 0.85, h[0], h[1]); at(ctx, B.hand(CAST.lustig.skin), hx, hy + (h[0] < 0 ? -1 : 1) * Math.sin(tilt) * 170, 36, 36, { sx: 0.85, sy: 0.85 }); });
    if (tq >= re) stampWord(ctx, tq, 'REAL', 540, 1260, 86, re, -0.08, '#4f7a46');
    ctx.restore();
  };
  // 13. PAID: across a cafe table, a stack of notes slides from the dealer to the con man; the envelope lands on 'bribe'
  S.paid = (ctx, t) => {
    const tq = step(t), pd = w(13, 'paid') - 0.06, bb = w(13, 'bribe') - 0.06, al = w(13, 'all') - 0.06;
    set(ctx, 'cafe');
    ctx.save(); camKF(ctx, tq, [[CUT.paid, 540, 1010, 1.0], [CUT.train, 560, 1020, 1.07]], 0, [pd, bb]);
    const u = H.ease.inOut(ph(tq, pd, pd + 0.4)), mx = H.lerp(360, 700, u);
    person(ctx, tq, 'poisson', 230, 1470, 0.78, { seated: true, look: [0.8, 0.5], mouth: 'smile', R: [H.lerp(200, 380, u), -420], L: [-160, -420] });
    person(ctx, tq, 'lustig', 850, 1470, 0.78, { seated: true, look: [-0.8, 0.6], mouth: 'smirk', brow: -0.5, lid: 0.75, L: tq >= al ? [-260, -380] : [-180, -420], R: [170, -420] });
    place(ctx, B.ctable(), 160, 1230, { ax: 0, ay: 0, shadow: { blur: 16, dx: 0, dy: -8, a: 0.3 } });
    moneyStack(ctx, mx, 1300, 6, 0.8, -0.05);
    if (tq >= bb - 0.3) { const d = ph(tq, bb - 0.3, bb); place(ctx, B.env(), mx - 104, 1300 - 6 * 13 - 100 - (1 - H.ease.in(d)) * 420, { ax: 104, ay: 64, sx: 0.8, sy: 0.8, rot: (1 - d) * 0.6 }); }
    ctx.restore();
  };
  // 14. TRAIN: he waves from a carriage window as the train pulls away; AUSTRIA sign; a clock on 'hour'
  S.train = (ctx, t) => {
    const tq = step(t), L0 = lt(tq, CUT.train), au = w(14, 'austria') - 0.08, hr = w(14, 'within') - 0.06;
    set(ctx, 'night');
    ctx.save(); camKF(ctx, tq, [[CUT.train, 560, 1060, 1.14], [CUT.shame, 600, 1060, 1.2]], 0, [au]);
    const gx = 30 + L0 * 70, ry = 1360, sc = 1.3, cTop = ry - 330 * sc;
    coil(ctx, [[-200, ry + 18], [1300, ry + 18]], 22, '#3a3530', 1);
    for (let i = 0; i < 14; i++) { const x = ((i * 110 - L0 * 900) % 1540 + 1540) % 1540 - 230; coil(ctx, [[x, ry + 34], [x + 60, ry + 34]], 14, '#5a4a3e', 1); }
    const lx = gx + 760;
    for (let i = 0; i < 6; i++) { const k = ((tq * 0.9 + i / 6) % 1); at(ctx, B.puff(), lx + 130 - k * 520, cTop - 120 - k * 360, 65, 60, { sx: 0.8 + k * 1.4, sy: 0.8 + k * 1.4, alpha: 1 - k, shadow: false }); }
    person(ctx, tq, 'lustig', gx + 201 * sc / 1.3 + 0, cTop + 150 + 800 * 0.58, 0.58, { seated: true, noHat: true, look: [-0.6, 0], mouth: 'flat', brow: -0.4, L: [-150, -400] });
    place(ctx, B.carr(), gx, cTop, { ax: 0, ay: 0, sx: sc, sy: sc, shadow: { blur: 16, dx: 8, dy: 10, a: 0.35 } });
    place(ctx, B.loco(), lx, ry - 380 * sc, { ax: 0, ay: 0, sx: sc, sy: sc, shadow: { blur: 16, dx: 8, dy: 10, a: 0.35 } });
    [[gx + 110, ry - 20], [gx + 620, ry - 20], [lx + 120, ry - 20], [lx + 380, ry - 20], [lx + 640, ry - 20]].forEach(([x, y]) => at(ctx, B.wheel(), x, y, 65, 65, { rot: L0 * 9, sx: 0.95, sy: 0.95 }));
    coil(ctx, [[gx + 560 * sc - 10, ry - 70], [lx + 10, ry - 70]], 18, '#2c2c31', 1);
    if (tq >= au) { const L = life(tq, au); ctx.save(); ctx.translate(560, 430); ctx.scale(L.sx, L.sy); label(ctx, tq, 'AUSTRIA', -40, 0, 100, -9, ['#fff6e6', '#f3ead8'], { seed: 111 }); arrowCoil(ctx, [210, -30], [330, -30], 26, '#ffd34d', 1); ctx.restore(); }
    if (tq >= hr) { const L = life(tq, hr); ctx.save(); ctx.translate(290, 700); ctx.scale(L.sx * 0.8, L.sy * 0.8); at(ctx, B.clock(), 0, 0, 115, 115); const a1 = (tq - hr) * 6; coil(ctx, [[0, 0], [Math.sin(a1) * 80, -Math.cos(a1) * 80]], 14, C.ink, 1); coil(ctx, [[0, 0], [Math.sin(a1 / 12) * 50, -Math.cos(a1 / 12) * 50]], 18, C.ink, 1); ctx.restore(); label(ctx, tq, '1 HOUR', 290, 840, 52, hr + 0.15, ['#efe4cc'], { seed: 113 }); }
    ctx.restore();
  };
  // 15. SHAME: the dealer hurries past the police door, hiding his red face behind his bowler
  S.shame = (ctx, t) => {
    const tq = step(t), L0 = lt(tq, CUT.shame), em = w(15, 'embarrassed') - 0.06, rp = w(15, 'report') - 0.06;
    set(ctx, 'quiet');
    ctx.save(); camKF(ctx, tq, [[CUT.shame, 520, 990, 1.0], [CUT.again, 570, 990, 1.06]]);
    policeWall(ctx, tq);
    const x = 560 + L0 * 90, bob = Math.abs(Math.sin(tq * 8)) * -14, no = tq >= rp ? Math.sin((tq - rp) * 18) * 16 : 0;
    contact(ctx, x, GY + 56, 150, 18);
    const red = H.clamp((tq - em) * 3);
    person(ctx, tq, 'poisson', x, GY + 60 + bob, 0.92, { look: [-0.7, 0.4], brow: 1, lid: 0.8, mouth: 'worry', blush: red, noHat: true, lean: no, L: [-110, -790], R: [110, -790], sweat: red > 0 });
    const hy = GY + 60 + bob - 760 * 0.92;
    place(ctx, B.bowler(CAST.poisson.hatC), x + no * 0.92 - 130 * 0.92, hy, { ax: 130 * 0.92, ay: 0, sx: 0.92, sy: 0.92, rot: Math.PI });
    ctx.restore();
  };
  // 16. AGAIN: back at the tower with a new tag: SALE 2
  S.again = (ctx, t) => {
    const tq = step(t), ag = w(16, 'again') - 0.06;
    set(ctx, 'dusk');
    ctx.save(); camKF(ctx, tq, [[CUT.again, 560, 1000, 1.08], [CUT.police, 600, 1010, 1.14]], 0, [ag]);
    clouds(ctx, tq, [[200, 420, 0.9, 1, 5], [860, 600, 0.7, 2, 4]]);
    tower(ctx, HK.tx, GY, HK.tw);
    tagAt(ctx, tq, HK.tx - 70 * HK.tw, GY - 442 * HK.tw, 1.0, 'TRY 2', Math.sin(tq * 1.7) * 0.07);
    person(ctx, tq, 'lustig', HK.lx, GY, HK.ls, { look: [-0.4, -0.1], mouth: 'smirk', brow: -0.3, R: [210, -560 + Math.sin(tq * 3) * 14], L: [-150, -380] });
    const [dx, dy] = pt(HK.lx, GY, HK.ls, 210, -560 + Math.sin(tq * 3) * 14);
    deedAt(ctx, tq, dx + 18, dy - 110, 0.78, 0.08);
    at(ctx, B.hand(CAST.lustig.skin), dx, dy, 36, 36, { sx: HK.ls, sy: HK.ls });
    if (tq >= ag) { const L = life(tq, ag); ctx.save(); ctx.translate(600, 520); ctx.scale(L.sx, L.sy); label(ctx, tq, 'AGAIN', 0, 0, 120, -9, ['#ffd34d', '#f2c641'], { seed: 121 }); ctx.restore(); }
    ctx.restore();
  };
  // 17. POLICE: a dealer tells a gendarme; the whistle blows on 'police'; the con man sweats at the edge
  S.police = (ctx, t) => {
    const tq = step(t), pl = w(17, 'police') - 0.08, dl = w(17, 'time') - 0.06;
    set(ctx, 'quiet');
    ctx.save(); camKF(ctx, tq, [[CUT.police, 560, 970, 1.0], [pl - 0.05, 580, 950, 1.04], [CUT.ship, 600, 930, 1.1]], shakeAt(tq, pl, 0.3, 7), [pl]);
    const blow = tq >= pl;
    person(ctx, tq, 'd3', 230, GY + 40, 0.72, { look: [0.8, 0], mouth: tq >= dl && !blow ? 'O' : 'flat', brow: 0.5, R: [300, -560 + Math.sin(tq * 10) * 20], lean: 20 });
    person(ctx, tq, 'cop', 560, GY + 40, 0.8, { look: blow ? [0.8, 0] : [-0.8, 0], brow: blow ? -0.8 : 0.3, mouth: blow ? 'blow' : 'flat', R: blow ? [60, -720] : HANG.R });
    if (blow) { const mx = 560 + 0, my = GY + 40 - 708 * 0.8; place(ctx, B.whistle(), mx + 8, my - 22, { ax: 0, ay: 28, sx: 0.8, sy: 0.8 }); for (let i = 0; i < 3; i++) { const k = ((tq - pl) * 3 + i / 3) % 1; coil(ctx, [[mx + 110 + k * 120, my - 40 + (i - 1) * 50 - k * 30 * (i - 1)], [mx + 160 + k * 120, my - 40 + (i - 1) * 60 - k * 30 * (i - 1)]], 14, '#efe4cc', 1 - k); } }
    person(ctx, tq, 'lustig', 905, GY + 40, 0.6, { look: [-0.8, 0], mouth: blow ? 'O' : 'worry', brow: 1, sweat: true, lean: blow ? Math.sin(tq * 30) * 8 : 0, flip: false });
    ctx.restore();
  };
  // 18. SHIP: an ocean liner ploughs west across clay waves: AMERICA
  function waves(ctx, tq, y0, n, col, speed) { for (let r = 0; r < n; r++) { const pts = []; for (let x = -100; x <= 1200; x += 30) pts.push([x, y0 + r * 70 + Math.sin(x * 0.012 + tq * speed + r) * 18]); coil(ctx, pts, 34, H.rgba(H.mix(col, '#ffffff', r * 0.06)), 1); } }
  S.ship = (ctx, t) => {
    const tq = step(t), L0 = lt(tq, CUT.ship), am = w(18, 'america') - 0.08;
    set(ctx, 'sea');
    ctx.save(); camKF(ctx, tq, [[CUT.ship, 540, 1000, 1.0], [CUT.alcatraz, 520, 990, 1.06]], 0, [am]);
    clouds(ctx, tq, [[180, 500, 0.9, 0, 8], [820, 360, 0.7, 2, 6]]);
    const sx = 190 - L0 * 60, rock = Math.sin(tq * 2.4) * 0.025, sy = 1170;
    ctx.save(); ctx.translate(sx + 440, sy + 130); ctx.rotate(rock); ctx.scale(-0.82, 0.82); ctx.translate(-(sx + 440), -(sy + 130));
    [[260, 0], [420, 0]].forEach(([fx]) => place(ctx, B.funnel(), sx + fx, sy - 120 - 170 * 1.05, { ax: 0, ay: 0, sx: 1.05, sy: 1.05 }));
    place(ctx, B.deck(), sx + 150, sy - 125, { ax: 0, ay: 0, sx: 1.1, sy: 1.0 });
    place(ctx, B.hull(), sx, sy, { ax: 0, ay: 0, sx: 1.05, sy: 1.05, shadow: { blur: 14, dx: 6, dy: 8, a: 0.35 } });
    ctx.restore();
    for (let i = 0; i < 5; i++) { const k = ((tq * 0.8 + i / 5) % 1); at(ctx, B.puff(), sx + 380 + k * 260, sy - 340 - k * 300, 65, 60, { sx: 0.7 + k, sy: 0.7 + k, alpha: 1 - k, shadow: false }); }
    waves(ctx, tq, 1340, 4, '#4f7690', 2.2);
    if (tq >= am) { const L = life(tq, am); ctx.save(); ctx.translate(500, 560); ctx.scale(L.sx, L.sy); arrowCoil(ctx, [300, -30], [180, -30], 26, '#ffd34d', 1); label(ctx, tq, 'AMERICA', -60, 0, 100, -9, ['#fff6e6', '#f3ead8'], { seed: 131 }); ctx.restore(); }
    ctx.restore();
  };
  // 19. ALCATRAZ: the island prison in fog; ALCATRAZ pops; iron bars slam down over the frame
  S.alcatraz = (ctx, t) => {
    const tq = step(t), al = w(18, 'alcatraz') - 0.08, bars = al + 0.3;
    set(ctx, 'bay');
    ctx.save(); camKF(ctx, tq, [[CUT.alcatraz, 540, 1080, 1.0], [al, 540, 1060, 1.06], [CUT.end, 540, 1040, 1.12]], shakeAt(tq, bars + 0.12, 0.35, 12), [al, bars + 0.12]);
    clouds(ctx, tq, [[160, 600, 1.0, 1, 10], [900, 760, 0.8, 0, 8]]);
    place(ctx, B.lhouse(), 790, 900, { ax: 0, ay: 0, sx: 1.1, sy: 1.1 });
    place(ctx, B.prison(), 230, 1010, { ax: 0, ay: 0, sx: 0.95, sy: 0.95 });
    place(ctx, B.rock(), 40, 1130, { ax: 0, ay: 0, sx: 1.0, sy: 1.1, shadow: { blur: 16, dx: 6, dy: 8, a: 0.3 } });
    waves(ctx, tq, 1430, 3, '#4a6478', 1.6);
    if (tq >= bars - 0.25) person(ctx, tq, 'lustig', 540, 1980, 1.05, { seated: true, look: [0, 0.3], mouth: 'frown', brow: 0.8, lid: 0.85, L: [-200, -420], R: [200, -420] });
    if (tq >= bars - 0.25) { const d = H.ease.in(ph(tq, bars - 0.25, bars + 0.12)); for (let i = 0; i < 7; i++) { const x = 60 + i * 160; coil(ctx, [[x, -300 + d * 400 - 600 * (1 - d)], [x, 1900 * d + 100]], 46, '#3b3b42', 1); } if (d >= 1) coil(ctx, [[-60, 300], [1140, 300]], 40, '#3b3b42', 1); }
    if (tq >= al) label(ctx, tq, 'ALCATRAZ', 540, 560, 116, al, ['#fff6e6', '#f3ead8'], { seed: 141 });
    ctx.restore();
  };
  // 20. END: back to the hook staging (the camera eases home so the last frame loops into frame 0)
  S.end = (ctx, t) => {
    const tq = step(t);
    set(ctx, 'dusk');
    ctx.save(); camKF(ctx, tq, [[CUT.end, 600, 1030, 1.2], [DURATION - 0.7, 550, 1010, 1.08]]);
    hookStage(ctx, tq, { look: tq < DURATION - 1.2 ? [0, 0.1] : [-0.55, -0.1], mouth: 'flat', fake: -9 });
    ctx.restore();
  };

  // ---------- captions: word-synced, yellow on the spoken word (outside the camera), hand-set groups ----------
  const GROUPS = [[2, 3, 3, 3], [3, 4], [3, 2, 3, 3, 2], [3, 4], [2, 2, 4], [3, 3, 4], [3, 3], [2, 2, 3], [2, 2], [5], [4, 2], [3, 2], [3, 5], [3, 3], [4, 3], [2, 2, 3], [2, 2, 3], [2, 2, 3], [4, 4, 2, 2], [4, 3]];
  const CAPS = (() => { const out = []; P.forEach((p, pi) => { const ws = p.w, tx = p.t.split(/\s+/).filter(Boolean).map((s) => s.replace(/[,.!?]+$/, ''));
    const n = Math.min(tx.length, ws.length); let i = 0; (GROUPS[pi] || []).forEach((len) => { if (i >= n) return; len = Math.min(len, n - i); const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; }); }); return out; })();
  const CUTLIST = Object.values(CUT).sort((a, b) => a - b);
  function captions(ctx, t) {
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.2); if (!c) return;
    if (CUTLIST.some((k) => k > c.s + 0.05 && t >= k && k > c.e - 0.16)) return; // never spill over a cut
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
  const HARD = { quiet: 1, official: 1, whisper: 1, tons: 1, strange: 1, bribe: 1, convinced: 1, crooked: 1, train: 1, again: 1, police: 1, alcatraz: 1, end: 1, sigh: 1 };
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
    const gg = ctx.createLinearGradient(0, 0, Wd, Hd); gg.addColorStop(0, 'rgba(255,225,190,0.36)'); gg.addColorStop(1, 'rgba(40,60,90,0.34)');
    ctx.fillStyle = gg; ctx.fillRect(0, 0, Wd, Hd); ctx.restore();
    H.vignette(ctx, Wd, Hd, 0.42, '18,14,16');
    { const fr = Math.floor(t * 12), f = (H.rng(900 + fr)() - 0.5) * 0.05; ctx.fillStyle = f > 0 ? `rgba(255,240,220,${f})` : `rgba(0,0,0,${-f})`; ctx.fillRect(0, 0, Wd, Hd); }
    if (!GR || GR.width !== Wd) { GR = H.layer(Wd, Hd); const gc = GR.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 0.03 * 255, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.min(255, Math.abs(n) * (n > 0 ? 4 : 1.2)); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GR, 0, 0);
  }

  // ---------- sound: clay foley on every on-screen action (library recordings are mixed in by sound.py) ----------
  function scoreSound(k) {
    const squish = (t, g = 0.5, p = 0, minor = false) => { k.play('press', t, { gain: g, pan: p, minor }); k.noise(t + 0.01, { dur: 0.12, color: 'pink', filter: 'bandpass', f: [[0, 900], [0.12, 300]], q: 1.4, gain: 0.12 * g, pan: p }); };
    const popAt = (t, f = 520, g = 0.5, p = 0, minor = true) => k.play('pop', t, { f, gain: g, pan: p, minor });
    const slide = (t) => { k.play('whoosh', t - 0.05, { dur: 0.45, gain: 0.5, top: 1400 }); k.play('roller', t, { dur: 0.32, gain: 0.3 }); };
    const cut = (t) => k.play('swish', t - 0.04, { gain: 0.35 });
    const letters = (t0, n, st, g = 0.3, pan = 0) => { for (let i = 0; i < n; i++) popAt(t0 + i * st, 420 + (i % 3) * 60, g, pan + (i - n / 2) * 0.04); };
    const metal = (t, g = 0.5, p = 0) => { k.play('impact', t, { gain: g, pan: p }); for (let i = 0; i < 4; i++) k.tone(t + 0.01 + i * 0.05, { f: 900 + i * 370, dur: 0.35, gain: 0.05 * g, verb: 0.25, pan: p }); };
    // HOOK
    k.play('paper', 0.0, { gain: 0.25, dur: 0.3 });
    letters(1.6, 12, 1 / 24, 0.16); k.play('swish', 1.62, { gain: 0.35 });
    k.play('stamp', w(0, 'wasnt') - 0.05, { gain: 0.7 }); k.play('slap', w(0, 'wasnt') - 0.04, { gain: 0.4 });
    // QUIET
    cut(CUT.quiet); k.play('swish', w(1, 'never') - 0.05, { gain: 0.25, minor: true });
    k.play('slap', w(1, 'police') - 0.04, { gain: 0.7 }); k.play('error', w(1, 'police'), { f: 'C4', gain: 0.25 });
    // NEWS
    slide(CUT.news); k.play('paper', w(2, 'read') - 0.06, { gain: 0.45, dur: 0.4 });
    letters(w(2, 'victor') - 0.08, 12, 1 / 30, 0.22);
    squish(w(2, 'tower') - 0.06, 0.5);
    for (let i = 0; i < 12; i++) k.play('tock', w(2, 'costly') - 0.06 + (i < 7 ? i * 0.1 : 0.15 + (i - 7) * 0.1), { f: 2400 + (i % 3) * 300, gain: 0.35, minor: i % 2 === 1 });
    // OFFICIAL
    cut(CUT.official); k.play('whoosh', w(3, 'posed') - 0.25, { dur: 0.3, gain: 0.35, top: 3000 }); k.play('tape', w(3, 'posed') - 0.02, { dur: 0.2, gain: 0.4 });
    k.play('stamp', w(3, 'official') - 0.06, { gain: 0.8 });
    // HOTEL
    slide(CUT.hotel); for (let i = 0; i < 4; i++) popAt(w(4, 'dealers') - 0.1 + i * 0.1, 500 + i * 60, 0.35, -0.6 + i * 0.4, false);
    k.play('sparkle', w(4, 'fancy') - 0.08, { n: 8, gain: 0.35 });
    // WHISPER
    cut(CUT.whisper); k.noise(w(5, 'quietly') - 0.05, { dur: 0.5, filter: 'bandpass', f: 3200, q: 0.8, gain: 0.08, a: 0.1 });
    squish(w(5, 'tower') - 0.06, 0.4);
    k.play('swish', w(5, 'scrap') - 0.3, { gain: 0.3 }); metal(w(5, 'scrap') - 0.05, 0.6);
    letters(w(5, 'scrap') + 0.0, 5, 1 / 24, 0.25);
    // TONS
    cut(CUT.tons); k.play('press', w(6, 'seven') - 0.06, { gain: 0.6 }); k.play('press', w(6, 'thousand') - 0.06, { gain: 0.6 }); letters(w(6, 'tons') - 0.06, 4, 1 / 24, 0.3);
    k.play('whoosh', w(6, 'iron') - 0.45, { dur: 0.35, gain: 0.3 }); metal(w(6, 'iron') + 0.14, 0.9);
    // POISSON
    slide(CUT.poisson); letters(w(7, 'andré') - 0.08, 12, 1 / 30, 0.22);
    for (let i = 0; i < 9; i++) popAt(w(7, 'took') - 0.06 + i * 0.03, 700 + i * 50, 0.25, 0.5);
    k.play('jump', w(7, 'bait') - 0.06, { gain: 0.3 });
    // STRANGE
    cut(CUT.strange); k.play('pop', w(8, 'strange') - 0.08, { f: 300, gain: 0.7 }); k.play('blip', w(8, 'strange') + 0.05, { f: 'A4', gain: 0.5 });
    // BRIBE
    cut(CUT.bribe); k.play('swish', w(9, 'asked') - 0.06, { gain: 0.3 }); letters(w(9, 'bribe') - 0.06, 5, 1 / 24, 0.4); k.play('stamp', w(9, 'bribe') + 0.08, { gain: 0.45 });
    // SIGH
    cut(CUT.sigh); k.noise(w(10, 'said') - 0.1, { dur: 0.7, color: 'pink', filter: 'bandpass', f: [[0, 900], [0.7, 400]], q: 0.8, gain: 0.1, a: 0.25 });
    k.play('tock', w(10, 'little') - 0.06, { f: 2600, gain: 0.3 });
    { const t0 = w(10, 'little') - 0.06 + Math.sqrt(((GY + 10) - (GY + 30 - 230 * 0.95)) / 1600); for (let i = 0; i < 4; i++) k.play('tock', t0 + i * 0.28 * Math.pow(0.7, i), { f: 3000, gain: 0.5 * Math.pow(0.6, i) }); }
    // CONVINCED (mid-point hit)
    cut(CUT.convinced); k.play('riser', w(11, 'convinced') - 0.9, { dur: 0.8, gain: 0.25 });
    k.play('impact', w(11, 'convinced') - 0.08, { gain: 0.8 }); k.play('success', w(11, 'convinced') + 0.02, { gain: 0.5 });
    // CROOKED
    cut(CUT.crooked); k.play('swish', w(12, 'crooked') - 0.05, { gain: 0.35 }); k.play('tock', w(12, 'crooked') + 0.05, { f: 1200, gain: 0.4 });
    k.play('stamp', w(12, 'real') - 0.06, { gain: 0.8 }); k.play('ding', w(12, 'real') + 0.05, { f: 'G5', gain: 0.25 });
    // PAID
    slide(CUT.paid); k.play('paper', w(13, 'paid') - 0.06, { gain: 0.5, dur: 0.4 }); k.play('slap', w(13, 'bribe') - 0.06, { gain: 0.6 }); k.play('paper', w(13, 'all') - 0.06, { gain: 0.35, dur: 0.25 });
    // TRAIN
    cut(CUT.train); for (let i = 0; i < 14; i++) k.noise(CUT.train + i * 0.15, { dur: 0.1, color: 'brown', filter: 'bandpass', f: 600, q: 1, gain: 0.12, minor: true });
    letters(w(14, 'austria') - 0.08, 7, 1 / 24, 0.25); k.play('tock', w(14, 'within') - 0.06, { f: 900, gain: 0.4 }); for (let i = 0; i < 6; i++) k.play('tick', w(14, 'within') + i * 0.16, { gain: 0.3, minor: true });
    // SHAME
    slide(CUT.shame); for (let i = 0; i < 8; i++) k.play('tock', CUT.shame + 0.1 + i * 0.26, { f: 500, gain: 0.25, minor: true });
    k.play('error', w(15, 'embarrassed') - 0.06, { f: 'E3', gain: 0.2 });
    // AGAIN
    cut(CUT.again); letters(w(16, 'again') - 0.06, 5, 1 / 24, 0.35); k.play('stamp', w(16, 'again') + 0.08, { gain: 0.45 });
    // POLICE
    cut(CUT.police); { const t0 = w(17, 'police') - 0.08; k.tone(t0, { f: [[0, 2900], [0.05, 3150], [0.6, 3050]], type: 'triangle', dur: 0.7, gain: 0.14, hold: 0.55 }); for (let i = 0; i < 12; i++) k.tone(t0 + i * 0.05, { f: 3400, type: 'sine', dur: 0.03, gain: 0.06 }); k.noise(t0, { dur: 0.7, filter: 'bandpass', f: 3100, q: 3, gain: 0.08, hold: 0.5 }); }
    // SHIP
    slide(CUT.ship); k.play('buzz', CUT.ship + 0.4, { f: 92, dur: 0.9, gain: 0.35 }); k.noise(CUT.ship, { dur: 1.3, color: 'brown', filter: 'lowpass', f: 700, gain: 0.12, a: 0.3 }); letters(w(18, 'america') - 0.08, 7, 1 / 24, 0.25);
    // ALCATRAZ
    cut(CUT.alcatraz); letters(w(18, 'alcatraz') - 0.08, 8, 1 / 24, 0.25); metal(w(18, 'alcatraz') + 0.22, 1.0); k.play('thud', w(18, 'alcatraz') + 0.24, { f: 70, gain: 0.6 });
    // END
    cut(CUT.end); k.play('swish', w(19, 'bought') - 0.1, { gain: 0.25 }); k.play('ding', w(19, 'tower') + 0.35, { f: 'E5', gain: 0.2 });
  }

  function thumbnail(ctx, Wd, Hd) { explainer(ctx, Wd, Hd, 0.3); }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail;
})();
