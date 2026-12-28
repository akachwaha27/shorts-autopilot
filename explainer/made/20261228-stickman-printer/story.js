// me vs my printer — wordless Zed stickman Short (Zorbly AI), 44 s, 9:16.
// Zed (explainer/stickman/zorbly_stick.js) + Film kit (explainer/stickman/film.js), loaded with build.js --pre.
// One continuous world over story time; each shot is a camera setup on it, plus 5 inserts (laptop screen, overhead slam,
// drawer at the lens, paper Zed on the floor, pages at the lens).
(function () {
  const W = 1080, HH = 1920, TAU = Math.PI * 2, DURATION = 44.0;
  const Z = window.ZStick, F = window.Film;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
  const win = (t, a, b) => clamp((t - a) / (b - a));
  const eio = F.ease.inOut, eout = F.ease.out, ein = F.ease.in, eback = F.ease.back;
  const dec = (t, a, d = 6) => (t >= a ? Math.exp(-(t - a) * d) : 0);
  const hsh = (x, y = 0) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  const INK = '#141418';
  const WALL = '#e6d3b3', WALL2 = '#d8c19c', FLOOR = '#a87a55', FLOOR2 = '#946a48', DESK = '#c58c55', DESK2 = '#9e6b3e';
  const PBODY = '#f1f2f4', PSHADE = '#cfd5dc', PDARK = '#3b414b', LCD = '#17372e', GLOW = '#8ff5c0', CYAN = '#2fb6e6';
  const line = (c, pts, lw, col = INK) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  const ell = (c, x, y, rx, ry, fill, lw = 6, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.stroke(); } };
  const rect = (c, x, y, w, h, fill, lw = 6, r = 0) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } };
  const poly = (c, pts, fill, lw = 6) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } };

  // ---------------- timeline (story seconds) ----------------
  const T = {
    click: 0.55, whirr: 1.55, scoot: [2.65, 3.25], reach: 3.3, suck: 3.85, jam: 4.05, twitch: 5.05, clicks: [5.62, 6.3],
    stand: 6.8, tug: [7.0, 9.6], release: 9.6, land: 10.15, crash: 10.9, books: [11.08, 11.24, 11.42], giggle: 11.7,
    windup: [12.75, 13.5], slam: 13.85, drawerLens: [14.55, 15.25], oof: 15.45, sitdown: 15.7, tongue: 15.95,
    ink: 16.95, huh: 18.0, det: 18.45, lid: 18.95, pull: 19.3, shake: [19.5, 20.15], bulge: [20.35, 20.95], splat: 21.05, blinks: [21.7, 22.0],
    laugh: 22.5, shove: 23.85, sly: 25.0, roll: 25.2, suck2: [25.7, 26.65], printZ: [27.1, 27.8], flutter: [27.8, 28.4], zblink: 28.75, zshock: 29.05,
    stand3d: 29.75, boing: 29.9, land3: 30.25, yank: 31.15, plugin: 31.9, boot: 32.1, page: [32.7, 33.3], ding: 33.3, hug: 34.55,
    evil: 35.9, aval: [36.7, 38.6], last: [40.15, 40.9], lowink: 40.95, blink2: 41.5, wipe: [41.85, 42.3],
  };

  // ---------------- the room (world px; floor at y 1500) ----------------
  const FY = 1500, DY = 1190, PX0 = 620, PX1 = 880, PCX = 750, PTOP = 990, SLY = 1128;
  function room(c, t) {
    c.fillStyle = WALL; c.fillRect(-900, -200, 3200, FY + 200);
    c.fillStyle = WALL2; c.fillRect(-900, FY - 230, 3200, 230); line(c, [[-900, FY - 230], [2300, FY - 230]], 5, 'rgba(0,0,0,.25)');
    // window with morning sky
    const wx = 40, wy = 470, ww = 300, wh = 420;
    rect(c, wx - 18, wy - 18, ww + 36, wh + 36, '#f6efe2', 6, 10);
    const g = c.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, '#8fc6f0'); g.addColorStop(1, '#e8f4ff'); c.fillStyle = g; c.fillRect(wx, wy, ww, wh);
    c.save(); c.beginPath(); c.rect(wx, wy, ww, wh); c.clip(); F.sun(c, wx + 80, wy + 110, 30, t); F.clouds(c, 900, t, wy + 120, 4, 0.4); F.hills(c, 900, wy + wh - 40, 50, '#9cc98a', 0, 3); c.restore();
    line(c, [[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], 10, '#f6efe2'); line(c, [[wx, wy + wh / 2], [wx + ww, wy + wh / 2]], 10, '#f6efe2'); rect(c, wx, wy, ww, wh, null, 6);
    // breathing curtain
    const cw = 70 + Math.sin(t * 1.3) * 6; c.beginPath(); c.moveTo(wx - 30, wy - 40); c.lineTo(wx - 30 + cw, wy - 40);
    for (let k = 0; k <= 8; k++) { const yy = wy - 40 + k * (wh + 120) / 8; c.lineTo(wx - 30 + cw + Math.sin(t * 1.6 + k * 0.8) * 8, yy); } c.lineTo(wx - 30, wy + wh + 80); c.closePath(); c.fillStyle = '#d9695a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke();
    line(c, [[wx - 50, wy - 40], [wx + ww + 50, wy - 40]], 10);
    // wall clock: almost 9
    const cx = 960, cy = 620, mm = 52 + t * 0.18; ell(c, cx, cy, 70, 70, '#fffaf0', 7); for (let k = 0; k < 12; k++) { const a = k * TAU / 12; line(c, [[cx + Math.sin(a) * 54, cy - Math.cos(a) * 54], [cx + Math.sin(a) * 62, cy - Math.cos(a) * 62]], 4); }
    const am = mm / 60 * TAU, ah = (8 + mm / 60) / 12 * TAU, as = Math.floor(t) / 60 * TAU * 6; line(c, [[cx, cy], [cx + Math.sin(ah) * 32, cy - Math.cos(ah) * 32]], 8); line(c, [[cx, cy], [cx + Math.sin(am) * 50, cy - Math.cos(am) * 50]], 5); line(c, [[cx, cy], [cx + Math.sin(as) * 52, cy - Math.cos(as) * 52]], 2.5, '#d9453b'); ell(c, cx, cy, 6, 6, INK, 0);
    // poster
    rect(c, 1150, 560, 200, 260, '#f2c14e', 6, 8); ell(c, 1250, 650, 50, 50, '#fff', 5); line(c, [[1190, 760], [1310, 760]], 8);
    // floor planks
    c.fillStyle = FLOOR; c.fillRect(-900, FY, 3200, 600); for (let k = 0; k < 9; k++) line(c, [[-900, FY + 18 + k * k * 9], [2300, FY + 18 + k * k * 9]], 3, FLOOR2);
    line(c, [[-900, FY], [2300, FY]], 6);
    // outlet under the desk on the right
    rect(c, 980, 1350, 56, 80, '#f4f1ea', 5, 8); ell(c, 1000, 1380, 4, 8, INK, 0); ell(c, 1016, 1380, 4, 8, INK, 0); ell(c, 1000, 1408, 4, 8, INK, 0); ell(c, 1016, 1408, 4, 8, INK, 0);
  }
  function bookshelf(c, t, o = {}) { const x0 = -560, x1 = -250, sh = o.shake ? Math.sin(t * 60) * o.shake * 6 : 0; c.save(); c.translate(sh, 0);
    rect(c, x0, 880, x1 - x0, FY - 880, '#8a5a3a', 7, 6); const cols = ['#d9534f', '#5b8ad6', '#f2c14e', '#6bb36b', '#9b6bc9', '#e58f4a'];
    for (let s = 0; s < 4; s++) { const y = 900 + s * 150; line(c, [[x0 + 10, y + 140], [x1 - 10, y + 140]], 8, '#5e3a24'); let x = x0 + 22;
      for (let b = 0; b < 8; b++) { const bw = 26 + hsh(b, s) * 14, bh = 90 + hsh(s, b) * 40; if (s === 0 && o.gone && b >= 3 && b < 3 + o.gone) { x += bw + 3; continue; } rect(c, x, y + 140 - bh, bw, bh, cols[(b + s * 2) % 6], 4, 3); x += bw + 3; if (x > x1 - 40) break; } }
    c.restore(); }
  function desk(c) { rect(c, 375, DY, 740, 26, DESK, 6, 6); rect(c, 400, DY + 24, 26, FY - DY - 24, DESK2, 5, 3); rect(c, 1064, DY + 24, 26, FY - DY - 24, DESK2, 5, 3); line(c, [[380, DY + 6], [1110, DY + 6]], 3, 'rgba(255,255,255,.35)'); }
  function laptop(c) { rect(c, 400, DY - 12, 112, 12, '#c4cad3', 5, 4); poly(c, [[505, DY - 10], [520, DY - 12], [552, DY - 158], [538, DY - 160]], '#aeb6c1', 5); ell(c, 543, DY - 90, 7, 7, '#e8edf3', 0); }
  function mug(c, t) { rect(c, 560, DY - 64, 44, 64, '#e9e3d6', 5, 8); c.beginPath(); c.arc(604, DY - 34, 14, -1.4, 1.4); c.strokeStyle = INK; c.lineWidth = 5; c.stroke();
    for (let k = 0; k < 2; k++) { c.save(); c.globalAlpha = 0.35; line(c, [[576 + k * 12, DY - 74], [572 + k * 12 + Math.sin(t * 2 + k) * 8, DY - 110], [580 + k * 12 + Math.sin(t * 2.4 + k) * 10, DY - 150]], 4, '#fff'); c.restore(); } }
  function chair(c, x, o = {}) { const y = 1262; c.save(); c.translate(x, 0); if (o.rot) { c.translate(0, FY); c.rotate(o.rot); c.translate(0, -FY); }
    line(c, [[0, y + 14], [0, FY - 40]], 12); line(c, [[0, y + 14], [0, FY - 40]], 5, '#7c8794');
    for (const dx of [-70, 0, 70]) { line(c, [[0, FY - 40], [dx, FY - 18]], 9); ell(c, dx, FY - 12, 12, 12, '#3b414b', 5); }
    rect(c, -86, y - 6 + (o.sq || 0) * 8, 172, 24, '#3d6fb0', 6, 10); rect(c, -96, y - 230, 26, 236, '#3d6fb0', 6, 12); c.restore(); }
  // ---------------- the printer (front faces us) ----------------
  function lcdFace(c, x, y, w, h, f, t, o = {}) { c.save(); rect(c, x, y, w, h, f === 'off' ? '#0d1110' : LCD, 5, 10);
    if (f === 'off') { c.restore(); return; }
    c.beginPath(); c.roundRect(x + 4, y + 4, w - 8, h - 8, 8); c.clip();
    if (o.inkBig && (t * 2.5) % 1 < 0.6) { c.fillStyle = 'rgba(143,245,192,0.08)'; for (let k = 0; k < h; k += 6) c.fillRect(x, y + k, w, 2); const cx = x + w * 0.3, cy = y + h * 0.5; rect(c, cx - 18, cy - 30, 36, 50, CYAN, 4, 5); rect(c, cx - 10, cy + 20, 20, 9, '#2a2f36', 3, 2); c.fillStyle = '#ffd34d'; c.font = '700 24px "Fredoka"'; c.textAlign = 'center'; c.fillText('LOW', x + w * 0.68, cy - 4); c.fillText('INK!', x + w * 0.68, cy + 24); c.restore(); return; }
    if (f === 'boot') { c.fillStyle = GLOW; c.globalAlpha = 0.5; c.fillRect(x, y + ((t * 300) % h), w, 6); c.restore(); return; }
    c.fillStyle = 'rgba(143,245,192,0.08)'; for (let k = 0; k < h; k += 6) c.fillRect(x, y + k, w, 2);
    const ex = [x + w * 0.32, x + w * 0.68], ey = y + h * 0.42, er = h * 0.17, G = GLOW, lw = 6;
    const blink = (t * 0.7 + 0.3) % 3.1 < 0.09;
    const L = o.look || [0, 0];
    const arcEye = (cx, up) => { c.beginPath(); c.arc(cx, ey + (up ? 6 : -6), er, up ? Math.PI * 1.1 : 0.1 * Math.PI, up ? Math.PI * 1.9 : 0.9 * Math.PI); c.strokeStyle = G; c.lineWidth = lw; c.lineCap = 'round'; c.stroke(); };
    const dotEye = (cx, r = er) => { if (blink) line(c, [[cx - r, ey], [cx + r, ey]], lw, G); else { ell(c, cx + L[0], ey + L[1], r * 0.8, r, G, 0); } };
    const mouth = (kind) => { const mx = x + w / 2, my = y + h * 0.76; c.strokeStyle = G; c.fillStyle = G; c.lineWidth = lw; c.lineCap = 'round';
      if (kind === 'smile') { c.beginPath(); c.arc(mx, my - 8, 14, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); }
      if (kind === 'smirk') { c.beginPath(); c.moveTo(mx - 14, my); c.quadraticCurveTo(mx + 4, my + 4, mx + 18, my - 8); c.stroke(); }
      if (kind === 'grit') { c.strokeRect(mx - 22, my - 8, 44, 14); for (let k = -1; k <= 1; k++) line(c, [[mx + k * 11, my - 8], [mx + k * 11, my + 6]], 3, G); }
      if (kind === 'O') { ell(c, mx, my, 9, 11, null, 0); c.beginPath(); c.ellipse(mx, my, 9, 11, 0, 0, TAU); c.stroke(); }
      if (kind === 'laugh') { c.beginPath(); c.moveTo(mx - 20, my - 8); c.lineTo(mx + 20, my - 8); c.arc(mx, my - 8, 20, 0, Math.PI); c.fill(); }
      if (kind === 'grin') { c.beginPath(); c.moveTo(mx - 30, my - 10); c.quadraticCurveTo(mx, my + 22, mx + 30, my - 10); c.closePath(); c.fill(); c.strokeStyle = LCD; c.lineWidth = 3; for (let k = -2; k <= 2; k++) line(c, [[mx + k * 10, my - 10], [mx + k * 10, my + 6]], 3, LCD); }
      if (kind === 'tongue') { c.beginPath(); c.arc(mx, my - 8, 16, 0.1 * Math.PI, 0.9 * Math.PI); c.stroke(); ell(c, mx + 4, my + 10, 8, 10, G, 0); }
      if (kind === 'flat') line(c, [[mx - 14, my], [mx + 14, my]], lw, G); };
    const brows = (a, raise = 0) => { line(c, [[ex[0] - er, ey - er - 10 - raise + a * 10], [ex[0] + er, ey - er - 10 - raise - a * 10]], 5, G); line(c, [[ex[1] - er, ey - er - 10 - raise - a * 10], [ex[1] + er, ey - er - 10 - raise + a * 10]], 5, G); };
    switch (f) {
      case 'sweet': arcEye(ex[0], true); arcEye(ex[1], true); mouth('smile'); break;
      case 'look': dotEye(ex[0]); dotEye(ex[1]); mouth('smile'); break;
      case 'smug': line(c, [[ex[0] - er, ey - 2], [ex[0] + er, ey - 2]], lw, G); line(c, [[ex[1] - er, ey - 2], [ex[1] + er, ey - 2]], lw, G); ell(c, ex[0] + 4, ey + 6, er * 0.5, er * 0.45, G, 0); ell(c, ex[1] + 4, ey + 6, er * 0.5, er * 0.45, G, 0); mouth('smirk'); break;
      case 'strain': line(c, [[ex[0] - er, ey - er], [ex[0] + er, ey], [ex[0] - er, ey + er]], lw, G); line(c, [[ex[1] + er, ey - er], [ex[1] - er, ey], [ex[1] + er, ey + er]], lw, G); mouth('grit'); break;
      case 'open': dotEye(ex[0], er * 1.2); dotEye(ex[1], er * 1.2); mouth('O'); break;
      case 'giggle': arcEye(ex[0], true); arcEye(ex[1], true); mouth('laugh'); break;
      case 'laugh': line(c, [[ex[0] - er, ey - er * 0.6], [ex[0] + er, ey], [ex[0] - er, ey + er * 0.6]], lw, G); line(c, [[ex[1] + er, ey - er * 0.6], [ex[1] - er, ey], [ex[1] + er, ey + er * 0.6]], lw, G); mouth('laugh');
        for (const s of [-1, 1]) { const tx = s < 0 ? ex[0] - er - 4 : ex[1] + er + 4, ty = ey + 10 + ((t * 60) % 30); ell(c, tx, ty, 4, 6, G, 0); } break;
      case 'tongue': arcEye(ex[0], true); line(c, [[ex[1] - er, ey], [ex[1] + er, ey]], lw, G); mouth('tongue'); break;
      case 'innocent': dotEye(ex[0], er * 1.25); dotEye(ex[1], er * 1.25); ell(c, ex[0] + 5, ey - 6, 3, 3, LCD, 0); ell(c, ex[1] + 5, ey - 6, 3, 3, LCD, 0); mouth('smile'); break;
      case 'sly': brows(-0.7); line(c, [[ex[0] - er, ey - 2], [ex[0] + er, ey - 2]], lw, G); line(c, [[ex[1] - er, ey - 2], [ex[1] + er, ey - 2]], lw, G); ell(c, ex[0] - 6, ey + 5, er * 0.45, er * 0.45, G, 0); ell(c, ex[1] - 6, ey + 5, er * 0.45, er * 0.45, G, 0); mouth('smirk'); break;
      case 'grin': brows(-0.8, -4); dotEye(ex[0]); dotEye(ex[1]); mouth('grin'); break;
      case 'evil': brows(-0.9, -6); ell(c, ex[0] + L[0], ey + 4, er * 0.6, er * 0.6, G, 0); ell(c, ex[1] + L[0], ey + 4, er * 0.6, er * 0.6, G, 0); mouth('grin'); break;
      case 'tired': line(c, [[ex[0] - er, ey], [ex[0] + er, ey]], lw, G); line(c, [[ex[1] - er, ey], [ex[1] + er, ey]], lw, G); mouth('flat'); break;
    }
    // status icons, top right
    const ix = x + w - 34, iy = y + 22;
    if (o.jam && (t * 3) % 1 < 0.6) { c.fillStyle = '#ffd34d'; c.font = '700 22px "Fredoka"'; c.textAlign = 'center'; c.fillText('JAM', x + 40, y + 28); }
    if (o.ink && (t * 3) % 1 < 0.6) { c.beginPath(); c.moveTo(ix, iy - 14); c.quadraticCurveTo(ix + 13, iy + 4, ix, iy + 12); c.quadraticCurveTo(ix - 13, iy + 4, ix, iy - 14); c.fillStyle = CYAN; c.fill(); c.fillStyle = '#ffd34d'; c.font = '700 20px "Fredoka"'; c.textAlign = 'center'; c.fillText('!', ix - 24, iy + 8); }
    if (o.count) { c.fillStyle = '#ffd34d'; c.font = '700 22px "Fredoka"'; c.textAlign = 'right'; c.fillText(o.count, x + w - 12, y + 26); }
    c.restore(); }
  function sheet(c, x, y, w, h, rot = 0, o = {}) { c.save(); c.translate(x, y); c.rotate(rot); rect(c, -w / 2, 0, w, h, '#ffffff', o.lw || 4, 2);
    if (!o.blank) { c.globalAlpha = 0.5; for (let k = 0; k < 6 && 18 + k * 16 < h - 8; k++) line(c, [[-w / 2 + 14, 22 + k * 16], [w / 2 - 14 - (k % 3) * 18, 22 + k * 16]], 4, '#555'); }
    c.restore(); }
  function cartridgeBox(c, x, y, col, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rect(c, -16, -26, 32, 44, col, 4, 5); rect(c, -9, 18, 18, 8, '#2a2f36', 3, 2); c.restore(); }
  // o: face, page (0..1 down out of the slit), tug ({hx,hy} pulled sheet), sq, shake, lid (0..1), drawer (px out to the left), lcd opts
  function printer(c, t, o = {}) {
    const sh = (o.shake || 0) * Math.sin(t * 55) * 5, sq = o.sq || 0;
    F.contactShadow(c, PCX, DY + 2, 170, 0, 0.25);
    c.save(); c.translate(PCX + sh, DY); c.scale(1 + sq * 0.12, 1 - sq * 0.18); c.translate(-PCX, -DY);
    // paper input at the back (stack) and the lid
    poly(c, [[PX0 + 60, PTOP + 10], [PX0 + 80, PTOP - 92], [PX1 - 80, PTOP - 92], [PX1 - 60, PTOP + 10]], '#dfe3e8', 5);
    for (let k = 0; k < 4; k++) line(c, [[PX0 + 86 + k * 2, PTOP - 80 + k * 6], [PX1 - 86 - k * 2, PTOP - 80 + k * 6]], 3, '#9aa3ad');
    // side drawer (paper cassette) pops out of the left side
    if (o.drawer) { rect(c, PX0 - o.drawer, DY - 66, o.drawer + 20, 44, '#d7dce2', 5, 6); rect(c, PX0 - o.drawer - 4, DY - 70, 18, 52, '#b9c0c9', 5, 5); }
    rect(c, PX0, PTOP, PX1 - PX0, DY - PTOP, PBODY, 7, 22);
    c.fillStyle = PSHADE; c.beginPath(); c.roundRect(PX0 + 4, DY - 60, PX1 - PX0 - 8, 56, [0, 0, 18, 18]); c.fill();
    line(c, [[PX0 + 18, PTOP + 14], [PX1 - 18, PTOP + 14]], 3, 'rgba(255,255,255,.9)');
    // lid (top cover) flips up, showing the four cartridges
    if (o.lid) { const k = o.lid; c.fillStyle = PDARK; c.fillRect(PX0 + 24, PTOP - 4, PX1 - PX0 - 48, 30 * k);
      ['#2fb6e6', '#e64aa0', '#f2d23c', '#222'].forEach((col, i) => { if (!(o.noCyan && i === 0)) cartridgeBox(c, PX0 + 70 + i * 40, PTOP + 6 - 20 * k, col, 0.8); });
      poly(c, [[PX0 + 14, PTOP + 4], [PX1 - 14, PTOP + 4], [PX1 - 30, PTOP + 4 - 120 * k], [PX0 + 30, PTOP + 4 - 120 * k]], '#e4e8ec', 6); }
    lcdFace(c, PX0 + 50, PTOP + 30, 160, 92, o.face || 'sweet', t, o.lcd || {});
    // buttons + power light
    ell(c, PX1 - 30, PTOP + 52, 9, 9, o.face === 'off' ? '#55606a' : ((t * 1.5) % 1 < 0.6 ? '#6fe08a' : '#3c9a55'), 4); ell(c, PX1 - 30, PTOP + 90, 9, 9, '#c9d0d8', 4);
    // output slit + tray lip
    rect(c, PX0 + 24, SLY - 8, PX1 - PX0 - 48, 16, '#20242a', 5, 8);
    poly(c, [[PX0 + 34, DY - 42], [PX1 - 34, DY - 42], [PX1 - 14, DY - 22], [PX0 + 14, DY - 22]], '#e2e6eb', 5);
    c.restore();
    // the page in the slit
    if (o.page > 0.01) { const L = 170 * o.page; c.save(); c.beginPath(); c.rect(PX0 - 400, SLY, 900, 600); c.clip(); sheet(c, PCX, SLY - 2, 150, L, (o.wag || 0) * Math.sin(t * 22) * 0.12, { blank: o.blank || o.lol }); if (o.lol) { c.fillStyle = CYAN; c.font = '700 64px "Fredoka"'; c.textAlign = 'center'; c.fillText('LOL', PCX, SLY - 2 + L - 50); } c.restore(); }
    if (o.tug) { const { hx, hy } = o.tug; poly(c, [[PCX - 70, SLY], [PCX + 70, SLY], [hx + 30, hy + 10], [hx - 30, hy - 10]], '#fff', 4); c.globalAlpha = 0.45; for (let k = 1; k < 4; k++) { const u = k / 4; line(c, [[lerp(PCX - 50, hx - 20, u), lerp(SLY + 10, hy - 4, u)], [lerp(PCX + 40, hx + 14, u), lerp(SLY + 10, hy + 6, u)]], 3, '#555'); } c.globalAlpha = 1; }
  }

  // ---------------- Zed's state over time ----------------
  const ZS = 1.0, SEAT = 1250;
  const zh = (z) => z; // pass-through
  function skinAt(t) { return t >= T.splat && t < T.wipe[0] + 0.25 ? CYAN : '#ffffff'; }
  function chairX(t) {
    if (t < T.scoot[0]) return 330; if (t < T.scoot[1]) return lerp(330, 520, eout(win(t, ...T.scoot)));
    if (t < T.stand) return 520; if (t < T.release) return lerp(520, 360, eout(win(t, T.stand, T.stand + 0.35)));
    if (t < T.land) return 360; if (t < T.crash) return lerp(360, -150, Math.pow(win(t, T.land, T.crash), 1.25));
    if (t < 12.6) return -150 + dec(t, T.crash, 10) * 14; if (t < 42.6) return 300; return 330; }
  function zed(t) { // -> {x, y, p}
    const skin = skinAt(t);
    const P = (name, tt, extra) => Object.assign(Z.pose(name, tt), extra || {}, { skin });
    if (t < T.scoot[0] || t >= 42.6) { const tap = dec(t % 44, T.click, 12); const p = P('type', t, { face: 'happy', look: [10, 2] }); if (t < 1.4) { p.hR = [124, -94 + tap * 10]; } return { x: chairX(t), y: SEAT, p }; }
    if (t < T.reach) return { x: chairX(t), y: SEAT, p: P('sitChair', t, { face: 'excited', lean: 0.12, hR: [110, -80], hL: [96, -84] }) };
    if (t < 4.6) { const sucked = t > T.suck; const pg = 170 * 0.62; return { x: 520, y: SEAT, p: P('sitChair', t, { face: sucked ? 'shocked' : 'grin', lean: 0.18, hR: [168 + (sucked ? -8 : 0), sucked ? -40 : (SLY + pg - SEAT - 6)], hL: [96, -84] }) }; }
    if (t < T.stand) { const f = t > T.twitch ? 'angry' : 'shocked'; return { x: 520, y: SEAT, p: P('sitChair', t, { face: f, lean: 0.1, hR: [110, -70], hL: [96, -80], look: [12, 0] }) }; }
    if (t < T.release) { const k = tugK(t), hx = 690 - 70 * k, hip = 548 - 40 * k; const hy = 1150 + 10 * k;
      return { x: hip, y: FY, p: P('pull', t, { face: t < 7.2 ? 'determined' : 'pain', lean: -0.25 - 0.25 * k, hL: [hx - hip - 6, hy - (FY - 240)], hR: [hx - hip + 6, hy - (FY - 240) + 4], legL: [0.75, -0.35], legR: [-0.3, -0.55] }) }; }
    if (t < T.land) { const u = win(t, T.release, T.land); return { x: lerp(508, 360, u), y: lerp(FY, SEAT, u) - Math.sin(u * Math.PI) * 120, p: P('fall', t, { face: 'scream', rot: -0.6 * u, air: 0, anchor: u > 0.5 ? 'hip' : 'feet' }) }; }
    if (t < 12.6) { const f = t < T.crash + 0.1 ? 'scream' : 'surprised'; return { x: chairX(t), y: SEAT, p: P('sitChair', t, { face: f, lean: t < T.crash ? -0.15 : 0.05, armL: [-2.2, -0.3], armR: [2.2, 0.3], look: t > 11.3 ? [0, -12] : [0, 0] }), book: t > T.books[2] }; }
    if (t < T.slam + 0.2) { const u = eio(win(t, ...T.windup)), hit = t > T.slam; const up = hit ? 0.2 : u;
      return { x: 548, y: FY, p: P('stand', t, { pocketL: 0, pocketR: 0, face: 'furious', legL: [-0.25, 0.1], legR: [0.3, -0.1], lean: hit ? 0.3 : -0.05 * u, hL: hit ? [150, -150] : [lerp(40, 10, up), lerp(-60, -330, up)], hR: hit ? [170, -150] : [lerp(60, 50, up), lerp(-60, -325, up)], fist: 1 }) }; }
    if (t < T.oof) return { x: 548, y: FY, p: P('stand', t, { pocketL: 0, pocketR: 0, face: 'smug', armsCrossed: 1, hL: [26, -86], hR: [-26, -96], armsOver: 1 }) };
    if (t < 16.8) { const u = win(t, T.oof, T.sitdown); if (t < T.sitdown) return { x: lerp(548, 500, u), y: FY, p: P('stand', t, { pocketL: 0, pocketR: 0, face: 'surprised', lean: 0.5, hL: [40, -90], hR: [50, -96], legL: [-0.3, 0.4], legR: [0.2, 0.3] }) };
      return { x: 470, y: FY - 70, p: P('sitFloor', t, { face: 'surprised', look: [12, -6] }) }; }
    if (t < T.lid) { const f = t > T.det ? 'determined' : 'confused'; return { x: 548, y: FY, p: P('idle', t, { face: f, look: [12, 0] }) }; }
    if (t < 21.0) { const up = eout(win(t, T.lid - 0.15, T.lid + 0.15)); const has = t > T.pull; const sh = t > T.shake[0] && t < T.shake[1] ? Math.sin(t * 50) * 26 : 0;
      const hR = !has ? [lerp(60, 160, up), lerp(-100, -260, up)] : t < T.shake[0] ? [lerp(160, 125, win(t, T.pull, T.shake[0])), lerp(-260, -245, win(t, T.pull, T.shake[0]))] : [125 + sh, -245 + Math.abs(sh) * 0.5];
      return { x: 548, y: FY, p: P('idle', t, { face: t > T.bulge[0] ? 'nervous' : 'determined', look: has ? [10, -6] : [12, -8], hR, armsOver: has ? 1 : 0, heldR: has ? (cc, x, y) => { cartridgeBox(cc, x, y - 10, CYAN, 0.9); const b = win(t, ...T.bulge); if (b > 0) { const r = 6 + 22 * b * b + Math.sin(t * 40) * 2 * b; ell(cc, x - 18 - r * 0.8, y - 6, r, r * 0.9, CYAN, 4); } } : null }) }; }
    if (t < 23.6) { const after = t - T.splat; return { x: 548, y: FY, p: P('idle', t, { face: { eyes: (t > T.blinks[0] && t < T.blinks[0] + 0.1) || (t > T.blinks[1] && t < T.blinks[1] + 0.1) ? 'closed' : 'dot', brows: [0, 0, 0, 0], mouth: 'flat' }, hR: [100, -250 + after * 30], heldR: (cc, x, y) => cartridgeBox(cc, x, y - 10, CYAN, 0.9), extras: [] }) }; }
    if (t < T.suck2[0]) { const u = eout(win(t, T.shove - 0.2, T.shove + 0.2)); return { x: lerp(548, 560, u), y: FY, p: P('stand', t, { pocketL: 0, pocketR: 0, face: t < T.shove ? 'angry' : 'determined', lean: 0.32 * u, hR: [lerp(60, 110, u), lerp(-100, SLY - (FY - 240) + 6, u)], hL: [40, -80], legL: [-0.4, 0.05], legR: [0.35, -0.1], look: [14, 4] }) }; }
    if (t < T.suck2[1]) { const u = win(t, ...T.suck2); const a = eout(Math.min(1, u * 2.5)); return { x: lerp(560, 600, a) + 520 * ein(u), y: lerp(FY - 240, SLY + 20, a), p: P('run', t * 2, { face: 'scream', rot: 1.5 * a, anchor: 'hip', sy: 1 }), clip: true }; }
    if (t < 29.6) return null;
    if (t < 31.0) { if (t < T.boing) return null; const k = F.spring(t, T.boing, 0.65, 1, 3.5, 0.35); return { x: 560, y: FY, p: P('stand', t, { pocketL: 0, pocketR: 0, squash: k, face: t < 30.6 ? 'surprised' : 'angry', armL: [-1.2, -0.3], armR: [1.2, 0.3], air: t < T.land3 ? 140 * Math.sin(win(t, T.boing, T.land3) * Math.PI) : 0 }) }; }
    if (t < 32.4) { const pl = t > T.yank && t < T.plugin; const tgt = pl ? [70, -40 + Math.sin(t * 6) * 4] : [118, -20];
      return { x: 890, y: FY, p: P('crouch', t, { face: pl ? 'bored' : 'determined', hR: tgt, look: pl ? [0, 0] : [14, 6], heldR: pl ? (cc, x, y) => plug(cc, x, y) : null, heldL: null }) }; }
    if (t < 36.6) { const hug = t > T.hug; return { x: 520, y: FY, p: P('stand', t, { pocketL: 0, pocketR: 0, face: hug ? 'love' : t > 33.6 ? 'joy' : 'excited', hL: hug ? [0, -150] : [-30, -175], hR: hug ? [60, -150] : [90, -175], armsOver: 1, heldR: (cc, x, y) => sheet(cc, x - 60, y - 14, 120, 150, hug ? 0.08 : 0) }) }; }
    if (t < 41.2) { const u = win(t, ...T.aval); return { x: 520, y: FY, p: P('stand', t, { pocketL: 0, pocketR: 0, face: t < 37.2 ? 'shocked' : t < 39.6 ? 'scream' : { eyes: 'dot', brows: [0, 0, 0, 0], mouth: 'flat' }, hR: [30, -440], hL: t < 39.6 ? [-120 + Math.sin(t * 20) * 30, -300] : [-60, -60], heldR: (cc, x, y) => sheet(cc, x - 50, y - 120, 100, 125, 0.1) }) }; }
    { const wp = win(t, ...T.wipe); return { x: 520, y: FY, p: P('stand', t, { pocketL: 0, pocketR: 0, face: t > T.wipe[1] ? 'smirk' : (t > T.blink2 && t < T.blink2 + 0.1 ? { eyes: 'closed', brows: [0, 0, 0, 0], mouth: 'flat' } : { eyes: 'dot', brows: [0, 0, 0, 0], mouth: 'flat' }), hR: [30, -440], hL: wp > 0 && wp < 1 ? [lerp(-90, 90, wp), -330] : [-60, -60], armsOver: wp > 0 && wp < 1 ? 1 : 0, heldR: (cc, x, y) => sheet(cc, x - 50, y - 120, 100, 125, 0.1), heldL: wp > 0 && wp < 1 ? (cc, x, y) => sheet(cc, x - 40, y - 60, 80, 100, -0.3, { blank: true }) : null }) }; }
  }
  function tugK(t) { if (t < T.tug[0]) return 0; const u = t - T.tug[0]; return clamp(0.5 + 0.5 * Math.sin(u * 6.5 - 1.6) * (0.6 + u * 0.15), 0, 1); }
  function plug(c, x, y) { rect(c, x - 16, y - 18, 32, 30, '#2b2f36', 4, 6); line(c, [[x - 6, y - 18], [x - 6, y - 32]], 5, '#c9ccd1'); line(c, [[x + 6, y - 18], [x + 6, y - 32]], 5, '#c9ccd1'); }
  function printerState(t) {
    const o = { face: 'sweet', page: 0, lcd: {} };
    if (t < T.whirr) { o.face = 'sweet'; }
    else if (t < T.suck) { o.face = 'look'; o.page = 0.62 * eio(win(t, T.whirr, 2.6)); o.lcd.look = [-6, 0]; o.shake = t < 2.6 ? 0.25 : 0; }
    else if (t < T.stand) { o.page = 0.62 * (1 - ein(win(t, T.suck, T.suck + 0.12))); o.face = t < T.jam ? 'open' : 'smug'; o.lcd.jam = t > T.jam; o.sq = 0.4 * dec(t, T.suck, 10); }
    else if (t < T.release) { o.face = t < T.tug[0] + 0.3 ? 'smug' : 'strain'; const k = tugK(t), hip = 548 - 40 * k; o.tug = { hx: 690 - 70 * k, hy: 1150 + 10 * k }; o.shake = 0.4; o.lcd.jam = 1; }
    else if (t < 12.6) { o.face = t < T.crash ? 'open' : 'giggle'; o.page = t > T.giggle ? 0.35 : 0; o.wag = 1; o.shake = t > T.giggle ? 0.3 : 0; }
    else if (t < T.oof) { o.face = t < T.slam ? 'innocent' : 'open'; o.sq = 1.0 * dec(t, T.slam, 7) * (t > T.slam ? 1 : 0); o.drawer = t > 14.5 ? 120 * eout(win(t, 14.5, 14.62)) : 0; }
    else if (t < 16.8) { o.face = t < T.tongue ? 'giggle' : 'tongue'; o.drawer = 120 * (1 - eio(win(t, 16.0, 16.5))); o.page = t > T.tongue ? 0.45 : 0; o.wag = 1; }
    else if (t < T.lid - 0.1) { o.face = 'innocent'; o.lcd.ink = 1; o.lcd.inkBig = t < 17.8; }
    else if (t < 22.4) { o.face = t < T.splat ? 'innocent' : 'giggle'; o.lcd.ink = 1; o.lid = eout(win(t, T.lid - 0.1, T.lid + 0.15)); o.noCyan = t > T.pull; o.shake = t > T.splat ? 0.2 : 0; }
    else if (t < 23.6) { o.face = 'giggle'; o.shake = 0.3; o.lid = 1; o.noCyan = 1; o.page = eio(win(t, 22.55, 23.1)); o.lol = 1; }
    else if (t < T.suck2[0]) { o.face = t < T.sly ? 'smug' : 'sly'; o.lcd.look = [-8, 0]; if (t > T.sly + 0.35) o.face = 'grin'; o.shake = t > T.roll ? 0.4 : 0; }
    else if (t < 27.0) { o.face = 'grin'; o.shake = 1; o.sq = 0.25 + 0.15 * Math.sin(t * 30); }
    else if (t < 29.6) { o.face = 'giggle'; o.page = t < T.printZ[1] ? eio(win(t, ...T.printZ)) : 0; o.zed = t < T.printZ[1]; o.shake = t < T.printZ[1] ? 0.3 : 0; }
    else if (t < T.yank) { o.face = 'giggle'; o.shake = 0.2; }
    else if (t < T.boot) { o.face = t < T.plugin ? 'off' : 'boot'; }
    else if (t < 35.4) { o.face = 'sweet'; o.page = t > T.page[0] && t < T.page[1] + 0.15 ? eio(win(t, ...T.page)) : 0; o.lcd.ink = 0; }
    else if (t < T.aval[0]) { o.face = t < T.evil ? 'look' : 'evil'; o.lcd.count = t > 35.6 ? '1/99' : ''; o.lcd.look = [lerp(-8, 6, win(t, 35.6, 36.4)), 0]; }
    else if (t < T.aval[1]) { o.face = 'giggle'; o.shake = 1; o.lcd.count = Math.min(99, 1 + Math.floor((t - T.aval[0]) * 52)) + '/99'; o.page = 0.4 + 0.2 * Math.sin(t * 60); o.blank = 1; }
    else if (t < 42.6) { o.face = t > T.lowink ? 'innocent' : 'tired'; o.lcd.ink = t > T.lowink; o.lcd.inkBig = t > T.lowink; o.lcd.count = t < T.lowink ? '99/99' : ''; }
    else o.face = 'sweet';
    return o;
  }
  // paper pile + flying pages for the avalanche
  function pileH(t) { if (t < T.aval[0] + 0.15) return 0; if (t >= 42.6) return 0; return 420 * eio(win(t, T.aval[0] + 0.15, T.aval[1] + 0.4)) + (t > 39.6 ? 20 : 0); }
  function pile(c, h, t) { if (h < 4) return; const cx = 520, wv = 360; c.save(); c.beginPath(); c.moveTo(cx - wv - 120, FY + 10); for (let k = 0; k <= 30; k++) { const u = k / 30, x = cx - wv - 120 + u * (wv * 2 + 240), y = FY - h * Math.pow(Math.sin(u * Math.PI), 0.7) + Math.sin(k * 2.3) * 6; c.lineTo(x, y); } c.lineTo(cx + wv + 120, FY + 10); c.closePath(); c.fillStyle = '#fbfbfb'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); c.clip();
    for (let i = 0; i < 80; i++) { const x = cx - wv - 80 + hsh(i, 1) * (wv * 2 + 160), y = FY - hsh(i, 2) * h; c.save(); c.translate(x, y); c.rotate((hsh(i, 3) - 0.5) * 1.4); c.strokeStyle = 'rgba(20,20,24,.55)'; c.lineWidth = 3.5; c.strokeRect(-55, -38, 110, 76); c.restore(); }
    c.restore(); }
  function flyers(c, t) { if (t < T.aval[0] || t > T.aval[1] + 0.3) return; for (let i = 0; i < 70; i++) { const te = T.aval[0] + i * 0.027, u = (t - te) / 0.45; if (u < 0 || u > 1) continue;
      const tx = 300 + hsh(i, 5) * 440, ty = FY - pileH(te + 0.45) - 20; const x = lerp(PCX, tx, u), y = lerp(SLY + 20, ty, u) - Math.sin(u * Math.PI) * (160 + hsh(i, 6) * 180);
      sheet(c, x, y, 110, 80, (hsh(i, 7) - 0.5) * 6 * u + u * 4, { blank: true }); } }
  function fallingSheet(c, t) { if (t < T.last[0] - 0.4 || t > 42.6) return; const u = clamp((t - (T.last[0] - 0.4)) / (T.last[1] - T.last[0] + 0.4)), x = 520 + Math.sin(u * 9) * 60 * (1 - u), y = lerp(500, 920 - 40, eout(u)); sheet(c, x, y, 150, 30 + 6 * Math.sin(u * 20), Math.sin(u * 9) * 0.5 * (1 - u), { blank: true }); }

  // ---------------- the world, drawn in world px ----------------
  function world(c, t, o = {}) {
    room(c, t);
    const shelfShake = t > T.crash && t < T.crash + 0.6 ? 1 - (t - T.crash) / 0.6 : 0;
    bookshelf(c, t, { shake: shelfShake, gone: t > T.books[0] - 0.18 && t < 12.6 ? 3 : 0 });
    // falling books
    if (t > T.crash && t < 12.6) T.books.forEach((tb, i) => { const t0 = tb - 0.2; if (t < t0) return; const u = clamp((t - t0) / 0.2), hx = -150 + 10, hy = SEAT - 258 - 80; const sx = -400 + i * 40, sy = 960;
      if (i < 2) { const v = t < tb ? u : 1 + (t - tb) * 2; if (v > 2.2) return; const x = t < tb ? lerp(sx, hx, u) : hx - 120 * (t - tb) * (i ? -1 : 1) * 3, y = t < tb ? lerp(sy, hy, u * u) : hy + (t - tb) * (t - tb) * 4000 - (t - tb) * 600; c.save(); c.translate(x, y); c.rotate(u * 3 + (t - tb) * 10); rect(c, -20, -30, 40, 60, ['#d9534f', '#5b8ad6'][i], 4, 3); c.restore(); }
      else { const x = lerp(sx, hx + 6, u), y = t < tb ? lerp(sy, hy + 4, u * u) : hy + 4; c.save(); c.translate(x, y); if (t >= tb) { poly(c, [[-50, 30], [0, -10], [50, 30], [44, 34], [0, 0], [-44, 34]], '#f2c14e', 5); } else { c.rotate(u * 4); rect(c, -24, -32, 48, 64, '#f2c14e', 4, 3); } c.restore(); } });
    const cx = chairX(t), z = zed(t);
    const seated = t < T.stand || (t >= T.land && t < 12.6) || t >= 42.6;
    if (!(t >= T.release && t < T.land)) chair(c, cx, { sq: dec(t, T.land, 8) * (t > T.land ? 1 : 0), rot: t > T.crash && t < 12.6 ? -0.06 * dec(t, T.crash, 6) : 0 });
    else chair(c, cx, {});
    desk(c); laptop(c); mug(c, t);
    // cord from the printer to the outlet
    const unplugged = t > T.yank && t < T.plugin;
    line(c, [[PX1 - 10, DY - 30], [PX1 + 60, DY + 10], [990, 1300], unplugged ? [960, 1460] : [1008, 1390]], 6, '#2b2f36');
    const st = printerState(t);
    const drawZ = () => { if (!z) return; const p = z.p; p.light = -0.4; p.rim = 'rgba(255,230,180,0.6)';
      if (z.clip) { c.save(); c.beginPath(); c.rect(-1000, -200, PX0 + 1000 + 40, 3000); c.clip(); }
      if (p.anchor !== 'hip' && !seated) F.contactShadow(c, z.x, FY + 4, 90, p.air || 0, 0.22);
      const r = Z.draw(c, z.x, z.y, ZS, p, t);
      if (z.clip) c.restore();
      if (z.book && t > T.books[2]) { const hd = r.head; c.save(); c.translate(hd.x + 4, hd.y - hd.r - 6); poly(c, [[-50, 30], [0, -10], [50, 30], [44, 34], [0, 0], [-44, 34]], '#f2c14e', 5); c.restore(); }
      if (t > T.splat && t < T.splat + 0.5) { const hd = r.head, k = win(t, T.splat, T.splat + 0.3); c.save(); c.globalAlpha = 1 - win(t, T.splat + 0.2, T.splat + 0.5); for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + 0.3; ell(c, hd.x + Math.cos(a) * hd.r * (0.9 + k * 0.9), hd.y + Math.sin(a) * hd.r * (0.9 + k * 0.9) + k * k * 40, 10 - k * 4, 10 - k * 4, CYAN, 0); } c.restore(); }
      return r; };
    // the hero in front of the desk unless being sucked in
    printer(c, t, st);
    if (st.zed) { const L = 170 * st.page; c.save(); c.beginPath(); c.rect(PX0 - 300, SLY, 900, 600); c.clip(); paperZed(c, PCX, SLY - 2, 150, L, t, 0); c.restore(); }
    drawZ();
    if (t >= T.flutter[0] && t < 29.6) { const u = win(t, ...T.flutter); if (u < 1) { const x = PCX - 30 - u * 170 + Math.sin(u * 8) * 40, y = lerp(SLY + 170, FY - 150, eout(u)); paperZed(c, x, y, 150, 170, t, Math.sin(u * 8) * 0.4); } else { floorSheet(c, 560, t); } }
    if (t >= 29.6 && t < T.boing + 0.08) { const u = win(t, 29.6, T.stand3d), up = eout(win(t, T.stand3d, T.boing)); if (up <= 0) floorSheet(c, 560, t); else { c.save(); c.translate(560, FY); c.scale(1, up); paperZed(c, 0, -190, 150, 190, t, 0); c.restore(); } }
    pile(c, pileH(t), t); flyers(c, t); fallingSheet(c, t);
    // loose sheets on the floor (also in frame 0, so the loop matches)
    if (t < T.aval[0] || t >= 42.6) { for (const [x, r] of [[150, 0.2], [700, -0.15], [980, 0.1]]) { c.save(); c.translate(x, FY + 40); c.scale(1, 0.28); c.rotate(r); rect(c, -60, -45, 120, 90, '#fbfbfb', 6, 2); c.restore(); } }
    // window light
    F.godRays(c, 190, 520, 0.9, 1400, t, 5, 'rgba(255,236,190,0.07)');
  }
  function paperZed(c, x, y, w, h, t, rot) { c.save(); c.translate(x, y); c.rotate(rot); rect(c, -w / 2, 0, w, h, '#fff', 4, 2); c.beginPath(); c.rect(-w / 2, 0, w, h); c.clip(); const s = Math.min(w / 260, h / 300) * 0.9; c.globalAlpha = 0.9; Z.draw(c, 0, h - 8, 0.27 * (h / 170), Object.assign(Z.pose('scared', t), { face: 'scream', skin: CYAN }), t); c.restore(); }
  function floorSheet(c, x, t) { c.save(); c.translate(x, FY + 26); c.scale(1, 0.25); rect(c, -95, -110, 190, 220, '#fff', 8, 3); c.globalAlpha = 0.85; c.translate(0, 90); Z.draw(c, 0, 0, 0.33, Object.assign(Z.pose('stand', t), { face: 'surprised', skin: CYAN }), t); c.restore(); }

  // ---------------- camera ----------------
  const shakeAt = (t, th, k = 12, d = 0.3) => (t >= th && t < th + d ? Math.sin((t - th) * 90) * k * (1 - (t - th) / d) : 0);
  function cam(c, fx, fy, z, roll, t, sh = 0) { const hx = F.noise(t * 0.7, 1) * 5, hy = F.noise(t * 0.6, 2) * 5; c.translate(W / 2, HH / 2); c.rotate(roll + F.noise(t * 0.5, 3) * 0.004); c.scale(z, z); c.translate(-(fx + hx + sh), -(fy + hy + sh * 0.6)); }
  const HITS = [T.suck, T.crash, T.books[0], T.books[1], T.books[2], T.slam, T.oof, T.splat, T.boing, T.land3, T.ding];
  const hitShake = (t) => HITS.reduce((a, h) => a + shakeAt(t, h, 10, 0.28), 0);
  // shot: [start, fx0, fy0, z0, fx1, fy1, z1, roll, worldOverride?]
  const SH = [
    [0.0, 560, 1160, 1.5, 570, 1150, 1.55, 0],          // 1 WIDE frame 0: he clicks PRINT; the printer smiles sweetly
    [1.4, PCX, 1080, 3.2, PCX, 1110, 3.6, -0.03],          // 2 MACRO printer: eyes look, whirr, a page slides out
    [2.6, 520, 1060, 1.9, 560, 1070, 2.1, 0.02],           // 3 CU him: scoots over in the chair, reaches with a grin
    [3.6, 690, 1110, 2.9, 700, 1110, 3.2, 0.04],           // 4 MACRO: the page is sucked back in. JAM, smug
    [4.6, 540, 990, 3.6, 548, 985, 4.1, -0.12],            // 5 DUTCH ECU his face: eye twitch
    'laptop',                                              // 6 INSERT laptop: PRINT x99
    [6.8, 600, 1160, 1.75, 610, 1150, 1.9, 0],             // 7 MED: he grabs the page corner and pulls; the printer pulls back
    [8.0, 640, 1150, 1.95, 650, 1150, 2.1, 0.06],           // 8 LOW CU printer straining (gritted pixel teeth)
    [9.0, 560, 1120, 1.25, 540, 1120, 1.3, 0],             // 9 WIDE: tug-of-war... it lets go
    [10.0, 200, 1150, 1.15, -180, 1130, 1.2, 0],           // 10 FOLLOW: chair rockets across the room into the bookshelf; books
    [11.6, PCX, 1090, 3.3, PCX, 1100, 3.5, -0.04],         // 11 MACRO printer giggles, page wagging
    [12.6, 560, 1080, 1.6, 560, 1060, 1.75, 0.03],         // 12 MED low: he winds up both fists
    'overhead',                                            // 13 OVERHEAD POV: the slam
    'drawer',                                              // 14 AT THE LENS: the paper drawer shoots at us
    [15.4, 580, 1180, 1.6, 575, 1190, 1.7, 0],             // 15 WIDE: drawer in the tummy; he sits down; the printer blows a raspberry
    [16.8, PCX, 1070, 3.4, PCX, 1075, 3.7, 0],             // 16 MACRO printer: innocent eyes, LOW INK: cyan
    [17.8, 548, 1000, 2.6, 548, 995, 2.8, -0.04],          // 17 CU him: confused, then determined
    [18.8, 650, 1030, 2.3, 640, 1010, 2.5, 0],             // 18 MED: lid up, pulls the cyan cartridge, shakes it
    [20.2, 610, 1010, 3.4, 612, 1006, 3.9, 0.06],          // 19 MACRO cartridge by his face: it bulges...
    [21.0, 560, 1000, 2.5, 560, 1000, 2.6, 0],             // 20 CU: SPLAT. Blue face. Blink. Blink.
    [22.4, PCX, 1080, 3.2, PCX, 1090, 3.4, 0.05],          // 21 MACRO printer laughing so hard it cries
    [23.6, 640, 1120, 1.8, 650, 1120, 1.95, 0],            // 22 MED: he shoves his arm into the slot
    [24.8, PCX, 1070, 3.5, PCX, 1070, 4.0, -0.05],         // 23 MACRO: sly... GRIN. Rollers spin
    [25.6, 650, 1140, 1.3, 680, 1140, 1.45, 0],            // 24 WIDE: it sucks him in, legs kicking
    [27.0, 700, 1260, 2.0, 680, 1300, 2.0, 0.08],          // 25 LOW ANGLE: a paper Zed prints out and flutters down
    'floor',                                               // 26 OVERHEAD: paper Zed blinks, looks at himself
    [29.6, 600, 1200, 1.35, 590, 1180, 1.42, 0],           // 27 WIDE: he stands up off the paper. BOING, 3D again
    [31.0, 930, 1300, 1.7, 935, 1295, 1.8, 0],             // 28 MED: unplug, wait, plug in again
    [32.4, PCX, 1110, 2.8, PCX, 1120, 3.1, 0],             // 29 MACRO: sweet smile, one perfect page. Ding
    [33.6, 520, 960, 2.3, 520, 950, 2.5, 0.03],            // 30 CU: tears of joy, hugs the page
    [35.4, PCX, 1070, 3.4, PCX, 1070, 4.2, 0],             // 31 MACRO: 1/99... the eyes slide to us. Evil grin
    [36.6, 560, 1130, 1.15, 560, 1110, 1.22, 0],           // 32 WIDE: 98 pages machine-gun out; the pile rises
    'lens',                                                // 33 AT THE LENS: pages fill the screen
    [39.6, 600, 1120, 1.3, 590, 1110, 1.35, 0],            // 34 WIDE: silence; one last page drifts down onto his head. LOW INK
    [41.2, 520, 960, 2.4, 520, 955, 2.55, 0],              // 35 CU: blink. Wipes the blue off with a page. Smirk
    [42.6, 575, 1145, 1.58, 560, 1160, 1.5, 0],           // 36 WIDE = frame 0 (loop)
  ];
  const STARTS = { laptop: 5.5, overhead: 13.6, drawer: 14.5, floor: 28.4, lens: 38.6 };
  const CUT = SH.map((s) => (typeof s === 'string' ? STARTS[s] : s[0])); CUT.push(DURATION);

  // ---------------- inserts ----------------
  function insertLaptop(c, t) { c.fillStyle = '#c4cad3'; c.fillRect(0, 0, W, HH); const sh = F.noise(t, 4) * 6; c.save(); c.translate(sh, 0); c.rotate(-0.04);
    rect(c, 70, 420, 940, 700, '#20242c', 10, 30); rect(c, 110, 460, 860, 620, '#f4f6f9', 6, 10);
    rect(c, 110, 460, 860, 60, '#dfe4ea', 0, 0); c.fillStyle = INK; c.font = '600 34px "Fredoka"'; c.textAlign = 'left'; c.fillText('homework.doc', 150, 503);
    for (let k = 0; k < 7; k++) line(c, [[170, 580 + k * 46], [860 - (k % 3) * 120, 580 + k * 46]], 10, '#c9ced6');
    const n = Math.min(99, Math.max(0, Math.floor(Math.pow(win(t, T.clicks[0], T.clicks[1]), 1.6) * 99)) + (t > T.clicks[0] ? 1 : 0));
    const press = (t * 22) % 1 < 0.5 && t > T.clicks[0] && t < T.clicks[1];
    rect(c, 640, 960, 260, 90, press ? '#2a6fd1' : '#3d8bf2', 6, 20); c.fillStyle = '#fff'; c.font = '700 46px "Fredoka"'; c.textAlign = 'center'; c.fillText('PRINT', 770, 1022);
    if (n > 0) { const k = eback(clamp((t - T.clicks[0]) * 6)); c.save(); c.translate(905, 958); c.scale(k, k); ell(c, 0, 0, 52, 52, '#e0453b', 6); c.fillStyle = '#fff'; c.font = '700 44px "Fredoka"'; c.fillText(String(n), 0, 16); c.restore(); }
    // the cursor
    const cxp = 790 + (press ? 0 : 3), cyp = 1010 + (press ? 6 : 0); poly(c, [[cxp, cyp], [cxp, cyp + 70], [cxp + 18, cyp + 54], [cxp + 32, cyp + 84], [cxp + 44, cyp + 78], [cxp + 30, cyp + 50], [cxp + 52, cyp + 48]], '#fff', 6);
    c.restore();
    // keyboard + his finger hammering
    rect(c, 40, 1230, 1000, 520, '#aeb6c1', 8, 30); for (let r = 0; r < 4; r++) for (let k = 0; k < 9; k++) rect(c, 80 + k * 104, 1270 + r * 104, 90, 90, '#e8ecf1', 5, 12);
    const fy = 1400 + (press ? 40 : -20); c.save(); line(c, [[900, 1990], [760, fy]], 28); line(c, [[900, 1990], [760, fy]], 14, '#fff'); ell(c, 760, fy, 34, 34, '#fff', 7); c.restore();
    if (press) for (let k = 0; k < 3; k++) { const a = -2.4 + k * 0.5; line(c, [[760 + Math.cos(a) * 60, fy + Math.sin(a) * 60], [760 + Math.cos(a) * 90, fy + Math.sin(a) * 90]], 6); }
  }
  function insertOverhead(c, t) { c.fillStyle = DESK; c.fillRect(0, 0, W, HH); for (let k = 0; k < 10; k++) line(c, [[0, k * 220 + 40], [W, k * 220 + 90]], 4, 'rgba(0,0,0,.08)');
    const hit = t > T.slam, sq = hit ? dec(t, T.slam, 8) : 0, sh = shakeAt(t, T.slam, 22, 0.35);
    c.save(); c.translate(540 + sh, 980); c.rotate(0.03); c.scale(1 + sq * 0.15, 1 + sq * 0.15);
    rect(c, -330, -230, 660, 460, PBODY, 9, 30); rect(c, -220, -330, 440, 150, '#dfe3e8', 7, 12); for (let k = 0; k < 4; k++) rect(c, -200 + k * 2, -310 + k * 8 - (hit ? dec(t, T.slam, 6) * 60 : 0), 400, 110, '#fff', 4, 4);
    line(c, [[-280, -100], [280, -100]], 6, PSHADE); ell(c, 250, 160, 18, 18, '#6fe08a', 5); c.restore();
    // fists from the bottom of frame
    const u = hit ? 1 : eio(win(t, 13.6, T.slam)); for (const s of [-1, 1]) { const fx = 540 + s * 170 + sh, fy = lerp(2250, 900, u); line(c, [[540 + s * 470, 1860], [fx + s * 40, fy + 50]], 40); line(c, [[540 + s * 470, 1860], [fx + s * 40, fy + 50]], 22, '#fff'); ell(c, fx, fy, 95, 88, '#fff', 9); for (const dx of [-40, -5, 30]) line(c, [[fx + dx, fy - 60], [fx + dx + 4, fy - 20]], 6); ell(c, fx - s * 70, fy + 20, 30, 40, '#fff', 7); }
    for (const s of [-1, 1]) { c.save(); c.translate(540 + s * 470, 1860); c.rotate(-s * 0.6); rect(c, -110, -90, 220, 260, '#1d1d22', 8, 30); c.restore(); }
    if (hit && t < T.slam + 0.3) { for (let k = 0; k < 10; k++) { const a = k * TAU / 10, r0 = 300 + (t - T.slam) * 900; line(c, [[540 + Math.cos(a) * r0, 980 + Math.sin(a) * r0], [540 + Math.cos(a) * (r0 + 80), 980 + Math.sin(a) * (r0 + 80)]], 10); } } }
  function insertDrawer(c, t) { const u = win(t, ...T.drawerLens); c.fillStyle = WALL; c.fillRect(0, 0, W, HH); c.save(); c.translate(540, 1000); const s0 = lerp(2.2, 2.5, u); c.scale(s0, s0); c.translate(-PCX, -1090); printer(c, t, { face: 'grin' }); c.restore();
    // speed lines
    for (let k = 0; k < 26; k++) { const a = k * TAU / 26 + 0.1, r0 = 300 + ((t * 2400 + k * 140) % 900); c.save(); c.globalAlpha = 0.5; line(c, [[540 + Math.cos(a) * r0, 960 + Math.sin(a) * r0], [540 + Math.cos(a) * (r0 + 160), 960 + Math.sin(a) * (r0 + 160)]], 8, '#fff'); c.restore(); }
    const z = lerp(1.2, 6, Math.pow(u, 1.8)); c.save(); c.translate(540, 1180 + u * 120); c.scale(z, z); rect(c, -170, -70, 340, 140, '#8f98a4', 7, 14); for (let k = 0; k < 3; k++) rect(c, -140 + k * 4, -50 + k * 8, 280, 90, '#fff', 3, 3); rect(c, -60, 30, 120, 26, '#3b414b', 5, 10); poly(c, [[-170, -70], [-120, -110], [120, -110], [170, -70]], '#b9c0c9', 6); c.restore();
    if (u > 0.92) { c.fillStyle = '#fff'; c.globalAlpha = (u - 0.92) / 0.08; c.fillRect(0, 0, W, HH); c.globalAlpha = 1; } }
  function insertFloor(c, t) { c.fillStyle = FLOOR; c.fillRect(0, 0, W, HH); for (let k = 0; k < 9; k++) line(c, [[0, k * 230], [W, k * 230 + 20]], 5, FLOOR2);
    const br = Math.sin(t * 3) * 0.01; c.save(); c.translate(540, 980); c.rotate(-0.05 + br); c.scale(1 + F.noise(t, 8) * 0.01, 1);
    c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(-370, -470, 760, 980); rect(c, -380, -490, 760, 980, '#fff', 9, 6);
    const face = t > T.zshock ? 'shocked' : (t > T.zblink && t < T.zblink + 0.1 ? 'asleep' : 'surprised');
    const lk = t > T.zblink + 0.15 && t < T.zshock ? [0, 14] : [0, 0];
    Z.draw(c, 0, 440, 1.35, Object.assign(Z.pose(t > T.zshock ? 'scared' : 'stand', t), { face, look: lk, skin: CYAN, pocketL: 0, pocketR: 0, armL: t > T.zshock ? undefined : [-0.4, -0.2], armR: t > T.zshock ? undefined : [0.4, 0.2], extras: t > T.zshock ? ['!'] : [] }), t);
    c.restore(); }
  function insertLens(c, t) { const u = win(t, 38.6, 39.6); c.fillStyle = WALL; c.fillRect(0, 0, W, HH); c.save(); c.translate(540, 1000); c.scale(2.4, 2.4); c.translate(-PCX, -1090); printer(c, t, { face: 'giggle', shake: 1, page: 0.4 + 0.2 * Math.sin(t * 60), blank: 1, lcd: { count: '87/99' } }); c.restore();
    for (let i = 0; i < 26; i++) { const te = 38.6 + i * 0.035, v = (t - te) / 0.5; if (v < 0 || v > 1) continue; const z = lerp(0.4, 6, Math.pow(v, 2)); c.save(); c.translate(540 + (hsh(i, 1) - 0.5) * 900 * v, 1060 + (hsh(i, 2) - 0.5) * 1200 * v); c.rotate((hsh(i, 3) - 0.5) * 3 * v); c.scale(z, z); sheet(c, 0, -40, 110, 80, 0, { blank: true, lw: 2 }); c.restore(); }
    for (let k = 0; k < 20; k++) { const a = k * TAU / 20, r0 = 380 + ((t * 2000 + k * 160) % 800); c.save(); c.globalAlpha = 0.4; line(c, [[540 + Math.cos(a) * r0, 960 + Math.sin(a) * r0], [540 + Math.cos(a) * (r0 + 140), 960 + Math.sin(a) * (r0 + 140)]], 7, '#fff'); c.restore(); } }

  // ---------------- frame ----------------
  const badgeStr = 'me vs my printer';
  function badge(c) { c.save(); c.font = '700 58px "Fredoka"'; const w = c.measureText(badgeStr).width + 84; c.shadowColor = 'rgba(0,0,0,.25)'; c.shadowBlur = 14; c.fillStyle = 'rgba(255,255,255,0.96)'; c.beginPath(); c.roundRect(540 - w / 2, 170, w, 96, 48); c.fill(); c.shadowBlur = 0; c.fillStyle = INK; c.textAlign = 'center'; c.fillText(badgeStr, 540, 238); c.restore(); }
  function explainer(ctx, Wc, Hc, t) { ctx.save(); ctx.scale(Wc / W, Hc / HH); let i = 0; while (i < SH.length - 1 && t >= CUT[i + 1]) i++;
    const s = SH[i], lt = t - CUT[i], u = (t - CUT[i]) / (CUT[i + 1] - CUT[i]);
    if (typeof s === 'string') { ({ laptop: insertLaptop, overhead: insertOverhead, drawer: insertDrawer, floor: insertFloor, lens: insertLens })[s](ctx, t); }
    else { const e = eio(u); ctx.save(); let fx = lerp(s[1], s[4], e), fy = lerp(s[2], s[5], e), z = lerp(s[3], s[6], e);
      if (i === 9) { fx = lerp(200, -170, eio(win(t, 10.0, 11.0))); const pz = eout(win(t, 10.95, 11.1)); fx = lerp(fx, -150, pz); fy = lerp(fy, 1010, pz); z = lerp(z, 2.1, pz); }
      if (i === 30) z = lerp(3.4, 4.2, eio(win(t, 35.5, T.evil))) + (t > T.evil ? 0.4 * eout(win(t, T.evil, T.evil + 0.15)) : 0);
      if (i === 23 && t > T.sly + 0.35) z += 0.5 * eout(win(t, T.sly + 0.35, T.sly + 0.5));
      if (i === 19) z += 0.4 * eout(win(t, T.splat, T.splat + 0.12));
      cam(ctx, fx, fy, z, s[7], t, hitShake(t)); world(ctx, t); ctx.restore();
      F.light(ctx, W, HH, 'morning', t); F.grade(ctx, W, HH); }
    if (typeof s === 'string') { F.light(ctx, W, HH, 'indoor', t); }
    badge(ctx); ctx.restore(); }
  function scoreSound(k) { }
  window.BEATS = SH.map((_, i) => ({ id: 'shot' + (i + 1), s: CUT[i], e: CUT[i + 1] }));
  window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
  window.thumbnail = (ctx, Wc, Hc) => explainer(ctx, Wc, Hc, 28.0);
  window.__CUTS = CUT; window.__T = T;
})();
