// ===== Ukiyo-e Woodblock (Edo interior prints: pale-blue / ochre / sage / dusty-vermilion / dusk grounds, tatami, shoji,
// gold kasumi clouds; a calico bobtail-less house cat with a red collar and bell), vertical 1080x1920:
// "Why do cats jump at cucumbers?" (Doki Doki clip May 2015, 2.2M+ views per Know Your Meme; Cornell Feline Health
// Center, Dr Pamela Perry: cats have no natural fear of snakes, they react to something new appearing suddenly, often
// behind the food dish, and the scare can cause lasting stress, even fear of the owner; banana precursor clips 2010/2015).
// Woodblock finishing technique follows the Atlas Ukiyo-e template; every figure, prop, layout and timing is original.
// Unattended run: no storyboard step.
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['900 80px "Noto Serif JP"', '700 40px "Noto Serif JP"'].forEach((f) => document.fonts.load(f, 'AaZz09!?')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":2.48,"text":"Your cat was never scared of the cucumber.","words":[["your",0.25],["cat",0.51],["was",0.71],["never",0.91],["scared",1.23],["of",1.63],["the",1.76],["cucumber",1.95]]},{"s":3.44,"e":5.13,"text":"It's scared of what the cucumber did.","words":[["its",3.44],["scared",3.62],["of",3.96],["what",4.08],["the",4.31],["cucumber",4.49],["did",4.95]]},{"s":5.28,"e":9.15,"text":"In twenty fifteen, one clip of a cat leaping got two million views,","words":[["in",5.28],["twenty",5.43],["fifteen",5.86],["one",6.38],["clip",6.59],["of",6.89],["a",7.03],["cat",7.11],["leaping",7.32],["got",7.84],["two",8.05],["million",8.27],["views",8.79]]},{"s":9.53,"e":12.35,"text":"and everyone started sneaking cucumbers behind cats.","words":[["and",9.53],["everyone",9.72],["started",10.22],["sneaking",10.66],["cucumbers",11.16],["behind",11.73],["cats",12.1]]},{"s":12.54,"e":14.74,"text":"The popular theory? It looks like a snake.","words":[["the",12.54],["popular",12.74],["theory",13.21],["it",13.61],["looks",13.74],["like",14.07],["a",14.34],["snake",14.41]]},{"s":15.7,"e":18.18,"text":"But Cornell's cat behaviorist isn't buying it.","words":[["but",15.7],["cornells",15.9],["cat",16.44],["behaviorist",16.64],["isnt",17.37],["buying",17.64],["it",18.04]]},{"s":18.35,"e":20.33,"text":"Cats have no built-in fear of snakes.","words":[["cats",18.35],["have",18.62],["no",18.9],["builtin",19.03],["fear",19.51],["of",19.78],["snakes",19.92]]},{"s":20.6,"e":23.7,"text":"The real trigger is that it wasn't there a second ago.","words":[["the",20.6],["real",20.82],["trigger",21.11],["is",21.63],["that",21.78],["it",22.07],["wasnt",22.22],["there",22.59],["a",22.96],["second",23.03],["ago",23.48]]},{"s":23.87,"e":26.37,"text":"And where does it appear? Behind the food bowl,","words":[["and",23.87],["where",24.07],["does",24.41],["it",24.68],["appear",24.81],["behind",25.22],["the",25.62],["food",25.83],["bowl",26.1]]},{"s":26.57,"e":29.02,"text":"the one spot a cat feels safe enough to look away.","words":[["the",26.57],["one",26.76],["spot",26.95],["a",27.2],["cat",27.26],["feels",27.45],["safe",27.76],["enough",28.02],["to",28.39],["look",28.52],["away",28.77]]},{"s":29.61,"e":31.16,"text":"A banana gets the same jump.","words":[["a",29.61],["banana",29.68],["gets",30.1],["the",30.38],["same",30.59],["jump",30.88]]},{"s":31.37,"e":33.71,"text":"Vets say the scare can stick. Even to you.","words":[["vets",31.37],["say",31.66],["the",31.88],["scare",32.1],["can",32.47],["stick",32.69],["even",33.05],["to",33.35],["you",33.49]]},{"s":34.68,"e":36.66,"text":"So would your cat jump, or just sniff it?","words":[["so",34.68],["would",34.81],["your",35.13],["cat",35.38],["jump",35.57],["or",35.83],["just",35.95],["sniff",36.21],["it",36.53]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = { clip: 5.2, sneak: 9.36, snake: 12.46, trigger: 20.46, bowl: 23.78, banana: 29.32, stick: 31.27, end: 34.2 };

  const S = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(S(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(S(t, a, b));
  const BK = (t, a, d = 0.3) => H.ease.back(S(t, a, a + d));
  const bump = (t, t0, d = 0.35) => (t > t0 && t < t0 + d ? Math.sin(((t - t0) / d) * Math.PI) : 0);

  const C = {
    paper: '#ecdfc2', key: '#1b2236', prussD: '#16304f', pruss: '#24507e', mid: '#4d7ca6', light: '#93b4cc', pale: '#c9d6d6',
    foam: '#f4ead4', sky: '#e3d2ab', ochre: '#d2a75c', red: '#c4432d', green: '#7a9a6a', fur: '#f3e9d6', fur2: '#dccfb6',
    orange: '#c9772f', black: '#2a2c33', pink: '#d98c7a', iris: '#c9b24a', cuc: '#4f7a3a', cuc2: '#83a85c', tat: '#cdb77e',
    tat2: '#b89c5e', heri: '#2f3e33', gold: '#d9b25c', sage: '#9fb08a', dusk: '#5d6b80', rose: '#b7685a', skin: '#ecc9a2', banana: '#e8c24a',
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
  // tube along a polyline with per-control-point widths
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

  // carved keyblock line
  const keyline = (c, path, w, col = C.key) => {
    c.save(); c.strokeStyle = col; c.lineJoin = 'round'; c.lineCap = 'round'; c.lineWidth = w; c.stroke(path);
    c.globalAlpha = 0.5; c.lineWidth = w * 0.6; c.translate(0.8, 0.6); c.stroke(path); c.restore();
  };
  // colour block printed slightly off register, then the keyblock on top
  const fillKey = (c, path, col, w = 4) => { c.save(); c.translate(2.5, 1.5); c.fillStyle = col; c.fill(path); c.restore(); keyline(c, path, w); };
  const vbok = (c, y0, y1, stops) => { const g = c.createLinearGradient(0, y0, 0, y1); stops.forEach(([u, col]) => g.addColorStop(u, col)); return g; };

  // ---------- the cat (facing right, ground at y = 0, body ~470 long at s = 1) ----------
  // o: x,y,s,flip, arch 0..1, lift, legs 'stand'|'stiff'|'crouch'|'sit', head [dx,dy,rot], pupil 0..1, blink 0..1,
  //    ears 0 up..1 flat back, bristle 0..1, tailUp 0..1, puff 0..1, sway, mouth 'hiss'|'sniff'|null, seed
  const cat = (c, o, t) => {
    const a = o.arch || 0, legs = o.legs || 'stand', crouch = legs === 'crouch' ? 1 : 0, sit = legs === 'sit' ? 1 : 0;
    const breath = 1 + 0.02 * Math.sin(t * 3.1 + (o.seed || 0));
    c.save(); c.translate(o.x, o.y); c.scale((o.flip ? -1 : 1) * o.s, o.s);
    // floor shadow
    c.save(); c.fillStyle = 'rgba(27,34,54,0.16)'; const sh = 1 / (1 + (o.lift || 0) / 300); c.beginPath(); c.ellipse(20, 6, 300 * sh, 26 * sh, 0, 0, TAU); c.fill(); c.restore();
    c.translate(0, -(o.lift || 0));
    const bodyDy = crouch * 115;
    const topY = (x) => -282 + bodyDy - a * 170 * Math.cos((Math.PI * x) / 520);
    const botY = (x) => -158 + bodyDy - a * 125 * Math.pow(Math.max(0, Math.cos((Math.PI * x) / 520)), 1.4) + 6 * (breath - 1) * 30;
    // ---- body outline
    const top = [], bot = []; for (let x = -215; x <= 215; x += 21.5) { top.push([x, topY(x) - (breath - 1) * 120]); bot.push([x, botY(x)]); }
    const front = [], rear = []; for (let i = 1; i < 8; i++) { const u = i / 8, y0 = topY(215), y1 = botY(215); front.push([215 + Math.sin(u * Math.PI) * 52, H.lerp(y0, y1, u)]); }
    for (let i = 1; i < 8; i++) { const u = i / 8, y0 = botY(-215), y1 = topY(-215); rear.push([-215 - Math.sin(u * Math.PI) * 62, H.lerp(y0, y1, u)]); }
    const bodyPoly = [...top, ...front, ...bot.slice().reverse(), ...rear];
    const body = pathOf(bodyPoly);
    // ---- legs
    const hipR = [-160, botY(-160) - 20], shR = [165, botY(165) - 20];
    const leg = (root, foot, hind, far) => {
      let pts;
      if (legs === 'stiff') pts = [root, [H.lerp(root[0], foot[0], 0.5), H.lerp(root[1], foot[1], 0.5)], foot];
      else if (hind) { const kn = [root[0] + 40 + crouch * 40, H.lerp(root[1], foot[1], 0.45) + crouch * 10], hk = [foot[0] - 28 - crouch * 30, foot[1] - 70 + crouch * 30]; pts = [root, kn, hk, foot]; }
      else { const el = [root[0] - 12 - crouch * 50, H.lerp(root[1], foot[1], 0.5)], wr = [foot[0] + 4, foot[1] - 40]; pts = [root, el, wr, foot]; }
      const p = tube(pts, hind ? [92, 60, 34, 28] : [70, 44, 30, 28]);
      fillKey(c, p, far ? C.fur2 : C.fur, 4);
      const paw = new Path2D(); paw.ellipse(foot[0] + 12, foot[1] - 8, 30, 15, 0, 0, TAU); fillKey(c, paw, far ? C.fur2 : C.fur, 3.5);
    };
    const F = legs === 'stiff' ? { hn: [-215, 0], hf: [-170, 0], fn: [215, 0], ff: [255, 0] } : { hn: [-150, 0], hf: [-112, 0], fn: [178, 0], ff: [222, 0] };
    if (o.paw) F.fn = [F.fn[0] + o.paw[0], o.paw[1]];
    if (o.walk) { const ph = t * 7; F.hn[0] += Math.sin(ph) * 40; F.ff[0] += Math.sin(ph) * 40; F.hf[0] -= Math.sin(ph) * 40; F.fn[0] -= Math.sin(ph) * 40; F.hn[1] = -Math.max(0, Math.cos(ph)) * 22; F.fn[1] = -Math.max(0, -Math.cos(ph)) * 22; }
    if (!sit) { leg([hipR[0] + 28, hipR[1]], F.hf, true, true); leg([shR[0] + 30, shR[1]], F.ff, false, true); }
    // ---- tail
    const up = o.tailUp || 0, puff = o.puff || 0, sw = o.sway || 0;
    { const base = [-235, topY(-215) + 40]; let ang = Math.PI + 0.35 - up * 1.75, x = base[0], y = base[1]; const pts = [[x, y]];
      for (let i = 0; i < 5; i++) { ang += (0.28 * (1 - up) + 0.05) * (i < 2 ? -1 : 1) + sw * Math.sin(t * 2.2 + i * 0.7) * 0.16; x += Math.cos(ang) * 66; y += Math.sin(ang) * 66; pts.push([x, y]); }
      const tw = 34 + puff * 30; const tp = tube(pts, [tw, tw, tw * 0.95, tw * 0.9, tw * 0.8, tw * 0.7]);
      c.save(); c.translate(2.5, 1.5); c.fillStyle = C.orange; c.fill(tp); c.clip(tp); c.fillStyle = C.black; for (let i = 1; i < 5; i += 2) { c.beginPath(); c.arc(pts[i][0], pts[i][1], tw * 0.62, 0, TAU); c.fill(); } c.restore();
      keyline(c, tp, 4);
      if (puff > 0.05) { c.save(); c.strokeStyle = C.key; c.lineWidth = 3; const r = H.rng(91); for (let i = 1; i < pts.length; i++) for (let k = -1; k <= 1; k += 2) { const p0 = pts[i - 1], p1 = pts[i], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy); const nx = -dy / l * k, ny = dx / l * k, m = tw / 2; c.beginPath(); c.moveTo(p1[0] + nx * m, p1[1] + ny * m); c.lineTo(p1[0] + nx * (m + 14 * puff * r.range(0.6, 1.2)) - dx / l * 10, p1[1] + ny * (m + 14 * puff) - dy / l * 10); c.stroke(); } c.restore(); }
    }
    // ---- body: sit rotates the body up around the hip
    c.save();
    if (sit) { c.translate(-150, -120); c.rotate(-0.62); c.translate(150, 120); }
    fillKey(c, body, C.fur, 5);
    c.save(); c.clip(body); c.fillStyle = C.orange; c.fill(blob(-20, topY(-20) + 30, 120, 70, 11)); c.fill(blob(140, topY(140) + 20, 60, 50, 12));
    c.fillStyle = C.black; c.fill(blob(-185, topY(-185) + 45, 70, 80, 13)); c.fill(blob(60, topY(60) + 10, 48, 34, 14));
    // fur strokes
    c.strokeStyle = 'rgba(27,34,54,0.35)'; c.lineWidth = 2.5; const fr = H.rng(17); for (let i = 0; i < 22; i++) { const x = fr.range(-200, 200), y = fr.range(topY(x) + 20, botY(x) - 10); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - 10, y + 8, x - 22, y + 10); c.stroke(); }
    c.restore(); keyline(c, body, 5);
    // bristled spine
    if (o.bristle > 0.02) { c.save(); c.fillStyle = C.fur; c.strokeStyle = C.key; c.lineWidth = 3.5; c.lineJoin = 'round';
      for (let x = -200; x <= 150; x += 22) { const y = topY(x), h = o.bristle * (16 + 10 * Math.sin(x * 0.3 + t * 9)); const p = new Path2D(); p.moveTo(x - 10, y + 4); p.lineTo(x - 4, y - h); p.lineTo(x + 10, y + 4); c.fill(p); c.stroke(p); } c.restore(); }
    if (sit) { const hp = new Path2D(); hp.ellipse(-150, -150, 120, 135, 0.2, 0, TAU); c.restore(); c.save(); fillKey(c, hp, C.fur, 5); c.save(); c.clip(hp); c.fillStyle = C.black; c.fill(blob(-190, -220, 80, 70, 15)); c.restore(); keyline(c, hp, 5);
      const pw = new Path2D(); pw.ellipse(-70, -14, 52, 18, 0, 0, TAU); fillKey(c, pw, C.fur, 3.5); }
    c.restore();
    // near legs
    if (sit) { leg([140, -330], [200, 0], false, true); leg([170, -320], [240, 0], false, false); }
    else { leg(hipR, F.hn, true, false); leg(shR, F.fn, false, false); }
    // ---- neck + head
    const hd = o.head || [0, 0, 0], hx = (sit ? 230 : 268) + hd[0], hy = (sit ? -540 : -340 + bodyDy - a * 120) + hd[1];
    const neck = tube([[sit ? 150 : 185, sit ? -420 : topY(185) + 60], [hx - 20, hy + 30]], [150, 120]); fillKey(c, neck, C.fur, 4);
    // collar + bell
    c.save(); c.translate((sit ? 150 : 185) * 0.35 + (hx - 20) * 0.65, (sit ? -420 : topY(185) + 60) * 0.35 + (hy + 30) * 0.65); c.rotate(-0.9 + (hd[2] || 0));
    const col = new Path2D(); col.rect(-72, -12, 144, 24); fillKey(c, col, C.red, 3.5);
    const bl = new Path2D(); bl.arc(8 + Math.sin(t * 5) * 3, 32, 19, 0, TAU); fillKey(c, bl, C.gold, 3); c.fillStyle = C.key; c.fillRect(-1 + Math.sin(t * 5) * 3, 36, 18, 4); c.restore();
    c.save(); c.translate(hx, hy); c.rotate(hd[2] || 0);
    headDraw(c, o, t);
    c.restore();
    c.restore();
  };
  const HEADPTS = (() => { const pts = []; for (let i = 0; i < 64; i++) { const a = (i / 64) * TAU - Math.PI; let r = 100 + 8 * Math.cos(a * 2);
      r += 34 * Math.exp(-Math.pow(a - 0.32, 2) / 0.09); if (a > 1.7 && a < 2.9) r += 14 * Math.abs(Math.sin(a * 16)); if (a < -2.6 || a > 2.9) r += 8 * Math.abs(Math.sin(a * 16));
      pts.push([Math.cos(a) * r, Math.sin(a) * r * 0.88]); } return pts; })();
  const HEAD = pathOf(HEADPTS);
  const headDraw = (c, o, t) => {
    const e = o.ears || 0, wig = Math.sin(t * 4.3 + 1) * 0.04 + bump(t, Math.floor(t / 3.1) * 3.1 + 0.4, 0.25) * 0.12;
    const ear = (bx0, by0, bx1, by1, tx, ty, colr) => { const p = new Path2D(); p.moveTo(bx0, by0); p.quadraticCurveTo((bx0 + tx) / 2 - 10, (by0 + ty) / 2, tx, ty); p.quadraticCurveTo((bx1 + tx) / 2 + 12, (by1 + ty) / 2, bx1, by1); p.closePath(); return p; };
    // far ear
    const ftx = H.lerp(-42, -150, e), fty = H.lerp(-178, -95, e);
    const fe = ear(-80, -40, -15, -80, ftx, fty); fillKey(c, fe, C.black, 4);
    // head
    fillKey(c, HEAD, C.fur, 5);
    c.save(); c.clip(HEAD); c.fillStyle = C.orange; c.fill(blob(-55, -55, 75, 55, 21)); c.restore(); keyline(c, HEAD, 5);
    // near ear (rotates back with e, wiggles)
    c.save(); c.translate(20, -78); c.rotate(wig - e * 1.1); const ne = ear(-50, 6, 52, 4, -4, -100, 0); fillKey(c, ne, C.orange, 4);
    const ni = ear(-28, 0, 30, 0, -4, -66, 0); c.fillStyle = C.pink; c.fill(ni); c.restore();
    // eye
    const bl = H.clamp(Math.max(o.blink || 0, blinkAt(t, o.seed || 0))), ex = 58, ey = -14, ew = 30, eh = 21 * (1 - bl * 0.92) * (1 + (o.pupil || 0) * 0.35);
    const eye = new Path2D(); eye.moveTo(ex - ew, ey); eye.quadraticCurveTo(ex, ey - eh * 1.9, ex + ew, ey - 4); eye.quadraticCurveTo(ex, ey + eh * 1.6, ex - ew, ey); eye.closePath();
    c.fillStyle = C.iris; c.fill(eye); c.save(); c.clip(eye); c.fillStyle = C.key; const pw = 5 + (o.pupil || 0) * 17, look = o.look || 0; c.beginPath(); c.ellipse(ex + 6 + look * 10, ey - 2, pw, 22, 0, 0, TAU); c.fill(); c.restore();
    keyline(c, eye, 4);
    // brow line for fear
    if ((o.pupil || 0) > 0.5) { c.save(); c.strokeStyle = C.key; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(ex - 30, ey - 40); c.quadraticCurveTo(ex, ey - 54, ex + 26, ey - 42); c.stroke(); c.restore(); }
    // nose, mouth
    const nz = new Path2D(); nz.moveTo(128, 4); nz.lineTo(142, 2); nz.lineTo(136, 16); nz.closePath(); c.fillStyle = C.pink; c.fill(nz); keyline(c, nz, 3);
    c.save(); c.strokeStyle = C.key; c.lineWidth = 3.5; c.lineCap = 'round';
    if (o.mouth === 'hiss') { const m = new Path2D(); m.moveTo(132, 22); m.quadraticCurveTo(120, 58, 88, 52); m.quadraticCurveTo(104, 30, 132, 22); c.fillStyle = '#6b2a24'; c.fill(m); c.stroke(m); c.fillStyle = C.foam; c.beginPath(); c.moveTo(118, 30); c.lineTo(114, 42); c.lineTo(110, 31); c.fill(); }
    else { c.beginPath(); c.moveTo(136, 16); c.quadraticCurveTo(132, 30, 116, 30); c.stroke(); }
    // whiskers
    c.lineWidth = 2.5; const wv = o.mouth === 'sniff' ? Math.sin(t * 22) * 4 : Math.sin(t * 2.6) * 2; for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(116, 22 + i * 6); c.quadraticCurveTo(170, 12 + i * 14 + wv, 220, 4 + i * 26 + wv); c.stroke(); }
    if (o.mouth === 'sniff') { c.strokeStyle = 'rgba(27,34,54,0.6)'; for (let i = 0; i < 3; i++) { const u = (t * 2.5 + i / 3) % 1; c.globalAlpha = 1 - u; c.beginPath(); c.arc(150 + u * 50, 6, 8 + u * 14, -0.9, 0.9); c.stroke(); } }
    c.restore();
  };
  const blinkAt = (t, seed) => { const per = 2.7 + (seed % 3) * 0.4, ph = (t + seed * 0.37) % per; return ph < 0.14 ? Math.sin((ph / 0.14) * Math.PI) : 0; };

  // ---------- props ----------
  const cucumber = (c, x, y, s, rot, t, alpha = 1) => {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.globalAlpha *= alpha;
    const p = new Path2D(); p.moveTo(-170, -6); p.bezierCurveTo(-170, -44, 150, -46, 172, -14); p.bezierCurveTo(182, 2, 176, 30, 150, 34); p.bezierCurveTo(60, 44, -150, 40, -166, 22); p.closePath();
    c.save(); c.translate(2.5, 1.5); c.fillStyle = vbok(c, -45, 40, [[0, C.cuc2], [0.5, C.cuc], [1, '#36552a']]); c.fill(p); c.restore();
    c.save(); c.clip(p); c.strokeStyle = 'rgba(210,225,170,0.55)'; c.lineWidth = 7; c.beginPath(); c.moveTo(-140, -22); c.quadraticCurveTo(0, -34, 140, -22); c.stroke();
    c.fillStyle = '#2b4422'; const r = H.rng(31); for (let i = 0; i < 26; i++) { c.beginPath(); c.arc(r.range(-150, 150), r.range(-28, 28), 3.5, 0, TAU); c.fill(); } c.restore();
    keyline(c, p, 4.5);
    const st = new Path2D(); st.moveTo(-168, -8); st.lineTo(-196, -16); st.lineTo(-198, 4); st.lineTo(-168, 10); st.closePath(); fillKey(c, st, '#8a7a3a', 3);
    c.restore();
  };
  const banana = (c, x, y, s, rot) => {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    const p = new Path2D(); p.moveTo(-160, -40); p.quadraticCurveTo(0, 60, 160, -40); p.lineTo(172, -50); p.quadraticCurveTo(0, 110, -168, -30); p.closePath();
    const b = new Path2D(); b.moveTo(-170, -48); b.quadraticCurveTo(0, 36, 168, -52); b.quadraticCurveTo(178, -30, 160, -14); b.quadraticCurveTo(0, 96, -160, -16); b.quadraticCurveTo(-182, -28, -170, -48); b.closePath();
    c.save(); c.translate(2.5, 1.5); c.fillStyle = vbok(c, -50, 60, [[0, '#f3d872'], [1, '#c79a2e']]); c.fill(b); c.restore(); keyline(c, b, 4.5);
    c.save(); c.strokeStyle = 'rgba(27,34,54,0.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-150, -26); c.quadraticCurveTo(0, 70, 150, -30); c.stroke(); c.restore();
    c.fillStyle = '#5a4020'; c.beginPath(); c.arc(-172, -40, 9, 0, TAU); c.fill(); c.fillRect(160, -62, 22, 14);
    c.restore();
  };
  const bowl = (c, x, y, s, t) => {
    c.save(); c.translate(x, y); c.scale(s, s);
    const fish = new Path2D(); fish.moveTo(-60, -58); fish.quadraticCurveTo(0, -96, 60, -66); fish.lineTo(96, -96 + Math.sin(t * 3) * 4); fish.lineTo(92, -54); fish.lineTo(60, -56); fish.quadraticCurveTo(0, -40, -60, -58); fish.closePath();
    fillKey(c, fish, '#a9b7bd', 3.5); c.fillStyle = C.key; c.beginPath(); c.arc(-38, -62, 5, 0, TAU); c.fill();
    const b = new Path2D(); b.moveTo(-120, -60); b.lineTo(120, -60); b.quadraticCurveTo(112, 0, 46, 8); b.lineTo(-46, 8); b.quadraticCurveTo(-112, 0, -120, -60); b.closePath();
    c.save(); c.translate(2.5, 1.5); c.fillStyle = vbok(c, -60, 10, [[0, '#d0523a'], [1, '#8f2a1c']]); c.fill(b); c.restore();
    c.save(); c.clip(b); c.strokeStyle = C.gold; c.lineWidth = 5; c.beginPath(); c.arc(0, -150, 140, 0.6, 2.54); c.stroke(); c.restore(); keyline(c, b, 4.5);
    const rim = new Path2D(); rim.ellipse(0, -60, 120, 14, 0, 0, TAU); fillKey(c, rim, C.black, 3.5);
    const ft = new Path2D(); ft.rect(-50, 6, 100, 14); fillKey(c, ft, '#8f2a1c', 3);
    c.restore();
  };
  // indigo sleeve + hand reaching down from (x,y) to the hand point
  const sleeveHand = (c, x0, y0, hx, hy, holding, t) => {
    const arm = tube([[x0, y0], [H.lerp(x0, hx, 0.5) + 30, H.lerp(y0, hy, 0.5)], [hx, hy - 60]], [230, 200, 160]);
    c.save(); c.translate(2.5, 1.5); c.fillStyle = C.pruss; c.fill(arm); c.restore();
    c.save(); c.clip(arm); c.strokeStyle = 'rgba(241,232,210,0.5)'; c.lineWidth = 3; for (let j = -20; j < 30; j++) for (let i = -10; i < 20; i++) { const X = i * 60 + (j % 2) * 30 + x0 - 400, Y = j * 34; c.beginPath(); c.arc(X, Y, 26, Math.PI, 0); c.stroke(); c.beginPath(); c.arc(X, Y, 14, Math.PI, 0); c.stroke(); } c.restore();
    keyline(c, arm, 5);
    if (holding) holding();
    const hd = new Path2D(); hd.moveTo(hx - 70, hy - 70); hd.quadraticCurveTo(hx - 90, hy + 10, hx - 60, hy + 40); for (let i = 0; i < 4; i++) { const fx = hx - 50 + i * 32; hd.quadraticCurveTo(fx - 4, hy + 78 - (i === 0 || i === 3 ? 12 : 0), fx + 14, hy + 44); } hd.quadraticCurveTo(hx + 96, hy + 10, hx + 78, hy - 30); hd.quadraticCurveTo(hx + 110, hy - 40, hx + 96, hy - 70); hd.closePath(); fillKey(c, hd, C.skin, 4);
    c.save(); c.strokeStyle = C.key; c.lineWidth = 3; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(hx - 50 + i * 32 - 2, hy + 8); c.lineTo(hx - 50 + i * 32, hy + 46); c.stroke(); } c.restore();
  };
  const snakeDraw = (c, x, y, s, t, k) => { // k 0..1 how much of the snake is "real" (vs cucumber)
    c.save(); c.translate(x, y); c.scale(s, s);
    const pts = []; for (let i = 0; i <= 8; i++) { const u = i / 8; pts.push([-200 + u * 400, Math.sin(u * 5 - t * 3) * 34 * k - u * 10]); }
    const tp = tube(pts, [18, 54, 70, 72, 72, 70, 66, 60, 56]);
    c.save(); c.translate(2.5, 1.5); c.fillStyle = vbok(c, -50, 50, [[0, '#86a35c'], [1, '#3f6230']]); c.fill(tp); c.restore();
    c.save(); c.clip(tp); c.fillStyle = '#2d4524'; for (let i = 1; i < 16; i++) { const p = sample(pts, 4)[i * 2] || pts[pts.length - 1]; c.beginPath(); c.moveTo(p[0] - 12, p[1]); c.lineTo(p[0], p[1] - 14); c.lineTo(p[0] + 12, p[1]); c.lineTo(p[0], p[1] + 14); c.closePath(); c.fill(); } c.restore();
    keyline(c, tp, 4.5);
    const hp = pts[pts.length - 1], hd = new Path2D(); hd.ellipse(hp[0] + 34, hp[1] - 4, 52, 36, -0.1, 0, TAU); fillKey(c, hd, '#5f8a46', 4.5);
    c.fillStyle = C.ochre; c.beginPath(); c.arc(hp[0] + 52, hp[1] - 16, 10, 0, TAU); c.fill(); c.fillStyle = C.key; c.fillRect(hp[0] + 50, hp[1] - 24, 4, 16);
    const fl = (Math.sin(t * 9) > 0.2 ? 1 : 0.3) * k; if (fl > 0) { c.strokeStyle = C.red; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(hp[0] + 84, hp[1] + 2); c.lineTo(hp[0] + 84 + 44 * fl, hp[1] + 4); c.lineTo(hp[0] + 100 + 44 * fl, hp[1] - 8); c.moveTo(hp[0] + 84 + 44 * fl, hp[1] + 4); c.lineTo(hp[0] + 100 + 44 * fl, hp[1] + 16); c.stroke(); }
    c.restore();
  };

  // ---------- grounds ----------
  const tatami = (c, y0, col = C.tat) => {
    c.fillStyle = vbok(c, y0, HH, [[0, col], [1, H.rgba(H.mix(col, '#7a6236', 0.35))]]); c.fillRect(-200, y0, W + 400, HH - y0 + 200);
    c.strokeStyle = 'rgba(120,95,50,0.35)'; c.lineWidth = 2; for (let y = y0 + 10; y < HH; y += 14) { c.beginPath(); c.moveTo(-200, y); c.lineTo(W + 200, y); c.stroke(); }
    c.fillStyle = C.heri; c.fillRect(-200, y0 + 150, W + 400, 22); c.fillStyle = 'rgba(241,232,210,0.35)'; for (let x = -200; x < W + 200; x += 36) c.fillRect(x, y0 + 158, 16, 5);
    c.fillStyle = C.key; c.fillRect(-200, y0 - 4, W + 400, 8);
  };
  const shoji = (c, x0, y0, x1, y1, tone = '#efe6cf') => {
    c.fillStyle = tone; c.fillRect(x0, y0, x1 - x0, y1 - y0); c.strokeStyle = '#6b4f2e'; c.lineWidth = 8; c.strokeRect(x0, y0, x1 - x0, y1 - y0);
    c.lineWidth = 4; for (let x = x0 + 90; x < x1; x += 90) { c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.stroke(); } for (let y = y0 + 120; y < y1; y += 120) { c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); }
  };
  const ground = (c, kind, t) => {
    if (kind === 'blue') { c.fillStyle = vbok(c, 0, 1300, [[0, C.pruss], [0.35, C.mid], [0.75, C.light], [1, C.pale]]); c.fillRect(-200, -200, W + 400, 1600); }
    else if (kind === 'ochre') { c.fillStyle = vbok(c, 0, 1300, [[0, '#b98a3e'], [0.5, C.ochre], [1, C.sky]]); c.fillRect(-200, -200, W + 400, 1600); shoji(c, 40, 180, 1040, 1010, '#efe2c2'); }
    else if (kind === 'sage') { c.fillStyle = vbok(c, 0, 1300, [[0, '#5d7a5a'], [0.5, C.sage], [1, '#dfe0c4']]); c.fillRect(-200, -200, W + 400, 1600);
      c.strokeStyle = 'rgba(40,60,40,0.55)'; c.lineWidth = 9; for (let i = 0; i < 9; i++) { const x = 60 + i * 120 + Math.sin(t * 0.8 + i) * 6; c.beginPath(); c.moveTo(x, -100); c.lineTo(x + 10, 1300); c.stroke(); for (let y = 80; y < 1300; y += 170) { c.beginPath(); c.moveTo(x - 12, y); c.lineTo(x + 22, y); c.stroke(); } } }
    else if (kind === 'rose') { c.fillStyle = vbok(c, 0, 1300, [[0, '#7d3a30'], [0.5, C.rose], [1, '#e3c7a6']]); c.fillRect(-200, -200, W + 400, 1600); }
    else if (kind === 'wave') { c.fillStyle = C.pale; c.fillRect(-200, -200, W + 400, 1600); const R = 60; for (let j = 0; j < 30; j++) for (let i = -2; i < 12; i++) { const x = i * R * 2 + (j % 2) * R + Math.sin(t * 0.7) * 10, y = j * R * 0.55 - 40; for (let q = 3; q > 0; q--) { c.beginPath(); c.arc(x, y + R, (R * q) / 3, Math.PI, 0); c.fillStyle = q % 2 ? C.light : C.mid; c.fill(); c.strokeStyle = 'rgba(241,232,210,0.6)'; c.lineWidth = 2; c.stroke(); } } }
    else if (kind === 'dusk') { c.fillStyle = vbok(c, 0, 1300, [[0, '#2f3a4f'], [0.5, C.dusk], [1, '#a9a7a0']]); c.fillRect(-200, -200, W + 400, 1600); }
    else if (kind === 'night') { c.fillStyle = vbok(c, 0, 1920, [[0, C.prussD], [0.6, C.pruss], [1, '#3a5a7c']]); c.fillRect(-200, -200, W + 400, 2400); }
  };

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
    c.fillStyle = '#efe2c6'; c.strokeStyle = '#efe2c6'; c.lineCap = 'square'; c.lineWidth = s * 0.13;
    if (glyph === 'x') { c.beginPath(); c.moveTo(-s * 0.22, -s * 0.22); c.lineTo(s * 0.22, s * 0.22); c.moveTo(s * 0.22, -s * 0.22); c.lineTo(-s * 0.22, s * 0.22); c.stroke(); }
    else { c.font = SERIF(s * (glyph.length > 2 ? 0.3 : 0.6)); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(glyph, 0, s * 0.03); }
    c.restore();
  };
  const bigWord = (c, txt, x, y, size, p, col = C.red) => {
    if (p <= 0) return; c.save(); c.font = SERIF(size); const tw = c.measureText(txt).width, sc = Math.min(1, (W - 120) / (tw + size * 0.2));
    c.translate(x, y); const k = (1.5 - 0.5 * Math.min(1, p)) * sc; c.scale(k, k); c.rotate(-0.05); c.globalAlpha = Math.min(1, p * 2.5);
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    c.strokeStyle = C.key; c.lineWidth = size * 0.22; c.strokeText(txt, 0, 0); c.strokeStyle = C.foam; c.lineWidth = size * 0.13; c.strokeText(txt, 0, 0);
    c.fillStyle = col; c.fillText(txt, 0, 0); c.restore();
  };
  // startle burst: carved spike lines
  const burst = (c, x, y, r0, u, n = 12) => { if (u <= 0 || u >= 1) return; c.save(); c.globalAlpha = 1 - u; c.strokeStyle = C.red; c.lineCap = 'round'; c.lineWidth = 11;
    for (let i = 0; i < n; i++) { const a = (i / n) * TAU + 0.2, q0 = r0 + u * 60, q1 = q0 + 70; c.beginPath(); c.moveTo(x + Math.cos(a) * q0, y + Math.sin(a) * q0); c.lineTo(x + Math.cos(a) * q1, y + Math.sin(a) * q1); c.stroke(); } c.restore(); };

  // camera: push from z0 to z1 about (cx,cy) over the scene, plus a slow drift
  const cam = (c, t, a, b, from, to) => { const u = EI(t, a, b), cx = H.lerp(from[0], to[0], u), cy = H.lerp(from[1], to[1], u), z = H.lerp(from[2], to[2], u);
    c.translate(540 + Math.sin(t * 0.9) * 8, 960 + Math.cos(t * 0.7) * 6); c.scale(z, z); c.translate(-cx, -cy); };

  // ---------- scenes ----------
  const SC = {};
  // A. hook: the cat frozen at the top of its leap over a cucumber, then lands and stares it down
  SC.hook = (c, t) => {
    ground(c, 'blue', t);
    c.save(); cam(c, t, 2.6, 5.0, [560, 1010, 1.08], [560, 1120, 1.2]);
    // a Fuji print on the wall: the setting is a home
    c.save(); c.fillStyle = '#e9dcbc'; c.fillRect(110, 230, 300, 420); c.strokeStyle = C.key; c.lineWidth = 8; c.strokeRect(110, 230, 300, 420);
    const fj = new Path2D(); fj.moveTo(130, 560); fj.lineTo(260, 380); fj.lineTo(390, 560); fj.closePath(); c.fillStyle = C.mid; c.fill(fj); c.fillStyle = C.foam; c.beginPath(); c.moveTo(232, 418); c.lineTo(260, 380); c.lineTo(288, 418); c.lineTo(272, 410); c.lineTo(260, 424); c.lineTo(246, 410); c.fill(); keyline(c, fj, 3);
    c.fillStyle = C.red; c.beginPath(); c.arc(340, 300, 30, 0, TAU); c.fill(); c.restore();
    tatami(c, 1250);
    bowl(c, 920, 1330, 0.95, t);
    // cucumber on the floor, right behind where the cat was eating
    const cg = bump(t, 4.08, 0.5); cucumber(c, 600, 1352, 1.05 + cg * 0.06, 0.04, t);
    if (t > 3.9 && t < 5.2) { c.save(); c.setLineDash([16, 14]); c.strokeStyle = C.key; c.lineWidth = 5; c.globalAlpha = S(t, 3.95, 4.2) * (1 - S(t, 4.9, 5.15)); c.strokeRect(380, 1290, 440, 120); c.restore(); burst(c, 600, 1350, 170, S(t, 4.45, 5.0)); }
    // leap: airborne at t = 0, lands at ~2.3
    const land = EI(t, 1.75, 2.3), lift = t < 2.3 ? H.lerp(170 - t * 10, 0, H.ease.in(S(t, 1.75, 2.3))) : 0;
    const sq = bump(t, 2.3, 0.28);
    const arch = t < 2.3 ? 1 : H.lerp(1, 0.55, EO(t, 2.4, 3.6));
    c.save(); c.translate(480, 1360); c.scale(1 + sq * 0.06, 1 - sq * 0.08); c.translate(-480, -1360);
    cat(c, { x: 680 - t * 6, y: 1360, s: 1.08, flip: true, arch, lift, legs: 'stiff', pupil: 1, ears: 0.75, bristle: t < 3.2 ? 1 : 1 - S(t, 3.2, 4.4) * 0.6, tailUp: 1, puff: 1 - S(t, 3.0, 4.6) * 0.4, sway: 0.4, mouth: t < 2.6 ? 'hiss' : null, look: 0.6, head: [0, 30, 0.35], seed: 1 }, t);
    c.restore();
    if (t < 1.75) burst(c, 600, 1350, 160, (t % 0.6) / 0.6, 10);
    c.restore();
    // hook text: 2-4 words, full size at t = 0, gone by 1.6 s
    const he = 1 - S(t, 1.45, 1.65); if (he > 0) cart(c, 'WHY THE JUMP?', 540, 275, 112, he, '#e8b07a');
  };
  // B. 2015: one clip, 2 million views, on a hanging scroll
  SC.clip = (c, t) => {
    ground(c, 'night', t);
    c.save(); cam(c, t, CUT.clip, CUT.sneak, [540, 900, 1.0], [540, 960, 1.08]);
    // kasumi bands
    c.fillStyle = 'rgba(217,178,92,0.85)'; for (const [y, x] of [[210, -80], [1480, 300]]) { c.beginPath(); c.ellipse(x + 300 + Math.sin(t * 0.6) * 20, y, 420, 60, 0, 0, TAU); c.fill(); }
    // scroll
    c.fillStyle = '#5a3a22'; c.fillRect(150, 250, 780, 28); c.fillRect(150, 1372, 780, 28);
    c.fillStyle = C.ochre; c.fillRect(190, 278, 700, 1094); c.strokeStyle = C.key; c.lineWidth = 6; c.strokeRect(190, 278, 700, 1094);
    c.fillStyle = C.paper; c.fillRect(230, 330, 620, 860); c.strokeRect(230, 330, 620, 860);
    // inside: the famous jump, looping
    c.save(); c.beginPath(); c.rect(230, 330, 620, 860); c.clip();
    c.fillStyle = vbok(c, 330, 1000, [[0, C.light], [1, C.pale]]); c.fillRect(230, 330, 620, 860); tatami(c, 1000);
    const lt = (t - CUT.clip) % 1.6, jh = lt < 1.0 ? Math.sin((lt / 1.0) * Math.PI) * 300 : 0;
    cucumber(c, 470, 1080, 0.7, 0.04, t);
    cat(c, { x: 560 - Math.min(lt, 1) * 80, y: 1080, s: 0.62, flip: false, arch: jh > 20 ? 1 : 0.2, lift: jh, legs: jh > 20 ? 'stiff' : 'stand', pupil: 1, ears: 0.6, bristle: jh > 20 ? 1 : 0.3, tailUp: 1, puff: 1, sway: 0.4, head: jh > 20 ? [0, 20, 0.2] : [20, 200, 0.7], seed: 2 }, t);
    c.restore();
    seal(c, 780, 400, 150, '2015', BK(t, w(2, 'twenty') - 0.1));
    // view counter
    const vu = EO(t, w(2, 'two') - 0.1, w(2, 'views')), n = Math.round(vu * 2000000);
    c.restore();
    const show = S(t, w(2, 'clip') - 0.1, w(2, 'clip') + 0.1);
    cart(c, (n > 0 ? n.toLocaleString('en-US') : '0') + ' VIEWS', 540, 1300, 96, show, '#e8d49a');
    if (t > w(2, 'views')) bigWord(c, '2M+', 540, 250, 150, BK(t, w(2, 'views'), 0.3));
  };
  // C. everyone sneaks cucumbers behind cats
  SC.sneak = (c, t) => {
    ground(c, 'ochre', t);
    c.save(); cam(c, t, CUT.sneak, CUT.snake, [540, 980, 1.0], [540, 1020, 1.06]);
    tatami(c, 1010);
    const rows = [[720, 600, 0.52, w(3, 'sneaking')], [320, 1020, 0.6, w(3, 'cucumbers')], [700, 1430, 0.62, w(3, 'behind')]];
    rows.forEach(([x, y, s, tt], i) => {
            bowl(c, x + 230 * s, y, s, t);
      const jumped = i === 0 && t > w(3, 'cats') - 0.1, jh = jumped ? Math.sin(S(t, w(3, 'cats') - 0.1, w(3, 'cats') + 0.7) * Math.PI) * 260 * s : 0;
      cat(c, { x, y, s, arch: jumped ? 1 : 0, lift: jh, legs: jumped ? 'stiff' : 'stand', head: jumped ? [0, 20, 0.2] : [30, 210, 0.75], pupil: jumped ? 1 : 0.1, ears: jumped ? 0.8 : 0, bristle: jumped ? 1 : 0, tailUp: jumped ? 1 : 0.2, puff: jumped ? 1 : 0, sway: 0.5, blink: jumped ? 0 : 0.85, seed: 3 + i }, t);
      // cucumber lowered behind each cat
      const d = EO(t, tt - 0.55, tt); const cy = H.lerp(y - 520 * s, y - 20 * s, d);
      if (d > 0 || t > tt - 0.9) {
        const hx = x - 360 * s, hy = cy;
        c.save(); c.translate(hx, hy); c.scale(s * 1.3, s * 1.3); c.translate(-hx, -hy);
        const up = S(t, tt + 0.25, tt + 0.7);
        if (up < 1) sleeveHand(c, hx - 420, hy - 560 - up * 300, hx, hy - 40 - up * 300, null, t);
        c.restore();
        cucumber(c, hx, cy, s * 0.95, 0.04, t);
      }
    });
    c.restore();
  };
  // D. "looks like a snake" -> Cornell's behaviorist: no
  SC.snake = (c, t) => {
    ground(c, 'sage', t);
    const pc = t > w(5, 'cornells') - 0.05 ? 1 : 0;
    c.save(); cam(c, t, CUT.snake, CUT.trigger, pc ? [540, 1040, 1.08] : [540, 1000, 1.0], pc ? [560, 1060, 1.14] : [540, 1000, 1.06]);
    tatami(c, 1180, '#c9b98a');
    const mk = EI(t, w(4, 'snake') - 0.45, w(4, 'snake') + 0.05), back = EI(t, w(6, 'snakes') - 0.2, w(6, 'snakes') + 0.4);
    const k = mk * (1 - back);
    if (k < 0.5) cucumber(c, 640, 1100 - Math.sin(t * 2) * 6, 1.6, 0.04 + Math.sin(t * 1.5) * 0.02, t, 1 - k * 2);
    if (k > 0) { c.save(); c.globalAlpha = H.clamp(k * 2); snakeDraw(c, 600, 1100, 1.3, t, k); c.restore(); }
    cart(c, 'SNAKE?', 540, 700, 130, BK(t, w(4, 'theory') - 0.1) * (1 - S(t, w(5, 'cornells') - 0.2, w(5, 'cornells'))), '#e8b07a');
    // calm cat strolls in once the behaviorist speaks
    const ci = EO(t, w(5, 'cornells') - 0.2, w(5, 'behaviorist') + 0.3);
    cat(c, { x: H.lerp(-520, 110, ci), y: 1330, s: 0.72, walk: ci > 0 && ci < 1, legs: ci < 1 ? 'stand' : 'sit', head: [10, 0, -0.05 + Math.sin(t * 1.2) * 0.04], pupil: 0, ears: 0, tailUp: 0.5, sway: 1, look: 0.5, seed: 7 }, t);
    c.restore();
    cart(c, 'CORNELL CAT EXPERT', 540, 330, 76, BK(t, w(5, 'cornells') - 0.1), '#e8d49a');
    seal(c, 820, 860, 200, 'x', BK(t, w(5, 'isnt') - 0.05, 0.25));
    cart(c, 'NO BUILT-IN FEAR', 540, 520, 92, BK(t, w(6, 'no') - 0.1) * 1, '#e8b07a');
  };
  // E. the trigger: nothing there... then something, one second later
  SC.trigger = (c, t) => {
    ground(c, 'night', t);
    c.save(); cam(c, t, CUT.trigger, CUT.bowl, [540, 960, 1.0], [540, 960, 1.04]);
    const panel = (y0, label, has, lt) => {
      c.save(); c.beginPath(); c.rect(70, y0, 940, 520); c.clip();
      ground(c, 'blue', t); c.translate(0, y0 - 560); tatami(c, 980); bowl(c, 860, 1060, 0.7, t);
      cat(c, { x: 640, y: 1060, s: 0.66, head: [30, 210, 0.75], blink: 0.85, tailUp: 0.2, sway: 0.6, seed: 9 + y0 }, t);
      if (has) { const p = BK(lt, 0, 0.18); if (p > 0) { cucumber(c, 300, 1070, 0.78 * (0.6 + 0.4 * p), 0.04, t); burst(c, 300, 1070, 110, S(lt, 0, 0.5)); } }
      else { c.save(); c.setLineDash([14, 12]); c.strokeStyle = C.foam; c.lineWidth = 5; c.globalAlpha = 0.7 + 0.3 * Math.sin(t * 6); c.beginPath(); c.ellipse(300, 1066, 150, 34, 0.04, 0, TAU); c.stroke(); c.restore(); }
      c.restore(); c.strokeStyle = C.key; c.lineWidth = 10; c.strokeRect(70, y0, 940, 520);
      cart(c, label, 300, y0 + 70, 64, 1, has ? '#e8b07a' : '#e8d49a');
    };
    c.restore();
    c.save(); cam(c, t, CUT.trigger, CUT.bowl, [540, 960, 1.0], [540, 960, 1.04]);
    panel(250, 'NOTHING', false, 0);
    const lt = t - (w(7, 'second') - 0.1);
    if (t > w(7, 'wasnt') - 0.3) { c.save(); c.globalAlpha = EO(t, w(7, 'wasnt') - 0.3, w(7, 'wasnt')); panel(860, '1 SEC LATER', lt > 0, lt); c.restore(); }
    else { c.fillStyle = 'rgba(27,34,54,0.6)'; c.fillRect(70, 860, 940, 520); c.strokeStyle = C.key; c.lineWidth = 10; c.strokeRect(70, 860, 940, 520); }
    c.restore();
      };
  // F. behind the food bowl, the safest spot
  SC.bowl = (c, t) => {
    ground(c, 'rose', t);
    c.save(); cam(c, t, CUT.bowl, CUT.banana, [590, 1090, 1.04], [560, 1130, 1.12]);
    shoji(c, 120, 230, 960, 900, '#f0dcc4'); tatami(c, 1180);
    bowl(c, 860, 1290, 1.0, t);
    const chew = Math.sin(t * 9) * 6;
    cat(c, { x: 520, y: 1300, s: 1.0, head: [40, 225 + chew, 0.8], blink: t > w(9, 'safe') - 0.2 ? 0.95 : 0.85, ears: 0, tailUp: 0.15, sway: 0.5, seed: 11 }, t);
    const d = EO(t, w(8, 'behind') - 0.5, w(8, 'behind'));
    const hx = 150, hy = H.lerp(800, 1290, d), up = S(t, w(8, 'food'), w(8, 'bowl') + 0.4);
    if (t > w(8, 'appear') - 0.3) { cucumber(c, hx, hy, 0.95, 0.04, t); if (up < 1) sleeveHand(c, hx - 80, hy - 620 - up * 400, hx - 30, hy - 40 - up * 400, null, t); }
    c.restore();
    cart(c, 'BEHIND THE BOWL', 540, 330, 96, BK(t, w(8, 'behind') - 0.1), '#e8d49a');
    cart(c, 'SAFE SPOT', 540, 520, 112, BK(t, w(9, 'safe') - 0.1), '#e8b07a');
    if (t > w(9, 'look') - 0.1) { const u = S(t, w(9, 'look') - 0.1, w(9, 'away') + 0.4); c.save(); c.globalAlpha = Math.sin(u * Math.PI); c.strokeStyle = C.red; c.lineWidth = 9; c.setLineDash([22, 16]); c.beginPath(); c.moveTo(700, 1050); c.quadraticCurveTo(500, 800, 260, 1060); c.stroke(); c.restore(); }
  };
  // G. bananas too
  SC.banana = (c, t) => {
    ground(c, 'wave', t);
    c.save(); cam(c, t, CUT.banana, CUT.stick, [540, 1000, 1.06], [540, 1000, 1.0]);
    tatami(c, 1240, '#d6c08a');
    const jt = w(10, 'jump') - 0.25, jh = Math.sin(S(t, jt, jt + 1.1) * Math.PI) * 330;
    banana(c, 430, 1340, 1.25, 0.05);
    cat(c, { x: 620 - S(t, jt, jt + 1.1) * 120, y: 1350, s: 1.0, flip: true, arch: t > jt ? 1 : 0.1, lift: jh, legs: t > jt ? 'stiff' : 'stand', head: t > jt ? [0, 20, 0.3] : [30, 210, 0.75], blink: t > jt ? 0 : 0.85, pupil: t > jt ? 1 : 0, ears: t > jt ? 0.8 : 0, bristle: t > jt ? 1 : 0, tailUp: t > jt ? 1 : 0.2, puff: t > jt ? 1 : 0, mouth: t > jt ? 'hiss' : null, sway: 0.4, seed: 13 }, t);
    burst(c, 430, 1300, 160, S(t, jt, jt + 0.5));
    c.restore();
    cart(c, 'BANANA TOO', 540, 360, 120, BK(t, w(10, 'banana') - 0.1), '#e8b07a');
  };
  // H. the scare sticks, even to you
  SC.stick = (c, t) => {
    ground(c, 'dusk', t);
    c.save(); cam(c, t, CUT.stick, CUT.end, [540, 1040, 1.04], [600, 1060, 1.12]);
    tatami(c, 1220, '#b8a77a');
    bowl(c, 720, 1300, 0.85, t);
    // a gold byobu screen with the cat peeking out
    const peek = EO(t, CUT.stick, CUT.stick + 0.6);
        cat(c, { x: H.lerp(190, 330, peek), y: 1320, s: 1.0, legs: 'crouch', head: [-10, 120, 0.1], pupil: 1, ears: t > w(11, 'stick') - 0.1 ? 1 : 0.6, look: Math.sin(t * 1.3) * 0.5 + 0.3, tailUp: 0, sway: 0.3, seed: 15 }, t);
    const panels = [[60, 330], [220, 300], [380, 330]]; panels.forEach(([x, y], i) => { const p = new Path2D(); p.rect(x, y, 160, 1340 - y); fillKey(c, p, i % 2 ? '#c9a24f' : C.gold, 5);
      c.save(); c.clip(p); c.strokeStyle = 'rgba(60,70,50,0.7)'; c.lineWidth = 10; c.beginPath(); c.moveTo(x - 20, 900 - i * 40); c.quadraticCurveTo(x + 80, 760, x + 190, 820 + i * 30); c.stroke(); c.restore(); });
    // "even to you": the owner's kimono hem and feet step in
    const yu = EO(t, w(11, 'you') - 0.45, w(11, 'you'));
    if (yu > 0) { c.save(); c.translate(H.lerp(1400, 1060, yu), 0);
      const k = new Path2D(); k.moveTo(-170, 380); k.lineTo(170, 380); k.lineTo(210, 1240); k.lineTo(-210, 1240); k.closePath(); fillKey(c, k, C.pruss, 6);
      c.save(); c.clip(k); c.strokeStyle = 'rgba(241,232,210,0.6)'; c.lineWidth = 4; for (let j = 0; j < 30; j++) for (let i = -4; i < 6; i++) { const x = i * 60 + (j % 2) * 30, y = 380 + j * 34; c.beginPath(); c.arc(x, y, 26, Math.PI, 0); c.stroke(); } c.restore();
      for (const fx of [-90, 70]) { const f = new Path2D(); f.ellipse(fx, 1250, 80, 30, 0, 0, TAU); fillKey(c, f, '#f2ece0', 4); }
      c.restore(); }
    c.restore();
    cart(c, 'THE FEAR STICKS', 540, 330, 100, BK(t, w(11, 'stick') - 0.1), '#e8d49a');
    seal(c, 820, 560, 150, '!', BK(t, w(11, 'you') - 0.05, 0.25));
  };
  // I. end: back to the cat and the cucumber
  SC.end = (c, t) => {
    ground(c, 'blue', t);
    c.save(); cam(c, t, CUT.end, DURATION, [540, 1020, 1.0], [540, 1040, 1.1]);
    tatami(c, 1250);
    cucumber(c, 700, 1352, 1.05, 0.04 + Math.sin(t * 1.4) * 0.01, t);
    const lean = EI(t, w(12, 'sniff') - 0.4, w(12, 'sniff') + 0.2);
    cat(c, { x: 320, y: 1360, s: 1.0, legs: 'stand', head: [H.lerp(10, 70, lean), H.lerp(40, 150, lean), H.lerp(0.15, 0.55, lean)], pupil: 0.7 - lean * 0.5, ears: 0.2, tailUp: 0.6, sway: 1, mouth: lean > 0.5 ? 'sniff' : null, look: 0.4, seed: 17 }, t);
    c.restore();
    cart(c, 'JUMP?', 300, 420, 120, BK(t, w(12, 'jump') - 0.1), '#e8b07a');
    cart(c, 'SNIFF?', 780, 640, 120, BK(t, w(12, 'sniff') - 0.1), '#e8d49a');
    seal(c, 860, 360, 150, '?', BK(t, w(12, 'it') + 0.1, 0.25));
  };

  // ---------- captions: 3-word groups, current word in yellow ----------
  const CAPS = (() => { const out = []; P.forEach((p) => { const ws = p.words, tx = p.text.replace(/[^A-Za-z0-9'\-,$ ]/g, ' ').replace(/,(?!\d)/g, ' ').split(/\s+/).filter(Boolean);
      const n = Math.min(tx.length, ws.length); let i = 0; while (i < n) { const len = Math.min(3, n - i); const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  const captions = (c, t) => {
    if (t < 1.66) return;
    const q = CAPS.find((g) => t >= g.s - 0.05 && t < g.e + 0.25); if (!q) return;
    const size = 82, y = 1540; c.save(); c.font = SERIF(size); c.textBaseline = 'middle'; c.textAlign = 'left';
    const words = q.grp.map((g) => g[0].toUpperCase()), gap = 26, ws = words.map((s) => c.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 100) / total);
    const k = 0.85 + 0.15 * H.ease.back(S(t, q.s - 0.05, q.s + 0.12));
    c.translate(540, y); c.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= q.grp[i][1] - 0.04; const cur = on && (i === words.length - 1 || t < q.grp[i + 1][1] - 0.04);
      c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = C.key; c.strokeText(s, x, 0); c.fillStyle = cur ? '#f2c14e' : C.foam; c.globalAlpha = on ? 1 : 0.6; c.fillText(s, x, 0); c.globalAlpha = 1; x += ws[i] + gap; });
    c.restore();
  };

  // ---------- kasumi cloud wipe (the scroll's own scene change) ----------
  let BANK = null;
  const bank = () => { if (BANK) return BANK; BANK = H.layer(1700, HH); const k = BANK.getContext('2d'), r = H.rng(44);
    k.fillStyle = C.gold; k.fillRect(260, 0, 1180, HH);
    for (let y = -60; y < HH + 120; y += 120) { for (const side of [0, 1]) { const x = side ? 1440 : 260, rr = r.range(120, 200); const p = new Path2D(); p.ellipse(x + (side ? -20 : 20), y + r.range(-20, 20), rr, 70, 0, 0, TAU); k.fillStyle = C.gold; k.fill(p); k.strokeStyle = C.key; k.lineWidth = 5; k.stroke(p); } }
    k.fillStyle = C.gold; k.fillRect(270, 0, 1160, HH);
    k.strokeStyle = 'rgba(150,110,40,0.5)'; k.lineWidth = 3; for (let i = 0; i < 240; i++) { const x = r.range(300, 1400), y = r.range(0, HH); k.beginPath(); k.arc(x, y, r.range(3, 7), 0, TAU); k.stroke(); }
    k.fillStyle = 'rgba(255,240,200,0.25)'; for (let y = 40; y < HH; y += 230) { k.beginPath(); k.ellipse(850, y, 480, 34, 0, 0, TAU); k.fill(); }
    return BANK; };
  const ORDER = [['hook', 0], ['clip', CUT.clip], ['sneak', CUT.sneak], ['snake', CUT.snake], ['trigger', CUT.trigger], ['bowl', CUT.bowl], ['banana', CUT.banana, 'cut'], ['stick', CUT.stick], ['end', CUT.end]];
  const WIPE = 0.5;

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
    // kasumi wipe centred on each cut (scene swaps exactly at the cut, under full cover)
    for (let j = 1; j < ORDER.length; j++) { if (ORDER[j][2] === 'cut') continue; const u = (t - ORDER[j][1] + WIPE / 2) / WIPE; if (u > 0 && u < 1) ctx.drawImage(bank(), H.lerp(1120, -1760, H.ease.inOut(u)), 0); }
    if (t >= CUT.banana && t < CUT.banana + 0.12) { ctx.fillStyle = 'rgba(241,232,210,' + (1 - (t - CUT.banana) / 0.12) * 0.8 + ')'; ctx.fillRect(0, 0, W, HH); }
    ctx.restore();
    finish(ctx);
  }

  function scoreSound(k) {
    const sealP = (t, g = 1) => k.play('stamp', t, { gain: 0.6 * g });
    const wipe = (t) => k.play('paper', t - 0.3, { dur: 0.6, gain: 0.6 });
    const hiss = (t, g = 1) => k.noise(t, { dur: 0.5, color: 'white', filter: 'highpass', f: 3200, gain: 0.22 * g, a: 0.02 });
    const meow = (t, g = 1) => k.tone(t, { f: [[0, 520], [0.12, 760], [0.4, 430]], type: 'triangle', dur: 0.45, gain: 0.16 * g, a: 0.03 });
    const bell = (t, g = 1) => k.play('bell', t, { gain: 0.18 * g, minor: true });
    // hook: frozen leap, hiss, land
    hiss(0.0, 1.2); k.play('riser', 0.0, { dur: 1.6, gain: 0.12 }); bell(0.3); bell(1.2);
    k.play('pop', 0.05, { f: 560, gain: 0.5 }); k.play('thud', 2.3, { gain: 0.8 }); bell(2.32, 1.4);
    k.play('slap', 2.33, { gain: 0.3, minor: true });
    k.play('whoosh', w(1, 'what') - 0.2, { dur: 0.4, gain: 0.3, minor: true }); sealP(w(1, 'cucumber'), 0.6); k.play('impact', w(1, 'did') - 0.05, { gain: 0.35 });
    wipe(CUT.clip);
    sealP(w(2, 'twenty') - 0.1); for (let i = 0; i < 12; i++) k.play('count', w(2, 'two') - 0.1 + i * 0.06, { gain: 0.15, minor: true });
    k.play('ding', w(2, 'views'), { f: 'E6', gain: 0.25 }); k.play('jump', CUT.clip + 0.3, { gain: 0.1, minor: true });
    wipe(CUT.sneak);
    for (const wd of ['sneaking', 'cucumbers', 'behind']) { k.play('swish', w(3, wd) - 0.5, { gain: 0.25, minor: true }); k.play('tock', w(3, wd), { gain: 0.3, minor: true }); }
    hiss(w(3, 'cats') - 0.1, 0.8); k.play('jump', w(3, 'cats') - 0.1, { gain: 0.12 });
    wipe(CUT.snake);
    k.play('pop', w(4, 'theory') - 0.1, { f: 640, gain: 0.4 }); k.noise(w(4, 'snake') - 0.4, { dur: 0.6, color: 'pink', filter: 'bandpass', f: 2600, q: 2, gain: 0.12 });
    k.play('whoosh', w(5, 'cornells') - 0.1, { dur: 0.3, gain: 0.25, minor: true }); for (let i = 0; i < 4; i++) k.play('tick', w(5, 'cornells') + i * 0.28, { gain: 0.15, minor: true });
    sealP(w(5, 'isnt') - 0.05, 1.2); k.play('error', w(5, 'buying'), { f: 'C4', gain: 0.1 }); k.play('pop', w(6, 'no') - 0.1, { f: 520, gain: 0.4 }); meow(w(6, 'snakes') + 0.25, 0.8);
    wipe(CUT.trigger);
    k.play('press', w(7, 'wasnt') - 0.3, { gain: 0.35 }); k.play('impact', w(7, 'second') - 0.1, { gain: 0.6 }); k.play('pop', w(7, 'second') - 0.1, { f: 760, gain: 0.5 });
    wipe(CUT.bowl);
    for (let i = 0; i < 10; i++) k.play('tick', CUT.bowl + 0.2 + i * 0.35, { gain: 0.1, minor: true });
    k.play('swish', w(8, 'behind') - 0.5, { gain: 0.3 }); k.play('tock', w(8, 'behind'), { gain: 0.35 }); sealP(w(8, 'behind') - 0.1, 0.6); sealP(w(9, 'safe') - 0.1, 0.7); k.play('whoosh', w(9, 'look') - 0.1, { dur: 0.5, gain: 0.2, minor: true });
    k.play('stamp', CUT.banana, { gain: 0.6 }); k.play('pop', w(10, 'banana') - 0.1, { f: 600, gain: 0.4 }); hiss(w(10, 'jump') - 0.25, 1.1); k.play('jump', w(10, 'jump') - 0.25, { gain: 0.14 }); k.play('thud', w(10, 'jump') + 0.85, { gain: 0.6 }); bell(w(10, 'jump') + 0.86, 1.4);
    wipe(CUT.stick);
    k.play('paper', CUT.stick + 0.1, { dur: 0.4, gain: 0.3, minor: true }); sealP(w(11, 'stick') - 0.1, 0.7); k.play('thud', w(11, 'you') - 0.2, { f: 90, gain: 0.35 }); sealP(w(11, 'you') - 0.05, 1);
    wipe(CUT.end);
    k.play('pop', w(12, 'jump') - 0.1, { f: 620, gain: 0.5 }); k.play('pop', w(12, 'sniff') - 0.1, { f: 760, gain: 0.5 }); for (let i = 0; i < 4; i++) k.play('tick', w(12, 'sniff') + i * 0.09, { gain: 0.12, minor: true });
    sealP(w(12, 'it') + 0.1, 1.1); bell(w(12, 'it') + 0.4);
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
})();
