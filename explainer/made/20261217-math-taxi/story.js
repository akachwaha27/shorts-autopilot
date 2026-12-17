// ================= 16-Bit Pixel Odyssey (humid Hong Kong dusk: brick-red cab, silver roof, jade-grey, dusty peach), vertical 1080x1920: "The Math Olympiad escape" (July 2016) =================
// 270x480 pixel buffer, nearest-neighbour x4, 12 fps game tick, Bayer dither, slate RPG windows; 21 shots. No neon, no flags.
(function () {
  const PH = [{"s": 0.25, "e": 2.41, "text": "You can't escape North Korea in a taxi.", "words": [["you", 0.25], ["cant", 0.47], ["escape", 0.75], ["north", 1.19], ["korea", 1.54], ["in", 1.9], ["a", 2.05], ["taxi", 2.12]]}, {"s": 3.18, "e": 4.53, "text": "This teenager took two.", "words": [["this", 3.18], ["teenager", 3.46], ["took", 4.03], ["two", 4.32]]}, {"s": 4.82, "e": 7.54, "text": "It's twenty sixteen, the Math Olympiad in Hong Kong.", "words": [["its", 4.82], ["twenty", 5.02], ["sixteen", 5.42], ["the", 5.88], ["math", 6.08], ["olympiad", 6.35], ["in", 6.88], ["hong", 7.01], ["kong", 7.28]]}, {"s": 7.91, "e": 9.79, "text": "He wins silver, for the fourth year running.", "words": [["he", 7.91], ["wins", 8.02], ["silver", 8.23], ["for", 8.56], ["the", 8.72], ["fourth", 8.88], ["year", 9.2], ["running", 9.42]]}, {"s": 10.58, "e": 12.95, "text": "But he's watched. No smartphone. No passport.", "words": [["but", 10.58], ["hes", 10.78], ["watched", 10.98], ["no", 11.46], ["smartphone", 11.59], ["no", 12.27], ["passport", 12.41]]}, {"s": 13.13, "e": 15.07, "text": "So the next day, he slips out of the dorm", "words": [["so", 13.13], ["the", 13.25], ["next", 13.44], ["day", 13.69], ["he", 13.88], ["slips", 14.0], ["out", 14.32], ["of", 14.5], ["the", 14.63], ["dorm", 14.82]]}, {"s": 15.07, "e": 16.57, "text": "and grabs a cab to the airport.", "words": [["and", 15.07], ["grabs", 15.25], ["a", 15.57], ["cab", 15.63], ["to", 15.82], ["the", 15.94], ["airport", 16.13]]}, {"s": 17.53, "e": 19.54, "text": "Not to fly. To find a South Korean.", "words": [["not", 17.53], ["to", 17.76], ["fly", 17.92], ["to", 18.15], ["find", 18.31], ["a", 18.62], ["south", 18.69], ["korean", 19.08]]}, {"s": 19.95, "e": 22.11, "text": "At an airline desk, he says where he's from.", "words": [["at", 19.95], ["an", 20.08], ["airline", 20.21], ["desk", 20.67], ["he", 20.93], ["says", 21.06], ["where", 21.32], ["hes", 21.65], ["from", 21.84]]}, {"s": 22.67, "e": 23.76, "text": "Staff ring the consulate.", "words": [["staff", 22.67], ["ring", 22.93], ["the", 23.14], ["consulate", 23.29]]}, {"s": 24.56, "e": 26.46, "text": "The answer? They're not allowed to fetch him.", "words": [["the", 24.56], ["answer", 24.72], ["theyre", 25.04], ["not", 25.37], ["allowed", 25.53], ["to", 25.91], ["fetch", 26.02], ["him", 26.29]]}, {"s": 26.63, "e": 28.48, "text": "So, taxi number two. Alone.", "words": [["so", 26.63], ["taxi", 26.81], ["number", 27.18], ["two", 27.74], ["alone", 28.02]]}, {"s": 28.68, "e": 29.74, "text": "He made it to the door.", "words": [["he", 28.68], ["made", 28.81], ["it", 29.05], ["to", 29.18], ["the", 29.3], ["door", 29.49]]}, {"s": 29.91, "e": 32.6, "text": "Then two months inside, before he could fly to Seoul.", "words": [["then", 29.91], ["two", 30.16], ["months", 30.36], ["inside", 30.74], ["before", 31.13], ["he", 31.51], ["could", 31.64], ["fly", 31.96], ["to", 32.15], ["seoul", 32.28]]}, {"s": 33.39, "e": 34.99, "text": "Would you get in that second taxi?", "words": [["would", 33.39], ["you", 33.69], ["get", 33.86], ["in", 34.04], ["that", 34.16], ["second", 34.4], ["taxi", 34.75]]}];
  const BEATS = PH.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const DURATION = PH[PH.length - 1].e + 1.0;
  const wd = (i, w, n = 0) => { const r = PH[i].words.filter((x) => x[0] === w)[n]; if (!r) throw new Error('missing word ' + i + ' ' + w); return r[1]; };
  const LEAD = 0.08, CUT = { hook: 0, two: wd(1, 'this') - 0.25, city: wd(2, 'its') - LEAD, exam: wd(2, 'the') - LEAD, medals: wd(3, 'he') - LEAD, minders: wd(4, 'but') - 0.3, items: wd(4, 'no') - LEAD, dorm: wd(5, 'so') - LEAD, map: wd(6, 'grabs') - LEAD, nofly: wd(7, 'not') - 0.4, crowd: wd(7, 'to', 1) - LEAD, desk: wd(8, 'at') - LEAD, says: wd(8, 'he') - LEAD, ring: wd(9, 'staff') - 0.2, line: wd(10, 'the') - 0.35, bridge: wd(11, 'so') - LEAD, front: wd(11, 'number') - LEAD, door: wd(12, 'he') - LEAD, room: wd(13, 'then') - LEAD, air: wd(13, 'before') - LEAD, end: wd(14, 'would') - 0.35 };
  const ORDER = Object.keys(CUT), CUTS = ORDER.map((k) => CUT[k]).slice(1);
  const LW = 270, LH = 480, W0 = 1080, H0 = 1920;
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
  const bay = (x, y) => BAYER[(y & 3) * 4 + (x & 3)];
  const C = (h) => H.hex(h);
  const ink = C('#221c22'), white = C('#f6efe0'), gold = C('#e8bc58'), grey = C('#a49c98'), red = C('#c8402f');
  const WB = ['#4c5d66', '#44545d', '#3c4a53', '#344149', '#2c383f', '#252f36'].map(C);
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
  const TAU = Math.PI * 2;
  const vsky = (c0, c1, y0, y1, x0 = 0, x1 = LW) => { c0 = C(c0); c1 = C(c1); for (let y = y0; y < y1; y++) { const f = (y - y0) / (y1 - y0) * 5, i = Math.min(4, Math.floor(f)); const a = mixc(c0, c1, i / 5), b = mixc(c0, c1, (i + 1) / 5); for (let x = x0; x < x1; x++) dput(x, y, a, b, H.smooth(0.55, 1, f - i)); } };
  const outE = (cx, cy, rx, ry, col, dark, l) => { ell(cx, cy, rx + 1, ry + 1, ink); ell(cx, cy, rx, ry, col, dark, l); };
  const tube = (pts, r, col, n = 2) => { [[ink, r + 1], [col, r]].forEach(([c, rr]) => { for (let i = 0; i + 1 < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], m = Math.ceil(Math.hypot(bx - ax, by - ay) / n) + 1; for (let k = 0; k <= m; k++) disc(H.lerp(ax, bx, k / m), H.lerp(ay, by, k / m), Array.isArray(rr) ? rr : rr, c); } }); };
  const bez = (a, b, c, n = 12) => { const o = []; for (let i = 0; i <= n; i++) { const u = i / n; o.push([(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * b[1] + u * u * c[1]]); } return o; };
  const blinkAt = (ph) => ((T + ph) % 3.3) > 3.12;
  const NZ = H.makeNoise(23);
  // ---------- palette: humid Hong Kong dusk. brick-red cab, silver roof, jade-grey hills, dusty peach sky; no neon ----------
  const P = {
    cab: C('#a8392f'), cabD: C('#7d2823'), cabL: C('#c65a48'), roof: C('#cfc9ba'), roofD: C('#a19a8c'), glass: C('#3c4a56'), glassL: C('#62747e'), tyre: C('#26232a'), hub: C('#a8a49c'), lamp: C('#f0dca0'), chrome: C('#b8b4aa'),
    skin: C('#e6b48c'), skinD: C('#c48c68'), hair: C('#2a2228'), hairL: C('#463a42'), navy: C('#35455e'), navyD: C('#26334a'), silver: C('#d4d8dc'), silverD: C('#8f979f'), ribbon: C('#8a3a34'),
    suit: C('#4a4a50'), suitD: C('#35353c'), shirt: C('#e4dfd2'), teal: C('#3f6c70'), tealD: C('#2d5054'), tealL: C('#78a09c'), sand: C('#c9b48c'), sandD: C('#a08a64'),
    road: C('#5a5658'), roadD: C('#48454a'), sea: C('#5f8486'), seaL: C('#8aa8a2'), hill: C('#6c8472'), hillD: C('#546b5e'), land: C('#a9a67c'), landD: C('#8d8c66'), wall: C('#b9ad94'), wallD: C('#998d76'), wood: C('#8c6444'), woodD: C('#6a4a34'), woodL: C('#b0845c'), paper: C('#efe6d0'), floor: C('#8f8674'), floorD: C('#7c7464'),
  };
  const po = (pts, c, w = 2) => { poly(pts, c); pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; line(p[0], p[1], q[0], q[1], ink, w); }); };
  const box = (x, y, w, h, c, d = null) => { x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); rect(x - 1, y - 1, w + 2, h + 2, ink); rect(x, y, w, h, c); if (d) { rect(x, y + h - Math.max(2, h >> 4), w, Math.max(2, h >> 4), d); rect(x + w - 2, y, 2, h, d); } };
  const grad = (c0, c1, y0, y1, x0 = 0, x1 = LW) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) dput(x, y, c0, c1, (y - y0) / (y1 - y0)); };
  const cross = (cx, cy, r, t0, w = 7) => { if (!on(t0)) return; const k = H.clamp((T - t0 + 0.1) / 0.16); const a = r * k; line(cx - r, cy - r, cx - r + 2 * a, cy - r + 2 * a, ink, w + 3); line(cx + r, cy - r, cx + r - 2 * a, cy - r + 2 * a, ink, w + 3); line(cx - r, cy - r, cx - r + 2 * a, cy - r + 2 * a, red, w); line(cx + r, cy - r, cx + r - 2 * a, cy - r + 2 * a, red, w); };
  const limb = (pts, r, col) => tube(pts, r, col, 1.5);

  // ---------- people (one face rig, different hair / clothes) ----------
  const person = (cx, cy, s, o = {}) => {
    const br = Math.sin(T * 2.6 + (o.ph || 0)) * 0.8 * s, X = (u) => cx + u * s, Y = (v) => cy + v * s, skin = o.skin || P.skin, sd = o.skinD || P.skinD, hair = o.hair || P.hair, coat = o.coat || P.navy, coatD = o.coatD || P.navyD;
    if (!o.noBody) {
      const b = (o.to || 480);
      po([[X(-13), Y(27) + br], [X(13), Y(27) + br], [X(36), Y(38) + br], [X(45), Y(56) + br], [X(50), b], [X(-50), b], [X(-45), Y(56) + br], [X(-36), Y(38) + br]], coat);
      for (let y = Math.round(Y(58)); y < b; y++) { for (let i = 0; i < 9 * s; i++) { if ((i + y) % 2) { put(X(34) + i, y, coatD); } } line(X(-33), y, X(-33) + 1, y, coatD); }
      if (o.back) { } else if (o.suit) { poly([[X(-12), Y(28) + br], [X(12), Y(28) + br], [X(0), Y(66) + br]], P.shirt); poly([[X(-3), Y(34) + br], [X(3), Y(34) + br], [X(4), Y(56) + br], [X(0), Y(62) + br], [X(-4), Y(56) + br]], o.tie || P.cabD); line(X(-12), Y(28) + br, X(0), Y(68) + br, ink, 2); line(X(12), Y(28) + br, X(0), Y(68) + br, ink, 2); }
      else if (o.scarf) { poly([[X(-14), Y(27) + br], [X(14), Y(27) + br], [X(6), Y(42) + br], [X(-6), Y(42) + br]], o.scarf); ell(X(9), Y(40) + br, 6 * s, 5 * s, o.scarf); }
      else { // track jacket: zip + white shoulder stripe
        line(X(0), Y(32) + br, X(0), b, coatD, 2); line(X(-34), Y(41) + br, X(-44), Y(62) + br, P.paper, 3); line(X(34), Y(41) + br, X(44), Y(62) + br, P.paper, 3); poly([[X(-13), Y(26) + br], [X(0), Y(36) + br], [X(-9), Y(40) + br]], coatD); poly([[X(13), Y(26) + br], [X(0), Y(36) + br], [X(9), Y(40) + br]], coatD); }
      if (o.medal) { const sw = Math.sin(T * 3) * 2 * s; line(X(-15), Y(30) + br, X(0) + sw, Y(64) + br, P.ribbon, Math.max(2, Math.round(4 * s))); line(X(15), Y(30) + br, X(0) + sw, Y(64) + br, P.ribbon, Math.max(2, Math.round(4 * s))); medal(X(0) + sw, Y(72) + br, 10 * s); }
    }
    const hb = cy + br * 0.5, Yh = (v) => hb + v * s;
    if (!o.noBody) { ell(X(0), Yh(26), 10 * s, 10 * s, sd); }
    if (o.bun) outE(X(0), Yh(-34), 12 * s, 10 * s, hair);
    outE(X(0), Yh(-6), 29 * s, 29 * s, hair);
    if (o.back) { ell(X(0), Yh(4), 27 * s, 26 * s, hair); outE(X(-28), Yh(5), 4 * s, 6 * s, skin, sd); outE(X(28), Yh(5), 4 * s, 6 * s, skin, sd); for (let i = -2; i <= 2; i++) line(X(i * 9), Yh(-20), X(i * 10), Yh(22), P.hairL); return; }
    outE(X(-26), Yh(5), 4.5 * s, 6.5 * s, skin, sd); outE(X(26), Yh(5), 4.5 * s, 6.5 * s, skin, sd);
    outE(X(0), Yh(2), 25 * s, 28 * s, skin, sd, 0.55);
    const lk = (o.look || 0) * s;
    // fringe
    if (o.sidepart) poly([[X(-25), Yh(-4)], [X(-23), Yh(-20)], [X(0), Yh(-30)], [X(23), Yh(-20)], [X(25), Yh(-4)], [X(18), Yh(-14)], [X(-8), Yh(-17)]], hair);
    else if (o.bun) poly([[X(-25), Yh(-2)], [X(-22), Yh(-20)], [X(0), Yh(-30)], [X(22), Yh(-20)], [X(25), Yh(-2)], [X(14), Yh(-17)], [X(0), Yh(-20)], [X(-14), Yh(-17)]], hair);
    else poly([[X(-26), Yh(-2)], [X(-23), Yh(-20)], [X(0), Yh(-31)], [X(23), Yh(-20)], [X(26), Yh(-2)], [X(19), Yh(-11)], [X(13), Yh(-6)], [X(6), Yh(-13)], [X(-2), Yh(-7)], [X(-9), Yh(-13)], [X(-17), Yh(-6)]], hair);
    line(X(-14), Yh(-24), X(2), Yh(-28), P.hairL, 2);
    const bl = o.blink != null ? o.blink : blinkAt(o.ph || 0.4), er = 5.2 * s;
    [-1, 1].forEach((q) => { const ex = X(q * 10.5) + lk * 0.25, ey = Yh(4); if (bl) line(ex - er, ey, ex + er, ey, ink, 2); else { ell(ex, ey, er * 1.12 + 1, er + 1, ink); ell(ex, ey, er * 1.12, er, white); ell(ex + lk, ey + (o.lookY || 0) * s, er * 0.62, er * 0.72, ink); if (s > 0.9) rect(ex + lk - er * 0.3, ey - er * 0.45 + (o.lookY || 0) * s, Math.max(1, s), Math.max(1, s), white); }
      const bw = (o.brow || 0) * s; line(ex - 6 * s, Yh(-6.5) - (q < 0 ? bw : -bw), ex + 6 * s, Yh(-6.5) - (q < 0 ? -bw : bw), hair, Math.max(2, Math.round(2.4 * s))); });
    line(X(0) + lk * 0.4, Yh(8), X(-1.5) + lk * 0.4, Yh(13), sd, 2); put(X(0), Yh(13), sd);
    const mx = X(0) + lk * 0.3, my = Yh(19), m = o.mouth || 'flat';
    if (m === 'flat') line(mx - 5 * s, my, mx + 5 * s, my, C('#7a3c30'), 2);
    else if (m === 'smile') { for (let i = -8; i <= 8; i++) rect(Math.round(mx + i * s), Math.round(my + (1 - (i / 8) ** 2) * 4 * s), 2, 2, C('#7a3c30')); }
    else if (m === 'o') { ell(mx, my, 4 * s, 4.6 * s, C('#6a2c28')); }
    else if (m === 'talk') { const op = Math.abs(Math.sin(T * 11)) * 4 + 1; ell(mx, my, 5.5 * s, op * s, C('#6a2c28')); }
    else if (m === 'worry') { for (let i = -6; i <= 6; i++) rect(Math.round(mx + i * s), Math.round(my + ((i / 6) ** 2) * 3 * s), 2, 2, C('#7a3c30')); }
    if (o.sweat) { const f = (T * 0.8) % 1; ell(X(22), Yh(-8 + f * 18), 2.4 * s, 3.4 * s, C('#a8ccd4')); }
  };
  const medal = (x, y, r) => { outE(x, y, r, r, P.silver, P.silverD, 0.2); if (r > 6) { for (let a = 0; a < TAU; a += 0.12) put(x + Math.cos(a) * r * 0.74, y + Math.sin(a) * r * 0.74, P.silverD); ctext('2', x + 1, y - (r > 14 ? 8 : 4), C('#5c646e'), null, r > 14 ? 16 : 8); const g = ((T * 0.9 + x * 0.01) % 1.4); if (g < 0.5) line(x - r * 0.6 + g * r * 2, y - r * 0.7, x - r * 0.9 + g * r * 2, y + r * 0.2, white, 2); } };
  const BOY = { medal: true, ph: 0.2 };
  const DIP = { suit: true, coat: P.suit, coatD: P.suitD, sidepart: true, hair: C('#4c4440'), ph: 1.3, tie: P.teal };
  const CLK = { bun: true, coat: P.teal, coatD: P.tealD, scarf: P.sand, hair: C('#3a2a24'), ph: 2.1 };
  // side-view walker, feet at fy, about 64 units tall at s = 1
  const walker = (x, fy, s, d = 1, ph = 0, o = {}) => {
    const bob = Math.abs(Math.sin(ph)) * 2.5 * s, hy = fy - 28 * s - bob, sy = hy - 22 * s, L = (a, col, off) => { const kx = x + Math.sin(a) * 11 * s * d, ky = hy + 14 * s, fx = x + Math.sin(a) * 17 * s * d - (Math.cos(a) < 0 ? 5 * s * d : 0), f = fy - Math.max(0, -Math.cos(a)) * 6 * s; limb([[x, hy], [kx, ky], [fx, f - 3 * s]], 4 * s, col); outE(fx + 3 * s * d, f - 2 * s, 6 * s, 3 * s, off ? P.roofD : P.paper); };
    const arm = (a, col) => { const ex = x + Math.sin(a) * 9 * s * d, ey = sy + 13 * s; limb([[x, sy + 2 * s], [ex, ey], [ex + 9 * s * d, ey + 4 * s * Math.cos(a)]], 3.2 * s, col); disc(ex + 11 * s * d, ey + 4 * s * Math.cos(a), 3 * s, P.skin); };
    const c = o.coat || P.navy, cd = o.coatD || P.navyD;
    arm(ph + Math.PI, cd); L(ph + Math.PI, cd, 1); L(ph, C('#4c5668'), 0);
    po([[x - 9 * s, hy + 3 * s], [x - 10 * s, sy - 2 * s], [x + 2 * s * d, sy - 6 * s], [x + 10 * s, sy], [x + 9 * s, hy + 3 * s]], c); line(x - 6 * s, sy, x - 6 * s, hy, P.paper, 2);
    const hx = x + 4 * s * d, hhy = sy - 17 * s; rect(Math.round(x - 2 * s), Math.round(sy - 9 * s), Math.round(6 * s), Math.round(7 * s), P.skinD);
    outE(hx - 2 * s * d, hhy - 2 * s, 13 * s, 13 * s, P.hair); outE(hx + 1.5 * s * d, hhy + 2 * s, 11 * s, 11 * s, P.skin, P.skinD, 0.6);
    poly([[hx - 12 * s * d, hhy - 1 * s], [hx - 10 * s * d, hhy - 12 * s], [hx + 4 * s * d, hhy - 14 * s], [hx + 12 * s * d, hhy - 7 * s], [hx + 9 * s * d, hhy - 4 * s], [hx - 1 * s * d, hhy - 6 * s], [hx - 4 * s * d, hhy + 5 * s], [hx - 9 * s * d, hhy + 8 * s]], P.hair);
    if (o.lookBack) { } ell(hx + 7 * s * d, hhy + 1 * s, 1.7 * s, 2.4 * s, ink); line(hx + 6 * s * d, hhy + 8 * s, hx + 10 * s * d, hhy + 8 * s, C('#7a3c30'), 1); outE(hx - 2 * s * d, hhy + 3 * s, 2.4 * s, 3.4 * s, P.skin);
    if (!o.noMedal) { medal(x + 7 * s * d, sy + 11 * s, 4 * s); }
    arm(ph, c);
  };

  // ---------- the red cab ----------
  // side view, wheels on gy, 108 units long at s = 1
  const cabSide = (x, gy, s, d = 1, o = {}) => {
    const b = Math.round(Math.sin(T * 9) * 0.6 * s), X = (u) => x + u * s * d, Y = (v) => gy + v * s + b;
    for (let i = Math.round(-54 * s); i < 54 * s; i++) { put(x + i, gy + 1, C('#37343a')); put(x + i, gy + 2, C('#37343a')); }
    po([[X(-54), Y(-9)], [X(-54), Y(-25)], [X(-34), Y(-28)], [X(27), Y(-28)], [X(50), Y(-23)], [X(54), Y(-17)], [X(54), Y(-9)]], P.cab);
    po([[X(-36), Y(-27)], [X(-28), Y(-44)], [X(12), Y(-44)], [X(27), Y(-27)]], P.cab); poly([[X(-30), Y(-41)], [X(-28), Y(-45)], [X(12), Y(-45)], [X(15), Y(-41)]], P.roof);
    po([[X(-31), Y(-28)], [X(-25), Y(-40)], [X(-9), Y(-40)], [X(-9), Y(-28)]], P.glass, 1); po([[X(-6), Y(-28)], [X(-6), Y(-40)], [X(10), Y(-40)], [X(21), Y(-28)]], P.glass, 1);
    if (o.rider) { ell(X(-17), Y(-33), 5 * s, 5.5 * s, P.hair); ell(X(-16), Y(-31.5), 4 * s, 4 * s, P.skin); }
    ell(X(4), Y(-32), 4 * s, 5 * s, P.suitD);
    line(X(-29), Y(-30), X(-23), Y(-39), P.glassL, 2); line(X(-2), Y(-30), X(-2), Y(-38), P.glassL, 2);
    line(X(-52), Y(-19), X(52), Y(-19), P.cabL, Math.max(1, Math.round(s))); line(X(-8), Y(-27), X(-8), Y(-10), P.cabD, Math.max(1, Math.round(s * 0.8))); rect(Math.round(X(-14)), Math.round(Y(-23)), Math.round(4 * s), 2, P.chrome); rect(Math.round(X(14)), Math.round(Y(-23)), Math.round(4 * s), 2, P.chrome);
    poly([[X(-54), Y(-12)], [X(54), Y(-12)], [X(54), Y(-8)], [X(-54), Y(-8)]], P.cabD);
    const sgn = [Math.min(X(-10), X(4)), Y(-51)]; box(sgn[0], sgn[1], 14 * s, 6 * s, P.lamp); if (s >= 2.2) ctext('TAXI', sgn[0] + 7 * s + 1, sgn[1] + 3, ink, null, 8);
    ell(X(51), Y(-19), 3 * s, 3 * s, P.lamp); rect(Math.round(Math.min(X(-54), X(-51))), Math.round(Y(-22)), Math.round(3 * s), Math.round(5 * s), C('#d8843c'));
    [-33, 33].forEach((u) => { const wx = X(u), wy = gy - 8 * s; disc(wx, wy, 10 * s, ink); disc(wx, wy, 8.6 * s, P.tyre); disc(wx, wy, 5 * s, P.hub); for (let i = 0; i < 3; i++) { const a = T * 14 * d + i * TAU / 3; line(wx, wy, wx + Math.cos(a) * 5 * s, wy + Math.sin(a) * 5 * s, P.suitD, 2); } });
    if (o.n) { outE(X(o.nx || 4), Y(-19), 7 * s, 7 * s, P.paper); ctext(o.n, X(o.nx || 4) + 1, Y(-19) - 7, ink, null, 16); }
  };
  // close on the rear door: a big window with whoever is inside; window hole x 30..240, y 100..232
  const cabDoor = (inside, o = {}) => {
    const b = Math.round(Math.sin(T * 8) * 1.2), WX0 = 30, WX1 = 240, WY0 = 98 + b, WY1 = 296 + b;
    inside(b);
    // car body around the window
    for (let y = 80 + b; y < LH; y++) for (let x = 0; x < LW; x++) { const slope = (y - WY0) / (WY1 - WY0), l = WX0 + (1 - slope) * 14, r = WX1; if (y >= WY0 && y < WY1 && x > l && x < r) continue; if (y < WY0) put(x, y, y < 88 + b ? P.roof : P.roofD); else dput(x, y, P.cab, P.cabD, (y - 240) / 260); }
    line(0, 79 + b, LW, 79 + b, ink, 3); line(0, WY0 - 2, LW, WY0 - 2, ink, 2);
    [[WX0 + 14, WY0, WX1, WY0], [WX1, WY0, WX1, WY1], [WX1, WY1, WX0, WY1], [WX0, WY1, WX0 + 14, WY0]].forEach((q) => { line(q[0], q[1], q[2], q[3], ink, 5); line(q[0], q[1], q[2], q[3], P.chrome, 2); });
    line(0, 310 + b, LW, 310 + b, P.cabL, 3); line(18, 298 + b, 12, LH, P.cabD, 3); line(252, 98 + b, 252, LH, P.cabD, 3);
    box(196, 322 + b, 38, 9, P.chrome, P.roofD); ell(215, 326 + b, 12, 3, P.silverD);
    ctext('TAXI', 135, 382 + b, P.paper, P.cabD, 32);
    const gl = (T * 60) % 420 - 80; for (let y = WY0 + 3; y < WY1 - 2; y++) for (let k = 0; k < 14; k++) { const x = Math.round(gl + (WY1 - y) * 0.5 + k); const l = WX0 + 16 - (y - WY0) / 198 * 14; if (x > l && x < WX1 - 3 && (x + y) % 3 === 0) put(x, y, P.seaL); }
    if (!o.noSign) { box(96, 58 + b, 78, 20, P.lamp, P.sand); ctext('TAXI', 136, 61 + b, ink, null, 16); }
  };
  // street seen past / through the car, sliding
  const street = (sp, y1 = 80, seed = 4) => { vsky('#c8a88c', '#e6d0a8', 0, y1); const r = H.rng(seed); for (let i = 0; i < 12; i++) { const w = r.int(26, 48), h = r.int(30, 74), base = i * 42; let x = ((base - T * sp) % 504 + 504) % 504 - 60; const c = r.pick([P.wall, P.hillD, P.roofD, P.sandD, P.tealL]); rect(x, y1 - h, w, h, c); for (let yy = y1 - h + 5; yy < y1 - 4; yy += 9) for (let xx = 4; xx < w - 5; xx += 8) rect(x + xx, yy, 4, 5, (xx + yy + i) % 3 ? P.glass : P.lamp); } };
  const cabin = (sp) => { rect(0, 80, LW, 230, C('#4a3c3c')); // far window with the street behind it
    const r = H.rng(9); for (let y = 108; y < 200; y++) for (let x = 48; x < 232; x++) dput(x, y, C('#d8bc98'), C('#b89a80'), (y - 108) / 92);
    for (let i = 0; i < 10; i++) { const w = r.int(22, 44), h = r.int(30, 82); let x = Math.round(((i * 44 - T * sp) % 440 + 440) % 440 - 50); const c = r.pick([P.hillD, P.sandD, P.teal, P.wallD]); for (let yy = 200 - h; yy < 200; yy++) for (let q = 0; q < w; q++) { const xx = x + q; if (xx >= 48 && xx < 232) put(xx, yy, (yy % 9 < 4 && q % 8 < 4 && q > 2) ? P.lamp : c); } }
    rect(44, 104, 192, 4, ink); rect(136, 104, 6, 100, ink); rect(0, 200, LW, 110, C('#5c4a48')); for (let x = 0; x < LW; x += 18) line(x, 204, x, 308, C('#4c3c3c')); };
  const roadStrip = (y0, y1, sp, d) => { rect(0, y0, LW, y1 - y0, P.road); for (let x = 0; x < LW; x++) { put(x, y0, P.roofD); put(x, y0 + 1, P.roofD); if (((x + T * sp * d) % 60 + 60) % 60 < 30) rect(x, y1 - 8, 1, 3, P.paper); if (H.rng(x + y0)() < 0.4) put(x, y0 + 6 + (x * 7) % Math.max(4, y1 - y0 - 12), P.roadD); } };

  // ======================= SHOTS =======================
  const S = {};
  // 0: finished at t=0: the boy stares out of the back window of a red Hong Kong cab; NO PASSPORT at full size
  S.hook = () => { street(90, 80); cabin(150);
    cabDoor((b) => person(137, 192 + b, 2.15, { ...BOY, look: T < 1.2 ? 0 : 3.2 * Math.sin((T - 1.2) * 4), brow: -2.2, mouth: 'worry', sweat: true, to: 310 }));
    if (T < 1.5) { const hy = 30 + Math.round(Math.sin(T * 7)); [[-2, 0], [2, 0], [0, -2], [0, 3], [2, 2], [-2, 2]].forEach(([a, b]) => ctext('NO PASSPORT', 135 + a, hy + b, ink, null, 20, ink)); ctext('NO PASSPORT', 135, hy, white, null, 20); } };
  S.two = () => { vsky('#c8a88c', '#e6d0a8', 0, 100); street(60, 92, 12); roadStrip(92, 232, 180, 1); rect(0, 232, LW, 14, P.hill); roadStrip(246, LH, 180, -1);
    const k = T - CUT.two; cabSide(132 + k * 10 - 8, 208, 2.35, 1, { rider: true, n: '1', nx: 3 });
    const q = H.ease.out(pr(CUT.two + 0.1, wd(1, 'took'))); cabSide(H.lerp(330, 140, q) - k * 6, 374 - 32, 2.35, -1, { rider: true, n: '2', nx: 3 }); };
  const hillsBack = (y, c, a, sd) => { for (let x = 0; x < LW; x++) { const h = y - 26 + NZ.n2(x * 0.018 + sd, sd) * a + NZ.n2(x * 0.07, sd + 3) * 5; for (let yy = Math.round(h); yy < y + 8; yy++) put(x, yy, c); } };
  S.city = () => { vsky('#9cb4b4', '#ecd4ac', 0, 220); disc(62, 82, 20, C('#f6e6c0')); for (let i = 0; i < 4; i++) { const x = ((i * 90 + T * 14) % 360) - 40; ell(x, 60 + i * 17, 26, 5, C('#e8dcc4')); } hillsBack(220, P.hill, 46, 5);
    const r = H.rng(31); for (let i = 0; i < 15; i++) { const w = r.int(15, 26), h = r.int(60, 150), x = i * 18 - 6, c = r.pick([P.wall, P.tealL, P.roofD, P.sand, P.hillD, P.teal]); box(x, 252 - h, w, h, c, P.wallD); for (let yy = 252 - h + 6; yy < 246; yy += 8) for (let xx = 3; xx < w - 4; xx += 6) rect(x + xx, yy, 3, 4, (xx * 3 + yy + i * 5 + Math.floor(T * 2)) % 7 ? P.glass : P.lamp); }
    for (let y = 252; y < LH; y++) for (let x = 0; x < LW; x++) { const w = Math.sin(x * 0.12 + y * 0.5 + T * 4) + Math.sin(x * 0.05 - y * 0.3 - T * 2.5); put(x, y, w > 1.25 ? P.seaL : ((y - 252) / 200 > bay(x, y) ? C('#4c6e72') : P.sea)); }
    // junk boat
    const bx = 70 + (T - CUT.city) * 34, by = 318 + Math.sin(T * 3) * 2; po([[bx - 44, by - 10], [bx + 46, by - 14], [bx + 34, by + 8], [bx - 34, by + 8]], P.wood); line(bx - 8, by - 12, bx - 8, by - 92, P.woodD, 3); line(bx + 24, by - 12, bx + 24, by - 66, P.woodD, 3);
    po([[bx - 10, by - 90], [bx - 42, by - 62], [bx - 38, by - 20], [bx - 8, by - 18]], P.cab); po([[bx - 6, by - 88], [bx + 16, by - 56], [bx + 14, by - 18], [bx - 5, by - 18]], P.cab); po([[bx + 26, by - 66], [bx + 46, by - 42], [bx + 42, by - 20], [bx + 26, by - 18]], P.cabL); for (let i = 1; i < 5; i++) line(bx - 38, by - 18 - i * 13, bx + 13, by - 18 - i * 12, P.cabD, 1);
    popText('2016', 135, 48, wd(2, 'sixteen'), white, 32); };
  S.exam = () => { grad(P.wall, P.wallD, 0, 250); rect(0, 250, LW, 230, P.floor); box(18, 56, 234, 92, C('#4d5f54'), C('#3c4c44'));
    const F = ['a+b=c', '1+3+5', 'x2+y2', 'n(n+1)', '2n-1', 'p | q']; F.forEach((f, i) => text(f, 28 + (i % 3) * 74, 72 + Math.floor(i / 3) * 34 + Math.round(Math.sin(T * 3 + i) * 2), P.paper, null, 12));
    [34, 236].forEach((x, i) => { person(x, 196, 0.62, { coat: i ? P.sandD : P.teal, coatD: P.tealD, hair: i ? C('#6a4a30') : P.hair, lookY: 2, ph: i + 1, to: 270, scarf: i ? P.paper : P.sand }); box(x - 40, 244, 80, 10, P.woodL, P.wood); });
    person(135, 206, 1.25, { ...BOY, medal: false, lookY: 2.4, brow: 1.2, mouth: 'flat', to: 330 });
    po([[10, 300], [260, 300], [276, 350], [-6, 350]], P.woodL); rect(0, 350, LW, 130, P.wood); for (let x = 12; x < LW; x += 40) line(x, 352, x, LH, P.woodD, 2);
    po([[86, 304], [186, 304], [196, 342], [78, 342]], P.paper); for (let i = 0; i < 4; i++) { const n = Math.min(1, Math.max(0, (T - CUT.exam) * 1.6 - i * 0.5)); line(94, 312 + i * 8, 94 + 84 * n, 312 + i * 8, P.suit, 2); }
    const px = 130 + Math.sin(T * 16) * 8 + (T * 30 % 30), py = 322 + Math.cos(T * 19) * 4; limb([[196, 296], [px + 22, py + 4]], 9, P.navy); disc(px + 14, py, 10, ink); disc(px + 14, py, 9, P.skin); line(px, py + 6, px + 14, py - 22, P.sand, 4);
    tag('MATH OLYMPIAD', 135, 30, wd(2, 'math'), white, 14); };
  S.medals = () => { vsky('#d8c49c', '#b89c78', 0, 480); for (let a = 0; a < 16; a++) { const q = a / 16 * TAU + T * 0.25; poly([[135, 130], [135 + Math.cos(q) * 420, 130 + Math.sin(q) * 420], [135 + Math.cos(q + 0.2) * 420, 130 + Math.sin(q + 0.2) * 420]], C('#e2d0a8')); }
    person(135, 112, 1.45, { ...BOY, medal: false, mouth: 'smile', brow: 0.5, look: Math.sin(T * 2) * 1.5, to: 300 }); rect(0, 218, LW, 92, C('#5d4b40')); rect(0, 218, LW, 3, P.woodL); rect(0, 307, LW, 3, ink); rect(0, 310, LW, 170, C('#4d3e36'));
    const t0 = [wd(3, 'wins') + 0.1, wd(3, 'silver') + 0.15, wd(3, 'for'), wd(3, 'fourth')]; t0.forEach((q, i) => { const x = 45 + i * 60, k = H.clamp((T - q + 0.1) / 0.22), y = H.lerp(226, 258, H.ease.back(k)) + Math.sin(T * 3 + i) * 1.5; if (k <= 0) { for (let a = 0; a < TAU; a += 0.3) put(x + Math.cos(a) * 22, 258 + Math.sin(a) * 22, P.woodL); return; } line(x - 12, 220, x, y - 20, P.ribbon, 5); line(x + 12, 220, x, y - 20, P.ribbon, 5); medal(x, y, 23); text(String(2013 + i), x - 23, 288, white, ink, 12); }); };
  S.minders = () => { grad(C('#7c7a70'), C('#5c5c58'), 0, 480); for (let i = 0; i < 5; i++) { const x = ((i * 66 - T * 8) % 330 + 330) % 330 - 30; rect(x, 0, 3, 480, C('#6a6a62')); }
    const w = on(wd(4, 'watched') - 0.15); [0, 1].forEach((i) => person(i ? 212 : 58, 112, 1.6, { suit: true, coat: P.suit, coatD: P.suitD, hair: i ? C('#3c3430') : P.hair, sidepart: i, tie: i ? P.cabD : P.navy, look: w ? (i ? -3.4 : 3.4) : (i ? 2 : -2), lookY: w ? 1.6 : 0, brow: 1.8, ph: i * 1.7 + 0.9, blink: false }));
    person(135, 236, 1.15, { ...BOY, look: 3 * Math.sign(Math.sin(T * 5)), brow: -1.8, mouth: 'worry', to: 480 }); };
  S.items = () => { grad(C('#a79a78'), C('#7e745c'), 0, 480); for (let y = 0; y < 480; y += 24) for (let x = 0; x < LW; x++) put(x, y + ((T * 10) | 0) % 24, C('#968a6c'));
    const s1 = on(wd(4, 'smartphone')), j = s1 ? Math.round(Math.sin(T * 30) * 2 * Math.max(0, 1 - (T - wd(4, 'smartphone')) * 3)) : 0, f = Math.round(Math.sin(T * 3) * 2);
    box(34 + j, 48 + f, 84, 150, P.suitD, ink); box(41 + j, 62 + f, 70, 116, P.tealL, P.teal); for (let a = 0; a < 9; a++) box(47 + (a % 3) * 21 + j, 70 + Math.floor(a / 3) * 24 + f, 15, 15, [P.sand, P.cabL, P.paper][a % 3]); disc(76 + j, 188 + f, 5, P.hub);
    const g = -f; box(140, 170 + g, 98, 138, P.navy, P.navyD); box(150, 182 + g, 78, 2, P.sand); outE(189, 238 + g, 24, 24, P.navyD); for (let a = 0; a < 8; a++) line(189, 238 + g, 189 + Math.cos(a * TAU / 8 + T * 0.3) * 20, 238 + g + Math.sin(a * TAU / 8 + T * 0.3) * 20, P.sand, 1); disc(189, 238 + g, 7, P.sand); ctext('PASSPORT', 190, 193 + g, P.sand, null, 10);
    // a suited hand keeps the passport
    limb([[290, 330], [246, 292 + g]], 20, P.suit); [0, 1, 2, 3].forEach((i) => limb([[244, 276 + i * 11 + g], [214, 272 + i * 11 + g]], 4.5, P.skin));
    cross(76, 122, 44, wd(4, 'smartphone') + 0.1, 11); cross(189, 238, 44, wd(4, 'passport') + 0.1, 11); };
  S.dorm = () => { vsky('#5d7078', '#b99a82', 0, 300); rect(0, 40, 212, 290, P.wallD); for (let y = 50; y < 330; y += 12) line(0, y, 212, y, C('#8c806a')); rect(212, 40, 3, 290, ink); hillsBack(330, P.hillD, 30, 9); rect(0, 40, 212, 290, P.wallD); for (let y = 50; y < 330; y += 12) line(0, y, 212, y, C('#8c806a')); rect(211, 40, 3, 290, ink);
    rect(0, 330, LW, 150, P.floor); for (let y = 336; y < LH; y += 16) line(0, y, LW, y, P.floorD);
    // upstairs: a minder with his back to the window
    box(20, 58, 82, 78, C('#d9b878')); person(61, 96, 0.62, { suit: true, coat: P.suit, coatD: P.suitD, back: true, to: 136 }); rect(59, 58, 3, 78, ink); box(124, 58, 66, 78, P.glass); rect(156, 58, 3, 78, ink);
    const k = H.ease.out(pr(CUT.dorm - 0.2, CUT.dorm + 0.5)); box(24, 176, 78, 154, C('#e2bc7c')); poly([[24, 176], [24 + 78 * (1 - k * 0.75), 176 + 8 * k], [24 + 78 * (1 - k * 0.75), 330 + 10 * k], [24, 330]], P.teal); line(24 + 78 * (1 - k * 0.75), 176, 24 + 78 * (1 - k * 0.75), 336, ink, 2);
    for (let y = 330; y < 372; y++) for (let x = 40 + (y - 330); x < 102 + (y - 330) * 2; x++) if (bay(x, y) < 0.6) put(x, y, C('#c8a878'));
    walker(104 + (T - CUT.dorm) * 42, 352, 2.15, 1, T * 6.5); if (on(wd(5, 'next'))) tag('NEXT DAY', 176, 146, wd(5, 'next'), white, 12); };
  // stylised Hong Kong map: campus (east), airport (west, Lantau), consulate (Admiralty, island's north shore)
  const CAM = [222, 150], AIR = [44, 196], CON = [148, 262];
  const RT1 = [CAM, [196, 178], [166, 176], [136, 150], [106, 150], [84, 172], AIR], RT2 = [AIR, [84, 172], [106, 152], [128, 168], [136, 204], [142, 236], CON];
  const along = (R, k) => { const L = R.slice(1).map((p, i) => Math.hypot(p[0] - R[i][0], p[1] - R[i][1])), tot = L.reduce((a, b) => a + b, 0); let d = k * tot; for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) { const u = Math.min(1, d / L[i]); return [H.lerp(R[i][0], R[i + 1][0], u), H.lerp(R[i][1], R[i + 1][1], u)]; } d -= L[i]; } };
  const hkMap = () => { for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) { const w = Math.sin(x * 0.09 + T * 2.4 + Math.sin(y * 0.11) * 2) + Math.sin(y * 0.22 - T * 1.5); put(x, y, w > 1.5 ? P.seaL : P.sea); }
    const lands = [[[-10, -10], [280, -10], [280, 70], [252, 96], [244, 128], [236, 158], [214, 172], [196, 190], [176, 196], [160, 224], [146, 230], [132, 214], [124, 186], [104, 160], [72, 144], [40, 130], [14, 100], [-10, 92]], [[-10, 214], [22, 200], [26, 186], [66, 188], [78, 176], [98, 184], [96, 208], [78, 226], [66, 262], [40, 292], [6, 300], [-10, 290]], [[112, 262], [136, 252], [168, 254], [204, 260], [226, 278], [214, 300], [226, 330], [190, 322], [170, 340], [150, 312], [126, 300]], [[86, 300], [102, 290], [110, 320], [94, 336]]];
    lands.forEach((p) => { poly(p.map(([x, y]) => [x + 3, y + 5]), C('#47686c')); po(p, P.land); }); const r = H.rng(77); for (let i = 0; i < 46; i++) { const x = r.int(4, 262), y = r.int(6, 320), q = (y * LW + x) * 4; if (buf[q] === P.land[0] && buf[q + 1] === P.land[1]) { poly([[x - 9, y + 5], [x, y - 8], [x + 9, y + 5]], P.hill); poly([[x, y - 8], [x + 9, y + 5], [x + 2, y + 5]], P.hillD); } }
    line(26, 186, 66, 186, P.paper, 3); line(30, 191, 62, 191, P.paper, 2); };
  const route = (R, k, col) => { for (let i = 0; i <= 120 * k; i++) { const p = along(R, i / 120); rect(p[0] - 2, p[1] - 2, 5, 5, ink); } for (let i = 0; i <= 120 * k; i++) { const p = along(R, i / 120); rect(p[0] - 1, p[1] - 1, 3, 3, (i + Math.floor(T * 14)) % 8 < 5 ? col : white); } };
  const pin = (p, c) => { const b = Math.round(Math.abs(Math.sin(T * 4)) * 4); poly([[p[0] - 6, p[1] - 12 - b], [p[0] + 6, p[1] - 12 - b], [p[0], p[1] - b]], ink); outE(p[0], p[1] - 17 - b, 9, 9, c); disc(p[0], p[1] - 17 - b, 3, white); };
  S.map = () => { hkMap(); const k = H.ease.inOut(pr(CUT.map + 0.1, wd(6, 'airport') + 0.25)); route(RT1, k, red); pin(CAM, P.teal); pin(AIR, P.cab); const p = along(RT1, k); cabSide(p[0], p[1] + 10, 0.72, -1, {}); tag('CAMPUS', 208, 92, CUT.map - 0.2, white, 12); tag('AIRPORT', 64, 222, wd(6, 'airport'), white, 12); };
  const plane = (x, y, s, a = 0) => { const R = (u, v) => [x + (u * Math.cos(a) - v * Math.sin(a)) * s, y + (u * Math.sin(a) + v * Math.cos(a)) * s], Q = (l) => l.map(([u, v]) => R(u, v)); po(Q([[-44, -4], [-56, -26], [-44, -26], [-30, -6]]), P.teal); po(Q([[-54, -4], [-30, -9], [34, -9], [48, -3], [50, 2], [40, 7], [-30, 7]]), P.paper); po(Q([[-4, 2], [12, 2], [-12, 24], [-22, 24]]), P.roofD); for (let i = 0; i < 9; i++) { const q = R(-24 + i * 7, -3); rect(q[0], q[1], Math.max(2, 2 * s), Math.max(2, 2 * s), P.glass); } const e = R(4, 11); outE(e[0], e[1], 7 * s, 4 * s, P.roof); };
  S.nofly = () => { vsky('#8fb0b4', '#ecd8b4', 0, 260); hillsBack(258, P.hillD, 24, 2); rect(0, 258, LW, 70, P.road); for (let x = 0; x < LW; x++) if (((x + T * 160) % 46) < 24) rect(x, 290, 1, 3, P.paper);
    const k = T - CUT.nofly; plane(96 + k * 60, 190 - k * 64, 2.1, -0.28); for (let i = 0; i < 4; i++) rect(i * 88 - 2, 0, 6, 330, P.suit); rect(0, 120, LW, 4, P.suit); rect(0, 322, LW, 10, P.suit); grad(P.roof, P.floor, 332, LH);
    person(188, 236, 1.25, { ...BOY, look: -2.5, brow: -0.6, mouth: 'flat' }); cross(124, 128, 50, wd(7, 'fly'), 11); };
  S.crowd = () => { grad(C('#b8c0b4'), C('#8e9a90'), 0, 480); box(20, 30, 230, 44, P.suitD); for (let i = 0; i < 2; i++) { const s = 'DEPARTURES   '; ctext(i ? 'GATE 12   GATE 40' : 'DEPARTURES', 135, 38 + i * 18, i ? P.sand : P.paper, null, i ? 10 : 12); }
    const f = on(wd(7, 'korean')); const pp = [{ x: 40, c: P.sandD, h: C('#8a6a44') }, { x: 226, c: P.hillD, h: C('#5a3c2c') }]; pp.forEach((q, i) => { const dx = Math.sin(T * 1.4 + i * 2) * 14; person(q.x + dx, 168, 1.0, { coat: q.c, coatD: P.hillD, hair: q.h, scarf: i ? P.sand : P.paper, look: i ? 3 : -3, ph: i * 1.1 }); if (!f) { outE(q.x + dx, 106, 14, 14, white); ctext('?', q.x + dx + 1, 98, ink, null, 16); } });
    person(135, 150, 1.12, { ...CLK, look: f ? 0 : -2, mouth: f ? 'smile' : 'flat' }); if (f) { const g = 48 + Math.round(Math.sin(T * 8) * 2); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { line(135 + a * g, 150 + b * g, 135 + a * (g - 16), 150 + b * g, ink, 6); line(135 + a * g, 150 + b * g, 135 + a * g, 150 + b * (g - 16), ink, 6); line(135 + a * g, 150 + b * g, 135 + a * (g - 16), 150 + b * g, gold, 4); line(135 + a * g, 150 + b * g, 135 + a * g, 150 + b * (g - 16), gold, 4); }); }
    person(135 + Math.sin(T * 5) * 5, 284, 1.35, { ...BOY, back: true, medal: false }); };
  const deskBg = () => { grad(C('#c2b99e'), C('#9c9278'), 0, 480); box(16, 34, 238, 40, P.tealD); ctext('CHECK-IN', 135, 46, P.paper, null, 16); for (let i = 0; i < 6; i++) { const x = ((i * 60 + T * 12) % 360) - 40; rect(x, 80, 30, 120, C('#b4ab90')); } };
  S.desk = () => { deskBg(); person(135, 144, 1.35, { ...CLK, look: 0, lookY: 1.2, mouth: 'smile', to: 240 }); box(-4, 236, 278, 22, P.woodL, P.wood); rect(0, 258, LW, 222, P.teal); for (let x = 10; x < LW; x += 44) rect(x, 262, 3, 218, P.tealD); box(196, 196, 52, 38, P.suitD); rect(202, 202, 40, 26, P.tealL);
    const k = H.ease.out(pr(CUT.desk - 0.1, CUT.desk + 0.6)); person(120, H.lerp(350, 312, k), 1.65, { ...BOY, back: true, medal: false }); };
  S.says = () => { grad(C('#9fae9f'), C('#6f8076'), 0, 480); for (let i = 0; i < 6; i++) { const x = ((i * 58 - T * 22) % 348 + 348) % 348 - 40; ell(x, 250, 18, 80, C('#86978b')); }
    person(135, 206, 1.9, { ...BOY, mouth: 'talk', brow: -2, look: Math.sin(T * 3) * 0.8 }); const t0 = wd(8, 'where') - 0.1; if (swin(18, 44, 234, 62, t0)) { } if (on(t0 + 0.12)) { poly([[118, 105], [150, 105], [128, 126]], ink); poly([[121, 104], [147, 104], [129, 121]], WB[5]); text("I'M FROM", 30, 54, white, ink, 12); typed('NORTH KOREA', 30, 78, t0 + 0.2, gold, 18); } };
  S.ring = () => { deskBg(); person(112, 168, 1.8, { ...CLK, look: 3, mouth: T < wd(9, 'consulate') ? 'o' : 'talk', brow: -1.6 }); const j = Math.round(Math.sin(T * 40) * 1.5);
    limb([[262, 500], [236, 300], [186, 212]], 17, P.teal); po([[160 + j, 136], [178 + j, 132], [186 + j, 146], [180 + j, 190], [186 + j, 208], [172 + j, 216], [160 + j, 206]], P.suitD); disc(184, 178, 13, ink); disc(184, 178, 12, P.skin); [0, 1, 2].forEach((i) => limb([[188, 166 + i * 11], [168, 166 + i * 11]], 4, P.skin));
    for (let i = 0; i < 3; i++) { const r = 18 + i * 13 + ((T * 40) % 13); for (let a = -0.8; a < 0.8; a += 0.02) { const x = 190 + Math.cos(a - 0.6) * r, y = 138 + Math.sin(a - 0.6) * r; rect(x, y, 3, 3, i % 2 ? white : gold); } }
    tag('CONSULATE', 135, 34, wd(9, 'consulate'), white, 14); };
  S.line = () => { grad(C('#a8a088'), C('#8a8068'), 0, 300); box(28, 62, 214, 246, C('#d8bd88')); for (let x = 40; x < 240; x += 34) rect(x, 66, 2, 240, C('#c4a874')); rect(0, 306, LW, 174, P.floor); box(36, 34, 198, 24, P.teal, P.tealD); ctext('CONSULATE', 135, 40, P.paper, null, 14);
    const l = on(wd(10, 'fetch')) ? -1 : 0, st = Math.max(0, Math.sin((T - CUT.line) * 4)) * 6; person(135, 152 + l + st * 0.4, 1.55, { ...DIP, mouth: T > wd(10, 'theyre') - 0.1 && T < wd(10, 'him') + 0.2 ? 'talk' : 'flat', brow: -1.4, look: Math.sin(T * 2.2) * 1.4, to: 312 });
    // palms up at the line
    [-1, 1].forEach((q) => { const hx = 135 + q * 84, hy = 226 + Math.sin(T * 5 + q) * 4; limb([[135 + q * 62, 268], [135 + q * 86, 272], [hx, hy + 16]], 12, P.suit); disc(hx, hy, 12, ink); disc(hx, hy, 11, P.skin); [-2, -1, 0, 1].forEach((f) => limb([[hx + (f + 0.5) * 5, hy - 4], [hx + (f + 0.5) * 6.5, hy - 18]], 2.6, P.skin)); });
    box(28, 60, 6, 248, P.woodD); box(238, 60, 6, 248, P.woodD);
    for (let x = 0; x < LW; x++) { const c = Math.floor((x + T * 20) / 16) % 2 ? gold : ink; rect(x, 308, 1, 14, c); } rect(0, 306, LW, 2, ink); rect(0, 322, LW, 2, ink);
    tag("CAN'T CROSS", 135, 274, wd(10, 'not'), gold, 16); };
  S.bridge = () => { vsky('#7f94a0', '#e2bc94', 0, 270); disc(206, 190, 24, C('#f2d8a8')); hillsBack(276, P.hillD, 40, 14); for (let y = 270; y < LH; y++) for (let x = 0; x < LW; x++) { const w = Math.sin(x * 0.1 + y * 0.6 + T * 4); put(x, y, w > 0.85 ? P.seaL : P.sea); }
    const dy = 246; [52, 218].forEach((x) => { box(x - 7, 60, 5, 300, P.roof, P.roofD); box(x + 5, 60, 5, 300, P.roof, P.roofD); box(x - 8, 92, 18, 6, P.roof); box(x - 8, 150, 18, 6, P.roof); });
    for (let x = 0; x < LW; x++) { const u = (x - 135) / 83; const y = Math.abs(u) < 1 ? 64 + (1 - u * u) * 150 : 64 + (Math.abs(u) - 1) * 260; if (y < dy) { rect(x, Math.round(y), 1, 4, P.paper); if (x % 12 === 0) line(x, y, x, dy, P.roof, 1); } } box(-4, dy, 280, 16, P.suit, P.suitD); cabSide(60 + (T - CUT.bridge) * 130, dy, 1.25, 1, { rider: true }); };
  // front view of cab number two coming straight at us
  S.front = () => { const k = T - CUT.front, sp = T * 260; street(0, 170, 21); rect(0, 168, LW, 2, ink); rect(0, 170, LW, 310, P.road); for (let i = 0; i < 9; i++) { const z = ((i * 60 + sp) % 540) / 540, y = 170 + z * z * 310, w = 4 + z * 22, h = 4 + z * 26; [-1, 1].forEach((q) => poly([[135 + q * (14 + z * 250) - w / 2, y], [135 + q * (14 + z * 250) + w / 2, y], [135 + q * (18 + z * 268) + w / 2, y + h], [135 + q * (18 + z * 268) - w / 2, y + h]], P.paper)); }
    const b = Math.sin(T * 10) * 1.5, s = 1 + 0.05 * k, X = (u) => 135 + u * s, Y = (v) => 220 + v * s + b; [-1, 1].forEach((q) => { box(X(q * 84) - 14, Y(88), 28, 40, P.tyre); });
    po([[X(-74), Y(-30)], [X(-58), Y(-116)], [X(58), Y(-116)], [X(74), Y(-30)]], P.cab); poly([[X(-60), Y(-106)], [X(-58), Y(-116)], [X(58), Y(-116)], [X(60), Y(-106)]], P.roof); po([[X(-66), Y(-32)], [X(-53), Y(-102)], [X(53), Y(-102)], [X(66), Y(-32)]], C('#4a4448'));
    person(X(24), Y(-62), 0.82 * s, { ...BOY, brow: -2, mouth: 'worry', look: Math.sin(T * 3) * 2, to: Math.round(Y(-32)) }); person(X(-32), Y(-58), 0.72 * s, { coat: P.sandD, coatD: P.hillD, hair: P.roofD, scarf: P.paper, ph: 2.6, to: Math.round(Y(-32)) }); ell(X(-32), Y(-30), 22, 9, ink); ell(X(-32), Y(-27), 18, 7, C('#4a4448'));
    const gx = ((T * 130) % 260) - 60; for (let v = -100; v < -34; v++) for (let q = 0; q < 12; q++) { const u = gx - v * 0.5 - 100 + q, lim = 53 + (v + 102) * 0.18; if (Math.abs(u) < lim && (q + v) % 3 === 0) put(X(u), Y(v), P.seaL); }
    po([[X(-94), Y(-2)], [X(-76), Y(-32)], [X(76), Y(-32)], [X(94), Y(-2)], [X(98), Y(64)], [X(-98), Y(64)]], P.cab); line(X(-60), Y(-26), X(-74), Y(0), P.cabD, 2); line(X(60), Y(-26), X(74), Y(0), P.cabD, 2); line(X(-90), Y(0), X(90), Y(0), P.cabL, 3);
    box(X(-48), Y(12), 96 * s, 34, P.suitD); for (let i = 1; i < 5; i++) line(X(-46), Y(12) + i * 7, X(46), Y(12) + i * 7, P.chrome, 2); [-1, 1].forEach((q) => { box(X(q * 72) - 17, Y(14), 34, 26, P.lamp, P.sand); ell(X(q * 72), Y(27), 9, 9, C('#fbf0c8')); });
    box(X(-100), Y(64), 200 * s, 24, P.chrome, P.roofD); box(X(-100), Y(88), 200 * s, 14, P.cabD); box(X(-30), Y(66), 60, 20, P.paper); ctext('HK 2', 136, Y(66) + 5, ink, null, 12); [-1, 1].forEach((q) => outE(X(q * 88), Y(-38), 10, 8, P.cabD));
    box(X(-38), Y(-142), 76, 25, P.lamp, P.sand); ctext('TAXI', 136, Y(-137), ink, null, 16); };
  S.door = () => { vsky('#57707c', '#c6a684', 0, 330); po([[30, 330], [78, -10], [196, -10], [244, 330]], P.sand); for (let y = 6; y < 170; y += 16) { const q = y / 330, l = 78 - 48 * q, r = 196 + 48 * q; for (let i = 0; i < 9; i++) { const x0 = H.lerp(l + 5, r - 5, i / 9), x1 = H.lerp(l + 5, r - 5, (i + 0.72) / 9); rect(x0, y, x1 - x0, 9, (i * 5 + y + Math.floor(T * 3)) % 11 < 3 ? P.lamp : P.glass); } }
    rect(0, 330, LW, 150, P.floor); for (let y = 338; y < LH; y += 18) line(0, y, LW, y, P.floorD); box(58, 178, 154, 22, P.teal, P.tealD); ctext('CONSULATE', 135, 183, P.paper, null, 14); box(64, 202, 142, 128, C('#eccb88'));
    const k = H.ease.out(pr(CUT.door + 0.1, wd(12, 'door') - 0.1)); [-1, 1].forEach((q) => { const w = 68 * (1 - k * 0.72), x = q < 0 ? 66 : 204 - w; box(x, 204, w, 124, P.tealL, P.teal); line(x + 6, 320, x + w - 6, 214, P.paper, 2); });
    for (let y = 330; y < 420; y++) for (let x = 70 - (y - 330) * 0.6 | 0; x < 200 + (y - 330) * 0.6; x++) if (bay(x, y) < 0.35 + 0.25 * k) put(x, y, C('#d8b880'));
    walker(H.lerp(56, 138, H.clamp((T - CUT.door) / 1.1)), 350, 2.0, 1, T * 7.5); };
  S.room = () => { grad(C('#c0b498'), C('#a09478'), 0, 330); const days = (T - CUT.room) * 5, dk = 0.5 + 0.5 * Math.cos(days * TAU * 0.5); for (let y = 46; y < 138; y++) for (let x = 22; x < 112; x++) put(x, y, mixc(C('#a8c4c4'), C('#2e3a50'), step(dk, 6))); disc(34 + (days * 45 % 66), 76, 9, dk > 0.5 ? C('#e8e4d0') : C('#f4dca0')); [[20, 44, 94, 3], [20, 138, 94, 3], [20, 44, 3, 96], [112, 44, 3, 96], [66, 44, 2, 96]].forEach((q) => rect(...q, ink));
    rect(0, 330, LW, 150, P.floor); for (let x = 0; x < LW; x += 36) line(x, 330, x - 30, LH, P.floorD, 2);
    // calendar losing pages
    box(150, 50, 92, 88, P.paper); rect(150, 50, 92, 20, P.cab); ctext(T < wd(13, 'months') - 0.1 ? 'JUL' : 'SEP', 197, 55, P.paper, null, 12); ctext(String(1 + Math.floor(T * 14) % 30), 197, 84, ink, null, 32); const f = (T * 3) % 1; po([[160 + f * 40, 90 + f * 130], [196 + f * 40, 80 + f * 140], [202 + f * 30, 112 + f * 140], [166 + f * 30, 122 + f * 130]], P.paper, 1);
    // treadmill
    po([[42, 342], [226, 330], [226, 346], [42, 358]], P.suitD); for (let i = 0; i < 9; i++) { const u = ((i * 20 - T * 90) % 180 + 180) % 180; line(46 + u, 343 - u * 0.065, 50 + u, 343 - u * 0.065, P.hub, 2); } line(216, 334, 206, 222, P.suitD, 6); box(184, 208, 40, 16, P.teal, P.tealD); walker(126, 342, 2.05, 1, T * 8, { noMedal: true }); popText('2 MONTHS', 135, 152, wd(13, 'two'), white, 24); };
  S.air = () => { vsky('#7fa6b0', '#f0dcb4', 0, 480); for (let i = 0; i < 7; i++) { const x = ((i * 71 - T * 120) % 420 + 420) % 420 - 70, y = i % 2 ? 40 + i * 5 : 372 + i * 9; ell(x, y, 52, 12, C('#f2e8d0')); ell(x + 18, y - 8, 26, 10, C('#f2e8d0')); }
    grad(P.paper, C('#cdc6b2'), 72, 352); line(0, 71, LW, 71, ink, 3); line(0, 353, LW, 353, ink, 3); rect(0, 318, LW, 16, P.teal); for (let x = 0; x < LW; x += 90) line(x + 1, 74, x + 1, 350, P.roofD, 1);
    [-92, 362].forEach((x) => { ell(x, 190, 66, 84, ink); ell(x, 190, 62, 80, P.glass); }); for (let y = 92; y < 290; y++) for (let x = 60; x < 212; x++) { const d = Math.hypot((x - 136) / 74, (y - 190) / 97); if (d < 1) put(x, y, C('#a89880')); }
    const keep = buf.slice(); const hx = 136, b = Math.sin(T * 4) * 2; person(hx, 184 + b, 1.65, { ...BOY, medal: false, mouth: 'smile', look: 2.4, brow: 0 });
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) { const d = Math.hypot((x - 136) / 72, (y - 190) / 95); if (d >= 1) { const i = (y * LW + x) * 4; if (d < 1.09) { put(x, y, d < 1.03 ? ink : P.roofD); } else { buf[i] = keep[i]; buf[i + 1] = keep[i + 1]; buf[i + 2] = keep[i + 2]; } } }
    tag('SEOUL', 135, 34, wd(13, 'seoul'), gold, 18); };
  // last shot: the same cab door, an empty seat, and an RPG choice for the viewer
  S.end = () => { street(0, 80, 4); cabin(0); cabDoor((b) => { box(52, 206 + b, 166, 110, P.woodD); rect(52, 206 + b, 166, 8, P.wood); for (let x = 76; x < 216; x += 24) line(x, 218 + b, x, 270 + b, C('#54392a'), 2); ell(135, 278 + b, 70, 12, P.wood); const sw = Math.sin(T * 2.4) * 3; line(112 - sw, 236 + b, 135, 262 + b, P.ribbon, 5); line(160 - sw, 240 + b, 135, 262 + b, P.ribbon, 5); medal(135, 266 + b + sw * 0.4, 20); });
    if (swin(44, 112, 182, 76, wd(14, 'get'))) { text('GET IN?', 58, 122, gold, ink, 18); const y = Math.floor(T * 2.2) % 2; text('YES', 80, 156, y ? grey : white, ink, 16); text('NO', 166, 156, y ? white : grey, ink, 16); const ax = y ? 148 : 62; poly([[ax, 156], [ax + 11, 163], [ax, 170]], gold); } };

  const mosaic = (n) => { if (n <= 1) return; for (let by = 0; by < LH; by += n) for (let bx = 0; bx < LW; bx += n) { const sx = Math.min(LW - 1, bx + (n >> 1)), sy = Math.min(LH - 1, by + (n >> 1)), si = (sy * LW + sx) * 4; for (let y = by; y < Math.min(LH, by + n); y++) for (let x = bx; x < Math.min(LW, bx + n); x++) { const i = (y * LW + x) * 4; buf[i] = buf[si]; buf[i + 1] = buf[si + 1]; buf[i + 2] = buf[si + 2]; } } };
  const CAPS = (() => { const out = []; PH.forEach((p) => { const ws = p.words, raw = p.text.split(/\s+/), tx = p.text.replace(/[^A-Za-z0-9'\- ]/g, ' ').split(/\s+/).filter(Boolean);
      const n = Math.min(tx.length, ws.length); let i = 0; while (i < n) { let len = 1; while (len < 3 && i + len < n && !/[.,?!]$/.test(raw[i + len - 1]) && tx.slice(i, i + len + 1).join(' ').length <= 15) len++; const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  function captions(ctx, Wd, t) {
    if (t < 1.4) return; // the hook text owns the first 1.4 s
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.25); if (!c || CUTS.some((k) => k > c.s + 0.05 && k > c.e - 0.16 && t >= k)) return;
    const size = 56, y = 1500; ctx.save(); ctx.font = size + 'px "Press Start 2P"'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 34, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (Wd - 100) / total);
    const k = 0.85 + 0.15 * H.ease.back(H.clamp((t - c.s + 0.05) / 0.17));
    ctx.translate(Wd / 2, y); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const onw = t >= c.grp[i][1] - 0.04; const cur = onw && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.lineJoin = 'miter'; ctx.lineWidth = 16; ctx.strokeStyle = '#221c22'; ctx.strokeText(s, x, 0); ctx.fillStyle = '#221c22'; ctx.fillText(s, x + 6, 6); ctx.fillStyle = cur ? '#ffe600' : '#fbf6ee'; ctx.globalAlpha = onw ? 1 : 0.55; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  const typed = (s, x, y, t0, col = white, sz = 8) => { if (!on(t0)) return; const n = Math.min(s.length, Math.floor((T - t0 + 0.1) * 30)); if (n > 0) text(s.slice(0, n), x, y, col, ink, sz); };
  const PUNCH = () => [wd(0, 'escape'), wd(1, 'two'), wd(2, 'sixteen'), wd(2, 'math'), wd(3, 'fourth'), wd(4, 'watched'), wd(4, 'smartphone'), wd(4, 'passport'), wd(6, 'airport'), wd(7, 'fly'), wd(7, 'korean'), wd(9, 'ring'), wd(10, 'not'), wd(11, 'two'), wd(11, 'alone'), wd(12, 'door'), wd(13, 'two'), wd(13, 'seoul'), wd(14, 'second')];
  const MOS = ['city', 'dorm', 'bridge', 'room'], WHIP = ['two', 'map', 'line', 'air'];
  function explainer(ctx, W, H_, t) {
    T = Math.floor(t * 12 + 1e-6) / 12; // 12 fps game tick
    let cur = 0; while (cur + 1 < ORDER.length && t >= CUT[ORDER[cur + 1]]) cur++;
    const c0 = CUT[ORDER[cur]]; T = Math.max(T, c0); buf.fill(0); S[ORDER[cur]]();
    if (MOS.includes(ORDER[cur]) && t - c0 < 0.2) mosaic(Math.round(14 - (t - c0) / 0.2 * 13));
    if (!explainer.lc) { explainer.lc = document.createElement('canvas'); explainer.lc.width = LW; explainer.lc.height = LH; }
    explainer.lc.getContext('2d').putImageData(new ImageData(buf, LW, LH), 0, 0);
    let pz = 0; PUNCH().forEach((p) => { const d = t - p + 0.05; if (d > 0 && d < 0.5) pz = Math.max(pz, 0.05 * Math.sin(Math.min(1, d / 0.12) * Math.PI / 2) * (1 - d / 0.5)); });
    const st = Math.min(1, (t - c0) / 2.5), z = 1.05 + 0.03 * (cur % 2 ? 1 - st : st) + pz, whip = WHIP.includes(ORDER[cur]) ? 1 - H.ease.out(H.clamp((t - c0) / 0.2)) : 0, dx = Math.sin(t * 0.9) * 13 + whip * 220 * (cur % 2 ? 1 : -1), dy = Math.cos(t * 0.7) * 9;
    ctx.save(); ctx.fillStyle = 'rgb(' + buf[0] + ',' + buf[1] + ',' + buf[2] + ')'; ctx.fillRect(0, 0, W, H_); ctx.imageSmoothingEnabled = false;
    ctx.translate(W / 2 + dx, H_ * 0.45 + 90 + dy); ctx.scale(z, z); if (whip > 0.02) { ctx.drawImage(explainer.lc, -W / 2 - W, -H_ * 0.45, W, H_); ctx.drawImage(explainer.lc, -W / 2 + W, -H_ * 0.45, W, H_); } ctx.drawImage(explainer.lc, -W / 2, -H_ * 0.45, W, H_); ctx.restore();
    captions(ctx, W, t);
  }

  // ================= SOUND: cab engine, doors, ticks, phone ring, chip accents =================
  function scoreSound(k) {
    const sq = (t, f, dur, gain, pan) => k.tone(t, { f, type: 'square', dur, gain, a: 0.001, hold: dur * 0.6, pan });
    const eng = (a, b, f = 62) => k.tone(a, { f: [[0, f], [(b - a) * 0.5, f * 1.15], [b - a, f]], type: 'sawtooth', dur: b - a, gain: 0.035, a: 0.05, filter: 'lowpass', f2: 260 });
    const steps = (a, b, r, g = 0.35) => { for (let t = a + 0.1; t < b; t += r) k.play('tock', t, { f: 300, gain: g, minor: true }); };
    const beep = (t) => { sq(t, 'A4', 0.12, 0.03); sq(t + 0.16, 'A4', 0.16, 0.03); };
    eng(0.02, CUT.two); k.play('thud', 0.03, { f: 90, gain: 0.5 }); for (let t = 0.3; t < CUT.two; t += 0.6) k.play('swish', t, { dur: 0.22, gain: 0.16, minor: true, pan: 0.5 });
    k.play('whoosh', CUT.two - 0.1, { dur: 0.35, gain: 0.45 }); eng(CUT.two, CUT.city, 70); beep(wd(1, 'two')); k.play('whoosh', wd(1, 'teenager'), { dur: 0.4, gain: 0.35, pan: 0.6 });
    k.play('swish', CUT.city, { gain: 0.4 }); k.play('stamp', wd(2, 'sixteen'), { gain: 0.45 }); for (let i = 0; i < 12; i++) k.play('stroke', CUT.exam + i * 0.13, { tool: 'pencil', dur: 0.1, gain: 0.4, minor: true }); k.play('select', wd(2, 'math'), { gain: 0.5 });
    [wd(3, 'wins') + 0.1, wd(3, 'silver') + 0.15, wd(3, 'for'), wd(3, 'fourth')].forEach((t, i) => k.play('ding', t, { f: ['C6', 'E6', 'G6', 'C7'][i], gain: 0.4 }));
    k.play('thud', CUT.minders, { f: 80, gain: 0.6 }); k.play('tick', wd(4, 'watched'), { gain: 0.8 }); k.play('tick', wd(4, 'watched') + 0.2, { gain: 0.6 });
    k.play('slap', wd(4, 'smartphone') + 0.1, { gain: 0.5 }); k.play('slap', wd(4, 'passport') + 0.1, { gain: 0.6 });
    k.play('click', CUT.dorm + 0.05, { gain: 0.6 }); steps(CUT.dorm, CUT.map, 0.48, 0.5); k.play('whoosh', CUT.map - 0.08, { dur: 0.3, gain: 0.35 }); eng(CUT.map, CUT.nofly - 0.1, 68); k.play('thud', wd(6, 'cab'), { f: 120, gain: 0.45 }); k.play('select', wd(6, 'airport'), { gain: 0.6 });
    k.play('whoosh', CUT.nofly, { dur: 1.0, gain: 0.5, top: 1400 }); k.play('slap', wd(7, 'fly'), { gain: 0.5 }); steps(CUT.crowd, CUT.desk, 0.31, 0.3); k.play('success', wd(7, 'korean'), { f: 'C6', gain: 0.35 });
    k.play('bell', CUT.desk + 0.1, { gain: 0.35 }); k.play('text', wd(8, 'where') + 0.05, { n: 11, rate: 0.034, gain: 0.5, minor: true }); for (let i = 0; i < 12; i++) sq(wd(9, 'staff') - 0.1 + i * 0.05, i % 2 ? 'E6' : 'C6', 0.045, 0.022, 0.4); for (let i = 0; i < 12; i++) sq(wd(9, 'ring') + 0.55 + i * 0.05, i % 2 ? 'E6' : 'C6', 0.045, 0.018, 0.4);
    k.play('click', CUT.line, { gain: 0.6 }); k.play('error', wd(10, 'not'), { f: 'E4', gain: 0.5 }); k.play('impact', wd(10, 'not') + 0.05, { gain: 0.35 });
    eng(CUT.bridge, CUT.door, 74); k.play('whoosh', CUT.bridge, { dur: 0.6, gain: 0.35 }); k.play('impact', wd(11, 'two'), { gain: 0.5 }); beep(wd(11, 'alone') + 0.05);
    steps(CUT.door, CUT.room, 0.42, 0.5); k.play('swish', CUT.door + 0.15, { dur: 0.5, gain: 0.4 }); k.play('success', wd(12, 'door'), { f: 'G5', gain: 0.45 });
    steps(CUT.room, CUT.air, 0.2, 0.3); for (let t = CUT.room + 0.1; t < CUT.air; t += 0.22) k.play('paper', t, { dur: 0.1, gain: 0.35, minor: true }); k.play('stamp', wd(13, 'two'), { gain: 0.45 });
    k.play('whoosh', CUT.air - 0.05, { dur: 1.2, gain: 0.4, top: 1200 }); k.play('ding', wd(13, 'seoul'), { f: 'E6', gain: 0.45 });
    eng(CUT.end, DURATION - 0.05, 58); k.play('thud', CUT.end + 0.02, { f: 110, gain: 0.5 }); k.play('select', wd(14, 'get'), { gain: 0.6 }); for (let t = wd(14, 'that'); t < DURATION - 0.1; t += 0.4545) k.play('click', t, { gain: 0.4, minor: true });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W0; window.VIDEO_H = H0; window.CUTTIMES = CUT;
})();
