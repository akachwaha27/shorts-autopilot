// ================= 16-Bit Pixel Odyssey (moonlit grey-blue night palette), vertical 1080x1920: "The bin Laden raid's first minute" (Abbottabad, 2 May 2011) =================
// 270x480 hand-placed pixel buffer, scaled x4 nearest-neighbour, 12 fps game tick, Bayer dither, slate RPG windows.
// Serious tone: machines, walls, airflow, timers and text windows only; no people harmed on screen, no gore.
// Camera (drift + punch + scene push) is applied to the whole pixel frame; word-synced captions are drawn on top, outside the camera.
// Unattended run: no storyboard step (Ashu's Telegram Publish button is the gate).
(function () {
  const PH = [{"s":0.25,"e":3.43,"text":"The bin Laden raid nearly failed in 60 seconds.","words":[["the",0.25],["bin",0.5],["laden",0.75],["raid",1.17],["nearly",1.51],["failed",2.01],["in",2.51],["60",2.68],["seconds",2.84]]},{"s":3.89,"e":8.97,"text":"May 2011, Pakistan. Two stealth Black Hawks reach the compound.","words":[["may",3.89],["2011",4.19],["pakistan",4.59],["two",5.38],["stealth",5.68],["black",6.38],["hawks",6.88],["reach",7.37],["the",7.87],["compound",8.17]]},{"s":9.31,"e":11.99,"text":"The first tries to hover over the yard. And it sinks.","words":[["the",9.31],["first",9.5],["tries",9.83],["to",10.16],["hover",10.29],["over",10.62],["the",10.88],["yard",11.08],["and",11.34],["it",11.53],["sinks",11.67]]},{"s":12.75,"e":14.31,"text":"The culprit? A fence.","words":[["the",12.75],["culprit",13.04],["a",13.72],["fence",13.82]]},{"s":14.49,"e":17.12,"text":"The SEALs rehearsed on a full-size copy.","words":[["the",14.49],["seals",14.74],["rehearsed",15.15],["on",15.89],["a",16.05],["fullsize",16.13],["copy",16.79]]},{"s":17.31,"e":21.94,"text":"But the copy had a chain-link fence. The real yard had twelve-foot walls.","words":[["but",17.31],["the",17.56],["copy",17.8],["had",18.12],["a",18.37],["chainlink",18.45],["fence",19.18],["the",19.58],["real",19.83],["yard",20.15],["had",20.48],["twelvefoot",20.72],["walls",21.53]]},{"s":22.16,"e":25.47,"text":"The rotor wash bounced off them. Warmer air, less lift.","words":[["the",22.16],["rotor",22.39],["wash",22.77],["bounced",23.08],["off",23.62],["them",23.85],["warmer",24.16],["air",24.62],["less",24.85],["lift",25.16]]},{"s":25.59,"e":28.52,"text":"The pilot set it down hard. Nobody was hurt.","words":[["the",25.59],["pilot",25.85],["set",26.28],["it",26.54],["down",26.71],["hard",27.05],["nobody",27.4],["was",27.91],["hurt",28.17]]},{"s":29.33,"e":32.99,"text":"The raid went on. About forty minutes. Bin Laden was killed.","words":[["the",29.33],["raid",29.57],["went",29.88],["on",30.19],["about",30.34],["forty",30.73],["minutes",31.12],["bin",31.67],["laden",31.9],["was",32.29],["killed",32.52]]},{"s":33.28,"e":36.34,"text":"They blew up their own helicopter. The tail survived.","words":[["they",33.28],["blew",33.56],["up",33.85],["their",33.99],["own",34.35],["helicopter",34.56],["the",35.27],["tail",35.49],["survived",35.77]]},{"s":36.81,"e":40.05,"text":"Pakistan called it a violation of its sovereignty.","words":[["pakistan",36.81],["called",37.42],["it",37.89],["a",38.04],["violation",38.12],["of",38.81],["its",38.97],["sovereignty",39.2]]},{"s":40.34,"e":41.95,"text":"Would you have spotted the fence?","words":[["would",40.34],["you",40.64],["have",40.82],["spotted",41.06],["the",41.47],["fence",41.65]]}];
  const BEATS = PH.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const DURATION = PH[PH.length - 1].e + 1.0;
  const wd = (i, w, n = 0) => { const r = PH[i].words.filter((x) => x[0] === w)[n]; return r ? r[1] : PH[i].s; };
  const gapMid = (i) => (PH[i].e + PH[i + 1].s) / 2;
  const CUT = { fly: gapMid(0), hover: gapMid(1), why: gapMid(2), cmp: gapMid(3), wash: gapMid(5), land: gapMid(6), raid: gapMid(7), boom: gapMid(8), pak: gapMid(9), end: gapMid(10) };
  const LW = 270, LH = 480, W0 = 1080, H0 = 1920, SHIFT = 54;
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
  const bay = (x, y) => BAYER[(y & 3) * 4 + (x & 3)];
  const C = (h) => H.hex(h);
  // moonlit grey-blue palette: slate night, pale concrete, dusty earth, dim amber lamps; no neon
  const ink = C('#12141c'), white = C('#e8e4da'), gold = C('#dcb870'), grey = C('#98a0b0'), red = C('#c25a4c'), green = C('#86a878');
  const WB = ['#4a566c', '#414c62', '#384358', '#30394c', '#293142', '#222838'].map(C);
  const HB = { b: C('#4c5262'), l: C('#6e7688'), d: C('#343a4a'), w: C('#232a3a'), wl: C('#7d8aa0') };
  const WALL = C('#a49a88'), WALLl = C('#c0b6a2'), WALLd = C('#7a7264'), HOUSE = C('#8a8272'), HOUSEd = C('#6c6658');
  const EARTH = [C('#4a4034'), C('#43392f'), C('#3d342b')], DIRT = C('#6a5c4a'), dust = C('#a29684'), dustD = C('#7c7262');
  let T = 0;
  const buf = new Uint8ClampedArray(LW * LH * 4);
  const put = (x, y, c) => { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= LW || y >= LH) return; const i = (y * LW + x) * 4; buf[i] = c[0]; buf[i + 1] = c[1]; buf[i + 2] = c[2]; buf[i + 3] = 255; };
  const rect = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x + i, y + j, c); };
  const dput = (x, y, c1, c2, a) => put(x, y, a > bay(x, y) ? c2 : c1);
  const pr = (a, b) => H.clamp((T - a) / (b - a));
  const on = (t0) => T >= t0 - 0.1;
  const step = (v, n) => Math.floor(v * n) / n;
  const mixc = (a, b, k) => H.mix(a, b, k).map(Math.round);
  const TAU = Math.PI * 2;

  // ---------- raster primitives ----------
  const ell = (cx, cy, rx, ry, col) => { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry; if (dx * dx + dy * dy <= 1) put(x, y, col); } };
  const poly = (pts, col) => {
    const ys = pts.map((p) => p[1]), y0 = Math.floor(Math.min(...ys)), y1 = Math.ceil(Math.max(...ys));
    for (let y = y0; y <= y1; y++) {
      const xs = [], yy = y + 0.5;
      for (let i = 0; i < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length]; if ((ay <= yy && by > yy) || (by <= yy && ay > yy)) xs.push(ax + (yy - ay) / (by - ay) * (bx - ax)); }
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) put(x, y, col);
    }
  };
  const grow = (pts, d) => { const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length; return pts.map(([x, y]) => { const a = Math.atan2(y - cy, x - cx); return [x + Math.cos(a) * d, y + Math.sin(a) * d]; }); };
  const line = (x0, y0, x1, y1, col, w = 1) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)) + 1; for (let i = 0; i <= n; i++) { const x = H.lerp(x0, x1, i / n), y = H.lerp(y0, y1, i / n); if (w <= 1) put(x, y, col); else rect(Math.round(x - w / 2), Math.round(y - w / 2), w, w, col); } };
  const vsky = (c0, c1, y0, y1) => { c0 = C(c0); c1 = C(c1); for (let y = y0; y < y1; y++) { const f = (y - y0) / (y1 - y0) * 6, i = Math.min(5, Math.floor(f)); const a = mixc(c0, c1, i / 6), b = mixc(c0, c1, (i + 1) / 6); for (let x = 0; x < LW; x++) dput(x, y, a, b, H.smooth(0.55, 1, f - i)); } };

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
  const tag = (s, cx, y, t0, col = white, sz = 12) => { const w = mask(s, sz).w + 14, h = sz + 12, x = Math.round(Math.max(4, Math.min(LW - 4 - w, cx - w / 2))); if (!swin(x, y, w, h, t0)) return; text(s, x + 7, y + 6, col, ink, sz); };
  const popText = (s, cx, y, t0, col, sz = 24, sh = ink) => { if (!on(t0)) return; const k = T - t0 + 0.1, by = Math.round(k < 0.25 ? -Math.sin(k / 0.25 * Math.PI) * 8 : 0); ctext(s, cx, y + by, col, sh, sz, ink); };
  const typed = (s, x, y, t0, col = white, sz = 8) => { if (!on(t0)) return; const n = Math.min(s.length, Math.floor((T - t0 + 0.1) * 30)); if (n > 0) text(s.slice(0, n), x, y, col, ink, sz); };

  // ---------- world ----------
  const NZ = H.makeNoise(23);
  const rot = (cx, cy, a, s) => (u, v) => [cx + (u * Math.cos(a) - v * Math.sin(a)) * s, cy + (u * Math.sin(a) + v * Math.cos(a)) * s];
  // night sky with stars, a pale gibbous moon and two dark ridges (the hills around Abbottabad)
  const night = (y1 = 300, ridge = true, scroll = 0) => {
    vsky('#101522', '#34405a', 0, y1);
    const sr = H.rng(5); for (let i = 0; i < 70; i++) { const x = sr.int(0, LW), y = sr.int(0, y1 - 60); if (Math.floor(T * 3 + i) % 7) put(x, y, i % 6 ? grey : white); }
    const mx = 214 - scroll * 0.05, my = 70; for (let y = my - 13; y <= my + 13; y++) for (let x = Math.floor(mx) - 13; x <= mx + 13; x++) { const d = Math.hypot(x - mx, y - my); if (d < 12) put(x, y, Math.hypot(x - mx - 5, y - my + 2) < 10 && d > 9 ? C('#b8b4a8') : C('#d8d4c6')); else if (d < 13.5 && (x + y) % 2) put(x, y, C('#4a546a')); }
    if (!ridge) return;
    for (let x = 0; x < LW; x++) { const u = x + scroll * 0.3, h = y1 - 70 + NZ.n2(u * 0.02, 3) * 22 + NZ.n2(u * 0.07, 4) * 6; for (let y = Math.round(h); y < y1; y++) put(x, y, C('#262e40')); }
    for (let x = 0; x < LW; x++) { const u = x + scroll * 0.6, h = y1 - 34 + NZ.n2(u * 0.03, 7) * 14 + NZ.n2(u * 0.1, 8) * 4; for (let y = Math.round(h); y < y1; y++) put(x, y, C('#1c2232')); }
  };
  // earth below ground level (neutral fill under the burned captions)
  const earth = (gy) => { for (let y = gy; y < LH; y++) for (let x = 0; x < LW; x++) { const b = Math.floor((y + NZ.n2(x * 0.05, y * 0.03) * 6) / 14); put(x, y, ((x * 7 + y * 13) % 53 === 0) ? C('#2e2720') : EARTH[((b % 3) + 3) % 3]); } for (let x = 0; x < LW; x++) { put(x, gy, DIRT); put(x, gy + 1, DIRT); put(x, gy - 1, ink); } };

  // stealth Black Hawk, side view, nose to the right. s = scale (100 units long at s=1), a = pitch, ph = rotor phase
  const BODY = [[-12, -13], [20, -13], [31, -8], [46, 0], [43, 6], [27, 11], [-12, 11], [-19, 4], [-19, -8]];
  const BOOM = [[-18, -8], [-49, -5], [-51, -2], [-50, 1], [-18, 3]];
  const FIN = [[-43, -5], [-49, -23], [-56, -23], [-55, -2]];
  const STAB = [[-45, 0], [-36, 0], [-38, 3], [-52, 3]];
  const HUB = [[-4, -13], [8, -13], [5, -19], [-1, -19]];
  const GLASS = [[22, -11], [30, -7], [38, -2], [24, -2]];
  const heli = (cx, cy, s, a = 0, o = {}) => {
    const R = rot(cx, cy, a, s), P = (pts) => pts.map(([u, v]) => R(u, v));
    const body = P(BODY), boom = P(BOOM), fin = P(FIN), stab = P(STAB), hub = P(HUB);
    if (!o.noTail) { poly(grow(fin, 1.2), ink); poly(fin, HB.d); poly(grow(boom, 1.2), ink); poly(boom, HB.b); poly(grow(stab, 1), ink); poly(stab, HB.d);
      const tr = R(-52, -14); ell(tr[0], tr[1], 4.6 * s, 4.6 * s, ink); ell(tr[0], tr[1], 3.6 * s, 3.6 * s, HB.d); if (Math.floor(T * 12) % 2) { const q = R(-52, -17.5), q2 = R(-52, -10.5); line(q[0], q[1], q2[0], q2[1], HB.l); } }
    if (o.tailOnly) return;
    poly(grow(body, 1.3), ink); poly(body, HB.b);
    // faceted panels: dark belly, light chine along the top
    poly(P([[-19, 2], [-12, 11], [27, 11], [43, 6], [44, 3], [-18, 3]]), HB.d);
    const c1 = R(-17, -9), c2 = R(29, -9); line(c1[0], c1[1], c2[0], c2[1], HB.l);
    const d1 = R(-6, -10), d2 = R(-6, 8), d3 = R(12, 8), d4 = R(12, -10); [[d1, d2], [d2, d3], [d3, d4]].forEach(([p, q]) => line(p[0], p[1], q[0], q[1], HB.d));
    poly(grow(P(GLASS), 0.8), ink); poly(P(GLASS), HB.w); const g1 = R(25, -9), g2 = R(31, -5); line(g1[0], g1[1], g2[0], g2[1], HB.wl);
    poly(grow(hub, 1), ink); poly(hub, HB.d);
    // gear
    [[-6, 13], [26, 13]].forEach(([u, v]) => { const g = R(u, v); ell(g[0], g[1], 2.2 * s, 2.2 * s, ink); ell(g[0], g[1], 1.2 * s, 1.2 * s, HB.l); });
    // rotor disc: motion-blurred blades, a bright glint sweeping
    const m0 = R(-58, -20.5), m1 = R(58, -20.5), ph = (o.ph != null ? o.ph : T * 9) % 1;
    const n = Math.ceil(Math.hypot(m1[0] - m0[0], m1[1] - m0[1]));
    if (!o.stopped) for (let i = 0; i <= n; i++) { const f = i / n, x = H.lerp(m0[0], m1[0], f), y = H.lerp(m0[1], m1[1], f); const c = Math.abs(f - ph) < 0.06 || Math.abs(f - ((ph + 0.5) % 1)) < 0.06 ? white : ((i + Math.floor(T * 12)) % 3 ? grey : HB.l); put(x, y, c); if ((i + Math.floor(T * 12)) % 2) put(x, y + 1, HB.d); }
    else { const b0 = R(-40, -20), b1 = R(40, -20); line(b0[0], b0[1], b1[0], b1[1], HB.d, 2); }
    const ms = R(2, -19), mt = R(2, -21); line(ms[0], ms[1], mt[0], mt[1], ink, 2);
    if (o.light !== false && Math.floor(T * 2) % 2) { const l = R(-50, -23); put(l[0], l[1], red); }
  };
  // a solid wall section (x, top, w, ground) and chain-link fence (x0..x1, top, ground)
  const wall = (x, top, w, gy) => { rect(x - 1, top - 1, w + 2, gy - top + 1, ink); for (let y = top; y < gy; y++) for (let i = 0; i < w; i++) { const xx = x + i; put(xx, y, (y - top) % 6 === 5 ? WALLd : (i < 2 ? WALLl : WALL)); if (((y - top) / 6 | 0) % 2 ? (i === Math.floor(w / 2)) : false) put(xx, y, WALLd); } rect(x - 1, top - 2, w + 2, 2, WALLl); };
  const fence = (x0, x1, top, gy, col = grey) => { for (let y = top; y < gy; y++) for (let x = x0; x <= x1; x++) { const a = (x - x0 + y) % 6, b = (x - x0 - y + 600) % 6; if (a === 0 || b === 0) put(x, y, col); } for (let x = x0; x <= x1; x += 18) rect(x - 1, top - 3, 3, gy - top + 3, C('#6c7280')); line(x0, top, x1, top, C('#6c7280')); };
  const house = (x0, top, w, gy) => { rect(x0 - 1, top - 1, w + 2, gy - top + 1, ink); for (let y = top; y < gy; y++) for (let x = x0; x < x0 + w; x++) dput(x, y, HOUSE, HOUSEd, (y - top) / (gy - top) * 0.7);
    for (let f = 0; f < 3; f++) { const fy = top + 8 + f * Math.floor((gy - top) / 3); rect(x0, fy - 8, w, 2, HOUSEd); for (let x = x0 + 8; x < x0 + w - 10; x += 22) { rect(x, fy, 9, 11, ink); rect(x + 1, fy + 1, 7, 9, (f === 2 && x < x0 + 30 && Math.floor(T * 0.7) % 3 === 0) ? C('#8a7a52') : C('#2a3040')); } } rect(x0 - 3, top - 4, w + 6, 4, HOUSEd); };
  const puff = (cx, cy, r, k, seed = 1) => { const rr = H.rng(Math.round(cx * 7 + cy + seed * 101));
    for (let n = 0; n < 8; n++) { const a = rr() * TAU, d = rr() * r * 0.6, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.5 - k * r * 0.3, q = r * (0.35 + rr() * 0.35);
      for (let yy = Math.floor(y - q); yy <= y + q; yy++) for (let xx = Math.floor(x - q); xx <= x + q; xx++) { const dd = Math.hypot(xx - x, yy - y) / q; if (dd > 1) continue; if ((1 - k) * (1.15 - dd * 0.6) > bay(xx, yy)) put(xx, yy, dd > 0.6 ? dustD : dust); } } };
  const arrowDown = (x, y, col) => { const b = Math.floor(T * 6) % 2; poly([[x - 6, y - 9 + b], [x + 7, y - 9 + b], [x, y + b]], ink); poly([[x - 4, y - 8 + b], [x + 5, y - 8 + b], [x, y - 2 + b]], col); };
  const meter = (x, y, label, v, col) => { win(x, y, 96, 30); text(label, x + 7, y + 6, white, ink, 8); rect(x + 7, y + 17, 82, 7, ink); const n = Math.round(80 * H.clamp(v)); rect(x + 8, y + 18, n, 5, v < 0.4 ? red : col); for (let i = 8; i < 88; i += 8) put(x + i, y + 18, ink); };
  // airflow: particles leave the rotor, hit the ground, run to the walls, climb them and curl back into the rotor (solid walls)
  // or pass straight through the fence and away (chain-link). gx = ground y, wl/wr = wall inner faces, wt = wall top, rx/ry = rotor
  const airflow = (rx, ry, rw, gy, wl, wr, wt, through, seed = 3, n = 28) => {
    const rr = H.rng(seed);
    for (let i = 0; i < n; i++) { const side = i % 2 ? 1 : -1, x0 = rx + side * (6 + rr() * rw * 0.45), p = (T * 0.55 + rr()) % 1; let x, y;
      const wx = side > 0 ? wr : wl;
      if (p < 0.35) { const k = p / 0.35; x = x0 + side * k * 6; y = H.lerp(ry + 3, gy - 3, k); }
      else if (p < 0.6) { const k = (p - 0.35) / 0.25; x = H.lerp(x0 + side * 6, wx - side * 3, k); y = gy - 3 - Math.sin(k * Math.PI) * 2; }
      else if (through) { const k = (p - 0.6) / 0.4; x = wx + side * k * 60; y = gy - 4 - k * 10; }
      else if (p < 0.8) { const k = (p - 0.6) / 0.2; x = wx - side * 3; y = H.lerp(gy - 3, wt - 4, k); }
      else { const k = (p - 0.8) / 0.2, a = k * Math.PI * 0.9; x = wx - side * (3 + (1 - Math.cos(a)) * (Math.abs(wx - rx) - rw * 0.35) * 0.5); y = wt - 4 - Math.sin(a) * (wt - 4 - ry) * 0.9 - k * 4; }
      const c = through ? white : (p >= 0.6 ? gold : white);
      put(x, y, c); put(x - side, y - 1, c); if (i % 3 === 0) put(x - 2 * side, y - 2, mixc(c, ink, 0.4)); }
  };

  // ======================= SCENES =======================
  const GY = 296;                 // yard ground line (captions sit just below it, over plain earth)
  const WL = 34, WR = 236, WT = 252; // solid walls: inner faces and top (12 ft at this scale)
  const yard = (o = {}) => {
    night(GY, true);
    house(150, 150, 118, GY);
    earth(GY);
    wall(WL - 14, WT, 14, GY); wall(WR, WT, 14, GY);
    // yard dirt, a goat pen corner and a tiny lamp in the house: things move
    for (let x = WL; x < WR; x++) if ((x * 13) % 17 === 0) put(x, GY - 1, C('#5a5040'));
  };
  // S1 hook (0 - CUT.fly): finished frame from frame 0: a stealth Black Hawk sinking into a walled yard at night,
  // rotor blur, dust already rising; hook text IT STARTED / WITH A CRASH at full size.
  const sceneHook = () => {
    yard();
    const sink = 6 * Math.sin(T * 2.4) + 10 * pr(1.5, CUT.fly), cy = 196 + sink, a = -0.07 + 0.04 * Math.sin(T * 1.7);
    airflow(140, cy - 30, 150, GY, WL, WR, WT, false, 7, 26);
    puff(96, GY - 8, 22, (T * 0.4) % 1, 1); puff(190, GY - 6, 18, (T * 0.4 + 0.5) % 1, 2);
    heli(140, cy, 1.75, a);
    if (T < 1.5) { const wob = Math.round(Math.sin(T * 6)); ctext('IT STARTED', 135, 44 + wob, white, ink, 18, ink); ctext('WITH A CRASH', 135, 70 + wob, gold, ink, 18, ink); }
    if (on(wd(0, '60'))) { tag('60 SEC', 135, 50, wd(0, '60'), red, 16); }
  };
  // S2 (CUT.fly - CUT.hover): two helicopters fly low over the hills at night; MAY 2011, PAKISTAN; the compound ahead
  const sceneFly = () => {
    const sc = (T - CUT.fly) * 60;
    night(330, true, sc);
    for (let y = 330; y < LH; y++) for (let x = 0; x < LW; x++) { const u = x + sc * 1.2; const band = Math.floor((y - 330) / (6 + (y - 330) * 0.12)); dput(x, y, band % 2 ? C('#1c2620') : C('#222c24'), C('#283228'), ((u * 0.5 | 0) % 9 === 0) ? 0.8 : 0.1); }
    for (let x = 0; x < LW; x++) put(x, 329, C('#2c3a2e'));
    // compound comes into view on "compound"
    const tc = wd(1, 'compound'); if (on(tc - 0.6)) { const k = H.ease.out(pr(tc - 0.6, tc + 0.4)), cx = Math.round(H.lerp(330, 200, k));
      rect(cx - 40, 300, 80, 30, ink); rect(cx - 39, 301, 78, 29, WALLd); rect(cx - 39, 301, 78, 2, WALLl); rect(cx - 16, 272, 40, 30, ink); rect(cx - 15, 273, 38, 28, HOUSEd); for (let w = 0; w < 3; w++) rect(cx - 10 + w * 12, 280, 5, 6, C('#2a3040'));
      if (on(tc)) { const b = Math.floor(T * 6) % 2; for (let i = 0; i < 4; i++) { put(cx - 46 + i, 296, b ? gold : white); put(cx + 43 + i, 296, b ? gold : white); } tag('COMPOUND', cx - 10, 222, tc, gold, 8); } }
    const bob = (p) => Math.round(Math.sin(T * 2.2 + p) * 2);
    heli(96, 176 + bob(0), 1.15, 0.08);
    if (on(wd(1, 'two'))) heli(196, 214 + bob(1.3), 0.8, 0.08); else heli(330 - (T - CUT.fly) * 40, 214 + bob(1.3), 0.8, 0.08);
    // calendar + place window
    const tm = wd(1, 'may'); if (on(tm)) { const drop = Math.round((1 - H.ease.back(pr(tm - 0.1, tm + 0.25))) * -60);
      rect(20, 44 + drop, 92, 54, ink); rect(21, 45 + drop, 90, 52, white); rect(21, 45 + drop, 90, 14, red); ctext('MAY', 66, 48 + drop, white, ink, 8); ctext('2011', 66, 68 + drop, ink, null, 16); [44, 88].forEach((x) => rect(x - 2, 40 + drop, 4, 8, ink)); }
    if (on(wd(1, 'pakistan'))) tag('PAKISTAN', 190, 60, wd(1, 'pakistan'), gold, 12);
    if (on(wd(1, 'stealth'))) tag('STEALTH BLACK HAWKS', 135, 112, wd(1, 'stealth'), white, 8);
    if (on(wd(1, 'two'))) popText('x2', 238, 196, wd(1, 'two'), gold, 16);
  };
  // S3 (CUT.hover - CUT.why): the first helicopter tries to hover over the yard and sinks
  const sceneHover = () => {
    yard();
    const th = wd(2, 'hover'), ts = wd(2, 'sinks');
    const k = H.ease.in(pr(ts - 0.15, ts + 0.8)), cy = Math.round(H.lerp(170, 214, k) + Math.sin(T * 2.6) * 2), a = -0.05 + k * 0.06;
    airflow(140, cy - 30, 150, GY, WL, WR, WT, false, 9, 18);
    heli(140, cy, 1.7, a);
    meter(87, 44, 'LIFT', 1 - 0.75 * k, green);
    if (on(th)) tag('HOVER', 135, 88, th, white, 12);
    if (on(ts)) { [70, 140, 210].forEach((x) => arrowDown(x, 118, red)); popText('SINKING', 135, 96, ts, red, 16); }
  };
  // S3b (CUT.why - CUT.cmp): the culprit? a fence: a big chain-link panel fills the frame
  const sceneWhy = () => {
    night(GY, true); earth(GY);
    const tf = wd(3, 'fence');
    if (!on(tf)) { const b = Math.floor(T * 4) % 2; ctext('?', 135, 120 + b, gold, ink, 64, ink); tag('THE CULPRIT', 135, 60, wd(3, 'culprit'), white, 12); }
    else { const k = step(H.ease.out(pr(tf - 0.1, tf + 0.25)), 6); fence(24, 246, Math.round(H.lerp(GY, 96, k)), GY, white); popText('A FENCE', 135, 52, tf, gold, 20); }
  };
  // S4 (CUT.cmp - CUT.wash): split: PRACTICE copy with a chain-link fence (top) vs the REAL yard with 12-ft walls (bottom)
  const sceneCompare = () => {
    vsky('#101522', '#2e3a52', 0, LH);
    const sr = H.rng(8); for (let i = 0; i < 40; i++) { const x = sr.int(0, LW), y = sr.int(0, 300); if (Math.floor(T * 3 + i) % 6) put(x, y, grey); }
    const tse = wd(4, 'seals'), tcl = wd(5, 'chainlink'), tre = wd(5, 'real'), t12 = wd(5, 'twelvefoot');
    // top panel: the practice copy (sand, open fence)
    const g1 = 170; for (let y = g1; y < g1 + 14; y++) for (let x = 0; x < LW; x++) put(x, y, (x * 5 + y * 3) % 23 ? C('#7a6a50') : C('#6a5c44'));
    rect(0, g1 - 1, LW, 1, ink);
    rect(156, 104, 92, g1 - 104, ink); for (let y = 105; y < g1; y++) for (let x = 157; x < 247; x++) put(x, y, (x - 157) % 12 === 0 ? C('#8a7652') : C('#a08a62')); rect(154, 100, 96, 5, C('#7a6648'));
    const blink = on(tcl) && Math.floor(T * 6) % 2;
    fence(10, 46, 138, g1, blink ? gold : grey); fence(208, 260, 138, g1, blink ? gold : grey);
    heli(118, 118 + Math.round(Math.sin(T * 2.2) * 2), 0.95, -0.03);
    // bottom panel: the real yard (night, solid walls)
    const g2 = 300; rect(0, 186, LW, 2, ink); for (let y = 188; y < g2; y++) for (let x = 0; x < LW; x++) dput(x, y, C('#1a2030'), C('#242c40'), (y - 188) / 112);
    house(150, 214, 110, g2); for (let y = g2; y < LH; y++) for (let x = 0; x < LW; x++) put(x, y, EARTH[((y / 14) | 0) % 3]); rect(0, g2, LW, 2, DIRT);
    const wt2 = 262; wall(28, wt2, 12, g2); wall(236, wt2, 12, g2);
    heli(118, 236 + Math.round(Math.sin(T * 2.2 + 1) * 2), 0.95, -0.03);
    tag('PRACTICE COPY', 135, 42, tse, white, 8);
    if (on(wd(4, 'fullsize'))) tag('FULL SIZE', 84, 70, wd(4, 'fullsize'), gold, 8);
    if (on(tcl)) tag('CHAIN-LINK', 52, 146, tcl, gold, 8);
    if (on(tre)) tag('THE REAL YARD', 135, 194, tre, white, 8);
    if (on(t12)) { const k = step(pr(t12 - 0.1, t12 + 0.4), 6), y0 = g2, y1 = Math.round(H.lerp(g2, wt2, k)); rect(14, y1, 3, y0 - y1, ink); rect(15, y1, 1, y0 - y1, gold); rect(11, y1, 9, 2, gold); rect(11, y0 - 2, 9, 2, gold); if (k >= 1) popText('12 FT', 54, 244, t12 + 0.3, gold, 12);
      const b = Math.floor(T * 6) % 2; if (b) { line(27, wt2 - 3, 41, wt2 - 3, gold); line(235, wt2 - 3, 249, wt2 - 3, gold); } }
  };
  // S5 (CUT.wash - CUT.land): the rotor wash bounces off the walls and curls back into the rotor; warmer air, less lift
  const sceneWash = () => {
    yard();
    const tl = wd(6, 'less'), k = H.ease.inOut(pr(wd(6, 'warmer'), wd(6, 'lift') + 0.3)), cy = Math.round(176 + 18 * k + Math.sin(T * 3) * 2);
    airflow(140, cy - 32, 150, GY, WL, WR, WT, false, 11, 40);
    heli(140, cy, 1.6, -0.06 + 0.03 * Math.sin(T * 2));
    if (on(wd(6, 'bounced'))) { const b = Math.floor(T * 6) % 2; [[WL + 2, WT - 14], [WR - 10, WT - 14]].forEach(([x, y], i) => { poly(i ? [[x, y + 6], [x + 8, y], [x + 8, y + 12]] : [[x + 8, y + 6], [x, y], [x, y + 12]], b ? gold : white); }); tag('BOUNCES BACK', 135, 112, wd(6, 'bounced'), gold, 8); }
    if (on(wd(6, 'warmer'))) { win(18, 44, 70, 52); text('AIR', 30, 52, white, ink, 8); const tk = step(pr(wd(6, 'warmer') - 0.1, wd(6, 'warmer') + 0.6), 6); rect(70, 54, 7, 34, ink); rect(71, 55, 5, 32, C('#2a3040')); const hh = Math.round(10 + 20 * tk); rect(71, 87 - hh, 5, hh, red); ell(73.5, 89, 5, 5, ink); ell(73.5, 89, 4, 4, red); ctext('WARM', 44, 72, gold, ink, 8); }
    meter(150, 44, 'LIFT', 1 - 0.8 * pr(tl - 0.1, tl + 0.8), green);
  };
  // S6 (CUT.land - CUT.raid): the pilot sets it down hard in the yard; tail rests on the wall; nobody hurt
  const sceneLand = () => {
    yard();
    const th = wd(7, 'hard'), k = H.ease.in(pr(wd(7, 'down') - 0.3, th)), d = T - th;
    const shake = d > 0 && d < 0.5 ? Math.round(Math.sin(d * 60) * 3 * (1 - d / 0.5)) : 0;
    const cy = Math.round(H.lerp(196, GY - 26, k)) + (d > 0 && d < 0.3 ? -Math.round(Math.sin(d / 0.3 * Math.PI) * 4) : 0) + shake;
    const a = d > 0 ? 0.13 : H.lerp(-0.04, 0.1, k);
    if (d < 0.4) airflow(150, cy - 32, 150, GY, WL, WR, WT, false, 13, 22);
    heli(152 + shake, cy, 1.55, a, { ph: d > 0 ? (T * Math.max(1, 9 - d * 3)) % 1 : null });
    if (d > 0) { puff(112, GY - 8, 34 + d * 10, H.clamp(d / 2.5), 3); puff(196, GY - 6, 28 + d * 8, H.clamp(d / 2.2), 4); }
    if (on(th)) { popText('HARD LANDING', 135, 118, th, white, 12); }
    if (on(wd(7, 'nobody'))) tag('NOBODY HURT', 135, 144, wd(7, 'nobody'), green, 12);
  };
  // S7 (CUT.raid - CUT.boom): wider view: the downed helicopter in the yard, the backup helicopter overhead, a ~40 MIN clock, a factual window
  const sceneRaid = () => {
    night(GY, true);
    house(120, 120, 140, GY); earth(GY);
    wall(10, 236, 12, GY); wall(250, 236, 12, GY);
    heli(76, GY - 18, 0.9, 0.13, { stopped: true, light: false });
    heli(Math.round(H.lerp(300, 196, H.ease.out(pr(CUT.raid, CUT.raid + 1.5)))), 92 + Math.round(Math.sin(T * 2) * 2), 0.8, -0.02);
    // lamp windows flicker in the house
    for (let i = 0; i < 4; i++) if (Math.floor(T * 1.5 + i * 1.7) % 3 === 0) rect(130 + i * 30, 176, 7, 9, C('#8a7a52'));
    const ta = wd(8, 'about'), tk = wd(8, 'killed');
    if (swin(18, 140, 96, 46, ta - 0.1)) { const mins = Math.min(40, Math.floor(40 * pr(ta, wd(8, 'minutes') + 0.4))); ctext('RAID', 66, 148, white, ink, 8); ctext('~' + mins + ' MIN', 66, 164, gold, ink, 12); }
    if (on(tk)) { win(28, 44, 214, 34); typed('BIN LADEN KILLED', 40, 57, tk - 0.1, white, 12); }
  };
  // S8 (CUT.boom - CUT.pak): they destroy their own helicopter; the tail section survives on the wall
  const sceneBoom = () => {
    yard();
    const tb = wd(9, 'blew'), tt = wd(9, 'tail'), d = T - tb;
    if (d < 0) heli(150, GY - 26, 1.55, 0.13, { stopped: true, light: false });
    else { heli(150, GY - 26, 1.55, 0.13, { stopped: true, light: false, tailOnly: true });
      // scorched body outline + smoke
      const R = rot(150, GY - 26, 0.13, 1.55); poly(grow(BODY.map(([u, v]) => R(u, v * 0.55 + 4)), 1), ink); poly(BODY.map(([u, v]) => R(u, v * 0.55 + 4)), C('#2a2a2e'));
      for (let n = 0; n < 4; n++) puff(150 + n * 26, GY - 40 - n * 8, 22 + Math.min(d, 3) * 8, H.clamp(0.35 + ((T * 0.3 + n * 0.25) % 1) * 0.6), 5 + n);
      heli(150, GY - 26, 1.55, 0.13, { stopped: true, light: false, tailOnly: true }); }
    if (on(tb)) popText('DESTROYED', 135, 112, tb, white, 16);
    if (on(tt)) { const R = rot(150, GY - 26, 0.13, 1.55), p = R(-50, -12), b = Math.floor(T * 6) % 2; for (let a = 0; a < TAU; a += 0.05) put(p[0] + Math.cos(a) * 26, p[1] + Math.sin(a) * 26, b ? gold : white); tag('TAIL SURVIVED', 135, 144, tt, gold, 12); }
  };
  // S9 (CUT.pak - CUT.end): Pakistan's stated position, typed in a window over the town at dawn
  const scenePak = () => {
    vsky('#1a2236', '#7a6a6e', 0, 300);
    for (let x = 0; x < LW; x++) { const h = 196 + NZ.n2(x * 0.02, 13) * 22; for (let y = Math.round(h); y < 300; y++) put(x, y, C('#2c3446')); }
    // town rooftops
    const rr = H.rng(31); for (let x = 0; x < LW;) { const w = rr.int(14, 30), h = rr.int(18, 50); rect(x, 300 - h, w - 2, h, C('#20263a')); if (rr.chance(0.6)) rect(x + 4, 300 - h + 6, 3, 4, Math.floor(T * 0.8 + x) % 4 ? C('#8a7a52') : C('#3a4050')); x += w; }
    for (let y = 300; y < LH; y++) for (let x = 0; x < LW; x++) put(x, y, ((x >> 3) + (y >> 3)) & 1 ? C('#2e2c34') : C('#28262e'));
    // a lectern with a microphone and sound rings while the line is spoken
    const cx = 135, by = 300, tp = wd(10, 'pakistan');
    rect(cx - 44, by - 70, 89, 72, ink); rect(cx - 43, by - 69, 87, 70, C('#5a4a3c')); rect(cx - 43, by - 69, 87, 5, C('#7a6650')); rect(cx + 36, by - 64, 7, 64, C('#46382c'));
    rect(cx - 37, by - 50, 75, 18, ink); rect(cx - 36, by - 49, 73, 16, C('#2f384c')); ctext('PAKISTAN', cx + 1, by - 45, white, ink, 8);
    line(cx, by - 70, cx - 5, by - 92, ink, 2); ell(cx - 6, by - 96, 5, 5, ink); ell(cx - 6, by - 96, 4, 4, C('#54585e'));
    if (T >= tp - 0.1 && T < PH[10].e) for (let k = 0; k < 3; k++) { const r = 9 + ((T * 18 + k * 7) % 22); for (let a = -0.9; a < 0.9; a += 0.07) put(cx - 6 + Math.cos(a - Math.PI / 2) * r, by - 96 + Math.sin(a - Math.PI / 2) * r, mixc(white, C('#1c2232'), (r - 9) / 22)); }
    if (swin(20, 44, 230, 62, tp)) { text('PAKISTAN:', 32, 52, gold, ink, 8); typed('VIOLATION OF', 32, 68, wd(10, 'violation') - 0.1, white, 12); typed('SOVEREIGNTY', 32, 86, wd(10, 'sovereignty') - 0.1, white, 12); }
  };
  // S10 end (CUT.end - end): back to the opening yard (loops to the hook): would you have spotted the fence?
  const sceneEnd = () => {
    yard();
    const cy = 196 + Math.round(5 * Math.sin(T * 2.4)), a = -0.06 + 0.03 * Math.sin(T * 1.7);
    airflow(140, cy - 30, 150, GY, WL, WR, WT, false, 7, 26);
    heli(140, cy, 1.75, a);
    if (swin(30, 44, 210, 50, wd(11, 'would') - 0.1)) { ctext('WOULD YOU SPOT', 135, 52, white, ink, 8); if (on(wd(11, 'fence'))) ctext('THE FENCE?', 135, 68, gold, ink, 12); }
    if (on(wd(11, 'fence') + 0.25)) { const b = Math.floor(T * 3) % 2; ctext('COMMENT!', 135, 108, b ? gold : white, ink, 16, ink); }
  };

  const mosaic = (n) => { if (n <= 1) return; for (let by = 0; by < LH; by += n) for (let bx = 0; bx < LW; bx += n) { const sx = Math.min(LW - 1, bx + (n >> 1)), sy = Math.min(LH - 1, by + (n >> 1)), si = (sy * LW + sx) * 4; for (let y = by; y < Math.min(LH, by + n); y++) for (let x = bx; x < Math.min(LW, bx + n); x++) { const i = (y * LW + x) * 4; buf[i] = buf[si]; buf[i + 1] = buf[si + 1]; buf[i + 2] = buf[si + 2]; } } };
  const iris = (k, cx, cy) => { const R = Math.round(k * 300); for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) if ((x - cx) ** 2 + (y - cy) ** 2 > R * R) { const i = (y * LW + x) * 4; buf[i] = 18; buf[i + 1] = 20; buf[i + 2] = 28; } };

  // ---------- captions: word-synced, Press Start 2P, warm yellow on the spoken word (outside the camera) ----------
  const CAPS = (() => { const out = []; PH.forEach((p) => { const ws = p.words, tx2 = p.text.replace(/[^A-Za-z0-9'\- ]/g, ' ').split(/\s+/).filter(Boolean);
      const n = Math.min(tx2.length, ws.length); let i = 0; while (i < n) { let len = 1; while (len < 3 && i + len < n && tx2.slice(i, i + len + 1).join(' ').length <= 15) len++; const grp = []; for (let j = 0; j < len; j++) grp.push([tx2[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  function captions(ctx, Wd, t) {
    if (t < 1.5) return; // the hook text owns the first 1.5 s
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.25); if (!c) return;
    const size = 56, y = 1290; ctx.save(); ctx.font = size + 'px "Press Start 2P"'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 34, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (Wd - 100) / total);
    const k = 0.85 + 0.15 * H.ease.back(H.clamp((t - c.s + 0.05) / 0.17));
    ctx.translate(Wd / 2, y); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const onw = t >= c.grp[i][1] - 0.04; const cur = onw && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.lineJoin = 'miter'; ctx.lineWidth = 16; ctx.strokeStyle = '#12141c'; ctx.strokeText(s, x, 0); ctx.fillStyle = '#12141c'; ctx.fillText(s, x + 6, 6); ctx.fillStyle = cur ? '#ffd84a' : '#e8e4da'; ctx.globalAlpha = onw ? 1 : 0.55; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  const PUNCH = () => [wd(0, 'failed'), wd(0, '60'), wd(1, 'two'), wd(1, 'compound'), wd(2, 'sinks'), wd(3, 'fence'), wd(5, 'chainlink'), wd(5, 'twelvefoot'), wd(6, 'bounced'), wd(6, 'lift'), wd(7, 'hard'), wd(8, 'forty'), wd(9, 'blew'), wd(9, 'tail'), wd(10, 'sovereignty'), wd(11, 'fence')];
  function explainer(ctx, W, H_, t) {
    T = Math.floor(t * 12) / 12;
    buf.fill(0);
    let cam = { z: 1, oy: 0 };
    if (T < CUT.fly) { sceneHook(); cam = { z: 1 + 0.05 * H.ease.inOut(pr(0, CUT.fly)), oy: 0 }; }
    else if (T < CUT.hover) sceneFly();
    else if (T < CUT.why) { sceneHover(); cam = { z: 1 + 0.04 * pr(CUT.hover, CUT.why), oy: 0 }; }
    else if (T < CUT.cmp) sceneWhy();
    else if (T < CUT.wash) sceneCompare();
    else if (T < CUT.land) { sceneWash(); cam = { z: 1.02 + 0.03 * pr(CUT.wash, CUT.land), oy: 0 }; }
    else if (T < CUT.raid) { sceneLand(); cam = { z: 1.2, oy: 0.14 }; }
    else if (T < CUT.boom) sceneRaid();
    else if (T < CUT.pak) { sceneBoom(); cam = { z: 1.22 + 0.04 * pr(CUT.boom, CUT.pak), oy: 0.14 }; }
    else if (T < CUT.end) { scenePak(); cam = { z: 1 + 0.04 * pr(CUT.pak, CUT.end), oy: 0 }; }
    else sceneEnd();
    const near = (c, w = 0.25) => Math.abs(T - c) < w;
    if (near(CUT.fly)) mosaic(Math.round(16 - Math.abs(T - CUT.fly) / 0.25 * 15));
    if (near(CUT.hover, 0.17)) iris(Math.abs(T - CUT.hover) / 0.17, 140, 200);
    if (near(CUT.why, 0.17)) mosaic(Math.round(16 - Math.abs(T - CUT.why) / 0.17 * 15));
    if (near(CUT.cmp)) mosaic(Math.round(16 - Math.abs(T - CUT.cmp) / 0.25 * 15));
    if (near(CUT.wash, 0.17)) iris(Math.abs(T - CUT.wash) / 0.17, 135, 230);
    if (near(CUT.raid)) mosaic(Math.round(16 - Math.abs(T - CUT.raid) / 0.25 * 15));
    if (near(CUT.boom, 0.17)) iris(Math.abs(T - CUT.boom) / 0.17, 150, 260);
    if (near(CUT.pak)) mosaic(Math.round(16 - Math.abs(T - CUT.pak) / 0.25 * 15));
    if (near(CUT.end, 0.17)) iris(Math.abs(T - CUT.end) / 0.17, 140, 200);
    { const f = wd(9, 'blew'); if (T >= f - 0.05 && T < f + 0.08) for (let i = 0; i < buf.length; i += 4) { buf[i] = Math.min(255, buf[i] + 70); buf[i + 1] = Math.min(255, buf[i + 1] + 62); buf[i + 2] = Math.min(255, buf[i + 2] + 52); } }
    if (!explainer.lc) { explainer.lc = document.createElement('canvas'); explainer.lc.width = LW; explainer.lc.height = LH; }
    const lx = explainer.lc.getContext('2d');
    lx.putImageData(new ImageData(buf, LW, LH), 0, 0);
    let pz = 0; PUNCH().forEach((p) => { const d = t - p + 0.05; if (d > 0 && d < 0.5) pz = Math.max(pz, 0.045 * Math.sin(Math.min(1, d / 0.12) * Math.PI / 2) * (1 - d / 0.5)); });
    const z = (1.05 + 0.02 * Math.sin(t * 0.6) + pz) * cam.z, dx = Math.sin(t * 0.7) * 12, dy = Math.cos(t * 0.53) * 9 - cam.oy * H_;
    const top = 'rgb(' + buf[4] + ',' + buf[5] + ',' + buf[6] + ')';
    ctx.save(); ctx.fillStyle = top; ctx.fillRect(0, 0, W, H_); ctx.imageSmoothingEnabled = false;
    // SHIFT: the whole pixel frame sits 54 px (216 screen px) lower so the subject fills the middle and less plain earth shows under the captions
    ctx.translate(W / 2 + dx, H_ * 0.45 + dy); ctx.scale(z, z); ctx.fillRect(-W, -H_, 2 * W, H_ * 0.45 + SHIFT * 4 + 2); ctx.drawImage(explainer.lc, -W / 2, -H_ * 0.45 + SHIFT * 4, W, H_); ctx.restore();
    captions(ctx, W, t);
  }

  // ================= SOUND: low SNES chip palette + foley, serious; cues on the same ticks as the picture =================
  function scoreSound(k) {
    const sq = (t, f, dur, gain, pan) => k.tone(t, { f, type: 'square', dur, gain, a: 0.001, hold: dur * 0.6, pan });
    const tri = (t, f, dur, gain, pan) => k.tone(t, { f, type: 'triangle', dur, gain, a: 0.002, hold: dur * 0.6, pan });
    const opn = (t0) => [0, 1, 2, 3].forEach((i) => k.withMinor(() => tri(t0 - 0.1 + i / 12, ['A4', 'C5', 'E5', 'A5'][i], 0.05, 0.08)));
    const mos = (c) => { for (let f = -3; f <= 3; f++) { const n = Math.round(16 - Math.abs(f / 12) / 0.25 * 15); if (n > 1) k.withMinor(() => sq(c + f / 12, 900 / Math.sqrt(n), 0.07, 0.03)); } };
    const rotor = (t0, d, g = 0.08) => { k.noise(t0, { dur: d, color: 'brown', filter: 'lowpass', f: 380, gain: g, a: 0.05 }); for (let t = t0; t < t0 + d; t += 0.11) k.play('tock', t, { f: 90, gain: 0.12, minor: true }); };
    rotor(0, CUT.fly + 0.3, 0.1); tri(0.02, 'A2', 0.5, 0.06); tri(0.4, 'E3', 0.5, 0.05);
    k.play('error', wd(0, 'failed') - 0.05, { f: 'D4', gain: 0.35 });
    k.play('select', wd(0, '60') - 0.05, { gain: 0.5 });
    mos(CUT.fly); rotor(CUT.fly, CUT.hover - CUT.fly, 0.08);
    k.play('paper', wd(1, 'may') - 0.1, { gain: 0.55 }); k.play('slap', wd(1, 'may') + 0.15, { gain: 0.35 });
    opn(wd(1, 'pakistan')); k.play('coin', wd(1, 'two') - 0.05, { gain: 0.45 }); opn(wd(1, 'stealth'));
    k.play('stamp', wd(1, 'compound'), { gain: 0.4 });
    k.play('whoosh', CUT.hover - 0.17, { dur: 0.34, gain: 0.3 }); rotor(CUT.hover, CUT.why - CUT.hover, 0.1);
    opn(wd(2, 'hover'));
    k.tone(wd(2, 'sinks') - 0.1, { f: [[0, 700], [0.8, 180]], type: 'square', dur: 0.8, gain: 0.04 }); k.play('error', wd(2, 'sinks'), { f: 'C4', gain: 0.35 });
    mos(CUT.why); k.play('blip', wd(3, 'culprit') - 0.05, { f: 'E5', gain: 0.35 });
    k.play('impact', wd(3, 'fence') - 0.05, { gain: 0.5 }); for (let i = 0; i < 6; i++) k.play('tick', wd(3, 'fence') - 0.1 + i * 0.04, { gain: 0.35, minor: true });
    mos(CUT.cmp); opn(wd(4, 'seals')); k.play('select', wd(4, 'fullsize'), { gain: 0.35 });
    k.play('blip', wd(5, 'chainlink') - 0.05, { f: 'C5', gain: 0.4 }); k.play('blip', wd(5, 'chainlink') + 0.1, { f: 'G5', gain: 0.35 });
    opn(wd(5, 'real')); for (let i = 0; i < 6; i++) k.play('tick', wd(5, 'twelvefoot') - 0.1 + i * 0.06, { gain: 0.4, minor: true }); k.play('stamp', wd(5, 'walls'), { gain: 0.45 });
    k.play('whoosh', CUT.wash - 0.17, { dur: 0.34, gain: 0.3 }); rotor(CUT.wash, CUT.land - CUT.wash, 0.11);
    k.play('whoosh', wd(6, 'wash') - 0.1, { dur: 0.6, gain: 0.35, top: 900 }); k.play('swish', wd(6, 'bounced') - 0.05, { dur: 0.35, gain: 0.4 });
    for (let i = 0; i < 6; i++) k.play('blip', wd(6, 'warmer') - 0.1 + i * 0.08, { f: 400 + i * 60, gain: 0.25, minor: true });
    k.play('error', wd(6, 'lift'), { f: 'C4', gain: 0.4 });
    mos(CUT.land); rotor(CUT.land, wd(7, 'hard') - CUT.land, 0.12);
    k.tone(wd(7, 'down') - 0.3, { f: [[0, 600], [wd(7, 'hard') - wd(7, 'down') + 0.3, 140]], type: 'square', dur: wd(7, 'hard') - wd(7, 'down') + 0.3, gain: 0.04 });
    k.play('impact', wd(7, 'hard') - 0.05, { gain: 0.85 }); k.play('thud', wd(7, 'hard'), { f: 55, gain: 0.7 }); k.noise(wd(7, 'hard'), { dur: 1.6, color: 'pink', filter: 'lowpass', f: [[0, 1500], [1.6, 180]], gain: 0.15 });
    for (let i = 0; i < 5; i++) k.play('tock', wd(7, 'hard') + 0.3 + i * 0.12, { f: 260 + i * 30, gain: 0.25, minor: true });
    k.play('success', wd(7, 'nobody') - 0.05, { f: 'C5', gain: 0.3 });
    k.play('whoosh', CUT.raid - 0.25, { dur: 0.5, gain: 0.3 }); rotor(CUT.raid, CUT.boom - CUT.raid, 0.05);
    opn(wd(8, 'about') - 0.1); for (let i = 0; i < 10; i++) k.play('tick', wd(8, 'about') + i * 0.1, { f: 2400, gain: 0.3, minor: true });
    k.play('stamp', wd(8, 'forty') + 0.2, { gain: 0.4 }); opn(wd(8, 'killed') - 0.1); k.play('typing', wd(8, 'killed'), { n: 14, rate: 0.035, gain: 0.35, minor: true });
    k.play('whoosh', CUT.boom - 0.17, { dur: 0.34, gain: 0.3 });
    k.play('impact', wd(9, 'blew') - 0.05, { gain: 0.9 }); k.noise(wd(9, 'blew'), { dur: 2.2, color: 'brown', filter: 'lowpass', f: [[0, 1600], [2.2, 150]], gain: 0.22, verb: 0.3 });
    opn(wd(9, 'tail')); k.play('stamp', wd(9, 'survived'), { gain: 0.4 });
    mos(CUT.pak); k.noise(CUT.pak, { dur: CUT.end - CUT.pak, color: 'pink', filter: 'lowpass', f: 600, gain: 0.03, a: 0.4 });
    opn(wd(10, 'pakistan')); k.play('typing', wd(10, 'violation') - 0.1, { n: 12, rate: 0.035, gain: 0.35, minor: true }); k.play('typing', wd(10, 'sovereignty') - 0.1, { n: 11, rate: 0.035, gain: 0.35, minor: true });
    k.play('whoosh', CUT.end - 0.17, { dur: 0.34, gain: 0.3 }); rotor(CUT.end, DURATION - CUT.end, 0.08);
    opn(wd(11, 'would') - 0.1); k.play('success', wd(11, 'fence') + 0.25, { f: 'E5', gain: 0.35 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W0; window.VIDEO_H = H0;
})();
