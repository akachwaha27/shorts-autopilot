// ===== Chalkboard Lesson (Atlas, Hand-Drawn), vertical 1080x1920:
// "How does stress rewire your brain?" (Vyas et al. 2002 J Neurosci; Vyas, Pillai & Chattarji 2004 Neuroscience)
// One long green slate; the camera tracks along the board from station to station. Chalk engine (seg/normals/wob,
// 4-sub-stroke chalk, board-anchored grain, dust halo, chalk stick at the tip) follows the reference style source.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 80px "Kalam"', '400 60px "Kalam"', '400 60px "Patrick Hand"'].forEach((f) => document.fonts.load(f, 'AaZz09%?−+')); } catch (e) { /* render anyway */ }

  // ---------- BEATS (phrases.json, Kokoro af_heart) ----------
  const P = [{"s":0.25,"e":5.16,"text":"Stress can shrink your memory wiring by almost a third, and grow your fear center.","words":[["stress",0.25],["can",0.7],["shrink",0.92],["your",1.37],["memory",1.66],["wiring",2.11],["by",2.56],["almost",2.71],["a",3.15],["third",3.23],["and",3.6],["grow",3.82],["your",4.12],["fear",4.42],["center",4.72]]},{"s":5.8,"e":7.75,"text":"Scared? Your body dumps cortisol.","words":[["scared",5.8],["your",6.23],["body",6.52],["dumps",6.81],["cortisol",7.17]]},{"s":8.4,"e":11.02,"text":"Heart racing. Muscles tight. Great for a minute.","words":[["heart",8.4],["racing",8.74],["muscles",9.16],["tight",9.64],["great",9.98],["for",10.33],["a",10.54],["minute",10.61]]},{"s":11.14,"e":12.79,"text":"But what if it never switches off?","words":[["but",11.14],["what",11.32],["if",11.56],["it",11.69],["never",11.81],["switches",12.11],["off",12.6]]},{"s":13.34,"e":17.04,"text":"Scientists in India stressed rats two hours a day, for ten days.","words":[["scientists",13.34],["in",14.06],["india",14.21],["stressed",14.57],["rats",15.15],["two",15.44],["hours",15.66],["a",16.02],["day",16.09],["for",16.31],["ten",16.53],["days",16.75]]},{"s":17.89,"e":21.1,"text":"In the hippocampus, the memory hub, nerve branches shrank.","words":[["in",17.89],["the",18.03],["hippocampus",18.23],["the",18.98],["memory",19.19],["hub",19.6],["nerve",19.8],["branches",20.15],["shrank",20.69]]},{"s":22.1,"e":24.19,"text":"But in the amygdala, your fear alarm,","words":[["but",22.1],["in",22.31],["the",22.46],["amygdala",22.67],["your",23.25],["fear",23.54],["alarm",23.83]]},{"s":24.19,"e":26.28,"text":"the branches grew. A quarter longer.","words":[["the",24.19],["branches",24.41],["grew",24.98],["a",25.27],["quarter",25.35],["longer",25.85]]},{"s":26.38,"e":27.71,"text":"And the rats got jumpier.","words":[["and",26.38],["the",26.58],["rats",26.78],["got",27.04],["jumpier",27.24]]},{"s":27.9,"e":29.97,"text":"Then, three weeks off. Zero stress.","words":[["then",27.9],["three",28.2],["weeks",28.59],["off",28.97],["zero",29.2],["stress",29.51]]},{"s":30.17,"e":31.88,"text":"The memory branches grew back.","words":[["the",30.17],["memory",30.38],["branches",30.79],["grew",31.33],["back",31.61]]},{"s":32.8,"e":34.69,"text":"The fear branches? Still big.","words":[["the",32.8],["fear",33.05],["branches",33.38],["still",34.03],["big",34.44]]},{"s":34.83,"e":37.03,"text":"So the memory heals, but the fear stays.","words":[["so",34.83],["the",34.97],["memory",35.18],["heals",35.61],["but",35.96],["the",36.18],["fear",36.39],["stays",36.67]]},{"s":37.15,"e":40.3,"text":"Which one's winning in your head right now? Memory, or fear?","words":[["which",37.15],["ones",37.5],["winning",37.77],["in",38.25],["your",38.38],["head",38.66],["right",38.93],["now",39.27],["memory",39.48],["or",39.89],["fear",40.02]]}];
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

  // ---------- stations along the slate ----------
  const SX = 1120, DY = [0, -120, 100, -80, 60, -100, 80, -60, 40, 0];
  const ST = DY.map((dy, i) => [i * SX + 540, 960 + dy]);
  const O = (i) => [i * SX, DY[i]]; // station-local (0..1080, 0..1920) -> world offset
  // camera: arrive times (pan ends) and pan starts, in pauses of the voice
  const PANS = [[5.3, 5.72], [7.92, 8.32], [10.98, 11.34], [12.88, 13.28], [17.38, 17.8], [21.5, 21.95], [27.66, 28.06], [29.92, 30.3], [36.95, 37.32]];
  function camAt(t) {
    let i = 0; while (i < PANS.length && t >= PANS[i][0]) i++;
    // i = index of the station we are at or heading to
    if (i > 0 && t < PANS[i - 1][1]) {
      const [a, b] = PANS[i - 1], u = eio((t - a) / (b - a));
      const A = ST[i - 1], B = ST[i];
      const z = 1.03 - 0.12 * Math.sin(Math.PI * u);
      return [lerp(A[0] + 18, B[0] - 18, u), lerp(A[1], B[1], u), z, i];
    }
    const s0 = i > 0 ? PANS[i - 1][1] : 0, s1 = i < PANS.length ? PANS[i][0] : DURATION;
    const u = clamp((t - s0) / Math.max(0.1, s1 - s0));
    const z = i === 0 ? lerp(1.0, 1.045, u) : lerp(1.0, 1.03, eio(u)) + (i === ST.length - 1 ? 0.02 * u : 0);
    return [ST[i][0] - 18 + 36 * u + Math.sin(t * 0.9) * 4, ST[i][1] + Math.sin(t * 0.7 + i) * 5, z, i];
  }

  // ---------- items ----------
  // line: {k:'line', pts, col, w, a, b, e?, st}  text: {k:'text', s, x, y, size, font, col, a, b, e?, align, rot, st}
  // a<0: already drawn. inst: rebuilt each frame (no draw-on). e: erase start (fades out over 0.35 s).
  let STATIC = null;
  const COL = { w: [240, 242, 236], y: [246, 222, 120], p: [244, 150, 175], g: [190, 240, 170], b: [160, 210, 240] };
  const FONTS = { title: '700 KPX "Kalam"', label: '400 KPX "Patrick Hand"', num: '700 KPX "Kalam"' };
  const fontOf = (it) => FONTS[it.font].replace('KPX', it.size.toFixed(1) + 'px');

  function builder(list, st) {
    const [ox, oy] = O(st);
    const sh = (pts) => pts.map(([x, y]) => [x + ox, y + oy]);
    return {
      line: (pts, col, wd, a, b, o = {}) => list.push({ k: 'line', pts: sh(pts), col, w: wd, a, b, e: o.e, st, inst: o.inst, amp: o.amp, prog: o.prog, clip: o.clip ? [o.clip[0] + ox, o.clip[1] + ox] : null }),
      text: (s, x, y, size, font, col, a, b, o = {}) => list.push({ k: 'text', s, x: x + ox, y: y + oy, size, font, col, a, b, e: o.e, align: o.align || 'center', rot: o.rot || 0, st, inst: o.inst }),
      dot: (x, y, r, col, a, o = {}) => list.push({ k: 'dot', x: x + ox, y: y + oy, r, col, a, e: o.e, st }),
    };
  }

  // ---------- drawings ----------
  const BR = { cx: 548, cy: 930, s: 1.13 };
  const brainOutline = [[-380, 80], [-425, -40], [-372, -185], [-240, -282], [-60, -322], [120, -302], [282, -232], [392, -110], [420, 20], [372, 125], [255, 152], [130, 132], [10, 168], [-115, 158], [-232, 172], [-305, 120]];
  const HIPPO = [[-110, 104], [-55, 80], [10, 68], [78, 74], [122, 60], [116, 30], [92, 42]];
  const AMY = [-178, 104];
  function brain(B, cx, cy, s, a, o = {}) { // static brain lines (no hippocampus/amygdala)
    const tp = (pts) => pts.map(([x, y]) => [cx + x * s, cy + y * s]);
    B.line(tp(cr(brainOutline, true, 10)), 'w', 9, a, a + 0.9);
    const r = H.rng(o.seed || 41);
    // gyri: wandering folds kept inside the outline
    for (let k = 0; k < 17; k++) {
      let x = r.range(-330, 330), y = r.range(-250, 90), ang = r.range(0, TAU);
      if ((x / 380) ** 2 + ((y + 70) / 250) ** 2 > 0.75) { k--; continue; }
      const pts = [[x, y]], n = r.int(5, 9);
      for (let j = 0; j < n; j++) {
        ang += r.range(-1.3, 1.3); const nx = x + Math.cos(ang) * 34, ny = y + Math.sin(ang) * 34;
        if ((nx / 385) ** 2 + ((ny + 70) / 255) ** 2 > 0.8) { ang += Math.PI * 0.7; continue; }
        x = nx; y = ny; pts.push([x, y]);
      }
      if (pts.length > 2) B.line(tp(cr(pts, false, 6)), 'w', 5, a + 0.3 + k * 0.03, a + 0.5 + k * 0.03);
    }
    B.line(tp(cr([[-268, 58], [-165, 14], [-45, -18], [60, -52]], false, 10)), 'w', 7, a + 0.5, a + 0.7); // lateral sulcus
    B.line(tp(cr([[40, -312], [20, -200], [-8, -90], [-20, 0]], false, 10)), 'w', 6, a + 0.55, a + 0.75); // central sulcus
    // cerebellum + brainstem
    B.line(tp(circ(290, 196, 122, 70, -0.2, TAU - 0.2)), 'w', 8, a + 0.7, a + 0.9);
    for (let k = 0; k < 4; k++) B.line(tp(circ(290, 196 + k * 4, 100 - k * 22, 50 - k * 11, Math.PI + 0.25, TAU - 0.25)), 'w', 4, a + 0.8, a + 0.95);
    B.line(tp([[118, 150], [130, 250], [150, 345]]), 'w', 8, a + 0.8, a + 0.95);
    B.line(tp([[184, 160], [196, 250], [206, 345]]), 'w', 8, a + 0.8, a + 0.95);
  }
  function hippo(B, cx, cy, s, sc, col, a, b, o = {}) {
    const c0 = [10, 70];
    const pts = HIPPO.map(([x, y]) => [c0[0] + (x - c0[0]) * sc, c0[1] + (y - c0[1]) * sc]).map(([x, y]) => [cx + x * s, cy + y * s]);
    const P2 = cr(pts, false, 10);
    B.line(P2, col, 20 * s * Math.sqrt(sc), a, b, o); B.line(P2.map(([x, y]) => [x + 3, y - 9 * s]), col, 6 * s, a, b, o);
  }
  function amyg(B, cx, cy, s, sc, col, a, b, o = {}) {
    const x = cx + AMY[0] * s, y = cy + AMY[1] * s, rx = 44 * s * sc, ry = 32 * s * sc;
    B.line(circ(x, y, rx, ry, -1, TAU - 0.6), col, 8 * s, a, b, o);
    for (let k = -2; k <= 2; k++) B.line([[x - rx * 0.7 + k * 4, y + k * ry * 0.3], [x + rx * 0.7 + k * 4, y + k * ry * 0.3 - 6]], col, 6 * s, a, b, o);
  }
  function person(B, x, y, s, t, a, b, o = {}) { // scared stick figure
    const j = o.shake ? Math.sin(t * 47) * 3 : 0;
    B.line(circ(x + j, y - 230 * s, 62 * s, 66 * s), 'w', 8, a, b, o);
    B.line([[x + j, y - 162 * s], [x + j * 0.5, y + 60 * s]], 'w', 9, a, b, o);
    B.line([[x, y + 60 * s], [x - 70 * s, y + 230 * s]], 'w', 9, a, b, o); B.line([[x, y + 60 * s], [x + 70 * s, y + 230 * s]], 'w', 9, a, b, o);
    const up = o.armsUp || 0;
    B.line([[x + j, y - 110 * s], [x - 90 * s, y - 110 * s - 120 * s * up + 40 * s * (1 - up)], [x - 110 * s, y - 210 * s * up + 60 * s * (1 - up)]], 'w', 9, a, b, o);
    B.line([[x + j, y - 110 * s], [x + 90 * s, y - 110 * s - 120 * s * up + 40 * s * (1 - up)], [x + 110 * s, y - 210 * s * up + 60 * s * (1 - up)]], 'w', 9, a, b, o);
    const blink = (Math.floor(t * 10) % 31) === 0 ? 0.2 : 1;
    B.line(circ(x - 22 * s + j, y - 244 * s, 9 * s, 12 * s * blink), 'w', 6, a, b, o); B.line(circ(x + 22 * s + j, y - 244 * s, 9 * s, 12 * s * blink), 'w', 6, a, b, o);
    B.line(circ(x + j, y - 196 * s, 16 * s, 20 * s), 'w', 6, a, b, o);
  }
  function rat(B, x, y, s, t, a, b, o = {}) { // side view, facing left
    const br = 1 + 0.035 * Math.sin(t * 5 + x);
    const body = cr([[-70, -50], [10, -66 * br], [100, -44 * br], [130, 0], [96, 40], [0, 50], [-80, 40], [-120, 12], [-175, 2], [-120, -20]], true, 8);
    B.line(body.map(([px, py]) => [x + px * s, y + py * s]), 'w', 8, a, b, o);
    B.line(circ(x - 82 * s, y - 50 * s, 26 * s, 30 * s), 'w', 7, a, b, o); // ear
    B.line(circ(x - 128 * s, y - 14 * s, 6 * s, (Math.floor(t * 9 + x) % 23 === 0 ? 1.5 : 7) * s), 'w', 6, a, b, o); // eye
    const tw = Math.sin(t * 3 + x * 0.01) * 22;
    B.line(cubic([x + 128 * s, y + 8 * s], [x + 220 * s, y + 30 * s + tw * s], [x + 260 * s, y - 70 * s - tw * s], [x + 340 * s, y - 40 * s + tw * s], 30), 'w', 6, a, b, o); // tail
    const wk = Math.sin(t * 13 + x) * 4;
    [[-14], [2], [18]].forEach(([d]) => B.line([[x - 170 * s, y + 2 * s], [x - 230 * s, y + (d - 6 + wk) * s]], 'w', 3, a, b, o));
    [-40, 60].forEach((fx) => B.line([[x + fx * s, y + 46 * s], [x + (fx - 14) * s, y + 70 * s], [x + (fx - 34) * s, y + 70 * s]], 'w', 6, a, b, o));
  }
  // neuron: a soma with a seeded dendrite tree. g scales every branch; twig level `extra` appears when grow > 0.
  function neuron(B, x, y, s, seed, g, col, reveal, o = {}) {
    const r = H.rng(seed), D = 4, items = [];
    const soma = circ(x, y, 46 * s, 40 * s);
    const vis = (d) => clamp(reveal * (D + 2) - d - 1);
    if (reveal > 0) B.line(soma, col, 10 * s, -1, 0, { inst: true, amp: 0.8, prog: clamp(reveal * (D + 2)), clip: o.clip });
    const grow = o.grow || 0, cut = o.cut || 0; // cut: twigs vanish as branches shrink
    const rec = (px, py, ang, len, d) => {
      const L = len * g, ex = px + Math.cos(ang) * L, ey = py + Math.sin(ang) * L;
      const mx = (px + ex) / 2 + Math.cos(ang + 1.57) * L * 0.12 * (r() - 0.5) * 2, my = (py + ey) / 2 + Math.sin(ang + 1.57) * L * 0.12 * (r() - 0.5) * 2;
      const kids = d < D ? r.int(2, 3) : 0, angs = []; for (let k = 0; k < kids; k++) angs.push(r.range(-0.75, 0.75));
      const extra = r.range(-0.8, 0.8), twigLen = r.range(0.5, 0.75);
      let v = vis(d); if (d === D) v = Math.min(v, 1 - cut);
      if (v > 0) items.push({ pts: [[px, py], [mx, my], [ex, ey]], w: Math.max(3, (11 - d * 2) * s), v });
      if (d === D && grow > 0) { // new twig sprouting
        const tl = len * twigLen * grow, tx = ex + Math.cos(ang + extra) * tl, ty = ey + Math.sin(ang + extra) * tl;
        items.push({ pts: [[ex, ey], [tx, ty]], w: 3 * s, v: 1, fresh: true });
      }
      angs.forEach((da) => rec(ex, ey, ang + da, len * r.range(0.62, 0.8), d + 1));
    };
    const nb = 5; for (let k = 0; k < nb; k++) { const ang = -Math.PI / 2 + (k - (nb - 1) / 2) * 0.62 + r.range(-0.15, 0.15); rec(x + Math.cos(ang) * 40 * s, y + Math.sin(ang) * 36 * s, ang, 150 * s, 0); }
    // axon down
    if (vis(0) > 0) items.push({ pts: [[x, y + 40 * s], [x + 10 * s, y + 180 * s], [x - 6 * s, y + 300 * s]], w: 8 * s, v: vis(0) });
    items.forEach((it) => B.line(seg(it.pts, 3), it.fresh ? (o.freshCol || col) : col, it.w, -1, 0, { inst: true, amp: 0.7, prog: it.v, clip: o.clip }));
  }

  // ---------- static board content ----------
  function buildStatic() {
    const L = [];
    // S0 hook: finished brain at t=0 (never drawn on)
    { const B = builder(L, 0); brain(B, BR.cx, BR.cy, BR.s, -2);
      B.text('YOUR BRAIN', 540, 300, 128, 'title', 'w', -1, 0, { e: 1.5, rot: -0.02 });
      B.text('ON STRESS', 540, 420, 112, 'title', 'y', -1, 0, { e: 1.55, rot: -0.02 });
      B.line([[250, 448], [830, 440]], 'y', 7, -1, 0, { e: 1.6 });
      B.text('memory', 730, 1560, 84, 'label', 'y', w(0, 'memory') - 0.05, w(0, 'memory') + 0.35);
      const am = cubic([730, 1490], [730, 1330], [640, 1160], [568, 1040], 30); B.line(am, 'y', 7, w(0, 'memory') + 0.2, w(0, 'wiring') + 0.2); B.line(head(am), 'y', 7, w(0, 'wiring') + 0.2, w(0, 'wiring') + 0.3);
      B.text('fear', 240, 1560, 90, 'label', 'p', w(0, 'fear') - 0.12, w(0, 'fear') + 0.2);
      const af = cubic([250, 1490], [240, 1330], [300, 1150], [345, 1065], 30); B.line(af, 'p', 7, w(0, 'fear'), w(0, 'center') + 0.1); B.line(head(af), 'p', 7, w(0, 'center') + 0.1, w(0, 'center') + 0.2);
      B.text('−⅓', 950, 1580, 120, 'num', 'y', w(0, 'almost') - 0.1, w(0, 'third') + 0.1);
      B.text('+', 380, 1585, 130, 'num', 'p', w(0, 'grow') - 0.05, w(0, 'grow') + 0.1);
    }
    // S1 cortisol
    { const B = builder(L, 1);
      B.text('cortisol', 540, 1520, 120, 'title', 'b', w(1, 'cortisol') - 0.1, w(1, 'cortisol') + 0.45);
      B.text('!', 760, 420, 150, 'title', 'p', w(1, 'scared') - 0.05, w(1, 'scared') + 0.12); B.text('!', 820, 470, 120, 'title', 'p', w(1, 'scared') + 0.05, w(1, 'scared') + 0.2);
      // adrenal glands: two little hats on the kidneys
      [[460, 930], [620, 930]].forEach(([x, y], i) => { B.line(circ(x, y, 30, 46), 'w', 6, w(1, 'body') + i * 0.1, w(1, 'body') + 0.25 + i * 0.1); B.line([[x - 30, y - 40], [x, y - 78], [x + 30, y - 40]], 'b', 7, w(1, 'body') + 0.2 + i * 0.1, w(1, 'body') + 0.35 + i * 0.1); });
    }
    // S2 heart / muscles / one minute
    { const B = builder(L, 2);
      B.text('racing', 300, 760, 76, 'label', 'p', w(2, 'racing') - 0.05, w(2, 'racing') + 0.3);
      // flexed arm
      const arm1 = cr([[560, 1000], [640, 930], [720, 905], [790, 950], [815, 900], [818, 830]], false, 8);
      const arm2 = cr([[928, 830], [948, 950], [930, 1060], [860, 1098], [700, 1098], [560, 1090]], false, 8);
      B.line(arm1, 'w', 9, w(2, 'muscles') - 0.1, w(2, 'muscles') + 0.25); B.line(circ(872, 770, 66, 62, 2.0, 2.0 + TAU - 0.6), 'w', 9, w(2, 'muscles') + 0.1, w(2, 'muscles') + 0.35);
      B.line(arm2, 'w', 9, w(2, 'muscles') + 0.25, w(2, 'tight') - 0.1);
      B.line(cr([[650, 960], [710, 935], [770, 960]], false, 8), 'w', 6, w(2, 'tight') - 0.2, w(2, 'tight'));
      B.text('tight', 440, 1010, 80, 'label', 'w', w(2, 'tight') - 0.05, w(2, 'tight') + 0.3);
      // stopwatch
      B.line(circ(300, 1500, 120, 120), 'w', 8, w(2, 'great') - 0.1, w(2, 'great') + 0.3);
      B.line([[300, 1380], [300, 1340]], 'w', 9, w(2, 'great') + 0.2, w(2, 'great') + 0.3); B.line([[262, 1336], [338, 1336]], 'w', 9, w(2, 'great') + 0.25, w(2, 'great') + 0.35);
      B.text('1 min', 640, 1540, 120, 'num', 'g', w(2, 'minute') - 0.1, w(2, 'minute') + 0.3);
      B.line([[760, 1450], [790, 1490], [850, 1400]], 'g', 9, w(2, 'minute') + 0.3, w(2, 'minute') + 0.45);
    }
    // S3 the switch that won't turn off
    { const B = builder(L, 3);
      B.line(cr([[370, 420], [710, 420], [720, 430], [720, 1060], [710, 1070], [370, 1070], [360, 1060], [360, 430]], true, 4), 'w', 9, PANS[2][0] + 0.1, w(3, 'what') + 0.1);
      B.text('ON', 540, 520, 110, 'title', 'y', w(3, 'if'), w(3, 'it') + 0.1);
      B.text('OFF', 540, 1020, 90, 'title', 'w', w(3, 'never') - 0.1, w(3, 'never') + 0.15);
      B.line([[450, 940], [630, 1040]], 'p', 10, w(3, 'off') - 0.05, w(3, 'off') + 0.1); B.line([[630, 940], [450, 1040]], 'p', 10, w(3, 'off') + 0.08, w(3, 'off') + 0.2);
      const loop = circ(540, 1460, 300, 110, -0.4, TAU - 0.9); B.line(loop, 'b', 7, w(3, 'switches'), w(3, 'off') + 0.1); B.line(head(loop, 30), 'b', 7, w(3, 'off') + 0.1, w(3, 'off') + 0.2);
      B.text('24/7', 540, 1490, 110, 'num', 'b', w(3, 'off') + 0.05, w(3, 'off') + 0.3);
    }
    // S4 rats, 2 h a day, 10 days
    { const B = builder(L, 4);
      B.text('lab rats', 540, 330, 100, 'title', 'w', w(4, 'scientists') - 0.05, w(4, 'scientists') + 0.5);
      B.text('India', 540, 430, 70, 'label', 'b', w(4, 'india') - 0.05, w(4, 'india') + 0.25);
      B.line(circ(250, 1480, 110, 110), 'w', 8, w(4, 'two') - 0.15, w(4, 'two') + 0.15);
      B.text('2 h', 250, 1680, 100, 'num', 'y', w(4, 'two') - 0.05, w(4, 'hours') + 0.2);
      B.text('a day', 250, 1300, 60, 'label', 'w', w(4, 'day') - 0.1, w(4, 'day') + 0.2);
      const t0 = w(4, 'ten') - 0.15, t1 = w(4, 'days') + 0.35;
      for (let k = 0; k < 10; k++) { const g = Math.floor(k / 5), j = k % 5, x = 600 + g * 230 + j * 40; const a = lerp(t0, t1, k / 10);
        if (j < 4) B.line([[x, 1400], [x + 4, 1560]], 'w', 9, a, a + 0.06); else B.line([[x - 175, 1530], [x + 10, 1420]], 'w', 9, a, a + 0.06); }
      B.text('10 days', 790, 1680, 100, 'num', 'y', w(4, 'days') - 0.05, w(4, 'days') + 0.3);
    }
    // S5 hippocampus
    { const B = builder(L, 5);
      B.text('HIPPOCAMPUS', 540, 300, 104, 'title', 'y', w(5, 'hippocampus') - 0.1, w(5, 'hippocampus') + 0.6);
      B.text('= memory', 540, 410, 76, 'label', 'w', w(5, 'memory') - 0.1, w(5, 'hub') + 0.1);
      B.text('−29%', 540, 1560, 150, 'num', 'y', w(5, 'shrank') - 0.05, w(5, 'shrank') + 0.35);
    }
    // S6 amygdala + jumpier
    { const B = builder(L, 6);
      B.text('AMYGDALA', 540, 300, 112, 'title', 'p', w(6, 'amygdala') - 0.1, w(6, 'amygdala') + 0.5);
      B.text('= fear alarm', 540, 410, 76, 'label', 'w', w(6, 'fear') - 0.1, w(6, 'alarm') + 0.2);
      B.text('+25%', 330, 1500, 140, 'num', 'p', w(7, 'quarter') - 0.1, w(7, 'quarter') + 0.3);
      B.text('jumpier', 780, 1700, 80, 'label', 'p', w(8, 'jumpier') - 0.05, w(8, 'jumpier') + 0.3);
    }
    // S7 three weeks off
    { const B = builder(L, 7);
      B.text('3 weeks off', 540, 330, 112, 'title', 'g', w(9, 'three') - 0.1, w(9, 'off') + 0.1);
      const gx = 150, gy = 470, cw = 112, ch = 130;
      B.line([[gx, gy], [gx + 7 * cw, gy], [gx + 7 * cw, gy + 3 * ch], [gx, gy + 3 * ch], [gx, gy]], 'w', 7, PANS[6][1] - 0.15, PANS[6][1] + 0.2);
      for (let k = 1; k < 7; k++) B.line([[gx + k * cw, gy], [gx + k * cw, gy + 3 * ch]], 'w', 4, PANS[6][1] + 0.05, PANS[6][1] + 0.2);
      for (let k = 1; k < 3; k++) B.line([[gx, gy + k * ch], [gx + 7 * cw, gy + k * ch]], 'w', 4, PANS[6][1] + 0.1, PANS[6][1] + 0.22);
      const t0 = w(9, 'weeks') - 0.1, t1 = w(9, 'stress') + 0.2;
      for (let k = 0; k < 21; k++) { const cx = gx + (k % 7 + 0.5) * cw, cy = gy + (Math.floor(k / 7) + 0.5) * ch, a = lerp(t0, t1, k / 21);
        B.line([[cx - 32, cy - 36], [cx + 32, cy + 36]], 'g', 7, a, a + 0.04); B.line([[cx + 32, cy - 36], [cx - 32, cy + 36]], 'g', 7, a + 0.03, a + 0.07); }
      B.text('0 stress', 540, 1560, 130, 'num', 'g', w(9, 'zero') - 0.1, w(9, 'stress') + 0.25);
    }
    // S8 side by side
    { const B = builder(L, 8);
      B.text('memory', 290, 300, 92, 'title', 'y', PANS[7][1] - 0.2, PANS[7][1] + 0.2);
      B.text('fear', 800, 300, 92, 'title', 'p', PANS[7][1] - 0.05, PANS[7][1] + 0.3);
      B.line([[540, 260], [545, 1080]], 'w', 5, PANS[7][1] - 0.1, PANS[7][1] + 0.3);
      B.line([[200, 1420], [240, 1470], [330, 1360]], 'g', 11, w(10, 'back') - 0.05, w(10, 'back') + 0.15);
      B.text('grew back', 290, 1580, 76, 'label', 'g', w(10, 'grew') - 0.1, w(10, 'back') + 0.2);
      B.line(circ(805, 820, 245, 340, -1.9, TAU - 2.2), 'p', 8, w(11, 'still') - 0.1, w(11, 'big') + 0.15);
      B.text('still big', 800, 1580, 80, 'label', 'p', w(11, 'still') - 0.05, w(11, 'big') + 0.2);
      B.text('heals', 290, 1700, 90, 'title', 'g', w(12, 'heals') - 0.1, w(12, 'heals') + 0.3);
      B.text('stays', 800, 1700, 90, 'title', 'p', w(12, 'stays') - 0.1, w(12, 'stays') + 0.3);
    }
    // S9 loop back: same brain, the question
    { const B = builder(L, 9); brain(B, BR.cx, BR.cy, BR.s, -2, { seed: 41 });
      B.text('MEMORY', 540, 310, 120, 'title', 'y', w(13, 'memory') - 0.15, w(13, 'memory') + 0.3, { rot: -0.02 });
      B.text('or FEAR?', 540, 440, 120, 'title', 'p', w(13, 'or') - 0.05, w(13, 'fear') + 0.3, { rot: -0.02 });
      B.text('which one is winning?', 540, 1500, 72, 'label', 'w', w(13, 'winning') - 0.1, w(13, 'head') + 0.2);
    }
    return L;
  }

  // ---------- per-frame (moving) content ----------
  function dynamic(t, L) {
    // S0 + S9: hippocampus / amygdala (shrink, grow, pulse)
    for (const st of [0, 9]) {
      const B = builder(L, st);
      let hs = 1, as = 1;
      if (st === 0) { hs = lerp(1, 0.72, eio(win(t, w(0, 'almost'), w(0, 'third') + 0.2))); as = lerp(1, 1.4, back(win(t, w(0, 'grow') - 0.05, w(0, 'center')))); }
      else { const m = win(t, w(13, 'memory') - 0.1, w(13, 'memory') + 0.4), f = win(t, w(13, 'fear') - 0.1, w(13, 'fear') + 0.3); hs = 1 + 0.12 * Math.sin(Math.PI * m) ; as = 1.25 + 0.15 * Math.sin(Math.PI * f); }
      const pulse = 1 + 0.04 * Math.sin(t * 6.3);
      hippo(B, BR.cx, BR.cy, BR.s, hs, 'y', -1, 0, { inst: true });
      amyg(B, BR.cx, BR.cy, BR.s, as * pulse, 'p', -1, 0, { inst: true });
      if (st === 0 && t > w(0, 'center')) { const u = win(t, w(0, 'center'), w(0, 'center') + 0.35); B.line(circ(BR.cx + AMY[0] * BR.s, BR.cy + AMY[1] * BR.s, 105, 90, -1.6, -1.6 + TAU * u), 'p', 6, -1, 0, { inst: true }); }
    }
    // S1: scared person, cortisol molecules spreading
    { const B = builder(L, 1);
      const up = eio(win(t, w(1, 'scared') - 0.1, w(1, 'scared') + 0.25));
      person(B, 540, 900, 1.45, t, -1, 0, { inst: true, shake: t > w(1, 'scared'), armsUp: up });
      const d0 = w(1, 'dumps') - 0.05, r = H.rng(77);
      for (let k = 0; k < 26; k++) {
        const ang = r.range(0, TAU), dist = r.range(60, 380), sp = r.range(0.7, 1.3), ox = k % 2 ? 620 : 460;
        const u = eo(win(t, d0 + k * 0.03, d0 + k * 0.03 + 0.9 / sp));
        if (u <= 0) continue;
        const x = ox + Math.cos(ang) * dist * u + Math.sin(t * 2 + k) * 6, y = 900 + Math.sin(ang) * dist * u * 1.5 + Math.cos(t * 2.3 + k) * 6;
        B.line(circ(x, y, 16, 16, 0.5, 0.5 + TAU, 6), 'b', 5, -1, 0, { inst: true, amp: 0.4 });
      }
    }
    // S2: beating heart + ECG
    { const B = builder(L, 2);
      const t0 = w(2, 'heart') - 0.15, rev = win(t, t0, t0 + 0.4);
      const beat = 1 + 0.14 * Math.pow(Math.max(0, Math.sin((t - t0) * 2 * Math.PI * 2.2)), 8);
      const hp = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU; hp.push([300 + 16 * Math.pow(Math.sin(a), 3) * 9 * beat, 520 - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 9 * beat]); }
      if (rev > 0) B.line(hp, 'p', 10, -1, 0, { inst: true, prog: rev });
      if (t > t0) { // ECG scrolls
        const pts = [], ph = (t - t0) * 420;
        for (let x = 520; x <= 980; x += 6) { const q = ((x + ph) % 190) / 190; let y = 0; if (q > 0.4 && q < 0.45) y = -110 * Math.sin((q - 0.4) / 0.05 * Math.PI); else if (q >= 0.45 && q < 0.5) y = 60 * Math.sin((q - 0.45) / 0.05 * Math.PI); pts.push([x, 540 + y]); }
        B.line(pts.slice(0, Math.max(2, Math.floor(pts.length * win(t, t0, t0 + 0.5)))), 'p', 6, -1, 0, { inst: true, amp: 0.3 });
      }
      // muscle flex twitch
      if (t > w(2, 'tight')) { const q = Math.abs(Math.sin((t - w(2, 'tight')) * 18)) * 10; B.line([[880, 820 - q], [900, 800 - q * 1.5]], 'w', 5, -1, 0, { inst: true }); B.line([[950, 860 - q], [985, 850 - q * 1.5]], 'w', 5, -1, 0, { inst: true }); }
      // stopwatch hand
      if (t > w(2, 'great') + 0.1) { const a = -Math.PI / 2 + (t - w(2, 'great')) * 4.2; B.line([[300, 1500], [300 + Math.cos(a) * 90, 1500 + Math.sin(a) * 90]], 'g', 8, -1, 0, { inst: true }); }
    }
    // S3: the toggle tries to go down and snaps back up
    { const B = builder(L, 3);
      const tr = t - w(3, 'never'); const push = tr > 0 ? Math.max(0, Math.sin(tr * 9)) * Math.exp(-0.1 * tr) : 0;
      const y0 = 600 + push * 70;
      if (t > PANS[2][0] + 0.3) B.line(cr([[450, y0], [630, y0], [640, y0 + 10], [640, y0 + 260], [630, y0 + 270], [450, y0 + 270], [440, y0 + 260], [440, y0 + 10]], true, 4), 'y', 9, -1, 0, { inst: true, prog: win(t, PANS[2][0] + 0.3, w(3, 'what') + 0.3) });
      if (t > w(3, 'never')) { const fx = 700 + Math.sin(t * 8) * 6; B.line([[fx + 120, y0 + 180], [fx + 30, y0 + 140]], 'w', 8, -1, 0, { inst: true }); B.line(head([[fx + 120, y0 + 180], [fx + 30, y0 + 140]], 24), 'w', 8, -1, 0, { inst: true }); }
    }
    // S4: two rats, stressed (trembling)
    { const B = builder(L, 4);
      const rv = win(t, w(4, 'stressed') - 0.3, w(4, 'rats') + 0.1);
      const sh = t > w(4, 'stressed') ? Math.sin(t * 40) * 3 : 0;
      if (rv > 0 || t > 13.5) { rat(B, 440 + sh, 820, 1.75, t, -1, 0, { inst: true, prog: Math.max(rv, win(t, 13.3, 13.9)) }); rat(B, 600 - sh, 1100, 1.2, t + 1.3, -1, 0, { inst: true, prog: Math.max(rv, win(t, 13.6, 14.2)) }); }
      if (t > w(4, 'two')) { const a = -Math.PI / 2 + (t - w(4, 'two')) * 7; B.line([[250, 1480], [250 + Math.cos(a) * 80, 1480 + Math.sin(a) * 80]], 'y', 8, -1, 0, { inst: true }); B.line([[250, 1480], [250 + Math.cos(a / 12) * 55, 1480 + Math.sin(a / 12) * 55]], 'w', 9, -1, 0, { inst: true }); }
      if (t > w(4, 'stressed')) [[260, 650], [600, 640]].forEach(([x, y], i) => { const q = Math.sin(t * 20 + i) * 8; B.line([[x, y + q], [x - 20, y - 40 + q]], 'p', 5, -1, 0, { inst: true }); B.line([[x + 30, y - 10 - q], [x + 30, y - 55 - q]], 'p', 5, -1, 0, { inst: true }); });
    }
    // S5: hippocampus neuron shrinks, twigs vanish
    { const B = builder(L, 5);
      const rev = win(t, PANS[4][1] - 0.2, PANS[4][1] + 0.9) + (t < 17 ? 0 : 0);
      const sh = eio(win(t, w(5, 'branches') - 0.1, w(5, 'shrank') + 0.45));
      neuron(B, 540, 1000, 1.3, 505, lerp(1, 0.74, sh), 'y', rev, { cut: sh });
      if (t > w(5, 'nerve') - 0.1) { const u = (t * 0.8) % 1; B.dot(540, 1000 - 260 * u, 7, 'w', -1); }
    }
    // S6: amygdala neuron grows, new twigs sprout; rat jumps
    { const B = builder(L, 6);
      const rev = win(t, PANS[5][1] - 0.2, PANS[5][1] + 0.9);
      const gr = eo(win(t, w(7, 'branches') - 0.05, w(7, 'longer') + 0.3));
      neuron(B, 540, 1000, 0.8, 606, lerp(1, 1.25, gr), 'p', rev, { grow: gr, freshCol: 'w' });
      const j = t - w(8, 'jumpier') + 0.1; const hop = j > 0 ? Math.abs(Math.sin(j * 7)) * 120 * Math.exp(-0.6 * j) : 0;
      if (t > w(8, 'rats') - 0.3) { rat(B, 780, 1560 - hop, 0.7, t, -1, 0, { inst: true, prog: win(t, w(8, 'rats') - 0.3, w(8, 'rats') + 0.1) });
        if (j > 0) { B.line([[640, 1460 - hop], [600, 1420 - hop]], 'w', 5, -1, 0, { inst: true }); B.line([[660, 1420 - hop], [640, 1370 - hop]], 'w', 5, -1, 0, { inst: true }); } }
    }
    // S7: sleeping rat, floating z
    { const B = builder(L, 7);
      if (t > PANS[6][0]) { rat(B, 520, 1230, 0.75, t * 0.3, -1, 0, { inst: true });
        for (let k = 0; k < 3; k++) { const u = ((t * 0.5 + k / 3) % 1); B.text('z', 380 - u * 60, 1130 - u * 160, 50 + u * 30, 'title', 'b', -1, 0, { inst: true }); } }
    }
    // S8: memory neuron regrows; fear neuron stays big
    { const B = builder(L, 8);
      const rev = win(t, PANS[7][1] - 0.25, PANS[7][1] + 0.5);
      const rg = eio(win(t, w(10, 'grew') - 0.1, w(10, 'back') + 0.3));
      neuron(B, 285, 900, 0.66, 505, lerp(0.74, 1, rg), 'y', rev, { cut: 1 - rg, clip: [20, 528] });
      neuron(B, 805, 900, 0.62, 606, 1.25 * (1 + 0.02 * Math.sin(t * 5)), 'p', rev, { grow: 1, freshCol: 'w', clip: [552, 1060] });
    }
    // S9 pointer arrows
    { const B = builder(L, 9);
      const m = win(t, w(13, 'memory') - 0.1, w(13, 'memory') + 0.25), f = win(t, w(13, 'fear') - 0.1, w(13, 'fear') + 0.2);
      if (m > 0) { const a = cubic([730, 1420], [730, 1330], [640, 1160], [568, 1040], 30); B.line(a, 'y', 7, -1, 0, { inst: true, prog: m }); if (m >= 1) B.line(head(a), 'y', 7, -1, 0, { inst: true }); }
      if (f > 0) { const a = cubic([250, 1420], [240, 1330], [300, 1150], [345, 1065], 30); B.line(a, 'p', 7, -1, 0, { inst: true, prog: f }); if (f >= 1) B.line(head(a), 'p', 7, -1, 0, { inst: true }); }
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
    tc.fillStyle = '#2b4538'; tc.fillRect(0, 0, TS, TS);
    const rr = H.rng(12), wrap = (fn) => { for (const dx of [-TS, 0, TS]) for (const dy of [-TS, 0, TS]) { tc.save(); tc.translate(dx, dy); fn(); tc.restore(); } };
    const mot = H.layer(TS, TS), mc = mot.getContext('2d');
    for (let i = 0; i < 40; i++) { const x = rr.range(0, TS), y = rr.range(0, TS), R = rr.range(120, 320), a = rr.range(0.03, 0.07), lightC = rr.chance(0.5);
      for (const dx of [-TS, 0, TS]) for (const dy of [-TS, 0, TS]) { const g = mc.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, R); g.addColorStop(0, lightC ? `rgba(130,160,140,${a})` : `rgba(0,15,8,${a * 1.4})`); g.addColorStop(1, 'rgba(0,0,0,0)'); mc.fillStyle = g; mc.fillRect(x + dx - R, y + dy - R, 2 * R, 2 * R); } }
    tc.drawImage(mot, 0, 0);
    const sm = H.layer(TS, TS), sc = sm.getContext('2d'); sc.lineCap = 'round';
    const swirls = []; for (let i = 0; i < 60; i++) swirls.push([rr.range(0, TS), rr.range(0, TS), rr.range(60, 170), rr.range(0, 6.28), rr.range(0.035, 0.075), rr.range(45, 80), rr.range(0.3, 0.7), rr.range(-0.4, 0.4), rr.range(1.5, 3.5)]);
    for (const dx of [-TS, 0, TS]) for (const dy of [-TS, 0, TS]) swirls.forEach(([x, y, R, a0, al, lw, sq, rot, ext]) => { sc.strokeStyle = `rgba(215,228,215,${al})`; sc.lineWidth = lw; sc.beginPath(); sc.ellipse(x + dx, y + dy, R, R * sq, rot, a0, a0 + ext); sc.stroke(); });
    tc.save(); tc.filter = 'blur(7px)'; tc.drawImage(sm, 0, 0); tc.restore();
    const gl = H.layer(TS, TS), gc = gl.getContext('2d'); gc.fillStyle = gc.strokeStyle = '#e8eee6'; gc.font = '400 46px "Kalam"';
    const ghosts = [['photosynthesis', 120, 160], ['x² + y² = r²', 640, 520], ['Homework p. 41', 200, 980], ['3/4 = 0.75', 760, 1100]];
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
    const near = (it) => Math.abs(ST[it.st][0] - cam[0]) < 1250;
    // slate
    ctx.save(); apply(ctx);
    const x0 = cam[0] - W / z, y0 = cam[1] - HH / z;
    ctx.fillStyle = XC.tilePat || (XC.tilePat = ctx.createPattern(XC.tile, 'repeat')); ctx.fillRect(x0, y0, 2 * W / z, 2 * HH / z);
    ctx.fillStyle = XC.toothPat || (XC.toothPat = ctx.createPattern(XC.tooth, 'repeat')); ctx.fillRect(x0, y0, 2 * W / z, 2 * HH / z);
    ctx.restore();
    { const lit = ctx.createRadialGradient(470, 620, 150, 540, 960, 1300); lit.addColorStop(0, 'rgba(120,150,130,0.10)'); lit.addColorStop(1, 'rgba(0,10,5,0.38)'); ctx.fillStyle = lit; ctx.fillRect(0, 0, W, HH); }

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
        chalkLine(c, wob(seg(it.pts, 2.5), Math.abs(sd) % 89, it.amp ?? 0.6), COL[it.col], it.w * 1.45, Math.abs(sd), pr, 1);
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
    [[300, 96, [242, 242, 236]], [1700, 50, [246, 220, 110]], [3300, 70, [242, 150, 172]], [6200, 44, [150, 205, 238]], [9100, 80, [242, 242, 236]], [11300, 56, [246, 220, 110]]].forEach(([sx, len, col]) => {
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
    H.vignette(ctx, W, HH, 0.38, '0,8,4');
    if (tipS) { // chalk stick in hand
      const [sx, sy] = tipS, ang = 0.8;
      ctx.save(); ctx.save(); ctx.filter = 'blur(8px)'; ctx.fillStyle = 'rgba(0,10,5,0.4)'; ctx.translate(sx + 22, sy + 26); ctx.rotate(ang); ctx.fillRect(6, -10, 120, 20); ctx.restore();
      ctx.translate(sx, sy); ctx.rotate(ang);
      const g2 = ctx.createLinearGradient(0, -11, 0, 11); g2.addColorStop(0, '#ffffff'); g2.addColorStop(0.45, '#ecece4'); g2.addColorStop(1, '#a9aaa2');
      ctx.fillStyle = g2; ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(9, -11); ctx.lineTo(126, -11); ctx.lineTo(126, 11); ctx.lineTo(9, 11); ctx.lineTo(0, 6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.ellipse(126, 0, 4, 11, 0, 0, TAU); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function scoreSound(k) {
    const scratch = (a, b) => { for (let x = a; x < b; x += 0.11) k.play('stroke', x, { gain: 0.3, minor: true }); };
    k.noise(0, { dur: DURATION, color: 'pink', filter: 'lowpass', f: 900, gain: 0.02, a: 0.4 });
    // hook
    k.play('erase', 1.5, { gain: 0.45, dur: 0.4 });
    scratch(w(0, 'memory'), w(0, 'wiring') + 0.3); k.play('pop', w(0, 'third'), { gain: 0.4, f: 420 });
    k.play('riser', w(0, 'grow') - 0.4, { dur: 0.5, gain: 0.25 }); k.play('thud', w(0, 'fear'), { gain: 0.55 }); scratch(w(0, 'fear'), w(0, 'center') + 0.2);
    PANS.forEach(([a, b]) => k.play('whoosh', a, { dur: b - a + 0.1, gain: 0.32 }));
    // cortisol
    k.play('impact', w(1, 'scared') - 0.03, { gain: 0.5 }); scratch(w(1, 'body'), w(1, 'body') + 0.5);
    for (let i = 0; i < 10; i++) k.play('pop', w(1, 'dumps') + i * 0.07, { gain: 0.15, f: 500 + i * 40, minor: true });
    scratch(w(1, 'cortisol'), w(1, 'cortisol') + 0.45);
    // heart / muscles / minute
    for (let i = 0; i < 6; i++) k.play('thud', w(2, 'heart') - 0.15 + i * 0.4545, { gain: 0.35, minor: true });
    scratch(w(2, 'muscles') - 0.1, w(2, 'tight') + 0.3);
    for (let i = 0; i < 6; i++) k.play('tick', w(2, 'great') + 0.1 + i * 0.15, { gain: 0.25, minor: true });
    k.play('ding', w(2, 'minute') + 0.3, { f: 'E5', gain: 0.18 });
    // switch
    scratch(w(3, 'what') - 0.2, w(3, 'it') + 0.1);
    for (let i = 0; i < 4; i++) k.play('click', w(3, 'never') + i * 0.35, { gain: 0.5 });
    k.play('error', w(3, 'off'), { gain: 0.25 });
    // rats
    scratch(w(4, 'scientists') - 0.05, w(4, 'india') + 0.25); scratch(w(4, 'stressed') - 0.3, w(4, 'rats') + 0.1);
    for (let i = 0; i < 10; i++) k.play('tick', lerp(w(4, 'ten') - 0.15, w(4, 'days') + 0.35, i / 10), { gain: 0.3, f: 3200, minor: true });
    // hippocampus
    scratch(w(5, 'hippocampus') - 0.1, w(5, 'hippocampus') + 0.6);
    k.play('swish', w(5, 'shrank') - 0.1, { dur: 0.5, gain: 0.3 }); k.play('stamp', w(5, 'shrank') + 0.25, { gain: 0.55 });
    // amygdala
    scratch(w(6, 'amygdala') - 0.1, w(6, 'amygdala') + 0.5);
    k.play('riser', w(7, 'branches') - 0.2, { dur: 0.8, gain: 0.25 }); k.play('stamp', w(7, 'quarter') + 0.1, { gain: 0.6 });
    k.play('thud', w(8, 'jumpier') - 0.05, { gain: 0.5 }); k.play('pop', w(8, 'jumpier') + 0.25, { gain: 0.3 });
    // three weeks
    for (let i = 0; i < 21; i++) k.play('stroke', lerp(w(9, 'weeks') - 0.1, w(9, 'stress') + 0.2, i / 21), { gain: 0.22, minor: true });
    k.play('ding', w(9, 'zero'), { f: 'C5', gain: 0.15 });
    // side by side
    k.play('success', w(10, 'back'), { gain: 0.3 });
    scratch(w(11, 'still'), w(11, 'big') + 0.2); k.play('thud', w(11, 'big'), { gain: 0.45 });
    scratch(w(12, 'heals') - 0.1, w(12, 'heals') + 0.3); scratch(w(12, 'stays') - 0.1, w(12, 'stays') + 0.3);
    // question
    scratch(w(13, 'memory') - 0.15, w(13, 'memory') + 0.3); scratch(w(13, 'or') - 0.05, w(13, 'fear') + 0.3);
    k.play('pop', w(13, 'fear') + 0.2, { gain: 0.4 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W; window.VIDEO_H = HH;
})();
