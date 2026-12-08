// ===== Claymation Set (sunny mustard/cobalt kitchen set, slate-blue anatomy set, brick and navy sets), vertical 1080x1920:
// "Why does ice cream stab your forehead?" (brain freeze) =====
// Plasticine stop-motion on twos (12 fps): every piece is a baked clay lump (heightfield shading, thumbprints, tool marks),
// popped on with squash-and-stretch, slid or dropped off; sets change by sliding the whole set sideways.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09%?')); } catch (e) { /* render anyway */ }

  // ---------- BEATS: phrases.json from the Kokoro voiceover (am_michael) ----------
  const P = [{"s":0.25,"e":4.5,"t":"Your brain can't feel pain. So why does ice cream stab your forehead?","w":[["your",0.25],["brain",0.56],["cant",0.96],["feel",1.27],["pain",1.59],["so",1.9],["why",2.06],["does",2.3],["ice",2.61],["cream",2.85],["stab",3.24],["your",3.56],["forehead",3.87]]},{"s":5.06,"e":8.5,"t":"The cold isn't in your brain. It's on the roof of your mouth.","w":[["the",5.06],["cold",5.29],["isnt",5.6],["in",5.9],["your",6.06],["brain",6.36],["its",6.74],["on",6.97],["the",7.12],["roof",7.35],["of",7.66],["your",7.81],["mouth",8.12]]},{"s":8.62,"e":12.89,"t":"That spot chills, and an artery up front suddenly balloons open.","w":[["that",8.62],["spot",8.95],["chills",9.27],["and",9.77],["an",10.01],["artery",10.18],["up",10.67],["front",10.84],["suddenly",11.25],["balloons",11.91],["open",12.56]]},{"s":13.65,"e":15.49,"t":"Blood rushes in. Ouch.","w":[["blood",13.65],["rushes",14.19],["in",14.84],["ouch",15.05]]},{"s":15.78,"e":20.68,"t":"One big face nerve carries the pain, and your brain blames your forehead.","w":[["one",15.78],["big",16.03],["face",16.28],["nerve",16.61],["carries",17.03],["the",17.61],["pain",17.86],["and",18.19],["your",18.44],["brain",18.77],["blames",19.19],["your",19.68],["forehead",20.02]]},{"s":20.85,"e":26.61,"t":"In 2002, Canadian scientists fed ice cream to a hundred forty-five kids.","w":[["in",20.85],["2002",21.05],["canadian",21.45],["scientists",22.24],["fed",23.23],["ice",23.53],["cream",23.83],["to",24.33],["a",24.52],["hundred",24.62],["fortyfive",25.32],["kids",26.21]]},{"s":26.88,"e":30.74,"t":"Gulp it in five seconds? Twenty-seven percent got brain freeze.","w":[["gulp",26.88],["it",27.18],["in",27.34],["five",27.49],["seconds",27.79],["twentyseven",28.32],["percent",29.15],["got",29.68],["brain",29.91],["freeze",30.28]]},{"s":30.86,"e":33.05,"t":"Take thirty seconds? Just thirteen.","w":[["take",30.86],["thirty",31.16],["seconds",31.61],["just",32.14],["thirteen",32.44]]},{"s":33.96,"e":36.59,"t":"The fix? Press your tongue to the roof of your mouth.","w":[["the",33.96],["fix",34.15],["press",34.34],["your",34.66],["tongue",34.92],["to",35.31],["the",35.43],["roof",35.63],["of",35.88],["your",36.01],["mouth",36.27]]},{"s":36.74,"e":41.68,"t":"So which one gets your forehead every time? Ice cream, slushie or milkshake?","w":[["so",36.74],["which",36.9],["one",37.3],["gets",37.55],["your",37.87],["forehead",38.2],["every",38.84],["time",39.25],["ice",39.57],["cream",39.82],["slushie",40.22],["or",40.79],["milkshake",40.95]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.t }));
  const w = (i, word, n = 0) => { const xs = P[i].w.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  // scene cuts sit in the pauses between phrases
  const CUT = { xsec: 4.72, ouch: 14.95, nerve: 15.66, study: 20.74, race: 26.72, fix: 33.45, end: 36.64 };
  const SLIDE = 0.34; // set change: the outgoing set slides off left while the next slides in, on twos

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

  // ---------- sets: sculpted wall + table, baked at half size, drawn x2 with a soft focus ----------
  const SETS = { kitchen: ['#e0a640', '#3e5fa3', 11], lab: ['#56708f', '#b8743f', 21], brick: ['#b4553e', '#3f6b4a', 31], navy: ['#34507e', '#d39a3a', 41] };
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

  // ---------- the kid (front view), all parts in local coords around the face centre ----------
  const KS = {
    face: (b, skin) => bake('face' + skin + b, 640, 580, { R: 26, lump: 1.4, seed: 41, boil: b, color: skin, draw: (c) => { c.beginPath(); c.ellipse(320, 290, 250, 272, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(62, 300, 52, 72, 0.15, 0, TAU); c.fill(); c.beginPath(); c.ellipse(578, 300, 52, 72, -0.15, 0, TAU); c.fill(); }, fps: prn(43 + b, 640, 580, 2, 30), marks: [[40, 280, 70, 330, 1.4], [600, 280, 570, 330, 1.4]] }),
    hair: (col) => bake('hair' + col, 580, 330, { R: 22, lump: 2.2, seed: 51, color: col, draw: (c) => { c.beginPath(); c.ellipse(290, 215, 282, 200, 0, Math.PI, TAU); c.fill(); for (let x = 30; x <= 560; x += 66) { c.beginPath(); c.arc(x, 212 + Math.sin(x) * 6, 40, 0, TAU); c.fill(); } c.beginPath(); c.ellipse(30, 250, 40, 70, 0.2, 0, TAU); c.fill(); c.beginPath(); c.ellipse(550, 250, 40, 70, -0.2, 0, TAU); c.fill(); }, marks: [[120, 60, 200, 150, 2.0], [250, 30, 290, 150, 2.0], [380, 50, 340, 160, 2.0], [470, 90, 420, 170, 2.0], [80, 130, 140, 190, 1.6]], markW: 5 }),
    shirt: (col) => bake('shirt' + col, 720, 900, { R: 28, lump: 1.6, seed: 61, color: col, draw: (c) => { c.beginPath(); c.moveTo(30, 900); c.lineTo(36, 420); c.quadraticCurveTo(30, 110, 230, 60); c.lineTo(490, 60); c.quadraticCurveTo(690, 110, 684, 420); c.lineTo(690, 900); c.closePath(); c.fill(); }, fps: prn(62, 720, 700, 3, 32), marks: [[250, 70, 300, 130, 1.6], [470, 70, 420, 130, 1.6]] }),
    neck: (skin) => bake('neck' + skin, 190, 170, { R: 16, lump: 0.8, seed: 64, color: skin, draw: (c) => { c.beginPath(); c.roundRect(0, 0, 190, 170, 40); c.fill(); } }),
    eyeW: () => bake('eyeW', 100, 116, { R: 14, dome: 1.2, lump: 0.3, seed: 71, color: '#f8f2ea', sss: [1.03, 1, 1], spec: 0.6, draw: (c) => { c.beginPath(); c.ellipse(50, 58, 50, 58, 0, 0, TAU); c.fill(); } }),
    pupil: () => bake('pupil', 52, 52, { R: 9, dome: 1.5, lump: 0.2, seed: 72, color: '#231c22', spec: 1.0, draw: (c) => { c.beginPath(); c.arc(26, 26, 26, 0, TAU); c.fill(); } }),
    shutL: () => bake('shutL', 110, 100, { R: 7, dome: 1.3, lump: 0.4, seed: 73, color: '#2a1d1f', draw: (c) => { c.lineWidth = 20; c.lineCap = 'round'; c.lineJoin = 'round'; polyline(c, [[10, 10], [95, 50], [10, 90]]); c.stroke(); } }),
    shutR: () => bake('shutR', 110, 100, { R: 7, dome: 1.3, lump: 0.4, seed: 74, color: '#2a1d1f', draw: (c) => { c.lineWidth = 20; c.lineCap = 'round'; c.lineJoin = 'round'; polyline(c, [[100, 10], [15, 50], [100, 90]]); c.stroke(); } }),
    browN: () => bake('browN', 130, 40, { R: 7, dome: 1.3, lump: 0.5, seed: 75, color: '#3a251c', draw: (c) => { c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(12, 28); c.quadraticCurveTo(65, 4, 118, 22); c.stroke(); } }),
    browP: () => bake('browP', 130, 60, { R: 7, dome: 1.3, lump: 0.5, seed: 76, color: '#3a251c', draw: (c) => { c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(12, 12); c.quadraticCurveTo(70, 18, 118, 48); c.stroke(); } }),
    nose: (skin) => bake('nose' + skin, 80, 60, { R: 12, dome: 1.3, lump: 0.4, seed: 77, color: skin, draw: (c) => { c.beginPath(); c.ellipse(40, 30, 38, 28, 0, 0, TAU); c.fill(); } }),
    cheek: () => bake('cheek', 100, 60, { R: 10, dome: 0.8, lump: 0.4, seed: 78, color: C.cheek, draw: (c) => { c.beginPath(); c.ellipse(50, 30, 48, 28, 0, 0, TAU); c.fill(); } }),
    smile: () => bake('smile', 170, 70, { R: 7, dome: 1.3, lump: 0.4, seed: 79, color: C.maroon, draw: (c) => { c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(14, 14); c.quadraticCurveTo(85, 80, 156, 14); c.stroke(); } }),
    mouthO: () => bake('mouthO', 100, 116, { R: 10, dome: 0.9, lump: 0.4, seed: 80, color: C.maroon, draw: (c) => { c.beginPath(); c.ellipse(50, 58, 46, 56, 0, 0, TAU); c.fill(); } }),
    grim: () => bake('grim', 250, 96, { R: 10, dome: 0.8, lump: 0.4, seed: 81, color: C.maroon, draw: (c) => { c.beginPath(); c.roundRect(0, 0, 250, 96, 40); c.fill(); } }),
    teeth: () => bake('teeth', 210, 34, { R: 6, dome: 1.0, lump: 0.3, seed: 82, color: '#f7f1e6', sss: [1.02, 1, 1], spec: 0.5, draw: (c) => { c.beginPath(); c.roundRect(0, 0, 210, 34, 12); c.fill(); }, marks: [[52, 2, 52, 32, 0.8], [105, 2, 105, 32, 0.8], [158, 2, 158, 32, 0.8]], markW: 2 }),
    hand: (skin) => bake('hand' + skin, 170, 190, { R: 18, lump: 0.9, seed: 83, color: skin, draw: (c) => { c.beginPath(); c.ellipse(85, 105, 70, 82, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(22, 80, 22, 44, -0.5, 0, TAU); c.fill(); }, marks: [[70, 30, 70, 80, 1.2], [100, 30, 100, 80, 1.2], [128, 40, 128, 85, 1.2]], markW: 3 }),
    bolt: () => bake('bolt', 200, 250, { R: 12, dome: 1.2, lump: 0.6, seed: 84, color: C.red, spec: 0.4, draw: (c) => { c.beginPath(); [[100, 0], [180, 0], [120, 92], [190, 92], [60, 250], [92, 125], [20, 125]].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); } }),
  };
  // ice cream cone: (x,y) = top centre of the cone, scoops sit on it
  const CS = {
    cone: () => bake('cone', 170, 290, { R: 12, dome: 0.9, lump: 0.8, seed: 91, color: C.cone, draw: (c) => { c.beginPath(); c.moveTo(0, 0); c.lineTo(170, 0); c.lineTo(85, 290); c.closePath(); c.fill(); }, marks: [[10, 30, 140, 230, 1.5], [60, 5, 160, 140, 1.5], [110, 5, 165, 70, 1.5], [160, 30, 30, 230, 1.5], [110, 5, 10, 140, 1.5], [60, 5, 5, 70, 1.5]], markW: 4 }),
    scoop: (col, sd) => bake('scoop' + col, 200, 170, { R: 22, lump: 2.0, seed: sd, color: col, draw: (c) => { c.beginPath(); c.ellipse(100, 78, 92, 76, 0, 0, TAU); c.fill(); for (let x = 16; x <= 184; x += 28) { c.beginPath(); c.arc(x, 132 + Math.sin(x * 3.1 + sd) * 8, 24, 0, TAU); c.fill(); } }, fps: prn(sd, 200, 150, 1, 26) }),
  };
  function cone(ctx, x, y, s, rot = 0, n = 2) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const sh = { blur: 12, dx: 7, dy: 9, a: 0.4 };
    place(ctx, CS.cone(), -85, 0, { shadow: sh });
    if (n >= 1) place(ctx, CS.scoop(C.mint, 92), -100, -120, { shadow: sh });
    if (n >= 2) place(ctx, CS.scoop(C.pink, 93), -96, -236, { shadow: sh });
    ctx.restore();
  }
  // o: { x, y, s, boil, eyes:'open'|'shut', look:[dx,dy], brows:'n'|'p', mouth:'smile'|'O'|'grim', skin, hair, shirt, hands:[[x,y,rot],...], blink, sway }
  function kid(ctx, tq, o) {
    const skin = o.skin || C.skin, b = o.boil ?? 0, sh = { blur: 14, dx: 8, dy: 10, a: 0.38 }, sm = { blur: 5, dx: 3, dy: 4, a: 0.35 };
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(o.s, o.s); ctx.rotate(o.tilt || 0);
    const br = Math.round(Math.sin(tq * 2.6) * 2) * 3; // breathing, stepped
    place(ctx, KS.shirt(o.shirt || C.shirt), -360, 250 - br, { shadow: sh });
    place(ctx, KS.neck(skin), -95, 200, { shadow: false });
    if (o.behind) o.behind(ctx);
    place(ctx, KS.face(b, skin), -320, -290, { shadow: sh });
    place(ctx, KS.hair(o.hair || C.hair), -290, -345, { shadow: { blur: 10, dx: 5, dy: 8, a: 0.4 } });
    const lk = o.look || [0, 0], bl = o.blink ? 0.14 : 1;
    if (o.eyes === 'shut') { place(ctx, KS.shutL(), -165, -60, { shadow: sm }); place(ctx, KS.shutR(), 55, -60, { shadow: sm }); }
    else {
      [-1, 1].forEach((sd) => { const ex = sd * 108;
        place(ctx, KS.eyeW(), ex - 50, -78, { sy: bl, ay: 58, shadow: sm });
        if (bl > 0.5) place(ctx, KS.pupil(), ex - 26 + lk[0] * 16, -40 + lk[1] * 14, { shadow: false }); });
    }
    if (o.brows === 'p') { place(ctx, KS.browP(), -180, -150, { shadow: sm }); place(ctx, KS.browP(), 50, -150, { sx: -1, ax: 65, shadow: sm }); }
    else { place(ctx, KS.browN(), -175, -140 - (o.raise || 0), { shadow: sm }); place(ctx, KS.browN(), 45, -140 - (o.raise || 0), { sx: -1, ax: 65, shadow: sm }); }
    place(ctx, KS.cheek(), -205, 50, { shadow: false, alpha: 0.85 }); place(ctx, KS.cheek(), 105, 50, { shadow: false, alpha: 0.85 });
    place(ctx, KS.nose(skin), -40, 8, { shadow: sm });
    if (o.mouth === 'grim') { place(ctx, KS.grim(), -125, 108, { shadow: sm }); place(ctx, KS.teeth(), -105, 116, { shadow: false }); }
    else if (o.mouth === 'O') place(ctx, KS.mouthO(), -50, 104, { sy: o.mouthS || 1, ay: 58, shadow: sm });
    else place(ctx, KS.smile(), -85, 110, { shadow: sm });
    (o.hands || []).forEach(([hx, hy, hr, flip]) => place(ctx, KS.hand(skin), hx - 85, hy - 105, { ax: 85, ay: 105, rot: hr, sx: flip ? -1 : 1, shadow: sh }));
    if (o.front) o.front(ctx);
    ctx.restore();
  }
  const blinkAt = (tq, seed) => { const per = 2.3 + (seed % 5) * 0.37, q = (tq + seed * 0.71) % per; return q < 0.17; };
  // a red pain bolt that pops on, pulses on twos and shakes; (x,y) = bolt centre
  function bolt(ctx, tq, x, y, st, en, s = 1, rot = 0.25, seed = 0, mode = 'fall') {
    const L = life(tq, st, en, seed, mode); if (!L) return;
    const pulse = Math.floor(tq * 12) % 4 < 2 ? 1 : 1.08;
    at(ctx, KS.bolt(), x + L.dx, y + L.dy, 100, 125, { sx: L.sx * s * pulse, sy: L.sy * s * pulse, rot: rot + L.rot, shadow: { blur: 12, dx: 7, dy: 9, a: 0.45 } });
  }
  const shakeAt = (tq, t0, dur = 0.45, amp = 14) => (tq >= t0 && tq < t0 + dur ? (Math.floor(tq * 12) % 2 ? 1 : -1) * amp * (1 - (tq - t0) / dur) : 0);

  // ---------- camera (stepped, like a stop-motion rig nudged between exposures) ----------
  function cam(ctx, tq, o) {
    const u = EI(tq, o.a, o.b); let z = H.lerp(o.z0 ?? 1, o.z1 ?? 1.06, u);
    (o.punch || []).forEach((tp) => { if (tq >= tp && tq < tp + 0.35) z *= [1.06, 1.04, 1.02, 1.01][Math.min(3, Math.floor((tq - tp) * 12))]; });
    const cx = H.lerp(o.cx0 ?? 540, o.cx1 ?? o.cx0 ?? 540, u), cy = H.lerp(o.cy0 ?? 900, o.cy1 ?? o.cy0 ?? 900, u);
    const dx = Math.sin(tq * 0.9) * 10, dy = Math.cos(tq * 0.67) * 8, sk = o.shake || 0;
    ctx.translate(540 + dx + sk, 900 + dy + sk * 0.5); ctx.scale(z, z); ctx.translate(-cx, -cy);
  }

  // ---------- the anatomy bust (profile, cut in half like a sliced clay sculpture), local box 800x900 ----------
  const PROF = [[380, 0], [230, 40], [90, 170], [30, 330], [40, 500], [110, 640], [180, 760], [190, 900], [520, 900], [530, 800], [590, 780], [640, 745], [655, 700], [662, 668], [645, 642], [662, 615], [655, 575], [745, 545], [700, 470], [650, 420], [668, 360], [645, 250], [585, 110], [490, 30]];
  const ART = bez([300, 878], [330, 640], [390, 470], 14).concat(bez([390, 470], [470, 430], [545, 300], 12).slice(1));
  const NERVE = bez([545, 598], [560, 500], [605, 430], 10).concat(bez([605, 430], [650, 360], [625, 270], 10).slice(1));
  const FROST = [[612, 600], [575, 594], [536, 592], [497, 593], [458, 598], [420, 606]];
  const XS = {
    skin: () => bake('xskin', 760, 905, { R: 30, lump: 1.8, seed: 101, color: C.skin, draw: (c) => { smoothPath(c, PROF); c.fill(); }, fps: prn(102, 700, 880, 3, 34) }),
    hair: () => bake('xhair', 700, 480, { R: 22, lump: 2.2, seed: 103, color: C.hair, draw: (c) => { smoothPath(c, [[380, -12], [220, 26], [70, 160], [12, 330], [30, 470], [140, 300], [330, 170], [560, 150], [620, 95], [500, 14]]); c.fill(); }, marks: [[120, 120, 220, 220, 2], [260, 40, 300, 160, 2], [420, 30, 400, 150, 2]], markW: 5 }),
    flesh: () => bake('xflesh', 700, 860, { R: 18, dome: 0.5, lump: 1.0, seed: 104, color: C.flesh, sss: [1.06, 0.97, 0.94], draw: (c) => { smoothPath(c, PROF, 0.9, 0.92, 38, 40); c.fill(); }, marks: [[200, 760, 260, 860, 1.0], [430, 790, 470, 880, 1.0]] }),
    brain: (b) => bake('xbrain' + b, 520, 380, { R: 24, lump: 1.6, seed: 105, boil: b, color: C.brain, draw: (c) => { [[130, 120, 112], [255, 85, 112], [375, 120, 104], [430, 220, 88], [315, 250, 118], [170, 250, 112], [70, 210, 80], [260, 170, 120]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r * 0.95, 0, TAU); c.fill(); }); }, markW: 7, marks: [[60, 150, 110, 130, 2.2], [110, 130, 140, 170, 2.2], [90, 230, 160, 215, 2.2], [150, 300, 200, 270, 2.2], [190, 60, 220, 110, 2.0], [290, 50, 330, 100, 2.2], [330, 100, 390, 90, 2.2], [300, 170, 380, 200, 2.2], [260, 300, 330, 280, 2.2], [380, 270, 430, 300, 2.0], [420, 170, 470, 180, 2.0], [200, 180, 250, 150, 1.8]], fps: prn(106 + b, 520, 380, 2, 26) }),
    cavity: () => bake('xcav', 320, 140, { R: 12, dome: -0.6, lump: 0.6, seed: 107, color: C.maroon, draw: (c) => { smoothPath(c, [[300, 42], [252, 10], [150, 0], [50, 16], [0, 52], [12, 112], [100, 124], [210, 117], [292, 72]]); c.fill(); } }),
    tongue: () => bake('xtongue', 262, 80, { R: 16, lump: 0.8, seed: 108, color: C.tongue, draw: (c) => { c.beginPath(); c.ellipse(131, 46, 129, 34, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(100, 30, 64, 28, 0, 0, TAU); c.fill(); }, marks: [[40, 40, 225, 40, 1.0]], markW: 3 }),
    eye: () => bake('xeye', 40, 40, { R: 7, dome: 1.5, lump: 0.2, seed: 109, color: '#231c22', spec: 1.0, draw: (c) => { c.beginPath(); c.arc(20, 20, 18, 0, TAU); c.fill(); } }),
    brow: () => bake('xbrow', 90, 34, { R: 6, dome: 1.3, lump: 0.4, seed: 110, color: '#3a251c', draw: (c) => { c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(10, 24); c.quadraticCurveTo(45, 6, 80, 14); c.stroke(); } }),
    artery: (wd) => bake('xart' + wd, 420, 640, { R: 8, dome: 1.4, lump: 0.6, seed: 111, color: C.artery, spec: 0.45, draw: (c) => { c.translate(-200, -280); c.lineWidth = wd; c.lineCap = 'round'; c.lineJoin = 'round'; polyline(c, ART); c.stroke(); } }),
    bead: (col) => bake('bead' + col, 34, 34, { R: 7, dome: 1.4, lump: 0.3, seed: 112, color: col, spec: 0.5, draw: (c) => { c.beginPath(); c.arc(17, 17, 17, 0, TAU); c.fill(); } }),
    chip: () => bake('chip', 44, 30, { R: 6, dome: 1.2, lump: 0.4, seed: 113, color: C.frost, sss: [1, 1, 1.05], spec: 0.9, draw: (c) => { c.beginPath(); [[22, 0], [44, 12], [34, 30], [8, 28], [0, 10]].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); } }),
    xmark: () => bake('xmark', 150, 150, { R: 11, lump: 0.6, seed: 114, color: C.red, draw: (c) => { c.lineWidth = 32; c.lineCap = 'round'; c.beginPath(); c.moveTo(20, 20); c.lineTo(130, 130); c.moveTo(130, 20); c.lineTo(20, 130); c.stroke(); } }),
    check: () => bake('check', 160, 130, { R: 11, lump: 0.6, seed: 115, color: C.green, draw: (c) => { c.lineWidth = 30; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(18, 70); c.lineTo(58, 110); c.lineTo(142, 20); c.stroke(); } }),
    pointer: () => bake('pointer', 250, 120, { R: 9, dome: 1.3, lump: 0.6, seed: 116, color: C.cream, draw: (c) => { c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(14, 90); c.quadraticCurveTo(110, 10, 200, 52); c.stroke(); c.beginPath(); c.moveTo(240, 64); c.lineTo(186, 18); c.lineTo(178, 92); c.closePath(); c.fill(); } }),
  };
  // st: state { art: 0..1 swell, frost: n chips, tongueUp: 0..1, scoop: bool, bolt, xmark, pulse... } drawn in the box's local frame
  const BX = 140, BY = 240, BS = 1.12; // bust placement: local (x,y) -> screen (BX + x*BS, BY + y*BS)
  const bxs = (x, y) => [BX + x * BS, BY + y * BS];
  function bust(ctx, tq, st) {
    const b = Math.floor(tq * 12) % 3;
    contact(ctx, BX + 360 * BS, BY + 905 * BS, 260, 26, 0.45);
    ctx.save(); ctx.translate(BX, BY); ctx.scale(BS, BS);
    place(ctx, XS.skin(), 0, 0, { shadow: { blur: 26, dx: 14, dy: 16, a: 0.42 } });
    place(ctx, XS.hair(), 0, -12, { shadow: { blur: 10, dx: 5, dy: 7, a: 0.35 } });
    place(ctx, XS.flesh(), 0, 0, { shadow: { blur: 8, dx: -3, dy: -4, a: 0.3 } });
    const bp = st.brainPulse ? (Math.floor(tq * 12) % 2 ? 1.025 : 0.985) : 1;
    place(ctx, XS.brain(b), 70, 60, { sx: bp, sy: bp, ax: 260, ay: 190, shadow: { blur: 12, dx: 6, dy: 8, a: 0.4 } });
    place(ctx, XS.cavity(), 345, 588, { shadow: false });
    const tu = st.tongueUp || 0;
    place(ctx, XS.tongue(), 360, 640 - 38 * tu, { sy: 1 + 0.12 * tu, ay: 80, shadow: { blur: 6, dx: 3, dy: 4, a: 0.35 } });
    if (st.scoop) { const s = st.scoop; place(ctx, CS.scoop(C.pink, 93), 425, 588, { sx: 0.42 * s, sy: 0.42 * s, ax: 100, ay: 150, shadow: { blur: 5, dx: 2, dy: 3, a: 0.35 } }); }
    for (let i = 0; i < (st.frost || 0); i++) { const [fx, fy] = FROST[i], fs = st.frostS ? st.frostS(i) : 1; if (fs > 0.02) at(ctx, XS.chip(), fx, fy, 22, 4, { sx: fs, sy: fs, rot: (i % 3 - 1) * 0.3, shadow: { blur: 3, dx: 2, dy: 2, a: 0.35 } }); }
    // artery: three baked widths, the swell steps between them
    const aw = st.art || 0, ak = aw < 0.33 ? 22 : aw < 0.75 ? 34 : 48;
    place(ctx, XS.artery(ak), 200 - (ak - 22) / 2 * 0, 280, { shadow: { blur: 8, dx: 4, dy: 6, a: 0.42 } });
    (st.blood || []).forEach((u) => { const [x, y] = along(ART, u); at(ctx, XS.bead('#8e1d27'), x, y, 17, 17, { sx: 0.8 + aw * 0.4, sy: 0.8 + aw * 0.4, shadow: false }); });
    // nerve: a coil laid bead by bead
    const nb = st.nerve || 0;
    for (let i = 0; i < nb; i++) { const [x, y] = along(NERVE, i / 22); at(ctx, XS.bead(C.nerve), x, y, 17, 17, { sx: 1.05, sy: 1.05, shadow: { blur: 4, dx: 2, dy: 3, a: 0.35 } }); }
    if (st.pulse != null && st.pulse >= 0 && st.pulse <= 1) { const [x, y] = along(NERVE, st.pulse); at(ctx, XS.bead(C.red), x, y, 17, 17, { sx: 1.7, sy: 1.7, shadow: { blur: 6, dx: 3, dy: 4, a: 0.45 } }); }
    place(ctx, XS.eye(), 588, 392, { shadow: false });
    place(ctx, XS.brow(), 565, 350, { rot: st.browPain ? 0.3 : 0, ax: 45, ay: 17, shadow: { blur: 3, dx: 2, dy: 2, a: 0.3 } });
    ctx.restore();
  }

  // ---------- scenes: each draws a full frame (its own set) at local time ----------
  const S = {};
  // 0. HOOK: finished at t=0: kid with brain freeze (eyes squeezed, grimace, hand on forehead, cone in the other hand,
  //    red clay bolt over his head) + "IT'S NOT / YOUR BRAIN" pressed letters at full size
  S.hook = (ctx, t) => {
    const tq = step(t);
    ctx.drawImage(setLayer('kitchen'), 0, 0);
    const relax = tq >= w(0, 'so') - 0.08 && tq < w(0, 'stab') - 0.04;   // the bolt falls off, he tries again
    const lick = ph(tq, w(0, 'ice') - 0.1, w(0, 'cream') + 0.15);          // cone up to his mouth
    const stab = tq >= w(0, 'stab') - 0.04;
    const sk = shakeAt(tq, w(0, 'stab') - 0.04, 0.5, 16) + shakeAt(tq, 0, 0.0, 0);
    ctx.save(); cam(ctx, tq, { a: 0, b: CUT.xsec, z0: 1.0, z1: 1.09, cy0: 900, cy1: 860, shake: sk, punch: [w(0, 'stab') - 0.04] });
    const wince = !relax;
    const lk = Math.round(lick * 4) / 4;
    const coneX = H.lerp(300, 120, lk), coneY = H.lerp(150, 70, lk), coneR = H.lerp(0.18, -0.55, lk);
    const gy = 205 * 0.92, handR = [coneX - Math.sin(coneR) * gy, coneY - 60 + Math.cos(coneR) * gy, coneR - 0.15, true];
    const handL = wince ? [-235, -150, 0.5] : [-270, 420, 0.2];
    kid(ctx, tq, { x: 540, y: 880, s: 1.0, boil: Math.floor(tq * 12) % 3, eyes: wince ? 'shut' : 'open', brows: wince ? 'p' : 'n', mouth: wince ? 'grim' : lk > 0.5 ? 'O' : 'smile',
      look: [0.6, 0.2], blink: !wince && blinkAt(tq, 3), raise: relax ? 10 : 0, tilt: wince ? Math.round(Math.sin(tq * 3) * 2) * 0.012 : 0,
      hands: [handL], front: (c) => { cone(c, coneX, coneY - 60, 0.92, coneR); place(c, KS.hand(C.skin), handR[0] - 85, handR[1] - 105, { ax: 85, ay: 105, rot: handR[2], sx: -1, shadow: { blur: 12, dx: 7, dy: 9, a: 0.38 } }); } });
    // bolts: on at t=0, fall off as he relaxes, slap back on at "stab"
    bolt(ctx, tq, 815, 560, -9, w(0, 'so') - 0.08, 0.78, 0.3, 1);
    bolt(ctx, tq, 255, 520, -9, w(0, 'so') - 0.04, 0.6, -0.4, 2);
    if (stab) { bolt(ctx, tq, 815, 560, w(0, 'stab') - 0.04, 99, 0.86, 0.3, 3); bolt(ctx, tq, 255, 520, w(0, 'stab') + 0.05, 99, 0.66, -0.4, 4); }
    ctx.restore();
    // hook text: full size, full opacity at t=0; falls off before the captions take over
    word(ctx, tq, "IT'S NOT", 540, 268, 128, -9, 1.6, [C.cream, C.white], { align: 'c', seed: 1, mode: 'up' });
    word(ctx, tq, 'YOUR BRAIN', 540, 410, 128, -9, 1.68, [C.red, '#c43a46'], { align: 'c', seed: 5, mode: 'up' });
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
  function camKF(ctx, tq, kf, shake = 0, punches = []) {
    let a = kf[0], b = kf[kf.length - 1];
    for (let i = 0; i < kf.length - 1; i++) if (tq >= kf[i][0] && tq <= kf[i + 1][0]) { a = kf[i]; b = kf[i + 1]; break; }
    if (tq > kf[kf.length - 1][0]) a = b;
    const u = a === b ? 1 : EI(tq, a[0], b[0]);
    let cx = H.lerp(a[1], b[1], u), cy = H.lerp(a[2], b[2], u), z = H.lerp(a[3], b[3], u);
    punches.forEach((tp) => { if (tq >= tp && tq < tp + 0.35) z *= [1.06, 1.04, 1.02, 1.01][Math.min(3, Math.floor((tq - tp) * 12))]; });
    const dx = Math.sin(tq * 0.9) * 9, dy = Math.cos(tq * 0.67) * 7;
    ctx.translate(540 + dx + shake, 900 + dy + shake * 0.5); ctx.scale(z, z); ctx.translate(-cx, -cy);
  }
  const L2S = (x, y) => bxs(x, y);

  // 1-3. ANATOMY: the cold sits on the roof of the mouth; the artery balloons; blood rushes in
  S.xsec = (ctx, t) => {
    const tq = step(t);
    ctx.drawImage(setLayer('lab'), 0, 0);
    const tRoof = w(1, 'roof'), tArt = w(2, 'artery'), tBal = w(2, 'balloons'), tBlood = w(3, 'blood');
    const swell = tq < tBal - 0.05 ? 0 : tq < tBal + 0.25 ? 0.5 : 1;
    const nFrost = tq < tRoof - 0.12 ? 0 : Math.min(6, 1 + Math.floor((tq - (tRoof - 0.12)) / 0.1));
    const shiver = tq >= w(2, 'chills') - 0.05 && tq < w(2, 'chills') + 0.6;
    const blood = tq >= tBlood - 0.05 ? [0, 1, 2, 3, 4, 5, 6].map((k) => ((tq - tBlood) * 1.5 + k / 7) % 1) : [];
    const [mx, my] = L2S(560, 600), [ax_, ay_] = L2S(430, 420);
    ctx.save();
    camKF(ctx, tq, [[CUT.xsec, 540, 880, 1.0], [tRoof - 0.4, 560, 880, 1.03], [w(1, 'mouth') + 0.2, mx, my, 1.32], [w(2, 'chills') + 0.3, mx, my - 20, 1.36], [tArt + 0.1, ax_, ay_ + 40, 1.22], [CUT.ouch, ax_ + 10, ay_ + 20, 1.3]],
      shakeAt(tq, tBal, 0.4, 8) + shakeAt(tq, w(3, 'ouch') - 0.05, 0.3, 10), [tBal, tBlood]);
    bust(ctx, tq, {
      scoop: 1, frost: nFrost, art: swell, blood, brainPulse: tq >= tBlood,
      frostS: (i) => { const L = life(tq, tRoof - 0.12 + i * 0.1); return L ? L.sx * (shiver ? (Math.floor(tq * 12 + i) % 2 ? 1.15 : 0.92) : 1) : 0; },
    });
    // the artery pops on (it was always there: drawn first in the bust, so here we only add its squash on arrival)
    // red X slapped on the brain: "the cold isn't in your brain"
    { const L = life(tq, w(1, 'brain') - 0.08, tRoof - 0.3, 3); if (L) { const [x, y] = L2S(330, 250); at(ctx, XS.xmark(), x + L.dx, y + L.dy, 75, 75, { sx: L.sx * 1.25, sy: L.sy * 1.25, rot: 0.12 + L.rot, shadow: { blur: 12, dx: 7, dy: 9, a: 0.45 } }); } }
    // a rolled coil arrow points at the roof of the mouth
    { const L = life(tq, tRoof - 0.05, w(2, 'artery') - 0.2, 5); if (L) { const [x, y] = L2S(300, 520); at(ctx, XS.pointer(), x + L.dx, y + L.dy, 14, 90, { sx: L.sx * 0.95, sy: L.sy * 0.95, rot: 0.42 + L.rot, shadow: { blur: 8, dx: 4, dy: 6, a: 0.4 } }); } }
    // "an artery": a cream coil points at it
    { const L = life(tq, tArt - 0.05, tBal - 0.1, 6); if (L) { const [x, y] = L2S(130, 600); at(ctx, XS.pointer(), x + L.dx, y + L.dy, 14, 90, { sx: L.sx * 0.9, sy: L.sy * 0.9, rot: -0.5 + L.rot, shadow: { blur: 8, dx: 4, dy: 6, a: 0.4 } }); } }
    ctx.restore();
  };

  // 3b. OUCH: a quick cut back to the kid
  S.ouch = (ctx, t) => {
    const tq = step(t);
    ctx.drawImage(setLayer('kitchen'), 0, 0);
    ctx.save(); camKF(ctx, tq, [[CUT.ouch, 540, 860, 1.12], [CUT.nerve, 540, 840, 1.18]], shakeAt(tq, CUT.ouch + 0.04, 0.55, 18), [CUT.ouch + 0.04]);
    kid(ctx, tq, { x: 540, y: 900, s: 1.08, boil: Math.floor(tq * 12) % 3, eyes: 'shut', brows: 'p', mouth: 'grim', tilt: (Math.floor(tq * 12) % 2 ? 1 : -1) * 0.02,
      hands: [[-235, -150, 0.5], [235, -150, -0.5, true]] });
    bolt(ctx, tq, 840, 520, CUT.ouch + 0.04, 99, 0.95, 0.3, 7);
    bolt(ctx, tq, 235, 540, CUT.ouch + 0.12, 99, 0.75, -0.4, 8);
    ctx.restore();
  };

  // 4. THE NERVE: one big face nerve carries the pain up; the brain blames the forehead
  S.nerve = (ctx, t) => {
    const tq = step(t);
    ctx.drawImage(setLayer('lab'), 0, 0);
    const tFace = w(4, 'face') - 0.08, tCar = w(4, 'carries'), tPain = w(4, 'pain'), tBl = w(4, 'blames'), tFh = w(4, 'forehead');
    const nb = Math.max(0, Math.min(23, Math.floor((tq - tFace) / 0.034)));
    const pulse = tq >= tCar - 0.05 && tq < tPain + 0.55 ? ph(tq, tCar - 0.05, tPain + 0.45) : (tq >= tBl - 0.1 && tq < tFh ? ph(tq, tBl - 0.1, tFh - 0.05) : null);
    ctx.save();
    camKF(ctx, tq, [[CUT.nerve, 580, 840, 1.08], [tCar, 620, 780, 1.16], [tBl, 600, 700, 1.12], [CUT.study, 600, 690, 1.16]], shakeAt(tq, tFh - 0.05, 0.5, 14), [tFh - 0.05]);
    bust(ctx, tq, { scoop: 1, frost: 6, art: 1, nerve: nb, pulse, brainPulse: tq >= tBl - 0.1, browPain: tq >= tFh - 0.05 });
    // the brain "points" at the forehead: a coil arrow from the brain front to the forehead
    { const L = life(tq, tBl - 0.08, 99, 9); if (L) { const [x, y] = L2S(470, 200); at(ctx, XS.pointer(), x, y, 14, 90, { sx: L.sx * 0.85, sy: L.sy * 0.85, rot: -0.12, shadow: { blur: 8, dx: 4, dy: 6, a: 0.4 } }); } }
    { const [x, y] = L2S(745, 250); bolt(ctx, tq, x, y, tFh - 0.05, 99, 0.85, 0.35, 10); }
    ctx.restore();
  };

  // 5. THE STUDY: 2002, Canada, 145 kids with ice cream
  const MINI = [['#e3a77f', '#4a2f22', '#3e7cc0'], ['#c98a5e', '#1f1a1a', '#e0a640'], ['#f0c3a0', '#c9842f', '#4f9a52'], ['#9a6440', '#1f1a1a', '#d65a3c'], ['#e8b58e', '#6b3b22', '#7a5aa0']];
  const leaf = () => bake('leaf', 240, 240, { R: 12, lump: 0.8, seed: 121, color: C.red, draw: (c) => { c.beginPath(); [[120, 0], [140, 40], [175, 30], [165, 85], [215, 60], [205, 95], [240, 110], [195, 150], [205, 175], [135, 165], [130, 240], [110, 240], [105, 165], [35, 175], [45, 150], [0, 110], [35, 95], [25, 60], [75, 85], [65, 30], [100, 40]].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); }, marks: [[120, 40, 120, 200, 1.2]], markW: 3 });
  S.study = (ctx, t) => {
    const tq = step(t);
    ctx.drawImage(setLayer('brick'), 0, 0);
    const tY = w(5, '2002'), tCa = w(5, 'canadian'), tFed = w(5, 'fed'), tHun = w(5, 'hundred'), tKids = w(5, 'kids');
    ctx.save();
    camKF(ctx, tq, [[CUT.study, 540, 900, 1.0], [tHun, 540, 880, 1.05], [CUT.race, 540, 870, 1.08]], 0, [tY, tHun]);
    word(ctx, tq, '2002', 540, 560, 250, tY - 0.1, tFed - 0.3, [C.cream, C.yellow, C.cream, C.yellow], { align: 'c', step: 1 / 12, seed: 11 });
    { const L = life(tq, tCa - 0.1, tFed - 0.25, 12); if (L) at(ctx, leaf(), 540 + L.dx, 1010 + L.dy, 120, 240, { sx: L.sx * 1.55, sy: L.sy * 1.55, rot: -0.06 + L.rot + Math.round(Math.sin(tq * 3)) * 0.03, shadow: { blur: 14, dx: 8, dy: 10, a: 0.45 } }); }
    // the counter: clay digits re-pressed each time the number changes
    if (tq >= tHun - 0.1) {
      const n = Math.round(145 * H.ease.out(ph(tq, tHun - 0.1, w(5, 'fortyfive') + 0.25)));
      word(ctx, tq, String(n), 540, 380, 180, tHun - 0.1, null, [C.yellow, C.cream, C.yellow], { align: 'c', step: 0, seed: 13 });
      word(ctx, tq, 'KIDS', 540, 505, 96, tKids - 0.08, null, C.cream, { align: 'c', step: 1 / 24, seed: 14 });
    }
    // the kids pop on row by row, each licking a little cone
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
      const idx = r * 5 + c, st = tFed - 0.15 + idx * 0.075, L = life(tq, st, 99, idx); if (!L) continue;
      const [sk, hr, shc] = MINI[(idx * 3 + r) % 5], x = 140 + c * 200, y = 690 + r * 205 + ((Math.floor(tq * 12) + idx) % 4 < 2 ? 0 : -6);
      const lickUp = (Math.floor((tq + idx * 0.13) * 3) % 3) === 0;
      ctx.save(); ctx.translate(x, y + 90); ctx.scale(L.sx, L.sy); ctx.translate(-x, -y - 90);
      kid(ctx, tq, { x, y, s: 0.3, boil: 0, skin: sk, hair: hr, shirt: shc, eyes: 'open', mouth: lickUp ? 'O' : 'smile', look: [0.5, 0.3], blink: blinkAt(tq, idx + 2),
        front: (cx) => { cone(cx, lickUp ? 120 : 190, lickUp ? 80 : 150, 0.7, lickUp ? -0.5 : -0.15); place(cx, KS.hand(sk), (lickUp ? 150 : 215) - 85, (lickUp ? 300 : 360) - 105, { sx: -1, shadow: { blur: 8, dx: 4, dy: 5, a: 0.35 } }); } });
      ctx.restore();
    }
    ctx.restore();
  };

  // 6. THE RACE: gulp in 5 s (27%) vs take 30 s (13%)
  const cup = () => bake('cup', 190, 200, { R: 12, dome: 0.9, lump: 0.6, seed: 131, color: '#f3ece0', sss: [1.03, 1, 1], draw: (c) => { c.beginPath(); c.moveTo(0, 0); c.lineTo(190, 0); c.lineTo(160, 200); c.lineTo(30, 200); c.closePath(); c.fill(); } });
  const cupStripe = () => bake('cupS', 176, 40, { R: 6, dome: 0.8, lump: 0.4, seed: 132, color: '#d9473b', draw: (c) => { c.beginPath(); c.moveTo(0, 0); c.lineTo(176, 0); c.lineTo(170, 40); c.lineTo(6, 40); c.closePath(); c.fill(); } });
  const watch = () => bake('watch', 210, 240, { R: 14, lump: 0.7, seed: 133, color: C.cream, sss: [1.03, 1, 1], draw: (c) => { c.beginPath(); c.arc(105, 135, 102, 0, TAU); c.fill(); c.beginPath(); c.roundRect(80, 0, 50, 40, 10); c.fill(); }, fps: [[150, 90, 20, 1]] });
  const hand_ = () => bake('whand', 16, 80, { R: 5, dome: 1.3, lump: 0.2, seed: 134, color: C.red, draw: (c) => { c.beginPath(); c.roundRect(0, 0, 16, 80, 8); c.fill(); } });
  const barS = (key, hgt, col) => bake('bar' + key, 250, hgt, { R: 18, lump: 1.2, seed: 135 + hgt, color: col, draw: (c) => { c.beginPath(); c.roundRect(0, 0, 250, hgt + 30, 30); c.fill(); }, fps: prn(136 + hgt, 250, hgt, 1, 22) });
  function cupOf(ctx, x, y, s, rot, fill) { // (x,y) = cup bottom centre
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    if (fill > 0.05) place(ctx, CS.scoop(C.pink, 93), -95, -200 - 110 * fill + 40, { sx: 0.95, sy: 0.4 + 0.6 * fill, ay: 170, shadow: { blur: 6, dx: 3, dy: 4, a: 0.35 } });
    place(ctx, cup(), -95, -200, { shadow: { blur: 10, dx: 6, dy: 8, a: 0.4 } }); place(ctx, cupStripe(), -88, -150, { shadow: false });
    ctx.restore();
  }
  function stopwatch(ctx, tq, x, y, st, label, speed) {
    const L = life(tq, st, 99, 5); if (!L) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(L.sx, L.sy);
    place(ctx, watch(), -105, -135, { shadow: { blur: 12, dx: 7, dy: 9, a: 0.45 } });
    const a = Math.floor((tq - st) * 12) * speed;
    place(ctx, hand_(), -8, -75, { ax: 8, ay: 75, rot: a, shadow: { blur: 3, dx: 2, dy: 3, a: 0.4 } });
    ctx.restore();
    word(ctx, tq, label, x, y + 160, 80, st + 0.1, null, C.cream, { align: 'c', step: 1 / 24, seed: label.length });
  }
  function bar(ctx, tq, x, st, val, col, txtCol) {
    if (tq < st) return;
    const hgt = Math.round(val * 13), k = Math.floor((tq - st) * 12 + 1e-6), e = [[1.25, 0.2], [1.12, 0.55], [0.95, 1.08], [1.03, 0.97], [1, 1]][Math.min(4, k >> 1)];
    contact(ctx, x, 1188, 130 * e[0], 14, 0.5);
    place(ctx, barS(val, hgt, col), x - 125, 1182 - hgt, { sx: e[0], sy: e[1], ay: hgt + 30, shadow: { blur: 14, dx: 9, dy: 6, a: 0.4 } });
    if (k >= 4) word(ctx, tq, val + '%', x, 1182 - hgt + (val > 20 ? 130 : 118), val > 20 ? 104 : 90, st + 0.3, null, txtCol, { align: 'c', step: 1 / 24, seed: val });
  }
  S.race = (ctx, t) => {
    const tq = step(t);
    ctx.drawImage(setLayer('navy'), 0, 0);
    const tG = w(6, 'gulp'), tFive = w(6, 'five'), t27 = w(6, 'twentyseven'), tBF = w(6, 'brain'), tTake = w(7, 'take'), t30 = w(7, 'thirty'), t13 = w(7, 'thirteen');
    ctx.save();
    camKF(ctx, tq, [[CUT.race, 540, 880, 1.0], [t27, 470, 860, 1.06], [tTake, 540, 860, 1.04], [t13, 610, 870, 1.08], [CUT.fix, 600, 870, 1.1]], shakeAt(tq, tBF - 0.1, 0.5, 10), [t27, t13]);
    // left kid: gulps the whole cup in 5 seconds
    const gulping = tq >= tG - 0.1 && tq < t27, up = gulping && Math.floor((tq - tG) * 6) % 2 === 0;
    const fillL = tq < tG ? 1 : Math.max(0, 1 - Math.floor((tq - tG) * 6) / 8);
    const hurtL = tq >= tBF - 0.1;
    kid(ctx, tq, { x: 300, y: 600, s: 0.55, boil: Math.floor(tq * 12) % 3, eyes: hurtL ? 'shut' : 'open', brows: hurtL ? 'p' : 'n', mouth: hurtL ? 'grim' : up ? 'O' : 'smile', look: [0.3, 0.6], blink: !hurtL && blinkAt(tq, 5),
      hands: hurtL ? [[-235, -150, 0.5]] : [], front: (c) => { if (!hurtL) cupOf(c, up ? 40 : 0, up ? 210 : 470, 1.0, up ? -0.7 : 0, fillL); else cupOf(c, 170, 470, 1.0, 0.1, 0); } });
    // right kid: slow, small licks
    const lick = tq >= t30 - 0.3 && Math.floor((tq - t30) * 1.6) % 2 === 0, fillR = tq < t30 ? 1 : Math.max(0.45, 1 - Math.floor((tq - t30) * 1.6) * 0.08);
    kid(ctx, tq, { x: 780, y: 600, s: 0.55, boil: (Math.floor(tq * 12) + 1) % 3, skin: '#c98a5e', hair: '#1f1a1a', shirt: '#4f9a52', eyes: 'open', mouth: lick ? 'O' : 'smile', look: [-0.3, 0.5], blink: blinkAt(tq, 8), raise: tq >= t13 ? 12 : 0,
      front: (c) => cupOf(c, lick ? 20 : 0, lick ? 300 : 470, 1.0, lick ? -0.35 : 0, fillR) });
    stopwatch(ctx, tq, 300, 245, tFive - 0.12, '5 s', 0.9);
    stopwatch(ctx, tq, 780, 245, t30 - 0.12, '30 s', 0.15);
    bar(ctx, tq, 300, t27 - 0.05, 27, C.red, C.cream);
    bar(ctx, tq, 780, t13 - 0.05, 13, '#7fd0e0', '#23314a');
    if (hurtL) bolt(ctx, tq, 470, 330, tBF - 0.1, 99, 0.55, 0.35, 11);
    ctx.restore();
  };

  // 7. THE FIX: tongue up against the roof of the mouth, the cold goes, the artery calms
  S.fix = (ctx, t) => {
    const tq = step(t);
    ctx.drawImage(setLayer('lab'), 0, 0);
    const tPr = w(8, 'press'), tTo = w(8, 'tongue'), tMo = w(8, 'mouth');
    const tu = Math.round(ph(tq, tPr - 0.05, tTo + 0.25) * 4) / 4;
    const melt0 = tTo + 0.3;
    const art = tq < melt0 + 0.3 ? 1 : tq < melt0 + 0.65 ? 0.5 : 0;
    const [mx, my] = L2S(520, 620);
    ctx.save();
    camKF(ctx, tq, [[CUT.fix, 560, 860, 1.04], [tTo, mx, my, 1.3], [tMo, mx - 40, my - 120, 1.18], [CUT.end, 560, 820, 1.08]], 0, [tTo]);
    bust(ctx, tq, { scoop: 0, frost: 6, tongueUp: tu, art, brainPulse: tq < melt0 + 0.3, browPain: tq < melt0 + 0.7,
      frostS: (i) => { const L = life(tq, -9, melt0 + i * 0.09, i, 'shrink'); return L ? L.sx : 0; } });
    { const L = life(tq, tPr - 0.05, tTo + 0.6, 4); if (L) { const [x, y] = L2S(240, 700); at(ctx, XS.pointer(), x + L.dx, y + L.dy, 14, 90, { sx: L.sx * 0.9, sy: L.sy * 0.9, rot: -0.05 + L.rot, shadow: { blur: 8, dx: 4, dy: 6, a: 0.4 } }); } }
    { const [x, y] = L2S(745, 250); bolt(ctx, tq, x, y, -9, melt0 + 0.55, 0.85, 0.35, 12); }
    { const L = life(tq, tMo - 0.05, 99, 13); if (L) { const [x, y] = L2S(740, 160); at(ctx, XS.check(), x, y, 80, 65, { sx: L.sx * 1.2, sy: L.sy * 1.2, rot: 0.08, shadow: { blur: 12, dx: 7, dy: 9, a: 0.45 } }); } }
    ctx.restore();
  };

  // 8. THE QUESTION: which one gets your forehead? three treats pop onto the table
  const slushCup = () => bake('slcup', 170, 230, { R: 12, dome: 0.9, lump: 0.7, seed: 141, color: '#3e7cc0', draw: (c) => { c.beginPath(); c.moveTo(0, 0); c.lineTo(170, 0); c.lineTo(140, 230); c.lineTo(30, 230); c.closePath(); c.fill(); }, marks: [[20, 60, 150, 60, 1.0]], markW: 3 });
  const slushTop = () => bake('sltop', 190, 120, { R: 18, lump: 2.4, seed: 142, color: '#d9473b', draw: (c) => { c.beginPath(); c.ellipse(95, 75, 92, 60, 0, Math.PI, TAU); c.fill(); c.fillRect(3, 70, 184, 40); }, fps: prn(143, 190, 110, 1, 18) });
  const straw = (col) => bake('straw' + col, 30, 220, { R: 6, dome: 1.3, lump: 0.3, seed: 144, color: col, draw: (c) => { c.beginPath(); c.roundRect(0, 0, 30, 220, 14); c.fill(); } });
  const glass = () => bake('glass', 160, 260, { R: 12, dome: 0.8, lump: 0.6, seed: 145, color: '#f0dcc4', sss: [1.03, 1, 1], draw: (c) => { c.beginPath(); c.moveTo(0, 0); c.lineTo(160, 0); c.lineTo(115, 230); c.lineTo(135, 260); c.lineTo(25, 260); c.lineTo(45, 230); c.closePath(); c.fill(); } });
  const shakeTop = () => bake('shtop', 190, 110, { R: 18, lump: 2.0, seed: 146, color: '#f7efe6', sss: [1.03, 1, 1], draw: (c) => { [[45, 70, 45], [95, 50, 55], [145, 70, 45], [95, 85, 40]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }); } });
  function treat(ctx, tq, kind, x, st) {
    const L = life(tq, st, 99, kind.length); if (!L) return;
    const wob = Math.round(Math.sin((tq - st) * 4 + x) * 2) * 0.025;
    ctx.save(); ctx.translate(x, 1190); ctx.rotate(wob); ctx.scale(L.sx * 0.86, L.sy * 0.86);
    contact(ctx, 0, 0, 120, 16, 0.5);
    const sh = { blur: 12, dx: 7, dy: 9, a: 0.4 };
    if (kind === 'cone') { ctx.translate(0, -300); cone(ctx, 0, 0, 1.0, 0); }
    else if (kind === 'slush') { place(ctx, straw('#f2c14e'), 20, -400, { rot: 0.15, shadow: sh }); place(ctx, slushTop(), -95, -330, { shadow: sh }); place(ctx, slushCup(), -85, -230, { shadow: sh }); }
    else { place(ctx, straw('#ef8fa6'), -40, -420, { rot: -0.2, shadow: sh }); place(ctx, shakeTop(), -95, -350, { shadow: sh }); place(ctx, XS.bead(C.red), -17, -380, { sx: 1.6, sy: 1.6, shadow: sh }); place(ctx, glass(), -80, -260, { shadow: sh }); }
    ctx.restore();
  }
  S.end = (ctx, t) => {
    const tq = step(t);
    ctx.drawImage(setLayer('kitchen'), 0, 0);
    const tWh = w(9, 'which'), tFh = w(9, 'forehead'), tIc = w(9, 'ice'), tSl = w(9, 'slushie'), tMs = w(9, 'milkshake');
    const hurt = tq >= tFh - 0.05;
    ctx.save();
    camKF(ctx, tq, [[CUT.end, 540, 880, 1.0], [tFh, 540, 860, 1.05], [DURATION, 540, 900, 1.09]], shakeAt(tq, tFh - 0.05, 0.5, 14), [tFh - 0.05, tIc, tSl, tMs]);
    kid(ctx, tq, { x: 540, y: 690, s: 0.92, boil: Math.floor(tq * 12) % 3, eyes: hurt ? 'shut' : 'open', brows: hurt ? 'p' : 'n', mouth: hurt ? 'grim' : 'smile', look: [0, 0.2], blink: !hurt && blinkAt(tq, 9), raise: !hurt ? 14 : 0,
      tilt: hurt ? (Math.floor(tq * 12) % 4 < 2 ? 0.02 : -0.02) : 0, hands: hurt ? [[-235, -150, 0.5], [235, -150, -0.5, true]] : [[-300, 430, 0.2], [300, 430, -0.2, true]] });
    if (hurt) { bolt(ctx, tq, 800, 380, tFh - 0.05, 99, 0.78, 0.3, 14); bolt(ctx, tq, 280, 400, tFh + 0.04, 99, 0.6, -0.4, 15); }
    word(ctx, tq, '?', 880, 360, 250, tWh - 0.1, null, C.cream, { seed: 21 });
    treat(ctx, tq, 'cone', 205, tIc - 0.06);
    treat(ctx, tq, 'slush', 540, tSl - 0.06);
    treat(ctx, tq, 'shake', 875, tMs - 0.06);
    ctx.restore();
  };


  // ---------- dispatcher ----------
  const ORDER = [['hook', 0], ['xsec', CUT.xsec], ['ouch', CUT.ouch], ['nerve', CUT.nerve], ['study', CUT.study], ['race', CUT.race], ['fix', CUT.fix], ['end', CUT.end]];
  const HARD = { ouch: true, nerve: true }; // quick gag cuts; the rest slide the set sideways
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
    // lens finish: warm/cool soft light, vignette, exposure flicker per exposure, static grain
    ctx.save(); ctx.globalCompositeOperation = 'soft-light';
    const gg = ctx.createLinearGradient(0, 0, Wd, Hd); gg.addColorStop(0, 'rgba(255,220,170,0.45)'); gg.addColorStop(1, 'rgba(40,60,90,0.35)');
    ctx.fillStyle = gg; ctx.fillRect(0, 0, Wd, Hd); ctx.restore();
    H.vignette(ctx, Wd, Hd, 0.4, '20,12,8');
    { const fr = Math.floor(t * 12), f = (H.rng(900 + fr)() - 0.5) * 0.05; ctx.fillStyle = f > 0 ? `rgba(255,240,220,${f})` : `rgba(0,0,0,${-f})`; ctx.fillRect(0, 0, Wd, Hd); }
    if (!GR || GR.width !== Wd) { GR = H.layer(Wd, Hd); const gc = GR.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 0.03 * 255, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.min(255, Math.abs(n) * (n > 0 ? 4 : 1.2)); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GR, 0, 0);
  }

    // ---------- sound: clay foley on every on-screen action (squelches, presses, slaps, set slides) ----------
  function scoreSound(k) {
    const squish = (t, g = 0.5, p = 0, minor = false) => { k.play('press', t, { gain: g, pan: p, minor }); k.noise(t + 0.01, { dur: 0.12, color: 'pink', filter: 'bandpass', f: [[0, 900], [0.12, 300]], q: 1.4, gain: 0.12 * g, pan: p }); };
    const popAt = (t, f = 520, g = 0.5, p = 0, minor = true) => k.play('pop', t, { f, gain: g, pan: p, minor });
    const slide = (t) => { k.play('whoosh', t - 0.05, { dur: 0.45, gain: 0.55, top: 1400 }); k.play('roller', t, { dur: 0.32, gain: 0.35 }); };
    const slap = (t, g = 0.6, p = 0) => { k.play('slap', t, { gain: g, pan: p }); k.play('thud', t, { f: 110, gain: 0.35 * g, pan: p }); };
    const zing = (t, g = 0.5) => { k.play('buzz', t, { dur: 0.35, f: 90, gain: 0.5 * g }); k.play('error', t + 0.02, { f: 'D4', gain: 0.35 * g }); };
    const letters = (t0, n, step, g = 0.3, pan = 0) => { for (let i = 0; i < n; i++) popAt(t0 + i * step, 420 + (i % 3) * 60, g, pan + (i - n / 2) * 0.05); };
    const W_ = (i, s, n) => w(i, s, n);

    // HOOK: wince + bolts pulsing, letters fly off, relax, lick, the stab
    for (let i = 0; i < 6; i++) k.play('tick', 0.05 + i * 0.33, { f: 1800, gain: 0.25, minor: true });
    k.play('buzz', 0.0, { dur: 0.6, f: 80, gain: 0.25 });
    letters(1.6, 7, 1 / 24, 0.18); k.play('swish', 1.62, { gain: 0.4 });
    k.play('thud', W_(0, 'so') + 0.05, { f: 140, gain: 0.3, pan: 0.4, minor: true }); k.play('thud', W_(0, 'so') + 0.12, { f: 120, gain: 0.25, pan: -0.4, minor: true });
    k.play('swish', W_(0, 'ice') - 0.1, { gain: 0.35 });
    squish(W_(0, 'cream') + 0.1, 0.4, 0.2);
    slap(W_(0, 'stab') - 0.04, 0.8, 0.3); zing(W_(0, 'stab') - 0.02, 0.8); slap(W_(0, 'stab') + 0.05, 0.5, -0.3);

    // ANATOMY
    slide(CUT.xsec);
    k.noise(CUT.xsec, { dur: CUT.ouch - CUT.xsec, color: 'brown', filter: 'lowpass', f: 260, gain: 0.05, a: 0.4, minor: true });
    slap(W_(1, 'brain') - 0.08, 0.7); k.play('error', W_(1, 'brain'), { f: 'A3', gain: 0.25 });
    k.play('thud', W_(1, 'roof') - 0.3, { f: 150, gain: 0.25, minor: true });
    squish(W_(1, 'roof') - 0.05, 0.35, -0.2);
    for (let i = 0; i < 6; i++) { k.play('tick', W_(1, 'roof') - 0.12 + i * 0.1, { f: 5200 + i * 300, gain: 0.35, minor: true }); }
    k.play('sparkle', W_(1, 'mouth'), { n: 5, gain: 0.35 });
    for (let i = 0; i < 7; i++) k.play('tick', W_(2, 'chills') - 0.05 + i * 0.083, { f: 6500, gain: 0.22, minor: true });
    k.play('swish', W_(2, 'artery') - 0.2, { gain: 0.3 }); squish(W_(2, 'artery') - 0.05, 0.35, -0.3);
    k.play('riser', W_(2, 'suddenly') - 0.1, { dur: 0.75, gain: 0.3 });
    squish(W_(2, 'balloons') - 0.05, 0.8); k.play('impact', W_(2, 'balloons') + 0.2, { gain: 0.35 });
    for (let i = 0; i < 9; i++) k.play('thud', W_(3, 'blood') - 0.05 + i * 0.14, { f: 70 + (i % 2) * 15, gain: 0.35, minor: true });
    k.noise(W_(3, 'blood'), { dur: 1.3, color: 'brown', filter: 'bandpass', f: [[0, 200], [1.3, 420]], q: 1.2, gain: 0.18, a: 0.2 });
    // OUCH
    slap(CUT.ouch + 0.04, 0.9); zing(CUT.ouch + 0.06, 0.9); slap(CUT.ouch + 0.12, 0.5, -0.3);
    // NERVE
    for (let i = 0; i < 23; i += 2) popAt(W_(4, 'face') - 0.08 + i * 0.034, 700 + i * 12, 0.22, 0.2);
    k.play('riser', W_(4, 'carries') - 0.05, { dur: 1.15, gain: 0.25 }); k.play('jump', W_(4, 'carries'), { gain: 0.25 });
    k.play('swish', W_(4, 'blames') - 0.1, { gain: 0.35 }); squish(W_(4, 'blames') - 0.08, 0.4, 0.2);
    slap(W_(4, 'forehead') - 0.05, 0.8, 0.3); zing(W_(4, 'forehead') - 0.03, 0.6);
    // STUDY
    slide(CUT.study);
    letters(W_(5, '2002') - 0.1, 4, 1 / 12, 0.45); k.play('stamp', W_(5, '2002') + 0.2, { gain: 0.3 });
    squish(W_(5, 'canadian') - 0.1, 0.5, 0.2);
    k.play('swish', W_(5, 'fed') - 0.3, { gain: 0.35 });
    for (let i = 0; i < 15; i++) popAt(W_(5, 'fed') - 0.15 + i * 0.075, 380 + (i % 5) * 70, 0.3, ((i % 5) - 2) * 0.3);
    for (let i = 0; i < 12; i++) k.play('count', W_(5, 'hundred') - 0.1 + i * 0.08, { gain: 0.35, minor: true });
    k.play('stamp', W_(5, 'fortyfive') + 0.25, { gain: 0.5 });
    letters(W_(5, 'kids') - 0.08, 4, 1 / 24, 0.35);
    // RACE
    slide(CUT.race);
    for (let i = 0; i < 8; i++) { squish(W_(6, 'gulp') - 0.1 + i * 0.167, 0.28, -0.4, true); }
    squish(W_(6, 'five') - 0.12, 0.5, -0.3); k.play('tick', W_(6, 'five'), { gain: 0.3 });
    for (let i = 0; i < 12; i++) k.play('tock', W_(6, 'five') + 0.1 + i * 0.25, { f: 900, gain: 0.18, pan: -0.4, minor: true });
    k.play('press', W_(6, 'twentyseven') - 0.05, { gain: 0.8, pan: -0.3 }); k.play('riser', W_(6, 'twentyseven') - 0.4, { dur: 0.4, gain: 0.25 });
    slap(W_(6, 'brain') - 0.1, 0.7, -0.3); zing(W_(6, 'brain') - 0.08, 0.5);
    squish(W_(7, 'thirty') - 0.12, 0.5, 0.3);
    for (let i = 0; i < 4; i++) k.play('tock', W_(7, 'thirty') + 0.2 + i * 0.6, { f: 700, gain: 0.18, pan: 0.4, minor: true });
    k.play('press', W_(7, 'thirteen') - 0.05, { gain: 0.6, pan: 0.3 }); k.play('success', W_(7, 'thirteen') + 0.3, { gain: 0.25 });
    // FIX
    slide(CUT.fix);
    squish(W_(8, 'press') - 0.05, 0.4, -0.3);
    k.noise(W_(8, 'press'), { dur: 0.8, color: 'brown', filter: 'bandpass', f: [[0, 300], [0.8, 160]], q: 1.5, gain: 0.2, a: 0.1 });
    for (let i = 0; i < 6; i++) k.play('tick', W_(8, 'tongue') + 0.3 + i * 0.09, { f: 3000 - i * 250, gain: 0.25, minor: true });
    k.play('thud', W_(8, 'tongue') + 0.85, { f: 160, gain: 0.3, pan: 0.4 });
    k.play('success', W_(8, 'mouth') - 0.05, { gain: 0.3 }); squish(W_(8, 'mouth') - 0.05, 0.4, 0.3);
    // END
    slide(CUT.end);
    popAt(W_(9, 'which') - 0.1, 560, 0.5, 0.4, false);
    slap(W_(9, 'forehead') - 0.05, 0.8, 0.3); zing(W_(9, 'forehead') - 0.03, 0.6);
    squish(W_(9, 'ice') - 0.06, 0.6, -0.5); squish(W_(9, 'slushie') - 0.06, 0.6, 0); squish(W_(9, 'milkshake') - 0.06, 0.6, 0.5);
    k.play('ding', W_(9, 'milkshake') + 0.5, { f: 'E5', gain: 0.2 });
  }


  function thumbnail(ctx, Wd, Hd) { explainer(ctx, Wd, Hd, 0.2); }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail;
})();
