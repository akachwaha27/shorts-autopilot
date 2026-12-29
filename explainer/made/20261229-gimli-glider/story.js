// ===== Mid-century Cartoon ("1983 summer sky" palette: powder-blue sky, cream, tomato tail, mustard fuel, teal metric, meadow green, asphalt; off-register
// print; no neon), vertical 1080x1920: "How did one wrong unit empty a jet's tanks?" (Air Canada Flight 143, the Gimli Glider, 23 July 1983: a new
// Boeing 767; Canada going metric; fuel worked out with 1.77 (lb per litre) instead of 0.8 (kg per litre), so about half the fuel needed; both engines
// failed after the first warning at 41,000 ft; Captain Robert Pearson an experienced glider pilot; First Officer Maurice Quintal had served at RCAF
// Gimli; the old base's runway was a race track on a sports-car club family day; forward slip; nose gear collapsed, sparks, boys on bicycles fled;
// 61 passengers + 8 crew all survived, no serious injuries; the jet flew again until 2008 (CBC Archives, AOPA, Wikipedia, Today I Found Out).)
// Style grammar from Lemo-Opuscar's Mid-century Cartoon STYLE.md; primitives from its MIT toon.js (window.LEMO, bundled before this file).
// Every figure, prop, layout and timing is original. No airline logo or name is drawn. Unattended run: no storyboard step.
(function () {
  const L = window.LEMO, W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['80px "Alfa Slab One"', '600 40px "Jost"', '700 40px "Oleo Script"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":4.67,"text":"You're at 41,000 feet when your fuel runs out. Why? One wrong unit.","words":[["youre",0.25],["at",0.69],["41000",0.87],["feet",1.31],["when",1.67],["your",2.02],["fuel",2.37],["runs",2.73],["out",3.08],["why",3.35],["one",3.61],["wrong",3.88],["unit",4.32]]},{"s":5.18,"e":10.14,"text":"July 1983. A brand-new Boeing 767.","words":[["july",5.18],["1983",5.94],["a",6.7],["brandnew",6.89],["boeing",8.42],["767",9.57]]},{"s":10.32,"e":12.06,"text":"And Canada was switching to metric.","words":[["and",10.32],["canada",10.5],["was",10.86],["switching",11.04],["to",11.58],["metric",11.7]]},{"s":12.54,"e":14.09,"text":"The fuel had to be in kilograms.","words":[["the",12.54],["fuel",12.73],["had",12.97],["to",13.16],["be",13.28],["in",13.41],["kilograms",13.53]]},{"s":14.28,"e":15.9,"text":"The crew used the number for pounds.","words":[["the",14.28],["crew",14.45],["used",14.67],["the",14.89],["number",15.06],["for",15.4],["pounds",15.56]]},{"s":16.66,"e":19.44,"text":"So the jet took off with about half the fuel it needed.","words":[["so",16.66],["the",16.79],["jet",16.98],["took",17.18],["off",17.44],["with",17.63],["about",17.89],["half",18.21],["the",18.47],["fuel",18.66],["it",18.92],["needed",19.05]]},{"s":19.83,"e":21.59,"text":"One engine quits. Then the other.","words":[["one",19.83],["engine",20.03],["quits",20.44],["then",20.77],["the",21.05],["other",21.25]]},{"s":21.97,"e":25.48,"text":"Silence. A giant glider, with 69 people on board.","words":[["silence",21.97],["a",22.62],["giant",22.71],["glider",23.17],["with",23.73],["69",24.1],["people",24.28],["on",24.83],["board",25.02]]},{"s":25.85,"e":28.67,"text":"Lucky break one? The captain flew gliders for fun.","words":[["lucky",25.85],["break",26.2],["one",26.55],["the",26.76],["captain",26.97],["flew",27.47],["gliders",27.75],["for",28.24],["fun",28.45]]},{"s":28.93,"e":32.34,"text":"Lucky break two? His co-pilot knew an old air base nearby.","words":[["lucky",28.93],["break",29.31],["two",29.69],["his",29.91],["copilot",30.14],["knew",30.67],["an",30.98],["old",31.13],["air",31.36],["base",31.58],["nearby",31.89]]},{"s":32.92,"e":33.57,"text":"Gimli.","words":[["gimli",32.92]]},{"s":34.44,"e":36.93,"text":"But Gimli was now a race track. On family day.","words":[["but",34.44],["gimli",34.66],["was",35.01],["now",35.22],["a",35.44],["race",35.51],["track",35.79],["on",36.15],["family",36.29],["day",36.72]]},{"s":37.4,"e":39.94,"text":"Too high and too fast, he used a glider trick.","words":[["too",37.4],["high",37.62],["and",37.91],["too",38.13],["fast",38.34],["he",38.64],["used",38.78],["a",39.07],["glider",39.14],["trick",39.58]]},{"s":40.52,"e":42.8,"text":"He tipped the jet sideways, to drop fast.","words":[["he",40.52],["tipped",40.66],["the",41.09],["jet",41.3],["sideways",41.51],["to",42.09],["drop",42.23],["fast",42.51]]},{"s":43.78,"e":46.96,"text":"The nose wheel collapsed. Sparks. Kids on bikes scattered.","words":[["the",43.78],["nose",43.98],["wheel",44.25],["collapsed",44.59],["sparks",45.2],["kids",45.61],["on",45.88],["bikes",46.02],["scattered",46.35]]},{"s":47.6,"e":50.64,"text":"It stopped short of the crowd. All 69 survived.","words":[["it",47.6],["stopped",47.77],["short",48.34],["of",48.75],["the",48.92],["crowd",49.16],["all",49.57],["69",49.82],["survived",49.98]]},{"s":50.77,"e":53.25,"text":"And the jet? It flew for 25 more years.","words":[["and",50.77],["the",51.02],["jet",51.28],["it",51.54],["flew",51.71],["for",52.05],["25",52.31],["more",52.48],["years",52.82]]},{"s":53.38,"e":55.91,"text":"So, pounds or kilograms. Would you have caught it?","words":[["so",53.38],["pounds",53.51],["or",53.9],["kilograms",54.03],["would",54.61],["you",54.94],["have",55.13],["caught",55.39],["it",55.78]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = Math.min(59.9, +(P[P.length - 1].e + 1.0).toFixed(2));
  const CUT = { date: P[1].s - 0.15, jet: w(1, 'brandnew') - 0.35, metric: P[2].s - 0.12, kg: P[3].s - 0.12, lb: P[4].s - 0.1, half: P[5].s - 0.15, quits: P[6].s - 0.12,
    silence: P[7].s - 0.1, glider: P[8].s - 0.12, copilot: P[9].s - 0.12, gimli: P[10].s - 0.2, track: P[11].s - 0.12, high: P[12].s - 0.12, slip: P[13].s - 0.12,
    crash: P[14].s - 0.12, kids: w(14, 'kids') - 0.12, stop: P[15].s - 0.12, again: P[16].s - 0.1, end: P[17].s - 0.08 };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a)), EO = (t, a, b) => H.ease.out(ph(t, a, b)), EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, end) => L.back(ph(t, a, a + 0.26), 2.2) * (end == null ? 1 : 1 - ph(t, end, end + 0.2));
  const pk = (t, a) => 0.55 + 0.45 * L.back(ph(t, a, a + 0.26), 2.2); // dimmed-from-the-cut pop (never pops from nothing)
  const S2 = (t) => L.twos(t);
  const C = { paper: '#EFE6D2', ink: '#2A2421', cream: '#F6EEDC', creamD: '#DCCDB0', sky: '#A9C8D6', skyD: '#7FA5B8', skyL: '#CFE1E8', dusk: '#6F86A0', duskD: '#4E627C',
    tomato: '#CF5A43', tomatoD: '#A6402E', tomatoL: '#E79A86', mustard: '#E0AE4A', mustardD: '#B8892F', mustardL: '#F2D58E', teal: '#4F8E89', tealD: '#386C68', tealL: '#8FC0B9',
    meadow: '#93A86C', meadowD: '#71864F', meadowL: '#BACB93', asphalt: '#5D5A56', asphaltD: '#45423F', asphaltL: '#85817A', navy: '#33435E', navyD: '#243248', gold: '#D9B45A',
    skin: '#E2AA80', skinD: '#C68B62', skin2: '#B07752', skin2D: '#8E5A3B', hair: '#2F2626', grey: '#A9A39A', greyD: '#7E786F', steel: '#8A929C', steelD: '#646B75', plum: '#7E5A72' };
  const AS = (px) => `${px}px "Alfa Slab One"`, OS = (px) => `700 ${px}px "Oleo Script"`, JO = (px) => `600 ${px}px "Jost"`;

  const cam = (ctx, t, o) => {
    const u = EI(t, o.a, o.b); let z = H.lerp(o.z0 ?? 1, o.z1 ?? 1.06, u);
    (o.punch || []).forEach((tp) => { z *= 1 + 0.07 * H.ease.out(ph(t, tp - 0.05, tp + 0.15)) * (1 - 0.6 * ph(t, tp + 0.35, tp + 1)); });
    let sh = 0; (o.shake || []).forEach((tp) => { sh += 14 * (1 - ph(t, tp, tp + 0.45)) * (t >= tp ? 1 : 0); });
    const cx = o.cx ?? 540, cy = o.cy ?? 900; ctx.translate(cx + (o.dx || 0) * u + Math.sin(t * 0.9) * 10 + Math.sin(t * 61) * sh, cy + (o.dy || 0) * u + Math.cos(t * 0.7) * 8 + Math.cos(t * 53) * sh);
    if (o.roll) ctx.rotate(o.roll * u); ctx.scale(z, z); ctx.translate(-cx, -cy);
  };
  const fill = (ctx, col) => { ctx.fillStyle = col; ctx.fillRect(-600, -600, W + 1200, HH + 1200); };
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
  const tube = (ctx, pts, wd, col, lw = 5) => { ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink; ctx.lineWidth = wd + lw * 2; L.path(ctx, pts, false); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = wd; L.path(ctx, pts, false); ctx.stroke(); };
  const blinkAt = (t, seed, per = 3.1) => t > 0.4 && ((S2(t) + seed) % per) < 0.14;
  function cloud(ctx, x, y, s, col, seed) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const pts = L.spline([[-200, 40], [-170, -20], [-90, -40], [-40, -95], [50, -90], [100, -40], [180, -40], [210, 40]], true, 8); L.shape(ctx, pts, { fill: col || C.cream, line: 4, seed: seed || 51, breaks: 0.35, grain: 0.15 }); ctx.restore(); }
  // clouds streaming past: dir = +1 upward (sinking jet), speed px/s
  function cloudField(ctx, t, n, seed, speed, dir, col, sc = 1) { const r = H.rng(seed); for (let i = 0; i < n; i++) { const x = (i % 2 ? r.range(-200, 220) : r.range(860, 1280)), y0 = r.range(0, 2600), s = r.range(0.5, 1.2) * sc, sp = speed * (0.6 + 0.4 * s); const y = ((y0 - dir * t * sp) % 2600 + 2600) % 2600 - 340; cloud(ctx, x, y, s, col, seed + i); } }
  function streaks(ctx, t, n, seed, col, speed = 900) { const r = H.rng(seed); ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const x = r.range(0, W), len = r.range(60, 180), y = ((r.range(0, 2200) - t * speed * r.range(0.7, 1.3)) % 2200 + 2200) % 2200 - 140; ctx.lineWidth = r.range(4, 9); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + len); ctx.stroke(); } ctx.restore(); }
  function skyBg(ctx, top, bot) { const g = ctx.createLinearGradient(0, -200, 0, HH); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, HH + 1200); }

  // ---------- THE JET, head-on. origin = fuselage centre. o: roll, fa [left fan angle, right fan angle], gear (0..1), lamps
  function fan(ctx, x, y, r, a, dead) {
    L.shape(ctx, L.ellipse(x, y, r, r, 40), { fill: C.cream, line: 5, seed: 300 + (x > 0 ? 1 : 0), shade: [{ pts: L.rect(x + r * 0.2, y - r - 10, r, 2 * r + 20), color: C.creamD, alpha: 0.7 }] });
    L.shape(ctx, L.ellipse(x, y, r * 0.8, r * 0.8, 36), { fill: C.asphaltD, line: 4, seed: 302, grain: 0.1 });
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r * 0.78, 0, TAU); ctx.clip();
    for (let i = 0; i < 12; i++) { const b = a + i * TAU / 12; L.shape(ctx, [[x + Math.cos(b) * r * 0.16, y + Math.sin(b) * r * 0.16], [x + Math.cos(b - 0.12) * r * 0.8, y + Math.sin(b - 0.12) * r * 0.8], [x + Math.cos(b + 0.16) * r * 0.8, y + Math.sin(b + 0.16) * r * 0.8]], { fill: dead ? C.steelD : C.steel, line: 2.5, seed: 303 + i, grain: 0 }); }
    ctx.restore(); L.shape(ctx, L.ellipse(x, y, r * 0.2, r * 0.2, 18), { fill: C.cream, line: 4, seed: 315 });
    L.ink(ctx, L.spline([[x - r * 0.06, y - r * 0.12], [x + r * 0.08, y - r * 0.02], [x - r * 0.02, y + r * 0.12]], false, 4), 4, { seed: 316 });
  }
  function jetF(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.roll || 0); ctx.scale(s, s);
    const fa = o.fa || [0, 0], g = o.gear || 0;
    // tail fin + stabilisers (behind)
    L.shape(ctx, [[-24, -120], [-14, -470], [14, -470], [24, -120]], { fill: C.tomato, line: 5, seed: 320, shade: [{ pts: L.rect(0, -480, 30, 380), color: C.tomatoD, alpha: 0.6 }] });
    [-1, 1].forEach((m) => L.shape(ctx, [[m * 30, -70], [m * 360, -92], [m * 362, -78], [m * 30, -48]], { fill: C.creamD, line: 4, seed: 322 + m }));
    // wings with dihedral
    [-1, 1].forEach((m) => { L.shape(ctx, [[m * 120, 40], [m * 1000, -40], [m * 1002, -14], [m * 120, 86]], { fill: C.cream, line: 5, seed: 324 + m, shade: [{ pts: [[m * 120, 66], [m * 1000, -26], [m * 1002, -14], [m * 120, 86]], color: C.creamD, alpha: 0.9 }] });
      L.shape(ctx, [[m * 990, -42], [m * 1004, -110], [m * 1018, -104], [m * 1006, -16]], { fill: C.tomato, line: 4, seed: 326 + m }); });
    // gear (behind fuselage bottom)
    if (g > 0.01) { [-1, 1].forEach((m) => { const gx = m * 170, gl = 150 * g; L.shape(ctx, L.rect(gx - 9, 80, 18, gl), { fill: C.steelD, line: 3, seed: 330 + m }); [-1, 1].forEach((q) => L.shape(ctx, L.rrect(gx + q * 26 - 18, 70 + gl, 36, 58, 12), { fill: C.ink, line: 3, seed: 332 })); });
      L.shape(ctx, L.rect(-8, 120, 16, 120 * g), { fill: C.steelD, line: 3, seed: 334 }); L.shape(ctx, L.rrect(-22, 110 + 120 * g, 44, 52, 12), { fill: C.ink, line: 3, seed: 335 }); }
    // engines under wings (pylons first)
    [-1, 1].forEach((m, i) => { L.shape(ctx, L.rect(m * 330 - 14, 30, 28, 70), { fill: C.creamD, line: 4, seed: 336 + i }); fan(ctx, m * 330, 150, 105, fa[i], o.dead); });
    // fuselage
    L.shape(ctx, L.ellipse(0, 0, 152, 152, 48), { fill: C.cream, line: 6, seed: 340, grain: 0.2, shade: [{ pts: L.ellipse(60, 30, 140, 150, 30), color: C.creamD, alpha: 0.75 }] });
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 150, 0, TAU); ctx.clip(); L.plane(ctx, L.rect(-160, 18, 320, 22), C.teal); ctx.restore();
    // windscreen
    const ws = [[-118, -38], [-58, -62], [0, -66], [58, -62], [118, -38]];
    for (let i = 0; i < 4; i++) { const a = ws[i], b = ws[i + 1]; L.shape(ctx, [[a[0] + 6, a[1]], [b[0] - 6, b[1]], [b[0] - 8, b[1] + 40], [a[0] + 8, a[1] + 40]], { fill: C.navyD, line: 4, seed: 342 + i, grain: 0.05 }); }
    L.ink(ctx, [[-40, -50], [-20, -54]], 5, { seed: 347, color: H.rgba(C.skyL, 0.8) });
    L.shape(ctx, L.ellipse(0, 50, 28, 22, 18), { fill: C.creamD, line: 3.5, seed: 348 });
    if (o.lamps) [-1, 1].forEach((m) => { L.shape(ctx, L.ellipse(m * 330, 300, 34, 34, 18), { fill: o.lamps === 2 ? C.tomato : C.mustard, line: 4, seed: 349 }); });
    ctx.restore();
  }
  // ---------- THE JET, side view (flies to +x). origin = fuselage centre. o: pitch, nose (0 gear down .. 1 collapsed), gear (bool), tank (0..1 or null), fa, slide
  function jetS(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.rotate(o.pitch || 0);
    const gear = o.gear, nose = o.nose || 0;
    // far wing + far engine (behind)
    L.shape(ctx, [[-40, 10], [200, 10], [120, -60], [40, -60]], { fill: C.creamD, line: 4, seed: 360 });
    // tail fin
    L.shape(ctx, [[-430, -50], [-600, -330], [-660, -330], [-590, -40]], { fill: C.tomato, line: 5, seed: 361, shade: [{ pts: [[-560, -50], [-640, -330], [-660, -330], [-590, -40]], color: C.tomatoD, alpha: 0.6 }] });
    L.shape(ctx, [[-480, -10], [-650, -30], [-660, -10], [-500, 14]], { fill: C.creamD, line: 4, seed: 362 });
    // gear
    if (gear) { L.shape(ctx, L.rect(-14, 50, 22, 80), { fill: C.steelD, line: 3, seed: 363 }); L.shape(ctx, L.ellipse(-30, 136, 28, 28, 16), { fill: C.ink, line: 3, seed: 364 }); L.shape(ctx, L.ellipse(26, 136, 28, 28, 16), { fill: C.ink, line: 3, seed: 365 });
      const nl = 80 * (1 - nose); ctx.save(); ctx.translate(440, 54); ctx.rotate(-1.3 * nose); L.shape(ctx, L.rect(-8, 0, 16, Math.max(10, nl)), { fill: C.steelD, line: 3, seed: 366 }); L.shape(ctx, L.ellipse(0, Math.max(10, nl) + 20, 22, 22, 14), { fill: C.ink, line: 3, seed: 367 }); ctx.restore(); }
    // fuselage
    const body = L.spline([[-560, -40], [-300, -66], [300, -66], [470, -60], [560, -24], [580, 10], [560, 40], [470, 64], [300, 66], [-300, 66], [-500, 30], [-610, -16]], true, 8);
    L.shape(ctx, body, { fill: C.cream, line: 6, seed: 368, grain: 0.2, shade: [{ pts: L.rect(-700, 24, 1400, 60), color: C.creamD, alpha: 0.8 }] });
    ctx.save(); L.path(ctx, body); ctx.clip(); L.plane(ctx, L.rect(-700, 6, 1400, 16), C.teal); ctx.restore();
    for (let i = 0; i < 26; i++) { const wx = -400 + i * 32; L.shape(ctx, L.rrect(wx - 8, -30, 16, 22, 7), { fill: C.navyD, line: 0, seed: 370, grain: 0, off: [0, 0] }); }
    L.shape(ctx, [[470, -50], [530, -40], [540, -20], [478, -24]], { fill: C.navyD, line: 4, seed: 371 });
    L.ink(ctx, [[-150, -66], [-150, 50]], 3, { seed: 372, color: C.creamD }); L.ink(ctx, [[360, -64], [360, 40]], 3, { seed: 373, color: C.creamD });
    // fuel tank cutaway (centre wing tank)
    if (o.tank != null) { const tx = -170, ty = -50, tw = 340, th = 100; L.shape(ctx, L.rrect(tx, ty, tw, th, 18), { fill: C.paper, line: 5, seed: 374, grain: 0.1 });
      const lv = th * H.clamp(o.tank); L.plane(ctx, L.rect(tx + 4, ty + th - lv, tw - 8, lv), C.mustard); L.ink(ctx, [[tx + 4, ty + th - lv], [tx + tw - 4, ty + th - lv + Math.sin(t * 6) * 4]], 4, { seed: 375, color: C.mustardD }); L.dashed(ctx, [[tx - 30, ty + 6], [tx + tw + 30, ty + 6]], 5, 18, 12, t * 30, C.tomato); }
    // near wing + engine
    L.shape(ctx, [[-60, 30], [210, 30], [330, 150], [250, 156]], { fill: C.cream, line: 5, seed: 376, shade: [{ pts: [[100, 90], [330, 150], [250, 156], [60, 60]], color: C.creamD, alpha: 0.8 }] });
    L.shape(ctx, L.rrect(120, 66, 220, 84, 40), { fill: C.cream, line: 5, seed: 377, shade: [{ pts: L.rect(110, 116, 240, 40), color: C.creamD, alpha: 0.8 }] });
    L.shape(ctx, L.ellipse(340, 108, 16, 40, 16), { fill: C.asphaltD, line: 4, seed: 378 });
    if (o.slide) { L.shape(ctx, [[400, 50], [430, 50], [560, 260 * o.slide], [500, 260 * o.slide]], { fill: C.mustardL, line: 4, seed: 379 }); L.shape(ctx, [[-380, 50], [-350, 50], [-260, 230 * o.slide], [-320, 230 * o.slide]], { fill: C.mustardL, line: 4, seed: 380 }); }
    ctx.restore();
  }
  // ---------- people
  function bust(ctx, x, y, s, t, o = {}) { // captain / co-pilot, origin at chest bottom centre
    const tt = S2(t), br = Math.sin(t * 2.2 + (o.ph || 0)) * 0.01, skin = o.skin || C.skin, skD = o.skD || C.skinD;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s * (1 + br));
    L.shape(ctx, L.spline([[-250, 0], [-236, -180], [-130, -250], [130, -250], [236, -180], [250, 0]], true, 7), { fill: C.navy, line: 5.5, seed: 401, shade: [{ pts: L.rect(80, -260, 200, 280), color: C.navyD, alpha: 0.55 }] });
    L.shape(ctx, [[-60, -250], [0, -150], [60, -250]], { fill: C.cream, line: 4.5, seed: 402 }); L.shape(ctx, [[-14, -210], [14, -210], [8, -120], [-8, -120]], { fill: C.navyD, line: 3.5, seed: 403 });
    [-1, 1].forEach((m) => { for (let k = 0; k < (o.bars || 4); k++) L.plane(ctx, L.rect(m * 190 - 40, -205 + k * 16, 80, 9), C.gold); });
    L.shape(ctx, L.rect(-40, -320, 80, 80), { fill: skD, line: 4.5, seed: 404 });
    const hy = -470; [-1, 1].forEach((m) => L.shape(ctx, L.ellipse(m * 122, hy + 14, 24, 34, 18), { fill: skin, line: 5, seed: 405 + m }));
    L.shape(ctx, L.spline([[0, hy - 150], [96, hy - 126], [122, hy - 20], [110, hy + 76], [54, hy + 148], [-54, hy + 148], [-110, hy + 76], [-122, hy - 20], [-96, hy - 126]], true, 8), { fill: skin, line: 6, seed: 407, grain: 0.22, shade: [{ pts: L.spline([[50, hy - 170], [180, hy - 170], [180, hy + 170], [40, hy + 170], [80, hy]], true, 6), color: skD, alpha: 0.55 }] });
    if (o.hairSide !== false) [-1, 1].forEach((m) => L.shape(ctx, L.spline([[m * 100, hy - 60], [m * 128, hy - 20], [m * 118, hy + 30], [m * 98, hy - 10]], true, 6), { fill: o.hairC || C.hair, line: 4, seed: 409 + m }));
    const bl = blinkAt(t, o.bo ?? 0.8, 2.9), e = o.eyes || 'open', lk = (o.look || 0) * 12, ly = (o.lookY || 0) * 10;
    [-1, 1].forEach((m) => { const ex = m * 50, ey = hy - 4;
      if (bl) L.ink(ctx, [[ex - 26, ey], [ex, ey + 10], [ex + 26, ey]], 8, { seed: 411 });
      else { const R = e === 'wide' ? 34 : 27; L.shape(ctx, L.ellipse(ex, ey, R, R * 1.12, 24), { fill: C.cream, line: 5, seed: 412 + m, grain: 0 }); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(ex + lk, ey + ly, e === 'wide' ? 11 : 13, 0, TAU); ctx.fill();
        if (e === 'calm') L.ink(ctx, [[ex - 28, ey - 10], [ex + 28, ey - 12]], 6, { seed: 414 }); }
      const up = (o.brows || 0) * 20; L.ink(ctx, [[ex - 32, ey - 52 - up], [ex + 32, ey - 52 - up - m * (o.worry ? -6 : 0)]], 10, { seed: 415 + m, color: o.hairC || C.hair }); });
    L.ink(ctx, [[4, hy + 10], [24, hy + 46], [0, hy + 52]], 6, { seed: 417 });
    const mo = o.mouth || 'smile', my = hy + 98;
    if (o.stache) L.shape(ctx, L.spline([[-70, my - 6], [-30, my - 30], [0, my - 22], [30, my - 30], [70, my - 6], [30, my - 14], [0, my - 8], [-30, my - 14]], true, 5), { fill: o.stache, line: 4, seed: 418 });
    if (mo === 'o') L.shape(ctx, L.ellipse(0, my + 8, 26, 32 + Math.sin(tt * 8) * 4, 20), { fill: C.tomatoD, line: 5, seed: 419 });
    else if (mo === 'flat') L.ink(ctx, [[-30, my + 4], [30, my]], 7, { seed: 420 });
    else L.ink(ctx, L.spline([[-40, my], [0, my + 18], [40, my]], false, 6), 7, { seed: 421 });
    // cap
    L.shape(ctx, L.spline([[-150, hy - 76], [-138, hy - 160], [-30, hy - 212], [120, hy - 190], [162, hy - 120], [150, hy - 76]], true, 6), { fill: C.navy, line: 6, seed: 422, shade: [{ pts: L.rect(60, hy - 230, 140, 160), color: C.navyD, alpha: 0.5 }] });
    L.plane(ctx, L.rect(-150, hy - 104, 300, 24), o.band || C.gold); L.shape(ctx, L.spline([[-150, hy - 78], [0, hy - 56], [160, hy - 78], [150, hy - 64], [0, hy - 40], [-150, hy - 64]], true, 5), { fill: C.ink, line: 3, seed: 423 });
    L.shape(ctx, L.ellipse(0, hy - 120, 22, 18, 14), { fill: C.gold, line: 4, seed: 424 });
    if (o.arm) { const a = [o.arm[0] > 0 ? 200 : -200, -200], b = o.arm; tube(ctx, L.spline([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 40], b], false, 6), 70, C.navy, 5); L.shape(ctx, L.ellipse(b[0], b[1], 34, 34, 16), { fill: skin, line: 5, seed: 425 }); if (o.point) L.shape(ctx, L.rrect(b[0] - 8, b[1] - 78, 18, 60, 9), { fill: skin, line: 4, seed: 426 }); }
    ctx.restore();
  }
  function kid(ctx, x, y, s, t, o = {}) { // simple person, origin at feet; o.coat, o.alt, o.hair, o.cheer
    const tt = S2(t), bob = Math.sin(tt * 9 + (o.ph || 0)) * (o.cheer ? 8 : 2); ctx.save(); ctx.translate(x, y + bob); ctx.scale(s * (o.flip ? -1 : 1), s);
    L.shape(ctx, L.ellipse(0, 4, 70, 14, 16), { fill: 'rgba(40,30,20,0.2)', line: 0, grain: 0, off: [0, 0] });
    [-1, 1].forEach((m) => L.shape(ctx, L.rrect(m * 22 - 15, -150, 30, 150, 12), { fill: o.pants || C.navy, line: 4, seed: 520 + m }));
    L.shape(ctx, L.rrect(-55, -300, 110, 170, 34), { fill: o.coat || C.tomato, line: 5, seed: 522 });
    const up = o.cheer ? 1 : 0; [-1, 1].forEach((m) => tube(ctx, [[m * 48, -270], [m * 90, up ? -360 + Math.sin(tt * 10 + m) * 14 : -190]], 26, o.coat || C.tomato, 4));
    const sk = o.alt ? C.skin2 : C.skin; L.shape(ctx, L.ellipse(0, -360, 54, 62, 22), { fill: sk, line: 5, seed: 524 });
    L.shape(ctx, L.spline([[-56, -366], [-48, -414], [0, -430], [48, -414], [56, -366], [26, -392], [-26, -392]], true, 6), { fill: o.hair || C.hair, line: 4, seed: 525 });
    const bl = blinkAt(t, o.bo ?? 1.1, 2.6); [-1, 1].forEach((m) => { if (bl) L.ink(ctx, [[m * 20 - 8, -362], [m * 20 + 8, -362]], 4, { seed: 526 }); else { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(m * 20 + (o.look || 0) * 5, -362, 6.5, 0, TAU); ctx.fill(); } });
    if (o.cap) { L.shape(ctx, L.spline([[-60, -392], [-54, -440], [0, -456], [54, -440], [60, -392]], true, 6), { fill: o.cap, line: 4, seed: 529 }); L.shape(ctx, [[20, -398], [100, -394], [96, -380], [20, -384]], { fill: o.cap, line: 4, seed: 530 }); }
    if (o.mouth === 'o') L.shape(ctx, L.ellipse(0, -330, 10, 13, 10), { fill: C.tomatoD, line: 3, seed: 527 }); else L.ink(ctx, L.spline([[-16, -334], [0, -324], [16, -334]], false, 5), 4, { seed: 528 });
    ctx.restore();
  }
  function racecar(ctx, x, y, s, t, col, num, o = {}) { const tt = S2(t), bob = Math.sin(tt * 12 + x) * 2; ctx.save(); ctx.translate(x, y + bob); ctx.scale(s * (o.flip ? -1 : 1), s);
    L.shape(ctx, L.ellipse(0, 8, 190, 18, 20), { fill: 'rgba(40,30,20,0.25)', line: 0, grain: 0, off: [0, 0] });
    L.shape(ctx, L.spline([[-190, -20], [-170, -70], [-60, -84], [-10, -140], [90, -140], [140, -80], [200, -60], [206, -18], [190, -4], [-180, -4]], true, 6), { fill: col, line: 5, seed: 540, shade: [{ pts: L.rect(-200, -40, 420, 40), color: 'rgba(0,0,0,0.18)', alpha: 1 }] });
    L.shape(ctx, [[0, -128], [80, -128], [116, -84], [-20, -84]], { fill: C.skyL, line: 4, seed: 541 });
    L.shape(ctx, L.ellipse(-40, -60, 40, 40, 18), { fill: C.cream, line: 4, seed: 542 }); ctx.save(); ctx.translate(-40, -58); if (o.flip) ctx.scale(-1, 1); L.text(ctx, num, 0, 0, { font: AS(44), fill: C.ink, align: 'center', base: 'middle' }); ctx.restore();
    [-110, 120].forEach((wx, i) => { L.shape(ctx, L.ellipse(wx, -6, 44, 44, 18), { fill: C.ink, line: 4, seed: 543 + i }); L.shape(ctx, L.ellipse(wx, -6, 16, 16, 12), { fill: C.grey, line: 0, seed: 545 }); L.ink(ctx, [[wx, -6], [wx + Math.cos(tt * 20) * 40, -6 + Math.sin(tt * 20) * 40]], 4, { seed: 546, color: C.greyD }); });
    ctx.restore(); }
  function bike(ctx, x, y, s, t, o = {}) { const tt = S2(t); ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
    [-90, 90].forEach((wx, i) => { L.ink(ctx, L.ellipse(wx, -60, 60, 60, 30), 7, { closed: true, seed: 550 + i }); for (let k = 0; k < 3; k++) { const a = -tt * 14 + k * 2.1; L.ink(ctx, [[wx, -60], [wx + Math.cos(a) * 56, -60 + Math.sin(a) * 56]], 3, { seed: 552 }); } });
    L.ink(ctx, [[-90, -60], [-20, -150], [70, -150], [90, -60], [0, -60], [-20, -150]], 9, { seed: 554, color: o.col || C.teal, taper: false }); L.ink(ctx, [[70, -150], [60, -200], [96, -204]], 7, { seed: 555, taper: false });
    kid(ctx, -10, -55, 0.62, t, { coat: o.coat || C.mustard, cheer: false, mouth: 'o', look: 1, hair: o.hair, alt: o.alt, ph: o.ph });
    ctx.restore(); }
  function weight(ctx, x, y, s, lab, col, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s);
    L.shape(ctx, L.ellipse(0, -150, 46, 34, 20), { fill: null, line: 14, seed: 560 }); L.ink(ctx, L.ellipse(0, -150, 46, 34, 24), 14, { closed: true, seed: 561 });
    L.shape(ctx, L.spline([[-120, 0], [-96, -120], [96, -120], [120, 0]], true, 6), { fill: col, line: 6, seed: 562, shade: [{ pts: L.rect(40, -130, 100, 140), color: 'rgba(0,0,0,0.16)', alpha: 1 }] });
    L.text(ctx, lab, 0, -52, { font: AS(78), fill: C.cream, align: 'center', base: 'middle', maxW: 200 }); ctx.restore(); }
  function lamp(ctx, x, y, r, on, t, txt) { const bl = on && ((S2(t) * 2) % 1) < 0.6; L.shape(ctx, L.rrect(x - r * 1.6, y - r * 0.8, r * 3.2, r * 1.6, 14), { fill: bl ? C.mustard : C.asphaltL, line: 5, seed: 570 }); L.text(ctx, txt, x, y + 3, { font: AS(r * 0.9), fill: bl ? C.ink : C.asphaltD, align: 'center', base: 'middle', maxW: r * 2.8 }); }
  function ground(ctx, fy, col, colD) { L.plane(ctx, L.rect(-600, fy, W + 1200, HH), col); L.ink(ctx, [[-600, fy], [W + 600, fy]], 5, { breaks: 0.3, seed: 8, taper: false, color: colD || C.ink }); }
  function fanA(t, stopAt, base = 0) { // fan angle: slow windmill always, a few spinning turns before stopAt
    const fast = stopAt == null ? 0 : (t < stopAt ? t * 30 : stopAt * 30 + 8 * (1 - Math.exp(-(t - stopAt) * 2.5)));
    return base + fast + t * 0.9; }

  const S = {};
  // 1 HOOK: head-on dead-engine jet sinking through clouds
  function hookShot(ctx, t, o = {}) {
    skyBg(ctx, C.skyD, C.skyL); L.rays(ctx, 540, 860, 30, 1700, H.rgba(C.cream, 0.16), { rot: t * 0.05 });
    cloudField(ctx, t, 6, 77, 380, 1, H.rgba(C.cream, 0.9), 1.2); streaks(ctx, t, 14, 12, H.rgba(C.cream, 0.55));
    ctx.save(); cam(ctx, t, { a: 0, b: 6, z0: 1.0, z1: 1.08, cy: 880, punch: o.punch || [] });
    const sway = Math.sin(t * 0.9) * 0.05; jetF(ctx, 540, 880 + Math.sin(t * 1.3) * 10, 1.16, t, { roll: sway, fa: [fanA(t, null, 0.3), fanA(t, null, 1.4)], dead: true });
    ctx.restore();
  }
  S.hook = (ctx, t) => {
    const tk = w(0, 'runs') - 0.08, tu = w(0, 'one') - 0.1;
    if (t < tk) { hookShot(ctx, t, { punch: [w(0, 'fuel')] });
      // altimeter card + hook text
      card(ctx, '41,000 FT', 540, 1500, { px: 70, k: 1, bg: C.navy, col: C.cream, rot: 0.03, seed: 31 });
      if (t < 1.75) card(ctx, '0 ENGINES LEFT', 540, 250, { px: 92, k: 1 - ph(t, 1.55, 1.75), bg: C.tomato, col: C.cream, rot: -0.03, seed: 33 }); }
    else if (t < tu) { // punch on the dead engine
      skyBg(ctx, C.skyD, C.skyL); streaks(ctx, t, 16, 13, H.rgba(C.cream, 0.6), 1100);
      ctx.save(); cam(ctx, t, { a: tk, b: tu, z0: 1, z1: 1.05, cy: 900, shake: [tk] }); ctx.translate(540, 920); ctx.scale(2.9, 2.9); ctx.translate(-330, -150);
      L.shape(ctx, L.rect(330 - 14, 30, 28, 70), { fill: C.creamD, line: 4, seed: 336 }); L.shape(ctx, [[-200, 40], [900, -40], [902, -14], [-200, 86]], { fill: C.cream, line: 5, seed: 325 });
      fan(ctx, 330, 150, 105, fanA(t, tk, 0.2), true); ctx.restore();
      lamp(ctx, 540, 1460, 70, true, t, 'ENG OFF'); }
    else { // LB vs KG slam
      fill(ctx, C.paper); L.rays(ctx, 540, 900, 28, 1600, H.rgba(C.mustardL, 0.5), { rot: -t * 0.08 });
      ctx.save(); cam(ctx, t, { a: tu, b: tu + 1.4, z0: 1.04, z1: 1.0, cy: 900, punch: [w(0, 'unit')] });
      const kL = pop(t, tu), kR = pop(t, tu + 0.22); weight(ctx, 310, 1080, 1.55 * kL, 'LB', C.tomato, -0.1); weight(ctx, 780, 1080, 1.55 * kR, 'KG', C.teal, 0.08);
      L.text(ctx, '≠', 545, 930, { font: AS(170), fill: C.ink, align: 'center', base: 'middle', alpha: ph(t, tu + 0.3, tu + 0.5) });
      jetF(ctx, 540, 520, 0.42, t, { fa: [fanA(t, null), fanA(t, null, 1)], dead: true });
      ctx.restore(); }
  };
  // 2 DATE + new jet
  S.date = (ctx, t) => {
    skyBg(ctx, C.sky, C.skyL); L.rays(ctx, 540, 1000, 30, 1700, H.rgba(C.cream, 0.18), { rot: t * 0.04 });
    ctx.save(); cam(ctx, t, { a: CUT.date, b: CUT.jet, z0: 1.0, z1: 1.06, cy: 1000 });
    ground(ctx, 1300, C.asphaltL); L.plane(ctx, L.rect(-600, 1300, W + 1200, 40), C.asphalt);
    // terminal + tower
    L.shape(ctx, L.rect(-100, 1050, 760, 250), { fill: C.creamD, line: 5, seed: 601 }); for (let i = 0; i < 9; i++) L.plane(ctx, L.rect(-60 + i * 80, 1100, 50, 90), C.skyD);
    L.shape(ctx, L.rect(760, 820, 80, 480), { fill: C.creamD, line: 5, seed: 602 }); L.shape(ctx, L.rrect(710, 740, 180, 110, 20), { fill: C.teal, line: 5, seed: 603 });
    // calendar
    const k = pk(t, CUT.date + 0.05); ctx.save(); ctx.translate(540, 640); ctx.rotate(-0.04 + Math.sin(t * 1.4) * 0.01); ctx.scale(k, k);
    L.shape(ctx, L.rrect(-300, -300, 600, 640, 30), { fill: C.cream, line: 6, seed: 610 }); L.shape(ctx, L.rrect(-300, -300, 600, 170, 30), { fill: C.tomato, line: 6, seed: 611 });
    [-180, 180].forEach((rx) => L.shape(ctx, L.rrect(rx - 16, -340, 32, 90, 14), { fill: C.steelD, line: 4, seed: 612 }));
    L.text(ctx, 'JULY', 0, -210, { font: AS(110), fill: C.cream, align: 'center', base: 'middle' });
    L.text(ctx, '1983', 0, 80, { font: AS(220), fill: C.ink, align: 'center', base: 'middle', alpha: 0.35 + 0.65 * ph(t, w(1, '1983') - 0.1, w(1, '1983') + 0.05) });
    ctx.restore(); ctx.restore();
  };
  S.jet = (ctx, t) => {
    skyBg(ctx, C.sky, C.skyL); L.rays(ctx, 540, 900, 30, 1700, H.rgba(C.mustardL, 0.28), { rot: t * 0.05 });
    ctx.save(); cam(ctx, t, { a: CUT.jet, b: CUT.metric, z0: 1.0, z1: 1.05, cy: 1100, punch: [w(1, 'boeing')] });
    ground(ctx, 1260, C.asphaltL); L.ink(ctx, [[-400, 1420], [1500, 1420]], 8, { seed: 620, color: C.mustard, breaks: 0.5 });
    jetS(ctx, H.lerp(380, 560, EO(t, CUT.jet, CUT.metric)), 1120, 0.74, t, { gear: true });
    for (let i = 0; i < 5; i++) { const r = H.rng(630 + i); L.sparkle(ctx, 200 + i * 170 + Math.sin(t + i) * 10, 930 + r() * 260, 26 + 14 * Math.sin(S2(t) * 4 + i), { fill: C.mustardL }); }
    ctx.restore();
    burst(ctx, 830, 700, 150, pk(t, w(1, 'brandnew') - 0.1), C.tomato, 'NEW!', 74, t * 0.3);
    card(ctx, 'BOEING 767', 540, 420, { px: 110, k: pk(t, w(1, 'boeing') - 0.1), bg: C.cream, rot: 0.03 });
  };
  // 3 METRIC: road sign flips
  S.metric = (ctx, t) => {
    fill(ctx, C.meadowL); L.rays(ctx, 540, 900, 26, 1600, H.rgba(C.cream, 0.3), { rot: t * 0.06 });
    ctx.save(); cam(ctx, t, { a: CUT.metric, b: CUT.kg, z0: 1.0, z1: 1.07, cy: 900 });
    ground(ctx, 1360, C.meadow); L.plane(ctx, [[380, 1360], [700, 1360], [1100, 2000], [-20, 2000]], C.asphalt);
    L.shape(ctx, L.rect(520, 900, 40, 520), { fill: C.steelD, line: 5, seed: 640 });
    const fl = EI(t, w(2, 'switching') - 0.05, w(2, 'switching') + 0.3), sx = Math.abs(Math.cos(fl * Math.PI)), metric = fl > 0.5;
    ctx.save(); ctx.translate(540, 700); ctx.scale(Math.max(0.04, sx), 1);
    L.shape(ctx, L.rrect(-300, -300, 600, 600, 30), { fill: C.cream, line: 7, seed: 641 }); L.ink(ctx, L.rrect(-270, -270, 540, 540, 20), 6, { closed: true, seed: 642 });
    L.text(ctx, 'SPEED LIMIT', 0, -180, { font: JO(56), fill: C.ink, align: 'center', base: 'middle', maxW: 480 });
    L.text(ctx, metric ? '100' : '60', 0, 20, { font: AS(230), fill: C.ink, align: 'center', base: 'middle', maxW: 480 });
    L.text(ctx, metric ? 'km/h' : 'MPH', 0, 200, { font: AS(90), fill: metric ? C.teal : C.tomato, align: 'center', base: 'middle' });
    ctx.restore(); ctx.restore();
    card(ctx, 'GOING METRIC', 540, 300, { px: 84, k: pk(t, w(2, 'metric') - 0.1), bg: C.teal, col: C.cream, rot: -0.03 });
  };
  // 4 KG clipboard
  function clip(ctx, t, x, y, k, rows) { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.05 + Math.sin(t * 1.2) * 0.01); ctx.scale(k, k);
    L.shape(ctx, L.rrect(-330, -440, 660, 880, 30), { fill: C.mustardD, line: 6, seed: 650 }); L.shape(ctx, L.rrect(-290, -390, 580, 790, 16), { fill: C.cream, line: 5, seed: 651 });
    L.shape(ctx, L.rrect(-110, -470, 220, 80, 20), { fill: C.steel, line: 5, seed: 652 });
    L.text(ctx, 'FUEL SHEET', 0, -310, { font: AS(64), fill: C.ink, align: 'center', base: 'middle' }); L.ink(ctx, [[-240, -260], [240, -260]], 5, { seed: 653 });
    rows.forEach((r, i) => { L.text(ctx, r[0], -240, -170 + i * 130, { font: JO(50), fill: C.ink, base: 'middle', alpha: r[2] ?? 1 }); L.text(ctx, r[1], 240, -170 + i * 130, { font: AS(64), fill: r[3] || C.ink, align: 'right', base: 'middle', alpha: r[2] ?? 1 }); });
    ctx.restore(); }
  S.kg = (ctx, t) => {
    fill(ctx, C.tealL); L.rays(ctx, 540, 820, 28, 1600, H.rgba(C.cream, 0.3), { rot: -t * 0.05 });
    ctx.save(); cam(ctx, t, { a: CUT.kg, b: CUT.lb, z0: 1.0, z1: 1.06, cy: 860 });
    clip(ctx, t, 470, 820, 1, [['FUEL', 'FOR TRIP', 1], ['UNIT', 'KG', 1, C.teal], ['PER LITRE', '0.80', 0.4]]);
    const kk = pop(t, w(3, 'kilograms') - 0.1); weight(ctx, 820, 1400, 1.3 * Math.max(0.6, kk), 'KG', C.teal, 0.08 * (1 - kk));
    ctx.restore();
  };
  // 5 LB: fuel man uses the pounds number
  S.lb = (ctx, t) => {
    fill(ctx, C.tomatoL); L.rays(ctx, 540, 820, 28, 1600, H.rgba(C.cream, 0.28), { rot: t * 0.05 });
    ctx.save(); cam(ctx, t, { a: CUT.lb, b: CUT.half, z0: 1.04, z1: 1.1, cy: 820, punch: [w(4, 'pounds')] });
    clip(ctx, t, 560, 760, 0.95, [['FUEL', 'FOR TRIP', 1], ['UNIT', 'KG', 1, C.teal], ['PER LITRE', '1.77', 1, C.tomato]]);
    const st = pop(t, w(4, 'pounds') - 0.08); if (st > 0.01) { ctx.save(); ctx.translate(640, 1060); ctx.rotate(-0.18); ctx.scale(st, st); L.shape(ctx, L.rrect(-230, -80, 460, 160, 24), { fill: null, line: 0 }); L.ink(ctx, L.rrect(-230, -80, 460, 160, 24), 12, { closed: true, seed: 660, color: C.tomato }); L.text(ctx, 'POUNDS!', 0, 6, { font: AS(96), fill: C.tomato, align: 'center', base: 'middle' }); ctx.restore(); }
    // fuel man at the left, pointing at the 1.77 line
    kid(ctx, 230, 1560, 1.4, t, { coat: C.mustard, pants: C.mustardD, cap: C.navy, hair: C.hair, mouth: 'smile', look: 1 });
    ctx.restore();
    card(ctx, '1.77 = POUNDS', 540, 1300, { px: 62, k: pk(t, w(4, 'number') - 0.1), bg: C.cream, col: C.tomatoD, rot: 0.02 });
  };
  // 6 HALF the fuel: tank cutaway on a climbing jet
  S.half = (ctx, t) => {
    skyBg(ctx, C.sky, C.skyL); cloudField(ctx, t, 5, 140, -120, 1, H.rgba(C.cream, 0.85), 1);
    ctx.save(); cam(ctx, t, { a: CUT.half, b: CUT.quits, z0: 1.0, z1: 1.08, cy: 960, punch: [w(5, 'half')] });
    const fillK = 0.5 * EO(t, CUT.half + 0.2, w(5, 'half'));
    jetS(ctx, 560, 980, 0.78, t, { pitch: -0.12, tank: fillK, gear: false });
    ctx.restore();
    card(ctx, 'NEEDED', 300, 560, { px: 58, k: pk(t, CUT.half + 0.1), bg: C.cream, col: C.tomato, rot: -0.04 });
    card(ctx, '≈ HALF', 760, 1330, { px: 88, k: pk(t, w(5, 'half') - 0.1), bg: C.mustard, col: C.ink, rot: 0.04 });
    L.arrow(ctx, [330, 620], [430, 850], { u: ph(t, CUT.half + 0.15, CUT.half + 0.5), fill: C.tomato, bend: 0.2 });
  };
  // 7 QUITS: two engines, split screen
  S.quits = (ctx, t) => {
    const t1 = w(6, 'quits') - 0.05, t2 = w(6, 'other') - 0.05;
    [0, 1].forEach((i) => { ctx.save(); ctx.beginPath(); ctx.rect(0, i * 960, W, 960); ctx.clip(); const on = t >= (i ? t2 : t1);
      skyBg(ctx, on ? C.dusk : C.sky, on ? C.skyD : C.skyL); streaks(ctx, t + i, 10, 160 + i, H.rgba(C.cream, 0.5), 700);
      ctx.translate(540, i * 960 + 470); const z = 2.3 * (1 + 0.06 * EO(t, i ? t2 : t1, (i ? t2 : t1) + 0.2)); ctx.scale(z, z); ctx.translate(i ? -330 : 330, -150);
      L.shape(ctx, L.rect((i ? 330 : -330) - 14, 30, 28, 70), { fill: C.creamD, line: 4, seed: 336 }); L.shape(ctx, i ? [[-300, 40], [900, -40], [902, -14], [-300, 86]] : [[300, 40], [-900, -40], [-902, -14], [300, 86]], { fill: C.cream, line: 5, seed: 325 + i });
      fan(ctx, i ? 330 : -330, 150, 105, fanA(t, i ? t2 : t1, i), on); ctx.restore();
      lamp(ctx, 540, i * 960 + 120, 56, on, t, on ? (i ? 'RIGHT OFF' : 'LEFT OFF') : (i ? 'RIGHT' : 'LEFT')); });
    L.plane(ctx, L.rect(-20, 950, W + 40, 20), C.ink);
  };
  // 8 SILENCE: wide sky, small gliding jet, 69 heads
  S.silence = (ctx, t) => {
    skyBg(ctx, C.duskD, C.skyD); L.rays(ctx, 540, 1700, 24, 1900, H.rgba(C.cream, 0.08), { rot: t * 0.02 });
    cloudField(ctx, t, 7, 200, 60, 1, H.rgba(C.skyL, 0.7), 0.9);
    ctx.save(); cam(ctx, t, { a: CUT.silence, b: CUT.glider, z0: 1.15, z1: 1.0, cy: 820 });
    jetF(ctx, 540, 760 + EI(t, CUT.silence, CUT.glider) * 60, 0.6, t, { roll: Math.sin(t * 0.7) * 0.06, fa: [fanA(t, null), fanA(t, null, 1)], dead: true });
    ctx.restore();
    // 69 heads card
    const k = pk(t, w(7, '69') - 0.15); ctx.save(); ctx.translate(540, 1290); ctx.scale(k, k);
    L.shape(ctx, L.rrect(-440, -190, 880, 380, 40), { fill: C.cream, line: 6, seed: 680 });
    for (let i = 0; i < 69; i++) { const c = i % 12, r = Math.floor(i / 12); const x = -330 + c * 60, y = -120 + r * 44; L.shape(ctx, L.ellipse(x, y, 16, 18, 12), { fill: i % 7 === 3 ? C.skin2 : C.skin, line: 3, seed: 690 + (i % 5), grain: 0 }); }
    L.text(ctx, '69 ON BOARD', 0, 148, { font: AS(64), fill: C.ink, align: 'center', base: 'middle' }); ctx.restore();
    card(ctx, 'A GIANT GLIDER', 540, 330, { px: 70, k: pk(t, w(7, 'glider') - 0.12), bg: C.navy, col: C.cream, rot: -0.02 });
  };
  // 9 GLIDER: captain + thought bubble
  function cockpitBg(ctx, t) { fill(ctx, C.navyD); L.shape(ctx, [[-100, 300], [1180, 300], [1100, 900], [-20, 900]], { fill: C.skyL, line: 6, seed: 700 }); cloudField(ctx, t, 4, 710, 80, 1, H.rgba(C.cream, 0.9), 0.7);
    L.plane(ctx, [[-100, 300], [1180, 300], [1180, 200], [-100, 200]], C.navyD); L.ink(ctx, [[540, 300], [540, 900]], 18, { seed: 701, color: C.navyD, taper: false });
    L.plane(ctx, L.rect(-200, 1450, W + 400, 600), C.asphaltD); for (let i = 0; i < 7; i++) lampPanel(ctx, 120 + i * 140, 1560, t, i); }
  function lampPanel(ctx, x, y, t, i) { L.shape(ctx, L.ellipse(x, y, 44, 44, 20), { fill: C.cream, line: 4, seed: 720 + i }); L.ink(ctx, [[x, y], [x + Math.cos(i * 1.3 + Math.sin(t * 2 + i) * 0.1) * 34, y + Math.sin(i * 1.3) * 34]], 5, { seed: 730 }); }
  S.glider = (ctx, t) => {
    cockpitBg(ctx, t);
    ctx.save(); cam(ctx, t, { a: CUT.glider, b: CUT.copilot, z0: 1.0, z1: 1.08, cy: 1100, punch: [w(8, 'gliders')] });
    bust(ctx, 430, 1640, 1.05, t, { stache: C.grey, hairC: C.grey, eyes: 'calm', mouth: 'smile', look: 0.6, bars: 4 });
    ctx.restore();
    const k = pk(t, w(8, 'captain') - 0.1); ctx.save(); ctx.translate(800, 520); ctx.scale(k, k);
    [[-190, 330, 26], [-150, 260, 38]].forEach((b, i) => L.shape(ctx, L.ellipse(b[0], b[1], b[2], b[2], 16), { fill: C.cream, line: 4, seed: 740 + i }));
    L.shape(ctx, L.spline([[-230, 40], [-200, -110], [-40, -170], [150, -150], [240, -40], [200, 110], [20, 170], [-170, 140]], true, 8), { fill: C.cream, line: 6, seed: 742 });
    // little sailplane
    ctx.save(); ctx.translate(0, Math.sin(t * 1.5) * 10); ctx.rotate(-0.12); L.shape(ctx, [[-150, 0], [130, -8], [150, 4], [-140, 14]], { fill: C.mustard, line: 4, seed: 743 }); L.shape(ctx, [[-30, -4], [20, -4], [190, -30], [196, -20], [-30, 10]], { fill: C.mustardL, line: 4, seed: 744 }); L.shape(ctx, [[-150, 0], [-170, -60], [-150, -60], [-126, 2]], { fill: C.tomato, line: 4, seed: 745 }); ctx.restore();
    ctx.restore();
    card(ctx, 'GLIDER PILOT', 540, 230, { px: 80, k: pk(t, w(8, 'gliders') - 0.1), bg: C.mustard, col: C.ink, rot: -0.03 });
    card(ctx, 'LUCKY BREAK 1', 290, 380, { px: 50, k: pk(t, CUT.glider + 0.05), bg: C.cream, rot: -0.05 });
  };
  // 10 CO-PILOT + map
  const LAKE = L.spline([[520, 280], [640, 300], [720, 420], [760, 600], [720, 760], [640, 860], [600, 960], [560, 1060], [500, 1100], [460, 1020], [480, 900], [450, 780], [500, 640], [470, 480]], true, 8);
  S.copilot = (ctx, t) => {
    fill(ctx, C.meadowL); ctx.save(); cam(ctx, t, { a: CUT.copilot, b: CUT.gimli, z0: 1.0, z1: 1.07, cy: 760 });
    // map card
    L.shape(ctx, L.rrect(110, 150, 860, 1080, 30), { fill: C.paper, line: 6, seed: 750 }); ctx.save(); L.path(ctx, L.rrect(130, 170, 820, 1040, 20)); ctx.clip();
    L.plane(ctx, L.rect(100, 150, 900, 1100), C.meadowL); for (let i = 0; i < 8; i++) L.ink(ctx, [[130, 220 + i * 130], [950, 200 + i * 130]], 2, { seed: 751 + i, color: H.rgba(C.meadowD, 0.5) });
    L.shape(ctx, LAKE, { fill: C.tealL, line: 5, seed: 760 }); L.text(ctx, 'LAKE', 620, 560, { font: JO(36), fill: C.tealD, align: 'center' }); L.text(ctx, 'WINNIPEG', 620, 600, { font: JO(36), fill: C.tealD, align: 'center' });
    L.shape(ctx, L.ellipse(470, 1160, 16, 16, 12), { fill: C.ink, line: 3, seed: 761 }); L.text(ctx, 'WINNIPEG', 420, 1170, { font: JO(40), fill: C.ink, align: 'right', base: 'middle' });
    // route from the east
    L.dashed(ctx, [[960, 380], [800, 600], [600, 820], [455, 960]], 7, 22, 14, -t * 40, C.navy, ph(t, CUT.copilot + 0.1, w(9, 'nearby')));
    jetF(ctx, H.lerp(900, 520, EO(t, CUT.copilot, w(9, 'nearby'))), H.lerp(420, 900, EO(t, CUT.copilot, w(9, 'nearby'))), 0.12, t, { fa: [fanA(t, null), fanA(t, null, 1)], dead: true });
    ctx.restore();
    // Gimli pin on the west shore
    const pkk = pop(t, w(9, 'base') - 0.12); if (pkk > 0.01) { ctx.save(); ctx.translate(440, 960); ctx.scale(pkk, pkk); L.shape(ctx, L.spline([[0, 0], [-46, -70], [-40, -120], [0, -146], [40, -120], [46, -70]], true, 6), { fill: C.tomato, line: 5, seed: 770 }); L.shape(ctx, L.ellipse(0, -102, 18, 18, 12), { fill: C.cream, line: 3, seed: 771 }); ctx.restore(); }
    bust(ctx, 800, 1960, 0.95, t, { hairC: C.hair, eyes: 'open', mouth: 'smile', look: -0.8, lookY: -0.5, band: C.cream, bars: 3, arm: [-140, -620], point: true, ph: 1.3, skin: C.skin2, skD: C.skin2D });
    ctx.restore();
    card(ctx, 'OLD AIR BASE', 360, 790, { px: 54, k: pk(t, w(9, 'base') - 0.1), bg: C.tomato, col: C.cream, rot: -0.04 });
    card(ctx, 'LUCKY BREAK 2', 700, 120, { px: 50, k: pk(t, CUT.copilot + 0.05), bg: C.cream, rot: 0.04 });
  };
  // 11 GIMLI: top view of the old runways, stamp
  function topRunways(ctx, t) { fill(ctx, C.meadow); for (let i = 0; i < 10; i++) L.plane(ctx, L.rect(-200, i * 220 + 40, W + 400, 90), H.rgba(C.meadowL, 0.45));
    ctx.save(); ctx.translate(540, 960); ctx.rotate(-0.25); L.shape(ctx, L.rect(-130, -1100, 260, 2200), { fill: C.asphalt, line: 5, seed: 780 }); for (let i = 0; i < 14; i++) L.plane(ctx, L.rect(-8, -1050 + i * 160, 16, 80), C.cream); ctx.restore();
    ctx.save(); ctx.translate(540, 960); ctx.rotate(0.9); L.shape(ctx, L.rect(-110, -1000, 220, 2000), { fill: C.asphaltL, line: 5, seed: 781 }); ctx.restore(); }
  S.gimli = (ctx, t) => {
    ctx.save(); cam(ctx, t, { a: CUT.gimli, b: CUT.track, z0: 1.0, z1: 1.14, cy: 960, roll: 0.05 }); topRunways(ctx, t); ctx.restore();
    const k = pop(t, w(10, 'gimli') - 0.06); if (k > 0.01) { ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.08); ctx.scale(k * 1.0, k); L.shape(ctx, L.rrect(-380, -130, 760, 260, 30), { fill: C.cream, line: 7, seed: 790 }); L.text(ctx, 'GIMLI', 0, 8, { font: AS(190), fill: C.ink, align: 'center', base: 'middle', plate: C.tomatoL }); ctx.restore(); }
    else card(ctx, 'GIMLI', 540, 900, { px: 120, k: 0.55, bg: C.cream, rot: -0.08 });
    jetF(ctx, 540, H.lerp(1450, 1320, EO(t, CUT.gimli, CUT.track)), H.lerp(0.3, 0.4, EO(t, CUT.gimli, CUT.track)), t, { fa: [fanA(t, null), fanA(t, null, 1)], dead: true, roll: Math.sin(t * 1.7) * 0.07 });
  };
  // 12 RACE TRACK on family day (mid-point reward)
  S.track = (ctx, t) => {
    const tr = w(11, 'race') - 0.1, tf = w(11, 'family') - 0.1;
    skyBg(ctx, C.sky, C.skyL);
    ctx.save(); cam(ctx, t, { a: CUT.track, b: CUT.high, z0: 1.0, z1: 1.08, cy: 1100, punch: [tr, tf], shake: [tr] });
    ground(ctx, 1080, C.meadow); L.plane(ctx, [[-200, 1180], [1280, 1180], [1280, 1600], [-200, 1600]], C.asphalt); L.ink(ctx, [[-200, 1390], [1280, 1390]], 6, { seed: 800, color: C.cream, breaks: 0.5 });
    // checkered start line + banner
    for (let i = 0; i < 10; i++) for (let j = 0; j < 2; j++) L.plane(ctx, L.rect(760 + j * 30, 1180 + i * 42, 30, 42), (i + j) % 2 ? C.ink : C.cream);
    L.shape(ctx, L.rect(70, 820, 20, 280), { fill: C.steelD, line: 4, seed: 801 }); L.shape(ctx, L.rect(990, 820, 20, 280), { fill: C.steelD, line: 4, seed: 802 });
    L.shape(ctx, L.rrect(60, 780, 960, 130, 16), { fill: C.cream, line: 6, seed: 803 }); L.text(ctx, 'FAMILY DAY', 540, 848, { font: AS(96), fill: C.tomato, align: 'center', base: 'middle', alpha: 0.7 + 0.3 * ph(t, tf - 0.05, tf + 0.1) });
    // campers + families behind
    [[150, 1080, C.tealL], [420, 1080, C.mustardL]].forEach((c, i) => { L.shape(ctx, L.rrect(c[0] - 110, c[1] - 150, 220, 150, 26), { fill: c[2], line: 5, seed: 810 + i }); L.plane(ctx, L.rect(c[0] - 70, c[1] - 120, 60, 50), C.skyD); });
    const fam = [[620, C.plum, 0], [700, C.teal, 1], [880, C.mustard, 0], [960, C.tomato, 1], [1040, C.navy, 0]]; fam.forEach((f, i) => kid(ctx, f[0], 1150, 0.5 + (i % 2) * 0.12, t, { coat: f[1], alt: f[2], cheer: true, ph: i, mouth: t > tr ? 'o' : 'smile', look: -1, bo: i * 0.4 }));
    racecar(ctx, 300 + Math.sin(t * 0.7) * 30, 1330, 0.95, t, C.tomato, '7'); racecar(ctx, 720 + Math.sin(t * 0.9) * 26, 1520, 0.8, t, C.teal, '3', { flip: true });
    ctx.restore();
    // jet descending at the lens (sky, top)
    const jz = H.lerp(0.36, 0.62, EI(t, CUT.track, CUT.high)); jetF(ctx, 560, 470, jz, t, { fa: [fanA(t, null), fanA(t, null, 1)], dead: true, gear: 1, roll: 0.06 * Math.sin(t) });
    burst(ctx, 760, 260, 230, pk(t, tr), C.tomato, 'RACE TRACK', 74, t * 0.2);
  };
  // 13 TOO HIGH, TOO FAST: approach diagram
  S.high = (ctx, t) => {
    fill(ctx, C.skyL); L.rays(ctx, 1000, 1500, 26, 1800, H.rgba(C.cream, 0.4), { rot: t * 0.04 });
    ctx.save(); cam(ctx, t, { a: CUT.high, b: CUT.slip, z0: 1.0, z1: 1.06, cy: 1000 });
    ground(ctx, 1460, C.meadow); L.plane(ctx, L.rect(560, 1460, 620, 40), C.asphalt); L.text(ctx, 'RUNWAY', 860, 1560, { font: AS(52), fill: C.asphaltD, align: 'center', base: 'middle' });
    L.dashed(ctx, [[-50, 700], [620, 1460]], 7, 24, 16, t * 40, C.navy); L.text(ctx, 'NORMAL', 210, 1040, { font: JO(44), fill: C.navy, rot: 0.85 });
    const u = EO(t, CUT.high, CUT.slip + 0.3); const jx = H.lerp(200, 420, u), jy = H.lerp(520, 700, u);
    jetS(ctx, jx, jy, 0.48, t, { pitch: 0.25, gear: true });
    ctx.restore();
    card(ctx, 'TOO HIGH', 300, 230, { px: 76, k: pk(t, w(12, 'high') - 0.1), bg: C.tomato, col: C.cream, rot: -0.04 });
    card(ctx, 'TOO FAST', 760, 340, { px: 76, k: pk(t, w(12, 'fast') - 0.1), bg: C.mustard, col: C.ink, rot: 0.04 });
    L.arrow(ctx, [560, 820], [560, 1120], { u: ph(t, w(12, 'high'), w(12, 'high') + 0.4), fill: C.tomato, bend: 0 });
    card(ctx, 'GLIDER TRICK', 700, 1260, { px: 60, k: pk(t, w(12, 'trick') - 0.1), bg: C.cream, rot: 0.03 });
  };
  // 14 SIDESLIP: head-on jet tipped sideways, falling fast
  S.slip = (ctx, t) => {
    const ts = w(13, 'tipped') - 0.1, roll = -0.5 * EI(t, ts, ts + 0.6);
    skyBg(ctx, C.skyD, C.skyL); streaks(ctx, t, 12, 300, H.rgba(C.cream, 0.4), 600 + 1000 * ph(t, ts, ts + 0.6));
    ctx.save(); cam(ctx, t, { a: CUT.slip, b: CUT.crash, z0: 1.0, z1: 1.06, cy: 900, punch: [w(13, 'drop')], roll: 0.04 });
    // horizon tilts behind
    ctx.save(); ctx.translate(540, 1500 - 300 * ph(t, ts, CUT.crash)); ctx.rotate(-roll * 0.35); L.plane(ctx, L.rect(-1200, 0, 2400, 1400), C.meadow); L.plane(ctx, L.rect(-1200, 0, 2400, 26), C.meadowD); ctx.restore();
    jetF(ctx, 540, 820, 0.85, t, { roll, fa: [fanA(t, null), fanA(t, null, 1)], dead: true, gear: 1 });
    ctx.restore();
    L.arrow(ctx, [180, 600], [180, 1100], { u: ph(t, w(13, 'drop') - 0.2, w(13, 'drop') + 0.2), fill: C.tomato, bend: 0, w: 9, head: 44 });
    L.arrow(ctx, [900, 600], [900, 1100], { u: ph(t, w(13, 'drop') - 0.1, w(13, 'drop') + 0.3), fill: C.tomato, bend: 0, w: 9, head: 44 });
    card(ctx, 'SIDESLIP', 540, 250, { px: 92, k: pk(t, w(13, 'sideways') - 0.1), bg: C.navy, col: C.cream, rot: -0.03 });
  };
  // 15 CRASH: nose gear folds, sparks; then kids on bikes
  function sparks(ctx, t, x, y, k, seed) { if (k <= 0) return; const r = H.rng(seed + Math.floor(S2(t) * 12)); for (let i = 0; i < 18; i++) { const a = r.range(-2.9, -1.9), d = r.range(40, 260) * k; L.ink(ctx, [[x, y], [x + Math.cos(a) * d, y + Math.sin(a) * d * 0.7]], r.range(4, 8), { seed: 820 + i, color: i % 3 ? C.mustard : C.mustardL }); } }
  S.crash = (ctx, t) => {
    const tc = w(14, 'collapsed') - 0.1, tsp = w(14, 'sparks') - 0.1;
    skyBg(ctx, C.sky, C.skyL);
    ctx.save(); cam(ctx, t, { a: CUT.crash, b: CUT.kids, z0: 1.0, z1: 1.1, cy: 1150, cx: 600, shake: [tc, tsp], punch: [tsp] });
    ground(ctx, 1250, C.meadow); L.plane(ctx, L.rect(-600, 1250, W + 1200, 160), C.asphalt); for (let i = 0; i < 10; i++) L.plane(ctx, L.rect(((i * 260 - t * 700) % 2600 + 2600) % 2600 - 600, 1325, 140, 14), C.cream);
    const nz = EI(t, tc, tc + 0.35); jetS(ctx, 500, 1250 - 150 * 0.62 + 30 * nz, 0.62, t, { gear: true, nose: nz, pitch: 0.16 * nz });
    sparks(ctx, t, 500 + 560 * 0.62, 1270, ph(t, tsp - 0.1, tsp + 0.1), 840);
    ctx.restore();
    card(ctx, 'NOSE GEAR COLLAPSED', 540, 420, { px: 66, k: pk(t, tc), bg: C.tomato, col: C.cream, rot: -0.03 });
  };
  S.kids = (ctx, t) => {
    skyBg(ctx, C.sky, C.skyL);
    ctx.save(); cam(ctx, t, { a: CUT.kids, b: CUT.stop, z0: 1.05, z1: 1.0, cy: 1100 });
    ground(ctx, 1150, C.meadow); L.plane(ctx, L.rect(-600, 1150, W + 1200, 500), C.asphalt);
    // jet sliding toward camera in the back, sparks
    const u = ph(t, CUT.kids, CUT.stop); jetF(ctx, 540, 960 - 40 * u, 0.36 + 0.12 * u, t, { fa: [0.3, 1.2], dead: true, gear: 0.25, roll: 0.05 });
    sparks(ctx, t, 540, 1030, 0.8, 860);
    const ride = EI(t, CUT.kids + 0.1, CUT.kids + 2.2);
    bike(ctx, 330 - 420 * ride, 1520, 1.25, t, { col: C.teal, coat: C.mustard, flip: true }); bike(ctx, 790 + 420 * ride, 1560, 1.25, t, { col: C.tomato, coat: C.plum, alt: true, ph: 1 });
    ctx.restore();
    card(ctx, 'KIDS ON BIKES', 540, 300, { px: 72, k: pk(t, w(14, 'kids') - 0.12), bg: C.mustard, col: C.ink, rot: 0.03 });
  };
  // 16 STOP: nose-down jet, crowd safe, slides
  S.stop = (ctx, t) => {
    const ta = w(15, 'all') - 0.1;
    skyBg(ctx, C.sky, C.skyL); L.rays(ctx, 540, 900, 30, 1800, H.rgba(C.mustardL, 0.35 * ph(t, ta, ta + 0.4)), { rot: t * 0.05 });
    ctx.save(); cam(ctx, t, { a: CUT.stop, b: CUT.again, z0: 1.0, z1: 1.06, cy: 1100, punch: [w(15, 'survived')] });
    ground(ctx, 1150, C.meadow); L.plane(ctx, L.rect(-600, 1150, W + 1200, 300), C.asphalt);
    jetS(ctx, 390, 1150 - 60, 0.5, t, { gear: true, nose: 1, pitch: 0.16 });
    // gap + crowd on the right
    L.dashed(ctx, [[760, 1000], [760, 1460]], 6, 20, 14, t * 20, C.cream);
    [[830, C.tomato], [900, C.teal], [970, C.plum]].forEach((f, i) => kid(ctx, f[0], 1400, 0.62, t, { coat: f[1], cheer: t > ta, ph: i, alt: i === 1, look: -1, mouth: t > ta ? 'smile' : 'o' }));
    // passengers walking off the slides (counted on the card)
    for (let i = 0; i < 5; i++) { const u = ph(t, CUT.stop + 0.8 + i * 0.35, CUT.stop + 2.4 + i * 0.35); if (u > 0) kid(ctx, 140 + i * 70 - 60 * u, 1520, 0.42, t, { coat: [C.mustard, C.teal, C.tomato, C.navy, C.plum][i], alt: i % 2, ph: i, look: -1 }); }
    ctx.restore();
    card(ctx, 'ALL 69 SURVIVED', 540, 380, { px: 80, k: pop(t, w(15, 'all') - 0.1), bg: C.teal, col: C.cream, rot: -0.02 });
    card(ctx, 'STOPPED SHORT', 760, 640, { px: 60, k: pk(t, CUT.stop + 0.05), bg: C.cream, rot: 0.04 });
  };
  // 17 AGAIN: flies 25 more years, year counter
  S.again = (ctx, t) => {
    skyBg(ctx, C.sky, C.skyL); L.rays(ctx, 540, 1000, 30, 1800, H.rgba(C.cream, 0.25), { rot: t * 0.06 }); cloudField(ctx, t, 5, 900, -200, 1, H.rgba(C.cream, 0.9), 1);
    ctx.save(); cam(ctx, t, { a: CUT.again, b: CUT.end, z0: 1.0, z1: 1.08, cy: 960 });
    jetS(ctx, 540 + Math.sin(t) * 20, 980, 0.82, t, { pitch: -0.14, gear: false });
    ctx.restore();
    const yr = Math.round(H.lerp(1983, 2008, EI(t, w(16, '25') - 0.3, w(16, 'years') + 0.2))); card(ctx, String(yr), 540, 1360, { px: 120, k: 1, bg: C.cream, rot: 0.02 });
    card(ctx, '+25 YEARS', 540, 330, { px: 84, k: pk(t, w(16, '25') - 0.1), bg: C.mustard, col: C.ink, rot: -0.03 });
    card(ctx, '"THE GIMLI GLIDER"', 540, 520, { px: 52, k: pk(t, CUT.again + 0.1), bg: C.navy, col: C.cream, rot: 0.02 });
  };
  // 18 END: back to the hook frame + two choice buttons
  S.end = (ctx, t) => {
    hookShot(ctx, t, {});
    const k1 = pk(t, w(17, 'pounds') - 0.12), k2 = pk(t, w(17, 'kilograms') - 0.12);
    weight(ctx, 260, 1560, 0.95 * k1, 'LB', C.tomato, -0.08); weight(ctx, 820, 1560, 0.95 * k2, 'KG', C.teal, 0.08);
    card(ctx, 'LB OR KG? COMMENT!', 540, 250, { px: 70, k: pk(t, w(17, 'caught') - 0.15), bg: C.cream, rot: -0.02 });
  };

  // ---------- captions ----------
  const WEAK = /^(a|an|the|of|in|on|to|and|or|its|his|your|their|is|if|so|do|it|from|into|for|when|can|like|back|was|had|up|than|still|right|with|at|he|they|even|each|about|one|two|old|air|now|too|would|you|have|be)$/i;
  const CAPS = (() => { const out = []; P.forEach((p) => { const tx = p.text.split(/\s+/); let g = []; const flush = (j) => { if (g.length) out.push({ s: g[0][1], e: j + 1 < p.words.length ? p.words[j + 1][1] : p.e + 0.25, grp: g.filter((q) => q[0]) }); g = []; };
      tx.forEach((s, j) => { const lab = s.replace(/[.,:!?]+$/g, ''); g.push([lab, p.words[j][1]]); const endP = /[.,:?!]$/.test(s), last = j === tx.length - 1, nextEnd = j + 1 < tx.length && /[.,:?!]$/.test(tx[j + 1]);
        if (endP || last) flush(j); else if (g.length >= 3 && !WEAK.test(lab) && !nextEnd) flush(j); else if (g.length >= 4 && !WEAK.test(lab)) flush(j); else if (g.length >= 5) flush(j); }); }); return out; })();
  const CAPY = { hook: 1700, jet: 1640, date: 1640, quits: 1660, kids: 1720, track: 1700, crash: 1640, stop: 1680, end: 1250, silence: 1640, copilot: 1250, lb: 1680, kg: 1700, half: 1650, metric: 1640, glider: 1720, gimli: 1650, high: 1700, slip: 1660, again: 1650 };
  const CUTS = Object.values(CUT);
  function captions(ctx, t, id) { if (t < 1.8) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.02); if (!c || !c.grp.length) return; const lastW = c.grp[c.grp.length - 1][1]; if (CUTS.some((x) => x > lastW + 0.05 && t >= x && x - c.e > -0.16)) return;
    const size = 88, y = CAPY[id] || 1640; ctx.save(); ctx.font = AS(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 26, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 140) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.1));
    ctx.translate(540, y); ctx.scale(sc * k, sc * k); let x = -total / 2; words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.mustardL : C.cream; ctx.globalAlpha = on ? 1 : 0.65; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; }); ctx.restore(); }

  const ORDER = [['hook', 0], ['date', CUT.date, 'iris', [540, 640]], ['jet', CUT.jet, 'wipe', C.tomato], ['metric', CUT.metric, 'iris', [540, 700]], ['kg', CUT.kg, 'wipe', C.teal], ['lb', CUT.lb, 'cut'],
    ['half', CUT.half, 'wipe', C.mustard], ['quits', CUT.quits, 'cut'], ['silence', CUT.silence, 'cut'], ['glider', CUT.glider, 'iris', [800, 520]], ['copilot', CUT.copilot, 'wipe', C.meadow], ['gimli', CUT.gimli, 'iris', [440, 860]],
    ['track', CUT.track, 'cut'], ['high', CUT.high, 'wipe', C.navy], ['slip', CUT.slip, 'cut'], ['crash', CUT.crash, 'cut'], ['kids', CUT.kids, 'cut'], ['stop', CUT.stop, 'iris', [540, 1100]], ['again', CUT.again, 'wipe', C.mustard], ['end', CUT.end, 'iris', [540, 860]]], TR = 0.3;
  const half = (o) => (o[2] === 'cut' ? 0 : TR / 2);
  function explainer(ctx, Wd, Hd, t) { L.setClock(t); let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + half(ORDER[i + 1])) i++; const cur = ORDER[i], next = ORDER[i + 1], h = next ? half(next) : 0;
    if (next && h && t >= next[1] - h) { const u = H.ease.inOut(ph(t, next[1] - h, next[1] + h)); ctx.save(); S[cur[0]](ctx, t); ctx.restore();
      if (next[2] === 'wipe') { const xe = (1 - u) * (W + 160) - 80; ctx.save(); ctx.beginPath(); ctx.rect(xe, 0, W + 400, HH); ctx.clip(); S[next[0]](ctx, Math.max(t, next[1] + 0.01)); ctx.restore(); L.plane(ctx, L.rect(xe - 80, -20, 80, HH + 40), next[3]); L.ink(ctx, [[xe, -20], [xe, HH + 20]], 6, { seed: 700, taper: false }); }
      else { const [ix, iy] = next[3], r = u * 1600 + 1; ctx.save(); ctx.beginPath(); ctx.arc(ix, iy, r, 0, TAU); ctx.clip(); S[next[0]](ctx, Math.max(t, next[1] + 0.01)); ctx.restore(); if (r < 1250) L.ink(ctx, L.ellipse(ix, iy, r, r, 64), 12, { closed: true, seed: 701 }); } }
    else { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
    captions(ctx, t, cur[0]); L.paperFinish(ctx, Wd, Hd, 0.8); }

  function scoreSound(k) {
    const wipe = (t) => k.play('paper', t - 0.12, { gain: 0.45 }), iris = (t) => k.play('whoosh', t - 0.15, { dur: 0.3, gain: 0.35, top: 1600 });
    k.play('whoosh', 0.0, { dur: 1.6, gain: 0.3, top: 900 }); k.play('thud', 0.02, { f: 80, gain: 0.45 }); k.play('pop', w(0, 'fuel') - 0.05, { f: 420, gain: 0.35 });
    k.play('thud', w(0, 'runs') - 0.08, { f: 60, gain: 0.6 }); k.play('error', w(0, 'runs'), { f: 'C4', gain: 0.16 }); k.play('stamp', w(0, 'one') - 0.1, { gain: 0.7 }); k.play('stamp', w(0, 'one') + 0.12, { gain: 0.7 }); k.play('ding', w(0, 'unit'), { f: 'A5', gain: 0.18 });
    iris(CUT.date); k.play('paper', CUT.date + 0.1, { gain: 0.5 }); k.play('stamp', w(1, '1983') - 0.1, { gain: 0.5 });
    wipe(CUT.jet); k.play('pop', w(1, 'brandnew') - 0.1, { f: 780, gain: 0.45 }); k.play('sparkle', w(1, 'brandnew'), { n: 3, gain: 0.3 }); k.play('impact', w(1, 'boeing') - 0.05, { gain: 0.4 }); k.play('ding', w(1, '767'), { f: 'E6', gain: 0.18 });
    iris(CUT.metric); k.play('swish', w(2, 'switching') - 0.05, { dur: 0.35, gain: 0.4 }); k.play('tock', w(2, 'switching') + 0.25, { f: 900, gain: 0.45 }); k.play('pop', w(2, 'metric') - 0.08, { f: 620, gain: 0.4 });
    wipe(CUT.kg); k.play('thud', w(3, 'kilograms') - 0.05, { f: 90, gain: 0.55 }); k.play('tock', w(3, 'kilograms') + 0.05, { f: 500, gain: 0.4 });
    k.play('slap', CUT.lb, { gain: 0.3 }); k.play('pop', w(4, 'number') - 0.08, { f: 700, gain: 0.4 }); k.play('stamp', w(4, 'pounds') - 0.06, { gain: 0.85 }); k.play('error', w(4, 'pounds') + 0.15, { f: 'D4', gain: 0.14 });
    wipe(CUT.half); k.play('riser', CUT.half + 0.2, { dur: 1.4, gain: 0.25 }); for (let i = 0; i < 5; i++) k.play('blip', CUT.half + 0.3 + i * 0.22, { f: 'G4', dur: 0.05, gain: 0.4, minor: true }); k.play('impact', w(5, 'half') - 0.05, { gain: 0.55 });
    k.play('thud', w(6, 'quits') - 0.05, { f: 70, gain: 0.6 }); k.play('error', w(6, 'quits'), { f: 'C4', gain: 0.16 }); k.play('thud', w(6, 'other') - 0.05, { f: 60, gain: 0.65 }); k.play('error', w(6, 'other'), { f: 'A3', gain: 0.18 });
    k.play('whoosh', CUT.silence, { dur: 1.8, gain: 0.18, top: 700 }); k.play('pop', w(7, '69') - 0.12, { f: 560, gain: 0.4 });
    iris(CUT.glider); k.play('pop', w(8, 'captain') - 0.1, { f: 640, gain: 0.4 }); k.play('ding', w(8, 'gliders'), { f: 'G5', gain: 0.18 }); k.play('swish', w(8, 'fun') - 0.1, { dur: 0.4, gain: 0.3 });
    wipe(CUT.copilot); k.play('stroke', CUT.copilot + 0.2, { dur: 1.6, gain: 0.3 }); k.play('pop', w(9, 'base') - 0.12, { f: 900, gain: 0.5 });
    iris(CUT.gimli); k.play('stamp', w(10, 'gimli') - 0.06, { gain: 0.9 }); k.play('thud', w(10, 'gimli') - 0.04, { f: 55, gain: 0.5 });
    k.play('impact', w(11, 'race') - 0.1, { gain: 0.7 }); k.play('roller', CUT.track + 0.1, { dur: 2.4, gain: 0.3 }); k.play('jump', w(11, 'family') - 0.05, { gain: 0.2 }); k.play('bell', w(11, 'day'), { f: 'E5', gain: 0.18 });
    wipe(CUT.high); k.play('riser', CUT.high + 0.1, { dur: 2.2, gain: 0.25 }); k.play('pop', w(12, 'high') - 0.1, { f: 760, gain: 0.4 }); k.play('pop', w(12, 'fast') - 0.1, { f: 900, gain: 0.4 }); k.play('pop', w(12, 'trick') - 0.1, { f: 640, gain: 0.35 });
    k.play('whoosh', w(13, 'tipped') - 0.1, { dur: 0.7, gain: 0.45 }); k.play('whoosh', w(13, 'drop') - 0.25, { dur: 0.8, gain: 0.3, top: 600 }); k.play('impact', w(13, 'drop') - 0.02, { gain: 0.4 });
    k.play('impact', w(14, 'collapsed') - 0.1, { gain: 0.75 }); k.play('thud', w(14, 'collapsed') - 0.08, { f: 50, gain: 0.6 }); k.play('glitch', w(14, 'sparks') - 0.1, { dur: 0.6, gain: 0.25 }); k.play('roller', w(14, 'sparks') - 0.1, { dur: 1.4, gain: 0.4 });
    k.play('bell', CUT.kids + 0.15, { f: 'C6', gain: 0.22 }); k.play('bell', CUT.kids + 0.45, { f: 'D6', gain: 0.22 }); k.play('swish', CUT.kids + 0.3, { dur: 0.5, gain: 0.35 });
    iris(CUT.stop); k.play('swish', CUT.stop + 0.3, { dur: 0.6, gain: 0.35 }); k.play('pop', w(15, 'short') - 0.1, { f: 600, gain: 0.35 }); k.play('success', w(15, 'survived') - 0.05, { gain: 0.3 }); k.play('impact', w(15, 'survived') - 0.1, { gain: 0.35 });
    wipe(CUT.again); k.play('powerup', w(16, '25') - 0.3, { gain: 0.2 }); k.play('count', w(16, '25') - 0.3, { dur: 0.8, gain: 0.25 }); k.play('sparkle', w(16, 'years'), { n: 3, gain: 0.3 });
    iris(CUT.end); k.play('pop', w(17, 'pounds') - 0.1, { f: 520, gain: 0.5 }); k.play('pop', w(17, 'kilograms') - 0.1, { f: 760, gain: 0.5 }); k.play('ding', w(17, 'caught'), { f: 'A5', gain: 0.18 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.__CUT = CUT;
})();
