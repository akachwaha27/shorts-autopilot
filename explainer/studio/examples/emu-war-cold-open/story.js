// "The Great Emu War": 20 s cold-open TEST (16:9), built from production.md.
(function () { const C = window.ZCast, Z = window.ZStick, Zo = window.ZZoo;
  const TAU = Math.PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u, seg = (t, a, b) => cl((t - a) / (b - a));
  const ease = (u) => { u = cl(u); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }, eo = (u) => 1 - Math.pow(1 - cl(u), 3);
  const hsh = (n) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
  const W = 1920, H = 1080, GY = 840, DUR = 21.0;
  const dig = C.cast.digger, dig2 = C.make(Object.assign({}, dig, { body: '#8f8052', seed: 23 }));
  // ---------- sky + land with the colour arc ----------
  function mix(a, b, u) { const p = (h) => h[0] === '#' ? [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)] : h.match(/[\d.]+/g).map(Number); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], u))).join(',')})`; }
  function palette(t) { // gold -> dusty orange -> dusk blue
    const d = seg(t, 7.6, 8.4), k = seg(t, 14.4, 17.0);
    return { skyT: mix(mix('#7fb6e0', '#e8a86a', d), '#24305a', k), skyB: mix(mix('#f6dfa0', '#f2c27a', d), '#d88a6a', k), land: mix(mix('#d9b25a', '#c89a4a', d), '#5a4a50', k), far: mix(mix('#b8a070', '#b08a5a', d), '#3a3448', k) };
  }
  function land(c, t) { const P = palette(t);
    const g = c.createLinearGradient(0, 0, 0, GY - 120); g.addColorStop(0, P.skyT); g.addColorStop(1, P.skyB); c.fillStyle = g; c.fillRect(-1000, -600, 4000, GY + 600);
    const sunY = lerp(180, 640, seg(t, 14.4, 20)); c.beginPath(); c.arc(1500, sunY, 70, 0, TAU); c.fillStyle = 'rgba(255,240,200,0.9)'; c.fill();
    c.fillStyle = P.far; c.beginPath(); c.moveTo(-1000, GY - 150); for (let x = -1000; x <= 3000; x += 60) c.lineTo(x, GY - 150 - 30 * Math.sin(x * 0.004) - 14 * Math.sin(x * 0.013)); c.lineTo(3000, GY + 400); c.lineTo(-1000, GY + 400); c.fill();
    // gum tree
    c.fillStyle = '#5a4436'; c.fillRect(1640, GY - 420, 22, 300); for (const [x, y, r] of [[1650, GY - 450, 90], [1580, GY - 400, 70], [1720, GY - 400, 74]]) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = mix('#6a8a4a', '#2a3a3a', seg(t, 14.4, 17)); c.fill(); }
    c.fillStyle = P.land; c.fillRect(-1000, GY - 130, 4000, 900);
    // fence
    c.strokeStyle = 'rgba(80,60,40,0.7)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-1000, GY - 100); c.lineTo(3000, GY - 108); c.moveTo(-1000, GY - 76); c.lineTo(3000, GY - 84); c.stroke(); c.fillStyle = 'rgba(80,60,40,0.8)'; for (let x = -1000; x < 3000; x += 180) c.fillRect(x, GY - 120, 8, 52);
    // track
    c.fillStyle = mix('#c8a878', '#4a3e44', seg(t, 14.4, 17)); c.beginPath(); c.moveTo(-1000, GY + 40); c.lineTo(3000, GY + 10); c.lineTo(3000, GY + 80); c.lineTo(-1000, GY + 120); c.fill();
  }
  function wheat(c, t, y0, y1, dens, k) { c.lineCap = 'round'; for (let i = 0; i < dens; i++) { const x = -900 + hsh(i * 3.1 + y0) * 3800, y = lerp(y0, y1, hsh(i * 7.7 + y0)), h = (40 + hsh(i) * 30) * k, sw = Math.sin(t * 1.6 + x * 0.004) * 8 * k;
      c.strokeStyle = mix('#e8c870', '#5a4a40', seg(t, 14.4, 17)); c.lineWidth = 4 * k; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + sw * 0.3, y - h * 0.6, x + sw, y - h); c.stroke(); c.beginPath(); c.ellipse(x + sw, y - h - 8 * k, 4 * k, 11 * k, sw * 0.03, 0, TAU); c.fillStyle = mix('#f2d684', '#6a5a50', seg(t, 14.4, 17)); c.fill(); } }
  // ---------- the gun (never fires) ----------
  function gun(c, x, y) { c.save(); c.translate(x, y); c.strokeStyle = '#2a2a2e'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -70); c.lineTo(-50, 0); c.moveTo(0, -70); c.lineTo(40, 0); c.moveTo(0, -70); c.lineTo(0, 0); c.stroke();
    c.fillStyle = '#34363c'; c.beginPath(); c.roundRect(-80, -100, 240, 34, 10); c.fill(); c.fillStyle = '#2a2a2e'; c.fillRect(150, -92, 90, 14); c.beginPath(); c.ellipse(-10, -116, 46, 12, 0, 0, TAU); c.fillStyle = '#4a4c52'; c.fill(); c.fillStyle = '#5a3a24'; c.beginPath(); c.roundRect(-140, -98, 70, 30, 8); c.fill(); c.restore(); }
  // ---------- the herd ----------
  const HERD = Array.from({ length: 34 }, (_, i) => ({ x: 900 + hsh(i * 2.3) * 950, y: GY - 60 + hsh(i * 5.1) * 200, s: 0.22 + hsh(i * 9.7) * 0.14, d: hsh(i * 1.3) * 0.9, a: hsh(i * 4.4) * TAU, ph: hsh(i) * 3 }));
  function herd(c, t) { if (t < 7.6 || t > 17.5) return; const list = HERD.slice().sort((a, b) => a.y - b.y);
    for (const e of list) { let x, y = e.y, pose = 'run', face = 'determined', flip = -1, tilt = 0;
      const arrive = 7.7 + e.d * 1.4, run = seg(t, arrive, arrive + 1.8); x = lerp(e.x + 1400, e.x, eo(run)); if (run >= 1) { pose = 'stand'; face = 'suspicious'; }
      if (t > 11.25 && t < 13.1) { pose = 'stand'; face = 'neutral'; tilt = Math.sin(t * 3 + e.ph) * 0.15; }
      if (t >= 13.1) { const u = eo(seg(t, 13.1, 14.6)); pose = 'run'; face = 'excited'; const dx = Math.cos(e.a), dy = Math.sin(e.a) * 0.35; x = e.x + dx * 1300 * u; y = e.y + dy * 500 * u; flip = dx > 0 ? 1 : -1; }
      c.save(); c.translate(x, y); c.scale(1, 0.18); c.beginPath(); c.arc(0, 0, 160 * e.s, 0, TAU); c.fillStyle = 'rgba(60,40,20,0.2)'; c.fill(); c.restore();
      Zo.draw(c, x, y, e.s, 'emu', { pose, face, flip, headTilt: tilt, shadow: false, seed: e.ph }, t + e.ph); }
  }
  // ---------- flashback (sepia 1918) ----------
  function flashback(c, t, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.filter = 'sepia(0.85) contrast(1.05)';
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d8b888'); g.addColorStop(1, '#8a6a48'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.beginPath(); c.arc(1350, 620, 120, 0, TAU); c.fillStyle = '#f4e2b8'; c.fill(); c.fillStyle = '#6a5038'; c.fillRect(0, 700, W, 380);
    // a ship on the horizon + a returning soldier silhouette
    c.fillStyle = '#4a3828'; c.beginPath(); c.moveTo(1500, 700); c.lineTo(1780, 700); c.lineTo(1750, 735); c.lineTo(1530, 735); c.fill(); c.fillRect(1590, 640, 30, 60); c.fillRect(1660, 650, 26, 50);
    const sx = lerp(520, 760, seg(t, 17.5, 21)); const p = Z.pose('walk', t); p.face = 'neutral'; p.flip = 1; c.filter = 'sepia(0.85) brightness(0.35)';
    C.draw(c, sx, 860, 0.9, C.make(Object.assign({}, dig, { shadow: 0 })), p, t);
    c.filter = 'none'; c.restore();
    c.save(); c.globalAlpha = a * seg(t, 18.3, 18.8); stamp(c, '1918', 150, 980, 64); c.restore();
    // film grain
    c.save(); c.globalAlpha = a * 0.08; for (let i = 0; i < 300; i++) { c.fillStyle = hsh(i + Math.floor(t * 24) * 7) > 0.5 ? '#fff' : '#000'; c.fillRect(hsh(i * 3 + Math.floor(t * 24)) * W, hsh(i * 5 + Math.floor(t * 24)) * H, 2, 2); } c.restore(); }
  function stamp(c, txt, x, y, size) { c.font = `700 ${size}px "Fredoka", sans-serif`; c.textAlign = 'left'; const w = c.measureText(txt).width; c.fillStyle = 'rgba(20,16,12,0.7)'; c.beginPath(); c.roundRect(x - 22, y - size * 0.95, w + 44, size * 1.3, 10); c.fill(); c.fillStyle = '#f6e6c4'; c.fillText(txt, x, y); }
  // ---------- world ----------
  function world(c, t) { land(c, t); wheat(c, t, GY - 120, GY - 40, 260, 0.7);
    // scout emu for the "Against birds" close-up
    if (t < 7.7) Zo.draw(c, 1250, GY - 20, 0.6, 'emu', { pose: 'stand', face: t < 6.95 ? 'neutral' : 'suspicious', flip: -1, shadow: false, headTilt: t > 7.1 ? 0.12 : 0 }, t);
    herd(c, t);
    // diggers + gun (left, facing right)
    const spin = t > 13.1 && t < 14.6;
    let pa = Z.pose(spin ? 'scared' : 'crouch', t); pa.face = t < 3.4 ? 'determined' : t < 7.7 ? 'suspicious' : t < 11.2 ? 'shocked' : t < 13.1 ? 'nervous' : spin ? 'confused' : 'sad'; pa.flip = spin ? (Math.floor(t * 6) % 2 ? 1 : -1) : 1;
    let pb = Z.pose(spin ? 'scared' : 'stand', t); pb.face = t < 7.7 ? 'neutral' : t < 13.1 ? 'scared' : 'confused'; pb.flip = spin ? (Math.floor(t * 6 + 1) % 2 ? 1 : -1) : 1;
    if (!spin && t > 3.6) { pb.hL = [70, -260]; pb.hR = [96, -262]; pb.heldR = (cc) => { cc.fillStyle = '#2a2a2e'; cc.fillRect(-26, -14, 22, 18); cc.fillRect(2, -14, 22, 18); }; }
    C.draw(c, 300, GY + 30, 0.72, dig2, pb, t);
    gun(c, 560, GY + 50);
    C.draw(c, 420, GY + 60, 0.78, dig, pa, t);
    wheat(c, t, GY + 140, GY + 260, 120, 1.4);   // foreground wheat
  }
  // ---------- shots ----------
  const SH = [ [0, 900, 560, 1.0, 880, 560, 1.05], [3.0, 520, 700, 1.6, 520, 720, 1.85], [5.9, 1172, 560, 3.0, 1172, 560, 3.1], [7.6, 1150, 600, 1.0, 1100, 600, 1.08],
    [11.2, 980, 640, 1.12, 980, 640, 1.22], [13.1, 960, 600, 1.35, 960, 560, 0.98], [14.4, 960, 560, 1.0, 960, 420, 1.08] ];
  function explainer(c, Wc, Hc, t) { c.save(); c.scale(Wc / W, Hc / H);
    let i = 0; while (i < SH.length - 1 && t >= SH[i + 1][0]) i++; const s = SH[i], end = i < SH.length - 1 ? SH[i + 1][0] : DUR, u = i === 5 ? eo(seg(t, s[0], s[0] + 0.5)) : ease(seg(t, s[0], end));
    let z = lerp(s[3], s[6], u) * (1 + 0.01 * Math.sin(t * 1.1)), cx = lerp(s[1], s[4], u), cy = lerp(s[2], s[5], u); z *= 1 + 0.04 * Math.max(0, 1 - (t - s[0]) / 0.15);
    const sh = (t > 7.6 && t < 7.9) || (t > 13.1 && t < 13.4) ? Math.sin(t * 90) * 9 : 0;
    c.save(); c.translate(W / 2 + sh, H / 2); c.scale(z, z); c.translate(-cx, -cy); world(c, t); c.restore();
    // kinetic counters (left third, word-synced)
    const CT = [[8.19, '20,000 EMUS', '#f6e6c4'], [9.19, '2 MACHINE GUNS', '#f6e6c4'], [10.12, '10,000 BULLETS', '#f6e6c4']];
    CT.forEach(([t0, txt, col], k) => { if (t < t0 || t > 11.2) return; const a = back(seg(t, t0, t0 + 0.25)); c.save(); c.translate(120, 180 + k * 110); c.scale(a, a); c.font = '700 74px "Fredoka", sans-serif'; c.textAlign = 'left'; c.lineWidth = 12; c.strokeStyle = 'rgba(30,20,10,0.85)'; c.strokeText(txt, 0, 0); c.fillStyle = k === 0 ? '#ffd36a' : col; c.fillText(txt, 0, 0); c.restore(); });
    if (t < 5.7) { c.save(); c.globalAlpha = Math.min(1, 1 - seg(t, 5.0, 5.6)); stamp(c, 'WESTERN AUSTRALIA, 1932', 120, 980, 46); c.restore(); }
    flashback(c, t, seg(t, 17.2, 18.2));
    const vg = c.createRadialGradient(W / 2, H / 2, 600, W / 2, H / 2, 1200); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(20,10,0,0.4)'); c.fillStyle = vg; c.fillRect(0, 0, W, H);
    c.restore(); }
  function back(u) { u = cl(u); const k = 1.7; return 1 + (k + 1) * Math.pow(u - 1, 3) + k * Math.pow(u - 1, 2); }
  window.DURATION = DUR; window.explainer = explainer; window.scoreSound = () => {}; window.VIDEO_W = W; window.VIDEO_H = H; window.BEATS = [];
})();
