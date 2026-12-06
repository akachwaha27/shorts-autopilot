// ================= 16-Bit Pixel Odyssey, vertical 1080x1920: "Why does your cat's tongue feel like sandpaper?" =================
// 270x480 hand-placed pixel buffer, scaled x4 nearest-neighbour, 12 fps game tick, Bayer dither, SNES RPG windows.
// Unattended run: no storyboard step (Ashu's Telegram Publish button is the gate).
(function () {
  // ---------- BEATS: phrase + word times from the Kokoro voiceover (phrases.json) ----------
  const PH = [{"s":0.25,"e":4.86,"text":"Until 2018, nobody knew your cat's tongue was full of tiny scoops.","words":[["until",0.25],["2018",0.69],["nobody",1.05],["knew",1.58],["your",1.93],["cats",2.29],["tongue",2.64],["was",3.17],["full",3.44],["of",3.79],["tiny",3.97],["scoops",4.33]]},{"s":5.22,"e":8.86,"text":"Scientists thought those spikes were solid, until a 3D scan.","words":[["scientists",5.22],["thought",5.96],["those",6.48],["spikes",6.85],["were",7.3],["solid",7.6],["until",7.97],["a",8.34],["3d",8.41],["scan",8.56]]},{"s":9.2,"e":11.63,"text":"Each spine's about two millimeters tall,","words":[["each",9.2],["spines",9.5],["about",9.94],["two",10.31],["millimeters",10.53],["tall",11.34]]},{"s":11.83,"e":13.06,"text":"curved back like a claw,","words":[["curved",11.83],["back",12.22],["like",12.48],["a",12.74],["claw",12.81]]},{"s":13.06,"e":15.22,"text":"with a cup at the tip that holds spit.","words":[["with",13.06],["a",13.36],["cup",13.44],["at",13.66],["the",13.81],["tip",14.03],["that",14.25],["holds",14.55],["spit",14.92]]},{"s":15.68,"e":18.14,"text":"One lick drags about three hundred through the fur.","words":[["one",15.68],["lick",15.85],["drags",16.09],["about",16.38],["three",16.67],["hundred",16.97],["through",17.38],["the",17.79],["fur",17.96]]},{"s":18.56,"e":19.95,"text":"They pull out tangles","words":[["they",18.56],["pull",18.87],["out",19.17],["tangles",19.41]]},{"s":19.95,"e":21.72,"text":"and pour saliva down to the skin,","words":[["and",19.95],["pour",20.15],["saliva",20.42],["down",20.83],["to",21.1],["the",21.24],["skin",21.44]]},{"s":21.93,"e":23.96,"text":"which cools your cat as it dries.","words":[["which",21.93],["cools",22.32],["your",22.71],["cat",23.02],["as",23.25],["it",23.41],["dries",23.57]]},{"s":24.39,"e":26.28,"text":"Cats groom like this for hours a day.","words":[["cats",24.39],["groom",24.65],["like",24.98],["this",25.24],["for",25.5],["hours",25.69],["a",26.02],["day",26.08]]},{"s":26.76,"e":28.89,"text":"Even a tiger's spines are the same size.","words":[["even",26.76],["a",27.03],["tigers",27.1],["spines",27.52],["are",27.93],["the",28.13],["same",28.34],["size",28.62]]},{"s":29.35,"e":31.46,"text":"But one cat's fur is too thick to reach:","words":[["but",29.35],["one",29.56],["cats",29.77],["fur",30.05],["is",30.26],["too",30.4],["thick",30.61],["to",30.96],["reach",31.1]]},{"s":31.61,"e":32.26,"text":"the Persian.","words":[["the",31.61],["persian",31.8]]},{"s":32.73,"e":33.98,"text":"So when your cat licks you,","words":[["so",32.73],["when",32.84],["your",33.08],["cat",33.32],["licks",33.5],["you",33.8]]},{"s":34.06,"e":36.2,"text":"is it cleaning you, or saying you're dirty?","words":[["is",34.06],["it",34.19],["cleaning",34.32],["you",34.83],["or",35.03],["saying",35.16],["youre",35.55],["dirty",35.87]]}];
  const BEATS = PH.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const DURATION = PH[PH.length - 1].e + 1.0;
  const wd = (i, w, n = 0) => { const r = PH[i].words.filter((x) => x[0] === w)[n]; return r ? r[1] : PH[i].s; };
  // scene cuts sit in the pauses between phrases
  const CUT = { lab: 5.04, fur: 15.45, room: 24.18, vs: 26.52, persian: 29.12, end: 32.5 };

  const LW = 270, LH = 480, W0 = 1080, H0 = 1920;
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

  // ---------- backdrops ----------
  const vsky = (c0, c1, y0, y1, x0 = 0, x1 = LW) => { c0 = C(c0); c1 = C(c1); for (let y = y0; y < y1; y++) { const f = (y - y0) / (y1 - y0) * 5, i = Math.min(4, Math.floor(f)); const a = mixc(c0, c1, i / 5), b = mixc(c0, c1, (i + 1) / 5); for (let x = x0; x < x1; x++) dput(x, y, a, b, H.smooth(0.55, 1, f - i)); } };
  // sunny living room: wall, window with sky + clouds, light beam, wooden floor, sofa
  const ROOM = { wall: C('#efcfa4'), wall2: C('#e0b88c'), trim: C('#b07a4c'), floorA: C('#b8743e'), floorB: C('#9c5e30'), floorL: C('#d8925a'), sofa: C('#6f9c6a'), sofaD: C('#527e50'), sofaL: C('#9cc68e'), frame: C('#fff4e4'), beam: C('#fff0c8'), plant: C('#4e8a4a'), pot: C('#c8603c') };
  const room = (scroll = 0, floorY = 360) => {
    for (let y = 0; y < floorY; y++) for (let x = 0; x < LW; x++) dput(x, y, ROOM.wall, ROOM.wall2, (y / floorY) * 0.7 + ((x + 7) % 24 < 2 ? 0.25 : 0));
    // window
    const wx = 26 - scroll, wy = 70, ww = 120, wh = 150;
    vsky('#6ec0f0', '#c8ecff', wy, wy + wh, Math.max(0, wx), Math.min(LW, wx + ww));
    const cl = (cx, cy, w) => { for (let y = cy - 6; y <= cy + 6; y++) for (let x = cx - w; x <= cx + w; x++) { if (x < wx || x >= wx + ww || y < wy || y >= wy + wh) continue; const dx = (x - cx) / w, dy = (y - cy) / 6, l = 1 + 0.3 * Math.sin(x * 0.5 + cx); if (dx * dx + dy * dy / l > 1) continue; put(x, y, dy > 0.35 ? C('#d8e8f8') : white); } };
    const cd = (T * 3) % 160; cl(wx + ((40 + cd) % 160) - 20, wy + 34, 22); cl(wx + ((120 + cd * 0.8) % 160) - 20, wy + 80, 16);
    // distant rooftops through the window
    for (let x = Math.max(0, wx); x < Math.min(LW, wx + ww); x++) { const h = 18 + ((Math.floor((x - wx) / 14) * 37) % 22); for (let y = wy + wh - h; y < wy + wh; y++) put(x, y, (x - wx) % 14 === 0 ? C('#7a98b8') : C('#9ab4cc')); }
    for (let x = wx - 4; x < wx + ww + 4; x++) { rect(x, wy - 4, 1, 4, ROOM.frame); rect(x, wy + wh, 1, 6, ROOM.frame); put(x, wy + wh + 6, ROOM.trim); }
    rect(wx - 4, wy, 4, wh, ROOM.frame); rect(wx + ww, wy, 4, wh, ROOM.frame); rect(wx + ww / 2 - 1, wy, 3, wh, ROOM.frame); rect(wx, wy + wh / 2 - 1, ww, 3, ROOM.frame);
    // sun beam (dithered) falling to the floor
    for (let y = wy; y < LH; y++) for (let x = 0; x < LW; x++) { const u = x - (wx + 20 + (y - wy) * 0.55); if (u > 0 && u < ww * 0.8 && 0.22 > bay(x, y) && y > wy + wh) put(x, y, mixc(get(x, y), ROOM.beam, 0.55)); }
    // plant
    const px = 214 - scroll * 0.5; rect(px, 300, 30, 30, ROOM.pot); rect(px, 300, 30, 3, C('#e88050')); for (let k = 0; k < 7; k++) { const a = -2.6 + k * 0.33; for (let r = 0; r < 34 + (k % 2) * 10; r++) { const lx = px + 15 + Math.cos(a) * r, ly = 300 + Math.sin(a) * r * 1.2; rect(Math.round(lx), Math.round(ly), 3, 3, k % 2 ? ROOM.plant : C('#6aaa58')); } }
    // floor boards
    for (let y = floorY; y < LH; y++) for (let x = 0; x < LW; x++) { const plank = Math.floor((y - floorY) / 12), off = (plank * 37) % 60, seam = (x + off) % 60 === 0 || (y - floorY) % 12 === 0; put(x, y, seam ? ROOM.floorB : (((x * 7 + y * 3) % 23) === 0 ? ROOM.floorL : ROOM.floorA)); }
    rect(0, floorY - 4, LW, 4, ROOM.trim); rect(0, floorY - 4, LW, 1, C('#d89a64'));
  };

  // ---------- the cat (procedural pixel sprite, any scale) ----------
  const TABBY = { fur: C('#f0a040'), dark: C('#c4702a'), stripe: C('#9c4e1c'), light: C('#ffd08c'), muzzle: C('#fff4e4'), muzzleD: C('#ead4be'), ear: C('#ff9aa8'), eye: C('#9ad048'), eyeD: C('#5e9a2a'), nose: C('#ff7a92'), tongue: C('#f2688a'), tongueD: C('#c8486a'), stripes: 1 };
  const TIGER = { fur: C('#f08a28'), dark: C('#c46418'), stripe: C('#2a1a18'), light: C('#ffc070'), muzzle: C('#fff6ec'), muzzleD: C('#e4d6c8'), ear: C('#2a1a18'), eye: C('#f0c040'), eyeD: C('#c08a20'), nose: C('#d4787a'), tongue: C('#f2688a'), tongueD: C('#c8486a'), stripes: 2 };
  const PERSIAN = { fur: C('#e8e0d8'), dark: C('#bcb0a8'), stripe: C('#bcb0a8'), light: C('#fffaf4'), muzzle: C('#fffaf4'), muzzleD: C('#e0d6cc'), ear: C('#f0b0b8'), eye: C('#e89a3a'), eyeD: C('#b06a1a'), nose: C('#f0a0aa'), tongue: C('#f2688a'), tongueD: C('#c8486a'), stripes: 0 };
  // o: tongue (0..1 how far out), blink, look (-1..1), squint
  const catHead = (cx, cy, R, pal, o = {}) => {
    const fl = o.fluff || 0, lx = (o.look || 0) * R * 0.06;
    const earL = [[cx - R * 0.88, cy - R * 0.2], [cx - R * 0.78, cy - R * (1.12 - fl * 0.35)], [cx - R * 0.22, cy - R * 0.66]];
    const earR = earL.map(([x, y]) => [2 * cx - x, y]);
    const list = [
      { p: earL, c: pal.fur }, { p: earR, c: pal.fur },
      { e: [cx, cy, R * (1 + fl * 0.25), R * (0.84 + fl * 0.2)], c: pal.fur, d: pal.dark, l: 0.3 },
      { e: [cx - R * 0.62, cy + R * 0.34, R * (0.42 + fl * 0.2), R * 0.34], c: pal.fur, d: pal.dark, l: 0.2 },
      { e: [cx + R * 0.62, cy + R * 0.34, R * (0.42 + fl * 0.2), R * 0.34], c: pal.fur, d: pal.dark, l: 0.2 },
    ];
    if (fl) { const r = H.rng(5); for (let k = 0; k < 40; k++) { const a = k / 40 * Math.PI * 2, rr = R * (1.05 + fl * 0.2) + r() * R * 0.1; list.unshift({ e: [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.86 + R * 0.08, R * 0.26, R * 0.2], c: pal.fur, d: pal.dark, l: 0.5 }); } }
    shapes(list, Math.max(1, Math.round(R / 40)));
    if (fl) ell(cx, cy, R * (1 + fl * 0.25), R * (0.84 + fl * 0.2), pal.fur, pal.dark, 0.3);
    // inner ears
    poly([[earL[0][0] + R * 0.14, earL[0][1] - R * 0.04], [earL[1][0] + R * 0.06, earL[1][1] + R * 0.2], [earL[2][0] - R * 0.08, earL[2][1] + R * 0.06]], pal.ear);
    poly([[earR[0][0] - R * 0.14, earR[0][1] - R * 0.04], [earR[1][0] - R * 0.06, earR[1][1] + R * 0.2], [earR[2][0] + R * 0.08, earR[2][1] + R * 0.06]], pal.ear);
    // highlight on the forehead
    for (let y = Math.floor(cy - R * 0.75); y < cy - R * 0.35; y++) for (let x = Math.floor(cx - R * 0.55); x < cx - R * 0.1; x++) { const dx = (x - (cx - R * 0.32)) / (R * 0.26), dy = (y - (cy - R * 0.55)) / (R * 0.16); if (dx * dx + dy * dy < 1 && 0.5 > bay(x, y)) put(x, y, pal.light); }
    // stripes
    if (pal.stripes) {
      const sw = Math.max(2, Math.round(R * (pal.stripes === 2 ? 0.07 : 0.05)));
      [[-0.18, -0.8, -0.1, -0.5], [0, -0.84, 0, -0.52], [0.18, -0.8, 0.1, -0.5]].forEach(([a, b, c2, d2]) => line(cx + a * R, cy + b * R, cx + c2 * R, cy + d2 * R, pal.stripe, sw));
      [[-1, 1]].forEach(() => { [-1, 1].forEach((s) => { for (let k = 0; k < (pal.stripes === 2 ? 3 : 2); k++) line(cx + s * R * 0.98, cy - R * (0.1 - k * 0.2), cx + s * R * 0.66, cy - R * (0.02 - k * 0.2), pal.stripe, sw); }); });
    }
    // muzzle
    const m = [{ e: [cx - R * 0.2, cy + R * 0.36, R * 0.26, R * 0.2], c: pal.muzzle, d: pal.muzzleD, l: 0.4, noOut: true }, { e: [cx + R * 0.2, cy + R * 0.36, R * 0.26, R * 0.2], c: pal.muzzle, d: pal.muzzleD, l: 0.4, noOut: true }, { e: [cx, cy + R * 0.5, R * 0.2, R * 0.14], c: pal.muzzle, d: pal.muzzleD, l: 0.4, noOut: true }];
    m.forEach((s) => ell(...s.e, s.c, s.d, s.l));
    // tongue (sticks out down from the mouth)
    const tg = o.tongue || 0;
    if (tg > 0) {
      const tl = R * 0.5 * tg, tw = R * 0.2, ty = cy + R * 0.5;
      ell(cx, ty + tl * 0.5, tw + 1, tl * 0.55 + 1, ink); rect(Math.round(cx - tw - 1), Math.round(ty), Math.round(tw * 2 + 2), Math.round(tl * 0.5), ink);
      ell(cx, ty + tl * 0.5, tw, tl * 0.55, pal.tongue, pal.tongueD, 0.35); rect(Math.round(cx - tw), Math.round(ty), Math.round(tw * 2), Math.round(tl * 0.5), pal.tongue);
      line(cx, ty + 1, cx, ty + tl * 0.7, pal.tongueD, 1);
      // papillae speckles (pale backward ticks)
      const r = H.rng(11), ps = Math.max(1, Math.round(R / 60)); for (let k = 0; k < 18 * tg; k++) { const x = Math.round(cx + r.range(-tw * 0.7, tw * 0.7)), y = Math.round(ty + 3 + r() * tl * 0.8); for (let j = 0; j <= ps; j++) { put(x - j, y - j, C('#ffc8d2')); put(x + j, y - j, C('#ffc8d2')); } if (ps > 1) put(x, y - 1, C('#c8486a')); }
    }
    // nose + mouth
    const nY = cy + R * 0.2, nw = Math.max(2, R * 0.1);
    poly([[cx - nw, nY - nw * 0.6], [cx + nw, nY - nw * 0.6], [cx, nY + nw * 0.6]], pal.nose);
    line(cx, nY + nw * 0.6, cx, nY + R * 0.22, ink, Math.max(1, Math.round(R / 50)));
    line(cx, nY + R * 0.22, cx - R * 0.12, nY + R * 0.28, ink, Math.max(1, Math.round(R / 50))); line(cx, nY + R * 0.22, cx + R * 0.12, nY + R * 0.28, ink, Math.max(1, Math.round(R / 50)));
    // whiskers
    [-1, 1].forEach((s) => [0, 1, 2].forEach((k) => line(cx + s * R * 0.42, cy + R * (0.36 + k * 0.07), cx + s * R * (1.25 + (o.fluff ? 0.2 : 0)), cy + R * (0.26 + k * 0.12), C('#fff8f0'))));
    // eyes
    const eY = cy - R * 0.12, ex = R * 0.38, er = R * 0.18;
    [-1, 1].forEach((s) => {
      const x = cx + s * ex;
      if (o.blink) { line(x - er, eY, x + er, eY + (s < 0 ? -0.5 : -0.5), ink, Math.max(2, Math.round(R / 30))); return; }
      if (o.happy) { for (let k = -er; k <= er; k++) rect(Math.round(x + k), Math.round(eY - Math.sqrt(Math.max(0, er * er - k * k)) * 0.6), Math.max(2, Math.round(R / 30)), Math.max(2, Math.round(R / 30)), ink); return; }
      ell(x, eY, er + 1, er * 0.95 + 1, ink); ell(x, eY, er, er * 0.95, pal.eye, pal.eyeD, 0.1);
      ell(x + lx, eY, er * 0.3, er * 0.85, ink);
      rect(Math.round(x + lx - er * 0.45), Math.round(eY - er * 0.55), Math.max(2, Math.round(er * 0.3)), Math.max(2, Math.round(er * 0.3)), white);
    });
  };
  // a raised front paw (licked)
  const paw = (x, y, R, pal) => { shapes([{ e: [x, y, R * 0.32, R * 0.42], c: pal.fur, d: pal.dark, l: 0.2 }, { e: [x, y - R * 0.3, R * 0.3, R * 0.22], c: pal.muzzle, d: pal.muzzleD, l: 0.3 }], Math.max(1, Math.round(R / 40))); [-1, 0, 1].forEach((k) => line(x + k * R * 0.1, y - R * 0.48, x + k * R * 0.1, y - R * 0.38, pal.muzzleD, 1)); };
  // sitting cat body behind the head
  const catBody = (cx, by, R, pal) => {
    const tailA = Math.sin(T * 2.2) * 0.25;
    const tail = []; for (let k = 0; k < 16; k++) { const u = k / 15; tail.push([cx + R * (0.9 + u * 0.7), by - R * (0.1 + Math.sin(u * 2.6 + tailA) * 0.9 * u)]); }
    tail.forEach(([x, y], i) => disc(x, y, R * 0.13 + 1, ink)); tail.forEach(([x, y], i) => disc(x, y, R * 0.13, i > 12 ? pal.stripe : pal.fur));
    shapes([{ e: [cx, by - R * 0.75, R * 0.95, R * 0.95], c: pal.fur, d: pal.dark, l: 0.15 }, { e: [cx - R * 0.42, by - R * 0.12, R * 0.26, R * 0.16], c: pal.muzzle, d: pal.muzzleD, l: 0.4 }, { e: [cx + R * 0.42, by - R * 0.12, R * 0.26, R * 0.16], c: pal.muzzle, d: pal.muzzleD, l: 0.4 }], Math.max(1, Math.round(R / 40)));
    ell(cx, by - R * 0.9, R * 0.4, R * 0.6, pal.muzzle, pal.muzzleD, 0.3);
    if (pal.stripes) for (let k = 0; k < 3; k++) { line(cx - R * 0.9, by - R * (1.1 - k * 0.3), cx - R * 0.6, by - R * (1.0 - k * 0.3), pal.stripe, 2); line(cx + R * 0.9, by - R * (1.1 - k * 0.3), cx + R * 0.6, by - R * (1.0 - k * 0.3), pal.stripe, 2); }
  };

  // ---------- one papilla (spine) drawn big ----------
  // base centre (bx,by), height h: curves up and back (to the left), with a scoop at the tip.
  const SP = { body: C('#fff2e6'), shade: C('#e8c4b4'), cav: C('#a85a6a'), cavD: C('#7a3a4a') };
  const spinePts = (bx, by, h) => { const pts = []; for (let k = 0; k <= 24; k++) { const u = k / 24; pts.push([bx - h * 0.42 * Math.pow(u, 2.2), by - h * u + h * 0.08 * Math.pow(u, 3)]); } return pts; };
  const spine = (bx, by, h, o = {}) => {
    const pts = spinePts(bx, by, h), wid = (u) => h * (0.2 * (1 - u) + 0.07);
    const cut = o.cutY == null ? -1e9 : o.cutY; // pixels below cutY are shown as the cut-away (hollow) view
    pts.forEach(([x, y], k) => disc(x, y, wid(k / 24) + 2, ink));
    pts.forEach(([x, y], k) => ell(x, y, wid(k / 24), wid(k / 24), SP.body, SP.shade, 0.25));
    if (o.hollow) {
      // the U-shaped cavity: hollow base and a scoop at the tip (Noel & Hu, PNAS 2018)
      for (let k = 0; k <= 24; k++) { const u = k / 24; if (u > 0.22 && u < 0.62) continue; const [x, y] = pts[k], r = wid(u) * (u > 0.6 ? 0.55 : 0.36); for (let yy = Math.floor(y - r); yy <= y + r; yy++) for (let xx = Math.floor(x - r); xx <= x + r; xx++) { if ((xx - x) ** 2 + (yy - y) ** 2 > r * r || yy < cut) continue; put(xx, yy, yy > y ? SP.cavD : SP.cav); } }
      if (o.spit > 0) { // saliva fills the scoop from the bottom of the cavity
        for (let k = 18; k <= 24; k++) { const [x, y] = pts[k], r = wid(k / 24) * 0.55; for (let yy = Math.floor(y - r); yy <= y + r; yy++) for (let xx = Math.floor(x - r); xx <= x + r; xx++) { if ((xx - x) ** 2 + (yy - y) ** 2 > r * r) continue; if ((k - 18) / 6 < o.spit) put(xx, yy, (xx + yy) % 5 === 0 ? blueL : blue); } }
      }
    }
    return pts;
  };

  // ======================= SCENES =======================
  // S1 hook (0 - 5.04): the cat licking its paw in a sunny room, then the camera pushes into the tongue
  const sceneHook = () => {
    const push = step(H.ease.inOut(pr(wd(0, 'tongue') - 0.1, wd(0, 'scoops') - 0.05)), 10);
    room(push * 30);
    const R0 = 92, R = R0 * (1 + push * 1.6), cx = 135, cy = 238 - push * 150;
    const lick = Math.floor(T * 4) % 2 === 0; // 2-frame lick cycle, 4 per second
    catBody(cx, cy + R * 2.25, R * 0.95, TABBY);
    catHead(cx, cy, R, TABBY, { tongue: push > 0 ? 1 : (lick ? 1 : 0.55), blink: (T % 3.1) > 2.95, look: 0 });
    if (push < 0.3) paw(cx + R * 0.55, cy + R * (lick ? 0.95 : 1.02), R, TABBY);
    // hook text: at full size from frame 0 (different words from the spoken hook)
    if (T < wd(0, 'tongue') - 0.1) {
      const wob = Math.round(Math.sin(T * 6) * 1);
      ctext('NOT', 135, 40 + wob, gold, ink, 24, ink);
      ctext('SANDPAPER', 135, 72 + wob, white, ink, 24, ink);
    }
    if (on(wd(0, '2018')) && T < wd(0, 'tongue') - 0.1) tag('2018', 214, 128, wd(0, '2018'), gold, 16);
    if (on(wd(0, 'scoops'))) { ctext('TINY SCOOPS', 135, 60, gold, ink, 16, ink); for (let k = 0; k < 4; k++) sparkle(60 + k * 50, 112 + (k % 2) * 30, k); }
  };

  // lens view used by S2/S3: grey-blue lab wall, round microscope field of pink tongue tissue
  const LENS = { cx: 135, cy: 236, r: 122 };
  const lab = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, C('#5c6c80'), C('#4a586a'), (y / LH) * 0.8 + (((x >> 3) + (y >> 3)) & 1 ? 0.12 : 0));
    // lens barrel
    disc(LENS.cx, LENS.cy, LENS.r + 10, ink); disc(LENS.cx, LENS.cy, LENS.r + 8, C('#2e2a38')); disc(LENS.cx, LENS.cy, LENS.r + 3, C('#8a8aa0'));
    for (let y = LENS.cy - LENS.r; y <= LENS.cy + LENS.r; y++) for (let x = LENS.cx - LENS.r; x <= LENS.cx + LENS.r; x++) {
      const d = Math.hypot(x - LENS.cx, y - LENS.cy); if (d > LENS.r) continue;
      dput(x, y, C('#f6b8ae'), C('#e898a0'), H.clamp(d / LENS.r) * 0.9 + (((x * 13 + y * 7) % 17) === 0 ? 0.4 : 0));
    }
    // a few small out-of-focus spines in the back
    for (let k = 0; k < 5; k++) { const bx = LENS.cx - 90 + k * 46, by = LENS.cy + 100 - (k % 2) * 8; spinePts(bx, by, 26).forEach(([x, y]) => disc(x, y, 3, C('#f8d8d0'))); }
    // tongue surface line at the bottom of the lens
    for (let x = LENS.cx - LENS.r; x <= LENS.cx + LENS.r; x++) for (let y = LENS.cy + 104; y <= LENS.cy + LENS.r; y++) if (Math.hypot(x - LENS.cx, y - LENS.cy) <= LENS.r) put(x, y, y === LENS.cy + 104 ? C('#c8486a') : C('#e07088'));
    // lens glint
    for (let k = 0; k < 14; k++) if (0.5 > bay(LENS.cx - 80 + k, LENS.cy - 60 - k)) put(LENS.cx - 80 + k, LENS.cy - 60 - k, white);
  };
  const header = (s) => { win(30, 40, 210, 26); ctext(s, 135, 49, white, ink, 8); };

  // S2 (5.04 - 9.2): "solid?" -> 3D scan reveals the hollow scoop
  // S3 (9.2 - 15.45): same spine, ruler 2 mm, curved back like a claw, cup at the tip holds spit
  const sceneLens = () => {
    lab();
    const s3 = T >= PH[2].s - 0.1;
    const grow = step(H.ease.out(pr(PH[2].s - 0.1, PH[2].s + 0.4)), 6);
    const h = 150 + grow * 30, bx = LENS.cx + 34, by = LENS.cy + 106;
    const scanY = H.lerp(LENS.cy - LENS.r, LENS.cy + LENS.r, pr(wd(1, 'until') - 0.1, wd(1, 'scan') + 0.3));
    const scanning = T >= wd(1, 'until') - 0.1;
    const pts = spine(bx, by, h, { hollow: scanning,  spit: pr(wd(4, 'spit') - 0.25, wd(4, 'spit') + 0.35) });
    // the scan reveals the cavity only above the beam while it sweeps: cover the not-yet-scanned part
    if (scanning && !s3 && scanY < LENS.cy + LENS.r) {
      for (let y = Math.ceil(scanY); y <= by + 16; y++) for (let x = 0; x < LW; x++) { const c = get(x, y); if (c[0] === SP.cav[0] && c[1] === SP.cav[1] || c[0] === SP.cavD[0] && c[1] === SP.cavD[1]) put(x, y, (x + y) % 3 ? SP.body : SP.shade); }
      for (let x = LENS.cx - LENS.r; x <= LENS.cx + LENS.r; x++) { if (Math.hypot(x - LENS.cx, scanY - LENS.cy) > LENS.r) continue; put(x, scanY, C('#fff6c0')); put(x, scanY + 1, C('#ffe080')); if (0.5 > bay(x, Math.round(scanY) - 2)) put(x, scanY - 2, C('#fff6c0')); }
    }
    header('MAGNIFIED: 1 SPINE');
    if (!s3) {
      if (on(wd(1, 'solid')) && T < wd(1, 'scan') - 0.1) popText('SOLID?', 135, 380, wd(1, 'solid'), white, 24);
      if (on(wd(1, '3d'))) tag('3D SCAN', 70, 92, wd(1, '3d'), gold, 12);
      if (on(wd(1, 'scan') + 0.2)) popText('HOLLOW!', 135, 378, wd(1, 'scan') + 0.2, gold, 24);
      return;
    }
    // ruler + 2 mm
    if (on(wd(2, 'spines'))) {
      const rx = bx + 42, k = step(pr(wd(2, 'spines') - 0.1, wd(2, 'two')), 8), top = by - h * k;
      rect(rx, Math.round(top), 10, Math.round(by - top), C('#ffe9a8')); for (let y = by; y > top; y -= 6) rect(rx, Math.round(y), (by - y) % 30 === 0 ? 10 : 5, 1, ink);
      rect(rx - 1, Math.round(top), 1, Math.round(by - top), ink); rect(rx + 10, Math.round(top), 1, Math.round(by - top), ink);
    }
    if (on(wd(2, 'two'))) popText('2 MM', 186, 108, wd(2, 'two'), white, 32);
    // curved back like a claw: a curved arrow following the hook + claw icon
    if (on(wd(3, 'curved'))) {
      const k = step(pr(wd(3, 'curved') - 0.1, wd(3, 'claw')), 12), n = Math.floor(k * 20);
      for (let i = 0; i < n; i++) { const u = 0.35 + i / 20 * 0.6, x = bx - h * 0.42 * Math.pow(u, 2.2) - 26, y = by - h * u + h * 0.08 * Math.pow(u, 3) + 6; rect(Math.round(x), Math.round(y), 3, 3, gold); }
      if (on(wd(3, 'claw')) && T < wd(4, 'cup') - 0.1) tag('LIKE A CLAW', 100, 400, wd(3, 'claw'), white, 12);
    }
    // cup at the tip
    const tip = pts[22];
    if (on(wd(4, 'cup'))) {
      const blinkR = Math.floor(T * 6) % 2 ? 22 : 24; for (let a = 0; a < 6.28; a += 0.08) put(tip[0] + Math.cos(a) * blinkR, tip[1] + Math.sin(a) * blinkR, gold);
      tag('CUP', 60, 104, wd(4, 'cup'), gold, 16);
    }
    if (on(wd(4, 'spit'))) { popText('SPIT', 135, 396, wd(4, 'spit'), blueL, 24); for (let k = 0; k < 3; k++) sparkle(tip[0] - 30 + k * 30, tip[1] - 34 + (k % 2) * 6, k); }
  };

  // S4 (15.45 - 24.18): fur cross-section; the tongue drags across, pulls out a tangle, pours saliva to the skin, cooling
  const sceneFur = () => {
    vsky('#ffe8c8', '#ffd0a8', 0, 372);
    const skinY = 372, hairTop = 246;
    // skin layer
    for (let y = skinY; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, C('#f8b8a0'), C('#e89a88'), (y - skinY) / 60 + (((x * 5 + y) % 13) === 0 ? 0.3 : 0));
    rect(0, skinY, LW, 2, C('#c86a5a'));
    // heat shimmer from warm skin until it is cooled
    const cool = pr(wd(8, 'cools') - 0.1, wd(8, 'dries') + 0.2);
    // tongue sweep: moves right -> left from 'lick'; spines hang down, tips reaching the skin
    const sweep = 0, tL = Math.max(0, T - (wd(5, 'lick') - 0.1)), tx0 = Math.round(tL < 1.2 ? 230 - 150 * tL : 50 - 14 * (tL - 1.2));
    // hairs (combed hairs lean the way the tongue went)
    const r = H.rng(21);
    for (let i = 0; i < 46; i++) {
      const hx = 4 + i * 6 + r.int(-1, 1), lean = hx > tx0 + 24 && T > wd(5, 'lick') ? -7 : 0;
      const top = hairTop + r.int(-6, 6), col = i % 3 ? C('#f0a040') : C('#c4702a');
      line(hx, skinY, hx + lean, top, col, 2); put(hx + lean, top - 1, C('#ffd08c'));
    }
    // the tangle: a knot of fur that the spines pull out
    const knotX = 135, gone = tx0 + 116 <= knotX;
    const drawKnot = () => {
      const up = step(pr(wd(6, 'tangles') - 0.2, wd(6, 'tangles') + 0.4), 6), kx = gone ? tx0 + 116 + 18 : knotX, ky = 300 - up * 130;
      if (up >= 1) return;
      const rk = H.rng(4); for (let k = 0; k < 40; k++) { const a = rk() * 6.28, rr = rk() * 15; line(kx + Math.cos(a) * rr, ky + Math.sin(a) * rr * 0.7, kx + Math.cos(a + 2) * rr, ky + Math.sin(a + 2) * rr * 0.7, k % 2 ? C('#9c4e1c') : C('#c4702a'), 2); }
    };
    // tongue band + spines
    if (sweep < 1) {
      const tw = 560;
      for (let y = 150; y < 210; y++) for (let x = tx0; x < tx0 + tw; x++) { const edge = x - tx0 < 20 ? Math.sqrt(1 - ((20 - (x - tx0)) / 20) ** 2) : 1; if ((y - 150) / 60 > edge && y > 180) continue; dput(x, y, C('#f2688a'), C('#c8486a'), (y - 150) / 60 * 0.9); }
      for (let x = tx0; x < tx0 + tw; x++) put(x, 149, ink);
      for (let k = 0; k < 23; k++) {
        const sx = tx0 + 20 + k * 24; if (sx < -20 || sx > LW + 20) continue;
        // spine hangs down and curves back (to the right, opposite to motion), tip near the skin
        const pts = []; for (let j = 0; j <= 48; j++) { const u = j / 48; pts.push([sx + 22 * Math.pow(u, 2.2), 205 + (skinY - 214) * u]); }
        pts.forEach(([x, y], j) => disc(x, y, (1 - j / 48) * 5 + 3, ink)); pts.forEach(([x, y], j) => disc(x, y, (1 - j / 48) * 5 + 2, j > 40 ? C('#d8a0a8') : (j % 12 < 6 ? SP.body : C('#f4e0d4'))));
        const tp = pts[48];
        // saliva drops leave the cups and soak down to the skin
        const ps = pr(wd(7, 'pour') - 0.1, wd(7, 'skin') + 0.2);
        if (ps > 0) { const dy = (Math.floor(T * 12) + k * 3) % 8; rect(Math.round(tp[0]) - 1, Math.round(tp[1]) + dy - 2, 3, 4, blue); put(tp[0], tp[1] + dy - 2, blueL); }
      }
    }
    drawKnot();
    // wet skin after the saliva lands; it evaporates (vapour puffs) and the shimmer stops
    const wet = pr(wd(7, 'pour'), wd(7, 'skin') + 0.4);
    if (wet > 0) for (let x = 0; x < LW; x++) { if (x < tx0 + 24) continue; const a = wet * (1 - cool * 0.8); if (a > bay(x, skinY - 1)) { put(x, skinY - 1, blue); if (a > 0.5 && (x % 3 === 0)) put(x, skinY - 2, blueL); } }
    if (cool > 0) for (let k = 0; k < 10; k++) { const ph = (T * 0.9 + k * 0.37) % 1, x = 14 + k * 26 + Math.sin(ph * 6 + k) * 4, y = skinY - 10 - ph * 120; if (ph < 0.85) { disc(x, y, 3 + ph * 4, C('#ffffff')); disc(x + 3, y - 2, 2 + ph * 3, C('#eef6ff')); } }
    if (cool < 1) for (let k = 0; k < 8; k++) { const ph = (T * 1.4 + k * 0.29) % 1; if (ph > 0.7) continue; const x = 20 + k * 32 + Math.round(Math.sin(T * 8 + k) * 2), y = skinY + 40 + ph * 30; for (let j = 0; j < 8; j++) put(x + Math.round(Math.sin(j * 0.9 + T * 10) * 2), y - j, C('#ff7a5a')); }
    // labels
    header('CROSS-SECTION: FUR');
    if (on(wd(5, 'three'))) popText('x300', 135, 82, wd(5, 'three'), gold, 32);
    if (on(wd(6, 'tangles')) && T < wd(8, 'cools') - 0.1) tag('TANGLES OUT', 135, 404, wd(6, 'tangles'), white, 12);
    if (on(wd(7, 'skin')) && T < wd(8, 'cools') - 0.1) tag('SKIN', 220, 340, wd(7, 'skin'), gold, 12);
    // thermometer drops
    if (on(wd(8, 'cools'))) {
      const tx = 228, ty = 120, lvl = 1 - 0.55 * step(pr(wd(8, 'cools'), wd(8, 'dries') + 0.3), 8);
      rect(tx - 1, ty - 1, 14, 92, ink); rect(tx, ty, 12, 90, white); disc(tx + 6, ty + 96, 11, ink); disc(tx + 6, ty + 96, 9, red);
      rect(tx + 3, Math.round(ty + 90 - 80 * lvl), 6, Math.round(80 * lvl) + 6, red);
      tag('COOLS', 135, 404, wd(8, 'cools'), blueL, 16);
    }
  };

  // S5 (24.18 - 26.52): cat grooming in the room, "hours a day" clock
  const sceneRoom = () => {
    room(0);
    const R = 64, cx = 120, cy = 220, lick = Math.floor(T * 4) % 2 === 0;
    catBody(cx, cy + R * 2.25, R * 0.95, TABBY);
    catHead(cx, cy + (lick ? 2 : 0), R, TABBY, { tongue: lick ? 1 : 0.4, blink: true });
    paw(cx + R * 0.6, cy + R * (lick ? 0.95 : 1.05), R, TABBY);
    header('GROOMING TIME');
    if (on(wd(9, 'hours'))) {
      const cx2 = 210, cy2 = 130; disc(cx2, cy2, 30, ink); disc(cx2, cy2, 27, white); for (let k = 0; k < 12; k++) put(cx2 + Math.cos(k / 12 * 6.28) * 23, cy2 + Math.sin(k / 12 * 6.28) * 23, ink);
      const a = -Math.PI / 2 + T * 6, b = -Math.PI / 2 + T * 0.5; line(cx2, cy2, cx2 + Math.cos(a) * 20, cy2 + Math.sin(a) * 20, ink, 2); line(cx2, cy2, cx2 + Math.cos(b) * 13, cy2 + Math.sin(b) * 13, red, 2);
      popText('~2.5 HRS', 135, 368, wd(9, 'hours'), gold, 24); ctext('A DAY', 135, 400, white, ink, 16, ink);
    }
  };

  // S6 (26.52 - 29.12): tiger vs house cat, battle screen: spines the same size
  const sceneVS = () => {
    vsky('#8ec8e8', '#f4e2b0', 0, 300);
    // savanna grass bands
    for (let y = 300; y < LH; y++) for (let x = 0; x < LW; x++) { const band = Math.floor((y - 300) / (6 + (y - 300) * 0.1)) & 1; put(x, y, band ? C('#c8a44a') : C('#b8923c')); if (((x * 7 + y * 13) % 29) === 0) put(x, y, C('#8a6a2a')); }
    for (let x = 0; x < LW; x++) put(x, 300, C('#7a8a3a'));
    // acacia silhouette
    rect(212, 250, 4, 50, C('#6a5a3a')); ell(214, 246, 34, 8, C('#5a7a3a'));
    const bob = Math.round(Math.sin(T * 6) * 2);
    catHead(80, 200 + bob, 64, TIGER, { look: 1 });
    catHead(206, 230 - bob, 38, TABBY, { look: -1 });
    tag('TIGER', 80, 290, CUT.vs + 0.1, white, 12); tag('HOUSE CAT', 206, 290, CUT.vs + 0.1, white, 8);
    ctext('VS', 206, 150, red, ink, 16, ink);
    // spine cards under each
    if (on(wd(10, 'spines'))) {
      [[80, 330], [206, 330]].forEach(([x, y], i) => { if (!swin(x - 36, y, 72, 76, wd(10, 'spines') + i * 0.15)) return; spine(x + 10, y + 66, 52, { hollow: true }); text('2MM', x - 30, y + 6, gold, ink, 8); });
    }
    if (on(wd(10, 'same'))) { popText('SAME SIZE!', 135, 96, wd(10, 'same'), gold, 24); for (let k = 0; k < 5; k++) sparkle(30 + k * 52, 132 + (k % 2) * 12, k); }
  };

  // S7 (29.12 - 32.5): the Persian, fur too deep for the spines to reach the skin
  const scenePersian = () => {
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) dput(x, y, C('#c8b4d8'), C('#b49ec8'), (y / LH) * 0.8 + ((((x >> 4) + (y >> 4)) & 1) ? 0.15 : 0));
    // velvet cushion
    shapes([{ e: [135, 320, 120, 40], c: C('#a8423a'), d: C('#7c2a28'), l: 0.1 }]); for (let k = -1; k <= 1; k += 2) { disc(135 + k * 112, 344, 6, gold); }
    const breathe = Math.round(Math.sin(T * 3) * 2);
    catHead(135, 210 + breathe, 70, PERSIAN, { fluff: 1, squint: true, blink: (T % 2.4) > 2.25 });
    header('ONE CAT IS DIFFERENT');
    // inset: fur depth vs spine length
    if (on(wd(11, 'fur'))) {
      if (swin(16, 360, 238, 64, wd(11, 'fur'))) {
        rect(26, 412, 218, 4, C('#f8b8a0'));
        for (let x = 30; x < 240; x += 4) line(x, 412, x + 2, 368, C('#e8e0d8'), 2);
        // a spine dipping in, stopping short of the skin
        const dip = step(pr(wd(11, 'too'), wd(11, 'reach')), 6), sx = 180;
        for (let j = 0; j <= 10; j++) { const u = j / 10; disc(sx + 10 * u * u, 362 + 22 * u * dip, (1 - u) * 3 + 2, ink); }
        for (let j = 0; j <= 10; j++) { const u = j / 10; disc(sx + 10 * u * u, 362 + 22 * u * dip, (1 - u) * 3 + 1, SP.body); }
        text('FUR', 30, 366, white, ink, 8);
        if (on(wd(11, 'reach'))) { line(196, 392, 208, 404, red, 3); line(208, 392, 196, 404, red, 3); }
      }
    }
    if (on(wd(11, 'thick'))) popText('TOO THICK', 135, 84, wd(11, 'thick'), white, 24);
    if (on(wd(12, 'persian'))) tag('PERSIAN', 135, 118, wd(12, 'persian'), gold, 16);
  };

  // S8 (32.5 - end): back in the room, the cat licks your hand; RPG choice for the comments (loops to the hook)
  const sceneEnd = () => {
    room(0);
    const R = 92, cx = 118, cy = 214, lick = Math.floor(T * 4) % 2 === 0;
    catBody(cx, cy + R * 2.25, R * 0.95, TABBY);
    // your hand comes in from the right
    const hx = Math.round(H.lerp(300, 178, step(H.ease.out(pr(CUT.end, wd(13, 'licks'))), 8))), hy = cy + R * 0.82;
    const skin = C('#f2c09a'), skinD = C('#d8a07a');
    shapes([{ e: [hx + 60, hy + 6, 70, 26], c: skin, d: skinD, l: 0.2 }, { e: [hx + 4, hy - 4, 26, 11], c: skin, d: skinD, l: 0.3 }, { e: [hx + 6, hy + 14, 24, 10], c: skin, d: skinD, l: 0.3 }]);
    rect(hx + 110, hy - 20, 60, 52, C('#4a6ab8'));
    catHead(cx, cy + (lick ? 2 : 0), R, TABBY, { tongue: lick ? 1 : 0.5, happy: !lick, look: 1 });
    if (lick) for (let k = 0; k < 3; k++) sparkle(hx - 6 + k * 12, hy - 22 - (k % 2) * 8, k);
    // header recalls the hook
    win(30, 40, 210, 26); ctext('YOUR CAT LICKS YOU...', 135, 49, white, ink, 8);
    // choice menu
    if (swin(14, 356, 242, 66, wd(14, 'is') - 0.1)) {
      text('IS IT...', 26, 364, gold, ink, 8);
      if (on(wd(14, 'cleaning'))) text('CLEANING ME', 46, 378, white, ink, 12);
      if (on(wd(14, 'saying'))) text("I'M DIRTY", 46, 398, white, ink, 12);
      const sel = T < wd(14, 'saying') - 0.1 ? 0 : (Math.floor(T * 2) % 2);
      if (on(wd(14, 'cleaning'))) hand(24 + (Math.floor(T * 6) % 2), 378 + sel * 20);
    }
    if (on(wd(14, 'dirty') + 0.3)) { const b = Math.floor(T * 3) % 2; ctext('COMMENT!', 135, 86, b ? gold : white, ink, 16, ink); }
  };

  // ---------- SNES transitions ----------
  const mosaic = (n) => { if (n <= 1) return; for (let by = 0; by < LH; by += n) for (let bx = 0; bx < LW; bx += n) { const sx = Math.min(LW - 1, bx + (n >> 1)), sy = Math.min(LH - 1, by + (n >> 1)), si = (sy * LW + sx) * 4; for (let y = by; y < Math.min(LH, by + n); y++) for (let x = bx; x < Math.min(LW, bx + n); x++) { const i = (y * LW + x) * 4; buf[i] = buf[si]; buf[i + 1] = buf[si + 1]; buf[i + 2] = buf[si + 2]; } } };
  const swirl = (k) => { const src = buf.slice(); for (let y = 0; y < LH; y++) { const off = Math.round(Math.sin(y * 0.2 + T * 30) * k * 40); for (let x = 0; x < LW; x++) { const sx = ((x + off) % LW + LW) % LW, si = (y * LW + sx) * 4, i = (y * LW + x) * 4; for (let c = 0; c < 3; c++) buf[i + c] = src[si + c] + (255 - src[si + c]) * k * 0.55; } } };
  const iris = (k, cx, cy) => { const R = Math.round(k * 300); for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) if ((x - cx) ** 2 + (y - cy) ** 2 > R * R) { const i = (y * LW + x) * 4; buf[i] = 20; buf[i + 1] = 14; buf[i + 2] = 30; } };

  function explainer(ctx, W, H_, t) {
    T = Math.floor(t * 12) / 12; // 12 fps game tick
    buf.fill(0);
    const sc = T < CUT.lab ? sceneHook : T < CUT.fur ? sceneLens : T < CUT.room ? sceneFur : T < CUT.vs ? sceneRoom : T < CUT.persian ? sceneVS : T < CUT.end ? scenePersian : sceneEnd;
    sc();
    const near = (c, w = 0.25) => Math.abs(T - c) < w;
    if (near(CUT.lab)) mosaic(Math.round(16 - Math.abs(T - CUT.lab) / 0.25 * 15));
    if (near(CUT.fur)) swirl(1 - Math.abs(T - CUT.fur) / 0.25);
    if (near(CUT.room)) iris(Math.abs(T - CUT.room) / 0.25, 135, 240);
    if (near(CUT.vs)) swirl(1 - Math.abs(T - CUT.vs) / 0.25);
    if (near(CUT.persian)) mosaic(Math.round(16 - Math.abs(T - CUT.persian) / 0.25 * 15));
    if (near(CUT.end)) iris(Math.abs(T - CUT.end) / 0.25, 135, 240);
    // screen flash on the HOLLOW! reveal and SAME SIZE!
    [wd(1, 'scan') + 0.2, wd(10, 'same')].forEach((f) => { if (T >= f - 0.1 && T < f) for (let i = 0; i < buf.length; i += 4) { buf[i] = Math.min(255, buf[i] + 90); buf[i + 1] = Math.min(255, buf[i + 1] + 80); buf[i + 2] = Math.min(255, buf[i + 2] + 60); } });
    if (!explainer.lc) { explainer.lc = document.createElement('canvas'); explainer.lc.width = LW; explainer.lc.height = LH; }
    const lx = explainer.lc.getContext('2d');
    lx.putImageData(new ImageData(buf, LW, LH), 0, 0);
    ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(explainer.lc, 0, 0, W, H_); ctx.restore();
  }

  // ================= SOUND: SNES chip palette, cues on the same ticks as the picture =================
  function scoreSound(k) {
    const sq = (t, f, dur, gain, pan) => k.tone(t, { f, type: 'square', dur, gain, a: 0.001, hold: dur * 0.6, pan });
    const tri = (t, f, dur, gain, pan) => k.tone(t, { f, type: 'triangle', dur, gain, a: 0.002, hold: dur * 0.6, pan });
    const opn = (t0) => [0, 1, 2, 3].forEach((i) => k.withMinor(() => tri(t0 - 0.1 + i / 12, ['C5', 'E5', 'G5', 'C6'][i], 0.05, 0.1))); // window steps
    k.play('select', 0.02, { gain: 0.7, minor: true });
    // lick cycle in the hook: soft wet blips (minor)
    for (let t = 0; t < wd(0, 'tongue') - 0.1; t += 0.5) k.withMinor(() => k.noise(t, { dur: 0.05, filter: 'bandpass', f: 1800, q: 3, gain: 0.06 }));
    opn(wd(0, '2018')); k.play('blip', wd(0, '2018') - 0.05, { f: 'A5', gain: 0.8 });
    // push-in: rising steps
    for (let i = 0; i < 10; i++) k.withMinor(() => sq(wd(0, 'tongue') - 0.1 + i * (wd(0, 'scoops') - wd(0, 'tongue')) / 10, 400 * Math.pow(2, i / 8), 0.05, 0.03));
    k.play('sparkle', wd(0, 'scoops') - 0.1, { n: 5, gain: 0.6 });
    // mosaic cut
    for (let f = -3; f <= 3; f++) { const n = Math.round(16 - Math.abs(f / 12) / 0.25 * 15); if (n > 1) k.withMinor(() => sq(CUT.lab + f / 12, 1500 / Math.sqrt(n), 0.07, 0.035)); }
    k.play('error', wd(1, 'solid') - 0.05, { f: 'E4', gain: 0.35 });
    opn(wd(1, '3d'));
    k.noise(wd(1, 'until') - 0.1, { dur: wd(1, 'scan') + 0.3 - wd(1, 'until'), filter: 'bandpass', f: [[0, 600], [0.8, 2400]], q: 2, gain: 0.05 });
    k.play('stamp', wd(1, 'scan') + 0.1, { gain: 0.8 }); k.play('powerup', wd(1, 'scan') + 0.12, { gain: 0.5 });
    for (let i = 0; i < 8; i++) k.withMinor(() => sq(wd(2, 'spines') - 0.1 + i * (wd(2, 'two') - wd(2, 'spines')) / 8, 700 + i * 90, 0.03, 0.03));
    k.play('coin', wd(2, 'two') - 0.05, { gain: 0.9 });
    for (let i = 0; i < 12; i += 2) k.withMinor(() => tri(wd(3, 'curved') - 0.1 + i * (wd(3, 'claw') - wd(3, 'curved')) / 12, 500 + i * 40, 0.04, 0.08));
    opn(wd(3, 'claw')); opn(wd(4, 'cup')); k.play('blip', wd(4, 'cup') - 0.05, { f: 'E6', gain: 0.8 });
    k.tone(wd(4, 'spit') - 0.15, { f: [[0, 300], [0.18, 900]], type: 'sine', dur: 0.22, gain: 0.18 }); k.play('sparkle', wd(4, 'spit'), { n: 4, gain: 0.5 });
    // swirl cut into the fur
    k.play('whoosh', CUT.fur - 0.25, { dur: 0.5, gain: 0.6 });
    k.play('swish', wd(5, 'lick') - 0.1, { dur: 0.5, gain: 0.7 }); k.play('swish', wd(6, 'pull') - 0.1, { dur: 0.6, gain: 0.5 });
    k.play('coin', wd(5, 'three') - 0.05, { gain: 0.9 });
    opn(wd(6, 'tangles')); k.play('pop', wd(6, 'tangles') - 0.05, { f: 500, gain: 0.7 });
    for (let i = 0; i < 6; i++) k.withMinor(() => k.tone(wd(7, 'pour') + i * 0.2, { f: [[0, 900 + i * 60], [0.06, 400]], type: 'sine', dur: 0.08, gain: 0.07 }));
    opn(wd(7, 'skin'));
    for (let i = 0; i < 8; i++) k.withMinor(() => sq(wd(8, 'cools') + i * (wd(8, 'dries') + 0.3 - wd(8, 'cools')) / 8, 1200 - i * 90, 0.04, 0.03));
    opn(wd(8, 'cools'));
    // iris to the room, clock
    k.play('jump', CUT.room - 0.1, { gain: 0.4, minor: true });
    for (let i = 0; i < 6; i++) k.play('tick', wd(9, 'hours') + i * 0.25, { gain: 0.6, minor: true });
    k.play('coin', wd(9, 'hours') - 0.05, { gain: 0.8 });
    // battle screen
    k.play('whoosh', CUT.vs - 0.25, { dur: 0.5, gain: 0.6 }); sq(CUT.vs + 0.05, 'A4', 0.12, 0.05); sq(CUT.vs + 0.18, 'E5', 0.16, 0.05);
    opn(wd(10, 'spines')); opn(wd(10, 'spines') + 0.15);
    k.play('powerup', wd(10, 'same') - 0.05, { gain: 0.7 }); k.play('sparkle', wd(10, 'same'), { n: 6, gain: 0.6 });
    // persian
    for (let f = -3; f <= 3; f++) { const n = Math.round(16 - Math.abs(f / 12) / 0.25 * 15); if (n > 1) k.withMinor(() => sq(CUT.persian + f / 12, 1500 / Math.sqrt(n), 0.07, 0.035)); }
    opn(wd(11, 'fur')); k.play('hurt', wd(11, 'reach') - 0.05, { gain: 0.6 }); k.play('error', wd(11, 'thick') - 0.05, { f: 'A3', gain: 0.4 });
    opn(wd(12, 'persian')); k.play('ding', wd(12, 'persian'), { f: 'G5', gain: 0.3 });
    // ending: dialog, choices typed, cursor
    k.play('jump', CUT.end - 0.1, { gain: 0.4, minor: true });
    opn(wd(14, 'is') - 0.1);
    k.play('text', wd(14, 'cleaning') - 0.1, { n: 11, rate: 0.03, gain: 1, minor: true });
    k.play('text', wd(14, 'saying') - 0.1, { n: 9, rate: 0.03, gain: 1, minor: true });
    for (let t = wd(14, 'saying'); t < DURATION; t += 0.5) k.play('select', t, { gain: 0.4, minor: true });
    k.play('success', wd(14, 'dirty') + 0.3, { f: 'C6', gain: 0.4 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W0; window.VIDEO_H = H0;
})();
