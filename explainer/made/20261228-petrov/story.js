// ===== Flat-Vector Science (Cold War bunker palette: slate night blue, concrete grey, console olive-grey, cream paper, muted brick-red alarm,
// dull amber lamps, sea-teal map screen with sand USA and brick USSR; flat shapes, one hard shade, long drop shadows; serious faces; no neon, no glow),
// vertical 1080x1920: "How did 1 man stop a nuclear war in 1983?" The 1983 Soviet nuclear false alarm (Wikipedia: 26 Sep 1983, shortly after midnight,
// Serpukhov-15 near Moscow, Oko satellites reported one ICBM from the US then four more; Lt Col Stanislav Petrov judged it a false alarm because a US first
// strike would be hundreds of missiles and ground radar showed nothing; cause: sunlight on high-altitude clouds; no reward, reprimanded for paperwork;
// public in 1998 (Votintsev). History.com: siren, red 'LAUNCH'; Podvig: Petrov could not launch or stop a launch himself). Map: world-atlas 110m (polar).
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2;
  try { ['700 40px "Fredoka"', '600 40px "Fredoka"', '700 40px "Caveat"'].forEach((f) => document.fonts.load(f, 'AaZz09!?%:-=×,–')); } catch (e) { /* render anyway */ }
  const P = [{"s":0.25,"e":5.04,"text":"Five American nukes on your screen. You have minutes. Do you sound the alarm?","words":[["five",0.25],["american",0.56],["nukes",1.19],["on",1.58],["your",1.74],["screen",2.05],["you",2.53],["have",2.76],["minutes",3.07],["do",3.62],["you",3.78],["sound",4.02],["the",4.41],["alarm",4.64]]},{"s":5.5,"e":8.93,"text":"Midnight, September 26th, 1983.","words":[["midnight",5.5],["september",6.6],["26th",7.83],["1983",8.38]]},{"s":9.25,"e":10.85,"text":"A secret bunker near Moscow.","words":[["a",9.25],["secret",9.32],["bunker",9.73],["near",10.15],["moscow",10.43]]},{"s":11.44,"e":13.26,"text":"Stanislav Petrov is on duty.","words":[["stanislav",11.44],["petrov",12.16],["is",12.63],["on",12.79],["duty",12.95]]},{"s":13.56,"e":18.11,"text":"Weeks earlier, the Soviets shot down a passenger jet. Everyone's on edge.","words":[["weeks",13.56],["earlier",13.95],["the",14.5],["soviets",14.74],["shot",15.29],["down",15.6],["a",15.92],["passenger",15.99],["jet",16.7],["everyones",16.94],["on",17.64],["edge",17.8]]},{"s":18.27,"e":20.42,"text":"Then the siren. Red letters: LAUNCH.","words":[["then",18.27],["the",18.58],["siren",18.81],["red",19.19],["letters",19.42],["launch",19.96]]},{"s":20.54,"e":22.03,"text":"One missile, from America.","words":[["one",20.54],["missile",20.75],["from",21.25],["america",21.53]]},{"s":22.21,"e":23.84,"text":"Then another. And another. Five.","words":[["then",22.21],["another",22.47],["and",22.93],["another",23.13],["five",23.58]]},{"s":23.96,"e":26.22,"text":"Report an attack, and it goes up the chain.","words":[["report",23.96],["an",24.37],["attack",24.51],["and",24.92],["it",25.12],["goes",25.26],["up",25.53],["the",25.67],["chain",25.88]]},{"s":27.05,"e":28.22,"text":"But Petrov frowns.","words":[["but",27.05],["petrov",27.28],["frowns",27.75]]},{"s":28.49,"e":30.13,"text":"Why start a war with only five?","words":[["why",28.49],["start",28.7],["a",29.04],["war",29.1],["with",29.31],["only",29.58],["five",29.85]]},{"s":30.65,"e":32.5,"text":"A real first strike would be hundreds.","words":[["a",30.65],["real",30.71],["first",30.95],["strike",31.25],["would",31.61],["be",31.9],["hundreds",32.02]]},{"s":32.67,"e":34.43,"text":"And the ground radar? Nothing.","words":[["and",32.67],["the",32.89],["ground",33.11],["radar",33.55],["nothing",33.92]]},{"s":34.93,"e":37.83,"text":"So he picks up the phone and says: false alarm.","words":[["so",34.93],["he",35.09],["picks",35.25],["up",35.65],["the",35.82],["phone",36.06],["and",36.46],["says",36.7],["false",37.02],["alarm",37.43]]},{"s":38.72,"e":39.39,"text":"He waits.","words":[["he",38.72],["waits",38.91]]},{"s":39.61,"e":41.36,"text":"Minutes pass. No explosions.","words":[["minutes",39.61],["pass",40.14],["no",40.45],["explosions",40.6]]},{"s":41.93,"e":42.74,"text":"He was right!","words":[["he",41.93],["was",42.09],["right",42.33]]},{"s":43.0,"e":45.63,"text":"Sunlight on high clouds had fooled the satellite.","words":[["sunlight",43.0],["on",43.51],["high",43.64],["clouds",43.9],["had",44.28],["fooled",44.47],["the",44.86],["satellite",45.05]]},{"s":46.47,"e":47.59,"text":"His reward at the time?","words":[["his",46.47],["reward",46.65],["at",47.03],["the",47.15],["time",47.34]]},{"s":47.95,"e":49.9,"text":"A telling-off. For messy paperwork.","words":[["a",47.95],["tellingoff",48.02],["for",48.72],["messy",48.92],["paperwork",49.27]]},{"s":50.44,"e":53.61,"text":"He couldn't fire anything. But his call stopped the alarm.","words":[["he",50.44],["couldnt",50.58],["fire",51.06],["anything",51.34],["but",51.89],["his",52.09],["call",52.3],["stopped",52.58],["the",53.06],["alarm",53.26]]},{"s":54.15,"e":58.68,"text":"Five missiles. No radar. Do you report it, or call it a false alarm?","words":[["five",54.15],["missiles",54.51],["no",55.22],["radar",55.4],["do",55.84],["you",56.02],["report",56.28],["it",56.82],["or",56.99],["call",57.17],["it",57.53],["a",57.7],["false",57.79],["alarm",58.24]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  const CUT = {
    date: P[1].s - 0.15, bunker: P[2].s - 0.12, petrov: P[3].s - 0.1, siren: P[5].s - 0.1, launch: w(5, 'red') - 0.1, one: P[6].s - 0.1, five: P[7].s - 0.1,
    jet: P[4].s - 0.1, edge: w(4, 'everyones') - 0.1, chain: P[8].s - 0.12, frown: P[9].s - 0.3, only: P[10].s - 0.1, hundreds: P[11].s - 0.1, radar: P[12].s - 0.1,
    phone: P[13].s - 0.25, wait: P[14].s - 0.2, minutes: P[15].s - 0.1, calm: w(15, 'no') - 0.1, right: P[16].s - 0.15, sun: P[17].s - 0.1, reward: P[18].s - 0.2,
    scold: P[19].s - 0.08, chainB: P[20].s - 0.15, stop: w(20, 'but') - 0.1, end: P[21].s - 0.15, loop: DURATION - 0.55,
  };
  const ph = (t, a, b) => H.clamp((t - a) / (b - a));
  const EO = (t, a, b) => H.ease.out(ph(t, a, b));
  const EI = (t, a, b) => H.ease.inOut(ph(t, a, b));
  const pop = (t, a, d = 0.28) => (t <= a ? 0 : H.ease.back(ph(t, a, a + d)));
  const C = {
    ink: '#22262e', white: '#ffffff', cream: '#efe5cf', paper: '#ece0c6', paperD: '#d2c3a3',
    nightT: '#1d2534', nightB: '#3c4862', wall: '#3b4757', wallL: '#4b5869', wallD: '#2d3744', floor: '#2a313b',
    panel: '#5c6656', panelD: '#465040', panelL: '#737d69', steel: '#8a929a', steelD: '#646c75', concrete: '#7c8288', concreteD: '#5f656b',
    screen: '#2c4646', screenL: '#4c6862', land: '#6c867c', us: '#c9b37a', su: '#a14b3d', grat: 'rgba(160,190,180,0.22)',
    alarm: '#c04a3b', alarmD: '#8c3329', amber: '#e0a84a', amberD: '#b8822f', lampOff: '#4f4a40', green: '#7fa27a',
    uni: '#6a6f58', uniD: '#50553f', uniL: '#80856c', gold: '#c9a24c', shirt: '#d9d2bc', tie: '#3e4232',
    skin: '#e2b593', skinD: '#c4916c', hair: '#3a3029', grey: '#8d8a86', mouth: '#8e4a4c', sweat: '#bfe0ea',
    forest: '#233029', forestL: '#2f3f36', sky: '#141b28', star: '#e9e3d0', gen: '#5b6b5a', genD: '#44513f', red: '#9e3a30',
  };
  const rr = (ctx, x, y, a, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, a, h, r); };
  const fillRR = (ctx, x, y, a, h, r, col) => { rr(ctx, x, y, a, h, r); ctx.fillStyle = col; ctx.fill(); };
  const circle = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const ell = (ctx, x, y, rx, ry, rot, col) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
  const poly = (ctx, pts, col) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  const line = (ctx, pts, lw, col, cap = 'round') => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.stroke(); };
  const at = (ctx, x, y, s, r, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r || 0); if (Array.isArray(s)) ctx.scale(s[0], s[1]); else ctx.scale(s, s); fn(); ctx.restore(); };
  const longShadow = (ctx, fn, len = 24, col = 'rgba(20,24,30,0.16)') => { for (let i = len; i > 0; i -= 3) { ctx.save(); ctx.translate(i * 0.8, i); fn(col); ctx.restore(); } fn(null); };
  const font = (size, wt = 700, fam = 'Fredoka') => `${wt} ${size}px "${fam}"`;
  const text = (ctx, s, x, y, size, col, align = 'center', fam) => { ctx.save(); ctx.font = font(size, 700, fam); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  const measure = (ctx, s, size, fam) => { ctx.save(); ctx.font = font(size, 700, fam); const m = ctx.measureText(s).width; ctx.restore(); return m; };
  const pill = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; let size = o.size || 64; while (measure(ctx, s, size) + size * 1.2 > W - 80) size -= 2; const wd = measure(ctx, s, size) + size * 1.2, h = size * 1.6;
    x = H.clamp(x, wd / 2 + 40, W - wd / 2 - 40);
    at(ctx, x, y, k, o.rot || 0, () => { longShadow(ctx, (c) => fillRR(ctx, -wd / 2, -h / 2, wd, h, h / 2, c || o.bg || C.cream), 15); text(ctx, s, 0, 4, size, o.col || C.ink); }); };
  const chip = (ctx, s, x, y, k, o = {}) => { if (k <= 0.01) return; const r = o.r || 60; at(ctx, x, y, k, o.rot || 0, () => { circle(ctx, 6, 10, r, 'rgba(20,24,30,0.3)'); circle(ctx, 0, 0, r, o.bg || C.amber); text(ctx, String(s), 0, 4, r * (o.fs || 1.0), o.col || C.ink); }); };
  const cam = (ctx, t, a, b, o = {}) => { const u = EI(t, a, b); let z = H.lerp(o.z0 ?? 1.02, o.z1 ?? 1.1, u); let sh = 0; (o.punch || []).forEach((p) => { const k = EO(t, p - 0.04, p + 0.14) * (1 - 0.7 * ph(t, p + 0.3, p + 1)); z *= 1 + (o.pk || 0.06) * k; sh += (t > p - 0.04 && t < p + 0.3) ? (1 - ph(t, p, p + 0.3)) : 0; });
    const cx = o.cx ?? 540, cy = o.cy ?? 900, shx = sh * Math.sin(t * 90) * (o.shake || 0), shy = sh * Math.cos(t * 77) * (o.shake || 0);
    ctx.translate(cx + H.lerp(0, o.dx || 0, u) + Math.sin(t * 1.3) * 8 + shx, cy + H.lerp(0, o.dy || 0, u) + Math.cos(t * 1.1) * 7 + shy); ctx.rotate(Math.sin(t * 0.8) * 0.006 + H.lerp(o.r0 || 0, o.r1 ?? (o.r0 || 0), u)); ctx.scale(z, z); ctx.translate(-cx, -cy); };
  const grad = (ctx, c0, c1, y0 = 0, y1 = HH) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, HH + 1400); };
  const band = (ctx, c0, c1, y0, y1) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-700, y0, W + 1400, y1 - y0); };
  function stamp(ctx, s, x, y, k, rot = -0.1, col = C.alarm, size = 96) { if (k <= 0.01) return; const sc = 1 + 1.2 * (1 - Math.min(1, k)); at(ctx, x, y, sc, rot, () => { ctx.globalAlpha = Math.min(1, k) * 0.94; ctx.font = font(size); const wd = ctx.measureText(s).width + 70, h = size * 1.5;
    fillRR(ctx, -wd / 2, -h / 2, wd, h, 18, 'rgba(239,229,207,0.9)'); ctx.lineWidth = 12; ctx.strokeStyle = col; rr(ctx, -wd / 2, -h / 2, wd, h, 18); ctx.stroke(); text(ctx, s, 0, 6, size, col); ctx.globalAlpha = 1; }); }

  // ---------- the map screen (polar view, world-atlas 110m) ----------
  const M = window.PMAP, PL = new Path2D(M.land), PU = new Path2D(M.us), PS = new Path2D(M.su), PG = new Path2D(M.grat);
  const SRC = [M.pts.mt, M.pts.nd, M.pts.wy, [520, 800], [420, 800]];
  const DST = [M.pts.moscow, [470, 300], M.pts.urals, [700, 380], [390, 330]];
  const arcPt = (i, u) => { const a = SRC[i], b = DST[i], c = [[520, 470], [470, 500], [560, 520], [640, 520], [380, 500]][i]; const v = 1 - u; return [v * v * a[0] + 2 * v * u * c[0] + u * u * b[0], v * v * a[1] + 2 * v * u * c[1] + u * u * b[1]]; };
  const BIG = (() => { const r = H.rng('big'), o = []; for (let i = 0; i < 260; i++) o.push([[r.range(390, 600), r.range(730, 860)], [r.range(420, 760), r.range(250, 420)], r.range(-80, 80), r()]); return o; })();
  // o.arcs: array of launch times (or progress overrides); o.cap max progress
  function mapScreen(ctx, cx, cy, R, t, o = {}) {
    const s = R / 430;
    at(ctx, cx, cy, s, 0, () => {
      ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 430, 0, TAU); ctx.clip();
      ctx.fillStyle = C.screen; ctx.fillRect(-450, -450, 900, 900);
      ctx.translate(-500, -500);
      ctx.strokeStyle = C.grat; ctx.lineWidth = 3; ctx.stroke(PG);
      ctx.fillStyle = C.land; ctx.fill(PL); ctx.fillStyle = C.us; ctx.fill(PU); ctx.fillStyle = o.suCol || C.su; ctx.fill(PS);
      // scan line sweeping slowly (dull, no glow)
      const sy = 70 + ((t * 160) % 860); ctx.fillStyle = 'rgba(230,240,225,0.06)'; ctx.fillRect(0, sy, 1000, 26);
      if (o.big) { const kb = o.big; BIG.forEach(([a, b, bend, d], i) => { if (d > kb) return; const c = [480 + bend, 520]; const pts = []; for (let j = 0; j <= 12; j++) { const u = j / 12 * 0.55, v = 1 - u; pts.push([v * v * a[0] + 2 * v * u * c[0] + u * u * b[0], v * v * a[1] + 2 * v * u * c[1] + u * u * b[1]]); } line(ctx, pts, 3, 'rgba(239,229,207,0.35)'); circle(ctx, pts[12][0], pts[12][1], 5, 'rgba(239,229,207,0.6)'); }); }
      (o.arcs || []).forEach((t0, i) => { if (t0 == null || t < t0) return; const u = Math.min(o.cap ?? 0.7, (t - t0) * 0.5 + 0.08); const pts = []; for (let j = 0; j <= 24; j++) pts.push(arcPt(i, u * j / 24));
        line(ctx, pts, 9, C.alarmD); line(ctx, pts, 4.5, C.cream); const [hx, hy] = arcPt(i, u), [px, py] = arcPt(i, Math.max(0, u - 0.02)), ang = Math.atan2(hy - py, hx - px);
        const k = pop(t, t0, 0.3); at(ctx, hx, hy, 1.3 * k, ang, () => { poly(ctx, [[22, 0], [-14, -11], [-8, 0], [-14, 11]], C.alarm); circle(ctx, -14, 0, 5, C.amber); });
        const ls = SRC[i], kr = 1 - ph(t, t0, t0 + 0.9); if (kr > 0) { ctx.beginPath(); ctx.arc(ls[0], ls[1], 18 + 50 * (1 - kr), 0, TAU); ctx.lineWidth = 5; ctx.strokeStyle = `rgba(192,74,59,${kr})`; ctx.stroke(); } circle(ctx, ls[0], ls[1], 7, C.alarm); });
      ctx.restore();
      // bezel
      ctx.beginPath(); ctx.arc(0, 0, 430, 0, TAU); ctx.lineWidth = 26; ctx.strokeStyle = C.steelD; ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 446, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
    });
  }
  // wall: the big map screen in its frame, the LAUNCH light box below
  function bunkerWall(ctx, t, o = {}) {
    grad(ctx, C.wallD, C.wall, 0, HH);
    for (let i = 0; i < 8; i++) fillRR(ctx, -40 + i * 150, 120, 8, 1200, 4, 'rgba(0,0,0,0.13)');
    longShadow(ctx, (c) => fillRR(ctx, 50, 190, 980, 1010, 40, c || C.panelD), 18);
    fillRR(ctx, 70, 210, 940, 970, 34, C.panel);
    mapScreen(ctx, 540, 650, 410, t, o);
    lightBox(ctx, 540, 1110, o.lit ?? 0, t);
  }
  function lightBox(ctx, x, y, lit, t) { const on = lit > 0 && Math.sin(t * 9) > -0.6; at(ctx, x, y, 1, 0, () => { fillRR(ctx, -260, -46, 520, 92, 14, C.ink); fillRR(ctx, -250, -38, 500, 76, 10, on ? C.alarm : C.lampOff); text(ctx, 'LAUNCH', 0, 4, 64, on ? C.cream : 'rgba(239,229,207,0.25)'); }); }
  // operator console seen from behind/side, top edge at y
  const LAMPS = (() => { const r = H.rng('lamps'), o = []; for (let i = 0; i < 26; i++) o.push([r.range(0, 1), r.range(0, 1), r() < 0.25, r() * 10]); return o; })();
  function consoleDesk(ctx, y, t, o = {}) {
    poly(ctx, [[-200, y], [1280, y], [1280, y + 70], [-200, y + 70]], C.panelL);
    fillRR(ctx, -200, y + 70, 1480, 1200, 0, C.panel); fillRR(ctx, -200, y + 70, 1480, 18, 0, C.panelD);
    LAMPS.forEach(([a, b, red, ph0], i) => { const x = 40 + a * 1000, yy = y + 130 + b * 200; const blink = Math.sin(t * (2 + ph0 * 0.3) + ph0) > 0.2; const alarm = o.alarm && red;
      fillRR(ctx, x - 22, yy - 14, 44, 28, 6, C.panelD); circle(ctx, x, yy, 11, alarm ? (Math.sin(t * 10 + i) > 0 ? C.alarm : C.alarmD) : blink ? (red ? C.amber : C.green) : C.lampOff); });
    for (let i = 0; i < 6; i++) fillRR(ctx, 80 + i * 160, y + 380, 110, 50, 10, C.panelD);
  }
  // red phone (base on the desk); lift = receiver in the hand
  function phoneBase(ctx, x, y, s, lifted) { at(ctx, x, y, s, 0, () => { poly(ctx, [[-90, 0], [90, 0], [70, -70], [-70, -70]], C.red); fillRR(ctx, -40, -60, 80, 40, 10, C.ink); for (let i = 0; i < 6; i++) circle(ctx, Math.cos(i) * 22, -40 + Math.sin(i) * 12, 5, C.cream); if (!lifted) receiver(ctx, 0, -86, 1, 0); }); }
  function receiver(ctx, x, y, s, r) { at(ctx, x, y, s, r, () => { fillRR(ctx, -95, -16, 190, 32, 14, C.red); ell(ctx, -88, 6, 30, 20, 0, C.red); ell(ctx, 88, 6, 30, 20, 0, C.red); fillRR(ctx, -60, -12, 120, 8, 4, 'rgba(255,255,255,0.18)'); }); }

  // ---------- Petrov rig (feet at origin, faces +x, 3/4 view; Soviet Air Defence officer's tunic) ----------
  const SH = { f: [34, -452], b: [-26, -458] }, L1 = 125, L2 = 115;
  const armPts = (sx, sy, a1, a2) => { const ex = sx + Math.sin(a1) * L1, ey = sy + Math.cos(a1) * L1; return [[sx, sy], [ex, ey], [ex + Math.sin(a2) * L2, ey + Math.cos(a2) * L2]]; };
  const ik = (sx, sy, tx, ty, bend) => { const dx = tx - sx, dy = ty - sy, d = Math.min(L1 + L2 - 1, Math.max(Math.abs(L1 - L2) + 1, Math.hypot(dx, dy))), base = Math.atan2(dx, dy), al = Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)), a1 = base + bend * al, ex = sx + Math.sin(a1) * L1, ey = sy + Math.cos(a1) * L1; return [a1, Math.atan2(tx - ex, ty - ey)]; };
  function handOf(x, y, s, flip, a1, a2, by = 0, front = true) { const [sx, sy] = front ? SH.f : SH.b, p = armPts(sx, sy + by, a1, a2)[2]; return [x + (flip ? -1 : 1) * p[0] * s, y + p[1] * s]; }
  function man(ctx, x, y, s, t, o = {}) {
    const sd = o.seed || 0, tun = o.tun || C.uni, tunD = o.tunD || C.uniD, skin = C.skin, skinD = C.skinD;
    at(ctx, x, y, [s * (o.flip ? -1 : 1), s], 0, () => {
      const br = Math.sin(t * 2.3 + sd) * (o.breath ?? 4), sit = o.pose === 'sit', by = (sit ? 120 : 0) + br * 0.5 + (o.by || 0);
      if (!o.noShadow) ell(ctx, 10, 4, 150, 18, 0, 'rgba(20,24,30,0.22)');
      if (!o.noLegs) { const legs = sit ? [[1.45, 0.05], [1.5, 0.1]] : o.walk != null ? (() => { const p = o.walk; return [[Math.sin(p) * 0.4, Math.sin(p) * 0.4 - Math.max(0, Math.cos(p)) * 0.5], [-Math.sin(p) * 0.4, -Math.sin(p) * 0.4 - Math.max(0, -Math.cos(p)) * 0.5]]; })() : [[0.06, -0.02], [-0.05, 0.02]];
        legs.slice().reverse().forEach(([a, b], i) => { const hx = i ? 22 : -18, hy = -262 + by, kx = hx + Math.sin(a) * 140, ky = hy + Math.cos(a) * 140, fx = kx + Math.sin(b) * 130, fy = ky + Math.cos(b) * 130, d = i === 0;
          line(ctx, [[hx, hy], [kx, ky]], 60, d ? tunD : C.uniD); line(ctx, [[kx, ky], [fx, fy]], 52, d ? '#3b3f33' : C.uniD); ell(ctx, fx + 22, fy + 4, 46, 21, 0, C.ink); }); }
      const aB = o.armB || [-0.12 + Math.sin(t * 1.9 + sd) * 0.04, -0.05], aF = o.handF ? ik(SH.f[0], SH.f[1] + by, o.handF[0], o.handF[1] + by, o.bend ?? 1) : (o.armF || [0.14 + Math.sin(t * 2.1 + sd) * 0.04, 0.06]);
      const drawArm = (sx, sy, a, col) => { const pts = armPts(sx, sy, a[0], a[1]); line(ctx, pts.slice(0, 2), 46, col); line(ctx, pts.slice(1), 42, col); circle(ctx, pts[2][0], pts[2][1] + 2, 23, skin); return pts[2]; };
      const hb = drawArm(SH.b[0], SH.b[1] + by, aB, tunD); if (o.itemB) at(ctx, hb[0], hb[1], 1, 0, () => o.itemB(ctx));
      // torso: tunic, open collar with shirt and tie, belt, shoulder boards
      fillRR(ctx, -82, -486 + by, 164, 236, 54, tun); fillRR(ctx, 70 - 164, -486 + by, 40, 236, [54, 0, 0, 54], tunD);
      poly(ctx, [[-16, -492 + by], [40, -492 + by], [12, -410 + by]], C.shirt); poly(ctx, [[4, -480 + by], [20, -480 + by], [18, -416 + by], [12, -404 + by], [6, -416 + by]], C.tie);
      [-440, -380, -320].forEach((yy) => circle(ctx, 28, yy + by, 6, C.gold)); fillRR(ctx, -84, -284 + by, 168, 24, 8, '#3f3a2e'); fillRR(ctx, -12, -288 + by, 26, 32, 6, C.gold);
      fillRR(ctx, -78, -490 + by, 52, 18, 6, C.gold); fillRR(ctx, 22, -490 + by, 52, 18, 6, C.gold); [[-52, -481], [48, -481]].forEach(([sx2, sy2]) => { line(ctx, [[sx2 - 20, sy2 + by], [sx2 + 20, sy2 + by]], 3, C.alarmD); });
      if (o.medal) { fillRR(ctx, -56, -430 + by, 40, 14, 3, C.alarm); circle(ctx, -36, -404 + by, 12, C.gold); }
      fillRR(ctx, -20, -526 + by, 40, 40, 12, skinD);
      // head
      const hy = -574 + by + (o.headY || 0), tilt = (o.tilt || 0) + Math.sin(t * 1.6 + sd) * 0.025;
      at(ctx, 8, hy, 1, tilt, () => {
        ell(ctx, -44, 6, 14, 20, 0, skinD); ell(ctx, 0, 4, 64, 74, 0, skin); ell(ctx, 4, 56, 50, 22, 0, skin); // fuller jaw
        // hair combed back, grey at the temple
        ctx.beginPath(); ctx.moveTo(-64, 10); ctx.quadraticCurveTo(-70, -66, 0, -74); ctx.quadraticCurveTo(52, -78, 66, -40); ctx.quadraticCurveTo(30, -56, -10, -44); ctx.quadraticCurveTo(-40, -30, -46, 6); ctx.closePath(); ctx.fillStyle = o.hairC || C.hair; ctx.fill();
        ell(ctx, -48, -8, 10, 22, 0.1, C.grey);
        const lx = o.lookX ?? 3, ly = o.lookY ?? 0, blink = (t + sd * 0.83) % 3.1 < 0.12, wide = o.wide;
        [[16, -8], [46, -8]].forEach(([ex, ey]) => { if (blink || o.closed) line(ctx, [[ex - 9, ey], [ex + 9, ey]], 6, C.ink); else if (wide) { circle(ctx, ex, ey, 14, C.white); circle(ctx, ex + lx, ey + ly, 7.5, C.ink); } else { circle(ctx, ex + lx * 0.6, ey + ly * 0.6, 8, C.ink); circle(ctx, ex + 2 + lx * 0.6, ey - 3 + ly * 0.6, 2.5, C.white); } });
        const bw = o.brow || 'calm'; [[16, -32], [46, -32]].forEach(([bx, byy], j) => { const r2 = bw === 'sad' ? (j ? 0.25 : -0.25) : bw === 'angry' ? (j ? -0.32 : 0.32) : 0; const lift = bw === 'up' ? -9 : bw === 'angry' ? 4 : 0;
          at(ctx, bx, byy + lift, 1, r2, () => line(ctx, [[-12, 0], [12, 0]], 7, C.hair)); });
        ell(ctx, 62, 16, 13, 12, 0.2, skinD);
        if (bw === 'angry') line(ctx, [[28, -24], [32, -14]], 3, skinD);
        const m = o.mouth || 'calm';
        if (m === 'o') { ell(ctx, 42, 48, 10, 13, 0, C.mouth); }
        else if (m === 'talk') { const op = Math.abs(Math.sin(t * 13)); ell(ctx, 42, 46, 12, 4 + 10 * op, 0, C.mouth); }
        else if (m === 'smile') { ctx.beginPath(); ctx.arc(40, 34, 17, 0.25, Math.PI - 0.45); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; ctx.stroke(); }
        else if (m === 'frown') { ctx.beginPath(); ctx.arc(40, 60, 14, Math.PI + 0.5, -0.5); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); }
        else if (m === 'tight') line(ctx, [[32, 46], [50, 44]], 6, C.ink);
        else line(ctx, [[30, 44], [52, 44]], 6, C.ink);
        if (o.sweat) { const u = (t * 0.6) % 1; at(ctx, -28, -40 + u * 60, 1, 0, () => { ctx.globalAlpha = 1 - u * 0.6; poly(ctx, [[0, -14], [9, 4], [-9, 4]], C.sweat); circle(ctx, 0, 6, 9, C.sweat); ctx.globalAlpha = 1; }); }
        if (o.cap) { fillRR(ctx, -70, -100, 140, 50, 22, C.uniD); fillRR(ctx, -70, -60, 140, 16, 6, C.alarmD); poly(ctx, [[24, -46], [100, -40], [94, -28], [20, -34]], C.ink); circle(ctx, 22, -76, 9, C.gold); }
      });
      const hf = drawArm(SH.f[0], SH.f[1] + by, aF, tun); if (o.itemF) at(ctx, hf[0], hf[1], 1, o.itemRot || 0, () => o.itemF(ctx));
    });
  }
  const PET = { seed: 0.4 };
  const OPT = { bend: 1 };

  // ---------- scenes ----------
  const S = {};
  // the opening picture: the alarm screen with five arcs, Petrov at his console looking up; also used for the end and the loop
  const HOOK_ARCS = [-3, -2.6, -2.2, -1.8, -1.4];
  function hookSet(ctx, t, o = {}) {
    bunkerWall(ctx, t, { arcs: HOOK_ARCS, lit: 1, suCol: C.su });
    consoleDesk(ctx, 1330, t, { alarm: true });
    man(ctx, 250, 1960, 1.8, t, { ...PET, pose: 'sit', lookX: 5, lookY: -6, wide: true, brow: o.brow || 'up', mouth: o.mouth || 'tight', sweat: true, armF: [0.55, 1.45 + Math.sin(t * 3) * 0.05], armB: [0.5, 1.4], noShadow: true, noLegs: true });
    consoleDesk(ctx, 1560, t, { alarm: true });
    phoneBase(ctx, 820, 1600, 1.0, false);
  }
  S.hook = (ctx, t) => {
    const c1 = w(0, 'nukes') - 0.08, c2 = w(0, 'you') - 0.08;
    if (t < c1) cam(ctx, t, -0.2, c1, { z0: 1.0, z1: 1.04, cy: 900 });
    else if (t < c2) cam(ctx, t, c1, c2, { z0: 1.55, z1: 1.68, cy: 640, cx: 560, punch: [c1 + 0.04], shake: 6 });
    else cam(ctx, t, c2, CUT.date, { z0: 1.7, z1: 1.85, cy: 1120, cx: 330, punch: [w(0, 'alarm') - 0.05] });
    hookSet(ctx, t);
    const k = 1 - EO(t, 1.5, 1.72); if (k > 0.01) { ctx.save(); ctx.setTransform(BASE); pill(ctx, 'WAR IN MINUTES?', 540, 290, k * (1 + 0.03 * Math.sin(t * 5)), { size: 92, bg: C.alarm, col: C.cream }); ctx.restore(); }
  };
  S.date = (ctx, t) => {
    grad(ctx, C.wallD, C.wall); const c1 = w(1, 'september') - 0.1;
    if (t < c1) cam(ctx, t, CUT.date, c1, { z0: 1.05, z1: 1.12, cy: 760 }); else cam(ctx, t, c1, CUT.bunker, { z0: 1.55, z1: 1.65, cy: 1450, punch: [w(1, '1983')] });
    // wall clock at midnight
    at(ctx, 540, 640, 1, 0, () => { longShadow(ctx, (c) => circle(ctx, 0, 0, 330, c || C.cream), 21); ctx.beginPath(); ctx.arc(0, 0, 330, 0, TAU); ctx.lineWidth = 28; ctx.strokeStyle = C.steelD; ctx.stroke();
      for (let i = 0; i < 60; i++) { const a = i / 60 * TAU, r0 = i % 5 ? 290 : 262; line(ctx, [[Math.sin(a) * r0, -Math.cos(a) * r0], [Math.sin(a) * 300, -Math.cos(a) * 300]], i % 5 ? 5 : 12, C.ink); }
      const sec = (t * 6) % 60, mn = 15 + (t - 4) / 60; [[mn / 60 * TAU, 240, 16], [(mn / 60 / 12) * TAU, 170, 22], [sec / 60 * TAU, 270, 5]].forEach(([a, l, lw], i) => line(ctx, [[0, 0], [Math.sin(a) * l, -Math.cos(a) * l]], lw, i === 2 ? C.alarm : C.ink)); circle(ctx, 0, 0, 20, C.ink);
      text(ctx, '00:15', 0, 120, 56, C.steelD); });
    // desk calendar
    const kc = pop(t, w(1, 'september') - 0.15, 0.3); at(ctx, 540, 1250, 0.9 + 0.1 * kc, -0.03, () => { longShadow(ctx, (c) => fillRR(ctx, -300, -230, 600, 460, 20, c || C.paper), 21);
      fillRR(ctx, -300, -230, 600, 120, [20, 20, 0, 0], C.alarm); text(ctx, 'SEPTEMBER', 0, -168, 72, C.cream); text(ctx, '26', 0, 30, 220, C.ink);
      const ky = pop(t, w(1, '1983') - 0.1, 0.3); text(ctx, '1983', 0, 175, 80 * (0.7 + 0.3 * ky), C.alarmD); [-200, 200].forEach((x) => circle(ctx, x, -244, 16, C.steelD)); });
  };
  S.bunker = (ctx, t) => {
    grad(ctx, C.sky, C.nightB, 0, 1400); cam(ctx, t, CUT.bunker, CUT.petrov, { z0: 1.0, z1: 1.12, cy: 1000, dx: -20, punch: [w(2, 'moscow')] });
    const r = H.rng('st'); for (let i = 0; i < 60; i++) circle(ctx, r.range(-60, 1140), r.range(80, 1000), r.range(1.5, 3.5), `rgba(233,227,208,${0.35 + 0.35 * Math.sin(t * 2 + i)})`);
    circle(ctx, 860, 330, 70, '#d9d3c0'); circle(ctx, 838, 316, 62, C.sky);
    // dish antennas turning slowly on the hill
    [[230, 900, 1.0], [860, 950, 0.8]].forEach(([x, y, s], i) => at(ctx, x, y, s, 0, () => { fillRR(ctx, -14, -10, 28, 160, 6, C.steelD); at(ctx, 0, -10, 1, -0.5 + Math.sin(t * 0.6 + i) * 0.25, () => { ell(ctx, 0, 0, 120, 46, 0, C.steel); ell(ctx, 0, 6, 104, 34, 0, C.steelD); line(ctx, [[0, 0], [0, -90]], 8, C.steel); circle(ctx, 0, -90, 12, C.steel); }); }));
    poly(ctx, [[-400, 1100], [200, 930], [700, 1000], [1500, 900], [1500, 2100], [-400, 2100]], C.forestL);
    for (let i = 0; i < 16; i++) { const x = -60 + i * 80, h = 140 + (i * 37) % 90, sw = Math.sin(t * 1.2 + i) * 4; poly(ctx, [[x - 50, 1120], [x + 50, 1120], [x + sw, 1120 - h]], C.forest); }
    // the bunker entrance
    at(ctx, 540, 1420, 1, 0, () => { longShadow(ctx, (c) => poly(ctx, [[-420, 0], [420, 0], [330, -330], [-330, -330]], c || C.concrete), 24); poly(ctx, [[-330, -330], [330, -330], [300, -370], [-300, -370]], C.concreteD);
      fillRR(ctx, -150, -260, 300, 260, [26, 26, 0, 0], C.ink); const lamp = 0.55 + 0.45 * (Math.sin(t * 7) > -0.3 ? 1 : 0); circle(ctx, 0, -300, 18, `rgba(224,168,74,${lamp})`); fillRR(ctx, -120, -230, 240, 230, [18, 18, 0, 0], C.wallD);
      fillRR(ctx, -14, -150, 28, 60, 6, C.steel); });
    band(ctx, C.concreteD, '#3e4349', 1420, 2100);
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'SERPUKHOV-15', 540, 300, pop(t, w(2, 'secret') - 0.1), { size: 82, bg: C.cream }); pill(ctx, 'NEAR MOSCOW', 540, 460, pop(t, w(2, 'moscow') - 0.1), { size: 56, bg: C.alarm, col: C.cream }); ctx.restore();
  };
  S.petrov = (ctx, t) => {
    grad(ctx, C.wallD, C.wall); cam(ctx, t, CUT.petrov, CUT.jet, { z0: 1.0, z1: 1.1, cy: 1100, cx: 480, punch: [w(3, 'petrov')] });
    fillRR(ctx, 640, 300, 420, 700, 30, C.panel); mapScreen(ctx, 850, 640, 180, t, {}); lightBox(ctx, 850, 900, 0, t);
    consoleDesk(ctx, 1380, t, {});
    man(ctx, 420, 1880, 1.6, t, { ...PET, pose: 'sit', lookX: 4, brow: 'calm', armF: [0.75, 1.9], armB: [0.5, 1.4], itemF: (c) => { fillRR(c, -26, -64, 52, 70, 12, C.cream); fillRR(c, -26, -64, 52, 14, 6, C.steel); for (let j = 0; j < 3; j++) { const u = ((t * 0.5 + j / 3) % 1); circle(c, Math.sin(u * 7 + j) * 10, -80 - u * 120, 8 + u * 10, `rgba(239,229,207,${(1 - u) * 0.4})`); } }, noShadow: true, noLegs: true });
    consoleDesk(ctx, 1600, t, {});
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'STANISLAV PETROV, 44', 540, 300, pop(t, w(3, 'stanislav') - 0.1), { size: 70, bg: C.cream }); pill(ctx, 'DUTY OFFICER', 540, 450, pop(t, w(3, 'duty') - 0.1), { size: 54, bg: C.uni, col: C.cream }); ctx.restore();
  };
  S.siren = (ctx, t) => {
    grad(ctx, '#2a2226', '#3d2c2c'); cam(ctx, t, CUT.siren, CUT.launch, { z0: 1.0, z1: 1.15, cy: 820, punch: [w(5, 'siren')], shake: 10, pk: 0.1 });
    // rotating beacon: a dome with a reflector turning inside, light sweeping the ceiling (flat wedge, no bloom)
    const a = t * 7; ctx.save(); ctx.globalAlpha = 0.22 + 0.12 * Math.max(0, Math.cos(a)); poly(ctx, [[540, 820], [540 + Math.cos(a) * 1600 - 300, 820 + Math.sin(a) * 500 - 900], [540 + Math.cos(a) * 1600 + 300, 820 + Math.sin(a) * 500 - 900]], C.alarm); ctx.restore();
    fillRR(ctx, 270, 1030, 540, 160, 24, C.steelD); fillRR(ctx, 180, 1170, 720, 80, 20, C.ink);
    at(ctx, 540, 860, 1.5, 0, () => { ctx.beginPath(); ctx.arc(0, 120, 200, Math.PI, 0); ctx.closePath(); ctx.fillStyle = C.alarmD; ctx.fill(); ctx.save(); ctx.clip(); const x = Math.cos(a) * 150; ell(ctx, x, 60, 70 * Math.abs(Math.sin(a)) + 20, 90, 0, C.alarm); ell(ctx, x * 0.9, 40, 30, 40, 0, '#e07a5f'); ctx.restore(); fillRR(ctx, -40, -100, 80, 30, 10, C.alarmD); });
    for (let i = 0; i < 3; i++) { const u = ((t * 1.6 + i / 3) % 1); ctx.beginPath(); ctx.arc(540, 900, 230 + u * 300, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 12 * (1 - u); ctx.strokeStyle = `rgba(239,229,207,${(1 - u) * 0.5})`; ctx.stroke(); }
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'SIREN', 540, 300, pop(t, w(5, 'siren') - 0.1), { size: 90, bg: C.cream }); ctx.restore();
  };
  S.launch = (ctx, t) => {
    grad(ctx, C.wallD, C.wall); cam(ctx, t, CUT.launch, CUT.one, { z0: 1.25, z1: 1.4, cy: 1110, punch: [w(5, 'launch')], shake: 8, pk: 0.12 });
    fillRR(ctx, 70, 210, 940, 970, 34, C.panel); mapScreen(ctx, 540, 650, 410, t, {}); lightBox(ctx, 540, 1110, t > w(5, 'launch') - 0.12 ? 1 : 0, t); consoleDesk(ctx, 1330, t, { alarm: t > w(5, 'launch') - 0.12 });
  };
  S.one = (ctx, t) => {
    grad(ctx, C.wallD, C.wall); cam(ctx, t, CUT.one, CUT.five, { z0: 1.6, z1: 1.75, cy: 760, cx: 520, punch: [w(6, 'missile')] });
    fillRR(ctx, 70, 210, 940, 970, 34, C.panel); mapScreen(ctx, 540, 650, 410, t, { arcs: [w(6, 'one') - 0.1] });
    ctx.save(); ctx.setTransform(BASE); chip(ctx, '1', 860, 1180, pop(t, w(6, 'one') - 0.1), { r: 110, fs: 1.3, bg: C.alarm, col: C.cream }); pill(ctx, 'FROM THE USA', 540, 300, pop(t, w(6, 'america') - 0.12), { size: 70, bg: C.us }); ctx.restore();
  };
  S.five = (ctx, t) => {
    grad(ctx, C.wallD, C.wall); const cf = w(7, 'five') - 0.1;
    if (t < cf) cam(ctx, t, CUT.five, cf, { z0: 1.45, z1: 1.55, cy: 700, cx: 540, punch: [w(7, 'another'), w(7, 'another', 1)] }); else cam(ctx, t, cf, CUT.chain, { z0: 1.0, z1: 1.06, cy: 900, punch: [cf + 0.1], shake: 8 });
    const ts = [CUT.one - 1.4, w(7, 'another') - 0.12, w(7, 'another', 1) - 0.12, w(7, 'five') - 0.2, w(7, 'five') - 0.08];
    fillRR(ctx, 70, 210, 940, 970, 34, C.panel); mapScreen(ctx, 540, 650, 410, t, { arcs: ts }); lightBox(ctx, 540, 1110, 1, t);
    consoleDesk(ctx, 1330, t, { alarm: true });
    const n = ts.filter((x) => t >= x).length;
    ctx.save(); ctx.setTransform(BASE); chip(ctx, String(n), 880, 1200, 0.9 + 0.1 * pop(t, ts[n - 1], 0.25), { r: 120, fs: 1.3, bg: C.alarm, col: C.cream }); ctx.restore();
  };
  S.jet = (ctx, t) => {
    grad(ctx, '#3a3530', '#5a4f44'); cam(ctx, t, CUT.jet, CUT.edge, { z0: 1.02, z1: 1.12, cy: 900, r0: -0.02, r1: 0.01, punch: [w(4, 'jet')] });
    at(ctx, 540, 930, 1, -0.04, () => { longShadow(ctx, (c) => fillRR(ctx, -420, -560, 840, 1120, 10, c || C.paper), 24);
      text(ctx, 'THE DAILY NEWS', 0, -480, 70, C.ink); line(ctx, [[-380, -430], [380, -430]], 6, C.ink); text(ctx, 'SEPTEMBER 2, 1983', 0, -395, 34, C.steelD);
      text(ctx, 'AIRLINER', 0, -300, 120, C.ink); text(ctx, 'SHOT DOWN', 0, -180, 120, C.ink);
      fillRR(ctx, -360, -100, 720, 400, 8, '#b9b3a3'); grad2(ctx);
      const u = ph(t, CUT.jet, CUT.edge); at(ctx, -120 + u * 120, 100, 1, -0.08, () => jetShape(ctx));
      for (let i = 0; i < 4; i++) line(ctx, [[-360, 350 + i * 40], [i === 3 ? 80 : 360, 350 + i * 40]], 12, 'rgba(34,38,46,0.35)');
      text(ctx, 'KOREAN AIR 007', 0, 520, 44, C.alarmD); });
    function grad2(c) { const g = c.createLinearGradient(0, -100, 0, 300); g.addColorStop(0, '#9fb0bd'); g.addColorStop(1, '#d9d4c6'); c.fillStyle = g; c.fillRect(-350, -90, 700, 380); }
    ctx.save(); ctx.setTransform(BASE); pill(ctx, '3 WEEKS EARLIER', 540, 300, pop(t, w(4, 'weeks') - 0.1), { size: 70, bg: C.cream }); ctx.restore();
  };
  function jetShape(ctx) { fillRR(ctx, -230, -26, 460, 52, 26, C.cream); poly(ctx, [[-30, 0], [70, 0], [-60, 150], [-110, 150]], '#d8d1bf'); poly(ctx, [[-30, 0], [70, 0], [-40, -110], [-80, -110]], '#cfc7b3'); poly(ctx, [[-200, -20], [-170, -20], [-230, -110], [-250, -110]], '#cfc7b3');
    for (let i = 0; i < 9; i++) circle(ctx, -150 + i * 38, -6, 7, C.steelD); fillRR(ctx, 190, -16, 30, 18, 8, C.steelD); }
  S.edge = (ctx, t) => {
    grad(ctx, C.nightT, C.nightB); cam(ctx, t, CUT.edge, CUT.siren, { z0: 1.0, z1: 1.1, cy: 950, punch: [w(4, 'edge')] });
    // two sides, flags, a tension gauge rising into the red
    const half = (x0, col, lab, star) => { fillRR(ctx, x0, 360, 470, 300, 18, col); if (star) { at(ctx, x0 + 90, 440, 1, 0, () => { poly(ctx, [...Array(10)].map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 18 : 42; return [Math.cos(a) * r, Math.sin(a) * r]; }), C.gold); }); }
      else { for (let i = 0; i < 7; i++) fillRR(ctx, x0, 360 + i * 43, 470, 21, 0, i % 2 ? C.cream : '#b0473c'); fillRR(ctx, x0, 360, 200, 150, [18, 0, 0, 0], '#3e4b6b'); }
      const wv = Math.sin(t * 3 + x0) * 4; ctx.save(); ctx.globalAlpha = 0.12; fillRR(ctx, x0, 360 + wv, 470, 300, 18, C.ink); ctx.restore(); text(ctx, lab, x0 + 235, 720, 52, C.cream); };
    at(ctx, 290, 560, 0.95, Math.PI, () => { ctx.translate(-560, -320); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.save(); ctx.translate(10, 14); ctx.fill(PS); ctx.restore(); ctx.fillStyle = C.su; ctx.fill(PS); });
    at(ctx, 800, 560, 1.6, 0, () => { ctx.translate(-505, -820); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.save(); ctx.translate(8, 10); ctx.fill(PU); ctx.restore(); ctx.fillStyle = C.us; ctx.fill(PU); });
    text(ctx, 'USSR', 290, 800, 64, C.cream); text(ctx, 'USA', 800, 800, 64, C.cream);
    for (let i = 0; i < 3; i++) { const u = ((t * 1.3 + i / 3) % 1); line(ctx, [[470 + u * 30, 560 - 40 + i * 40], [610 - u * 30, 560 - 40 + i * 40]], 8, `rgba(192,74,59,${0.3 + 0.5 * Math.sin(u * Math.PI)})`); }
    // gauge
    at(ctx, 540, 1250, 1, 0, () => { ctx.beginPath(); ctx.arc(0, 0, 330, Math.PI, 0); ctx.lineWidth = 70; ctx.strokeStyle = C.steelD; ctx.stroke();
      [[Math.PI, Math.PI * 1.45, C.green], [Math.PI * 1.45, Math.PI * 1.75, C.amber], [Math.PI * 1.75, Math.PI * 2, C.alarm]].forEach(([a0, a1, c]) => { ctx.beginPath(); ctx.arc(0, 0, 330, a0, a1); ctx.lineWidth = 54; ctx.strokeStyle = c; ctx.stroke(); });
      const v = EO(t, CUT.edge, w(4, 'edge') + 0.2), a = Math.PI + (0.25 + 0.68 * v) * Math.PI + Math.sin(t * 20) * 0.02 * v; line(ctx, [[0, 0], [Math.cos(a) * 290, Math.sin(a) * 290]], 18, C.ink); circle(ctx, 0, 0, 34, C.ink); text(ctx, 'TENSION', 0, 100, 60, C.cream); });
  };
  S.chain = (ctx, t) => {
    grad(ctx, C.wallD, C.wall); cam(ctx, t, CUT.chain, CUT.frown, { z0: 1.0, z1: 1.08, cy: 1000, dy: -60, punch: [w(8, 'chain')] });
    const steps = [[540, 1300, 'PETROV', C.uni], [540, 900, 'GENERALS', C.gen], [540, 500, 'THE KREMLIN', C.alarm]], ts = [CUT.chain, w(8, 'goes') - 0.1, w(8, 'chain') - 0.15];
    steps.forEach(([x, y, lab, col], i) => { const k = pop(t, ts[i] - 0.05, 0.3); if (k <= 0) return; at(ctx, x, y, k, 0, () => { longShadow(ctx, (c) => fillRR(ctx, -330, -120, 660, 240, 30, c || col), 18);
        if (i === 2) { at(ctx, -220, 0, 1, 0, () => { fillRR(ctx, -60, 0, 120, 60, 6, C.cream); ell(ctx, 0, -10, 46, 56, 0, C.gold); poly(ctx, [[-6, -64], [6, -64], [0, -110]], C.gold); poly(ctx, [...Array(10)].map((_, j) => { const a = -Math.PI / 2 + j * Math.PI / 5, r = j % 2 ? 7 : 16; return [Math.cos(a) * r, -118 + Math.sin(a) * r]; }), C.alarm); }); }
        else if (i === 1) { at(ctx, -220, 70, 0.32, 0, () => man(ctx, 0, 0, 1, t, { seed: 2, cap: true, noLegs: true, noShadow: true, brow: 'angry', mouth: 'calm', medal: true, tun: C.gen, tunD: C.genD })); }
        else { at(ctx, -220, 70, 0.32, 0, () => man(ctx, 0, 0, 1, t, { ...PET, noLegs: true, noShadow: true, wide: true, mouth: 'tight', armF: [2.6, 2.9] })); }
        text(ctx, lab, 60, 6, lab.length > 9 ? 62 : 72, C.cream); }); });
    // the warning travelling up
    [[1180, 1020, ts[1]], [780, 620, ts[2]]].forEach(([y0, y1, tt]) => { const u = EO(t, tt - 0.4, tt); if (u <= 0) return; line(ctx, [[540, y0], [540, H.lerp(y0, y1, u)]], 22, C.alarm); if (u > 0.95) poly(ctx, [[500, y1 + 10], [580, y1 + 10], [540, y1 - 40]], C.alarm); });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'UP THE CHAIN...', 540, 1130 + 0 * pop(t, w(8, 'report') - 0.1), { size: 70, bg: C.cream }); ctx.restore();
  };
  S.frown = (ctx, t) => {
    grad(ctx, C.wallD, C.wall); cam(ctx, t, CUT.frown, CUT.only, { z0: 2.05, z1: 2.25, cy: 1010, cx: 520, punch: [w(9, 'frowns')], pk: 0.05 });
    fillRR(ctx, 650, 380, 500, 640, 30, C.panel); mapScreen(ctx, 880, 700, 220, t, { arcs: HOOK_ARCS });
    const f = t > w(9, 'frowns') - 0.12;
    man(ctx, 470, 1900, 1.5, t, { ...PET, pose: 'sit', lookX: f ? 6 : 4, lookY: -3, brow: f ? 'angry' : 'up', mouth: f ? 'frown' : 'tight', sweat: !f, noShadow: true, noLegs: true, armF: [1.0, 1.4], armB: [1.0, 1.3] });
  };
  S.only = (ctx, t) => {
    grad(ctx, C.nightT, C.wall); cam(ctx, t, CUT.only, CUT.hundreds, { z0: 1.0, z1: 1.08, cy: 1000, punch: [w(10, 'five')] });
    man(ctx, 330, 1930, 1.4, t, { ...PET, lookX: 5, lookY: -6, brow: 'angry', mouth: 'calm', handF: [70, -500], bend: OPT.bend, armB: [-0.1, -0.05], noShadow: false });
    // thought bubble with five tiny missiles
    const kb = pop(t, CUT.only + 0.05, 0.35); at(ctx, 640, 700, kb, 0, () => { circle(ctx, -230, 380, 30, C.cream); circle(ctx, -170, 300, 44, C.cream); longShadow(ctx, (c) => ell(ctx, 0, 0, 380, 300, 0, c || C.cream), 18);
      for (let i = 0; i < 5; i++) { const k = pop(t, w(10, 'war') - 0.2 + i * 0.07, 0.25); at(ctx, -240 + i * 120, -60, k * 1.2, -0.6, () => { poly(ctx, [[40, 0], [-30, -16], [-20, 0], [-30, 16]], C.alarm); }); }
      text(ctx, t > w(10, 'five') - 0.1 ? 'ONLY 5?' : 'WAR?', 0, 140, 110, C.ink); });
  };
  S.hundreds = (ctx, t) => {
    grad(ctx, C.wallD, C.wall); cam(ctx, t, CUT.hundreds, CUT.radar, { z0: 1.05, z1: 1.14, cy: 800, punch: [w(11, 'hundreds')] });
    fillRR(ctx, 70, 210, 940, 970, 34, C.panel); const kb = EI(t, w(11, 'strike') - 0.3, w(11, 'hundreds') + 0.2);
    mapScreen(ctx, 540, 650, 410, t, { arcs: HOOK_ARCS, big: kb });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'SCREEN: 5', 280, 1290, 1, { size: 62, bg: C.alarm, col: C.cream }); pill(ctx, 'REAL ATTACK: 100s', 760, 1290, pop(t, w(11, 'hundreds') - 0.12), { size: 54, bg: C.cream });
    pill(ctx, 'A REAL FIRST STRIKE', 540, 300, pop(t, w(11, 'first') - 0.15), { size: 70, bg: C.cream }); ctx.restore();
  };
  S.radar = (ctx, t) => {
    grad(ctx, '#1f2a2a', '#30403f'); cam(ctx, t, CUT.radar, CUT.phone, { z0: 1.0, z1: 1.1, cy: 900, punch: [w(12, 'nothing')] });
    at(ctx, 540, 860, 1, 0, () => { longShadow(ctx, (c) => circle(ctx, 0, 0, 440, c || C.steelD), 21); circle(ctx, 0, 0, 400, C.screen);
      for (let i = 1; i <= 4; i++) { ctx.beginPath(); ctx.arc(0, 0, i * 100, 0, TAU); ctx.lineWidth = 3; ctx.strokeStyle = C.grat; ctx.stroke(); } line(ctx, [[-400, 0], [400, 0]], 3, C.grat); line(ctx, [[0, -400], [0, 400]], 3, C.grat);
      const a = t * 3; for (let j = 0; j < 14; j++) { const aa = a - j * 0.05; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 400, aa - 0.05, aa); ctx.closePath(); ctx.fillStyle = `rgba(160,200,170,${0.32 * (1 - j / 14)})`; ctx.fill(); }
      line(ctx, [[0, 0], [Math.cos(a) * 400, Math.sin(a) * 400]], 6, '#a8c8b0'); circle(ctx, 0, 0, 12, '#a8c8b0'); });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'GROUND RADAR', 540, 300, pop(t, w(12, 'ground') - 0.1), { size: 76, bg: C.cream });
    stamp(ctx, 'NOTHING', 540, 1300, EO(t, w(12, 'nothing') - 0.12, w(12, 'nothing') + 0.1), -0.08, C.alarm, 120); ctx.restore();
  };
  S.phone = (ctx, t) => {
    grad(ctx, C.wallD, C.wall); const tf = w(13, 'false') - 0.1;
    if (t < tf) cam(ctx, t, CUT.phone, tf, { z0: 1.1, z1: 1.22, cy: 1150, cx: 560 }); else cam(ctx, t, tf, CUT.wait, { z0: 1.5, z1: 1.6, cy: 1050, cx: 520, punch: [tf + 0.1], pk: 0.1, shake: 6 });
    fillRR(ctx, 640, 300, 420, 640, 30, C.panel); mapScreen(ctx, 850, 620, 180, t, { arcs: HOOK_ARCS }); lightBox(ctx, 850, 880, 1, t);
    consoleDesk(ctx, 1380, t, { alarm: true });
    const u = EI(t, w(13, 'picks') - 0.15, w(13, 'phone') + 0.05);
    const hx = H.lerp(212, -46, u), hy = H.lerp(-324, -556, u);
    man(ctx, 380, 1880, 1.6, t, { ...PET, pose: 'sit', lookX: 5, lookY: -2, brow: 'angry', mouth: t > w(13, 'says') - 0.1 && t < w(13, 'alarm') + 0.4 ? 'talk' : 'tight', handF: [hx, hy], bend: OPT.bend, armB: [0.5, 1.4], noShadow: true, noLegs: true,
      itemF: u > 0.02 ? (c) => receiver(c, H.lerp(0, 26, u), H.lerp(-10, 30, u), H.lerp(0.8, 0.6, u), H.lerp(0, 0.9, u)) : null });
    consoleDesk(ctx, 1600, t, { alarm: true }); phoneBase(ctx, 720, 1640, 1.0, u > 0.02);
    if (u > 0.02) { const hp = [380 + hx * 1.6, 1880 + (hy + 120) * 1.6]; ctx.beginPath(); ctx.moveTo(720, 1590); ctx.bezierCurveTo(760, 1500, hp[0] + 120, hp[1] + 200, hp[0] + 30, hp[1] + 40); ctx.lineWidth = 8; ctx.strokeStyle = C.red; ctx.stroke(); }
    const kb = pop(t, tf, 0.3); if (kb > 0) { ctx.save(); ctx.setTransform(BASE); at(ctx, 600, 470, kb, -0.04, () => { poly(ctx, [[-120, 150], [-30, 150], [-150, 260]], C.cream); longShadow(ctx, (c) => fillRR(ctx, -330, -150, 660, 300, 60, c || C.cream), 18); text(ctx, 'FALSE', 0, -55, 120, C.ink); text(ctx, 'ALARM!', 0, 70, 120, C.alarm); }); ctx.restore(); }
  };
  S.wait = (ctx, t) => {
    grad(ctx, C.wallD, C.wall); cam(ctx, t, CUT.wait, CUT.minutes, { z0: 1.5, z1: 1.62, cy: 1000, cx: 520 });
    fillRR(ctx, 640, 360, 440, 640, 30, C.panel); mapScreen(ctx, 860, 680, 190, t, { arcs: HOOK_ARCS });
    man(ctx, 440, 1880, 1.5, t, { ...PET, pose: 'sit', lookX: 6, lookY: -3, brow: 'up', mouth: 'tight', sweat: true, noShadow: true, noLegs: true, armF: [0.3, 1.0], armB: [0.3, 1.0], breath: 9 }); consoleDesk(ctx, 1640, t, { alarm: true });
  };
  S.minutes = (ctx, t) => {
    grad(ctx, C.wallD, C.wall); cam(ctx, t, CUT.minutes, CUT.calm, { z0: 1.0, z1: 1.08, cy: 900, punch: [w(15, 'minutes')] });
    at(ctx, 540, 900, 1, 0, () => { longShadow(ctx, (c) => circle(ctx, 0, 0, 360, c || C.cream), 21); ctx.beginPath(); ctx.arc(0, 0, 360, 0, TAU); ctx.lineWidth = 30; ctx.strokeStyle = C.steelD; ctx.stroke();
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, [[Math.sin(a) * 290, -Math.cos(a) * 290], [Math.sin(a) * 330, -Math.cos(a) * 330]], 12, C.ink); }
      const u = EI(t, CUT.minutes, CUT.calm + 0.3), mn = 15 + u * 15; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 280, -Math.PI / 2 + 15 / 60 * TAU, -Math.PI / 2 + mn / 60 * TAU); ctx.closePath(); ctx.fillStyle = 'rgba(192,74,59,0.22)'; ctx.fill();
      [[mn / 60 * TAU, 260, 16], [(mn / 720) * TAU, 180, 22]].forEach(([a, l, lw]) => line(ctx, [[0, 0], [Math.sin(a) * l, -Math.cos(a) * l]], lw, C.ink)); circle(ctx, 0, 0, 22, C.ink); });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'MINUTES...', 540, 300, pop(t, w(15, 'minutes') - 0.1), { size: 86, bg: C.cream }); ctx.restore();
  };
  S.calm = (ctx, t) => {
    grad(ctx, C.sky, C.nightB, 0, 1300); cam(ctx, t, CUT.calm, CUT.right, { z0: 1.0, z1: 1.08, cy: 1000, dx: 30 });
    const r = H.rng('st2'); for (let i = 0; i < 70; i++) circle(ctx, r.range(-60, 1140), r.range(60, 900), r.range(1.5, 3.5), `rgba(233,227,208,${0.35 + 0.35 * Math.sin(t * 2 + i)})`);
    // a quiet city skyline: blocks, onion domes, lit windows
    const r2 = H.rng('city'); for (let i = 0; i < 14; i++) { const x = -40 + i * 85, h = 220 + r2.range(0, 360); fillRR(ctx, x, 1300 - h, 80, h + 600, 4, i % 2 ? '#2b3446' : '#323c50'); for (let j = 0; j < 8; j++) for (let k = 0; k < 2; k++) if (r2() < 0.45) fillRR(ctx, x + 14 + k * 32, 1320 - h + j * 46, 18, 24, 3, Math.sin(t * 0.7 + i * 3 + j) > -0.9 ? 'rgba(224,168,74,0.8)' : 'rgba(224,168,74,0.3)'); }
    [[300, 1000, 1.0], [480, 1060, 0.8], [700, 980, 1.2]].forEach(([x, y, s]) => at(ctx, x, y, s, 0, () => { fillRR(ctx, -50, 0, 100, 400, 4, '#3a2f3a'); ell(ctx, 0, -10, 62, 80, 0, '#7a4a3f'); poly(ctx, [[-10, -80], [10, -80], [0, -150]], '#7a4a3f'); circle(ctx, 0, -160, 8, C.gold); }));
    band(ctx, '#20283a', '#161c28', 1400, 2200);
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'NO EXPLOSIONS', 540, 300, pop(t, w(15, 'no') - 0.1), { size: 80, bg: C.cream }); ctx.restore();
  };
  S.right = (ctx, t) => {
    grad(ctx, C.wallD, C.wall); cam(ctx, t, CUT.right, CUT.sun, { z0: 1.6, z1: 1.75, cy: 1000, cx: 500, punch: [w(16, 'right')], pk: 0.08 });
    fillRR(ctx, 640, 360, 440, 640, 30, C.panel); mapScreen(ctx, 860, 680, 190, t, {});
    const rel = EO(t, CUT.right, w(16, 'right'));
    man(ctx, 440, 1880, 1.5, t, { ...PET, pose: 'sit', lookX: 2, lookY: 0, brow: rel > 0.5 ? 'sad' : 'up', mouth: rel > 0.5 ? 'smile' : 'o', closed: rel > 0.4 && rel < 0.95, noShadow: true, noLegs: true, armF: [0.3, 1.0], armB: [0.3, 1.0], tilt: -0.12 * rel, breath: 6 }); consoleDesk(ctx, 1640, t, {});
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'HE WAS RIGHT', 540, 300, pop(t, w(16, 'right') - 0.12), { size: 92, bg: C.green, col: C.ink }); ctx.restore();
  };
  S.sun = (ctx, t) => {
    grad(ctx, '#0f1420', '#1c2436'); cam(ctx, t, CUT.sun, CUT.reward, { z0: 1.0, z1: 1.08, cy: 900, punch: [w(17, 'fooled')] });
    const r = H.rng('sp'); for (let i = 0; i < 60; i++) circle(ctx, r.range(0, 1080), r.range(0, 1100), r.range(1, 3), 'rgba(233,227,208,0.6)');
    // Earth curve with high cloud bands
    circle(ctx, 540, 3200, 2000, '#36566b'); ctx.save(); ctx.beginPath(); ctx.arc(540, 3200, 2000, 0, TAU); ctx.clip(); circle(ctx, 300, 1500, 500, '#4d6e57'); ctx.restore();
    const CL = [[330, 1250], [520, 1215], [700, 1235]]; CL.forEach(([x, y], i) => { ell(ctx, x, y + Math.sin(t + i) * 4, 120, 30, 0, '#e6e2d6'); ell(ctx, x - 50, y - 18, 60, 22, 0, '#f2efe6'); });
    // sun (flat disc, no bloom)
    circle(ctx, 140, 260, 110, '#e9c27a'); circle(ctx, 140, 260, 80, '#f1d595');
    // rays: sun -> cloud tops -> satellite
    const sat = [790, 420], ks = EI(t, w(17, 'sunlight') - 0.1, w(17, 'clouds') + 0.2);
    CL.forEach(([x, y], i) => { const k1 = ph(ks, i * 0.15, 0.5 + i * 0.15), k2 = ph(ks, 0.4 + i * 0.12, 1); if (k1 > 0) line(ctx, [[180, 330], [H.lerp(180, x, k1), H.lerp(330, y - 30, k1)]], 7, 'rgba(241,213,149,0.85)');
      if (k2 > 0) { line(ctx, [[x, y - 30], [H.lerp(x, sat[0], k2), H.lerp(y - 30, sat[1], k2)]], 7, 'rgba(241,213,149,0.85)'); circle(ctx, x, y - 30, 14, '#fff3cf'); } });
    // satellite, slowly turning, with a missile icon flashing in its "eye"
    at(ctx, sat[0], sat[1], 1.1, Math.sin(t * 0.5) * 0.08, () => { fillRR(ctx, -260, -40, 170, 80, 6, '#4a6a8a'); fillRR(ctx, 90, -40, 170, 80, 6, '#4a6a8a'); for (let i = 0; i < 4; i++) { line(ctx, [[-260 + i * 42, -40], [-260 + i * 42, 40]], 3, '#2f4560'); line(ctx, [[90 + i * 42, -40], [90 + i * 42, 40]], 3, '#2f4560'); }
      fillRR(ctx, -90, -70, 180, 140, 20, C.steel); fillRR(ctx, -90, -70, 180, 30, [20, 20, 0, 0], C.steelD); ell(ctx, -30, 80, 40, 26, 0, C.ink); });
    const kf = pop(t, w(17, 'fooled') - 0.12, 0.3); if (kf > 0) at(ctx, 790, 640, kf, 0, () => { longShadow(ctx, (c) => fillRR(ctx, -210, -60, 420, 120, 60, c || C.alarm), 12); text(ctx, '"MISSILE!"', 0, 4, 66, C.cream); });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'SUNLIGHT ON CLOUDS', 540, 300 + 0 * t, pop(t, w(17, 'clouds') - 0.15), { size: 66, bg: C.cream }); ctx.restore();
  };
  S.reward = (ctx, t) => {
    grad(ctx, '#4a3f36', '#2f2924'); cam(ctx, t, CUT.reward, CUT.scold, { z0: 1.05, z1: 1.18, cy: 1000, punch: [w(18, 'reward')] });
    // a medal box on a desk: the lid lifts... and the velvet is empty
    fillRR(ctx, -200, 1250, 1480, 900, 0, '#6b4f39'); fillRR(ctx, -200, 1250, 1480, 24, 0, '#7d5d44');
    const u = EO(t, w(18, 'his') - 0.1, w(18, 'reward') + 0.1);
    at(ctx, 540, 1180, 1.3, 0, () => { longShadow(ctx, (c) => fillRR(ctx, -260, -90, 520, 180, 20, c || '#7a2b2b'), 18); fillRR(ctx, -230, -70, 460, 120, 14, '#4a1c1f');
      ell(ctx, 0, -10, 70, 40, 0, '#3a1518'); at(ctx, 0, -90, [1, Math.cos(u * 1.9)], 0, () => fillRR(ctx, -260, -170, 520, 170, 20, '#8a3434')); });
    ctx.save(); ctx.setTransform(BASE); chip(ctx, '?', 540, 620, pop(t, w(18, 'reward') - 0.05, 0.3), { r: 130, fs: 1.6, bg: C.gold }); ctx.restore();
  };
  const PAGES = (() => { const r = H.rng('pages'), o = []; for (let i = 0; i < 9; i++) o.push([r.range(-1, 1), r.range(0.6, 1.2), r() * TAU, r.range(0.6, 1)]); return o; })();
  S.scold = (ctx, t) => {
    grad(ctx, C.wallD, C.wall); cam(ctx, t, CUT.scold, CUT.chainB, { z0: 1.0, z1: 1.08, cy: 1100, punch: [w(19, 'tellingoff'), w(19, 'paperwork')] });
    fillRR(ctx, -200, 1500, 1480, 700, 0, C.panel);
    const jab = Math.max(0, Math.sin(t * 9)) * 0.25;
    man(ctx, 300, 1830, 1.15, t, { ...PET, lookX: 3, brow: 'sad', mouth: 'frown', armF: [0.1, 0.05], armB: [-0.1, 0.0], tilt: 0.08 });
    man(ctx, 800, 1830, 1.2, t, { seed: 2.2, flip: true, cap: true, medal: true, tun: C.gen, tunD: C.genD, brow: 'angry', mouth: 'talk', armF: [1.55 + jab, 1.5 + jab], armB: [0.9, 1.6], itemB: (c) => { at(c, 10, 10, 1, -0.2, () => { fillRR(c, -80, -60, 160, 110, 8, '#5a4636'); fillRR(c, -70, -52, 140, 94, 6, C.paper); for (let k = 0; k < 4; k++) line(c, [[-56, -36 + k * 22], [56, -36 + k * 22]], 4, 'rgba(34,38,46,0.45)'); }); } });
    const tp = w(19, 'paperwork') - 0.2; PAGES.forEach(([dx, sp, rot, s], i) => { const u = ph(t, tp + i * 0.04, tp + 1.6); if (u <= 0) return; const x = 640 + dx * 420 * u, y = 1000 - Math.sin(u * Math.PI) * 360 * sp + u * 380; at(ctx, x, y, s, rot + u * 6 * (i % 2 ? 1 : -1), () => { fillRR(ctx, -70, -90, 140, 180, 6, C.paper); for (let k = 0; k < 5; k++) line(ctx, [[-50, -60 + k * 28], [50, -60 + k * 28]], 4, 'rgba(34,38,46,0.35)'); }); });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'A TELLING-OFF', 540, 300, pop(t, w(19, 'tellingoff') - 0.1), { size: 86, bg: C.alarm, col: C.cream }); stamp(ctx, 'PAPERWORK!', 540, 520, EO(t, w(19, 'paperwork') - 0.12, w(19, 'paperwork') + 0.1), 0.08, C.alarmD, 92); ctx.restore();
  };
  S.chainB = (ctx, t) => {
    grad(ctx, C.wallD, C.wall); cam(ctx, t, CUT.chainB, CUT.end, { z0: 1.0, z1: 1.06, cy: 1000, punch: [w(20, 'stopped')] });
    const stopped = t > w(20, 'stopped') - 0.12;
    // launch key far away at the top (not his), Petrov at the bottom
    at(ctx, 540, 600, 1, 0, () => { longShadow(ctx, (c) => fillRR(ctx, -300, -170, 600, 340, 30, c || C.ink), 18); fillRR(ctx, -260, -130, 520, 260, 22, '#3a3a3a'); circle(ctx, 0, -10, 90, stopped ? C.lampOff : C.alarm); circle(ctx, 0, -10, 60, stopped ? '#3e3a32' : C.alarmD); text(ctx, 'LAUNCH', 0, 100, 44, C.cream); });
    const kn = pop(t, w(20, 'fire') - 0.1, 0.3); if (kn > 0) at(ctx, 820, 470, kn, 0.15, () => { longShadow(ctx, (c) => fillRR(ctx, -170, -50, 340, 100, 50, c || C.cream), 12); text(ctx, 'NOT HIS', 0, 4, 54, C.alarm); });
    // the alarm line climbing ... cut by his call
    const u = EO(t, CUT.chainB, w(20, 'anything')), y0 = 1030, y1 = 790, yy = H.lerp(y0, y1, u * 0.75);
    line(ctx, [[540, y0], [540, stopped ? H.lerp(yy, y0 - 60, EO(t, w(20, 'stopped') - 0.12, w(20, 'alarm'))) : yy]], 22, stopped ? C.green : C.alarm);
    man(ctx, 500, 2000, 1.45, t, { ...PET, lookX: 4, lookY: -6, brow: stopped ? 'calm' : 'angry', mouth: stopped ? 'smile' : 'talk', handF: [-46, -556], bend: OPT.bend, itemF: (c) => receiver(c, 26, 30, 0.6, 0.9), armB: [-0.1, -0.05] });
    ctx.save(); ctx.setTransform(BASE); stamp(ctx, 'ALARM STOPPED', 540, 1390, EO(t, w(20, 'stopped') - 0.12, w(20, 'stopped') + 0.1), -0.06, C.uni, 84); ctx.restore();
  };
  S.end = (ctx, t) => {
    cam(ctx, t, CUT.end, CUT.loop, { z0: 1.12, z1: 1.04, cy: 900, punch: [w(21, 'report')] });
    hookSet(ctx, t, { brow: 'up', mouth: 'tight' });
    ctx.save(); ctx.setTransform(BASE); pill(ctx, 'REPORT IT?', 270, 290, pop(t, w(21, 'report') - 0.12), { size: 62, bg: C.alarm, col: C.cream, rot: -0.04 }); pill(ctx, 'FALSE ALARM?', 800, 290, pop(t, w(21, 'false') - 0.12), { size: 62, bg: C.green, rot: 0.04 }); chip(ctx, '?', 880, 1300, pop(t, w(21, 'radar') - 0.1, 0.3), { r: 100, fs: 1.5, bg: C.amber, rot: Math.sin(t * 4) * 0.1 }); ctx.restore();
  };
  S.loop = (ctx, t) => { const lt = t - CUT.loop; cam(ctx, lt, -0.2 - 0.55, 0, { z0: 1.0, z1: 1.0, cy: 900 }); hookSet(ctx, t); ctx.save(); ctx.setTransform(BASE); pill(ctx, 'WAR IN MINUTES?', 540, 290, EO(lt, 0, 0.3), { size: 92, bg: C.alarm, col: C.cream }); ctx.restore(); };

  // ---------- captions ----------
  const NUM = { '26th': '26TH', five: '5' };
  const CAPS = (() => { const out = []; P.forEach((p) => { const tx = p.text.split(/\s+/); let g = []; const flush = (j) => { if (g.length) out.push({ s: g[0][1], e: j + 1 < p.words.length ? p.words[j + 1][1] : p.e + 0.25, grp: g.filter((q) => q[0]) }); g = []; };
      tx.forEach((s, j) => { if (!p.words[j]) return; let lab = s.replace(/[.,:!?]/g, ''); g.push([lab, p.words[j][1]]); const weak = /^(a|an|the|his|her|its|to|of|in|on|from|and|if|that|you|your|has|is|be|with|had|for|so|he|but|it|says|picks)$/i.test(lab) || (j + 1 < tx.length && /[.,:?!]$/.test(tx[j + 1])); if ((g.length >= 3 && !weak) || g.length >= 4 || /[.,:?!]$/.test(s)) flush(j); }); flush(tx.length - 1); }); return out; })();
  const CUTS = Object.values(CUT);
  function captions(ctx, t) {
    if (t < 1.72 || t >= CUT.loop) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c || !c.grp.length) return; const last = c.grp[c.grp.length - 1][1];
    if (CUTS.some((x) => x > last + 0.05 && t >= x)) return;
    const size = 92; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 110) / total), k = 0.85 + 0.15 * H.ease.back(ph(t, c.s - 0.05, c.s + 0.12));
    ctx.translate(540, 1560); ctx.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = C.ink; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? '#f4cf6a' : C.white; ctx.globalAlpha = on ? 1 : 0.6; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }
  // ---------- transitions: iris (circle) wipes, whips, cuts ----------
  const ORDER = [['hook', 0], ['date', CUT.date, 'iris', 540, 900], ['bunker', CUT.bunker, 'whip'], ['petrov', CUT.petrov, 'iris', 540, 1100], ['jet', CUT.jet, 'whip'], ['edge', CUT.edge, 'cut'], ['siren', CUT.siren, 'cut'], ['launch', CUT.launch, 'cut'],
    ['one', CUT.one, 'cut'], ['five', CUT.five, 'cut'], ['chain', CUT.chain, 'whip'], ['frown', CUT.frown, 'cut'], ['only', CUT.only, 'iris', 640, 700],
    ['hundreds', CUT.hundreds, 'whip'], ['radar', CUT.radar, 'iris', 540, 860], ['phone', CUT.phone, 'whip'], ['wait', CUT.wait, 'cut'], ['minutes', CUT.minutes, 'iris', 540, 900], ['calm', CUT.calm, 'cut'],
    ['right', CUT.right, 'cut'], ['sun', CUT.sun, 'whip'], ['reward', CUT.reward, 'whip'], ['scold', CUT.scold, 'cut'], ['chainB', CUT.chainB, 'whip'], ['end', CUT.end, 'iris', 540, 900], ['loop', CUT.loop, 'cut']];
  const HALF = { iris: 0.18, whip: 0.13, cut: 0 }; let GRN = null, BASE = null;
  function draw1(ctx, n, t) { ctx.save(); BASE = ctx.getTransform(); S[n](ctx, t); ctx.restore(); }
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + HALF[ORDER[i + 1][2]]) i++;
    // during the first half of a transition into ORDER[i+1], cur stays ORDER[i]
    const cur = ORDER[i], nx = ORDER[i + 1], draw = (n) => draw1(ctx, n, t);
    if (nx && nx[2] !== 'cut' && t >= nx[1] - HALF[nx[2]]) { const h = HALF[nx[2]], u = EI(t, nx[1] - h, nx[1] + h);
      if (nx[2] === 'whip') { [[cur[0], -u * W], [nx[0], (1 - u) * W]].forEach(([n, x]) => { ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W, HH); ctx.clip(); ctx.translate(x, 0); draw(n); ctx.restore(); }); }
      else { const x = nx[3] || 540, y = nx[4] || 900, r = u * 1500; draw(cur[0]); if (r > 1) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); draw(nx[0]); ctx.restore(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.lineWidth = 26; ctx.strokeStyle = C.ink; ctx.stroke(); } }
    } else draw(cur[0]);
    captions(ctx, t); H.vignette(ctx, Wd, Hd, 0.22, '20,24,30');
    if (!GRN || GRN.width !== Wd) { GRN = H.layer(Wd, Hd); const gc = GRN.getContext('2d'), id = gc.createImageData(Wd, Hd), d = id.data, gr = H.rng(3); for (let j = 0; j < d.length; j += 4) { const n = (gr() - 0.5) * 7, v = n > 0 ? 255 : 0; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = Math.abs(n) * (n > 0 ? 3 : 1.2); } gc.putImageData(id, 0, 0); }
    ctx.drawImage(GRN, 0, 0);
  }
  // ---------- sound: synthesized from the kit, modelled on the real sources ----------
  function scoreSound(k) {
    const pp = (t, f = 620, g = 0.4, minor = true) => k.play('pop', Math.max(0, t), { f, gain: g, minor });
    // bunker hum (transformers + ventilation) under the whole film
    k.noise(0, { dur: DURATION, color: 'brown', filter: 'lowpass', f: 220, gain: 0.05, a: 0.5, bus: 'amb' }); k.tone(0, { f: 50, type: 'sine', dur: DURATION, gain: 0.015, a: 0.5, hold: DURATION - 1, bus: 'amb' });
    // a two-tone air-raid style alarm: rising-falling siren sweeps
    const siren = (t0, d, g = 0.3) => { for (let x = 0; x < d; x += 0.9) k.tone(t0 + x, { f: [[0, 520], [0.45, 820], [0.9, 520]], type: 'sawtooth', dur: 0.9, gain: 0.05 * g, a: 0.05, hold: 0.8, filter: 'lowpass', f2: 1800, minor: x > 0 }); };
    const beep = (t, f = 'A5', g = 0.4) => k.play('blip', t, { f, type: 'square', dur: 0.12, gain: g });
    ORDER.slice(1).forEach(([, c, m]) => { if (m === 'whip') k.play('whoosh', c - 0.2, { dur: 0.42, gain: 0.32, top: 1500 }); else if (m === 'iris') k.play('whoosh', c - 0.22, { dur: 0.5, gain: 0.26, top: 900 }); else k.play('swish', c - 0.05, { dur: 0.12, gain: 0.16, minor: true }); });
    // hook: alarm already sounding, five warning beeps
    siren(0, 4.0, 0.7); HOOK_ARCS.forEach((x, i) => beep(0.05 + i * 0.16, 'E5', 0.3)); k.play('thud', w(0, 'nukes') - 0.05, { f: 80, gain: 0.4 }); k.play('impact', w(0, 'alarm') - 0.05, { gain: 0.3 });
    // date: the clock tick and the calendar
    for (let i = 0; i < 6; i++) k.play('tock', CUT.date + 0.1 + i * 0.6, { f: i % 2 ? 900 : 760, gain: 0.32, minor: i > 0 }); k.play('paper', w(1, 'september') - 0.15, { dur: 0.3, gain: 0.3 }); pp(w(1, '1983') - 0.1, 520, 0.4, false);
    // bunker: crickets at night, a heavy steel door
    for (let i = 0; i < 10; i++) k.tone(CUT.bunker + 0.1 + i * 0.19, { f: 4300, type: 'sine', dur: 0.05, gain: 0.02, a: 0.005, minor: true }); k.play('thud', w(2, 'moscow') - 0.05, { f: 70, gain: 0.35 }); pp(w(2, 'secret') - 0.1, 480, 0.35);
    // Petrov: coffee cup on the desk, papers
    k.play('tock', CUT.petrov + 0.2, { f: 300, gain: 0.25 }); pp(w(3, 'stanislav') - 0.1, 560, 0.35); pp(w(3, 'duty') - 0.1, 600, 0.3);
    // siren + LAUNCH
    siren(w(5, 'siren') - 0.15, 5.4, 1.0); k.play('impact', w(5, 'launch') - 0.08, { gain: 0.5 }); k.play('buzz', w(5, 'launch') - 0.08, { f: 110, dur: 0.6, gain: 0.5 });
    // missiles: a warning beep per launch
    beep(w(6, 'one') - 0.1, 'A5', 0.45); beep(w(7, 'another') - 0.12, 'A5', 0.45); beep(w(7, 'another', 1) - 0.12, 'A5', 0.45); beep(w(7, 'five') - 0.2, 'A5', 0.45); beep(w(7, 'five') - 0.08, 'C6', 0.5); k.play('thud', w(7, 'five') - 0.05, { f: 70, gain: 0.45 });
    // newspaper, the gauge creaking up
    k.play('paper', CUT.jet + 0.05, { dur: 0.4, gain: 0.35 }); k.play('riser', w(4, 'everyones') - 0.3, { dur: 0.9, gain: 0.2 }); for (let i = 0; i < 6; i++) k.play('tick', CUT.edge + 0.1 + i * 0.1, { f: 3000, gain: 0.25, minor: true }); k.play('thud', w(4, 'edge') - 0.05, { f: 90, gain: 0.3 });
    // chain of command: three steps up
    [CUT.chain, w(8, 'goes') - 0.1, w(8, 'chain') - 0.15].forEach((x, i) => k.play('tock', x, { f: 400 + i * 160, gain: 0.4 })); k.play('riser', w(8, 'chain') - 0.8, { dur: 0.8, gain: 0.16 });
    // the doubt: music drops out (silence in the bed), a low pulse
    k.play('thud', w(9, 'frowns') - 0.1, { f: 60, gain: 0.3 }); for (let i = 0; i < 5; i++) pp(w(10, 'war') - 0.2 + i * 0.07, 700 + i * 40, 0.28);
    k.play('sparkle', w(11, 'hundreds') - 0.2, { n: 10, gain: 0.15 });
    // radar: sweep ping, empty
    for (let i = 0; i < 2; i++) k.tone(CUT.radar + 0.1 + i * 2.1, { f: 1320, type: 'sine', dur: 1.2, gain: 0.05, a: 0.005, verb: 0.5 }); k.play('stamp', w(12, 'nothing') - 0.12, { gain: 0.6 });
    // phone: receiver off the hook, the call, the decision hit
    k.play('click', w(13, 'picks') - 0.1, { f: 1200, gain: 0.5 }); k.play('tock', w(13, 'phone') - 0.05, { f: 520, gain: 0.35 }); k.play('impact', w(13, 'false') - 0.08, { gain: 0.55 });
    // the wait: a clock, then fast ticks for passing minutes
    for (let i = 0; i < 4; i++) k.play('tock', CUT.wait + 0.05 + i * 0.5, { f: i % 2 ? 900 : 760, gain: 0.3 }); for (let i = 0; i < 16; i++) k.play('tick', CUT.minutes + i * 0.05, { f: 4200, gain: 0.25, minor: true });
    // calm: crickets again, a dog far away is too much; a soft wind
    k.noise(CUT.calm, { dur: 1.6, color: 'pink', filter: 'bandpass', f: 600, q: 0.6, gain: 0.08, a: 0.5, bus: 'amb' }); for (let i = 0; i < 8; i++) k.tone(CUT.calm + 0.1 + i * 0.19, { f: 4300, type: 'sine', dur: 0.05, gain: 0.02, a: 0.005, minor: true });
    // relief
    k.play('success', w(16, 'right') - 0.05, { gain: 0.3 });
    // sun on clouds: shimmering glints, the "missile" flash
    k.play('sparkle', w(17, 'sunlight') - 0.1, { n: 8, gain: 0.2 }); beep(w(17, 'fooled') - 0.12, 'A5', 0.4);
    // reward: lid creak, empty box, the telling-off (desk thumps), pages flying, stamp
    k.play('tock', w(18, 'his') - 0.1, { f: 260, gain: 0.3 }); k.play('ding', w(18, 'reward') + 0.05, { f: 'E5', gain: 0.12 });
    for (let i = 0; i < 4; i++) k.play('thud', CUT.scold + 0.12 + i * 0.35, { f: 120, gain: 0.25, minor: i > 0 }); k.play('paper', w(19, 'paperwork') - 0.2, { dur: 0.8, gain: 0.45 }); k.play('stamp', w(19, 'paperwork') - 0.12, { gain: 0.6 });
    // the key that wasn't his; the alarm stopping
    k.play('error', w(20, 'fire') - 0.1, { gain: 0.35 }); k.play('stamp', w(20, 'stopped') - 0.12, { gain: 0.55 });
    // end: back to the alarm, softer; the question
    siren(CUT.end, 3.3, 0.45); k.play('pop', w(21, 'report') - 0.12, { f: 520, gain: 0.45 }); k.play('pop', w(21, 'false') - 0.12, { f: 640, gain: 0.45 }); HOOK_ARCS.forEach((x, i) => beep(CUT.loop + 0.02 + i * 0.1, 'E5', 0.2));
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH; window.CUTS_ = CUT;
})();
