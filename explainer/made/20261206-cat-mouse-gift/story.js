(function () {
  'use strict';
  // ---------- Zorbly low-poly retro 3D (PS1 / Sims look) faked in Canvas 2D ----------
  // A tiny software "3D" pipeline: flat-shaded polygons + affine-mapped pixel textures, painter-sorted, drawn into a
  // 360x640 buffer with integer vertex snapping, then scaled x3 with imageSmoothingEnabled=false. 2D pop-ups, the hook
  // and the word-synced captions are drawn crisp on top. Pure function of t.
  const W = 1080, HH = 1920, LW = 360, LH = 640, SC = 3, TAU = Math.PI * 2;
  const P_ = [{"s":0.25,"e":2.1,"text":"Your cat thinks you're a terrible hunter.","words":[["your",0.25],["cat",0.47],["thinks",0.64],["youre",0.98],["a",1.26],["terrible",1.31],["hunter",1.76]]},{"s":2.48,"e":3.86,"text":"It's watched you for years.","words":[["its",2.48],["watched",2.68],["you",3.14],["for",3.34],["years",3.53]]},{"s":4.3,"e":6.06,"text":"You've never caught a single mouse.","words":[["youve",4.3],["never",4.62],["caught",4.93],["a",5.31],["single",5.37],["mouse",5.75]]},{"s":6.47,"e":8.46,"text":"You just open a cold box and eat.","words":[["you",6.47],["just",6.71],["open",7.03],["a",7.34],["cold",7.42],["box",7.74],["and",7.98],["eat",8.22]]},{"s":8.81,"e":11.06,"text":"In the wild, mother cats carry prey home","words":[["in",8.81],["the",8.95],["wild",9.16],["mother",9.44],["cats",9.86],["carry",10.14],["prey",10.49],["home",10.78]]},{"s":11.06,"e":12.81,"text":"to teach their kittens to hunt.","words":[["to",11.06],["teach",11.2],["their",11.55],["kittens",11.9],["to",12.39],["hunt",12.53]]},{"s":13.2,"e":15.75,"text":"So scientists think your cat may see you","words":[["so",13.2],["scientists",13.36],["think",14.13],["your",14.52],["cat",14.82],["may",15.06],["see",15.29],["you",15.52]]},{"s":16.11,"e":17.6,"text":"as one big, slow, hopeless kitten.","words":[["as",16.11],["one",16.23],["big",16.4],["slow",16.57],["hopeless",16.8],["kitten",17.26]]},{"s":18.05,"e":20.23,"text":"That mouse on your pillow isn't a prank.","words":[["that",18.05],["mouse",18.33],["on",18.68],["your",18.82],["pillow",19.11],["isnt",19.53],["a",19.81],["prank",19.88]]},{"s":20.69,"e":22.04,"text":"It's dinner. And homework.","words":[["its",20.69],["dinner",20.89],["and",21.3],["homework",21.5]]},{"s":22.4,"e":23.3,"text":"All because...","words":[["all",22.4],["because",22.67]]}];
  const BEATS = P_.map((p) => ({ t: p.s, e: p.e, text: p.text }));
  const DURATION = P_[P_.length - 1].e + 0.4;
  const w = (i, word, nth = 1) => { let k = 0; for (const x of P_[i].words) if (x[0] === word && ++k === nth) return x[1]; throw new Error('no word ' + word); };
  const FONT = '"Fredoka"';
  const q12 = (t) => Math.floor(t * 12 + 1e-6) / 12; // stiff puppet steps
  const stepf = (t, hz) => Math.floor(t * hz + 1e-6);
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

  // ---------- vectors / matrices (3x4 affine) ----------
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const lerp3 = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
  const I = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
  function mm(a, b) { const o = new Array(12); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) o[r * 4 + c] = a[r * 4] * b[c] + a[r * 4 + 1] * b[4 + c] + a[r * 4 + 2] * b[8 + c] + (c === 3 ? a[r * 4 + 3] : 0); return o; }
  const M = (...ms) => ms.reduce(mm);
  const T = (x, y, z) => [1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z];
  const S = (x, y, z) => [x, 0, 0, 0, 0, y == null ? x : y, 0, 0, 0, 0, z == null ? x : z, 0];
  const RX = (a) => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0]; };
  const RY = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0]; };
  const RZ = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, -s, 0, 0, s, c, 0, 0, 0, 0, 1, 0]; };
  const ap = (m, p) => [m[0] * p[0] + m[1] * p[1] + m[2] * p[2] + m[3], m[4] * p[0] + m[5] * p[1] + m[6] * p[2] + m[7], m[8] * p[0] + m[9] * p[1] + m[10] * p[2] + m[11]];
  const apd = (m, p) => [m[0] * p[0] + m[1] * p[1] + m[2] * p[2], m[4] * p[0] + m[5] * p[1] + m[6] * p[2], m[8] * p[0] + m[9] * p[1] + m[10] * p[2]];

  const _rgb = {};
  const rgb = (c) => (Array.isArray(c) ? c : _rgb[c] || (_rgb[c] = H.hex(c)));

  // ---------- pixel textures ----------
  function mk(wd, ht, fn) {
    const c = document.createElement('canvas'); c.width = wd; c.height = ht; const x = c.getContext('2d'); fn(x, wd, ht);
    const d = x.getImageData(0, 0, wd, ht).data; let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
    c.avg = [r / n, g / n, b / n]; return c;
  }
  const px = (x) => (c, X, Y, wd = 1, ht = 1) => { x.fillStyle = c; x.fillRect(X, Y, wd, ht); };
  function speck(x, wd, ht, cols, n, seed) { const r = H.rng(seed); for (let i = 0; i < n; i++) { x.fillStyle = r.pick(cols); x.fillRect(r.int(0, wd - 1), r.int(0, ht - 1), 1, 1); } }
  const SKIN = '#E7B894', SKIN2 = '#D29F7B', HAIR = '#5A3A22';
  const TX = {};
  function buildTex() {
    TX.wood = mk(32, 32, (x) => { const d = px(x), r = H.rng(11); d('#8D6E53', 0, 0, 32, 32); for (let row = 0; row < 4; row++) { d(['#97775B', '#86684E', '#91715A', '#7F6249'][row], 0, row * 8, 32, 7); d('#6B523D', 0, row * 8 + 7, 32, 1); d('#6B523D', (row * 13 + 5) % 32, row * 8, 1, 7); } for (let i = 0; i < 40; i++) d(r.chance(0.5) ? '#7A5F47' : '#A08064', r.int(0, 30), r.int(0, 31), r.int(1, 3), 1); });
    TX.wall = mk(32, 32, (x) => { const d = px(x); d('#E5E7DC', 0, 0, 32, 32); for (let i = 0; i < 4; i++) d('#D7DCCB', i * 8 + 3, 0, 2, 32); speck(x, 32, 32, ['#DDE0D2', '#ECEEE4'], 60, 5); });
    TX.wallS = mk(32, 32, (x) => { const d = px(x); d('#7FA48F', 0, 0, 32, 32); speck(x, 32, 32, ['#789C88', '#86AB96'], 120, 6); d('#6D947F', 0, 30, 32, 2); });
    TX.sage = mk(32, 32, (x) => { const d = px(x), r = H.rng(3); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { d(r.pick(['#6D947F', '#739A85', '#688E7A', '#7AA08B']), i * 8, j * 8, 8, 8); d('#557A68', i * 8, j * 8, 8, 1); d('#557A68', i * 8, j * 8, 1, 8); d('#8FB5A0', i * 8 + 2, j * 8 + 2, 2, 1); } });
    TX.check = mk(32, 32, (x) => { const d = px(x); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) d((i + j) % 2 ? '#EFE8D2' : '#C0714F', i * 8, j * 8, 8, 8); speck(x, 32, 32, ['#E6DEC6', '#B76A49'], 50, 9); });
    TX.carpet = mk(32, 32, (x) => { const d = px(x); d('#B9A68A', 0, 0, 32, 32); speck(x, 32, 32, ['#AD9A7E', '#C4B296', '#B29F83'], 420, 13); });
    TX.plaid = mk(16, 16, (x) => { const d = px(x); d('#3F7CAC', 0, 0, 16, 16); d('#2C5F8A', 0, 3, 16, 3); d('#2C5F8A', 0, 11, 16, 3); x.globalAlpha = 0.55; d('#24517A', 3, 0, 3, 16); d('#24517A', 11, 0, 3, 16); x.globalAlpha = 1; d('#F2C94C', 0, 8, 16, 1); d('#F2C94C', 8, 0, 1, 16); });
    const tabby = (base, st, seed) => mk(16, 16, (x) => { const d = px(x), r = H.rng(seed); d(base, 0, 0, 16, 16); for (const y of [2, 7, 12]) for (let i = 0; i < 16; i += 2) d(st, i, y + (r.chance(0.5) ? 0 : 1), 2, 2); });
    TX.tabbyO = tabby('#D08A4A', '#9A5A28', 21); TX.tabbyG = tabby('#A68A68', '#4A3B2C', 22);
    TX.denim = mk(8, 8, (x) => { const d = px(x); d('#4A6FA5', 0, 0, 8, 8); speck(x, 8, 8, ['#4466A0', '#5379B0', '#3F6296'], 26, 31); });
    TX.shirt = mk(16, 16, (x) => { const d = px(x); d('#E9E4D4', 0, 0, 16, 16); for (let y = 0; y < 16; y += 4) d('#2E8C8A', 0, y, 16, 2); });
    TX.pj = mk(16, 16, (x) => { const d = px(x); d('#BFD8EE', 0, 0, 16, 16); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) d('#7FA6CE', i * 4 + (j % 2) * 2, j * 4 + 1, 1, 1); });
    TX.grass = mk(32, 32, (x) => { const d = px(x); d('#89B838', 0, 0, 32, 32); speck(x, 32, 32, ['#7BA82F', '#9CCB45', '#80AE33', '#93C23F'], 380, 41); });
    TX.bark = mk(8, 16, (x) => { const d = px(x); d('#7A5A3C', 0, 0, 8, 16); d('#654A30', 2, 0, 1, 16); d('#8B6A49', 5, 3, 1, 9); d('#654A30', 6, 0, 1, 7); });
    TX.leaf = mk(16, 16, (x) => { const d = px(x); d('#3F8F3A', 0, 0, 16, 16); speck(x, 16, 16, ['#4FA045', '#357F33', '#5DB04E'], 90, 43); });
    TX.rug = mk(16, 16, (x) => { const d = px(x); d('#A64B3C', 0, 0, 16, 16); d('#E9D8A6', 1, 1, 14, 1); d('#E9D8A6', 1, 14, 14, 1); d('#E9D8A6', 1, 1, 1, 14); d('#E9D8A6', 14, 1, 1, 14); for (let i = 0; i < 3; i++) { d('#E9D8A6', 4 + i * 3, 7, 2, 2); d('#2E8C8A', 4 + i * 3, 4, 2, 1); d('#2E8C8A', 4 + i * 3, 11, 2, 1); } });
    const win = (top, bot, body) => mk(16, 18, (x) => { const d = px(x); for (let y = 0; y < 18; y++) { const m = H.mix(top, bot, y / 17); d(`rgb(${m[0] | 0},${m[1] | 0},${m[2] | 0})`, 0, y, 16, 1); } body(d); d('#F4F1E6', 7, 0, 2, 18); d('#F4F1E6', 0, 8, 16, 2); });
    TX.winDawn = win('#F29E6B', '#FBDc93'.replace('c', 'C'), (d) => { d('#FFF3B0', 3, 12, 5, 4); d('#FFFBE0', 4, 11, 3, 1); });
    TX.winDay = win('#4DB1EE', '#A9DDF6', (d) => { d('#FFE36B', 10, 2, 4, 4); d('#fff', 2, 11, 5, 2); d('#fff', 3, 10, 3, 1); });
    TX.winNight = win('#141C44', '#2A3668', (d) => { d('#F4F1D0', 10, 2, 4, 4); d('#141C44', 12, 2, 2, 2); d('#fff', 3, 4, 1, 1); d('#fff', 5, 13, 1, 1); d('#fff', 12, 12, 1, 1); d('#fff', 2, 11, 1, 1); });
    TX.fridgeIn = mk(16, 32, (x) => { const d = px(x); d('#FFF4B8', 0, 0, 16, 32); for (const y of [8, 16, 24]) d('#D9CF95', 0, y, 16, 1); d('#F4F4F4', 2, 2, 3, 6); d('#3F7CAC', 2, 4, 3, 2); d('#E2574C', 7, 5, 3, 3); d('#F2C94C', 11, 4, 4, 4); d('#7CB342', 2, 12, 5, 4); d('#E08A3C', 9, 12, 3, 4); d('#F4F4F4', 3, 19, 4, 5); d('#B5651D', 9, 20, 5, 4); d('#8E44AD', 2, 27, 3, 4); d('#E2574C', 8, 28, 6, 3); });
    TX.fishPic = mk(12, 10, (x) => { const d = px(x); d('#BFE3F2', 0, 0, 12, 10); d('#E8833A', 3, 4, 5, 3); d('#E8833A', 8, 3, 2, 5); d('#111', 4, 5, 1, 1); d('#7A5A3C', 0, 0, 12, 1); d('#7A5A3C', 0, 9, 12, 1); d('#7A5A3C', 0, 0, 1, 10); d('#7A5A3C', 11, 0, 1, 10); });
    const chalkMouse = (x, ox, oy) => { x.fillRect(ox + 2, oy + 3, 7, 1); x.fillRect(ox + 2, oy + 7, 7, 1); x.fillRect(ox + 1, oy + 4, 1, 3); x.fillRect(ox + 9, oy + 4, 2, 1); x.fillRect(ox + 11, oy + 5, 1, 1); x.fillRect(ox + 9, oy + 6, 2, 1); x.fillRect(ox + 7, oy + 1, 2, 2); x.fillRect(ox - 3, oy + 5, 4, 1); x.fillRect(ox - 4, oy + 3, 1, 2); x.fillRect(ox + 9, oy + 4, 1, 1); };
    TX.board = mk(48, 32, (x) => { const d = px(x); d('#8D6E53', 0, 0, 48, 32); d('#2F5D46', 2, 2, 44, 28); speck(x, 48, 32, ['#356650'], 60, 51); d('#8D6E53', 0, 0, 48, 2); d('#8D6E53', 0, 30, 48, 2); d('#8D6E53', 0, 0, 2, 32); d('#8D6E53', 46, 0, 2, 32); x.fillStyle = '#F2F0E4'; chalkMouse(x, 26, 8); x.fillRect(6, 12, 9, 1); x.fillRect(13, 10, 1, 5); x.fillRect(14, 11, 1, 3); x.fillRect(15, 12, 1, 1); x.fillStyle = '#F2C94C'; x.fillRect(6, 22, 14, 1); x.fillRect(24, 22, 10, 1); x.fillRect(6, 25, 20, 1); x.fillStyle = '#F2F0E4'; x.fillRect(7, 5, 3, 1); x.fillRect(6, 6, 1, 3); x.fillRect(10, 6, 1, 3); x.fillRect(7, 9, 3, 1); });
    TX.board2 = mk(48, 32, (x) => { const d = px(x); d('#8D6E53', 0, 0, 48, 32); d('#2F5D46', 2, 2, 44, 28); speck(x, 48, 32, ['#356650'], 60, 52); x.fillStyle = '#F2F0E4'; x.font = 'bold 10px sans-serif'; x.textBaseline = 'top'; x.fillText('HUNT', 5, 3); x.fillStyle = '#F2C94C'; x.fillText('101', 30, 12); x.fillStyle = '#F2F0E4'; chalkMouse(x, 12, 17); x.fillRect(5, 27, 22, 1); });
    TX.books = mk(16, 8, (x) => { const d = px(x); ['#C0392B', '#2E8C8A', '#F2C94C', '#8E44AD', '#E9E4D4', '#3F7CAC', '#C0714F', '#4FA045'].forEach((c, i) => d(c, i * 2, i % 3 === 1 ? 1 : 0, 2, 8)); });
    TX.pizza = mk(8, 8, (x) => { const d = px(x); d('#F4C95A', 0, 0, 8, 8); d('#C0392B', 2, 2, 2, 2); d('#C0392B', 5, 4, 2, 2); d('#C98A4A', 0, 0, 8, 2); });
    TX.paper = mk(8, 8, (x) => { const d = px(x); d('#FAF7EC', 0, 0, 8, 8); d('#6B7A8C', 1, 2, 5, 1); d('#6B7A8C', 1, 4, 6, 1); d('#C0392B', 5, 6, 2, 1); });
    TX.chips = mk(8, 8, (x) => { const d = px(x); d('#D9372B', 0, 0, 8, 8); d('#F2C94C', 1, 2, 6, 3); d('#fff', 2, 3, 4, 1); });
    const face = (kind) => mk(16, 16, (x) => {
      const d = px(x); d(SKIN, 0, 0, 16, 16); d(HAIR, 0, 0, 16, 2); d(HAIR, 0, 2, 2, 3); d(HAIR, 14, 2, 2, 3);
      const by = kind === 'shock' ? 4 : 5; d('#4a2f1c', 3, by, 3, 1); d('#4a2f1c', 10, by, 3, 1);
      if (kind === 'sleep') { d('#3b2a20', 3, 8, 3, 1); d('#3b2a20', 10, 8, 3, 1); d(SKIN2, 7, 9, 2, 2); d('#8a3b34', 7, 12, 2, 2); return; }
      if (kind === 'shock') { d('#fff', 3, 6, 3, 3); d('#fff', 10, 6, 3, 3); d('#111', 4, 7, 1, 1); d('#111', 11, 7, 1, 1); d(SKIN2, 7, 9, 2, 1); d('#5a1f1f', 6, 11, 4, 3); return; }
      d('#fff', 3, 7, 3, 2); d('#fff', 10, 7, 3, 2); d('#111', 4, 7, 1, 2); d('#111', 11, 7, 1, 2);
      if (kind === 'kitten') { d('#F09AA0', 7, 9, 2, 1); d('#7a2e2a', 6, 12, 4, 1); d('#7a2e2a', 7, 11, 2, 1); for (const y of [10, 12]) { d('#fff', 1, y, 3, 1); d('#fff', 12, y, 3, 1); } d('#F3A9A0', 2, 9, 2, 1); d('#F3A9A0', 12, 9, 2, 1); return; }
      d(SKIN2, 7, 9, 2, 2);
      if (kind === 'chewA') d('#7a2e2a', 6, 12, 4, 1); else if (kind === 'chewB') { d('#7a2e2a', 6, 11, 3, 2); d(SKIN2, 11, 10, 2, 2); } else d('#7a2e2a', 6, 12, 4, 1);
    });
    for (const k of ['neutral', 'sleep', 'shock', 'chewA', 'chewB', 'kitten']) TX['f_' + k] = face(k);
    TX.dither = mk(LW, LH, (x) => { x.fillStyle = 'rgba(0,0,0,0.045)'; for (let y = 0; y < LH; y++) for (let xx = (y % 2); xx < LW; xx += 2) x.fillRect(xx, y, 1, 1); });
  }

  // ---------- scene: collect faces, then project, sort and draw ----------
  function Scene() { this.F = []; this.L = []; this.m = I; this.st = []; this.layer = 4; this.bias = 0; }
  Scene.prototype.at = function (m, fn) { this.st.push(this.m); this.m = mm(this.m, m); fn(); this.m = this.st.pop(); };
  const newell = (p) => { let n = [0, 0, 0]; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; n[0] += (a[1] - b[1]) * (a[2] + b[2]); n[1] += (a[2] - b[2]) * (a[0] + b[0]); n[2] += (a[0] - b[0]) * (a[1] + b[1]); } return norm(n); };
  const cen = (p) => { let c = [0, 0, 0]; for (const q of p) c = add(c, q); return mul(c, 1 / p.length); };
  const same = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 1e-7;
  function pushFace(sc, wpts, n, o, f) {
    const k = sc.F.length;
    sc.F.push({ w: wpts, n, c: cen(wpts), col: rgb((f && f.col) || o.col || '#ff00ff'), tex: f && f.tex !== undefined ? f.tex : o.tex, uv: f && f.uv, bias: (o.bias || 0) + sc.bias, layer: o.layer == null ? sc.layer : o.layer, unlit: o.unlit, two: o.two,
      j: (((k * 2654435761) >>> 0) % 1000 / 1000 - 0.5) * (o.jit == null ? 0.07 : o.jit) });
  }
  // convex mesh: face normals are pointed away from the mesh centre, so winding never matters
  function mesh(sc, F, o = {}) {
    const m = sc.m, all = []; let c = [0, 0, 0], n = 0;
    for (const f of F) {
      let pts = f.p, uv = f.uv;
      const keep = pts.map((p, i) => !same(p, pts[(i + 1) % pts.length]));
      if (keep.includes(false)) { if (uv) uv = uv.filter((_, i) => keep[i]); pts = pts.filter((_, i) => keep[i]); }
      if (pts.length < 3) continue;
      const wp = pts.map((p) => ap(m, p)); for (const q of wp) { c = add(c, q); n++; }
      all.push({ wp, f: Object.assign({}, f, { uv }) });
    }
    c = mul(c, 1 / (n || 1));
    for (const a of all) { let nn = newell(a.wp); if (dot(nn, sub(cen(a.wp), c)) < 0) nn = mul(nn, -1); pushFace(sc, a.wp, nn, o, a.f); }
  }
  function poly(sc, pts, o = {}) { const wp = pts.map((p) => ap(sc.m, p)); pushFace(sc, wp, o.n ? norm(apd(sc.m, o.n)) : newell(wp), o, { uv: o.uv }); }
  const QUV = [[0, 1], [1, 1], [1, 0], [0, 0]];
  function seg(sc, a, b, col, wd = 1, o = {}) { sc.L.push({ a: ap(sc.m, a), b: ap(sc.m, b), col, wd, bias: (o.bias || 0) + sc.bias, layer: o.layer == null ? sc.layer : o.layer }); }
  function box(sc, wd, ht, dp, o = {}) {
    const x = wd / 2, z = dp / 2, y0 = o.base ? 0 : -ht / 2, y1 = y0 + ht;
    const P = [[-x, y0, -z], [x, y0, -z], [x, y1, -z], [-x, y1, -z], [-x, y0, z], [x, y0, z], [x, y1, z], [-x, y1, z]];
    const idx = { pz: [4, 5, 6, 7], nz: [1, 0, 3, 2], px: [5, 1, 2, 6], nx: [0, 4, 7, 3], py: [7, 6, 2, 3], ny: [0, 1, 5, 4] };
    const F = []; for (const k in idx) { const f = { p: idx[k].map((i) => P[i]), uv: QUV }; if (o.texs && k in o.texs) f.tex = o.texs[k]; if (o.cols && o.cols[k]) f.col = o.cols[k]; F.push(f); }
    mesh(sc, F, o);
  }
  function prism(sc, n, r0, r1, ht, o = {}) {
    const rot = o.rot == null ? -Math.PI / n : o.rot, sz = o.sz || 1, F = [], b = [], t = [];
    for (let i = 0; i < n; i++) { const a = rot + i * TAU / n; b.push([Math.sin(a) * r0, 0, Math.cos(a) * r0 * sz]); t.push([Math.sin(a) * r1, ht, Math.cos(a) * r1 * sz]); }
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; F.push({ p: [b[i], b[j], t[j], t[i]], uv: [[i / n, 1], [(i + 1) / n, 1], [(i + 1) / n, 0], [i / n, 0]] }); }
    if (r0 > 0) F.push({ p: b, tex: null, col: o.capCol }); if (r1 > 0) F.push({ p: t, tex: null, col: o.capCol });
    mesh(sc, F, o);
  }
  function ball(sc, ns, nr, rx, ry, rz, o = {}) {
    const rot = o.rot == null ? -Math.PI / ns : o.rot, F = [];
    const P = (i, k) => { const th = -Math.PI / 2 + Math.PI * k / nr, a = rot + i * TAU / ns, c = Math.cos(th); return [Math.sin(a) * c * rx, Math.sin(th) * ry, Math.cos(a) * c * rz]; };
    for (let k = 0; k < nr; k++) for (let i = 0; i < ns; i++) F.push({ p: [P(i, k), P(i + 1, k), P(i + 1, k + 1), P(i, k + 1)], col: (o.cols && o.cols(i, k)) || undefined });
    mesh(sc, F, o);
  }
  function tube(sc, pts, rs, o = {}) {
    const n = o.n || 4, L = pts.length;
    const rings = pts.map((p, i) => { const d = norm(sub(pts[Math.min(i + 1, L - 1)], pts[Math.max(i - 1, 0)])), ref = Math.abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], a = norm(cross(d, ref)), b = cross(d, a), r = Array.isArray(rs) ? rs[i] : rs; return Array.from({ length: n }, (_, k) => { const an = k * TAU / n + Math.PI / 4; return add(p, add(mul(a, Math.cos(an) * r), mul(b, Math.sin(an) * r))); }); });
    for (let i = 0; i < L - 1; i++) { const F = []; for (let k = 0; k < n; k++) F.push({ p: [rings[i][k], rings[i][(k + 1) % n], rings[i + 1][(k + 1) % n], rings[i + 1][k]] }); if (i === 0) F.push({ p: rings[0] }); if (i === L - 2) F.push({ p: rings[L - 1] }); mesh(sc, F, Object.assign({}, o, { col: o.tip && i === L - 2 ? o.tip : o.col })); }
  }
  function disc(sc, n, rx, ry, o = {}) { const p = []; for (let i = 0; i < n; i++) { const a = (i + 0.5) * TAU / n; p.push([Math.cos(a) * rx, Math.sin(a) * ry, 0]); } poly(sc, p, Object.assign({ n: [0, 0, 1] }, o)); }
  function grid(sc, o, u, v, nu, nv, tex, opt = {}) {
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const P = (a, b) => add(o, add(mul(u, a / nu), mul(v, b / nv))); poly(sc, [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], Object.assign({ tex, uv: QUV, two: true, jit: 0.03 }, opt)); }
  }
  const limb = (sc, r0, r1, len, o) => sc.at(RX(Math.PI), () => prism(sc, o.n || 5, r0, r1, len, o));

  const LIGHT = norm([0.32, 0.8, 0.5]);
  let lo, lg;
  function render(g, sc, cam) {
    const fwd = norm(sub(cam.t, cam.p)), right = norm(cross(fwd, [0, 1, 0])), up = cross(right, fwd);
    const f = (LH / 2) / Math.tan((cam.fov || 40) * Math.PI / 360), cx = LW / 2, cy = LH * (cam.cy == null ? 0.42 : cam.cy), NEAR = 0.06;
    const toCam = (p) => { const d = sub(p, cam.p); return [dot(d, right), dot(d, up), dot(d, fwd)]; };
    sc.proj = (p) => { const c = toCam(p); return c[2] < NEAR ? null : [(cx + f * c[0] / c[2]) * SC, (cy - f * c[1] / c[2]) * SC, c[2]]; };
    const items = [];
    for (const F of sc.F) {
      let n = F.n; const facing = dot(n, sub(cam.p, F.c));
      if (facing <= 0) { if (!F.two) continue; n = mul(n, -1); }
      let b = F.unlit ? 1 : clamp(0.78 + 0.26 * Math.max(0, dot(n, LIGHT)) - (n[1] < -0.5 ? 0.08 : 0) + F.j, 0.5, 1.06);
      let pts = F.w.map((p, i) => { const c = toCam(p); return F.tex && F.uv ? [c[0], c[1], c[2], F.uv[i][0], F.uv[i][1]] : [c[0], c[1], c[2], 0, 0]; });
      // clip against the near plane
      if (pts.some((p) => p[2] < NEAR)) { const out = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], c = pts[(i + 1) % pts.length], ia = a[2] >= NEAR, ic = c[2] >= NEAR; if (ia) out.push(a); if (ia !== ic) { const u = (NEAR - a[2]) / (c[2] - a[2]); out.push(a.map((v, k) => v + (c[k] - v) * u)); } } pts = out; if (pts.length < 3) continue; }
      let z = 0; for (const p of pts) z += p[2]; z /= pts.length;
      const sp = pts.map((p) => [Math.round(cx + f * p[0] / p[2]), Math.round(cy - f * p[1] / p[2]), p[3], p[4]]);
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of sp) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
      if (x1 < 0 || x0 > LW || y1 < 0 || y0 > LH) continue;
      items.push({ layer: F.layer, z: z - F.bias, sp, b, col: F.col, tex: F.tex && F.uv ? F.tex : null });
    }
    for (const Ln of sc.L) { let a = toCam(Ln.a), c = toCam(Ln.b); if (a[2] < NEAR && c[2] < NEAR) continue; if (a[2] < NEAR) a = lerp3(a, c, (NEAR - a[2]) / (c[2] - a[2])); if (c[2] < NEAR) c = lerp3(c, a, (NEAR - c[2]) / (a[2] - c[2])); items.push({ layer: Ln.layer, z: (a[2] + c[2]) / 2 - Ln.bias, line: [cx + f * a[0] / a[2], cy - f * a[1] / a[2], cx + f * c[0] / c[2], cy - f * c[1] / c[2]], col: Ln.col, wd: Ln.wd }); }
    items.sort((a, b) => a.layer - b.layer || b.z - a.z);
    g.lineJoin = 'round'; g.lineCap = 'butt'; g.imageSmoothingEnabled = false;
    for (const it of items) {
      if (it.line) { g.strokeStyle = it.col; g.lineWidth = it.wd; g.beginPath(); g.moveTo(Math.round(it.line[0]) + 0.5, Math.round(it.line[1]) + 0.5); g.lineTo(Math.round(it.line[2]) + 0.5, Math.round(it.line[3]) + 0.5); g.stroke(); continue; }
      const sp = it.sp, c = it.tex ? it.tex.avg : it.col, bb = Math.min(it.b, 1), s = `rgb(${c[0] * bb | 0},${c[1] * bb | 0},${c[2] * bb | 0})`;
      g.beginPath(); g.moveTo(sp[0][0], sp[0][1]); for (let i = 1; i < sp.length; i++) g.lineTo(sp[i][0], sp[i][1]); g.closePath();
      g.fillStyle = s; g.strokeStyle = s; g.lineWidth = 0.7; g.fill(); g.stroke();
      if (it.tex) {
        const tw = it.tex.width, th = it.tex.height;
        for (let i = 1; i < sp.length - 1; i++) { // affine texture mapping per triangle (the PS1 wobble comes free)
          const A = sp[0], B = sp[i], C = sp[i + 1], u0 = A[2] * tw, v0 = A[3] * th, u1 = B[2] * tw, v1 = B[3] * th, u2 = C[2] * tw, v2 = C[3] * th;
          const d = (u1 - u0) * (v2 - v0) - (u2 - u0) * (v1 - v0); if (Math.abs(d) < 1e-9) continue;
          const a = ((B[0] - A[0]) * (v2 - v0) - (C[0] - A[0]) * (v1 - v0)) / d, b2 = ((B[1] - A[1]) * (v2 - v0) - (C[1] - A[1]) * (v1 - v0)) / d, c2 = ((C[0] - A[0]) * (u1 - u0) - (B[0] - A[0]) * (u2 - u0)) / d, e = ((C[1] - A[1]) * (u1 - u0) - (B[1] - A[1]) * (u2 - u0)) / d;
          g.save(); g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.lineTo(C[0], C[1]); g.closePath(); g.clip();
          g.transform(a, b2, c2, e, A[0] - a * u0 - c2 * v0, A[1] - b2 * u0 - e * v0); g.drawImage(it.tex, 0, 0); g.restore();
        }
        if (bb < 0.995) { g.beginPath(); g.moveTo(sp[0][0], sp[0][1]); for (let i = 1; i < sp.length; i++) g.lineTo(sp[i][0], sp[i][1]); g.closePath(); g.fillStyle = `rgba(0,0,0,${(1 - bb).toFixed(3)})`; g.fill(); }
      }
    }
  }

  // ---------- characters (own designs) ----------
  const ORANGE = { fur: '#D08A4A', fur2: '#C57E42', dark: '#9A5A28', white: '#F4EFE3', pink: '#F09AA0', eye: '#C8E64A', tex: 'tabbyO', collar: '#2E9C9A' };
  const GREY = { fur: '#A68A68', fur2: '#9A7E5E', dark: '#4A3B2C', white: '#EFE6D6', pink: '#E79AA0', eye: '#F2C94C', tex: 'tabbyG', collar: null };
  function mouse(sc, o = {}) {
    sc.at(S(o.s || 1.5), () => {
      ball(sc, 6, 3, 0.034, 0.032, 0.055, { col: '#9C9CA6' });
      sc.at(M(T(0, -0.002, 0.04), RX(Math.PI / 2)), () => prism(sc, 5, 0.027, 0.007, 0.055, { col: '#A8A8B2' }));
      sc.at(T(0, -0.002, 0.098), () => box(sc, 0.012, 0.012, 0.012, { col: '#F09AA0' }));
      for (const sx of [-1, 1]) {
        sc.at(M(T(sx * 0.026, 0.03, 0.04), RY(sx * 0.3)), () => { disc(sc, 6, 0.022, 0.022, { col: '#8A8A94', two: true }); sc.at(T(0, 0, 0.002), () => disc(sc, 6, 0.014, 0.014, { col: '#F3B4B8', bias: 0.01 })); });
        if (o.x) { const e = [sx * 0.017, 0.012, 0.072]; seg(sc, [e[0] - 0.006, e[1] + 0.006, e[2]], [e[0] + 0.006, e[1] - 0.006, e[2]], '#111', 1, { bias: 0.03 }); seg(sc, [e[0] - 0.006, e[1] - 0.006, e[2]], [e[0] + 0.006, e[1] + 0.006, e[2]], '#111', 1, { bias: 0.03 }); }
        else sc.at(T(sx * 0.0135, 0.014, 0.066), () => box(sc, 0.0055, 0.0055, 0.0055, { col: '#111', bias: 0.02 }));
        for (const z of [-0.025, 0.025]) sc.at(T(sx * 0.022, -0.03, z), () => box(sc, 0.012, 0.01, 0.018, { col: '#F3B4B8' }));
      }
      const tp = o.tail || [[0, 0.004, -0.052], [0.012, 0.0, -0.1], [-0.004, 0.006, -0.15]];
      for (let i = 0; i < tp.length - 1; i++) seg(sc, tp[i], tp[i + 1], '#E8A0A6', 1.4);
    });
  }
  function catHead(sc, pal, o) {
    const e = o.eye || {};
    ball(sc, 6, 4, 0.135, 0.105, 0.115, { col: pal.fur, cols: (i, k) => (k === 3 && i % 2 === 0 ? pal.dark : null) });
    sc.at(T(0, -0.036, 0.082), () => ball(sc, 5, 3, 0.064, 0.043, 0.056, { col: pal.white, bias: 0.03 }));
    poly(sc, [[-0.017, -0.012, 0.141], [0.017, -0.012, 0.141], [0, -0.031, 0.141]], { col: pal.pink, n: [0, 0, 1], bias: 0.06, unlit: true });
    for (const sx of [-1, 1]) {
      seg(sc, [0, -0.031, 0.141], [sx * 0.02, -0.047, 0.134], '#5a3a2a', 1, { bias: 0.06 });
      sc.at(M(T(sx * 0.06, 0.014, 0.104), RY(sx * 0.34), RX(-0.08)), () => {
        disc(sc, 8, 0.046, 0.047, { col: '#2b1d14', bias: 0.045, unlit: true });
        sc.at(T(0, 0, 0.002), () => disc(sc, 8, 0.04, 0.041, { col: pal.eye, bias: 0.05, unlit: true }));
        sc.at(T((e.px || 0) * 0.012, (e.py || 0) * 0.012, 0.004), () => disc(sc, 8, 0.027 * (e.pw || 1), 0.031, { col: '#0d0d12', bias: 0.06, unlit: true }));
        sc.at(T((e.px || 0) * 0.012 - 0.012, (e.py || 0) * 0.012 + 0.014, 0.006), () => disc(sc, 4, 0.009, 0.009, { col: '#ffffff', bias: 0.07, unlit: true }));
        if (e.lid) poly(sc, [[-0.05, 0.05, 0.007], [0.05, 0.05, 0.007], [0.05, 0.05 - e.lid * 0.094, 0.007], [-0.05, 0.05 - e.lid * 0.094, 0.007]], { col: pal.fur2, n: [0, 0, 1], bias: 0.075 });
      });
      sc.at(M(T(sx * 0.085, 0.066, -0.012), RZ(-sx * 0.3)), () => { prism(sc, 3, 0.052, 0, 0.115, { col: pal.fur2 }); poly(sc, [[-0.028, 0.014, 0.031], [0.028, 0.014, 0.031], [0, 0.088, 0.01]], { col: pal.pink, n: [0, 0.25, 1], bias: 0.03 }); });
      for (const dy of [-0.012, 0.01, 0.03]) seg(sc, [sx * 0.05, -0.036, 0.115], [sx * 0.155, -0.045 + dy * 1.6, 0.085], '#ffffff', 0.8, { bias: 0.05 });
    }
    if (o.mouse) { const sw = (stepf(o.a || 0, 4) % 2 ? 0.16 : -0.16) * (o.mouse.sw == null ? 1 : o.mouse.sw);
      sc.bias += 0.09; sc.at(M(T(-0.02, -0.066, 0.158), RZ(sw * 0.5), RY(Math.PI / 2)), () => mouse(sc, { s: 1.25, x: true, tail: [[0, 0, -0.052], [0, -0.035, -0.07], [0.004, -0.085, -0.073]] })); sc.bias -= 0.09; }
  }
  // o: pos, ry, s, pose 'sit'|'walk', pal, a (anim clock), yaw/pitch/roll (head), eye{px,py,pw,lid}, mouse, paw (-1|1 lifted), kitten
  function cat(sc, o) {
    const pal = Object.assign({}, o.pal || ORANGE); pal.tex = TX[pal.tex];
    const a = o.a || 0, hs = o.kitten ? 1.3 : 1;
    const headM = (x, y, z) => M(T(x, y, z), RY(o.yaw || 0), RX(o.pitch || 0), RZ(o.roll || 0), S(hs));
    sc.at(M(T(o.pos[0], o.pos[1], o.pos[2]), RY(o.ry || 0), S(o.s || 1)), () => {
      if ((o.pose || 'sit') === 'sit') {
        const wag = stepf(a, 3) % 2 ? 0.05 : 0;
        tube(sc, [[0.04, 0.04, -0.16], [0.2, 0.035, -0.13], [0.27, 0.035, 0.0], [0.24 + wag, 0.04 + wag * 0.8, 0.13]], [0.034, 0.032, 0.03, 0.022], { col: pal.fur2, tip: pal.dark });
        for (const sx of [-1, 1]) sc.at(T(sx * 0.115, 0.1, -0.03), () => ball(sc, 5, 3, 0.085, 0.1, 0.13, { col: pal.fur2 }));
        sc.at(M(T(0, 0.02, -0.02), RX(0.14)), () => prism(sc, 6, 0.155, 0.1, 0.34, { tex: pal.tex, col: pal.fur, sz: 1.08, capCol: pal.fur }));
        sc.at(M(T(0, 0.2, 0.1), RX(0.14)), () => ball(sc, 5, 3, 0.075, 0.12, 0.05, { col: pal.white, bias: 0.03 }));
        if (pal.collar) sc.at(T(0, 0.335, 0.03), () => { prism(sc, 6, 0.1, 0.098, 0.03, { col: pal.collar, bias: 0.02, sz: 1.05 }); sc.at(T(0, -0.012, 0.115), () => ball(sc, 4, 2, 0.022, 0.022, 0.022, { col: '#F2C94C', bias: 0.06 })); });
        for (const sx of [-1, 1]) { const lift = o.paw === sx;
          sc.at(M(T(sx * 0.06, 0.22, 0.13), RX(lift ? -1.15 : 0), RZ(lift ? sx * (o.pawOut || 0) : 0)), () => { limb(sc, 0.04, 0.036, 0.2, { n: 4, col: pal.fur }); sc.at(T(0, -0.2, 0.025), () => box(sc, 0.08, 0.045, 0.1, { col: pal.white })); }); }
        for (const sx of [-1, 1]) sc.at(T(sx * 0.15, 0.022, 0.09), () => box(sc, 0.07, 0.045, 0.12, { col: pal.white }));
        sc.at(headM(0, 0.45, 0.075), () => catHead(sc, pal, o));
      } else {
        const ph = a * 2.4, tri = (x) => { x = ((x % 1) + 1) % 1; return x < 0.5 ? x * 4 - 1 : 3 - x * 4; };
        sc.at(T(0, (stepf(ph, 2) % 2) * 0.012, 0), () => {
          tube(sc, [[0, 0.36, -0.2], [0, 0.5, -0.3], [0, 0.66, -0.31], [0, 0.78, -0.25]], [0.034, 0.03, 0.028, 0.02], { col: pal.fur2, tip: pal.dark });
          sc.at(M(T(0, 0.31, -0.2), RX(Math.PI / 2)), () => prism(sc, 6, 0.125, 0.115, 0.42, { tex: pal.tex, col: pal.fur, sz: 1.08, capCol: pal.fur }));
          sc.at(T(0, 0.27, 0.2), () => ball(sc, 5, 3, 0.08, 0.09, 0.06, { col: pal.white, bias: 0.02 }));
          for (const [sx, z, p0] of [[-1, 0.15, 0], [1, 0.15, 0.5], [-1, -0.15, 0.5], [1, -0.15, 0]]) sc.at(M(T(sx * 0.075, 0.25, z), RX(tri(ph + p0) * 0.5)), () => { limb(sc, 0.042, 0.035, 0.2, { n: 4, col: pal.fur }); sc.at(T(0, -0.21, 0.02), () => box(sc, 0.075, 0.04, 0.095, { col: pal.white })); });
          sc.at(headM(0, 0.47, 0.3), () => catHead(sc, pal, o));
        });
      }
    });
  }
  function humanHead(sc, o) {
    box(sc, 0.21, 0.25, 0.22, { col: SKIN, texs: { pz: o.face || TX.f_neutral } });
    sc.at(T(0, 0.125, -0.005), () => box(sc, 0.228, 0.07, 0.24, { col: HAIR, bias: 0.01 }));
    sc.at(T(0, 0.03, -0.108), () => box(sc, 0.228, 0.21, 0.04, { col: HAIR }));
    sc.at(T(0, -0.012, 0.118), () => box(sc, 0.03, 0.05, 0.03, { col: SKIN2, bias: 0.03 }));
    for (const sx of [-1, 1]) sc.at(T(sx * 0.112, -0.005, 0), () => box(sc, 0.03, 0.06, 0.05, { col: SKIN2 }));
    if (o.ears) for (const sx of [-1, 1]) {
      sc.at(M(T(sx * 0.075, 0.155, 0), RZ(-sx * 0.25)), () => { prism(sc, 3, 0.055, 0, 0.12, { col: '#C57E42', bias: 0.03 }); poly(sc, [[-0.03, 0.014, 0.033], [0.03, 0.014, 0.033], [0, 0.09, 0.011]], { col: '#F09AA0', n: [0, 0.25, 1], bias: 0.06 }); });
      for (const dy of [-0.02, 0.02]) seg(sc, [sx * 0.05, -0.04, 0.112], [sx * 0.19, -0.04 + dy * 1.6, 0.09], '#ffffff', 0.9, { bias: 0.05 });
    }
  }
  // limbs hang straight down at 0; negative RX swings them forward (+Z), positive back
  function human(sc, o) {
    const ps = Object.assign({ hipY: 0.92, torso: 0, lSh: [0, 0.06], rSh: [0, 0.06], lEl: 0, rEl: 0, lHip: 0, rHip: 0, lKn: 0, rKn: 0, head: [0, 0, 0] }, o.pose);
    const shirt = o.shirt || TX.shirt, sc0 = o.shirtCol || '#C9D6CF', pants = o.pants || TX.denim;
    sc.at(M(T(o.pos[0], o.pos[1] + ps.hipY, o.pos[2]), RY(o.ry || 0)), () => {
      if (!o.noLegs) for (const sx of [-1, 1]) {
        sc.at(M(T(sx * 0.105, 0, 0), RZ(sx * (ps.splay || 0)), RX(sx < 0 ? ps.lHip : ps.rHip)), () => {
          limb(sc, 0.085, 0.072, 0.44, { tex: pants, col: '#4A6FA5' });
          sc.at(M(T(0, -0.44, 0), RX(sx < 0 ? ps.lKn : ps.rKn)), () => { limb(sc, 0.068, 0.056, 0.42, { tex: pants, col: '#4A6FA5' }); sc.at(T(0, -0.45, 0.06), () => box(sc, 0.11, 0.08, 0.25, { col: o.shoe || '#E9E4D4' })); });
        });
      }
      sc.at(RX(ps.torso), () => {
        sc.at(T(0, 0.02, 0), () => box(sc, 0.37, 0.16, 0.22, { tex: pants, col: '#4A6FA5' }));
        sc.at(T(0, 0.34, 0), () => box(sc, 0.4, 0.5, 0.23, { tex: shirt, col: sc0 }));
        for (const sx of [-1, 1]) { const sh = sx < 0 ? ps.lSh : ps.rSh, el = sx < 0 ? ps.lEl : ps.rEl;
          sc.at(M(T(sx * 0.245, 0.55, 0), RZ(sx * sh[1]), RX(sh[0])), () => {
            limb(sc, 0.058, 0.05, 0.29, { tex: shirt, col: sc0 });
            sc.at(M(T(0, -0.29, 0), RX(el)), () => { limb(sc, 0.047, 0.042, 0.25, { col: SKIN }); sc.at(T(0, -0.29, 0), () => { box(sc, 0.075, 0.09, 0.065, { col: SKIN2 }); if (o.hold) o.hold(sx); }); });
          }); }
        sc.at(M(T(0, 0.59, 0), RY(ps.head[0]), RX(ps.head[1]), RZ(ps.head[2])), () => { prism(sc, 5, 0.055, 0.055, 0.07, { col: SKIN2 }); sc.at(T(0, 0.185, 0.012), () => humanHead(sc, o)); });
      });
      if (o.tail) tube(sc, [[0, 0.05, -0.12], [0.1, 0.02, -0.3], [0.3, 0.03, -0.42], [0.5, 0.2, -0.4]], [0.05, 0.048, 0.045, 0.035], { col: '#C57E42', tip: '#9A5A28' });
    });
  }

  // ---------- sets ----------
  function shell(sc, X, Z0, Z1, Ht, floorTex, wallTex, o = {}) {
    sc.layer = 0; const nx = Math.round(2 * X), nz = Math.round(Z0 + Z1), nh = Math.round(Ht);
    grid(sc, [-X, 0, Z1], [2 * X, 0, 0], [0, 0, -(Z0 + Z1)], nx, nz, floorTex);
    grid(sc, [-X, 0, -Z0], [2 * X, 0, 0], [0, Ht, 0], nx, nh, wallTex);
    grid(sc, [-X, 0, Z1], [0, 0, -(Z0 + Z1)], [0, Ht, 0], nz, nh, o.sideTex || wallTex);
    grid(sc, [X, 0, -Z0], [0, 0, Z0 + Z1], [0, Ht, 0], nz, nh, o.sideTex || wallTex);
    sc.layer = 1; sc.at(T(0, 0.06, -Z0 + 0.02), () => box(sc, 2 * X, 0.12, 0.04, { col: o.skirt || '#F4F1E6' }));
    sc.layer = 4;
  }
  function windowAt(sc, x, y, z, tex) {
    sc.layer = 1;
    sc.at(T(x, y, z), () => { poly(sc, [[-0.42, -0.5, 0.01], [0.42, -0.5, 0.01], [0.42, 0.5, 0.01], [-0.42, 0.5, 0.01]], { tex, uv: QUV, n: [0, 0, 1], unlit: true });
      for (const sx of [-1, 1]) sc.at(T(sx * 0.56, -0.05, 0.05), () => box(sc, 0.24, 1.25, 0.06, { col: '#F2C94C', bias: 0.05 }));
      sc.at(T(0, 0.6, 0.06), () => box(sc, 1.5, 0.06, 0.08, { col: '#8D6E53', bias: 0.06 })); sc.at(T(0, -0.54, 0.05), () => box(sc, 0.96, 0.06, 0.12, { col: '#F4F1E6', bias: 0.05 })); });
    sc.layer = 4;
  }
  // o.human: 'sleep'|'up'|null, o.face, o.mouseOnPillow
  function bedroom(sc, o = {}) {
    shell(sc, 2, 1.2, 3.2, 2.7, TX.wood, TX.wall);
    windowAt(sc, 0.98, 1.72, -1.2, o.win || TX.winDawn);
    sc.layer = 1; sc.at(T(-0.85, 1.85, -1.19), () => poly(sc, [[-0.24, -0.2, 0.01], [0.24, -0.2, 0.01], [0.24, 0.2, 0.01], [-0.24, 0.2, 0.01]], { tex: TX.fishPic, uv: QUV, n: [0, 0, 1] }));
    grid(sc, [0.85, 0.005, 1.6], [1.0, 0, 0], [0, 0, -1.5], 2, 3, TX.rug);
    sc.layer = 2;
    sc.at(T(0, 0.06, -0.05), () => box(sc, 1.5, 0.28, 2.1, { col: '#7E6148', base: true }));
    sc.at(T(0, 0.0, -1.12), () => box(sc, 1.6, 1.15, 0.09, { col: '#8D6E53', tex: TX.wood, base: true }));
    sc.at(T(0, 0.34, -0.05), () => box(sc, 1.42, 0.2, 2.02, { col: '#F1EDE4', base: true }));
    sc.at(T(-1.12, 0, -0.9), () => { box(sc, 0.5, 0.55, 0.45, { col: '#8D6E53', base: true }); sc.layer = 3; sc.at(T(0, 0.55, 0), () => { prism(sc, 6, 0.1, 0.06, 0.05, { col: '#6B523D' }); sc.at(T(0, 0.05, 0), () => prism(sc, 5, 0.025, 0.025, 0.18, { col: '#6B523D' })); sc.at(T(0, 0.2, 0), () => prism(sc, 6, 0.17, 0.1, 0.2, { col: '#FFE9A8', unlit: true, bias: 0.05 })); }); sc.layer = 2; });
    sc.layer = 3;
    sc.at(M(T(-0.25, 0.56, -0.93), RX(-0.5)), () => box(sc, 0.66, 0.46, 0.13, { col: '#FFFFFF', base: true }));
    sc.at(T(0.42, 0.54, -0.8), () => box(sc, 0.56, 0.12, 0.4, { col: '#F7F4EC', base: true }));
    sc.at(T(0, 0.54, 0.26), () => { box(sc, 1.46, 0.085, 1.46, { col: '#3A76A6', base: true }); grid(sc, [-0.73, 0.087, 0.73], [1.46, 0, 0], [0, 0, -1.46], 3, 3, TX.plaid, { bias: 0.02 }); });
    if (o.human === 'sleep') { sc.bias += 0.06; sc.at(T(-0.25, 0.6, 0.02), () => box(sc, 0.5, 0.17, 1.2, { col: '#3F7CAC', tex: TX.plaid, base: true })); sc.at(T(-0.25, 0.6, 0.62), () => box(sc, 0.3, 0.24, 0.16, { col: '#3F7CAC', tex: TX.plaid, base: true })); sc.bias -= 0.06; }
    sc.layer = 4;
    if (o.human === 'sleep') sc.at(M(T(-0.25, 0.84, -0.68), RX(-0.62)), () => humanHead(sc, { face: o.face || TX.f_sleep }));
    if (o.human === 'up') human(sc, { pos: [-0.25, 0.63, -0.52], noLegs: true, shirt: TX.pj, shirtCol: '#BFD8EE', pants: TX.plaid, face: o.face || TX.f_shock, pose: { hipY: 0.02, head: o.headRot || [0, 0, 0], lSh: [-0.5, 0.25], rSh: [-0.5, 0.25], lEl: -1.3, rEl: -1.3 } });
  }
  function living(sc, o = {}) {
    shell(sc, 2, 1.2, 3.4, 2.7, TX.carpet, TX.wallS);
    windowAt(sc, 0.8, 1.78, -1.2, o.win || TX.winDay);
    sc.layer = 1; sc.at(T(-0.95, 1.65, -1.08), () => { box(sc, 0.9, 0.05, 0.22, { col: '#8D6E53' }); sc.at(T(-0.1, 0.14, 0), () => box(sc, 0.55, 0.23, 0.16, { col: '#C0392B', texs: { pz: TX.books } })); sc.at(T(0.32, 0.1, 0), () => prism(sc, 5, 0.06, 0.08, 0.14, { col: '#C0714F' })); });
    grid(sc, [-1.1, 0.005, 1.5], [2.2, 0, 0], [0, 0, -1.5], 3, 2, TX.rug);
    sc.layer = 2;
    sc.at(T(0, 0, -0.65), () => box(sc, 1.9, 0.42, 0.85, { col: '#EDBE3E', base: true }));
    sc.at(T(0, 0.42, -0.97), () => box(sc, 1.9, 0.55, 0.22, { col: '#F2C94C', base: true }));
    for (const sx of [-1, 1]) sc.at(T(sx * 1.05, 0, -0.65), () => box(sc, 0.2, 0.64, 0.87, { col: '#E0B235', base: true }));
    sc.layer = 3; for (const sx of [-1, 1]) sc.at(T(sx * 0.47, 0.42, -0.57), () => box(sc, 0.9, 0.1, 0.62, { col: '#F7D667', base: true }));
    sc.layer = 4;
    sc.at(T(1.5, 0, -0.85), () => { prism(sc, 6, 0.14, 0.19, 0.32, { col: '#C0714F' }); for (let i = 0; i < 5; i++) sc.at(M(T(0, 0.3, 0), RY(i * 1.26), RZ(0.45 - (i % 2) * 0.25)), () => prism(sc, 4, 0.1, 0, 0.75 + (i % 3) * 0.12, { col: i % 2 ? '#3F8F3A' : '#4FA045' })); });
    sc.at(T(-1.55, 0, -0.9), () => { prism(sc, 6, 0.14, 0.1, 0.04, { col: '#6B523D' }); prism(sc, 4, 0.02, 0.02, 1.5, { col: '#6B523D' }); sc.at(T(0, 1.45, 0), () => prism(sc, 6, 0.2, 0.12, 0.26, { col: '#FFE9A8', unlit: true })); });
  }
  // o.door: fridge door angle (0 closed .. 1.75 open)
  function kitchen(sc, o = {}) {
    shell(sc, 1.9, 1.0, 3.6, 4, TX.check, TX.sage, { sideTex: TX.wall });
    sc.layer = 1; sc.at(T(0.2, 2.0, -0.99), () => { disc(sc, 10, 0.2, 0.2, { col: '#F4F1E6' }); seg(sc, [0, 0, 0.01], [0, 0.13, 0.01], '#222', 1, { bias: 0.02 }); seg(sc, [0, 0, 0.01], [0.08, -0.04, 0.01], '#222', 1, { bias: 0.02 }); });
    sc.layer = 2;
    sc.at(T(1.0, 0, -0.7), () => { box(sc, 1.6, 0.9, 0.6, { col: '#8D6E53', tex: TX.wood, base: true }); sc.at(T(0, 0.9, 0), () => box(sc, 1.66, 0.05, 0.66, { col: '#E9E2CF', base: true })); });
    sc.at(T(1.0, 1.75, -0.82), () => box(sc, 1.6, 0.6, 0.35, { col: '#97775B', base: true }));
    sc.at(T(-0.9, 0, -0.65), () => {
      box(sc, 0.8, 1.9, 0.7, { col: '#E4E8E2', base: true });
      sc.layer = 3;
      if (o.door) poly(sc, [[-0.36, 0.06, 0.352], [0.36, 0.06, 0.352], [0.36, 1.84, 0.352], [-0.36, 1.84, 0.352]], { tex: TX.fridgeIn, uv: QUV, n: [0, 0, 1], unlit: true });
      sc.at(M(T(-0.4, 0, 0.36), RY(-(o.door || 0))), () => { sc.at(T(0.4, 0, 0.03), () => box(sc, 0.8, 1.9, 0.06, { col: '#F1F3EE', base: true, bias: 0.02 })); sc.at(T(0.7, 1.05, 0.08), () => box(sc, 0.04, 0.4, 0.04, { col: '#9AA3A0', bias: 0.05 })); });
      sc.layer = 2;
    });
    sc.layer = 4;
  }
  function stool(sc, x, z) { sc.layer = 2; sc.at(T(x, 0, z), () => { box(sc, 0.5, 0.48, 0.5, { col: '#A08064', tex: TX.wood, base: true }); sc.at(T(0, 0.48, 0), () => box(sc, 0.54, 0.03, 0.54, { col: '#7A5F47', base: true })); }); sc.layer = 4; }
  function tree(sc, x, z, s = 1) { sc.at(M(T(x, 0, z), S(s)), () => { prism(sc, 5, 0.13, 0.1, 0.7, { tex: TX.bark, col: '#7A5A3C' }); sc.at(T(0, 0.6, 0), () => prism(sc, 6, 0.75, 0, 1.1, { tex: TX.leaf, col: '#3F8F3A' })); sc.at(T(0, 1.2, 0), () => prism(sc, 6, 0.55, 0, 0.95, { col: '#4FA045' })); }); }
  function outdoor(sc, o = {}) {
    sc.layer = 0; grid(sc, [-7, 0, 5], [14, 0, 0], [0, 0, -14], 7, 7, TX.grass);
    sc.layer = 1;
    for (const [x, z, r, hh, c] of [[-4, -9.5, 4, 1.9, '#6FA02E'], [3, -10, 5, 2.4, '#7BAA33'], [8, -9, 3, 1.5, '#6A9A2B'], [-8, 9.5, 5, 2.2, '#6FA02E'], [2, 10, 5, 2.0, '#7BAA33']]) sc.at(T(x, 0, z), () => prism(sc, 5, r, 0.4, hh, { col: c }));
    for (const [x, y, z] of [[-2.5, 4.2, -9], [3.5, 5.2, -9.5], [0.5, 6.2, -10], [-1, 5, 10]]) sc.at(T(x, y, z), () => { box(sc, 2.2, 0.5, 0.5, { col: '#FFFFFF', unlit: true }); sc.at(T(0.3, 0.4, 0), () => box(sc, 1.1, 0.45, 0.5, { col: '#FFFFFF', unlit: true })); });
    sc.at(T(o.sun ? o.sun[0] : 2.6, o.sun ? o.sun[1] : 6.3, -9.8), () => disc(sc, 8, 0.7, 0.7, { col: '#FFE36B', unlit: true, two: true }));
    sc.layer = 4;
    for (const tr of o.trees || []) tree(sc, tr[0], tr[1], tr[2] || 1);
    for (const b of o.bushes || []) sc.at(T(b[0], 0.2, b[1]), () => ball(sc, 5, 3, 0.45 * (b[2] || 1), 0.32 * (b[2] || 1), 0.4 * (b[2] || 1), { col: '#4FA045' }));
    for (const fl of o.flowers || []) sc.at(T(fl[0], 0, fl[1]), () => { seg(sc, [0, 0, 0], [0, 0.12, 0], '#3F8F3A', 1); sc.at(T(0, 0.13, 0), () => box(sc, 0.05, 0.05, 0.05, { col: fl[2] || '#F2C94C', unlit: true })); });
  }
  function easel(sc, x, z, ry, tex, yb = 0.7) {
    sc.at(M(T(x, 0, z), RY(ry)), () => { for (const sx of [-1, 1]) seg(sc, [sx * 0.42, 0, 0.12], [sx * 0.3, yb + 0.75, -0.03], '#6B523D', 2); seg(sc, [0, 0, -0.35], [0, yb + 0.7, -0.05], '#6B523D', 2);
      sc.at(T(0, yb + 0.36, 0), () => box(sc, 1.0, 0.68, 0.04, { col: '#8D6E53', texs: { pz: tex } })); sc.at(T(0, yb, 0.05), () => box(sc, 1.0, 0.04, 0.08, { col: '#6B523D' })); });
  }
  function desk(sc, x, z, layer) { const L = sc.layer; sc.layer = layer; sc.at(T(x, 0, z), () => { sc.at(T(0, 0.2, 0), () => box(sc, 0.3, 0.03, 0.22, { col: '#A08064' })); for (const a of [-1, 1]) for (const b of [-1, 1]) sc.at(T(a * 0.12, 0, b * 0.08), () => box(sc, 0.03, 0.2, 0.03, { col: '#7A5F47', base: true })); sc.bias += 0.03; poly(sc, [[-0.08, 0.217, 0.07], [0.06, 0.217, 0.07], [0.06, 0.217, -0.07], [-0.08, 0.217, -0.07]], { tex: TX.paper, uv: QUV, two: true }); sc.bias -= 0.03; }); sc.layer = L; }

  // ---------- shots (hard cuts, every shot its own camera) ----------
  const CUT = [0, 1.15, 2.3, 3.15, 4.2, 5.25, 6.38, 7.45, 8.7, 9.9, 11.02, 12.05, 13.12, 14.45, 16.02, 17.05, 18.0, 19.25, 20.6, 21.38, 22.34];
  const camL = (fr, p0, p1, t0, t1, fov, cy) => { fr.cam = { p: lerp3(p0, p1, fr.u), t: lerp3(t0, t1, fr.u), fov, cy }; };
  const pop = (fr, o) => fr.pops.push(o);
  const CATBED = [0.3, 0.625, -0.05];
  function hero(sc, fr, tau) {
    fr.sky = '#1a1a22'; bedroom(sc, { human: 'sleep' });
    cat(sc, { pos: CATBED, a: tau + 100, mouse: {}, yaw: 0.0 });
    const p0 = [0.5, 1.52, 1.82], tg = [0.05, 0.96, -0.25], d = norm(sub(tg, p0));
    fr.cam = { p: add(p0, mul(d, 0.2 * tau)), t: tg, fov: 40 };
    pop(fr, { k: 'zzz', p: [-0.52, 1.0, -0.7], t0: -99, clock: tau + 100 });
  }
  const SH = [
    (sc, fr) => hero(sc, fr, fr.t),
    (sc, fr) => { // cat close-up, judging
      fr.sky = '#1a1a22'; bedroom(sc, { human: 'sleep' });
      const jud = fr.t >= w(0, 'terrible') - 0.08;
      cat(sc, { pos: CATBED, a: fr.t + 100, mouse: { sw: 0.6 }, eye: { lid: jud ? 0.4 : 0, px: jud ? -0.6 : 0 } });
      camL(fr, [0.37, 1.14, 1.68], [0.36, 1.13, 1.54], [0.3, 1.06, 0.07], [0.3, 1.06, 0.07], 38, 0.5);
    },
    (sc, fr) => { // watching from the sofa back
      fr.sky = '#1a1a22'; living(sc);
      human(sc, { pos: [-0.2, 0, -0.55], face: TX.f_neutral, pose: { hipY: 0.56, lHip: -1.5, rHip: -1.5, lKn: 1.5, rKn: 1.5, lSh: [-0.5, 0.1], rSh: [-0.5, 0.1], lEl: -1.2, rEl: -1.2 }, hold: (sx) => { if (sx > 0) sc.at(T(-0.12, -0.02, 0.05), () => box(sc, 0.22, 0.04, 0.12, { col: '#33363B' })); } });
      cat(sc, { pos: [0.42, 0.97, -0.97], ry: -1.2, a: fr.t, yaw: -0.15, pitch: 0.25 });
      camL(fr, [0.35, 1.3, 2.75], [0.32, 1.28, 2.6], [0.08, 0.95, -0.6], [0.08, 0.95, -0.6], 40);
    },
    (sc, fr) => { // "for years": the window flips day/night behind a cat that never moves
      fr.sky = '#1a1a22'; const k = stepf(fr.lt, 7); living(sc, { win: k % 2 ? TX.winNight : TX.winDay });
      cat(sc, { pos: [0.42, 0.97, -0.97], ry: -0.75, a: 0, yaw: 0.2, eye: { px: -0.5 } });
      camL(fr, [-0.05, 1.5, 0.12], [-0.02, 1.48, 0.0], [0.42, 1.36, -0.92], [0.42, 1.36, -0.92], 38);
      pop(fr, { k: 'cal', s: [830, 430], n: 1 + k, t0: CUT[3] });
    },
    (sc, fr) => { // never caught: human on a stool, mouse strolling
      fr.sky = '#1a1a22'; kitchen(sc); stool(sc, 0.25, -0.1);
      const sh = stepf(fr.t, 8) % 2 ? 0.03 : -0.03;
      human(sc, { pos: [0.25 + sh, 0.51, -0.1], face: TX.f_shock, pose: { hipY: 0.84, lHip: -0.25, rHip: -1.1, lKn: 0.5, rKn: 1.7, lSh: [0, 2.6], rSh: [0, 2.4], lEl: -0.3, rEl: -0.3 } });
      cat(sc, { pos: [1.0, 0.95, -0.72], ry: -0.5, a: fr.t, yaw: -0.2, pitch: 0.15 });
      sc.at(M(T(-0.55 + fr.lt * 0.5, 0.075 + (stepf(fr.t, 10) % 2) * 0.012, 0.55), RY(Math.PI / 2)), () => mouse(sc, { s: 2.6 }));
      camL(fr, [0.1, 1.5, 4.6], [0.12, 1.48, 4.45], [0.2, 1.42, -0.1], [0.2, 1.42, -0.1], 44);
      pop(fr, { k: 'txt', txt: '!', p: [-0.42, 2.2, -0.1], t0: CUT[4] + 0.1, col: '#FF4B3A', size: 200 });
    },
    (sc, fr) => { // the mouse, close, whistling
      fr.sky = '#1a1a22'; kitchen(sc); stool(sc, 0.25, -0.1);
      const mx = -0.1 + fr.lt * 0.28, bob = (stepf(fr.t, 8) % 2) * 0.012;
      sc.at(M(T(mx, 0.075 + bob, 0.75), RY(Math.PI / 2 - 0.35)), () => mouse(sc, { s: 2.6 }));
      camL(fr, [mx + 0.72, 0.42, 1.62], [mx + 0.68, 0.41, 1.55], [mx + 0.02, 0.2, 0.75], [mx + 0.02, 0.2, 0.75], 38);
      pop(fr, { k: 'note', p: [mx + 0.16, 0.4, 0.75], t0: CUT[5] + 0.12 }); pop(fr, { k: 'note', p: [mx + 0.3, 0.55, 0.75], t0: CUT[5] + 0.5, alt: 1 });
    },
    (sc, fr) => { // the cold box
      fr.sky = '#1a1a22'; const dt = fr.t - (w(3, 'open') - 0.1), door = clamp(dt / 0.3) * 1.75; kitchen(sc, { door });
      human(sc, { pos: [-0.15, 0, 0.3], ry: -2.05, face: TX.f_neutral, pose: { rSh: [door > 0.2 ? -1.35 : -0.2, 0.05], rEl: -0.2, lSh: [0, 0.08] } });
      stool(sc, 0.5, 0.85); cat(sc, { pos: [0.5, 0.51, 0.85], ry: -1.3, a: fr.t, pitch: -0.2, yaw: -0.2 });
      camL(fr, [1.0, 1.4, 3.5], [0.95, 1.4, 3.35], [-0.3, 1.08, -0.2], [-0.3, 1.08, -0.2], 42);
      pop(fr, { k: 'txt', txt: '?', p: [0.62, 1.3, 0.85], t0: w(3, 'cold') - 0.05, col: '#FFFFFF', size: 150 });
    },
    (sc, fr) => { // "and eat": the cat turns to camera
      fr.sky = '#1a1a22'; kitchen(sc, { door: 1.75 });
      const ch = stepf(fr.t, 6) % 2;
      human(sc, { pos: [0.0, 0, 0.15], ry: 0.3, face: ch ? TX.f_chewA : TX.f_chewB, pose: { rSh: [-0.9, 0.1], rEl: -2.0 + ch * 0.12, lSh: [0, 0.08], head: [0.2, 0.1, 0] },
        hold: (sx) => { if (sx > 0) sc.at(M(T(0, -0.06, 0.05), RX(-1.2)), () => { sc.bias += 0.05; poly(sc, [[-0.09, 0, 0], [0.09, 0, 0], [0, 0.22, 0]], { tex: TX.pizza, uv: [[0, 0], [1, 0], [0.5, 1]], two: true }); sc.bias -= 0.05; }); } });
      const turn = fr.t >= w(3, 'eat') - 0.25;
      stool(sc, 0.5, 0.85); cat(sc, { pos: [0.5, 0.51, 0.85], ry: turn ? 0.45 : -1.3, a: fr.t, pitch: turn ? 0 : -0.2, eye: { lid: turn ? 0.3 : 0 } });
      camL(fr, [1.0, 0.6, 2.0], [0.98, 0.6, 1.9], [0.5, 0.97, 0.9], [0.5, 0.97, 0.9], 40);
    },
    (sc, fr) => { // in the wild
      fr.sky = '#2FA4E7'; outdoor(sc, { trees: [[-0.55, -1.7, 1.25], [1.25, -3.2, 1.1], [-2.2, -4.5, 1.4], [2.4, -6, 1.5]], bushes: [[0.9, -1.2], [-1.6, -2.2, 1.3]], flowers: [[-0.35, 0.75], [0.3, 0.95, '#F09AA0'], [0.5, -0.35, '#FFFFFF'], [-0.6, -0.3]] });
      cat(sc, { pos: [-0.5 + fr.lt * 0.6, 0, 0.2], ry: Math.PI / 2, pose: 'walk', pal: GREY, a: fr.t, yaw: -0.45, mouse: { sw: 0.7 } });
      camL(fr, [0.05, 0.8, 2.9], [0.08, 0.78, 2.75], [0.0, 0.32, 0.2], [0.0, 0.32, 0.2], 40);
    },
    (sc, fr) => { // carry prey home: tracking close-up
      fr.sky = '#2FA4E7'; const x = 0.3 + fr.lt * 0.6;
      outdoor(sc, { trees: [[0.2, -1.6, 1.2], [1.6, -2.4, 1.3], [-1.2, -3.0, 1.4], [2.9, -1.9, 1.2], [3.6, -4, 1.5]], bushes: [[1.0, -0.9], [2.3, -1.1, 1.2]], flowers: [[0.7, 0.6], [1.3, 0.4, '#F09AA0']] });
      cat(sc, { pos: [x, 0, 0.2], ry: Math.PI / 2, pose: 'walk', pal: GREY, a: fr.t, mouse: { sw: 1 } });
      fr.cam = { p: [x + 1.05, 0.52, 1.05], t: [x + 0.31, 0.43, 0.2], fov: 36 };
    },
    (sc, fr) => { // mouse school
      fr.sky = '#2FA4E7'; outdoor(sc, { trees: [[-1.9, -2.6, 1.3], [1.7, -2.4, 1.4], [0.4, -6.5, 1.3]], bushes: [[1.3, -1.3, 0.9]], flowers: [[-0.75, 0.2], [0.8, 0.5, '#F09AA0']] });
      easel(sc, -0.3, -0.75, 0.12, TX.board, 0.62);
      const tap = stepf(fr.t, 4) % 2;
      cat(sc, { pos: [0.45, 0, -0.55], ry: -0.25, pal: GREY, a: fr.t, yaw: -0.35, paw: -1, pawOut: 0.5 });
      seg(sc, [0.36, 0.42, -0.36], [0.06, 0.98 + tap * 0.04, -0.7], '#F4F1E6', 1.5, { bias: 0.1 });
      for (const [x, pal] of [[-0.32, GREY], [0.02, ORANGE], [0.36, GREY]]) { desk(sc, x, 0.3, 2); cat(sc, { pos: [x, 0, 0.55], ry: Math.PI, s: 0.55, kitten: true, pal: Object.assign({}, pal, { collar: null }), a: fr.t + x }); }
      camL(fr, [0.3, 1.3, 2.75], [0.28, 1.27, 2.6], [0.02, 0.82, -0.2], [0.02, 0.82, -0.2], 42);
    },
    (sc, fr) => { // kitten taking notes
      fr.sky = '#2FA4E7'; outdoor(sc, { trees: [[-1.3, 3.2, 1.3], [1.4, 3.8, 1.4], [0.3, 5.5, 1.5]], bushes: [[-0.9, 2.0], [1.1, 2.3, 1.2]] });
      for (const [x, pal] of [[-0.32, GREY], [0.36, GREY], [0.02, ORANGE]]) { cat(sc, { pos: [x, 0, 0.55], ry: Math.PI, s: 0.55, kitten: true, pal: Object.assign({}, pal, { collar: null }), a: fr.t + x, eye: { pw: 1.12 }, pitch: x === 0.02 && stepf(fr.t, 3) % 2 ? 0.25 : 0 }); desk(sc, x, 0.3, 5); }
      camL(fr, [0.14, 0.44, -0.6], [0.13, 0.43, -0.5], [0.02, 0.2, 0.5], [0.02, 0.2, 0.5], 36, 0.36);
      pop(fr, { k: 'txt', txt: '!', s: [850, 330], t0: w(5, 'hunt') - 0.1, col: '#FF4B3A', size: 190 });
    },
    (sc, fr) => { // scientists think: cat studies the human
      fr.sky = '#1a1a22'; living(sc);
      const ch = stepf(fr.t, 5) % 2;
      human(sc, { pos: [-0.3, 0, -0.55], face: ch ? TX.f_chewA : TX.f_chewB, pose: { hipY: 0.56, lHip: -1.5, rHip: -1.5, lKn: 1.5, rKn: 1.5, lSh: [-0.6, 0.1], lEl: -1.0, rSh: [-0.7, 0.1], rEl: ch ? -2.1 : -1.2 }, hold: (sx) => { if (sx < 0) sc.at(T(0.06, -0.02, 0.08), () => box(sc, 0.16, 0.24, 0.1, { col: '#D9372B', texs: { pz: TX.chips } })); } });
      cat(sc, { pos: [0.5, 0.52, -0.52], ry: -0.5, a: fr.t, yaw: -0.5, pitch: -0.1 });
      camL(fr, [0.2, 1.45, 2.5], [0.18, 1.42, 2.35], [0.06, 0.82, -0.5], [0.06, 0.82, -0.5], 42);
      for (let i = 0; i < 3; i++) pop(fr, { k: 'dot', p: [0.52 + i * 0.07, 1.18 + i * 0.13, -0.5], t0: w(6, 'think') - 0.3 + i * 0.18, r: 20 + i * 12 });
    },
    (sc, fr) => { // may see you: close-up + thought bubble
      fr.sky = '#1a1a22'; living(sc);
      cat(sc, { pos: [0.5, 0.52, -0.52], ry: -0.1, a: fr.t, eye: { py: 0.5, px: -0.3 } });
      camL(fr, [0.44, 1.0, 0.85], [0.45, 0.99, 0.75], [0.5, 0.97, -0.45], [0.5, 0.97, -0.45], 38, 0.52);
      pop(fr, { k: 'bubble', s: [400, 400], t0: CUT[13] + 0.05, tail: [0.42, 1.12, -0.45] });
    },
    (sc, fr) => { // one big, slow kitten (the cat's imagination)
      fr.sky = '#1a1a22'; living(sc); fr.dream = true;
      const sw = stepf(fr.t, 2.5) % 2;
      human(sc, { pos: [-0.12, 0, 0.3], ears: true, tail: true, face: TX.f_kitten, pose: { hipY: 0.12, lHip: -1.5, rHip: -1.5, splay: 0.3, lSh: [-0.7, 0.2], lEl: -0.6, rSh: [sw ? -1.1 : -0.5, 0.75], rEl: -0.5, head: [0.25, 0.1, 0] } });
      sc.at(T(0.36 + (fr.lt > 0.45 ? 0.12 : 0), 0.1, 0.95), () => ball(sc, 6, 4, 0.1, 0.1, 0.1, { col: '#D9372B', cols: (i, k) => ((i + k) % 2 ? '#B92C22' : null) }));
      cat(sc, { pos: [-0.5, 0, 0.5], ry: 0.9, a: fr.t, yaw: 0.2, pitch: -0.3 });
      camL(fr, [0.45, 1.3, 3.5], [0.42, 1.28, 3.35], [0.02, 0.68, 0.45], [0.02, 0.68, 0.45], 42);
    },
    (sc, fr) => { // hopeless kitten: close-up
      fr.sky = '#1a1a22'; living(sc); fr.dream = true;
      human(sc, { pos: [-0.12, 0, 0.3], ears: true, tail: true, face: TX.f_kitten, pose: { hipY: 0.12, lHip: -1.5, rHip: -1.5, splay: 0.3, lSh: [-0.7, 0.2], lEl: -0.6, rSh: [-0.5, 0.75], rEl: -0.5, head: [0, 0, stepf(fr.t, 3) % 2 ? 0.12 : 0.05] } });
      sc.bias += 0.2; tube(sc, [[-0.3, 0.98, 0.38], [-0.2, 1.065, 0.42], [-0.05, 1.07, 0.44], [0.03, 0.97, 0.45], [0.05, 0.8, 0.44]], 0.012, { col: '#D9372B' }); sc.bias -= 0.2;
      camL(fr, [0.06, 0.98, 1.6], [0.04, 0.97, 1.5], [-0.12, 0.9, 0.3], [-0.12, 0.9, 0.3], 36);
      pop(fr, { k: 'txt', txt: '?', s: [830, 470], t0: w(7, 'hopeless') - 0.05, col: '#FFFFFF', size: 170 });
    },
    (sc, fr) => { // that mouse on your pillow (from above)
      fr.sky = '#1a1a22'; bedroom(sc, { human: 'sleep' });
      const dt = fr.t - (w(8, 'mouse') - 0.22), y = dt < 0 ? 9 : Math.max(0, 0.35 - dt * 2.6);
      if (dt >= 0) sc.at(M(T(-0.0, 0.705 + y, -0.74), RY(-2.2), RZ(0.0)), () => mouse(sc, { s: 2.0, x: true }));
      cat(sc, { pos: [0.3, 0.66, -0.3], ry: -1.3, a: fr.t, pitch: 0.35, mouse: dt < 0 ? { sw: 0.5 } : null });
      camL(fr, [0.2, 2.5, 0.85], [0.18, 2.4, 0.78], [0.02, 0.72, -0.52], [0.02, 0.72, -0.52], 42);
      pop(fr, { k: 'zzz', p: [-0.42, 0.95, -0.9], t0: -99, clock: fr.t });
    },
    (sc, fr) => { // isn't a prank: eyes snap open
      fr.sky = '#1a1a22'; const awake = fr.t >= w(8, 'isnt') - 0.05; bedroom(sc, { human: 'sleep', face: awake ? TX.f_shock : TX.f_sleep });
      sc.at(M(T(-0.03, 0.705, -0.74), RY(-2.2)), () => mouse(sc, { s: 2.0, x: true }));
      camL(fr, [-0.16, 1.58, 0.05], [-0.16, 1.52, 0.0], [-0.19, 0.78, -0.7], [-0.19, 0.78, -0.7], 42);
      if (awake) pop(fr, { k: 'txt', txt: '!!', s: [760, 520], t0: w(8, 'isnt') - 0.05, col: '#FF4B3A', size: 200 });
    },
    (sc, fr) => { // dinner is served
      fr.sky = '#1a1a22'; bedroom(sc, { human: 'up', headRot: [0.2, 0.3, 0] });
      const sl = clamp(fr.lt / 0.3) * 0.1, P = [0.32, 0.632, 0.52 - 0.1 + sl];
      sc.at(T(P[0], P[1], P[2]), () => { sc.bias += 0.05; sc.at(RX(-Math.PI / 2), () => { disc(sc, 10, 0.2, 0.2, { col: '#FFFFFF' }); sc.at(T(0, 0, 0.004), () => disc(sc, 10, 0.14, 0.14, { col: '#E9EDF2', bias: 0.01 })); }); sc.bias += 0.04; sc.at(M(T(0, 0.05, 0), RY(0.9)), () => mouse(sc, { s: 1.9, x: true })); for (const [x, c] of [[-0.11, '#4FA045'], [0.1, '#4FA045'], [0.07, '#E2574C']]) sc.at(T(x, 0.02, 0.08 * Math.sign(x)), () => box(sc, 0.04, 0.03, 0.04, { col: c })); sc.at(T(-0.29, 0.01, 0), () => box(sc, 0.03, 0.012, 0.26, { col: '#C9CED3' })); sc.at(T(0.29, 0.01, 0), () => box(sc, 0.025, 0.012, 0.28, { col: '#C9CED3' })); sc.bias -= 0.09; });
      sc.at(T(P[0] + 0.1, 0.66, P[2] - 0.27), () => { sc.at(RX(Math.PI / 2), () => prism(sc, 4, 0.045, 0.04, 0.3, { col: '#D08A4A' })); sc.at(T(0, 0, 0.06), () => box(sc, 0.09, 0.05, 0.1, { col: '#F4EFE3', bias: 0.05 })); });
      camL(fr, [0.34, 1.5, 1.6], [0.34, 1.44, 1.5], [0.32, 0.62, 0.42], [0.32, 0.62, 0.42], 44);
      pop(fr, { k: 'spark', p: [P[0] + 0.2, 0.86, P[2]], t0: w(9, 'dinner') - 0.05 }); pop(fr, { k: 'spark', p: [P[0] - 0.22, 0.8, P[2]], t0: w(9, 'dinner') + 0.1, sm: 1 });
    },
    (sc, fr) => { // and homework
      fr.sky = '#1a1a22'; bedroom(sc, { human: 'up', headRot: [-0.75, 0, 0] });
      easel(sc, 0.84, -0.62, -0.3, TX.board2, 0.95);
      const tap = stepf(fr.t, 5) % 2;
      cat(sc, { pos: [0.38, 0.625, -0.22], ry: 0.15, a: fr.t, yaw: 0.0, paw: 1, pawOut: 0.6 });
      seg(sc, [0.5, 1.03, -0.02], [0.76, 1.38 + tap * 0.05, -0.5], '#F4F1E6', 1.5, { bias: 0.1 });
      camL(fr, [0.95, 1.85, 4.0], [0.93, 1.82, 3.85], [0.5, 1.14, -0.3], [0.5, 1.14, -0.3], 44);
    },
    (sc, fr) => hero(sc, fr, fr.t - DURATION),
  ];

  // ---------- 2D overlays (crisp, on top of the low-res 3D) ----------
  function otext(ctx, txt, x, y, size, fill, lw, rot = 0, sc = 1) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.miterLimit = 2;
    ctx.strokeStyle = '#000'; ctx.lineWidth = lw; ctx.strokeText(txt, 0, size * 0.06); ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore();
  }
  const popS = (age) => (age < 1 / 15 ? 0.6 : age < 2 / 15 ? 1.22 : 1);
  function kittenIcon(ctx, x, y, s) { // a person with cat ears, as the cat pictures them
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineWidth = 9; ctx.strokeStyle = '#000';
    const P = (pts, f) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.stroke(); ctx.fillStyle = f; ctx.fill(); };
    P([[-62, -58], [-50, -120], [-14, -74]], '#C57E42'); P([[62, -58], [50, -120], [14, -74]], '#C57E42');
    P([[-66, -70], [66, -70], [66, 60], [-66, 60]], SKIN); P([[-66, -70], [66, -70], [66, -40], [-66, -40]], HAIR);
    ctx.fillStyle = '#fff'; ctx.fillRect(-42, -22, 28, 20); ctx.fillRect(14, -22, 28, 20); ctx.fillStyle = '#111'; ctx.fillRect(-32, -22, 10, 20); ctx.fillRect(24, -22, 10, 20);
    ctx.fillStyle = '#F09AA0'; ctx.fillRect(-9, 6, 18, 10); ctx.fillStyle = '#7a2e2a'; ctx.fillRect(-18, 30, 36, 8);
    ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; for (const sx of [-1, 1]) for (const dy of [-6, 10]) { ctx.beginPath(); ctx.moveTo(sx * 30, 14); ctx.lineTo(sx * 92, 14 + dy * 2); ctx.stroke(); }
    ctx.restore();
  }
  function drawPops(ctx, fr, proj) {
    for (const p of fr.pops) {
      const age = fr.t - p.t0; if (age < 0) continue;
      let xy = p.s; if (!xy) { const q = proj(p.p); if (!q) continue; xy = q; }
      const x = xy[0], y = xy[1] - (stepf(fr.t, 4) % 2) * 8, s = popS(age);
      ctx.save(); ctx.lineJoin = 'round';
      if (p.k === 'txt') otext(ctx, p.txt, x, y, p.size || 160, p.col || '#fff', 26, (p.txt === '?' ? 0.18 : -0.12), s);
      else if (p.k === 'dot') { ctx.beginPath(); ctx.arc(x, y, p.r * s, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = '#000'; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fill(); }
      else if (p.k === 'bubble') {
        const tq = proj(p.tail); if (tq) for (let i = 0; i < 3; i++) { const u = 0.25 + i * 0.25, bx = tq[0] + (x - tq[0]) * u * 0.8, by2 = tq[1] + (y + 150 - tq[1]) * u; ctx.beginPath(); ctx.arc(bx, by2, 14 + i * 9, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = '#000'; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fill(); }
        ctx.translate(x, y); ctx.scale(s, s); const lob = [[-150, 20, 100], [-70, -70, 120], [70, -70, 125], [160, 10, 105], [80, 80, 115], [-60, 85, 115]];
        ctx.lineWidth = 22; ctx.strokeStyle = '#000'; for (const l of lob) { ctx.beginPath(); ctx.arc(l[0], l[1], l[2], 0, TAU); ctx.stroke(); } ctx.fillStyle = '#fff'; for (const l of lob) { ctx.beginPath(); ctx.arc(l[0], l[1], l[2], 0, TAU); ctx.fill(); }
        kittenIcon(ctx, 0, 30, 1.25);
      }
      else if (p.k === 'zzz') { const k = stepf(p.clock, 2.5) % 3; for (let i = 0; i <= k; i++) otext(ctx, 'Z', xy[0] - 30 + i * 46, xy[1] - i * 78, 64 + i * 22, '#fff', 16, -0.2); }
      else if (p.k === 'note') { ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(p.alt ? 0.25 : -0.2); const N = (c, o2) => { ctx.fillStyle = c; ctx.strokeStyle = c; ctx.lineWidth = 14 + o2; ctx.beginPath(); ctx.ellipse(-20, 34, 26 + o2 / 2, 19 + o2 / 2, -0.4, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(2, 30); ctx.lineTo(2, -52); ctx.lineTo(40, -34); ctx.stroke(); }; N('#000', 16); N('#fff', 0); }
      else if (p.k === 'spark') { ctx.translate(x, y); ctx.scale(s * (p.sm ? 0.6 : 1), s * (p.sm ? 0.6 : 1)); const st = () => { ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * TAU / 8, r = i % 2 ? 18 : 70; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); }; st(); ctx.lineWidth = 16; ctx.strokeStyle = '#000'; ctx.stroke(); ctx.fillStyle = '#FFE600'; ctx.fill(); }
      else if (p.k === 'cal') { ctx.translate(x, y); ctx.rotate(0.07); ctx.lineWidth = 12; ctx.strokeStyle = '#000'; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.rect(-125, -120, 250, 240); ctx.stroke(); ctx.fill(); ctx.fillStyle = '#E2463A'; ctx.fillRect(-125, -120, 250, 74); ctx.strokeRect(-125, -120, 250, 74);
        ctx.font = `700 56px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText('YEAR', 0, -80); ctx.fillStyle = '#111'; ctx.font = `700 150px ${FONT}`; ctx.fillText(String(p.n), 0, 42); }
      ctx.restore();
    }
  }
  function dreamFrame(ctx) { // scalloped thought-cloud border: "this is what the cat pictures"
    ctx.save(); const pts = []; for (let x = 0; x <= W; x += 135) { pts.push([x, 0]); pts.push([x, HH]); } for (let y = 135; y < HH; y += 137) { pts.push([0, y]); pts.push([W, y]); }
    ctx.lineWidth = 20; ctx.strokeStyle = '#000'; for (const p of pts) { ctx.beginPath(); ctx.arc(p[0], p[1], 96, 0, TAU); ctx.stroke(); } ctx.fillStyle = '#fff'; for (const p of pts) { ctx.beginPath(); ctx.arc(p[0], p[1], 96, 0, TAU); ctx.fill(); } ctx.restore();
  }
  // captions: 1-3 words, synced to the word times
  const CH = [[2, 2, 2, 1], [3, 2], [2, 1, 3], [3, 3, 2], [3, 2, 3], [2, 2, 2], [2, 1, 2, 3], [3, 1, 2], [2, 3, 3], [2, 2], [2]];
  const CAPS = [];
  P_.forEach((p, i) => { const ws = p.text.split(' '); let k = 0; for (const n of CH[i]) { let s = ws.slice(k, k + n).join(' ').toUpperCase(); s = /\.\.\.$/.test(s) ? s : s.replace(/[.,]+$/, '').replace(/,/g, ''); CAPS.push({ t: p.words[k][1] - 0.04, text: s, pe: p.e + 0.25 }); k += n; } });
  CAPS.forEach((c, i) => { const nx = CAPS[i + 1]; c.e = nx && nx.t < c.pe + 0.3 ? nx.t : c.pe; });
  function captions(ctx, t) {
    const c = CAPS.find((q) => t >= q.t && t < q.e); if (!c) return;
    const age = t - c.t, s = age < 1 / 30 ? 1.16 : age < 2 / 30 ? 1.07 : 1; let size = 94;
    ctx.font = `700 ${size}px ${FONT}`; const mw = ctx.measureText(c.text).width; if (mw > 940) size = Math.floor(size * 940 / mw);
    ctx.save(); ctx.translate(W / 2, HH * 0.64); ctx.scale(s, s); ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.miterLimit = 2;
    ctx.strokeStyle = '#000'; ctx.lineWidth = 24; ctx.strokeText(c.text, 0, 7); ctx.strokeText(c.text, 0, 0); ctx.fillStyle = '#FFE600'; ctx.fillText(c.text, 0, 0); ctx.restore();
  }
  function hook(ctx) { otext(ctx, 'WHY THE', W / 2, 262, 132, '#FFFFFF', 30, -0.05); otext(ctx, 'MOUSE?!', W / 2, 400, 168, '#FF5A3C', 34, -0.05); }

  function frame(ctx, t, opts = {}) {
    if (!lo) { lo = document.createElement('canvas'); lo.width = LW; lo.height = LH; lg = lo.getContext('2d'); buildTex(); }
    t = clamp(t, 0, DURATION - 1e-4);
    let si = 0; while (si < CUT.length - 1 && t >= CUT[si + 1]) si++;
    const t0 = CUT[si], t1 = si < CUT.length - 1 ? CUT[si + 1] : DURATION;
    const fr = { t, lt: t - t0, u: (t - t0) / (t1 - t0), pops: [], sky: '#000' }, sc = new Scene();
    SH[si](sc, fr);
    lg.setTransform(1, 0, 0, 1, 0, 0); lg.globalAlpha = 1; lg.fillStyle = fr.sky; lg.fillRect(0, 0, LW, LH);
    render(lg, sc, fr.cam); lg.drawImage(TX.dither, 0, 0);
    ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(lo, 0, 0, W, HH); ctx.restore();
    if (fr.dream) dreamFrame(ctx);
    drawPops(ctx, fr, sc.proj);
    if (t < 2.2 || opts.thumb) hook(ctx);
    if (!opts.thumb) captions(ctx, t);
  }
  function explainer(ctx, W_, H_, t) { frame(ctx, t); }
  function thumbnail(ctx) { frame(ctx, 0, { thumb: true }); }

  // ---------- sound: bouncy pizzicato bed + foley, voiceover mode ----------
  function scoreSound(k) {
    const pluck = (t, n, g = 0.1, d = 0.2) => { k.tone(t, { f: n, type: 'triangle', dur: d, gain: g, a: 0.003, filter: 'lowpass', f2: 2200, minor: true, bus: 'sfx' }); k.tone(t, { f: k.hz(n) * 2, type: 'sine', dur: d * 0.6, gain: g * 0.35, a: 0.002, minor: true }); };
    const beat = 60 / 126, bars = [['C3', 'G3', 'E4', 'G4', 'C5'], ['A2', 'E3', 'C4', 'E4', 'A4'], ['F2', 'C3', 'A3', 'C4', 'F4'], ['G2', 'D3', 'B3', 'D4', 'G4']];
    for (let b = 0, t = 0.02; t < DURATION - 0.1; b++, t += beat) {
      const ch = bars[Math.floor(b / 4) % 4], q = b % 4;
      pluck(t, ch[q % 2 ? 1 : 0], 0.13, 0.26);
      if (t + beat / 2 < DURATION - 0.1) { pluck(t + beat / 2, ch[2], 0.07); pluck(t + beat / 2, ch[3], 0.07); }
      if (q === 3 && t + beat * 0.75 < DURATION - 0.1) pluck(t + beat * 0.75, ch[4], 0.06, 0.16);
    }
    const meow = (t, g = 0.2, pitch = 1) => { k.tone(t, { f: [[0, 520 * pitch], [0.12, 820 * pitch], [0.36, 600 * pitch]], type: 'sawtooth', dur: 0.4, gain: g, a: 0.03, hold: 0.2, filter: 'bandpass', f2: [[0, 1100], [0.15, 1900], [0.38, 1200]], q: 2.5 }); k.tone(t, { f: [[0, 1040 * pitch], [0.12, 1640 * pitch], [0.36, 1200 * pitch]], type: 'sine', dur: 0.38, gain: g * 0.3, a: 0.03, hold: 0.2 }); };
    const squeak = (t, g = 0.14) => k.tone(t, { f: [[0, 2300], [0.05, 3100], [0.12, 2500]], type: 'sine', dur: 0.14, gain: g, a: 0.005 });
    const step = (t, g = 0.3, f = 300) => k.play('tock', t, { f, gain: g, minor: true });
    const crunch = (t, g = 0.2) => k.noise(t, { dur: 0.07, filter: 'bandpass', f: 2600, q: 0.8, gain: g, a: 0.002, minor: true });
    const C = CUT;
    // hero: bell, muffled meow, snore
    k.play('bell', 0.04, { gain: 0.3 }); meow(0.0, 0.16, 0.9); squeak(0.55, 0.08);
    k.play('thud', C[1], { gain: 0.35, f: 110 }); squeak(C[1] + 0.12, 0.1); k.play('error', w(0, 'terrible') - 0.1, { f: 'C4', gain: 0.2 });
    // sofa + years
    k.play('text', C[2] + 0.05, { n: 7, gain: 0.5, minor: true }); k.play('pop', C[2] + 0.02, { gain: 0.5 });
    for (let i = 0; i < 7; i++) k.play('tick', C[3] + i / 7, { gain: 0.55, f: i % 2 ? 3600 : 4600 }); k.play('riser', C[3], { dur: 0.95, gain: 0.3 });
    // stool + mouse
    k.play('jump', C[4] + 0.02, { gain: 0.6 }); k.tone(C[4] + 0.1, { f: [[0, 900], [0.25, 1500], [0.6, 1100]], type: 'triangle', dur: 0.6, gain: 0.1, minor: true });
    for (let x = C[4] + 0.1; x < C[6] - 0.05; x += 0.1) k.play('tick', x, { gain: 0.25, f: 5200, minor: true });
    [['E6', 0.12], ['G6', 0.3], ['E6', 0.5], ['C6', 0.7], ['D6', 0.86]].forEach(([n, d]) => k.tone(C[5] + d, { f: n, type: 'sine', dur: 0.16, gain: 0.12, a: 0.02, hold: 0.08 }));
    // fridge
    step(C[6] + 0.05, 0.3); k.play('thud', w(3, 'open') - 0.1, { gain: 0.45, f: 150 }); k.play('click', w(3, 'open') - 0.1, { gain: 0.6 }); k.tone(w(3, 'open'), { f: 120, type: 'triangle', dur: 1.0, gain: 0.07, a: 0.1, hold: 0.7, minor: true }); k.play('ding', w(3, 'open') + 0.2, { f: 'E6', gain: 0.25 }); k.play('pop', w(3, 'cold') - 0.05, { gain: 0.6, f: 760 });
    for (let x = C[7] + 0.05; x < C[8] - 0.1; x += 0.17) crunch(x, 0.3); k.play('swish', w(3, 'eat') - 0.25, { gain: 0.4 });
    // wild
    for (const d of [0.05, 0.22, 0.6]) k.tone(C[8] + d, { f: [[0, 3200], [0.05, 4200], [0.1, 3400]], type: 'sine', dur: 0.11, gain: 0.07, a: 0.01, minor: true });
    for (let x = C[8] + 0.1; x < C[10] - 0.05; x += 0.21) step(x, 0.22, 520); squeak(C[9] + 0.1, 0.1); meow(C[9] + 0.45, 0.1, 1.1);
    // school
    k.play('stroke', C[10] + 0.02, { material: 'chalk', dur: 0.35, gain: 0.6 }); step(C[10] + 0.5, 0.5, 900); step(C[10] + 0.75, 0.5, 900);
    meow(C[11] + 0.1, 0.13, 1.7); k.play('pop', w(5, 'hunt') - 0.1, { gain: 0.7, f: 900 }); k.play('typing', C[11] + 0.45, { n: 4, gain: 0.4, minor: true });
    // think
    for (let x = C[12] + 0.05; x < w(6, 'think') - 0.4; x += 0.2) crunch(x, 0.3);
    for (let i = 0; i < 3; i++) k.play('pop', w(6, 'think') - 0.3 + i * 0.18, { gain: 0.5, f: 520 + i * 140 });
    k.play('pop', C[13] + 0.05, { gain: 0.8, f: 420 }); k.play('sparkle', C[13] + 0.1, { n: 5, gain: 0.5 });
    // dream
    k.play('whoosh', C[14] - 0.12, { dur: 0.4, gain: 0.4 }); k.play('jump', C[14] + 0.45, { gain: 0.4, minor: true }); k.play('swish', C[14] + 0.4, { gain: 0.35 }); k.play('swish', C[14] + 0.8, { gain: 0.35 });
    k.tone(C[15] + 0.05, { f: [[0, 392], [0.25, 370]], type: 'triangle', dur: 0.3, gain: 0.14, hold: 0.2 }); k.tone(C[15] + 0.38, { f: [[0, 330], [0.4, 262]], type: 'triangle', dur: 0.5, gain: 0.14, hold: 0.3 }); k.play('pop', w(7, 'hopeless') - 0.05, { gain: 0.6, f: 700 });
    // pillow
    k.play('thud', w(8, 'mouse') - 0.08, { gain: 0.55, f: 170 }); squeak(w(8, 'mouse') - 0.05, 0.12);
    k.play('riser', C[17], { dur: w(8, 'isnt') - C[17] - 0.05, gain: 0.3 }); k.play('stamp', w(8, 'isnt') - 0.05, { gain: 0.6 }); k.noise(w(8, 'isnt'), { dur: 0.35, filter: 'bandpass', f: [[0, 900], [0.3, 2600]], q: 1.2, gain: 0.16, a: 0.2 });
    // dinner + homework
    k.play('swish', C[18], { gain: 0.3 }); k.play('click', C[18] + 0.3, { gain: 0.7 }); k.play('tock', C[18] + 0.32, { f: 1500, gain: 0.5 }); k.play('ding', w(9, 'dinner') - 0.05, { f: 'A6', gain: 0.4 });
    step(C[19] + 0.08, 0.6, 900); step(C[19] + 0.3, 0.6, 900); k.play('stroke', C[19] + 0.45, { material: 'chalk', dur: 0.25, gain: 0.5 }); k.play('success', w(9, 'homework') + 0.25, { f: 'C6', gain: 0.3 });
    // loop back
    k.play('whoosh', C[20] - 0.1, { dur: 0.35, gain: 0.35 }); k.play('bell', C[20] + 0.6, { gain: 0.2 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
