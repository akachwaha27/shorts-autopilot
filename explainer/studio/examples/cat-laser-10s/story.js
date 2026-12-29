// "my cat vs the laser dot": 10 s wordless test Short, built from production.md.
(function () { const C = window.ZCast, Z = window.ZStick, Zo = window.ZZoo;
  const TAU = Math.PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, seg = (t, a, b) => cl((t - a) / (b - a));
  const ease = (u) => { u = cl(u); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }, eo = (u) => 1 - Math.pow(1 - cl(u), 3);
  const GY = 1450, owner = C.make({ style: 'bean', body: '#7fb2f0', hat: 'cap', hatColor: '#e8435a', shoe: '#3b3d44', shadow: 0, seed: 21 });
  let HEAD = { x: 870, y: 930, r: 50 };
  const toWorld = (c, p) => { const m = c.getTransform().inverse(); const q = new DOMPoint(p.x, p.y).matrixTransform(m); return { x: q.x, y: q.y }; };
  // ---- the dot (world) ----
  function dotAt(t) {
    if (t < 0.3) return [lerp(380, 600, eo(seg(t, 0.1, 0.3))), GY - 6];
    if (t < 1.7) return [600 + Math.sin(t * 9) * 6, GY - 6];
    if (t < 1.9) return [lerp(600, 760, eo(seg(t, 1.7, 1.9))), lerp(GY - 6, 1230, eo(seg(t, 1.7, 1.9)))];
    if (t < 3.05) return [760 + Math.sin(t * 7) * 8, 1230];
    if (t < 3.4) return [lerp(760, 470, eo(seg(t, 3.05, 3.4))), lerp(1230, 1000, eo(seg(t, 3.05, 3.4)))];
    if (t < 4.1) return [470, lerp(1000, 640, ease(seg(t, 3.4, 4.1)))];
    if (t < 4.6) return [470 + Math.sin(t * 10) * 5, 640];
    if (t < 5.3) return [lerp(470, 540, ease(seg(t, 4.6, 5.3))), lerp(640, 240, ease(seg(t, 4.6, 5.3)))];
    if (t < 6.45) return [540 + Math.sin(t * 6) * 10, 240];
    if (t < 6.7) return [lerp(540, HEAD.x, eo(seg(t, 6.45, 6.62))), lerp(240, HEAD.y - 18, eo(seg(t, 6.45, 6.62)))];
    if (t < 7.2) return [HEAD.x, HEAD.y - 18];
    if (t < 9.35) return null;
    return [380 + Math.sin(t * 9) * 4, GY - 6];
  }
  function dot(c, p, t) { if (!p) return; const g = c.createRadialGradient(p[0], p[1], 2, p[0], p[1], 46); g.addColorStop(0, 'rgba(255,60,70,0.85)'); g.addColorStop(1, 'rgba(255,40,60,0)'); c.fillStyle = g; c.beginPath(); c.arc(p[0], p[1], 46, 0, TAU); c.fill(); c.beginPath(); c.arc(p[0], p[1], 9 + Math.sin(t * 30) * 1.2, 0, TAU); c.fillStyle = '#ff2a3a'; c.fill(); c.beginPath(); c.arc(p[0] - 2, p[1] - 2, 3, 0, TAU); c.fillStyle = '#fff'; c.fill(); }
  function pointer(c, x, y, r, on) { c.save(); c.translate(x, y); c.rotate(r); c.beginPath(); c.roundRect(-34, -8, 68, 16, 8); c.fillStyle = '#26262c'; c.fill(); c.fillStyle = '#c8c8d0'; c.fillRect(22, -8, 6, 16); if (on) { c.beginPath(); c.arc(36, 0, 5, 0, TAU); c.fillStyle = '#ff2a3a'; c.fill(); } c.restore(); }
  // ---- set ----
  function set(c, t) {
    c.fillStyle = '#e9c9a0'; c.fillRect(-600, 140, 2400, GY - 140); c.fillStyle = '#f4e3c6'; c.fillRect(-600, 100, 2400, 60); // ceiling edge
    c.fillStyle = '#dcb88c'; for (let x = -600; x < 1800; x += 120) c.fillRect(x, 160, 4, GY - 160);
    // window + moon
    c.fillStyle = '#1d2a52'; c.fillRect(80, 420, 260, 340); c.beginPath(); c.arc(260, 500, 34, 0, TAU); c.fillStyle = '#f6efc8'; c.fill(); c.strokeStyle = '#f4e3c6'; c.lineWidth = 16; c.strokeRect(80, 420, 260, 340); c.beginPath(); c.moveTo(210, 420); c.lineTo(210, 760); c.lineWidth = 8; c.stroke();
    // frame on wall
    c.fillStyle = '#7a5236'; c.fillRect(640, 520, 170, 130); c.fillStyle = '#9fd0c8'; c.fillRect(654, 534, 142, 102);
    // lamp
    c.fillStyle = '#3a3030'; c.fillRect(1035, 760, 10, GY - 760); c.beginPath(); c.moveTo(990, 760); c.lineTo(1090, 760); c.lineTo(1065, 680); c.lineTo(1015, 680); c.closePath(); c.fillStyle = '#f6dca0'; c.fill();
    const lg = c.createRadialGradient(1040, 740, 10, 1040, 900, 700); lg.addColorStop(0, 'rgba(255,220,150,0.35)'); lg.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = lg; c.fillRect(-600, 0, 2400, 2000);
    // floor
    c.fillStyle = '#b07a4e'; c.fillRect(-600, GY, 2400, 600); c.fillStyle = '#9a6a42'; for (let y = GY + 40; y < GY + 600; y += 70) c.fillRect(-600, y, 2400, 4);
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(-600, GY, 2400, 14);
    // sofa
    c.fillStyle = '#2f7672'; c.beginPath(); c.roundRect(660, 1030, 520, 220, 30); c.fill(); c.fillStyle = '#3f8f8a'; c.beginPath(); c.roundRect(680, 1220, 480, 130, 24); c.fill(); c.beginPath(); c.roundRect(630, 1150, 90, 200, 30); c.fill(); c.fillStyle = '#2f7672'; c.fillRect(690, 1340, 20, 110); c.fillRect(1130, 1340, 20, 110);
  }
  const shadow = (c, x, w, k = 1) => { c.save(); c.translate(x, GY + 4); c.scale(1, 0.16); c.beginPath(); c.arc(0, 0, w * k, 0, TAU); c.fillStyle = 'rgba(60,30,10,0.22)'; c.fill(); c.restore(); };
  // ---- cushion (drawn over the cat when it dives in) ----
  function cushion(c, t) { const sq = t > 2.85 && t < 3.3 ? 1 - 0.25 * Math.sin(seg(t, 2.85, 3.3) * Math.PI) : 1; c.save(); c.translate(820, 1250); c.scale(1 / sq, sq); c.fillStyle = '#4fa39d'; c.beginPath(); c.roundRect(-110, -60, 220, 70, 26); c.fill(); c.restore(); }
  function world(c, t) {
    set(c, t);
    if (!(t > 2.85 && t < 3.3)) cushion(c, t);
    // OWNER on the sofa
    let op = Z.pose('sitChair', t); op.face = 'grin'; op.anchor = 'hip'; op.flip = -1;
    if (t > 5.2 && t < 6.4) op.face = 'laugh';
    if (t > 6.4 && t < 6.75) op.face = 'surprised';
    if (t > 6.75 && t < 8.4) { op.face = 'mega'; op.headSY = 1.2; }
    const slumped = t > 8.4; if (slumped) { op.face = 'knocked'; op.rot = 0.5; }
    const holding = t < 8.9; op.hR = slumped ? [-60, 40] : [-70, -60];
    op.heldR = (cc, x, y, a) => { if (holding) pointer(cc, -10, -4, Math.PI + (t > 6.4 && t < 6.6 ? -0.6 : -0.3), t < 8.4 && dotAt(t)); };
    const o = C.draw(c, 900, 1235, 0.75, owner, op, t); if (o.head) { const hw = toWorld(c, o.head); if (t < 6.4) HEAD = { x: hw.x, y: hw.y, r: 50 }; }
    // CAT
    let cx, cy = GY, cp = { pose: 'stand', face: 'determined', flip: 1, shadow: false }, k = 0.55, front = false;
    if (t < 0.45) { const u = seg(t, -0.15, 0.45); cx = lerp(250, 400, u); cy = GY - Math.sin(u * Math.PI) * 220; cp = { pose: 'jump', u: 0, face: 'excited', shadow: false }; if (t > 0.38) cp.squash = 0.8; }
    else if (t < 1.6) { cx = 400; cp.pose = 'stand'; cp.face = t < 0.9 ? 'confused' : 'determined'; cp.headTilt = Math.sin(t * 8) * 0.2; }
    else if (t < 2.4) { cx = 400 + Math.sin(t * 30) * (t < 2.0 ? 6 : 0); cp.pose = 'sit'; cp.face = 'determined'; cp.squash = 1 + Math.sin(t * 30) * 0.03; cx = lerp(400, 420, seg(t, 2.0, 2.4)); if (t > 2.0) cp.pose = 'run'; }
    else if (t < 2.85) { const u = seg(t, 2.4, 2.85); cx = lerp(420, 790, u); cy = GY - Math.sin(u * Math.PI) * 260 - u * 190; cp = { pose: 'jump', u: 0, face: 'excited', shadow: false }; }
    else if (t < 3.3) { cx = 800; cy = 1270; cp = { pose: 'lie', face: 'confused', squash: 0.7, shadow: false }; front = true; }
    else if (t < 3.6) { const u = seg(t, 3.3, 3.6); cx = lerp(800, 600, u); cy = lerp(1270, GY, u) - Math.sin(u * Math.PI) * 80; cp = { pose: 'run', face: 'determined', flip: -1, shadow: false }; }
    else if (t < 4.0) { const u = seg(t, 3.6, 4.0); cx = lerp(600, 520, u); cy = lerp(GY, 760, eo(u)); cp = { pose: 'jump', u: 0, face: 'excited', flip: -1, rot: -1.2 * u, shadow: false }; }
    else if (t < 4.5) { cx = 500; cy = 760; cp = { pose: 'jump', u: 0, face: 'shocked', flip: -1, rot: -1.4, squash: 1.1, shadow: false }; }
    else if (t < 5.0) { const u = seg(t, 4.5, 5.0); cx = 500; cy = lerp(760, GY, u * u); cp = { pose: 'jump', u: 0, face: 'scared', flip: -1, rot: -1.4 + u * 0.3, shadow: false, extras: ['sweat'] }; }
    else if (t < 6.7) { cx = 520; cp = { pose: 'sit', face: t < 5.25 ? 'sad' : 'shocked', flip: 1, look: [0, -4], headTilt: -0.35, shadow: false }; if (t > 5.0 && t < 5.25) cp.squash = 0.7; if (t > 6.45) cp.face = 'excited'; }
    else if (t < 7.2) { const u = seg(t, 6.7, 7.2); cx = lerp(520, HEAD.x - 10, eo(u)); cy = lerp(GY, HEAD.y - 10, eo(u)) - Math.sin(u * Math.PI) * 220; cp = { pose: 'jump', u: 0, face: 'furious', shadow: false, rot: -0.2 }; k = 0.55; }
    else if (t > 9.45) { const u = seg(t, 9.45, 10.15); cx = lerp(150, 287, u); cy = GY - Math.sin(lerp(0.0, 0.25, u) * Math.PI) * 220 - (1 - u) * 60; cp = { pose: 'jump', u: 0, face: 'excited', shadow: false }; }
    else { cx = HEAD.x - 20 + (slumped ? 50 : 0); cy = (slumped ? HEAD.y + 70 : HEAD.y) - 30; k = 0.42; cp = { pose: t < 8.4 ? 'stand' : 'sit', face: t < 8.9 ? 'smug' : (t < 9.4 ? 'excited' : 'determined'), flip: t > 9.0 ? -1 : 1, shadow: false }; }
    if (cy > GY - 40) shadow(c, cx, 70, 1 - cl((GY - cy) / 400) * 0.6);
    const draws = () => { const r = Zo.draw(c, cx, cy, k, 'cat', cp, t); if (t > 8.9 && t < 9.45 && r.mouth) { const m = toWorld(c, r.mouth); pointer(c, m.x - 10, m.y + 6, Math.PI * 0.85, t > 9.35); } };
    draws(); if (front) cushion(c, t);
    dot(c, dotAt(t), t);
  }
  // ---- shots ----
  const SH = [ // start, cx, cy, zoom -> cx2, cy2, zoom2
    [0, 420, 1280, 1.55, 430, 1290, 1.6],
    [1.6, 600, 1220, 1.25, 620, 1220, 1.38],
    [3.3, 520, 1000, 1.25, 520, 900, 1.3],
    [5.0, 600, 1000, 1.0, 620, 980, 1.06],
    [6.4, 520, 1350, 3.0, 520, 1350, 3.1],
    [6.7, 720, 1100, 1.35, 800, 1080, 1.45],
    [8.4, 760, 1100, 1.2, 800, 1080, 1.3],
    [9.45, 420, 1280, 1.55, 420, 1280, 1.55],
  ];
  function explainer(c, Wc, Hc, t) { c.save(); c.scale(Wc / 1080, Hc / 1920);
    let i = 0; while (i < SH.length - 1 && t >= SH[i + 1][0]) i++; const s = SH[i], end = i < SH.length - 1 ? SH[i + 1][0] : 10, u = ease(seg(t, s[0], end));
    let z = lerp(s[3], s[6], u) * (1 + 0.03 * Math.sin(t * 1.3)), cx = lerp(s[1], s[4], u), cy = lerp(s[2], s[5], u);
    z *= 1 + 0.05 * Math.max(0, 1 - (t - s[0]) / 0.15);
    const sh = ((t > 0.38 && t < 0.55) || (t > 4.95 && t < 5.15) || (t > 7.15 && t < 7.4)) ? Math.sin(t * 95) * 10 : 0;
    c.save(); c.translate(540 + sh, 960 + sh * 0.5); c.scale(z, z); c.translate(-cx, -cy); world(c, t); c.restore();
    if (t > 7.15 && t < 7.4 && Film.zoomLines) Film.zoomLines(c, 540, 820, t, {});
    const vg = c.createRadialGradient(540, 960, 520, 540, 960, 1250); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(40,20,0,0.35)'); c.fillStyle = vg; c.fillRect(0, 0, 1080, 1920);
    // badge
    c.font = '700 46px Fredoka, sans-serif'; const txt = 'my cat vs the laser dot', w = c.measureText(txt).width + 60; c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.roundRect(540 - w / 2, 230, w, 84, 42); c.fill(); c.fillStyle = '#2b2b30'; c.textAlign = 'center'; c.fillText(txt, 540, 288);
    c.restore(); }
  window.DURATION = 10; window.explainer = explainer; window.scoreSound = () => {}; window.VIDEO_W = 1080; window.VIDEO_H = 1920; window.BEATS = [];
})();
