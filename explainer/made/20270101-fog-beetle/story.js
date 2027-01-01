// ===== Mid-century Cartoon ("Namib night" palette: indigo night sky, cream moon, apricot dunes, cream-grey fog, powder-blue water, coral alerts, teal checks;
// off-register print; no neon), vertical 1080x1920: "How does a beetle drink fog?" (Namib fog-basking beetle Onymacris unguicularis: climbs the dune crest
// on foggy nights and stands head-down with its back to the wind at ~23 degrees, droplets run down to its mouth, it waits 3-4 hours, some beetles gained
// ~30-34% of their body weight in one fog; Namib rain ~1/2 inch a year; fog about once a month near midnight (Smithsonian, Wikipedia); Noergaard & Dacke
// 2010, Frontiers in Zoology: only O. unguicularis fog-basked in a fog chamber, the bumpy Stenocara gracilipes kept walking around; "the fog-basking
// behaviour itself is a more important factor than structural adaptations"; Parker & Lawrence 2001 bumps inspired fog-harvesting materials.)
// Style grammar from Lemo-Opuscar's Mid-century Cartoon STYLE.md; primitives from its MIT toon.js (window.LEMO, bundled before this file).
// Every figure, prop, layout and timing is original. Unattended run: no storyboard step.
(function () {
  const L = window.LEMO, W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['80px "Alfa Slab One"', '600 40px "Jost"', '700 40px "Oleo Script"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%½°×≈')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":3.65,"text":"You'd never guess how this beetle drinks. It does a headstand.","words":[["youd",0.25],["never",0.53],["guess",0.88],["how",1.22],["this",1.43],["beetle",1.71],["drinks",2.13],["it",2.54],["does",2.68],["a",2.96],["headstand",3.03]]},{"s":4.2,"e":6.67,"text":"In a desert. Where it almost never rains.","words":[["in",4.2],["a",4.35],["desert",4.43],["where",4.89],["it",5.28],["almost",5.44],["never",5.9],["rains",6.29]]},{"s":6.8,"e":9.03,"text":"The Namib gets about half an inch a year.","words":[["the",6.8],["namib",7.01],["gets",7.36],["about",7.63],["half",7.98],["an",8.26],["inch",8.4],["a",8.68],["year",8.75]]},{"s":10.0,"e":11.66,"text":"So what does it drink? Fog.","words":[["so",10.0],["what",10.17],["does",10.5],["it",10.83],["drink",11.0],["fog",11.41]]},{"s":12.12,"e":15.92,"text":"About once a month, near midnight, fog rolls in off the ocean.","words":[["about",12.12],["once",12.52],["a",12.84],["month",12.91],["near",13.31],["midnight",13.63],["fog",14.26],["rolls",14.5],["in",14.89],["off",15.05],["the",15.29],["ocean",15.52]]},{"s":16.52,"e":17.91,"text":"The beetle climbs a dune.","words":[["the",16.52],["beetle",16.73],["climbs",17.15],["a",17.57],["dune",17.64]]},{"s":18.83,"e":20.44,"text":"It turns its back into the wind,","words":[["it",18.83],["turns",18.96],["its",19.29],["back",19.48],["into",19.74],["the",19.99],["wind",20.19]]},{"s":20.81,"e":22.1,"text":"and stands on its head.","words":[["and",20.81],["stands",21.03],["on",21.46],["its",21.6],["head",21.81]]},{"s":22.37,"e":26.7,"text":"Fog droplets stick to its back, grow fat, and roll into its mouth.","words":[["fog",22.37],["droplets",22.63],["stick",23.31],["to",23.73],["its",23.9],["back",24.16],["grow",24.5],["fat",24.83],["and",25.09],["roll",25.34],["into",25.68],["its",26.02],["mouth",26.28]]},{"s":27.32,"e":29.21,"text":"It can hold that pose for hours.","words":[["it",27.32],["can",27.47],["hold",27.7],["that",28.0],["pose",28.3],["for",28.61],["hours",28.83]]},{"s":29.39,"e":32.72,"text":"In one night, a beetle can gain up to a third of its weight.","words":[["in",29.39],["one",29.54],["night",29.76],["a",30.13],["beetle",30.2],["can",30.65],["gain",30.87],["up",31.16],["to",31.31],["a",31.46],["third",31.53],["of",31.9],["its",32.05],["weight",32.27]]},{"s":33.18,"e":35.66,"text":"That's like you gulping about twenty liters!","words":[["thats",33.18],["like",33.53],["you",33.8],["gulping",34.01],["about",34.49],["twenty",34.84],["liters",35.25]]},{"s":36.58,"e":37.77,"text":"Now, the twist.","words":[["now",36.58],["the",36.91],["twist",37.23]]},{"s":38.06,"e":41.53,"text":"A famous bumpy beetle inspired fog-catching nets.","words":[["a",38.06],["famous",38.14],["bumpy",38.65],["beetle",39.08],["inspired",39.58],["fogcatching",40.26],["nets",41.19]]},{"s":41.64,"e":46.25,"text":"But in a 2010 fog test, the bumpy one never did a headstand.","words":[["but",41.64],["in",41.94],["a",42.14],["2010",42.24],["fog",42.65],["test",42.95],["the",43.35],["bumpy",43.65],["one",44.15],["never",44.45],["did",44.95],["a",45.25],["headstand",45.35]]},{"s":46.6,"e":48.0,"text":"It just walked around.","words":[["it",46.6],["just",46.75],["walked",47.06],["around",47.53]]},{"s":48.26,"e":52.03,"text":"One study's verdict: the pose matters more than the bumps.","words":[["one",48.26],["studys",48.51],["verdict",49.0],["the",49.57],["pose",49.82],["matters",50.15],["more",50.72],["than",51.05],["the",51.37],["bumps",51.62]]},{"s":52.38,"e":54.35,"text":"Would you stand on your head for a drink?","words":[["would",52.38],["you",52.69],["stand",52.88],["on",53.18],["your",53.31],["head",53.55],["for",53.8],["a",53.98],["drink",54.05]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = Math.min(59.9, +(P[P.length - 1].e + 1.0).toFixed(2));
  const CUT = { desert: P[1].s - 0.15, gauge: P[2].s - 0.1, ask: P[3].s - 0.15, rolls: P[4].s - 0.17, climb: P[5].s - 0.12, turn: P[6].s - 0.14, stand: P[7].s - 0.15,
    drops: P[8].s - 0.13, hours: P[9].s - 0.17, weight: P[10].s - 0.14, you: P[11].s - 0.14, twist: P[12].s - 0.16, bumpy: P[13].s - 0.14, test: P[14].s - 0.14,
    walked: P[15].s - 0.14, verdict: P[16].s - 0.11, end: P[17].s - 0.15 };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a)), EO = (t, a, b) => H.ease.out(ph(t, a, b)), EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, end) => L.back(ph(t, a, a + 0.26), 2.2) * (end == null ? 1 : 1 - ph(t, end, end + 0.2));
  const pk = (t, a) => 0.55 + 0.45 * L.back(ph(t, a, a + 0.26), 2.2); // dimmed-from-the-cut pop (never pops from nothing)
  const S2 = (t) => L.twos(t);
  const C = { paper: '#EFE6D2', ink: '#2A2421', cream: '#F6EEDC', creamD: '#DCCDB0', night: '#23384A', nightM: '#3A566A', nightL: '#557687', moon: '#F6EEDC',
    dune: '#E3A867', duneD: '#C27F48', duneL: '#F0C98E', duneF: '#B98A63', duneFD: '#9C6F4C', fog: '#E4E4DA', water: '#8FC3D6', waterD: '#5E9AB0', waterL: '#CBE6EE',
    coral: '#CF5A43', coralD: '#A6402E', mustard: '#E0AE4A', mustardD: '#B8892F', mustardL: '#F2D58E', teal: '#4F8E89', tealD: '#386C68', tealL: '#8FC0B9',
    bug: '#2B2A30', bugS: '#4E5A68', bugL: '#6B7A8A', leg: '#3F4652', legF: '#24272D', brownB: '#4A3B34', brownS: '#6B5548', tan: '#9C7B5E', tanD: '#7A5C43',
    day: '#F4DDB0', dayD: '#EFC58A', skin: '#E2AA80', skinD: '#C68B62', hair: '#3A2621', shirt: '#4F8E89', shirtL: '#8FC0B9', sky2: '#A9C8D6', plum: '#7E5A72' };
  const AS = (px) => `${px}px "Alfa Slab One"`, OS = (px) => `700 ${px}px "Oleo Script"`, JO = (px) => `600 ${px}px "Jost"`;

  const cam = (ctx, t, o) => {
    const u = EI(t, o.a, o.b); let z = H.lerp(o.z0 ?? 1, o.z1 ?? 1.06, u);
    (o.punch || []).forEach((tp) => { z *= 1 + 0.08 * H.ease.out(ph(t, tp - 0.05, tp + 0.15)) * (1 - 0.6 * ph(t, tp + 0.35, tp + 1)); });
    let sh = 0; (o.shake || []).forEach((tp) => { sh += 14 * (1 - ph(t, tp, tp + 0.45)) * (t >= tp ? 1 : 0); });
    const cx = H.lerp(o.cx ?? 540, o.cx1 ?? o.cx ?? 540, u), cy = H.lerp(o.cy ?? 900, o.cy1 ?? o.cy ?? 900, u);
    ctx.translate(540 + Math.sin(t * 0.9) * 10 + Math.sin(t * 61) * sh, (o.sy ?? 900) + Math.cos(t * 0.7) * 8 + Math.cos(t * 53) * sh);
    if (o.roll) ctx.rotate(o.roll * u); ctx.scale(z, z); ctx.translate(-cx, -cy);
  };
  const fill = (ctx, col) => { ctx.fillStyle = col; ctx.fillRect(-900, -900, W + 1800, HH + 1800); };
  const grad = (ctx, top, bot, y0 = -300, y1 = HH) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-900, -900, W + 1800, HH + 1800); };
  const card = (ctx, s, x, y, o = {}) => {
    const k = o.k ?? 1; if (k <= 0.01) return; const px = o.px || 64, f = o.font || AS(px), tw = Math.min(L.measure(ctx, s, f), (o.maxW || 940) - 60), wd = tw + px * 1.1, h = px * 1.6;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(k, k); const pts = L.rrect(-wd / 2, -h / 2, wd, h, h * 0.26);
    L.shape(ctx, L.move(pts, 10, 13), { fill: 'rgba(20,20,30,0.3)', line: 0, grain: 0, off: [0, 0] });
    L.shape(ctx, pts, { fill: o.bg || C.cream, line: 5, seed: o.seed || 21, grain: 0.25 });
    L.text(ctx, s, 0, 4, { font: f, fill: o.col || C.ink, align: 'center', base: 'middle', maxW: tw }); ctx.restore();
  };
  const burst = (ctx, x, y, r, k, col, txt, px = 60, rot = 0, tcol = C.cream) => {
    if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); L.shape(ctx, L.starPts(0, 0, r, 14, 0.74, rot), { fill: col, line: 5, seed: 41, grain: 0.2, breaks: 0.12 });
    if (txt) L.text(ctx, txt, 0, 5, { font: AS(px), fill: tcol, align: 'center', base: 'middle', maxW: r * 1.45 }); ctx.restore();
  };
  const tube = (ctx, pts, wd, col, lw = 4) => { ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink; ctx.lineWidth = wd + lw * 2; L.path(ctx, pts, false); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = wd; L.path(ctx, pts, false); ctx.stroke(); };
  const check = (ctx, x, y, s, k, col = C.teal) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); L.shape(ctx, L.ellipse(0, 0, 70, 70, 32), { fill: col, line: 5, seed: 61 }); tube(ctx, [[-34, 0], [-8, 26], [36, -28]], 14, C.cream, 4); ctx.restore(); };
  const cross = (ctx, x, y, s, k, col = C.coral) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); L.shape(ctx, L.ellipse(0, 0, 70, 70, 32), { fill: col, line: 5, seed: 62 }); tube(ctx, [[-28, -28], [28, 28]], 14, C.cream, 4); tube(ctx, [[28, -28], [-28, 28]], 14, C.cream, 4); ctx.restore(); };

  // ---------- night sky, moon, stars, fog ----------
  function nightSky(ctx, t, o = {}) {
    grad(ctx, C.night, C.nightL, -200, o.hz || 1300); const r = H.rng(o.seed || 5);
    for (let i = 0; i < 46; i++) { const x = r.range(-200, 1280), y = r.range(-200, (o.hz || 1300) - 300), s = r.range(5, 13), tw = 0.55 + 0.45 * Math.sin(S2(t) * 3 + i * 1.7); L.sparkle(ctx, x, y, s * tw, { fill: H.rgba(C.cream, 0.85), rot: i }); }
    if (o.moon !== false) { const mx = o.mx ?? 850, my = o.my ?? 330; L.rays(ctx, mx, my, 24, 250, H.rgba(C.cream, 0.08), { rot: t * 0.03, r0: 90 });
      L.shape(ctx, L.ellipse(mx, my, 92, 92, 40), { fill: C.moon, line: 4.5, seed: 71, grain: 0.3, shade: [{ pts: L.ellipse(mx + 40, my + 30, 80, 80, 30), color: C.mustardL, alpha: 0.7 }] });
      [[-30, -20, 14], [20, 30, 10], [30, -35, 8]].forEach(([dx, dy, rr], i) => L.shape(ctx, L.ellipse(mx + dx, my + dy, rr, rr, 14), { fill: C.creamD, line: 0, seed: 72 + i, grain: 0.1 })); }
  }
  function puff(ctx, x, y, s, col, a, seed) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); const pts = L.spline([[-200, 40], [-170, -20], [-90, -40], [-40, -95], [50, -90], [100, -40], [180, -40], [210, 40]], true, 8); L.shape(ctx, pts, { fill: col, line: 0, seed, grain: 0.1 }); ctx.restore(); }
  // fog drifting left -> right (wind from the ocean side)
  function fogField(ctx, t, o = {}) { const r = H.rng(o.seed || 11), n = o.n || 8, sp = o.speed || 90, y0 = o.y0 ?? 500, y1 = o.y1 ?? 1400, a = o.a ?? 0.38;
    for (let i = 0; i < n; i++) { const yy = r.range(y0, y1), s = r.range(0.9, 1.8) * (o.sc || 1), x = ((r.range(0, 1900) + t * sp * r.range(0.7, 1.3)) % 1900) - 420; puff(ctx, x, yy + Math.sin(t * 0.6 + i) * 14, s, C.fog, a * r.range(0.6, 1), 80 + i); }
    const r2 = H.rng((o.seed || 11) + 9); ctx.fillStyle = H.rgba(C.cream, 0.7); for (let i = 0; i < (o.specks ?? 40); i++) { const x = ((r2.range(0, 1400) + t * sp * 2.2 * r2.range(0.8, 1.2)) % 1400) - 160, y = r2.range(y0, y1) + Math.sin(t * 2 + i) * 20; ctx.beginPath(); ctx.arc(x, y, r2.range(3, 6), 0, TAU); ctx.fill(); }
  }
  function windArrows(ctx, t, y0, k = 1) { if (k <= 0.01) return; for (let i = 0; i < 3; i++) { const y = y0 + i * 110, x = ((t * 420 + i * 260) % 900) - 300; L.dashed(ctx, [[x, y], [x + 260, y - 10 + Math.sin(t * 3 + i) * 8]], 6, 26, 16, t * 60, H.rgba(C.cream, 0.85 * k)); L.shape(ctx, [[x + 290, y - 10], [x + 252, y - 34], [x + 258, y + 12]], { fill: H.rgba(C.cream, 0.9 * k), line: 0, seed: 90 + i, grain: 0 }); } }

  // ---------- dunes ----------
  // a dune crest: ground y(x) peaks at (px, py), slopes sl, base y by
  const crest = (px, py, sl, by, flat = 300) => (x) => { const d = Math.max(0, Math.abs(x - px) - flat); return Math.min(by, py + Math.abs(x - px) * 0.04 + Math.pow(d / 100, 1.3) * 100 * sl * 0.5 + d * sl * 0.2); };
  function drawGround(ctx, gy, col, shade, ridge, seed, x0 = -400, x1 = 1480) {
    const pts = []; for (let x = x0; x <= x1; x += 20) pts.push([x, gy(x)]); pts.push([x1, 2400], [x0, 2400]);
    L.shape(ctx, pts, { fill: col, line: 5, seed, grain: 0.35, breaks: 0.25 });
    if (shade) { ctx.save(); L.path(ctx, pts); ctx.clip(); L.plane(ctx, shade.pts, shade.col, { alpha: shade.a ?? 0.8 }); ctx.restore(); }
    if (ridge) { const rr = H.rng(seed); for (let i = 0; i < 10; i++) { const x = rr.range(x0 + 100, x1 - 100), y = gy(x) + rr.range(70, 500); L.ink(ctx, [[x - 60, y], [x, y - 8], [x + 60, y]], 3, { seed: seed + i, color: H.rgba(C.duneD, 0.7) }); } }
  }
  function farDunes(ctx, yb, col, seed) { const pts = [[-400, yb + 80], [-100, yb - 70], [200, yb + 30], [520, yb - 110], [820, yb + 10], [1100, yb - 60], [1480, yb + 60], [1480, 2400], [-400, 2400]]; L.shape(ctx, L.spline(pts.slice(0, 7), false, 8).concat([[1480, 2400], [-400, 2400]]), { fill: col, line: 4, seed, grain: 0.25, breaks: 0.35 }); }

  // ---------- the beetle rig ----------
  // 2-bone IK: knee chosen above the line (beetle knees point up)
  function ik(hx, hy, fx, fy, l1, l2) { let dx = fx - hx, dy = fy - hy, d = Math.hypot(dx, dy); const a = Math.atan2(dy, dx); d = H.clamp(d, Math.abs(l1 - l2) + 2, l1 + l2 - 1);
    const k = Math.acos(H.clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); const k1 = [hx + Math.cos(a - k) * l1, hy + Math.sin(a - k) * l1], k2 = [hx + Math.cos(a + k) * l1, hy + Math.sin(a + k) * l1];
    const knee = k1[1] < k2[1] ? k1 : k2; return { knee, foot: [hx + Math.cos(a) * d, hy + Math.sin(a) * d] }; }
  const EL_H = [[-190, -10], [-165, -92], [-70, -138], [50, -132], [132, -86], [158, -24], [140, 24], [30, 40], [-110, 36], [-178, 16]];
  const EL_B = [[-160, 4], [-150, -100], [-50, -158], [60, -150], [138, -86], [150, -10], [110, 34], [-90, 36]];
  const BACK = L.spline([[-140, -112], [-60, -142], [40, -140], [120, -98], [182, -76], [222, -50], [252, -20], [266, 6], [270, 20]], false, 14);
  // o: x, y (body centre), s, rot, dir (1 right, -1 left, or -1..1 for a flip), gy (ground fn, world), walk (phase, null = stand), stride, feet (override array of 6 [x,y]),
  //    eye look [lx,ly], mouth 'o'|'smile'|'gulp', bumpy, belly (0..1 water window), drops [{u, r}], t, legs 'stand'|'air'
  function beetle(ctx, o) {
    const t = o.t || 0, s = o.s, rot = o.rot || 0, dir = o.dir ?? 1, bumpy = !!o.bumpy, cs = Math.cos(rot), sn = Math.sin(rot);
    const tw = (px, py) => { const lx = px * dir * s, ly = py * s; return [o.x + lx * cs - ly * sn, o.y + lx * sn + ly * cs]; };
    const gy = o.gy || ((x) => o.y + 150 * s);
    const bodyCol = bumpy ? C.brownB : C.bug, shine = bumpy ? C.brownS : C.bugS, legC = bumpy ? C.tan : C.leg, legFC = bumpy ? C.tanD : C.legF;
    const l1 = (bumpy ? 78 : 112) * s, l2 = (bumpy ? 92 : 138) * s;
    const hipsL = bumpy ? [[90, 22], [10, 28], [-70, 26]] : [[120, 20], [30, 28], [-60, 26]];
    const spread = bumpy ? [95, 10, -85] : (o.spread || [120, 14, -118]);
    const legsOf = (far) => hipsL.map((hp, i) => {
      const hip = tw(hp[0] + (far ? 12 : 0), hp[1] - (far ? 8 : 0));
      let foot;
      if (o.feet) foot = o.feet[i + (far ? 3 : 0)];
      else { let fx = hip[0] + spread[i] * s * Math.sign(dir || 1) * (far ? 0.82 : 1), lift = 0;
        if (o.walk != null) { const phs = ((o.walk + (i % 2 === (far ? 1 : 0) ? 0 : 0.5)) % 1 + 1) % 1, st = (o.stride || 90) * s;
          if (phs < 0.5) fx += st * (0.5 - phs * 2) * Math.sign(dir || 1); else { const u = (phs - 0.5) * 2; fx += st * (-0.5 + u) * Math.sign(dir || 1); lift = Math.sin(u * Math.PI) * 40 * s; } }
        if (o.legs === 'air') foot = [hip[0] + spread[i] * 0.6 * s * Math.sign(dir || 1) + Math.sin(t * 9 + i * 2 + (far ? 1 : 0)) * 20 * s, hip[1] + 120 * s];
        else foot = [fx, gy(fx) - lift - (far ? 6 : 0)]; }
      return { hip, ...ik(hip[0], hip[1], foot[0], foot[1], l1, l2) };
    });
    const drawLeg = (g, col) => { tube(ctx, [g.hip, g.knee], 13 * s, col, 3.5); tube(ctx, [g.knee, g.foot], 9 * s, col, 3.5); const d = Math.sign(g.foot[0] - g.knee[0]) || 1; tube(ctx, [g.foot, [g.foot[0] + d * 16 * s, g.foot[1] + 2]], 6 * s, col, 3); };
    const far = legsOf(true), near = legsOf(false);
    far.forEach((g) => drawLeg(g, legFC));
    // antennae (behind head)
    const wig = Math.sin(t * 5) * 6;
    [[0, 0], [10, -6]].forEach(([ax, ay], i) => { const p0 = tw(258 + ax, -28 + ay), p1 = tw(300 + ax, -70 + wig + ay), p2 = tw(335 + ax, -62 + wig * 1.4 + ay); L.ink(ctx, L.spline([p0, p1, p2], false, 8), 6 * Math.max(0.6, s * 0.8), { seed: 801 + i, color: C.ink }); });
    ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(rot); ctx.scale(s * dir, s);
    // head + thorax
    L.shape(ctx, L.ellipse(242, -4, 40, 36, 30), { fill: bodyCol, line: 5, seed: 805, shade: [{ pts: L.ellipse(230, -22, 26, 14, 20), color: shine, alpha: 0.8 }] });
    L.shape(ctx, L.spline(bumpy ? [[130, -60], [176, -70], [206, -36], [204, 10], [176, 26], [132, 22]] : [[135, -66], [188, -72], [214, -40], [212, 8], [186, 26], [140, 24]], true, 7), { fill: bodyCol, line: 5, seed: 806, shade: [{ pts: L.rect(140, -70, 70, 22), color: shine, alpha: 0.75 }] });
    // wing case
    const el = L.spline(bumpy ? EL_B : EL_H, true, 10);
    L.shape(ctx, el, { fill: bodyCol, line: 5.5, seed: 807, grain: 0.2, shade: [{ pts: L.spline([[-150, -70], [-60, -126], [40, -122], [-40, -96]], true, 6), color: shine, alpha: 0.85 }] });
    ctx.save(); L.path(ctx, el); ctx.clip();
    if (bumpy) { const rb = H.rng(44); for (let i = 0; i < 46; i++) { const bx = rb.range(-150, 140), by = rb.range(-150, 20); L.shape(ctx, L.ellipse(bx, by, 9, 8, 10), { fill: C.cream, line: 0, seed: 810, grain: 0, off: [0, 0] }); } }
    else { for (let k = 0; k < 3; k++) L.ink(ctx, L.spline([[-160, -60 + k * 30], [-60, -110 + k * 34], [60, -104 + k * 32], [140, -60 + k * 26]], false, 10), 3, { seed: 811 + k, color: H.rgba(C.bugL, 0.6) }); }
    if (o.belly) { ctx.globalAlpha = o.belly; L.shape(ctx, L.ellipse(-10, -40, 110, 54, 30), { fill: C.water, line: 4, seed: 815, shade: [{ pts: L.ellipse(-40, -70, 60, 18, 20), color: C.waterL, alpha: 0.9 }] }); ctx.globalAlpha = 1; }
    ctx.restore();
    if (!bumpy) L.ink(ctx, L.spline([[-168, -88], [-70, -134], [40, -130]], false, 10), 4, { seed: 816, color: H.rgba(C.cream, 0.55) }); // moon rim
    L.ink(ctx, [[145, -70], [150, 20]], 3, { seed: 817, color: H.rgba(C.cream, 0.2) });
    // eye
    const bl = t > 0.3 && ((S2(t) + (o.bo ?? 0.7)) % 3.3) < 0.13, lk = o.look || [0, 0];
    if (bl) L.ink(ctx, [[236, -18], [250, -12], [264, -18]], 5, { seed: 818, color: C.cream });
    else { L.shape(ctx, L.ellipse(250, -16, 17, 18, 20), { fill: C.cream, line: 3.5, seed: 819, grain: 0 }); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(252 + lk[0] * 6, -15 + lk[1] * 6, 8, 0, TAU); ctx.fill(); ctx.fillStyle = C.cream; ctx.beginPath(); ctx.arc(255 + lk[0] * 6, -19 + lk[1] * 6, 2.6, 0, TAU); ctx.fill();
      if (o.brow) L.ink(ctx, [[234, -42 - o.brow * 6], [266, -40 + o.brow * 4]], 5, { seed: 820, color: C.cream }); }
    // mouth
    const m = o.mouth || 'flat';
    if (m === 'o' || m === 'gulp') L.shape(ctx, L.ellipse(270, 16, m === 'gulp' ? 11 : 8, m === 'gulp' ? 13 : 9, 14), { fill: C.coralD, line: 3, seed: 821 });
    else if (m === 'smile') L.ink(ctx, [[258, 14], [268, 22], [279, 14]], 4, { seed: 822, color: C.cream });
    else L.ink(ctx, [[260, 16], [276, 15]], 4, { seed: 823, color: C.cream });
    ctx.restore();
    near.forEach((g) => drawLeg(g, legC));
    // drops on the back (world space, after the body)
    (o.drops || []).forEach((d, i) => { const p = L.pointAt(BACK, H.clamp(d.u)); const [x, y] = tw(p.x, p.y - d.r * 0.7); drop(ctx, x, y, d.r * s, i); });
    return { tw, near, far };
  }
  function drop(ctx, x, y, r, i = 0) { if (r < 1) return; L.shape(ctx, L.ellipse(x, y, r, r * 1.05, 20), { fill: C.water, line: Math.max(2.5, r * 0.16), seed: 830 + (i % 7), grain: 0.05, shade: [{ pts: L.ellipse(x + r * 0.35, y + r * 0.4, r * 0.7, r * 0.5, 14), color: C.waterD, alpha: 0.55 }] });
    ctx.fillStyle = C.cream; ctx.beginPath(); ctx.arc(x - r * 0.35, y - r * 0.35, Math.max(1.5, r * 0.22), 0, TAU); ctx.fill(); }
  // a stream of drops travelling down the back: n drops, each cycle per seconds
  const dropStream = (t, n = 4, per = 2.2, r0 = 10, r1 = 20) => { const out = []; for (let i = 0; i < n; i++) { const u = ((t / per + i / n) % 1); out.push({ u: 0.05 + u * 0.95, r: H.lerp(r0, r1, Math.min(1, u * 1.6)) }); } return out; };

  // headstand pose on a crest: returns feet for 6 legs
  function standFeet(x, y, s, rot, gy, dir = 1) { const cs = Math.cos(rot), sn = Math.sin(rot); const hx = (px, py) => o2w(x, y, s, cs, sn, dir, px, py);
    const fr = [[120 + 90, 0], [30 + 30, 0], [-60 - 150, 0]]; const out = [];
    [false, true].forEach((far) => fr.forEach(([lx], i) => { const hp = hx(lx, 30); const fx = hp[0] + (far ? -14 : 0) * dir; out.push([fx, gy(fx) - (far ? 6 : 0)]); }));
    return [out[0], out[1], out[2], out[3], out[4], out[5]]; }
  function o2w(x, y, s, cs, sn, dir, px, py) { const lx = px * dir * s, ly = py * s; return [x + lx * cs - ly * sn, y + lx * sn + ly * cs]; }
  const HEAD_ROT = 0.40; // 23 degrees

  // ---------- scenes ----------
  const S = {};
  // the hook composition: hero in headstand on a moonlit crest, fog, drops rolling
  const HK = { px: 560, py: 1250 };
  const hookGy = crest(HK.px, HK.py, 1.0, 2400);
  function hookWorld(ctx, t, o = {}) {
    nightSky(ctx, t, { hz: 1500, mx: 830, my: 380 });
    farDunes(ctx, 1240, C.duneF, 901);
    fogField(ctx, t, { n: 7, y0: 560, y1: 1250, a: 0.32, seed: 14, speed: 80 });
    ctx.save(); cam(ctx, t, { a: o.a ?? 0, b: o.b ?? 6, z0: o.z0 ?? 1.0, z1: o.z1 ?? 1.07, cx: 560, cy: 1040, sy: 1000, punch: o.punch || [] });
    drawGround(ctx, hookGy, C.dune, { pts: [[HK.px, HK.py], [1600, HK.py + 900], [1600, 2600], [HK.px, 2600]], col: C.duneD, a: 0.55 }, true, 902);
    const s = 1.55, bx = HK.px - 60, by = HK.py - 150 * s;
    const rot = HEAD_ROT + Math.sin(t * 1.4) * 0.012;
    beetle(ctx, { x: bx, y: by + Math.sin(t * 2.1) * 3, s, rot, t, gy: hookGy, spread: [30, -70, -200], drops: dropStream(t, 4, 2.0, 13, 26), mouth: ((t % 2.0) > 1.75) ? 'gulp' : 'flat', look: [0.6, 0.3] });
    fogField(ctx, t + 3, { n: 3, y0: 900, y1: 1200, a: 0.22, seed: 15, speed: 110, specks: 24 });
    ctx.restore();
  }
  S.hook = (ctx, t) => {
    hookWorld(ctx, t, { punch: [w(0, 'headstand')] });
    if (t > w(0, 'headstand') - 0.05) for (let i = 0; i < 4; i++) { const k = pop(t, w(0, 'headstand') - 0.05 + i * 0.05); L.sparkle(ctx, 300 + i * 160, 760 - (i % 2) * 90, 34 * k, { fill: C.mustardL, rot: t }); }
    if (t < 1.75) card(ctx, 'UPSIDE-DOWN DRINK', 540, 300, { px: 84, k: 1 - ph(t, 1.5, 1.72), bg: C.coral, col: C.cream, rot: -0.03, seed: 33 });
  };
  // 2 DESERT by day
  S.desert = (ctx, t) => {
    const a = CUT.desert; grad(ctx, C.day, C.dayD, -200, 1300);
    L.rays(ctx, 800, 360, 30, 1300, H.rgba(C.mustardL, 0.35), { rot: t * 0.08 });
    L.shape(ctx, L.ellipse(800, 360, 130, 130, 40), { fill: C.mustard, line: 5, seed: 201, grain: 0.3, shade: [{ pts: L.ellipse(850, 400, 110, 110, 30), color: C.mustardD, alpha: 0.5 }] });
    farDunes(ctx, 1080, C.duneL, 202);
    ctx.save(); cam(ctx, t, { a, b: a + 3, z0: 1.02, z1: 1.1, cx: 540, cy: 1100, sy: 1050 });
    const gy = (x) => 1330 + Math.sin(x * 0.004) * 40;
    drawGround(ctx, gy, C.dune, null, true, 203);
    // heat waves (wavy vertical lines)
    for (let i = 0; i < 7; i++) { const x = 120 + i * 140, pts = []; for (let k = 0; k < 12; k++) pts.push([x + Math.sin(k * 0.9 + t * 6 + i) * 12, 1180 - k * 30]); L.ink(ctx, pts, 4, { seed: 210 + i, color: H.rgba(C.cream, 0.6) }); }
    const bx = H.lerp(300, 720, ph(t, a, a + 2.7)), s = 1.25;
    beetle(ctx, { x: bx, y: gy(bx) - 150 * s * 0.9, s, rot: 0, t, gy, walk: (t - a) * 2.2, stride: 80, look: t > w(1, 'rains') - 0.4 ? [0.2, -1] : [1, 0], mouth: 'flat', bo: 0.2 });
    // the rain cloud that gives nothing
    const tc = w(1, 'rains') - 0.6, cx = H.lerp(-300, bx + 40, EO(t, tc - 0.8, tc + 0.2)) + Math.max(0, t - tc - 0.9) * 700;
    if (t > tc - 0.8) { puff(ctx, cx, 760, 1.2, C.creamD, 1, 220); L.ink(ctx, L.spline([[cx - 230, 800], [cx - 190, 730], [cx - 100, 710], [cx - 40, 650], [cx + 60, 655], [cx + 110, 710], [cx + 200, 710], [cx + 240, 800]], false, 8), 5, { seed: 221 });
      const ud = ph(t, tc + 0.25, tc + 0.85); if (ud > 0 && ud < 1) drop(ctx, cx, 830 + ud * 260, 16 * (1 - ud * 0.9), 2);
      if (ud >= 1 && t < tc + 1.3) { for (let i = 0; i < 5; i++) L.ink(ctx, [[cx - 30 + i * 15, 1080], [cx - 30 + i * 15 + Math.sin(t * 20 + i) * 6, 1040 - ph(t, tc + 0.85, tc + 1.3) * 40]], 4, { seed: 225 + i, color: H.rgba(C.cream, 0.8) }); } }
    ctx.restore();
  };
  // 3 RAIN GAUGE
  S.gauge = (ctx, t) => {
    const a = CUT.gauge; grad(ctx, C.day, C.dayD, -200, 1400); L.rays(ctx, 540, 1000, 28, 1700, H.rgba(C.cream, 0.28), { rot: -t * 0.05 });
    ctx.save(); cam(ctx, t, { a, b: a + 3.2, z0: 1.0, z1: 1.06, cx: 540, cy: 980 });
    const gy = () => 1460; L.plane(ctx, L.rect(-400, 1460, 1900, 900), C.dune); L.ink(ctx, [[-400, 1460], [1500, 1460]], 5, { seed: 301 });
    // signpost
    L.shape(ctx, L.rect(150, 820, 24, 640), { fill: C.tanD, line: 4, seed: 302 });
    card(ctx, 'NAMIB DESERT', 250, 820, { px: 50, k: pk(t, w(2, 'namib') - 0.1), bg: C.cream, rot: -0.05, font: AS(50) });
    card(ctx, 'SOUTHWEST AFRICA', 240, 925, { px: 34, k: pk(t, w(2, 'namib') + 0.1), bg: C.mustardL, rot: 0.03, font: JO(34) });
    // the gauge
    const gx = 700, top = 420, bot = 1440, gw = 190;
    L.shape(ctx, L.rrect(gx - gw / 2 - 20, bot - 40, gw + 40, 60, 14), { fill: C.teal, line: 5, seed: 303 });
    L.shape(ctx, L.rrect(gx - gw / 2, top, gw, bot - top, 30), { fill: H.rgba(C.cream, 0.55), line: 6, seed: 304, grain: 0.1 });
    for (let i = 0; i <= 12; i++) { const y = bot - 30 - i * ((bot - top - 80) / 12); L.ink(ctx, [[gx - gw / 2, y], [gx - gw / 2 + (i % 2 ? 30 : 55), y]], 4, { seed: 305 + i }); if (i % 2 === 0) L.text(ctx, String(i), gx + gw / 2 + 24, y + 12, { font: JO(36), fill: C.ink }); }
    L.text(ctx, 'INCHES', gx + gw / 2 + 10, top - 20, { font: JO(32), fill: C.ink });
    const lv = ((bot - top - 80) / 12) * 0.5 * EO(t, w(2, 'half') - 0.2, w(2, 'inch') + 0.1) + 3;
    L.plane(ctx, L.rect(gx - gw / 2 + 8, bot - 30 - lv, gw - 16, lv + 22), C.water); L.ink(ctx, [[gx - gw / 2 + 8, bot - 30 - lv], [gx + gw / 2 - 8, bot - 30 - lv + Math.sin(t * 5) * 3]], 4, { seed: 320, color: C.waterD });
    L.ink(ctx, [[gx - gw / 2 + 30, top + 40], [gx - gw / 2 + 30, bot - 120]], 8, { seed: 321, color: H.rgba(C.cream, 0.8) });
    // beetle at the foot of the gauge, staring at the puddle
    beetle(ctx, { x: 330, y: 1460 - 150 * 0.95 * 0.9, s: 0.95, rot: 0.05, t, gy, look: [1, 0.6], mouth: 'o', brow: 1 });
    card(ctx, '½ INCH A YEAR', 540, 300, { px: 76, k: pk(t, w(2, 'inch') - 0.1), bg: C.coral, col: C.cream, rot: -0.02 });
    ctx.restore();
  };
  // 4 QUESTION: face close-up, thought bubble
  S.ask = (ctx, t) => {
    const a = CUT.ask, tf = w(3, 'fog') - 0.1; nightSky(ctx, t, { hz: 1700, mx: 180, my: 280 });
    ctx.save(); cam(ctx, t, { a, b: a + 2.2, z0: 1.0, z1: 1.08, cx: 540, cy: 1000, punch: [tf] });
    const gy = (x) => 1560 + (x - 540) * 0.05; drawGround(ctx, gy, C.dune, null, true, 401);
    beetle(ctx, { x: 250, y: 1320, s: 2.0, rot: -0.08, t, gy, look: [0.4, -1], mouth: t > tf ? 'o' : 'flat', brow: 0.6, spread: [110, 10, -110] });
    // bubble
    [[700, 830, 22], [760, 760, 34]].forEach(([x, y, r], i) => L.shape(ctx, L.ellipse(x, y, r, r, 18), { fill: C.cream, line: 4.5, seed: 410 + i }));
    const bp = L.spline([[560, 560], [600, 420], [740, 360], [880, 400], [960, 520], [930, 650], [800, 700], [650, 690]], true, 8);
    L.shape(ctx, bp, { fill: C.cream, line: 5.5, seed: 412, grain: 0.2 });
    const u = EO(t, tf - 0.1, tf + 0.4);
    if (u < 1) L.text(ctx, '?', 760, 600, { font: AS(220), fill: C.coral, plate: C.mustard, align: 'center', alpha: 1 - u });
    if (u > 0) { ctx.save(); L.path(ctx, bp); ctx.clip(); ctx.globalAlpha = u; grad(ctx, C.nightM, C.nightL, 360, 700); for (let i = 0; i < 4; i++) puff(ctx, 620 + i * 110 + Math.sin(t + i) * 20, 470 + (i % 2) * 110, 0.55, C.fog, 0.9, 420 + i); ctx.restore(); }
    card(ctx, 'FOG', 760, 540, { px: 110, k: pop(t, tf), bg: C.mustard, col: C.ink, rot: -0.05 });
    ctx.restore();
    if (t > tf) { ctx.save(); ctx.globalAlpha = EO(t, tf, tf + 0.5); fogField(ctx, t, { n: 7, y0: 700, y1: 1500, a: 0.5, seed: 43, speed: 260, specks: 60 }); ctx.restore(); }
  };
  // 5 FOG ROLLS IN off the ocean
  S.rolls = (ctx, t) => {
    const a = CUT.rolls, tf = w(4, 'fog') - 0.3; nightSky(ctx, t, { hz: 1300, mx: 900, my: 260 });
    ctx.save(); cam(ctx, t, { a, b: a + 4.4, z0: 0.95, z1: 0.92, cx: 480, cx1: 600, cy: 1050 });
    // ocean on the left
    const gy = (x) => (x < 420 ? 1180 + (420 - x) * 0.9 : Math.min(1500, 1180 - Math.sin((x - 420) * 0.005) * 160));
    drawGround(ctx, gy, C.dune, { pts: [[900, 800], [1900, 800], [1900, 2600], [1100, 2600]], col: C.duneD, a: 0.45 }, true, 502, -600, 1900);
    L.shape(ctx, [[-700, 1290], [542, 1290], [1400, 2600], [-700, 2600]], { fill: C.tealD, line: 5, seed: 500, grain: 0.2 });
    for (let i = 0; i < 9; i++) { const y = 1330 + i * 70, x0 = -600 + ((t * 40 + i * 70) % 120); L.ink(ctx, [[x0, y], [x0 + 60, y - 10], [x0 + 120, y], [x0 + 180, y - 10], [x0 + 240, y], [x0 + 300, y - 10], [x0 + 360, y], [x0 + 420, y - 10], [x0 + 480, y]], 4, { seed: 501 + i, color: H.rgba(C.tealL, 0.7) }); }
    // fog bank rolling right
    const fx = H.lerp(150, 1050, EI(t, a, a + 4.4));
    for (let i = 0; i < 9; i++) { const xx = fx - i * 180 + Math.sin(t + i) * 20, yy = 1040 + (i % 3) * 80 - Math.abs(Math.sin(i * 1.3)) * 60; puff(ctx, xx, yy, 1.5, C.fog, 0.55, 510 + i); }
    fogField(ctx, t, { n: 4, y0: 900, y1: 1250, a: 0.25 * EO(t, tf, tf + 1), seed: 18, speed: 160, specks: 30 });
    // tiny beetle peeking out of the sand
    const bx = 500, by = gy(bx); beetle(ctx, { x: bx, y: by - 55 + 30 * (1 - EO(t, tf, tf + 0.5)), s: 0.5, rot: -0.35, t, gy, look: [1, -0.5], mouth: 'o', dir: 1 });
    ctx.restore();
    // calendar + clock cards (screen space)
    const km = pk(t, w(4, 'month') - 0.15), kn = pk(t, w(4, 'midnight') - 0.15);
    ctx.save(); ctx.translate(290, 420); ctx.scale(km, km); ctx.rotate(-0.04); L.shape(ctx, L.rrect(-150, -150, 300, 290, 26), { fill: C.cream, line: 5, seed: 520 }); L.plane(ctx, L.rect(-146, -146, 292, 70), C.coral);
    for (let i = 0; i < 20; i++) { const cx = -110 + (i % 5) * 55, cy = -40 + Math.floor(i / 5) * 44; if (i === 12) L.ink(ctx, L.ellipse(cx, cy, 26, 20, 20), 5, { closed: true, seed: 521, color: C.coral }); ctx.fillStyle = C.ink; ctx.fillRect(cx - 6, cy - 6, 12, 12); }
    ctx.restore(); card(ctx, '≈1× A MONTH', 290, 630, { px: 54, k: km, bg: C.mustard, rot: 0.02 });
    ctx.save(); ctx.translate(790, 420); ctx.scale(kn, kn); L.shape(ctx, L.ellipse(0, 0, 140, 140, 40), { fill: C.cream, line: 6, seed: 530 });
    for (let i = 0; i < 12; i++) { const an = i * TAU / 12; L.ink(ctx, [[Math.sin(an) * 108, -Math.cos(an) * 108], [Math.sin(an) * 124, -Math.cos(an) * 124]], 5, { seed: 531 + i }); }
    const hm = -0.08 + 0.08 * EO(t, w(4, 'midnight') - 0.2, w(4, 'midnight') + 0.4); tube(ctx, [[0, 0], [Math.sin(hm) * 70, -Math.cos(hm) * 70]], 12, C.ink, 0); tube(ctx, [[0, 0], [Math.sin(hm * 3) * 104, -Math.cos(hm * 3) * 104]], 7, C.coral, 0); ctx.restore();
    card(ctx, '≈ MIDNIGHT', 790, 630, { px: 54, k: kn, bg: C.mustard, rot: -0.02 });
    card(ctx, 'FROM THE OCEAN', 300, 1480, { px: 46, k: pk(t, w(4, 'ocean') - 0.2), bg: C.teal, col: C.cream, rot: -0.03, font: AS(46) });
  };
  // 6 CLIMB the dune
  S.climb = (ctx, t) => {
    const a = CUT.climb, tt = w(5, 'dune') - 0.1; nightSky(ctx, t, { hz: 1400, mx: 200, my: 300 });
    fogField(ctx, t, { n: 5, y0: 400, y1: 1000, a: 0.3, seed: 21, speed: 90 });
    const sl = 0.62, gy = (x) => (x < 820 ? 1700 - (x - 0) * sl : 1700 - 820 * sl + (x - 820) * 0.35);
    const u = EI(t, a + 0.1, tt + 0.2), bx = H.lerp(220, 720, u);
    ctx.save(); cam(ctx, t, { a: a, b: tt + 0.4, z0: 1.15, z1: 1.05, cx: 380, cx1: 700, cy: 1380, cy1: 1130 });
    drawGround(ctx, gy, C.dune, { pts: [[820, gy(820)], [1500, gy(820) + 240], [1500, 2600], [820, 2600]], col: C.duneD, a: 0.5 }, true, 601, -400, 1600);
    // sand trickles behind
    for (let i = 0; i < 10; i++) { const k = ((t * 1.6 + i / 10) % 1), x0 = bx - 160 - k * 180; ctx.fillStyle = H.rgba(C.duneD, 0.8 * (1 - k)); ctx.beginPath(); ctx.arc(x0, gy(x0) - 8 + k * 30, 6, 0, TAU); ctx.fill(); }
    const rot = -Math.atan(sl) * (1 - ph(t, tt, tt + 0.4) * 0.6);
    beetle(ctx, { x: bx, y: gy(bx) - 140, s: 1.15, rot, t, gy, walk: t < tt + 0.2 ? (t - a) * 3 : null, stride: 90, look: [1, -0.5], mouth: 'flat' });
    if (t > tt) { const k = pop(t, tt); for (let i = 0; i < 3; i++) L.sparkle(ctx, 700 + i * 90, 880 - i * 40, 30 * k, { fill: C.mustardL }); }
    ctx.restore();
    card(ctx, 'TOP OF THE DUNE', 540, 330, { px: 60, k: pk(t, tt), bg: C.cream, rot: -0.02 });
  };
  // 7 TURN its back into the wind; 8 HEADSTAND
  const CRG = crest(560, 1180, 0.9, 2400);
  function crestShot(ctx, t, o) {
    nightSky(ctx, t, { hz: 1400, mx: 880, my: 300 });
    fogField(ctx, t, { n: 7, y0: 500, y1: 1150, a: 0.33, seed: 31, speed: 120 });
    windArrows(ctx, t, 620, o.wind ?? 1);
    ctx.save(); cam(ctx, t, o.cam);
    drawGround(ctx, CRG, C.dune, { pts: [[560, 1180], [1600, 2100], [1600, 2600], [560, 2600]], col: C.duneD, a: 0.5 }, true, 701);
    const s = 1.5, rot = o.rot, bx = 520, by = 1180 - 150 * s * (0.95 + rot * 0.12);
    const info = beetle(ctx, { x: bx, y: by, s, rot, t, gy: CRG, dir: o.dir ?? 1, spread: [H.lerp(120, 30, rot / HEAD_ROT), H.lerp(14, -70, rot / HEAD_ROT), H.lerp(-118, -200, rot / HEAD_ROT)], look: o.look || [1, 0], mouth: o.mouth || 'flat', drops: o.drops });
    if (o.after) o.after(info);
    ctx.restore();
  }
  S.turn = (ctx, t) => {
    const a = CUT.turn, tt = w(6, 'turns') - 0.05, u = EI(t, tt, tt + 0.5), dir = Math.cos(Math.PI * (1 - u)); // -1 -> 1
    crestShot(ctx, t, { rot: 0, dir: Math.sign(dir) * Math.max(0.12, Math.abs(dir)), look: [1, 0], cam: { a, b: a + 2, z0: 1.0, z1: 1.06, cx: 540, cy: 1020 } });
    card(ctx, 'WIND + FOG', 250, 470, { px: 52, k: pk(t, w(6, 'wind') - 0.2), bg: C.cream, rot: -0.04 });
  };
  S.stand = (ctx, t) => {
    const a = CUT.stand, ts = w(7, 'and') - 0.05, rot = HEAD_ROT * L.back(ph(t, ts, ts + 0.45), 2.0);
    crestShot(ctx, t, { rot, look: [0.6, 0.6], cam: { a, b: a + 1.6, z0: 1.04, z1: 1.12, cx: 540, cy: 1000, punch: [ts + 0.2], shake: [ts + 0.25] }, wind: 0.8,
      after: (info) => { const k = pop(t, w(7, 'head') - 0.15); if (k < 0.02) return; const p0 = info.tw(-190, 36), p1 = info.tw(170, 36);
        L.dashed(ctx, [[p0[0] - 60, p1[1]], [p1[0] + 60, p1[1]]], 9, 24, 14, 0, C.cream); L.ink(ctx, [p0, p1], 10, { seed: 790, color: C.mustardL });
        const r = 200; ctx.save(); ctx.strokeStyle = C.mustardL; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(p1[0], p1[1], r, Math.PI, Math.PI + HEAD_ROT * k); ctx.stroke(); ctx.restore(); } });
    card(ctx, '23°', 300, 1480, { px: 100, k: pop(t, w(7, 'head') - 0.15), bg: C.mustard, rot: -0.05 });
  };
  // 9 DROPS: macro on the back
  S.drops = (ctx, t) => {
    const a = CUT.drops, tk = w(8, 'stick') - 0.1, tg = w(8, 'grow') - 0.1, tr = w(8, 'roll') - 0.1, tm = w(8, 'mouth') - 0.1;
    nightSky(ctx, t, { hz: 1500, moon: false, seed: 9 });
    fogField(ctx, t, { n: 6, y0: 200, y1: 1700, a: 0.3, seed: 41, speed: 140, specks: 70 });
    const s = 2.5, bx = 340, by = 1120;
    ctx.save(); cam(ctx, t, { a: tr, b: tm + 0.2, z0: 1.0, z1: 1.1, cx: 470, cx1: 700, cy: 920, cy1: 1100, punch: [tm] });
    // drops: 9 small specks land on stick; merge into 3 fat; roll to mouth
    const drops = []; const r = H.rng(5);
    for (let i = 0; i < 9; i++) { const land = CUT.drops + 0.1 + i * 0.13, u0 = 0.08 + r.range(0, 0.34), grp = i % 3, ug = 0.14 + grp * 0.13;
      if (t < land) continue; const kin = ph(t, land, land + 0.18); const um = H.lerp(u0, ug, EO(t, tg, tg + 0.35)); const merged = t > tg + 0.3;
      if (merged && i >= 3) continue; const rr = merged ? 22 : 9 * kin + 1; let u = um; if (merged) { const roll = EI(t, tr + grp * 0.22, tm + grp * 0.35); u = H.lerp(ug, 1.0, roll); }
      if (u > 0.99) continue; drops.push({ u, r: rr * (merged ? 1 : 1) }); }
    const gulp = t > tm - 0.05 && t < tm + 0.5;
    beetle(ctx, { x: bx, y: by, s, rot: HEAD_ROT, t, gy: (x) => by + 420, legs: 'air', look: [0.4, 0.8], mouth: gulp ? 'gulp' : (t > tm + 0.5 ? 'smile' : 'flat'), drops, spread: [40, -40, -150] });
    if (t > tm) { const k = pop(t, tm, tm + 0.6); const [mx, my] = o2w(bx, by, s, Math.cos(HEAD_ROT), Math.sin(HEAD_ROT), 1, 285, 22); for (let i = 0; i < 5; i++) { const an = -0.4 + i * 0.5; L.sparkle(ctx, mx + Math.cos(an) * 90 * k, my + Math.sin(an) * 90 * k, 26 * k, { fill: C.waterL }); } }
    ctx.restore();
    if (t > tg - 0.05 && t < tr + 0.3) card(ctx, 'GROW FAT', 540, 300, { px: 66, k: pop(t, tg, tr + 0.1), bg: C.water, col: C.ink, rot: -0.03 });
    if (t > tm - 0.15) card(ctx, 'GULP!', 760, 1380, { px: 80, k: pop(t, tm - 0.15), bg: C.mustard, rot: 0.06 });
  };
  // 10 HOURS: clock spins, moon crosses
  S.hours = (ctx, t) => {
    const a = CUT.hours, u = ph(t, a, a + 2.2); nightSky(ctx, t, { hz: 1500, mx: H.lerp(300, 820, u), my: 320 - Math.sin(u * Math.PI) * 60 });
    fogField(ctx, t, { n: 6, y0: 600, y1: 1250, a: 0.3, seed: 51, speed: 100 });
    ctx.save(); cam(ctx, t, { a, b: a + 2.2, z0: 1.0, z1: 1.05, cx: 540, cy: 1000 });
    const gy = crest(700, 1260, 0.9, 2400, 260); drawGround(ctx, gy, C.dune, null, true, 1001);
    beetle(ctx, { x: 660, y: 1260 - 150 * 1.1, s: 1.1, rot: HEAD_ROT, t, gy, spread: [30, -70, -200], drops: dropStream(t, 3, 1.6, 8, 16), look: [0.5, 0.5] });
    ctx.restore();
    const spin = ph(t, a + 0.1, w(9, 'hours') + 0.3) * TAU * 3.5;
    ctx.save(); ctx.translate(300, 560); L.shape(ctx, L.ellipse(0, 0, 190, 190, 48), { fill: C.cream, line: 7, seed: 1010 });
    for (let i = 0; i < 12; i++) { const an = i * TAU / 12; L.ink(ctx, [[Math.sin(an) * 150, -Math.cos(an) * 150], [Math.sin(an) * 172, -Math.cos(an) * 172]], 6, { seed: 1011 + i }); }
    tube(ctx, [[0, 0], [Math.sin(spin / 12) * 95, -Math.cos(spin / 12) * 95]], 16, C.ink, 0); tube(ctx, [[0, 0], [Math.sin(spin) * 145, -Math.cos(spin) * 145]], 9, C.coral, 0); ctx.restore();
    card(ctx, '3–4 HOURS', 300, 830, { px: 64, k: pk(t, w(9, 'hours') - 0.15), bg: C.mustard, rot: -0.03 });
  };
  // 11 WEIGHT: before / after
  function blocks(ctx, x, y, n, blue, k) { for (let i = 0; i < n; i++) { const bb = blue && i === n - 1, kk = bb ? k : 1; if (kk <= 0.01) continue; ctx.save(); ctx.translate(x, y - i * 96 - 48); ctx.scale(kk, kk); L.shape(ctx, L.rrect(-110, -44, 220, 88, 14), { fill: bb ? C.water : C.cream, line: 5, seed: 1101 + i, shade: [{ pts: L.rect(50, -50, 80, 100), color: bb ? C.waterD : C.creamD, alpha: 0.6 }] }); ctx.restore(); } }
  S.weight = (ctx, t) => {
    const a = CUT.weight, tt = w(10, 'third') - 0.12; fill(ctx, C.plum); L.rays(ctx, 540, 900, 30, 1700, H.rgba(C.cream, 0.08), { rot: t * 0.05 });
    L.plane(ctx, L.rect(540, -100, 700, 2200), H.rgba(C.night, 0.35));
    ctx.save(); cam(ctx, t, { a, b: a + 3.6, z0: 1.0, z1: 1.04, cx: 540, cy: 960, punch: [tt], shake: [tt + 0.05] });
    const gy = () => 1050; L.plane(ctx, L.rect(-200, 1050, 1500, 30), C.ink);
    beetle(ctx, { x: 270, y: 1050 - 150 * 0.82 * 0.9, s: 0.82, t, gy, look: [1, 0], mouth: 'flat' });
    beetle(ctx, { x: 800, y: 1050 - 150 * 0.82 * 0.9 - 6, s: 0.86, t, gy, look: [-0.3, 0], mouth: t > tt ? 'smile' : 'flat', belly: 0.85 * EO(t, w(10, 'night'), w(10, 'night') + 0.6), bo: 1.4 });
    blocks(ctx, 270, 1500, 3, false, 1); blocks(ctx, 800, 1500, 4, true, pop(t, tt));
    L.plane(ctx, L.rect(60, 1500, 960, 14), C.ink);
    L.text(ctx, 'BEFORE', 270, 760, { font: AS(56), fill: C.cream, plate: C.coral, align: 'center' }); L.text(ctx, 'AFTER', 800, 760, { font: AS(56), fill: C.cream, plate: C.teal, align: 'center' });
    ctx.restore();
    card(ctx, 'ONE FOGGY NIGHT', 540, 320, { px: 58, k: pk(t, w(10, 'night') - 0.15), bg: C.cream, rot: -0.02 });
    burst(ctx, 800, 1690 - 240, 150, pop(t, tt), C.mustard, 'UP TO +⅓', 56, t * 0.2, C.ink);
  };
  // 12 YOU gulping 20 liters
  function person(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    L.shape(ctx, L.spline([[-300, 0], [-280, -220], [-150, -300], [150, -300], [280, -220], [300, 0]], true, 8), { fill: C.shirt, line: 6, seed: 1201, shade: [{ pts: L.rect(110, -320, 220, 330), color: C.tealD, alpha: 0.5 }] });
    for (let i = 0; i < 4; i++) L.plane(ctx, L.rect(-290, -250 + i * 60, 580, 20), H.rgba(C.shirtL, 0.6));
    L.shape(ctx, L.rect(-55, -380, 110, 100), { fill: C.skinD, line: 5, seed: 1202 });
    const hy = -560, puffk = o.puff || 0;
    L.shape(ctx, L.spline([[0, hy - 170], [110, hy - 140], [140 + puffk * 30, hy], [120 + puffk * 40, hy + 100], [60, hy + 170], [-60, hy + 170], [-120 - puffk * 40, hy + 100], [-140 - puffk * 30, hy], [-110, hy - 140]], true, 8), { fill: C.skin, line: 6, seed: 1203, shade: [{ pts: L.ellipse(90, hy + 20, 70, 160, 20), color: C.skinD, alpha: 0.5 }] });
    L.shape(ctx, L.spline([[-140, hy - 30], [-130, hy - 150], [0, hy - 200], [130, hy - 150], [140, hy - 30], [90, hy - 110], [-40, hy - 120]], true, 8), { fill: C.hair, line: 5, seed: 1204 });
    [-1, 1].forEach((m) => { L.shape(ctx, L.ellipse(m * 55, hy - 10, 30, 36, 20), { fill: C.cream, line: 5, seed: 1205 + m, grain: 0 }); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(m * 55 + (o.look || 0) * 8, hy - 18, 13, 0, TAU); ctx.fill(); L.ink(ctx, [[m * 55 - 34, hy - 64 - (o.brow || 0) * 10], [m * 55 + 34, hy - 64 - (o.brow || 0) * 10 - m * 6]], 9, { seed: 1207 + m, color: C.hair }); });
    if (puffk > 0.2) [-1, 1].forEach((m) => L.shape(ctx, L.ellipse(m * 110, hy + 70, 24, 18, 14), { fill: C.coral, line: 0, seed: 1209, alpha: 0.6 }));
    ctx.restore();
  }
  S.you = (ctx, t) => {
    const a = CUT.you, tn = w(11, 'twenty') - 0.1; fill(ctx, C.mustardL); L.rays(ctx, 540, 1000, 30, 1800, H.rgba(C.cream, 0.45), { rot: t * 0.1 });
    const cnt = Math.round(20 * EO(t, w(11, 'gulping') - 0.15, tn));
    ctx.save(); cam(ctx, t, { a, b: a + 3, z0: 1.0, z1: 1.06, cx: 540, cy: 1000, punch: [tn] });
    // 20 one-litre bottles, emptied one by one
    for (let i = 0; i < 20; i++) { const bx = 110 + (i % 10) * 96, by = 1280 + Math.floor(i / 10) * 230, empty = i < cnt;
      L.shape(ctx, L.rrect(bx - 32, by - 90, 64, 170, 16), { fill: empty ? H.rgba(C.cream, 0.5) : C.water, line: 4, seed: 1220 + i, shade: empty ? null : [{ pts: L.rect(bx + 10, by - 90, 30, 170), color: C.waterD, alpha: 0.5 }] });
      L.shape(ctx, L.rect(bx - 14, by - 120, 28, 34), { fill: C.coral, line: 3.5, seed: 1240 + i }); }
    const gl = Math.sin(t * 14) * 0.5 + 0.5;
    person(ctx, 480, 1130, 1.0, t, { puff: 0.4 + 0.6 * gl, brow: 1, look: 0.3 });
    // the jug tipped into the mouth
    ctx.save(); ctx.translate(612, 632 + gl * 6); ctx.rotate(1.2); ctx.scale(0.7, 0.7); L.shape(ctx, L.rrect(-90, -160, 180, 300, 40), { fill: C.water, line: 6, seed: 1260, shade: [{ pts: L.rect(30, -170, 70, 320), color: C.waterD, alpha: 0.5 }] }); L.shape(ctx, L.rect(-40, 130, 80, 60), { fill: C.coral, line: 5, seed: 1261 }); ctx.restore();
    ctx.restore();
    card(ctx, cnt + ' LITERS', 540, 300, { px: 88, k: 1, bg: C.coral, col: C.cream, rot: -0.03 });
    if (t > tn) L.text(ctx, 'glug!', 900, 820, { font: OS(70), fill: C.ink, plate: C.cream, align: 'center', rot: 0.2 });
  };
  // 13 TWIST
  S.twist = (ctx, t) => {
    const a = CUT.twist, tt = w(12, 'twist') - 0.1; fill(ctx, C.coral); L.rays(ctx, 540, 960, 30, 1800, H.rgba(C.mustardL, 0.3), { rot: -t * 0.3 });
    ctx.save(); cam(ctx, t, { a, b: a + 1.5, z0: 1.08, z1: 1.0, cx: 540, cy: 960, punch: [tt] });
    const gy = () => 1500; L.plane(ctx, L.rect(-200, 1500, 1500, 800), C.coralD);
    beetle(ctx, { x: 540, y: 1500 - 150 * 1.5 * 0.9, s: 1.5, t, gy, look: [0.2, -1], mouth: 'o', brow: 1.2 });
    ctx.restore();
    burst(ctx, 540, 520, 250, pk(t, tt), C.mustard, 'TWIST!', 110, t * 0.4, C.ink);
  };
  // 14 BUMPY: the famous cousin on a pedestal
  S.bumpy = (ctx, t) => {
    const a = CUT.bumpy, tf = w(13, 'famous') - 0.1, tb = w(13, 'bumpy') - 0.1, tg = w(13, 'nets') - 0.15; fill(ctx, C.nightM);
    ctx.save(); ctx.globalAlpha = 0.5; L.shape(ctx, [[460, -100], [620, -100], [900, 1400], [180, 1400]], { fill: C.mustardL, line: 0, seed: 1401, grain: 0.1 }); ctx.restore();
    ctx.save(); cam(ctx, t, { a, b: tg + 0.4, z0: 1.0, z1: 1.04, cx: 540, cy: 980, punch: [tb] });
    L.shape(ctx, L.rrect(300, 1200, 480, 500, 20), { fill: C.cream, line: 6, seed: 1402, shade: [{ pts: L.rect(620, 1190, 200, 520), color: C.creamD, alpha: 0.7 }] });
    L.shape(ctx, L.ellipse(540, 1200, 240, 44, 30), { fill: C.creamD, line: 5, seed: 1403 });
    const gy = () => 1195; beetle(ctx, { x: 520, y: 1195 - 150 * 1.5 * 0.62, s: 1.5, t, gy, bumpy: true, look: [1, -0.3], mouth: 'smile' });
    // call-out on the bumps
    const kb = pop(t, tb); if (kb > 0.01) { ctx.save(); ctx.translate(290, 690); ctx.scale(kb, kb); L.shape(ctx, L.ellipse(0, 0, 150, 150, 40), { fill: C.brownB, line: 6, seed: 1404 }); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 146, 0, TAU); ctx.clip(); const rb = H.rng(7); for (let i = 0; i < 16; i++) { const x = rb.range(-140, 140), y = rb.range(-140, 140); L.shape(ctx, L.ellipse(x, y, 20, 18, 14), { fill: C.cream, line: 3, seed: 1405 + i }); } drop(ctx, -20, -30, 24, 1); drop(ctx, 50, 40, 18, 2); ctx.restore(); ctx.restore();
      L.ink(ctx, [[400, 800], [480, 1000]], 5, { seed: 1420, color: C.cream }); card(ctx, 'BUMPS', 240, 880, { px: 50, k: kb, bg: C.cream }); }
    // gadgets
    const kg = pop(t, tg); if (kg > 0.01) { ctx.save(); ctx.translate(830, 760); ctx.scale(kg, kg); L.shape(ctx, L.rect(-120, -170, 240, 340), { fill: H.rgba(C.cream, 0.9), line: 6, seed: 1430 }); for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) L.shape(ctx, L.ellipse(-90 + i * 45, -140 + j * 46, 10, 10, 10), { fill: C.tealL, line: 2.5, seed: 1431 }); drop(ctx, 0, 180, 22, 3); ctx.restore(); card(ctx, 'FOG NETS', 830, 990, { px: 44, k: kg, bg: C.teal, col: C.cream, font: AS(44) }); }
    ctx.restore();
    card(ctx, 'FAMOUS!', 540, 300, { px: 84, k: pk(t, tf), bg: C.mustard, rot: -0.04 });
    card(ctx, 'ANOTHER SPECIES', 540, 1440, { px: 46, k: pk(t, tb + 0.2), bg: C.cream, rot: 0.02, font: AS(46) });
    for (let i = 0; i < 3; i++) { const tfl = tf + 0.2 + i * 0.7; if (t > tfl && t < tfl + 0.15) { ctx.fillStyle = H.rgba(C.cream, 0.28); ctx.fillRect(0, 0, W, HH); } }
  };
  // 15 TEST chamber; 16 WALKED around
  function chamber(ctx, t, o) {
    fill(ctx, C.nightM); L.plane(ctx, L.rect(-200, 1600, 1500, 800), C.ink);
    const x0 = 60, x1 = 1020, y0 = 640, y1 = 1600;
    L.shape(ctx, L.rect(x0, y0, x1 - x0, y1 - y0), { fill: H.rgba(C.tealL, 0.35), line: 7, seed: 1501, grain: 0.05 });
    const gy = (x) => 1440 - Math.max(0, 160 - Math.abs(x - 720) * 0.5) * 0.9;
    ctx.save(); L.path(ctx, L.rect(x0, y0, x1 - x0, y1 - y0)); ctx.clip(); drawGround(ctx, gy, C.dune, null, false, 1502, x0 - 50, x1 + 50); fogField(ctx, t, { n: 5, y0: 760, y1: 1300, a: 0.35, seed: 61, speed: 60, sc: 0.6, specks: 40 }); ctx.restore();
    L.ink(ctx, [[x0 + 30, y0 + 40], [x0 + 30, y1 - 120]], 10, { seed: 1503, color: H.rgba(C.cream, 0.6) });
    // our hero fog-basking on the ridge
    beetle(ctx, { x: 710, y: gy(720) - 150 * 0.95, s: 0.95, rot: HEAD_ROT, t, gy, spread: [30, -70, -200], drops: dropStream(t, 3, 1.6, 7, 14), look: [0.5, 0.5] });
    // bumpy beetle
    const bx = o.bx, bdir = o.bdir ?? 1; beetle(ctx, { x: bx, y: gy(bx) - 150 * 0.95 * 0.6, s: 0.95, t, gy, bumpy: true, dir: bdir, walk: o.walk, stride: 70, look: [1, 0], mouth: o.mouth || 'flat' });
    return gy;
  }
  S.test = (ctx, t) => {
    const a = CUT.test, tt = w(14, 'test') - 0.1, tn = w(14, 'never') - 0.1;
    ctx.save(); cam(ctx, t, { a, b: a + 4.3, z0: 1.0, z1: 1.05, cx: 540, cy: 1100 });
    chamber(ctx, t, { bx: 320, walk: null });
    check(ctx, 760, 790, 0.9, pop(t, tt + 0.2)); cross(ctx, 300, 790, 0.9, pop(t, tn));
    ctx.restore();
    card(ctx, '2010 FOG TEST', 540, 300, { px: 72, k: pk(t, w(14, '2010') - 0.15), bg: C.cream, rot: -0.02 });
    card(ctx, 'HEADSTAND?', 540, 450, { px: 52, k: pk(t, w(14, 'headstand') - 0.3), bg: C.mustard, rot: 0.02, font: AS(52) });
  };
  S.walked = (ctx, t) => {
    const a = CUT.walked, u = ph(t, a, a + 1.9), bx = 320 + Math.sin(u * TAU * 0.75) * 190, bdir = Math.cos(u * TAU * 0.75) >= 0 ? 1 : -1;
    ctx.save(); cam(ctx, t, { a, b: a + 1.8, z0: 1.12, z1: 1.2, cx: 420, cy: 1200 });
    const gy = (x) => 1440 - Math.max(0, 160 - Math.abs(x - 720) * 0.5) * 0.9;
    chamber(ctx, t, { bx, bdir, walk: (t - a) * 3.2, mouth: 'smile' });
    for (let i = 0; i < 12; i++) { const uu = u - i * 0.04; if (uu < 0) break; const fx = 320 + Math.sin(uu * TAU * 0.75) * 190; ctx.fillStyle = H.rgba(C.duneD, 0.9); ctx.beginPath(); ctx.ellipse(fx + (i % 2 ? 10 : -10), gy(fx) + 14, 9, 5, 0, 0, TAU); ctx.fill(); }
    for (let i = 0; i < 3; i++) { const k = ((t * 0.9 + i / 3) % 1); L.text(ctx, '♪', bx + 60 + k * 80, gy(bx) - 260 - k * 160, { font: JO(70), fill: H.rgba(C.cream, 1 - k), align: 'center' }); }
    cross(ctx, 300, 790, 0.9, 1);
    ctx.restore();
  };
  // 17 VERDICT: seesaw
  S.verdict = (ctx, t) => {
    const a = CUT.verdict, tp = w(16, 'pose') - 0.1, tb = w(16, 'bumps') - 0.1, tm = w(16, 'matters') - 0.1; fill(ctx, C.teal); L.rays(ctx, 540, 1000, 30, 1800, H.rgba(C.cream, 0.15), { rot: t * 0.06 });
    ctx.save(); cam(ctx, t, { a, b: a + 3.4, z0: 1.0, z1: 1.05, cx: 540, cy: 1060, punch: [tm + 0.3] });
    L.shape(ctx, [[540, 1180], [440, 1420], [640, 1420]], { fill: C.mustard, line: 6, seed: 1701 });
    L.plane(ctx, L.rect(-200, 1420, 1500, 900), C.tealD);
    const tilt = 0.24 * L.back(ph(t, tm, tm + 0.6), 1.8);
    ctx.save(); ctx.translate(540, 1170); ctx.rotate(tilt); L.shape(ctx, L.rrect(-430, -22, 860, 44, 14), { fill: C.cream, line: 6, seed: 1702 });
    // left: POSE (our headstander), right: BUMPS patch
    const gy0 = () => -26; beetle(ctx, { x: -300, y: -26 - 150 * 0.7, s: 0.7, rot: HEAD_ROT, t, gy: () => -26, spread: [30, -70, -200], look: [0.5, 0.5] });
    ctx.save(); ctx.translate(300, -90); ctx.rotate(-tilt); L.shape(ctx, L.ellipse(0, 0, 80, 64, 30), { fill: C.brownB, line: 5, seed: 1703 }); const rb = H.rng(8); for (let i = 0; i < 9; i++) L.shape(ctx, L.ellipse(rb.range(-55, 55), rb.range(-40, 40), 10, 9, 10), { fill: C.cream, line: 0, seed: 1704, grain: 0 }); ctx.restore();
    ctx.restore();
    const lp = [540 + Math.cos(tilt) * -300, 1170 + Math.sin(tilt) * -300], rp = [540 + Math.cos(tilt) * 300, 1170 + Math.sin(tilt) * 300];
    card(ctx, 'POSE', lp[0], lp[1] + 120, { px: 64, k: pk(t, tp), bg: C.mustard }); card(ctx, 'BUMPS', rp[0], rp[1] + 120, { px: 64, k: pk(t, tb), bg: C.cream });
    ctx.restore();
    card(ctx, "ONE STUDY'S VERDICT", 540, 330, { px: 70, k: pk(t, w(16, 'verdict') - 0.15), bg: C.cream, rot: -0.02 });
    if (t > tm + 0.3) burst(ctx, 250, 640, 120, pop(t, tm + 0.3), C.mustard, 'WINS', 52, t * 0.3, C.ink);
  };
  // 18 END: back to the hook frame + two buttons
  S.end = (ctx, t) => {
    hookWorld(ctx, t, { a: CUT.end, b: CUT.end + 3, z0: 1.0, z1: 1.04 });
    const k1 = pk(t, w(17, 'would') - 0.05), k2 = pk(t, w(17, 'would') + 0.15);
    card(ctx, 'YES!', 290, 330, { px: 92, k: k1, bg: C.teal, col: C.cream, rot: -0.05 }); card(ctx, 'NO WAY', 790, 330, { px: 92, k: k2, bg: C.coral, col: C.cream, rot: 0.05 });
    card(ctx, 'COMMENT!', 540, 500, { px: 54, k: pk(t, w(17, 'head') - 0.1), bg: C.cream, rot: 0.02, font: AS(54) });
  };

  // ---------- captions ----------
  const GROUPS = [[3, 3, 2, 3], [3, 2, 3], [2, 3, 4], [2, 3, 1], [4, 2, 3, 3], [2, 3], [2, 2, 3], [2, 3], [3, 3, 2, 2, 3], [3, 4], [3, 2, 4, 5], [3, 4], [3], [4, 3], [4, 2, 3, 4], [4], [3, 2, 3, 2], [3, 3, 3]];
  const CAPS = (() => { const out = []; P.forEach((p, i) => { const tx = p.text.split(/\s+/), gs = GROUPS[i]; let j = 0; (gs && gs.reduce((a, b) => a + b, 0) === tx.length ? gs : [tx.length]).forEach((n) => { const g = []; for (let k = 0; k < n; k++, j++) g.push([tx[j].replace(/[.,:!?]+$/g, ''), p.words[j][1]]); out.push({ s: g[0][1], e: j < p.words.length ? p.words[j][1] : p.e + 0.05, grp: g }); }); }); return out; })();
  const CAPY = { hook: 1650, end: 1660, weight: 1700, you: 1700, verdict: 1660, drops: 1620 };
  const CUTS = Object.values(CUT);
  function captions(ctx, t, id) { if (t < 1.8) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.02); if (!c || !c.grp.length) return; const lastW = c.grp[c.grp.length - 1][1]; if (CUTS.some((x) => x > lastW + 0.05 && t >= x && x - c.e > -0.16)) return;
    const size = 88, y = CAPY[id] || 1640; ctx.save(); ctx.font = AS(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 26, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 140) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.1));
    ctx.translate(540, y); ctx.scale(sc * k, sc * k); let x = -total / 2; words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.mustardL : C.cream; ctx.globalAlpha = on ? 1 : 0.65; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; }); ctx.restore(); }

  const ORDER = [['hook', 0], ['desert', CUT.desert, 'wipe', C.mustard], ['gauge', CUT.gauge, 'iris', [700, 900]], ['ask', CUT.ask, 'wipe', C.night], ['rolls', CUT.rolls, 'iris', [760, 540]],
    ['climb', CUT.climb, 'wipe', C.dune], ['turn', CUT.turn, 'cut'], ['stand', CUT.stand, 'cut'], ['drops', CUT.drops, 'iris', [540, 900]], ['hours', CUT.hours, 'wipe', C.nightM],
    ['weight', CUT.weight, 'iris', [540, 900]], ['you', CUT.you, 'wipe', C.mustard], ['twist', CUT.twist, 'cut'], ['bumpy', CUT.bumpy, 'iris', [540, 1000]], ['test', CUT.test, 'wipe', C.teal],
    ['walked', CUT.walked, 'cut'], ['verdict', CUT.verdict, 'wipe', C.teal], ['end', CUT.end, 'iris', [540, 1000]]], TR = 0.3;
  const half = (o) => (o[2] === 'cut' ? 0 : TR / 2);
  function explainer(ctx, Wd, Hd, t) { L.setClock(t); let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + half(ORDER[i + 1])) i++; const cur = ORDER[i], next = ORDER[i + 1], h = next ? half(next) : 0;
    if (next && h && t >= next[1] - h) { const u = H.ease.inOut(ph(t, next[1] - h, next[1] + h)); ctx.save(); S[cur[0]](ctx, t); ctx.restore();
      if (next[2] === 'wipe') { const xe = (1 - u) * (W + 160) - 80; ctx.save(); ctx.beginPath(); ctx.rect(xe, 0, W + 400, HH); ctx.clip(); S[next[0]](ctx, Math.max(t, next[1] + 0.01)); ctx.restore(); L.plane(ctx, L.rect(xe - 80, -20, 80, HH + 40), next[3]); L.ink(ctx, [[xe, -20], [xe, HH + 20]], 6, { seed: 700, taper: false }); }
      else { const [ix, iy] = next[3], r = u * 1700 + 1; ctx.save(); ctx.beginPath(); ctx.arc(ix, iy, r, 0, TAU); ctx.clip(); S[next[0]](ctx, Math.max(t, next[1] + 0.01)); ctx.restore(); if (r < 1250) L.ink(ctx, L.ellipse(ix, iy, r, r, 64), 12, { closed: true, seed: 701 }); } }
    else { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
    captions(ctx, t, cur[0]); L.paperFinish(ctx, Wd, Hd, 0.8); }

  function scoreSound(k) {
    const wipe = (t) => k.play('paper', t - 0.12, { gain: 0.45 }), iris = (t) => k.play('whoosh', t - 0.15, { dur: 0.3, gain: 0.35, top: 1600 });
    const drip = (t, f = 880, g = 0.35) => { k.play('pop', t, { f: f * 0.9, gain: Math.min(0.9, g) }); k.play('blip', t + 0.02, { f, dur: 0.07, gain: g }); };
    k.play('whoosh', 0.0, { dur: 2.2, gain: 0.6, top: 700 }); k.play('pop', 0.02, { f: 520, gain: 0.35 }); for (let i = 0; i < 3; i++) drip(1.75 + i * 2.0, 990, 0.9);
    k.play('pop', w(0, 'beetle') - 0.05, { f: 620, gain: 0.3 }); k.play('jump', w(0, 'headstand') - 0.05, { gain: 0.6 }); k.play('sparkle', w(0, 'headstand'), { n: 3, gain: 0.35 });
    wipe(CUT.desert); for (let i = 0; i < 6; i++) k.play('tick', CUT.desert + 0.2 + i * 0.23, { gain: 0.2, minor: true }); k.play('swish', w(1, 'rains') - 0.7, { dur: 0.6, gain: 0.3 }); drip(w(1, 'rains') - 0.3, 1100, 0.4); k.play('glitch', w(1, 'rains') + 0.3, { dur: 0.35, gain: 0.15 });
    iris(CUT.gauge); k.play('pop', w(2, 'namib') - 0.1, { f: 560, gain: 0.4 }); k.play('blip', w(2, 'half') - 0.15, { f: 'E5', dur: 0.2, gain: 0.3 }); k.play('ding', w(2, 'inch'), { f: 'A5', gain: 0.18 }); k.play('stamp', w(2, 'year') - 0.1, { gain: 0.5 });
    wipe(CUT.ask); k.play('pop', w(3, 'drink') - 0.1, { f: 700, gain: 0.4 }); k.play('whoosh', w(3, 'fog') - 0.2, { dur: 0.5, gain: 0.35, top: 900 }); k.play('stamp', w(3, 'fog') - 0.06, { gain: 0.8 });
    iris(CUT.rolls); k.play('whoosh', CUT.rolls + 0.2, { dur: 3.5, gain: 0.2, top: 500 }); k.play('pop', w(4, 'month') - 0.12, { f: 600, gain: 0.45 }); k.play('bell', w(4, 'midnight') - 0.05, { f: 'C5', gain: 0.18 }); k.play('whoosh', w(4, 'fog') - 0.2, { dur: 1.4, gain: 0.35, top: 600 }); k.play('pop', w(4, 'ocean') - 0.15, { f: 480, gain: 0.35 });
    wipe(CUT.climb); for (let i = 0; i < 6; i++) k.play('tock', CUT.climb + 0.2 + i * 0.22, { f: 700, gain: 0.5 }); k.play('pop', w(5, 'dune') - 0.1, { f: 820, gain: 0.45 }); k.play('sparkle', w(5, 'dune'), { n: 3, gain: 0.3 });
    k.play('slap', CUT.turn, { gain: 0.25 }); k.play('whoosh', CUT.turn + 0.1, { dur: 1.5, gain: 0.25, top: 800 }); k.play('swish', w(6, 'turns') - 0.05, { dur: 0.45, gain: 0.45 }); k.play('pop', w(6, 'wind') - 0.2, { f: 640, gain: 0.3 });
    k.play('slap', CUT.stand, { gain: 0.25 }); k.play('jump', w(7, 'and') - 0.05, { gain: 0.7 }); k.play('impact', w(7, 'and') + 0.35, { gain: 0.55 }); k.play('ding', w(7, 'head') - 0.1, { f: 'G5', gain: 0.2 });
    iris(CUT.drops); for (let i = 0; i < 9; i++) drip(CUT.drops + 0.1 + i * 0.13, 900 + (i % 3) * 180, 0.9); k.play('pop', w(8, 'grow') - 0.05, { f: 420, gain: 0.45 }); k.play('pop', w(8, 'fat') - 0.05, { f: 300, gain: 0.5 });
    k.play('swish', w(8, 'roll') - 0.05, { dur: 0.8, gain: 0.35 }); k.play('thud', w(8, 'mouth') - 0.1, { f: 140, gain: 0.5 }); k.play('pop', w(8, 'mouth') - 0.05, { f: 260, gain: 0.5 }); k.play('sparkle', w(8, 'mouth') + 0.05, { n: 3, gain: 0.3 });
    wipe(CUT.hours); for (let i = 0; i < 10; i++) k.play('tock', CUT.hours + 0.2 + i * 0.19, { f: 1200, gain: 0.5 }); k.play('ding', w(9, 'hours'), { f: 'E5', gain: 0.16 });
    iris(CUT.weight); k.play('pop', w(10, 'night') - 0.1, { f: 520, gain: 0.35 }); k.play('blip', w(10, 'night') + 0.1, { f: 'C5', dur: 0.4, gain: 0.25 }); k.play('impact', w(10, 'third') - 0.12, { gain: 0.75 }); k.play('success', w(10, 'third'), { gain: 0.3 }); k.play('thud', w(10, 'weight') - 0.05, { f: 90, gain: 0.45 });
    wipe(CUT.you); k.play('count', w(11, 'gulping') - 0.15, { dur: 0.9, gain: 0.25 }); for (let i = 0; i < 5; i++) k.play('blip', w(11, 'gulping') + i * 0.2, { f: 220 + (i % 2) * 40, dur: 0.09, gain: 0.35 }); k.play('ding', w(11, 'twenty') - 0.05, { f: 'A5', gain: 0.2 }); k.play('pop', w(11, 'liters') + 0.2, { f: 300, gain: 0.35 });
    k.play('glitch', CUT.twist, { dur: 0.3, gain: 0.8 }); k.play('stamp', w(12, 'twist') - 0.1, { gain: 0.85 }); k.play('impact', w(12, 'twist') - 0.08, { gain: 0.4 });
    iris(CUT.bumpy); k.play('pop', w(13, 'famous') - 0.1, { f: 760, gain: 0.45 }); for (let i = 0; i < 3; i++) { k.play('shutter', w(13, 'famous') + 0.1 + i * 0.7, { gain: 1.0 }); k.play('click', w(13, 'famous') + 0.1 + i * 0.7, { gain: 0.6 }); } k.play('pop', w(13, 'bumpy') - 0.1, { f: 420, gain: 0.45 }); k.play('pop', w(13, 'nets') - 0.15, { f: 900, gain: 0.45 }); k.play('sparkle', w(13, 'nets'), { n: 3, gain: 0.3 });
    wipe(CUT.test); k.play('stamp', w(14, '2010') - 0.12, { gain: 0.5 }); k.play('ding', w(14, 'test') + 0.1, { f: 'C6', gain: 0.18 }); k.play('error', w(14, 'never') - 0.05, { f: 'D4', gain: 0.16 }); k.play('stamp', w(14, 'never') - 0.08, { gain: 0.7 }); k.play('pop', w(14, 'headstand') - 0.3, { f: 560, gain: 0.35 });
    k.play('slap', CUT.walked, { gain: 0.22 }); for (let i = 0; i < 7; i++) k.play('tick', CUT.walked + 0.1 + i * 0.22, { gain: 0.22, minor: true }); ['E5', 'G5', 'C6'].forEach((f, i) => k.play('blip', CUT.walked + 0.3 + i * 0.45, { f, dur: 0.15, gain: 0.25 }));
    wipe(CUT.verdict); k.play('pop', w(16, 'verdict') - 0.1, { f: 520, gain: 0.4 }); k.play('pop', w(16, 'pose') - 0.1, { f: 700, gain: 0.4 }); k.play('thud', w(16, 'matters') + 0.15, { f: 80, gain: 0.6 }); k.play('impact', w(16, 'matters') + 0.2, { gain: 0.45 }); k.play('success', w(16, 'bumps') + 0.1, { gain: 0.3 });
    iris(CUT.end); k.play('pop', w(17, 'would') - 0.05, { f: 600, gain: 0.9 }); k.play('pop', w(17, 'would') + 0.15, { f: 760, gain: 0.9 }); k.play('ding', w(17, 'drink'), { f: 'A5', gain: 0.18 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.__CUT = CUT;
})();
