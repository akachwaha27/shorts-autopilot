// ================= 16-Bit Pixel Odyssey, vertical 1080x1920: "Why can't a piranha lose just 1 tooth?" (interlocked teeth, whole side replaced at once, next set waiting under the old one) =================
// 270x480 hand-placed pixel buffer, x4 nearest-neighbour, 12 fps game tick, Bayer dither. Palette: tea-coloured Amazon water (amber, olive, umber), steel-and-rust fish, terracotta RPG windows; no neon.
// Unattended run: no storyboard step (Ashu's Telegram Publish button is the gate).
(function () {
  const PH = [{"s": 0.25, "e": 2.82, "text": "You'd panic. This piranha just lost half its teeth.", "words": [["youd", 0.25], ["panic", 0.51], ["this", 0.83], ["piranha", 1.09], ["just", 1.54], ["lost", 1.79], ["half", 2.05], ["its", 2.31], ["teeth", 2.5]]}, {"s": 3.05, "e": 5.21, "text": "One whole side. Top and bottom. Gone.", "words": [["one", 3.05], ["whole", 3.28], ["side", 3.67], ["top", 3.97], ["and", 4.21], ["bottom", 4.44], ["gone", 4.9]]}, {"s": 5.32, "e": 7.13, "text": "You lose a tooth, you get one gap.", "words": [["you", 5.32], ["lose", 5.54], ["a", 5.83], ["tooth", 5.9], ["you", 6.27], ["get", 6.48], ["one", 6.7], ["gap", 6.92]]}, {"s": 8.06, "e": 11.05, "text": "But piranha teeth lock together, like puzzle pieces.", "words": [["but", 8.06], ["piranha", 8.27], ["teeth", 8.76], ["lock", 9.1], ["together", 9.38], ["like", 9.94], ["puzzle", 10.22], ["pieces", 10.63]]}, {"s": 11.65, "e": 12.65, "text": "One long saw blade.", "words": [["one", 11.65], ["long", 11.85], ["saw", 12.12], ["blade", 12.32]]}, {"s": 12.84, "e": 15.77, "text": "So one tooth can't just leave. The whole side goes.", "words": [["so", 12.84], ["one", 12.99], ["tooth", 13.22], ["cant", 13.59], ["just", 13.89], ["leave", 14.2], ["the", 14.57], ["whole", 14.8], ["side", 15.17], ["goes", 15.47]]}, {"s": 15.87, "e": 18.33, "text": "And the next set is already hiding in the jaw,", "words": [["and", 15.87], ["the", 16.08], ["next", 16.28], ["set", 16.55], ["is", 16.76], ["already", 16.9], ["hiding", 17.37], ["in", 17.78], ["the", 17.92], ["jaw", 18.13]]}, {"s": 18.78, "e": 20.87, "text": "wearing the old teeth like little hats.", "words": [["wearing", 18.78], ["the", 19.24], ["old", 19.43], ["teeth", 19.63], ["like", 19.96], ["little", 20.22], ["hats", 20.61]]}, {"s": 21.06, "e": 22.34, "text": "The other side keeps biting.", "words": [["the", 21.06], ["other", 21.23], ["side", 21.51], ["keeps", 21.73], ["biting", 22.01]]}, {"s": 23.28, "e": 25.3, "text": "Five days later? Brand-new blade.", "words": [["five", 23.28], ["days", 23.59], ["later", 23.9], ["brandnew", 24.29], ["blade", 24.91]]}, {"s": 25.82, "e": 29.2, "text": "Scientists suspected it, but never found one half toothless.", "words": [["scientists", 25.82], ["suspected", 26.49], ["it", 27.1], ["but", 27.24], ["never", 27.44], ["found", 27.78], ["one", 28.12], ["half", 28.32], ["toothless", 28.59]]}, {"s": 29.38, "e": 31.7, "text": "So they scanned ninety-three piranhas and cousins.", "words": [["so", 29.38], ["they", 29.49], ["scanned", 29.71], ["ninetythree", 30.1], ["piranhas", 30.71], ["and", 31.15], ["cousins", 31.32]]}, {"s": 32.68, "e": 34.75, "text": "Spare teeth. Loaded on one side.", "words": [["spare", 32.68], ["teeth", 33.1], ["loaded", 33.51], ["on", 34.0], ["one", 34.17], ["side", 34.42]]}, {"s": 35.57, "e": 38.97, "text": "So what would you pick: one gap at a time, or half your smile?", "words": [["so", 35.57], ["what", 35.72], ["would", 36.02], ["you", 36.39], ["pick", 36.61], ["one", 36.9], ["gap", 37.12], ["at", 37.34], ["a", 37.49], ["time", 37.57], ["or", 37.86], ["half", 38.01], ["your", 38.3], ["smile", 38.6]]}];
  const BEATS = PH.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const DURATION = PH[PH.length - 1].e + 1.0;
  const wd = (i, w, n = 0) => { const r = PH[i].words.filter((x) => x[0] === w)[n]; if (!r) throw new Error('missing word ' + i + ' ' + w); return r[1]; };
    const LW = 270, LH = 480, W0 = 1080, H0 = 1920;
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
  const bay = (x, y) => BAYER[(y & 3) * 4 + (x & 3)];
  const C = (h) => H.hex(h);
  const ink = C('#1a1020'), white = C('#fbf6ee'), gold = C('#ffd24a'), grey = C('#a8a8c8'), red = C('#e8423a'), green = C('#5ad070'), blue = C('#5aa8ec'), blueL = C('#b4e0ff');
  const WB = ['#7a3a24', '#6c3220', '#5e2a1c', '#502418', '#441e16', '#381812'].map(C);
  let T = 0, CX0 = 0, CX1 = 270, CY0 = 0, CY1 = 480;
  const buf = new Uint8ClampedArray(LW * LH * 4);
  const put = (x, y, c) => { x |= 0; y |= 0; if (x < CX0 || x >= CX1 || y < CY0 || y >= CY1) return; if (x < 0 || y < 0 || x >= LW || y >= LH) return; const i = (y * LW + x) * 4; buf[i] = c[0]; buf[i + 1] = c[1]; buf[i + 2] = c[2]; buf[i + 3] = 255; };
  const get = (x, y) => { const i = (y * LW + x) * 4; return [buf[i], buf[i + 1], buf[i + 2]]; };
  const rect = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x + i, y + j, c); };
  const dput = (x, y, c1, c2, a) => put(x, y, a > bay(x, y) ? c2 : c1);
  const pr = (a, b) => H.clamp((T - a) / (b - a));
  const on = (t0) => T >= t0 - 0.1; // visuals may lead the word by 0.1 s
  const step = (v, n) => Math.floor(v * n) / n;
  const mixc = (a, b, k) => H.mix(a, b, k).map(Math.round);

  // ---------- raster primitives ----------
  const ell = (cx, cy, rx, ry, col, dark = null, lightDir = 0.35) => {
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
      const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, d = dx * dx + dy * dy; if (d > 1) continue;
      if (dark && (dy * 0.8 + dx * 0.4) > lightDir) dput(x, y, col, dark, H.clamp((dy * 0.8 + dx * 0.4 - lightDir) * 3)); else put(x, y, col);
    }
  };
  const poly = (pts, col) => {
    const ys = pts.map((p) => p[1]), y0 = Math.floor(Math.min(...ys)), y1 = Math.ceil(Math.max(...ys));
    for (let y = y0; y <= y1; y++) {
      const xs = [], yy = y + 0.5;
      for (let i = 0; i < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length]; if ((ay <= yy && by > yy) || (by <= yy && ay > yy)) xs.push(ax + (yy - ay) / (by - ay) * (bx - ax)); }
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) put(x, y, col);
    }
  };
  const grow = (pts, cx, cy, d) => pts.map(([x, y]) => { const a = Math.atan2(y - cy, x - cx); return [x + Math.cos(a) * d, y + Math.sin(a) * d]; });
  const line = (x0, y0, x1, y1, col, w = 1) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)) + 1; for (let i = 0; i <= n; i++) { const x = H.lerp(x0, x1, i / n), y = H.lerp(y0, y1, i / n); if (w <= 1) put(x, y, col); else rect(Math.round(x - w / 2), Math.round(y - w / 2), w, w, col); } };
  const disc = (cx, cy, r, col) => ell(cx, cy, r, r, col);
  // outline-then-fill: shapes [{e:[cx,cy,rx,ry], c, d}] or {p:[pts], c}
  const shapes = (list, o = 1) => {
    list.forEach((s) => { if (s.noOut) return; if (s.e) ell(s.e[0], s.e[1], s.e[2] + o, s.e[3] + o, ink); else { const cx = s.p.reduce((a, p) => a + p[0], 0) / s.p.length, cy = s.p.reduce((a, p) => a + p[1], 0) / s.p.length; poly(grow(s.p, cx, cy, o * 1.3), ink); } });
    list.forEach((s) => { if (s.e) ell(s.e[0], s.e[1], s.e[2], s.e[3], s.c, s.d, s.l); else poly(s.p, s.c); });
  };

  // ---------- text (Press Start 2P masks, cached) ----------
  const TM = new Map(); let tc = null, tx = null;
  try { document.fonts.load('8px "Press Start 2P"', 'AZ09'); } catch (e) { /* render anyway */ }
  const fontOK = () => { try { return document.fonts.check('8px "Press Start 2P"'); } catch (e) { return true; } };
  const mask = (s, size) => {
    const key = size + '|' + s; let m = TM.get(key); if (m) return m;
    if (!tc) { tc = document.createElement('canvas'); tc.width = 600; tc.height = 64; tx = tc.getContext('2d', { willReadFrequently: true }); }
    tx.clearRect(0, 0, 600, 64); tx.font = size + 'px "Press Start 2P"'; tx.textBaseline = 'top'; tx.fillStyle = '#fff'; tx.fillText(s, 0, 0);
    const w = Math.min(600, Math.ceil(tx.measureText(s).width) + 2), hh = size + 4, d = tx.getImageData(0, 0, w, hh).data, pts = [];
    for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 110) pts.push(i, j);
    m = { pts, w: w - 2 }; if (fontOK()) TM.set(key, m); return m;
  };
  const text = (s, x, y, col, shadow = ink, size = 8, outline = null) => {
    const m = mask(s, size), p = m.pts;
    if (outline) for (let n = 0; n < p.length; n += 2) for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) put(x + p[n] + ox, y + p[n + 1] + oy, outline);
    if (shadow) for (let n = 0; n < p.length; n += 2) put(x + p[n] + 1 + (size >= 16 ? 1 : 0), y + p[n + 1] + 1 + (size >= 16 ? 1 : 0), shadow);
    for (let n = 0; n < p.length; n += 2) put(x + p[n], y + p[n + 1], col);
    return m.w;
  };
  const ctext = (s, cx, y, col, shadow = ink, size = 8, outline = null) => text(s, Math.round(cx - mask(s, size).w / 2), y, col, shadow, size, outline);
  const win = (x0, y0, w, h) => {
    for (let y = y0; y < y0 + h; y++) { const f = ((y - y0) / h) * (WB.length - 1), i = Math.min(WB.length - 2, Math.floor(f)), a = H.smooth(0.7, 1, f - i); for (let x = x0; x < x0 + w; x++) { if ((x === x0 || x === x0 + w - 1) && (y === y0 || y === y0 + h - 1)) continue; dput(x, y, WB[i], WB[i + 1], a); } }
    for (let x = x0 + 1; x < x0 + w - 1; x++) { put(x, y0, white); put(x, y0 + h - 1, white); put(x, y0 + 1, grey); put(x, y0 + h - 2, grey); put(x, y0 - 1, ink); put(x, y0 + h, ink); }
    for (let y = y0 + 1; y < y0 + h - 1; y++) { put(x0, y, white); put(x0 + w - 1, y, white); put(x0 + 1, y, grey); put(x0 + w - 2, y, grey); put(x0 - 1, y, ink); put(x0 + w, y, ink); }
  };
  // window that snaps open in 4 stepped heights at t0; returns true once fully open
  const swin = (x, y, w, h, t0) => { const k = step(pr(t0 - 0.1, t0 + 0.12), 4); if (k <= 0) return false; const bh = Math.max(4, Math.round(h * k)); win(x, y + Math.round((h - bh) / 2), w, bh); return k >= 1; };
  // label window centred at cx, opened at t0, text size sz
  const tag = (s, cx, y, t0, col = white, sz = 12) => { const w = mask(s, sz).w + 14, h = sz + 12, x = Math.round(cx - w / 2); if (!swin(x, y, w, h, t0)) return; text(s, x + 7, y + 6, col, ink, sz); };
  // pop-up damage-style number: bounces up when it appears
  const popText = (s, cx, y, t0, col, sz = 24, sh = ink) => { if (!on(t0)) return; const k = T - t0 + 0.1, by = Math.round(k < 0.25 ? -Math.sin(k / 0.25 * Math.PI) * 8 : 0); ctext(s, cx, y + by, col, sh, sz, ink); };
  const hand = (x, y) => { const rows = ['.KKKK...', 'KWWWWKKK', 'KWWWWWWK', 'KWWWWKKK', '.KKKK...']; rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === '.') return; rect(x + i * 2, y + j * 2, 2, 2, ch === 'K' ? ink : white); })); };
  const sparkle = (x, y, ph) => { const k = Math.floor(T * 8 + ph) % 4; if (k === 3) return; const r = k + 1; put(x, y, white); for (let i = 1; i <= r; i++) { put(x - i, y, gold); put(x + i, y, gold); put(x, y - i, gold); put(x, y + i, gold); } };


  const TAU = Math.PI * 2;
  const vsky = (c0, c1, y0, y1, x0 = 0, x1 = LW) => { c0 = C(c0); c1 = C(c1); for (let y = y0; y < y1; y++) { const f = (y - y0) / (y1 - y0) * 5, i = Math.min(4, Math.floor(f)); const a = mixc(c0, c1, i / 5), b = mixc(c0, c1, (i + 1) / 5); for (let x = x0; x < x1; x++) dput(x, y, a, b, H.smooth(0.55, 1, f - i)); } };
  const outE = (cx, cy, rx, ry, col, dark, l) => { ell(cx, cy, rx + 1, ry + 1, ink); ell(cx, cy, rx, ry, col, dark, l); };
  let __x;

  const tube = (pts, r, col, n = 2) => { [[ink, r + 1], [col, r]].forEach(([c, rr]) => { for (let i = 0; i + 1 < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], m = Math.ceil(Math.hypot(bx - ax, by - ay) / n) + 1; for (let k = 0; k <= m; k++) disc(H.lerp(ax, bx, k / m), H.lerp(ay, by, k / m), Array.isArray(rr) ? rr : rr, c); } }); };
  const bez = (a, b, c, n = 12) => { const o = []; for (let i = 0; i <= n; i++) { const u = i / n; o.push([(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * b[1] + u * u * c[1]]); } return o; };
  const eye = (x, y, r, look = 0, blink = false) => { x = Math.round(x); y = Math.round(y); if (blink) { line(x - r, y, x + r, y, ink, 2); return; } disc(x, y, r + 1, ink); disc(x, y, r, white); disc(x + look, y + 1, Math.max(1, r * 0.62), ink); put(x - r * 0.35 + look, y - r * 0.35, white); };
  const blinkAt = (ph) => ((T + ph) % 3.3) > 3.12;
  const pop = (t0, d = 0.25) => { if (T < t0 - 0.1) return 0.62; const k = H.clamp((T - t0 + 0.1) / d); return 0.62 + 0.38 * H.ease.back(k); };
  const mosaic = (n) => { if (n <= 1) return; for (let by = 0; by < LH; by += n) for (let bx = 0; bx < LW; bx += n) { const sx = Math.min(LW - 1, bx + (n >> 1)), sy = Math.min(LH - 1, by + (n >> 1)), si = (sy * LW + sx) * 4; for (let y = by; y < Math.min(LH, by + n); y++) for (let x = bx; x < Math.min(LW, bx + n); x++) { const i = (y * LW + x) * 4; buf[i] = buf[si]; buf[i + 1] = buf[si + 1]; buf[i + 2] = buf[si + 2]; } } };
  const swirl = (k) => { const src = buf.slice(); for (let y = 0; y < LH; y++) { const off = Math.round(Math.sin(y * 0.2 + T * 30) * k * 40); for (let x = 0; x < LW; x++) { const sx = ((x + off) % LW + LW) % LW, si = (y * LW + sx) * 4, i = (y * LW + x) * 4; for (let c = 0; c < 3; c++) buf[i + c] = src[si + c] + (255 - src[si + c]) * k * 0.55; } } };
  const iris = (k, cx, cy) => { const R = Math.round(k * 300); for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) if ((x - cx) ** 2 + (y - cy) ** 2 > R * R) { const i = (y * LW + x) * 4; buf[i] = 20; buf[i + 1] = 14; buf[i + 2] = 30; } };
  // ---------- captions: word-synced, Press Start 2P, yellow on the spoken word (drawn outside the camera) ----------
  const CAPS = (() => { const out = []; PH.forEach((p) => { const ws = p.words, tx = p.text.replace(/[^A-Za-z0-9'\- ]/g, ' ').split(/\s+/).filter(Boolean);
      const n = Math.min(tx.length, ws.length); let i = 0; while (i < n) { let len = 1; while (len < 3 && i + len < n && tx.slice(i, i + len + 1).join(' ').length <= 15) len++; const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  function captions(ctx, Wd, t) {
    if (t < 1.4) return; // the hook text owns the first 1.4 s
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.25); if (!c || Object.values(CUT).some((x) => c.s < x - 0.1 && t >= x - 0.08)) return;
    const size = 72, y = 1535; ctx.save(); ctx.font = size + 'px "Press Start 2P"'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 34, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (Wd - 100) / total);
    const k = 0.85 + 0.15 * H.ease.back(H.clamp((t - c.s + 0.05) / 0.17));
    ctx.translate(Wd / 2, y); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const onw = t >= c.grp[i][1] - 0.04; const cur = onw && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.lineJoin = 'miter'; ctx.lineWidth = 20; ctx.strokeStyle = '#1a1020'; ctx.strokeText(s, x, 0); ctx.fillStyle = '#1a1020'; ctx.fillText(s, x + 6, 6); ctx.fillStyle = cur ? '#ffe600' : '#fbf6ee'; ctx.globalAlpha = onw ? 1 : 0.55; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  const CUT = { side: 2.91, kid: 5.27, lock: 7.56, saw: 11.41, leave: 12.75, jaw: 15.81, bite: 20.96, days: 22.86, lab: 25.56, scan: 29.31, xray: 32.21, end: 35.21 };
  const P = {
    w0: C('#e6bc62'), w1: C('#a8944a'), w2: C('#5c6a38'), w3: C('#2e3c2c'), shaft: C('#f6dc98'), root: C('#5a3e28'), rootD: C('#3c2818'), rootL: C('#7e5a3a'), sand: C('#8a6c42'), sandD: C('#5e4a30'),
    st: C('#6a8298'), stD: C('#42586c'), stL: C('#a4b8c4'), stDD: C('#2c3c4c'), rust: C('#d0562c'), rustD: C('#9a3a20'), rustL: C('#f08a4c'),
    iris: C('#e8a030'), gum: C('#d87878'), gumD: C('#a84c54'), gumL: C('#f0a49c'), hole: C('#4a1a22'), holeD: C('#320f18'), sock: C('#7a2c38'),
    iv: C('#fbf2d8'), ivD: C('#d4c49c'), ivDD: C('#a8966c'), old: C('#c8bc98'), oldD: C('#948662'),
    skin: C('#e0a070'), skinD: C('#b87848'), skin2: C('#8a5638'), skin2D: C('#643a24'), hair: C('#3a2418'), hair2: C('#22181a'), tile: C('#a8cfc4'), tileD: C('#86b4a8'), shirt: C('#e0a83c'), shirtD: C('#b07c24'), shirt2: C('#4a7a9a'), shirt2D: C('#345a76'),
    bone: C('#ecdcb4'), boneD: C('#cdb88a'), log: C('#a87444'), logD: C('#7a5030'), logL: C('#d0a068'), metal: C('#b4bcc4'), metalD: C('#7c8690'),
    coat: C('#f0ece0'), coatD: C('#c8c4b8'), jar: C('#e0c878'), jarD: C('#b89a50'), xr: C('#26323e'), xr2: C('#33424f'), xl: C('#c8d4da'), xlD: C('#8496a2'),
  };
  // ---------- backdrops ----------
  const river = (pan = 0, deep = 0) => {
    const cols = [P.w0, P.w1, P.w2, P.w3], at = (v) => { v = H.clamp(v, 0, 2.999); const i = Math.floor(v); return [cols[i], cols[i + 1], v - i]; };
    for (let y = 0; y < LH; y++) { const [a, b, k] = at(deep + y / LH * (3 - deep)); const q = Math.floor(k * 5) / 5, c1 = mixc(a, b, q), c2 = mixc(a, b, q + 0.2), fr = H.smooth(0.4, 1, k * 5 % 1); for (let x = 0; x < LW; x++) dput(x, y, c1, c2, fr); }
    for (let y = 0; y < 330; y++) for (let x = 0; x < LW; x++) { const v = ((x - y * 0.35 + T * 7 + 400) % 92); if (v < 20 && 0.42 * (1 - y / 330) > bay(x, y)) put(x, y, P.shaft); }
    // flooded-forest roots, two parallax layers
    [[18, 9, 0.5], [250, 12, 0.6], [70, 5, 0.25], [205, 5, 0.25]].forEach(([bx, r, f], i) => { const pts = []; for (let y = 0; y <= LH; y += 16) pts.push([bx - pan * f + Math.sin(y * 0.02 + i * 2) * 12, y]); for (let k = 0; k + 1 < pts.length; k++) for (let j = 0; j < 16; j += 2) { const u = j / 16, x = H.lerp(pts[k][0], pts[k + 1][0], u), y = pts[k][1] + j; if (i < 2) { rect(x - r - 1, y, 2 * r + 2, 2, ink); rect(x - r, y, 2 * r, 2, P.root); rect(x - r + 2, y, 2, 2, P.rootL); rect(x + r - 4, y, 4, 2, P.rootD); } else rect(x - r, y, 2 * r, 2, mixc(P.w2, P.root, 0.45)); } });
    for (let x = 0; x < LW; x++) { const h = 430 + Math.sin((x + pan) * 0.06) * 6; for (let y = Math.round(h); y < LH; y++) dput(x, y, P.sand, P.sandD, (y - h) / 40); }
    for (let i = 0; i < 16; i++) { const r = H.rng(i + 7), x = (r() * 300 + T * (6 + r() * 10)) % 300 - 15, y = r() * 420 + Math.sin(T * 1.2 + i) * 6; ell(x, y, 4, 2, i % 3 ? P.rustD : P.sand); }
  };
  const bubbles = (x, n, seed, sp = 60) => { for (let i = 0; i < n; i++) { const r = H.rng(seed + i), y = 420 - ((T * sp * (0.7 + r() * 0.6) + r() * 420) % 420), xx = x + r.range(-18, 18) + Math.sin(T * 4 + i) * 3, R = r.int(2, 4); disc(xx, y, R + 1, ink); disc(xx, y, R, C('#e8dcb0')); put(xx - 1, y - 1, white); } };
  const tri = (x0, y0, x1, y1, ax, ay, c, cd, o = 1.4) => { poly(grow([[x0, y0], [x1, y1], [ax, ay]], (x0 + x1 + ax) / 3, (y0 + y1 + ay) / 3, o + 0.8), ink); poly([[x0, y0], [x1, y1], [ax, ay]], c); poly([[H.lerp(x0, x1, 0.62), H.lerp(y0, y1, 0.62)], [x1, y1], [ax, ay]], cd); };
  // ---------- piranha, head-on ----------
  // o: open 0..1, up/dn: fn(side -1|1) => tooth size 0..1, fall: fn(side, row) => y offset of that block, wink, look, x: x-ray palette, spare: 0..1
  const pface = (cx, cy, s, o = {}) => {
    const op = o.open == null ? 0.75 : o.open, X = o.x, sz = o.size || (() => 1), fall = o.fall || (() => 0), breathe = 1 + Math.sin(T * 2.6) * 0.012;
    const rx = 96 * s * breathe, ry = 122 * s, my = cy + 42 * s, mw = 78 * s;
    // fins
    const fl = Math.sin(T * 6) * 8 * s;
    if (!X) {
      poly(grow([[cx - 26 * s, cy - 108 * s], [cx, cy - 152 * s], [cx + 26 * s, cy - 108 * s]], cx, cy - 120 * s, 3), ink); poly([[cx - 26 * s, cy - 108 * s], [cx, cy - 152 * s], [cx + 26 * s, cy - 108 * s]], P.stD); for (let k = -1; k <= 1; k++) line(cx, cy - 148 * s, cx + k * 14 * s, cy - 108 * s, P.stDD);
      [-1, 1].forEach((d) => { const q = [[cx + d * 84 * s, cy + 20 * s], [cx + d * 134 * s, cy + (4 * s + fl)], [cx + d * 126 * s, cy + 50 * s + fl], [cx + d * 80 * s, cy + 56 * s]]; poly(grow(q, cx + d * 105 * s, cy + 30 * s, 2), ink); poly(q, P.rust); line(q[0][0], q[0][1] + 8, q[1][0], q[1][1] + 8, P.rustD, 2); line(q[0][0], q[0][1] + 20 * s, q[2][0], q[2][1] - 8, P.rustD, 2); });
    }
    ell(cx, cy, rx + 2, ry + 2, ink);
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++) { const ny = (y - cy) / ry, hw = rx * Math.sqrt(Math.max(0, 1 - ny * ny)); for (let x = Math.ceil(cx - hw); x < cx + hw; x++) { const nx = (x - cx) / rx;
      if (X) { const e = nx * nx + ny * ny; dput(x, y, P.xr2, P.xlD, H.clamp((e - 0.55) * 1.2)); continue; }
      let v = ny * 1.0 + nx * nx * 0.25; // back -> flank -> belly
      if (v < -0.55) dput(x, y, P.stDD, P.stD, (v + 1.1) * 1.8); else if (v < -0.05) dput(x, y, P.stD, P.st, (v + 0.55) * 2); else if (v < 0.22) dput(x, y, P.st, P.rustL, (v + 0.0) * 4.2); else if (v < 0.62) dput(x, y, P.rustL, P.rust, (v - 0.2) * 3.5); else dput(x, y, P.rust, P.rustD, (v - 0.62) * 2.6);
    } }
    if (!X) { for (let i = 0; i < 46; i++) { const r = H.rng(i + 60), a = r() * TAU, q = 0.35 + r() * 0.6, x = cx + Math.cos(a) * rx * q * 0.95, y = cy - 30 * s + Math.sin(a) * ry * q * 0.65; if (y < cy + 2 * s && Math.hypot((x - cx) / rx, (y - cy) / ry) < 0.93) { rect(x, y, Math.max(2, 2.4 * s), Math.max(1, 1.6 * s), i % 3 ? P.stL : P.stDD); } } }
    // eyes
    [-1, 1].forEach((d) => { const ex = cx + d * 56 * s, ey = cy - 36 * s, R = 23 * s, wink = o.wink && d === -1;
      if (X) { disc(ex, ey, R, P.xlD); disc(ex, ey, R - 4, P.xr); return; }
      if (wink || blinkAt(0.4)) { line(ex - R, ey + 2, ex, ey + 7 * s, ink, 4); line(ex, ey + 7 * s, ex + R, ey + 2, ink, 4); }
      else { disc(ex, ey, R + 2, ink); disc(ex, ey, R, P.iris); disc(ex, ey, R - 4 * s, C('#f4c860')); disc(ex + (o.look || 0) * 6 * s, ey + (o.lookY || 0) * 6 * s, R * 0.52, ink); disc(ex - 5 * s + (o.look || 0) * 6 * s, ey - 6 * s, 3.4 * s, white); }
      const br = (o.sad ? -1 : 1) * 9 * s; line(ex - d * 26 * s, ey - 20 * s + br * 0.9, ex + d * 26 * s, ey - 24 * s - br * 0.7, ink, Math.max(3, Math.round(8 * s))); });
    if (!X) [-1, 1].forEach((d) => { ell(cx + d * 9 * s, cy - 14 * s, 3.4 * s, 2.4 * s, ink); });
    // mouth
    const up = (u) => my - (op * 26 + 4) * s * (1 - u * u) - 13 * s * u * u, dn = (u) => my + (op * 50 + 4) * s * (1 - u * u * u * u) * 0.98 - 13 * s * u * u;
    const n = 26, U = [], D = []; for (let i = 0; i <= n; i++) { const u = -1 + 2 * i / n; U.push([cx + u * mw, up(u)]); D.push([cx + u * mw, dn(u)]); }
    const lens = U.concat(D.slice().reverse()); poly(grow(lens, cx, my + 8 * s, 11 * s), ink); poly(grow(lens, cx, my + 8 * s, 9 * s), X ? P.xlD : P.gumD); poly(grow(lens, cx, my + 8 * s, 6 * s), X ? P.xl : P.gum); poly(lens, X ? P.xr : P.hole);
    if (!X) { const ty = my + (op * 34) * s; CY0 = 0; ell(cx, ty + 8 * s, 34 * s, 13 * s, P.sock); }
    // teeth: 5 per side and row; wide triangles that touch each other (a saw)
    const N = 5;
    [0, 1].forEach((row) => [-1, 1].forEach((side) => { const k = sz(side, row), fy = fall(side, row);
      for (let i = 0; i < N; i++) { const u0 = side * (0.02 + i / N * 0.9), u1 = side * (0.02 + (i + 1) / N * 0.9), uc = (u0 + u1) / 2, f = row ? dn : up, dir = row ? -1 : 1;
        const hgt = (row ? 33 : 27) * s * (1 - 0.5 * Math.abs(uc)) * Math.min(1, op * 1.5 + 0.2) * k; const x0 = cx + u0 * mw, x1 = cx + u1 * mw;
        if (k < 0.98 && !X) { ell((x0 + x1) / 2, f(uc) - dir * 3 * s, 4.5 * s, 2.6 * s, P.sock); }
        if (k > 0.05) { const jig = fy ? Math.sin(i * 3 + T * 9) * 2 : 0; tri(Math.min(x0, x1), f(x0 < x1 ? u0 : u1) - dir * 2 + fy, Math.max(x0, x1), f(x0 < x1 ? u1 : u0) - dir * 2 + fy, (x0 + x1) / 2 + jig, f(uc) + dir * hgt + fy, X ? P.xl : P.iv, X ? P.xlD : P.ivD, 1); }
        if (o.spare && side === 1) { const q = H.ease.back(H.clamp(o.spare * 1.8 - i * 0.16)); if (q > 0.05) { const b = f(uc) - dir * 14 * s, gl = Math.floor(T * 6 + i) % 4 === 0; tri(Math.min(x0, x1) + 1, b - dir * 10 * s, Math.max(x0, x1) - 1, b - dir * 10 * s, (x0 + x1) / 2, b + dir * 14 * s * q, gl ? C('#ffe8a0') : C('#f4b840'), C('#c88828'), 1); } }
      } }));
  };
  // ---------- piranha, side view (head to the right) ----------
  const pside = (cx, cy, s, jaw = 0, X = false) => {
    const tw = Math.sin(T * 7) * 8 * s, c = (n, x) => (X ? x : n);
    const pl = (q, col) => { const mx = q.reduce((a, p) => a + p[0], 0) / q.length, m2 = q.reduce((a, p) => a + p[1], 0) / q.length; poly(grow(q, mx, m2, 2), ink); poly(q, col); };
    pl([[cx - 78 * s, cy - 4 * s], [cx - 122 * s, cy - 40 * s + tw], [cx - 108 * s, cy + tw * 0.6], [cx - 122 * s, cy + 40 * s + tw], [cx - 78 * s, cy + 10 * s]], c(P.stD, P.xlD));
    pl([[cx - 30 * s, cy - 52 * s], [cx - 34 * s, cy - 86 * s], [cx + 10 * s, cy - 58 * s]], c(P.stD, P.xlD));
    pl([[cx - 46 * s, cy + 44 * s], [cx - 60 * s, cy + 78 * s], [cx - 4 * s, cy + 56 * s]], c(P.rust, P.xlD));
    ell(cx, cy, 88 * s + 2, 60 * s + 2, ink);
    for (let y = Math.floor(cy - 60 * s); y <= cy + 60 * s; y++) { const ny = (y - cy) / (60 * s), hw = 88 * s * Math.sqrt(Math.max(0, 1 - ny * ny)); for (let x = Math.ceil(cx - hw); x < cx + hw; x++) { if (X) { put(x, y, P.xr2); continue; } if (ny < -0.45) dput(x, y, P.stDD, P.stD, (ny + 1) * 1.7); else if (ny < 0.1) dput(x, y, P.stD, P.st, (ny + 0.45) * 1.8); else if (ny < 0.4) dput(x, y, P.st, P.rustL, (ny - 0.1) * 3.4); else dput(x, y, P.rustL, P.rust, (ny - 0.4) * 2.4); } }
    if (X) { line(cx - 80 * s, cy, cx + 30 * s, cy - 8 * s, P.xl, 3); for (let i = 0; i < 9; i++) { const x = cx - 66 * s + i * 11 * s; line(x, cy - 2, x - 8 * s, cy - 34 * s, P.xlD, 2); line(x, cy + 2, x - 8 * s, cy + 36 * s, P.xl, 2); } disc(cx + 48 * s, cy - 4 * s, 30 * s, P.xlD); }
    else for (let i = 0; i < 30; i++) { const r = H.rng(i + 160), x = cx + r.range(-66, 34) * s, y = cy + r.range(-36, 10) * s; rect(x, y, 3 * s, 2 * s, i % 3 ? P.stL : P.stDD); }
    // mouth wedge at the blunt front, underbite jaw swings
    const j = jaw * 26 * s, hx = cx + 40 * s, hy = cy + 12 * s;
    poly([[hx, hy], [cx + 94 * s, cy + 2 * s], [cx + 96 * s, cy + 18 * s + j]], c(P.hole, P.xr));
    const low = [[hx - 6 * s, hy + 4 * s], [cx + 94 * s, cy + 14 * s + j], [cx + 92 * s, cy + 30 * s + j], [cx + 52 * s, cy + 46 * s + j * 0.4]]; pl(low, c(P.rust, P.xlD));
    for (let i = 0; i < 4; i++) { const u0 = 0.3 + i * 0.18, u1 = u0 + 0.18, L = (u, a, b) => [H.lerp(a[0], b[0], u), H.lerp(a[1], b[1], u)]; const a = L(u0, [hx, hy], [cx + 94 * s, cy + 2 * s]), b = L(u1, [hx, hy], [cx + 94 * s, cy + 2 * s]); tri(a[0], a[1], b[0], b[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 12 * s, c(P.iv, white), c(P.ivD, P.xl), 0.4); const p = L(u0, [hx, hy + 3 * s], [cx + 94 * s, cy + 14 * s + j]), q = L(u1, [hx, hy + 3 * s], [cx + 94 * s, cy + 14 * s + j]); tri(p[0], p[1], q[0], q[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2 - 12 * s, c(P.iv, white), c(P.ivD, P.xl), 0.4); }
    const ex = cx + 46 * s, ey = cy - 20 * s; if (X) { disc(ex, ey, 11 * s, P.xr); } else if (blinkAt(1.2)) line(ex - 12 * s, ey, ex + 12 * s, ey, ink, 3); else { disc(ex, ey, 14 * s + 1, ink); disc(ex, ey, 14 * s, P.iris); disc(ex + 2 * s, ey, 7 * s, ink); disc(ex - 1 * s, ey - 4 * s, 2.4 * s, white); }
    if (!X) line(ex - 14 * s, ey - 17 * s, ex + 18 * s, ey - 9 * s, ink, Math.max(2, Math.round(5 * s)));
  };
  // ---------- kids ----------
  const kid = (cx, cy, s, o = {}) => { const sk = o.b ? P.skin2 : P.skin, sd = o.b ? P.skin2D : P.skinD, hr = o.b ? P.hair2 : P.hair, sh = o.b ? P.shirt2 : P.shirt, shD = o.b ? P.shirt2D : P.shirtD, bob = Math.round(Math.sin(T * 3 + (o.b ? 1 : 0)) * 2);
    cy += bob;
    outE(cx, cy + 190 * s, 120 * s, 84 * s, sh, shD, 0.1); rect(cx - 24 * s, cy + 88 * s, 48 * s, 34 * s, sd);
    if (o.b) { for (let i = 0; i < 9; i++) { const a = Math.PI + i / 8 * Math.PI; outE(cx + Math.cos(a) * 84 * s, cy - 38 * s + Math.sin(a) * 72 * s, 30 * s, 30 * s, hr); } } else outE(cx, cy - 30 * s, 98 * s, 88 * s, hr);
    [-1, 1].forEach((d) => outE(cx + d * 90 * s, cy + 4 * s, 15 * s, 20 * s, sk, sd));
    outE(cx, cy, 88 * s, 102 * s, sk, sd, 0.55);
    if (!o.b) { for (let i = 0; i < 6; i++) poly([[cx - 80 * s + i * 27 * s, cy - 66 * s], [cx - 50 * s + i * 27 * s, cy - 78 * s], [cx - 72 * s + i * 27 * s, cy - 46 * s]], hr); ell(cx, cy - 84 * s, 70 * s, 24 * s, hr); } else ell(cx, cy - 88 * s, 62 * s, 20 * s, hr);
    [-1, 1].forEach((d) => { eye(cx + d * 34 * s, cy - 14 * s, 13 * s, (o.look || 0) * 4 * s, blinkAt(o.b ? 2 : 0.7)); line(cx + d * 20 * s, cy - (34 + (o.shock || 0) * 6) * s, cx + d * 48 * s, cy - (35 + (o.shock || 0) * 4) * s, hr, Math.max(2, Math.round(5 * s))); ell(cx + d * 56 * s, cy + 26 * s, 12 * s, 7 * s, o.b ? C('#a0603e') : C('#e88a68')); });
    ell(cx, cy + 12 * s, 8 * s, 6 * s, sd);
    // grin: half-disc with 4 teeth per side
    const gw = 52 * s, gy = cy + 34 * s, gh = 40 * s; for (let y = -2; y <= gh + 2; y++) { const w = gw * Math.sqrt(Math.max(0, 1 - (y / gh) ** 2)) + 2; rect(cx - w, gy + y, 2 * w, 1, ink); } for (let y = 0; y < gh; y++) { const w = gw * Math.sqrt(1 - (y / gh) ** 2); rect(cx - w, gy + y, 2 * w, 1, P.hole); } ell(cx, gy + gh * 0.8, 24 * s, 8 * s, P.gum);
    rect(cx - gw + 2, gy, 2 * gw - 4, 4 * s, P.gum);
    const tw2 = (2 * gw - 8 * s) / 8; for (let i = 0; i < 8; i++) { if (o.gone && o.gone(i)) continue; const x = cx - gw + 4 * s + i * tw2, h = (i === 0 || i === 7 ? 12 : 18) * s; rect(x, gy + 2 * s, tw2, h + 1, ink); rect(x + 1, gy + 2 * s, tw2 - 1.5, h, white); rect(x + 1, gy + 2 * s + h - 3 * s, tw2 - 1.5, 3 * s, P.ivD); }
    return { x: (i) => cx - gw + 4 * s + (i + 0.5) * tw2, y: gy + 12 * s };
  };
  const flatTooth = (x, y, r) => { outE(x, y, 9 * r, 8 * r, white, P.ivD, 0.4); rect(x - 7 * r, y + 4 * r, 4 * r, 8 * r, white); rect(x + 3 * r, y + 4 * r, 4 * r, 8 * r, white); };
  // a tooth character: apex up at (x, y = base)
  const toothy = (x, y, w, h, o = {}) => { const lean = o.lean || 0, c = o.old ? P.old : P.iv, cd = o.old ? P.oldD : P.ivD;
    if (o.legs) [-1, 1].forEach((d) => { const ph = Math.sin(T * 16 + d * 1.57 + x) * (o.walk ? 6 : 0); line(x + d * w * 0.2, y, x + d * w * 0.2 + ph, y + 14, ink, 4); rect(x + d * w * 0.2 + ph - 4, y + 12, 10, 4, ink); });
    tri(x - w / 2, y, x + w / 2, y, x + lean, y - h, c, cd, 2);
    if (o.peg) { disc(x + w / 2, y - 12, 7, ink); disc(x + w / 2, y - 12, 5, c); }
    if (o.face) { const ey = y - h * 0.34, lk = o.look || 0, bl = blinkAt(x * 0.01), r = o.er || 5; eye(x - r - 2 + lean * 0.3, ey, r, lk, bl); eye(x + r + 2 + lean * 0.3, ey, r, lk, bl); if (o.mad) { line(x - r * 2 - 3, ey - r - 3, x - 2, ey - r + 1, ink, 3); line(x + r * 2 + 3, ey - r - 3, x + 2, ey - r + 1, ink, 3); } if (o.mouth === 'o') disc(x, ey + r + 6, 3, ink); else line(x - 5, ey + r + 5, x + 5, ey + r + 5, ink, 2); } };
  const suitcase = (x, y, c = P.rust) => { rect(x - 4, y - 20, 8, 5, ink); rect(x - 11, y - 16, 22, 16, ink); rect(x - 10, y - 15, 20, 14, c); rect(x - 10, y - 9, 20, 2, P.ivD); };

  // S1: finished half-toothed piranha, head-on, hook text
  const sceneHook = () => {
    river(T * 10, 0.1); bubbles(230, 5, 11); bubbles(36, 4, 31);
    const sw = Math.sin(T * 3) * 4, chew = 0.78 + 0.14 * Math.sin(T * 5.2);
    pface(135 + sw, 226 + Math.sin(T * 2.2) * 4, 1.12, { open: chew, size: (d) => (d === 1 ? 0 : 1), wink: T > wd(0, 'teeth') - 0.05 && T < 2.9, look: T < 1 ? 0 : 0.8, lookY: 0.5, sad: T < wd(0, 'teeth') - 0.05 });
    // the lost ones tumble down on the right
    for (let i = 0; i < 6; i++) { const f = (T * 0.55 + i / 6 + 0.12) % 1, x = 176 + (i * 37 % 60) + Math.sin(T * 4 + i) * 5, y = 285 + f * 170, d = i % 2 ? 1 : -1; tri(x - 9, y, x + 9, y + 3 * d, x + Math.sin(T * 5 + i) * 8, y + 20 * d, P.iv, P.ivD, 1); }
    if (T < 1.6) { ctext('HALF A', 135, 38, white, ink, 32, ink); ctext('SMILE?', 135, 74, gold, ink, 32, ink); }
  };
  // S2: mouth macro, blocks drop on the words
  const sceneSide = () => {
    river(60, 1.1);
    const fl = (t0) => (T < t0 - 0.05 ? 0 : 900 * (T - t0 + 0.05) ** 2 + 14), top = fl(wd(1, 'top')), bot = fl(wd(1, 'bottom'));
    const sh = on(wd(1, 'side')) && T < wd(1, 'bottom') + 0.1 ? Math.round(Math.sin(T * 60) * 2) : 0;
    pface(118 + sh, 148 + Math.sin(T * 3) * 3, 1.72, { open: 1, size: (d, r) => (d === 1 && (r ? bot : top) > 300 ? 0 : 1), fall: (d, r) => (d === 1 ? (r ? bot : top) : 0), look: 0.9, lookY: 0.9, sad: true });
    if (on(wd(1, 'whole')) && T < wd(1, 'gone')) { const a = Math.floor(T * 8) % 2 ? gold : white; [[122, 178, 254, 178], [254, 178, 254, 318], [254, 318, 122, 318], [122, 318, 122, 178]].forEach(([a0, b0, c0, d0]) => line(a0, b0, c0, d0, a, 3)); }
    if (on(wd(1, 'gone'))) { const k = T - wd(1, 'gone'); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r = 20 + k * 130; disc(190 + Math.cos(a) * r, 240 + Math.sin(a) * r * 0.7, Math.max(0, 7 - k * 14), white); } }
  };
  // S3: a kid loses one tooth
  const sceneKid = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) put(x, y, ((x + T * 5 | 0) % 34 < 2 || (y % 34) < 2) ? P.tileD : P.tile);
    const t0 = wd(2, 'tooth'), gone = on(t0), k = kid(135, 190, 1.22, { gone: (i) => i === 4 && gone, shock: gone ? 1 : 0, look: gone ? 0.6 : 0 });
    if (gone) { const d = T - t0 + 0.1, x = k.x(4) + d * 60, y = k.y - d * 230 + d * d * 420; if (y < 520) flatTooth(x, y, 1.6); }
    if (on(wd(2, 'one'))) popText('1 GAP', 135, 40, wd(2, 'one'), gold, 32);
  };
  // S4: peg-and-socket macro: three teeth slide and lock
  const sceneLock = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, C('#3c5464'), C('#2c4050'), y / LH + 0.25 * Math.sin((x + y) * 0.04 + T));
    const k = H.ease.in(H.clamp((T - CUT.lock) / (wd(3, 'lock') - CUT.lock))), shut = on(wd(3, 'lock')), gap = shut ? 0 : 12 + 16 * (1 - k) + Math.sin(T * 8) * 1.5, rk = shut ? Math.round(Math.sin(T * 5) * 3) : 0;
    const piece = (cx, c, cd) => { const w = 92, y0 = 250, b = 338; // blade + block, peg right, socket left
      poly([[cx - w / 2 - 2, y0 + 2], [cx + w / 2 + 2, y0 + 2], [cx + 2, 92]], ink); rect(cx - w / 2 - 2, y0, w + 4, b - y0 + 2, ink);
      poly([[cx - w / 2 + 1, y0], [cx + w / 2 - 1, y0], [cx, 99]], c); rect(cx - w / 2, y0, w, b - y0, c); poly([[cx + w * 0.16, y0], [cx + w / 2 - 1, y0], [cx, 99]], cd); rect(cx + w * 0.16, y0, w * 0.34, b - y0, cd); line(cx - 20, 225, cx - 5, 150, white, 4);
      rect(cx - 30, b - 9, 60, 4, cd); };
    const sock = (cx) => { disc(cx - 46 + 11, 294, 18, ink); disc(cx - 46 + 11, 294, 16, C('#2c4050')); rect(cx - 49, 284, 10, 20, C('#2c4050')); }, peg = (cx, c) => { disc(cx + 46 + 11, 294, 16, ink); disc(cx + 46 + 11, 294, 14, c); rect(cx + 42, 285, 8, 18, c); };
    const xs = [-2, -1, 0, 1, 2].map((i) => 135 + rk + i * (94 + gap)), cl = [[P.iv, P.ivD], [C('#f0dcb0'), C('#c8ac78')]];
    for (let y = 338; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, P.gum, P.gumD, (y - 338) / 90); rect(0, 336, LW, 3, ink);
    xs.forEach((x, i) => piece(x, ...cl[i % 2])); xs.forEach((x) => sock(x)); xs.forEach((x, i) => peg(x, cl[i % 2][0]));
    if (shut) { const a = T - wd(3, 'lock'); if (a < 0.4) for (let i = 0; i < 10; i++) { const an = i / 10 * TAU; line(88 + Math.cos(an) * (24 + a * 60), 294 + Math.sin(an) * (24 + a * 60), 88 + Math.cos(an) * (32 + a * 80), 294 + Math.sin(an) * (32 + a * 80), gold, 3); } popText('LOCKED', 135, 46, wd(3, 'lock'), gold, 32); }
    if (on(wd(3, 'puzzle'))) { sparkle(95, 280, 0); sparkle(190, 282, 2); sparkle(140, 120, 1); }
  };
  // S5: the tooth row as a hand saw through a log
  const sceneSaw = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, C('#d8b880'), C('#c09c64'), ((x >> 5) % 2 ? 0.2 : 0.6));
    for (let x = 0; x < LW; x += 32) rect(x, 0, 2, LH, C('#8a6a40'));
    const ph = Math.sin((T - CUT.saw) * 18) * 24, dep = H.clamp((T - CUT.saw) / 1.3) * 60;
    rect(0, 236, LW, 132, ink); for (let y = 238; y < 366; y++) for (let x = 0; x < LW; x++) dput(x, y, P.logL, P.logD, (y - 238) / 110 + 0.12 * Math.sin(x * 0.07 + y * 0.4)); for (let i = 0; i < 7; i++) line(i * 44 - 10, 262 + (i % 3) * 30, i * 44 + 22, 264 + (i % 3) * 30, P.logD, 2);
    const y0 = 168 + dep, sb = Math.max(0, y0 + 50 - 238); rect(22, 236, 206, sb + 4, ink); rect(24, 236, 202, sb, P.hole);
    rect(-60 + ph, y0 - 62, 290, 66, ink); rect(-58 + ph, y0 - 60, 286, 62, P.gum); rect(-58 + ph, y0 - 60, 286, 8, P.gumL); rect(-58 + ph, y0 - 10, 286, 10, P.gumD);
    for (let i = 0; i < 7; i++) { const x = -50 + ph + i * 40; tri(x, y0, x + 40, y0, x + 20, y0 + 52, i % 2 ? P.iv : C('#f0dcb0'), P.ivD, 1.5); }
    // wooden grip + hand end
    outE(228 + ph, y0 - 34, 34, 46, P.rust, P.rustD, 0.2); disc(230 + ph, y0 - 34, 16, ink); disc(230 + ph, y0 - 34, 14, C('#c09c64'));
    for (let i = 0; i < 22; i++) { const r = H.rng(i + 500), f = (T * 2.2 + r()) % 1, d = r() < 0.5 ? -1 : 1; rect(135 + d * f * r.range(20, 110), 240 - Math.sin(f * 3) * r.range(20, 70) + f * 50, 4, 4, i % 2 ? P.logL : C('#f4dca8')); }
  };
  // S6: one tooth packs its bag; the row is linked, so everybody goes
  const sceneLeave = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, C('#6a2a34'), C('#3e1620'), 0.15 + y / 420 + 0.1 * Math.sin(x * 0.05 + T));
    for (let i = 0; i < 4; i++) outE(30 + i * 72, 10, 44, 40, P.gumD, P.sock, 0.1);
    for (let x = 0; x < LW; x++) { const h = 326 + Math.sin(x * 0.05) * 5; rect(x, h - 2, 1, 3, ink); for (let y = Math.round(h); y < LH; y++) dput(x, y, P.gum, P.gumD, (y - h) / 80); }
    const go = on(wd(5, 'whole')), t1 = T - wd(5, 'whole') + 0.1, pull = !go && T > wd(5, 'tooth') ? Math.max(0, Math.sin((T - wd(5, 'tooth')) * 9)) * 16 : 0, W1 = 66;
    for (let i = 0; i < 5; i++) { const mid = i === 2, hop = go ? Math.abs(Math.sin(T * 11 + i)) * 12 : 0, x = 5 + i * W1 + (go ? t1 * t1 * 130 + t1 * 40 : 0) + (mid ? pull : pull * 0.35), y = 318 - hop - (mid && !go ? Math.abs(Math.sin(T * 9)) * 6 : 0);
      if (go || mid) suitcase(x + 22, y + 22, [P.st, P.shirt, P.rust, P.shirt2, P.stD][i]);
      toothy(x, y, W1 - 4, mid ? 190 : 168, { legs: true, walk: go || mid, face: true, er: 9, mad: !mid && !go, look: mid || go ? 3 : (i < 2 ? 3 : -3), lean: go ? 12 : mid ? pull * 0.5 : 0, mouth: mid && !go ? 'o' : '-' });
      if (i < 4) { disc(x + W1 / 2 + pull * 0.2, y - 10, 8, ink); disc(x + W1 / 2 + pull * 0.2, y - 10, 6, gold); } }
    if (!go && on(wd(5, 'cant'))) popText('NOPE', 135, 58, wd(5, 'cant'), white, 32);
    if (go) popText('BYE!', 135, 58, wd(5, 'whole'), gold, 32);
  };
  // S7: jaw cutaway: the next set waits in the bone, then wears the old teeth as hats
  const sceneJaw = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, P.w1, P.w2, y / 260 + 0.1 * Math.sin(x * 0.06 + T * 2));
    const tw = wd(7, 'wearing'), k = H.ease.back(H.clamp((T - tw + 0.15) / 0.35)), wake = on(wd(6, 'hiding')), pan = Math.sin(T * 0.9) * 8;
    const gy = H.lerp(186, 300, H.clamp(k)); // gum line sinks to show the pair
    rect(0, gy - 2, LW, 3, ink); for (let y = Math.round(gy); y < LH; y++) for (let x = 0; x < LW; x++) { const d = y - gy; if (d < 26) dput(x, y, P.gum, P.gumD, d / 30); else if (d < 29) put(x, y, ink); else { const cav = ((x + pan + 400) % 8 < 2 && (y % 9) < 3); put(x, y, cav ? P.boneD : P.bone); } }
    const W1 = 78; if (k < 0.6) { const y0 = gy + 44; for (let x = 0; x < LW; x++) { rect(x, y0, 1, 104, ink); rect(x, y0 + 3, 1, 98, P.hole); } }
    for (let i = -1; i < 4; i++) { const x = 18 + i * W1 + pan, up = Math.sin(T * 3 + i) * 2, ny = H.lerp(gy + 142, 322, H.clamp(k));
      const peek = wake ? 0 : 14; toothy(x, ny + peek + up, W1 - 14, H.lerp(86, 150, H.clamp(k)), { face: wake, er: H.lerp(8, 11, H.clamp(k)), look: Math.round(Math.sin(T * 2.4) * 3), mouth: '-' });
      const tip = on(wd(7, 'hats')) ? Math.sin(Math.min(1, (T - wd(7, 'hats') + 0.1) / 0.45) * Math.PI) * 26 : 0, hy = k > 0.1 ? H.lerp(gy + 4, 236, H.clamp(k)) - tip + up : gy + 4, hh = H.lerp(112, 108, k);
      // old tooth: hollow base, so it sits like a cone hat (brim line)
      toothy(x + tip * 0.3, hy, W1 - 4, hh, { old: true }); if (k > 0.5) { rect(x - 41 + tip * 0.3, hy - 3, 82, 9, ink); rect(x - 39 + tip * 0.3, hy - 1, 78, 5, P.oldD); } else for (let q = 0; q < 2; q++) line(x - 8 + q * 12, hy - 40 - q * 14, x - 4 + q * 12, hy - 28 - q * 14, P.oldD, 2); }
    if (k < 0.5) tag('OLD SET', 135, 42, CUT.jaw + 0.15, white, 16);
  };
  // S8: side view, still chomping
  const sceneBite = () => {
    river(140 + T * 26, 0.4); bubbles(230, 5, 71, 90);
    const a = (T - CUT.bite), ch = Math.abs(Math.sin(a * 8.5)), n = Math.floor(a * 8.5 / Math.PI + 0.5);
    const fx = 226, fy = 226; // palm fruit with bites eaten from the left
    outE(fx, fy, 54, 60, C('#7a9a3c'), C('#4e6c28'), 0.2); ell(fx + 4, fy + 2, 38, 44, C('#f0c468')); for (let i = 0; i < 7; i++) { const r = H.rng(i + 5); ell(fx + r.range(-18, 26), fy + r.range(-28, 28), 4, 5, C('#6a4424')); }
    line(fx + 4, fy - 60, fx + 10, fy - 84, P.root, 5);
    for (let b = 0; b <= Math.min(4, n); b++) disc(fx - 56 + b * 9, fy + (b % 2 ? 14 : -10), 24, P.w2);
    pside(98 + n * 5 + ch * 5, 214 + Math.sin(T * 4) * 3, 1.16, ch);
    for (let i = 0; i < 12; i++) { const r = H.rng(i + 900 + n * 13), f = (a * 8.5 / Math.PI + 0.5) % 1; rect(196 + r.range(-10, 50) * f, 226 + r.range(-70, 80) * f, 5, 5, i % 2 ? C('#f0c468') : C('#7a9a3c')); }
    tag('STILL WORKS', 135, 46, wd(8, 'other'), white, 16);
  };
  // S9: day counter, the empty side grows back
  const sceneDays = () => {
    river(40 + T * 8, 0.3); bubbles(28, 4, 41);
    const t0 = wd(9, 'five') - 0.1, g = H.clamp((T - t0) / (wd(9, 'brandnew') - t0 - 0.1)), day = Math.max(1, Math.min(5, Math.ceil(g * 5))), done = on(wd(9, 'brandnew')), chomp = done ? Math.abs(Math.sin((T - wd(9, 'brandnew')) * 9)) : 0.85;
    const size = done ? 1 : H.clamp(day / 5 * 0.8 * (g > 0 ? 1 : 0));
    pface(135 + Math.sin(T * 2.4) * 4, 226, 1.14, { open: done ? 0.25 + 0.7 * chomp : 0.9, size: (d) => (d === 1 ? size : 1), look: done ? 0 : 0.9, lookY: done ? 0 : 0.6, sad: !done });
    if (done) { sparkle(176, 262, 0); sparkle(204, 284, 1); sparkle(186, 300, 2); }
    win(60, 34, 150, 46); ctext('DAY ' + day, 135, 46, done ? gold : white, ink, 24);
  };
  // S10: museum jars, a scientist with a lens, zero found
  const sceneLab = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, C('#6e5844'), C('#54402f'), ((x >> 4) % 2) * 0.35 + 0.2);
    const sc = T * 14;
    [40, 148].forEach((y0, r) => { for (let i = -1; i < 4; i++) { const x = i * 88 + 44 + (r ? -1 : 1) * ((sc - CUT.lab * 14) % 88), jy = y0 + 40; rect(x - 38, y0 - 6, 76, 92, ink); rect(x - 36, y0 - 4, 72, 88, P.jar); for (let y = y0 + 4; y < y0 + 84; y++) for (let q = 0; q < 10; q++) put(x + 26 + q, y, P.jarD); rect(x - 32, y0 + 2, 5, 70, C('#f8ecb8')); rect(x - 40, y0 - 14, 80, 10, ink); rect(x - 38, y0 - 12, 76, 6, P.rustD); pside(x - 2, jy + 4 + Math.sin(T * 2 + i) * 3, 0.27, 0.2); rect(x - 16, y0 + 66, 32, 12, C('#f8f0d8')); rect(x - 11, y0 + 70, 22, 2, ink); } rect(0, y0 + 86, LW, 12, ink); rect(0, y0 + 88, LW, 8, P.log); });
    // scientist (back of the frame, bottom) + lens
    const lx = 150 + Math.sin(T * 1.9) * 62, ly = 196 + Math.cos(T * 2.6) * 20, hx = 88 + Math.sin(T * 1.9) * 12, hy = 322;
    outE(hx, 462, 104, 100, P.coat, P.coatD, 0.1); poly([[hx - 16, 372], [hx + 16, 372], [hx, 420]], P.st);
    tube([[hx + 62, 420], [lx + 38, ly + 92], [lx + 22, ly + 60]], 11, P.coat); disc(lx + 22, ly + 58, 11, ink); disc(lx + 22, ly + 58, 9, P.skin2);
    outE(hx, hy - 12, 56, 56, P.metalD); outE(hx, hy, 50, 54, P.skin2, P.skin2D, 0.5); ell(hx, hy - 48, 44, 16, P.metalD);
    [-1, 1].forEach((d) => { disc(hx + d * 20 + 3, hy - 6, 16, ink); disc(hx + d * 20 + 3, hy - 6, 13, C('#f4f0e0')); if (!blinkAt(1.7)) disc(hx + d * 20 + 8, hy - 11, 6, ink); else line(hx + d * 20 - 6, hy - 6, hx + d * 20 + 12, hy - 6, ink, 3); }); ell(hx + 4, hy + 12, 7, 5, P.skin2D); line(hx - 10, hy + 30, hx + 16, hy + (on(wd(10, 'never')) ? 26 : 30), ink, 4);
    disc(lx, ly, 52, ink); disc(lx, ly, 49, P.metal); disc(lx, ly, 43, P.jar); line(lx + 15, ly + 46, lx + 24, ly + 70, ink, 9);
    const sv = [CX0, CX1, CY0, CY1]; CX0 = Math.max(0, Math.round(lx - 37)); CX1 = Math.min(LW, Math.round(lx + 37)); CY0 = Math.round(ly - 33); CY1 = Math.round(ly + 33); pface(lx, ly - 22, 0.5, { open: 0.8, look: Math.sin(T * 3) * 0.8 }); [CX0, CX1, CY0, CY1] = sv;
    if (on(wd(10, 'never'))) { const z = wd(10, 'never'); win(38, 34, 194, 50); ctext('0 FOUND', 135, 48 + (T < z + 0.15 ? -6 : 0), gold, ink, 24); }
  };
  // S11: CT ring: fish go in solid, come out as bones; counter to 93
  const sceneScan = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, C('#b8b4a4'), C('#94917f'), y / LH + (x % 45 < 2 ? 0.5 : 0));
    CX0 = 135; for (let y = 0; y < LH; y++) for (let x = 135; x < LW; x++) dput(x, y, P.xr, P.xr2, 0.2 + 0.2 * Math.sin(y * 0.1 + T * 4)); CX0 = 0;
    ell(135, 214, 70, 150, ink); ell(135, 214, 67, 147, P.coat, P.coatD, 0.3); ell(135, 214, 44, 112, ink); ell(135, 214, 41, 109, P.xr);
    rect(0, 282, LW, 18, ink); rect(0, 284, LW, 14, P.metalD); for (let i = -1; i < 12; i++) rect((i * 26 + T * 110 | 0) % 312 - 20, 286, 4, 10, P.metal);
    const D = 190, off = ((T - CUT.scan) * 150) % D;
    for (let i = -1; i < 3; i++) { const x = i * D + off - 40; CX1 = 135; pside(x, 216, 0.84, 0.35, false); CX1 = LW; CX0 = 135; pside(x, 216, 0.84, 0.35, true); CX0 = 0; }
    // ring front edge, laser line
    for (let y = 70; y < 360; y++) { const q = 1 - ((y - 214) / 147) ** 2; if (q < 0) continue; const xx = 135 - 67 * Math.sqrt(q) * 0.0; rect(xx - 3, y, 7, 1, ink); rect(xx - 2, y, 5, 1, Math.floor(T * 12 + y / 6) % 3 ? P.rustL : gold); }
    const c = H.clamp((T - wd(11, 'scanned') + 0.1) / (wd(11, 'ninetythree') + 0.35 - wd(11, 'scanned'))); win(70, 32, 130, 52); ctext(String(Math.round(93 * c)), 137, 44, c >= 1 ? gold : white, ink, 32);
  };
  // S12: x-ray head-on: spare row lights up on one side only
  const sceneXray = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, P.xr, P.xr2, 0.15 + 0.15 * Math.sin((y - T * 40) * 0.06)); for (let i = 0; i < 12; i++) rect(0, (i * 44 + T * 12 | 0) % 490, LW, 1, P.xr2);
    const sp = H.clamp((T - wd(12, 'spare') + 0.1) / 0.5);
    pface(135 + Math.sin(T * 1.7) * 6, 176 + Math.sin(T * 2) * 3, 1.42, { x: true, open: 0.85, spare: sp });
    const sy = 40 + ((T * 130) % 330); for (let x = 0; x < LW; x++) { put(x, sy, P.xl); if (x % 2) put(x, sy + 1, P.xlD); }
    if (on(wd(12, 'loaded'))) tag('LOADED', 198, 40, wd(12, 'loaded'), gold, 16);
    if (on(wd(12, 'one'))) tag('EMPTY', 62, 40, wd(12, 'one'), white, 16);
  };
  // S13: pick one: kid A (one gap) over kid B (half a grin)
  const sceneEnd = () => {
    const a = on(wd(13, 'one')) && T < wd(13, 'or') - 0.1, b = on(wd(13, 'half')), s = 196;
    CY1 = s; for (let y = 0; y < s; y++) for (let x = 0; x < LW; x++) put(x, y, ((x + y + T * 14 | 0) % 40) < 20 ? P.tile : P.tileD);
    kid(150, 108, a ? 0.98 : 0.9, { gone: (i) => i === 4, look: b ? 0 : 0.4 });
    CY1 = LH; CY0 = s; for (let y = s; y < LH; y++) for (let x = 0; x < LW; x++) put(x, y, ((x - y - T * 14 + 2000 | 0) % 40) < 20 ? C('#e8b878') : C('#d8a060'));
    kid(150, 284, b ? 0.97 : 0.88, { b: true, gone: (i) => i >= 4, look: b ? 0.6 : 0, shock: b ? 1 : 0 }); CY0 = 0;
    rect(0, s - 3, LW, 7, ink); rect(0, s - 1, LW, 3, white);
    [['A', 74, a], ['B', 262, b]].forEach(([l, y, hot]) => { const j = hot ? Math.round(Math.sin(T * 14) * 2) : 0; win(16 + j, y, 44, 46); ctext(l, 39 + j, y + 8, hot ? gold : white, ink, 32); });
  };
  const ORDER = [['hook', sceneHook, 0], ['side', sceneSide], ['kid', sceneKid], ['lock', sceneLock], ['saw', sceneSaw], ['leave', sceneLeave], ['jaw', sceneJaw], ['bite', sceneBite], ['days', sceneDays], ['lab', sceneLab], ['scan', sceneScan], ['xray', sceneXray], ['end', sceneEnd]];
  const TR = { side: 'cut', kid: 'mos', lock: 'iris', saw: 'cut', leave: 'cut', jaw: 'mos', bite: 'iris', days: 'swirl', lab: 'mos', scan: 'cut', xray: 'cut', end: 'iris' };
  const PUNCH = [wd(0, 'half'), wd(0, 'teeth'), wd(1, 'side'), wd(1, 'gone'), wd(2, 'tooth'), wd(2, 'one'), wd(3, 'lock'), wd(3, 'puzzle'), CUT.saw, wd(5, 'cant'), wd(5, 'whole'), wd(6, 'hiding'), wd(7, 'wearing'), wd(7, 'hats'), CUT.bite, wd(9, 'brandnew'), wd(9, 'blade'), wd(10, 'never'), wd(11, 'ninetythree'), CUT.xray, wd(12, 'loaded'), wd(13, 'one'), wd(13, 'half')];
  const tick12 = (t) => Math.floor(t * 12 + 1e-6) / 12;
  function explainer(ctx, W, H_, t) {
    T = tick12(t); CX0 = 0; CX1 = LW; CY0 = 0; CY1 = LH; buf.fill(0);
    let cur = ORDER[0]; ORDER.forEach((o) => { if (o[0] !== 'hook' && T >= CUT[o[0]] - 0.04) cur = o; });
    cur[1]();
    Object.keys(TR).forEach((id) => { const d = Math.abs(T - CUT[id]), w = 0.17; if (d >= w) return; if (TR[id] === 'mos') mosaic(Math.max(1, Math.round(12 - d / w * 11))); else if (TR[id] === 'iris') iris(Math.max(0.12, d / w), 135, 210); else if (TR[id] === 'swirl') swirl(1 - d / w); });
    if (!explainer.lc) { explainer.lc = document.createElement('canvas'); explainer.lc.width = LW; explainer.lc.height = LH; }
    explainer.lc.getContext('2d').putImageData(new ImageData(buf, LW, LH), 0, 0);
    let pz = 0; PUNCH.forEach((p) => { const d = t - p + 0.05; if (d > 0 && d < 0.5) pz = Math.max(pz, 0.05 * Math.sin(Math.min(1, d / 0.12) * Math.PI / 2) * (1 - d / 0.5)); });
    const z = 1.04 + 0.015 * Math.sin(t * 0.6) + pz, dx = Math.sin(t * 0.9) * 10, dy = Math.cos(t * 0.7) * 8;
    ctx.save(); ctx.fillStyle = '#1a1020'; ctx.fillRect(0, 0, W, H_); ctx.imageSmoothingEnabled = false;
    ctx.translate(W / 2 + dx, H_ / 2 + dy); ctx.scale(z, z); ctx.drawImage(explainer.lc, -W / 2, -H_ / 2, W, H_); ctx.restore();
    captions(ctx, W, t);
  }
  // ================= SOUND: SNES chips + water, bone and wood foley =================
  function scoreSound(k) {
    const sq = (t, f, dur, gain, pan) => k.tone(t, { f, type: 'square', dur, gain, a: 0.001, hold: dur * 0.6, pan });
    const blub = (t0, t1, n = 3) => { for (let t = t0; t < t1; t += 1 / n) k.withMinor(() => k.tone(t, { f: [[0, 280], [0.09, 620]], type: 'sine', dur: 0.1, gain: 0.05, pan: Math.sin(t * 5) * 0.6 })); };
    blub(0.1, CUT.side); for (let i = 0; i < 6; i++) k.play('tock', 0.12 + i * 0.3, { f: 900 + i * 60, gain: 0.3, minor: true, pan: 0.4 });
    k.play('hurt', wd(0, 'half'), { gain: 0.3 }); k.play('select', wd(0, 'teeth'), { gain: 0.45 });
    for (let i = 0; i < 8; i++) k.play('tick', wd(1, 'side') + i * 0.04, { gain: 0.5, minor: true });
    k.play('thud', wd(1, 'top') + 0.02, { gain: 0.45, pan: 0.4 }); k.play('thud', wd(1, 'bottom') + 0.02, { f: 70, gain: 0.5, pan: 0.4 }); k.play('impact', wd(1, 'gone'), { gain: 0.4 });
    k.play('pop', wd(2, 'tooth'), { f: 900, gain: 0.55 }); k.play('ding', wd(2, 'one'), { f: 'G5', gain: 0.3 });
    k.play('whoosh', CUT.lock - 0.17, { dur: 0.3, gain: 0.35 }); k.play('swish', wd(3, 'teeth'), { dur: 0.35, gain: 0.3 }); k.play('impact', wd(3, 'lock') - 0.08, { gain: 0.5 }); k.play('click', wd(3, 'lock') - 0.04, { gain: 0.7 }); k.play('sparkle', wd(3, 'puzzle'), { n: 5, gain: 0.35 });
    for (let t = CUT.saw + 0.04, i = 0; t < CUT.leave - 0.08; t += Math.PI / 18, i++) k.play('stroke', t, { dur: 0.15, gain: 0.45, minor: true, pan: i % 2 ? 0.3 : -0.3 });
    k.play('jump', wd(5, 'tooth'), { gain: 0.3 }); k.play('error', wd(5, 'cant') - 0.05, { f: 'E4', gain: 0.4 }); k.play('powerup', wd(5, 'whole') - 0.05, { gain: 0.4 }); for (let t = wd(5, 'whole'), i = 0; t < CUT.jaw - 0.05; t += 0.14, i++) k.play('tock', t, { f: 400 + (i % 2) * 120, gain: 0.35, minor: true });
    k.play('boot', CUT.jaw, { gain: 0.25 }); k.play('pop', wd(6, 'next'), { gain: 0.35 }); [0, 1, 2, 3].forEach((i) => k.play('blip', wd(6, 'hiding') + i * 0.07, { gain: 0.35, minor: true })); k.play('whoosh', wd(7, 'wearing') - 0.12, { dur: 0.35, gain: 0.35 }); k.play('thud', wd(7, 'wearing') + 0.2, { gain: 0.25 }); k.play('success', wd(7, 'hats') - 0.05, { f: 'C6', gain: 0.35 });
    for (let n = 0; n < 6; n++) { const t = CUT.bite + n * Math.PI / 8.5; if (t < CUT.days - 0.1) { k.play('click', t, { gain: 0.6 }); k.play('press', t + 0.02, { gain: 0.3, minor: true }); } } blub(CUT.bite, CUT.days, 5);
    for (let i = 0; i < 5; i++) k.play('count', wd(9, 'five') - 0.05 + i * 0.18, { gain: 0.4 }); k.play('powerup', wd(9, 'brandnew') - 0.05, { gain: 0.5 }); k.play('click', wd(9, 'blade') + 0.05, { gain: 0.7 }); k.play('sparkle', wd(9, 'blade'), { n: 5, gain: 0.4 });
    for (let t = CUT.lab + 0.1; t < CUT.scan; t += 0.41) k.withMinor(() => k.tone(t, { f: 2300 + 300 * Math.sin(t * 9), type: 'sine', dur: 0.08, gain: 0.02 })); k.play('error', wd(10, 'never'), { f: 'C4', gain: 0.4 }); k.play('stamp', wd(10, 'never') + 0.05, { gain: 0.4 });
    k.play('riser', CUT.scan, { dur: 0.8, gain: 0.25 }); for (let i = 0; i < 10; i++) k.play('tick', wd(11, 'scanned') + i * 0.07, { gain: 0.5, minor: true }); k.play('ding', wd(11, 'ninetythree') + 0.3, { f: 'E5', gain: 0.35 });
    k.play('shutter', CUT.xray, { gain: 0.5 }); for (let i = 0; i < 5; i++) sq(wd(12, 'spare') + i * 0.08, 600 + i * 130, 0.06, 0.04, 0.4); k.play('select', wd(12, 'loaded') - 0.05, { gain: 0.5 }); k.play('pop', wd(12, 'one'), { gain: 0.35 });
    k.play('whoosh', CUT.end - 0.17, { dur: 0.3, gain: 0.35 }); k.play('ding', wd(13, 'one'), { f: 'E5', gain: 0.35 }); k.play('ding', wd(13, 'half'), { f: 'G5', gain: 0.35 }); k.play('success', wd(13, 'smile') + 0.35, { f: 'C6', gain: 0.4 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W0; window.VIDEO_H = H0;
})();
