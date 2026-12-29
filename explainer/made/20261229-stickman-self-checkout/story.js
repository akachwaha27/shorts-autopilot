// me vs the self checkout — wordless Zed stickman Short (Zorbly AI), 45 s, 9:16.
// Zed (explainer/stickman/zorbly_stick.js) + Film kit + ZCast attendant, loaded with build.js --pre.
// One continuous world over story time (store, kiosk state, Zed state); each shot is a camera setup on it, plus inserts
// (scale macro with the fly, card at the lens, kiosk POV lock-on, receipt at the lens).
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2, DURATION = 45.0;
  const Z = window.ZStick, F = window.Film, C = window.ZCast;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
  const win = (t, a, b) => clamp((t - a) / (b - a));
  const eio = F.ease.inOut, eout = F.ease.out, ein = F.ease.in, eback = F.ease.back;
  const dec = (t, a, d = 6) => (t >= a ? Math.exp(-(t - a) * d) : 0);
  const hsh = (x, y = 0) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  const INK = '#141418';
  const WALL = '#dfe3d6', WALL2 = '#cdd3c3', TILE = '#ece6d8', TILE2 = '#d9d1bf', CNT = '#8b98a6', CNT2 = '#6f7b88', CTOP = '#c9d0d8';
  const KBODY = '#eef0f2', KSHADE = '#cfd5dc', SCR = '#16233a', GLOW = '#cfefff', RED = '#e8453c', GREEN = '#5fd38a', AMBER = '#ffb23e', BAN = '#f6d24a';
  const line = (c, pts, lw, col = INK) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  const ell = (c, x, y, rx, ry, fill, lw = 6, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.stroke(); } };
  const rect = (c, x, y, w, h, fill, lw = 6, r = 0) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } };
  const poly = (c, pts, fill, lw = 6) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } };
  const txt = (c, s, x, y, size, col, align = 'center', wt = 700) => { c.fillStyle = col; c.font = `${wt} ${size}px "Fredoka"`; c.textAlign = align; c.fillText(s, x, y); };

  // ---------------- timeline (story seconds) ----------------
  const T = {
    swipe1: [0.1, 0.8], swipe2: [1.75, 2.35], swipe3: [2.55, 3.05], rub: [3.35, 4.05], frantic: [4.25, 5.6], beep2: 5.7, twitch: 7.2,
    bag: 8.1, alarm: 8.45, lift: 9.05, hands: 9.75, mega1: 9.95, flyShot: 10.55, puff: 11.3, flyoff: 11.45, green: 11.95, putback: 12.3,
    help: 13.0, wave: [13.75, 14.45], jump: [14.5, 15.3], waveback: 15.5, phoneBack: 16.2,
    card1: 17.3, dec1: 17.55, flip: 18.15, card2: 18.6, dec2: 18.85, insert: 19.55, spit: 20.2, thwack: 20.7, dazed: [20.75, 21.7],
    lean: 22.3, lock: [22.95, 23.9], scan: 24.05, price: 24.35, sly: 25.0, bagShoot: 25.55, bagged: 25.95, wriggle: [26.2, 28.4],
    rip: 28.55, pay: 30.0, approve: 30.35, cheer: [30.75, 32.4], rcpt: [32.75, 38.4], lens: [35.9, 36.9], tear: 38.55,
    reset: 39.55, blink: 40.35, dump: [41.15, 42.2], raise: [42.6, 43.6],
  };

  // ---------------- the store (world px; floor at y 1500) ----------------
  const FY = 1500, CT = 1190, KX0 = 800, KX1 = 1040, SX0 = 560, SX1 = 735, BX0 = 280, BX1 = 505;
  const SCRX = 832, SCRY = 600, SCRW = 176, SCRH = 176;  // kiosk screen
  const RSX = 920, RSY = 900;                            // receipt slot centre
  const BINX = 360;
  function store(c, t) {
    c.fillStyle = WALL; c.fillRect(-1200, -300, 3800, FY + 300);
    // back shelves, muted, with simple boxes
    for (let s = 0; s < 3; s++) { const x0 = -900 + s * 900; rect(c, x0, 520, 640, 760, '#c4cbb8', 6, 6);
      for (let r = 0; r < 4; r++) { const y = 560 + r * 180; line(c, [[x0 + 10, y + 160], [x0 + 630, y + 160]], 8, '#a3ab98');
        for (let b = 0; b < 9; b++) { const bw = 52, bh = 80 + hsh(b, r + s * 7) * 60; if (hsh(b, r * 3 + s) > 0.86) continue; rect(c, x0 + 22 + b * 68, y + 160 - bh, bw, bh, ['#d9cfa8', '#b9c7cc', '#d6b9a8', '#c2cfa9', '#e2dcc8'][(b + r + s) % 5], 4, 4); } } }
    // hanging sign SELF CHECKOUT
    line(c, [[700, 180], [700, 260]], 4); line(c, [[1000, 180], [1000, 260]], 4); rect(c, 620, 260, 460, 90, '#3b4a5c', 6, 14); txt(c, 'SELF CHECKOUT', 850, 320, 44, '#f4f4ee');
    // floor tiles
    c.fillStyle = TILE; c.fillRect(-1200, FY, 3800, 700); for (let k = 0; k < 8; k++) line(c, [[-1200, FY + 14 + k * k * 9], [2600, FY + 14 + k * k * 9]], 3, TILE2);
    for (let k = -12; k < 26; k++) line(c, [[k * 120, FY], [k * 120 + (k * 120 - 540) * 0.6, FY + 600]], 3, TILE2);
    line(c, [[-1200, FY], [2600, FY]], 6);
    // ceiling lights glow
    for (const x of [-300, 500, 1300]) { c.save(); const g = c.createRadialGradient(x, 200, 10, x, 200, 420); g.addColorStop(0, 'rgba(255,255,240,0.35)'); g.addColorStop(1, 'rgba(255,255,240,0)'); c.fillStyle = g; c.fillRect(x - 420, -200, 840, 820); c.restore(); }
  }
  function attendant(c, t) { // far back, at a podium, on her phone
    const x = 1500, y = FY - 120, s = 0.62, wv = t > T.waveback && t < T.phoneBack;
    rect(c, x + 60, y - 170, 90, 170, '#7a8796', 5, 6);
    const p = wv ? Object.assign(Z.pose('wave', t), { face: 'happy', flip: -1 }) : Object.assign(Z.pose('phone', t), { face: 'bored', flip: -1, heldR: (cc, hx, hy) => rect(cc, hx - 12, hy - 34, 24, 40, '#2b3340', 3, 5) });
    if (t > T.help + 0.9 && t < T.waveback) p.face = 'bored';
    F.contactShadow(c, x, y + 4, 60, 0, 0.18); C.draw(c, x, y, s, ATT, p, t);
  }
  const ATT = C.make({ style: 'bean', body: '#f2a65a', wear: 'apron', hair: 'bun', shadow: 1, seed: 31 });
  function bin(c, t, over) { // trash bin, overflowing with old receipts
    rect(c, BINX - 70, FY - 190, 140, 190, '#7d8a78', 6, 10); line(c, [[BINX - 50, FY - 150], [BINX - 50, FY - 20]], 4, 'rgba(0,0,0,.25)'); line(c, [[BINX + 50, FY - 150], [BINX + 50, FY - 20]], 4, 'rgba(0,0,0,.25)');
    const n = over ? 10 : 6; for (let i = 0; i < n; i++) { const a = hsh(i, 4) * TAU; c.save(); c.translate(BINX - 50 + hsh(i, 1) * 100, FY - 200 - hsh(i, 2) * (over ? 80 : 30)); c.rotate(a); c.beginPath(); c.ellipse(0, 0, 26, 14, 0, 0, TAU); c.fillStyle = '#fbfbf6'; c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.restore(); }
    rect(c, BINX - 78, FY - 200, 156, 22, '#6a7666', 5, 8);
  }
  function counter(c) { rect(c, 250, CT, 820, FY - CT, CNT, 7, 6); rect(c, 240, CT - 10, 840, 26, CTOP, 6, 8); line(c, [[262, CT + 60], [1058, CT + 60]], 4, CNT2); }
  // ---------------- the kiosk ----------------
  function scrFace(c, f, t, o = {}) { const x = SCRX, y = SCRY, w = SCRW, h = SCRH;
    const bg = o.red ? ((t * 4) % 1 < 0.6 ? '#5a1418' : '#3a0e12') : o.green ? '#103a24' : SCR;
    rect(c, x, y, w, h, bg, 6, 14); c.save(); c.beginPath(); c.roundRect(x + 4, y + 4, w - 8, h - 8, 10); c.clip();
    c.fillStyle = 'rgba(255,255,255,0.05)'; for (let k = 0; k < h; k += 7) c.fillRect(x, y + k, w, 2);
    const G = o.red ? '#ffd0cc' : GLOW, ex = [x + w * 0.32, x + w * 0.68], ey = y + h * 0.36, er = 17, lw = 7, L = o.look || [0, 0];
    const blink = (t * 0.7 + 0.4) % 3.3 < 0.09;
    const dotEye = (cx, r = er) => { if (blink) line(c, [[cx - r, ey], [cx + r, ey]], lw, G); else ell(c, cx + L[0], ey + L[1], r * 0.75, r, G, 0); };
    const arcEye = (cx) => { c.beginPath(); c.arc(cx, ey + 8, er, Math.PI * 1.1, Math.PI * 1.9); c.strokeStyle = G; c.lineWidth = lw; c.lineCap = 'round'; c.stroke(); };
    const flatEye = (cx, drop = 0) => { line(c, [[cx - er, ey - 2], [cx + er, ey - 2]], lw, G); ell(c, cx + 4 + L[0], ey + 7 + drop, er * 0.48, er * 0.42, G, 0); };
    const mx = x + w / 2, my = y + h * 0.72; c.strokeStyle = G; c.fillStyle = G; c.lineWidth = lw; c.lineCap = 'round';
    const mouth = (k) => { c.beginPath();
      if (k === 'smile') { c.arc(mx, my - 12, 20, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); }
      if (k === 'smirk') { c.moveTo(mx - 20, my); c.quadraticCurveTo(mx + 4, my + 6, mx + 24, my - 10); c.stroke(); }
      if (k === 'flat') { c.moveTo(mx - 18, my); c.lineTo(mx + 18, my); c.stroke(); }
      if (k === 'O') { c.ellipse(mx, my, 11, 14, 0, 0, TAU); c.stroke(); }
      if (k === 'laugh') { c.moveTo(mx - 26, my - 10); c.lineTo(mx + 26, my - 10); c.arc(mx, my - 10, 26, 0, Math.PI); c.fill(); }
      if (k === 'grin') { c.moveTo(mx - 36, my - 12); c.quadraticCurveTo(mx, my + 26, mx + 36, my - 12); c.closePath(); c.fill(); for (let q = -2; q <= 2; q++) line(c, [[mx + q * 12, my - 12], [mx + q * 12, my + 8]], 3, SCR); }
      if (k === 'frown') { c.arc(mx, my + 14, 20, 1.15 * Math.PI, 1.85 * Math.PI); c.stroke(); } };
    const brows = (a, raise = 0) => { line(c, [[ex[0] - er, ey - er - 12 - raise + a * 10], [ex[0] + er, ey - er - 12 - raise - a * 10]], 6, G); line(c, [[ex[1] - er, ey - er - 12 - raise - a * 10], [ex[1] + er, ey - er - 12 - raise + a * 10]], 6, G); };
    switch (f) {
      case 'sweet': arcEye(ex[0]); arcEye(ex[1]); mouth('smile'); break;
      case 'look': dotEye(ex[0]); dotEye(ex[1]); mouth('smile'); break;
      case 'bored': flatEye(ex[0], 3); flatEye(ex[1], 3); mouth('flat'); break;
      case 'smug': flatEye(ex[0]); flatEye(ex[1]); brows(0.4, 0); mouth('smirk'); break;
      case 'angry': brows(-0.8, -4); dotEye(ex[0], er * 0.8); dotEye(ex[1], er * 0.8); mouth('frown'); break;
      case 'open': dotEye(ex[0], er * 1.2); dotEye(ex[1], er * 1.2); mouth('O'); break;
      case 'giggle': arcEye(ex[0]); arcEye(ex[1]); mouth('laugh'); break;
      case 'sly': brows(-0.7); flatEye(ex[0]); flatEye(ex[1]); mouth('smirk'); break;
      case 'evil': brows(-0.9, -6); ell(c, ex[0] + L[0], ey + 4, er * 0.55, er * 0.55, G, 0); ell(c, ex[1] + L[0], ey + 4, er * 0.55, er * 0.55, G, 0); mouth('grin'); break;
      case 'tired': line(c, [[ex[0] - er, ey], [ex[0] + er, ey]], lw, G); line(c, [[ex[1] - er, ey], [ex[1] + er, ey]], lw, G); mouth('flat'); break;
      case 'wait': { const a = t * 3; c.save(); c.translate(mx, y + h * 0.46); c.rotate(Math.floor(a) * Math.PI / 2 + eio(a % 1) * Math.PI / 2 * 0); poly(c, [[-26, -40], [26, -40], [0, 0]], G, 0); poly(c, [[-26, 40], [26, 40], [0, 0]], 'rgba(207,239,255,0.45)', 0); line(c, [[-30, -42], [30, -42]], 6, G); line(c, [[-30, 42], [30, 42]], 6, G); c.restore(); break; }
    }
    // status overlays
    if (o.big2) { c.fillStyle = bg; c.fillRect(x, y, w, h); banana(c, x + w * 0.36, y + h * 0.5, 0.7, -0.2); txt(c, 'x2', x + w * 0.72, y + h * 0.62, 70, '#ff8f88'); c.restore(); return; }
    if (o.count) { const k = eback(clamp(o.countK ?? 1)); c.save(); c.translate(x + w - 46, y + h - 30); c.scale(k, k); rect(c, -40, -26, 80, 50, RED, 0, 12); banana(c, -14, -2, 0.42, 0); txt(c, o.count, 18, 12, 30, '#fff'); c.restore(); }
    if (o.red) { txt(c, '!', x + 30, y + 52, 52, '#ffd0cc'); txt(c, '!', x + w - 30, y + 52, 52, '#ffd0cc'); }
    if (o.card) { c.save(); c.globalAlpha = 0.95; rect(c, x + 10, y + h - 46, w - 20, 36, '#2a3a54', 0, 8); txt(c, o.card, x + w / 2, y + h - 18, 26, o.card === 'TAP' ? GLOW : '#ff8f88'); c.restore(); }
    if (o.him) { // his face + price tag
      Z.head(c, x + w / 2, y + h * 0.5, 0.46, 'shocked', t, {}); const k = eback(clamp(o.himK)); c.save(); c.translate(x + w - 52, y + 40); c.rotate(0.2); c.scale(k, k); poly(c, [[-44, -22], [30, -22], [46, 0], [30, 22], [-44, 22]], AMBER, 4); ell(c, 30, 0, 5, 5, '#fff', 3); txt(c, '$0.99', -6, 9, 22, INK); c.restore(); }
    if (o.tick) { const k = eback(clamp(o.tickK)); c.save(); c.translate(x + w / 2, y + h / 2); c.scale(k, k); ell(c, 0, 0, 62, 62, GREEN, 0); line(c, [[-28, 2], [-6, 24], [32, -22]], 14, '#fff'); c.restore(); }
    if (o.welcome) { banana(c, x + w - 40, y + 34, 0.3, 0.2); }
    c.restore(); }
  function banana(c, x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    c.beginPath(); c.moveTo(-80, -30); c.quadraticCurveTo(0, 60, 82, -34); c.quadraticCurveTo(84, -10, 70, 4); c.quadraticCurveTo(0, 70, -70, 0); c.closePath(); c.fillStyle = BAN; c.fill(); c.strokeStyle = INK; c.lineWidth = 9; c.stroke();
    c.beginPath(); c.moveTo(-60, 0); c.quadraticCurveTo(0, 46, 64, -12); c.strokeStyle = 'rgba(160,110,20,0.5)'; c.lineWidth = 6; c.stroke();
    ell(c, -84, -32, 9, 9, '#5a4320', 0); ell(c, 86, -36, 8, 8, '#5a4320', 0); rect(c, -14, 22, 30, 18, '#ffffff', 4, 4); c.restore(); }
  function card(c, x, y, s, rot, bend = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.beginPath(); c.moveTo(-60, -38); c.quadraticCurveTo(0, -38 - bend * 30, 60, -38); c.lineTo(60, 38); c.quadraticCurveTo(0, 38 - bend * 30, -60, 38); c.closePath(); c.fillStyle = '#3d7fd6'; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); rect(c, -44, -16, 24, 18, '#f2c14e', 4, 3); line(c, [[-44, 18], [40, 18]], 6, 'rgba(255,255,255,.7)'); c.restore(); }
  function phoneP(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); rect(c, -20, -38, 40, 76, '#2b3340', 5, 8); rect(c, -14, -30, 28, 56, '#7fc8ff', 0, 4); c.restore(); }
  // o: face, scan (laser 0..1 extra brightness), lcd opts, help (light on), shake, sq, cardSlot
  function kiosk(c, t, o = {}) {
    const sh = (o.shake || 0) * Math.sin(t * 55) * 5, sq = o.sq || 0;
    c.save(); c.translate(sh, 0); c.translate((KX0 + KX1) / 2, CT); c.scale(1 + sq * 0.08, 1 - sq * 0.12); c.translate(-(KX0 + KX1) / 2, -CT);
    // help light pole
    line(c, [[1010, SCRY - 40], [1010, 470]], 10); line(c, [[1010, SCRY - 40], [1010, 470]], 4, '#9aa3ad');
    const on = o.help && (t * 3) % 1 < 0.55; if (on) { c.save(); const g = c.createRadialGradient(1010, 440, 4, 1010, 440, 160); g.addColorStop(0, 'rgba(255,90,70,0.55)'); g.addColorStop(1, 'rgba(255,90,70,0)'); c.fillStyle = g; c.fillRect(850, 280, 320, 320); c.restore(); }
    c.beginPath(); c.arc(1010, 470, 34, Math.PI, 0); c.closePath(); c.fillStyle = on ? '#ff6a5a' : '#a74b45'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); rect(c, 970, 466, 80, 16, '#55606a', 5, 4);
    // tower
    rect(c, KX0, SCRY - 50, KX1 - KX0, CT - SCRY + 50, KBODY, 7, 20); c.fillStyle = KSHADE; c.fillRect(KX0 + 6, CT - 70, KX1 - KX0 - 12, 64);
    scrFace(c, o.face || 'sweet', t, o.lcd || {});
    // receipt slot
    rect(c, RSX - 70, RSY - 10, 140, 20, '#20242a', 5, 8);
    // card terminal on the tower's lower front
    c.restore();
    // card terminal on a short stand, in front of the tower's left edge
    const TX = 795, TY = 1000; line(c, [[TX, TY + 130], [TX, CT - 10]], 14); line(c, [[TX, TY + 130], [TX, CT - 10]], 6, '#55606a');
    rect(c, TX - 62, TY, 124, 140, '#2f3742', 6, 14); rect(c, TX - 46, TY + 14, 92, 54, o.term === 'no' ? '#5a1418' : o.term === 'ok' ? '#103a24' : '#1e2a3c', 4, 6);
    if (o.term === 'no') { line(c, [[TX - 18, TY + 26], [TX + 18, TY + 56]], 7, '#ff8f88'); line(c, [[TX + 18, TY + 26], [TX - 18, TY + 56]], 7, '#ff8f88'); }
    else if (o.term === 'ok') line(c, [[TX - 18, TY + 42], [TX - 4, TY + 56], [TX + 22, TY + 28]], 7, GREEN);
    else { for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(TX, TY + 58, 8 + k * 9, -2.4, -0.7); c.strokeStyle = GLOW; c.lineWidth = 4; c.stroke(); } }
    rect(c, TX - 36, TY + 112, 72, 10, '#11151a', 3, 3); // chip slot
    // scanner glass on the counter, laser lines
    poly(c, [[SX0, CT - 8], [SX1, CT - 8], [SX1 - 14, CT - 30], [SX0 + 14, CT - 30]], '#2a3340', 5);
    const glow = 0.35 + 0.25 * Math.sin(t * 9) + (o.scan || 0);
    c.save(); c.globalAlpha = clamp(glow); for (let k = 0; k < 3; k++) line(c, [[SX0 + 30 + k * 10, CT - 20 + k * 3], [SX1 - 30 - k * 10, CT - 24 + k * 2]], 3, RED); c.restore();
    if (o.scan > 0.2) { c.save(); const g = c.createRadialGradient((SX0 + SX1) / 2, CT - 30, 4, (SX0 + SX1) / 2, CT - 30, 200 * o.scan); g.addColorStop(0, 'rgba(255,60,50,0.45)'); g.addColorStop(1, 'rgba(255,60,50,0)'); c.fillStyle = g; c.fillRect(SX0 - 200, CT - 260, 600, 300); c.restore(); }
  }
  function bagArea(c, t, o = {}) { // scale plate + bag holder + hanging bag; o.banana in bag, o.fly on plate (0..1 present), o.big (giant bag rising)
    rect(c, BX0, CT - 22, BX1 - BX0, 14, '#9aa3ad', 5, 4);
    line(c, [[BX0 + 20, CT - 22], [BX0 + 20, CT - 300]], 8); line(c, [[BX1 - 20, CT - 22], [BX1 - 20, CT - 300]], 8); line(c, [[BX0 + 20, CT - 300], [BX1 - 20, CT - 300]], 8);
    const bw = BX1 - BX0 - 60, bx = BX0 + 30, by = CT - 290, sway = Math.sin(t * 1.4) * 3;
    poly(c, [[bx, by], [bx + bw, by], [bx + bw - 6 + sway, CT - 26], [bx + 6 + sway, CT - 26]], '#f6f6f2', 5);
    line(c, [[bx + 30, by + 10], [bx + 50 + sway, CT - 40]], 3, 'rgba(0,0,0,.15)'); line(c, [[bx + bw - 40, by + 10], [bx + bw - 60 + sway, CT - 40]], 3, 'rgba(0,0,0,.15)');
    if (o.banana) banana(c, bx + bw / 2, by + 150, 0.62, -0.35);
  }
  function fly(c, x, y, s, t, rub) { c.save(); c.translate(x, y); c.scale(s, s); const fl = Math.sin(t * 120) * 0.5;
    c.globalAlpha = 0.6; ell(c, -10, -14, 14, 7, '#dfe9f2', 2, -0.6 + fl); ell(c, 10, -14, 14, 7, '#dfe9f2', 2, 0.6 - fl); c.globalAlpha = 1;
    ell(c, 0, 0, 13, 10, '#22262c', 3); ell(c, 11, -4, 7, 7, '#22262c', 3); ell(c, 14, -6, 3, 3, '#c94a3a', 0);
    if (rub) { const r = Math.sin(t * 30) * 3; line(c, [[14, 2], [20 + r, 8]], 2.5); line(c, [[14, 4], [20 - r, 10]], 2.5); }
    c.restore(); }

  // ---------------- Zed's state over time ----------------
  const ZX = 500, ZX2 = 700, HIPY = FY - 252; // hip height when standing
  const scanTarget = [630 - ZX, CT - 70 - HIPY];
  function zx(t) { if (t < 16.9) return ZX; if (t < 17.25) return lerp(ZX, ZX2, eio(win(t, 16.9, 17.25))); if (t < T.dump[0]) return ZX2; if (t < T.raise[0]) return lerp(ZX2, 540, eio(win(t, ...T.dump))); if (t < 44) return lerp(540, ZX, eio(win(t, T.raise[0], T.raise[0] + 0.8))); return ZX; }
  const heldBan = (rot = -0.4) => (cc, x, y) => banana(cc, x + 6, y - 8, 0.62, rot);
  function swipeU(t) { for (const k of ['swipe1', 'swipe2', 'swipe3']) { const [a, b] = T[k]; if (t >= a && t <= b) return Math.sin(win(t, a, b) * Math.PI); } return 0; }
  function zed(t) {
    const P = (name, tt, extra) => Object.assign(Z.pose(name, tt), { pocketL: 0, pocketR: 0 }, extra || {});
    const stand = (extra) => ({ x: zx(t), y: FY, p: P('idle', t, extra) });
    if (t < T.rub[0] || t >= T.raise[0]) { // swiping the banana over the glass (and the loop back to it)
      const tt = t >= T.raise[0] ? t - 45 : t; const u = swipeU(tt < 0 ? tt + 45 : tt);
      const lift = t >= T.raise[0] ? 1 - eio(win(t, T.raise[0], T.raise[1])) : 0;
      const sx = lerp(-40, 70, u), face = t < T.swipe2[0] && t < 1.2 ? 'smirk' : t < T.rub[0] ? 'confused' : 'smirk';
      return stand({ face: t >= T.raise[1] ? 'smirk' : t >= T.raise[0] ? 'determined' : face, look: [12, 6], hR: [scanTarget[0] + sx, scanTarget[1] - 40 * lift - (1 - u) * 18], armL: [-0.18, -0.12], heldR: heldBan(-0.3) });
    }
    if (t < T.frantic[0]) { const w = Math.sin(t * 30) * 30; return stand({ face: 'determined', hR: [60 + w, -110], hL: [20, -130], armsOver: 1, heldR: heldBan(0.2) }); }
    if (t < T.beep2 + 0.1) { const w = Math.sin(t * 46) * 70; return stand({ face: 'angry', lean: 0.08, hR: [scanTarget[0] + 20 + w, scanTarget[1]], armL: [-0.18, -0.12], heldR: heldBan(-0.3 + w * 0.004) }); }
    if (t < T.bag - 0.4) { const f = t > T.twitch ? { eyes: 'glare', brows: [-0.6, 0.2, -4, 8], mouth: 'grit', extras: ['vein'] } : 'shocked'; return stand({ face: f, look: [12, -4], hR: [scanTarget[0] - 10, scanTarget[1] + 10], heldR: heldBan(-0.3) }); }
    if (t < T.lift) { const u = eio(win(t, T.bag - 0.4, T.bag)); return stand({ face: t > T.alarm ? 'surprised' : 'smirk', look: [-12, 0], hR: [lerp(scanTarget[0], 20, u), lerp(scanTarget[1], -140, u)], hL: [lerp(-40, -150, u), lerp(-10, -150, u)], heldL: u < 0.6 ? null : null, heldR: u < 0.98 ? heldBan(-0.3) : null }); }
    if (t < T.hands) { const u = eout(win(t, T.lift, T.lift + 0.3)); return stand({ face: 'nervous', look: [-10, -4], hL: [lerp(-150, -120, u), lerp(-150, -250, u)], armR: [0.18, 0.12], heldL: heldBan(0.4) }); }
    if (t < T.flyShot) { const k = win(t, T.mega1, T.mega1 + 0.15); return stand({ face: t > T.mega1 ? 'mega' : 'shocked', headSY: t > T.mega1 ? lerp(1, 2.0, eout(k)) : 1, hL: [-110, -330], hR: [110, -330], heldL: heldBan(0.4) }); }
    if (t < T.green) { const puff = t > T.puff - 0.3 && t < T.puff + 0.2; return stand({ face: puff ? { eyes: 'glare', brows: [-0.5, -0.5, -2, -2], mouth: 'whistle' } : 'suspicious', look: [-14, 10], lean: -0.05, hL: [-110, -260], armR: [0.18, 0.12], heldL: heldBan(0.4) }); }
    if (t < T.help) { const u = eio(win(t, T.putback - 0.2, T.putback + 0.3)); return stand({ face: 'smug', look: [-10, 0], hL: [lerp(-110, -150, u), lerp(-260, -150, u)], armR: [0.18, 0.12], heldL: u < 0.95 ? heldBan(0.4) : null }); }
    if (t < T.wave[0]) return stand({ face: t < T.help + 0.4 ? 'surprised' : 'confused', look: [14, -10], armR: [0.18, 0.12], armL: [-0.18, -0.12] });
    if (t < T.jump[0]) return { x: zx(t), y: FY, p: P('wave', t, { face: 'happy', look: [14, -8] }) };
    if (t < T.jump[1] + 0.1) { const u = win(t, ...T.jump); const j = Z.pose('jump', u); return { x: zx(t), y: FY, p: Object.assign(j, { face: 'excited', hL: [-120 + Math.sin(t * 24) * 30, -340], hR: [120 - Math.sin(t * 24) * 30, -340], pocketL: 0, pocketR: 0 }) }; }
    if (t < T.card1 - 0.4) return stand({ face: t < T.waveback + 0.25 ? 'happy' : { eyes: 'half', brows: [0, 0, -2, -2], mouth: 'flat' }, look: [14, -6], armR: [0.18, 0.12], armL: [-0.18, -0.12] });
    // the card
    const termT = [800 - ZX2, 1050 - HIPY];
    if (t > 16.9 && t < 17.25) return { x: zx(t), y: FY, p: P('walk', t, { face: 'determined' }) };
    if (t < T.flip) { const u = eout(win(t, T.card1 - 0.4, T.card1)); return stand({ face: t > T.dec1 ? 'confused' : 'smirk', look: [12, 0], hR: [lerp(60, termT[0] - 30, u), lerp(-60, termT[1], u)], heldR: (cc, x, y) => card(cc, x + 10, y - 6, 0.55, 0.2) }); }
    if (t < T.insert - 0.3) { const k = t < T.card2 ? eio(win(t, T.flip, T.card2 - 0.15)) : 1; const hit = t > T.card2 - 0.12;
      return stand({ face: t > T.dec2 ? 'angry' : 'determined', look: [12, 0], lean: hit ? 0.1 : 0, hR: hit ? [termT[0] - 24, termT[1] + 6] : [lerp(termT[0] - 30, 40, k), lerp(termT[1], -220, k)], heldR: (cc, x, y) => card(cc, x + 10, y - 6, 0.55, 0.2 + (t < T.card2 ? k * TAU : 0), t > T.card2 ? 0.6 * dec(t, T.card2, 3) : 0) }); }
    if (t < T.spit) { const u = eout(win(t, T.insert - 0.3, T.insert)); return stand({ face: 'smug', look: [14, 8], lean: 0.12, hR: [lerp(40, 795 - ZX2 - 20, u), lerp(-80, 1112 - HIPY, u)], heldR: t < T.insert + 0.05 ? (cc, x, y) => card(cc, x + 16, y, 0.55, 1.57) : null }); }
    if (t < T.lean - 0.3) { const hit = t > T.thwack; const d = hit ? clamp((t - T.thwack) * 1.2) : 0;
      return stand({ face: hit ? (t < T.thwack + 0.5 ? 'surprised' : { eyes: 'spiral', brows: null, mouth: 'wavy' }) : 'shocked', lean: hit ? -0.12 * dec(t, T.thwack, 3) : 0, headTilt: hit ? Math.sin(t * 6) * 0.08 : 0, armR: [0.18, 0.12], armL: [-0.18, -0.12], cardHead: hit }); }
    // mid-point: lean in, get scanned, get bagged
    if (t < T.bagShoot) { const u = eout(win(t, T.lean - 0.3, T.lean + 0.2)); const scanned = t > T.scan;
      return stand({ face: scanned ? (t > T.price ? 'scared' : 'shocked') : { eyes: 'squint', look: [10, 10], brows: [-0.5, -0.5, -4, -4], mouth: 'grit' }, lean: 0.42 * u - (scanned ? 0.15 * eout(win(t, T.scan, T.scan + 0.2)) : 0), armL: [-0.18, -0.12], armR: [0.18, 0.12] }); }
    if (t < T.bagged) return stand({ face: 'scream', look: [-10, -14], hL: [-120, -300], hR: [120, -300] });
    if (t < T.rip) { const w = t > T.wriggle[0] && t < T.wriggle[1] ? Math.sin(t * 14) : 0; return stand({ face: 'scared', legL: [-0.15 + w * 0.25, 0.1], legR: [0.15 - w * 0.25, -0.1] }); } // inside the bag: only his legs show
    if (t < T.pay - 0.4) { const k = F.spring(t, T.rip, 0.7, 1, 3.5, 0.35); return stand({ face: t < T.rip + 0.4 ? 'surprised' : 'furious', squash: k, hL: [-150, -300], hR: [150, -300], extras: [] }); }
    if (t < T.cheer[0]) { const u = eout(win(t, T.pay - 0.4, T.pay)); return stand({ face: t > T.approve ? 'surprised' : 'determined', look: [12, 0], hR: [lerp(60, termT[0] - 30, u), lerp(-60, termT[1], u)], heldR: (cc, x, y) => phoneP(cc, x + 8, y - 10, 0.9) }); }
    if (t < T.rcpt[0] + 0.6) return { x: zx(t), y: FY, p: P('celebrate', t, { face: 'joy' }) };
    if (t < T.tear + 0.6) { const u = win(t, T.rcpt[0] + 0.6, T.rcpt[1]); const cry = t > 36.9 && t < T.tear + 0.1; return stand({ face: u < 0.15 ? 'shocked' : cry ? { eyes: 'sad', brows: [-0.55, -0.55, 10, 10], mouth: 'frown', extras: ['tears'] } : t < T.tear ? 'mega' : { eyes: 'dot', brows: [0, 0, 0, 0], mouth: 'flat' }, headSY: !cry && u >= 0.15 && t < T.tear ? 1.8 : 1, hL: u >= 0.15 && t < T.tear ? [-62 + Math.sin(t * 30) * 4, -250] : undefined, hR: u >= 0.15 && t < T.tear ? [62 - Math.sin(t * 30) * 4, -250] : undefined, armsOver: t < T.tear ? 1 : 0, armL: [-0.18, -0.12], armR: [0.18, 0.12] }); }
    if (t < T.dump[0]) { const bl = t > T.blink && t < T.blink + 0.1; return stand({ face: { eyes: bl ? 'closed' : 'dot', brows: [0, 0, 0, 0], mouth: 'flat' }, look: t > T.reset + 0.2 ? [12, -8] : [0, 0], armL: [-0.18, -0.12], armR: [0.18, 0.12] }); }
    // scoop the receipt into the bin, take the banana back out
    if (t < T.raise[0]) { const u = eio(win(t, ...T.dump)); return { x: zx(t), y: FY, p: P('carry', t, { face: u < 1 ? 'pain' : 'determined', look: [-10, 0], hL: [lerp(-60, -200, u), lerp(-120, -230, u)], hR: [lerp(60, -110, u), lerp(-120, -240, u)], heldR: t > T.dump[1] + 0.05 ? heldBan(-0.3) : null }) }; }
    return stand({});
  }
  function kioskState(t) {
    const o = { face: 'sweet', lcd: {} };
    if (t < T.swipe1[1]) { o.face = 'sweet'; }
    else if (t < T.frantic[0]) { o.face = 'bored'; o.lcd.look = [-6, 6]; }
    else if (t < T.beep2) { o.face = 'bored'; o.scan = 0.3; }
    else if (t < T.bag - 0.2) { o.face = t < T.beep2 + 0.6 ? 'open' : 'smug'; o.lcd.count = 'x2'; o.lcd.countK = (t - T.beep2) * 5; o.lcd.big2 = t < T.beep2 + 0.75; o.scan = 0.6 * dec(t, T.beep2, 6); o.sq = 0.5 * dec(t, T.beep2, 9); }
    else if (t < T.alarm) { o.face = 'smug'; o.lcd.count = 'x2'; }
    else if (t < T.green) { o.face = t < T.flyShot ? 'angry' : 'smug'; o.lcd.red = 1; o.help = 1; o.sq = 0.5 * dec(t, T.alarm, 9); o.shake = t < T.alarm + 0.5 ? 0.4 : 0; }
    else if (t < T.help) { o.face = 'tired'; o.lcd.green = t < T.green + 0.5; o.lcd.count = 'x2'; }
    else if (t < T.card1 - 0.3) { o.face = 'wait'; o.help = 1; }
    else if (t < T.insert) { o.face = t > T.dec2 ? 'giggle' : t > T.dec1 ? 'smug' : 'look'; o.lcd.card = t > T.dec1 && ((t > T.dec1 && t < T.dec1 + 0.5) || t > T.dec2) ? 'DECLINED' : 'TAP'; o.term = (t > T.dec1 && t < T.flip) || t > T.dec2 ? 'no' : ''; o.lcd.look = [-8, 4]; o.sq = 0.4 * dec(t, T.dec2, 9) * (t > T.dec2 ? 1 : 0); }
    else if (t < T.lean) { o.face = t < T.spit ? 'sly' : 'giggle'; o.sq = t > T.spit ? 0.6 * dec(t, T.spit, 9) : 0; o.shake = t > T.spit && t < T.spit + 0.8 ? 0.4 : 0; }
    else if (t < T.bagShoot + 0.4) { o.face = t < T.scan ? 'sly' : t < T.sly ? 'open' : 'evil'; o.scan = t > T.lock[0] && t < T.scan + 0.3 ? 0.8 : 0; o.lcd.him = t > T.price; o.lcd.himK = (t - T.price) * 5; if (t > T.sly) o.lcd.him = 0; o.lcd.look = [-8, 8]; }
    else if (t < T.rip) { o.face = 'giggle'; o.shake = 0.25; }
    else if (t < T.pay) { o.face = t < T.rip + 0.4 ? 'open' : 'smug'; }
    else if (t < T.rcpt[0]) { o.face = t < T.approve ? 'look' : 'sweet'; o.term = t > T.approve ? 'ok' : ''; o.lcd.tick = t > T.approve; o.lcd.tickK = (t - T.approve) * 5; }
    else if (t < T.tear) { o.face = t < T.rcpt[0] + 0.8 ? 'sweet' : 'giggle'; o.shake = 0.3; o.term = 'ok'; }
    else if (t < T.reset) { o.face = 'tired'; }
    else { o.face = 'sweet'; o.lcd.welcome = t < 44.9; }
    return o;
  }
  // the receipt: a ribbon from the slot that pours down and coils up around him
  function rcptK(t) { return win(t, T.rcpt[0], T.rcpt[1]); }
  function pileH(t) { if (t < T.rcpt[0] + 0.5 || t >= T.dump[0] + 0.2) return 0; return 360 * eio(win(t, T.rcpt[0] + 0.5, T.rcpt[1] + 0.3)); }
  function receipt(c, t) {
    if (t < T.rcpt[0] || t >= T.dump[0] + 0.2) return;
    const k = rcptK(t), torn = t > T.tear;
    // ribbon from slot down to the pile, wavy
    const top = torn ? lerp(RSY, FY - pileH(t) - 30, eout(win(t, T.tear, T.tear + 0.5))) : RSY;
    const L0 = t < T.rcpt[0] + 0.5 ? (t - T.rcpt[0]) * 560 : 9999; const yEnd = Math.min(top + L0, FY - pileH(t) - 10);
    if (yEnd > top + 4) { c.save(); c.beginPath(); for (let y = top; y <= yEnd; y += 12) { const x = RSX + Math.sin(y * 0.02 + t * 8) * 16 * (y - top) / 300 - (y - top) * 0.35; y === top ? c.moveTo(x - 36, y) : c.lineTo(x - 36, y); }
      for (let y = yEnd; y >= top; y -= 12) { const x = RSX + Math.sin(y * 0.02 + t * 8) * 16 * (y - top) / 300 - (y - top) * 0.35; c.lineTo(x + 36, y); } c.closePath(); c.fillStyle = '#fdfdf8'; c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke();
      c.globalAlpha = 0.35; for (let y = top + 16; y < yEnd; y += 22) { const x = RSX + Math.sin(y * 0.02 + t * 8) * 16 * (y - top) / 300 - (y - top) * 0.35; line(c, [[x - 24, y], [x + 18 - (y % 3) * 6, y]], 3, '#555'); } c.restore(); }
  }
  function pile(c, t) { const h = pileH(t); if (h < 4) return; const cx = ZX2 + 20, wv = 260;
    c.save(); c.beginPath(); c.moveTo(cx - wv - 80, FY + 10); for (let k = 0; k <= 30; k++) { const u = k / 30, x = cx - wv - 80 + u * (wv * 2 + 160), y = FY - h * Math.pow(Math.sin(u * Math.PI), 0.6) + Math.sin(k * 2.1 + t * 3) * 5; c.lineTo(x, y); } c.lineTo(cx + wv + 80, FY + 10); c.closePath(); c.fillStyle = '#fbfbf6'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); c.clip();
    for (let i = 0; i < 70; i++) { const x = cx - wv - 60 + hsh(i, 1) * (wv * 2 + 120), y = FY - hsh(i, 2) * h; c.save(); c.translate(x, y); c.rotate((hsh(i, 3) - 0.5) * 1.2); c.beginPath(); c.ellipse(0, 0, 50, 18, 0, 0, TAU); c.strokeStyle = 'rgba(20,20,24,.45)'; c.lineWidth = 3.5; c.stroke(); c.restore(); }
    c.restore(); }
  function giantBag(c, t) { // shoots up from the bagging area and drops over him
    if (t < T.bagShoot || t >= T.rip + 0.4) return;
    const u = win(t, T.bagShoot, T.bagged), w = 300, h = 520;
    let x, y, sx = 1, sy = 1, rot = 0;
    if (t < T.bagged) { const a = eout(u); x = lerp((BX0 + BX1) / 2, ZX2, a); y = lerp(CT - 200, FY - 760, Math.sin(a * Math.PI * 0.5)) - Math.sin(a * Math.PI) * 220; rot = lerp(-0.6, 0, a); sx = lerp(0.4, 1, a); sy = sx; }
    else { const d = F.spring(t, T.bagged, 0, 1, 3, 0.3); x = ZX2; y = lerp(FY - 760, FY - h - 120, clamp(d)); const wr = t > T.wriggle[0] && t < T.wriggle[1] ? 1 : 0; rot = wr * Math.sin(t * 14) * 0.06; sx = 1 + wr * Math.sin(t * 22) * 0.05; sy = 1 - wr * Math.sin(t * 22) * 0.04; }
    const ripK = t > T.rip ? win(t, T.rip, T.rip + 0.12) : 0;
    c.save(); c.translate(x, y + h); c.rotate(rot); c.scale(sx, sy); c.globalAlpha = 1 - ripK;
    poly(c, [[-w / 2, -h], [w / 2, -h], [w / 2 + 20, -10], [-w / 2 - 20, -10]], '#f6f6f2', 7);
    // handles
    c.beginPath(); c.arc(-60, -h, 40, Math.PI, 0); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); c.beginPath(); c.arc(60, -h, 40, Math.PI, 0); c.stroke();
    // a smile printed on the bag (store logo), and bumps where he pushes
    c.globalAlpha = (1 - ripK) * 0.85; { const cy = -h * 0.55; line(c, [[-70, cy - 40], [-48, cy - 40], [-30, cy + 20], [44, cy + 20], [58, cy - 24], [-40, cy - 24]], 10, RED); ell(c, -20, cy + 42, 10, 10, RED, 0); ell(c, 36, cy + 42, 10, 10, RED, 0); txt(c, 'MART', 0, cy + 100, 44, RED); }
    if (t > T.wriggle[0] && t < T.wriggle[1]) { const b = Math.sin(t * 9); ell(c, b > 0 ? 120 : -120, -h * 0.5 + Math.sin(t * 5) * 60, 26, 30, null, 4); }
    for (let k = 0; k < 4; k++) line(c, [[-w / 2 + 30 + k * 70, -h + 30], [-w / 2 + 40 + k * 70 + Math.sin(t * 3 + k) * 10, -40]], 3, 'rgba(0,0,0,.12)');
    c.restore();
    if (ripK > 0 && ripK < 1) { for (let i = 0; i < 10; i++) { const a = i * TAU / 10; c.save(); c.globalAlpha = 1 - ripK; c.translate(ZX2 + Math.cos(a) * 200 * (0.5 + ripK), FY - 300 + Math.sin(a) * 260 * (0.5 + ripK)); c.rotate(a + ripK * 3); poly(c, [[-30, -10], [30, -16], [26, 12], [-24, 16]], '#f6f6f2', 4); c.restore(); } }
  }

  // ---------------- the world, drawn in world px ----------------
  function world(c, t, o = {}) {
    store(c, t); attendant(c, t);
    counter(c);
    bin(c, t, true);
    const ks = kioskState(t);
    // the card flying out of the slot
    kiosk(c, t, ks);
    const inBag = (t >= T.bag && t < T.lift) || (t >= T.putback + 0.15 && t < T.dump[1]);
    bagArea(c, t, { banana: inBag });
    // fly on the scale during the red alarm (tiny in the world, big in the macro)
    if (t >= T.alarm && t < T.flyoff) fly(c, BX1 - 50, CT - 30, 0.9, t, true);
    if (t >= T.flyoff && t < 13.2) { const u = t - T.flyoff; const fx = BX1 - 50 + Math.sin(u * 7) * 140 + u * 60, fy = CT - 30 - u * 260 + Math.cos(u * 9) * 60; fly(c, fx, fy, 1.1, t, false); }
    const z = zed(t);
    if (z) { const p = z.p; p.light = -0.35; p.rim = 'rgba(255,250,235,0.5)'; F.contactShadow(c, z.x, FY + 4, 90, p.air || 0, 0.22);
      const r0 = Z.draw(c, z.x, z.y, 1, p, t), inv = c.getTransform().inverse(), tw = (q) => { const d = new DOMPoint(q.x, q.y).matrixTransform(inv); return { x: d.x, y: d.y }; };
      const r = { head: Object.assign(tw(r0.head), { r: 82 }), hands: r0.hands.map((h) => (h ? tw(h) : h)) };
      if (t > T.dump[0] - 0.4 && t < T.dump[1] + 0.05 && r.hands[0] && r.hands[1]) { const mx = (r.hands[0].x + r.hands[1].x) / 2, my = (r.hands[0].y + r.hands[1].y) / 2 - 20; for (let i = 0; i < 7; i++) { c.save(); c.translate(mx + Math.sin(i * 2) * 50, my + Math.cos(i * 3) * 30); c.rotate(i); c.beginPath(); c.ellipse(0, 0, 60, 22, 0, 0, TAU); c.fillStyle = '#fbfbf6'; c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.restore(); } }
      if (p.cardHead) { const hd = r.head; card(c, hd.x + 10, hd.y - hd.r * 0.78, 0.5, -0.25); }
      if (t > T.puff - 0.1 && t < T.puff + 0.35) { const hd = r.head, k = win(t, T.puff - 0.1, T.puff + 0.35); c.save(); c.globalAlpha = 0.6 * (1 - k); for (let i = 0; i < 4; i++) ell(c, hd.x - 60 - k * 160 - i * 20, hd.y + 30 + k * 120 + i * 8, 16 + i * 6, 12 + i * 4, '#ffffff', 0); c.restore(); }
    }
    giantBag(c, t);
    pile(c, t); receipt(c, t);
    // a receipt the end of which flutters down after the tear
    if (t > T.tear && t < T.reset + 0.6) { const u = win(t, T.tear, T.reset + 0.4); c.save(); c.translate(RSX - 120 - u * 60 + Math.sin(u * 9) * 40, lerp(RSY + 40, FY - pileH(t) - 40, eout(u))); c.rotate(Math.sin(u * 9) * 0.4); rect(c, -36, -50, 72, 100, '#fdfdf8', 4, 2); c.restore(); }
    // card flying out at him (world part)
    if (t > T.spit && t < T.thwack) { const u = win(t, T.spit, T.thwack); card(c, lerp(795, ZX2 + 20, u), lerp(1117, FY - 520, u) - Math.sin(u * Math.PI) * 40, 0.55, u * TAU * 2); }
    if (o.fg) o.fg(c);
  }

  // ---------------- camera ----------------
  const shakeAt = (t, th, k = 12, d = 0.3) => (t >= th && t < th + d ? Math.sin((t - th) * 90) * k * (1 - (t - th) / d) : 0);
  function cam(c, fx, fy, z, roll, t, sh = 0) { const hx = F.noise(t * 0.7, 1) * 5, hy = F.noise(t * 0.6, 2) * 5; c.translate(W / 2, HH / 2); c.rotate(roll + F.noise(t * 0.5, 3) * 0.004); c.scale(z, z); c.translate(-(fx + hx + sh), -(fy + hy + sh * 0.6)); }
  const HITS = [T.beep2, T.alarm, T.mega1, T.card2, T.thwack, T.scan, T.bagged, T.rip, T.approve];
  const hitShake = (t) => HITS.reduce((a, h) => a + shakeAt(t, h, 10, 0.28), 0);
  // shot: [start, fx0, fy0, z0, fx1, fy1, z1, roll]
  const SH = [
    [0.0, 720, 1080, 1.45, 725, 1075, 1.5, 0],            // 1 WIDE frame 0: banana over the glass, kiosk smiling (swipe 1: silence)
    [0.95, 920, 690, 3.4, 920, 695, 3.7, 0.03],             // 2 MACRO screen: bored eyes
    [1.6, 600, 1130, 2.6, 610, 1135, 2.8, -0.05],           // 3 LOW CU: swipes 2 and 3 over the laser, nothing
    [3.25, 500, 1000, 2.6, 500, 990, 2.75, 0.04],           // 4 CU: rubs the sticker on his shirt
    [4.2, 560, 1120, 1.9, 565, 1125, 2.1, 0],               // 5 MED: frantic swiping (speed blur)
    [5.65, 920, 690, 3.0, 920, 690, 3.6, -0.04],            // 6 MACRO screen: BEEP BEEP x2
    [6.7, 500, 985, 3.3, 500, 980, 3.8, -0.12],             // 7 DUTCH ECU his eye twitch
    [7.7, 660, 1060, 1.35, 650, 1060, 1.42, 0],               // 8 MED: puts banana in the bag -> RED ALARM
    [9.0, 590, 1010, 1.5, 580, 995, 1.62, 0.03],           // 9 MED: lifts banana out, hands up: still red -> stretch scream
    'scale',                                                // 10 MACRO INSERT: a fly on the bagging scale rubbing its hands
    [11.05, 440, 1030, 2.1, 440, 1020, 2.25, 0],            // 11 CU: he blows; the fly buzzes off; GREEN
    [12.0, 650, 1060, 1.5, 650, 1060, 1.55, 0],             // 12 WIDE: puts it back; kiosk 'wait' + help light
    [13.5, 960, 1120, 0.88, 980, 1120, 0.91, 0],          // 13 WIDE STORE: he waves and jumps; the attendant on her phone far back
    [15.35, 1500, 1260, 3.0, 1500, 1250, 3.2, 0],           // 14 CU attendant: looks up, waves back happily... phone again
    [16.15, 500, 990, 2.7, 500, 985, 2.85, 0],              // 15 CU his deadpan, fg blur
    [16.9, 760, 1040, 2.3, 765, 1045, 2.5, 0.04],           // 16 MED: taps card -> DECLINED; flips it; SLAMS it -> DECLINED (screen giggles)
    [19.3, 770, 1070, 2.5, 780, 1070, 2.7, -0.03],          // 17 MED: inserts the card; kiosk sly
    'cardlens',                                             // 18 AT THE LENS: the card shoots out at us
    [20.7, 700, 1010, 2.3, 700, 1005, 2.4, 0],              // 19 CU: card stuck on his forehead, dizzy
    [21.7, 700, 1060, 1.75, 690, 1050, 1.95, 0.05],         // 20 MED low: he leans in to glare at the scanner
    'pov',                                                  // 21 KIOSK POV: lock-on on his face, laser sweep, BEEP
    [24.25, 920, 690, 3.2, 920, 690, 3.5, 0],               // 22 MACRO screen: HIS face, $0.99 ... evil grin
    [25.4, 560, 1020, 1.2, 560, 1040, 1.3, 0],              // 23 WIDE: the giant bag shoots up and bags him
    [27.0, 700, 1180, 2.0, 700, 1180, 2.15, -0.06],         // 24 DUTCH: the bag wriggles; kiosk giggles behind
    [28.4, 700, 1050, 1.45, 700, 1050, 1.5, 0],             // 25 WIDE: RIP, he bursts out, furious
    [29.6, 760, 1040, 2.3, 765, 1035, 2.5, 0],              // 26 MED: taps his phone -> green tick
    [30.7, 720, 1060, 1.3, 640, 1060, 1.36, 0],             // 27 WIDE: false victory dance
    [32.4, 820, 900, 2.3, 820, 910, 2.45, 0.04],             // 28 MACRO slot: the receipt starts... and keeps going
    [33.6, 720, 1100, 1.25, 650, 1120, 1.3, 0],             // 29 WIDE: the receipt pours down and piles up around him
    'rcptlens',                                             // 30 AT THE LENS: receipt fills the screen
    [36.9, 720, 1040, 1.4, 720, 1040, 1.45, 0],             // 31 WIDE: buried to the chest; it TEARS; the last bit flutters down (silence)
    [39.3, 920, 690, 3.3, 920, 690, 3.6, 0],                // 32 MACRO screen: it RESETS: welcome, scan your item
    [40.1, 700, 990, 2.7, 700, 985, 2.85, 0],               // 33 CU: blink. deadpan.
    [41.0, 520, 1180, 1.55, 500, 1170, 1.62, 0],              // 34 MED: dumps the receipt in the bin, takes the banana back
    [42.3, 725, 1075, 1.5, 720, 1080, 1.45, 0],            // 35 WIDE = frame 0 (loop)
  ];
  const STARTS = { scale: 10.15, cardlens: 20.15, pov: 22.75, rcptlens: 35.9 };
  const CUT = SH.map((s) => (typeof s === 'string' ? STARTS[s] : s[0])); CUT.push(DURATION);

  // ---------------- inserts ----------------
  function insertScale(c, t) { // overhead macro of the bagging scale: the fly
    c.fillStyle = '#8b98a6'; c.fillRect(0, 0, W, HH); const br = F.noise(t, 3) * 6; c.save(); c.translate(540 + br, 980); c.rotate(-0.06);
    rect(c, -480, -560, 960, 1120, '#aeb6c1', 10, 30); for (let k = -5; k <= 5; k++) line(c, [[-460, k * 100], [460, k * 100]], 3, 'rgba(0,0,0,.08)');
    // banana in his hand drifting at the edge
    banana(c, -420, -760, 2.2, 0.5);
    fly(c, 60, 120, 9, t, true); c.restore();
    // a red alert glow pulsing
    c.save(); c.globalAlpha = 0.08 + 0.06 * Math.sin(t * 25); c.fillStyle = RED; c.fillRect(0, 0, W, HH); c.restore();
    F.reticle(c, 600, 1100, 360, 300, win(t, 10.25, 10.5), { color: '#ffd0cc' }); }
  function insertCardLens(c, t) { const u = win(t, T.spit, T.thwack); c.fillStyle = WALL; c.fillRect(0, 0, W, HH); c.save(); c.translate(540, 1000); c.scale(2.6, 2.6); c.translate(-920, -930); kiosk(c, t, { face: 'giggle', shake: 0.4 }); c.restore();
    F.zoomLines(c, 540, 980, t, { n: 26, color: 'rgba(255,255,255,0.55)' });
    const z = lerp(0.8, 9, Math.pow(u, 2)); card(c, 540, 1030, z, u * 7, 0);
    if (u > 0.9) F.flash(c, W, HH, (u - 0.9) / 0.1 * 0.5, t); }
  function insertPOV(c, t) { // the kiosk's view: his face through the scanner glass, a lock-on
    c.fillStyle = '#20283a'; c.fillRect(0, 0, W, HH);
    c.save(); c.translate(540, 1150); c.scale(2.6, 2.6); const lean = eout(win(t, 22.75, 23.2));
    Z.draw(c, 0, 380 - lean * 30, 1, Object.assign(Z.pose('idle', t), { pocketL: 0, pocketR: 0, face: t > T.scan ? 'shocked' : { eyes: 'squint', brows: [-0.5, -0.5, -4, -4], mouth: 'grit' }, look: [0, 12], armL: [-0.18, -0.12], armR: [0.18, 0.12], light: 0, lean: 0 }), t); c.restore();
    // red tint and scanlines: we are the machine
    c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(255,120,110,0.55)'; c.fillRect(0, 0, W, HH); c.restore();
    c.fillStyle = 'rgba(0,0,0,0.12)'; for (let y = 0; y < HH; y += 8) c.fillRect(0, y, W, 3);
    const k = win(t, T.lock[0], T.lock[0] + 0.35); F.reticle(c, 540, 760, 420, 420, k, { color: '#ff6a5a', lw: 9 });
    if (t > T.lock[0] + 0.4) { const sy = lerp(480, 1060, (Math.sin((t - T.lock[0]) * 6) + 1) / 2); c.save(); c.globalAlpha = 0.85; line(c, [[60, sy], [1020, sy]], 10, '#ff3b30'); c.globalAlpha = 0.25; line(c, [[60, sy], [1020, sy]], 40, '#ff3b30'); c.restore(); }
    if (t > T.scan) { c.save(); c.globalAlpha = 1 - win(t, T.scan, T.scan + 0.2); c.fillStyle = '#fff'; c.fillRect(0, 0, W, HH); c.restore(); txt(c, 'ITEM 001', 540, 1260, 72, '#ffd0cc'); }
    // glass edge in the foreground, blurred
    F.dof(c, 10, (cc) => { cc.fillStyle = 'rgba(30,36,48,0.9)'; cc.fillRect(0, 1560, W, 400); cc.fillRect(0, 0, W, 200); }); }
  function insertRcptLens(c, t) { const u = win(t, ...T.lens); c.fillStyle = WALL; c.fillRect(0, 0, W, HH); c.save(); c.translate(540, 1000); c.scale(2.4, 2.4); c.translate(-900, -880); kiosk(c, t, { face: 'giggle', shake: 0.5, term: 'ok' }); c.restore();
    // a fat ribbon of receipt curling at the lens
    for (let i = 0; i < 7; i++) { const v = clamp(u * 1.4 - i * 0.08); if (v <= 0) continue; const z = lerp(0.6, 5, v * v); c.save(); c.translate(540 + Math.sin(i * 2.1) * 260 * v, 940 + v * 500); c.rotate(Math.sin(i * 1.7) * 0.8 + v * 2); c.scale(z, z); c.beginPath(); c.moveTo(-80, -20); c.bezierCurveTo(-30, -60, 30, 20, 80, -20); c.lineTo(80, 20); c.bezierCurveTo(30, 60, -30, -20, -80, 20); c.closePath(); c.fillStyle = '#fdfdf8'; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); c.restore(); }
    F.zoomLines(c, 540, 900, t, { n: 22, color: 'rgba(255,255,255,0.45)' }); }

  // ---------------- frame ----------------
  const badgeStr = 'me vs the self checkout';
  function badge(c) { c.save(); c.font = '700 54px "Fredoka"'; const w = c.measureText(badgeStr).width + 80; c.shadowColor = 'rgba(0,0,0,.25)'; c.shadowBlur = 14; c.fillStyle = 'rgba(255,255,255,0.96)'; c.beginPath(); c.roundRect(540 - w / 2, 170, w, 92, 46); c.fill(); c.shadowBlur = 0; c.fillStyle = INK; c.textAlign = 'center'; c.fillText(badgeStr, 540, 234); c.restore(); }
  const FG = { 3: 'L', 7: 'L', 14: 'R', 16: 'L', 25: 'L' }; // shots with a blurred foreground silhouette (0-based)
  function explainer(ctx, Wc, Hc, t) { ctx.save(); ctx.scale(Wc / W, Hc / HH); let i = 0; while (i < SH.length - 1 && t >= CUT[i + 1]) i++;
    const s = SH[i], u = (t - CUT[i]) / (CUT[i + 1] - CUT[i]);
    if (typeof s === 'string') { ({ scale: insertScale, cardlens: insertCardLens, pov: insertPOV, rcptlens: insertRcptLens })[s](ctx, t); F.light(ctx, W, HH, 'indoor', t); }
    else { const e = eio(u); ctx.save(); let fx = lerp(s[1], s[4], e), fy = lerp(s[2], s[5], e), z = lerp(s[3], s[6], e);
      if (i === 5) z += 0.5 * eout(win(t, T.beep2, T.beep2 + 0.12));
      if (i === 7) z += 0.35 * eout(win(t, T.alarm, T.alarm + 0.12));
      if (i === 8) z += 0.45 * eout(win(t, T.mega1, T.mega1 + 0.12));
      if (i === 21) z += 0.5 * eout(win(t, T.sly, T.sly + 0.15));
      if (i === 15) z += 0.3 * eout(win(t, T.card2 - 0.1, T.card2 + 0.05));
      cam(ctx, fx, fy, z, s[7], t, hitShake(t)); world(ctx, t); ctx.restore();
      if (FG[i] === 'L') F.fgHead(ctx, -60, 1640, 180, t); if (FG[i] === 'R') F.fgHead(ctx, 1120, 1520, 240, t, { color: 'rgba(60,66,74,0.9)' });
      F.light(ctx, W, HH, 'indoor', t); F.grade(ctx, W, HH); }
    if (t > T.alarm && t < T.green && typeof s !== 'string') { ctx.save(); ctx.globalAlpha = 0.07 + 0.07 * Math.sin(t * 25); ctx.fillStyle = RED; ctx.fillRect(0, 0, W, HH); ctx.restore(); }
    // whoosh frames between fast shots
    for (const ct of [T.flyShot, STARTS.cardlens, STARTS.pov, STARTS.rcptlens, T.bagShoot - 0.15]) if (t > ct - 0.05 && t < ct + 0.05) F.flash(ctx, W, HH, (t - ct + 0.05) / 0.1, t);
    badge(ctx); ctx.restore(); }
  function scoreSound(k) { }
  window.BEATS = SH.map((_, i) => ({ id: 'shot' + (i + 1), s: CUT[i], e: CUT[i + 1] }));
  window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
  window.thumbnail = (ctx, Wc, Hc) => explainer(ctx, Wc, Hc, 26.6);
  window.__CUTS = CUT; window.__T = T;
})();
