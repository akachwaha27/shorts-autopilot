// ===== Flat-Vector Science (Chesapeake shallows palette: sea-glass teal water, sand gold, eelgrass greens, an olive-blue blue crab
// with blue legs and red claw tips; the soft new crab in pale blue-grey; the empty old shell in bleached straw; a bronze red drum as the
// one danger; flat shapes with one hard shade crescent; no neon, no glow), 1080x1920:
// "How does a crab climb out of its own shell?" NOAA Fisheries (Alaska shellfish growth research): the crab absorbs seawater and swells,
// the shell splits at a seam around the body, the carapace opens like a lid, it backs out and pulls out legs, eyestalks, antennae, mouthparts
// and gills, leaving the old shell, esophagus, stomach lining and the last half inch of intestine; very soft at first, hardens within a few
// days. Mykles lab (Colorado State): claw muscle atrophies by as much as 78% of its mass before molting (land crab, lobster) so the claw can
// be withdrawn. Chesapeake Bay Program: a newly shed blue crab is about a third bigger. A-Z Animals: legs and gill linings pulled through
// narrow openings; calcium reabsorbed from the old shell.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%:-=×,–°+/')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":2.98,"text":"Your skeleton grows with you. A crab's doesn't.","words":[["your",0.25],["skeleton",0.55],["grows",1.16],["with",1.54],["you",1.84],["a",2.07],["crabs",2.15],["doesnt",2.52]]},{"s":3.1,"e":5.76,"text":"So it climbs out of it. Stomach lining and all.","words":[["so",3.1],["it",3.25],["climbs",3.4],["out",3.84],["of",4.06],["it",4.21],["stomach",4.36],["lining",4.88],["and",5.32],["all",5.54]]},{"s":5.91,"e":9.02,"text":"For weeks, it grows a soft new shell under the old one.","words":[["for",5.91],["weeks",6.14],["it",6.51],["grows",6.65],["a",7.02],["soft",7.1],["new",7.39],["shell",7.61],["under",7.98],["the",8.35],["old",8.57],["one",8.8]]},{"s":9.1,"e":11.3,"text":"Then it gulps seawater, and swells.","words":[["then",9.1],["it",9.42],["gulps",9.57],["seawater",9.97],["and",10.6],["swells",10.83]]},{"s":11.69,"e":15.76,"text":"Crack! The old shell splits along a seam, and the top lifts like a lid.","words":[["crack",11.69],["the",12.07],["old",12.29],["shell",12.52],["splits",12.9],["along",13.35],["a",13.72],["seam",13.8],["and",14.1],["the",14.33],["top",14.55],["lifts",14.78],["like",15.15],["a",15.45],["lid",15.53]]},{"s":16.34,"e":17.91,"text":"Now the hard part.","words":[["now",16.34],["the",16.68],["hard",17.02],["part",17.46]]},{"s":18.18,"e":22.31,"text":"Every leg, every gill, even both eyestalks, has to slide out.","words":[["every",18.18],["leg",18.62],["every",18.88],["gill",19.32],["even",19.67],["both",20.02],["eyestalks",20.37],["has",21.16],["to",21.43],["slide",21.6],["out",22.04]]},{"s":22.39,"e":25.75,"text":"But that giant claw is too fat for the narrow joints.","words":[["but",22.39],["that",22.63],["giant",22.95],["claw",23.35],["is",23.67],["too",23.83],["fat",24.07],["for",24.31],["the",24.55],["narrow",24.79],["joints",25.27]]},{"s":26.68,"e":27.99,"text":"So the crab shrinks it.","words":[["so",26.68],["the",26.83],["crab",27.04],["shrinks",27.34],["it",27.84]]},{"s":28.62,"e":33.65,"text":"In land crabs, up to seventy-eight percent of the claw muscle breaks down first.","words":[["in",28.62],["land",28.77],["crabs",29.09],["up",29.48],["to",29.64],["seventyeight",29.8],["percent",30.74],["of",31.29],["the",31.45],["claw",31.68],["muscle",32.0],["breaks",32.47],["down",32.94],["first",33.26]]},{"s":33.76,"e":37.35,"text":"Then out it slips, leaving even its old stomach lining behind.","words":[["then",33.76],["out",34.05],["it",34.26],["slips",34.41],["leaving",34.77],["even",35.27],["its",35.55],["old",35.77],["stomach",35.98],["lining",36.49],["behind",36.92]]},{"s":37.46,"e":40.17,"text":"Now it's soft. Any hungry fish could eat it.","words":[["now",37.46],["its",37.71],["soft",37.95],["any",38.28],["hungry",38.53],["fish",39.02],["could",39.35],["eat",39.76],["it",40.01]]},{"s":40.27,"e":43.47,"text":"So it hides, and a blue crab swells about a third bigger.","words":[["so",40.27],["it",40.42],["hides",40.56],["and",40.93],["a",41.15],["blue",41.22],["crab",41.51],["swells",41.8],["about",42.23],["a",42.6],["third",42.67],["bigger",43.03]]},{"s":43.62,"e":45.9,"text":"Within a few days, it's armored again.","words":[["within",43.62],["a",44.09],["few",44.17],["days",44.4],["its",44.72],["armored",44.95],["again",45.5]]},{"s":46.22,"e":49.86,"text":"Would you climb out of your skeleton to grow? Yes, or no way?","words":[["would",46.22],["you",46.61],["climb",46.85],["out",47.25],["of",47.48],["your",47.64],["skeleton",47.96],["to",48.59],["grow",48.75],["yes",49.07],["or",49.3],["no",49.46],["way",49.62]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 0.65).toFixed(2);
  const CUT = {
    climb: P[1].s - 0.12, weeks: P[2].s - 0.12, gulp: P[3].s - 0.1, crack: P[4].s - 0.18, hard: P[5].s - 0.2, slide: P[6].s - 0.12, stuck: P[7].s - 0.1,
    shrink: P[8].s - 0.25, m78: P[9].s - 0.15, out: P[10].s - 0.1, soft: P[11].s - 0.1, hides: P[12].s - 0.1, armor: P[13].s - 0.12, end: P[14].s - 0.15, loop: DURATION - 0.55,
  };
  const C = {
    ink: '#22303a', white: '#ffffff', cream: '#f7efdc', creamD: '#e6d8bb', straw: '#f2c95c', coral: '#e2735a', brick: '#c2483a', teal: '#2f7f86', tealD: '#1f5f66',
    sea0: '#9fd3cc', sea1: '#3f8f93', seaD0: '#3c6f78', seaD1: '#1c3d48', sand: '#e6d29e', sandD: '#cdb57c', sandL: '#f1e2b8', pebble: '#b9a67a', grass: '#5f9a5a', grassD: '#467a43', grassL: '#86b879',
    gutIn: '#f6dccf', stom: '#e59a87', stomD: '#c4705f', lining: '#fff0e6', muscle: '#efb2a2', muscleD: '#d48a78', gill: '#f0a99a',
    fish: '#c98a4a', fishD: '#a86a34', fishB: '#f2d6a6', bone: '#fbf6ea', sage: '#7f9e62', blue: '#4f86b8',
  };
  const CR = { sh: '#6f8f86', shD: '#526e66', shL: '#8eab9e', limb: '#4f86b8', limbD: '#386692', limbL: '#7aa8d2', tip: '#d0503c', tipD: '#a83a2a', joint: '#f1e6cc' };
  const SOFTP = { sh: '#c3d7dc', shD: '#9fbcc4', shL: '#dde9ec', limb: '#b3cfe0', limbD: '#90b2c8', limbL: '#d3e4ef', tip: '#eab0a3', tipD: '#d08a7c', joint: '#f6efe0' };
  const GHOSTP = { sh: '#8ea39a', shD: '#6f857c', shL: '#aabdb2', limb: '#86a7c4', limbD: '#6a8aa8', limbL: '#a6c1d8', tip: '#d78a7a', tipD: '#b8705f', joint: '#efe9d6' }; // the old shell: the hook crab's colours, a little bleached
  const pal = (a, b, u) => { if (u <= 0) return a; if (u >= 1) return b; const o = {}; for (const k in a) o[k] = `rgb(${H.mix(a[k], b[k], u).map(Math.round).join(',')})`; return o; };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, d = 0.28) => (t <= a ? 0 : H.ease.back(ph(t, a, a + d)));
  const rr = (ctx, x, y, a, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, a, h, r); };
  const fillRR = (ctx, x, y, a, h, r, col) => { rr(ctx, x, y, a, h, r); ctx.fillStyle = col; ctx.fill(); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const ell = (ctx, x, y, rx, ry, rot, col) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const poly = (ctx, pts, col) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const line = (ctx, pts, lw, col, cap = 'round') => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.stroke(); };
  const curve = (ctx, pts, lw, col) => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my); } const l = pts[pts.length - 1]; ctx.lineTo(l[0], l[1]); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); };
  const at = (ctx, x, y, s, r, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r || 0); if (Array.isArray(s)) ctx.scale(s[0], s[1]); else ctx.scale(s, s); fn(); ctx.restore(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(42,34,48,0.14)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, wt = 700) => `${wt} ${size}px "Fredoka"`;
  const text = (ctx, s, x, y, size, col, align = 'center') => { ctx.save(); ctx.font = font(size); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size) => { ctx.save(); ctx.font = font(size); const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const pill = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; let size = o.size || 64; while (measure(ctx, s, size) + size * 1.2 > W - 80) size -= 2; const wd = measure(ctx, s, size) + size * 1.2, h = size * 1.6;
    x = H.clamp(x, wd / 2 + 40, W - wd / 2 - 40);
    at(ctx, x, y, k, o.rot || 0, () => { longShadow(ctx, (c) => fillRR(ctx, -wd / 2, -h / 2, wd, h, h / 2, c || o.bg || C.cream), 15); text(ctx, s, 0, 4, size, o.col || C.ink); }); };
  const chip = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; const r = o.r || 60; at(ctx, x, y, k, o.rot || 0, () => { circle(ctx, 6, 10, r, 'rgba(42,34,48,0.28)'); circle(ctx, 0, 0, r, o.bg || C.straw); text(ctx, String(s), 0, 4, r * (o.fs || 1.0), o.col || C.ink); }); };
  const cam = (ctx, t, a, b, o = {}) => { const u = EI(t, a, b); let z = H.lerp(o.z0 ?? 1.02, o.z1 ?? 1.1, u); (o.punch || []).forEach((p) => { z *= 1 + (o.pk || 0.05) * EO(t, p - 0.04, p + 0.14) * (1 - 0.7 * ph(t, p + 0.3, p + 1)); });
    const sh = o.shake ? o.shake(t) : 0; const cx = o.cx ?? 540, cy0 = o.cy ?? 900, cy = H.clamp(cy0, 960 / z - 60, HH - 960 / z + 60);
    ctx.translate(cx + H.lerp(0, o.dx || 0, u) + Math.sin(t * 1.3) * 9 + sh * Math.sin(t * 61), cy + H.lerp(0, o.dy || 0, u) + Math.cos(t * 1.1) * 8 + sh * Math.cos(t * 53)); ctx.rotate(Math.sin(t * 0.8) * 0.007 + (o.tilt || 0)); ctx.scale(z, z); ctx.translate(-cx, -cy); };
  const grad = (ctx, c0, c1, y0 = 0, y1 = HH) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, HH + 1400); };
  const gfill = (ctx, c0, c1, y0, y1 = HH + 700) => { const g = ctx.createLinearGradient(0, y0, 0, Math.min(y1, HH)); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-700, y0, W + 1400, y1 - y0); };
  let BASE = null; const scr = (ctx, fn) => { ctx.save(); ctx.setTransform(BASE); fn(); ctx.restore(); };
  function shade(ctx, pathFn, col, dark, dx = -14, dy = -14) { ctx.save(); pathFn(); ctx.fillStyle = dark; ctx.fill(); ctx.clip(); ctx.translate(-dx, -dy); pathFn(true); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
  const along = (pts, u) => { const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
    let d = H.clamp(u) * tot; for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) { const k = L[i] ? d / L[i] : 0; return [H.lerp(pts[i][0], pts[i + 1][0], k), H.lerp(pts[i][1], pts[i + 1][1], k)]; } d -= L[i]; } return pts[pts.length - 1]; };
  const mixC = (a, b, u) => { const m = H.mix(a, b, u); return `rgb(${m.map(Math.round).join(',')})`; };
  // tapered ribbon along a polyline (grass blades, tails, worms)
  function ribbon(ctx, pts, w0, w1, col) { const L = [], R = []; for (let i = 0; i < pts.length; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const d = Math.hypot(nx, ny) || 1; nx /= d; ny /= d; const ww = H.lerp(w0, w1, i / (pts.length - 1)) / 2; L.push([pts[i][0] + nx * ww, pts[i][1] + ny * ww]); R.push([pts[i][0] - nx * ww, pts[i][1] - ny * ww]); }
    poly(ctx, L.concat(R.reverse()), col); }
  function blade(ctx, x, y, len, ang, bend, wd, col, t, ph0 = 0) { const pts = []; for (let i = 0; i <= 8; i++) { const u = i / 8, a = ang + bend * u * u + Math.sin(t * 1.8 + ph0) * 0.06 * u; pts.push([x + Math.sin(a) * len * u, y - Math.cos(a) * len * u]); } ribbon(ctx, pts, wd, 1, col); }

  // ---------- small props ----------
  function bubbles(ctx, t, seed, n, x0, x1, y0, y1, sp = 120) { const r = H.rng('bub' + seed); for (let i = 0; i < n; i++) { const x = r.range(x0, x1), ph0 = r.range(0, 1), rad = r.range(6, 18), span = y1 - y0; const y = y1 - (((t * sp) / span + ph0) % 1) * span;
    ctx.beginPath(); ctx.arc(x + Math.sin(t * 2 + i) * 8, y, rad, 0, TAU); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.stroke(); circle(ctx, x + Math.sin(t * 2 + i) * 8 - rad * 0.35, y - rad * 0.35, rad * 0.25, 'rgba(255,255,255,0.7)'); } }
  function sea(ctx, t, o = {}) { const fy = o.fy ?? 1420, dk = o.dark || 0;
    grad(ctx, mixC(C.sea0, C.seaD0, dk), mixC(C.sea1, C.seaD1, dk), -200, fy);
    ctx.save(); ctx.globalAlpha = 0.09 * (1 - dk * 0.7); for (let k = 0; k < 5; k++) { const x = 80 + k * 240 + Math.sin(t * 0.4 + k) * 30; poly(ctx, [[x, -200], [x + 120, -200], [x - 160, fy], [x - 340, fy]], '#ffffff'); } ctx.restore();
    // far rocks + eelgrass silhouettes
    const r = H.rng('rock' + (o.seed || 0)); for (let i = 0; i < 6; i++) ell(ctx, r.range(-100, 1180), fy + 10, r.range(140, 260), r.range(60, 120), 0, mixC('#5f8f8a', '#2d4b55', dk));
    gfill(ctx, mixC(C.sand, '#8f8466', dk), mixC(C.sandD, '#6f6650', dk), fy);
    const r2 = H.rng('peb' + (o.seed || 0)); for (let i = 0; i < 22; i++) ell(ctx, r2.range(-50, 1130), r2.range(fy + 40, 2000), r2.range(10, 26), r2.range(6, 14), r2.range(0, 3), mixC(i % 3 ? C.sandL : C.pebble, '#8a7f62', dk));
    if (o.grass !== false) { const r3 = H.rng('eel' + (o.seed || 0)); for (let i = 0; i < (o.nGrass || 14); i++) { const x = r3.range(-40, 1120); if (o.clear && Math.abs(x - 540) < o.clear) continue; blade(ctx, x, fy + r3.range(10, 60), r3.range(280, 520), r3.range(-0.15, 0.15), r3.range(-0.3, 0.3), 26, mixC([C.grass, C.grassD, C.grassL][i % 3], '#2f4a3a', dk), t, i); } }
    bubbles(ctx, t, o.seed || 0, 7, 40, 1040, 200, fy, 90); }
  function skeletonIcon(ctx, x, y, s, col = C.bone) { at(ctx, x, y, s, 0, () => { circle(ctx, 0, -120, 34, col); circle(ctx, -12, -124, 8, C.teal); circle(ctx, 12, -124, 8, C.teal);
    line(ctx, [[0, -84], [0, 30]], 12, col); for (let k = 0; k < 4; k++) line(ctx, [[-38 + k * 3, -64 + k * 20], [38 - k * 3, -64 + k * 20]], 9, col);
    line(ctx, [[-50, -70], [-78, 0], [-86, 50]], 10, col); line(ctx, [[50, -70], [78, 0], [86, 50]], 10, col); line(ctx, [[-20, 30], [-34, 100], [-40, 160]], 11, col); line(ctx, [[20, 30], [34, 100], [40, 160]], 11, col); }); }
  function arrow(ctx, x0, y0, x1, y1, k, col = C.coral, lw = 16) { if (k <= 0.01) return; const xe = H.lerp(x0, x1, k), ye = H.lerp(y0, y1, k), a = Math.atan2(ye - y0, xe - x0); line(ctx, [[x0, y0], [xe, ye]], lw, col); poly(ctx, [[xe + Math.cos(a) * 30, ye + Math.sin(a) * 30], [xe + Math.cos(a + 2.3) * 34, ye + Math.sin(a + 2.3) * 34], [xe + Math.cos(a - 2.3) * 34, ye + Math.sin(a - 2.3) * 34]], col); }
  function stamp(ctx, s, x, y, k, col = C.brick, rot = -0.12, sz = 110) { if (k <= 0.01) return; at(ctx, x, y, H.lerp(1.6, 1, k), rot, () => { ctx.globalAlpha = Math.min(1, k * 1.5); let z = sz; while (measure(ctx, s, z) + 80 > W - 100) z -= 4; const wd = measure(ctx, s, z) + 80; rr(ctx, -wd / 2, -z * 0.8, wd, z * 1.6, 26); ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.fill(); ctx.lineWidth = 14; ctx.strokeStyle = col; ctx.stroke(); text(ctx, s, 0, 6, z, col); ctx.globalAlpha = 1; }); }
  function sandWipe(ctx, x, y, r) { for (let j = 0; j < 18; j++) { const a = (j / 18) * TAU; circle(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, 60 + (j % 3) * 28, j % 2 ? C.sandL : '#ffffff'); } }

  // ---------- the crab, top view, facing up (origin = carapace centre; ~700 px across the claws at s=1) ----------
  // o: p (palette), lid 0..1 (old carapace lifts, soft one under it), crack 0..1 (rear seam split), swell, xray 0..1 (stomach window), lining (lining glow 0..1)
  //    claws 'up'|'rest', open, mood 'wide'|'calm', ghost (empty old shell: hollow eye cups), gills 0..1 (plumes peeking out), seed, noShadow, wob (jelly wobble)
  const CARP = (() => { const pts = [[-330, -38], [-252, -64]]; for (let k = 0; k <= 16; k++) { const x = -200 + k * 25; pts.push([x, -70 - 78 * (1 - (x / 200) ** 2) + (k % 2 ? 0 : 13)]); } pts.push([252, -64], [330, -38]);
    for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI; pts.push([272 * Math.cos(a), 152 * Math.sin(a)]); } return pts; })();
  const carPath = (ctx, sc = 1, dy = 0) => { ctx.beginPath(); CARP.forEach((p, i) => (i ? ctx.lineTo(p[0] * sc, p[1] * sc + dy) : ctx.moveTo(p[0] * sc, p[1] * sc + dy))); ctx.closePath(); };
  function seg(ctx, a, b, w0, w1, p) { ribbon(ctx, [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b], w0 + 6, w1 + 6, p.limbD); ribbon(ctx, [[a[0] - 2, a[1] - 3], [(a[0] + b[0]) / 2 - 2, (a[1] + b[1]) / 2 - 3], [b[0] - 2, b[1] - 3]], w0, w1, p.limb); }
  function legs(ctx, t, p, o) { const wl = o.walk ?? 1;
    [-1, 1].forEach((sd) => { for (let i = 0; i < 3; i++) { const th1 = -0.3 + i * 0.36 + Math.sin(t * 5 + i * 1.4 + sd) * 0.07 * wl, th2 = th1 + 0.95 + Math.sin(t * 5 + i * 1.4 + sd + 1) * 0.06 * wl;
        const b = [sd * (165 + i * 6), -12 + i * 42], k = [b[0] + sd * Math.cos(th1) * 175, b[1] + Math.sin(th1) * 175], tp = [k[0] + sd * Math.cos(th2) * 160, k[1] + Math.sin(th2) * 160];
        seg(ctx, b, k, 40, 34, p); seg(ctx, k, tp, 32, 4, p); circle(ctx, k[0], k[1], 13, p.joint); }
      const th = 0.85 + Math.sin(t * 4 + sd) * 0.12, b = [sd * 120, 108], e = [b[0] + sd * Math.cos(th) * 120, b[1] + Math.sin(th) * 120]; seg(ctx, b, e, 34, 28, p);
      at(ctx, e[0] + sd * 30, e[1] + 46, 1, sd * (0.6 + Math.sin(t * 4 + sd) * 0.25), () => { ell(ctx, 3, 4, 40, 64, 0, p.limbD); ell(ctx, 0, 0, 36, 60, 0, p.limb); line(ctx, [[0, -40], [0, 44]], 4, p.limbD); }); }); }
  function clawArm(ctx, t, p, o, sd) { const up = o.claws === 'rest' ? 0 : 1, wv = Math.sin(t * 2.3 + sd * 0.8 + (o.seed || 0)) * 10;
    const b = [sd * 150, -70], e = [sd * (305 - up * 10), -150 + up * 0 + wv * 0.3], wr = [sd * (300 - up * 30), H.lerp(-210, -275, up) + wv]; seg(ctx, b, e, 50, 46, p); seg(ctx, e, wr, 46, 40, p); circle(ctx, e[0], e[1], 15, p.joint); return wr; }
  function clawHand(ctx, t, p, o, sd, wr) { const up = o.claws === 'rest' ? 0 : 1, rot = sd * H.lerp(1.2, 0.42, up) + Math.sin(t * 2.3 + sd) * 0.05, op = (o.open ?? 0.25) + Math.max(0, Math.sin(t * 3.1 + sd * 2 + (o.seed || 0))) * 0.15;
    at(ctx, wr[0], wr[1], 1, rot, () => { // hand points along -y
      const fing = (a, len, wd, flip) => at(ctx, 0, -160, 1, a, () => { const pts = []; for (let i = 0; i <= 6; i++) { const u = i / 6; pts.push([flip * Math.sin(u * 1.6) * 16, -u * len]); } ribbon(ctx, pts, wd + 6, 6, p.limbD); ribbon(ctx, pts.slice(3), wd * 0.62, 4, p.tip); });
      fing(-sd * op, 120, 40, -sd); fing(sd * 0.08, 132, 44, sd);
      shade(ctx, () => { ctx.beginPath(); ctx.ellipse(0, -80, 66, 104, 0, 0, TAU); }, p.limb, p.limbD, sd * 12, 12);
      ell(ctx, sd * -18, -100, 16, 50, 0, p.limbL); circle(ctx, 0, 14, 16, p.joint); }); }
  function crab(ctx, x, y, s, t, o = {}) { const p = o.p || CR, sw = o.swell || 1, br = Math.sin(t * 2.2 + (o.seed || 0)) * 0.01, wb = o.wob ? Math.sin(t * 17) * 0.05 * o.wob : 0;
    at(ctx, x, y, [s * sw * (1 + br + wb), s * sw * (1 - br - wb)], o.rot || 0, () => {
      if (!o.noShadow) { ctx.save(); ctx.globalAlpha = 0.16; ell(ctx, 30, 60, 380, 230, 0, '#16323a'); ctx.restore(); }
      legs(ctx, t, p, o); const wrs = [-1, 1].map((sd) => clawArm(ctx, t, p, o, sd));
      if (o.gills > 0.01) [-1, 1].forEach((sd) => { for (let k = 0; k < 4; k++) at(ctx, sd * (230 + 40 * o.gills), -20 + k * 34, o.gills, sd * 0.4, () => { ell(ctx, 0, 0, 46, 14, 0, C.gill); for (let j = -2; j <= 2; j++) line(ctx, [[j * 16, -12], [j * 16 + sd * 6, 12]], 3, C.stomD); }); });
      const L = o.lid || 0;
      if (L > 0.01) { shade(ctx, () => carPath(ctx, 1.0, 6), SOFTP.sh, SOFTP.shD, 14, 16); ell(ctx, 0, 100, 150, 34, 0, SOFTP.shL); }
      const top = () => {
        shade(ctx, () => carPath(ctx), p.sh, p.shD, 16, 18);
        ctx.save(); carPath(ctx); ctx.clip(); ctx.globalAlpha = 0.55;
        ell(ctx, 0, -30, 210, 70, 0, p.shL); ctx.globalAlpha = 0.35; line(ctx, [[-110, -10], [-40, 30], [40, 30], [110, -10]], 8, p.shD); line(ctx, [[0, 30], [0, 120]], 7, p.shD);
        const r = H.rng('mot' + (o.seed || 0)); for (let i = 0; i < 14; i++) circle(ctx, r.range(-220, 220), r.range(-100, 120), r.range(5, 12), p.shL); ctx.restore();
        if (o.crack > 0.01) { const n = Math.ceil(20 * o.crack); ctx.save(); ctx.beginPath(); for (let i = 0; i <= n; i++) { const a = Math.PI * (0.1 + 0.8 * (i / 20)), j = i % 2 ? 4 : -4; const xx = 238 * Math.cos(a), yy = 126 * Math.sin(a) + j; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
          ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round'; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = SOFTP.shL; ctx.stroke(); ctx.restore(); }
        if (o.xray > 0.01) { ctx.save(); ctx.globalAlpha = o.xray; ctx.beginPath(); ctx.ellipse(0, -10, 175, 105, 0, 0, TAU); ctx.fillStyle = o.ghost ? 'rgba(246,220,207,0.35)' : C.gutIn; ctx.fill(); ctx.lineWidth = 6; ctx.setLineDash([16, 12]); ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.setLineDash([]);
          if (!o.ghost) { shade(ctx, () => { ctx.beginPath(); ctx.ellipse(0, -30, 95, 62, 0, 0, TAU); }, C.stom, C.stomD, 8, 8); }
          const lg = o.lining || 0; ctx.beginPath(); ctx.ellipse(0, -30, 86, 54, 0, 0, TAU); ctx.lineWidth = 10 + lg * 6; ctx.strokeStyle = lg > 0 ? mixC('#fff0e6', '#f2c95c', lg) : C.lining; if (o.ghost) ctx.setLineDash([14, 10]); ctx.stroke(); ctx.restore(); }
        // eyes on stalks
        [-1, 1].forEach((sd) => { const ex = sd * 64, ey = -182 + Math.sin(t * 2.5 + sd) * 3; line(ctx, [[sd * 46, -130], [ex, ey]], 18, p.sh);
          if (o.ghost) { circle(ctx, ex, ey, 19, p.shD); circle(ctx, ex, ey, 11, p.shL); return; }
          const bl = ((t + (o.seed || 0) * 1.7 + 0.9) % 3.3) < 0.1; if (bl) { line(ctx, [[ex - 16, ey], [ex + 16, ey]], 9, C.ink); return; }
          const big = o.mood === 'wide' ? 1.3 : 1; circle(ctx, ex, ey, 19 * big, C.ink); circle(ctx, ex + 6, ey - 7, 6 * big, '#fff'); });
      };
      if (L > 0.01) { ctx.save(); ctx.globalAlpha = 0.25 * L; carPath(ctx, 1.0, 24 * L); ctx.fillStyle = '#16323a'; ctx.fill(); ctx.restore(); at(ctx, 0, -150, 1 + 0.06 * L, 0, () => at(ctx, 0, 150 - 120 * L, 1, 0, top)); }
      else top();
      [-1, 1].forEach((sd, i) => clawHand(ctx, t, p, o, sd, wrs[i]));
    }); }

  // ---------- close-up claw (side view, pointing right; origin = joint centre; old shell as a dashed ghost) ----------
  // o: m (muscle linear size 1 -> 0.47), x (muscle centre, local), bump
  function bigClaw(ctx, x, y, s, t, o = {}) { at(ctx, x, y, s, CLR, () => {
    const p = SOFTP, NECK = 92; // half-height of the joint opening
    const shape = (g) => { ctx.beginPath(); ctx.roundRect(-480, -110 - g, 470, 220 + 2 * g, 60); ctx.rect(-40, -NECK - g, 90, 2 * NECK + 2 * g); ctx.ellipse(300, 0, 280 + g, 190 + g, 0, 0, TAU); };
    ctx.save(); shape(18); ctx.fillStyle = 'rgba(217,210,178,0.55)'; ctx.fill(); ctx.restore();
    const fg = (yy, a, len, wd) => at(ctx, 540, yy, 1, a, () => { const pts = []; for (let i = 0; i <= 6; i++) { const u = i / 6; pts.push([u * len, Math.sin(u * 1.5) * 14 * Math.sign(a || 1)]); } ribbon(ctx, pts, wd, 6, p.limbD); ribbon(ctx, pts.slice(3), wd * 0.6, 4, p.tip); });
    fg(-70, -0.18 - Math.max(0, Math.sin(t * 2.4)) * 0.12, 260, 90); fg(70, 0.12, 280, 96);
    shade(ctx, () => { ctx.beginPath(); ctx.roundRect(-480, -110, 470, 220, 60); }, p.limb, p.limbD, 0, 14);
    shade(ctx, () => { ctx.beginPath(); ctx.ellipse(300, 0, 280, 190, 0, 0, TAU); }, p.limb, p.limbD, 0, 16);
    // inside window (cutaway)
    ctx.save(); ctx.beginPath(); ctx.roundRect(-460, -88, 430, 176, 46); ctx.rect(-40, -NECK + 10, 90, 2 * NECK - 20); ctx.ellipse(300, 0, 250, 162, 0, 0, TAU); ctx.fillStyle = C.gutIn; ctx.fill(); ctx.clip();
    const m = o.m ?? 1, mx = o.x ?? 300; at(ctx, mx, 0, [m * (1 + (o.bump || 0) * 0.12), m * (1 - (o.bump || 0) * 0.1)], 0, () => { shade(ctx, () => { ctx.beginPath(); ctx.ellipse(0, 0, 220, 150, 0, 0, TAU); }, C.muscle, C.muscleD, 0, 12); ctx.globalAlpha = 0.5; for (let k = -4; k <= 4; k++) line(ctx, [[-180, k * 30], [180, k * 30 + Math.sin(t * 3 + k) * 4]], 5, C.muscleD); ctx.globalAlpha = 1; });
    ctx.restore();
    // joint brackets (the narrow opening)
    [-1, 1].forEach((sd) => { fillRR(ctx, -46, sd > 0 ? NECK - 4 : -NECK - 34, 102, 38, 14, C.ink); });
    ctx.save(); shape(18); ctx.lineWidth = 6; ctx.setLineDash([18, 12]); ctx.strokeStyle = 'rgba(120,112,86,0.9)'; ctx.stroke(); ctx.restore();
  }); }

  // ---------- the red drum (side view, faces right; origin = body centre) ----------
  function fish(ctx, x, y, s, t, o = {}) { at(ctx, x, y, [s * (o.flip ? -1 : 1), s], Math.sin(t * 1.6) * 0.04, () => { const tw = Math.sin(t * 7) * 0.25;
    at(ctx, -250, 0, 1, tw, () => poly(ctx, [[20, 0], [-130, -110], [-100, 0], [-130, 110]], C.fishD));
    poly(ctx, [[-60, -90], [20, -165], [120, -95]], C.fishD); poly(ctx, [[-40, 85], [10, 140], [60, 88]], C.fishD);
    shade(ctx, () => { ctx.beginPath(); ctx.ellipse(0, 0, 270, 100, 0, 0, TAU); }, C.fish, C.fishD, 0, -16);
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 270, 100, 0, 0, TAU); ctx.clip(); ell(ctx, 10, 60, 260, 50, 0, C.fishB); ctx.globalAlpha = 0.25; for (let k = 0; k < 7; k++) line(ctx, [[-200 + k * 55, -95], [-200 + k * 55, 80]], 3, C.fishD); ctx.restore();
    circle(ctx, -190, -10, 26, '#2a2020'); circle(ctx, -190, -10, 12, C.fish);
    const mo = o.mouth || 0; poly(ctx, [[268, 4], [210, 22 + mo * 50], [262, 30 + mo * 70]], '#5a2a22'); poly(ctx, [[272, -4], [200, 14], [266, 18 - mo * 30]], C.fishD);
    circle(ctx, 180, -30, 26, '#ffffff'); circle(ctx, 188 + (o.look || 0) * 6, -30, 13, '#1a1a1a'); circle(ctx, 192, -35, 4, '#fff');
    line(ctx, [[120, -60], [120, 70]], 6, C.fishD); }); }

  // ---------- scenes ----------
  const S = {};
  S.hook = (ctx, t, txt = true, lt = t) => { // frame 0: a huge blue crab, its old shell already cracked along the back seam and lifting, the soft new crab showing underneath
    sea(ctx, t, { fy: 1380, clear: 330 }); cam(ctx, lt, 0, CUT.climb, { z0: 1.06, z1: 1.14, cy: 980, punch: txt ? [w(0, 'skeleton'), w(0, 'doesnt')] : [] });
    crab(ctx, 540, 1030, 1.15, t, { lid: 0.4 + Math.sin(t * 3) * 0.03, crack: 1, claws: 'up', mood: txt && lt > w(0, 'crabs') - 0.1 ? 'wide' : 'calm', seed: 1 });
    scr(ctx, () => { if (txt) { const ko = 1 - ph(lt, 1.45, 1.7); if (ko > 0) { ctx.globalAlpha = ko; pill(ctx, 'OUTGREW ITS ARMOR', 540, 320, 1, { size: 92, bg: C.straw }); ctx.globalAlpha = 1; }
      const sk = pop(lt, w(0, 'grows') - 0.15); if (sk > 0) { at(ctx, 175, 560, sk, 0, () => { circle(ctx, 6, 10, 120, 'rgba(34,48,58,0.3)'); circle(ctx, 0, 0, 120, C.teal); skeletonIcon(ctx, 0, 14, 0.62 + 0.18 * EO(lt, w(0, 'grows'), w(0, 'you'))); }); text(ctx, 'YOU', 175, 715, 52, C.white); }
      pill(ctx, 'ITS SKELETON', 760, 560, pop(lt, w(0, 'crabs') - 0.12), { size: 64, bg: C.cream }); } });
  };
  S.climb = (ctx, t) => { // it climbs out: lid up, the soft crab backing out; x-ray window on 'stomach'
    sea(ctx, t, { fy: 1420, seed: 2, clear: 300 }); const xr = t > w(1, 'stomach') - 0.15;
    cam(ctx, t, CUT.climb, CUT.weeks, xr ? { z0: 1.45, z1: 1.52, cy: 880, punch: [w(1, 'lining')] } : { z0: 1.0, z1: 1.08, cy: 1000, punch: [w(1, 'climbs')] });
    const go = EI(t, w(1, 'climbs') - 0.1, w(1, 'it', 1) + 0.2);
    crab(ctx, 540, 960 + go * 70, 1.2, t, { p: SOFTP, walk: 2, seed: 2, noShadow: true });
    ctx.save(); ctx.globalAlpha = 0.9; crab(ctx, 540, 900, 1.2, t, { p: GHOSTP, ghost: true, lid: 0.7, walk: 0, seed: 3, claws: 'rest', xray: xr ? EO(t, w(1, 'stomach') - 0.15, w(1, 'stomach') + 0.15) : 0, lining: EO(t, w(1, 'lining') - 0.1, w(1, 'lining') + 0.3) }); ctx.restore();
    arrow(ctx, 900, 1000, 900, 1250, EO(t, w(1, 'climbs') - 0.1, w(1, 'out') + 0.1), C.white, 14);
    scr(ctx, () => { pill(ctx, 'BACKS OUT', 540, 320, pop(t, w(1, 'climbs') - 0.12) * (xr ? 0 : 1), { size: 100, bg: C.straw }); pill(ctx, 'STOMACH LINING TOO', 540, 320, pop(t, w(1, 'stomach') - 0.1), { size: 84, bg: C.coral, col: C.white }); });
  };
  S.weeks = (ctx, t) => { // a loupe over the shell: the soft new shell growing under the old one
    sea(ctx, t, { fy: 1500, seed: 4, nGrass: 8 }); cam(ctx, t, CUT.weeks, CUT.gulp, { z0: 1.0, z1: 1.06, cy: 1000, punch: [w(2, 'soft'), w(2, 'old')] });
    crab(ctx, 540, 1440, 1.0, t, { seed: 4, claws: 'rest' });
    const gw = EI(t, w(2, 'grows') - 0.2, w(2, 'one') + 0.2), LX = 540, LY = 720, LR = 360;
    ctx.save(); ctx.globalAlpha = 0.3; poly(ctx, [[LX - 200, LY + LR - 70], [LX + 200, LY + LR - 70], [575, 1400], [505, 1400]], '#ffffff'); ctx.restore(); ctx.save(); ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(540, 1405, 34, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(LX, LY, LR, 0, TAU); ctx.clip(); ctx.fillStyle = '#bfe3dd'; ctx.fillRect(LX - LR, LY - LR, 2 * LR, 2 * LR);
    const wv = (y0, amp, ph0) => { const pts = []; for (let x = LX - LR - 20; x <= LX + LR + 20; x += 20) pts.push([x, y0 + Math.sin(x * 0.02 + ph0) * amp]); return pts; };
    const top = LY - 160; const old = wv(top, 10, 0); poly(ctx, old.concat([[LX + LR + 20, top + 150], [LX - LR - 20, top + 150]]), CR.shD); poly(ctx, wv(top - 6, 10, 0).concat([[LX + LR + 20, top + 120], [LX - LR - 20, top + 120]]), CR.sh);
    ctx.globalAlpha = 0.35; for (let k = 0; k < 4; k++) line(ctx, wv(top + 22 + k * 26, 6, k), 4, CR.shL); ctx.globalAlpha = 1;
    const nt = 20 + gw * 110; poly(ctx, wv(top + 152, 8, 1.5).concat([[LX + LR + 20, top + 152 + nt], [LX - LR - 20, top + 152 + nt]]), SOFTP.sh); line(ctx, wv(top + 152, 8, 1.5), 6, SOFTP.shD);
    fillRR(ctx, LX - LR - 20, top + 160 + nt, 2 * LR + 40, 600, 0, C.muscle); ctx.globalAlpha = 0.4; for (let k = 0; k < 5; k++) line(ctx, wv(top + 190 + nt + k * 36, 5, k), 4, C.muscleD); ctx.globalAlpha = 1;
    ctx.restore(); ctx.beginPath(); ctx.arc(LX, LY, LR, 0, TAU); ctx.lineWidth = 22; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = C.cream; ctx.stroke();
    text(ctx, 'OLD SHELL', LX, top + 70, 58, C.white); if (gw > 0.15) text(ctx, 'NEW SOFT SHELL', LX, top + 152 + nt / 2 + 6, 62 * Math.min(1, gw * 1.5), C.ink);
    scr(ctx, () => { pill(ctx, 'WEEKS BEFORE', 540, 250, pop(t, w(2, 'weeks') - 0.12), { size: 84, bg: C.straw }); });
  };
  S.gulp = (ctx, t) => { // it gulps seawater and swells
    sea(ctx, t, { fy: 1440, seed: 5, clear: 360 }); const sw = EO(t, w(3, 'swells') - 0.15, w(3, 'swells') + 0.35);
    cam(ctx, t, CUT.gulp, CUT.crack, { z0: 1.35, z1: 1.18, cy: 860, punch: [w(3, 'gulps'), w(3, 'swells')], pk: 0.07 });
    for (let i = 0; i < 10; i++) { const u = ((t - CUT.gulp) * 1.3 + i / 10) % 1; const x = 540 + Math.sin(i * 2.1) * 260 * (1 - u), y = 330 + u * 420; ctx.save(); ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(x, y, 18 - u * 8, 0, TAU); ctx.lineWidth = 5; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore(); }
    arrow(ctx, 540, 380, 540, 600, EO(t, w(3, 'gulps') - 0.2, w(3, 'seawater')), 'rgba(255,255,255,0.85)', 20);
    crab(ctx, 540, 1020, 1.25, t, { swell: 1 + 0.08 * sw + Math.max(0, Math.sin(t * 9)) * 0.01 * (1 - sw), mood: sw > 0.5 ? 'wide' : 'calm', seed: 5 });
    if (sw > 0.2) [-1, 1].forEach((sd) => { for (let k = 0; k < 3; k++) line(ctx, [[540 + sd * 470, 900 + k * 60], [540 + sd * (520 + 30 * sw), 880 + k * 70]], 10, C.white); });
    scr(ctx, () => { pill(ctx, 'GULP!', 540, 320, pop(t, w(3, 'gulps') - 0.1) * (1 - ph(t, w(3, 'swells') - 0.15, w(3, 'swells') - 0.05)), { size: 110, bg: C.cream }); pill(ctx, 'SWELLS UP', 540, 320, pop(t, w(3, 'swells') - 0.1), { size: 104, bg: C.straw }); });
  };
  S.crack = (ctx, t) => { // CRACK: the seam splits, the top lifts like a lid
    sea(ctx, t, { fy: 1420, seed: 6, clear: 360 }); const ck = EO(t, w(4, 'crack') - 0.05, w(4, 'crack') + 0.22), lid = EI(t, w(4, 'lifts') - 0.25, w(4, 'lid') + 0.1);
    cam(ctx, t, CUT.crack, CUT.hard, { z0: 1.12, z1: 1.2, cy: 1000, punch: [w(4, 'crack'), w(4, 'seam'), w(4, 'lid')], pk: 0.08, shake: (tt) => 10 * (1 - ph(tt, w(4, 'crack'), w(4, 'crack') + 0.45)) });
    crab(ctx, 540, 1000, 1.25, t, { swell: 1.08, crack: ck, lid: lid * 0.85, mood: 'wide', seed: 6 });
    if (ck > 0 && ck < 1 || (t < w(4, 'crack') + 0.5 && t > w(4, 'crack'))) { const r = H.rng('chips'); for (let i = 0; i < 10; i++) { const a = r.range(0.2, 2.9), d = 160 + (t - w(4, 'crack')) * 700; ell(ctx, 540 + Math.cos(a) * d, 1150 + Math.sin(a) * d * 0.5, 14, 8, a, CR.shL); } }
    scr(ctx, () => { pill(ctx, 'CRACK!', 540, 320, pop(t, w(4, 'crack') - 0.08) * (1 - ph(t, w(4, 'seam') - 0.15, w(4, 'seam') - 0.05)), { size: 130, bg: C.coral, col: C.white, rot: -0.05 }); pill(ctx, 'SPLITS AT A SEAM', 540, 320, pop(t, w(4, 'seam') - 0.1) * (1 - ph(t, w(4, 'top') - 0.15, w(4, 'top') - 0.05)), { size: 80, bg: C.cream }); pill(ctx, 'LIFTS LIKE A LID', 540, 320, pop(t, w(4, 'top') - 0.1), { size: 84, bg: C.straw }); });
  };
  S.hard = (ctx, t) => { // suspense: darker water, slow push on the half-open crab
    sea(ctx, t, { fy: 1420, seed: 6, dark: 0.75, clear: 360 }); cam(ctx, t, CUT.hard, CUT.slide, { z0: 1.05, z1: 1.32, cy: 960 });
    ctx.save(); ctx.globalAlpha = 0.2; circle(ctx, 540, 980, 520, '#f7efdc'); ctx.restore();
    crab(ctx, 540, 1000, 1.25, t, { swell: 1.08, crack: 1, lid: 0.85, mood: 'wide', seed: 6, walk: 0.3 });
    scr(ctx, () => { pill(ctx, 'THE HARD PART', 540, 320, pop(t, w(5, 'hard') - 0.15), { size: 96, bg: C.cream }); });
  };
  S.slide = (ctx, t) => { // every leg, every gill, both eyestalks slide out backwards
    sea(ctx, t, { fy: 1500, seed: 7, clear: 420 }); const ey = t > w(6, 'eyestalks') - 0.1 && t < w(6, 'has') - 0.05;
    cam(ctx, t, CUT.slide, CUT.stuck, ey ? { z0: 1.7, z1: 1.78, cy: 760, cx: 540 } : { z0: 0.98, z1: 1.05, cy: 1060, punch: [w(6, 'leg'), w(6, 'gill'), w(6, 'out')] });
    const go = EI(t, w(6, 'every') - 0.1, w(6, 'out') + 0.3);
    crab(ctx, 540, 860 + go * 440, 1.0, t, { p: SOFTP, walk: 2.5, gills: t > w(6, 'gill') - 0.15 ? 1 : 0, mood: 'wide', seed: 7, noShadow: true });
    ctx.save(); ctx.globalAlpha = 0.92; crab(ctx, 540, 860, 1.0, t, { p: GHOSTP, ghost: true, lid: 0.85, walk: 0, claws: 'up', seed: 8 }); ctx.restore();
    scr(ctx, () => { const ys = [480, 620, 760]; [['LEGS', 'leg'], ['GILLS', 'gill'], ['EYESTALKS', 'eyestalks']].forEach(([s2, wd], i) => pill(ctx, s2, 870, ys[i] - 80, pop(t, w(6, wd) - 0.1) * (ey ? 0 : 1), { size: 60, bg: C.cream }));
      if (ey) pill(ctx, 'EYESTALKS TOO', 540, 320, 1, { size: 84, bg: C.straw }); else pill(ctx, 'BACKWARDS', 540, 320, pop(t, CUT.slide + 0.1), { size: 90, bg: C.straw }); });
  };
  const CLX = 240, CLY = 1330, CLS = 1.08, CLR = -0.5; // claw close-up placement (joint centre)
  function clawMini(ctx, t, k) { if (k <= 0.01) return; scr(ctx, () => at(ctx, 180, 560, k, 0, () => { circle(ctx, 4, 8, 130, 'rgba(34,48,58,0.3)'); circle(ctx, 0, 0, 130, '#bfe3dd'); crab(ctx, 0, 30, 0.26, t, { p: SOFTP, seed: 9, noShadow: true }); ctx.beginPath(); ctx.arc(70, -55, 42, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = C.coral; ctx.stroke(); })); }
  S.stuck = (ctx, t) => { // the fat claw muscle bumps against the narrow joint
    grad(ctx, '#d7eeea', '#a9d3cc'); cam(ctx, t, CUT.stuck, CUT.shrink, { z0: 1.0, z1: 1.06, cy: 980, punch: [w(7, 'fat'), w(7, 'joints')] });
    const bp = t > w(7, 'claw') ? Math.max(0, Math.sin((t - w(7, 'claw')) * 9)) : 0; bigClaw(ctx, CLX, CLY, CLS, t, { m: 1, x: 300 - bp * 32, bump: bp });
    at(ctx, CLX, CLY, 1, CLR, () => arrow(ctx, 520, -300, 120, -300, EO(t, w(7, 'giant') - 0.1, w(7, 'claw') + 0.2), C.coral, 18));
    clawMini(ctx, t, pop(t, CUT.stuck + 0.05));
    scr(ctx, () => { pill(ctx, 'GIANT CLAW', 540, 320, pop(t, w(7, 'giant') - 0.12), { size: 96, bg: C.cream }); pill(ctx, 'NARROW JOINT', 330, 820, pop(t, w(7, 'narrow') - 0.1), { size: 62, bg: C.straw }); stamp(ctx, 'TOO FAT', 700, 640, pop(t, w(7, 'fat') - 0.08), C.brick, -0.1, 100); });
  };
  const MM = (p) => Math.sqrt(1 - 0.78 * p); // area-true: 78% of the muscle gone -> linear size 0.47
  const SHR = () => EI(0, 0, 1);
  S.shrink = (ctx, t) => { // [beat] so the crab shrinks it
    grad(ctx, '#d7eeea', '#a9d3cc'); cam(ctx, t, CUT.shrink, CUT.m78, { z0: 1.1, z1: 1.22, cx: 600, cy: 1000, punch: [w(8, 'shrinks')], pk: 0.08 });
    const p = 0.35 * EI(t, w(8, 'shrinks') - 0.1, P[8].e + 0.25); bigClaw(ctx, CLX, CLY, CLS, t, { m: MM(p), x: 300 });
    if (p > 0.02) { ctx.save(); ctx.globalAlpha = 0.8; for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + t; at(ctx, CLX, CLY, 1, CLR, () => arrow(ctx, 300 + Math.cos(a) * 300, Math.sin(a) * 210, 300 + Math.cos(a) * 230, Math.sin(a) * 160, 1, C.white, 10)); } ctx.restore(); }
    clawMini(ctx, t, 1);
    scr(ctx, () => { pill(ctx, 'MUSCLE SHRINKS', 540, 320, pop(t, w(8, 'crab') - 0.12), { size: 90, bg: C.straw }); });
  };
  S.m78 = (ctx, t) => { // mid-point reward: up to 78% of the claw muscle broken down, then it slips through
    grad(ctx, '#d7eeea', '#a9d3cc'); const cn = EO(t, w(9, 'up') - 0.05, w(9, 'seventyeight') + 0.05), sl = EI(t, w(9, 'down') - 0.1, P[9].e + 0.2);
    cam(ctx, t, CUT.m78, CUT.out, { z0: 1.02, z1: 1.08, cy: 980, punch: [w(9, 'seventyeight'), w(9, 'first')], pk: 0.08, shake: (tt) => 9 * ph(tt, w(9, 'seventyeight'), w(9, 'seventyeight') + 0.05) * (1 - ph(tt, w(9, 'seventyeight') + 0.05, w(9, 'seventyeight') + 0.5)) });
    const p = H.lerp(0.35, 1, cn); bigClaw(ctx, CLX, CLY, CLS, t, { m: MM(p), x: H.lerp(300, -260, sl) });
    at(ctx, CLX, CLY, 1, CLR, () => arrow(ctx, 200, 250, -260, 250, sl, C.teal, 18));
    clawMini(ctx, t, 1);
    scr(ctx, () => { const v = Math.round(78 * p); chip(ctx, '-' + v + '%', 830, 520, pop(t, w(9, 'up') - 0.15) * (0.9 + 0.12 * pop(t, w(9, 'seventyeight') - 0.1)), { r: 150, fs: 0.48, bg: C.straw });
      pill(ctx, 'LAND CRAB STUDY', 540, 330, pop(t, w(9, 'land') - 0.12), { size: 60, bg: C.cream });  });
  };
  S.out = (ctx, t) => { // free: the soft crab slips out; the empty shell keeps its old stomach lining
    sea(ctx, t, { fy: 1460, seed: 10, nGrass: 10 }); const lg = t > w(10, 'stomach') - 0.15;
    cam(ctx, t, CUT.out, CUT.soft, lg ? { z0: 1.6, z1: 1.66, cx: 380, cy: 720 } : { z0: 1.0, z1: 1.07, cy: 1000, punch: [w(10, 'slips')] });
    const go = EO(t, w(10, 'out') - 0.15, w(10, 'slips') + 0.25);
    ctx.save(); ctx.globalAlpha = 0.95; crab(ctx, 360, 700, 0.85, t, { p: GHOSTP, ghost: true, lid: 0.6, walk: 0, claws: 'rest', seed: 11, rot: -0.15, xray: lg ? EO(t, w(10, 'stomach') - 0.15, w(10, 'stomach') + 0.2) : 0, lining: lg ? 1 : 0 }); ctx.restore();
    crab(ctx, H.lerp(420, 720, go), H.lerp(900, 1270, go), 0.95, t, { p: SOFTP, walk: 2, mood: 'calm', seed: 12, rot: H.lerp(-0.1, 0.12, go), claws: lg ? 'rest' : 'up' });
    if (go > 0 && go < 0.95) { ctx.save(); ctx.globalAlpha = 0.6 * (1 - go); for (let k = 0; k < 3; k++) line(ctx, [[H.lerp(420, 700, go) - 260 - k * 40, H.lerp(900, 1250, go) - 200 + k * 60], [H.lerp(420, 700, go) - 420 - k * 40, H.lerp(900, 1250, go) - 380 + k * 60]], 10, C.white); ctx.restore(); }
    scr(ctx, () => { pill(ctx, 'FREE!', 540, 320, pop(t, w(10, 'slips') - 0.1) * (lg ? 0 : 1), { size: 110, bg: C.straw }); if (lg) stamp(ctx, 'LINING LEFT BEHIND', 540, 330, pop(t, w(10, 'lining') - 0.1), C.brick, -0.08, 76); });
  };
  S.soft = (ctx, t) => { // soft as jelly; a red drum looms in
    sea(ctx, t, { fy: 1440, seed: 13, clear: 300 }); const fi = EO(t, w(11, 'any') - 0.3, w(11, 'fish') + 0.2), mo = EO(t, w(11, 'eat') - 0.12, w(11, 'eat') + 0.1);
    cam(ctx, t, CUT.soft, CUT.hides, { z0: 1.0, z1: 1.1, cy: 1000, punch: [w(11, 'soft'), w(11, 'eat')], pk: 0.07, shake: (tt) => 7 * ph(tt, w(11, 'eat') - 0.02, w(11, 'eat')) * (1 - ph(tt, w(11, 'eat'), w(11, 'eat') + 0.4)) });
    if (fi > 0) at(ctx, H.lerp(-420, 330, fi), 600, 1, 0.35, () => fish(ctx, 0, 0, 1.3, t, { mouth: Math.max(mo, 0.5 * EO(t, w(11, 'hungry') - 0.1, w(11, 'fish'))), look: 1 }));
    crab(ctx, 620, 1220, 1.0, t, { p: SOFTP, wob: t < w(11, 'any') ? 1 : 0.4, mood: fi > 0.4 ? 'wide' : 'calm', claws: 'rest', seed: 14 });
    scr(ctx, () => { pill(ctx, 'SOFT!', 540, 320, pop(t, w(11, 'soft') - 0.1) * (1 - ph(t, w(11, 'any') - 0.12, w(11, 'any') - 0.02)), { size: 120, bg: SOFTP.shL }); pill(ctx, 'EASY LUNCH', 540, 320, pop(t, w(11, 'hungry') - 0.1), { size: 104, bg: C.coral, col: C.white }); });
  };
  S.hides = (ctx, t) => { // it hides in the eelgrass, then: about a third bigger
    const cmp = t > w(12, 'blue') - 0.12;
    if (!cmp) { sea(ctx, t, { fy: 1440, seed: 15, nGrass: 6 }); cam(ctx, t, CUT.hides, w(12, 'blue') - 0.12, { z0: 1.0, z1: 1.08, cy: 1000, punch: [w(12, 'hides')] });
      fish(ctx, H.lerp(1400, -500, ph(t, CUT.hides, w(12, 'blue'))), 520, 1.0, t, { flip: true });
      const dn = EO(t, w(12, 'hides') - 0.2, w(12, 'hides') + 0.3); crab(ctx, 540, H.lerp(1150, 1300, dn), 0.95, t, { p: SOFTP, claws: 'rest', mood: 'wide', seed: 16, walk: 0.2 });
      const r = H.rng('hidegrass'); for (let i = 0; i < 26; i++) { const x = 160 + r.range(0, 760); blade(ctx, x, 1560, r.range(380, 640) * (0.4 + 0.6 * dn), r.range(-0.12, 0.12), r.range(-0.3, 0.3), 30, [C.grass, C.grassD, C.grassL][i % 3], t, i); }
      scr(ctx, () => { pill(ctx, 'HIDE!', 540, 320, pop(t, w(12, 'hides') - 0.1), { size: 110, bg: C.grassL }); }); return; }
    sea(ctx, t, { fy: 1380, seed: 17, nGrass: 6 }); cam(ctx, t, w(12, 'blue') - 0.12, CUT.armor, { z0: 1.0, z1: 1.06, cy: 960, punch: [w(12, 'third')], pk: 0.07 });
    const gr = EO(t, w(12, 'swells') - 0.1, w(12, 'bigger') + 0.1);
    ctx.save(); ctx.globalAlpha = 0.95; crab(ctx, 260, 1000, 0.6, t, { p: GHOSTP, ghost: true, walk: 0, claws: 'rest', seed: 18, noShadow: true }); ctx.restore();
    crab(ctx, 750, 1000, 0.6 * H.lerp(1, 1.33, gr), t, { p: SOFTP, claws: 'up', seed: 19 });
    const y = 1260; line(ctx, [[260 - 165, y], [260 + 165, y]], 10, C.ink); line(ctx, [[750 - 165 * H.lerp(1, 1.33, gr), y], [750 + 165 * H.lerp(1, 1.33, gr), y]], 10, C.coral);
    text(ctx, 'OLD SHELL', 260, y + 60, 50, C.ink); text(ctx, 'NEW CRAB', 750, y + 60, 50, C.ink);
    scr(ctx, () => { pill(ctx, 'BLUE CRAB', 540, 320, pop(t, w(12, 'blue') - 0.1), { size: 90, bg: C.blue, col: C.white }); chip(ctx, '+1/3', 860, 600, pop(t, w(12, 'third') - 0.1), { r: 120, fs: 0.5, bg: C.straw }); text(ctx, 'ABOUT', 860, 460, 44, C.white); });
  };
  S.armor = (ctx, t) => { // within a few days the shell hardens again
    sea(ctx, t, { fy: 1420, seed: 20, clear: 360 }); const hd = EI(t, CUT.armor + 0.1, w(13, 'armored') + 0.1);
    cam(ctx, t, CUT.armor, CUT.end, { z0: 1.02, z1: 1.1, cy: 1000, punch: [w(13, 'days'), w(13, 'armored')] });
    crab(ctx, 540, 1040, 1.2, t, { p: pal(SOFTP, CR, hd), claws: 'up', open: 0.4, seed: 21 });
    const pb = ph(t, w(13, 'armored') - 0.35, w(13, 'armored') + 0.5); if (pb > 0 && pb < 1) { const yy = pb < 0.45 ? H.lerp(300, 930, (pb / 0.45) ** 2) : 930 - Math.sin((pb - 0.45) / 0.55 * Math.PI) * 260; ell(ctx, 560 + (pb > 0.45 ? (pb - 0.45) * 500 : 0), yy, 40, 30, pb * 6, C.pebble); }
    if (t > w(13, 'armored')) { const k = ph(t, w(13, 'armored'), w(13, 'armored') + 0.5); ctx.save(); ctx.globalAlpha = 1 - k; for (let j = 0; j < 8; j++) { const a = j / 8 * TAU; line(ctx, [[560 + Math.cos(a) * (60 + k * 60), 930 + Math.sin(a) * (60 + k * 60)], [560 + Math.cos(a) * (100 + k * 90), 930 + Math.sin(a) * (100 + k * 90)]], 10, C.white); } ctx.restore(); }
    scr(ctx, () => { pill(ctx, 'A FEW DAYS', 540, 320, pop(t, w(13, 'few') - 0.12) * (1 - ph(t, w(13, 'armored') - 0.15, w(13, 'armored') - 0.05)), { size: 100, bg: C.cream }); pill(ctx, 'ARMOR ON', 540, 320, pop(t, w(13, 'armored') - 0.1), { size: 110, bg: C.straw }); });
  };
  S.end = (ctx, t) => { // would you? two viewer buttons, the old shell beside the new crab
    sea(ctx, t, { fy: 1420, seed: 22, nGrass: 8 }); cam(ctx, t, CUT.end, CUT.loop, { z0: 1.02, z1: 1.1, cy: 1000, punch: [w(14, 'yes'), w(14, 'way')] });
    ctx.save(); ctx.globalAlpha = 0.95; crab(ctx, 230, 1330, 0.66, t, { p: GHOSTP, ghost: true, walk: 0, claws: 'rest', seed: 23, rot: -0.2 }); ctx.restore();
    crab(ctx, 770, 1100, 0.8, t, { claws: 'up', seed: 24, mood: t > w(14, 'yes') - 0.1 ? 'wide' : 'calm' });
    scr(ctx, () => { pill(ctx, 'WOULD YOU?', 540, 320, pop(t, w(14, 'would') - 0.1), { size: 100, bg: C.cream }); chip(ctx, 'YES', 270, 600, pop(t, w(14, 'would') + 0.05) * (1 + 0.12 * pop(t, w(14, 'yes') - 0.1)), { r: 135, fs: 0.48, bg: C.grassL }); chip(ctx, 'NO WAY', 810, 600, pop(t, w(14, 'would') + 0.15) * (1 + 0.12 * pop(t, w(14, 'no') - 0.1)), { r: 135, fs: 0.34, bg: C.coral, col: C.white }); });
  };
  S.loop = (ctx, t) => S.hook(ctx, t, false, t - CUT.loop);

  // ---------- captions ----------
  const NUM = { seventyeight: '78' };
  const GROUPS = [[3, 2, 3], [3, 3, 2, 2], [2, 4, 2, 4], [3, 1, 2], [1, 4, 3, 3, 4], [4], [2, 2, 3, 4], [4, 3, 4], [5], [3, 4, 4, 3], [4, 2, 5], [3, 3, 3], [3, 4, 2, 3], [4, 3], [3, 4, 2, 4]];
  const CAPS = (() => { const out = []; P.forEach((p, pi) => { const tx = p.text.split(/\s+/); let j = 0; (GROUPS[pi] || [tx.length]).forEach((n) => { const g = []; for (let k = 0; k < n && j < tx.length; k++, j++) { let lab = tx[j].replace(/[.,:!?]/g, ''); const key = p.words[j][0]; if (key in NUM) lab = NUM[key]; if (lab) g.push([lab, p.words[j][1]]); }
      const nx = j < p.words.length ? p.words[j][1] : p.e + 0.25; if (g.length) out.push({ s: g[0][1], e: nx, grp: g }); }); }); return out; })();
  const CUTS = Object.values(CUT);
  function captions(ctx, t) {
    if (t < 1.72 || t >= CUT.loop) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c || !c.grp.length) return; const last = c.grp[c.grp.length - 1][1];
    if (CUTS.some((x) => x > last + 0.05 && t >= x)) return;
    const size = 88; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 110) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, 1600); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.straw : C.white; ctx.globalAlpha = on ? 1 : 0.6; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }
  // ---------- transitions ----------
  const ORDER = [['hook', 0], ['climb', CUT.climb, 'cut'], ['weeks', CUT.weeks, 'puff', 540, 720], ['gulp', CUT.gulp, 'whip'], ['crack', CUT.crack, 'cut'], ['hard', CUT.hard, 'cut'],
    ['slide', CUT.slide, 'whip'], ['stuck', CUT.stuck, 'puff', 770, 960], ['shrink', CUT.shrink, 'cut'], ['m78', CUT.m78, 'cut'], ['out', CUT.out, 'puff', 540, 960],
    ['soft', CUT.soft, 'whip'], ['hides', CUT.hides, 'cut'], ['armor', CUT.armor, 'puff', 540, 1000], ['end', CUT.end, 'whip'], ['loop', CUT.loop, 'cut']];
  const HALF = { puff: 0.18, whip: 0.13, cut: 0 }; let GRN = null;
  function draw1(ctx, n, t) { ctx.save(); BASE = ctx.getTransform(); S[n](ctx, t); ctx.restore(); }
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + HALF[ORDER[i + 1][2]]) i++;
    const cur = ORDER[i], nx = ORDER[i + 1], draw = (n) => draw1(ctx, n, t);
    if (nx && nx[2] !== 'cut' && t >= nx[1] - HALF[nx[2]]) { const h = HALF[nx[2]], u = EI(t, nx[1] - h, nx[1] + h);
      if (nx[2] === 'whip') { [[cur[0], -u * W], [nx[0], (1 - u) * W]].forEach(([n, x]) => { ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W, HH); ctx.clip(); ctx.translate(x, 0); draw(n); ctx.restore(); }); }
      else { const x = nx[3] || 540, y = nx[4] || 900, r = u * 1450; draw(cur[0]); if (r > 1) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); draw(nx[0]); ctx.restore(); sandWipe(ctx, x, y, r); } }
    } else draw(cur[0]);
    captions(ctx, t); H.vignette(ctx, Wd, Hd, 0.2, '34,48,58');
    if (!GRN || GRN.width !== Wd) { GRN = H.layer(Wd, Hd); const gc = GRN.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 7, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.abs(n) * (n > 0 ? 3 : 1.2); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GRN, 0, 0);
  }
  // ---------- sound: synthesized from the kit, modelled on the real sources (see sound.md) ----------
  function scoreSound(k) {
    const water = (t, d, g = 0.06) => k.noise(t, { dur: d, color: 'brown', filter: 'lowpass', f: 600, gain: g, a: Math.min(0.3, d * 0.2), bus: 'amb' });
    const bub = (t, g = 0.3, f = 500) => k.tone(t, { f: [[0, f], [0.08, f * 2.1]], type: 'sine', dur: 0.09, gain: g, a: 0.003, minor: true });
    const creak = (t, d, g = 0.4) => k.noise(t, { dur: d, color: 'pink', filter: 'bandpass', f: [[0, 400], [d, 1200]], q: 6, gain: g, a: 0.02 });
    const squelch = (t, g = 0.5) => { k.noise(t, { dur: 0.25, color: 'pink', filter: 'bandpass', f: [[0, 500], [0.25, 1500]], q: 3, gain: g, a: 0.01 }); k.tone(t + 0.02, { f: [[0, 200], [0.2, 380]], type: 'sine', dur: 0.22, gain: 0.25 * g, a: 0.01, minor: true }); };
    const clack = (t, g = 0.5) => { g *= 2.4; return clack0(t, g); }; const clack0 = (t, g) => { k.play('click', t, { f: 1400, gain: g }); k.play('tock', t + 0.06, { gain: g * 0.8 }); };
    const gulp = (t, g = 0.7) => { k.tone(t, { f: [[0, 280], [0.25, 90]], type: 'sine', dur: 0.3, gain: g, a: 0.01 }); k.noise(t + 0.18, { dur: 0.05, filter: 'lowpass', f: 1000, gain: 0.4 * g, a: 0.002, minor: true }); };
    ORDER.slice(1).forEach(([, c, m]) => { if (m === 'whip') k.play('whoosh', c - 0.2, { dur: 0.42, gain: 0.35, top: 1500 }); else if (m === 'puff') k.play('whoosh', c - 0.22, { dur: 0.5, gain: 0.3, top: 800 }); else k.play('swish', c - 0.05, { dur: 0.14, gain: 0.25, minor: true }); });
    // underwater bed under every sea scene; bubbles
    water(0, DURATION, 0.05); for (let tt = 0.2; tt < DURATION; tt += 0.55) bub(tt, 0.12, 420 + (Math.round(tt * 10) % 5) * 60);
    // hook: claw clacks, shell creak, impact on 'skeleton'
    clack(0.1, 0.45); creak(0.3, 0.8, 0.25); k.play('impact', w(0, 'skeleton') - 0.05, { gain: 0.35 }); k.play('pop', w(0, 'grows') - 0.15, { f: 520, gain: 0.5 }); k.play('pop', w(0, 'crabs') - 0.12, { f: 640, gain: 0.5 }); clack(CUT.loop + 0.05, 0.45);
    // climb: creak + squelch as it backs out, pop on 'stomach'
    creak(w(1, 'climbs') - 0.1, 0.7, 0.45); squelch(w(1, 'out') - 0.05, 0.45); k.play('pop', w(1, 'stomach') - 0.1, { f: 480, gain: 0.6 }); k.play('sparkle', w(1, 'lining') - 0.05, { gain: 0.2 });
    // weeks: calendar ticks, soft swell under the loupe
    for (let i = 0; i < 8; i++) k.play('tick', w(2, 'weeks') + i * 0.3, { f: 1800 + i * 60, gain: 0.3, minor: true }); k.play('pop', w(2, 'weeks') - 0.12, { f: 560, gain: 0.5 }); k.tone(w(2, 'grows'), { f: [[0, 220], [1.6, 330]], type: 'triangle', dur: 1.7, gain: 0.07, a: 0.3 });
    // gulp: gulps + bubble run, stretch creak on 'swells'
    gulp(w(3, 'gulps') - 0.05); for (let i = 0; i < 8; i++) bub(w(3, 'gulps') + i * 0.09, 0.35, 380 + i * 40); creak(w(3, 'swells') - 0.1, 0.5, 0.4);
    // crack: a real shell crack = sharp click cluster + impact + thud, then the lid creak
    k.noise(w(4, 'crack') - 0.04, { dur: 0.12, color: 'white', filter: 'highpass', f: 1800, gain: 0.8, a: 0.002 }); for (let i = 0; i < 4; i++) k.play('click', w(4, 'crack') - 0.03 + i * 0.03, { f: 1600 + i * 300, gain: 0.7 });
    k.play('impact', w(4, 'crack') - 0.04, { gain: 0.7 }); k.play('thud', w(4, 'crack') - 0.02, { gain: 0.5 }); k.play('pop', w(4, 'seam') - 0.1, { f: 520, gain: 0.5 }); creak(w(4, 'lifts') - 0.2, 0.9, 2.5);
    // hard: low suspense hum
    k.tone(CUT.hard + 0.05, { f: [[0, 98], [1.9, 92]], type: 'sine', dur: 1.9, gain: 0.1, a: 0.3 });
    // slide: one squelch per part named
    squelch(w(6, 'leg') - 0.08, 1.2); squelch(w(6, 'gill') - 0.08, 1.2); squelch(w(6, 'eyestalks') - 0.08, 0.6); k.play('whoosh', w(6, 'slide') - 0.1, { dur: 0.6, gain: 0.3, top: 700 });
    // stuck: bumps against the joint, stamp on 'fat'
    for (let i = 0; i < 6; i++) { const tt = w(7, 'claw') + 0.17 + i * (TAU / 9); if (tt < CUT.shrink - 0.05) k.play('thud', tt, { gain: 0.45 }); } k.play('stamp', w(7, 'fat') - 0.08, { gain: 1.1 }); k.play('pop', w(7, 'narrow') - 0.1, { f: 600, gain: 0.5 });
    // shrink: deflating hiss + falling tone (the silence before is in the music bed)
    k.noise(w(8, 'shrinks') - 0.1, { dur: 1.2, color: 'pink', filter: 'bandpass', f: [[0, 2600], [1.2, 900]], q: 1.5, gain: 0.6, a: 0.05 }); k.tone(w(8, 'shrinks') - 0.1, { f: [[0, 600], [1.1, 200]], type: 'triangle', dur: 1.2, gain: 0.26, a: 0.03 });
    // 78: count ticks, impact + stamp on 78, slide whoosh + pop on 'first'
    for (let i = 0; i < 20; i++) k.play('tick', w(9, 'up') - 0.05 + i * ((w(9, 'percent') + 0.1 - w(9, 'up')) / 20), { f: 2000 + i * 40, gain: 0.3, minor: true });
    k.play('impact', w(9, 'seventyeight') - 0.05, { gain: 0.7 }); k.play('stamp', w(9, 'seventyeight') - 0.05, { gain: 0.8 }); k.play('pop', w(9, 'land') - 0.12, { f: 500, gain: 0.5 }); k.play('whoosh', w(9, 'down') - 0.1, { dur: 0.7, gain: 0.35, top: 900 }); squelch(P[9].e - 0.1, 0.6);
    // out: slip whoosh, stamp on lining
    k.play('whoosh', w(10, 'out') - 0.15, { dur: 0.4, gain: 1.25, top: 1600 }); squelch(w(10, 'slips') - 0.05, 0.6); k.play('stamp', w(10, 'lining') - 0.08, { gain: 1.0 });
    // soft: jelly wobble, fish swoosh, jaw snap on 'eat'
    k.tone(w(11, 'soft') - 0.05, { f: [[0, 300], [0.1, 380], [0.2, 290], [0.3, 360], [0.4, 300]], type: 'sine', dur: 0.45, gain: 0.25, a: 0.01 }); k.play('whoosh', w(11, 'any') - 0.3, { dur: 0.6, gain: 0.4, top: 500 }); k.play('thud', w(11, 'eat') - 0.1, { gain: 0.55 }); k.play('click', w(11, 'eat') - 0.08, { f: 700, gain: 0.7 });
    // hides: grass rustle, then pops for the comparison
    k.noise(w(12, 'hides') - 0.15, { dur: 0.6, color: 'pink', filter: 'bandpass', f: 3200, q: 0.9, gain: 1.5, a: 0.03 }); k.play('pop', w(12, 'blue') - 0.1, { f: 520, gain: 0.5 }); creak(w(12, 'swells') - 0.1, 0.5, 0.35); k.play('pop', w(12, 'third') - 0.1, { f: 700, gain: 1.6 });
    // armor: hardening tone, a pebble tocks off the shell, success
    k.tone(CUT.armor + 0.1, { f: [[0, 196], [1.5, 262]], type: 'triangle', dur: 1.6, gain: 0.08, a: 0.3 }); k.play('tock', w(13, 'armored') - 0.02, { gain: 2.2 }); k.play('click', w(13, 'armored'), { f: 2400, gain: 0.5 }); k.play('success', w(13, 'armored') + 0.1, { gain: 0.15 });
    // end: buttons pop, claw clack
    k.play('pop', w(14, 'would') - 0.1, { f: 520, gain: 1.2 }); k.play('pop', w(14, 'would') + 0.05, { f: 620, gain: 1.3 }); k.play('pop', w(14, 'would') + 0.15, { f: 420, gain: 1.3 }); clack(w(14, 'yes') - 0.05, 0.5);
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.CUTS_ = CUT;
})();
