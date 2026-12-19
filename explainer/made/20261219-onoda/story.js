// ================= Whiteboard Explainer, vertical 1080x1920: Hiroo Onoda, the soldier who fought on until 1974 (no storyboard step: unattended run) =================
// One glossy dry-erase board, three marker inks (navy = people and things, olive = jungle and process, rust = the one thing that matters),
// muted dusk palette, serious faces. The camera whips along the board between regions; every region is already drawn when the
// camera lands, and the floating marker (no hands) writes the new detail on its spoken word. Pure function of t.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  const PH = [{"s":0.25,"e":2.66,"text":"What if you never heard World War Two ended?","words":[["what",0.25],["if",0.53],["you",0.66],["never",0.87],["heard",1.21],["world",1.56],["war",1.9],["two",2.11],["ended",2.32]]},{"s":3.22,"e":6.9,"text":"Hiroo Onoda kept fighting until 1974.","words":[["hiroo",3.22],["onoda",3.81],["kept",4.41],["fighting",4.88],["until",5.83],["1974",6.43]]},{"s":7.09,"e":11.52,"text":"In 1944, Japan sent him to an island in the Philippines.","words":[["in",7.09],["1944",7.29],["japan",7.69],["sent",8.19],["him",8.6],["to",8.9],["an",9.1],["island",9.3],["in",9.91],["the",10.11],["philippines",10.41]]},{"s":11.83,"e":12.73,"text":"His orders?","words":[["his",11.83],["orders",12.13]]},{"s":13.4,"e":14.62,"text":"Never surrender.","words":[["never",13.4],["surrender",13.84]]},{"s":14.72,"e":17.78,"text":"Then the war ended, and planes dropped leaflets saying so.","words":[["then",14.72],["the",14.98],["war",15.17],["ended",15.37],["and",15.7],["planes",15.89],["dropped",16.28],["leaflets",16.74],["saying",17.26],["so",17.65]]},{"s":18.55,"e":20.78,"text":"He decided they were enemy tricks.","words":[["he",18.55],["decided",18.71],["they",19.27],["were",19.59],["enemy",19.9],["tricks",20.3]]},{"s":21.25,"e":24.07,"text":"Family letters. Search parties. All fake, he thought.","words":[["family",21.25],["letters",21.65],["search",22.12],["parties",22.53],["all",23.0],["fake",23.2],["he",23.46],["thought",23.6]]},{"s":24.26,"e":28.68,"text":"So he hid for 29 years, and his raids killed about 30 islanders.","words":[["so",24.26],["he",24.44],["hid",24.62],["for",24.88],["29",25.15],["years",25.32],["and",25.77],["his",26.03],["raids",26.3],["killed",26.74],["about",27.27],["30",27.71],["islanders",27.89]]},{"s":29.36,"e":32.47,"text":"In 1974, a backpacker found him.","words":[["in",29.36],["1974",29.61],["a",30.11],["backpacker",30.23],["found",31.47],["him",32.09]]},{"s":32.9,"e":35.33,"text":"He'd come looking for Onoda, a panda, and the Yeti.","words":[["hed",32.9],["come",33.09],["looking",33.35],["for",33.8],["onoda",33.99],["a",34.31],["panda",34.37],["and",34.69],["the",34.89],["yeti",35.08]]},{"s":36.26,"e":37.86,"text":"Onoda still said no.","words":[["onoda",36.26],["still",36.76],["said",37.26],["no",37.66]]},{"s":37.95,"e":42.03,"text":"So Japan flew in his old major, now a bookseller, to read him the order.","words":[["so",37.95],["japan",38.1],["flew",38.47],["in",38.77],["his",38.92],["old",39.14],["major",39.36],["now",39.73],["a",39.95],["bookseller",40.03],["to",40.77],["read",40.92],["him",41.22],["the",41.44],["order",41.66]]},{"s":42.26,"e":44.43,"text":"Would you have believed the leaflets?","words":[["would",42.26],["you",42.61],["have",42.82],["believed",43.1],["the",43.66],["leaflets",43.87]]}];
  const T = (i, w) => { const f = PH[i].words.find((x) => x[0] === w); if (!f) throw new Error('no word ' + w + ' in ' + i); return f[1]; };
  const DURATION = +(PH[PH.length - 1].e + 0.5).toFixed(2);
  const CUT = { hook: 0, cal: PH[1].s - 0.1, map: PH[2].s - 0.08, orders: PH[3].s - 0.08, drop: PH[5].s - 0.08, trick: PH[6].s - 0.1, fake: PH[7].s - 0.1,
    years: PH[8].s - 0.1, quiet: T(8, 'and') - 0.08, found: PH[9].s - 0.1, list: PH[10].s - 0.1, no: PH[11].s - 0.1, major: PH[12].s - 0.08, order: T(12, 'to') - 0.06,
    end: PH[13].s - 0.1, loop: DURATION - 0.5 };
  const ORDER = Object.keys(CUT).map((k) => [k, CUT[k]]);
  const BEATS = ORDER.map(([id, s], i) => ({ id, s, e: i + 1 < ORDER.length ? ORDER[i + 1][1] : DURATION, text: PH.filter((p) => p.s >= s - 0.2 && p.s < (ORDER[i + 1] || [0, 99])[1] - 0.2).map((p) => p.text).join(' ') }));
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ph = (t, a, b) => clamp((t - a) / (b - a));
  const eo = (x) => 1 - Math.pow(1 - x, 3), eio = H.ease.inOut;
  const back = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : H.ease.back(x));
  const lerp = H.lerp;
  // hand speed: slow-fast-slow, a stroke scheduled into [t0, t0+d]
  const sp = (t, t0, d) => { const u = clamp((t - t0) / d); return u - Math.sin(TAU * u) / TAU * 0.8; };
  const C = { navy: '#1e2a40', olive: '#4e5a32', rust: '#a3492b', grey: '#8b8f94', lite: '#b9bcbf', skin: 'rgba(214,170,128,0.42)', khaki: 'rgba(122,118,74,0.45)', khaki2: 'rgba(90,96,52,0.55)', paper: '#fbfaf6', wood: 'rgba(120,86,58,0.5)', ghost: 'rgba(130,138,150,0.32)' };

  // ---------- marker kit: lines wobble like a hand, re-ink 4x a second (a gentle boil), and can be drawn partially ----------
  const nz = H.makeNoise(1944);
  let B = 0, g = null, SEED = 0, PEN = null, Tn = 0;
  const seg = (pts, step) => { const o = []; for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / step)); for (let j = 0; j < n; j++) o.push([x0 + (x1 - x0) * j / n, y0 + (y1 - y0) * j / n]); } o.push(pts[pts.length - 1]); return o; };
  const wob = (pts, amp) => { const s = (SEED++) % 97 + B * 11.3, P = seg(pts, 10); return P.map(([x, y]) => [x + nz.n2(x * 0.011 + s, y * 0.011) * amp * 2 + nz.n2(x * 0.06, y * 0.06 + s) * amp * 0.4, y + nz.n2(x * 0.011, y * 0.011 + s + 31) * amp * 2 + nz.n2(x * 0.06 + s, y * 0.06) * amp * 0.4]); };
  const setPen = (x, y, col) => { const m = g.getTransform(); PEN = { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f, col }; };
  function path(P, p, close) {
    g.beginPath();
    if (p >= 1) { P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); return null; }
    let tot = 0; const d = [0]; for (let i = 1; i < P.length; i++) { tot += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); d.push(tot); }
    const lim = tot * p; g.moveTo(P[0][0], P[0][1]); let tip = P[0];
    for (let i = 1; i < P.length; i++) { if (d[i] <= lim) { g.lineTo(P[i][0], P[i][1]); tip = P[i]; } else { const q = (lim - d[i - 1]) / Math.max(1e-6, d[i] - d[i - 1]); tip = [lerp(P[i - 1][0], P[i][0], q), lerp(P[i - 1][1], P[i][1], q)]; g.lineTo(tip[0], tip[1]); break; } }
    return tip;
  }
  const L = (pts, w = 7, col = C.navy, amp = 1.4, p = 1) => { if (p <= 0) return; const tip = path(wob(pts, amp), p); g.lineWidth = w; g.strokeStyle = col; g.stroke(); if (tip) setPen(tip[0], tip[1], col); };
  const F = (pts, fill, w = 7, col = C.navy, amp = 1.4, p = 1) => { if (p <= 0) return; const P = wob(pts, amp); if (fill && p > 0.55) { path(P, 1, true); g.save(); g.globalAlpha *= clamp((p - 0.55) / 0.45); g.fillStyle = '#f1f0eb'; g.fill(); g.fillStyle = fill; g.fill(); g.restore(); } if (w) { const tip = path(P, p, p >= 1); g.lineWidth = w; g.strokeStyle = col; g.stroke(); if (tip) setPen(tip[0], tip[1], col); } };
  const el = (x, y, rx, ry = rx, a0 = 0, a1 = TAU) => { const n = Math.max(10, Math.ceil(Math.abs(a1 - a0) * Math.max(rx, ry) / 9)), o = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; o.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry]); } return o; };
  const ring = (x, y, rx, ry = rx) => el(x, y, rx, ry, -2.2, -2.2 + TAU * 1.06); // circles overlap past closure, like a real hand
  const bx = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
  const clipTo = (pts, fn) => { g.save(); g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip(); fn(); g.restore(); };
  const hatch = (pts, col, gap = 22, w = 4, slope = 0.7, al = 0.8) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), h = y1 - y0; clipTo(pts, () => { g.globalAlpha *= al; for (let x = x0 - h * slope; x < x1 + 10; x += gap) L([[x, y1 + 6], [x + h * slope, y0 - 6]], w, col, 0.8); }); };
  const at = (x, y, s, r, fn) => { g.save(); g.translate(x, y); g.rotate(r || 0); g.scale(s, s); fn(); g.restore(); };
  // handwriting: revealed left to right in writing order, the marker riding the edge
  const FONT = { m: (s) => `400 ${s}px "Permanent Marker"`, k: (s) => `700 ${s}px "Kalam"` };
  function wr(s, x, y, size, col, p = 1, o = {}) {
    if (p <= 0) return; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.font = (o.f || FONT.k)(size); const mw = g.measureText(s).width, k = Math.min(1, (o.max || 920) / mw); g.scale(k, k);
    const al = o.align || 'center', x0 = al === 'center' ? -mw / 2 : al === 'right' ? -mw : 0; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    if (p < 1) { g.beginPath(); g.rect(x0 - 10, -size * 1.4, mw * p + 10, size * 2.2); g.clip(); setPen(x0 + mw * p, -size * 0.32 + Math.sin(p * 40) * size * 0.12, col); }
    g.fillStyle = col; g.fillText(s, x0, 0); g.restore();
  }
  const tw = (s, size, f = FONT.k) => { g.save(); g.font = f(size); const w = g.measureText(s).width; g.restore(); return w; };

  // ---------- props ----------
  const blink = (t, k = 0) => { const q = (t + k * 1.3) % 3.1; return q > 2.95 ? 0.15 : 1; };
  function fern(x, y, len, ang, t, col = C.olive, s = 1) {
    const sw = Math.sin(t * 1.6 + x * 0.013) * 0.08, P = []; for (let i = 0; i <= 12; i++) { const u = i / 12, a = ang + sw * u * 2 + u * 0.5 * Math.sign(ang + 1e-3); P.push([x + Math.cos(a - Math.PI / 2) * len * u * 0 + Math.sin(a) * len * u, y - Math.cos(a) * len * u + u * u * len * 0.25]); }
    L(P, 6 * s, col, 1); for (let i = 2; i < 12; i++) { const [px, py] = P[i], l = len * 0.2 * (1 - i / 13) * s + 10, a = ang + sw * 2 * i / 12; [-1, 1].forEach((sd) => L([[px, py], [px + Math.cos(a + sd * 0.9 - Math.PI / 2 * 0) * l * sd, py - Math.sin(a + 0.9) * l * 0.55 + l * 0.25]], 5 * s, col, 0.6)); }
  }
  const ferns = (t, y, n, seed, s = 1) => { const r = H.rng(seed); for (let i = 0; i < n; i++) fern(r.range(-30, 1110), y + r.range(-40, 60), r.range(220, 380) * s, r.range(-0.7, 0.7), t, C.olive, s); };
  function magnet(x, y, r = 30, col = C.navy) { // glossy magnet with a soft cast shadow
    g.save(); g.fillStyle = 'rgba(30,30,40,0.18)'; g.beginPath(); g.ellipse(x + 8, y + 10, r, r * 0.95, 0, 0, TAU); g.fill();
    const gr = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.25, col); gr.addColorStop(1, '#111520');
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore();
  }
  function sheetP(pts) { F(pts, C.paper, 6, C.navy, 1); }
  function rifle(x0, y0, x1, y1) { // simple long rifle along a line: stock, wood fore-end, barrel
    const a = Math.atan2(y1 - y0, x1 - x0), l = Math.hypot(x1 - x0, y1 - y0);
    at(x0, y0, 1, a, () => { F([[0, -14], [l * 0.25, -11], [l * 0.3, -6], [l * 0.78, -6], [l * 0.78, 6], [l * 0.28, 9], [l * 0.06, 26], [0, 22]], C.wood, 6); L([[l * 0.74, 0], [l, 0]], 9); L([[l * 0.32, 9], [l * 0.36, 24], [l * 0.4, 9]], 5); });
  }
  // Onoda: field cap with neck flaps, gaunt serious face, worn olive uniform, puttees. Origin at the feet.
  function onoda(x, y, s, t, o = {}) {
    const br = Math.sin(t * 2.3) * 4, bk = blink(t, 0.4), pose = o.pose || 'rifle', sh = Math.sin(t * 0.9) * 3;
    at(x + sh, y, s, 0, () => {
      // legs + puttees + boots
      F([[-88, -350], [-8, -350], [-24, -30], [-92, -30]], C.khaki, 7); F([[8, -350], [88, -350], [92, -30], [24, -30]], C.khaki, 7);
      for (let i = 0; i < 6; i++) { L([[-90, -175 + i * 24], [-24, -190 + i * 24]], 4, C.navy, 0.6); L([[24, -190 + i * 24], [92, -175 + i * 24]], 4, C.navy, 0.6); }
      F([[-100, -34], [-18, -34], [-12, 4], [-112, 4]], 'rgba(40,40,46,0.55)', 7); F([[18, -34], [100, -34], [116, 4], [12, 4]], 'rgba(40,40,46,0.55)', 7);
      // torso
      F([[-112, -620 + br], [112, -620 + br], [100, -338], [-100, -338]], C.khaki, 8); hatch([[30, -600 + br], [108, -600 + br], [98, -345], [30, -345]], C.olive, 24, 4, 0.6, 0.55);
      L([[-102, -372], [102, -372]], 12, C.navy); L([[-50, -615 + br], [0, -540 + br], [50, -615 + br]], 6); [-500, -455, -410].forEach((yy) => F(el(0, yy + br * 0.6, 6), C.navy, 0));
      F(bx(-82, -580 + br, 50, 34), null, 5); F(bx(32, -580 + br, 50, 34), null, 5);
      // arms per pose
      const sL = [-106, -600 + br], sR = [106, -600 + br];
      const arm = (pts, w = 52) => { L(pts, w + 12, C.navy, 1); L(pts, w, '#b7b391', 1); };
      if (pose === 'rifle') { rifle(-200, -240, 180, -900); arm([sL, [-150, -440], [-112, -372]]); arm([sR, [160, -480], [-6, -560]]); F(el(-112, -372, 26, 22), C.skin, 6); F(el(-6, -562, 26, 22), C.skin, 6); }
      else if (pose === 'leaflet') { rifle(-150, -180, 70, -900); arm([sL, [-150, -440], [-130, -330]]); F(el(-128, -320, 24, 22), C.skin, 6); arm([sR, [190, -470], [150, -560]]); F(el(150, -566, 26, 24), C.skin, 6); }
      else if (pose === 'salute') { rifle(-150, -180, 70, -900); arm([sL, [-140, -440], [-118, -330]]); F(el(-118, -322, 24, 22), C.skin, 6); const q = o.sal == null ? 1 : o.sal, ex = lerp(150, 190, q), ey = lerp(-440, -700, q), hx = lerp(130, 70, q), hy = lerp(-330, -780, q); arm([sR, [ex, ey], [hx, hy]]); F(el(hx, hy, 26, 20), C.skin, 6); }
      // neck + head (gaunt), cap with neck flaps
      const hy = -735 + br; F([[-30, -625 + br], [-26, -668 + br], [26, -668 + br], [30, -625 + br]], C.skin, 6);
      F([[-84, hy - 40], [-96, hy + 58], [-60, hy + 64], [-58, hy - 30]], 'rgba(150,146,104,0.55)', 6); F([[84, hy - 40], [96, hy + 58], [60, hy + 64], [58, hy - 30]], 'rgba(150,146,104,0.55)', 6);
      F(el(0, hy + 8, 62, 80), C.skin, 7);
      F([[-74, hy - 22], [-70, hy - 70], [-36, hy - 100], [36, hy - 100], [70, hy - 70], [74, hy - 22]], C.khaki2, 7); F([[-66, hy - 26], [72, hy - 26], [104, hy - 6], [-40, hy - 8]], 'rgba(40,40,46,0.6)', 6);
      const ey = hy + 4 + (o.lookUp ? -6 : 0), lx = o.lookX || 0; L([[-46, ey - 20], [-14, ey - 12]], 7); L([[46, ey - 20], [14, ey - 12]], 7);
      if (bk > 0.5) { F(el(-27 + lx, ey + 2, 7, 7 * bk), C.navy, 0); F(el(27 + lx, ey + 2, 7, 7 * bk), C.navy, 0); } else { L([[-36, ey + 2], [-18, ey + 2]], 5); L([[18, ey + 2], [36, ey + 2]], 5); }
      L([[2, ey + 6], [8, ey + 30], [-4, ey + 34]], 5); L([[-50, ey + 22], [-40, ey + 48]], 4, C.navy, 0.6); L([[50, ey + 22], [40, ey + 48]], 4, C.navy, 0.6);
      const m = o.mouth || 0; L([[-22, ey + 54 + m], [0, ey + 52 - m * 0.5], [22, ey + 54 + m]], 6);
      for (let i = 0; i < 9; i++) F(el(-30 + (i * 37) % 60, ey + 66 + (i % 3) * 6, 2.5), C.navy, 0);
    });
  }
  function backpacker(x, y, s, t, o = {}) { // young traveller with a huge pack, shaggy hair, hopeful face
    const br = Math.sin(t * 2.6 + 1) * 4, bk = blink(t, 1.7), wave = o.wave || 0;
    at(x, y, s, 0, () => {
      F(bx(-128, -790 + br, 256, 460), 'rgba(163,73,43,0.3)', 8); L([[-128, -700], [128, -700]], 5); F(el(0, -700 + br, 90, 30), 'rgba(90,96,52,0.4)', 6); // pack + bedroll
      F([[-82, -330], [-8, -330], [-20, -20], [-88, -20]], 'rgba(60,80,120,0.45)', 7); F([[8, -330], [82, -330], [88, -20], [20, -20]], 'rgba(60,80,120,0.45)', 7);
      F([[-98, -36], [-14, -36], [-10, 4], [-108, 4]], 'rgba(40,40,46,0.5)', 7); F([[14, -36], [98, -36], [108, 4], [10, 4]], 'rgba(40,40,46,0.5)', 7);
      F([[-100, -600 + br], [100, -600 + br], [92, -320], [-92, -320]], 'rgba(200,196,180,0.5)', 8); L([[-90, -590 + br], [-70, -330]], 14, C.navy); L([[90, -590 + br], [70, -330]], 14, C.navy);
      const arm = (pts) => { L(pts, 58, C.navy, 1); L(pts, 46, '#e2c9ad', 1); };
      arm([[-100, -585 + br], [-128, -440], [-118, -330]]); const hx = lerp(120, 190, wave), hy = lerp(-330, -760, wave); arm([[100, -585 + br], [lerp(132, 200, wave), lerp(-440, -600, wave)], [hx, hy]]);
      const hy0 = -700 + br; F(el(0, hy0, 60, 74), C.skin, 7);
      F([[-70, hy0 + 30], [-78, hy0 - 40], [-40, hy0 - 86], [30, hy0 - 90], [74, hy0 - 50], [76, hy0 + 34], [56, hy0 - 26], [-50, hy0 - 30]], 'rgba(60,46,36,0.6)', 7);
      L([[-36, hy0 - 4], [-14, hy0 - 8]], 6); L([[36, hy0 - 4], [14, hy0 - 8]], 6); if (bk > 0.5) { F(el(-24, hy0 + 12, 6), C.navy, 0); F(el(24, hy0 + 12, 6), C.navy, 0); } else { L([[-32, hy0 + 12], [-16, hy0 + 12]], 5); L([[16, hy0 + 12], [32, hy0 + 12]], 5); }
      L([[0, hy0 + 14], [4, hy0 + 32], [-4, hy0 + 34]], 5); L([[-20, hy0 + 50], [0, hy0 + 58], [20, hy0 + 50]], 6);
    });
  }
  function major(x, y, s, t, o = {}) { // older man: hat, round glasses, moustache, coat; carries books or reads an order
    const br = Math.sin(t * 2 + 2) * 3, bk = blink(t, 2.4), act = o.act || 'books';
    at(x, y, s, 0, () => {
      F([[-80, -330], [-8, -330], [-18, -20], [-84, -20]], 'rgba(70,70,80,0.5)', 7); F([[8, -330], [80, -330], [84, -20], [18, -20]], 'rgba(70,70,80,0.5)', 7);
      F([[-96, -36], [-14, -36], [-10, 4], [-108, 4]], 'rgba(40,40,46,0.6)', 7); F([[14, -36], [96, -36], [108, 4], [10, 4]], 'rgba(40,40,46,0.6)', 7);
      F([[-110, -600 + br], [110, -600 + br], [118, -250], [-118, -250]], 'rgba(96,100,110,0.45)', 8); L([[-40, -600 + br], [0, -480], [40, -600 + br]], 6); L([[0, -480], [0, -260]], 5); [-430, -360, -290].forEach((yy) => F(el(-14, yy, 6), C.navy, 0));
      const arm = (pts) => { L(pts, 60, C.navy, 1); L(pts, 48, '#a9acb4', 1); };
      if (act === 'books') {
        arm([[-108, -585 + br], [-140, -430], [-60, -390]]); arm([[108, -585 + br], [136, -440], [120, -330]]); F(el(120, -322, 24, 22), C.skin, 6);
        [['rgba(163,73,43,0.35)', 0], ['rgba(78,90,50,0.4)', 1], ['rgba(30,42,64,0.3)', 2]].forEach(([c, i]) => F(bx(-120 + i * 6, -470 + i * 40, 150, 40), c, 6)); F(el(-60, -392, 24, 22), C.skin, 6);
      } else {
        arm([[-108, -585 + br], [-120, -450], [-60, -460]]); arm([[108, -585 + br], [120, -450], [60, -460]]);
        F([[-120, -620], [120, -620], [116, -420], [-116, -420]], C.paper, 6); for (let i = 0; i < 5; i++) L([[-90, -585 + i * 32], [90 - (i % 2) * 40, -585 + i * 32]], 4, C.grey, 0.6);
        F(el(-66, -460, 24, 22), C.skin, 6); F(el(66, -460, 24, 22), C.skin, 6);
      }
      const hy = -700 + br; F([[-24, -600 + br], [-22, -640], [22, -640], [24, -600 + br]], C.skin, 6); F(el(0, hy, 60, 74), C.skin, 7);
      F([[-110, hy - 50], [110, hy - 50], [86, hy - 64], [-86, hy - 64]], 'rgba(60,62,72,0.6)', 6); F([[-62, hy - 60], [-56, hy - 118], [56, hy - 118], [62, hy - 60]], 'rgba(60,62,72,0.55)', 7);
      const ey = hy - 2 + (act === 'read' ? 8 : 0); L(ring(-24, ey, 20, 18), 5); L(ring(24, ey, 20, 18), 5); L([[-4, ey], [4, ey]], 4);
      if (bk > 0.5) { F(el(-24, ey + 2, 5), C.navy, 0); F(el(24, ey + 2, 5), C.navy, 0); } L([[-46, ey - 28], [-12, ey - 26]], 5); L([[46, ey - 28], [12, ey - 26]], 5);
      F([[-30, hy + 34], [0, hy + 28], [30, hy + 34], [22, hy + 44], [-22, hy + 44]], 'rgba(150,150,150,0.8)', 4); L([[-14, hy + 56], [14, hy + 56]], 5);
      L([[-44, hy + 12], [-36, hy + 40]], 3, C.grey, 0.5); L([[44, hy + 12], [36, hy + 40]], 3, C.grey, 0.5);
    });
  }
  function plane(x, y, s, t) {
    at(x, y, s, Math.sin(t * 2) * 0.03, () => {
      F([[-220, -10], [-160, -40], [140, -40], [210, -14], [210, 14], [140, 30], [-170, 24]], 'rgba(139,143,148,0.45)', 7);
      F([[-40, -36], [60, -36], [30, -130], [-10, -130]], 'rgba(139,143,148,0.4)', 6); F([[-180, -30], [-236, -110], [-200, -110], [-140, -36]], 'rgba(139,143,148,0.4)', 6);
      for (let i = 0; i < 4; i++) F(bx(70 + i * -46, -24, 26, 18), 'rgba(30,42,64,0.35)', 4);
      const a = t * 40; L([[214 + Math.cos(a) * 6, -Math.sin(a) * 60], [214 - Math.cos(a) * 6, Math.sin(a) * 60]], 7);
    });
  }
  function leaf(x, y, s, r, o = {}) { // a leaflet: paper with lines (or the words)
    at(x, y, s, r, () => { sheetP(bx(-80, -56, 160, 112)); if (o.words) { wr('THE WAR', 0, -10, 36, C.navy, o.p == null ? 1 : o.p, { f: FONT.m, max: 140 }); wr('IS OVER', 0, 34, 36, C.navy, o.p == null ? 1 : o.p, { f: FONT.m, max: 140 }); } else for (let i = 0; i < 4; i++) L([[-56, -30 + i * 20], [56 - (i % 2) * 30, -30 + i * 20]], 4, C.grey, 0.5); });
  }
  const bubble = (x, y, w, h, tx, ty) => F([...el(x, y, w, h, 0.6, TAU - 0.15), [tx, ty], ...el(x, y, w, h, 0.6, 0.62)], C.paper, 7);

  // ---------- regions of the board (screen space at camera rest; t is film time) ----------
  const S = {};
  S.hook = (t, o = {}) => {
    ferns(t, 1540, 9, 3, 1.0); onoda(560, 1500, 1.3, t, { pose: 'rifle' }); ferns(t, 1640, 8, 9, 0.9);
    leaf(250, 1475, 1.05, 0.35); L([[180, 1430], [320, 1520]], 9, C.rust); L([[320, 1430], [180, 1520]], 9, C.rust);
    if (!o.noText && t < 1.62) { const k = 1 + 0.03 * Math.sin(t * 8), a = 1 - ph(t, 1.35, 1.62); g.save(); g.globalAlpha = a; wr('29 YEARS', 540, 240, 150, C.rust, 1, { f: FONT.m, rot: -0.03 }); wr('LATE', 540, 380, 150, C.navy, 1, { f: FONT.m, rot: -0.03 }); g.restore(); }
  };
  S.loop = (t) => S.hook(t, { noText: true });
  S.cal = (t) => {
    const yrs = Math.round(lerp(1945, 1974, eio(ph(t, T(1, 'kept') - 0.2, T(1, '1974') + 0.05))));
    wr('HIROO ONODA', 540, 250, 104, C.navy, sp(t, CUT.cal + 0.05, 0.75), { f: FONT.m });
    L([[150, 290], [930, 280]], 9, C.navy, 1.5, sp(t, CUT.cal + 0.75, 0.3));
    onoda(330, 1780, 1.45, t, { pose: 'rifle', lookX: 6 });
    // a tear-off calendar held by a magnet, its year flipping fast
    F(bx(640, 470, 380, 480), C.paper, 7); F(bx(640, 470, 380, 110), 'rgba(30,42,64,0.75)', 7); wr('YEAR', 830, 545, 60, C.paper, 1, { f: FONT.m });
    const fl = (t * 9) % 1; if (yrs < 1974 && t > T(1, 'kept') - 0.2) at(830, 600, 1, 0, () => { g.globalAlpha = 1 - fl; F([[-190, 0], [190, 0], [190 + fl * 90, 330 - fl * 240], [-190 + fl * 60, 340 - fl * 200]], C.paper, 5); g.globalAlpha = 1; });
    wr(String(yrs), 830, 830, 168, yrs >= 1974 ? C.rust : C.navy, 1, { f: FONT.m, max: 340 }); magnet(830, 470, 30, C.rust);
    wr('1945', 830, 1050, 60, C.grey, 1, { f: FONT.k }); L([[760, 1035], [900, 1030]], 6, C.rust, 1, sp(t, T(1, '1974') - 0.1, 0.3));
  };
  const JP = [[655, 690], [700, 640], [760, 600], [820, 540], [870, 470], [905, 400], [950, 330], [990, 280], [1020, 300], [985, 360], [950, 440], [905, 520], [850, 590], [790, 650], [730, 700], [680, 720]];
  const LUZ = [[470, 900], [520, 890], [545, 950], [540, 1020], [560, 1080], [610, 1110], [600, 1150], [540, 1140], [500, 1180], [470, 1150], [480, 1090], [455, 1030], [450, 960]];
  const MIN = [[560, 1260], [640, 1240], [700, 1280], [690, 1360], [620, 1380], [570, 1340]];
  const VIS = [[520, 1190], [580, 1180], [610, 1220], [560, 1240]];
  S.map = (t) => {
    L([[60, 400], [150, 500], [210, 640], [250, 780], [300, 860], [360, 900]], 7, C.grey, 2); wr('CHINA', 160, 700, 52, C.grey, 1, { f: FONT.k });
    F(JP, 'rgba(30,42,64,0.18)', 8); wr('JAPAN', 880, 690, 64, C.navy, 1, { f: FONT.m });
    F(el(470, 820, 18, 34), 'rgba(30,42,64,0.18)', 6); F(LUZ, 'rgba(78,90,50,0.3)', 8); F(MIN, 'rgba(78,90,50,0.3)', 8); F(VIS, 'rgba(78,90,50,0.3)', 6);
    wr('PHILIPPINES', 700, 1010, 54, C.olive, 1, { f: FONT.m, align: 'left', max: 360 });
    for (let i = 0; i < 6; i++) L([[120 + i * 40, 1200 + i * 30], [200 + i * 40, 1200 + i * 30]], 4, C.lite, 0.8); // sea strokes
    // the route, drawn by the marker on 'sent'; Lubang circled in rust on 'island'
    const r = sp(t, T(2, 'sent') - 0.15, 0.9); g.setLineDash([22, 16]); L([[760, 660], [700, 800], [560, 900], [430, 1010], [395, 1120]], 8, C.navy, 1, r); g.setLineDash([]);
    if (r >= 1) L([[380, 1095], [395, 1124], [420, 1098]], 8);
    F(el(392, 1150, 12, 8), C.olive, 5); L(ring(392, 1150, 64, 50), 8, C.rust, 1.2, sp(t, T(2, 'island') - 0.1, 0.4));
    wr('LUBANG ISLAND', 360, 1270, 58, C.rust, sp(t, T(2, 'philippines') - 0.2, 0.6), { f: FONT.m });
    wr('1944', 270, 560, 110, C.navy, sp(t, CUT.map + 0.0, 0.35), { f: FONT.m });
  };
  S.orders = (t) => {
    const k = back(ph(t, T(4, 'never') - 0.15, T(4, 'never') + 0.15));
    sheetP([[120, 300], [960, 330], [950, 1400], [130, 1380]]); magnet(160, 330, 30); magnet(920, 360, 30);
    wr('ORDERS', 540, 470, 120, C.navy, 1, { f: FONT.m }); L([[300, 500], [780, 505]], 8);
    for (let i = 0; i < 4; i++) L([[220, 590 + i * 60], [860 - (i % 2) * 140, 590 + i * 60]], 6, C.lite, 0.8);
    wr('NO', 540, 980, 170, C.rust, sp(t, T(4, 'never') - 0.12, 0.3), { f: FONT.m, rot: -0.04 });
    wr('SURRENDER', 540, 1170, 150, C.rust, sp(t, T(4, 'surrender') - 0.1, 0.55), { f: FONT.m, rot: -0.04, max: 780 });
    L([[200, 1215], [880, 1190]], 10, C.rust, 1.2, sp(t, T(4, 'surrender') + 0.45, 0.25));
    if (k > 0) L(ring(540, 1060, 440 * (0.95 + 0.05 * k), 220), 7, C.navy, 1.5, sp(t, PH[4].e - 0.05, 0.45));
  };
  S.drop = (t) => {
    const px = lerp(300, 1250, ph(t, CUT.drop - 0.3, CUT.trick + 0.3)); plane(px, 380, 1.0, t);
    ferns(t, 1520, 12, 21, 1.05);
    const r = H.rng(5); for (let i = 0; i < 22; i++) { const t0 = CUT.drop - 1.6 + i * 0.16, u = t - t0; if (u < 0) continue; const x0 = r.range(150, 950), x = x0 + Math.sin(u * 3 + i) * 70 - u * 30, y = 450 + u * 330; if (y > 1500) continue; leaf(x, y, 0.6, Math.sin(u * 4 + i) * 0.6); }
    const big = eo(ph(t, T(5, 'leaflets') - 0.1, T(5, 'leaflets') + 0.4)); leaf(540, lerp(880, 960, big), lerp(1.5, 2.6, big), Math.sin(t * 2) * 0.05 + (1 - big) * 0.4, { words: true, p: sp(t, T(5, 'leaflets'), 0.7) });
  };
  S.trick = (t) => {
    const sq = ph(t, T(6, 'tricks') - 0.2, T(6, 'tricks') + 0.1);
    onoda(500, 2320, 2.3, t, { pose: 'leaflet', lookX: 10, mouth: -2 * sq });
    leaf(820, 1060, 2.3, -0.12, { words: true });
    L([[660, 920], [990, 1180]], 14, C.rust, 1.2, sp(t, T(6, 'tricks') - 0.2, 0.25)); L([[990, 920], [660, 1180]], 14, C.rust, 1.2, sp(t, T(6, 'tricks') + 0.05, 0.25));
    wr('TRICK?', 820, 1340, 110, C.rust, sp(t, T(6, 'enemy') - 0.1, 0.5), { f: FONT.m, rot: -0.05 });
  };
  S.fake = (t) => {
    // a letter from home and a search party, both pinned; FAKE scrawled across them on 'fake'
    sheetP([[150, 300], [930, 320], [920, 760], [160, 740]]); magnet(540, 300, 30); L([[160, 330], [540, 560], [920, 340]], 7); wr('from home', 540, 680, 64, C.navy, 1, { f: FONT.k });
    wr('LETTERS', 300, 260, 0, C.navy); // keeps measure cache warm (draws nothing)
    sheetP([[120, 840], [960, 830], [970, 1420], [110, 1430]]); magnet(160, 860, 28); magnet(920, 850, 28);
    ferns(t, 1420, 6, 13, 0.7);
    for (let i = 0; i < 3; i++) { const x = 300 + i * 230, y = 1320 + Math.sin(t * 5 + i) * 6; F(el(x, y - 250, 34, 40), C.skin, 6); F([[x - 60, y - 280], [x + 60, y - 280], [x + 44, y - 300], [x - 44, y - 300]], 'rgba(60,62,72,0.5)', 5); F([[x - 50, y - 200], [x + 50, y - 200], [x + 42, y - 40], [x - 42, y - 40]], 'rgba(96,100,110,0.45)', 6); L([[x - 24, y - 40], [x - 26, y]], 10); L([[x + 24, y - 40], [x + 26, y]], 10); }
    L([[770, 1060], [880, 1000], [890, 1120], [770, 1060]], 7); F(el(880, 1060, 10, 60), 'rgba(30,42,64,0.4)', 5); // loudspeaker
    const s1 = sp(t, T(7, 'fake') - 0.15, 0.35), s2 = sp(t, T(7, 'he') - 0.05, 0.3);
    wr('FAKE', 540, 620, 210, C.rust, s1, { f: FONT.m, rot: -0.12 }); wr('FAKE', 540, 1230, 210, C.rust, s2, { f: FONT.m, rot: -0.12 });
  };
  S.years = (t) => {
    // a palm-thatch lean-to in the jungle; tally marks fill the post; the year count punches in
    ferns(t, 1500, 10, 31, 1.1);
    L([[170, 1480], [176, 690]], 16, C.olive); L([[910, 1480], [904, 600]], 16, C.olive);
    F([[90, 720], [1000, 590], [1010, 650], [100, 790]], 'rgba(78,90,50,0.4)', 8, C.olive); for (let i = 0; i < 22; i++) { const x = 110 + i * 41; L([[x, 730 - i * 6], [x - 10, 800 - i * 6]], 5, C.olive, 0.8); }
    onoda(540, 1560, 0.95, t, { pose: 'rifle', lookX: -8 });
    const n = Math.round(29 * eio(ph(t, CUT.years + 0.05, T(8, '29') + 0.05)));
    for (let i = 0; i < n; i++) { const gi = Math.floor(i / 5), j = i % 5, gx = 230 + (gi % 2) * 120, gy = 900 + Math.floor(gi / 2) * 150; if (j === 4) L([[gx - 12, gy + 70], [gx + 90, gy - 6]], 7, C.navy); else L([[gx + j * 20, gy - 10], [gx + j * 20, gy + 74]], 7, C.navy); }
    const k = back(ph(t, T(8, '29') - 0.05, T(8, '29') + 0.2)); if (k > 0) at(840, 1060, 0.6 + 0.4 * k, -0.05, () => { wr(String(Math.max(1, n)), 0, 0, 230, C.rust, 1, { f: FONT.m }); wr('YEARS', 0, 130, 96, C.rust, 1, { f: FONT.m }); });
  };
  S.quiet = (t) => {
    // muted: one small grey figure per person, no accent colour
    wr('about 30 islanders', 540, 360, 84, C.navy, 1, { f: FONT.k }); wr('were killed in his raids', 540, 460, 70, C.grey, sp(t, T(8, 'killed') - 0.1, 0.7), { f: FONT.k });
    const n = Math.round(30 * ph(t, T(8, 'about') - 0.2, T(8, 'islanders') + 0.1)); const m = Math.max(n, 21);
    for (let i = 0; i < 30; i++) { const c = i % 6, r = (i / 6) | 0, x = 215 + c * 130, y = 700 + r * 150; if (i >= m) { g.setLineDash([8, 9]); L(el(x, y, 26, 30), 4, C.lite); g.setLineDash([]); continue; } g.globalAlpha = i < n ? 1 : 0.45; F(el(x, y, 26, 30), 'rgba(139,143,148,0.35)', 5, C.grey); F([[x - 46, y + 96], [x - 34, y + 40], [x + 34, y + 40], [x + 46, y + 96]], 'rgba(139,143,148,0.3)', 5, C.grey); g.globalAlpha = 1; }
  };
  S.found = (t) => {
    ferns(t, 1530, 10, 41, 1.0); wr('1974', 540, 300, 140, C.navy, 1, { f: FONT.m });
    backpacker(300, 1500, 1.05, t, { wave: back(ph(t, T(9, 'found') - 0.25, T(9, 'found') + 0.15)) });
    onoda(790, 1500, 1.05, t, { pose: 'rifle', lookX: -12 });
    if (t > T(9, 'found') - 0.1) { const k = back(ph(t, T(9, 'found') - 0.1, T(9, 'found') + 0.15)); at(790, 450, k, 0, () => { L([[0, -60], [0, 40]], 16, C.rust); F(el(0, 80, 9), C.rust, 0); }); }
  };
  S.list = (t) => {
    sheetP([[140, 280], [940, 300], [930, 1440], [150, 1420]]); magnet(540, 300, 30, C.rust); for (let i = 0; i < 9; i++) L([[160, 470 + i * 110], [920, 470 + i * 110]], 3, 'rgba(120,150,190,0.5)', 0.5);
    wr('LOOKING FOR:', 540, 420, 96, C.navy, 1, { f: FONT.m });
    ['1.', '2.', '3.'].forEach((s, i) => wr(s, 220, 640 + i * 300, 84, C.navy, 1, { f: FONT.m }));
    wr('Lt. Onoda', 280, 640, 96, C.navy, sp(t, T(10, 'onoda') - 0.2, 0.35), { f: FONT.k, align: 'left' }); L([[760, 600], [800, 650], [880, 540]], 12, C.olive, 1, sp(t, T(10, 'a') - 0.05, 0.2));
    wr('a panda', 280, 940, 96, C.navy, sp(t, T(10, 'panda') - 0.15, 0.3), { f: FONT.k, align: 'left' });
    const pk = back(ph(t, T(10, 'panda') + 0.05, T(10, 'panda') + 0.3)); if (pk > 0) at(760, 900, pk, 0, () => { F(el(0, 0, 80, 70), C.paper, 6); F(el(-62, -56, 24), 'rgba(30,42,64,0.8)', 4); F(el(62, -56, 24), 'rgba(30,42,64,0.8)', 4); F(el(-28, -4, 20, 24), 'rgba(30,42,64,0.8)', 3); F(el(28, -4, 20, 24), 'rgba(30,42,64,0.8)', 3); F(el(-26, -2, 5), C.paper, 0); F(el(30, -2, 5), C.paper, 0); F(el(0, 26, 10, 7), C.navy, 0); });
    wr('the Yeti', 280, 1240, 96, C.navy, sp(t, T(10, 'yeti') - 0.2, 0.3), { f: FONT.k, align: 'left' });
    const yk = back(ph(t, T(10, 'yeti') + 0.1, T(10, 'yeti') + 0.35)); if (yk > 0) at(770, 1200, yk, 0, () => { const P = []; for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, q = i % 2 ? 90 : 110; P.push([Math.cos(a) * q * 0.75, Math.sin(a) * q]); } F(P, 'rgba(200,205,212,0.6)', 6); F(el(0, -30, 40, 34), C.skin, 5); F(el(-14, -36, 5), C.navy, 0); F(el(14, -36, 5), C.navy, 0); L([[-12, -10], [12, -10]], 5); });
    if (t > T(10, 'yeti') + 0.5) L(ring(560, 1225, 330, 90), 6, C.rust, 1.2, sp(t, T(10, 'yeti') + 0.5, 0.45));
  };
  S.no = (t) => {
    ferns(t, 1580, 9, 55, 1.0); const sh = Math.sin(t * 13) * 4 * ph(t, T(11, 'still'), T(11, 'said')) * (1 - ph(t, T(11, 'no'), T(11, 'no') + 0.3));
    onoda(520 + sh * 4, 1720, 1.4, t, { pose: 'rifle', mouth: 2 });
    const k = back(ph(t, T(11, 'still') - 0.25, T(11, 'still') + 0.05)); if (k > 0) at(800, 400, k, 0, () => { bubble(0, 0, 200, 140, -150, 170); wr('NO.', 0, 50, 150, C.rust, 1, { f: FONT.m }); });
  };
  S.major = (t) => {
    plane(lerp(120, 330, ph(t, CUT.major - 0.4, CUT.order)), 360, 0.75, t); L([[60, 460], [1020, 452]], 4, C.lite);
    major(420, 1560, 1.25, t, { act: 'books' });
    wr('MAJOR', 840, 640, 84, C.navy, 1, { f: FONT.m }); wr('TANIGUCHI', 840, 730, 64, C.navy, 1, { f: FONT.m, max: 380 });
    const s = sp(t, T(12, 'bookseller') - 0.2, 0.55); wr('bookseller', 840, 1000, 76, C.rust, s, { f: FONT.k, max: 380 }); L([[700, 1030], [980, 1024]], 7, C.rust, 1, sp(t, T(12, 'bookseller') + 0.35, 0.2));
    L([[660, 780], [1010, 780]], 4, C.lite); L([[840, 820], [840, 920]], 6, C.navy, 1, s); if (s > 0) L([[815, 895], [840, 925], [865, 895]], 6, C.navy, 1, s);
  };
  S.order = (t) => {
    ferns(t, 1580, 9, 61, 0.9); major(280, 1560, 1.05, t, { act: 'read' });
    onoda(790, 1560, 1.05, t, { pose: 'salute', sal: eio(ph(t, T(12, 'order') - 0.3, T(12, 'order') + 0.1)), lookX: -10 });
    wr('"You are relieved', 540, 300, 80, C.navy, sp(t, T(12, 'read') - 0.05, 0.4), { f: FONT.k }); wr('of duty."', 540, 400, 80, C.navy, sp(t, T(12, 'order') - 0.25, 0.4), { f: FONT.k });
  };
  S.end = (t) => {
    ferns(t, 1540, 9, 3, 1.0); onoda(560, 1500, 1.3, t, { pose: 'leaflet', lookX: 0 }); ferns(t, 1640, 8, 9, 0.9);
    const k = eo(ph(t, CUT.end, CUT.end + 0.4)); leaf(lerp(250, 760, k), lerp(1475, 760, k), lerp(1.05, 1.9, k), lerp(0.35, -0.08, k), { words: true });
    wr('?', 900, 470, 200, C.rust, sp(t, T(13, 'believed') - 0.1, 0.35), { f: FONT.m });
  };

  // ---------- camera per region: slow push + drift; [z0, z1, focus x, focus y] ----------
  const CAM = { hook: [1.0, 1.08, 540, 900], cal: [1.04, 1.0, 540, 900], map: [1.0, 1.08, 520, 900], orders: [1.0, 1.06, 540, 900], drop: [1.0, 1.06, 540, 800],
    trick: [1.0, 1.08, 640, 900], fake: [1.06, 1.0, 540, 900], years: [1.0, 1.1, 600, 800], quiet: [1.04, 1.0, 540, 800], found: [1.0, 1.07, 540, 950], list: [1.0, 1.06, 540, 900],
    no: [1.0, 1.1, 560, 760], major: [1.06, 1.0, 540, 900], order: [1.0, 1.06, 540, 950], end: [1.08, 1.02, 540, 900], loop: [1.0, 1.01, 540, 900] };
  const cam = (id, t) => { const b = BEATS.find((q) => q.id === id), u = ph(t, b.s, b.e), [a, c, x, y] = CAM[id]; let k = lerp(a, c, eio(u));
    if (id === 'years') k *= 1 + 0.07 * back(ph(t, T(8, '29') - 0.05, T(8, '29') + 0.2)) * (1 - ph(t, T(8, '29') + 0.3, CUT.quiet)); // mid-point punch-in
    return [k, x, y, Math.sin(t * 1.1) * 12, Math.cos(t * 0.83) * 10, Math.sin(t * 0.7) * 0.006]; };

  // ---------- the board: warm glossy white, scuffs, ghosts of old lessons, a drifting window sheen ----------
  const TW = 2300, TH = 2100, XC = {};
  function buildCache() {
    const b = H.layer(TW, TH), c = b.getContext('2d'); const gr = c.createLinearGradient(0, 0, TW * 0.4, TH); gr.addColorStop(0, '#f4f3ef'); gr.addColorStop(1, '#e6e5e0'); c.fillStyle = gr; c.fillRect(0, 0, TW, TH);
    const r = H.rng(77); for (let i = 0; i < 2600; i++) { const x = r.range(0, TW), y = r.range(0, TH), a = r.range(-0.3, 0.3), l = r.range(10, 60); c.strokeStyle = `rgba(150,150,160,${r.range(0.03, 0.08).toFixed(3)})`; c.lineWidth = r.range(0.6, 1.4); c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); }
    // ghosts: half-erased old marks in grey and pale blue
    c.font = '700 120px "Kalam"'; c.textAlign = 'center'; const gh = [['F = ma', 400, 300], ['x2', 1500, 520], ['WEEK 3', 1900, 1500], ['?', 700, 1700], ['notes', 1200, 1900], ['->', 260, 1250]];
    gh.forEach(([s, x, y], i) => { c.fillStyle = i % 2 ? 'rgba(120,150,190,0.08)' : 'rgba(130,130,140,0.08)'; c.save(); c.translate(x, y); c.rotate(r.range(-0.1, 0.1)); c.fillText(s, 0, 0); c.restore(); });
    for (let i = 0; i < 14; i++) { c.strokeStyle = `rgba(130,135,150,${r.range(0.04, 0.08).toFixed(3)})`; c.lineWidth = r.range(5, 12); c.beginPath(); const x = r.range(0, TW), y = r.range(0, TH); if (i % 2) c.arc(x, y, r.range(60, 160), r.range(0, 3), r.range(3.5, 6.5)); else { c.moveTo(x, y); c.quadraticCurveTo(x + r.range(-200, 200), y + r.range(-120, 120), x + r.range(-400, 400), y + r.range(-80, 80)); } c.stroke(); }
    for (let i = 0; i < 6; i++) { const x = r.range(0, TW), y = r.range(0, TH), gg = c.createRadialGradient(x, y, 10, x, y, r.range(140, 300)); gg.addColorStop(0, 'rgba(150,155,170,0.07)'); gg.addColorStop(1, 'rgba(150,155,170,0)'); c.fillStyle = gg; c.fillRect(x - 320, y - 320, 640, 640); } // eraser smudges
    XC.board = b;
    const sp2 = H.layer(W, HH), pc = sp2.getContext('2d'), r4 = H.rng(45); for (let i = 0; i < 26000; i++) { pc.fillStyle = `rgba(0,0,0,${r4.range(0.08, 0.35).toFixed(3)})`; const w = r4.range(1, 2.6), l = r4.range(1, 9); pc.fillRect(r4.range(0, W), r4.range(0, HH), l, w); } XC.dry = sp2; // dry-marker streaks
    XC.ink = H.layer(W, HH);
  }
  const STEP = 1150; // regions sit 1150 px apart along the board; whips travel between them
  function board(ctx, X, Y) { const ox = -(((X % TW) + TW) % TW), oy = -90 + Y; ctx.drawImage(XC.board, ox, oy); ctx.drawImage(XC.board, ox + TW, oy); }
  function region(ctx, id, t, dx) { // one region's ink, composited onto the board with multiply (overlaps darken like marker)
    const [z, fx, fy, ddx, ddy, rot] = cam(id, t), ic = XC.ink.getContext('2d');
    ic.setTransform(1, 0, 0, 1, 0, 0); ic.globalCompositeOperation = 'source-over'; ic.globalAlpha = 1; ic.clearRect(0, 0, W, HH);
    ic.save(); ic.translate(dx, 0); ic.translate(W / 2 + ddx, HH / 2 + ddy); ic.rotate(rot); ic.scale(z, z); ic.translate(-W / 2 + (W / 2 - fx) * (1 - 1 / z), -HH / 2 + (HH / 2 - fy) * (1 - 1 / z));
    ic.lineCap = 'round'; ic.lineJoin = 'round'; g = ic; SEED = 0; B = Math.floor(t * 4) % 5; PEN = null; S[id](t); ic.restore();
    const pen = PEN; ic.globalCompositeOperation = 'destination-out'; ic.globalAlpha = 0.35; ic.drawImage(XC.dry, (dx % 40), 0); ic.globalAlpha = 1; ic.globalCompositeOperation = 'source-over';
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.95; ctx.drawImage(XC.ink, 0, 0); ctx.restore();
    return pen;
  }
  function marker(ctx, p, t) { // the floating marker (no hand): cast shadow, white barrel, cap band in the ink colour
    if (!p) return; const lift = 10 + Math.sin(t * 30) * 3; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(-0.75);
    ctx.fillStyle = 'rgba(30,30,40,0.16)'; ctx.beginPath(); ctx.ellipse(40 + lift * 1.5, 30 + lift, 150, 22, 0, 0, TAU); ctx.fill();
    ctx.translate(0, -lift); ctx.fillStyle = p.col; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(26, -12); ctx.lineTo(26, 12); ctx.closePath(); ctx.fill();
    const gr = ctx.createLinearGradient(0, -22, 0, 22); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.6, '#e4e6ea'); gr.addColorStop(1, '#b8bcc4'); ctx.fillStyle = gr; ctx.beginPath(); ctx.roundRect(26, -22, 250, 44, 10); ctx.fill();
    ctx.fillStyle = p.col; ctx.fillRect(196, -22, 80, 44); ctx.strokeStyle = 'rgba(40,40,50,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(26, -22, 250, 44, 10); ctx.stroke(); ctx.restore();
  }
  function sheen(ctx, X, t) { const sx = -X * 0.35 + 600 + Math.sin(t * 0.3) * 60, sh = ctx.createLinearGradient(sx - 600, 0, sx + 600, HH); sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(0.45, 'rgba(255,255,255,0.10)'); sh.addColorStop(0.5, 'rgba(255,255,255,0.16)'); sh.addColorStop(0.55, 'rgba(255,255,255,0.10)'); sh.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = sh; ctx.fillRect(0, 0, W, HH); }

  // ---------- captions: up to 3 words, broken at punctuation, current word in yellow ----------
  const CAPS = (() => { const out = []; PH.forEach((p) => { const raw = p.text.split(/\s+/); let grp = []; raw.forEach((r, i) => { grp.push([r.replace(/[.,!?]+$/, ''), p.words[i][1]]); if (grp.length === 3 || /[.,?!]$/.test(r) || i === raw.length - 1) { out.push({ s: grp[0][1], e: i + 1 < raw.length ? p.words[i + 1][1] : p.e, grp }); grp = []; } }); }); return out; })();
  function captions(ctx, t) {
    const c = CAPS.find((q, i) => t >= q.s - 0.05 && t < Math.min(q.e + 0.25, (CAPS[i + 1] || { s: 99 }).s - 0.05)); if (!c) return; if (ORDER.some(([, q]) => q > c.grp[c.grp.length - 1][1] + 0.1 && t >= q && q >= c.e - 0.16)) return;
    ctx.save(); ctx.font = '700 92px "Fredoka"'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; const ws = c.grp.map((q) => q[0].toUpperCase()), wd = ws.map((s) => ctx.measureText(s).width), gap = 26, tot = wd.reduce((a, b) => a + b, 0) + gap * (ws.length - 1), sc = Math.min(1, 960 / tot) * (0.88 + 0.12 * back(ph(t, c.s - 0.05, c.s + 0.1)));
    ctx.translate(540, 1560); ctx.scale(sc, sc); let x = -tot / 2; ctx.lineJoin = 'round';
    ws.forEach((s, i) => { const cur = t >= c.grp[i][1] - 0.04 && (i === ws.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineWidth = 22; ctx.strokeStyle = '#15141a'; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? '#FFE600' : '#ffffff'; ctx.fillText(s, x, 0); x += wd[i] + gap; }); ctx.restore();
  }

  const WH = 0.3, NOWHIP = { loop: 1 };
  function explainer(ctx, Wd, Hd, t) {
    if (!XC.board) buildCache();
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1]) i++;
    const id = ORDER[i][0], nx = ORDER[i + 1];
    let X = i * STEP, Y = Math.sin(i * 1.7) * 40, pen = null;
    const whip = nx && !NOWHIP[nx[0]] && t > nx[1] - WH;
    if (whip) { const u = eio(ph(t, nx[1] - WH, nx[1])), d = u * STEP; X += d; Y = lerp(Y, Math.sin((i + 1) * 1.7) * 40, u); board(ctx, X, Y);
      region(ctx, id, t, -d); region(ctx, nx[0], t, STEP - d); // motion smear: a faint second pass of the board just behind
      ctx.save(); ctx.globalAlpha = 0.25 * Math.sin(u * Math.PI); ctx.filter = 'blur(10px)'; ctx.drawImage(ctx.canvas, -40, 0); ctx.restore(); }
    else { board(ctx, X, Y); pen = region(ctx, id, t, 0); }
    sheen(ctx, X, t);
    marker(ctx, pen, t);
    captions(ctx, t);
    H.vignette(ctx, W, HH, 0.22, '30,34,48');
  }

  // ---------- sound: every stroke squeaks, magnets click, whips whoosh, plus the story's foley ----------
  function scoreSound(k) {
    const mk = (t, d, g = 0.5) => k.play('stroke', t, { material: 'marker', dur: d, gain: g, minor: true });
    const mag = (t) => { k.play('click', t, { gain: 0.5, minor: true }); k.play('thud', t + 0.01, { f: 180, gain: 0.25, minor: true }); };
    ORDER.forEach(([id, s]) => { if (s && !NOWHIP[id]) k.play('whoosh', s - WH, { dur: WH + 0.05, gain: 0.35, minor: true }); });
    k.play('thud', 0.02, { f: 90, gain: 0.45 }); // hook lands
    mk(CUT.cal + 0.05, 0.75); mk(CUT.cal + 0.75, 0.3); mag(CUT.cal + 0.02); for (let i = 0; i < 26; i++) k.play('paper', T(1, 'kept') - 0.2 + i * (T(1, '1974') - T(1, 'kept') + 0.25) / 26, { dur: 0.06, gain: 0.3, minor: true }); k.play('stamp', T(1, '1974'), { gain: 0.55 });
    mk(CUT.map, 0.35); mk(T(2, 'sent') - 0.15, 0.9, 0.6); mk(T(2, 'island') - 0.1, 0.4); mk(T(2, 'philippines') - 0.2, 0.6);
    mag(CUT.orders + 0.03); mk(T(4, 'never') - 0.12, 0.3, 0.7); mk(T(4, 'surrender') - 0.1, 0.55, 0.7); k.play('thud', T(4, 'surrender') + 0.45, { f: 80, gain: 0.5 }); mk(PH[4].e - 0.05, 0.45);
    k.noise(CUT.drop - 0.2, { dur: CUT.trick - CUT.drop + 0.2, color: 'brown', filter: 'lowpass', f: 260, gain: 0.12, a: 0.3, hold: 1 }); for (let i = 0; i < 8; i++) k.play('paper', T(5, 'dropped') - 0.3 + i * 0.22, { dur: 0.12, gain: 0.3, minor: true }); k.play('swish', T(5, 'leaflets') - 0.1, { dur: 0.3, gain: 0.4 }); mk(T(5, 'leaflets'), 0.7);
    k.play('paper', CUT.trick + 0.05, { dur: 0.3, gain: 0.45 }); mk(T(6, 'enemy') - 0.1, 0.5, 0.6); k.play('stroke', T(6, 'tricks') - 0.2, { material: 'marker', dur: 0.25, gain: 0.9 }); k.play('stroke', T(6, 'tricks') + 0.05, { material: 'marker', dur: 0.25, gain: 0.9 });
    mag(CUT.fake + 0.02); mag(CUT.fake + 0.1); k.play('stroke', T(7, 'fake') - 0.15, { material: 'marker', dur: 0.35, gain: 0.9 }); k.play('stroke', T(7, 'he') - 0.05, { material: 'marker', dur: 0.3, gain: 0.9 });
    for (let i = 0; i < 29; i++) k.play('tick', CUT.years + 0.05 + i * (T(8, '29') - CUT.years) / 29, { gain: 0.3, minor: true }); k.play('impact', T(8, '29'), { gain: 0.6 }); k.play('thud', T(8, '29'), { f: 70, gain: 0.6 });
    mk(T(8, 'killed') - 0.1, 0.7, 0.35);
    k.noise(CUT.found, { dur: CUT.list - CUT.found, color: 'pink', filter: 'lowpass', f: 900, gain: 0.04, a: 0.4, hold: 1 }); k.play('swish', T(9, 'found') - 0.25, { dur: 0.3, gain: 0.4 }); k.play('ding', T(9, 'found'), { f: 'E5', gain: 0.25 });
    mag(CUT.list + 0.02); mk(T(10, 'onoda') - 0.2, 0.35); k.play('stroke', T(10, 'a') - 0.05, { material: 'marker', dur: 0.2, gain: 0.8 }); mk(T(10, 'panda') - 0.15, 0.3); k.play('pop', T(10, 'panda') + 0.08, { f: 520, gain: 0.5 }); mk(T(10, 'yeti') - 0.2, 0.3); k.play('pop', T(10, 'yeti') + 0.12, { f: 380, gain: 0.5 }); mk(T(10, 'yeti') + 0.5, 0.45);
    k.play('thud', T(11, 'still') - 0.2, { f: 110, gain: 0.5 }); k.play('pop', T(11, 'still') - 0.2, { f: 300, gain: 0.4 });
    k.noise(CUT.major - 0.3, { dur: CUT.order - CUT.major + 0.3, color: 'brown', filter: 'lowpass', f: 240, gain: 0.08, a: 0.4, hold: 1 }); mk(T(12, 'bookseller') - 0.2, 0.55, 0.6);
    k.play('paper', CUT.order + 0.05, { dur: 0.35, gain: 0.5 }); mk(T(12, 'read') - 0.05, 0.4); mk(T(12, 'order') - 0.25, 0.4); k.play('swish', T(12, 'order') - 0.3, { dur: 0.35, gain: 0.45 }); k.play('thud', T(12, 'order') + 0.1, { f: 120, gain: 0.35 });
    k.play('paper', CUT.end + 0.02, { dur: 0.35, gain: 0.45 }); mk(T(13, 'believed') - 0.1, 0.35, 0.6);
  }
  if (document.fonts && document.fonts.load) { document.fonts.load('400 100px "Permanent Marker"'); document.fonts.load('700 92px "Fredoka"'); document.fonts.load('700 100px "Kalam"'); }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
