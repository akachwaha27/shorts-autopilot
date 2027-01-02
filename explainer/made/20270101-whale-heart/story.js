// ===== Data Storytelling (Lemo-Opuscar dataviz style; "Monterey fog" palette: grey-blue chart paper, navy-slate ink,
// rose ECG strip paper, red lead for the whale's beats, blue lead for human notes, blue-grey whale, muscle-red heart,
// muted safety-orange tag, coral krill; no neon), 1080x1920:
// "Your heart beats about seventy times a minute. A blue whale's? As few as two." =====
// Uses the bundled Lemo-Opuscar dataviz engine (MIT) via window.LEMO: pencilStroke, handText, ringPath.
// Whale, heart, tag, scale, boat, balloon, map and charts are drawn here.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  const L = window.LEMO;
  const FONTS = ['700 60px "Caveat"', '700 60px "Newsreader"', '800 60px "Newsreader"', '500 30px "IBM Plex Mono"'];
  try { FONTS.forEach((f) => document.fonts.load(f, 'AaZz09%·:,$×')); } catch (e) { /* render anyway */ }
  const fontsOk = () => { try { return FONTS.every((f) => document.fonts.check(f)); } catch (e) { return true; } };

  // ---------- BEATS: phrases.json from the Kokoro voiceover ----------
  const P = [{"s":0.25,"e":2.43,"text":"Your heart beats about seventy times a minute.","words":[["your",0.25],["heart",0.48],["beats",0.77],["about",1.05],["seventy",1.34],["times",1.74],["a",2.03],["minute",2.09]]},{"s":3.05,"e":4.76,"text":"A blue whale's? As few as two.","words":[["a",3.05],["blue",3.13],["whales",3.46],["as",3.94],["few",4.11],["as",4.35],["two",4.51]]},{"s":4.87,"e":7.78,"text":"And that heart may be why nothing alive gets bigger.","words":[["and",4.87],["that",5.08],["heart",5.36],["may",5.7],["be",5.91],["why",6.05],["nothing",6.25],["alive",6.74],["gets",7.08],["bigger",7.36]]},{"s":8.47,"e":11.27,"text":"It's the biggest heart on Earth, about four hundred pounds.","words":[["its",8.47],["the",8.65],["biggest",8.83],["heart",9.24],["on",9.54],["earth",9.66],["about",9.96],["four",10.26],["hundred",10.49],["pounds",10.91]]},{"s":11.4,"e":14.56,"text":"In 2018, scientists finally clocked one.","words":[["in",11.4],["2018",11.59],["scientists",11.97],["finally",12.93],["clocked",13.6],["one",14.27]]},{"s":15.24,"e":19.23,"text":"A sensor the size of a lunchbox. Four suction cups. A twenty-foot pole.","words":[["a",15.24],["sensor",15.32],["the",15.75],["size",15.97],["of",16.26],["a",16.4],["lunchbox",16.48],["four",17.05],["suction",17.34],["cups",17.85],["a",18.14],["twentyfoot",18.21],["pole",18.94]]},{"s":19.56,"e":20.33,"text":"First try.","words":[["first",19.56],["try",20.04]]},{"s":20.44,"e":21.41,"text":"Then the whale dove.","words":[["then",20.44],["the",20.68],["whale",20.86],["dove",21.17]]},{"s":21.73,"e":24.97,"text":"Down deep, its heart slowed to four to eight beats a minute.","words":[["down",21.73],["deep",22.0],["its",22.28],["heart",22.49],["slowed",22.83],["to",23.24],["four",23.38],["to",23.66],["eight",23.8],["beats",24.14],["a",24.49],["minute",24.55]]},{"s":25.74,"e":28.89,"text":"Sometimes just two. One beat every thirty seconds.","words":[["sometimes",25.74],["just",26.43],["two",26.74],["one",26.97],["beat",27.2],["every",27.51],["thirty",27.89],["seconds",28.35]]},{"s":29.06,"e":30.64,"text":"So how does the blood keep moving?","words":[["so",29.06],["how",29.18],["does",29.35],["the",29.59],["blood",29.76],["keep",30.06],["moving",30.29]]},{"s":31.22,"e":36.11,"text":"Scientists think a stretchy artery squeezes between beats, like a balloon letting go.","words":[["scientists",31.22],["think",31.91],["a",32.26],["stretchy",32.32],["artery",32.88],["squeezes",33.29],["between",33.84],["beats",34.32],["like",34.67],["a",34.94],["balloon",35.01],["letting",35.49],["go",35.97]]},{"s":36.4,"e":38.34,"text":"When it lunged for krill, the heart sped up.","words":[["when",36.4],["it",36.63],["lunged",36.74],["for",37.08],["krill",37.25],["the",37.54],["heart",37.71],["sped",37.99],["up",38.22]]},{"s":38.44,"e":40.88,"text":"And back at the surface, it raced to thirty-seven.","words":[["and",38.44],["back",38.62],["at",38.88],["the",39.0],["surface",39.19],["it",39.63],["raced",39.75],["to",40.06],["thirtyseven",40.19]]},{"s":41.37,"e":43.25,"text":"Scientists think that's near its limit.","words":[["scientists",41.37],["think",41.96],["thats",42.25],["near",42.55],["its",42.78],["limit",42.96]]},{"s":44.21,"e":46.63,"text":"So a bigger whale's heart might just not keep up.","words":[["so",44.21],["a",44.34],["bigger",44.4],["whales",44.79],["heart",45.17],["might",45.49],["just",45.8],["not",46.06],["keep",46.25],["up",46.5]]},{"s":47.14,"e":48.6,"text":"Thirty seconds between beats.","words":[["thirty",47.14],["seconds",47.49],["between",47.9],["beats",48.31]]},{"s":49.2,"e":51.29,"text":"Now count your own. What did you get?","words":[["now",49.2],["count",49.42],["your",49.8],["own",50.09],["what",50.32],["did",50.62],["you",50.84],["get",51.07]]}];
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

  // ---------- palette ----------
  const C = {
    paper: '#E4E9E7', ink: '#1F2A33', soft: '#5E6B73', rule: '#C3CDCC',
    red: '#B0372E', redD: '#7E241E', blue: '#2F5C86', blueD: '#22456A',
    strip: '#F2E2DC', stripG: 'rgba(190,90,80,', whale: '#5D7C93', whaleD: '#3C5366', whaleL: '#A9BDC9', pleat: '#CBD6DC',
    heart: '#A4473B', heartD: '#72302A', heartL: '#C8705F', aorta: '#C58A80', blood: '#8E2A22',
    tag: '#D4772F', tagD: '#A2551E', cup: '#8C969C', sea: '#9FB6C2', seaD: '#5F7F92', deep: '#3D566A',
    krill: '#DE8A6A', wood: '#B48A5A', land: '#CFC6A8', card: '#F4F6F2', skin: '#D9A684',
  };

  // ---------- paper (cached) ----------
  let PAPER = null;
  function init() {
    if (PAPER) return;
    PAPER = document.createElement('canvas'); PAPER.width = W; PAPER.height = HH;
    const g = PAPER.getContext('2d');
    g.fillStyle = C.paper; g.fillRect(0, 0, W, HH);
    const nz = window.H.makeNoise(53);
    for (let y = 0; y < HH; y += 4) for (let x = 0; x < W; x += 4) {
      const v = nz.fbm2(x * 0.008, y * 0.008, 3) * 0.6 + nz.n2(x * 0.11, y * 0.03) * 0.4;
      g.fillStyle = `rgba(${v > 0 ? '250,253,252' : '40,60,70'},${Math.abs(v) * 0.07})`; g.fillRect(x, y, 4, 4);
    }
    for (let x = 0; x <= W; x += 40) { g.fillStyle = (x / 40) % 5 === 0 ? 'rgba(70,100,115,0.15)' : 'rgba(70,100,115,0.06)'; g.fillRect(x, 0, 1.3, HH); }
    for (let y = 0; y <= HH; y += 40) { g.fillStyle = (y / 40) % 5 === 0 ? 'rgba(70,100,115,0.15)' : 'rgba(70,100,115,0.06)'; g.fillRect(0, y, W, 1.3); }
  }
  function paper(c) { c.drawImage(PAPER, 0, 0); }

  // ---------- text ----------
  const hand = (c, s, x, y, o = {}) => L.handText(c, s, x, y, { weight: fontsOk() ? 700 : '700 ', ...o });
  function serif(c, s, x, y, size, col = C.ink, a = 1, align = 'center', weight = 800, max = W - 100) {
    if (a <= 0) return;
    c.save(); c.globalAlpha *= a; c.font = `${weight} ${size}px "Newsreader"`; c.fillStyle = col; c.textAlign = align; c.textBaseline = 'alphabetic';
    let sz = size; while (c.measureText(s).width > max && sz > 30) { sz -= 4; c.font = `${weight} ${sz}px "Newsreader"`; }
    c.fillText(s, x, y); c.restore();
  }
  function mono(c, s, x, y, size, col = C.soft, a = 1, align = 'center', max = W - 90) {
    if (a <= 0) return;
    c.save(); c.globalAlpha *= a; c.font = `500 ${size}px "IBM Plex Mono"`; c.fillStyle = col; c.textAlign = align;
    let sz = size; while (c.measureText(s).width > max && sz > 18) { sz -= 2; c.font = `500 ${sz}px "IBM Plex Mono"`; }
    c.fillText(s, x, y); c.restore();
  }
  function plate(c, x, y, w_, h_, a = 0.92) { if (a <= 0) return; c.save(); c.fillStyle = `rgba(228,233,231,${a})`; c.fillRect(x, y, w_, h_); c.restore(); }
  const outline = (c, pts, seed, col = C.ink, wd = 3) => L.pencilStroke(c, [...pts, pts[0]], { color: col, width: wd, seed, passes: 1, wobble: 0.35 });
  function poly(c, pts) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); }
  // smooth closed curve through points (Catmull-Rom sampled)
  function smooth(pts, n = 6, closed = true) {
    const out = [], m = pts.length;
    for (let i = 0; i < (closed ? m : m - 1); i++) {
      const p0 = pts[(i - 1 + m) % m], p1 = pts[i], p2 = pts[(i + 1) % m], p3 = pts[(i + 2) % m];
      const q0 = closed ? p0 : pts[Math.max(0, i - 1)], q3 = closed ? p3 : pts[Math.min(m - 1, i + 2)];
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        out.push([0.5 * ((2 * p1[0]) + (-q0[0] + p2[0]) * t + (2 * q0[0] - 5 * p1[0] + 4 * p2[0] - q3[0]) * t2 + (-q0[0] + 3 * p1[0] - 3 * p2[0] + q3[0]) * t3),
          0.5 * ((2 * p1[1]) + (-q0[1] + p2[1]) * t + (2 * q0[1] - 5 * p1[1] + 4 * p2[1] - q3[1]) * t2 + (-q0[1] + 3 * p1[1] - 3 * p2[1] + q3[1]) * t3)]);
      }
    }
    if (!closed) out.push(pts[m - 1]);
    return out;
  }
  function ellPts(cx, cy, rx, ry, n = 28, a0 = 0) { const o = []; for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU; o.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return o; }
  function rrPts(x, y, w_, h_, r, n = 6) {
    const out = [], cs = [[x + w_ - r, y + r, -Math.PI / 2], [x + w_ - r, y + h_ - r, 0], [x + r, y + h_ - r, Math.PI / 2], [x + r, y + r, Math.PI]];
    for (const [cx, cy, a0] of cs) for (let i = 0; i <= n; i++) { const a = a0 + (i / n) * Math.PI / 2; out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
    return out;
  }
  function fillPts(c, pts, col) { poly(c, pts); c.fillStyle = col; c.fill(); }

  // ---------- the red-blue pencil (screen space) ----------
  function pencil(c, x, y, o = {}) {
    const { ang = 0.62, lift = 0, red = false, s = 1 } = o;
    c.save(); c.globalAlpha = 0.2 - lift * 0.08; c.fillStyle = 'rgb(20,30,40)';
    c.translate(x + 6 + lift * 50, y + 9 + lift * 60); c.rotate(ang); c.scale(s, s);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(70, -15); c.lineTo(560, -15); c.lineTo(560, 15); c.lineTo(70, 15); c.closePath(); c.fill(); c.restore();
    c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
    c.fillStyle = '#E2C79E'; c.beginPath(); c.moveTo(16, -4); c.lineTo(70, -16); c.lineTo(70, 16); c.lineTo(16, 4); c.closePath(); c.fill();
    c.fillStyle = red ? C.red : C.blue; c.beginPath(); c.moveTo(0, 0); c.lineTo(18, -4.5); c.lineTo(18, 4.5); c.closePath(); c.fill();
    c.fillRect(70, -16, 500, 32);
    c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(70, -16, 500, 9); c.fillStyle = 'rgba(0,0,0,0.16)'; c.fillRect(70, 7, 500, 9);
    c.restore();
  }

  // ---------- the heart (front-ish anatomical cartoon), centre (x,y), size s; pulse 0..1 ----------
  function heartPts(x, y, s, k = 1) {
    const b = [[0, -70], [52, -86], [92, -60], [104, -10], [86, 52], [50, 104], [8, 146], [-14, 150], [-50, 112], [-92, 60], [-108, 0], [-96, -56], [-54, -86]];
    return smooth(b.map(([px, py]) => [x + px * s * k, y + py * s * k]), 5);
  }
  function heart(c, x, y, s, o = {}) {
    const { pulse = 0, seed = 5, aorta = true, arch = 0, tiny = false } = o;
    const k = 1 + 0.09 * pulse;
    if (aorta) { // aortic arch + vessels behind the heart
      const ar = 1 + 0.35 * arch;
      c.save(); c.lineCap = 'round';
      c.strokeStyle = C.aorta; c.lineWidth = 46 * s * ar;
      c.beginPath(); c.moveTo(x + 10 * s, y - 60 * s); c.bezierCurveTo(x + 10 * s, y - 190 * s, x - 150 * s, y - 200 * s, x - 150 * s, y - 80 * s); c.lineTo(x - 150 * s, y + 40 * s); c.stroke();
      c.strokeStyle = C.heartD; c.lineWidth = 3 * s; c.globalAlpha = 0.8;
      c.beginPath(); c.moveTo(x - 13 * s * ar, y - 60 * s); c.bezierCurveTo(x - 12 * s, y - 165 * s, x - 125 * s, y - 170 * s, x - 127 * s * (1 - 0.1 * arch), y - 80 * s); c.stroke();
      c.globalAlpha = 1; c.strokeStyle = C.aorta; c.lineWidth = 16 * s;
      for (const dx of [-70, -40, -12]) { c.beginPath(); c.moveTo(x + dx * s, y - 165 * s - (dx === -40 ? 10 : 0) * s); c.lineTo(x + dx * s + 6 * s, y - 230 * s); c.stroke(); }
      c.restore();
    }
    const pts = heartPts(x, y, s, k);
    fillPts(c, pts, C.heart);
    // shade crescent (right side) and highlight (upper left)
    c.save(); poly(c, pts); c.clip();
    c.fillStyle = C.heartD; c.globalAlpha = 0.55; c.beginPath(); c.ellipse(x + 95 * s, y + 40 * s, 80 * s, 150 * s, -0.4, 0, TAU); c.fill();
    c.fillStyle = C.heartL; c.globalAlpha = 0.6; c.beginPath(); c.ellipse(x - 55 * s, y - 35 * s, 34 * s, 22 * s, -0.5, 0, TAU); c.fill();
    c.globalAlpha = 1; c.strokeStyle = C.heartD; c.lineWidth = 4 * s; // the groove between the ventricles
    c.beginPath(); c.moveTo(x + 20 * s, y - 80 * s); c.bezierCurveTo(x + 10 * s, y, x + 30 * s, y + 60 * s, x + 4 * s, y + 146 * s); c.stroke();
    c.restore();
    if (!tiny) outline(c, pts, seed, C.ink, 3.2);
  }

  // ---------- the blue whale, side view, head to +x. local units: length ~1060 ----------
  const WH_TOP = [[505, 2], [488, -22], [430, -48], [330, -66], [200, -76], [60, -78], [-80, -71], [-200, -58], [-245, -54], [-262, -80], [-282, -50], [-350, -36], [-420, -20], [-462, -10]];
  const WH_BOT = [[-462, 10], [-420, 18], [-330, 36], [-190, 60], [-40, 76], [110, 80], [250, 70], [360, 52], [445, 30], [490, 14]];
  function whaleBody(mouth = 0) {
    const bot = WH_BOT.map(([x, y]) => [x, y + (x > 0 && x < 470 ? mouth * 70 * Math.sin(Math.PI * clamp(x / 470)) : 0)]);
    return smooth([...WH_TOP, ...bot], 4);
  }
  // o: t, rot, heartWin (0..1 alpha), pulse, mouth (0..1), ghost, tag (0..1 shown), fin, flip (unused), seed
  function whale(c, x, y, s, o = {}) {
    const { t = 0, rot = 0, heartWin = 0, pulse = 0, mouth = 0, ghost = false, tag = 0, seed = 7, alpha = 1, beatK = 0.5 } = o;
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.globalAlpha *= alpha;
    const sw = Math.sin(t * 2.2) * 0.16; // fluke beat
    // flukes (pivot at the tail stock)
    c.save(); c.translate(-455, 0); c.rotate(sw);
    const FL = smooth([[0, -8], [-40, -26], [-95, -64], [-112, -60], [-80, -20], [-66, 0], [-80, 20], [-112, 60], [-95, 64], [-40, 26], [0, 8]], 4);
    if (ghost) { c.setLineDash([16, 12]); L.pencilStroke(c, [...FL, FL[0]], { color: C.soft, width: 4 / s, seed: seed + 3, passes: 1 }); c.setLineDash([]); }
    else { fillPts(c, FL, C.whaleD); outline(c, FL, seed + 3, C.ink, 3 / s); }
    c.restore();
    const B = whaleBody(mouth);
    if (ghost) {
      c.save(); c.setLineDash([18, 14]); c.strokeStyle = C.soft; c.lineWidth = 5 / s; poly(c, B); c.stroke(); c.restore();
      c.restore(); return;
    }
    fillPts(c, B, C.whale);
    c.save(); poly(c, B); c.clip();
    // belly lighter, back darker
    c.fillStyle = C.whaleD; c.globalAlpha = 0.5; c.beginPath(); c.ellipse(-20, -95, 560, 60, 0.02, 0, TAU); c.fill();
    c.globalAlpha = 1;
    if (mouth > 0.02) { c.fillStyle = '#C9A3A0'; c.beginPath(); c.ellipse(230, 40 + mouth * 40, 240, 30 + mouth * 60, 0.05, 0, TAU); c.fill(); }
    // throat pleats
    c.strokeStyle = C.pleat; c.lineWidth = 3; c.globalAlpha = 0.85;
    for (let i = 0; i < 6; i++) { const yy = 24 + i * 9; c.beginPath(); c.moveTo(470 - i * 12, yy - 8 + mouth * 20 * (i / 5)); c.quadraticCurveTo(260, yy + 30 + mouth * 60 * (i / 5 + 0.3), 30, yy + 38); c.stroke(); }
    // mottles
    c.globalAlpha = 0.5; c.fillStyle = C.whaleL;
    for (let i = 0; i < 70; i++) { const mx = -430 + hash(i + seed) * 880, my = -70 + hash(i * 3.1 + seed) * 110; c.beginPath(); c.ellipse(mx, my, 4 + hash(i * 7.3) * 7, 3 + hash(i * 5.7) * 4, hash(i) * 3, 0, TAU); c.fill(); }
    c.restore();
    // mouth line + eye
    L.pencilStroke(c, [[500, 4], [430, 14 + mouth * 30], [340, 20 + mouth * 50]], { color: C.ink, width: 3.2 / s, seed: seed + 1, passes: 1 });
    const bl = (t * 0.37 + 0.2) % 3.1 < 0.12;
    c.fillStyle = C.ink; c.beginPath(); c.ellipse(360, -2 + mouth * 20, 7, bl ? 1.5 : 7, 0, 0, TAU); c.fill();
    c.fillStyle = '#fff'; if (!bl) { c.beginPath(); c.arc(362, -4 + mouth * 20, 2.2, 0, TAU); c.fill(); }
    // blowhole
    L.pencilStroke(c, [[318, -60], [300, -64]], { color: C.ink, width: 2.5 / s, seed: seed + 9, passes: 1 });
    outline(c, B, seed, C.ink, 3.4 / s);
    // flipper
    const fa = Math.sin(t * 1.7) * 0.1;
    c.save(); c.translate(290, 58 + mouth * 40); c.rotate(0.55 + fa);
    const FP = smooth([[0, -10], [40, -2], [130, 6], [160, 14], [120, 18], [20, 16], [-6, 6]], 4);
    fillPts(c, FP, C.whaleD); outline(c, FP, seed + 5, C.ink, 2.8 / s); c.restore();
    // the tag on its side
    if (tag > 0) {
      c.save(); c.translate(230, -30); c.rotate(0.05); c.globalAlpha *= tag;
      const TG = rrPts(-34, -20, 68, 38, 10); fillPts(c, TG, C.tag); outline(c, TG, seed + 11, C.ink, 2.6 / s);
      c.fillStyle = C.cup; for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(-26 + i * 17, 21, 7, 4, 0, 0, TAU); c.fill(); }
      c.restore();
    }
    // x-ray heart window
    if (heartWin > 0) {
      c.save(); c.globalAlpha *= heartWin;
      c.fillStyle = 'rgba(236,222,216,0.96)'; c.beginPath(); c.arc(215, 30, 52, 0, TAU); c.fill();
      heart(c, 215, 30 - 4, 0.22, { pulse, aorta: false, tiny: true, seed: seed + 13 });
      c.setLineDash([7, 6]); c.strokeStyle = C.red; c.lineWidth = 3 / s; c.beginPath(); c.arc(215, 30, 54, 0, TAU); c.stroke(); c.setLineDash([]);
      c.restore();
    }
    c.restore();
  }
  function whalePt(x, y, s, rot, lx, ly) { const cs = Math.cos(rot), sn = Math.sin(rot); return [x + (lx * cs - ly * sn) * s, y + (lx * sn + ly * cs) * s]; }

  // ---------- ECG ----------
  // beats: x positions (px along the strip). Returns polyline.
  function ecgLine(x0, y0, w_, amp, beats, cw = 34) {
    const xs = new Set(); for (let x = 0; x <= w_; x += 3) xs.add(x);
    beats.forEach((b) => { for (let d = -cw; d <= cw; d += 1.5) { const q = b + d; if (q >= 0 && q <= w_) xs.add(+q.toFixed(2)); } });
    const arr = [...xs].sort((a, b) => a - b);
    const shape = (d) => { d /= cw; return 0.1 * Math.exp(-Math.pow((d + 0.55) / 0.12, 2)) - 0.16 * Math.exp(-Math.pow((d + 0.09) / 0.04, 2)) + 1.0 * Math.exp(-Math.pow(d / 0.045, 2)) - 0.3 * Math.exp(-Math.pow((d - 0.1) / 0.045, 2)) + 0.22 * Math.exp(-Math.pow((d - 0.55) / 0.15, 2)); };
    return arr.map((x) => { let v = 0; for (const b of beats) { const d = x - b; if (Math.abs(d) < cw) v += shape(d); } return [x0 + x, y0 - v * amp]; });
  }
  function stripBand(c, x, y, w_, h) { // rose ECG paper
    c.save(); c.fillStyle = C.strip; c.fillRect(x, y - h / 2, w_, h);
    for (let q = 0; q <= w_; q += 12) { c.fillStyle = C.stripG + ((q / 12) % 5 === 0 ? '0.32)' : '0.13)'); c.fillRect(x + q, y - h / 2, 1.1, h); }
    for (let q = 0; q <= h; q += 12) { c.fillStyle = C.stripG + ((q / 12) % 5 === 0 ? '0.32)' : '0.13)'); c.fillRect(x, y - h / 2 + q, w_, 1.1); }
    c.restore();
  }
  function ecgStrip(c, x, y, w_, h, beats, o = {}) {
    const { prog = 1, color = C.red, seed = 3, cw = 34, band = true, width = 4 } = o;
    if (band) stripBand(c, x, y, w_, h);
    const line = ecgLine(x, y + h * 0.18, w_, h * 0.62, beats, cw);
    L.pencilStroke(c, line, { color, width, seed, passes: 1, wobble: 0.15, progress: prog });
    return line;
  }

  // ---------- dive chart (world units; illustrative shape after the 2019 tag record) ----------
  // minutes -> heart rate (beats per minute) and depth (m)
  function hr(m) {
    if (m < 0.4) return lerp(30, 12, m / 0.4);
    if (m < 2.4) return lerp(12, 5, (m - 0.4) / 2.0);
    if (m < 3.0) return lerp(5, 4, (m - 2.4) / 0.6);
    if (m < 4.6) return 2;
    if (m < 5.0) return lerp(2, 4, (m - 4.6) / 0.4);
    if (m < 6.4) { const u = (m - 5) / 1.4; return 4 + 6 * Math.max(0, Math.sin(u * Math.PI * 2)) * (u < 0.55 ? 1 : 0.6); }
    if (m < 8.4) return lerp(4, 6, (m - 6.4) / 2);
    if (m < 9.1) return lerp(6, 37, (m - 8.4) / 0.7);
    return lerp(37, 30, clamp((m - 9.1) / 1.5));
  }
  function depth(m) {
    if (m < 3) return 184 * ss(m / 3);
    if (m < 6.4) { const u = (m - 3) / 3.4; return 178 + 6 * Math.cos(u * TAU * 1.5) - (m > 5 && m < 6.4 ? 20 * Math.max(0, Math.sin((m - 5) / 1.4 * Math.PI * 2)) : 0); }
    if (m < 8.8) return 178 * (1 - ss((m - 6.4) / 2.4));
    return 0;
  }
  const MAXM = 10.5, CX0 = 120, CPM = 170; // chart x = CX0 + m * CPM
  const cxm = (m) => CX0 + m * CPM;
  const EY = 700, EAMP = 120, DY0 = 1000, DPX = 1.9; // ECG baseline, depth axis
  const dy = (d) => DY0 + d * DPX;
  const BEATM = (() => { const out = []; let acc = 0.2; for (let m = 0; m < MAXM; m += 0.002) { acc += hr(m) * 0.002; if (acc >= 1) { acc -= 1; out.push(m); } } return out; })();
  // draw the chart up to minute mNow
  function diveChart(c, t, mNow, o = {}) {
    const { seed = 21 } = o;
    // ECG band
    stripBand(c, CX0 - 30, EY - 40, cxm(MAXM) - CX0 + 60, 300);
    mono(c, 'HEART', CX0 - 20, EY - 210, 30, C.redD, 1, 'left');
    // depth axis
    L.pencilStroke(c, [[CX0 - 30, DY0], [cxm(MAXM) + 30, DY0]], { color: C.blue, width: 3, seed: seed + 1, passes: 1 });
    c.save(); c.fillStyle = 'rgba(95,127,146,0.10)'; c.fillRect(CX0 - 30, DY0, cxm(MAXM) - CX0 + 60, 184 * DPX + 60); c.restore();
    for (const d of [0, 50, 100, 150]) { mono(c, d + ' m', CX0 - 40, dy(d) + 10, 24, C.soft, 0.9, 'right'); c.save(); c.fillStyle = 'rgba(47,92,134,0.18)'; c.fillRect(CX0 - 30, dy(d), cxm(MAXM) - CX0 + 60, 1.5); c.restore(); }
    mono(c, 'SURFACE', CX0 - 20, DY0 - 16, 24, C.blue, 1, 'left');
    const bx = BEATM.filter((m) => m <= mNow + 0.01).map((m) => cxm(m) - CX0);
    const wNow = Math.max(4, cxm(mNow) - CX0);
    const cw = 26;
    const line = ecgLine(CX0, EY + 40, wNow, EAMP, bx.filter((b) => b < wNow - 4), cw);
    L.pencilStroke(c, line, { color: C.red, width: 4.5, seed, passes: 1, wobble: 0.15 });
    // depth profile
    const dp = []; for (let m = 0; m <= mNow; m += 0.05) dp.push([cxm(m), dy(depth(m))]); dp.push([cxm(mNow), dy(depth(mNow))]);
    if (dp.length > 1) L.pencilStroke(c, dp, { color: C.blue, width: 5, seed: seed + 2, passes: 1 });
    // whale icon riding the curve + the pencil at the ECG head
    const wx = cxm(mNow), wy = dy(depth(mNow)), m2 = Math.min(MAXM, mNow + 0.05);
    const ang = Math.atan2(dy(depth(m2)) - wy, cxm(m2) - wx);
    whale(c, wx, wy, 0.2, { t, rot: ang, seed: 31, tag: 1 });
    pencil(c, cxm(mNow) + 4, EY + 40 - 8, { red: true, lift: 0.1 + 0.08 * Math.sin(t * 9), s: 0.8, ang: 0.9 });
    return { wx, wy };
  }
  function counter(c, val, x, y, o = {}) { // big pinned bpm readout (screen space)
    const { col = C.red, a = 1, label = 'BEATS / MIN', size = 190 } = o;
    plate(c, x - 250, y - size * 0.86, 500, size * 1.25, 0.9 * a);
    serif(c, typeof val === 'string' ? val : String(Math.round(val)), x, y, size, col, a, 'center', 800, 480);
    mono(c, label, x, y + 52, 32, C.ink, a);
  }

  // ---------- small props ----------
  function bubbles(c, t, x, y, n = 12, spread = 120, seed = 1) {
    c.save(); c.strokeStyle = 'rgba(31,42,51,0.55)'; c.fillStyle = 'rgba(240,246,248,0.6)'; c.lineWidth = 2.5;
    for (let i = 0; i < n; i++) { const k = (t * (0.5 + hash(i + seed) * 0.4) + hash(i * 3 + seed)) % 1; const bx = x + (hash(i * 7 + seed) - 0.5) * spread + Math.sin(t * 3 + i) * 10, by = y - k * 420; const r = 5 + hash(i * 11 + seed) * 10;
      c.globalAlpha = 1 - k; c.beginPath(); c.arc(bx, by, r, 0, TAU); c.fill(); c.stroke(); }
    c.restore();
  }
  function waves(c, t, y, col = C.seaD, x0 = -40, x1 = W + 40) {
    const pts = []; for (let x = x0; x <= x1; x += 20) pts.push([x, y + Math.sin(x * 0.02 + t * 2) * 8 + Math.sin(x * 0.045 - t * 1.3) * 4]);
    L.pencilStroke(c, pts, { color: col, width: 4, seed: 5, passes: 1 });
    return pts;
  }
  function sea(c, t, y, deepA = 0.28) { c.save(); const g = c.createLinearGradient(0, y, 0, HH); g.addColorStop(0, `rgba(159,182,194,${deepA})`); g.addColorStop(1, `rgba(61,86,106,${deepA + 0.25})`); c.fillStyle = g; c.fillRect(0, y, W, HH - y); c.restore(); waves(c, t, y); }
  function tagBox(c, x, y, s, o = {}) {
    const { cups = 4, cupK = [1, 1, 1, 1], seed = 41 } = o;
    c.save(); c.translate(x, y); c.scale(s, s);
    const B = rrPts(-170, -95, 340, 190, 34); fillPts(c, B, C.tag);
    c.save(); poly(c, B); c.clip(); c.fillStyle = C.tagD; c.globalAlpha = 0.45; c.fillRect(-170, 40, 340, 60); c.restore();
    outline(c, B, seed, C.ink, 4);
    c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(-120, -70, 150, 18);
    // little antenna + sensor window
    L.pencilStroke(c, [[120, -95], [150, -180]], { color: C.ink, width: 5, seed: seed + 1, passes: 1 });
    c.fillStyle = C.ink; c.beginPath(); c.arc(150, -182, 8, 0, TAU); c.fill();
    c.fillStyle = '#3B4B55'; c.fillRect(-60, -30, 120, 50); c.fillStyle = '#7FA0A8'; c.fillRect(-52, -22, 40, 34);
    for (let i = 0; i < cups; i++) {
      const k = back(cupK[i] || 0); if (k <= 0) continue;
      const cx = -128 + i * 85;
      c.save(); c.translate(cx, 110); c.scale(k, k);
      const CP = [[-34, 10], [34, 10], [20, -14], [-20, -14]]; fillPts(c, CP, C.cup); outline(c, CP, seed + 5 + i, C.ink, 3);
      c.fillStyle = '#6B757B'; c.fillRect(-8, -26, 16, 14); c.restore();
    }
    c.restore();
  }
  function boat(c, x, y, s, t, o = {}) {
    const { pole = 0, poleTo = null, seed = 51 } = o;
    c.save(); c.translate(x, y + Math.sin(t * 2.1) * 6); c.rotate(Math.sin(t * 1.6) * 0.03); c.scale(s, s);
    const H_ = smooth([[-190, -30], [190, -40], [230, -60], [200, 10], [150, 40], [-160, 40], [-200, 10]], 4);
    fillPts(c, H_, '#8A9BA6'); outline(c, H_, seed, C.ink, 3.5);
    c.fillStyle = '#C86A3C'; c.fillRect(-180, -44, 390, 14);
    // two people (simple busts), one holds the pole
    for (const [px, col] of [[-80, '#2F5C86'], [40, '#5E6B73']]) {
      c.fillStyle = col; c.beginPath(); c.moveTo(px - 30, -40); c.quadraticCurveTo(px, -120, px + 30, -40); c.fill();
      c.fillStyle = C.skin; c.beginPath(); c.arc(px, -128, 22, 0, TAU); c.fill(); outline(c, ellPts(px, -128, 22, 22, 16), seed + px, C.ink, 2.5);
      c.fillStyle = '#C86A3C'; c.fillRect(px - 24, -150, 48, 12);
    }
    c.restore();
    if (pole > 0 && poleTo) {
      const sx = x + 40 * s, sy = y - 100 * s; const ex = lerp(sx, poleTo[0], pole), ey = lerp(sy, poleTo[1], pole);
      L.pencilStroke(c, [[sx, sy], [ex, ey]], { color: C.wood, width: 9, seed: seed + 9, passes: 1 });
    }
  }
  function balloon(c, x, y, s, k, t, o = {}) { // k = fullness 0..1
    const r = 60 + 90 * k;
    c.save(); c.translate(x, y); c.scale(s, s);
    const B = smooth([[0, -r * 1.15], [r * 0.9, -r * 0.5], [r, r * 0.2], [r * 0.5, r * 0.85], [0, r], [-r * 0.5, r * 0.85], [-r, r * 0.2], [-r * 0.9, -r * 0.5]], 5);
    fillPts(c, B, '#D9685A'); c.save(); poly(c, B); c.clip(); c.fillStyle = 'rgba(255,255,255,0.3)'; c.beginPath(); c.ellipse(-r * 0.35, -r * 0.45, r * 0.22, r * 0.34, -0.5, 0, TAU); c.fill(); c.restore();
    outline(c, B, 61, C.ink, 3.5);
    c.fillStyle = '#B9483C'; c.beginPath(); c.moveTo(-14, r); c.lineTo(14, r); c.lineTo(8, r + 26); c.lineTo(-8, r + 26); c.fill();
    // air streaming out of the neck
    if (o.air) { c.strokeStyle = 'rgba(31,42,51,0.45)'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { const q = (t * 2 + i / 4) % 1; c.globalAlpha = 1 - q; c.beginPath(); c.moveTo(-10 + i * 7, r + 34 + q * 80); c.quadraticCurveTo(-20 + i * 10 + Math.sin(t * 8 + i) * 10, r + 60 + q * 80, -6 + i * 7, r + 90 + q * 80); c.stroke(); } }
    c.restore();
  }
  function stamp(c, txt, x, y, k, col = C.red, rot = -0.12, size = 92) {
    if (k <= 0) return;
    const z = 1 + 0.7 * (1 - back(seg(k, 0, 1)));
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(z, z); c.globalAlpha *= clamp(k * 3);
    c.font = `800 ${size}px "Newsreader"`; const tw = c.measureText(txt).width;
    c.strokeStyle = col; c.lineWidth = 7; c.strokeRect(-tw / 2 - 26, -size * 0.78, tw + 52, size * 1.08);
    c.fillStyle = col; c.textAlign = 'center'; c.fillText(txt, 0, size * 0.1); c.restore();
  }
  function stopwatch(c, x, y, r, secs, o = {}) {
    const { col = C.red } = o;
    c.save(); c.fillStyle = C.card; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    outline(c, ellPts(x, y, r, r, 40), 71, C.ink, 6);
    c.fillStyle = C.ink; c.fillRect(x - 24, y - r - 46, 48, 30); c.fillRect(x - 10, y - r - 18, 20, 20);
    for (let i = 0; i < 60; i++) { const a = i / 60 * TAU - Math.PI / 2, l = i % 5 === 0 ? 26 : 12; c.strokeStyle = C.ink; c.lineWidth = i % 5 === 0 ? 5 : 2; c.beginPath(); c.moveTo(x + Math.cos(a) * (r - 14), y + Math.sin(a) * (r - 14)); c.lineTo(x + Math.cos(a) * (r - 14 - l), y + Math.sin(a) * (r - 14 - l)); c.stroke(); }
    // swept wedge
    c.fillStyle = 'rgba(176,55,46,0.18)'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r - 20, -Math.PI / 2, -Math.PI / 2 + secs / 60 * TAU); c.closePath(); c.fill();
    const a = -Math.PI / 2 + secs / 60 * TAU; c.strokeStyle = col; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * (r - 40), y + Math.sin(a) * (r - 40)); c.stroke();
    c.fillStyle = C.ink; c.beginPath(); c.arc(x, y, 14, 0, TAU); c.fill();
    c.restore();
  }
  // silhouettes for the size line-up
  function person(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = C.ink; c.beginPath(); c.arc(0, -160, 20, 0, TAU); c.fill(); c.fillRect(-18, -136, 36, 80); c.fillRect(-16, -60, 12, 60); c.fillRect(4, -60, 12, 60); c.fillRect(-30, -132, 10, 66); c.fillRect(20, -132, 10, 66); c.restore(); }
  function elephant(c, x, y, s, t) {
    c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#6F7A80';
    c.beginPath(); c.ellipse(0, -150, 150, 90, 0, 0, TAU); c.fill();
    for (const lx of [-100, -50, 50, 100]) c.fillRect(lx - 20, -100, 40, 100);
    c.beginPath(); c.ellipse(150, -175, 60, 55, 0, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(125, -175, 40, 60, 0.2, 0, TAU); c.fillStyle = '#5E686E'; c.fill(); c.fillStyle = '#6F7A80';
    c.lineWidth = 26; c.strokeStyle = '#6F7A80'; c.lineCap = 'round'; c.beginPath(); c.moveTo(195, -170); c.quadraticCurveTo(230 + Math.sin(t * 2) * 10, -90, 210, -30); c.stroke();
    c.fillStyle = C.ink; c.beginPath(); c.arc(170, -190, 6, 0, TAU); c.fill();
    c.restore();
  }
  // Monterey Bay coastline (schematic), in a 900x900 box at (x,y)
  function coast(c, x, y, s, prog = 1) {
    const pts = [[620, -20], [600, 90], [560, 200], [520, 290], [470, 360], [420, 410], [380, 470], [395, 540], [440, 600], [470, 660], [452, 720], [400, 780], [380, 860], [392, 940]];
    const P2 = pts.map(([px, py]) => [x + px * s, y + py * s]);
    const land = [...P2, [x + 1000 * s, y + 940 * s], [x + 1000 * s, y - 20 * s]];
    c.save(); poly(c, land); c.fillStyle = C.land; c.globalAlpha = 0.85; c.fill(); c.restore();
    L.pencilStroke(c, smooth(P2, 5, false), { color: C.ink, width: 4, seed: 81, passes: 1, progress: prog });
  }

  // ---------- camera ----------
  function cam(c, t, s0, z0, z1, dur, cx = W / 2, cy = HH / 2) {
    const u = clamp((t - s0) / dur), z = lerp(z0, z1, ss(u));
    c.translate(cx + Math.sin(t * 0.7) * 9, cy + Math.cos(t * 0.53) * 7); c.scale(z, z); c.translate(-cx, -cy);
  }
  function shake(c, t, t0, amp = 16) { const k = t - t0; if (k > 0 && k < 0.45) { const d = 1 - k / 0.45; c.translate(Math.sin(k * 90) * amp * d, Math.cos(k * 77) * amp * d); } }
  function punch(c, t, t0, amt = 0.1, cx = W / 2, cy = 960) { const k = t - t0; if (k > 0 && k < 0.6) { const z = 1 + amt * Math.exp(-k * 8) * (k < 0.06 ? k / 0.06 : 1); c.translate(cx, cy); c.scale(z, z); c.translate(-cx, -cy); } }

  // ---------- scene starts ----------
  const PAN = 0.36;
  const T = []; for (let i = 1; i < P.length; i++) T[i] = +(P[i].s - PAN + 0.04).toFixed(3);

  // whale pulse helper: a beat envelope at given times
  const pulseAt = (t, times) => { let v = 0; for (const b of times) { const k = t - b; if (k >= 0 && k < 0.5) v = Math.max(v, Math.exp(-k * 7) * (k < 0.05 ? k / 0.05 : 1)); } return v; };

  // whale 1-minute strip beats (2 spikes) and 'you' strip (70 spikes)
  const SX = 90, SW = 900;
  const WHALE_BEATS = [SW * 0.23, SW * 0.73];
  const YOU_BEATS = Array.from({ length: 70 }, (_, i) => (i + 0.5) / 70 * SW);
  const HOOK_W = { x: 545, y: 800, s: 0.88, rot: 0.2 };

  // 0. HOOK (and the ENDING mirrors it for a seamless loop)
  function sceneHook(c, t, s0, end) {
    const ending = s0 > 1;
    paper(c);
    const tTwo = w(1, 'two');
    c.save(); cam(c, t, s0, 1.0, 1.05, end - s0, W / 2, 900);
    if (!ending) punch(c, t, tTwo - 0.02, 0.07, W / 2, 900);
    const beats = ending ? [s0 + 0.9] : [0.02, tTwo - 0.02];
    whale(c, HOOK_W.x, HOOK_W.y + Math.sin(t * 1.1) * 10, HOOK_W.s, { t, rot: HOOK_W.rot + Math.sin(t * 0.8) * 0.02, heartWin: 1, pulse: pulseAt(t, beats), seed: 7 });
    bubbles(c, t, 900, 620, 8, 90, 3);
    c.restore();
    // strips (screen space, pinned): YOU scrolls live from frame 0, WHALE is one minute with two beats
    const scroll = (t * 46) % (SW / 70);
    const you = YOU_BEATS.map((b) => b + scroll - SW / 70).filter((b) => b > 0 && b < SW);
    ecgStrip(c, SX, 1250, SW, 120, you, { prog: 1, color: C.blue, cw: 11, seed: 4, width: 3 });
    serif(c, 'YOU', SX, 1176, 50, C.blue, 1, 'left', 800);
    if (!ending) mono(c, '~70 / min', SX + SW, 1176, 36, C.blue, 1, 'right');
    const wy = 1440;
    ecgStrip(c, SX, wy, SW, 120, WHALE_BEATS, { prog: 1, color: C.red, cw: 30, seed: 6 });
    serif(c, 'WHALE', SX, wy - 74, 50, C.red, 1, 'left', 800);
    mono(c, ending ? '2 / min' : 'ONE MINUTE', SX + SW, wy - 74, 30, ending ? C.red : C.soft, 1, 'right');
    if (!ending) {
      const r2 = seg(t, tTwo - 0.1, tTwo + 0.35);
      if (r2 > 0) { WHALE_BEATS.forEach((b, i) => L.pencilStroke(c, L.ringPath(SX + b, wy - 30, 62, 11 + i, 1.1), { color: C.red, width: 5, progress: seg(r2, i * 0.4, 0.6 + i * 0.4), seed: 12 + i })); }
      const a = 1 - seg(t, 1.5, 1.8);
      if (a > 0) {
        plate(c, 50, 140, W - 100, 330, 0.9 * a);
        serif(c, '30 SECONDS', W / 2, 275, 150, C.red, a, 'center', 800, 960);
        serif(c, 'BETWEEN BEATS', W / 2, 390, 104, C.ink, a, 'center', 800, 960);
        mono(c, 'BLUE WHALE · RECORD LOW', W / 2, 450, 30, C.soft, a);
      }
      const tq = seg(t, w(1, 'whales') - 0.1, w(1, 'whales') + 0.4);
      if (tq > 0 && a <= 0) { plate(c, 160, 250, 760, 180, 0.85); hand(c, 'a blue whale?', W / 2, 370, { size: 100, color: C.red, progress: tq, align: 'center' }); }
      pencil(c, SX + SW - 40 + Math.sin(t * 3) * 8, 1250 - 60 + Math.cos(t * 2.4) * 8, { lift: 0.45, red: false, s: 0.8, ang: 0.12 });
    } else {
      plate(c, 50, 140, W - 100, 330, 0.92);
      serif(c, 'Count YOURS', W / 2, 272, 130, C.ink, seg(t, s0 + 0.05, s0 + 0.35), 'center', 800, 960);
      serif(c, 'beats in 1 minute?', W / 2, 400, 96, C.red, seg(t, s0 + 0.2, s0 + 0.5), 'center', 800, 960);
      // the empty next cell: your number, still to be written
      const k = back(seg(t, s0 + 0.3, s0 + 0.7));
      if (k > 0) { c.save(); c.translate(SX + SW - 150, 1176 - 18); c.scale(k, k); c.setLineDash([10, 8]); c.strokeStyle = C.blue; c.lineWidth = 4; c.strokeRect(-140, -46, 280, 80); c.setLineDash([]);
        hand(c, '? / min', 0, 14, { size: 56, color: C.blue, progress: seg(t, s0 + 0.7, s0 + 1.3), align: 'center' }); c.restore(); }
      pencil(c, SX + SW - 60 + Math.sin(t * 3) * 10, 1176 + 30 + Math.cos(t * 2.2) * 8, { lift: 0.35 + 0.1 * Math.sin(t * 4), red: false, s: 0.8, ang: 0.12 });
    }
  }

  // 1. "And that slow heart may be why nothing alive gets bigger."
  function sceneBigger(c, t) {
    const s0 = T[2]; paper(c);
    const tB = w(2, 'bigger'), tS = w(2, 'heart');
    c.save(); cam(c, t, s0, 1.08, 1.0, 3.2, W / 2, 1000);
    // ground line / waterline
    L.pencilStroke(c, [[40, 1400], [1040, 1400]], { color: C.soft, width: 3, seed: 91, passes: 1 });
    person(c, 95, 1400, 0.75);
    elephant(c, 240, 1400, 0.5, t);
    whale(c, 690, 1300, 0.66, { t, heartWin: 1, pulse: pulseAt(t, [tS]), seed: 8 });
    // the empty bigger slot
    const kq = seg(t, tB - 0.25, tB + 0.25);
    c.save(); c.globalAlpha = 0.35 + 0.65 * seg(t, s0, s0 + 0.5); whale(c, 540, 860, 0.9, { ghost: true, seed: 9 }); c.restore();
    c.restore();
    mono(c, "WORLD'S LARGEST ANIMAL", W / 2, 1490, 40, C.ink, 1);
    plate(c, 330, 640, 420, 240, 0.0);
    if (kq > 0) { const z = back(kq); c.save(); c.translate(540, 860); c.scale(z, z); serif(c, '?', 0, 90, 300, C.red, 1); c.restore(); }
    hand(c, 'nothing bigger. why?', W / 2, 520, { size: 86, color: C.blue, progress: seg(t, w(2, 'why') - 0.2, tB + 0.3), align: 'center' });
    pencil(c, 860 + Math.sin(t * 3) * 10, 520, { lift: 0.3 + 0.1 * Math.sin(t * 4), s: 0.85 });
  }

  // 2. "It's the biggest heart on Earth, about four hundred pounds."
  function sceneWeight(c, t) {
    const s0 = T[3]; paper(c);
    const tF = w(3, 'four'), tH = w(3, 'hundred'), tBig = w(3, 'biggest');
    const val = 400 * eo(seg(t, tF - 0.6, tH + 0.05));
    c.save(); cam(c, t, s0, 1.0, 1.06, 3.2, W / 2, 900);
    // platform scale
    const sx = 540, sy = 1060;
    fillPts(c, rrPts(sx - 330, sy - 20, 660, 60, 14), '#8E9AA2'); outline(c, rrPts(sx - 330, sy - 20, 660, 60, 14), 101, C.ink, 4);
    c.fillStyle = '#6F7C85'; c.fillRect(sx - 40, sy + 40, 80, 80);
    const dx = sx, dyy = sy + 240, dr = 150;
    c.fillStyle = C.card; c.beginPath(); c.arc(dx, dyy, dr, 0, TAU); c.fill(); outline(c, ellPts(dx, dyy, dr, dr, 40), 102, C.ink, 5);
    for (let i = 0; i <= 8; i++) { const a = Math.PI * 0.8 + i / 8 * Math.PI * 1.4; c.strokeStyle = C.ink; c.lineWidth = 4; c.beginPath(); c.moveTo(dx + Math.cos(a) * 120, dyy + Math.sin(a) * 120); c.lineTo(dx + Math.cos(a) * 140, dyy + Math.sin(a) * 140); c.stroke(); if (i % 2 === 0) mono(c, String(i * 50), dx + Math.cos(a) * 92, dyy + Math.sin(a) * 92 + 9, 24, C.ink); }
    const na = Math.PI * 0.8 + (val / 400) * Math.PI * 1.4 + Math.sin(t * 20) * 0.01 * seg(t, tF, tH);
    c.strokeStyle = C.red; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(dx, dyy); c.lineTo(dx + Math.cos(na) * 125, dyy + Math.sin(na) * 125); c.stroke();
    c.fillStyle = C.ink; c.beginPath(); c.arc(dx, dyy, 12, 0, TAU); c.fill();
    // the heart sits on the scale
    heart(c, sx + 20, sy - 250, 1.35, { pulse: 0.4 + 0.4 * Math.sin(t * 2.2), seed: 103 });
    c.restore();
    // readout
    plate(c, 190, 150, 700, 250, 0.9);
    serif(c, t < tF - 0.6 ? '? LB' : '≈ ' + Math.round(val) + ' LB', W / 2, 310, 150, C.red, 1, 'center', 800, 680);
    mono(c, '(about 180 kg)', W / 2, 376, 40, C.soft, seg(t, tH, tH + 0.3));
    // your heart, tiny, beside it
    const ky = seg(t, s0 + 0.2, s0 + 0.6);
    if (ky > 0) { heart(c, 910, 980, 0.2, { pulse: 0.5 + 0.5 * Math.sin(t * 7), aorta: false, seed: 104 }); hand(c, 'yours: 7-15 oz', 890, 900, { size: 46, color: C.blue, progress: ky, align: 'center' }); }
    const kb = seg(t, tBig - 0.1, tBig + 0.5);
    if (kb > 0) { plate(c, 90, 430, 900, 90, 0.85); hand(c, 'biggest heart on Earth', W / 2, 500, { size: 70, color: C.ink, progress: kb, align: 'center' }); }
  }

  // 3. "In 2019, scientists finally clocked one."
  function sceneMap(c, t) {
    const s0 = T[4]; paper(c);
    const t19 = w(4, '2018'), tSc = w(4, 'scientists'), tCl = w(4, 'clocked');
    c.save(); cam(c, t, s0, 1.0, 1.12, 3.9, 700, 1000);
    c.save(); c.fillStyle = 'rgba(159,182,194,0.35)'; c.fillRect(0, 380, W, 1250); c.restore();
    coast(c, -20, 420, 1.15, 1);
    mono(c, 'CALIFORNIA', 860, 700, 34, C.ink, 1);
    mono(c, 'PACIFIC OCEAN', 260, 1400, 34, C.blueD, 1);
    // pin in the bay
    const px = 440, py = 1000, kp = back(seg(t, s0 + 0.1, s0 + 0.45));
    c.save(); c.translate(px, py); c.scale(kp, kp); c.fillStyle = C.red; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-30, -40, -30, -80, 0, -80); c.bezierCurveTo(30, -80, 30, -40, 0, 0); c.fill(); c.fillStyle = C.card; c.beginPath(); c.arc(0, -56, 11, 0, TAU); c.fill(); c.restore();
    hand(c, 'Monterey Bay', px + 40, py + 60, { size: 60, color: C.red, progress: seg(t, s0 + 0.3, s0 + 1.0), align: 'left' });
    // boat + whale in the bay
    const kb = seg(t, tSc - 0.2, tSc + 0.2);
    if (kb > 0) { c.save(); c.globalAlpha = kb; boat(c, 250, 1170, 0.5, t); c.restore(); whale(c, 360, 1290, 0.3, { t, seed: 17, alpha: kb }); }
    c.restore();
    // 2019 written large
    const k9 = seg(t, t19 - 0.1, t19 + 0.35);
    plate(c, 250, 170, 580, 230, 0.9 * (k9 > 0 ? 1 : 0));
    if (k9 > 0) serif(c, '2018', W / 2, 350, 210, C.ink, k9, 'center', 800);
    const kc = seg(t, tCl - 0.15, tCl + 0.5);
    if (kc > 0) { plate(c, 110, 430, 860, 190, 0.88); hand(c, 'first heartbeat record', W / 2, 500, { size: 62, color: C.blue, progress: kc, align: 'center' }); hand(c, 'of a wild blue whale', W / 2, 580, { size: 62, color: C.blue, progress: seg(t, tCl + 0.2, tCl + 0.8), align: 'center' }); }
    pencil(c, 880 + Math.sin(t * 2.6) * 12, 440 + Math.cos(t * 2) * 10, { lift: 0.35, s: 0.85 });
  }

  // 4. "A sensor the size of a lunchbox. Four suction cups. A twenty-foot pole."
  function sceneKit(c, t) {
    const s0 = T[5]; paper(c);
    const tL = w(5, 'lunchbox'), tF = w(5, 'four'), tC = w(5, 'cups'), tP = w(5, 'twentyfoot');
    const cupK = [0, 1, 2, 3].map((i) => seg(t, tF - 0.1 + i * 0.17, tF + 0.1 + i * 0.17));
    // camera: wide on the tag, punch on cups, pull back for the pole
    c.save();
    const zz = t < tP - 0.2 ? lerp(1.0, 1.12, ss(seg(t, s0, tP - 0.2))) : lerp(1.12, 0.92, eio(seg(t, tP - 0.2, tP + 0.4)));
    c.translate(540, 900); c.scale(zz, zz); c.translate(-540, -900 + Math.sin(t * 0.7) * 8);
    punch(c, t, tL - 0.03, 0.08, 540, 900);
    punch(c, t, tC - 0.03, 0.06, 540, 1000);
    tagBox(c, 540, 820 + Math.sin(t * 2) * 6, 1.85, { cupK });
    for (let i = 0; i < 4; i++) if (cupK[i] > 0) serif(c, String(i + 1), 540 + (-128 + i * 85) * 1.85, 820 + 190 * 1.85 + 30, 70, C.red, cupK[i]);
    // pole with a ruler
    const kp = seg(t, tP - 0.25, tP + 0.35);
    if (kp > 0) {
      const y = 1390, x0 = 90, x1 = lerp(x0, 1000, eo(kp));
      L.pencilStroke(c, [[x0, y], [x1, y]], { color: C.wood, width: 16, seed: 111, passes: 1 });
      L.pencilStroke(c, [[x0, y + 50], [x1, y + 50]], { color: C.ink, width: 3, seed: 112, passes: 1 });
      for (let i = 0; i <= 20; i++) { const xx = lerp(x0, 1000, i / 20); if (xx > x1) break; c.fillStyle = C.ink; c.fillRect(xx - 1.5, y + 40, 3, i % 5 === 0 ? 30 : 16); }
      person(c, 150, y - 12, 0.9);
    }
    c.restore();
    plate(c, 120, 160, 840, 180, 0.9);
    const kl = seg(t, tL - 0.2, tL + 0.4);
    if (kp <= 0) { if (kl > 0) hand(c, 'lunchbox-sized', W / 2, 280, { size: 96, color: C.blue, progress: kl, align: 'center' }); }
    else serif(c, '20 FT POLE', W / 2, 290, 130, C.ink, seg(t, tP - 0.1, tP + 0.2), 'center', 800);
    if (cupK[0] > 0 && kp <= 0) mono(c, 'SUCTION CUPS: ' + cupK.filter((k) => k > 0.5).length, W / 2, 400, 40, C.red, 1);
    pencil(c, 900 + Math.sin(t * 3) * 10, 560, { lift: 0.3, s: 0.85 });
  }

  // 5. "First try."
  function sceneFirstTry(c, t) {
    const s0 = T[6]; paper(c);
    const tT = w(6, 'try'), tF = w(6, 'first');
    c.save(); cam(c, t, s0, 1.0, 1.08, 1.2, 600, 1000); shake(c, t, tT - 0.05, 10);
    sea(c, t, 980, 0.3);
    whale(c, 640, 1040, 0.95, { t, seed: 7, tag: seg(t, tF + 0.15, tF + 0.2) });
    c.save(); c.globalAlpha = 0.35; c.fillStyle = C.seaD; c.fillRect(0, 1040, W, 880); c.restore();
    waves(c, t, 1045, C.blue);
    const tip = whalePt(640, 1040, 0.95, 0, 230, -50);
    boat(c, 140, 1000, 0.6, t, { pole: seg(t, s0, tF + 0.15), poleTo: tip });
    c.restore();
    stamp(c, '1ST TRY ✓', W / 2, 420, seg(t, tT - 0.08, tT + 0.25), C.blue, -0.1, 120);
  }

  // 6. "Then the whale dove."
  function sceneDive(c, t) {
    const s0 = T[7]; paper(c);
    const tD = w(7, 'dove'), u = seg(t, tD - 0.4, T[8] + 0.2);
    c.save(); cam(c, t, s0, 1.0, 1.1, 1.3, 540, 1000);
    sea(c, t, 700, 0.3 + 0.2 * u);
    const x = lerp(560, 640, u), y = lerp(780, 1200, eio(u)), r = lerp(0.05, 0.75, eio(u));
    whale(c, x, y, 0.82, { t: t * 1.5, rot: r, seed: 7, tag: 1 });
    bubbles(c, t, x - 160, y - 40, 14, 160, 9);
    if (u > 0.05) { // splash ring where it went under
      const k = seg(t, tD - 0.3, tD + 0.6);
      c.save(); c.strokeStyle = C.seaD; c.lineWidth = 4; c.globalAlpha = 1 - k; c.beginPath(); c.ellipse(420, 705, 80 + 200 * k, 16 + 30 * k, 0, 0, TAU); c.stroke(); c.restore();
    }
    c.restore();
    mono(c, 'THE TAG RIDES ALONG', W / 2, 420, 40, C.tagD, seg(t, s0 + 0.2, s0 + 0.5));
  }

  // dive chart camera: keep the pencil head at ~62% of width
  function chartCam(c, t, mNow, z = 1.0, cy = 1000) { const hx = cxm(mNow); const tx = Math.max(0, hx - W * 0.62 / z); c.translate(540, cy); c.scale(z, z); c.translate(-540, -cy); c.translate(-tx + (540 - 540 / z) * 0, 0); }
  function chartFrame(c, t, mNow, o = {}) {
    const { z = 1.0, cy = 1000, extra = null } = o;
    paper(c);
    c.save(); c.translate(Math.sin(t * 0.7) * 6, Math.cos(t * 0.5) * 5);
    const hx = cxm(mNow), tx = Math.max(0, hx - 0.62 * W);
    c.translate(540, cy); c.scale(z, z); c.translate(-540, -cy); c.translate(-tx, 0);
    const r = diveChart(c, t, mNow);
    if (extra) extra(c, r, tx);
    c.restore();
    mono(c, 'ILLUSTRATION · SHAPE FROM THE 2019 TAG DATA', W / 2, 1545, 24, C.soft, 0.9);
    return tx;
  }

  // 7. "Down deep, its heart slowed to four to eight beats a minute."
  function sceneSlow(c, t) {
    const s0 = T[8], s1 = T[9];
    const tF = w(8, 'four'), tE = w(8, 'eight');
    const m = lerp(0.2, 3.0, ss(seg(t, s0, s1 - 0.2)));
    chartFrame(c, t, m, { extra: (c2) => {
      const kb = seg(t, tF - 0.1, tE + 0.2);
      if (kb > 0) { c2.save(); c2.globalAlpha = 0.9 * kb; c2.fillStyle = 'rgba(176,55,46,0.12)'; c2.fillRect(cxm(0.8), EY - 180, cxm(3.0) - cxm(0.8), 330); c2.restore(); }
    } });
    const shown = t < tF - 0.05 ? '↓' : (t < tE - 0.05 ? '4' : '4 – 8');
    counter(c, typeof shown === 'number' ? shown : shown, W / 2, 330, { size: 170 });
    hand(c, 'down deep', 860, 470, { size: 50, color: C.blue, progress: seg(t, s0 + 0.2, s0 + 0.7), align: 'center' });
  }

  // 8. "Sometimes just two. One beat every thirty seconds."  (the peak: hard cut + silence before)
  function sceneTwo(c, t) {
    const s0 = T[9], tT = w(9, 'two'), tTh = w(9, 'thirty');
    const m = lerp(3.2, 4.45, seg(t, s0, tT + 0.4));
    paper(c);
    c.save(); cam(c, t, s0, 1.0, 1.07, 3.4, 540, 900); punch(c, t, tT - 0.03, 0.12, 540, 760); shake(c, t, tT - 0.03, 12);
    // zoomed strip of the record low: one minute shown across the frame
    const x0 = 60, ww = 960, y = 760;
    stripBand(c, x0, y, ww, 380);
    const mStart = 3.3, span = 1.0; // minutes across the strip
    const vis = BEATM.filter((b) => b >= mStart && b <= Math.min(m, mStart + span)).map((b) => (b - mStart) / span * ww);
    const wNow = clamp((m - mStart) / span) * ww;
    const line = ecgLine(x0, y + 60, Math.max(4, wNow), 230, vis.filter((b) => b < wNow - 4), 70);
    L.pencilStroke(c, line, { color: C.red, width: 6, seed: 121, passes: 1, wobble: 0.12 });
    pencil(c, x0 + wNow + 4, y + 52, { red: true, lift: 0.05 + 0.04 * Math.sin(t * 6), s: 0.9, ang: 0.9 });
    // 30 s bracket between the two spikes
    const kb = seg(t, tTh - 0.2, tTh + 0.35);
    if (kb > 0 && vis.length >= 2) {
      const a = x0 + vis[0], b = x0 + lerp(vis[0], vis[1], eo(kb));
      L.pencilStroke(c, [[a, y + 250], [a, y + 280], [b, y + 280], [b, y + 250]], { color: C.ink, width: 4, seed: 122, passes: 1 });
      serif(c, '30 s', (a + x0 + vis[1]) / 2, y + 360, 90, C.ink, kb);
    }
    c.save(); const g = c.createLinearGradient(0, 1080, 0, 1560); g.addColorStop(0, 'rgba(95,127,146,0.15)'); g.addColorStop(1, 'rgba(61,86,106,0.45)'); c.fillStyle = g; c.fillRect(0, 1080, W, 480); c.restore();
    whale(c, 520 + Math.sin(t * 0.9) * 30, 1300 + Math.sin(t * 1.3) * 18, 0.62, { t: t * 0.6, rot: 0.04, heartWin: 1, pulse: pulseAt(t, [tT - 0.02]), seed: 7, tag: 1 });
    mono(c, 'DEEP DIVE', 880, 1130, 30, C.card, 1);
    c.restore();
    mono(c, 'ONE MINUTE · RECORD LOW', W / 2, 520, 34, C.soft, 1);
    const k2 = seg(t, tT - 0.05, tT + 0.15);
    counter(c, k2 > 0 ? '2' : '?', W / 2, 330, { size: 210, col: C.red });
    if (k2 > 0) stamp(c, 'RECORD', 860, 200, k2, C.red, 0.12, 54);
  }

  // 9 + 10. heart with the aortic arch; "So how does the blood keep moving?" then the stretchy-artery answer
  const FLOW = (() => { // a path along the arch and down the aorta (heart scene coords)
    const hx = 600, hy = 1060, s = 2.1, pts = [];
    for (let i = 0; i <= 40; i++) { const u = i / 40; // bezier along the arch
      const bx = (1 - u) ** 3 * (hx + 10 * s) + 3 * (1 - u) ** 2 * u * (hx + 10 * s) + 3 * (1 - u) * u * u * (hx - 150 * s) + u ** 3 * (hx - 150 * s);
      const by = (1 - u) ** 3 * (hy - 60 * s) + 3 * (1 - u) ** 2 * u * (hy - 190 * s) + 3 * (1 - u) * u * u * (hy - 200 * s) + u ** 3 * (hy - 80 * s);
      pts.push([bx, by]); }
    for (let i = 1; i <= 12; i++) pts.push([hx - 150 * s, hy - 80 * s + i * 20]);
    return { pts, hx, hy, s };
  })();
  function flowAt(u) { const n = FLOW.pts.length - 1, f = clamp(u) * n, i = Math.min(n - 1, Math.floor(f)), k = f - i; return [lerp(FLOW.pts[i][0], FLOW.pts[i + 1][0], k), lerp(FLOW.pts[i][1], FLOW.pts[i + 1][1], k)]; }
  function heartRig(c, t, o = {}) {
    const { beats = [], squeeze = false, flowSpeed = 0 } = o;
    const p = pulseAt(t, beats);
    // arch swell: on a beat it fills, then (if squeeze) it slowly empties; without squeeze it just snaps back
    let arch = 0; for (const b of beats) { const k = t - b; if (k >= 0) arch = Math.max(arch, squeeze ? Math.exp(-k * 0.5) * (k < 0.15 ? k / 0.15 : 1) : Math.exp(-k * 6)); }
    heart(c, FLOW.hx, FLOW.hy, FLOW.s, { pulse: p, arch, seed: 131 });
    // blood dots moving through
    const phase = o.phase || 0;
    c.save(); c.fillStyle = C.blood;
    for (let i = 0; i < 14; i++) { const u = ((i / 14) + phase) % 1; const [x, y] = flowAt(u); c.beginPath(); c.arc(x, y, 13, 0, TAU); c.fill(); }
    c.restore();
    return arch;
  }
  // flow phase integral: moves fast after each beat; with squeeze keeps a slow steady drift
  function flowPhase(t, t0, beats, squeeze) { let ph = 0; const dt = 1 / 60; for (let x = t0; x < t; x += dt) { let v = squeeze ? 0.06 : 0; for (const b of beats) { const k = x - b; if (k >= 0 && k < 0.6) v += 0.5 * Math.exp(-k * 5); } ph += v * dt; } return ph; }
  function sceneHow(c, t) {
    const s0 = T[10], tB = w(10, 'blood'), tM = w(10, 'moving');
    paper(c);
    c.save(); cam(c, t, s0, 1.0, 1.1, 3.2, 540, 1000);
    const beats = [s0 + 0.05];
    heartRig(c, t, { beats, phase: flowPhase(t, s0, beats, false) });
    c.restore();
    const kq = seg(t, tM - 0.25, tM + 0.2);
    if (kq > 0) { const z = back(kq); c.save(); c.translate(860, 760); c.scale(z, z); serif(c, '?', 0, 80, 280, C.red, 1); c.restore(); }
    plate(c, 120, 170, 840, 200, 0.9);
    hand(c, 'between beats:', W / 2, 250, { size: 72, color: C.ink, progress: seg(t, s0 + 0.1, s0 + 0.7), align: 'center' });
    hand(c, 'blood stops?', W / 2, 340, { size: 72, color: C.red, progress: seg(t, tB - 0.1, tB + 0.4), align: 'center' });
  }
  function sceneArtery(c, t) {
    const s0 = T[11], s1 = T[12];
    const tSt = w(11, 'stretchy'), tSq = w(11, 'squeezes'), tBa = w(11, 'balloon'), tG = w(11, 'go');
    paper(c);
    const beats = [s0 - 2.0, tSt - 0.05];
    // three camera setups: wide -> close on the arch at 'squeezes' -> on the balloon
    const z = t < tSq - 0.15 ? 1.0 : (t < tBa - 0.2 ? 1.5 : 1.15);
    const fx = t < tSq - 0.15 ? 540 : (t < tBa - 0.2 ? 420 : 640), fy = t < tSq - 0.15 ? 960 : (t < tBa - 0.2 ? 720 : 900);
    const k0 = seg(t, tSq - 0.15, tSq + 0.15), k1 = seg(t, tBa - 0.2, tBa + 0.1);
    c.save();
    const Z = t < tBa - 0.2 ? lerp(1.0, 1.22, eio(k0)) : lerp(1.22, 1.1, eio(k1));
    const FX = t < tBa - 0.2 ? lerp(540, 470, eio(k0)) : lerp(470, 640, eio(k1)), FY = t < tBa - 0.2 ? lerp(960, 900, eio(k0)) : lerp(900, 960, eio(k1));
    c.translate(540 + Math.sin(t * 0.7) * 6, 960); c.scale(Z, Z); c.translate(-FX, -FY);
    const arch = heartRig(c, t, { beats, squeeze: true, phase: flowPhase(t, s0 - 2, beats, true) });
    // balloon on the right, fullness = arch swell
    balloon(c, 900, 1290, 1.05, arch, t, { air: arch > 0.15 });
    // labels inside the camera
    const kl = seg(t, tSt - 0.1, tSt + 0.5);
    if (kl > 0) { hand(c, 'stretchy artery', 330, 470, { size: 56, color: C.blue, progress: kl, align: 'center' }); L.pencilStroke(c, [[300, 460], [340, 560], [400, 620]], { color: C.blue, width: 3, seed: 141, progress: kl, passes: 1 }); }
    if (t > tSq - 0.1) { const ka = seg(t, tSq - 0.1, tSq + 0.3); hand(c, 'squeeze...', 560, 560, { size: 52, color: C.red, progress: ka, align: 'left' }); }
    if (t > tBa - 0.2) { plate(c, 760, 1050, 290, 70, 0.85); } if (t > tBa - 0.2) hand(c, 'like a balloon', 905, 1105, { size: 44, color: C.blue, progress: seg(t, tBa - 0.2, tBa + 0.3), align: 'center' });
    c.restore();
    plate(c, 160, 150, 760, 110, 0.88);
    hand(c, 'scientists think', W / 2, 230, { size: 70, color: C.blue, progress: seg(t, s0 + 0.1, s0 + 0.7), align: 'center' });
    mono(c, 'THE AORTIC ARCH', W / 2, 310, 30, C.soft, seg(t, tSt, tSt + 0.3));
  }

  // 11. "When it lunged for krill, the heart sped up."
  function sceneLunge(c, t) {
    const s0 = T[12], tL = w(12, 'lunged'), tK = w(12, 'krill'), tS = w(12, 'sped');
    paper(c);
    c.save(); cam(c, t, s0, 1.08, 1.0, 2.2, 540, 900); punch(c, t, tL - 0.03, 0.1, 540, 800);
    c.save(); c.fillStyle = 'rgba(95,127,146,0.22)'; c.fillRect(0, 0, W, 1400); c.restore();
    const gulp = eo(seg(t, tL - 0.1, tL + 0.5));
    // krill cloud drawn first at the mouth
    c.save(); c.fillStyle = C.krill;
    for (let i = 0; i < 90; i++) { const a = hash(i) * TAU, r = 30 + hash(i * 2.3) * 170; const kx = 930 + Math.cos(a) * r * 0.8 + Math.sin(t * 3 + i) * 6 - gulp * 230 * (0.5 + hash(i * 5.1)), ky = 760 + Math.sin(a) * r * 0.8 + Math.cos(t * 2.6 + i) * 6;
      if (kx < 800 + 40 * gulp && gulp > 0.3) continue;
      c.save(); c.translate(kx, ky); c.rotate(a); c.beginPath(); c.ellipse(0, 0, 11, 4, 0, 0, TAU); c.fill(); c.restore(); }
    c.restore();
    whale(c, 330 + gulp * 60, 830, 0.86, { t, rot: -0.1, mouth: gulp, seed: 7, tag: 1 });
    c.restore();
    mono(c, 'KRILL', 900, 560, 36, C.redD, seg(t, tK - 0.1, tK + 0.2));
    // mini live strip + counter
    const x0 = 90, ww = 900, y = 1310;
    const sped = seg(t, tS - 0.15, tS + 0.1);
    const bs = []; let bt = s0 - 3; while (bt < t) { bs.push(bt); bt += t > tS - 0.15 ? 0.32 : 0.8; }
    const span = 3.0, vis = bs.filter((b) => b > t - span).map((b) => (b - (t - span)) / span * ww);
    ecgStrip(c, x0, y, ww, 140, vis.filter((b) => b < ww - 6), { prog: 1, color: C.red, cw: 30, seed: 151 });
    counter(c, sped > 0 ? '×2.5' : '×1', W / 2, 290, { size: 160, label: 'HEART RATE' });
  }

  // 12. "And back at the surface, it raced to thirty-seven."
  function sceneSurface(c, t) {
    const s0 = T[13], s1 = T[14], tR = w(13, 'raced'), t37 = w(13, 'thirtyseven');
    const m = lerp(8.3, 9.15, ss(seg(t, s0, t37 + 0.1)));
    chartFrame(c, t, m, { extra: (c2, r) => {
      if (m > 8.75) { // spout at the surface
        const k = (t * 1.3) % 1; c2.save(); c2.strokeStyle = C.blue; c2.lineWidth = 4; c2.globalAlpha = 1 - k;
        for (let i = -2; i <= 2; i++) { c2.beginPath(); c2.moveTo(r.wx + 50, r.wy - 20); c2.quadraticCurveTo(r.wx + 50 + i * 20, r.wy - 100 - k * 60, r.wx + 50 + i * 40, r.wy - 60 - k * 80); c2.stroke(); }
        c2.restore(); }
    } });
    const v = t >= t37 ? 37 : Math.min(36, Math.round(hr(m)));
    counter(c, v, W / 2, 330, { size: 180, col: t >= t37 ? C.red : C.ink });
    if (t >= t37) stamp(c, 'PEAK', 860, 200, seg(t, t37, t37 + 0.25), C.red, 0.12, 56);
    hand(c, 'back up top', 190, 470, { size: 50, color: C.blue, progress: seg(t, s0 + 0.2, s0 + 0.7), align: 'center' });
  }

  // 13. "Scientists think that's near its limit."
  function sceneLimit(c, t) {
    const s0 = T[14], tN = w(14, 'near'), tL = w(14, 'limit');
    paper(c);
    c.save(); cam(c, t, s0, 1.0, 1.06, 2.8, 540, 1000);
    const base = 1380, top = 520, px = (v) => base - (v / 40) * (base - top);
    L.pencilStroke(c, [[130, base], [950, base]], { color: C.ink, width: 4, seed: 161, passes: 1 });
    L.pencilStroke(c, [[130, base], [130, top - 40]], { color: C.ink, width: 4, seed: 162, passes: 1 });
    for (const v of [0, 10, 20, 30, 40]) { mono(c, String(v), 110, px(v) + 10, 28, C.soft, 1, 'right'); }
    // bars
    const k1 = eo(seg(t, s0, s0 + 0.4)), k2 = eo(seg(t, s0 + 0.2, s0 + 0.9));
    const bar = (x, v, k, col, lbl, seed) => { const y = px(v * k); const B = [[x - 110, base], [x + 110, base], [x + 110, y], [x - 110, y]]; fillPts(c, B, col); outline(c, B, seed, C.ink, 3.5); serif(c, String(Math.round(v * k)), x, y - 20, 90, col, 1); mono(c, lbl, x, base + 50, 32, C.ink, 1); };
    bar(360, 2, k1, C.blue, 'DEEP', 163);
    bar(720, 37, k2, C.red, 'SURFACE', 164);
    // dashed limit line
    const kl = seg(t, tN - 0.2, tL + 0.2);
    if (kl > 0) { c.save(); c.setLineDash([22, 16]); c.strokeStyle = C.red; c.lineWidth = 6; c.beginPath(); c.moveTo(150, px(38.5)); c.lineTo(lerp(150, 960, eo(kl)), px(38.5)); c.stroke(); c.restore(); }
    c.restore();
    mono(c, 'BEATS / MIN', W / 2, 330, 40, C.ink, 1);
    hand(c, 'near its limit?', 540, 440, { size: 84, color: C.red, progress: seg(t, tL - 0.3, tL + 0.4), align: 'center' });
    hand(c, 'scientists think', 540, 250, { size: 60, color: C.blue, progress: seg(t, s0 + 0.05, s0 + 0.6), align: 'center' });
    // the pencil trembles at the top of the tall bar
    const tr = t > tL ? Math.sin(t * 60) * 5 : 0;
    pencil(c, 830 + tr, 560 + Math.cos(t * 50) * (t > tL ? 4 : 0), { red: true, lift: 0.2, s: 0.85 });
  }

  // 14. "So a bigger whale's heart might just not keep up."
  function sceneBigger2(c, t) {
    const s0 = T[15], tB = w(15, 'bigger'), tH = w(15, 'heart'), tN = w(15, 'not');
    paper(c);
    c.save(); cam(c, t, s0 - 0.6, 1.0, 1.08, 3.6, 540, 900); shake(c, t, tN - 0.03, 12);
    whale(c, 600 + Math.sin(t * 0.8) * 14, 740 + Math.sin(t * 1.1) * 12, 1.02, { ghost: true, seed: 9 });
    whale(c, 540 + Math.sin(t * 1.2) * 16, 800 + Math.sin(t * 1.5) * 14, 0.66, { t, heartWin: 1, pulse: pulseAt(t, [s0 + 0.3, tH]), seed: 8 });
    c.restore();
    const kb = seg(t, tB - 0.15, tB + 0.3);
    if (kb > 0) { plate(c, 300, 320, 480, 120, 0.85); hand(c, 'bigger?', W / 2, 410, { size: 96, color: C.soft, progress: kb, align: 'center' }); }
    // needed vs possible bars
    const base = 1470, lim = 1170;
    c.save(); c.setLineDash([20, 14]); c.strokeStyle = C.red; c.lineWidth = 6; c.beginPath(); c.moveTo(110, lim); c.lineTo(970, lim); c.stroke(); c.restore();
    mono(c, 'LIMIT?', 980, lim - 14, 30, C.red, 1, 'right');
    const kh = eo(seg(t, tH - 0.2, tN + 0.1)), yN = lerp(base, lim - 160, kh);
    const B = [[620, base], [860, base], [860, yN], [620, yN]]; fillPts(c, B, 'rgba(176,55,46,0.35)'); c.save(); c.setLineDash([12, 10]); outline(c, B, 171, C.red, 4); c.restore();
    mono(c, 'NEEDED', 740, base + 44, 30, C.red, 1);
    const B2 = [[220, base], [460, base], [460, lim], [220, lim]]; fillPts(c, B2, C.red); outline(c, B2, 172, C.ink, 3.5);
    mono(c, 'POSSIBLE', 340, base + 44, 30, C.ink, 1);
    const kx = seg(t, tN - 0.08, tN + 0.2);
    if (kx > 0) { L.pencilStroke(c, [[640, yN - 30], [840, yN + 150]], { color: C.red, width: 12, seed: 173, progress: kx, passes: 1 }); L.pencilStroke(c, [[840, yN - 30], [640, yN + 150]], { color: C.red, width: 12, seed: 174, progress: seg(kx, 0.4, 1), passes: 1 }); }
  }

  // 15. "Thirty seconds between beats."
  function sceneThirty(c, t) {
    const s0 = T[16], tTh = w(16, 'thirty'), tBe = w(16, 'beats');
    paper(c);
    c.save(); cam(c, t, s0, 1.04, 1.0, 2.0, 540, 900);
    const secs = 30 * eio(seg(t, tTh - 0.1, tBe + 0.2));
    stopwatch(c, 540, 820, 330, secs);
    serif(c, Math.round(secs) + ' s', 540, 900, 150, C.red, 1);
    c.restore();
    ecgStrip(c, 90, 1350, 900, 130, [60, 840], { prog: 1, color: C.red, cw: 34, seed: 181 });
    mono(c, 'ONE BEAT ................ NEXT BEAT', W / 2, 1270, 30, C.soft, 1);
  }

  const SCENES = [
    [0, (c, t) => sceneHook(c, t, 0, T[2])],
    [T[2], sceneBigger], [T[3], sceneWeight], [T[4], sceneMap], [T[5], sceneKit], [T[6], sceneFirstTry], [T[7], sceneDive],
    [T[8], sceneSlow], [T[9], sceneTwo], [T[10], sceneHow], [T[11], sceneArtery], [T[12], sceneLunge], [T[13], sceneSurface],
    [T[14], sceneLimit], [T[15], sceneBigger2], [T[16], sceneThirty],
    [T[17], (c, t) => sceneHook(c, t, T[17], DURATION)],
  ];
  // transitions into scene i (DIRS[i-1]): pans across the one sheet; hard cuts on the record low, the arch answer and the lunge
  const DIRS = [[1, 0], [0, 1], [1, 0], [0, 1], [1, 0], [1, 0], [0, 1], [0, 0], [1, 0], [0, 0], [0, 0], [0, -1], [1, 0], [0, 1], [1, 0], [1, 0]];

  // ---------- captions: hand-set word groups per phrase ----------
  const GROUPS = [[3, 2, 3], [3, 4], [3, 2, 5], [4, 2, [4, 'ABOUT 400 POUNDS']], [2, 4], [4, 3, 3, [3, 'A 20-FOOT POLE']], [2], [4], [2, 4, 6], [3, 2, 3], [4, 3], [4, 4, 5], [5, 4], [4, [5, 'IT RACED TO 37']], [2, 4], [4, 6], [4], [4, 4]];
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
    c.translate(540, 1640); c.scale(sc * k, sc * k);
    c.fillStyle = 'rgba(228,233,231,0.94)'; c.fillRect(-total / 2 - 30, -62, total + 60, 124);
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
      const e = eio(u), [dx, dy_] = dir;
      ctx.save(); ctx.beginPath(); ctx.rect(-dx * W * e, -dy_ * HH * e, W, HH); ctx.clip(); ctx.translate(-dx * W * e, -dy_ * HH * e); SCENES[i - 1][1](ctx, t); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(dx * W * (1 - e), dy_ * HH * (1 - e), W, HH); ctx.clip(); ctx.translate(dx * W * (1 - e), dy_ * HH * (1 - e)); SCENES[i][1](ctx, t); ctx.restore();
    } else { ctx.save(); SCENES[i][1](ctx, t); ctx.restore(); }
    captions(ctx, t);
    window.H.vignette(ctx, W, HH, 0.12, '20,30,40');
    ctx.restore();
  }

  function scoreSound(k) {
    const scratch = (t, g = 0.3) => k.play('stroke', t, { gain: g, minor: true });
    SCENES.slice(1).forEach(([s], i) => { const d = DIRS[i]; if (d[0] || d[1]) k.play('swish', s - 0.02, { dur: PAN, gain: 0.25 }); k.play('paper', s + 0.05, { gain: 0.16, minor: true }); });
    for (let i = 0; i < 24; i++) k.play('tick', 0.2 + i * 0.088, { gain: 0.12, minor: true });
    scratch(w(1, 'two'), 0.4);
    scratch(w(2, 'why'), 0.35); k.play('pop', w(2, 'bigger'), { gain: 0.3 });
    k.play('count', w(3, 'four') - 0.6, { dur: 0.75, gain: 0.12 }); scratch(w(3, 'biggest'), 0.3);
    scratch(w(4, '2018'), 0.4); scratch(w(4, 'clocked'), 0.35);
    for (let i = 0; i < 4; i++) k.play('click', w(5, 'four') + i * 0.2, { gain: 0.3 });
    scratch(w(5, 'lunchbox'), 0.35);
    k.play('stamp', w(6, 'try') - 0.05, { gain: 0.5 });
    k.play('count', T[8] + 0.2, { dur: 2.5, gain: 0.08, minor: true });
    k.play('stamp', w(9, 'two') + 0.1, { gain: 0.35 }); scratch(w(9, 'thirty'), 0.35);
    k.play('pop', w(10, 'moving'), { gain: 0.25 });
    scratch(w(11, 'stretchy'), 0.3); scratch(w(11, 'balloon'), 0.3);
    k.play('ding', w(12, 'sped'), { f: 'E5', gain: 0.15 });
    k.play('stamp', w(13, 'thirtyseven') + 0.05, { gain: 0.35 });
    scratch(w(14, 'limit'), 0.4);
    scratch(w(15, 'bigger'), 0.3); scratch(w(15, 'not'), 0.5);
    for (let i = 0; i < 6; i++) k.play('tick', w(16, 'thirty') - 0.1 + i * 0.25, { gain: 0.2, minor: true });
    scratch(w(17, 'count'), 0.3);
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W; window.VIDEO_H = HH;
})();
