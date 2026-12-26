// ===== Flat-Vector Science (orbit-and-moss palette: ink-navy space, slate-blue and sage Earth, oat-and-umber water bear, moss greens,
// lab bone-white, ochre and brick accents; flat shapes with one hard shade crescent; no neon, no glow), vertical 1080x1920:
// "How do tardigrades survive space?" FOTON-M3 / TARDIS 2007 (ESA; Jonsson et al. 2008, Curr. Biol.: ~270 km, 10 days, dried tardigrades on the
// outside; most survived vacuum + cosmic rays, most hit by full solar UV died); tun state (legs retracted, water replaced by sugars/proteins that vitrify);
// Dsup (Hashimoto et al. 2016, R. varieornatus); 30 years frozen (Tsujimoto et al. 2016, Antarctic moss, collected 1983, revived 2014, 2 adults + 1 egg);
// heat (Neves et al. 2020, Sci. Rep.: active R. varieornatus, 1 h at 37.1 C = 50% mortality; collected from a roof gutter in Denmark).
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%:-=×,–°')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":4.86,"text":"In open space, you'd black out in seconds. This tiny animal lasted ten days.","words":[["in",0.25],["open",0.41],["space",0.72],["youd",1.11],["black",1.42],["out",1.81],["in",2.05],["seconds",2.2],["this",2.75],["tiny",3.06],["animal",3.38],["lasted",3.85],["ten",4.31],["days",4.55]]},{"s":5.04,"e":6.45,"text":"But a warm bath can kill it.","words":[["but",5.04],["a",5.24],["warm",5.31],["bath",5.58],["can",5.84],["kill",6.05],["it",6.32]]},{"s":6.66,"e":9.27,"text":"It's a tardigrade. About half a millimetre long.","words":[["its",6.66],["a",6.87],["tardigrade",6.94],["about",7.62],["half",7.97],["a",8.24],["millimetre",8.31],["long",9.0]]},{"s":9.5,"e":11.47,"text":"It lives in moss, maybe on your roof.","words":[["it",9.5],["lives",9.64],["in",9.99],["moss",10.13],["maybe",10.41],["on",10.76],["your",10.9],["roof",11.18]]},{"s":11.61,"e":16.59,"text":"In 2007, dried water bears rode into orbit, outside a spacecraft.","words":[["in",11.61],["2007",11.8],["dried",12.18],["water",12.66],["bears",13.14],["rode",13.62],["into",14.0],["orbit",14.39],["outside",14.87],["a",15.54],["spacecraft",15.63]]},{"s":16.97,"e":19.29,"text":"Freezing vacuum. Cosmic rays.","words":[["freezing",16.97],["vacuum",17.74],["cosmic",18.32],["rays",18.9]]},{"s":20.1,"e":23.51,"text":"Most of the ones shaded from sunlight woke up fine. How?","words":[["most",20.1],["of",20.41],["the",20.56],["ones",20.79],["shaded",21.1],["from",21.57],["sunlight",21.88],["woke",22.5],["up",22.81],["fine",22.96],["how",23.27]]},{"s":24.12,"e":27.94,"text":"They pull in their legs and curl into a dry little barrel, called a tun.","words":[["they",24.12],["pull",24.39],["in",24.66],["their",24.8],["legs",25.14],["and",25.42],["curl",25.62],["into",25.89],["a",26.17],["dry",26.24],["little",26.44],["barrel",26.85],["called",27.26],["a",27.67],["tun",27.74]]},{"s":28.44,"e":32.89,"text":"They lose almost all their water. Sugars and proteins set inside, like glass.","words":[["they",28.44],["lose",28.73],["almost",29.02],["all",29.45],["their",29.66],["water",30.02],["sugars",30.38],["and",30.81],["proteins",31.03],["set",31.6],["inside",31.82],["like",32.25],["glass",32.53]]},{"s":33.07,"e":37.34,"text":"Two that sat frozen in Antarctic moss for thirty years woke up too.","words":[["two",33.07],["that",33.31],["sat",33.63],["frozen",33.87],["in",34.34],["antarctic",34.5],["moss",35.21],["for",35.53],["thirty",35.76],["years",36.24],["woke",36.63],["up",36.95],["too",37.11]]},{"s":37.47,"e":39.38,"text":"So, unkillable? Nope.","words":[["so",37.47],["unkillable",37.71],["nope",38.9]]},{"s":39.55,"e":41.75,"text":"But awake, one kind can't handle heat.","words":[["but",39.55],["awake",39.77],["one",40.15],["kind",40.38],["cant",40.69],["handle",40.99],["heat",41.44]]},{"s":42.44,"e":46.78,"text":"One hour at thirty-seven degrees, your body temperature, killed half of them.","words":[["one",42.44],["hour",42.65],["at",42.93],["thirtyseven",43.07],["degrees",43.84],["your",44.33],["body",44.61],["temperature",44.89],["killed",45.66],["half",46.08],["of",46.36],["them",46.5]]},{"s":47.69,"e":51.06,"text":"Space vacuum? Fine. A warm bath? Half dead in an hour.","words":[["space",47.69],["vacuum",48.11],["fine",48.62],["a",48.95],["warm",49.04],["bath",49.38],["half",49.71],["dead",50.05],["in",50.39],["an",50.56],["hour",50.73]]},{"s":51.31,"e":54.78,"text":"Would you dry up like that, to wake up in 2056?","words":[["would",51.31],["you",51.8],["dry",52.1],["up",52.4],["like",52.6],["that",52.99],["to",53.39],["wake",53.59],["up",53.99],["in",54.18],["2056",54.38]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = {
    bath: P[1].s - 0.12, scope: P[2].s - 0.12, ruler: w(2, 'half') - 0.12, moss: P[3].s - 0.12, roof: w(3, 'maybe') - 0.1,
    orbit: P[4].s - 0.15, tray: w(4, 'outside') - 0.12, cold: P[5].s - 0.2, rays: w(5, 'cosmic') - 0.12, dish: P[6].s - 0.25, how: w(6, 'how') - 0.1,
    tun: P[7].s - 0.15, glass: P[8].s - 0.15, ice: P[9].s - 0.12, nope: P[10].s - 0.1, heat: P[11].s - 0.1, hour: P[12].s - 0.12,
    half: w(12, 'killed') - 0.12, vs: P[13].s - 0.2, end: P[14].s - 0.2, loop: DURATION - 0.55,
  };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, d = 0.28) => (t <= a ? 0 : H.ease.back(ph(t, a, a + d)));
  const C = {
    ink: '#1f2433', white: '#ffffff', bone: '#f1ebdd', boneD: '#d8cfbb', paper: '#e9e1cf',
    spT: '#121a2b', spB: '#253350', star: '#dfe3ea', earth: '#4f7393', earthD: '#3c5c7a', land: '#8aa07a', landD: '#6f8763', cloud: '#e6e9ee', atmo: '#8fb0c8',
    hull: '#c9ccd1', hullD: '#9aa0a8', hullL: '#e3e5e8', panel: '#3e4f6e', panelD: '#2e3b54', gold: '#c9a14a',
    tb: '#d9b98a', tbD: '#b8925f', tbL: '#ecd5ad', tbDry: '#a8875c', tbDryD: '#86683f', claw: '#4b3a2a', eye: '#2a2320', snout: '#c79f6c',
    m1: '#2f4a33', m2: '#3f6142', m3: '#5b7f4f', m4: '#7f9e62', m5: '#a7b97a', soil: '#5a4636',
    sky: '#a9bfcc', skyB: '#e3dccb', roof: '#8a4f3c', roofD: '#6d3c2e', wall: '#e2d6bf', wallD: '#c4b496', gutter: '#8f969e',
    tile: '#dfe6e3', tileD: '#bccac6', water: '#8fb7c4', waterD: '#6c9aaa', steam: 'rgba(255,255,255,0.55)', tub: '#f4f1ea', tubD: '#cfc9bc',
    ochre: '#e0a743', brick: '#b24c3a', brickD: '#8a3a2c', sage: '#7f9e62', ice: '#cfe0e6', iceD: '#a9c4ce', iceL: '#eef5f7',
    lab: '#e8e4da', labD: '#c9c2b2', glass: 'rgba(200,225,235,0.35)', dnaA: '#5c7fa3', dnaB: '#c9a14a', shield: '#7f9e62',
  };
  const rr = (ctx, x, y, a, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, a, h, r); };
  const fillRR = (ctx, x, y, a, h, r, col) => { rr(ctx, x, y, a, h, r); ctx.fillStyle = col; ctx.fill(); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const ell = (ctx, x, y, rx, ry, rot, col) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const poly = (ctx, pts, col) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const line = (ctx, pts, lw, col, cap = 'round') => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.stroke(); };
  const at = (ctx, x, y, s, r, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r || 0); if (Array.isArray(s)) ctx.scale(s[0], s[1]); else ctx.scale(s, s); fn(); ctx.restore(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(15,20,32,0.14)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, wt = 700) => `${wt} ${size}px "Fredoka"`;
  const text = (ctx, s, x, y, size, col, align = 'center') => { ctx.save(); ctx.font = font(size); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size) => { ctx.save(); ctx.font = font(size); const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const pill = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; let size = o.size || 64; while (measure(ctx, s, size) + size * 1.2 > W - 80) size -= 2; const wd = measure(ctx, s, size) + size * 1.2, h = size * 1.6;
    x = H.clamp(x, wd / 2 + 40, W - wd / 2 - 40);
    at(ctx, x, y, k, o.rot || 0, () => { longShadow(ctx, (c) => fillRR(ctx, -wd / 2, -h / 2, wd, h, h / 2, c || o.bg || C.bone), 15); text(ctx, s, 0, 4, size, o.col || C.ink); }); };
  const chip = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; const r = o.r || 60; at(ctx, x, y, k, o.rot || 0, () => { circle(ctx, 6, 10, r, 'rgba(15,20,32,0.28)'); circle(ctx, 0, 0, r, o.bg || C.ochre); text(ctx, String(s), 0, 4, r * (o.fs || 1.0), o.col || C.ink); }); };
  const cam = (ctx, t, a, b, o = {}) => { const u = EI(t, a, b); let z = H.lerp(o.z0 ?? 1.02, o.z1 ?? 1.1, u); (o.punch || []).forEach((p) => { z *= 1 + (o.pk || 0.05) * EO(t, p - 0.04, p + 0.14) * (1 - 0.7 * ph(t, p + 0.3, p + 1)); });
    const sh = o.shake ? o.shake(t) : 0; const cx = o.cx ?? 540, cy = o.cy ?? 900;
    ctx.translate(cx + H.lerp(0, o.dx || 0, u) + Math.sin(t * 1.3) * 9 + sh * Math.sin(t * 61), cy + H.lerp(0, o.dy || 0, u) + Math.cos(t * 1.1) * 8 + sh * Math.cos(t * 53)); ctx.rotate(Math.sin(t * 0.8) * 0.007 + (o.tilt || 0)); ctx.scale(z, z); ctx.translate(-cx, -cy); };
  const grad = (ctx, c0, c1, y0 = 0, y1 = HH) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, HH + 1400); };
  const gfill = (ctx, c0, c1, y0, y1 = HH + 700) => { const g = ctx.createLinearGradient(0, y0, 0, Math.min(y1, HH)); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-700, y0, W + 1400, y1 - y0); };
  const mixC = (a, b, u) => { if (a[0] === 'r') return a; const m = H.mix(a, b, u); return `rgb(${m.map(Math.round).join(',')})`; };
  let BASE = null; const scr = (ctx, fn) => { ctx.save(); ctx.setTransform(BASE); fn(); ctx.restore(); };
  // flat shape with one hard shade crescent (the shape minus itself shifted up-left)
  function shade(ctx, pathFn, col, dark, dx = -14, dy = -14) { ctx.save(); pathFn(); ctx.fillStyle = dark; ctx.fill(); ctx.clip(); ctx.translate(-dx, -dy); pathFn(true); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }

  // ---------- the water bear (side view, faces right; origin = belly centre on the ground line) ----------
  // o: dry 0..1 (legs pull in, body becomes a barrel), walk phase speed, flip, look, sweat, ghost (dim), mouth 'o'
  function bear(ctx, x, y, s, t, o = {}) {
    const dry = H.clamp(o.dry || 0), sd = o.seed || 0, wk = o.walk ?? 0, br = Math.sin(t * 2.4 + sd) * 0.025 * (1 - dry);
    const bc = mixC(o.col || C.tb, C.tbDry, dry), bd = mixC(C.tbD, C.tbDryD, dry);
    at(ctx, x, y, [s * (o.flip ? -1 : 1), s], o.rot || 0, () => {
      if (o.ghost) ctx.globalAlpha = o.ghost;
      if (!o.noShadow) ell(ctx, 0, 6, 300 * (1 - dry * 0.45), 26, 0, 'rgba(15,20,32,0.16)');
      const len = H.lerp(1, 0.62, dry), ht = H.lerp(1, 1.18, dry), lift = H.lerp(0, -28, dry);
      // legs (4 pairs: far side darker, drawn first)
      const legX = [-200, -75, 55, 175];
      const leg = (lx, far, i) => { const ph2 = wk ? Math.sin(t * wk + i * 1.7 + (far ? Math.PI : 0)) : Math.sin(t * 1.6 + i + sd) * 0.15; const L = H.lerp(46, 6, dry);
        const bx = lx * len + (far ? 18 : 0), by = -50 - lift, fx = bx + ph2 * 22, fy = by + L + 30 * (1 - dry) - Math.max(0, -ph2) * 12;
        line(ctx, [[bx, by], [fx, fy]], H.lerp(70, 34, dry), far ? bd : bc); if (dry < 0.85) { const ca = 1 - dry / 0.85; ctx.globalAlpha *= 1; for (let k = -1; k <= 1; k++) line(ctx, [[fx + k * 10, fy + 20], [fx + k * 16 + 8, fy + 40 * ca + 18]], 6, C.claw); } };
      legX.forEach((lx, i) => leg(lx, true, i));
      // body: overlapping segments
      const segs = [[-210, 0.82], [-95, 1], [25, 1], [140, 0.92]];
      const bodyPath = (shift) => { ctx.beginPath(); segs.forEach(([sx, k]) => { ctx.moveTo(sx * len + 115 * k * len, -150 - lift); ctx.ellipse(sx * len, -150 * ht - lift + 20 * (ht - 1), 118 * k * len + 20 * dry, 118 * k * ht * (1 + br), 0, 0, TAU); });
        ctx.ellipse(232 * len, -142 - lift, 92 * (1 - dry * 0.35), 88 * ht, 0, 0, TAU); };
      shade(ctx, bodyPath, bc, bd, 16, 18);
      // segment folds + bumps
      ctx.save(); ctx.globalAlpha *= 0.45; [-152, -35, 85, 180].forEach((fx) => { ctx.beginPath(); ctx.ellipse(fx * len, -150 * ht - lift + 20 * (ht - 1), 18, 100 * ht, 0, -1.2, 1.2); ctx.lineWidth = 7; ctx.strokeStyle = bd; ctx.stroke(); }); ctx.restore();
      if (dry > 0.4) { ctx.save(); ctx.globalAlpha *= (dry - 0.4) * 1.4; for (let k = 0; k < 7; k++) line(ctx, [[-170 + k * 50, -230 - lift], [-180 + k * 50, -90 - lift]], 5, C.tbDryD); ctx.restore(); }
      // highlight
      ctx.save(); ctx.globalAlpha *= 0.55; ell(ctx, -40 * len, -230 * ht - lift, 150 * len, 26, -0.05, C.tbL); ctx.restore();
      legX.forEach((lx, i) => leg(lx, false, i));
      // head: snout ring + eyes
      const hx = 232 * len, hy = -142 - lift;
      if (dry < 0.92) { const ka = 1 - dry;
        ctx.save(); ctx.globalAlpha *= ka; ell(ctx, hx + 84 * (1 - dry * 0.5), hy + 22, 26, 30, 0, C.snout); ell(ctx, hx + 92 * (1 - dry * 0.5), hy + 22, 12, o.mouth === 'o' ? 16 : 10, 0, C.claw);
        const blink = (t + sd * 1.9 + 0.7) % 3.1 < 0.12; const lx = (o.lookX || 0) * 0.5, ly = (o.lookY || 0) * 0.5;
        if (blink) line(ctx, [[hx + 18, hy - 34], [hx + 42, hy - 34]], 7, C.eye); else { circle(ctx, hx + 30 + lx, hy - 34 + ly, o.wide ? 17 : 13, C.eye); circle(ctx, hx + 34 + lx, hy - 39 + ly, 4.5, 'rgba(255,255,255,0.8)'); }
        if (o.brow) line(ctx, [[hx + 10, hy - 62 + (o.brow === 'worry' ? 6 : 0)], [hx + 50, hy - 62 - (o.brow === 'worry' ? 6 : 0)]], 6, C.tbDryD);
        ctx.restore(); }
      if (o.sweat) { for (let k = 0; k < 3; k++) { const u = ((t * 0.9 + k / 3) % 1); ctx.save(); ctx.globalAlpha *= (1 - u) * o.sweat; at(ctx, hx - 40 + k * 46, hy - 120 + u * 70, 1, 0, () => { ctx.beginPath(); ctx.moveTo(0, -18); ctx.quadraticCurveTo(14, 4, 0, 10); ctx.quadraticCurveTo(-14, 4, 0, -18); ctx.fillStyle = C.water; ctx.fill(); }); ctx.restore(); } }
    });
  }
  // the tun alone (barrel), for icons and trays
  const tun = (ctx, x, y, s, t, o = {}) => bear(ctx, x, y, s, t, { ...o, dry: 1 });

  // ---------- backgrounds ----------
  const STARS = (() => { const r = H.rng('stars'), o = []; for (let i = 0; i < 140; i++) o.push([r.range(-300, 1380), r.range(-300, 2200), r.range(1.5, 4.5), r.range(0, 6)]); return o; })();
  function space(ctx, t, o = {}) { grad(ctx, C.spT, C.spB); STARS.forEach(([x, y, r, p]) => { ctx.globalAlpha = 0.5 + 0.4 * Math.sin(t * 1.3 + p); circle(ctx, x - t * (o.drift || 6), y, r, C.star); }); ctx.globalAlpha = 1; }
  function earth(ctx, t, cx, cy, R) { // big Earth limb, slowly turning
    circle(ctx, cx, cy, R + 26, 'rgba(143,176,200,0.35)'); ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = C.earth; ctx.fill(); ctx.clip();
    const r = H.rng('land'); for (let i = 0; i < 9; i++) { const x = cx + ((r.range(-1.4, 1.4) * R + t * 20) % (2.8 * R)) - 0.2 * R, y = cy + r.range(-1, -0.2) * R; ell(ctx, x, y, r.range(0.15, 0.4) * R, r.range(0.06, 0.16) * R, r.range(-0.4, 0.4), i % 3 ? C.land : C.landD); }
    for (let i = 0; i < 12; i++) { const x = cx + ((r.range(-1.4, 1.4) * R + t * 34) % (2.8 * R)) - 0.2 * R, y = cy + r.range(-1, -0.25) * R; ell(ctx, x, y, r.range(0.1, 0.25) * R, r.range(0.02, 0.04) * R, 0, 'rgba(230,233,238,0.8)'); }
    ell(ctx, cx + R * 0.35, cy + R * 0.2, R * 1.05, R * 1.05, 0, 'rgba(18,26,43,0.32)'); ctx.restore(); }
  function capsule(ctx, x, y, s, t, o = {}) { // FOTON-like round capsule with service module, side view; tray mounted outside on the lid
    at(ctx, x, y, s, o.rot || 0, () => {
      fillRR(ctx, -330, -120, 260, 240, 30, C.hullD); fillRR(ctx, -320, -110, 240, 220, 26, C.hull); for (let k = 0; k < 4; k++) line(ctx, [[-300 + k * 60, -100], [-300 + k * 60, 100]], 4, C.hullD);
      [[-1], [1]].forEach(([sg]) => { fillRR(ctx, -260, sg * 140 - (sg < 0 ? 170 : 0), 140, 170, 8, C.panel); for (let k = 1; k < 4; k++) line(ctx, [[-260 + k * 35, sg * 140 - (sg < 0 ? 170 : 0)], [-260 + k * 35, sg * 140 + (sg < 0 ? 0 : 170)]], 3, C.panelD); });
      shade(ctx, (sh) => { ctx.beginPath(); ctx.arc(60, 0, 170, 0, TAU); }, C.hullL, C.hullD, 22, 22);
      circle(ctx, 60, 0, 120, 'rgba(154,160,168,0.3)'); for (let k = 0; k < 8; k++) { const a = k * TAU / 8 + 0.2; circle(ctx, 60 + Math.cos(a) * 145, Math.sin(a) * 145, 7, C.hullD); }
      // the experiment tray on the outside
      if (o.tray !== false) { at(ctx, 60, -175, 1, 0, () => { fillRR(ctx, -110, -46, 220, 56, 12, C.gold); fillRR(ctx, -98, -38, 196, 36, 8, '#8f7a45'); for (let k = 0; k < 5; k++) tun(ctx, -76 + k * 38, -8, 0.085, t, { seed: k, noShadow: true }); }); }
    }); }
  function moss(ctx, t, y, o = {}) { // macro moss: soft domed cushions of tiny leafy tufts, a few spore stalks with capsules
    gfill(ctx, C.m1, C.soil, y + 40);
    const r = H.rng('moss'); const cols = [C.m2, C.m3, C.m4, C.m5];
    for (let st = 0; st < 7; st++) { const x = r.range(-40, 1120), h = r.range(160, 320); line(ctx, [[x, y], [x + Math.sin(t * 0.9 + st) * 10, y - h]], 6, '#8a6a3a'); ell(ctx, x + Math.sin(t * 0.9 + st) * 10, y - h - 14, 11, 24, 0.15, '#a8763e'); }
    [[0, 160, 1.0], [1, 110, 0.85], [2, 60, 0.7]].forEach(([li, dy, sc]) => { for (let c = 0; c < 6; c++) { const cx = -60 + c * 230 + li * 90 + r.range(-40, 40), R = r.range(120, 170) * sc, cy = y + 40 - li * 10;
      ell(ctx, cx, cy, R * 1.25, R * 0.8, 0, cols[li]); ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, R * 1.25, R * 0.8, 0, Math.PI, TAU); ctx.clip();
      for (let k = 0; k < 40; k++) { const a = r.range(Math.PI, TAU), d = r.range(0.2, 1.0), px = cx + Math.cos(a) * R * 1.2 * d, py = cy + Math.sin(a) * R * 0.78 * d; at(ctx, px, py, 1, Math.sin(t * 1.5 + k) * 0.08, () => { for (let q = 0; q < 5; q++) { ctx.save(); ctx.rotate(-Math.PI / 2 + (q - 2) * 0.45); ell(ctx, 0, -11, 4.5, 12, 0, cols[Math.min(3, li + 1)]); ctx.restore(); } }); }
      ctx.restore(); } });
  }
  function puffWipe(ctx, x, y, r, cols) { for (let j = 0; j < 16; j++) { const a = (j / 16) * TAU; circle(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, 70 + (j % 3) * 30, cols[j % 2]); } }
  function thermo(ctx, x, y, s, k, col, label) { // k = fill 0..1
    at(ctx, x, y, s, 0, () => { fillRR(ctx, -46, -420, 92, 470, 46, C.white); circle(ctx, 0, 60, 80, C.white); fillRR(ctx, -24, -400 + 420 * (1 - k), 48, 440 - 420 * (1 - k), 24, col); circle(ctx, 0, 60, 58, col);
      for (let i = 0; i < 8; i++) line(ctx, [[46, -380 + i * 50], [70, -380 + i * 50]], 5, C.ink); if (label) text(ctx, label, 0, -480, 80, C.ink); }); }
  function stamp(ctx, s, x, y, k, col = C.brick, rot = -0.12) { if (k <= 0.01) return; const sz = 120; at(ctx, x, y, H.lerp(1.6, 1, k), rot, () => { ctx.globalAlpha = Math.min(1, k * 1.5); const wd = measure(ctx, s, sz) + 80; rr(ctx, -wd / 2, -95, wd, 190, 26); ctx.lineWidth = 16; ctx.strokeStyle = col; ctx.stroke(); text(ctx, s, 0, 6, sz, col); ctx.globalAlpha = 1; }); }

  // ---------- scenes ----------
  const S = {};
  S.hook = (ctx, t, txt = true, lt = t) => { // frame 0: the finished water bear floating beside the spacecraft, Earth below
    space(ctx, t); earth(ctx, t, 540, 2350, 1050); cam(ctx, lt, 0, CUT.bath, { z0: 1.0, z1: 1.12, cy: 950, punch: txt ? [w(0, 'this'), w(0, 'ten')] : [] });
    capsule(ctx, 190, 330, 0.95, t, { rot: 0.18 });
    const fl = Math.sin(t * 1.3) * 18; bear(ctx, 520, 1240 + fl, 1.3, t, { rot: -0.12 + Math.sin(t * 0.7) * 0.05, walk: 3.2, noShadow: true, lookX: 6, wide: t > w(0, 'this') - 0.1 });
    // drifting ice specks
    const r = H.rng('specks'); for (let i = 0; i < 18; i++) { const x = (r.range(0, 1200) + t * 30) % 1200 - 60, y = r.range(500, 1600); circle(ctx, x, y, r.range(3, 7), 'rgba(223,227,234,0.5)'); }
    scr(ctx, () => { if (txt) { const ko = 1 - ph(lt, 1.45, 1.7); if (ko > 0) { ctx.globalAlpha = ko; pill(ctx, 'NO SPACESUIT', 540, 300, 1, { size: 96, bg: C.ochre }); ctx.globalAlpha = 1; }
      chip(ctx, '10 DAYS', 840, 640, pop(t, w(0, 'ten') - 0.1), { r: 120, fs: 0.42, bg: C.bone }); } });
  };
  S.bath = (ctx, t) => { // the warm bath: tiles, tub, steam, the bear on the rim
    grad(ctx, C.tile, C.tileD); ctx.save(); ctx.globalAlpha = 0.5; for (let x = 0; x < 1200; x += 135) line(ctx, [[x, -200], [x, 2200]], 4, C.white); for (let y = 0; y < 2200; y += 135) line(ctx, [[-200, y], [1300, y]], 4, C.white); ctx.restore();
    cam(ctx, t, CUT.bath, CUT.scope, { z0: 1.0, z1: 1.14, cy: 1150, punch: [w(1, 'kill')] });
    fillRR(ctx, 40, 1080, 1000, 520, 120, C.tubD); fillRR(ctx, 60, 1060, 960, 500, 110, C.tub); fillRR(ctx, 100, 1080, 880, 90, 45, C.waterD); ell(ctx, 540, 1110, 420, 30, 0, C.water);
    for (let i = 0; i < 4; i++) { const u = ((t * 0.4 + i / 4) % 1); ctx.save(); ctx.globalAlpha = (1 - u) * 0.6; const pts = []; for (let k = 0; k <= 12; k++) pts.push([200 + i * 220 + Math.sin(k * 0.7 + t * 2 + i) * 30, 1060 - k * 40 - u * 300]); line(ctx, pts, 26, C.white); ctx.restore(); }
    bear(ctx, 560, 1065, 0.9, t, { walk: 0, sweat: 1, brow: 'worry', wide: true, lookX: -8, mouth: t > w(1, 'kill') - 0.1 ? 'o' : null });
    thermo(ctx, 900, 820, 0.7, EO(t, CUT.bath, w(1, 'bath') + 0.2) * 0.62, C.brick);
    scr(ctx, () => pill(ctx, 'A WARM BATH?!', 540, 330, pop(t, w(1, 'warm') - 0.1), { size: 80, bg: C.bone }));
  };
  S.scope = (ctx, t) => { // microscope view: the bear walking in a drop of water
    grad(ctx, '#2a3247', '#161c2b'); cam(ctx, t, CUT.scope, CUT.ruler, { z0: 1.02, z1: 1.12, cy: 980 });
    ctx.save(); ctx.beginPath(); ctx.arc(540, 980, 520, 0, TAU); ctx.fillStyle = '#d9e3df'; ctx.fill(); ctx.clip();
    const r = H.rng('scope'); for (let i = 0; i < 14; i++) ell(ctx, r.range(80, 1000), r.range(500, 1500), r.range(20, 60), r.range(10, 30), r.range(0, 3), 'rgba(127,158,98,0.35)');
    bear(ctx, 470 + Math.sin(t * 0.8) * 30, 1180, 1.3, t, { walk: 5, lookX: 6, noShadow: true }); ctx.restore();
    ctx.lineWidth = 34; ctx.strokeStyle = '#3a4256'; ctx.beginPath(); ctx.arc(540, 980, 536, 0, TAU); ctx.stroke();
    scr(ctx, () => pill(ctx, 'TARDIGRADE', 540, 330, pop(t, w(2, 'tardigrade') - 0.12), { size: 92, bg: C.ochre }));
  };
  S.ruler = (ctx, t) => { // size: a 1 mm ruler across the frame; the bear is half of it
    grad(ctx, C.paper, C.boneD); cam(ctx, t, CUT.ruler, CUT.moss, { z0: 1.0, z1: 1.08, cy: 1100, punch: [w(2, 'millimetre')] });
    const x0 = 100, x1 = 980; fillRR(ctx, 40, 1180, 1000, 240, 20, '#e8c46a'); fillRR(ctx, 40, 1390, 1000, 30, 10, '#c9a14a');
    for (let i = 0; i <= 20; i++) { const x = H.lerp(x0, x1, i / 20); line(ctx, [[x, 1180], [x, 1180 + (i % 10 === 0 ? 120 : i % 2 === 0 ? 80 : 45)]], 6, C.ink); }
    text(ctx, '0', x0, 1350, 56, C.ink); text(ctx, '0.5', (x0 + x1) / 2, 1350, 56, C.ink); text(ctx, '1 mm', x1 - 30, 1350, 56, C.ink);
    const k = EO(t, w(2, 'half') - 0.1, w(2, 'millimetre')); bear(ctx, x0 + 230, 1172, 0.68, t, { walk: 4, noShadow: true, lookX: 6 });
    ctx.save(); ctx.globalAlpha = k; line(ctx, [[x0, 900], [x0, 860], [(x0 + x1) / 2, 860], [(x0 + x1) / 2, 900]], 10, C.brick); ctx.restore();
    scr(ctx, () => chip(ctx, '0.5 mm', 320, 700, pop(t, w(2, 'half') - 0.1), { r: 130, fs: 0.4, bg: C.brick, col: C.white }));
  };
  S.moss = (ctx, t) => { // moss forest macro, the bear climbing a frond
    grad(ctx, '#b9c7a2', '#e5dcc4'); cam(ctx, t, CUT.moss, CUT.roof, { z0: 1.0, z1: 1.1, cy: 1100 });
    moss(ctx, t, 1320); bear(ctx, 520, 1320, 1.0, t, { walk: 5, rot: -0.08, lookX: 4 });
    scr(ctx, () => pill(ctx, 'LIVES IN MOSS', 540, 330, pop(t, w(3, 'moss') - 0.12), { size: 84, bg: C.bone }));
  };
  S.roof = (ctx, t) => { // a house roof with a mossy gutter; magnifier circle shows a bear
    grad(ctx, C.sky, C.skyB); cam(ctx, t, CUT.roof, CUT.orbit, { z0: 1.0, z1: 1.12, cy: 950, punch: [w(3, 'roof')] });
    fillRR(ctx, 120, 900, 840, 900, 0, C.wall); fillRR(ctx, 830, 900, 130, 900, 0, C.wallD); fillRR(ctx, 330, 1200, 200, 220, 10, '#7d95a8'); fillRR(ctx, 620, 1200, 200, 220, 10, '#7d95a8');
    poly(ctx, [[40, 920], [540, 420], [1040, 920]], C.roof); poly(ctx, [[540, 420], [1040, 920], [900, 920]], C.roofD);
    for (let i = 0; i < 8; i++) line(ctx, [[120 + i * 110, 920 - (i < 5 ? i : 8 - i) * 30], [540, 430]], 3, 'rgba(0,0,0,0.12)');
    fillRR(ctx, 30, 912, 1020, 40, 14, C.gutter); for (let i = 0; i < 14; i++) ell(ctx, 60 + i * 72, 910 + Math.sin(i) * 5, 46, 24, 0, i % 2 ? C.m3 : C.m4);
    const mx = 760, my = 560, R = 190; ctx.save(); ctx.beginPath(); ctx.arc(mx, my, R, 0, TAU); ctx.fillStyle = '#cdd9b5'; ctx.fill(); ctx.clip(); moss(ctx, t, my + 120); bear(ctx, mx - 10, my + 110, 0.55, t, { walk: 5 }); ctx.restore();
    ctx.lineWidth = 22; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.arc(mx, my, R, 0, TAU); ctx.stroke(); line(ctx, [[mx - R * 0.7, my + R * 0.7], [mx - R * 0.7 - 160, my + R * 0.7 + 160]], 36, C.ink); line(ctx, [[mx - R * 0.71, my + R * 0.71], [480, 910]], 5, 'rgba(31,36,51,0.5)');
    scr(ctx, () => pill(ctx, 'MAYBE ON YOUR ROOF', 540, 1640 - 120, pop(t, w(3, 'roof') - 0.12) * 0, { size: 64, bg: C.bone }));
  };
  S.orbit = (ctx, t) => { // 2007: the capsule in orbit, tray of tuns outside
    space(ctx, t, { drift: 10 }); earth(ctx, t, 540, 2150, 900);
    const z = EI(t, CUT.tray - 0.1, CUT.tray + 0.6); cam(ctx, t, CUT.orbit, CUT.cold, { z0: 1.0, z1: 1.04, cy: 900 });
    at(ctx, 540, 900, H.lerp(1, 2.2, z), 0, () => { ctx.translate(-540, -900 + H.lerp(0, 230, z)); capsule(ctx, 560, 950, 1.35, t, { rot: Math.sin(t * 0.3) * 0.05 }); });
    scr(ctx, () => { chip(ctx, '2007', 210, 330, pop(t, w(4, '2007') - 0.1), { r: 110, fs: 0.5, bg: C.ochre }); pill(ctx, 'ON THE OUTSIDE', 640, 330, pop(t, w(4, 'outside') - 0.1), { size: 70, bg: C.bone });
      pill(ctx, 'DRIED WATER BEARS', 540, 470, pop(t, w(4, 'dried') - 0.1) * (1 - ph(t, w(4, 'outside') - 0.2, w(4, 'outside'))), { size: 66, bg: C.bone }); });
  };
  S.cold = (ctx, t) => { // close on the tray: frost (freezing vacuum), then cosmic rays streaking through
    space(ctx, t, { drift: 4 }); earth(ctx, t, 540, 2500, 1100); cam(ctx, t, CUT.cold, CUT.dish, { z0: 1.0, z1: 1.12, cy: 1050, punch: [w(5, 'vacuum'), w(5, 'rays')], shake: (tt) => (tt > CUT.rays ? 2 : 0) });
    { const zz = 1 + 0.55 * EO(t, CUT.rays - 0.05, CUT.rays + 0.25); ctx.translate(540, 1180); ctx.scale(zz, zz); ctx.translate(-540, -1180 - 60 * (zz - 1)); }
    fillRR(ctx, 60, 1060, 960, 240, 30, C.gold); fillRR(ctx, 90, 1090, 900, 180, 20, '#8f7a45');
    for (let k = 0; k < 4; k++) tun(ctx, 210 + k * 220, 1240, 0.42 + 0.02 * Math.sin(t + k), t, { seed: k, noShadow: true });
    const fr = EO(t, w(5, 'freezing') - 0.1, w(5, 'vacuum')); ctx.save(); ctx.globalAlpha = fr * 0.8; const r = H.rng('frost'); for (let i = 0; i < 60; i++) { const x = r.range(90, 990), y = r.range(1060, 1290), L = r.range(10, 30); line(ctx, [[x - L, y], [x + L, y]], 4, C.iceL); line(ctx, [[x, y - L], [x, y + L]], 4, C.iceL); } ctx.restore();
    if (t > CUT.rays) { const rr2 = H.rng('rays' + Math.floor(t * 8)); for (let i = 0; i < 6; i++) { const x0 = rr2.range(-100, 1180), x1 = x0 + rr2.range(-300, 300); ctx.save(); ctx.globalAlpha = 0.85; line(ctx, [[x0, -100], [x1, 1250]], 8, C.ochre); ctx.restore(); circle(ctx, x1, 1250, 14, C.bone); } }
    scr(ctx, () => { pill(ctx, '270 KM UP', 540, 330, 0.9 + 0.1 * pop(t, CUT.cold + 0.05), { size: 80, bg: C.bone }); chip(ctx, 'NO AIR', 820, 560, pop(t, w(5, 'vacuum') - 0.1), { r: 120, fs: 0.38, bg: C.ice });
      pill(ctx, 'COSMIC RAYS', 380, 560, pop(t, w(5, 'cosmic') - 0.1), { size: 64, bg: C.ochre }); });
  };
  S.dish = (ctx, t) => { // back on Earth: water drops on the tuns, most wake up (shaded half); the sunlit row stays still
    grad(ctx, C.lab, C.labD); cam(ctx, t, CUT.dish, CUT.how, { z0: 1.0, z1: 1.1, cy: 1000, punch: [w(6, 'woke')] });
    ell(ctx, 540, 1100, 470, 200, 0, 'rgba(0,0,0,0.12)'); ell(ctx, 540, 1080, 460, 190, 0, '#e7eef0'); ell(ctx, 540, 1080, 420, 160, 0, C.water);
    const k = EO(t, w(6, 'woke') - 0.4, w(6, 'woke') + 0.5);
    const pos = [[330, 1040], [540, 1010], [750, 1040], [420, 1150], [660, 1150]];
    pos.forEach(([x, y], i) => { const sunny = i === 4; bear(ctx, x, y, 0.42, t, { dry: sunny ? 1 : 1 - k, walk: sunny ? 0 : 5 * k, seed: i, noShadow: true, ghost: sunny ? 0.5 : 1 }); });
    const ks = pop(t, w(6, 'sunlight') - 0.15); if (ks > 0) at(ctx, 900, 760, ks, t * 0.4, () => { for (let q = 0; q < 10; q++) { ctx.save(); ctx.rotate(q * TAU / 10); fillRR(ctx, -8, -105, 16, 36, 8, C.ochre); ctx.restore(); } circle(ctx, 0, 0, 58, C.ochre); });
    if (ks > 0) { ctx.save(); ctx.globalAlpha = 0.35 * Math.min(1, ks); poly(ctx, [[860, 800], [940, 800], [710, 1180], [610, 1120]], C.ochre); ctx.restore(); ctx.save(); ctx.globalAlpha = Math.min(1, ks); line(ctx, [[620, 1080], [700, 1170]], 14, C.brick); line(ctx, [[700, 1080], [620, 1170]], 14, C.brick); ctx.restore(); }
    const dr = ph(t, CUT.dish, CUT.dish + 0.8); if (dr < 1) { const y = H.lerp(500, 1000, dr); ctx.beginPath(); ctx.moveTo(540, y - 50); ctx.quadraticCurveTo(580, y + 10, 540, y + 30); ctx.quadraticCurveTo(500, y + 10, 540, y - 50); ctx.fillStyle = C.waterD; ctx.fill(); }
    scr(ctx, () => { if (t < w(6, 'shaded') - 0.1) pill(ctx, 'ADD WATER', 540, 330, pop(t, CUT.dish + 0.1), { size: 80, bg: C.bone }); else pill(ctx, 'SHADED ONES', 540, 330, pop(t, w(6, 'shaded') - 0.1), { size: 80, bg: C.sage, col: C.white }); pill(ctx, 'MOST WOKE UP', 540, 1380, pop(t, w(6, 'woke') - 0.1), { size: 70, bg: C.sage, col: C.white }); });
  };
  S.how = (ctx, t) => { // big question
    grad(ctx, '#33405c', '#1c2436'); cam(ctx, t, CUT.how, CUT.tun, { z0: 1.0, z1: 1.08, cy: 1000 });
    bear(ctx, 500, 1250, 1.3, t, { walk: 0, lookX: 0, lookY: -8, wide: true });
    scr(ctx, () => at(ctx, 820, 640, pop(t, CUT.how + 0.02), Math.sin(t * 3) * 0.1, () => { circle(ctx, 0, 0, 150, C.ochre); text(ctx, '?', 0, 14, 230, C.ink); }));
  };
  S.tun = (ctx, t) => { // the bear pulls its legs in and curls into a barrel: the tun
    grad(ctx, '#d2c7ad', '#efe6d2'); cam(ctx, t, CUT.tun, CUT.glass, { z0: 1.02, z1: 1.14, cy: 1050, punch: [w(7, 'tun')] });
    fillRR(ctx, -100, 1330, 1300, 800, 0, '#c5b58f');
    const d = EI(t, w(7, 'pull') - 0.1, w(7, 'barrel')); bear(ctx, 470, 1330, H.lerp(1.6, 1.85, d), t, { dry: d, walk: 0, brow: d < 0.5 ? null : null });
    // water vapour leaving
    for (let i = 0; i < 6; i++) { const u = ((t * 0.7 + i / 6) % 1); ctx.save(); ctx.globalAlpha = (1 - u) * 0.6 * Math.min(1, d * 2); ell(ctx, 300 + i * 70 + Math.sin(t + i) * 20, 900 - u * 300, 18, 26, 0, C.water); ctx.restore(); }
    scr(ctx, () => { pill(ctx, 'LEGS IN', 300, 330, pop(t, w(7, 'legs') - 0.1) * (1 - ph(t, w(7, 'barrel') - 0.2, w(7, 'barrel'))), { size: 70, bg: C.bone });
      at(ctx, 540, 380, pop(t, w(7, 'tun') - 0.12), 0, () => { longShadow(ctx, (c) => fillRR(ctx, -210, -100, 420, 200, 40, c || C.ochre), 15); text(ctx, 'TUN', 0, 8, 150, C.ink); }); });
  };
  S.glass = (ctx, t) => { // cut-away of the tun: water drops leave, sugar crystals and protein strands fill in, then a glassy sheen
    grad(ctx, '#29344c', '#182033'); cam(ctx, t, CUT.glass, CUT.ice, { z0: 1.0, z1: 1.1, cy: 1000, punch: [w(8, 'glass')] });
    const cx = 540, cy = 1000, Rx = 400, Ry = 330;
    shade(ctx, () => { ctx.beginPath(); ctx.ellipse(cx, cy, Rx + 40, Ry + 40, 0, 0, TAU); }, C.tbDry, C.tbDryD, 18, 18);
    ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, Rx, Ry, 0, 0, TAU); ctx.fillStyle = '#efe1c4'; ctx.fill(); ctx.clip();
    const lv = EO(t, w(8, 'lose') - 0.15, w(8, 'sugars')), sg = EO(t, w(8, 'sugars') - 0.1, w(8, 'set')), gl = EO(t, w(8, 'like') - 0.1, w(8, 'glass') + 0.2);
    const r = H.rng('cells'); for (let i = 0; i < 14; i++) { const x = r.range(cx - Rx, cx + Rx), y = r.range(cy - Ry, cy + Ry); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(134,104,63,0.5)'; ctx.beginPath(); ctx.arc(x, y, 70, 0, TAU); ctx.stroke(); }
    for (let i = 0; i < 26; i++) { const x0 = r.range(cx - Rx + 40, cx + Rx - 40), y0 = r.range(cy - Ry + 40, cy + Ry - 40); const y = y0 - lv * (y0 - (cy - Ry - 200)) * (0.6 + (i % 5) * 0.12); ctx.save(); ctx.globalAlpha = 1 - lv * 0.8; ctx.beginPath(); ctx.moveTo(x0, y - 22); ctx.quadraticCurveTo(x0 + 16, y + 6, x0, y + 14); ctx.quadraticCurveTo(x0 - 16, y + 6, x0, y - 22); ctx.fillStyle = C.waterD; ctx.fill(); ctx.restore(); }
    for (let i = 0; i < 34; i++) { const x = r.range(cx - Rx + 30, cx + Rx - 30), y = r.range(cy - Ry + 30, cy + Ry - 30), k = H.clamp(sg * 1.6 - (i / 34) * 0.6); if (k <= 0) continue; at(ctx, x, y, k, i, () => { ctx.beginPath(); for (let j = 0; j < 6; j++) { const a = j * TAU / 6; ctx.lineTo(Math.cos(a) * 18, Math.sin(a) * 18); } ctx.closePath(); ctx.fillStyle = i % 3 ? C.bone : C.ochre; ctx.fill(); }); }
    for (let i = 0; i < 8; i++) { const k = H.clamp(sg * 1.5 - i / 10); if (k <= 0) continue; const pts = []; const y0 = cy - Ry + 60 + i * 80; for (let j = 0; j <= 20; j++) pts.push([cx - Rx + 20 + j * (2 * Rx - 40) / 20 * k, y0 + Math.sin(j * 0.9 + i) * 18]); line(ctx, pts, 7, 'rgba(127,158,98,0.85)'); }
    if (gl > 0) { ctx.fillStyle = `rgba(200,225,235,${0.35 * gl})`; ctx.fillRect(cx - Rx, cy - Ry, 2 * Rx, 2 * Ry); ctx.save(); ctx.globalAlpha = gl * 0.8; const sx = H.lerp(cx - Rx - 200, cx + Rx + 200, ph(t, w(8, 'glass') - 0.1, w(8, 'glass') + 0.8)); poly(ctx, [[sx - 60, cy - Ry], [sx + 30, cy - Ry], [sx - 120, cy + Ry], [sx - 210, cy + Ry]], 'rgba(255,255,255,0.6)'); ctx.restore(); }
    ctx.restore(); ctx.lineWidth = 10; ctx.strokeStyle = C.tbDryD; ctx.beginPath(); ctx.ellipse(cx, cy, Rx, Ry, 0, 0, TAU); ctx.stroke();
    tun(ctx, 880, 1440, 0.36, t, { noShadow: true }); line(ctx, [[820, 1330], [760, 1280]], 6, 'rgba(241,235,221,0.6)');
    scr(ctx, () => { const lab = t < w(8, 'sugars') - 0.1 ? 'WATER OUT' : t < w(8, 'like') - 0.1 ? 'SUGARS + PROTEINS' : 'LIKE GLASS'; const st = t < w(8, 'sugars') - 0.1 ? CUT.glass + 0.1 : t < w(8, 'like') - 0.1 ? w(8, 'sugars') - 0.1 : w(8, 'like') - 0.1; pill(ctx, lab, 540, 330, 0.8 + 0.2 * pop(t, st, 0.3), { size: 76, bg: lab === 'WATER OUT' ? C.water : lab === 'LIKE GLASS' ? C.ice : C.bone }); });
  };
  S.ice = (ctx, t) => { // Antarctic moss in a freezer block: 1983 -> 2014, two bears wake
    grad(ctx, '#b9ccd6', '#eef3f5'); cam(ctx, t, CUT.ice, CUT.nope, { z0: 1.0, z1: 1.12, cy: 1050, punch: [w(9, 'woke')] });
    gfill(ctx, C.iceL, C.iceD, 1360); const th = EO(t, w(9, 'woke') - 0.3, w(9, 'woke') + 0.5);
    ctx.save(); ctx.globalAlpha = 1 - th * 0.7; shade(ctx, () => { ctx.beginPath(); ctx.roundRect(170, 760, 740, 640, 60); }, C.ice, C.iceD, 20, 20); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.roundRect(190, 780, 700, 600, 50); ctx.clip(); moss(ctx, t * (0.2 + th), 1250); ctx.restore();
    bear(ctx, 400, 1300, 0.6, t, { dry: 1 - th, walk: 4 * th, seed: 1 }); bear(ctx, 680, 1300, 0.6, t, { dry: 1 - th, walk: 4 * th, seed: 2, flip: true });
    if (th < 1) { ctx.save(); ctx.globalAlpha = (1 - th) * 0.55; fillRR(ctx, 170, 760, 740, 640, 60, C.iceL); ctx.restore(); }
    const yr = Math.round(H.lerp(1983, 2014, EI(t, w(9, 'thirty') - 0.2, w(9, 'years') + 0.2)));
    scr(ctx, () => { pill(ctx, 'ANTARCTIC MOSS', 540, 330, pop(t, w(9, 'antarctic') - 0.1), { size: 72, bg: C.bone }); chip(ctx, yr, 860, 600, 0.9 + 0.1 * pop(t, CUT.ice + 0.05), { r: 120, fs: 0.48, bg: C.ice });
      pill(ctx, '30 YEARS FROZEN', 540, 470, pop(t, w(9, 'thirty') - 0.1), { size: 66, bg: C.ochre }); });
  };
  S.nope = (ctx, t) => { // flexing on a podium under "UNKILLABLE?", then the NOPE stamp
    grad(ctx, '#3c4a66', '#222b3e'); cam(ctx, t, CUT.nope, CUT.heat, { z0: 1.0, z1: 1.1, cy: 1100, punch: [w(10, 'nope')] });
    fillRR(ctx, 240, 1300, 600, 360, 20, C.ochre); fillRR(ctx, 240, 1300, 600, 40, 10, '#b88732'); 
    bear(ctx, 540, 1300, 1.05, t, { walk: 0, rot: Math.sin(t * 4) * 0.05, wide: t > w(10, 'nope') - 0.1, brow: t > w(10, 'nope') - 0.1 ? 'worry' : null, lookX: 6 });
    scr(ctx, () => { pill(ctx, 'UNKILLABLE?', 540, 330, pop(t, w(10, 'unkillable') - 0.1), { size: 96, bg: C.bone }); stamp(ctx, 'NOPE', 540, 700, EO(t, w(10, 'nope') - 0.1, w(10, 'nope') + 0.12)); });
  };
  S.heat = (ctx, t) => { // awake bear, the thermometer climbs
    grad(ctx, '#e9cfa8', '#d79b6f'); cam(ctx, t, CUT.heat, CUT.hour, { z0: 1.0, z1: 1.12, cy: 1050, punch: [w(11, 'heat')] });
    for (let i = 0; i < 5; i++) { const u = ((t * 0.5 + i / 5) % 1); ctx.save(); ctx.globalAlpha = (1 - u) * 0.35; const pts = []; for (let k = 0; k <= 12; k++) pts.push([120 + i * 200 + Math.sin(k * 0.8 + t * 3 + i) * 24, 1500 - k * 60 - u * 200]); line(ctx, pts, 14, C.white); ctx.restore(); }
    fillRR(ctx, -100, 1330, 1300, 800, 0, '#c98d62');
    bear(ctx, 420, 1330, 1.2, t, { walk: 2, sweat: EO(t, w(11, 'handle') - 0.2, w(11, 'heat')), brow: 'worry', wide: true, lookX: 6 });
    thermo(ctx, 880, 900, 0.85, H.lerp(0.25, 0.7, EO(t, CUT.heat, w(11, 'heat') + 0.2)), C.brick);
    scr(ctx, () => pill(ctx, 'AWAKE', 540, 330, pop(t, w(11, 'awake') - 0.1), { size: 90, bg: C.bone }));
  };
  S.hour = (ctx, t) => { // 37 C for one hour = your body temperature
    grad(ctx, '#e3c7a0', '#cf9467'); cam(ctx, t, CUT.hour, CUT.half, { z0: 1.0, z1: 1.08, cy: 1000, punch: [w(12, 'thirtyseven'), w(12, 'body')] });
    // clock
    at(ctx, 300, 820, 1, 0, () => { circle(ctx, 6, 10, 200, 'rgba(0,0,0,0.15)'); circle(ctx, 0, 0, 200, C.bone); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.arc(0, 0, 200, 0, TAU); ctx.stroke();
      const sw = EO(t, w(12, 'one') - 0.1, w(12, 'degrees')); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 170, -Math.PI / 2, -Math.PI / 2 + sw * TAU); ctx.closePath(); ctx.fillStyle = 'rgba(178,76,58,0.35)'; ctx.fill();
      line(ctx, [[0, 0], [Math.sin(sw * TAU) * 150, -Math.cos(sw * TAU) * 150]], 14, C.ink); line(ctx, [[0, 0], [0, -100]], 14, C.ink); circle(ctx, 0, 0, 16, C.ink); });
    // body silhouette with 37
    const bk = EO(t, w(12, 'your') - 0.15, w(12, 'body')); at(ctx, 760, 1500, 1, 0, () => { ctx.globalAlpha = 0.35 + 0.65 * bk; circle(ctx, 0, -620, 110, '#7a5a48'); fillRR(ctx, -150, -490, 300, 520, 110, '#7a5a48'); ctx.globalAlpha = 1; });
    bear(ctx, 330, 1460, 0.8, t, { walk: 1.2, sweat: 1, brow: 'worry', wide: true });
    scr(ctx, () => { chip(ctx, '1 HOUR', 300, 520, pop(t, w(12, 'hour') - 0.1), { r: 110, fs: 0.38, bg: C.bone }); at(ctx, 760, 760, pop(t, w(12, 'thirtyseven') - 0.1), 0, () => { longShadow(ctx, (c) => fillRR(ctx, -210, -105, 420, 210, 50, c || C.brick), 15); text(ctx, '37°C', 0, 8, 130, C.white); });
      pill(ctx, '= YOUR BODY', 760, 980, pop(t, w(12, 'body') - 0.1), { size: 62, bg: C.bone }); });
  };
  S.half = (ctx, t) => { // ten awake bears, half go still and fade (non-graphic: they curl up and grey out)
    grad(ctx, '#e2c5a0', '#c98d62'); cam(ctx, t, CUT.half, CUT.vs, { z0: 1.0, z1: 1.08, cy: 1000, punch: [w(12, 'half')] });
    const k = EO(t, w(12, 'half') - 0.1, w(12, 'half') + 0.7);
    for (let i = 0; i < 10; i++) { const col = i % 5, row = Math.floor(i / 5), x = 150 + col * 195, y = 900 + row * 330, gone = i % 2 === 1;
      bear(ctx, x, y, 0.34, t, { seed: i, walk: gone ? 3 * (1 - k) : 3, ghost: gone ? 1 - 0.75 * k : 1, col: gone ? mixC(C.tb, '#9b9488', k) : C.tb, dry: gone ? k * 0.6 : 0, noShadow: true }); }
    scr(ctx, () => { pill(ctx, 'HALF OF THEM', 540, 330, pop(t, w(12, 'half') - 0.1), { size: 88, bg: C.brick, col: C.white }); pill(ctx, 'IN A LAB, 1 HOUR', 540, 1420, 0.9 + 0.1 * pop(t, CUT.half), { size: 56, bg: C.bone }); });
  };
  S.vs = (ctx, t) => { // split: space FINE / warm bath DEADLY
    const sk = EO(t, w(13, 'a') - 0.15, w(13, 'bath'));
    ctx.save(); ctx.beginPath(); ctx.rect(-200, -200, 1480, 1160); ctx.clip(); space(ctx, t); earth(ctx, t, 540, 1500, 700); bear(ctx, 540, 640 + Math.sin(t * 1.4) * 14, 0.75, t, { walk: 3, noShadow: true, lookX: 6 }); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(-200, 960, 1480, 1200); ctx.clip(); grad(ctx, C.tile, C.tileD); ctx.globalAlpha = 0.3 + 0.7 * sk; fillRR(ctx, 120, 1180, 840, 300, 100, C.tub); fillRR(ctx, 150, 1195, 780, 70, 35, C.water);
      for (let i = 0; i < 3; i++) { const u = ((t * 0.4 + i / 3) % 1); ctx.save(); ctx.globalAlpha *= (1 - u) * 0.6; const pts = []; for (let k = 0; k <= 10; k++) pts.push([320 + i * 220 + Math.sin(k * 0.7 + t * 2 + i) * 26, 1180 - k * 20 - u * 120]); line(ctx, pts, 20, C.white); ctx.restore(); }
      bear(ctx, 540, 1190, 0.55, t, { sweat: 1, brow: 'worry', wide: true }); ctx.restore();
    line(ctx, [[-100, 960], [1180, 960]], 14, C.bone);
    scr(ctx, () => { stamp(ctx, 'FINE', 540, 330, EO(t, w(13, 'fine') - 0.1, w(13, 'fine') + 0.12), C.sage, -0.08); stamp(ctx, '50%', 540, 1440, EO(t, w(13, 'half') - 0.1, w(13, 'half') + 0.12), C.brick, 0.06); });
  };
  S.end = (ctx, t) => { // the question: a tun in a jar with a calendar 2026 -> 2056, YES / NO
    grad(ctx, '#2c3a52', '#1b2333'); cam(ctx, t, CUT.end, CUT.loop, { z0: 1.0, z1: 1.1, cy: 1050, punch: [w(14, 'dry'), w(14, '2056')] });
    fillRR(ctx, 270, 760, 540, 700, 80, 'rgba(200,225,235,0.25)'); ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(238,245,247,0.8)'; rr(ctx, 270, 760, 540, 700, 80); ctx.stroke(); fillRR(ctx, 250, 700, 580, 90, 24, C.hullD);
    const d = EI(t, w(14, 'dry') - 0.15, w(14, 'up') + 0.3); bear(ctx, 540, 1400, H.lerp(0.75, 0.9, d), t, { dry: d, walk: 3 * (1 - d) });
    const yr = Math.round(H.lerp(2026, 2056, EI(t, w(14, 'wake') - 0.1, w(14, '2056') + 0.2)));
    scr(ctx, () => { at(ctx, 540, 420, 0.9 + 0.1 * pop(t, CUT.end + 0.05), 0, () => { longShadow(ctx, (c) => fillRR(ctx, -230, -110, 460, 220, 30, c || C.bone), 15); fillRR(ctx, -230, -110, 460, 60, 20, C.brick); text(ctx, 'WAKE UP IN', 0, -80, 40, C.white); text(ctx, String(yr), 0, 30, 120, C.ink); });
      const ky = pop(t, w(14, 'wake') - 0.15), kn = pop(t, w(14, '2056') - 0.1);
      at(ctx, 230, 1180, ky, -0.06, () => { longShadow(ctx, (c) => fillRR(ctx, -140, -70, 280, 140, 30, c || C.sage), 14); text(ctx, 'YES', 0, 4, 80, C.white); });
      at(ctx, 850, 1180, kn, 0.06, () => { longShadow(ctx, (c) => fillRR(ctx, -140, -70, 280, 140, 30, c || C.brick), 14); text(ctx, 'NO', 0, 4, 80, C.white); }); });
  };
  S.loop = (ctx, t) => S.hook(ctx, t, false, t - CUT.loop);

  // ---------- captions ----------
  const NUM = { '2007': '2007', '2056': '2056', thirtyseven: '37', thirty: '30', ten: '10', two: 'TWO' };
  const GROUPS = [[4, 4, 6], [3, 4], [3, 5], [4, 4], [2, 4, 2, 3], [2, 2], [4, 3, 3, 1], [5, 3, 4, 3], [6, 3, 4], [4, 3, 3, 3], [2, 1], [3, 4], [5, 3, 4], [3, 3, 5], [4, 2, 5]];
  const CAPS = (() => { const out = []; P.forEach((p, pi) => { const tx = p.text.split(/\s+/); let j = 0; (GROUPS[pi] || [tx.length]).forEach((n) => { const g = []; for (let k = 0; k < n && j < tx.length; k++, j++) { let lab = tx[j].replace(/[.,:!?]/g, ''); const key = p.words[j][0]; if (key in NUM) lab = NUM[key]; if (lab) g.push([lab, p.words[j][1]]); }
      const nx = j < p.words.length ? p.words[j][1] : p.e + 0.25; if (g.length) out.push({ s: g[0][1], e: nx, grp: g }); }); }); return out; })();
  const CUTS = Object.values(CUT);
  function captions(ctx, t) {
    if (t < 1.72 || t >= CUT.loop) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c || !c.grp.length) return; const last = c.grp[c.grp.length - 1][1];
    if (CUTS.some((x) => x > last + 0.05 && t >= x)) return;
    const size = 88; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 110) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, 1580); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.ochre : C.white; ctx.globalAlpha = on ? 1 : 0.6; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }
  // ---------- transitions ----------
  const ORDER = [['hook', 0], ['bath', CUT.bath, 'whip'], ['scope', CUT.scope, 'puff', 540, 980], ['ruler', CUT.ruler, 'cut'], ['moss', CUT.moss, 'puff', 540, 1200], ['roof', CUT.roof, 'whip'],
    ['orbit', CUT.orbit, 'puff', 540, 900], ['cold', CUT.cold, 'cut'], ['dish', CUT.dish, 'whip'], ['how', CUT.how, 'cut'], ['tun', CUT.tun, 'puff', 470, 1150], ['glass', CUT.glass, 'cut'],
    ['ice', CUT.ice, 'whip'], ['nope', CUT.nope, 'whip'], ['heat', CUT.heat, 'cut'], ['hour', CUT.hour, 'whip'], ['half', CUT.half, 'cut'],
    ['vs', CUT.vs, 'puff', 540, 960], ['end', CUT.end, 'whip'], ['loop', CUT.loop, 'cut']];
  const HALF = { puff: 0.18, whip: 0.13, cut: 0 }; let GRN = null;
  function draw1(ctx, n, t) { ctx.save(); BASE = ctx.getTransform(); S[n](ctx, t); ctx.restore(); }
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + HALF[ORDER[i + 1][2]]) i++;
    const cur = ORDER[i], nx = ORDER[i + 1], draw = (n) => draw1(ctx, n, t);
    if (nx && nx[2] !== 'cut' && t >= nx[1] - HALF[nx[2]]) { const h = HALF[nx[2]], u = EI(t, nx[1] - h, nx[1] + h);
      if (nx[2] === 'whip') { [[cur[0], -u * W], [nx[0], (1 - u) * W]].forEach(([n, x]) => { ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W, HH); ctx.clip(); ctx.translate(x, 0); draw(n); ctx.restore(); }); }
      else { const x = nx[3] || 540, y = nx[4] || 900, r = u * 1450; draw(cur[0]); if (r > 1) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); draw(nx[0]); ctx.restore(); puffWipe(ctx, x, y, r, [C.m4, C.tb]); } }
    } else draw(cur[0]);
    captions(ctx, t); H.vignette(ctx, Wd, Hd, 0.2, '15,20,32');
    if (!GRN || GRN.width !== Wd) { GRN = H.layer(Wd, Hd); const gc = GRN.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 7, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.abs(n) * (n > 0 ? 3 : 1.2); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GRN, 0, 0);
  }
  // ---------- sound: synthesized from the kit, modelled on the real sources (see sound.md) ----------
  function scoreSound(k) {
    const amb = (t, d, f, g, q = 0.7, color = 'pink') => k.noise(t, { dur: d, color, filter: 'bandpass', f, q, gain: g, a: Math.min(0.3, d * 0.2), bus: 'amb' });
    const drip = (t, g = 0.5) => { k.tone(t, { f: [[0, 900], [0.06, 1900]], type: 'sine', dur: 0.12, gain: 0.6 * g, a: 0.002 }); k.noise(t + 0.01, { dur: 0.06, filter: 'bandpass', f: 2500, q: 3, gain: 0.3 * g, a: 0.002, minor: true }); };
    const steps = (t0, t1, rate, g = 0.25) => { for (let tt = t0; tt < t1; tt += rate) k.play('tick', tt, { f: 2600, gain: g, minor: true }); };
    ORDER.slice(1).forEach(([, c, m]) => { if (m === 'whip') k.play('whoosh', c - 0.2, { dur: 0.42, gain: 0.35, top: 1500 }); else if (m === 'puff') k.play('whoosh', c - 0.22, { dur: 0.5, gain: 0.3, top: 800 }); else k.play('swish', c - 0.05, { dur: 0.14, gain: 0.25, minor: true }); });
    // hook: space hum (low air-conditioner-like drone of the spacecraft), a soft creak of the capsule, punch thuds; the loop returns to it
    amb(0, CUT.bath, 180, 0.12, 0.6, 'brown'); k.tone(0, { f: 55, type: 'sine', dur: CUT.bath, gain: 0.05, a: 0.4, bus: 'amb' }); k.play('impact', w(0, 'this') - 0.06, { gain: 0.3 }); k.play('pop', w(0, 'ten') - 0.1, { f: 520, gain: 0.5 });
    amb(CUT.loop, DURATION - CUT.loop, 180, 0.12, 0.6, 'brown');
    // bath: running hot water + steam hiss, a drip, a gulp on 'kill'
    amb(CUT.bath, CUT.scope - CUT.bath, 1400, 0.12); k.noise(CUT.bath + 0.1, { dur: 1.2, filter: 'highpass', f: 4000, gain: 0.05, a: 0.3, bus: 'amb' }); drip(w(1, 'warm'), 0.8); drip(w(1, 'can') - 0.05, 0.6); k.play('pop', w(1, 'kill') - 0.06, { f: 300, gain: 0.5 });
    // microscope: focus knob clicks, water shimmer; ruler: wooden tap
    k.play('click', CUT.scope + 0.15, { f: 1800, gain: 0.8 }); k.play('click', CUT.scope + 0.3, { f: 1700, gain: 0.6 }); k.play('pop', w(2, 'tardigrade') - 0.1, { f: 600, gain: 0.45 }); steps(CUT.scope + 0.2, CUT.ruler, 0.18, 0.15);
    k.play('tock', CUT.ruler + 0.05, { f: 600, gain: 1.4 }); k.play('pop', w(2, 'half') - 0.1, { f: 520, gain: 0.5 }); steps(CUT.ruler + 0.2, CUT.moss, 0.2, 0.15);
    // moss: leaf rustle; roof: birds, a magnifier "tink"
    amb(CUT.moss, CUT.roof - CUT.moss, 2400, 0.12); for (let i = 0; i < 4; i++) k.noise(CUT.moss + 0.2 + i * 0.25, { dur: 0.18, color: 'pink', filter: 'bandpass', f: 3000, q: 1, gain: 0.18, a: 0.02, minor: true });
    for (let i = 0; i < 3; i++) k.tone(CUT.roof + 0.15 + i * 0.3, { f: [[0, 2800 + i * 200], [0.08, 3900], [0.16, 3000]], type: 'sine', dur: 0.18, gain: 0.05, a: 0.01, minor: true, bus: 'amb' }); k.play('ding', w(3, 'roof') - 0.05, { f: 'E6', gain: 0.18 });
    // orbit: spacecraft hum; zoom whoosh to the tray; chip pops
    k.tone(CUT.orbit, { f: 73, type: 'sawtooth', dur: CUT.dish - CUT.orbit, gain: 0.02, a: 0.4, filter: 'lowpass', f2: 300, bus: 'amb' }); k.play('pop', w(4, '2007') - 0.1, { f: 560, gain: 0.5 }); k.play('whoosh', CUT.tray - 0.05, { dur: 0.6, gain: 0.3, top: 900 });
    // cold: frost crackle (tiny ticks), cosmic ray zaps on each new streak burst
    for (let i = 0; i < 9; i++) k.play('tick', w(5, 'freezing') + i * 0.07, { f: 5000 + i * 200, gain: 0.35, minor: true }); k.play('thud', w(5, 'vacuum') - 0.05, { f: 70, gain: 0.5 });
    for (let tt = CUT.rays; tt < CUT.dish - 0.1; tt += 0.25) k.noise(tt, { dur: 0.16, filter: 'bandpass', f: [[0, 4000], [0.16, 900]], q: 1.2, gain: 1.4, a: 0.003 });
    // dish: a water drop plink, then little pitter-patter steps as they wake
    drip(CUT.dish + 0.75, 1.2); k.play('success', w(6, 'woke') + 0.05, { gain: 0.12 }); steps(w(6, 'woke'), CUT.how, 0.12, 0.2);
    k.play('riser', CUT.how - 0.5, { dur: 0.5, gain: 0.12 }); k.play('pop', CUT.how + 0.02, { f: 440, gain: 0.7 });
    // tun: soft squeezing creak as it curls, a dry crinkle, a thump on 'tun'
    k.noise(w(7, 'pull') - 0.05, { dur: 1.2, color: 'pink', filter: 'bandpass', f: [[0, 600], [1.2, 1500]], q: 3, gain: 0.12, a: 0.05 }); for (let i = 0; i < 6; i++) k.noise(w(7, 'dry') - 0.1 + i * 0.07, { dur: 0.06, filter: 'bandpass', f: 3200, q: 0.8, gain: 0.5, a: 0.002, minor: true }); k.play('stamp', w(7, 'tun') - 0.1, { gain: 0.8 });
    // glass: water drops leaving (rising plinks), crystals ticking in, a glass clink
    for (let i = 0; i < 5; i++) drip(w(8, 'water') + i * 0.12, 0.5); for (let i = 0; i < 8; i++) k.play('tick', w(8, 'sugars') + i * 0.11, { f: 3500 + i * 150, gain: 0.3, minor: true }); k.play('ding', w(8, 'glass') - 0.05, { f: 'A6', gain: 0.7 }); k.play('ding', w(8, 'glass') + 0.03, { f: 'E7', gain: 0.15 });
    // ice: wind, ice creak and crack as it thaws; year counter ticks
    amb(CUT.ice, CUT.nope - CUT.ice, 500, 0.12); k.noise(w(9, 'woke') - 0.25, { dur: 0.35, filter: 'bandpass', f: [[0, 2200], [0.35, 700]], q: 4, gain: 0.5, a: 0.005 }); k.play('thud', w(9, 'woke') - 0.2, { f: 130, gain: 0.5 }); for (let i = 0; i < 8; i++) k.play('tick', w(9, 'thirty') - 0.2 + i * 0.1, { gain: 0.25, minor: true });
    // nope: drumroll-ish taps then the stamp in a beat of silence
    for (let i = 0; i < 6; i++) k.play('tock', w(10, 'unkillable') + i * 0.12, { f: 400, gain: 0.3, minor: true }); k.play('stamp', w(10, 'nope') - 0.08, { gain: 1.2 }); k.play('thud', w(10, 'nope') - 0.08, { f: 90, gain: 0.7 });
    // heat: hot shimmer, thermometer rising tone; clock ticks; half: soft falling tones
    amb(CUT.heat, CUT.vs - CUT.heat, 900, 0.08); k.tone(CUT.heat + 0.1, { f: [[0, 300], [1.6, 700]], type: 'triangle', dur: 1.7, gain: 0.05, a: 0.1 });
    for (let tt = CUT.hour + 0.1; tt < CUT.half; tt += 0.5) k.play('tock', tt, { f: 1100, gain: 0.5, minor: true }); k.play('pop', w(12, 'thirtyseven') - 0.1, { f: 480, gain: 0.6 }); k.play('pop', w(12, 'body') - 0.1, { f: 620, gain: 0.4 });
    for (let i = 0; i < 5; i++) k.tone(w(12, 'half') + i * 0.12, { f: [[0, 600 - i * 60], [0.2, 420 - i * 50]], type: 'sine', dur: 0.22, gain: 0.08, a: 0.01 });
    // vs: stamps
    k.play('stamp', w(13, 'fine') - 0.08, { gain: 1.0 }); k.play('stamp', w(13, 'half') - 0.08, { gain: 1.2 }); k.play('thud', w(13, 'half') - 0.08, { f: 80, gain: 0.6 });
    // end: jar lid clink, crinkle as it dries, year ticks, two sign pops
    k.play('tock', CUT.end + 0.1, { f: 900, gain: 1.0 }); for (let i = 0; i < 5; i++) k.noise(w(14, 'dry') + i * 0.07, { dur: 0.06, filter: 'bandpass', f: 3200, q: 0.8, gain: 0.45, a: 0.002, minor: true });
    for (let i = 0; i < 8; i++) k.play('tick', w(14, 'wake') + i * 0.09, { gain: 0.25, minor: true }); k.play('pop', w(14, 'wake') - 0.15, { f: 520, gain: 1.2 }); k.play('pop', w(14, '2056') - 0.1, { f: 700, gain: 1.2 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.CUTS_ = CUT;
})();
