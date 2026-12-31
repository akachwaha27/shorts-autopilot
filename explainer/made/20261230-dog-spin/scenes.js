  // ---------------- camera (moves on ones; drift always on) ----------------
  function cam(c, t, a, b, o, fn) {
    const u = eio(seg(t, a, b)); let z = lerp(o.z0 ?? 1, o.z1 ?? 1.06, u);
    (o.punch || []).forEach((tp) => { if (t >= tp) z *= 1 + 0.22 * Math.exp(-(t - tp) * 7) * (t - tp < 0.15 ? (t - tp) / 0.15 : 1) + 0.0; });
    let sh = 0; (o.punch || []).forEach((tp) => { if (t >= tp && t < tp + 0.3) sh = (1 - (t - tp) / 0.3) * 10; });
    const cx = o.cx ?? 540, cy = o.cy ?? 960;
    const dx = lerp(o.x0 || 0, o.x1 || 0, u) + Math.sin(t * 0.9) * 9 + Math.sin(t * 61) * sh, dy = lerp(o.y0 || 0, o.y1 || 0, u) + Math.cos(t * 0.7) * 7 + Math.cos(t * 53) * sh;
    c.save(); c.translate(cx + dx, cy + dy); c.scale(z, z); c.translate(-cx, -cy); fn(); c.restore();
  }
  const CUT = {}; const S = {}; const ORDER = [];
  const scene = (name, t0, fn, tr) => { CUT[name] = +t0.toFixed(3); S[name] = fn; ORDER.push([name, CUT[name], tr]); };
  const nxt = (name) => { const i = ORDER.findIndex((q) => q[0] === name); return ORDER[i + 1] ? ORDER[i + 1][1] : DURATION; };
  // a dog walking a circle seen from the front-ish: angle a, near side at the bottom
  function spinDog(c, cx, cy, R, dep, a, s, o) { dog(c, { ...o, x: cx + R * Math.sin(a), y: cy + dep * Math.cos(a), s: s * (1 + 0.07 * Math.cos(a)), turn: a, walk: true }); }

  // 0 HOOK: Patch mid-spin on the lumpy rug, finished at t = 0
  function hookShot(c, t, tq, a, b) {
    cam(c, t, a, b, { z0: 1.0, z1: 1.08, cy: 1100 }, () => {
      bg(c, 'room'); glow(c, 850, 470, 520, 0.3);
      rug(c, 540, 1460, 1.45, true, tq, 3);
      const ang = 0.35 + t * 2.3; spinDog(c, 540, 1440, 150, 70, ang, 1.5, { tq, seed: 1, look: [0.7, 0], mouth: 'tongue', wag: true });
      spinLines(c, 540, 1120, 520, 150, tq);
    });
  }
  scene('hook', 0, (c, t, tq) => { hookShot(c, t, tq, 0, 1.6); title(c, 'The Bedtime', 540, 215, 140, 1, { rot: -0.03, maxW: 920 }); caps(c, 'SPIN', 540, 360, 120, 1, { rot: -0.03 }); });
  scene('dizzy', w(0, 'lying') - 0.06, (c, t, tq) => {
    cam(c, t, CUT.dizzy, nxt('dizzy'), { z0: 1.05, z1: 1.18, cy: 900, punch: [w(0, 'down')] }, () => { bg(c, 'room'); const a = (t - CUT.dizzy) * 7; at(c, 560, 1000, 2.6, Math.sin(a) * 0.12, () => dogHeadSide(c, { tq, dizzy: true, mouth: 'open' }, false, G.white)); spinLines(c, 540, 900, 470, 420, tq, 4); });
    caps(c, 'ROUND...', 330, 330, 92, 1, { rot: -0.12 }); caps(c, '...AND ROUND', 700, 450, 92, t > w(0, 'down') - 0.1 ? 1 : 0, { rot: 0.1 });
  });
  // 1 lumpy rug triples it
  scene('rug', PS(1) - 0.1, (c, t, tq) => {
    const tt = w(1, 'triples');
    cam(c, t, CUT.rug, nxt('rug'), { z0: 1.0, z1: 1.1, cy: 1250, punch: [tt] }, () => {
      bg(c, 'room'); rug(c, 540, 1420, 1.55, true, tq, 7);
      if (t < tt) spinDog(c, 540, 1380, 200, 60, (t - CUT.rug) * 3.2, 1.0, { tq, seed: 2, look: [0.7, 0], mouth: 'smile', wag: true }); else [[260, 1330], [820, 1330], [540, 1470]].forEach(([x, y], i) => spinDog(c, x, y, 50, 18, (t - CUT.rug) * 4 + i * 2, 0.62, { tq, seed: 2 + i, look: [0.7, 0], mouth: 'tongue', wag: true }));
      spinLines(c, 540, 1160, 560, 140, tq);
    });
    caps(c, 'LUMPY RUG', 540, 300, 110, pop(t, w(1, 'lumpy') - 0.1), { rot: -0.03 });
    if (t > tt - 0.06) { title(c, 'Nearly 3x', 540, 450, 150, pop(t, tt - 0.06, 0.18), { maxW: 900 }); plate(c, 'MORE DOGS SPIN THAN ON A FLAT RUG', 540, 590, 44, pop(t, tt + 0.1, 0.15), { maxW: 900 }); }
  });
  // 2 rewind to the wild: a film reel spinning backwards
  scene('rewind', PS(2) - 0.1, (c, t, tq) => {
    cam(c, t, CUT.rewind, nxt('rewind'), { z0: 1.0, z1: 1.12, cy: 950 }, () => {
      bg(c, 'card'); const a = -(t - CUT.rewind) * 9;
      [[540, 820, 330]].forEach(([x, y, r]) => { blob(c, ellP(x, y, r, r, 36), G.g1, LW * 1.4); c.save(); c.translate(x, y); c.rotate(a); for (let i = 0; i < 6; i++) { const q = i / 6 * TAU; c.beginPath(); c.arc(Math.cos(q) * r * 0.56, Math.sin(q) * r * 0.56, r * 0.2, 0, TAU); c.fillStyle = G.g5; c.fill(); c.lineWidth = 6; c.strokeStyle = G.ink; c.stroke(); } c.beginPath(); c.arc(0, 0, 46, 0, TAU); c.fillStyle = G.ink; c.fill(); c.restore(); });
      [-1, 1].forEach((d) => { const y = 1280; poly(c, [[540 + d * 60, y - 40], [540 + d * 200, y], [540 + d * 60, y + 40]], G.white, LW); poly(c, [[540 + d * 200, y - 40], [540 + d * 340, y], [540 + d * 200, y + 40]], G.white, LW); });
      at(c, 540, 1300, 1, 0, () => {}); line(c, [[540, 1150], [200, 1150 + Math.sin(t * 8) * 10], [-60, 1200]], 26, G.ink);
    });
    title(c, 'Rewind!', 540, 300, 170, pop(t, w(2, 'rewind') - 0.05), { rot: -0.04, maxW: 900 }); 
  }, 'iris');
  // 3 ancestors had no comfy beds
  scene('nobed', PS(3) - 0.08, (c, t, tq) => {
    const tb = w(3, 'beds');
    cam(c, t, CUT.nobed, nxt('nobed'), { z0: 1.0, z1: 1.08, cy: 1150, punch: [tb] }, () => {
      bg(c, 'wild'); grassBand(c, 1300, tq, 3, 150, null, G.g6);
      dog(c, { x: 400, y: 1520, s: 1.38, tq, seed: 4, wolf: true, look: [0.8, -0.3], mouth: t > tb ? 'open' : 'smile', wide: t > tb });
      if (t > w(3, 'comfy') - 0.15) { const k = pop(t, w(3, 'comfy') - 0.15); at(c, 760, 760, 0.85 * k, 0, () => noSign(c, 0, 0, 230, (cc) => bed(cc, 0, 60, 0.85))); }
      grassBand(c, 1640, tq, 9, 120, null, G.g5);
    });
    plate(c, 'LONG, LONG AGO...', 540, 300, 72, 1);
  });
  // 4 grass, leaves, dirt
  scene('grass', PS(4) - 0.08, (c, t, tq) => {
    cam(c, t, CUT.grass, nxt('grass'), { z0: 1.12, z1: 1.0, cy: 1200 }, () => {
      bg(c, 'wild');
      const lv = w(4, 'leaves'), dt = w(4, 'dirt');
      if (t > dt - 0.1) { const k = pop(t, dt - 0.1); blob(c, ellP(760, 1700, 260 * k, 70 * k, 20), G.g6, LW); for (let i = 0; i < 6; i++) blob(c, ellP(640 + i * 48, 1680 - (i % 2) * 18, 22 * k, 14 * k, 10), G.g5, LW * 0.5); }
      grassBand(c, 1330, tq, 5, 230, null, G.g6);
      dog(c, { x: 450, y: 1540, s: 1.35, tq, seed: 5, wolf: true, look: [-0.2, -0.6], mouth: 'flat' });
      grassBand(c, 1650, tq, 13, 300, null, G.g5);
      for (let i = 0; i < 9; i++) { const u = ((t - lv + 0.4) * 0.45 + hash(i) * 0.6); if (t < lv - 0.1 || u > 1.3) continue; const x = 100 + hash(i * 7) * 880 + Math.sin(t * 3 + i) * 50, y = 250 + u * 1200; at(c, x, y, 1, Math.sin(t * 4 + i) * 1.2, () => { blob(c, [[-34, 0], [0, -18], [34, 0], [0, 18]], i % 2 ? G.g3 : G.g1, LW * 0.6); line(c, [[-34, 0], [34, 0]], 3); }); }
    });
    [['GRASS', 'grass', 230, 360], ['LEAVES', 'leaves', 780, 520], ['DIRT', 'dirt', 820, 1480]].forEach(([s, wd, x, y]) => { if (t > w(4, wd) - 0.08) plate(c, s, x, y, 80, pop(t, w(4, wd) - 0.08, 0.15)); });
  });
  // 5 walked in circles
  scene('circle', PS(5) - 0.08, (c, t, tq) => {
    const u = seg(t, CUT.circle, nxt('circle'));
    cam(c, t, CUT.circle, nxt('circle'), { z0: 1.0, z1: 1.08, cy: 1250 }, () => {
      bg(c, 'wild'); grassBand(c, 1250, tq, 7, 260, { x: 540, y: 1250, rx: 300, ry: 200, k: u * 0.6 }, G.g6);
      const a = 0.4 + (t - CUT.circle) * 4.2; c.save(); c.beginPath(); c.ellipse(540, 1490, 330, 90, 0, 0, TAU); c.setLineDash([24, 22]); c.lineWidth = 8; c.strokeStyle = G.g6; c.stroke(); c.restore();
      spinDog(c, 540, 1480, 120, 60, a, 1.25, { tq, seed: 6, wolf: true, look: [0.8, 0.2], mouth: 'smile', rate: 2.4 });
      grassBand(c, 1720, tq, 21, 220, { x: 540, y: 1650, rx: 360, ry: 200, k: u * 0.7 }, G.g5);
    });
    caps(c, 'ROUND AND ROUND', 540, 300, 96, pop(t, w(5, 'circles') - 0.08));
  });
  // 6 stamping it flat into a nest
  scene('stamp', PS(6) - 0.06, (c, t, tq) => {
    const tn = w(6, 'nest'), u = seg(t, CUT.stamp, tn);
    cam(c, t, CUT.stamp, nxt('stamp'), { z0: 1.35, z1: 1.0, cy: 1350, punch: [w(6, 'flat')] }, () => {
      bg(c, 'wild');
      blob(c, ellP(540, 1470, 380 * (0.5 + 0.5 * u), 110 * (0.5 + 0.5 * u), 30), G.g3, LW); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, r0 = 0.5 + 0.5 * u; line(c, [[540 + Math.cos(a) * 120 * r0, 1470 + Math.sin(a) * 34 * r0], [540 + Math.cos(a + 0.5) * 340 * r0, 1470 + Math.sin(a + 0.5) * 98 * r0]], 5, G.g5); }
      grassBand(c, 1330, tq, 11, 240, { x: 540, y: 1400, rx: 420, ry: 200, k: 0.3 + 0.7 * u }, G.g6);
      dog(c, { x: 660, y: 1500, s: 1.35, tq, seed: 7, wolf: true, stamp: true, look: [0.3, 0.8], mouth: 'flat', brow: 1, dir: -1 });
      for (let i = 0; i < 4; i++) { const tp = CUT.stamp + 0.2 + i * 0.4; puff(c, 360 + (i % 2) * 360, 1520, 46, (t - tp) / 0.5); }
    });
    if (t > tn - 0.08) title(c, 'A Nest!', 540, 330, 160, pop(t, tn - 0.08), { maxW: 860 }); else caps(c, 'STAMP STAMP', 540, 330, 96, 1, { rot: Math.sin(t * 12) * 0.03 });
  });
  // 7 sticks and stones pushed aside
  scene('sticks', PS(7) - 0.06, (c, t, tq) => {
    const tp = w(7, 'pushed'), f = eo(seg(t, tp - 0.05, tp + 0.5));
    cam(c, t, CUT.sticks, nxt('sticks'), { z0: 1.0, z1: 1.08, cy: 1300, punch: [tp] }, () => {
      bg(c, 'wild'); blob(c, ellP(540, 1530, 420, 120, 30), G.g3, LW);
      stick(c, 640 - f * 760, 1420 - Math.sin(f * Math.PI) * 300, 2.3, f * 6); stone(c, 860 + f * 500, 1500 - Math.sin(f * Math.PI) * 360, 2.1, f * 8);
      dog(c, { x: 430, y: 1540, s: 1.38, tq, seed: 8, wolf: true, look: [0.9, 0.7], mouth: t > tp ? 'smile' : 'flat', dig: t > tp - 0.2 && t < tp + 0.4, brow: t < tp ? 1 : 0 });
      grassBand(c, 1800, tq, 17, 200, null, G.g5);
    });
    caps(c, 'STICKS?', 300, 330, 100, pop(t, w(7, 'sticks') - 0.06), { rot: -0.08 }); caps(c, 'STONES?', 780, 440, 100, pop(t, w(7, 'stones') - 0.06), { rot: 0.08 });
    if (t > tp) title(c, 'Out!', 540, 620, 150, pop(t, tp, 0.15), { maxW: 600 });
  });
  // 8 snakes and bugs spotted
  scene('snakes', PS(8) - 0.06, (c, t, tq) => {
    const ts = w(8, 'spotted'), fl = seg(t, ts + 0.1, ts + 1.2);
    cam(c, t, CUT.snakes, nxt('snakes'), { z0: 1.0, z1: 1.1, cy: 1100, punch: [ts] }, () => {
      bg(c, 'wild'); grassBand(c, 1230, tq, 19, 200, null, G.g6);
      at(c, 540, 760, 2.0, 0, () => dogHeadSide(c, { tq, look: [0.4, 1], wide: t > ts - 0.1, mouth: t > ts ? 'open' : 'flat', brow: t > ts ? -1 : 0 }, true, G.g4));
      snake(c, 560 - fl * 900, 1330, 1.55, tq, fl > 0 ? 1 : 0);
      beetle(c, 300 + fl * 900, 1480, 1.7, tq);
      grassBand(c, 1800, tq, 23, 200, null, G.g5);
    });
    caps(c, 'SNAKES?', 300, 300, 96, pop(t, w(8, 'snakes') - 0.06), { rot: -0.08 }); caps(c, 'BUGS?', 820, 300, 96, pop(t, w(8, 'bugs') - 0.06), { rot: 0.08 });
    if (t > ts - 0.05) title(c, '!', 860, 560, 220, pop(t, ts - 0.05, 0.15), { still: true });
  });
  // 9 cold nights: shiver, then the nest keeps it off the frozen ground
  scene('cold', PS(9) - 0.08, (c, t, tq) => {
    cam(c, t, CUT.cold, nxt('cold'), { z0: 1.0, z1: 1.1, cy: 1200, punch: [w(9, 'cold')] }, () => {
      bg(c, 'night'); const sv = Math.sin(t * 60) * 6;
      dog(c, { x: 500 + sv, y: 1540, s: 1.4, tq, seed: 9, wolf: true, look: [0.2, 0.9], mouth: 'flat', wide: true, brow: -1 });
      [0, 1].forEach((i) => { const u = ((t - CUT.cold) * 0.9 + i * 0.5) % 1; blob(c, ellP(860 + u * 80, 1160 - u * 120, 30 + u * 40, 22 + u * 26, 14), `rgba(244,246,246,${0.8 * (1 - u)})`, 0); });
      for (let i = 0; i < 26; i++) { const u = (hash(i) + (t - CUT.cold) * 0.25) % 1; c.fillStyle = G.white; c.beginPath(); c.arc(60 + hash(i * 3) * 960 + Math.sin(t + i) * 20, 180 + u * 1500, 6 + hash(i) * 5, 0, TAU); c.fill(); }
    });
    caps(c, 'BRRR!', 540, 320, 130, pop(t, w(9, 'cold') - 0.08), { rot: Math.sin(t * 40) * 0.03 });
  });
  scene('warm', w(9, 'that') - 0.06, (c, t, tq) => {
    cam(c, t, CUT.warm, nxt('warm'), { z0: 1.12, z1: 1.0, cy: 1200 }, () => {
      bg(c, 'night'); blob(c, ellP(540, 1250, 470, 140, 30), G.g4, LW); for (let i = 0; i < 30; i++) { const a = i / 30 * TAU; line(c, [[540 + Math.cos(a) * 130, 1250 + Math.sin(a) * 40], [540 + Math.cos(a + 0.5) * 440, 1250 + Math.sin(a + 0.5) * 126]], 5, G.g6); }
      dogCurl(c, { x: 540, y: 1270, s: 1.3, tq, wolf: true, zzz: true, seed: 10 });
      const kf = t > w(9, 'freezing') - 0.1 ? pop(t, w(9, 'freezing') - 0.1) : 0;
      at(c, 900, 1480, 1, 0, () => thermo(c, 0, 0, 0.75, 0.15));
      plate(c, 'GRASS LAYER', 540, 1420, 54, pop(t, w(9, 'trampled') - 0.08, 0.15)); plate(c, 'FROZEN GROUND', 540, 1500, 50, kf);
    });
    if (t > w(9, 'ground')) title(c, 'Cosy', 540, 330, 160, pop(t, w(9, 'ground')), { maxW: 700 });
  });
  // 10 your dog still does the routine
  scene('routine', PS(10) - 0.08, (c, t, tq) => {
    cam(c, t, CUT.routine, nxt('routine'), { z0: 1.0, z1: 1.1, cy: 1300 }, () => {
      bg(c, 'room'); pillow(c, 540, 1480, 1.25, tq);
      const tr = w(10, 'routine'), f = eo(seg(t, tr - 0.1, tr + 0.4));
      at(c, 300 - f * 400, 1460 - Math.sin(f * Math.PI) * 200, 1, f * 5, () => { blob(c, [[-70, -24], [-40, -40], [40, -40], [70, -24], [70, 24], [40, 40], [-40, 40], [-70, 24]], G.g2, LW); [-1, 1].forEach((d) => [-1, 1].forEach((e) => blob(c, ellP(d * 80, e * 26, 22, 22, 12), G.g2, LW * 0.7))); });
      spinDog(c, 560, 1450, 140, 50, 0.5 + (t - CUT.routine) * 3.6, 1.25, { tq, seed: 11, look: [0.6, 0.6], mouth: 'smile', wag: true });
    });
    caps(c, 'SAME ROUTINE', 540, 320, 100, pop(t, w(10, 'whole') - 0.08));
  });
  // 11 On a pillow. (mid-point gag)
  scene('pillow', PS(11) - 0.12, (c, t, tq) => {
    cam(c, t, CUT.pillow, nxt('pillow'), { z0: 1.08, z1: 1.16, cy: 1000, punch: [w(11, 'pillow')] }, () => {
      bg(c, 'room'); glow(c, 540, 900, 600, 0.35); pillow(c, 540, 1500, 1.4, tq);
      dogFront(c, { x: 540, y: 1470, s: 1.32, tq, seed: 12, look: [0, 0], lid: 0.45, mouth: 'smug', armL: [-10, 150], armR: [10, 150] });
      for (let i = 0; i < 5; i++) { const a = -2.6 + i * 0.32; line(c, [[540 + Math.cos(a) * 520, 760 + Math.sin(a) * 330], [540 + Math.cos(a) * 600, 760 + Math.sin(a) * 380]], 9, G.white); }
    });
    title(c, 'Fancy.', 540, 300, 160, pop(t, w(11, 'pillow') + 0.05), { rot: -0.04, maxW: 800 });
  });
  // 12 now the proof
  scene('proof', PS(12) - 0.1, (c, t, tq) => {
    const roll = eo(seg(t, CUT.proof, CUT.proof + 0.3));
    cam(c, t, CUT.proof, nxt('proof'), { z0: 1.0, z1: 1.1, cy: 900 }, () => {
      bg(c, 'card');
      c.save(); c.beginPath(); c.rect(0, 0, W0, 300 + roll * 1700); c.clip();
      poly(c, boxP(130, 420, 820, 900), G.white, LW * 1.2); c.strokeStyle = G.ink; c.lineWidth = 4; c.strokeRect(160, 450, 760, 840);
      title(c, 'The Test', 540, 700, 170, 1, { maxW: 700 }); caps(c, 'FLAT RUG vs LUMPY RUG', 540, 900, 64, 1, { maxW: 680 });
      at(c, 560 + Math.sin(t * 3) * 120, 1120, 1.1, -0.4, () => { tube(c, [[80, 80], [180, 180]], 30, G.g6); c.beginPath(); c.arc(0, 0, 110, 0, TAU); c.fillStyle = 'rgba(244,246,246,.4)'; c.fill(); c.lineWidth = 24; c.strokeStyle = G.ink; c.stroke(); c.lineWidth = 12; c.strokeStyle = G.g3; c.stroke(); });
      c.restore(); poly(c, boxP(90, 270 + roll * 1700, 900, 60), G.g6, LW);
    });
  });
  // 13 sixty-two dogs, each in a little pen
  const smallDog = (c, x, y, s, tq, seed, spin, lumpy) => { if (spin) spinDog(c, x, y, 40 * s, 14 * s, (tq * 4 + seed) * 1.0, s, { tq, seed, look: [0.6, 0.6], mouth: 'smile' }); else dog(c, { x, y, s, tq, seed, look: [0.6, 0.8], mouth: 'smile', dir: seed % 2 ? 1 : -1 }); };
  scene('dogs62', PS(13) - 0.08, (c, t, tq) => {
    const t62 = w(13, 'sixtytwo') ?? 0;
    cam(c, t, CUT.dogs62, nxt('dogs62'), { z0: 1.0, z1: 1.06, cy: 1000, punch: [t62] }, () => {
      bg(c, 'lab'); const n = Math.round(62 * eo(seg(t, w(13, 'test') - 0.1, t62 - 0.05)));
      for (let i = 0; i < 62; i++) { const r = Math.floor(i / 8), k = i % 8, x = 70 + k * 116 + (r % 2) * 24, y = 520 + r * 128; if (i >= Math.max(n, 1)) { c.globalAlpha = 0.25; } at(c, x, y, 0.4, 0, () => dogHeadSide(c, { tq, seed: i, look: [0.6, 0] }, false, G.white)); c.globalAlpha = 1; }
    });
    { const n = Math.round(62 * eo(seg(t, w(13, 'test') - 0.1, t62 - 0.05))); title(c, n < 1 ? 'How many?' : n < 62 ? String(n) : '62 dogs', 540, 300, 150, 1, { still: true, maxW: 800 }); }
  });
  scene('pen', w(13, 'each') - 0.06, (c, t, tq) => {
    cam(c, t, CUT.pen, nxt('pen'), { z0: 1.0, z1: 1.1, cy: 1250 }, () => {
      bg(c, 'lab'); pen(c, 540, 1420, 760, 380, 1.2, false);
      dog(c, { x: 540, y: 1520, s: 1.0, tq, seed: 13, look: [0.3, 0.2], mouth: 'smile' });
      pen(c, 540, 1660, 760, 380, 1.2, true);
      
    });
    caps(c, 'ONE PEN EACH', 540, 320, 100, pop(t, w(13, 'pen') - 0.1));
  });
  // 14-17 the split test
  const half = (c, t, tq, side, lumpy, show, spinN, dugAt) => {
    const x0 = side < 0 ? 0 : 540; c.save(); c.beginPath(); c.rect(x0, 0, 540, H0); c.clip();
    if (!show) { c.fillStyle = G.g6; c.fillRect(x0, 0, 540, H0); title(c, '?', x0 + 270, 1150, 300, 1, { still: true }); c.restore(); return; }
    bg(c, 'lab', side < 0 ? -270 : 270);
    rug(c, x0 + 270, 1300, 0.78, lumpy, tq, side < 0 ? 4 : 8);
    const P5 = [[x0 + 130, 1060], [x0 + 370, 1060], [x0 + 130, 1250], [x0 + 370, 1250], [x0 + 250, 1420]];
    P5.forEach(([x, y], i) => { const sp = i < spinN, dg = dugAt != null && i === 4 && t > dugAt;
      if (sp) spinLines(c, x + 30, y, 130, 70, tq + i * 0.2, 2);
      at(c, x, y, 0.62, sp ? Math.sin(tq * 20 + i) * 0.25 : 0, () => dogHeadSide(c, { tq, seed: 30 + i + (side > 0 ? 9 : 0), dizzy: sp, look: dg ? [0.5, 1] : [0.6, 0.2], mouth: sp ? 'open' : dg ? 'flat' : 'smile', brow: dg ? 1 : 0 }, false, G.white));
      if (dg) { for (let k = 0; k < 3; k++) puff(c, x - 60 + k * 70, y + 90, 26, ((t - dugAt) * 2.2 + k * 0.33) % 1); } });
    c.restore();
  };
  const divider = (c) => { poly(c, boxP(528, 0, 24, H0), G.ink, 0); };
  scene('smooth', PS(14) - 0.08, (c, t, tq) => {
    cam(c, t, CUT.smooth, nxt('smooth'), { z0: 1.0, z1: 1.04, cy: 1100 }, () => { half(c, t, tq, -1, false, true, 0); half(c, t, tq, 1, true, false, 0); divider(c); });
    plate(c, 'SMOOTH, FLAT RUG', 270, 480, 44, pop(t, w(14, 'smooth') - 0.08, 0.15), { maxW: 440 }); caps(c, 'HALF', 270, 340, 110, 1);
  });
  scene('onefive', PS(15) - 0.08, (c, t, tq) => {
    const tsp = w(15, 'spun');
    cam(c, t, CUT.onefive, nxt('onefive'), { z0: 1.04, z1: 1.08, cy: 1100, punch: [tsp] }, () => { half(c, t, tq, -1, false, true, t > tsp - 0.1 ? 1 : 0); half(c, t, tq, 1, true, false, 0); divider(c); });
    caps(c, '1 IN 5', 270, 340, 120, pop(t, w(15, 'one') - 0.08)); bar(c, 270, 860, 170, 260, 0.19 * eo(seg(t, tsp - 0.1, tsp + 0.3)), 'SPUN', '19%');
  });
  scene('lumpy', PS(16) - 0.08, (c, t, tq) => {
    cam(c, t, CUT.lumpy, nxt('lumpy'), { z0: 1.0, z1: 1.04, cy: 1100 }, () => { half(c, t, tq, -1, false, true, 1); half(c, t, tq, 1, true, t > w(16, 'other') - 0.1, 0); divider(c); });
    bar(c, 270, 860, 170, 260, 0.19, 'SPUN', '19%'); caps(c, 'OTHER HALF', 810, 340, 80, pop(t, w(16, 'other') - 0.08), { maxW: 470 }); plate(c, 'LUMPY, SHAGGY RUG', 810, 480, 44, pop(t, w(16, 'lumpy') - 0.08, 0.15), { maxW: 440 });
  });
  scene('half', PS(17) - 0.08, (c, t, tq) => {
    const tsp = w(17, 'spun'), td = w(17, 'dug');
    cam(c, t, CUT.half, nxt('half'), { z0: 1.0, z1: 1.06, cy: 1100, punch: [tsp, td] }, () => { half(c, t, tq, -1, false, true, 1); half(c, t, tq, 1, true, true, t > w(17, 'more') - 0.1 ? 3 : 0, td - 0.05); divider(c); });
    bar(c, 270, 860, 170, 260, 0.19, 'SPUN', '19%'); bar(c, 810, 860, 170, 260, 0.55 * eo(seg(t, w(17, 'more') - 0.1, tsp + 0.1)), 'SPUN', '55%');
    title(c, 'More than half!', 540, 330, 120, pop(t, w(17, 'more') - 0.08), { maxW: 960 });
    if (t > td - 0.05) plate(c, 'SOME DUG FIRST', 810, 990, 44, pop(t, td - 0.05, 0.15), { maxW: 440 });
    if (t > tsp + 0.2) stamp(c, 'NEARLY 3x', 540, 470, 84, t, tsp + 0.2, -0.06);
  });
  // 18 not weird
  scene('weird', PS(18) - 0.08, (c, t, tq) => {
    const tw = w(18, 'weird');
    cam(c, t, CUT.weird, nxt('weird'), { z0: 1.0, z1: 1.08, cy: 1250 }, () => {
      bg(c, 'room'); pillow(c, 540, 1480, 1.25, tq); spinDog(c, 540, 1460, 150, 50, 0.5 + (t - CUT.weird) * 3.4, 1.3, { tq, seed: 14, look: [0.6, 0], mouth: 'tongue', wag: true }); spinLines(c, 540, 1180, 420, 120, tq);
    });
    caps(c, 'WEIRD?', 540, 330, 120, pop(t, w(18, 'circle') - 0.08));
    if (t > tw) stamp(c, 'NOPE', 540, 560, 120, t, tw, 0.1);
  });
  // 19 it's making the bed
  scene('makebed', PS(19) - 0.1, (c, t, tq) => {
    const tb = w(19, 'bed');
    cam(c, t, CUT.makebed, nxt('makebed'), { z0: 1.1, z1: 1.0, cy: 1150, punch: [tb] }, () => {
      bg(c, 'room'); pillow(c, 540, 1500, 1.4, tq);
      if (t < tb) dogFront(c, { x: 540, y: 1470, s: 1.2, tq, seed: 15, look: [0, 0.8], cap: true, mouth: 'smile', armsFront: true, armL: [-20, 130 + Math.sin(t * 14) * 30], armR: [20, 130 - Math.sin(t * 14) * 30], hold: (cc, rx, ry, lx, ly) => { blob(cc, [[lx - 40, ly], [rx + 40, ry], [rx + 90, ry + 210], [(lx + rx) / 2, ly + 250 + Math.sin(t * 14) * 20], [lx - 90, ly + 210]], G.g2, LW); for (let i = 0; i < 4; i++) line(cc, [[lx - 20 + i * 60, ly + 30], [lx - 40 + i * 70, ly + 200]], 4, G.g4); } });
      else dogCurl(c, { x: 540, y: 1480, s: 1.15, tq, zzz: true, cap: true, seed: 15 });
      blob(c, [[150, 1450], [930, 1450], [960, 1530], [540, 1560], [120, 1530]], G.g3, LW); for (let i = 0; i < 5; i++) line(c, [[200 + i * 170, 1460], [190 + i * 170, 1540]], 4, G.g5);
    });
    title(c, 'Making the Bed', 540, 320, 130, pop(t, w(19, 'making') - 0.08), { maxW: 940 });
  });
  // 20 how many spins does your dog do?
  scene('ask', PS(20) - 0.08, (c, t, tq) => {
    const ty = w(20, 'your'), tf = w(20, 'flops');
    cam(c, t, CUT.ask, nxt('ask'), { z0: 1.0, z1: 1.1, cy: 950 }, () => {
      bg(c, 'room'); pillow(c, 540, 1560, 1.3, tq);
      const n = Math.min(4, Math.floor((Math.min(t, ty - 0.1) - CUT.ask) * 5 / TAU + 0.2) + 1);
      if (t < ty - 0.1) { spinDog(c, 540, 1470, 140, 50, (t - CUT.ask) * 5, 1.2, { tq, seed: 16, look: [0.6, 0], mouth: 'tongue', wag: true }); spinLines(c, 540, 1200, 420, 120, tq); }
      else dogFront(c, { x: 540, y: 1520, s: 1.22, tq, seed: 16, look: [0, 0], mouth: 'open', wag: true, armL: [-30, 150], armR: [90, -140], armsFront: true });
      title(c, n < 1 ? '?' : 'x' + n, 820, 760, 140, 1, { still: true });
    });
    caps(c, 'HOW MANY SPINS?', 540, 300, 96, 1);
    const k = t > w(20, 'many') - 0.1 ? pop(t, w(20, 'many') - 0.1) : 0; plate(c, '1-2 SPINS', 290, 470, 64, k, { maxW: 400 }); plate(c, '3 OR MORE', 790, 470, 64, k, { maxW: 400 });
  });
  scene('loop', DURATION - 0.5, (c, t, tq) => hookShot(c, t - DURATION + 0.5, (Math.floor((t - DURATION + 0.5) * 12 + 1e-6)) / 12, 0.5, 2.1));
