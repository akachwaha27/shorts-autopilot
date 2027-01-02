// ===== Halftone Dossier (Lemo-Opuscar style guide; our own canvas code): "Why did scientists give chickens fake tails?"
// Manila case-file paper, sepia-black ink, teal overprint dots, mustard highlight, vermilion stamps; a chicken in a Velcro
// coat with a clay-and-stick tail, a T. rex shadow, x-ray thigh windows, redacted CASE 2. No neon, no glow, no gradients
// except the paper's own mottling. Facts: Grossi et al., PLoS ONE 2014 (PMC3915051); 2015 Ig Nobel Prize in Biology.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2, D2R = Math.PI / 180;
  try { ['400 60px "Alfa Slab One"', '400 60px "Archivo Black"', '500 40px "DM Mono"', '700 40px "Fredoka"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%:-=×,.°#·~✓')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":2.82,"text":"Why would you strap a fake tail to a chicken's butt?","words":[["why",0.25],["would",0.44],["you",0.76],["strap",0.96],["a",1.28],["fake",1.34],["tail",1.6],["to",1.86],["a",1.98],["chickens",2.05],["butt",2.56]]},{"s":3.29,"e":6.89,"text":"Scientists did. A stick, some clay, and a tiny Velcro coat.","words":[["scientists",3.29],["did",4.09],["a",4.33],["stick",4.41],["some",4.81],["clay",5.13],["and",5.45],["a",5.69],["tiny",5.77],["velcro",6.09],["coat",6.57]]},{"s":7.0,"e":9.04,"text":"And a second group? Classified.","words":[["and",7.0],["a",7.25],["second",7.33],["group",7.82],["classified",8.22]]},{"s":10.02,"e":10.87,"text":"The reason?","words":[["the",10.02],["reason",10.3]]},{"s":11.44,"e":14.93,"text":"Birds are living dinosaurs, but they lost the heavy tail.","words":[["birds",11.44],["are",11.82],["living",12.04],["dinosaurs",12.5],["but",13.18],["they",13.41],["lost",13.71],["the",14.02],["heavy",14.24],["tail",14.62]]},{"s":15.03,"e":18.56,"text":"And a chicken's weight sits up front, so it walks from the knees.","words":[["and",15.03],["a",15.24],["chickens",15.31],["weight",15.87],["sits",16.3],["up",16.58],["front",16.72],["so",17.07],["it",17.22],["walks",17.36],["from",17.71],["the",17.99],["knees",18.2]]},{"s":19.22,"e":21.77,"text":"T. rex had a huge tail to balance it.","words":[["t",19.22],["rex",19.31],["had",19.59],["a",19.88],["huge",19.97],["tail",20.35],["to",20.73],["balance",20.92],["it",21.58]]},{"s":22.45,"e":27.56,"text":"In a 2014 study, scientists in Chile gave chicks a tail from two days old.","words":[["in",22.45],["a",22.62],["2014",22.71],["study",23.07],["scientists",23.51],["in",24.39],["chile",24.56],["gave",25.01],["chicks",25.36],["a",25.89],["tail",25.98],["from",26.33],["two",26.68],["days",26.94],["old",27.3]]},{"s":27.73,"e":32.09,"text":"Twelve weeks later, the tailed chickens stood with their thighs more upright.","words":[["twelve",27.73],["weeks",28.14],["later",28.48],["the",28.82],["tailed",29.03],["chickens",29.43],["stood",29.98],["with",30.32],["their",30.59],["thighs",30.93],["more",31.34],["upright",31.61]]},{"s":32.19,"e":34.64,"text":"And swung them almost three times as far.","words":[["and",32.19],["swung",32.41],["them",32.78],["almost",33.08],["three",33.52],["times",33.9],["as",34.27],["far",34.41]]},{"s":35.41,"e":38.98,"text":"They walked from the hips, like scientists think dinosaurs did.","words":[["they",35.41],["walked",35.68],["from",36.09],["the",36.37],["hips",36.57],["like",36.85],["scientists",37.12],["think",37.81],["dinosaurs",38.15],["did",38.77]]},{"s":39.57,"e":40.89,"text":"Now the twist.","words":[["now",39.57],["the",39.93],["twist",40.29]]},{"s":41.1,"e":44.23,"text":"Other chicks carried the same weight, right on their hips.","words":[["other",41.1],["chicks",41.43],["carried",41.83],["the",42.3],["same",42.5],["weight",42.76],["right",43.16],["on",43.5],["their",43.63],["hips",43.96]]},{"s":44.4,"e":45.75,"text":"No dino walk.","words":[["no",44.4],["dino",44.67],["walk",45.21]]},{"s":46.03,"e":47.82,"text":"It had to hang out behind.","words":[["it",46.03],["had",46.21],["to",46.48],["hang",46.66],["out",47.01],["behind",47.28]]},{"s":48.16,"e":51.04,"text":"The study even won an Ig Nobel Prize.","words":[["the",48.16],["study",48.46],["even",48.95],["won",49.35],["an",49.65],["ig",49.85],["nobel",50.05],["prize",50.55]]},{"s":51.86,"e":54.72,"text":"So which animal should try a dino tail next?","words":[["so",51.86],["which",52.02],["animal",52.43],["should",52.92],["try",53.41],["a",53.66],["dino",53.74],["tail",54.07],["next",54.4]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 0.65).toFixed(2);
  const CUT = {
    kit: P[1].s - 0.12, tease: P[2].s - 0.1, reason: P[3].s - 0.15, dinos: P[4].s - 0.12, front: P[5].s - 0.1, trex: P[6].s - 0.15,
    chile: P[7].s - 0.15, grow: P[8].s - 0.12, swing: P[9].s - 0.08, dino: P[10].s - 0.15, twist: P[11].s - 0.15, weight: P[12].s - 0.12,
    nodino: P[13].s - 0.12, behind: P[14].s - 0.12, ig: P[15].s - 0.15, next: P[16].s - 0.15, loop: DURATION - 0.55,
  };
  const C = {
    paper: '#efe4c8', paperL: '#f7efdc', paperD: '#ddcfae', ink: '#2a211d', teal: '#2e7d86', tealL: '#8fbfc0', mustard: '#e2a63a', red: '#d2452f',
    hen: '#fbf6e9', henD: '#e6dcc6', comb: '#d2452f', beak: '#e2a63a', leg: '#e2a63a', clay: '#c98a4b', stick: '#c9a06a', coat: '#2e7d86',
    lead: '#77716b', chick: '#f1c94c', bone: '#f7efdc', pig: '#e59a9a', cat: '#9a8f84', peng: '#2a211d',
  };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, d = 0.36) => (t <= a ? 0 : H.ease.back(ph(t, a, a + d)));
  const at = (ctx, x, y, s, r, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r || 0); if (Array.isArray(s)) ctx.scale(s[0], s[1]); else ctx.scale(s, s); fn(); ctx.restore(); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const line = (ctx, pts, lw, col, cap = 'round') => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.stroke(); };
  const rrp = (ctx, x, y, a, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, a, h, r); };
  const F = { slab: (s) => `400 ${s}px "Alfa Slab One"`, blk: (s) => `400 ${s}px "Archivo Black"`, mono: (s) => `500 ${s}px "DM Mono"`, fat: (s) => `700 ${s}px "Fredoka"` };
  const measure = (ctx, s, f) => { ctx.save(); ctx.font = f; const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const text = (ctx, s, x, y, f, col, align = 'center', base = 'middle') => { ctx.save(); ctx.font = f; ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = base; ctx.fillText(s, x, y); ctx.restore(); };
  let BASE = null; const scr = (ctx, fn) => { ctx.save(); ctx.setTransform(BASE); fn(); ctx.restore(); };
  let NOW = 0; // boil clock
  const boil = (seed) => { const k = Math.floor(NOW * 10) + seed * 7; const r = H.rng(k * 13 + 5); return [(r() - 0.5) * 3.2, (r() - 0.5) * 3.2]; };

  // ---------- print materials ----------
  const PAT = {};
  function dotPat(ctx, step, rr, col, ang = 15) { const key = step + '|' + rr + '|' + col + '|' + ang; if (!PAT[key]) { const c = document.createElement('canvas'); c.width = c.height = step; const g = c.getContext('2d'); g.fillStyle = col;
      g.beginPath(); g.arc(step / 2, step / 2, rr, 0, TAU); g.fill(); const p = ctx.createPattern(c, 'repeat'); p.setTransform(new DOMMatrix().rotate(ang)); PAT[key] = p; } return PAT[key]; }
  // halftone field: a rotated grid of dots whose radius follows dens(x,y) in 0..1 (screen or local coords of the current transform)
  function dots(ctx, x0, y0, x1, y1, step, ang, dens, col, k = 0.68) { const a = ang * D2R, ca = Math.cos(a), sa = Math.sin(a), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.hypot(x1 - x0, y1 - y0) / 2 + step;
    ctx.beginPath(); for (let u = -R; u <= R; u += step) for (let v = -R; v <= R; v += step) { const x = cx + u * ca - v * sa, y = cy + u * sa + v * ca; if (x < x0 - step || x > x1 + step || y < y0 - step || y > y1 + step) continue;
      const d = dens(x, y); if (d <= 0.02) continue; const r = Math.min(d, 1) * step * k; ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU); } ctx.fillStyle = col; ctx.fill(); }
  const radial = (cx, cy, r0, r1, inv) => (x, y) => { const d = H.clamp((Math.hypot(x - cx, y - cy) - r0) / (r1 - r0)); return inv ? 1 - d : d; };
  const edge = (m, p = 1) => (x, y) => { const d = Math.min(x, W - x, y, HH - y) / m; return Math.pow(H.clamp(1 - d), p); };
  // a shape: flat fill + heavy ink outline + a dot-shade crescent (the shape minus itself shifted up-left), boiled
  function S(ctx, pathFn, fill, o = {}) { const b = o.noBoil ? [0, 0] : boil(o.seed || 0); ctx.save(); ctx.translate(b[0], b[1]);
    pathFn(); ctx.fillStyle = fill; ctx.fill(); if (o.shade !== false) { ctx.save(); pathFn(); ctx.clip(); ctx.translate(o.sx ?? 22, o.sy ?? -22); ctx.beginPath(); ctx.rect(-4000, -4000, 8000, 8000); pathFn(true); ctx.fillStyle = dotPat(ctx, o.step || 13, o.dr || 4.6, o.shadeCol || 'rgba(42,33,29,0.55)'); ctx.fill('evenodd'); ctx.restore(); }
    if (o.lw !== 0) { pathFn(); ctx.lineWidth = o.lw || 7; ctx.strokeStyle = o.ink || C.ink; ctx.lineJoin = 'round'; ctx.stroke(); } ctx.restore(); }
  const Sell = (ctx, x, y, rx, ry, rot, fill, o) => S(ctx, () => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(1, rx), Math.max(1, ry), rot || 0, 0, TAU); }, fill, o);
  const Spoly = (ctx, pts, fill, o) => S(ctx, () => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); }, fill, o);
  const Srr = (ctx, x, y, a, h, r, fill, o) => S(ctx, () => rrp(ctx, x, y, a, h, r), fill, o);
  let PAPER = null, GR = null;
  function paperTex() { if (PAPER) return PAPER; PAPER = H.layer(W, HH); const g = PAPER.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, HH);
    const sm = H.layer(54, 96), sg = sm.getContext('2d'), id = sg.createImageData(54, 96), r = H.rng(41); for (let i = 0; i < id.data.length; i += 4) { const v = 236 + r() * 19; id.data[i] = v; id.data[i + 1] = v - 2; id.data[i + 2] = v - 9; id.data[i + 3] = 255; } sg.putImageData(id, 0, 0);
    g.imageSmoothingEnabled = true; g.globalAlpha = 0.7; g.drawImage(sm, 0, 0, W, HH); g.globalAlpha = 1;
    const id2 = g.getImageData(0, 0, W, HH), d = id2.data, r2 = H.rng(77); for (let i = 0; i < d.length; i += 4) { const n = (r2() - 0.5) * 14; d[i] += n; d[i + 1] += n; d[i + 2] += n - 2; } g.putImageData(id2, 0, 0);
    const v = g.createRadialGradient(540, 960, 500, 540, 960, 1250); v.addColorStop(0, 'rgba(255,255,255,0)'); v.addColorStop(1, 'rgba(120,96,60,0.28)'); g.fillStyle = v; g.fillRect(0, 0, W, HH);
    g.fillStyle = 'rgba(120,96,60,0.08)'; g.fillRect(0, 958, W, 3); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(0, 962, W, 2); return PAPER; }
  function grain(ctx, t) { const f = Math.floor(t * 15), r = H.rng(900 + f); ctx.save(); for (let i = 0; i < 260; i++) { ctx.fillStyle = i % 5 ? 'rgba(247,239,220,0.8)' : 'rgba(42,33,29,0.55)'; const s = 1 + r() * 2.4; ctx.fillRect(r() * W, r() * HH, s, s); } ctx.restore(); }
  // page grounds: paper + one or two halftone layers (edge crowd / radial halo), overprinted
  function ground(ctx, t, o = {}) { ctx.fillStyle = o.bg || C.paper; ctx.fillRect(-300, -300, W + 600, HH + 600);
    if (o.halo) dots(ctx, -100, -100, W + 100, HH + 100, o.step || 24, o.ang ?? 45, radial(o.halo[0], o.halo[1], o.halo[2], o.halo[3], !!o.inv), o.col || C.tealL, 0.7);
    if (o.edge !== false) dots(ctx, -100, -100, W + 100, HH + 100, 22, 15, edge(o.em || 260, 1.4), o.col2 || 'rgba(46,125,134,0.55)', 0.7); }
  function chart(ctx, x0, x1, y0, y1, n, col = 'rgba(42,33,29,0.5)') { for (let i = 0; i <= n; i++) { const y = H.lerp(y1, y0, i / n); line(ctx, [[x0, y], [x1, y]], i % 2 ? 3 : 6, col, 'butt'); if (i % 2 === 0) text(ctx, String(i * 10), x0 + 10, y - 18, F.mono(30), col, 'left'); } }
  // heavy slab headline with a misregistered teal shadow (multiply)
  function headline(ctx, s, x, y, size, k = 1, col = C.ink, sh = C.teal, align = 'left') { if (k <= 0.01) return; let z = size; while (measure(ctx, s, F.slab(z)) > W - 110) z -= 4; ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.2);
    const n = s.length, wAll = measure(ctx, s, F.slab(z)); let xx = align === 'center' ? x - wAll / 2 : x; ctx.font = F.slab(z); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    for (let i = 0; i < n; i++) { const ch = s[i], cw = ctx.measureText(ch).width, kk = H.clamp(k * 1.6 - i * 0.05), dy = (1 - H.ease.back(kk)) * 60; if (kk > 0) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = sh; ctx.fillText(ch, xx + 8, y + 8 + dy); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = col; ctx.fillText(ch, xx, y + dy); } xx += cw; }
    ctx.restore(); }
  // rubber stamp: double rounded rect, rough ink (dot mask eats the edge), slam from 2.6x
  function stamp(ctx, s, x, y, k, o = {}) { if (k <= 0.01) return; const col = o.col || C.red, sz = o.size || 92; let z = sz; while (measure(ctx, s, F.blk(z)) + 90 > (o.max || W - 120)) z -= 3;
    const sc = k < 1 ? H.lerp(2.6, 1, H.ease.in(Math.min(1, k * 1.1))) : 1 + 0.04 * Math.sin(k * 20) * Math.exp(-k * 3);
    at(ctx, x, y, sc, o.rot ?? -0.12, () => { const wd = measure(ctx, s, F.blk(z)) + 80, h = z * 1.55; ctx.globalAlpha = 0.93 * Math.min(1, k * 2);
      if (o.plate) { rrp(ctx, -wd / 2, -h / 2, wd, h, 22); ctx.fillStyle = 'rgba(247,239,220,0.9)'; ctx.fill(); }
      rrp(ctx, -wd / 2, -h / 2, wd, h, 22); ctx.lineWidth = 12; ctx.strokeStyle = col; ctx.stroke(); rrp(ctx, -wd / 2 + 16, -h / 2 + 16, wd - 32, h - 32, 12); ctx.lineWidth = 5; ctx.stroke();
      text(ctx, s, 0, 4, F.blk(z), col); ctx.globalCompositeOperation = 'destination-out'; ctx.globalAlpha = 0.5; ctx.fillStyle = dotPat(ctx, 9, 2.1, '#000', 33); ctx.fillRect(-wd / 2 - 10, -h / 2 - 10, wd + 20, h + 20); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; }); }
  function tag(ctx, s, x, y, k, o = {}) { if (k <= 0.01) return; const z = o.size || 48, f = o.font === 'mono' ? F.mono(z) : F.blk(z), wd = measure(ctx, s, f) + z * 1.0, h = z * 1.55; if (!o.free) x = H.clamp(x, wd / 2 + 44, W - wd / 2 - 44);
    at(ctx, x, y, H.ease.back(Math.min(1, k)), o.rot || 0, () => { rrp(ctx, -wd / 2 + 8, -h / 2 + 8, wd, h, 14); ctx.fillStyle = o.shadow || C.teal; ctx.fill(); rrp(ctx, -wd / 2, -h / 2, wd, h, 14); ctx.fillStyle = o.bg || C.paperL; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); text(ctx, s, 0, 3, f, o.col || C.ink); }); }
  function bigNum(ctx, s, x, y, size, k, col = C.mustard, rot = -0.05) { if (k <= 0.01) return; at(ctx, x, y, H.ease.back(Math.min(1, k)), rot, () => { ctx.font = F.slab(size); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = C.teal; ctx.globalCompositeOperation = 'multiply'; ctx.fillText(s, 12, 12); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = col; ctx.fillText(s, 0, 0);
      ctx.save(); ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = dotPat(ctx, 18, 5.5, 'rgba(42,33,29,0.35)', 45); ctx.fillRect(-size * 3, -size, size * 6, size * 2); ctx.restore();
      ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.strokeText(s, 0, 0); }); }
  function arrow(ctx, x0, y0, x1, y1, k, col = C.red, lw = 16) { if (k <= 0.01) return; const xe = H.lerp(x0, x1, k), ye = H.lerp(y0, y1, k), a = Math.atan2(ye - y0, xe - x0); line(ctx, [[x0, y0], [xe, ye]], lw + 8, C.ink); line(ctx, [[x0, y0], [xe, ye]], lw, col);
    ctx.beginPath(); ctx.moveTo(xe + Math.cos(a) * 34, ye + Math.sin(a) * 34); ctx.lineTo(xe + Math.cos(a + 2.4) * 36, ye + Math.sin(a + 2.4) * 36); ctx.lineTo(xe + Math.cos(a - 2.4) * 36, ye + Math.sin(a - 2.4) * 36); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); }
  function com(ctx, x, y, r, k = 1) { if (k <= 0.01) return; at(ctx, x, y, H.ease.back(Math.min(1, k)), 0, () => { circle(ctx, 0, 0, r + 6, C.ink); for (let q = 0; q < 4; q++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, q * Math.PI / 2, (q + 1) * Math.PI / 2); ctx.closePath(); ctx.fillStyle = q % 2 ? C.ink : C.mustard; ctx.fill(); } }); }
  function tickMark(ctx, x, y, r, k) { if (k <= 0.01) return; at(ctx, x, y, H.ease.back(Math.min(1, k)), 0, () => { circle(ctx, 0, 0, r + 6, C.ink); circle(ctx, 0, 0, r, C.teal); line(ctx, [[-r * 0.45, 0], [-r * 0.1, r * 0.35], [r * 0.5, -r * 0.38]], r * 0.24, C.paperL); }); }
  function crossMark(ctx, x, y, r, k) { if (k <= 0.01) return; at(ctx, x, y, H.lerp(1.7, 1, Math.min(1, k)), 0, () => { ctx.globalAlpha = Math.min(1, k * 1.6); line(ctx, [[-r, -r], [r, r]], r * 0.36, C.ink); line(ctx, [[r, -r], [-r, r]], r * 0.36, C.ink); line(ctx, [[-r, -r], [r, r]], r * 0.22, C.red); line(ctx, [[r, -r], [-r, r]], r * 0.22, C.red); ctx.globalAlpha = 1; }); }
  function qmark(ctx, x, y, size, k, col = C.mustard) { bigNum(ctx, '?', x, y, size, k, col, 0.08); }
  function hud(ctx, t, n, dark) { const col = dark ? C.paperL : C.ink; text(ctx, 'CASE 2014-CL · EXHIBIT ' + n, 60, 196, F.mono(30), col, 'left'); if (Math.floor(t * 2) % 2 === 0) circle(ctx, 912, 196, 11, C.red); text(ctx, 'REC', 934, 197, F.mono(30), col, 'left'); }

  // ---------- the chicken (side view, facing right; origin = ground under the hip; ~660 tall at s=1) ----------
  // o: walk (cycles per s), mode 'knee'|'hip', tail (fake tail), coat, weight (lead block on the hips), xray 0..1, face, tilt, ph0, chick
  function ik2(ax, ay, bx, by, l1, l2, bend) { let dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy); const m = l1 + l2 - 0.5; if (d > m) { dx *= m / d; dy *= m / d; d = m; } const a = Math.atan2(dy, dx), c = H.clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), e = a + bend * Math.acos(c); return [ax + Math.cos(e) * l1, ay + Math.sin(e) * l1, ax + dx, ay + dy]; }
  function legPose(t, o, i) { const sp = o.walk || 0, u = ((t * sp + (o.ph0 || 0)) * TAU + i * Math.PI) % TAU, hip = o.mode === 'hip';
    const mean = hip ? 52 : 63, amp = sp ? (hip ? 22 : 7.5) : 0, aV = (mean + amp * Math.cos(u)) * D2R; // femur angle from vertical, forward +
    const stride = sp ? (hip ? 120 : 92) : 0, fx = 40 + stride * Math.cos(u), fy = sp && Math.sin(u) < 0 ? 46 * Math.sin(u) : 0; return { aV, fx, fy, u }; }
  function chicken(ctx, x, y, s, t, o = {}) { const sd = o.seed || 0; at(ctx, x, y, s, o.tilt || 0, () => { ctx.save(); if (o.flip) ctx.scale(-1, 1);
    const bob = o.walk ? -7 * Math.abs(Math.sin((t * o.walk + (o.ph0 || 0)) * TAU)) : Math.sin(t * 2.2 + sd) * 3, Hx = 0, Hy = -250 + bob, br = 1 + 0.012 * Math.sin(t * 2.6 + sd);
    const legs = [0, 1].map((i) => { const L = legPose(t, o, i), Kx = Hx + 100 * Math.sin(L.aV), Ky = Hy + 100 * Math.cos(L.aV), [Ax, Ay, Fx, Fy] = ik2(Kx, Ky, L.fx, L.fy - 4, 135, 112, -1); return { Kx, Ky, Ax, Ay, Fx, Fy, L }; });
    const drawLeg = (g, far) => { const c = far ? '#c98f2e' : C.leg; line(ctx, [[g.Ax, g.Ay], [g.Fx, g.Fy]], 30, C.ink); line(ctx, [[g.Ax, g.Ay], [g.Fx, g.Fy]], 18, c);
      [[70, 6], [52, -10], [58, 16], [-34, 4]].forEach(([l, a]) => line(ctx, [[g.Fx, g.Fy], [g.Fx + l, g.Fy + a * 0.3]], 13, C.ink)); [[70, 6], [52, -10], [58, 16], [-34, 4]].forEach(([l, a]) => line(ctx, [[g.Fx, g.Fy], [g.Fx + l * 0.95, g.Fy + a * 0.3]], 6, c));
      { const a = Math.atan2(g.Ay - g.Ky, g.Ax - g.Kx), nx = -Math.sin(a), ny = Math.cos(a); Spoly(ctx, [[g.Kx + nx * 52, g.Ky + ny * 52], [g.Ax + nx * 17, g.Ay + ny * 17], [g.Ax - nx * 17, g.Ay - ny * 17], [g.Kx - nx * 52, g.Ky - ny * 52]], far ? C.henD : C.hen, { seed: (o.seed || 0) + (far ? 30 : 31), shade: false, lw: 6 }); circle(ctx, g.Kx, g.Ky, 46, far ? C.henD : C.hen); } };
    // far leg
    drawLeg(legs[1], true);
    // fake tail behind the body (clay cone + stick), wobbling with the step
    if (o.tail) { const tw = Math.sin(t * (o.walk || 0.7) * TAU * 2) * 0.05 + Math.sin(t * 1.3 + sd) * 0.02, tl = o.tailLen || 1; at(ctx, -175, -372 + bob, 1, 0.62 + tw, () => {
        Srr(ctx, -430 * tl, -9, 430 * tl, 18, 9, C.stick, { seed: sd + 3, lw: 6, shade: false }); line(ctx, [[-420 * tl, -2], [-40, -2]], 3, '#a57d4d');
        Spoly(ctx, [[30, -58], [-150, -20], [-150, 20], [30, 58]], C.clay, { seed: sd + 4, step: 11, dr: 3.6 }); }); }
    // real tail feathers
    const tf = Math.sin(t * 3.1 + sd) * 0.05; at(ctx, -150, -420 + bob, 1, tf, () => { [[-0.5, 1.0], [-0.9, 0.9], [-1.25, 0.8]].forEach(([a, l], i) => Sell(ctx, Math.cos(a + Math.PI) * 90 * l, Math.sin(a + Math.PI) * 90 * l, 95 * l, 30, a, i === 1 ? C.henD : C.hen, { seed: sd + 5 + i, shade: false, lw: 6 })); });
    // body
    at(ctx, 0, bob, [br, 1 / br], 0, () => {
      Sell(ctx, 18, -362, 205, 152, -0.2, C.hen, { seed: sd, sx: -26, sy: -30, shadeCol: 'rgba(42,33,29,0.3)' });
      // neck + head
      Spoly(ctx, [[110, -430], [170, -560], [250, -560], [230, -420], [190, -340]], C.hen, { seed: sd + 1, shade: false, lw: 0 });
      line(ctx, [[110, -430], [170, -555]], 7, C.ink); line(ctx, [[235, -560], [232, -430]], 7, C.ink);
      const hx = 205, hy = -590, nod = o.walk ? Math.sin((t * o.walk + (o.ph0 || 0)) * TAU * 2) * 10 : Math.sin(t * 1.7 + sd) * 4;
      at(ctx, hx + nod, hy, 1, (o.look || 0) * 0.15, () => {
        [[-30, -62, 22], [0, -74, 26], [32, -64, 22]].forEach(([cx, cy, r], i) => Sell(ctx, cx, cy, r, r * 1.1, 0, C.comb, { seed: sd + 8 + i, shade: false, lw: 6 }));
        Sell(ctx, 0, 0, 70, 66, 0, C.hen, { seed: sd + 2, sx: -16, sy: -16, shadeCol: 'rgba(42,33,29,0.25)' });
        Spoly(ctx, [[58, -18], [112, 2], [58, 20]], C.beak, { seed: sd + 11, shade: false, lw: 6 }); line(ctx, [[60, 2], [100, 2]], 4, C.ink);
        Sell(ctx, 52, 48, 17, 28, 0.2, C.comb, { seed: sd + 12, shade: false, lw: 6 });
        const f = o.face || 'calm', blink = f !== 'wide' && ((t + sd * 0.7 + 1.3) % 3.2) < 0.11 && t > 0.2;
        if (f === 'happy') { ctx.beginPath(); ctx.arc(22, -8, 17, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; ctx.stroke(); }
        else if (blink) line(ctx, [[6, -8], [40, -8]], 8, C.ink);
        else { const er = f === 'wide' ? 24 : 17; if (f === 'wide') circle(ctx, 22, -8, er + 10, C.paperL); circle(ctx, 22, -8, er, C.ink); circle(ctx, 28, -14, 5.5, C.paperL); circle(ctx, 16, -2, 2.5, C.paperL);
          if (f === 'squint') line(ctx, [[0, -30], [44, -22]], 8, C.ink); if (f === 'worried') line(ctx, [[2, -34], [44, -40]], 8, C.ink); }
      });
      // coat: a teal fabric vest over the back and hips with a mustard Velcro strap
      if (o.coat) { ctx.save(); ctx.beginPath(); ctx.ellipse(18, -362, 205, 152, -0.2, 0, TAU); ctx.clip(); S(ctx, () => { ctx.beginPath(); ctx.moveTo(-220, -520); ctx.lineTo(70, -530); ctx.quadraticCurveTo(110, -380, 40, -220); ctx.lineTo(-240, -220); ctx.closePath(); }, C.coat, { seed: sd + 14, step: 12, dr: 4 });
        line(ctx, [[-10, -520], [10, -225]], 24, C.ink); line(ctx, [[-10, -520], [10, -225]], 14, C.mustard); for (let k = 0; k < 6; k++) line(ctx, [[-14 + k * 0.7, -500 + k * 48], [14 + k * 0.7, -500 + k * 48]], 3, C.ink); ctx.restore(); }
      // wing
      S(ctx, () => { ctx.beginPath(); ctx.ellipse(-10, -372, 128, 74, -0.18, 0, TAU); }, o.coat ? C.hen : C.hen, { seed: sd + 6, sx: -12, sy: -14, shadeCol: 'rgba(42,33,29,0.28)' });
      for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(-80 + k * 50, -338 + k * 4, 30, 0.2, Math.PI - 0.2); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke(); }
      // lead weight on the hips
      if (o.weight) { Srr(ctx, -150, -560, 190, 120, 14, C.lead, { seed: sd + 15, step: 12, dr: 4 }); text(ctx, 'LEAD', -55, -500, F.blk(40), C.paperL); line(ctx, [[-160, -470], [-120, -250]], 16, C.ink); line(ctx, [[30, -470], [60, -250]], 16, C.ink); line(ctx, [[-160, -470], [-120, -250]], 9, C.coat); line(ctx, [[30, -470], [60, -250]], 9, C.coat); }
    });
    // near leg
    drawLeg(legs[0], false);
    // x-ray window over the hip: pelvis + femur (the thigh bone) in bone colour on dark ink, teal dots
    const xr = o.xray || 0; if (xr > 0.01) { const R = 175 * xr, cx = 40, cy = -240 + bob; ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = '#24606a'; ctx.fill(); ctx.clip();
      dots(ctx, cx - R, cy - R, cx + R, cy + R, 16, 30, radial(cx, cy, 0, R * 1.2, true), 'rgba(143,191,192,0.55)', 0.6);
      line(ctx, [[Hx - 110, Hy - 60], [Hx - 10, Hy - 20], [Hx + 90, Hy - 70]], 30, C.bone); circle(ctx, Hx, Hy, 26, C.bone);
      const g = legs[0], ang = Math.atan2(g.Ky - Hy, g.Kx - Hx); line(ctx, [[Hx, Hy], [g.Kx, g.Ky]], 30, C.mustard); circle(ctx, Hx, Hy, 20, C.mustard); circle(ctx, g.Kx, g.Ky, 22, C.mustard); line(ctx, [[g.Kx, g.Ky], [H.lerp(g.Kx, g.Ax, 0.8), H.lerp(g.Ky, g.Ay, 0.8)]], 22, C.bone);
      if (o.arc) { ctx.beginPath(); ctx.moveTo(Hx, Hy); ctx.arc(Hx, Hy, 125, 0, ang, ang < 0); ctx.closePath(); ctx.fillStyle = 'rgba(226,166,58,0.55)'; ctx.fill(); line(ctx, [[Hx, Hy], [Hx + 165, Hy]], 6, C.paperL, 'butt');
        if (o.ghostDeg) { const ga = o.ghostDeg * D2R; ctx.save(); ctx.setLineDash([12, 9]); line(ctx, [[Hx, Hy], [Hx + 160 * Math.cos(ga), Hy + 160 * Math.sin(ga)]], 7, C.paperL, 'butt'); ctx.restore(); }
        line(ctx, [[Hx, Hy], [g.Kx, g.Ky]], 30, C.mustard); circle(ctx, Hx, Hy, 20, C.mustard); circle(ctx, g.Kx, g.Ky, 22, C.mustard); }
      if (xr > 0.6) { const lab = (s2, x2, y2) => { ctx.save(); ctx.translate(x2, y2); if (o.flip) ctx.scale(-1, 1); ctx.font = F.blk(30); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.strokeText(s2, 0, 0); ctx.fillStyle = C.paperL; ctx.fillText(s2, 0, 0); ctx.restore(); }; lab('HIP', Hx - 62, Hy - 58); lab('KNEE', g.Kx + 14, g.Ky + 50); }
      ctx.restore(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke(); o._knee = [g.Kx, g.Ky]; o._hip = [Hx, Hy]; o._femurDeg = Math.round(ang / D2R); }
    o._head = [205, -590 + bob]; ctx.restore(); }); }
  function chick(ctx, x, y, s, t, o = {}) { at(ctx, x, y, s, 0, () => { const bob = Math.sin(t * 5) * 4, sd = o.seed || 0;
    [0, 1].forEach((i) => { const u = t * 2.2 * TAU + i * Math.PI, fx = 20 + 30 * Math.cos(u), fy = Math.sin(u) < 0 ? 16 * Math.sin(u) : 0; line(ctx, [[i ? 10 : 30, -70], [fx, fy]], 20, C.ink); line(ctx, [[i ? 10 : 30, -70], [fx, fy]], 10, C.leg); line(ctx, [[fx, fy], [fx + 34, fy]], 10, C.ink); });
    if (o.tail) at(ctx, -100, -150 + bob, 1, 0.55 + Math.sin(t * 6) * 0.06, () => { Srr(ctx, -200, -6, 200, 12, 6, C.stick, { seed: sd + 3, lw: 5, shade: false }); Spoly(ctx, [[14, -30], [-70, -12], [-70, 12], [14, 30]], C.clay, { seed: sd + 4, shade: false, lw: 5 }); });
    Sell(ctx, 0, -150 + bob, 118, 98, 0, C.chick, { seed: sd, sx: -16, sy: -20, shadeCol: 'rgba(42,33,29,0.3)' });
    if (o.coat) { ctx.save(); ctx.beginPath(); ctx.ellipse(0, -150 + bob, 118, 98, 0, 0, TAU); ctx.clip(); Srr(ctx, -130, -260 + bob, 130, 240, 0, C.coat, { seed: sd + 9, shade: false, lw: 5 }); line(ctx, [[-10, -250 + bob], [-10, -60 + bob]], 12, C.mustard); ctx.restore(); }
    Sell(ctx, 80, -250 + bob, 74, 70, 0, C.chick, { seed: sd + 1, sx: -12, sy: -14, shadeCol: 'rgba(42,33,29,0.28)' });
    Spoly(ctx, [[146, -262 + bob], [186, -246 + bob], [146, -230 + bob]], C.beak, { seed: sd + 2, shade: false, lw: 5 });
    const blink = ((t + 0.9) % 2.9) < 0.1 && t > 0.2; if (blink) line(ctx, [[96, -266 + bob], [126, -266 + bob]], 7, C.ink); else { circle(ctx, 110, -266 + bob, 15, C.ink); circle(ctx, 115, -271 + bob, 5, C.paperL); }
    for (let k = 0; k < 3; k++) line(ctx, [[60 + k * 16, -318 + bob], [52 + k * 16, -346 + bob + Math.sin(t * 7 + k) * 6]], 6, C.ink); }); }
  // ---------- T. rex (side view, facing right; origin = ground under the hips; ~1000 long at s=1) ----------
  const REX = [[-70, -430], [60, -470], [150, -520], [230, -560], [330, -560], [400, -520], [410, -470], [350, -455], [360, -430], [300, -420], [220, -420], [180, -380], [130, -330], [60, -300], [-20, -290], [-150, -330], [-330, -370], [-520, -400], [-660, -420], [-560, -445], [-380, -460], [-200, -450]];
  function trex(ctx, x, y, s, t, o = {}) { at(ctx, x, y, s, 0, () => { const sd = o.seed || 20, sp = o.walk || 0, fill = o.fill || C.teal, sil = o.sil;
    const bob = sp ? -8 * Math.abs(Math.sin(t * sp * TAU)) : Math.sin(t * 1.8) * 4, tailW = Math.sin(t * 2 + sd) * 0.03 + (o.tailRot || 0);
    const leg = (i, far) => { const u = (t * sp * TAU + i * Math.PI + (o.ph0 || 0)), a = sp ? (0.18 + 0.38 * Math.cos(u)) : 0.18, Hx = -10, Hy = -330 + bob, Kx = Hx + 170 * Math.sin(a), Ky = Hy + 170 * Math.cos(a), fx = 30 + (sp ? 130 * Math.cos(u) : 0), fy = sp && Math.sin(u) < 0 ? 50 * Math.sin(u) : 0;
      const [Ax, Ay, Fx, Fy] = ik2(Kx, Ky, fx, fy, 150, 90, -1), c = far ? (sil ? fill : '#246870') : fill; line(ctx, [[Hx, Hy], [Kx, Ky]], 96, sil ? fill : C.ink); line(ctx, [[Kx, Ky], [Ax, Ay], [Fx, Fy]], 52, sil ? fill : C.ink); line(ctx, [[Fx, Fy], [Fx + 70, Fy]], 30, sil ? fill : C.ink);
      if (!sil) { line(ctx, [[Hx, Hy], [Kx, Ky]], 82, c); line(ctx, [[Kx, Ky], [Ax, Ay], [Fx, Fy]], 38, c); line(ctx, [[Fx, Fy], [Fx + 64, Fy]], 18, c); } };
    leg(1, true);
    ctx.save(); ctx.translate(0, bob);
    const pts = REX.map(([px, py]) => (px < -150 ? rot(px, py, -150, -360, tailW * (-150 - px) / 500) : [px, py]));
    if (o.noTail) { pts.splice(15, 5, [-180, -330], [-220, -380], [-200, -450]); }
    S(ctx, () => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); }, fill, { seed: sd, step: 14, dr: 5, shadeCol: sil ? 'rgba(42,33,29,0.25)' : 'rgba(42,33,29,0.5)', lw: sil ? 0 : 7, sx: -20, sy: -26 });
    if (!sil) { line(ctx, [[250, -400], [290, -350], [300, -370]], 14, C.ink); line(ctx, [[250, -400], [290, -350], [300, -370]], 7, fill); circle(ctx, 330, -520, 14, C.ink); circle(ctx, 334, -524, 4.5, C.paperL); line(ctx, [[340, -455], [405, -470]], 5, C.ink);
      for (let k = 0; k < 4; k++) line(ctx, [[-60 - k * 90, -442 + k * 6], [-40 - k * 90, -468 + k * 6]], 5, C.ink); }
    ctx.restore(); leg(0, false); }); }
  function rot(px, py, cx, cy, a) { const c = Math.cos(a), s = Math.sin(a), dx = px - cx, dy = py - cy; return [cx + dx * c - dy * s, cy + dx * s + dy * c]; }

  // ---------- small props ----------
  const LL = (pts) => pts.map(([lo, la]) => [(lo + 58) * 14, -(la + 20) * 14]);
  const SA = LL([[-77, 8], [-72, 12], [-62, 11], [-52, 5], [-50, 0], [-44, -2], [-35, -5], [-35, -9], [-39, -15], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-62, -41], [-65, -45], [-68, -50], [-69, -52], [-72, -54], [-75, -50], [-74, -44], [-73, -37], [-71, -30], [-71, -24], [-70, -18], [-76, -14], [-81, -6], [-80, -1], [-78, 2]]);
  const CHILE = LL([[-70, -18], [-71, -24], [-71, -30], [-73, -37], [-74, -44], [-75, -50], [-72, -54], [-69, -52], [-72, -48], [-71.5, -44], [-71, -38], [-70, -33], [-69.5, -28], [-68, -23], [-69, -18]]);
  function southAmerica(ctx, x, y, s, t, k) { at(ctx, x, y, s, 0, () => {
    Spoly(ctx, SA, C.paperL, { seed: 30, step: 12, dr: 3.6, shadeCol: 'rgba(46,125,134,0.45)' });
    Spoly(ctx, CHILE, C.red, { seed: 31, shade: false, lw: 5 });
    const [px, py] = LL([[-70.7, -33.4]])[0], pk = pop(t, k); if (pk > 0.01) at(ctx, px, py, pk * 1.3, 0, () => { circle(ctx, 0, -60, 40, C.ink); circle(ctx, 0, -60, 30, C.mustard); ctx.beginPath(); ctx.moveTo(-26, -42); ctx.lineTo(0, 0); ctx.lineTo(26, -42); ctx.fillStyle = C.ink; ctx.fill(); circle(ctx, 0, -60, 11, C.ink); }); }); }
  function scaleBal(ctx, x, y, s, t, tipA, left, right) { at(ctx, x, y, s, 0, () => { Spoly(ctx, [[-50, 260], [50, 260], [16, -40], [-16, -40]], C.mustard, { seed: 40, shade: false }); Srr(ctx, -150, 250, 300, 40, 16, C.mustard, { seed: 41, shade: false });
    at(ctx, 0, -40, 1, tipA, () => { Srr(ctx, -360, -14, 720, 28, 14, C.mustard, { seed: 42, shade: false }); circle(ctx, 0, 0, 24, C.ink);
      [[-330, left], [330, right]].forEach(([px, fn]) => at(ctx, px, 0, 1, -tipA, () => { line(ctx, [[-120, 220], [0, 0], [120, 220]], 6, C.ink); S(ctx, () => { ctx.beginPath(); ctx.ellipse(0, 226, 150, 32, 0, 0, TAU); }, C.paperD, { seed: 43, shade: false }); fn(); })); }); }); }
  function medal(ctx, x, y, s, t) { at(ctx, x, y, s, Math.sin(t * 2.4) * 0.08, () => { Spoly(ctx, [[-60, -260], [-10, -260], [30, -60], [-20, -60]], C.red, { seed: 50, shade: false, lw: 6 }); Spoly(ctx, [[60, -260], [10, -260], [-30, -60], [20, -60]], C.teal, { seed: 51, shade: false, lw: 6 });
    Sell(ctx, 0, 0, 96, 96, 0, C.mustard, { seed: 52, step: 11, dr: 3.6 }); Sell(ctx, 0, 0, 70, 70, 0, C.mustard, { seed: 53, shade: false, lw: 5 }); text(ctx, 'IG', 0, -16, F.slab(44), C.ink); text(ctx, '2015', 0, 28, F.mono(28), C.ink); }); }
  function frog(ctx, x, y, s, t) { at(ctx, x, y, s, 0, () => { const b = Math.sin(t * 2.3) * 3, G = '#7fa35a'; Sell(ctx, 0, -120, 150, 100, 0, G, { seed: 60 }); Sell(ctx, -60, -10, 60, 26, 0, G, { seed: 61, shade: false, lw: 6 }); Sell(ctx, 60, -10, 60, 26, 0, G, { seed: 62, shade: false, lw: 6 });
    Sell(ctx, 0, -250 + b, 120, 80, 0, G, { seed: 63, shade: false }); [-55, 55].forEach((ex, i) => { Sell(ctx, ex, -320 + b, 40, 40, 0, G, { seed: 64 + i, shade: false, lw: 6 }); circle(ctx, ex, -320 + b, 20, C.ink); circle(ctx, ex + 6, -326 + b, 6, C.paperL); }); ctx.beginPath(); ctx.arc(0, -250 + b, 70, 0.3, Math.PI - 0.3); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); }); }
  function hamster(ctx, x, y, s, t) { at(ctx, x, y, s, 0, () => { const b = Math.sin(t * 3 + 1) * 3, O = '#e6b27a'; Sell(ctx, 0, -160, 150, 140, 0, O, { seed: 65 }); Sell(ctx, 0, -130, 90, 90, 0, C.paperL, { seed: 66, shade: false, lw: 0 }); Sell(ctx, -80, -370 + b, 26, 26, 0, O, { seed: 67, shade: false, lw: 6 }); Sell(ctx, 80, -370 + b, 26, 26, 0, O, { seed: 68, shade: false, lw: 6 });
    Sell(ctx, 0, -300 + b, 110, 90, 0, O, { seed: 69, shade: false }); Sell(ctx, -62, -262 + b, 46, 36, 0, C.paperL, { seed: 76, shade: false, lw: 5 }); Sell(ctx, 62, -262 + b, 46, 36, 0, C.paperL, { seed: 77, shade: false, lw: 5 }); circle(ctx, -80, -370 + b, 16, '#e59a9a'); circle(ctx, 80, -370 + b, 16, '#e59a9a'); circle(ctx, -40, -314 + b, 12, C.ink); circle(ctx, 40, -314 + b, 12, C.ink); [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([sx, sy]) => line(ctx, [[sx * 30, -276 + b], [sx * 110, -284 + b + sy * 16]], 3, C.ink)); Sell(ctx, 0, -280 + b, 12, 9, 0, '#d9807f', { seed: 75, shade: false, lw: 3 }); line(ctx, [[-16, -258 + b], [0, -250 + b], [16, -258 + b]], 5, C.ink); }); }
  function penguin(ctx, x, y, s, t) { at(ctx, x, y, s, Math.sin(t * 3) * 0.04, () => { Sell(ctx, 0, -230, 120, 220, 0, C.peng, { seed: 70, shade: false }); Sell(ctx, 0, -190, 80, 170, 0, C.paperL, { seed: 71, shade: false, lw: 0 }); circle(ctx, -30, -360, 14, C.paperL); circle(ctx, 30, -360, 14, C.paperL); circle(ctx, -28, -360, 7, C.ink); circle(ctx, 32, -360, 7, C.ink);
    Spoly(ctx, [[-22, -330], [22, -330], [0, -296]], C.mustard, { seed: 72, shade: false, lw: 5 }); Sell(ctx, -40, 0, 40, 14, 0, C.mustard, { seed: 73, shade: false, lw: 5 }); Sell(ctx, 40, 0, 40, 14, 0, C.mustard, { seed: 74, shade: false, lw: 5 }); }); }
  function stickTail(ctx, x, y, s, a, t) { at(ctx, x, y, s, a + Math.sin(t * 4) * 0.05, () => { Srr(ctx, -300, -8, 300, 16, 8, C.stick, { seed: 80, lw: 5, shade: false }); Spoly(ctx, [[20, -40], [-100, -14], [-100, 14], [20, 40]], C.clay, { seed: 81, shade: false, lw: 5 }); }); }
  function cam(ctx, t, a, b, o = {}) { const u = EI(t, a, b); let z = H.lerp(o.z0 ?? 1.0, o.z1 ?? 1.06, u); (o.punch || []).forEach((p) => { z *= 1 + (o.pk || 0.06) * EO(t, p - 0.04, p + 0.12) * (1 - 0.7 * ph(t, p + 0.3, p + 1)); });
    const sh = o.shake ? o.shake(t) : 0, cx = H.clamp(o.cx ?? 540, 540 / z, W - 540 / z), cy = H.clamp(o.cy ?? 960, 960 / z, HH - 960 / z);
    ctx.translate(540 + H.lerp(0, o.dx || 0, u) + Math.sin(t * 1.3) * 7 + sh * Math.sin(t * 61), 960 + H.lerp(0, o.dy || 0, u) + Math.cos(t * 1.1) * 6 + sh * Math.cos(t * 53)); ctx.rotate(Math.sin(t * 0.8) * 0.005 + (o.tilt || 0)); ctx.scale(z, z); ctx.translate(-cx, -cy); }
  const shakeAt = (p, amp = 14) => (tt) => amp * (tt < p ? 0 : Math.pow(1 - ph(tt, p, p + 0.5), 2));
  let FLASH = 0; const flash = (t, p, m = 0.5) => { FLASH = Math.max(FLASH, t >= p ? m * (1 - ph(t, p, p + 0.3)) : 0); };

  // ---------- scenes ----------
  const Sc = {};
  Sc.hook = (ctx, t, txt = true, lt = t) => { // frame 0: the mugshot. A chicken in a teal Velcro coat with a clay-and-stick tail, walking in place against a height chart
    ground(ctx, t, { halo: [560, 900, 120, 760], col: 'rgba(143,191,192,0.9)' }); cam(ctx, lt, 0, CUT.kit, { z0: 1.03, z1: 1.12, cy: 1060, cx: 590, punch: txt ? [w(0, 'tail'), w(0, 'butt')] : [] });
    chart(ctx, 60, 1020, 620, 1470, 8);
    line(ctx, [[-50, 1470], [1130, 1470]], 8, C.ink); ctx.fillStyle = 'rgba(42,33,29,0.12)'; ctx.fillRect(-50, 1474, 1200, 700);
    chicken(ctx, 660, 1470, 1.25, t, { tail: true, coat: true, tailLen: 0.82, walk: 0.9, face: txt && lt > w(0, 'butt') - 0.1 ? 'wide' : 'calm', seed: 1 });
    tag(ctx, 'GALLUS GALLUS · TAIL: FAKE', 560, 1545, 1, { font: 'mono', size: 38, bg: C.paperL });
    if (txt) flash(lt, w(0, 'butt') - 0.05, 0.45);
    scr(ctx, () => { hud(ctx, t, 'A'); if (txt) { const ko = 1 - ph(lt, 1.5, 1.7); if (ko > 0.01) { ctx.globalAlpha = ko; headline(ctx, "IT'S FOR", 70, 330, 150, 1); headline(ctx, 'SCIENCE', 70, 480, 170, 1, C.ink, C.red); ctx.globalAlpha = 1; } } });
  };
  Sc.kit = (ctx, t) => { // scientists did: a file slams down; exhibits 1-3 (stick, clay, a tiny Velcro coat)
    ground(ctx, t, { halo: [540, 1000, 200, 900], col: 'rgba(226,166,58,0.55)', ang: 30 });
    const ks = w(1, 'stick'), kc = w(1, 'clay'), kv = w(1, 'velcro'), coat = t > w(1, 'coat') - 0.1;
    cam(ctx, t, CUT.kit, CUT.tease, coat ? { z0: 1.3, z1: 1.38, cy: 1110, cx: 540 } : { z0: 1.0, z1: 1.05, cy: 960, punch: [w(1, 'did'), ks, kc, kv] });
    const fk = EO(t, CUT.kit - 0.05, CUT.kit + 0.25); at(ctx, 540, H.lerp(-400, 980, fk), 1, -0.03, () => { Srr(ctx, -470, -620, 940, 1240, 20, '#d9b77a', { seed: 90, step: 14, dr: 4 }); Srr(ctx, -430, -690, 300, 90, 16, '#d9b77a', { seed: 91, shade: false }); Srr(ctx, -420, -580, 840, 1160, 10, C.paperL, { seed: 92, shade: false, lw: 4 });
      text(ctx, '2014 STUDY · EXHIBITS', -380, -520, F.mono(38), C.ink, 'left');
      [[ks, -200, -270, '1'], [kc, 210, -270, '2'], [kv, 0, 170, '3']].forEach(([k0, x, y, n], i) => { const k = pop(t, k0 - 0.12); bigNum(ctx, n, x - 120, y - 110, 150, Math.max(0.35, k) * (k > 0.01 ? 1 : 0.35), C.mustard);
        ctx.save(); ctx.setLineDash([18, 12]); rrp(ctx, x - 170, y - 170, 340, 340, 24); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(42,33,29,0.5)'; ctx.stroke(); ctx.restore();
        if (k > 0.01) at(ctx, x, y, H.ease.back(Math.min(1, k)), 0, () => { if (i === 0) { at(ctx, 0, 0, 1, -0.7, () => { Srr(ctx, -150, -10, 300, 20, 10, C.stick, { seed: 93, lw: 6, shade: false }); }); }
          else if (i === 1) { S(ctx, () => { ctx.beginPath(); ctx.moveTo(-100, 60); ctx.bezierCurveTo(-130, -40, -40, -110, 20, -80); ctx.bezierCurveTo(110, -60, 130, 40, 90, 70); ctx.closePath(); }, C.clay, { seed: 94, step: 11, dr: 3.6 }); circle(ctx, -20, -10, 8, 'rgba(42,33,29,0.35)'); circle(ctx, 30, 20, 6, 'rgba(42,33,29,0.35)'); }
          else { S(ctx, () => { ctx.beginPath(); ctx.moveTo(-130, -90); ctx.lineTo(130, -90); ctx.lineTo(150, 80); ctx.lineTo(-150, 80); ctx.closePath(); }, C.coat, { seed: 95, step: 12, dr: 4 }); line(ctx, [[-150, 0], [150, 0]], 30, C.ink); line(ctx, [[-150, 0], [150, 0]], 20, C.mustard);
            for (let q = 0; q < 10; q++) line(ctx, [[-140 + q * 30, -8], [-136 + q * 30, 8]], 3, C.ink); if (coat) { const r = ph(t, w(1, 'coat'), w(1, 'coat') + 0.6); line(ctx, [[150, 0], [150 + r * 60, -60 * r]], 20, C.mustard); } } });
        tag(ctx, ['STICK', 'CLAY', 'VELCRO COAT'][i], x, y + 185, k, { size: 40, free: true }); }); });
    if (coat) scr(ctx, () => { const k = pop(t, w(1, 'coat') - 0.05); if (k > 0.01) at(ctx, 760, 820, H.ease.back(Math.min(1, k)), -0.12, () => { ctx.font = F.fat(110); ctx.textAlign = 'center'; ctx.lineWidth = 18; ctx.strokeStyle = C.ink; ctx.strokeText('RRRIP!', 0, 0); ctx.fillStyle = C.paperL; ctx.fillText('RRRIP!', 0, 0); }); });
    scr(ctx, () => hud(ctx, t, 'B'));
  };
  Sc.tease = (ctx, t) => { // case 2: a chicken with a lead weight on its hips; the result line is redacted
    ground(ctx, t, { halo: [540, 900, 150, 800], col: 'rgba(119,113,107,0.45)', ang: 60 });
    const wr = w(2, 'second'), no = w(2, 'classified'); cam(ctx, t, CUT.tease, CUT.reason, { z0: 1.02, z1: 1.1, cy: 1000, punch: [wr, no] });
    chicken(ctx, 600, 1300, 1.08, t, { weight: true, coat: true, face: t > no - 0.1 ? 'squint' : 'calm', seed: 3, walk: 0.0 });
    scr(ctx, () => stamp(ctx, 'CLASSIFIED', 560, 1170, pop(t, no - 0.06), { size: 96, col: C.red, rot: -0.12, plate: true }));
        at(ctx, 540, 470, 1, -0.02, () => { Srr(ctx, -430, -90, 860, 180, 14, C.paperL, { seed: 100, shade: false, lw: 5 }); text(ctx, 'CASE 2: THE SECOND GROUP', -400, -40, F.mono(32), C.ink, 'left'); text(ctx, 'RESULT:', -400, 30, F.blk(54), C.ink, 'left');
      const rk = EO(t, wr - 0.12, wr + 0.2); ctx.fillStyle = C.ink; ctx.fillRect(-140, -2, 520 * rk, 64); });
    scr(ctx, () => hud(ctx, t, 'C'));
  };
  Sc.reason = (ctx, t) => { // hard cut: dark secret page, a giant halftone '?' and the chicken's eye close-up
    ground(ctx, t, { bg: C.ink, halo: [540, 900, 60, 900], inv: true, col: 'rgba(46,125,134,0.8)', edge: false, step: 26 });
    cam(ctx, t, CUT.reason, CUT.dinos, { z0: 1.0, z1: 1.14, cy: 980, punch: [w(3, 'reason')] });
    chicken(ctx, 330, 2380, 2.6, t, { face: 'wide', seed: 4, look: -0.3 });
    qmark(ctx, 300, 620, 680, pop(t, CUT.reason, 0.3));
    scr(ctx, () => hud(ctx, t, 'D', true));
  };
  Sc.dinos = (ctx, t) => { // living dinosaurs: a T. rex shadow behind the chicken, red string; then the rex's tail drops off
    ground(ctx, t, { halo: [420, 900, 100, 900], col: 'rgba(143,191,192,0.75)' });
    const lost = w(4, 'lost'), heavy = w(4, 'heavy'); cam(ctx, t, CUT.dinos, CUT.front, { z0: 1.0, z1: 1.08, cy: 1000, punch: [w(4, 'dinosaurs'), heavy] });
    line(ctx, [[-50, 1400], [1130, 1400]], 8, C.ink);
    const drop = EI(t, lost - 0.05, heavy + 0.3);
    trex(ctx, 380, 1400, 1.15, t, { sil: true, fill: 'rgba(46,125,134,0.55)', noTail: drop > 0.02 });
    if (drop > 0.02) at(ctx, 380 - 150 * 1.15, 1400 - 360 * 1.15 + drop * 420, 1.15, -drop * 0.5, () => { S(ctx, () => { ctx.beginPath(); [[0, 30], [-180, -10], [-370, -40], [-510, -60], [-410, -85], [-230, -100], [-50, -90]].forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); }, 'rgba(46,125,134,0.55)', { seed: 110, lw: 0, step: 14, dr: 5, shadeCol: 'rgba(42,33,29,0.25)' }); });
    chicken(ctx, 820, 1400, 0.62, t, { seed: 5, walk: 0.8, face: t > heavy ? 'wide' : 'calm' });
    const sk = EO(t, w(4, 'living') - 0.1, w(4, 'dinosaurs') + 0.2); if (sk > 0.01) { ctx.save(); ctx.setLineDash([16, 10]); const a = [800, 1140], b = [800 + (640 - 800) * sk, 1140 + (980 - 1140) * sk]; line(ctx, [a, b], 7, C.ink); ctx.restore(); circle(ctx, 800, 1140, 12, C.ink); if (sk > 0.98) circle(ctx, 640, 980, 12, C.ink); }
    scr(ctx, () => { hud(ctx, t, 'E'); tag(ctx, 'T. REX (RELATIVE)', 420, 560, pop(t, w(4, 'dinosaurs') - 0.1), { size: 42 }); stamp(ctx, 'TAIL: LOST', 760, 1000, pop(t, heavy - 0.05), { size: 64, plate: true, rot: -0.08 }); });
  };
  Sc.front = (ctx, t) => { // a chicken's weight sits up front (centre-of-mass marker over the toes); x-ray: it walks from the knees
    ground(ctx, t, { halo: [600, 1000, 150, 800], col: 'rgba(226,166,58,0.5)', ang: 30 });
    const wt = w(5, 'weight'), kn = w(5, 'knees'), xrayOn = t > w(5, 'walks') - 0.2;
    cam(ctx, t, CUT.front, CUT.trex, xrayOn ? { z0: 1.22, z1: 1.3, cy: 1170, cx: 560, punch: [kn] } : { z0: 1.0, z1: 1.06, cy: 980, punch: [wt, w(5, 'front')] });
    line(ctx, [[-50, 1380], [1130, 1380]], 8, C.ink);
    const o = { seed: 6, walk: 0.75, mode: 'knee', xray: xrayOn ? EO(t, w(5, 'walks') - 0.2, w(5, 'walks') + 0.2) : 0 };
    chicken(ctx, 520, 1380, 1.25, t, o);
    const ck = pop(t, wt - 0.1); com(ctx, 520 + 95 * 1.25, 1380 - 330 * 1.25, 46, ck); if (ck > 0.5) { ctx.save(); ctx.setLineDash([14, 10]); line(ctx, [[520 + 95 * 1.25, 1380 - 330 * 1.25 + 56], [520 + 95 * 1.25, 1370]], 6, C.ink); ctx.restore(); }
    if (o._knee) { const kx = 520 + o._knee[0] * 1.25, ky = 1380 + o._knee[1] * 1.25; arrow(ctx, kx + 250, ky + 60, kx + 40, ky + 10, EO(t, kn - 0.2, kn + 0.1), C.mustard, 14); }
    scr(ctx, () => { hud(ctx, t, 'F'); tag(ctx, 'WEIGHT UP FRONT', 700, 560, pop(t, w(5, 'front') - 0.1) * (xrayOn ? 0 : 1), { size: 50 }); if (xrayOn) tag(ctx, 'THE KNEE DOES THE WORK', 540, 480, pop(t, kn - 0.1), { size: 50, bg: C.mustard }); });
  };
  Sc.trex = (ctx, t) => { // a dinosaur like T. rex: big tail behind, centre of mass at the hips, balanced like a seesaw
    ground(ctx, t, { halo: [540, 900, 120, 900], col: 'rgba(143,191,192,0.75)', ang: 60 });
    const tl = w(6, 'huge'), bal = w(6, 'balance'); cam(ctx, t, CUT.trex, CUT.chile, { z0: 1.0, z1: 1.06, cy: 980, dx: -20, punch: [w(6, 'rex'), tl, bal] });
    line(ctx, [[-50, 1360], [1130, 1360]], 8, C.ink);
    const rock = Math.sin(t * 2.2) * 0.05 * (1 - EO(t, bal - 0.2, bal + 0.4));
    at(ctx, 560, 1360, 1, 0, () => { at(ctx, -10, -330 * 0.95, 1, rock, () => at(ctx, 10, 330 * 0.95, 1, 0, () => trex(ctx, 0, 0, 0.95, t, { seed: 21 }))); });
    const hk = EO(t, tl - 0.15, tl + 0.2); if (hk > 0.01) { ctx.save(); ctx.globalAlpha = hk; ctx.setLineDash([20, 12]); ctx.beginPath(); ctx.ellipse(560 - 420 * 0.95, 1360 - 395 * 0.95, 290, 80, -0.06, 0, TAU); ctx.lineWidth = 9; ctx.strokeStyle = C.mustard; ctx.stroke(); ctx.restore(); }
    const ck = pop(t, bal - 0.15); com(ctx, 560 - 10 * 0.95, 1360 - 370 * 0.95, 48, ck); if (ck > 0.01) { Spoly(ctx, [[510, 1360], [570, 1360], [540, 1290]], C.mustard, { seed: 120, shade: false }); }
    scr(ctx, () => { hud(ctx, t, 'G'); tag(ctx, 'T. REX', 800, 520, pop(t, w(6, 'rex') - 0.1), { size: 60 }); tag(ctx, 'HUGE TAIL', 250, 1200, pop(t, tl - 0.1), { size: 52, bg: C.mustard }); tag(ctx, 'THE TAIL BALANCES IT', 560, 640, pop(t, bal - 0.05), { size: 46 }); });
  };
  Sc.chile = (ctx, t) => { // 2014, Chile (map + pin), then a two-day-old chick already wearing its tiny tail
    const chickOn = t > w(7, 'gave') - 0.15;
    if (!chickOn) { ground(ctx, t, { halo: [540, 1000, 150, 900], col: 'rgba(210,69,47,0.35)', ang: 45 }); cam(ctx, t, CUT.chile, w(7, 'gave'), { z0: 1.0, z1: 1.12, cy: 1080, cx: 520, punch: [w(7, '2014'), w(7, 'chile')] });
      southAmerica(ctx, 560, 1000, 1.0, t, w(7, 'chile') - 0.15);
      scr(ctx, () => { hud(ctx, t, 'H'); bigNum(ctx, '2014', 540, 420, 200, pop(t, w(7, '2014') - 0.15), C.mustard); tag(ctx, 'CHILE', 250, 1260, pop(t, w(7, 'chile') - 0.1), { size: 60, bg: C.paperL }); }); return; }
    ground(ctx, t, { halo: [540, 1100, 100, 700], col: 'rgba(226,166,58,0.6)', ang: 30 }); const two = w(7, 'two');
    cam(ctx, t, w(7, 'gave') - 0.15, CUT.grow, { z0: 1.05, z1: 1.14, cy: 1120, punch: [w(7, 'tail'), two] });
    line(ctx, [[-50, 1380], [1130, 1380]], 8, C.ink);
    at(ctx, 250, 1380, 1, 0, () => { S(ctx, () => { ctx.beginPath(); ctx.moveTo(-90, 0); ctx.quadraticCurveTo(-100, -120, -40, -150); ctx.lineTo(-20, -110); ctx.lineTo(0, -150); ctx.lineTo(20, -110); ctx.lineTo(50, -150); ctx.quadraticCurveTo(100, -120, 90, 0); ctx.closePath(); }, C.paperL, { seed: 130, step: 12, dr: 4 }); });
    chick(ctx, 620, 1380, 1.7, t, { tail: true, coat: true, seed: 7 });
    scr(ctx, () => { hud(ctx, t, 'H'); stamp(ctx, 'DAY 2', 540, 520, pop(t, two - 0.1), { size: 120, col: C.teal, rot: -0.08 }); });
  };
  Sc.grow = (ctx, t) => { // week counter 1 -> 12 while the chick grows; then the x-ray thighs side by side: normal vs tailed (27 vs 38 degrees)
    const cmp = t > w(8, 'tailed') - 0.15, up = w(8, 'upright');
    ground(ctx, t, { halo: [540, 1000, 150, 900], col: 'rgba(143,191,192,0.8)', ang: 15 });
    if (!cmp) { cam(ctx, t, CUT.grow, w(8, 'tailed'), { z0: 1.0, z1: 1.08, cy: 1050, punch: [w(8, 'weeks')] }); line(ctx, [[-50, 1380], [1130, 1380]], 8, C.ink);
      const g = EI(t, CUT.grow, w(8, 'later') + 0.2), wk = 1 + Math.floor(11 * g + 0.001);
      if (g < 0.5) chick(ctx, 560, 1380, H.lerp(1.5, 1.9, g * 2), t, { tail: true, coat: true, seed: 7 }); else chicken(ctx, 600, 1380, H.lerp(0.7, 1.05, (g - 0.5) * 2), t, { tail: true, coat: true, walk: 0.8, seed: 8, tailLen: 0.8 });
      scr(ctx, () => { hud(ctx, t, 'I'); bigNum(ctx, 'WEEK ' + wk, 540, 420, 160, 1, C.mustard, -0.04); }); return; }
    cam(ctx, t, w(8, 'tailed') - 0.15, CUT.swing, { z0: 1.0, z1: 1.05, cy: 1040, punch: [w(8, 'thighs'), up] });
    line(ctx, [[-50, 1340], [1130, 1340]], 8, C.ink);
    const o1 = { seed: 9, xray: 1, arc: true }, o2 = { seed: 10, xray: 1, arc: true, ghostDeg: 27, mode: 'hip', tail: true, coat: true, tailLen: 0.42 };
    // standing: hold each leg at its mean femur angle
    chicken(ctx, 250, 1340, 0.72, t, o1); chicken(ctx, 780, 1340, 0.72, t, o2);
    scr(ctx, () => { hud(ctx, t, 'I'); tag(ctx, 'NO TAIL', 230, 460, 1, { size: 46 }); tag(ctx, 'TAIL', 820, 460, 1, { size: 46, bg: C.mustard });
      tag(ctx, '27°', 250, 1425, pop(t, w(8, 'thighs') - 0.1), { size: 58, font: 'mono' }); tag(ctx, '38°', 800, 1425, pop(t, w(8, 'thighs') + 0.05), { size: 58, font: 'mono', bg: C.mustard });
      stamp(ctx, 'MORE UPRIGHT', 660, 600, pop(t, up - 0.05), { size: 74, col: C.red, rot: -0.1, plate: true }); });
  };
  function swingLeg(ctx, x, y, s, t, mean, amp, col, k, label) { at(ctx, x, y, s, 0, () => { const a = (mean + amp * Math.sin(t * 2.6 * TAU / 2)) * D2R;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 330, Math.PI / 2 - (mean + amp) * D2R, Math.PI / 2 - (mean - amp) * D2R); ctx.closePath(); ctx.fillStyle = col; ctx.globalAlpha = 0.25 + 0.65 * k; ctx.fill(); ctx.globalAlpha = 1; ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.stroke();
    const kx = 260 * Math.sin(a), ky = 260 * Math.cos(a); line(ctx, [[0, 0], [kx, ky]], 52, C.ink); line(ctx, [[0, 0], [kx, ky]], 40, C.bone); circle(ctx, 0, 0, 42, C.ink); circle(ctx, 0, 0, 32, C.bone); circle(ctx, kx, ky, 34, C.ink); circle(ctx, kx, ky, 25, C.bone); }); }
  Sc.swing = (ctx, t) => { // the thigh swing per step: ~15 degrees vs ~44 degrees, almost 3x
    ground(ctx, t, { bg: C.ink, halo: [540, 1000, 100, 1000], inv: true, col: 'rgba(46,125,134,0.7)', edge: false, step: 24 });
    const th = w(9, 'three'); cam(ctx, t, CUT.swing, CUT.dino, { z0: 1.0, z1: 1.06, cy: 980, punch: [w(9, 'swung'), th], pk: 0.08 });
    swingLeg(ctx, 200, 700, 1.05, t, 63, 7.7, C.paperL, 1, 'NO TAIL'); swingLeg(ctx, 600, 700, 1.05, t, 52, 21.9, C.mustard, 1, 'TAIL');
    scr(ctx, () => { hud(ctx, t, 'J', true); tag(ctx, 'NO TAIL · 15°', 300, 1180, pop(t, w(9, 'swung') - 0.1), { size: 44, font: 'mono' }); tag(ctx, 'TAIL · 44°', 790, 1180, pop(t, w(9, 'swung') + 0.05), { size: 44, font: 'mono', bg: C.mustard });
      bigNum(ctx, '~3×', 540, 470, 230, pop(t, th - 0.12), C.mustard); });
  };
  Sc.dino = (ctx, t) => { // MID-POINT: the tailed chicken walks from the hips, a giant T. rex shadow walks in step behind it. DINO WALK.
    ground(ctx, t, { halo: [540, 900, 120, 1000], col: 'rgba(226,166,58,0.65)', ang: 45, step: 26 });
    const hips = w(10, 'hips'), dz = w(10, 'dinosaurs');
    cam(ctx, t, CUT.dino, CUT.twist, { z0: 1.0, z1: 1.12, cy: 1000, punch: [hips, dz], pk: 0.1, shake: (tt) => shakeAt(hips)(tt) + shakeAt(dz, 18)(tt) });
    line(ctx, [[-50, 1400], [1130, 1400]], 8, C.ink);
    trex(ctx, 330, 1400, 1.4, t, { sil: true, fill: 'rgba(46,125,134,0.5)', walk: 0.7, ph0: 0 });
    const o = { seed: 11, tail: true, coat: true, walk: 0.7, mode: 'hip', face: t > dz - 0.1 ? 'happy' : 'calm', xray: 0.72 * EO(t, hips - 0.25, hips + 0.1), tailLen: 0.85 };
    chicken(ctx, 640, 1400, 1.0, t, o);
    flash(t, dz - 0.04, 0.5);
    scr(ctx, () => { hud(ctx, t, 'K'); tag(ctx, 'FROM THE HIPS', 540, 400, pop(t, hips - 0.1), { size: 60, bg: C.mustard }); stamp(ctx, 'DINO WALK', 540, 580, pop(t, dz - 0.06), { size: 104, col: C.red, rot: -0.1, plate: true });
      tag(ctx, 'SCIENTISTS THINK', 540, 700, pop(t, dz + 0.15), { size: 34, font: 'mono' }); });
  };
  Sc.twist = (ctx, t) => { // dark page: the CASE 2 folder slides in, redacted
    ground(ctx, t, { bg: C.ink, halo: [540, 960, 100, 900], inv: true, col: 'rgba(119,113,107,0.7)', edge: false, step: 24 });
    cam(ctx, t, CUT.twist, CUT.weight, { z0: 1.0, z1: 1.1, cy: 960, punch: [w(11, 'twist')] });
    const k = EO(t, CUT.twist, CUT.twist + 0.35); at(ctx, H.lerp(1500, 540, k), 980, 1, 0.04, () => { Srr(ctx, -400, -520, 800, 1040, 18, '#d9b77a', { seed: 140, step: 14, dr: 4 }); Srr(ctx, -380, -590, 280, 90, 14, '#d9b77a', { seed: 141, shade: false });
      text(ctx, 'CASE 2', 0, -360, F.slab(130), C.ink); for (let i = 0; i < 5; i++) { ctx.fillStyle = C.ink; ctx.fillRect(-300, -180 + i * 110, i % 2 ? 480 : 600, 56); } stamp(ctx, 'CLASSIFIED', 0, 380, 1, { size: 80, col: C.red, rot: -0.14 }); });
    scr(ctx, () => hud(ctx, t, 'L', true));
  };
  Sc.weight = (ctx, t) => { // same weight: a scale (tail stick vs lead block, both 15%), then the lead block strapped right on the hips
    const onHips = t > w(12, 'right') - 0.15;
    ground(ctx, t, { halo: [540, 1000, 150, 900], col: 'rgba(119,113,107,0.5)', ang: 60 });
    if (!onHips) { cam(ctx, t, CUT.weight, w(12, 'right'), { z0: 1.0, z1: 1.08, cy: 1000, punch: [w(12, 'same'), w(12, 'weight')] });
      const lvl = EO(t, w(12, 'same') - 0.2, w(12, 'weight') + 0.2), tip = H.lerp(-0.2, 0, lvl);
      scaleBal(ctx, 540, 1000, 0.95, t, tip, () => stickTail(ctx, 130, 175, 0.85, 0.0, t), () => { Srr(ctx, -90, 120, 180, 100, 12, C.lead, { seed: 150, step: 12, dr: 4 }); text(ctx, 'LEAD', 0, 172, F.blk(40), C.paperL); });
      scr(ctx, () => { hud(ctx, t, 'M'); tag(ctx, '15%', 230, 1380, pop(t, w(12, 'same') - 0.05), { size: 60, font: 'mono' }); tag(ctx, '15%', 850, 1380, pop(t, w(12, 'same') + 0.05), { size: 60, font: 'mono' }); tag(ctx, 'OF ITS BODY WEIGHT', 540, 520, pop(t, w(12, 'weight') - 0.1), { size: 46 }); }); return; }
    cam(ctx, t, w(12, 'right') - 0.15, CUT.nodino, { z0: 1.15, z1: 1.22, cy: 1020, punch: [w(12, 'hips')] });
    line(ctx, [[-50, 1380], [1130, 1380]], 8, C.ink);
    chicken(ctx, 560, 1380, 1.15, t, { weight: true, coat: true, walk: 0.75, mode: 'knee', seed: 12 });
    arrow(ctx, 860, 520, 640, 700, EO(t, w(12, 'right') - 0.1, w(12, 'hips')), C.red, 16);
    scr(ctx, () => { hud(ctx, t, 'M'); tag(ctx, 'RIGHT ON THE HIPS', 540, 420, pop(t, w(12, 'right') - 0.1), { size: 54, bg: C.paperL }); });
  };
  Sc.nodino = (ctx, t) => { // the redaction lifts: NO DINO WALK (x-ray: the thigh stays flat, the knee still does the work)
    ground(ctx, t, { halo: [540, 900, 150, 900], col: 'rgba(210,69,47,0.35)', ang: 30 });
    const no = w(13, 'no'); cam(ctx, t, CUT.nodino, CUT.behind, { z0: 1.0, z1: 1.06, cy: 1020, punch: [no, w(13, 'walk')], shake: shakeAt(w(13, 'walk') - 0.05, 12) });
    line(ctx, [[-50, 1420], [1130, 1420]], 8, C.ink);
    chicken(ctx, 560, 1420, 0.95, t, { weight: true, coat: true, walk: 0.75, mode: 'knee', seed: 12, xray: 1, face: 'worried' });
    at(ctx, 540, 470, 1, -0.02, () => { Srr(ctx, -430, -90, 860, 180, 14, C.paperL, { seed: 100, shade: false, lw: 5 }); text(ctx, 'CASE 2: SAME WEIGHT, ON THE HIPS', -400, -40, F.mono(32), C.ink, 'left'); text(ctx, 'RESULT:', -400, 30, F.blk(54), C.ink, 'left');
      const lift = EO(t, CUT.nodino, no + 0.1); text(ctx, 'NO DINO WALK', -130, 32, F.blk(54), C.red, 'left'); ctx.save(); ctx.beginPath(); ctx.rect(-150, -20, 580, 100); ctx.clip(); ctx.fillStyle = C.ink; ctx.fillRect(-140 + lift * 560, -2, 520, 64); ctx.restore(); });
    scr(ctx, () => { hud(ctx, t, 'N'); stamp(ctx, 'NO DINO WALK', 540, 650, pop(t, w(13, 'walk') - 0.08), { size: 100, col: C.red, rot: -0.1, plate: true }); });
  };
  Sc.behind = (ctx, t) => { // it had to hang out behind: lead ON the hips (X) vs the stick BEHIND (tick), a lever arrow
    ground(ctx, t, { halo: [540, 1000, 150, 900], col: 'rgba(143,191,192,0.8)', ang: 45 });
    const bh = w(14, 'behind'); cam(ctx, t, CUT.behind, CUT.ig, { z0: 1.0, z1: 1.06, cy: 1000, punch: [w(14, 'hang'), bh] });
    line(ctx, [[-50, 1000], [1130, 1000]], 7, C.ink); line(ctx, [[-50, 1460], [1130, 1460]], 7, C.ink);
    chicken(ctx, 640, 1000, 0.62, t, { weight: true, coat: true, seed: 13, walk: 0.7 }); crossMark(ctx, 900, 700, 70, pop(t, w(14, 'had') - 0.1));
    chicken(ctx, 720, 1460, 0.62, t, { tail: true, coat: true, seed: 14, walk: 0.7, mode: 'hip', face: 'happy' }); tickMark(ctx, 960, 1170, 64, pop(t, bh - 0.08));
        scr(ctx, () => { hud(ctx, t, 'O'); tag(ctx, 'ON THE HIPS', 300, 460, pop(t, CUT.behind + 0.05), { size: 46 }); tag(ctx, 'BEHIND THE HIPS', 330, 1080, pop(t, bh - 0.12), { size: 46, bg: C.mustard }); });
  };
  Sc.ig = (ctx, t) => { // the study won an Ig Nobel Prize: the chicken on a podium, a medal, a halftone burst and confetti
    ground(ctx, t, { halo: [540, 900, 0, 800], inv: true, col: 'rgba(226,166,58,0.75)', ang: 30, step: 26 });
    const pr = w(15, 'prize'); cam(ctx, t, CUT.ig, CUT.next, { z0: 1.0, z1: 1.08, cy: 1000, punch: [w(15, 'won'), pr], pk: 0.07 });
    ctx.save(); ctx.translate(540, 900); for (let i = 0; i < 16; i++) { ctx.rotate(TAU / 16); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-60, -1400); ctx.lineTo(60, -1400); ctx.closePath(); ctx.fillStyle = i % 2 ? 'rgba(46,125,134,0.14)' : 'rgba(210,69,47,0.1)'; ctx.fill(); } ctx.restore();
    Srr(ctx, 260, 1240, 560, 300, 10, C.paperL, { seed: 160 }); text(ctx, '1', 540, 1400, F.slab(160), C.ink);
    chicken(ctx, 540, 1240, 0.95, t, { tail: true, coat: true, seed: 15, face: t > w(15, 'won') - 0.1 ? 'happy' : 'calm', tailLen: 0.8 });
    const mk = pop(t, w(15, 'won') - 0.1); if (mk > 0.01) medal(ctx, 700, 950, 0.62 * H.ease.back(Math.min(1, mk)), t);
    if (t > pr - 0.1) { const r = H.rng(170); for (let i = 0; i < 40; i++) { const u = (t - pr + 0.1) * (0.6 + r() * 0.8), x = r.range(60, 1020) + Math.sin(t * 3 + i) * 30, y = -50 + u * 700 + r() * 300; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 4 + i); ctx.fillStyle = [C.red, C.teal, C.mustard][i % 3]; ctx.fillRect(-12, -7, 24, 14); ctx.restore(); } }
    flash(t, pr - 0.04, 0.45);
    scr(ctx, () => { hud(ctx, t, 'P'); stamp(ctx, 'IG NOBEL 2015', 540, 480, pop(t, w(15, 'ig') - 0.08), { size: 96, col: C.teal, rot: -0.07, plate: true }); });
  };
  Sc.next = (ctx, t) => { // which animal should get a tail next? a lineup on the height chart: cat, pig, penguin, each with a '?' stick tail
    ground(ctx, t, { halo: [540, 1000, 150, 900], col: 'rgba(143,191,192,0.85)' });
    cam(ctx, t, CUT.next, CUT.loop, { z0: 1.0, z1: 1.05, cy: 1000, punch: [w(16, 'animal'), w(16, 'next')] });
    chart(ctx, 60, 1020, 560, 1390, 8); line(ctx, [[-50, 1390], [1130, 1390]], 8, C.ink);
    const ks = [pop(t, CUT.next + 0.05), pop(t, CUT.next + 0.2), pop(t, CUT.next + 0.35)];
    [[220, frog], [540, hamster], [860, penguin]].forEach(([x, fn], i) => { if (ks[i] > 0.01) at(ctx, x, 1390, H.ease.back(Math.min(1, ks[i])), 0, () => stickTail(ctx, -90, -160, 0.62, 0.35, t + i)); });
    [[220, frog], [540, hamster], [860, penguin]].forEach(([x, fn], i) => { if (ks[i] <= 0.01) return; at(ctx, x, 1390, H.ease.back(Math.min(1, ks[i])), 0, () => { fn(ctx, 0, 0, 1.1, t); qmark(ctx, 0, -640, 170, 1, C.mustard); }); });
    scr(ctx, () => { hud(ctx, t, 'Q'); ['1', '2', '3'].forEach((n, i) => tag(ctx, n, [220, 540, 860][i], 1470, ks[i], { size: 56, font: 'mono', bg: C.paperL })); tag(ctx, 'WHO GETS A DINO TAIL?', 540, 380, pop(t, w(16, 'animal') - 0.1), { size: 60, bg: C.paperL }); });
  };
  Sc.loop = (ctx, t) => { Sc.hook(ctx, t, false, t - CUT.loop); };

  // ---------- captions: the Halftone caption bar (dark-ink pill, teal offset shadow, paper text, current word in mustard) ----------
  const GROUPS = [[4, 3, 4], [2, 2, 2, 5], [4, 1], [2], [4, 3, 3], [4, 3, 3, 3], [2, 4, 3], [4, 3, 4, 4], [3, 4, 5], [3, 5], [5, 5], [3], [3, 3, 4], [3], [6], [2, 6], [3, 6]];
  const CAPS = (() => { const out = []; P.forEach((p, pi) => { const tx = p.text.split(/\s+/); let j = 0; (GROUPS[pi] || [tx.length]).forEach((n) => { const g = []; for (let k = 0; k < n && j < tx.length; k++, j++) { let lab = tx[j].replace(/[,:!?]/g, ''); if (!/^[A-Z]\.$/.test(lab)) lab = lab.replace(/\./g, ''); if (lab) g.push([lab, p.words[j][1]]); }
      const nx = j < p.words.length ? p.words[j][1] : p.e + 0.25; if (g.length) out.push({ s: g[0][1], e: nx, grp: g }); }); }); return out; })();
  const CUTS = Object.values(CUT);
  function captions(ctx, t) {
    if (t < 1.7 || t >= CUT.loop) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c || !c.grp.length) return; const last = c.grp[c.grp.length - 1][1];
    if (CUTS.some((x) => x > last + 0.05 && t >= x)) return;
    const size = 74; ctx.save(); ctx.font = F.blk(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 22, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 200) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, 1560); ctx.scale(sc * k, sc * k); const pw = total + 80, phh = size * 1.6;
    rrp(ctx, -pw / 2 + 10, -phh / 2 + 10, pw, phh, phh / 2); ctx.fillStyle = C.teal; ctx.fill(); rrp(ctx, -pw / 2, -phh / 2, pw, phh, phh / 2); ctx.fillStyle = C.ink; ctx.fill();
    let x = -total / 2; words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.fillStyle = cur ? C.mustard : C.paperL; ctx.globalAlpha = on ? 1 : 0.55; ctx.fillText(s, x, 4); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }
  // ---------- transitions: dot wipe (a coarse grid of circles grows to cover, diagonal delay, shrinks back) or a hard cut ----------
  const ORDER = [['hook', 0], ['kit', CUT.kit, 'dot', C.teal], ['tease', CUT.tease, 'dot', C.ink], ['reason', CUT.reason, 'cut'], ['dinos', CUT.dinos, 'dot', C.teal], ['front', CUT.front, 'dot', C.mustard], ['trex', CUT.trex, 'dot', C.teal],
    ['chile', CUT.chile, 'dot', C.red], ['grow', CUT.grow, 'cut'], ['swing', CUT.swing, 'cut'], ['dino', CUT.dino, 'cut'], ['twist', CUT.twist, 'cut'], ['weight', CUT.weight, 'dot', C.ink], ['nodino', CUT.nodino, 'cut'],
    ['behind', CUT.behind, 'cut'], ['ig', CUT.ig, 'dot', C.mustard], ['next', CUT.next, 'dot', C.teal], ['loop', CUT.loop, 'cut']];
  const HALF = { dot: 0.14, cut: 0 };
  function dotWipe(ctx, u, col) { const cell = 120, dl = 0.35; ctx.fillStyle = col; ctx.beginPath(); for (let gx = 0; gx <= W / cell + 1; gx++) for (let gy = 0; gy <= HH / cell + 1; gy++) { const dly = ((gx + gy) / (W / cell + HH / cell)) * dl, v = H.clamp((u - dly) / (1 - dl));
      const r = v * cell * 0.75; if (r > 0.5) { ctx.moveTo(gx * cell + r, gy * cell); ctx.arc(gx * cell, gy * cell, r, 0, TAU); } } ctx.fill(); }
  function draw1(ctx, n, t) { ctx.save(); BASE = ctx.getTransform(); Sc[n](ctx, t); ctx.restore(); }
  function explainer(ctx, Wd, Hd, t) { NOW = t; FLASH = 0;
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1]) i++;
    const cur = ORDER[i], nx = ORDER[i + 1], pv = ORDER[i - 1];
    draw1(ctx, cur[0], t);
    // the wipe covers the switch: growing before the cut (over the old scene), shrinking after it (over the new one)
    if (nx && nx[2] === 'dot' && t >= nx[1] - HALF.dot) dotWipe(ctx, ph(t, nx[1] - HALF.dot, nx[1]), nx[3]);
    if (cur[2] === 'dot' && t < cur[1] + HALF.dot) dotWipe(ctx, 1 - ph(t, cur[1], cur[1] + HALF.dot), cur[3]);
    captions(ctx, t);
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(paperTex(), 0, 0, Wd, Hd); ctx.restore(); grain(ctx, t);
    if (FLASH > 0.01) { ctx.fillStyle = `rgba(255,250,236,${FLASH})`; ctx.fillRect(0, 0, Wd, Hd); }
  }
  // ---------- sound: synthesized print-shop kit; the real recordings are added by sound.py (see sound.md) ----------
  function scoreSound(k) {
    ORDER.slice(1).forEach(([, c, m]) => { if (m === 'dot') k.play('whoosh', c - 0.16, { dur: 0.3, gain: 0.32, top: 1400 }); else k.play('impact', c - 0.01, { gain: 0.35 }); });
    const stampAt = (tt, g = 1) => { k.play('stamp', tt, { gain: g }); k.play('thud', tt + 0.01, { gain: 0.45 * g }); };
    const pops = (arr, g = 0.55) => arr.forEach((tt, i) => k.play('pop', tt, { f: 480 + i * 70, gain: g }));
    // hook: shutter on 'butt' (flash)
    k.play('shutter', w(0, 'butt') - 0.06, { gain: 0.8 }); k.play('pop', 0.02, { f: 500, gain: 0.35, minor: true });
    // kit: folder slap, exhibit pops, rip
    k.play('slap', CUT.kit + 0.2, { gain: 0.7 }); pops([w(1, 'stick') - 0.12, w(1, 'clay') - 0.12, w(1, 'velcro') - 0.12], 0.6);
    // tease: marker circle, redaction bar
    k.play('tape', w(2, 'second') - 0.12, { gain: 0.6 }); k.play('stamp', w(2, 'classified') - 0.06, { gain: 1.0 }); k.play('thud', w(2, 'classified') - 0.05, { gain: 0.45 });
    // reason: low hit, '?' pop
    k.play('pop', CUT.reason + 0.02, { f: 380, gain: 0.6 });
    // dinos: string pluck, tail falls, stamp
    k.play('ding', w(4, 'dinosaurs') + 0.1, { gain: 0.3 }); k.play('whoosh', w(4, 'lost') - 0.05, { dur: 0.5, gain: 0.3, top: 600 }); stampAt(w(4, 'heavy') - 0.05, 0.9);
    // front: marker pop, x-ray hum
    k.play('pop', w(5, 'weight') - 0.1, { f: 520, gain: 0.6 }); k.play('blip', w(5, 'walks') - 0.2, { gain: 0.35 }); k.play('tick', w(5, 'knees') - 0.05, { gain: 0.4 });
    // trex: tags, fulcrum
    pops([w(6, 'rex') - 0.1, w(6, 'huge') - 0.1, w(6, 'balance') - 0.15], 0.55); k.play('ding', w(6, 'balance') + 0.2, { gain: 0.3 });
    // chile: year pop, pin drop, day stamp
    k.play('pop', w(7, '2014') - 0.15, { f: 600, gain: 0.6 }); k.play('tock', w(7, 'chile') - 0.1, { gain: 0.6 }); stampAt(w(7, 'two') - 0.1, 0.8);
    // grow: counter ticks, tags, stamp
    for (let i = 0; i < 11; i++) k.play('tick', CUT.grow + 0.1 + i * ((w(8, 'later') + 0.2 - CUT.grow - 0.1) / 11), { f: 1800 + i * 40, gain: 0.3, minor: true });
    pops([w(8, 'thighs') - 0.1, w(8, 'thighs') + 0.05], 0.5); stampAt(w(8, 'upright') - 0.05, 0.85);
    // swing: big numeral
    k.play('riser', w(9, 'three') - 0.5, { dur: 0.45, gain: 0.25 }); k.play('impact', w(9, 'three') - 0.12, { gain: 0.6 });
    // dino: the hit
    k.play('impact', w(10, 'hips') - 0.05, { gain: 0.5 }); stampAt(w(10, 'dinosaurs') - 0.06, 1.2); k.play('shutter', w(10, 'dinosaurs') - 0.05, { gain: 0.5 });
    // twist: folder slide
    k.play('paper', CUT.twist + 0.05, { gain: 0.7 }); stampAt(CUT.twist + 0.3, 0.6);
    // weight: scale clunk, arrow
    k.play('thud', w(12, 'weight') - 0.1, { gain: 0.5 }); k.play('swish', w(12, 'right') - 0.1, { dur: 0.3, gain: 0.45 });
    // nodino: redaction rips off, stamp
    k.play('tape', CUT.nodino + 0.05, { gain: 0.7 }); stampAt(w(13, 'walk') - 0.08, 1.2); k.play('error', w(13, 'walk') - 0.04, { gain: 0.35 });
    // behind: X buzz, tick ding
    k.play('error', w(14, 'had') - 0.1, { gain: 0.35 }); k.play('success', w(14, 'behind') - 0.08, { gain: 0.35 });
    // ig: medal, stamp, confetti sparkle
    k.play('bell', w(15, 'won') - 0.1, { gain: 0.35 }); stampAt(w(15, 'ig') - 0.08, 0.8); k.play('sparkle', w(15, 'prize') - 0.1, { gain: 0.4 }); k.play('shutter', w(15, 'prize') - 0.05, { gain: 0.5 });
    // next: three pops, question ding
    pops([CUT.next + 0.05, CUT.next + 0.2, CUT.next + 0.35], 0.7); k.play('ding', w(16, 'animal') - 0.1, { gain: 0.3 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.CUTS_ = CUT;
})();
