// 1930s Rubber Hose Cartoon, warm sepia print, 1080x1920: the CIA's spy cat (Acoustic Kitty, 1960s-1967). Ink kit from made/20261213-cobra-effect; cat, men, sets and shots are new. Unattended run: no storyboard step.
(function () {
  const W0 = 1080, H0 = 1920, TAU = Math.PI * 2;
  const PH = [{"s": 0.25, "e": 2.25, "text": "Why does your dog spin before lying down?", "words": [["why", 0.25], ["does", 0.43], ["your", 0.67], ["dog", 0.92], ["spin", 1.1], ["before", 1.34], ["lying", 1.7], ["down", 2.01]]}, {"s": 2.76, "e": 4.58, "text": "A lumpy rug nearly triples it.", "words": [["a", 2.76], ["lumpy", 2.83], ["rug", 3.21], ["nearly", 3.44], ["triples", 3.89], ["it", 4.42]]}, {"s": 4.88, "e": 5.96, "text": "Rewind to the wild.", "words": [["rewind", 4.88], ["to", 5.31], ["the", 5.46], ["wild", 5.67]]}, {"s": 6.15, "e": 8.61, "text": "Your dog's ancestors had no comfy beds.", "words": [["your", 6.15], ["dogs", 6.47], ["ancestors", 6.79], ["had", 7.5], ["no", 7.74], ["comfy", 7.9], ["beds", 8.3]]}, {"s": 8.79, "e": 10.83, "text": "Just tall grass, leaves and dirt.", "words": [["just", 8.79], ["tall", 9.1], ["grass", 9.42], ["leaves", 9.81], ["and", 10.28], ["dirt", 10.52]]}, {"s": 10.93, "e": 12.2, "text": "So they walked in circles,", "words": [["so", 10.93], ["they", 11.05], ["walked", 11.29], ["in", 11.66], ["circles", 11.78]]}, {"s": 12.48, "e": 14.52, "text": "stamping it all into a flat little nest.", "words": [["stamping", 12.48], ["it", 12.99], ["all", 13.12], ["into", 13.31], ["a", 13.56], ["flat", 13.63], ["little", 13.88], ["nest", 14.26]]}, {"s": 14.73, "e": 16.4, "text": "Sticks and stones? Pushed aside.", "words": [["sticks", 14.73], ["and", 15.11], ["stones", 15.31], ["pushed", 15.69], ["aside", 16.08]]}, {"s": 16.54, "e": 18.96, "text": "Snakes and bugs? Spotted before bedtime.", "words": [["snakes", 16.54], ["and", 16.98], ["bugs", 17.2], ["spotted", 17.49], ["before", 18.01], ["bedtime", 18.45]]}, {"s": 19.15, "e": 23.11, "text": "And on cold nights, that trampled grass kept them off the freezing ground.", "words": [["and", 19.15], ["on", 19.35], ["cold", 19.48], ["nights", 19.75], ["that", 20.14], ["trampled", 20.4], ["grass", 20.93], ["kept", 21.26], ["them", 21.52], ["off", 21.79], ["the", 21.99], ["freezing", 22.18], ["ground", 22.71]]}, {"s": 23.7, "e": 25.64, "text": "Your dog still does the whole routine.", "words": [["your", 23.7], ["dog", 23.95], ["still", 24.14], ["does", 24.45], ["the", 24.7], ["whole", 24.89], ["routine", 25.2]]}, {"s": 26.58, "e": 27.35, "text": "On a pillow.", "words": [["on", 26.58], ["a", 26.75], ["pillow", 26.83]]}, {"s": 28.22, "e": 29.21, "text": "Now the test.", "words": [["now", 28.22], ["the", 28.52], ["test", 28.81]]}, {"s": 29.45, "e": 32.81, "text": "In one test, sixty-two dogs were each put in a little pen.", "words": [["in", 29.45], ["one", 29.6], ["test", 29.83], ["sixtytwo", 30.14], ["dogs", 30.75], ["were", 31.06], ["each", 31.36], ["put", 31.67], ["in", 31.9], ["a", 32.05], ["little", 32.12], ["pen", 32.58]]}, {"s": 33.11, "e": 34.8, "text": "Half got a smooth, flat rug.", "words": [["half", 33.11], ["got", 33.43], ["a", 33.67], ["smooth", 33.75], ["flat", 34.23], ["rug", 34.56]]}, {"s": 35.07, "e": 36.42, "text": "About one in five spun.", "words": [["about", 35.07], ["one", 35.45], ["in", 35.67], ["five", 35.82], ["spun", 36.12]]}, {"s": 37.11, "e": 39.25, "text": "The other half got a lumpy, shaggy rug.", "words": [["the", 37.11], ["other", 37.33], ["half", 37.68], ["got", 37.97], ["a", 38.18], ["lumpy", 38.25], ["shaggy", 38.61], ["rug", 39.04]]}, {"s": 40.0, "e": 42.22, "text": "More than half spun! Some even dug first.", "words": [["more", 40.0], ["than", 40.28], ["half", 40.56], ["spun", 40.83], ["some", 41.11], ["even", 41.39], ["dug", 41.67], ["first", 41.87]]}, {"s": 42.35, "e": 44.69, "text": "So that circle isn't your dog being weird.", "words": [["so", 42.35], ["that", 42.49], ["circle", 42.78], ["isnt", 43.2], ["your", 43.48], ["dog", 43.77], ["being", 43.98], ["weird", 44.33]]}, {"s": 45.13, "e": 46.32, "text": "It's making the bed.", "words": [["its", 45.13], ["making", 45.37], ["the", 45.84], ["bed", 46.08]]}, {"s": 46.41, "e": 49.11, "text": "So how many spins does your dog do before it flops?", "words": [["so", 46.41], ["how", 46.55], ["many", 46.75], ["spins", 47.02], ["does", 47.36], ["your", 47.63], ["dog", 47.9], ["do", 48.1], ["before", 48.24], ["it", 48.64], ["flops", 48.78]]}];
  const w = (i, word, n = 0) => { const xs = PH[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const PS = (i) => PH[i].s, PE = (i) => PH[i].e;
  const DURATION = +(PH[PH.length - 1].e + 1.15).toFixed(2);
  const BEATS = PH.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const clamp = H.clamp, back = H.ease.back, eo = H.ease.out, eio = H.ease.inOut, lerp = H.lerp;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const pop = (t, a, d = 0.25) => (t < a ? 0 : back(seg(t, a, a + d)));
  // warm paper greys: 6 background steps + character white and ink
  const G = { ink: '#0c0e10', white: '#f4f6f6', g1: '#d4d9db', g2: '#b9bfc2', g3: '#9aa1a5', g4: '#7b8287', g5: '#5d6469', g6: '#41474c', dark: '#22272b', shade: '#d4d9db' }; // cool silver-nitrate print
  const F = { title: (s) => `400 ${s}px "Shrikhand"`, caps: (s) => `400 ${s}px "Limelight"`, card: (s) => `400 ${s}px "IM Fell English SC"` };
  try { [F.title(120), F.caps(80), F.card(48)].forEach((f) => document.fonts.load(f, 'AaZz09?!,.')); } catch (e) { /* render anyway */ }
  let LW = 6;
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
    c.lineWidth = size * 0.11; c.strokeStyle = G.ink; c.beginPath(); rrectPath(c, -wd / 2, -h / 2, wd, h, size * 0.2); c.fillStyle = G.white; c.fill(); c.stroke();
    c.lineWidth = size * 0.04; c.beginPath(); rrectPath(c, -wd / 2 + size * 0.14, -h / 2 + size * 0.14, wd - size * 0.28, h - size * 0.28, size * 0.12); c.stroke();
    c.fillStyle = G.ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(str, 0, size * 0.04);
    c.restore();
  }

  function coin(c, x, y, r, label = '', rot = 0, edge = 1) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(edge, 1);
    blob(c, ellP(0, 0, r, r, 22), G.white, LW * 0.9);
    c.beginPath(); c.arc(0, 0, r * 0.74, 0, TAU); c.lineWidth = LW * 0.5; c.strokeStyle = G.ink; c.stroke();
    if (label && Math.abs(edge) > 0.4) { c.font = F.caps(r * 0.9); c.fillStyle = G.ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, 0, r * 0.06); }
    else if (Math.abs(edge) > 0.4) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.2 : r * 0.45; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fillStyle = G.ink; c.fill(); }
    c.restore();
  }
  function coinStack(c, x, y, n, r) { for (let i = 0; i < n; i++) { const yy = y - i * r * 0.3; blob(c, ellP(x + Math.sin(i * 2.1) * 4, yy, r, r * 0.34, 18), G.white, LW * 0.8); } }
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
      const g = c.createRadialGradient(bx, by, 0, bx, by, rr); g.addColorStop(0, light ? `rgba(244,248,250,${k})` : `rgba(10,14,18,${k})`); g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g; c.fillRect(bx - rr, by - rr, rr * 2, rr * 2);
    }
    c.restore();
  }
  function grainLayer(c, seed, wd = W0, h = H0) {
    const r = H.rng(seed);
    for (let i = 0; i < 9000; i++) { const s = r.range(1, 2.6); c.fillStyle = r() > 0.5 ? 'rgba(240,246,250,0.07)' : 'rgba(10,14,18,0.07)'; c.fillRect(r() * wd, r() * h, s, s); }
  }
  const ol = (c, pts, fill, lw = 3) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fillStyle = fill; c.fill(); c.lineWidth = lw; c.strokeStyle = G.g6; c.stroke(); };
  const BW = 1400, BH = 2200, BX = (W0 - BW) / 2, BY = (H0 - BH) / 2; // backgrounds are painted larger than the frame so camera moves stay covered
  // ---------------- sets ----------------
  const paint = (seed, fn, k = 1) => { const L = H.layer(BW * k, BH), c = L.getContext('2d'); c.translate(-BX, -BY); fn(c, H.rng(seed)); grainLayer(c, seed + 1, BX + BW * k, BY + BH); return L; };
  const floorBoards = (c, y0, base, k = 1) => { ol(c, [[BX, y0], [BX + BW * k, y0], [BX + BW * k, BY + BH], [BX, BY + BH]], base, 4); for (let i = -4; i < 20 * k; i++) { c.strokeStyle = 'rgba(20,26,30,.3)'; c.lineWidth = 3; c.beginPath(); c.moveTo(540 + (i - 8) * 90, y0); c.lineTo(540 + (i - 8) * 190, BY + BH); c.stroke(); } };
  // ---------------- painted backgrounds (cool silver-nitrate greys) ----------------
  const BG = {
    room: () => paint(11, (c) => { // living room: diamond wallpaper, window, skirting, boards
      wash(c, BX, BY, BW, 1250 - BY, G.g3, 11, 0.06);
      for (let y = BY + 20; y < 1180; y += 110) for (let x = BX + (((y - BY) / 110 | 0) % 2) * 55; x < BX + BW; x += 110) { c.fillStyle = 'rgba(65,71,76,.22)'; c.beginPath(); c.moveTo(x, y - 22); c.lineTo(x + 14, y); c.lineTo(x, y + 22); c.lineTo(x - 14, y); c.closePath(); c.fill(); }
      ol(c, [[690, 250], [1010, 250], [1010, 700], [690, 700]], G.g1, 7); c.strokeStyle = G.g6; c.lineWidth = 9; c.beginPath(); c.moveTo(850, 250); c.lineTo(850, 700); c.moveTo(690, 475); c.lineTo(1010, 475); c.stroke();
      ol(c, [[650, 220], [740, 220], [720, 780], [640, 790]], G.g5, 5); ol(c, [[960, 220], [1050, 220], [1060, 790], [980, 780]], G.g5, 5);
      ol(c, [[90, 380], [380, 380], [380, 640], [90, 640]], G.g5, 6); ol(c, [[115, 405], [355, 405], [355, 615], [115, 615]], G.g2, 3);
      c.fillStyle = G.g6; [[175, 510], [295, 510]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y - 22, 20, 0, TAU); c.arc(x, y + 22, 20, 0, TAU); c.fill(); }); c.fillRect(175, 500, 120, 22); [[155, 490], [155, 532], [315, 490], [315, 532]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 18, 0, TAU); c.fill(); });
      ol(c, [[BX, 1160], [BX + BW, 1160], [BX + BW, 1250], [BX, 1250]], G.g5, 4);
      floorBoards(c, 1250, G.g4);
    }),
    wild: () => paint(21, (c, r) => { // dusk meadow: moon, hills, far grass
      wash(c, BX, BY, BW, 1300 - BY, G.g2, 21, 0.05);
      c.beginPath(); c.arc(820, 380, 120, 0, TAU); c.fillStyle = G.g1; c.fill(); c.lineWidth = 4; c.strokeStyle = G.g5; c.stroke();
      ol(c, [[BX, 980], [180, 860], [460, 930], [760, 830], [BX + BW, 900], [BX + BW, 1300], [BX, 1300]], G.g4, 4);
      ol(c, [[BX, 1120], [300, 1060], [700, 1110], [BX + BW, 1050], [BX + BW, 1300], [BX, 1300]], G.g5, 4);
      ol(c, [[BX, 1240], [BX + BW, 1240], [BX + BW, BY + BH], [BX, BY + BH]], G.g4, 4);
      for (let i = 0; i < 160; i++) { const x = BX + r() * BW, y = 1080 + r() * 180; c.strokeStyle = 'rgba(34,39,43,.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + r.range(-8, 8), y - r.range(16, 40)); c.stroke(); }
      for (let i = 0; i < 70; i++) { const x = BX + r() * BW, y = 1300 + r() * 700; c.fillStyle = 'rgba(34,39,43,.25)'; c.fillRect(x, y, r.range(8, 22), 5); }
    }),
    night: () => paint(31, (c, r) => { // cold night: stars, frosty ground
      wash(c, BX, BY, BW, 1240 - BY, G.g6, 31, 0.05);
      for (let i = 0; i < 70; i++) { const x = BX + r() * BW, y = BY + r() * 1000, s = r.range(3, 8); c.fillStyle = G.g1; c.fillRect(x - s / 2, y - 1, s, 2); c.fillRect(x - 1, y - s / 2, 2, s); }
      c.beginPath(); c.arc(250, 330, 90, 0, TAU); c.fillStyle = G.g1; c.fill(); c.beginPath(); c.arc(290, 300, 80, 0, TAU); c.fillStyle = G.g6; c.fill();
      ol(c, [[BX, 1030], [260, 940], [620, 1010], [BX + BW, 930], [BX + BW, 1240], [BX, 1240]], G.g5, 4);
      ol(c, [[BX, 1240], [BX + BW, 1240], [BX + BW, BY + BH], [BX, BY + BH]], G.g2, 4);
      for (let i = 0; i < 260; i++) { const x = BX + r() * BW, y = 1260 + r() * 800; c.strokeStyle = 'rgba(244,246,246,.75)'; c.lineWidth = 2.5; const s = r.range(5, 12); c.beginPath(); c.moveTo(x - s, y); c.lineTo(x + s, y); c.moveTo(x, y - s * 0.6); c.lineTo(x, y + s * 0.6); c.stroke(); }
    }),
    lab: () => paint(41, (c) => { // test room: tiles, clock, checker floor
      wash(c, BX, BY, BW, 1150 - BY, G.g2, 41);
      for (let y = BY; y < 1150; y += 90) for (let x = BX; x < BX + BW; x += 90) { c.strokeStyle = 'rgba(93,100,105,.35)'; c.lineWidth = 2.5; c.strokeRect(x, y, 90, 90); }
      c.beginPath(); c.arc(860, 330, 92, 0, TAU); c.fillStyle = G.white; c.fill(); c.lineWidth = 10; c.strokeStyle = G.g6; c.stroke(); c.lineWidth = 8; c.beginPath(); c.moveTo(860, 330); c.lineTo(860, 270); c.moveTo(860, 330); c.lineTo(905, 345); c.stroke();
      for (let r = 0; r < 11; r++) for (let k = -1; k < 15; k++) { const y0 = 1150 + r * 90; ol(c, [[BX + k * 100, y0], [BX + k * 100 + 100, y0], [BX + k * 100 + 100, y0 + 90], [BX + k * 100, y0 + 90]], (r + k) % 2 ? G.g3 : G.g5, 1); }
    }),
    card: () => paint(51, (c) => { // title-card wall with rays
      wash(c, BX, BY, BW, BH, G.g5, 51, 0.06);
      for (let i = 0; i < 24; i++) { if (i % 2) continue; const a = i / 24 * TAU, b = (i + 1) / 24 * TAU; c.beginPath(); c.moveTo(540, 900); c.lineTo(540 + Math.cos(a) * 1700, 900 + Math.sin(a) * 1700); c.lineTo(540 + Math.cos(b) * 1700, 900 + Math.sin(b) * 1700); c.closePath(); c.fillStyle = 'rgba(34,39,43,.22)'; c.fill(); }
    }),
  };
  const bg = (c, k, dx = 0) => c.drawImage(cache(k, BG[k]), BX + dx, BY);
  const glow = (c, x, y, r, a = 0.4) => { const g = c.createRadialGradient(x, y, r * 0.05, x, y, r); g.addColorStop(0, `rgba(244,246,246,${a})`); g.addColorStop(1, 'rgba(244,246,246,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
  function at(c, x, y, s, rot, fn) { const o = LW; c.save(); c.translate(x, y); if (rot) c.rotate(rot); const sx = Array.isArray(s) ? s[0] : s, sy = Array.isArray(s) ? s[1] : s; c.scale(sx, sy); LW = o * Math.pow(Math.abs(sy), -0.6); fn(); LW = o; c.restore(); }
  const txt = (c, str, x, y, font, col = G.ink, mw = 900, al = 'center') => { c.font = font; c.fillStyle = col; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(str, x, y, mw); };

  // ---------------- characters: Patch the dog (white, one dark ear, eye patch) and the wolf ----------------
  // side view facing +x, feet at (x,y); ~520 wide, ~430 tall at s=1. o.turn: angle around the vertical (x scale = cos)
  function dogHeadSide(c, o, wolf, body) {
    const tq = o.tq || 0;
    if (wolf) [[-1, G.g6], [1, body]].forEach(([d, col]) => poly(c, [[-62 + d * 14, -52], [-36 + d * 18, -168], [14 + d * 12, -74]], col, LW));
    blob(c, ellP(0, 0, 100, 90, 28), body, LW);
    if (!wolf) { c.save(); c.beginPath(); c.ellipse(26, -26, 48, 58, 0, 0, TAU); c.fillStyle = G.g3; c.fill(); c.restore(); }
    const sn = wolf ? [108, 34, 98, 46] : [82, 34, 72, 52];
    blob(c, ellP(sn[0], sn[1], sn[2], sn[3], 24), wolf ? G.g1 : G.white, LW);
    const nx = sn[0] + sn[2] - 14; blob(c, ellP(nx, sn[1] - 18, 25, 19, 14), G.ink, LW * 0.6); c.beginPath(); c.ellipse(nx + 4, sn[1] - 25, 7, 4, -0.3, 0, TAU); c.fillStyle = G.white; c.fill();
    const m = o.mouth || 'smile';
    if (m === 'open') { blob(c, [[nx - 10, sn[1] + 22], [sn[0] - 30, sn[1] + 30], [sn[0] - 10, sn[1] + 80], [nx - 30, sn[1] + 66]], G.ink, LW * 0.6); blob(c, ellP(sn[0] + 10, sn[1] + 62, 22, 14, 12), G.g3, 0); }
    else if (m === 'tongue') { line(c, bez([nx, sn[1] + 24], [sn[0] + 10, sn[1] + 44], [sn[0] - 40, sn[1] + 26], 10), LW * 0.9); blob(c, ellP(sn[0] + 4, sn[1] + 60 + Math.sin(tq * 14) * 5, 20, 30, 14), G.g3, LW * 0.6); }
    else if (m === 'flat') line(c, [[nx - 6, sn[1] + 28], [sn[0] - 34, sn[1] + 28]], LW * 0.9);
    else line(c, bez([nx - 4, sn[1] + 24], [sn[0] + 4, sn[1] + 50], [sn[0] - 44, sn[1] + 22], 10), LW * 0.9);
    const lk = o.look || [0.6, 0], bl = Math.max(o.lid || 0, o.blink != null ? o.blink : (tq < 0.4 ? 0 : blinkAt(tq, (o.seed || 0) + 11))), wd = o.wide ? 1.2 : 1;
    if (o.sleep) [[6, -20], [52, -24]].forEach(([x, y]) => line(c, bez([x - 22, y], [x, y + 18], [x + 22, y], 8), LW * 1.2));
    else if (o.dizzy) [[6, -20, 30], [52, -24, 26]].forEach(([x, y, r]) => { blob(c, ellP(x, y, r, r * 1.3, 18), G.white, LW * 0.8); const pts = []; for (let i = 0; i < 26; i++) { const a = i * 0.5 + tq * 14, rr = i * 0.95; pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr * 1.3]); } line(c, pts, 4); });
    else { pieEye(c, 6, -20, 30 * wd, 40 * wd, lk[0], lk[1], bl, body); pieEye(c, 52, -24, 26 * wd, 38 * wd, lk[0], lk[1], bl, body); }
    if (o.brow) [[6, -20], [52, -24]].forEach(([x, y]) => line(c, [[x - 18, y - 52 - o.brow * 8], [x + 18, y - 52 + o.brow * 8]], LW * 1.2));
    if (!wolf) { const sw = Math.sin(TAU * tq / (BEAT * 2)) * 0.16 + (o.earFly || 0); c.save(); c.translate(-40, -66); c.rotate(sw); blob(c, [[-10, -4], [34, 0], [26, 70], [6, 124], [-26, 118], [-40, 60]], G.g6, LW); c.restore(); }
    if (o.cap) { blob(c, [[-90, -50], [-40, -110], [40, -96], [90, -60], [60, -48], [-60, -40]], G.g5, LW); tube(c, bez([-60, -100], [-150, -140], [-170, -40], 10), 30, G.g5); blob(c, ellP(-172, -30, 22, 22, 12), G.white, LW * 0.8); }
  }
  function dog(c, o) {
    const tq = o.tq || 0, s = o.s || 1, wolf = !!o.wolf, body = wolf ? G.g4 : G.white;
    let sx = o.turn != null ? Math.cos(o.turn) : 1; sx = Math.sign(sx || 1) * Math.max(0.42, Math.abs(sx));
    at(c, o.x, o.y, [s * sx * (o.dir || 1), s], o.rot || 0, () => {
      const wk = o.walk ? 1 : 0, ph = TAU * tq * (o.rate || 1.8), bob = wk ? Math.sin(ph * 2) * 7 : breathe(tq + (o.seed || 0) * 0.1) * 3;
      const wg = Math.sin(TAU * tq / (o.wag ? 0.25 : BEAT * 2)) * (o.wag ? 34 : 14);
      if (wolf) { const tl = bez3([-150, -230 + bob], [-250, -240], [-290 + wg * 0.5, -160], [-320 + wg * 0.5, -100], 18); tube(c, tl, 58, G.g4); tube(c, tl.slice(13), 50, G.g1, 0); }
      else tube(c, bez3([-160, -236 + bob], [-250, -270], [-250 + wg, -380], [-176 + wg, -360], 18), 26, G.white);
      const leg = (hx, i, col) => { const a = ph + i * Math.PI / 2 * 1.9, dg = o.dig && i === 3 ? Math.sin(tq * 40) : 0; const fx = hx + wk * Math.cos(a) * 50 + dg * 60, fy = -wk * Math.max(0, Math.sin(a)) * 34 - Math.max(0, dg) * 40 - (o.stamp ? Math.max(0, Math.sin(TAU * tq * 2.5 + i * 1.7)) * 46 : 0); tube(c, bez([hx, -150 + bob], [hx + 8, -76], [fx, fy - 14]), 34, col); blob(c, ellP(fx + 16, fy - 10, 36, 20, 14), wolf ? G.g6 : G.ink, LW * 0.8); };
      const shade = wolf ? G.g5 : G.g2;
      leg(-92, 1, shade); leg(118, 3, shade);
      const bd = ellP(8, -212 + bob, 176, 92, 30, (a) => 1 + 0.05 * Math.cos(2 * a)); blob(c, bd, body, LW);
      c.save(); c.beginPath(); smoothClosed(c, bd); c.clip();
      if (wolf) { c.fillStyle = G.g5; c.beginPath(); c.ellipse(0, -300 + bob, 190, 58, 0, 0, TAU); c.fill(); c.fillStyle = G.g1; c.beginPath(); c.ellipse(20, -120 + bob, 160, 36, 0, 0, TAU); c.fill(); }
      else { c.fillStyle = G.g3; c.beginPath(); c.ellipse(-70, -250 + bob, 62, 46, 0.2, 0, TAU); c.fill(); }
      c.restore();
      leg(-124, 0, body); leg(84, 2, body);
      if (o.over) o.over(c);
      at(c, 178, -306 + bob + (o.headY || 0), 1, (o.tilt || 0) + Math.sin(TAU * tq / 2) * 0.02, () => dogHeadSide(c, o, wolf, body));
    });
  }
  // curled asleep, top-side view; centre (x,y), ~520 wide
  function dogCurl(c, o) {
    const tq = o.tq || 0, wolf = !!o.wolf, body = wolf ? G.g4 : G.white, br = breathe(tq * 0.5) * 0.03;
    at(c, o.x, o.y, [o.s || 1, o.s || 1], 0, () => {
      blob(c, ellP(0, -90, 250 * (1 + br), 120 * (1 + br), 30), body, LW);
      if (wolf) { c.save(); c.beginPath(); c.ellipse(0, -90, 250, 120, 0, 0, TAU); c.clip(); c.fillStyle = G.g5; c.beginPath(); c.ellipse(-30, -190, 260, 80, 0, 0, TAU); c.fill(); c.restore(); }
      const tl = bez3([-230, -80], [-260, 40], [0, 60], [150, 20], 18); tube(c, tl, wolf ? 56 : 28, body); if (wolf) tube(c, tl.slice(13), 48, G.g1, 0);
      at(c, 170, -70, 0.9, 0.12, () => dogHeadSide(c, { ...o, sleep: true, mouth: 'flat' }, wolf, body));
      if (o.zzz) [0, 1, 2].forEach((i) => { const u = (tq * 0.6 + i / 3) % 1; title(c, 'z', 250 + u * 120, -240 - u * 220, 60 + u * 40, 1, { still: true }); });
    });
  }
  // front view, sitting; feet at (x,y); ~760 tall at s=1
  function dogFront(c, o) {
    const tq = o.tq || 0, s = o.s || 1, br = breathe(tq + (o.seed || 0) * 0.13);
    at(c, o.x, o.y, [s, s], o.rot || 0, () => {
      const wg = Math.sin(TAU * tq / (o.wag ? 0.25 : BEAT * 2)) * (o.wag ? 0.5 : 0.18);
      at(c, 90, -90, 1, wg, () => tube(c, bez3([0, 0], [80, -20], [150, -110], [120, -190], 14), 28, G.white));
      [-1, 1].forEach((d) => blob(c, ellP(d * 100, -90, 70, 90, 18), G.white, LW));
      const bd = ellP(0, -200, 122, 168 * (1 + 0.02 * br), 28, (a) => 1 + 0.1 * Math.sin(a)); blob(c, bd, G.white, LW);
      c.save(); c.beginPath(); smoothClosed(c, bd); c.clip(); c.fillStyle = G.g3; c.beginPath(); c.ellipse(70, -150, 60, 50, 0.3, 0, TAU); c.fill(); c.restore();
      [-1, 1].forEach((d) => { tube(c, bez([d * 40, -120], [d * 44, -60], [d * 46, -24]), 30, G.white); shoe(c, d * 52, -14, 0.9, d); });
      const aL = o.armL || [-30, 150], aR = o.armR || [30, 150];
      const arms = () => [[-86, aL, -1], [86, aR, 1]].forEach(([sx, a, d]) => { const p0 = [sx, -300], gp = [p0[0] + a[0], p0[1] + a[1]], mid = [(p0[0] + gp[0]) / 2 + d * 30, (p0[1] + gp[1]) / 2 + 20]; tube(c, bez(p0, mid, gp), 30, G.white); glove(c, gp[0], gp[1], 30, Math.atan2(gp[1] - mid[1], gp[0] - mid[0])); });
      if (!o.armsFront) arms();
      at(c, 0, -470 + br * 3, 1, (o.tilt || 0) + Math.sin(TAU * tq / 2) * 0.03, () => {
        const sw = Math.sin(TAU * tq / (BEAT * 2)) * 0.12;
        [-1, 1].forEach((d) => { c.save(); c.translate(d * 100, -60); c.rotate(-d * (0.15 + sw)); blob(c, [[-d * 10, -10], [d * 38, -4], [d * 44, 80], [d * 22, 150], [-d * 16, 140], [-d * 22, 60]], G.g6, LW); c.restore(); });
        blob(c, ellP(0, 0, 124, 112, 30, (a) => 1 + 0.04 * Math.sin(2 * a)), G.white, LW);
        c.save(); c.beginPath(); c.ellipse(46, -24, 54, 62, 0, 0, TAU); c.fillStyle = G.g3; c.fill(); c.restore();
        const lk = o.look || [0, 0], bl = Math.max(o.lid || 0, o.blink != null ? o.blink : (tq < 0.4 ? 0 : blinkAt(tq, (o.seed || 0) + 7))), wd = o.wide ? 1.2 : 1;
        if (o.happy) [-1, 1].forEach((d) => line(c, bez([d * 44 - 26, -14], [d * 44, -50], [d * 44 + 26, -14], 8), LW * 1.3));
        else [-1, 1].forEach((d) => pieEye(c, d * 44, -24, 32 * wd, 42 * wd, lk[0], lk[1], bl, d > 0 ? G.g3 : G.white));
        if (o.brow) [-1, 1].forEach((d) => line(c, [[d * 18, -78 + o.brow * 10], [d * 74, -78 - o.brow * 10]], LW * 1.3));
        blob(c, ellP(0, 58, 72, 48, 22), G.white, LW);
        blob(c, ellP(0, 34, 30, 22, 14), G.ink, LW * 0.6); c.beginPath(); c.ellipse(-8, 28, 8, 4, -0.3, 0, TAU); c.fillStyle = G.white; c.fill();
        const m = o.mouth || 'smile';
        if (m === 'open') { blob(c, ellP(0, 82, 26, 22 + 4 * Math.sin(tq * 9), 16), G.ink, LW * 0.6); blob(c, ellP(0, 94, 15, 8, 10), G.g3, 0); }
        else if (m === 'flat') line(c, [[-30, 80], [30, 80]], LW * 0.9);
        else if (m === 'smug') line(c, bez([-26, 80], [10, 92], [40, 66], 8), LW * 0.9);
        else { line(c, [[0, 56], [0, 74]], LW * 0.8); line(c, bez([-38, 70], [-18, 90], [0, 74], 8), LW * 0.9); line(c, bez([38, 70], [18, 90], [0, 74], 8), LW * 0.9); }
        if (o.cap) { blob(c, [[-128, -40], [-90, -120], [0, -142], [90, -120], [128, -40], [0, -60]], G.g5, LW); tube(c, bez([80, -120], [190, -150], [200, -20], 10), 34, G.g5); blob(c, ellP(202, -8, 26, 26, 12), G.white, LW * 0.8); }
      });
      if (o.armsFront) arms();
      if (o.hold) o.hold(c, 86 + aR[0], -300 + aR[1], -86 + aL[0], -300 + aL[1]);
    });
  }

  // ---------------- props ----------------
  function rug(c, x, y, s, lumpy, tq = 0, seed = 1) {
    at(c, x, y, s, 0, () => {
      if (!lumpy) { blob(c, ellP(0, 0, 330, 92, 30), G.g5, LW); c.beginPath(); c.ellipse(0, 0, 290, 72, 0, 0, TAU); c.lineWidth = 10; c.strokeStyle = G.g2; c.stroke(); c.beginPath(); c.ellipse(0, 0, 200, 46, 0, 0, TAU); c.lineWidth = 5; c.strokeStyle = G.g3; c.stroke(); return; }
      blob(c, ellP(0, 0, 340, 98, 34, (a) => 1 + 0.06 * Math.sin(a * 9 + seed)), G.g2, LW);
      const r = H.rng(seed);
      for (let i = 0; i < 7; i++) { const a = r() * TAU, rr = r.range(0.15, 0.7), lx = Math.cos(a) * 300 * rr, ly = Math.sin(a) * 80 * rr - 10, k = 1 + 0.06 * breathe(tq + i * 0.1); blob(c, ellP(lx, ly, r.range(42, 70) * k, r.range(22, 34) * k, 16), G.g1, LW * 0.7); }
      for (let i = 0; i < 46; i++) { const a = i / 46 * TAU, px = Math.cos(a) * 340, py = Math.sin(a) * 98; if (py < -40) continue; line(c, [[px, py], [px * 1.05 + Math.sin(i + tq * 6) * 3, py + 26]], 4); }
      for (let i = 0; i < 40; i++) { const px = r.range(-280, 280), py = r.range(-60, 60); if ((px / 300) ** 2 + (py / 80) ** 2 > 1) continue; line(c, [[px, py], [px + 4, py - 14]], 3, G.g4); }
    });
  }
  function pillow(c, x, y, s, tq = 0) {
    at(c, x, y, s, 0, () => {
      const k = 1 + 0.03 * breathe(tq);
      blob(c, [[-340, -60], [-120, -140 * k], [120, -140 * k], [340, -60], [370, 30], [120, 96], [-120, 96], [-370, 30]], G.g1, LW); [-1, 1].forEach((d) => line(c, bez([d * 60, -110], [d * 90, -10], [d * 60, 80], 8), 4, G.g4));
      line(c, bez([-320, 10], [0, -30], [320, 10], 14), 6, G.g4); blob(c, ellP(0, -10, 22, 16, 10), G.g3, 4);
      [-1, 1].forEach((d) => { line(c, [[d * 350, 0], [d * 410, 40]], 6); for (let i = -2; i <= 2; i++) line(c, [[d * 410, 40], [d * 410 + i * 9, 92 + Math.sin(tq * 6 + i) * 4]], 4); blob(c, ellP(d * 410, 40, 14, 14, 10), G.g2, 4); });
    });
  }
  function tuft(c, x, y, h, tq, seed, col = G.g5, bend = 0) {
    const r = H.rng(seed); for (let i = 0; i < 5; i++) { const bx = x + (i - 2) * 16, hh = h * r.range(0.7, 1.1), sw = Math.sin(TAU * tq / (BEAT * 2) + seed + i) * 10 + bend; poly(c, [[bx - 9, y], [bx + 9, y], [bx + sw + (i - 2) * 10, y - hh]], col, LW * 0.5); }
  }
  function grassBand(c, y, tq, seed, h = 200, flat = null, col = G.g5) { for (let i = 0; i < 16; i++) { const x = -80 + i * 82 + (seed % 3) * 20; let hh = h, bend = 0; if (flat) { const d = Math.hypot((x - flat.x) / flat.rx, (y - flat.y) / flat.ry); if (d < 1) { hh = lerp(h * 0.22, h, d * d * flat.k + (1 - flat.k)); bend = 46 * flat.k * Math.sign(x - flat.x); } } tuft(c, x, y, hh, tq, seed + i, col, bend); } }
  function stick(c, x, y, s, rot) { at(c, x, y, s, rot, () => { tube(c, [[-110, 0], [110, 0]], 22, G.g4); tube(c, [[30, 0], [80, -40]], 14, G.g4); }); }
  function stone(c, x, y, s, rot) { at(c, x, y, s, rot, () => { blob(c, [[-60, 10], [-50, -36], [0, -52], [52, -30], [62, 14], [0, 30]], G.g3, LW); line(c, [[-20, -20], [14, -30]], 4, G.g5); }); }
  function snake(c, x, y, s, tq, flee = 0) { at(c, x, y, s, 0, () => { const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push([-260 + u * 420, Math.sin(u * 9 - tq * 10) * 26 * (1 - u * 0.3)]); } tube(c, pts, 34, G.g3); for (let i = 2; i < 18; i += 3) line(c, [[pts[i][0], pts[i][1] - 14], [pts[i][0] + 8, pts[i][1] + 14]], 4, G.g6); const hd = pts[20]; poly(c, [[hd[0] - 6, hd[1]], [hd[0] + 30, hd[1] - 36], [hd[0] + 74, hd[1] - 10], [hd[0] + 74, hd[1] + 10], [hd[0] + 30, hd[1] + 32]], G.g3, LW); for (let i = 3; i < 19; i += 2) line(c, [[pts[i][0] - 8, pts[i][1] - 8], [pts[i][0], pts[i][1]], [pts[i][0] - 8, pts[i][1] + 8]], 3, G.g5); pieEye(c, hd[0] + 40, hd[1] - 12, 15, 20, 0.8, 0, 0, G.g3); { const fk = Math.sin(tq * 30) * 6; line(c, [[hd[0] + 74, hd[1]], [hd[0] + 104, hd[1] + fk]], 4); line(c, [[hd[0] + 104, hd[1] + fk], [hd[0] + 120, hd[1] - 10 + fk]], 4); line(c, [[hd[0] + 104, hd[1] + fk], [hd[0] + 120, hd[1] + 10 + fk]], 4); } if (flee) [0, 1, 2].forEach((i) => line(c, [[-300 - i * 40, -30 + i * 30], [-380 - i * 40, -30 + i * 30]], 6)); }); }
  function beetle(c, x, y, s, tq) { at(c, x, y, s, 0, () => { for (let i = -1; i <= 1; i++) [-1, 1].forEach((d) => line(c, [[i * 22, 0], [i * 26 + Math.sin(tq * 30 + i) * 6, d * 46]], 5)); blob(c, ellP(0, 0, 50, 36, 16), G.g6, LW); line(c, [[0, -34], [0, 34]], 4, G.g2); blob(c, ellP(52, 0, 20, 18, 12), G.ink, LW * 0.6); [-1, 1].forEach((d) => line(c, bez([66, d * 6], [90, d * 20], [100, d * 34], 6), 4)); }); }
  function bed(c, x, y, s) { at(c, x, y, s, 0, () => { poly(c, boxP(-230, -170, 30, 220), G.g5, LW); poly(c, boxP(200, -120, 30, 170), G.g5, LW); poly(c, boxP(-210, -60, 430, 60), G.g2, LW); blob(c, ellP(-140, -86, 70, 30, 14), G.white, LW); blob(c, [[-70, -96], [210, -96], [220, -58], [-70, -58]], G.g3, LW); }); }
  function noSign(c, x, y, r, fn) { c.save(); c.translate(x, y); fn(c); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.lineWidth = 46; c.strokeStyle = G.ink; c.stroke(); c.lineWidth = 30; c.strokeStyle = G.white; c.stroke(); c.beginPath(); c.moveTo(-r * 0.7, -r * 0.7); c.lineTo(r * 0.7, r * 0.7); c.lineWidth = 46; c.strokeStyle = G.ink; c.stroke(); c.lineWidth = 30; c.strokeStyle = G.white; c.stroke(); c.restore(); }
  function puff(c, x, y, r, u) { if (u <= 0 || u >= 1) return; const k = eo(u); [[-1, 0], [1, 0], [0, -1], [-0.7, -0.6], [0.7, -0.6]].forEach(([a, b], i) => { const rr = r * (0.4 + 0.6 * k) * (1 - u * 0.3); blob(c, ellP(x + a * r * 1.5 * k, y + b * r * k, rr, rr * 0.8, 14), G.g1, LW * 0.6 * (1 - u)); }); }
  function spinLines(c, x, y, rx, ry, tq, n = 3) { for (let i = 0; i < n; i++) { const a0 = tq * 9 + i * TAU / n, pts = []; for (let k = 0; k <= 10; k++) { const a = a0 + k * 0.12; pts.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry]); } line(c, pts, 9); } }
  function pen(c, x, y, wd, h, s = 1, front = true) { at(c, x, y, s, 0, () => { const bars = (y0, x0, x1, n) => { for (let i = 0; i <= n; i++) line(c, [[lerp(x0, x1, i / n), y0], [lerp(x0, x1, i / n), y0 - h]], 6, G.g6); line(c, [[x0, y0 - h], [x1, y0 - h]], 8, G.g6); line(c, [[x0, y0 - h * 0.5], [x1, y0 - h * 0.5]], 4, G.g6); }; if (!front) bars(-wd * 0.22, -wd * 0.42, wd * 0.42, 10); else bars(0, -wd / 2, wd / 2, 12); }); }
  function bar(c, x, y, wd, hmax, u, label, pct) { poly(c, boxP(x - wd / 2, y - hmax, wd, hmax), 'rgba(34,39,43,.25)', 3); const h = hmax * u; if (h > 2) poly(c, boxP(x - wd / 2, y - h, wd, h), G.g6, LW); title(c, pct, x, y - h - 60, 96, u > 0.02 ? 1 : 0, { still: true, maxW: wd + 80 }); plate(c, label, x, y + 60, 40, 1, { maxW: wd + 60 }); }
  function thermo(c, x, y, s, u) { at(c, x, y, s, 0, () => { poly(c, boxP(-26, -300, 52, 300), G.white, LW); blob(c, ellP(0, 20, 50, 50, 18), G.g6, LW); poly(c, boxP(-12, -300 * u, 24, 300 * u + 10), G.g6, 0); for (let i = 0; i < 6; i++) line(c, [[26, -40 - i * 46], [46, -40 - i * 46]], 4); }); }

  // ---------------- camera (moves on ones; drift always on) ----------------
  function cam(c, t, a, b, o, fn) {
    const u = eio(seg(t, a, b)); let z = lerp(o.z0 ?? 1, o.z1 ?? 1.06, u);
    (o.punch || []).forEach((tp) => { if (t >= tp) z *= 1 + 0.22 * Math.exp(-(t - tp) * 7) * (t - tp < 0.15 ? (t - tp) / 0.15 : 1) + 0.0; });
    let sh = 0; (o.punch || []).forEach((tp) => { if (t >= tp && t < tp + 0.3) sh = (1 - (t - tp) / 0.3) * 10; });
    const cx = o.cx ?? 540, cy = o.cy ?? 960;
    const dx = lerp(o.x0 || 0, o.x1 || 0, u) + Math.sin(t * 0.9) * 9 + Math.sin(t * 61) * sh, dy = lerp(o.y0 || 0, o.y1 || 0, u) + Math.cos(t * 0.7) * 7 + Math.cos(t * 53) * sh;
    c.save(); c.translate(cx + dx, cy + dy); c.scale(z, z); c.translate(-cx, -cy); fn(); c.restore();
  }
  const CUT = {}; const S = {}; const ORDER = [];
  const scene = (name, t0, fn, tr) => { CUT[name] = +t0.toFixed(3); S[name] = fn; ORDER.push([name, CUT[name], tr]); };
  const nxt = (name) => { const i = ORDER.findIndex((q) => q[0] === name); return ORDER[i + 1] ? ORDER[i + 1][1] : DURATION; };
  // a dog walking a circle seen from the front-ish: angle a, near side at the bottom
  function spinDog(c, cx, cy, R, dep, a, s, o) { dog(c, { ...o, x: cx + R * Math.sin(a), y: cy + dep * Math.cos(a), s: s * (1 + 0.07 * Math.cos(a)), turn: a, walk: true }); }

  // 0 HOOK: Patch mid-spin on the lumpy rug, finished at t = 0
  function hookShot(c, t, tq, a, b) {
    cam(c, t, a, b, { z0: 1.0, z1: 1.08, cy: 1100 }, () => {
      bg(c, 'room'); glow(c, 850, 470, 520, 0.3);
      rug(c, 540, 1460, 1.45, true, tq, 3);
      const ang = 0.35 + t * 2.3; spinDog(c, 540, 1440, 150, 70, ang, 1.5, { tq, seed: 1, look: [0.7, 0], mouth: 'tongue', wag: true });
      spinLines(c, 540, 1120, 520, 150, tq);
    });
  }
  scene('hook', 0, (c, t, tq) => { hookShot(c, t, tq, 0, 1.6); title(c, 'The Bedtime', 540, 215, 140, 1, { rot: -0.03, maxW: 920 }); caps(c, 'SPIN', 540, 360, 120, 1, { rot: -0.03 }); });
  scene('dizzy', w(0, 'lying') - 0.06, (c, t, tq) => {
    cam(c, t, CUT.dizzy, nxt('dizzy'), { z0: 1.05, z1: 1.18, cy: 900, punch: [w(0, 'down')] }, () => { bg(c, 'room'); const a = (t - CUT.dizzy) * 7; at(c, 560, 1000, 2.6, Math.sin(a) * 0.12, () => dogHeadSide(c, { tq, dizzy: true, mouth: 'open' }, false, G.white)); spinLines(c, 540, 900, 470, 420, tq, 4); });
    caps(c, 'ROUND...', 330, 330, 92, 1, { rot: -0.12 }); caps(c, '...AND ROUND', 700, 450, 92, t > w(0, 'down') - 0.1 ? 1 : 0, { rot: 0.1 });
  });
  // 1 lumpy rug triples it
  scene('rug', PS(1) - 0.1, (c, t, tq) => {
    const tt = w(1, 'triples');
    cam(c, t, CUT.rug, nxt('rug'), { z0: 1.0, z1: 1.1, cy: 1250, punch: [tt] }, () => {
      bg(c, 'room'); rug(c, 540, 1420, 1.55, true, tq, 7);
      if (t < tt) spinDog(c, 540, 1380, 200, 60, (t - CUT.rug) * 3.2, 1.0, { tq, seed: 2, look: [0.7, 0], mouth: 'smile', wag: true }); else [[260, 1330], [820, 1330], [540, 1470]].forEach(([x, y], i) => spinDog(c, x, y, 50, 18, (t - CUT.rug) * 4 + i * 2, 0.62, { tq, seed: 2 + i, look: [0.7, 0], mouth: 'tongue', wag: true }));
      spinLines(c, 540, 1160, 560, 140, tq);
    });
    caps(c, 'LUMPY RUG', 540, 300, 110, pop(t, w(1, 'lumpy') - 0.1), { rot: -0.03 });
    if (t > tt - 0.06) { title(c, 'Nearly 3x', 540, 450, 150, pop(t, tt - 0.06, 0.18), { maxW: 900 }); plate(c, 'MORE DOGS SPIN THAN ON A FLAT RUG', 540, 590, 44, pop(t, tt + 0.1, 0.15), { maxW: 900 }); }
  });
  // 2 rewind to the wild: a film reel spinning backwards
  scene('rewind', PS(2) - 0.1, (c, t, tq) => {
    cam(c, t, CUT.rewind, nxt('rewind'), { z0: 1.0, z1: 1.12, cy: 950 }, () => {
      bg(c, 'card'); const a = -(t - CUT.rewind) * 9;
      [[540, 820, 330]].forEach(([x, y, r]) => { blob(c, ellP(x, y, r, r, 36), G.g1, LW * 1.4); c.save(); c.translate(x, y); c.rotate(a); for (let i = 0; i < 6; i++) { const q = i / 6 * TAU; c.beginPath(); c.arc(Math.cos(q) * r * 0.56, Math.sin(q) * r * 0.56, r * 0.2, 0, TAU); c.fillStyle = G.g5; c.fill(); c.lineWidth = 6; c.strokeStyle = G.ink; c.stroke(); } c.beginPath(); c.arc(0, 0, 46, 0, TAU); c.fillStyle = G.ink; c.fill(); c.restore(); });
      [-1, 1].forEach((d) => { const y = 1280; poly(c, [[540 + d * 60, y - 40], [540 + d * 200, y], [540 + d * 60, y + 40]], G.white, LW); poly(c, [[540 + d * 200, y - 40], [540 + d * 340, y], [540 + d * 200, y + 40]], G.white, LW); });
      at(c, 540, 1300, 1, 0, () => {}); line(c, [[540, 1150], [200, 1150 + Math.sin(t * 8) * 10], [-60, 1200]], 26, G.ink);
    });
    title(c, 'Rewind!', 540, 300, 170, pop(t, w(2, 'rewind') - 0.05), { rot: -0.04, maxW: 900 }); 
  }, 'iris');
  // 3 ancestors had no comfy beds
  scene('nobed', PS(3) - 0.08, (c, t, tq) => {
    const tb = w(3, 'beds');
    cam(c, t, CUT.nobed, nxt('nobed'), { z0: 1.0, z1: 1.08, cy: 1150, punch: [tb] }, () => {
      bg(c, 'wild'); grassBand(c, 1300, tq, 3, 150, null, G.g6);
      dog(c, { x: 400, y: 1520, s: 1.38, tq, seed: 4, wolf: true, look: [0.8, -0.3], mouth: t > tb ? 'open' : 'smile', wide: t > tb });
      if (t > w(3, 'comfy') - 0.15) { const k = pop(t, w(3, 'comfy') - 0.15); at(c, 760, 760, 0.85 * k, 0, () => noSign(c, 0, 0, 230, (cc) => bed(cc, 0, 60, 0.85))); }
      grassBand(c, 1640, tq, 9, 120, null, G.g5);
    });
    plate(c, 'LONG, LONG AGO...', 540, 300, 72, 1);
  });
  // 4 grass, leaves, dirt
  scene('grass', PS(4) - 0.08, (c, t, tq) => {
    cam(c, t, CUT.grass, nxt('grass'), { z0: 1.12, z1: 1.0, cy: 1200 }, () => {
      bg(c, 'wild');
      const lv = w(4, 'leaves'), dt = w(4, 'dirt');
      if (t > dt - 0.1) { const k = pop(t, dt - 0.1); blob(c, ellP(760, 1700, 260 * k, 70 * k, 20), G.g6, LW); for (let i = 0; i < 6; i++) blob(c, ellP(640 + i * 48, 1680 - (i % 2) * 18, 22 * k, 14 * k, 10), G.g5, LW * 0.5); }
      grassBand(c, 1330, tq, 5, 230, null, G.g6);
      dog(c, { x: 450, y: 1540, s: 1.35, tq, seed: 5, wolf: true, look: [-0.2, -0.6], mouth: 'flat' });
      grassBand(c, 1650, tq, 13, 300, null, G.g5);
      for (let i = 0; i < 9; i++) { const u = ((t - lv + 0.4) * 0.45 + hash(i) * 0.6); if (t < lv - 0.1 || u > 1.3) continue; const x = 100 + hash(i * 7) * 880 + Math.sin(t * 3 + i) * 50, y = 250 + u * 1200; at(c, x, y, 1, Math.sin(t * 4 + i) * 1.2, () => { blob(c, [[-34, 0], [0, -18], [34, 0], [0, 18]], i % 2 ? G.g3 : G.g1, LW * 0.6); line(c, [[-34, 0], [34, 0]], 3); }); }
    });
    [['GRASS', 'grass', 230, 360], ['LEAVES', 'leaves', 780, 520], ['DIRT', 'dirt', 820, 1480]].forEach(([s, wd, x, y]) => { if (t > w(4, wd) - 0.08) plate(c, s, x, y, 80, pop(t, w(4, wd) - 0.08, 0.15)); });
  });
  // 5 walked in circles
  scene('circle', PS(5) - 0.08, (c, t, tq) => {
    const u = seg(t, CUT.circle, nxt('circle'));
    cam(c, t, CUT.circle, nxt('circle'), { z0: 1.0, z1: 1.08, cy: 1250 }, () => {
      bg(c, 'wild'); grassBand(c, 1250, tq, 7, 260, { x: 540, y: 1250, rx: 300, ry: 200, k: u * 0.6 }, G.g6);
      const a = 0.4 + (t - CUT.circle) * 4.2; c.save(); c.beginPath(); c.ellipse(540, 1490, 330, 90, 0, 0, TAU); c.setLineDash([24, 22]); c.lineWidth = 8; c.strokeStyle = G.g6; c.stroke(); c.restore();
      spinDog(c, 540, 1480, 120, 60, a, 1.25, { tq, seed: 6, wolf: true, look: [0.8, 0.2], mouth: 'smile', rate: 2.4 });
      grassBand(c, 1720, tq, 21, 220, { x: 540, y: 1650, rx: 360, ry: 200, k: u * 0.7 }, G.g5);
    });
    caps(c, 'ROUND AND ROUND', 540, 300, 96, pop(t, w(5, 'circles') - 0.08));
  });
  // 6 stamping it flat into a nest
  scene('stamp', PS(6) - 0.06, (c, t, tq) => {
    const tn = w(6, 'nest'), u = seg(t, CUT.stamp, tn);
    cam(c, t, CUT.stamp, nxt('stamp'), { z0: 1.35, z1: 1.0, cy: 1350, punch: [w(6, 'flat')] }, () => {
      bg(c, 'wild');
      blob(c, ellP(540, 1470, 380 * (0.5 + 0.5 * u), 110 * (0.5 + 0.5 * u), 30), G.g3, LW); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, r0 = 0.5 + 0.5 * u; line(c, [[540 + Math.cos(a) * 120 * r0, 1470 + Math.sin(a) * 34 * r0], [540 + Math.cos(a + 0.5) * 340 * r0, 1470 + Math.sin(a + 0.5) * 98 * r0]], 5, G.g5); }
      grassBand(c, 1330, tq, 11, 240, { x: 540, y: 1400, rx: 420, ry: 200, k: 0.3 + 0.7 * u }, G.g6);
      dog(c, { x: 660, y: 1500, s: 1.35, tq, seed: 7, wolf: true, stamp: true, look: [0.3, 0.8], mouth: 'flat', brow: 1, dir: -1 });
      for (let i = 0; i < 4; i++) { const tp = CUT.stamp + 0.2 + i * 0.4; puff(c, 360 + (i % 2) * 360, 1520, 46, (t - tp) / 0.5); }
    });
    if (t > tn - 0.08) title(c, 'A Nest!', 540, 330, 160, pop(t, tn - 0.08), { maxW: 860 }); else caps(c, 'STAMP STAMP', 540, 330, 96, 1, { rot: Math.sin(t * 12) * 0.03 });
  });
  // 7 sticks and stones pushed aside
  scene('sticks', PS(7) - 0.06, (c, t, tq) => {
    const tp = w(7, 'pushed'), f = eo(seg(t, tp - 0.05, tp + 0.5));
    cam(c, t, CUT.sticks, nxt('sticks'), { z0: 1.0, z1: 1.08, cy: 1300, punch: [tp] }, () => {
      bg(c, 'wild'); blob(c, ellP(540, 1530, 420, 120, 30), G.g3, LW);
      stick(c, 640 - f * 760, 1420 - Math.sin(f * Math.PI) * 300, 2.3, f * 6); stone(c, 860 + f * 500, 1500 - Math.sin(f * Math.PI) * 360, 2.1, f * 8);
      dog(c, { x: 430, y: 1540, s: 1.38, tq, seed: 8, wolf: true, look: [0.9, 0.7], mouth: t > tp ? 'smile' : 'flat', dig: t > tp - 0.2 && t < tp + 0.4, brow: t < tp ? 1 : 0 });
      grassBand(c, 1800, tq, 17, 200, null, G.g5);
    });
    caps(c, 'STICKS?', 300, 330, 100, pop(t, w(7, 'sticks') - 0.06), { rot: -0.08 }); caps(c, 'STONES?', 780, 440, 100, pop(t, w(7, 'stones') - 0.06), { rot: 0.08 });
    if (t > tp) title(c, 'Out!', 540, 620, 150, pop(t, tp, 0.15), { maxW: 600 });
  });
  // 8 snakes and bugs spotted
  scene('snakes', PS(8) - 0.06, (c, t, tq) => {
    const ts = w(8, 'spotted'), fl = seg(t, ts + 0.1, ts + 1.2);
    cam(c, t, CUT.snakes, nxt('snakes'), { z0: 1.0, z1: 1.1, cy: 1100, punch: [ts] }, () => {
      bg(c, 'wild'); grassBand(c, 1230, tq, 19, 200, null, G.g6);
      at(c, 540, 760, 2.0, 0, () => dogHeadSide(c, { tq, look: [0.4, 1], wide: t > ts - 0.1, mouth: t > ts ? 'open' : 'flat', brow: t > ts ? -1 : 0 }, true, G.g4));
      snake(c, 560 - fl * 900, 1330, 1.55, tq, fl > 0 ? 1 : 0);
      beetle(c, 300 + fl * 900, 1480, 1.7, tq);
      grassBand(c, 1800, tq, 23, 200, null, G.g5);
    });
    caps(c, 'SNAKES?', 300, 300, 96, pop(t, w(8, 'snakes') - 0.06), { rot: -0.08 }); caps(c, 'BUGS?', 820, 300, 96, pop(t, w(8, 'bugs') - 0.06), { rot: 0.08 });
    if (t > ts - 0.05) title(c, '!', 860, 560, 220, pop(t, ts - 0.05, 0.15), { still: true });
  });
  // 9 cold nights: shiver, then the nest keeps it off the frozen ground
  scene('cold', PS(9) - 0.08, (c, t, tq) => {
    cam(c, t, CUT.cold, nxt('cold'), { z0: 1.0, z1: 1.1, cy: 1200, punch: [w(9, 'cold')] }, () => {
      bg(c, 'night'); const sv = Math.sin(t * 60) * 6;
      dog(c, { x: 500 + sv, y: 1540, s: 1.4, tq, seed: 9, wolf: true, look: [0.2, 0.9], mouth: 'flat', wide: true, brow: -1 });
      [0, 1].forEach((i) => { const u = ((t - CUT.cold) * 0.9 + i * 0.5) % 1; blob(c, ellP(860 + u * 80, 1160 - u * 120, 30 + u * 40, 22 + u * 26, 14), `rgba(244,246,246,${0.8 * (1 - u)})`, 0); });
      for (let i = 0; i < 26; i++) { const u = (hash(i) + (t - CUT.cold) * 0.25) % 1; c.fillStyle = G.white; c.beginPath(); c.arc(60 + hash(i * 3) * 960 + Math.sin(t + i) * 20, 180 + u * 1500, 6 + hash(i) * 5, 0, TAU); c.fill(); }
    });
    caps(c, 'BRRR!', 540, 320, 130, pop(t, w(9, 'cold') - 0.08), { rot: Math.sin(t * 40) * 0.03 });
  });
  scene('warm', w(9, 'that') - 0.06, (c, t, tq) => {
    cam(c, t, CUT.warm, nxt('warm'), { z0: 1.12, z1: 1.0, cy: 1200 }, () => {
      bg(c, 'night'); blob(c, ellP(540, 1250, 470, 140, 30), G.g4, LW); for (let i = 0; i < 30; i++) { const a = i / 30 * TAU; line(c, [[540 + Math.cos(a) * 130, 1250 + Math.sin(a) * 40], [540 + Math.cos(a + 0.5) * 440, 1250 + Math.sin(a + 0.5) * 126]], 5, G.g6); }
      dogCurl(c, { x: 540, y: 1270, s: 1.3, tq, wolf: true, zzz: true, seed: 10 });
      const kf = t > w(9, 'freezing') - 0.1 ? pop(t, w(9, 'freezing') - 0.1) : 0;
      at(c, 900, 1480, 1, 0, () => thermo(c, 0, 0, 0.75, 0.15));
      plate(c, 'GRASS LAYER', 540, 1420, 54, pop(t, w(9, 'trampled') - 0.08, 0.15)); plate(c, 'FROZEN GROUND', 540, 1500, 50, kf);
    });
    if (t > w(9, 'ground')) title(c, 'Cosy', 540, 330, 160, pop(t, w(9, 'ground')), { maxW: 700 });
  });
  // 10 your dog still does the routine
  scene('routine', PS(10) - 0.08, (c, t, tq) => {
    cam(c, t, CUT.routine, nxt('routine'), { z0: 1.0, z1: 1.1, cy: 1300 }, () => {
      bg(c, 'room'); pillow(c, 540, 1480, 1.25, tq);
      const tr = w(10, 'routine'), f = eo(seg(t, tr - 0.1, tr + 0.4));
      at(c, 300 - f * 400, 1460 - Math.sin(f * Math.PI) * 200, 1, f * 5, () => { blob(c, [[-70, -24], [-40, -40], [40, -40], [70, -24], [70, 24], [40, 40], [-40, 40], [-70, 24]], G.g2, LW); [-1, 1].forEach((d) => [-1, 1].forEach((e) => blob(c, ellP(d * 80, e * 26, 22, 22, 12), G.g2, LW * 0.7))); });
      spinDog(c, 560, 1450, 140, 50, 0.5 + (t - CUT.routine) * 3.6, 1.25, { tq, seed: 11, look: [0.6, 0.6], mouth: 'smile', wag: true });
    });
    caps(c, 'SAME ROUTINE', 540, 320, 100, pop(t, w(10, 'whole') - 0.08));
  });
  // 11 On a pillow. (mid-point gag)
  scene('pillow', PS(11) - 0.12, (c, t, tq) => {
    cam(c, t, CUT.pillow, nxt('pillow'), { z0: 1.08, z1: 1.16, cy: 1000, punch: [w(11, 'pillow')] }, () => {
      bg(c, 'room'); glow(c, 540, 900, 600, 0.35); pillow(c, 540, 1500, 1.4, tq);
      dogFront(c, { x: 540, y: 1470, s: 1.32, tq, seed: 12, look: [0, 0], lid: 0.45, mouth: 'smug', armL: [-10, 150], armR: [10, 150] });
      for (let i = 0; i < 5; i++) { const a = -2.6 + i * 0.32; line(c, [[540 + Math.cos(a) * 520, 760 + Math.sin(a) * 330], [540 + Math.cos(a) * 600, 760 + Math.sin(a) * 380]], 9, G.white); }
    });
    title(c, 'Fancy.', 540, 300, 160, pop(t, w(11, 'pillow') + 0.05), { rot: -0.04, maxW: 800 });
  });
  // 12 now the proof
  scene('proof', PS(12) - 0.1, (c, t, tq) => {
    const roll = eo(seg(t, CUT.proof, CUT.proof + 0.3));
    cam(c, t, CUT.proof, nxt('proof'), { z0: 1.0, z1: 1.1, cy: 900 }, () => {
      bg(c, 'card');
      c.save(); c.beginPath(); c.rect(0, 0, W0, 300 + roll * 1700); c.clip();
      poly(c, boxP(130, 420, 820, 900), G.white, LW * 1.2); c.strokeStyle = G.ink; c.lineWidth = 4; c.strokeRect(160, 450, 760, 840);
      title(c, 'The Test', 540, 700, 170, 1, { maxW: 700 }); caps(c, 'FLAT RUG vs LUMPY RUG', 540, 900, 64, 1, { maxW: 680 });
      at(c, 560 + Math.sin(t * 3) * 120, 1120, 1.1, -0.4, () => { tube(c, [[80, 80], [180, 180]], 30, G.g6); c.beginPath(); c.arc(0, 0, 110, 0, TAU); c.fillStyle = 'rgba(244,246,246,.4)'; c.fill(); c.lineWidth = 24; c.strokeStyle = G.ink; c.stroke(); c.lineWidth = 12; c.strokeStyle = G.g3; c.stroke(); });
      c.restore(); poly(c, boxP(90, 270 + roll * 1700, 900, 60), G.g6, LW);
    });
  });
  // 13 sixty-two dogs, each in a little pen
  const smallDog = (c, x, y, s, tq, seed, spin, lumpy) => { if (spin) spinDog(c, x, y, 40 * s, 14 * s, (tq * 4 + seed) * 1.0, s, { tq, seed, look: [0.6, 0.6], mouth: 'smile' }); else dog(c, { x, y, s, tq, seed, look: [0.6, 0.8], mouth: 'smile', dir: seed % 2 ? 1 : -1 }); };
  scene('dogs62', PS(13) - 0.08, (c, t, tq) => {
    const t62 = w(13, 'sixtytwo') ?? 0;
    cam(c, t, CUT.dogs62, nxt('dogs62'), { z0: 1.0, z1: 1.06, cy: 1000, punch: [t62] }, () => {
      bg(c, 'lab'); const n = Math.round(62 * eo(seg(t, w(13, 'test') - 0.1, t62 - 0.05)));
      for (let i = 0; i < 62; i++) { const r = Math.floor(i / 8), k = i % 8, x = 70 + k * 116 + (r % 2) * 24, y = 520 + r * 128; if (i >= Math.max(n, 1)) { c.globalAlpha = 0.25; } at(c, x, y, 0.4, 0, () => dogHeadSide(c, { tq, seed: i, look: [0.6, 0] }, false, G.white)); c.globalAlpha = 1; }
    });
    { const n = Math.round(62 * eo(seg(t, w(13, 'test') - 0.1, t62 - 0.05))); title(c, n < 1 ? 'How many?' : n < 62 ? String(n) : '62 dogs', 540, 300, 150, 1, { still: true, maxW: 800 }); }
  });
  scene('pen', w(13, 'each') - 0.06, (c, t, tq) => {
    cam(c, t, CUT.pen, nxt('pen'), { z0: 1.0, z1: 1.1, cy: 1250 }, () => {
      bg(c, 'lab'); pen(c, 540, 1420, 760, 380, 1.2, false);
      dog(c, { x: 540, y: 1520, s: 1.0, tq, seed: 13, look: [0.3, 0.2], mouth: 'smile' });
      pen(c, 540, 1660, 760, 380, 1.2, true);
      
    });
    caps(c, 'ONE PEN EACH', 540, 320, 100, pop(t, w(13, 'pen') - 0.1));
  });
  // 14-17 the split test
  const half = (c, t, tq, side, lumpy, show, spinN, dugAt) => {
    const x0 = side < 0 ? 0 : 540; c.save(); c.beginPath(); c.rect(x0, 0, 540, H0); c.clip();
    if (!show) { c.fillStyle = G.g6; c.fillRect(x0, 0, 540, H0); title(c, '?', x0 + 270, 1150, 300, 1, { still: true }); c.restore(); return; }
    bg(c, 'lab', side < 0 ? -270 : 270);
    rug(c, x0 + 270, 1300, 0.78, lumpy, tq, side < 0 ? 4 : 8);
    const P5 = [[x0 + 130, 1060], [x0 + 370, 1060], [x0 + 130, 1250], [x0 + 370, 1250], [x0 + 250, 1420]];
    P5.forEach(([x, y], i) => { const sp = i < spinN, dg = dugAt != null && i === 4 && t > dugAt;
      if (sp) spinLines(c, x + 30, y, 130, 70, tq + i * 0.2, 2);
      at(c, x, y, 0.62, sp ? Math.sin(tq * 20 + i) * 0.25 : 0, () => dogHeadSide(c, { tq, seed: 30 + i + (side > 0 ? 9 : 0), dizzy: sp, look: dg ? [0.5, 1] : [0.6, 0.2], mouth: sp ? 'open' : dg ? 'flat' : 'smile', brow: dg ? 1 : 0 }, false, G.white));
      if (dg) { for (let k = 0; k < 3; k++) puff(c, x - 60 + k * 70, y + 90, 26, ((t - dugAt) * 2.2 + k * 0.33) % 1); } });
    c.restore();
  };
  const divider = (c) => { poly(c, boxP(528, 0, 24, H0), G.ink, 0); };
  scene('smooth', PS(14) - 0.08, (c, t, tq) => {
    cam(c, t, CUT.smooth, nxt('smooth'), { z0: 1.0, z1: 1.04, cy: 1100 }, () => { half(c, t, tq, -1, false, true, 0); half(c, t, tq, 1, true, false, 0); divider(c); });
    plate(c, 'SMOOTH, FLAT RUG', 270, 480, 44, pop(t, w(14, 'smooth') - 0.08, 0.15), { maxW: 440 }); caps(c, 'HALF', 270, 340, 110, 1);
  });
  scene('onefive', PS(15) - 0.08, (c, t, tq) => {
    const tsp = w(15, 'spun');
    cam(c, t, CUT.onefive, nxt('onefive'), { z0: 1.04, z1: 1.08, cy: 1100, punch: [tsp] }, () => { half(c, t, tq, -1, false, true, t > tsp - 0.1 ? 1 : 0); half(c, t, tq, 1, true, false, 0); divider(c); });
    caps(c, '1 IN 5', 270, 340, 120, pop(t, w(15, 'one') - 0.08)); bar(c, 270, 860, 170, 260, 0.19 * eo(seg(t, tsp - 0.1, tsp + 0.3)), 'SPUN', '19%');
  });
  scene('lumpy', PS(16) - 0.08, (c, t, tq) => {
    cam(c, t, CUT.lumpy, nxt('lumpy'), { z0: 1.0, z1: 1.04, cy: 1100 }, () => { half(c, t, tq, -1, false, true, 1); half(c, t, tq, 1, true, t > w(16, 'other') - 0.1, 0); divider(c); });
    bar(c, 270, 860, 170, 260, 0.19, 'SPUN', '19%'); caps(c, 'OTHER HALF', 810, 340, 80, pop(t, w(16, 'other') - 0.08), { maxW: 470 }); plate(c, 'LUMPY, SHAGGY RUG', 810, 480, 44, pop(t, w(16, 'lumpy') - 0.08, 0.15), { maxW: 440 });
  });
  scene('half', PS(17) - 0.08, (c, t, tq) => {
    const tsp = w(17, 'spun'), td = w(17, 'dug');
    cam(c, t, CUT.half, nxt('half'), { z0: 1.0, z1: 1.06, cy: 1100, punch: [tsp, td] }, () => { half(c, t, tq, -1, false, true, 1); half(c, t, tq, 1, true, true, t > w(17, 'more') - 0.1 ? 3 : 0, td - 0.05); divider(c); });
    bar(c, 270, 860, 170, 260, 0.19, 'SPUN', '19%'); bar(c, 810, 860, 170, 260, 0.55 * eo(seg(t, w(17, 'more') - 0.1, tsp + 0.1)), 'SPUN', '55%');
    title(c, 'More than half!', 540, 330, 120, pop(t, w(17, 'more') - 0.08), { maxW: 960 });
    if (t > td - 0.05) plate(c, 'SOME DUG FIRST', 810, 990, 44, pop(t, td - 0.05, 0.15), { maxW: 440 });
    if (t > tsp + 0.2) stamp(c, 'NEARLY 3x', 540, 470, 84, t, tsp + 0.2, -0.06);
  });
  // 18 not weird
  scene('weird', PS(18) - 0.08, (c, t, tq) => {
    const tw = w(18, 'weird');
    cam(c, t, CUT.weird, nxt('weird'), { z0: 1.0, z1: 1.08, cy: 1250 }, () => {
      bg(c, 'room'); pillow(c, 540, 1480, 1.25, tq); spinDog(c, 540, 1460, 150, 50, 0.5 + (t - CUT.weird) * 3.4, 1.3, { tq, seed: 14, look: [0.6, 0], mouth: 'tongue', wag: true }); spinLines(c, 540, 1180, 420, 120, tq);
    });
    caps(c, 'WEIRD?', 540, 330, 120, pop(t, w(18, 'circle') - 0.08));
    if (t > tw) stamp(c, 'NOPE', 540, 560, 120, t, tw, 0.1);
  });
  // 19 it's making the bed
  scene('makebed', PS(19) - 0.1, (c, t, tq) => {
    const tb = w(19, 'bed');
    cam(c, t, CUT.makebed, nxt('makebed'), { z0: 1.1, z1: 1.0, cy: 1150, punch: [tb] }, () => {
      bg(c, 'room'); pillow(c, 540, 1500, 1.4, tq);
      if (t < tb) dogFront(c, { x: 540, y: 1470, s: 1.2, tq, seed: 15, look: [0, 0.8], cap: true, mouth: 'smile', armsFront: true, armL: [-20, 130 + Math.sin(t * 14) * 30], armR: [20, 130 - Math.sin(t * 14) * 30], hold: (cc, rx, ry, lx, ly) => { blob(cc, [[lx - 40, ly], [rx + 40, ry], [rx + 90, ry + 210], [(lx + rx) / 2, ly + 250 + Math.sin(t * 14) * 20], [lx - 90, ly + 210]], G.g2, LW); for (let i = 0; i < 4; i++) line(cc, [[lx - 20 + i * 60, ly + 30], [lx - 40 + i * 70, ly + 200]], 4, G.g4); } });
      else dogCurl(c, { x: 540, y: 1480, s: 1.15, tq, zzz: true, cap: true, seed: 15 });
      blob(c, [[150, 1450], [930, 1450], [960, 1530], [540, 1560], [120, 1530]], G.g3, LW); for (let i = 0; i < 5; i++) line(c, [[200 + i * 170, 1460], [190 + i * 170, 1540]], 4, G.g5);
    });
    title(c, 'Making the Bed', 540, 320, 130, pop(t, w(19, 'making') - 0.08), { maxW: 940 });
  });
  // 20 how many spins does your dog do?
  scene('ask', PS(20) - 0.08, (c, t, tq) => {
    const ty = w(20, 'your'), tf = w(20, 'flops');
    cam(c, t, CUT.ask, nxt('ask'), { z0: 1.0, z1: 1.1, cy: 950 }, () => {
      bg(c, 'room'); pillow(c, 540, 1560, 1.3, tq);
      const n = Math.min(4, Math.floor((Math.min(t, ty - 0.1) - CUT.ask) * 5 / TAU + 0.2) + 1);
      if (t < ty - 0.1) { spinDog(c, 540, 1470, 140, 50, (t - CUT.ask) * 5, 1.2, { tq, seed: 16, look: [0.6, 0], mouth: 'tongue', wag: true }); spinLines(c, 540, 1200, 420, 120, tq); }
      else dogFront(c, { x: 540, y: 1520, s: 1.22, tq, seed: 16, look: [0, 0], mouth: 'open', wag: true, armL: [-30, 150], armR: [90, -140], armsFront: true });
      title(c, n < 1 ? '?' : 'x' + n, 820, 760, 140, 1, { still: true });
    });
    caps(c, 'HOW MANY SPINS?', 540, 300, 96, 1);
    const k = t > w(20, 'many') - 0.1 ? pop(t, w(20, 'many') - 0.1) : 0; plate(c, '1-2 SPINS', 290, 470, 64, k, { maxW: 400 }); plate(c, '3 OR MORE', 790, 470, 64, k, { maxW: 400 });
  });
  scene('loop', DURATION - 0.5, (c, t, tq) => hookShot(c, t - DURATION + 0.5, (Math.floor((t - DURATION + 0.5) * 12 + 1e-6)) / 12, 0.5, 2.1));

  // ---------------- captions: hand-cut groups, dropped at cuts ----------------
  const GR = ["Why does|your dog spin|before lying down?", "A lumpy rug|nearly triples it.", "Rewind|to the wild.", "Your dog's|ancestors had|no comfy beds.", "Just tall grass,|leaves|and dirt.", "So they walked|in circles,", "stamping it all|into a flat|little nest.", "Sticks and stones?|Pushed aside.", "Snakes and bugs?|Spotted|before bedtime.", "And on cold nights,|that trampled grass|kept them off|the freezing ground.", "Your dog still does|the whole routine.", "On a pillow.", "Now the test.", "In one test,|sixty-two dogs|were each put|in a little pen.", "Half got|a smooth, flat rug.", "About|one in five spun.", "The other half got|a lumpy, shaggy rug.", "More than half spun!|Some even dug first.", "So that circle|isn't your dog|being weird.", "It's making|the bed.", "So how many spins|does your dog do|before it flops?"];
  const CAPS = []; GR.forEach((g, i) => { let k = 0; const ws = PH[i].words; g.split('|').forEach((q) => { const tk = q.split(' '); const grp = tk.map((x) => [x.replace(/[,.]$/, ''), ws[k++][1]]); CAPS.push({ s: grp[0][1], grp, i }); }); if (k !== ws.length) throw new Error('caption words ' + i); });
  CAPS.forEach((q, j) => { const n = CAPS[j + 1], end = n && n.i === q.i ? n.s - 0.05 : PE(q.i) + 0.22; q.e = end; });
  const CT = ORDER.map((q) => q[1]);
  CAPS.forEach((q) => { CT.forEach((x) => { if (x > q.s + 0.15 && x < q.e && q.e - x < 0.24) q.e = x; }); });
  function captions(c, t) {
    if (t < 0.2) return;
    const cp = CAPS.find((q) => t >= q.s - 0.05 && t < q.e); if (!cp) return;
    LW = 6; const size = 92, y = 1590; c.save(); c.font = F.title(size); c.textBaseline = 'middle'; c.textAlign = 'left'; c.lineJoin = 'round';
    const words = cp.grp.map((g) => g[0].toUpperCase()), gap = 26, ws = words.map((s) => c.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W0 - 130) / total), k = 0.88 + 0.12 * back(seg(t, cp.s - 0.05, cp.s + 0.12));
    c.translate(540, y); c.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= cp.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < cp.grp[i + 1][1] - 0.04);
      if (cur) { c.fillStyle = G.white; c.beginPath(); rrectPath(c, x - 14, -size * 0.62, ws[i] + 28, size * 1.2, 16); c.fill(); c.lineWidth = 7; c.strokeStyle = G.ink; c.stroke(); c.fillStyle = G.ink; c.fillText(s, x, 0); }
      else { c.lineWidth = 20; c.strokeStyle = G.ink; c.strokeText(s, x, 0); c.fillStyle = on ? G.white : G.g2; c.fillText(s, x, 0); }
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
    c.fillStyle = G.g4; c.fillRect(0, 0, W0, H0);
    const k = sceneAt(t), cur = ORDER[k]; LW = 6;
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


  // ---------------- sound: small accents only; recordings and music are laid in foley.py ----------------
  function scoreSound(k) {
    k.noise(0, { dur: DURATION, color: 'pink', filter: 'highpass', f: 3000, gain: 0.008, minor: true, a: 0.3, hold: DURATION - 0.6 });
  }
  window.CUTS_ = ORDER.map((q) => [q[0], q[1]]);

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W0; window.VIDEO_H = H0;
})();
