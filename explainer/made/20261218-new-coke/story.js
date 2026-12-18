// ===== Data Storytelling (Lemo-Opuscar dataviz style; 1985 soda-fountain paper palette: warm cream, cola-brown ink,
// cherry red and denim blue pencil leads, caramel, bottle green; no neon), vertical 1080x1920:
// "Why would you hate a soda that won almost 200,000 taste tests?" (New Coke, Apr 23 - Jul 11 1985) =====
// Uses the bundled Lemo-Opuscar dataviz engine (MIT) via window.LEMO: pencilStroke, handText, inkShape, leader,
// ringPath, dashedCell. Cans, people, phone, cart, envelope and calendar are drawn here: generic, no real logos.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  const L = window.LEMO;
  const FONTS = ['700 60px "Caveat"', '700 60px "Newsreader"', '500 60px "Newsreader"', '500 30px "IBM Plex Mono"'];
  try { FONTS.forEach((f) => document.fonts.load(f, 'AaZz09%·:,$')); } catch (e) { /* render anyway */ }
  const fontsOk = () => { try { return FONTS.every((f) => document.fonts.check(f)); } catch (e) { return true; } };

  // ---------- BEATS: phrases.json from the Kokoro voiceover ----------
  const P = [{"s":0.25,"e":4.25,"text":"Why would you hate a soda that won almost 200,000 taste tests?","words":[["why",0.25],["would",0.49],["you",0.9],["hate",1.15],["a",1.47],["soda",1.55],["that",1.88],["won",2.21],["almost",2.45],["200000",2.94],["taste",3.43],["tests",3.84]]},{"s":4.82,"e":7.67,"text":"It's 1985, and Pepsi keeps catching up.","words":[["its",4.82],["1985",5.1],["and",5.48],["pepsi",5.77],["keeps",6.24],["catching",6.72],["up",7.48]]},{"s":7.8,"e":11.96,"text":"So Coca-Cola swaps its ninety-nine-year-old recipe for a sweeter one.","words":[["so",7.8],["cocacola",7.95],["swaps",8.56],["its",8.93],["ninetynineyearold",9.16],["recipe",10.45],["for",10.9],["a",11.13],["sweeter",11.2],["one",11.73]]},{"s":12.53,"e":14.5,"text":"In blind tests, people preferred it.","words":[["in",12.53],["blind",12.67],["tests",13.01],["people",13.35],["preferred",13.75],["it",14.36]]},{"s":15.44,"e":16.47,"text":"Then they found out.","words":[["then",15.44],["they",15.69],["found",15.95],["out",16.28]]},{"s":16.68,"e":20.68,"text":"Calls to Coke's hotline jumped from four hundred a day to fifteen hundred.","words":[["calls",16.68],["to",17.01],["cokes",17.14],["hotline",17.48],["jumped",17.94],["from",18.34],["four",18.61],["hundred",18.88],["a",19.35],["day",19.41],["to",19.61],["fifteen",19.75],["hundred",20.21]]},{"s":20.83,"e":25.09,"text":"One man in San Antonio spent a thousand dollars hoarding the old stuff.","words":[["one",20.83],["man",21.05],["in",21.27],["san",21.41],["antonio",21.63],["spent",22.15],["a",22.52],["thousand",22.59],["dollars",23.18],["hoarding",23.69],["the",24.28],["old",24.5],["stuff",24.72]]},{"s":25.73,"e":28.43,"text":"A letter to \"Chief Dodo\" actually reached the boss.","words":[["a",25.73],["letter",25.8],["to",26.2],["chief",26.34],["dodo",26.68],["actually",26.94],["reached",27.48],["the",27.95],["boss",28.16]]},{"s":28.62,"e":30.88,"text":"And Pepsi? It gave its workers the day off.","words":[["and",28.62],["pepsi",28.82],["it",29.17],["gave",29.3],["its",29.58],["workers",29.78],["the",30.26],["day",30.47],["off",30.67]]},{"s":31.18,"e":33.95,"text":"Seventy-nine days later, the old Coke came back.","words":[["seventynine",31.18],["days",31.98],["later",32.28],["the",32.64],["old",32.86],["coke",33.08],["came",33.37],["back",33.66]]},{"s":34.74,"e":37.47,"text":"Nobody wanted a better taste. They wanted their Coke.","words":[["nobody",34.74],["wanted",35.12],["a",35.5],["better",35.56],["taste",35.95],["they",36.26],["wanted",36.52],["their",36.9],["coke",37.22]]},{"s":37.64,"e":39.9,"text":"So would you have hated it too? Tell me below.","words":[["so",37.64],["would",37.77],["you",38.09],["have",38.29],["hated",38.54],["it",38.87],["too",38.99],["tell",39.19],["me",39.45],["below",39.58]]}];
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

  // ---------- palette (1985 soda fountain on cream paper) ----------
  const C = {
    paper: '#F1E7D2', dot: '#DCCFB6', ink: '#2A211C', soft: '#77685A', rule: '#D3C5AB',
    red: '#A8322D', redD: '#7E2421', blue: '#35557A', blueD: '#253F5C', caramel: '#B07A3E', cola: '#4A2A1C',
    green: '#5E7F68', gold: '#C99A3C', skin: '#D6A887', skin2: '#A77456', hair: '#5B3A26', hair2: '#B9864C',
    denim: '#5C7A99', mustard: '#C9A24A', card: '#FBF5E6', metal: '#B9B6AE', metalD: '#8D8A83',
  };

  // ---------- paper (cached, world space) ----------
  let PAPER = null;
  function init() {
    if (PAPER) return;
    PAPER = document.createElement('canvas'); PAPER.width = W; PAPER.height = HH;
    const g = PAPER.getContext('2d');
    g.fillStyle = C.paper; g.fillRect(0, 0, W, HH);
    const nz = window.H.makeNoise(23);
    for (let y = 0; y < HH; y += 4) for (let x = 0; x < W; x += 4) {
      const v = nz.fbm2(x * 0.008, y * 0.008, 3) * 0.6 + nz.n2(x * 0.12, y * 0.035) * 0.4;
      g.fillStyle = `rgba(${v > 0 ? '255,250,238' : '96,70,46'},${Math.abs(v) * 0.09})`; g.fillRect(x, y, 4, 4);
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
    c.save(); c.globalAlpha *= a; c.font = `500 ${size}px "IBM Plex Mono"`; c.fillStyle = col; c.textAlign = align; c.fillText(s, x, y); c.restore();
  }
  function fillPath(c, pts, col) { c.beginPath(); c.moveTo(...pts[0]); for (const p of pts.slice(1)) c.lineTo(...p); c.closePath(); c.fillStyle = col; c.fill(); }
  function ellPts(cx, cy, rx, ry, rot = 0, n = 40, seed = 1, rough = 0.03) {
    const out = [], cr = Math.cos(rot), sr = Math.sin(rot);
    for (let i = 0; i < n; i++) { const a = (i / n) * TAU, k = 1 + rough * (hash(seed + i * 1.3) - 0.5) * 2; const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k; out.push([cx + x * cr - y * sr, cy + x * sr + y * cr]); }
    return out;
  }
  const squig = (x, y, len, amp, seed) => Array.from({ length: Math.ceil(len / 12) + 1 }, (_, i) => [x + i * 12, y + Math.sin(i * 1.3 + seed) * amp * (0.5 + hash(seed * 7 + i))]);
  const outline = (c, pts, seed, col = C.ink, wd = 2.6) => L.pencilStroke(c, [...pts, pts[0]], { color: col, width: wd, seed, passes: 1, wobble: 0.35 });

  // ---------- the red-blue pencil (screen space) ----------
  function pencil(c, x, y, o = {}) {
    const { ang = 0.62, lift = 0, red = false, s = 1 } = o;
    c.save(); c.globalAlpha = 0.2 - lift * 0.08; c.fillStyle = 'rgb(70,50,30)';
    c.translate(x + 6 + lift * 50, y + 9 + lift * 60); c.rotate(ang); c.scale(s, s);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(70, -15); c.lineTo(560, -15); c.lineTo(560, 15); c.lineTo(70, 15); c.closePath(); c.fill(); c.restore();
    c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
    c.fillStyle = '#E2C79E'; c.beginPath(); c.moveTo(16, -4); c.lineTo(70, -16); c.lineTo(70, 16); c.lineTo(16, 4); c.closePath(); c.fill();
    c.fillStyle = red ? C.red : C.blue; c.beginPath(); c.moveTo(0, 0); c.lineTo(18, -4.5); c.lineTo(18, 4.5); c.closePath(); c.fill();
    c.fillRect(70, -16, 500, 32);
    c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(70, -16, 500, 9); c.fillStyle = 'rgba(0,0,0,0.16)'; c.fillRect(70, 7, 500, 9);
    c.restore();
  }

  // ---------- the soda can (generic: plain band label, no real logo) ----------
  // can(c, x, yBottom, s, {col, label, sub, t, tilt, shades, rosette, seed, sq})
  function can(c, x, yb, s, o = {}) {
    const t = o.t || 0, col = o.col || C.red, seed = o.seed || 1, sq = o.sq || 0;
    const hh = 520 * (1 - sq * 0.12), r = 150 * (1 + sq * 0.06), ry = 32;
    c.save(); c.translate(x, yb); c.rotate(o.tilt || 0); c.scale(s, s);
    // shadow on the table
    c.fillStyle = 'rgba(60,40,25,0.16)'; c.beginPath(); c.ellipse(30, 4, r * 1.25, ry * 1.1, 0, 0, TAU); c.fill();
    // body
    const body = [[-r, -hh + 18], [r, -hh + 18]];
    for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI; body.push([Math.cos(a) * r, -Math.sin(a) * -ry * 1.0 + 0 - 4]); }
    // straight sides + rounded bottom
    c.beginPath(); c.moveTo(-r, -hh + 18); c.lineTo(r, -hh + 18); c.lineTo(r, -10); c.ellipse(0, -10, r, ry, 0, 0, Math.PI); c.closePath();
    c.fillStyle = col; c.fill();
    c.save(); c.clip();
    c.fillStyle = 'rgba(0,0,0,0.22)'; c.fillRect(r * 0.42, -hh, r * 0.6, hh + 40); // shade side
    c.fillStyle = 'rgba(255,255,255,0.22)'; c.fillRect(-r * 0.72, -hh, r * 0.16, hh + 40); // highlight
    c.fillStyle = 'rgba(255,255,255,0.10)'; c.fillRect(-r * 0.5, -hh, r * 0.08, hh + 40);
    // label band
    if (o.label != null) {
      c.fillStyle = o.band || C.card; c.fillRect(-r, -hh * 0.62, 2 * r, hh * 0.28);
      c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(r * 0.42, -hh * 0.62, r * 0.6, hh * 0.28);
    } else { c.fillStyle = 'rgba(255,255,255,0.75)'; c.fillRect(-r, -hh * 0.56, 2 * r, 12); c.fillRect(-r, -hh * 0.36, 2 * r, 12); }
    c.restore();
    if (o.label != null) {
      c.save(); c.font = `700 ${o.lsz || 96}px "Newsreader"`; c.fillStyle = o.lcol || C.cola; c.textAlign = 'center'; c.textBaseline = 'middle';
      let sz = o.lsz || 96; while (c.measureText(o.label).width > r * 1.7 && sz > 30) { sz -= 4; c.font = `700 ${sz}px "Newsreader"`; }
      c.fillText(o.label, -6, -hh * 0.48); c.restore();
      if (o.sub) mono(c, o.sub, -6, -hh * 0.18, 34, C.card);
    }
    // rim + lid
    c.fillStyle = C.metalD; c.beginPath(); c.ellipse(0, -hh + 18, r, ry, 0, 0, TAU); c.fill();
    c.fillStyle = C.metal; c.beginPath(); c.ellipse(0, -hh + 12, r * 0.9, ry * 0.82, 0, 0, TAU); c.fill();
    c.fillStyle = '#A7A49C'; c.beginPath(); c.ellipse(10, -hh + 12, r * 0.22, ry * 0.3, 0, 0, TAU); c.fill(); // tab
    c.strokeStyle = C.metalD; c.lineWidth = 4; c.beginPath(); c.ellipse(0, -hh + 12, r * 0.72, ry * 0.62, 0, 0, TAU); c.stroke();
    // pencil outline
    L.pencilStroke(c, [[-r, -hh + 18], [-r, -10]], { color: C.ink, width: 3, seed, passes: 1, wobble: 0.3 });
    L.pencilStroke(c, [[r, -hh + 18], [r, -10]], { color: C.ink, width: 3, seed: seed + 1, passes: 1, wobble: 0.3 });
    L.pencilStroke(c, ellPts(0, -10, r, ry, 0, 30, seed).slice(0, 16), { color: C.ink, width: 3, seed: seed + 2, passes: 1, wobble: 0.3 });
    outline(c, ellPts(0, -hh + 18, r, ry, 0, 30, seed + 3, 0.005), seed + 3, C.ink, 2.6);
    // sunglasses
    if (o.shades) {
      const y0 = -hh * 0.7;
      c.fillStyle = '#1E1B19';
      c.beginPath(); c.ellipse(-62, y0, 58, 40, 0, 0, TAU); c.ellipse(62, y0, 58, 40, 0, 0, TAU); c.fill();
      c.fillRect(-70, y0 - 30, 140, 12);
      c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.ellipse(-78, y0 - 12, 16, 9, -0.5, 0, TAU); c.ellipse(46, y0 - 12, 16, 9, -0.5, 0, TAU); c.fill();
      // smile
      L.pencilStroke(c, [[-60, -hh * 0.5], [-20, -hh * 0.46], [30, -hh * 0.47], [64, -hh * 0.52]], { color: C.card, width: 9, seed: 4, passes: 1 });
    }
    if (o.rosette) rosette(c, -r * 0.62, -hh * 0.82, 0.95, t);
    c.restore();
  }
  function rosette(c, x, y, s, t) {
    c.save(); c.translate(x, y); c.rotate(Math.sin(t * 2.2) * 0.12); c.scale(s, s);
    fillPath(c, [[-34, 20], [-58, 150], [-26, 128], [-6, 160], [-2, 30]], C.blue);
    fillPath(c, [[34, 20], [58, 150], [26, 128], [6, 160], [2, 30]], C.blue);
    const pts = []; for (let i = 0; i < 32; i++) { const a = (i / 32) * TAU, rr = i % 2 ? 76 : 88; pts.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
    fillPath(c, pts, C.gold); outline(c, pts, 7, C.ink, 2.2);
    c.fillStyle = C.card; c.beginPath(); c.arc(0, 0, 54, 0, TAU); c.fill();
    serif(c, '1st', 0, 18, 52, C.cola, 1, 'center', 700, 200);
    c.restore();
  }
  function cup(c, x, yb, s, letter, t, o = {}) {
    c.save(); c.translate(x, yb); c.rotate(o.tilt || 0); c.scale(s, s);
    const pts = [[-90, -230], [90, -230], [66, 0], [-66, 0]];
    L.inkShape(c, pts, { fill: C.card, hatch: 0.4, seed: 30 + letter.charCodeAt(0) });
    c.fillStyle = C.cola; c.beginPath(); c.ellipse(0, -222, 84, 16, 0, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.4)'; for (let i = 0; i < 4; i++) { const k = ((t * 0.8 + i * 0.25) % 1); c.beginPath(); c.arc(-40 + i * 26, -222 - k * 10, 3, 0, TAU); c.fill(); }
    serif(c, letter, 0, -70, 110, o.col || C.ink, 1, 'center', 700, 200);
    c.restore();
  }

  // ---------- a person (front view, 1985: big curly hair, denim jacket) ----------
  // y is the shoulder line; the body runs down 1000 units. o: hair, hcol, jacket, shirt, eyes ('n','wide','closed'),
  // mouth ('smile','o','flat','shout','grin'), blind (0..1 band over the eyes, drop 0..1 slides it to the neck),
  // hL / hR hand positions (local), brow (+ worried, - cross), look (-1..1), cap
  function person(c, x, y, s, o = {}) {
    const t = o.t || 0, seed = o.seed || 1;
    const br = Math.sin(t * 1.9 + seed) * 5, sway = Math.sin(t * 0.9 + seed) * 4;
    c.save(); c.translate(x + sway, y); c.scale(s, s);
    const jacket = o.jacket || C.denim, skin = o.skin || C.skin;
    // torso
    const torso = [[-180, 10 + br], [180, 10 + br], [215, 1000], [-215, 1000]];
    L.inkShape(c, torso, { fill: jacket, hatch: 0.6, seed, width: 2.6 });
    fillPath(c, [[-70, 10 + br], [70, 10 + br], [40, 1000], [-40, 1000]], o.shirt || C.card);
    L.pencilStroke(c, [[-70, 14 + br], [-10, 260], [-40, 1000]], { color: C.ink, width: 2.4, seed: seed + 2, passes: 1 });
    L.pencilStroke(c, [[70, 14 + br], [10, 260], [40, 1000]], { color: C.ink, width: 2.4, seed: seed + 3, passes: 1 });
    // arms
    const arm = (side, hp) => {
      const sx = side * 165, sy = 40 + br;
      const hx = hp ? hp[0] : side * 200, hy = hp ? hp[1] : 620;
      const ex = (sx + hx) / 2 + side * 70, ey = (sy + hy) / 2 + 40;
      c.strokeStyle = jacket; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = 92;
      c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(ex, ey, hx, hy); c.stroke();
      L.pencilStroke(c, L.quadPath([sx + side * 44, sy + 10], [ex + side * 44, ey], [hx + side * 30, hy], 12), { color: C.ink, width: 2.2, seed: seed + side * 5, passes: 1 });
      c.fillStyle = skin; c.beginPath(); c.arc(hx, hy, 50, 0, TAU); c.fill();
      L.pencilStroke(c, L.ringPath(hx, hy, 50, seed + side, 1.02), { color: C.ink, width: 2, passes: 1, seed: seed + side });
    };
    if (!o.armsFront) { arm(-1, o.hL); arm(1, o.hR); }
    // neck + head
    c.fillStyle = skin; c.fillRect(-46, -90 + br, 92, 110);
    const hy0 = -230 + br * 1.2;
    // hair behind (big 80s volume)
    c.fillStyle = o.hcol || C.hair;
    const R = H_R(seed);
    for (let i = 0; i < 22; i++) { const a = Math.PI * (0.95 + (i / 21) * 1.1) , rr = 150 + R[i] * 30; c.beginPath(); c.arc(Math.cos(a) * rr * 0.92, hy0 + Math.sin(a) * rr * 0.9 + 20, 62 + R[i + 3] * 20, 0, TAU); c.fill(); }
    for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(sd * (140 + i * 4), hy0 + 40 + i * 50, 52 - i * 4, 0, TAU); c.fill(); }
    // face
    c.fillStyle = skin; c.beginPath(); c.ellipse(0, hy0, 128, 142, 0, 0, TAU); c.fill();
    L.pencilStroke(c, ellPts(0, hy0, 128, 142, 0, 36, seed, 0.01).concat([[128, hy0]]), { color: C.ink, width: 2.4, seed, passes: 1, wobble: 0.3 });
    // fringe
    c.fillStyle = o.hcol || C.hair;
    for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(-110 + i * 37, hy0 - 118 + Math.abs(i - 3) * 8, 44, 0, TAU); c.fill(); }
    if (o.cap) { fillPath(c, [[-140, hy0 - 90], [140, hy0 - 90], [120, hy0 - 170], [0, hy0 - 200], [-120, hy0 - 170]], o.cap); fillPath(c, [[60, hy0 - 96], [230, hy0 - 84], [220, hy0 - 60], [40, hy0 - 70]], o.cap); outline(c, [[-140, hy0 - 90], [140, hy0 - 90], [120, hy0 - 170], [0, hy0 - 200], [-120, hy0 - 170]], seed + 9); }
    // eyes
    const ey = hy0 - 6, lk = (o.look || 0) * 10;
    const blink = ((t + seed * 0.61) % 3.3) < 0.12;
    const eyes = o.eyes || 'n';
    for (const sd of [-1, 1]) {
      const ex = sd * 48;
      if (eyes === 'closed' || (blink && eyes !== 'wide')) { L.pencilStroke(c, [[ex - 24, ey], [ex, ey + 8], [ex + 24, ey]], { color: C.ink, width: 4, seed: sd + 3, passes: 1 }); continue; }
      const er = eyes === 'wide' ? 34 : 24;
      c.fillStyle = '#FFFDF6'; c.beginPath(); c.ellipse(ex, ey, er, er * 1.1, 0, 0, TAU); c.fill();
      L.pencilStroke(c, L.quadPath([ex - er, ey - 2], [ex, ey - er * 1.45], [ex + er, ey - 2], 8), { color: C.ink, width: 3, seed: sd + 5, passes: 1 });
      c.fillStyle = C.ink; c.beginPath(); c.arc(ex + lk, ey + 3, eyes === 'wide' ? 11 : 12, 0, TAU); c.fill();
    }
    // brows
    const bw = o.brow || 0;
    for (const sd of [-1, 1]) L.pencilStroke(c, [[sd * 78, ey - 48 - (eyes === 'wide' ? 16 : 0) + bw * 10], [sd * 22, ey - 52 - (eyes === 'wide' ? 16 : 0) - bw * 8]], { color: o.hcol || C.hair, width: 9, seed: sd + 8, passes: 1 });
    // nose
    L.pencilStroke(c, [[4, ey + 10], [-10, ey + 52], [10, ey + 56]], { color: C.skin2, width: 4, seed: seed + 11, passes: 1 });
    // mouth
    const my = hy0 + 78, m = o.mouth || 'smile';
    c.fillStyle = '#6B2B26';
    if (m === 'o') { c.beginPath(); c.ellipse(0, my + 6, 24, 30, 0, 0, TAU); c.fill(); }
    else if (m === 'shout') { c.beginPath(); c.ellipse(0, my + 8, 46, 34, 0, 0, TAU); c.fill(); c.fillStyle = '#FFFDF6'; c.fillRect(-30, my - 18, 60, 10); }
    else if (m === 'grin') { c.beginPath(); c.moveTo(-50, my - 6); c.quadraticCurveTo(0, my + 52, 50, my - 6); c.closePath(); c.fill(); c.fillStyle = '#FFFDF6'; c.fillRect(-40, my - 6, 80, 12); }
    else { const k = m === 'flat' ? 0 : m === 'frown' ? -18 : 18; L.pencilStroke(c, [[-38, my], [0, my + k], [38, my]], { color: C.ink, width: 5, seed: seed + 13, passes: 1 }); }
    // blindfold
    if (o.blind > 0) {
      const dy = (o.drop || 0) * 200;
      c.save(); c.globalAlpha = o.blind;
      fillPath(c, [[-140, ey - 36 + dy], [140, ey - 40 + dy], [140, ey + 32 + dy], [-140, ey + 36 + dy]], C.red);
      L.pencilStroke(c, [[-140, ey - 36 + dy], [140, ey - 40 + dy]], { color: C.ink, width: 2.4, seed: 21, passes: 1 });
      L.pencilStroke(c, [[-140, ey + 36 + dy], [140, ey + 32 + dy]], { color: C.ink, width: 2.4, seed: 22, passes: 1 });
      c.strokeStyle = C.red; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(136, ey + dy); c.quadraticCurveTo(190, ey + 30 + dy + Math.sin(t * 5) * 8, 176, ey + 90 + dy); c.stroke();
      c.restore();
    }
    if (o.armsFront) { arm(-1, o.hL); arm(1, o.hR); }
    if (o.prop) o.prop(c);
    c.restore();
  }
  const _HR = {}; function H_R(seed) { if (!_HR[seed]) _HR[seed] = Array.from({ length: 30 }, (_, i) => hash(seed * 13 + i)); return _HR[seed]; }

  // ---------- props ----------
  function phone(c, x, y, s, t, ring) { // 1980s desk phone; handset hops while ringing
    c.save(); c.translate(x, y); c.scale(s, s);
    const hop = ring ? Math.abs(Math.sin(t * 28)) * 22 : 0, rot = ring ? Math.sin(t * 28) * 0.06 : 0;
    const base = [[-200, 0], [200, 0], [160, -150], [-160, -150]];
    L.inkShape(c, base, { fill: C.mustard, hatch: 0.6, seed: 41 });
    c.fillStyle = C.card; c.beginPath(); c.arc(0, -70, 58, 0, TAU); c.fill(); outline(c, ellPts(0, -70, 58, 58, 0, 24, 4), 42);
    for (let i = 0; i < 10; i++) { const a = -2.3 + i * 0.48; c.fillStyle = C.ink; c.beginPath(); c.arc(Math.cos(a) * 38, -70 + Math.sin(a) * 38, 7, 0, TAU); c.fill(); }
    c.save(); c.translate(0, -175 - hop); c.rotate(rot);
    const hs = [[-230, 0], [-150, -40], [150, -40], [230, 0], [200, 40], [130, 10], [-130, 10], [-200, 40]];
    L.inkShape(c, hs, { fill: '#B8913E', hatch: 0.6, seed: 43 });
    c.restore();
    c.strokeStyle = C.ink; c.lineWidth = 5; c.beginPath(); for (let i = 0; i <= 30; i++) { const xx = -200 - i * 6, yy = -20 + Math.sin(i * 1.4) * 14 + i * 5; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke();
    if (ring) for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const j = Math.sin(t * 30 + k) * 6, a0 = -0.5 + k * 0.5; L.pencilStroke(c, [[sd * (250 + 10), -220 + a0 * 90 + j], [sd * (330 + 10), -250 + a0 * 150 + j]], { color: C.red, width: 7, seed: 44 + k + sd, passes: 1 }); }
    c.restore();
  }
  function bottle(c, x, yb, s, col = C.green) {
    c.save(); c.translate(x, yb); c.scale(s, s);
    const pts = [[-30, 0], [30, 0], [34, -90], [20, -150], [14, -200], [-14, -200], [-20, -150], [-34, -90]];
    fillPath(c, pts, col); c.fillStyle = 'rgba(40,20,10,0.55)'; c.fillRect(-28, -110, 56, 100);
    c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(-22, -140, 8, 120);
    c.fillStyle = C.metal; c.fillRect(-16, -212, 32, 14);
    L.pencilStroke(c, [...pts, pts[0]], { color: C.ink, width: 2, seed: 50, passes: 1 });
    c.restore();
  }
  function crate(c, x, yb, s, seed) {
    c.save(); c.translate(x, yb); c.scale(s, s);
    for (let i = 0; i < 4; i++) bottle(c, -90 + i * 60, -40, 0.9, i % 2 ? C.green : '#6F8E78');
    const box = [[-130, 0], [130, 0], [130, -95], [-130, -95]];
    L.inkShape(c, box, { fill: C.red, hatch: 0.7, seed });
    c.fillStyle = C.card; c.fillRect(-70, -70, 140, 40); mono(c, 'OLD', 0, -38, 34, C.red);
    c.restore();
  }
  function cart(c, x, yb, s, t, n) {
    c.save(); c.translate(x, yb); c.scale(s, s);
    // crates piled in the basket
    const spots = [[-150, -330], [100, -330], [-25, -430], [-170, -530], [80, -530], [-40, -630], [-150, -730], [70, -730], [-40, -830]];
    for (let i = 0; i < Math.min(n, spots.length); i++) crate(c, spots[i][0] + 25, spots[i][1] + 70, 0.95, 60 + i);
    c.strokeStyle = C.ink; c.lineWidth = 10; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-330, -330); c.lineTo(280, -330); c.lineTo(240, -110); c.lineTo(-290, -110); c.closePath(); c.stroke();
    c.lineWidth = 4; for (let i = 0; i < 10; i++) { c.beginPath(); c.moveTo(-320 + i * 62, -330); c.lineTo(-284 + i * 56, -110); c.stroke(); }
    c.lineWidth = 10; c.beginPath(); c.moveTo(-330, -330); c.lineTo(-420, -470); c.lineTo(-480, -470); c.stroke(); // handle
    c.beginPath(); c.moveTo(-290, -110); c.lineTo(-260, -40); c.lineTo(230, -40); c.stroke();
    for (const wx of [-230, 190]) { c.save(); c.translate(wx, -20); c.rotate(t * 7); c.fillStyle = C.ink; c.beginPath(); c.arc(0, 0, 26, 0, TAU); c.fill(); c.fillStyle = C.metal; c.fillRect(-4, -20, 8, 40); c.restore(); }
    c.restore();
  }
  function envelope(c, x, y, s, t, o = {}) {
    c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s);
    c.fillStyle = 'rgba(60,40,25,0.14)'; c.fillRect(-400 + 16, -250 + 20, 800, 500);
    const box = [[-400, -250], [400, -250], [400, 250], [-400, 250]];
    L.inkShape(c, box, { fill: C.card, hatch: 0.25, seed: 71 });
    L.pencilStroke(c, [[-400, -250], [0, 40], [400, -250]], { color: C.soft, width: 2.4, seed: 72, passes: 1 });
    // postage stamp
    c.fillStyle = C.blue; c.fillRect(250, -220, 120, 150); c.fillStyle = C.card; c.fillRect(262, -208, 96, 126); c.fillStyle = C.red; c.beginPath(); c.arc(310, -145, 34, 0, TAU); c.fill();
    mono(c, '22¢', 310, -96, 26, C.blue);
    for (let i = 0; i < 4; i++) L.pencilStroke(c, squig(150, -210 + i * 26, 220, 5, i), { color: C.soft, width: 2.2, seed: 73 + i, passes: 1 });
    c.restore();
  }

  // ---------- camera ----------
  function cam(c, t, s0, z0, z1, dur, cx = W / 2, cy = HH / 2) {
    const u = clamp((t - s0) / dur), z = lerp(z0, z1, ss(u));
    c.translate(cx + Math.sin(t * 0.7) * 10, cy + Math.cos(t * 0.53) * 8); c.scale(z, z); c.translate(-cx, -cy);
  }
  function shake(c, t, t0, amp = 18) { const k = t - t0; if (k > 0 && k < 0.45) { const d = 1 - k / 0.45; c.translate(Math.sin(k * 90) * amp * d, Math.cos(k * 77) * amp * d); } }

  // ---------- scene starts: the pan lands on each line's first word ----------
  const PAN = 0.36;
  const T = []; for (let i = 1; i < P.length; i++) T[i] = +(P[i].s - PAN + 0.04).toFixed(3);

  // taster dots for the hook: 1 dot = 1,000 tasters, 200 dots around the can
  const TASTERS = [];
  (function () {
    let i = 0;
    for (let row = 0; row < 16 && i < 200; row++) for (let col = 0; col < 14 && i < 200; col++) {
      const x = 105 + col * 67, y = 560 + row * 52;
      if (x > 330 && x < 750 && y > 600) continue; // keep the can's space clear
      TASTERS.push({ x, y, d: hash(i * 3.7) }); i++;
    }
  })();

  // 0. HOOK + ENDING
  function sceneHook(c, t, s0, end) {
    const ending = s0 > 1;
    paper(c, 0, 0);
    c.save(); cam(c, t, s0, 1.0, 1.06, end - s0, W / 2, 1050);
    // taster unit field
    const nT = ending ? 200 : 200;
    TASTERS.slice(0, nT).forEach((d, i) => {
      const r = 15 + Math.sin(t * 3 + i) * 1.2;
      const hot = !ending && seg(t, w(0, 'hate') - 0.1 + d.d * 0.5, w(0, 'hate') + 0.3 + d.d * 0.5);
      c.fillStyle = hot > 0.5 ? C.red : C.blue; c.globalAlpha = 0.85;
      c.beginPath(); c.arc(d.x, d.y + Math.sin(t * 2 + i) * 2, r, 0, TAU); c.fill(); c.globalAlpha = 1;
      c.strokeStyle = C.ink; c.lineWidth = 1.6; c.beginPath(); c.arc(d.x, d.y + Math.sin(t * 2 + i) * 2, r, 0, TAU); c.stroke();
    });
    if (!ending) {
      can(c, 545, 1440, 1.5, { col: C.red, label: 'NEW', sub: '1985', t, rosette: true, seed: 3, tilt: Math.sin(t * 1.3) * 0.025, sq: Math.max(0, Math.sin(t * 2.6)) * 0.05 });
    } else {
      const k = back(seg(t, s0 + 0.05, s0 + 0.5));
      can(c, 330, 1440, 1.08 * Math.max(0.3, k), { col: C.red, label: 'NEW', t, seed: 3, tilt: -0.06 + Math.sin(t * 1.7) * 0.03, rosette: true });
      can(c, 760, 1440, 1.08 * Math.max(0.3, k), { col: C.redD, label: 'OLD', sub: '1886', t, seed: 8, tilt: 0.05 + Math.sin(t * 1.5 + 1) * 0.03 });
    }
    c.restore();
    if (!ending) {
      const a = 1 - seg(t, 1.55, 1.9);
      if (a > 0) {
        c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(241,231,210,0.92)'; c.fillRect(60, 220, W - 120, 200); c.restore();
        serif(c, 'THE WINNER?', W / 2, 360, 140, C.ink, a, 'center', 700, 900);
        L.pencilStroke(c, [[170, 395], [W - 170, 398]], { color: C.red, width: 8, seed: 5, alpha: a });
      }
      const n1 = seg(t, w(0, '200000') - 0.1, w(0, 'tests') + 0.3);
      if (n1 > 0) {
        c.save(); c.fillStyle = 'rgba(241,231,210,0.9)'; c.fillRect(150, 400, 780, 150); c.restore();
        hand(c, '~200,000 tasters', W / 2, 480, { size: 84, color: C.blue, progress: n1, align: 'center' });
        mono(c, '1 dot = 1,000 people', W / 2, 535, 34, C.soft, n1);
      }
      pencil(c, 860 + Math.sin(t * 2) * 30, 820 + Math.cos(t * 1.6) * 30, { lift: 0.4 + Math.sin(t * 3) * 0.2, red: true, s: 0.9 });
    } else {
      const q = seg(t, s0 + 0.1, s0 + 0.7);
      c.save(); c.fillStyle = 'rgba(241,231,210,0.92)'; c.fillRect(60, 230, W - 120, 300); c.restore();
      serif(c, 'Would you', W / 2, 340, 120, C.ink, q); serif(c, 'have hated it?', W / 2, 470, 120, C.ink, q);
      const pk = seg(t, w(11, 'hated') - 0.1, w(11, 'hated') + 0.4);
      if (pk > 0) L.pencilStroke(c, L.ringPath(330, 1150, 220, 4, 1.05), { color: C.red, width: 7, progress: pk, seed: 9 });
      const tk = seg(t, w(11, 'below') - 0.1, w(11, 'below') + 0.4);
      hand(c, '?', 760, 820, { size: 140, color: C.blue, progress: tk, align: 'center' });
      pencil(c, 900 + Math.sin(t * 3) * 20, 650 + Math.cos(t * 2.3) * 16, { lift: 0.4 + Math.sin(t * 4) * 0.2, s: 0.9 });
    }
  }

  // 1. "It's 1985, and Pepsi keeps catching up." the lead shrinks 15 years in a row (a staircase, no invented values)
  function sceneRace(c, t) {
    const s0 = T[1]; paper(c, 0, 0);
    c.save(); cam(c, t, s0, 1.0, 1.05, 3.2, W / 2, 1000);
    serif(c, "Coke's lead over Pepsi", W / 2, 360, 84, C.ink);
    mono(c, 'shrank 15 years in a row (to 1985)', W / 2, 430, 34, C.soft);
    const x0 = 120, x1 = 960, yT = 560, yB = 1440;
    L.pencilStroke(c, [[x0, yT - 20], [x0, yB], [x1, yB]], { color: C.ink, width: 3, seed: 2, passes: 1 });
    const yr = Math.floor(lerp(1970, 1985, seg(t, s0 + 0.1, w(1, 'up') + 0.2)));
    mono(c, '1970', x0 + 20, yB + 50, 36, C.soft, 1, 'left'); mono(c, String(yr), x1, yB + 50, 44, C.red, 1, 'right');
    // staircase: 15 drops
    const prog = seg(t, s0 - 0.2, w(1, 'up') + 0.1), n = Math.max(2, Math.floor(prog * 15) + 1);
    const pts = [[x0, yT + 20]];
    for (let i = 0; i < n && i < 15; i++) { const xa = x0 + (i + 1) * (x1 - x0) / 15, y = yT + 20 + (i + 1) * 48; pts.push([xa - 4, pts[pts.length - 1][1]]); pts.push([xa, y]); }
    L.pencilStroke(c, pts, { color: C.red, width: 9, seed: 7, passes: 2 });
    // the gap shading under the staircase
    c.fillStyle = 'rgba(168,50,45,0.10)'; c.beginPath(); c.moveTo(x0, yB); pts.forEach((p) => c.lineTo(...p)); c.lineTo(pts[pts.length - 1][0], yB); c.closePath(); c.fill();
    const tip = pts[pts.length - 1];
    // red can rides the top of the staircase, the blue can climbs from below
    can(c, tip[0] - 20, tip[1] - 10, 0.5, { col: C.red, label: 'COKE', t, seed: 11, tilt: Math.sin(t * 6) * 0.05 });
    const bh = lerp(yB - 10, tip[1] + 330, eo(prog));
    can(c, Math.min(x1 - 60, tip[0] + 60), bh, 0.5, { col: C.blue, t, seed: 12, tilt: Math.sin(t * 7 + 1) * 0.08, sq: Math.abs(Math.sin(t * 9)) * 0.08 });
    const nt = seg(t, w(1, 'pepsi') - 0.1, w(1, 'pepsi') + 0.5);
    if (nt > 0) { hand(c, 'Pepsi', Math.min(x1 - 60, tip[0] + 60) - 40, bh - 300, { size: 64, color: C.blue, progress: nt, align: 'center' }); }
    c.restore();
  }

  // 2. "So Coca-Cola swaps its ninety-nine-year-old recipe for a sweeter one." the recipe card is struck out
  function sceneRecipe(c, t) {
    const s0 = T[2]; paper(c, 0, 0);
    c.save(); cam(c, t, s0, 1.04, 1.0, 4.4, W / 2, 1000);
    const k99 = seg(t, w(2, 'ninetynineyearold') - 0.15, w(2, 'ninetynineyearold') + 0.25);
    serif(c, '99', W / 2, 470, 230, C.red, 1); mono(c, 'years, one recipe (1886-1985)', W / 2, 545, 36, C.soft);
    const tSw = w(2, 'swaps'), out = eio(seg(t, w(2, 'recipe') + 0.1, w(2, 'sweeter') - 0.1));
    // old card
    c.save(); c.translate(lerp(540, -620, out), 1030); c.rotate(-0.05 - out * 0.3); c.scale(1.22, 1.22);
    const card = [[-360, -280], [360, -280], [360, 280], [-360, 280]];
    L.inkShape(c, card, { fill: C.card, hatch: 0.2, seed: 81 });
    for (let i = 0; i < 6; i++) L.pencilStroke(c, [[-320, -180 + i * 70], [320, -180 + i * 70]], { color: '#B9C6D2', width: 2, seed: 82 + i, passes: 1 });
    hand(c, 'Recipe, 1886', -300, -200, { size: 72, color: C.cola, align: 'left' });
    for (let i = 0; i < 4; i++) L.pencilStroke(c, squig(-300, -90 + i * 70, 420 + hash(i) * 160, 9, i), { color: C.soft, width: 4, seed: 90 + i, passes: 1 });
    const st = seg(t, tSw - 0.05, tSw + 0.35);
    if (st > 0) { L.pencilStroke(c, [[-330, 230], [330, -230]], { color: C.red, width: 12, progress: st, seed: 95 }); L.pencilStroke(c, [[-330, -230], [330, 230]], { color: C.red, width: 12, progress: seg(t, tSw + 0.15, tSw + 0.5), seed: 96 }); }
    c.restore();
    // new card slides in with sugar cubes
    const inn = eo(seg(t, w(2, 'sweeter') - 0.5, w(2, 'sweeter') + 0.1));
    if (inn > 0) {
      c.save(); c.translate(lerp(1600, 540, inn), 1040); c.rotate(0.04 + Math.sin(t * 2) * 0.01); c.scale(1.22, 1.22);
      L.inkShape(c, card, { fill: '#FFF2DC', hatch: 0.2, seed: 83 });
      hand(c, 'New, 1985', -300, -190, { size: 80, color: C.red, align: 'left' });
      hand(c, 'sweeter', -60, 60, { size: 110, color: C.blue, align: 'center', progress: seg(t, w(2, 'sweeter') - 0.05, w(2, 'one') + 0.3) });
      c.restore();
      for (let i = 0; i < 3; i++) { const f = eo(seg(t, w(2, 'sweeter') + i * 0.12, w(2, 'sweeter') + 0.45 + i * 0.12)); if (f <= 0) continue;
        const x = 720 + i * 90, y = lerp(600, 1290 - (i % 2) * 70, f);
        c.save(); c.translate(x, y); c.rotate(i * 0.4 + f * 0.8); L.inkShape(c, [[-38, -38], [38, -38], [38, 38], [-38, 38]], { fill: '#FFFDF6', hatch: 0.3, seed: 97 + i }); c.restore(); }
    }
    c.restore();
    pencil(c, lerp(600, 760, seg(t, tSw - 0.05, tSw + 0.5)), lerp(1200, 860, seg(t, tSw - 0.05, tSw + 0.5)) + Math.sin(t * 5) * 6, { red: true, lift: 0.2 + Math.sin(t * 6) * 0.1 });
  }

  // 3. "In blind tests, people preferred it." a blindfolded taster + bars (no invented percentages)
  function sceneBlind(c, t) {
    const s0 = T[3]; paper(c, 0, 0);
    c.save(); cam(c, t, s0, 1.0, 1.05, 3.0, W / 2, 1000);
    serif(c, 'Blind taste test', W / 2, 340, 96, C.ink);
    const sip = Math.sin(t * 2.2);
    person(c, 340, 980, 1.05, { t, seed: 3, blind: 1, mouth: seg(t, w(3, 'preferred') - 0.1, w(3, 'preferred') + 0.2) > 0 ? 'grin' : 'o', hL: [-170, 380], hR: [170, 380 - Math.max(0, sip) * 30], armsFront: true, hcol: C.hair2, jacket: C.mustard,
      prop: (g) => { cup(g, -170, 420, 0.95, 'A', t, { col: C.red }); cup(g, 170, 420 - Math.max(0, sip) * 30, 0.95, 'B', t, { col: C.redD }); } });
    // bars
    const bx = 760, by = 1470, gp = seg(t, w(3, 'preferred') - 0.2, w(3, 'preferred') + 0.5);
    c.fillStyle = 'rgba(241,231,210,0.9)'; c.fillRect(640, 780, 400, 760);
    L.pencilStroke(c, [[650, by], [1030, by]], { color: C.ink, width: 3, seed: 31, passes: 1 });
    const hA = 260 + 380 * eo(gp), hB = 300;
    L.inkShape(c, [[680, by], [820, by], [820, by - hA], [680, by - hA]], { fill: C.red, hatch: 0.6, seed: 32 });
    L.inkShape(c, [[870, by], [1010, by], [1010, by - hB], [870, by - hB]], { fill: C.redD, hatch: 0.6, seed: 33 });
    mono(c, 'NEW', 750, by + 50, 40, C.red); mono(c, 'OLD', 940, by + 50, 40, C.redD);
    if (gp > 0.3) hand(c, 'liked more', 750, by - hA - 30, { size: 58, color: C.blue, align: 'center', progress: seg(gp, 0.3, 1) });
    mono(c, '(illustration, no %)', 845, by + 95, 26, C.soft);
    c.restore();
  }

  // 4. "Then they found out." blindfold drops: it's the NEW can; shock
  function sceneFound(c, t) {
    const s0 = T[4]; paper(c, 0, 0);
    const tf = w(4, 'found');
    c.save(); cam(c, t, s0, 1.18, 1.1, 1.2, W / 2, 900); shake(c, t, tf, 16);
    const d = eo(seg(t, tf - 0.15, tf + 0.15));
    person(c, 540, 1050, 1.5, { t, seed: 3, blind: 1, drop: d * 2.3, eyes: d > 0.5 ? 'wide' : 'closed', mouth: d > 0.5 ? 'shout' : 'o', brow: d > 0.5 ? 1 : 0, hL: [-150, 430], hR: [210, 470], armsFront: true, hcol: C.hair2, jacket: C.mustard,
      prop: (g) => can(g, 150, 560, 0.75, { col: C.red, label: 'NEW', t, seed: 5, tilt: 0.12 }) });
    c.restore();
    const s = back(seg(t, tf - 0.05, tf + 0.2));
    if (s > 0) { c.save(); c.translate(300, 520); c.rotate(-0.14); c.scale(s, s); hand(c, 'wait... NEW?!', 0, 0, { size: 96, color: C.red, align: 'center' }); c.restore(); }
  }

  // 5. "Calls to Coke's hotline jumped from four hundred a day to fifteen hundred." bars, the June bar breaks the frame
  function sceneCalls(c, t) {
    const s0 = T[5]; paper(c, 0, 0);
    const tF = w(5, 'four'), tX = w(5, 'fifteen');
    c.save(); cam(c, t, s0, 1.0, 1.05, 4.2, W / 2, 1000);
    serif(c, 'Hotline calls a day', W / 2, 340, 92, C.ink);
    mono(c, 'Coca-Cola, 1985', W / 2, 405, 34, C.soft);
    phone(c, 270, 1250, 1.15, t, t > tX - 0.1);
    const by = 1470, sc = 0.5; // 1 px = 2 calls
    const box = 1470 - 560; // plot top at 560
    L.pencilStroke(c, [[540, 560], [540, by], [1010, by]], { color: C.ink, width: 3, seed: 51, passes: 1 });
    const pa = eo(seg(t, tF - 0.2, tF + 0.3)), hA = 400 * sc * 2 * pa * 0.6; // 400 calls -> 240 px
    L.inkShape(c, [[580, by], [740, by], [740, by - hA], [580, by - hA]], { fill: C.blue, hatch: 0.6, seed: 52 });
    mono(c, 'before', 660, by + 50, 36, C.soft); if (pa > 0.5) mono(c, '400', 660, by - hA - 20, 52, C.blue);
    const pb = eo(seg(t, tX - 0.15, tX + 0.55)), hB = 1500 * 0.6 * pb; // 1,500 calls -> 900 px: taller than the box
    if (pb > 0) {
      L.inkShape(c, [[800, by], [960, by], [960, by - hB], [800, by - hB]], { fill: C.red, hatch: 0.6, seed: 53 });
      if (hB > box) L.pencilStroke(c, [[770, 560], [810, 548], [850, 566], [900, 550], [950, 568], [990, 552]], { color: C.ink, width: 3.4, seed: 54 });
      mono(c, 'June', 880, by + 50, 36, C.soft); mono(c, fmt(1500 * pb), 880, Math.max(500, by - hB - 20), 56, C.red);
    }
    c.restore();
    const n = seg(t, tX + 0.4, tX + 1.0);
    if (n > 0) hand(c, 'almost 4x', 270, 760, { size: 70, color: C.red, progress: n, align: 'center' });
  }

  // 6. "One man in San Antonio spent a thousand dollars hoarding the old stuff." cart piles up, $ counter
  function sceneHoard(c, t) {
    const s0 = T[6]; const dx = (t - s0) * 30; paper(c, -dx, 0);
    const tT = w(6, 'thousand'), tH = w(6, 'hoarding');
    c.save(); cam(c, t, s0, 1.0, 1.05, 4.9, W / 2, 1100);
    const roll = lerp(-200, 0, eo(seg(t, s0, s0 + 1.0)));
    const n = Math.floor(lerp(3, 9.99, seg(t, w(6, 'spent') - 0.3, tH + 0.4)));
    person(c, 230 + roll, 960, 0.78, { t, seed: 6, hR: [220, 380], hL: [190, 420], cap: C.blue, jacket: C.green, mouth: 'grin', look: 1 });
    cart(c, 720 + roll, 1460, 0.95, t * (roll < 0 ? 1 : 0.15), n);
    c.restore();
    const pin = seg(t, w(6, 'san') - 0.1, w(6, 'antonio') + 0.4);
    if (pin > 0) { hand(c, 'San Antonio, Texas', 540, 470, { size: 66, color: C.blue, progress: pin, align: 'center' }); }
    const val = 1000 * eo(seg(t, w(6, 'spent') - 0.1, tT + 0.4));
    c.save(); c.fillStyle = 'rgba(241,231,210,0.92)'; c.fillRect(240, 230, 600, 190); c.restore();
    serif(c, '$' + fmt(val), W / 2, 385, 160, C.red);
    const old = seg(t, tH - 0.1, tH + 0.5);
    if (old > 0) hand(c, 'of the OLD stuff', 760, 640, { size: 58, color: C.cola, progress: old, align: 'center' });
  }

  // 7. "A letter to "Chief Dodo" actually reached the boss." the address is written; DELIVERED stamp
  function sceneLetter(c, t) {
    const s0 = T[7]; paper(c, 0, 0);
    const tD = w(7, 'dodo'), tR = w(7, 'reached');
    c.save(); cam(c, t, s0, 1.0, 1.06, 3.0, W / 2, 1000);
    const fly = eo(seg(t, s0 - 0.1, s0 + 0.45));
    envelope(c, lerp(1400, 540, fly), 980, 1.18, t, { rot: lerp(0.4, -0.04, fly) + Math.sin(t * 1.5) * 0.01 });
    const a1 = seg(t, w(7, 'chief') - 0.25, tD + 0.25);
    hand(c, 'Chief Dodo,', 220, 1010, { size: 100, color: C.blue, progress: a1, align: 'left' });
    hand(c, 'The Coca-Cola Company', 220, 1110, { size: 64, color: C.blue, progress: seg(t, tD + 0.05, tD + 0.6), align: 'left' });
    hand(c, 'Atlanta, Georgia', 220, 1190, { size: 56, color: C.blue, progress: seg(t, tD + 0.3, tD + 0.8), align: 'left' });
    // a dodo doodle in the corner
    const dd = seg(t, tD - 0.1, tD + 0.7);
    if (dd > 0) {
      const g = [[180, 840], [200, 790], [250, 770], [300, 790], [320, 840], [300, 880], [240, 890], [190, 870], [180, 840]];
      L.pencilStroke(c, g, { color: C.blue, width: 4, progress: dd, seed: 61 });
      L.pencilStroke(c, [[300, 790], [330, 740], [360, 735], [392, 752], [360, 770], [335, 780]], { color: C.blue, width: 4, progress: dd, seed: 62 });
      L.pencilStroke(c, [[230, 890], [225, 930]], { color: C.blue, width: 4, progress: dd, seed: 63 }); L.pencilStroke(c, [[270, 890], [275, 930]], { color: C.blue, width: 4, progress: dd, seed: 64 });
      c.fillStyle = C.ink; c.beginPath(); c.arc(342 + Math.sin(t * 3) * 2, 752, 5, 0, TAU); c.fill();
    }
    c.restore();
    const s = back(seg(t, tR - 0.1, tR + 0.2));
    if (s > 0) { c.save(); c.translate(560, 560); c.rotate(-0.12); c.scale(s * (1 + 0.15 * (1 - seg(t, tR, tR + 0.25))), s);
      c.strokeStyle = C.red; c.lineWidth = 10; c.strokeRect(-330, -90, 660, 160); serif(c, 'DELIVERED', 0, 40, 112, C.red, 0.92, 'center', 700, 620); c.restore();
      mono(c, '...to the CEO', 700, 700, 40, C.red, seg(t, w(7, 'boss') - 0.1, w(7, 'boss') + 0.3)); }
  }

  // 8. "And Pepsi? It gave its workers the day off." the blue can in a deck chair; calendar DAY OFF
  function sceneDayOff(c, t) {
    const s0 = T[8]; paper(c, 0, 0);
    const tO = w(8, 'day');
    c.save(); cam(c, t, s0, 1.0, 1.06, 2.6, W / 2, 1050);
    // deck chair
    c.strokeStyle = C.cola; c.lineWidth = 16; c.lineCap = 'round';
    c.beginPath(); c.moveTo(300, 1480); c.lineTo(520, 1080); c.moveTo(760, 1480); c.lineTo(560, 1180); c.moveTo(380, 1320); c.lineTo(760, 1320); c.stroke();
    for (let i = 0; i < 6; i++) fillPath(c, [[330 + i * 30, 1300 - i * 58], [600 + i * 30, 1300 - i * 58], [620 + i * 30, 1260 - i * 58], [350 + i * 30, 1260 - i * 58]], i % 2 ? C.card : C.blue);
    can(c, 560, 1290, 0.95, { col: C.blue, t, seed: 21, tilt: -0.5 + Math.sin(t * 1.4) * 0.04, shades: true });
    // calendar page
    const k = back(seg(t, tO - 0.25, tO + 0.1));
    c.save(); c.translate(820, 720); c.rotate(0.08 + Math.sin(t * 1.1) * 0.02); c.scale(Math.max(0.6, k), Math.max(0.6, k));
    L.inkShape(c, [[-190, -200], [190, -200], [190, 200], [-190, 200]], { fill: C.card, hatch: 0.2, seed: 22 });
    c.fillStyle = C.blue; c.fillRect(-190, -200, 380, 90); mono(c, 'APRIL 1985', 0, -140, 40, C.card);
    hand(c, 'office closed', 0, 0, { size: 60, color: C.blue, align: 'center' });
    if (k > 0.5) { c.save(); c.rotate(-0.2); c.strokeStyle = C.red; c.lineWidth = 7; c.strokeRect(-170, 60, 340, 100); serif(c, 'DAY OFF', 0, 135, 76, C.red, 1, 'center', 700, 320); c.restore(); }
    c.restore();
    c.restore();
    const pn = seg(t, w(8, 'pepsi') - 0.1, w(8, 'pepsi') + 0.4);
    if (pn > 0) { hand(c, 'Pepsi', 270, 760, { size: 90, color: C.blue, progress: pn, align: 'center' }); L.leader(c, [300, 790], [470, 960], { color: C.blue, progress: pn }); }
    serif(c, 'Meanwhile...', W / 2, 360, 96, C.ink);
  }

  // 9. "Seventy-nine days later, the old Coke came back." 79 calendar cells fill; OLD can returns
  function sceneDays(c, t) {
    const s0 = T[9]; paper(c, 0, 0);
    const t79 = w(9, 'seventynine'), tB = w(9, 'back');
    c.save(); cam(c, t, s0, 1.03, 1.0, 3.6, W / 2, 1000);
    const fill = seg(t, t79 - 0.1, w(9, 'later') + 0.5), n = Math.floor(fill * 79);
    serif(c, String(Math.max(1, n)) + ' days', W / 2, 410, 170, C.red);
    mono(c, 'Apr 23 - Jul 11, 1985 · 1 box = 1 day', W / 2, 480, 34, C.soft);
    const cols = 10, cell = 86, gx = (W - cols * cell) / 2, gy = 560;
    for (let i = 0; i < 80; i++) {
      const x = gx + (i % cols) * cell, y = gy + Math.floor(i / cols) * cell;
      if (i >= 79) continue;
      const on = i < n;
      c.strokeStyle = C.rule; c.lineWidth = 2; c.strokeRect(x + 4, y + 4, cell - 8, cell - 8);
      if (on) { c.fillStyle = i === 78 ? C.red : 'rgba(53,85,122,0.55)'; c.fillRect(x + 8, y + 8, cell - 16, cell - 16);
        L.pencilStroke(c, [[x + 14, y + cell - 14], [x + cell - 14, y + 14]], { color: C.ink, width: 2, seed: i, passes: 1, alpha: 0.5 }); }
    }
    if (fill <= 0) L.dashedCell(c, gx + 4, gy + 4, gx + cell - 4, gy + cell - 4, { color: C.soft, width: 3, dash: 10, gap: 8 });
    const k = back(seg(t, tB - 0.3, tB + 0.1));
    if (k > 0) { can(c, 800, 1540, 0.85 * k, { col: C.redD, label: 'OLD', sub: 'is back', t, seed: 31, tilt: 0.08 + Math.sin(t * 2) * 0.03 }); }
    c.restore();
    const ret = seg(t, w(9, 'old') - 0.1, tB + 0.4);
    if (ret > 0) hand(c, 'July 11: back!', 330, 1380, { size: 70, color: C.red, progress: ret, align: 'center' });
  }

  // 10. "Nobody wanted a better taste. They wanted their Coke." headline revised; a fan hugs the OLD can
  function sceneTheirs(c, t) {
    const s0 = T[10]; paper(c, 0, 0);
    const tTh = w(10, 'they');
    c.save(); cam(c, t, s0, 1.0, 1.06, 3.0, W / 2, 1100);
    // protest sign behind
    c.save(); c.translate(780, 900 + Math.sin(t * 3) * 10); c.rotate(0.1 + Math.sin(t * 2.5) * 0.04);
    c.strokeStyle = C.cola; c.lineWidth = 18; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 600); c.stroke();
    L.inkShape(c, [[-230, -260], [230, -260], [230, 40], [-230, 40]], { fill: C.card, hatch: 0.2, seed: 41 });
    hand(c, 'WE WANT', 0, -150, { size: 74, color: C.red, align: 'center' }); hand(c, 'THE REAL', 0, -70, { size: 74, color: C.red, align: 'center' }); hand(c, 'THING', 0, 10, { size: 74, color: C.red, align: 'center' });
    c.restore();
    person(c, 380, 1050, 1.1, { t, seed: 9, hcol: C.hair, jacket: C.red, mouth: t > tTh ? 'grin' : 'flat', eyes: t > tTh ? 'closed' : 'n', hL: [-30, 360], hR: [150, 330], armsFront: true,
      prop: (g) => can(g, 60, 470, 0.72, { col: C.redD, label: 'OLD', t, seed: 42, tilt: -0.1 }) });
    c.restore();
    mono(c, 'real protest sign, Atlanta, 1985', 1040, 1478, 26, C.soft, 1, 'right');
    c.save(); c.fillStyle = 'rgba(241,231,210,0.93)'; c.fillRect(60, 240, W - 120, 280); c.restore();
    serif(c, 'a better taste', W / 2, 360, 110, C.ink);
    const sk = seg(t, tTh - 0.15, tTh + 0.2);
    if (sk > 0) L.pencilStroke(c, [[130, 330], [950, 338]], { color: C.red, width: 10, progress: sk, seed: 44 });
    const wr = seg(t, w(10, 'their') - 0.15, w(10, 'coke') + 0.4);
    if (wr > 0) hand(c, 'their Coke.', W / 2, 480, { size: 110, color: C.red, progress: wr, align: 'center' });
  }

  const SCENES = [
    [0, (c, t) => sceneHook(c, t, 0, T[1])], [T[1], sceneRace], [T[2], sceneRecipe], [T[3], sceneBlind], [T[4], sceneFound],
    [T[5], sceneCalls], [T[6], sceneHoard], [T[7], sceneLetter], [T[8], sceneDayOff], [T[9], sceneDays], [T[10], sceneTheirs],
    [T[11], (c, t) => sceneHook(c, t, T[11], DURATION)],
  ];
  // transitions: a camera pan across the one sheet (a hard cut into the 'found out' shock)
  const DIRS = [[1, 0], [0, 1], [1, 0], [0, 0], [0, 1], [1, 0], [-1, 0], [0, 1], [1, 0], [0, -1], [1, 0]];

  // ---------- captions: figure-caption serif on a paper band, word by word, current word red ----------
  const CAPS = (() => {
    const out = [];
    P.forEach((p) => {
      const tx = p.text.split(/\s+/); if (tx.length !== p.words.length) console.warn('caption token mismatch', p.text);
      let g = [];
      const flush = (j) => { if (g.length) out.push({ s: g[0][1], e: j + 1 < p.words.length ? p.words[j + 1][1] : p.e + 0.25, grp: g }); g = []; };
      tx.forEach((s, j) => { const lab = s.replace(/^["“]+/, '').replace(/[.,:!?"”]+$/, ''); const wt = p.words[Math.min(j, p.words.length - 1)][1]; g.push([lab, wt]); if (g.length === 3 || /[.,:?!"”]$/.test(s)) flush(j); });
      flush(tx.length - 1);
    });
    return out;
  })();
  function captions(c, t) {
    if (t < 2.0) return;
    const cp = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!cp) return;
    const last = cp.grp[cp.grp.length - 1][1];
    if (T.some((x) => x && x > last + 0.05 && t >= x)) return;
    const size = 84; c.save(); c.font = `800 ${size}px "Newsreader"`; c.textBaseline = 'middle'; c.textAlign = 'left';
    const words = cp.grp.map((g) => g[0].toUpperCase()), gap = 22, ws = words.map((s) => c.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 140) / total), k = 0.88 + 0.12 * back(seg(t, cp.s - 0.05, cp.s + 0.12));
    c.translate(540, 1570); c.scale(sc * k, sc * k);
    c.fillStyle = 'rgba(241,231,210,0.9)'; c.fillRect(-total / 2 - 30, -62, total + 60, 124);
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
    window.H.vignette(ctx, W, HH, 0.14, '60,40,25');
    ctx.restore();
  }

  function scoreSound(k) {
    const tap = (t, g = 0.3) => k.play('tick', t, { gain: g, minor: true });
    const scratch = (t, g = 0.3) => k.play('stroke', t, { gain: g, minor: true });
    SCENES.slice(1).forEach(([s], i) => { const d = DIRS[i]; if (d[0] || d[1]) k.play('swish', s - 0.02, { dur: PAN, gain: 0.3 }); k.play('paper', s + 0.05, { gain: 0.22, minor: true }); });
    k.play('pop', 0.02, { gain: 0.4 }); scratch(w(0, '200000')); scratch(w(0, 'tests'));
    for (let i = 0; i < 15; i++) tap(T[1] + 0.1 + i * 0.17, 0.16);
    scratch(w(1, 'pepsi'));
    k.play('stamp', w(2, 'ninetynineyearold'), { gain: 0.3 }); scratch(w(2, 'swaps'), 0.45); scratch(w(2, 'swaps') + 0.2, 0.45); k.play('pop', w(2, 'sweeter'), { gain: 0.3 });
    k.play('ding', w(3, 'preferred'), { f: 'E5', gain: 0.22 });
    k.play('impact', w(4, 'found'), { gain: 0.45 });
    k.play('count', w(5, 'four'), { dur: 0.5, gain: 0.18 }); k.play('riser', w(5, 'fifteen') - 0.3, { dur: 0.6, gain: 0.2 });
    k.play('coin', w(6, 'thousand'), { gain: 0.3 }); scratch(w(6, 'san'));
    scratch(w(7, 'chief'), 0.4); scratch(w(7, 'dodo'), 0.4); k.play('stamp', w(7, 'reached'), { gain: 0.6 });
    k.play('stamp', w(8, 'day') - 0.05, { gain: 0.45 }); scratch(w(8, 'pepsi'));
    for (let i = 0; i < 26; i++) tap(w(9, 'seventynine') + i * 0.045, 0.14);
    k.play('success', w(9, 'back') - 0.05, { gain: 0.3 });
    scratch(w(10, 'they'), 0.5); scratch(w(10, 'their'), 0.4);
    k.play('pop', T[11] + 0.1, { gain: 0.35 }); scratch(w(11, 'hated')); k.play('pop', w(11, 'below'), { gain: 0.35 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W; window.VIDEO_H = HH;
})();
