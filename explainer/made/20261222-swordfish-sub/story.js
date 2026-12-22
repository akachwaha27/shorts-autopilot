// ===== Mid-century Cartoon (deep-sea print palette: sea teal, abyss navy, mustard lamp light, coral sail, cream hull, dusty-navy swordfish; no neon),
// vertical 1080x1920: "Why did a swordfish stab a submarine?" (DSV Alvin, Dive 202, 6 July 1967, ~2,000 ft on the Blake Plateau off Florida:
// an ~8 ft, ~200 lb swordfish rammed Alvin and its sword wedged in a seam; WHOI says it likely saw a threat in Alvin's sediment plume;
// swordfish heat their eyes and brain up to 15 C above the water (Fritsches et al., Current Biology 2005); the crew ate it, the sword is kept at WHOI.)
// Style grammar from Lemo-Opuscar's Mid-century Cartoon STYLE.md; primitives from its MIT toon.js (window.LEMO, bundled before this file).
// Every figure, prop, layout and timing is original. Unattended run: no storyboard step.
(function () {
  const L = window.LEMO, W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['80px "Alfa Slab One"', '600 40px "Jost"', '700 40px "Oleo Script"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%°')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":3.71,"text":"A fish stabbed a submarine 2,000 feet down. Why?","words":[["a",0.25],["fish",0.34],["stabbed",0.72],["a",1.37],["submarine",1.47],["2000",2.31],["feet",2.68],["down",3.06],["why",3.43]]},{"s":4.38,"e":7.38,"text":"It was 1967, off Florida.","words":[["it",4.38],["was",4.69],["1967",5.17],["off",5.8],["florida",6.27]]},{"s":8.03,"e":11.5,"text":"The sub was Alvin. Its crew was photographing coral.","words":[["the",8.03],["sub",8.28],["was",8.52],["alvin",8.77],["its",9.19],["crew",9.43],["was",9.76],["photographing",10.01],["coral",11.09]]},{"s":11.63,"e":13.06,"text":"Then came a scraping sound.","words":[["then",11.63],["came",11.89],["a",12.15],["scraping",12.21],["sound",12.74]]},{"s":13.37,"e":14.74,"text":"We have been hit by a fish!","words":[["we",13.37],["have",13.5],["been",13.78],["hit",14.05],["by",14.26],["a",14.4],["fish",14.47]]},{"s":15.57,"e":17.68,"text":"An eight-foot swordfish had rammed the hull,","words":[["an",15.57],["eightfoot",15.69],["swordfish",16.21],["had",16.74],["rammed",16.92],["the",17.27],["hull",17.44]]},{"s":18.09,"e":19.96,"text":"and its sword got wedged in a seam.","words":[["and",18.09],["its",18.3],["sword",18.5],["got",18.85],["wedged",19.06],["in",19.47],["a",19.61],["seam",19.68]]},{"s":20.15,"e":22.19,"text":"So why charge an eight-ton machine?","words":[["so",20.15],["why",20.3],["charge",20.51],["an",20.95],["eightton",21.1],["machine",21.68]]},{"s":22.73,"e":24.33,"text":"Scientists think it saw a threat.","words":[["scientists",22.73],["think",23.32],["it",23.62],["saw",23.74],["a",23.92],["threat",23.98]]},{"s":24.99,"e":28.33,"text":"Alvin had kicked up a cloud of mud. Swordfish notice that.","words":[["alvin",24.99],["had",25.35],["kicked",25.57],["up",26.01],["a",26.15],["cloud",26.23],["of",26.59],["mud",26.73],["swordfish",26.95],["notice",27.61],["that",28.04]]},{"s":28.73,"e":31.31,"text":"They have a heater right behind their eyes.","words":[["they",28.73],["have",29.03],["a",29.32],["heater",29.4],["right",29.84],["behind",30.2],["their",30.64],["eyes",31.01]]},{"s":31.57,"e":35.83,"text":"It warms their eyes and brain up to fifteen degrees above the icy water,","words":[["it",31.57],["warms",31.72],["their",32.09],["eyes",32.46],["and",32.75],["brain",32.97],["up",33.34],["to",33.48],["fifteen",33.63],["degrees",34.15],["above",34.66],["the",35.03],["icy",35.25],["water",35.47]]},{"s":36.31,"e":38.83,"text":"so they track fast movement better than their prey.","words":[["so",36.31],["they",36.43],["track",36.67],["fast",36.97],["movement",37.21],["better",37.69],["than",38.05],["their",38.29],["prey",38.59]]},{"s":39.22,"e":41.31,"text":"Big shape moving in the dark? Charge.","words":[["big",39.22],["shape",39.44],["moving",39.8],["in",40.23],["the",40.37],["dark",40.59],["charge",40.88]]},{"s":41.47,"e":43.48,"text":"Alvin surfaced, fish still attached.","words":[["alvin",41.47],["surfaced",41.8],["fish",42.34],["still",42.61],["attached",42.94]]},{"s":44.44,"e":47.38,"text":"The sword snapped off. It's still kept in an archive.","words":[["the",44.44],["sword",44.65],["snapped",45.01],["off",45.51],["its",45.73],["still",45.95],["kept",46.31],["in",46.59],["an",46.74],["archive",46.88]]},{"s":47.52,"e":49.88,"text":"And the fish? The crew ate it the next day.","words":[["and",47.52],["the",47.75],["fish",47.97],["the",48.26],["crew",48.48],["ate",48.78],["it",49.0],["the",49.15],["next",49.37],["day",49.66]]},{"s":49.98,"e":52.57,"text":"So who started it: the sub, or the swordfish?","words":[["so",49.98],["who",50.14],["started",50.36],["it",50.9],["the",51.05],["sub",51.28],["or",51.51],["the",51.66],["swordfish",51.89]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 0.95).toFixed(2);
  const CUT = { map: P[1].s - 0.2, coral: P[2].s - 0.15, scrape: P[3].s - 0.08, hit: P[4].s - 0.1, ram: P[5].s - 0.15, wedge: P[6].s - 0.1, why: P[7].s - 0.08,
    threat: P[8].s - 0.12, mud: P[9].s - 0.15, heater: P[10].s - 0.15, temp: P[11].s - 0.08, track: P[12].s - 0.12, charge: P[13].s - 0.1, surface: P[14].s - 0.06,
    sword: P[15].s - 0.15, dinner: P[16].s - 0.06, end: P[17].s - 0.05 };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a)), EO = (t, a, b) => H.ease.out(ph(t, a, b)), EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, end) => L.back(ph(t, a, a + 0.26), 2.2) * (end == null ? 1 : 1 - ph(t, end, end + 0.2));
  const S2 = (t) => L.twos(t);
  const C = { paper: '#F3E7D0', ink: '#2A2226', cream: '#FBF1DC', creamD: '#DCCDAE', sea: '#5E9A96', seaD: '#3C6F70', seaL: '#9FC6BC', abyss: '#22364A', abyssL: '#35506A',
    mustard: '#E3B24C', mustardL: '#F4D995', coral: '#E2735A', coralD: '#B8513D', coralL: '#F2AE98', back: '#3F4F74', backD: '#2C3956', belly: '#DCE0DD', sword: '#57586A',
    mud: '#9B7A57', mudL: '#C7A884', sand: '#E2CB9C', plum: '#6B4566', plumL: '#A98AA3', olive: '#8E9C62', oliveL: '#C6CF9E', skin: '#E3A77C', skinD: '#C98A60', skin2: '#A96F4C', skin2D: '#8C5839',
    hair: '#2F2430', brain: '#EFA79B', brainD: '#D07F76', teal: '#4C8C86', sky: '#A7C2CB' };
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
  const stroke = (ctx, pts, wd, col) => { ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.lineWidth = wd; L.path(ctx, pts, false); ctx.stroke(); };
  // drifting bubbles (seeded, a pure function of t)
  function bubbles(ctx, t, n, x0, x1, y0, y1, seed, col = C.seaL) {
    const r = H.rng(seed); for (let i = 0; i < n; i++) { const bx = r.range(x0, x1), sp = r.range(60, 160), ph0 = r(), rr = r.range(6, 18), span = y1 - y0, y = y1 - ((t * sp + ph0 * span) % span);
      ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(bx + Math.sin(t * 2 + i) * 10, y, rr, 0, TAU); ctx.stroke(); ctx.fillStyle = H.rgba(C.cream, 0.5); ctx.beginPath(); ctx.arc(bx + Math.sin(t * 2 + i) * 10 - rr * 0.35, y - rr * 0.35, rr * 0.25, 0, TAU); ctx.fill(); }
  }
  // marine snow specks + light shafts for the deep
  function deep(ctx, t, col, light = C.seaL, seed = 3) {
    ctx.fillStyle = col; ctx.fillRect(-400, -400, W + 800, HH + 800);
    for (let i = 0; i < 4; i++) { const x = 120 + i * 280 + Math.sin(t * 0.4 + i) * 40; ctx.fillStyle = H.rgba(light, 0.12); ctx.beginPath(); ctx.moveTo(x - 60, -400); ctx.lineTo(x + 60, -400); ctx.lineTo(x + 220, 2300); ctx.lineTo(x - 40, 2300); ctx.fill(); }
    const r = H.rng(seed); ctx.fillStyle = H.rgba(C.cream, 0.45); for (let i = 0; i < 46; i++) { const x = r.range(-100, W + 100), sp = r.range(12, 40), y = (r.range(0, 2400) + t * sp) % 2400 - 200; ctx.beginPath(); ctx.arc(x + Math.sin(t + i) * 12, y, r.range(2.5, 6), 0, TAU); ctx.fill(); }
  }

  // ---------- the swordfish: origin at the base of the sword, sword along +x ----------
  // o.dir (1 / -1 mirror), o.rot, o.wag (0..1 tail amplitude), o.eye ('wide'|'narrow'), o.look, o.sw (sword length 0..1), o.cut (x-ray head window 0..1), o.col
  function swordfish(ctx, x, y, s, t, o = {}) {
    const tt = S2(t), amp = o.wag ?? 0.35, wag = Math.sin(tt * (o.fast ? 22 : 9)) * amp, swL = 420 * (o.sw ?? 1);
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale((o.dir || 1) * s, s);
    if (o.shadow !== false) { ctx.fillStyle = 'rgba(15,25,35,0.18)'; ctx.beginPath(); ctx.ellipse(-380, 150, 420, 36, 0, 0, TAU); ctx.fill(); }
    // tail (wags about the peduncle)
    ctx.save(); ctx.translate(-750, 0); ctx.rotate(wag * 0.35); ctx.scale(1, 1 - Math.abs(wag) * 0.12);
    L.shape(ctx, L.spline([[0, -12], [-70, -80], [-150, -200], [-120, -80], [-100, 0], [-120, 80], [-150, 200], [-70, 80], [0, 12]], true, 6), { fill: C.backD, line: 5, seed: 301, grain: 0.3 }); ctx.restore();
    // fins behind the body
    const fl = Math.sin(tt * 5) * 10;
    L.shape(ctx, L.spline([[-190, -84], [-212, -170], [-262, -252 + fl * 0.3], [-246, -168], [-312, -96]], true, 6), { fill: C.backD, line: 5, seed: 302 });
    L.shape(ctx, L.spline([[-610, -50], [-640, -92], [-660, -48]], true, 5), { fill: C.backD, line: 4, seed: 303 });
    // body
    const top = [[10, -12], [-60, -40], [-170, -82], [-330, -102], [-500, -84], [-640, -44], [-720, -16], [-760, -12]], bot = [[-760, 12], [-720, 16], [-620, 50], [-460, 88], [-280, 98], [-140, 76], [-50, 42], [6, 14]];
    const body = L.spline(top.concat(bot), true, 8), belly = L.spline([[40, 6], [-120, 24], [-320, 34], [-560, 16], [-800, 2], [-800, 200], [40, 200]], true, 6);
    L.shape(ctx, body, { fill: o.col || C.back, line: 6, seed: 304, grain: 0.3, breaks: 0.1, shade: [{ pts: belly, color: C.belly }, { pts: L.spline([[0, -60], [-400, -140], [-800, -60], [-800, -40], [-400, -70], [0, -20]], true, 6), color: C.backD, alpha: 0.5 }] });
    L.ink(ctx, L.spline([[-170, -6], [-400, 10], [-700, 2]], false, 6), 3.5, { seed: 305, color: C.backD, breaks: 0.3 });
    // pectoral fin (in front)
    L.shape(ctx, L.spline([[-150, 46], [-196, 110 + fl], [-292, 186 + fl], [-232, 96], [-212, 54]], true, 6), { fill: C.backD, line: 5, seed: 306 });
    // gill and mouth
    L.ink(ctx, L.spline([[-150, -52], [-178, 0], [-158, 50]], false, 6), 5, { seed: 307 });
    L.ink(ctx, [[-4, 12], [-70, 26], [-104, 22]], 5, { seed: 308 });
    // x-ray window into the head: the eye from behind, the heater, the brain
    if (o.cut > 0.01) {
      const k = o.cut, win = L.ellipse(-120, -18, 150 * k, 100 * k, 36); L.shape(ctx, win, { fill: '#3A2630', line: 6, seed: 309, grain: 0.2 });
      ctx.save(); L.path(ctx, win); ctx.clip();
      L.shape(ctx, L.ellipse(-200, -36, 70, 46, 24), { fill: C.brain, line: 4.5, seed: 310, shade: [{ pts: L.rect(-280, -20, 160, 60), color: C.brainD, alpha: 0.5 }] });
      L.ink(ctx, L.spline([[-250, -50], [-220, -30], [-190, -54], [-160, -32]], false, 6), 4, { seed: 311, color: C.brainD });
      const heat = o.heat ?? 0, hp = 1 + 0.08 * Math.sin(tt * 14) * heat;
      if (heat > 0.01) L.rays(ctx, -95, 10, 16, 150 * heat * hp, H.rgba(C.mustard, 0.55), { rot: tt * 0.8, r0: 30 });
      L.shape(ctx, L.rrect(-140, -6, 90 * hp, 46 * hp, 16), { fill: H.rgba(H.mix(C.coralD, C.coral, heat)), line: 4.5, seed: 312, grain: 0.25 });
      for (let i = 0; i < 3; i++) L.ink(ctx, [[-128 + i * 26, 4], [-122 + i * 26, 34]], 3.5, { seed: 313 + i, color: C.coralD });
      ctx.restore();
    }
    // the eye (huge, like a real swordfish's)
    const big = o.eye === 'wide' ? 1.25 : 1, er = 32 * big, ex = -78, ey = -16;
    if (!(o.cut > 0.4)) {
      L.shape(ctx, L.ellipse(ex, ey, er, er, 24), { fill: C.cream, line: 5, seed: 316, grain: 0 });
      const pr = (o.eye === 'narrow' ? 0.55 : 0.78) * er; ctx.fillStyle = '#1C2333'; ctx.beginPath(); ctx.arc(ex - (o.look ?? 0.25) * 8, ey + 2, pr, 0, TAU); ctx.fill();
      ctx.fillStyle = C.cream; ctx.beginPath(); ctx.arc(ex - 10, ey - 9, pr * 0.28, 0, TAU); ctx.fill();
      if (o.brow) L.ink(ctx, [[ex - 40, ey - 48], [ex + 30, ey - 32]], 9, { seed: 317, color: C.backD });
    } else { L.shape(ctx, L.ellipse(-60, -14, 40, 40, 24), { fill: '#1C2333', line: 5, seed: 318, grain: 0 }); ctx.fillStyle = H.rgba(C.cream, 0.8); ctx.beginPath(); ctx.arc(-70, -26, 9, 0, TAU); ctx.fill(); }
    // the sword
    if (swL > 4) { const sw = L.spline([[0, -14], [swL * 0.45, -8], [swL * 0.96, -2], [swL, 0], [swL * 0.96, 2], [swL * 0.45, 8], [0, 15]], true, 5); L.shape(ctx, sw, { fill: C.sword, line: 4.5, seed: 319, grain: 0.2, shade: [{ pts: L.rect(0, 2, swL + 20, 20), color: '#3E3F4D', alpha: 0.6 }] });
      if (o.sw < 1) L.ink(ctx, [[swL - 4, -8], [swL + 6, -2], [swL - 2, 3], [swL + 5, 9]], 4, { seed: 320 }); }
    ctx.restore();
  }
  // the sword tip alone (snapped piece), along +x from its broken end at the origin
  function swordTip(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); L.shape(ctx, L.spline([[0, -9], [160, -4], [250, 0], [160, 4], [0, 10], [8, 4], [-4, -2]], true, 5), { fill: C.sword, line: 4.5, seed: 330, grain: 0.2 }); ctx.restore(); }

  // ---------- Alvin: origin at hull centre, bow (viewports) to -x ----------
  const HULL = L.spline([[-430, 10], [-400, -90], [-300, -150], [-100, -170], [150, -165], [330, -130], [420, -60], [440, 10], [410, 90], [320, 145], [100, 165], [-150, 165], [-330, 140], [-410, 90]], true, 8);
  function alvin(ctx, x, y, s, t, o = {}) {
    const tt = S2(t), bob = Math.sin(tt * 1.6) * 6;
    ctx.save(); ctx.translate(x, y + bob); ctx.rotate((o.rot || 0) + Math.sin(tt * 1.1) * 0.012); ctx.scale((o.dir || 1) * s, s);
    if (o.sil) { ctx.globalAlpha = 1; }
    const hull = o.sil ? C.abyssL : C.cream, dark = o.sil ? '#2A4058' : C.creamD, sail = o.sil ? '#2A4058' : C.coral;
    // propeller (spins) and fin
    const sp = Math.cos(tt * 18);
    L.shape(ctx, [[430, -40], [520, -120], [540, -110], [500, -20]], { fill: sail, line: 5, seed: 340 });
    stroke(ctx, [[430, 10], [520, 10]], 26, C.ink); L.shape(ctx, L.ellipse(530, 10, 22, 90 * Math.abs(sp) + 8, 18), { fill: dark, line: 5, seed: 341 });
    // skids
    [[-250, 150], [250, 150]].forEach(([a, b]) => stroke(ctx, [[a, b], [a + 30, b + 70]], 26, C.ink)); stroke(ctx, [[-320, 222], [320, 222]], 28, C.ink); stroke(ctx, [[-316, 222], [316, 222]], 14, dark);
    // sail / tower
    L.shape(ctx, L.rrect(-70, -290, 230, 150, 34), { fill: sail, line: 6, seed: 342, shade: [{ pts: L.rect(90, -300, 90, 170), color: C.coralD, alpha: o.sil ? 0 : 0.5 }] });
    if (!o.sil) { L.shape(ctx, L.ellipse(0, -232, 22, 22, 16), { fill: C.seaL, line: 4, seed: 343 }); stroke(ctx, [[110, -290], [110, -340]], 8, C.ink); L.shape(ctx, L.ellipse(110, -344, 12, 12, 12), { fill: C.mustard, line: 3.5, seed: 344 }); }
    // hull
    L.shape(ctx, HULL, { fill: hull, line: 7, seed: 345, grain: 0.3, breaks: 0.08, shade: [{ pts: L.spline([[-460, 60], [0, 80], [460, 60], [460, 220], [-460, 220]], true, 6), color: dark }, { pts: L.rect(250, -200, 260, 400), color: dark, alpha: 0.55 }] });
    // the seam between the upper and lower sections
    L.ink(ctx, L.spline([[-428, 34], [-250, 46], [0, 50], [250, 46], [436, 34]], false, 8), 5, { seed: 346, breaks: 0.15 });
    if (!o.sil) {
      L.text(ctx, 'ALVIN', 70, -60, { font: AS(64), fill: C.ink, plate: C.coralL, align: 'center', base: 'middle' });
      // viewports
      [[-330, -20, 40], [-250, 100, 30], [-190, -60, 26]].forEach(([a, b, r], i) => { L.shape(ctx, L.ellipse(a, b, r + 12, r + 12, 20), { fill: C.sword, line: 5, seed: 347 + i }); L.shape(ctx, L.ellipse(a, b, r, r, 20), { fill: o.lit ? C.mustardL : C.seaD, line: 4, seed: 350 + i, grain: 0.1 }); ctx.fillStyle = H.rgba(C.cream, 0.7); ctx.beginPath(); ctx.arc(a - r * 0.35, b - r * 0.35, r * 0.22, 0, TAU); ctx.fill(); });
    }
    // lamps + beams
    if (o.beams) { ctx.save(); ctx.globalAlpha = 0.28 * o.beams; ctx.fillStyle = C.mustardL; ctx.beginPath(); ctx.moveTo(-430, -60); ctx.lineTo(-1400, -420); ctx.lineTo(-1400, 380); ctx.closePath(); ctx.fill(); ctx.restore(); }
    L.shape(ctx, L.ellipse(-430, -60, 22, 22, 16), { fill: C.mustard, line: 4.5, seed: 353 });
    // manipulator arm
    const arm = L.spline([[-360, 110], [-450, 160 + Math.sin(tt * 2) * 10], [-520, 130 + Math.sin(tt * 2) * 14]], false, 8); stroke(ctx, arm, 30, C.ink); stroke(ctx, arm, 18, dark);
    const e = arm[arm.length - 1]; L.ink(ctx, [[e[0], e[1]], [e[0] - 34, e[1] - 24]], 9, { seed: 354 }); L.ink(ctx, [[e[0], e[1]], [e[0] - 36, e[1] + 18]], 9, { seed: 355 });
    ctx.restore();
  }
  // where the sword enters the seam, in screen space, for an Alvin at (x, y, s)
  const seamPt = (x, y, s, lx, dir = 1) => [x + dir * lx * s, y + 46 * s];

  // ---------- a person (egg head, side-swept hair) ----------
  function face(ctx, x, y, s, t, o = {}) {
    const tt = S2(t), A = o.alt, skin = A ? C.skin2 : C.skin, skD = A ? C.skin2D : C.skinD, sh = o.shake ? Math.sin(tt * 40) * 6 * o.shake : 0;
    ctx.save(); ctx.translate(x + sh, y); ctx.scale(s, s);
    L.shape(ctx, L.spline([[-230, 260], [-212, 80], [-120, 10], [120, 10], [212, 80], [230, 260]], true, 7), { fill: o.shirt || C.plum, line: 5.5, seed: 401 });
    L.shape(ctx, L.rect(-42, -70, 84, 90), { fill: skD, line: 4.5, seed: 402 });
    const hy = -220;
    L.shape(ctx, L.spline([[-140, hy + 30], [-156, hy - 90], [-96, hy - 206], [50, hy - 222], [150, hy - 130], [158, hy + 60], [120, hy + 150], [-124, hy + 150]], true, 7), { fill: A ? C.mud : C.hair, line: 5, seed: 403 });
    [-1, 1].forEach((m) => L.shape(ctx, L.ellipse(m * 126, hy + 14, 24, 36, 18), { fill: skin, line: 5, seed: 404 + m }));
    L.shape(ctx, L.spline([[0, hy - 158], [96, hy - 130], [126, hy - 20], [114, hy + 76], [56, hy + 150], [-56, hy + 150], [-114, hy + 76], [-126, hy - 20], [-96, hy - 130]], true, 8), { fill: skin, line: 6, seed: 406, grain: 0.22, shade: [{ pts: L.spline([[50, hy - 170], [180, hy - 170], [180, hy + 170], [40, hy + 170], [80, hy]], true, 6), color: skD, alpha: 0.55 }] });
    L.shape(ctx, L.spline([[-134, hy - 18], [-122, hy - 142], [-20, hy - 190], [112, hy - 150], [134, hy - 30], [84, hy - 86], [-30, hy - 108], [-104, hy - 70]], true, 7), { fill: A ? C.mud : C.hair, line: 5, seed: 407 });
    const bl = ((tt + (o.bo || 0.8)) % 2.9) < 0.16 && t > 0.5, e = o.eyes || 'open', lk = (o.look || 0) * 12, ly = (o.lookY || 0) * 10;
    [-1, 1].forEach((m) => { const ex = m * 52, ey = hy - 12;
      if (e === 'calm' || bl) L.ink(ctx, [[ex - 28, ey], [ex, ey + 12], [ex + 28, ey]], 8, { seed: 408 });
      else { const R = e === 'wide' ? 38 : 28; L.shape(ctx, L.ellipse(ex, ey, R, R * 1.15, 24), { fill: C.cream, line: 5, seed: 409 + m, grain: 0 }); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(ex + lk, ey + ly, e === 'wide' ? 11 : 14, 0, TAU); ctx.fill(); }
      const up = (o.brows || 0) * 26; L.ink(ctx, [[ex - 34, ey - 56 - up], [ex + 34, ey - 56 - up - m * (o.brows ? 6 : 0)]], 12, { seed: 411 + m, color: A ? C.mud : C.hair }); });
    L.ink(ctx, [[4, hy + 4], [26, hy + 42], [0, hy + 48]], 6, { seed: 413 });
    const m = o.mouth || 'smile', my = hy + 92;
    if (m === 'o') L.shape(ctx, L.ellipse(0, my + 6, 34, 44 + Math.sin(tt * 8) * 5, 20), { fill: C.coralD, line: 6, seed: 414 });
    else if (m === 'flat') L.ink(ctx, [[-34, my], [34, my - 4]], 8, { seed: 415 });
    else if (m === 'chew') { const c = Math.abs(Math.sin(tt * 9)); L.shape(ctx, L.ellipse(0, my + 4, 40, 8 + c * 18, 18), { fill: C.coralD, line: 6, seed: 416 }); }
    else L.shape(ctx, L.spline([[-56, my - 14], [0, my - 4], [56, my - 14], [34, my + 24], [0, my + 34], [-34, my + 24]], true, 6), { fill: C.coralD, line: 6, seed: 417 });
    if (o.cap) { L.shape(ctx, L.spline([[-150, hy - 80], [-120, hy - 190], [0, hy - 236], [120, hy - 190], [150, hy - 80]], true, 6), { fill: o.cap, line: 6, seed: 418 }); L.shape(ctx, L.rrect(-170, hy - 96, 340, 34, 14), { fill: o.cap, line: 5, seed: 419 }); }
    ctx.restore();
  }
  // a porthole with someone inside (clipped), seen from outside the hull
  function porthole(ctx, x, y, r, t, draw) {
    L.shape(ctx, L.ellipse(x, y, r + 48, r + 48, 40), { fill: C.sword, line: 7, seed: 420 }); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; L.shape(ctx, L.ellipse(x + Math.cos(a) * (r + 25), y + Math.sin(a) * (r + 25), 9, 9, 10), { fill: C.creamD, line: 3.5, seed: 421 + i, grain: 0 }); }
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); ctx.fillStyle = C.mustardL; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); L.rays(ctx, x, y + r * 0.3, 18, r * 2, H.rgba(C.cream, 0.5), { rot: t * 0.1 }); draw(); ctx.fillStyle = H.rgba(C.seaL, 0.22); ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    ctx.strokeStyle = H.rgba(C.cream, 0.55); ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(x, y, r * 0.78, 3.6, 4.4); ctx.stroke(); ctx.restore();
    L.ink(ctx, L.ellipse(x, y, r, r, 64), 8, { closed: true, seed: 431 });
  }
  function camera(ctx, x, y, s, rot, flash) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); L.shape(ctx, L.rrect(-90, -55, 180, 110, 16), { fill: C.ink, line: 5, seed: 440 }); L.shape(ctx, L.ellipse(0, 4, 40, 40, 20), { fill: C.sword, line: 5, seed: 441 }); L.shape(ctx, L.ellipse(0, 4, 22, 22, 16), { fill: C.seaD, line: 3, seed: 442 }); L.shape(ctx, L.rrect(40, -80, 40, 28, 6), { fill: C.creamD, line: 4, seed: 443 });
    if (flash > 0.01) { L.rays(ctx, 60, -66, 12, 200 * flash, H.rgba(C.cream, 0.85), { rot: 0.2 }); L.sparkle(ctx, 60, -66, 90 * flash, { fill: C.cream }); } ctx.restore(); }
  function coral(ctx, x, y, s, t, col, seed) { const r = H.rng(seed); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const sw = Math.sin(S2(t) * 2 + seed) * 0.05;
    const br = (x0, y0, a, len, d) => { if (d > 3 || len < 18) return; const x1 = x0 + Math.cos(a + sw) * len, y1 = y0 + Math.sin(a + sw) * len; stroke(ctx, [[x0, y0], [x1, y1]], 30 - d * 6 + 9, C.ink); stroke(ctx, [[x0, y0], [x1, y1]], 30 - d * 6, col); br(x1, y1, a - r.range(0.3, 0.6), len * 0.72, d + 1); br(x1, y1, a + r.range(0.3, 0.6), len * 0.72, d + 1); };
    br(0, 0, -Math.PI / 2, 120, 0); ctx.restore(); }
  function squid(ctx, x, y, s, rot, t) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); const tt = S2(t);
    for (let i = 0; i < 6; i++) { const p = L.spline([[-40, -20 + i * 8], [-110, -30 + i * 12 + Math.sin(tt * 10 + i) * 12], [-170, -36 + i * 15 + Math.sin(tt * 10 + i + 1) * 16]], false, 6); stroke(ctx, p, 20, C.ink); stroke(ctx, p, 10, C.coralL); }
    L.shape(ctx, L.spline([[-50, -44], [80, -40], [190, 0], [80, 40], [-50, 44], [-70, 0]], true, 6), { fill: C.coralL, line: 5, seed: 450, shade: [{ pts: L.spline([[120, -50], [220, 0], [120, 50]], true, 4), color: C.coral }] });
    L.shape(ctx, L.ellipse(-24, -8, 18, 18, 14), { fill: C.cream, line: 4, seed: 451, grain: 0 }); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(-28, -6, 9, 0, TAU); ctx.fill(); ctx.restore(); }
  function thermo(ctx, x, top, bot, lvl, col, lab) { L.shape(ctx, L.rrect(x - 46, top, 92, bot - top, 46), { fill: C.cream, line: 7, seed: 460 }); const h = (bot - top - 120) * lvl;
    L.shape(ctx, L.rrect(x - 20, bot - 80 - h, 40, h + 60, 18), { fill: col, line: 0, seed: 461 }); L.shape(ctx, L.ellipse(x, bot + 10, 84, 84, 30), { fill: col, line: 7, seed: 462 }); for (let i = 0; i < 6; i++) L.ink(ctx, [[x + 10, top + 70 + i * (bot - top - 160) / 5], [x + 42, top + 70 + i * (bot - top - 160) / 5]], 6, { seed: 463 + i });
    if (lab) L.text(ctx, lab, x, bot + 135, { font: AS(52), fill: C.cream, plate: C.ink, align: 'center', base: 'middle', maxW: 380 }); }
  function mudCloud(ctx, cx, cy, R, k, t, seed) { if (k <= 0.01) return; const r = H.rng(seed); for (let i = 0; i < 14; i++) { const a = r.range(-Math.PI, 0), d = r.range(0.2, 1) * R * k, rr = r.range(90, 190) * (0.5 + 0.5 * k); L.shape(ctx, L.ellipse(cx + Math.cos(a) * d + Math.sin(t * 0.7 + i) * 14, cy + Math.sin(a) * d * 0.55, rr, rr * 0.7, 20), { fill: i % 2 ? C.mud : C.mudL, line: 0, seed: 470 + i, grain: 0.5, alpha: 0.55 }); } }
  const speed = (ctx, x0, y0, x1, y1, n, t, col = C.cream) => { const r = H.rng(7); for (let i = 0; i < n; i++) { const o = r.range(-1, 1), ph0 = (S2(t) * 3 + r()) % 1, dx = x1 - x0, dy = y1 - y0, L0 = Math.hypot(dx, dy), nx = -dy / L0, ny = dx / L0;
    const a = [x0 + nx * o * 160 + dx * ph0, y0 + ny * o * 160 + dy * ph0]; L.ink(ctx, [a, [a[0] + dx * 0.28, a[1] + dy * 0.28]], 7, { seed: 480 + i, color: col }); } };

  const S = {};
  // 1. HOOK / END: Alvin with the swordfish wedged in its seam (finished at t = 0)
  const AX = 560, AY = 700, AS_ = 1.02, ENT = seamPt(AX, AY, AS_, -60), FR = 1.02;
  function stuckShot(ctx, t, o = {}) {
    deep(ctx, t, C.sea, C.seaL, 5); L.rays(ctx, 540, 760, 26, 1800, H.rgba(C.seaL, 0.35), { rot: t * 0.05 });
    L.plane(ctx, L.spline([[-300, 1500], [300, 1440], [800, 1480], [1400, 1430], [1400, 2300], [-300, 2300]], true, 6), C.seaD);
    coral(ctx, 140, 1470, 1.1, t, C.coral, 11); coral(ctx, 960, 1450, 0.9, t, C.mustard, 12);
    const thr = Math.sin(S2(t) * 13) * 0.06 * (o.thrash ?? 1), dl = 0.62 * 420 * FR, ang = FR > 0 ? 1.0 + thr : 1.0;
    const sx = ENT[0] + Math.cos(ang) * dl, sy = ENT[1] + Math.sin(ang) * dl;
    swordfish(ctx, sx, sy, FR, t, { dir: -1, rot: ang, wag: 0.6, eye: o.eye || 'wide', look: -0.4, shadow: false });
    // flip: in a mirrored fish (dir -1) the sword points to -x, so rotate by ang - PI to aim it at the seam
    alvin(ctx, AX, AY, AS_, t, {});
    L.shape(ctx, L.starPts(ENT[0], ENT[1], 40, 8, 0.4, 0.3), { fill: C.ink, line: 0, grain: 0 }); L.ink(ctx, [[ENT[0] - 30, ENT[1] - 20], [ENT[0] - 70, ENT[1] - 40]], 5, { seed: 500 }); L.ink(ctx, [[ENT[0] + 26, ENT[1] - 22], [ENT[0] + 64, ENT[1] - 50]], 5, { seed: 501 });
    bubbles(ctx, t, 9, 250, 900, 300, 1500, 17);
    // shake lines at the joint
    for (let i = 0; i < 3; i++) L.ink(ctx, L.spline([[ENT[0] + 70 + i * 26, ENT[1] + 70 + i * 22], [ENT[0] + 90 + i * 26, ENT[1] + 60 + i * 22]], false, 4), 6, { seed: 502 + i, alpha: 0.6 + 0.4 * Math.sin(S2(t) * 20 + i) });
  }
  S.hook = (ctx, t) => { ctx.save(); cam(ctx, t, { a: 0, b: CUT.map, z0: 1, z1: 1.1, cy: 820, punch: [w(0, '2000'), w(0, 'why')] }); stuckShot(ctx, t); ctx.restore(); ctx.save();
    const dk = pop(t, w(0, '2000') - 0.12); card(ctx, '2,000 FT DOWN', 330, 1200, { px: 62, k: dk, bg: C.abyss, col: C.mustardL, rot: -0.04 });
    burst(ctx, 880, 1080, 120, pop(t, w(0, 'why') - 0.1), C.mustard, '?', 120, S2(t) * 0.3, C.ink); ctx.restore();
    const ho = 1 - ph(t, 1.55, 1.8); if (ho > 0.01) { ctx.save(); ctx.globalAlpha = ho; card(ctx, 'FISH vs SUB', 540, 250, { px: 104, maxW: 1000, rot: -0.03 + Math.sin(S2(t) * 14) * 0.008, bg: C.coral, col: C.cream, plate: C.ink }); ctx.restore(); } };
  S.end = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.end, b: DURATION, z0: 1.12, z1: 1.04, cy: 820, punch: [w(17, 'sub'), w(17, 'swordfish')] }); stuckShot(ctx, t, { eye: 'narrow' }); ctx.restore(); ctx.save();
    const a = pop(t, w(17, 'sub') - 0.12), b = pop(t, w(17, 'swordfish') - 0.12);
    card(ctx, 'SUB', 230, 270, { px: 92, k: 0.75 + 0.25 * a, bg: a > 0.5 ? C.cream : C.creamD, rot: -0.05 }); L.text(ctx, 'or', 430, 275, { font: OS(84), fill: C.cream, plate: C.ink, align: 'center', base: 'middle' }); card(ctx, 'SWORDFISH', 750, 270, { px: 66, k: 0.75 + 0.25 * b, bg: b > 0.5 ? C.coral : C.creamD, col: b > 0.5 ? C.cream : C.ink, rot: 0.04 });
    ctx.restore(); };
  // 2. MAP: Florida, a pin off the coast, 1967 stamped
  const FLA = L.spline([[-300, -500], [620, -500], [600, -260], [560, -40], [545, 120], [565, 250], [620, 390], [680, 520], [705, 640], [690, 720], [650, 760], [600, 710], [555, 610], [500, 530], [470, 450], [440, 350], [400, 270], [340, 210], [260, 180], [150, 165], [40, 150], [-300, 150]], true, 8);
  S.map = (ctx, t) => { ground(ctx, C.sky); ctx.save(); cam(ctx, t, { a: CUT.map, b: CUT.coral, z0: 1, z1: 1.12, cy: 760, dx: -40, punch: [w(1, '1967'), w(1, 'florida')] });
    for (let i = 0; i < 9; i++) L.ink(ctx, L.spline([[-100, 300 + i * 160], [300, 280 + i * 160 + Math.sin(S2(t) + i) * 10], [700, 300 + i * 160], [1200, 286 + i * 160]], false, 6), 4, { seed: 520 + i, color: H.rgba(C.cream, 0.6), breaks: 0.5 });
    ctx.save(); ctx.translate(-60, 380); ctx.scale(1.05, 1.05); L.shape(ctx, L.move(FLA, 14, 16), { fill: 'rgba(30,40,50,0.22)', line: 0, grain: 0, off: [0, 0] }); L.shape(ctx, FLA, { fill: C.oliveL, line: 7, seed: 530, shade: [{ pts: L.rect(-400, -600, 1100, 300), color: C.olive, alpha: 0.6 }] }); ctx.restore();
    L.text(ctx, 'FLORIDA', 470, 760, { font: AS(64), fill: C.ink, plate: C.cream, align: 'center', base: 'middle', rot: 1.2, maxW: 420 });
    // the dive site, off the coast
    const pk = EO(t, w(1, 'florida') - 0.3, w(1, 'florida') + 0.1), px = 880, py = 560; L.dashed(ctx, L.spline([[720, 860], [860, 760], [px, py + 40]], false, 8), 8, 18, 14, -t * 60, C.ink, pk);
    L.shape(ctx, L.ellipse(px, py + 70, 60 * pk, 20 * pk, 16), { fill: 'rgba(30,30,40,0.25)', line: 0, grain: 0 });
    ctx.save(); ctx.translate(px, py - (1 - pk) * 200 + Math.sin(S2(t) * 6) * 6); ctx.scale(pk, pk); L.shape(ctx, L.spline([[0, 70], [-60, -10], [-56, -70], [0, -110], [56, -70], [60, -10]], true, 6), { fill: C.coral, line: 6, seed: 540 }); L.shape(ctx, L.ellipse(0, -50, 24, 24, 16), { fill: C.cream, line: 4, seed: 541 }); ctx.restore();
    alvin(ctx, 820, 1120 + Math.sin(S2(t) * 2) * 10, 0.42, t, {}); L.arrow(ctx, [820, 1250], [820, 1360], { u: 1, bob: (S2(t) * 2) % 1, fill: C.mustard, head: 36 });
    // 1967 date card stamps on its word
    ctx.save(); ctx.translate(300, 380); ctx.rotate(-0.06); const dk = pop(t, w(1, '1967') - 0.15); ctx.scale(0.4 + 0.6 * dk, 0.4 + 0.6 * dk); L.shape(ctx, L.rrect(-200, -150, 400, 300, 22), { fill: C.cream, line: 6, seed: 550 }); L.shape(ctx, L.rrect(-200, -150, 400, 80, 22), { fill: C.coral, line: 6, seed: 551 }); L.text(ctx, 'JULY', 0, -108, { font: AS(48), fill: C.cream, align: 'center', base: 'middle' }); L.text(ctx, '1967', 0, 40, { font: AS(118), fill: C.ink, plate: C.mustard, align: 'center', base: 'middle' }); ctx.restore();
    ctx.restore(); };
  // 3. CORAL: Alvin hovers over coral, its camera flashes
  S.coral = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.coral, b: CUT.scrape, z0: 1, z1: 1.1, cy: 900, dx: 30 }); deep(ctx, t, C.seaD, C.seaL, 9);
    L.plane(ctx, L.spline([[-300, 1240], [300, 1200], [800, 1250], [1400, 1210], [1400, 2300], [-300, 2300]], true, 6), C.sand); L.ink(ctx, L.spline([[-300, 1240], [300, 1200], [800, 1250], [1400, 1210]], false, 8), 5, { seed: 560, breaks: 0.3 });
    [[120, 1260, 1.0, C.coral], [330, 1240, 0.7, C.mustard], [640, 1250, 1.15, C.coralL], [900, 1240, 0.8, C.plumL]].forEach(([a, b, s, c], i) => coral(ctx, a, b, s, t, c, 20 + i));
    const fl = [w(2, 'crew') - 0.05, w(2, 'photographing'), w(2, 'coral')].map((x) => Math.max(0, 1 - Math.abs(t - x - 0.08) / 0.2)).reduce((a, b) => Math.max(a, b), 0);
    alvin(ctx, 600, 760, 0.82, t, { lit: true });
    if (fl > 0.01) { L.rays(ctx, 330, 740, 14, 700 * fl, H.rgba(C.cream, 0.5), { rot: 0.4 }); L.sparkle(ctx, 330, 744, 200 * fl, { fill: C.cream }); }
    card(ctx, 'ALVIN', 760, 320, { px: 96, k: pop(t, w(2, 'alvin') - 0.12), bg: C.coral, col: C.cream, plate: C.ink, rot: 0.03 });
    // the crew in a call-out, camera up
    const ck = pop(t, w(2, 'crew') - 0.15); if (ck > 0.01) { ctx.save(); ctx.translate(240, 420); ctx.scale(ck, ck); L.ink(ctx, [[0, 150], [70, 270]], 6, { seed: 570 }); porthole(ctx, 0, 0, 150, t, () => { face(ctx, 10, 140, 0.62, t, { shirt: C.teal, look: -0.6, lookY: 0.4 }); camera(ctx, -20, 70, 0.6, -0.2, fl); }); ctx.restore(); }
    ctx.restore(); };
  // 4. SCRAPE: close on a viewport, a shadow sweeps past outside, the crewman hears it
  S.scrape = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.scrape, b: CUT.hit, z0: 1.02, z1: 1.12, cy: 860, punch: [w(3, 'scraping')] }); ctx.fillStyle = C.cream; ctx.fillRect(-400, -400, W + 800, HH + 800);
    for (let i = 0; i < 8; i++) L.ink(ctx, [[-200, 300 + i * 200], [1300, 300 + i * 200]], 3, { seed: 580 + i, color: C.creamD, breaks: 0.5 });
    porthole(ctx, 540, 820, 330, t, () => { face(ctx, 560, 1080, 1.45, t, { shirt: C.teal, eyes: 'wide', look: -0.8, mouth: 'flat', brows: ph(t, w(3, 'scraping') - 0.1, w(3, 'scraping') + 0.2) }); });
    // shadow of the fish passing along the hull
    const u = ph(t, w(3, 'came') - 0.1, w(3, 'sound') + 0.3), fx = H.lerp(1500, -700, u); ctx.save(); ctx.globalAlpha = 0.85; swordfish(ctx, fx, 1350, 0.75, t, { dir: -1, rot: -0.08, col: C.backD, wag: 0.8, fast: true, shadow: false }); ctx.restore();
    // scrape marks
    const sk = ph(t, w(3, 'scraping') - 0.05, w(3, 'sound')); for (let i = 0; i < 4; i++) L.ink(ctx, [[900 - i * 160, 1260 + i * 8], [900 - i * 160 - 120 * sk, 1250 + i * 8]], 9, { seed: 590 + i, upto: sk });
    L.text(ctx, 'SKRRRK', 540, 300, { font: AS(140), fill: C.coral, plate: C.ink, align: 'center', base: 'middle', alpha: pop(t, w(3, 'scraping') - 0.05), rot: -0.04 + Math.sin(S2(t) * 30) * 0.01, maxW: 900 });
    ctx.restore(); };
  // 5. HIT: the pilot shouts
  S.hit = (ctx, t) => { ground(ctx, C.mustard); ctx.save(); cam(ctx, t, { a: CUT.hit, b: CUT.ram, z0: 1.04, z1: 1.14, cy: 900, punch: [w(4, 'hit'), w(4, 'fish')] }); L.rays(ctx, 540, 820, 26, 1800, H.rgba(C.mustardL, 0.8), { rot: -t * 0.3 });
    face(ctx, 540, 1430, 2.4, t, { shirt: C.teal, eyes: 'wide', mouth: 'o', brows: 1, shake: 1 });
    burst(ctx, 870, 330, 150, pop(t, w(4, 'fish') - 0.15), C.coral, '!!', 110, S2(t) * 0.4); ctx.restore(); };
  // 6. RAM: the swordfish charges and hits the hull
  S.ram = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.ram, b: CUT.wedge, z0: 1, z1: 1.08, cy: 900, punch: [w(5, 'rammed')] }); deep(ctx, t, C.sea, C.seaL, 13);
    const hitT = w(5, 'rammed') + 0.05, u = EI(t, CUT.ram, hitT), rec = Math.sin(Math.max(0, t - hitT) * 30) * Math.exp(-Math.max(0, t - hitT) * 5) * 16;
    alvin(ctx, 880 + rec, 420, 0.85, t, { dir: 1 });
    const a = -0.9, d = H.lerp(460, 0, u), fx = 430 - Math.cos(a) * d, fy = 760 - Math.sin(a) * d; if (u < 0.98) speed(ctx, fx - 120, fy + 160, fx - 520, fy + 660, 7, t);
    swordfish(ctx, fx, fy, 0.9, t, { dir: 1, rot: a, wag: 0.8, fast: u < 0.98, eye: 'narrow', brow: true, shadow: false });
    burst(ctx, 660, 470, 170, pop(t, hitT - 0.08) * (1 - 0.6 * ph(t, hitT + 0.5, hitT + 0.9)), C.mustard, 'BONK', 64, S2(t) * 0.3, C.ink);
    card(ctx, '8 FT', 800, 900, { px: 88, k: pop(t, w(5, 'eightfoot') - 0.12), bg: C.cream, rot: -0.05 }); card(ctx, '~200 LB', 800, 1070, { px: 72, k: pop(t, w(5, 'swordfish') - 0.05), bg: C.coral, col: C.cream, rot: 0.04 });
    ctx.restore(); };
  // 7. WEDGE: a round call-out on the seam, the sword jammed in it
  S.wedge = (ctx, t) => { ground(ctx, C.seaD); ctx.save(); cam(ctx, t, { a: CUT.wedge, b: CUT.why, z0: 1, z1: 1.1, cy: 860, punch: [w(6, 'wedged')] });
    L.rays(ctx, 540, 860, 24, 1700, H.rgba(C.sea, 0.6), { rot: t * 0.1 });
    ctx.save(); ctx.beginPath(); ctx.arc(540, 860, 470, 0, TAU); ctx.clip(); ctx.fillStyle = C.cream; ctx.fillRect(0, 300, W, 1200);
    L.plane(ctx, L.rect(0, 880, W, 600), C.creamD); L.ink(ctx, L.spline([[0, 870], [540, 884], [1080, 870]], false, 6), 12, { seed: 600 });
    L.shape(ctx, L.ellipse(330, 600, 130, 130, 30), { fill: C.sword, line: 6, seed: 602 }); L.shape(ctx, L.ellipse(330, 600, 96, 96, 30), { fill: C.seaD, line: 5, seed: 603 }); ctx.fillStyle = H.rgba(C.cream, 0.6); ctx.beginPath(); ctx.arc(300, 570, 22, 0, TAU); ctx.fill();
    L.text(ctx, 'ALV', 760, 620, { font: AS(150), fill: C.ink, plate: C.coralL, align: 'center', base: 'middle' }); for (let i = 0; i < 9; i++) { ctx.fillStyle = C.creamD; ctx.beginPath(); ctx.arc(80 + i * 120, 840, 10, 0, TAU); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.stroke(); }
    const jig = Math.sin(S2(t) * 26) * 0.04 * (1 - 0.6 * ph(t, w(6, 'wedged'), w(6, 'seam'))), dp = 1 - EO(t, CUT.wedge, w(6, 'wedged')), a = 0.62 + jig, vis = 0.42 + 0.25 * dp, sl = 420 * 1.3 * vis;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 878, W, 1200); ctx.clip(); swordfish(ctx, 560 + Math.cos(a) * sl, 878 + Math.sin(a) * sl, 1.3, t, { dir: -1, rot: a, shadow: false, wag: 0.9, eye: 'wide', look: -0.5 }); ctx.restore();
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + 0.3; L.ink(ctx, [[560 + Math.cos(a) * 60, 878 + Math.sin(a) * 30], [560 + Math.cos(a) * 140, 878 + Math.sin(a) * 70]], 7, { seed: 610 + i }); }
    ctx.restore(); L.ink(ctx, L.ellipse(540, 860, 470, 470, 80), 12, { closed: true, seed: 620 });
    card(ctx, 'STUCK!', 380, 250, { px: 100, k: pop(t, w(6, 'wedged') - 0.1), bg: C.coral, col: C.cream, plate: C.ink, rot: -0.04 });
    card(ctx, 'THE SEAM', 800, 330, { px: 64, k: pop(t, w(6, 'seam') - 0.15), bg: C.cream, rot: 0.04 }); if (t > w(6, 'seam') - 0.1) L.arrow(ctx, [740, 360], [610, 820], { u: EO(t, w(6, 'seam') - 0.1, w(6, 'seam') + 0.25), fill: C.mustard, bend: -0.2 });
    ctx.restore(); };
  // 8. WHY: tiny fish vs an eight-ton machine on a scale
  S.why = (ctx, t) => { ground(ctx, C.plumL, C.plum, 1300); ctx.save(); cam(ctx, t, { a: CUT.why, b: CUT.threat, z0: 1.18, z1: 1.26, cy: 1000, punch: [w(7, 'eightton')] });
    L.rays(ctx, 540, 900, 24, 1700, H.rgba('#C4ACC0', 0.6), { rot: -t * 0.1 }); const tip = EO(t, w(7, 'eightton') - 0.1, w(7, 'machine') + 0.1) * 0.22;
    ctx.save(); ctx.translate(540, 1080); ctx.rotate(tip + Math.sin(S2(t) * 3) * 0.01);
    L.shape(ctx, L.rrect(-500, -24, 1000, 48, 20), { fill: C.mustard, line: 6, seed: 630 }); ctx.save(); ctx.translate(250, -30); ctx.rotate(-tip); alvin(ctx, 0, -150, 0.5, t, {}); ctx.restore(); ctx.save(); ctx.translate(-260, -30); ctx.rotate(-tip); swordfish(ctx, 170, -60, 0.32, t, { dir: 1, eye: 'wide', brow: true, shadow: false }); ctx.restore(); ctx.restore();
    L.shape(ctx, [[540, 1070], [440, 1300], [640, 1300]], { fill: C.coral, line: 6, seed: 631 });
    card(ctx, '16,000 LB', 720, 760, { px: 62, k: pop(t, w(7, 'eightton') - 0.1), bg: C.ink, col: C.mustardL, rot: 0.04 }); card(ctx, '200 LB', 330, 760, { px: 62, k: pop(t, w(7, 'charge') - 0.1), bg: C.cream, rot: -0.04 });
    burst(ctx, 540, 560, 130, pop(t, w(7, 'why') - 0.1), C.coral, 'WHY?', 62, S2(t) * 0.2); ctx.restore(); };
  // 9. THREAT: the swordfish's eye, huge, the sub reflected in it
  S.threat = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.threat, b: CUT.mud, z0: 1, z1: 1.14, cy: 860, punch: [w(8, 'threat')] }); deep(ctx, t, C.abyss, C.abyssL, 21);
    swordfish(ctx, 880, 980, 3.4, t, { dir: 1, eye: ph(t, w(8, 'threat') - 0.1, w(8, 'threat') + 0.1) > 0.5 ? 'narrow' : 'wide', look: 0.9, brow: t > w(8, 'threat') - 0.1, shadow: false, wag: 0.2 });
    // reflection of Alvin in the eye
    ctx.save(); ctx.beginPath(); ctx.arc(880 - 78 * 3.4 - 0.9 * 8 * 3.4, 980 - 16 * 3.4 + 2 * 3.4, 32 * 3.4 * (t > w(8, 'threat') - 0.1 ? 1 : 1.25) * 0.72, 0, TAU); ctx.clip(); ctx.globalAlpha = 0.85; alvin(ctx, 880 - 78 * 3.4 - 24, 980 - 16 * 3.4, 0.16, t, {}); ctx.restore();
    card(ctx, 'THREAT?', 540, 340, { px: 110, k: pop(t, w(8, 'threat') - 0.12), bg: C.coral, col: C.cream, plate: C.ink, rot: -0.04 }); ctx.restore(); };
  // 10. MUD: thrusters kick up a cloud; the fish turns to it
  S.mud = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.mud, b: CUT.heater, z0: 1.05, z1: 1, cy: 900, punch: [w(9, 'mud'), w(9, 'notice')] }); deep(ctx, t, C.seaD, C.seaL, 25);
    L.plane(ctx, L.spline([[-300, 1180], [400, 1150], [1400, 1170], [1400, 2300], [-300, 2300]], true, 6), C.sand); coral(ctx, 920, 1190, 0.8, t, C.coral, 30);
    const k = EO(t, w(9, 'kicked') - 0.2, w(9, 'mud') + 0.4); mudCloud(ctx, 560, 1160, 560, k, t, 31); alvin(ctx, 560, 760 - k * 60, 0.75, t, { lit: true });
    mudCloud(ctx, 520, 1230, 380, k * 0.8, t + 3, 32);
    const fu = EO(t, w(9, 'swordfish') - 0.3, w(9, 'notice') + 0.1); swordfish(ctx, H.lerp(1500, 330, fu), 1330, 0.72, t, { dir: -1, rot: 0.12, eye: 'wide', look: 0.6, shadow: false });
    card(ctx, 'MUD CLOUD', 540, 300, { px: 84, k: pop(t, w(9, 'mud') - 0.12, w(9, 'swordfish') - 0.1), bg: C.mud, col: C.cream, rot: 0.03 });
    ctx.restore(); };
  // 11. HEATER (mid-point reward): x-ray window in the head, the heater glows
  S.heater = (ctx, t) => { ground(ctx, C.coralL); ctx.save(); cam(ctx, t, { a: CUT.heater, b: CUT.temp, z0: 1, z1: 1.1, cy: 820, cx: 520, punch: [w(10, 'heater')] }); L.rays(ctx, 600, 820, 28, 1800, H.rgba(C.cream, 0.45), { rot: t * 0.12 });
    const cut = EO(t, CUT.heater + 0.05, w(10, 'heater') - 0.05) * 0.6 + 0.4, heat = EO(t, w(10, 'heater') - 0.1, w(10, 'heater') + 0.5);
    swordfish(ctx, 960, 900, 3.0, t, { dir: 1, cut, heat, shadow: false, wag: 0.1 });
    card(ctx, 'HEATER', 540, 300, { px: 120, k: pop(t, w(10, 'heater') - 0.12), bg: C.coralD, col: C.cream, plate: C.ink, rot: -0.03 });
    const ak = EO(t, w(10, 'heater'), w(10, 'heater') + 0.3); if (ak > 0.01) L.arrow(ctx, [540, 390], [960 - 95 * 3, 880], { u: ak, fill: C.mustard, bend: 0.2 });
    L.text(ctx, 'BRAIN', 960 - 200 * 3, 640, { font: AS(56), fill: C.cream, plate: C.ink, align: 'center', base: 'middle', alpha: pop(t, w(10, 'heater') + 0.3) }); L.text(ctx, 'EYE', 960 - 60 * 3, 1150, { font: AS(64), fill: C.cream, plate: C.ink, align: 'center', base: 'middle', alpha: pop(t, w(10, 'eyes') - 0.1) }); ctx.restore(); };
  // 12. TEMP: two thermometers, water vs eyes + brain, +15 C
  S.temp = (ctx, t) => { ground(ctx, C.sky); ctx.save(); cam(ctx, t, { a: CUT.temp, b: CUT.track, z0: 1, z1: 1.06, cy: 900, punch: [w(11, 'fifteen')] });
    L.rays(ctx, 540, 900, 24, 1700, H.rgba(C.cream, 0.4), { rot: -t * 0.08 });
    const up = EO(t, w(11, 'warms') - 0.1, w(11, 'degrees') + 0.2);
    swordfish(ctx, H.lerp(1500, -200, ph(t, CUT.temp, CUT.track)), 960, 0.55, t, { dir: -1, shadow: false, wag: 0.6 }); bubbles(ctx, t, 6, 100, 980, 400, 1400, 44, C.cream);
    thermo(ctx, 270, 380, 1260, 0.18 + 0.02 * Math.sin(S2(t) * 3), C.teal, 'ICY WATER'); thermo(ctx, 800, 380, 1260, 0.18 + 0.62 * up + 0.02 * Math.sin(S2(t) * 5), C.coral, 'EYES + BRAIN');
    for (let i = 0; i < 4; i++) L.sparkle(ctx, 180 + i * 60, 520 + (i % 2) * 90, 26, { fill: C.cream, rot: S2(t) + i });
    burst(ctx, 540, 640, 150, pop(t, w(11, 'fifteen') - 0.12), C.mustard, '+15°C', 64, S2(t) * 0.25, C.ink);
    // heat squiggles over the warm side
    for (let i = 0; i < 3; i++) L.ink(ctx, L.spline([[760 + i * 40, 400], [740 + i * 40, 340 + Math.sin(S2(t) * 6 + i) * 10], [770 + i * 40, 290], [750 + i * 40, 240]], false, 6), 7, { seed: 640 + i, alpha: up, color: C.coralD });
    ctx.restore(); };
  // 13. TRACK: a squid darts, the swordfish eye follows it
  S.track = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.track, b: CUT.charge, z0: 1, z1: 1.06, cy: 900 }); deep(ctx, t, C.abyss, C.abyssL, 33);
    const zz = (u) => [H.lerp(980, 160, u) + Math.sin(u * 14) * 90, 520 + Math.sin(u * 9) * 180 + u * 120];
    const u = ((t - CUT.track) * 0.45) % 1, [qx, qy] = zz(u), [qx2, qy2] = zz(Math.min(1, u + 0.02));
    L.dashed(ctx, Array.from({ length: 30 }, (_, i) => zz(Math.max(0, u - 0.3 + i * 0.01))), 6, 14, 12, 0, H.rgba(C.mustardL, 0.8));
    squid(ctx, qx, qy, 1.25, Math.atan2(qy2 - qy, qx2 - qx), t);
    swordfish(ctx, 1150, 1300, 2.2, t, { dir: 1, look: H.clamp((qx - 600) / 500, -1, 1), rot: -0.1, shadow: false, wag: 0.2 });
    card(ctx, 'PREY', qx, qy - 140, { px: 52, k: pop(t, w(12, 'prey') - 0.12), bg: C.cream, rot: 0.04 });
    ctx.restore(); };
  // 14. CHARGE: a big shape with lamps in the dark; the fish turns and charges
  S.charge = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.charge, b: CUT.surface, z0: 1, z1: 1.16, cy: 900, punch: [w(13, 'charge')] }); deep(ctx, t, C.abyss, C.abyssL, 37);
    alvin(ctx, 760, 640, 0.8, t, { sil: true, beams: 1 }); const ch = EI(t, w(13, 'charge') - 0.15, w(13, 'charge') + 0.6);
    swordfish(ctx, H.lerp(400, 600, ch), H.lerp(1380, 1000, ch), H.lerp(0.8, 0.95, ch), t, { dir: 1, rot: -0.95, eye: 'narrow', brow: true, fast: ch > 0, wag: 0.7, shadow: false });
    if (ch > 0.02) speed(ctx, H.lerp(400, 600, ch) - 200, H.lerp(1380, 1000, ch) + 300, -200, 1900, 8, t);
    card(ctx, 'BIG SHAPE?', 540, 300, { px: 92, k: pop(t, w(13, 'big') - 0.12, w(13, 'charge') - 0.15), bg: C.cream, rot: -0.03 }); card(ctx, 'CHARGE!', 540, 300, { px: 124, k: pop(t, w(13, 'charge') - 0.1), bg: C.coral, col: C.cream, plate: C.ink, rot: 0.03 });
    ctx.restore(); };
  // 15. SURFACE: Alvin pops up with the fish still on, the support ship waits
  S.surface = (ctx, t) => { ground(ctx, C.mustardL); ctx.save(); cam(ctx, t, { a: CUT.surface, b: CUT.sword, z0: 1, z1: 1.08, cy: 900, punch: [w(14, 'surfaced')] });
    L.shape(ctx, L.ellipse(860, 330, 110, 110, 30), { fill: C.mustard, line: 6, seed: 650 }); L.rays(ctx, 860, 330, 18, 300, H.rgba(C.mustard, 0.4), { rot: t * 0.2, r0: 120 });
    // support catamaran far off
    ctx.save(); ctx.translate(120, 845); ctx.scale(0.6, 0.6); L.shape(ctx, L.rrect(-170, -20, 340, 40, 14), { fill: C.cream, line: 5, seed: 651 }); L.shape(ctx, L.rect(-80, -90, 160, 70), { fill: C.coralL, line: 5, seed: 652 }); stroke(ctx, [[60, -90], [60, -170]], 9, C.ink); L.text(ctx, 'LULU', 0, -48, { font: AS(40), fill: C.ink, align: 'center', base: 'middle' }); ctx.restore();
    const rise = EO(t, CUT.surface, w(14, 'surfaced') + 0.2), yy = H.lerp(1250, 790, rise);
    ctx.save(); ctx.translate(540, yy); ctx.rotate(-0.08); const ent = seamPt(0, 0, 0.8, -60), dl = 0.62 * 420 * 0.8; swordfish(ctx, ent[0] + Math.cos(1.0) * dl, ent[1] + Math.sin(1.0) * dl, 0.8, t, { dir: -1, rot: 1.0, wag: 0.4, eye: 'narrow', shadow: false }); alvin(ctx, 0, 0, 0.8, t, {}); ctx.restore();
    const wl = 880; L.plane(ctx, L.spline([[-300, wl], ...Array.from({ length: 16 }, (_, i) => [-300 + i * 110, wl + Math.sin(i * 1.3 + S2(t) * 3) * 18]), [1400, 2300], [-300, 2300]], false, 4), H.rgba(C.sea, 0.82));
    L.ink(ctx, Array.from({ length: 30 }, (_, i) => [-300 + i * 60, wl + Math.sin(i * 0.72 + S2(t) * 3) * 18]), 6, { seed: 653, breaks: 0.2 });
    for (let i = 0; i < 4; i++) L.ink(ctx, L.spline([[200 + i * 200, wl + 40], [240 + i * 200, wl + 10], [290 + i * 200, wl + 40]], false, 5), 5, { seed: 654 + i, color: C.cream });
    card(ctx, 'STILL STUCK', 540, 1180, { px: 80, k: pop(t, w(14, 'fish') - 0.12), bg: C.cream, rot: -0.03 }); ctx.restore(); };
  // 16. SWORD: it snaps, then sits in an archive box with a label
  S.sword = (ctx, t) => { const sn = w(15, 'snapped'), ar = w(15, 'archive') - 0.35, inArc = t > ar;
    if (!inArc) { ground(ctx, C.sea); ctx.save(); cam(ctx, t, { a: CUT.sword, b: ar, z0: 1, z1: 1.1, cy: 900, punch: [sn] });
      L.rays(ctx, 540, 900, 24, 1700, H.rgba(C.seaL, 0.5), { rot: t * 0.1 });
      const br = EO(t, sn - 0.05, sn + 0.4); 
      swordTip(ctx, 600 + br * 40, 1060 - br * 70, 1.6, -0.5 - br * 0.25);
      swordfish(ctx, H.lerp(590, 380, br), 1080 + br * 60, 1.0, t, { dir: 1, rot: -0.5 + br * 0.2, sw: 0.4, wag: 0.9, fast: true, eye: 'wide', shadow: false });
      burst(ctx, 640, 1010, 130, pop(t, sn - 0.06) * (1 - ph(t, sn + 0.5, sn + 0.8)), C.mustard, 'SNAP', 56, S2(t) * 0.3, C.ink);
      ctx.restore(); return; }
    ground(ctx, C.oliveL, C.olive, 1350); ctx.save(); cam(ctx, t, { a: ar, b: CUT.dinner, z0: 1.04, z1: 1.1, cy: 900 });
    L.rays(ctx, 540, 900, 24, 1700, H.rgba(C.cream, 0.4), { rot: t * 0.1 });
    for (let i = 0; i < 3; i++) L.shape(ctx, L.rrect(100, 380 + i * 260, 880, 220, 16), { fill: C.creamD, line: 5, seed: 670 + i, shade: [{ pts: L.rect(100, 380 + i * 260, 880, 40), color: C.mud, alpha: 0.4 }] });
    L.shape(ctx, L.rrect(160, 830, 760, 330, 20), { fill: C.coralD, line: 6, seed: 680 }); L.shape(ctx, L.rrect(190, 860, 700, 270, 14), { fill: C.plum, line: 4, seed: 681 });
    swordTip(ctx, 260, 1010, 1.9, -0.06); L.shape(ctx, L.rrect(620, 900, 230, 110, 10), { fill: C.cream, line: 4, seed: 682, off: [0, 0] }); L.text(ctx, 'ALVIN', 735, 930, { font: AS(38), fill: C.ink, align: 'center', base: 'middle' }); L.text(ctx, 'DIVE 202 · 1967', 735, 978, { font: JO(26), fill: C.ink, align: 'center', base: 'middle', maxW: 200 });
    card(ctx, 'KEPT IN AN ARCHIVE', 540, 300, { px: 64, k: pop(t, ar), bg: C.ink, col: C.mustardL, rot: -0.03 }); for (let i = 0; i < 3; i++) L.sparkle(ctx, [250, 860, 520][i], [800, 780, 1250][i], 40 + 12 * Math.sin(S2(t) * 6 + i), { fill: C.cream, rot: S2(t) });
    ctx.restore(); };
  // 17. DINNER: swordfish steak on a plate, the crew digs in
  S.dinner = (ctx, t) => { ground(ctx, C.coralL, C.coral, 1250); ctx.save(); cam(ctx, t, { a: CUT.dinner, b: CUT.end, z0: 1, z1: 1.08, cy: 900, punch: [w(16, 'ate')] }); L.rays(ctx, 540, 900, 24, 1700, H.rgba(C.cream, 0.4), { rot: -t * 0.1 });
    const eat = t > w(16, 'ate') - 0.1;
    face(ctx, 540, 1020, 1.5, t, { alt: false, shirt: C.teal, mouth: eat ? 'chew' : 'o', eyes: eat ? 'calm' : 'wide', look: 0, lookY: 1 });
    // plate + steak
    L.shape(ctx, L.ellipse(540, 1330, 380, 120, 40), { fill: C.cream, line: 6, seed: 690 }); L.shape(ctx, L.ellipse(540, 1325, 290, 86, 40), { fill: C.creamD, line: 3, seed: 691 });
    L.shape(ctx, L.spline([[380, 1300], [460, 1250], [620, 1250], [700, 1300], [640, 1350], [440, 1350]], true, 6), { fill: C.sand, line: 5.5, seed: 692 }); for (let i = 0; i < 4; i++) L.ink(ctx, [[440 + i * 60, 1270], [470 + i * 60, 1340]], 7, { seed: 693 + i, color: C.mud });
    L.shape(ctx, L.spline([[700, 1320], [780, 1290], [790, 1340]], true, 4), { fill: C.mustard, line: 4.5, seed: 697 });
    const fk = Math.abs(Math.sin(S2(t) * 6)) * (eat ? 60 : 0); stroke(ctx, [[860, 1200 - fk], [720, 1290 - fk]], 22, C.ink); stroke(ctx, [[860, 1200 - fk], [720, 1290 - fk]], 12, C.creamD);
    card(ctx, 'DINNER', 340, 330, { px: 96, k: pop(t, w(16, 'ate') - 0.12), bg: C.cream, rot: -0.05 }); card(ctx, 'NEXT DAY', 790, 420, { px: 60, k: pop(t, w(16, 'next') - 0.12), bg: C.ink, col: C.mustardL, rot: 0.05 });
    card(ctx, '?', 830, 380, { px: 120, k: pop(t, w(16, 'fish') - 0.12, w(16, 'ate') - 0.2), bg: C.mustard }); ctx.restore(); };

  // ---------- captions ----------
  const WEAK = /^(a|an|the|of|in|on|to|and|or|its|his|your|their|is|if|so|do|it|from|into|for|when|can|like|back|was|had|up|than|still|right)$/i;
  const CAPS = (() => { const out = []; P.forEach((p) => { const tx = p.text.split(/\s+/); let g = []; const flush = (j) => { if (g.length) out.push({ s: g[0][1], e: j + 1 < p.words.length ? p.words[j + 1][1] : p.e + 0.25, grp: g.filter((q) => q[0]) }); g = []; };
      tx.forEach((s, j) => { const lab = s.replace(/[.,:!?]+$/g, ''); g.push([lab, p.words[j][1]]); const endP = /[.,:?!]$/.test(s), last = j === tx.length - 1, nextEnd = j + 1 < tx.length && /[.,:?!]$/.test(tx[j + 1]);
        const nxt = tx[j + 1] || ''; if (endP || last) flush(j); else if (/^(it|them|him|her|up|off)[.,?!]*$/i.test(nxt) || /^[\d,]+$/.test(lab)) { /* keep the object with its verb */ } else if (g.length >= 3 && !WEAK.test(lab) && !nextEnd) flush(j); else if (g.length >= 4 && !WEAK.test(lab)) flush(j); else if (g.length >= 5) flush(j); }); }); return out; })();
  const CAPY = { hook: 1560, end: 1560, ram: 1560, why: 1560, mud: 1600, charge: 1600, track: 1600, wedge: 1610 };
  const CUTS = Object.values(CUT);
  function captions(ctx, t, id) { if (t < 1.8) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.02); if (!c || !c.grp.length) return; const lastW = c.grp[c.grp.length - 1][1]; if (CUTS.some((x) => x > lastW + 0.05 && t >= x)) return;
    const size = 90, y = CAPY[id] || 1560; ctx.save(); ctx.font = AS(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 26, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 130) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.1));
    ctx.translate(540, y); ctx.scale(sc * k, sc * k); let x = -total / 2; words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.mustardL : C.cream; ctx.globalAlpha = on ? 1 : 0.65; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; }); ctx.restore(); }

  const ORDER = [['hook', 0], ['map', CUT.map, 'iris', [540, 820]], ['coral', CUT.coral, 'wipe', C.mustard], ['scrape', CUT.scrape, 'iris', [540, 820]], ['hit', CUT.hit, 'cut'], ['ram', CUT.ram, 'wipe', C.coral],
    ['wedge', CUT.wedge, 'iris', [540, 860]], ['why', CUT.why, 'wipe', C.plum], ['threat', CUT.threat, 'cut'], ['mud', CUT.mud, 'wipe', C.mud], ['heater', CUT.heater, 'iris', [670, 850]], ['temp', CUT.temp, 'wipe', C.teal],
    ['track', CUT.track, 'cut'], ['charge', CUT.charge, 'cut'], ['surface', CUT.surface, 'wipe', C.mustard], ['sword', CUT.sword, 'cut'], ['dinner', CUT.dinner, 'iris', [540, 1300]], ['end', CUT.end, 'iris', [540, 820]]], TR = 0.3;
  const half = (o) => (o[2] === 'cut' ? 0 : TR / 2);
  function explainer(ctx, Wd, Hd, t) { L.setClock(t); let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + half(ORDER[i + 1])) i++; const cur = ORDER[i], next = ORDER[i + 1], h = next ? half(next) : 0;
    if (next && h && t >= next[1] - h) { const u = H.ease.inOut(ph(t, next[1] - h, next[1] + h)); ctx.save(); S[cur[0]](ctx, t); ctx.restore();
      if (next[2] === 'wipe') { const xe = (1 - u) * (W + 160) - 80; ctx.save(); ctx.beginPath(); ctx.rect(xe, 0, W + 400, HH); ctx.clip(); S[next[0]](ctx, t); ctx.restore(); L.plane(ctx, L.rect(xe - 80, -20, 80, HH + 40), next[3]); L.ink(ctx, [[xe, -20], [xe, HH + 20]], 6, { seed: 700, taper: false }); }
      else { const [ix, iy] = next[3], r = u * 1500 + 1; ctx.save(); ctx.beginPath(); ctx.arc(ix, iy, r, 0, TAU); ctx.clip(); S[next[0]](ctx, t); ctx.restore(); if (u < 1) L.ink(ctx, L.ellipse(ix, iy, r, r, 64), 12, { closed: true, seed: 701 }); } }
    else { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
    captions(ctx, t, cur[0]); L.paperFinish(ctx, Wd, Hd, 0.8); }

  function scoreSound(k) {
    const wipe = (t) => k.play('paper', t - 0.12, { gain: 0.45 }), iris = (t) => k.play('whoosh', t - 0.15, { dur: 0.3, gain: 0.35, top: 1600 });
    const bub = (a, n, g = 0.25) => { const r = H.rng(Math.round(a * 100)); for (let i = 0; i < n; i++) k.play('pop', a + i * r.range(0.08, 0.2), { f: r.range(500, 1100), gain: g * r.range(0.5, 1), minor: true }); };
    // hook: the hull creaks, the fish thrashes
    k.play('thud', 0.02, { f: 90, gain: 0.4 }); bub(0.2, 5); k.play('stamp', w(0, '2000') - 0.08, { gain: 0.45 }); k.play('ding', w(0, 'why') - 0.02, { f: 'A5', gain: 0.18 });
    iris(CUT.map); k.play('stamp', w(1, '1967') - 0.1, { gain: 0.6 }); k.play('pop', w(1, 'florida'), { f: 520, gain: 0.5 });
    wipe(CUT.coral); k.play('pop', w(2, 'alvin') - 0.08, { f: 700, gain: 0.45 }); ['crew', 'photographing', 'coral'].forEach((x) => k.play('shutter', w(2, x) + 0.05, { gain: 0.5 })); bub(CUT.coral + 0.3, 4, 0.18);
    iris(CUT.scrape); k.play('erase', w(3, 'scraping') - 0.1, { dur: 0.7, gain: 0.55 }); k.play('swish', w(3, 'came'), { dur: 0.35, gain: 0.3 });
    k.play('impact', CUT.hit, { gain: 0.35 }); k.play('error', w(4, 'fish') - 0.05, { f: 'C4', gain: 0.12, minor: true });
    wipe(CUT.ram); k.play('whoosh', w(5, 'rammed') - 0.4, { dur: 0.45, gain: 0.45 }); k.play('impact', w(5, 'rammed') + 0.04, { gain: 0.7 }); k.play('press', w(5, 'rammed') + 0.06, { gain: 0.4 }); k.play('pop', w(5, 'eightfoot') - 0.08, { f: 640, gain: 0.4, minor: true }); k.play('pop', w(5, 'swordfish'), { f: 760, gain: 0.4, minor: true });
    iris(CUT.wedge); k.play('stamp', w(6, 'wedged') - 0.08, { gain: 0.7 }); k.play('buzz', w(6, 'wedged'), { f: 75, dur: 0.4, gain: 0.12, minor: true }); k.play('pop', w(6, 'seam') - 0.1, { f: 600, gain: 0.4, minor: true });
    wipe(CUT.why); k.play('thud', w(7, 'eightton'), { f: 70, gain: 0.6 }); k.play('tock', w(7, 'charge'), { gain: 0.4 });
    k.play('riser', CUT.threat, { dur: 0.9, gain: 0.18 }); k.play('stamp', w(8, 'threat') - 0.05, { gain: 0.55 });
    wipe(CUT.mud); k.play('roller', w(9, 'kicked') - 0.1, { dur: 0.9, gain: 0.35 }); k.play('swish', w(9, 'swordfish'), { dur: 0.4, gain: 0.3 });
    iris(CUT.heater); k.play('powerup', w(10, 'heater') - 0.05, { gain: 0.18 }); k.play('impact', w(10, 'heater'), { gain: 0.45 });
    wipe(CUT.temp); k.play('riser', w(11, 'warms'), { dur: 1.6, gain: 0.2 }); k.play('ding', w(11, 'fifteen'), { f: 'E6', gain: 0.22 });
    for (let i = 0; i < 5; i++) k.play('swish', CUT.track + 0.3 + i * 0.5, { dur: 0.16, gain: 0.22, minor: true }); k.play('pop', w(12, 'prey'), { f: 800, gain: 0.35, minor: true });
    k.play('thud', CUT.charge, { f: 60, gain: 0.5 }); k.play('whoosh', w(13, 'charge') - 0.1, { dur: 0.5, gain: 0.55 }); k.play('impact', w(13, 'charge') + 0.35, { gain: 0.35 });
    wipe(CUT.surface); k.play('slap', w(14, 'surfaced'), { gain: 0.45 }); k.play('whoosh', w(14, 'surfaced') - 0.2, { dur: 0.5, gain: 0.3 });
    k.play('slap', w(15, 'snapped'), { gain: 0.6 }); k.play('tock', w(15, 'snapped') + 0.02, { f: 1200, gain: 0.5 }); k.play('paper', w(15, 'archive') - 0.35, { gain: 0.4 }); k.play('sparkle', w(15, 'archive'), { n: 3, gain: 0.14 });
    iris(CUT.dinner); k.play('ding', w(16, 'ate'), { f: 'G6', gain: 0.18 }); k.play('tock', w(16, 'ate') + 0.3, { f: 2400, gain: 0.25 });
    iris(CUT.end); k.play('pop', w(17, 'sub') - 0.08, { f: 620, gain: 0.5 }); k.play('pop', w(17, 'swordfish') - 0.08, { f: 820, gain: 0.5 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.__CUT = CUT;
})();
