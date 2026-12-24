// ===== Ukiyo-e Woodblock (Hiroshige-style snow print palette: indigo bokashi sky, snow white, sumi key line, umber eagle,
// gold kasumi, vermilion seals; a bald eagle in a raptor-rehab room with a round snow window), vertical 1080x1920:
// "How do vets fix an eagle's burned feathers?" Imping: feathers are dead keratin and cannot heal, a damaged one stays until
// the next molt (care "could take up to a year": Illinois Wildlife Medical Clinic; Cooper's hawk "nearly a year":
// Carolina Raptor Center); vets clip the damaged feather near the base, keep the shaft stump, match a donor feather (old molt
// or a bird that died), whittle a bamboo splint, push it into both hollow shafts and fix it with quick-drying epoxy; not
// painful (dead keratin); documented in Frederick II's falconry book of the 1240s (Audubon); the donor feather molts out.
// Proven subject: Zack D. Films "Vets Repaired An Eagle's Burned Feathers" (1.69M views in 10 days). Woodblock finishing
// technique follows the Atlas Ukiyo-e template; every figure, prop, layout and timing is original. Unattended run.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['900 80px "Noto Serif JP"', '700 40px "Noto Serif JP"'].forEach((f) => document.fonts.load(f, 'AaZz09!?')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":1.68,"text":"You can't heal a burned feather.","words":[["you",0.25],["cant",0.42],["heal",0.65],["a",0.88],["burned",0.94],["feather",1.28]]},{"s":1.85,"e":3.51,"text":"So vets glue on another bird's.","words":[["so",1.85],["vets",1.99],["glue",2.26],["on",2.54],["another",2.68],["birds",3.16]]},{"s":4.09,"e":6.22,"text":"A feather is already dead, like your hair.","words":[["a",4.09],["feather",4.15],["is",4.6],["already",4.73],["dead",5.19],["like",5.44],["your",5.7],["hair",5.96]]},{"s":6.47,"e":9.45,"text":"Once it burns, it just stays broken until the bird molts.","words":[["once",6.47],["it",6.73],["burns",6.86],["it",7.19],["just",7.33],["stays",7.59],["broken",7.92],["until",8.32],["the",8.65],["bird",8.85],["molts",9.12]]},{"s":9.54,"e":11.11,"text":"And that can take a whole year.","words":[["and",9.54],["that",9.74],["can",10.0],["take",10.19],["a",10.46],["whole",10.52],["year",10.85]]},{"s":11.61,"e":13.35,"text":"Grounded. Unable to hunt.","words":[["grounded",11.61],["unable",12.31],["to",12.83],["hunt",13.0]]},{"s":13.44,"e":15.45,"text":"So vets snip the burned feather near the base,","words":[["so",13.44],["vets",13.54],["snip",13.76],["the",13.98],["burned",14.14],["feather",14.47],["near",14.85],["the",15.07],["base",15.23]]},{"s":15.73,"e":17.59,"text":"keep the stump, and pick a donor feather.","words":[["keep",15.73],["the",15.96],["stump",16.13],["and",16.43],["pick",16.6],["a",16.83],["donor",16.89],["feather",17.19]]},{"s":17.78,"e":20.9,"text":"Same length, same curve, often from a bird that died.","words":[["same",17.78],["length",18.08],["same",18.54],["curve",18.84],["often",19.22],["from",19.6],["a",19.91],["bird",19.98],["that",20.29],["died",20.59]]},{"s":21.82,"e":23.01,"text":"Then the clever part.","words":[["then",21.82],["the",22.1],["clever",22.31],["part",22.73]]},{"s":23.21,"e":25.0,"text":"They whittle a tiny bamboo stick,","words":[["they",23.21],["whittle",23.47],["a",23.93],["tiny",24.0],["bamboo",24.27],["stick",24.66]]},{"s":25.26,"e":27.9,"text":"slide half into the stump, half into the new feather,","words":[["slide",25.26],["half",25.57],["into",25.82],["the",26.07],["stump",26.26],["half",26.58],["into",26.83],["the",27.08],["new",27.27],["feather",27.46]]},{"s":28.0,"e":29.34,"text":"and lock it with epoxy.","words":[["and",28.0],["lock",28.22],["it",28.52],["with",28.67],["epoxy",28.97]]},{"s":29.77,"e":31.73,"text":"It doesn't hurt. Dead feather, remember?","words":[["it",29.77],["doesnt",29.89],["hurt",30.27],["dead",30.53],["feather",30.78],["remember",31.22]]},{"s":32.71,"e":33.47,"text":"The twist?","words":[["the",32.71],["twist",33.0]]},{"s":33.94,"e":36.61,"text":"Falconers have done this for almost eight hundred years.","words":[["falconers",33.94],["have",34.45],["done",34.68],["this",34.91],["for",35.13],["almost",35.3],["eight",35.64],["hundred",35.93],["years",36.32]]},{"s":37.01,"e":39.09,"text":"A book from the twelve-forties describes it.","words":[["a",37.01],["book",37.07],["from",37.3],["the",37.53],["twelveforties",37.7],["describes",38.45],["it",38.97]]},{"s":39.69,"e":43.69,"text":"At the next molt, the borrowed feather drops out, and a real one grows in.","words":[["at",39.69],["the",39.83],["next",40.04],["molt",40.32],["the",40.6],["borrowed",40.81],["feather",41.37],["drops",41.87],["out",42.22],["and",42.43],["a",42.64],["real",42.71],["one",42.99],["grows",43.2],["in",43.55]]},{"s":43.82,"e":47.24,"text":"So be honest. Transplant, or the world's best glue job?","words":[["so",43.82],["be",43.99],["honest",44.15],["transplant",44.64],["or",45.45],["the",45.61],["worlds",45.86],["best",46.35],["glue",46.67],["job",47.0]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = { dead: P[2].s - 0.12, burn: P[3].s - 0.12, year: P[4].s - 0.06, cage: P[5].s - 0.12, snip: P[6].s - 0.05, match: P[8].s - 0.1,
    clever: P[9].s - 0.3, splice: P[11].s - 0.12, pain: P[13].s - 0.15, falc: P[14].s - 0.25, book: P[16].s - 0.15, molt: P[17].s - 0.15, end: P[18].s - 0.08 };

  const S = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(S(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(S(t, a, b));
  const BK = (t, a, d = 0.3) => H.ease.back(S(t, a, a + d));
  const bump = (t, t0, d = 0.35) => (t > t0 && t < t0 + d ? Math.sin(((t - t0) / d) * Math.PI) : 0);

  const C = {
    paper: '#ede3cc', key: '#1d1f2a', indD: '#152a4a', ind: '#21457a', mid: '#4f78a6', light: '#9bb6cf', snow: '#f3efe4', snow2: '#d9dde0',
    gold: '#d8b35e', red: '#c03b2a', umber: '#4b3326', umber2: '#6b4a33', umber3: '#8a6648', char: '#26201d', ember: '#e0702e',
    head: '#f2ede1', beak: '#e1aa2f', beak2: '#b9801c', iris: '#f0d65a', talon: '#e2b23a', wood: '#8a5f3a', wood2: '#6a4527',
    skin: '#ecc9a2', bamboo: '#c9b36a', bamboo2: '#9c8a45', sage: '#8fa287', rose: '#b9685a', plum: '#7a4a5e', ochre: '#cf9f55', moss: '#5f7550',
  };

  // ---------- geometry helpers ----------
  const sample = (pts, per = 10) => {
    if (pts.length < 3) return pts.slice(); const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let k = 0; k < per; k++) { const t = k / per, t2 = t * t, t3 = t2 * t;
        const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
        out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); }
    }
    out.push(pts[pts.length - 1]); return out;
  };
  const pathOf = (poly, close = true) => { const p = new Path2D(); poly.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); if (close) p.closePath(); return p; };
  const tube = (pts, ws, per = 8) => {
    const sp = sample(pts, per), n = sp.length, L = [], R = [];
    for (let i = 0; i < n; i++) {
      const a = sp[Math.max(0, i - 1)], b = sp[Math.min(n - 1, i + 1)]; let tx = b[0] - a[0], ty = b[1] - a[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
      const u = (i / (n - 1)) * (ws.length - 1), k = Math.min(ws.length - 2, Math.floor(u)), wv = H.lerp(ws[k], ws[k + 1], u - k) / 2;
      L.push([sp[i][0] - ty * wv, sp[i][1] + tx * wv]); R.push([sp[i][0] + ty * wv, sp[i][1] - tx * wv]);
    }
    const p = new Path2D(); L.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)));
    const e = sp[n - 1], we = ws[ws.length - 1] / 2, ang = Math.atan2(R[n - 1][1] - e[1], R[n - 1][0] - e[0]);
    p.arc(e[0], e[1], we, ang + Math.PI, ang, true); for (let i = n - 1; i >= 0; i--) p.lineTo(R[i][0], R[i][1]);
    const s0 = sp[0], w0 = ws[0] / 2, a0 = Math.atan2(L[0][1] - s0[1], L[0][0] - s0[0]); p.arc(s0[0], s0[1], w0, a0 + Math.PI, a0, true);
    p.closePath(); return p;
  };
  const blob = (cx, cy, rx, ry, seed, n = 18, j = 0.22) => { const r = H.rng(seed), pts = []; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, k = 1 + (r() - 0.5) * 2 * j; pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); } return pathOf(sample([...pts, pts[0], pts[1]], 6).slice(0, n * 6 + 1)); };
  const keyline = (c, path, w, col = C.key) => {
    c.save(); c.strokeStyle = col; c.lineJoin = 'round'; c.lineCap = 'round'; c.lineWidth = w; c.stroke(path);
    c.globalAlpha = 0.5; c.lineWidth = w * 0.6; c.translate(0.8, 0.6); c.stroke(path); c.restore();
  };
  const fillKey = (c, path, col, w = 4) => { c.save(); c.translate(2.5, 1.5); c.fillStyle = col; c.fill(path); c.restore(); keyline(c, path, w); };
  const vbok = (c, y0, y1, stops) => { const g = c.createLinearGradient(0, y0, 0, y1); stops.forEach(([u, col]) => g.addColorStop(u, col)); return g; };

  // ---------- one feather, base at (0,0), tip along +x ----------
  // o: len, wid, col, col2, curve, keep (0..1 vane left after a burn), ember 0..1, stump (only the clipped quill),
  //    hollow (cutaway window on the quill), splint 0..1 (bamboo inside), imped (a joint line), seed
  const feather = (c, x, y, ang, o, t = 0) => {
    const L = o.len, Wd = o.wid, cv = o.curve == null ? 0.12 : o.curve, keep = o.keep == null ? 1 : o.keep;
    c.save(); c.translate(x, y); c.rotate(ang);
    const sy = (s) => cv * L * s * s * 0.5;
    const pf = (s) => Math.pow(H.clamp((s - 0.1) / 0.14), 0.6) * (1 - Math.pow(H.clamp((s - 0.72) / 0.28), 2.2) * 0.92);
    const quillEnd = 0.1;
    if (!o.stump) {
      const top = [], bot = [], N = 26, sEnd = Math.min(1, keep);
      for (let i = 0; i <= N; i++) { const s = quillEnd + (sEnd - quillEnd) * (i / N); const p = Math.max(0.02, pf(s));
        const jag = keep < 1 && i === N ? 0 : 0; top.push([s * L, sy(s) - Wd * 0.32 * p + jag]); bot.push([s * L, sy(s) + Wd * 0.68 * p]); }
      let edge = [];
      if (keep < 1) { const r = H.rng(o.seed || 5); const s = sEnd; for (let k = 0; k <= 8; k++) { const u = k / 8; edge.push([s * L + (r() - 0.5) * Wd * 0.5 - Math.sin(u * Math.PI) * Wd * 0.3, H.lerp(top[N][1], bot[N][1], u)]); } }
      else { const s = 1; edge = [[L + Wd * 0.05, sy(s)]]; }
      const vane = pathOf([...top, ...edge, ...bot.slice().reverse()]);
      c.save(); c.translate(2.5, 1.5); c.fillStyle = vbok(c, -Wd * 0.4, Wd * 0.7, [[0, o.col2 || C.umber3], [0.45, o.col || C.umber2], [1, o.col || C.umber]]); c.fill(vane); c.restore();
      c.save(); c.clip(vane);
      // barbs
      c.strokeStyle = 'rgba(29,31,42,0.32)'; c.lineWidth = Math.max(1.2, Wd * 0.025);
      for (let s = quillEnd + 0.04; s < sEnd; s += 0.045) { const x0 = s * L, y0 = sy(s); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + Wd * 0.5, y0 + Wd * 0.75); c.moveTo(x0, y0); c.lineTo(x0 + Wd * 0.28, y0 - Wd * 0.36); c.stroke(); }
      // light band on the outer vane
      c.fillStyle = 'rgba(255,240,215,0.12)'; c.fillRect(0, -Wd, L, Wd * 0.75);
      if (keep < 1) { // charring towards the burnt edge
        const g = c.createLinearGradient(sEnd * L - Wd * 2.2, 0, sEnd * L, 0); g.addColorStop(0, 'rgba(38,32,29,0)'); g.addColorStop(0.6, 'rgba(38,32,29,0.85)'); g.addColorStop(1, C.char); c.fillStyle = g; c.fillRect(0, -Wd, L, Wd * 2);
        if (o.ember) { const gg = c.createRadialGradient(sEnd * L, Wd * 0.15, 0, sEnd * L, Wd * 0.15, Wd * 0.9); gg.addColorStop(0, `rgba(240,130,50,${0.55 * o.ember * (0.8 + 0.2 * Math.sin(t * 9))})`); gg.addColorStop(1, 'rgba(240,130,50,0)'); c.fillStyle = gg; c.fillRect(sEnd * L - Wd, -Wd, Wd * 2, Wd * 2); const r = H.rng(77 + (o.seed || 0)); for (let k = 0; k < 7; k++) { const fl = 0.5 + 0.5 * Math.sin(t * (7 + k) + k * 2); c.fillStyle = `rgba(224,112,46,${(0.35 + 0.6 * fl) * o.ember})`; c.beginPath(); c.arc(sEnd * L - r() * Wd * 0.5, H.lerp(-Wd * 0.25, Wd * 0.6, r()), Wd * (0.04 + 0.05 * r()), 0, TAU); c.fill(); } }
      }
      c.restore();
      keyline(c, vane, Math.max(2.2, Wd * 0.05));
      if (o.imped) { c.save(); c.strokeStyle = C.key; c.lineWidth = Math.max(2, Wd * 0.05); c.setLineDash([Wd * 0.12, Wd * 0.1]); const s = o.imped; c.beginPath(); c.moveTo(s * L, sy(s) - Wd * 0.3); c.lineTo(s * L, sy(s) + Wd * 0.62); c.stroke(); c.restore(); }
    }
    // rachis + quill
    const qEnd = o.stump ? (o.stumpLen || 0.16) : Math.min(1, keep) * 0.98;
    const sh = []; for (let i = 0; i <= 14; i++) { const s = (qEnd * i) / 14; sh.push([s * L, sy(s)]); }
    const qw = Wd * 0.075, rachis = tube(sh, [qw * 1.25, qw, qw * 0.7, qw * 0.25].slice(0, o.stump ? 2 : 4), 4);
    c.save(); c.translate(1.5, 1); c.fillStyle = '#e9e0c8'; c.fill(rachis); c.restore(); keyline(c, rachis, Math.max(1.6, Wd * 0.03));
    if (o.stump) { // cut face: an open oval
      const ex = qEnd * L, ey = sy(qEnd); c.fillStyle = C.char; c.beginPath(); c.ellipse(ex, ey, qw * 0.25, qw * 0.5, 0, 0, TAU); c.fill(); }
    c.restore();
  };

  // ---------- bald eagle, front view, perch at y = 0 ----------
  // o: x,y,s, spread 0..1, burn (indices of the viewer-left wing burnt), keep, ember, imped (bool), molt 0..1, blink, look, calm
  const WING_N = 16;
  const wingFeathers = (o, t) => { // right-hand wing (local), returns [{x,y,ang,len,wid,i}]
    const sp = o.spread == null ? 1 : o.spread, flap = (o.flap || 0), out = [];
    const sh = [80, -130], wr = [H.lerp(250, 360, sp), H.lerp(-150, -330, sp) - flap * 90];
    for (let i = 0; i < WING_N; i++) { const u = i / (WING_N - 1);
      const x = H.lerp(sh[0], wr[0], Math.pow(u, 0.85)), y = H.lerp(sh[1], wr[1], Math.pow(u, 0.85));
      const ang = H.lerp(Math.PI / 2 - 0.15, H.lerp(0.25, -0.55, sp) - flap * 0.5, Math.pow(u, 1.25)) + Math.sin(t * 2.1 + i * 0.4) * 0.015;
      const len = H.lerp(300, 400, u) * (u > 0.65 ? 1 : 0.95), wid = H.lerp(78, 60, u);
      out.push({ x, y, ang, len, wid, i }); }
    return { list: out, sh, wr };
  };
  const wing = (c, o, t, side) => {
    const { list, sh, wr } = wingFeathers(o, t);
    c.save(); c.scale(side, 1);
    const burnt = side < 0 ? (o.burn || []) : [];
    list.slice().sort((a, b) => (burnt.indexOf(a.i) >= 0) - (burnt.indexOf(b.i) >= 0)).forEach((f) => {
      const bi = burnt.indexOf(f.i);
      let keep = 1, stump = false, imped = 0, len = f.len;
      if (bi >= 0) { const st = (o.state || 'burnt');
        if (st === 'burnt') keep = (o.keep || [0.42, 0.34, 0.4, 0.36])[bi % 4];
        else if (st === 'stump') stump = true;
        else if (st === 'imped') { imped = 0.17; }
        else if (st === 'molt') { const m = o.molt || 0; len = f.len * H.lerp(0.15, 1, H.clamp(m * 1.3 - bi * 0.08)); }
      }
      feather(c, f.x, f.y, f.ang, { len, wid: f.wid, keep, col: keep < 1 ? '#3a2f2a' : imped ? '#8a6a4c' : undefined, col2: keep < 1 ? '#5c4c42' : imped ? '#b8946c' : undefined, ember: o.ember || 0, stump, stumpLen: 0.16, imped, seed: 30 + f.i, curve: 0.1 }, t);
    });
    // covert band along the arm
    const arm = tube([[sh[0] - 30, sh[1] + 20], [H.lerp(sh[0], wr[0], 0.5), H.lerp(sh[1], wr[1], 0.5) - 20], [wr[0] + 10, wr[1] - 10]], [150, 140, 90]);
    fillKey(c, arm, C.umber, 4.5);
    c.save(); c.clip(arm); c.strokeStyle = 'rgba(160,120,85,0.55)'; c.lineWidth = 3;
    for (let k = 0; k < 3; k++) for (let i = 0; i < 9; i++) { const u = (i + (k % 2) * 0.5) / 8.5, x = H.lerp(sh[0], wr[0], u), y = H.lerp(sh[1], wr[1], u) + 10 + k * 34; c.beginPath(); c.arc(x, y, 24, 0.2, Math.PI - 0.2); c.stroke(); }
    c.restore();
    c.restore();
  };
  const wingPoint = (o, t, idx, frac, side = -1) => { // world-ish point (in eagle local units) on feather idx at frac of its length
    const { list } = wingFeathers(o, t), f = list[idx];
    const sy = 0.1 * f.len * frac * frac * 0.5, lx = f.len * frac;
    return [side * (f.x + Math.cos(f.ang) * lx - Math.sin(f.ang) * sy), f.y + Math.sin(f.ang) * lx + Math.cos(f.ang) * sy];
  };
  const eagle = (c, o, t) => {
    const br = 1 + 0.015 * Math.sin(t * 2.6 + (o.seed || 0));
    c.save(); c.translate(o.x, o.y); c.scale(o.s, o.s);
    // tail fan
    for (let i = -4; i <= 4; i++) { const a = Math.PI / 2 + i * 0.13; feather(c, i * 10, 90, a, { len: 190, wid: 66, col: '#ebe5d6', col2: '#fbf7ee', curve: 0.02 }, t); }
    wing(c, o, t, -1); wing(c, o, t, 1);
    // body
    c.save(); c.scale(1, br);
    const body = new Path2D(); body.moveTo(0, -250); body.bezierCurveTo(150, -250, 175, -60, 120, 80); body.bezierCurveTo(90, 150, -90, 150, -120, 80); body.bezierCurveTo(-175, -60, -150, -250, 0, -250); body.closePath();
    fillKey(c, body, C.umber, 5);
    c.save(); c.clip(body); c.strokeStyle = 'rgba(170,130,95,0.5)'; c.lineWidth = 3; const r = H.rng(9);
    for (let j = 0; j < 7; j++) for (let i = -4; i <= 4; i++) { const x = i * 34 + (j % 2) * 17, y = -150 + j * 36; c.beginPath(); c.arc(x, y, 18, 0.3, Math.PI - 0.3); c.stroke(); }
    c.restore();
    c.restore();
    // legs + talons gripping the perch
    for (const sd of [-1, 1]) { const lg = tube([[sd * 50, 90], [sd * 58, 0]], [60, 44]); fillKey(c, lg, C.umber2, 3.5);
      const ft = tube([[sd * 58, -20], [sd * 60, 0]], [34, 30]); fillKey(c, ft, C.talon, 3);
      c.save(); c.strokeStyle = C.key; c.lineWidth = 7; c.lineCap = 'round'; for (const dx of [-26, 0, 26]) { c.beginPath(); c.moveTo(sd * 60 + dx * 0.5, 0); c.quadraticCurveTo(sd * 60 + dx, 26, sd * 60 + dx * 1.2, 34); c.stroke(); } c.restore(); }
    // head
    c.save(); c.translate(0, -265 + Math.sin(t * 1.3) * 4); c.rotate((o.tilt || 0) + Math.sin(t * 0.9) * 0.03);
    const hd = new Path2D(); hd.moveTo(-95, 30); hd.bezierCurveTo(-120, -40, -80, -120, 0, -125); hd.bezierCurveTo(80, -120, 120, -40, 95, 30); hd.bezierCurveTo(70, 70, -70, 70, -95, 30); hd.closePath();
    fillKey(c, hd, C.head, 5);
    c.save(); c.clip(hd); c.strokeStyle = 'rgba(29,31,42,0.25)'; c.lineWidth = 2.5; for (let i = 0; i < 9; i++) { const x = -70 + i * 18; c.beginPath(); c.moveTo(x, -90 + (i % 2) * 10); c.quadraticCurveTo(x - 4, -70, x - 10, -56); c.stroke(); } c.restore();
    // eyes with heavy brows (fierce unless calm)
    const bl = Math.max(o.blink || 0, blinkAt(t, o.seed || 1)), lk = o.look || 0;
    for (const sd of [-1, 1]) { const ex = sd * 48, ey = -38;
      const eye = new Path2D(); eye.ellipse(ex, ey, 20, 17 * (1 - bl * 0.9), 0, 0, TAU); c.fillStyle = C.iris; c.fill(eye);
      if (bl < 0.8) { c.fillStyle = C.key; c.beginPath(); c.arc(ex + lk * 6, ey + 1, 8, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(ex + lk * 6 + 3, ey - 3, 2.6, 0, TAU); c.fill(); }
      keyline(c, eye, 3.5);
      const brow = o.calm ? 0.12 : 0.42; c.save(); c.strokeStyle = C.key; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(ex - sd * 30, ey - 22 - brow * 4); c.lineTo(ex + sd * 26, ey - 22 + sd * 0 - brow * 30 * -1 * (sd > 0 ? 1 : 1) * 0.4); c.stroke(); c.restore(); }
    // beak, front view: broad yellow cere narrowing to a hooked tip
    const bk = new Path2D(); bk.moveTo(-40, -22); bk.quadraticCurveTo(0, -36, 40, -22); bk.quadraticCurveTo(34, 30, 10, 62); bk.quadraticCurveTo(0, 82, -10, 62); bk.quadraticCurveTo(-34, 30, -40, -22); bk.closePath();
    fillKey(c, bk, C.beak, 4.5);
    c.save(); c.clip(bk); c.fillStyle = C.beak2; c.fillRect(-60, 30, 120, 60); c.restore(); keyline(c, bk, 4.5);
    c.fillStyle = C.key; c.beginPath(); c.ellipse(-14, -6, 5, 3, 0.3, 0, TAU); c.fill(); c.beginPath(); c.ellipse(14, -6, 5, 3, -0.3, 0, TAU); c.fill();
    c.restore();
    c.restore();
  };
  const blinkAt = (t, seed) => { const per = 2.9 + (seed % 3) * 0.37, ph = (t + 1.1 + seed * 0.53) % per; return ph < 0.15 ? Math.sin((ph / 0.15) * Math.PI) : 0; };

  // ---------- eagle head, side view, facing right; neck base at (0,0) ----------
  const headSide = (c, x, y, s, o, t) => {
    c.save(); c.translate(x, y); c.scale(s, s); c.rotate((o.tilt || 0) + Math.sin(t * 1.1) * 0.02);
    const neck = new Path2D(); neck.moveTo(-230, 260); neck.quadraticCurveTo(-200, 60, -120, -40); neck.lineTo(120, -20); neck.quadraticCurveTo(170, 120, 230, 260); neck.closePath();
    fillKey(c, neck, C.umber, 5);
    c.save(); c.clip(neck); c.strokeStyle = 'rgba(170,130,95,0.5)'; c.lineWidth = 3; for (let j = 0; j < 5; j++) for (let i = -5; i <= 5; i++) { c.beginPath(); c.arc(i * 40 + (j % 2) * 20, 40 + j * 44, 20, 0.3, Math.PI - 0.3); c.stroke(); } c.restore();
    const hd = new Path2D(); hd.moveTo(-170, 20); hd.bezierCurveTo(-200, -160, -40, -260, 70, -230); hd.bezierCurveTo(170, -200, 210, -120, 200, -60); hd.lineTo(150, 30); hd.bezierCurveTo(60, 70, -100, 80, -170, 20); hd.closePath();
    fillKey(c, hd, C.head, 5);
    c.save(); c.clip(hd); c.strokeStyle = 'rgba(29,31,42,0.25)'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const x = -160 + i * 24; c.beginPath(); c.moveTo(x, 30 - (i % 2) * 14); c.quadraticCurveTo(x - 12, 0, x - 26, -12); c.stroke(); } c.restore();
    // beak: deep yellow hook
    const bk = new Path2D(); bk.moveTo(150, -110); bk.bezierCurveTo(230, -130, 330, -100, 350, -20); bk.bezierCurveTo(358, 20, 336, 60, 312, 44); bk.bezierCurveTo(318, 10, 300, -10, 270, -6);
    if (o.open) { bk.lineTo(270, 4 + o.open * 30); bk.lineTo(170, 10 + o.open * 20); } bk.bezierCurveTo(220, 8, 180, 10, 150, 0); bk.closePath();
    fillKey(c, bk, C.beak, 5);
    c.save(); c.clip(bk); c.fillStyle = C.beak2; c.beginPath(); c.ellipse(320, 40, 60, 40, 0, 0, TAU); c.fill(); c.restore(); keyline(c, bk, 5);
    const cere = new Path2D(); cere.moveTo(150, -110); cere.quadraticCurveTo(190, -122, 222, -112); cere.lineTo(212, -10); cere.quadraticCurveTo(180, 0, 150, 0); cere.closePath(); fillKey(c, cere, '#e8bd4a', 4);
    c.fillStyle = C.key; c.beginPath(); c.ellipse(198, -78, 12, 6, -0.3, 0, TAU); c.fill();
    // eye under a heavy brow
    const bl = Math.max(o.blink || 0, blinkAt(t, o.seed || 2)), ex = 78, ey = -118;
    const eye = new Path2D(); eye.ellipse(ex, ey, 30, 26 * (1 - bl * 0.9), 0, 0, TAU); c.fillStyle = C.iris; c.fill(eye);
    if (bl < 0.8) { c.fillStyle = C.key; c.beginPath(); c.arc(ex + 6 + (o.look || 0) * 8, ey + 2, 12, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(ex + 11, ey - 4, 4, 0, TAU); c.fill(); }
    keyline(c, eye, 4);
    c.save(); c.strokeStyle = C.key; c.lineWidth = 9; c.lineCap = 'round'; const br = o.calm ? 0 : 1; c.beginPath(); c.moveTo(ex - 46, ey - 38 + br * 2); c.quadraticCurveTo(ex, ey - 46 - (1 - br) * 6, ex + 50, ey - 30 + br * 10); c.stroke(); c.restore();
    c.restore();
  };

  // ---------- small side-view raptor (a falcon on a glove), facing right, feet at (0,0) ----------
  const falcon = (c, x, y, s, t) => {
    c.save(); c.translate(x, y); c.scale(s, s);
    const tl = new Path2D(); tl.moveTo(-40, -60); tl.lineTo(-150, 120); tl.lineTo(-110, 140); tl.lineTo(-10, -20); tl.closePath(); fillKey(c, tl, '#59606e', 4);
    const bd = new Path2D(); bd.ellipse(0, -110, 70, 110, 0.35, 0, TAU); fillKey(c, bd, '#e9e1cd', 5);
    c.save(); c.clip(bd); c.fillStyle = C.key; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { c.beginPath(); c.ellipse(-20 + j * 22, -150 + i * 30, 5, 3, 0, 0, TAU); c.fill(); } c.restore();
    const wg = new Path2D(); wg.moveTo(-10, -190); wg.bezierCurveTo(-90, -170, -140, -40, -120, 60); wg.bezierCurveTo(-60, 0, -20, -80, 30, -140); wg.closePath(); fillKey(c, wg, '#4d5563', 4.5);
    const hd = new Path2D(); hd.arc(40, -220, 52, 0, TAU); fillKey(c, hd, '#4d5563', 4.5);
    c.save(); c.clip(hd); c.fillStyle = '#eee6d2'; c.beginPath(); c.ellipse(58, -190, 34, 30, 0, 0, TAU); c.fill(); c.fillStyle = '#2b2f38'; c.beginPath(); c.moveTo(40, -210); c.lineTo(52, -150); c.lineTo(30, -150); c.closePath(); c.fill(); c.restore(); keyline(c, hd, 4.5);
    const bk = new Path2D(); bk.moveTo(84, -232); bk.quadraticCurveTo(112, -230, 114, -204); bk.quadraticCurveTo(104, -210, 90, -206); bk.closePath(); fillKey(c, bk, C.beak, 3.5);
    const bl = blinkAt(t, 5); c.fillStyle = C.key; c.beginPath(); c.ellipse(62, -228, 11, 11 * (1 - bl * 0.9), 0, 0, TAU); c.fill(); c.strokeStyle = C.beak; c.lineWidth = 4; c.stroke();
    // jesses
    c.strokeStyle = '#7a4b2a'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, -10); c.quadraticCurveTo(10 + Math.sin(t * 3) * 8, 50, -6, 110); c.stroke();
    c.restore();
  };

  // ---------- hands and tools ----------
  // a hand coming in from the frame edge, holding forceps whose tip is at (x,y), pointing along ang
  const forceps = (c, x, y, ang, s, t, hold) => {
    c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
    if (hold) hold();
    c.save(); c.strokeStyle = '#8f98a3'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -4); c.lineTo(-300, -26); c.moveTo(0, 4); c.lineTo(-300, 26); c.stroke(); c.strokeStyle = C.key; c.lineWidth = 3; c.stroke(); c.restore();
    const arm = tube([[-360, 0], [-800, 70], [-2200, 300]], [130, 200, 300]);
    c.save(); c.translate(2.5, 1.5); c.fillStyle = C.ind; c.fill(arm); c.restore();
    c.save(); c.clip(arm); c.strokeStyle = 'rgba(241,232,210,0.55)'; c.lineWidth = 3; for (let j = -12; j < 12; j++) for (let i = -24; i < 2; i++) { const X = i * 50 + (j % 2) * 25, Y = j * 30; c.beginPath(); c.moveTo(X - 12, Y); c.lineTo(X, Y - 12); c.lineTo(X + 12, Y); c.lineTo(X, Y + 12); c.closePath(); c.stroke(); } c.restore();
    keyline(c, arm, 5);
    const hd = new Path2D(); hd.ellipse(-330, 0, 86, 64, 0.1, 0, TAU); fillKey(c, hd, C.skin, 4);
    c.save(); c.strokeStyle = C.key; c.lineWidth = 3.5; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(-280 + i * 2, -30 + i * 28, 26, -0.9, 0.9); c.stroke(); } c.restore();
    c.restore();
  };
  const scissors = (c, x, y, ang, s, open) => {
    c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
    for (const sd of [-1, 1]) { c.save(); c.rotate(sd * open * 0.35);
      const bl = new Path2D(); bl.moveTo(0, 0); bl.lineTo(230, sd * 6); bl.lineTo(240, 0); bl.lineTo(0, sd * -14); bl.closePath(); fillKey(c, bl, '#c8ccd0', 3.5);
      const hd = new Path2D(); hd.ellipse(-110, sd * 34, 62, 38, 0, 0, TAU); hd.ellipse(-110, sd * 34, 34, 18, 0, 0, TAU, true); c.save(); c.translate(2.5, 1.5); c.fillStyle = C.red; c.fill(hd, 'evenodd'); c.restore(); keyline(c, hd, 4);
      c.strokeStyle = C.key; c.lineWidth = 12; c.beginPath(); c.moveTo(-50, sd * 22); c.lineTo(0, 0); c.stroke(); c.restore(); }
    c.fillStyle = C.gold; c.beginPath(); c.arc(0, 0, 12, 0, TAU); c.fill(); c.strokeStyle = C.key; c.lineWidth = 3; c.stroke();
    c.restore();
  };
  const bambooStick = (c, x, y, ang, len, wid, shave) => {
    c.save(); c.translate(x, y); c.rotate(ang);
    const b = new Path2D(); b.moveTo(-len / 2, -wid / 2 * 0.7); b.lineTo(len / 2, -wid / 2 * 0.7); b.lineTo(len / 2 + wid * 0.6, 0); b.lineTo(len / 2, wid / 2 * 0.7); b.lineTo(-len / 2, wid / 2 * 0.7); b.lineTo(-len / 2 - wid * 0.6, 0); b.closePath();
    c.save(); c.translate(2.5, 1.5); c.fillStyle = vbok(c, -wid / 2, wid / 2, [[0, '#e3d293'], [0.5, C.bamboo], [1, C.bamboo2]]); c.fill(b); c.restore();
    c.save(); c.clip(b); c.strokeStyle = 'rgba(110,90,40,0.5)'; c.lineWidth = 2; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(-len / 2, i * wid * 0.09); c.lineTo(len / 2, i * wid * 0.09); c.stroke(); } c.restore();
    keyline(c, b, Math.max(2.5, wid * 0.08));
    c.restore();
  };

  // ---------- grounds ----------
  const snowWindow = (c, cx, cy, r, t, season = 'winter') => {
    c.save(); const win = new Path2D(); win.arc(cx, cy, r, 0, TAU); c.clip(win);
    const sky = { winter: [C.indD, C.ind, C.light], spring: ['#7d8fb0', '#c7b9c9', '#efd9d6'], summer: ['#2f5e8a', '#6f9fc3', '#cfe0dc'], autumn: ['#6a4a5e', '#c97d4e', '#ecc98f'] }[season];
    c.fillStyle = vbok(c, cy - r, cy + r * 0.3, [[0, sky[0]], [0.55, sky[1]], [1, sky[2]]]); c.fillRect(cx - r, cy - r, r * 2, r * 2);
    // far mountain + hills
    const m = new Path2D(); m.moveTo(cx - r, cy + r * 0.2); m.lineTo(cx - r * 0.2, cy - r * 0.38); m.lineTo(cx + r * 0.05, cy - r * 0.3); m.lineTo(cx + r * 0.6, cy + r * 0.1); m.lineTo(cx + r, cy + r * 0.25); m.lineTo(cx + r, cy + r); m.lineTo(cx - r, cy + r); m.closePath();
    c.fillStyle = season === 'winter' ? C.mid : season === 'autumn' ? '#8a5a3a' : C.moss; c.fill(m);
    const cap = new Path2D(); cap.moveTo(cx - r * 0.36, cy - r * 0.27); cap.lineTo(cx - r * 0.2, cy - r * 0.38); cap.lineTo(cx + r * 0.05, cy - r * 0.3); cap.lineTo(cx + r * 0.14, cy - r * 0.22); cap.lineTo(cx, cy - r * 0.25); cap.lineTo(cx - r * 0.15, cy - r * 0.2); cap.closePath();
    c.fillStyle = C.snow; c.fill(cap);
    const g = new Path2D(); g.moveTo(cx - r, cy + r * 0.45); g.quadraticCurveTo(cx, cy + r * 0.2, cx + r, cy + r * 0.5); g.lineTo(cx + r, cy + r); g.lineTo(cx - r, cy + r); g.closePath();
    c.fillStyle = season === 'winter' ? C.snow : season === 'spring' ? '#a9b98a' : season === 'summer' ? '#6f8f55' : '#b0763f'; c.fill(g);
    // pine silhouettes
    c.fillStyle = season === 'winter' ? '#2c3e3a' : '#33472f'; for (let i = 0; i < 4; i++) { const px = cx - r * 0.7 + i * r * 0.45, py = cy + r * 0.42 - (i % 2) * 18; c.beginPath(); c.moveTo(px, py - 110); c.lineTo(px + 40, py); c.lineTo(px - 40, py); c.closePath(); c.fill(); }
    // falling snow / petals / leaves
    const r0 = H.rng(season.length * 13); const col = { winter: 'rgba(250,248,240,0.95)', spring: 'rgba(240,190,200,0.95)', summer: 'rgba(0,0,0,0)', autumn: 'rgba(200,80,40,0.95)' }[season];
    c.fillStyle = col; for (let i = 0; i < 46; i++) { const sx = r0.range(-r, r), sp = r0.range(40, 90), ph = r0(); const yy = ((ph * 2 * r + t * sp) % (2 * r)) - r; c.beginPath(); c.arc(cx + sx + Math.sin(t * 1.5 + i) * 14, cy + yy, r0.range(4, 9), 0, TAU); c.fill(); }
    c.restore();
    c.save(); c.lineWidth = 22; c.strokeStyle = C.wood2; c.beginPath(); c.arc(cx, cy, r + 8, 0, TAU); c.stroke(); c.lineWidth = 5; c.strokeStyle = C.key; c.beginPath(); c.arc(cx, cy, r + 19, 0, TAU); c.stroke(); c.beginPath(); c.arc(cx, cy, r - 3, 0, TAU); c.stroke(); c.restore();
  };
  const room = (c, t, wall = '#d9c9a4') => {
    c.fillStyle = vbok(c, 0, 1500, [[0, H.rgba(H.mix(wall, '#6b5536', 0.35))], [0.6, wall], [1, H.rgba(H.mix(wall, '#fff3dc', 0.3))]]); c.fillRect(-300, -300, W + 600, 2600);
    // plank floor
    c.fillStyle = vbok(c, 1380, 2000, [[0, '#a7794c'], [1, '#6e4a2c']]); c.fillRect(-300, 1380, W + 600, 900);
    c.strokeStyle = 'rgba(40,25,15,0.45)'; c.lineWidth = 3; for (let y = 1410; y < 2100; y += 46) { c.beginPath(); c.moveTo(-300, y); c.lineTo(W + 300, y); c.stroke(); }
    c.fillStyle = C.key; c.fillRect(-300, 1376, W + 600, 8);
  };
  const perch = (c, x, y, wd) => { const p = new Path2D(); p.moveTo(x - wd / 2, y - 20); p.quadraticCurveTo(x, y - 34, x + wd / 2, y - 18); p.lineTo(x + wd / 2, y + 30); p.quadraticCurveTo(x, y + 44, x - wd / 2, y + 28); p.closePath(); fillKey(c, p, C.wood, 5);
    c.save(); c.clip(p); c.strokeStyle = 'rgba(40,25,15,0.5)'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(x - wd / 2, y - 10 + i * 9); c.quadraticCurveTo(x, y - 24 + i * 11, x + wd / 2, y - 8 + i * 9); c.stroke(); } c.restore();
    const post = new Path2D(); post.rect(x - 30, y + 30, 60, 600); fillKey(c, post, C.wood2, 5); };
  const kasumi = (c, t, ys, col = 'rgba(216,179,94,0.88)') => { for (const [y, x, wv] of ys) { c.save(); c.fillStyle = col; const p = new Path2D(); p.ellipse(x + Math.sin(t * 0.5 + y) * 24, y, wv, 52, 0, 0, TAU); p.ellipse(x - wv * 0.45 + Math.sin(t * 0.5 + y) * 24, y + 30, wv * 0.6, 44, 0, 0, TAU); c.fill(p); c.strokeStyle = 'rgba(29,31,42,0.4)'; c.lineWidth = 3; c.stroke(p); c.restore(); } };

  // ---------- text ----------
  const SERIF = (s, wgt = 900) => `${wgt} ${s}px "Noto Serif JP"`;
  const cart = (c, txt, x, y, size, p = 1, bg = '#e8d49a', fg = C.key) => {
    if (p <= 0) return; c.save(); c.font = SERIF(size); c.textBaseline = 'middle'; c.textAlign = 'center';
    let tw = c.measureText(txt).width; const wmax = W - 80 - size * 0.95; const sc = Math.min(1, wmax / tw);
    const w2 = tw * sc + size * 0.95, h = size * 1.55, k = 0.8 + 0.2 * H.ease.back(Math.min(1, p));
    x = H.clamp(x, 40 + w2 / 2, W - 40 - w2 / 2);
    c.translate(x, y); c.scale(k, k); c.globalAlpha = Math.min(1, p * 2);
    const r = new Path2D(); r.rect(-w2 / 2, -h / 2, w2, h);
    const v = H.hex(bg), lt = v.map((q) => Math.round(q + (255 - q) * 0.35)), dk = v.map((q) => Math.round(q * 0.9));
    c.fillStyle = vbok(c, -h / 2, h / 2, [[0, `rgb(${lt})`], [0.45, bg], [1, `rgb(${dk})`]]); c.fill(r);
    c.strokeStyle = C.key; c.lineWidth = 5; c.stroke(r); c.lineWidth = 2; c.strokeRect(-w2 / 2 + 8, -h / 2 + 8, w2 - 16, h - 16);
    c.fillStyle = fg; c.scale(sc, 1); c.fillText(txt, 0, size * 0.05); c.restore();
  };
  const seal = (c, x, y, s, glyph, p, rot = 0.05) => {
    if (p <= 0) return; const k = 1 + (1 - Math.min(1, p)) * 0.8; c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); c.globalAlpha = Math.min(1, p * 2);
    c.fillStyle = C.red; c.fillRect(-s / 2, -s / 2, s, s); c.strokeStyle = '#efe2c6'; c.lineWidth = s * 0.06; c.strokeRect(-s * 0.4, -s * 0.4, s * 0.8, s * 0.8);
    c.fillStyle = '#efe2c6'; c.font = SERIF(s * (glyph.length > 2 ? 0.34 : 0.6)); const gw = c.measureText(glyph).width; if (gw > s * 0.72) c.font = SERIF(s * (glyph.length > 2 ? 0.34 : 0.6) * (s * 0.72) / gw); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(glyph, 0, s * 0.03);
    c.restore();
  };
  const bigWord = (c, txt, x, y, size, p, col = C.red) => {
    if (p <= 0) return; c.save(); c.font = SERIF(size); const tw = c.measureText(txt).width, sc = Math.min(1, (W - 140) / (tw + size * 0.2));
    c.translate(x, y); const k = (1.5 - 0.5 * Math.min(1, p)) * sc; c.scale(k, k); c.rotate(-0.04); c.globalAlpha = Math.min(1, p * 2.5);
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    c.strokeStyle = C.key; c.lineWidth = size * 0.22; c.strokeText(txt, 0, 0); c.strokeStyle = C.snow; c.lineWidth = size * 0.13; c.strokeText(txt, 0, 0);
    c.fillStyle = col; c.fillText(txt, 0, 0); c.restore();
  };
  const smoke = (c, x, y, t, s = 1, a = 1) => { c.save(); for (let i = 0; i < 4; i++) { const u = (t * 0.6 + i / 4) % 1; c.globalAlpha = a * (1 - u) * 0.55; c.strokeStyle = '#5b5d66'; c.lineWidth = 10 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y - u * 160 * s); c.bezierCurveTo(x + 30 * s, y - u * 160 * s - 30 * s, x - 30 * s, y - u * 160 * s - 60 * s, x + Math.sin(t + i) * 20 * s, y - u * 160 * s - 90 * s); c.stroke(); } c.restore(); };
  const ring = (c, x, y, rx, ry, p, col = C.red) => { if (p <= 0) return; c.save(); c.strokeStyle = col; c.lineWidth = 9; c.lineCap = 'round'; c.setLineDash([24, 14]); c.globalAlpha = Math.min(1, p * 2); c.beginPath(); c.ellipse(x, y, rx, ry, 0, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, p)); c.stroke(); c.restore(); };
  const arrow = (c, x0, y0, x1, y1, p, col = C.red) => { if (p <= 0) return; const x = H.lerp(x0, x1, Math.min(1, p)), y = H.lerp(y0, y1, Math.min(1, p)), a = Math.atan2(y1 - y0, x1 - x0);
    c.save(); c.strokeStyle = C.key; c.fillStyle = col; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x, y); c.stroke(); c.strokeStyle = col; c.lineWidth = 12; c.stroke();
    c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(34, 0); c.lineTo(-18, -30); c.lineTo(-18, 30); c.closePath(); c.fill(); c.lineWidth = 5; c.strokeStyle = C.key; c.stroke(); c.restore(); };

  const cam = (c, t, a, b, from, to) => { const u = EI(t, a, b), cx = H.lerp(from[0], to[0], u), cy = H.lerp(from[1], to[1], u), z = H.lerp(from[2], to[2], u);
    c.translate(540 + Math.sin(t * 0.9) * 8, 960 + Math.cos(t * 0.7) * 6); c.scale(z, z); c.translate(-cx, -cy); };

  // the rehab room set shared by the hook and the ending (seamless loop)
  const BURN = [6, 7, 8, 9];
  const homeSet = (c, t) => {
    room(c, t, '#d8c7a0');
    snowWindow(c, 540, 640, 470, t, 'winter');
    kasumi(c, t, [[230, 160, 260], [1180, 900, 280]]);
    perch(c, 540, 1330, 520);
  };
  const EG = (o) => Object.assign({ x: 540, y: 1300, s: 1.12, spread: 1, seed: 1 }, o);

  // ---------- scenes ----------
  const SC = {};
  // A. hook: burnt eagle, wings spread; forceps bring a donor feather to the stumps
  SC.hook = (c, t) => {
    homeSet(c, t);
    const p1 = P[1].s;
    c.save(); cam(c, t, p1 - 0.2, p1 + 0.5, [540, 1000, 1.0], [300, 1060, 1.5]);
    const o = EG({ burn: BURN, state: 'burnt', ember: 1, flap: 0.05 * Math.sin(t * 2.4) });
    eagle(c, o, t);
    for (const idx of BURN.slice(1, 3)) { const q = wingPoint(o, t, idx, 0.45); smoke(c, 540 + q[0] * 1.12, 1300 + q[1] * 1.12, t + idx, 1.4, 1.3); }
    ring(c, 540 + wingPoint(o, t, 8, 0.4)[0] * 1.12, 1300 + wingPoint(o, t, 8, 0.4)[1] * 1.12, 220, 180, S(t, w(0, 'burned') - 0.1, w(0, 'feather') + 0.2));
    // donor feather on forceps, sliding in toward the stumps
    const q = wingPoint(o, t, 8, 0.36), tx = 540 + q[0] * 1.12, ty = 1300 + q[1] * 1.12;
    const ap = EI(t, 0.0, 3.4), fx = H.lerp(tx + 120, tx + 30, ap), fy = H.lerp(ty + 160, ty + 40, ap);
    forceps(c, fx, fy, -2.45, 0.72, t, () => { feather(c, 0, 0, 1.15, { len: 480, wid: 96, seed: 3, col: '#5e4231', col2: '#a07a58' }, t); });
    c.restore();
    seal(c, 820, 420, 170, 'DONOR', BK(t, w(1, 'another') - 0.08, 0.3));
    const he = 1 - S(t, 1.45, 1.65); if (he > 0) cart(c, 'FEATHER TRANSPLANT', 540, 250, 100, he, '#e8b07a');
  };
  // B. dead like your hair
  SC.dead = (c, t) => {
    c.fillStyle = vbok(c, 0, 1920, [[0, '#6f7e9a'], [0.5, '#b8b9b4'], [1, '#e4dccb']]); c.fillRect(-200, -200, W + 400, 2400);
    kasumi(c, t, [[300, 300, 300], [1500, 800, 300]]);
    c.save(); cam(c, t, CUT.dead, CUT.burn, [540, 960, 1.04], [540, 960, 1.12]);
    // a big feather on the left, a person's hair on the right (from behind)
    feather(c, 250, 1330, -1.45, { len: 880, wid: 190, seed: 8 }, t);
    // person from behind: shoulders in indigo, long black hair
    c.save(); c.translate(760, 1000);
    const kim = new Path2D(); kim.moveTo(-260, 900); kim.lineTo(-210, 260); kim.quadraticCurveTo(0, 170, 210, 260); kim.lineTo(260, 900); kim.closePath(); fillKey(c, kim, C.ind, 5);
    c.save(); c.clip(kim); c.strokeStyle = 'rgba(241,232,210,0.5)'; c.lineWidth = 3; for (let j = 0; j < 22; j++) for (let i = -6; i < 6; i++) { const X = i * 50 + (j % 2) * 25, Y = 200 + j * 34; c.beginPath(); c.arc(X, Y, 18, Math.PI, 0); c.stroke(); } c.restore();
    const neck = new Path2D(); neck.rect(-50, 120, 100, 120); fillKey(c, neck, C.skin, 4);
    const sway = Math.sin(t * 1.4) * 8, cut = S(t, w(2, 'hair') - 0.12, w(2, 'hair') + 0.05);
    // ears + short hair from behind, a bun, and a long ponytail that gets snipped
    for (const sd of [-1, 1]) { const er = new Path2D(); er.ellipse(sd * 128, -10, 26, 44, 0, 0, TAU); fillKey(c, er, C.skin, 4); }
    const hair = new Path2D(); hair.moveTo(-125, 60); hair.bezierCurveTo(-170, -230, 170, -230, 125, 60); hair.quadraticCurveTo(60, 150, 0, 150); hair.quadraticCurveTo(-60, 150, -125, 60); hair.closePath();
    fillKey(c, hair, '#1c1c24', 5);
    c.save(); c.clip(hair); c.strokeStyle = 'rgba(150,160,190,0.35)'; c.lineWidth = 3; for (let i = -6; i <= 6; i++) { c.beginPath(); c.moveTo(i * 4, -170); c.quadraticCurveTo(i * 22, -40, i * 20, 150); c.stroke(); } c.restore();
    const bun = new Path2D(); bun.arc(0, -150, 62, 0, TAU); fillKey(c, bun, '#1c1c24', 5);
    const tail = new Path2D(); const tl = H.lerp(560, 330, cut); tail.moveTo(-34, -110); tail.quadraticCurveTo(-60 + sway, 120, -20 + sway * 2, tl); tail.lineTo(30 + sway * 2, tl); tail.quadraticCurveTo(50 + sway, 120, 34, -110); tail.closePath();
    fillKey(c, tail, '#1c1c24', 4.5);
    const tie = new Path2D(); tie.rect(-40, -100, 80, 24); fillKey(c, tie, C.red, 3.5);
    if (cut > 0) { const fu = S(t, w(2, 'hair'), w(2, 'hair') + 1.0); c.save(); c.globalAlpha = 1 - S(fu, 0.8, 1); const lk = new Path2D(); const y0 = 330 + fu * 420; lk.moveTo(-20 + sway, y0); lk.quadraticCurveTo(-30, y0 + 120, -10, y0 + 230); lk.lineTo(30, y0 + 230); lk.quadraticCurveTo(40, y0 + 110, 30 + sway, y0); lk.closePath(); fillKey(c, lk, '#1c1c24', 4); c.restore(); }
    c.restore();
    scissors(c, 980 + Math.sin(t * 2) * 6, 1330, -2.9, 0.9, cut < 1 ? 0.6 * (1 - cut) + 0.1 * Math.abs(Math.sin(t * 6)) : 0.05);
    c.restore();
    cart(c, 'FEATHER = DEAD', 540, 300, 96, BK(t, w(2, 'feather') - 0.1), '#e8d49a');
    cart(c, 'SO IS HAIR', 540, 480, 96, BK(t, w(2, 'hair') - 0.1), '#e8b07a');
  };
  // C. burnt and stuck until the molt: wing close-up, embers
  SC.burn = (c, t) => {
    homeSet(c, t);
    c.save(); cam(c, t, CUT.burn, CUT.year, [300, 1080, 1.9], [290, 1100, 2.1]);
    const o = EG({ burn: BURN, state: 'burnt', ember: 1, flap: 0.03 * Math.sin(t * 2) });
    eagle(c, o, t);
    for (const idx of BURN) { const q = wingPoint(o, t, idx, 0.42); smoke(c, 540 + q[0] * 1.12, 1300 + q[1] * 1.12, t * 1.2 + idx, 0.6); }
    c.restore();
    const hb = S(t, w(3, 'broken') - 0.1, w(3, 'broken') + 0.2); if (hb > 0) seal(c, 830, 520, 180, 'NO HEAL', BK(t, w(3, 'broken') - 0.1, 0.3));
    cart(c, 'STUCK TILL THE MOLT', 540, 300, 88, BK(t, w(3, 'molts') - 0.15), '#e8d49a');
  };
  // D. a whole year: seasons turn in the round window, counter runs to 12 months
  SC.year = (c, t) => {
    const yu = S(t, w(4, 'take') - 0.1, w(4, 'year') + 0.4), seasons = ['winter', 'spring', 'summer', 'autumn', 'winter'], si = Math.min(4, Math.floor(yu * 4.999));
    room(c, t, '#cdbb93');
    c.save(); cam(c, t, CUT.year, CUT.cage, [540, 900, 1.0], [540, 880, 1.06]);
    snowWindow(c, 540, 760, 500, t, seasons[si]);
    // wooden aviary bars over the window
    c.save(); for (let i = 0; i < 6; i++) { const x = 120 + i * 168; const b = new Path2D(); b.rect(x - 16, 180, 32, 1250); fillKey(c, b, C.wood2, 4); } const hb = new Path2D(); hb.rect(40, 1040, 1000, 34); fillKey(c, hb, C.wood2, 4); c.restore();
    // the eagle behind the bars, side view, looking out
    headSide(c, 260, 1480, 1.25, { calm: true, look: 0.4, seed: 4, tilt: -0.08 }, t);
    c.restore();
    const months = Math.max(1, Math.round(yu * 12));
    cart(c, months + (months === 1 ? ' MONTH' : ' MONTHS'), 540, 290, 110, S(t, CUT.year, CUT.year + 0.15), months >= 12 ? '#e8b07a' : '#e8d49a');
  };
  // E. grounded: a fish leaps past outside, the eagle can't go
  SC.cage = (c, t) => {
    room(c, t, '#c8b58c');
    c.save(); cam(c, t, CUT.cage, CUT.snip, [600, 1000, 1.08], [640, 1040, 1.18]);
    // river outside
    c.fillStyle = vbok(c, 200, 1300, [[0, C.indD], [0.5, C.ind], [1, C.mid]]); c.fillRect(40, 200, 1000, 1200);
    c.save(); c.strokeStyle = 'rgba(241,232,210,0.7)'; c.lineWidth = 5; for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) { const x = 60 + i * 190 + (j % 2) * 95 + Math.sin(t * 1.2 + j) * 20, y = 760 + j * 70; c.beginPath(); c.arc(x, y, 44, Math.PI + 0.3, -0.3); c.stroke(); } c.restore();
    c.fillStyle = C.snow; c.fillRect(40, 200, 1000, 300); c.fillStyle = C.mid; c.beginPath(); c.moveTo(40, 500); c.lineTo(400, 340); c.lineTo(700, 470); c.lineTo(1040, 380); c.lineTo(1040, 560); c.lineTo(40, 560); c.fill();
    // salmon leap on 'hunt'
    const lu = S(t, w(5, 'hunt') - 0.6, w(5, 'hunt') + 0.7);
    if (lu > 0 && lu < 1) { const x = H.lerp(880, 420, lu), y = 900 - Math.sin(lu * Math.PI) * 360; c.save(); c.translate(x, y); c.rotate(-Math.cos(lu * Math.PI) * 0.9 + Math.PI);
      const f = new Path2D(); f.moveTo(-120, 0); f.quadraticCurveTo(0, -60, 120, -6); f.lineTo(170, -40); f.lineTo(160, 30); f.lineTo(120, 6); f.quadraticCurveTo(0, 50, -120, 0); f.closePath(); fillKey(c, f, '#c9705a', 4); c.fillStyle = C.key; c.beginPath(); c.arc(-80, -8, 7, 0, TAU); c.fill(); c.restore();
      c.save(); c.fillStyle = 'rgba(241,232,210,0.9)'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(880 + (i - 4) * 22, 940 - Math.abs(i - 4) * 14 * (1 - lu), 8, 0, TAU); c.fill(); } c.restore(); }
    for (let i = 0; i < 7; i++) { const x = 80 + i * 150; const b = new Path2D(); b.rect(x - 18, 150, 36, 1400); fillKey(c, b, C.wood2, 4); }
    // eagle head close behind bars, eyes following the fish
    headSide(c, 270, 1500, 1.5, { calm: false, look: lu > 0 ? 1 : 0.3, seed: 6, tilt: lu > 0 ? -0.12 : 0, open: bump(t, w(5, 'hunt'), 0.6) }, t);
    const bar = new Path2D(); bar.rect(392, 150, 40, 1450); fillKey(c, bar, C.wood2, 4);
    c.restore();
    bigWord(c, 'GROUNDED', 540, 300, 120, BK(t, w(5, 'grounded') - 0.1, 0.35));
  };
  // F. snip near the base, keep the stump, pick a donor feather
  SC.snip = (c, t) => {
    homeSet(c, t);
    const sn = w(6, 'snip'), stp = w(7, 'stump'), don = w(7, 'donor');
    const tray = t > don - 0.3;
    c.save();
    if (!tray) cam(c, t, CUT.snip, CUT.snip + 0.6, [300, 1100, 2.1], [290, 1120, 2.25]);
    else cam(c, t, don - 0.3, CUT.match, [540, 1100, 1.0], [540, 1120, 1.06]);
    if (!tray) {
      const cutDone = t > sn + 0.15;
      const o = EG({ burn: BURN, state: cutDone ? 'stump' : 'burnt', ember: cutDone ? 0 : 0.5 });
      eagle(c, o, t);
      // the clipped piece falls away
      if (cutDone) { const fu = S(t, sn + 0.15, sn + 1.4); const q = wingPoint(o, t, 7, 0.2); c.save(); c.globalAlpha = 1 - S(t, sn + 1.1, sn + 1.4); feather(c, 540 + q[0] * 1.12 - fu * 60, 1300 + q[1] * 1.12 + fu * 260, -2.6 + fu * 0.8, { len: 340 * 1.12, wid: 66 * 1.12, keep: 0.45, seed: 41 }, t); c.restore(); }
      const q = wingPoint(o, t, 7, 0.16), sx = 540 + q[0] * 1.12, sy = 1300 + q[1] * 1.12;
      scissors(c, sx + 190, sy + 40, Math.PI + 0.25, 0.75, t < sn ? 0.8 - S(t, CUT.snip, sn) * 0.1 : Math.max(0, 0.8 - S(t, sn - 0.05, sn + 0.12) * 0.8));
      if (t > stp - 0.15) ring(c, sx - 20, sy + 10, 110, 90, S(t, stp - 0.15, stp + 0.3));
    } else {
      // a feather library tray: matched donor feathers in labelled slots
      c.fillStyle = vbok(c, 600, 1700, [[0, '#7b5634'], [1, '#5a3c22']]); const tr = new Path2D(); tr.rect(70, 560, 940, 1120); fillKey(c, tr, '#7b5634', 6);
      for (let i = 0; i < 5; i++) { const y = 650 + i * 205; c.fillStyle = '#efe4c9'; c.fillRect(110, y, 860, 170); c.strokeStyle = C.key; c.lineWidth = 4; c.strokeRect(110, y, 860, 170);
        const pick = i === 2, lift = pick ? EO(t, don - 0.1, don + 0.5) : 0;
        feather(c, 160, y + 90 - lift * 60, -0.05 + (pick ? Math.sin(t * 3) * 0.02 : 0), { len: 760 - i * 25, wid: 120, seed: 50 + i, col: i === 4 ? '#5a4030' : undefined }, t);
        c.fillStyle = C.key; c.font = SERIF(34, 700); c.textAlign = 'left'; c.fillText(['P6', 'P7', 'P8', 'P9', 'P10'][i], 890, y + 40); }
      ring(c, 540, 1060, 470, 130, S(t, don, don + 0.4));
    }
    c.restore();
    cart(c, 'SNIP', 540, 300, 120, BK(t, sn - 0.08) * (1 - S(t, don - 0.35, don - 0.3)), '#e8b07a');
    cart(c, 'KEEP THE STUMP', 540, 470, 88, BK(t, stp - 0.1) * (1 - S(t, don - 0.35, don - 0.3)), '#e8d49a');
    cart(c, 'DONOR FEATHER', 540, 360, 100, BK(t, don - 0.1), '#e8b07a');
  };
  // G. same length, same curve, from a bird that died
  SC.match = (c, t) => {
    c.fillStyle = vbok(c, 0, 1920, [[0, '#4f6b5e'], [0.55, C.sage], [1, '#e3e0c8']]); c.fillRect(-200, -200, W + 400, 2400);
    kasumi(c, t, [[260, 760, 280]]);
    c.save(); cam(c, t, CUT.match, CUT.clever, [560, 960, 1.12], [560, 960, 1.2]);
    const L1 = w(8, 'length'), C1 = w(8, 'curve');
    // stump outline (ghost of the old feather) vs donor sliding over it
    c.save(); c.setLineDash([22, 16]); c.strokeStyle = C.key; c.lineWidth = 6; c.globalAlpha = 0.8;
    c.translate(120, 860); c.rotate(-0.08); const L = 880, Wd = 260; const ghost = new Path2D(); ghost.moveTo(80, 0); ghost.quadraticCurveTo(L * 0.5, -Wd * 0.4, L, 30); ghost.quadraticCurveTo(L * 0.6, Wd * 0.9, 80, 30); c.stroke(ghost); c.restore();
    feather(c, 120, 860, -0.08, { len: 160, wid: 260, stump: true, stumpLen: 0.95, seed: 60 }, t);
    const sl = EO(t, CUT.match, L1 + 0.2);
    feather(c, H.lerp(260, 140, sl), H.lerp(1140, 870, sl), -0.08, { len: 900, wid: 200, seed: 61 }, t);
    // ruler
    c.save(); c.translate(120, 1180); const ru = new Path2D(); ru.rect(0, 0, 900, 70); fillKey(c, ru, '#e9d9a8', 4); c.strokeStyle = C.key; c.lineWidth = 3; for (let i = 0; i <= 30; i++) { c.beginPath(); c.moveTo(i * 30, 0); c.lineTo(i * 30, i % 5 ? 22 : 40); c.stroke(); } c.restore();
    // curve gauge
    if (t > C1 - 0.2) { c.save(); c.strokeStyle = C.red; c.lineWidth = 8; c.setLineDash([18, 12]); c.globalAlpha = S(t, C1 - 0.2, C1); c.beginPath(); c.moveTo(220, 860); c.quadraticCurveTo(600, 790, 1000, 815); c.stroke(); c.restore(); }
    c.restore();
    cart(c, 'SAME LENGTH', 540, 330, 96, BK(t, L1 - 0.1), '#e8d49a');
    cart(c, 'SAME CURVE', 540, 500, 96, BK(t, C1 - 0.1), '#e8b07a');
    // a quiet, respectful note: the donor's tag
    const dd = BK(t, w(8, 'died') - 0.15);
    if (dd > 0) { c.save(); c.globalAlpha = Math.min(1, dd * 2); c.translate(700, 1390); c.rotate(0.06); const tg = new Path2D(); tg.rect(-180, -70, 360, 140); fillKey(c, tg, '#efe4c9', 4); c.fillStyle = C.key; c.font = SERIF(44, 900); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('DONOR BIRD', 0, 0); c.strokeStyle = '#a33'; c.lineWidth = 4; c.beginPath(); c.moveTo(-180, -40); c.quadraticCurveTo(-260, -120, -320, -60); c.stroke(); c.restore(); }
  };
  // H. the clever part: whittle a bamboo stick
  SC.clever = (c, t) => {
    c.fillStyle = vbok(c, 0, 1920, [[0, '#7a3f35'], [0.5, C.rose], [1, '#ead2b5']]); c.fillRect(-200, -200, W + 400, 2400);
    kasumi(c, t, [[320, 240, 300], [1760, 860, 300]]);
    c.save(); cam(c, t, CUT.clever, CUT.splice, [520, 1010, 1.4], [540, 1010, 1.55]);
    const wh = w(10, 'whittle'), bb = w(10, 'bamboo');
    // a bamboo stalk on the left
    for (let k = 0; k < 2; k++) { const x = 120 + k * 90; c.save(); const st = new Path2D(); st.rect(x - 34, -200, 68, 2400); fillKey(c, st, k ? '#7f9a5a' : '#90ad66', 5); c.strokeStyle = C.key; c.lineWidth = 5; for (let y = 60 + k * 90; y < 2000; y += 260) { c.beginPath(); c.moveTo(x - 36, y); c.lineTo(x + 36, y); c.stroke(); } c.restore(); }
    // knife + stick + curling shavings
    const sh = (t - wh) * 3.2;
    bambooStick(c, 600, 1000, -0.2 + Math.sin(t * 5) * 0.03, 640, H.lerp(80, 46, S(t, wh, bb + 0.8)), 0);
    if (t > wh - 0.2) { const kx = 760 - ((t * 420) % 260), ky = 970 + 0.2 * 0; c.save(); c.translate(kx, ky - 60); c.rotate(-0.2);
      const bl = new Path2D(); bl.moveTo(0, 0); bl.lineTo(-200, -6); bl.lineTo(-210, 30); bl.lineTo(0, 30); bl.closePath(); fillKey(c, bl, '#cfd3d6', 4);
      const hd = new Path2D(); hd.rect(0, -6, 220, 44); fillKey(c, hd, C.wood2, 4); c.restore();
      c.save(); const r = H.rng(70); for (let i = 0; i < 8; i++) { const u = ((t - wh) * 0.9 + i / 8) % 1; const x = 600 + r.range(-200, 200), y = 1030 + u * 520; c.globalAlpha = 1 - u; c.strokeStyle = '#d6c27e'; c.lineWidth = 9; c.beginPath(); c.arc(x, y, 22, u * 8, u * 8 + 4); c.stroke(); } c.restore(); }
    // a hand gripping the stick's end (left)
    const hn = new Path2D(); hn.ellipse(330, 1060, 90, 70, -0.2, 0, TAU); fillKey(c, hn, C.skin, 4); c.save(); c.strokeStyle = C.key; c.lineWidth = 4; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(370 - i * 30, 1040 + i * 10, 30, -0.6, 1.2); c.stroke(); } c.restore();
    c.restore();
    bigWord(c, 'CLEVER PART', 540, 320, 140, BK(t, P[9].s - 0.1, 0.35), C.red);
    cart(c, 'BAMBOO SPLINT', 540, 1360, 92, BK(t, bb - 0.1), '#e8d49a');
  };
  // I. slide half into each hollow shaft, glue with epoxy (cutaway)
  SC.splice = (c, t) => {
    c.fillStyle = vbok(c, 0, 1920, [[0, C.indD], [0.55, C.ind], [1, C.light]]); c.fillRect(-200, -200, W + 400, 2400);
    kasumi(c, t, [[250, 300, 300], [1760, 760, 320]]);
    const s1 = w(11, 'stump'), s2 = w(11, 'feather'), ep = w(12, 'epoxy');
    c.save(); cam(c, t, CUT.splice, CUT.pain, [470, 990, 1.55], [470, 970, 1.7]);
    // the stump: a fat quill coming from the left with a cutaway window
    const Y = 960, R = 56;
    const drawShaft = (x0, x1, open) => {
      const q = new Path2D(); q.rect(Math.min(x0, x1), Y - R, Math.abs(x1 - x0), R * 2); fillKey(c, q, '#ece3cb', 5);
      const win = new Path2D(); win.rect(Math.min(x0, x1) + 20, Y - R * 0.55, Math.abs(x1 - x0) - 40, R * 1.1); c.fillStyle = '#3a2c22'; c.fill(win); keyline(c, win, 3);
      c.fillStyle = C.char; c.beginPath(); c.ellipse(open, Y, R * 0.3, R * 0.9, 0, 0, TAU); c.fill(); keyline(c, new Path2D(`M ${open} ${Y - R} L ${open} ${Y + R}`), 4);
    };
    // stump side: base feathers of the wing behind it
    
    for (let k = 0; k < 3; k++) feather(c, -200 + k * 60, Y + 40 + k * 30, 0.5 + k * 0.18, { len: 760, wid: 230, seed: 83 + k }, t);
    drawShaft(-60, 420, 420);
    // donor: moves in from the right, joining at x = 470
    const join = EI(t, s1 + 0.05, s2 + 0.1), gx = H.lerp(760, 470, join);
    feather(c, gx + 60, Y, 0.0, { len: 960, wid: 300, seed: 82 }, t);
    drawShaft(gx, gx + 320, gx);
    // bamboo splint: first into the stump, then the donor slides over it
    const into = EI(t, P[11].s - 0.1, s1 + 0.05), bx = H.lerp(560, 420, into);
    c.save(); const clipL = new Path2D(); clipL.rect(-60, Y - R * 0.55, 2000, R * 1.1); bambooStick(c, bx, Y, 0, 240, 56, 0); c.restore();
    // epoxy tube + bead
    const eu = S(t, ep - 0.5, ep + 0.2);
    if (eu > 0) { c.save(); c.translate(470, Y - 300 + (1 - eu) * -200); c.rotate(0.4); const tb = new Path2D(); tb.rect(-40, -260, 80, 220); fillKey(c, tb, '#d9dde0', 4); const nz = new Path2D(); nz.moveTo(-14, -40); nz.lineTo(14, -40); nz.lineTo(4, 30); nz.lineTo(-4, 30); nz.closePath(); fillKey(c, nz, C.red, 3); c.fillStyle = C.key; c.font = SERIF(30, 900); c.textAlign = 'center'; c.save(); c.translate(0, -150); c.rotate(-Math.PI / 2); c.fillText('EPOXY', 0, 10); c.restore(); c.restore();
      const drop = S(t, ep - 0.1, ep + 0.3); c.fillStyle = '#f2e6b0'; c.beginPath(); c.ellipse(470, H.lerp(Y - 240, Y - R - 4, drop), 18, 22, 0, 0, TAU); c.fill(); keyline(c, new Path2D(`M ${452} ${Y - R - 6} Q 470 ${Y - R - 30 * drop} 488 ${Y - R - 6}`), 3); }
    c.restore();
    cart(c, 'HALF IN THE STUMP', 540, 360, 84, BK(t, s1 - 0.1) * (1 - S(t, s2 - 0.2, s2 - 0.1)), '#e8d49a');
    cart(c, 'HALF IN THE NEW ONE', 540, 360, 84, BK(t, s2 - 0.1), '#e8b07a');
    seal(c, 820, 1380, 170, 'GLUE', BK(t, ep - 0.05, 0.3));
  };
  // J. it doesn't hurt: calm eagle close-up
  SC.pain = (c, t) => {
    homeSet(c, t);
    c.save(); cam(c, t, CUT.pain, CUT.falc, [540, 1050, 1.0], [540, 1030, 1.08]);
    c.fillStyle = 'rgba(29,31,42,0.25)'; c.fillRect(-200, -200, W + 400, 2400);
    headSide(c, 420, 1500, 2.0, { calm: true, look: 0.2, seed: 9, tilt: -0.05 + Math.sin(t * 0.8) * 0.03, blink: bump(t, w(13, 'hurt'), 0.4) }, t);
    c.restore();
    cart(c, 'NO NERVES INSIDE', 540, 300, 92, BK(t, w(13, 'hurt') - 0.1), '#e8d49a');
    seal(c, 820, 520, 160, '0', BK(t, w(13, 'doesnt') - 0.05, 0.25));
  };
  // K. the twist: falconers, almost 800 years
  SC.falc = (c, t) => {
    c.fillStyle = vbok(c, 0, 1920, [[0, '#2c3b55'], [0.55, '#7d8ca0'], [1, C.snow2]]); c.fillRect(-200, -200, W + 400, 2400);
    c.save(); cam(c, t, CUT.falc, CUT.book, [540, 1000, 1.0], [560, 980, 1.1]);
    // snowy hill + pine
    c.fillStyle = C.snow; c.beginPath(); c.moveTo(-200, 1350); c.quadraticCurveTo(540, 1180, 1300, 1380); c.lineTo(1300, 2200); c.lineTo(-200, 2200); c.fill(); keyline(c, new Path2D('M -200 1350 Q 540 1180 1300 1380'), 4);
    c.fillStyle = '#2c3e3a'; for (const [x, y, h] of [[900, 1330, 420], [1010, 1360, 300]]) { c.beginPath(); c.moveTo(x, y - h); c.lineTo(x + 110, y); c.lineTo(x - 110, y); c.closePath(); c.fill(); }
    // falconer from the side, glove raised
    c.save(); c.translate(380, 1300);
    const kim = new Path2D(); kim.moveTo(-170, 300); kim.lineTo(-120, -380); kim.quadraticCurveTo(0, -440, 110, -380); kim.lineTo(190, 300); kim.closePath(); fillKey(c, kim, '#5a4a6a', 5);
    c.save(); c.clip(kim); c.strokeStyle = 'rgba(241,232,210,0.45)'; c.lineWidth = 4; for (let i = -6; i < 8; i++) { c.beginPath(); c.moveTo(i * 40, -440); c.lineTo(i * 40 + 60, 320); c.stroke(); } c.restore();
    const hd = new Path2D(); hd.ellipse(10, -500, 80, 92, 0, 0, TAU); fillKey(c, hd, C.skin, 4.5);
    const hat = new Path2D(); hat.moveTo(-90, -540); hat.quadraticCurveTo(0, -660, 100, -560); hat.lineTo(110, -530); hat.lineTo(-96, -520); hat.closePath(); fillKey(c, hat, '#1c1c24', 4);
    c.fillStyle = C.key; c.beginPath(); c.arc(50, -500, 7, 0, TAU); c.fill(); c.strokeStyle = C.key; c.lineWidth = 4; c.beginPath(); c.moveTo(86, -498); c.lineTo(100, -470); c.lineTo(84, -462); c.stroke();
    const raise = Math.sin(t * 1.5) * 10;
    const arm = tube([[60, -340], [220, -300 + raise], [330, -440 + raise]], [90, 76, 70]); fillKey(c, arm, '#5a4a6a', 5);
    const glove = new Path2D(); glove.ellipse(340, -460 + raise, 62, 50, -0.4, 0, TAU); fillKey(c, glove, '#9a6a3a', 4);
    falcon(c, 360, -500 + raise, 1.35, t);
    c.restore();
    c.restore();
    bigWord(c, 'THE TWIST', 540, 300, 150, BK(t, P[14].s - 0.1, 0.35), C.red);
    const yu = EO(t, w(15, 'almost') - 0.1, w(15, 'years') + 0.2), n = Math.round(yu * 780);
    cart(c, (t > w(15, 'years') + 0.2 ? '~800' : String(n)) + ' YEARS', 540, 520, 120, S(t, w(15, 'falconers') - 0.1, w(15, 'falconers') + 0.1), '#e8b07a');
  };
  // L. a book from the 1240s
  SC.book = (c, t) => {
    c.fillStyle = vbok(c, 0, 1920, [[0, '#3c2a22'], [0.6, '#6b4a33'], [1, '#a37c55']]); c.fillRect(-200, -200, W + 400, 2400);
    c.save(); cam(c, t, CUT.book, CUT.molt, [540, 980, 1.02], [540, 1000, 1.12]);
    const turn = EI(t, CUT.book, CUT.book + 0.5);
    const pg = (x0, flip) => { const p = new Path2D(); p.moveTo(x0, 500); p.quadraticCurveTo(x0 + flip * 230, 470, x0 + flip * 470, 510); p.lineTo(x0 + flip * 470, 1420); p.quadraticCurveTo(x0 + flip * 230, 1390, x0, 1430); p.closePath(); return p; };
    const lp = pg(540, -1), rp = pg(540, 1); fillKey(c, lp, '#eadcb6', 5); fillKey(c, rp, '#eadcb6', 5);
    // script lines
    c.save(); c.strokeStyle = 'rgba(60,40,30,0.65)'; c.lineWidth = 5; c.lineCap = 'round'; const r = H.rng(90);
    for (let i = 0; i < 18; i++) { const y = 580 + i * 44; let x = 110; c.beginPath(); while (x < 480) { const l = r.range(20, 60); c.moveTo(x, y); c.lineTo(x + l, y + r.range(-2, 2)); x += l + 14; } c.stroke(); }
    for (let i = 12; i < 18; i++) { const y = 580 + i * 44; let x = 600; c.beginPath(); while (x < 970) { const l = r.range(20, 60); c.moveTo(x, y); c.lineTo(x + l, y); x += l + 14; } c.stroke(); }
    c.restore();
    c.fillStyle = C.red; c.fillRect(110, 560, 46, 60);
    // illustration: a falcon and a feather being mended
    c.save(); c.beginPath(); c.rect(600, 560, 370, 480); c.clip(); c.fillStyle = '#e3cf9c'; c.fillRect(600, 560, 370, 480); falcon(c, 790, 980, 1.25, t); feather(c, 620, 1010, -0.25, { len: 300, wid: 50, imped: 0.4, seed: 95 }, t); c.restore();
    c.strokeStyle = C.key; c.lineWidth = 4; c.strokeRect(600, 560, 370, 480);
    // a page turning over
    if (turn < 1) { c.save(); c.translate(540, 0); c.scale(Math.cos(turn * Math.PI), 1); const tp = pg(0, 1); fillKey(c, tp, '#efe3c2', 4); c.restore(); }
    c.restore();
    seal(c, 810, 1480, 200, '1240s', BK(t, w(16, 'twelveforties') - 0.1, 0.3));
    cart(c, 'A FALCONRY BOOK', 540, 300, 96, BK(t, w(16, 'book') - 0.1), '#e8d49a');
  };
  // M. next molt: borrowed feathers drop, real ones grow
  SC.molt = (c, t) => {
    homeSet(c, t);
    const dr = w(17, 'drops'), gr = w(17, 'grows');
    c.save(); cam(c, t, CUT.molt, CUT.end, [300, 1080, 2.0], [320, 1040, 1.8]);
    const fall = S(t, dr - 0.2, dr + 1.0), grow = EO(t, gr - 0.8, gr + 0.6);
    const o = EG({ burn: BURN, state: fall < 0.1 ? 'imped' : 'molt', molt: grow, flap: 0.03 * Math.sin(t * 2) });
    eagle(c, o, t);
    if (fall > 0.05 && fall < 1) { c.save(); c.globalAlpha = 1 - S(fall, 0.8, 1); for (let k = 0; k < 4; k++) { const q = wingPoint(o, t, 6 + k, 0.2); feather(c, 540 + q[0] * 1.12 - fall * 70 * (k + 1), 1300 + q[1] * 1.12 + fall * 520, -2.3 + fall * (1 + k * 0.4), { len: 380, wid: 76, imped: 0.17, seed: 120 + k, col: '#8a6a4c', col2: '#b8946c' }, t); } c.restore(); }
    c.restore();
    cart(c, 'NEXT MOLT', 540, 300, 110, BK(t, w(17, 'molt') - 0.1), '#e8d49a');
    cart(c, 'REAL ONE GROWS', 540, 480, 92, BK(t, gr - 0.3), '#e8b07a');
  };
  // N. end: same set as the hook, healed eagle flapping, the question
  SC.end = (c, t) => {
    homeSet(c, t);
    c.save(); cam(c, t, CUT.end, DURATION, [540, 1060, 1.12], [540, 1000, 1.0]);
    const fl = Math.sin(t * 3.4) * 0.5 + 0.5;
    eagle(c, EG({ spread: H.lerp(0.85, 1, fl), flap: (fl - 0.5) * 0.5, calm: true }), t);
    c.restore();
    cart(c, 'TRANSPLANT?', 540, 260, 104, BK(t, w(18, 'transplant') - 0.1), '#e8b07a');
    cart(c, 'GLUE JOB?', 540, 430, 104, BK(t, w(18, 'glue') - 0.1), '#e8d49a');
    seal(c, 880, 600, 140, '?', BK(t, w(18, 'job') + 0.1, 0.25));
  };

  // ---------- captions: hand-set groups per phrase, current word in yellow ----------
  const GROUPS = [[3, 3], [3, 3], [3, 2, 3], [3, 4, 4], [3, 4], [1, 3], [3, 3, 3], [3, 5], [2, 2, 2, 4], [4], [2, 4], [5, 5], [5], [3, 3], [2], [4, 2, 3], [3, 2, 2], [4, 3, 2, 6], [3, 1, 3, 3]];
  const SHOW = { 'TWELVE-FORTIES': '1240S' };
  const CAPS = (() => { const out = []; P.forEach((p, pi) => { const ws = p.words, tx = p.text.replace(/[^A-Za-z0-9'\- ]/g, ' ').split(/\s+/).filter(Boolean);
      if (tx.length !== ws.length) throw new Error('caption tokens ' + pi + ': ' + tx.length + ' vs ' + ws.length);
      let i = 0; GROUPS[pi].forEach((len) => { const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < ws.length ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; });
      if (i !== ws.length) throw new Error('groups ' + pi + ' cover ' + i + ' of ' + ws.length); }); return out; })();
  const CUTS = Object.values(CUT);
  const captions = (c, t) => {
    if (t < 1.66) return;
    const q = CAPS.find((g) => t >= g.s - 0.05 && t < g.e + 0.25); if (!q) return;
    if (CUTS.some((x) => x > q.s + 0.05 && x <= t && x >= q.e - 0.16)) return;
    const size = 82, y = 1560; c.save(); c.font = SERIF(size); c.textBaseline = 'middle'; c.textAlign = 'left';
    const words = q.grp.map((g) => SHOW[g[0].toUpperCase()] || g[0].toUpperCase()), gap = 26, ws = words.map((s) => c.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 100) / total);
    const k = 0.85 + 0.15 * H.ease.back(S(t, q.s - 0.05, q.s + 0.12));
    c.translate(540, y); c.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= q.grp[i][1] - 0.04; const cur = on && (i === words.length - 1 || t < q.grp[i + 1][1] - 0.04);
      c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = C.key; c.strokeText(s, x, 0); c.fillStyle = cur ? '#f2c14e' : C.snow; c.globalAlpha = on ? 1 : 0.6; c.fillText(s, x, 0); c.globalAlpha = 1; x += ws[i] + gap; });
    c.restore();
  };

  // ---------- kasumi cloud wipe ----------
  let BANK = null;
  const bank = () => { if (BANK) return BANK; BANK = H.layer(1700, HH); const k = BANK.getContext('2d'), r = H.rng(44);
    k.fillStyle = C.gold; k.fillRect(260, 0, 1180, HH);
    for (let y = -60; y < HH + 120; y += 120) { for (const side of [0, 1]) { const x = side ? 1440 : 260, rr = r.range(120, 200); const p = new Path2D(); p.ellipse(x + (side ? -20 : 20), y + r.range(-20, 20), rr, 70, 0, 0, TAU); k.fillStyle = C.gold; k.fill(p); k.strokeStyle = C.key; k.lineWidth = 5; k.stroke(p); } }
    k.fillStyle = C.gold; k.fillRect(270, 0, 1160, HH);
    k.strokeStyle = 'rgba(150,110,40,0.5)'; k.lineWidth = 3; for (let i = 0; i < 240; i++) { const x = r.range(300, 1400), y = r.range(0, HH); k.beginPath(); k.arc(x, y, r.range(3, 7), 0, TAU); k.stroke(); }
    k.fillStyle = 'rgba(255,240,200,0.25)'; for (let y = 40; y < HH; y += 230) { k.beginPath(); k.ellipse(850, y, 480, 34, 0, 0, TAU); k.fill(); }
    return BANK; };
  const ORDER = [['hook', 0], ['dead', CUT.dead], ['burn', CUT.burn, 'cut'], ['year', CUT.year], ['cage', CUT.cage, 'cut'], ['snip', CUT.snip], ['match', CUT.match, 'cut'], ['clever', CUT.clever],
    ['splice', CUT.splice, 'cut'], ['pain', CUT.pain], ['falc', CUT.falc], ['book', CUT.book, 'cut'], ['molt', CUT.molt], ['end', CUT.end]];
  const WIPE = 0.38;

  // ---------- woodblock finish ----------
  const fieldNoise = (w_, h, seed, cell, oct, sx = 1, sy = 1) => {
    const nz = H.makeNoise(seed), gw = Math.ceil(w_ / cell) + 2, gh = Math.ceil(h / cell) + 2, g = new Float32Array(gw * gh);
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) g[j * gw + i] = nz.fbm2(i * 0.35 * sx, j * 0.35 * sy, oct);
    const out = new Float32Array(w_ * h);
    for (let y = 0; y < h; y++) { const fy = y / cell, j = fy | 0, ty = fy - j;
      for (let x = 0; x < w_; x++) { const fx = x / cell, i = fx | 0, tx = fx - i, k = j * gw + i; const a = g[k] + (g[k + 1] - g[k]) * tx, b = g[k + gw] + (g[k + gw + 1] - g[k + gw]) * tx; out[y * w_ + x] = a + (b - a) * ty; } }
    return out;
  };
  let FIELDS = null; const fields = () => FIELDS || (FIELDS = { warp: fieldNoise(W, HH, 3, 30, 3), fine: fieldNoise(W, HH, 4, 2, 2, 0.15, 2.2), pap: fieldNoise(W, HH, 6, 3, 2, 2.5, 0.6), blot: fieldNoise(W, HH, 7, 40, 4) });
  let FIB = null;
  const fibres = () => { if (FIB) return FIB; FIB = H.layer(W, HH); const c = FIB.getContext('2d'), rf = H.rng(55);
    for (let i = 0; i < 1400; i++) { const x = rf.range(0, W), y = rf.range(0, HH), l = rf.range(10, 40), a = rf.range(0, TAU);
      c.strokeStyle = rf() < 0.5 ? 'rgba(255,250,235,0.24)' : 'rgba(120,95,60,0.13)'; c.lineWidth = rf.range(0.5, 1.1);
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + rf.range(-6, 6), y + Math.sin(a) * l * 0.5 + rf.range(-6, 6), x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); }
    return FIB; };
  const finish = (c) => {
    const img = c.getImageData(0, 0, W, HH), d = img.data, { warp, fine, pap, blot } = fields(), rg = H.rng(2);
    for (let p = 0, y = 0; y < HH; y++) for (let x = 0; x < W; x++, p++) {
      const i = p * 4, lum = (d[i] * 0.3 + d[i + 1] * 0.55 + d[i + 2] * 0.15) / 255, inked = H.clamp((0.85 - lum) * 1.6, 0, 1), plate_ = H.clamp((0.94 - lum) * 1.3, 0, 1);
      const grain = Math.sin(y * 0.55 + warp[p] * 26 + x * 0.004) * 0.5 + fine[p] * 0.8;
      let s = 1 + grain * (0.07 + 0.07 * inked) * plate_; s *= 1 + pap[p] * 0.035 + (rg() - 0.5) * 0.04; s *= 1 - Math.max(0, blot[p]) * 0.12 * plate_;
      d[i] = d[i] * s + 6 * (1 - inked); d[i + 1] = d[i + 1] * s; d[i + 2] = d[i + 2] * s * 0.97 - 4 * (1 - inked);
    }
    c.putImageData(img, 0, 0); c.drawImage(fibres(), 0, 0); H.vignette(c, W, HH, 0.25, '90,60,30');
  };

  function explainer(ctx, Wd, Hd, t) {
    ctx.save(); ctx.scale(Wd / W, Hd / HH);
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1]) i++;
    ctx.save(); SC[ORDER[i][0]](ctx, t); ctx.restore();
    captions(ctx, t);
    for (let j = 1; j < ORDER.length; j++) { if (ORDER[j][2] === 'cut') continue; const u = (t - ORDER[j][1] + WIPE / 2) / WIPE; if (u > 0 && u < 1) ctx.drawImage(bank(), H.lerp(1120, -1760, H.ease.inOut(u)), 0); }
    for (let j = 1; j < ORDER.length; j++) { if (ORDER[j][2] !== 'cut') continue; const d = t - ORDER[j][1]; if (d >= 0 && d < 0.1) { ctx.fillStyle = 'rgba(243,239,228,' + (1 - d / 0.1) * 0.7 + ')'; ctx.fillRect(0, 0, W, HH); } }
    ctx.restore();
    finish(ctx);
  }

  function scoreSound(k) {
    const sealP = (t, g = 1) => k.play('stamp', t, { gain: 0.6 * g });
    const wipe = (t) => k.play('paper', t - 0.3, { dur: 0.6, gain: 0.6 });
    const crackle = (t, d, g = 1) => { const r = H.rng(Math.round(t * 100)); for (let x = 0; x < d; x += 0.05 + r() * 0.12) k.noise(t + x, { dur: 0.012, color: 'white', filter: 'highpass', f: 2500, gain: 0.12 * g * (0.4 + r()), minor: true }); };
    const snip = (t, g = 1) => { k.noise(t, { dur: 0.05, color: 'white', filter: 'bandpass', f: 4200, q: 3, gain: 0.5 * g }); k.play('tock', t + 0.01, { gain: 0.35 * g }); };
    const screech = (t, g = 1) => k.tone(t, { f: [[0, 2400], [0.15, 3100], [0.5, 1900]], type: 'sawtooth', dur: 0.55, gain: 0.05 * g, a: 0.02, filter: 'bandpass', f2: 2600 });
    // hook
    crackle(0, 3.8, 1.2); k.play('riser', 0.0, { dur: 1.6, gain: 0.1 }); k.play('pop', 0.05, { f: 560, gain: 0.45 }); screech(0.15, 1);
    k.play('whoosh', P[1].s - 0.2, { dur: 0.5, gain: 0.3 }); sealP(w(1, 'another') - 0.08, 1.1);
    wipe(CUT.dead);
    k.play('pop', w(2, 'feather') - 0.1, { f: 600, gain: 0.4 }); snip(w(2, 'hair') - 0.12, 1.2); k.play('pop', w(2, 'hair') - 0.1, { f: 720, gain: 0.35 });
    k.play('impact', CUT.burn, { gain: 0.4 }); crackle(CUT.burn, 3, 1.3); sealP(w(3, 'broken') - 0.1, 1); k.play('pop', w(3, 'molts') - 0.15, { f: 520, gain: 0.35 });
    wipe(CUT.year);
    for (let i = 0; i < 12; i++) k.play('count', w(4, 'take') - 0.1 + i * 0.12, { gain: 0.16, minor: true }); k.play('ding', w(4, 'year') + 0.3, { f: 'E6', gain: 0.28 });
    k.play('thud', CUT.cage, { f: 80, gain: 0.5 }); k.play('impact', w(5, 'grounded') - 0.1, { gain: 0.45 }); k.noise(w(5, 'hunt') - 0.6, { dur: 0.3, color: 'pink', filter: 'bandpass', f: 1800, gain: 0.2 }); k.play('slap', w(5, 'hunt') + 0.55, { gain: 0.3 });
    wipe(CUT.snip);
    snip(w(6, 'snip'), 1.4); k.play('swish', w(6, 'snip') + 0.2, { gain: 0.25, minor: true }); k.play('pop', w(7, 'stump') - 0.1, { f: 640, gain: 0.35 }); k.play('paper', w(7, 'donor') - 0.3, { dur: 0.3, gain: 0.4 }); k.play('pop', w(7, 'donor') - 0.1, { f: 760, gain: 0.4 });
    k.play('swish', CUT.match + 0.1, { gain: 0.3 }); for (let i = 0; i < 6; i++) k.play('tick', w(8, 'length') - 0.1 + i * 0.07, { gain: 0.14, minor: true }); k.play('pop', w(8, 'curve') - 0.1, { f: 680, gain: 0.35 }); k.play('paper', w(8, 'died') - 0.15, { dur: 0.3, gain: 0.25 });
    wipe(CUT.clever);
    k.play('impact', P[9].s - 0.1, { gain: 0.5 }); for (let x = w(10, 'whittle') - 0.1; x < CUT.splice - 0.1; x += 0.62) k.noise(x, { dur: 0.22, color: 'pink', filter: 'bandpass', f: 3000, q: 1.2, gain: 0.28 }); k.play('pop', w(10, 'bamboo') - 0.1, { f: 560, gain: 0.35 });
    k.play('whoosh', P[11].s, { dur: 0.4, gain: 0.25, minor: true }); k.play('tock', w(11, 'stump') + 0.05, { gain: 0.5 }); k.play('tock', w(11, 'feather') + 0.1, { gain: 0.55 }); k.play('press', w(12, 'epoxy') - 0.1, { gain: 0.35 }); sealP(w(12, 'epoxy') - 0.05, 1.1);
    wipe(CUT.pain);
    k.play('bell', w(13, 'hurt'), { gain: 0.22 }); sealP(w(13, 'doesnt') - 0.05, 0.8);
    wipe(CUT.falc);
    k.play('impact', P[14].s - 0.1, { gain: 0.55 }); screech(P[14].s + 0.3, 0.8); for (let i = 0; i < 14; i++) k.play('count', w(15, 'almost') - 0.1 + i * 0.09, { gain: 0.14, minor: true }); k.play('ding', w(15, 'years') + 0.2, { f: 'D6', gain: 0.28 });
    k.play('paper', CUT.book, { dur: 0.5, gain: 0.5 }); sealP(w(16, 'twelveforties') - 0.1, 1.1);
    wipe(CUT.molt);
    k.play('swish', w(17, 'drops') - 0.2, { gain: 0.3 }); k.play('thud', w(17, 'drops') + 0.8, { f: 140, gain: 0.25 }); k.play('riser', w(17, 'grows') - 0.8, { dur: 1.2, gain: 0.1 }); k.play('ding', w(17, 'grows') + 0.3, { f: 'G5', gain: 0.25 });
    wipe(CUT.end);
    for (let x = CUT.end + 0.2; x < DURATION - 0.2; x += 1.85) k.play('whoosh', x, { dur: 0.35, gain: 0.18, minor: true });
    k.play('pop', w(18, 'transplant') - 0.1, { f: 620, gain: 0.45 }); k.play('pop', w(18, 'glue') - 0.1, { f: 760, gain: 0.45 }); sealP(w(18, 'job') + 0.1, 1.1); screech(DURATION - 0.6, 0.7);
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
})();
