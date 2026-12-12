// ================= 16-Bit Pixel Odyssey, 16:9 1920x1080 re-layout: "How does a nose with 90,000 muscles work?" (elephant trunk) =================
// 480x270 hand-placed pixel buffer (16:9; the Short used 270x480), scaled x4 nearest-neighbour, 12 fps game tick, Bayer dither, SNES RPG windows.
// Camera (drift + punch) is applied to the whole pixel frame; word-synced captions are drawn on top, outside the camera.
// 16:9 re-layout of the vertical Short: 480x270 pixel buffer (x4 = 1920x1080), subject centre-left, RPG windows and
// pop-up numbers in a right-hand column (centre x 360 = screen ~1480), captions at the foot of that column.
// Beats, timings, cuts, sound cues and DURATION are unchanged.
(function () {
  const PH = [{"s":0.25,"e":3.93,"text":"Imagine your nose had ninety thousand muscle bundles, and no bones.","words":[["imagine",0.25],["your",0.72],["nose",0.99],["had",1.25],["ninety",1.46],["thousand",1.86],["muscle",2.39],["bundles",2.8],["and",3.26],["no",3.47],["bones",3.6]]},{"s":4.59,"e":5.83,"text":"That's an elephant's trunk.","words":[["thats",4.59],["an",4.89],["elephants",5.0],["trunk",5.54]]},{"s":6.78,"e":8.6,"text":"The muscles squeeze against each other,","words":[["the",6.78],["muscles",6.95],["squeeze",7.33],["against",7.72],["each",8.11],["other",8.33]]},{"s":8.66,"e":9.96,"text":"so it can bend anywhere,","words":[["so",8.66],["it",8.8],["can",8.94],["bend",9.14],["anywhere",9.41]]},{"s":10.02,"e":12.08,"text":"like it grows a new elbow whenever it wants.","words":[["like",10.02],["it",10.26],["grows",10.37],["a",10.67],["new",10.73],["elbow",10.9],["whenever",11.2],["it",11.67],["wants",11.79]]},{"s":12.26,"e":13.17,"text":"And it's gentle.","words":[["and",12.26],["its",12.49],["gentle",12.71]]},{"s":13.36,"e":16.04,"text":"It can pick up one tortilla chip without cracking it.","words":[["it",13.36],["can",13.48],["pick",13.67],["up",13.92],["one",14.04],["tortilla",14.23],["chip",14.73],["without",14.98],["cracking",15.41],["it",15.91]]},{"s":16.8,"e":18.13,"text":"Then it turns into a vacuum.","words":[["then",16.8],["it",17.04],["turns",17.16],["into",17.46],["a",17.71],["vacuum",17.77]]},{"s":18.33,"e":21.26,"text":"Georgia Tech scientists filmed a zoo elephant named Kelly.","words":[["georgia",18.33],["tech",18.75],["scientists",18.99],["filmed",19.59],["a",19.95],["zoo",20.01],["elephant",20.19],["named",20.67],["kelly",20.97]]},{"s":21.44,"e":23.82,"text":"Her trunk sucked up three liters of water a second.","words":[["her",21.44],["trunk",21.61],["sucked",21.9],["up",22.25],["three",22.37],["liters",22.66],["of",23.0],["water",23.12],["a",23.41],["second",23.47]]},{"s":24.79,"e":27.33,"text":"That's like twenty-four shower heads, running backwards.","words":[["thats",24.79],["like",25.06],["twentyfour",25.29],["shower",25.84],["heads",26.17],["running",26.45],["backwards",26.84]]},{"s":27.5,"e":29.57,"text":"Her nostrils even stretch to fit more.","words":[["her",27.5],["nostrils",27.7],["even",28.24],["stretch",28.5],["to",28.97],["fit",29.1],["more",29.3]]},{"s":29.74,"e":31.35,"text":"So it's a nose, a hand, and a straw.","words":[["so",29.74],["its",29.88],["a",30.08],["nose",30.14],["a",30.41],["hand",30.48],["and",30.75],["a",30.95],["straw",31.01]]},{"s":31.92,"e":33.01,"text":"Yours just sneezes.","words":[["yours",31.92],["just",32.26],["sneezes",32.54]]},{"s":33.2,"e":36.16,"text":"So if you had a trunk for a day, what would you grab first?","words":[["so",33.2],["if",33.33],["you",33.47],["had",33.67],["a",33.87],["trunk",33.94],["for",34.28],["a",34.48],["day",34.55],["what",34.75],["would",35.02],["you",35.35],["grab",35.55],["first",35.82]]}];
  const BEATS = PH.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const DURATION = PH[PH.length - 1].e + 1.0;
  const wd = (i, w, n = 0) => { const r = PH[i].words.filter((x) => x[0] === w)[n]; return r ? r[1] : PH[i].s; };
  // scene cuts sit in the pauses between phrases
  const CUT = { scan: 6.3, chip: 12.17, vac: 16.42, shower: 24.3, nose: 27.42, inv: 29.66, sneeze: 31.63, end: 33.1 };
  const LW = 480, LH = 270, W0 = 1920, H0 = 1080, RX = 360; // RX: right-column centre (buffer x)
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
  const bay = (x, y) => BAYER[(y & 3) * 4 + (x & 3)];
  const C = (h) => H.hex(h);
  const ink = C('#1a1020'), white = C('#fbf6ee'), gold = C('#ffd24a'), grey = C('#a8a8c8'), red = C('#e8423a'), green = C('#5ad070'), blue = C('#5aa8ec'), blueL = C('#b4e0ff');
  const WB = ['#3c5cc8', '#3250b4', '#2a449e', '#223888', '#1c2e74', '#162462'].map(C);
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

  // ---------- elephant (procedural pixel sprite) ----------
  const EL = { skin: C('#a29eae'), dark: C('#7b778e'), light: C('#c6c2d0'), ear: C('#938fa3'), earD: C('#6f6b82'), earIn: C('#c99ca6'), tusk: C('#fff2d8'), tuskD: C('#d8c49c'), wr: C('#6a667c') };
  // chain of N points from (x0,y0), start angle a0, total length len; bend(u) = turn rate (radians over the whole length)
  const chain = (x0, y0, a0, len, N, bend) => { const pts = [[x0, y0]]; let a = a0, x = x0, y = y0; const sg = len / N; for (let i = 1; i <= N; i++) { const u = i / N; a += bend(u) / N; x += Math.cos(a) * sg; y += Math.sin(a) * sg; pts.push([x, y, a]); } return pts; };
  const trunk = (pts, w0, w1, o = {}) => {
    const n = pts.length, wa = (i) => H.lerp(w0, w1, i / (n - 1));
    pts.forEach(([x, y], i) => disc(x, y, wa(i) + 1.2, ink));
    pts.forEach(([x, y], i) => ell(x, y, wa(i), wa(i), EL.skin, EL.dark, 0.2));
    // ring wrinkles across the trunk
    for (let i = 2; i < n - 2; i += 2) { const [x, y] = pts[i], [px, py] = pts[i - 1], a = Math.atan2(y - py, x - px) + Math.PI / 2, w = wa(i) * 0.75; line(x - Math.cos(a) * w, y - Math.sin(a) * w, x + Math.cos(a) * w * 0.6, y + Math.sin(a) * w * 0.6, EL.wr); }
    // water travelling up the trunk (from the tip to the base)
    if (o.water) for (let k = 0; k < 6; k++) { const i = Math.floor(n - 1 - ((T * 26 + k * n / 6) % n)); if (i < 1) continue; const [x, y] = pts[i], r = Math.max(1, wa(i) * 0.45); ell(x, y, r, r, blue); put(x - 1, y - 1, blueL); }
    // tip: lip and "finger"
    const [tx, ty] = pts[n - 1], [qx, qy] = pts[n - 2], ta = Math.atan2(ty - qy, tx - qx);
    disc(tx + Math.cos(ta) * w1 * 0.4, ty + Math.sin(ta) * w1 * 0.4, w1 * 0.8 + 1, ink); disc(tx + Math.cos(ta) * w1 * 0.4, ty + Math.sin(ta) * w1 * 0.4, w1 * 0.8, EL.light);
    disc(tx + Math.cos(ta - 0.7) * w1 * 1.0, ty + Math.sin(ta - 0.7) * w1 * 1.0, Math.max(1, w1 * 0.35), EL.skin);
    return { tx: tx + Math.cos(ta) * w1, ty: ty + Math.sin(ta) * w1, ta };
  };
  const sway = (amp = 0.35, sp = 2.4) => (u) => (Math.sin(T * sp + u * 3) * amp * 2 + Math.cos(T * sp * 0.7) * amp) * (0.3 + u);
  // front-facing head; returns the trunk tip
  const elHead = (cx, cy, R, o = {}) => {
    const flap = 1 + 0.07 * Math.sin(T * 3.1 + (o.ph || 0));
    [-1, 1].forEach((s) => { const ex = cx + s * R * 1.0, ey = cy + R * 0.05; outE(ex, ey, R * 0.82 * flap, R * 0.98, EL.ear, EL.earD, 0.35); ell(ex + s * R * 0.08, ey, R * 0.55 * flap, R * 0.72, EL.earIn, mixc(EL.earIn, EL.earD, 0.5), 0.5); });
    outE(cx, cy, R * 0.74, R * 0.84, EL.skin, EL.dark, 0.3);
    // forehead highlight + brow bumps
    for (let y = Math.floor(cy - R * 0.75); y < cy - R * 0.3; y++) for (let x = Math.floor(cx - R * 0.5); x < cx + R * 0.5; x++) { const dx = (x - cx) / (R * 0.45), dy = (y - (cy - R * 0.55)) / (R * 0.2); if (dx * dx + dy * dy < 1 && 0.45 > bay(x, y)) put(x, y, EL.light); }
    line(cx - R * 0.5, cy - R * 0.22, cx - R * 0.22, cy - R * 0.28, EL.wr); line(cx + R * 0.5, cy - R * 0.22, cx + R * 0.22, cy - R * 0.28, EL.wr);
    // tusks
    if (!o.noTusk) [-1, 1].forEach((s) => { for (let k = 0; k <= 12; k++) { const u = k / 12, x = cx + s * (R * 0.26 + u * R * 0.3), y = cy + R * 0.45 + u * R * 0.55 - u * u * R * 0.2, r = Math.max(1, R * 0.09 * (1 - u * 0.6)); disc(x, y, r + 1, ink); } for (let k = 0; k <= 12; k++) { const u = k / 12, x = cx + s * (R * 0.26 + u * R * 0.3), y = cy + R * 0.45 + u * R * 0.55 - u * u * R * 0.2, r = Math.max(1, R * 0.09 * (1 - u * 0.6)); ell(x, y, r, r, EL.tusk, EL.tuskD, 0.2); } });
    // eyes (blink every ~3 s)
    const bl = ((T + (o.ph || 0)) % 3.2) > 3.0;
    [-1, 1].forEach((s) => { const x = cx + s * R * 0.36, y = cy - R * 0.02, r = Math.max(2, R * 0.09); if (bl) { line(x - r, y, x + r, y, ink, Math.max(1, Math.round(R / 40))); return; } disc(x, y, r + 1, ink); disc(x, y, r, C('#3a2a2a')); put(x - r * 0.3, y - r * 0.4, white); if (r > 3) put(x - r * 0.3 + 1, y - r * 0.4, white); line(x - r * 1.4, y - r * 1.6, x + r * 0.8, y - r * 1.9, EL.wr); });
    const a0 = o.a0 == null ? Math.PI / 2 : o.a0;
    const pts = chain(cx, cy + R * 0.2, a0, R * (o.len || 1.75), 26, o.bend || sway());
    return trunk(pts, R * 0.27, R * 0.13, o);
  };
  // standing elephant (front view): body + legs behind the head
  const elBody = (cx, gy, R) => {
    outE(cx, gy - R * 1.55, R * 1.45, R * 0.95, EL.skin, EL.dark, 0.1);
    [-1, 1].forEach((s) => { const x = cx + s * R * 1.05; rect(Math.round(x - R * 0.26) - 1, Math.round(gy - R * 1.1), Math.round(R * 0.52) + 2, Math.round(R * 1.1) + 1, ink); for (let y = Math.round(gy - R * 1.1); y < gy; y++) for (let xx = Math.round(x - R * 0.26); xx < x + R * 0.26; xx++) dput(xx, y, EL.dark, EL.wr, 0.3); });
    [-1, 1].forEach((s) => { const x = cx + s * R * 0.5; rect(Math.round(x - R * 0.3) - 1, Math.round(gy - R * 1.3), Math.round(R * 0.6) + 2, Math.round(R * 1.3) + 1, ink); for (let y = Math.round(gy - R * 1.3); y < gy; y++) for (let xx = Math.round(x - R * 0.3); xx < x + R * 0.3; xx++) dput(xx, y, EL.skin, EL.dark, (xx - x) / (R * 0.6) + 0.5); for (let k = -1; k <= 1; k++) disc(x + k * R * 0.17, gy - 2, Math.max(1, R * 0.07), EL.tusk); });
  };

  // ---------- backdrops ----------
  const savanna = (pan = 0) => {
    vsky('#f2a66a', '#ffe6a8', 0, 176);
    const sx = 300 - pan * 0.2, sy = 70; for (let y = sy - 26; y <= sy + 26; y++) for (let x = sx - 26; x <= sx + 26; x++) { const d = Math.hypot(x - sx, y - sy); if (d < 22) put(x, y, d < 18 ? C('#fff4c8') : C('#ffe08a')); }
    // drifting clouds
    const cl = (cx, cy, w) => { for (let y = cy - 5; y <= cy + 5; y++) for (let x = cx - w; x <= cx + w; x++) { const dx = (x - cx) / w, dy = (y - cy) / 5; if (dx * dx + dy * dy > 1 + 0.25 * Math.sin(x * 0.6 + cx)) continue; put(x, y, dy > 0.3 ? C('#f6c890') : C('#fff0d4')); } };
    const cd = (T * 4) % 560; cl(((cd + 30) % 560) - 35, 46, 26); cl(((cd * 0.7 + 300) % 560) - 35, 22, 18); cl(((cd * 0.85 + 150) % 560) - 35, 34, 22);
    // far hills (parallax)
    for (let x = 0; x < LW; x++) { const h = 22 + Math.sin((x + pan * 0.3) * 0.03) * 8 + Math.sin((x + pan * 0.3) * 0.081) * 4; for (let y = Math.round(150 - h * 0.8); y < 176; y++) put(x, y, C('#c98a62')); }
    // acacia silhouettes
    const ac = (x, y, s) => { rect(Math.round(x), Math.round(y), 3 * s, 26 * s, C('#6b4a3a')); line(x + 1, y + 8, x - 10 * s, y - 2, C('#6b4a3a'), 2); line(x + 2, y + 6, x + 12 * s, y - 3, C('#6b4a3a'), 2); ell(x + 1, y - 4, 26 * s, 6 * s, C('#5f6e3a')); ell(x + 1, y - 7, 18 * s, 4 * s, C('#76874a')); };
    ac(30 - pan * 0.5, 146, 1); ac(250 - pan * 0.5, 156, 0.7); ac(450 - pan * 0.5, 150, 0.85);
    // grass
    for (let y = 176; y < LH; y++) for (let x = 0; x < LW; x++) { const band = Math.floor((y - 176) / (5 + (y - 176) * 0.12)) & 1; put(x, y, band ? C('#d4a850') : C('#c49640')); if (((x * 7 + y * 13 + Math.floor(T * 2) * 3) % 31) === 0) put(x, y, C('#8e6e2c')); }
    for (let x = 0; x < LW; x++) put(x, 176, C('#8e8a3c'));
  };
  const header = (s, col = white) => { const sz = mask(s, 12).w <= 170 ? 12 : 10; win(RX - 93, 20, 186, 30); ctext(s, RX, 20 + Math.round((30 - sz) / 2), col, ink, sz); };
  const boneIcon = (cx, cy, s = 1) => { const b = C('#fff6e4'); rect(cx - 12 * s, cy - 2 * s, 24 * s, 4 * s, ink); [[-12, -3], [-12, 3], [12, -3], [12, 3]].forEach(([x, y]) => disc(cx + x * s, cy + y * s, 4 * s + 1, ink)); [[-12, -3], [-12, 3], [12, -3], [12, 3]].forEach(([x, y]) => disc(cx + x * s, cy + y * s, 4 * s, b)); rect(cx - 12 * s, cy - 1 * s, 24 * s, 2 * s + 1, b); };
  const xmark = (cx, cy, r) => { line(cx - r, cy - r, cx + r, cy + r, ink, 5); line(cx + r, cy - r, cx - r, cy + r, ink, 5); line(cx - r, cy - r, cx + r, cy + r, red, 3); line(cx + r, cy - r, cx - r, cy + r, red, 3); };

  // ======================= SCENES =======================
  // S1 hook (0 - 6.3): head close-up on the savanna, hook text at full size from frame 0; pull back to the whole elephant
  const sceneHook = () => {
    const pull = step(H.ease.inOut(pr(wd(1, 'thats') - 0.1, wd(1, 'trunk') - 0.05)), 10);
    savanna(pull * 20);
    const R = H.lerp(54, 34, pull), cx = 170 + Math.round(Math.sin(T * 1.3) * 2), cy = Math.round(H.lerp(92, 128, pull));
    if (pull > 0) elBody(cx, cy + R * 2.15, R);
    const tip = elHead(cx, cy, R, { bend: (u) => (1.5 * u * u + Math.sin(T * 2.6 + u * 3) * 0.5 * u) });
    if (T < 1.4) {
      const wob = Math.round(Math.sin(T * 6) * 1);
      ctext('THIS IS', RX, 46 + wob, white, ink, 24, ink);
      ctext('A NOSE', RX, 80 + wob, gold, ink, 24, ink);
      hand(tip.tx - 44 + (Math.floor(T * 6) % 2) * 2, tip.ty - 30);
    }
    if (pull <= 0) {
      if (on(wd(0, 'ninety'))) popText('90,000', RX, 44, wd(0, 'ninety'), gold, 24);
      if (on(wd(0, 'ninety')) && T < wd(0, 'no') - 0.1) ctext('MUSCLE BUNDLES', RX, 84, white, ink, 12, ink);
      if (on(wd(0, 'no'))) { const k = T - wd(0, 'no'); const bob = k < 0.25 ? Math.round(-Math.sin(k / 0.25 * Math.PI) * 5) : 0; boneIcon(RX - 52, 100 + bob, 1); xmark(RX - 52, 100 + bob, 11); text('0 BONES', RX - 30, 94 + bob, white, ink, 12, ink); }
    }
    if (on(wd(1, 'trunk'))) { tag('TRUNK', RX, 150, wd(1, 'trunk'), gold, 16); sparkle(tip.tx + 6, tip.ty, 0); }
  };

  // S2 (6.3 - 12.17): X-ray of the trunk: muscle bundles squeeze, it bends anywhere, grows "elbows"
  const MU = { base: C('#a8343e'), b1: C('#e0646e'), b2: C('#f49aa0'), skin: C('#5e5a72') };
  const sceneScan = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, C('#2a3448'), C('#222a3c'), (y / LH) * 0.6 + ((((x >> 3) + (y >> 3)) & 1) ? 0.15 : 0));
    // scan grid lines
    for (let x = 0; x < 258; x += 18) for (let y = 30; y < 250; y++) if (((y + Math.floor(T * 12)) & 3) === 0) put(x, y, C('#3c4c66'));
    const tb = wd(3, 'bend'), te = wd(4, 'elbow');
    const kinkA = Math.floor((T - te) / 0.5), r = H.rng(100 + Math.max(0, kinkA));
    const k1 = 0.25 + r() * 0.2, k2 = 0.6 + r() * 0.2, s1 = r.chance(0.5) ? 1 : -1;
    const bendAmt = step(pr(tb - 0.1, tb + 0.5), 6);
    const bend = (u) => {
      let b = Math.sin(T * 2 + u * 4) * 0.4;
      b += bendAmt * Math.sin(u * 7 - T * 4) * 2.4;
      if (T >= te - 0.1) { b = Math.sin(T * 2 + u * 4) * 0.3; b += s1 * 13 * Math.exp(-((u - k1) ** 2) / 0.002) - s1 * 11 * Math.exp(-((u - k2) ** 2) / 0.002); }
      return b;
    };
    const pts = chain(-14, 138, -0.08, 268, 60, bend); { let a = 1e9, b = -1e9; pts.forEach((q) => { a = Math.min(a, q[1]); b = Math.max(b, q[1]); }); const dy = Math.round(140 - (a + b) / 2); pts.forEach((q) => { q[1] += dy; }); } // 16:9: keep the bent trunk vertically inside the short frame
    const n = pts.length, wa = (i) => H.lerp(30, 16, i / (n - 1));
    pts.forEach(([x, y], i) => disc(x, y, wa(i) + 1.5, ink));
    pts.forEach(([x, y], i) => disc(x, y, wa(i), MU.skin));
    pts.forEach(([x, y], i) => disc(x, y, wa(i) * 0.8, MU.base));
    const sq = T >= wd(2, 'squeeze') - 0.1;
    for (let i = 1; i < n; i++) {
      const [x, y] = pts[i], [px, py] = pts[i - 1], a = Math.atan2(y - py, x - px) + Math.PI / 2, w = wa(i) * 0.8;
      for (let j = -2; j <= 2; j++) {
        const pulse = sq ? 1 + 0.45 * Math.sin(T * 9 - i * 0.55 + j * 0.8) : 1;
        const bx = x + Math.cos(a) * j * w * 0.36, by = y + Math.sin(a) * j * w * 0.36, rr = Math.max(1, w * 0.15 * pulse);
        if ((i + (j & 1)) % 2) continue;
        ell(bx, by, rr, rr, pulse > 1.2 ? MU.b2 : MU.b1);
      }
    }
    // the "new elbows": blinking rings where the trunk kinks
    if (T >= te - 0.1) [k1, k2].forEach((kk, q) => { const [x, y] = pts[Math.round(kk * (n - 1))], rb = (Math.floor(T * 8) % 2) ? 22 : 25; for (let a = 0; a < TAU; a += 0.07) put(x + Math.cos(a) * rb, y + Math.sin(a) * rb, gold); if (q === 0) sparkle(x + 18, y - 22, 1); });
    header('TRUNK X-RAY');
    win(RX - 93, 58, 186, 46); text('BONES: 0', RX - 82, 65, white, ink, 12); if (on(wd(2, 'muscles'))) text('BUNDLES 90K', RX - 82, 85, gold, ink, 12);
    if (on(wd(2, 'squeeze')) && T < tb - 0.1) tag('SQUEEZE!', RX, 134, wd(2, 'squeeze'), white, 16);
    if (on(tb) && T < te - 0.1) tag('BEND ANYWHERE', RX, 134, tb, gold, 12);
    if (on(te)) popText('NEW ELBOW!', RX, 134, te, gold, 16);
  };

  // S3 (12.17 - 16.42): the trunk lowers gently and lifts ONE tortilla chip without cracking it
  const yard = () => {
    vsky('#8ccbe8', '#d8f0f4', 0, 60);
    for (let y = 40; y < 190; y++) for (let x = 0; x < LW; x++) { const row = Math.floor((y - 40) / 10), seam = (y - 40) % 10 === 0 || (x + (row & 1) * 14) % 28 === 0; put(x, y, seam ? C('#b89a78') : ((x * 3 + y * 5) % 19 === 0 ? C('#e6cfa8') : C('#d8bc92'))); }
    for (let x = 0; x < LW; x++) put(x, 40, C('#8a7058'));
    // hay on the floor
    for (let y = 190; y < LH; y++) for (let x = 0; x < LW; x++) put(x, y, (((x * 11 + y * 7) % 13) < 2) ? C('#e8c870') : ((x + y) % 7 ? C('#c8a058') : C('#b08848')));
    // table
    rect(55, 206, 220, 8, ink); rect(56, 207, 218, 6, C('#a8683a')); rect(56, 207, 218, 2, C('#c88a52')); rect(70, 214, 8, 34, C('#7a4a28')); rect(252, 214, 8, 34, C('#7a4a28'));
  };
  const chipSpr = (cx, cy, ang, s = 1) => { const p = [[0, -9], [9, 7], [-9, 7]].map(([x, y]) => [cx + (x * Math.cos(ang) - y * Math.sin(ang)) * s, cy + (x * Math.sin(ang) + y * Math.cos(ang)) * s]); poly(grow(p, cx, cy, 1.4), ink); poly(p, C('#f2c45a')); put(cx - 2, cy + 2, C('#c8902a')); put(cx + 2, cy, C('#c8902a')); put(cx, cy + 4, C('#c8902a')); put(cx - 1, cy - 3, C('#ffe49a')); };
  const sceneChip = () => {
    yard();
    const tp = wd(6, 'pick');
    const lower = H.ease.inOut(pr(CUT.chip, tp)), lift = H.ease.inOut(pr(tp + 0.1, tp + 1.1));
    const len = H.lerp(122, 194, lower) - lift * 37 + Math.sin(T * 3) * 2;
    const bend = (u) => -0.6 + Math.sin(T * 1.8 + u * 2) * 0.15;
    // bowl
    const bx = 160, by = 200; ell(bx, by, 30, 9, ink); ell(bx, by, 29, 8, C('#4a8ac8'), C('#2e6aa8'), 0.1); for (let x = bx - 26; x <= bx + 26; x++) put(x, by - 5, C('#8ac0ec'));
    for (let k = 0; k < 6; k++) chipSpr(bx - 18 + k * 7, by - 6 - (k % 2) * 3, k * 0.9, 0.8);
    const pts = chain(190, -12, Math.PI / 2 + 0.3, len, 30, bend), tip = trunk(pts, 20, 9);
    // the chip: in the bowl until the pick, then held at the tip
    if (T < tp) chipSpr(bx + 4, by - 12, 0.3, 1.3); else chipSpr(tip.tx, tip.ty + 6, 0.3 + Math.sin(T * 4) * 0.1, 1.3);
    header('GRIP TEST');
    // force bar (stays low = gentle)
    win(RX - 93, 58, 186, 26); text('FORCE', RX - 84, 66, white, ink, 10);
    const f = 0.12 + 0.03 * Math.sin(T * 9); rect(RX - 30, 65, 116, 12, ink); rect(RX - 29, 66, Math.round(114 * f), 10, green); for (let x = RX - 29; x < RX + 85; x += 14) put(x, 76, C('#3a3050'));
    if (on(wd(5, 'gentle'))) tag('GENTLE MODE', RX, 94, wd(5, 'gentle'), gold, 12);
    if (on(wd(6, 'one'))) tag('x1 CHIP', RX, 124, wd(6, 'one'), white, 12);
    if (on(wd(6, 'cracking'))) { popText('0', RX - 52, 160, wd(6, 'cracking'), gold, 32); popText('CRACKS', RX + 20, 168, wd(6, 'cracking'), gold, 16); for (let k = 0; k < 3; k++) sparkle(tip.tx - 16 + k * 16, tip.ty - 14 + (k % 2) * 6, k); }
  };

  // S4 (16.42 - 24.3): vacuum: Kelly drinks from a tank, the scientist films, 3 litres a second
  const scientist = (x, gy) => {
    const coat = C('#f4f4f8'), skin = C('#c88a64'), hair = C('#3a2a24'), bob = Math.floor(T * 4) % 2;
    rect(x - 9, gy - 34, 18, 30, ink); rect(x - 8, gy - 33, 16, 28, coat); rect(x - 1, gy - 33, 2, 28, C('#c8c8d8'));
    rect(x - 7, gy - 5, 5, 5, C('#3a3a50')); rect(x + 2, gy - 5, 5, 5, C('#3a3a50'));
    disc(x, gy - 42, 9, ink); disc(x, gy - 42, 8, skin); rect(x - 8, gy - 52, 16, 6, hair); rect(x - 8, gy - 48, 3, 6, hair);
    put(x - 3, gy - 42, ink); put(x + 3, gy - 42, ink); if ((T % 2.7) > 2.55) { put(x - 3, gy - 42, skin); put(x + 3, gy - 42, skin); }
    // clipboard + writing hand
    rect(x - 22, gy - 30 + bob, 12, 15, ink); rect(x - 21, gy - 29 + bob, 10, 13, C('#c89a5a')); rect(x - 20, gy - 27 + bob, 8, 10, white); for (let k = 0; k < 4; k++) rect(x - 19, gy - 26 + bob + k * 2, 5 + ((k + Math.floor(T * 3)) % 3), 1, C('#7a7a9a'));
    // camera on a tripod
    line(x + 14, gy, x + 20, gy - 24, ink, 1); line(x + 26, gy, x + 20, gy - 24, ink, 1); rect(x + 13, gy - 33, 16, 10, ink); rect(x + 14, gy - 32, 14, 8, C('#4a4a5e')); disc(x + 13, gy - 28, 3, C('#9ac0e8')); if (Math.floor(T * 2) % 2) put(x + 26, gy - 31, red);
  };
  const sceneVac = () => {
    yard();
    rect(0, 206, LW, 64, C('#c8a058')); // floor in front (no table here)
    const cx = 120, cy = 62, R = 38;
    const ts = wd(9, 'sucked'), te = wd(9, 'second') + 0.4;
    const drink = pr(ts - 0.1, CUT.shower);
    // glass tank with water
    const lvl = Math.round(H.lerp(170, 226, step(drink, 24)));
    for (let y = 158; y < 240; y++) for (let x = 46; x < 196; x++) put(x, y, y >= lvl ? ((x + y + Math.floor(T * 12)) % 9 === 0 ? blueL : (y === lvl ? C('#cfeaff') : blue)) : (0.18 > bay(x, y) ? C('#e8f6ff') : mixc(get(x, y), C('#dff2ff'), 0.35)));
    for (let x = 45; x < 197; x++) { put(x, 157, ink); put(x, 240, ink); } for (let y = 157; y < 241; y++) { put(45, y, ink); put(196, y, ink); }
    rect(46, 158, 3, 82, C('#e8f6ff'));
    const len = R * 2.6 + (lvl - 170) * 0.95;
    // head drawn first (ears behind), trunk on top
    const tip = elHead(cx, cy, R, { len: len / R, bend: (u) => 0.25 + Math.sin(T * 2 + u * 3) * 0.08, water: drink > 0 && T < CUT.shower });
    // ripples / suction swirl at the tip
    if (T >= wd(7, 'vacuum') - 0.1) { const rb = 6 + (Math.floor(T * 12) % 4) * 3; for (let a = 0; a < TAU; a += 0.2) { const x = tip.tx + Math.cos(a + T * 6) * rb, y = tip.ty + Math.sin(a + T * 6) * rb * 0.5; if (y > lvl - 2) put(x, y, white); } }
    if (on(wd(8, 'georgia'))) scientist(232, 236);
    header('SUCTION TEST');
    if (on(wd(7, 'vacuum')) && T < wd(8, 'georgia') - 0.1) tag('VACUUM MODE', RX, 62, wd(7, 'vacuum'), gold, 12);
    if (on(wd(8, 'georgia')) && T < wd(8, 'kelly') - 0.1) tag('GEORGIA TECH', RX, 62, wd(8, 'georgia'), white, 12);
    if (on(wd(8, 'kelly'))) { tag('KELLY', RX, 62, wd(8, 'kelly'), gold, 16); }
    if (drink > 0) { const L = Math.min(9.9, Math.max(0, (T - ts) * 3)); text(L.toFixed(1) + 'L', 54, 164, white, ink, 10); }
    if (on(wd(9, 'three'))) popText('3 L/SEC', RX, 120, wd(9, 'three'), gold, 24);
  };

  // S5 (24.3 - 27.42): 24 shower heads running backwards (water flies UP into them)
  const sceneShower = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) { const g = (x % 22 === 0) || (y % 22 === 0); put(x, y, g ? C('#7aa8a2') : (((x / 22 | 0) + (y / 22 | 0)) & 1 ? C('#a6d4cc') : C('#98c8c0'))); }
    const t0 = CUT.shower + 0.12;
    let shown = 0;
    for (let k = 0; k < 24; k++) {
      const ta = t0 + k * 0.045; if (T < ta - 0.1) continue; shown++;
      const c = k % 6, rw = Math.floor(k / 6), x = 40 + c * 40, y = 46 + rw * 50;
      rect(x - 1, y - 18, 4, 14, ink); rect(x, y - 18, 2, 14, C('#c8ccd8'));
      ell(x + 1, y - 2, 13, 6, ink); ell(x + 1, y - 2, 12, 5, C('#dfe2ea'), C('#9aa0b2'), 0.0); for (let i = -2; i <= 2; i++) put(x + 1 + i * 4, y + 2, C('#5a6070'));
      // reversed water: drops travel up into the head
      for (let d = 0; d < 5; d++) { const ph = ((T * 2.4 + d * 0.2 + k * 0.13) % 1), dx = x + 1 + (d - 2) * 4 + Math.round((1 - ph) * (d - 2) * 2), dy = Math.round(y + 4 + (1 - ph) * 34); rect(dx, dy, 1, 3, blue); put(dx, dy, blueL); }
    }
    header('SHOWER HEADS: ' + Math.min(24, shown));
    if (on(wd(10, 'twentyfour'))) popText('x24', RX, 66, wd(10, 'twentyfour'), gold, 32);
    if (on(wd(10, 'backwards'))) { const b = Math.floor(T * 4) % 2; const x0 = RX - 17, y0 = 140; [0, 18].forEach((o) => { poly([[x0 + o + 16, y0 - 10], [x0 + o + 16, y0 + 10], [x0 + o, y0]], ink); poly([[x0 + o + 15, y0 - 8], [x0 + o + 15, y0 + 8], [x0 + o + 2, y0]], b ? gold : white); }); }
  };

  // S6 (27.42 - 29.66): nostril cam: the two nostrils stretch open, air rushes in
  const sceneNose = () => {
    vsky('#f2a66a', '#ffe6a8', 0, LH);
    const cx = 170, cy = 140, R = 96 + Math.round(Math.sin(T * 3) * 2);
    disc(cx, cy, R + 2, ink); ell(cx, cy, R, R, EL.skin, EL.dark, 0.35);
    for (let k = 1; k <= 4; k++) { const rr = R * (0.55 + k * 0.1); for (let a = 0.4; a < Math.PI - 0.4; a += 0.03) put(cx + Math.cos(a + Math.PI) * rr, cy + Math.sin(a + Math.PI) * rr * 0.9, EL.wr); }
    // the finger at the top of the tip
    disc(cx, cy - R + 6, 22, ink); ell(cx, cy - R + 6, 20, 16, EL.light, EL.skin, 0.3);
    const st = step(H.ease.out(pr(wd(11, 'stretch') - 0.1, wd(11, 'stretch') + 0.35)), 5);
    [-1, 1].forEach((s) => { const nx = cx + s * 36, rx = 15 + st * 6 + Math.round(Math.sin(T * 6) * 1), ry = 22 + st * 9; ell(nx, cy + 10, rx + 2, ry + 2, EL.wr); ell(nx, cy + 10, rx, ry, C('#2a1e2a'), C('#140c16'), 0.0); });
    // air streaming in
    for (let k = 0; k < 18; k++) { const ph = (T * 1.8 + k * 0.137) % 1, a = k / 18 * TAU, s = k % 2 ? 1 : -1, d = (1 - ph) * 150 + 20, x = cx + s * 36 + Math.cos(a) * d, y = cy + 10 + Math.sin(a) * d; if (Math.hypot(x - cx, y - cy) < R) continue; rect(Math.round(x), Math.round(y), 2, 2, white); }
    if (on(wd(11, 'nostrils'))) tag('NOSTRIL CAM', RX, 40, wd(11, 'nostrils'), white, 12);
    if (on(wd(11, 'stretch'))) { popText('+64%', RX, 90, wd(11, 'stretch'), gold, 32); popText('ROOM', RX, 132, wd(11, 'stretch'), gold, 16); }
  };

  // S7 (29.66 - 31.63): RPG item window: NOSE, HAND, STRAW
  const sceneInv = () => {
    savanna(40);
    const R = 34, cx = 160, gy = 218;
    elBody(cx, gy, R);
    elHead(cx, gy - R * 2.1, R, { ph: 1.2, bend: (u) => (Math.sin(T * 5 + u * 4) * 1.2 * u + 1.2 * u) });
    if (swin(RX - 93, 58, 186, 116, CUT.inv + 0.05)) {
      text('ITEMS', RX - 84, 66, gold, ink, 12);
      const slot = (x, t0, lbl, draw) => { if (!on(t0)) return; const k = T - t0 + 0.1, by = k < 0.25 ? Math.round(-Math.sin(k / 0.25 * Math.PI) * 6) : 0; rect(x - 26, 84, 52, 50, C('#1c2e74')); for (let i = x - 26; i < x + 26; i++) { put(i, 84, grey); put(i, 133, grey); } draw(x, 108 + by); ctext(lbl, x, 142, white, ink, 12); };
      slot(RX - 60, wd(12, 'nose'), 'NOSE', (x, y) => { const p = chain(x - 14, y - 12, 0.6, 34, 10, (u) => -1.6); trunk(p, 7, 4); });
      slot(RX, wd(12, 'hand'), 'HAND', (x, y) => { const sk = C('#f2c09a'); rect(x - 10, y - 4, 20, 16, ink); rect(x - 9, y - 3, 18, 14, sk); for (let f = 0; f < 4; f++) { rect(x - 9 + f * 5, y - 15, 4, 12, ink); rect(x - 8 + f * 5, y - 14, 2, 11, sk); } rect(x - 15, y, 6, 4, ink); rect(x - 14, y + 1, 5, 2, sk); });
      slot(RX + 60, wd(12, 'straw'), 'STRAW', (x, y) => { for (let i = 0; i < 30; i++) { const xx = x - 10 + i * 0.7, yy = y + 12 - i; rect(Math.round(xx) - 1, Math.round(yy) - 1, 6, 3, ink); } for (let i = 0; i < 30; i++) { const xx = x - 10 + i * 0.7, yy = y + 12 - i; rect(Math.round(xx), Math.round(yy), 4, 1, (Math.floor(i / 4) & 1) ? white : red); } });
    }
    header('ONE TRUNK =');
  };

  // S8 (31.63 - 33.1): yours just sneezes
  const sceneSneeze = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, C('#b8c4dc'), C('#a4b2ce'), (y / LH) * 0.8 + ((((x >> 4) + (y >> 4)) & 1) ? 0.15 : 0));
    const ts = wd(13, 'sneezes'), sn = T >= ts - 0.1, pre = !sn;
    const jerk = sn ? Math.round(10 * Math.max(0, 1 - (T - ts) * 3)) : Math.round(-pr(CUT.sneeze, ts) * 6);
    const cx = 160, cy = 132 + jerk, R = 78, sk = C('#f2c09a'), skD = C('#d89e78');
    // shirt + neck
    rect(cx - 70, cy + 70, 140, 120, ink); rect(cx - 69, cy + 71, 138, 120, C('#4a7ac0')); rect(cx - 16, cy + 50, 32, 26, sk);
    disc(cx, cy, R + 1, ink); ell(cx, cy, R, R * 0.95, sk, skD, 0.3);
    ell(cx - R, cy + 4, 12, 18, ink); ell(cx - R, cy + 4, 11, 17, sk, skD, 0.3);
    // hair
    for (let y = Math.floor(cy - R); y < cy - R * 0.45; y++) for (let x = Math.floor(cx - R); x < cx + R; x++) { const dx = (x - cx) / R, dy = (y - cy) / (R * 0.95); if (dx * dx + dy * dy < 1.02) put(x, y, (x + y) % 9 ? C('#5a3a2a') : C('#7a5038')); }
    // eyes: squeezed shut, nose, mouth
    [-1, 1].forEach((s) => { const x = cx + s * 28 + 8, y = cy - 6; if (pre && Math.floor(T * 8) % 3) { disc(x, y, 6, ink); put(x - 2, y - 2, white); } else { line(x - 9, y - 4, x, y, ink, 2); line(x, y, x - 9, y + 4, ink, 2); } });
    ell(cx + 18, cy + 14, 9, 7, skD); ell(cx + 18, cy + 12, 7, 5, sk);
    if (sn) { ell(cx + 18, cy + 42, 18, 12, ink); ell(cx + 18, cy + 42, 15, 9, C('#a8343e')); } else line(cx + 6, cy + 40, cx + 30, cy + 40, ink, 2);
    if (sn) for (let k = 0; k < 26; k++) { const r2 = H.rng(k + 9), a = -0.7 + r2() * 1.4, d = (T - ts + 0.1) * (120 + r2() * 160); if (d > 180) continue; rect(Math.round(cx + 30 + Math.cos(a) * d), Math.round(cy + 30 + Math.sin(a) * d), 2, 2, k % 3 ? C('#d8f0ff') : white); }
    if (sn) popText('ACHOO!', RX, 60, ts, white, 24); else { tag('YOUR NOSE', RX, 56, CUT.sneeze + 0.05, white, 16); }
  };

  // S9 end (33.1 - end): back on the savanna, trunk up, RPG question for the comments (loops to the hook)
  const ITEMS = ['CHIPS?', 'REMOTE?', 'CAKE?', 'A CAT?', '???'];
  const sceneEnd = () => {
    savanna(0);
    const R = 52, cx = 158 + Math.round(Math.sin(T * 1.3) * 2), cy = 120;
    const raise = step(H.ease.inOut(pr(CUT.end, wd(14, 'trunk'))), 8);
    const tip = elHead(cx, cy, R, { bend: (u) => H.lerp(1.5 * u * u, -3.6, raise) + Math.sin(T * 3 + u * 3) * 0.5 * u });
    if (raise >= 1) sparkle(tip.tx, tip.ty - 8, 2);
    if (swin(RX - 93, 40, 186, 62, wd(14, 'if') - 0.1)) {
      ctext('TRUNK FOR A DAY', RX, 52, white, ink, 10);
      if (on(wd(14, 'grab'))) { const it = ITEMS[Math.min(ITEMS.length - 1, Math.floor((T - wd(14, 'grab')) / 0.35))]; text('GRAB: ' + it, RX - 62, 76, gold, ink, 12); hand(RX - 84 + (Math.floor(T * 6) % 2), 77); }
      else if (on(wd(14, 'what'))) text('GRAB: ', RX - 62, 76, gold, ink, 12);
    }
    if (on(wd(14, 'first') + 0.3)) { const b = Math.floor(T * 3) % 2; ctext('COMMENT!', RX, 124, b ? gold : white, ink, 16, ink); }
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
    // 16:9: captions sit at the foot of the right-hand column (centre x 1480, y 1000 of 1920x1080)
    const u = Wd / W0, size = 44, y = 1000 * u; ctx.save(); ctx.font = size + 'px "Press Start 2P"'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 28, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = u * Math.min(1, 780 / total);
    const k = 0.85 + 0.15 * H.ease.back(H.clamp((t - c.s + 0.05) / 0.17));
    ctx.translate(1480 * u, y); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const onw = t >= c.grp[i][1] - 0.04; const cur = onw && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.lineJoin = 'miter'; ctx.lineWidth = 13; ctx.strokeStyle = '#1a1020'; ctx.strokeText(s, x, 0); ctx.fillStyle = '#1a1020'; ctx.fillText(s, x + 5, 5); ctx.fillStyle = cur ? '#ffe600' : '#fbf6ee'; ctx.globalAlpha = onw ? 1 : 0.55; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  const PUNCH = () => [wd(0, 'ninety'), wd(0, 'bones'), wd(1, 'trunk'), wd(4, 'elbow'), wd(6, 'cracking'), wd(9, 'three'), wd(10, 'twentyfour'), wd(11, 'stretch'), wd(13, 'sneezes'), wd(14, 'grab')];
  function explainer(ctx, W, H_, t) {
    T = Math.floor(t * 12) / 12; // 12 fps game tick
    buf.fill(0);
    const sc = T < CUT.scan ? sceneHook : T < CUT.chip ? sceneScan : T < CUT.vac ? sceneChip : T < CUT.shower ? sceneVac : T < CUT.nose ? sceneShower : T < CUT.inv ? sceneNose : T < CUT.sneeze ? sceneInv : T < CUT.end ? sceneSneeze : sceneEnd;
    sc();
    const near = (c, w = 0.25) => Math.abs(T - c) < w;
    if (near(CUT.scan)) mosaic(Math.round(16 - Math.abs(T - CUT.scan) / 0.25 * 15));
    if (near(CUT.chip, 0.17)) iris(Math.abs(T - CUT.chip) / 0.17, 170, 135);
    if (near(CUT.vac)) swirl(1 - Math.abs(T - CUT.vac) / 0.25);
    if (near(CUT.shower)) mosaic(Math.round(16 - Math.abs(T - CUT.shower) / 0.25 * 15));
    if (near(CUT.nose, 0.17)) iris(Math.abs(T - CUT.nose) / 0.17, 170, 135);
    if (near(CUT.inv, 0.17)) swirl(1 - Math.abs(T - CUT.inv) / 0.17);
    if (near(CUT.sneeze)) mosaic(Math.round(16 - Math.abs(T - CUT.sneeze) / 0.25 * 15));
    if (near(CUT.end, 0.17)) iris(Math.abs(T - CUT.end) / 0.17, 170, 135);
    // screen flash on the big reveals
    [wd(0, 'bones'), wd(4, 'elbow'), wd(10, 'twentyfour'), wd(13, 'sneezes')].forEach((f) => { if (T >= f - 0.1 && T < f) for (let i = 0; i < buf.length; i += 4) { buf[i] = Math.min(255, buf[i] + 80); buf[i + 1] = Math.min(255, buf[i + 1] + 70); buf[i + 2] = Math.min(255, buf[i + 2] + 50); } });
    if (!explainer.lc) { explainer.lc = document.createElement('canvas'); explainer.lc.width = LW; explainer.lc.height = LH; }
    const lx = explainer.lc.getContext('2d');
    lx.putImageData(new ImageData(buf, LW, LH), 0, 0);
    // camera: slow drift + a punch-in on each key word (smooth time, not the game tick)
    let pz = 0; PUNCH().forEach((p) => { const d = t - p + 0.05; if (d > 0 && d < 0.5) pz = Math.max(pz, 0.05 * Math.sin(Math.min(1, d / 0.12) * Math.PI / 2) * (1 - d / 0.5)); });
    const z = 1.05 + 0.02 * Math.sin(t * 0.6) + pz, dx = Math.sin(t * 0.7) * 12, dy = Math.cos(t * 0.53) * 9;
    ctx.save(); ctx.fillStyle = '#1a1020'; ctx.fillRect(0, 0, W, H_); ctx.imageSmoothingEnabled = false;
    ctx.translate(W / 2 + dx, H_ * 0.45 + dy); ctx.scale(z, z); ctx.drawImage(explainer.lc, -W / 2, -H_ * 0.45, W, H_); ctx.restore();
    captions(ctx, W, t);
  }

  // ================= SOUND: SNES chip palette + foley, cues on the same ticks as the picture =================
  function scoreSound(k) {
    const sq = (t, f, dur, gain, pan) => k.tone(t, { f, type: 'square', dur, gain, a: 0.001, hold: dur * 0.6, pan });
    const tri = (t, f, dur, gain, pan) => k.tone(t, { f, type: 'triangle', dur, gain, a: 0.002, hold: dur * 0.6, pan });
    const opn = (t0) => [0, 1, 2, 3].forEach((i) => k.withMinor(() => tri(t0 - 0.1 + i / 12, ['C5', 'E5', 'G5', 'C6'][i], 0.05, 0.1)));
    const mos = (c) => { for (let f = -3; f <= 3; f++) { const n = Math.round(16 - Math.abs(f / 12) / 0.25 * 15); if (n > 1) k.withMinor(() => sq(c + f / 12, 1500 / Math.sqrt(n), 0.07, 0.035)); } };
    // a tiny chip "trumpet" on frame 0 so the first second is not silent
    sq(0.02, 'G4', 0.09, 0.05); sq(0.12, 'C5', 0.09, 0.05); sq(0.22, 'E5', 0.18, 0.05);
    for (let t = 0.4; t < 1.4; t += 0.5) k.play('select', t, { gain: 0.4, minor: true });
    k.play('coin', wd(0, 'ninety') - 0.05, { gain: 0.9 });
    for (let i = 0; i < 6; i++) k.play('tick', wd(0, 'ninety') + i * 0.07, { gain: 0.5, minor: true });
    k.play('error', wd(0, 'bones') - 0.05, { f: 'E4', gain: 0.4 });
    for (let i = 0; i < 10; i++) k.withMinor(() => tri(wd(1, 'thats') - 0.1 + i * 0.09, 900 - i * 50, 0.05, 0.06));
    opn(wd(1, 'trunk')); k.play('sparkle', wd(1, 'trunk'), { n: 3, gain: 0.4 });
    mos(CUT.scan); k.play('boot', CUT.scan + 0.1, { gain: 0.25, minor: true });
    for (let t = wd(2, 'squeeze'); t < wd(3, 'bend'); t += 0.33) k.withMinor(() => k.tone(t, { f: [[0, 180], [0.12, 120]], type: 'square', dur: 0.12, gain: 0.04 }));
    opn(wd(2, 'squeeze'));
    k.play('swish', wd(3, 'bend') - 0.1, { dur: 0.5, gain: 0.5 }); opn(wd(3, 'bend'));
    k.play('powerup', wd(4, 'elbow') - 0.05, { gain: 0.6 });
    for (let t = wd(4, 'elbow') + 0.5; t < CUT.chip - 0.1; t += 0.5) k.play('jump', t, { gain: 0.3, minor: true });
    k.play('whoosh', CUT.chip - 0.17, { dur: 0.34, gain: 0.4 });
    opn(wd(5, 'gentle')); for (let i = 0; i < 6; i++) k.withMinor(() => tri(wd(5, 'gentle') + i * 0.12, 700 - i * 40, 0.06, 0.05));
    k.play('blip', wd(6, 'one') - 0.05, { f: 'A5', gain: 0.6 });
    k.play('pop', wd(6, 'pick') + 0.05, { f: 900, gain: 0.5 }); k.noise(wd(6, 'pick') + 0.05, { dur: 0.08, filter: 'highpass', f: 3000, gain: 0.05 });
    k.play('success', wd(6, 'cracking') - 0.05, { f: 'C6', gain: 0.4 });
    k.play('whoosh', CUT.vac - 0.25, { dur: 0.5, gain: 0.6 });
    k.noise(wd(7, 'vacuum') - 0.1, { dur: 0.9, filter: 'bandpass', f: [[0, 400], [0.9, 1600]], q: 1.5, gain: 0.06 });
    opn(wd(7, 'vacuum')); opn(wd(8, 'georgia'));
    k.play('shutter', wd(8, 'filmed') - 0.05, { gain: 0.5 });
    opn(wd(8, 'kelly')); k.play('ding', wd(8, 'kelly') + 0.05, { f: 'G5', gain: 0.3 });
    // slurp: gurgling bandpass bubbles while the water goes up
    for (let t = wd(9, 'sucked') - 0.1; t < CUT.shower - 0.2; t += 0.11) k.withMinor(() => k.tone(t, { f: [[0, 260 + ((t * 37) % 1) * 200], [0.08, 600]], type: 'sine', dur: 0.09, gain: 0.07 }));
    k.play('coin', wd(9, 'three') - 0.05, { gain: 0.9 });
    mos(CUT.shower);
    for (let i = 0; i < 24; i++) k.play('blip', CUT.shower + 0.12 + i * 0.045, { f: 600 + i * 30, gain: 0.25, minor: true });
    k.noise(CUT.shower + 0.2, { dur: CUT.nose - CUT.shower - 0.3, filter: 'highpass', f: 2500, gain: 0.03 });
    k.play('coin', wd(10, 'twentyfour') - 0.05, { gain: 0.8 });
    k.tone(wd(10, 'backwards') - 0.05, { f: [[0, 1200], [0.4, 300]], type: 'square', dur: 0.4, gain: 0.05 });
    k.play('whoosh', CUT.nose - 0.17, { dur: 0.34, gain: 0.4 });
    opn(wd(11, 'nostrils'));
    k.noise(wd(11, 'stretch') - 0.1, { dur: 0.6, filter: 'bandpass', f: [[0, 300], [0.6, 900]], q: 1, gain: 0.07 }); k.play('powerup', wd(11, 'stretch'), { gain: 0.4 });
    k.play('swish', CUT.inv - 0.17, { dur: 0.34, gain: 0.4 }); opn(CUT.inv + 0.05);
    ['nose', 'hand', 'straw'].forEach((w, i) => k.play('coin', wd(12, w) - 0.05, { gain: 0.6, f: ['E6', 'G6', 'C7'][i] }));
    mos(CUT.sneeze);
    k.tone(wd(13, 'yours'), { f: [[0, 300], [0.5, 500]], type: 'triangle', dur: 0.5, gain: 0.06 });
    k.play('hurt', wd(13, 'sneezes') - 0.05, { gain: 0.6 }); k.noise(wd(13, 'sneezes') - 0.03, { dur: 0.35, filter: 'highpass', f: 1500, gain: 0.12 });
    k.play('whoosh', CUT.end - 0.17, { dur: 0.34, gain: 0.4 });
    opn(wd(14, 'if') - 0.1);
    sq(wd(14, 'trunk'), 'G4', 0.09, 0.05); sq(wd(14, 'trunk') + 0.1, 'C5', 0.09, 0.05); sq(wd(14, 'trunk') + 0.2, 'E5', 0.2, 0.05);
    for (let t = wd(14, 'grab'); t < DURATION; t += 0.35) k.play('select', t, { gain: 0.4, minor: true });
    k.play('success', wd(14, 'first') + 0.3, { f: 'C6', gain: 0.4 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W0; window.VIDEO_H = H0;
})();
