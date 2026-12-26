// ===== Data Storytelling (Lemo-Opuscar dataviz style; clinic-chart palette: manila chart paper, graphite ink,
// oxblood-red and denim-blue pencil leads, warm skin, bone ivory, synovial teal, brass medal; no neon), 1080x1920:
// "Crack your knuckles? One doctor bet his left hand on it. For sixty years." =====
// Uses the bundled Lemo-Opuscar dataviz engine (MIT) via window.LEMO: pencilStroke, handText, leader, ringPath.
// Every hand, joint and prop is drawn here.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  const L = window.LEMO;
  const FONTS = ['700 60px "Caveat"', '700 60px "Newsreader"', '800 60px "Newsreader"', '500 30px "IBM Plex Mono"'];
  try { FONTS.forEach((f) => document.fonts.load(f, 'AaZz09%·:,$×')); } catch (e) { /* render anyway */ }
  const fontsOk = () => { try { return FONTS.every((f) => document.fonts.check(f)); } catch (e) { return true; } };

  // ---------- BEATS: phrases.json from the Kokoro voiceover ----------
  const P = [{"s":0.25,"e":4.75,"text":"Crack your knuckles? One doctor bet his left hand on it. For sixty years.","words":[["crack",0.25],["your",0.64],["knuckles",0.96],["one",1.59],["doctor",1.83],["bet",2.3],["his",2.54],["left",2.78],["hand",3.09],["on",3.41],["it",3.56],["for",3.72],["sixty",3.96],["years",4.35]]},{"s":5.11,"e":7.45,"text":"His mom swore it would give him arthritis.","words":[["his",5.11],["mom",5.32],["swore",5.53],["it",5.87],["would",6.01],["give",6.35],["him",6.63],["arthritis",6.83]]},{"s":7.6,"e":10.26,"text":"So Donald Unger tested it on himself.","words":[["so",7.6],["donald",7.78],["unger",8.31],["tested",8.75],["it",9.28],["on",9.46],["himself",9.64]]},{"s":10.56,"e":12.93,"text":"Left hand: cracked at least twice a day.","words":[["left",10.56],["hand",10.86],["cracked",11.17],["at",11.71],["least",11.86],["twice",12.24],["a",12.63],["day",12.7]]},{"s":13.18,"e":15.39,"text":"Right hand: never cracked. The control.","words":[["right",13.18],["hand",13.54],["never",13.82],["cracked",14.18],["the",14.68],["control",14.89]]},{"s":15.52,"e":18.94,"text":"He counted at least thirty-six thousand five hundred cracks.","words":[["he",15.52],["counted",15.66],["at",16.14],["least",16.28],["thirtysix",16.62],["thousand",17.23],["five",17.78],["hundred",18.05],["cracks",18.53]]},{"s":19.08,"e":20.6,"text":"So what is that pop?","words":[["so",19.08],["what",19.28],["is",19.68],["that",19.89],["pop",20.29]]},{"s":21.14,"e":24.21,"text":"Each knuckle sits in a pouch of slippery fluid.","words":[["each",21.14],["knuckle",21.46],["sits",22.03],["in",22.35],["a",22.51],["pouch",22.59],["of",23.0],["slippery",23.16],["fluid",23.81]]},{"s":24.42,"e":27.29,"text":"Pull the bones apart, and the pressure drops.","words":[["pull",24.42],["the",24.74],["bones",24.98],["apart",25.38],["and",25.78],["the",26.02],["pressure",26.26],["drops",26.9]]},{"s":28.23,"e":31.69,"text":"A gas bubble opens in under a third of a second.","words":[["a",28.23],["gas",28.33],["bubble",28.61],["opens",29.17],["in",29.63],["under",29.82],["a",30.29],["third",30.38],["of",30.85],["a",31.04],["second",31.13]]},{"s":32.0,"e":35.21,"text":"Scientists argued about that sound for decades.","words":[["scientists",32.0],["argued",32.8],["about",33.28],["that",33.68],["sound",34.01],["for",34.41],["decades",34.65]]},{"s":35.55,"e":36.9,"text":"Opening? Or popping?","words":[["opening",35.55],["or",36.14],["popping",36.31]]},{"s":37.43,"e":43.61,"text":"A 2015 MRI saw it opening. Newer math says the pop is a partial collapse.","words":[["a",37.43],["2015",37.54],["mri",37.97],["saw",38.29],["it",38.62],["opening",38.84],["newer",39.6],["math",40.14],["says",40.57],["the",41.0],["pop",41.33],["is",41.65],["a",41.87],["partial",41.98],["collapse",42.74]]},{"s":43.79,"e":45.68,"text":"So after sixty years?","words":[["so",43.79],["after",44.01],["sixty",44.57],["years",45.12]]},{"s":46.61,"e":48.96,"text":"No arthritis. In either hand.","words":[["no",46.61],["arthritis",46.81],["in",47.73],["either",47.94],["hand",48.55]]},{"s":49.4,"e":51.73,"text":"He won an Ig Nobel Prize for it.","words":[["he",49.4],["won",49.6],["an",49.89],["ig",50.08],["nobel",50.27],["prize",50.76],["for",51.24],["it",51.53]]},{"s":51.88,"e":56.95,"text":"Oh, and that bubble lingers. A knuckle needs about twenty minutes before it'll crack again.","words":[["oh",51.88],["and",52.02],["that",52.23],["bubble",52.51],["lingers",52.92],["a",53.41],["knuckle",53.48],["needs",53.96],["about",54.31],["twenty",54.66],["minutes",55.07],["before",55.56],["itll",55.98],["crack",56.26],["again",56.6]]},{"s":57.14,"e":59.53,"text":"So be honest. Which hand do you crack?","words":[["so",57.14],["be",57.3],["honest",57.47],["which",57.96],["hand",58.37],["do",58.7],["you",58.87],["crack",59.11]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = Math.min(59.9, +(P[P.length - 1].e + 1.0).toFixed(2));

  // ---------- small math ----------
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const ss = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
  const eo = (t) => 1 - Math.pow(1 - clamp(t), 3);
  const eio = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  const back = (t) => { t = clamp(t); const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
  const hash = (n) => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
  const fmt = (n) => Math.round(n).toLocaleString('en-US');

  // ---------- palette: clinic chart ----------
  const C = {
    paper: '#EFE6D2', dot: '#D8CCB1', ink: '#2B2622', soft: '#6F665A', rule: '#D2C6AC',
    red: '#A8322D', redD: '#7A2420', blue: '#2F5A8A', blueD: '#22426A',
    skin: '#E2B08E', skinD: '#C48C69', skinL: '#F1CDB2', nail: '#F3DCCB', bone: '#EFE7D3', boneD: '#CBBE9F',
    cart: '#D9E6EA', fluid: '#8FC2C0', fluidD: '#4F8E8C', gas: '#F7F4EA', card: '#F8F3E6', brass: '#C49A3C', brassD: '#8C6A22',
    mri: '#1F2326', mriL: '#9BA3A6',
  };

  // ---------- paper (cached) ----------
  let PAPER = null;
  function init() {
    if (PAPER) return;
    PAPER = document.createElement('canvas'); PAPER.width = W; PAPER.height = HH;
    const g = PAPER.getContext('2d');
    g.fillStyle = C.paper; g.fillRect(0, 0, W, HH);
    const nz = window.H.makeNoise(47);
    for (let y = 0; y < HH; y += 4) for (let x = 0; x < W; x += 4) {
      const v = nz.fbm2(x * 0.008, y * 0.008, 3) * 0.6 + nz.n2(x * 0.12, y * 0.035) * 0.4;
      g.fillStyle = `rgba(${v > 0 ? '255,252,242' : '90,70,40'},${Math.abs(v) * 0.08})`; g.fillRect(x, y, 4, 4);
    }
    // chart-paper grid: faint squares, a darker line every 5
    for (let x = 0; x <= W; x += 36) { g.fillStyle = (x / 36) % 5 === 0 ? 'rgba(150,120,80,0.16)' : 'rgba(150,120,80,0.07)'; g.fillRect(x, 0, 1.4, HH); }
    for (let y = 0; y <= HH; y += 36) { g.fillStyle = (y / 36) % 5 === 0 ? 'rgba(150,120,80,0.16)' : 'rgba(150,120,80,0.07)'; g.fillRect(0, y, W, 1.4); }
  }
  function paper(c) { c.drawImage(PAPER, 0, 0); }

  // ---------- text ----------
  const hand = (c, s, x, y, o = {}) => L.handText(c, s, x, y, { weight: fontsOk() ? 700 : '700 ', ...o });
  function serif(c, s, x, y, size, col = C.ink, a = 1, align = 'center', weight = 700, max = W - 100) {
    if (a <= 0) return;
    c.save(); c.globalAlpha *= a; c.font = `${weight} ${size}px "Newsreader"`; c.fillStyle = col; c.textAlign = align; c.textBaseline = 'alphabetic';
    let sz = size; while (c.measureText(s).width > max && sz > 30) { sz -= 4; c.font = `${weight} ${sz}px "Newsreader"`; }
    c.fillText(s, x, y); c.restore();
  }
  function mono(c, s, x, y, size, col = C.soft, a = 1, align = 'center') {
    if (a <= 0) return;
    c.save(); c.globalAlpha *= a; c.font = `500 ${size}px "IBM Plex Mono"`; c.fillStyle = col; c.textAlign = align;
    let sz = size; while (c.measureText(s).width > W - 90 && sz > 18) { sz -= 2; c.font = `500 ${sz}px "IBM Plex Mono"`; }
    c.fillText(s, x, y); c.restore();
  }
  function plate(c, x, y, w_, h_, a = 0.92) { c.save(); c.fillStyle = `rgba(239,230,210,${a})`; c.fillRect(x, y, w_, h_); c.restore(); }
  function poly(c, pts) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); }
  const outline = (c, pts, seed, col = C.ink, wd = 3) => L.pencilStroke(c, [...pts, pts[0]], { color: col, width: wd, seed, passes: 1, wobble: 0.35 });
  function capsulePts(x0, y0, x1, y1, r, n = 10) { // a stadium from (x0,y0) to (x1,y1)
    const a = Math.atan2(y1 - y0, x1 - x0), out = [];
    for (let i = 0; i <= n; i++) { const t = a + Math.PI / 2 + (i / n) * Math.PI; out.push([x0 + Math.cos(t) * r, y0 + Math.sin(t) * r]); }
    for (let i = 0; i <= n; i++) { const t = a - Math.PI / 2 + (i / n) * Math.PI; out.push([x1 + Math.cos(t) * r, y1 + Math.sin(t) * r]); }
    return out;
  }
  function rrPts(x, y, w_, h_, r, n = 6) {
    const out = [], cs = [[x + w_ - r, y + r, -Math.PI / 2], [x + w_ - r, y + h_ - r, 0], [x + r, y + h_ - r, Math.PI / 2], [x + r, y + r, Math.PI]];
    for (const [cx, cy, a0] of cs) for (let i = 0; i <= n; i++) { const a = a0 + (i / n) * Math.PI / 2; out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
    return out;
  }

  // ---------- the red-blue pencil (screen space) ----------
  function pencil(c, x, y, o = {}) {
    const { ang = 0.62, lift = 0, red = false, s = 1 } = o;
    c.save(); c.globalAlpha = 0.2 - lift * 0.08; c.fillStyle = 'rgb(40,32,24)';
    c.translate(x + 6 + lift * 50, y + 9 + lift * 60); c.rotate(ang); c.scale(s, s);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(70, -15); c.lineTo(560, -15); c.lineTo(560, 15); c.lineTo(70, 15); c.closePath(); c.fill(); c.restore();
    c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
    c.fillStyle = '#E2C79E'; c.beginPath(); c.moveTo(16, -4); c.lineTo(70, -16); c.lineTo(70, 16); c.lineTo(16, 4); c.closePath(); c.fill();
    c.fillStyle = red ? C.red : C.blue; c.beginPath(); c.moveTo(0, 0); c.lineTo(18, -4.5); c.lineTo(18, 4.5); c.closePath(); c.fill();
    c.fillRect(70, -16, 500, 32);
    c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(70, -16, 500, 9); c.fillStyle = 'rgba(0,0,0,0.16)'; c.fillRect(70, 7, 500, 9);
    c.restore();
  }

  // ---------- the hand: back view, fingers up, wrist at (x,y). side = 'L' (thumb on +x) | 'R' (thumb on -x) ----------
  // o: t, seed, flex[4] (0..1 per finger, pinky->index), point (only index straight), age (0..1), tint ('red'|'blue'|null),
  //    pops (array of finger indices to show a crack burst on, with o.popK 0..1), label
  const FING = [{ x: -108, len: 200, r: 30 }, { x: -38, len: 262, r: 33 }, { x: 34, len: 286, r: 34 }, { x: 104, len: 252, r: 33 }]; // pinky, ring, middle, index
  function knucklePt(x, y, s, side, i) { const sx = side === 'L' ? 1 : -1; return [x + FING[i].x * sx * s, y - 330 * s]; }
  function handDraw(c, x, y, s, side, o = {}) {
    const t = o.t || 0, seed = o.seed || 1, age = o.age || 0;
    c.save(); c.translate(x, y); c.scale(side === 'L' ? s : -s, s);
    const breathe = Math.sin(t * 1.7 + seed) * 4;
    c.translate(0, breathe);
    // wrist + sleeve cuff
    const wrist = [[-120, 140], [-118, -20], [118, -20], [120, 140]];
    c.fillStyle = C.skin; poly(c, wrist); c.fill();
    c.fillStyle = o.cuff || '#F4F1EA'; poly(c, [[-150, 260], [-140, 90], [140, 90], [150, 260]]); c.fill();
    outline(c, [[-150, 260], [-140, 90], [140, 90], [150, 260]], seed + 90, C.ink, 3);
    // thumb (on +x), drawn under the palm
    const th = o.thumb != null ? o.thumb : 0;
    const tA = -0.75 - th * 0.5, tx0 = 118, ty0 = -110, tl = 190;
    const thumb = capsulePts(tx0, ty0, tx0 + Math.cos(tA) * tl, ty0 + Math.sin(tA) * tl, 40);
    c.fillStyle = C.skin; poly(c, thumb); c.fill(); outline(c, thumb, seed + 7);
    // fingers
    for (let i = 0; i < 4; i++) {
      const f = FING[i]; let fl = o.flex ? o.flex[i] : 0;
      if (o.point) fl = i === 3 ? 0 : 0.85;
      const wag = o.wag ? Math.sin(t * 9) * 0.12 * (i === 3 ? 1 : 0) : 0;
      const len = f.len * (1 - 0.6 * fl), ang = -Math.PI / 2 + (i - 1.5) * 0.06 + wag;
      const bx = f.x, by = -320, ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
      const pts = capsulePts(bx, by, ex, ey, f.r);
      c.fillStyle = C.skin; poly(c, pts); c.fill();
      // nail (only when the finger is mostly straight)
      if (fl < 0.5) { c.fillStyle = C.nail; c.beginPath(); c.ellipse(ex + Math.cos(ang) * -26, ey + Math.sin(ang) * -26, f.r * 0.62, f.r * 0.85, ang + Math.PI / 2, 0, TAU); c.fill(); }
      // joint creases
      for (const u of [0.45, 0.75]) { if (fl > 0.5 && u > 0.6) continue; const jx = bx + Math.cos(ang) * len * u, jy = by + Math.sin(ang) * len * u;
        L.pencilStroke(c, [[jx - f.r * 0.5, jy + 3], [jx, jy - 3], [jx + f.r * 0.5, jy + 3]], { color: C.skinD, width: 3, seed: seed + i * 10 + u * 7, passes: 1 }); }
      outline(c, pts, seed + 20 + i);
    }
    // palm (back of hand)
    const palm = [[-146, -330], [-150, -200], [-128, -20], [128, -20], [150, -160], [146, -330], [80, -352], [0, -356], [-80, -350]];
    c.fillStyle = C.skin; poly(c, palm); c.fill();
    c.fillStyle = 'rgba(196,140,105,0.35)'; c.beginPath(); c.ellipse(-40, -150, 70, 110, 0.1, 0, TAU); c.fill();
    outline(c, [[-146, -330], [-150, -200], [-128, -20]], seed + 31); outline(c, [[128, -20], [150, -160], [146, -330]], seed + 32);
    // knuckle bumps
    for (let i = 0; i < 4; i++) { const kx = FING[i].x; c.fillStyle = C.skinL; c.beginPath(); c.ellipse(kx, -322, FING[i].r * 0.8, 14, 0, 0, TAU); c.fill();
      L.pencilStroke(c, [[kx - 22, -316], [kx, -330], [kx + 22, -316]], { color: C.skinD, width: 3, seed: seed + 40 + i, passes: 1 }); }
    // tendons
    for (let i = 0; i < 4; i++) L.pencilStroke(c, [[FING[i].x * 0.4, -40], [FING[i].x * 0.92, -290]], { color: 'rgba(160,110,80,0.45)', width: 3, seed: seed + 50 + i, passes: 1 });
    // age: wrinkles and spots
    if (age > 0) {
      c.save(); c.globalAlpha = age;
      for (let i = 0; i < 5; i++) L.pencilStroke(c, [[-90, -80 - i * 14], [-30, -86 - i * 14], [40, -80 - i * 14]], { color: C.skinD, width: 2.5, seed: seed + 60 + i, passes: 1 });
      c.fillStyle = 'rgba(150,100,60,0.5)'; for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(-90 + hash(seed + i) * 180, -260 + hash(seed + i * 3) * 200, 6 + hash(i) * 6, 0, TAU); c.fill(); }
      c.restore();
    }
    // tint wash (red = cracked hand, blue = control)
    if (o.tint) { c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = o.tintA != null ? o.tintA : 0.22; c.fillStyle = o.tint === 'red' ? '#E07A6A' : '#7FA6D6';
      poly(c, palm); c.fill(); for (let i = 0; i < 4; i++) { const f = FING[i]; poly(c, capsulePts(f.x, -320, f.x, -320 - f.len * (1 - 0.6 * (o.flex ? o.flex[i] : 0)), f.r)); c.fill(); } c.restore(); }
    c.restore();
  }
  // a crack burst at a knuckle (screen space): rays + a little "pop"
  function popBurst(c, x, y, k, col = C.red, s = 1, word = 'pop') {
    if (k <= 0 || k >= 1) return;
    const a = 1 - k, r0 = 26 * s + k * 40 * s, r1 = r0 + 34 * s * (1 - k * 0.5);
    c.save(); c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = 6 * s; c.lineCap = 'round';
    for (let i = 0; i < 7; i++) { const an = -Math.PI / 2 + (i - 3) * 0.42; c.beginPath(); c.moveTo(x + Math.cos(an) * r0, y + Math.sin(an) * r0); c.lineTo(x + Math.cos(an) * r1, y + Math.sin(an) * r1); c.stroke(); }
    c.restore();
    if (word) hand(c, word, x, y - r1 - 16 * s, { size: 54 * s, color: col, progress: 1, align: 'center', alpha: a });
  }

  // ---------- the joint, cut open (side cross-section), centred at (x,y) ----------
  // o: gap (px), bubble (0..1 size), collapse (0..1 partial collapse), pressure (0..1), t
  function joint(c, x, y, s, o = {}) {
    const t = o.t || 0, gap = o.gap || 0;
    c.save(); c.translate(x, y); c.scale(s, s);
    // capsule (soft tissue) + fluid
    const cap = rrPts(-230, -190 - gap, 460, 380 + gap * 2, 150);
    c.fillStyle = 'rgba(226,176,142,0.55)'; poly(c, rrPts(-280, -250 - gap, 560, 500 + gap * 2, 190)); c.fill();
    c.fillStyle = C.fluid; poly(c, cap); c.fill();
    // fluid shimmer
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 4;
    for (let i = 0; i < 6; i++) { const yy = -120 - gap + i * (240 + gap * 2) / 5, ph = t * 2 + i; c.beginPath(); c.moveTo(-180, yy + Math.sin(ph) * 6); c.quadraticCurveTo(0, yy - 10 + Math.cos(ph) * 6, 180, yy + Math.sin(ph + 1) * 6); c.stroke(); }
    // lower bone: shaft + rounded head (top at y = +18)
    const low = [[-120, 470], [-120, 220], [-150, 150], ...Array.from({ length: 15 }, (_, i) => { const a = Math.PI + (i / 14) * Math.PI; return [Math.cos(a) * 150, 90 + Math.sin(a) * 112]; }), [150, 150], [120, 220], [120, 470], [40, 490], [-30, 460]];
    c.fillStyle = C.bone; poly(c, low); c.fill();
    c.fillStyle = C.cart; c.beginPath(); c.ellipse(0, 90, 150, 112, 0, Math.PI, TAU); c.ellipse(0, 90, 130, 94, 0, TAU, Math.PI, true); c.fill();
    outline(c, low, 71);
    // upper bone: shaft + cupped base (bottom at y = -18 - gap)
    const ub = -10 - gap;
    const up = [[-118, -470], [-118, ub - 150], [-160, ub - 80], ...Array.from({ length: 13 }, (_, i) => [-162 + (i / 12) * 324, ub - 40 * Math.sin(Math.PI * i / 12)]), [160, ub - 80], [118, ub - 150], [118, -470], [30, -490], [-40, -460]];
    c.save(); c.fillStyle = C.bone; poly(c, up); c.fill(); c.restore(); c.fillStyle = C.cart; c.beginPath(); for (let i = 0; i <= 12; i++) { const x = -150 + i * 25, y = ub - 40 * Math.sin(Math.PI * (x + 162) / 324) + 2; i ? c.lineTo(x, y) : c.moveTo(x, y); } for (let i = 12; i >= 0; i--) { const x = -150 + i * 25, y = ub - 40 * Math.sin(Math.PI * (x + 162) / 324) - 20; c.lineTo(x, y); } c.closePath(); c.fill(); outline(c, up, 72);
    // bone hatching
    c.save(); poly(c, low); c.clip(); c.strokeStyle = 'rgba(160,140,100,0.35)'; c.lineWidth = 3; for (let i = -10; i < 20; i++) { c.beginPath(); c.moveTo(-200 + i * 40, 520); c.lineTo(-200 + i * 40 + 300, 220); c.stroke(); } c.restore();
    c.save(); poly(c, up); c.clip(); c.strokeStyle = 'rgba(160,140,100,0.35)'; c.lineWidth = 3; for (let i = -10; i < 20; i++) { c.beginPath(); c.moveTo(-200 + i * 40, -220); c.lineTo(-200 + i * 40 + 300, -520); c.stroke(); } c.restore();
    outline(c, cap, 73, C.fluidD, 3);
    // bubble in the gap
    if (o.bubble > 0) {
      const by = (-22 + (-10 - gap - 40)) / 2, br = 22 + o.bubble * (26 + gap * 0.3);
      const col = o.collapse || 0, squash = 1 - col * 0.45;
      c.fillStyle = C.gas; c.beginPath(); c.ellipse(0, by, br * (1 + col * 0.25), br * squash, 0, 0, TAU); c.fill();
      c.strokeStyle = C.ink; c.lineWidth = 4; c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.arc(-br * 0.35, by - br * 0.35 * squash, br * 0.22, 0, TAU); c.fill();
      // little satellites when it partly collapses
      if (col > 0.2) for (let i = 0; i < 5; i++) { const an = i * 1.25 + t; c.fillStyle = C.gas; c.beginPath(); c.arc(Math.cos(an) * br * 1.4, by + Math.sin(an) * br * 0.7, 8, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 2.5; c.stroke(); }
    }
    c.restore();
  }

  // ---------- camera ----------
  function cam(c, t, s0, z0, z1, dur, cx = W / 2, cy = HH / 2) {
    const u = clamp((t - s0) / dur), z = lerp(z0, z1, ss(u));
    c.translate(cx + Math.sin(t * 0.7) * 10, cy + Math.cos(t * 0.53) * 8); c.scale(z, z); c.translate(-cx, -cy);
  }
  function shake(c, t, t0, amp = 18) { const k = t - t0; if (k > 0 && k < 0.45) { const d = 1 - k / 0.45; c.translate(Math.sin(k * 90) * amp * d, Math.cos(k * 77) * amp * d); } }
  function punch(c, t, t0, amt = 0.08, cx = W / 2, cy = 1000) { const k = t - t0; if (k > 0 && k < 0.5) { const z = 1 + amt * Math.exp(-k * 9) * (k < 0.06 ? k / 0.06 : 1); c.translate(cx, cy); c.scale(z, z); c.translate(-cx, -cy); } }

  // ---------- scene starts: the pan lands on each line's first word ----------
  const PAN = 0.36;
  const T = []; for (let i = 1; i < P.length; i++) T[i] = +(P[i].s - PAN + 0.04).toFixed(3);

  // the pair of hands used by the hook, the 60-years scene and the ending
  const HL = { x: 300, y: 1330, s: 1.0 }, HR = { x: 780, y: 1330, s: 1.0 };
  function pair(c, t, o = {}) {
    const flexL = [0, 1, 2, 3].map((i) => { const k = ((t * 0.9 + i * 0.23) % 1.6); return o.still ? 0 : (k < 0.35 ? Math.sin(k / 0.35 * Math.PI) * 0.55 : 0); });
    handDraw(c, HL.x, HL.y, HL.s, 'L', { t, seed: 3, flex: flexL, age: o.age || 0, tint: 'red', tintA: o.tintA });
    handDraw(c, HR.x, HR.y, HR.s, 'R', { t, seed: 11, age: o.age || 0, tint: 'blue', tintA: o.tintA });
    if (!o.still) for (let i = 0; i < 4; i++) { const k = ((t * 0.9 + i * 0.23) % 1.6); if (k > 0.3 && k < 0.75) { const p = knucklePt(HL.x, HL.y, HL.s, 'L', i); popBurst(c, p[0], p[1] - 30, (k - 0.3) / 0.45, C.red, 0.9, i % 2 ? '' : 'pop'); } }
  }
  function lrLabels(c, a = 1) {
    serif(c, 'LEFT', HL.x, 1520, 72, C.red, a, 'center', 800); serif(c, 'RIGHT', HR.x, 1520, 72, C.blue, a, 'center', 800);
  }

  // 0. HOOK (and the ENDING, which mirrors it so the loop is seamless)
  function sceneHook(c, t, s0, end) {
    const ending = s0 > 1;
    paper(c);
    c.save(); cam(c, t, s0, 1.0, 1.05, end - s0, W / 2, 1100);
    pair(c, t);
    c.restore();
    if (!ending) {
      const a = 1 - seg(t, 1.6, 1.95);
      if (a > 0) {
        plate(c, 50, 170, W - 100, 280, 0.9 * a);
        serif(c, 'ONE HAND.', W / 2, 295, 140, C.red, a, 'center', 800, 960);
        serif(c, '60 YEARS.', W / 2, 425, 140, C.ink, a, 'center', 800, 960);
        plate(c, 110, 500, 400, 100, 0.85 * a); hand(c, 'arthritis?', 300, 575, { size: 80, color: C.red, progress: 1, align: 'center', alpha: a });
      }
      lrLabels(c, 1);
      const lb = seg(t, 1.9, 2.5);
      if (lb > 0) { plate(c, 90, 230, 900, 120, 0.85); hand(c, 'cracked: every day', 300, 310, { size: 64, color: C.red, progress: lb, align: 'center' }); hand(c, 'never', 800, 310, { size: 64, color: C.blue, progress: seg(t, 2.3, 2.8), align: 'center' }); }
      const sx = seg(t, w(0, 'sixty') - 0.15, w(0, 'sixty') + 0.3);
      if (sx > 0) { plate(c, 300, 400, 480, 120, 0.85); hand(c, '60 years', 540, 490, { size: 96, color: C.ink, progress: sx, align: 'center' }); }
      pencil(c, 930 + Math.sin(t * 2) * 20, 560 + Math.cos(t * 1.6) * 16, { lift: 0.4 + Math.sin(t * 3) * 0.2, red: true, s: 0.9 });
    } else {
      lrLabels(c, 1);
      plate(c, 50, 190, W - 100, 300, 0.92);
      serif(c, 'Which hand', W / 2, 310, 120, C.ink, seg(t, s0 + 0.05, s0 + 0.4), 'center', 800, 960);
      serif(c, 'do YOU crack?', W / 2, 440, 110, C.red, seg(t, s0 + 0.2, s0 + 0.6), 'center', 800, 960);
      const tw = w(17, 'which');
      const kL = seg(t, tw - 0.1, tw + 0.3), kR = seg(t, tw + 0.35, tw + 0.75);
      if (kL > 0) L.pencilStroke(c, L.ringPath(HL.x, 1500, 130, 5, 1.1), { color: C.red, width: 6, progress: kL, seed: 12 });
      if (kR > 0) L.pencilStroke(c, L.ringPath(HR.x, 1500, 150, 6, 1.1), { color: C.blue, width: 6, progress: kR, seed: 13 });
      pencil(c, 930 + Math.sin(t * 3) * 16, 560 + Math.cos(t * 2.3) * 12, { lift: 0.4 + Math.sin(t * 4) * 0.2, s: 0.9 });
    }
  }

  // 1. "His mom swore it would give him arthritis." a wagging pointing hand + a pinned quote card
  function sceneMom(c, t) {
    const s0 = T[1]; paper(c);
    const tA = w(1, 'arthritis');
    c.save(); cam(c, t, s0, 1.04, 1.0, 2.4, W / 2, 1000);
    // quote card
    c.save(); c.translate(540, 560); c.rotate(-0.04);
    c.fillStyle = C.card; c.fillRect(-420, -230, 840, 460); outline(c, [[-420, -230], [420, -230], [420, 230], [-420, 230]], 5);
    c.fillStyle = C.red; c.beginPath(); c.arc(0, -230, 18, 0, TAU); c.fill();
    hand(c, '"Don\'t crack them!', 0, -90, { size: 92, color: C.ink, progress: 1, align: 'center' });
    hand(c, 'You\'ll get', 0, 20, { size: 92, color: C.ink, progress: 1, align: 'center' });
    const ak = seg(t, tA - 0.15, tA + 0.35);
    hand(c, 'ARTHRITIS!"', 0, 150, { size: 110, color: C.red, progress: Math.max(0.12, ak), align: 'center' });
    c.restore();
    mono(c, 'his mom (and his aunts)', 540, 860, 34, C.soft);
    handDraw(c, 620, 1800, 1.5, 'R', { t, seed: 21, point: true, wag: true, cuff: '#C9B9D6' });
    c.restore();
    if (ak > 0) L.pencilStroke(c, [[260, 760], [820, 758]], { color: C.red, width: 7, progress: ak, seed: 9 });
  }

  // 2. "So Donald Unger tested it on himself." lab notebook: one subject, two hands
  function sceneExperiment(c, t) {
    const s0 = T[2]; paper(c);
    const tD = w(2, 'donald'), tH = w(2, 'himself');
    c.save(); cam(c, t, s0, 1.0, 1.05, 2.8, W / 2, 900);
    c.save(); c.translate(540, 900); c.rotate(0.02);
    c.fillStyle = C.card; c.fillRect(-460, -620, 920, 1240); outline(c, [[-460, -620], [460, -620], [460, 620], [-460, 620]], 31);
    for (let i = 0; i < 18; i++) L.pencilStroke(c, [[-420, -460 + i * 64], [420, -460 + i * 64]], { color: 'rgba(47,90,138,0.22)', width: 2, seed: 40 + i, passes: 1 });
    L.pencilStroke(c, [[-340, -600], [-340, 600]], { color: 'rgba(168,50,45,0.4)', width: 3, seed: 39, passes: 1 });
    serif(c, 'EXPERIMENT', 40, -500, 92, C.ink, 1, 'center', 800, 700);
    hand(c, 'subject: Dr. Donald Unger', 40, -390, { size: 62, color: C.ink, progress: Math.max(0.25, seg(t, tD - 0.25, tD + 0.5)), align: 'center' });
    const hk = seg(t, tH - 0.2, tH + 0.35);
    hand(c, '(himself)', 40, -310, { size: 62, color: C.red, progress: Math.max(0.1, hk), align: 'center' });
    c.restore();
    handDraw(c, 330, 1390, 0.72, 'L', { t, seed: 3, tint: 'red' });
    handDraw(c, 750, 1390, 0.72, 'R', { t, seed: 11, tint: 'blue' });
    serif(c, 'TEST', 330, 1490, 64, C.red, 1, 'center', 800); serif(c, 'CONTROL', 750, 1490, 64, C.blue, 1, 'center', 800);
    c.restore();
    if (hk > 0) L.pencilStroke(c, L.ringPath(580, 590, 150, 3, 1.15), { color: C.red, width: 5, progress: hk, seed: 14 });
  }

  // 3. "Left hand: cracked at least twice a day." big left hand popping + a tally week
  function sceneLeft(c, t) {
    const s0 = T[3]; paper(c);
    const tT = w(3, 'twice'), tD = w(3, 'day');
    c.save(); cam(c, t, s0, 1.1, 1.0, 2.6, W / 2, 1000);
    const k1 = (t - (tT - 0.05)), k2 = (t - (tT + 0.35));
    const flex = [0, 0, 0, 0];
    for (let i = 0; i < 4; i++) { const p1 = k1 * 3.5 - i * 0.12, p2 = k2 * 3.5 - i * 0.12; flex[i] = Math.max(p1 > 0 && p1 < 1 ? Math.sin(p1 * Math.PI) : 0, p2 > 0 && p2 < 1 ? Math.sin(p2 * Math.PI) : 0) * 0.6; }
    handDraw(c, 540, 1500, 1.45, 'L', { t, seed: 3, flex, tint: 'red' });
    for (let i = 0; i < 4; i++) { const p = knucklePt(540, 1500, 1.45, 'L', i); popBurst(c, p[0], p[1] - 40, k1 * 2.2 - i * 0.1 - 0.15, C.red, 1.2, i === 1 ? 'pop!' : ''); popBurst(c, p[0], p[1] - 40, k2 * 2.2 - i * 0.1 - 0.15, C.red, 1.2, i === 2 ? 'pop!' : ''); }
    c.restore();
    serif(c, 'LEFT HAND', 540, 300, 120, C.red, 1, 'center', 800);
    // tally: a week of days, 2 marks each
    const dk = seg(t, tT - 0.1, tD + 0.6);
    plate(c, 70, 340, 940, 170, 0.85);
    for (let d = 0; d < 7; d++) {
      const x = 130 + d * 132; mono(c, 'MTWTFSS'[d], x + 30, 380, 30, C.soft, 1);
      for (let m = 0; m < 2; m++) { const k = seg(dk * 14, d * 2 + m, d * 2 + m + 1); if (k > 0) L.pencilStroke(c, [[x + 14 + m * 30, 400], [x + 18 + m * 30, 480]], { color: C.red, width: 7, progress: k, seed: d * 3 + m }); }
    }
    hand(c, '2x a day', 860, 600, { size: 70, color: C.red, progress: seg(t, tT - 0.1, tT + 0.4), align: 'center' });
  }

  // 4. "Right hand: left alone. The control." the right hand sits, blue, a CONTROL stamp
  function sceneRight(c, t) {
    const s0 = T[4]; paper(c);
    const tC = w(4, 'control');
    c.save(); cam(c, t, s0, 1.0, 1.08, 2.4, W / 2, 1000);
    handDraw(c, 540, 1500, 1.45, 'R', { t, seed: 11, tint: 'blue' });
    c.restore();
    serif(c, 'RIGHT HAND', 540, 300, 120, C.blue, 1, 'center', 800);
    plate(c, 70, 340, 940, 170, 0.85);
    for (let d = 0; d < 7; d++) { const x = 130 + d * 132; mono(c, 'MTWTFSS'[d], x + 30, 380, 30, C.soft, 1); mono(c, '0', x + 30, 470, 52, C.blue, 1); }
    const n = seg(t, tC - 0.08, tC + 0.12);
    if (n > 0) { const s = back(n) * (1 + 0.2 * (1 - seg(t, tC, tC + 0.25))); c.save(); c.translate(560, 720); c.rotate(-0.12); c.scale(s, s);
      c.strokeStyle = C.blue; c.lineWidth = 12; c.strokeRect(-300, -95, 600, 170); serif(c, 'CONTROL', 0, 45, 130, C.blue, 0.95, 'center', 800, 540); c.restore(); }
    else { const nk = seg(t, w(4, 'never') - 0.25, w(4, 'never') + 0.3); hand(c, 'never', 910, 820, { size: 84, color: C.blue, progress: nk, align: 'center' }); hand(c, 'cracked', 910, 910, { size: 84, color: C.blue, progress: nk, align: 'center' }); }
  }

  // 5. "That's thirty-six thousand five hundred cracks, at least." a unit chart: 1 dot = 50 cracks
  const UC = { cols: 26, rows: 29, n: 730 };
  function sceneCount(c, t) {
    const s0 = T[5]; paper(c);
    const tEnd = w(5, 'cracks'), tL = w(5, 'least');
    c.save(); cam(c, t, s0, 1.06, 1.0, 3.0, W / 2, 1000);
    const n = Math.floor(UC.n * eo(seg(t, s0 - 0.6, tEnd)));
    const gx = 120, gy = 560, st = 32.5;
    for (let i = 0; i < UC.cols * UC.rows; i++) {
      const x = gx + (i % UC.cols) * st, y = gy + Math.floor(i / UC.cols) * st;
      if (i < n) { c.fillStyle = C.red; c.beginPath(); c.arc(x, y, 11, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 1.6; c.stroke(); }
      else if (i < UC.n) { c.fillStyle = C.rule; c.fillRect(x - 2, y - 2, 4, 4); }
    }
    c.restore();
    plate(c, 60, 190, 960, 300, 0.92);
    const shown = n >= UC.n ? 36500 : Math.round(n * 50 / 100) * 100;
    serif(c, fmt(Math.max(50, shown)), W / 2, 360, 190, C.red, 1, 'center', 800);
    mono(c, '1 dot = 50 cracks · left hand', W / 2, 440, 32, C.soft);
    const lk = seg(t, w(5, 'counted') - 0.15, w(5, 'counted') + 0.35);
    if (lk > 0) { plate(c, 580, 1520 - 120, 440, 100, 0.9); hand(c, 'his own count', 800, 1480 - 20, { size: 80, color: C.red, progress: lk, align: 'center' }); }
  }

  // 6. "So what is that pop?" zoom on one knuckle with a question mark
  function scenePop(c, t) {
    const s0 = T[6]; paper(c);
    const tP = w(6, 'pop');
    c.save(); cam(c, t, s0, 1.0, 1.25, 1.8, 540, 760);
    handDraw(c, 560, 1900, 2.3, 'L', { t, seed: 3, tint: 'red', flex: [0, Math.max(0, Math.sin(seg(t, tP - 0.2, tP + 0.3) * Math.PI)) * 0.4, 0, 0] });
    c.restore();
    const p = seg(t, tP - 0.1, tP + 0.25);
    popBurst(c, 520, 760, seg(t, tP - 0.05, tP + 0.5), C.red, 2.0, 'POP');
    hand(c, '?', 190, 560, { size: 300, color: C.blue, progress: Math.max(0.2, seg(t, s0 + 0.1, s0 + 0.6)), align: 'center' });
    if (p > 0) L.pencilStroke(c, L.ringPath(530, 820, 190, 4, 1.1), { color: C.blue, width: 6, progress: p, seed: 15 });
  }

  // 7. "Each knuckle sits in a pouch of slippery fluid." the joint cut open, labels
  function scenePouch(c, t) {
    const s0 = T[7]; paper(c);
    const tK = w(7, 'knuckle'), tPo = w(7, 'pouch'), tF = w(7, 'fluid');
    c.save(); cam(c, t, s0, 1.12, 1.0, 3.0, W / 2, 980);
    joint(c, 540, 980, 1.25, { t, gap: 0 });
    c.restore();
    serif(c, 'Inside a knuckle', W / 2, 300, 96, C.ink, 1, 'center', 800);
    mono(c, 'cut-open view · illustration', W / 2, 360, 28, C.soft);
    const lb = (s, x, y, tx, ty, t0, col) => { const k = seg(t, t0 - 0.2, t0 + 0.3); if (k <= 0) return; plate(c, x - 170, y - 70, 340, 96, 0.85); hand(c, s, x, y, { size: 66, color: col, progress: k, align: 'center' }); L.leader(c, [x, y + 20], [tx, ty], { color: col, progress: k }); };
    lb('bone', 210, 520, 420, 640, tK, C.ink);
    lb('pouch', 890, 600, 830, 800, tPo, C.redD);
    lb('slippery fluid', 300, 1420, 470, 1060, tF, C.fluidD);
  }

  // 8. "Pull the bones apart, and the pressure drops." bones separate, a gauge needle falls
  function scenePull(c, t) {
    const s0 = T[8]; paper(c);
    const tPu = w(8, 'pull'), tD = w(8, 'drops');
    const g = 70 * eio(seg(t, tPu, tPu + 1.2));
    c.save(); cam(c, t, s0, 1.0, 1.04, 3.0, W / 2, 980);
    joint(c, 540, 1000, 1.15, { t, gap: g });
    c.restore();
    // arrows: pull apart
    const ak = seg(t, tPu - 0.1, tPu + 0.5);
    if (ak > 0) { for (const [y0, dy] of [[520 - g, -1], [1500 + g, 1]]) { L.pencilStroke(c, [[540, y0], [540, y0 + dy * 140 * ak]], { color: C.blue, width: 10, seed: y0, passes: 1 }); const ty = y0 + dy * 140 * ak; c.fillStyle = C.blue; poly(c, [[510, ty], [570, ty], [540, ty + dy * 46]]); c.fill(); } }
    // pressure gauge (top right)
    const pk = seg(t, tD - 0.5, tD + 0.3), gx = 850, gy = 330;
    c.save(); c.fillStyle = C.card; c.beginPath(); c.arc(gx, gy, 140, 0, TAU); c.fill(); c.restore(); outline(c, Array.from({ length: 30 }, (_, i) => [gx + Math.cos(i / 30 * TAU) * 140, gy + Math.sin(i / 30 * TAU) * 140]), 61);
    for (let i = 0; i <= 8; i++) { const a = Math.PI * 0.8 + i / 8 * Math.PI * 1.4; c.strokeStyle = C.ink; c.lineWidth = 4; c.beginPath(); c.moveTo(gx + Math.cos(a) * 112, gy + Math.sin(a) * 112); c.lineTo(gx + Math.cos(a) * 128, gy + Math.sin(a) * 128); c.stroke(); }
    const na = Math.PI * 0.8 + Math.PI * 1.4 * lerp(0.8, 0.08, eo(pk)) + Math.sin(t * 20) * 0.02;
    c.strokeStyle = C.red; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + Math.cos(na) * 105, gy + Math.sin(na) * 105); c.stroke();
    c.fillStyle = C.ink; c.beginPath(); c.arc(gx, gy, 12, 0, TAU); c.fill();
    mono(c, 'PRESSURE', gx, gy + 70, 26, C.soft);
    if (pk > 0.3) hand(c, 'drops!', 300, 330, { size: 96, color: C.red, progress: seg(pk, 0.3, 1), align: 'center' });
    else hand(c, 'pull', 300, 330, { size: 96, color: C.blue, progress: ak, align: 'center' });
  }

  // 9. "A gas bubble opens in under a third of a second." the bubble pops open; a 0-1 s time bar fills to 0.31
  function sceneBubble(c, t) {
    const s0 = T[9]; paper(c);
    const tB = w(9, 'bubble'), tO = w(9, 'opens'), tTh = w(9, 'third');
    const bk = eo(seg(t, tO - 0.12, tO + 0.18));
    c.save(); cam(c, t, s0, 1.0, 1.12, 3.4, W / 2, 1000); shake(c, t, tO - 0.05, 16); punch(c, t, tO - 0.05, 0.1, 540, 1000);
    joint(c, 540, 1000, 1.15, { t, gap: 70, bubble: Math.max(0.05, bk) });
    c.restore();
    if (bk > 0.2) { const k = seg(t, tB, tO + 0.5); plate(c, 560, 1220, 420, 96, 0.85); hand(c, 'gas bubble', 770, 1290, { size: 72, color: C.ink, progress: k, align: 'center' }); L.leader(c, [650, 1230], [560, 1010], { color: C.ink, progress: k }); }
    // time bar
    plate(c, 70, 170, 940, 320, 0.92);
    const tU = w(9, 'under'); serif(c, t >= tU - 0.1 ? '< 0.31 s' : '? s', W / 2, 330, 160, C.red, 1, 'center', 800);
    const x0 = 130, x1 = 950, tk = seg(t, tU - 0.1, tTh + 0.3);
    L.pencilStroke(c, [[x0, 420], [x1, 420]], { color: C.rule, width: 14, seed: 3, passes: 1 });
    if (tk > 0) L.pencilStroke(c, [[x0, 420], [lerp(x0, lerp(x0, x1, 0.31), tk), 420]], { color: C.red, width: 14, seed: 4, passes: 1 });
    mono(c, '0 s', x0, 470, 28, C.soft); mono(c, '1 s', x1, 470, 28, C.soft); mono(c, '0.31', lerp(x0, x1, 0.31), 470, 28, C.red, tk);
    mono(c, 'MRI timing (Kawchuk et al., 2015)', W / 2, 1480 + 30, 26, C.soft, seg(t, tTh, tTh + 0.4));
  }

  // 10. "Scientists argued about that sound for decades." a timeline 1947 -> 2018 with two camps, bubble icons
  function bubbleIcon(c, x, y, r, kind, t) {
    if (kind === 'grow') { const k = 0.55 + 0.45 * ((t * 1.2) % 1); c.fillStyle = C.gas; c.beginPath(); c.arc(x, y, r * k, 0, TAU); c.fill(); c.strokeStyle = C.blue; c.lineWidth = 5; c.stroke(); }
    else { const k = (t * 1.2) % 1; if (k < 0.55) { c.fillStyle = C.gas; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.strokeStyle = C.red; c.lineWidth = 5; c.stroke(); } else popBurst(c, x, y + 20, (k - 0.55) / 0.45, C.red, 1.0, ''); }
  }
  function sceneArgue(c, t) {
    const s0 = T[10]; paper(c);
    const tS = w(10, 'scientists'), tDe = w(10, 'decades');
    c.save(); cam(c, t, s0, 1.0, 1.05, 3.4, W / 2, 1000);
    const yA = 1000, x0 = 90, x1 = 990, yr = (y) => lerp(x0, x1, (y - 1940) / 85);
    const ak = seg(t, s0 - 0.4, s0 + 1.4);
    L.pencilStroke(c, [[x0, yA], [lerp(x0, x1, Math.max(0.35, ak)), yA]], { color: C.ink, width: 7, seed: 2, passes: 1 });
    for (const y of [1950, 1975, 2000, 2025]) { if (yr(y) <= lerp(x0, x1, Math.max(0.35, ak))) { L.pencilStroke(c, [[yr(y), yA - 18], [yr(y), yA + 18]], { color: C.ink, width: 4, seed: y, passes: 1 }); mono(c, String(y), yr(y), yA + 64, 34, C.soft); } }
    const camp = (y, col, up, txt, kind, t0, bx) => { const k = Math.max(0.3, seg(t, t0, t0 + 0.4)), x = yr(y), yy = yA + (up ? -1 : 1) * 330;
      L.pencilStroke(c, [[x, yA], [bx - 60, yy + (up ? 120 : -120)]], { color: col, width: 5, seed: y + 1, progress: k, passes: 1 });
      c.fillStyle = col; c.beginPath(); c.arc(x, yA, 20, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 2; c.stroke();
      plate(c, bx - 200, yy - 110, 400, 230, 0.9); serif(c, String(y), bx - 60, yy - 20, 90, col, 1, 'center', 800); hand(c, txt, bx - 60, yy + 70, { size: 72, color: col, progress: k, align: 'center' });
      bubbleIcon(c, bx + 120, yy - 10, 60, kind, t); };
    camp(1947, C.blue, true, 'forming', 'grow', tS - 0.3, 360);
    camp(1971, C.red, false, 'popping', 'pop', tS + 0.4, 720);
    c.restore();
    serif(c, 'The great', W / 2, 280, 110, C.ink, 1, 'center', 800); serif(c, 'knuckle debate', W / 2, 400, 110, C.ink, 1, 'center', 800);
    const dk = seg(t, tDe - 0.15, tDe + 0.4);
    if (dk > 0) { L.pencilStroke(c, [[yr(1947), 900], [yr(1947), 875], [yr(2018), 875], [yr(2018), 900]], { color: C.ink, width: 5, progress: dk, seed: 7 }); hand(c, '70 years!', yr(1990), 850, { size: 70, color: C.ink, progress: dk, align: 'center' }); }
  }

  // 11. "Opening? Or popping?" split panel: bubble forming vs bubble bursting
  function sceneVs(c, t) {
    const s0 = T[11]; paper(c);
    const tO = w(11, 'opening'), tP = w(11, 'popping');
    c.save(); cam(c, t, s0, 1.04, 1.0, 1.9, W / 2, 1000);
    // left panel: opening (grows)
    const gL = 0.3 + 0.7 * ((t * 0.9) % 1);
    c.save(); c.beginPath(); c.rect(40, 520, 490, 900); c.clip(); joint(c, 285, 970, 0.8, { t, gap: 70, bubble: gL }); c.restore();
    outline(c, [[40, 520], [530, 520], [530, 1420], [40, 1420]], 81, C.blue, 5);
    // right panel: popping (bursts)
    const k = (t * 0.9) % 1;
    c.save(); c.beginPath(); c.rect(550, 520, 490, 900); c.clip(); joint(c, 795, 970, 0.8, { t, gap: 70, bubble: k < 0.6 ? 1 : 0 }); c.restore();
    if (k >= 0.6) popBurst(c, 795, 960, (k - 0.6) / 0.4, C.red, 1.1, '');
    outline(c, [[550, 520], [1040, 520], [1040, 1420], [550, 1420]], 82, C.red, 5);
    c.restore();
    serif(c, 'OPENING?', 285, 440, 84, C.blue, Math.max(0.35, seg(t, tO - 0.15, tO + 0.2)), 'center', 800, 480);
    serif(c, 'POPPING?', 795, 440, 84, C.red, Math.max(0.35, seg(t, tP - 0.15, tP + 0.2)), 'center', 800, 480);
  }

  // 12. "A 2015 MRI saw it opening. Newer math says the pop is a partial collapse." MRI frame, then the 2018 model
  function sceneMRI(c, t) {
    const s0 = T[12]; paper(c);
    const tM = w(12, 'mri'), tO = w(12, 'opening'), tN = w(12, 'newer'), tPa = w(12, 'partial'), tC = w(12, 'collapse');
    const second = t >= tN - 0.05;
    c.save(); cam(c, t, s0, 1.0, 1.06, 3.0, W / 2, 1000);
    if (!second) {
      // MRI: a dark film panel with a grey finger joint and a black cavity growing
      c.fillStyle = C.mri; c.fillRect(110, 520, 860, 900); outline(c, [[110, 520], [970, 520], [970, 1420], [110, 1420]], 91, C.ink, 4);
      c.save(); c.beginPath(); c.rect(110, 520, 860, 900); c.clip();
      c.filter = 'none'; c.globalAlpha = 0.85;
      c.fillStyle = C.mriL; c.fillRect(440, 1010, 200, 420); c.fillRect(450, 500, 180, 470);
      c.beginPath(); c.ellipse(540, 1010, 110, 60, 0, Math.PI, TAU); c.fill();
      c.globalAlpha = 1;
      const ck = eo(seg(t, tO - 0.3, tO + 0.2));
      c.fillStyle = '#060707'; c.beginPath(); c.ellipse(540, 985, 30 + ck * 80, 8 + ck * 26, 0, 0, TAU); c.fill();
      // scan line
      const sy = 520 + ((t * 300) % 900); c.fillStyle = 'rgba(200,230,230,0.12)'; c.fillRect(110, sy, 860, 14);
      c.restore();
      mono(c, 'MRI · FINGER PULLED IN A TUBE', 540, 570, 26, C.mriL);
      if (ck > 0.4) { plate(c, 560, 1170, 400, 100, 0.0); hand(c, 'cavity forms', 760, 1240, { size: 66, color: C.card, progress: seg(ck, 0.4, 1), align: 'center' }); L.leader(c, [690, 1190], [600, 1010], { color: C.card, progress: seg(ck, 0.4, 1) }); }
    } else {
      // 2018 model: the bubble partly collapses but doesn't vanish
      const col = eo(seg(t, tPa - 0.2, tC + 0.2));
      joint(c, 540, 1000, 1.1, { t, gap: 70, bubble: 1, collapse: col });
    }
    c.restore();
    plate(c, 60, 170, 960, 300, 0.92);
    if (!second) { serif(c, '2015', W / 2, 330, 160, C.blue, 1, 'center', 800); const ok = seg(t, tO - 0.1, tO + 0.3); if (ok > 0) hand(c, 'saw it OPEN', 540, 440, { size: 80, color: C.blue, progress: ok, align: 'center' }); }
    else { serif(c, '2018', W / 2, 330, 160, C.red, 1, 'center', 800); const pk = seg(t, tPa - 0.2, tPa + 0.3); hand(c, pk > 0 ? 'partial collapse' : 'the math model', 540, 440, { size: 80, color: C.red, progress: Math.max(0.3, pk > 0 ? pk : seg(t, tN - 0.3, tN + 0.3)), align: 'center' }); mono(c, 'Chandran Suja & Barakat, Scientific Reports', 540, 1480 + 30, 26, C.soft); }
  }

  // 13. "So after sixty years?" the two hands again, ageing while a year counter runs 0 -> 60
  function sceneYears(c, t) {
    const s0 = T[13]; paper(c);
    const tS = w(13, 'sixty');
    const yk = eio(seg(t, s0 - 0.2, tS + 0.5));
    c.save(); cam(c, t, s0, 1.0, 1.1, 2.6, W / 2, 1100);
    pair(c, t, { age: yk });
    c.restore();
    lrLabels(c, 1);
    plate(c, 60, 170, 960, 300, 0.92);
    serif(c, 'year ' + Math.round(yk * 60), W / 2, 340, 160, C.ink, 1, 'center', 800);
    const x0 = 140, x1 = 940; L.pencilStroke(c, [[x0, 420], [x1, 420]], { color: C.rule, width: 12, seed: 5, passes: 1 }); L.pencilStroke(c, [[x0, 420], [lerp(x0, x1, yk), 420]], { color: C.ink, width: 12, seed: 6, passes: 1 });
  }

  // 14. "No arthritis. In either hand." x-ray hands + a 0 vs 0 bar chart and a stamp (the payoff)
  function sceneResult(c, t) {
    const s0 = T[14]; paper(c);
    const tN = w(14, 'no'), tE = w(14, 'either');
    c.save(); cam(c, t, s0, 1.1, 1.0, 1.6, W / 2, 1100); shake(c, t, tN, 20);
    pair(c, t, { age: 1, still: true, tintA: 0.12 });
    c.restore();
    lrLabels(c, 1);
    // bar chart: arthritis per hand, both zero
    plate(c, 60, 170, 960, 330, 0.92);
    mono(c, 'ARTHRITIS FOUND', W / 2, 230, 34, C.soft);
    serif(c, '0', HL.x, 420, 180, C.red, seg(t, tN - 0.1, tN + 0.2), 'center', 800);
    serif(c, '0', HR.x, 420, 180, C.blue, seg(t, tE - 0.1, tE + 0.25), 'center', 800);
    const n = seg(t, tN - 0.08, tN + 0.12);
    if (n > 0) { const s = back(n) * (1 + 0.2 * (1 - seg(t, tN, tN + 0.25))); c.save(); c.translate(540, 760); c.rotate(-0.1); c.scale(s, s);
      c.fillStyle = 'rgba(248,243,230,0.85)'; c.fillRect(-420, -110, 840, 200); c.strokeStyle = C.ink; c.lineWidth = 12; c.strokeRect(-420, -110, 840, 200); serif(c, 'NO ARTHRITIS', 0, 45, 120, C.ink, 0.95, 'center', 800, 780); c.restore(); }
    const ek = seg(t, tE - 0.15, tE + 0.4);
    if (ek > 0) { L.pencilStroke(c, L.ringPath(HL.x, 1050, 210, 7, 1.1), { color: C.red, width: 6, progress: ek, seed: 16 }); L.pencilStroke(c, L.ringPath(HR.x, 1050, 210, 8, 1.1), { color: C.blue, width: 6, progress: seg(t, tE, tE + 0.5), seed: 17 }); }
  }

  // 15. "He won an Ig Nobel Prize for it." a brass medal on a ribbon swings in
  function sceneIg(c, t) {
    const s0 = T[15]; paper(c);
    const tI = w(15, 'ig');
    c.save(); cam(c, t, s0, 1.0, 1.08, 2.6, W / 2, 950);
    const sw = Math.sin(t * 2.4) * 0.06 * (1 + 2 * (1 - seg(t, s0, s0 + 1)));
    c.save(); c.translate(540, 300); c.rotate(sw);
    c.fillStyle = C.red; poly(c, [[-90, 0], [-20, 0], [-10, 520], [-80, 560]]); c.fill(); c.fillStyle = C.blue; poly(c, [[20, 0], [90, 0], [80, 560], [10, 520]]); c.fill();
    outline(c, [[-90, 0], [-20, 0], [-10, 520], [-80, 560]], 101); outline(c, [[20, 0], [90, 0], [80, 560], [10, 520]], 102);
    const my = 780;
    c.fillStyle = C.brass; c.beginPath(); c.arc(0, my, 260, 0, TAU); c.fill();
    c.fillStyle = C.brassD; c.beginPath(); c.arc(0, my, 220, 0, TAU); c.fill(); c.fillStyle = '#D9B45A'; c.beginPath(); c.arc(-8, my - 8, 212, 0, TAU); c.fill();
    outline(c, Array.from({ length: 36 }, (_, i) => [Math.cos(i / 36 * TAU) * 260, my + Math.sin(i / 36 * TAU) * 260]), 103, C.brassD, 4);
    serif(c, 'Ig Nobel', 0, my - 40, 96, C.ink, 1, 'center', 800, 380);
    serif(c, 'Prize', 0, my + 50, 84, C.ink, 1, 'center', 800, 380);
    mono(c, 'MEDICINE · 2009', 0, my + 120, 30, C.ink);
    // a little hand icon on the medal: one hand cracked
    c.restore();
    const ik = seg(t, tI - 0.15, tI + 0.35);
    // shine sweep
    if (ik > 0 && ik < 1) { c.save(); c.globalAlpha = 0.5 * Math.sin(ik * Math.PI); c.fillStyle = '#FFF6D8'; c.translate(540 + lerp(-300, 300, ik), 1080); c.rotate(0.5); c.fillRect(-30, -320, 60, 640); c.restore(); }
    c.restore();
    plate(c, 140, 1370, 800, 110, 0.85); hand(c, 'for cracking ONE hand', 540, 1440, { size: 70, color: C.red, progress: seg(t, s0 + 0.3, s0 + 1.0), align: 'center' });
  }

  // 16. "Oh, and that bubble lingers. Most knuckles need about twenty minutes to crack again." joint + a 20-min clock
  function sceneLinger(c, t) {
    const s0 = T[16]; paper(c);
    const tL = w(16, 'lingers'), tTw = w(16, 'twenty'), tA = w(16, 'again');
    const ck = eio(seg(t, tTw - 1.0, tTw + 0.1));
    c.save(); cam(c, t, s0, 1.0, 1.06, 5.0, W / 2, 1100);
    joint(c, 300, 1080, 0.95, { t, gap: 34 * (1 - ck), bubble: lerp(0.8, 0.15, ck) });
    // clock
    const cx = 790, cy = 1010, r = 210;
    c.fillStyle = C.card; c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.fill();
    c.fillStyle = 'rgba(47,90,138,0.28)'; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, r - 10, -Math.PI / 2, -Math.PI / 2 + TAU * (20 / 60) * ck); c.closePath(); c.fill();
    outline(c, Array.from({ length: 36 }, (_, i) => [cx + Math.cos(i / 36 * TAU) * r, cy + Math.sin(i / 36 * TAU) * r]), 111, C.ink, 4);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; c.strokeStyle = C.ink; c.lineWidth = i % 3 ? 3 : 6; c.beginPath(); c.moveTo(cx + Math.cos(a) * (r - 30), cy + Math.sin(a) * (r - 30)); c.lineTo(cx + Math.cos(a) * (r - 8), cy + Math.sin(a) * (r - 8)); c.stroke(); }
    const ma = -Math.PI / 2 + TAU * (20 / 60) * ck; c.strokeStyle = C.blue; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(ma) * (r - 50), cy + Math.sin(ma) * (r - 50)); c.stroke();
    c.fillStyle = C.ink; c.beginPath(); c.arc(cx, cy, 12, 0, TAU); c.fill();
    c.restore();
    const lk = seg(t, tL - 0.2, tL + 0.3);
    plate(c, 60, 170, 960, 300, 0.92);
    if (ck <= 0) { serif(c, 'The bubble', W / 2, 300, 110, C.ink, 1, 'center', 800); hand(c, 'lingers...', W / 2, 420, { size: 90, color: C.blue, progress: Math.max(0.25, lk), align: 'center' }); }
    else { serif(c, '≈ ' + Math.round(20 * ck) + ' min', W / 2, 340, 170, C.blue, 1, 'center', 800); mono(c, 'before the same knuckle cracks again', W / 2, 430, 30, C.soft); }
    if (t > tA - 0.2) { const p = seg(t, tA - 0.2, tA + 0.4); popBurst(c, 330, 1060, p, C.red, 1.1, 'ready'); }
  }

  const SCENES = [
    [0, (c, t) => sceneHook(c, t, 0, T[1])], [T[1], sceneMom], [T[2], sceneExperiment], [T[3], sceneLeft], [T[4], sceneRight],
    [T[5], sceneCount], [T[6], scenePop], [T[7], scenePouch], [T[8], scenePull], [T[9], sceneBubble], [T[10], sceneArgue],
    [T[11], sceneVs], [T[12], sceneMRI], [T[13], sceneYears], [T[14], sceneResult], [T[15], sceneIg], [T[16], sceneLinger],
    [T[17], (c, t) => sceneHook(c, t, T[17], DURATION)],
  ];
  // transitions: pans across the one sheet; hard cuts on the bubble hit, the payoff stamp and the loop
  const DIRS = [[1, 0], [0, 1], [1, 0], [1, 0], [0, 1], [0, 0], [1, 0], [0, 1], [0, 0], [1, 0], [0, 1], [1, 0], [0, -1], [0, 0], [1, 0], [0, 1], [0, 0]];

  // ---------- captions: hand-set word groups per phrase ----------
  const GROUPS = [[3, 3, 3, 2, 3], [3, 5], [3, 4], [2, 1, 5], [2, 2, 2], [4, [5, '36,500 CRACKS']], [5], [3, 3, 3], [4, 4], [4, 7], [3, 4], [1, 2], [3, 3, 3, 6], [4], [2, 3], [2, 4, 2], [2, 3, 3, 3, 4], [3, 5]];
  const CAPS = (() => {
    const out = [];
    P.forEach((p, pi) => {
      const tx = p.text.split(/\s+/); if (tx.length !== p.words.length) console.warn('caption token mismatch', p.text);
      let j = 0;
      (GROUPS[pi] || [tx.length]).forEach((g) => {
        const n = Array.isArray(g) ? g[0] : g, ov = Array.isArray(g) ? g[1] : null;
        let grp = []; for (let k = 0; k < n && j < tx.length; k++, j++) grp.push([tx[j].replace(/^["“]+/, '').replace(/[.,:!?"”]+$/, ''), p.words[Math.min(j, p.words.length - 1)][1]]);
        if (ov && grp.length) { const ws = ov.split(' '); grp = ws.map((x, q) => [x, grp[Math.min(grp.length - 1, Math.round(q * (grp.length - 1) / Math.max(1, ws.length - 1)))][1]]); }
        if (grp.length) out.push({ s: grp[0][1], e: j < p.words.length ? p.words[j][1] : p.e + 0.25, grp });
      });
    });
    return out;
  })();
  function captions(c, t) {
    if (t < 2.0) return;
    const cp = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!cp) return;
    const last = cp.grp[cp.grp.length - 1][1];
    if (T.some((x) => x && x > last + 0.05 && t >= x)) return;
    if (T.some((x) => x && x > cp.s && x < cp.e && Math.abs(cp.e - x) < 0.16 && t >= x - 0.02)) return;
    const size = 84; c.save(); c.font = `800 ${size}px "Newsreader"`; c.textBaseline = 'middle'; c.textAlign = 'left';
    const words = cp.grp.map((g) => g[0].toUpperCase()), gap = 22, ws = words.map((s) => c.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 140) / total), k = 0.88 + 0.12 * back(seg(t, cp.s - 0.05, cp.s + 0.12));
    c.translate(540, 1620); c.scale(sc * k, sc * k);
    c.fillStyle = 'rgba(239,230,210,0.93)'; c.fillRect(-total / 2 - 30, -62, total + 60, 124);
    L.pencilStroke(c, [[-total / 2 - 30, -66], [total / 2 + 30, -64]], { color: C.ink, width: 2, seed: 3, passes: 1 });
    let x = -total / 2;
    words.forEach((s, i) => { const on = t >= cp.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < cp.grp[i + 1][1] - 0.04);
      c.fillStyle = cur ? C.red : C.ink; c.globalAlpha = on ? 1 : 0.45; c.fillText(s, x, 4); c.globalAlpha = 1; x += ws[i] + gap; });
    c.restore();
  }

  function explainer(ctx, Wc, Hc, t) {
    init();
    ctx.save(); ctx.scale(Wc / W, Hc / HH);
    let i = 0; while (i < SCENES.length - 1 && t >= SCENES[i + 1][0]) i++;
    const u = i > 0 ? (t - SCENES[i][0]) / PAN : 1, dir = DIRS[(i - 1 + DIRS.length) % DIRS.length];
    if (u < 1 && i > 0 && (dir[0] || dir[1])) {
      const e = eio(u), [dx, dy] = dir;
      ctx.save(); ctx.beginPath(); ctx.rect(-dx * W * e, -dy * HH * e, W, HH); ctx.clip(); ctx.translate(-dx * W * e, -dy * HH * e); SCENES[i - 1][1](ctx, t); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(dx * W * (1 - e), dy * HH * (1 - e), W, HH); ctx.clip(); ctx.translate(dx * W * (1 - e), dy * HH * (1 - e)); SCENES[i][1](ctx, t); ctx.restore();
    } else { ctx.save(); SCENES[i][1](ctx, t); ctx.restore(); }
    captions(ctx, t);
    window.H.vignette(ctx, W, HH, 0.14, '40,30,20');
    ctx.restore();
  }

  function scoreSound(k) {
    const scratch = (t, g = 0.3) => k.play('stroke', t, { gain: g, minor: true });
    SCENES.slice(1).forEach(([s], i) => { const d = DIRS[i]; if (d[0] || d[1]) k.play('swish', s - 0.02, { dur: PAN, gain: 0.3 }); k.play('paper', s + 0.05, { gain: 0.2, minor: true }); });
    scratch(w(0, 'sixty'), 0.4);
    scratch(w(1, 'arthritis'), 0.4);
    scratch(w(2, 'donald')); scratch(w(2, 'himself'), 0.4);
    for (let d = 0; d < 14; d++) k.play('tick', w(3, 'twice') - 0.1 + d * ((w(3, 'day') + 0.6 - w(3, 'twice') + 0.1) / 14), { gain: 0.2, minor: true });
    k.play('stamp', w(4, 'control'), { gain: 0.5 });
    k.play('count', T[5] + 0.1, { dur: w(5, 'cracks') - T[5], gain: 0.14 }); scratch(w(5, 'least'), 0.4);
    scratch(w(6, 'pop'), 0.3);
    scratch(w(7, 'knuckle')); scratch(w(7, 'pouch')); scratch(w(7, 'fluid'));
    k.play('riser', w(8, 'pull') - 0.1, { dur: 1.2, gain: 0.14 }); scratch(w(8, 'drops'), 0.4);
    k.play('impact', w(9, 'opens') - 0.05, { gain: 0.4 }); scratch(w(9, 'third'), 0.3);
    scratch(w(10, 'scientists')); scratch(w(10, 'decades'));
    k.play('ding', w(11, 'opening'), { f: 'E5', gain: 0.18 }); k.play('ding', w(11, 'popping'), { f: 'A4', gain: 0.18 });
    scratch(w(12, 'opening'), 0.3); scratch(w(12, 'partial'), 0.3);
    k.play('count', T[13] + 0.1, { dur: w(13, 'sixty') + 0.4 - T[13], gain: 0.12 });
    k.play('stamp', w(14, 'no'), { gain: 0.6 }); scratch(w(14, 'either'), 0.4);
    k.play('ding', w(15, 'ig'), { f: 'C6', gain: 0.22 });
    k.play('tick', w(16, 'twenty'), { gain: 0.2, minor: true }); scratch(w(16, 'again'), 0.3);
    scratch(w(17, 'which'), 0.4);
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W; window.VIDEO_H = HH;
})();
