// ===== Mid-century Cartoon (cerrado field-guide palette: oatmeal paper, terracotta, sage, deep teal, mustard, powder blue, charcoal for the burnt shell; off-register print; no neon),
// vertical 1080x1920: "How did a tortoise get a 3D-printed shell?" (Freddy, Brazil: a 2015 forest fire burned her legs and ~85% of her shell; two bouts of
// pneumonia, 45 days without eating; her vet Rodrigo Rabello considered euthanasia; the Sao Paulo 'Animal Avengers' (designer Cicero Moraes, Dr Paulo Miamoto,
// artist Yuri Caldera) photographed her and a healthy tortoise, modelled a shell on a computer and 3D-printed it in four interlocking pieces of corn-based
// plastic, hand-painted with non-toxic paint; Guinness lists the first 3D-printed tortoise shell. A tortoise's shell is part of its skeleton: ribs and spine
// fused into 50+ bony plates (IFLScience, Guinness, My Modern Met, ScienceABC).)
// Style grammar from Lemo-Opuscar's Mid-century Cartoon STYLE.md; primitives from its MIT toon.js (window.LEMO, bundled before this file).
// Every figure, prop, layout and timing is original. Unattended run: no storyboard step.
(function () {
  const L = window.LEMO, W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['80px "Alfa Slab One"', '600 40px "Jost"', '700 40px "Oleo Script"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":2.74,"text":"This tortoise lost 85% of her shell.","words":[["this",0.25],["tortoise",0.61],["lost",1.32],["85",1.67],["of",1.85],["her",2.03],["shell",2.29]]},{"s":2.85,"e":4.41,"text":"So they printed her a new one.","words":[["so",2.85],["they",2.99],["printed",3.26],["her",3.74],["a",3.94],["new",4.01],["one",4.21]]},{"s":5.0,"e":7.98,"text":"Her name's Freddy, like Freddy Krueger, because of the burns.","words":[["her",5.0],["names",5.18],["freddy",5.49],["like",5.87],["freddy",6.11],["krueger",6.49],["because",6.92],["of",7.36],["the",7.48],["burns",7.67]]},{"s":8.11,"e":12.56,"text":"In 2015, a Brazilian forest fire burned her legs and shell.","words":[["in",8.11],["2015",8.3],["a",8.67],["brazilian",8.77],["forest",9.62],["fire",10.19],["burned",10.57],["her",11.14],["legs",11.42],["and",11.8],["shell",12.08]]},{"s":12.86,"e":14.53,"text":"Easy fix? Swap in a new shell.","words":[["easy",12.86],["fix",13.17],["swap",13.4],["in",13.7],["a",13.85],["new",13.93],["shell",14.15]]},{"s":15.34,"e":16.0,"text":"You can't.","words":[["you",15.34],["cant",15.62]]},{"s":16.32,"e":17.9,"text":"A tortoise's shell isn't a house.","words":[["a",16.32],["tortoises",16.38],["shell",16.95],["isnt",17.27],["a",17.52],["house",17.58]]},{"s":18.13,"e":21.97,"text":"It's her ribs and her spine, fused with more than fifty bony plates.","words":[["its",18.13],["her",18.35],["ribs",18.56],["and",18.85],["her",19.07],["spine",19.29],["fused",19.65],["with",20.01],["more",20.3],["than",20.59],["fifty",20.88],["bony",21.25],["plates",21.54]]},{"s":22.46,"e":26.31,"text":"She got pneumonia. Twice. And went 45 days without eating.","words":[["she",22.46],["got",22.71],["pneumonia",22.96],["twice",23.71],["and",24.13],["went",24.38],["45",24.72],["days",24.89],["without",25.22],["eating",25.81]]},{"s":26.84,"e":28.77,"text":"Her vet thought about putting her to sleep.","words":[["her",26.84],["vet",27.01],["thought",27.17],["about",27.56],["putting",27.83],["her",28.22],["to",28.38],["sleep",28.49]]},{"s":28.85,"e":30.58,"text":"Then the Animal Avengers stepped in.","words":[["then",28.85],["the",29.08],["animal",29.26],["avengers",29.6],["stepped",30.06],["in",30.47]]},{"s":30.9,"e":34.4,"text":"They photographed Freddy from every angle, and a healthy tortoise too.","words":[["they",30.9],["photographed",31.14],["freddy",31.87],["from",32.23],["every",32.47],["angle",32.77],["and",33.07],["a",33.25],["healthy",33.31],["tortoise",33.74],["too",34.22]]},{"s":34.6,"e":38.4,"text":"A designer built a shell on a computer, to fit over what was left.","words":[["a",34.6],["designer",34.68],["built",35.27],["a",35.65],["shell",35.72],["on",36.09],["a",36.24],["computer",36.32],["to",36.91],["fit",37.06],["over",37.28],["what",37.58],["was",37.88],["left",38.1]]},{"s":39.01,"e":41.14,"text":"Printed in four pieces that lock together.","words":[["printed",39.01],["in",39.43],["four",39.55],["pieces",39.8],["that",40.16],["lock",40.41],["together",40.65]]},{"s":41.92,"e":43.45,"text":"And the plastic? Made from corn.","words":[["and",41.92],["the",42.11],["plastic",42.29],["made",42.72],["from",42.96],["corn",43.2]]},{"s":43.97,"e":45.84,"text":"An artist hand-painted it to look real.","words":[["an",43.97],["artist",44.09],["handpainted",44.45],["it",45.12],["to",45.24],["look",45.36],["real",45.6]]},{"s":46.01,"e":48.81,"text":"Guinness calls it the first 3D-printed tortoise shell.","words":[["guinness",46.01],["calls",46.51],["it",46.82],["the",46.95],["first",47.13],["3dprinted",47.44],["tortoise",48.0],["shell",48.5]]},{"s":48.9,"e":51.35,"text":"So be honest: would you have guessed it was printed?","words":[["so",48.9],["be",49.02],["honest",49.14],["would",49.49],["you",49.79],["have",49.97],["guessed",50.21],["it",50.63],["was",50.75],["printed",50.93]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = { name: P[2].s - 0.12, fire: P[3].s - 0.1, fix: P[4].s - 0.1, cant: P[5].s - 0.12, house: P[6].s - 0.1, bones: P[7].s - 0.12, sick: P[8].s - 0.12,
    vet: P[9].s - 0.12, team: P[10].s - 0.06, photo: P[11].s - 0.12, cad: P[12].s - 0.1, print: P[13].s - 0.12, corn: P[14].s - 0.12, paint: P[15].s - 0.12,
    record: P[16].s - 0.08, end: P[17].s - 0.05 };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a)), EO = (t, a, b) => H.ease.out(ph(t, a, b)), EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, end) => L.back(ph(t, a, a + 0.26), 2.2) * (end == null ? 1 : 1 - ph(t, end, end + 0.2));
  const pk = (t, a) => 0.55 + 0.45 * L.back(ph(t, a, a + 0.26), 2.2); // dimmed-from-the-cut pop (never pops from nothing)
  const S2 = (t) => L.twos(t);
  const C = { paper: '#F1E6CF', ink: '#2B2420', cream: '#F8EFDC', creamD: '#DCCDB0', oat: '#E8DBBE',
    terra: '#C8643F', terraD: '#A24C2E', terraL: '#E39A7C', sage: '#9AAE8A', sageD: '#6F8463', sageL: '#C4D2B6', teal: '#2F6E6A', tealD: '#21504D', tealL: '#7FB0A8',
    mustard: '#E2A93B', mustardD: '#B98523', mustardL: '#F2D38A', sky: '#A9C3CF', skyD: '#7E9DAC', skyL: '#D3E1E6', pink: '#E7B9A5', plum: '#6A4D5F',
    char: '#3F3A37', charL: '#6B625C', ash: '#9A918A', skin: '#8F8E62', skinD: '#6C6B45', skinL: '#B5B488', belly: '#D9C58C',
    nat: '#8A6440', natD: '#5E4229', natL: '#B8905E', amber: '#D99A3C', amberD: '#9B6326', olive: '#7E8A4E', seam: '#4E331F', plastic: '#F4EEDF', plasticD: '#D8CFB9',
    hskin: '#E9B48E', hskinD: '#C98E68', hskin2: '#A86E4B', hskin2D: '#87553A', hair: '#2F2626', dusk: '#7C8798', duskD: '#5A6475' };
  const AS = (px) => `${px}px "Alfa Slab One"`, OS = (px) => `700 ${px}px "Oleo Script"`, JO = (px) => `600 ${px}px "Jost"`;

  const cam = (ctx, t, o) => {
    const u = EI(t, o.a, o.b); let z = H.lerp(o.z0 ?? 1, o.z1 ?? 1.06, u);
    (o.punch || []).forEach((tp) => { z *= 1 + 0.06 * H.ease.out(ph(t, tp - 0.05, tp + 0.15)) * (1 - 0.6 * ph(t, tp + 0.35, tp + 1)); });
    const cx = o.cx ?? 540, cy = o.cy ?? 900; ctx.translate(cx + (o.dx || 0) * u + Math.sin(t * 0.9) * 10, cy + (o.dy || 0) * u + Math.cos(t * 0.7) * 8); ctx.scale(z, z); ctx.translate(-cx, -cy);
  };
  const ground = (ctx, col, floor, fy = 1400, fcol) => { ctx.fillStyle = col; ctx.fillRect(-400, -400, W + 800, HH + 800); if (floor) { L.plane(ctx, L.rect(-400, fy, W + 800, HH), floor); L.ink(ctx, [[-400, fy], [W + 400, fy]], 5, { breaks: 0.4, seed: 8, taper: false, color: fcol || C.ink }); } };
  const card = (ctx, s, x, y, o = {}) => {
    const k = o.k ?? 1; if (k <= 0.01) return; const px = o.px || 64, f = o.font || AS(px), tw = Math.min(L.measure(ctx, s, f), (o.maxW || 940) - 60), wd = tw + px * 1.1, h = px * 1.6;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(k, k); const pts = L.rrect(-wd / 2, -h / 2, wd, h, h * 0.26);
    L.shape(ctx, L.move(pts, 10, 13), { fill: 'rgba(20,20,30,0.3)', line: 0, grain: 0, off: [0, 0] });
    L.shape(ctx, pts, { fill: o.bg || C.cream, line: 5, seed: o.seed || 21, grain: 0.25 });
    L.text(ctx, s, 0, 4, { font: f, fill: o.col || C.ink, align: 'center', base: 'middle', maxW: tw, plate: o.plate || null }); ctx.restore();
  };
  const burst = (ctx, x, y, r, k, col, txt, px = 60, rot = 0, tcol = C.cream) => {
    if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); L.shape(ctx, L.starPts(0, 0, r, 14, 0.74, rot), { fill: col, line: 5, seed: 41, grain: 0.2, breaks: 0.12 });
    if (txt) L.text(ctx, txt, 0, 5, { font: AS(px), fill: tcol, align: 'center', base: 'middle', maxW: r * 1.45 }); ctx.restore();
  };
  const tube = (ctx, pts, wd, col, lw = 5) => { ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink; ctx.lineWidth = wd + lw * 2; L.path(ctx, pts, false); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = wd; L.path(ctx, pts, false); ctx.stroke(); };
  const blinkAt = (t, seed, per = 3.1) => t > 0.4 && ((S2(t) + seed) % per) < 0.14;
  function motes(ctx, t, n, x0, x1, y0, y1, seed, col) { const r = H.rng(seed); ctx.fillStyle = col || H.rgba(C.cream, 0.4); for (let i = 0; i < n; i++) { const x = r.range(x0, x1), sp = r.range(10, 40), y = y0 + ((r.range(0, y1 - y0) - t * sp) % (y1 - y0) + (y1 - y0)) % (y1 - y0); ctx.beginPath(); ctx.arc(x + Math.sin(t * 0.8 + i) * 16, y, r.range(3, 7), 0, TAU); ctx.fill(); } }

  // ---------- FREDDY: side view facing right, origin on the ground under the shell's middle. ~700 units long.
  // o.shell: 'printed' | 'natural' | 'burnt' | 'blank' | 'xray' ; o.walk (0/1), o.neck (0..1 extension), o.eyes ('open'|'wide'|'sad'|'happy'|'shut'), o.mouth ('smile'|'flat'|'o'|'chew'),
  // o.look, o.seams (4-piece seams, default on for printed), o.paint (0..1 paint reveal for 'blank'->'printed'), o.flip, o.therm (thermometer)
  const DOME = L.spline([[-312, -96], [-300, -210], [-226, -330], [-96, -400], [62, -404], [196, -346], [284, -236], [314, -96]], false, 10);
  const DOMEP = DOME.concat([[314, -82], [-312, -82]]);
  const RAG = (() => { const r = H.rng(77), pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, p = L.pointAt(DOME, u), cx = 0, cy = -60, d = Math.hypot(p.x - cx, p.y - cy), k = 0.64 + 0.05 * Math.sin(i * 0.45) + (i % 9 === 4 ? -0.07 : 0) + r.range(-0.015, 0.015); const kk = H.lerp(1, k, Math.min(1, Math.min(u, 1 - u) / 0.12)); pts.push([cx + (p.x - cx) * kk, cy + (p.y - cy) * kk]); } return pts.concat([[314, -82], [-312, -82]]); })();
  const HOLES = [[[-170, -200], [-120, -250], [-60, -230], [-80, -170], [-140, -150]], [[40, -260], [110, -240], [130, -180], [70, -150], [20, -190]], [[-30, -140], [20, -150], [30, -110], [-20, -100]]];
  function scutes(ctx, kind, t, seed) {
    // vertebral row + costal rows: one big hex grid clipped to the dome
    const rows = [[-330, 128], [-230, 128], [-130, 128]], R = H.rng(seed);
    const fillA = kind === 'natural' ? C.nat : C.amber, fillB = kind === 'natural' ? C.natL : C.olive, ring = kind === 'natural' ? C.natD : C.amberD;
    for (let ry = -420, j = 0; ry < -60; ry += 92, j++) for (let rx = -360 + (j % 2) * 70, i = 0; rx < 380; rx += 140, i++) {
      const hex = []; for (let k = 0; k < 6; k++) { const a = k * TAU / 6 + Math.PI / 6; hex.push([rx + Math.cos(a) * 74, ry + Math.sin(a) * 56]); }
      L.shape(ctx, hex, { fill: (i + j) % 3 === 1 ? fillB : fillA, line: 4.5, seed: seed + i * 7 + j, color: C.seam, grain: 0.3 });
      const inner = hex.map(([x, y]) => [rx + (x - rx) * 0.55, ry + (y - ry) * 0.55]); L.ink(ctx, inner, 3.5, { closed: true, seed: seed + 40 + i + j, color: ring, breaks: 0.35 });
      if (kind === 'printed' && R() < 0.5) L.ink(ctx, [[rx - 20, ry + 8], [rx + 18, ry - 6]], 3, { seed: seed + 90 + i, color: C.mustardL, breaks: 0.2 });
    }
  }
  function tortoise(ctx, x, y, s, t, o = {}) {
    const tt = S2(t), kind = o.shell || 'printed', walk = o.walk ? Math.sin(t * 5.5) : 0, br = Math.sin(t * 2.0 + (o.ph || 0)) * 4;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
    L.shape(ctx, L.ellipse(0, 0, 360, 34, 24), { fill: 'rgba(40,30,20,0.22)', line: 0, grain: 0, off: [0, 0] });
    const leg = (lx, far, ph2) => { const sw = walk * 22 * ph2, lift = Math.max(0, walk * ph2) * 10; ctx.save(); ctx.translate(lx + sw, -lift);
      L.shape(ctx, L.spline([[-50, -150], [-58, -40], [-56, 0], [52, 0], [56, -40], [48, -150]], true, 6), { fill: far ? C.skinD : C.skin, line: 5, seed: 300 + lx, color: C.ink, shade: [{ pts: L.rect(16, -160, 60, 170), color: C.skinD, alpha: 0.55 }] });
      if (kind === 'burnt' || o.scar) L.plane(ctx, L.ellipse(-8, -70, 26, 18, 12), C.charL, { alpha: 0.75 });
      for (let k = 0; k < 3; k++) L.ink(ctx, L.ellipse(-30 + k * 28, -6, 10, 7, 10, Math.PI, TAU), 4, { seed: 310 + k, color: C.cream });
      ctx.restore(); };
    leg(-200, true, -1); leg(150, true, 1);
    // tail
    L.shape(ctx, L.spline([[-300, -120], [-366, -96], [-300, -84]], true, 4), { fill: C.skin, line: 4.5, seed: 320 });
    // neck + head
    const nk = o.neck ?? 0.8, hx = 300 + 90 * nk, hy = -170 - 40 * nk + br * 0.6 + (o.headDy || 0);
    tube(ctx, L.spline([[230, -150], [(230 + hx) / 2, (-150 + hy) / 2 - 16], [hx - 40, hy + 10]], false, 6), 92, C.skin, 5);
    for (let k = 0; k < 3; k++) L.ink(ctx, L.spline([[250 + k * 30, -190 + k * -8], [262 + k * 30, -150 + k * -8]], false, 4), 3.5, { seed: 330 + k, color: C.skinD });
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(o.headRot || 0);
    L.shape(ctx, L.spline([[-70, -40], [-20, -78], [60, -66], [104, -24], [100, 26], [40, 52], [-50, 48], [-82, 6]], true, 8), { fill: C.skin, line: 5.5, seed: 340, grain: 0.25, shade: [{ pts: L.rect(-90, 10, 210, 60), color: C.skinD, alpha: 0.55 }] });
    if (kind === 'burnt' || o.scar) { L.plane(ctx, L.ellipse(-40, -30, 22, 14, 12), C.charL, { alpha: 0.7 }); }
    // beak line + nostril
    L.ink(ctx, L.spline([[104, -10], [70, 12], [20, 20]], false, 6), 5, { seed: 341 });
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(92, -26, 5, 0, TAU); ctx.fill();
    const m = o.mouth || 'smile';
    if (m === 'o') L.shape(ctx, L.ellipse(66, 24, 16, 14 + Math.sin(tt * 9) * 3, 14), { fill: C.terraD, line: 4, seed: 342 });
    else if (m === 'chew') L.ink(ctx, [[30, 22 + Math.sin(tt * 18) * 4], [90, 16]], 5, { seed: 343 });
    else if (m === 'flat') L.ink(ctx, [[24, 26], [86, 18]], 5, { seed: 344 });
    else if (m === 'sad') L.ink(ctx, L.spline([[24, 30], [56, 18], [88, 26]], false, 5), 5, { seed: 345 });
    // eye: big round cartoon eye with a heavy lid line
    const bl = blinkAt(t, o.bo ?? 0.6, 3.3) || o.eyes === 'shut', e = o.eyes || 'open', ex = 20, ey = -24, R = e === 'wide' ? 40 : 34;
    if (bl) L.ink(ctx, L.spline([[ex - 30, ey + 4], [ex, ey + 16], [ex + 30, ey + 4]], false, 5), 7, { seed: 346 });
    else if (e === 'happy') L.ink(ctx, L.spline([[ex - 30, ey + 10], [ex, ey - 12], [ex + 30, ey + 10]], false, 5), 7, { seed: 347 });
    else { L.shape(ctx, L.ellipse(ex, ey, R, R * 1.08, 22), { fill: C.cream, line: 5, seed: 348, grain: 0 }); const lk = (o.look ?? 0.4) * 12; ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(ex + lk, ey + 2 + (o.lookY || 0) * 10, e === 'wide' ? 13 : 16, 0, TAU); ctx.fill(); ctx.fillStyle = C.cream; ctx.beginPath(); ctx.arc(ex + lk + 5, ey - 4, 4.5, 0, TAU); ctx.fill();
      if (e === 'sad') L.ink(ctx, [[ex - 34, ey - 34], [ex + 30, ey - 46]], 7, { seed: 349 }); else L.ink(ctx, L.spline([[ex - 36, ey - 18], [ex, ey - R - 6], [ex + 36, ey - 18]], false, 5), 5, { seed: 350 }); }
    if (o.therm) { L.shape(ctx, L.rrect(80, 14, 120, 16, 8), { fill: C.cream, line: 4, seed: 351 }); L.shape(ctx, L.ellipse(200, 22, 14, 14, 12), { fill: C.terra, line: 4, seed: 352 }); }
    ctx.restore();
    // plastron band
    L.shape(ctx, L.spline([[-318, -132], [-300, -70], [0, -52], [300, -70], [322, -132], [0, -112]], true, 8), { fill: kind === 'burnt' ? C.charL : C.belly, line: 5, seed: 360 });
    // dome
    const domeFill = { printed: C.amber, natural: C.nat, burnt: '#A8968A', blank: C.plastic, xray: H.rgba(C.skyL, 0.92) }[kind] || C.amber;
    const DP = kind === 'burnt' ? RAG : DOMEP; if (kind === 'burnt') L.ink(ctx, DOME, 4, { seed: 459, color: H.rgba(C.ink, 0.35), breaks: 0.6 });
    L.shape(ctx, DP, { fill: domeFill, line: 6, seed: 361, grain: kind === 'blank' ? 0.1 : 0.3, shade: [{ pts: L.spline([[120, -420], [360, -420], [360, -80], [150, -80], [250, -240]], true, 6), color: kind === 'burnt' ? '#7C6C62' : (kind === 'blank' ? C.plasticD : C.amberD), alpha: 0.45 }] });
    ctx.save(); L.path(ctx, DP, true); ctx.clip();
    if (kind === 'printed' || kind === 'natural') scutes(ctx, kind, t, 370);
    if (kind === 'blank') { if (o.paint) { ctx.save(); ctx.beginPath(); ctx.rect(-360, -460, 720 * o.paint, 420); ctx.clip(); scutes(ctx, 'printed', t, 370); ctx.restore(); }
      for (let k = 0; k < 9; k++) L.ink(ctx, [[-340, -110 - k * 36], [340, -110 - k * 36]], 2, { seed: 380 + k, color: H.rgba(C.plasticD, 0.9), breaks: 0.5 }); }
    if (kind === 'burnt') { const Rr = H.rng(390); for (let k = 0; k < 7; k++) { const cx = Rr.range(-260, 260), cy = Rr.range(-360, -130); L.ink(ctx, L.spline([[cx, cy], [cx + Rr.range(-60, 60), cy + 40], [cx + Rr.range(-80, 80), cy + 90]], false, 5), 4, { seed: 391 + k, color: '#1F1B19' }); }
      for (let k = 0; k < 6; k++) { const cx = Rr.range(-240, 240), cy = Rr.range(-360, -140); L.plane(ctx, L.ellipse(cx, cy, Rr.range(40, 80), Rr.range(26, 50), 14), C.char, { alpha: 0.75 }); }
      for (let k = 0; k < 10; k++) { const cx = Rr.range(-260, 260), cy = Rr.range(-380, -120); L.ink(ctx, L.ellipse(cx, cy, 6, 4, 8), 3, { closed: true, seed: 470 + k, color: '#6E6058' }); }
      HOLES.forEach((h, k) => L.shape(ctx, h, { fill: '#5E524B', line: 5, seed: 475 + k }));
      // the ~15% that survived: two small amber scutes near the rim
      [[-210, -150], [190, -150]].forEach(([sx, sy], k) => { const hex = []; for (let q = 0; q < 6; q++) { const a = q * TAU / 6 + Math.PI / 6; hex.push([sx + Math.cos(a) * 52, sy + Math.sin(a) * 40]); } L.shape(ctx, hex, { fill: C.nat, line: 4, seed: 396 + k, color: C.seam }); }); }
    if (kind === 'xray') { // spine along the dome, ribs fanning down, all fused into the plates
      const sp = L.spline([[-250, -250], [-120, -340], [40, -356], [180, -300], [260, -200]], false, 12);
      for (let k = 0; k < 9; k++) { const a = L.pointAt(sp, k / 8); L.shape(ctx, L.ellipse(a.x, a.y, 24, 20, 14), { fill: C.cream, line: 4.5, seed: 400 + k, grain: 0 });
        const rx = a.x * 1.18, ry2 = -100; tube(ctx, L.spline([[a.x, a.y + 14], [(a.x + rx) / 2 + (a.x > 0 ? 20 : -20), (a.y + ry2) / 2], [rx, ry2]], false, 6), 18, C.cream, 4); }
      L.ink(ctx, sp, 10, { seed: 420, color: C.cream }); for (let k = 0; k < 6; k++) L.ink(ctx, [[-320 + k * 120, -460], [-300 + k * 120, -60]], 2.5, { seed: 430 + k, color: H.rgba(C.skyD, 0.7), breaks: 0.4 }); }
    ctx.restore();
    if ((o.seams ?? (kind === 'printed' || kind === 'blank')) && kind !== 'natural') { const sc = kind === 'blank' ? C.plasticD : C.mustardL;
      L.ink(ctx, [[4, -404], [10, -60]], 5, { seed: 440, color: C.seam, breaks: 0.15 }); L.ink(ctx, L.spline([[-306, -230], [0, -246], [300, -220]], false, 8), 5, { seed: 441, color: C.seam, breaks: 0.15 });
      L.ink(ctx, [[14, -404], [20, -60]], 2.5, { seed: 442, color: sc, breaks: 0.3 }); }
    if (kind !== 'burnt') L.ink(ctx, DOME, 6, { seed: 450 });
    leg(-230, false, 1); leg(180, false, -1);
    ctx.restore();
  }
  // a loose printed shell piece (quadrant q of the dome), origin like the tortoise
  function quad(ctx, x, y, s, q, kind) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const clip = [[-330, -440, 334, 205], [4, -440, 330, 205], [-330, -235, 334, 170], [4, -235, 330, 170]][q];
    ctx.save(); ctx.beginPath(); ctx.rect(clip[0], clip[1], clip[2], clip[3]); ctx.clip();
    L.shape(ctx, DOMEP, { fill: kind === 'printed' ? C.amber : C.plastic, line: 6, seed: 461 + q, grain: 0.15 });
    ctx.save(); L.path(ctx, DOMEP, true); ctx.clip(); if (kind === 'printed') scutes(ctx, 'printed', 0, 370); else for (let k = 0; k < 9; k++) L.ink(ctx, [[-340, -110 - k * 36], [340, -110 - k * 36]], 2, { seed: 380 + k, color: C.plasticD, breaks: 0.5 }); ctx.restore();
    ctx.save(); L.path(ctx, DOMEP, true); ctx.clip(); L.ink(ctx, L.rect(clip[0] + 3, clip[1] + 3, clip[2] - 6, clip[3] - 6), 6, { closed: true, seed: 465 + q, color: C.seam, taper: false }); ctx.restore(); ctx.restore(); L.ink(ctx, DOME, 0.01, { seed: 1 }); ctx.restore(); }
  // full-body person, origin at the feet
  function person(ctx, x, y, s, t, o = {}) {
    const tt = S2(t), br = Math.sin(t * 2.2 + (o.ph || 0)) * 0.01; ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s * (1 - br));
    L.shape(ctx, L.ellipse(0, 6, 120, 20, 20), { fill: 'rgba(40,30,20,0.22)', line: 0, grain: 0, off: [0, 0] });
    [-1, 1].forEach((m) => { L.shape(ctx, L.rrect(m * 34 - 26, -300, 52, 300, 18), { fill: o.pants || C.tealD, line: 5, seed: 670 + m }); L.shape(ctx, L.ellipse(m * 40, -6, 44, 20, 16), { fill: C.ink, line: 0, seed: 672 + m }); });
    L.shape(ctx, L.rrect(-92, -600, 184, 330, 50), { fill: o.coat || C.teal, line: 5.5, seed: 674, shade: [{ pts: L.rect(30, -620, 100, 360), color: o.coatD || C.tealD, alpha: 0.45 }] });
    const ar = o.arms || [[-150, -330], [150, -330]], wob = Math.sin(tt * 5) * 10;
    ar.forEach((h, i) => { const m = i ? 1 : -1, a = [m * 82, -570], b = [h[0] + (o.wave && i ? wob : 0), h[1]]; tube(ctx, L.spline([a, [(a[0] + b[0]) / 2 + m * 24, (a[1] + b[1]) / 2], b], false, 6), 46, o.coat || C.teal, 4.5); L.shape(ctx, L.ellipse(b[0], b[1], 24, 24, 14), { fill: o.alt ? C.hskin2 : C.hskin, line: 4.5, seed: 676 + i }); });
    if (o.hold) o.hold(ctx);
    const hy = -700, skin = o.alt ? C.hskin2 : C.hskin; L.shape(ctx, L.rect(-20, -630, 40, 40), { fill: o.alt ? C.hskin2D : C.hskinD, line: 4, seed: 678 });
    L.shape(ctx, L.ellipse(0, hy, 72, 86, 26), { fill: skin, line: 5.5, seed: 679, shade: [{ pts: L.rect(30, hy - 100, 60, 200), color: o.alt ? C.hskin2D : C.hskinD, alpha: 0.5 }] });
    if (o.hat) L.shape(ctx, L.spline([[-84, hy - 40], [-60, hy - 110], [10, hy - 124], [80, hy - 96], [96, hy - 50], [40, hy - 70]], true, 6), { fill: o.hat, line: 5, seed: 680 });
    else L.shape(ctx, L.spline([[-76, hy - 10], [-70, hy - 74], [0, hy - 98], [70, hy - 74], [76, hy - 10], [40, hy - 52], [-40, hy - 52]], true, 6), { fill: o.hairC || C.hair, line: 5, seed: 681 });
    if (o.glasses) [-1, 1].forEach((m) => L.ink(ctx, L.ellipse(m * 28, hy - 6, 22, 18, 16), 4, { closed: true, seed: 685 + m }));
    const bl = blinkAt(t, o.bo ?? 1.3, 2.7); [-1, 1].forEach((m) => { if (bl) L.ink(ctx, [[m * 28 - 12, hy - 6], [m * 28 + 12, hy - 6]], 5, { seed: 682 }); else { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(m * 28 + (o.look || 0) * 6, hy - 6, 8, 0, TAU); ctx.fill(); }
      if (o.worry) L.ink(ctx, [[m * 28 - 16, hy - 30 - (m < 0 ? 6 : 0)], [m * 28 + 16, hy - 30 - (m > 0 ? 6 : 0)]], 5, { seed: 687 + m }); });
    if (o.mouth === 'o') L.shape(ctx, L.ellipse(0, hy + 42, 14, 18, 12), { fill: C.terraD, line: 4, seed: 683 }); else if (o.mouth === 'flat') L.ink(ctx, [[-20, hy + 44], [20, hy + 42]], 5, { seed: 689 }); else L.ink(ctx, L.spline([[-22, hy + 36], [0, hy + 48], [22, hy + 36]], false, 5), 5, { seed: 684 });
    ctx.restore();
  }
  function tree(ctx, x, y, s, col, seed) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    tube(ctx, L.spline([[0, 0], [-20, -120], [30, -220], [0, -320]], false, 6), 34, C.natD, 4); tube(ctx, L.spline([[10, -200], [80, -260], [110, -320]], false, 6), 18, C.natD, 4);
    L.shape(ctx, L.kidney(10, -360, 130, 0.2), { fill: col, line: 5, seed }); L.shape(ctx, L.kidney(110, -330, 70, -0.4), { fill: col, line: 5, seed: seed + 1 }); ctx.restore(); }
  function flame(ctx, x, y, s, t, seed) { const f = 1 + Math.sin(S2(t) * 11 + seed) * 0.12; ctx.save(); ctx.translate(x, y); ctx.scale(s, s * f);
    L.shape(ctx, L.spline([[-60, 0], [-56, -70], [-20, -120], [0, -190], [24, -110], [58, -66], [60, 0]], true, 8), { fill: C.terra, line: 5, seed });
    L.shape(ctx, L.spline([[-30, 0], [-26, -50], [0, -110], [26, -50], [30, 0]], true, 8), { fill: C.mustard, line: 0, seed: seed + 1 }); ctx.restore(); }
  function smoke(ctx, t, x, y, r, seed) { for (let k = 0; k < 4; k++) { const yy = y - ((t * 50 + k * 120) % 480), a = 1 - ((t * 50 + k * 120) % 480) / 480; L.shape(ctx, L.ellipse(x + Math.sin(t + k) * 30, yy, r * (0.7 + 0.5 * (1 - a)), r * 0.6, 18), { fill: H.rgba(C.ash, 0.55 * a), line: 0, seed: seed + k, grain: 0.3 }); } }
  function hand(ctx, x, y, s, rot, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s);
    tube(ctx, [[-400, 30], [-90, 10]], 90, col || C.teal, 5);
    L.shape(ctx, L.spline([[-100, -50], [-20, -70], [60, -60], [96, -30], [90, 20], [40, 50], [-40, 56], [-104, 40]], true, 8), { fill: C.cream, line: 5.5, seed: 520 });
    for (let k = 0; k < 2; k++) L.ink(ctx, [[20 + k * 26, -40], [20 + k * 26, 0]], 3.5, { seed: 521 + k }); L.ink(ctx, L.ellipse(-60, 50, 50, 10, 10), 4, { seed: 523 }); ctx.restore(); }
  function camera(ctx, x, y, s, rot, flash) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    if (flash > 0.01) { L.rays(ctx, 0, -10, 12, 260 * flash, H.rgba(C.cream, 0.7 * flash), { rot: 0.2 }); L.sparkle(ctx, 0, -10, 140 * flash, { fill: C.cream }); }
    L.shape(ctx, L.rrect(-110, -70, 220, 140, 20), { fill: C.char, line: 5, seed: 540 }); L.shape(ctx, L.rrect(-60, -100, 70, 40, 8), { fill: C.charL, line: 4.5, seed: 541 });
    L.shape(ctx, L.ellipse(10, 0, 52, 52, 22), { fill: C.skyD, line: 5, seed: 542 }); L.shape(ctx, L.ellipse(10, 0, 28, 28, 18), { fill: C.ink, line: 0, seed: 543 }); L.shape(ctx, L.ellipse(70, -44, 16, 12, 12), { fill: C.cream, line: 3.5, seed: 544 }); ctx.restore(); }
  function corn(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s);
    L.shape(ctx, L.spline([[-60, 160], [-80, 0], [-40, -170], [0, -200], [40, -170], [80, 0], [60, 160]], true, 10), { fill: C.mustard, line: 5.5, seed: 560, shade: [{ pts: L.rect(20, -220, 80, 400), color: C.mustardD, alpha: 0.5 }] });
    for (let r = 0; r < 9; r++) for (let c = -2; c <= 2; c++) { const yy = -160 + r * 36, xx = c * 26 * (1 - Math.abs(yy) / 420); L.ink(ctx, L.ellipse(xx, yy, 11, 14, 10), 2.5, { closed: true, seed: 561 + r * 5 + c, color: C.mustardD }); }
    L.shape(ctx, L.spline([[-70, 170], [-130, 40], [-110, -120], [-60, 40], [0, 190]], true, 8), { fill: C.sage, line: 5, seed: 600 }); L.shape(ctx, L.spline([[70, 170], [140, 30], [120, -100], [60, 40], [0, 190]], true, 8), { fill: C.sageD, line: 5, seed: 601 }); ctx.restore(); }
  function spool(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    L.shape(ctx, L.rrect(-150, -120, 300, 240, 30), { fill: C.plastic, line: 5, seed: 611, shade: [{ pts: L.rect(60, -130, 120, 260), color: C.plasticD, alpha: 0.8 }] });
    for (let k = 0; k < 9; k++) L.ink(ctx, [[-140, -100 + k * 25], [140, -96 + k * 25]], 2.5, { seed: 612 + k, color: C.plasticD });
    [-1, 1].forEach((m) => L.shape(ctx, L.rrect(m * 170 - 22, -190, 44, 380, 16), { fill: C.char, line: 5, seed: 618 + m }));
    L.text(ctx, 'CORN PLASTIC', 0, 0, { font: AS(34), fill: C.ink, plate: C.mustardL, align: 'center', base: 'middle', maxW: 270 });
    L.ink(ctx, L.spline([[150, 100], [230, 160], [290, 130 + Math.sin(t * 3) * 10]], false, 8), 8, { seed: 619, color: C.plastic }); ctx.restore(); }
  function monitor(ctx, x, y, s, t, ang, inner = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    L.shape(ctx, L.rrect(-330, -280, 660, 520, 60), { fill: C.oat, line: 6, seed: 620, shade: [{ pts: L.rect(200, -300, 160, 560), color: C.creamD, alpha: 0.7 }] });
    L.shape(ctx, L.rrect(-270, -230, 540, 400, 70), { fill: C.tealD, line: 5, seed: 621 });
    ctx.save(); ctx.beginPath(); ctx.rect(-260, -220, 520, 380); ctx.clip();
    // wireframe dome turning
    const sc = 0.62; ctx.translate(0, 120); ctx.scale(sc, sc); if (inner > 0.01) { ctx.save(); ctx.globalAlpha = inner; ctx.translate(0, -8); ctx.scale(0.88, 0.86); L.shape(ctx, DOMEP, { fill: '#A8968A', line: 4, seed: 627 }); L.plane(ctx, L.ellipse(-80, -250, 70, 40, 14), C.char, { alpha: 0.8 }); L.plane(ctx, L.ellipse(120, -180, 60, 34, 14), C.char, { alpha: 0.8 }); ctx.restore(); } ctx.strokeStyle = C.tealL; ctx.lineWidth = 4 / sc; ctx.beginPath(); L.path(ctx, DOMEP, true); ctx.stroke();
    for (let k = 1; k < 8; k++) { const ph2 = (k / 8 + ang) % 1, xx = -300 + 600 * ph2; ctx.beginPath(); for (let q = 0; q <= 20; q++) { const yy = -90 - 310 * Math.sin(q / 20 * Math.PI) * Math.sin(ph2 * Math.PI) * 0.0 - (q / 20) * 0; } ctx.moveTo(xx, -90); ctx.quadraticCurveTo(xx * 0.7, -480 * Math.sqrt(1 - Math.pow((xx) / 320, 2)) + 20, xx * 0.2, -400); ctx.stroke(); }
    for (let k = 1; k < 5; k++) { const yy = -90 - k * 70, hw = 310 * Math.sqrt(Math.max(0, 1 - Math.pow((k * 70) / 330, 2))); ctx.beginPath(); ctx.ellipse(0, yy, hw, 18, 0, 0, TAU); ctx.stroke(); }
    ctx.restore();
    L.shape(ctx, L.rrect(-90, 240, 180, 60, 10), { fill: C.creamD, line: 5, seed: 622 }); L.shape(ctx, L.rrect(-200, 290, 400, 40, 14), { fill: C.oat, line: 5, seed: 623 });
    [[-200, 200], [-150, 200]].forEach(([kx, ky], k) => L.shape(ctx, L.ellipse(kx + 380, ky, 16, 16, 12), { fill: k ? C.mustard : C.terra, line: 4, seed: 624 + k })); ctx.restore(); }
  function scroll(ctx, x, y, s, lines, k) { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
    L.shape(ctx, L.rrect(-380, -300, 760, 600, 30), { fill: C.cream, line: 6, seed: 640, shade: [{ pts: L.rect(280, -320, 120, 640), color: C.creamD, alpha: 0.7 }] });
    L.ink(ctx, L.rrect(-340, -260, 680, 520, 20), 3, { closed: true, seed: 641, color: C.mustardD });
    lines.forEach((ln, i) => L.text(ctx, ln[0], 0, -170 + i * 92, { font: ln[1], fill: ln[2] || C.ink, align: 'center', base: 'middle', maxW: 620 }));
    L.shape(ctx, L.starPts(260, 230, 90, 16, 0.8, 0), { fill: C.terra, line: 5, seed: 642 }); L.shape(ctx, L.ellipse(260, 230, 50, 50, 20), { fill: C.mustard, line: 4, seed: 643 });
    L.shape(ctx, L.spline([[230, 290], [210, 400], [250, 370], [270, 410], [290, 290]], true, 4), { fill: C.terraD, line: 4.5, seed: 644 }); ctx.restore(); }

  const S = {};
  // HOOK / END: Freddy with her painted printed shell on a mustard sunburst (finished at t = 0)
  function heroShot(ctx, t, o = {}) {
    ground(ctx, C.sageL); L.rays(ctx, 540, 860, 30, 1900, H.rgba(C.cream, 0.45), { rot: t * 0.05 });
    L.shape(ctx, L.kidney(220, 420, 150, 0.3), { fill: C.mustardL, line: 4, seed: 801 }); L.shape(ctx, L.boomerang(880, 520, 120, -0.4), { fill: C.terraL, line: 4, seed: 802 });
    L.plane(ctx, L.rect(-400, 1280, W + 800, 900), C.oat); L.ink(ctx, [[-400, 1280], [W + 400, 1280]], 5, { seed: 803, breaks: 0.4 });
    for (let k = 0; k < 5; k++) L.shape(ctx, L.ellipse(120 + k * 210, 1340 + (k % 2) * 30, 34, 14, 12), { fill: C.creamD, line: 3.5, seed: 804 + k });
    L.sparkle(ctx, 210, 760, 46 + Math.sin(S2(t) * 6) * 8, { fill: C.cream, rot: t * 0.6 }); L.sparkle(ctx, 920, 820, 34, { fill: C.cream, rot: -t * 0.5 });
    const lift = o.lift || 0; tortoise(ctx, 395, 1300, 1.3, t, { shell: lift > 0.02 ? 'burnt' : 'printed', neck: 0.72 + Math.sin(t * 1.3) * 0.08, look: lift > 0.02 ? 0.1 : (o.look ?? 0.4), lookY: lift > 0.02 ? -1 : 0, eyes: lift > 0.02 ? 'wide' : o.eyes, mouth: lift > 0.02 ? 'o' : (o.mouth || 'smile'), scar: true });
    if (lift > 0.02) { ctx.save(); ctx.translate(395, 1300 - 300 * lift); ctx.rotate(-0.06 * lift); for (let q = 0; q < 4; q++) quad(ctx, 0, 0, 1.3, q, 'printed'); ctx.restore(); }
  }
  S.hook = (ctx, t) => { const pr = w(1, 'printed');
    ctx.save(); cam(ctx, t, { a: 0, b: CUT.name, z0: 1.1, z1: 1.18, cy: 1060, punch: [w(0, '85'), pr] }); heroShot(ctx, t, { lift: EO(t, w(0, 'lost') - 0.15, w(0, 'lost') + 0.3) * (1 - H.ease.inOut(ph(t, pr - 0.15, pr + 0.12))) });
    // on 'printed': a print head sweeps over the shell, leaving a glint
    const u = ph(t, pr - 0.25, pr + 0.9); if (u > 0 && u < 1) { const nx = 160 + 700 * EI(t, pr - 0.25, pr + 0.9); L.shape(ctx, L.rrect(nx - 60, 600, 120, 90, 14), { fill: C.char, line: 5, seed: 810 }); L.shape(ctx, L.spline([[nx - 22, 690], [nx + 22, 690], [nx, 730]], true, 3), { fill: C.charL, line: 4, seed: 811 }); tube(ctx, [[nx, 520], [nx, 600]], 16, C.charL, 4); L.ink(ctx, [[nx, 735], [nx, 770]], 5, { seed: 812, color: C.mustardL }); }
    L.sparkle(ctx, 640, 860, 80 * pop(t, pr + 0.3, pr + 0.9), { fill: C.cream, rot: t });
    ctx.restore(); ctx.save();
    burst(ctx, 800, 600, 200, pop(t, w(0, '85') - 0.12), C.terra, '85% GONE', 74, S2(t) * 0.2);
    card(ctx, 'NEW!', 230, 600, { px: 70, k: pop(t, pr - 0.1), bg: C.mustard, rot: -0.08 });
    ctx.restore();
    const ho = 1 - ph(t, 1.55, 1.8); if (ho > 0.01) { ctx.save(); ctx.globalAlpha = ho; card(ctx, 'NOT HER SHELL', 540, 270, { px: 100, maxW: 1000, rot: -0.03 + Math.sin(S2(t) * 14) * 0.008, bg: C.teal, col: C.cream, plate: C.ink }); ctx.restore(); } };
  S.end = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.end, b: DURATION, z0: 1.18, z1: 1.1, cy: 1060, punch: [w(17, 'guessed'), w(17, 'printed')] }); heroShot(ctx, t, { look: Math.sin(t * 2) > 0 ? 0.7 : -0.3 }); ctx.restore(); ctx.save();
    card(ctx, 'PRINTED?', 300, 520, { px: 84, k: pk(t, w(17, 'guessed') - 0.1), bg: C.cream, rot: -0.06 }); card(ctx, 'YES', 680, 680, { px: 62, k: pk(t, w(17, 'guessed') - 0.1), bg: C.sage, rot: 0.06 }); card(ctx, 'NO', 900, 680, { px: 62, k: pk(t, w(17, 'guessed') - 0.1), bg: C.terraL, rot: -0.05 });
    ctx.restore(); };

  // NAME: big head close-up with a name tag; on 'burns' her scars get a label
  S.name = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.name, b: CUT.fire, z0: 1.0, z1: 1.08, cy: 900, punch: [w(2, 'freddy')] });
    ground(ctx, C.terraL); L.rays(ctx, 600, 900, 24, 1600, H.rgba(C.cream, 0.3), { rot: -t * 0.04 }); L.plane(ctx, L.rect(-400, 1450, W + 800, 800), C.terra);
    tortoise(ctx, -200, 1460, 2.15, t, { shell: 'burnt', neck: 0.95, look: 0.0, scar: true, headDy: 30 });
    ctx.restore(); ctx.save();
    const k = pk(t, w(2, 'freddy') - 0.12), sw = Math.sin(t * 2.2) * 0.06; ctx.translate(560, 1180); ctx.rotate(sw); ctx.scale(k, k);
    L.ink(ctx, [[0, -170], [0, -60]], 4, { seed: 820 }); L.shape(ctx, L.rrect(-210, -60, 420, 150, 24), { fill: C.cream, line: 6, seed: 821 }); L.text(ctx, 'FREDDY', 0, 18, { font: AS(96), fill: C.teal, plate: C.ink, align: 'center', base: 'middle', maxW: 370 }); ctx.restore();
    ctx.save(); const b = pop(t, w(2, 'burns') - 0.1); if (b > 0.01) { card(ctx, 'NAMED FOR HER SCARS', 540, 330, { px: 62, k: b, bg: C.char, col: C.cream, rot: -0.03 }); L.arrow ? L.arrow(ctx, [500, 400], [420, 590], { color: C.ink, w: 7 }) : 0; } ctx.restore(); };

  // FIRE: Brazilian forest fire, Freddy (natural shell) crawling away, smoke; the shell darkens on 'shell'
  S.fire = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.fire, b: CUT.fix, z0: 1.12, z1: 1.0, cy: 1000, dx: -30, punch: [w(3, 'fire'), w(3, 'shell')] });
    ground(ctx, C.pink); L.plane(ctx, L.rect(-400, 300, W + 800, 1100), H.rgba(C.terraL, 0.6));
    smoke(ctx, t, 220, 1000, 160, 830); smoke(ctx, t + 3, 820, 950, 180, 840);
    [[80, 1240, 1.1, C.sageD], [330, 1200, 0.9, C.sage], [760, 1220, 1.2, C.sageD], [1000, 1250, 0.9, C.sage]].forEach(([x, y, s, c], i) => tree(ctx, x, y, s, c, 850 + i * 3));
    L.plane(ctx, L.rect(-400, 1250, W + 800, 900), C.natL); L.ink(ctx, [[-400, 1250], [W + 400, 1250]], 5, { seed: 860, breaks: 0.4 });
    [[60, 1260], [300, 1250], [640, 1260], [900, 1255], [1060, 1262]].forEach(([x, y], i) => flame(ctx, x, y, 0.9 + (i % 2) * 0.3, t, 870 + i * 5));
    const bu = ph(t, w(3, 'burned') - 0.1, w(3, 'shell') + 0.2);
    tortoise(ctx, 400 + 60 * ph(t, CUT.fire, CUT.fix), 1500, 1.05, t, { shell: bu > 0.6 ? 'burnt' : 'natural', walk: 1, neck: 1, eyes: 'wide', look: 0.8, mouth: 'flat', scar: bu > 0.3 });
    ctx.restore(); ctx.save();
    card(ctx, 'BRAZIL · 2015', 540, 300, { px: 72, k: pk(t, w(3, '2015') - 0.12), bg: C.cream, rot: -0.03 });
    card(ctx, 'LEGS', 250, 1060, { px: 54, k: pop(t, w(3, 'legs') - 0.1), bg: C.terra, col: C.cream, rot: -0.07 }); card(ctx, 'SHELL', 840, 1000, { px: 54, k: pop(t, w(3, 'shell') - 0.1), bg: C.terra, col: C.cream, rot: 0.06 });
    ctx.restore(); };

  // FIX: burnt Freddy; a hand offers a brand-new shell like a hat
  S.fix = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.fix, b: CUT.cant, z0: 1.0, z1: 1.08, cy: 1000, punch: [w(4, 'new')] });
    ground(ctx, C.skyL); L.rays(ctx, 540, 1000, 24, 1600, H.rgba(C.cream, 0.4), { rot: t * 0.05 }); L.plane(ctx, L.rect(-400, 1300, W + 800, 900), C.sky); L.ink(ctx, [[-400, 1300], [W + 400, 1300]], 5, { seed: 880 });
    tortoise(ctx, 430, 1420, 1.22, t, { shell: 'burnt', neck: 0.7, look: -0.2, lookY: -1, eyes: 'open', mouth: 'flat' });
    const u = EO(t, CUT.fix + 0.1, w(4, 'new') + 0.3), hx = 1300 - 420 * u, hy = 520 + 40 * Math.sin(t * 3);
    ctx.save(); ctx.translate(hx - 360, hy + 380); ctx.rotate(-0.05); quad(ctx, 0, 0, 0.62, 0, 'printed'); quad(ctx, 0, 0, 0.62, 1, 'printed'); quad(ctx, 0, 0, 0.62, 2, 'printed'); quad(ctx, 0, 0, 0.62, 3, 'printed'); ctx.restore();
    hand(ctx, hx + 50, hy + 340, 1.0, Math.PI, C.terra);
    ctx.restore(); ctx.save(); card(ctx, 'EASY FIX?', 540, 300, { px: 84, k: pk(t, w(4, 'easy') - 0.1), bg: C.mustard, rot: -0.04 }); ctx.restore(); };

  // CAN'T: big NOPE stamp over the same pair, the hand jerks back
  S.cant = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.cant, b: CUT.house, z0: 1.1, z1: 1.14, cy: 1000, punch: [w(5, 'cant')] });
    ground(ctx, C.terraL); L.plane(ctx, L.rect(-400, 1300, W + 800, 900), C.terra); L.ink(ctx, [[-400, 1300], [W + 400, 1300]], 5, { seed: 881 });
    tortoise(ctx, 430, 1420, 1.22, t, { shell: 'burnt', neck: 0.4, look: 0.6, eyes: 'wide', mouth: 'o' });
    const back = EO(t, w(5, 'cant'), w(5, 'cant') + 0.4); ctx.save(); ctx.translate(880 + 300 * back - 360, 520 + 380); quad(ctx, 0, 0, 0.62, 0, 'printed'); quad(ctx, 0, 0, 0.62, 1, 'printed'); quad(ctx, 0, 0, 0.62, 2, 'printed'); quad(ctx, 0, 0, 0.62, 3, 'printed'); ctx.restore(); hand(ctx, 930 + 300 * back, 860, 1.0, Math.PI, C.terra);
    ctx.restore(); ctx.save(); const k = 0.6 + 0.4 * L.back(ph(t, w(5, 'cant') - 0.08, w(5, 'cant') + 0.15), 2.5);
    ctx.translate(540, 560); ctx.rotate(-0.12); ctx.scale(k * 1.0, k); L.shape(ctx, L.rrect(-330, -110, 660, 220, 30), { fill: H.rgba(C.cream, 0.92), line: 10, seed: 890, color: C.terraD }); L.text(ctx, "YOU CAN'T", 0, 8, { font: AS(118), fill: C.terraD, align: 'center', base: 'middle', maxW: 600 }); ctx.restore(); };

  // HOUSE: a shell is not a house she can walk out of (a little door + chimney, crossed out)
  S.house = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.house, b: CUT.bones, z0: 1.0, z1: 1.06, cy: 1000, punch: [w(6, 'house')] });
    ground(ctx, C.mustardL); L.plane(ctx, L.rect(-400, 1300, W + 800, 900), C.sage); L.ink(ctx, [[-400, 1300], [W + 400, 1300]], 5, { seed: 900 });
    tortoise(ctx, 430, 1420, 1.25, t, { shell: 'natural', neck: 0.8, look: 0.2 });
    // a door, window and chimney painted onto the dome, as the wrong idea
    L.shape(ctx, L.rrect(360, 950, 120, 170, 50), { fill: C.terra, line: 6, seed: 901 }); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(460, 1040, 8, 0, TAU); ctx.fill();
    L.shape(ctx, L.rect(220, 1000, 90, 80), { fill: C.skyL, line: 5, seed: 902 }); L.ink(ctx, [[265, 1000], [265, 1080]], 4, { seed: 903 }); L.ink(ctx, [[220, 1040], [310, 1040]], 4, { seed: 904 });
    L.shape(ctx, L.rect(530, 820, 60, 110), { fill: C.terraD, line: 5, seed: 905 }); smoke(ctx, t, 560, 800, 40, 906);
    const x = EO(t, w(6, 'house') - 0.05, w(6, 'house') + 0.3);
    if (x > 0) { L.ink(ctx, [[180, 760], [180 + 720 * x, 760 + 520 * x]], 26, { seed: 910, color: C.terraD, taper: false }); L.ink(ctx, [[900, 760], [900 - 720 * x, 760 + 520 * x]], 26, { seed: 911, color: C.terraD, taper: false }); }
    ctx.restore(); ctx.save(); card(ctx, 'NOT A HOUSE', 540, 330, { px: 80, k: pk(t, w(6, 'shell') - 0.1), bg: C.cream, rot: 0.03 }); ctx.restore(); };

  // BONES: x-ray: ribs + spine fused into the dome; counter 50+
  S.bones = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.bones, b: CUT.sick, z0: 1.0, z1: 1.1, cy: 1000, punch: [w(7, 'fused'), w(7, 'plates')] });
    ground(ctx, C.tealD); for (let k = 0; k < 14; k++) L.ink(ctx, [[-100, 300 + k * 110], [1200, 260 + k * 110]], 2, { seed: 920 + k, color: H.rgba(C.tealL, 0.35), breaks: 0.5 });
    tortoise(ctx, 390, 1400, 1.4, t, { shell: 'xray', neck: 0.8, look: 0.3, seams: false });
    ctx.restore(); ctx.save();
    card(ctx, 'RIBS', 240, 1500, { px: 60, k: pk(t, w(7, 'ribs') - 0.1), bg: C.cream, rot: -0.05 }); card(ctx, 'SPINE', 540, 560, { px: 60, k: pk(t, w(7, 'spine') - 0.1), bg: C.cream, rot: 0.03 });
    const n = Math.round(50 * EO(t, w(7, 'more'), w(7, 'fifty') + 0.1)); burst(ctx, 860, 400, 140, pk(t, w(7, 'more') - 0.12), C.mustard, (t < w(7, 'more') ? '?' : n >= 50 ? '50+' : '' + n), 80, S2(t) * 0.2, C.ink);
    card(ctx, 'BONY PLATES', 830, 560, { px: 46, k: pop(t, w(7, 'plates') - 0.1), bg: C.cream, rot: 0.06 });
    ctx.restore(); };

  // SICK: vet table, thermometer, pneumonia x2, 45-day counter and an untouched leaf
  S.sick = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.sick, b: CUT.vet, z0: 1.06, z1: 1.0, cy: 1000, punch: [w(8, 'twice'), w(8, 'eating')] });
    ground(ctx, C.skyL); L.plane(ctx, L.rect(-400, 1280, W + 800, 900), C.creamD); L.shape(ctx, L.rect(60, 1200, 960, 110), { fill: C.cream, line: 6, seed: 940 });
    tortoise(ctx, 470, 1260, 1.05, t, { shell: 'burnt', neck: 0.35, look: -0.3, eyes: 'sad', mouth: 'sad', therm: t < w(8, '45') });
    // leaf in a dish, untouched; wilts as the days tick
    const dk = EO(t, w(8, '45'), w(8, 'eating') + 0.2); ctx.save(); ctx.translate(880, 1200); L.shape(ctx, L.ellipse(0, 0, 110, 30, 20), { fill: C.terraL, line: 5, seed: 941 }); ctx.rotate(-0.3 + dk * 0.9); L.shape(ctx, L.spline([[0, -10], [60, -80], [130, -60], [110, -10]], true, 8), { fill: H.lerp ? (dk > 0.5 ? C.olive : C.sage) : C.sage, line: 5, seed: 942 }); ctx.restore();
    ctx.restore(); ctx.save();
    card(ctx, 'PNEUMONIA', 400, 320, { px: 74, k: pk(t, w(8, 'pneumonia') - 0.12), bg: C.cream, rot: -0.04 }); burst(ctx, 830, 330, 100, pop(t, w(8, 'twice') - 0.1), C.terra, 'x2', 70, S2(t) * 0.2);
    const d = Math.round(45 * EO(t, w(8, '45') - 0.05, w(8, 'eating')));
    if (t > w(8, '45') - 0.25) { ctx.save(); ctx.translate(540, 620); ctx.scale(pk(t, w(8, '45') - 0.25), pk(t, w(8, '45') - 0.25)); L.shape(ctx, L.rrect(-200, -130, 400, 260, 20), { fill: C.cream, line: 6, seed: 945 }); L.plane(ctx, L.rect(-200, -130, 400, 60), C.terra); L.text(ctx, String(d), 0, 30, { font: AS(130), fill: C.ink, align: 'center', base: 'middle' }); L.text(ctx, 'DAYS NO FOOD', 0, -100, { font: JO(38), fill: C.cream, align: 'center', base: 'middle', maxW: 380 }); ctx.restore(); }
    ctx.restore(); };

  // VET: the quiet low. dusk room, worried vet, Freddy small on the table, lamp dims
  S.vet = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.vet, b: CUT.team, z0: 1.0, z1: 1.12, cy: 1000 });
    const dim = ph(t, w(9, 'sleep') - 0.3, w(9, 'sleep') + 0.6);
    ground(ctx, C.dusk); L.plane(ctx, L.rect(-400, 1300, W + 800, 900), C.duskD);
    L.rays(ctx, 760, 200, 10, 1200, H.rgba(C.mustardL, 0.22 * (1 - dim * 0.7)), { rot: 1.2, k: 0.6 });
    ctx.save(); ctx.translate(760, -100); ctx.rotate(Math.sin(t * 1.4) * 0.05); ctx.translate(-760, 100); L.shape(ctx, L.spline([[700, 120], [820, 120], [880, 260], [640, 260]], true, 3), { fill: C.mustard, line: 5, seed: 950 }); L.ink(ctx, [[760, -100], [760, 120]], 4, { seed: 951 }); ctx.restore();
    person(ctx, 300, 1460, 1.45, t, { coat: C.cream, coatD: C.creamD, pants: C.duskD, worry: true, mouth: 'flat', look: 0.8, arms: [[-120, -420], [130, -440]], hold: (c) => { L.shape(c, L.rrect(-60, -520, 200, 250, 12), { fill: C.oat, line: 5, seed: 952 }); for (let k = 0; k < 4; k++) L.ink(c, [[-30, -470 + k * 44], [110, -470 + k * 44]], 4, { seed: 953 + k, color: C.charL }); } });
    L.shape(ctx, L.rect(520, 1200, 520, 100), { fill: C.creamD, line: 6, seed: 958 });
    tortoise(ctx, 790, 1215, 0.62, t, { shell: 'burnt', neck: 0.2, eyes: 'shut', mouth: 'flat' });
    ctx.fillStyle = H.rgba('#1E2230', 0.28 * dim); ctx.fillRect(-400, -400, W + 800, HH + 800);
    ctx.restore(); };

  // TEAM: mid-point reward. Starburst, four volunteers pop in, banner on 'avengers'
  S.team = (ctx, t) => { const av = w(10, 'avengers'); ctx.save(); cam(ctx, t, { a: CUT.team, b: CUT.photo, z0: 1.0, z1: 1.06, cy: 1000, punch: [av, w(10, 'stepped')] });
    ground(ctx, C.mustard); L.rays(ctx, 540, 1000, 30, 1900, H.rgba(C.cream, 0.5), { rot: t * 0.25 }); L.plane(ctx, L.rect(-400, 1320, W + 800, 900), C.terra); L.ink(ctx, [[-400, 1320], [W + 400, 1320]], 5, { seed: 960 });
    const crew = [[170, { coat: C.cream, coatD: C.creamD, pants: C.tealD }, 'VET'], [400, { coat: C.teal, glasses: true, alt: true }, 'DESIGNER'], [640, { coat: C.sageD, coatD: C.olive, pants: C.char }, 'SURGEON'], [880, { coat: C.plum, coatD: '#4E3646', hat: C.terra, alt: true }, 'ARTIST']];
    crew.forEach(([x, o, lab], i) => { const k = 0.82 + 0.18 * L.back(ph(t, w(10, 'then') + i * 0.12 - 0.1, w(10, 'then') + i * 0.12 + 0.18), 2.4); person(ctx, x, 1410, 1.0 * k, t, Object.assign({ ph: i, bo: i * 0.7, arms: t > av ? [[-150, -330], [130, -840]] : [[-150, -330], [150, -330]], wave: t > av, mouth: t > av ? 'o' : undefined, look: 0 }, o));
    });
    ctx.restore(); ctx.save(); const bk = 0.5 + 0.5 * L.back(ph(t, av - 0.12, av + 0.14), 2.6);
    ctx.translate(540, 430); ctx.rotate(-0.04); ctx.scale(bk, bk); L.shape(ctx, L.spline([[-470, -110], [470, -110], [430, 0], [470, 110], [-470, 110], [-430, 0]], true, 4), { fill: C.teal, line: 7, seed: 970 });
    L.text(ctx, 'ANIMAL AVENGERS', 0, 8, { font: AS(84), fill: C.cream, plate: C.ink, align: 'center', base: 'middle', maxW: 820 }); ctx.restore();
    ctx.save(); [[120, 330], [960, 600], [180, 760]].forEach(([x, y], i) => L.sparkle(ctx, x, y, 50 * pop(t, av + i * 0.1), { fill: C.cream, rot: t })); ctx.restore(); };

  // PHOTO: cameras flash from every side; a healthy tortoise slides in for comparison
  S.photo = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.photo, b: CUT.cad, z0: 1.0, z1: 1.08, cy: 1000, punch: [w(11, 'healthy')] });
    ground(ctx, C.sageL); L.plane(ctx, L.rect(-400, 1300, W + 800, 900), C.oat); L.ink(ctx, [[-400, 1300], [W + 400, 1300]], 5, { seed: 980 });
    const hv = EO(t, w(11, 'healthy') - 0.3, w(11, 'healthy') + 0.4), shift = -170 * hv;
    tortoise(ctx, 500 + shift, 1420, 0.95 - 0.12 * hv, t, { shell: 'burnt', neck: 0.6, look: Math.sin(t * 4) * 0.8, eyes: 'wide' });
    if (hv > 0) tortoise(ctx, 1500 - 710 * hv, 1470, 0.78, t, { shell: 'natural', neck: 0.8, look: -0.6, flip: true, walk: hv < 1 });
    const flashes = [w(11, 'photographed'), w(11, 'every'), w(11, 'angle'), w(11, 'angle') + 0.35]; const cams = [[170, 560, 0.5], [900, 520, -0.5], [120, 1000, 1.2], [960, 980, -1.1]];
    cams.forEach(([x, y, r], i) => camera(ctx, x, y, 0.9, r * 0.4, Math.max(0, 1 - Math.abs(t - flashes[i] - 0.05) / 0.25)));
    ctx.restore(); ctx.save(); card(ctx, 'EVERY ANGLE', 540, 300, { px: 72, k: pk(t, w(11, 'every') - 0.1), bg: C.cream, rot: -0.03 }); card(ctx, 'HEALTHY', 820, 1080, { px: 50, k: pop(t, w(11, 'healthy') - 0.05), bg: C.sage, rot: 0.05 });
    ctx.restore(); };

  // CAD: 1950s monitor, a wireframe shell turning
  S.cad = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.cad, b: CUT.print, z0: 1.12, z1: 1.0, cy: 950, punch: [w(12, 'computer')] });
    ground(ctx, C.terraL); L.rays(ctx, 540, 950, 24, 1600, H.rgba(C.cream, 0.35), { rot: -t * 0.05 }); L.plane(ctx, L.rect(-400, 1380, W + 800, 900), C.natL); L.ink(ctx, [[-400, 1380], [W + 400, 1380]], 5, { seed: 990 });
    monitor(ctx, 540, 1000, 1.35, t, (t * 0.35) % 1, EO(t, w(12, 'fit') - 0.1, w(12, 'over') + 0.2));
    person(ctx, 120, 1900, 1.4, t, { coat: C.teal, glasses: true, alt: true, look: 1, arms: [[-120, -360], [150, -520]] });
    ctx.restore(); ctx.save(); card(ctx, 'DESIGNED ON A COMPUTER', 540, 330, { px: 58, k: pk(t, w(12, 'designer') - 0.1), bg: C.cream, rot: 0.02 }); card(ctx, 'FITS OVER WHAT\'S LEFT', 560, 470, { px: 50, k: pop(t, w(12, 'left') - 0.1), bg: C.mustard, rot: -0.03 }); ctx.restore(); };

  // PRINT: print head lays the shell; then four pieces slide and click together, counter 1-4
  S.print = (ctx, t) => { const fr = w(13, 'four'), lk = w(13, 'lock'); ctx.save(); cam(ctx, t, { a: CUT.print, b: CUT.corn, z0: 1.0, z1: 1.06, cy: 1000, punch: [fr, lk] });
    ground(ctx, C.skyL); L.plane(ctx, L.rect(-400, 1360, W + 800, 900), C.sky); L.ink(ctx, [[-400, 1360], [W + 400, 1360]], 5, { seed: 1000 });
    // printer frame
    L.shape(ctx, L.rect(70, 480, 40, 880), { fill: C.char, line: 5, seed: 1001 }); L.shape(ctx, L.rect(970, 480, 40, 880), { fill: C.char, line: 5, seed: 1002 }); L.shape(ctx, L.rect(70, 450, 940, 50), { fill: C.charL, line: 5, seed: 1003 });
    L.shape(ctx, L.rect(110, 1300, 860, 40), { fill: C.charL, line: 5, seed: 1004 });
    const sp = EI(t, lk - 0.3, lk + 0.15), off = 110 * (1 - sp), sc = 1.12;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([dx, dy], q) => { const vis = q < 1 ? 1 : ph(t, fr + (q - 1) * 0.28 - 0.1, fr + (q - 1) * 0.28 + 0.05); if (vis <= 0) return; quad(ctx, 540 + dx * off, 1300 + dy * off * 0.6 - (dy < 0 ? 40 * (1 - sp) : 0), sc, q, 'blank'); });
    const nx = 540 + Math.sin(t * 9) * 330; tube(ctx, [[nx, 500], [nx, 640]], 22, C.charL, 4); L.shape(ctx, L.rrect(nx - 70, 620, 140, 100, 14), { fill: C.char, line: 5, seed: 1005 }); L.ink(ctx, [[nx, 720], [nx, 760]], 6, { seed: 1006, color: C.plastic });
    if (sp > 0.95) L.sparkle(ctx, 540, 1000, 90 * pop(t, lk + 0.1, lk + 0.6), { fill: C.cream, rot: t });
    ctx.restore(); ctx.save(); const n = t < fr - 0.1 ? 1 : Math.min(4, 2 + Math.floor((t - fr + 0.1) / 0.28)); burst(ctx, 870, 330, 120, pk(t, fr - 0.12), C.mustard, n + '/4', 70, S2(t) * 0.2, C.ink);
    card(ctx, 'CLICK!', 300, 360, { px: 70, k: pop(t, lk - 0.05), bg: C.cream, rot: -0.07 }); ctx.restore(); };

  // CORN: a corn cob becomes a filament spool. Silence beat before 'corn'
  S.corn = (ctx, t) => { const cn = w(14, 'corn'); ctx.save(); cam(ctx, t, { a: CUT.corn, b: CUT.paint, z0: 1.0, z1: 1.1, cy: 1000, punch: [cn] });
    ground(ctx, C.sage); L.rays(ctx, 540, 1000, 30, 1900, H.rgba(C.mustardL, 0.4), { rot: t * 0.15 }); L.plane(ctx, L.rect(-400, 1420, W + 800, 900), C.sageD);
    spool(ctx, 760, 1180, 1.15, t); const k = pk(t, cn - 0.15); corn(ctx, 300, 1050, 1.35 * k, -0.25 + Math.sin(S2(t) * 4) * 0.04);
    L.arrow ? L.arrow(ctx, [420, 820], [640, 960], { color: C.ink, w: 9 }) : 0;
    ctx.restore(); ctx.save(); card(ctx, 'PLASTIC = ?', 540, 330, { px: 80, k: pk(t, w(14, 'plastic') - 0.1), bg: C.cream, rot: -0.03 }); burst(ctx, 820, 600, 150, pop(t, cn - 0.08), C.mustard, 'CORN!', 70, S2(t) * 0.2, C.ink); ctx.restore(); };

  // PAINT: an artist's brush paints the blank shell into the real-looking one
  S.paint = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.paint, b: CUT.record, z0: 1.08, z1: 1.0, cy: 1000, punch: [w(15, 'real')] });
    ground(ctx, C.pink); L.shape(ctx, L.kidney(860, 420, 160, 0.2), { fill: C.terraL, line: 4, seed: 1010 }); L.plane(ctx, L.rect(-400, 1330, W + 800, 900), C.plum);
    const pu = EI(t, w(15, 'artist'), w(15, 'real') + 0.2);
    tortoise(ctx, 440, 1440, 1.25, t, { shell: 'blank', paint: pu, neck: 0.8, look: -0.6, lookY: -1, scar: true });
    const bx = 440 + (-380 + 760 * pu) * 1.25, by = 1440 - 300 * 1.25 + Math.sin(t * 14) * 40;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(-0.6); tube(ctx, [[0, -40], [0, -360]], 26, C.terraD, 4); L.shape(ctx, L.rect(-20, -60, 40, 40), { fill: C.creamD, line: 4, seed: 1011 }); L.shape(ctx, L.spline([[-18, -20], [18, -20], [8, 40], [0, 54], [-8, 40]], true, 4), { fill: C.amber, line: 4, seed: 1012 }); ctx.restore();
    ctx.restore(); ctx.save(); card(ctx, 'HAND-PAINTED', 540, 330, { px: 76, k: pk(t, w(15, 'handpainted') - 0.1), bg: C.cream, rot: 0.03 }); card(ctx, 'NON-TOXIC PAINT', 300, 520, { px: 40, font: JO(40), k: pop(t, w(15, 'look') - 0.1), bg: C.sageL, rot: -0.05 }); ctx.restore(); };

  // RECORD: a world-record certificate + Freddy proud
  S.record = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.record, b: CUT.end, z0: 1.0, z1: 1.06, cy: 1000, punch: [w(16, 'first')] });
    ground(ctx, C.teal); L.rays(ctx, 540, 800, 30, 1900, H.rgba(C.tealL, 0.4), { rot: t * 0.08 }); L.plane(ctx, L.rect(-400, 1400, W + 800, 900), C.tealD);
    scroll(ctx, 540, 640, 1.05, [['WORLD RECORD', AS(72), C.terraD], ['THE FIRST', OS(80), C.teal], ['3D-PRINTED', AS(84)], ['TORTOISE SHELL', AS(70)]], pk(t, w(16, 'guinness') - 0.15));
    tortoise(ctx, 470, 1440, 0.82, t, { shell: 'printed', neck: 1, look: 0.3, eyes: 'happy', mouth: 'smile', scar: true });
    [[150, 300], [930, 1200], [130, 1250]].forEach(([x, y], i) => L.sparkle(ctx, x, y, 44 + 10 * Math.sin(t * 5 + i), { fill: C.cream, rot: t * (i % 2 ? -1 : 1) }));
    ctx.restore(); };

  // ---------- captions ----------
  const GROUPS = [[4, 3], [3, 4], [3, 3, 4], [2, 3, 2, 4], [2, 5], [2], [3, 3], [3, 3, 4, 3], [3, 1, 4, 2], [3, 5], [4, 2], [3, 3, 2, 3], [2, 3, 3, 3, 3], [4, 3], [3, 3], [3, 4], [3, 2, 3], [3, 4, 3]];
  const CAPS = (() => { const out = []; P.forEach((p, i) => { const ws = p.words, labs = p.text.replace(/[.,:!?]/g, '').split(/\s+/); let j = 0; (GROUPS[i] || [ws.length]).forEach((n) => { const g = []; for (let q = 0; q < n && j < ws.length; q++, j++) g.push([labs[j] || ws[j][0], ws[j][1]]); if (g.length) out.push({ s: g[0][1], e: j < ws.length ? ws[j][1] : p.e + 0.25, grp: g }); }); }); return out; })();
  const CAPY = { team: 1610, record: 1610, name: 1560, bones: 1640, sick: 1500 };
  const CUTS = Object.values(CUT);
  function captions(ctx, t, id) { if (t < 1.8) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.02); if (!c || !c.grp.length) return; const lastW = c.grp[c.grp.length - 1][1]; if (CUTS.some((x) => x > lastW + 0.05 && t >= x)) return; if (CUTS.some((x) => x > c.s && x - c.e < 0.16 && t >= x - 0.02)) return;
    const size = 90, y = CAPY[id] || 1600; ctx.save(); ctx.font = AS(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 26, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 130) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.1));
    ctx.translate(540, y); ctx.scale(sc * k, sc * k); let x = -total / 2; words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.mustardL : C.cream; ctx.globalAlpha = on ? 1 : 0.65; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; }); ctx.restore(); }

  const ORDER = [['hook', 0], ['name', CUT.name, 'iris', [560, 900]], ['fire', CUT.fire, 'wipe', C.terra], ['fix', CUT.fix, 'iris', [540, 1000]], ['cant', CUT.cant, 'cut'], ['house', CUT.house, 'wipe', C.mustard],
    ['bones', CUT.bones, 'iris', [540, 1100]], ['sick', CUT.sick, 'wipe', C.sky], ['vet', CUT.vet, 'cut'], ['team', CUT.team, 'iris', [540, 1000]], ['photo', CUT.photo, 'wipe', C.sage], ['cad', CUT.cad, 'iris', [540, 1000]],
    ['print', CUT.print, 'wipe', C.char], ['corn', CUT.corn, 'iris', [300, 1050]], ['paint', CUT.paint, 'wipe', C.plum], ['record', CUT.record, 'iris', [540, 640]], ['end', CUT.end, 'iris', [540, 1000]]], TR = 0.3;
  const half = (o) => (o[2] === 'cut' ? 0 : TR / 2);
  function explainer(ctx, Wd, Hd, t) { L.setClock(t); let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + half(ORDER[i + 1])) i++; const cur = ORDER[i], next = ORDER[i + 1], h = next ? half(next) : 0;
    if (next && h && t >= next[1] - h) { const u = H.ease.inOut(ph(t, next[1] - h, next[1] + h)); ctx.save(); S[cur[0]](ctx, t); ctx.restore();
      if (next[2] === 'wipe') { const xe = (1 - u) * (W + 160) - 80; ctx.save(); ctx.beginPath(); ctx.rect(xe, 0, W + 400, HH); ctx.clip(); S[next[0]](ctx, t); ctx.restore(); L.plane(ctx, L.rect(xe - 80, -20, 80, HH + 40), next[3]); L.ink(ctx, [[xe, -20], [xe, HH + 20]], 6, { seed: 700, taper: false }); }
      else { const [ix, iy] = next[3], r = u * 1500 + 1; ctx.save(); ctx.beginPath(); ctx.arc(ix, iy, r, 0, TAU); ctx.clip(); S[next[0]](ctx, t); ctx.restore(); if (u < 1) L.ink(ctx, L.ellipse(ix, iy, r, r, 64), 12, { closed: true, seed: 701 }); } }
    else { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
    captions(ctx, t, cur[0]); L.paperFinish(ctx, Wd, Hd, 0.8); }

  const BOOST = { paper: 7, stroke: 7, count: 18, shutter: 5.6, click: 10, typing: 5, blip: 4, sparkle: 4.5, roller: 4, tock: 3.1, riser: 10, pop: 2.1, whoosh: 2.1, swish: 2.2, ding: 1.9, error: 2.2, slap: 2.1, crtOn: 1.9, powerup: 1.9, thud: 1.4, success: 1.3 };
  function scoreSound(k0) { const k = { play: (n, t, o = {}) => k0.play(n, t, Object.assign({}, o, { gain: (o.gain ?? 0.5) * (BOOST[n] || 1) })) };
    const wipe = (t) => k.play('paper', t - 0.12, { gain: 0.45 }), iris = (t) => k.play('whoosh', t - 0.15, { dur: 0.3, gain: 0.35, top: 1600 });
    k.play('thud', 0.02, { f: 90, gain: 0.4 }); k.play('stamp', w(0, '85') - 0.08, { gain: 0.5 }); k.play('roller', w(1, 'printed') - 0.25, { dur: 1.1, gain: 0.3 }); k.play('sparkle', w(1, 'new') - 0.05, { n: 3, gain: 0.3 }); k.play('pop', w(1, 'printed') - 0.08, { f: 700, gain: 0.4 });
    iris(CUT.name); k.play('pop', w(2, 'freddy') - 0.08, { f: 620, gain: 0.45 }); k.play('tock', w(2, 'burns') - 0.05, { f: 500, gain: 0.35 });
    wipe(CUT.fire); k.play('stamp', w(3, '2015') - 0.1, { gain: 0.5 }); k.play('riser', w(3, 'forest') - 0.1, { dur: 1.0, gain: 0.18 }); k.play('thud', w(3, 'fire'), { f: 60, gain: 0.45 }); k.play('pop', w(3, 'legs') - 0.08, { f: 500, gain: 0.35 }); k.play('impact', w(3, 'shell') - 0.05, { gain: 0.4 });
    iris(CUT.fix); k.play('swish', CUT.fix + 0.15, { dur: 0.5, gain: 0.35 }); k.play('ding', w(4, 'new'), { f: 'E6', gain: 0.18 });
    k.play('stamp', w(5, 'cant') - 0.08, { gain: 0.8 }); k.play('error', w(5, 'cant') + 0.05, { f: 'C4', gain: 0.14 }); k.play('swish', w(5, 'cant') + 0.05, { dur: 0.3, gain: 0.3 });
    wipe(CUT.house); k.play('pop', w(6, 'house') - 0.3, { f: 900, gain: 0.3 }); k.play('stroke', w(6, 'house') - 0.05, { dur: 0.35, gain: 0.4 });
    iris(CUT.bones); k.play('pop', w(7, 'ribs') - 0.08, { f: 640, gain: 0.4 }); k.play('pop', w(7, 'spine') - 0.08, { f: 760, gain: 0.4 }); k.play('impact', w(7, 'fused') - 0.05, { gain: 0.4 }); k.play('count', w(7, 'more'), { dur: 0.7, gain: 0.25 }); k.play('ding', w(7, 'plates'), { f: 'C6', gain: 0.2 });
    wipe(CUT.sick); k.play('pop', w(8, 'pneumonia') - 0.1, { f: 520, gain: 0.4 }); k.play('slap', w(8, 'twice') - 0.08, { gain: 0.35 }); k.play('count', w(8, '45') - 0.05, { dur: 1.2, gain: 0.25 }); k.play('thud', w(8, 'eating'), { f: 80, gain: 0.3 });
    k.play('thud', CUT.vet + 0.05, { f: 55, gain: 0.3 }); k.play('click', w(9, 'sleep') - 0.3, { gain: 0.3 });
    iris(CUT.team); k.play('riser', CUT.team - 0.2, { dur: 0.6, gain: 0.25 }); [0, 0.12, 0.24, 0.36].forEach((d) => k.play('pop', w(10, 'then') + d - 0.08, { f: 600 + d * 900, gain: 0.35, minor: true })); k.play('impact', w(10, 'avengers') - 0.05, { gain: 0.6 }); k.play('stamp', w(10, 'avengers') - 0.04, { gain: 0.5 }); k.play('success', w(10, 'stepped'), { gain: 0.22 });
    wipe(CUT.photo); [w(11, 'photographed'), w(11, 'every'), w(11, 'angle'), w(11, 'angle') + 0.35].forEach((tt) => k.play('shutter', tt, { gain: 0.5 })); k.play('swish', w(11, 'healthy') - 0.3, { dur: 0.5, gain: 0.3 });
    iris(CUT.cad); k.play('crtOn', CUT.cad + 0.05, { gain: 0.25 }); k.play('typing', w(12, 'designer'), { dur: 1.0, gain: 0.3 }); k.play('blip', w(12, 'computer'), { f: 'E6', gain: 0.3 });
    wipe(CUT.print); k.play('roller', CUT.print + 0.1, { dur: 2.2, gain: 0.22 }); [0, 0.28, 0.56].forEach((d) => k.play('click', w(13, 'four') + d - 0.05, { gain: 0.45 })); k.play('press', w(13, 'lock') - 0.05, { gain: 0.5 }); k.play('tock', w(13, 'lock') + 0.08, { f: 1300, gain: 0.45 });
    iris(CUT.corn); k.play('pop', w(14, 'plastic') - 0.08, { f: 520, gain: 0.35 }); k.play('impact', w(14, 'corn') - 0.08, { gain: 0.55 }); k.play('ding', w(14, 'corn') + 0.05, { f: 'G5', gain: 0.2 });
    wipe(CUT.paint); k.play('stroke', w(15, 'artist'), { dur: 2.0, gain: 0.4 }); k.play('sparkle', w(15, 'real') - 0.05, { n: 3, gain: 0.3 });
    iris(CUT.record); k.play('powerup', w(16, 'guinness') - 0.1, { gain: 0.2 }); k.play('stamp', w(16, 'first') - 0.05, { gain: 0.5 }); k.play('sparkle', w(16, 'shell') - 0.1, { n: 3, gain: 0.3 });
    iris(CUT.end); k.play('pop', w(17, 'honest') - 0.08, { f: 620, gain: 0.45 }); k.play('pop', w(17, 'printed') - 0.08, { f: 820, gain: 0.5 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.__CUT = CUT;
})();
