// ===== Data Storytelling (Lemo-Opuscar dataviz style; Pacific survey-logbook palette: sea-foam bone paper, navy ink,
// coral-red and slate-blue pencil leads, steel tuna, yellowfin gold, kelp green, mercury silver; no neon), 1080x1920:
// "Why can your tuna hold a million times more mercury than seawater?" =====
// Uses the bundled Lemo-Opuscar dataviz engine (MIT) via window.LEMO: pencilStroke, handText, inkShape, leader,
// ringPath, quadPath, dashedCell. Every creature and prop is drawn here.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  const L = window.LEMO;
  const FONTS = ['700 60px "Caveat"', '700 60px "Newsreader"', '800 60px "Newsreader"', '500 30px "IBM Plex Mono"'];
  try { FONTS.forEach((f) => document.fonts.load(f, 'AaZz09%·:,$×')); } catch (e) { /* render anyway */ }
  const fontsOk = () => { try { return FONTS.every((f) => document.fonts.check(f)); } catch (e) { return true; } };

  // ---------- BEATS: phrases.json from the Kokoro voiceover ----------
  const P = [{"s":0.25,"e":4.12,"text":"Why can your tuna hold a million times more mercury than seawater?","words":[["why",0.25],["can",0.47],["your",0.68],["tuna",0.97],["hold",1.25],["a",1.54],["million",1.61],["times",2.11],["more",2.47],["mercury",2.76],["than",3.26],["seawater",3.55]]},{"s":4.59,"e":7.72,"text":"It starts in the sky. And cleaner air hasn't fixed it.","words":[["it",4.59],["starts",4.74],["in",5.2],["the",5.35],["sky",5.58],["and",5.81],["cleaner",6.04],["air",6.58],["hasnt",6.8],["fixed",7.19],["it",7.57]]},{"s":8.19,"e":11.45,"text":"Coal smoke. Volcanoes. Mercury rains into the sea.","words":[["coal",8.19],["smoke",8.52],["volcanoes",8.93],["mercury",9.66],["rains",10.23],["into",10.64],["the",10.96],["sea",11.21]]},{"s":11.6,"e":15.87,"text":"Tiny bacteria turn it into methylmercury, the kind bodies keep.","words":[["tiny",11.6],["bacteria",11.93],["turn",12.59],["it",12.92],["into",13.08],["methylmercury",13.41],["the",14.48],["kind",14.72],["bodies",15.05],["keep",15.55]]},{"s":16.25,"e":19.18,"text":"Plankton soak it up. Small fish eat the plankton.","words":[["plankton",16.25],["soak",16.85],["it",17.15],["up",17.3],["small",17.45],["fish",17.83],["eat",18.13],["the",18.35],["plankton",18.58]]},{"s":19.31,"e":21.14,"text":"Bigger fish eat the small fish.","words":[["bigger",19.31],["fish",19.75],["eat",20.04],["the",20.26],["small",20.48],["fish",20.85]]},{"s":21.26,"e":24.97,"text":"And it barely leaves their bodies, so every meal stacks on the last.","words":[["and",21.26],["it",21.46],["barely",21.6],["leaves",22.01],["their",22.43],["bodies",22.77],["so",23.18],["every",23.32],["meal",23.66],["stacks",23.94],["on",24.35],["the",24.49],["last",24.7]]},{"s":25.83,"e":28.04,"text":"The tuna eats at the top of that ladder.","words":[["the",25.83],["tuna",26.04],["eats",26.33],["at",26.61],["the",26.76],["top",26.97],["of",27.18],["that",27.33],["ladder",27.61]]},{"s":28.26,"e":32.94,"text":"A bigeye tuna steak averages over five times more than canned light tuna.","words":[["a",28.26],["bigeye",28.34],["tuna",28.8],["steak",29.12],["averages",29.51],["over",30.13],["five",30.44],["times",30.76],["more",31.15],["than",31.46],["canned",31.77],["light",32.24],["tuna",32.63]]},{"s":33.49,"e":34.6,"text":"Can you cook it out?","words":[["can",33.49],["you",33.71],["cook",33.93],["it",34.23],["out",34.38]]},{"s":35.4,"e":37.66,"text":"Nope. It's locked in the meat, not the fat.","words":[["nope",35.4],["its",35.69],["locked",35.91],["in",36.35],["the",36.49],["meat",36.71],["not",37.0],["the",37.22],["fat",37.44]]},{"s":37.94,"e":44.61,"text":"Now the weird part: the air got cleaner, but tuna mercury has stayed flat since nineteen seventy-one.","words":[["now",37.94],["the",38.19],["weird",38.43],["part",38.84],["the",39.17],["air",39.42],["got",39.67],["cleaner",39.91],["but",40.49],["tuna",40.74],["mercury",41.07],["has",41.64],["stayed",41.89],["flat",42.38],["since",42.71],["nineteen",43.12],["seventyone",43.78]]},{"s":44.78,"e":47.23,"text":"Almost three thousand samples. Fifty years.","words":[["almost",44.78],["three",45.19],["thousand",45.53],["samples",46.07],["fifty",46.55],["years",46.89]]},{"s":47.36,"e":51.76,"text":"Scientists think the deep ocean keeps mixing up mercury from decades ago.","words":[["scientists",47.36],["think",48.08],["the",48.44],["deep",48.66],["ocean",48.95],["keeps",49.31],["mixing",49.67],["up",50.1],["mercury",50.24],["from",50.75],["decades",51.04],["ago",51.54]]},{"s":52.11,"e":55.74,"text":"Your tuna sandwich: still eating it? Yes or no, below.","words":[["your",52.11],["tuna",52.46],["sandwich",52.82],["still",53.52],["eating",53.97],["it",54.5],["yes",54.67],["or",54.94],["no",55.12],["below",55.29]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);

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

  // ---------- palette: Pacific survey logbook ----------
  const C = {
    paper: '#E8EAE0', dot: '#CDD3CB', ink: '#1E2A33', soft: '#647380', rule: '#C6CEC8',
    red: '#C0402E', redD: '#8E2E22', blue: '#2F5D86', blueD: '#21425F',
    steel: '#2E4C68', steelD: '#1F354B', belly: '#DCE2E5', gold: '#D7A63A', kelp: '#5F7D5A', kelpL: '#97AE8A',
    hg: '#A3ACB3', hgL: '#E7ECEF', sea: '#A9C6D2', seaD: '#5E8AA0', deep: '#2A4A63', abyss: '#18303F',
    card: '#F6F5EE', meat: '#B8434A', meatL: '#D0676B', fat: '#EAD9C4', bread: '#D9A867', crust: '#9A6534',
    smoke: '#8E9396', rock: '#6B5A4E', lava: '#D2643A', mack: '#3F6E6A', sard: '#557C93',
  };

  // ---------- paper (cached) ----------
  let PAPER = null;
  function init() {
    if (PAPER) return;
    PAPER = document.createElement('canvas'); PAPER.width = W; PAPER.height = HH;
    const g = PAPER.getContext('2d');
    g.fillStyle = C.paper; g.fillRect(0, 0, W, HH);
    const nz = window.H.makeNoise(31);
    for (let y = 0; y < HH; y += 4) for (let x = 0; x < W; x += 4) {
      const v = nz.fbm2(x * 0.008, y * 0.008, 3) * 0.6 + nz.n2(x * 0.12, y * 0.035) * 0.4;
      g.fillStyle = `rgba(${v > 0 ? '252,255,250' : '60,72,70'},${Math.abs(v) * 0.08})`; g.fillRect(x, y, 4, 4);
    }
    g.fillStyle = C.dot;
    for (let x = 12; x < W; x += 36) for (let y = 12; y < HH; y += 36) g.fillRect(x - 1.3, y - 1.3, 2.6, 2.6);
  }
  function paper(c, ox = 0, oy = 0) {
    const x = ((ox % W) + W) % W, y = ((oy % HH) + HH) % HH;
    c.save(); c.beginPath(); c.rect(-80, -80, W + 160, HH + 160); c.clip();
    for (const dx of [-W, 0, W]) for (const dy of [-HH, 0, HH]) c.drawImage(PAPER, x + dx, y + dy);
    c.restore();
  }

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
  function plate(c, x, y, w_, h_, a = 0.92) { c.save(); c.fillStyle = `rgba(232,234,224,${a})`; c.fillRect(x, y, w_, h_); c.restore(); }
  function fillPath(c, pts, col) { c.beginPath(); c.moveTo(...pts[0]); for (const p of pts.slice(1)) c.lineTo(...p); c.closePath(); c.fillStyle = col; c.fill(); }
  function ellPts(cx, cy, rx, ry, rot = 0, n = 40, seed = 1, rough = 0.03) {
    const out = [], cr = Math.cos(rot), sr = Math.sin(rot);
    for (let i = 0; i < n; i++) { const a = (i / n) * TAU, k = 1 + rough * (hash(seed + i * 1.3) - 0.5) * 2; const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k; out.push([cx + x * cr - y * sr, cy + x * sr + y * cr]); }
    return out;
  }
  const outline = (c, pts, seed, col = C.ink, wd = 2.6) => L.pencilStroke(c, [...pts, pts[0]], { color: col, width: wd, seed, passes: 1, wobble: 0.35 });

  // ---------- the red-blue pencil (screen space) ----------
  function pencil(c, x, y, o = {}) {
    const { ang = 0.62, lift = 0, red = false, s = 1 } = o;
    c.save(); c.globalAlpha = 0.2 - lift * 0.08; c.fillStyle = 'rgb(30,42,50)';
    c.translate(x + 6 + lift * 50, y + 9 + lift * 60); c.rotate(ang); c.scale(s, s);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(70, -15); c.lineTo(560, -15); c.lineTo(560, 15); c.lineTo(70, 15); c.closePath(); c.fill(); c.restore();
    c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
    c.fillStyle = '#E2C79E'; c.beginPath(); c.moveTo(16, -4); c.lineTo(70, -16); c.lineTo(70, 16); c.lineTo(16, 4); c.closePath(); c.fill();
    c.fillStyle = red ? C.red : C.blue; c.beginPath(); c.moveTo(0, 0); c.lineTo(18, -4.5); c.lineTo(18, 4.5); c.closePath(); c.fill();
    c.fillRect(70, -16, 500, 32);
    c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(70, -16, 500, 9); c.fillStyle = 'rgba(0,0,0,0.16)'; c.fillRect(70, 7, 500, 9);
    c.restore();
  }

  // ---------- mercury dots ----------
  // hgDot: inorganic mercury (silver bead); meDot: methylmercury (red lead dot with an ink ring)
  function hgDot(c, x, y, r) {
    c.fillStyle = C.hg; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    c.fillStyle = C.hgL; c.beginPath(); c.arc(x - r * 0.35, y - r * 0.35, r * 0.38, 0, TAU); c.fill();
    c.strokeStyle = C.ink; c.lineWidth = Math.max(1.2, r * 0.12); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
  }
  function meDot(c, x, y, r, a = 1) {
    c.save(); c.globalAlpha *= a;
    c.fillStyle = C.red; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    c.strokeStyle = C.ink; c.lineWidth = Math.max(1.1, r * 0.14); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    c.restore();
  }

  // ---------- fish (one parametric side-view fish: nose at +x) ----------
  // o: len, hgt, back, belly, t, seed, kind ('tuna' | 'mack' | 'sard'), dots (count of red dots inside), dotR,
  //    mouth (0..1 open), wag (amplitude), eye ('n' | 'wide'), fill (0..1: dots revealed)
  const _DOTS = {};
  function fishDots(seed, n) {
    const k = seed + ':' + n; if (_DOTS[k]) return _DOTS[k];
    const out = []; for (let i = 0; i < n; i++) out.push([hash(seed * 3.1 + i * 1.77), hash(seed * 5.3 + i * 2.91) * 2 - 1, hash(seed + i * 0.37)]);
    return (_DOTS[k] = out);
  }
  function fishPath(len, hgt, t, wag, seed) {
    const top = [], bot = [];
    for (let i = 0; i <= 28; i++) {
      const u = i / 28, x = -len / 2 + u * len;
      const h = (hgt / 2) * (0.13 + 0.87 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.72)), 0.8)) * (1 - Math.pow(u, 9) * 0.6);
      const bend = Math.sin(t * 5.5 + seed - u * 2.6) * wag * Math.pow(1 - u, 2);
      top.push([x, -h * 0.94 + bend]); bot.push([x, h * 1.06 + bend]);
    }
    return { top, bot, pts: top.concat(bot.slice().reverse()) };
  }
  function fish(c, x, y, s, rot, o = {}) {
    const t = o.t || 0, seed = o.seed || 1, kind = o.kind || 'tuna';
    const len = o.len || (kind === 'tuna' ? 860 : kind === 'mack' ? 480 : 260);
    const hgt = o.hgt || (kind === 'tuna' ? 270 : kind === 'mack' ? 118 : 70);
    const back = o.back || (kind === 'tuna' ? C.steel : kind === 'mack' ? C.mack : C.sard);
    const wag = o.wag != null ? o.wag : hgt * 0.06;
    c.save(); c.translate(x, y); c.rotate(rot); if (o.flip) c.scale(-s, s); else c.scale(s, s);
    const { top, bot, pts } = fishPath(len, hgt, t, wag, seed);
    const tb = Math.sin(t * 5.5 + seed - 2.6) * wag; // tail base offset
    const wagA = Math.sin(t * 5.5 + seed - 3.2) * 0.22;
    // tail
    c.save(); c.translate(-len / 2 + 4, tb); c.rotate(wagA);
    const th = kind === 'sard' ? hgt * 0.9 : hgt * 0.95;
    const tail = kind === 'tuna'
      ? [[6, -hgt * 0.05], [-hgt * 0.35, -th * 0.55], [-hgt * 0.62, -th * 0.86], [-hgt * 0.42, -th * 0.3], [-hgt * 0.3, 0], [-hgt * 0.42, th * 0.3], [-hgt * 0.62, th * 0.86], [-hgt * 0.35, th * 0.55], [6, hgt * 0.05]]
      : [[6, -hgt * 0.06], [-th * 0.6, -th * 0.6], [-th * 0.42, 0], [-th * 0.6, th * 0.6], [6, hgt * 0.06]];
    fillPath(c, tail, kind === 'tuna' ? C.steelD : back); outline(c, tail, seed + 40, C.ink, 2.4 / s);
    c.restore();
    // fins behind the body: dorsal(s) and anal
    const at = (u) => Math.floor(u * 28);
    if (kind === 'tuna') {
      const d1 = top[at(0.62)], d2 = top[at(0.42)], a2 = bot[at(0.42)];
      const f1 = [[d1[0] + hgt * 0.25, d1[1] + 6], [d1[0] + hgt * 0.05, d1[1] - hgt * 0.32], [d1[0] - hgt * 0.35, d1[1] + 4]];
      fillPath(c, f1, C.steelD); outline(c, f1, seed + 41, C.ink, 2 / s);
      const f2 = [[d2[0] + hgt * 0.12, d2[1] + 6], [d2[0] - hgt * 0.1, d2[1] - hgt * 0.42], [d2[0] - hgt * 0.2, d2[1] + 4]];
      fillPath(c, f2, C.gold); outline(c, f2, seed + 42, C.ink, 2 / s);
      const f3 = [[a2[0] + hgt * 0.12, a2[1] - 6], [a2[0] - hgt * 0.1, a2[1] + hgt * 0.42], [a2[0] - hgt * 0.2, a2[1] - 4]];
      fillPath(c, f3, C.gold); outline(c, f3, seed + 43, C.ink, 2 / s);
    } else {
      const d1 = top[at(0.52)], a1 = bot[at(0.38)];
      const f1 = [[d1[0] + hgt * 0.4, d1[1] + 4], [d1[0], d1[1] - hgt * 0.4], [d1[0] - hgt * 0.4, d1[1] + 4]];
      fillPath(c, f1, back); outline(c, f1, seed + 41, C.ink, 2 / s);
      const f3 = [[a1[0] + hgt * 0.3, a1[1] - 4], [a1[0], a1[1] + hgt * 0.3], [a1[0] - hgt * 0.3, a1[1] - 4]];
      fillPath(c, f3, back); outline(c, f3, seed + 43, C.ink, 2 / s);
    }
    // body: belly colour, then the dark back clipped above a wavy line
    c.beginPath(); c.moveTo(...pts[0]); pts.slice(1).forEach((p) => c.lineTo(...p)); c.closePath();
    c.fillStyle = o.belly || C.belly; c.fill();
    c.save(); c.clip();
    c.beginPath(); c.moveTo(-len, -hgt);
    for (let i = 0; i <= 28; i++) { const u = i / 28, xx = -len / 2 + u * len; c.lineTo(xx, (top[i][1] + bot[i][1]) / 2 + hgt * 0.02 + Math.sin(u * 9 + seed) * hgt * 0.025); }
    c.lineTo(len, -hgt); c.closePath(); c.fillStyle = back; c.fill();
    if (kind === 'mack') { // dark wavy bars on the back
      c.strokeStyle = 'rgba(15,30,35,0.75)'; c.lineWidth = hgt * 0.06; c.lineCap = 'round';
      for (let k = 0; k < 9; k++) { const xx = -len * 0.32 + k * len * 0.075; c.beginPath(); for (let j = 0; j <= 6; j++) { const yy = -hgt * 0.45 + j * hgt * 0.07; const px = xx + Math.sin(j * 1.4 + k) * hgt * 0.06; j ? c.lineTo(px, yy) : c.moveTo(px, yy); } c.stroke(); }
    }
    if (kind === 'tuna') { c.fillStyle = 'rgba(215,166,58,0.35)'; c.fillRect(-len * 0.35, -hgt * 0.04, len * 0.7, hgt * 0.07); }
    c.fillStyle = 'rgba(255,255,255,0.16)'; c.fillRect(-len, -hgt * 0.42, len * 2, hgt * 0.08);
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(-len, hgt * 0.3, len * 2, hgt * 0.4);
    // mercury dots inside the meat
    if (o.dots) {
      const D = fishDots(seed + 9, o.dots), r = o.dotR || hgt * 0.045, fl = o.fill == null ? 1 : o.fill;
      D.forEach((d, i) => {
        if (d[2] > fl) return;
        const u = 0.08 + d[0] * 0.8, xx = -len / 2 + u * len, ii = Math.min(28, Math.round(u * 28));
        const yy = lerp(top[ii][1], bot[ii][1], 0.5 + d[1] * 0.4);
        meDot(c, xx + Math.sin(t * 2 + i) * 1.5, yy, r * (0.85 + 0.3 * hash(i)));
      });
    }
    c.restore();
    // finlets (tuna): small gold triangles along back and belly near the tail
    if (kind === 'tuna') for (let k = 0; k < 6; k++) {
      const u = 0.06 + k * 0.045;
      for (const side of [-1, 1]) {
        const p = side < 0 ? top[at(u)] : bot[at(u)], sz = hgt * 0.07;
        const f = [[p[0] + sz * 0.7, p[1]], [p[0] - sz * 0.5, p[1] + side * sz * 1.1], [p[0] - sz * 0.6, p[1]]];
        fillPath(c, f, C.gold); outline(c, f, seed + 50 + k * 2 + side, C.ink, 1.5 / s);
      }
    }
    // outline
    L.pencilStroke(c, [...pts, pts[0]], { color: C.ink, width: 3 / s, seed, passes: 1, wobble: 0.3 });
    // gill
    const g = top[at(0.8)], gb = bot[at(0.8)];
    L.pencilStroke(c, L.quadPath([g[0] + 4, g[1] + hgt * 0.12], [g[0] - hgt * 0.12, 0], [gb[0] + 4, gb[1] - hgt * 0.12], 10), { color: C.ink, width: 2.4 / s, seed: seed + 3, passes: 1 });
    // pectoral fin
    const pf = [[g[0] - hgt * 0.06, hgt * 0.02], [g[0] - hgt * (kind === 'tuna' ? 0.85 : 0.5), hgt * 0.16 + Math.sin(t * 3 + seed) * 6], [g[0] - hgt * 0.1, hgt * 0.14]];
    fillPath(c, pf, kind === 'tuna' ? C.steelD : back); outline(c, pf, seed + 44, C.ink, 2 / s);
    // eye
    const eu = top[at(0.9)], ex = eu[0], ey = eu[1] + hgt * 0.24, er = hgt * (kind === 'tuna' ? 0.085 : 0.1) * (o.eye === 'wide' ? 1.25 : 1);
    c.fillStyle = '#FBFBF6'; c.beginPath(); c.arc(ex, ey, er, 0, TAU); c.fill();
    c.strokeStyle = C.ink; c.lineWidth = 2.2 / s; c.stroke();
    c.fillStyle = C.ink; c.beginPath(); c.arc(ex + er * 0.15, ey, er * (o.eye === 'wide' ? 0.42 : 0.55), 0, TAU); c.fill();
    c.fillStyle = '#FFF'; c.beginPath(); c.arc(ex - er * 0.1, ey - er * 0.25, er * 0.16, 0, TAU); c.fill();
    // mouth
    const nose = [len / 2, 0], mo = o.mouth || 0;
    if (mo > 0) { fillPath(c, [[nose[0] + 4, -hgt * 0.02], [nose[0] - hgt * 0.32, hgt * 0.06], [nose[0] + 2, hgt * 0.05 + mo * hgt * 0.28]], '#3B1E22'); }
    else L.pencilStroke(c, [[nose[0] - 2, hgt * 0.04], [nose[0] - hgt * 0.26, hgt * 0.07]], { color: C.ink, width: 2.4 / s, seed: seed + 6, passes: 1 });
    c.restore();
  }
  // a point on a fish body in screen space (for leaders): u along the body 0 tail .. 1 nose, v -1 top .. 1 belly
  function fishPt(x, y, s, rot, len, hgt, u, v) {
    const lx = (-len / 2 + u * len) * s, ly = v * hgt * 0.35 * s;
    return [x + lx * Math.cos(rot) - ly * Math.sin(rot), y + lx * Math.sin(rot) + ly * Math.cos(rot)];
  }

  // ---------- plankton, bacteria, scenery ----------
  function plankton(c, x, y, s, t, seed, dot = true) {
    c.save(); c.translate(x, y); c.rotate(Math.sin(t * 1.3 + seed) * 0.4 + seed); c.scale(s, s);
    const b = ellPts(0, 0, 26, 14, 0, 18, seed, 0.06);
    L.inkShape(c, b, { fill: C.kelpL, hatch: 0.3, seed: seed });
    for (const sd of [-1, 1]) L.pencilStroke(c, [[20, sd * 4], [42, sd * 22 + Math.sin(t * 6 + seed) * 4], [60, sd * 30]], { color: C.ink, width: 2, seed: seed + sd, passes: 1 });
    L.pencilStroke(c, [[-24, 0], [-40, Math.sin(t * 7 + seed) * 6]], { color: C.ink, width: 2, seed: seed + 5, passes: 1 });
    if (dot) meDot(c, -2, 0, 6);
    c.restore();
  }
  function bacterium(c, x, y, s, rot, t, seed) {
    c.save(); c.translate(x, y); c.rotate(rot + Math.sin(t * 2 + seed) * 0.1); c.scale(s, s);
    const r = 34, l = 110;
    c.beginPath(); c.moveTo(-l / 2, -r); c.lineTo(l / 2, -r); c.arc(l / 2, 0, r, -Math.PI / 2, Math.PI / 2); c.lineTo(-l / 2, r); c.arc(-l / 2, 0, r, Math.PI / 2, Math.PI * 1.5); c.closePath();
    c.fillStyle = C.kelp; c.fill(); c.fillStyle = 'rgba(255,255,255,0.2)'; c.fillRect(-l / 2, -r * 0.7, l, r * 0.4);
    c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.moveTo(-l / 2, -r); c.lineTo(l / 2, -r); c.arc(l / 2, 0, r, -Math.PI / 2, Math.PI / 2); c.lineTo(-l / 2, r); c.arc(-l / 2, 0, r, Math.PI / 2, Math.PI * 1.5); c.stroke();
    const tail = []; for (let i = 0; i <= 20; i++) tail.push([-l / 2 - r - i * 7, Math.sin(i * 0.8 - t * 12 + seed) * 10]);
    L.pencilStroke(c, tail, { color: C.ink, width: 2.6, seed: seed + 2, passes: 1 });
    c.fillStyle = C.ink; c.beginPath(); c.arc(l / 2 - 8, -8, 5, 0, TAU); c.arc(l / 2 + 10, -8, 5, 0, TAU); c.fill();
    c.restore();
  }
  function cloud(c, x, y, s, seed, col = '#C9CFD2') {
    c.save(); c.translate(x, y); c.scale(s, s);
    const bumps = [[-150, 10, 70], [-80, -30, 90], [10, -50, 100], [100, -20, 85], [170, 15, 60], [0, 30, 110]];
    c.fillStyle = C.ink; bumps.forEach(([bx, by, r]) => { c.beginPath(); c.arc(bx, by, r + 3.5, 0, TAU); c.fill(); });
    c.fillStyle = col; bumps.forEach(([bx, by, r]) => { c.beginPath(); c.arc(bx, by, r, 0, TAU); c.fill(); });
    c.save(); c.beginPath(); bumps.forEach(([bx, by, r]) => { c.moveTo(bx + r, by); c.arc(bx, by, r, 0, TAU); }); c.clip();
    c.fillStyle = 'rgba(30,42,50,0.13)'; c.fillRect(-300, 60, 600, 120); c.restore();
    c.restore();
  }
  function sea(c, y0, t, x0 = -40, x1 = W + 40, col = C.sea) {
    c.fillStyle = col; c.beginPath(); c.moveTo(x0, HH + 50);
    for (let x = x0; x <= x1; x += 20) c.lineTo(x, y0 + Math.sin(x * 0.02 + t * 2) * 9);
    c.lineTo(x1, HH + 50); c.closePath(); c.fill();
    const top = []; for (let x = x0; x <= x1; x += 20) top.push([x, y0 + Math.sin(x * 0.02 + t * 2) * 9]);
    L.pencilStroke(c, top, { color: C.ink, width: 3, seed: 7, passes: 1 });
  }
  function stack(c, x, yb, s, t) { // factory chimney with a rolling smoke plume
    c.save(); c.translate(x, yb); c.scale(s, s);
    L.inkShape(c, [[-70, 0], [70, 0], [48, -520], [-48, -520]], { fill: '#8C6E5E', hatch: 0.5, seed: 61 });
    c.fillStyle = C.card; c.fillRect(-55, -470, 110, 22); c.fillRect(-55, -420, 110, 22);
    for (let i = 0; i < 9; i++) {
      const k = ((t * 0.35 + i / 9) % 1), r = 40 + k * 110;
      c.fillStyle = `rgba(110,116,120,${0.75 * (1 - k)})`; c.beginPath(); c.arc(Math.sin(k * 5 + i) * 30 + k * 220, -560 - k * 520, r, 0, TAU); c.fill();
    }
    L.inkShape(c, [[-180, 0], [130, 0], [130, -160], [-180, -160]], { fill: '#A68B78', hatch: 0.5, seed: 62 });
    for (let i = 0; i < 3; i++) { c.fillStyle = '#E9C982'; c.fillRect(-150 + i * 90, -110, 50, 50); }
    c.restore();
  }
  function volcano(c, x, yb, s, t) {
    c.save(); c.translate(x, yb); c.scale(s, s);
    for (let i = 0; i < 8; i++) {
      const k = ((t * 0.3 + i / 8) % 1), r = 50 + k * 130;
      c.fillStyle = `rgba(90,88,90,${0.7 * (1 - k)})`; c.beginPath(); c.arc(Math.sin(k * 4 + i) * 40 - k * 120, -470 - k * 520, r, 0, TAU); c.fill();
    }
    const m = [[-380, 0], [-80, -460], [80, -460], [380, 0]];
    L.inkShape(c, m, { fill: C.rock, hatch: 0.7, seed: 63 });
    fillPath(c, [[-80, -460], [80, -460], [50, -360], [10, -300], [-30, -380]], C.lava);
    c.restore();
  }
  function steak(c, x, y, s, t, o = {}) { // a tuna steak: oblong, W-shaped muscle bands, dark bloodline, pale belly fat, grey skin
    c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s);
    const body = []; for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU; const k = 1 + 0.025 * (hash(5 + i * 1.3) - 0.5) * 2; body.push([Math.cos(a) * 380 * k, Math.sin(a) * (Math.sin(a) > 0 ? 180 : 165) * k]); }
    c.fillStyle = 'rgba(20,30,40,0.18)'; c.beginPath(); c.ellipse(16, 22, 386, 186, 0, 0, TAU); c.fill();
    fillPath(c, body, '#7F8A90'); // skin rim
    c.save(); c.scale(0.95, 0.9); fillPath(c, body, C.meat);
    c.beginPath(); c.moveTo(...body[0]); body.forEach((p) => c.lineTo(...p)); c.closePath(); c.clip();
    // W-shaped muscle bands (myomeres)
    c.strokeStyle = C.meatL; c.lineWidth = 6; c.lineJoin = 'round';
    for (let k = -6; k <= 6; k++) { const x0 = k * 62; c.beginPath(); c.moveTo(x0 - 40, -190); c.lineTo(x0 + 20, -90); c.lineTo(x0 - 25, 0); c.lineTo(x0 + 20, 90); c.lineTo(x0 - 40, 190); c.stroke(); }
    // dark bloodline wedge along the middle
    fillPath(c, [[-260, -8], [0, -34], [260, -8], [0, 26]], '#6A2028');
    // belly fat band
    fillPath(c, [[-420, 110], [420, 95], [420, 260], [-420, 260]], C.fat);
    c.strokeStyle = 'rgba(180,140,100,0.5)'; c.lineWidth = 4; for (let k = 0; k < 2; k++) { c.beginPath(); c.moveTo(-400, 135 + k * 24); c.quadraticCurveTo(0, 115 + k * 22, 400, 122 + k * 24); c.stroke(); }
    if (o.dots) for (let i = 0; i < 46; i++) {
      const a = hash(i * 2.3) * TAU, rr = Math.sqrt(hash(i * 4.1)) * 0.86, px = Math.cos(a) * 340 * rr, py = -20 + Math.sin(a) * 140 * rr;
      if (py > 85) continue; meDot(c, px + Math.sin(t * 2 + i) * 1.5, py, 11);
    }
    c.restore();
    L.pencilStroke(c, [...body, body[0]], { color: C.ink, width: 3.2, seed: 6, passes: 1 });
    c.restore();
  }
  function pan(c, x, y, s, t, heat) {
    c.save(); c.translate(x, y); c.scale(s, s);
    // flames
    for (let i = 0; i < 9; i++) { const fx = -300 + i * 75, fh = 70 + Math.sin(t * 13 + i * 2) * 25 * heat; fillPath(c, [[fx - 26, 150], [fx, 150 - fh], [fx + 26, 150]], i % 2 ? '#E18A3A' : '#E9B64A'); }
    c.fillStyle = '#2C3236'; c.beginPath(); c.ellipse(0, 40, 420, 120, 0, 0, TAU); c.fill();
    c.fillStyle = '#454D52'; c.beginPath(); c.ellipse(0, 20, 380, 96, 0, 0, TAU); c.fill();
    c.fillStyle = '#2C3236'; c.save(); c.translate(400, 40); c.rotate(-0.08); c.fillRect(0, -22, 360, 44); c.restore();
    L.pencilStroke(c, ellPts(0, 40, 420, 120, 0, 40, 8, 0.01).concat([[420, 40]]), { color: C.ink, width: 3, seed: 8, passes: 1 });
    c.restore();
  }
  function sandwich(c, x, y, s, t) {
    c.save(); c.translate(x, y); c.rotate(-0.12 + Math.sin(t * 1.4) * 0.02); c.scale(s, s);
    const bread = (dy, seed) => { const b = [[-230, dy + 60], [230, dy + 60], [0, dy - 260]]; fillPath(c, b, C.crust); fillPath(c, [[-196, dy + 44], [196, dy + 44], [0, dy - 224]], C.bread); outline(c, b, seed); };
    bread(40, 71);
    // tuna filling with dots
    fillPath(c, [[-250, 70], [250, 70], [235, 30], [140, 20], [60, 40], [-40, 22], [-150, 36], [-240, 28]], '#C9A792');
    for (let i = 0; i < 9; i++) meDot(c, -200 + i * 50, 50 + Math.sin(i * 1.7) * 8, 8);
    fillPath(c, [[-240, 26], [-160, 4], [-90, 30], [-20, 6], [60, 28], [140, 4], [240, 26], [230, 42], [-230, 42]], C.kelpL); // lettuce
    bread(0, 72);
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

  // beaker of seawater (hook and ending)
  function beaker(c, x, yb, s, t) {
    c.save(); c.translate(x, yb); c.scale(s, s);
    const g = [[-110, -300], [110, -300], [110, -20], [90, 0], [-90, 0], [-110, -20]];
    c.fillStyle = 'rgba(169,198,210,0.75)'; c.beginPath(); c.moveTo(-108, -200 + Math.sin(t * 2) * 4); c.lineTo(108, -200 - Math.sin(t * 2) * 4); c.lineTo(108, -20); c.lineTo(90, -2); c.lineTo(-90, -2); c.lineTo(-108, -20); c.closePath(); c.fill();
    L.pencilStroke(c, [[-110, -320], ...g.slice(1, 5), [-110, -20], [-110, -320]], { color: C.ink, width: 3, seed: 81, passes: 1 });
    for (let i = 0; i < 4; i++) L.pencilStroke(c, [[60, -60 - i * 50], [108, -60 - i * 50]], { color: C.ink, width: 2, seed: 82 + i, passes: 1 });
    meDot(c, -20 + Math.sin(t * 1.5) * 6, -110 + Math.cos(t * 1.2) * 6, 11);
    c.restore();
  }

  // 0. HOOK (and the ENDING, which mirrors it so the loop is seamless)
  const HT = { x: 625, y: 880, s: 0.98, rot: -0.36 };
  function sceneHook(c, t, s0, end) {
    const ending = s0 > 1;
    paper(c, 0, 0);
    c.save(); cam(c, t, s0, 1.0, 1.06, end - s0, W / 2, 1000);
    // sea band under the tuna (the world of the film)
    c.save(); c.globalAlpha = 0.45; sea(c, 1250, t); c.restore();
    fish(c, HT.x + Math.sin(t * 1.1) * 14, HT.y + Math.cos(t * 0.9) * 10, HT.s, HT.rot + Math.sin(t * 0.8) * 0.02, { kind: 'tuna', t, seed: 4, dots: 150, dotR: 9 });
    if (!ending) beaker(c, 215, 1450, 0.95, t);
    else sandwich(c, 260, 1420, 0.95, t);
    c.restore();
    if (!ending) {
      const a = 1 - seg(t, 1.6, 1.95);
      if (a > 0) {
        plate(c, 50, 190, W - 100, 300, 0.9 * a);
        serif(c, '1 : 1,000,000', W / 2, 345, 150, C.ink, a, 'center', 800, 960);
        mono(c, 'SEA', 205, 410, 40, C.blue, a); mono(c, 'TUNA', 700, 410, 40, C.red, a); mono(c, 'methylmercury, typical big fish (USGS)', W / 2, 470, 26, C.soft, a);
        L.pencilStroke(c, [[110, 365], [W - 110, 368]], { color: C.red, width: 7, seed: 5, alpha: a });
      }
      // after the hook card: labels arrive on their words
      const lb = seg(t, 1.75, 2.3);
      if (lb > 0) {
        hand(c, 'seawater', 470, 1400, { size: 72, color: C.blue, progress: lb, align: 'center' });
        L.leader(c, [380, 1375], [300, 1320], { color: C.blue, progress: lb });
      }
      const mt = seg(t, w(0, 'mercury') - 0.15, w(0, 'mercury') + 0.35);
      if (mt > 0) {
        const p = fishPt(HT.x, HT.y, HT.s, HT.rot, 860, 270, 0.55, -0.2);
        hand(c, 'mercury', 820, 430, { size: 84, color: C.red, progress: mt, align: 'center' });
        L.leader(c, [800, 460], [p[0] + 10, p[1] - 30], { color: C.red, progress: mt });
      }
      const sw = seg(t, w(0, 'seawater') - 0.1, w(0, 'seawater') + 0.3);
      if (sw > 0) L.pencilStroke(c, L.ringPath(195, 1340, 60, 3, 1.1), { color: C.blue, width: 5, progress: sw, seed: 11 });
      mono(c, 'dots: illustration, not to scale', 1040, 1478, 24, C.soft, 1, 'right');
      pencil(c, 860 + Math.sin(t * 2) * 30, 1250 + Math.cos(t * 1.6) * 20, { lift: 0.4 + Math.sin(t * 3) * 0.2, red: true, s: 0.9 });
    } else {
      const q = seg(t, s0 + 0.05, s0 + 0.5);
      plate(c, 50, 200, W - 100, 280, 0.92);
      serif(c, 'Still eating it?', W / 2, 330, 124, C.ink, q, 'center', 800, 960);
      const ys = seg(t, w(14, 'yes') - 0.1, w(14, 'yes') + 0.3), no = seg(t, w(14, 'no') - 0.1, w(14, 'no') + 0.3);
      c.save(); c.strokeStyle = C.ink; c.lineWidth = 4; c.strokeRect(250, 370, 60, 60); c.strokeRect(620, 370, 60, 60); c.restore();
      serif(c, 'YES', 330, 425, 64, C.blue, 1, 'left'); serif(c, 'NO', 700, 425, 64, C.red, 1, 'left');
      if (ys > 0) { const k = 1 + 0.25 * Math.max(0, Math.sin((t - w(14, 'yes')) * 9)) * (1 - seg(t, w(14, 'yes') + 0.8, w(14, 'yes') + 1.2)); L.pencilStroke(c, L.ringPath(360, 404, 70 * k, 5, 1.1), { color: C.blue, width: 5, progress: ys, seed: 12 }); }
      if (no > 0) { const k = 1 + 0.25 * Math.max(0, Math.sin((t - w(14, 'no')) * 9)) * (1 - seg(t, w(14, 'no') + 0.8, w(14, 'no') + 1.2)); L.pencilStroke(c, L.ringPath(690, 404, 62 * k, 6, 1.1), { color: C.red, width: 5, progress: no, seed: 13 }); }
      plate(c, 450, 1395, 330, 80, 0.85);
      hand(c, 'tuna sandwich', 615, 1450, { size: 62, color: C.redD, progress: seg(t, s0 + 0.2, s0 + 0.8), align: 'center' });
      L.leader(c, [470, 1440], [400, 1400], { color: C.redD, progress: seg(t, s0 + 0.2, s0 + 0.8) });
      const bl = seg(t, w(14, 'below') - 0.1, w(14, 'below') + 0.4);
      hand(c, 'tell me below', 760, 1300, { size: 70, color: C.blue, progress: bl, align: 'center' });
      pencil(c, 860 + Math.sin(t * 3) * 20, 1380 + Math.cos(t * 2.3) * 16, { lift: 0.4 + Math.sin(t * 4) * 0.2, s: 0.9 });
    }
  }

  // 1. "It starts in the sky." a cloud rains silver mercury beads over the sea
  function sceneSky(c, t) {
    const s0 = T[1]; paper(c, 0, 0);
    c.save(); cam(c, t, s0, 1.1, 1.0, 2.0, W / 2, 900);
    cloud(c, 540, 700, 1.8, 21);
    for (let i = 0; i < 34; i++) {
      const k = ((t - s0) * 0.9 + hash(i * 1.9)) % 1, x = 190 + hash(i * 3.3) * 700, y = 830 + k * 520;
      hgDot(c, x, y, 12 + hash(i) * 5);
    }
    sea(c, 1380, t);
    c.restore();
    const a = seg(t, w(1, 'sky') - 0.15, w(1, 'sky') + 0.35);
    plate(c, 60, 250, 960, 110, 0.9);
    hand(c, 'mercury rain', 300, 330, { size: 80, color: C.blue, progress: seg(t, s0 + 0.1, s0 + 0.7), align: 'center' });
    if (a > 0) { hand(c, 'the sky', 790, 330, { size: 80, color: C.red, progress: a, align: 'center' }); }
    const cl = seg(t, w(1, 'cleaner') - 0.1, w(1, 'cleaner') + 0.4), fx = seg(t, w(1, 'fixed') - 0.15, w(1, 'fixed') + 0.3);
    if (cl > 0) { plate(c, 110, 1200, 860, 150, 0.9); hand(c, 'cleaner air...', 540, 1270, { size: 76, color: C.blue, progress: cl, align: 'center' }); }
    if (fx > 0) { hand(c, "...didn't fix it?", 600, 1340, { size: 72, color: C.red, progress: fx, align: 'center' }); }
    pencil(c, 900 + Math.sin(t * 2) * 20, 1180 + Math.cos(t * 2) * 16, { lift: 0.3, s: 0.85 });
  }

  // 2. "Coal smoke. Volcanoes. Mercury rains into the sea." chimney, volcano, beads fall into the water
  function sceneSources(c, t) {
    const s0 = T[2]; paper(c, 0, 0);
    const tC = w(2, 'coal'), tV = w(2, 'volcanoes'), tR = w(2, 'rains'), tS = w(2, 'sea');
    c.save(); cam(c, t, s0, 1.0, 1.06, 3.4, W / 2, 1000);
    // chimney pops on 'coal', volcano on 'volcanoes'
    const kC = back(seg(t, tC - 0.25, tC + 0.1)), kV = back(seg(t, tV - 0.2, tV + 0.15));
    stack(c, 270, 1180, 0.95 * Math.max(0.55, kC), t);
    volcano(c, 790, 1180, 0.95 * Math.max(0.55, kV), t);
    // mercury drifts down from both plumes into the sea
    const rain = seg(t, tR - 0.3, tR + 0.2);
    for (let i = 0; i < 26; i++) {
      const k = ((t - s0) * 0.7 + hash(i * 2.7)) % 1, x = 120 + hash(i * 5.1) * 840, y = 260 + k * 1100;
      if (y > 1180 + 230 || hash(i * 9) > 0.35 + rain * 0.65) continue;
      hgDot(c, x, y, 11 + hash(i) * 4);
    }
    sea(c, 1180, t, -40, W + 40, C.sea);
    c.fillStyle = C.seaD; c.globalAlpha = 0.4; c.fillRect(-40, 1330, W + 80, 300); c.globalAlpha = 1;
    // splashes on 'sea'
    const sp = seg(t, tS - 0.05, tS + 0.5);
    if (sp > 0 && sp < 1) for (let j = 0; j < 4; j++) { const x = 220 + j * 210; L.pencilStroke(c, L.ringPath(x, 1185, 20 + sp * 60, j + 3, 1.0), { color: C.ink, width: 3, seed: 30 + j, alpha: 1 - sp }); }
    c.restore();
    if (kC > 0) hand(c, 'coal smoke', 270, 360, { size: 78, color: C.ink, progress: seg(t, tC - 0.1, tC + 0.4), align: 'center' });
    if (kV > 0) hand(c, 'volcanoes', 800, 360, { size: 78, color: C.ink, progress: seg(t, tV - 0.1, tV + 0.45), align: 'center' });
  }

  // 3. "Tiny bacteria turn it into methylmercury, the kind bodies keep." under the loupe: silver beads turn red
  function sceneBacteria(c, t) {
    const s0 = T[3]; paper(c, 0, 0);
    const tB = w(3, 'bacteria'), tM = w(3, 'methylmercury'), tK = w(3, 'keep');
    c.save(); cam(c, t, s0, 1.06, 1.0, 4.2, W / 2, 950);
    // the loupe: a big sea-water circle
    c.save(); c.beginPath(); c.arc(540, 920, 470, 0, TAU); c.clip();
    c.fillStyle = '#C9DCE3'; c.fillRect(0, 400, W, 1100);
    for (let i = 0; i < 16; i++) {
      const x = 200 + hash(i * 3.1) * 680, y = 560 + hash(i * 4.7) * 720 + Math.sin(t * 1.3 + i) * 10;
      const conv = seg(t, tM - 0.7 + hash(i) * 0.9, tM - 0.4 + hash(i) * 0.9);
      if (conv < 1) hgDot(c, x, y, 18); if (conv > 0) meDot(c, x, y, 18 * (0.6 + 0.4 * back(conv)));
    }
    const b1 = eo(seg(t, s0, tB + 0.2));
    bacterium(c, lerp(-120, 380, b1), 760 + Math.sin(t * 1.5) * 20, 1.25, 0.2, t, 3);
    bacterium(c, lerp(1200, 700, b1), 1100 + Math.cos(t * 1.3) * 20, 1.15, Math.PI - 0.3, t, 7);
    c.restore();
    L.pencilStroke(c, L.ringPath(540, 920, 470, 2, 1.02), { color: C.ink, width: 6, seed: 2, passes: 1 });
    c.strokeStyle = '#5A4A3C'; c.lineWidth = 46; c.lineCap = 'round'; c.beginPath(); c.moveTo(870, 1250); c.lineTo(1010, 1420); c.stroke();
    c.restore();
    hand(c, 'tiny bacteria', 300, 330, { size: 74, color: C.kelp, progress: seg(t, tB - 0.15, tB + 0.4), align: 'center' });
    const mm = seg(t, tM - 0.2, tM + 0.5);
    if (mm > 0) { plate(c, 470, 270, 590, 100, 0.85); hand(c, 'methylmercury', 765, 345, { size: 80, color: C.red, progress: mm, align: 'center' }); }
    const kp = seg(t, tK - 0.35, tK + 0.25);
    if (kp > 0) { plate(c, 260, 1420, 560, 70, 0.85); mono(c, 'bodies keep this kind', 540, 1468, 40, C.red, kp); }
  }

  // 4. "Plankton soak it up. Small fish eat the plankton." red dots soak into plankton, sardines swim in and gulp
  function scenePlankton(c, t) {
    const s0 = T[4]; paper(c, 0, 0);
    const tS = w(4, 'small'), tE = w(4, 'eat');
    c.save(); cam(c, t, s0, 1.0, 1.05, 3.4, W / 2, 950);
    c.fillStyle = 'rgba(169,198,210,0.55)'; c.fillRect(-40, 240, W + 80, 1300);
    const fx = lerp(-260, 1180, seg(t, tS - 0.5, tE + 1.4));
    for (let i = 0; i < 30; i++) {
      const x = 130 + (i % 6) * 165 + hash(i) * 50, y = 420 + Math.floor(i / 6) * 210 + Math.sin(t * 1.6 + i) * 12;
      const eaten = fx > x + 40 && Math.abs(y - 900) < 330;
      const soak = seg(t, s0 + 0.2 + hash(i * 3) * 0.8, s0 + 0.5 + hash(i * 3) * 0.8);
      if (!eaten) plankton(c, x, y, 1.15, t, i + 1, soak > 0.5);
    }
    // a school of three sardines crossing and gulping
    if (t > tS - 0.6) for (let k = 0; k < 3; k++) fish(c, fx - k * 150, 760 + k * 150 + Math.sin(t * 3 + k) * 14, 1.05, 0, { kind: 'sard', t, seed: 20 + k, mouth: Math.abs(Math.sin(t * 9 + k)), dots: 7, dotR: 5 });
    c.restore();
    plate(c, 70, 270, 940, 110, 0.85);
    hand(c, 'plankton soak it up', 540, 350, { size: 76, color: C.kelp, progress: seg(t, s0 + 0.05, s0 + 0.8), align: 'center' });
    mono(c, '1 dot = mercury, not to scale', 540, 1478, 28, C.soft);
  }

  // 5. "Bigger fish eat the small fish." a mackerel chases and swallows a sardine
  function sceneBigger(c, t) {
    const s0 = T[5]; paper(c, 0, 0);
    const tE = w(5, 'eat');
    c.save(); cam(c, t, s0, 1.08, 1.0, 2.0, W / 2, 950);
    c.fillStyle = 'rgba(169,198,210,0.55)'; c.fillRect(-40, 240, W + 80, 1300);
    const k = eo(seg(t, s0 - 0.1, tE + 0.5));
    const gulp = seg(t, tE + 0.25, tE + 0.45);
    if (gulp < 1) fish(c, lerp(760, 900, k), 900 + Math.sin(t * 5) * 20, 1.15, 0.05, { kind: 'sard', t, seed: 23, eye: 'wide', dots: 7, dotR: 5 });
    fish(c, lerp(150, 580, k), 930, 1.45, 0.02, { kind: 'mack', t, seed: 31, mouth: seg(t, tE - 0.2, tE + 0.2) * (1 - gulp * 0.7), dots: 18 + Math.round(gulp * 7), dotR: 7 });
    c.restore();
    hand(c, 'bigger fish', 330, 360, { size: 84, color: C.ink, progress: seg(t, s0 + 0.05, s0 + 0.6), align: 'center' });
    if (gulp > 0) { const s = back(gulp); c.save(); c.translate(760, 620); c.scale(s, s); hand(c, 'gulp!', 0, 0, { size: 90, color: C.red, align: 'center' }); c.restore(); }
  }

  // 6. "And it barely leaves their bodies, so every meal stacks on the last." a stacked bar of meals; a tiny 'out' drip
  function sceneStack(c, t) {
    const s0 = T[6]; paper(c, 0, 0);
    const tB = w(6, 'barely'), tM = w(6, 'meal'), tL = w(6, 'last');
    c.save(); cam(c, t, s0, 1.0, 1.05, 4.4, W / 2, 1000);
    serif(c, 'Mercury kept, meal by meal', W / 2, 330, 72, C.ink);
    const by = 1450, bx = 330, bw = 300;
    L.pencilStroke(c, [[110, 470], [110, by], [990, by]], { color: C.ink, width: 3, seed: 2, passes: 1 });
    const n = Math.floor(lerp(2, 9.99, seg(t, s0, tL + 0.2)));
    for (let i = 0; i < n; i++) {
      const y = by - (i + 1) * 100, drop = eo(seg(t, s0 + i * ((tL + 0.2 - s0) / 9), s0 + i * ((tL + 0.2 - s0) / 9) + 0.3));
      L.inkShape(c, [[bx, y + 96 - (1 - drop) * 200], [bx + bw, y + 96 - (1 - drop) * 200], [bx + bw, y - (1 - drop) * 200 + 4], [bx, y - (1 - drop) * 200 + 4]], { fill: i % 2 ? C.red : C.redD, hatch: 0.5, seed: 40 + i });
      mono(c, 'meal ' + (i + 1), bx + bw / 2, y + 62 - (1 - drop) * 200, 34, C.card);
    }
    // the fish on the right with its dots counting up
    fish(c, 790, 1260, 0.6, -0.08, { kind: 'mack', t, seed: 33, dots: 8 + n * 4, dotR: 7 });
    // the tiny exit drip
    const ex = seg(t, tB - 0.1, tB + 0.4);
    if (ex > 0) {
      hand(c, 'out: barely any', 800, 560, { size: 62, color: C.blue, progress: ex, align: 'center' });
      const k = ((t * 0.5) % 1); meDot(c, 820 + k * 40, 1460 - (1 - k) * 4, 5, 1 - k);
    }
    c.restore();
    mono(c, 'blocks: illustration', 1040, 1478, 24, C.soft, 1, 'right');
    pencil(c, bx + bw + 30, by - n * 100 + Math.sin(t * 5) * 6, { red: true, lift: 0.2 + Math.sin(t * 6) * 0.1, s: 0.85 });
  }

  // 7. "The tuna eats at the top of that ladder." a log-scale ladder, x1 at the water, x1,000,000 at the tuna
  function sceneLadder(c, t) {
    const s0 = T[7]; paper(c, 0, 0);
    const tT = w(7, 'top');
    c.save(); cam(c, t, s0, 1.05, 1.0, 2.6, W / 2, 1000); shake(c, t, tT, 12); punch(c, t, tT, 0.07, 540, 500);
    // log axis: x1 .. x1,000,000
    const y0 = 1440, y1 = 640, ax = 150;
    L.pencilStroke(c, [[ax, y0], [ax, y1 - 30]], { color: C.ink, width: 3, seed: 1, passes: 1 });
    const labs = ['×1', '×10', '×100', '×1,000', '×10,000', '×100,000', '×1,000,000'];
    labs.forEach((s, i) => { const y = lerp(y0, y1, i / 6); L.pencilStroke(c, [[ax - 12, y], [ax + 12, y]], { color: C.ink, width: 2.4, seed: 3 + i, passes: 1 }); mono(c, s, ax + 24, y + 10, i === 6 ? 40 : 30, i === 6 ? C.red : C.soft, 1, 'left'); });
    // rungs (icons on an even staircase: illustration, the axis gives only the two ends)
    const climb = eo(seg(t, s0, tT + 0.2));
    const rung = (i) => lerp(y0, y1, i / 4);
    L.pencilStroke(c, [[520, y0 + 20], [520, y1 - 40]], { color: C.rock, width: 10, seed: 50, passes: 1 });
    L.pencilStroke(c, [[960, y0 + 20], [960, y1 - 40]], { color: C.rock, width: 10, seed: 51, passes: 1 });
    for (let i = 0; i <= 4; i++) L.pencilStroke(c, [[520, rung(i)], [960, rung(i)]], { color: C.rock, width: 8, seed: 52 + i, passes: 1 });
    beaker(c, 740, rung(0) - 6, 0.55, t);
    plankton(c, 740, rung(1) - 50, 1.4, t, 5);
    fish(c, 740, rung(2) - 50, 1.0, 0, { kind: 'sard', t, seed: 24, dots: 6, dotR: 5 });
    fish(c, 740, rung(3) - 70, 0.85, 0, { kind: 'mack', t, seed: 34, dots: 14, dotR: 6 });
    const ty = lerp(rung(4) + 10, rung(4) - 90, climb);
    fish(c, 740, ty, 0.56, -0.05, { kind: 'tuna', t, seed: 4, dots: 60, dotR: 9 });
    c.restore();
    const ct = seg(t, tT - 0.05, tT + 0.4);
    if (ct > 0) { plate(c, 150, 230, 780, 120, 0.9); serif(c, 'TOP OF THE LADDER', W / 2, 320, 84, C.red, ct, 'center', 800, 760); }
    mono(c, 'rungs: illustration; axis ends: USGS', 1040, 1478, 24, C.soft, 1, 'right');
  }

  // 8. "A bigeye tuna steak averages over five times more than canned light tuna." FDA average bars (ppm)
  function sceneBars(c, t) {
    const s0 = T[8]; paper(c, 0, 0);
    const tB = w(8, 'bigeye'), tF = w(8, 'five'), tC = w(8, 'canned');
    c.save(); cam(c, t, s0, 1.0, 1.05, 4.8, W / 2, 1000); punch(c, t, tF, 0.06, 540, 900);
    serif(c, 'Mercury, FDA averages', W / 2, 320, 78, C.ink);
    mono(c, 'parts per million', W / 2, 380, 34, C.soft);
    const by = 1440, sc = 1300; // px per ppm
    L.pencilStroke(c, [[100, by], [990, by]], { color: C.ink, width: 3, seed: 2, passes: 1 });
    const bars = [
      { lab: 'canned light', v: 0.126, x: 140, col: C.blue, t0: tF - 0.35 },
      { lab: 'canned albacore', v: 0.350, x: 440, col: '#7A8E9E', t0: tC - 0.1 },
      { lab: 'bigeye steak', v: 0.689, x: 740, col: C.red, t0: tB - 0.2 },
    ];
    bars.forEach((b, i) => {
      const g = eo(seg(t, b.t0, b.t0 + 0.6)), h = b.v * sc * g;
      if (i === 0) { const ghost = seg(t, s0, s0 + 0.2); if (g === 0 && ghost > 0) L.dashedCell(c, b.x, by - b.v * sc, b.x + 200, by, { color: C.soft, width: 3, dash: 10, gap: 8 }); }
      if (g <= 0) { L.dashedCell(c, b.x, by - b.v * sc, b.x + 200, by, { color: C.soft, width: 3, dash: 10, gap: 8 }); }
      else { L.inkShape(c, [[b.x, by], [b.x + 200, by], [b.x + 200, by - h], [b.x, by - h]], { fill: b.col, hatch: 0.6, seed: 60 + i }); mono(c, (b.v * g).toFixed(2), b.x + 100, by - h - 22, 46, b.col); }
      mono(c, b.lab, b.x + 100, by + 48, 30, C.ink);
    });
    // icons: a can and a steak above the bars' feet
    c.restore();
    const f = seg(t, tF + 0.3, tF + 0.65);
    if (f > 0) { const s = back(f); c.save(); c.translate(380, 760); c.rotate(-0.1); c.scale(s, s); hand(c, '5.5×', 0, 0, { size: 150, color: C.red, align: 'center' }); c.restore();
      L.leader(c, [420, 800], [730, 980], { color: C.red, progress: f }); }
  }

  // 9. "Can you cook it out?" a steak sizzles in a pan
  function sceneCook(c, t) {
    const s0 = T[9]; paper(c, 0, 0);
    c.save(); cam(c, t, s0, 1.0, 1.08, 1.8, W / 2, 1000);
    pan(c, 470, 1080, 1.05, t, 1);
    steak(c, 470, 1050, 0.75, t, { rot: -0.05, dots: true });
    for (let i = 0; i < 6; i++) { const k = ((t * 0.8 + i / 6) % 1); c.strokeStyle = `rgba(120,130,135,${0.6 * (1 - k)})`; c.lineWidth = 8; c.beginPath(); const x = 300 + i * 70; c.moveTo(x, 880 - k * 380); c.bezierCurveTo(x + 40, 840 - k * 380, x - 40, 800 - k * 380, x, 760 - k * 380); c.stroke(); }
    c.restore();
    hand(c, '?', 880, 640, { size: 260, color: C.blue, progress: seg(t, w(9, 'cook') - 0.15, w(9, 'cook') + 0.3), align: 'center' });
    hand(c, 'cook it out', 400, 380, { size: 88, color: C.ink, progress: seg(t, s0 + 0.05, s0 + 0.7), align: 'center' });
  }

  // 10. "Nope. It's locked in the meat, not the fat." the steak's cross-section: dots stay in the red meat; NOPE stamp
  function sceneNope(c, t) {
    const s0 = T[10]; paper(c, 0, 0);
    const tN = w(10, 'nope'), tM = w(10, 'meat'), tF = w(10, 'fat');
    c.save(); cam(c, t, s0, 1.14, 1.06, 1.2, W / 2, 1000); shake(c, t, tN, 18);
    steak(c, 540, 1000, 1.35, t, { rot: -0.04, dots: true });
    c.restore();
    const n = seg(t, tN - 0.08, tN + 0.12);
    if (n > 0) { const s = back(n) * (1 + 0.2 * (1 - seg(t, tN, tN + 0.25))); c.save(); c.translate(560, 460); c.rotate(-0.12); c.scale(s, s);
      c.strokeStyle = C.red; c.lineWidth = 12; c.strokeRect(-260, -100, 520, 180); serif(c, 'NOPE', 0, 50, 150, C.red, 0.95, 'center', 800, 480); c.restore(); }
    const m = seg(t, tM - 0.15, tM + 0.35);
    if (m > 0) { plate(c, 60, 610, 470, 100, 0.85); hand(c, 'meat: stays in', 300, 680, { size: 70, color: C.red, progress: m, align: 'center' }); L.leader(c, [330, 715], [470, 900], { color: C.red, progress: m }); }
    const f = seg(t, tF - 0.15, tF + 0.35);
    if (f > 0) { plate(c, 560, 1270, 470, 100, 0.85); hand(c, 'fat: not here', 795, 1340, { size: 70, color: C.blue, progress: f, align: 'center' }); L.leader(c, [700, 1280], [620, 1190], { color: C.blue, progress: f }); }
  }

  // 11. "Weirder still: the air got cleaner, but tuna mercury has stayed flat since 1971." two lines, 1971-2022
  function sceneFlat(c, t) {
    const s0 = T[11]; paper(c, 0, 0);
    const tA = w(11, 'air'), tT = w(11, 'tuna'), tFl = w(11, 'flat'), t71 = w(11, 'nineteen');
    c.save(); cam(c, t, s0, 1.0, 1.05, 6.2, W / 2, 1000);
    const x0 = 140, x1 = 960, yT = 520, yB = 1380;
    serif(c, 'The weird part', W / 2, 330, 96, C.ink, 1, 'center', 800);
    L.pencilStroke(c, [[x0, yT - 40], [x0, yB], [x1 + 20, yB]], { color: C.ink, width: 3, seed: 2, passes: 1 });
    mono(c, '1971', x0, yB + 50, 38, C.soft, 1, 'center'); mono(c, '2022', x1, yB + 50, 38, C.soft, 1, 'center');
    // airborne mercury: down (shape only)
    const pa = seg(t, s0 + 0.1, tA + 1.0);
    const air = []; for (let i = 0; i <= 40 * pa; i++) { const u = i / 40; air.push([lerp(x0, x1, u), lerp(yT + 40, yB - 200, ss(u * 0.9 + 0.05)) + Math.sin(u * 17) * 10]); }
    const ghost = []; for (let i = 0; i <= 40; i++) { const u = i / 40; ghost.push([lerp(x0, x1, u), lerp(yT + 40, yB - 200, ss(u * 0.9 + 0.05)) + Math.sin(u * 17) * 10]); }
    L.pencilStroke(c, ghost, { color: C.rule, width: 5, seed: 3, passes: 1 });
    L.pencilStroke(c, [[x0, 1080], [x1, 1080]], { color: C.rule, width: 4, seed: 6, passes: 1 });
    if (air.length > 1) L.pencilStroke(c, air, { color: C.blue, width: 8, seed: 3, passes: 2 });
    if (pa > 0.2) hand(c, 'mercury in the air', 690, yT + 10, { size: 58, color: C.blue, progress: seg(pa, 0.2, 0.8), align: 'center' });
    if (pa > 0.6) mono(c, '(shape only)', 760, yT + 60, 26, C.blue, 1);
    // tuna mercury: flat, scattered sample dots on a level line
    const pt = seg(t, tT - 0.2, tFl + 0.5), yF = 1080;
    for (let i = 0; i < 70; i++) { const u = i / 69; if (u > pt) break; meDot(c, lerp(x0 + 20, x1 - 10, u), yF + (hash(i * 3.7) - 0.5) * 90, 9); }
    if (pt > 0) L.pencilStroke(c, [[x0, yF], [lerp(x0, x1, pt), yF]], { color: C.red, width: 7, seed: 5, passes: 1 });
    const fl = seg(t, tFl - 0.1, tFl + 0.4);
    if (fl > 0) { plate(c, 240, 1170, 600, 90, 0.85); hand(c, 'tuna: flat', 540, 1235, { size: 80, color: C.red, progress: fl, align: 'center' }); }
    const y7 = seg(t, t71 - 0.1, t71 + 0.4);
    if (y7 > 0) L.pencilStroke(c, L.ringPath(x0, yB + 38, 66, 4, 1.1), { color: C.red, width: 5, progress: y7, seed: 9 });
    c.restore();
    pencil(c, lerp(x0, x1, Math.max(pa, pt)) + 20, (pt > 0 ? yF : yT + 60) + Math.sin(t * 6) * 6, { red: pt > 0, lift: 0.2, s: 0.8 });
  }

  // 12. "Almost three thousand samples. Fifty years." a unit chart: 1 dot = 1 tuna sample
  const GRID = { cols: 60, rows: 50 };
  function sceneSamples(c, t) {
    const s0 = T[12]; paper(c, 0, 0);
    const tA = w(12, 'almost'), tFy = w(12, 'fifty');
    c.save(); cam(c, t, s0, 1.06, 1.0, 2.8, W / 2, 900);
    const n = Math.floor(2960 * eo(seg(t, s0 - 0.3, w(12, 'thousand') + 0.05)));
    const gx = 98, gy = 520, st = 14.8;
    c.fillStyle = C.red;
    for (let i = 0; i < GRID.cols * GRID.rows; i++) {
      const x = gx + (i % GRID.cols) * st, y = gy + Math.floor(i / GRID.cols) * st;
      if (i < n) { c.fillStyle = C.red; c.beginPath(); c.arc(x, y, 5.6, 0, TAU); c.fill(); }
      else { c.fillStyle = C.rule; c.fillRect(x - 1.5, y - 1.5, 3, 3); }
    }
    c.restore();
    plate(c, 90, 220, 900, 200, 0.92);
    serif(c, n >= 2950 ? 'almost 3,000' : fmt(Math.max(1, Math.round(n / 10) * 10)), W / 2, 350, 140, C.red, 1, 'center', 800);
    mono(c, '1 dot = 1 tuna sample · Pacific, Atlantic, Indian', W / 2, 405, 28, C.soft);
    const fy = seg(t, tFy - 0.15, tFy + 0.4);
    if (fy > 0) { plate(c, 70, 1380, 940, 110, 0.92); L.pencilStroke(c, L.bracketPath(110, 970, 1400, 16), { color: C.blue, width: 5, progress: fy, seed: 3 }); hand(c, '1971 - 2022: about 50 years', 540, 1468, { size: 64, color: C.blue, progress: fy, align: 'center' }); }
  }

  // 13. "Scientists think the deep ocean keeps mixing up mercury from decades ago." ocean cross-section
  function sceneDeep(c, t) {
    const s0 = T[13]; paper(c, 0, 0);
    const tD = w(13, 'deep'), tM = w(13, 'mixing'), tDe = w(13, 'decades');
    c.save(); cam(c, t, s0, 1.0, 1.06, 4.4, W / 2, 1000);
    // layers
    const y0 = 380;
    const grd = c.createLinearGradient(0, y0, 0, 1500); grd.addColorStop(0, C.sea); grd.addColorStop(0.35, C.seaD); grd.addColorStop(0.65, C.deep); grd.addColorStop(1, C.abyss);
    c.fillStyle = grd; c.beginPath(); c.moveTo(-40, 1600);
    for (let x = -40; x <= W + 40; x += 20) c.lineTo(x, y0 + Math.sin(x * 0.02 + t * 2) * 9); c.lineTo(W + 40, 1600); c.closePath(); c.fill();
    const top = []; for (let x = -40; x <= W + 40; x += 20) top.push([x, y0 + Math.sin(x * 0.02 + t * 2) * 9]); L.pencilStroke(c, top, { color: C.ink, width: 3, seed: 7, passes: 1 });
    // tuna in the upper layer
    fish(c, 540 + Math.sin(t * 0.8) * 60, 620, 0.55, 0.02, { kind: 'tuna', t, seed: 4, dots: 40, dotR: 9 });
    // old mercury in the deep, rising in plumes
    const mix = seg(t, tM - 0.4, tM + 0.4);
    for (let i = 0; i < 60; i++) {
      const bx = 60 + hash(i * 2.3) * 960, by = 1050 + hash(i * 5.7) * 400;
      const rise = mix * (((t - s0) * 0.18 + hash(i * 7.1)) % 1);
      const y = by - rise * (by - 760), x = bx + Math.sin(t * 1.4 + i) * 12;
      meDot(c, x, y, 9, 0.85);
    }
    if (mix > 0) for (const ax of [220, 540, 860]) { const k = ((t * 0.6) % 1); L.pencilStroke(c, [[ax, 1300 - k * 40], [ax + 10, 1080 - k * 40], [ax - 6, 880 - k * 40]], { color: C.card, width: 6, seed: ax, passes: 1, alpha: 0.8 }); fillPath(c, [[ax - 26, 900 - k * 40], [ax - 6, 850 - k * 40], [ax + 16, 902 - k * 40]], C.card); }
    c.restore();
    const dd = seg(t, tD - 0.15, tD + 0.4);
    if (dd > 0) { plate(c, 250, 1385, 580, 100, 0.85); hand(c, 'the deep ocean', 540, 1460, { size: 72, color: C.blue, progress: dd, align: 'center' }); }
    const de = seg(t, tDe - 0.2, tDe + 0.4);
    if (de > 0) { plate(c, 160, 220, 760, 120, 0.9); hand(c, 'mercury from decades ago', 540, 305, { size: 70, color: C.blue, progress: de, align: 'center' }); }
    mono(c, 'scientists\' best theory (ACS 2024)', 540, 1530 - 200, 26, C.card, seg(t, s0 + 0.3, s0 + 0.8));
  }

  const SCENES = [
    [0, (c, t) => sceneHook(c, t, 0, T[1])], [T[1], sceneSky], [T[2], sceneSources], [T[3], sceneBacteria], [T[4], scenePlankton],
    [T[5], sceneBigger], [T[6], sceneStack], [T[7], sceneLadder], [T[8], sceneBars], [T[9], sceneCook], [T[10], sceneNope],
    [T[11], sceneFlat], [T[12], sceneSamples], [T[13], sceneDeep], [T[14], (c, t) => sceneHook(c, t, T[14], DURATION)],
  ];
  // transitions: pans across the one sheet; hard cuts into the ladder punch and the NOPE stamp
  const DIRS = [[0, -1], [1, 0], [0, 1], [1, 0], [1, 0], [0, 1], [0, 0], [1, 0], [0, 1], [0, 0], [1, 0], [0, 1], [0, 1], [0, -1]];

  // ---------- captions: hand-set word groups per phrase ----------
  const GROUPS = [[3, 3, 3, 3], [5, 3, 3], [2, 1, 2, 3], [2, 3, 1, 4], [4, 2, 3], [2, 4], [3, 3, 3, 4], [3, 3, 3], [4, 1, 4, 4], [5], [1, 5, 3], [4, 4, 3, 3, 3], [4, 2], [2, 3, 3, 4], [3, 3, 4]];
  const CAPS = (() => {
    const out = [];
    P.forEach((p, pi) => {
      const tx = p.text.split(/\s+/); if (tx.length !== p.words.length) console.warn('caption token mismatch', p.text);
      let j = 0;
      (GROUPS[pi] || [tx.length]).forEach((n) => {
        const grp = []; for (let k = 0; k < n && j < tx.length; k++, j++) grp.push([tx[j].replace(/^["“]+/, '').replace(/[.,:!?"”]+$/, ''), p.words[Math.min(j, p.words.length - 1)][1]]);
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
    c.translate(540, 1570); c.scale(sc * k, sc * k);
    c.fillStyle = 'rgba(232,234,224,0.92)'; c.fillRect(-total / 2 - 30, -62, total + 60, 124);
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
    window.H.vignette(ctx, W, HH, 0.14, '30,42,50');
    ctx.restore();
  }

  function scoreSound(k) {
    const tap = (t, g = 0.3) => k.play('tick', t, { gain: g, minor: true });
    const scratch = (t, g = 0.3) => k.play('stroke', t, { gain: g, minor: true });
    SCENES.slice(1).forEach(([s], i) => { const d = DIRS[i]; if (d[0] || d[1]) k.play('swish', s - 0.02, { dur: PAN, gain: 0.3 }); k.play('paper', s + 0.05, { gain: 0.2, minor: true }); });
    k.play('pop', 0.02, { gain: 0.35 }); scratch(w(0, 'mercury')); scratch(w(0, 'seawater'));
    scratch(w(1, 'sky'));
    k.play('pop', w(2, 'coal') - 0.05, { gain: 0.3 }); k.play('thud', w(2, 'volcanoes'), { gain: 0.35 }); scratch(w(2, 'coal')); scratch(w(2, 'volcanoes'));
    scratch(w(3, 'bacteria')); for (let i = 0; i < 8; i++) k.play('blip', w(3, 'methylmercury') - 0.6 + i * 0.12, { gain: 0.12, minor: true }); scratch(w(3, 'methylmercury'), 0.4);
    scratch(w(4, 'plankton')); for (let i = 0; i < 6; i++) k.play('pop', w(4, 'eat') + i * 0.18, { gain: 0.12, minor: true });
    k.play('slap', w(5, 'eat') + 0.3, { gain: 0.35 }); scratch(w(5, 'bigger'));
    for (let i = 0; i < 9; i++) tap(T[6] + 0.15 + i * ((w(6, 'last') + 0.2 - T[6]) / 9), 0.22);
    scratch(w(6, 'barely'));
    k.play('impact', w(7, 'top'), { gain: 0.4 });
    k.play('riser', w(8, 'bigeye') - 0.3, { dur: 0.7, gain: 0.15 }); k.play('ding', w(8, 'five'), { f: 'E5', gain: 0.22 }); scratch(w(8, 'five'), 0.4);
    scratch(w(9, 'cook'), 0.4);
    k.play('stamp', w(10, 'nope'), { gain: 0.6 }); scratch(w(10, 'meat')); scratch(w(10, 'fat'));
    scratch(w(11, 'air'), 0.4); scratch(w(11, 'tuna'), 0.4); k.play('ding', w(11, 'flat'), { f: 'A4', gain: 0.18 });
    k.play('count', w(12, 'almost'), { dur: 1.0, gain: 0.14 }); scratch(w(12, 'fifty'), 0.4);
    k.play('riser', w(13, 'mixing') - 0.3, { dur: 0.8, gain: 0.14 }); scratch(w(13, 'decades'), 0.4);
    k.play('pop', T[14] + 0.1, { gain: 0.35 }); scratch(w(14, 'yes')); scratch(w(14, 'no')); k.play('pop', w(14, 'below'), { gain: 0.3 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W; window.VIDEO_H = HH;
})();
