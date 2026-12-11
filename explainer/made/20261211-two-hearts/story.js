// ================= 16-Bit Pixel Odyssey, vertical 1080x1920: "How did a girl live 10 years with 2 hearts?" (piggyback heart transplant) =================
// 270x480 hand-placed pixel buffer, scaled x4 nearest-neighbour, 12 fps game tick, Bayer dither, RPG windows in dusty teal.
// Palette for this film: warm clinic cream, teal tiles, brick-red hearts, dusk ward window (no neon, no glow lines).
// Camera (drift + punch) is applied to the whole pixel frame; word-synced captions are drawn on top, outside the camera.
// Unattended run: no storyboard step (Ashu's Telegram Publish button is the gate).
(function () {
  const PH = [{"s":0.25,"e":3.29,"text":"You can live with two hearts. One girl did, for ten years.","words":[["you",0.25],["can",0.46],["live",0.66],["with",0.94],["two",1.22],["hearts",1.42],["one",1.84],["girl",2.05],["did",2.32],["for",2.53],["ten",2.74],["years",2.95]]},{"s":3.73,"e":5.83,"text":"At two years old, her own heart was failing.","words":[["at",3.73],["two",3.86],["years",4.04],["old",4.35],["her",4.53],["own",4.72],["heart",4.9],["was",5.21],["failing",5.4]]},{"s":5.98,"e":7.45,"text":"So surgeons didn't take it out.","words":[["so",5.98],["surgeons",6.1],["didnt",6.59],["take",6.9],["it",7.14],["out",7.27]]},{"s":8.4,"e":10.63,"text":"They stitched a donor heart in, right beside it.","words":[["they",8.4],["stitched",8.64],["a",9.11],["donor",9.16],["heart",9.46],["in",9.75],["right",9.87],["beside",10.16],["it",10.52]]},{"s":10.83,"e":12.73,"text":"Doctors call it a piggyback transplant.","words":[["doctors",10.83],["call",11.23],["it",11.46],["a",11.58],["piggyback",11.64],["transplant",12.15]]},{"s":12.88,"e":14.6,"text":"The new heart did the hard pumping,","words":[["the",12.88],["new",13.06],["heart",13.25],["did",13.55],["the",13.74],["hard",13.92],["pumping",14.17]]},{"s":14.71,"e":16.1,"text":"so the old one could rest.","words":[["so",14.71],["the",14.85],["old",15.06],["one",15.26],["could",15.47],["rest",15.82]]},{"s":16.4,"e":18.34,"text":"Two hearts, each keeping its own beat.","words":[["two",16.4],["hearts",16.59],["each",16.98],["keeping",17.24],["its",17.69],["own",17.89],["beat",18.08]]},{"s":19.29,"e":20.38,"text":"Then came the twist.","words":[["then",19.29],["came",19.56],["the",19.84],["twist",20.04]]},{"s":20.58,"e":23.68,"text":"Her anti-rejection drugs were making her seriously ill.","words":[["her",20.58],["antirejection",20.78],["drugs",21.66],["were",21.99],["making",22.26],["her",22.67],["seriously",22.87],["ill",23.48]]},{"s":23.76,"e":26.6,"text":"So doctors checked her old heart. It had healed.","words":[["so",23.76],["doctors",23.91],["checked",24.43],["her",24.95],["old",25.18],["heart",25.4],["it",25.78],["had",25.93],["healed",26.15]]},{"s":26.91,"e":29.43,"text":"They took the spare out, and her own heart took over.","words":[["they",26.91],["took",27.16],["the",27.41],["spare",27.59],["out",27.9],["and",28.08],["her",28.26],["own",28.45],["heart",28.63],["took",28.94],["over",29.18]]},{"s":30.36,"e":32.77,"text":"So if you had two hearts, would you keep the spare?","words":[["so",30.36],["if",30.49],["you",30.61],["had",30.8],["two",30.98],["hearts",31.17],["would",31.53],["you",31.84],["keep",32.03],["the",32.27],["spare",32.46]]}];
  const BEATS = PH.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const DURATION = PH[PH.length - 1].e + 1.0;
  const wd = (i, w, n = 0) => { const r = PH[i].words.filter((x) => x[0] === w)[n]; if (!r) throw new Error('missing word ' + i + ' ' + w); return r[1]; };
  // scene cuts sit in the pauses between phrases
  const CUT = { fail: 3.5, menu: 5.9, stitch: 7.9, piggy: 10.73, pump: 12.8, ecg: 16.25, twist: 18.8, heal: 23.72, bye: 26.75, end: 29.9 };
    const LW = 270, LH = 480, W0 = 1080, H0 = 1920;
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
  const bay = (x, y) => BAYER[(y & 3) * 4 + (x & 3)];
  const C = (h) => H.hex(h);
  const ink = C('#1a1020'), white = C('#fbf6ee'), gold = C('#ffd24a'), grey = C('#a8a8c8'), red = C('#e8423a'), green = C('#5ad070'), blue = C('#5aa8ec'), blueL = C('#b4e0ff');
  const WB = ['#2f6e74', '#2a6268', '#24565c', '#1e4a50', '#183e44', '#13343a'].map(C);
  let T = 0;
  const buf = new Uint8ClampedArray(LW * LH * 4);
  const put = (x, y, c) => { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= LW || y >= LH) return; const i = (y * LW + x) * 4; buf[i] = c[0]; buf[i + 1] = c[1]; buf[i + 2] = c[2]; buf[i + 3] = 255; };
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
  // ---------- palette for this film: warm clinic, dusty teal, brick red (no neon) ----------
  const P = {
    wall: '#efe2c8', wall2: '#e2d0ae', tile: '#7fa8a0', tile2: '#6a948c', tileL: '#9cc2b8', floor: '#b88e6a',
    navy: C('#1d2742'), navy2: C('#26325a'), rib: C('#8a9cc0'), ribD: C('#5d6d94'),
    hNew: C('#e0453c'), hNewD: C('#a82c30'), hNewL: C('#ff8a72'),
    hOld: C('#b65a62'), hOldD: C('#7e3a46'), hOldL: C('#d99098'),
    vein: C('#5a78c0'), veinD: C('#3c5690'),
    skin: C('#f0c39c'), skinD: C('#d49a74'), hair: C('#4a2e22'), hairL: C('#6e4632'),
    gown: C('#9cc4dc'), gownD: C('#7aa2bc'), gownDot: C('#c8e0ee'),
    sheet: C('#f6f2e8'), sheetD: C('#d8d0c0'), metal: C('#b8bcc8'), metalD: C('#7e8292'),
    cool: C('#f2f2f6'), coolD: C('#c4c8d4'), coolB: C('#3c7ac0'), purple: C('#8a5ab0'), purpleL: C('#c49ae0'),
    pill: C('#f0a040'), pillD: C('#c07420'), cap: C('#fbf6ee'),
  };
  const beatK = (rate, ph = 0) => { const f = ((T * rate + ph) % 1 + 1) % 1; return Math.exp(-f * 9) + 0.45 * Math.exp(-Math.abs(f - 0.22) * 22); };

  // ---------- heart sprite ----------
  // o: { cols:[c,d,l], mood:'ok'|'sleep'|'tired'|'strong'|'happy'|'worry', rate, amp, ph, face:true }
  const heart = (cx, cy, s, o = {}) => {
    const [c, d, l] = o.cols || [P.hNew, P.hNewD, P.hNewL];
    const k = 1 + (o.amp == null ? 0.07 : o.amp) * beatK(o.rate || 1.2, o.ph || 0);
    const S = s * k;
    // vessels on top (aorta stub + vein stub)
    const vx1 = cx + S * 0.12, vx2 = cx - S * 0.38, vy = cy - S * 0.62;
    rect(Math.round(vx1 - S * 0.16) - 1, Math.round(vy - S * 0.5) - 1, Math.round(S * 0.32) + 2, Math.round(S * 0.5) + 2, ink);
    rect(Math.round(vx1 - S * 0.16), Math.round(vy - S * 0.5), Math.round(S * 0.32), Math.round(S * 0.5), C('#d0605a'));
    ell(vx1 + S * 0.22, vy - S * 0.5, S * 0.34 + 1, S * 0.14 + 1, ink); ell(vx1 + S * 0.22, vy - S * 0.5, S * 0.34, S * 0.14, C('#d0605a'));
    rect(Math.round(vx2 - S * 0.12) - 1, Math.round(vy - S * 0.36) - 1, Math.round(S * 0.24) + 2, Math.round(S * 0.4) + 2, ink);
    rect(Math.round(vx2 - S * 0.12), Math.round(vy - S * 0.36), Math.round(S * 0.24), Math.round(S * 0.4), P.vein);
    const lobes = [{ e: [cx - S * 0.5, cy - S * 0.28, S * 0.58, S * 0.55], c, d, l: 0.25 }, { e: [cx + S * 0.5, cy - S * 0.28, S * 0.58, S * 0.55], c, d, l: 0.25 }];
    const tip = { p: [[cx - S * 1.06, cy - S * 0.2], [cx + S * 1.06, cy - S * 0.2], [cx + S * 0.2, cy + S * 0.95], [cx, cy + S * 1.12], [cx - S * 0.2, cy + S * 0.95]], c };
    shapes([tip, ...lobes], 1);
    poly([[cx - S * 1.0, cy - S * 0.22], [cx + S * 1.0, cy - S * 0.22], [cx + S * 0.18, cy + S * 0.9], [cx, cy + S * 1.05], [cx - S * 0.18, cy + S * 0.9]], c);
    // shading on the right/bottom with dither, highlight top-left
    for (let y = Math.floor(cy - S * 0.2); y < cy + S * 1.05; y++) for (let x = Math.floor(cx + S * 0.1); x < cx + S * 1.0; x++) { const i = (y * LW + x) * 4; if (x < 0 || y < 0 || x >= LW || y >= LH) continue; if (buf[i] === c[0] && buf[i + 1] === c[1] && buf[i + 2] === c[2]) { const a = H.clamp((x - cx) / (S * 0.9) + (y - cy) / (S * 2.2)); if (a > bay(x, y) + 0.25) put(x, y, d); } }
    ell(cx - S * 0.62, cy - S * 0.45, Math.max(1.5, S * 0.16), Math.max(1, S * 0.1), l);
    put(cx - S * 0.72, cy - S * 0.5, white);
    // septum crease
    line(cx + S * 0.05, cy - S * 0.1, cx + S * 0.22, cy + S * 0.7, d);
    if (o.face === false) return { S };
    const mood = o.mood || 'ok', er = Math.max(2, Math.round(S * 0.11)), ex = S * 0.34, ey = cy + S * 0.05;
    const blink = ((T + (o.ph || 0) * 3) % 3.1) > 2.95;
    [-1, 1].forEach((sg) => {
      const x = Math.round(cx + sg * ex), y = Math.round(ey);
      if (mood === 'sleep' || blink) { line(x - er, y, x + er, y, ink, Math.max(1, Math.round(er / 2))); return; }
      if (mood === 'happy') { line(x - er, y + 1, x, y - er + 1, ink, 2); line(x, y - er + 1, x + er, y + 1, ink, 2); return; }
      disc(x, y, er + 1, ink); disc(x, y, er, white); disc(x + (o.look || 0), y + 1, Math.max(1, er * 0.6), ink); put(x - er * 0.3, y - er * 0.4, white);
      if (mood === 'tired') for (let xx = x - er - 1; xx <= x + er + 1; xx++) for (let yy = y - er - 1; yy <= y - 1; yy++) if ((xx - x) ** 2 + (yy - y) ** 2 <= (er + 1) ** 2) put(xx, yy, d);
      if (mood === 'strong') line(x - sg * er * 1.4, y - er * 2.2, x + sg * er * 0.8, y - er * 1.5, ink, 2);
      if (mood === 'worry') line(x - sg * er * 1.2, y - er * 1.6, x + sg * er, y - er * 2.2, ink, 2);
    });
    const my = Math.round(ey + S * 0.3);
    if (mood === 'happy' || mood === 'strong') { ell(cx, my, S * 0.16, S * 0.1, ink); ell(cx, my - 1, S * 0.12, S * 0.05, d); }
    else if (mood === 'tired' || mood === 'worry') { line(cx - S * 0.12, my + 1, cx, my - 1, ink); line(cx, my - 1, cx + S * 0.12, my + 1, ink); }
    else if (mood === 'sleep') ell(cx, my, Math.max(1.5, S * 0.06), Math.max(1.5, S * 0.07), ink);
    else line(cx - S * 0.1, my, cx + S * 0.1, my, ink);
    return { S };
  };
  const glove = (x, y, r = 3) => { disc(x, y, r + 1, ink); disc(x, y, r, white); };
  const limb = (x0, y0, x1, y1, r = 3) => { line(x0, y0, x1, y1, ink, 2); glove(x1, y1, r); };
  const leg = (x0, y0, x1, y1) => { line(x0, y0, x1, y1, ink, 2); rect(Math.round(x1) - 4, Math.round(y1) - 1, 7, 4, ink); rect(Math.round(x1) - 3, Math.round(y1), 5, 2, C('#e85a50')); };
  const zzz = (x, y) => { const f = (T * 0.8) % 1; ['z', 'Z', 'Z'].forEach((s, i) => { const k = (f + i / 3) % 1; text(s, Math.round(x + k * 14 + i * 2), Math.round(y - k * 26), white, ink, i === 0 ? 8 : 8 + 4 * (i)); }); };
  const sweat = (x, y, ph) => { const f = ((T * 1.6 + ph) % 1); const yy = Math.round(y + f * 14); ell(x, yy, 2.5, 3.5, ink); ell(x, yy, 1.5, 2.5, C('#b4e0ff')); put(x, yy - 1, white); };

  // ---------- backdrops ----------
  const clinic = (pan = 0) => {
    vsky(P.wall, P.wall2, 0, 300);
    // window strips / poster to give depth (parallax)
    for (let x = 0; x < LW; x++) { const xx = (x + pan * 0.3) % 90; if (xx < 2) for (let y = 0; y < 270; y++) put(x, y, C('#d8c49c')); }
    // dado rail + tiles
    for (let y = 300; y < LH; y++) for (let x = 0; x < LW; x++) { const tx = Math.floor((x + pan) / 18), ty = Math.floor((y - 300) / 18), gx = ((x + pan) % 18 + 18) % 18, gy = (y - 300) % 18; put(x, y, gx === 0 || gy === 0 ? C(P.tile2) : ((tx + ty) & 1) ? C(P.tile) : C(P.tileL)); }
    rect(0, 296, LW, 5, C('#8a6a4a')); rect(0, 296, LW, 1, C('#b48c64'));
  };
  const chestBG = () => { // inside the chest: navy cavity with ribs gently breathing
    const br = Math.sin(T * 1.8) * 2;
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, P.navy, P.navy2, 0.25 + 0.2 * Math.sin(x * 0.05 + y * 0.03));
    for (let k = 0; k < 8; k++) { const y0 = 40 + k * 46 + br; for (const sg of [-1, 1]) { for (let i = 0; i <= 60; i++) { const u = i / 60, x = 135 + sg * (14 + u * 128), y = y0 + Math.sin(u * Math.PI * 0.9) * 22 + u * 10; rect(Math.round(x) - 1, Math.round(y) - 3, 3, 7, P.ribD); rect(Math.round(x) - 1, Math.round(y) - 2, 3, 4, P.rib); } } }
    rect(127, 0, 16, LH, P.ribD); rect(129, 0, 12, LH, P.rib); for (let y = 10; y < LH; y += 22) rect(127, y + br, 16, 2, P.ribD);
  };
  const ward = () => { // hospital room for the bed scenes
    vsky('#e8d8bc', '#d4c09c', 0, 320);
    // window with dusk sky
    rect(28, 50, 96, 92, ink); vsky('#7a8ab4', '#e8a88a', 52, 140, 30, 122); for (let y = 52; y < 140; y++) { put(76, y, C('#c8b494')); put(77, y, C('#c8b494')); } rect(30, 95, 92, 2, C('#c8b494'));
    const cx = ((T * 3) % 120) + 20; ell(Math.min(118, cx), 70, 10, 3, C('#f0c8b0'));
    // IV pole
    rect(226, 40, 3, 250, P.metalD); rect(214, 40, 28, 3, P.metalD); ell(218, 62, 7, 12, ink); ell(218, 62, 6, 11, C('#dcecf4')); rect(214, 64, 9, 9, C('#b4d4e4'));
    for (let y = 300; y < LH; y++) for (let x = 0; x < LW; x++) put(x, y, ((x >> 3) + (y >> 3)) & 1 ? C('#b89c7c') : C('#a88c6c'));
  };
  const hpBar = (x, y, w, v, label, col) => { win(x, y, w, 30); text(label, x + 8, y + 7, white, ink, 8); const bx = x + 8, by = y + 18, bw = w - 16; rect(bx - 1, by - 1, bw + 2, 8, ink); rect(bx, by, bw, 6, C('#3a2030')); const fw = Math.round(bw * H.clamp(v)); rect(bx, by, fw, 6, col); rect(bx, by, fw, 2, mixc(col, white, 0.4)); };

  // ---------- the girl (front view, upper body) ----------
  // o: { age:'kid'|'tod', mood, xray:true, hearts:fn(cx,cy) }
  const girl = (cx, cy, R, o = {}) => {
    const br = Math.round(Math.sin(T * 1.9) * 1.5);
    const tw = R * (o.twK || 1.75), th = R * (o.thK || 2.4), ty = cy + R * 0.82 + br;
    // torso (gown)
    const tor = [[cx - tw * 0.42, ty], [cx + tw * 0.42, ty], [cx + tw * 0.56, ty + th * 0.25], [cx + tw * 0.6, ty + th], [cx - tw * 0.6, ty + th], [cx - tw * 0.56, ty + th * 0.25]];
    shapes([{ p: tor, c: P.gown }], 1);
    for (let y = Math.floor(ty); y < ty + th; y++) for (let x = Math.floor(cx - tw * 0.6); x < cx + tw * 0.6; x++) { const i = (y * LW + x) * 4; if (x < 0 || y < 0 || x >= LW || y >= LH) continue; if (buf[i] === P.gown[0] && buf[i + 1] === P.gown[1]) { if (((x + 2 * y) % 13) === 0 && (y % 6) === 0) put(x, y, P.gownDot); else if (x > cx + tw * 0.28 && 0.5 > bay(x, y)) put(x, y, P.gownD); } }
    // neck + collar
    rect(Math.round(cx - R * 0.22), Math.round(cy + R * 0.6 + br), Math.round(R * 0.44), Math.round(R * 0.4), P.skinD);
    line(cx - R * 0.5, ty + 1, cx, ty + R * 0.35, P.gownD, 2); line(cx + R * 0.5, ty + 1, cx, ty + R * 0.35, P.gownD, 2);
    if (o.xray) { // see-through chest window: draw glass first, then its border (lesson 2026-12-07)
      const wx0 = Math.round(cx - tw * 0.46), wx1 = Math.round(cx + tw * 0.46), wy0 = Math.round(ty + R * (o.w0 || 0.5)), wy1 = Math.round(ty + th * (o.w1 || 0.86));
      for (let y = wy0; y < wy1; y++) for (let x = wx0; x < wx1; x++) { const cr = 6, ddx = Math.max(0, wx0 + cr - x, x - (wx1 - cr - 1)), ddy = Math.max(0, wy0 + cr - y, y - (wy1 - cr - 1)); if (ddx * ddx + ddy * ddy > cr * cr) continue; dput(x, y, P.navy, P.navy2, 0.3); }
      for (let k = 0; k < 4; k++) { const y0 = wy0 + 12 + k * ((wy1 - wy0 - 16) / 4); for (const sg of [-1, 1]) for (let i = 0; i <= 30; i++) { const u = i / 30, x = cx + sg * (6 + u * (tw * 0.42)), y = y0 + Math.sin(u * 2.6) * 7; if (x <= wx0 + 1 || x >= wx1 - 2) continue; rect(Math.round(x), Math.round(y), 2, 2, P.ribD); } }
      rect(Math.round(cx - 2), wy0 + 2, 4, wy1 - wy0 - 4, P.ribD);
      if (o.hearts) o.hearts(cx, (wy0 + wy1) / 2, wx1 - wx0);
      for (let x = wx0 + 6; x < wx1 - 6; x++) { put(x, wy0 - 1, ink); put(x, wy1, ink); put(x, wy0, C('#b8d8ec')); }
      for (let y = wy0 + 6; y < wy1 - 6; y++) { put(wx0 - 1, y, ink); put(wx1, y, ink); put(wx0, y, C('#b8d8ec')); }
    }
    // head
    const hy = cy + br * 0.5;
    ell(cx - R * 0.95, hy + R * 0.08, R * 0.2 + 1, R * 0.26 + 1, ink); ell(cx + R * 0.95, hy + R * 0.08, R * 0.2 + 1, R * 0.26 + 1, ink);
    ell(cx - R * 0.95, hy + R * 0.08, R * 0.2, R * 0.26, P.skin, P.skinD); ell(cx + R * 0.95, hy + R * 0.08, R * 0.2, R * 0.26, P.skin, P.skinD);
    // back hair (bob)
    ell(cx, hy - R * 0.05, R * 1.12 + 1, R * 1.05 + 1, ink); ell(cx, hy - R * 0.05, R * 1.12, R * 1.05, P.hair, null);
    rect(Math.round(cx - R * 1.12), Math.round(hy), Math.round(R * 2.24), Math.round(R * 0.62), P.hair);
    ell(cx, hy + R * 0.06, R * 0.92 + 1, R * 0.96 + 1, ink); ell(cx, hy + R * 0.06, R * 0.92, R * 0.96, P.skin, P.skinD, 0.45);
    // fringe
    for (let y = Math.floor(hy - R * 1.05); y < hy - R * 0.22; y++) for (let x = Math.floor(cx - R * 1.0); x < cx + R * 1.0; x++) { const dx = (x - cx) / (R * 1.0), dy = (y - hy) / R; if (dx * dx + dy * dy > 1.05) continue; const edge = hy - R * 0.32 + Math.abs(Math.sin((x - cx) * 0.35)) * R * 0.12; if (y < edge) put(x, y, ((x * 3 + y) % 11) ? P.hair : P.hairL); }
    // hair clip
    rect(Math.round(cx + R * 0.45), Math.round(hy - R * 0.62), Math.round(R * 0.3), Math.round(R * 0.12), C('#f0c040'));
    // face
    const mood = o.mood || 'ok', er = Math.max(2, Math.round(R * 0.11)), blink = ((T + 0.7) % 3.3) > 3.12;
    [-1, 1].forEach((sg) => { const x = Math.round(cx + sg * R * 0.36), y = Math.round(hy + R * 0.08);
      if (mood === 'sleep' || (blink && mood !== 'happy')) { line(x - er, y, x + er, y, ink, 2); return; }
      if (mood === 'happy') { line(x - er, y + 1, x, y - er + 1, ink, 2); line(x, y - er + 1, x + er, y + 1, ink, 2); return; }
      disc(x, y, er + 1, ink); disc(x, y, er, C('#3a2420')); put(x - 1, y - 1, white); put(x, y - 1, white);
      if (mood === 'tired') { for (let xx = x - er - 1; xx <= x + er + 1; xx++) for (let yy = y - er - 1; yy <= y - 1; yy++) if ((xx - x) ** 2 + (yy - y) ** 2 <= (er + 1) ** 2) put(xx, yy, P.skinD); line(x - er, y - 1, x + er, y - 1, ink); }
    });
    ell(cx - R * 0.55, hy + R * 0.35, R * 0.13, R * 0.07, C('#ec9a8a')); ell(cx + R * 0.55, hy + R * 0.35, R * 0.13, R * 0.07, C('#ec9a8a'));
    const my = Math.round(hy + R * 0.48);
    if (mood === 'happy' || mood === 'ok') { line(cx - R * 0.14, my, cx, my + R * 0.07, ink); line(cx, my + R * 0.07, cx + R * 0.14, my, ink); }
    else if (mood === 'wow') { ell(cx, my + 2, R * 0.08 + 1, R * 0.1 + 1, ink); ell(cx, my + 2, R * 0.08, R * 0.1, C('#a8343e')); }
    else { line(cx - R * 0.12, my + 1, cx + R * 0.12, my + 1, ink); }
  };

  // ======================= SCENES =======================
  // twin hearts inside the hook / end chest window: donor (bright, on her right = our left) and her own (smaller, dull)
  const twin = (cx, cy, ww) => {
    heart(cx - ww * 0.24, cy, ww * 0.17, { rate: 1.55, amp: 0.1, mood: 'strong', ph: 0.1 });
    heart(cx + ww * 0.25, cy + 6, ww * 0.135, { cols: [P.hOld, P.hOldD, P.hOldL], rate: 1.05, amp: 0.08, mood: 'ok', ph: 0.55, look: -1 });
  };
  // S0 hook (0 - 3.5): finished girl with an x-ray chest, two hearts beating out of step, hook text at full size from frame 0
  const sceneHook = () => {
    clinic(T * 6);
    girl(135, 126, 44, { xray: true, hearts: twin, mood: 'happy', twK: 3.0, thK: 6.4, w0: 0.35, w1: 0.5 });
    if (T < 1.5) { win(28, 40, 214, 52); ctext('DOUBLE', 135, 47, gold, ink, 16); ctext('HEARTBEAT', 135, 69, white, ink, 16); }
    // heartbeat blips rising out of the window, one per beat of each heart
    [[1.55, 0.1, 78], [1.05, 0.55, 186]].forEach(([r, ph, x]) => { const f = ((T * r + ph) % 1); if (f < 0.5) { const y = Math.round(212 - f * 40); text('+', x, y, f < 0.25 ? white : gold, ink, 8); } });
    // ten-year counter at "ten"
    if (on(wd(0, 'ten'))) { const n = Math.min(10, 1 + Math.floor((T - wd(0, 'ten') + 0.1) / 0.06)); tag('YEAR ' + n, 135, 46, wd(0, 'ten'), gold, 16); }
  };
  // S1 (3.5 - 5.9): toddler in bed, her heart HP draining
  const sceneFail = () => {
    ward();
    // bed
    rect(18, 262, 234, 120, ink); rect(20, 264, 230, 118, P.sheet); for (let y = 264; y < 382; y += 3) for (let x = 20; x < 250; x++) if (0.2 > bay(x, y)) put(x, y, P.sheetD);
    rect(16, 380, 238, 8, P.metalD); rect(24, 388, 6, 40, P.metalD); rect(240, 388, 6, 40, P.metalD);
    girl(135, 150, 50, { mood: 'tired' });
    // blanket over her lap
    rect(30, 290, 210, 92, ink); rect(32, 292, 206, 90, C('#e8a07c')); for (let x = 32; x < 238; x += 16) rect(x, 292, 2, 90, C('#d48a68')); rect(32, 292, 206, 4, C('#f6c0a0'));
    // a small weak heart icon over her chest
    heart(135, 252, 13, { cols: [P.hOld, P.hOldD, P.hOldL], rate: 0.8, amp: 0.05, mood: 'tired' });
    const v = H.lerp(0.45, 0.1, H.smooth(wd(1, 'two') - 0.2, wd(1, 'failing') + 0.2, T));
    const blinkLow = on(wd(1, 'failing')) && Math.floor(T * 4) % 2;
    hpBar(40, 40, 190, v, 'HEART HP', blinkLow ? C('#ff6a5a') : C('#e0453c'));
    if (on(wd(1, 'two'))) tag('AGE 2', 135, 78, wd(1, 'two'), white, 12);
  };
  // S2 (5.9 - 7.9): surgery menu: REMOVE crossed out, cursor drops to ADD ONE
  const sceneMenu = () => {
    chestBG();
    heart(135, 236, 46, { cols: [P.hOld, P.hOldD, P.hOldL], rate: 0.85, amp: 0.05, mood: 'worry', look: Math.round(Math.sin(T * 2)) });
    if (swin(30, 40, 210, 74, CUT.menu + 0.05)) {
      text('SURGERY', 48, 48, gold, ink, 8);
      const cross = on(wd(2, 'didnt')), pick = on(wd(2, 'out'));
      text('REMOVE IT', 62, 64, cross ? grey : white, ink, 12);
      if (cross) line(58, 70, 58 + H.lerp(0, 120, pr(wd(2, 'didnt') - 0.1, wd(2, 'didnt') + 0.15)), 70, C('#ff6a5a'), 2);
      text('ADD ONE', 62, 86, pick ? gold : white, ink, 12);
      hand(42 + (Math.floor(T * 6) % 2), pick ? 87 : 65);
    }
  };
  // S3 (7.9 - 10.73): operating view: donor heart rises out of a cooler and is stitched in beside hers
  const sceneStitch = () => {
    chestBG();
    // surgical lamp glow (soft, warm, dithered; no bloom)
    for (let y = 40; y < 150; y++) for (let x = 40; x < 230; x++) { const d = Math.hypot((x - 135) / 95, (y - 40) / 110); if (d < 1 && (1 - d) * 0.35 > bay(x, y)) put(x, y, C('#3a4672')); }
    heart(182, 208, 34, { cols: [P.hOld, P.hOldD, P.hOldL], rate: 0.85, amp: 0.05, mood: on(wd(3, 'beside')) ? 'ok' : 'worry', look: -2 });
    // cooler box (bottom left)
    const bx = 20, by = 300; rect(bx - 1, by - 1, 92, 64, ink); rect(bx, by, 90, 62, P.cool); rect(bx, by + 46, 90, 16, P.coolD); rect(bx, by, 90, 8, P.coolB); ctext('DONOR', bx + 45, by + 24, C('#3c5690'), null, 8);
    const lid = pr(CUT.stitch, wd(3, 'donor') - 0.1);
    if (lid < 1) { rect(bx - 3, Math.round(by - 8 - lid * 30), 96, 8, ink); rect(bx - 2, Math.round(by - 7 - lid * 30), 94, 6, P.coolB); }
    // donor heart path: out of the box up to its spot beside hers
    const u = H.ease.inOut(pr(wd(3, 'donor') - 0.15, wd(3, 'heart') + 0.2));
    const hx = H.lerp(65, 86, u), hy = H.lerp(300, 204, u) - Math.sin(u * Math.PI) * 30;
    if (u > 0 || on(wd(3, 'donor') - 0.15)) heart(hx, hy, 38, { rate: 1.5, amp: 0.09, mood: u >= 1 ? 'happy' : 'ok', ph: 0.2, look: 2 });
    if (lid >= 1) { rect(bx - 3, by - 40, 6, 32, ink); } // lid propped open
    // stitches: dashed vessel joins appear one by one
    if (on(wd(3, 'in'))) { const n = Math.min(6, Math.floor((T - wd(3, 'in') + 0.1) / 0.1)); for (let i = 0; i < n; i++) { const y = 150 + i * 6; rect(118, y, 30, 3, ink); rect(119, y + 1, 28, 1, C('#f0e0c0')); line(124 + (i % 2) * 6, y - 2, 128 + (i % 2) * 6, y + 4, white); }
      line(108, 150, 150, 160, P.vein, 3); line(110, 182, 150, 186, C('#d0605a'), 3); }
    if (on(wd(3, 'beside'))) { sparkle(134, 150, 0); sparkle(140, 186, 2); }
    if (on(wd(3, 'donor'))) tag('DONOR', 92, 120, wd(3, 'donor'), gold, 12);
    tag('HERS', 176, 248, CUT.stitch + 0.2, white, 12);
  };
  // S4 (10.73 - 12.8): gag: the donor heart gives her heart a piggyback ride down the corridor
  const scenePiggy = () => {
    clinic(T * 40);
    const step2 = Math.floor(T * 6) % 2, bob = step2 ? -3 : 0, cx = 132, cy = 214 + bob;
    // legs (walk cycle)
    leg(cx - 12, cy + 34, cx - 18 + (step2 ? 8 : -6), 292); leg(cx + 12, cy + 34, cx + 16 + (step2 ? -6 : 8), 292);
    heart(cx, cy, 42, { rate: 1.5, amp: 0.06, mood: 'strong', ph: 0.2 });
    // her heart riding on top, arms around the donor
    const rx = cx + 8, ry = cy - 64 + (step2 ? 1 : 0);
    heart(rx, ry, 30, { cols: [P.hOld, P.hOldD, P.hOldL], rate: 1.0, amp: 0.05, mood: 'happy', ph: 0.5 });
    limb(rx - 20, ry + 4, cx - 28, cy - 22, 3); limb(rx + 20, ry + 4, cx + 30, cy - 20, 3);
    limb(cx - 40, cy - 4, cx - 54, cy + 10 + (step2 ? 3 : 0), 4); limb(cx + 40, cy - 4, cx + 56, cy + 12 - (step2 ? 3 : 0), 4);
    // dust puffs behind
    for (let k = 0; k < 3; k++) { const f = ((T * 2 + k / 3) % 1); disc(cx + 40 + f * 60, 292 - f * 8, 4 - f * 3, C('#e8dcc4')); }
    popText('PIGGYBACK!', 135, 52, wd(4, 'piggyback'), gold, 16);
  };
  // S5 (12.8 - 16.25): the donor pumps hard, her heart naps in a hammock
  const scenePump = () => {
    chestBG();
    const pump = Math.floor(T * 4) % 2; // pumping arms
    const cx = 86, cy = 200;
    heart(cx, cy, 36, { rate: 2.0, amp: 0.13, mood: 'strong', ph: 0.2 });
    limb(cx - 36, cy - 6, cx - 48, cy - (pump ? 34 : 6), 4); limb(cx + 36, cy - 6, cx + 50, cy - (pump ? 6 : 34), 4);
    sweat(cx + 30, cy - 46, 0); sweat(cx - 34, cy - 40, 0.5);
    // pumping arrows: blood flowing out of the donor
    for (let k = 0; k < 4; k++) { const f = ((T * 1.4 + k / 4) % 1); const x = Math.round(cx + 10 + f * 40), y = Math.round(cy - 70 - f * 40); rect(x, y, 6, 6, ink); rect(x + 1, y + 1, 4, 4, P.hNew); }
    tag('NEW', cx, 270, CUT.pump + 0.1, gold, 12);
    // hammock on the right, swinging
    const sw = Math.sin(T * 1.6) * 4, hx = 196 + sw, hy = 226;
    line(150, 170, hx - 34, hy - 4, C('#c8b494'), 2); line(250, 170, hx + 34, hy - 4, C('#c8b494'), 2);
    const restOn = on(wd(6, 'rest'));
    heart(hx, hy - 16, 26, { cols: [P.hOld, P.hOldD, P.hOldL], rate: 0.7, amp: 0.03, mood: on(wd(6, 'old')) ? 'sleep' : 'ok', ph: 0.5 });
    for (let i = -36; i <= 36; i++) { const y = hy + 4 + Math.round(Math.cos(i / 36 * Math.PI / 2) * 12); rect(Math.round(hx + i), y, 1, 4, ink); rect(Math.round(hx + i), y + 1, 1, 2, C(i % 6 < 3 ? '#e8c070' : '#d09a50')); }
    if (restOn || on(wd(6, 'old'))) zzz(hx + 20, hy - 46);
    tag('HERS', hx, 270, wd(6, 'old'), white, 12);
  };
  // S6 (16.25 - 18.8): monitor with two separate heartbeats
  const trace = (x0, y0, w, h, rate, ph, col) => {
    const sp = 70; // px per second
    for (let x = 0; x < w; x++) {
      const tt = T - (w - x) / sp, f = ((tt * rate + ph) % 1 + 1) % 1;
      let v = 0; if (f < 0.04) v = -f / 0.04 * 0.25; else if (f < 0.07) v = H.lerp(-0.25, 1, (f - 0.04) / 0.03); else if (f < 0.1) v = H.lerp(1, -0.45, (f - 0.07) / 0.03); else if (f < 0.13) v = H.lerp(-0.45, 0, (f - 0.1) / 0.03); else if (f > 0.3 && f < 0.42) v = Math.sin((f - 0.3) / 0.12 * Math.PI) * 0.22;
      const y = Math.round(y0 + h / 2 - v * h * 0.42), fade = x / w;
      const c = mixc(C('#1c3a2e'), col, H.clamp(fade * 1.4));
      put(x0 + x, y, c); put(x0 + x, y + 1, c);
      if (x > 0) { const pf = (((T - (w - x + 1) / sp) * rate + ph) % 1 + 1) % 1; }
    }
    const hx = x0 + w; rect(hx - 2, Math.round(y0 + h / 2) - 2, 4, 4, white);
  };
  const sceneECG = () => {
    ward();
    // monitor on an arm, big
    rect(18, 70, 234, 222, ink); rect(20, 72, 230, 218, P.metalD); rect(24, 76, 222, 210, P.metal); rect(30, 82, 210, 196, ink);
    for (let y = 84; y < 276; y++) for (let x = 32; x < 238; x++) put(x, y, ((x - 32) % 16 === 0 || (y - 84) % 16 === 0) ? C('#16302a') : C('#0e2420'));
    text('OLD', 38, 92, C('#e8c070'), null, 8); text('NEW', 38, 188, C('#7ad898'), null, 8);
    trace(34, 98, 200, 76, 1.05, 0.55, C('#e8c070'));
    if (on(wd(7, 'two'))) trace(34, 194, 200, 76, 1.55, 0.1, C('#7ad898'));
    heart(220, 96, 7, { cols: [P.hOld, P.hOldD, P.hOldL], rate: 1.05, amp: 0.18, ph: 0.55, face: false });
    if (on(wd(7, 'two'))) heart(220, 192, 7, { rate: 1.55, amp: 0.18, ph: 0.1, face: false });
    rect(120, 292, 30, 10, P.metalD);
    if (on(wd(7, 'own'))) { tag('OUT OF SYNC', 135, 36, wd(7, 'own'), gold, 12); }
  };
  // S7 (18.8 - 23.72): the twist: anti-rejection pills, her HP drops with a purple status
  const sceneTwist = () => {
    ward();
    const shake = on(wd(8, 'twist')) && T < wd(8, 'twist') + 0.4 ? Math.round(Math.sin(T * 80) * 3) : 0;
    rect(18, 262, 234, 120, ink); rect(20, 264, 230, 118, P.sheet);
    rect(16, 380, 238, 8, P.metalD);
    const ill = on(wd(9, 'ill'));
    girl(135 + shake, 150, 50, { mood: on(wd(9, 'making')) ? 'tired' : 'ok' });
    rect(30, 290, 210, 92, ink); rect(32, 292, 206, 90, C('#8ab0c8')); for (let x = 32; x < 238; x += 16) rect(x, 292, 2, 90, C('#7898b0')); rect(32, 292, 206, 4, C('#b4d0e0'));
    // pill bottle on the tray, pills dropping out
    if (on(wd(9, 'drugs'))) { const bx = 212, by = 244; rect(bx - 15, by - 31, 30, 46, ink); rect(bx - 14, by - 22, 28, 36, P.pill); rect(bx - 14, by - 30, 28, 9, P.cap); rect(bx - 10, by - 12, 20, 12, white); rect(bx - 6, by - 8, 12, 2, P.pillD); rect(bx - 6, by - 4, 8, 2, P.pillD);
      for (let k = 0; k < 4; k++) { const f = ((T * 1.2 + k / 4) % 1), px = Math.round(bx - 22 - f * 30), py = Math.round(by + 10 + f * f * 40); if (py < 290) { ell(px, py, 4, 2.5, ink); ell(px, py, 3, 1.5, white); put(px, py, P.pillD); } } }
    // purple status swirl around her when "ill"
    if (ill) for (let k = 0; k < 6; k++) { const a = T * 3 + k * TAU / 6, x = 135 + Math.cos(a) * 62, y = 140 + Math.sin(a) * 22; ell(x, y, 3, 3, ink); ell(x, y, 2, 2, P.purpleL); }
    const v = H.lerp(0.9, 0.22, H.smooth(wd(9, 'drugs'), wd(9, 'ill') + 0.3, T));
    if (on(wd(9, 'her'))) hpBar(40, 40, 190, v, 'HER HP', ill ? P.purple : C('#e0453c'));
    if (ill) tag('SICK', 135, 80, wd(9, 'ill'), P.purpleL, 12);
    if (T < wd(9, 'her') - 0.1) popText('TWIST!', 135, 54 + shake, wd(8, 'twist'), gold, 24);
  };
  // S8 (23.72 - 26.75): scanner over her old heart: it healed, HP refills
  const sceneHeal = () => {
    chestBG();
    const k = H.smooth(wd(10, 'it') - 0.1, wd(10, 'healed') + 0.3, T);
    const cols = [mixc(P.hOld, P.hNew, k), mixc(P.hOldD, P.hNewD, k), mixc(P.hOldL, P.hNewL, k)];
    heart(135, 214, 56, { cols, rate: H.lerp(0.85, 1.3, k), amp: H.lerp(0.04, 0.1, k), mood: k > 0.6 ? 'happy' : 'ok' });
    // scanner bar sweeping down
    if (on(wd(10, 'checked')) && T < wd(10, 'it')) { const f = pr(wd(10, 'checked') - 0.1, wd(10, 'it')), y = Math.round(130 + f * 160); for (let x = 40; x < 230; x++) { put(x, y, C('#c8f0d8')); if (0.5 > bay(x, y + 1)) put(x, y + 1, C('#7ad898')); } }
    hpBar(40, 40, 190, H.lerp(0.22, 1, k), 'OLD HEART HP', k >= 0.95 ? C('#5ad070') : C('#e0453c'));
    if (k > 0.6) { sparkle(80, 160, 0); sparkle(196, 170, 2); sparkle(150, 120, 1); }
    popText('HEALED!', 135, 80, wd(10, 'healed'), C('#7ad898'), 24);
  };
  // S9 (26.75 - 29.9): the donor heart waves goodbye into the cooler; hers beats alone
  const sceneBye = () => {
    chestBG();
    const u = H.ease.inOut(pr(wd(11, 'spare') - 0.2, wd(11, 'out') + 0.4));
    const step2 = Math.floor(T * 6) % 2;
    // cooler on the left edge
    rect(2, 296, 76, 56, ink); rect(3, 297, 74, 54, P.cool); rect(3, 297, 74, 7, P.coolB); rect(3, 340, 74, 11, P.coolD);
    const dx = H.lerp(84, 40, u), dy = H.lerp(196, 286, u);
    if (u < 0.98) { leg(dx - 10, dy + 28, dx - 14 + (step2 ? 6 : -4), dy + 48); leg(dx + 10, dy + 28, dx + 12 + (step2 ? -4 : 6), dy + 48);
      heart(dx, dy, H.lerp(30, 22, u), { rate: 1.5, amp: 0.06, mood: 'happy', ph: 0.2 });
      const wv = Math.floor(T * 5) % 2; limb(dx + 26, dy - 6, dx + 40, dy - (wv ? 30 : 22), 4); }
    if (on(wd(11, 'spare')) && u < 0.98) tag('BYE!', dx, 120, wd(11, 'spare'), gold, 12);
    // her heart alone, strong, flexing
    const flex = on(wd(11, 'took', 1)) ? Math.floor(T * 3) % 2 : 0;
    heart(186, 206, 40, { rate: 1.3, amp: 0.1, mood: on(wd(11, 'her')) ? 'strong' : 'ok', ph: 0.5 });
    if (on(wd(11, 'her'))) { limb(150, 200, 138, flex ? 170 : 182, 5); limb(222, 200, 236, flex ? 170 : 182, 5); }
    if (on(wd(11, 'over'))) { sparkle(160, 150, 0); sparkle(214, 156, 2); }
    if (on(wd(11, 'her'))) tag('SOLO', 186, 268, wd(11, 'her'), white, 12);
  };
  // S10 end (29.9 - end): back to the hook picture, RPG choice for the comments (loops to the first frame)
  const sceneEnd = () => {
    clinic(T * 6);
    girl(135, 126, 44, { xray: true, hearts: twin, mood: 'ok', twK: 3.0, thK: 6.4, w0: 0.35, w1: 0.5 });
    if (swin(30, 34, 210, 62, wd(12, 'so') - 0.05)) {
      ctext('KEEP THE SPARE?', 135, 42, white, ink, 8);
      const yes = Math.floor(T * 1.6) % 2 === 0;
      text('YES', 70, 62, yes ? gold : white, ink, 16); text('NO', 162, 62, yes ? white : gold, ink, 16);
      hand(yes ? 50 : 142, 64 + (Math.floor(T * 6) % 2));
    }
    if (on(wd(12, 'spare') + 0.3)) { const b = Math.floor(T * 3) % 2; ctext('COMMENT!', 135, 104, b ? gold : white, ink, 16, ink); }
  };

  const mosaic = (n) => { if (n <= 1) return; for (let by = 0; by < LH; by += n) for (let bx = 0; bx < LW; bx += n) { const sx = Math.min(LW - 1, bx + (n >> 1)), sy = Math.min(LH - 1, by + (n >> 1)), si = (sy * LW + sx) * 4; for (let y = by; y < Math.min(LH, by + n); y++) for (let x = bx; x < Math.min(LW, bx + n); x++) { const i = (y * LW + x) * 4; buf[i] = buf[si]; buf[i + 1] = buf[si + 1]; buf[i + 2] = buf[si + 2]; } } };
  const swirl = (k) => { const src = buf.slice(); for (let y = 0; y < LH; y++) { const off = Math.round(Math.sin(y * 0.2 + T * 30) * k * 40); for (let x = 0; x < LW; x++) { const sx = ((x + off) % LW + LW) % LW, si = (y * LW + sx) * 4, i = (y * LW + x) * 4; for (let c = 0; c < 3; c++) buf[i + c] = src[si + c] + (255 - src[si + c]) * k * 0.55; } } };
  const iris = (k, cx, cy) => { const R = Math.round(k * 300); for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) if ((x - cx) ** 2 + (y - cy) ** 2 > R * R) { const i = (y * LW + x) * 4; buf[i] = 20; buf[i + 1] = 14; buf[i + 2] = 30; } };
  // ---------- captions: word-synced, Press Start 2P, yellow on the spoken word (drawn outside the camera) ----------
  const CAPS = (() => { const out = []; PH.forEach((p) => { const ws = p.words, tx = p.text.replace(/[^A-Za-z0-9'\- ]/g, ' ').split(/\s+/).filter(Boolean);
      const n = Math.min(tx.length, ws.length); let i = 0; while (i < n) { let len = 1; while (len < 3 && i + len < n && tx.slice(i, i + len + 1).join(' ').length <= 15) len++; const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  function captions(ctx, Wd, t) {
    if (t < 1.4) return; // the hook text owns the first 1.4 s
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.25); if (!c) return;
    const size = 56, y = 1265; ctx.save(); ctx.font = size + 'px "Press Start 2P"'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 34, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (Wd - 100) / total);
    const k = 0.85 + 0.15 * H.ease.back(H.clamp((t - c.s + 0.05) / 0.17));
    ctx.translate(Wd / 2, y); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const onw = t >= c.grp[i][1] - 0.04; const cur = onw && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.lineJoin = 'miter'; ctx.lineWidth = 16; ctx.strokeStyle = '#1a1020'; ctx.strokeText(s, x, 0); ctx.fillStyle = '#1a1020'; ctx.fillText(s, x + 6, 6); ctx.fillStyle = cur ? '#ffe600' : '#fbf6ee'; ctx.globalAlpha = onw ? 1 : 0.55; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }


  const PUNCH = () => [wd(0, 'two'), wd(0, 'ten'), wd(1, 'failing'), wd(2, 'didnt'), wd(3, 'stitched'), wd(4, 'piggyback'), wd(5, 'hard'), wd(6, 'rest'), wd(8, 'twist'), wd(9, 'ill'), wd(10, 'healed'), wd(11, 'over'), wd(12, 'spare')];
  function explainer(ctx, W, H_, t) {
    T = Math.floor(t * 12) / 12; // 12 fps game tick
    buf.fill(0);
    const sc = T < CUT.fail ? sceneHook : T < CUT.menu ? sceneFail : T < CUT.stitch ? sceneMenu : T < CUT.piggy ? sceneStitch : T < CUT.pump ? scenePiggy : T < CUT.ecg ? scenePump : T < CUT.twist ? sceneECG : T < CUT.heal ? sceneTwist : T < CUT.bye ? sceneHeal : T < CUT.end ? sceneBye : sceneEnd;
    sc();
    const near = (c, w = 0.25) => Math.abs(T - c) < w;
    if (near(CUT.fail)) mosaic(Math.round(16 - Math.abs(T - CUT.fail) / 0.25 * 15));
    if (near(CUT.menu, 0.17)) iris(Math.abs(T - CUT.menu) / 0.17, 135, 230);
    if (near(CUT.stitch)) mosaic(Math.round(16 - Math.abs(T - CUT.stitch) / 0.25 * 15));
    if (near(CUT.piggy, 0.17)) swirl(1 - Math.abs(T - CUT.piggy) / 0.17);
    if (near(CUT.pump, 0.17)) iris(Math.abs(T - CUT.pump) / 0.17, 135, 200);
    if (near(CUT.ecg)) mosaic(Math.round(16 - Math.abs(T - CUT.ecg) / 0.25 * 15));
    if (near(CUT.twist, 0.17)) swirl(1 - Math.abs(T - CUT.twist) / 0.17);
    if (near(CUT.heal, 0.17)) iris(Math.abs(T - CUT.heal) / 0.17, 135, 214);
    if (near(CUT.bye)) mosaic(Math.round(16 - Math.abs(T - CUT.bye) / 0.25 * 15));
    if (near(CUT.end, 0.17)) iris(Math.abs(T - CUT.end) / 0.17, 135, 200);
    [wd(2, 'out'), wd(8, 'twist'), wd(10, 'healed')].forEach((f) => { if (T >= f - 0.1 && T < f) for (let i = 0; i < buf.length; i += 4) { buf[i] = Math.min(255, buf[i] + 80); buf[i + 1] = Math.min(255, buf[i + 1] + 70); buf[i + 2] = Math.min(255, buf[i + 2] + 50); } });
    if (!explainer.lc) { explainer.lc = document.createElement('canvas'); explainer.lc.width = LW; explainer.lc.height = LH; }
    const lx = explainer.lc.getContext('2d');
    lx.putImageData(new ImageData(buf, LW, LH), 0, 0);
    let pz = 0; PUNCH().forEach((p) => { const d = t - p + 0.05; if (d > 0 && d < 0.5) pz = Math.max(pz, 0.05 * Math.sin(Math.min(1, d / 0.12) * Math.PI / 2) * (1 - d / 0.5)); });
    const z = 1.05 + 0.02 * Math.sin(t * 0.6) + pz, dx = Math.sin(t * 0.7) * 12, dy = Math.cos(t * 0.53) * 9;
    ctx.save(); ctx.fillStyle = '#1a1020'; ctx.fillRect(0, 0, W, H_); ctx.imageSmoothingEnabled = false;
    ctx.translate(W / 2 + dx, H_ * 0.45 + dy); ctx.scale(z, z); ctx.drawImage(explainer.lc, -W / 2, -H_ * 0.45, W, H_); ctx.restore();
    captions(ctx, W, t);
  }

  // ================= SOUND: SNES chip palette + foley, a two-voice heartbeat that follows the picture =================
  function scoreSound(k) {
    const sq = (t, f, dur, gain, pan) => k.tone(t, { f, type: 'square', dur, gain, a: 0.001, hold: dur * 0.6, pan });
    const tri = (t, f, dur, gain, pan) => k.tone(t, { f, type: 'triangle', dur, gain, a: 0.002, hold: dur * 0.6, pan });
    const opn = (t0) => [0, 1, 2, 3].forEach((i) => k.withMinor(() => tri(t0 - 0.1 + i / 12, ['C5', 'E5', 'G5', 'C6'][i], 0.05, 0.1)));
    const mos = (c) => { for (let f = -3; f <= 3; f++) { const n = Math.round(16 - Math.abs(f / 12) / 0.25 * 15); if (n > 1) k.withMinor(() => sq(c + f / 12, 1500 / Math.sqrt(n), 0.07, 0.035)); } };
    // lub-dub: soft low thumps; new heart panned left, her heart right (as drawn)
    const lub = (t, g, pan) => { k.withMinor(() => k.tone(t, { f: [[0, 70], [0.12, 42]], dur: 0.16, gain: 0.16 * g, pan })); k.withMinor(() => k.tone(t + 0.18, { f: [[0, 62], [0.1, 40]], dur: 0.12, gain: 0.1 * g, pan })); };
    const beats = (t0, t1, rate, ph, g, pan) => { let n = Math.ceil(t0 * rate + ph); for (let tb = (n - ph) / rate; tb < t1; tb += 1 / rate) lub(tb, g, pan); };
    beats(0, CUT.fail, 1.55, 0.1, 1, -0.4); beats(0, CUT.fail, 1.05, 0.55, 0.8, 0.4);
    sq(0.02, 'E5', 0.08, 0.04); sq(0.1, 'G5', 0.08, 0.04);
    k.play('coin', wd(0, 'two') - 0.05, { gain: 0.6 });
    for (let i = 0; i < 10; i++) k.play('tick', wd(0, 'ten') + i * 0.06, { gain: 0.5, minor: true });
    k.play('ding', wd(0, 'years') + 0.05, { f: 'G5', gain: 0.3 });
    mos(CUT.fail);
    beats(CUT.fail, CUT.menu, 0.8, 0, 0.7, 0.2);
    k.tone(wd(1, 'two'), { f: [[0, 700], [1.6, 220]], type: 'square', dur: 1.7, gain: 0.025 });
    k.play('hurt', wd(1, 'failing') - 0.05, { gain: 0.5 });
    k.play('whoosh', CUT.menu - 0.17, { dur: 0.34, gain: 0.4 });
    opn(CUT.menu + 0.05);
    k.play('error', wd(2, 'didnt') - 0.05, { f: 'E4', gain: 0.4 });
    k.play('select', wd(2, 'out') - 0.05, { gain: 0.6 });
    mos(CUT.stitch);
    k.play('click', wd(3, 'they'), { gain: 0.5 });
    k.play('jump', wd(3, 'donor') - 0.15, { gain: 0.5 });
    for (let i = 0; i < 6; i++) k.play('tick', wd(3, 'in') + i * 0.1, { f: 3000, gain: 0.5, minor: true });
    k.play('sparkle', wd(3, 'beside'), { n: 4, gain: 0.4 }); opn(wd(3, 'beside'));
    beats(wd(3, 'heart'), CUT.piggy, 1.5, 0.2, 0.7, -0.4);
    k.play('swish', CUT.piggy - 0.17, { dur: 0.34, gain: 0.4 });
    for (let t = CUT.piggy + 0.05; t < CUT.pump - 0.1; t += 1 / 6) k.play('tock', t, { f: 520 + ((Math.round(t * 6) % 2) ? 80 : 0), gain: 0.3, minor: true });
    k.play('powerup', wd(4, 'piggyback') - 0.05, { gain: 0.5 });
    k.play('whoosh', CUT.pump - 0.17, { dur: 0.34, gain: 0.4 });
    beats(CUT.pump, CUT.ecg, 2.0, 0.2, 0.9, -0.5);
    for (let t = wd(5, 'hard'); t < wd(6, 'so'); t += 0.25) k.play('jump', t, { gain: 0.2, minor: true });
    k.tone(wd(6, 'rest'), { f: [[0, 520], [0.6, 260]], type: 'triangle', dur: 0.7, gain: 0.05, pan: 0.5 });
    k.tone(wd(6, 'rest') + 0.7, { f: [[0, 400], [0.6, 200]], type: 'triangle', dur: 0.7, gain: 0.04, pan: 0.5 });
    mos(CUT.ecg);
    // monitor beeps: her heart (lower pitch, right) then both
    const beep = (t0, t1, rate, ph, f, pan) => { let n = Math.ceil(t0 * rate + ph); for (let tb = (n - ph) / rate; tb < t1; tb += 1 / rate) k.withMinor(() => k.tone(tb + 0.06, { f, type: 'sine', dur: 0.12, gain: 0.05, pan })); };
    beep(CUT.ecg, CUT.twist, 1.05, 0.55, 880, 0.5); beep(wd(7, 'two'), CUT.twist, 1.55, 0.1, 1320, -0.5);
    k.play('swish', CUT.twist - 0.17, { dur: 0.34, gain: 0.4 });
    k.play('impact', wd(8, 'twist') - 0.05, { gain: 0.5 }); k.play('glitch', wd(8, 'twist'), { gain: 0.4 });
    k.play('pop', wd(9, 'drugs'), { f: 700, gain: 0.4 }); for (let i = 0; i < 4; i++) k.play('tick', wd(9, 'drugs') + 0.2 + i * 0.21, { f: 2400, gain: 0.4, minor: true });
    k.tone(wd(9, 'making'), { f: [[0, 520], [1.2, 160]], type: 'square', dur: 1.3, gain: 0.03 });
    k.play('hurt', wd(9, 'ill') - 0.05, { gain: 0.5 });
    k.play('whoosh', CUT.heal - 0.17, { dur: 0.34, gain: 0.4 });
    k.play('boot', wd(10, 'checked') - 0.1, { gain: 0.3 });
    k.tone(wd(10, 'it'), { f: [[0, 260], [0.6, 1040]], type: 'square', dur: 0.65, gain: 0.03 });
    k.play('success', wd(10, 'healed') - 0.05, { f: 'C6', gain: 0.5 }); k.play('sparkle', wd(10, 'healed') + 0.1, { n: 5, gain: 0.4 });
    mos(CUT.bye);
    for (let t = wd(11, 'spare') - 0.2; t < wd(11, 'out') + 0.4; t += 1 / 6) k.play('tock', t, { f: 600, gain: 0.25, minor: true });
    k.play('thud', wd(11, 'out') + 0.35, { gain: 0.3 });
    beats(wd(11, 'her'), CUT.end, 1.3, 0.5, 0.9, 0.3);
    k.play('powerup', wd(11, 'over') - 0.05, { gain: 0.5 });
    k.play('whoosh', CUT.end - 0.17, { dur: 0.34, gain: 0.4 });
    beats(CUT.end, DURATION, 1.55, 0.1, 0.7, -0.4); beats(CUT.end, DURATION, 1.05, 0.55, 0.6, 0.4);
    opn(wd(12, 'so'));
    for (let t = wd(12, 'would'); t < DURATION; t += 0.625) k.play('select', t, { gain: 0.4, minor: true });
    k.play('success', wd(12, 'spare') + 0.3, { f: 'C6', gain: 0.4 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W0; window.VIDEO_H = H0;
})();
