// ================= 16-Bit Pixel Odyssey, vertical 1080x1920: "Why is there no green mammal?" (melanin-only fur, structural green in birds, nocturnal bottleneck, sloth algae, dichromat prey) =================
// 270x480 hand-placed pixel buffer, scaled x4 nearest-neighbour, 12 fps game tick, Bayer dither, RPG windows in jungle teal.
// Palette for this film: sunlit rainforest day (moss, fern, warm haze, bark brown), a grey-blue Cretaceous night; no neon, no glow lines.
// Camera (drift + punch) is applied to the whole pixel frame; word-synced captions are drawn on top, outside the camera.
// Unattended run: no storyboard step (Ashu's Telegram Publish button is the gate).
(function () {
  const PH = [{"s":0.25,"e":2.41,"text":"You'll never see a green mammal. Not one.","words":[["youll",0.25],["never",0.6],["see",0.95],["a",1.16],["green",1.23],["mammal",1.57],["not",1.99],["one",2.2]]},{"s":2.93,"e":4.77,"text":"Frogs go green. Parrots. Lizards.","words":[["frogs",2.93],["go",3.29],["green",3.43],["parrots",3.78],["lizards",4.28]]},{"s":4.86,"e":6.27,"text":"So why not a single monkey?","words":[["so",4.86],["why",4.99],["not",5.19],["a",5.39],["single",5.46],["monkey",5.86]]},{"s":6.95,"e":9.33,"text":"Fur only has one pigment: melanin.","words":[["fur",6.95],["only",7.21],["has",7.56],["one",7.83],["pigment",8.09],["melanin",8.71]]},{"s":9.78,"e":12.78,"text":"Black, brown, grey, ginger. That's the whole paint box.","words":[["black",9.78],["brown",10.15],["grey",10.51],["ginger",10.8],["thats",11.24],["the",11.61],["whole",11.83],["paint",12.19],["box",12.56]]},{"s":12.92,"e":13.76,"text":"Birds cheat.","words":[["birds",12.92],["cheat",13.34]]},{"s":13.97,"e":17.0,"text":"They put yellow pigment over feathers that scatter blue light.","words":[["they",13.97],["put",14.2],["yellow",14.38],["pigment",14.73],["over",15.14],["feathers",15.37],["that",15.84],["scatter",16.07],["blue",16.48],["light",16.71]]},{"s":17.57,"e":19.08,"text":"Yellow plus blue looks green.","words":[["yellow",17.57],["plus",17.95],["blue",18.2],["looks",18.45],["green",18.77]]},{"s":19.26,"e":21.02,"text":"Fur is too simple for that trick.","words":[["fur",19.26],["is",19.46],["too",19.6],["simple",19.8],["for",20.21],["that",20.41],["trick",20.68]]},{"s":21.38,"e":25.46,"text":"Early mammals hid from dinosaurs at night for a hundred million years,","words":[["early",21.38],["mammals",21.73],["hid",22.22],["from",22.43],["dinosaurs",22.71],["at",23.35],["night",23.49],["for",23.84],["a",24.05],["hundred",24.12],["million",24.61],["years",25.11]]},{"s":25.72,"e":27.56,"text":"where bright colours were pointless.","words":[["where",25.72],["bright",26.01],["colours",26.37],["were",26.79],["pointless",27.03]]},{"s":27.85,"e":28.82,"text":"What about sloths?","words":[["what",27.85],["about",28.11],["sloths",28.43]]},{"s":29.8,"e":31.82,"text":"That green is algae, growing in their hair.","words":[["that",29.8],["green",30.03],["is",30.33],["algae",30.45],["growing",30.75],["in",31.17],["their",31.29],["hair",31.58]]},{"s":32.18,"e":34.42,"text":"Honestly? Mammals don't even need green.","words":[["honestly",32.18],["mammals",32.74],["dont",33.23],["even",33.51],["need",33.79],["green",34.07]]},{"s":34.77,"e":36.99,"text":"To a deer, an orange tiger looks green.","words":[["to",34.77],["a",34.91],["deer",34.99],["an",35.28],["orange",35.43],["tiger",35.88],["looks",36.25],["green",36.62]]},{"s":37.83,"e":40.89,"text":"So can you name one green mammal? Sloths don't count.","words":[["so",37.83],["can",37.98],["you",38.21],["name",38.43],["one",38.73],["green",38.95],["mammal",39.32],["sloths",39.77],["dont",40.22],["count",40.51]]}];
  const BEATS = PH.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const DURATION = PH[PH.length - 1].e + 1.0;
  const wd = (i, w, n = 0) => { const r = PH[i].words.filter((x) => x[0] === w)[n]; if (!r) throw new Error('missing word ' + i + ' ' + w); return r[1]; };
  // scene cuts sit in the pauses between phrases
  const CUT = { party: 2.6, why: 4.75, hair: 6.5, box: 9.45, bird: 12.8, mix: 17.2, night: 21.15, sloth: 27.6, tiger: 31.9, end: 37.4 };
    const LW = 270, LH = 480, W0 = 1080, H0 = 1920;
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
  const bay = (x, y) => BAYER[(y & 3) * 4 + (x & 3)];
  const C = (h) => H.hex(h);
  const ink = C('#1a1020'), white = C('#fbf6ee'), gold = C('#ffd24a'), grey = C('#a8a8c8'), red = C('#e8423a'), green = C('#5ad070'), blue = C('#5aa8ec'), blueL = C('#b4e0ff');
  const WB = ['#2f6a4e', '#2a5e46', '#24523e', '#1e4636', '#183a2e', '#133026'].map(C);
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

  // ---------- palette for this film ----------
  const P = {
    sky0: '#f4e8bc', sky1: '#c4e2b2', far: C('#7fb07a'), far2: C('#6a9c68'), mid: C('#3f7a48'), mid2: C('#336a3e'), leaf: C('#2c5e36'), leaf2: C('#3f8a46'), leafL: C('#7cc05e'), leafD: C('#1f4a2a'),
    bark: C('#6a4a30'), barkD: C('#4a3220'), barkL: C('#8e6844'), vine: C('#4e7a34'), vineL: C('#78a448'),
    mk: C('#7a4a2a'), mkD: C('#55301c'), mkL: C('#a06a40'), tan: C('#e8bf90'), tanD: C('#c8946a'),
    fg: C('#5cb04a'), fgD: C('#3a8436'), fgL: C('#a6dc70'), belly: C('#f0e8a8'),
    pr: C('#3fa050'), prD: C('#2a7a3c'), prL: C('#7cd070'), prRed: C('#d8443a'), prBlue: C('#3c78c8'), beak: C('#e8dcc0'), beakD: C('#9a8e78'),
    lz: C('#5cc05a'), lzD: C('#3a9040'), dew: C('#e87a6a'),
    paint: C('#58b848'), paintD: C('#3a8a32'),
    blk: C('#26201e'), brn: C('#7a4a2a'), gry: C('#9a9490'), gin: C('#d8803a'), ginD: C('#a85a24'),
    wood: C('#a8784a'), woodD: C('#7a5432'), woodL: C('#c89a68'),
    kerat: C('#e8c890'), keratD: C('#c8a46a'), mel: C('#3a2418'), melL: C('#6a4430'),
    yel: C('#f0d040'), yelD: C('#c8a420'), blu: C('#4a8ae0'), bluD: C('#2c5aa8'), bluL: C('#a8d0ff'), grn: C('#4ab04a'), grnD: C('#2e7a34'),
    nsky: C('#2a3448'), nsky2: C('#3a465c'), moon: C('#e8e4d0'), soil: C('#4a3c34'), soilD: C('#3a2e28'), soilL: C('#5e4c40'), dino: C('#3c4a44'), dinoD: C('#2a3430'), dinoL: C('#56665c'), grassN: C('#33463a'),
    shrew: C('#8a6248'), shrewD: C('#5e4030'),
    sl: C('#9a8a70'), slD: C('#6e604c'), slL: C('#bcae92'), slG: C('#8aa070'), slFace: C('#e8dcc0'), algae: C('#5aa848'), algaeL: C('#9ad070'),
    tg: C('#e07a28'), tgD: C('#b0561a'), tgL: C('#f4a050'), tgW: C('#f6f0e0'), grass: C('#6a9a3a'), grassD: C('#4e7a2a'), grassL: C('#98c050'), dry: C('#c0b060'),
    deer: C('#a87a4e'), deerD: C('#7a5432'),
  };
  const TAU2 = Math.PI * 2;
  // thick outlined stroke through points: ink pass, then colour pass
  const tube = (pts, r, col, n = 2) => { [[ink, r + 1], [col, r]].forEach(([c, rr]) => { for (let i = 0; i + 1 < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], m = Math.ceil(Math.hypot(bx - ax, by - ay) / n) + 1; for (let k = 0; k <= m; k++) disc(H.lerp(ax, bx, k / m), H.lerp(ay, by, k / m), Array.isArray(rr) ? rr : rr, c); } }); };
  const bez = (a, b, c, n = 12) => { const o = []; for (let i = 0; i <= n; i++) { const u = i / n; o.push([(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * b[1] + u * u * c[1]]); } return o; };
  const eye = (x, y, r, look = 0, blink = false) => { x = Math.round(x); y = Math.round(y); if (blink) { line(x - r, y, x + r, y, ink, 2); return; } disc(x, y, r + 1, ink); disc(x, y, r, white); disc(x + look, y + 1, Math.max(1, r * 0.62), ink); put(x - r * 0.35 + look, y - r * 0.35, white); };
  const blinkAt = (ph) => ((T + ph) % 3.3) > 3.12;
  const pop = (t0, d = 0.25) => { if (T < t0 - 0.1) return 0.62; const k = H.clamp((T - t0 + 0.1) / d); return 0.62 + 0.38 * H.ease.back(k); };
  const drip = (x, y0, ph, col) => { const f = ((T * 1.4 + ph) % 1); const yy = Math.round(y0 + f * 30); ell(x, yy, 2.5, 3.5, ink); ell(x, yy, 1.5, 2.5, col); put(x, yy - 1, white); };
  const bubble = (cx, cy, s) => { ell(cx, cy, 15, 15, ink); ell(cx, cy, 14, 14, white); ctext(s, cx, cy - 8, ink, null, 16); };

  // ---------- backdrops ----------
  const jungle = (pan = 0) => {
    vsky(P.sky0, P.sky1, 0, 260);
    // sun haze rays (dithered diagonal bands)
    for (let y = 0; y < 260; y++) for (let x = 0; x < LW; x++) { const v = ((x + y * 0.55 + T * 4) % 70); if (v < 12 && 0.35 > bay(x, y)) put(x, y, C('#fbf2d0')); }
    // far canopy (parallax 0.3) and mid canopy (0.6)
    for (let x = 0; x < LW; x++) { const xx = x + pan * 0.3; const h = 150 + Math.sin(xx * 0.05) * 14 + Math.sin(xx * 0.13) * 8; for (let y = Math.round(h); y < 300; y++) dput(x, y, P.far, P.far2, (y - h) / 60); }
    for (let x = 0; x < LW; x++) { const xx = x + pan * 0.6; const h = 205 + Math.sin(xx * 0.07 + 1) * 16 + Math.sin(xx * 0.19) * 6; for (let y = Math.round(h); y < LH; y++) dput(x, y, P.mid, P.mid2, (y - h) / 50); }
    // tree trunks
    [[22, 18], [238, 22]].forEach(([x0, w], i) => { const x = Math.round(x0 - pan * (0.9 + i * 0.1)); rect(x - w / 2 - 1, 0, w + 2, LH, ink); rect(x - w / 2, 0, w, LH, P.bark); for (let y = 0; y < LH; y += 9) rect(x - w / 2 + 3 + ((y / 9) % 3) * 3, y, 2, 5, P.barkD); rect(x - w / 2 + 2, 0, 2, LH, P.barkL); });
    // floor of ferns
    for (let x = 0; x < LW; x++) { const h = 330 + Math.sin(x * 0.11 + pan * 0.02) * 6; for (let y = Math.round(h); y < LH; y++) dput(x, y, P.leaf, P.leafD, (y - h) / 90); }
    for (let k = 0; k < 14; k++) { const bx = (k * 23 + 7) % LW, sw = Math.sin(T * 1.6 + k) * 3; for (let j = 0; j < 9; j++) { const u = j / 8; line(bx, 345, bx - 16 + u * 32 + sw * u, 322 - Math.sin(u * Math.PI) * 18, k % 2 ? P.leaf2 : P.leafL, 2); } }
  };
  const vineAt = (x, y0, y1, sway = 0) => { const pts = []; for (let y = y0; y <= y1; y += 6) pts.push([x + Math.sin(y * 0.05 + T * 1.3) * 2 + sway * (y - y0) / (y1 - y0), y]); tube(pts, 1.5, P.vine); for (let i = 0; i < pts.length; i += 3) { ell(pts[i][0] + 4, pts[i][1], 4, 2, ink); ell(pts[i][0] + 4, pts[i][1], 3, 1.5, P.vineL); } return pts[pts.length - 1]; };

  // ---------- characters ----------
  // monkey: head centre (cx, cy), head radius s. o: { mood, look, armR:[x,y], armL:[x,y], paint:true }
  const monkey = (cx, cy, s, o = {}) => {
    const br = Math.sin(T * 2.2) * s * 0.03;
    const bx = cx, by = cy + s * 2.0 + br;
    // tail
    const sw = Math.sin(T * 1.7) * s * 0.4;
    tube(bez([bx + s * 0.6, by + s * 1.0], [bx + s * 2.6, by + s * 1.6], [bx + s * 2.0 + sw, by - s * 0.4], 14), Math.max(1.5, s * 0.16), P.mk);
    tube(bez([bx + s * 2.0 + sw, by - s * 0.4], [bx + s * 1.6 + sw, by - s * 1.1], [bx + s * 1.25 + sw * 0.6, by - s * 0.6], 8), Math.max(1.5, s * 0.14), P.mk);
    // legs
    const lg = Math.sin(T * 2.2) * s * 0.15;
    tube([[bx - s * 0.55, by + s * 0.9], [bx - s * 0.95, by + s * 1.6 + lg], [bx - s * 0.7, by + s * 2.3]], s * 0.26, P.mk);
    tube([[bx + s * 0.55, by + s * 0.9], [bx + s * 0.95, by + s * 1.6 - lg], [bx + s * 0.7, by + s * 2.3]], s * 0.26, P.mk);
    outE(bx - s * 0.7, by + s * 2.4, s * 0.36, s * 0.2, P.tanD); outE(bx + s * 0.7, by + s * 2.4, s * 0.36, s * 0.2, P.tanD);
    // body
    shapes([{ e: [bx, by, s * 1.0, s * 1.3], c: P.mk, d: P.mkD, l: 0.35 }], 1);
    ell(bx, by + s * 0.2, s * 0.6, s * 0.9, P.tan, P.tanD, 0.5);
    // arms
    const aL = o.armL || [cx - s * 1.6, cy - s * 1.6], aR = o.armR || [cx + s * 1.7, cy + s * 1.9];
    tube([[bx - s * 0.8, by - s * 0.8], [H.lerp(bx - s * 0.8, aL[0], 0.5) - s * 0.3, H.lerp(by - s * 0.8, aL[1], 0.5)], aL], s * 0.24, P.mk);
    tube([[bx + s * 0.8, by - s * 0.8], [H.lerp(bx + s * 0.8, aR[0], 0.5) + s * 0.3, H.lerp(by - s * 0.8, aR[1], 0.5)], aR], s * 0.24, P.mk);
    outE(aL[0], aL[1], s * 0.3, s * 0.28, P.tanD); outE(aR[0], aR[1], s * 0.3, s * 0.28, P.tanD);
    // head
    outE(cx - s * 1.0, cy - s * 0.05, s * 0.34, s * 0.38, P.tanD); outE(cx + s * 1.0, cy - s * 0.05, s * 0.34, s * 0.38, P.tanD);
    shapes([{ e: [cx, cy, s, s * 0.95], c: P.mk, d: P.mkD, l: 0.5 }], 1);
    ell(cx - s * 0.32, cy + s * 0.02, s * 0.42, s * 0.5, P.tan); ell(cx + s * 0.32, cy + s * 0.02, s * 0.42, s * 0.5, P.tan);
    ell(cx, cy + s * 0.48, s * 0.55, s * 0.38, P.tan, P.tanD, 0.55);
    ell(cx, cy - s * 0.62, s * 0.5, s * 0.22, P.mkL);
    const bl = blinkAt(o.ph || 0), mood = o.mood || 'ok';
    const er = Math.max(2, Math.round(s * 0.15));
    eye(cx - s * 0.32, cy + s * 0.0, er, o.look || 0, bl); eye(cx + s * 0.32, cy + s * 0.0, er, o.look || 0, bl);
    if (mood === 'sad' || mood === 'huh') { line(cx - s * 0.55, cy - s * 0.32, cx - s * 0.15, cy - s * 0.42, ink, 2); line(cx + s * 0.15, cy - s * 0.42, cx + s * 0.55, cy - s * 0.25, ink, 2); }
    put(cx - s * 0.08, cy + s * 0.38, ink); put(cx + s * 0.08, cy + s * 0.38, ink);
    const my = Math.round(cy + s * 0.62);
    if (mood === 'happy') { ell(cx, my, s * 0.2, s * 0.1, ink); ell(cx, my - 1, s * 0.16, s * 0.05, P.tanD); }
    else if (mood === 'sad') { line(cx - s * 0.18, my + 1, cx, my - 1, ink); line(cx, my - 1, cx + s * 0.18, my + 1, ink); }
    else if (mood === 'huh') { ell(cx + s * 0.06, my, s * 0.08, s * 0.1, ink); }
    else line(cx - s * 0.14, my, cx + s * 0.14, my, ink);
    // green paint that won't stick: a stripe on the arm, beads sliding off
    if (o.paint) {
      const k = o.paint;
      for (let i = 0; i < 4; i++) { const px = Math.round(bx - s * 0.2 + i * s * 0.16), py = Math.round(by - s * 0.5 + i * s * 0.12); ell(px, py, s * 0.18 + 1, s * 0.1 + 1, ink); ell(px, py, s * 0.18, s * 0.1, P.paint); }
      drip(bx - s * 0.1, by - s * 0.3, 0.0, P.paint); drip(bx + s * 0.3, by - s * 0.1, 0.45, P.paint); drip(bx + s * 0.05, by + s * 0.3, 0.75, P.paint);
      if (k > 1) for (let i = 0; i < 6; i++) { const x = bx - s * 0.9 + i * s * 0.36; put(x, by + s * 2.9 + (i % 2), P.paintD); put(x + 1, by + s * 2.9, P.paint); }
    }
  };
  const brush = (x, y, ang, wet = true) => { const dx = Math.cos(ang), dy = Math.sin(ang); tube([[x, y], [x + dx * 26, y + dy * 26]], 2, P.woodL); rect(Math.round(x + dx * 26) - 3, Math.round(y + dy * 26) - 3, 7, 7, ink); rect(Math.round(x + dx * 26) - 2, Math.round(y + dy * 26) - 2, 5, 5, P.gry); ell(x + dx * 33, y + dy * 33, 5, 5, ink); ell(x + dx * 33, y + dy * 33, 4, 4, wet ? P.paint : P.woodL); };
  const bucket = (x, y, s = 1) => { const w = 30 * s, h = 26 * s; poly([[x - w / 2 - 1, y - 1], [x + w / 2 + 1, y - 1], [x + w * 0.4 + 1, y + h + 1], [x - w * 0.4 - 1, y + h + 1]], ink); poly([[x - w / 2, y], [x + w / 2, y], [x + w * 0.4, y + h], [x - w * 0.4, y + h]], P.gry); ell(x, y, w / 2, 4 * s, ink); ell(x, y, w / 2 - 1, 3 * s, P.paint); rect(x - w * 0.3, y + h * 0.4, w * 0.6, h * 0.3, P.paint); ctext('G', x, y + h * 0.42, white, null, 8); };
  const frog = (cx, cy, s) => {
    const th = 1 + 0.08 * Math.max(0, Math.sin(T * 5));
    tube([[cx - s * 0.9, cy + s * 0.3], [cx - s * 1.5, cy + s * 0.7], [cx - s * 1.0, cy + s * 0.95]], s * 0.22, P.fg); tube([[cx + s * 0.9, cy + s * 0.3], [cx + s * 1.5, cy + s * 0.7], [cx + s * 1.0, cy + s * 0.95]], s * 0.22, P.fg);
    shapes([{ e: [cx, cy, s * 1.2, s * 0.8], c: P.fg, d: P.fgD, l: 0.35 }, { e: [cx - s * 0.55, cy - s * 0.62, s * 0.36, s * 0.34], c: P.fg }, { e: [cx + s * 0.55, cy - s * 0.62, s * 0.36, s * 0.34], c: P.fg }], 1);
    ell(cx, cy + s * 0.35, s * 0.62 * th, s * 0.32 * th, P.belly);
    const bl = blinkAt(1.1); eye(cx - s * 0.55, cy - s * 0.66, Math.max(2, s * 0.22), 0, bl); eye(cx + s * 0.55, cy - s * 0.66, Math.max(2, s * 0.22), 0, bl);
    line(cx - s * 0.55, cy + s * 0.05, cx + s * 0.55, cy + s * 0.05, ink); put(cx - s * 0.58, cy, ink); put(cx + s * 0.58, cy, ink);
    tube([[cx - s * 0.5, cy + s * 0.6], [cx - s * 0.55, cy + s * 0.95]], s * 0.14, P.fg); tube([[cx + s * 0.5, cy + s * 0.6], [cx + s * 0.55, cy + s * 0.95]], s * 0.14, P.fg);
  };
  const parrot = (cx, cy, s, o = {}) => { // head centre, standing on a perch at ~cy + 2.4s
    const sw = Math.sin(T * 2) * s * 0.1;
    poly([[cx - s * 0.3, cy + s * 1.8], [cx + s * 0.3, cy + s * 1.8], [cx + s * 0.2 + sw, cy + s * 3.6], [cx - s * 0.2 + sw, cy + s * 3.6]], ink);
    poly([[cx - s * 0.26, cy + s * 1.8], [cx + s * 0.26, cy + s * 1.8], [cx + s * 0.16 + sw, cy + s * 3.5], [cx - s * 0.16 + sw, cy + s * 3.5]], P.prD);
    shapes([{ e: [cx, cy + s * 1.15, s * 0.72, s * 1.05], c: P.pr, d: P.prD, l: 0.4 }], 1);
    shapes([{ e: [cx + s * 0.35, cy + s * 1.1, s * 0.42, s * 0.85], c: P.prD }], 1);
    ell(cx + s * 0.45, cy + s * 1.7, s * 0.25, s * 0.25, P.prBlue);
    shapes([{ e: [cx, cy, s * 0.62, s * 0.6], c: P.pr, d: P.prD, l: 0.5 }], 1);
    ell(cx - s * 0.05, cy - s * 0.42, s * 0.3, s * 0.14, P.prRed);
    poly([[cx - s * 0.42, cy - s * 0.05], [cx - s * 1.0, cy + s * 0.05], [cx - s * 0.95, cy + s * 0.45], [cx - s * 0.5, cy + s * 0.35]], ink);
    poly([[cx - s * 0.44, cy - s * 0.0], [cx - s * 0.94, cy + s * 0.08], [cx - s * 0.9, cy + s * 0.38], [cx - s * 0.5, cy + s * 0.3]], P.beak);
    line(cx - s * 0.9, cy + s * 0.2, cx - s * 0.55, cy + s * 0.22, P.beakD);
    const wink = o.wink && Math.floor(T * 3) % 3 === 0;
    disc(cx + s * 0.05, cy - s * 0.05, s * 0.24, white); eye(cx + s * 0.05, cy - s * 0.05, Math.max(2, s * 0.15), -1, blinkAt(0.6) || wink);
    tube([[cx - s * 0.25, cy + s * 2.1], [cx - s * 0.3, cy + s * 2.35]], 1.5, P.beakD); tube([[cx + s * 0.25, cy + s * 2.1], [cx + s * 0.3, cy + s * 2.35]], 1.5, P.beakD);
  };
  const lizard = (cx, cy, s, ang = -0.5) => {
    const ca = Math.cos(ang), sa = Math.sin(ang), R = (u, v) => [cx + u * ca - v * sa, cy + u * sa + v * ca];
    const wag = Math.sin(T * 3) * 0.25;
    const tail = []; for (let i = 0; i <= 12; i++) { const u = -s * 0.8 - i * s * 0.22; tail.push(R(u, Math.sin(i * 0.4 + T * 3) * s * 0.12 * i / 12 + wag * i)); }
    for (let i = 0; i < tail.length; i++) disc(tail[i][0], tail[i][1], Math.max(1, s * 0.22 * (1 - i / 13)) + 1, ink);
    for (let i = 0; i < tail.length; i++) disc(tail[i][0], tail[i][1], Math.max(0.6, s * 0.22 * (1 - i / 13)), P.lz);
    [[-0.4, 1], [0.5, 1], [-0.4, -1], [0.5, -1]].forEach(([u, sg], i) => { const a = R(u * s, sg * s * 0.25), b = R(u * s + s * 0.25, sg * s * 0.65 + Math.sin(T * 6 + i) * 1); tube([a, b], Math.max(1, s * 0.09), P.lzD); });
    const body = []; for (let i = 0; i <= 8; i++) body.push(R(-s * 0.8 + i * s * 0.2, 0));
    body.forEach(([x, y], i) => disc(x, y, s * (0.3 - Math.abs(i - 4) * 0.025) + 1, ink)); body.forEach(([x, y], i) => disc(x, y, s * (0.3 - Math.abs(i - 4) * 0.025), P.lz));
    const hd = R(s * 1.05, 0); ell(hd[0], hd[1], s * 0.42 + 1, s * 0.3 + 1, ink); ell(hd[0], hd[1], s * 0.42, s * 0.3, P.lz, P.lzD, 0.4);
    const ey = R(s * 1.1, -s * 0.12); eye(ey[0], ey[1], Math.max(2, s * 0.12), 1, blinkAt(2.2));
    if (Math.floor(T * 1.5) % 3 === 0) { const d = R(s * 0.85, s * 0.42); ell(d[0], d[1], s * 0.2 + 1, s * 0.16 + 1, ink); ell(d[0], d[1], s * 0.2, s * 0.16, P.dew); }
  };
  const sloth = (cx, cy, s, algaeK = 0) => { // face centre; hangs from a branch at cy - 2.1 s
    const sw = Math.sin(T * 0.9) * s * 0.15;
    const furC = mixc(P.sl, P.slG, algaeK), furD = mixc(P.slD, mixc(P.slD, P.algae, 0.4), algaeK);
    tube([[cx - s * 0.7, cy + s * 0.6], [cx - s * 1.3 + sw, cy - s * 0.8], [cx - s * 1.1 + sw, cy - s * 2.1]], s * 0.3, furC);
    tube([[cx + s * 0.7, cy + s * 0.6], [cx + s * 1.3 + sw, cy - s * 0.8], [cx + s * 1.1 + sw, cy - s * 2.1]], s * 0.3, furC);
    [-1, 1].forEach((sg) => { for (let i = 0; i < 3; i++) line(cx + sg * (1.1 * s) + sw + (i - 1) * 3, cy - s * 2.1, cx + sg * (1.1 * s) + sw + (i - 1) * 3 - sg * 2, cy - s * 2.45, P.beak, 2); });
    shapes([{ e: [cx, cy + s * 1.6, s * 1.05, s * 1.5], c: furC, d: furD, l: 0.3 }], 1);
    tube([[cx - s * 0.6, cy + s * 2.7], [cx - s * 0.9, cy + s * 3.4]], s * 0.26, furC); tube([[cx + s * 0.6, cy + s * 2.7], [cx + s * 0.9, cy + s * 3.4]], s * 0.26, furC);
    // shaggy fur strokes
    for (let i = 0; i < 18; i++) { const a = i / 18 * TAU2, x = cx + Math.cos(a) * s * 0.8, y = cy + s * 1.6 + Math.sin(a) * s * 1.2; line(x, y, x + Math.cos(a) * 3, y + Math.sin(a) * 4 + 2, furD); }
    if (algaeK > 0) for (let i = 0; i < 26; i++) { const r = H.rng(i * 7 + 3); const x = cx + (r() - 0.5) * s * 1.8, y = cy + s * 0.7 + r() * s * 2.0; if (r() < algaeK) { put(x, y, P.algae); put(x + 1, y, P.algaeL); } }
    shapes([{ e: [cx, cy, s * 0.95, s * 0.85], c: furC, d: furD, l: 0.5 }], 1);
    ell(cx, cy + s * 0.1, s * 0.72, s * 0.6, P.slFace);
    const bl = blinkAt(0.3);
    [-1, 1].forEach((sg) => { poly([[cx + sg * s * 0.15, cy - s * 0.15], [cx + sg * s * 0.7, cy - s * 0.05], [cx + sg * s * 0.75, cy + s * 0.25], [cx + sg * s * 0.2, cy + s * 0.12]], P.mkD); eye(cx + sg * s * 0.38, cy + s * 0.03, Math.max(2, s * 0.12), 0, bl); });
    ell(cx, cy + s * 0.32, s * 0.14, s * 0.09, ink);
    line(cx - s * 0.22, cy + s * 0.5, cx, cy + s * 0.58, ink); line(cx, cy + s * 0.58, cx + s * 0.22, cy + s * 0.5, ink);
  };
  // tiger, head-on crouch in grass; cols lets the deer view repaint it
  const tiger = (cx, cy, s) => {
    const br = Math.sin(T * 2.4) * s * 0.03;
    shapes([{ e: [cx, cy + s * 1.35 + br, s * 1.45, s * 0.85], c: P.tg, d: P.tgD, l: 0.3 }], 1);
    for (let i = -3; i <= 3; i++) { const x = cx + i * s * 0.38; line(x, cy + s * 0.75, x + s * 0.12, cy + s * 1.5, ink, 2); }
    [-1, 1].forEach((sg) => { const pw = Math.sin(T * 1.8 + sg) * s * 0.05; outE(cx + sg * s * 0.75, cy + s * 2.05 + pw, s * 0.42, s * 0.28, P.tgW); for (let i = -1; i <= 1; i++) line(cx + sg * s * 0.75 + i * s * 0.14, cy + s * 2.0 + pw, cx + sg * s * 0.75 + i * s * 0.14, cy + s * 2.25 + pw, ink); });
    [-1, 1].forEach((sg) => { outE(cx + sg * s * 0.78, cy - s * 0.78, s * 0.3, s * 0.3, P.tg); ell(cx + sg * s * 0.78, cy - s * 0.74, s * 0.16, s * 0.16, P.tgW); });
    shapes([{ e: [cx, cy, s * 1.08, s * 0.95], c: P.tg, d: P.tgD, l: 0.45 }], 1);
    [-1, 1].forEach((sg) => { ell(cx + sg * s * 0.55, cy + s * 0.45, s * 0.5, s * 0.38, P.tgW); for (let i = 0; i < 3; i++) line(cx + sg * s * (0.65 + i * 0.12), cy - s * (0.1 + i * 0.22), cx + sg * s * (1.0 + i * 0.02), cy - s * (0.05 + i * 0.2), ink, 2); });
    for (let i = -1; i <= 1; i++) line(cx + i * s * 0.18, cy - s * 0.88, cx + i * s * 0.12, cy - s * 0.5, ink, 2);
    const bl = blinkAt(1.7), look = Math.round(Math.sin(T * 0.8) * 1.2);
    [-1, 1].forEach((sg) => { const x = Math.round(cx + sg * s * 0.36), y = Math.round(cy - s * 0.12), r = Math.max(2, Math.round(s * 0.14)); if (bl) { line(x - r, y, x + r, y, ink, 2); return; } disc(x, y, r + 1, ink); disc(x, y, r, C('#e8c040')); rect(x - 1 + look, y - r + 1, 2, r * 2 - 1, ink); put(x - 1, y - 1, white); });
    poly([[cx - s * 0.16, cy + s * 0.22], [cx + s * 0.16, cy + s * 0.22], [cx, cy + s * 0.38]], C('#d87a7a')); line(cx, cy + s * 0.38, cx, cy + s * 0.5, ink); line(cx - s * 0.2, cy + s * 0.58, cx, cy + s * 0.5, ink); line(cx, cy + s * 0.5, cx + s * 0.2, cy + s * 0.58, ink);
  };
  const grassBlades = (y0, y1, seed, cols, sway = 1) => { const r = H.rng(seed); for (let k = 0; k < 90; k++) { const x = r() * LW, h = r.range(30, 70), c = cols[k % cols.length], b = Math.sin(T * 1.5 + x * 0.05) * 4 * sway; const y = r.range(y0, y1); line(x, y, x + b + r.range(-6, 6), y - h, ink, 2); line(x, y, x + b + r.range(-6, 6) * 0.9, y - h + 1, c); } };

  // ======================= SCENES =======================
  // S0 hook (0 - 2.6): finished monkey on a vine, painting its arm green; the paint drips straight off. Hook text from frame 0.
  const sceneHook = () => {
    jungle(T * 5);
    const vb = vineAt(92, 0, 70, 0);
    bucket(214, 286, 1.2);
    const swing = Math.sin(T * 1.6) * 4;
    const stroke = Math.sin(T * 7) * 6;
    monkey(126 + swing * 0.3, 150, 34, { mood: on(wd(0, 'one')) ? 'sad' : 'huh', armL: [vb[0], vb[1] + 4], armR: [176 + stroke * 0.3, 184 + stroke], paint: 2, look: 1 });
    brush(176 + stroke * 0.3, 184 + stroke, Math.PI * 1.15, true);
    if (T < 1.5) { win(28, 26, 214, 52); ctext('IMPOSSIBLE', 135, 33, gold, ink, 16); ctext('COLOUR?', 135, 55, white, ink, 16); }
    if (on(wd(0, 'green'))) tag('ERROR: GREEN', 135, 30, wd(0, 'green') + 0.25, C('#ff8a72'), 12);
  };
  // S1 party (2.6 - 4.75): the green crew, each popping to full size on its word
  const sceneParty = () => {
    jungle(40 + T * 5);
    // perch branch for the parrot
    rect(130, 156, 140, 9, ink); rect(130, 157, 140, 7, P.bark); rect(130, 157, 140, 2, P.barkL);
    const kp = pop(wd(1, 'parrots')); parrot(196, 156 - 50 * kp, 24 * kp, {});
    const kl = pop(wd(1, 'lizards')); lizard(64, 156, 36 * kl, -1.1);
    const kf = pop(wd(1, 'frogs')); frog(110, 280, 40 * kf);
    if (on(wd(1, 'frogs'))) tag('GREEN', 110, 196, wd(1, 'frogs'), C('#a6dc70'), 8);
    if (on(wd(1, 'parrots'))) tag('GREEN', 196, 36, wd(1, 'parrots'), C('#a6dc70'), 8);
    if (on(wd(1, 'lizards'))) tag('GREEN', 66, 36, wd(1, 'lizards'), C('#a6dc70'), 8);
  };
  // S2 (4.75 - 6.5): the monkey, alone and brown, surrounded by the green crew
  const sceneWhy = () => {
    jungle(80 + T * 5);
    frog(56, 300, 22); parrot(222, 96, 15, {}); rect(196, 132, 74, 6, ink); rect(196, 133, 74, 4, P.bark);
    const vb = vineAt(135, 0, 60, 0);
    monkey(135, 150, 36, { mood: 'sad', armL: [vb[0], vb[1] + 4], armR: [178, 120 + Math.sin(T * 5) * 6], look: -1 });
    if (on(wd(2, 'why'))) { const b = Math.round(Math.sin(T * 8) * 2); bubble(206, 56 + b, '?'); }
    if (on(wd(2, 'monkey'))) tag('0 GREEN', 76, 40, wd(2, 'monkey'), gold, 12);
  };
  // S3 (6.5 - 9.45): inside one hair: a keratin tube with melanin grains, the only paint it has
  const sceneHair = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, C('#dfe8d4'), C('#c8d6bc'), 0.3 + 0.25 * Math.sin(x * 0.04 + y * 0.03 + T));
    // microscope lens ring
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) { const d = Math.hypot(x - 135, (y - 190) * 0.62); if (d > 148) put(x, y, C('#2a3a30')); else if (d > 143) put(x, y, ink); }
    const drift = Math.sin(T * 0.8) * 3, ang = -0.18;
    const axis = (v) => [135 + Math.sin(ang) * v + drift, 190 + Math.cos(ang) * v];
    for (let v = -260; v <= 260; v += 2) { const [x, y] = axis(v); for (let u = -34; u <= 34; u++) { const xx = x + Math.cos(ang) * u, yy = y - Math.sin(ang) * u; const edge = Math.abs(u) > 31; const sc = ((v + Math.abs(u) * 0.7 + 400) % 22) < 2; if (Math.hypot(xx - 135, (yy - 190) * 0.62) > 142) continue; put(xx, yy, edge ? ink : sc ? P.keratD : (u > 14 ? P.keratD : P.kerat)); } }
    const n = Math.round(H.clamp((T - CUT.hair + 0.2) / 1.6) * 40);
    for (let i = 0; i < 40; i++) { const r = H.rng(i + 11); const v = r.range(-200, 200) + Math.sin(T * 1.2 + i) * 3, u = r.range(-22, 22); const [x, y] = axis(v); const xx = x + Math.cos(ang) * u, yy = y - Math.sin(ang) * u; if (Math.hypot(xx - 135, (yy - 190) * 0.62) > 138) continue; const big = i < n ? 1 : 0.45; ell(xx, yy, 4 * big + 1, 2.4 * big + 1, ink); ell(xx, yy, 4 * big, 2.4 * big, i % 3 ? P.mel : P.melL); }
    if (on(wd(3, 'one'))) popText('x1', 206, 80, wd(3, 'one'), gold, 24);
    if (on(wd(3, 'melanin'))) { tag('MELANIN', 135, 250, wd(3, 'melanin'), gold, 16); hand(196 + Math.round(Math.sin(T * 8) * 2), 222); }
    tag('ONE HAIR', 135, 32, CUT.hair, white, 8);
  };
  // S4 (9.45 - 12.8): the mammal paint box: four wells fill on their words, the green slot is locked
  const sceneBox = () => {
    jungle(120);
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) if (0.45 > bay(x, y)) put(x, y, C('#1e3a26'));
    const bx = 30, by = 70, bw = 210, bh = 236;
    rect(bx - 2, by - 2, bw + 4, bh + 4, ink); rect(bx, by, bw, bh, P.wood); for (let y = by; y < by + bh; y += 7) rect(bx, y, bw, 1, P.woodD); rect(bx, by, bw, 3, P.woodL);
    ctext('FUR PAINTS', 135, by + 8, white, ink, 12);
    const wells = [['BLACK', P.blk, wd(4, 'black')], ['BROWN', P.brn, wd(4, 'brown')], ['GREY', P.gry, wd(4, 'grey')], ['GINGER', P.gin, wd(4, 'ginger')], ['GREEN', P.paint, wd(4, 'whole')], ['BLUE', P.blu, wd(4, 'whole')]];
    wells.forEach(([nm, col, t0], i) => {
      const cx = bx + 55 + (i % 2) * 100, cy = by + 62 + Math.floor(i / 2) * 64;
      ell(cx, cy, 36, 22, ink); ell(cx, cy, 35, 21, P.woodD);
      const locked = i >= 4;
      if (!locked && on(t0)) { const k = pop(t0, 0.2); ell(cx, cy + 2, 30 * k, 17 * k, ink); ell(cx, cy + 2, 29 * k, 16 * k, col); ell(cx - 10, cy - 4, 6, 3, mixc(col, white, 0.4)); ctext(nm, cx, cy + 26, white, ink, 8); }
      if (locked) { ell(cx, cy + 2, 29, 16, mixc(col, P.woodD, 0.75)); if (on(t0)) { const sh = T < t0 + 0.4 ? Math.round(Math.sin(T * 60) * 2) : 0; rect(cx - 8 + sh, cy - 4, 16, 13, ink); rect(cx - 7 + sh, cy - 3, 14, 11, gold); rect(cx - 5 + sh, cy - 12, 10, 9, ink); rect(cx - 3 + sh, cy - 10, 6, 7, mixc(col, P.woodD, 0.75)); rect(cx - 1 + sh, cy + 1, 2, 4, ink); ctext('LOCKED', cx, cy + 26, C('#ff8a72'), ink, 8); } }
    });
    // brush hops to each well as it is named
    const ts = [wd(4, 'black'), wd(4, 'brown'), wd(4, 'grey'), wd(4, 'ginger')]; let j = 0; ts.forEach((t0, i) => { if (on(t0)) j = i; });
    const tx = bx + 55 + (j % 2) * 100 + 18, ty = by + 62 + Math.floor(j / 2) * 64 - 30 + Math.abs(Math.sin(T * 9)) * -6;
    brush(tx, ty, Math.PI * 0.62, false);
    if (on(wd(4, 'box'))) popText('THAT\'S IT', 135, 36, wd(4, 'box'), gold, 16);
  };
  // S5 (12.8 - 17.2): a parrot winks ("birds cheat"), then a feather cut open: yellow pigment over a blue-scattering layer
  const sceneBird = () => {
    if (T < wd(6, 'they') - 0.15) {
      jungle(160 + T * 4);
      rect(60, 300, 210, 10, ink); rect(60, 301, 210, 8, P.bark); rect(60, 301, 210, 2, P.barkL);
      parrot(150, 144, 46, { wink: true });
      tag('CHEAT CODE', 135, 34, wd(5, 'cheat'), gold, 12);
      return;
    }
    // feather cross-section
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, C('#24344a'), C('#2c3e56'), 0.3 + 0.2 * Math.sin(y * 0.05 + T));
    const y0 = 120, y1 = 300;
    // blue scattering layer (spongy keratin): cells with sparkle
    rect(18, 210, 234, 92, ink);
    for (let y = 211; y < 301; y++) for (let x = 19; x < 251; x++) { const cx = Math.round(x / 12) * 12, cy = Math.round(y / 12) * 12, d = Math.hypot(x - cx, y - cy); put(x, y, d < 4 ? P.bluD : d < 5 ? ink : P.blu); }
    ctext('BLUE LAYER', 135, 280, white, ink, 8);
    // yellow pigment layer slides in on "yellow"
    const ky = H.ease.out(H.clamp((T - wd(6, 'yellow') + 0.1) / 0.35));
    if (ky > 0) { const yy = Math.round(H.lerp(-60, y0 + 30, ky)); rect(18, yy - 1, 234, 62, ink); for (let y = yy; y < yy + 60; y++) for (let x = 19; x < 251; x++) dput(x, y, P.yel, P.yelD, 0.15 + 0.15 * Math.sin(x * 0.2)); ctext('YELLOW PIGMENT', 135, yy + 24, ink, null, 8); }
    // light: white ray in, blue bounces back out on "scatter"
    if (on(wd(6, 'scatter'))) { const f = (T * 2) % 1; for (let i = 0; i < 3; i++) { const x = 60 + i * 70; line(x - 30, 20, x, 240, white, 2); const k = H.clamp((T - wd(6, 'scatter') + 0.1) / 0.3); line(x, 240, x + 30 * k, 240 - 220 * k, P.bluL, 2); const px = x + 30 * ((f + i / 3) % 1), py = 240 - 220 * ((f + i / 3) % 1); if (on(wd(6, 'blue'))) disc(px, py, 3, P.bluL); } }
    tag('INSIDE A FEATHER', 135, 34, wd(6, 'they'), white, 8);
  };
  // S6 (17.2 - 21.15): YELLOW + BLUE = GREEN, then a mammal hair tries the trick and fails
  const sceneMix = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, C('#24344a'), C('#2c3e56'), 0.3 + 0.2 * Math.sin(y * 0.05 + T));
    const blk = (cx, cy, col, dcol, t0, label) => { const k = pop(t0, 0.2); const w = Math.round(44 * k); rect(cx - w - 1, cy - w - 1, 2 * w + 2, 2 * w + 2, ink); rect(cx - w, cy - w, 2 * w, 2 * w, col); rect(cx - w, cy + w - 6, 2 * w, 6, dcol); rect(cx - w, cy - w, 2 * w, 3, mixc(col, white, 0.4)); if (on(t0)) ctext(label, cx, cy - 4, ink, null, 8); };
    const fur = on(wd(8, 'fur'));
    if (!fur) {
      const merge = H.ease.inOut(H.clamp((T - wd(7, 'looks') + 0.1) / 0.3));
      blk(H.lerp(70, 135, merge), 130, P.yel, P.yelD, wd(7, 'yellow'), merge > 0.9 ? '' : 'YELLOW');
      blk(H.lerp(200, 135, merge), 130, P.blu, P.bluD, wd(7, 'blue'), merge > 0.9 ? '' : 'BLUE');
      if (on(wd(7, 'plus')) && merge < 0.5) ctext('+', 135, 122, white, ink, 16);
      if (on(wd(7, 'green'))) { blk(135, 130, P.grn, P.grnD, wd(7, 'green'), 'GREEN'); sparkle(90, 90, 0); sparkle(182, 168, 2); }
      parrot(135, 214, 28, {});
    } else {
      // the hair tube: melanin grains only, light goes in and gets swallowed
      rect(60, 70, 150, 230, ink); for (let y = 71; y < 299; y++) for (let x = 61; x < 209; x++) put(x, y, ((y + x * 0.3) % 20) < 2 ? P.keratD : P.kerat);
      for (let i = 0; i < 16; i++) { const r = H.rng(i + 40); const x = r.range(76, 194), y = r.range(90, 280) + Math.sin(T * 1.4 + i) * 2; ell(x, y, 6, 3.5, ink); ell(x, y, 5, 2.5, P.mel); }
      const k = H.clamp((T - wd(8, 'simple') + 0.1) / 0.4); line(20, 30, H.lerp(20, 120, k), H.lerp(30, 170, k), P.bluL, 2);
      if (on(wd(8, 'trick'))) { const sh = T < wd(8, 'trick') + 0.4 ? Math.round(Math.sin(T * 70) * 2) : 0; line(80 + sh, 120, 190 + sh, 250, C('#e8423a'), 6); line(190 + sh, 120, 80 + sh, 250, C('#e8423a'), 6); }
      tag('MAMMAL HAIR', 135, 34, wd(8, 'fur'), white, 12);
    }
  };
  // S7 (21.15 - 27.6): Cretaceous night: a dinosaur stomps overhead, a tiny brown mammal hides in its burrow; bright colours get drained
  const sceneNight = () => {
    vsky('#26304a', '#3e4a62', 0, 210);
    disc(214, 60, 16, ink); disc(214, 60, 15, P.moon); disc(208, 56, 3, C('#c8c4b0')); disc(220, 66, 4, C('#c8c4b0'));
    for (let i = 0; i < 18; i++) { const r = H.rng(i + 90); const x = r() * LW, y = r() * 150; if ((Math.floor(T * 3 + i) % 5)) put(x, y, C('#d8dce8')); }
    // fern silhouettes
    for (let k = 0; k < 8; k++) { const bx = k * 38 + 10; for (let j = 0; j < 7; j++) { const u = j / 6; line(bx, 200, bx - 18 + u * 36 + Math.sin(T + k) * 2, 170 - Math.sin(u * Math.PI) * 16, P.grassN, 2); } }
    // dinosaur walking left to right above: legs, belly and tail
    const dx = H.lerp(-150, 360, (T - CUT.night) / (CUT.sloth - CUT.night));
    const step = Math.sin(T * 3.2);
    shapes([{ e: [dx, 96, 100, 46], c: P.dino, d: P.dinoD, l: 0.2 }], 1);
    poly([[dx - 90, 80], [dx - 220, 120], [dx - 90, 120]], ink); poly([[dx - 88, 84], [dx - 212, 118], [dx - 92, 116]], P.dino);
    [[-30, step], [40, -step]].forEach(([ox, ph]) => { const lift = Math.max(0, ph) * 14; tube([[dx + ox, 120], [dx + ox + ph * 10, 160], [dx + ox + ph * 16, 196 - lift]], 13, P.dinoL); rect(dx + ox + ph * 16 - 18, 196 - lift - 4, 34, 10, ink); rect(dx + ox + ph * 16 - 17, 196 - lift - 3, 32, 8, P.dinoD); });
    for (let i = 0; i < 6; i++) disc(dx - 60 + i * 24, 60 + Math.sin(i) * 4, 3, P.dinoL);
    // ground + burrow
    for (let y = 200; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, P.soil, P.soilD, 0.3 + ((x * 7 + y * 13) % 17) / 40);
    rect(0, 198, LW, 3, C('#2a3828'));
    const shake = (Math.abs(step) > 0.95) ? Math.round(Math.sin(T * 50)) : 0;
    ell(135 + shake, 262, 70, 34, ink); ell(135 + shake, 262, 68, 32, C('#2a201c'));
    tube([[95, 240], [80, 215], [70, 200]], 7, C('#2a201c'));
    // the little mammal: brown shrew, curled, nose twitching, eyes wide on each stomp
    const sx = 140 + shake, sy = 270, tw = Math.sin(T * 14) * 1;
    tube(bez([sx + 26, sy + 6], [sx + 46, sy + 2], [sx + 40, sy - 14], 8), 1.5, P.shrewD);
    shapes([{ e: [sx, sy, 30, 18], c: P.shrew, d: P.shrewD, l: 0.3 }, { e: [sx - 26, sy - 6, 15, 12], c: P.shrew, d: P.shrewD, l: 0.4 }], 1);
    poly([[sx - 36, sy - 8], [sx - 50 + tw, sy - 3], [sx - 36, sy + 1]], P.shrew); disc(sx - 50 + tw, sy - 3, 2, ink);
    ell(sx - 20, sy - 17, 5, 5, ink); ell(sx - 20, sy - 17, 4, 4, C('#c89a80'));
    eye(sx - 30, sy - 9, 3, -1, blinkAt(0.9) && Math.abs(step) < 0.9);
    // counter: 100 million years
    if (on(wd(9, 'hundred'))) { const k = H.clamp((T - wd(9, 'hundred') + 0.1) / 1.0); const n = Math.round(k * 100); tag(n + ' MILLION YRS', 135, 26, wd(9, 'hundred'), gold, 12); }
    else tag('DINOSAUR TIMES', 135, 26, wd(9, 'early'), white, 12);
    // bright colours drain to grey on "pointless"
    const sw = [C('#e85a8a'), C('#4ab0e8'), C('#f0d040'), C('#5ac85a')], kd = H.clamp((T - wd(10, 'bright') + 0.1) / 0.3), kg = H.clamp((T - wd(10, 'pointless') + 0.1) / 0.4);
    if (kd > 0) sw.forEach((c, i) => { const x = 54 + i * 54, y = 318; rect(x - 15, y - 15, 30, 30, ink); rect(x - 14, y - 14, 28, 28, mixc(c, C('#5a5a5a'), kg)); });
  };
  // S8 (27.6 - 31.9): a sloth hangs; zoom ring on its hair shows algae growing in the grooves
  const sceneSloth = () => {
    jungle(220 + T * 3);
    rect(0, 58, LW, 12, ink); rect(0, 59, LW, 10, P.bark); rect(0, 59, LW, 3, P.barkL);
    const ka = H.clamp((T - wd(12, 'green') + 0.1) / 1.2);
    sloth(116, 132, 34, 0.35 + 0.65 * ka);
    if (on(wd(11, 'sloths'))) bubble(214, 104 + Math.round(Math.sin(T * 7) * 2), '?');
    if (on(wd(12, 'algae'))) {
      // magnifier on the arm
      const mx = 200, my = 230, R = 44, kg = H.clamp((T - wd(12, 'growing') + 0.1) / 1.0);
      disc(mx, my, R + 3, ink); disc(mx, my, R + 1, P.gry); disc(mx, my, R, P.slL);
      for (let i = -3; i <= 3; i++) { const x0 = mx + i * 12; for (let y = my - R; y <= my + R; y++) { const xx = x0 + Math.sin(y * 0.15) * 2; if (Math.hypot(xx - mx, y - my) < R - 1) { put(xx, y, P.slD); put(xx + 1, y, P.slD); } } }
      for (let i = 0; i < 30; i++) { const r = H.rng(i + 300); if (r() > 0.2 + kg * 0.8) continue; const gi = Math.floor(r() * 7) - 3, x = mx + gi * 12 + 3 + r() * 4, y = my - R + r() * 2 * R; if (Math.hypot(x - mx, y - my) < R - 3) { disc(x, y, 2.5, ink); disc(x, y, 1.8, P.algae); put(x - 1, y - 1, P.algaeL); } }
      tube([[154, 200], [140, 186]], 4, P.gry);
      tag('ALGAE', mx, my + R + 8, wd(12, 'algae'), C('#a6dc70'), 12);
    }
  };
  // S9 (31.9 - 37.4): a tiger crouches in grass; on "deer" a deer's-eye view wipes down and the tiger turns grass-coloured
  const sceneTiger = () => {
    vsky('#f4e4b8', '#d8d4a0', 0, 170);
    for (let x = 0; x < LW; x++) { const h = 120 + Math.sin(x * 0.04) * 12; for (let y = Math.round(h); y < 175; y++) dput(x, y, P.far, P.far2, (y - h) / 50); }
    for (let y = 170; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, P.grass, P.grassD, 0.2 + (y - 170) / 400);
    grassBlades(185, 260, 5, [P.grassL, P.grass, P.dry], 1);
    const creep = Math.sin(T * 0.7) * 4;
    tiger(135 + creep, 175, 52);
    grassBlades(290, 380, 9, [P.grassL, P.grassD, P.dry, P.grass], 1.3);
    const t0 = wd(14, 'deer');
    if (T < t0 - 0.1) { tag('YOU SEE', 135, 26, CUT.tiger + 0.1, white, 12); return; }
    // deer view: dichromat-style repaint (orange and green collapse to the same olive), wiping down from the top
    const wy = Math.round(H.ease.inOut(H.clamp((T - t0 + 0.1) / 0.45)) * LH);
    for (let y = 0; y < wy; y++) for (let x = 0; x < LW; x++) { const i = (y * LW + x) * 4, r = buf[i], g = buf[i + 1], b = buf[i + 2]; const l = 0.33 * r + 0.55 * g + 0.12 * b, bl = b - (r + g) / 2; if (bl > 18 || (r > 225 && g > 225)) continue; buf[i] = l * 0.78; buf[i + 1] = l * 0.98 + 8; buf[i + 2] = l * 0.5; }
    if (wy < LH) rect(0, wy, LW, 2, white);
    // deer badge (bottom-left of the safe area) with a blinking eye
    const dxp = 38, dyp = 92; disc(dxp, dyp, 26, ink); disc(dxp, dyp, 24, C('#e8dcc0'));
    shapes([{ e: [dxp, dyp + 4, 12, 15], c: P.deer, d: P.deerD, l: 0.4 }], 1);
    poly([[dxp - 10, dyp - 8], [dxp - 22, dyp - 20], [dxp - 8, dyp - 14]], P.deerD); poly([[dxp + 10, dyp - 8], [dxp + 22, dyp - 20], [dxp + 8, dyp - 14]], P.deerD);
    eye(dxp - 5, dyp, 2, 0, blinkAt(0.2)); eye(dxp + 5, dyp, 2, 0, blinkAt(0.2)); disc(dxp, dyp + 14, 2.5, ink);
    tag('DEER SEES', 135, 26, t0, white, 12);
    if (on(wd(14, 'green'))) tag('HIDDEN', 206, 292, wd(14, 'green'), gold, 12);
  };
  // S10 end (37.4 - end): back to the hook monkey; RPG prompt for the comments (loops to the first frame)
  const sceneEnd = () => {
    jungle(T * 5);
    const vb = vineAt(92, 0, 70, 0);
    bucket(214, 286, 1.2);
    const stroke = Math.sin(T * 7) * 6;
    monkey(126, 150, 34, { mood: 'huh', armL: [vb[0], vb[1] + 4], armR: [176 + stroke * 0.3, 184 + stroke], paint: 2, look: 1 });
    brush(176 + stroke * 0.3, 184 + stroke, Math.PI * 1.15, true);
    if (swin(24, 22, 222, 66, wd(15, 'so') - 0.05)) {
      ctext('NAME 1 GREEN', 135, 30, white, ink, 12); ctext('MAMMAL:', 135, 46, white, ink, 12);
      const cur = Math.floor(T * 3) % 2 ? '_' : ' '; if (on(wd(15, 'count') + 0.3)) ctext(Math.floor(T * 3) % 2 ? '> COMMENT!' : '> COMMENT ', 135, 66, gold, ink, 12); else ctext('> ' + cur + '      ', 135, 66, gold, ink, 12);
    }
    if (on(wd(15, 'sloths'))) { const x = 228, y = 118; win(196, 96, 64, 48); sloth(x, y + 4, 7, 1); if (on(wd(15, 'count'))) { line(204, 102, 252, 138, C('#e8423a'), 3); line(252, 102, 204, 138, C('#e8423a'), 3); } }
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
    const size = 56, y = 1500; ctx.save(); ctx.font = size + 'px "Press Start 2P"'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 34, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (Wd - 100) / total);
    const k = 0.85 + 0.15 * H.ease.back(H.clamp((t - c.s + 0.05) / 0.17));
    ctx.translate(Wd / 2, y); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const onw = t >= c.grp[i][1] - 0.04; const cur = onw && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.lineJoin = 'miter'; ctx.lineWidth = 16; ctx.strokeStyle = '#1a1020'; ctx.strokeText(s, x, 0); ctx.fillStyle = '#1a1020'; ctx.fillText(s, x + 6, 6); ctx.fillStyle = cur ? '#ffe600' : '#fbf6ee'; ctx.globalAlpha = onw ? 1 : 0.55; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  const PUNCH = () => [wd(0, 'green'), wd(1, 'frogs'), wd(1, 'parrots'), wd(1, 'lizards'), wd(2, 'monkey'), wd(3, 'melanin'), wd(4, 'black'), wd(4, 'ginger'), wd(4, 'box'), wd(5, 'cheat'), wd(7, 'green'), wd(8, 'trick'), wd(9, 'dinosaurs'), wd(10, 'pointless'), wd(12, 'algae'), wd(14, 'deer'), wd(14, 'green'), wd(15, 'count')];
  function explainer(ctx, W, H_, t) {
    T = Math.floor(t * 12) / 12; // 12 fps game tick
    buf.fill(0);
    const sc = T < CUT.party ? sceneHook : T < CUT.why ? sceneParty : T < CUT.hair ? sceneWhy : T < CUT.box ? sceneHair : T < CUT.bird ? sceneBox : T < CUT.mix ? sceneBird : T < CUT.night ? sceneMix : T < CUT.sloth ? sceneNight : T < CUT.tiger ? sceneSloth : T < CUT.end ? sceneTiger : sceneEnd;
    sc();
    const near = (c, w = 0.25) => Math.abs(T - c) < w;
    if (near(CUT.party, 0.17)) iris(Math.abs(T - CUT.party) / 0.17, 135, 200);
    if (near(CUT.why)) mosaic(Math.round(16 - Math.abs(T - CUT.why) / 0.25 * 15));
    if (near(CUT.hair, 0.17)) iris(Math.abs(T - CUT.hair) / 0.17, 135, 190);
    if (near(CUT.box)) mosaic(Math.round(16 - Math.abs(T - CUT.box) / 0.25 * 15));
    if (near(CUT.bird, 0.17)) swirl(1 - Math.abs(T - CUT.bird) / 0.17);
    if (near(CUT.mix)) mosaic(Math.round(16 - Math.abs(T - CUT.mix) / 0.25 * 15));
    if (near(CUT.night, 0.17)) iris(Math.abs(T - CUT.night) / 0.17, 135, 240);
    if (near(CUT.sloth)) mosaic(Math.round(16 - Math.abs(T - CUT.sloth) / 0.25 * 15));
    if (near(CUT.tiger, 0.17)) swirl(1 - Math.abs(T - CUT.tiger) / 0.17);
    if (near(CUT.end, 0.17)) iris(Math.abs(T - CUT.end) / 0.17, 135, 170);
    [wd(4, 'box'), wd(8, 'trick'), wd(14, 'deer')].forEach((f) => { if (T >= f - 0.1 && T < f) for (let i = 0; i < buf.length; i += 4) { buf[i] = Math.min(255, buf[i] + 80); buf[i + 1] = Math.min(255, buf[i + 1] + 70); buf[i + 2] = Math.min(255, buf[i + 2] + 50); } });
    if (!explainer.lc) { explainer.lc = document.createElement('canvas'); explainer.lc.width = LW; explainer.lc.height = LH; }
    const lx = explainer.lc.getContext('2d');
    lx.putImageData(new ImageData(buf, LW, LH), 0, 0);
    let pz = 0; PUNCH().forEach((p) => { const d = t - p + 0.05; if (d > 0 && d < 0.5) pz = Math.max(pz, 0.05 * Math.sin(Math.min(1, d / 0.12) * Math.PI / 2) * (1 - d / 0.5)); });
    const z = 1.05 + 0.02 * Math.sin(t * 0.6) + pz, dx = Math.sin(t * 0.7) * 12, dy = Math.cos(t * 0.53) * 9;
    ctx.save(); ctx.fillStyle = 'rgb(' + buf[16] + ',' + buf[17] + ',' + buf[18] + ')'; ctx.fillRect(0, 0, W, H_); ctx.imageSmoothingEnabled = false;
    ctx.translate(W / 2 + dx, H_ * 0.45 + 90 + dy); ctx.scale(z, z); ctx.drawImage(explainer.lc, -W / 2, -H_ * 0.45, W, H_); ctx.restore();
    captions(ctx, W, t);
  }

  // ================= SOUND: SNES chip palette + jungle foley =================
  function scoreSound(k) {
    const sq = (t, f, dur, gain, pan) => k.tone(t, { f, type: 'square', dur, gain, a: 0.001, hold: dur * 0.6, pan });
    const tri = (t, f, dur, gain, pan) => k.tone(t, { f, type: 'triangle', dur, gain, a: 0.002, hold: dur * 0.6, pan });
    const opn = (t0) => [0, 1, 2, 3].forEach((i) => k.withMinor(() => tri(t0 - 0.1 + i / 12, ['C5', 'E5', 'G5', 'C6'][i], 0.05, 0.1)));
    const mos = (c) => { for (let f = -3; f <= 3; f++) { const n = Math.round(16 - Math.abs(f / 12) / 0.25 * 15); if (n > 1) k.withMinor(() => sq(c + f / 12, 1500 / Math.sqrt(n), 0.07, 0.035)); } };
    const drips = (t0, t1, pan) => { for (let t = t0; t < t1; t += 1 / 1.4) k.play('pop', t + 0.55, { f: 1100, gain: 0.25, minor: true, pan }); };
    // hook: brush strokes + paint drips, error on "green"
    for (let t = 0.05; t < CUT.party - 0.1; t += Math.PI / 7) k.play('swish', t, { dur: 0.12, gain: 0.25, minor: true, pan: 0.3 });
    drips(0, CUT.party, 0.2);
    sq(0.02, 'E5', 0.08, 0.04); sq(0.1, 'G5', 0.08, 0.04);
    k.play('error', wd(0, 'green') + 0.2, { f: 'E4', gain: 0.45 });
    k.play('hurt', wd(0, 'one') + 0.05, { gain: 0.3 });
    k.play('whoosh', CUT.party - 0.17, { dur: 0.34, gain: 0.4 });
    // party: frog croak, parrot squawk, lizard skitter
    k.tone(wd(1, 'frogs'), { f: [[0, 140], [0.08, 90], [0.16, 130], [0.24, 80]], type: 'square', dur: 0.28, gain: 0.05 });
    k.play('coin', wd(1, 'green'), { gain: 0.4 });
    k.tone(wd(1, 'parrots'), { f: [[0, 1400], [0.1, 2200], [0.2, 1500]], type: 'sawtooth', dur: 0.22, gain: 0.025, pan: 0.5 });
    k.play('coin', wd(1, 'parrots') + 0.2, { gain: 0.35, minor: true });
    for (let i = 0; i < 6; i++) k.play('tick', wd(1, 'lizards') + i * 0.05, { f: 3200, gain: 0.5, minor: true, pan: -0.5 });
    k.play('coin', wd(1, 'lizards') + 0.25, { gain: 0.35, minor: true });
    mos(CUT.why);
    k.play('error', wd(2, 'why'), { f: 'C4', gain: 0.35 }); k.play('pop', wd(2, 'why') + 0.05, { gain: 0.4 });
    k.tone(wd(2, 'single'), { f: [[0, 520], [0.6, 300]], type: 'triangle', dur: 0.7, gain: 0.05 });
    k.play('whoosh', CUT.hair - 0.17, { dur: 0.34, gain: 0.4 }); opn(CUT.hair + 0.05);
    k.play('boot', wd(3, 'fur') - 0.2, { gain: 0.25 });
    for (let i = 0; i < 12; i++) k.play('pop', CUT.hair + 0.2 + i * 0.13, { f: 400 + i * 30, gain: 0.18, minor: true });
    k.play('ding', wd(3, 'one'), { f: 'G5', gain: 0.3 });
    k.play('select', wd(3, 'melanin'), { gain: 0.6 });
    mos(CUT.box);
    ['black', 'brown', 'grey', 'ginger'].forEach((w, i) => { k.play('jump', wd(4, w) - 0.08, { gain: 0.3, minor: true }); k.play('pop', wd(4, w), { f: 500 + i * 120, gain: 0.5 }); });
    k.play('error', wd(4, 'whole'), { f: 'A3', gain: 0.45 }); k.play('thud', wd(4, 'box'), { gain: 0.35 });
    k.play('swish', CUT.bird - 0.17, { dur: 0.34, gain: 0.4 });
    k.tone(wd(5, 'birds'), { f: [[0, 1600], [0.08, 2400], [0.16, 1800]], type: 'sawtooth', dur: 0.2, gain: 0.025 });
    k.play('glitch', wd(5, 'cheat'), { gain: 0.35 }); k.play('click', wd(5, 'cheat') + 0.15, { gain: 0.5 });
    k.play('whoosh', wd(6, 'they') - 0.15, { dur: 0.3, gain: 0.35 });
    k.play('whoosh', wd(6, 'yellow') - 0.05, { dur: 0.35, gain: 0.35, top: 1800 }); k.play('thud', wd(6, 'yellow') + 0.3, { f: 200, gain: 0.25 });
    k.play('sparkle', wd(6, 'scatter'), { n: 6, gain: 0.45 }); k.play('sparkle', wd(6, 'blue'), { n: 4, gain: 0.35 });
    mos(CUT.mix);
    k.play('pop', wd(7, 'yellow'), { f: 600, gain: 0.5 }); k.play('pop', wd(7, 'blue'), { f: 800, gain: 0.5 });
    k.play('whoosh', wd(7, 'looks') - 0.05, { dur: 0.3, gain: 0.3 });
    k.play('powerup', wd(7, 'green') - 0.05, { gain: 0.5 }); k.play('sparkle', wd(7, 'green') + 0.1, { n: 5, gain: 0.4 });
    k.play('boot', wd(8, 'fur') - 0.1, { gain: 0.25 });
    k.tone(wd(8, 'simple'), { f: [[0, 900], [0.4, 300]], type: 'square', dur: 0.45, gain: 0.025 });
    k.play('error', wd(8, 'trick') - 0.05, { f: 'E4', gain: 0.5 }); k.play('impact', wd(8, 'trick'), { gain: 0.35 });
    k.play('whoosh', CUT.night - 0.17, { dur: 0.34, gain: 0.4 });
    // dinosaur stomps on each footfall (|sin| peaks), crickets under
    for (let n = 0; n < 40; n++) { const t = (Math.PI / 2 + n * Math.PI) / 3.2; if (t > CUT.night && t < CUT.sloth) k.play('thud', t, { f: 70, gain: 0.55 }); }
    for (let t = CUT.night + 0.1; t < CUT.sloth; t += 0.37) k.withMinor(() => k.tone(t, { f: 4200, type: 'sine', dur: 0.04, gain: 0.012, pan: 0.6 }));
    for (let i = 0; i < 14; i++) k.play('tick', wd(9, 'hundred') + i * 0.07, { gain: 0.5, minor: true });
    k.play('ding', wd(9, 'years'), { f: 'E5', gain: 0.3 });
    k.tone(wd(10, 'pointless'), { f: [[0, 600], [0.8, 150]], type: 'square', dur: 0.85, gain: 0.03 });
    mos(CUT.sloth);
    k.tone(wd(11, 'sloths'), { f: [[0, 300], [1.0, 220]], type: 'triangle', dur: 1.1, gain: 0.05 });
    k.play('pop', wd(11, 'sloths') + 0.1, { gain: 0.35 });
    k.play('select', wd(12, 'algae') - 0.05, { gain: 0.5 });
    for (let i = 0; i < 10; i++) k.play('pop', wd(12, 'growing') + i * 0.1, { f: 900 + i * 60, gain: 0.2, minor: true });
    k.play('swish', CUT.tiger - 0.17, { dur: 0.34, gain: 0.4 });
    k.tone(CUT.tiger + 0.1, { f: [[0, 70], [1.2, 55]], type: 'sawtooth', dur: 1.3, gain: 0.03, filter: 'lowpass', f2: 300 });
    for (let t = CUT.tiger + 0.2; t < CUT.end; t += 0.55) k.play('swish', t, { dur: 0.25, gain: 0.12, minor: true });
    k.play('boot', wd(14, 'deer') - 0.15, { gain: 0.3 }); k.play('whoosh', wd(14, 'deer'), { dur: 0.45, gain: 0.35 });
    k.play('success', wd(14, 'green') - 0.05, { f: 'C6', gain: 0.45 });
    k.play('whoosh', CUT.end - 0.17, { dur: 0.34, gain: 0.4 });
    drips(CUT.end, DURATION, 0.2);
    opn(wd(15, 'so'));
    for (let t = wd(15, 'name'); t < wd(15, 'sloths'); t += 0.33) k.play('click', t, { gain: 0.35, minor: true });
    k.play('error', wd(15, 'count'), { f: 'C4', gain: 0.4 });
    k.play('success', wd(15, 'count') + 0.4, { f: 'C6', gain: 0.4 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W0; window.VIDEO_H = H0;
})();
