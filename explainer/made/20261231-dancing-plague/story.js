// ===== Chalkboard Lesson (Atlas, Hand-Drawn), vertical 1080x1920, dusk grey-blue slate:
// "Why did hundreds dance for weeks in 1518?" The dancing plague of Strasbourg (Wikipedia, History.com, National Geographic).
// One long slate, the camera tracks station to station; chalk engine (seg/normals/wob, 4-sub-stroke chalk, board-anchored grain,
// dust, chalk stick at the tip) reused from made/20261210-stress-brain. Every person is a chalk line rig drawn per frame.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 80px "Kalam"', '400 60px "Kalam"', '400 60px "Patrick Hand"'].forEach((f) => document.fonts.load(f, 'AaZz09?')); } catch (e) { /* render anyway */ }
  // ---------- BEATS (phrases.json, Kokoro am_fenrir) ----------
  const P = [{"s": 0.25, "e": 5.25, "text": "In 1518, if you couldn't stop dancing, the city hired you a band.", "words": [["in", 0.25], ["1518", 0.45], ["if", 0.86], ["you", 1.07], ["couldnt", 1.37], ["stop", 2.09], ["dancing", 2.5], ["the", 3.21], ["city", 3.52], ["hired", 3.92], ["you", 4.43], ["a", 4.74], ["band", 4.84]]}, {"s": 5.37, "e": 9.05, "text": "July. Strasbourg. A woman steps into the street, and starts to dance.", "words": [["july", 5.37], ["strasbourg", 5.64], ["a", 6.32], ["woman", 6.39], ["steps", 6.73], ["into", 7.07], ["the", 7.35], ["street", 7.55], ["and", 7.96], ["starts", 8.17], ["to", 8.58], ["dance", 8.71]]}, {"s": 9.18, "e": 10.66, "text": "No music. No smile.", "words": [["no", 9.18], ["music", 9.39], ["no", 9.92], ["smile", 10.13]]}, {"s": 10.95, "e": 12.51, "text": "She keeps going for nearly a week.", "words": [["she", 10.95], ["keeps", 11.12], ["going", 11.41], ["for", 11.7], ["nearly", 11.87], ["a", 12.22], ["week", 12.27]]}, {"s": 13.49, "e": 14.75, "text": "Then her neighbours join in.", "words": [["then", 13.49], ["her", 13.71], ["neighbours", 13.88], ["join", 14.42], ["in", 14.64]]}, {"s": 14.92, "e": 15.97, "text": "Over thirty in days.", "words": [["over", 14.92], ["thirty", 15.18], ["in", 15.57], ["days", 15.71]]}, {"s": 16.21, "e": 19.75, "text": "By August, by one historian's count, maybe four hundred.", "words": [["by", 16.21], ["august", 16.37], ["by", 16.86], ["one", 17.02], ["historians", 17.26], ["count", 18.06], ["maybe", 18.46], ["four", 18.87], ["hundred", 19.19]]}, {"s": 20.14, "e": 21.95, "text": "Feet swollen. Bloody. Still dancing.", "words": [["feet", 20.14], ["swollen", 20.39], ["bloody", 20.83], ["still", 21.2], ["dancing", 21.51]]}, {"s": 22.07, "e": 25.04, "text": "So the city asks its doctors. Their verdict? Hot blood.", "words": [["so", 22.07], ["the", 22.21], ["city", 22.41], ["asks", 22.69], ["its", 22.97], ["doctors", 23.17], ["their", 23.66], ["verdict", 24.0], ["hot", 24.49], ["blood", 24.7]]}, {"s": 25.83, "e": 27.18, "text": "And the cure? Dance it out.", "words": [["and", 25.83], ["the", 26.03], ["cure", 26.24], ["dance", 26.5], ["it", 26.84], ["out", 26.97]]}, {"s": 27.26, "e": 31.37, "text": "So the council opens guild halls, builds a stage, and hires musicians.", "words": [["so", 27.26], ["the", 27.41], ["council", 27.63], ["opens", 28.14], ["guild", 28.51], ["halls", 28.88], ["builds", 29.24], ["a", 29.69], ["stage", 29.76], ["and", 30.13], ["hires", 30.35], ["musicians", 30.71]]}, {"s": 32.01, "e": 33.97, "text": "Even strong men to hold the dancers up.", "words": [["even", 32.01], ["strong", 32.26], ["men", 32.64], ["to", 32.83], ["hold", 32.96], ["the", 33.21], ["dancers", 33.4], ["up", 33.85]]}, {"s": 34.81, "e": 36.69, "text": "Wait... it got worse! More people joined.", "words": [["wait", 34.81], ["it", 35.06], ["got", 35.19], ["worse", 35.38], ["more", 35.69], ["people", 35.94], ["joined", 36.32]]}, {"s": 37.17, "e": 42.57, "text": "Later stories say some danced until they died, but city records never mention deaths.", "words": [["later", 37.17], ["stories", 37.55], ["say", 38.09], ["some", 38.32], ["danced", 38.63], ["until", 39.1], ["they", 39.48], ["died", 39.79], ["but", 40.1], ["city", 40.33], ["records", 40.64], ["never", 41.18], ["mention", 41.56], ["deaths", 42.11]]}, {"s": 42.74, "e": 46.42, "text": "So the council bans dancing, and sends them to a shrine, in red shoes.", "words": [["so", 42.74], ["the", 42.88], ["council", 43.08], ["bans", 43.56], ["dancing", 43.83], ["and", 44.31], ["sends", 44.51], ["them", 44.85], ["to", 45.12], ["a", 45.26], ["shrine", 45.33], ["in", 45.74], ["red", 45.87], ["shoes", 46.08]]}, {"s": 46.58, "e": 47.86, "text": "By September, it stops.", "words": [["by", 46.58], ["september", 46.72], ["it", 47.36], ["stops", 47.51]]}, {"s": 48.51, "e": 50.57, "text": "Famine? Fear? Nobody knows for sure.", "words": [["famine", 48.51], ["fear", 48.95], ["nobody", 49.25], ["knows", 49.69], ["for", 50.06], ["sure", 50.28]]}, {"s": 50.92, "e": 53.08, "text": "So who would you blame? The heat, or the band?", "words": [["so", 50.92], ["who", 51.05], ["would", 51.24], ["you", 51.56], ["blame", 51.75], ["the", 52.06], ["heat", 52.25], ["or", 52.51], ["the", 52.63], ["band", 52.82]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word) => { const x = P[i].words.find((q) => q[0] === word); if (!x) throw new Error('no word ' + word + ' in ' + i); return x[1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  // ---------- math ----------
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const win = (t, a, b) => clamp((t - a) / (b - a));
  const eio = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const eo = (x) => 1 - Math.pow(1 - clamp(x), 3);
  const lerp = (a, b, u) => a + (b - a) * u;
  const back = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const seg = (pts, step = 2.5) => {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / step));
      for (let j = 0; j < n; j++) out.push([x0 + (x1 - x0) * j / n, y0 + (y1 - y0) * j / n]);
    }
    out.push(pts[pts.length - 1]); return out;
  };
  const normals = (P2) => P2.map((p, i) => {
    const a = P2[Math.max(0, i - 1)], b = P2[Math.min(P2.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; return [-dy / d, dx / d];
  });
  let NZ = null;
  const wob = (pts, seed, amp = 1.4, freq = 0.012) => {
    const N = normals(pts); let L = 0;
    return pts.map((p, i) => {
      if (i) L += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]);
      const o = NZ.n2(L * freq + seed * 1.37, seed * 0.71) * amp + NZ.n2(L * freq * 6 + seed, seed + 3.3) * amp * 0.25;
      return [p[0] + N[i][0] * o, p[1] + N[i][1] * o];
    });
  };
  const circ = (x, y, rx, ry, a0 = 0, a1 = TAU, n = 0) => {
    n = n || Math.max(14, Math.ceil(Math.abs(a1 - a0) * Math.max(rx, ry) / 6)); const o = [];
    for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; o.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry]); }
    return o;
  };
  const cubic = (p0, p1, p2, p3, n = 40) => { const o = []; for (let i = 0; i <= n; i++) { const u = i / n, m = 1 - u; o.push([m * m * m * p0[0] + 3 * m * m * u * p1[0] + 3 * m * u * u * p2[0] + u * u * u * p3[0], m * m * m * p0[1] + 3 * m * m * u * p1[1] + 3 * m * u * u * p2[1] + u * u * u * p3[1]]); } return o; };
  const cr = (pts, closed = false, n = 10) => { // Catmull-Rom through points
    const o = [], L = pts.length, g = (i) => closed ? pts[(i + L) % L] : pts[clamp(i, 0, L - 1)];
    const last = closed ? L : L - 1;
    for (let i = 0; i < last; i++) {
      const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
      for (let j = 0; j < n; j++) { const u = j / n, u2 = u * u, u3 = u2 * u;
        o.push([0, 1].map((k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * u3))); }
    }
    o.push(closed ? pts[0] : pts[L - 1]); return o;
  };
  const head = (P2, len = 26, spread = 0.5) => {
    const a = P2[P2.length - 1], b = P2[Math.max(0, P2.length - 4)], an = Math.atan2(a[1] - b[1], a[0] - b[0]);
    return [[a[0] - Math.cos(an - spread) * len, a[1] - Math.sin(an - spread) * len], a, [a[0] - Math.cos(an + spread) * len, a[1] - Math.sin(an + spread) * len]];
  };
  const xf = (pts, cx, cy, s, ox = 0, oy = 0) => pts.map(([x, y]) => [ox + cx + (x - cx) * s, oy + cy + (y - cy) * s]);

  // ---------- stations along one long dusk-grey slate ----------
  const SX = 1180, DY = [0, -60, 50, -40, 30, -50, 40, -30, 50, 0];
  const ST = DY.map((dy, i) => [i * SX + 540, 960 + dy]);
  const O = (i) => [i * SX, DY[i]];
  // camera keys: [t, dur, station, localX, localY, zoom]; each key eases from where the last one ended
  const K = [
    [0, 0, 0, 540, 930, 1.0], [0.02, 4.8, 0, 540, 905, 1.07],
    [5.12, 0.36, 1, 540, 900, 1.0], [5.5, 3.5, 1, 560, 900, 1.06],
    [9.08, 0.22, 1, 500, 760, 1.45], [9.85, 0.2, 1, 430, 900, 1.95], [10.85, 0.4, 1, 540, 860, 1.0], [11.3, 1.4, 1, 540, 840, 1.05],
    [12.9, 0.45, 2, 540, 900, 1.25], [13.4, 1.4, 2, 540, 930, 1.18], [14.88, 0.4, 2, 540, 880, 1.0], [15.4, 0.7, 2, 540, 880, 1.03], [16.15, 0.45, 2, 540, 820, 0.97], [16.7, 2.2, 2, 540, 820, 1.03], [18.85, 0.16, 2, 540, 700, 1.2], [19.1, 0.6, 2, 540, 720, 1.16],
    [19.82, 0.3, 3, 540, 960, 1.0], [20.2, 0.5, 3, 540, 1000, 1.08], [20.8, 0.15, 3, 560, 1060, 1.32], [21.15, 0.6, 3, 540, 960, 1.04],
    [21.95, 0.32, 4, 540, 900, 1.0], [22.3, 2.0, 4, 520, 900, 1.06], [24.4, 0.25, 4, 640, 640, 1.3], [25.75, 0.4, 4, 540, 900, 1.0], [26.42, 0.15, 4, 640, 1060, 1.25], [26.6, 0.5, 4, 640, 1040, 1.18],
    [27.15, 0.3, 5, 540, 760, 1.0], [27.5, 0.6, 5, 540, 740, 1.05], [28.9, 0.5, 5, 540, 900, 1.0], [29.4, 1.2, 5, 540, 940, 1.04], [30.62, 0.18, 5, 360, 1030, 1.4], [31.4, 0.5, 5, 540, 940, 1.04], [32.55, 0.16, 5, 790, 1010, 1.5], [32.8, 1.6, 5, 780, 990, 1.42],
    [34.45, 0.32, 6, 540, 940, 1.0], [35.35, 0.12, 6, 540, 900, 1.22], [35.5, 1.2, 6, 540, 920, 1.08],
    [36.85, 0.4, 7, 540, 900, 1.0], [37.3, 2.6, 7, 330, 880, 1.2], [40.2, 0.45, 7, 760, 880, 1.2], [41.5, 1.0, 7, 760, 980, 1.35],
    [42.55, 0.32, 8, 540, 760, 1.15], [43.45, 0.15, 8, 380, 560, 1.35], [44.3, 0.4, 8, 540, 900, 1.0], [44.7, 1.0, 8, 520, 860, 1.05], [45.8, 0.18, 8, 540, 1250, 1.6], [46.5, 0.4, 8, 540, 950, 1.0], [47.0, 1.0, 8, 540, 950, 1.05],
    [48.0, 0.45, 9, 540, 905, 1.0], [48.45, 2.3, 9, 540, 905, 1.03], [51.7, 0.4, 9, 540, 930, 1.0], [52.2, 0.12, 9, 400, 1050, 1.12], [52.75, 0.14, 9, 680, 1050, 1.12], [53.1, 0.9, 9, 540, 930, 1.0],
  ];
  const PUNCH = [4.84, 9.92, 18.87, 20.83, 26.5, 30.71, 32.64, 35.38, 43.56, 45.87, 52.82]; // tiny shakes on hits
  function camAt(t) {
    let px = ST[0][0], py = ST[0][1] - 30, pz = 1, i = 0;
    for (; i < K.length; i++) {
      const [kt, kd, st, lx, ly, kz] = K[i];
      if (t < kt) break;
      const tx = st * SX + lx, ty = DY[st] + ly, u = kd > 0 ? eio((t - kt) / kd) : 1;
      px = lerp(px, tx, u); py = lerp(py, ty, u); pz = lerp(pz, kz, u);
    }
    let sh = 0; PUNCH.forEach((p) => { const d = t - p; if (d > 0 && d < 0.3) sh += (1 - d / 0.3) * 9; });
    const hx = Math.sin(t * 1.7) * 5 + Math.sin(t * 43) * sh, hy = Math.cos(t * 1.3) * 5 + Math.cos(t * 37) * sh;
    const st = clamp(Math.round((px - 540) / SX), 0, ST.length - 1);
    return [px + hx, py + hy, pz, st];
  }

  // ---------- items ----------
  let STATIC = null;
  const COL = { w: [236, 236, 228], y: [232, 205, 132], r: [214, 128, 100], b: [172, 196, 222], g: [180, 186, 176] };
  const FONTS = { title: '700 KPX "Kalam"', label: '400 KPX "Patrick Hand"', num: '700 KPX "Kalam"' };
  const fontOf = (it) => FONTS[it.font].replace('KPX', it.size.toFixed(1) + 'px');
  function builder(list, st) {
    const [ox, oy] = O(st);
    const sh = (pts) => pts.map(([x, y]) => [x + ox, y + oy]);
    return {
      line: (pts, col, wd, a, b, o = {}) => list.push({ k: 'line', pts: sh(pts), col, w: wd, a, b, e: o.e, st, inst: o.inst, amp: o.amp, prog: o.prog, al: o.al }),
      text: (s, x, y, size, font, col, a, b, o = {}) => list.push({ k: 'text', s, x: x + ox, y: y + oy, size, font, col, a, b, e: o.e, align: o.align || 'center', rot: o.rot || 0, st, inst: o.inst, al: o.al }),
      dot: (x, y, r, col, a, o = {}) => list.push({ k: 'dot', x: x + ox, y: y + oy, r, col, a, e: o.e, st }),
    };
  }
  const I = { inst: true }; // per-frame (already drawn) item

  // ---------- people (chalk line rigs, feet at x,y) ----------
  // o: ph phase, kind 'w'|'m'|'doc', col, stop 0..1 (1 = stands still), face 'flat'|'tired'|'scared'|'calm', sp speed, lean
  function person(B, x, y, s, t, o = {}) {
    const col = o.col || 'w', k = 1 - (o.stop || 0), T = t * (o.sp || 7.4) + (o.ph || 0), kind = o.kind || 'w';
    const hop = Math.abs(Math.sin(T)) * 20 * k, sway = Math.sin(T * 0.5) * 0.15 * k + (o.lean || 0);
    const breathe = Math.sin(t * 2.2 + (o.ph || 0)) * 3;
    const cs = Math.cos(sway), sn = Math.sin(sway);
    const P = (px, py) => [x + (px * cs - py * sn) * s, y - hop * s + (px * sn + py * cs) * s];
    const L = (pts, wd = 7, c = col) => B.line(pts.map(([a, b]) => P(a, b)), c, wd * Math.max(0.55, s), -1, 0, I);
    const hy = -400 + breathe * 0.3, hr = kind === 'w' ? 40 : 38;
    // head
    L(circ(0, hy, hr, hr * 1.08, 0, TAU, 22));
    // face
    const blink = (Math.floor(t * 8 + (o.ph || 0) * 3) % 29) === 0;
    const fc = o.face || 'flat';
    if (fc !== 'none') {
      [-14, 14].forEach((ex) => L(blink ? [[ex - 6, hy - 4], [ex + 6, hy - 4]] : [[ex, hy - 9], [ex, hy + 1]], 5));
      if (fc === 'flat') L([[-12, hy + 18], [12, hy + 18]], 5);
      else if (fc === 'tired') { L(circ(0, hy + 26, 12, 7, Math.PI * 1.15, Math.PI * 1.85, 8), 5); L([[-22, hy - 20], [-8, hy - 16]], 4); L([[22, hy - 20], [8, hy - 16]], 4); }
      else if (fc === 'scared') { L(circ(0, hy + 20, 9, 11, 0, TAU, 10), 5); L([[-22, hy - 16], [-8, hy - 22]], 4); L([[22, hy - 16], [8, hy - 22]], 4); }
      else L(circ(0, hy + 12, 12, 8, 0.3, Math.PI - 0.3, 8), 5);
    }
    const sw = Math.sin(T) * k;
    if (kind === 'w') {
      L(circ(0, hy - 4, hr + 10, hr + 12, Math.PI * 0.95, Math.PI * 2.05, 18), 7); // coif
      L([[-hr - 8, hy + 2], [-hr - 18 - sw * 6, hy + 60], [-hr - 4, hy + 70]], 6);
      L([[-30, -352], [-38, -248]]); L([[30, -352], [38, -248]]); L([[-40, -246], [40, -246]], 6); // bodice
      const hs = sw * 34, hemY = -42;
      L(cr([[-40, -246], [-80 + hs * 0.4, -150], [-112 + hs, hemY]], false, 6));
      L(cr([[40, -246], [82 + hs * 0.4, -150], [112 + hs, hemY]], false, 6));
      L(cr([[-112 + hs, hemY], [-40 + hs, hemY + 14], [40 + hs, hemY + 10], [112 + hs, hemY]], false, 6));
      L(cr([[-6, -230], [-14 + hs * 0.5, -140], [-26 + hs, hemY + 10]], false, 5), 4); L(cr([[14, -230], [30 + hs * 0.5, -140], [48 + hs, hemY + 8]], false, 5), 4);
      L([[-42, -238], [42, -238]], 4, 'g'); // apron string
    } else if (kind === 'm') {
      L(circ(4, hy - hr + 6, hr + 14, 14, Math.PI, TAU, 14), 7); L([[-hr - 10, hy - hr + 6], [hr + 18, hy - hr + 6]], 6); // flat cap
      L([[-34, -355], [-58, -190]]); L([[34, -355], [58, -190]]); L(cr([[-58, -190], [0, -182], [58, -190]], false, 6)); L([[-46, -262], [46, -262]], 5, 'g');
    } else { // doctor: long robe and tall hat
      L([[-hr + 2, hy - hr + 4], [-hr + 8, hy - hr - 64], [hr - 8, hy - hr - 64], [hr - 2, hy - hr + 4]], 7); L([[-hr - 6, hy - hr + 4], [hr + 6, hy - hr + 4]], 7);
      L([[-36, -355], [-92, 0]]); L([[36, -355], [92, 0]]); L([[-92, 0], [92, 0]]); L([[0, -340], [0, -10]], 4, 'g');
      L(cr([[-20, hy + 30], [0, hy + 74], [20, hy + 30]], false, 6), 5); // beard
    }
    // legs (not for doctor)
    if (kind !== 'doc') {
      const hipY = kind === 'w' ? -42 : -190, lift = (q) => Math.max(0, q) * 46 * k;
      [[-1, sw], [1, -sw]].forEach(([sd, q]) => {
        const fx = sd * (kind === 'w' ? 30 : 30) + q * 10, fy = -lift(q);
        const kx = sd * 24 + q * 26, ky = (hipY + fy) / 2 - lift(q) * 0.5;
        L(kind === 'w' ? [[sd * 22, hipY + 8], [fx, fy]] : [[sd * 18, hipY], [kx, ky], [fx, fy]], 7);
        L(circ(fx + sd * 10, fy - 4, 18, 8, 0, TAU, 10), 6, o.shoes || col);
      });
    }
    // arms
    const arm = (sd) => {
      const sx = sd * 34, sy = -350;
      const up = o.armsDown ? 0.15 : 1;
      const a0 = (Math.PI / 2 - sd * (Math.PI / 2 + 0.9 * up)) + sd * Math.sin(T + sd) * 0.55 * k * up + (1 - k) * sd * 0.9 * up;
      const ex = sx + Math.cos(a0) * 72, ey = sy + Math.sin(a0) * 72, a1 = a0 - sd * (0.7 + 0.4 * Math.sin(T * 1.3)) * up;
      const hx = ex + Math.cos(a1) * 64, hy2 = ey + Math.sin(a1) * 64;
      L([[sx, sy], [ex, ey], [hx, hy2]], 7);
      return [hx, hy2];
    };
    if (!o.noArms) { arm(-1); arm(1); }
    return { P, hop };
  }

  // musicians, simple props
  function fiddle(B, x, y, s, a, b, rot = -0.5, o = {}) {
    const R = (px, py) => [x + (px * Math.cos(rot) - py * Math.sin(rot)) * s, y + (px * Math.sin(rot) + py * Math.cos(rot)) * s];
    const L = (pts, wd, c = o.col || 'y') => B.line(pts.map(([p, q]) => R(p, q)), c, wd, a, b, o);
    L(cr([[0, -60], [30, -54], [26, -20], [40, 20], [34, 58], [0, 66], [-34, 58], [-40, 20], [-26, -20], [-30, -54]], true, 6), 7);
    L([[0, -60], [0, -150]], 7); L(circ(0, -160, 9, 12, 0, TAU, 10), 5); L([[-8, -30], [-8, 50]], 3); L([[8, -30], [8, 50]], 3);
    L(circ(-14, 4, 5, 12, 0, TAU, 8), 4); L(circ(14, 4, 5, 12, 0, TAU, 8), 4);
  }
  function drum(B, x, y, s, a, b, o = {}) {
    const L = (pts, wd) => B.line(pts.map(([p, q]) => [x + p * s, y + q * s]), o.col || 'b', wd, a, b, o);
    L(circ(0, -60, 70, 22, 0, TAU, 24), 7); L([[-70, -60], [-70, 40]], 7); L([[70, -60], [70, 40]], 7); L(circ(0, 40, 70, 22, 0, Math.PI, 16), 7);
    L([[-70, -50], [-35, 40], [0, -45], [35, 40], [70, -50]], 4);
  }
  function note(B, x, y, s, col, o = {}) {
    B.line(circ(x, y, 16 * s, 12 * s, 0, TAU, 10), col, 7, -1, 0, o); B.line([[x + 15 * s, y], [x + 15 * s, y - 70 * s], [x + 40 * s, y - 50 * s]], col, 6, -1, 0, o);
  }
  function house(B, x, y, w, h, a, b, seed) { // half-timbered house, base at y
    const L = (pts, wd = 7, c = 'w') => B.line(pts, c, wd, a, b);
    const roof = h * 0.55, r = H.rng(seed);
    L([[x, y], [x, y - h], [x + w, y - h], [x + w, y]]); L([[x - 18, y - h], [x + w / 2, y - h - roof], [x + w + 18, y - h]]);
    L([[x, y - h * 0.5], [x + w, y - h * 0.5]], 5, 'g');
    for (let c = 0; c < 2; c++) { const cx = x + w * (0.12 + c * 0.5), cw = w * 0.36; L([[cx, y - h], [cx + cw, y - h * 0.5]], 4, 'g'); L([[cx + cw, y - h], [cx, y - h * 0.5]], 4, 'g'); }
    L([[x + w * 0.38, y], [x + w * 0.38, y - h * 0.34], [x + w * 0.62, y - h * 0.34], [x + w * 0.62, y]], 6, 'y');
    const wx = x + w * 0.5 - 20, wy = y - h - roof * 0.45; if (r() > 0.2) L([[wx, wy], [wx, wy - 36], [wx + 40, wy - 36], [wx + 40, wy], [wx, wy]], 5, 'y');
  }
  function spire(B, x, y, a, b) { // a single-spired cathedral tower
    const L = (pts, wd = 7, c = 'w') => B.line(pts, c, wd, a, b);
    L([[x - 70, y], [x - 70, y - 380], [x + 70, y - 380], [x + 70, y]]); L([[x - 50, y - 380], [x - 40, y - 520], [x + 40, y - 520], [x + 50, y - 380]]);
    L([[x - 40, y - 520], [x, y - 760], [x + 40, y - 520]]); L(circ(x, y - 250, 40, 40, 0, TAU, 20), 5, 'y');
    L([[x - 30, y], [x - 30, y - 110], [x, y - 150], [x + 30, y - 110], [x + 30, y]], 5, 'g');
    for (let k = 1; k < 5; k++) L([[x - 40 + k * 2, y - 520 - k * 48], [x + 40 - k * 2, y - 520 - k * 48]].map(([p, q], j) => [x + (p - x) * (1 - k * 0.2), q]), 4, 'g');
  }
  function sun(B, x, y, r, t, a, b) {
    B.line(circ(x, y, r, r, 0, TAU, 24), 'y', 8, a, b);
    for (let i = 0; i < 10; i++) { const an = i / 10 * TAU + t * 0.5, r1 = r + 18, r2 = r + 50 + Math.sin(t * 4 + i) * 8; B.line([[x + Math.cos(an) * r1, y + Math.sin(an) * r1], [x + Math.cos(an) * r2, y + Math.sin(an) * r2]], 'y', 7, a, b, I); }
  }
  function wheat(B, x, y, s, a, b) {
    for (let k = -1; k <= 1; k++) {
      const top = [x + k * 40 * s, y - 230 * s];
      B.line([[x + k * 10 * s, y], top], 'y', 7, a, b);
      for (let j = 0; j < 5; j++) { const yy = top[1] + j * 24 * s; B.line(circ(top[0] - 12 * s, yy, 10 * s, 15 * s, 0, TAU, 8), 'y', 5, a, b); B.line(circ(top[0] + 12 * s, yy, 10 * s, 15 * s, 0, TAU, 8), 'y', 5, a, b); }
    }
    B.line([[x - 40 * s, y - 70 * s], [x + 40 * s, y - 70 * s]], 'w', 6, a, b);
  }
  function shoe(B, x, y, s, col, a, b, flip = 1) { // a pointed 16th-century slipper, side view
    const T = (pts) => pts.map(([p, q]) => [x + p * s * flip, y + q * s]);
    B.line(T(cr([[-80, 0], [-86, -40], [-60, -62], [-30, -58], [10, -44], [60, -26], [110, -6], [118, 2], [-80, 4]], true, 6)), col, 9, a, b);
    B.line(T(cr([[-58, -60], [-20, -70], [12, -50]], false, 6)), col, 6, a, b); B.line(T([[-86, 6], [112, 6]]), col, 6, a, b);
  }
  function scroll(B, x, y, w, h, a, b, seed, o = {}) {
    const L = (pts, wd = 7, c = 'w') => B.line(pts, c, wd, a, b);
    L([[x, y], [x + w, y]]); L([[x, y + h], [x + w, y + h]]); L([[x, y], [x, y + h]]); L([[x + w, y], [x + w, y + h]]);
    L(circ(x, y, 22, 22, Math.PI * 0.5, Math.PI * 2.0, 14), 6); L(circ(x + w, y + h, 22, 22, -Math.PI * 0.5, Math.PI * 1.0, 14), 6);
    const r = H.rng(seed);
    for (let i = 0; i < (o.lines || 8); i++) {
      const yy = y + 70 + i * (h - 120) / ((o.lines || 8) - 1); if (o.gap && i >= o.gap[0] && i <= o.gap[1]) continue;
      const pts = []; let xx = x + 40; const end = x + w - 40 - r.range(0, 120);
      while (xx < end) { pts.push([xx, yy + r.range(-6, 6)]); xx += 22; } if (pts.length > 1) B.line(pts, 'g', 4, a + i * 0.05, b + i * 0.05);
    }
  }

  // ---------- static board (things that, once drawn, stay) ----------
  function buildStatic() {
    const L = [];
    // S0 hook: finished at t=0 (the dancer is dynamic); hook text full size, gone by 1.5 s
    { const B = builder(L, 0);
      B.text('A WHOLE CITY', 540, 300, 130, 'title', 'w', -1, 0, { e: 1.45, rot: -0.03 });
      B.text('DANCED', 540, 450, 150, 'title', 'y', -1, 0, { e: 1.5, rot: -0.03 });
      B.line([[230, 482], [850, 470]], 'r', 8, -1, 0, { e: 1.55 });
      B.text('1518', 150, 700, 92, 'num', 'y', -1, 0, { rot: -0.08 });
      B.line([[120, 1460], [960, 1460]], 'g', 6, -1, 0); // street line
      fiddle(B, 900, 1260, 1.15, w(0, 'band') - 0.15, w(0, 'band') + 0.15, -0.45);
      drum(B, 175, 1360, 0.9, w(0, 'band') - 0.05, w(0, 'band') + 0.25);
    }
    // S1 Strasbourg, July
    { const B = builder(L, 1);
      house(B, 20, 1250, 210, 320, -1, 0, 3); spire(B, 820, 1250, -1, 0);
      B.line([[0, 1250], [1080, 1250]], 'g', 6, -1, 0); B.line([[0, 1440], [1080, 1440]], 'g', 6, -1, 0);
      B.text('JULY 1518', 540, 300, 104, 'title', 'w', w(1, 'july') - 0.1, w(1, 'july') + 0.35);
      B.text('STRASBOURG', 540, 410, 72, 'label', 'y', w(1, 'strasbourg') - 0.1, w(1, 'strasbourg') + 0.45);
      // no music: crossed-out note
      note(B, 520, 720, 1.6, 'b', { e: w(3, 'she') });
      B.line([[460, 620], [600, 760]], 'r', 9, w(2, 'music') - 0.05, w(2, 'music') + 0.15, { e: w(3, 'she') }); B.line([[600, 620], [460, 760]], 'r', 9, w(2, 'music') + 0.1, w(2, 'music') + 0.25, { e: w(3, 'she') });
      // a week: seven days, sun or moon
      for (let d = 0; d < 7; d++) { const x = 180 + d * 120, a = w(3, 'nearly') - 0.3 + d * 0.13;
        if (d % 2 === 0) B.line(circ(x, 560, 28, 28, 0, TAU, 14), 'y', 6, a, a + 0.12); else B.line(circ(x, 560, 28, 28, 0.9, TAU - 0.9, 12), 'b', 6, a, a + 0.12);
      }
      B.text('7 DAYS', 540, 700, 80, 'num', 'y', w(3, 'week') - 0.1, w(3, 'week') + 0.25);
    }
    // S2 the crowd grows
    { const B = builder(L, 2);
      B.line([[0, 1440], [1080, 1440]], 'g', 6, -1, 0);
      B.text('30+', 300, 430, 170, 'num', 'y', w(5, 'thirty') - 0.1, w(5, 'thirty') + 0.2, { e: w(6, 'august') - 0.1 });
      B.text('in days', 600, 420, 70, 'label', 'w', w(5, 'days') - 0.1, w(5, 'days') + 0.25, { e: w(6, 'august') - 0.1 });
      B.text('AUGUST', 540, 300, 96, 'title', 'w', w(6, 'august') - 0.05, w(6, 'august') + 0.35);
      B.text('400?', 540, 500, 200, 'num', 'y', w(6, 'four') - 0.12, w(6, 'hundred') + 0.15);
      B.text("one historian's count", 540, 590, 56, 'label', 'b', w(6, 'historians') - 0.1, w(6, 'count') + 0.2);
    }
    // S3 feet close-up labels
    { const B = builder(L, 3);
      B.text('swollen', 300, 330, 92, 'label', 'w', w(7, 'swollen') - 0.1, w(7, 'swollen') + 0.3, { rot: -0.06 });
      B.text('still dancing', 760, 300, 84, 'label', 'y', w(7, 'still') - 0.1, w(7, 'dancing') + 0.3, { rot: 0.04 });
    }
    // S4 the doctors
    { const B = builder(L, 4);
      B.text('THE DOCTORS', 540, 290, 96, 'title', 'w', -1, 0);
      B.text('HOT BLOOD', 680, 540, 112, 'title', 'r', w(8, 'hot') - 0.12, w(8, 'blood') + 0.25, { rot: -0.04 });
      for (let i = 0; i < 4; i++) { const x0 = 500 + i * 110; B.line(Array.from({ length: 9 }, (_, j) => [x0 + Math.sin(j * 1.2) * 10, 720 - j * 14]), 'r', 6, w(8, 'blood') + i * 0.08, w(8, 'blood') + 0.2 + i * 0.08); }
      B.text('CURE?', 760, 830, 96, 'title', 'w', w(9, 'cure') - 0.1, w(9, 'cure') + 0.2);
      B.text('DANCE', 700, 1010, 124, 'title', 'y', w(9, 'dance') - 0.1, w(9, 'dance') + 0.2, { rot: -0.03 }); B.text('IT OUT!', 710, 1130, 124, 'title', 'y', w(9, 'it') - 0.08, w(9, 'out') + 0.15, { rot: -0.03 });
      B.line(circ(705, 1045, 270, 150, -2.6, -2.6 + TAU * 1.05, 40), 'r', 8, w(9, 'out') + 0.1, w(9, 'out') + 0.45);
    }
    // S5 guild hall, stage, band, strong men
    { const B = builder(L, 5);
      const gl = (pts, wd = 7, c = 'w', a = -1, b = 0) => B.line(pts, c, wd, a, b);
      gl([[120, 860], [120, 420], [540, 220], [960, 420], [960, 860]]); gl([[120, 420], [960, 420]], 6, 'g');
      for (let i = 0; i < 4; i++) gl([[210 + i * 200, 470], [210 + i * 200, 560], [290 + i * 200, 560], [290 + i * 200, 470], [210 + i * 200, 470]], 5, 'y');
      gl(circ(540, 340, 46, 46, 0, TAU, 20), 6, 'y');
      B.text('GUILD HALL', 540, 660, 70, 'label', 'w', w(10, 'guild') - 0.1, w(10, 'halls') + 0.2);
      // stage planks
      const s0 = w(10, 'stage') - 0.15;
      gl([[60, 1160], [1020, 1160], [1020, 1215], [60, 1215], [60, 1160]], 8, 'y', s0, s0 + 0.3);
      for (let i = 1; i < 8; i++) gl([[60 + i * 120, 1160], [60 + i * 120, 1215]], 4, 'g', s0 + 0.2, s0 + 0.35);
      [100, 540, 980].forEach((x, i) => gl([[x, 1215], [x, 1420]], 7, 'y', s0 + 0.2 + i * 0.05, s0 + 0.35 + i * 0.05));
      B.line([[0, 1440], [1080, 1440]], 'g', 6, -1, 0);
    }
    // S6 worse
    { const B = builder(L, 6);
      B.line([[0, 1440], [1080, 1440]], 'g', 6, -1, 0);
      const a = w(12, 'worse') - 0.1; B.line([[900, 860], [900, 360]], 'r', 12, a, a + 0.25); B.line([[820, 450], [900, 350], [980, 450]], 'r', 12, a + 0.2, a + 0.32);
      B.text('MORE', 540, 300, 140, 'title', 'y', w(12, 'more') - 0.08, w(12, 'more') + 0.2); B.text('?!', 540, 620, 260, 'title', 'r', w(12, 'wait') - 0.08, w(12, 'wait') + 0.12, { e: w(12, 'more') - 0.15 });
    }
    // S7 the records (quiet)
    { const B = builder(L, 7);
      // left: a later book with a question mark
      const a1 = w(13, 'stories') - 0.25;
      B.line(cr([[90, 600], [185, 570], [280, 610], [375, 570], [470, 600]], false, 8), 'w', 8, -1, 0); B.line([[90, 600], [90, 1100]], 'w', 8, -1, 0); B.line([[470, 600], [470, 1100]], 'w', 8, -1, 0); B.line(cr([[90, 1100], [185, 1070], [280, 1110], [375, 1070], [470, 1100]], false, 8), 'w', 8, -1, 0); B.line([[280, 610], [280, 1110]], 'g', 5, -1, 0); for (let i = 0; i < 6; i++) { B.line([[120, 680 + i * 60], [250, 680 + i * 60]], 'g', 4, -1, 0); B.line([[310, 680 + i * 60], [440, 680 + i * 60]], 'g', 4, -1, 0); }
      B.text('LATER', 280, 480, 76, 'title', 'w', -1, 0); B.text('STORIES', 280, 1200, 70, 'label', 'w', a1, a1 + 0.3);
      B.text('?', 280, 920, 230, 'title', 'y', w(13, 'some') - 0.1, w(13, 'danced') + 0.1);
      // right: the city's own record
      scroll(B, 590, 560, 400, 560, -1, 0, 7, { lines: 9, gap: [5, 6] });
      B.text('CITY', 790, 470, 76, 'title', 'w', -1, 0); B.text('RECORDS', 790, 1220, 70, 'label', 'w', w(13, 'records') - 0.1, w(13, 'records') + 0.3);
      B.line(circ(790, 912, 170, 52, -2.6, -2.6 + TAU * 1.04, 30), 'r', 7, w(13, 'mention') - 0.1, w(13, 'deaths') + 0.2);
      B.text('no deaths listed', 790, 1010, 46, 'label', 'b', w(13, 'deaths') - 0.05, w(13, 'deaths') + 0.3);
    }
    // S8 ban, the road to the shrine, red shoes, September
    { const B = builder(L, 8);
      const a = w(14, 'bans') - 0.1; B.line(circ(250, 420, 120, 120, 0, TAU, 28), 'r', 10, a, a + 0.2); B.line([[165, 505], [335, 335]], 'r', 10, a + 0.15, a + 0.25);
      B.text('BANNED', 250, 620, 70, 'title', 'r', a + 0.1, a + 0.35);
      // mountain + chapel
      const m0 = w(14, 'sends') - 0.2;
      B.line(cr([[420, 1060], [560, 820], [650, 700], [760, 600], [880, 760], [1060, 1060]], false, 10), 'w', 8, -1, 0);
      B.line([[720, 600], [720, 520], [800, 520], [800, 600]], 'w', 6, -1, 0); B.line([[710, 520], [760, 470], [810, 520]], 'w', 6, -1, 0); B.line([[760, 470], [760, 420]], 'y', 6, -1, 0); B.line([[740, 440], [780, 440]], 'y', 6, -1, 0);
      B.line(cr([[480, 1050], [640, 990], [560, 920], [700, 860], [640, 780], [740, 690], [760, 610]], false, 10), 'y', 5, m0, m0 + 0.5);
      B.text('SHRINE', 900, 450, 66, 'label', 'y', w(14, 'shrine') - 0.1, w(14, 'shrine') + 0.25);
      shoe(B, 380, 1330, 1.15, 'r', w(14, 'red') - 0.15, w(14, 'shoes') + 0.05, 1); shoe(B, 700, 1340, 1.15, 'r', w(14, 'red') - 0.05, w(14, 'shoes') + 0.15, -1);
      // September calendar
      const c0 = w(15, 'september') - 0.1;
      B.line([[820, 1100], [1010, 1100], [1010, 1270], [820, 1270], [820, 1100]], 'w', 6, c0, c0 + 0.25); B.text('SEPT', 915, 1205, 64, 'title', 'y', c0 + 0.05, c0 + 0.3);
      B.line([[0, 1440], [1080, 1440]], 'g', 6, -1, 0);
    }
    // S9 the question (loops into the hook framing)
    { const B = builder(L, 9);
      B.line([[120, 1460], [960, 1460]], 'g', 6, -1, 0);
      wheat(B, 200, 700, 1.0, w(16, 'famine') - 0.15, w(16, 'famine') + 0.2);
      B.text('famine?', 200, 760, 64, 'label', 'y', w(16, 'famine') - 0.1, w(16, 'famine') + 0.25);
      B.text('fear?', 880, 760, 64, 'label', 'b', w(16, 'fear') - 0.1, w(16, 'fear') + 0.2);
      B.text('?', 540, 330, 200, 'title', 'w', w(16, 'nobody') - 0.1, w(16, 'nobody') + 0.15);
      B.text('THE HEAT', 230, 1040, 66, 'title', 'y', w(17, 'heat') - 0.1, w(17, 'heat') + 0.25);
      
      B.text('THE BAND', 860, 1040, 66, 'title', 'y', w(17, 'band') - 0.12, w(17, 'band') + 0.15);
      fiddle(B, 870, 1260, 1.0, w(17, 'band') - 0.12, w(17, 'band') + 0.12, -0.45);
    }
    return L;
  }

  // ---------- per-frame content ----------
  function dynamic(t, L) {
    // S0 + S9: the dancer, big and centered (S9 repeats the hook framing for the loop)
    for (const st of [0, 9]) { const B = builder(L, st); person(B, 540, 1450, 2.0, t, { ph: 0.4, face: 'flat' });
      // motion marks beside her
      const r = H.rng(5 + st); for (let i = 0; i < 4; i++) { const sd = i % 2 ? 1 : -1, yy = 900 + i * 90, ph2 = (t * 2 + i * 0.3) % 1;
        B.line([[540 + sd * (300 + ph2 * 40), yy], [540 + sd * (350 + ph2 * 40), yy - 20]], 'g', 6, -1, 0, { ...I, al: 1 - ph2 }); }
      if (st === 0 && t > w(0, 'band') + 0.15) { for (let i = 0; i < 3; i++) { const ph2 = (t * 0.6 + i / 3) % 1; note(B, 860 + Math.sin(t * 2 + i) * 30 - (st === 9 ? 0 : 0), 1000 - ph2 * 320, 0.8, 'b', { ...I, al: Math.sin(ph2 * Math.PI) }); } }
    }
    // S9 sun on heat, scared face on fear
    { const B = builder(L, 9);
      if (t > w(17, 'heat') - 0.12) sun(B, 210, 1250, 70 * back(win(t, w(17, 'heat') - 0.12, w(17, 'heat') + 0.2)), t, -1, 0);
      if (t > w(16, 'fear') - 0.12) { const u = back(win(t, w(16, 'fear') - 0.12, w(16, 'fear') + 0.15)); const fx = 880, fy = 600;
        B.line(circ(fx, fy, 62 * u, 68 * u, 0, TAU, 20), 'b', 7, -1, 0, I); if (u > 0.5) { B.line(circ(fx, fy + 24, 12, 16, 0, TAU, 10), 'b', 6, -1, 0, I); B.line([[fx - 30, fy - 18], [fx - 10, fy - 26]], 'b', 5, -1, 0, I); B.line([[fx + 30, fy - 18], [fx + 10, fy - 26]], 'b', 5, -1, 0, I); B.line([[fx - 20, fy - 8], [fx - 20, fy + 2]], 'b', 6, -1, 0, I); B.line([[fx + 20, fy - 8], [fx + 20, fy + 2]], 'b', 6, -1, 0, I); } }
    }
    // S1 the woman in the street
    { const B = builder(L, 1); const startD = w(1, 'starts') - 0.1;
      const walk = clamp(win(t, w(1, 'steps') - 0.1, w(1, 'street') + 0.2)), x = lerp(150, 430, eio(walk));
      person(B, x, 1440, 1.22, t, { ph: 1.1, face: 'flat', stop: t < startD ? 0.85 : 0, sp: t < startD ? 3 : 7.4, armsDown: t < startD });
    }
    // S2 neighbours join, then the crowd
    { const B = builder(L, 2);
      person(B, 540, 1440, 1.05, t, { ph: 1.1, face: 'tired' });
      const J = [[260, 'm', 0.95], [820, 'w', 0.98], [130, 'w', 0.9], [960, 'm', 0.92]];
      J.forEach(([x, kind, s], i) => { const a = w(4, 'neighbours') + i * 0.18, u = eio(win(t, a, a + 0.35)); if (u <= 0) return;
        const xs = x < 540 ? -200 : 1280; person(B, lerp(xs, x, u), 1440, s, t, { ph: i * 1.7, kind, face: i % 2 ? 'flat' : 'tired', shoes: 'g' }); });
      // crowd of small dancers behind (rows), growing on 'thirty' then 'august'
      const R = H.rng(31); let n = 0;
      for (let row = 0; row < 4; row++) for (let c = 0; c < 9; c++) {
        const idx = row * 9 + c, a = idx < 8 ? w(5, 'thirty') - 0.1 + idx * 0.05 : w(6, 'august') + (idx - 8) * 0.07;
        if (t < a) continue; const u = eo(win(t, a, a + 0.25));
        const x = 70 + c * 117 + (row % 2) * 55 + R.range(-15, 15), y = 1080 - row * 70, s = (0.42 - row * 0.05) * (0.6 + 0.4 * u);
        person(B, x, y, s, t, { ph: idx * 0.9, kind: idx % 3 ? 'w' : 'm', face: 'none', col: row > 1 ? 'g' : 'w', noArms: row > 2 }); n++;
      }
    }
    // S3 feet close-up: two dancers' hems and feet, swollen, worn shoes
    { const B = builder(L, 3);
      [[300, 0], [780, 1.5]].forEach(([cx, ph], j) => {
        const T = t * 7.4 + ph, hs = Math.sin(T) * 46, top = 860;
        const hem = []; for (let i = 0; i <= 12; i++) { const u = i / 12; hem.push([cx - 240 + 480 * u + hs, top + Math.sin(u * Math.PI * 4 + T) * 14 + Math.sin(u * Math.PI) * 26]); }
        B.line(cr(hem, false, 4), 'w', 10, -1, 0, I);
        for (let f = 0; f < 5; f++) { const u = (f + 0.5) / 5, x0 = cx - 240 + 480 * u + hs; B.line([[x0 - 20 * (u - 0.5) - hs * 0.4, top - 300], [x0, top + 16]], 'w', 6, -1, 0, { ...I, al: 0.8 }); }
        const sw = 1 + 0.25 * win(t, w(7, 'swollen') - 0.1, w(7, 'swollen') + 0.3);
        [-1, 1].forEach((sd) => { const q = Math.sin(T) * sd, lift = Math.max(0, q) * 150, fx = cx + sd * 90 + q * 22, fy = 1320 - lift;
          [-1, 1].forEach((e2) => B.line(cr([[cx + sd * 90 + e2 * 28 + hs * 0.8, top + 30], [cx + sd * 92 + e2 * 34 * sw + q * 14, (top + fy) / 2 - 20], [fx + e2 * 32 * sw, fy - 96]], false, 8), 'w', 10, -1, 0, I));
          B.line(cr([[fx - 32 * sw * sd, fy - 98], [fx - 70 * sw * sd, fy - 60], [fx - 74 * sw * sd, fy - 4], [fx + 60 * sd, fy + 6], [fx + 150 * sw * sd, fy - 4], [fx + 120 * sw * sd, fy - 44], [fx + 36 * sw * sd, fy - 76], [fx + 32 * sw * sd, fy - 98]], false, 8), 'w', 11, -1, 0, I);
          if (t > w(7, 'bloody') - 0.1) B.line(cr([[fx - 50 * sd, fy - 34], [fx + 30 * sd, fy - 18], [fx + 110 * sd, fy - 22]], false, 8), 'r', 13, -1, 0, { ...I, al: win(t, w(7, 'bloody') - 0.1, w(7, 'bloody') + 0.2) * 0.8 });
          if (t > w(7, 'swollen')) { const ph2 = (t * 3 + sd) % 1; B.line([[fx + 150 * sd, fy - 120 - ph2 * 30], [fx + 180 * sd, fy - 150 - ph2 * 30]], 'b', 5, -1, 0, { ...I, al: 1 - ph2 }); }
        }); });
      B.line([[0, 1340], [1080, 1340]], 'g', 7, -1, 0, I);
    }
    // S4 the doctor points; the woman keeps dancing at the right
    { const B = builder(L, 4);
      const pt = win(t, w(9, 'dance') - 0.2, w(9, 'dance') + 0.1);
      const d = person(B, 230, 1440, 1.8, t, { kind: 'doc', stop: 1, face: pt > 0 ? 'calm' : 'flat', noArms: true });
      // arms: one pointing at the words, one holding a flask
      const sh = d.P(34, -350), el = d.P(34 + 70, -350 - 30 * pt - 10), hd = d.P(34 + 130, -350 - 80 * pt + 10);
      B.line([sh, el, hd], 'w', 11, -1, 0, I); B.line([hd, [hd[0] + 26, hd[1] - 10 - 10 * pt]], 'w', 7, -1, 0, I);
      const sh2 = d.P(-34, -350), hd2 = d.P(-80, -230); B.line([sh2, d.P(-70, -300), hd2], 'w', 11, -1, 0, I);
      B.line(circ(hd2[0] - 10, hd2[1] + 22, 24, 30, 0, TAU, 14), 'b', 6, -1, 0, I); B.line([[hd2[0] - 10, hd2[1] - 8], [hd2[0] - 10, hd2[1] - 30]], 'b', 6, -1, 0, I);
      person(B, 930, 1440, 0.5, t, { ph: 2.0, face: 'tired' });
    }
    // S5 musicians on stage, two strong men holding up a dancer
    { const B = builder(L, 5);
      const m0 = w(10, 'musicians') - 0.12;
      [[180, 'fid'], [330, 'drum'], [470, 'pipe']].forEach(([x, ins], i) => { const u = back(win(t, m0 + i * 0.12, m0 + i * 0.12 + 0.3)); if (u <= 0) return;
        const p = person(B, x, 1160, 0.62 * u, t, { kind: 'm', stop: 0.75, ph: i * 2, face: 'calm', noArms: true });
        const s = 0.62 * u, bob = Math.sin(t * 9 + i) * 6;
        if (ins === 'fid') { fiddle(B, x + 30 * s, 1160 - 330 * s, 0.55 * u, -1, 0, -1.2, I); B.line([p.P(30, -350), p.P(70, -330)], 'w', 6, -1, 0, I); const bx = x + 40 * s + Math.sin(t * 10) * 40 * s; B.line([[bx - 70 * s, 1160 - 260 * s], [bx + 70 * s, 1160 - 330 * s]], 'y', 5, -1, 0, I); B.line([p.P(-30, -350), [bx, 1160 - 296 * s]], 'w', 6, -1, 0, I); }
        if (ins === 'drum') { drum(B, x, 1160 - 160 * s, 0.6 * u, -1, 0, I); [-1, 1].forEach((sd) => { const hit = Math.abs(Math.sin(t * 6 + sd)); B.line([p.P(sd * 30, -350), [x + sd * 40 * s, 1160 - (260 + 60 * hit) * s]], 'w', 6, -1, 0, I); }); }
        if (ins === 'pipe') { B.line([p.P(0, -380), p.P(10, -250 + bob)], 'y', 8, -1, 0, I); B.line([p.P(-30, -350), p.P(4, -320)], 'w', 6, -1, 0, I); B.line([p.P(30, -350), p.P(8, -290)], 'w', 6, -1, 0, I); }
      });
      if (t > m0 + 0.3) for (let i = 0; i < 5; i++) { const ph2 = (t * 0.7 + i / 5) % 1; note(B, 160 + i * 80 + Math.sin(t * 2 + i) * 20, 980 - ph2 * 300, 0.6, i % 2 ? 'b' : 'y', { ...I, al: Math.sin(ph2 * Math.PI) }); }
      // dancers on the stage floor before the strong men arrive
      const sm = w(11, 'strong') - 0.15, su = eio(win(t, sm, sm + 0.35));
      const dancerX = 790, sag = 0.4 * su;
      person(B, dancerX, 1160, 0.66, t, { ph: 0.6, face: su > 0 ? 'tired' : 'flat', stop: sag, lean: Math.sin(t * 3) * 0.05 * su });
      if (su > 0) [-1, 1].forEach((sd) => { const x = lerp(dancerX + sd * 600, dancerX + sd * 115, su);
        const p = person(B, x, 1160, 0.74, t, { kind: 'm', stop: 1, ph: sd, face: 'calm', noArms: true });
        if (su > 0.8) B.line([p.P(-sd * 34, -350), p.P(-sd * 90, -330), [dancerX + sd * 30, 1160 - 330 * 0.66]], 'w', 8, -1, 0, I); else B.line([p.P(-sd * 34, -350), p.P(-sd * 50, -250), p.P(-sd * 50, -180)], 'w', 8, -1, 0, I);
        B.line([p.P(sd * 40, -350), p.P(sd * 60, -260), p.P(sd * 50, -190)], 'w', 8, -1, 0, I);
        B.line([p.P(-40, -370), p.P(-58, -330)], 'g', 6, -1, 0, I); });
      if (t < sm) person(B, 640, 1160, 0.6, t, { ph: 2.5, kind: 'w', face: 'tired' });
    }
    // S6 it got worse: the crowd keeps arriving
    { const B = builder(L, 6); const R = H.rng(66);
      for (let i = 0; i < 30; i++) { const row = Math.floor(i / 6), c = i % 6, a = i < 12 ? -1 : w(12, 'more') + (i - 12) * 0.05;
        if (a > 0 && t < a) continue; const u = a < 0 ? 1 : back(win(t, a, a + 0.22));
        const x = 110 + c * 150 + (row % 2) * 70 + R.range(-12, 12), y = 1440 - row * 125, s = (0.85 - row * 0.12) * u;
        if (x > 800 && y < 1250) continue;
        person(B, x, y, s, t, { ph: i * 1.3, kind: i % 3 ? 'w' : 'm', face: row < 3 ? (i % 2 ? 'tired' : 'flat') : 'none', col: row > 2 ? 'g' : 'w' }); }
    }
    // S8 small figures walk up the road to the shrine; one dancer in front slows to a stop
    { const B = builder(L, 8);
      const path = cr([[480, 1050], [640, 990], [560, 920], [700, 860], [640, 780], [740, 690], [760, 610]], false, 10);
      const g0 = w(14, 'sends');
      if (t > g0) for (let i = 0; i < 5; i++) { const u = clamp((t - g0) * 0.12 - i * 0.07); if (u <= 0) continue; const p = path[Math.min(path.length - 1, Math.floor(u * (path.length - 1)))];
        person(B, p[0], p[1], 0.17, t, { stop: 0.8, sp: 4, ph: i, face: 'none', noArms: true, col: 'w' }); }
      const stp = win(t, w(15, 'stops') - 0.3, w(15, 'stops') + 0.3);
      person(B, 180, 1440, 0.62, t, { ph: 3.1, face: stp > 0.5 ? 'calm' : 'tired', stop: stp, armsDown: stp > 0.6, shoes: 'r' });
    }
  }
  // ---------- render ----------
  const XC = {};
  function init() {
    if (STATIC) return;
    NZ = H.makeNoise(31);
    STATIC = buildStatic();
    STATIC.forEach((it, i) => { if (it.k === 'line') it.wp = wob(seg(it.pts, 2.5), (i * 7 + 3) % 89, it.amp ?? 1.3); it.seed = i * 13 + 5; });
    // seamless slate tile: flat base + wrapped eraser swirls, ghost lessons and settled dust
    const TS = 1200, tile = H.layer(TS, TS), tc = tile.getContext('2d');
    tc.fillStyle = '#2d3742'; tc.fillRect(0, 0, TS, TS);
    const rr = H.rng(12), wrap = (fn) => { for (const dx of [-TS, 0, TS]) for (const dy of [-TS, 0, TS]) { tc.save(); tc.translate(dx, dy); fn(); tc.restore(); } };
    const mot = H.layer(TS, TS), mc = mot.getContext('2d');
    for (let i = 0; i < 40; i++) { const x = rr.range(0, TS), y = rr.range(0, TS), R = rr.range(120, 320), a = rr.range(0.03, 0.07), lightC = rr.chance(0.5);
      for (const dx of [-TS, 0, TS]) for (const dy of [-TS, 0, TS]) { const g = mc.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, R); g.addColorStop(0, lightC ? `rgba(140,152,170,${a})` : `rgba(4,8,16,${a * 1.4})`); g.addColorStop(1, 'rgba(0,0,0,0)'); mc.fillStyle = g; mc.fillRect(x + dx - R, y + dy - R, 2 * R, 2 * R); } }
    tc.drawImage(mot, 0, 0);
    const sm = H.layer(TS, TS), sc = sm.getContext('2d'); sc.lineCap = 'round';
    const swirls = []; for (let i = 0; i < 60; i++) swirls.push([rr.range(0, TS), rr.range(0, TS), rr.range(60, 170), rr.range(0, 6.28), rr.range(0.035, 0.075), rr.range(45, 80), rr.range(0.3, 0.7), rr.range(-0.4, 0.4), rr.range(1.5, 3.5)]);
    for (const dx of [-TS, 0, TS]) for (const dy of [-TS, 0, TS]) swirls.forEach(([x, y, R, a0, al, lw, sq, rot, ext]) => { sc.strokeStyle = `rgba(214,220,230,${al})`; sc.lineWidth = lw; sc.beginPath(); sc.ellipse(x + dx, y + dy, R, R * sq, rot, a0, a0 + ext); sc.stroke(); });
    tc.save(); tc.filter = 'blur(7px)'; tc.drawImage(sm, 0, 0); tc.restore();
    const gl = H.layer(TS, TS), gc = gl.getContext('2d'); gc.fillStyle = gc.strokeStyle = '#e8eee6'; gc.font = '400 46px "Kalam"';
    const ghosts = [['Anno Domini', 120, 160], ['XV + III', 640, 520], ['Latin, p. 12', 200, 980], ['amo, amas, amat', 700, 1100]];
    for (const dx of [-TS, 0, TS]) for (const dy of [-TS, 0, TS]) ghosts.forEach(([s, x, y]) => gc.fillText(s, x + dx, y + dy));
    tc.save(); tc.filter = 'blur(2.5px)'; tc.globalAlpha = 0.07; tc.drawImage(gl, 0, 0); tc.restore();
    for (let i = 0; i < 900; i++) { const x = rr.range(0, TS), y = rr.range(0, TS), cx = x + 40, ex = x + rr.range(60, 140), ey = y + rr.range(-8, 8);
      tc.strokeStyle = `rgba(220,230,220,${rr.range(0.01, 0.03)})`; tc.lineWidth = rr.range(0.8, 2); tc.beginPath(); tc.moveTo(x, y); tc.quadraticCurveTo(cx, y + rr.range(-6, 6), ex, ey); tc.stroke(); }
    for (let i = 0; i < 2600; i++) { tc.fillStyle = `rgba(235,240,232,${rr.range(0.04, 0.2)})`; tc.fillRect(rr.range(0, TS), rr.range(0, TS), rr.range(0.8, 1.8), rr.range(0.8, 1.8)); }
    XC.tile = tile;
    // slate tooth
    const T2 = 256, tt = H.layer(T2, T2), tx = tt.getContext('2d'), img = tx.createImageData(T2, T2), d = img.data, r2 = H.rng(21);
    for (let p = 0; p < T2 * T2; p++) { const v = (r2() - 0.5) * 1.4, i = p * 4, on = v > 0 ? 255 : 0; d[i] = d[i + 1] = d[i + 2] = on; d[i + 3] = Math.min(255, Math.abs(v) * 22); }
    tx.putImageData(img, 0, 0); XC.tooth = tt;
    XC.CL = H.layer(W, HH);
  }

  function chalkLine(c, P2, rgb, wd, seed, prog, alpha) {
    if (prog < 1) P2 = P2.slice(0, Math.max(2, Math.ceil(P2.length * prog)));
    const rr = H.rng(seed), N = normals(P2);
    for (let k = 0; k < 4; k++) {
      const off = (k / 3 - 0.5) * wd * 0.7 + rr.range(-0.5, 0.5), a = 0.92 * rr.range(0.75, 1) * alpha;
      c.lineWidth = wd * rr.range(0.5, 0.72);
      for (let i = 0; i < P2.length - 1; i += 6) {
        c.strokeStyle = H.rgba(rgb, Math.min(1, a * (0.7 + 0.3 * NZ.n2(i * 0.04 + k, seed * 0.17))));
        c.beginPath();
        for (let j = i; j <= Math.min(P2.length - 1, i + 6); j++) { const x = P2[j][0] + N[j][0] * off, y = P2[j][1] + N[j][1] * off; j === i ? c.moveTo(x, y) : c.lineTo(x, y); }
        c.stroke();
      }
    }
  }

  function explainer(ctx, Wc, Hc, t) {
    init();
    ctx.save(); ctx.scale(Wc / W, Hc / HH);
    const cam = camAt(t), z = cam[2];
    const apply = (c) => { c.translate(W / 2, HH / 2); c.scale(z, z); c.translate(-cam[0], -cam[1]); };
    const near = (it) => Math.abs(ST[it.st][0] - cam[0]) < 1250 / Math.min(1, z);
    // slate
    ctx.save(); apply(ctx);
    const x0 = cam[0] - W / z, y0 = cam[1] - HH / z;
    ctx.fillStyle = XC.tilePat || (XC.tilePat = ctx.createPattern(XC.tile, 'repeat')); ctx.fillRect(x0, y0, 2 * W / z, 2 * HH / z);
    ctx.fillStyle = XC.toothPat || (XC.toothPat = ctx.createPattern(XC.tooth, 'repeat')); ctx.fillRect(x0, y0, 2 * W / z, 2 * HH / z);
    ctx.restore();
    { const lit = ctx.createRadialGradient(470, 620, 150, 540, 960, 1300); lit.addColorStop(0, 'rgba(150,160,180,0.10)'); lit.addColorStop(1, 'rgba(3,6,14,0.40)'); ctx.fillStyle = lit; ctx.fillRect(0, 0, W, HH); }

    // chalk layer
    const CL = XC.CL, c = CL.getContext('2d');
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, HH); c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); apply(c);
    let TIP = null;
    const fade = (it) => it.e == null ? 1 : 1 - win(t, it.e, it.e + 0.35);
    const drawText = (it, p, al) => {
      c.save(); c.font = fontOf(it);
      const wAll = c.measureText(it.s).width, x0t = it.align === 'center' ? it.x - wAll / 2 : it.x;
      c.translate(x0t, it.y); c.rotate(it.rot);
      const rr = H.rng((it.s.length * 31 + (it.x | 0)) % 991), n = Math.ceil(it.s.length * p);
      let px = 0;
      for (let i = 0; i < n; i++) {
        const ch = it.s[i], cw = c.measureText(ch).width;
        c.fillStyle = H.rgba(COL[it.col], 0.95 * rr.range(0.82, 1) * al);
        c.save(); c.translate(px, rr.range(-1.5, 1.5)); c.rotate(rr.range(-0.04, 0.04)); c.fillText(ch, 0, 0); c.restore();
        px += cw;
      }
      c.restore();
      if (p < 1) TIP = [x0t + px, it.y - it.size * 0.3];
    };
    for (const it of STATIC) {
      if (!near(it)) continue;
      const p = it.a < 0 ? 1 : win(t, it.a, it.b); if (p <= 0) continue;
      const al = fade(it); if (al <= 0) continue;
      if (it.k === 'line') { chalkLine(c, it.wp, COL[it.col], it.w * 1.45, it.seed, p, al); if (p < 1) TIP = it.wp[Math.min(it.wp.length - 1, Math.floor(p * (it.wp.length - 1)))]; }
      else if (it.k === 'dot') { c.fillStyle = H.rgba(COL[it.col], 0.9 * al); c.beginPath(); c.arc(it.x, it.y, it.r, 0, TAU); c.fill(); }
      else drawText(it, p, al);
    }
    const DYN = []; dynamic(t, DYN);
    DYN.forEach((it, i) => {
      if (!near(it)) return;
      if (it.k === 'line') { const pr = it.prog ?? 1; if (pr <= 0) return; const sd = ((it.pts[0][0] * 13 + it.pts[0][1] * 7) | 0) + 3;
        if (it.clip) { c.save(); c.beginPath(); c.rect(it.clip[0], -5000, it.clip[1] - it.clip[0], 10000); c.clip(); }
        chalkLine(c, wob(seg(it.pts, 2.5), Math.abs(sd) % 89, it.amp ?? 0.6), COL[it.col], it.w * 1.45, Math.abs(sd), pr, it.al ?? 1);
        if (it.clip) c.restore(); }
      else if (it.k === 'dot') { c.fillStyle = H.rgba(COL[it.col], 0.9); c.beginPath(); c.arc(it.x, it.y, it.r, 0, TAU); c.fill(); }
      else drawText(it, 1, 1);
    });
    c.restore();
    // grain anchored to the board: chalk only catches the slate's high points
    {
      const id = c.getImageData(0, 0, W, HH), d = id.data, iz = 1 / z;
      for (let i = 0, p = 0; i < d.length; i += 4, p++) {
        const a = d[i + 3]; if (!a) continue;
        const af = a / 255, x = p % W, y = (p / W) | 0;
        const wx = ((x - W / 2) * iz + cam[0]) * 1.1 | 0, wy = ((y - HH / 2) * iz + cam[1]) * 1.1 | 0;
        let h = Math.imul(wx, 374761393) + Math.imul(wy, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); h = ((h ^ (h >>> 16)) >>> 0) / 4294967296;
        const h2 = NZ.n2(wx * 0.18, wy * 0.18) * 0.5 + 0.5;
        d[i + 3] = 255 * Math.min(1, af * 1.15) * clamp(((h * 0.5 + h2 * 0.5) - (1 - af) * 0.95 - 0.06) * 3.0);
      }
      c.putImageData(id, 0, 0);
    }
    ctx.save(); ctx.filter = 'blur(5px)'; ctx.globalAlpha = 0.22; ctx.drawImage(CL, 0, 0); ctx.restore();
    ctx.drawImage(CL, 0, 0);

    // chalk tray along the bottom of the board (world space)
    ctx.save(); apply(ctx);
    const ty = 1890, tx0 = cam[0] - W / z, tw = 2 * W / z;
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(tx0, ty - 8, tw, 8);
    const tg = ctx.createLinearGradient(0, ty, 0, ty + 120); tg.addColorStop(0, '#9a6a3c'); tg.addColorStop(0.3, '#7a4f2a'); tg.addColorStop(0.31, '#5e3a1c'); tg.addColorStop(1, '#3e2510');
    ctx.fillStyle = tg; ctx.fillRect(tx0, ty, tw, 160);
    ctx.fillStyle = 'rgba(235,235,225,0.22)'; ctx.fillRect(tx0, ty, tw, 14);
    [[300, 96, [242, 242, 236]], [1700, 50, [246, 220, 110]], [3300, 70, [214, 128, 100]], [6200, 44, [170, 195, 220]], [9100, 80, [242, 242, 236]], [11300, 56, [246, 220, 110]]].forEach(([sx, len, col]) => {
      const g2 = ctx.createLinearGradient(0, ty + 2, 0, ty + 16); g2.addColorStop(0, H.rgba(H.mix(col, '#ffffff', 0.5))); g2.addColorStop(1, H.rgba(H.mix(col, '#000000', 0.35)));
      ctx.fillStyle = g2; ctx.beginPath(); ctx.roundRect(sx, ty + 2, len, 15, 6); ctx.fill(); });
    ctx.restore();

    // dust: settled specks drift + puff at the chalk tip
    {
      const rr = H.rng(90);
      for (let i = 0; i < 80; i++) {
        const xs = rr.range(0, W), sp = rr.range(10, 26), ph = rr.range(0, 1900);
        const y = 60 + ((ph + t * sp) % 1800), x = xs + Math.sin(t * 0.8 + i) * 10;
        ctx.fillStyle = `rgba(240,244,236,${rr.range(0.12, 0.35)})`; ctx.beginPath(); ctx.arc(x, y, rr.range(0.8, 2.2), 0, TAU); ctx.fill();
      }
    }
    let tipS = null;
    if (TIP) {
      tipS = [(TIP[0] - cam[0]) * z + W / 2, (TIP[1] - cam[1]) * z + HH / 2];
      for (let i = 0; i < 30; i++) { const r3 = H.rng(Math.floor(t * 30) * 100 + i); ctx.fillStyle = `rgba(240,244,236,${r3.range(0.15, 0.5)})`; ctx.fillRect(tipS[0] + r3.range(-16, 16), tipS[1] + r3.range(0, 44), r3.range(1, 2.6), r3.range(1, 2.6)); }
    }
    H.vignette(ctx, W, HH, 0.38, '3,6,14');
    if (tipS) { // chalk stick in hand
      const [sx, sy] = tipS, ang = 0.8;
      ctx.save(); ctx.save(); ctx.filter = 'blur(8px)'; ctx.fillStyle = 'rgba(0,10,5,0.4)'; ctx.translate(sx + 22, sy + 26); ctx.rotate(ang); ctx.fillRect(6, -10, 120, 20); ctx.restore();
      ctx.translate(sx, sy); ctx.rotate(ang);
      const g2 = ctx.createLinearGradient(0, -11, 0, 11); g2.addColorStop(0, '#ffffff'); g2.addColorStop(0.45, '#ecece4'); g2.addColorStop(1, '#a9aaa2');
      ctx.fillStyle = g2; ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(9, -11); ctx.lineTo(126, -11); ctx.lineTo(126, 11); ctx.lineTo(9, 11); ctx.lineTo(0, 6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.ellipse(126, 0, 4, 11, 0, 0, TAU); ctx.fill();
      ctx.restore();
    }
    captions(ctx, t);
    ctx.restore();
  }

  // ---------- burned captions (chalk lettering, current word ochre) ----------
  const CAPS = (() => { const out = []; P.forEach((p) => { const tx = p.text.split(/\s+/); let g = [];
    tx.forEach((s, j) => { g.push([s.replace(/[.,!?]/g, ''), p.words[j] ? p.words[j][1] : p.e]); const brk = /[.,!?]$/.test(s) || g.length >= 3;
      if (brk || j === tx.length - 1) { const nx = j + 1 < p.words.length ? p.words[j + 1][1] : p.e + 0.2; out.push({ s: g[0][1], e: nx, grp: g.filter((q) => q[0]) }); g = []; } }); }); return out; })();
  function captions(ctx, t) {
    if (t < 1.5) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.03); if (!c || !c.grp.length) return;
    ctx.save(); ctx.font = '700 86px "Kalam"'; ctx.textBaseline = 'middle';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 26, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1);
    const sc = Math.min(1, (W - 120) / total), kk = 0.86 + 0.14 * back(win(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, 1610); ctx.scale(sc * kk, sc * kk); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.lineJoin = 'round'; ctx.lineWidth = 18; ctx.strokeStyle = 'rgba(16,20,28,0.92)'; ctx.strokeText(s, x, 0);
      ctx.fillStyle = cur ? 'rgb(240,210,120)' : 'rgb(240,240,234)'; ctx.globalAlpha = on ? 1 : 0.55; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  // ---------- sound (chalk, feet on cobbles, a little fiddle) ----------
  function scoreSound(k) {
    const scratch = (a, b) => { for (let x = a; x < b; x += 0.11) k.play('stroke', x, { gain: 0.3, minor: true }); };
    const stomps = (a, b, ph, gain = 0.28) => { const om = 7.4; let n = Math.ceil((a * om + ph) / Math.PI); for (;; n++) { const x = (n * Math.PI - ph) / om; if (x > b) break; if (x >= a) k.play('thud', x, { gain, minor: true }); } };
    k.noise(0, { dur: DURATION, color: 'pink', filter: 'lowpass', f: 800, gain: 0.018, a: 0.4 });
    K.forEach(([kt, kd, st], i) => { if (i && st !== K[i - 1][2]) k.play('whoosh', kt, { dur: kd + 0.12, gain: 0.3 }); });
    // hook: her feet from frame 0, band arrives
    stomps(0, 5.1, 0.4); k.play('erase', 1.45, { gain: 0.4, dur: 0.35 });
    scratch(w(0, 'band') - 0.15, w(0, 'band') + 0.25); k.play('ding', w(0, 'band'), { f: 'A4', gain: 0.25 }); k.play('ding', w(0, 'band') + 0.18, { f: 'E5', gain: 0.2 });
    // street
    scratch(w(1, 'july') - 0.1, w(1, 'strasbourg') + 0.45); for (let i = 0; i < 4; i++) k.play('tock', w(1, 'steps') + i * 0.3, { gain: 0.25, minor: true }); stomps(w(1, 'starts'), 12.8, 1.1);
    k.play('slap', w(2, 'music'), { gain: 0.4 }); k.play('error', w(2, 'music') + 0.12, { gain: 0.2 });
    k.play('impact', w(2, 'smile') - 0.03, { gain: 0.35 });
    for (let d = 0; d < 7; d++) k.play('tick', w(3, 'nearly') - 0.3 + d * 0.13, { gain: 0.3, f: 3400, minor: true });
    k.play('pop', w(3, 'week'), { gain: 0.35, f: 400 });
    // crowd
    stomps(13.2, 19.8, 1.1, 0.24); for (let i = 0; i < 4; i++) k.play('swish', w(4, 'neighbours') + i * 0.18, { gain: 0.2, dur: 0.25, minor: true });
    for (let i = 0; i < 8; i++) k.play('pop', w(5, 'thirty') - 0.1 + i * 0.05, { gain: 0.14, f: 500 + i * 30, minor: true });
    for (let i = 0; i < 28; i++) k.play('tick', w(6, 'august') + i * 0.07, { gain: 0.16, f: 2400 + (i % 5) * 200, minor: true });
    k.play('riser', w(6, 'four') - 0.6, { dur: 0.6, gain: 0.25 }); k.play('stamp', w(6, 'four'), { gain: 0.55 });
    // feet
    stomps(20.0, 22.0, 0, 0.34); k.play('thud', w(7, 'bloody'), { gain: 0.5 });
    // doctors
    scratch(w(8, 'hot') - 0.1, w(8, 'blood') + 0.3); k.play('impact', w(8, 'hot'), { gain: 0.4 });
    k.play('pop', w(9, 'cure'), { gain: 0.3 }); scratch(w(9, 'dance') - 0.1, w(9, 'out') + 0.2); k.play('stamp', w(9, 'out') + 0.05, { gain: 0.55 });
    // hall, stage, band
    k.play('tock', w(10, 'opens'), { gain: 0.35, f: 300 }); for (let i = 0; i < 5; i++) k.play('tock', w(10, 'stage') - 0.1 + i * 0.07, { gain: 0.3, f: 260 + i * 15, minor: true });
    const mel = ['A4', 'C5', 'E5', 'D5', 'C5', 'B4', 'A4', 'E5'];
    for (let i = 0; i < 22; i++) k.play('ding', w(10, 'musicians') + 0.1 + i * 0.16, { f: mel[i % mel.length], gain: 0.12, minor: true });
    for (let i = 0; i < 10; i++) k.play('thud', w(10, 'musicians') + 0.1 + i * 0.32, { gain: 0.2, minor: true });
    k.play('slap', w(11, 'strong') - 0.05, { gain: 0.35 }); k.play('thud', w(11, 'hold'), { gain: 0.4 }); k.play('impact', w(11, 'up'), { gain: 0.3 });
    // worse (music dropped just before it)
    k.play('impact', w(12, 'worse') - 0.02, { gain: 0.65 }); k.play('riser', w(12, 'worse') - 0.5, { dur: 0.5, gain: 0.2 });
    for (let i = 0; i < 18; i++) k.play('pop', w(12, 'more') + i * 0.045, { gain: 0.14, f: 380 + i * 25, minor: true }); stomps(35.6, 36.9, 0.5, 0.28);
    // records: quiet
    k.play('paper', w(13, 'stories') - 0.2, { gain: 0.3 }); k.play('paper', w(13, 'records') - 0.1, { gain: 0.3 }); scratch(w(13, 'mention') - 0.1, w(13, 'deaths') + 0.2);
    // ban, shrine, red shoes, September
    k.play('stamp', w(14, 'bans'), { gain: 0.5 }); scratch(w(14, 'sends') - 0.2, w(14, 'shrine') + 0.2);
    for (let i = 0; i < 6; i++) k.play('tock', w(14, 'sends') + 0.2 + i * 0.25, { gain: 0.12, minor: true });
    scratch(w(14, 'red') - 0.15, w(14, 'shoes') + 0.15); k.play('ding', w(14, 'shoes') + 0.1, { f: 'G4', gain: 0.18 });
    k.play('paper', w(15, 'september') - 0.1, { gain: 0.35 }); stomps(42.9, w(15, 'stops') - 0.2, 3.1, 0.2); k.play('thud', w(15, 'stops'), { gain: 0.45 });
    // question
    stomps(48.3, DURATION, 0.4, 0.24);
    scratch(w(16, 'famine') - 0.15, w(16, 'famine') + 0.2); k.play('pop', w(16, 'fear'), { gain: 0.35, f: 700 }); k.play('blip', w(16, 'nobody'), { gain: 0.2 });
    k.play('sparkle', w(17, 'heat') - 0.05, { gain: 0.2 }); k.play('ding', w(17, 'band'), { f: 'A4', gain: 0.25 }); k.play('ding', w(17, 'band') + 0.18, { f: 'E5', gain: 0.2 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W; window.VIDEO_H = HH;
})();
