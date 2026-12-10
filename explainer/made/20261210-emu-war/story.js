// ===== Data Storytelling (Lemo-Opuscar dataviz style; muted dusk-paper palette: warm grey cream, graphite ink,
// slate grey-blue + brick red pencil leads, wheat ochre; no neon), vertical 1080x1920:
// "How do you lose a war to emus? Australia did, in 1932." (the Great Emu War, Nov-Dec 1932) =====
// Uses the bundled Lemo-Opuscar dataviz engine (MIT) via window.LEMO: pencilStroke, handText, inkShape, dataDot,
// leader, ringPath, setType. Paper, pencil, emus, people and machines are drawn here. Every figure is our own.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  const L = window.LEMO;
  const FONTS = ['700 60px "Caveat"', '700 60px "Newsreader"', '500 60px "Newsreader"', '500 30px "IBM Plex Mono"'];
  try { FONTS.forEach((f) => document.fonts.load(f, 'AaZz09%·:,')); } catch (e) { /* render anyway */ }
  const fontsOk = () => { try { return FONTS.every((f) => document.fonts.check(f)); } catch (e) { return true; } };

  // ---------- BEATS: phrases.json from the Kokoro voiceover ----------
  const P = [{"s":0.25,"e":4.7,"text":"How do you lose a war to emus? Australia did, in 1932.","words":[["how",0.25],["do",0.58],["you",0.81],["lose",1.14],["a",1.58],["war",1.7],["to",2.03],["emus",2.25],["australia",2.7],["did",3.7],["in",4.03],["1932",4.25]]},{"s":5.13,"e":8.34,"text":"About twenty thousand of them had stormed the wheat fields.","words":[["about",5.13],["twenty",5.45],["thousand",5.85],["of",6.37],["them",6.5],["had",6.76],["stormed",6.96],["the",7.42],["wheat",7.62],["fields",7.94]]},{"s":8.6,"e":11.76,"text":"Farmers, many of them ex-soldiers, asked for help.","words":[["farmers",8.6],["many",9.17],["of",9.49],["them",9.66],["exsoldiers",9.98],["asked",10.79],["for",11.19],["help",11.43]]},{"s":11.95,"e":15.87,"text":"So the army sent three men, two machine guns and ten thousand bullets.","words":[["so",11.95],["the",12.09],["army",12.3],["sent",12.58],["three",12.86],["men",13.21],["two",13.42],["machine",13.63],["guns",14.12],["and",14.4],["ten",14.61],["thousand",14.82],["bullets",15.38]]},{"s":16.03,"e":19.67,"text":"First ambush? A thousand emus walked right into range.","words":[["first",16.03],["ambush",16.44],["a",16.94],["thousand",17.02],["emus",17.69],["walked",18.02],["right",18.51],["into",18.93],["range",19.26]]},{"s":20.45,"e":21.89,"text":"Then a gun jammed.","words":[["then",20.45],["a",20.86],["gun",20.97],["jammed",21.27]]},{"s":22.16,"e":24.51,"text":"The birds split into tiny groups and ran.","words":[["the",22.16],["birds",22.37],["split",22.73],["into",23.08],["tiny",23.37],["groups",23.65],["and",24.08],["ran",24.3]]},{"s":24.68,"e":29.13,"text":"After a month, the major counted nine hundred and eighty-six birds.","words":[["after",24.68],["a",25.09],["month",25.17],["the",25.59],["major",25.83],["counted",26.25],["nine",26.82],["hundred",27.15],["and",27.73],["eightysix",27.98],["birds",28.72]]},{"s":29.44,"e":31.8,"text":"Ten bullets for every single one.","words":[["ten",29.44],["bullets",29.71],["for",30.32],["every",30.58],["single",31.01],["one",31.54]]},{"s":32.47,"e":36.02,"text":"The major said emus could face machine guns like tanks.","words":[["the",32.47],["major",32.71],["said",33.11],["emus",33.42],["could",33.74],["face",34.13],["machine",34.44],["guns",35.0],["like",35.31],["tanks",35.63]]},{"s":36.94,"e":40.0,"text":"The army went home. Farmers got bounties instead.","words":[["the",36.94],["army",37.17],["went",37.47],["home",37.78],["farmers",38.09],["got",38.62],["bounties",38.85],["instead",39.46]]},{"s":40.13,"e":43.0,"text":"So did the emus really win? Tell me below.","words":[["so",40.13],["did",40.31],["the",40.58],["emus",40.85],["really",41.21],["win",41.75],["tell",42.01],["me",42.37],["below",42.55]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word) => { const x = P[i].words.find((q) => q[0] === word); if (!x) throw new Error('no word ' + word + ' in ' + i); return x[1]; };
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
  const wob = (t, f, s) => Math.sin(t * f + s) * 0.6 + Math.sin(t * f * 2.13 + s * 1.7) * 0.4;

  // ---------- palette (muted dusk paper) ----------
  const C = {
    paper: '#ECE5D6', dot: '#D8CFBE', ink: '#2B2723', soft: '#6E665C', rule: '#CFC6B5',
    blue: '#3E5C78', red: '#94362F', wheat: '#C7A464', wheatD: '#A9864A', emu: '#6A5A4B', emuD: '#4B3F35',
    neck: '#7D8E9C', skin: '#5F7384', khaki: '#8A8462', steel: '#5B5F63', earth: '#9C8467',
  };

  // ---------- paper (cached, world space) ----------
  let PAPER = null;
  function init() {
    if (PAPER) return;
    PAPER = document.createElement('canvas'); PAPER.width = W; PAPER.height = HH;
    const g = PAPER.getContext('2d');
    g.fillStyle = C.paper; g.fillRect(0, 0, W, HH);
    const nz = window.H.makeNoise(11);
    for (let y = 0; y < HH; y += 4) for (let x = 0; x < W; x += 4) {
      const v = nz.fbm2(x * 0.008, y * 0.008, 3) * 0.6 + nz.n2(x * 0.12, y * 0.035) * 0.4;
      g.fillStyle = `rgba(${v > 0 ? '255,250,240' : '90,70,50'},${Math.abs(v) * 0.09})`; g.fillRect(x, y, 4, 4);
    }
    g.fillStyle = C.dot;
    for (let x = 12; x < W; x += 36) for (let y = 12; y < HH; y += 36) g.fillRect(x - 1.3, y - 1.3, 2.6, 2.6);
  }
  function paper(c, ox, oy) {
    const x = ((ox % W) + W) % W, y = ((oy % HH) + HH) % HH;
    c.save(); c.beginPath(); c.rect(-60, -60, W + 120, HH + 120); c.clip();
    for (const dx of [-W, 0, W]) for (const dy of [-HH, 0, HH]) c.drawImage(PAPER, x + dx, y + dy);
    c.restore();
  }

  // ---------- text helpers (font-safe cache keys) ----------
  const hand = (c, s, x, y, o = {}) => L.handText(c, s, x, y, { weight: fontsOk() ? 700 : '700 ', ...o });
  function serif(c, s, x, y, size, col = C.ink, a = 1, align = 'center', weight = 700) {
    c.save(); c.globalAlpha *= a; c.font = `${weight} ${size}px "Newsreader"`; c.fillStyle = col; c.textAlign = align; c.textBaseline = 'alphabetic';
    let sz = size; while (c.measureText(s).width > W - 100 && sz > 30) { sz -= 4; c.font = `${weight} ${sz}px "Newsreader"`; }
    c.fillText(s, x, y); c.restore();
  }
  function mono(c, s, x, y, size, col = C.soft, a = 1, align = 'center') {
    c.save(); c.globalAlpha *= a; c.font = `500 ${size}px "IBM Plex Mono"`; c.fillStyle = col; c.textAlign = align; c.fillText(s, x, y); c.restore();
  }
  const fmt = (n) => Math.round(n).toLocaleString('en-US');

  // ---------- the red-blue pencil (screen space, our own small version) ----------
  function pencil(c, x, y, o = {}) {
    const { ang = 0.62, lift = 0, red = false, s = 1 } = o;
    c.save();
    c.globalAlpha = 0.22 - lift * 0.08; c.fillStyle = 'rgb(70,50,30)';
    c.translate(x + 6 + lift * 50, y + 9 + lift * 60); c.rotate(ang); c.scale(s, s);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(70, -15); c.lineTo(520, -15); c.lineTo(520, 15); c.lineTo(70, 15); c.closePath(); c.fill();
    c.restore();
    c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
    c.fillStyle = C.ink; c.beginPath(); c.moveTo(0, 0); c.lineTo(18, -4); c.lineTo(18, 4); c.closePath(); c.fill();
    c.fillStyle = '#E2C79E'; c.beginPath(); c.moveTo(16, -4); c.lineTo(70, -16); c.lineTo(70, 16); c.lineTo(16, 4); c.closePath(); c.fill();
    c.fillStyle = red ? C.red : C.blue; c.beginPath(); c.moveTo(0, 0); c.lineTo(18, -4.5); c.lineTo(18, 4.5); c.closePath(); c.fill();
    c.fillStyle = red ? C.red : C.blue; c.fillRect(70, -16, 460, 32);
    c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(70, -16, 460, 9);
    c.fillStyle = 'rgba(0,0,0,0.16)'; c.fillRect(70, 7, 460, 9);
    c.restore();
  }

  // ---------- the emu (our own design: shaggy body, long grey-blue neck, three-toed legs) ----------
  function ellPts(cx, cy, rx, ry, rot = 0, n = 40, seed = 1, rough = 0.05) {
    const out = [], cr = Math.cos(rot), sr = Math.sin(rot);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU, k = 1 + rough * (hash(seed + i * 1.3) - 0.5) * 2;
      const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
      out.push([cx + x * cr - y * sr, cy + x * sr + y * cr]);
    }
    return out;
  }
  function fillPath(c, pts, col) { c.beginPath(); c.moveTo(...pts[0]); for (const p of pts.slice(1)) c.lineTo(...p); c.closePath(); c.fillStyle = col; c.fill(); }
  // emu(c, x, y (ground point), s, o): o.t clock, o.walk phase speed, o.run (0..1), o.peck (0..1), o.look
  function emu(c, x, y, s, o = {}) {
    const t = o.t || 0, run = o.run || 0, seed = o.seed || 1, face = o.face || 1;
    const ph = (o.walk || 0) * t * TAU + seed;
    const bob = Math.sin(ph * 2) * (6 + run * 14) + Math.sin(t * 1.7 + seed) * 4; // breathing / gait
    const peck = o.peck || 0;
    c.save(); c.translate(x, y); c.scale(s * face, s);
    const by = -520 + bob, lean = run * 0.18;
    // legs (behind body)
    const leg = (side, off) => {
      const sw = Math.sin(ph + off) * (0.25 + run * 0.55) * ((o.walk || 0) > 0 ? 1 : 0);
      const hipX = side * 30 + 10, hipY = by + 150;
      const kneeX = hipX + 40 + sw * 90, kneeY = hipY + 170;
      const footX = hipX + sw * 210, footY = -Math.max(0, Math.cos(ph + off)) * (20 + run * 60) * ((o.walk || 0) > 0 ? 1 : 0);
      c.strokeStyle = C.skin; c.lineCap = 'round'; c.lineJoin = 'round';
      c.lineWidth = 30; c.beginPath(); c.moveTo(hipX, hipY); c.lineTo(kneeX, kneeY); c.stroke();
      c.lineWidth = 22; c.beginPath(); c.moveTo(kneeX, kneeY); c.lineTo(footX, footY); c.stroke();
      c.lineWidth = 11; for (const a of [-0.5, 0, 0.5]) { c.beginPath(); c.moveTo(footX, footY); c.lineTo(footX + Math.cos(a) * 62, footY + Math.sin(a) * 8 + 4); c.stroke(); }
      L.pencilStroke(c, [[hipX + 12, hipY], [kneeX + 13, kneeY], [footX + 9, footY]], { color: C.ink, width: 2.4, seed: seed + side * 7, passes: 1, wobble: 0.3 });
    };
    leg(-1, Math.PI); leg(1, 0);
    // body: shaggy oval, tail drooping left
    c.save(); c.translate(0, by); c.rotate(-lean);
    const body = ellPts(-20, 0, 270, 190, 0.08, 64, seed, 0.012);
    L.inkShape(c, body, { fill: C.emu, hatch: 0.9, seed, width: 2.6 });
    // feather locks hanging over the edge
    c.lineCap = 'round';
    for (let i = 0; i < 46; i++) {
      const a = 0.15 + (i / 46) * 2.9, r1 = hash(seed + i) * 0.25;
      const px = -20 + Math.cos(a) * 250, py = Math.sin(a) * 175;
      const sway = Math.sin(t * 3 + i * 0.7) * (4 + run * 10);
      c.strokeStyle = i % 3 ? C.emuD : '#857262'; c.lineWidth = 7 - r1 * 10;
      c.beginPath(); c.moveTo(px, py - 20); c.quadraticCurveTo(px + sway - 10, py + 30, px + sway * 1.6 - 18, py + 60 + r1 * 60); c.stroke();
    }
    for (let i = 0; i < 26; i++) { // body texture
      const px = -220 + hash(seed + i * 3.1) * 430, py = -120 + hash(seed + i * 5.7) * 220;
      c.strokeStyle = 'rgba(40,30,22,0.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(px, py); c.quadraticCurveTo(px - 8, py + 22, px - 22, py + 40); c.stroke();
    }
    c.restore();
    // neck + head
    const nx0 = 170, ny0 = by - 90;
    const hx = 250 + peck * 160 + Math.sin(t * 1.3 + seed) * 10 + run * 70, hy = by - 420 + peck * 420 + Math.sin(t * 2.1 + seed) * 8 + run * 60;
    const cx = (nx0 + hx) / 2 + 60 - peck * 40, cy = (ny0 + hy) / 2;
    const neck = L.quadPath([nx0, ny0], [cx, cy], [hx, hy], 20);
    c.strokeStyle = C.neck; c.lineCap = 'round';
    for (let i = 0; i < neck.length - 1; i++) { c.lineWidth = lerp(64, 36, i / neck.length); c.beginPath(); c.moveTo(...neck[i]); c.lineTo(...neck[i + 1]); c.stroke(); }
    L.pencilStroke(c, neck.map(([a, b], i) => [a + lerp(30, 17, i / neck.length), b]), { color: C.ink, width: 2.2, seed: seed + 3, passes: 1, wobble: 0.3 });
    // shaggy collar at the neck base
    for (let i = 0; i < 14; i++) {
      const a = -1.2 + i * 0.18, px = nx0 + Math.cos(a) * 60, py = ny0 + 30 + Math.sin(a) * 40;
      c.strokeStyle = C.emuD; c.lineWidth = 6; c.beginPath(); c.moveTo(px, py - 30); c.lineTo(px - 12 + Math.sin(t * 3 + i) * 4, py + 30); c.stroke();
    }
    // head
    const ha = Math.atan2(hy - cy, hx - cx) * 0.2 + peck * 1.1;
    c.save(); c.translate(hx, hy); c.rotate(ha);
    L.inkShape(c, ellPts(10, 0, 58, 44, 0, 28, seed + 5, 0.03), { fill: '#6F7F8C', hatch: 0.5, seed: seed + 5, width: 2.2 });
    for (let i = 0; i < 9; i++) { c.strokeStyle = C.emuD; c.lineWidth = 5; c.beginPath(); c.moveTo(-20 + i * 8, -40); c.lineTo(-26 + i * 8 + Math.sin(t * 4 + i) * 3, -58); c.stroke(); }
    fillPath(c, [[52, -14], [118, 2], [52, 14]], '#3D3A36');
    L.pencilStroke(c, [[52, 0], [114, 2]], { color: '#211e1b', width: 2, passes: 1, wobble: 0.2, seed: 2 });
    const bl = (o.blink != null ? o.blink : ((t + seed * 0.37) % 3.1 < 0.12)) ? 0.15 : 1; // blink every ~3 s
    c.fillStyle = '#E9DFC8'; c.beginPath(); c.ellipse(24, -10, 15, 15 * bl, 0, 0, TAU); c.fill();
    c.fillStyle = '#1b1714'; c.beginPath(); c.ellipse(27 + (o.look || 0) * 4, -10, 8, 8 * bl, 0, 0, TAU); c.fill();
    c.restore();
    c.restore();
  }
  // tiny emu glyph for unit charts (about 1 x 1.3 of r)
  function emuGlyph(c, x, y, r, col, t = 0, seed = 0, face = 1) {
    const st = Math.sin(t * 9 + seed) * 0.25;
    c.save(); c.translate(x, y); c.scale(face, 1);
    c.fillStyle = col; c.beginPath(); c.ellipse(-r * 0.15, -r * 0.55, r * 0.62, r * 0.42, 0.1, 0, TAU); c.fill();
    c.strokeStyle = col; c.lineCap = 'round'; c.lineWidth = r * 0.22;
    c.beginPath(); c.moveTo(r * 0.35, -r * 0.75); c.quadraticCurveTo(r * 0.55, -r * 1.2, r * 0.55, -r * 1.45); c.stroke();
    c.beginPath(); c.arc(r * 0.6, -r * 1.5, r * 0.17, 0, TAU); c.fill();
    c.lineWidth = r * 0.13;
    c.beginPath(); c.moveTo(-r * 0.05, -r * 0.2); c.lineTo(-r * 0.05 + st * r, r * 0.35); c.moveTo(r * 0.12, -r * 0.2); c.lineTo(r * 0.12 - st * r, r * 0.35); c.stroke();
    c.restore();
  }

  // ---------- people and machines (generic, non-graphic) ----------
  function person(c, x, y, s, o = {}) { // farmer / soldier: wide-brim hat, simple body
    const t = o.t || 0, arm = o.arm || 0, col = o.col || C.khaki, seed = o.seed || 1;
    const br = Math.sin(t * 1.9 + seed) * 4;
    c.save(); c.translate(x, y); c.scale(s, s);
    c.strokeStyle = C.ink; c.lineCap = 'round'; c.lineJoin = 'round';
    // legs
    c.lineWidth = 34; c.strokeStyle = '#5A5246';
    c.beginPath(); c.moveTo(-28, -300); c.lineTo(-40, 0); c.moveTo(28, -300); c.lineTo(40, 0); c.stroke();
    // torso
    const torso = [[-90, -560 + br], [90, -560 + br], [70, -290], [-70, -290]];
    L.inkShape(c, torso, { fill: col, hatch: 0.7, seed, width: 2.4 });
    // arms (right arm waves with o.arm)
    c.strokeStyle = col; c.lineWidth = 34;
    const aA = -0.2 - arm * (2.2 + Math.sin(t * 9) * 0.35);
    c.beginPath(); c.moveTo(-80, -540 + br); c.lineTo(-110, -340); c.stroke();
    c.beginPath(); c.moveTo(80, -540 + br); c.lineTo(80 + Math.sin(aA + Math.PI / 2) * 230 * -1 + 20, -540 + br + Math.cos(aA + Math.PI / 2) * -230 * -1 + 0); c.stroke();
    // head + hat
    c.fillStyle = '#C9A78A'; c.beginPath(); c.arc(0, -630 + br, 62, 0, TAU); c.fill();
    L.pencilStroke(c, L.ringPath(0, -630 + br, 62, seed, 1.02), { color: C.ink, width: 2.2, passes: 1, seed });
    const bl = ((t + seed) % 3.4 < 0.12) ? 0.2 : 1;
    c.fillStyle = C.ink; c.beginPath(); c.ellipse(-22, -628 + br, 6, 7 * bl, 0, 0, TAU); c.ellipse(22, -628 + br, 6, 7 * bl, 0, 0, TAU); c.fill();
    c.fillStyle = o.hat || '#6E6450';
    c.beginPath(); c.ellipse(0, -672 + br, 130, 24, o.tilt || 0, 0, TAU); c.fill();
    c.beginPath(); c.moveTo(-62, -676 + br); c.quadraticCurveTo(0, -770 + br, 62, -676 + br); c.fill();
    L.pencilStroke(c, [[-130, -672 + br], [130, -672 + br]], { color: C.ink, width: 2, passes: 1, seed: seed + 4 });
    c.restore();
  }
  function lewisGun(c, x, y, s, o = {}) { // generic drum-fed machine gun on a bipod, side view
    const t = o.t || 0, jam = o.jam || 0;
    c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s);
    c.strokeStyle = C.ink; c.lineCap = 'round';
    c.lineWidth = 10; c.beginPath(); c.moveTo(120, 30); c.lineTo(60, 170); c.moveTo(120, 30); c.lineTo(190, 170); c.stroke(); // bipod
    L.inkShape(c, [[-330, 20], [-120, -10], [-120, 50], [-300, 90]], { fill: '#6B5A45', hatch: 0.6, seed: 9 }); // stock
    L.inkShape(c, [[-130, -30], [300, -30], [300, 40], [-130, 40]], { fill: C.steel, hatch: 0.8, seed: 10 }); // shroud
    for (let i = 0; i < 9; i++) L.pencilStroke(c, [[-100 + i * 44, -28], [-100 + i * 44, 38]], { color: '#2f3234', width: 2, passes: 1, seed: i });
    L.inkShape(c, [[300, -8], [470, -8], [470, 14], [300, 14]], { fill: '#45494c', hatch: 0, seed: 11 }); // barrel
    c.save(); c.translate(-20, -62); c.rotate(o.spin || 0);
    L.inkShape(c, ellPts(0, 0, 130, 26, 0, 30, 4, 0.01), { fill: '#4E5256', hatch: 0.5, seed: 12 }); // pan magazine
    c.restore();
    if (jam > 0) { // jam: a red pencil ring + cross on the action
      L.pencilStroke(c, L.ringPath(-40, 0, 110, 3, 1.1), { color: C.red, width: 7, progress: jam, seed: 7 });
    }
    c.restore();
  }
  function truck(c, x, y, s, t) {
    c.save(); c.translate(x, y); c.scale(s, s);
    L.inkShape(c, [[-260, -190], [60, -190], [60, -40], [-260, -40]], { fill: '#7C7A5E', hatch: 0.7, seed: 21 });
    L.inkShape(c, [[60, -150], [180, -150], [240, -90], [240, -40], [60, -40]], { fill: '#6C6A50', hatch: 0.7, seed: 22 });
    fillPath(c, [[90, -135], [170, -135], [215, -90], [90, -90]], '#B9C3C6');
    for (const wx of [-180, 150]) { c.save(); c.translate(wx, -30); c.rotate(t * 8); c.fillStyle = '#2c2a27'; c.beginPath(); c.arc(0, 0, 48, 0, TAU); c.fill(); c.strokeStyle = '#8a857a'; c.lineWidth = 6; c.beginPath(); c.moveTo(-30, 0); c.lineTo(30, 0); c.stroke(); c.restore(); }
    c.restore();
  }
  function tankOutline(c, x, y, s, prog, col) {
    const pts = [[-300, -40], [-260, -120], [-120, -140], [-90, -220], [110, -220], [140, -140], [300, -120], [330, -40], [280, 30], [-260, 30]];
    c.save(); c.translate(x, y); c.scale(s, s);
    L.pencilStroke(c, [...pts, pts[0]], { color: col, width: 6, progress: prog, seed: 31, passes: 2 });
    L.pencilStroke(c, [[110, -190], [430, -205]], { color: col, width: 8, progress: clamp(prog * 2 - 1), seed: 32 });
    for (let i = 0; i < 6; i++) L.pencilStroke(c, L.ringPath(-220 + i * 90, 0, 30, i, 1.05), { color: col, width: 4, progress: clamp(prog * 2 - 1), seed: 40 + i });
    c.restore();
  }
  function wheat(c, x0, x1, yb, t, seed, h = 120, col = C.wheat) {
    c.lineCap = 'round';
    for (let i = 0; i < (x1 - x0) / 14; i++) {
      const x = x0 + i * 14 + hash(seed + i) * 10, hh = h * (0.7 + hash(seed + i * 2) * 0.5), sw = Math.sin(t * 1.6 + x * 0.02) * 10;
      c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.moveTo(x, yb); c.quadraticCurveTo(x + sw * 0.4, yb - hh * 0.5, x + sw, yb - hh); c.stroke();
      c.fillStyle = C.wheatD; c.beginPath(); c.ellipse(x + sw, yb - hh - 10, 6, 18, sw * 0.02, 0, TAU); c.fill();
    }
  }
  // camera: slow push + drift around (cx, cy)
  function cam(c, t, s0, z0, z1, dur, sx = 1, sy = 1, cx = W / 2, cy = HH / 2) {
    const u = clamp((t - s0) / dur), z = lerp(z0, z1, ss(u));
    c.translate(cx + Math.sin(t * 0.7) * 10 * sx, cy + Math.cos(t * 0.53) * 8 * sy); c.scale(z, z); c.translate(-cx, -cy);
  }
  function shake(c, t, t0, amp = 18) { const k = t - t0; if (k > 0 && k < 0.45) { const d = (1 - k / 0.45); c.translate(Math.sin(k * 90) * amp * d, Math.cos(k * 77) * amp * d); } }

  // ---------- scene times ----------
  const T = {
    s1: P[1].s - 0.15, s2: P[2].s - 0.15, s3: P[3].s - 0.15, s4: P[4].s - 0.15, s5: P[5].s - 0.15, s6: P[6].s - 0.15,
    s7: P[7].s - 0.15, s8: P[8].s - 0.15, s9: P[9].s - 0.15, s10: P[10].s - 0.15, s11: P[11].s - 0.15,
  };

  // 0. HOOK: the finished emu, big, in the wheat, with "THE EMUS WON" at full size from frame 0
  function sceneHook(c, t, s0, end) {
    paper(c, 0, 0);
    c.save(); cam(c, t, s0, 1.0, 1.07, end - s0, 1, 1, W / 2, 1100);
    wheat(c, 40, W - 40, 1560, t, 3, 150, '#CDB27A');
    // ground rule + mono axis like a chart baseline
    L.pencilStroke(c, [[70, 1560], [W - 70, 1560]], { color: C.ink, width: 2.4, seed: 2, passes: 1 });
    emu(c, s0 > 1 ? 520 : 470, 1560, s0 > 1 ? 0.84 : 1.12, { t, seed: 3, walk: 0, peck: 0, look: Math.sin(t * 0.8) });
    wheat(c, 40, W - 40, 1600, t, 9, 110, '#BFA068');
    c.restore();
    const ending = s0 > 1;
    if (!ending) {
      const a = 1 - seg(t, 1.55, 1.95);
      serif(c, 'THE EMUS WON', W / 2, 330, 132, C.ink, a);
      if (a > 0) L.pencilStroke(c, [[150, 360], [W - 150, 362]], { color: C.red, width: 7, seed: 5, alpha: a });
      // pinned notes land on their words
      const n1 = seg(t, w(0, 'australia') - 0.1, w(0, 'did') + 0.2);
      if (n1 > 0) { hand(c, 'Western Australia, 1932', 120, 470, { size: 60, color: C.blue, progress: n1 }); L.leader(c, [420, 490], [600, 620], { color: C.blue, progress: n1 }); }
      const n2 = seg(t, w(0, 'war') - 0.1, w(0, 'emus') + 0.2);
      if (n2 > 0) { hand(c, 'the enemy', 790, 760, { size: 62, color: C.red, progress: n2, align: 'center' }); L.pencilStroke(c, L.ringPath(770, 870, 95, 2), { color: C.red, width: 4, progress: n2, seed: 9 }); }
    } else {
      // ending: two empty cells, the question
      const q = seg(t, s0 + 0.1, s0 + 0.9);
      serif(c, 'Who won?', W / 2, 330, 130, C.ink, q);
      const boxes = [['ARMY', 290], ['EMUS', 790]];
      boxes.forEach(([lab, x], i) => {
        const p = seg(t, s0 + 0.4 + i * 0.25, s0 + 1.2 + i * 0.25);
        L.dashedCell(c, x - 170, 420, x + 170, 640, { progress: p, color: i ? C.red : C.blue, width: 6, dash: 18, gap: 12 });
        mono(c, lab, x, 560, 64, i ? C.red : C.blue, p);
      });
      const tick = seg(t, w(11, 'below') - 0.1, w(11, 'below') + 0.5);
      hand(c, '?', 790, 640, { size: 90, color: C.red, progress: tick, align: 'center' });
      pencil(c, 860 + Math.sin(t * 3) * 20, 500 + Math.cos(t * 2.3) * 16, { lift: 0.4 + Math.sin(t * 4) * 0.2, red: true, s: 0.9 });
    }
  }

  // 1. "About twenty thousand of them had stormed the wheat fields." unit chart: 1 glyph = 100 emus
  const FIELD = { x0: 110, y0: 760, x1: 970, y1: 1500 };
  const DOTS = [];
  for (let i = 0; i < 200; i++) { const col = i % 14, row = Math.floor(i / 14); DOTS.push({ gx: FIELD.x0 + 50 + col * 61, gy: FIELD.y0 + 80 + row * 47, d: hash(i * 7.7) }); }
  function sceneHerd(c, t) {
    paper(c, 0, 0);
    c.save(); cam(c, t, T.s1, 1.0, 1.05, 3.5);
    serif(c, '20,000 emus', W / 2, 420, 130, C.ink, 1);
    mono(c, '1 mark = 100 emus', W / 2, 500, 40, C.soft);
    // the wheat field as a plot box
    c.fillStyle = 'rgba(199,164,100,0.32)'; c.fillRect(FIELD.x0, FIELD.y0, FIELD.x1 - FIELD.x0, FIELD.y1 - FIELD.y0);
    L.pencilStroke(c, [[FIELD.x0, FIELD.y0], [FIELD.x1, FIELD.y0], [FIELD.x1, FIELD.y1], [FIELD.x0, FIELD.y1], [FIELD.x0, FIELD.y0]], { color: C.ink, width: 2.6, seed: 4 });
    for (let y = FIELD.y0 + 30; y < FIELD.y1; y += 46) L.pencilStroke(c, [[FIELD.x0 + 10, y], [FIELD.x1 - 10, y + 3]], { color: C.wheatD, width: 1.2, seed: y, passes: 1, alpha: 0.5 });
    const fl = seg(t, w(1, 'wheat') - 0.1, w(1, 'fields') + 0.3);
    hand(c, 'wheat fields', FIELD.x1 - 10, FIELD.y1 + 90, { size: 60, color: C.blue, align: 'right', progress: fl > 0 ? fl : 1 });
    // glyphs stream in from the left; arrival times spread from "twenty" to "stormed"
    const ta = w(1, 'twenty') - 0.15, tb = w(1, 'stormed') + 0.4;
    DOTS.forEach((d, i) => {
      const arr = lerp(ta, tb, (d.gx - FIELD.x0) / (FIELD.x1 - FIELD.x0) * 0.6 + d.d * 0.4);
      const k = eo(seg(t, arr - 0.55, arr));
      if (k <= 0) return;
      const x = lerp(-60, d.gx, k), y = d.gy + Math.sin(t * 6 + i) * 2;
      const settled = k >= 1;
      emuGlyph(c, x, y + 12, 22, settled ? C.emu : C.emuD, settled ? t * 0.3 : t, i, 1);
      if (settled && t - arr < 0.3) { c.strokeStyle = 'rgba(43,39,35,' + (0.4 * (1 - (t - arr) / 0.3)) + ')'; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, 24 + (t - arr) * 60, 0, TAU); c.stroke(); }
    });
    c.restore();
    // live counter
    const n = DOTS.filter((d) => t >= lerp(ta, tb, (d.gx - FIELD.x0) / (FIELD.x1 - FIELD.x0) * 0.6 + d.d * 0.4)).length;
    mono(c, fmt(n * 100) + ' in the crop', W / 2, 1680, 48, C.red);
  }

  // 2. "Farmers, many of them ex-soldiers, asked for help." a farmer waving at the camera, emus eating behind
  function sceneFarmer(c, t) {
    paper(c, 0, 0);
    c.save(); cam(c, t, T.s2, 1.06, 1.0, 3.3, 1, 1, W / 2, 1200);
    wheat(c, 40, W - 40, 1480, t, 13, 130);
    emu(c, 830, 1470, 0.42, { t, seed: 6, peck: 0.5 + 0.5 * Math.sin(t * 5), walk: 0, face: -1 });
    emu(c, 990, 1500, 0.36, { t, seed: 8, peck: 0.5 + 0.5 * Math.sin(t * 4 + 1), walk: 0, face: -1 });
    emu(c, 660, 1500, 0.34, { t, seed: 2, peck: 0.5 + 0.5 * Math.sin(t * 6 + 2), walk: 0, face: 1 });
    person(c, 330, 1640, 1.25, { t, arm: ss(seg(t, w(2, 'asked') - 0.4, w(2, 'asked'))), col: '#8C7A5C', seed: 4 });
    wheat(c, 40, W - 40, 1650, t, 17, 100, '#BFA068');
    c.restore();
    serif(c, 'Farmers', W / 2, 420, 130, C.ink, 1);
    const n = seg(t, w(2, 'many') - 0.1, w(2, 'exsoldiers') + 0.6);
    if (n > 0) { hand(c, 'many were ex-soldiers', 520, 560, { size: 62, color: C.blue, progress: n, align: 'center' }); L.leader(c, [380, 590], [330, 760], { color: C.blue, progress: n }); }
    const h = seg(t, w(2, 'help') - 0.15, w(2, 'help') + 0.4);
    if (h > 0) { hand(c, 'send help!', 760, 860, { size: 80, color: C.red, progress: h, align: 'center' }); }
  }

  // 3. "So the army sent three men, two machine guns and ten thousand bullets." pictogram tally
  function sceneArmy(c, t) {
    paper(c, 0, 0);
    c.save(); cam(c, t, T.s3, 1.0, 1.04, 4.0);
    serif(c, 'The army sends:', W / 2, 400, 110, C.ink, 1);
    const k3 = w(3, 'three'), k2 = w(3, 'two'), k1 = w(3, 'ten');
    const pre = 1 - seg(t, k2, k2 + 0.4);
    if (pre > 0) { c.save(); c.globalAlpha = pre; for (let i = 0; i < 3; i++) if (t < k3 + i * 0.1) L.dashedCell(c, 190 + i * 150, 560, 310 + i * 150, 880, { color: C.soft, width: 3, dash: 14, gap: 10 }); c.restore(); }
    for (let i = 0; i < 2; i++) if (t < k2 + i * 0.12) L.dashedCell(c, 160 + i * 380, 980, 500 + i * 380, 1170, { color: C.soft, width: 3, dash: 14, gap: 10 });
    // three men
    for (let i = 0; i < 3; i++) { const p = back(seg(t, k3 - 0.15 + i * 0.1, k3 + 0.25 + i * 0.1)); if (p <= 0) continue; person(c, 250 + i * 150, 870, 0.42 * p, { t, col: C.khaki, hat: '#5E5A3F', seed: 10 + i, tilt: 0.06 }); }
    mono(c, '3 men', 900, 760, 56, C.ink, seg(t, k3, k3 + 0.3), 'right');
    // two guns
    for (let i = 0; i < 2; i++) { const p = back(seg(t, k2 - 0.15 + i * 0.12, k2 + 0.25 + i * 0.12)); if (p <= 0) continue; lewisGun(c, 330 + i * 380, 1080, 0.48 * p, { t }); }
    mono(c, '2 machine guns', W / 2, 1230, 56, C.ink, seg(t, k2, k2 + 0.3));
    // 10,000 bullets: a 100 x 100 grid of tiny marks filling in rows
    const gx = 140, gy = 1290, cell = 8;
    const fill = seg(t, k1 - 0.1, w(3, 'bullets') + 0.3);
    c.fillStyle = 'rgba(43,39,35,0.10)'; c.fillRect(gx - 6, gy - 6, 100 * cell + 12, 30 * cell + 12);
    const rows = Math.floor(fill * 30);
    c.fillStyle = '#7A6A4C';
    for (let r = 0; r < rows; r++) for (let q = 0; q < 100; q++) c.fillRect(gx + q * cell + 1, gy + r * cell + 1, cell - 3, cell - 3.2);
    if (fill > 0 && fill < 1) { const r = rows, part = Math.floor((fill * 30 - rows) * 100); for (let q = 0; q < part; q++) c.fillRect(gx + q * cell + 1, gy + r * cell + 1, cell - 3, cell - 3.2); }
    c.restore();
    if (fill > 0) mono(c, fmt(fill * 10000) + ' bullets', W / 2, 1640, 64, C.red);
  }

  // 4. "First ambush? A thousand emus walked right into range." top-down map: a waterhole, a gun post, a range ring
  const AMB = [];
  for (let i = 0; i < 100; i++) { const a = hash(i * 3.3) * TAU, r = 60 + Math.sqrt(hash(i * 9.1)) * 220; AMB.push({ sx: -200 + hash(i * 1.7) * 300, sy: 600 + hash(i * 2.9) * 1000, tx: 560 + Math.cos(a) * r, ty: 1080 + Math.sin(a) * r * 0.8, d: hash(i * 4.4), a }); }
  const GUN = [560, 1560];
  function ambushMap(c, t, mode) {
    paper(c, 0, 0);
    // waterhole
    L.inkShape(c, ellPts(560, 1080, 170, 110, 0.1, 36, 4, 0.08), { fill: '#9FB0B5', hatch: 0.4, seed: 4 });
    hand(c, 'waterhole', 560, 1100, { size: 50, color: C.blue, align: 'center' });
    // range ring from the gun post
    const ringR = 560;
    c.save(); c.setLineDash([16, 14]); c.strokeStyle = mode === 'scatter' ? 'rgba(148,54,47,0.35)' : 'rgba(148,54,47,0.75)'; c.lineWidth = 4;
    c.beginPath(); c.arc(GUN[0], GUN[1], ringR, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); c.restore();
    mono(c, 'gun range', GUN[0] + 330, GUN[1] - 420, 40, C.red);
    // gun post marker
    L.inkShape(c, [[GUN[0] - 50, GUN[1] - 30], [GUN[0] + 50, GUN[1] - 30], [GUN[0] + 50, GUN[1] + 30], [GUN[0] - 50, GUN[1] + 30]], { fill: C.khaki, hatch: 0.6, seed: 8 });
    L.pencilStroke(c, [[GUN[0], GUN[1] - 30], [GUN[0] + 20, GUN[1] - 110]], { color: C.ink, width: 6, seed: 3 });
  }
  function sceneAmbush(c, t) {
    c.save(); cam(c, t, T.s4, 1.0, 1.06, 4.3, 1, 1, W / 2, 1150);
    ambushMap(c, t, 'walk');
    const t0 = w(4, 'thousand') - 0.3, t1 = w(4, 'range') + 0.2;
    AMB.forEach((d, i) => {
      const k = eio(seg(t, t0 + d.d * 0.8, t1 - 0.3 + d.d * 0.4));
      const x = lerp(d.sx, d.tx, k), y = lerp(d.sy, d.ty, k) + Math.sin(t * 7 + i) * 2;
      emuGlyph(c, x, y, 20, C.emu, k < 1 ? t : t * 0.2, i, d.tx > d.sx ? 1 : -1);
    });
    c.restore();
    serif(c, 'First ambush', W / 2, 400, 120, C.ink, 1);
    mono(c, '~1,000 emus · 1 mark = 10', W / 2, 480, 40, C.soft);
    const inr = seg(t, w(4, 'range') - 0.1, w(4, 'range') + 0.4);
    if (inr > 0) hand(c, 'in range!', 820, 700, { size: 74, color: C.red, progress: inr, align: 'center' });
  }

  // 5. "Then a gun jammed." punch in on the gun, red ring, stamp
  function sceneJam(c, t) {
    paper(c, 0, 0);
    const tj = w(5, 'jammed');
    c.save(); cam(c, t, T.s5, 1.08, 1.0, 1.8, 1, 1, W / 2, 1000); shake(c, t, tj, 22);
    lewisGun(c, 520, 1000, 1.25, { t, jam: seg(t, tj - 0.05, tj + 0.35), rot: -0.06, spin: t < tj ? t * 6 : tj * 6 + Math.sin((t - tj) * 30) * 0.05 * Math.max(0, 1 - (t - tj) * 3) });
    // tiny emus in the distance, freezing, then turning
    for (let i = 0; i < 9; i++) emuGlyph(c, 170 + i * 95, 1420 + (i % 2) * 30, 26, C.emu, t < tj ? t : tj, i, t < tj + 0.3 ? -1 : 1);
    c.restore();
    const s = back(seg(t, tj - 0.05, tj + 0.25));
    if (s > 0) {
      c.save(); c.translate(W / 2, 640); c.rotate(-0.12); c.scale(s, s);
      c.strokeStyle = C.red; c.lineWidth = 9; c.strokeRect(-330, -95, 660, 170);
      serif(c, 'JAMMED', 0, 50, 130, C.red, 1);
      c.restore();
    }
    serif(c, 'Day 3', W / 2, 400, 90, C.soft, 1, 'center', 500);
  }

  // 6. "The birds split into tiny groups and ran." the cluster explodes into small groups leaving the ring
  function sceneScatter(c, t) {
    c.save(); cam(c, t, T.s6, 1.06, 1.0, 2.4, 1, 1, W / 2, 1150);
    ambushMap(c, t, 'scatter');
    const t0 = w(6, 'split') - 0.2;
    AMB.forEach((d, i) => {
      const grp = Math.floor(d.a / TAU * 9), ga = (grp + 0.5) / 9 * TAU, k = eo(seg(t, t0 + (grp % 3) * 0.12, t0 + 1.6 + (grp % 3) * 0.12));
      const dist = k * 470, jit = (hash(i * 5.5) - 0.5) * 70;
      const x = d.tx + Math.cos(ga) * dist + Math.cos(ga + 1.57) * jit * k, y = d.ty + Math.sin(ga) * dist * 0.85 + Math.sin(ga + 1.57) * jit * k;
      emuGlyph(c, x, y, 20, C.emu, t * 1.6, i, Math.cos(ga) >= 0 ? 1 : -1);
    });
    c.restore();
    serif(c, 'Tiny groups', W / 2, 400, 120, C.ink, 1);
    const r = seg(t, w(6, 'ran') - 0.1, w(6, 'ran') + 0.4);
    if (r > 0) hand(c, 'too fast to aim', W / 2, 520, { size: 64, color: C.blue, progress: r, align: 'center' });
  }

  // 7. "After a month, the major counted nine hundred and eighty-six birds." a dot series by day, then the total
    function sceneCount(c, t) {
    paper(c, 0, 0);
    c.save(); cam(c, t, T.s7, 1.0, 1.05, 4.6);
    serif(c, 'After a month', W / 2, 400, 120, C.ink, 1);
    mono(c, 'his count, Nov 13 – Dec 10, 1932', W / 2, 480, 36, C.soft);
    // a unit chart: one mark per emu in his count, filling row by row as the count rises
    const cols = 29, cell = 21, gx = (W - cols * cell) / 2, gy = 600;
    const cntF = 986 * clamp(seg(t, w(7, 'month') - 0.1, w(7, 'eightysix') + 0.3));
    c.fillStyle = 'rgba(43,39,35,0.07)'; c.fillRect(gx - 10, gy - 10, cols * cell + 20, Math.ceil(986 / cols) * cell + 20);
    for (let i = 0; i < Math.floor(cntF); i++) {
      const x = gx + (i % cols) * cell + cell / 2, y = gy + Math.floor(i / cols) * cell + cell / 2, fr = (cntF - i) / 986 * 3.4;
      c.fillStyle = fr < 0.15 ? C.red : '#9C7B5E'; c.beginPath(); c.arc(x, y, fr < 0.1 ? 10 : 8.5, 0, TAU); c.fill();
    }
    mono(c, '1 dot = 1 emu', W / 2, gy + Math.ceil(986 / cols) * cell + 60, 38, C.soft);
    c.restore();
    const cnt = Math.round(986 * clamp(seg(t, w(7, 'month') - 0.1, w(7, 'eightysix') + 0.3)));
    if (cnt > 0) {
      c.save(); c.font = '700 220px "Newsreader"'; c.fillStyle = C.red; c.textAlign = 'center'; c.fillText(fmt(cnt), W / 2, 1560); c.restore();
      mono(c, 'emus killed, by his count', W / 2, 1625, 40, C.soft);
    }
  }

  // 8. "Ten bullets for every single one." encoding morph: one emu = ten bullets
  function sceneRatio(c, t) {
    paper(c, 0, 0);
    c.save(); cam(c, t, T.s8, 1.04, 1.0, 3.0, 1, 1, W / 2, 1000);
    const t10 = w(8, 'ten');
    emu(c, 300, 1350, 0.62, { t, seed: 11, walk: 0, look: 1 });
    // ten bullets landing one by one in a column
    for (let i = 0; i < 10; i++) {
      const p = back(seg(t, t10 - 0.1 + i * 0.13, t10 + 0.15 + i * 0.13)); if (p <= 0) continue;
      const x = 680 + (i % 2) * 150, y = 780 + Math.floor(i / 2) * 120;
      c.save(); c.translate(x, y); c.scale(p, p); c.rotate(-1.2);
      fillPath(c, [[-60, -16], [30, -16], [60, 0], [30, 16], [-60, 16]], '#A78A4F');
      L.pencilStroke(c, [[-60, -16], [30, -16], [60, 0], [30, 16], [-60, 16], [-60, -16]], { color: C.ink, width: 2.2, seed: i, passes: 1 });
      c.restore();
    }
    c.restore();
    const r = seg(t, w(8, 'every') - 0.1, w(8, 'one') + 0.3);
    serif(c, '10 : 1', W / 2, 470, 170, C.red, 1);
    if (r > 0) hand(c, 'bullets per emu', W / 2, 590, { size: 66, color: C.blue, progress: r, align: 'center' });
  }

  // 9. "The major said emus could face machine guns like tanks." the emu runs; a tank outline is drawn around it
  function sceneTank(c, t) {
    const dx = (t - T.s9) * 26;
    paper(c, -dx, 0);
    c.save(); cam(c, t, T.s9, 1.0, 1.06, 4.4, 1, 1, W / 2, 1150);
    // dust puffs trailing
    for (let i = 0; i < 8; i++) { const k = ((t * 1.4 + i / 8) % 1); c.fillStyle = `rgba(156,132,103,${0.35 * (1 - k)})`; c.beginPath(); c.arc(320 - k * 260, 1470 - k * 30 + (i % 3) * 10, 30 + k * 50, 0, TAU); c.fill(); }
    L.pencilStroke(c, [[60, 1500], [W - 60, 1500]], { color: C.ink, width: 2.4, seed: 12, passes: 1 });
    emu(c, 560, 1500, 0.9, { t, seed: 13, walk: 1.8, run: 1, look: 1 });
    const tp = seg(t, w(9, 'like') - 0.15, w(9, 'tanks') + 0.5);
    if (tp > 0) tankOutline(c, 560, 1180, 1.2, tp, C.red);
    c.restore();
    serif(c, '“the invulnerability', W / 2, 360, 104, C.ink, 1); serif(c, 'of tanks”', W / 2, 480, 104, C.ink, 1);
    mono(c, 'Maj. G.P.W. Meredith, 1932', W / 2, 560, 38, C.soft);
  }

  // 10. "The army went home. Farmers got bounties instead." truck leaves; bar chart, the bounty bar breaks the frame
  function sceneBounty(c, t) {
    paper(c, 0, 0);
    c.save(); cam(c, t, T.s10, 1.0, 1.04, 3.2);
    const th = w(10, 'home'), tb = w(10, 'bounties');
    // truck drives off to the right
    const tx = 300 + eio(seg(t, th - 0.6, th + 0.8)) * 1000;
    truck(c, tx, 830, 0.7, t);
    // bars: army count vs bounties claimed in 6 months of 1934
    const bx = 220, by = 1450, maxH = 700;
    const armyH = maxH * 986 / 57034 * 8; // drawn ~8x taller so it is visible; labelled with its value
    L.pencilStroke(c, [[120, by], [960, by]], { color: C.ink, width: 2.6, seed: 13, passes: 1 });
    L.inkShape(c, [[bx, by], [bx + 220, by], [bx + 220, by - armyH], [bx, by - armyH]], { fill: '#B48A6A', hatch: 0.6, seed: 14 });
    mono(c, '986', bx + 110, by - armyH - 20, 52, C.ink); mono(c, 'army, 1932', bx + 110, by + 56, 38, C.soft);
    const bp = eo(seg(t, tb - 0.2, tb + 0.6)), bh = (maxH + 150) * bp;
    if (bp > 0) {
      L.inkShape(c, [[600, by], [820, by], [820, by - bh], [600, by - bh]], { fill: C.red, hatch: 0.6, seed: 15 });
      if (bp > 0.95) { // the torn edge where it breaks out of the plot box
        L.pencilStroke(c, [[560, by - maxH], [600, by - maxH - 12], [640, by - maxH + 6], [700, by - maxH - 10], [760, by - maxH + 8], [860, by - maxH - 6]], { color: C.ink, width: 3, seed: 16 });
      }
      mono(c, '57,034', 710, by - bh - 24, 60, C.red, seg(t, tb + 0.3, tb + 0.6)); mono(c, 'bounties, 1934', 710, by + 56, 38, C.soft);
    }
    c.restore();
    serif(c, 'Plan B', W / 2, 400, 130, C.ink, 1);
  }

  const SCENES = [
    [0, (c, t) => sceneHook(c, t, 0, T.s1)], [T.s1, sceneHerd], [T.s2, sceneFarmer], [T.s3, sceneArmy], [T.s4, sceneAmbush],
    [T.s5, sceneJam], [T.s6, sceneScatter], [T.s7, sceneCount], [T.s8, sceneRatio], [T.s9, sceneTank], [T.s10, sceneBounty],
    [T.s11, (c, t) => sceneHook(c, t, T.s11, DURATION)],
  ];
  // transitions are a camera pan across the one sheet: the old shot slides out, the next one slides in
  const PAN = 0.42, DIRS = [[1, 0], [0, 1], [1, 0], [0, 1], [-1, 0], [0, -1], [1, 0], [0, 1], [-1, 0], [1, 0], [0, 1]];
  function explainer(ctx, Wc, Hc, t) {
    init();
    ctx.save(); ctx.scale(Wc / W, Hc / HH);
    let i = 0; while (i < SCENES.length - 1 && t >= SCENES[i + 1][0]) i++;
    const u = i > 0 ? (t - SCENES[i][0]) / PAN : 1;
    if (u < 1 && i > 0) {
      const e = eio(u), [dx, dy] = DIRS[(i - 1) % DIRS.length];
      ctx.save(); ctx.translate(-dx * W * e, -dy * HH * e); SCENES[i - 1][1](ctx, t); ctx.restore();
      ctx.save(); ctx.translate(dx * W * (1 - e), dy * HH * (1 - e)); SCENES[i][1](ctx, t); ctx.restore();
    } else { ctx.save(); SCENES[i][1](ctx, t); ctx.restore(); }
    ctx.restore();
  }

  function scoreSound(k) {
    const tap = (t, g = 0.3) => k.play('tick', t, { gain: g, minor: true });
    const scratch = (t, g = 0.3) => k.play('stroke', t, { gain: g, minor: true });
    const pan = (t) => { k.play('swish', t - 0.05, { dur: 0.42, gain: 0.32 }); k.play('paper', t, { gain: 0.25, minor: true }); };
    k.noise(0, { dur: DURATION, color: 'pink', filter: 'bandpass', f: 900, gain: 0.02, a: 0.4 }); // dry wind
    SCENES.slice(1).forEach(([s]) => pan(s));
    scratch(w(0, 'war')); scratch(w(0, 'australia'));
    for (let i = 0; i < 14; i++) tap(w(1, 'twenty') + i * 0.17, 0.18);
    scratch(w(1, 'wheat'));
    scratch(w(2, 'many')); k.play('pop', w(2, 'help'), { gain: 0.4 });
    k.play('pop', w(3, 'three'), { gain: 0.35 }); k.play('pop', w(3, 'two'), { gain: 0.35 });
    for (let i = 0; i < 10; i++) tap(w(3, 'ten') + i * 0.08, 0.2);
    scratch(w(3, 'bullets'));
    for (let i = 0; i < 10; i++) tap(w(4, 'thousand') + i * 0.2, 0.15);
    scratch(w(4, 'range'));
    k.play('click', w(5, 'jammed') - 0.02, { gain: 0.8 }); k.play('thud', w(5, 'jammed'), { gain: 0.6 }); k.play('stamp', w(5, 'jammed') + 0.05, { gain: 0.6 });
    k.play('whoosh', w(6, 'split') - 0.1, { dur: 0.7, gain: 0.4 });
    for (let i = 0; i < 12; i++) tap(w(6, 'split') + 0.2 + i * 0.12, 0.14);
    for (let i = 0; i < 20; i++) tap(w(7, 'month') + i * 0.17, 0.12);
    k.play('count', w(7, 'counted'), { dur: 1.6, gain: 0.25 }); k.play('ding', w(7, 'eightysix') + 0.3, { f: 'C5', gain: 0.2 });
    for (let i = 0; i < 10; i++) k.play('tock', w(8, 'ten') + i * 0.13, { gain: 0.22, minor: true });
    k.play('stamp', w(8, 'one'), { gain: 0.4 });
    for (let i = 0; i < 9; i++) k.play('thud', T.s9 + 0.2 + i * 0.28, { gain: 0.16, minor: true }); // running feet
    scratch(w(9, 'like')); k.play('impact', w(9, 'tanks'), { gain: 0.5 });
    k.play('whoosh', w(10, 'home') - 0.5, { dur: 1.0, gain: 0.3 });
    k.play('riser', w(10, 'bounties') - 0.5, { dur: 0.6, gain: 0.3 }); k.play('slap', w(10, 'bounties') + 0.4, { gain: 0.5 });
    scratch(T.s11 + 0.4); scratch(T.s11 + 0.65); k.play('pop', w(11, 'below'), { gain: 0.4 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W; window.VIDEO_H = HH;
})();
