  // ---------------- painted backgrounds (cool silver-nitrate greys) ----------------
  const BG = {
    room: () => paint(11, (c) => { // living room: diamond wallpaper, window, skirting, boards
      wash(c, BX, BY, BW, 1250 - BY, G.g3, 11, 0.06);
      for (let y = BY + 20; y < 1180; y += 110) for (let x = BX + (((y - BY) / 110 | 0) % 2) * 55; x < BX + BW; x += 110) { c.fillStyle = 'rgba(65,71,76,.22)'; c.beginPath(); c.moveTo(x, y - 22); c.lineTo(x + 14, y); c.lineTo(x, y + 22); c.lineTo(x - 14, y); c.closePath(); c.fill(); }
      ol(c, [[690, 250], [1010, 250], [1010, 700], [690, 700]], G.g1, 7); c.strokeStyle = G.g6; c.lineWidth = 9; c.beginPath(); c.moveTo(850, 250); c.lineTo(850, 700); c.moveTo(690, 475); c.lineTo(1010, 475); c.stroke();
      ol(c, [[650, 220], [740, 220], [720, 780], [640, 790]], G.g5, 5); ol(c, [[960, 220], [1050, 220], [1060, 790], [980, 780]], G.g5, 5);
      ol(c, [[90, 380], [380, 380], [380, 640], [90, 640]], G.g5, 6); ol(c, [[115, 405], [355, 405], [355, 615], [115, 615]], G.g2, 3);
      c.fillStyle = G.g6; [[175, 510], [295, 510]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y - 22, 20, 0, TAU); c.arc(x, y + 22, 20, 0, TAU); c.fill(); }); c.fillRect(175, 500, 120, 22); [[155, 490], [155, 532], [315, 490], [315, 532]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 18, 0, TAU); c.fill(); });
      ol(c, [[BX, 1160], [BX + BW, 1160], [BX + BW, 1250], [BX, 1250]], G.g5, 4);
      floorBoards(c, 1250, G.g4);
    }),
    wild: () => paint(21, (c, r) => { // dusk meadow: moon, hills, far grass
      wash(c, BX, BY, BW, 1300 - BY, G.g2, 21, 0.05);
      c.beginPath(); c.arc(820, 380, 120, 0, TAU); c.fillStyle = G.g1; c.fill(); c.lineWidth = 4; c.strokeStyle = G.g5; c.stroke();
      ol(c, [[BX, 980], [180, 860], [460, 930], [760, 830], [BX + BW, 900], [BX + BW, 1300], [BX, 1300]], G.g4, 4);
      ol(c, [[BX, 1120], [300, 1060], [700, 1110], [BX + BW, 1050], [BX + BW, 1300], [BX, 1300]], G.g5, 4);
      ol(c, [[BX, 1240], [BX + BW, 1240], [BX + BW, BY + BH], [BX, BY + BH]], G.g4, 4);
      for (let i = 0; i < 160; i++) { const x = BX + r() * BW, y = 1080 + r() * 180; c.strokeStyle = 'rgba(34,39,43,.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + r.range(-8, 8), y - r.range(16, 40)); c.stroke(); }
      for (let i = 0; i < 70; i++) { const x = BX + r() * BW, y = 1300 + r() * 700; c.fillStyle = 'rgba(34,39,43,.25)'; c.fillRect(x, y, r.range(8, 22), 5); }
    }),
    night: () => paint(31, (c, r) => { // cold night: stars, frosty ground
      wash(c, BX, BY, BW, 1240 - BY, G.g6, 31, 0.05);
      for (let i = 0; i < 70; i++) { const x = BX + r() * BW, y = BY + r() * 1000, s = r.range(3, 8); c.fillStyle = G.g1; c.fillRect(x - s / 2, y - 1, s, 2); c.fillRect(x - 1, y - s / 2, 2, s); }
      c.beginPath(); c.arc(250, 330, 90, 0, TAU); c.fillStyle = G.g1; c.fill(); c.beginPath(); c.arc(290, 300, 80, 0, TAU); c.fillStyle = G.g6; c.fill();
      ol(c, [[BX, 1030], [260, 940], [620, 1010], [BX + BW, 930], [BX + BW, 1240], [BX, 1240]], G.g5, 4);
      ol(c, [[BX, 1240], [BX + BW, 1240], [BX + BW, BY + BH], [BX, BY + BH]], G.g2, 4);
      for (let i = 0; i < 260; i++) { const x = BX + r() * BW, y = 1260 + r() * 800; c.strokeStyle = 'rgba(244,246,246,.75)'; c.lineWidth = 2.5; const s = r.range(5, 12); c.beginPath(); c.moveTo(x - s, y); c.lineTo(x + s, y); c.moveTo(x, y - s * 0.6); c.lineTo(x, y + s * 0.6); c.stroke(); }
    }),
    lab: () => paint(41, (c) => { // test room: tiles, clock, checker floor
      wash(c, BX, BY, BW, 1150 - BY, G.g2, 41);
      for (let y = BY; y < 1150; y += 90) for (let x = BX; x < BX + BW; x += 90) { c.strokeStyle = 'rgba(93,100,105,.35)'; c.lineWidth = 2.5; c.strokeRect(x, y, 90, 90); }
      c.beginPath(); c.arc(860, 330, 92, 0, TAU); c.fillStyle = G.white; c.fill(); c.lineWidth = 10; c.strokeStyle = G.g6; c.stroke(); c.lineWidth = 8; c.beginPath(); c.moveTo(860, 330); c.lineTo(860, 270); c.moveTo(860, 330); c.lineTo(905, 345); c.stroke();
      for (let r = 0; r < 11; r++) for (let k = -1; k < 15; k++) { const y0 = 1150 + r * 90; ol(c, [[BX + k * 100, y0], [BX + k * 100 + 100, y0], [BX + k * 100 + 100, y0 + 90], [BX + k * 100, y0 + 90]], (r + k) % 2 ? G.g3 : G.g5, 1); }
    }),
    card: () => paint(51, (c) => { // title-card wall with rays
      wash(c, BX, BY, BW, BH, G.g5, 51, 0.06);
      for (let i = 0; i < 24; i++) { if (i % 2) continue; const a = i / 24 * TAU, b = (i + 1) / 24 * TAU; c.beginPath(); c.moveTo(540, 900); c.lineTo(540 + Math.cos(a) * 1700, 900 + Math.sin(a) * 1700); c.lineTo(540 + Math.cos(b) * 1700, 900 + Math.sin(b) * 1700); c.closePath(); c.fillStyle = 'rgba(34,39,43,.22)'; c.fill(); }
    }),
  };
  const bg = (c, k, dx = 0) => c.drawImage(cache(k, BG[k]), BX + dx, BY);
  const glow = (c, x, y, r, a = 0.4) => { const g = c.createRadialGradient(x, y, r * 0.05, x, y, r); g.addColorStop(0, `rgba(244,246,246,${a})`); g.addColorStop(1, 'rgba(244,246,246,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
  function at(c, x, y, s, rot, fn) { const o = LW; c.save(); c.translate(x, y); if (rot) c.rotate(rot); const sx = Array.isArray(s) ? s[0] : s, sy = Array.isArray(s) ? s[1] : s; c.scale(sx, sy); LW = o * Math.pow(Math.abs(sy), -0.6); fn(); LW = o; c.restore(); }
  const txt = (c, str, x, y, font, col = G.ink, mw = 900, al = 'center') => { c.font = font; c.fillStyle = col; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(str, x, y, mw); };

  // ---------------- characters: Patch the dog (white, one dark ear, eye patch) and the wolf ----------------
  // side view facing +x, feet at (x,y); ~520 wide, ~430 tall at s=1. o.turn: angle around the vertical (x scale = cos)
  function dogHeadSide(c, o, wolf, body) {
    const tq = o.tq || 0;
    if (wolf) [[-1, G.g6], [1, body]].forEach(([d, col]) => poly(c, [[-62 + d * 14, -52], [-36 + d * 18, -168], [14 + d * 12, -74]], col, LW));
    blob(c, ellP(0, 0, 100, 90, 28), body, LW);
    if (!wolf) { c.save(); c.beginPath(); c.ellipse(26, -26, 48, 58, 0, 0, TAU); c.fillStyle = G.g3; c.fill(); c.restore(); }
    const sn = wolf ? [108, 34, 98, 46] : [82, 34, 72, 52];
    blob(c, ellP(sn[0], sn[1], sn[2], sn[3], 24), wolf ? G.g1 : G.white, LW);
    const nx = sn[0] + sn[2] - 14; blob(c, ellP(nx, sn[1] - 18, 25, 19, 14), G.ink, LW * 0.6); c.beginPath(); c.ellipse(nx + 4, sn[1] - 25, 7, 4, -0.3, 0, TAU); c.fillStyle = G.white; c.fill();
    const m = o.mouth || 'smile';
    if (m === 'open') { blob(c, [[nx - 10, sn[1] + 22], [sn[0] - 30, sn[1] + 30], [sn[0] - 10, sn[1] + 80], [nx - 30, sn[1] + 66]], G.ink, LW * 0.6); blob(c, ellP(sn[0] + 10, sn[1] + 62, 22, 14, 12), G.g3, 0); }
    else if (m === 'tongue') { line(c, bez([nx, sn[1] + 24], [sn[0] + 10, sn[1] + 44], [sn[0] - 40, sn[1] + 26], 10), LW * 0.9); blob(c, ellP(sn[0] + 4, sn[1] + 60 + Math.sin(tq * 14) * 5, 20, 30, 14), G.g3, LW * 0.6); }
    else if (m === 'flat') line(c, [[nx - 6, sn[1] + 28], [sn[0] - 34, sn[1] + 28]], LW * 0.9);
    else line(c, bez([nx - 4, sn[1] + 24], [sn[0] + 4, sn[1] + 50], [sn[0] - 44, sn[1] + 22], 10), LW * 0.9);
    const lk = o.look || [0.6, 0], bl = Math.max(o.lid || 0, o.blink != null ? o.blink : (tq < 0.4 ? 0 : blinkAt(tq, (o.seed || 0) + 11))), wd = o.wide ? 1.2 : 1;
    if (o.sleep) [[6, -20], [52, -24]].forEach(([x, y]) => line(c, bez([x - 22, y], [x, y + 18], [x + 22, y], 8), LW * 1.2));
    else if (o.dizzy) [[6, -20, 30], [52, -24, 26]].forEach(([x, y, r]) => { blob(c, ellP(x, y, r, r * 1.3, 18), G.white, LW * 0.8); const pts = []; for (let i = 0; i < 26; i++) { const a = i * 0.5 + tq * 14, rr = i * 0.95; pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr * 1.3]); } line(c, pts, 4); });
    else { pieEye(c, 6, -20, 30 * wd, 40 * wd, lk[0], lk[1], bl, body); pieEye(c, 52, -24, 26 * wd, 38 * wd, lk[0], lk[1], bl, body); }
    if (o.brow) [[6, -20], [52, -24]].forEach(([x, y]) => line(c, [[x - 18, y - 52 - o.brow * 8], [x + 18, y - 52 + o.brow * 8]], LW * 1.2));
    if (!wolf) { const sw = Math.sin(TAU * tq / (BEAT * 2)) * 0.16 + (o.earFly || 0); c.save(); c.translate(-40, -66); c.rotate(sw); blob(c, [[-10, -4], [34, 0], [26, 70], [6, 124], [-26, 118], [-40, 60]], G.g6, LW); c.restore(); }
    if (o.cap) { blob(c, [[-90, -50], [-40, -110], [40, -96], [90, -60], [60, -48], [-60, -40]], G.g5, LW); tube(c, bez([-60, -100], [-150, -140], [-170, -40], 10), 30, G.g5); blob(c, ellP(-172, -30, 22, 22, 12), G.white, LW * 0.8); }
  }
  function dog(c, o) {
    const tq = o.tq || 0, s = o.s || 1, wolf = !!o.wolf, body = wolf ? G.g4 : G.white;
    let sx = o.turn != null ? Math.cos(o.turn) : 1; sx = Math.sign(sx || 1) * Math.max(0.42, Math.abs(sx));
    at(c, o.x, o.y, [s * sx * (o.dir || 1), s], o.rot || 0, () => {
      const wk = o.walk ? 1 : 0, ph = TAU * tq * (o.rate || 1.8), bob = wk ? Math.sin(ph * 2) * 7 : breathe(tq + (o.seed || 0) * 0.1) * 3;
      const wg = Math.sin(TAU * tq / (o.wag ? 0.25 : BEAT * 2)) * (o.wag ? 34 : 14);
      if (wolf) { const tl = bez3([-150, -230 + bob], [-250, -240], [-290 + wg * 0.5, -160], [-320 + wg * 0.5, -100], 18); tube(c, tl, 58, G.g4); tube(c, tl.slice(13), 50, G.g1, 0); }
      else tube(c, bez3([-160, -236 + bob], [-250, -270], [-250 + wg, -380], [-176 + wg, -360], 18), 26, G.white);
      const leg = (hx, i, col) => { const a = ph + i * Math.PI / 2 * 1.9, dg = o.dig && i === 3 ? Math.sin(tq * 40) : 0; const fx = hx + wk * Math.cos(a) * 50 + dg * 60, fy = -wk * Math.max(0, Math.sin(a)) * 34 - Math.max(0, dg) * 40 - (o.stamp ? Math.max(0, Math.sin(TAU * tq * 2.5 + i * 1.7)) * 46 : 0); tube(c, bez([hx, -150 + bob], [hx + 8, -76], [fx, fy - 14]), 34, col); blob(c, ellP(fx + 16, fy - 10, 36, 20, 14), wolf ? G.g6 : G.ink, LW * 0.8); };
      const shade = wolf ? G.g5 : G.g2;
      leg(-92, 1, shade); leg(118, 3, shade);
      const bd = ellP(8, -212 + bob, 176, 92, 30, (a) => 1 + 0.05 * Math.cos(2 * a)); blob(c, bd, body, LW);
      c.save(); c.beginPath(); smoothClosed(c, bd); c.clip();
      if (wolf) { c.fillStyle = G.g5; c.beginPath(); c.ellipse(0, -300 + bob, 190, 58, 0, 0, TAU); c.fill(); c.fillStyle = G.g1; c.beginPath(); c.ellipse(20, -120 + bob, 160, 36, 0, 0, TAU); c.fill(); }
      else { c.fillStyle = G.g3; c.beginPath(); c.ellipse(-70, -250 + bob, 62, 46, 0.2, 0, TAU); c.fill(); }
      c.restore();
      leg(-124, 0, body); leg(84, 2, body);
      if (o.over) o.over(c);
      at(c, 178, -306 + bob + (o.headY || 0), 1, (o.tilt || 0) + Math.sin(TAU * tq / 2) * 0.02, () => dogHeadSide(c, o, wolf, body));
    });
  }
  // curled asleep, top-side view; centre (x,y), ~520 wide
  function dogCurl(c, o) {
    const tq = o.tq || 0, wolf = !!o.wolf, body = wolf ? G.g4 : G.white, br = breathe(tq * 0.5) * 0.03;
    at(c, o.x, o.y, [o.s || 1, o.s || 1], 0, () => {
      blob(c, ellP(0, -90, 250 * (1 + br), 120 * (1 + br), 30), body, LW);
      if (wolf) { c.save(); c.beginPath(); c.ellipse(0, -90, 250, 120, 0, 0, TAU); c.clip(); c.fillStyle = G.g5; c.beginPath(); c.ellipse(-30, -190, 260, 80, 0, 0, TAU); c.fill(); c.restore(); }
      const tl = bez3([-230, -80], [-260, 40], [0, 60], [150, 20], 18); tube(c, tl, wolf ? 56 : 28, body); if (wolf) tube(c, tl.slice(13), 48, G.g1, 0);
      at(c, 170, -70, 0.9, 0.12, () => dogHeadSide(c, { ...o, sleep: true, mouth: 'flat' }, wolf, body));
      if (o.zzz) [0, 1, 2].forEach((i) => { const u = (tq * 0.6 + i / 3) % 1; title(c, 'z', 250 + u * 120, -240 - u * 220, 60 + u * 40, 1, { still: true }); });
    });
  }
  // front view, sitting; feet at (x,y); ~760 tall at s=1
  function dogFront(c, o) {
    const tq = o.tq || 0, s = o.s || 1, br = breathe(tq + (o.seed || 0) * 0.13);
    at(c, o.x, o.y, [s, s], o.rot || 0, () => {
      const wg = Math.sin(TAU * tq / (o.wag ? 0.25 : BEAT * 2)) * (o.wag ? 0.5 : 0.18);
      at(c, 90, -90, 1, wg, () => tube(c, bez3([0, 0], [80, -20], [150, -110], [120, -190], 14), 28, G.white));
      [-1, 1].forEach((d) => blob(c, ellP(d * 100, -90, 70, 90, 18), G.white, LW));
      const bd = ellP(0, -200, 122, 168 * (1 + 0.02 * br), 28, (a) => 1 + 0.1 * Math.sin(a)); blob(c, bd, G.white, LW);
      c.save(); c.beginPath(); smoothClosed(c, bd); c.clip(); c.fillStyle = G.g3; c.beginPath(); c.ellipse(70, -150, 60, 50, 0.3, 0, TAU); c.fill(); c.restore();
      [-1, 1].forEach((d) => { tube(c, bez([d * 40, -120], [d * 44, -60], [d * 46, -24]), 30, G.white); shoe(c, d * 52, -14, 0.9, d); });
      const aL = o.armL || [-30, 150], aR = o.armR || [30, 150];
      const arms = () => [[-86, aL, -1], [86, aR, 1]].forEach(([sx, a, d]) => { const p0 = [sx, -300], gp = [p0[0] + a[0], p0[1] + a[1]], mid = [(p0[0] + gp[0]) / 2 + d * 30, (p0[1] + gp[1]) / 2 + 20]; tube(c, bez(p0, mid, gp), 30, G.white); glove(c, gp[0], gp[1], 30, Math.atan2(gp[1] - mid[1], gp[0] - mid[0])); });
      if (!o.armsFront) arms();
      at(c, 0, -470 + br * 3, 1, (o.tilt || 0) + Math.sin(TAU * tq / 2) * 0.03, () => {
        const sw = Math.sin(TAU * tq / (BEAT * 2)) * 0.12;
        [-1, 1].forEach((d) => { c.save(); c.translate(d * 100, -60); c.rotate(-d * (0.15 + sw)); blob(c, [[-d * 10, -10], [d * 38, -4], [d * 44, 80], [d * 22, 150], [-d * 16, 140], [-d * 22, 60]], G.g6, LW); c.restore(); });
        blob(c, ellP(0, 0, 124, 112, 30, (a) => 1 + 0.04 * Math.sin(2 * a)), G.white, LW);
        c.save(); c.beginPath(); c.ellipse(46, -24, 54, 62, 0, 0, TAU); c.fillStyle = G.g3; c.fill(); c.restore();
        const lk = o.look || [0, 0], bl = Math.max(o.lid || 0, o.blink != null ? o.blink : (tq < 0.4 ? 0 : blinkAt(tq, (o.seed || 0) + 7))), wd = o.wide ? 1.2 : 1;
        if (o.happy) [-1, 1].forEach((d) => line(c, bez([d * 44 - 26, -14], [d * 44, -50], [d * 44 + 26, -14], 8), LW * 1.3));
        else [-1, 1].forEach((d) => pieEye(c, d * 44, -24, 32 * wd, 42 * wd, lk[0], lk[1], bl, d > 0 ? G.g3 : G.white));
        if (o.brow) [-1, 1].forEach((d) => line(c, [[d * 18, -78 + o.brow * 10], [d * 74, -78 - o.brow * 10]], LW * 1.3));
        blob(c, ellP(0, 58, 72, 48, 22), G.white, LW);
        blob(c, ellP(0, 34, 30, 22, 14), G.ink, LW * 0.6); c.beginPath(); c.ellipse(-8, 28, 8, 4, -0.3, 0, TAU); c.fillStyle = G.white; c.fill();
        const m = o.mouth || 'smile';
        if (m === 'open') { blob(c, ellP(0, 82, 26, 22 + 4 * Math.sin(tq * 9), 16), G.ink, LW * 0.6); blob(c, ellP(0, 94, 15, 8, 10), G.g3, 0); }
        else if (m === 'flat') line(c, [[-30, 80], [30, 80]], LW * 0.9);
        else if (m === 'smug') line(c, bez([-26, 80], [10, 92], [40, 66], 8), LW * 0.9);
        else { line(c, [[0, 56], [0, 74]], LW * 0.8); line(c, bez([-38, 70], [-18, 90], [0, 74], 8), LW * 0.9); line(c, bez([38, 70], [18, 90], [0, 74], 8), LW * 0.9); }
        if (o.cap) { blob(c, [[-128, -40], [-90, -120], [0, -142], [90, -120], [128, -40], [0, -60]], G.g5, LW); tube(c, bez([80, -120], [190, -150], [200, -20], 10), 34, G.g5); blob(c, ellP(202, -8, 26, 26, 12), G.white, LW * 0.8); }
      });
      if (o.armsFront) arms();
      if (o.hold) o.hold(c, 86 + aR[0], -300 + aR[1], -86 + aL[0], -300 + aL[1]);
    });
  }

  // ---------------- props ----------------
  function rug(c, x, y, s, lumpy, tq = 0, seed = 1) {
    at(c, x, y, s, 0, () => {
      if (!lumpy) { blob(c, ellP(0, 0, 330, 92, 30), G.g5, LW); c.beginPath(); c.ellipse(0, 0, 290, 72, 0, 0, TAU); c.lineWidth = 10; c.strokeStyle = G.g2; c.stroke(); c.beginPath(); c.ellipse(0, 0, 200, 46, 0, 0, TAU); c.lineWidth = 5; c.strokeStyle = G.g3; c.stroke(); return; }
      blob(c, ellP(0, 0, 340, 98, 34, (a) => 1 + 0.06 * Math.sin(a * 9 + seed)), G.g2, LW);
      const r = H.rng(seed);
      for (let i = 0; i < 7; i++) { const a = r() * TAU, rr = r.range(0.15, 0.7), lx = Math.cos(a) * 300 * rr, ly = Math.sin(a) * 80 * rr - 10, k = 1 + 0.06 * breathe(tq + i * 0.1); blob(c, ellP(lx, ly, r.range(42, 70) * k, r.range(22, 34) * k, 16), G.g1, LW * 0.7); }
      for (let i = 0; i < 46; i++) { const a = i / 46 * TAU, px = Math.cos(a) * 340, py = Math.sin(a) * 98; if (py < -40) continue; line(c, [[px, py], [px * 1.05 + Math.sin(i + tq * 6) * 3, py + 26]], 4); }
      for (let i = 0; i < 40; i++) { const px = r.range(-280, 280), py = r.range(-60, 60); if ((px / 300) ** 2 + (py / 80) ** 2 > 1) continue; line(c, [[px, py], [px + 4, py - 14]], 3, G.g4); }
    });
  }
  function pillow(c, x, y, s, tq = 0) {
    at(c, x, y, s, 0, () => {
      const k = 1 + 0.03 * breathe(tq);
      blob(c, [[-340, -60], [-120, -140 * k], [120, -140 * k], [340, -60], [370, 30], [120, 96], [-120, 96], [-370, 30]], G.g1, LW); [-1, 1].forEach((d) => line(c, bez([d * 60, -110], [d * 90, -10], [d * 60, 80], 8), 4, G.g4));
      line(c, bez([-320, 10], [0, -30], [320, 10], 14), 6, G.g4); blob(c, ellP(0, -10, 22, 16, 10), G.g3, 4);
      [-1, 1].forEach((d) => { line(c, [[d * 350, 0], [d * 410, 40]], 6); for (let i = -2; i <= 2; i++) line(c, [[d * 410, 40], [d * 410 + i * 9, 92 + Math.sin(tq * 6 + i) * 4]], 4); blob(c, ellP(d * 410, 40, 14, 14, 10), G.g2, 4); });
    });
  }
  function tuft(c, x, y, h, tq, seed, col = G.g5, bend = 0) {
    const r = H.rng(seed); for (let i = 0; i < 5; i++) { const bx = x + (i - 2) * 16, hh = h * r.range(0.7, 1.1), sw = Math.sin(TAU * tq / (BEAT * 2) + seed + i) * 10 + bend; poly(c, [[bx - 9, y], [bx + 9, y], [bx + sw + (i - 2) * 10, y - hh]], col, LW * 0.5); }
  }
  function grassBand(c, y, tq, seed, h = 200, flat = null, col = G.g5) { for (let i = 0; i < 16; i++) { const x = -80 + i * 82 + (seed % 3) * 20; let hh = h, bend = 0; if (flat) { const d = Math.hypot((x - flat.x) / flat.rx, (y - flat.y) / flat.ry); if (d < 1) { hh = lerp(h * 0.22, h, d * d * flat.k + (1 - flat.k)); bend = 46 * flat.k * Math.sign(x - flat.x); } } tuft(c, x, y, hh, tq, seed + i, col, bend); } }
  function stick(c, x, y, s, rot) { at(c, x, y, s, rot, () => { tube(c, [[-110, 0], [110, 0]], 22, G.g4); tube(c, [[30, 0], [80, -40]], 14, G.g4); }); }
  function stone(c, x, y, s, rot) { at(c, x, y, s, rot, () => { blob(c, [[-60, 10], [-50, -36], [0, -52], [52, -30], [62, 14], [0, 30]], G.g3, LW); line(c, [[-20, -20], [14, -30]], 4, G.g5); }); }
  function snake(c, x, y, s, tq, flee = 0) { at(c, x, y, s, 0, () => { const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push([-260 + u * 420, Math.sin(u * 9 - tq * 10) * 26 * (1 - u * 0.3)]); } tube(c, pts, 34, G.g3); for (let i = 2; i < 18; i += 3) line(c, [[pts[i][0], pts[i][1] - 14], [pts[i][0] + 8, pts[i][1] + 14]], 4, G.g6); const hd = pts[20]; poly(c, [[hd[0] - 6, hd[1]], [hd[0] + 30, hd[1] - 36], [hd[0] + 74, hd[1] - 10], [hd[0] + 74, hd[1] + 10], [hd[0] + 30, hd[1] + 32]], G.g3, LW); for (let i = 3; i < 19; i += 2) line(c, [[pts[i][0] - 8, pts[i][1] - 8], [pts[i][0], pts[i][1]], [pts[i][0] - 8, pts[i][1] + 8]], 3, G.g5); pieEye(c, hd[0] + 40, hd[1] - 12, 15, 20, 0.8, 0, 0, G.g3); { const fk = Math.sin(tq * 30) * 6; line(c, [[hd[0] + 74, hd[1]], [hd[0] + 104, hd[1] + fk]], 4); line(c, [[hd[0] + 104, hd[1] + fk], [hd[0] + 120, hd[1] - 10 + fk]], 4); line(c, [[hd[0] + 104, hd[1] + fk], [hd[0] + 120, hd[1] + 10 + fk]], 4); } if (flee) [0, 1, 2].forEach((i) => line(c, [[-300 - i * 40, -30 + i * 30], [-380 - i * 40, -30 + i * 30]], 6)); }); }
  function beetle(c, x, y, s, tq) { at(c, x, y, s, 0, () => { for (let i = -1; i <= 1; i++) [-1, 1].forEach((d) => line(c, [[i * 22, 0], [i * 26 + Math.sin(tq * 30 + i) * 6, d * 46]], 5)); blob(c, ellP(0, 0, 50, 36, 16), G.g6, LW); line(c, [[0, -34], [0, 34]], 4, G.g2); blob(c, ellP(52, 0, 20, 18, 12), G.ink, LW * 0.6); [-1, 1].forEach((d) => line(c, bez([66, d * 6], [90, d * 20], [100, d * 34], 6), 4)); }); }
  function bed(c, x, y, s) { at(c, x, y, s, 0, () => { poly(c, boxP(-230, -170, 30, 220), G.g5, LW); poly(c, boxP(200, -120, 30, 170), G.g5, LW); poly(c, boxP(-210, -60, 430, 60), G.g2, LW); blob(c, ellP(-140, -86, 70, 30, 14), G.white, LW); blob(c, [[-70, -96], [210, -96], [220, -58], [-70, -58]], G.g3, LW); }); }
  function noSign(c, x, y, r, fn) { c.save(); c.translate(x, y); fn(c); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.lineWidth = 46; c.strokeStyle = G.ink; c.stroke(); c.lineWidth = 30; c.strokeStyle = G.white; c.stroke(); c.beginPath(); c.moveTo(-r * 0.7, -r * 0.7); c.lineTo(r * 0.7, r * 0.7); c.lineWidth = 46; c.strokeStyle = G.ink; c.stroke(); c.lineWidth = 30; c.strokeStyle = G.white; c.stroke(); c.restore(); }
  function puff(c, x, y, r, u) { if (u <= 0 || u >= 1) return; const k = eo(u); [[-1, 0], [1, 0], [0, -1], [-0.7, -0.6], [0.7, -0.6]].forEach(([a, b], i) => { const rr = r * (0.4 + 0.6 * k) * (1 - u * 0.3); blob(c, ellP(x + a * r * 1.5 * k, y + b * r * k, rr, rr * 0.8, 14), G.g1, LW * 0.6 * (1 - u)); }); }
  function spinLines(c, x, y, rx, ry, tq, n = 3) { for (let i = 0; i < n; i++) { const a0 = tq * 9 + i * TAU / n, pts = []; for (let k = 0; k <= 10; k++) { const a = a0 + k * 0.12; pts.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry]); } line(c, pts, 9); } }
  function pen(c, x, y, wd, h, s = 1, front = true) { at(c, x, y, s, 0, () => { const bars = (y0, x0, x1, n) => { for (let i = 0; i <= n; i++) line(c, [[lerp(x0, x1, i / n), y0], [lerp(x0, x1, i / n), y0 - h]], 6, G.g6); line(c, [[x0, y0 - h], [x1, y0 - h]], 8, G.g6); line(c, [[x0, y0 - h * 0.5], [x1, y0 - h * 0.5]], 4, G.g6); }; if (!front) bars(-wd * 0.22, -wd * 0.42, wd * 0.42, 10); else bars(0, -wd / 2, wd / 2, 12); }); }
  function bar(c, x, y, wd, hmax, u, label, pct) { poly(c, boxP(x - wd / 2, y - hmax, wd, hmax), 'rgba(34,39,43,.25)', 3); const h = hmax * u; if (h > 2) poly(c, boxP(x - wd / 2, y - h, wd, h), G.g6, LW); title(c, pct, x, y - h - 60, 96, u > 0.02 ? 1 : 0, { still: true, maxW: wd + 80 }); plate(c, label, x, y + 60, 40, 1, { maxW: wd + 60 }); }
  function thermo(c, x, y, s, u) { at(c, x, y, s, 0, () => { poly(c, boxP(-26, -300, 52, 300), G.white, LW); blob(c, ellP(0, 20, 50, 50, 18), G.g6, LW); poly(c, boxP(-12, -300 * u, 24, 300 * u + 10), G.g6, 0); for (let i = 0; i < 6; i++) line(c, [[26, -40 - i * 46], [46, -40 - i * 46]], 4); }); }
