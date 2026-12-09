// ===== Watercolor Brush (Lemo-Opuscar style; rainforest field-journal palette: warm paper, moss and sage greens,
// umber feathers, casque ochre + vermilion accent; no neon), vertical 1080x1920:
// "How does a 3-kilo bird take car-crash headbutts you couldn't survive?" (helmeted hornbill casque) =====
// Stroke engine ported from Lemo-Opuscar styles/watercolor/demo/engine.js (MIT): mk / drawS / drawList / sprite.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 60px "Caveat"', '700 60px "Cormorant Garamond"', '600 60px "Cormorant Garamond"', 'italic 600 60px "Cormorant Garamond"', '500 30px "IBM Plex Mono"'].forEach((f) => document.fonts.load(f, 'AaZz09%·≈')); } catch (e) { /* render anyway */ }

  // ---------- BEATS: phrases.json from the Kokoro voiceover ----------
  const P = [{"s":0.25,"e":3.64,"text":"How does a three-kilo bird take car-crash headbutts you couldn't survive?","words":[["how",0.25],["does",0.42],["a",0.65],["threekilo",0.71],["bird",1.23],["take",1.46],["carcrash",1.69],["headbutts",2.15],["you",2.66],["couldnt",2.84],["survive",3.24]]},{"s":4.32,"e":5.7,"text":"Meet the helmeted hornbill.","words":[["meet",4.32],["the",4.56],["helmeted",4.74],["hornbill",5.22]]},{"s":5.9,"e":7.86,"text":"See that block on its beak? It's a casque.","words":[["see",5.9],["that",6.09],["block",6.34],["on",6.66],["its",6.78],["beak",6.97],["its",7.22],["a",7.41],["casque",7.48]]},{"s":7.99,"e":9.56,"text":"Most hornbills have a hollow one.","words":[["most",7.99],["hornbills",8.22],["have",8.75],["a",8.98],["hollow",9.04],["one",9.38]]},{"s":9.8,"e":11.27,"text":"Some even use it like a speaker.","words":[["some",9.8],["even",10.04],["use",10.27],["it",10.45],["like",10.57],["a",10.8],["speaker",10.86]]},{"s":12.13,"e":13.52,"text":"But this one's is almost solid.","words":[["but",12.13],["this",12.3],["ones",12.54],["is",12.77],["almost",12.89],["solid",13.23]]},{"s":13.96,"e":15.65,"text":"About a tenth of its whole body weight.","words":[["about",13.96],["a",14.23],["tenth",14.28],["of",14.56],["its",14.66],["whole",14.83],["body",15.1],["weight",15.32]]},{"s":16.53,"e":18.85,"text":"So two rival males fly straight at each other,","words":[["so",16.53],["two",16.66],["rival",16.84],["males",17.16],["fly",17.47],["straight",17.66],["at",18.16],["each",18.29],["other",18.54]]},{"s":19.24,"e":20.65,"text":"and smash heads in mid-air.","words":[["and",19.24],["smash",19.44],["heads",19.78],["in",20.11],["midair",20.25]]},{"s":21.1,"e":23.79,"text":"Inside, the skull is packed with bone struts,","words":[["inside",21.1],["the",21.54],["skull",21.77],["is",22.14],["packed",22.29],["with",22.74],["bone",23.04],["struts",23.34]]},{"s":23.88,"e":26.93,"text":"thicker than the ones in an elephant's thigh bone.","words":[["thicker",23.88],["than",24.41],["the",24.72],["ones",24.94],["in",25.25],["an",25.4],["elephants",25.56],["thigh",26.24],["bone",26.63]]},{"s":27.26,"e":28.29,"text":"They spread the blow out.","words":[["they",27.26],["spread",27.46],["the",27.77],["blow",27.93],["out",28.14]]},{"s":28.42,"e":31.55,"text":"Then it laughs. Its cackling call carries two kilometers.","words":[["then",28.42],["it",28.69],["laughs",28.82],["its",29.22],["cackling",29.42],["call",29.95],["carries",30.22],["two",30.68],["kilometers",30.88]]},{"s":31.7,"e":33.29,"text":"So if you had a built-in helmet,","words":[["so",31.7],["if",31.84],["you",31.97],["had",32.17],["a",32.37],["builtin",32.43],["helmet",32.9]]},{"s":33.65,"e":34.92,"text":"what would you headbutt first?","words":[["what",33.65],["would",33.86],["you",34.11],["headbutt",34.26],["first",34.67]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word) => { const x = P[i].words.find((q) => q[0] === word); if (!x) throw new Error('no word ' + word + ' in ' + i); return x[1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);

  // ---------- engine (port) ----------
  function mulberry(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  let RNG = mulberry(20261209);
  const rnd = (a = 0, b = 1) => a + (b - a) * RNG();
  const pick = (a) => a[Math.floor(RNG() * a.length)];
  function withSeed(seed, fn) { const keep = RNG; RNG = mulberry(seed); try { return fn(); } finally { RNG = keep; } }
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const ss = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
  const eio = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  const eo = (t) => 1 - Math.pow(1 - clamp(t), 3);
  const back = (t) => { t = clamp(t); const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
  const hash = (n) => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
  const vnoise = (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u); };
  const PAPER = '#f1e9da', INK = '#2b2520', INK2 = '#4a3b30';
  const _rgb = {};
  const hex2rgb = (h) => _rgb[h] || (_rgb[h] = [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]);
  const rgba = (h, a) => { const c = hex2rgb(h); return `rgba(${c[0]},${c[1]},${c[2]},${clamp(a).toFixed(3)})`; };
  function qcurve(x0, y0, x1, y1, bend = 0, n = 12) {
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
    const cx = mx - dy / L * bend, cy = my + dx / L * bend, out = [];
    for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; out.push([u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]); }
    return out;
  }
  function mk(pts, wd, col, o = {}) {
    const n = pts.length, ws = [], nx = [], ny = [];
    const seed = rnd(0, 1000), rough = o.rough ?? 0.22, prof = o.prof || 'brush';
    for (let i = 0; i < n; i++) {
      const s = i / (n - 1); let f;
      if (prof === 'leaf') f = Math.pow(Math.sin(Math.PI * (s * 0.94 + 0.03)), 0.7);
      else if (prof === 'even') f = Math.min(1, s / 0.06 + 0.35) * Math.min(1, (1 - s) / 0.08 + 0.4);
      else if (prof === 'tip') f = Math.pow(1 - s * 0.92, 0.85) * Math.min(1, s / 0.05 + 0.6);
      else f = Math.min(1, s / 0.1 + 0.3) * Math.pow(1 - s * 0.85, 0.6);
      ws.push(Math.max(0.5, wd * f * (1 + rough * (vnoise(seed + i * 0.9) * 2 - 1))));
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
      nx.push(-dy / L); ny.push(dx / L);
    }
    const nb = o.nb ?? (wd >= 6 ? Math.min(9, Math.max(3, Math.round(wd / 3.2))) : 0);
    let br = null;
    if (nb > 0) {
      br = [];
      for (let j = 0; j < nb; j++) {
        const dash = []; for (let k = 0; k < 6; k++) dash.push(k % 2 ? rnd(1, wd * 0.5 + 3) : rnd(18, 90));
        br.push({ off: rnd(-0.46, 0.46), bw: Math.max(0.7, wd / nb * rnd(0.6, 1.3)), a: rnd(0.3, 0.85), end: rnd(0.72, 1), dash });
      }
    }
    return { pts, ws, nx, ny, col, a: o.a ?? 0.92, rib: o.rib ?? (nb ? 0.62 : 0.92), br };
  }
  function drawS(c, s, p = 1, col = null, am = 1) {
    if (p <= 0) return;
    const Pp = s.pts, n = Pp.length, m = (n - 1) * clamp(p), k = Math.floor(m), f = m - k, cc = col || s.col;
    const cnt = f > 0.001 && k < n - 1 ? k + 2 : k + 1;
    const X = (i) => (i <= k ? Pp[i][0] : lerp(Pp[k][0], Pp[k + 1][0], f)), Y = (i) => (i <= k ? Pp[i][1] : lerp(Pp[k][1], Pp[k + 1][1], f));
    c.beginPath();
    for (let i = 0; i < cnt; i++) { const j = Math.min(i, n - 1), hw = s.ws[j] / 2 * (p < 1 && i === cnt - 1 ? 0.5 : 1); const x = X(i) + s.nx[j] * hw, y = Y(i) + s.ny[j] * hw; i ? c.lineTo(x, y) : c.moveTo(x, y); }
    for (let i = cnt - 1; i >= 0; i--) { const j = Math.min(i, n - 1), hw = s.ws[j] / 2 * (p < 1 && i === cnt - 1 ? 0.5 : 1); c.lineTo(X(i) - s.nx[j] * hw, Y(i) - s.ny[j] * hw); }
    c.closePath(); c.fillStyle = rgba(cc, s.a * s.rib * am); c.fill();
    if (s.br) {
      c.lineCap = 'round'; c.lineJoin = 'round';
      for (const b of s.br) {
        const e = Math.min(m, (n - 1) * b.end), kk = Math.floor(e); if (kk < 1) continue;
        c.beginPath();
        for (let i = 0; i <= kk; i++) { const hw = s.ws[i] * b.off, x = Pp[i][0] + s.nx[i] * hw, y = Pp[i][1] + s.ny[i] * hw; i ? c.lineTo(x, y) : c.moveTo(x, y); }
        c.setLineDash(b.dash); c.lineWidth = b.bw; c.strokeStyle = rgba(cc, s.a * b.a * am); c.stroke();
      }
      c.setLineDash([]);
    }
  }
  function drawList(c, L, p = 1, col = null, am = 1) {
    const N = L.length; if (!N) return;
    if (p >= 1) { for (const s of L) drawS(c, s, 1, col, am); return; }
    const dur = Math.min(0.5, Math.max(0.12, 4 / N));
    for (let j = 0; j < N; j++) { const t0 = j / N * (1 - dur); drawS(c, L[j], (p - t0) / dur, col, am); }
  }
  // wash: a polygon painted in 3 jittered passes (pooled edges)
  function wash(c, pts, col, a, jit = 5) {
    for (let p = 0; p < 3; p++) {
      c.beginPath(); pts.forEach(([x, y], i) => { const xx = x + rnd(-jit, jit) * 0.6, yy = y + rnd(-jit, jit); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); });
      c.closePath(); c.fillStyle = rgba(col, a / 3 * 1.6); c.fill();
    }
  }
  const ellPts = (cx, cy, rx, ry, rot = 0, n = 40, wob = 0.04) => { const out = []; for (let i = 0; i < n; i++) { const a = i / n * TAU, r = 1 + wob * (vnoise(i * 0.7 + cx * 0.01) * 2 - 1); const x = Math.cos(a) * rx * r, y = Math.sin(a) * ry * r; out.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]); } return out; };
  // a sprite drawn once (seeded) into an offscreen canvas; origin offset (ox, oy)
  function sprite(wd, ht, ox, oy, seed, fn) {
    const cv = document.createElement('canvas'); cv.width = wd; cv.height = ht;
    const c = cv.getContext('2d'); c.translate(ox, oy); withSeed(seed, () => fn(c));
    return { cv, ox, oy };
  }
  const put = (c, sp, x, y, s = 1, rot = 0, a = 1) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(s, s); c.globalAlpha *= a; c.drawImage(sp.cv, -sp.ox, -sp.oy); c.restore(); };

  // ---------- palette ----------
  const C = {
    feather: '#2e231d', feather2: '#46362b', featherL: '#6e5643', umber: '#5b4434', grey: '#9e968a', greyL: '#c9c0b0',
    skin: '#c4473a', skinD: '#8e2f26', ivory: '#e7cf8e', ivoryD: '#cfae62', bill: '#e3c160', billL: '#efdba0', casque: '#c9562e', casqueD: '#9c3b20',
    casqueF: '#e0ae45', ver: '#c8442a', moss: '#5e7f45', mossD: '#3f5b33', sage: '#9fb08a', leaf: '#77964f', leafD: '#4a6a3a', sky: '#e9dcc0', sky2: '#d6c7a3',
    bone: '#e2d2ad', boneD: '#b79f74', brain: '#d9b7ad', elephant: '#8f8b86', elephantD: '#6c6863', wood: '#6b5140', woodD: '#4a372b', blue: '#7f9bb0',
  };

  // ---------- paper ----------
  let PAPER_SP = null;
  function paperSprite() {
    return sprite(W + 240, HH + 240, 120, 120, 11, (c) => {
      c.fillStyle = PAPER; c.fillRect(-120, -120, W + 240, HH + 240);
      const nz = H.makeNoise(5);
      for (let y = -120; y < HH + 120; y += 6) for (let x = -120; x < W + 120; x += 6) {
        const v = nz.fbm2(x * 0.004, y * 0.004, 3) * 0.6 + nz.n2(x * 0.05, y * 0.02) * 0.4;
        c.fillStyle = v > 0 ? `rgba(255,252,244,${v * 0.22})` : `rgba(150,120,90,${-v * 0.12})`; c.fillRect(x, y, 6, 6);
      }
      c.lineCap = 'round';
      for (let i = 0; i < 2600; i++) { const x = rnd(-120, W + 120), y = rnd(-120, HH + 120), a = rnd(0, TAU), l = rnd(4, 16); c.strokeStyle = `rgba(120,95,70,${rnd(0.04, 0.12)})`; c.lineWidth = rnd(0.5, 1.2); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a + 0.5) * l * 0.5, y + Math.sin(a + 0.5) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); }
      const g = c.createRadialGradient(W / 2, HH / 2, 500, W / 2, HH / 2, 1300); g.addColorStop(0, 'rgba(120,90,60,0)'); g.addColorStop(1, 'rgba(120,90,60,0.16)'); c.fillStyle = g; c.fillRect(-120, -120, W + 240, HH + 240);
    });
  }

  // ---------- the hornbill (drawn in local coords, facing right) ----------
  // HEAD sprite: origin at the back-of-head centre; bill points right. LOWER mandible separate (opens around pivot)
  const BILL_PIVOT = [96, 34];
  function buildHead(kind) {
    // kind: 'helmeted' | 'horn' | 'broad' | 'ridge'  (casque shapes)
    return sprite(760, 560, 200, 300, kind.length * 97 + 3, (c) => {
      // upper bill
      const ub = [[78, -46], [200, -40], [340, -10], [470, 40], [540, 92], [500, 86], [380, 58], [240, 34], [100, 30]];
      wash(c, ub, C.bill, 0.85, 3);
      wash(c, [[78, -46], [150, -42], [170, 30], [96, 32]], C.skin, 0.55, 3);
      for (let i = 0; i < 6; i++) c.globalAlpha = 1, drawS(c, mk(qcurve(110 + i * 55, -30 + i * 14, 150 + i * 62, 22 + i * 12, rnd(-6, 6), 8), rnd(8, 16), C.ivoryD, { a: 0.35, nb: 3 }));
      drawS(c, mk(qcurve(80, -46, 540, 92, -40, 22), 5, INK2, { prof: 'even', nb: 0, a: 0.7 })); // culmen edge
      // casque
      let cq;
      if (kind === 'helmeted') cq = [[40, -96], [180, -112], [300, -114], [322, -100], [320, -22], [250, -24], [150, -38], [70, -46]];
      else if (kind === 'horn') cq = [[30, -86], [160, -110], [260, -150], [330, -205], [300, -130], [220, -60], [120, -46], [60, -46]];
      else if (kind === 'broad') cq = [[30, -88], [110, -150], [230, -160], [320, -118], [300, -60], [200, -40], [90, -44]];
      else cq = [[50, -70], [170, -86], [280, -64], [300, -40], [180, -38], [80, -46]];
      if (kind === 'helmeted') {
        wash(c, cq, C.casque, 0.9, 3);
        wash(c, [[255, -112], [322, -100], [320, -22], [262, -26]], C.casqueF, 0.95, 2);
        for (let i = 0; i < 7; i++) drawS(c, mk(qcurve(60 + i * 30, -96 + i * 2, 70 + i * 30, -48, rnd(-5, 5), 6), 12, C.casqueD, { a: 0.3, nb: 3 }));
      } else wash(c, cq, kind === 'horn' ? '#d9773a' : C.bill, 0.85, 3);
      for (let i = 0; i < cq.length - 1; i++) drawS(c, mk(qcurve(cq[i][0], cq[i][1], cq[i + 1][0], cq[i + 1][1], rnd(-3, 3), 6), 4.5, INK2, { prof: 'even', nb: 0, a: 0.6 }));
      // head (dark feathered)
      wash(c, ellPts(0, -6, 125, 110, 0.1, 40, 0.06), C.feather, 0.95, 4);
      for (let i = 0; i < 26; i++) { const a = rnd(-2.6, 1.9), r0 = rnd(20, 70); drawS(c, mk(qcurve(Math.cos(a) * r0, Math.sin(a) * r0, Math.cos(a) * (r0 + 60), Math.sin(a) * (r0 + 60), rnd(-8, 8), 6), rnd(10, 18), pick([C.feather2, '#1d1612', C.featherL]), { prof: 'leaf', a: 0.5, nb: 3 })); }
      // eye ring + eye
      wash(c, ellPts(58, -14, 30, 27, 0, 24, 0.05), '#c99a7a', 0.7, 2);
    });
  }
  function buildLower(kind) {
    return sprite(600, 260, 20, 60, 41 + kind.length, (c) => {
      const lb = [[0, -4], [140, 4], [280, 30], [400, 56], [444, 62], [380, 76], [240, 62], [100, 48], [-10, 34]];
      wash(c, lb.map(([x, y]) => [x, y]), C.billL, 0.85, 3);
      wash(c, [[-10, -4], [60, 2], [60, 44], [-10, 36]], C.skin, 0.5, 2);
      drawS(c, mk(qcurve(0, 36, 440, 66, 18, 16), 4, INK2, { prof: 'even', nb: 0, a: 0.6 }));
    });
  }
  // eye drawn live (blink)
  function eye(c, blink) {
    c.save(); c.translate(58, -14);
    c.fillStyle = '#a7382a'; c.beginPath(); c.arc(0, 0, 17, 0, TAU); c.fill();
    c.fillStyle = '#1a1310'; c.beginPath(); c.arc(2, 0, 8, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255,248,235,0.9)'; c.beginPath(); c.arc(-4, -6, 4, 0, TAU); c.fill();
    if (blink > 0) { c.fillStyle = '#7a5040'; c.beginPath(); c.ellipse(0, -18 + 18 * blink, 22, 20 * blink + 1, 0, 0, TAU); c.fill(); }
    c.strokeStyle = 'rgba(30,20,15,0.85)'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, 20, 19, 0, 0, TAU); c.stroke();
    c.restore();
  }
  // perched body: origin = neck top (where the head attaches); body hangs down-left
  function buildPerch() {
    return sprite(1500, 2100, 1050, 300, 77, (c) => {
      // tail (white with a black band) hanging down-left
      for (const [dx, len, wd] of [[-90, 1000, 96], [80, 980, 92], [-30, 1450, 110], [30, 1480, 104]]) {
        const x0 = -520 + dx, y0 = 520, x1 = x0 - 260 + dx * 0.5, y1 = y0 + len;
        const pts = qcurve(x0, y0, x1, y1, 40, 16);
        drawS(c, mk(pts, wd, '#e4ddcf', { prof: 'even', a: 0.85, nb: 6 }));
        drawS(c, mk(pts, wd, C.greyL, { prof: 'even', a: 0.35, nb: 6 }));
        drawS(c, mk(pts, 6, C.grey, { prof: 'even', nb: 0, a: 0.6 }));
        const bandA = 0.55, bandB = 0.78; const bp = pts.slice(Math.floor(16 * bandA), Math.ceil(16 * bandB) + 1);
        drawS(c, mk(bp, wd * 1.05, '#201814', { prof: 'even', a: 0.9, nb: 5 }));
      }
      // body
      wash(c, ellPts(-260, 300, 300, 210, -0.55, 48, 0.05), C.feather, 0.95, 5);
      // belly / thigh (pale) under the body
      wash(c, ellPts(-130, 520, 130, 90, -0.2, 30, 0.08), '#ddd5c6', 0.8, 4);
      for (let i = 0; i < 10; i++) drawS(c, mk(qcurve(-220 + i * 18, 470, -200 + i * 20, 590, rnd(-6, 6), 6), 14, C.grey, { a: 0.25, nb: 3 }));
      // folded wing: long strokes running down-left
      for (let i = 0; i < 16; i++) { const y0 = 110 + i * 18, x0 = -110 - i * 6; drawS(c, mk(qcurve(x0, y0, x0 - 420 - i * 8, y0 + 260 + i * 10, rnd(-20, 20), 12), rnd(26, 40), pick([C.feather2, C.umber, '#1f1814']), { a: 0.7 })); }
      for (let i = 0; i < 8; i++) { const y0 = 200 + i * 30, x0 = -240 - i * 30; drawS(c, mk(qcurve(x0, y0, x0 - 260, y0 + 200, rnd(-10, 10), 10), 5, C.featherL, { prof: 'even', nb: 0, a: 0.5 })); }
      // neck: dark back, bare red wrinkled throat in front
      wash(c, ellPts(-50, 110, 120, 175, -0.45, 36, 0.06), C.feather, 0.95, 4);
      wash(c, ellPts(45, 140, 62, 125, 0.12, 30, 0.08), C.skin, 0.9, 4);
      for (let i = 0; i < 18; i++) { const a = rnd(-2.4, 0.6), r0 = rnd(60, 150); drawS(c, mk(qcurve(-50 + Math.cos(a) * r0 * 0.6, 110 + Math.sin(a) * r0, -50 + Math.cos(a) * (r0 * 0.6 + 50), 110 + Math.sin(a) * (r0 + 40), rnd(-8, 8), 6), rnd(14, 22), pick([C.feather2, '#1d1612']), { prof: 'leaf', a: 0.55, nb: 3 })); }
      for (let i = 0; i < 9; i++) drawS(c, mk(qcurve(10 + i * 4, 40 + i * 25, 110 - i * 3, 60 + i * 24, 10, 8), 4, C.skinD, { prof: 'even', nb: 0, a: 0.55 }));
      // feet on the branch
      for (let i = 0; i < 3; i++) drawS(c, mk(qcurve(-150 + i * 26, 600, -170 + i * 30, 690, 6, 6), 16, '#3a3532', { a: 0.85, nb: 0 }));
    });
  }
  // flying body: origin = neck top; body horizontal behind (to the left), tail straight back
  function buildFly() {
    return sprite(1700, 700, 1350, 300, 88, (c) => {
      for (const [dy, len, wd] of [[-14, 760, 58], [14, 780, 56], [0, 560, 70]]) {
        const pts = qcurve(-430, 120 + dy, -430 - len, 150 + dy * 3, 20, 14);
        drawS(c, mk(pts, wd, C.greyL, { prof: 'even', a: 0.45, nb: 6 }));
        const bp = pts.slice(8, 12); drawS(c, mk(bp, wd, '#201814', { prof: 'even', a: 0.9, nb: 4 }));
      }
      wash(c, ellPts(-240, 110, 260, 105, 0.08, 44, 0.05), C.feather, 0.95, 5);
      wash(c, ellPts(-210, 190, 120, 50, 0.1, 24, 0.08), '#ddd5c6', 0.7, 3);
      wash(c, [[-110, 30], [10, -40], [70, 30], [40, 120], [-60, 170]], C.feather, 0.95, 4);
      wash(c, [[30, 20], [100, 40], [96, 120], [40, 160], [-10, 120]], C.skin, 0.9, 3);
      for (let i = 0; i < 12; i++) drawS(c, mk(qcurve(-60 - i * 26, 60 + rnd(-20, 20), -120 - i * 26, 150, rnd(-8, 8), 6), 20, pick([C.feather2, '#1d1612']), { prof: 'leaf', a: 0.5, nb: 3 }));
    });
  }
  // wing: origin = shoulder; feathers fan out toward -y (up) and back (-x)
  function buildWing() {
    return sprite(900, 900, 450, 820, 99, (c) => {
      const outline = [[30, 10], [-60, -60], [-200, -260], [-300, -500], [-250, -640], [-130, -700], [-20, -560], [60, -330], [80, -120]];
      wash(c, outline, C.feather, 0.92, 5);
      for (let i = 0; i < 10; i++) {
        const u = i / 9, bx = lerp(-60, 70, u), by = lerp(-80, -260, u), a = -Math.PI / 2 - lerp(0.55, 0.12, u), len = lerp(470, 330, Math.abs(u - 0.3));
        const x1 = bx + Math.cos(a) * len, y1 = by + Math.sin(a) * len;
        drawS(c, mk(qcurve(bx, by, x1, y1, rnd(-12, 4), 10), rnd(54, 66), pick([C.feather, C.feather2, '#1f1814']), { prof: 'leaf', a: 0.8 }));
        drawS(c, mk(qcurve(lerp(bx, x1, 0.75), lerp(by, y1, 0.75), x1, y1, 2, 5), 40, '#e9e2d4', { prof: 'leaf', a: 0.7, nb: 3 }));
      }
      wash(c, ellPts(-20, -110, 110, 80, -0.5, 24, 0.1), C.feather2, 0.9, 3);
      for (let i = 0; i < 7; i++) drawS(c, mk(qcurve(-80 + i * 20, -40 - i * 10, -40 + i * 22, -200 - i * 14, rnd(-6, 6), 6), 22, C.featherL, { prof: 'leaf', a: 0.45, nb: 3 }));
    });
  }
  let S = null; // sprites
  function init() {
    if (S) return;
    S = {};
    PAPER_SP = paperSprite();
    S.head = { helmeted: buildHead('helmeted'), horn: buildHead('horn'), broad: buildHead('broad'), ridge: buildHead('ridge') };
    S.lower = buildLower('a');
    S.perch = buildPerch(); S.fly = buildFly(); S.wing = buildWing();
    S.forest = buildForest(); S.canopy = buildCanopy(); S.branch = buildBranch(); S.leaves = buildLeafSprays();
    S.lattice = buildLattice(); S.elephant = buildElephant(); S.splat = buildSplat();
  }
  // head group: head + lower bill (opens) + eye; o.open 0..1, o.blink 0..1
  function drawHead(c, kind, o = {}) {
    const open = o.open || 0;
    c.save(); c.translate(BILL_PIVOT[0], BILL_PIVOT[1]); c.rotate(open * 0.32); put(c, S.lower, 0, 0); c.restore();
    put(c, S.head[kind || 'helmeted'], 0, 0);
    eye(c, o.blink || 0);
  }
  const blinkAt = (t, seed) => { const per = 2.6 + (seed % 3) * 0.5, u = ((t + seed * 0.7) % per) / per; return u > 0.94 ? Math.sin((u - 0.94) / 0.06 * Math.PI) : 0; };
  // whole perched bird; (x,y) = neck top position; s = scale
  function perchBird(c, t, x, y, s, o = {}) {
    const breathe = 1 + Math.sin(t * 2.2) * 0.012, sway = Math.sin(t * 1.3) * 0.015;
    c.save(); c.translate(x, y); c.scale(s * (o.flip ? -1 : 1), s);
    c.save(); c.rotate(sway); c.scale(1, breathe); put(c, S.perch, 0, 0); c.restore();
    const hr = (o.headRot || 0) + Math.sin(t * 1.7 + 1) * 0.03, hx = 70 + (o.lunge || 0) * 60;
    c.translate(hx, -60 + Math.sin(t * 2.2) * 3); c.rotate(hr); c.scale(0.95, 0.95);
    drawHead(c, o.kind, { open: o.open, blink: blinkAt(t, o.seed || 1) });
    c.restore();
  }
  function flyBird(c, t, x, y, s, o = {}) {
    const fl = Math.sin(t * (o.rate || 9) + (o.ph || 0));
    c.save(); c.translate(x, y); c.scale(s * (o.flip ? -1 : 1), s); c.rotate(o.rot || 0);
    put(c, S.wing, -150, 40, 0.95, -0.25 + fl * 0.5, 0.75); // far wing
    put(c, S.fly, 0, 0);
    c.save(); c.translate(80, -40); c.rotate(o.headRot || 0); c.scale(0.8, 0.8); drawHead(c, 'helmeted', { open: o.open, blink: blinkAt(t, o.seed || 2) }); c.restore();
    put(c, S.wing, -130, 70, 1, -0.05 + fl * 0.75); // near wing
    c.restore();
  }

  // ---------- backgrounds ----------
  function buildForest() {
    return sprite(W + 400, HH + 400, 200, 200, 123, (c) => {
      const g = c.createLinearGradient(0, -200, 0, HH + 200); g.addColorStop(0, '#e6dcc0'); g.addColorStop(0.5, '#d9d6b4'); g.addColorStop(1, '#c4caa0');
      c.globalAlpha = 0.55; c.fillStyle = g; c.fillRect(-200, -200, W + 400, HH + 400); c.globalAlpha = 1;
      // far trunks
      for (let i = 0; i < 7; i++) { const x = -150 + i * 210 + rnd(-40, 40); drawS(c, mk(qcurve(x, HH + 200, x + rnd(-40, 40), -200, rnd(-30, 30), 18), rnd(50, 90), C.sage, { prof: 'even', a: 0.35 })); }
      // canopy clumps (layers far -> near)
      const layers = [[C.sage, 0.35, 70], [C.leaf, 0.45, 60], [C.moss, 0.5, 50], [C.mossD, 0.45, 40]];
      layers.forEach(([col, a, n], li) => {
        for (let i = 0; i < n; i++) {
          const cx = rnd(-200, W + 200), cy = li < 2 ? rnd(-200, 700) : pick([rnd(-200, 420), rnd(1500, HH + 200)]);
          for (let k = 0; k < 9; k++) { const d = rnd(0, TAU), r = rnd(0, 90), x = cx + Math.cos(d) * r * 1.3, y = cy + Math.sin(d) * r * 0.8, dd = rnd(0, TAU), l = rnd(30, 70); drawS(c, mk(qcurve(x, y, x + Math.cos(dd) * l, y + Math.sin(dd) * l, rnd(-6, 6), 5), rnd(18, 34), col, { prof: 'leaf', a, nb: 3, rough: 0.3 })); }
        }
      });
      // light patches
      for (let i = 0; i < 14; i++) wash(c, ellPts(rnd(0, W), rnd(300, 1500), rnd(60, 160), rnd(30, 80), rnd(-0.5, 0.5), 20, 0.15), '#f6efd9', 0.35, 8);
    });
  }
  function buildCanopy() {
    return sprite(W + 600, HH + 400, 300, 200, 456, (c) => {
      const g = c.createLinearGradient(0, -200, 0, HH); g.addColorStop(0, '#e2d4b0'); g.addColorStop(0.55, '#ece2c8'); g.addColorStop(1, '#d4d6b0');
      c.globalAlpha = 0.6; c.fillStyle = g; c.fillRect(-300, -200, W + 600, HH + 400); c.globalAlpha = 1;
      for (let i = 0; i < 5; i++) wash(c, ellPts(rnd(-200, W + 200), rnd(150, 700), rnd(200, 380), rnd(40, 80), 0, 24, 0.2), '#f7f0de', 0.45, 10);
      // hills of canopy at the bottom, far to near
      [[1250, C.sage, 0.4], [1400, C.leaf, 0.5], [1560, C.moss, 0.55], [1720, C.mossD, 0.6]].forEach(([gy, col, a], li) => {
        const pts = []; for (let x = -300; x <= W + 300; x += 30) pts.push([x, gy - 90 * Math.abs(Math.sin(x * 0.006 + li * 1.7)) - 40 * vnoise(x * 0.02 + li * 9)]);
        pts.push([W + 300, HH + 200], [-300, HH + 200]); wash(c, pts, col, a, 6);
        for (let i = 0; i < 70; i++) { const x = rnd(-300, W + 300), y = gy + rnd(-110, 80), dd = rnd(-Math.PI, 0), l = rnd(26, 60); drawS(c, mk(qcurve(x, y, x + Math.cos(dd) * l, y + Math.sin(dd) * l, rnd(-6, 6), 5), rnd(16, 30), col, { prof: 'leaf', a: a + 0.15, nb: 3 })); }
      });
    });
  }
  function buildBranch() {
    return sprite(1500, 400, 750, 200, 222, (c) => {
      const pts = qcurve(-760, 60, 760, -40, 30, 20);
      drawS(c, mk(pts, 110, C.wood, { prof: 'even', a: 0.9 }));
      drawS(c, mk(pts.map(([x, y]) => [x, y - 30]), 26, '#8a6c55', { prof: 'even', a: 0.5 }));
      drawS(c, mk(pts.map(([x, y]) => [x, y + 40]), 18, C.woodD, { prof: 'even', a: 0.7, nb: 3 }));
      for (let i = 0; i < 10; i++) { const x = rnd(-700, 700); drawS(c, mk(qcurve(x, 50 + rnd(-30, 30), x + rnd(30, 70), 40 + rnd(-30, 30), 6, 5), 8, C.mossD, { a: 0.6, nb: 0 })); }
    });
  }
  function buildLeafSprays() {
    return [0, 1, 2].map((k) => sprite(700, 700, 350, 650, 300 + k, (c) => {
      drawS(c, mk(qcurve(0, 0, rnd(-60, 60), -560, rnd(-60, 60), 14), 10, C.woodD, { prof: 'tip', a: 0.8, nb: 0 }));
      for (let i = 0; i < 16; i++) { const u = 0.15 + i / 16 * 0.8, x = Math.sin(u * 3) * 30, y = -u * 560, side = i % 2 ? 1 : -1, l = rnd(90, 150); drawS(c, mk(qcurve(x, y, x + side * l, y - rnd(10, 70), side * rnd(10, 30), 8), rnd(34, 52), pick([C.leaf, C.moss, C.leafD]), { prof: 'leaf', a: 0.8, nb: 4 })); }
    }));
  }
  // bone lattice inside a skull cutaway (local coords 0..600 x 0..380)
  function buildLattice() {
    return sprite(760, 520, 80, 80, 515, (c) => {
      const pts = []; for (let i = 0; i < 95; i++) pts.push([rnd(0, 600), rnd(0, 360)]);
      const strokes = [];
      pts.forEach((p, i) => { const near = pts.map((q, j) => [Math.hypot(q[0] - p[0], q[1] - p[1]), j]).filter((d) => d[1] !== i).sort((a, b) => a[0] - b[0]).slice(0, 3); near.forEach(([d, j]) => { if (j > i && d < 110) strokes.push(mk(qcurve(p[0], p[1], pts[j][0], pts[j][1], rnd(-8, 8), 6), rnd(14, 22), C.bone, { prof: 'even', a: 0.98, nb: 3 })); }); });
      S._latStrokes = strokes; S._latPts = pts;
      strokes.forEach((s) => drawS(c, s));
      pts.forEach(([x, y]) => { c.fillStyle = rgba(C.bone, 0.95); c.beginPath(); c.arc(x, y, 9, 0, TAU); c.fill(); });
    });
  }
  function buildElephant() {
    return sprite(900, 800, 450, 650, 616, (c) => {
      wash(c, ellPts(0, -330, 300, 190, 0, 44, 0.05), C.elephant, 0.85, 5); // body
      for (const lx of [-210, -110, 130, 220]) wash(c, [[lx - 50, -240], [lx + 50, -240], [lx + 46, 0], [lx - 46, 0]], C.elephantD, 0.75, 3); // legs
      wash(c, ellPts(300, -380, 140, 130, 0, 30, 0.06), C.elephant, 0.85, 4); // head
      wash(c, ellPts(250, -380, 90, 120, 0.2, 24, 0.1), C.elephantD, 0.55, 4); // ear
      drawS(c, mk(qcurve(400, -360, 440, -40, -60, 16), 70, C.elephant, { prof: 'tip', a: 0.85 })); // trunk
      drawS(c, mk(qcurve(380, -320, 470, -300, -10, 6), 14, '#efe6d2', { prof: 'tip', a: 0.9, nb: 0 })); // tusk
      c.fillStyle = INK; c.beginPath(); c.arc(330, -420, 7, 0, TAU); c.fill();
    });
  }
  function buildSplat() {
    return sprite(900, 900, 450, 450, 717, (c) => {
      for (let i = 0; i < 26; i++) { const a = rnd(0, TAU), l = rnd(140, 400); drawS(c, mk(qcurve(Math.cos(a) * 40, Math.sin(a) * 40, Math.cos(a) * l, Math.sin(a) * l, rnd(-20, 20), 8), rnd(16, 40), pick([C.casqueF, C.casque, '#e7c46a']), { prof: 'tip', a: 0.8 })); }
      for (let i = 0; i < 40; i++) { const a = rnd(0, TAU), r = rnd(120, 420); c.fillStyle = rgba(pick([C.casqueF, C.casque]), rnd(0.5, 0.9)); c.beginPath(); c.arc(Math.cos(a) * r, Math.sin(a) * r, rnd(4, 14), 0, TAU); c.fill(); }
    });
  }

  // ---------- type ----------
  function hand(c, txt, x, y, p, o = {}) {
    if (p <= 0) return;
    c.save(); c.font = `700 ${o.size || 64}px "Caveat"`; c.textAlign = o.align || 'left'; c.textBaseline = 'middle';
    const wd = c.measureText(txt).width; let x0 = o.align === 'right' ? x - wd : o.align === 'center' ? x - wd / 2 : x;
    const shift = clamp(40 - x0, 0, 1e4) - clamp(x0 + wd - (W - 40), 0, 1e4); x += shift; x0 += shift;
    if (o.rot) { c.translate(x, y); c.rotate(o.rot); c.translate(-x, -y); }
    c.beginPath(); c.rect(x0 - 10, y - 120, (wd + 20) * eo(p), 240); c.clip();
    c.lineJoin = 'round'; c.strokeStyle = rgba(PAPER, 0.92); c.lineWidth = (o.size || 64) * 0.22; c.strokeText(txt, x, y);
    c.fillStyle = rgba(o.col || INK, o.a ?? 0.92); c.fillText(txt, x, y);
    c.restore();
  }
  function serif(c, txt, x, y, size, col = INK, a = 1, o = {}) {
    c.save(); c.font = `${o.italic ? 'italic ' : ''}700 ${size}px "Cormorant Garamond"`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle';
    c.lineJoin = 'round'; c.strokeStyle = rgba(PAPER, 0.9 * a); c.lineWidth = size * 0.2; c.strokeText(txt, x, y);
    c.fillStyle = rgba(col, a); c.fillText(txt, x, y); c.restore();
  }
  function mono(c, txt, x, y, size, col = INK2, a = 0.9, align = 'center') {
    c.save(); c.font = `500 ${size}px "IBM Plex Mono"`; c.textAlign = align; c.textBaseline = 'middle';
    c.lineJoin = 'round'; c.strokeStyle = rgba(PAPER, 0.9 * a); c.lineWidth = size * 0.3; c.strokeText(txt, x, y);
    c.fillStyle = rgba(col, a); c.fillText(txt, x, y); c.restore();
  }
  function leader(c, x0, y0, x1, y1, p, bend = 30, col = INK) {
    if (p <= 0) return;
    const pts = qcurve(x0, y0, x1, y1, bend, 20), m = Math.max(1, Math.round(20 * clamp(p)));
    c.save(); c.beginPath(); for (let i = 0; i <= m; i++) i ? c.lineTo(pts[i][0], pts[i][1]) : c.moveTo(pts[i][0], pts[i][1]);
    c.strokeStyle = rgba(col, 0.8); c.lineWidth = 4; c.lineCap = 'round'; c.stroke();
    if (p >= 1) { c.beginPath(); c.arc(x1, y1, 8, 0, TAU); c.fillStyle = rgba(col, 0.85); c.fill(); }
    c.restore();
  }
  function stamp(c, txt, x, y, t, t0, size = 90, rot = -0.12) {
    if (t < t0) return; const u = seg(t, t0, t0 + 0.22), k = lerp(1.5, 1, eo(u));
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); c.globalAlpha *= clamp(u * 2);
    c.font = `700 ${size}px "Cormorant Garamond"`; c.textAlign = 'center'; c.textBaseline = 'middle';
    const wd = c.measureText(txt).width + size * 0.8, ht = size * 1.35;
    c.strokeStyle = rgba(C.ver, 0.85); c.lineWidth = 9; c.beginPath(); c.roundRect(-wd / 2, -ht / 2, wd, ht, 14); c.stroke();
    c.fillStyle = rgba(C.ver, 0.88); c.fillText(txt, 0, size * 0.04);
    c.restore();
  }
  // brush underline that paints in
  function underline(c, x0, x1, y, p, col = C.ver) { withSeed(901 + Math.round(x0), () => drawS(c, mk(qcurve(x0, y, x1, y - 8, -10, 14), 20, col, { a: 0.85 }), p)); }

  // ---------- camera ----------
  function cam(c, t, o) {
    const u = eio(seg(t, o.a, o.b)); const z = lerp(o.z0 ?? 1, o.z1 ?? 1.06, u) * (o.shake ? 1 : 1);
    const cx = o.cx ?? 540, cy = o.cy ?? 960;
    let dx = lerp(0, o.dx || 0, u) + Math.sin(t * 0.8) * 12, dy = lerp(0, o.dy || 0, u) + Math.cos(t * 0.63) * 10;
    if (o.shake) { const k = o.shake; dx += Math.sin(t * 61) * 22 * k; dy += Math.cos(t * 53) * 18 * k; }
    c.translate(cx + dx, cy + dy); c.rotate(Math.sin(t * 0.37) * 0.006); c.scale(z, z); c.translate(-cx, -cy);
  }
  const paper = (c) => put(c, PAPER_SP, -120, -120, 1);
  // wavy brush-edge wipe: clip region for the incoming scene, sweeping left -> right
  function wipeClip(c, u, seed) {
    const xEdge = lerp(-200, W + 200, eio(u));
    c.beginPath(); c.moveTo(-50, -50);
    for (let y = -50; y <= HH + 50; y += 40) c.lineTo(xEdge + Math.sin(y * 0.012 + seed) * 70 + (vnoise(y * 0.02 + seed) - 0.5) * 90, y);
    c.lineTo(-50, HH + 50); c.closePath(); c.clip();
  }
  function wipeEdge(c, u, seed) { // a wet paint edge along the wipe
    if (u <= 0 || u >= 1) return; const xEdge = lerp(-200, W + 200, eio(u));
    c.save(); c.strokeStyle = 'rgba(120,95,70,0.25)'; c.lineWidth = 10; c.beginPath();
    for (let y = -50; y <= HH + 50; y += 40) { const x = xEdge + Math.sin(y * 0.012 + seed) * 70 + (vnoise(y * 0.02 + seed) - 0.5) * 90; y === -50 ? c.moveTo(x, y) : c.lineTo(x, y); }
    c.stroke(); c.restore();
  }

  // ---------- scenes ----------
  const T = {
    s1: 4.0, s2: 5.78, s3: 7.9, s4: 9.68, s5: 11.95, s6: 13.82, s7: 16.35, s9: 20.95, s10: 23.78, s11: 27.12, s12: 28.36, s13: 31.6,
  };
  const leavesFore = (c, t, a = 1) => { // foreground sprays in the corners, swaying
    put(c, S.leaves[0], -60, HH + 120, 1.1, 0.5 + Math.sin(t * 1.1) * 0.03, a);
    put(c, S.leaves[1], W + 60, HH + 80, 1.0, -0.6 + Math.sin(t * 1.3 + 1) * 0.03, a);
  };

  // S0 hook + S13 loop: big head close-up on a branch
  function sceneHook(c, t, t0, end) {
    paper(c);
    c.save(); cam(c, t, { a: t0, b: end, z0: 1.0, z1: 1.07, cx: 540, cy: 1000 });
    put(c, S.forest, -200, -200, 1, 0, 0.55);
    put(c, S.branch, 300, 1620, 1.1, 0);
    let lunge = 0, open = 0, hr = 0;
    if (t0 === 0) { lunge = Math.sin(clamp((t - (w(0, 'headbutts') - 0.25)) / 0.6) * Math.PI); hr = -0.08 * lunge; }
    else { const k = seg(t, w(13, 'builtin') - 0.2, w(13, 'builtin') + 0.4); hr = -0.12 * eo(k) + Math.sin(t * 3) * 0.02 * k; open = 0.25 * Math.max(0, Math.sin((t - w(14, 'what')) * 5)) * seg(t, w(14, 'what'), w(14, 'what') + 0.2); }
    perchBird(c, t, 300, 760, 1.25, { lunge, open, headRot: hr, seed: 3 });
    if (t0 === 0) { // little impact splash on the lunge
      const k = seg(t, w(0, 'headbutts'), w(0, 'headbutts') + 0.7); if (k > 0 && k < 1) put(c, S.splat, 980, 650, 0.25 + 0.35 * eo(k), 0, (1 - k) * 0.9);
    }
    leavesFore(c, t, 0.9);
    c.restore();
    // hook text (full at t=0) / loop question
    if (t0 === 0) {
      const fade = 1 - seg(t, 2.9, 3.4);
      if (fade > 0) { c.save(); c.globalAlpha = fade; serif(c, 'BUILT-IN', 540, 300, 150, INK); serif(c, 'HELMET', 540, 440, 170, C.ver); underline(c, 270, 810, 525, 1); c.restore(); }
    } else {
      const k = seg(t, w(13, 'builtin') - 0.1, w(13, 'builtin') + 0.3);
      if (k > 0) { serif(c, 'YOUR HELMET', 540, 330, 120, INK, k); underline(c, 230, 850, 400, seg(t, w(13, 'helmet'), w(13, 'helmet') + 0.4)); }
      const q = seg(t, w(14, 'headbutt') - 0.1, w(14, 'headbutt') + 0.3);
      if (q > 0) hand(c, 'what would you headbutt?', 540, 1560, q, { align: 'center', size: 78, col: INK2 });
    }
  }
  // S1 full bird perched
  function sceneMeet(c, t) {
    paper(c); c.save(); cam(c, t, { a: T.s1, b: T.s2, z0: 1.08, z1: 1.0, cx: 540, cy: 900, dy: -30 });
    put(c, S.forest, -200, -200, 1, 0, 0.7);
    put(c, S.branch, 540, 1035, 1.0, 0);
    perchBird(c, t, 720, 420, 0.86, { seed: 5, headRot: Math.sin(t * 0.9) * 0.05 });
    leavesFore(c, t, 0.8);
    c.restore();
    const k = seg(t, w(1, 'helmeted') - 0.2, w(1, 'helmeted') + 0.5);
    hand(c, 'helmeted hornbill', 520, 1240, k, { align: 'center', size: 96 });
    mono(c, 'RHINOPLAX VIGIL  ·  ~3 KG', 520, 1330, 36, INK2, seg(t, w(1, 'hornbill'), w(1, 'hornbill') + 0.4));
    leader(c, 620, 1180, 760, 600, seg(t, w(1, 'hornbill'), w(1, 'hornbill') + 0.5), -40);
  }
  // S2 push into the casque
  function sceneCasque(c, t) {
    paper(c); c.save(); cam(c, t, { a: T.s2, b: T.s3, z0: 1.0, z1: 1.12, cx: 640, cy: 760 });
    put(c, S.forest, -200, -200, 1, 0, 0.45);
    c.save(); c.translate(300, 820); c.rotate(-0.06 + Math.sin(t * 1.4) * 0.02); c.scale(1.45, 1.45); drawHead(c, 'helmeted', { blink: blinkAt(t, 7) }); c.restore();
    // accent ring around the casque, painted on "block"
    const p = seg(t, w(2, 'block') - 0.15, w(2, 'block') + 0.5);
    if (p > 0) withSeed(55, () => { const pts = ellPts(560, 720, 300, 120, -0.04, 30, 0.06); pts.push(pts[0], pts[1]); drawS(c, mk(pts, 14, C.ver, { prof: 'even', a: 0.8 }), p); });
    c.restore();
    const k = seg(t, w(2, 'casque') - 0.1, w(2, 'casque') + 0.4);
    hand(c, 'casque', 620, 380, k, { align: 'center', size: 120, col: C.ver });
    leader(c, 620, 450, 640, 600, k, 20, C.ver);
    mono(c, 'SAY: "CASK"', 620, 1480, 40, INK2, seg(t, w(2, 'casque'), w(2, 'casque') + 0.3));
  }
  // S3 + S4 hollow casques (specimen plate) and the speaker
  function sceneHollow(c, t) {
    paper(c); c.save(); cam(c, t, { a: T.s3, b: T.s5, z0: 1.0, z1: 1.05, cx: 540, cy: 960 });
    // page border
    c.strokeStyle = rgba(INK2, 0.35); c.lineWidth = 3; c.strokeRect(70, 230, 940, 1420);
    mono(c, 'PLATE II  ·  HORNBILL CASQUES', 540, 290, 32, INK2, 0.8);
    const heads = [['horn', 190, 560, 0.85], ['broad', 190, 900, 0.85], ['ridge', 190, 1210, 0.85]];
    heads.forEach(([k, x, y, s], i) => {
      const p = seg(t, T.s3 + 0.05 + i * 0.25, T.s3 + 0.5 + i * 0.25); if (p <= 0) return;
      c.save(); c.translate(x - 60, y); c.rotate(Math.sin(t * 1.6 + i) * 0.03); c.scale(s * lerp(0.85, 1, eo(p)), s * lerp(0.85, 1, eo(p))); c.globalAlpha = eo(p);
      drawHead(c, k, { blink: blinkAt(t, i + 9), open: i === 0 ? 0.35 * Math.max(0, Math.sin((t - T.s4) * 9)) * seg(t, T.s4, T.s4 + 0.3) : 0 }); c.restore();
    });
    // big hollow cutaway casque (right bottom) on "hollow"
    const hp = seg(t, w(3, 'hollow') - 0.2, w(3, 'hollow') + 0.5);
    if (hp > 0) {
      c.save(); c.translate(590, 1440); c.scale(1.0, 1.0); c.globalAlpha = eo(hp);
      withSeed(66, () => {
        const shell = [[0, 0], [130, -120], [300, -150], [420, -60], [400, 40], [200, 70], [40, 60]];
        wash(c, shell, C.bill, 0.5, 3);
        wash(c, [[40, 0], [140, -90], [290, -112], [380, -50], [365, 20], [200, 40], [60, 34]], PAPER, 0.95, 2);
        for (let i = 0; i < shell.length; i++) { const a = shell[i], b = shell[(i + 1) % shell.length]; drawS(c, mk(qcurve(a[0], a[1], b[0], b[1], -6, 6), 9, INK2, { prof: 'even', a: 0.8, nb: 0 })); }
        drawS(c, mk(qcurve(150, 40, 230, -110, 10, 8), 6, C.ivoryD, { prof: 'even', nb: 0, a: 0.7 }));
      });
      c.restore();
      hand(c, 'hollow!', 810, 1230, seg(t, w(3, 'hollow'), w(3, 'hollow') + 0.4), { align: 'center', size: 90 });
    }
    // sound arcs from the first head (speaker)
    const sp = seg(t, w(4, 'speaker') - 0.6, w(4, 'speaker') + 0.2);
    if (sp > 0) {
      for (let i = 0; i < 4; i++) {
        const ph = ((t - T.s4) * 1.4 + i * 0.25) % 1, r = 60 + ph * 300;
        c.save(); c.globalAlpha = (1 - ph) * sp; c.strokeStyle = rgba(C.blue, 0.8); c.lineWidth = 12; c.lineCap = 'round';
        c.beginPath(); c.arc(420, 400, r, -1.1, 0.4); c.stroke(); c.restore();
      }
      hand(c, '♪ like a speaker', 560, 1590, seg(t, w(4, 'like'), w(4, 'like') + 0.4), { align: 'center', size: 76, col: C.blue });
    }
    c.restore();
  }
  // S5 solid cutaway + S6 a tenth of its weight
  function sceneSolid(c, t) {
    paper(c); c.save(); cam(c, t, { a: T.s5, b: T.s6, z0: 1.0, z1: 1.08, cx: 560, cy: 820 });
    put(c, S.forest, -200, -200, 1, 0, 0.35);
    c.save(); c.translate(210, 960); c.rotate(-0.04 + Math.sin(t * 1.3) * 0.02); c.scale(1.62, 1.62);
    drawHead(c, 'helmeted', { blink: blinkAt(t, 4) });
    // solid fill: layered ivory strokes inside the casque, painted on "solid"
    const p = seg(t, w(5, 'almost') - 0.2, w(5, 'solid') + 0.35);
    if (p > 0) withSeed(77, () => { const L = []; for (let i = 0; i < 9; i++) { const y = -104 + i * 9.5; L.push(mk(qcurve(60 + i * 3, y, 316, y + 2, -2, 10), 13, i < 2 ? C.casqueF : C.ivory, { prof: 'even', a: 0.92, nb: 3 })); } drawList(c, L, p); });
    c.restore(); c.restore();
    stamp(c, 'SOLID', 780, 450, t, w(5, 'solid') - 0.05, 110, -0.1);
    mono(c, 'KERATIN ("HORNBILL IVORY") + BONE', 540, 1500, 34, INK2, seg(t, w(5, 'solid') + 0.2, w(5, 'solid') + 0.6));
  }
  function sceneTenth(c, t) {
    paper(c); c.save(); cam(c, t, { a: T.s6, b: T.s7, z0: 1.04, z1: 1.0, cx: 540, cy: 960 });
    const k = seg(t, T.s6 + 0.05, T.s6 + 0.7);
    // ten painted squares, one vermilion (the casque)
    for (let i = 0; i < 10; i++) {
      const col = i % 5, row = Math.floor(i / 5), x = 120 + col * 175, y = 840 + row * 190, pi = seg(k, i * 0.07, i * 0.07 + 0.35);
      const isC = i === 9, show = isC ? seg(t, w(6, 'tenth') - 0.15, w(6, 'tenth') + 0.25) : pi;
      if (show <= 0) continue;
      withSeed(800 + i, () => { const L = []; for (let j = 0; j < 4; j++) L.push(mk(qcurve(x + 6, y + 18 + j * 36, x + 150, y + 22 + j * 36, rnd(-5, 5), 8), 42, isC ? C.ver : pick([C.feather2, C.umber, C.feather]), { prof: 'even', a: 0.8 })); drawList(c, L, show); });
      if (isC && show >= 1) { c.save(); c.translate(x + 78, y + 75 + Math.sin(t * 5) * 4); c.scale(0.28, 0.28); c.translate(-180, 60); put(c, S.head.helmeted, 0, 0); c.restore(); }
    }
    // the bird above
    perchBird(c, t, 600, 300, 0.42, { seed: 6 });
    c.restore();
    serif(c, '1 in 10', 540, 1330, 150, C.ver, seg(t, w(6, 'tenth'), w(6, 'tenth') + 0.3));
    mono(c, '≈11% OF A 3 KG BIRD', 540, 1460, 40, INK2, seg(t, w(6, 'body') - 0.2, w(6, 'body') + 0.3));
  }
  // S7-S8 two males fly at each other, smash
  function sceneJoust(c, t) {
    const tSmash = w(8, 'smash');
    const shake = Math.max(0, 1 - (t - tSmash) / 0.6) * (t > tSmash ? 1 : 0);
    paper(c); c.save(); cam(c, t, { a: T.s7, b: T.s9, z0: 1.0, z1: 1.18, cx: 540, cy: 900, shake });
    put(c, S.canopy, -300, -200, 1, 0, 1);
    // approach: from far sides toward the centre; rebound after the smash
    const app = eio(seg(t, T.s7, tSmash)), reb = eo(seg(t, tSmash, tSmash + 1.2));
    const gap = lerp(720, 360, app) + reb * 180, y = 720 + Math.sin(t * 2) * 20, rot = reb * 0.25;
    flyBird(c, t, 540 - gap / 2 - 90, y, 0.7, { rate: 10, seed: 1, rot: -rot, headRot: -0.1 * reb });
    flyBird(c, t, 540 + gap / 2 + 90, y + 30, 0.7, { flip: true, rate: 10.5, ph: 1.3, seed: 4, rot: -rot, headRot: -0.1 * reb });
    // speed strokes during approach
    if (app < 1) withSeed(1201, () => { for (let i = 0; i < 6; i++) { const yy = y - 120 + i * 50, xl = 540 - gap / 2 - 400 - (i % 3) * 60; drawS(c, mk(qcurve(xl - 200, yy, xl, yy, 4, 8), 10, C.featherL, { prof: 'tip', a: 0.35 })); drawS(c, mk(qcurve(W - xl + 200, yy + 30, W - xl, yy + 30, -4, 8), 10, C.featherL, { prof: 'tip', a: 0.35 })); } });
    const sk = seg(t, tSmash - 0.03, tSmash + 0.25);
    if (sk > 0) put(c, S.splat, 540, y - 30, 0.4 + 0.6 * eo(sk), 0, 1 - seg(t, tSmash + 0.6, tSmash + 1.5) * 0.85);
    c.restore();
    hand(c, 'CRACK!', 540, 420, seg(t, tSmash, tSmash + 0.25), { align: 'center', size: 160, col: C.ver, rot: -0.06 });
    mono(c, '≈ CAR-CRASH SPEEDS', 540, 1460, 40, INK2, seg(t, w(8, 'midair'), w(8, 'midair') + 0.3));
    const rv = seg(t, w(7, 'rival') - 0.1, w(7, 'rival') + 0.4) * (1 - seg(t, tSmash - 0.3, tSmash));
    if (rv > 0) hand(c, 'rival males', 540, 1300, rv, { align: 'center', size: 80, col: INK2 });
  }
  // S9 + S11 cutaway of the real head: casque and forehead packed with bone struts, force spreading
  const CQ = [[40, -96], [180, -112], [300, -114], [322, -100], [320, -22], [250, -24], [150, -38], [70, -46], [20, -60]];
  function sceneSkull(c, t, spread) {
    paper(c); c.save(); cam(c, t, { a: spread ? T.s11 : T.s9, b: spread ? T.s12 : T.s10, z0: spread ? 1.06 : 1.0, z1: spread ? 1.1 : 1.06, cx: 560, cy: 900 });
    put(c, S.forest, -200, -200, 1, 0, 0.3);
    c.save(); c.translate(230, 1000); c.rotate(-0.04 + Math.sin(t * 1.2) * 0.015); c.scale(1.62, 1.62);
    drawHead(c, 'helmeted', { blink: blinkAt(t, 5) });
    const op = spread ? 1 : seg(t, T.s9 - 0.05, T.s9 + 0.4);
    // cut-away window
    c.save(); c.beginPath(); CQ.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath();
    c.globalAlpha = op; c.fillStyle = '#7a5a3e'; c.fill(); c.clip();
    const lp = spread ? 1 : seg(t, w(9, 'packed') - 0.3, w(9, 'struts') + 0.4);
    c.translate(10, -125); c.scale(0.55, 0.42);
    if (lp >= 1) put(c, S.lattice, 0, 0); else drawList(c, S._latStrokes, lp);
    c.restore();
    c.save(); c.globalAlpha = op; c.lineWidth = 4; c.strokeStyle = rgba(INK, 0.8); c.setLineDash([12, 8]); c.beginPath(); CQ.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.stroke(); c.restore();
    // brain
    c.save(); c.globalAlpha = op; c.fillStyle = rgba(C.brain, 0.95); c.beginPath(); c.ellipse(-30, 6, 62, 52, 0, 0, TAU); c.fill(); c.strokeStyle = rgba(INK2, 0.6); c.lineWidth = 3; c.stroke();
    for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(-30 + (i - 1.5) * 24, 6 + Math.sin(i) * 10, 16, 0.3, 2.6); c.stroke(); } c.restore();
    if (spread) {
      const ft = seg(t, T.s11 - 0.1, T.s11 + 0.3), fs = seg(t, w(11, 'spread') - 0.15, w(11, 'spread') + 0.55), glow = Math.sin(seg(t, w(11, 'spread'), w(11, 'out') + 0.5) * Math.PI);
      withSeed(1401, () => {
        drawS(c, mk(qcurve(470, -64, 335, -62, 0, 10), 26, C.ver, { prof: 'tip', a: 0.95 }), ft);
        for (let i = 0; i < 8; i++) { const ty = -100 + i * 13; drawS(c, mk(qcurve(318, -62, 40 - i * 4, ty + rnd(-6, 6), rnd(-20, 20), 12), 9 - i * 0.5, C.ver, { prof: 'tip', a: 0.8 }), fs); }
      });
      if (glow > 0) { c.fillStyle = rgba('#ffffff', 0.25 * glow); c.beginPath(); c.ellipse(-30, 6, 70, 60, 0, 0, TAU); c.fill(); }
    }
    c.restore(); c.restore();
    if (spread) {
      hand(c, 'the blow spreads', 560, 1400, seg(t, w(11, 'spread') - 0.05, w(11, 'spread') + 0.4), { align: 'center', size: 96, col: C.ver });
      hand(c, 'brain: safe', 230, 1180, seg(t, w(11, 'out') + 0.1, w(11, 'out') + 0.5), { align: 'center', size: 70, col: INK2 });
    } else {
      hand(c, 'inside the casque', 560, 520, seg(t, w(9, 'inside') - 0.1, w(9, 'inside') + 0.4), { align: 'center', size: 90 });
      hand(c, 'brain', 180, 1180, seg(t, w(9, 'skull') - 0.1, w(9, 'skull') + 0.4), { align: 'center', size: 70, col: INK2 });
      const sk = seg(t, w(9, 'struts') - 0.1, w(9, 'struts') + 0.4);
      hand(c, 'bone struts', 640, 1380, sk, { align: 'center', size: 96, col: '#7a5a3e' });
      leader(c, 640, 1320, 560, 920, sk, -30);
    }
  }
  // S10 elephant thigh bone comparison
  function sceneElephant(c, t) {
    paper(c); c.save(); cam(c, t, { a: T.s10, b: T.s11, z0: 1.05, z1: 1.0, cx: 540, cy: 960, dx: -20 });
    const ep = seg(t, T.s10, T.s10 + 0.5);
    put(c, S.elephant, 480, 1350, 1.15 * lerp(0.9, 1, eo(ep)), 0, eo(ep));
    // femur highlighted in the hind leg
    const fp = seg(t, w(10, 'thigh') - 0.2, w(10, 'thigh') + 0.4);
    if (fp > 0) withSeed(1501, () => { drawS(c, mk(qcurve(250, 970, 238, 1281, 10, 12), 50, C.bone, { prof: 'even', a: 0.95 }), fp); drawS(c, mk(qcurve(250, 970, 238, 1281, 10, 12), 6, INK2, { prof: 'even', a: 0.6, nb: 0 }), fp); });
    // hornbill strut close-up circle (right top)
    c.save(); c.translate(820, 420 + Math.sin(t * 1.5) * 8);
    c.beginPath(); c.arc(0, 0, 200, 0, TAU); c.fillStyle = rgba(C.brain, 0.25); c.fill(); c.clip();
    c.scale(1.6, 1.6); c.translate(-300, -180); put(c, S.lattice, 0, 0); c.restore();
    c.strokeStyle = rgba(INK2, 0.8); c.lineWidth = 6; c.beginPath(); c.arc(820, 420 + Math.sin(t * 1.5) * 8, 200, 0, TAU); c.stroke();
    c.restore();
    hand(c, 'hornbill struts', 800, 700, seg(t, w(10, 'thicker') - 0.1, w(10, 'thicker') + 0.4), { align: 'center', size: 72 });
    serif(c, '≥', 470, 440, 170, C.ver, seg(t, w(10, 'than'), w(10, 'than') + 0.3));
    hand(c, "elephant's thigh bone", 520, 1490, seg(t, w(10, 'elephants'), w(10, 'elephants') + 0.5), { align: 'center', size: 80, col: INK2 });
  }
  // S12 it laughs; call carries 2 km
  function sceneLaugh(c, t) {
    const pull = seg(t, w(12, 'call') - 0.3, w(12, 'carries') + 0.4);
    paper(c); c.save(); cam(c, t, { a: T.s12, b: T.s13, z0: 1.0, z1: 1.04, cx: 540, cy: 900 });
    put(c, S.canopy, -300, -200, 1, 0, 1);
    const s = lerp(0.7, 0.42, eio(pull)), x = lerp(560, 340, eio(pull)), y = lerp(620, 900, eio(pull));
    put(c, S.branch, x - 60 * s / 0.7, y + 560 * s, s * 1.3, -0.1);
    const laughing = seg(t, w(12, 'laughs') - 0.15, w(12, 'laughs'));
    const open = laughing * (0.5 + 0.5 * Math.abs(Math.sin((t - T.s12) * 11)));
    perchBird(c, t, x, y, s, { open, headRot: -0.25 * laughing + Math.sin(t * 11) * 0.03 * laughing, seed: 8 });
    // laughing notes
    const hk = seg(t, w(12, 'laughs') - 0.1, w(12, 'laughs') + 0.6);
    ['ha', 'ha', 'HA', 'HA!'].forEach((h, i) => { const p = seg(hk, i * 0.2, i * 0.2 + 0.3); if (p > 0) hand(c, h, x + 250 * s / 0.7 + i * 66, y - 200 - i * 60 + Math.sin(t * 6 + i) * 10, p, { size: 70 + i * 16, col: C.casqueD, rot: -0.1 }); });
    // ruler across the canopy, 2 km
    const rp = seg(t, w(12, 'two') - 0.2, w(12, 'kilometers') + 0.4);
    if (rp > 0) { withSeed(1601, () => drawS(c, mk(qcurve(x + 40, 1280, x + 40 + (900 - x) * 1, 1280, -10, 16), 8, INK, { prof: 'even', nb: 0, a: 0.85 }), rp)); }
    c.restore();
    if (rp > 0) serif(c, '2 km', 760, 1170, 150, C.ver, rp);
  }

  const SCENES = [
    [0, (c, t) => sceneHook(c, t, 0, T.s1)], [T.s1, sceneMeet], [T.s2, sceneCasque], [T.s3, sceneHollow], [T.s5, sceneSolid], [T.s6, sceneTenth],
    [T.s7, sceneJoust], [T.s9, (c, t) => sceneSkull(c, t, false)], [T.s10, sceneElephant], [T.s11, (c, t) => sceneSkull(c, t, true)], [T.s12, sceneLaugh],
    [T.s13, (c, t) => sceneHook(c, t, T.s13, DURATION)],
  ];
  const WIPE = 0.4;
  function explainer(ctx, Wc, Hc, t) {
    init();
    ctx.save(); ctx.scale(Wc / W, Hc / HH);
    let i = 0; while (i < SCENES.length - 1 && t >= SCENES[i + 1][0] - 0.12) i++;
    const st = SCENES[i][0] - 0.12, u = i > 0 ? (t - st) / WIPE : 1;
    if (u < 1 && i > 0) {
      ctx.save(); SCENES[i - 1][1](ctx, t); ctx.restore();
      ctx.save(); wipeClip(ctx, u, i * 1.7); SCENES[i][1](ctx, t); ctx.restore(); wipeEdge(ctx, u, i * 1.7);
    } else { ctx.save(); SCENES[i][1](ctx, t); ctx.restore(); }
    ctx.restore();
  }

  function scoreSound(k) {
    const brush = (t, g = 0.35) => k.play('paper', t, { gain: g, minor: true });
    const wipe = (t) => { k.play('swish', t - 0.1, { dur: 0.45, gain: 0.4 }); brush(t, 0.3); };
    const note = (t) => k.play('stroke', t, { gain: 0.35, minor: true });
    // forest room tone + distant birds
    k.noise(0, { dur: DURATION, color: 'pink', filter: 'bandpass', f: 2200, gain: 0.025, a: 0.3 });
    for (let i = 0; i < 9; i++) k.play('blip', 1.2 + i * 3.7, { f: 1800 + (i % 3) * 400, type: 'sine', dur: 0.08, gain: 0.07, minor: true });
    k.play('whoosh', w(0, 'headbutts') - 0.25, { dur: 0.4, gain: 0.5 }); k.play('thud', w(0, 'headbutts') + 0.1, { gain: 0.6 });
    SCENES.slice(1).forEach(([s]) => wipe(s));
    note(w(1, 'helmeted')); note(w(2, 'casque')); brush(w(2, 'block') - 0.1, 0.4);
    [0, 1, 2].forEach((i) => brush(T.s3 + 0.05 + i * 0.25, 0.3)); note(w(3, 'hollow'));
    for (let i = 0; i < 4; i++) k.play('blip', w(4, 'speaker') - 0.5 + i * 0.22, { f: 330 + i * 40, type: 'sine', dur: 0.12, gain: 0.12, minor: true });
    k.play('stamp', w(5, 'solid') - 0.05, { gain: 0.7 }); brush(w(5, 'almost') - 0.2, 0.4);
    for (let i = 0; i < 9; i++) k.play('tick', T.s6 + 0.1 + i * 0.05, { gain: 0.15, minor: true });
    k.play('ding', w(6, 'tenth'), { f: 'E5', gain: 0.2 });
    for (let i = 0; i < 8; i++) k.play('swish', T.s7 + 0.3 + i * 0.33, { dur: 0.2, gain: 0.12, minor: true }); // wingbeats
    k.play('riser', w(8, 'smash') - 1.0, { dur: 1.0, gain: 0.3 });
    k.play('impact', w(8, 'smash') - 0.02, { gain: 1.0 }); k.play('slap', w(8, 'smash'), { gain: 0.7 }); k.play('thud', w(8, 'smash') + 0.02, { gain: 0.8 });
    brush(w(9, 'packed') - 0.2, 0.45); note(w(9, 'skull')); note(w(9, 'struts'));
    note(w(10, 'thicker')); k.play('pop', w(10, 'than'), { gain: 0.4 }); note(w(10, 'elephants'));
    k.play('thud', T.s11 + 0.1, { gain: 0.5 }); k.play('whoosh', w(11, 'spread') - 0.1, { dur: 0.6, gain: 0.35 });
    for (let i = 0; i < 6; i++) k.play('blip', w(12, 'laughs') - 0.1 + i * 0.12, { f: 900 - i * 50, type: 'triangle', dur: 0.07, gain: 0.12 });
    note(w(12, 'two'));
    note(w(13, 'builtin')); k.play('pop', w(14, 'headbutt'), { gain: 0.45 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W; window.VIDEO_H = HH;
})();
