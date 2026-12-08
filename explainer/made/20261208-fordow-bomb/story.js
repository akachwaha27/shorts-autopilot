// ================= 16-Bit Pixel Odyssey (muted dusk war palette), vertical 1080x1920: "Why wasn't a 30,000-pound bomb enough?" (Fordo, June 2025) =================
// 270x480 hand-placed pixel buffer, scaled x4 nearest-neighbour, 12 fps game tick, Bayer dither, slate RPG windows.
// Serious tone: maps, cutaways, counters and machines only; no people harmed on screen, no fire or gore.
// Camera (drift + punch + scene push) is applied to the whole pixel frame; word-synced captions are drawn on top, outside the camera.
// Unattended run: no storyboard step (Ashu's Telegram Publish button is the gate).
(function () {
  const PH = [{"s":0.25,"e":3.69,"text":"Why would the US drop twelve bombs into just two air vents?","words":[["why",0.25],["would",0.47],["the",0.84],["us",1.05],["drop",1.2],["twelve",1.49],["bombs",1.93],["into",2.3],["just",2.59],["two",2.88],["air",3.1],["vents",3.32]]},{"s":4.35,"e":8.19,"text":"Iran's Fordo plant sits about eighty meters under a mountain.","words":[["irans",4.35],["fordo",4.74],["plant",5.12],["sits",5.5],["about",5.81],["eighty",6.19],["meters",6.65],["under",7.12],["a",7.5],["mountain",7.58]]},{"s":8.33,"e":13.36,"text":"And the biggest bunker buster, a thirty-thousand-pound bomb, punches down about sixty.","words":[["and",8.33],["the",8.55],["biggest",8.76],["bunker",9.27],["buster",9.7],["a",10.13],["thirtythousandpound",10.2],["bomb",11.57],["punches",11.85],["down",12.36],["about",12.64],["sixty",13.0]]},{"s":14.27,"e":15.42,"text":"Not deep enough.","words":[["not",14.27],["deep",14.54],["enough",14.89]]},{"s":15.64,"e":20.46,"text":"June twenty twenty-five. The US said Iran must never get a nuclear weapon.","words":[["june",15.64],["twenty",15.97],["twentyfive",16.46],["the",17.28],["us",17.52],["said",17.69],["iran",18.01],["must",18.34],["never",18.67],["get",19.08],["a",19.32],["nuclear",19.4],["weapon",19.97]]},{"s":20.68,"e":22.99,"text":"Iran says its program is peaceful.","words":[["iran",20.68],["says",21.01],["its",21.34],["program",21.59],["is",22.16],["peaceful",22.33]]},{"s":23.25,"e":26.42,"text":"Bomb one blasted the concrete cap off a shaft.","words":[["bomb",23.25],["one",23.59],["blasted",23.85],["the",24.45],["concrete",24.71],["cap",25.39],["off",25.65],["a",25.91],["shaft",25.99]]},{"s":26.58,"e":32.46,"text":"Then bombs two to five fell down the same hole, one after another, faster than a thousand feet a second.","words":[["then",26.58],["bombs",26.87],["two",27.23],["to",27.44],["five",27.59],["fell",27.87],["down",28.16],["the",28.45],["same",28.66],["hole",28.95],["one",29.23],["after",29.45],["another",29.81],["faster",30.31],["than",30.74],["a",31.03],["thousand",31.1],["feet",31.67],["a",31.96],["second",32.03]]},{"s":32.58,"e":34.43,"text":"Six per shaft. Twelve in all.","words":[["six",32.58],["per",32.84],["shaft",33.09],["twelve",33.51],["in",34.01],["all",34.18]]},{"s":35.38,"e":37.73,"text":"How much survived? It's still debated.","words":[["how",35.38],["much",35.62],["survived",35.93],["its",36.55],["still",36.79],["debated",37.18]]},{"s":37.91,"e":40.64,"text":"So, is any mountain deep enough to hide from that?","words":[["so",37.91],["is",38.05],["any",38.19],["mountain",38.4],["deep",38.96],["enough",39.24],["to",39.66],["hide",39.8],["from",40.08],["that",40.36]]}];
  const BEATS = PH.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const DURATION = PH[PH.length - 1].e + 1.0;
  const wd = (i, w, n = 0) => { const r = PH[i].words.filter((x) => x[0] === w)[n]; return r ? r[1] : PH[i].s; };
  const gapMid = (i) => (PH[i].e + PH[i + 1].s) / 2;
  // scene cuts sit in the pauses between phrases
  const CUT = { bomb: gapMid(1), state: gapMid(3), cap: gapMid(5), shaft: gapMid(6), tally: gapMid(7), debate: gapMid(8), end: gapMid(9) };
  const LW = 270, LH = 480, W0 = 1080, H0 = 1920;
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
  const bay = (x, y) => BAYER[(y & 3) * 4 + (x & 3)];
  const C = (h) => H.hex(h);
  // muted dusk palette: slate, grey-blue, earth and a dim amber; no neon
  const ink = C('#16141c'), white = C('#ece6da'), gold = C('#e2b864'), grey = C('#9aa0ae'), red = C('#c4584a'), green = C('#7a9a6a');
  const WB = ['#47536a', '#3e4a60', '#364156', '#2f384c', '#283042', '#212838'].map(C);
  const ROCK = ['#7c6852', '#6e5c48', '#62523f', '#574837', '#4c3f31'].map(C), rockL = C('#9a8668'), rockD = C('#3e342a');
  const OL = { b: C('#666c56'), l: C('#868c70'), d: C('#454a3a'), band: C('#b0a070') };
  const B2 = { b: C('#2b2f38'), l: C('#4a505c'), w: C('#8a98a8') };
  const CON = C('#aaa69c'), CONd = C('#7c786e'), dust = C('#a49684'), dustD = C('#7e7262');
  let T = 0;
  const buf = new Uint8ClampedArray(LW * LH * 4);
  const put = (x, y, c) => { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= LW || y >= LH) return; const i = (y * LW + x) * 4; buf[i] = c[0]; buf[i + 1] = c[1]; buf[i + 2] = c[2]; buf[i + 3] = 255; };
  const get = (x, y) => { x = Math.max(0, Math.min(LW - 1, x | 0)); y = Math.max(0, Math.min(LH - 1, y | 0)); const i = (y * LW + x) * 4; return [buf[i], buf[i + 1], buf[i + 2]]; };
  const rect = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x + i, y + j, c); };
  const dput = (x, y, c1, c2, a) => put(x, y, a > bay(x, y) ? c2 : c1);
  const pr = (a, b) => H.clamp((T - a) / (b - a));
  const on = (t0) => T >= t0 - 0.1; // visuals may lead the word by 0.1 s
  const step = (v, n) => Math.floor(v * n) / n;
  const mixc = (a, b, k) => H.mix(a, b, k).map(Math.round);
  const TAU = Math.PI * 2;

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
  const vsky = (c0, c1, y0, y1, x0 = 0, x1 = LW) => { c0 = C(c0); c1 = C(c1); for (let y = y0; y < y1; y++) { const f = (y - y0) / (y1 - y0) * 6, i = Math.min(5, Math.floor(f)); const a = mixc(c0, c1, i / 6), b = mixc(c0, c1, (i + 1) / 6); for (let x = x0; x < x1; x++) dput(x, y, a, b, H.smooth(0.55, 1, f - i)); } };

  // ---------- text (Press Start 2P masks, cached only once the font is in) ----------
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
  const swin = (x, y, w, h, t0) => { const k = step(pr(t0 - 0.1, t0 + 0.12), 4); if (k <= 0) return false; const bh = Math.max(4, Math.round(h * k)); win(x, y + Math.round((h - bh) / 2), w, bh); return k >= 1; };
  const tag = (s, cx, y, t0, col = white, sz = 12) => { const w = mask(s, sz).w + 14, h = sz + 12, x = Math.round(cx - w / 2); if (!swin(x, y, w, h, t0)) return; text(s, x + 7, y + 6, col, ink, sz); };
  const popText = (s, cx, y, t0, col, sz = 24, sh = ink) => { if (!on(t0)) return; const k = T - t0 + 0.1, by = Math.round(k < 0.25 ? -Math.sin(k / 0.25 * Math.PI) * 8 : 0); ctext(s, cx, y + by, col, sh, sz, ink); };
  // typed line inside a window: characters appear at 30 per second from t0
  const typed = (s, x, y, t0, col = white, sz = 8) => { if (!on(t0)) return; const n = Math.min(s.length, Math.floor((T - t0 + 0.1) * 30)); if (n > 0) text(s.slice(0, n), x, y, col, ink, sz); };

  // ---------- world ----------
  const NZ = H.makeNoise(11);
  const SY = (x) => 120 + 0.78 * Math.abs(x - 135) + NZ.n2(x * 0.08, 0.3) * 5 + NZ.n2(x * 0.27, 1.7) * 2; // mountain surface
  const SH = [104, 166];                       // the two ventilation shafts
  const R0 = Math.round((SY(104) + SY(166)) / 2); // surface level above the hall
  const PXM = 190 / 80;                        // pixels per metre (80 m = 190 px)
  const HY = R0 + 190, HX0 = 40, HX1 = 230, HH = 44; // the hall, 80 m down
  const rot = (cx, cy, a) => (u, v) => [cx + u * Math.cos(a) - v * Math.sin(a), cy + u * Math.sin(a) + v * Math.cos(a)];

  // bomb (GBU-57-like): long olive body, ogive nose, lattice tail fins. ang = direction of the nose.
  const bomb = (cx, cy, ang, L) => {
    const r = Math.max(2, L * 0.085), R = rot(cx, cy, ang);
    const body = [[-L / 2, -r], [L * 0.26, -r], [L * 0.41, -r * 0.72], [L / 2, 0], [L * 0.41, r * 0.72], [L * 0.26, r], [-L / 2, r]].map(([u, v]) => R(u, v));
    // fins (behind the body): two visible lattice fins
    [-1, 1].forEach((s) => { const f = [[-L / 2, s * r], [-L / 2 + L * 0.14, s * r], [-L / 2 + L * 0.08, s * r * (L > 40 ? 2.6 : 1.7)], [-L / 2 - L * 0.01, s * r * (L > 40 ? 2.6 : 1.7)]].map(([u, v]) => R(u, v)); poly(grow(f, f.reduce((a, p) => a + p[0], 0) / 4, f.reduce((a, p) => a + p[1], 0) / 4, 1), ink); poly(f, OL.d);
      if (L > 40) for (let k = 1; k < 3; k++) { const a = R(-L / 2 + L * 0.04 * k, s * r), b = R(-L / 2 + L * 0.04 * k, s * r * 2.5); line(a[0], a[1], b[0], b[1], OL.l); } });
    const ccx = cx, ccy = cy; poly(grow(body, ccx, ccy, 1.2), ink); poly(body, OL.b);
    // shading: dark lower third, light top stripe, one band near the nose
    const low = [[-L / 2, r * 0.35], [L * 0.27, r * 0.35], [L * 0.43, r * 0.45], [L / 2 - 1, 0.5], [L * 0.41, r * 0.72], [L * 0.26, r], [-L / 2, r]].map(([u, v]) => R(u, v)); poly(low, OL.d);
    const hi = R(-L / 2 + 2, -r * 0.55), hi2 = R(L * 0.3, -r * 0.55); line(hi[0], hi[1], hi2[0], hi2[1], OL.l);
    const b1 = R(L * 0.12, -r + 0.5), b2 = R(L * 0.12, r - 0.5); line(b1[0], b1[1], b2[0], b2[1], OL.band, L > 40 ? 2 : 1);
  };
  // B-2 flying wing seen from below, nose up the screen; s = scale
  const B2P = [[0, -8], [34, 6], [29, 10], [19, 5], [10, 10], [0, 6], [-10, 10], [-19, 5], [-29, 10], [-34, 6]];
  const b2 = (cx, cy, s = 1) => {
    const p = B2P.map(([x, y]) => [cx + x * s, cy + y * s]); poly(grow(p, cx, cy + 2 * s, 1.2), ink); poly(p, B2.b);
    line(cx, cy - 8 * s + 1, cx + 33 * s, cy + 6 * s - 0.5, B2.l); line(cx, cy - 8 * s + 1, cx - 33 * s, cy + 6 * s - 0.5, B2.l);
    rect(Math.round(cx - 2 * s), Math.round(cy - 4 * s), Math.max(2, Math.round(4 * s)), Math.max(1, Math.round(1.5 * s)), B2.w);
    if (Math.floor(T * 3) % 2) put(cx + 33 * s, cy + 6 * s, red); // nav light blink
  };
  const puff = (cx, cy, r, k) => { // dust cloud, k 0..1 (fades as it grows)
    const rr = H.rng(Math.round(cx * 7 + cy));
    for (let n = 0; n < 7; n++) { const a = rr() * TAU, d = rr() * r * 0.6, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.6 - k * r * 0.4, q = r * (0.35 + rr() * 0.35);
      for (let yy = Math.floor(y - q); yy <= y + q; yy++) for (let xx = Math.floor(x - q); xx <= x + q; xx++) { const dd = Math.hypot(xx - x, yy - y) / q; if (dd > 1) continue; if ((1 - k) * (1.15 - dd * 0.6) > bay(xx, yy)) put(xx, yy, dd > 0.6 ? dustD : dust); } }
  };
  const strata = (x, y, sTop) => { const b = Math.floor((y + 0.35 * (sTop - 150) + NZ.n2(x * 0.05, y * 0.02) * 5) / 15); const c = ROCK[((b % 5) + 5) % 5]; return ((x * 7 + y * 13) % 41 === 0) ? rockD : c; };
  // sky + far ridge + mountain cutaway + hall + shafts. o: { night, caps:[bool,bool], hallDim, scrub }
  const mountainScene = (o = {}) => {
    if (o.night) vsky('#151a26', '#3a3c4c', 0, 220); else vsky('#262d3e', '#a08a84', 0, 220);
    // stars (dim) and a low sun
    const sr = H.rng(4); for (let i = 0; i < 40; i++) { const x = sr.int(0, LW), y = sr.int(0, 120), tw = Math.floor(T * 4 + i) % 7; if (tw) put(x, y, o.night ? grey : mixc(grey, C('#262d3e'), 0.4)); }
    if (!o.night) { const sx = 44, sy = 176; for (let y = sy - 16; y <= sy + 16; y++) for (let x = sx - 16; x <= sx + 16; x++) { const d = Math.hypot(x - sx, y - sy); if (d < 14) put(x, y, d < 11 ? C('#e6c49a') : C('#c8a080')); } }
    // drifting cloud bands
    const cl = (cx, cy, w, c1, c2) => { for (let y = cy - 4; y <= cy + 4; y++) for (let x = cx - w; x <= cx + w; x++) { const dx = (x - cx) / w, dy = (y - cy) / 4; if (dx * dx + dy * dy > 1 + 0.25 * Math.sin(x * 0.5 + cx)) continue; put(x, y, dy > 0.2 ? c2 : c1); } };
    const cd = (T * 3) % 360; const cc1 = o.night ? C('#3a3e50') : C('#7a6c72'), cc2 = o.night ? C('#2c3040') : C('#5e5664');
    cl(((cd + 40) % 360) - 45, 128, 30, cc1, cc2); cl(((cd * 0.6 + 220) % 360) - 45, 92, 20, cc1, cc2);
    // far ridge
    for (let x = 0; x < LW; x++) { const h = 168 + NZ.n2(x * 0.03, 5) * 12 + NZ.n2(x * 0.11, 6) * 4; for (let y = Math.round(h); y < 240; y++) put(x, y, o.night ? C('#262a36') : C('#4c4a58')); }
    // mountain, drawn as a geology cross-section
    for (let x = 0; x < LW; x++) { const s = SY(x), sT = Math.round(s); for (let y = sT; y < LH; y++) put(x, y, strata(x, y, s));
      put(x, sT - 1, ink); const lit = x < 135; put(x, sT, lit ? rockL : rockD); if (lit) put(x, sT + 1, rockL);
      if (o.scrub !== false && (x * 37) % 23 === 0) { put(x, sT - 2, C('#5a6448')); put(x + 1, sT - 2, C('#4a5238')); } }
    // cutaway edge: a darker band so it reads as "sliced open"
    // hall
    rect(HX0 - 2, HY - 2, HX1 - HX0 + 4, HH + 4, ink);
    for (let y = HY; y < HY + HH; y++) for (let x = HX0; x < HX1; x++) dput(x, y, C('#3a4252'), C('#303746'), (y - HY) / HH);
    rect(HX0, HY + HH - 5, HX1 - HX0, 5, C('#56565a')); for (let x = HX0; x < HX1; x += 6) put(x, HY + HH - 5, C('#6a6a70'));
    const dim = o.hallDim ? 0.55 : 0;
    for (let x = HX0 + 6; x < HX1 - 6; x += 8) { const cy0 = HY + 6; const dd = (c) => mixc(c, C('#20242e'), dim);
      rect(x - 1, cy0 - 1, 7, 33, ink); rect(x, cy0, 5, 31, dd(C('#8c94a0'))); rect(x, cy0, 1, 31, dd(C('#c0c6d0'))); rect(x + 4, cy0, 1, 31, dd(C('#5c6470'))); rect(x, cy0, 5, 2, dd(C('#d0d4da'))); }
    for (let x = HX0 + 4; x < HX1; x += 16) { const on1 = !o.hallDim || (Math.floor(T * 5 + x) % 5 === 0); if (on1) { put(x, HY + 1, C('#d8c08a')); put(x + 1, HY + 1, C('#d8c08a')); } }
    // shafts
    SH.forEach((sx, i) => { const top = Math.round(SY(sx)); rect(sx - 4, top, 9, HY - top, ink); rect(sx - 3, top, 7, HY - top, C('#1c1e26')); for (let y = top; y < HY; y += 3) put(sx - 3, y, C('#30323c'));
      if (o.caps && o.caps[i]) { rect(sx - 8, top - 4, 17, 6, ink); rect(sx - 7, top - 3, 15, 4, CON); rect(sx - 7, top, 15, 1, CONd); } });
  };
  const header = (s, col = white) => { win(24, 44, 222, 26); ctext(s, 135, 53, col, ink, 8); };
  const ruler = (x, y0, y1, labels = []) => {
    rect(x - 1, y0, 3, y1 - y0 + 1, ink); rect(x, y0, 1, y1 - y0 + 1, white);
    for (let m = 0; y0 + m * PXM <= y1 + 0.5; m += 10) { const y = Math.round(y0 + m * PXM); rect(x - 3, y, m % 20 ? 3 : 6, 1, white); }
    labels.forEach(([m, s, col]) => { const y = Math.round(y0 + m * PXM); rect(x - 6, y, 13, 2, col); text(s, x + 10, y - 4, col, ink, 8, ink); });
  };
  const arrowDown = (x, y, col) => { const b = Math.floor(T * 6) % 2; poly([[x - 7, y - 10 + b], [x + 8, y - 10 + b], [x, y + b]], ink); poly([[x - 5, y - 9 + b], [x + 6, y - 9 + b], [x, y - 2 + b]], col); };

  // ======================= SCENES =======================
  // S1+S2 (0 - CUT.bomb): finished cutaway from frame 0: dusk mountain, hidden hall, two shafts, a B-2 overhead and a bomb
  // falling into a shaft; hook text "UNDER 80 M / OF ROCK" at full size. Then the depth ruler on "eighty".
  const hookBombs = () => { // bombs fall into the shafts on a loop (they vanish into the shaft: no explosion)
    for (let n = 0; n < 6; n++) { const t0 = -0.35 + n * 0.62, k = (T - t0) / 0.75; if (k < 0 || k > 1) continue; const sx = SH[n % 2], top = SY(sx) - 4, y = H.lerp(78, top + 6, k * k); bomb(sx, y, Math.PI / 2, 30); }
  };
  const sceneHook = () => {
    mountainScene({ caps: [false, false] });
    const bx = Math.round(H.lerp(212, 156, pr(0, CUT.bomb))), by = 92 + Math.round(Math.sin(T * 2) * 1);
    if (T < wd(1, 'irans') - 0.1) hookBombs();
    b2(bx, by, 1.35);
    if (T < 1.5) {
      const wob = Math.round(Math.sin(T * 6) * 1);
      ctext('UNDER 80 M', 135, 30 + wob, gold, ink, 20, ink);
      ctext('OF ROCK', 135, 56 + wob, white, ink, 20, ink);
    }
    if (on(wd(0, 'twelve')) && T < wd(1, 'irans') - 0.1) popText('x12', 64, 124, wd(0, 'twelve'), gold, 24);
    if (on(wd(0, 'two')) && T < wd(1, 'irans') - 0.1) { SH.forEach((sx) => arrowDown(sx, Math.round(SY(sx)) - 14, gold)); tag('2 AIR VENTS', 200, 122, wd(0, 'two'), white, 8); }
    if (on(wd(1, 'fordo'))) { tag('FORDO', 135, 44, wd(1, 'fordo'), gold, 12); }
    if (on(wd(1, 'plant'))) { const w = 'NEAR QOM, IRAN'; win(54, 72, 162, 18); ctext(w, 135, 77, white, ink, 8); }
    if (on(wd(1, 'eighty'))) { const k = step(pr(wd(1, 'eighty') - 0.1, wd(1, 'eighty') + 0.4), 8); ruler(22, R0, Math.round(R0 + 190 * k), k >= 1 ? [[80, '80M', gold]] : []); }
    if (on(wd(1, 'mountain'))) { const b = Math.floor(T * 4) % 2; for (let x = HX0 - 3; x <= HX1 + 3; x++) { if ((x + Math.floor(T * 8)) % 4 < 2) { put(x, HY - 4, b ? gold : white); put(x, HY + HH + 3, b ? gold : white); } } }
  };
  const hookCam = () => ({ z: 1 + 0.04 * H.ease.inOut(pr(wd(1, 'eighty') - 0.2, CUT.bomb)), oy: 0 });

  // S3 (CUT.bomb - CUT.state): the bunker buster: 30,000 lb, punches ~60 m, the hall is at 80 m. Not deep enough.
  const GY = 150; // ground surface in this scene
  const sceneBomb = () => {
    vsky('#262d3e', '#8a7c80', 0, GY);
    for (let x = 0; x < LW; x++) { const h = 128 + NZ.n2(x * 0.04, 9) * 8; for (let y = Math.round(h); y < GY; y++) put(x, y, C('#4c4a58')); }
    for (let x = 0; x < LW; x++) { for (let y = GY; y < LH; y++) put(x, y, strata(x, y, GY)); put(x, GY - 1, ink); put(x, GY, rockL); }
    // the hall, 80 m down
    const hy = Math.round(GY + 80 * PXM);
    rect(70, hy - 2, 180, HH + 4, ink); for (let y = hy; y < hy + HH; y++) for (let x = 72; x < 248; x++) dput(x, y, C('#3a4252'), C('#303746'), (y - hy) / HH);
    for (let x = 78; x < 244; x += 8) { rect(x - 1, hy + 5, 7, 33, ink); rect(x, hy + 6, 5, 31, C('#8c94a0')); rect(x, hy + 6, 1, 31, C('#c0c6d0')); rect(x + 4, hy + 6, 1, 31, C('#5c6470')); }
    const tb = wd(2, 'bunker'), tw = wd(2, 'thirtythousandpound'), tp = wd(2, 'punches'), t6 = wd(2, 'sixty');
    // the bomb: hangs sideways, swings nose-down, then drives into the ground and stops ~60 m down
    const swing = H.ease.inOut(pr(tp - 0.55, tp - 0.1)), dive = H.ease.out(pr(tp - 0.1, t6 + 0.2));
    const L = 116, ang = H.lerp(0, Math.PI / 2, swing);
    const noseStop = GY + 60 * PXM, cx = H.lerp(135, 150, swing);
    const cy = dive > 0 ? H.lerp(GY - L / 2 - 6, noseStop - L / 2, dive) : 126 + Math.round(Math.sin(T * 2.2) * 2) * (1 - swing);
    if (dive > 0) { // crushed-rock channel behind it + dust at the entry
      const top = GY, bot = Math.round(cy - L / 2 + 6); for (let y = top; y < bot; y++) for (let x = cx - 7; x <= cx + 7; x++) dput(x, y, C('#3a3028'), C('#2c241e'), 0.5);
      puff(cx, GY - 4, 22, pr(tp - 0.1, tp + 1.6)); }
    bomb(Math.round(cx), Math.round(cy), ang, L);
    header('BUNKER BUSTER');
    if (on(tw)) popText('30,000 LB', 135, 78, tw, gold, 16);
    ruler(30, GY, Math.round(GY + 80 * PXM), [...(on(t6) ? [[60, '60M', white]] : []), [80, '80M', gold]]);
    if (on(wd(3, 'not'))) { // the 20 m nobody can reach: a blinking bracket between the nose and the hall
      const y0 = Math.round(noseStop) + 2, y1 = hy - 3, b = Math.floor(T * 6) % 2;
      for (let y = y0; y <= y1; y++) if ((y + Math.floor(T * 8)) % 3) { put(cx + 18, y, b ? red : white); put(cx + 19, y, b ? red : white); }
      text('20M SHORT', cx + 26, y0 - 16, red, ink, 8, ink);
      tag('NOT DEEP ENOUGH', 135, 104, wd(3, 'not'), red, 12);
    }
  };

  // S4 (CUT.state - CUT.cap): June 2025, each side's stated position; a B-2 crosses the night sky
  const lectern = (cx, by, label, talking) => {
    rect(cx - 30, by - 54, 61, 56, ink); rect(cx - 29, by - 53, 59, 54, C('#5a4a3c')); rect(cx - 29, by - 53, 59, 4, C('#7a6650')); rect(cx + 24, by - 49, 6, 50, C('#46382c'));
    rect(cx - 20, by - 38, 41, 16, ink); rect(cx - 19, by - 37, 39, 14, C('#2f384c')); ctext(label, cx + 1, by - 34, white, ink, 8);
    line(cx, by - 54, cx - 4, by - 72, ink, 2); disc(cx - 5, by - 75, 4, ink); disc(cx - 5, by - 75, 3, C('#54585e'));
    if (talking) for (let k = 0; k < 3; k++) { const rr = 8 + ((T * 18 + k * 6) % 18); for (let a = -0.9; a < 0.9; a += 0.08) put(cx - 5 + Math.cos(a - Math.PI / 2) * rr, by - 75 + Math.sin(a - Math.PI / 2) * rr, mixc(white, C('#1c2232'), (rr - 8) / 18)); }
  };
  const sceneState = () => {
    vsky('#141a28', '#38384a', 0, 352);
    const sr = H.rng(21); for (let i = 0; i < 60; i++) { const x = sr.int(0, LW), y = sr.int(0, 280); if (Math.floor(T * 3 + i) % 6) put(x, y, i % 5 ? grey : white); }
    for (let x = 0; x < LW; x++) { const h = 330 + NZ.n2(x * 0.03, 12) * 8; for (let y = Math.round(h); y < LH; y++) put(x, y, C('#262a36')); }
    // stage floor
    for (let y = 352; y < LH; y++) for (let x = 0; x < LW; x++) put(x, y, ((x >> 3) + (y >> 3)) & 1 ? C('#3a3640') : C('#34303a'));
    const bx = Math.round(H.lerp(310, -50, pr(CUT.state, CUT.cap))); b2(bx, 128, 1.2);
    // calendar page
    const tj = wd(4, 'june');
    if (on(tj)) { const drop = Math.round((1 - H.ease.back(pr(tj - 0.1, tj + 0.25))) * -60);
      rect(85, 44 + drop, 100, 58, ink); rect(86, 45 + drop, 98, 56, white); rect(86, 45 + drop, 98, 16, red); ctext('JUNE', 135, 49 + drop, white, ink, 8); ctext('2025', 135, 70 + drop, ink, null, 16); [104, 166].forEach((x) => { rect(x - 2, 41 + drop, 4, 8, ink); }); }
    const tu = wd(4, 'said'), ti = wd(5, 'says');
    lectern(78, 404, 'US', T >= tu - 0.1 && T < PH[4].e);
    lectern(192, 404, 'IRAN', T >= ti - 0.1 && T < PH[5].e);
    if (swin(10, 170, 150, 58, tu)) { text('US:', 20, 178, gold, ink, 8); typed('NO NUKES', 20, 194, tu + 0.1, white, 12); typed('FOR IRAN', 20, 210, tu + 0.4, white, 12); }
    if (swin(110, 236, 150, 58, ti)) { text('IRAN:', 120, 244, gold, ink, 8); typed('PEACEFUL', 120, 260, ti + 0.1, white, 12); typed('PROGRAM', 120, 276, ti + 0.4, white, 12); }
  };

  // S5 (CUT.cap - CUT.shaft): close-up of one shaft on the slope: bomb one blasts the concrete cap off
  const sceneCap = () => {
    vsky('#262d3e', '#8e7e80', 0, 200);
    const sy = (x) => 150 + x * 0.22 + NZ.n2(x * 0.06, 14) * 4; // slope
    for (let x = 0; x < LW; x++) { const s = sy(x), sT = Math.round(s); for (let y = sT; y < LH; y++) put(x, y, strata(x, y + 40, s)); put(x, sT - 1, ink); put(x, sT, rockL); if ((x * 31) % 19 === 0) put(x, sT - 2, C('#5a6448')); }
    const sx = 135, top = Math.round(sy(sx)), tb = wd(6, 'blasted');
    // shaft going down (cut open)
    rect(sx - 12, top, 25, LH - top, ink); rect(sx - 10, top, 21, LH - top, C('#1c1e26')); for (let y = top; y < LH; y += 4) { put(sx - 10, y, C('#30323c')); put(sx + 10, y + 2, C('#30323c')); }
    const hit = T >= tb - 0.05;
    if (!hit) { rect(sx - 26, top - 12, 53, 14, ink); rect(sx - 25, top - 11, 51, 12, CON); rect(sx - 25, top - 1, 51, 2, CONd); for (let x = sx - 22; x < sx + 24; x += 9) put(x, top - 7, CONd); }
    // bomb one falling (stays inside the frame until impact)
    const t0 = wd(6, 'bomb') - 0.2, k = pr(t0, tb - 0.05);
    if (!hit && k > 0) { bomb(sx, Math.round(H.lerp(60, top - 12 - 30, k * k)), Math.PI / 2, 60); for (let s = 0; s < 6; s++) { const yy = Math.round(H.lerp(60, top - 42, k * k)) - 34 - s * 9; if (yy > 40) put(sx + ((s % 2) ? 8 : -8), yy, white); } }
    if (hit) { // cap chunks fly out, dust rises, the shaft is open
      const d = T - tb + 0.05; const rr = H.rng(77);
      for (let n = 0; n < 9; n++) { const vx = (rr() - 0.5) * 220, vy = -120 - rr() * 140, x = sx + vx * d, y = top - 6 + vy * d + 260 * d * d; if (y > LH) continue; const w = 4 + rr.int(0, 5); rect(Math.round(x) - 1, Math.round(y) - 1, w + 2, w + 1, ink); rect(Math.round(x), Math.round(y), w, w - 1, CON); }
      puff(sx, top - 10, 30 + d * 40, H.clamp(d / 2.6)); puff(sx - 24, top - 4, 18 + d * 20, H.clamp(d / 2)); puff(sx + 26, top - 2, 16 + d * 22, H.clamp(d / 2.2));
    }
    if (on(wd(6, 'one'))) tag('BOMB 1', 135, 44, wd(6, 'one'), gold, 12);
    if (on(wd(6, 'cap'))) popText('CAP OFF', 135, 86, wd(6, 'cap'), white, 16);
    if (on(wd(6, 'shaft'))) tag('SHAFT OPEN', 135, top + 40, wd(6, 'shaft'), white, 8);
  };

  // S6 (CUT.shaft - CUT.tally): the shaft in section: bombs 2-5 fall down the same hole, one after another
  const DROP = () => [wd(7, 'two'), wd(7, 'five'), wd(7, 'same'), wd(7, 'one')];
  const sceneShaft = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) put(x, y, strata(x, y, 150));
    const sx = 135, x0 = sx - 16, x1 = sx + 16, hy = 372;
    for (let y = 30; y < hy; y++) { put(x0 - 1, y, ink); put(x1 + 1, y, ink); for (let x = x0; x <= x1; x++) dput(x, y, C('#1c1e26'), C('#24262f'), ((x - x0) / 32) * 0.6); }
    for (let y = 30; y < hy; y += 6) { put(x0, y, C('#30323c')); put(x1, y + 3, C('#30323c')); }
    // hall at the bottom
    rect(40, hy - 2, 190, 40, ink); for (let y = hy; y < hy + 36; y++) for (let x = 42; x < 228; x++) dput(x, y, C('#3a4252'), C('#303746'), (y - hy) / 36);
    for (let x = 50; x < 222; x += 8) { if (x > x0 - 4 && x < x1 + 2) continue; rect(x - 1, hy + 7, 7, 25, ink); rect(x, hy + 8, 5, 23, C('#8c94a0')); rect(x, hy + 8, 1, 23, C('#c0c6d0')); }
    const ds = DROP(); let n = 0;
    ds.forEach((t0, i) => { const k = (T - t0 + 0.1) / 0.42; if (k >= 0) n = i + 1; if (k < 0 || k > 1.0) return; const y = H.lerp(-30, hy - 20, k);
      for (let s = 1; s < 8; s++) { const yy = Math.round(y - 30 - s * 8); if (yy > 30) { put(sx - 6, yy, white); put(sx + 6, yy - 4, white); } }
      bomb(sx, Math.round(y), Math.PI / 2, 44); });
    ds.forEach((t0) => { const d = T - (t0 - 0.1 + 0.42); if (d > 0 && d < 1.2) puff(sx, hy + 10, 18 + d * 30, H.clamp(d / 1.2)); });
    win(24, 44, 222, 26); ctext(n ? 'BOMB ' + (n + 1) + ' OF 12' : 'SAME HOLE', 135, 53, n ? gold : white, ink, 8);
    if (on(wd(7, 'same'))) tag('SAME HOLE', 210, 100, wd(7, 'same'), white, 8);
    if (on(wd(7, 'faster'))) { popText('1,000', 64, 150, wd(7, 'faster'), gold, 16); if (on(wd(7, 'feet'))) ctext('FT/SEC', 64, 174, white, ink, 8, ink); }
  };

  // S7 (CUT.tally - CUT.debate): back to the cutaway: 6 bombs per shaft, 12 in all
  const sceneTally = () => {
    mountainScene({ caps: [false, false] });
    const ts = wd(8, 'six'), tsh = wd(8, 'shaft'), t12 = wd(8, 'twelve');
    SH.forEach((sx, i) => { const t0 = i ? tsh - 0.35 : ts - 0.1; for (let k = 0; k < 6; k++) { if (T < t0 + k * 0.07) continue; const x = sx + (i ? 24 : -24), y = 86 + k * 10; bomb(x, y, 0, 30); } if (T >= t0 + 0.42) popText('6', i ? 236 : 34, 100, t0 + 0.42, gold, 24); });
    if (on(t12)) { popText('= 12', 135, 40, t12, gold, 24); }
    if (on(t12)) { for (let x = HX0 - 3; x <= HX1 + 3; x++) if ((x + Math.floor(T * 8)) % 4 < 2) { put(x, HY - 4, gold); put(x, HY + HH + 3, gold); } }
  };

  // S8 (CUT.debate - CUT.end): night, dust over the ridge, the hall dark: how much survived? still debated
  const sceneDebate = () => {
    mountainScene({ night: true, caps: [false, false], hallDim: true });
    for (let n = 0; n < 5; n++) puff(40 + n * 48 + Math.sin(T * 0.8 + n) * 6, SY(40 + n * 48) - 10, 26, 0.35 + 0.1 * Math.sin(T + n));
    const b = Math.floor(T * 3) % 2; ctext('?', 135, HY + 10, b ? gold : white, ink, 24, ink);
    // damage gauge
    if (swin(40, 40, 190, 62, wd(9, 'how') - 0.1)) {
      ctext('DAMAGE', 135, 48, white, ink, 8);
      const gx = 135, gy = 96, R = 34; for (let a = Math.PI; a <= TAU; a += 0.02) { put(gx + Math.cos(a) * R, gy + Math.sin(a) * R, grey); put(gx + Math.cos(a) * (R - 1), gy + Math.sin(a) * (R - 1), grey); }
      text('LOW', 54, 88, white, ink, 8); text('TOTAL', 180, 88, white, ink, 8);
      const a = Math.PI * 1.5 + Math.sin(T * 2.6) * 1.15 + Math.sin(T * 7.1) * 0.12; line(gx, gy, gx + Math.cos(a) * (R - 5), gy + Math.sin(a) * (R - 5), gold, 2); disc(gx, gy, 3, white);
    }
    if (on(wd(9, 'debated'))) tag('STILL DEBATED', 135, 116, wd(9, 'debated'), gold, 12);
  };

  // S9 end (CUT.end - end): the opening cutaway again (loops to the hook); the ruler keeps going down: deep enough?
  const sceneEnd = () => {
    mountainScene({ caps: [false, false] });
    b2(Math.round(H.lerp(212, 160, pr(CUT.end, DURATION))), 92, 1.35);
    const td = wd(10, 'deep'), k = step(H.ease.inOut(pr(td - 0.2, td + 1.4)), 12);
    ruler(22, R0, Math.round(H.lerp(R0 + 190, LH - 70, k)), [[80, '80M', gold], ...(k >= 1 ? [[Math.round((LH - 70 - R0) / PXM), '??M', white]] : [])]);
    if (swin(30, 40, 210, 44, wd(10, 'is') - 0.1)) { ctext('IS ANY MOUNTAIN', 135, 48, white, ink, 8); if (on(td)) ctext('DEEP ENOUGH?', 135, 62, gold, ink, 12); }
    if (on(wd(10, 'that') + 0.3)) { const b = Math.floor(T * 3) % 2; ctext('COMMENT!', 135, 96, b ? gold : white, ink, 16, ink); }
  };

  const mosaic = (n) => { if (n <= 1) return; for (let by = 0; by < LH; by += n) for (let bx = 0; bx < LW; bx += n) { const sx = Math.min(LW - 1, bx + (n >> 1)), sy = Math.min(LH - 1, by + (n >> 1)), si = (sy * LW + sx) * 4; for (let y = by; y < Math.min(LH, by + n); y++) for (let x = bx; x < Math.min(LW, bx + n); x++) { const i = (y * LW + x) * 4; buf[i] = buf[si]; buf[i + 1] = buf[si + 1]; buf[i + 2] = buf[si + 2]; } } };
  const iris = (k, cx, cy) => { const R = Math.round(k * 300); for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) if ((x - cx) ** 2 + (y - cy) ** 2 > R * R) { const i = (y * LW + x) * 4; buf[i] = 22; buf[i + 1] = 20; buf[i + 2] = 28; } };
  const fadeBlack = (k) => { const s = step(k, 16); for (let i = 0; i < buf.length; i += 4) { buf[i] *= 1 - s; buf[i + 1] *= 1 - s; buf[i + 2] *= 1 - s; } };

  // ---------- captions: word-synced, Press Start 2P, warm yellow on the spoken word (outside the camera) ----------
  const CAPS = (() => { const out = []; PH.forEach((p) => { const ws = p.words, tx2 = p.text.replace(/[^A-Za-z0-9'\- ]/g, ' ').split(/\s+/).filter(Boolean);
      const n = Math.min(tx2.length, ws.length); let i = 0; while (i < n) { let len = 1; while (len < 3 && i + len < n && tx2.slice(i, i + len + 1).join(' ').length <= 15) len++; const grp = []; for (let j = 0; j < len; j++) grp.push([tx2[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  function captions(ctx, Wd, t) {
    if (t < 1.5) return; // the hook text owns the first 1.5 s
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.25); if (!c) return;
    const size = 56, y = 1265; ctx.save(); ctx.font = size + 'px "Press Start 2P"'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 34, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (Wd - 100) / total);
    const k = 0.85 + 0.15 * H.ease.back(H.clamp((t - c.s + 0.05) / 0.17));
    ctx.translate(Wd / 2, y); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const onw = t >= c.grp[i][1] - 0.04; const cur = onw && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.lineJoin = 'miter'; ctx.lineWidth = 16; ctx.strokeStyle = '#16141c'; ctx.strokeText(s, x, 0); ctx.fillStyle = '#16141c'; ctx.fillText(s, x + 6, 6); ctx.fillStyle = cur ? '#ffd84a' : '#ece6da'; ctx.globalAlpha = onw ? 1 : 0.55; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  const PUNCH = () => [wd(0, 'twelve'), wd(0, 'two'), wd(1, 'eighty'), wd(2, 'thirtythousandpound'), wd(2, 'sixty'), wd(3, 'not'), wd(6, 'blasted'), ...DROP(), wd(8, 'twelve'), wd(9, 'debated'), wd(10, 'deep')];
  function explainer(ctx, W, H_, t) {
    T = Math.floor(t * 12) / 12; // 12 fps game tick
    buf.fill(0);
    let cam = { z: 1, oy: 0 };
    if (T < CUT.bomb) { sceneHook(); cam = hookCam(); }
    else if (T < CUT.state) sceneBomb();
    else if (T < CUT.cap) sceneState();
    else if (T < CUT.shaft) sceneCap();
    else if (T < CUT.tally) { sceneShaft(); cam = { z: 1.02, oy: 0 }; }
    else if (T < CUT.debate) sceneTally();
    else if (T < CUT.end) { sceneDebate(); cam = { z: 1 + 0.06 * pr(CUT.debate, CUT.end), oy: 0.04 * pr(CUT.debate, CUT.end) }; }
    else sceneEnd();
    const near = (c, w = 0.25) => Math.abs(T - c) < w;
    if (near(CUT.bomb)) mosaic(Math.round(16 - Math.abs(T - CUT.bomb) / 0.25 * 15));
    if (near(CUT.state, 0.17)) iris(Math.abs(T - CUT.state) / 0.17, 135, 220);
    if (near(CUT.cap)) mosaic(Math.round(16 - Math.abs(T - CUT.cap) / 0.25 * 15));
    if (near(CUT.shaft, 0.17)) iris(Math.abs(T - CUT.shaft) / 0.17, 135, 230);
    if (near(CUT.tally)) mosaic(Math.round(16 - Math.abs(T - CUT.tally) / 0.25 * 15));
    if (near(CUT.debate, 0.17)) iris(Math.abs(T - CUT.debate) / 0.17, 135, 260);
    if (near(CUT.end)) mosaic(Math.round(16 - Math.abs(T - CUT.end) / 0.25 * 15));
    // a short white flash only on the cap blast
    { const f = wd(6, 'blasted'); if (T >= f - 0.05 && T < f + 0.08) for (let i = 0; i < buf.length; i += 4) { buf[i] = Math.min(255, buf[i] + 70); buf[i + 1] = Math.min(255, buf[i + 1] + 64); buf[i + 2] = Math.min(255, buf[i + 2] + 56); } }
    if (!explainer.lc) { explainer.lc = document.createElement('canvas'); explainer.lc.width = LW; explainer.lc.height = LH; }
    const lx = explainer.lc.getContext('2d');
    lx.putImageData(new ImageData(buf, LW, LH), 0, 0);
    // camera: slow drift + a punch-in on each key word (smooth time, not the game tick) + the scene's push
    let pz = 0; PUNCH().forEach((p) => { const d = t - p + 0.05; if (d > 0 && d < 0.5) pz = Math.max(pz, 0.045 * Math.sin(Math.min(1, d / 0.12) * Math.PI / 2) * (1 - d / 0.5)); });
    const z = (1.05 + 0.02 * Math.sin(t * 0.6) + pz) * cam.z, dx = Math.sin(t * 0.7) * 12, dy = Math.cos(t * 0.53) * 9 - cam.oy * H_;
    ctx.save(); ctx.fillStyle = '#16141c'; ctx.fillRect(0, 0, W, H_); ctx.imageSmoothingEnabled = false;
    ctx.translate(W / 2 + dx, H_ * 0.45 + dy); ctx.scale(z, z); ctx.drawImage(explainer.lc, -W / 2, -H_ * 0.45 - cam.oy * H_ * 0, W, H_); ctx.restore();
    captions(ctx, W, t);
  }

  // ================= SOUND: low SNES chip palette + foley, serious; cues on the same ticks as the picture =================
  function scoreSound(k) {
    const sq = (t, f, dur, gain, pan) => k.tone(t, { f, type: 'square', dur, gain, a: 0.001, hold: dur * 0.6, pan });
    const tri = (t, f, dur, gain, pan) => k.tone(t, { f, type: 'triangle', dur, gain, a: 0.002, hold: dur * 0.6, pan });
    const opn = (t0) => [0, 1, 2, 3].forEach((i) => k.withMinor(() => tri(t0 - 0.1 + i / 12, ['A4', 'C5', 'E5', 'A5'][i], 0.05, 0.08)));
    const mos = (c) => { for (let f = -3; f <= 3; f++) { const n = Math.round(16 - Math.abs(f / 12) / 0.25 * 15); if (n > 1) k.withMinor(() => sq(c + f / 12, 900 / Math.sqrt(n), 0.07, 0.03)); } };
    const fall = (t0, d, g = 0.5) => { k.play('whoosh', t0, { dur: d, gain: g, top: 1800 }); k.tone(t0, { f: [[0, 1400], [d, 260]], type: 'square', dur: d, gain: 0.025 }); };
    const jet = (t0, d) => k.noise(t0, { dur: d, color: 'brown', filter: 'lowpass', f: 420, gain: 0.07, a: 0.6 });
    // frame 0: low drone of the bomber + a falling-bomb whistle so the first second is not silent
    jet(0.0, 4.0); tri(0.02, 'A3', 0.4, 0.06); tri(0.3, 'E3', 0.5, 0.05);
    for (let n = 0; n < 6; n++) { const t0 = Math.max(0, -0.35 + n * 0.62); if (t0 < wd(1, 'irans') - 0.4) { k.withMinor(() => fall(t0, 0.6, 0.25)); k.play('thud', t0 + 0.6, { f: 70, gain: 0.25, minor: true }); } }
    k.play('coin', wd(0, 'twelve') - 0.05, { gain: 0.6 });
    k.play('select', wd(0, 'two') - 0.05, { gain: 0.5 });
    opn(wd(1, 'fordo')); k.play('typing', wd(1, 'plant'), { n: 8, rate: 0.05, gain: 0.4, minor: true });
    for (let i = 0; i < 8; i++) k.play('tick', wd(1, 'eighty') - 0.1 + i * 0.05, { gain: 0.45, minor: true });
    k.play('stamp', wd(1, 'eighty') + 0.35, { gain: 0.45 });
    mos(CUT.bomb); k.play('boot', CUT.bomb + 0.1, { gain: 0.2, minor: true });
    opn(wd(2, 'bunker'));
    k.play('coin', wd(2, 'thirtythousandpound') - 0.05, { gain: 0.6, f: 'E5' });
    k.play('swish', wd(2, 'punches') - 0.55, { dur: 0.45, gain: 0.4 });
    k.play('impact', wd(2, 'punches') - 0.1, { gain: 0.7 }); k.noise(wd(2, 'punches'), { dur: 1.2, color: 'brown', filter: 'lowpass', f: [[0, 900], [1.2, 120]], gain: 0.2 });
    k.play('stamp', wd(2, 'sixty') + 0.05, { gain: 0.4 });
    k.play('error', wd(3, 'not') - 0.05, { f: 'D4', gain: 0.45 });
    k.play('whoosh', CUT.state - 0.17, { dur: 0.34, gain: 0.35 });
    jet(CUT.state, CUT.cap - CUT.state - 0.3);
    k.play('paper', wd(4, 'june') - 0.1, { gain: 0.6 }); k.play('slap', wd(4, 'june') + 0.15, { gain: 0.4 });
    opn(wd(4, 'said')); k.play('typing', wd(4, 'said') + 0.1, { n: 14, rate: 0.04, gain: 0.35, minor: true });
    opn(wd(5, 'says')); k.play('typing', wd(5, 'says') + 0.1, { n: 14, rate: 0.04, gain: 0.35, minor: true });
    mos(CUT.cap);
    fall(wd(6, 'bomb') - 0.2, wd(6, 'blasted') - wd(6, 'bomb') + 0.15, 0.55);
    k.play('impact', wd(6, 'blasted') - 0.05, { gain: 0.9 }); k.noise(wd(6, 'blasted'), { dur: 1.8, color: 'pink', filter: 'lowpass', f: [[0, 1800], [1.8, 200]], gain: 0.16, verb: 0.3 });
    for (let i = 0; i < 6; i++) k.play('tock', wd(6, 'blasted') + 0.35 + i * 0.13, { f: 300 + i * 40, gain: 0.3, minor: true });
    opn(wd(6, 'one')); k.play('select', wd(6, 'shaft'), { gain: 0.4 });
    k.play('whoosh', CUT.shaft - 0.17, { dur: 0.34, gain: 0.35 });
    DROP().forEach((t0, i) => { fall(t0 - 0.1, 0.42, 0.5); k.play('thud', t0 + 0.32, { f: 60, gain: 0.6 }); k.play('blip', t0 - 0.1, { f: ['C5', 'D5', 'E5', 'G5'][i], gain: 0.4, minor: true }); });
    k.play('coin', wd(7, 'faster') - 0.05, { gain: 0.5 });
    mos(CUT.tally);
    for (let i = 0; i < 6; i++) { k.play('blip', wd(8, 'six') - 0.1 + i * 0.07, { f: 500 + i * 40, gain: 0.3, minor: true }); k.play('blip', wd(8, 'shaft') - 0.35 + i * 0.07, { f: 700 + i * 40, gain: 0.3, minor: true }); }
    k.play('success', wd(8, 'twelve') - 0.05, { f: 'A5', gain: 0.35 });
    k.play('whoosh', CUT.debate - 0.17, { dur: 0.34, gain: 0.3 });
    k.noise(CUT.debate, { dur: CUT.end - CUT.debate, color: 'pink', filter: 'lowpass', f: 500, gain: 0.04, a: 0.5 });
    opn(wd(9, 'how') - 0.1); for (let t = wd(9, 'how'); t < CUT.end - 0.2; t += 0.4) k.play('tick', t, { f: 2600, gain: 0.3, minor: true });
    k.play('stamp', wd(9, 'debated') + 0.05, { gain: 0.35 });
    mos(CUT.end); jet(CUT.end, DURATION - CUT.end);
    opn(wd(10, 'is') - 0.1); for (let i = 0; i < 12; i++) k.play('tick', wd(10, 'deep') - 0.2 + i * 0.12, { gain: 0.35, minor: true });
    k.play('success', wd(10, 'that') + 0.3, { f: 'E5', gain: 0.35 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W0; window.VIDEO_H = H0;
})();
