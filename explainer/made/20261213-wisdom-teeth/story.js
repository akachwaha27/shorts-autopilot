// ===== Mid-century Cartoon (oatmeal paper, warm-black broken ink, powder blue / tomato / olive grounds, the wisdom tooth
// always mustard), vertical 1080x1920: "Why is your jaw too small for your own teeth?" (wisdom teeth; von Cramon-Taubadel
// PNAS 2011 jaw shape vs farming; Carter & Worthington J Dent Res 2015/2016: ~22.6% missing at least one, ~24% impacted).
// Style grammar from Lemo-Opuscar's Mid-century Cartoon STYLE.md; drawing primitives from its MIT toon.js engine (window.LEMO,
// bundled before this file). Every figure, prop, layout and timing here is original. Unattended run: no storyboard step.
(function () {
  const L = window.LEMO;
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['80px "Alfa Slab One"', '600 40px "Jost"', '500 40px "Jost"', '700 40px "Oleo Script"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%')); } catch (e) { /* render anyway */ }
  // ---------- BEATS: phrases.json from the Kokoro voiceover ----------
  const P = [{"s":0.25,"e":2.46,"text":"Your jaw is too small for your own teeth.","words":[["your",0.25],["jaw",0.53],["is",0.73],["too",0.87],["small",1.08],["for",1.42],["your",1.63],["own",1.91],["teeth",2.11]]},{"s":2.61,"e":4.35,"text":"And wisdom teeth pay the price.","words":[["and",2.61],["wisdom",2.82],["teeth",3.23],["pay",3.58],["the",3.79],["price",4.0]]},{"s":4.63,"e":9.11,"text":"They're the last molars to show up, somewhere between seventeen and twenty-five.","words":[["theyre",4.63],["the",5.05],["last",5.25],["molars",5.53],["to",5.94],["show",6.08],["up",6.36],["somewhere",6.49],["between",7.11],["seventeen",7.6],["and",8.22],["twentyfive",8.42]]},{"s":9.27,"e":12.91,"text":"Ancient hunter-gatherers chewed raw roots and tough meat. All day.","words":[["ancient",9.27],["huntergatherers",9.74],["chewed",10.75],["raw",11.16],["roots",11.36],["and",11.7],["tough",11.9],["meat",12.23],["all",12.5],["day",12.7]]},{"s":13.08,"e":17.12,"text":"That chewing grew long, roomy jaws, with space for every tooth.","words":[["that",13.08],["chewing",13.4],["grew",13.97],["long",14.29],["roomy",14.62],["jaws",15.02],["with",15.34],["space",15.67],["for",16.07],["every",16.31],["tooth",16.71]]},{"s":17.96,"e":19.83,"text":"Then came farming. And cooking.","words":[["then",17.96],["came",18.26],["farming",18.56],["and",19.08],["cooking",19.31]]},{"s":20.13,"e":23.46,"text":"Soft food meant less chewing, so jaws grew shorter.","words":[["soft",20.13],["food",20.46],["meant",20.78],["less",21.19],["chewing",21.51],["so",22.08],["jaws",22.24],["grew",22.57],["shorter",22.89]]},{"s":23.61,"e":25.84,"text":"But the teeth didn't shrink nearly as fast.","words":[["but",23.61],["the",23.81],["teeth",24.01],["didnt",24.33],["shrink",24.66],["nearly",25.06],["as",25.45],["fast",25.58]]},{"s":26.17,"e":31.24,"text":"Now about one in four people has a wisdom tooth stuck in the bone, often sideways.","words":[["now",26.17],["about",26.4],["one",26.79],["in",27.03],["four",27.19],["people",27.5],["has",27.97],["a",28.2],["wisdom",28.28],["tooth",28.75],["stuck",29.14],["in",29.53],["the",29.68],["bone",29.92],["often",30.23],["sideways",30.62]]},{"s":32.05,"e":36.21,"text":"And the twist? About one in four is missing at least one completely.","words":[["and",32.05],["the",32.28],["twist",32.51],["about",32.89],["one",33.28],["in",33.51],["four",33.66],["is",33.97],["missing",34.13],["at",34.67],["least",34.82],["one",35.21],["completely",35.44]]},{"s":36.33,"e":39.37,"text":"So which are you: all four, stuck, or none at all?","words":[["so",36.33],["which",36.5],["are",36.92],["you",37.18],["all",37.43],["four",37.68],["stuck",38.02],["or",38.44],["none",38.61],["at",38.95],["all",39.12]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = { ouch: 2.5, arch: 4.5, cave: 9.17, roomy: 12.98, farm: 17.7, shrink: 20.06, squeeze: 23.53, q1: 26.03, q2: 31.7, end: 36.27 };

  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, end) => L.back(ph(t, a, a + 0.28), 2.2) * (end == null ? 1 : 1 - ph(t, end, end + 0.22));
  const C = {
    paper: '#F1E6CF', paperD: '#E2D3B4', ink: '#2B2420', cream: '#FBF4E2',
    tomato: '#D9553B', tomatoD: '#A93C26', gum: '#E58A78', gumD: '#C76B5A',
    powder: '#9DBBD6', powderD: '#7598BA', powderL: '#C9DAEA', olive: '#9AA052', oliveD: '#727838', oliveL: '#C4C98C',
    mustard: '#E6B23A', mustardD: '#B98820', wis: '#F5D27C', wisS: '#DDAE4E',
    tooth: '#FBF4E2', toothS: '#E2D3B0', bone: '#EBD3A4', boneD: '#CDAE78', plum: '#6E4A6B', plumL: '#A88AA4',
    skin: '#F0C49C', skinD: '#D9A17A', hair: '#3A2621', brown: '#7B4B2E', brownL: '#A8704A', teal: '#3FA7A0', tealD: '#257A74',
  };
  const AS = (px) => `${px}px "Alfa Slab One"`, JO = (px, wt = 600) => `${wt} ${px}px "Jost"`, OS = (px) => `700 ${px}px "Oleo Script"`;
  const S2 = (t) => L.twos(t); // poses on twos

  // ---------- camera: the animation stand (never handheld) ----------
  const cam = (ctx, t, o) => {
    const u = EI(t, o.a, o.b); let z = (o.base ?? 1.0) * H.lerp(o.z0 ?? 1, o.z1 ?? 1.05, u);
    (o.punch || []).forEach((tp) => { z *= 1 + 0.04 * H.ease.out(ph(t, tp - 0.05, tp + 0.2)) * (1 - 0.6 * ph(t, tp + 0.4, tp + 1.2)); });
    const cx = o.cx ?? 540, cy = o.cy ?? 900;
    const dx = H.lerp(0, o.dx || 0, u) + Math.sin(t * 0.8) * 10, dy = H.lerp(0, o.dy || 0, u) + Math.cos(t * 0.6) * 8;
    ctx.translate(cx + dx, cy + dy); ctx.scale(z, z); ctx.translate(-cx, -cy);
  };
  const ground = (ctx, col, floor, fy = 1500) => { ctx.fillStyle = col; ctx.fillRect(-300, -300, W + 600, HH + 600); if (floor) L.plane(ctx, L.rect(-300, fy, W + 600, HH), floor); };
  const label = (ctx, s, x, y, o = {}) => { // two-plate slab lettering, fitted
    const px = o.px || 96; const m = L.measure(ctx, s, AS(px)); const mx = o.maxW || W - 120; const sc = Math.min(1, mx / m);
    ctx.save(); ctx.translate(x, y); ctx.scale(sc * (o.k ?? 1), sc * (o.k ?? 1)); ctx.rotate(o.rot || 0);
    L.text(ctx, s, 0, 0, { font: AS(px), fill: o.fill || C.ink, plate: o.plate === undefined ? C.mustard : o.plate, align: 'center', base: 'middle', seed: o.seed || 3 });
    ctx.restore();
  };
  const card = (ctx, s, x, y, o = {}) => { // paper card with ink border and a star bullet
    const k = o.k ?? 1; if (k <= 0.01) return;
    const px = o.px || 64, fnt = o.slab === false ? JO(px) : AS(px), tw = Math.min(L.measure(ctx, s, fnt), (o.maxW || 900) - 60);
    const wd = tw + px * 1.5 + (o.star ? px : 0), h = px * 1.7;
    x = H.clamp(x, wd / 2 + 44, W - wd / 2 - 44);
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(k, k);
    const pts = L.rrect(-wd / 2, -h / 2, wd, h, h * 0.3);
    L.shape(ctx, L.move(pts, 10, 12), { fill: 'rgba(60,40,20,0.22)', line: 0, grain: 0, off: [0, 0] });
    L.shape(ctx, pts, { fill: o.bg || C.cream, line: 4, seed: o.seed || 21, grain: 0.25 });
    if (o.star) { L.star(ctx, -wd / 2 + px * 0.85, 0, px * 0.34, { n: 5, inner: 0.45, fill: o.starCol || C.tomato, rot: S2(o.t || 0) * 0.6 }); }
    L.text(ctx, s, o.star ? px * 0.45 : 0, 3, { font: fnt, fill: o.col || C.ink, align: 'center', base: 'middle', maxW: tw, plate: o.plate || null });
    ctx.restore();
  };
  const starburst = (ctx, x, y, r, k, col, txt, px = 60, rot = 0) => {
    if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    L.shape(ctx, L.starPts(0, 0, r, 12, 0.62, rot), { fill: col, line: 4, seed: 41, grain: 0.2, breaks: 0.15 });
    if (txt) L.text(ctx, txt, 0, 4, { font: AS(px), fill: C.cream, align: 'center', base: 'middle', maxW: r * 1.5, plate: C.ink, off: [4, 4] });
    ctx.restore();
  };
  const sparkles = (ctx, t, n, seed, box, col = C.cream, r0 = 18) => {
    const r = H.rng(seed);
    for (let i = 0; i < n; i++) { const x = r.range(box[0], box[2]), y = r.range(box[1], box[3]), ph0 = r() * TAU, s = r0 * (0.6 + 0.4 * Math.sin(S2(t) * 3 + ph0));
      L.sparkle(ctx, x, y, s, { fill: col, rot: S2(t) * 0.4 + ph0 }); }
  };

  // ---------- teeth (origin at the gum line / crown-root junction, crown up) ----------
  const MOLAR = L.spline([[-58, 0], [-62, -46], [-52, -84], [-26, -74], [0, -86], [26, -74], [52, -84], [62, -46], [58, 0], [50, 56], [44, 126], [26, 130], [16, 58], [0, 44], [-16, 58], [-26, 130], [-44, 126], [-50, 56]], true, 6);
  const PREMOLAR = L.spline([[-44, 0], [-48, -48], [-30, -88], [0, -100], [30, -88], [48, -48], [44, 0], [30, 70], [10, 150], [-10, 150], [-30, 70]], true, 6);
  const SHADE_M = [[14, -120], [90, -120], [90, 160], [14, 160]];
  function tooth(ctx, kind, x, y, s, rot, o = {}) {
    const base = kind === 'p' ? PREMOLAR : MOLAR;
    const pts = L.xform(base, x, y, rot, s);
    if (o.ghost) { L.ink(ctx, pts, 4, { closed: true, color: o.ghostCol || C.ink, breaks: 0.55, seed: 77, alpha: o.alpha ?? 0.8 }); return pts; }
    const wis = !!o.wis;
    L.shape(ctx, pts, { fill: wis ? C.wis : C.tooth, line: o.line ?? 4.5, seed: o.seed || 5, grain: 0.22, breaks: 0.14,
      shade: [{ pts: L.xform(SHADE_M, x, y, rot, s), color: wis ? C.wisS : C.toothS, alpha: 0.9 }] });
    // enamel gloss on the crown
    const gl = L.xform([[-40, -60], [-34, -72], [-22, -70]], x, y, rot, s);
    L.ink(ctx, gl, 4 * s, { color: C.cream, seed: 9, taper: true, wob: 0.2 });
    return pts;
  }
  // a lower jaw in side cutaway: bone with the ramus rising at x1, teeth anchored from the front, gum band on top.
  // o.x1 ramus front; yb gum line; s tooth scale; k jam 0..1 is derived from the room left for the wisdom tooth.
  const TEETH = [['p', 0], ['p', 1], ['m', 2], ['m', 3]];
  const spongy = (() => { const r = H.rng(31), out = []; for (let i = 0; i < 170; i++) out.push([r.range(-80, 1260), r.range(-200, 700), r.range(4, 13)]); return out; })();
  function jawGeo(o) {
    const s = o.s, x0 = o.x0, gap = 10 * s;
    const xs = []; let x = x0;
    TEETH.forEach(([kind], i) => { const wd = (kind === 'p' ? 92 : 120) * s; if (i) x += wd / 2; xs.push(x); x += wd / 2 + gap; });
    const M2 = xs[3], need = M2 + 123 * s + 66 * s;
    const k = o.jam != null ? o.jam : H.clamp((need - o.x1) / (75 * s));
    return { xs, M2, k, wx: M2 + H.lerp(126, 138, k) * s, wy: o.yb + H.lerp(0, 66, k) * s, wr: -1.25 * k };
  }
  function jaw(ctx, t, o) {
    const s = o.s, yb = o.yb, x1 = o.x1, ybot = yb + (o.depth || 360);
    const g = jawGeo(o);
    // bone: body + ramus
    const bone = L.spline([[-120, yb - 16], [x1 - 30, yb - 16], [x1 + 10, yb - 110], [x1 + 40, yb - 330], [x1 + 70, yb - 760], [W + 260, yb - 760], [W + 260, ybot + 40], [x1 + 120, ybot + 10], [x1 - 200, ybot - 30], [300, ybot + 10], [-120, ybot + 30]], true, 6);
    L.shape(ctx, bone, { fill: C.bone, line: 5, seed: 13, grain: 0.35, breaks: 0.2, shade: [{ pts: L.rect(-200, ybot - 70, W + 600, 300), color: C.boneD, alpha: 0.55 }] });
    ctx.save(); ctx.beginPath(); bone.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.clip();
    ctx.fillStyle = H.rgba(C.boneD, 0.45); spongy.forEach(([x, y, r]) => { ctx.beginPath(); ctx.ellipse(x, yb + y * 0.55, r, r * 0.7, 0.3, 0, TAU); ctx.fill(); });
    // nerve canal: dashed tomato line through the bone, up into the ramus
    L.dashed(ctx, L.spline([[-120, yb + 250], [x1 - 150, yb + 236], [x1 + 90, yb + 120], [x1 + 160, yb - 260]], false, 10), 7, 26, 18, -t * 30, C.tomato);
    ctx.restore();
    // teeth (roots in the bone, crowns above the gum)
    TEETH.forEach(([kind], i) => tooth(ctx, kind, g.xs[i], yb + (o.bob ? Math.sin(t * 2 + i) * 0 : 0), s, 0, { seed: 5 + i }));
    let wpts = null;
    if (!o.noWis) {
      const wig = (o.wiggle || 0) * Math.sin(S2(t) * 18) * 0.03;
      if (o.missing) wpts = tooth(ctx, 'm', g.M2 + 128 * s, yb, s, 0, { ghost: true, alpha: o.missing });
      else wpts = tooth(ctx, 'm', g.wx, g.wy, s, g.wr + wig, { wis: true, seed: 11 });
    }
    // gum band (covers the necks), stops at the ramus
    const gx1 = x1 + 14, gp = [];
    for (let x = -120; x <= gx1; x += 24) gp.push([x, yb - 30 + Math.sin(x * 0.03) * 4]);
    gp.push([gx1 + 10, yb + 6]); for (let x = gx1; x >= -120; x -= 24) gp.push([x, yb + 30 + Math.sin(x * 0.05) * 3]);
    L.shape(ctx, gp, { fill: C.gum, line: 4, seed: 17, grain: 0.3, breaks: 0.3, shade: [{ pts: L.rect(-200, yb + 8, W + 600, 40), color: C.gumD, alpha: 0.7 }] });
    return { g, wpts };
  }

  // ---------- people (mid-century geometric busts; body held, eyes, mouth and hands move) ----------
  function person(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const tt = S2(t + (o.seed || 0) * 0.37), br = Math.sin(tt * 2.2) * 3;
    const shirt = o.shirt || C.teal, skin = o.skin || C.skin;
    // torso + neck
    L.shape(ctx, L.spline([[-170, 0], [-160, -150], [-110, -205], [110, -205], [160, -150], [170, 0]], true, 6), { fill: shirt, line: 4.5, seed: 31 + (o.seed || 0), grain: 0.3, shade: [{ pts: L.rect(40, -260, 200, 280), color: H.rgba(C.ink, 0.15) }] });
    if (o.cave) { L.ink(ctx, [[-110, -200], [-40, -120], [30, -40], [90, 0]], 18, { color: C.brown, seed: 3 }); [[-80, -100], [20, -60], [100, -150], [-130, -40]].forEach(([a, b], i) => L.shape(ctx, L.ellipse(a, b, 16, 11, 12), { fill: C.brown, line: 0, grain: 0, seed: i })); }
    L.shape(ctx, L.rect(-34, -250 - br, 68, 60), { fill: skin, line: 4, seed: 33 });
    // head: an egg with the nose in the outline
    const hy = -360 - br, look = o.look ?? 0;
    const head = L.spline([[0, hy - 130], [78, hy - 112], [112, hy - 30], [104, hy + 40], [70 + (o.swell ? 46 : 0), hy + 92], [0, hy + 118], [-70, hy + 92], [-104, hy + 40], [-112, hy - 30], [-78, hy - 112]], true, 8);
    L.shape(ctx, L.ellipse(-112, hy, 22, 32, 16), { fill: skin, line: 4, seed: 35 }); L.shape(ctx, L.ellipse(112, hy, 22, 32, 16), { fill: skin, line: 4, seed: 36 });
    L.shape(ctx, head, { fill: skin, line: 4.5, seed: 37 + (o.seed || 0), grain: 0.2, shade: [{ pts: L.rect(30, hy - 160, 200, 300), color: C.skinD, alpha: 0.5 }] });
    // hair
    if (o.cave) {
      const hp = []; for (let i = 0; i <= 14; i++) { const a = Math.PI + i / 14 * Math.PI, r = i % 2 ? 128 : 150; hp.push([Math.cos(a) * r * 0.95, hy - 20 + Math.sin(a) * r * 0.9]); }
      hp.push([110, hy - 10], [-110, hy - 10]); L.shape(ctx, hp, { fill: C.hair, line: 4, seed: 39, grain: 0.3 });
      L.ink(ctx, [[-70, hy - 22], [0, hy - 32], [70, hy - 22]], 14, { seed: 4 }); // brow ridge
    } else if (o.hairStyle === 'bob') {
      L.shape(ctx, L.spline([[-120, hy + 20], [-118, hy - 80], [-50, hy - 140], [50, hy - 140], [118, hy - 80], [120, hy + 20], [80, hy - 60], [-60, hy - 70]], true, 6), { fill: o.hair || C.hair, line: 4, seed: 40 });
    } else {
      L.shape(ctx, L.spline([[-108, hy - 30], [-96, hy - 108], [-20, hy - 142], [80, hy - 124], [110, hy - 50], [60, hy - 92], [-40, hy - 96]], true, 6), { fill: o.hair || C.hair, line: 4, seed: 40 });
    }
    // eyes (blink on twos), brows, nose, mouth
    const blink = ((tt + (o.seed || 0) * 0.9) % 3.1) < 0.17;
    [-40, 40].forEach((dx) => { if (blink) L.ink(ctx, [[dx - 14, hy - 8], [dx + 14, hy - 8]], 6, { seed: 6 }); else L.shape(ctx, L.ellipse(dx + look * 6, hy - 8, 10, o.wide ? 17 : 13, 12), { fill: C.ink, line: 0, grain: 0, off: [0, 0] }); });
    if (!o.cave) { const bw = o.wince ? 12 : 0; L.ink(ctx, [[-58, hy - 40 - bw * 0.3], [-24, hy - 46 + bw]], 6, { seed: 7 }); L.ink(ctx, [[24, hy - 46 + bw], [58, hy - 40 - bw * 0.3]], 6, { seed: 8 }); }
    L.ink(ctx, [[4, hy - 2], [24, hy + 30], [4, hy + 36]], 5, { seed: 10 });
    const m = o.mouth || 'smile';
    if (m === 'chew') { const op = Math.abs(Math.sin(tt * 7)) ; L.shape(ctx, L.ellipse(-6, hy + 66, 30, 6 + op * 22, 16), { fill: C.tomatoD, line: 4, seed: 12 }); }
    else if (m === 'ouch') L.ink(ctx, [[-36, hy + 72], [-18, hy + 62], [0, hy + 74], [18, hy + 62], [36, hy + 72]], 6, { seed: 13 });
    else if (m === 'o') L.shape(ctx, L.ellipse(0, hy + 70, 16, 20 + Math.sin(tt * 6) * 3, 16), { fill: C.tomatoD, line: 4, seed: 14 });
    else if (m === 'flat') L.ink(ctx, [[-26, hy + 68], [26, hy + 66]], 6, { seed: 15 });
    else L.ink(ctx, L.ellipse(0, hy + 52, 34, 22, 16, 0.3, Math.PI - 0.3), 6, { seed: 16 });
    if (o.swell) { L.shape(ctx, L.ellipse(92, hy + 54, 36, 22, 16), { fill: H.rgba(C.tomato, 0.45), line: 0, grain: 0, off: [0, 0] }); }
    ctx.restore();
  }
  function glove(ctx, x, y, s, rot, kind = 'open') {
    const pts = kind === 'fist' ? L.spline([[-34, -20], [30, -30], [40, 10], [10, 34], [-30, 26]], true, 6)
      : L.spline([[-30, 20], [-34, -14], [-26, -50], [-12, -18], [-6, -62], [8, -20], [18, -58], [26, -14], [42, -36], [40, 10], [16, 36]], true, 5);
    L.shape(ctx, L.xform(pts, x, y, rot, s), { fill: C.cream, line: 4, seed: 51, grain: 0.15 });
  }
  const arm = (ctx, pts, col) => { L.ink(ctx, pts, 46, { color: C.ink, taper: false, wob: 0.15, seed: 61 }); L.ink(ctx, pts, 36, { color: col, taper: false, wob: 0.1, seed: 62 }); };

  // ---------- scenes ----------
  const S = {};
  // 1. HOOK: finished jaw cutaway at t=0, the mustard wisdom tooth jammed sideways against its neighbour
  S.hook = (ctx, t) => {
    ground(ctx, C.powder); ctx.save(); cam(ctx, t, { a: 0, b: CUT.ouch, z0: 1.0, z1: 1.07, cx: 640, cy: 1000, punch: [w(0, 'small')] });
    L.rays(ctx, 880, 980, 30, 1500, H.rgba(C.powderL, 0.5), { rot: t * 0.05 });
    const J = jaw(ctx, t, { s: 1.9, x0: -60, yb: 980, x1: 800, depth: 760, wiggle: 1 });
    const g = J.g, cx = g.M2 + 80, cy = 980 + 46, thr = 0.85 + 0.15 * Math.sin(S2(t) * 9);
    starburst(ctx, cx, cy, 70 * thr, 1, C.tomato, '', 0, S2(t) * 0.5);
    // pressure lines
    for (let i = 0; i < 3; i++) L.ink(ctx, [[cx - 40 - i * 26, cy - 110 - i * 8], [cx - 70 - i * 26, cy - 150 - i * 12]], 7, { seed: 70 + i, alpha: 0.5 + 0.5 * Math.sin(S2(t) * 8 + i) });
    ctx.restore();
    // hook text: full size and opacity from frame 0, gone by ~1.8 s
    const ho = 1 - ph(t, 1.55, 1.85);
    if (ho > 0.01) { ctx.save(); ctx.globalAlpha = ho; card(ctx, 'NO ROOM LEFT', 540, 380, { px: 104, bg: C.cream, k: 1, rot: -0.03 + Math.sin(S2(t) * 2) * 0.006, plate: C.mustard, seed: 23 }); ctx.restore(); }
  };
  // 2. OUCH: a man holding an ice pack to a swollen cheek
  S.ouch = (ctx, t) => {
    ground(ctx, C.olive, C.oliveD, 1380); ctx.save(); cam(ctx, t, { a: CUT.ouch, b: CUT.arch, z0: 1.04, z1: 1.1, cy: 900, punch: [w(1, 'price')] });
    L.rays(ctx, 540, 760, 28, 1400, H.rgba(C.oliveL, 0.35), { rot: -t * 0.06 });
    person(ctx, 540, 1400, 2.0, t, { shirt: C.plum, swell: true, wince: true, mouth: 'ouch', look: -0.5, seed: 2 });
    // ice pack in a glove on the swollen cheek
    const hx = 540 + 250, hy = 1400 - 2.0 * 300 + Math.sin(S2(t) * 5) * 6;
    arm(ctx, [[540 + 280, 1400 - 300], [hx + 70, hy + 160], [hx + 30, hy + 50]], C.plum);
    L.shape(ctx, L.rrect(hx - 70, hy - 90, 140, 130, 40), { fill: C.powderL, line: 4.5, seed: 81, grain: 0.2, shade: [{ pts: L.rect(hx, hy - 100, 90, 160), color: C.powder }] });
    L.shape(ctx, L.ellipse(hx, hy - 96, 34, 14, 16), { fill: C.powderD, line: 4, seed: 82 });
    glove(ctx, hx + 40, hy + 10, 1.5, -0.6);
    const th = pop(t, w(1, 'price') - 0.15), thr = 1 + 0.08 * Math.sin(S2(t) * 10);
    starburst(ctx, 300, 560, 150 * thr, th, C.tomato, 'OUCH!', 66, 0.1);
    sparkles(ctx, t, 6, 5, [120, 420, 960, 900], C.cream, 22);
    ctx.restore();
  };
  // 3. ARCH: top view of the lower teeth; the four corners light up as the last molars, age 17-25
  const archPt = (th) => [540 + 400 * Math.sin(th), 400 + 640 * (1 - Math.cos(th))];
  function arch(ctx, t, o = {}) {
    const TM = 1.9, N = 16, path = []; for (let i = 0; i <= 60; i++) path.push(archPt(-TM - 0.15 + i / 60 * (2 * TM + 0.3)));
    L.ink(ctx, path, 210, { color: C.gumD, taper: false, wob: 0.06, seed: 90 });
    L.ink(ctx, path, 186, { color: C.gum, taper: false, wob: 0.06, seed: 91 });
    for (let i = 0; i < N; i++) {
      const kidx = Math.abs(i - 7.5), th = -TM + (i + 0.5) * (2 * TM / N), [x, y] = archPt(th);
      const d = [Math.cos(th) * 400, Math.sin(th) * 640], ang = Math.atan2(d[1], d[0]);
      const wisT = kidx === 7.5; if (wisT && o.wisK != null && o.wisK <= 0.01) { L.ink(ctx, L.ellipse(x, y, 52, 52, 24), 4, { closed: true, breaks: 0.5, seed: 93, alpha: 0.6 }); continue; }
      const sz = kidx < 2 ? [26, 40] : kidx < 3 ? [36, 38] : kidx < 5 ? [42, 44] : [56, 54];
      const k = wisT ? (o.wisK ?? 1) : 1;
      ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(k, k);
      L.shape(ctx, L.rrect(-sz[0], -sz[1], sz[0] * 2, sz[1] * 2, Math.min(sz[0], sz[1]) * 0.7), { fill: wisT ? C.wis : C.tooth, line: 4, seed: 100 + i, grain: 0.2, shade: [{ pts: L.rect(0, -60, 80, 120), color: wisT ? C.wisS : C.toothS, alpha: 0.8 }] });
      if (kidx >= 3) { L.ink(ctx, [[-sz[0] * 0.55, 0], [sz[0] * 0.55, 0]], 3.5, { seed: 120 + i, alpha: 0.6 }); if (kidx >= 5) L.ink(ctx, [[0, -sz[1] * 0.55], [0, sz[1] * 0.55]], 3.5, { seed: 140 + i, alpha: 0.6 }); }
      ctx.restore();
    }
  }
  S.arch = (ctx, t) => {
    ground(ctx, C.paper); ctx.save(); cam(ctx, t, { a: CUT.arch, b: CUT.cave, z0: 1.0, z1: 1.08, cy: 980, punch: [w(2, 'last'), w(2, 'seventeen')] });
    L.plane(ctx, L.ellipse(540, 860, 520, 600, 48), C.powderL);
    arch(ctx, t, { wisK: pop(t, w(2, 'last') - 0.15) });
    // medallions on the two back corners
    const mk = pop(t, w(2, 'molars') - 0.1);
    const [lx, ly] = archPt(-1.9 + 0.5 * (3.8 / 16)), [rx, ry] = archPt(1.9 - 0.5 * (3.8 / 16));
    if (mk > 0.01) {
      L.arrow(ctx, [330, 1110], [lx + 40, ly - 10], { u: EO(t, w(2, 'molars') - 0.1, w(2, 'molars') + 0.4), bend: -0.25, fill: C.mustard, bob: (S2(t) * 2) % 1 });
      L.arrow(ctx, [750, 1110], [rx - 40, ry - 10], { u: EO(t, w(2, 'molars') - 0.1, w(2, 'molars') + 0.4), bend: 0.25, fill: C.mustard, bob: (S2(t) * 2 + 0.5) % 1 });
      ctx.save(); ctx.translate(540, 1080); ctx.scale(mk, mk); L.text(ctx, 'wisdom teeth', 0, 0, { font: OS(92), fill: C.ink, plate: C.mustard, align: 'center', base: 'middle' }); ctx.restore();
    }
    card(ctx, 'AGE 17–25', 540, 820, { px: 92, k: pop(t, w(2, 'seventeen') - 0.15), bg: C.cream, plate: C.mustard, star: true, starCol: C.tomato, t, rot: 0.03 });
    label(ctx, 'THE LAST MOLARS', 540, 260, { px: 74, k: pop(t, w(2, 'last') - 0.2), plate: C.powder });
    ctx.restore();
  };
  // 4. CAVE: a hunter-gatherer chewing a tough raw root, a sun racing across the sky ("all day")
  S.cave = (ctx, t) => {
    ground(ctx, '#E9B36A', '#B7834A', 1420); ctx.save(); cam(ctx, t, { a: CUT.cave, b: CUT.roomy, z0: 1.03, z1: 1.08, cy: 900, punch: [w(3, 'chewed'), w(3, 'all')] });
    // sun arc: slow, then whips round on "all day"
    const su = 0.15 + 0.15 * ph(t, CUT.cave, w(3, 'all')) + 0.65 * EI(t, w(3, 'all') - 0.1, w(3, 'day') + 0.5), sa = Math.PI + su * Math.PI;
    const sx = 540 + Math.cos(sa) * 420, sy = 640 + Math.sin(sa) * 380;
    L.rays(ctx, sx, sy, 16, 130, H.rgba(C.mustard, 0.6), { rot: S2(t) * 0.8, r0: 80 });
    L.shape(ctx, L.ellipse(sx, sy, 64, 64, 32), { fill: C.mustard, line: 4.5, seed: 151 });
    L.dashed(ctx, L.ellipse(540, 640, 420, 380, 60, Math.PI, TAU), 5, 18, 16, 0, H.rgba(C.ink, 0.5));
    // grass tufts
    for (let i = 0; i < 7; i++) { const gx = 60 + i * 160; L.ink(ctx, [[gx, 1430], [gx - 10 + Math.sin(S2(t) * 2 + i) * 6, 1380]], 7, { seed: 160 + i, color: C.oliveD }); L.ink(ctx, [[gx + 14, 1430], [gx + 24 + Math.sin(S2(t) * 2 + i) * 6, 1392]], 6, { seed: 170 + i, color: C.oliveD }); }
    person(ctx, 540, 1430, 2.05, t, { cave: true, shirt: C.brownL, skin: '#E2AE82', mouth: 'chew', seed: 3, look: 0.4 });
    // the root held up to the mouth, getting bitten down
    const bites = Math.floor(H.clamp((t - w(3, 'chewed')) / 0.45, 0, 6));
    const rx = 540 + 150, ry = 1430 - 2.05 * 300 + Math.sin(S2(t) * 7) * 8, rl = 260 - bites * 22;
    arm(ctx, [[540 + 300, 1430 - 330], [rx + 120, ry + 150], [rx + 50, ry + 40]], C.brownL);
    ctx.save(); ctx.translate(rx, ry); ctx.rotate(-0.5);
    const root = L.spline([[0, -22], [rl * 0.4, -30], [rl, -16], [rl + 30, 0], [rl, 18], [rl * 0.5, 28], [0, 22], [-10, 0]], true, 6);
    L.shape(ctx, root, { fill: C.brown, line: 4.5, seed: 181, grain: 0.4 });
    for (let i = 0; i < 4; i++) L.ink(ctx, [[30 + i * 50, -14], [50 + i * 50, 4]], 3.5, { seed: 182 + i, color: C.cream, alpha: 0.6 });
    L.ink(ctx, [[rl + 24, -6], [rl + 60, -30], [rl + 90, -26]], 4, { seed: 189, color: C.oliveD }); // rootlet
    ctx.restore();
    glove(ctx, rx + 40, ry + 30, 1.5, -0.4, 'fist');
    // chew counter
    const cc = Math.floor(H.clamp((t - w(3, 'chewed')) * 6, 0, 99) * 37);
    card(ctx, 'CHEWS: ' + cc.toLocaleString('en-US'), 540, 300, { px: 64, k: pop(t, w(3, 'chewed') - 0.15), bg: C.cream, slab: true, plate: C.mustard });
    card(ctx, 'ALL DAY', 800, 520, { px: 70, k: pop(t, w(3, 'all') - 0.12), bg: C.tomato, col: C.cream, rot: 0.08 });
    ctx.restore();
  };
  // 5. ROOMY: the ancient jaw, long, every molar upright, the wisdom tooth in line
  const dimArrow = (ctx, xa, xb, y, k, txt, col = C.olive) => {
    if (k <= 0.01) return; const m = (xa + xb) / 2;
    L.ink(ctx, [[xa, y - 30], [xa, y + 30]], 6, { seed: 191 }); L.ink(ctx, [[xb, y - 30], [xb, y + 30]], 6, { seed: 192 });
    const hl = (xb - xa) / 2 * k;
    L.ink(ctx, [[m - hl, y], [m + hl, y]], 7, { seed: 193, taper: false });
    if (k > 0.9) { L.shape(ctx, [[xa, y], [xa + 34, y - 20], [xa + 34, y + 20]], { fill: C.ink, line: 0, grain: 0 }); L.shape(ctx, [[xb, y], [xb - 34, y - 20], [xb - 34, y + 20]], { fill: C.ink, line: 0, grain: 0 }); }
    if (txt) card(ctx, txt, m, y - 86, { px: 62, k, bg: col, col: C.cream });
  };
  S.roomy = (ctx, t) => {
    ground(ctx, '#E9B36A'); ctx.save(); cam(ctx, t, { a: CUT.roomy, b: CUT.farm, z0: 1.0, z1: 1.05, cy: 980, punch: [w(4, 'long'), w(4, 'space')] });
    L.rays(ctx, 540, 1000, 30, 1500, H.rgba('#F3CD8C', 0.6), { rot: t * 0.04 });
    // the jaw grows long on "long, roomy"
    const x1 = H.lerp(900, 1010, EO(t, w(4, 'long') - 0.2, w(4, 'jaws')));
    jaw(ctx, t, { s: 1.7, x0: -30, yb: 1010, x1, depth: 700, jam: 0 });
    const g = jawGeo({ s: 1.7, x0: -30, yb: 1010, x1, jam: 0 });
    dimArrow(ctx, 50, x1, 660, EO(t, w(4, 'long') - 0.2, w(4, 'long') + 0.4), 'LONG JAW');
    // sparkle over each crown in turn on "every tooth"
    [...g.xs, g.wx].forEach((x, i) => { const k = pop(t, w(4, 'every') - 0.25 + i * 0.12); if (k > 0.01) L.sparkle(ctx, x + 30, 830, 40 * k, { fill: C.cream, rot: S2(t) }); });
    const ck = pop(t, w(4, 'space') - 0.12);
    if (ck > 0.01) { ctx.save(); ctx.translate(g.wx, 790); ctx.scale(ck, ck); L.shape(ctx, L.ellipse(0, 0, 58, 58, 30), { fill: C.olive, line: 4.5, seed: 201 }); L.ink(ctx, [[-26, 2], [-6, 22], [28, -20]], 12, { color: C.cream, seed: 202 }); ctx.restore(); }
    label(ctx, '10,000+ YEARS AGO', 540, 300, { px: 70, plate: C.tomato, k: 1 });
    ctx.restore();
  };
  // 6. FARM: colour-block split: wheat (farming) above, a cooking pot (cooking) below
  S.farm = (ctx, t) => {
    ground(ctx, C.mustard); ctx.save(); cam(ctx, t, { a: CUT.farm, b: CUT.shrink, z0: 1.0, z1: 1.04, cy: 960 });
    L.plane(ctx, L.rect(-300, 960, W + 600, 1400), C.tomato);
    // wheat: stalks sway on twos, pop up on "farming"
    const wk = 0.55 + 0.45 * pop(t, w(5, 'farming') - 0.15);
    for (let i = 0; i < 7; i++) {
      const bx = 120 + i * 140, sw = Math.sin(S2(t) * 2.4 + i) * 16, top = 940 - (330 + (i % 2) * 60) * wk;
      L.ink(ctx, [[bx, 960], [bx + sw * 0.5, (960 + top) / 2], [bx + sw, top]], 8, { color: C.mustardD, seed: 210 + i });
      for (let j = 0; j < 6; j++) { const yy = top + j * 26, xx = bx + sw * (1 - j * 0.08); L.shape(ctx, L.ellipse(xx - 14, yy, 12, 20, 12, 0, TAU, -0.5), { fill: '#F3D37F', line: 3, seed: 230 + i * 7 + j, grain: 0.2 }); L.shape(ctx, L.ellipse(xx + 14, yy, 12, 20, 12, 0, TAU, 0.5), { fill: '#F3D37F', line: 3, seed: 280 + i * 7 + j, grain: 0.2 }); }
    }
    label(ctx, 'FARMING', 540, 260, { px: 110, k: pop(t, w(5, 'farming') - 0.15), plate: C.tomato });
    // pot + bread
    const pk = 0.6 + 0.4 * pop(t, w(5, 'and') - 0.05);
    if (pk > 0.01) {
      ctx.save(); ctx.translate(540, 1290); ctx.scale(pk, pk);
      for (let i = 0; i < 3; i++) { const sx = -90 + i * 90, ph0 = S2(t) * 2 + i; L.ink(ctx, [[sx, -170], [sx + 20 * Math.sin(ph0), -240], [sx - 10 * Math.sin(ph0), -310], [sx + 14 * Math.sin(ph0 + 1), -370]], 9, { color: C.cream, seed: 300 + i, alpha: 0.85 }); }
      L.shape(ctx, L.spline([[-240, -150], [240, -150], [220, 60], [150, 130], [-150, 130], [-220, 60]], true, 6), { fill: C.ink, line: 4.5, seed: 311, grain: 0.3, shade: [{ pts: L.rect(60, -200, 260, 400), color: '#4A3F38' }] });
      L.shape(ctx, L.rrect(-270, -180, 540, 50, 20), { fill: '#4A3F38', line: 4.5, seed: 312 });
      L.shape(ctx, L.ellipse(-300, -110, 50, 22, 16), { fill: '#4A3F38', line: 4, seed: 313 }); L.shape(ctx, L.ellipse(300, -110, 50, 22, 16), { fill: '#4A3F38', line: 4, seed: 314 });
      // a loaf beside it
      L.shape(ctx, L.spline([[-420, 120], [-390, 70], [-290, 60], [-220, 90], [-210, 130], [-420, 134]], true, 6), { fill: C.brownL, line: 4.5, seed: 321 });
      [-370, -320, -270].forEach((x, i) => L.ink(ctx, [[x, 80], [x + 20, 110]], 5, { seed: 322 + i, color: C.cream }));
      ctx.restore();
      label(ctx, 'COOKING', 540, 1040, { px: 100, k: pop(t, w(5, 'cooking') - 0.15), plate: C.mustard, fill: C.cream });
    }
    ctx.restore();
  };
  // 7. SHRINK: soft food (a spoon of mush) and the jaw getting shorter; the wisdom tooth starts to lose its room
  S.shrink = (ctx, t) => {
    ground(ctx, C.powder); ctx.save(); cam(ctx, t, { a: CUT.shrink, b: CUT.squeeze, z0: 1.0, z1: 1.05, cy: 980, punch: [w(6, 'shorter')] });
    L.rays(ctx, 540, 1000, 30, 1500, H.rgba(C.powderL, 0.5), { rot: -t * 0.05 });
    const u = EI(t, w(6, 'jaws') - 0.25, w(6, 'shorter') + 0.35), x1 = H.lerp(1000, 830, u);
    jaw(ctx, t, { s: 1.7, x0: -30, yb: 1060, x1, depth: 700 });
    dimArrow(ctx, 50, x1, 720, 1, u > 0.6 ? 'SHORTER' : 'JAW', u > 0.6 ? C.tomato : C.olive);
    // soft food: a bowl of mush with a spoon dipping in (top)
    const bk = 1, dip = Math.sin(S2(t) * 3) * 16;
    ctx.save(); ctx.translate(300, 340); ctx.scale(0.9 * bk, 0.9 * bk);
    L.shape(ctx, L.ellipse(0, 0, 150, 34, 30), { fill: C.cream, line: 4, seed: 341 });
    L.shape(ctx, L.spline([[-150, 0], [150, 0], [110, 100], [-110, 100]], true, 6), { fill: C.tomato, line: 4.5, seed: 342, shade: [{ pts: L.rect(40, -10, 140, 130), color: C.tomatoD }] });
    L.shape(ctx, L.ellipse(0, -4, 130, 24, 30), { fill: '#F3E3B5', line: 3.5, seed: 343 });
    L.ink(ctx, [[60, -14 + dip], [190, -150 + dip]], 14, { seed: 344, color: C.ink });
    L.shape(ctx, L.ellipse(56, -10 + dip, 28, 16, 16, 0, TAU, -0.6), { fill: '#C9CFCB', line: 4, seed: 345 });
    ctx.restore();
    card(ctx, 'SOFT FOOD', 740, 330, { px: 66, k: pop(t, w(6, 'soft') - 0.15), bg: C.cream, star: true, starCol: C.olive, t });
    ctx.restore();
  };
  // 8. SQUEEZE: close in on the back: the teeth stay big, the wisdom tooth tips over into the bone
  S.squeeze = (ctx, t) => {
    ground(ctx, C.plumL); ctx.save(); cam(ctx, t, { a: CUT.squeeze, b: CUT.q1, z0: 1.0, z1: 1.08, cx: 620, cy: 1000, punch: [w(7, 'teeth'), w(7, 'fast')] });
    L.rays(ctx, 760, 1000, 30, 1500, H.rgba('#C9B4C6', 0.6), { rot: t * 0.05 });
    const jam = H.lerp(0.45, 1, EI(t, w(7, 'shrink') - 0.2, w(7, 'fast') + 0.2));
    const s = 1.85, J = jaw(ctx, t, { s, x0: -90, yb: 1000, x1: 780, depth: 720, jam, wiggle: 0.6 });
    const g = J.g;
    // "same size" bracket over the molar
    const bk = pop(t, w(7, 'teeth') - 0.15);
    if (bk > 0.01) { const xa = g.M2 - 104, xb = g.M2 + 104; dimArrow(ctx, xa, xb, 720, bk, 'SAME SIZE', C.plum); }
    const sb = pop(t, w(7, 'fast') - 0.15), thr = 1 + 0.08 * Math.sin(S2(t) * 10);
    starburst(ctx, g.M2 + 95, 1050, 74 * thr, sb, C.tomato, '', 0, 0.3);
    for (let i = 0; i < 3; i++) if (sb > 0.5) L.ink(ctx, [[g.M2 + 150 + i * 30, 940 - i * 10], [g.M2 + 170 + i * 34, 900 - i * 18]], 7, { seed: 360 + i, alpha: 0.5 + 0.5 * Math.sin(S2(t) * 8 + i) });
    label(ctx, 'NO ROOM', 540, 300, { px: 112, k: pop(t, w(7, 'fast') - 0.1), plate: C.tomato });
    ctx.restore();
  };
  // 9-10. QUARTERS: four people; one in four has a stuck tooth, then one in four is missing one
  const SEATS = [[300, 760], [780, 760], [300, 1300], [780, 1300]];
  const LOOKS = [{ shirt: C.teal, hair: C.hair }, { shirt: C.tomato, hair: '#8A5A3A', hairStyle: 'bob', skin: '#E2AE82' }, { shirt: C.olive, hair: '#2B2420', skin: '#C98E64' }, { shirt: C.plum, hair: '#B07A3A', hairStyle: 'bob' }];
  function miniCallout(ctx, x, y, r, k, kind, t) {
    if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    L.shape(ctx, L.ellipse(0, 0, r, r, 48), { fill: C.powderL, line: 6, seed: 401 });
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r - 4, 0, TAU); ctx.clip();
    L.plane(ctx, L.rect(-r, 10, 2 * r, r), C.bone);
    tooth(ctx, 'm', -r * 0.55, 10, 0.95, 0, { seed: 402 });
    if (kind === 'stuck') tooth(ctx, 'm', r * 0.25, 60, 0.95, -1.25 + Math.sin(S2(t) * 16) * 0.03, { wis: true, seed: 403 });
    else { tooth(ctx, 'm', r * 0.3, 10, 0.95, 0, { ghost: true, alpha: 0.9, ghostCol: C.tomatoD }); L.text(ctx, '?', r * 0.3, -40, { font: AS(70), fill: C.tomato, align: 'center', base: 'middle' }); }
    L.plane(ctx, L.rect(-r, 0, 2 * r, 22), C.gum);
    ctx.restore(); ctx.restore();
  }
  function quarters(ctx, t, a, b, o) {
    ground(ctx, o.bg); ctx.save(); cam(ctx, t, { a, b, z0: 1.0, z1: 1.05, cy: 1000, punch: [o.hitT] });
    SEATS.forEach(([x, y], i) => {
      const hi = i === o.pick, dim = o.hitT && t > o.hitT && !hi;
      ctx.save(); if (dim) ctx.globalAlpha = 0.55;
      L.plane(ctx, L.ellipse(x, y - 250, 220, 220, 40), hi && t > o.hitT ? C.mustard : H.rgba(C.cream, 0.5));
      person(ctx, x, y + 40, 0.92, t, Object.assign({ seed: i + o.seedOff, mouth: hi && t > o.hitT ? 'o' : 'smile', wide: hi && t > o.hitT }, LOOKS[(i + o.lookOff) % 4]));
      ctx.restore();
    });
    const [px, py] = SEATS[o.pick], ck = pop(t, o.hitT - 0.1);
    if (ck > 0.01) { L.ink(ctx, [[px + 70 * (px < 540 ? 1 : -1), py - 290], [px + (px < 540 ? 200 : -200), py - 420]], 6, { seed: 410, upto: ck }); }
    miniCallout(ctx, px + (px < 540 ? 210 : -210), py - 470, 150, ck, o.kind, t);
    card(ctx, o.big, 540, 300, { px: 96, k: pop(t, o.bigT - 0.15), bg: C.cream, plate: C.mustard, star: true, starCol: C.tomato, t, rot: -0.02 });
    if (o.small) card(ctx, o.small, 540, 1592, { px: 52, k: pop(t, o.smallT - 0.15), bg: C.ink, col: C.cream, slab: false });
    ctx.restore();
  }
  S.q1 = (ctx, t) => quarters(ctx, t, CUT.q1, CUT.q2, { bg: C.olive, pick: 3, kind: 'stuck', hitT: w(8, 'stuck'), big: '1 IN 4', bigT: w(8, 'one'), small: 'about 24% have an impacted one', smallT: w(8, 'often'), seedOff: 0, lookOff: 0 });
  S.q2 = (ctx, t) => {
    quarters(ctx, t, CUT.q2, CUT.end, { bg: C.teal, pick: 0, kind: 'missing', hitT: w(9, 'missing'), big: '1 IN 4', bigT: w(9, 'one'), small: 'about 23% are missing at least one', smallT: w(9, 'completely'), seedOff: 5, lookOff: 2 });
    starburst(ctx, 820, 540, 120, pop(t, w(9, 'twist') - 0.12, w(9, 'missing') - 0.1), C.tomato, 'TWIST', 50, S2(t) * 0.3);
  };
  // 11. END: three choices, one medallion each, loops back to the hook's crowded jaw
  S.end = (ctx, t) => {
    ground(ctx, C.paper); ctx.save(); cam(ctx, t, { a: CUT.end, b: DURATION, z0: 1.0, z1: 1.04, cy: 960 });
    L.rays(ctx, 540, 900, 30, 1500, H.rgba(C.paperD, 0.7), { rot: t * 0.05 });
    const rows = [['ALL FOUR', w(10, 'all'), C.olive, 'all'], ['STUCK', w(10, 'stuck'), C.tomato, 'stuck'], ['NONE', w(10, 'none'), C.powderD, 'none']];
    rows.forEach(([s, tw, col, kind], i) => {
      const y = 520 + i * 330, kk = pop(t, tw - 0.15), k = 0.82 + 0.18 * kk, bob = Math.sin(S2(t) * 2.4 + i) * 6;
      ctx.save(); ctx.translate(540, y + bob); ctx.scale(k, k); ctx.globalAlpha = 0.45 + 0.55 * H.clamp(kk);
      L.shape(ctx, L.rrect(-440, -130, 880, 260, 70), { fill: C.cream, line: 5, seed: 500 + i, grain: 0.25 });
      L.shape(ctx, L.ellipse(-300, 0, 108, 108, 40), { fill: col, line: 5, seed: 510 + i });
      if (kind === 'all') { [-1, 1].forEach((sx) => [-1, 1].forEach((sy) => tooth(ctx, 'm', -300 + sx * 44, sy * 48 + 30, 0.4, 0, { wis: true, seed: 520 + sx + sy }))); }
      else if (kind === 'stuck') tooth(ctx, 'm', -290, 30, 0.75, -1.25 + Math.sin(S2(t) * 16) * 0.04, { wis: true, seed: 530 });
      else tooth(ctx, 'm', -300, 40, 0.75, 0, { ghost: true, ghostCol: C.cream, alpha: 1 });
      L.text(ctx, s, 80, 6, { font: AS(96), fill: C.ink, plate: col, align: 'center', base: 'middle', maxW: 480 });
      ctx.restore();
    });
    const qk = pop(t, w(10, 'which') - 0.25);
    if (qk > 0.01) { ctx.save(); ctx.translate(540, 300); ctx.scale(qk, qk); ctx.rotate(Math.sin(S2(t) * 2) * 0.05); L.text(ctx, 'Which are you?', 0, 0, { font: OS(110), fill: C.ink, plate: C.mustard, align: 'center', base: 'middle', maxW: 900 }); ctx.restore(); }
    ctx.restore();
  };

  // ---------- captions: 3-word groups, current word in mustard ----------
  const CAPS = (() => { const out = []; P.forEach((p) => { const ws = p.words, tx = p.text.replace(/[^A-Za-z0-9'\-,$ ]/g, ' ').replace(/,(?!\d)/g, ' ').split(/\s+/).filter(Boolean);
      const n = Math.min(tx.length, ws.length); let i = 0; while (i < n) { const len = Math.min(3, n - i); const grp = []; for (let j = 0; j < len; j++) grp.push([tx[i + j], ws[i + j][1]]); const s = grp[0][1], e = i + len < n ? ws[i + len][1] : p.e; out.push({ s, e, grp }); i += len; } }); return out; })();
  function captions(ctx, t) {
    if (t < 1.7) return;
    const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e + 0.25); if (!c) return;
    const size = 84, y = 1450; ctx.save(); ctx.font = AS(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 26, ws = words.map((s) => ctx.measureText(s).width);
    const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 100) / total);
    const k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, y); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04; const cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04);
      ctx.lineJoin = 'round'; ctx.lineWidth = 18; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.mustard : C.cream; ctx.globalAlpha = on ? 1 : 0.6; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  // ---------- transitions: iris through a circle, colour-block wipe ----------
  const ORDER = [['hook', 0], ['ouch', CUT.ouch, 'iris', [740, 900]], ['arch', CUT.arch, 'wipe', C.mustard], ['cave', CUT.cave, 'iris', [540, 1100]], ['roomy', CUT.roomy, 'wipe', C.olive], ['farm', CUT.farm, 'wipe', C.tomato],
    ['shrink', CUT.shrink, 'iris', [540, 960]], ['squeeze', CUT.squeeze, 'iris', [760, 950]], ['q1', CUT.q1, 'wipe', C.mustard], ['q2', CUT.q2, 'wipe', C.cream], ['end', CUT.end, 'iris', [540, 900]]];
  const TR = 0.4;
  function explainer(ctx, Wd, Hd, t) {
    L.setClock(t);
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] - TR / 2) i++;
    const cur = ORDER[i], next = ORDER[i + 1];
    if (next && t >= next[1] - TR / 2) {
      const u = H.ease.inOut(ph(t, next[1] - TR / 2, next[1] + TR / 2));
      if (next[2] === 'wipe') {
        const xe = (1 - u) * (W + 160) - 80;
        ctx.save(); S[cur[0]](ctx, t); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.rect(xe, 0, W + 200, HH); ctx.clip(); S[next[0]](ctx, Math.max(t, next[1] - 0.05)); ctx.restore();
        L.plane(ctx, L.rect(xe - 80, -20, 80, HH + 40), next[3]); L.ink(ctx, [[xe, -20], [xe, HH + 20]], 5, { seed: 600, taper: false });
      } else {
        const [ix, iy] = next[3];
        if (u < 1) { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
        ctx.save(); ctx.beginPath(); ctx.arc(ix, iy, u * 1500 + 1, 0, TAU); ctx.clip(); S[next[0]](ctx, Math.max(t, next[1] - 0.05)); ctx.restore();
        if (u > 0 && u < 1) L.ink(ctx, L.ellipse(ix, iy, u * 1500 + 1, u * 1500 + 1, 64), 10, { closed: true, seed: 601, breaks: 0.15 });
      }
    } else { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
    captions(ctx, t);
    L.paperFinish(ctx, Wd, Hd, 0.8);
  }

  // ---------- sound: cool-jazz bed comes from music_bed.py; foley on every on-screen action ----------
  function scoreSound(k) {
    const popAt = (t, f = 620, g = 0.5, minor = true) => k.play('pop', t, { f, gain: g, minor });
    const wipe = (t) => k.play('paper', t - 0.15, { gain: 0.5 });
    const iris = (t) => k.play('whoosh', t - 0.2, { dur: 0.4, gain: 0.4, top: 1600 });
    // hook: grinding, jammed tooth
    k.play('buzz', 0.02, { f: 60, dur: 0.5, gain: 0.18, minor: true }); popAt(0.05, 560, 0.5, false);
    k.play('impact', w(0, 'small') - 0.03, { gain: 0.45 }); k.play('thud', w(0, 'teeth') - 0.02, { f: 110, gain: 0.4 });
    iris(CUT.ouch);
    k.play('slap', CUT.ouch + 0.25, { gain: 0.3, minor: true }); k.play('stamp', w(1, 'price') - 0.1, { gain: 0.7 }); k.play('error', w(1, 'price') + 0.1, { f: 'C4', gain: 0.12 });
    wipe(CUT.arch);
    k.play('pop', w(2, 'last') - 0.12, { f: 700, gain: 0.55 }); k.play('ding', w(2, 'last') + 0.1, { f: 'E6', gain: 0.2 });
    k.play('stroke', w(2, 'molars') - 0.1, { gain: 0.4 }); k.play('stamp', w(2, 'seventeen') - 0.12, { gain: 0.7 }); k.play('ding', w(2, 'twentyfive') + 0.2, { f: 'G5', gain: 0.18 });
    iris(CUT.cave);
    for (let i = 0; i < 6; i++) k.play('tock', w(3, 'chewed') + i * 0.45, { gain: 0.35, minor: i > 0 });
    for (let i = 0; i < 10; i++) k.play('count', w(3, 'chewed') + 0.1 + i * 0.25, { gain: 0.15, minor: true });
    k.play('riser', w(3, 'all') - 0.3, { dur: 0.8, gain: 0.18 }); popAt(w(3, 'all') - 0.12, 640, 0.5, false);
    wipe(CUT.roomy);
    k.play('whoosh', w(4, 'long') - 0.2, { dur: 0.6, gain: 0.3, top: 1200 }); k.play('stroke', w(4, 'long') - 0.15, { gain: 0.35 });
    for (let i = 0; i < 5; i++) k.play('sparkle', w(4, 'every') - 0.25 + i * 0.12, { n: 1, gain: 0.15, minor: true });
    k.play('success', w(4, 'space') - 0.1, { gain: 0.25 });
    wipe(CUT.farm);
    popAt(w(5, 'farming') - 0.15, 600, 0.55, false); k.play('swish', w(5, 'farming'), { dur: 0.3, gain: 0.3, minor: true });
    k.play('stamp', w(5, 'cooking') - 0.12, { gain: 0.6 }); k.noise(w(5, 'cooking'), { dur: 1.2, color: 'pink', filter: 'bandpass', f: 1800, gain: 0.05, a: 0.2, minor: true });
    iris(CUT.shrink);
    k.play('slap', w(6, 'soft') - 0.1, { gain: 0.25, minor: true }); popAt(w(6, 'soft') - 0.15, 520, 0.4);
    k.tone(w(6, 'jaws') - 0.2, { f: [[0, 700], [0.9, 260]], type: 'triangle', dur: 0.95, gain: 0.07 }); k.play('stamp', w(6, 'shorter') - 0.05, { gain: 0.65 });
    iris(CUT.squeeze);
    k.play('stroke', w(7, 'teeth') - 0.15, { gain: 0.35 }); k.play('buzz', w(7, 'shrink'), { f: 55, dur: 0.9, gain: 0.15, minor: true });
    k.play('impact', w(7, 'fast') - 0.05, { gain: 0.5 }); k.play('thud', w(7, 'fast'), { f: 90, gain: 0.4 });
    wipe(CUT.q1);
    for (let i = 0; i < 4; i++) popAt(CUT.q1 + 0.1 + i * 0.12, 500 + i * 60, 0.3);
    k.play('stamp', w(8, 'one') - 0.12, { gain: 0.6 }); k.play('error', w(8, 'stuck') - 0.05, { f: 'D4', gain: 0.14 }); popAt(w(8, 'stuck') - 0.1, 680, 0.5, false);
    popAt(w(8, 'often') - 0.15, 560, 0.35);
    wipe(CUT.q2);
    k.play('impact', w(9, 'twist') - 0.1, { gain: 0.45 }); k.play('stamp', w(9, 'one') - 0.12, { gain: 0.6 });
    k.tone(w(9, 'missing') - 0.05, { f: [[0, 900], [0.4, 450]], type: 'sine', dur: 0.45, gain: 0.07 }); popAt(w(9, 'completely') - 0.15, 560, 0.35);
    iris(CUT.end);
    [['all', 620], ['stuck', 700], ['none', 780]].forEach(([wd, f]) => { popAt(w(10, wd) - 0.15, f, 0.55, false); k.play('stamp', w(10, wd) - 0.1, { gain: 0.35, minor: true }); });
    k.play('ding', w(10, 'all', 1) + 0.3, { f: 'G5', gain: 0.2 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W; window.VIDEO_H = HH;
})();
