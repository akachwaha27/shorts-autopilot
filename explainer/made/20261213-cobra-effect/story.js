// ================= 1930s Rubber Hose Cartoon (warm paper greys), vertical 1080x1920: "Why did paying for dead cobras make more cobras?" =================
// The Cobra Effect (Horst Siebert 2001; Friends of Snakes Society 2025 found no record of Delhi cobra breeding) and the real 1902
// Hanoi rat bounty (1 cent per tail; 20,112 tails on June 21 1902; tailless rats; rat farms; Michael Vann's archive work).
// Style grammar: Lemo-Opuscar "1930s Rubber Hose Cartoon" STYLE.md. All drawing code, characters and layouts are original.
// Unattended run: no storyboard step.
(function () {
  const W0 = 1080, H0 = 1920, TAU = Math.PI * 2;
  const PH = [{"s":0.25,"e":3.12,"text":"Why would paying you for dead cobras make more cobras?","words":[["why",0.25],["would",0.45],["paying",0.77],["you",1.16],["for",1.36],["dead",1.55],["cobras",1.81],["make",2.2],["more",2.46],["cobras",2.72]]},{"s":3.62,"e":4.93,"text":"That's the Cobra Effect.","words":[["thats",3.62],["the",3.96],["cobra",4.17],["effect",4.52]]},{"s":5.22,"e":8.78,"text":"The story goes: British-ruled Delhi paid cash per dead cobra.","words":[["the",5.22],["story",5.44],["goes",5.8],["britishruled",6.09],["delhi",6.96],["paid",7.33],["cash",7.62],["per",7.91],["dead",8.13],["cobra",8.42]]},{"s":8.97,"e":11.65,"text":"So people bred cobras. At home. For money.","words":[["so",8.97],["people",9.13],["bred",9.64],["cobras",9.97],["at",10.48],["home",10.65],["for",10.98],["money",11.23]]},{"s":12.62,"e":14.96,"text":"Officials caught on and cancelled the reward.","words":[["officials",12.62],["caught",13.17],["on",13.54],["and",13.67],["cancelled",13.85],["the",14.41],["reward",14.59]]},{"s":15.07,"e":16.71,"text":"So breeders let their snakes go.","words":[["so",15.07],["breeders",15.2],["let",15.7],["their",15.89],["snakes",16.21],["go",16.59]]},{"s":17.35,"e":18.06,"text":"The twist?","words":[["the",17.35],["twist",17.61]]},{"s":18.69,"e":22.43,"text":"A 2025 search found no record it ever happened.","words":[["a",18.69],["2025",18.79],["search",19.19],["found",19.77],["no",20.27],["record",20.46],["it",21.05],["ever",21.25],["happened",21.64]]},{"s":23.34,"e":26.79,"text":"But in 1902, Hanoi really did it. With rats.","words":[["but",23.34],["in",23.65],["1902",23.86],["hanoi",24.28],["really",24.8],["did",25.43],["it",25.74],["with",25.95],["rats",26.37]]},{"s":27.21,"e":28.44,"text":"One cent per rat tail.","words":[["one",27.21],["cent",27.42],["per",27.71],["rat",27.93],["tail",28.15]]},{"s":28.56,"e":31.52,"text":"One June day, over twenty thousand tails came in.","words":[["one",28.56],["june",28.79],["day",29.09],["over",29.32],["twenty",29.62],["thousand",30.08],["tails",30.69],["came",31.07],["in",31.37]]},{"s":31.64,"e":34.49,"text":"Then inspectors spotted live rats with no tails.","words":[["then",31.64],["inspectors",31.92],["spotted",32.64],["live",33.14],["rats",33.42],["with",33.71],["no",33.99],["tails",34.13]]},{"s":34.66,"e":37.39,"text":"Catchers snipped the tail and let the rat go breed.","words":[["catchers",34.66],["snipped",35.19],["the",35.66],["tail",35.86],["and",36.12],["let",36.32],["the",36.52],["rat",36.72],["go",36.92],["breed",37.05]]},{"s":38.16,"e":39.77,"text":"Some even ran rat farms.","words":[["some",38.16],["even",38.5],["ran",38.83],["rat",39.09],["farms",39.34]]},{"s":39.87,"e":42.1,"text":"So be honest: would you breed the cobras?","words":[["so",39.87],["be",40.01],["honest",40.15],["would",40.57],["you",40.92],["breed",41.13],["the",41.48],["cobras",41.68]]}];
  const w = (i, word, n = 0) => { const xs = PH[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const PS = (i) => PH[i].s, PE = (i) => PH[i].e;
  const DURATION = +(PH[PH.length - 1].e + 1.0).toFixed(2);
  const BEATS = PH.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const clamp = H.clamp, back = H.ease.back, eo = H.ease.out, eio = H.ease.inOut, lerp = H.lerp;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const pop = (t, a, d = 0.25) => (t < a ? 0 : back(seg(t, a, a + d)));
  // warm paper greys: 6 background steps + character white and ink
  const G = { ink: '#0e0d0c', white: '#faf7ef', g1: '#d8d2c5', g2: '#bfb8aa', g3: '#a59e90', g4: '#8b8477', g5: '#6f695e', g6: '#544f47', dark: '#252320', shade: '#dcd6ca' };
  const F = { title: (s) => `400 ${s}px "Shrikhand"`, caps: (s) => `400 ${s}px "Limelight"`, card: (s) => `400 ${s}px "IM Fell English SC"` };
  try { [F.title(120), F.caps(80), F.card(48)].forEach((f) => document.fonts.load(f, 'AaZz09?!,.')); } catch (e) { /* render anyway */ }
  const LW = 6;
  const cache = (() => { const m = {}; return (k, f) => m[k] || (m[k] = f()); })();
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const vnoise = (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u); };
  const BEAT = 0.5; // 120 bpm: one beat = 12 frames at 24 fps
  const breathe = (tq) => Math.cos(TAU * tq / BEAT);
  let BOIL = 0, TQ = 0;

  // ---------------- ink primitives (line boil: 3 drawings at 12 fps) ----------------
  const bj = (p, k) => { const a = 1.4, h1 = hash(p[0] * 0.031 + p[1] * 0.017 + k * 3.7 + BOIL * 19.3), h2 = hash(p[0] * 0.023 - p[1] * 0.029 + k * 5.1 + BOIL * 7.9); return [p[0] + (h1 - 0.5) * 2 * a, p[1] + (h2 - 0.5) * 2 * a]; };
  function smoothClosed(c, pts) {
    const n = pts.length; c.moveTo((pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2);
    for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; c.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
    c.closePath();
  }
  function smoothOpen(c, pts) {
    c.moveTo(pts[0][0], pts[0][1]);
    if (pts.length === 2) { c.lineTo(pts[1][0], pts[1][1]); return; }
    for (let i = 1; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; const m = i === pts.length - 2 ? b : [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.quadraticCurveTo(a[0], a[1], m[0], m[1]); }
  }
  const ellP = (cx, cy, rx, ry, n = 30, f) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * TAU, k = f ? f(a) : 1; p.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); } return p; };
  function blob(c, pts, fill, lw = LW, boil = true) {
    const q = boil ? pts.map((p, i) => bj(p, i)) : pts;
    c.beginPath(); smoothClosed(c, q); c.fillStyle = fill; c.fill();
    if (lw) { c.lineJoin = 'round'; c.lineWidth = lw; c.strokeStyle = G.ink; c.stroke(); }
  }
  function poly(c, pts, fill, lw = LW) { const q = pts.map((p, i) => bj(p, i + 7)); c.beginPath(); q.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fillStyle = fill; c.fill(); if (lw) { c.lineJoin = 'round'; c.lineWidth = lw; c.strokeStyle = G.ink; c.stroke(); } }
  function tube(c, pts, wd, fill, lw = LW) {
    const q = pts.map((p, i) => bj(p, i + 40));
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); smoothOpen(c, q); c.strokeStyle = G.ink; c.lineWidth = wd + lw * 2; c.stroke();
    c.beginPath(); smoothOpen(c, q); c.strokeStyle = fill; c.lineWidth = wd; c.stroke();
  }
  function line(c, pts, lw = LW, col = G.ink) { const q = pts.map((p, i) => bj(p, i + 90)); c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); smoothOpen(c, q); c.strokeStyle = col; c.lineWidth = lw; c.stroke(); }
  const bez = (a, cp, b, n = 14) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; o.push([u * u * a[0] + 2 * u * t * cp[0] + t * t * b[0], u * u * a[1] + 2 * u * t * cp[1] + t * t * b[1]]); } return o; };
  const bez3 = (a, b, cc, d, n = 18) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; o.push([u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * cc[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * cc[1] + t * t * t * d[1]]); } return o; };
  function pieEye(c, x, y, rx, ry, lx = 0, ly = 0, blink = 0, lid = G.white) {
    const e = ellP(x, y, rx, ry, 22);
    c.save(); blob(c, e, G.white, LW * 0.8);
    c.beginPath(); smoothClosed(c, e.map((p, i) => bj(p, i))); c.clip();
    const px = x + lx * rx * 0.3, py = y + ly * ry * 0.22 + ry * 0.12, prx = rx * 0.64, pry = ry * 0.74;
    c.beginPath(); c.ellipse(px, py, prx, pry, 0, 0, TAU); c.fillStyle = G.ink; c.fill();
    c.beginPath(); c.ellipse(px, py, prx, pry, 0, 0, TAU); c.clip();
    c.beginPath(); c.moveTo(px, py); c.arc(px, py, prx * 1.3, -1.25, -0.72); c.closePath(); c.fillStyle = G.white; c.fill();
    c.restore();
    if (blink > 0) {
      c.save(); c.beginPath(); smoothClosed(c, e); c.clip();
      c.fillStyle = lid; c.fillRect(x - rx * 1.2, y - ry * 1.2, rx * 2.4, ry * 2.4 * blink);
      c.beginPath(); c.moveTo(x - rx * 1.2, y - ry * 1.2 + ry * 2.4 * blink); c.lineTo(x + rx * 1.2, y - ry * 1.2 + ry * 2.4 * blink); c.lineWidth = LW * 0.8; c.strokeStyle = G.ink; c.stroke();
      c.restore();
    }
  }
  function xEye(c, x, y, r) { line(c, [[x - r, y - r], [x + r, y + r]], LW * 1.2); line(c, [[x + r, y - r], [x - r, y + r]], LW * 1.2); }
  const blinkAt = (tq, seed) => { const per = 2.6 + hash(seed) * 1.4, ph = (tq + hash(seed + 3) * per) % per; return ph < 0.17 ? Math.sin(ph / 0.17 * Math.PI) : 0; };
  function glove(c, x, y, r, ang) {
    c.save(); c.translate(x, y); c.rotate(ang);
    const parts = [[0, 0, r], [r * 0.85, -r * 0.55, r * 0.42], [r * 1.02, 0, r * 0.44], [r * 0.85, r * 0.55, r * 0.42], [-r * 0.1, -r * 0.92, r * 0.38]];
    const cuff = [[-r * 1.45, -r * 0.75], [-r * 0.65, -r * 0.6], [-r * 0.65, r * 0.6], [-r * 1.45, r * 0.75]];
    c.lineJoin = 'round';
    c.beginPath(); parts.forEach(([a, b, rr]) => { c.moveTo(a + rr, b); c.arc(a, b, rr, 0, TAU); }); c.moveTo(...cuff[0]); cuff.forEach((p) => c.lineTo(...p)); c.closePath();
    c.lineWidth = LW * 2; c.strokeStyle = G.ink; c.stroke(); c.fillStyle = G.white; c.fill();
    c.lineWidth = LW * 0.5; c.beginPath(); c.moveTo(-r * 1.05, -r * 0.62); c.lineTo(-r * 1.05, r * 0.62); c.stroke();
    for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(-r * 0.35, i * r * 0.28); c.lineTo(r * 0.25, i * r * 0.32); c.stroke(); }
    c.restore();
  }
  function shoe(c, x, y, s = 1, dir = 1) {
    blob(c, ellP(x + dir * 14 * s, y, 52 * s, 27 * s, 20), G.ink, LW);
    c.beginPath(); c.ellipse(x + dir * 34 * s, y - 9 * s, 11 * s, 6 * s, -0.3 * dir, 0, TAU); c.fillStyle = G.white; c.fill();
  }
  const rrectPath = (c, x, y, wd, h, r) => { c.moveTo(x + r, y); c.lineTo(x + wd - r, y); c.quadraticCurveTo(x + wd, y, x + wd, y + r); c.lineTo(x + wd, y + h - r); c.quadraticCurveTo(x + wd, y + h, x + wd - r, y + h); c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath(); };
  const boxP = (x, y, wd, h) => [[x, y], [x + wd, y], [x + wd, y + h], [x, y + h]];

  // ---------------- type ----------------
  function title(c, str, x, y, size, k = 1, o = {}) {
    if (k <= 0.01) return;
    c.save(); c.translate(x, y); c.scale(k, k); if (o.rot) c.rotate(o.rot);
    c.font = F.title(size); c.textBaseline = 'middle'; c.lineJoin = 'round';
    const chars = [...str], ws = chars.map((ch) => c.measureText(ch).width), tot = ws.reduce((a, b) => a + b, 0);
    const fit = Math.min(1, (o.maxW || 960) / tot); c.scale(fit, fit);
    let cx = -tot / 2;
    chars.forEach((ch, i) => {
      const hop = o.still ? 0 : -Math.max(0, Math.sin(TAU * TQ * 2 - i * 0.7)) * size * 0.06;
      c.fillStyle = G.ink; c.fillText(ch, cx + size * 0.07, hop + size * 0.08);
      c.lineWidth = size * 0.17; c.strokeStyle = G.ink; c.strokeText(ch, cx, hop);
      c.fillStyle = o.fill || G.white; c.fillText(ch, cx, hop);
      cx += ws[i];
    });
    c.restore();
  }
  function caps(c, str, x, y, size, k = 1, o = {}) {
    if (k <= 0.01) return;
    c.save(); c.translate(x, y); c.scale(k, k); if (o.rot) c.rotate(o.rot);
    c.font = F.caps(size); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    const tw = c.measureText(str).width, fit = Math.min(1, (o.maxW || 940) / tw); c.scale(fit, fit);
    c.fillStyle = G.ink; c.fillText(str, size * 0.05, size * 0.06);
    c.lineWidth = size * 0.15; c.strokeStyle = G.ink; c.strokeText(str, 0, 0);
    c.fillStyle = o.fill || G.white; c.fillText(str, 0, 0);
    c.restore();
  }
  function plate(c, str, x, y, size, k = 1, o = {}) { // period title card plate
    if (k <= 0.01) return;
    c.save(); c.translate(x, y); c.scale(k, k); if (o.rot) c.rotate(o.rot);
    c.font = F.card(size); const tw = Math.min(c.measureText(str).width, (o.maxW || 900)), wd = tw + size * 1.6, h = size * 1.75;
    c.fillStyle = '#141210'; c.fillRect(-wd / 2, -h / 2, wd, h);
    c.strokeStyle = G.white; c.lineWidth = 3; c.strokeRect(-wd / 2 + 8, -h / 2 + 8, wd - 16, h - 16);
    c.lineWidth = 1.5; c.strokeRect(-wd / 2 + 15, -h / 2 + 15, wd - 30, h - 30);
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => { const cx = a * (wd / 2 - 15), cy = b * (h / 2 - 15); c.beginPath(); c.arc(cx, cy, 7, 0, TAU); c.fillStyle = '#141210'; c.fill(); c.lineWidth = 2; c.stroke(); c.beginPath(); c.arc(cx, cy, 2.5, 0, TAU); c.fillStyle = G.white; c.fill(); });
    c.fillStyle = G.white; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(str, 0, 2, tw);
    c.restore();
  }
  function stamp(c, str, x, y, size, t, t0, rot = -0.2) { // slams down from 1.8x
    if (t < t0) return;
    const p = seg(t, t0, t0 + 0.12), k = lerp(1.8, 1, eo(p)) * (1 + 0.06 * Math.exp(-(t - t0 - 0.12) * 12) * (p >= 1 ? 1 : 0));
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); c.globalAlpha = 0.25 + 0.75 * p;
    c.font = F.caps(size); const tw = c.measureText(str).width, wd = tw + size * 0.9, h = size * 1.45;
    c.lineWidth = size * 0.11; c.strokeStyle = G.ink; c.beginPath(); rrectPath(c, -wd / 2, -h / 2, wd, h, size * 0.2); c.stroke();
    c.lineWidth = size * 0.04; c.beginPath(); rrectPath(c, -wd / 2 + size * 0.14, -h / 2 + size * 0.14, wd - size * 0.28, h - size * 0.28, size * 0.12); c.stroke();
    c.fillStyle = G.ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(str, 0, size * 0.04);
    c.restore();
  }

  // ---------------- characters ----------------
  // cobra rising from (x,y): rise 0..1, sway -1..1. The whole snake is the body: hood, pie eyes, grin, flicking tongue.
  function cobra(c, o) {
    const s = o.s || 1, tq = o.tq || 0, br = breathe(tq + (o.seed || 0) * 0.13);
    const rise = o.rise == null ? 1 : o.rise; if (rise <= 0.01) return;
    const sway = o.sway == null ? Math.sin(TAU * tq / (BEAT * 2) + (o.seed || 0)) * 0.6 : o.sway;
    const Hn = 330 * s * rise * (1 + 0.04 * br);
    const bx = o.x, by = o.y, hx = bx + sway * 70 * s, hy = by - Hn;
    const neck = bez3([bx, by + 40 * s], [bx - sway * 90 * s, by - Hn * 0.35], [hx + sway * 70 * s, hy + Hn * 0.45], [hx, hy + 40 * s], 18);
    tube(c, neck, 64 * s, G.white);
    // belly scutes down the front of the neck
    for (let i = 3; i < neck.length - 2; i += 2) { const p = neck[i], q = neck[i + 1], a = Math.atan2(q[1] - p[1], q[0] - p[0]) + Math.PI / 2; line(c, [[p[0] - Math.cos(a) * 20 * s, p[1] - Math.sin(a) * 20 * s], [p[0] + Math.cos(a) * 20 * s, p[1] + Math.sin(a) * 20 * s]], LW * 0.45, G.g3); }
    // hood (flares wider than the head)
    const fl = o.flare == null ? 1 : o.flare;
    const hood = ellP(hx, hy + 10 * s, (92 + 62 * fl) * s, 140 * s, 30, (a) => 1 + 0.16 * Math.cos(2 * a) * fl - 0.22 * Math.max(0, Math.sin(a)) * Math.abs(Math.sin(a)));
    blob(c, hood, o.dark ? G.g5 : G.g2, LW);
    c.save(); c.beginPath(); smoothClosed(c, hood); c.clip(); c.fillStyle = 'rgba(14,13,12,.16)'; c.fillRect(hx + 70 * s, hy - 200 * s, 220 * s, 400 * s);
    // hood ribs
    for (let i = -3; i <= 3; i++) { if (!i) continue; line(c, bez([hx + i * 12 * s, hy + 120 * s], [hx + i * 40 * s, hy + 10 * s], [hx + i * 22 * s, hy - 110 * s], 8), 3.5, G.g4); }
    c.restore();
    // pale belly panel down the middle of the hood
    blob(c, ellP(hx, hy + 30 * s, 46 * s, 112 * s, 22), G.white, LW * 0.7);
    for (let i = 0; i < 5; i++) line(c, [[hx - 36 * s, hy + (i * 34 - 20) * s], [hx + 36 * s, hy + (i * 34 - 20) * s]], LW * 0.4, G.g3);
    // spectacle marking on the hood wings
    [-1, 1].forEach((d) => { c.beginPath(); c.ellipse(hx + d * 92 * s, hy + 20 * s, 22 * s, 17 * s, 0, 0, TAU); c.lineWidth = 6 * s; c.strokeStyle = G.ink; c.stroke(); c.beginPath(); c.ellipse(hx + d * 92 * s, hy + 20 * s, 7 * s, 6 * s, 0, 0, TAU); c.fillStyle = G.ink; c.fill(); });
    // head
    const hdy = hy - 96 * s, tilt = (o.tilt || 0) + sway * 0.08;
    c.save(); c.translate(hx, hdy); c.rotate(tilt);
    blob(c, ellP(0, 0, 76 * s, 60 * s, 26, (a) => 1 + 0.08 * Math.sin(a)), G.white, LW);
    const lk = o.look || [0, 0], bl = o.blink != null ? o.blink : blinkAt(tq, (o.seed || 0) + 11);
    if (o.xeyes) { xEye(c, -28 * s, -14 * s, 13 * s); xEye(c, 28 * s, -14 * s, 13 * s); }
    else { pieEye(c, -28 * s, -16 * s, 20 * s, 28 * s, lk[0], lk[1], bl); pieEye(c, 28 * s, -16 * s, 20 * s, 28 * s, lk[0], lk[1], bl); }
    [-1, 1].forEach((d) => { c.beginPath(); c.arc(d * 10 * s, 18 * s, 3.2 * s, 0, TAU); c.fillStyle = G.ink; c.fill(); });
    const m = o.mouth || 'grin';
    if (m === 'grin') { line(c, bez([-44 * s, 26 * s], [0, 58 * s], [44 * s, 26 * s], 10), LW * 0.9); line(c, [[-50 * s, 20 * s], [-40 * s, 32 * s]], LW * 0.7); line(c, [[50 * s, 20 * s], [40 * s, 32 * s]], LW * 0.7); }
    else if (m === 'o') { blob(c, ellP(0, 38 * s, 13 * s, 16 * s, 14), G.ink, LW * 0.6); }
    else if (m === 'wavy') { line(c, [[-34 * s, 38 * s], [-17 * s, 30 * s], [0, 40 * s], [17 * s, 30 * s], [34 * s, 38 * s]], LW * 0.8); }
    else if (m === 'shrug') { line(c, bez([-30 * s, 38 * s], [0, 30 * s], [30 * s, 42 * s], 8), LW * 0.8); }
    // flicking forked tongue
    const tg = o.tongue == null ? Math.max(0, Math.sin(TAU * tq * 1.1 + (o.seed || 0) * 2)) : o.tongue;
    if (tg > 0.15 && m !== 'o') { const L = 34 * s * tg; line(c, [[0, 44 * s], [0, 44 * s + L]], 4 * s); line(c, [[0, 44 * s + L], [-8 * s, 44 * s + L + 10 * s]], 3.5 * s); line(c, [[0, 44 * s + L], [8 * s, 44 * s + L + 10 * s]], 3.5 * s); }
    c.restore();
    return { hx, hy, hdy };
  }
  // wicker basket centred at x, rim at y (draw back() before the snake, front() after)
  const basket = {
    back(c, x, y, s) { blob(c, ellP(x, y, 150 * s, 40 * s, 26), G.dark, LW); },
    front(c, x, y, s, tilt = 0) {
      c.save(); c.translate(x, y); c.rotate(tilt);
      const body = [[-150 * s, 0], [150 * s, 0], [125 * s, 190 * s], [100 * s, 215 * s], [-100 * s, 215 * s], [-125 * s, 190 * s]];
      blob(c, body, G.g4, LW);
      c.save(); c.beginPath(); smoothClosed(c, body); c.clip();
      for (let r = 0; r < 6; r++) for (let k = -6; k <= 6; k++) { const yy = 20 * s + r * 34 * s, xx = k * 46 * s + (r % 2) * 23 * s; c.beginPath(); c.ellipse(xx, yy, 20 * s, 10 * s, 0, 0, TAU); c.lineWidth = 3.5; c.strokeStyle = G.g6; c.stroke(); }
      c.fillStyle = 'rgba(14,13,12,.18)'; c.fillRect(40 * s, 0, 200 * s, 240 * s);
      c.restore();
      const rim = ellP(0, 0, 156 * s, 42 * s, 26); c.save(); c.beginPath(); c.rect(-200 * s, 0, 400 * s, 80 * s); c.clip(); c.lineWidth = 22 * s; c.strokeStyle = G.ink; c.beginPath(); smoothClosed(c, rim); c.stroke(); c.lineWidth = 12 * s; c.strokeStyle = G.g2; c.stroke(); c.restore();
      c.restore();
    },
  };
  function coin(c, x, y, r, label = '', rot = 0, edge = 1) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(edge, 1);
    blob(c, ellP(0, 0, r, r, 22), G.white, LW * 0.9);
    c.beginPath(); c.arc(0, 0, r * 0.74, 0, TAU); c.lineWidth = LW * 0.5; c.strokeStyle = G.ink; c.stroke();
    if (label && Math.abs(edge) > 0.4) { c.font = F.caps(r * 0.9); c.fillStyle = G.ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, 0, r * 0.06); }
    else if (Math.abs(edge) > 0.4) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.2 : r * 0.45; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fillStyle = G.ink; c.fill(); }
    c.restore();
  }
  function coinStack(c, x, y, n, r) { for (let i = 0; i < n; i++) { const yy = y - i * r * 0.3; blob(c, ellP(x + Math.sin(i * 2.1) * 4, yy, r, r * 0.34, 18), G.white, LW * 0.8); } }
  // rubber-hose person: feet at (x,y). o.hat: 'pith'|'cap'|'bowler'|'visor'. arms: glove target offsets from each shoulder.
  function person(c, o) {
    const s = o.s || 1, tq = o.tq || 0, br = breathe(tq + (o.seed || 0) * 0.21), dir = o.dir || 1;
    c.save(); c.translate(o.x, o.y); c.scale(s, s);
    const bob = o.run ? -Math.abs(Math.sin(TAU * tq / BEAT)) * 18 : br * 4;
    // legs
    const hip = [[-34, -150 + bob], [34, -150 + bob]];
    if (o.legs !== false) {
      if (o.run) { [0, 1].forEach((i) => { const a = TAU * tq / (BEAT * 2) + i * Math.PI; const fx = Math.cos(a) * 60, fy = -Math.max(0, Math.sin(a)) * 50; tube(c, bez(hip[i], [hip[i][0] + fx * 0.3, -70], [hip[i][0] + fx, fy]), 22, G.ink, 0); shoe(c, hip[i][0] + fx, fy, 1, dir); }); }
      else { [0, 1].forEach((i) => { const fx = hip[i][0] * 1.6; tube(c, bez(hip[i], [hip[i][0] * 1.2 + (i ? 10 : -10), -70], [fx, -10]), 22, G.ink, 0); shoe(c, fx, -6, 1, i ? 1 : -1); }); }
    }
    // body (pear) with coat
    const by = -260 + bob, sy = 1 + 0.03 * br;
    const body = ellP(0, by, 98, 125 * sy, 28, (a) => 1 + 0.12 * Math.sin(a));
    blob(c, body, o.coat || G.dark, LW);
    c.save(); c.beginPath(); smoothClosed(c, body); c.clip();
    if (o.coat === G.white || o.coat === G.g1) { c.fillStyle = G.shade; c.fillRect(46, by - 200, 200, 400); }
    if (o.belt) { c.fillStyle = G.ink; c.fillRect(-120, by + 20, 240, 22); c.fillStyle = G.g2; c.fillRect(-14, by + 18, 28, 26); }
    c.restore();
    [-40, 0, 40].forEach((dy) => { c.beginPath(); c.arc(0, by + dy - 20, 7, 0, TAU); c.fillStyle = o.coat === G.white ? G.ink : G.white; c.fill(); });
    // arms
    const shL = [-78, by - 70], shR = [78, by - 70];
    const aL = o.armL || [-70, 130], aR = o.armR || [70, 130];
    [[shL, aL, -1], [shR, aR, 1]].forEach(([sh, a, d]) => {
      const gp = [sh[0] + a[0], sh[1] + a[1]], mid = [(sh[0] + gp[0]) / 2 + d * 30, (sh[1] + gp[1]) / 2 - 20];
      tube(c, bez(sh, mid, gp), 22, o.coat || G.dark);
      glove(c, gp[0], gp[1], 26, Math.atan2(gp[1] - mid[1], gp[0] - mid[0]));
    });
    // head
    const hy = by - 225 + br * -3, hx = o.lean || 0;
    blob(c, ellP(hx - 92, hy + 6, 18, 26, 14), G.white, LW * 0.8); blob(c, ellP(hx + 92, hy + 6, 18, 26, 14), G.white, LW * 0.8);
    blob(c, ellP(hx, hy, 92, 98, 28), G.white, LW);
    const lk = o.look || [0, 0], bl = o.blink != null ? o.blink : blinkAt(tq, (o.seed || 0) + 5);
    pieEye(c, hx - 30, hy - 18, 22, 32, lk[0], lk[1], bl); pieEye(c, hx + 30, hy - 18, 22, 32, lk[0], lk[1], bl);
    blob(c, ellP(hx + 4, hy + 24, 26, 18, 16), G.ink, LW * 0.6);
    c.beginPath(); c.ellipse(hx + 12, hy + 18, 7, 4, -0.3, 0, TAU); c.fillStyle = G.white; c.fill();
    if (o.mus) { blob(c, [[hx - 60, hy + 54], [hx - 30, hy + 36], [hx + 4, hy + 46], [hx + 38, hy + 36], [hx + 68, hy + 54], [hx + 34, hy + 58], [hx + 4, hy + 52], [hx - 26, hy + 60]], G.ink, LW * 0.5); }
    const m = o.mouth || 'smile';
    if (m === 'smile') line(c, bez([hx - 38, hy + 58], [hx + 4, hy + 84], [hx + 42, hy + 58], 10), LW * 0.9);
    else if (m === 'o') blob(c, ellP(hx + 4, hy + 68, 13, 16, 14), G.ink, LW * 0.5);
    else if (m === 'grin') { blob(c, [[hx - 42, hy + 56], [hx + 46, hy + 56], [hx + 4, hy + 90]], G.ink, LW * 0.6); }
    else if (m === 'frown') line(c, bez([hx - 32, hy + 76], [hx + 4, hy + 56], [hx + 38, hy + 76], 10), LW * 0.9);
    // hat
    const hat = o.hat;
    if (hat === 'pith') { blob(c, ellP(hx, hy - 76, 150, 26, 24), G.white, LW); blob(c, ellP(hx, hy - 100, 92, 70, 24, (a) => (Math.sin(a) > 0 ? 0.35 : 1)), G.white, LW); c.fillStyle = G.ink; c.fillRect(hx - 90, hy - 94, 180, 12); }
    else if (hat === 'cap') { blob(c, [[hx - 96, hy - 54], [hx - 70, hy - 108], [hx + 20, hy - 124], [hx + 90, hy - 92], [hx + 150, hy - 70], [hx + 96, hy - 50]], G.g5, LW); }
    else if (hat === 'bowler') { blob(c, ellP(hx, hy - 74, 128, 22, 24), G.ink, LW * 0.6); blob(c, ellP(hx, hy - 108, 80, 62, 24, (a) => (Math.sin(a) > 0 ? 0.4 : 1)), G.ink, LW * 0.6); c.fillStyle = G.g4; c.fillRect(hx - 78, hy - 98, 156, 10); }
    else if (hat === 'visor') { blob(c, [[hx - 96, hy - 66], [hx + 96, hy - 66], [hx + 150, hy - 40], [hx - 30, hy - 40]], G.g3, LW); }
    if (o.hold) o.hold(c, shR[0] + aR[0], shR[1] + aR[1], shL[0] + aL[0], shL[1] + aL[1]);
    c.restore();
  }
  // rubber-hose rat: feet at (x,y). Dark body, white muzzle and belly. o.tail: true | 'stub' | false
  function rat(c, o) {
    const s = o.s || 1, tq = o.tq || 0, br = breathe(tq + (o.seed || 0) * 0.17), dir = o.dir || 1;
    c.save(); c.translate(o.x, o.y); c.scale(s * dir, s);
    const bob = o.run ? -Math.abs(Math.sin(TAU * tq / (BEAT * 0.5) + (o.seed || 0))) * 16 : br * 3 - (o.hop || 0);
    const tl = o.tail == null ? true : o.tail;
    if (tl === true) { const wv = Math.sin(TAU * tq / BEAT + (o.seed || 0)) * 30; tube(c, bez3([-64, -100 + bob], [-150, -90], [-190, -230 + wv], [-120, -280 + wv], 16), 13, G.g6, LW * 0.8); }
    else if (tl === 'stub') { tube(c, [[-60, -100 + bob], [-88, -112 + bob]], 14, G.g6, LW * 0.8); poly(c, [[-100, -128 + bob], [-76, -128 + bob], [-76, -96 + bob], [-100, -96 + bob]], G.white, LW * 0.6); line(c, [[-98, -112 + bob], [-78, -112 + bob]], 3); }
    // legs
    [-1, 1].forEach((d, i) => {
      if (o.run) { const a = TAU * tq / BEAT + i * Math.PI; const fx = d * 20 + Math.cos(a) * 34, fy = -Math.max(0, Math.sin(a)) * 30; tube(c, [[d * 26, -70 + bob], [fx, fy]], 16, G.dark, 0); shoe(c, fx, fy, 0.6, 1); }
      else { tube(c, bez([d * 26, -70 + bob], [d * 34, -40], [d * 40, -6]), 16, G.dark, 0); shoe(c, d * 40, -4, 0.6, d); }
    });
    const body = ellP(0, -140 + bob, 78, 92 * (1 + 0.03 * br), 26, (a) => 1 + 0.1 * Math.sin(a));
    blob(c, body, G.dark, LW);
    blob(c, ellP(6, -126 + bob, 44, 58, 20), G.white, LW * 0.6);
    // arms
    const aL = o.armL || [-60, 50], aR = o.armR || [60, 50];
    [[[-60, -180 + bob], aL, -1], [[60, -180 + bob], aR, 1]].forEach(([sh, a, d]) => { const gp = [sh[0] + a[0], sh[1] + a[1]], mid = [(sh[0] + gp[0]) / 2 + d * 16, (sh[1] + gp[1]) / 2 - 12]; tube(c, bez(sh, mid, gp), 15, G.dark); glove(c, gp[0], gp[1], 17, Math.atan2(gp[1] - mid[1], gp[0] - mid[0])); });
    // head
    const hy = -278 + bob;
    [-1, 1].forEach((d) => { blob(c, ellP(d * 56, hy - 54, 38, 38, 18), G.dark, LW); c.beginPath(); c.ellipse(d * 56, hy - 52, 20, 20, 0, 0, TAU); c.fillStyle = G.g2; c.fill(); });
    blob(c, ellP(0, hy, 74, 66, 24), G.dark, LW);
    blob(c, ellP(14, hy + 22, 52, 36, 20, (a) => 1 + 0.25 * Math.max(0, Math.cos(a))), G.white, LW * 0.8);
    blob(c, ellP(62, hy + 22, 14, 12, 12), G.ink, LW * 0.5);
    [[-1, 0], [1, 0], [0, 1]].forEach(([a, b], i) => line(c, [[50, hy + 34 + i * 6], [104, hy + 26 + i * 12]], 2.5));
    const lk = o.look || [0, 0], bl = o.blink != null ? o.blink : blinkAt(tq, (o.seed || 0) + 23);
    pieEye(c, -10, hy - 18, 16, 24, lk[0], lk[1], bl, G.dark); pieEye(c, 26, hy - 18, 16, 24, lk[0], lk[1], bl, G.dark);
    const m = o.mouth || 'grin';
    if (m === 'grin') { line(c, bez([-6, hy + 40], [24, hy + 58], [52, hy + 42], 8), LW * 0.7); poly(c, [[16, hy + 50], [30, hy + 50], [30, hy + 62], [16, hy + 62]], G.white, 3); }
    else if (m === 'o') blob(c, ellP(24, hy + 48, 9, 11, 12), G.ink, 3);
    else if (m === 'sheep') line(c, [[-2, hy + 46], [12, hy + 40], [26, hy + 48], [40, hy + 40], [52, hy + 46]], LW * 0.7);
    c.restore();
  }
  function scissors(c, x, y, s, open, rot) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    const a = 0.08 + open * 0.42;
    [-1, 1].forEach((d) => { c.save(); c.rotate(d * a); poly(c, [[0, -9], [150, -4], [160, 0], [0, 9]], G.white, LW * 0.8); blob(c, ellP(-46, d * 18, 30, 20, 16), G.g6, LW * 0.8); c.beginPath(); c.ellipse(-46, d * 18, 15, 9, 0, 0, TAU); c.fillStyle = G.g2; c.fill(); c.restore(); });
    c.beginPath(); c.arc(0, 0, 7, 0, TAU); c.fillStyle = G.ink; c.fill();
    c.restore();
  }
  function tailStr(c, x, y, s, wv = 0, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); tube(c, bez3([0, 0], [40 * s, -40 * s + wv], [90 * s, 40 * s - wv], [140 * s, 0], 14), 11 * s, G.g6, 4); c.restore(); }
  function poster(c, x, y, wd, h, lines, o = {}) {
    c.save(); c.translate(x, y); c.rotate(o.rot || 0);
    poly(c, boxP(-wd / 2 + 10, -h / 2 + 14, wd, h), 'rgba(14,13,12,.35)', 0);
    poly(c, boxP(-wd / 2, -h / 2, wd, h), G.white, LW);
    c.strokeStyle = G.ink; c.lineWidth = 3; c.strokeRect(-wd / 2 + 16, -h / 2 + 16, wd - 32, h - 32);
    [[-1, -1], [1, -1]].forEach(([a]) => { c.beginPath(); c.arc(a * (wd / 2 - 30), -h / 2 + 30, 8, 0, TAU); c.fillStyle = G.g5; c.fill(); });
    lines.forEach(([str, yy, sz, font]) => { c.font = (font || F.caps)(sz); c.fillStyle = G.ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(str, 0, yy, wd - 60); });
    if (o.art) o.art(c);
    c.restore();
  }

  // ---------------- painted backgrounds (cached, never boil) ----------------
  function wash(c, x, y, wd, h, base, seed, k = 0.05) {
    c.save(); c.beginPath(); c.rect(x, y, wd, h); c.clip();
    c.fillStyle = base; c.fillRect(x, y, wd, h);
    const r = H.rng(seed);
    for (let i = 0; i < 40; i++) {
      const bx = x + r() * wd, by = y + r() * h, rr = r.range(80, 260), light = r() > 0.5;
      const g = c.createRadialGradient(bx, by, 0, bx, by, rr); g.addColorStop(0, light ? `rgba(255,252,240,${k})` : `rgba(20,18,14,${k})`); g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g; c.fillRect(bx - rr, by - rr, rr * 2, rr * 2);
    }
    c.restore();
  }
  function grainLayer(c, seed, wd = W0, h = H0) {
    const r = H.rng(seed);
    for (let i = 0; i < 9000; i++) { const s = r.range(1, 2.6); c.fillStyle = r() > 0.5 ? 'rgba(255,250,236,0.07)' : 'rgba(20,18,14,0.07)'; c.fillRect(r() * wd, r() * h, s, s); }
  }
  const ol = (c, pts, fill, lw = 3) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fillStyle = fill; c.fill(); c.lineWidth = lw; c.strokeStyle = G.g6; c.stroke(); };
  const BW = 1400, BH = 2200, BX = (W0 - BW) / 2, BY = (H0 - BH) / 2; // backgrounds are painted larger than the frame so camera moves stay covered
  const BG = {
    stage() { // velvet curtain stage
      const L = H.layer(BW, BH), c = L.getContext('2d'); c.translate(-BX, -BY);
      wash(c, BX, BY, BW, BH, G.g5, 11, 0.06);
      for (let i = -3; i < 16; i++) { const x = i * 90 + 20; const g = c.createLinearGradient(x, 0, x + 90, 0); g.addColorStop(0, 'rgba(14,13,12,.28)'); g.addColorStop(0.5, 'rgba(255,250,236,.06)'); g.addColorStop(1, 'rgba(14,13,12,.28)'); c.fillStyle = g; c.fillRect(x, BY, 90, BH); }
      ol(c, [[BX, 1430], [BX + BW, 1430], [BX + BW, BY + BH], [BX, BY + BH]], G.g4, 4);
      for (let i = 0; i < 14; i++) { c.strokeStyle = G.g5; c.lineWidth = 3; c.beginPath(); c.moveTo(BX + i * 110, 1430); c.lineTo(BX + i * 110 - 160, BY + BH); c.stroke(); }
      wash(c, BX, BY, BW, 260, G.g6, 12); // valance
      for (let i = 0; i < 16; i++) { c.beginPath(); c.arc(BX + i * 100 + 50, BY + 260, 50, 0, Math.PI); c.fillStyle = G.g6; c.fill(); c.strokeStyle = G.ink; c.lineWidth = 3; c.stroke(); }
      grainLayer(c, 13, BX + BW, BY + BH); return L;
    },
    office() { // wallpaper, wainscot, checker floor
      const L = H.layer(BW, BH), c = L.getContext('2d'); c.translate(-BX, -BY);
      wash(c, BX, BY, BW, 1300 - BY, G.g3, 21);
      for (let y = BY + 40; y < 1000; y += 110) for (let x = BX + ((y / 110) % 2) * 55; x < BX + BW; x += 110) { c.save(); c.translate(x, y); c.fillStyle = 'rgba(84,79,71,.35)'; c.beginPath(); for (let k = 0; k < 4; k++) { c.ellipse(0, -14, 7, 14, k * Math.PI / 2, 0, TAU); } c.fill(); c.restore(); }
      ol(c, [[BX, 1000], [BX + BW, 1000], [BX + BW, 1300], [BX, 1300]], G.g4); for (let x = BX + 40; x < BX + BW; x += 180) { c.strokeStyle = G.g5; c.lineWidth = 3; c.strokeRect(x, 1030, 140, 240); }
      ol(c, [[BX, 1290], [BX + BW, 1290], [BX + BW, 1310], [BX, 1310]], G.g6);
      for (let r = 0; r < 12; r++) for (let k = -2; k < 18; k++) { const y0 = 1310 + r * 80, x0 = BX + k * 100 + (r % 2) * 100; ol(c, [[x0, y0], [x0 + 100, y0], [x0 + 100, y0 + 80], [x0, y0 + 80]], (r + k) % 2 ? G.g2 : G.g4, 1); }
      grainLayer(c, 22, BX + BW, BY + BH); return L;
    },
    home() { // brick room with a window
      const L = H.layer(BW, BH), c = L.getContext('2d'); c.translate(-BX, -BY);
      wash(c, BX, BY, BW, BH, G.g3, 31);
      for (let r = 0; r * 60 < 1300 - BY; r++) for (let k = -1; k < 12; k++) { const y0 = BY + r * 60, x0 = BX + k * 130 + (r % 2) * 65; c.strokeStyle = 'rgba(84,79,71,.55)'; c.lineWidth = 3; c.strokeRect(x0, y0, 130, 60); }
      ol(c, [[700, 420], [960, 420], [960, 760], [700, 760]], G.g1, 5); c.strokeStyle = G.g6; c.lineWidth = 8; c.beginPath(); c.moveTo(830, 420); c.lineTo(830, 760); c.moveTo(700, 590); c.lineTo(960, 590); c.stroke();
      ol(c, [[BX, 1300], [BX + BW, 1300], [BX + BW, BY + BH], [BX, BY + BH]], G.g4, 4);
      for (let i = 0; i < 12; i++) { c.strokeStyle = G.g5; c.lineWidth = 3; c.beginPath(); c.moveTo(BX, 1340 + i * 70); c.lineTo(BX + BW, 1340 + i * 70); c.stroke(); }
      grainLayer(c, 32, BX + BW, BY + BH); return L;
    },
    street() { // old town street: arched doorways, flat roofs (generic, no landmark)
      const L = H.layer(BW * 2, BH), c = L.getContext('2d'); c.translate(-BX, -BY);
      wash(c, BX, BY, BW * 2, BH, G.g2, 41);
      for (let i = 0; i < 9; i++) { const x0 = BX + i * 320 - 40, h = 520 + (i % 3) * 90, top = 1250 - h; ol(c, [[x0, top], [x0 + 310, top], [x0 + 310, 1250], [x0, 1250]], i % 2 ? G.g3 : G.g4, 4);
        c.fillStyle = G.g6; c.fillRect(x0 - 10, top - 26, 330, 26);
        c.beginPath(); c.moveTo(x0 + 90, 1250); c.lineTo(x0 + 90, 1060); c.arc(x0 + 155, 1060, 65, Math.PI, 0); c.lineTo(x0 + 220, 1250); c.closePath(); c.fillStyle = G.g6; c.fill(); c.strokeStyle = G.ink; c.lineWidth = 4; c.stroke();
        for (let k = 0; k < 2; k++) { c.fillStyle = G.g5; c.fillRect(x0 + 40 + k * 170, top + 70, 60, 90); c.strokeStyle = G.ink; c.lineWidth = 3; c.strokeRect(x0 + 40 + k * 170, top + 70, 60, 90); } }
      ol(c, [[BX, 1250], [BX + BW * 2, 1250], [BX + BW * 2, BY + BH], [BX, BY + BH]], G.g3, 4);
      for (let i = 0; i < 30; i++) { c.strokeStyle = 'rgba(84,79,71,.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(BX + i * 100, 1250); c.lineTo(BX + i * 100 - 300, BY + BH); c.stroke(); }
      grainLayer(c, 42, BX + BW * 2, BY + BH); return L;
    },
    archive() { // tall shelves of ledgers
      const L = H.layer(BW, BH), c = L.getContext('2d'); c.translate(-BX, -BY);
      wash(c, BX, BY, BW, BH, G.g4, 51);
      for (let sh = 0; sh < 9; sh++) { const y0 = BY + 60 + sh * 230; ol(c, [[BX, y0 + 190], [BX + BW, y0 + 190], [BX + BW, y0 + 214], [BX, y0 + 214]], G.g6);
        const r = H.rng(52 + sh); let x = BX + 10; while (x < BX + BW - 20) { const bw = r.range(34, 70), bh = r.range(130, 185); ol(c, [[x, y0 + 190 - bh], [x + bw, y0 + 190 - bh], [x + bw, y0 + 190], [x, y0 + 190]], r() > 0.5 ? G.g3 : G.g5, 2.5); c.fillStyle = 'rgba(250,247,239,.25)'; c.fillRect(x + 6, y0 + 190 - bh * 0.7, bw - 12, 10); x += bw + 2; } }
      grainLayer(c, 53, BX + BW, BY + BH); return L;
    },
    hanoi() { // shophouse fronts with awnings (generic)
      const L = H.layer(BW, BH), c = L.getContext('2d'); c.translate(-BX, -BY);
      wash(c, BX, BY, BW, BH, G.g2, 61);
      for (let i = 0; i < 6; i++) { const x0 = BX + i * 240, top = 300 + (i % 2) * 80; ol(c, [[x0, top], [x0 + 240, top], [x0 + 240, 1300], [x0, 1300]], i % 2 ? G.g3 : G.g4, 4);
        for (let f = 0; f < 3; f++) { const wy = top + 80 + f * 230; c.fillStyle = G.g5; c.fillRect(x0 + 50, wy, 140, 120); c.strokeStyle = G.ink; c.lineWidth = 3; c.strokeRect(x0 + 50, wy, 140, 120); c.beginPath(); c.moveTo(x0 + 120, wy); c.lineTo(x0 + 120, wy + 120); c.stroke(); ol(c, [[x0 + 30, wy + 130], [x0 + 210, wy + 130], [x0 + 210, wy + 146], [x0 + 30, wy + 146]], G.g6, 2); }
        ol(c, [[x0 + 10, 1040], [x0 + 230, 1040], [x0 + 250, 1110], [x0 - 10, 1110]], i % 2 ? G.g5 : G.g1, 4);
        for (let k = 0; k < 6; k++) { c.strokeStyle = G.g6; c.lineWidth = 2; c.beginPath(); c.moveTo(x0 + 10 + k * 44, 1040); c.lineTo(x0 + k * 52 - 10, 1110); c.stroke(); } }
      ol(c, [[BX, 1300], [BX + BW, 1300], [BX + BW, BY + BH], [BX, BY + BH]], G.g3, 4);
      ol(c, [[BX, 1300], [BX + BW, 1300], [BX + BW, 1330], [BX, 1330]], G.g5, 3);
      grainLayer(c, 62, BX + BW, BY + BH); return L;
    },
    farm() { // barn yard
      const L = H.layer(BW * 1.6, BH), c = L.getContext('2d'); c.translate(-BX, -BY);
      wash(c, BX, BY, BW * 1.6, BH, G.g2, 71);
      for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(BX + 200 + i * 420, 880, 260, 120, 0, Math.PI, 0); c.fillStyle = G.g3; c.fill(); }
      ol(c, [[BX, 860], [BX + BW * 1.6, 860], [BX + BW * 1.6, BY + BH], [BX, BY + BH]], G.g3, 4);
      for (let i = 0; i < 26; i++) { c.strokeStyle = 'rgba(84,79,71,.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(BX + i * 90, 880 + (i % 3) * 40); c.lineTo(BX + i * 90 + 40, 870 + (i % 3) * 40); c.stroke(); }
      grainLayer(c, 72, BX + BW * 1.6, BY + BH); return L;
    },
  };
  const bg = (c, k, dx = 0) => c.drawImage(cache(k, BG[k]), BX + dx, BY);

  // ---------------- camera (moves on ones; drift always on) ----------------
  function cam(c, t, a, b, o, fn) {
    const u = eio(seg(t, a, b)); let z = lerp(o.z0 ?? 1, o.z1 ?? 1.06, u);
    (o.punch || []).forEach((tp) => { if (t >= tp) z *= 1 + 0.05 * Math.exp(-(t - tp) * 6); });
    const cx = o.cx ?? 540, cy = o.cy ?? 960;
    const dx = lerp(o.x0 || 0, o.x1 || 0, u) + Math.sin(t * 0.9) * 9, dy = lerp(o.y0 || 0, o.y1 || 0, u) + Math.cos(t * 0.7) * 7;
    c.save(); c.translate(cx + dx, cy + dy); c.scale(z, z); c.translate(-cx, -cy); fn(); c.restore();
  }

  // ---------------- scenes ----------------
  const CUT = {}; const S = {}; const ORDER = [];
  const scene = (name, t0, fn, tr) => { CUT[name] = t0; S[name] = fn; ORDER.push([name, t0, tr]); };
  const cutAt = (i) => +(PS(i) - 0.14).toFixed(2);

  // 0 HOOK: a big grinning cobra already out of its basket, a pile of cash, "CASH FOR COBRAS"; at "more" two more pop out
  function hookSet(c, t, tq, o) {
    bg(c, 'stage');
    // spotlight pool
    const g = c.createRadialGradient(540, 1250, 40, 540, 1250, 620); g.addColorStop(0, 'rgba(250,247,239,.32)'); g.addColorStop(1, 'rgba(250,247,239,0)'); c.fillStyle = g; c.fillRect(-200, 300, 1500, 1500);
    const bx = 540, by = 1270, s = o.s || 1.55;
    basket.back(c, bx, by, s);
    const more = o.more || 0;
    if (more > 0) { cobra(c, { x: bx - 120 * s * 0.75, y: by + 10, s: s * 0.62, rise: more, tq, seed: 3, tilt: -0.25, sway: -0.5 + Math.sin(TAU * tq) * 0.2, mouth: o.endMouth || 'grin' }); cobra(c, { x: bx + 120 * s * 0.75, y: by + 10, s: s * 0.62, rise: more, tq, seed: 5, tilt: 0.25, sway: 0.5 + Math.sin(TAU * tq + 1) * 0.2 }); }
    const hero = cobra(c, { x: bx, y: by + 20, s, tq, seed: 1, look: o.look || [0.2, 0.3], mouth: o.mouth || 'grin', tongue: o.tongue });
    basket.front(c, bx, by, s);
    // cash pile at the basket's foot
    coinStack(c, bx - 330, by + 330, 6, 46); coinStack(c, bx - 250, by + 340, 4, 46); coinStack(c, bx + 300, by + 335, 5, 46);
    coin(c, bx + 380, by + 300, 52, '', 0.2, Math.cos(tq * 3));
    return hero;
  }
  scene('hook', 0, (c, t, tq) => {
    cam(c, t, 0, CUT.title || 3.5, { z0: 1.08, z1: 1.0, cy: 1000, punch: [w(0, 'more')] }, () => {
      const more = t < w(0, 'more') - 0.05 ? 0 : back(seg(t, w(0, 'more') - 0.05, w(0, 'more') + 0.25));
      hookSet(c, t, tq, { more, look: [0.1, 0.4] });
    });
    // hook text: full size from frame 0, gone at 1.5 s
    if (t < 1.55) { caps(c, 'CASH FOR', 540, 270, 112, 1, { rot: -0.03 }); title(c, 'COBRAS!', 540, 410, 150, 1, { rot: -0.03 }); }
    if (t > w(0, 'more') - 0.05) caps(c, '+ MORE COBRAS', 540, 330, 96, pop(t, w(0, 'more') - 0.05), { rot: 0.03 });
  });
  // 1 TITLE: period title card, the cobra peeking round it
  scene('title', cutAt(1), (c, t, tq) => {
    cam(c, t, CUT.title, CUT.delhi, { z0: 1.0, z1: 1.07, cy: 900 }, () => {
      bg(c, 'stage');
      const k = pop(t, CUT.title, 0.3);
      cobra(c, { x: 820, y: 1260, s: 1.15, tq, seed: 7, rise: 1, look: [-0.7, 0], tilt: -0.2, sway: -0.6 + Math.sin(TAU * tq) * 0.15 });
      c.save(); c.translate(500, 930); c.rotate(-0.04 + Math.sin(TAU * tq / BEAT / 2) * 0.012);
      poly(c, boxP(-410, -250, 820, 500), '#141210', LW); c.strokeStyle = G.white; c.lineWidth = 5; c.strokeRect(-380, -220, 760, 440); c.lineWidth = 2; c.strokeRect(-366, -206, 732, 412);
      c.restore();
      caps(c, 'THE', 500, 790, 80, k);
      title(c, 'Cobra', 500, 910, 190, k, { maxW: 700 });
      title(c, 'Effect', 500, 1060, 170, pop(t, w(1, 'effect') - 0.1, 0.3), { maxW: 700 });
      basket.front(c, 820, 1260, 0.9);
    });
  }, 'iris');
  // 2 DELHI: the official posts the reward and slaps down the cash
  scene('delhi', cutAt(2), (c, t, tq) => {
    const tc = w(2, 'cash');
    cam(c, t, CUT.delhi, CUT.breed, { z0: 1.0, z1: 1.08, cy: 1000, x1: -20, punch: [tc] }, () => {
      bg(c, 'office');
      poster(c, 540, 560, 600, 480, [['REWARD', -160, 86, F.title], ['CASH PER COBRA', 175, 50]], { rot: 0.02, art: (cc) => { cobra(cc, { x: 0, y: 120, s: 0.42, tq, seed: 9, xeyes: true, mouth: 'o', tongue: 0, sway: 0 }); } });
      // desk
      poly(c, [[60, 1220], [1020, 1220], [1000, 1300], [80, 1300]], G.g5, LW); poly(c, [[80, 1300], [1000, 1300], [1000, 1560], [80, 1560]], G.g6, LW);
      const slap = t >= tc - 0.12 ? 1 : 0, up = 1 - eo(seg(t, tc - 0.4, tc - 0.12));
      person(c, { x: 540, y: 1700, s: 1.3, tq, seed: 2, hat: 'pith', mus: true, coat: G.white, belt: true, legs: false, look: [0.5, 0.3], mouth: slap ? 'grin' : 'smile',
        armL: [-110, 40], armR: slap ? [120, 110] : [90 + up * 20, -60 - up * 80] });
      const n = t < tc - 0.1 ? 0 : 3 + Math.min(5, Math.floor((t - tc) * 8));
      coinStack(c, 760, 1240, n, 40); if (n) coin(c, 300, 1232, 40, '', 0, 0.35);
      if (t > tc - 0.1 && t < tc + 0.35) { c.strokeStyle = G.ink; c.lineWidth = 6; for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.4; c.beginPath(); c.moveTo(760 + Math.cos(a) * 80, 1200 + Math.sin(a) * 60); c.lineTo(760 + Math.cos(a) * 130, 1200 + Math.sin(a) * 100); c.stroke(); } }
    });
    plate(c, 'British-ruled Delhi, the story goes', 540, 230, 54, pop(t, w(2, 'britishruled') - 0.15));
  });
  // 3 BREED: a sly breeder surrounded by baskets of baby cobras, counting cash
  scene('breed', cutAt(3), (c, t, tq) => {
    const tb = w(3, 'bred'), th = w(3, 'home'), tm = w(3, 'money');
    cam(c, t, CUT.breed, CUT.cancel, { z0: 1.06, z1: 1.0, cy: 1100 }, () => {
      bg(c, 'home');
      const spots = [[210, 1180, tb - 0.1, 0.8], [870, 1180, tb + 0.12, 0.8], [250, 1400, th - 0.1, 0.72], [830, 1400, th + 0.05, 0.72]];
      spots.forEach(([x, y, t0, s], i) => {
        const k = pop(t, t0, 0.22);
        const ks = 0.55 + 0.45 * k; // drawn from the cut (small), full on its word
        basket.back(c, x, y, s * ks);
        if (k > 0) for (let j = -1; j <= 1; j++) cobra(c, { x: x + j * 78 * s, y: y + 10, s: s * 0.55 * ks, rise: k, tq, seed: i * 3 + j + 20, tilt: j * 0.25, sway: j * 0.4 + Math.sin(TAU * tq + i + j) * 0.25 });
        basket.front(c, x, y, s * ks);
      });
      const cnt = t >= tm - 0.1;
      person(c, { x: 540, y: 1420, s: 1.25, tq, seed: 6, hat: 'cap', coat: G.g6, look: cnt ? [0.2, 0.9] : [-0.6, 0.2], mouth: 'grin',
        armL: cnt ? [80, 90] : [-90, 90 + Math.sin(TAU * tq / BEAT) * 16], armR: cnt ? [-40, 70] : [90, 90 - Math.sin(TAU * tq / BEAT) * 16],
        hold: cnt ? (cc, rx, ry) => { const fl = Math.cos((t - tm) * 14); coin(cc, rx + 10, ry - 70 - Math.abs(Math.sin((t - tm) * 7)) * 90, 34, '', 0, fl); } : null });
      if (cnt) { coinStack(c, 610, 1440, Math.min(8, 2 + Math.floor((t - tm) * 10)), 34); coinStack(c, 680, 1446, Math.min(6, 1 + Math.floor((t - tm) * 8)), 34); }
    });
    caps(c, 'AT HOME', 540, 300, 104, pop(t, th - 0.12), { rot: -0.03 });
    if (t > tm - 0.12) title(c, 'FOR CASH!', 540, 430, 120, pop(t, tm - 0.12), { rot: 0.02 });
  });
  // 4 CANCEL: the reward poster fills the frame; a gloved hand stamps it CANCELLED
  scene('cancel', cutAt(4), (c, t, tq) => {
    const ts = w(4, 'cancelled');
    cam(c, t, CUT.cancel, CUT.release, { z0: 1.0, z1: 1.06, cy: 900, punch: [ts] }, () => {
      bg(c, 'office');
      poster(c, 540, 900, 860, 980, [['REWARD', -330, 140, F.title], ['CASH PER', 260, 92], ['COBRA', 370, 92]], { rot: -0.01, art: (cc) => { cobra(cc, { x: 0, y: 150, s: 0.9, tq, seed: 9, xeyes: true, mouth: 'o', tongue: 0, sway: 0 }); } });
      // official peeks in from the right edge, caught-on look
      person(c, { x: 960, y: 1880, s: 1.0, tq, seed: 2, hat: 'pith', mus: true, coat: G.white, belt: true, legs: false, look: [-0.8, 0], mouth: t < ts ? 'frown' : 'grin', armL: [-90, 40], armR: [60, 120] });
      // the stamp hand
      const down = t < ts - 0.25 ? 0 : t < ts ? eio(seg(t, ts - 0.25, ts)) : 1 - 0.6 * eo(seg(t, ts + 0.1, ts + 0.5));
      const hx = 600, hy = lerp(260, 820, down);
      tube(c, [[hx + 300, -120], [hx + 170, hy - 200], [hx + 30, hy - 160]], 48, G.dark);
      poly(c, [[hx - 70, hy - 40], [hx + 70, hy - 40], [hx + 70, hy], [hx - 70, hy]], G.g6, LW); poly(c, [[hx - 22, hy - 130], [hx + 22, hy - 130], [hx + 22, hy - 40], [hx - 22, hy - 40]], G.g4, LW);
      glove(c, hx, hy - 150, 34, -Math.PI / 2);
      stamp(c, 'CANCELLED', 520, 900, 120, t, ts, -0.22);
    });
  });
  // 5 RELEASE: baskets tipped over; a parade of cobras slithers off down the street in step
  scene('release', cutAt(5), (c, t, tq) => {
    const tg = w(5, 'go');
    const pan = eio(seg(t, CUT.release, CUT.twist)) * 420;
    c.save(); c.translate(-pan, 0); const z = 1.02; c.translate(540 + pan, 960); c.scale(z, z); c.translate(-540 - pan, -960);
    bg(c, 'street');
    // the breeder waves a hanky goodbye
    person(c, { x: 260, y: 1380, s: 0.95, tq, seed: 6, hat: 'cap', coat: G.g6, look: [0.8, 0], mouth: 'smile', armL: [-60, 110], armR: [70, -150 + Math.sin(TAU * tq * 2) * 30],
      hold: (cc, rx, ry) => { blob(cc, [[rx, ry - 20], [rx + 70, ry - 60 + Math.sin(TAU * tq * 2) * 20], [rx + 80, ry + 10], [rx + 20, ry + 20]], G.white, LW * 0.7); } });
    [[440, 1330, -1.25], [560, 1420, -1.4]].forEach(([x, y, r], i) => { basket.back(c, x, y, 0.55); basket.front(c, x, y, 0.55, r); });
    const go = seg(t, w(5, 'breeders') - 0.1, tg + 0.6);
    for (let i = 0; i < 9; i++) {
      const lane = i % 3, x = 560 + i * 120 + go * 520 + Math.sin(i * 1.7) * 30, y = 1200 + lane * 115;
      const k = clamp((go * 9 - i * 0.6) / 1.5); if (k <= 0) continue;
      // slithering body on the ground + raised head
      const pts = []; for (let j = 0; j < 10; j++) pts.push([x - j * 26, y + 30 + Math.sin(j * 0.9 - TAU * tq * 2 + i) * 14]);
      tube(c, pts, 30, G.white, LW * 0.8);
      cobra(c, { x, y: y + 30, s: 0.66 * (0.6 + 0.4 * k), rise: 0.55 + 0.45 * k, tq, seed: 40 + i, sway: Math.sin(TAU * tq + i) * 0.5, look: [0.8, 0] });
    }
    c.restore();
    caps(c, 'BYE-BYE!', 540, 320, 112, pop(t, tg - 0.15), { rot: -0.04 });
  });
  // 6 TWIST: band stop; a bare title card
  scene('twist', cutAt(6), (c, t, tq) => {
    c.fillStyle = '#141210'; c.fillRect(0, 0, W0, H0);
    c.strokeStyle = G.white; c.lineWidth = 6; c.strokeRect(70, 520, 940, 760); c.lineWidth = 2; c.strokeRect(88, 538, 904, 724);
    title(c, 'The', 540, 760, 130, pop(t, CUT.twist, 0.2), { still: true });
    title(c, 'Twist?', 540, 960, 220, pop(t, w(6, 'twist') - 0.12, 0.25));
    cobra(c, { x: 540, y: 1450, s: 0.9, tq, seed: 13, rise: 0.4 + 0.6 * eo(seg(t, CUT.twist + 0.1, CUT.twist + 0.6)), look: [0, -1], mouth: 'o', tongue: 0, sway: 0 });
  });
  // 7 ARCHIVE: an inspector searches the ledgers; the pages are blank; NO RECORD
  scene('archive', cutAt(7), (c, t, tq) => {
    const tn = w(7, 'no');
    cam(c, t, CUT.archive, CUT.hanoi, { z0: 1.0, z1: 1.08, cy: 1050, punch: [tn] }, () => {
      bg(c, 'archive');
      poly(c, [[0, 1300], [1080, 1300], [1080, 1920], [0, 1920]], G.g5, LW);
      // open ledger
      c.save(); c.translate(540, 1150);
      poly(c, [[-420, -40], [0, -10], [0, 300], [-420, 280]], G.white, LW); poly(c, [[420, -40], [0, -10], [0, 300], [420, 280]], G.white, LW);
      const blank = t >= tn - 0.1;
      for (let r = 0; r < 7; r++) { [-1, 1].forEach((d) => { const y0 = 20 + r * 36; line(c, [[d * 380, y0 - 10 * (d < 0 ? 1 : 1) + (d < 0 ? -1 : -1) * 0], [d * 40, y0 + 18]], 2, G.g2); if (!blank && r < 6) line(c, [[d * 360, y0 - 4], [d * 360 + d * -(120 + hash(r + d) * 160), y0 + 6]], 5, G.g4); }); }
      // a flipping page
      const fp = ((t - CUT.archive) * 2.4) % 1; if (!blank) { const a = fp * Math.PI; poly(c, [[0, -10], [Math.cos(a) * 400, -40 - Math.sin(a) * 60], [Math.cos(a) * 400, 280 - Math.sin(a) * 60], [0, 300]], G.white, LW * 0.8); }
      c.restore();
      // the inspector with a magnifier, leaning in
      const sweep = Math.sin((t - CUT.archive) * 3.2);
      person(c, { x: 820, y: 1720, s: 1.0, tq, seed: 8, hat: 'bowler', coat: G.dark, legs: false, look: blank ? [0, -0.2] : [-0.7, 0.6], mouth: blank ? 'o' : 'smile',
        armL: [-150 + sweep * 40, -10], armR: [40, 120],
        hold: (cc, rx, ry, lx, ly) => { line(cc, [[lx, ly], [lx - 50, ly - 60]], 12); blob(cc, ellP(lx - 90, ly - 110, 62, 62, 22), 'rgba(250,247,239,.35)', LW * 1.1); } });
      // a little cobra peeks from behind the ledger and shrugs
      if (blank) cobra(c, { x: 230, y: 1130, s: 0.55, rise: eo(seg(t, tn + 0.3, tn + 0.7)), tq, seed: 17, look: [0.6, -0.4], mouth: 'shrug', tilt: 0.3 });
      stamp(c, 'NO RECORD', 540, 1000, 124, t, tn + 0.05, -0.12);
    });
    caps(c, '2025 SEARCH', 540, 300, 104, pop(t, w(7, '2025') - 0.12), { rot: -0.02 });
    if (t > w(7, 'happened') - 0.15) title(c, 'Never happened?', 540, 440, 104, pop(t, w(7, 'happened') - 0.15), { rot: 0.02 });
  });
  // 8 HANOI 1902: a title shade rolls up on a street; a rat pops out of the drain at "rats"
  scene('hanoi', cutAt(8), (c, t, tq) => {
    const tr = w(8, 'rats');
    cam(c, t, CUT.hanoi, CUT.cent, { z0: 1.0, z1: 1.1, cy: 1300, punch: [tr] }, () => {
      bg(c, 'hanoi');
      poly(c, [[380, 1420], [700, 1420], [700, 1500], [380, 1500]], G.ink, LW); for (let i = 0; i < 6; i++) { c.fillStyle = G.g4; c.fillRect(400 + i * 50, 1430, 22, 60); }
      const k = t < tr - 0.12 ? 0 : back(seg(t, tr - 0.12, tr + 0.2));
      c.save(); c.beginPath(); c.rect(0, 0, 1080, 1460); c.clip();
      rat(c, { x: 540, y: 1460 + (1 - k) * 420, s: 1.45, tq, seed: 3, look: [0.4, 0.4], armL: [-60, -120], armR: [60, 40 + Math.sin(TAU * tq * 2) * 30], mouth: 'grin' });
      c.restore();
      poly(c, [[360, 1440], [720, 1440], [720, 1470], [360, 1470]], G.g6, LW * 0.8);
    });
    // roller shade card rolls up to reveal the street
    const up = eio(seg(t, w(8, 'hanoi') + 0.2, w(8, 'really') + 0.25));
    if (up < 1) { const hgt = (1 - up) * 1920; c.fillStyle = '#141210'; c.fillRect(0, 0, 1080, hgt); c.strokeStyle = G.white; c.lineWidth = 6; c.strokeRect(60, Math.max(60, hgt - 1860), 960, Math.min(1800, hgt - 120)); blob(c, ellP(540, hgt, 560, 26, 24), G.g6, LW);
      c.save(); c.beginPath(); c.rect(0, 0, 1080, hgt); c.clip(); title(c, 'Hanoi', 540, 900 - up * 1920, 220, pop(t, w(8, 'hanoi') - 0.12, 0.25)); caps(c, '1902', 540, 700 - up * 1920, 170, Math.max(0.85, pop(t, w(8, '1902') - 0.12, 0.2))); plate(c, 'Meanwhile, for real...', 540, 1150 - up * 1920, 54, 1); c.restore(); }
    else { plate(c, 'Hanoi, 1902', 540, 240, 52, 1); caps(c, 'REALLY!', 540, 380, 110, pop(t, w(8, 'really') - 0.1), { rot: -0.03 }); }
  });
  // 9 ONE CENT: a giant coin and a tail on a scale
  scene('cent', cutAt(9), (c, t, tq) => {
    const tt = w(9, 'tail');
    cam(c, t, CUT.cent, CUT.count, { z0: 1.0, z1: 1.06, cy: 1000, punch: [tt] }, () => {
      bg(c, 'office');
      const tip = Math.sin(TAU * tq / BEAT) * 0.04;
      c.save(); c.translate(540, 1020); c.rotate(tip);
      line(c, [[-380, 0], [380, 0]], 16); poly(c, [[-14, 0], [14, 0], [40, 360], [-40, 360]], G.g5, LW);
      [-1, 1].forEach((d) => { line(c, [[d * 340, 0], [d * 260, 200]], 4); line(c, [[d * 340, 0], [d * 420, 200]], 4); });
      c.save(); c.translate(-340, 120); c.rotate(-tip); coin(c, 0, -10, 135, '1¢', 0, 1); blob(c, ellP(0, 90, 150, 28, 20), G.g2, LW); c.restore();
      c.save(); c.translate(340, 120); c.rotate(-tip); tailStr(c, -110, 30, 1.55, Math.sin(TAU * tq * 2) * 22 * (t > tt - 0.1 ? 1 : 0.3), 0); blob(c, ellP(0, 90, 150, 28, 20), G.g2, LW); c.restore();
      c.restore();
      caps(c, '=', 540, 900, 150, 1);
    });
    title(c, '1 cent', 540, 330, 130, pop(t, w(9, 'cent') - 0.12, 0.25), { rot: -0.03 });
    caps(c, 'PER RAT TAIL', 540, 470, 92, pop(t, w(9, 'rat') - 0.12), { rot: 0.02 });
  });
  // 10 COUNT: tails pile into a bin; the counter rolls to 20,112
  scene('count', cutAt(10), (c, t, tq) => {
    const t1 = w(10, 'twenty'), t2 = w(10, 'tails');
    cam(c, t, CUT.count, CUT.tailless, { z0: 1.06, z1: 1.0, cy: 1100 }, () => {
      bg(c, 'office');
      // counter board
      poly(c, boxP(140, 470, 800, 300), '#141210', LW); c.strokeStyle = G.white; c.lineWidth = 4; c.strokeRect(160, 490, 760, 260);
      const n = Math.round(20112 * eio(seg(t, t1 - 0.3, t2 + 0.1)));
      const s = n.toLocaleString('en-US'); c.font = F.caps(170); c.fillStyle = G.white; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 540, 628);
      // bin with a rising heap of tails
      const lvl = eio(seg(t, CUT.count, t2 + 0.3));
      poly(c, [[250, 1080], [830, 1080], [790, 1520], [290, 1520]], G.g4, LW);
      c.save(); c.beginPath(); c.rect(230, 700, 620, 400); c.clip();
      const r = H.rng(77); const top = 1100 - lvl * 220;
      for (let i = 0; i < 46; i++) { const x = r.range(270, 780), y = top + r.range(0, 260), a = r.range(0, TAU); tailStr(c, x, y, 0.55, Math.sin(TAU * tq + i) * 10, a); }
      c.restore();
      for (let i = 0; i < 6; i++) { line(c, [[260 + i * 4, 1140 + i * 60], [820 - i * 4, 1140 + i * 60]], 3, G.g6); }
      // tails dropping in
      for (let i = 0; i < 5; i++) { const ph = ((t - CUT.count) * 2 + i / 5) % 1; tailStr(c, 320 + i * 100, 760 + ph * 360, 0.6, 0, ph * 5 + i); }
      // the clerk
      rat(c, { x: 900, y: 1700, s: 0.9, tq, seed: 11, look: [-0.8, -0.6], mouth: 'o', armL: [-50, -90], armR: [40, 40] });
    });
    plate(c, 'June 21, 1902', 540, 300, 52, pop(t, w(10, 'june') - 0.12));
    caps(c, 'TAILS IN ONE DAY', 540, 1610, 76, pop(t, t2 - 0.12));
  });
  // 11 TAILLESS: an inspector's magnifier finds a live rat with no tail
  scene('tailless', cutAt(11), (c, t, tq) => {
    const tn = w(11, 'no');
    cam(c, t, CUT.tailless, CUT.snip, { z0: 1.0, z1: 1.1, cy: 1200, x1: 30, punch: [tn] }, () => {
      bg(c, 'hanoi');
      rat(c, { x: 420, y: 1500, s: 1.35, tq, seed: 4, tail: 'stub', look: [0.6, 0.2], mouth: t > tn ? 'sheep' : 'grin', armL: [-60, 60], armR: t > tn ? [70, -110] : [60, 50] });
      const lean = eo(seg(t, w(11, 'spotted') - 0.2, w(11, 'spotted') + 0.3));
      person(c, { x: 860, y: 1640, s: 1.0, tq, seed: 9, hat: 'bowler', coat: G.dark, look: [-0.8, 0.5], mouth: t > tn ? 'o' : 'smile', lean: -lean * 30,
        armL: [-170 - lean * 60, -20 + lean * 60], armR: [60, 120],
        hold: (cc, rx, ry, lx, ly) => { line(cc, [[lx, ly], [lx - 46, ly + 20]], 12); blob(cc, ellP(lx - 100, ly + 30, 70, 70, 22), 'rgba(250,247,239,.35)', LW * 1.2); } });
      if (t > tn - 0.1) { const k = pop(t, tn - 0.1); c.save(); c.translate(260, 1250); c.scale(k, k); title(c, '?', 0, 0, 200, 1, { still: true }); c.restore(); }
    });
    caps(c, 'NO TAIL?!', 540, 330, 120, pop(t, w(11, 'tails') - 0.15), { rot: -0.03 });
  });
  // 12 SNIP: snip, the rat drops and scampers into the drain; at "breed" babies pop up
  scene('snip', cutAt(12), (c, t, tq) => {
    const ts = w(12, 'snipped'), tl = w(12, 'let'), tb = w(12, 'breed');
    cam(c, t, CUT.snip, CUT.farm, { z0: 1.02, z1: 1.0, cy: 1100, punch: [ts] }, () => {
      bg(c, 'hanoi');
      poly(c, [[620, 1520], [980, 1520], [980, 1590], [620, 1590]], G.ink, LW); for (let i = 0; i < 7; i++) { c.fillStyle = G.g4; c.fillRect(640 + i * 48, 1528, 22, 54); }
      const snipped = t >= ts;
      person(c, { x: 300, y: 1700, s: 1.05, tq, seed: 12, hat: 'cap', coat: G.g6, look: snipped ? [0.8, 0.6] : [0.7, 0.2], mouth: 'grin',
        armL: [-60, 110], armR: [190, -40],
        hold: (cc, rx, ry) => { if (snipped) tailStr(cc, rx, ry + 10, 0.8, Math.sin(TAU * tq * 2) * 12, 1.4); } });
      // the scissors
      const op = snipped ? Math.max(0, 1 - (t - ts) * 6) : 0.5 + 0.5 * Math.sin(TAU * (t - CUT.snip) * 2.5);
      scissors(c, 560, 1040, 1.6, op, 0.5);
      // the rat: dangling by the tail, then dropped, then running to the drain
      let rx = 600, ry = 1300, run = false, tail = true;
      if (snipped) { tail = 'stub'; const fall = eo(seg(t, ts, ts + 0.3)); ry = lerp(1300, 1700, fall); if (t > tl - 0.1) { run = true; rx = lerp(600, 800, eio(seg(t, tl - 0.1, tl + 0.5))); ry = lerp(1700, 1560, seg(t, tl + 0.2, tl + 0.6)); } }
      if (!snipped) { c.save(); c.translate(rx, ry); c.rotate(Math.PI + Math.sin(TAU * tq) * 0.15); rat(c, { x: 0, y: 0, s: 0.9, tq, seed: 5, look: [0, 1], mouth: 'o', armL: [-50, -70], armR: [50, -70], tail: false }); c.restore(); tailStr(c, rx - 70, ry - 10, 0.5, 0, -1.4); }
      else if (ry < 1580 || t < tl + 0.6) rat(c, { x: rx, y: ry, s: 0.9, tq, seed: 5, run, tail, look: [0.9, 0], mouth: 'grin' });
      // babies
      if (t > tb - 0.15) for (let i = 0; i < 4; i++) { const k = pop(t, tb - 0.15 + i * 0.09, 0.2); c.save(); c.beginPath(); c.rect(0, 0, 1080, 1540); c.clip(); rat(c, { x: 670 + i * 80, y: 1540 + (1 - k) * 200, s: 0.42, tq, seed: 30 + i, look: [-0.5, 0], mouth: 'grin', hop: Math.abs(Math.sin(TAU * tq * 2 + i)) * 24 }); c.restore(); }
      poly(c, [[600, 1530], [1000, 1530], [1000, 1556], [600, 1556]], G.g6, LW * 0.8);
      if (t > ts - 0.05 && t < ts + 0.8) title(c, 'SNIP!', 760, 880, 130, pop(t, ts - 0.05), { rot: 0.15, still: true });
    });
    if (t > tb - 0.15) caps(c, 'MORE RATS!', 540, 330, 112, pop(t, tb - 0.15), { rot: -0.03 });
  });
  // 13 RAT FARMS: a barn with a sign; rats dance in pens (trucking pan)
  scene('farm', cutAt(13), (c, t, tq) => {
    const pan = eio(seg(t, CUT.farm, CUT.end)) * 160;
    c.save(); c.translate(-pan, 0); c.translate(540 + pan, 1000); c.scale(1.04, 1.04); c.translate(-540 - pan, -1000);
    bg(c, 'farm');
    // barn
    poly(c, [[180, 520], [540, 300], [900, 520], [900, 1000], [180, 1000]], G.g5, LW); poly(c, [[400, 720], [680, 720], [680, 1000], [400, 1000]], G.dark, LW);
    line(c, [[400, 720], [680, 1000]], 8, G.g4); line(c, [[680, 720], [400, 1000]], 8, G.g4);
    poly(c, [[280, 560], [800, 560], [800, 680], [280, 680]], G.white, LW); c.font = F.title(84); c.fillStyle = G.ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('RAT FARM', 540, 624, 480);
    // pens
    for (let p = 0; p < 3; p++) { const x0 = 60 + p * 380; for (let r = 0; r < 4; r++) { const rx = x0 + 60 + (r % 2) * 150, ry = 1310 + Math.floor(r / 2) * 210, hop = Math.max(0, Math.sin(TAU * tq * 2 + r + p)) * 34;
      rat(c, { x: rx, y: ry, s: 0.55, tq, seed: p * 4 + r, mouth: 'grin', hop, armL: [-50, -60 + hop], armR: [50, -60 + hop], look: [0.3 * (r % 2 ? -1 : 1), 0.3] }); }
      for (let k = 0; k < 6; k++) line(c, [[x0 + k * 66, 1100], [x0 + k * 66, 1560]], 10, G.g6); line(c, [[x0, 1150], [x0 + 340, 1150]], 10, G.g6); line(c, [[x0, 1500], [x0 + 340, 1500]], 10, G.g6); }
    c.restore();
    caps(c, 'RAT FARMS!', 540, 300, 120, pop(t, w(13, 'farms') - 0.15), { rot: -0.03 });
  });
  // 14 END: back to the hook's basket; the cobra holds out a coin. "Would you?"
  scene('end', cutAt(14), (c, t, tq) => {
    cam(c, t, CUT.end, DURATION, { z0: 1.0, z1: 1.1, cy: 980 }, () => {
      const hero = hookSet(c, t, tq, { more: 1, look: [0, 0.2], mouth: t > w(14, 'breed') ? 'grin' : 'grin' });
      // a gloved coin offer from the cobra's tail tip
      const k = pop(t, w(14, 'would') - 0.1, 0.3);
      if (k > 0) { tube(c, bez([700, 1300], [820, 1180], [860, 1030 + (1 - k) * 200]), 26, G.white); glove(c, 860, 1010 + (1 - k) * 200, 30, -Math.PI / 2); coin(c, 860, 940 + (1 - k) * 200, 48, '', 0, Math.cos(tq * 4)); }
    });
    title(c, 'Would YOU', 540, 300, 128, pop(t, w(14, 'would') - 0.12, 0.25), { rot: -0.03 });
    caps(c, 'BREED THEM?', 540, 440, 104, pop(t, w(14, 'breed') - 0.12), { rot: 0.02 });
    // iris closes on the cobra in the last 0.5 s
    const ir = seg(t, DURATION - 0.55, DURATION - 0.02);
    if (ir > 0) { const R = lerp(1400, 300, eio(ir)); c.save(); c.beginPath(); c.rect(0, 0, W0, H0); c.arc(540, 820, R, 0, TAU); c.fillStyle = '#0b0a09'; c.fill('evenodd'); c.restore(); }
  });
  // archive splits from the twist card at the second phrase
  CUT.archive = cutAt(7); CUT.hanoi = cutAt(8); CUT.cent = cutAt(9); CUT.count = cutAt(10); CUT.tailless = cutAt(11); CUT.snip = cutAt(12); CUT.farm = cutAt(13); CUT.end = cutAt(14);
  ORDER.sort((a, b) => a[1] - b[1]);

  // ---------------- captions: 3-word groups in the scene layer (they weave with the film) ----------------
  const CAPS = (() => { const out = []; PH.forEach((p) => { const ws = p.words, tx = p.text.replace(/[^A-Za-z0-9'\-,$ ]/g, ' ').replace(/,(?!\d)/g, ' ').split(/\s+/).filter(Boolean);
    const n = Math.min(tx.length, ws.length); let i = 0; while (i < n) { const len = Math.min(3, n - i); const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  function captions(c, t) {
    if (t < 1.55) return;
    const cp = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.25); if (!cp) return;
    const size = 82, y = 1610; c.save(); c.font = F.title(size); c.textBaseline = 'middle'; c.textAlign = 'left'; c.lineJoin = 'round';
    const words = cp.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => c.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W0 - 110) / total);
    const k = 0.88 + 0.12 * back(seg(t, cp.s - 0.05, cp.s + 0.12));
    c.translate(540, y); c.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= cp.grp[i][1] - 0.04; const cur = on && (i === words.length - 1 || t < cp.grp[i + 1][1] - 0.04);
      if (cur) { c.fillStyle = G.white; c.beginPath(); rrectPath(c, x - 14, -size * 0.62, ws[i] + 28, size * 1.2, 16); c.fill(); c.lineWidth = 6; c.strokeStyle = G.ink; c.stroke(); c.fillStyle = G.ink; c.fillText(s, x, 0); }
      else { c.lineWidth = 16; c.strokeStyle = G.ink; c.strokeText(s, x, 0); c.fillStyle = G.white; c.globalAlpha = on ? 1 : 0.55; c.fillText(s, x, 0); c.globalAlpha = 1; }
      x += ws[i] + gap; });
    c.restore();
  }

  // ---------------- composite: scenes, iris, film gate + damage ----------------
  const CUTS = ORDER.map((s) => s[1]).slice(1);
  function sceneAt(t) { let k = 0; for (let i = 0; i < ORDER.length; i++) if (t >= ORDER[i][1]) k = i; return k; }
  function frame(ctx, t) {
    const f = Math.floor(t * 24 + 1e-6), tq = Math.floor(t * 12 + 1e-6) / 12;
    BOIL = Math.floor(t * 12 + 1e-6) % 3; TQ = tq;
    const Lr = cache('scene', () => H.layer(W0, H0)), c = Lr.getContext('2d');
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.filter = 'none';
    c.fillStyle = G.g3; c.fillRect(0, 0, W0, H0);
    const k = sceneAt(t), cur = ORDER[k];
    if (cur[2] === 'iris' && k > 0 && t < cur[1] + 0.4) { // iris opens from the centre over the previous scene
      const u = eio(seg(t, cur[1], cur[1] + 0.4)), prev = ORDER[k - 1];
      c.save(); S[prev[0]](c, t, tq); c.restore();
      const R = u * 1250 + 2; c.save(); c.beginPath(); c.arc(540, 960, R, 0, TAU); c.clip(); S[cur[0]](c, t, tq); c.restore();
      c.beginPath(); c.arc(540, 960, R, 0, TAU); c.lineWidth = 14; c.strokeStyle = G.ink; c.stroke();
    } else { c.save(); S[cur[0]](c, t, tq); c.restore(); }
    captions(c, t);
    // gate
    const gx = 18, gy = 18, gw = W0 - 36, gh = H0 - 36, gr = 40;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W0, H0);
    const cutJump = CUTS.some((ct) => t >= ct && t < ct + 2 / 24) ? 7 : 0;
    const wx = (vnoise(t * 1.3) - 0.5) * 2.4 + (hash(f * 7.1) > 0.985 ? (hash(f) - 0.5) * 5 : 0);
    const wy = (vnoise(t * 1.1 + 40) - 0.5) * 2.6 + (hash(f * 3.3) > 0.985 ? (hash(f + 9) - 0.5) * 6 : 0) + cutJump;
    ctx.save();
    ctx.beginPath(); rrectPath(ctx, gx, gy, gw, gh, gr); ctx.clip();
    ctx.filter = 'blur(0.5px) contrast(1.13)'; ctx.drawImage(Lr, wx, wy); ctx.filter = 'none';
    const fl = (hash(f * 1.618) - 0.5) * 0.08 + (vnoise(t * 3) - 0.5) * 0.04;
    ctx.fillStyle = fl > 0 ? `rgba(255,252,240,${fl})` : `rgba(0,0,0,${-fl})`; ctx.fillRect(gx, gy, gw, gh);
    const sg = Math.floor(t * 2.3);
    for (let i = 0; i < 3; i++) {
      if (hash(sg * 13.7 + i * 3.1) < 0.45) continue;
      const sx = gx + hash(sg * 5.3 + i) * gw + Math.sin(t * 7 + i) * 6, light = hash(sg + i * 9) > 0.4;
      ctx.strokeStyle = light ? 'rgba(245,242,230,.5)' : 'rgba(10,10,8,.45)'; ctx.lineWidth = 0.9 + hash(sg * 2 + i) * 1.6;
      const y0 = hash(sg * 3 + i) * gh * 0.5; ctx.beginPath(); ctx.moveTo(sx, y0); ctx.lineTo(sx + (hash(f + i) - 0.5) * 3, y0 + gh * (0.4 + hash(sg + i * 5) * 0.6)); ctx.stroke();
    }
    const nd = 3 + Math.floor(hash(f * 2.7) * 6);
    for (let i = 0; i < nd; i++) { const dx = gx + hash(f * 11.1 + i * 1.7) * gw, dy = gy + hash(f * 17.3 + i * 2.9) * gh, r = 1 + hash(f + i * 4.4) * 3.4, dark = hash(f * 1.3 + i) > 0.35; ctx.fillStyle = dark ? 'rgba(12,11,10,.75)' : 'rgba(250,248,240,.7)'; ctx.beginPath(); ctx.ellipse(dx, dy, r * (1 + hash(i + f) * 1.5), r, hash(i * 3 + f) * 3, 0, TAU); ctx.fill(); }
    const vg = ctx.createRadialGradient(540, 960, 560, 540, 960, 1180); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(0.7, 'rgba(0,0,0,.14)'); vg.addColorStop(1, 'rgba(0,0,0,.5)'); ctx.fillStyle = vg; ctx.fillRect(gx, gy, gw, gh);
    ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.lineWidth = 16; ctx.filter = 'blur(6px)'; ctx.beginPath(); rrectPath(ctx, gx, gy, gw, gh, gr); ctx.stroke(); ctx.filter = 'none';
    ctx.restore();
  }
  function explainer(ctx, Wd, Hd, t) { ctx.save(); ctx.scale(Wd / W0, Hd / H0); frame(ctx, t); ctx.restore(); }

  // ---------------- sound: Mickey-moused foley (music bed from music_bed.py) ----------------
  function scoreSound(k) {
    const wood = (t, g = 1, f = 900) => k.play('tock', t, { f, gain: 0.3 * g, minor: true });
    const slide = (t, f0, f1, d = 0.4, g = 1) => k.tone(t, { f: [[0, f0], [d, f1]], type: 'sine', dur: d + 0.05, gain: 0.09 * g });
    const boing = (t, g = 1) => { k.tone(t, { f: [[0, 180], [0.08, 420], [0.3, 260]], type: 'triangle', dur: 0.4, gain: 0.12 * g }); k.tone(t, { f: [[0, 360], [0.08, 840], [0.3, 520]], type: 'sine', dur: 0.3, gain: 0.04 * g }); };
    const cym = (t, g = 1) => k.noise(t, { dur: 0.8, filter: 'highpass', f: 5000, gain: 0.1 * g });
    const hiss = (t, d = 0.4, g = 1) => k.noise(t, { dur: d, filter: 'highpass', f: 4200, gain: 0.07 * g, minor: true });
    const coinS = (t, g = 1) => k.play('coin', t, { gain: 0.35 * g });
    k.noise(0, { dur: DURATION, color: 'pink', filter: 'highpass', f: 3000, gain: 0.01, minor: true, a: 0.3, hold: DURATION - 0.6 }); // projector hiss
    CUTS.forEach((ct) => wood(ct, 0.8));
    // hook
    hiss(0.02, 0.5); coinS(0.15, 0.6); for (let x = 0.3; x < w(0, 'more') - 0.2; x += 0.5) wood(x, 0.4, 700);
    slide(w(0, 'more') - 0.2, 300, 1300, 0.22); k.play('pop', w(0, 'more') - 0.02, { f: 420, gain: 0.6 }); k.play('pop', w(0, 'more') + 0.08, { f: 520, gain: 0.5 }); cym(w(0, 'more') + 0.05, 0.7); hiss(w(0, 'cobras', 1), 0.4);
    // title
    k.play('whoosh', CUT.title - 0.1, { dur: 0.4, gain: 0.35 }); k.play('ding', w(1, 'cobra') - 0.05, { f: 'C6', gain: 0.22 }); boing(w(1, 'effect') - 0.08);
    // delhi
    k.play('paper', CUT.delhi + 0.05, { gain: 0.4 }); k.play('slap', w(2, 'cash') - 0.1, { gain: 0.5 }); coinS(w(2, 'cash') - 0.05); coinS(w(2, 'per') + 0.1, 0.7); k.play('ding', w(2, 'cobra'), { f: 'E6', gain: 0.15 });
    // breed
    [w(3, 'bred') - 0.1, w(3, 'bred') + 0.12, w(3, 'home') - 0.1, w(3, 'home') + 0.05].forEach((x, i) => { k.play('pop', x, { f: 480 + i * 70, gain: 0.45 }); hiss(x + 0.05, 0.25, 0.6); });
    for (let i = 0; i < 6; i++) coinS(w(3, 'money') - 0.05 + i * 0.12, 0.6);
    // cancel
    slide(w(4, 'cancelled') - 0.3, 900, 300, 0.25); k.play('stamp', w(4, 'cancelled') - 0.02, { gain: 0.85 }); k.play('thud', w(4, 'cancelled'), { f: 90, gain: 0.45 }); k.play('error', w(4, 'reward'), { f: 'C4', gain: 0.1 });
    // release
    k.play('thud', CUT.release + 0.1, { f: 120, gain: 0.3 }); for (let i = 0; i < 8; i++) { hiss(w(5, 'breeders') + i * 0.2, 0.2, 0.5); wood(w(5, 'breeders') + i * 0.25, 0.4, i % 2 ? 1100 : 800); }
    slide(w(5, 'go') - 0.1, 400, 1500, 0.3); cym(w(5, 'go') + 0.2, 0.5);
    // twist (band stop)
    k.tone(CUT.twist, { f: [[0, 700], [0.25, 160]], type: 'sawtooth', dur: 0.3, gain: 0.05 }); k.play('impact', w(6, 'twist') - 0.05, { gain: 0.45 });
    // archive
    for (let i = 0; i < 5; i++) k.play('paper', CUT.archive + 0.2 + i * 0.4, { gain: 0.3, minor: true });
    k.play('stamp', w(7, 'no') + 0.05, { gain: 0.85 }); k.play('error', w(7, 'record'), { f: 'D4', gain: 0.12 }); slide(w(7, 'happened'), 900, 500, 0.3, 0.8);
    // hanoi
    k.play('shutter', w(8, 'hanoi') + 0.2, { gain: 0.35 }); k.play('roller', w(8, 'hanoi') + 0.2, { gain: 0.3, dur: 0.5 }); slide(w(8, 'rats') - 0.12, 300, 1200, 0.2); k.play('pop', w(8, 'rats') - 0.05, { f: 600, gain: 0.6 }); boing(w(8, 'rats'));
    // cent
    coinS(w(9, 'cent') - 0.05); k.play('ding', w(9, 'tail') - 0.05, { f: 'G5', gain: 0.18 }); wood(w(9, 'tail'), 0.6, 600);
    // count
    for (let x = w(10, 'twenty') - 0.3; x < w(10, 'tails') + 0.1; x += 0.07) k.play('tick', x, { gain: 0.18, minor: true });
    k.play('ding', w(10, 'tails') + 0.1, { f: 'C6', gain: 0.25 }); for (let i = 0; i < 6; i++) wood(CUT.count + 0.3 + i * 0.5, 0.3, 500);
    // tailless
    k.play('pop', w(11, 'spotted'), { f: 380, gain: 0.35 }); slide(w(11, 'no') - 0.1, 800, 1400, 0.25); boing(w(11, 'tails'), 0.8);
    // snip
    k.play('swish', CUT.snip + 0.2, { dur: 0.3, gain: 0.3 }); k.play('click', w(12, 'snipped') - 0.02, { gain: 0.7 }); k.play('click', w(12, 'snipped') + 0.04, { gain: 0.5 });
    slide(w(12, 'snipped') + 0.05, 1200, 300, 0.3); k.play('thud', w(12, 'snipped') + 0.3, { f: 140, gain: 0.35 });
    for (let i = 0; i < 6; i++) wood(w(12, 'let') + i * 0.1, 0.5, 1200);
    for (let i = 0; i < 4; i++) k.play('pop', w(12, 'breed') - 0.15 + i * 0.09, { f: 700 + i * 90, gain: 0.35 });
    // farm
    for (let i = 0; i < 6; i++) { wood(CUT.farm + 0.2 + i * 0.25, 0.4, i % 2 ? 1000 : 700); }
    k.play('stamp', w(13, 'farms') - 0.1, { gain: 0.4, minor: true }); cym(w(13, 'farms'), 0.5);
    // end
    k.play('whoosh', CUT.end, { dur: 0.3, gain: 0.3 }); coinS(w(14, 'would') - 0.05); slide(w(14, 'cobras') - 0.1, 400, 900, 0.3); hiss(w(14, 'cobras') + 0.1, 0.4);
    k.play('ding', DURATION - 0.5, { f: 'G5', gain: 0.18 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W0; window.VIDEO_H = H0;
})();
