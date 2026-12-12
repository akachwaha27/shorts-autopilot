// ===== One-line Drawing (warm paper, warm-black ink, one blue accent for the water drop), vertical 1080x1920:
// "Why doesn't a cockroach die when you take its head off?" =====
// Look: a single confident ink line on warm white paper; the pen is never drawn, only its soft shadow; no fills;
// scenes don't cut: the camera travels along the paper and the line runs ahead into the next drawing.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { document.fonts.load('700 120px "Caveat"', 'AaZz09?!.'); } catch (e) { /* render anyway */ }

  // ---------- BEATS: phrases.json from the Kokoro voiceover ----------
  const P = [{"s":0.25,"e":2.8,"text":"Why doesn't a cockroach die when you take its head off?","words":[["why",0.25],["doesnt",0.43],["a",0.78],["cockroach",0.84],["die",1.38],["when",1.56],["you",1.79],["take",1.97],["its",2.21],["head",2.39],["off",2.63]]},{"s":3.32,"e":5.28,"text":"It just keeps walking. For about a week.","words":[["it",3.32],["just",3.44],["keeps",3.69],["walking",4.01],["for",4.45],["about",4.64],["a",4.96],["week",5.02]]},{"s":5.46,"e":7.21,"text":"You breathe through your nose and mouth.","words":[["you",5.46],["breathe",5.62],["through",5.99],["your",6.36],["nose",6.57],["and",6.78],["mouth",6.94]]},{"s":8.2,"e":8.95,"text":"It doesn't.","words":[["it",8.2],["doesnt",8.39]]},{"s":9.21,"e":11.73,"text":"It breathes through tiny holes along its sides.","words":[["it",9.21],["breathes",9.34],["through",9.86],["tiny",10.31],["holes",10.57],["along",10.89],["its",11.21],["sides",11.4]]},{"s":12.07,"e":15.63,"text":"Its blood isn't pumped hard like yours, so the neck just clots shut.","words":[["its",12.07],["blood",12.27],["isnt",12.61],["pumped",12.87],["hard",13.28],["like",13.55],["yours",13.82],["so",14.15],["the",14.29],["neck",14.49],["just",14.76],["clots",15.03],["shut",15.36]]},{"s":15.77,"e":19.33,"text":"And its legs are run by mini brains in every body segment.","words":[["and",15.77],["its",16.0],["legs",16.23],["are",16.54],["run",16.78],["by",17.01],["mini",17.16],["brains",17.47],["in",17.94],["every",18.09],["body",18.48],["segment",18.79]]},{"s":19.61,"e":22.8,"text":"Even the head, all alone, waves its antennae for hours.","words":[["even",19.61],["the",19.91],["head",20.13],["all",20.42],["alone",20.65],["waves",21.02],["its",21.39],["antennae",21.61],["for",22.2],["hours",22.43]]},{"s":23.68,"e":25.11,"text":"So what finally kills it?","words":[["so",23.68],["what",23.82],["finally",24.1],["kills",24.61],["it",24.96]]},{"s":25.7,"e":27.53,"text":"Thirst. No mouth, no water.","words":[["thirst",25.7],["no",26.25],["mouth",26.43],["no",26.89],["water",27.07]]},{"s":27.7,"e":30.47,"text":"So be honest. Would you still chase one with a shoe?","words":[["so",27.7],["be",27.84],["honest",27.98],["would",28.4],["you",28.74],["still",28.95],["chase",29.3],["one",29.64],["with",29.85],["a",30.13],["shoe",30.2]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 1) => { const xs = P[i].words.filter((q) => q[0] === word); if (xs.length < n) throw new Error('no word ' + word + ' in ' + i); return xs[n - 1][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);

  const PAPER = [244, 239, 228], INK = [29, 26, 23], BLUE = [46, 104, 168];
  const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const NZ = H.makeNoise(11);
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EIO = (t, a, b) => H.ease.inOut(ph(t, a, b));

  // ---------- geometry helpers (point arrays in local units) ----------
  const ellP = (cx, cy, rx, ry, a0 = 0, a1 = TAU, n = 64, rot = 0) => { const o = [], c = Math.cos(rot), s = Math.sin(rot); for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, x = Math.cos(a) * rx, y = Math.sin(a) * ry; o.push([cx + x * c - y * s, cy + x * s + y * c]); } return o; };
  const bez = (p0, p1, p2, p3, n = 28) => { const o = []; for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u; o.push([v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]); } return o; };
  const lineP = (a, b, n = 12) => { const o = []; for (let i = 0; i <= n; i++) o.push([H.lerp(a[0], b[0], i / n), H.lerp(a[1], b[1], i / n)]); return o; };
  // Catmull-Rom through points
  const cr = (pts, seg = 10) => { const o = []; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]; for (let j = 0; j < seg; j++) { const u = j / seg, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * u3))); } } o.push(pts[pts.length - 1]); return o; };
  // hand wobble: tiny perpendicular drift along the stroke, seeded (same every frame)
  const wob = (pts, seed, amp = 2.2) => { let s = 0; return pts.map((p, i) => { if (i) s += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]); const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, d = NZ.n2(s / 70 + seed * 3.1, seed) * amp; return [p[0] - dy / l * d, p[1] + dx / l * d]; }); };
  const tf = (pts, x, y, s, r = 0) => { const c = Math.cos(r), sn = Math.sin(r); return pts.map((p) => [x + s * (p[0] * c - p[1] * sn), y + s * (p[0] * sn + p[1] * c)]); };
  const lenOf = (pts) => { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; };

  // ---------- the ink: a filled polygon around the path, width from pressure + noise, tapered ends, soft bleed ----------
  let PEN = null; // pen tip of the stroke being drawn this frame (for the pen shadow)
  function ink(ctx, pts, o = {}) {
    if (!pts || pts.length < 2) return;
    const head = o.head == null ? 1 : o.head; if (head <= 0) return;
    const wd = o.w || 7, col = o.col || INK, seed = o.seed || 0;
    const n = pts.length, S = [0]; for (let i = 1; i < n; i++) S.push(S[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const L = S[n - 1], cut = L * head;
    const q = [], s2 = [];
    for (let i = 0; i < n; i++) { if (S[i] <= cut) { q.push(pts[i]); s2.push(S[i]); } else { const f = (cut - S[i - 1]) / (S[i] - S[i - 1] || 1); q.push([H.lerp(pts[i - 1][0], pts[i][0], f), H.lerp(pts[i - 1][1], pts[i][1], f)]); s2.push(cut); break; } }
    if (q.length < 2) return;
    const m = q.length, L2 = s2[m - 1];
    const wAt = (i) => { const s = s2[i]; let k = wd * (0.86 + 0.28 * (NZ.n2(s / 26 + seed * 7.7, 3.3) + 0.5)); const te = Math.min(s, (head < 1 ? 1e9 : L2 - s)); k *= 0.55 + 0.45 * H.clamp(te / 16); if (head < 1 && L2 - s < 8) k *= 0.8; return Math.max(1.2, k); };
    const nx = [], ny = [];
    for (let i = 0; i < m; i++) { const a = q[Math.max(0, i - 1)], b = q[Math.min(m - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; nx.push(-dy / l); ny.push(dx / l); }
    const poly = (sc) => { ctx.beginPath(); for (let i = 0; i < m; i++) { const r = wAt(i) * sc / 2; ctx.lineTo(q[i][0] + nx[i] * r, q[i][1] + ny[i] * r); } for (let i = m - 1; i >= 0; i--) { const r = wAt(i) * sc / 2; ctx.lineTo(q[i][0] - nx[i] * r, q[i][1] - ny[i] * r); } ctx.closePath(); };
    const a = o.alpha == null ? 0.95 : o.alpha;
    const c = [H.lerp(PAPER[0], col[0], a), H.lerp(PAPER[1], col[1], a), H.lerp(PAPER[2], col[2], a)];
    ctx.save();
    ctx.globalAlpha = 0.13; poly(1.9); ctx.fillStyle = rgb(c); ctx.fill(); // bleed into the fibres
    ctx.globalAlpha = 1; poly(1); ctx.fill();
    for (const i of [0, m - 1]) { ctx.beginPath(); ctx.arc(q[i][0], q[i][1], wAt(i) / 2, 0, TAU); ctx.fill(); }
    ctx.restore();
    if (head < 1) PEN = q[m - 1];
  }
  // draw a list of strokes as ONE line being drawn: p in [0,1] over their total length
  function inkSeq(ctx, strokes, p, o = {}) {
    if (p <= 0) return; const Ls = strokes.map(lenOf), T = Ls.reduce((a, b) => a + b, 0); let acc = 0; const cut = T * H.clamp(p);
    strokes.forEach((s, i) => { const h = H.clamp((cut - acc) / (Ls[i] || 1)); acc += Ls[i]; if (h > 0) ink(ctx, s, { ...o, seed: (o.seed || 0) + i, head: h }); });
  }
  // the pen is never drawn: a soft shadow wedge from the nib to the lower right, and a tiny contact dot
  function penShadow(ctx, p) {
    if (!p) return; ctx.save(); ctx.translate(p[0], p[1]);
    const g = ctx.createLinearGradient(0, 0, 150, 210); g.addColorStop(0, 'rgba(40,32,24,0.20)'); g.addColorStop(1, 'rgba(40,32,24,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(4, 2); ctx.lineTo(70, 190); ctx.lineTo(150, 150); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(29,26,23,0.5)'; ctx.beginPath(); ctx.arc(0, 0, 3, 0, TAU); ctx.fill(); ctx.restore();
  }

  // ---------- the cockroach, seen from above (head up), as strokes in local units (~1060 tall at s=1) ----------
  // o.walk 0..1 leg swing, o.tw walking clock, o.head 'on'|'off', o.ant antenna sway amount
  function legStrokes(side, i, phase, amp) {
    const att = [[100, -120], [122, 8], [118, 120]][i], fl = [120, 132, 150][i], tl = [150, 175, 235][i];
    const base = [-0.62, 0.12, 0.78][i], bend = [-0.85, -0.25, 0.45][i];
    const grpA = (side > 0) === (i !== 1);
    const sw = amp * Math.sin(phase + (grpA ? 0 : Math.PI));
    const th = base + sw * 0.32, th2 = th + bend + sw * 0.18;
    const x0 = att[0] * side, y0 = att[1];
    const kx = x0 + Math.cos(th) * fl * side, ky = y0 + Math.sin(th) * fl;
    const tx = kx + Math.cos(th2) * tl * side, ty = ky + Math.sin(th2) * tl;
    const femur = bez([x0, y0], [H.lerp(x0, kx, 0.35), H.lerp(y0, ky, 0.35) - 8], [H.lerp(x0, kx, 0.7), H.lerp(y0, ky, 0.7) - 6], [kx, ky], 10);
    const tibia = bez([kx, ky], [H.lerp(kx, tx, 0.4), H.lerp(ky, ty, 0.4) + 4], [H.lerp(kx, tx, 0.75), H.lerp(ky, ty, 0.75) + 2], [tx, ty], 12);
    // two little spines on the tibia (the roach's signature bristles)
    const sp = [0.35, 0.65].map((f) => { const bx = H.lerp(kx, tx, f), by = H.lerp(ky, ty, f), nx = -(ty - ky), ny = (tx - kx) * 1, l = Math.hypot(nx, ny) || 1; return lineP([bx, by], [bx + nx / l * 22 * side * -1 + (tx - kx) / tl * 10, by + ny / l * 22 * side * -1 + (ty - ky) / tl * 10], 3); });
    return [femur, tibia, ...sp];
  }
  function headStrokes(t, o = {}) {
    const sway = o.ant == null ? 1 : o.ant, out = [];
    out.push(cr([[0, -305], [34, -296], [56, -265], [52, -232], [26, -214], [0, -210], [-26, -214], [-52, -232], [-56, -265], [-34, -296], [0, -305]], 6));
    out.push(ellP(-33, -262, 14, 22, 0, TAU, 20, 0.35)); out.push(ellP(33, -262, 14, 22, 0, TAU, 20, -0.35));
    for (const sd of [-1, 1]) {
      const a = Math.sin(t * 2.1 + (sd > 0 ? 0 : 1.7)) * 0.5 * sway + Math.sin(t * 5.3 + sd) * 0.12 * sway;
      const tip = [sd * (250 + 70 * a), -590 + 60 * Math.abs(a) - 40 * a * sd];
      out.push(bez([sd * 16, -300], [sd * 30, -430], [sd * (100 + 80 * a), -560], tip, 34));
    }
    return out;
  }
  function roachStrokes(t, o = {}) {
    const out = [], ph_ = (o.tw == null ? t : o.tw) * 11, amp = o.walk == null ? 1 : o.walk;
    out.push(ellP(0, -152, 128, 94, 0, TAU, 72)); // pronotum (the shield)
    out.push(bez([-38, -178], [-50, -150], [-44, -112], [-26, -96], 10)); out.push(bez([38, -178], [50, -150], [44, -112], [26, -96], 10)); // its two dark stripes, as lines
    out.push(ellP(0, 140, 134, 258, -0.86, TAU - 2.28, 90)); // wings
    out.push(bez([0, -54], [6, 90], [-4, 260], [4, 392], 20)); // wing split
    for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) out.push(...legStrokes(sd, i, ph_, amp));
    for (const sd of [-1, 1]) out.push(bez([sd * 28, 386], [sd * 36, 408], [sd * 48, 428], [sd * 64, 452], 8)); // cerci
    if (o.head !== 'off') out.push(...headStrokes(t, o));
    return out;
  }
  // a neck seen from above once the head is gone: a small oval opening at the front of the shield
  const neckP = () => ellP(0, -236, 44, 17, 0, TAU, 30);
  function drawRoach(ctx, t, x, y, s, r, o = {}) {
    const st = roachStrokes(t, o).map((p, i) => wob(tf(p, x, y, s, r), i + 1, 1.8));
    if (o.p != null && o.p < 1) inkSeq(ctx, st, o.p, { w: (o.w || 7.5) }); else st.forEach((p, i) => ink(ctx, p, { w: o.w || 7.5, seed: i }));
    if (o.head === 'off') {
      ink(ctx, wob(tf(neckP(), x, y, s, r), 40, 1), { w: (o.w || 7.5) * 0.85, head: o.neckP == null ? 1 : o.neckP });
      if (o.ghost !== false) { const gp = tf(ellP(0, -262, 60, 50, 0, TAU, 72), x, y, s, r), a = o.p == null ? 1 : H.clamp(o.p * 2 - 1); // a dotted outline where the head used to be
        for (let i = 0; i < 72; i += 6) ink(ctx, gp.slice(i, i + 3), { w: (o.w || 7.5) * 0.7, alpha: 0.55 * a, seed: 41 + i }); }
    }
  }
  function drawHead(ctx, t, x, y, s, r, o = {}) {
    // head on its own, centred on its middle (local -258)
    headStrokes(t, o).map((p, i) => wob(tf(p.map((q) => [q[0], q[1] + 258]), x, y, s, r), 60 + i, 1.6)).forEach((p, i) => ink(ctx, p, { w: o.w || 7.5, seed: 60 + i, head: o.p == null ? 1 : H.clamp(o.p * 1.2 - i * 0.04) }));
  }

  // ---------- a human profile (facing right), one line ----------
  const FACE = cr([[-170, -330], [-40, -372], [70, -318], [104, -230], [100, -150], [112, -118], [172, -38], [158, -18], [116, -14], [128, 14], [110, 34], [128, 56], [114, 76], [106, 128], [70, 164], [10, 170], [-6, 250], [-8, 360]], 9);
  const EAR = cr([[-62, -120], [-40, -148], [-14, -126], [-22, -86], [-44, -70]], 8);

  // ---------- stations on one long sheet of paper (world coords) and the camera ----------
  const ST = [
    { id: 'hook', x: 0, y: 0 }, { id: 'week', x: 1150, y: 0 }, { id: 'breathe', x: 2300, y: 0 }, { id: 'holes', x: 3450, y: 0 },
    { id: 'blood', x: 4600, y: 0 }, { id: 'nerves', x: 5750, y: 0 }, { id: 'head', x: 6900, y: 0 }, { id: 'thirst', x: 8050, y: 0 }, { id: 'shoe', x: 9200, y: 0 },
  ];
  const AT = {
    week: w(1, 'it'), breathe: w(2, 'you'), holes: w(3, 'it') - 0.25, blood: w(5, 'its') - 0.22, nerves: w(6, 'and') - 0.2,
    head: w(7, 'even') - 0.22, thirst: w(8, 'so') - 0.22, shoe: w(10, 'so') - 0.2,
  };
  const PAN = 0.42;
  const ARR = ST.map((s) => (s.id === 'hook' ? 0 : AT[s.id]));
  const GY = 560; // the ground line under each drawing (relative y)
  function camAt(t) {
    let i = 0; while (i < ST.length - 1 && t >= ARR[i + 1] - PAN) i++;
    let cx = ST[i].x, cy = ST[i].y;
    if (i < ST.length - 1) { const u = EIO(t, ARR[i + 1] - PAN, ARR[i + 1]); cx = H.lerp(cx, ST[i + 1].x, u); cy = H.lerp(cy, ST[i + 1].y, u); if (u >= 1) i++; }
    const since = t - (ARR[i] || 0);
    const z = 1.0 + 0.045 * H.clamp(since / 3.5) + (ST[i].id === 'hook' ? 0.02 : 0);
    const dx = Math.sin(t * 0.55) * 14 + NZ.n2(t * 0.3, 5) * 10, dy = Math.cos(t * 0.43) * 10;
    const roll = Math.sin(t * 0.37) * 0.012;
    return { cx: cx + dx, cy: cy + dy, z, roll, i };
  }

  // the pen runs ahead: a connector from each ground line to the next, drawn during the pan
  const CONN = ST.slice(1).map((b, k) => {
    const a = ST[k], p0 = [a.x + 430, a.y + GY], p1 = [b.x - 430, b.y + GY];
    const dy = p1[1] - p0[1];
    const pts = dy === 0 ? bez(p0, [p0[0] + 120, p0[1] + 40], [p1[0] - 120, p1[1] - 40], p1, 30) : bez(p0, [p0[0] + 320, p0[1]], [p1[0] - 320, p1[1]], p1, 40);
    return { pts: wob(pts, 200 + k, 3), t0: ARR[k + 1] - PAN - 0.1, t1: ARR[k + 1] + 0.05 };
  });
  const GROUND = ST.map((s, k) => wob(bez([s.x - 430, s.y + GY], [s.x - 150, s.y + GY + 10], [s.x + 150, s.y + GY - 8], [s.x + 430, s.y + GY], 40), 300 + k, 2.5));

  // ---------- the scenes (each draws in world coords around its station) ----------
  const SC = {};
  // 0: hook — the finished roach, head on, already scuttling; the head pops off on "off"
  SC.hook = (ctx, t) => {
    const s = 1.0, x = 0, y = 70;
    const off = w(0, 'off') - 0.08, u = EO(t, off, off + 0.55);
    const hopX = Math.sin(t * 8) * 3;
    drawRoach(ctx, t, x + hopX, y, s, -0.04, { head: u > 0 ? 'off' : 'on', walk: 0.9, ghost: false });
    if (u > 0) { // the head slides away up and to the right, still twitching
      const hx = x + 6 + u * 250, hy = y - 258 * s - u * 120 + Math.sin(u * Math.PI) * -40;
      drawHead(ctx, t, hx, hy, s, -0.04 + u * 0.7, { ant: 1.6 });
      if (u < 1) for (let k = 0; k < 3; k++) { const a = -2.3 + k * 0.35; ink(ctx, lineP([hx - 90 + Math.cos(a) * 40, hy + 40 + Math.sin(a) * 40], [hx - 90 + Math.cos(a) * (70 + 60 * (1 - u)), hy + 40 + Math.sin(a) * (70 + 60 * (1 - u))], 4), { w: 5, alpha: 0.8 * (1 - u) }); }
    }
  };
  // 1: still walking for about a week — the headless roach walks along a line of seven day ticks
  const dayT = (k) => w(1, 'for') - 0.12 + k * 0.1;
  SC.week = (ctx, t) => {
    const u = EIO(t, AT.week - 0.2, w(1, 'week') + 0.5);
    const rx = H.lerp(-260, 220, u);
    // the days: a timeline under the walk, ticks 1..7 drawn one by one
    const ty = 360;
    ink(ctx, wob(lineP([-430, ty], [430, ty], 30), 9, 2), { w: 6, head: EO(t, AT.week - 0.45, AT.week + 0.1) });
    ctx.save(); ctx.font = '700 64px "Caveat"'; ctx.textAlign = 'center'; ctx.fillStyle = rgb(INK, 0.9);
    for (let k = 0; k < 7; k++) {
      const kx = -360 + k * 120, a = EO(t, dayT(k), dayT(k) + 0.15);
      if (a <= 0) continue;
      ink(ctx, lineP([kx, ty - 24 * a], [kx, ty + 24 * a], 4), { w: 6, seed: k });
      ctx.globalAlpha = a; ctx.fillText(String(k + 1), kx, ty + 90); ctx.globalAlpha = 1;
    }
    ctx.restore();
    // "day" written once at the left end
    ctx.save(); ctx.font = '700 58px "Caveat"'; ctx.textAlign = 'left'; ctx.fillStyle = rgb(INK, 0.75 * EO(t, dayT(0) - 0.1, dayT(0) + 0.2)); ctx.fillText('days', -430, ty + 160); ctx.restore();
    drawRoach(ctx, t, rx, -80 + Math.sin(t * 9) * 3, 0.78, 1.57, { head: 'off', walk: 1, tw: t });
  };
  // 2: you breathe through your nose and mouth — a profile with breath curls
  SC.breathe = (ctx, t) => {
    const p = EO(t, AT.breathe - 0.45, AT.breathe + 0.35);
    const sx = -80, sy = -60, s = 1.55;
    inkSeq(ctx, [wob(tf(FACE, sx, sy, s), 70, 2), wob(tf(EAR, sx, sy, s), 71, 1.5)], p, { w: 8 });
    // eye: a calm closed arc that blinks open
    const blink = (Math.sin(t * 1.7) > 0.93) ? 0.2 : 1;
    if (p > 0.6) ink(ctx, wob(tf(ellP(52, -150, 22, 10 * blink, Math.PI * 1.05, Math.PI * 1.95, 14), sx, sy, s), 72, 0.8), { w: 7 });
    // breath: curls out of the nose (on 'nose') and the mouth (on 'mouth'), looping
    const curl = (bx, by, t0, k) => { if (t < t0) return; const cyc = ((t - t0) % 1.4) / 1.4; const len = 0.25 + 0.75 * H.ease.out(H.clamp(cyc * 1.6));
      const pts = []; for (let i = 0; i <= 40; i++) { const f = i / 40; pts.push([bx + f * 260, by + Math.sin(f * 9 + t * 3 + k) * 18 * f - f * 30]); }
      ink(ctx, wob(tf(pts, sx, sy, s * 0.62 + 0.38), 80 + k, 1), { w: 5, head: len, alpha: 0.85 * (1 - H.clamp((cyc - 0.75) * 4)) }); };
    curl(180, -40, w(2, 'nose') - 0.15, 0); curl(140, 40, w(2, 'mouth') - 0.15, 1);
    // "It doesn't." — a small roach scuttles in under the chin on that line (it has no nose to breathe with)
    const dt = w(3, 'it') - 0.35;

  };
  // 3: it breathes through tiny holes along its sides — spiracles pop in, air flows in, tubes branch inside
  const HOLES = []; [-112, -40, 50, 130, 205, 270, 330].forEach((y, k) => { const half = k === 0 ? 124 : Math.sqrt(Math.max(0, 1 - Math.pow((y - 140) / 258, 2))) * 134; HOLES.push([half - 22, y], [-(half - 22), y]); });
  SC.holes = (ctx, t) => {
    const s = 1.12, x = 0, y = -40, p = EO(t, AT.holes - 0.5, AT.holes + 0.3);
    drawRoach(ctx, t, x, y, s, 0, { head: 'off', walk: 0.35, p, neckP: p });
    // abdomen segment lines (seen through), drawn on 'breathes'
    const segT = w(4, 'breathes') - 0.1;
    [50, 130, 205, 270, 330].forEach((sy_, k) => { const half = Math.sqrt(Math.max(0, 1 - Math.pow((sy_ - 140) / 258, 2))) * 134 - 8; ink(ctx, wob(tf(bez([-half, sy_], [-half * 0.4, sy_ + 14], [half * 0.4, sy_ + 14], [half, sy_], 16), x, y, s), 120 + k, 1), { w: 4.5, alpha: 0.55, head: EO(t, segT + k * 0.06, segT + k * 0.06 + 0.3) }); });
    // the holes
    const ht = w(4, 'tiny') - 0.1;
    HOLES.forEach((hp, k) => { const a = EO(t, ht + k * 0.06, ht + k * 0.06 + 0.2); if (a <= 0) return; const [hx, hy] = tf([hp], x, y, s)[0]; const r = 15 * H.ease.back(a);
      ink(ctx, ellP(hx, hy, r, r * 0.8, 0, TAU, 18), { w: 5.5, seed: 140 + k });
      // air: little curls flowing into each hole from outside (loop)
      if (t > ht + 0.3) { const sd = hp[0] > 0 ? 1 : -1, cyc = ((t - ht + k * 0.21) % 1.1) / 1.1; const ox = hx + sd * (150 - 120 * cyc), pts = [];
        for (let i = 0; i <= 14; i++) { const f = i / 14; pts.push([ox + sd * f * 70, hy + Math.sin(f * 7 + k) * 7]); }
        ink(ctx, pts, { w: 4, alpha: 0.7 * Math.sin(cyc * Math.PI), seed: 160 + k }); }
    });
    // breathing tubes branch inward from the holes on 'along its sides'
    const bt = w(4, 'along') - 0.1;
    HOLES.forEach((hp, k) => { const sd = hp[0] > 0 ? 1 : -1, br = bez(hp, [hp[0] - sd * 40, hp[1] + 10], [hp[0] - sd * 60, hp[1] - 20], [sd * 18, hp[1] - 6], 14);
      ink(ctx, wob(tf(br, x, y, s), 180 + k, 1), { w: 3.6, alpha: 0.6, head: EO(t, bt + k * 0.04, bt + k * 0.04 + 0.45) }); });
  };
  // 4: low-pressure blood, a neck that just clots shut — close-up on the front of the headless roach
  SC.blood = (ctx, t) => {
    const s = 1.45, x = 0, y = 250, p = EO(t, AT.blood - 0.45, AT.blood + 0.25);
    drawRoach(ctx, t, x, y, s, 0, { head: 'off', walk: 0.25, p, w: 8, neckP: p });
    // its heart: a long tube down the back with a slow, lazy bulge travelling along it
    const tt = w(5, 'blood') - 0.1, ta = EO(t, tt, tt + 0.45);
    const tube = []; for (let i = 0; i <= 40; i++) { const f = i / 40, yy = H.lerp(-90, 300, f), wave = 12 + 18 * Math.exp(-Math.pow(((f - ((t * 0.45) % 1.3)) * 6), 2)); tube.push([wave, yy]); }
    const tube2 = tube.map((q) => [-q[0], q[1]]);
    ink(ctx, wob(tf(tube, x, y, s), 190, 0.8), { w: 5.5, head: ta, alpha: 0.75 }); ink(ctx, wob(tf(tube2, x, y, s), 191, 0.8), { w: 5.5, head: ta, alpha: 0.75 });
    // "like yours": a human heart in the corner, beating fast
    const ht = w(5, 'like') - 0.25;
    if (t > ht) { const a = EO(t, ht, ht + 0.4), beat = 1 + 0.09 * Math.pow(Math.max(0, Math.sin((t - ht) * TAU * 1.6)), 6);
      const heart = cr([[0, 60], [-60, 0], [-70, -45], [-40, -72], [0, -50], [40, -72], [70, -45], [60, 0], [0, 60]], 8).map((q) => [q[0] * beat, q[1] * beat]);
      ink(ctx, wob(tf(heart, -300, -560, 1.25), 195, 1), { w: 7, head: a });
      if (a >= 1) for (let k = 0; k < 2; k++) { const ph2 = ((t - ht) * 1.6 + k * 0.5) % 1; ink(ctx, lineP([-300 + 110 + ph2 * 30, -600 - k * 30], [-300 + 140 + ph2 * 50, -610 - k * 34], 3), { w: 4.5, alpha: 0.8 * (1 - ph2) }); } }
    // "clots shut": a zig-zag seal stitched across the neck opening
    const ct = w(5, 'clots') - 0.1;
    const zz = []; for (let i = 0; i <= 10; i++) zz.push([-36 + i * 7.2, -236 + (i % 2 ? -9 : 9)]);
    ink(ctx, wob(tf(zz.map((q) => [q[0] * 1.15, -236 + (q[1] + 236) * 1.8]), x, y, s), 197, 0.5), { w: 7.5, head: EO(t, ct, ct + 0.45) });
  };
  // 5: legs run by mini brains in every body segment — a nerve cord with knots that fire, legs answering
  const GANG = [-150, -60, 20, 110, 190, 255, 315];
  SC.nerves = (ctx, t) => {
    const s = 1.0, x = 0, y = -40, p = EO(t, AT.nerves - 0.45, AT.nerves + 0.3);
    drawRoach(ctx, t, x, y, s, 0, { head: 'off', walk: 1, p, neckP: p });
    const ct = w(6, 'legs') - 0.1;
    ink(ctx, wob(tf(bez([0, -210], [6, 0], [-6, 200], [0, 350], 30), x, y, s), 210, 1), { w: 5, head: EO(t, ct, ct + 0.7) });
    const gt = w(6, 'mini') - 0.1;
    GANG.forEach((gy, k) => {
      const a = EO(t, gt + k * 0.2, gt + k * 0.2 + 0.18); if (a <= 0) return;
      const r = 17 * H.ease.back(a);
      ink(ctx, ellP(0, gy + y, r * 1.25, r, 0, TAU, 20), { w: 6, seed: 220 + k });
      // fire: little spark ticks around each knot, in turn
      const f = ((t - gt - k * 0.2) % 1.4); if (f > 0 && f < 0.35) for (let j = 0; j < 4; j++) { const an = j * TAU / 4 + 0.6, r0 = 30, r1 = 30 + 26 * Math.sin(f / 0.35 * Math.PI); ink(ctx, lineP([Math.cos(an) * r0, gy + y + Math.sin(an) * r0], [Math.cos(an) * r1, gy + y + Math.sin(an) * r1], 3), { w: 4, seed: 230 + j }); }
      // the three leg knots send a nerve to their legs
      if (k >= 0 && k <= 2) { const ay = [-120, 8, 120][k], ax = [100, 122, 118][k];
        for (const sd of [-1, 1]) ink(ctx, wob(lineP([sd * 18, gy + y + 4], [sd * ax, ay + y], 10), 240 + k + sd, 1), { w: 3.6, alpha: 0.7, head: a }); }
    });
  };
  // 6: the head, all alone, waves its antennae for hours — with a clock whose hands race
  SC.head = (ctx, t) => {
    const p = EO(t, AT.head - 0.45, AT.head + 0.35);
    drawHead(ctx, t, -110, 150, 1.9, 0, { ant: 1.4, p, w: 8 });
    const ct = w(7, 'for') - 0.25, a = EO(t, ct, ct + 0.4);
    if (a > 0) { const cx = 250, cy = 330, R = 135;
      ink(ctx, wob(ellP(cx, cy, R, R, -Math.PI / 2, -Math.PI / 2 + TAU, 60), 250, 1.5), { w: 7, head: a });
      for (let k = 0; k < 12; k++) { const an = k / 12 * TAU; if (a > k / 12) ink(ctx, lineP([cx + Math.cos(an) * R * 0.82, cy + Math.sin(an) * R * 0.82], [cx + Math.cos(an) * R * 0.92, cy + Math.sin(an) * R * 0.92], 2), { w: 4.5, seed: 251 + k }); }
      const hrs = Math.max(0, t - ct - 0.3); const mA = -Math.PI / 2 + hrs * TAU * 1.6, hA = -Math.PI / 2 + hrs * TAU * 1.6 / 12;
      if (a >= 1) { ink(ctx, lineP([cx, cy], [cx + Math.cos(mA) * R * 0.75, cy + Math.sin(mA) * R * 0.75], 6), { w: 6, seed: 265 }); ink(ctx, lineP([cx, cy], [cx + Math.cos(hA) * R * 0.5, cy + Math.sin(hA) * R * 0.5], 6), { w: 8, seed: 266 }); } }
  };
  // 7: what finally kills it? — the roach slows; a question mark; then the one accent: a blue drop it can't drink
  SC.thirst = (ctx, t) => {
    const t0 = AT.thirst - 0.4, stopT = w(9, 'no', 1) + 0.15;
    const u = EO(t, t0, stopT); const rx = H.lerp(-330, -60, u), walk = 1 - EO(t, stopT - 0.8, stopT);
    drawRoach(ctx, t, rx, -40, 0.72, 1.57, { head: 'off', walk, tw: t0 + (t - t0) * (0.4 + 0.6 * walk) });
    // the question mark, drawn by the line above the roach
    const qt = w(8, 'what') - 0.1, qa = EO(t, qt, qt + 0.7);
    const qm = cr([[-80, -560], [-60, -640], [0, -670], [62, -640], [70, -580], [20, -530], [0, -480], [0, -440]], 10);
    ink(ctx, wob(tf(qm.map((p) => [p[0], p[1] + 520]), 0, -500, 1.5), 280, 1.5), { w: 9, head: qa, alpha: 0.95 * (1 - EO(t, w(9, 'thirst') - 0.3, w(9, 'thirst'))) });
    if (qa >= 1) { ctx.save(); ctx.globalAlpha = 1 - EO(t, w(9, 'thirst') - 0.3, w(9, 'thirst')); ctx.fillStyle = rgb(INK, 0.95); ctx.beginPath(); ctx.arc(0, -500 + 125 * 1.5, 13, 0, TAU); ctx.fill(); ctx.restore(); }
    // the water drop (the only colour in the film)
    const dt = w(9, 'thirst') - 0.15, da = EO(t, dt, dt + 0.45);
    const bob = Math.sin(t * 2.2) * 8;
    const drop = cr([[0, -120], [30, -60], [62, 0], [60, 44], [34, 74], [0, 82], [-34, 74], [-60, 44], [-62, 0], [-30, -60], [0, -120]], 8);
    ink(ctx, wob(tf(drop, 330, -60 + bob, 1.25), 290, 1), { w: 9, col: BLUE, alpha: 0.95, head: da });
    if (da >= 1) ink(ctx, wob(tf(bez([-30, 20], [-38, 40], [-30, 56], [-14, 62], 8), 330, -60 + bob, 1.25), 291, 0.6), { w: 6, col: BLUE, alpha: 0.75 });
    // "no mouth": the line reaches from the neck toward the drop and stops short, the ink pooling into a blot
    const lt = w(9, 'mouth') - 0.15, la = EO(t, lt, w(9, 'water'));
    const reach = bez([rx + 0.72 * 236 + 20, -40], [rx + 230, -90], [150, -70], [218, -60], 24);
    ink(ctx, wob(reach, 292, 1.2), { w: 6, head: la * 0.999 + (la >= 1 ? 0.001 : 0), alpha: 0.85 });
    if (t > w(9, 'water')) { const g = EO(t, w(9, 'water'), w(9, 'water') + 1.2), R = 6 + 12 * g; const c = reach[reach.length - 1];
      ctx.save(); ctx.fillStyle = 'rgba(29,26,23,0.82)'; ctx.beginPath(); for (let i = 0; i < 40; i++) { const an = i / 40 * TAU; let px = Math.cos(an), py = Math.sin(an); const up = Math.pow(Math.max(0, -py), 1.6) * g * 0.9; px *= 1 - 0.7 * up; py *= 1 + 0.9 * up; const rr = R * (0.92 + 0.12 * NZ.n2(i * 0.4, 9)); ctx.lineTo(c[0] + px * rr, c[1] + R * (0.25 + g * 0.9) + py * rr); } ctx.closePath(); ctx.fill(); ctx.restore(); }
  };
  // 8: would you still chase one with a shoe? — the roach (headless) scuttles; a sneaker hovers; its head waves nearby
  const SHOE = cr([[-215, 55], [-240, -10], [-238, -80], [-212, -128], [-170, -118], [-120, -96], [-80, -150], [-40, -150], [-20, -100], [60, -66], [160, -40], [232, -10], [250, 34], [222, 58], [-180, 60], [-215, 55]], 8);
  const LACE = [[-30, -96], [0, -84], [30, -72]];
  SC.shoe = (ctx, t) => {
    const p = EO(t, AT.shoe - 0.45, AT.shoe + 0.3);
    const ry = 220, rx = Math.sin((t - AT.shoe) * 1.6) * 170;
    drawRoach(ctx, t, rx, ry, 0.62, rx > 0 ? 1.57 + Math.cos((t - AT.shoe) * 1.6) * 0.3 : 1.57 + Math.cos((t - AT.shoe) * 1.6) * 0.3, { head: 'off', walk: 1, p });
    const sx = rx * 0.6 + 20, sy = -300 + Math.sin(t * 3.1) * 26 - 30 * EO(t, w(10, 'shoe') - 0.2, w(10, 'shoe') + 0.3);
    inkSeq(ctx, [wob(tf(SHOE, sx, sy, 1.2, -0.12 + Math.sin(t * 2) * 0.05), 300, 2), wob(tf(lineP([-226, 20], [232, 20], 20), sx, sy, 1.2, -0.12 + Math.sin(t * 2) * 0.05), 301, 1.5), ...LACE.slice(0, 3).map((q, k) => wob(tf(lineP(q, [q[0] + 40, q[1] + 22], 4), sx, sy, 1.2, -0.12 + Math.sin(t * 2) * 0.05), 302 + k, 0.5))], EO(t, w(10, 'chase') - 0.3, w(10, 'chase') + 0.45), { w: 8 });
    drawHead(ctx, t, -330, 330, 0.5, -0.5, { ant: 1.5, p, w: 6 });
  };

  // ---------- paper: warm white, soft mottling, fibres, light vignette (cached once) ----------
  let PAPERC = null;
  function paper(Wd, Hd) {
    if (PAPERC && PAPERC.width === Wd) return PAPERC;
    PAPERC = H.layer(Wd, Hd); const c = PAPERC.getContext('2d');
    c.fillStyle = rgb(PAPER); c.fillRect(0, 0, Wd, Hd);
    const r = H.rng(5);
    for (let i = 0; i < 260; i++) { const x = r() * Wd, y = r() * Hd, R = 60 + r() * 220; const g = c.createRadialGradient(x, y, 0, x, y, R); const dark = r() < 0.5; g.addColorStop(0, dark ? 'rgba(170,150,120,0.022)' : 'rgba(255,253,246,0.04)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - R, y - R, 2 * R, 2 * R); }
    c.lineCap = 'round';
    for (let i = 0; i < 700; i++) { const x = r() * Wd, y = r() * Hd, a = r() * TAU, l = 8 + r() * 34; c.strokeStyle = `rgba(150,130,100,${0.05 + r() * 0.07})`; c.lineWidth = 0.6 + r() * 0.8; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a + 0.4) * l * 0.5, y + Math.sin(a + 0.4) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); }
    for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(120,100,80,${r() * 0.08})`; c.fillRect(r() * Wd, r() * Hd, 1.2, 1.2); }
    H.vignette(c, Wd, Hd, 0.13, '90,70,50');
    return PAPERC;
  }

  // ---------- captions: handwritten (Caveat), ink, word by word, behind a soft paper halo ----------
  const CAPS = (() => { const out = []; P.forEach((p) => { const ws = p.words, tx = p.text.replace(/[^A-Za-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean);
      const n = Math.min(tx.length, ws.length); let i = 0; while (i < n) { const len = Math.min(3, n - i); const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  function captions(ctx, t) {
    if (t < 1.65) return;
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.25); if (!c) return;
    const size = 124, y = 1545; ctx.save(); ctx.font = `700 ${size}px "Caveat"`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0]), gap = 30, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 120) / total);
    ctx.translate(540, y); ctx.scale(sc, sc); let x = -total / 2;
    words.forEach((s, i) => { const on = H.clamp((t - c.grp[i][1] + 0.06) / 0.12); // written on as it is said
      ctx.lineJoin = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = rgb(PAPER, 0.9 * Math.max(0.35, on)); ctx.strokeText(s, x, 0);
      ctx.fillStyle = rgb(INK, 0.25 + 0.67 * on); ctx.fillText(s, x, 4 * (1 - on)); x += ws[i] + gap; });
    ctx.restore();
  }
  function hookText(ctx, t) {
    const a = 1 - ph(t, 1.45, 1.75); if (a <= 0) return;
    ctx.save(); ctx.font = '700 150px "Caveat"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const s = 'No head? No problem.', m = ctx.measureText(s).width, sc = Math.min(1, 960 / m);
    ctx.translate(540, 235); ctx.rotate(-0.03 + Math.sin(t * 2.4) * 0.01); ctx.scale(sc * (1 + Math.sin(t * 3) * 0.012), sc * (1 + Math.sin(t * 3) * 0.012));
    ctx.globalAlpha = a; ctx.lineJoin = 'round'; ctx.lineWidth = 34; ctx.strokeStyle = rgb(PAPER, 0.95); ctx.strokeText(s, 0, 0);
    ctx.fillStyle = rgb(INK, 0.95); ctx.fillText(s, 0, 0);
    // a quick underline under "No problem."
    ctx.restore();
  }

  function explainer(ctx, Wd, Hd, t) {
    ctx.drawImage(paper(Wd, Hd), 0, 0);
    const C = camAt(t);
    PEN = null;
    ctx.save();
    ctx.translate(540, 860); ctx.rotate(C.roll); ctx.scale(C.z, C.z); ctx.translate(-C.cx, -C.cy);
    // ground lines and connectors (drawn as the camera travels)
    ST.forEach((s, k) => { if (s.id !== 'blood' && Math.abs(s.x - C.cx) < 1700 && Math.abs(s.y - C.cy) < 2000) ink(ctx, GROUND[k], { w: 6, seed: 400 + k, head: k === 0 ? 1 : EO(t, ARR[k] - 0.15, ARR[k] + 0.35) }); });
    CONN.forEach((c, k) => { if (t > c.t0) ink(ctx, c.pts, { w: 6, seed: 500 + k, head: EIO(t, c.t0, c.t1) }); });
    ST.forEach((s, k) => {
      if (Math.abs(s.x - C.cx) > 1300 || Math.abs(s.y - C.cy) > 1900) return;
      if (k > 0 && t < ARR[k] - PAN - 0.6) return;
      ctx.save(); ctx.translate(s.x, s.y); SC[s.id](ctx, t); ctx.restore();
    });
    if (PEN) penShadow(ctx, PEN);
    ctx.restore();
    hookText(ctx, t);
    captions(ctx, t);
  }

  // ---------- sound: pen on paper for every stroke, small foley for every action ----------
  function scoreSound(k) {
    const pen = (t, d, g = 0.7, pan = 0) => k.play('stroke', t, { material: 'pen', dur: d, gain: g, pan, minor: true });
    const scut = (t0, d, g = 0.18) => { for (let x = 0; x < d; x += 0.085) k.play('tick', t0 + x, { f: 5200 + (x * 997 % 900), gain: g, minor: true }); };
    // hook: scuttling from frame 0, the head pops off
    scut(0, 3.1, 0.2); k.play('tock', 0.02, { f: 700, gain: 0.35 });
    k.play('pop', w(0, 'off') - 0.08, { f: 520, gain: 0.7 }); k.play('swish', w(0, 'off'), { dur: 0.3, gain: 0.4, pan: 0.4 });
    // pans: the line runs ahead across the paper
    CONN.forEach((c) => { pen(c.t0, c.t1 - c.t0, 0.8, 0.3); k.play('whoosh', c.t0, { dur: 0.5, gain: 0.25, top: 1600 }); });
    // week: walking + day ticks
    scut(AT.week - 0.2, 2.3, 0.18); for (let i = 0; i < 7; i++) k.play('tick', dayT(i), { f: 3000, gain: 0.45 });
    k.play('ding', w(1, 'week') + 0.05, { f: 'E6', gain: 0.18 });
    // breathe: face drawn, breaths
    pen(AT.breathe - 0.45, 0.8, 0.9, -0.2);
    k.noise(w(2, 'nose') - 0.1, { dur: 0.9, color: 'pink', filter: 'bandpass', f: 900, q: 0.7, gain: 0.05, a: 0.4, minor: true });
    k.noise(w(2, 'mouth') - 0.1, { dur: 0.9, color: 'pink', filter: 'bandpass', f: 700, q: 0.7, gain: 0.05, a: 0.4, minor: true });
    scut(w(3, 'it') - 0.35, 0.6, 0.2); k.play('pop', w(3, 'doesnt') - 0.05, { f: 420, gain: 0.5 });
    // holes
    pen(AT.holes - 0.5, 0.8, 0.8); const ht = w(4, 'tiny') - 0.1; for (let i = 0; i < HOLES.length; i++) k.play('pop', ht + i * 0.06, { f: 900 + (i % 2) * 140, gain: 0.18, minor: true });
    k.noise(w(4, 'tiny') + 0.2, { dur: 1.6, color: 'pink', filter: 'bandpass', f: 1400, q: 0.6, gain: 0.035, a: 0.5, minor: true });
    pen(w(4, 'along') - 0.1, 0.6, 0.5);
    // blood
    pen(AT.blood - 0.45, 0.7, 0.8); k.tone(w(5, 'blood'), { f: 70, dur: 0.5, gain: 0.08, minor: true });
    const hb = w(5, 'like') - 0.25; for (let i = 0; i < 4; i++) { k.play('thud', hb + 0.3 + i * 0.625, { f: 90, gain: 0.35, minor: true }); k.play('thud', hb + 0.42 + i * 0.625, { f: 75, gain: 0.22, minor: true }); }
    pen(w(5, 'clots') - 0.1, 0.45, 1.0); k.play('tape', w(5, 'shut') - 0.05, { dur: 0.25, gain: 0.4 });
    // nerves
    pen(AT.nerves - 0.45, 0.75, 0.8); pen(w(6, 'legs') - 0.1, 0.7, 0.6); scut(AT.nerves, 3.4, 0.15);
    GANG.forEach((g, i) => k.play('blip', w(6, 'mini') - 0.1 + i * 0.2, { f: 700 + i * 90, type: 'sine', dur: 0.06, gain: 0.12 }));
    // head + clock
    pen(AT.head - 0.45, 0.8, 0.8); pen(w(7, 'for') - 0.25, 0.4, 0.6, 0.3);
    for (let i = 0; i < 10; i++) k.play('tock', w(7, 'for') + 0.15 + i * 0.09, { f: 1400, gain: 0.18, pan: 0.3, minor: true });
    // thirst: the question, the slowing walk, the drop, the stop (and a moment of near-silence)
    scut(AT.thirst - 0.4, 2.2, 0.16); pen(w(8, 'what') - 0.1, 0.7, 0.9);
    k.play('ding', w(9, 'thirst') - 0.1, { f: 'A5', gain: 0.22 }); k.tone(w(9, 'thirst') - 0.05, { f: [[0, 1100], [0.12, 1700]], type: 'sine', dur: 0.18, gain: 0.06 }); // a drip
    pen(w(9, 'mouth') - 0.15, w(9, 'water') - w(9, 'mouth') + 0.15, 0.6);
    k.noise(w(9, 'water'), { dur: 1.0, color: 'brown', filter: 'lowpass', f: 380, gain: 0.07, a: 0.05 }); // the wet blot swelling
    // shoe
    pen(AT.shoe - 0.45, 0.7, 0.7); scut(AT.shoe, 3.6, 0.2); pen(w(10, 'chase') - 0.3, 0.75, 0.9, 0.2);
    k.play('whoosh', w(10, 'shoe') - 0.25, { dur: 0.5, gain: 0.4, top: 1200 }); k.play('thud', w(10, 'shoe') + 0.25, { f: 110, gain: 0.35 });
  }

  function thumbnail(ctx, Wd, Hd) {
    ctx.drawImage(paper(Wd, Hd), 0, 0);
    ctx.save(); ctx.translate(540, 980); ctx.scale(1.05, 1.05);
    drawRoach(ctx, 1.2, 0, 0, 0.9, -0.04, { head: 'off', walk: 0.9 });
    drawHead(ctx, 1.2, 230, -390, 0.9, 0.6, { ant: 1.4 });
    ctx.restore();
    ctx.save(); ctx.font = '700 170px "Caveat"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 36; ctx.strokeStyle = rgb(PAPER); ctx.fillStyle = rgb(INK);
    ctx.translate(540, 290); ctx.rotate(-0.04); ctx.strokeText('Still walking', 0, 0); ctx.fillText('Still walking', 0, 0); ctx.restore();
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail;
  window.VIDEO_W = W; window.VIDEO_H = HH;
})();
