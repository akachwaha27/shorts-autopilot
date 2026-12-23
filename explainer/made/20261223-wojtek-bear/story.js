// ===== Mid-century Cartoon (wartime field-print palette: desert khaki, olive drab, dusk grey-blue, umber bear, brick accent; off-register print; no neon),
// vertical 1080x1920: "Why did an army make a bear a soldier?" (Wojtek: cub found near Hamadan, Iran, April 1942 by Polish soldiers of Anders' army,
// released from Soviet camps; raised on condensed milk from a vodka bottle; loved beer, ate cigarettes, wrestled the men; British transport rules
// banned mascots and pets, so he was enlisted as a private in the 22nd Artillery Supply Company; at Monte Cassino (May 1944) he is said to have
// carried ~100 lb (45 kg) crates of shells; the company badge became a bear carrying a shell; promoted to corporal; retired to Edinburgh Zoo 1947,
// reacted to Polish (Wikipedia; British Library).)
// Style grammar from Lemo-Opuscar's Mid-century Cartoon STYLE.md; primitives from its MIT toon.js (window.LEMO, bundled before this file).
// Every figure, prop, layout and timing is original. Unattended run: no storyboard step.
(function () {
  const L = window.LEMO, W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['80px "Alfa Slab One"', '600 40px "Jost"', '700 40px "Oleo Script"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":3.25,"text":"This World War Two soldier was a bear. Why?","words":[["this",0.25],["world",0.61],["war",1.07],["two",1.34],["soldier",1.61],["was",2.25],["a",2.52],["bear",2.61],["why",2.98]]},{"s":3.71,"e":6.38,"text":"It's 1942, in Iran.","words":[["its",3.71],["1942",4.33],["in",5.15],["iran",5.56]]},{"s":6.62,"e":9.1,"text":"Polish soldiers, freed from Soviet camps,","words":[["polish",6.62],["soldiers",7.05],["freed",7.64],["from",8.0],["soviet",8.29],["camps",8.73]]},{"s":9.39,"e":11.55,"text":"meet a boy carrying a tiny bear cub.","words":[["meet",9.39],["a",9.69],["boy",9.77],["carrying",10.0],["a",10.62],["tiny",10.7],["bear",11.01],["cub",11.32]]},{"s":11.75,"e":14.05,"text":"Its mother was gone. So they bought him.","words":[["its",11.75],["mother",11.97],["was",12.42],["gone",12.64],["so",12.94],["they",13.09],["bought",13.38],["him",13.83]]},{"s":14.7,"e":17.54,"text":"He drank condensed milk from a vodka bottle.","words":[["he",14.7],["drank",14.85],["condensed",15.25],["milk",15.96],["from",16.27],["a",16.59],["vodka",16.67],["bottle",17.06]]},{"s":18.53,"e":19.91,"text":"He grew. A lot.","words":[["he",18.53],["grew",18.8],["a",19.36],["lot",19.49]]},{"s":20.16,"e":23.12,"text":"He wrestled the men, loved beer, and even ate cigarettes.","words":[["he",20.16],["wrestled",20.29],["the",20.81],["men",21.01],["loved",21.21],["beer",21.54],["and",21.8],["even",22.0],["ate",22.26],["cigarettes",22.46]]},{"s":23.27,"e":24.79,"text":"Then came a problem.","words":[["then",23.27],["came",23.65],["a",24.03],["problem",24.13]]},{"s":25.05,"e":27.55,"text":"To reach Italy, they needed British ships.","words":[["to",25.05],["reach",25.2],["italy",25.57],["they",25.93],["needed",26.23],["british",26.67],["ships",27.18]]},{"s":27.64,"e":29.14,"text":"And those banned pets.","words":[["and",27.64],["those",27.89],["banned",28.3],["pets",28.81]]},{"s":29.93,"e":31.54,"text":"So they made him a soldier.","words":[["so",29.93],["they",30.08],["made",30.39],["him",30.7],["a",30.92],["soldier",31.0]]},{"s":32.14,"e":35.04,"text":"Private Wojtek, with his own service number.","words":[["private",32.14],["wojtek",32.7],["with",33.19],["his",33.51],["own",33.75],["service",33.99],["number",34.55]]},{"s":35.62,"e":39.05,"text":"In 1944, at the battle of Monte Cassino,","words":[["in",35.62],["1944",35.84],["at",36.28],["the",36.51],["battle",36.84],["of",37.5],["monte",37.72],["cassino",38.28]]},{"s":39.28,"e":42.74,"text":"the story goes, he carried crates of artillery shells.","words":[["the",39.28],["story",39.52],["goes",39.91],["he",40.22],["carried",40.38],["crates",40.93],["of",41.41],["artillery",41.56],["shells",42.27]]},{"s":43.53,"e":45.59,"text":"Each one about a hundred pounds.","words":[["each",43.53],["one",43.85],["about",44.09],["a",44.48],["hundred",44.56],["pounds",45.12]]},{"s":45.98,"e":48.54,"text":"Their badge became a bear carrying a shell.","words":[["their",45.98],["badge",46.34],["became",46.71],["a",47.15],["bear",47.22],["carrying",47.51],["a",48.1],["shell",48.17]]},{"s":49.1,"e":50.53,"text":"He even made corporal.","words":[["he",49.1],["even",49.26],["made",49.58],["corporal",49.89]]},{"s":50.8,"e":53.6,"text":"After the war, he retired to a Scottish zoo,","words":[["after",50.8],["the",51.21],["war",51.46],["he",51.7],["retired",51.87],["to",52.44],["a",52.61],["scottish",52.69],["zoo",53.35]]},{"s":53.95,"e":56.43,"text":"where he perked up whenever someone spoke Polish.","words":[["where",53.95],["he",54.25],["perked",54.37],["up",54.74],["whenever",54.86],["someone",55.34],["spoke",55.77],["polish",56.07]]},{"s":56.52,"e":59.56,"text":"So was Wojtek a mascot, or a real soldier?","words":[["so",56.52],["was",56.71],["wojtek",57.0],["a",57.57],["mascot",57.66],["or",58.23],["a",58.42],["real",58.52],["soldier",58.9]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = 59.9;
  const CUT = { map: P[1].s - 0.15, road: P[2].s - 0.12, boy: P[3].s - 0.1, gone: P[4].s - 0.1, milk: P[5].s - 0.15, grew: P[6].s - 0.15, habits: P[7].s - 0.1,
    problem: P[8].s - 0.08, ships: P[9].s - 0.1, banned: P[10].s - 0.06, soldier: P[11].s - 0.15, priv: P[12].s - 0.12, cassino: P[13].s - 0.15, crates: P[14].s - 0.1,
    lbs: P[15].s - 0.15, badge: P[16].s - 0.12, corp: P[17].s - 0.1, zoo: P[18].s - 0.1, polish: P[19].s - 0.1, end: P[20].s - 0.05 };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a)), EO = (t, a, b) => H.ease.out(ph(t, a, b)), EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, end) => L.back(ph(t, a, a + 0.26), 2.2) * (end == null ? 1 : 1 - ph(t, end, end + 0.2));
  const pk = (t, a) => 0.55 + 0.45 * L.back(ph(t, a, a + 0.26), 2.2); // dimmed-from-the-cut pop (never pops from nothing)
  const S2 = (t) => L.twos(t);
  const C = { paper: '#EFE4CC', ink: '#2A2421', cream: '#F7EEDB', creamD: '#D9CBAE', khaki: '#C9B27E', khakiD: '#A48D5C', sand: '#E3D2A6',
    olive: '#6F7550', oliveD: '#525838', oliveL: '#A3A67C', dusk: '#7D8FA3', duskD: '#56677C', duskL: '#B5C1CC', slate: '#46505E',
    bear: '#8A5A3B', bearD: '#6A4129', bearL: '#C59A72', muzzle: '#DDBB92', brick: '#B5523E', brickL: '#D98C77', mustard: '#D9A845', mustardL: '#EFD392',
    skin: '#E0A67C', skinD: '#C4875E', skin2: '#A86E4B', skin2D: '#87553A', hair: '#2F2626', steel: '#7E8590', steelD: '#5E646E', wood: '#B78850', woodD: '#8E6436',
    sea: '#6F8C98', seaD: '#4F6B78', green: '#7F9468', greenD: '#5F7350', greenL: '#AFBF94' };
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
  function dust(ctx, t, n, x0, x1, y0, y1, seed, col) { const r = H.rng(seed); ctx.fillStyle = col || H.rgba(C.cream, 0.4); for (let i = 0; i < n; i++) { const x = r.range(x0, x1), sp = r.range(10, 40), y = y0 + ((r.range(0, y1 - y0) - t * sp) % (y1 - y0) + (y1 - y0)) % (y1 - y0); ctx.beginPath(); ctx.arc(x + Math.sin(t * 0.8 + i) * 16, y, r.range(3, 7), 0, TAU); ctx.fill(); } }

  // ---------- WOJTEK: front view, origin between the feet. o: pose ('down'|'salute'|'carry'|'up'|'drink'|'hug'|'sit'), hk head scale, cap, stripes,
  // eyes ('open'|'wide'|'sad'|'happy'), look, mouth ('smile'|'o'|'chew'|'flat'), carry(ctx) drawn between body and paws, sil (badge silhouette)
  function bear(ctx, x, y, s, t, o = {}) {
    const tt = S2(t), br = Math.sin(t * 2.4 + (o.ph || 0)) * 0.012, sil = o.sil, F = (c) => (sil ? (o.silCol || C.ink) : c), hk = o.hk || 1, pose = o.pose || 'down';
    ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(s * (1 + br * 0.4), s * (1 - br));
    if (!sil) L.shape(ctx, L.ellipse(0, 6, 230, 34, 30), { fill: 'rgba(40,30,20,0.25)', line: 0, grain: 0, off: [0, 0] });
    const sitting = pose === 'sit';
    if (sitting) { [-1, 1].forEach((m) => { L.shape(ctx, L.ellipse(m * 140, -70, 95, 70, 24), { fill: F(C.bear), line: 5, seed: 600 + m }); if (!sil) L.shape(ctx, L.ellipse(m * 170, -50, 46, 40, 18), { fill: C.bearL, line: 4, seed: 602 + m }); }); }
    else [-1, 1].forEach((m) => { L.shape(ctx, L.rrect(m * 75 - 50, -220, 100, 220, 40), { fill: F(C.bear), line: 5, seed: 604 + m, shade: sil ? null : [{ pts: L.rect(m * 75 + 10, -230, 60, 240), color: C.bearD, alpha: 0.6 }] }); L.shape(ctx, L.ellipse(m * 86, -8, 74, 30, 20), { fill: F(C.bearD), line: 5, seed: 606 + m }); });
    const by = sitting ? -260 : -420, ry = sitting ? 230 : 255;
    L.shape(ctx, L.ellipse(0, by, 205, ry, 40), { fill: F(C.bear), line: 6, seed: 610, grain: 0.3, breaks: 0.1, shade: sil ? null : [{ pts: L.spline([[90, by - 300], [260, by - 300], [260, by + 300], [70, by + 300], [150, by]], true, 6), color: C.bearD, alpha: 0.55 }] });
    if (!sil) L.shape(ctx, L.ellipse(0, by + 30, 122, ry * 0.62, 30), { fill: C.bearL, line: 4, seed: 611, grain: 0.3 });
    if (o.carry && pose === 'carry') o.carry(ctx);
    // head
    const hy = by - ry - 120, tilt = (o.tilt || 0) + Math.sin(t * 1.3 + (o.ph || 0)) * 0.025;
    ctx.save(); ctx.translate(0, hy); ctx.rotate(tilt); ctx.scale(hk, hk);
    const perk = o.perk || 0;
    [-1, 1].forEach((m) => { ctx.save(); ctx.translate(m * 118, -110 - perk * 22); ctx.rotate(m * (0.15 - perk * 0.25) + Math.sin(tt * 3 + m) * 0.04); L.shape(ctx, L.ellipse(0, 0, 56, 54, 22), { fill: F(C.bear), line: 5, seed: 620 + m }); if (!sil) L.shape(ctx, L.ellipse(0, 4, 30, 28, 16), { fill: C.bearL, line: 3.5, seed: 622 + m }); ctx.restore(); });
    L.shape(ctx, L.spline([[0, -150], [120, -128], [172, -30], [160, 70], [96, 136], [0, 152], [-96, 136], [-160, 70], [-172, -30], [-120, -128]], true, 8), { fill: F(C.bear), line: 6, seed: 624, grain: 0.3, shade: sil ? null : [{ pts: L.spline([[80, -170], [200, -170], [200, 170], [70, 170], [130, 0]], true, 6), color: C.bearD, alpha: 0.5 }] });
    if (!sil) {
      L.shape(ctx, L.ellipse(0, 60, 86, 64, 26), { fill: C.muzzle, line: 5, seed: 625, grain: 0.25 });
      L.shape(ctx, L.spline([[-34, 22], [34, 22], [22, 46], [0, 54], [-22, 46]], true, 6), { fill: C.ink, line: 0, seed: 626 }); ctx.fillStyle = H.rgba(C.cream, 0.6); ctx.beginPath(); ctx.ellipse(-10, 30, 9, 5, 0, 0, TAU); ctx.fill();
      const m = o.mouth || 'smile', my = 84;
      if (m === 'o') L.shape(ctx, L.ellipse(0, my + 12, 24, 22 + Math.sin(tt * 8) * 3, 16), { fill: C.brick, line: 5, seed: 627 });
      else if (m === 'chew') { const c = Math.abs(Math.sin(tt * 9)); L.shape(ctx, L.ellipse(0, my + 10, 30, 6 + c * 12, 16), { fill: C.brick, line: 5, seed: 628 }); }
      else if (m === 'flat') L.ink(ctx, [[-26, my + 8], [26, my + 6]], 6, { seed: 629 });
      else { L.ink(ctx, [[0, 54], [0, my]], 5, { seed: 630 }); L.ink(ctx, L.spline([[-44, my - 6], [-20, my + 12], [0, my], [20, my + 12], [44, my - 6]], false, 6), 5.5, { seed: 631 }); }
      const e = o.eyes || 'open', lk = (o.look || 0) * 9, ly = (o.lookY || 0) * 8, bl = blinkAt(t, o.bo ?? 0.9);
      [-1, 1].forEach((mm) => { const ex = mm * 66, ey = -28;
        if (bl || e === 'happy') L.ink(ctx, L.spline([[ex - 22, ey + 4], [ex, ey - 10], [ex + 22, ey + 4]], false, 5), 7, { seed: 632 });
        else { const R = e === 'wide' ? 27 : 22; L.shape(ctx, L.ellipse(ex, ey, R, R * 1.12, 20), { fill: C.cream, line: 4.5, seed: 633 + mm, grain: 0 }); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(ex + lk, ey + ly + 2, e === 'wide' ? 10 : 13, 0, TAU); ctx.fill(); ctx.fillStyle = C.cream; ctx.beginPath(); ctx.arc(ex + lk - 4, ey + ly - 3, 4, 0, TAU); ctx.fill(); }
        if (e === 'sad') L.ink(ctx, [[ex - mm * 30, ey - 58], [ex + mm * 24, ey - 38]], 7, { seed: 635 + mm, color: C.bearD });
        else if (e === 'wide' || perk > 0.3) L.ink(ctx, L.spline([[ex - 24, ey - 44 - perk * 10], [ex, ey - 54 - perk * 12], [ex + 24, ey - 44 - perk * 10]], false, 5), 6, { seed: 637 + mm, color: C.bearD }); });
    }
    if (o.cap) { const cc = o.cap === true ? C.olive : o.cap; L.shape(ctx, L.spline([[-128, -112], [-110, -168], [-20, -196], [96, -186], [140, -142], [134, -106]], true, 7), { fill: cc, line: 5.5, seed: 640, shade: [{ pts: L.rect(-140, -126, 290, 30), color: C.oliveD, alpha: 0.7 }] }); L.shape(ctx, L.ellipse(70, -150, 18, 18, 14), { fill: C.mustard, line: 4, seed: 641 }); }
    ctx.restore();
    // arms: shoulder -> paw, by pose
    const sy = by - ry * 0.55, sh = [[-175, sy], [175, sy]];
    const paws = { down: [[-250, by + 60], [250, by + 60]], salute: [[-250, by + 60], [92 * hk, hy - 70 * hk]], carry: [[-150, by - 150], [150, by - 150]], up: [[-290, hy - 120], [290, hy - 120]],
      drink: [[-250, by + 60], [175, hy - 80]], hug: [[-120, by + 20], [120, by + 20]], sit: [[-200, by + 120], [200, by + 120]] }[pose] || [[-250, by + 60], [250, by + 60]];
    const wob = Math.sin(tt * 5) * 8;
    [0, 1].forEach((i) => { const m = i ? 1 : -1, a = sh[i], b = [paws[i][0] + (o.wave && i ? wob * 2 : 0), paws[i][1] + (pose === 'up' ? wob : 0)];
      const mid = [(a[0] + b[0]) / 2 + m * 60, (a[1] + b[1]) / 2 + 20];
      tube(ctx, L.spline([a, mid, b], false, 8), 92, F(C.bear), 5);
      L.shape(ctx, L.ellipse(b[0], b[1], 50, 46, 20), { fill: F(C.bear), line: 5, seed: 650 + i });
      if (!sil) for (let k = -1; k <= 1; k++) L.shape(ctx, L.ellipse(b[0] + k * 22, b[1] - 30, 9, 8, 10), { fill: C.bearD, line: 0, seed: 652 + k });
      if (o.stripes && i === 0) { const k = o.stripes; for (let j = 0; j < 2; j++) L.ink(ctx, [[mid[0] - 40, mid[1] - 22 + j * 28], [mid[0], mid[1] - 2 + j * 28], [mid[0] + 40, mid[1] - 22 + j * 28]].map((p) => [mid[0] + (p[0] - mid[0]) * k, mid[1] + (p[1] - mid[1]) * k]), 12, { seed: 655 + j, color: C.mustardL, taper: false }); }
    });
    if (o.hold) o.hold(ctx, paws, hy);
    ctx.restore();
  }

  // ---------- a soldier/person bust (egg head), from the swordfish Short's kit, re-dressed ----------
  function face(ctx, x, y, s, t, o = {}) {
    const tt = S2(t), A = o.alt, skin = A ? C.skin2 : C.skin, skD = A ? C.skin2D : C.skinD;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
    L.shape(ctx, L.spline([[-230, 260], [-212, 80], [-120, 10], [120, 10], [212, 80], [230, 260]], true, 7), { fill: o.shirt || C.olive, line: 5.5, seed: 401, shade: [{ pts: L.rect(80, 0, 200, 300), color: C.oliveD, alpha: 0.5 }] });
    if (o.collar !== false) { L.ink(ctx, [[-60, 20], [0, 90], [60, 20]], 5, { seed: 421 }); }
    L.shape(ctx, L.rect(-42, -70, 84, 90), { fill: skD, line: 4.5, seed: 402 });
    const hy = -220;
    L.shape(ctx, L.spline([[-140, hy + 30], [-156, hy - 90], [-96, hy - 206], [50, hy - 222], [150, hy - 130], [158, hy + 60], [120, hy + 150], [-124, hy + 150]], true, 7), { fill: o.hairC || C.hair, line: 5, seed: 403 });
    [-1, 1].forEach((m) => L.shape(ctx, L.ellipse(m * 126, hy + 14, 24, 36, 18), { fill: skin, line: 5, seed: 404 + m }));
    L.shape(ctx, L.spline([[0, hy - 158], [96, hy - 130], [126, hy - 20], [114, hy + 76], [56, hy + 150], [-56, hy + 150], [-114, hy + 76], [-126, hy - 20], [-96, hy - 130]], true, 8), { fill: skin, line: 6, seed: 406, grain: 0.22, shade: [{ pts: L.spline([[50, hy - 170], [180, hy - 170], [180, hy + 170], [40, hy + 170], [80, hy]], true, 6), color: skD, alpha: 0.55 }] });
    if (!o.cap) L.shape(ctx, L.spline([[-134, hy - 18], [-122, hy - 142], [-20, hy - 190], [112, hy - 150], [134, hy - 30], [84, hy - 86], [-30, hy - 108], [-104, hy - 70]], true, 7), { fill: o.hairC || C.hair, line: 5, seed: 407 });
    const bl = blinkAt(t, o.bo ?? 0.8, 2.9), e = o.eyes || 'open', lk = (o.look || 0) * 12, ly = (o.lookY || 0) * 10;
    [-1, 1].forEach((m) => { const ex = m * 52, ey = hy - 12;
      if (e === 'calm' || bl) L.ink(ctx, [[ex - 28, ey], [ex, ey + 12], [ex + 28, ey]], 8, { seed: 408 });
      else { const R = e === 'wide' ? 36 : 28; L.shape(ctx, L.ellipse(ex, ey, R, R * 1.15, 24), { fill: C.cream, line: 5, seed: 409 + m, grain: 0 }); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(ex + lk, ey + ly, e === 'wide' ? 11 : 14, 0, TAU); ctx.fill(); }
      const up = (o.brows || 0) * 22; L.ink(ctx, [[ex - 34, ey - 56 - up], [ex + 34, ey - 56 - up - m * (o.brows ? 5 : 0)]], 11, { seed: 411 + m, color: o.hairC || C.hair }); });
    L.ink(ctx, [[4, hy + 4], [26, hy + 42], [0, hy + 48]], 6, { seed: 413 });
    const m = o.mouth || 'smile', my = hy + 92;
    if (m === 'o') L.shape(ctx, L.ellipse(0, my + 6, 30, 38 + Math.sin(tt * 8) * 4, 20), { fill: C.brick, line: 6, seed: 414 });
    else if (m === 'flat') L.ink(ctx, [[-34, my], [34, my - 4]], 8, { seed: 415 });
    else L.shape(ctx, L.spline([[-56, my - 14], [0, my - 4], [56, my - 14], [34, my + 24], [0, my + 34], [-34, my + 24]], true, 6), { fill: C.brick, line: 6, seed: 417 });
    if (o.cap) { const cc = o.cap === true ? C.olive : o.cap; L.shape(ctx, L.spline([[-150, hy - 70], [-128, hy - 170], [-20, hy - 222], [110, hy - 196], [158, hy - 120], [150, hy - 70]], true, 6), { fill: cc, line: 6, seed: 418, shade: [{ pts: L.rect(-170, hy - 100, 340, 34), color: C.oliveD, alpha: 0.7 }] }); L.shape(ctx, L.ellipse(80, hy - 150, 16, 16, 14), { fill: C.mustard, line: 4, seed: 419 }); }
    ctx.restore();
  }
  // full-body person, origin at the feet
  function person(ctx, x, y, s, t, o = {}) {
    const tt = S2(t), br = Math.sin(t * 2.2 + (o.ph || 0)) * 0.01; ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s * (1 - br));
    L.shape(ctx, L.ellipse(0, 6, 120, 20, 20), { fill: 'rgba(40,30,20,0.22)', line: 0, grain: 0, off: [0, 0] });
    [-1, 1].forEach((m) => { L.shape(ctx, L.rrect(m * 34 - 26, -300, 52, 300, 18), { fill: o.pants || C.oliveD, line: 5, seed: 670 + m }); L.shape(ctx, L.ellipse(m * 40, -6, 44, 20, 16), { fill: C.ink, line: 0, seed: 672 + m }); });
    L.shape(ctx, L.rrect(-92, -600, 184, 330, 50), { fill: o.coat || C.olive, line: 5.5, seed: 674, shade: [{ pts: L.rect(30, -620, 100, 360), color: C.oliveD, alpha: 0.45 }] });
    L.plane(ctx, L.rect(-92, -340, 184, 26), o.belt || C.woodD);
    const ar = o.arms || [[-150, -330], [150, -330]], wob = Math.sin(tt * 5) * 10;
    ar.forEach((h, i) => { const m = i ? 1 : -1, a = [m * 82, -570], b = [h[0] + (o.wave && i ? wob : 0), h[1]]; tube(ctx, L.spline([a, [(a[0] + b[0]) / 2 + m * 24, (a[1] + b[1]) / 2], b], false, 6), 46, o.coat || C.olive, 4.5); L.shape(ctx, L.ellipse(b[0], b[1], 24, 24, 14), { fill: o.alt ? C.skin2 : C.skin, line: 4.5, seed: 676 + i }); });
    const hy = -700, skin = o.alt ? C.skin2 : C.skin; L.shape(ctx, L.rect(-20, -630, 40, 40), { fill: o.alt ? C.skin2D : C.skinD, line: 4, seed: 678 });
    L.shape(ctx, L.ellipse(0, hy, 72, 86, 26), { fill: skin, line: 5.5, seed: 679, shade: [{ pts: L.rect(30, hy - 100, 60, 200), color: o.alt ? C.skin2D : C.skinD, alpha: 0.5 }] });
    if (o.hat) L.shape(ctx, L.spline([[-84, hy - 30], [-70, hy - 100], [0, hy - 118], [74, hy - 100], [86, hy - 30]], true, 6), { fill: o.hat === true ? C.olive : o.hat, line: 5, seed: 680 });
    else L.shape(ctx, L.spline([[-76, hy - 10], [-70, hy - 74], [0, hy - 98], [70, hy - 74], [76, hy - 10], [40, hy - 52], [-40, hy - 52]], true, 6), { fill: o.hairC || C.hair, line: 5, seed: 681 });
    const bl = blinkAt(t, o.bo ?? 1.3, 2.7); [-1, 1].forEach((m) => { if (bl) L.ink(ctx, [[m * 28 - 12, hy - 6], [m * 28 + 12, hy - 6]], 5, { seed: 682 }); else { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(m * 28 + (o.look || 0) * 6, hy - 6, 8, 0, TAU); ctx.fill(); } });
    if (o.mouth === 'o') L.shape(ctx, L.ellipse(0, hy + 42, 14, 18, 12), { fill: C.brick, line: 4, seed: 683 }); else L.ink(ctx, L.spline([[-22, hy + 36], [0, hy + 48], [22, hy + 36]], false, 5), 5, { seed: 684 });
    ctx.restore();
  }
  // props
  function crate(ctx, x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    L.shape(ctx, L.rrect(-150, -95, 300, 190, 10), { fill: C.wood, line: 6, seed: 700, grain: 0.35, shade: [{ pts: L.rect(80, -100, 80, 200), color: C.woodD, alpha: 0.6 }] });
    for (let i = 0; i < 3; i++) L.ink(ctx, [[-150, -95 + 63 * (i + 1) - 4], [150, -95 + 63 * (i + 1) - 4]], 4, { seed: 701 + i, color: C.woodD, breaks: 0.3 });
    L.ink(ctx, [[-150, -95], [150, 95]], 5, { seed: 705, color: C.woodD }); L.text(ctx, o.label || 'SHELLS', 0, 4, { font: AS(46), fill: C.ink, plate: C.sand, align: 'center', base: 'middle', maxW: 250 }); ctx.restore(); }
  function shell(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s); L.shape(ctx, L.spline([[-28, 90], [-28, -30], [-18, -80], [0, -110], [18, -80], [28, -30], [28, 90]], true, 6), { fill: C.mustard, line: 5, seed: 710, shade: [{ pts: L.rect(8, -120, 30, 220), color: C.khakiD, alpha: 0.6 }] }); L.plane(ctx, L.rect(-28, 50, 56, 40), C.brick); ctx.restore(); }
  function truck(ctx, x, y, s, t, o = {}) { const tt = S2(t), bob = Math.sin(tt * 14) * 3; ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
    L.shape(ctx, L.ellipse(0, 10, 420, 30, 30), { fill: 'rgba(40,30,20,0.25)', line: 0, grain: 0, off: [0, 0] });
    ctx.translate(0, bob); if (o.back) o.back(ctx);
    L.shape(ctx, L.spline([[-380, -260], [-370, -330], [-120, -340], [130, -330], [130, -150], [-380, -150]], true, 4), { fill: C.khaki, line: 6, seed: 720, shade: [{ pts: L.rect(-380, -200, 520, 60), color: C.khakiD, alpha: 0.6 }] });
    L.shape(ctx, L.rrect(-400, -160, 560, 110, 10), { fill: C.olive, line: 6, seed: 721, shade: [{ pts: L.rect(-400, -90, 560, 50), color: C.oliveD, alpha: 0.6 }] });
    L.shape(ctx, L.spline([[160, -50], [160, -250], [300, -250], [370, -150], [380, -50]], true, 4), { fill: C.olive, line: 6, seed: 722 }); L.shape(ctx, L.spline([[185, -220], [290, -220], [345, -150], [185, -150]], true, 4), { fill: C.duskL, line: 5, seed: 723 });
    if (o.flag) { L.plane(ctx, L.rect(-330, -140, 90, 30), C.cream); L.plane(ctx, L.rect(-330, -110, 90, 30), C.brick); L.ink(ctx, L.rect(-330, -140, 90, 60), 4, { closed: true, seed: 724 }); }
    [-250, 260].forEach((wx, i) => { L.shape(ctx, L.ellipse(wx, -40, 70, 70, 24), { fill: C.ink, line: 0, seed: 725 + i }); L.shape(ctx, L.ellipse(wx, -40, 30, 30, 16), { fill: C.steel, line: 4, seed: 727 + i }); const a = -tt * 9; L.ink(ctx, [[wx + Math.cos(a) * 26, -40 + Math.sin(a) * 26], [wx - Math.cos(a) * 26, -40 - Math.sin(a) * 26]], 5, { seed: 729 }); });
    ctx.restore(); }
  function hills(ctx, t, y, col, colD, seed, amp = 60) { L.plane(ctx, L.spline([[-400, y + 40], [0, y - amp], [300, y], [620, y - amp * 1.4], [900, y - 10], [1500, y - amp], [1500, 2400], [-400, 2400]], true, 8), col); L.ink(ctx, L.spline([[-400, y + 40], [0, y - amp], [300, y], [620, y - amp * 1.4], [900, y - 10], [1500, y - amp]], false, 8), 5, { seed, breaks: 0.4, color: colD }); }
  function bottle(ctx, x, y, s, rot, label, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); L.shape(ctx, L.spline([[-40, 120], [-40, -20], [-18, -60], [-16, -120], [16, -120], [18, -60], [40, -20], [40, 120]], true, 6), { fill: col || C.duskL, line: 5, seed: 740, shade: [{ pts: L.rect(14, -130, 40, 260), color: C.dusk, alpha: 0.5 }] }); if (label) { L.plane(ctx, L.rrect(-40, 10, 80, 64, 6), C.cream); L.text(ctx, label, 0, 44, { font: AS(22), fill: C.ink, align: 'center', base: 'middle', maxW: 74 }); } ctx.restore(); }
  function ship(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y + Math.sin(t * 1.1) * 6); ctx.rotate(Math.sin(t * 0.8) * 0.01); ctx.scale(s, s);
    L.shape(ctx, L.spline([[-560, -40], [560, -60], [500, 160], [-500, 160]], true, 4), { fill: C.slate, line: 7, seed: 750, shade: [{ pts: L.rect(-600, 80, 1200, 100), color: C.ink, alpha: 0.35 }] });
    L.plane(ctx, L.rect(-540, 100, 1080, 18), C.brick);
    L.shape(ctx, L.rrect(-260, -230, 460, 190, 10), { fill: C.steel, line: 6, seed: 751 }); L.shape(ctx, L.rrect(-160, -330, 240, 110, 8), { fill: C.steel, line: 6, seed: 752 });
    L.shape(ctx, L.spline([[120, -230], [140, -420], [240, -420], [230, -230]], true, 4), { fill: C.khaki, line: 6, seed: 753 }); L.plane(ctx, L.rect(136, -400, 100, 36), C.ink);
    for (let i = 0; i < 9; i++) L.shape(ctx, L.ellipse(-440 + i * 110, 20, 18, 18, 14), { fill: C.duskL, line: 4, seed: 754 + i });
    for (let i = 0; i < 6; i++) L.ink(ctx, [[-220 + i * 70, -180], [-220 + i * 70, -150]], 4, { seed: 765 + i });
    const r = H.rng(77); for (let i = 0; i < 5; i++) { const sp = (t * 0.4 + r()) % 1; ctx.fillStyle = H.rgba(C.creamD, 0.6 * (1 - sp)); ctx.beginPath(); ctx.arc(190 + sp * 160 + Math.sin(i) * 20, -440 - sp * 300, 30 + sp * 50, 0, TAU); ctx.fill(); }
    ctx.restore(); }
  function sea(ctx, t, y, col) { L.plane(ctx, L.rect(-400, y, W + 800, HH), col || C.sea); for (let i = 0; i < 8; i++) L.ink(ctx, L.spline([[-100, y + 40 + i * 70], [300, y + 30 + i * 70 + Math.sin(S2(t) + i) * 8], [700, y + 40 + i * 70], [1200, y + 30 + i * 70]], false, 6), 4, { seed: 780 + i, color: H.rgba(C.cream, 0.45), breaks: 0.5 }); }
  function dustPuff(ctx, x, y, r, k, seed) { if (k <= 0.01) return; const rr = H.rng(seed); for (let i = 0; i < 8; i++) { const a = rr.range(0, TAU), d = rr.range(0.3, 1) * r * k; L.shape(ctx, L.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.6, 40 + 60 * k * rr(), 30 + 40 * k * rr(), 16), { fill: H.rgba(C.creamD, 0.75 * (1 - k * 0.6)), line: 0, seed: seed + i, grain: 0.4 }); } }

  const S = {};
  // 1. HOOK / END: Wojtek in his cap, saluting, in front of the desert camp (finished at t = 0)
  function heroShot(ctx, t, o = {}) {
    ground(ctx, C.duskL); L.rays(ctx, 540, 760, 28, 1900, H.rgba(C.cream, 0.35), { rot: t * 0.05 });
    hills(ctx, t, 1150, C.khaki, C.khakiD, 801, 70); L.plane(ctx, L.rect(-400, 1360, W + 800, 900), C.sand); L.ink(ctx, [[-400, 1360], [W + 400, 1360]], 5, { seed: 802, breaks: 0.4 });
    // tent + sandbags + a crate stack behind him
    L.shape(ctx, L.spline([[-60, 1360], [170, 1000], [400, 1360]], true, 3), { fill: C.oliveL, line: 6, seed: 803, shade: [{ pts: L.spline([[170, 1000], [400, 1360], [170, 1360]], true, 3), color: C.olive, alpha: 0.7 }] });
    crate(ctx, 900, 1300, 0.62, { rot: 0.02 }); crate(ctx, 900, 1180, 0.56, { rot: -0.04 });
    for (let i = 0; i < 4; i++) L.shape(ctx, L.ellipse(80 + i * 90, 1395, 56, 30, 16), { fill: C.khakiD, line: 4.5, seed: 804 + i });
    bear(ctx, 540, 1430, 1.08, t, { pose: o.pose || 'salute', cap: true, stripes: o.stripes || 0, eyes: o.eyes || 'open', look: o.look ?? 0.2, mouth: o.mouth || 'smile' });
  }
  S.hook = (ctx, t) => { ctx.save(); cam(ctx, t, { a: 0, b: CUT.map, z0: 1.0, z1: 1.1, cy: 900, punch: [w(0, 'bear'), w(0, 'why')] }); heroShot(ctx, t); ctx.restore(); ctx.save();
    card(ctx, 'WW2', 210, 560, { px: 70, k: pk(t, w(0, 'world') - 0.1), bg: C.olive, col: C.cream, rot: -0.06 });
    burst(ctx, 880, 640, 110, pop(t, w(0, 'why') - 0.1), C.mustard, '?', 120, S2(t) * 0.3, C.ink); ctx.restore();
    const ho = 1 - ph(t, 1.55, 1.8); if (ho > 0.01) { ctx.save(); ctx.globalAlpha = ho; card(ctx, 'RANK: PRIVATE', 540, 250, { px: 96, maxW: 1000, rot: -0.03 + Math.sin(S2(t) * 14) * 0.008, bg: C.brick, col: C.cream, plate: C.ink }); ctx.restore(); } };
  S.end = (ctx, t) => { ctx.save(); cam(ctx, t, { a: CUT.end, b: DURATION, z0: 1.1, z1: 1.02, cy: 900, punch: [w(20, 'mascot'), w(20, 'soldier')] }); heroShot(ctx, t, { look: Math.sin(t * 2) > 0 ? 0.6 : -0.6 }); ctx.restore(); ctx.save();
    const a = pop(t, w(20, 'mascot') - 0.12), b = pop(t, w(20, 'soldier') - 0.12);
    card(ctx, 'MASCOT', 220, 280, { px: 64, k: 0.75 + 0.25 * a, bg: a > 0.5 ? C.cream : C.creamD, rot: -0.05 }); L.text(ctx, 'or', 515, 290, { font: OS(96), fill: C.cream, plate: C.ink, align: 'center', base: 'middle' }); card(ctx, 'SOLDIER', 830, 280, { px: 64, k: 0.75 + 0.25 * b, bg: b > 0.5 ? C.olive : C.creamD, col: b > 0.5 ? C.cream : C.ink, rot: 0.04 });
    ctx.restore(); };
  // 2. MAP: Iran 1942, the convoy route from the Caspian coast
  const IRAN = L.spline([[150, 560], [330, 480], [430, 640], [560, 660], [700, 600], [880, 560], [960, 700], [1000, 900], [980, 1160], [1010, 1350], [900, 1430], [720, 1380], [560, 1300], [430, 1200], [320, 1060], [220, 920], [130, 760]], true, 8);
  const CASP = L.spline([[380, 160], [500, 120], [620, 220], [660, 420], [640, 600], [560, 640], [460, 610], [420, 470], [360, 300]], true, 8);
  S.map = (ctx, t) => { ground(ctx, C.dusk); ctx.save(); cam(ctx, t, { a: CUT.map, b: CUT.road, z0: 1, z1: 1.1, cy: 820, dx: 20, punch: [w(1, '1942'), w(1, 'iran')] });
    for (let i = 0; i < 9; i++) L.ink(ctx, L.spline([[-100, 200 + i * 190], [300, 180 + i * 190 + Math.sin(S2(t) + i) * 10], [700, 200 + i * 190], [1200, 186 + i * 190]], false, 6), 4, { seed: 820 + i, color: H.rgba(C.cream, 0.35), breaks: 0.5 });
    L.shape(ctx, L.move(IRAN, 14, 16), { fill: 'rgba(30,30,40,0.25)', line: 0, grain: 0, off: [0, 0] }); L.shape(ctx, IRAN, { fill: C.khaki, line: 7, seed: 830, shade: [{ pts: L.rect(600, 400, 600, 1100), color: C.khakiD, alpha: 0.5 }] });
    L.shape(ctx, CASP, { fill: C.sea, line: 6, seed: 831 }); L.text(ctx, 'CASPIAN SEA', 500, 400, { font: JO(34), fill: C.cream, align: 'center', base: 'middle', maxW: 260 });
    L.text(ctx, 'IRAN', 690, 1020, { font: AS(110), fill: C.ink, plate: C.sand, align: 'center', base: 'middle', maxW: 500 });
    // route: Caspian coast -> Tehran -> Hamadan
    const route = L.spline([[470, 640], [560, 760], [520, 840], [380, 860]], false, 10), u = EO(t, CUT.map + 0.2, P[1].e);
    L.dashed(ctx, route, 9, 20, 14, -t * 60, C.ink, u); const pt = L.pointAt(route, u); truckIcon(ctx, pt.x, pt.y - 30, 0.18, t);
    [['TEHRAN', 560, 760, 0], ['HAMADAN', 380, 860, 1]].forEach(([n, x, y, i]) => { L.shape(ctx, L.ellipse(x, y, 16, 16, 14), { fill: i ? C.brick : C.ink, line: 4, seed: 840 + i }); L.text(ctx, n, x + (i ? -10 : 30), y + (i ? 50 : -36), { font: JO(36), fill: C.ink, plate: C.cream, align: i ? 'center' : 'left', base: 'middle', maxW: 260 }); });
    ctx.restore();
    ctx.save(); ctx.translate(860, 300); ctx.rotate(0.05); const dk = pk(t, w(1, '1942') - 0.15); ctx.scale(dk, dk); L.shape(ctx, L.rrect(-190, -140, 380, 280, 22), { fill: C.cream, line: 6, seed: 850 }); L.shape(ctx, L.rrect(-190, -140, 380, 76, 22), { fill: C.brick, line: 6, seed: 851 }); L.text(ctx, 'APRIL', 0, -100, { font: AS(46), fill: C.cream, align: 'center', base: 'middle' }); L.text(ctx, '1942', 0, 36, { font: AS(112), fill: C.ink, plate: C.mustard, align: 'center', base: 'middle' }); ctx.restore(); };
  function truckIcon(ctx, x, y, s, t) { truck(ctx, x, y, s, t, {}); }
  // 3. ROAD: Polish soldiers in a convoy truck, the camp fence falling behind
  S.road = (ctx, t) => { ground(ctx, C.duskL); ctx.save(); cam(ctx, t, { a: CUT.road, b: CUT.boy, z0: 1.04, z1: 1.12, cy: 950, punch: [w(2, 'polish'), w(2, 'camps')] });
    hills(ctx, t, 1050, C.khaki, C.khakiD, 860, 80); L.plane(ctx, L.rect(-400, 1250, W + 800, 900), C.sand); L.ink(ctx, [[-400, 1250], [W + 400, 1250]], 5, { seed: 861, breaks: 0.4 });
    // the camp fence behind, sliding away to the left on 'camps'
    const fx = -EO(t, w(2, 'soviet') - 0.2, w(2, 'camps') + 0.8) * 500, fk = 1 - 0.4 * ph(t, w(2, 'camps'), w(2, 'camps') + 1);
    ctx.save(); ctx.globalAlpha = fk; for (let i = 0; i < 6; i++) { const x = -120 + fx + i * 130; L.ink(ctx, [[x, 1240], [x, 920]], 10, { seed: 862 + i, color: C.woodD }); } for (let j = 0; j < 4; j++) L.ink(ctx, L.spline([[-160 + fx, 950 + j * 70], [200 + fx, 965 + j * 70], [560 + fx, 950 + j * 70]], false, 8), 4, { seed: 870 + j, color: C.slate, breaks: 0.1 }); ctx.restore();
    card(ctx, 'SOVIET CAMP', 230 + fx * 0.6, 860, { px: 46, k: pk(t, w(2, 'soviet') - 0.12) * fk, bg: C.slate, col: C.cream, rot: -0.05 });
    const tx = H.lerp(780, 560, EO(t, CUT.road, CUT.boy));
    truck(ctx, tx, 1340, 1.0, t, { flag: true, back: (c) => { [-320, -200, -80, 40].forEach((hx, i) => { face(c, hx, -300, 0.38, t, { cap: true, shirt: C.olive, bo: 0.4 + i * 0.7, look: 1, eyes: i === 2 ? 'calm' : 'open', alt: i === 1 }); }); } });
    dustPuff(ctx, tx - 460, 1310, 120, 0.4 + 0.3 * Math.sin(t * 3), 880); ctx.restore();
    card(ctx, 'POLISH ARMY', 540, 380, { px: 74, k: pk(t, w(2, 'polish') - 0.12), bg: C.cream, rot: -0.03 }); L.plane(ctx, L.rect(780, 330, 0, 0), C.cream); };
  // 4. BOY: a boy holding a tiny cub, a soldier leaning in
  S.boy = (ctx, t) => { ground(ctx, C.khaki); ctx.save(); cam(ctx, t, { a: CUT.boy, b: CUT.gone, z0: 1.0, z1: 1.1, cy: 900, punch: [w(3, 'boy'), w(3, 'cub')] }); L.rays(ctx, 600, 760, 22, 1600, H.rgba(C.sand, 0.5), { rot: t * 0.04 });
    face(ctx, 170, 1360, 1.15, t, { cap: true, look: 1, eyes: w(3, 'tiny') < t ? 'wide' : 'open', brows: 0.6, bo: 2.1 });
    face(ctx, 660, 1290, 1.2, t, { alt: true, shirt: C.brickL, collar: false, look: -0.5, mouth: 'smile', bo: 0.3 });
    // the cub in his arms
    bear(ctx, 660, 1530, 0.36, t, { pose: 'hug', hk: 1.55, eyes: 'wide', look: -0.6, mouth: 'flat', ph: 2 });
    tube(ctx, L.spline([[430, 1600], [560, 1500], [790, 1490]], false, 6), 74, C.brickL, 5); L.shape(ctx, L.ellipse(800, 1490, 36, 32, 14), { fill: C.skin2, line: 4.5, seed: 890 });
    ctx.restore(); card(ctx, 'TINY CUB', 760, 330, { px: 72, k: pk(t, w(3, 'tiny') - 0.12), bg: C.mustard, rot: 0.04 }); };
  // 5. GONE / BOUGHT: the cub alone, quiet; then a soldier's hand with tins
  S.gone = (ctx, t) => { const bt = w(4, 'bought') - 0.2; ground(ctx, C.duskD); ctx.save(); cam(ctx, t, { a: CUT.gone, b: CUT.milk, z0: 1.12, z1: 1.0, cy: 1000, punch: [bt + 0.2] });
    hills(ctx, t, 1150, C.dusk, C.slate, 900, 50); L.plane(ctx, L.rect(-400, 1300, W + 800, 900), C.khakiD);
    dust(ctx, t, 26, -50, 1130, 200, 1300, 901, H.rgba(C.cream, 0.25));
    const happy = t > bt + 0.3;
    bear(ctx, 540, 1360, 0.75, t, { pose: 'sit', hk: 1.45, eyes: happy ? 'wide' : 'sad', look: happy ? 1 : 0, lookY: happy ? 0 : 0.6, mouth: happy ? 'smile' : 'flat', ph: 1 });
    // a soldier's hand slides in with two tins on 'bought'
    const hx = H.lerp(1300, 860, EO(t, bt - 0.1, bt + 0.3));
    tube(ctx, [[hx + 400, 1230], [hx + 40, 1250]], 100, C.olive, 5); L.shape(ctx, L.ellipse(hx, 1250, 70, 58, 18), { fill: C.skin, line: 5, seed: 905 });
    [0, 1].forEach((i) => { ctx.save(); ctx.translate(hx - 20, 1110 - i * 120); ctx.scale(1.8, 1.8); ctx.translate(-(hx - 20), -(1110 - i * 120)); L.shape(ctx, L.rrect(hx - 80 - i * 4, 1080 - i * 70, 120, 66, 10), { fill: C.steel, line: 5, seed: 906 + i, shade: [{ pts: L.rect(hx - 20, 1060 - i * 70, 50, 100), color: C.steelD, alpha: 0.6 }] }); L.text(ctx, 'BEEF', hx - 20 - i * 4, 1114 - i * 70, { font: AS(28), fill: C.ink, plate: C.cream, align: 'center', base: 'middle' }); ctx.restore(); });
    ctx.restore(); card(ctx, 'ORPHAN', 540, 360, { px: 76, k: pk(t, w(4, 'mother') - 0.12) * (1 - ph(t, bt, bt + 0.2)), bg: C.cream, rot: -0.03 });
    card(ctx, 'ADOPTED', 540, 360, { px: 80, k: pop(t, bt + 0.05), bg: C.mustard, rot: 0.03 }); };
  // 6. MILK: a soldier feeds the cub condensed milk from a vodka bottle
  S.milk = (ctx, t) => { ground(ctx, C.sand); ctx.save(); cam(ctx, t, { a: CUT.milk, b: CUT.grew, z0: 1.02, z1: 1.12, cy: 950, punch: [w(5, 'milk'), w(5, 'vodka')] }); L.rays(ctx, 540, 900, 24, 1700, H.rgba(C.cream, 0.5), { rot: -t * 0.05 });
    face(ctx, 300, 1520, 1.45, t, { cap: true, look: 1, lookY: 0.6, mouth: 'smile', bo: 1.4 });
    const suck = Math.sin(S2(t) * 9) * 0.03;
    bear(ctx, 760, 1500, 0.5, t, { pose: 'hug', hk: 1.5, eyes: 'happy', mouth: 'chew', tilt: -0.25, ph: 3 });
    tube(ctx, L.spline([[460, 1640], [560, 1330], [650, 1180]], false, 6), 80, C.olive, 5); L.shape(ctx, L.ellipse(650, 1170, 46, 40, 16), { fill: C.skin, line: 5, seed: 910 });
    bottle(ctx, 690, 1110, 1.25, 0.95 + suck, 'MILK', C.duskL);
    for (let i = 0; i < 3; i++) { const d = ((S2(t) * 1.5 + i / 3) % 1); ctx.fillStyle = C.cream; ctx.beginPath(); ctx.ellipse(790 + d * 8, 1150 + d * 50, 9, 13, 0, 0, TAU); ctx.fill(); }
    ctx.restore(); card(ctx, 'CONDENSED MILK', 540, 330, { px: 80, k: pk(t, w(5, 'milk') - 0.12), bg: C.cream, rot: -0.03 }); card(ctx, 'IN A VODKA BOTTLE', 600, 500, { px: 56, k: pop(t, w(5, 'vodka') - 0.12), bg: C.brick, col: C.cream, rot: 0.04 }); };
  // 7. GREW: cub -> full-size bear beside a ruler and a soldier
  S.grew = (ctx, t) => { const g = EI(t, w(6, 'grew') - 0.1, w(6, 'lot') + 0.1); ground(ctx, C.oliveL, C.olive, 1460); ctx.save(); cam(ctx, t, { a: CUT.grew, b: CUT.habits, z0: 1.0, z1: 1.06, cy: 950, punch: [w(6, 'lot')] });
    // ruler
    L.shape(ctx, L.rrect(860, 360, 110, 1100, 10), { fill: C.mustardL, line: 6, seed: 920 }); for (let i = 0; i < 22; i++) L.ink(ctx, [[860, 1440 - i * 50], [860 + (i % 2 ? 36 : 62), 1440 - i * 50]], 4, { seed: 921 + i });
    person(ctx, 210, 1470, 1.05, t, { hat: true, look: 1, mouth: g > 0.6 ? 'o' : 'smile' });
    const s = H.lerp(0.34, 1.05, g); bear(ctx, 560, 1470, s, t, { pose: g > 0.9 ? 'up' : 'down', hk: H.lerp(1.5, 1, g), eyes: 'happy', mouth: 'smile', ph: 4 });
    const top = 1470 - 1120 * s; L.arrow(ctx, [990, 1440], [990, top], { u: 1, fill: C.brick, head: 40 }); ctx.restore();
    burst(ctx, 820, 360, 120, pop(t, w(6, 'lot') - 0.1), C.brick, 'A LOT', 54, S2(t) * 0.2); };
  // 8. HABITS: wrestling / beer / cigarettes, one hard sub-cut per word
  S.habits = (ctx, t) => { const t1 = w(7, 'loved') - 0.08, t2 = w(7, 'and') - 0.06, sub = t < t1 ? 0 : t < t2 ? 1 : 2;
    ground(ctx, [C.khaki, C.dusk, C.brickL][sub]); ctx.save(); cam(ctx, t, { a: [CUT.habits, t1, t2][sub], b: [t1, t2, CUT.problem][sub], z0: 1.0, z1: 1.1, cy: 950, punch: [w(7, 'wrestled'), w(7, 'beer'), w(7, 'cigarettes')] });
    L.rays(ctx, 540, 900, 24, 1700, H.rgba(C.cream, 0.35), { rot: t * 0.06 });
    if (sub === 0) { const sw = Math.sin(S2(t) * 7) * 0.13; L.plane(ctx, L.rect(-400, 1400, W + 800, 900), C.sand);
      person(ctx, 300 + Math.sin(S2(t) * 7) * 30, 1420, 1.25, t, { hat: false, arms: [[-120, -680], [160, -560]], mouth: 'o', look: 1 });
      ctx.save(); ctx.translate(640, 1430); ctx.rotate(-0.1 + sw); bear(ctx, 0, 0, 0.95, t, { pose: 'hug', eyes: 'happy', mouth: 'smile', ph: 5 }); ctx.restore();
      dustPuff(ctx, 520, 1400, 220, 0.6 + 0.2 * Math.sin(t * 5), 940); for (let i = 0; i < 4; i++) L.sparkle(ctx, 300 + i * 160, 600 + Math.sin(S2(t) * 5 + i) * 30, 40, { fill: C.cream });
      card(ctx, 'WRESTLING', 540, 330, { px: 76, k: pk(t, w(7, 'wrestled') - 0.12), bg: C.cream, rot: -0.04 }); }
    else if (sub === 1) { L.plane(ctx, L.rect(-400, 1400, W + 800, 900), C.duskD);
      bear(ctx, 540, 1460, 1.0, t, { pose: 'drink', eyes: 'happy', mouth: 'o', tilt: 0.12, ph: 6, hold: (c, paws, hy) => bottle(c, paws[1][0], paws[1][1], 1.6, -2.36 + Math.sin(S2(t) * 4) * 0.05, 'BEER', C.woodD) });
      card(ctx, 'BEER', 540, 330, { px: 96, k: pk(t, w(7, 'beer') - 0.12), bg: C.mustard, rot: 0.04 }); }
    else { L.plane(ctx, L.rect(-400, 1400, W + 800, 900), C.brick);
      bear(ctx, 540, 1460, 1.0, t, { pose: 'down', eyes: 'happy', mouth: 'chew', ph: 7, hold: (c, paws, hy) => { c.save(); c.translate(34, hy + 96); c.rotate(0.3); L.shape(c, L.rrect(0, -9, 120, 18, 8), { fill: C.cream, line: 4, seed: 950 }); L.plane(c, L.rect(90, -9, 30, 18), C.mustard); c.restore(); } });
      for (let i = 0; i < 4; i++) { const d = (S2(t) * 0.8 + i / 4) % 1; ctx.fillStyle = H.rgba(C.creamD, 0.7 * (1 - d)); ctx.beginPath(); ctx.arc(720 + Math.sin(d * 6 + i) * 30, 560 - d * 300, 24 + d * 40, 0, TAU); ctx.fill(); }
      card(ctx, 'CIGARETTES?!', 540, 330, { px: 74, k: pk(t, w(7, 'cigarettes') - 0.12), bg: C.cream, rot: -0.03 }); }
    ctx.restore(); };
  // 9. PROBLEM: the harbour at dusk, a ship waiting, Wojtek on the dock
  S.problem = (ctx, t) => { ground(ctx, C.dusk); ctx.save(); cam(ctx, t, { a: CUT.problem, b: CUT.ships, z0: 1.0, z1: 1.1, cy: 1000, punch: [w(8, 'problem')] });
    sea(ctx, t, 1060, C.seaD); ship(ctx, 640, 1010, 0.8, t); L.plane(ctx, L.rect(-400, 1300, W + 800, 900), C.woodD); for (let i = 0; i < 10; i++) L.ink(ctx, [[-100 + i * 130, 1300], [-100 + i * 130, 2000]], 4, { seed: 960 + i, color: C.wood });
    bear(ctx, 420, 1520, 0.8, t, { pose: 'sit', eyes: 'wide', look: 1, lookY: -0.4, mouth: 'flat', ph: 8 }); ctx.restore();
    burst(ctx, 800, 420, 130, pk(t, w(8, 'problem') - 0.1), C.brick, 'UH-OH', 52, S2(t) * 0.2); };
  // 10. SHIPS: a British troop ship, "TO ITALY"
  S.ships = (ctx, t) => { ground(ctx, C.duskL); ctx.save(); cam(ctx, t, { a: CUT.ships, b: CUT.banned, z0: 1.0, z1: 1.08, cy: 950, dx: -30, punch: [w(9, 'italy'), w(9, 'ships')] });
    sea(ctx, t, 1150); ship(ctx, 540 - EI(t, CUT.ships, CUT.banned) * 60, 1100, 0.92, t);
        L.arrow(ctx, [160, 520], [920, 470], { u: EO(t, w(9, 'italy') - 0.3, w(9, 'italy') + 0.3), fill: C.brick, head: 50 }); ctx.restore();
    card(ctx, 'TO ITALY', 540, 600, { px: 70, k: pk(t, w(9, 'italy') - 0.12), bg: C.cream, rot: -0.04 }); card(ctx, 'BRITISH SHIPS', 540, 330, { px: 74, k: pk(t, w(9, 'british') - 0.12), bg: C.slate, col: C.cream, rot: 0.03 }); };
  // 11. BANNED: a NO PETS sign on the gangway, Wojtek peeking in
  S.banned = (ctx, t) => { const bt = w(10, 'banned'); ground(ctx, C.slate); ctx.save(); cam(ctx, t, { a: CUT.banned, b: CUT.soldier, z0: 1.05, z1: 1.12, cy: 950, punch: [bt, w(10, 'pets')] });
    L.plane(ctx, L.spline([[-200, 1700], [700, 900], [1300, 900], [1300, 1800], [-200, 2200]], true, 4), C.steelD); for (let i = 0; i < 7; i++) L.ink(ctx, [[-100 + i * 140, 1660 - i * 100], [60 + i * 140, 1740 - i * 100]], 5, { seed: 970 + i, color: C.steel });
    ctx.save(); ctx.translate(560, 760); ctx.rotate(-0.04 + Math.sin(S2(t) * 3) * 0.01); L.ink(ctx, [[-160, 200], [-160, 600]], 18, { seed: 975, color: C.woodD }); L.ink(ctx, [[160, 200], [160, 600]], 18, { seed: 976, color: C.woodD });
    L.shape(ctx, L.rrect(-330, -230, 660, 460, 24), { fill: C.cream, line: 7, seed: 977 }); L.text(ctx, 'NO PETS', 0, -130, { font: AS(108), fill: C.ink, align: 'center', base: 'middle', maxW: 600 });
    bear(ctx, 0, 170, 0.3, t, { sil: true, pose: 'down', silCol: C.bearD }); const k = pk(t, bt - 0.1); if (k > 0.01) { ctx.save(); ctx.scale(k, k); L.ink(ctx, L.ellipse(0, 60, 130, 130, 40), 18, { closed: true, seed: 978, color: C.brick }); L.ink(ctx, [[-90, -30], [90, 150]], 18, { seed: 979, color: C.brick }); ctx.restore(); }
    ctx.restore();
    bear(ctx, 230, 1640, 0.7, t, { pose: 'down', eyes: 'wide', look: 1, lookY: -0.6, mouth: 'o', ph: 9 }); ctx.restore();
    if (t > bt - 0.1) card(ctx, 'RULES', 830, 1240, { px: 64, k: pop(t, bt - 0.1), bg: C.brick, col: C.cream, rot: 0.08 }); };
  // 12. SOLDIER: the stamp comes down: ENLISTED (mid-point reward)
  S.soldier = (ctx, t) => { const st = w(11, 'soldier') - 0.05; ground(ctx, C.oliveL); ctx.save(); cam(ctx, t, { a: CUT.soldier, b: CUT.priv, z0: 1.0, z1: 1.14, cy: 950, punch: [st] });
    L.rays(ctx, 540, 900, 28, 1800, H.rgba(C.mustardL, 0.45 * ph(t, st, st + 0.2)), { rot: t * 0.06 }); L.plane(ctx, L.rect(-400, 1300, W + 800, 900), C.woodD);
    bear(ctx, 540, 1180, 0.78, t, { pose: t > st + 0.3 ? 'salute' : 'down', cap: t > st, eyes: t > st ? 'happy' : 'wide', mouth: 'smile', ph: 10 });
    // papers on the desk
    ctx.save(); ctx.translate(540, 1390); ctx.rotate(-0.04); L.shape(ctx, L.rrect(-330, -170, 660, 340, 10), { fill: C.cream, line: 6, seed: 980 }); for (let i = 0; i < 5; i++) L.ink(ctx, [[-280, -110 + i * 46], [180 - (i % 2) * 90, -110 + i * 46]], 5, { seed: 981 + i, color: C.creamD });
    if (t > st) { const k = 1 + 0.3 * (1 - EO(t, st, st + 0.15)); ctx.save(); ctx.translate(40, -70); ctx.rotate(-0.12); ctx.scale(k, k); L.ink(ctx, L.rrect(-250, -70, 500, 140, 16), 10, { closed: true, seed: 986, color: C.brick }); L.text(ctx, 'ENLISTED', 0, 6, { font: AS(92), fill: C.brick, align: 'center', base: 'middle', maxW: 470 }); ctx.restore(); } ctx.restore();
    // the stamp
    const sy = t < st ? H.lerp(620, 1270, EI(t, st - 0.45, st)) : H.lerp(1270, 900, EO(t, st + 0.1, st + 0.6)); ctx.save(); ctx.translate(620, sy); L.shape(ctx, L.rrect(-40, -220, 80, 170, 20), { fill: C.woodD, line: 6, seed: 987 }); L.shape(ctx, L.ellipse(0, -230, 70, 50, 20), { fill: C.wood, line: 6, seed: 988 }); L.shape(ctx, L.rrect(-130, -60, 260, 60, 8), { fill: C.brick, line: 6, seed: 989 }); ctx.restore();
    ctx.restore(); if (t > st) burst(ctx, 860, 400, 120, pop(t, st), C.mustard, '!', 110, S2(t) * 0.3, C.ink); if (t > st) card(ctx, 'ON PAPER', 260, 330, { px: 64, k: pop(t, st + 0.15), bg: C.cream, rot: -0.06 }); };
  // 13. PRIVATE: his army paybook card
  S.priv = (ctx, t) => { ground(ctx, C.brickL); ctx.save(); cam(ctx, t, { a: CUT.priv, b: CUT.cassino, z0: 1.02, z1: 1.1, cy: 950, punch: [w(12, 'private'), w(12, 'number')] }); L.rays(ctx, 540, 950, 26, 1700, H.rgba(C.cream, 0.35), { rot: t * 0.05 });
    ctx.save(); ctx.translate(540, 930); ctx.rotate(-0.03 + Math.sin(t * 0.9) * 0.01);
    L.shape(ctx, L.move(L.rrect(-440, -560, 880, 1120, 30), 18, 22), { fill: 'rgba(30,20,20,0.3)', line: 0, grain: 0, off: [0, 0] });
    L.shape(ctx, L.rrect(-440, -560, 880, 1120, 30), { fill: C.oliveL, line: 7, seed: 990 }); L.shape(ctx, L.rrect(-440, -560, 880, 140, 30), { fill: C.olive, line: 7, seed: 991 });
    L.text(ctx, 'POLISH ARMY', 0, -490, { font: AS(64), fill: C.cream, align: 'center', base: 'middle', maxW: 780 });
    L.shape(ctx, L.rrect(-200, -390, 400, 420, 16), { fill: C.cream, line: 6, seed: 992 }); ctx.save(); ctx.beginPath(); ctx.rect(-200, -390, 400, 420); ctx.clip(); bear(ctx, 0, 330, 0.62, t, { cap: true, eyes: 'open', mouth: 'smile', ph: 11 }); ctx.restore(); L.ink(ctx, L.rrect(-200, -390, 400, 420, 16), 6, { closed: true, seed: 993 });
    const k1 = pk(t, w(12, 'private') - 0.12), k2 = pk(t, w(12, 'wojtek') - 0.12), k3 = pk(t, w(12, 'service') - 0.12);
    ctx.save(); ctx.translate(0, 120); ctx.scale(k1, k1); L.text(ctx, 'PRIVATE', 0, 0, { font: AS(96), fill: C.ink, plate: C.mustard, align: 'center', base: 'middle', maxW: 760 }); ctx.restore();
    ctx.save(); ctx.translate(0, 250); ctx.scale(k2, k2); L.text(ctx, 'WOJTEK', 0, 0, { font: OS(104), fill: C.brick, align: 'center', base: 'middle', maxW: 760 }); ctx.restore();
    ctx.save(); ctx.translate(0, 380); ctx.scale(k3, k3); L.text(ctx, 'SERVICE No.', -100, 0, { font: JO(48), fill: C.ink, align: 'center', base: 'middle', maxW: 360 }); L.shape(ctx, L.rrect(110, -34, 220, 68, 10), { fill: C.cream, line: 5, seed: 994 }); for (let i = 0; i < 4; i++) { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(150 + i * 46, 0, 9, 0, TAU); ctx.fill(); } ctx.restore();
    L.text(ctx, '22nd ARTILLERY SUPPLY COMPANY', 0, 490, { font: JO(36), fill: C.oliveD, align: 'center', base: 'middle', maxW: 800 });
    ctx.restore(); ctx.restore(); };
  // 14. CASSINO: the monastery hill at dusk, 1944
  S.cassino = (ctx, t) => { ground(ctx, C.duskD); ctx.save(); cam(ctx, t, { a: CUT.cassino, b: CUT.crates, z0: 1.0, z1: 1.12, cy: 900, dy: -30, punch: [w(13, '1944'), w(13, 'cassino')] });
    L.rays(ctx, 540, 700, 22, 1600, H.rgba(C.duskL, 0.25), { rot: t * 0.03 });
    L.plane(ctx, L.spline([[-400, 1500], [-100, 1000], [260, 820], [460, 560], [620, 540], [800, 760], [1100, 900], [1500, 1200], [1500, 2400], [-400, 2400]], true, 8), C.slate);
    L.ink(ctx, L.spline([[-400, 1500], [-100, 1000], [260, 820], [460, 560], [620, 540], [800, 760], [1100, 900], [1500, 1200]], false, 8), 6, { seed: 1000, breaks: 0.3, color: C.ink });
    // the abbey on the summit (blocky silhouette)
    ctx.save(); ctx.translate(540, 560); L.shape(ctx, L.rect(-170, -110, 340, 110), { fill: C.creamD, line: 5, seed: 1001 }); L.shape(ctx, L.rect(-60, -190, 120, 90), { fill: C.creamD, line: 5, seed: 1002 }); for (let i = 0; i < 7; i++) L.plane(ctx, L.rect(-150 + i * 45, -80, 18, 30), C.slate); ctx.restore();
    // distant smoke puffs on the slopes (no fire, no people)
    for (let i = 0; i < 4; i++) { const d = (t * 0.25 + i / 4) % 1, x = [220, 820, 380, 960][i], y = [1020, 950, 1200, 1160][i]; ctx.fillStyle = H.rgba(C.duskL, 0.55 * (1 - d)); ctx.beginPath(); ctx.arc(x, y - d * 160, 40 + d * 90, 0, TAU); ctx.fill(); }
    L.plane(ctx, L.spline([[-400, 1450], [300, 1380], [700, 1420], [1500, 1360], [1500, 2400], [-400, 2400]], true, 6), C.oliveD);
    ctx.restore(); ctx.save(); ctx.translate(250, 320); ctx.rotate(-0.05); const dk = pk(t, w(13, '1944') - 0.15); ctx.scale(dk, dk); L.shape(ctx, L.rrect(-170, -120, 340, 240, 20), { fill: C.cream, line: 6, seed: 1010 }); L.shape(ctx, L.rrect(-170, -120, 340, 66, 20), { fill: C.olive, line: 6, seed: 1011 }); L.text(ctx, 'MAY', 0, -86, { font: AS(42), fill: C.cream, align: 'center', base: 'middle' }); L.text(ctx, '1944', 0, 30, { font: AS(96), fill: C.ink, plate: C.mustard, align: 'center', base: 'middle' }); ctx.restore();
    card(ctx, 'MONTE CASSINO', 640, 1290, { px: 70, k: pk(t, w(13, 'monte') - 0.12), bg: C.cream, rot: 0.03 }); card(ctx, 'ITALY', 820, 330, { px: 64, k: pk(t, w(13, 'battle') - 0.12), bg: C.brick, col: C.cream, rot: 0.05 }); };
  // 15. CRATES: Wojtek carries a shell crate from the truck to the guns (hedged on screen)
  S.crates = (ctx, t) => { ground(ctx, C.dusk); ctx.save(); cam(ctx, t, { a: CUT.crates, b: CUT.lbs, z0: 1.04, z1: 1.12, cy: 950, punch: [w(14, 'crates'), w(14, 'shells')] });
    hills(ctx, t, 1000, C.slate, C.ink, 1020, 70); L.plane(ctx, L.rect(-400, 1250, W + 800, 900), C.khakiD); L.ink(ctx, [[-400, 1250], [W + 400, 1250]], 5, { seed: 1021, breaks: 0.4 });
    truck(ctx, 60, 1300, 0.75, t, { flip: true });
    // the gun on the right
    ctx.save(); ctx.translate(950, 1260); L.ink(ctx, [[-30, -100], [-260, -300]], 34, { seed: 1022, color: C.oliveD, taper: false }); L.shape(ctx, L.rrect(-120, -150, 200, 110, 20), { fill: C.olive, line: 6, seed: 1023 }); L.shape(ctx, L.ellipse(-20, -40, 60, 60, 20), { fill: C.ink, line: 0, seed: 1024 }); ctx.restore();
    for (let i = 0; i < 3; i++) crate(ctx, 820 + i * 10, 1250 - 52 - i * 110, 0.55, { rot: (i - 1) * 0.03 });
    const u = ((t - CUT.crates) / 2.4) % 1, bx = H.lerp(330, 640, u), step = Math.abs(Math.sin(u * Math.PI * 6));
    bear(ctx, bx, 1420 - step * 14, 0.95, t, { pose: 'carry', eyes: 'open', look: 1, mouth: 'flat', ph: 12, carry: (c) => crate(c, 0, -560, 1.0, { rot: Math.sin(S2(t) * 6) * 0.02 }) });
    ctx.restore(); card(ctx, 'THE STORY GOES...', 540, 330, { px: 62, k: pk(t, w(14, 'story') - 0.12), bg: C.cream, rot: -0.03 }); };
  // 16. LBS: a crate on a scale: ~100 LB
  S.lbs = (ctx, t) => { const hn = w(15, 'hundred') - 0.15; ground(ctx, C.mustardL); ctx.save(); cam(ctx, t, { a: CUT.lbs, b: CUT.badge, z0: 1.0, z1: 1.1, cy: 950, punch: [hn, w(15, 'pounds')] });
    L.rays(ctx, 540, 900, 26, 1700, H.rgba(C.cream, 0.5), { rot: t * 0.05 }); L.plane(ctx, L.rect(-400, 1480, W + 800, 900), C.khakiD);
    ctx.save(); ctx.translate(540, 1480); L.shape(ctx, L.rrect(-300, -60, 600, 60, 10), { fill: C.steel, line: 6, seed: 1030 }); L.shape(ctx, L.rrect(-60, -330, 120, 280, 10), { fill: C.steelD, line: 6, seed: 1031 });
    const dial = L.ellipse(0, -470, 220, 220, 48); L.shape(ctx, dial, { fill: C.cream, line: 7, seed: 1032 }); for (let i = 0; i <= 10; i++) { const a = -Math.PI * 0.9 + i / 10 * Math.PI * 0.8 * 1.0; L.ink(ctx, [[Math.cos(a) * 180, -470 + Math.sin(a) * 180], [Math.cos(a) * 205, -470 + Math.sin(a) * 205]], 5, { seed: 1033 + i }); }
    const v = EO(t, CUT.lbs + 0.3, hn + 0.3) + Math.sin(t * 18) * 0.02 * (1 - ph(t, hn, hn + 0.8)), a = -Math.PI * 0.9 + v * Math.PI * 0.8; L.ink(ctx, [[0, -470], [Math.cos(a) * 170, -470 + Math.sin(a) * 170]], 10, { seed: 1044, color: C.brick, taper: false }); L.shape(ctx, L.ellipse(0, -470, 20, 20, 12), { fill: C.ink, line: 0, seed: 1045 });
    crate(ctx, 0, -760, 1.05, { rot: 0 }); ctx.restore();
    ctx.restore(); burst(ctx, 540, 380, 170, pk(t, hn), C.brick, '~100 LB', 64, S2(t) * 0.2); card(ctx, '≈ 45 KG', 860, 560, { px: 52, k: pop(t, w(15, 'pounds') - 0.05), bg: C.cream, rot: 0.06 }); };
  // 17. BADGE: the company badge, a bear carrying a shell
  S.badge = (ctx, t) => { ground(ctx, C.olive); ctx.save(); cam(ctx, t, { a: CUT.badge, b: CUT.corp, z0: 1.0, z1: 1.08, cy: 900, punch: [w(16, 'badge'), w(16, 'shell')] }); L.rays(ctx, 540, 900, 30, 1800, H.rgba(C.mustardL, 0.35), { rot: t * 0.07 });
    ctx.save(); ctx.translate(540, 900); ctx.rotate(Math.sin(t * 0.8) * 0.03); const k = pk(t, w(16, 'badge') - 0.12); ctx.scale(k, k);
    L.shape(ctx, L.ellipse(14, 18, 400, 400, 60), { fill: 'rgba(20,20,10,0.3)', line: 0, grain: 0, off: [0, 0] }); L.shape(ctx, L.ellipse(0, 0, 400, 400, 60), { fill: C.mustard, line: 8, seed: 1050 }); L.shape(ctx, L.ellipse(0, 0, 320, 320, 60), { fill: C.cream, line: 6, seed: 1051 });
    ctx.save(); ctx.translate(0, 270); bear(ctx, 0, 0, 0.5, t, { sil: true, pose: 'carry', silCol: C.bearD, hold: (c, paws) => { shell(c, 150, paws[1][1] - 120, 2.4, 0.45); } }); ctx.restore();
    if (t > w(16, 'shell') - 0.2) for (let i = 0; i < 3; i++) L.sparkle(ctx, -200 + i * 200, -260 + (i % 2) * 60, 40 * pop(t, w(16, 'shell') - 0.2 + i * 0.08), { fill: C.mustardL });
    ctx.restore(); ctx.restore(); card(ctx, 'COMPANY BADGE', 540, 330, { px: 70, k: pk(t, w(16, 'badge') - 0.12), bg: C.cream, rot: -0.03 }); };
  // 18. CORPORAL: stripes pop onto his arm
  S.corp = (ctx, t) => { const ct = w(17, 'corporal') - 0.1; ground(ctx, C.duskL, C.khaki, 1420); ctx.save(); cam(ctx, t, { a: CUT.corp, b: CUT.zoo, z0: 1.04, z1: 1.12, cy: 900, punch: [ct] }); L.rays(ctx, 540, 900, 28, 1800, H.rgba(C.mustardL, 0.4), { rot: t * 0.08 });
    bear(ctx, 540, 1450, 1.05, t, { pose: t > ct + 0.25 ? 'up' : 'salute', cap: true, stripes: pop(t, ct), eyes: 'happy', mouth: t > ct ? 'o' : 'smile', ph: 13 });
    const r = H.rng(5); for (let i = 0; i < 26; i++) { const d = ((t - ct) * 0.6 + r()) % 1; if (t < ct) break; ctx.fillStyle = [C.brick, C.mustard, C.cream, C.olive][i % 4]; ctx.save(); ctx.translate(r.range(0, 1080), -100 + d * 1500); ctx.rotate(d * 8 + i); ctx.fillRect(-12, -6, 24, 12); ctx.restore(); }
    ctx.restore(); card(ctx, 'CORPORAL', 540, 330, { px: 96, k: pk(t, ct), bg: C.mustard, rot: 0.03 }); };
  // 19. ZOO: Scottish hills, Edinburgh Zoo enclosure
  S.zoo = (ctx, t) => { ground(ctx, C.duskL); ctx.save(); cam(ctx, t, { a: CUT.zoo, b: CUT.polish, z0: 1.0, z1: 1.08, cy: 950, dx: 20, punch: [w(18, 'scottish'), w(18, 'zoo')] });
    hills(ctx, t, 900, C.greenL, C.greenD, 1060, 90); hills(ctx, t, 1100, C.green, C.greenD, 1061, 60); L.plane(ctx, L.rect(-400, 1350, W + 800, 900), C.greenD);
    for (let i = 0; i < 3; i++) { const cx = ((t * 18 + i * 420) % 1500) - 200; L.shape(ctx, L.ellipse(cx, 300 + i * 90, 120, 44, 20), { fill: C.cream, line: 4, seed: 1062 + i }); }
    bear(ctx, 540, 1500, 0.85, t, { pose: 'sit', eyes: 'happy', mouth: 'smile', ph: 14 });
    for (let i = 0; i < 9; i++) L.ink(ctx, [[-20 + i * 140, 1700], [-20 + i * 140, 1300]], 12, { seed: 1070 + i, color: C.ink }); L.ink(ctx, [[-100, 1340], [1200, 1340]], 10, { seed: 1080, taper: false }); L.ink(ctx, [[-100, 1520], [1200, 1520]], 10, { seed: 1081, taper: false });
    ctx.restore(); card(ctx, 'EDINBURGH ZOO', 540, 560, { px: 70, k: pk(t, w(18, 'zoo') - 0.12), bg: C.cream, rot: -0.03 }); card(ctx, 'SCOTLAND', 540, 330, { px: 80, k: pk(t, w(18, 'scottish') - 0.12), bg: C.green, col: C.cream, rot: 0.03 }); };
  // 20. POLISH: a visitor says hello in Polish; his ears perk up
  S.polish = (ctx, t) => { const sp = w(19, 'spoke') - 0.2, perk = EO(t, w(19, 'perked') - 0.15, w(19, 'perked') + 0.25); ground(ctx, C.greenL); ctx.save(); cam(ctx, t, { a: CUT.polish, b: CUT.end, z0: 1.06, z1: 1.14, cy: 950, punch: [w(19, 'perked'), w(19, 'polish')] });
    L.plane(ctx, L.rect(-400, 1350, W + 800, 900), C.green);
    bear(ctx, 380, 1460, 1.0, t, { pose: perk > 0.5 ? 'up' : 'down', perk, eyes: perk > 0.5 ? 'wide' : 'open', look: 1, mouth: perk > 0.5 ? 'smile' : 'flat', ph: 15 });
    person(ctx, 890, 1500, 1.0, t, { hat: C.brickL, coat: C.khakiD, pants: C.slate, arms: [[-150, -330], [-160, -650]], wave: true, look: -1, flip: false });
    for (let i = 0; i < 3; i++) L.ink(ctx, [[650 + i * 50, 1640], [650 + i * 50, 1240]], 12, { seed: 1090 + i }); L.ink(ctx, [[600, 1280], [820, 1280]], 10, { seed: 1093, taper: false });
    ctx.restore(); const bk = pk(t, sp); ctx.save(); ctx.translate(760, 460); ctx.scale(bk, bk); L.shape(ctx, L.spline([[-250, -110], [250, -110], [260, 100], [80, 110], [120, 210], [-10, 110], [-250, 100]], true, 4), { fill: C.cream, line: 6, seed: 1095 }); L.text(ctx, 'Witaj, Wojtek!', 0, 0, { font: OS(70), fill: C.brick, align: 'center', base: 'middle', maxW: 470 }); ctx.restore();
    card(ctx, 'POLISH', 260, 330, { px: 72, k: pk(t, w(19, 'polish') - 0.12), bg: C.brick, col: C.cream, rot: -0.05 }); };

  // ---------- captions ----------
  const WEAK = /^(a|an|the|of|in|on|to|and|or|its|his|your|their|is|if|so|do|it|from|into|for|when|can|like|back|was|had|up|than|still|right|with|at|he|they|even|each|about|whenever|where|world|war)$/i;
  const CAPS = (() => { const out = []; P.forEach((p) => { const tx = p.text.split(/\s+/); let g = []; const flush = (j) => { if (g.length) out.push({ s: g[0][1], e: j + 1 < p.words.length ? p.words[j + 1][1] : p.e + 0.25, grp: g.filter((q) => q[0]) }); g = []; };
      tx.forEach((s, j) => { const lab = s.replace(/[.,:!?]+$/g, ''); g.push([lab, p.words[j][1]]); const endP = /[.,:?!]$/.test(s), last = j === tx.length - 1, nextEnd = j + 1 < tx.length && /[.,:?!]$/.test(tx[j + 1]);
        const nxt = tx[j + 1] || ''; if (endP || last) flush(j); else if (/^(it|them|him|her|up|off)[.,?!]*$/i.test(nxt) || /^[\d,]+$/.test(lab)) { /* keep the object with its verb */ } else if (g.length >= 3 && !WEAK.test(lab) && !nextEnd) flush(j); else if (g.length >= 4 && !WEAK.test(lab)) flush(j); else if (g.length >= 5) flush(j); }); }); return out; })();
  const CAPY = { hook: 1580, end: 1580, banned: 1460, soldier: 1640, lbs: 1640, zoo: 1600, polish: 1640, habits: 1600 };
  const CUTS = Object.values(CUT);
  function captions(ctx, t, id) { if (t < 1.8) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.02); if (!c || !c.grp.length) return; const lastW = c.grp[c.grp.length - 1][1]; if (CUTS.some((x) => x > lastW + 0.05 && t >= x)) return;
    const size = 90, y = CAPY[id] || 1580; ctx.save(); ctx.font = AS(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 26, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 130) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.1));
    ctx.translate(540, y); ctx.scale(sc * k, sc * k); let x = -total / 2; words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? C.mustardL : C.cream; ctx.globalAlpha = on ? 1 : 0.65; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; }); ctx.restore(); }

  const ORDER = [['hook', 0], ['map', CUT.map, 'iris', [540, 900]], ['road', CUT.road, 'wipe', C.olive], ['boy', CUT.boy, 'iris', [640, 1200]], ['gone', CUT.gone, 'cut'], ['milk', CUT.milk, 'wipe', C.mustard],
    ['grew', CUT.grew, 'iris', [560, 1100]], ['habits', CUT.habits, 'cut'], ['problem', CUT.problem, 'wipe', C.slate], ['ships', CUT.ships, 'cut'], ['banned', CUT.banned, 'cut'], ['soldier', CUT.soldier, 'iris', [540, 1000]],
    ['priv', CUT.priv, 'wipe', C.brick], ['cassino', CUT.cassino, 'wipe', C.duskD], ['crates', CUT.crates, 'cut'], ['lbs', CUT.lbs, 'iris', [540, 700]], ['badge', CUT.badge, 'iris', [540, 900]], ['corp', CUT.corp, 'wipe', C.mustard],
    ['zoo', CUT.zoo, 'wipe', C.green], ['polish', CUT.polish, 'cut'], ['end', CUT.end, 'iris', [540, 900]]], TR = 0.3;
  const half = (o) => (o[2] === 'cut' ? 0 : TR / 2);
  function explainer(ctx, Wd, Hd, t) { L.setClock(t); let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + half(ORDER[i + 1])) i++; const cur = ORDER[i], next = ORDER[i + 1], h = next ? half(next) : 0;
    if (next && h && t >= next[1] - h) { const u = H.ease.inOut(ph(t, next[1] - h, next[1] + h)); ctx.save(); S[cur[0]](ctx, t); ctx.restore();
      if (next[2] === 'wipe') { const xe = (1 - u) * (W + 160) - 80; ctx.save(); ctx.beginPath(); ctx.rect(xe, 0, W + 400, HH); ctx.clip(); S[next[0]](ctx, t); ctx.restore(); L.plane(ctx, L.rect(xe - 80, -20, 80, HH + 40), next[3]); L.ink(ctx, [[xe, -20], [xe, HH + 20]], 6, { seed: 700, taper: false }); }
      else { const [ix, iy] = next[3], r = u * 1500 + 1; ctx.save(); ctx.beginPath(); ctx.arc(ix, iy, r, 0, TAU); ctx.clip(); S[next[0]](ctx, t); ctx.restore(); if (u < 1) L.ink(ctx, L.ellipse(ix, iy, r, r, 64), 12, { closed: true, seed: 701 }); } }
    else { ctx.save(); S[cur[0]](ctx, t); ctx.restore(); }
    captions(ctx, t, cur[0]); L.paperFinish(ctx, Wd, Hd, 0.8); }

  function scoreSound(k) {
    const wipe = (t) => k.play('paper', t - 0.12, { gain: 0.45 }), iris = (t) => k.play('whoosh', t - 0.15, { dur: 0.3, gain: 0.35, top: 1600 });
    k.play('thud', 0.02, { f: 90, gain: 0.4 }); k.play('stamp', w(0, 'world') - 0.08, { gain: 0.35 }); k.play('pop', w(0, 'bear') - 0.05, { f: 520, gain: 0.45 }); k.play('ding', w(0, 'why') - 0.02, { f: 'A5', gain: 0.18 });
    iris(CUT.map); k.play('stamp', w(1, '1942') - 0.1, { gain: 0.6 }); k.play('roller', CUT.map + 0.3, { dur: 1.6, gain: 0.25 }); k.play('pop', w(1, 'iran'), { f: 520, gain: 0.45 });
    wipe(CUT.road); k.play('roller', CUT.road + 0.1, { dur: 2.6, gain: 0.3 }); k.play('pop', w(2, 'polish') - 0.08, { f: 700, gain: 0.4 }); k.play('swish', w(2, 'camps') - 0.1, { dur: 0.4, gain: 0.35 });
    iris(CUT.boy); k.play('pop', w(3, 'boy') - 0.05, { f: 640, gain: 0.35 }); k.play('pop', w(3, 'tiny') - 0.1, { f: 980, gain: 0.45 });
    k.play('thud', CUT.gone, { f: 70, gain: 0.35 }); k.play('slap', w(4, 'bought') - 0.1, { gain: 0.35 }); k.play('tock', w(4, 'bought') + 0.1, { f: 1400, gain: 0.45 }); k.play('ding', w(4, 'bought') + 0.15, { f: 'E6', gain: 0.18 });
    wipe(CUT.milk); k.play('pop', w(5, 'milk') - 0.08, { f: 800, gain: 0.4 }); for (let i = 0; i < 4; i++) k.play('blip', w(5, 'vodka') + i * 0.3, { f: 'C6', dur: 0.05, gain: 0.5, minor: true });
    iris(CUT.grew); k.play('riser', w(6, 'grew') - 0.1, { dur: 0.9, gain: 0.25 }); k.play('impact', w(6, 'lot') - 0.02, { gain: 0.55 });
    k.play('slap', w(7, 'wrestled'), { gain: 0.55 }); k.play('thud', w(7, 'men'), { f: 110, gain: 0.5 }); k.play('tock', w(7, 'beer'), { f: 600, gain: 0.5 }); k.play('pop', w(7, 'beer') + 0.2, { f: 400, gain: 0.4 }); k.play('swish', w(7, 'cigarettes') - 0.1, { dur: 0.3, gain: 0.35 }); k.play('ding', w(7, 'cigarettes') + 0.3, { f: 'G5', gain: 0.15 });
    wipe(CUT.problem); k.play('error', w(8, 'problem') - 0.05, { f: 'C4', gain: 0.14 });
    k.play('whoosh', CUT.ships, { dur: 0.5, gain: 0.35 }); k.play('bell', w(9, 'ships'), { f: 'D5', gain: 0.18 }); k.play('swish', w(9, 'italy') - 0.2, { dur: 0.5, gain: 0.35 });
    k.play('stamp', w(10, 'banned') - 0.05, { gain: 0.75 }); k.play('buzz', w(10, 'pets'), { f: 80, dur: 0.35, gain: 0.14, minor: true });
    iris(CUT.soldier); k.play('whoosh', w(11, 'soldier') - 0.45, { dur: 0.4, gain: 0.4 }); k.play('stamp', w(11, 'soldier') - 0.05, { gain: 0.85 }); k.play('impact', w(11, 'soldier') - 0.04, { gain: 0.55 }); k.play('success', w(11, 'soldier') + 0.35, { gain: 0.22 });
    wipe(CUT.priv); k.play('stamp', w(12, 'private') - 0.08, { gain: 0.6 }); k.play('pop', w(12, 'wojtek') - 0.08, { f: 700, gain: 0.45 }); k.play('typing', w(12, 'service') - 0.05, { dur: 0.6, gain: 0.35 });
    wipe(CUT.cassino); k.play('thud', CUT.cassino + 0.1, { f: 55, gain: 0.45 }); k.play('stamp', w(13, '1944') - 0.08, { gain: 0.55 }); k.play('thud', w(13, 'cassino'), { f: 50, gain: 0.4 });
    k.play('roller', CUT.crates, { dur: 0.8, gain: 0.25 }); [0, 0.8, 1.6, 2.4, 3.2].forEach((d) => k.play('thud', CUT.crates + 0.3 + d, { f: 120, gain: 0.3, minor: true })); k.play('press', w(14, 'crates'), { gain: 0.4 }); k.play('tock', w(14, 'shells'), { f: 500, gain: 0.45 });
    iris(CUT.lbs); k.play('riser', CUT.lbs + 0.2, { dur: 1.0, gain: 0.25 }); k.play('impact', w(15, 'hundred') - 0.1, { gain: 0.6 }); k.play('ding', w(15, 'pounds'), { f: 'C6', gain: 0.2 });
    iris(CUT.badge); k.play('stamp', w(16, 'badge') - 0.08, { gain: 0.55 }); k.play('sparkle', w(16, 'shell') - 0.15, { n: 3, gain: 0.3 });
    wipe(CUT.corp); k.play('powerup', w(17, 'corporal') - 0.15, { gain: 0.2 }); k.play('impact', w(17, 'corporal') - 0.05, { gain: 0.45 });
    wipe(CUT.zoo); k.play('pop', w(18, 'scottish') - 0.08, { f: 600, gain: 0.4 }); k.play('pop', w(18, 'zoo') - 0.08, { f: 760, gain: 0.4 });
    k.play('pop', w(19, 'perked') - 0.05, { f: 1100, gain: 0.5 }); k.play('ding', w(19, 'spoke') - 0.1, { f: 'E6', gain: 0.2 }); k.play('jump', w(19, 'perked'), { gain: 0.2 });
    iris(CUT.end); k.play('pop', w(20, 'mascot') - 0.08, { f: 620, gain: 0.5 }); k.play('pop', w(20, 'soldier') - 0.08, { f: 820, gain: 0.5 });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.__CUT = CUT;
})();
