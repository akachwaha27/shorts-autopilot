// ================= 16-Bit Pixel Odyssey, vertical 1080x1920: "Why don't you have 4 arms?" (every backboned animal inherits 4 limbs from one lobe-finned fish; embryo makes 2 arm buds; brain still masters a robot third thumb) =================
// 270x480 hand-placed pixel buffer, x4 nearest-neighbour, 12 fps game tick, Bayer dither. Palette: morning bedroom in plum and oak, Devonian sunrise shallows (coral sky, mint water, umber mud), plum RPG windows; no neon.
// Unattended run: no storyboard step (Ashu's Telegram Publish button is the gate).
(function () {
  const PH = [{"s": 0.25, "e": 2.82, "text": "You'll never have four arms, and a fish is to blame.", "words": [["youll", 0.25], ["never", 0.58], ["have", 0.91], ["four", 1.17], ["arms", 1.44], ["and", 1.7], ["a", 1.9], ["fish", 1.96], ["is", 2.23], ["to", 2.36], ["blame", 2.49]]}, {"s": 3.09, "e": 5.22, "text": "No bird, no bat, no whale has six limbs.", "words": [["no", 3.09], ["bird", 3.24], ["no", 3.53], ["bat", 3.68], ["no", 3.9], ["whale", 4.05], ["has", 4.41], ["six", 4.63], ["limbs", 4.85]]}, {"s": 5.41, "e": 7.25, "text": "They all come from one kind of fish.", "words": [["they", 5.41], ["all", 5.67], ["come", 5.87], ["from", 6.13], ["one", 6.4], ["kind", 6.59], ["of", 6.86], ["fish", 6.99]]}, {"s": 7.68, "e": 10.25, "text": "Three hundred seventy-five million years ago,", "words": [["three", 7.68], ["hundred", 8.02], ["seventyfive", 8.49], ["million", 9.23], ["years", 9.71], ["ago", 10.05]]}, {"s": 10.34, "e": 13.14, "text": "it crawled through the shallows on four fleshy fins.", "words": [["it", 10.34], ["crawled", 10.47], ["through", 10.92], ["the", 11.38], ["shallows", 11.57], ["on", 12.09], ["four", 12.23], ["fleshy", 12.49], ["fins", 12.88]]}, {"s": 13.69, "e": 14.73, "text": "Bird wings? Arms.", "words": [["bird", 13.69], ["wings", 14.01], ["arms", 14.41]]}, {"s": 14.99, "e": 17.41, "text": "Whale flippers? Arms, with finger bones inside.", "words": [["whale", 14.99], ["flippers", 15.31], ["arms", 15.82], ["with", 16.07], ["finger", 16.33], ["bones", 16.71], ["inside", 17.03]]}, {"s": 18.38, "e": 19.44, "text": "And you? Same fish.", "words": [["and", 18.38], ["you", 18.6], ["same", 18.83], ["fish", 19.13]]}, {"s": 19.68, "e": 22.65, "text": "In week four, your embryo sprouts two tiny arm buds.", "words": [["in", 19.68], ["week", 19.82], ["four", 20.11], ["your", 20.4], ["embryo", 20.69], ["sprouts", 21.13], ["two", 21.64], ["tiny", 21.85], ["arm", 22.14], ["buds", 22.36]]}, {"s": 22.75, "e": 24.4, "text": "And there's no plan for a second pair.", "words": [["and", 22.75], ["theres", 22.92], ["no", 23.26], ["plan", 23.38], ["for", 23.6], ["a", 23.77], ["second", 23.83], ["pair", 24.17]]}, {"s": 25.38, "e": 26.91, "text": "But your brain? Weirdly ready.", "words": [["but", 25.38], ["your", 25.57], ["brain", 25.82], ["weirdly", 26.14], ["ready", 26.59]]}, {"s": 27.32, "e": 31.96, "text": "In twenty twenty-four, five hundred ninety-six people tried a robot third thumb.", "words": [["in", 27.32], ["twenty", 27.47], ["twentyfour", 27.89], ["five", 28.61], ["hundred", 28.89], ["ninetysix", 29.39], ["people", 30.03], ["tried", 30.46], ["a", 30.82], ["robot", 30.89], ["third", 31.24], ["thumb", 31.6]]}, {"s": 32.31, "e": 34.23, "text": "Ninety-eight percent used it within a minute.", "words": [["ninetyeight", 32.31], ["percent", 32.88], ["used", 33.24], ["it", 33.45], ["within", 33.55], ["a", 33.86], ["minute", 33.92]]}, {"s": 34.35, "e": 36.4, "text": "So, what would you do with two extra arms?", "words": [["so", 34.35], ["what", 34.48], ["would", 34.73], ["you", 35.05], ["do", 35.24], ["with", 35.37], ["two", 35.63], ["extra", 35.82], ["arms", 36.14]]}];
  const BEATS = PH.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const DURATION = PH[PH.length - 1].e + 1.0;
  const wd = (i, w, n = 0) => { const r = PH[i].words.filter((x) => x[0] === w)[n]; if (!r) throw new Error('missing word ' + i + ' ' + w); return r[1]; };
    const LW = 270, LH = 480, W0 = 1080, H0 = 1920;
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
  const bay = (x, y) => BAYER[(y & 3) * 4 + (x & 3)];
  const C = (h) => H.hex(h);
  const ink = C('#1a1020'), white = C('#fbf6ee'), gold = C('#ffd24a'), grey = C('#a8a8c8'), red = C('#e8423a'), green = C('#5ad070'), blue = C('#5aa8ec'), blueL = C('#b4e0ff');
  const WB = ['#6a4a7c', '#5e4070', '#523864', '#463058', '#3a284c', '#302040'].map(C);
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
  const tri = (x0, y0, x1, y1, ax, ay, c, cd, o = 1.4) => { poly(grow([[x0, y0], [x1, y1], [ax, ay]], (x0 + x1 + ax) / 3, (y0 + y1 + ay) / 3, o + 0.8), ink); poly([[x0, y0], [x1, y1], [ax, ay]], c); poly([[H.lerp(x0, x1, 0.62), H.lerp(y0, y1, 0.62)], [x1, y1], [ax, ay]], cd); };
  // ---------- captions: groups of <=3 words, broken after punctuation (no merged sentences) ----------
  const CAPS = (() => { const out = []; PH.forEach((p) => { const raw = p.text.split(/\s+/).filter(Boolean), ws = p.words, n = Math.min(raw.length, ws.length); let i = 0;
      while (i < n) { let len = 1; while (len < 3 && i + len < n && !/[.,?!:;]$/.test(raw[i + len - 1]) && raw.slice(i, i + len + 1).join(' ').length <= 15) len++;
        const grp = []; for (let j = 0; j < len; j++) grp.push([raw[i + j].replace(/[^A-Za-z0-9'%\-]/g, ''), ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  function captions(ctx, Wd, t) {
    if (t < 1.45) return; // the hook text owns the first 1.45 s
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.25); if (!c) return;
    if (Object.values(CUT).some((x) => c.s < x - 0.1 && t >= x - 0.08) || Object.values(CUT).some((x) => Math.abs(c.e - x) < 0.16 && t > c.e)) return;
    const size = 72, y = 1535; ctx.save(); ctx.font = size + 'px "Press Start 2P"'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 34, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (Wd - 100) / total);
    const k = 0.85 + 0.15 * H.ease.back(H.clamp((t - c.s + 0.05) / 0.17));
    ctx.translate(Wd / 2, y); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const onw = t >= c.grp[i][1] - 0.04; const cur = onw && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.lineJoin = 'miter'; ctx.lineWidth = 20; ctx.strokeStyle = '#1a1020'; ctx.strokeText(s, x, 0); ctx.fillStyle = '#1a1020'; ctx.fillText(s, x + 6, 6); ctx.fillStyle = cur ? '#ffe600' : '#fbf6ee'; ctx.globalAlpha = onw ? 1 : 0.55; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  const pre = (i) => PH[i].s - 0.08;
  const CUT = { line: pre(1), tree: pre(2), time: pre(3), crawl: pre(4), wing: pre(5), flip: pre(6), same: pre(7), embryo: pre(8), plan: pre(9), brain: pre(10), hand: pre(11), crowd: wd(11, 'people') - 0.08, robo: wd(11, 'robot') - 0.08, pct: pre(12), end: pre(13) };
  const P = {
    wall: C('#a07a96'), wallD: C('#86627e'), wallL: C('#bc98b0'), oak: C('#b07a48'), oakD: C('#8a5a34'), oakL: C('#d09a64'), oakDD: C('#5e3c24'),
    skin: C('#eaa87a'), skinD: C('#c47e56'), skinL: C('#f6c49a'), hair: C('#3a2418'), hairL: C('#5a3a26'),
    hood: C('#3f8f7f'), hoodD: C('#2c6a5e'), hoodL: C('#62ae9a'), cord: C('#f2e8d8'),
    sky0: C('#f4a07c'), sky1: C('#f8d4a2'), sun: C('#fff0c0'), sea: C('#7cc4b0'), seaD: C('#4a9a90'), seaDD: C('#2e6e6c'), mud: C('#8a6a4a'), mudD: C('#6a4e34'), mudL: C('#a8865e'),
    fish: C('#8a9a52'), fishD: C('#5e6e38'), fishL: C('#b4c27a'), belly: C('#e6d6a2'), fin: C('#c08a4a'), finD: C('#8e6030'),
    bird: C('#4a7ec0'), birdD: C('#30589a'), birdL: C('#86b0e0'), beak: C('#f0a830'), bat: C('#6a5048'), batD: C('#48342e'), batL: C('#8e7064'),
    whale: C('#5a7088'), whaleD: C('#3e5068'), whaleL: C('#c8d4dc'), bone: C('#f6e8b8'), boneD: C('#d0b878'), xr: C('#24323e'),
    rose: C('#f0b4a8'), roseD: C('#d8908a'), emb: C('#f6c8b0'), embD: C('#e09c88'), plan: C('#4a6488'), planD: C('#3a5072'), planL: C('#6a86aa'),
    brain: C('#f09aa8'), brainD: C('#c86c80'), gym: C('#e8b070'), gymD: C('#c88c50'), steel: C('#9aa4b0'), steelD: C('#66707c'), steelL: C('#d0d8e0'),
    lab: C('#bfe0d4'), labD: C('#9cc8ba'), orange: C('#f0803a'), red: C('#d8463a'), cube: C('#e8c04a'), cubeD: C('#b08c2a'),
  };
  // ---------- characters and props ----------
  const arm = (sx, sy, hx, hy, out, col, dk, r = 7) => { const mx = (sx + hx) / 2, my = (sy + hy) / 2, dx = hx - sx, dy = hy - sy, L = Math.hypot(dx, dy) || 1, ex = mx - dy / L * out, ey = my + dx / L * out;
    tube([[sx, sy], [ex, ey], [hx, hy]], r, col); line(ex - 2, ey, hx - 2, hy, dk, 2); disc(hx, hy, r + 2, ink); disc(hx, hy, r + 1, P.skin); put(hx - 2, hy - 2, P.skinL); put(hx - 1, hy - 3, P.skinL); };
  // front-view kid; cy = neck. o.arms: list of [shoulderIdx, hx, hy, bend]; o.ghost: dotted extra arms
  const kid = (cx, cy, s, o = {}) => {
    const sh = [[cx - 46 * s, cy + 16 * s], [cx + 46 * s, cy + 16 * s], [cx - 44 * s, cy + 68 * s], [cx + 44 * s, cy + 68 * s]];
    // torso (runs off the bottom)
    ell(cx, cy + 26 * s, 50 * s + 1, 22 * s + 1, ink); rect(Math.round(cx - 50 * s) - 1, Math.round(cy + 26 * s), Math.round(100 * s) + 2, LH, ink);
    ell(cx, cy + 26 * s, 50 * s, 22 * s, P.hood, P.hoodD, 0.5); rect(Math.round(cx - 50 * s), Math.round(cy + 26 * s), Math.round(100 * s), LH, P.hood);
    rect(Math.round(cx + 22 * s), Math.round(cy + 26 * s), Math.round(28 * s), LH, P.hoodD); rect(Math.round(cx - 46 * s), Math.round(cy + 30 * s), 3, LH, P.hoodL);
    ell(cx, cy + 6 * s, 26 * s, 12 * s, P.hoodD); // hood collar
    line(cx - 9 * s, cy + 14 * s, cx - 11 * s + Math.sin(T * 3) * 2, cy + 52 * s, P.cord, 2); line(cx + 9 * s, cy + 14 * s, cx + 11 * s + Math.sin(T * 3 + 1) * 2, cy + 52 * s, P.cord, 2);
    rect(Math.round(cx - 30 * s), Math.round(cy + 110 * s), Math.round(60 * s), 2, P.hoodD);
    // head
    const hy = cy - 36 * s + Math.sin(T * 2.4) * 1.5, hx = cx + (o.tilt || 0);
    ell(hx, hy - 6 * s, 37 * s + 1, 37 * s + 1, ink); ell(hx, hy - 6 * s, 37 * s, 37 * s, P.hair, P.hairL, -0.6);
    disc(hx - 33 * s, hy + 4 * s, 7 * s + 1, ink); disc(hx + 33 * s, hy + 4 * s, 7 * s + 1, ink); disc(hx - 33 * s, hy + 4 * s, 7 * s, P.skinD); disc(hx + 33 * s, hy + 4 * s, 7 * s, P.skin);
    ell(hx, hy + 4 * s, 32 * s, 31 * s, P.skin, P.skinD, 0.55);
    for (let i = -3; i <= 3; i++) ell(hx + i * 9 * s, hy - 26 * s + Math.abs(i) * 2 * s, 8 * s, 7 * s, P.hair); // fringe
    const bl = blinkAt(cx * 0.013 + (o.ph || 0)), lk = o.look || 0;
    eye(hx - 12 * s, hy + 2 * s, Math.round(5 * s), lk, bl); eye(hx + 12 * s, hy + 2 * s, Math.round(5 * s), lk, bl);
    if (o.brow) { line(hx - 18 * s, hy - 9 * s, hx - 7 * s, hy - 7 * s - o.brow * 3, ink, 2); line(hx + 18 * s, hy - 9 * s, hx + 7 * s, hy - 7 * s - o.brow * 3, ink, 2); }
    rect(Math.round(hx - 18 * s), Math.round(hy + 10 * s), 5, 2, P.skinD); rect(Math.round(hx + 14 * s), Math.round(hy + 10 * s), 5, 2, P.skinD);
    const my = hy + 17 * s; if (o.mouth === 'o') { disc(hx, my + 2, 4 * s, ink); disc(hx, my + 3, 2 * s, P.red); } else { for (let i = -7; i <= 7; i++) put(hx + i * s, my + (49 - i * i) * 0.06 * s, ink); for (let i = -6; i <= 6; i++) put(hx + i * s, my + 1 + (49 - i * i) * 0.06 * s, ink); }
    (o.ghost || []).forEach(([si, ax, ay]) => { const [sx, sy] = sh[si]; const n = 14; for (let k = 0; k <= n; k++) { if ((k + Math.floor(T * 8)) % 2) continue; disc(H.lerp(sx, ax, k / n), H.lerp(sy, ay, k / n), 3, white); } disc(ax, ay, 8, white); disc(ax, ay, 6, P.wallL); });
    (o.arms || []).forEach(([si, ax, ay, b]) => arm(sh[si][0], sh[si][1], ax, ay, b, P.hood, P.hoodD, Math.round(7 * s)));
    return sh;
  };
  const phone = (x, y) => { rect(x - 8, y - 14, 16, 26, ink); rect(x - 7, y - 13, 14, 24, C('#2a3a5a')); rect(x - 5, y - 11, 10, 6, P.sea); rect(x - 5, y - 3, 10, 2, white); rect(x - 5, y + 1, 7, 2, P.cord); };
  const donut = (x, y) => { ell(x, y, 13, 10, ink); ell(x, y, 12, 9, C('#d89a58')); ell(x, y - 2, 11, 7, C('#f08aa8')); ell(x, y - 1, 4, 3, ink); ell(x, y - 1, 3, 2, P.wallD); [[-7, -4, P.cube], [5, -5, P.sea], [-3, -7, white], [8, 0, P.cube], [-9, 0, white]].forEach(([a, b, c]) => rect(x + a, y + b, 2, 1, c)); };
  const mug = (x, y) => { disc(x + 10, y, 6, ink); disc(x + 10, y, 4, P.orange); disc(x + 10, y, 2, P.wall); rect(x - 10, y - 11, 20, 22, ink); rect(x - 9, y - 10, 18, 20, P.orange); rect(x + 3, y - 10, 6, 20, C('#c8602a')); rect(x - 8, y - 9, 16, 3, C('#5a3020'));
    for (let i = 0; i < 3; i++) { const k = (T * 1.3 + i / 3) % 1; put(x - 4 + i * 4 + Math.sin(T * 5 + i) * 2, y - 14 - k * 14, white); } };
  const pencil = (x, y) => { line(x - 14, y + 10, x + 12, y - 10, ink, 5); line(x - 13, y + 9, x + 10, y - 8, P.cube, 3); line(x + 10, y - 8, x + 14, y - 11, P.skinL, 3); put(x + 15, y - 12, ink); line(x - 14, y + 10, x - 11, y + 8, P.red, 3); };
  const ITEMS = [phone, donut, mug, pencil];
  // the four arm poses of the hook (and the loop end)
  const fourArms = (T0 = 0) => { const j = (k) => Math.sin(T * 5.2 + k * 1.7) * 5, jx = (k) => Math.cos(T * 4.1 + k * 1.3) * 3;
    return [[0, 40 + jx(0), 112 + j(0), -14], [1, 230 + jx(1), 112 + j(1), 14], [2, 30 + jx(2), 252 + j(2), 12], [3, 240 + jx(3), 252 + j(3), -12]]; };
  const room = (pan = 0) => {
    for (let y = 0; y < 330; y++) for (let x = 0; x < LW; x++) dput(x, y, P.wall, P.wallD, ((x + pan + 400) % 46 < 3 ? 0.9 : 0) + y / 900);
    // window with morning sky
    const wx = 16 - pan * 0.5; rect(wx - 2, 40, 74, 92, ink); rect(wx, 42, 70, 88, P.oakL); vsky('#f8d4a2', '#9ed0e0', 46, 126, wx + 4, wx + 66); line(wx + 35, 46, wx + 35, 126, P.oakL, 3); line(wx + 4, 86, wx + 66, 86, P.oakL, 3);
    disc(wx + 52 + Math.sin(T * 0.4) * 2, 64, 7, P.sun);
    // poster
    const px = 206 - pan * 0.5; rect(px - 1, 46, 52, 66, ink); rect(px, 47, 50, 64, P.cord); ell(px + 25, 76, 14, 10, P.fish, P.fishD, 0.3); poly([[px + 10, 76], [px + 2, 68], [px + 2, 84]], P.fish); disc(px + 33, 73, 2, ink); text('DEVON', px + 6, 96, P.oakDD, null, 8);
    // desk
    rect(0, 326, LW, 3, ink); rect(0, 329, LW, 10, P.oakL); rect(0, 339, LW, 2, ink);
    for (let y = 341; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, P.oak, P.oakD, (y - 341) / 160 + ((x * 7 + (y >> 3) * 13) % 37 === 0 ? 0.5 : 0));
    rect(40, 372, 190, 2, P.oakDD); rect(126, 352, 18, 6, P.oakDD); rect(127, 353, 16, 4, P.oakL);
  };
  const fishbowl = (x, y, grin = 0) => {
    ell(x, y, 25, 24, ink); ell(x, y, 24, 23, C('#cfe8ec')); ell(x, y + 6, 23, 16, P.sea); rect(x - 14, y - 23, 28, 3, ink); rect(x - 13, y - 22, 26, 2, C('#e8f4f6'));
    for (let i = 0; i < 9; i++) put(x - 14 + i * 3, y + 19 + (i % 2), P.cube);
    const fx = x + Math.sin(T * 1.6) * 8 * (1 - grin), fy = y + 5 + Math.sin(T * 2.7) * 2, d = grin ? 0 : (Math.cos(T * 1.6) > 0 ? 1 : -1);
    ell(fx, fy, 9, 6, ink); ell(fx, fy, 8, 5, P.orange, C('#c8602a'), 0.4); if (d) poly([[fx - 8 * d, fy], [fx - 14 * d, fy - 5], [fx - 14 * d, fy + 5]], P.orange); else { rect(fx - 2, fy + 5, 4, 4, P.orange); }
    if (grin) { eye(fx - 3, fy - 1, 2, 0.6); eye(fx + 3, fy - 1, 2, 0.6); line(fx - 3, fy + 3, fx + 3, fy + 3, ink); put(fx - 4, fy + 2, ink); put(fx + 4, fy + 2, ink); } else eye(fx + 4 * d, fy - 1, 2, d);
    for (let i = 0; i < 3; i++) { const k = (T * 0.8 + i / 3) % 1; put(x - 6 + i * 6, y + 12 - k * 26, white); }
    put(x - 15, y - 8, white); put(x - 16, y - 6, white); put(x - 16, y - 4, white);
  };
  // lobe-finned fish (Tiktaalik-like), side view facing right; ph drives the fin steps
  const tik = (x, y, s, ph = 0, o = {}) => {
    const fin = (rx, ry, k) => { const a = 0.5 + Math.sin(ph + k) * 0.55, L = 26 * s, ex = rx + Math.cos(a) * L * 0.55, ey = ry + Math.sin(a) * L * 0.55 + 6 * s, tx = rx + Math.cos(a - 0.3) * L, ty = ry + Math.sin(a - 0.3) * L + 10 * s;
      tube([[rx, ry], [ex, ey]], Math.round(6 * s), P.fin); for (let i = -2; i <= 2; i++) line(ex, ey, tx + i * 3 * s, ty + Math.abs(i) * s, ink, 2); for (let i = -2; i <= 2; i++) line(ex, ey, tx + i * 3 * s - 1, ty + Math.abs(i) * s - 1, P.finD, 1); };
    // far fins first
    fin(x + 30 * s, y + 10 * s, 1.6); fin(x - 34 * s, y + 10 * s, 0.2);
    // tail
    poly(grow([[x - 66 * s, y - 6 * s], [x - 118 * s, y - 22 * s + Math.sin(T * 4) * 4], [x - 112 * s, y + 4 * s], [x - 118 * s, y + 18 * s + Math.sin(T * 4) * 4], [x - 66 * s, y + 8 * s]], x - 92 * s, y, 1.5), ink);
    poly([[x - 66 * s, y - 6 * s], [x - 118 * s, y - 22 * s + Math.sin(T * 4) * 4], [x - 112 * s, y + 4 * s], [x - 118 * s, y + 18 * s + Math.sin(T * 4) * 4], [x - 66 * s, y + 8 * s]], P.fishD);
    outE(x - 8 * s, y, 74 * s, 20 * s, P.fish, P.fishD, 0.2); ell(x - 4 * s, y + 10 * s, 62 * s, 8 * s, P.belly);
    outE(x + 66 * s, y + 1 * s, 36 * s, 16 * s, P.fish, P.fishD, 0.3); ell(x + 70 * s, y + 9 * s, 30 * s, 6 * s, P.belly);
    for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) { const sx = x - 60 * s + i * 13 * s + j * 6 * s, sy = y - 8 * s + j * 8 * s; put(sx, sy, P.fishL); put(sx + 1, sy + 1, P.fishD); }
    for (let i = 0; i < 6; i++) put(x - 50 * s + i * 16 * s, y - 19 * s, P.fishL);
    line(x + 78 * s, y + 8 * s, x + 100 * s, y + 6 * s, ink, 2);
    eye(x + 72 * s, y - 13 * s, Math.round(5 * s), o.look ?? 1, blinkAt(1.7)); if (o.brow) line(x + 66 * s, y - 21 * s, x + 80 * s, y - 20 * s, ink, 2);
    // near fins (on top), numbered when asked
    fin(x + 36 * s, y + 14 * s, 0); fin(x - 28 * s, y + 14 * s, 3.1);
  };
  const bird = (x, y, s, flap = 0, xray = false) => {
    const fl = Math.sin(flap) * 0.8, wy = -30 * s * fl;
    poly([[x - 18 * s, y], [x - 40 * s, y - 8 * s], [x - 40 * s, y + 10 * s]], P.birdD);
    const wing = [[x - 4 * s, y - 6 * s], [x - 30 * s, y - 30 * s + wy], [x - 70 * s, y - 40 * s + wy * 1.6], [x - 60 * s, y - 24 * s + wy], [x - 10 * s, y + 4 * s]];
    poly(grow(wing, x - 30 * s, y - 20 * s, 1.5), ink); poly(wing, P.birdL);
    for (let i = 0; i < 4; i++) line(x - 14 * s - i * 12 * s, y - 2 * s - i * 6 * s + wy * 0.2 * i, x - 30 * s - i * 12 * s, y - 26 * s - i * 4 * s + wy * (0.6 + i * 0.25), P.bird, 1);
    outE(x, y, 22 * s, 16 * s, P.bird, P.birdD, 0.3); ell(x + 4 * s, y + 6 * s, 14 * s, 8 * s, P.cord);
    outE(x + 18 * s, y - 14 * s, 12 * s, 12 * s, P.bird, P.birdD, 0.4); tri(x + 28 * s, y - 18 * s, x + 28 * s, y - 10 * s, x + 40 * s, y - 13 * s, P.beak, C('#c88020'), 1);
    eye(x + 21 * s, y - 17 * s, Math.max(2, Math.round(3 * s)), 1, blinkAt(0.4));
    line(x - 2 * s, y + 15 * s, x - 4 * s, y + 26 * s, P.beak, 2); line(x + 6 * s, y + 15 * s, x + 6 * s, y + 26 * s, P.beak, 2);
    if (xray) { const j = [[x - 6 * s, y - 4 * s], [x - 30 * s, y - 28 * s + wy], [x - 52 * s, y - 34 * s + wy * 1.3], [x - 66 * s, y - 38 * s + wy * 1.55]];
      for (let i = 0; i < 3; i++) { tube([j[i], j[i + 1]], 3, P.bone); disc(j[i + 1][0], j[i + 1][1], 4, P.bone); } line(j[1][0] + 2, j[1][1] + 3, j[2][0] + 2, j[2][1] + 3, P.boneD, 1); }
    return wy;
  };
  const bat = (x, y, s, flap = 0) => {
    const f = Math.sin(flap) * 10 * s;
    [-1, 1].forEach((d) => { const w = [[x + 6 * s * d, y - 8 * s], [x + 40 * s * d, y - 22 * s - f], [x + 52 * s * d, y - 6 * s - f * 0.5], [x + 42 * s * d, y + 6 * s - f * 0.3], [x + 30 * s * d, y], [x + 20 * s * d, y + 8 * s], [x + 6 * s * d, y + 6 * s]];
      poly(grow(w, x + 28 * s * d, y - 4 * s, 1.5), ink); poly(w, P.batL); line(x + 6 * s * d, y - 8 * s, x + 40 * s * d, y - 22 * s - f, P.batD, 1); line(x + 40 * s * d, y - 22 * s - f, x + 30 * s * d, y, P.batD, 1); line(x + 40 * s * d, y - 22 * s - f, x + 42 * s * d, y + 6 * s - f * 0.3, P.batD, 1); });
    outE(x, y, 11 * s, 15 * s, P.bat, P.batD, 0.3); tri(x - 9 * s, y - 16 * s, x - 2 * s, y - 16 * s, x - 8 * s, y - 30 * s, P.bat, P.batD, 1); tri(x + 2 * s, y - 16 * s, x + 9 * s, y - 16 * s, x + 8 * s, y - 30 * s, P.bat, P.batD, 1);
    outE(x, y - 12 * s, 10 * s, 9 * s, P.bat, P.batD, 0.4); eye(x - 4 * s, y - 13 * s, 2, 0, blinkAt(2.2)); eye(x + 4 * s, y - 13 * s, 2, 0, blinkAt(2.2)); put(x - 1, y - 7 * s, white); put(x + 1, y - 7 * s, white);
  };
  const whale = (x, y, s, o = {}) => {
    const tl = Math.sin(T * 2.2) * 8 * s;
    poly(grow([[x - 80 * s, y - 4 * s], [x - 118 * s, y - 30 * s + tl], [x - 104 * s, y - 2 * s + tl * 0.5], [x - 120 * s, y + 20 * s + tl], [x - 80 * s, y + 8 * s]], x - 100 * s, y, 1.5), ink);
    poly([[x - 80 * s, y - 4 * s], [x - 118 * s, y - 30 * s + tl], [x - 104 * s, y - 2 * s + tl * 0.5], [x - 120 * s, y + 20 * s + tl], [x - 80 * s, y + 8 * s]], P.whaleD);
    outE(x, y, 92 * s, 34 * s, P.whale, P.whaleD, 0.35); ell(x + 10 * s, y + 18 * s, 78 * s, 14 * s, P.whaleL);
    for (let i = 0; i < 7; i++) line(x - 30 * s + i * 14 * s, y + 10 * s, x - 24 * s + i * 14 * s, y + 28 * s, C('#9aaab8'), 1);
    eye(x + 58 * s, y - 2 * s, Math.max(2, Math.round(4 * s)), 0.5, blinkAt(0.9)); line(x + 66 * s, y + 10 * s, x + 88 * s, y + 6 * s, ink, 2);
    if (o.flipper !== false) { const fa = Math.sin(T * 3) * 4 * s, fp = [[x + 20 * s, y + 14 * s], [x + 4 * s, y + 46 * s + fa], [x - 10 * s, y + 52 * s + fa], [x + 2 * s, y + 18 * s]]; poly(grow(fp, x + 4 * s, y + 30 * s, 1.5), ink); poly(fp, P.whaleD); }
    if (o.spout) { const k = (T * 1.5) % 1; for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i - 3.5) * 0.18; disc(x + 40 * s + Math.cos(a) * k * 30 * s, y - 34 * s + Math.sin(a) * k * 40 * s, Math.max(1, 3 - k * 2), white); } }
  };
  const water = (y0, c0 = P.sea, c1 = P.seaDD) => { for (let y = y0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, mixc(c0, c1, step((y - y0) / (LH - y0), 4)), mixc(c0, c1, step((y - y0) / (LH - y0), 4) + 0.25), ((y - y0) / (LH - y0) * 4) % 1);
    for (let x = 0; x < LW; x += 2) { const yy = y0 + Math.round(Math.sin(x * 0.08 + T * 3) * 2); rect(x, yy, 2, 2, white); } for (let i = 0; i < 14; i++) { const xx = (i * 53 + T * 14) % (LW + 20) - 10, yy = y0 + 12 + (i * 37) % (LH - y0 - 20); rect(xx, yy, 6, 1, mixc(c0, white, 0.45)); } };
  const bigHand = (x, y, s, o = {}) => {
    const wig = o.wig || 0;
    rect(Math.round(x - 26 * s), Math.round(y + 20 * s), Math.round(52 * s), LH, ink); rect(Math.round(x - 25 * s), Math.round(y + 20 * s), Math.round(50 * s), LH, P.skin); rect(Math.round(x + 10 * s), Math.round(y + 20 * s), Math.round(15 * s), LH, P.skinD);
    rect(Math.round(x - 27 * s), Math.round(y + 64 * s), Math.round(54 * s), LH, ink); rect(Math.round(x - 26 * s), Math.round(y + 65 * s), Math.round(52 * s), LH, P.hood); // sleeve
    [[-21, 40], [-7, 48], [7, 46], [21, 38]].forEach(([fx, L], i) => { const c = o.curl ? o.curl * (i === 3 ? 0.4 : 1) : 0; tube([[x + fx * s, y - 16 * s], [x + fx * s, y - (16 + L * (1 - c * 0.5)) * s]], Math.round(6.5 * s), P.skin); put(x + fx * s - 2, y - (16 + L) * s + 4, P.skinL); });
    outE(x, y, 32 * s, 34 * s, P.skin, P.skinD, 0.45); for (let i = 0; i < 3; i++) line(x - 14 * s, y - 6 * s + i * 8 * s, x + 4 * s - i * 6 * s, y - 2 * s + i * 8 * s, P.skinD, 1);
    tube([[x - 28 * s, y + 6 * s], [x - 46 * s, y - 12 * s], [x - 50 * s, y - 32 * s]], Math.round(7 * s), P.skin); // own thumb
    if (o.robo) { const a1 = -1.15 + wig * 0.45, a2 = a1 - 0.35 + wig * 0.7, b0 = [x + 30 * s, y - 4 * s], b1 = [b0[0] + Math.cos(a1) * 24 * s, b0[1] + Math.sin(a1) * 24 * s], b2 = [b1[0] + Math.cos(a2) * 22 * s, b1[1] + Math.sin(a2) * 22 * s];
      rect(Math.round(x + 22 * s), Math.round(y - 12 * s), Math.round(16 * s), Math.round(20 * s), ink); rect(Math.round(x + 23 * s), Math.round(y - 11 * s), Math.round(14 * s), Math.round(18 * s), P.steelD);
      tube([b0, b1], Math.round(7 * s), P.steel); tube([b1, b2], Math.round(6 * s), P.steel); [b0, b1].forEach((b) => { disc(b[0], b[1], 4 * s, ink); disc(b[0], b[1], 3 * s, P.steelL); put(b[0], b[1], ink); }); disc(b2[0], b2[1], 6 * s, ink); disc(b2[0], b2[1], 5 * s, P.steelL);
      if (Math.floor(T * 6) % 2) rect(x + 28 * s, y + 2 * s, 2, 2, P.red); return b2; }
  };
  const sparkleRing = (x, y, t0, n = 6, col = gold) => { const k = T - t0; if (k < 0 || k > 0.6) return; for (let i = 0; i < n; i++) { const a = i / n * TAU, r = 10 + k * 90; disc(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, Math.max(0, 4 - k * 6), col); } };

  // ================= SCENES =================
  // S1 hook (0-3.0): kid with FOUR arms juggling phone/donut/mug/pencil; the goldfish grins on "blame"
  const sceneHook = (end = false) => {
    room(Math.sin(T * 0.5) * 3);
    const grin = on(wd(0, 'fish')) && !end ? 1 : 0;
    fishbowl(212, 304, grin);
    if (grin) popText('!', 212, 256, wd(0, 'fish'), gold, 16);
    const A = fourArms(); kid(135, 186, 1.1, { arms: A, look: grin ? 0.9 : 0, brow: grin ? 1 : 0 });
    A.forEach((a, i) => ITEMS[i](a[1], a[2] - 14));
    if (!end && T < 1.45) { ctext('4 ARMS?', 135, 44, gold, ink, 24, ink); ctext('NEVER.', 135, 74, white, ink, 24, ink); }
  };
  // S2 lineup (3.0-5.3): bird, bat, whale: each counts 4 limbs; a big 6 gets crossed out
  const sceneLine = () => {
    vsky('#9ed0e0', '#f8e6c0', 0, 300); water(300);
    const b0 = wd(1, 'bird'), b1 = wd(1, 'bat'), b2 = wd(1, 'whale'), s6 = wd(1, 'six');
    whale(140, 300 + Math.sin(T * 1.5) * 3, 0.95 * pop(b2) + 0.05, { spout: on(b2) });
    rect(150, 150, 120, 4, ink); rect(150, 151, 120, 2, P.oakD);
    bird(70, 190 + Math.sin(T * 7) * 3, 1.05 * pop(b0), T * 14);
    bat(205, 182, 1.1 * pop(b1), T * 11);
    if (on(b0)) tag('4', 70, 120, b0, gold, 16); if (on(b1)) tag('4', 205, 120, b1, gold, 16); if (on(b2)) tag('4', 230, 238, b2, gold, 16);
    if (on(s6)) { const k = pr(s6, s6 + 0.25); ctext('6?', 135, 48, white, ink, 32, ink); if (k > 0) { line(108, 46, 108 + 56 * k, 46 + 36 * k, P.red, 5); if (k > 0.5) line(164, 46, 164 - 56 * (k - 0.5) * 2, 46 + 36 * (k - 0.5) * 2, P.red, 5); } }
  };
  // S3 tree (5.3-7.6): one fish at the root, branches grow to bird / bat / whale / you
  const sceneTree = () => {
    vsky('#cfe6dc', '#7cc4b0', 0, LH);
    for (let i = 0; i < 10; i++) { const xx = (i * 41 + T * 6) % LW, yy = LH - ((T * 22 + i * 61) % LH); put(xx, yy, white); }
    const t0 = CUT.tree, k = H.ease.out(pr(t0, wd(2, 'fish') + 0.2)), root = [150, 300];
    const W4 = [[66, 74], [204, 74], [66, 182], [204, 182]];
    W4.forEach(([x, y], i) => { const kk = H.clamp(k * 1.3 - i * 0.1); if (kk <= 0) return; const pts = bez(root, [x, 270], [x, y + 36], 16), n = Math.max(1, Math.round(pts.length * kk)); tube(pts.slice(0, n), 3, P.fin); });
    W4.forEach(([x, y], i) => { win(x - 40, y - 34, 80, 70); const on2 = k > 0.3 + i * 0.15; if (i === 0) bird(x - 2, y + 4, 0.62, T * 12); else if (i === 1) bat(x, y + 6, 0.6, T * 10); else if (i === 2) whale(x + 10, y + 6, 0.32); else { const c1 = CY1; CY1 = y + 35; kid(x, y + 8, 0.42, { arms: [] }); CY1 = c1; }
      if (!on2) { for (let yy = y - 33; yy < y + 35; yy++) for (let xx = x - 39; xx < x + 39; xx++) if ((xx + yy) % 2) put(xx, yy, P.wallD); } });
    tik(140, 318, 0.95, T * 3, {}); popText('1 FISH', 135, 372 - 40, wd(2, 'one'), gold, 16);
  };
  // S4 deep time (7.6-10.3): Devonian sunrise, the year counter rolls back to 375 million
  const devon = (sun = 0) => {
    vsky('#f4a07c', '#f8d4a2', 0, 200); disc(200, 150 - sun * 10, 26, C('#fbe0b0')); disc(200, 150 - sun * 10, 20, P.sun);
    poly([[0, 200], [40, 150], [70, 172], [110, 132], [150, 200]], C('#c48a7a')); poly([[120, 200], [170, 160], [210, 176], [270, 146], [270, 200]], C('#b07a70'));
    for (let i = 0; i < 4; i++) { const k = (T * 0.3 + i / 4) % 1; disc(110 + Math.sin(i) * 4 + k * 10, 128 - k * 50, 4 + k * 6, mixc(C('#e8c0b0'), C('#f8d4a2'), k)); }
    water(200);
    for (let i = 0; i < 6; i++) { const x = 10 + i * 48, h = 40 + (i * 17) % 26, sw = Math.sin(T * 1.4 + i) * 3; line(x, 206, x + sw, 206 - h, C('#3e5a3a'), 3); for (let j = 0; j < 4; j++) { line(x + sw * j / 4, 206 - h + j * 9, x + sw * j / 4 - 9, 206 - h + j * 9 + 7, C('#5a7a44'), 2); line(x + sw * j / 4, 206 - h + j * 9, x + sw * j / 4 + 9, 206 - h + j * 9 + 7, C('#5a7a44'), 2); } }
  };
  const sceneTime = () => {
    devon(pr(CUT.time, CUT.crawl));
    const t0 = CUT.time + 0.05, tn = wd(3, 'seventyfive') + 0.3, k = H.ease.out(pr(t0, tn)), v = Math.round(375 * k);
    win(40, 238, 190, 120); const sh = k < 1 ? Math.round(Math.sin(T * 40) * 1) : 0;
    ctext(String(v).padStart(3, '0'), 135 + sh, 254, gold, ink, 40, ink);
    if (on(wd(3, 'million'))) ctext('MILLION', 135, 304, white, ink, 16); if (on(wd(3, 'years'))) ctext('YEARS AGO', 135, 328, white, ink, 12);
    // a ripple in the shallows (the fish is out there)
    const rk = (T * 0.9) % 1; for (let a = 0; a < TAU; a += 0.2) put(70 + Math.cos(a) * rk * 40, 222 + Math.sin(a) * rk * 8, white);
    tik(150, 218 + Math.sin(T * 2) * 2, 0.42, T * 4, {});
  };
  // S5 crawl (10.3-13.6): the fish hauls itself through the shallows on four fins (numbered)
  const sceneCrawl = () => {
    vsky('#f4a07c', '#f8d4a2', 0, 150); disc(60, 96, 18, P.sun); water(150);
    for (let y = 270; y < LH; y++) for (let x = 0; x < LW; x++) { const edge = 270 + Math.sin(x * 0.05) * 5; if (y < edge) continue; dput(x, y, P.mud, P.mudD, (y - 270) / 260 + ((x * 3 + y * 7) % 23 === 0 ? 0.6 : 0)); }
    const prog = pr(CUT.crawl, CUT.wing), x = 120 + prog * 26 + Math.sin(T * 3) * 2, y = 262 + Math.abs(Math.sin(T * 3)) * -3;
    for (let i = 0; i < 6; i++) { const px = x - 50 - i * 26, py = 300 + (i % 2) * 6; if (px < -10) continue; ell(px, py, 5, 3, P.mudD); ell(px + 10, py + 2, 4, 2, P.mudD); }
    tik(x, y, 1.12, T * 3.2, { look: 1 });
    const f = [wd(4, 'four'), wd(4, 'fleshy'), wd(4, 'fins')], spots = [[x - 28 * 1.12 + 20, y + 14 * 1.12 + 26], [x + 36 * 1.12 + 20, y + 14 * 1.12 + 26], [x - 34 * 1.12 + 14, y + 40], [x + 30 * 1.12 + 14, y + 40]];
    if (on(f[0])) [x - 48, x - 22, x + 26, x + 52].forEach((sx, i) => { const ti = f[0] + i * 0.18; if (on(ti)) popText(String(i + 1), H.clamp(sx, 20, 250), 322, ti, gold, 16); });
    if (on(f[2])) popText('4 FINS', 135, 60, f[2], gold, 24);
    for (let i = 0; i < 5; i++) { const k = (T * 1.2 + i / 5) % 1; disc(x - 110 + i * 8, 286 - k * 6, 1 + k * 2, mixc(P.mudL, white, k)); }
  };
  // S6 wing (13.6-14.9): a bird's wing in x-ray: arm bones
  const sceneWing = () => {
    vsky('#86c0e6', '#e8f2f0', 0, LH);
    for (let i = 0; i < 3; i++) { const cx = (i * 110 + T * 18) % 330 - 30, cy = 60 + i * 120; ell(cx, cy, 30, 10, white); ell(cx + 18, cy - 6, 18, 9, white); }
    const xr = on(wd(5, 'wings'));
    bird(168, 268, 1.95, 1.2 + Math.sin(T * 3) * 0.25, xr);
    if (on(wd(5, 'arms'))) tag('ARM', 70, 108, wd(5, 'arms'), gold, 24);
  };
  // S7 flipper (14.9-18.3): a whale flipper in x-ray: five finger bones
  const sceneFlip = () => {
    vsky('#5aa0b0', '#1e4a5a', 0, LH);
    for (let i = 0; i < 12; i++) { const xx = (i * 31) % LW, yy = LH - ((T * 30 + i * 47) % LH); disc(xx, yy, 1 + (i % 2), mixc(P.sea, white, 0.5)); }
    for (let x = 0; x < LW; x += 1) for (let y = 0; y < 26; y++) if (((x - y * 0.4 + T * 9) % 70) < 14 && y < 20) put(x, y, mixc(C('#5aa0b0'), white, 0.25));
    const s = 1, cx = 150, cy = 150 + Math.sin(T * 1.2) * 4;
    outE(cx, cy, 150, 70, P.whale, P.whaleD, 0.35); ell(cx + 10, cy + 46, 140, 24, P.whaleL); for (let i = 0; i < 12; i++) line(cx - 110 + i * 20, cy + 34, cx - 104 + i * 20, cy + 66, C('#9aaab8'), 2);
    eye(cx - 70, cy - 4, 7, -0.4, blinkAt(1.1)); line(cx - 130, cy + 22, cx - 96, cy + 26, ink, 2);
    const sw = Math.sin(T * 2.4) * 0.12, ang = 1.25 + sw, bx = cx + 20, by = cy + 46, L = 210, wd2 = 46;
    const ax = Math.cos(ang), ay = Math.sin(ang), nx = -ay, ny = ax;
    const fp = [[bx + nx * wd2 * 0.5, by + ny * wd2 * 0.5], [bx + ax * L * 0.45 + nx * wd2, by + ay * L * 0.45 + ny * wd2], [bx + ax * L, by + ay * L], [bx + ax * L * 0.5 - nx * wd2 * 0.7, by + ay * L * 0.5 - ny * wd2 * 0.7], [bx - nx * wd2 * 0.5, by - ny * wd2 * 0.5]];
    const xr = on(wd(6, 'arms')), fing = on(wd(6, 'finger'));
    poly(grow(fp, bx + ax * L * 0.4, by + ay * L * 0.4, 2), ink); poly(fp, xr ? P.xr : P.whaleD);
    if (xr) { const p = (u, v) => [bx + ax * L * u + nx * v, by + ay * L * u + ny * v];
      tube([p(0.02, 0), p(0.22, 0)], 7, P.bone); tube([p(0.24, -8), p(0.42, -10)], 4, P.bone); tube([p(0.24, 8), p(0.42, 10)], 4, P.bone);
      const k = fing ? H.clamp((T - wd(6, 'finger') + 0.1) / 0.6) : 0.25;
      for (let f = 0; f < 5; f++) { const v = (f - 2) * 9, n = Math.round(2 + k * (f === 1 || f === 2 ? 6 : 4)); for (let j = 0; j < n; j++) { const q = p(0.46 + j * 0.07, v * (1 - j * 0.06)); disc(q[0], q[1], 3, fing ? gold : P.bone); } }
      if (fing) popText('FINGERS', 135, 46, wd(6, 'finger'), gold, 16); }
    if (xr) tag('ARM', 60, 300, wd(6, 'arms'), gold, 24);
  };
  // S8 same fish (18.3-19.6): you and the fish, side by side, waving the same way
  const sceneSame = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, P.wall, P.sea, H.smooth(110, 160, x + Math.sin(y * 0.05 + T * 2) * 8));
    kid(80, 230, 1.0, { arms: [[1, 140 + Math.sin(T * 9) * 6, 150, 10]], look: 1 });
    tik(196, 292, 0.52, T * 6, { look: -1 });
    if (on(wd(7, 'same'))) { popText('SAME', 135, 52, wd(7, 'same'), gold, 32); popText('FISH!', 135, 90, wd(7, 'fish'), white, 32); sparkleRing(135, 200, wd(7, 'same') - 0.1, 10); }
    else ctext('YOU?', 135, 60, white, ink, 32, ink);
  };
  // S9 embryo (19.6-22.7): a week-4 embryo sprouts two tiny arm buds
  const sceneEmbryo = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, P.rose, P.roseD, Math.hypot(x - 135, y - 220) / 300 + 0.15 * Math.sin(T * 2));
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + T * 0.15, r = 120 + (i % 3) * 18; disc(135 + Math.cos(a) * r, 220 + Math.sin(a) * r * 1.2, 2, C('#f8d0c8')); }
    const bob = Math.sin(T * 1.8) * 4, cx = 135, cy = 210 + bob;
    const body = bez([cx + 20, cy - 30], [cx + 110, cy + 60], [cx - 10, cy + 110], 16).concat(bez([cx - 10, cy + 110], [cx - 70, cy + 120], [cx - 40, cy + 70], 10));
    body.forEach(([x, y], i) => { const r = 40 - i * 1.3; if (r > 3) disc(x, y, r + 1, ink); });
    body.forEach(([x, y], i) => { const r = 40 - i * 1.3; if (r > 3) { disc(x, y, r, P.emb); disc(x + r * 0.3, y + r * 0.3, r * 0.55, P.embD); disc(x - r * 0.2, y - r * 0.25, r * 0.5, P.emb); } });
    outE(cx - 10, cy - 46, 52, 46, P.emb, P.embD, 0.4); for (let i = 0; i < 6; i++) line(cx + 40 - i * 2, cy + i * 14, cx + 50 - i * 3, cy + i * 14 + 4, P.embD, 2);
    eye(cx - 26, cy - 44, 7, 0.3, blinkAt(0.6)); for (let i = -4; i <= 4; i++) put(cx - 26 + i, cy - 22 + (16 - i * i) * 0.12, ink);
    const tb = wd(8, 'buds'), g = on(tb) ? 0.35 + 0.65 * H.ease.back(H.clamp((T - tb + 0.1) / 0.3)) : (on(wd(8, 'two')) ? 0.3 : 0);
    if (g > 0) { ell(cx + 26, cy + 12, 14 * g + 1, 9 * g + 1, ink); ell(cx + 26, cy + 12, 14 * g, 9 * g, P.embD); ell(cx + 58, cy + 22, 16 * g + 1, 10 * g + 1, ink); ell(cx + 58, cy + 22, 16 * g, 10 * g, P.emb, P.embD, 0.4); }
    if (on(tb)) { sparkleRing(cx + 58, cy + 22, tb - 0.1, 6); popText('ARM BUDS', 135, 330, tb, gold, 16); }
    tag('WEEK 4', 135, 44, wd(8, 'week'), white, 16);
  };
  // S10 body plan (22.7-25.3): the build sheet has 2 arm slots and 2 leg slots; arm #3: ERROR
  const scenePlan = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) put(x, y, ((x + Math.floor(T * 6)) % 18 === 0 || y % 18 === 0) ? P.planL : P.plan);
    win(18, 46, 234, 300); ctext('BODY PLAN', 135, 60, gold, ink, 16);
    // little body
    const bx = 70, by = 150; disc(bx, by - 30, 14, ink); disc(bx, by - 30, 12, P.skin); rect(bx - 12, by - 16, 24, 44, ink); rect(bx - 11, by - 15, 22, 42, P.hood);
    line(bx - 12, by - 12, bx - 30, by + 18 + Math.sin(T * 6) * 3, P.hood, 5); line(bx + 12, by - 12, bx + 30, by + 18 - Math.sin(T * 6) * 3, P.hood, 5); line(bx - 6, by + 28, bx - 8, by + 70, C('#3a4a6a'), 6); line(bx + 6, by + 28, bx + 8, by + 70, C('#3a4a6a'), 6);
    const rows = [['ARM', 'x2', green], ['LEG', 'x2', green]]; rows.forEach(([a, b, c], i) => { text(a + ' ' + b, 120, 104 + i * 30, white, ink, 12); text('OK', 214, 104 + i * 30, c, ink, 12); });
    const n = wd(9, 'no'), sec = wd(9, 'second'), bl = Math.floor(T * 5) % 2;
    text('ARM x2', 120, 164, on(n) ? red : (bl ? gold : white), ink, 12); text('?', 214, 164, gold, ink, 12);
    if (on(sec)) line(116, 170, 246, 170, red, 3);
    if (on(n)) { const k = H.clamp((T - n + 0.1) / 0.15), sc = 1.6 - 0.6 * k; const w = Math.round(150 * sc), h = Math.round(44 * sc); win(135 - w / 2, 250 - h / 2, w, h); ctext('ERROR', 135, 250 - 8, red, ink, 16); }
    if (on(wd(9, 'pair'))) text('NO SLOT', 136, 196, red, ink, 12);
  };
  // S11 brain (25.3-27.3): the brain is "weirdly ready": it lifts weights
  const sceneBrain = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, P.gym, P.gymD, y / LH + ((x >> 4) % 2) * 0.12);
    rect(0, 330, LW, LH, P.oakD); for (let x = 0; x < LW; x += 30) rect(x, 330, 2, LH, P.oakDD); rect(0, 328, LW, 3, ink);
    const lift = 0.5 + 0.5 * Math.sin(T * 5), cx = 135, cy = 220 - lift * 8;
    const by = cy - 70 - lift * 26; line(cx - 50, cy - 6, cx - 70, by + 6, P.brainD, 5); line(cx + 50, cy - 6, cx + 70, by + 6, P.brainD, 5);
    rect(30, by - 2, 210, 6, ink); rect(30, by - 1, 210, 4, P.steel); [[22, 18], [232, 18]].forEach(([x]) => { rect(x - 2, by - 22, 18, 46, ink); rect(x - 1, by - 21, 16, 44, P.steelD); rect(x + 2, by - 18, 4, 38, P.steelL); });
    outE(cx, cy, 62, 50, P.brain, P.brainD, 0.4); for (let i = 0; i < 7; i++) { const pts = []; for (let j = 0; j < 9; j++) pts.push([cx - 50 + j * 12, cy - 36 + i * 11 + Math.sin(j * 1.7 + i) * 5]); for (let j = 0; j + 1 < pts.length; j++) if ((i + j) % 3) line(pts[j][0], pts[j][1], pts[j + 1][0], pts[j + 1][1], P.brainD, 1); }
    line(cx, cy - 48, cx, cy + 46, P.brainD, 2);
    eye(cx - 18, cy - 4, 7, 0, blinkAt(0.5)); eye(cx + 18, cy - 4, 7, 0, blinkAt(0.5)); line(cx - 28, cy - 16, cx - 10, cy - 12, ink, 2); line(cx + 28, cy - 16, cx + 10, cy - 12, ink, 2);
    for (let i = -6; i <= 6; i++) put(cx + i, cy + 16 + (36 - i * i) * 0.12, ink);
    tube([[cx - 18, cy + 46], [cx - 22, 326]], 4, P.brainD); tube([[cx + 18, cy + 46], [cx + 22, 326]], 4, P.brainD);
    const sw = (T * 2) % 1; disc(cx + 66, cy - 40 + sw * 30, 3, C('#bfe6f6'));
    if (on(wd(10, 'ready'))) { popText('READY!', 135, 46, wd(10, 'ready'), gold, 24); sparkleRing(cx, cy, wd(10, 'ready') - 0.1, 8); }
  };
  // S12 hand (27.3-): a hand wearing a robot third thumb; 2024
  const lab = () => { for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, P.lab, P.labD, y / LH + ((y >> 5) % 2) * 0.1); };
  const sceneHand = () => {
    lab(); const b = bigHand(128, 240 + Math.sin(T * 2) * 3, 1.9, { robo: true, wig: Math.sin(T * 4) });
    popText('2024', 135, 46, wd(11, 'twenty'), gold, 32);
  };
  // S13 crowd: 596 people fill the grid
  const sceneCrowd = () => {
    lab(); win(20, 40, 230, 54); const t0 = CUT.crowd, k = H.ease.out(pr(t0, CUT.robo - 0.1)), n = Math.round(596 * k);
    ctext(String(n), 135, 52, gold, ink, 24); text('PEOPLE', 20 + 230 / 2 - 36, 80, white, ink, 8);
    const cols = 20, cs = 12.4; for (let i = 0; i < n; i++) { const c = i % cols, r = Math.floor(i / cols), x = 12 + c * cs + (r % 2) * 3, y = 108 + r * 8.6; if (y > 470) break; const col = [P.hood, P.orange, P.bird, P.fin, P.brainD][i % 5]; rect(x - 3, y + 2, 8, 5, col); disc(x + 1, y, 3, [P.skin, P.skinD, C('#8a5638')][i % 3]); }
  };
  // S14 robot thumb close-up wiggle
  const sceneRobo = () => { lab(); const p = bigHand(116, 232, 2.3, { robo: true, wig: Math.sin(T * 7) * 1.1 }); if (on(wd(11, 'thumb'))) { const tp = wd(11, 'thumb'); sparkleRing(p[0], p[1], tp - 0.1, 6); tag('THUMB #3', 135, 44, tp, gold, 16); } };
  // S15 98%: the hand grabs a cube with the robot thumb; progress bar to 98 %, under a minute
  const scenePct = () => {
    lab(); rect(0, 340, LW, LH, P.oak); rect(0, 338, LW, 3, ink);
    const t0 = CUT.pct, k = H.ease.out(pr(t0, wd(12, 'percent') + 0.2));
    // stack of cubes
    const lift = H.smooth(0.35, 0.8, (T - t0) / 1.9);
    [[40, 316], [40, 290]].forEach(([x, y]) => { rect(x - 13, y - 13, 26, 26, ink); rect(x - 12, y - 12, 24, 24, P.cube); rect(x + 4, y - 12, 8, 24, P.cubeD); });
    const p = bigHand(150, 262 - lift * 20, 1.5, { robo: true, wig: -0.4 + lift * 0.6 }); const cx = p[0] + 2, cy = p[1] + 12;
    rect(cx - 13, cy - 13, 26, 26, ink); rect(cx - 12, cy - 12, 24, 24, P.orange); rect(cx + 4, cy - 12, 8, 24, C('#c8602a'));
    win(28, 40, 214, 70); const v = Math.round(98 * k); ctext(v + '%', 135, 50, k >= 1 ? gold : white, ink, 24); rect(42, 84, 186, 12, ink); rect(43, 85, Math.round(184 * k * 0.98), 10, green);
    if (on(wd(12, 'minute'))) tag('< 1 MIN', 135, 122, wd(12, 'minute'), white, 12);
    if (k >= 1) sparkleRing(135, 64, wd(12, 'percent') + 0.2, 8);
  };
  // S16 end (34.3-): back in the room: two arms; ghost arms appear, then the loop snaps back to four
  const sceneEnd = () => {
    room(Math.sin(T * 0.5) * 3); fishbowl(212, 304, 0);
    const tg = wd(13, 'two') - 0.1, loop = DURATION - 0.55;
    if (T >= loop) { sceneHook(true); return; }
    const A = fourArms(); const g = on(tg) ? [[0, A[0][1], A[0][2]], [1, A[1][1], A[1][2]]] : [];
    kid(135, 186, 1.1, { arms: [[2, A[2][1], A[2][2], A[2][3]], [3, A[3][1], A[3][2], A[3][3]]], ghost: g, look: Math.sin(T * 2) * 0.6, brow: on(tg) ? 1 : 0, mouth: on(tg) ? 'o' : null });
    ITEMS[2](A[2][1], A[2][2] - 14); ITEMS[3](A[3][1], A[3][2] - 14);
    if (on(wd(13, 'what'))) { win(70, 40, 130, 40); ctext('YOU?', 135, 52, gold, ink, 16); }
  };
  const ORDER = [['hook', sceneHook], ['line', sceneLine], ['tree', sceneTree], ['time', sceneTime], ['crawl', sceneCrawl], ['wing', sceneWing], ['flip', sceneFlip], ['same', sceneSame], ['embryo', sceneEmbryo], ['plan', scenePlan], ['brain', sceneBrain], ['hand', sceneHand], ['crowd', sceneCrowd], ['robo', sceneRobo], ['pct', scenePct], ['end', sceneEnd]];
  const TR = { line: 'cut', tree: 'mos', time: 'iris', crawl: 'cut', wing: 'cut', flip: 'mos', same: 'iris', embryo: 'mos', plan: 'cut', brain: 'iris', hand: 'mos', crowd: 'cut', robo: 'cut', pct: 'mos', end: 'iris' };
  const PUNCH = [0.3, wd(0, 'fish'), wd(1, 'six'), wd(2, 'fish'), wd(3, 'million'), wd(4, 'fins'), wd(5, 'arms'), wd(6, 'finger'), wd(7, 'same'), wd(8, 'buds'), wd(9, 'no'), wd(10, 'ready'), wd(11, 'twenty'), CUT.crowd, wd(11, 'thumb'), wd(12, 'percent'), wd(12, 'minute'), wd(13, 'extra')];
  const tick12 = (t) => Math.floor(t * 12 + 1e-6) / 12;
  function explainer(ctx, W, H_, t) {
    T = tick12(t); CX0 = 0; CX1 = LW; CY0 = 0; CY1 = LH; buf.fill(0);
    let cur = ORDER[0]; ORDER.forEach((o) => { if (o[0] !== 'hook' && T >= CUT[o[0]] - 0.04) cur = o; });
    cur[1]();
    Object.keys(TR).forEach((id) => { const d = Math.abs(T - CUT[id]), w = 0.17; if (d >= w) return; if (TR[id] === 'mos') mosaic(Math.max(1, Math.round(12 - d / w * 11))); else if (TR[id] === 'iris') iris(Math.max(0.3, d / w), 135, 210); });
    if (!explainer.lc) { explainer.lc = document.createElement('canvas'); explainer.lc.width = LW; explainer.lc.height = LH; }
    explainer.lc.getContext('2d').putImageData(new ImageData(buf, LW, LH), 0, 0);
    let pz = 0; PUNCH.forEach((p) => { const d = t - p + 0.05; if (d > 0 && d < 0.5) pz = Math.max(pz, 0.05 * Math.sin(Math.min(1, d / 0.12) * Math.PI / 2) * (1 - d / 0.5)); });
    const mid = Math.abs(t - wd(7, 'same')) < 0.6 ? 0.04 : 0;
    const z = 1.05 + 0.015 * Math.sin(t * 0.6) + pz + mid, dx = Math.sin(t * 0.9) * 10, dy = Math.cos(t * 0.7) * 8;
    ctx.save(); ctx.fillStyle = '#1a1020'; ctx.fillRect(0, 0, W, H_); ctx.imageSmoothingEnabled = false;
    ctx.translate(W / 2 + dx, H_ / 2 + dy); ctx.scale(z, z); ctx.drawImage(explainer.lc, -W / 2, -H_ / 2, W, H_); ctx.restore();
    captions(ctx, W, t);
  }
  // ================= SOUND (kit accents; real recordings are layered by sound.py) =================
  function scoreSound(k) {
    const sq = (t, f, dur, gain, pan) => k.tone(t, { f, type: 'square', dur, gain, a: 0.001, hold: dur * 0.6, pan });
    for (let i = 0; i < 8; i++) k.play('swish', 0.1 + i * 0.36, { dur: 0.18, gain: 0.16, minor: true, pan: i % 2 ? 0.5 : -0.5 });
    k.play('select', wd(0, 'four'), { gain: 0.35 }); k.play('blip', wd(0, 'fish'), { gain: 0.4 });
    k.play('pop', wd(1, 'bird'), { gain: 0.35 }); k.play('pop', wd(1, 'bat'), { f: 700, gain: 0.35 }); k.play('pop', wd(1, 'whale'), { f: 500, gain: 0.35 }); k.play('error', wd(1, 'six'), { f: 'E4', gain: 0.4 });
    k.play('powerup', wd(2, 'all'), { gain: 0.25 }); k.play('ding', wd(2, 'fish'), { f: 'G5', gain: 0.3 });
    for (let i = 0; i < 14; i++) k.play('tick', CUT.time + 0.08 + i * 0.13, { gain: 0.4, minor: true }); k.play('select', wd(3, 'seventyfive') + 0.3, { gain: 0.4 }); k.play('ding', wd(3, 'million'), { f: 'C5', gain: 0.3 });
    [0, 1, 2, 3].forEach((i) => k.play('count', wd(4, 'four') + i * 0.18, { gain: 0.35 })); k.play('success', wd(4, 'fins'), { f: 'C6', gain: 0.3 });
    k.play('whoosh', CUT.wing, { dur: 0.3, gain: 0.3 }); k.play('shutter', wd(5, 'wings'), { gain: 0.35 }); k.play('ding', wd(5, 'arms'), { f: 'E5', gain: 0.35 });
    k.play('shutter', wd(6, 'arms'), { gain: 0.35 }); for (let i = 0; i < 5; i++) sq(wd(6, 'finger') + i * 0.08, 600 + i * 130, 0.06, 0.04, 0.3);
    k.play('impact', wd(7, 'same') - 0.04, { gain: 0.5 }); k.play('success', wd(7, 'fish'), { f: 'C6', gain: 0.4 }); k.play('sparkle', wd(7, 'same'), { n: 6, gain: 0.35 });
    k.play('pop', wd(8, 'buds'), { gain: 0.45 }); k.play('pop', wd(8, 'buds') + 0.12, { f: 900, gain: 0.35 }); k.play('sparkle', wd(8, 'buds'), { n: 5, gain: 0.3 });
    k.play('boot', CUT.plan, { gain: 0.25 }); k.play('error', wd(9, 'no'), { f: 'C4', gain: 0.5 }); k.play('buzz', wd(9, 'pair'), { gain: 0.25 });
    k.play('powerup', wd(10, 'ready'), { gain: 0.4 }); k.play('sparkle', wd(10, 'ready'), { n: 6, gain: 0.3 });
    k.play('select', wd(11, 'twenty'), { gain: 0.4 }); for (let i = 0; i < 16; i++) k.play('tick', CUT.crowd + i * 0.08, { gain: 0.35, minor: true }); k.play('ding', wd(11, 'thumb'), { f: 'E5', gain: 0.35 });
    for (let i = 0; i < 12; i++) k.play('count', CUT.pct + 0.1 + i * 0.12, { gain: 0.22, minor: true }); k.play('success', wd(12, 'percent'), { f: 'C6', gain: 0.4 });
    k.play('whoosh', wd(13, 'two'), { dur: 0.35, gain: 0.3 }); k.play('sparkle', wd(13, 'extra'), { n: 5, gain: 0.3 }); k.play('powerup', DURATION - 0.55, { gain: 0.3 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W0; window.VIDEO_H = H0;
})();
