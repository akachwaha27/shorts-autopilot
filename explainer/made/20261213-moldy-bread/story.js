// ===== Claymation Set (sage pantry, dusty-blue cutaway, apricot bin corner, terracotta cheese board, teal anatomy, plum warning set), vertical 1080x1920:
// "Why is moldy bread worse than it looks?" (mold root threads through porous bread vs dense hard cheese; stomach acid; mycotoxins) =====
// Plasticine stop-motion on twos (12 fps): every piece is a baked clay lump (heightfield shading, thumbprints, tool marks),
// popped on with squash-and-stretch; root threads and arrows are rolled clay coils; sets change by sliding sideways.
// Clay engine carried over from Zorbly's own 20261208-brain-freeze story.js; every set, prop and scene here is new.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09%?!')); } catch (e) { /* render anyway */ }

  // ---------- BEATS: phrases.json from the Kokoro voiceover (af_bella, speed 1.05) ----------
  const P = [{"s":0.25,"e":1.61,"t":"That green spot on your bread?","w":[["that",0.25],["green",0.48],["spot",0.76],["on",0.99],["your",1.1],["bread",1.32]]},{"s":2.1,"e":3.05,"t":"It's just the tip.","w":[["its",2.1],["just",2.32],["the",2.61],["tip",2.83]]},{"s":3.36,"e":5.82,"t":"The fuzz is a fungus, stalks holding spores.","w":[["the",3.36],["fuzz",3.57],["is",3.85],["a",3.99],["fungus",4.06],["stalks",4.48],["holding",4.91],["spores",5.4]]},{"s":5.96,"e":8.37,"t":"But underneath, thin root threads spread out.","w":[["but",5.96],["underneath",6.15],["thin",6.8],["root",7.07],["threads",7.33],["spread",7.78],["out",8.18]]},{"s":8.56,"e":10.04,"t":"And bread is full of air holes.","w":[["and",8.56],["bread",8.74],["is",9.05],["full",9.17],["of",9.42],["air",9.54],["holes",9.73]]},{"s":10.12,"e":12.66,"t":"So the threads slip deep, where you can't see them.","w":[["so",10.12],["the",10.26],["threads",10.45],["slip",10.91],["deep",11.17],["where",11.43],["you",11.75],["cant",11.95],["see",12.21],["them",12.4]]},{"s":13.46,"e":16.19,"t":"That's why the USDA says: bin the whole loaf.","w":[["thats",13.46],["why",13.86],["the",14.1],["usda",14.35],["says",14.67],["bin",14.99],["the",15.23],["whole",15.47],["loaf",15.87]]},{"s":16.42,"e":17.29,"t":"Hard cheese?","w":[["hard",16.42],["cheese",16.77]]},{"s":17.87,"e":19.88,"t":"Too dense for the roots to travel far.","w":[["too",17.87],["dense",18.07],["for",18.41],["the",18.61],["roots",18.81],["to",19.14],["travel",19.28],["far",19.68]]},{"s":20.09,"e":22.3,"t":"Cut an inch around the spot, and keep the rest.","w":[["cut",20.09],["an",20.27],["inch",20.4],["around",20.64],["the",21.01],["spot",21.2],["and",21.44],["keep",21.63],["the",21.87],["rest",22.06]]},{"s":22.4,"e":23.65,"t":"Already swallowed a bite?","w":[["already",22.4],["swallowed",22.82],["a",23.35],["bite",23.41]]},{"s":24.16,"e":25.51,"t":"Most healthy people are fine.","w":[["most",24.16],["healthy",24.38],["people",24.78],["are",25.11],["fine",25.28]]},{"s":25.69,"e":27.55,"t":"Stomach acid breaks the mold down.","w":[["stomach",25.69],["acid",26.15],["breaks",26.42],["the",26.82],["mold",27.02],["down",27.28]]},{"s":28.43,"e":29.26,"t":"The real worry?","w":[["the",28.43],["real",28.64],["worry",28.92]]},{"s":29.81,"e":32.51,"t":"Some molds make poisons called mycotoxins.","w":[["some",29.81],["molds",30.11],["make",30.48],["poisons",30.78],["called",31.31],["mycotoxins",31.76]]},{"s":32.59,"e":34.04,"t":"So, that spot on your bread.","w":[["so",32.59],["that",32.73],["spot",33.0],["on",33.28],["your",33.42],["bread",33.7]]},{"s":34.31,"e":36.3,"t":"Would you cut it off, or toss the loaf?","w":[["would",34.31],["you",34.65],["cut",34.86],["it",35.06],["off",35.2],["or",35.41],["toss",35.54],["the",35.82],["loaf",36.02]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.t }));
  const w = (i, word, n = 0) => { const xs = P[i].w.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  // scene cuts sit in the pauses between phrases
  const CUT = { macro: 3.2, cut: 5.89, bin: 12.95, cheese: 16.3, belly: 22.35, worry: 27.95, end: 32.55 };
  const SLIDE = 0.34;
  // ---------- helpers ----------
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const step = (t) => Math.floor(t * 12 + 1e-6) / 12; // on twos
  const nrm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const LIGHT = nrm([-0.5, -0.66, 0.58]), HALF = nrm([LIGHT[0], LIGHT[1], LIGHT[2] + 1]);
  const C = {
    skin: '#e3a77f', skinD: '#c98a63', flesh: '#f2c7ab', hair: '#4a2f22', shirt: '#d65a3c', dark: '#2a1d1f', white: '#f6efe3',
    maroon: '#7a2b33', tongue: '#e0707a', brain: '#ef8fb0', artery: '#c8323b', nerve: '#f2c14e', frost: '#bfe6f2', cheek: '#ec8a86',
    cone: '#d9a35b', pink: '#ef8fa6', mint: '#9fd8b0', choc: '#7a4a32', red: '#d9473b', green: '#4f9a52', cream: '#f6efe3', yellow: '#ffd34d',
  };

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
  const SETS = { pantry: ['#8fa37a', '#7a4e33', 12], cut: ['#6d8199', '#8a5a3a', 22], bin: ['#d08a4f', '#4b5d3f', 32], cheese: ['#b8573f', '#46505a', 42], belly: ['#3f7f7a', '#d9bf93', 52], worry: ['#5a3f5e', '#6b4a3a', 62] };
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
  // seeded branching root threads (hyphae) from a point, biased in direction ang
  function hyphae(seed, x0, y0, ang, len, depth, spread = 0.55, stepL = 16) {
    const r = H.rng(seed), out = [];
    const grow = (x, y, a, L, d, t0) => {
      const pts = [[x, y]]; let n = Math.max(2, Math.floor(L / stepL));
      for (let i = 0; i < n; i++) { a += (r() - 0.5) * spread; a = H.lerp(a, ang, 0.12); x += Math.cos(a) * stepL; y += Math.sin(a) * stepL; pts.push([x, y]);
        if (d > 0 && i > 1 && r() < 0.16) grow(x, y, a + (r() < 0.5 ? -1 : 1) * r.range(0.5, 1.1), L * r.range(0.35, 0.6), d - 1, t0 + (i / n) * 0.6); }
      out.push({ pts, t0, d });
    };
    grow(x0, y0, ang, len, depth, 0);
    return out;
  }
  function drawHyphae(ctx, set, u, wd, col) { set.forEach((h) => { const k = H.clamp((u - h.t0 * 0.55) / (1 - h.t0 * 0.55)); coil(ctx, h.pts, wd * (h.d >= 2 ? 1 : h.d === 1 ? 0.8 : 0.62), col, k, { tipBall: true }); }); }

  // ---------- bread, mold, faces, props ----------
  const SLICE = [[0.09, 1], [0.06, 0.62], [0.04, 0.38], [0.0, 0.22], [0.07, 0.07], [0.28, 0.0], [0.5, 0.05], [0.72, 0.0], [0.93, 0.07], [1, 0.22], [0.96, 0.38], [0.94, 0.62], [0.91, 1]];
  const holesIn = (seed, w_, h_, n, rmin, rmax, top = 0) => { const r = H.rng(seed); return Array.from({ length: n }, () => [r.range(w_ * 0.1, w_ * 0.9), r.range(top + (h_ - top) * 0.06, h_ * 0.93), r.range(rmin, rmax), r.range(0.6, 1.0), r() * 3]); };
  const B = {
    crust: () => bake('crust', 820, 880, { R: 26, lump: 2.2, seed: 101, color: '#b5713a', draw: (c) => { smoothPath(c, SLICE, 820, 880); c.fill(); }, fps: prn(102, 820, 880, 3, 34) }),
    crumb: () => bake('crumb', 740, 790, { R: 16, lump: 1.6, seed: 103, color: '#f1dba9', spec: 0.15, draw: (c) => { smoothPath(c, SLICE, 740, 790); c.fill(); c.globalCompositeOperation = 'destination-out'; holesIn(104, 740, 790, 46, 7, 22, 60).forEach(([x, y, r, k, a]) => { c.beginPath(); c.ellipse(x, y, r, r * k, a, 0, TAU); c.fill(); }); }, fps: prn(105, 740, 790, 4, 30) }),
    rim: (b) => bake('rim' + b, 330, 280, { R: 16, lump: 1.8, seed: 110 + b, boil: b, color: '#dfe7cc', spec: 0.1, draw: (c) => { const r = H.rng(111); for (let i = 0; i < 26; i++) { const a = r() * TAU, d = r.range(30, 105); c.beginPath(); c.arc(165 + Math.cos(a) * d * 1.15, 140 + Math.sin(a) * d * 0.9, r.range(22, 44), 0, TAU); c.fill(); } } }),
    mold: (b) => bake('mold' + b, 280, 230, { R: 14, lump: 2.4, seed: 120 + b, boil: b, color: '#6f9a4e', spec: 0.2, draw: (c) => { const r = H.rng(121); for (let i = 0; i < 34; i++) { const a = r() * TAU, d = r.range(0, 88); c.beginPath(); c.arc(140 + Math.cos(a) * d * 1.15, 115 + Math.sin(a) * d * 0.85, r.range(14, 34), 0, TAU); c.fill(); } }, fps: prn(122, 280, 230, 2, 22) }),
    spore: (col) => bake('spore' + col, 30, 30, { R: 7, dome: 1.4, lump: 0.3, seed: 130, color: col, spec: 0.5, draw: (c) => { c.beginPath(); c.arc(15, 15, 15, 0, TAU); c.fill(); } }),
    eyeW: () => bake('eyeW', 100, 116, { R: 14, dome: 1.2, lump: 0.3, seed: 71, color: '#f8f2ea', sss: [1.03, 1, 1], spec: 0.6, draw: (c) => { c.beginPath(); c.ellipse(50, 58, 50, 58, 0, 0, TAU); c.fill(); } }),
    pupil: () => bake('pupil', 52, 52, { R: 9, dome: 1.5, lump: 0.2, seed: 72, color: '#231c22', spec: 1.0, draw: (c) => { c.beginPath(); c.arc(26, 26, 26, 0, TAU); c.fill(); } }),
    worry: () => bake('mWorry', 150, 60, { R: 7, dome: 1.3, lump: 0.4, seed: 140, color: '#7a2b33', draw: (c) => { c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(12, 40); c.bezierCurveTo(45, 10, 70, 50, 95, 25); c.quadraticCurveTo(115, 10, 138, 34); c.stroke(); } }),
    smile: () => bake('mSmile', 170, 70, { R: 7, dome: 1.3, lump: 0.4, seed: 141, color: '#7a2b33', draw: (c) => { c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(14, 14); c.quadraticCurveTo(85, 80, 156, 14); c.stroke(); } }),
    mouthO: () => bake('mO', 80, 92, { R: 9, dome: 0.9, lump: 0.4, seed: 142, color: '#7a2b33', draw: (c) => { c.beginPath(); c.ellipse(40, 46, 36, 44, 0, 0, TAU); c.fill(); } }),
    brow: () => bake('brow', 120, 40, { R: 7, dome: 1.3, lump: 0.5, seed: 143, color: '#5a3320', draw: (c) => { c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(12, 30); c.quadraticCurveTo(60, 4, 108, 18); c.stroke(); } }),
  };
  // eyes: (x,y) centre between both, look [-1..1], blink squashes, s scale
  function eyes(ctx, tq, x, y, s, look, blink, brows = 0, gap = 150) {
    [-1, 1].forEach((sd) => {
      const ex = x + sd * gap / 2 * s, sy = blink ? 0.12 : 1;
      at(ctx, B.eyeW(), ex, y, 50, 58, { sx: s, sy: s * sy, shadow: { blur: 8, dx: 4, dy: 5, a: 0.35 } });
      if (!blink) at(ctx, B.pupil(), ex + look[0] * 20 * s, y + look[1] * 26 * s, 26, 26, { sx: s, sy: s, shadow: false });
      if (brows) at(ctx, B.brow(), ex, y - 82 * s, 60, 20, { sx: s * (sd < 0 ? -1 : 1), sy: s, rot: sd * brows * 0.3, shadow: { blur: 6, dx: 3, dy: 4, a: 0.3 } });
    });
  }
  // the slice of bread standing on its crust; (x,y) = bottom centre; mold spot at local (mx,my)
  const SPOT = [560, 560]; // in slice local coords (820x880 box)
  function slice(ctx, tq, x, y, s, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s * (o.sq || 1)); ctx.translate(-410, -880);
    place(ctx, B.crust(), 0, 0, { shadow: { blur: 30, dx: 12, dy: 16, a: 0.45 } });
    place(ctx, B.crumb(), 40, 46, { shadow: false });
    const b = Math.floor(tq * 6) % 2, ms = o.mold ?? 1;
    if (ms > 0) {
      at(ctx, B.rim(b), SPOT[0], SPOT[1], 165, 140, { sx: ms, sy: ms, shadow: { blur: 8, dx: 3, dy: 4, a: 0.25 } });
      at(ctx, B.mold(b), SPOT[0], SPOT[1], 140, 115, { sx: ms, sy: ms, shadow: { blur: 10, dx: 4, dy: 6, a: 0.35 } });
      const r = H.rng(150); for (let i = 0; i < 16; i++) { const a = r() * TAU, d = r.range(10, 80) * ms, bob = Math.sin(tq * 3 + i) * 2; at(ctx, B.spore(i % 3 ? '#2f4f2c' : '#e8eed8'), SPOT[0] + Math.cos(a) * d * 1.1, SPOT[1] + Math.sin(a) * d * 0.8 + bob, 15, 15, { sx: ms * 0.6, sy: ms * 0.6, shadow: false }); }
    }
    if (o.face !== false) {
      const lk = o.look || [0.5, 0.6];
      eyes(ctx, tq, 330, 320, 1.05, lk, o.blink, o.brows ?? 1, 170);
      const m = o.mouth || 'worry';
      at(ctx, m === 'O' ? B.mouthO() : m === 'smile' ? B.smile() : B.worry(), 330, 450, m === 'O' ? 40 : 75, m === 'O' ? 46 : 30, { shadow: { blur: 6, dx: 3, dy: 4, a: 0.3 } });
    }
    ctx.restore();
  }
  const spotScreen = (x, y, s) => [x + (SPOT[0] - 410) * s, y + (SPOT[1] - 880) * s];

  // trash bin (front), (x,y) = bottom centre; lid angle
  const BIN = {
    body: () => bake('binBody', 330, 420, { R: 18, lump: 1.4, seed: 160, color: '#7d8c99', draw: (c) => { c.beginPath(); c.moveTo(10, 0); c.lineTo(320, 0); c.lineTo(285, 420); c.lineTo(45, 420); c.closePath(); c.fill(); }, marks: [[90, 40, 105, 390, 2.2], [165, 40, 165, 390, 2.2], [240, 40, 225, 390, 2.2]], markW: 6, fps: prn(161, 330, 420, 2, 26) }),
    lid: () => bake('binLid', 370, 70, { R: 14, lump: 1.0, seed: 162, color: '#5f6e7c', draw: (c) => { c.beginPath(); c.roundRect(0, 22, 370, 48, 22); c.fill(); c.beginPath(); c.roundRect(140, 0, 90, 34, 14); c.fill(); } }),
  };
  function bin(ctx, tq, x, y, s, lid = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    place(ctx, BIN.body(), -165, -420, { shadow: { blur: 22, dx: 10, dy: 12, a: 0.4 } });
    at(ctx, BIN.lid(), -175, -420, 10, 60, { rot: -lid, shadow: { blur: 14, dx: 6, dy: 8, a: 0.35 } });
    ctx.restore();
  }
  const KNIFE = () => bake('knife', 560, 120, { R: 12, lump: 0.6, seed: 170, color: '#b9c2c9', spec: 0.9, sss: [1, 1, 1.05], draw: (c) => { c.beginPath(); c.moveTo(0, 30); c.lineTo(360, 30); c.lineTo(360, 100); c.quadraticCurveTo(120, 100, 0, 30); c.fill(); } });
  const HANDLE = () => bake('handle', 220, 80, { R: 14, lump: 1.2, seed: 171, color: '#6b3f25', draw: (c) => { c.beginPath(); c.roundRect(0, 0, 220, 80, 30); c.fill(); }, marks: [[60, 12, 60, 68, 1.4], [150, 12, 150, 68, 1.4]] });
  function knife(ctx, x, y, s, rot) { // (x,y) = blade/handle joint
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    place(ctx, KNIFE(), -360, -65, { shadow: { blur: 14, dx: 7, dy: 9, a: 0.4 } });
    place(ctx, HANDLE(), -6, -45, { shadow: { blur: 14, dx: 7, dy: 9, a: 0.4 } });
    ctx.restore();
  }

  // ---------- extra sprites ----------
  const LOAFSEC = [[0.02, 1], [0, 0.55], [0.04, 0.3], [0.2, 0.08], [0.5, 0], [0.8, 0.08], [0.96, 0.3], [1, 0.55], [0.98, 1]];
  const LC = { x: 50, y: 540, w: 980, h: 700, ix: 44, iy: 40 }; // loaf cross-section placement
  const LOAFHOLES = holesIn(204, LC.w - LC.ix * 2, LC.h - LC.iy * 2, 64, 9, 28, 70);
  const X = {
    loafCrust: () => bake('loafCrust', LC.w, LC.h, { R: 26, lump: 2.2, seed: 201, color: '#a8662f', draw: (c) => { smoothPath(c, LOAFSEC, LC.w, LC.h); c.fill(); }, fps: prn(202, LC.w, LC.h, 3, 34) }),
    loafCrumb: () => bake('loafCrumb', LC.w - LC.ix * 2, LC.h - LC.iy * 2, { R: 16, lump: 1.6, seed: 203, color: '#f0d8a4', spec: 0.15, draw: (c) => { const w_ = LC.w - LC.ix * 2, h_ = LC.h - LC.iy * 2; smoothPath(c, LOAFSEC, w_, h_); c.fill(); c.globalCompositeOperation = 'destination-out'; LOAFHOLES.forEach(([x, y, r, k, a]) => { c.beginPath(); c.ellipse(x, y, r, r * k, a, 0, TAU); c.fill(); }); }, fps: prn(205, LC.w - 88, LC.h - 80, 4, 30) }),
    macro: () => bake('macro', 540, 960, { R: 10, lump: 3.0, seed: 210, color: '#efd6a0', spec: 0.12, draw: (c) => { c.fillRect(-20, -20, 580, 1000); c.globalCompositeOperation = 'destination-out'; holesIn(211, 540, 960, 34, 14, 46).forEach(([x, y, r, k, a]) => { c.beginPath(); c.ellipse(x, y, r, r * k, a, 0, TAU); c.fill(); }); } }),
    head: (b) => bake('head' + b, 96, 96, { R: 12, dome: 1.3, lump: 1.6, seed: 220 + b, boil: b, color: '#3b5a3b', spec: 0.35, draw: (c) => { const r = H.rng(221); c.beginPath(); c.arc(48, 48, 40, 0, TAU); c.fill(); for (let i = 0; i < 10; i++) { const a = r() * TAU; c.beginPath(); c.arc(48 + Math.cos(a) * 36, 48 + Math.sin(a) * 36, 12, 0, TAU); c.fill(); } } }),
    loaf: () => bake('loafSide', 620, 330, { R: 22, lump: 2.0, seed: 230, color: '#c4823f', draw: (c) => { smoothPath(c, [[0.02, 1], [0, 0.55], [0.06, 0.2], [0.3, 0.02], [0.7, 0.02], [0.94, 0.2], [1, 0.55], [0.98, 1]], 620, 330); c.fill(); }, marks: [[150, 40, 120, 300, 2.6], [260, 20, 240, 310, 2.6], [370, 20, 380, 310, 2.6], [480, 40, 500, 300, 2.6]], markW: 7, fps: prn(231, 620, 300, 2, 30) }),
    chFront: () => bake('chFront', 780, 400, { R: 14, lump: 1.2, seed: 240, color: '#e9a43a', draw: (c) => { c.beginPath(); c.roundRect(0, 0, 780, 400, 18); c.fill(); }, fps: prn(241, 780, 400, 4, 30) }),
    chTop: () => bake('chTop', 860, 124, { R: 12, lump: 1.0, seed: 242, color: '#f5c55c', spec: 0.25, draw: (c) => { c.beginPath(); c.moveTo(0, 124); c.lineTo(80, 0); c.lineTo(860, 0); c.lineTo(780, 124); c.closePath(); c.fill(); } }),
    chSide: () => bake('chSide', 84, 524, { R: 10, lump: 1.0, seed: 243, color: '#c9862a', draw: (c) => { c.beginPath(); c.moveTo(0, 124); c.lineTo(80, 0); c.lineTo(80, 400); c.lineTo(0, 524); c.closePath(); c.fill(); } }),
    mold2: (b) => bake('moldB' + b, 280, 230, { R: 14, lump: 2.4, seed: 250 + b, boil: b, color: '#4f8a7c', spec: 0.2, draw: (c) => { const r = H.rng(251); for (let i = 0; i < 30; i++) { const a = r() * TAU, d = r.range(0, 80); c.beginPath(); c.arc(140 + Math.cos(a) * d * 1.2, 115 + Math.sin(a) * d * 0.6, r.range(14, 30), 0, TAU); c.fill(); } } }),
    belly: () => bake('belly', 700, 620, { R: 30, lump: 1.8, seed: 260, color: '#e47f8b', draw: (c) => { smoothPath(c, BELLY, 700, 620); c.fill(); }, fps: prn(261, 700, 620, 3, 36), marks: [[120, 500, 260, 560, 2], [480, 120, 600, 200, 2]] }),
    bite: () => bake('bite', 130, 110, { R: 14, lump: 1.4, seed: 270, color: '#eccf98', draw: (c) => { smoothPath(c, [[0.1, 0.2], [0.5, 0], [0.9, 0.15], [1, 0.6], [0.8, 1], [0.3, 0.95], [0, 0.6]], 130, 110); c.fill(); } }),
    warn: () => bake('warn', 270, 240, { R: 18, lump: 1.2, seed: 280, color: '#d9473b', spec: 0.35, draw: (c) => { c.lineJoin = 'round'; c.lineWidth = 40; c.beginPath(); c.moveTo(135, 22); c.lineTo(250, 220); c.lineTo(20, 220); c.closePath(); c.fill(); c.stroke(); } }),
    drop: () => bake('drop', 60, 84, { R: 10, dome: 1.3, lump: 0.4, seed: 290, color: '#8e4fb0', spec: 0.7, draw: (c) => { c.beginPath(); c.moveTo(30, 0); c.bezierCurveTo(44, 30, 60, 46, 58, 60); c.arc(30, 58, 28, 0.05, Math.PI - 0.05); c.bezierCurveTo(0, 46, 16, 30, 30, 0); c.fill(); } }),
  };
  const BELLY = [[0.2, 0.05], [0.38, 0.02], [0.46, 0.18], [0.62, 0.26], [0.86, 0.3], [0.98, 0.5], [0.93, 0.78], [0.72, 0.95], [0.42, 0.99], [0.16, 0.86], [0.05, 0.62], [0.12, 0.38], [0.15, 0.16]];
  const BL = { x: 190, y: 500 };

  // ---------- scenes ----------
  const S = {};
  const HOOKS = 0.95, HX = 540, HY = 1255;
  function floatSpores(ctx, tq, sx, sy, n, spread, rise, seed) { const r = H.rng(seed); for (let i = 0; i < n; i++) { const ph_ = (tq * 0.35 + r()) % 1, x = sx + (r() - 0.5) * spread + Math.sin(tq * 2 + i) * 14, y = sy - ph_ * rise; ctx.save(); ctx.globalAlpha = Math.sin(ph_ * Math.PI) * 0.9; at(ctx, B.spore(i % 2 ? '#e8eed8' : '#4d6b45'), x, y, 15, 15, { sx: 0.7, sy: 0.7, shadow: false }); ctx.restore(); } }
  // 0. HOOK: finished at t=0: a slice of bread with a worried clay face eyeing the green mold spot on its own face + "IT HAS ROOTS"
  S.hook = (ctx, t) => {
    const tq = step(t);
    ctx.drawImage(setLayer('pantry'), 0, 0);
    const tip = w(1, 'tip') - 0.06, [sx, sy] = spotScreen(HX, HY, HOOKS);
    ctx.save(); camKF(ctx, tq, [[0, 540, 900, 1.0], [tip, 620, 925, 1.16], [CUT.macro, sx, sy, 1.55]], shakeAt(tq, tip, 0.4, 10), [tip]);
    contact(ctx, HX, HY - 6, 360, 26);
    const breathe = 1 + Math.sin(tq * 2.6) * 0.012;
    slice(ctx, tq, HX, HY, HOOKS, { sq: breathe, look: [0.65 + Math.sin(tq * 1.7) * 0.15, 0.75], blink: blinkAt(tq, 2), mouth: tq >= tip ? 'O' : 'worry', brows: 1 });
    floatSpores(ctx, tq, sx, sy - 30, 7, 120, 260, 300);
    ctx.restore();
    const px = 112, s1 = 'IT HAS ', tot = wordW('IT HAS ROOTS', px), x0 = 540 - tot / 2;
    word(ctx, tq, s1, x0, 300, px, -9, 1.6, ['#fff6e6', '#f6efe3'], { seed: 1, mode: 'up' });
    word(ctx, tq, 'ROOTS', x0 + wordW(s1, px), 300, px, -9, 1.68, ['#9bd06a', '#7fbf55'], { seed: 7, mode: 'up' });
  };
  // 1. MACRO: inside the spot: pale stalks with dark spore heads on a crumb landscape
  const STALKS = (() => { const r = H.rng(310); return Array.from({ length: 9 }, (_, i) => ({ x: 250 + i * 72 + r.range(-20, 20), y: 1110 + r.range(-30, 20), h: r.range(380, 640), bend: r.range(-60, 60), ph: r() * TAU })); })();
  S.macro = (ctx, t) => {
    const tq = step(t), L = tq - CUT.macro;
    ctx.fillStyle = '#7a4a24'; ctx.fillRect(0, 0, W, HH);
    ctx.save(); camKF(ctx, tq, [[CUT.macro, 540, 940, 1.0], [CUT.cut, 540, 880, 1.08]]);
    const m = X.macro(); ctx.save(); ctx.filter = 'blur(3px)'; ctx.drawImage(m, -m.pad * 2 - 40, -m.pad * 2 - 40, m.width * 2 + 80, m.height * 2 + 80); ctx.restore();
    const b = Math.floor(tq * 6) % 2;
    at(ctx, B.rim(b), 540, 1210, 165, 140, { sx: 3.0, sy: 2.4 });
    at(ctx, B.mold(b), 540, 1200, 140, 115, { sx: 2.9, sy: 2.3 });
    const grow = 0.28 + 0.72 * H.ease.out(ph(tq, w(2, 'stalks') - 0.12, w(2, 'stalks') + 0.45)), pk = popK(tq, w(2, 'spores') - 0.08) || 0.5;
    STALKS.forEach((s, i) => {
      const sw = Math.sin(tq * 1.6 + s.ph) * 14, hh = s.h * grow;
      const top = [s.x + s.bend * grow + sw, s.y - hh];
      const pts = bez([s.x, s.y], [s.x + s.bend * 0.3, s.y - hh * 0.55], top, 14);
      coil(ctx, pts, 18, '#d8e6c2', 1);
      at(ctx, X.head(b), top[0], top[1], 48, 48, { sx: pk * (i % 3 ? 1 : 1.2), sy: pk * (i % 3 ? 1 : 1.2), shadow: { blur: 10, dx: 5, dy: 6, a: 0.4 } });
    });
    if (tq > w(2, 'spores') + 0.2) { const r = H.rng(320); for (let i = 0; i < 14; i++) { const s = STALKS[i % 9], st = w(2, 'spores') + 0.2 + r() * 0.3, d = tq - st; if (d < 0) continue; at(ctx, B.spore('#3b5a3b'), s.x + s.bend + Math.sin(d * 3 + i) * 30 + (r() - 0.5) * 120 * d, s.y - s.h - 40 - d * 260, 15, 15, { sx: 1.2, sy: 1.2 }); } }
    ctx.restore();
  };
  // 2. CUTAWAY: the loaf cut open; root threads grow down from the spot through the air holes
  const LCX = LC.x + LC.ix, LCY = LC.y + LC.iy, LW = LC.w - LC.ix * 2, LH = LC.h - LC.iy * 2;
  const SP2 = [650, 568];
  const HY2 = [].concat(hyphae(401, SP2[0], SP2[1] + 30, Math.PI / 2, 560, 3, 0.55, 15), hyphae(402, SP2[0] - 30, SP2[1] + 28, Math.PI / 2 + 0.7, 420, 2, 0.6, 15), hyphae(403, SP2[0] + 30, SP2[1] + 28, Math.PI / 2 - 0.6, 420, 2, 0.6, 15));
  const BIGHOLES = LOAFHOLES.map((h) => [LCX + h[0], LCY + h[1], h[2]]).filter((h) => h[2] > 18 && Math.abs(h[0] - 650) < 330 && h[1] > 700 && h[1] < 1150).slice(0, 4);
  S.cut = (ctx, t) => {
    const tq = step(t);
    ctx.drawImage(setLayer('cut'), 0, 0);
    ctx.save(); camKF(ctx, tq, [[CUT.cut, 650, 640, 1.45], [w(3, 'underneath'), 650, 680, 1.42], [w(4, 'and') - 0.1, 560, 880, 1.0], [w(5, 'deep') - 0.4, 560, 880, 1.0], [w(5, 'see'), 620, 1010, 1.14], [CUT.bin, 620, 1040, 1.18]], 0, [w(4, 'air') - 0.04, w(5, 'deep') - 0.04]);
    contact(ctx, 540, 1240, 500, 30);
    place(ctx, X.loafCrust(), LC.x, LC.y, { shadow: { blur: 30, dx: 12, dy: 16, a: 0.45 } });
    place(ctx, X.loafCrumb(), LCX, LCY, { shadow: false });
    const u = H.ease.inOut(ph(tq, w(3, 'thin') - 0.15, w(5, 'deep') + 0.35));
    if (u > 0) { ctx.save(); smoothPath(ctx, LOAFSEC, LW, LH, LCX, LCY); ctx.clip(); drawHyphae(ctx, HY2, u, 11, '#e4efcf'); ctx.restore(); }
    const ha = ph(tq, w(4, 'air') - 0.08, w(4, 'air') + 0.1) * (1 - ph(tq, w(5, 'threads'), w(5, 'threads') + 0.25));
    if (ha > 0) BIGHOLES.forEach((h, i) => { const k = popK(tq, w(4, 'air') - 0.08 + i * 0.08); if (!k) return; const r = (h[2] + 18) * k, pts = Array.from({ length: 25 }, (_, j) => [h[0] + Math.cos(j / 24 * TAU) * r, h[1] + Math.sin(j / 24 * TAU) * r * 0.85]); coil(ctx, pts, 12, '#ffd34d', 1); });
    const b = Math.floor(tq * 6) % 2;
    at(ctx, B.rim(b), SP2[0], SP2[1] - 12, 165, 140, { sx: 0.75, sy: 0.6 });
    at(ctx, B.mold(b), SP2[0], SP2[1] - 20, 140, 115, { sx: 0.72, sy: 0.6 });
    ctx.restore();
  };
  // 3. BIN: a whole moldy loaf hops into the bin
  S.bin = (ctx, t) => {
    const tq = step(t), tb = w(6, 'bin') - 0.05, tl = w(6, 'loaf');
    ctx.drawImage(setLayer('bin'), 0, 0);
    ctx.save(); camKF(ctx, tq, [[CUT.bin, 540, 900, 1.0], [CUT.cheese, 600, 920, 1.06]], shakeAt(tq, tl, 0.4, 12), [tl]);
    contact(ctx, 800, 1238, 170, 20);
    const fu = ph(tq, tb, tb + 0.55), inBin = fu >= 0.72;
    const lx = H.lerp(330, 800, fu), ly = H.lerp(1220, 900, fu) - Math.sin(fu * Math.PI) * 380 + (fu > 0.72 ? (fu - 0.72) * 600 : 0), lr = fu * 2.6;
    const lid = tq < tb - 0.25 ? Math.abs(Math.sin(tq * 5)) * 0.06 : tq < tl ? 1.25 : Math.max(0, 1.25 - (tq - tl) * 12);
    const drawLoaf = () => { if (fu >= 1) return; ctx.save(); ctx.translate(lx, ly); ctx.rotate(lr); const hop = fu > 0 ? 1 : 1 + Math.abs(Math.sin(tq * 6)) * 0.03; ctx.scale(1, hop);
      place(ctx, X.loaf(), -310, -330, { shadow: { blur: 20, dx: 9, dy: 12, a: 0.4 } });
      const bb = Math.floor(tq * 6) % 2; at(ctx, B.rim(bb), 90, -300, 165, 140, { sx: 0.55, sy: 0.45 }); at(ctx, B.mold(bb), 90, -305, 140, 115, { sx: 0.52, sy: 0.42 });
      eyes(ctx, tq, -110, -170, 0.62, fu > 0 ? [0.3, -0.6] : [0.8, 0], blinkAt(tq, 5), 1, 150);
      ctx.restore(); };
    if (inBin) drawLoaf();
    if (fu <= 0) contact(ctx, 330, 1222, 300, 22);
    bin(ctx, tq, 800, 1240, 1.0, lid);
    if (!inBin) drawLoaf();
    ctx.restore();
    word(ctx, tq, 'USDA', 540, 420, 130, w(6, 'usda') - 0.06, CUT.cheese - 0.25, ['#fff6e6', '#ffd34d'], { align: 'c', seed: 11 });
  };
  // 4. CHEESE: dense block, shallow roots, cut an inch around the spot, the rest stays
  const CH = { x: 150, y: 840, w: 780, h: 400, d: 80, dh: 124 }, CUTX = 600, SP4 = [810, 800];
  const HY4 = [].concat(hyphae(501, SP4[0] - 40, CH.y + 4, Math.PI / 2, 90, 1, 0.9, 12), hyphae(502, SP4[0] + 10, CH.y + 4, Math.PI / 2 + 0.3, 80, 1, 0.9, 12), hyphae(503, SP4[0] + 60, CH.y + 4, Math.PI / 2 - 0.3, 70, 1, 0.9, 12));
  S.cheese = (ctx, t) => {
    const tq = step(t), tc = w(9, 'cut') - 0.06, tk = w(9, 'keep') - 0.05;
    ctx.drawImage(setLayer('cheese'), 0, 0);
    ctx.save(); camKF(ctx, tq, [[CUT.cheese, 560, 900, 1.0], [w(8, 'dense'), 640, 920, 1.06], [tc, 640, 900, 1.08], [CUT.belly, 600, 900, 1.04]], shakeAt(tq, tc + 0.35, 0.3, 8), [w(8, 'dense') - 0.05]);
    contact(ctx, 560, 1240, 470, 26);
    const fall = tq >= tk ? tq - tk + 1 / 12 : 0, fdx = fall * 520, fdy = fall > 0.25 ? 2400 * (fall - 0.25) ** 2 : 0, frot = fall * 0.9;
    const piece = (left) => { ctx.save(); ctx.beginPath();
      if (left) { ctx.moveTo(0, 2000); ctx.lineTo(CUTX, 2000); ctx.lineTo(CUTX, CH.y); ctx.lineTo(CUTX + CH.d, CH.y - CH.dh); ctx.lineTo(CUTX + CH.d, -500); ctx.lineTo(0, -500); }
      else { ctx.moveTo(2000, 2000); ctx.lineTo(CUTX, 2000); ctx.lineTo(CUTX, CH.y); ctx.lineTo(CUTX + CH.d, CH.y - CH.dh); ctx.lineTo(CUTX + CH.d, -500); ctx.lineTo(2000, -500); }
      ctx.closePath(); ctx.clip();
      if (!left && fall > 0) { ctx.translate(CUTX + fdx, CH.y + CH.h + fdy); ctx.rotate(frot); ctx.translate(-CUTX, -(CH.y + CH.h)); }
      place(ctx, X.chSide(), CH.x + CH.w - 4, CH.y - CH.dh, { shadow: false });
      place(ctx, X.chTop(), CH.x, CH.y - CH.dh, { shadow: { blur: 16, dx: 6, dy: 8, a: 0.3 } });
      place(ctx, X.chFront(), CH.x, CH.y, { shadow: { blur: 24, dx: 10, dy: 12, a: 0.4 } });
      if (!left) {
        const u = H.ease.out(ph(tq, w(8, 'roots') - 0.1, w(8, 'roots') + 0.55));
        if (u > 0) { ctx.save(); ctx.beginPath(); ctx.rect(CH.x, CH.y, CH.w, CH.h); ctx.clip(); drawHyphae(ctx, HY4, u, 10, '#d3e6dc'); ctx.restore(); }
        const b = Math.floor(tq * 6) % 2; at(ctx, B.rim(b), SP4[0], SP4[1] + 6, 165, 140, { sx: 0.82, sy: 0.46 }); at(ctx, X.mold2(b), SP4[0], SP4[1], 140, 115, { sx: 0.8, sy: 0.48 });
      }
      ctx.restore(); };
    piece(true); piece(false);
    if (tq >= tc + 0.3) coil(ctx, [[CUTX, CH.y + 4], [CUTX, CH.y + CH.h - 6]], 8, '#b97a22', 1);
    // knife: hovers, comes down on "cut", lifts away
    const kd = H.ease.in(ph(tq, tc, tc + 0.33)), ku = H.ease.inOut(ph(tq, tc + 0.7, tc + 1.1));
    const ky = H.lerp(H.lerp(300, 890, kd), 240, ku) + (kd <= 0 ? Math.sin(tq * 4) * 12 : 0);
    if (tq < tk + 0.3) knife(ctx, CUTX + 12, ky, 1.0, -Math.PI / 2 + 0.03);
    // the inch: a coil arrow between the cut and the spot + the number
    const ik = popK(tq, w(9, 'inch') - 0.08);
    if (ik && tq < tk + 0.1) { const y = 660; ctx.save(); ctx.translate(670, y); ctx.scale(ik, ik); ctx.translate(-670, -y);
      coil(ctx, [[CUTX + 8, y], [SP4[0] - 95, y]], 12, '#fff6e6', 1); coil(ctx, [[CUTX + 34, y - 22], [CUTX + 8, y], [CUTX + 34, y + 22]], 12, '#fff6e6', 1); coil(ctx, [[SP4[0] - 121, y - 22], [SP4[0] - 95, y], [SP4[0] - 121, y + 22]], 12, '#fff6e6', 1);
      ctx.restore(); }
    if (tq >= w(9, 'rest') - 0.06) { const ck = popK(tq, w(9, 'rest') - 0.06); ctx.save(); ctx.translate(380, 700); ctx.scale(ck, ck); coil(ctx, [[-70, 0], [-15, 55], [85, -60]], 30, '#6cc04a', 1); ctx.restore(); }
    ctx.restore();
    if (tq < tk + 0.1) word(ctx, tq, '1 INCH', 540, 520, 124, w(9, 'inch') - 0.08, tk + 0.1, ['#fff6e6', '#ffd34d'], { align: 'c', seed: 21, mode: 'up' });
  };
  // 5. BELLY: the bite slides down into a cut-open clay stomach; acid rises and dissolves the mold
  const bellyPath = (c, inset = 0) => smoothPath(c, BELLY, 700 - inset * 2, 620 - inset * 2, BL.x + inset, BL.y + inset);
  S.belly = (ctx, t) => {
    const tq = step(t), ts = w(10, 'swallowed') - 0.1, tf = w(11, 'fine') - 0.06, ta = w(12, 'acid') - 0.1, tbk = w(12, 'breaks') - 0.05;
    ctx.drawImage(setLayer('belly'), 0, 0);
    ctx.save(); camKF(ctx, tq, [[CUT.belly, 540, 880, 1.0], [CUT.worry, 540, 860, 1.07]], 0, [tf]);
    const tube = [[330, -60], [330, 300], [345, 470], [360, 560]];
    coil(ctx, tube, 92, '#d06a76', 1);
    // bite in the tube (in front of it, above the stomach)
    const du = ph(tq, ts, ts + 0.55);
    if (du > 0 && du < 1) { const p = along(tube, H.ease.in(du)); at(ctx, X.bite(), p[0], p[1], 65, 55, { sx: 0.7, sy: 0.7, rot: du * 2 }); }
    contact(ctx, 540, 1180, 300, 22);
    place(ctx, X.belly(), BL.x, BL.y, { shadow: { blur: 30, dx: 12, dy: 16, a: 0.45 } });
    // cut-open window in the lower stomach
    ctx.save(); bellyPath(ctx, 46); ctx.rect(0, 0, 0, 0); ctx.clip(); ctx.beginPath(); ctx.rect(0, 790, W, 800); ctx.clip();
    ctx.fillStyle = '#7c2e3e'; ctx.fillRect(0, 700, W, 600);
    const lvl = H.lerp(1010, 880, H.ease.out(ph(tq, ta, ta + 0.6))) + Math.sin(tq * 3) * 6;
    ctx.fillStyle = 'rgba(205,220,80,0.82)'; ctx.beginPath(); ctx.moveTo(0, 1400); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, lvl + Math.sin(x * 0.03 + tq * 4) * 7); ctx.lineTo(W, 1400); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,200,0.55)'; ctx.lineWidth = 6; ctx.beginPath(); for (let x = 0; x <= W; x += 30) (x ? ctx.lineTo(x, lvl + Math.sin(x * 0.03 + tq * 4) * 7) : ctx.moveTo(x, lvl)); ctx.stroke();
    // bubbles
    const r = H.rng(600), nb = tq > ta ? 16 : 5;
    for (let i = 0; i < nb; i++) { const x0 = r.range(330, 800), sp = r.range(0.5, 0.9), ph_ = (tq * sp + r()) % 1, by = 1120 - ph_ * (1120 - lvl), rr = r.range(7, 16);
      ctx.fillStyle = 'rgba(250,255,210,0.75)'; ctx.beginPath(); ctx.arc(x0 + Math.sin(tq * 3 + i) * 8, by, rr, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(x0 - rr * 0.3 + Math.sin(tq * 3 + i) * 8, by - rr * 0.3, rr * 0.3, 0, TAU); ctx.fill(); }
    // the bite floating, shrinking as it's broken down
    if (tq >= ts + 0.55) { const land = H.ease.out(ph(tq, ts + 0.55, ts + 0.85)), sh = 1 - H.ease.inOut(ph(tq, tbk, tbk + 1.0)); if (sh > 0.02) {
      const bx = 540 + Math.sin(tq * 1.5) * 20, by = H.lerp(800, lvl - 10, land) + Math.sin(tq * 2.4) * 6;
      at(ctx, X.bite(), bx, by, 65, 55, { sx: 1.05 * sh, sy: 1.05 * sh, rot: Math.sin(tq * 1.2) * 0.2 });
      const bb = Math.floor(tq * 6) % 2; at(ctx, B.mold(bb), bx + 18 * sh, by - 18 * sh, 140, 115, { sx: 0.24 * sh, sy: 0.22 * sh, shadow: false });
      if (tq > tbk) for (let i = 0; i < 6; i++) { const q = (tq * 1.3 + i / 6) % 1; ctx.fillStyle = `rgba(255,255,220,${0.8 * (1 - q)})`; ctx.beginPath(); ctx.arc(bx + Math.sin(i * 2.1) * 50, by - q * 90, 6, 0, TAU); ctx.fill(); } } }
    ctx.restore();
    // window rim
    ctx.save(); ctx.beginPath(); ctx.rect(0, 790, W, 800); ctx.clip(); ctx.lineWidth = 14; ctx.strokeStyle = '#b8586a'; bellyPath(ctx, 46); ctx.stroke(); ctx.restore();
    coil(ctx, [[BL.x + 110, 790], [BL.x + 640, 790]], 14, '#b8586a', 1);
    // face on the stomach wall: worried until "fine"
    const ok = tq >= tf;
    eyes(ctx, tq, 600, 650, 0.72, ok ? [0, 0.1] : du > 0 && du < 1 ? [-0.8, -0.8] : [-0.5, 0.6], blinkAt(tq, 3), ok ? 0 : 1, 160);
    at(ctx, ok ? B.smile() : tq > ts && tq < ts + 1.2 ? B.mouthO() : B.worry(), 600, 735, ok ? 85 : tq > ts && tq < ts + 1.2 ? 40 : 75, ok ? 35 : tq > ts && tq < ts + 1.2 ? 46 : 30, { sx: 0.75, sy: 0.75, shadow: { blur: 6, dx: 3, dy: 4, a: 0.3 } });
    ctx.restore();
  };
  // 6. WORRY: some molds make poisons: a red warning sign, purple drops ooze from the spot
  S.worry = (ctx, t) => {
    const tq = step(t), tw = w(13, 'worry') - 0.06, tp = w(14, 'poisons') - 0.06;
    ctx.drawImage(setLayer('worry'), 0, 0);
    const [sx, sy] = spotScreen(HX, HY, HOOKS);
    ctx.save(); camKF(ctx, tq, [[CUT.worry, 560, 930, 1.0], [tp, 600, 950, 1.05], [CUT.end, 620, 960, 1.07]], shakeAt(tq, tw, 0.45, 12), [tw]);
    contact(ctx, HX, HY - 6, 360, 26);
    slice(ctx, tq, HX, HY, HOOKS, { mold: 1.25, look: [0.7, 0.8], blink: blinkAt(tq, 4), mouth: tq >= tw ? 'O' : 'worry', brows: 1, sq: 1 + Math.sin(tq * 9) * 0.006 });
    if (tq >= tp) { const r = H.rng(700); for (let i = 0; i < 7; i++) { const st = tp + i * 0.28 + r() * 0.1, per = 1.5; if (tq < st) continue; const ph_ = ((tq - st) % per) / per, gx = sx + r.range(-70, 70), g = Math.min(1, ph_ * 5);
      at(ctx, X.drop(), gx, sy + 40 + ph_ * ph_ * 330, 30, 42, { sx: 0.9 * g, sy: (0.9 + ph_ * 0.4) * g, shadow: { blur: 8, dx: 4, dy: 5, a: 0.35 } }); } }
    ctx.restore();
    const wk = popK(tq, tw);
    if (wk) { const wb = Math.sin(tq * 7) * 0.05; at(ctx, X.warn(), 860, 600, 135, 120, { sx: wk, sy: wk, rot: wb, shadow: { blur: 14, dx: 6, dy: 9, a: 0.45 } }); word(ctx, tq, '!', 860, 650, 120, tw + 0.08, 99, '#fff6e6', { align: 'c', seed: 31 }); }
    word(ctx, tq, 'MYCOTOXINS', 540, 262, 104, w(14, 'mycotoxins') - 0.08, 99, ['#d9a8f0', '#c58be3'], { align: 'c', seed: 41, step: 1 / 48 });
  };
  // 7. END: the same slice, a knife on the left, a bin on the right: cut it or toss it?
  S.end = (ctx, t) => {
    const tq = step(t), tc = w(16, 'cut') - 0.06, tt = w(16, 'toss') - 0.06;
    ctx.drawImage(setLayer('pantry'), 0, 0);
    const s = 0.8, ex = 540, ey = 1250, [sx, sy] = spotScreen(ex, ey, s);
    ctx.save(); camKF(ctx, tq, [[CUT.end, sx, sy - 60, 1.35], [w(15, 'bread'), sx - 30, sy - 80, 1.4], [w(16, 'would') + 0.1, 540, 900, 1.0]]);
    contact(ctx, ex, ey - 6, 300, 22);
    const lookAt = tq >= tt ? [0.9, 0.2] : tq >= tc ? [-0.9, 0.2] : [0.6, 0.8];
    slice(ctx, tq, ex, ey, s, { look: lookAt, blink: blinkAt(tq, 6), mouth: tq >= tc ? 'O' : 'worry', brows: 1, sq: 1 + Math.sin(tq * 2.6) * 0.012 });
    const kw = tq >= tc && tq < tc + 0.6 ? Math.sin((tq - tc) * 40) * 0.12 : 0;
    knife(ctx, 210, 1060 + Math.sin(tq * 2) * 10, 0.75, -1.1 + kw);
    const lid = tq >= tt ? (tq < tt + 0.8 ? 1.0 + Math.sin((tq - tt) * 30) * 0.15 : 1.0) : Math.abs(Math.sin(tq * 3)) * 0.05;
    contact(ctx, 895, 1238, 120, 16);
    bin(ctx, tq, 895, 1240, 0.62, lid);
    ctx.restore();
    word(ctx, tq, 'CUT?', 235, 440, 104, tc, 99, ['#fff6e6', '#f6efe3'], { align: 'c', seed: 51 });
    word(ctx, tq, 'TOSS?', 845, 440, 104, tt, 99, ['#ffd34d', '#ffcf3a'], { align: 'c', seed: 55 });
  };
  // ---------- captions: word-synced, yellow on the spoken word (drawn outside the camera) ----------
  const CAPS = (() => { const out = []; P.forEach((p) => { const ws = p.w, tx = p.t.split(/\s+/).filter(Boolean).map((s) => s.replace(/[,.!?]+$/, ''));
      const n = Math.min(tx.length, ws.length); let i = 0; while (i < n) { const len = Math.min(3, n - i); const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  function captions(ctx, t) {
    if (t < 1.8) return;
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.25); if (!c) return;
    const size = 86, y = 1262; ctx.save(); ctx.font = FR(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 100) / total);
    const k = 0.86 + 0.14 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, y); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04; const cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.lineJoin = 'round'; ctx.lineWidth = 18; ctx.strokeStyle = 'rgba(38,20,14,0.94)'; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.yellow : '#fffaf0'; ctx.globalAlpha = on ? 1 : 0.6; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

    // camera by keyframes [t, cx, cy, z] (eased between), plus drift, shake and punches; all stepped

  // ---------- dispatcher ----------
  const ORDER = [['hook', 0], ['macro', CUT.macro], ['cut', CUT.cut], ['bin', CUT.bin], ['cheese', CUT.cheese], ['belly', CUT.belly], ['worry', CUT.worry], ['end', CUT.end]];
  const HARD = { macro: true, cut: true, belly: true, end: true }; // zoom-through and gag cuts; the rest slide the set sideways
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
    const gg = ctx.createLinearGradient(0, 0, Wd, Hd); gg.addColorStop(0, 'rgba(255,225,180,0.42)'); gg.addColorStop(1, 'rgba(40,70,80,0.32)');
    ctx.fillStyle = gg; ctx.fillRect(0, 0, Wd, Hd); ctx.restore();
    H.vignette(ctx, Wd, Hd, 0.4, '20,12,8');
    { const fr = Math.floor(t * 12), f = (H.rng(900 + fr)() - 0.5) * 0.05; ctx.fillStyle = f > 0 ? `rgba(255,240,220,${f})` : `rgba(0,0,0,${-f})`; ctx.fillRect(0, 0, Wd, Hd); }
    if (!GR || GR.width !== Wd) { GR = H.layer(Wd, Hd); const gc = GR.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 0.03 * 255, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.min(255, Math.abs(n) * (n > 0 ? 4 : 1.2)); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GR, 0, 0);
  }

  // ---------- sound: clay foley on every on-screen action ----------
  function scoreSound(k) {
    const squish = (t, g = 0.5, p = 0, minor = false) => { k.play('press', t, { gain: g, pan: p, minor }); k.noise(t + 0.01, { dur: 0.12, color: 'pink', filter: 'bandpass', f: [[0, 900], [0.12, 300]], q: 1.4, gain: 0.12 * g, pan: p }); };
    const popAt = (t, f = 520, g = 0.5, p = 0, minor = true) => k.play('pop', t, { f, gain: g, pan: p, minor });
    const slide = (t) => { k.play('whoosh', t - 0.05, { dur: 0.45, gain: 0.55, top: 1400 }); k.play('roller', t, { dur: 0.32, gain: 0.35 }); };
    const slap = (t, g = 0.6, p = 0) => { k.play('slap', t, { gain: g, pan: p }); k.play('thud', t, { f: 110, gain: 0.35 * g, pan: p }); };
    const letters = (t0, n, st, g = 0.3, pan = 0) => { for (let i = 0; i < n; i++) popAt(t0 + i * st, 420 + (i % 3) * 60, g, pan + (i - n / 2) * 0.05); };
    const W_ = (i, s, n) => w(i, s, n);
    // HOOK
    k.play('buzz', 0.0, { dur: 0.5, f: 70, gain: 0.18 });
    for (let i = 0; i < 4; i++) popAt(0.3 + i * 0.6, 900 + i * 40, 0.15, 0.3);
    letters(1.6, 10, 1 / 24, 0.18); k.play('swish', 1.62, { gain: 0.4 });
    k.play('swish', W_(1, 'tip') - 0.3, { gain: 0.3 }); squish(W_(1, 'tip') - 0.06, 0.6, 0.2);
    k.play('whoosh', CUT.macro - 0.25, { dur: 0.35, gain: 0.45, top: 2200 });
    // MACRO
    for (let i = 0; i < 9; i++) k.play('stroke', W_(2, 'stalks') - 0.1 + i * 0.05, { gain: 0.22, minor: true });
    for (let i = 0; i < 9; i++) popAt(W_(2, 'spores') - 0.08 + i * 0.04, 640 + (i % 4) * 90, 0.3, ((i % 5) - 2) * 0.3);
    k.play('sparkle', W_(2, 'spores') + 0.25, { n: 6, gain: 0.25 });
    // CUTAWAY
    k.play('paper', CUT.cut, { gain: 0.3 }); squish(CUT.cut + 0.04, 0.45);
    k.play('riser', W_(3, 'thin') - 0.1, { dur: 1.2, gain: 0.18 });
    for (let i = 0; i < 18; i++) k.play('stroke', W_(3, 'thin') - 0.1 + i * 0.26, { gain: 0.16, minor: true, pan: Math.sin(i) * 0.4 });
    for (let i = 0; i < 4; i++) popAt(W_(4, 'air') - 0.08 + i * 0.08, 380 + i * 50, 0.45, (i - 1.5) * 0.3, false);
    k.play('thud', W_(5, 'deep') - 0.05, { f: 90, gain: 0.35 }); k.play('riser', W_(5, 'slip') - 0.2, { dur: 0.5, gain: 0.2 });
    // BIN
    slide(CUT.bin);
    letters(W_(6, 'usda') - 0.06, 4, 1 / 24, 0.4); k.play('stamp', W_(6, 'usda') + 0.15, { gain: 0.35 });
    k.play('click', W_(6, 'bin') - 0.3, { gain: 0.35 }); k.play('jump', W_(6, 'bin') - 0.05, { gain: 0.3 }); k.play('swish', W_(6, 'bin') + 0.1, { gain: 0.4 });
    slap(W_(6, 'loaf'), 0.8, 0.3); k.play('impact', W_(6, 'loaf') + 0.02, { gain: 0.3 });
    // CHEESE
    slide(CUT.cheese);
    squish(W_(8, 'dense') - 0.05, 0.6, 0.1);
    for (let i = 0; i < 3; i++) k.play('stroke', W_(8, 'roots') - 0.1 + i * 0.15, { gain: 0.25, minor: true });
    k.play('thud', W_(8, 'far') - 0.02, { f: 160, gain: 0.3, minor: true });
    k.play('whoosh', W_(9, 'cut') - 0.1, { dur: 0.3, gain: 0.4, top: 3000 }); k.play('slap', W_(9, 'cut') + 0.28, { gain: 0.5 }); k.play('thud', W_(9, 'cut') + 0.3, { f: 120, gain: 0.4 });
    letters(W_(9, 'inch') - 0.08, 5, 1 / 24, 0.4); k.play('stamp', W_(9, 'inch') + 0.12, { gain: 0.3 });
    k.play('swish', W_(9, 'keep') - 0.05, { gain: 0.35 }); k.play('thud', W_(9, 'keep') + 0.55, { f: 100, gain: 0.35, pan: 0.5 });
    squish(W_(9, 'rest') - 0.06, 0.5, -0.3); k.play('success', W_(9, 'rest') + 0.1, { gain: 0.25 });
    // BELLY
    k.play('swish', W_(10, 'swallowed') - 0.1, { gain: 0.35 }); k.play('thud', W_(10, 'swallowed') + 0.5, { f: 80, gain: 0.35 });
    k.noise(W_(10, 'swallowed') + 0.5, { dur: 0.4, color: 'brown', filter: 'lowpass', f: 400, gain: 0.15 });
    squish(W_(11, 'fine') - 0.06, 0.5); k.play('ding', W_(11, 'fine') + 0.1, { f: 'E5', gain: 0.2 });
    for (let i = 0; i < 18; i++) popAt(W_(12, 'acid') - 0.1 + i * 0.11, 900 + (i % 5) * 140, 0.16, ((i % 7) - 3) * 0.2);
    k.noise(W_(12, 'breaks') - 0.05, { dur: 1.1, color: 'white', filter: 'highpass', f: 3000, gain: 0.08, a: 0.1 });
    // WORRY
    slide(CUT.worry);
    slap(W_(13, 'worry') - 0.06, 0.7, 0.4); k.play('error', W_(13, 'worry'), { f: 'C4', gain: 0.3 });
    for (let i = 0; i < 9; i++) k.play('blip', W_(14, 'poisons') + i * 0.28, { f: 300 - i * 12, gain: 0.18, minor: true });
    letters(W_(14, 'mycotoxins') - 0.08, 10, 1 / 36, 0.3); k.play('impact', W_(14, 'mycotoxins') + 0.2, { gain: 0.25 });
    // END
    k.play('whoosh', CUT.end - 0.05, { dur: 0.3, gain: 0.35 });
    letters(W_(16, 'cut') - 0.06, 4, 1 / 24, 0.35, -0.5); k.play('click', W_(16, 'cut'), { gain: 0.35, pan: -0.6 });
    letters(W_(16, 'toss') - 0.06, 5, 1 / 24, 0.35, 0.5); k.play('slap', W_(16, 'toss') + 0.05, { gain: 0.45, pan: 0.6 });
    k.play('ding', W_(16, 'loaf') + 0.4, { f: 'G5', gain: 0.18 });
  }

  function thumbnail(ctx, Wd, Hd) { explainer(ctx, Wd, Hd, 0.2); }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail;
})();
