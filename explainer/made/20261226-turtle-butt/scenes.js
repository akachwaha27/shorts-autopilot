(function () {
  const { T, K, P, W, HH, DURATION, C01, L, E, O, pop, bump, w, R, cam, look, proj, wpos, blink, turtle, river, bubbles, inflow, weed, pebble, PINK, PINKD, RED } = window.__TURTLE__;
  const sin = Math.sin, cos = Math.cos, PI = Math.PI;
  const S = {}, ext = {};
  // swimming pose holder: turtle side-on, diving down-left, tail up-right
  function diver(tu, roll = 0.5, yaw = -PI / 2 + 0.75, tilt = 0.45) { const hold = K.grp(), mid = K.grp(); mid.add(tu.g); hold.add(mid); tu.g.rotation.y = yaw; mid.rotation.x = tilt; hold.rotation.z = roll; return hold; }
  // 1. hook + loop end: turtle swimming down-left over the riverbed, tail up-right
  { const s = river({}), tu = turtle({ seed: 3 }); const hold = diver(tu); s.add(hold); const inf = inflow(40, { R: 0.5, len: 1.2 }); s.add(inf); const bb = bubbles(8, { r: 0.05 }); s.add(bb);
    const u = (t, a) => { s.userData.upd(t); hold.position.set(0.3, 1.85 + 0.08 * sin(t * 1.3), 0); hold.rotation.z = 0.42 + 0.04 * sin(t * 0.9); tu.set({ t, swim: t * 0.8, hy: -0.15, hx: -0.1, lx: 0.6, ly: 0.3, neckOut: 0.4 });
      const v = wpos(tu.vent); inf.position.copy(v); inf.lookAt(v.x + 1, v.y + 0.7, v.z + 0.4); inf.userData.upd(t, 1); const n = wpos(tu.hd); bb.userData.upd(t, [n.x, n.y + 0.2, n.z], [n.x + 0.3, n.y + 4, n.z]);
      look([0.3 + 0.15 * sin(t * 0.5), 2.4, 6.4 - 0.12 * t], [0.2, 1.8, 0], 40, 0.02 * sin(t * 0.7)); };
    S.hook = { s, u: (t) => u(t, 0), vent: () => { const v = wpos(tu.vent); return [v.x, v.y, v.z]; } }; }

  const CUT = { hook: 0, swim: w(0, 'this') - 0.08, rear: w(0, 'butt') - 0.1, hours: w(1, 'thats') - 0.1, hours2: w(1, 'hours') - 0.08,
    fitz: w(2, 'the') - 0.08, map: w(2, 'australia') - 0.1, seventy: w(3, 'gets') - 0.1, rear2: w(3, 'rear') - 0.08, door: w(4, 'turtles') - 0.1, cloaca: w(4, 'cloaca') - 0.06,
    exit: w(5, 'pee') - 0.08, exit2: w(5, 'one') - 0.06, sacs: w(6, 'but') - 0.08, fingers: w(7, 'lined') - 0.08, blood: w(7, 'blood') - 0.06, pump: w(8, 'it') - 0.08,
    oxy: w(9, 'and') - 0.08, gills: w(10, 'gills') - 0.08, bum: w(10, 'bum') - 0.06, ice: w(11, 'turtles') - 0.1, ice2: w(11, 'ice') - 0.06, lab: w(12, 'then') - 0.1, mammals: w(12, 'mammals') - 0.06,
    prize: w(13, 'in') - 0.1, pigs: w(14, 'for') - 0.08, mice: w(14, 'mice') - 0.06, rears: w(14, 'oxygen') - 0.06, y2025: w(15, 'and') - 0.08, men: w(16, 'twentyseven') - 0.08, hour: w(16, 'up') - 0.06,
    safe: w(17, 'just') - 0.06, you: w(18, 'so') - 0.08, end: w(19, 'would') - 0.08 };
  const ORDER = Object.entries(CUT).sort((a, b) => a[1] - b[1]);
  { const hu = S.hook.u; S.end = { s: S.hook.s, u: (t) => hu(t - DURATION) }; }

  // ---------- above-water bank (person shots) ----------
  function bank(o = {}) { const s = K.scene(o.sky || '#bfe0e8', { sky: '#fff6e0', gnd: '#7f9a5a', hemi: 2.0, dir: 2.0, lp: [4, 9, 6], ext: 8 });
    const pg = new T.PlaneGeometry(60, 60, 24, 24), pp = pg.attributes.position, r = H.rng(7); for (let i = 0; i < pp.count; i++) pp.setZ(i, (r() - 0.5) * 0.15 + (pp.getY(i) > 6 ? (pp.getY(i) - 6) * 0.2 : 0)); const g = K.mesh(pg, '#8fae5f', { j: 0.1, cast: false, fn: () => ['#8fae5f', '#7fa055', '#9bb86a'][(r() * 3) | 0] }); g.rotation.x = -PI / 2; s.add(g);
    const wt = K.mesh(new T.PlaneGeometry(40, 8, 12, 4), '#4f8f86', { j: 0.06, cast: false }); wt.rotation.x = -PI / 2; wt.position.set(0, 0.05, 4.5); s.add(wt);
    for (let i = 0; i < 6; i++) { const tr = K.grp([-9 + i * 3.6, 0, -9 - (i % 2) * 3]); tr.add(K.cyl(0.18, 0.25, 3, 6, '#e8dfcf', [0, 1.5, 0])); for (let j = 0; j < 4; j++) tr.add(K.ico(1.1, 1, ['#6f9a7a', '#86ad8c', '#5f8a6c'][j % 3], { p: [(j - 1.5) * 0.6, 3.4 + (j % 2) * 0.5, 0], s: [1, 0.7, 1], seed: i * 4 + j })); s.add(tr); }
    return s; }

  // 2. "you breathe through your nose": a person's face, air puffs into the nose
  { const s = bank(), h = K.person({ robe: '#d9824a', robeD: '#b8683a' }); s.add(h.g); const puffs = []; for (let i = 0; i < 10; i++) { const m = K.ico(0.06, 1, '#ffffff', { cast: false, mat: new T.MeshLambertMaterial({ color: '#ffffff', transparent: true, opacity: 0.8, flatShading: true }) }); s.add(m); puffs.push(m); }
    S.noseUnused = { s, u(t) { const a = CUT.nose, k = t - a; h.g.position.set(0, 0, 0); h.g.rotation.y = 0.35; h.set({ hx: -0.15 - 0.1 * O(t, a, a + 0.5), lid: 0.35, mouth: 0 }); const n = wpos(h.hg); n.x += 0.18; n.z += 0.45; n.y -= 0.05;
      puffs.forEach((m, i) => { const u = (i / 10 + k * 1.4) % 1; m.position.set(n.x + 0.9 * (1 - u) + 0.1 * sin(i), n.y - 0.25 * (1 - u), n.z + 0.5 * (1 - u)); m.scale.setScalar(1 - u * 0.8); });
      look([1.2, 4.25, 2.2 - k * 0.3], [0.1, 4.2, 0.2], 40, 0.02); } }; }

  // 3. swim: side-on turtle gliding left, legs paddling, a long pan
  { const s = river({ seed: 6, pebbles: [[-1.6, 0.8, 0.25], [0.8, -2.8, 0.45], [-2.3, -3.6, 0.6], [3.5, -3.6, 0.7]] }), tu = turtle({ seed: 5 }); const hold = diver(tu, 0.12, -PI / 2 + 0.55, 0.3); s.add(hold);
    S.swim = { s, u(t) { s.userData.upd(t); const a = CUT.swim, k = t - a; hold.position.set(0.6 - k * 0.5, 1.6 + 0.05 * sin(t * 2), 0); tu.set({ t, swim: t * 1.1, lx: 0.7, neckOut: 0.5, hy: -0.1 }); look([0.1 - k * 0.42, 2.0, 5.4], [-0.25 - k * 0.45, 1.45, 0], 40, 0.03 * sin(t)); } }; }

  // 4. rear: close behind the turtle, water swirling into the vent under the tail
  { const s = river({ seed: 8, weeds: [[-2.6, -1.5, 1.6], [2.8, -2.4, 2.1], [-3.8, -5, 2.6]] }), tu = turtle({ seed: 7 }); tu.g.scale.setScalar(1.3); s.add(tu.g); const inf = inflow(46, { R: 0.45, len: 1.2, r: 0.028 }); s.add(inf);
    const u = (t, a, alt) => { s.userData.upd(t); tu.g.position.set(0, 0.42, 0); tu.g.rotation.y = alt ? PI - 0.75 : PI - 0.45; tu.set({ t, tailX: -0.55, tailY: 0.12 * sin(t * 3), pump: t * 0.9, ventBig: 0.4 });
      const v = wpos(tu.vent); inf.position.copy(v); const tw = new T.Vector3(); tu.tail.getWorldDirection(tw); inf.lookAt(v.x + tw.x - 0.2, v.y - 0.5, v.z + tw.z + 0.3); inf.userData.upd(t, 1);
      const k = t - a; if (alt) look([v.x - 0.9 + 0.1 * k, v.y + 0.05, v.z + 2.4 - 0.25 * k], [v.x, v.y + 0.15, v.z], 40, -0.04); else look([v.x + 0.5, v.y - 0.15, v.z + 2.6 - 0.35 * k], [v.x, v.y + 0.2, v.z], 40, 0.03); };
    S.rear = { s, u: (t) => u(t, CUT.rear, 0), u2: (t) => u(t, CUT.bum, 1), vent: () => wpos(tu.vent) }; S.rear2 = { s, u: (t) => u(t, CUT.rear2, 1), vent: () => wpos(tu.vent) }; S.door = { s, u: (t) => u(t, CUT.door, 1), vent: () => wpos(tu.vent) }; S.cloaca = { s, u: (t) => u(t + 3, CUT.cloaca, 0), vent: () => wpos(tu.vent) };
    ext.cloaca = (ctx, t) => { const v = proj(...S.cloaca.vent().toArray()); const k = pop(t, w(4, 'cloaca') - 0.05, 0.25); tag(ctx, 'CLOACA', 540, 380, '#ffd92e', k, [[v[0], v[1]]]); };
    ext.door = (ctx, t) => { const v = proj(...S.door.vent().toArray()); const k = pop(t, w(4, 'door') - 0.1, 0.25); tag(ctx, '1 BACK DOOR', 540, 380, '#ffffff', k, [[v[0], v[1]]]); };
    ext.rear = (ctx, t) => { const v = proj(...S.rear.vent().toArray()); arrow(ctx, 300, 500, v[0] - 30, v[1] - 40, O(t, CUT.rear, CUT.rear + 0.25)); };
    ext.rear2 = (ctx, t) => { const v = proj(...S.rear2.vent().toArray()); big(ctx, 'IN HERE', 540, 400, 130, '#ffd92e', pop(t, CUT.rear2, 0.25)); arrow(ctx, 540, 500, v[0], v[1] - 40, O(t, CUT.rear2 + 0.05, CUT.rear2 + 0.3)); }; }

  // 5. hours: turtle resting on the bed, the surface far above, a clock spinning
  { const s = river({ seed: 10, bg: '#36756f' }), tu = turtle({ seed: 9 }); tu.g.scale.setScalar(1.2); s.add(tu.g); const surf = K.mesh(new T.PlaneGeometry(40, 40, 10, 10), '#9fd0c4', { j: 0.08, cast: false, mat: new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, transparent: true, opacity: 0.6 }) }); surf.rotation.x = PI / 2; surf.position.y = 6.5; s.add(surf);
    S.hours = { s, u(t) { s.userData.upd(t); const a = CUT.hours, k = t - a; tu.g.position.set(0, 0.36, 0); tu.g.rotation.y = 0.5; tu.set({ t, lid: Math.max(0.55, blink(t)), neckOut: -0.2, hx: 0.15, bob: 0.3 }); look([1.6, 1.9 + 0.6 * k, 4.6 + 0.4 * k], [0, 0.8 + 0.7 * k, 0], 42, 0.02); } };
    S.hours2 = { s, u(t) { s.userData.upd(t); const a = CUT.hours2, k = t - a; tu.g.position.set(0, 0.36, 0); tu.g.rotation.y = 0.5; tu.set({ t, lid: 0.85, neckOut: -0.2, hx: 0.15, bob: 0.3 }); look([1.0 - 0.1 * k, 1.1, 2.9 - 0.2 * k], [0.25, 0.65, 0.4], 40, 0.03); } };
    const clk = (ctx, t, a0, sp) => { const sc = pop(t, a0, 0.25); if (sc <= 0) return; ctx.save(); ctx.translate(540, 390); ctx.scale(sc, sc); ctx.fillStyle = '#fffaf0'; ctx.strokeStyle = '#1d211c'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, 0, 150, 0, PI * 2); ctx.fill(); ctx.stroke(); for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate(i * PI / 6); ctx.fillStyle = '#1d211c'; ctx.fillRect(-5, -135, 10, 24); ctx.restore(); }
      const hr = (t - a0) * sp; ctx.lineCap = 'round'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(sin(hr) * 70, -cos(hr) * 70); ctx.stroke(); ctx.lineWidth = 10; ctx.strokeStyle = '#d9534a'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(sin(hr * 12) * 115, -cos(hr * 12) * 115); ctx.stroke(); ctx.restore(); };
    ext.hours = (ctx, t) => clk(ctx, t, CUT.hours + 0.3, 1.6);
    ext.hours2 = (ctx, t) => { clk(ctx, t, CUT.hours2 - 1, 3.2); big(ctx, 'HOURS', 540, 620, 150, '#ffd92e', pop(t, w(1, 'hours') - 0.05, 0.25)); }; }

  // 6. Fitzroy: the turtle swims past a snag, name tag, white eyes
  { const s = river({ seed: 12, bg: '#3f8279', weeds: [[-2.2, -1.5, 2.4], [2.6, -2.4, 2.6], [-3.8, -5, 2.6], [3.6, -6.5, 2.4]] }), tu = turtle({ seed: 11 }); const hold = diver(tu, 0.06, -PI / 2 + 1.0, 0.25); s.add(hold);
    S.fitz = { s, u(t) { s.userData.upd(t); const a = CUT.fitz, k = t - a; hold.position.set(0.9 - k * 0.32, 1.35 + 0.05 * sin(t * 2), 0.6); tu.set({ t, swim: t * 0.9, lx: 0.4, ly: 0.2, neckOut: 0.5, hy: 0.2, wide: true }); const n = wpos(tu.hd); look([n.x + 0.5, n.y + 0.35, n.z + 3.6 - 0.25 * k], [n.x - 0.2, n.y - 0.35, n.z], 40, -0.02); } };
    ext.fitz = (ctx, t) => { const k = pop(t, w(2, 'fitzroy') - 0.1, 0.25); tag(ctx, 'FITZROY RIVER', 540, 360, '#ffd92e', k, []); big(ctx, 'TURTLE', 540, 500, 110, '#ffffff', pop(t, w(2, 'turtle') - 0.1, 0.25)); }; }

  // 7. map: Australia, a pin on the Fitzroy in Queensland
  { const s = K.scene('#8cc6d6', { sky: '#fff6e0', gnd: '#6d9fb0', hemi: 2.2, dir: 1.6, lp: [3, 12, 6], ext: 10 }); const sea = K.mesh(new T.PlaneGeometry(60, 60, 20, 20), '#5d9db1', { j: 0.07, cast: false }); sea.rotation.x = -PI / 2; s.add(sea);
    const AU = [[113.5, -22], [114, -26.5], [115, -34], [117.5, -35], [123.5, -33.8], [129, -31.6], [131, -31.5], [134, -32.5], [135.6, -34.8], [137.8, -33], [138, -35.6], [140, -37.5], [143.5, -38.8], [146.5, -39], [150, -37.5], [150.8, -34.5], [153, -31], [153.5, -28], [153, -25], [150.8, -22.5], [149, -20.5], [146, -18], [145.4, -15], [143.5, -12.5], [142.5, -10.7], [141.6, -12.8], [141.5, -15.5], [140.5, -17.5], [139, -17], [136.5, -15.5], [136.8, -12.2], [132.5, -11.5], [131, -12.2], [129.5, -14.9], [127, -14], [125, -15], [122.2, -17.5], [121, -19.5], [117, -20.7]];
    const TAS = [[144.6, -40.7], [148.3, -40.9], [148, -43.2], [146, -43.6], [145.2, -42.2]];
    const mx = (lon) => (lon - 134) * 0.2, mz = (lat) => -(lat + 26) * 0.2;
    const land = (pts, seed) => { const sh = new T.Shape(); pts.forEach(([x, y], i) => (i ? sh.lineTo(mx(x), -mz(y)) : sh.moveTo(mx(x), -mz(y)))); const g = new T.ExtrudeGeometry(sh, { depth: 0.25, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 1 }); g.rotateX(-PI / 2); const r = H.rng(seed); return K.mesh(g, '#d9a35f', { j: 0.08, seed, fn: (x, y, z) => (y > 0.2 ? ['#d9a35f', '#c98f4f', '#e2b371', '#b9a35a'][(Math.abs(Math.floor(x * 2) * 7 + Math.floor(z * 2) * 3)) % 4] : '#a87a45') }); };
    s.add(land(AU, 3), land(TAS, 4));
    const riv = K.loft([[mx(147.6), 0.33, mz(-24.6), 0.05, 0.02], [mx(148.6), 0.33, mz(-23.8), 0.06, 0.02], [mx(149.6), 0.33, mz(-23.5), 0.07, 0.02], [mx(150.6), 0.33, mz(-23.45), 0.08, 0.02]], 5, '#3f8fb0', { ref: new T.Vector3(0, 1, 0) }); s.add(riv);
    const pin = K.grp([mx(149.8), 0.3, mz(-23.5)], K.cyl(0.03, 0.0, 0.9, 6, '#7a2a26', [0, 0.45, 0]), K.ico(0.22, 1, '#d9483f', { p: [0, 0.95, 0] })); s.add(pin);
    const mini = turtle({ seed: 13 }); mini.g.scale.setScalar(0.6); s.add(mini.g);
    S.map = { s, u(t) { const a = CUT.map, k = t - a, d = pop(t, a + 0.1, 0.3); pin.position.y = 0.3 + (1 - d) * 3; pin.scale.setScalar(Math.max(0.01, d)); mini.g.position.set(mx(150.3) + 0.15 * sin(t * 2), 0.45, mz(-23.9)); mini.g.rotation.y = 2.4 + 0.2 * sin(t * 2); mini.set({ t, swim: t });
      const cx = mx(136), cz = mz(-27); look([cx + 0.3, 21 + k * 1.0, cz + 9 + k * 0.4], [cx + 0.4, 0, cz - 0.3], 40); } };
    ext.map = (ctx, t) => { const p = proj(mx(149.8), 1.4, mz(-23.5)); big(ctx, 'AUSTRALIA', 540, 330, 120, '#ffffff', pop(t, CUT.map + 0.05, 0.25)); tag(ctx, 'FITZROY', Math.min(780, p[0] + 120), p[1] - 170, '#ffd92e', pop(t, CUT.map + 0.3, 0.25), [[p[0], p[1]]]); }; }

  // 8. seventy percent: ten bubbles, three to the nose, seven to the tail
  { const s = river({ seed: 14, bg: '#3a7b74' }), tu = turtle({ seed: 15 }); const hold = diver(tu, 0.0, -PI / 2 + 0.5, 0.32); s.add(hold); const bb = []; for (let i = 0; i < 10; i++) { const m = K.ico(0.16, 2, i < 7 ? '#ffe28a' : '#eaf6f2', { j: 0.03, shiny: true, cast: false }); s.add(m); bb.push(m); }
    S.seventy = { s, u(t) { s.userData.upd(t); const a = CUT.seventy, k = t - a; hold.position.set(0, 1.35, 0); tu.set({ t, swim: t * 0.5, lx: 0.6, neckOut: 0.4 }); const tl = wpos(tu.vent), hd = wpos(tu.hd);
      bb.forEach((m, i) => { const st = w(3, 'oxygen') - 0.2 + i * 0.07, u = E(t, st, st + 0.6), home = [-1.6 + (i % 5) * 0.8, 3.45 - Math.floor(i / 5) * 0.75, 0.3], tg = i < 7 ? tl : hd; m.position.set(L(home[0], tg.x, u), L(home[1], tg.y, u) + 0.06 * sin(t * 3 + i), L(home[2], tg.z, u)); m.scale.setScalar(pop(t, a + 0.05 + i * 0.05, 0.2) * (1 - u * 0.75)); });
      look([0.1, 2.35, 7.0 - 0.3 * k], [0.0, 2.15, 0], 40, 0.02 * sin(t)); } };
    ext.seventy = (ctx, t) => { const n = Math.round(70 * E(t, CUT.seventy + 0.1, w(3, 'seventy'))); if (t > CUT.seventy + 0.05) big(ctx, 'UP TO ' + n + '%', 540, 330, 160, n >= 70 ? '#ffd92e' : '#ffffff', 1 + 0.08 * bump(t, w(3, 'percent'), 0.3)); big(ctx, 'OXYGEN', 540, 480, 90, '#ffffff', pop(t, w(3, 'oxygen') - 0.1, 0.2)); }; }

  // 9. exit: pee, poop, eggs pop out under the tail, then one EXIT sign
  { const s = river({ seed: 16, bg: '#41807a' }), tu = turtle({ seed: 17 }); tu.g.scale.setScalar(1.2); s.add(tu.g);
    const drop = K.ico(0.11, 2, '#f1d65a', { s: [1, 1.3, 1], shiny: true, j: 0.03 }), poo = K.ico(0.1, 1, '#6a4a2e', { s: [1, 0.8, 1.5] }), egg = K.ico(0.14, 2, '#f7f1e1', { s: [1, 1.3, 1], j: 0.02 }); s.add(drop, poo, egg); const items = [[drop, 'pee'], [poo, 'poop'], [egg, 'eggs']];
    const u = (t, a, wide) => { s.userData.upd(t); tu.g.position.set(0, 0.36, 0); tu.g.rotation.y = PI - 0.6; tu.set({ t, tailX: -0.6, ventBig: 0.3 }); const v = wpos(tu.vent);
      items.forEach(([m, wd], i) => { const st = w(5, wd) - 0.1, u2 = O(t, st, st + 0.35); m.visible = t > st; m.position.set(v.x + 0.15 + u2 * (0.25 + i * 0.32) - 0.2, L(v.y, 0.15 + (i === 2 ? 0.05 : 0), u2 * u2), v.z + 0.35 + u2 * 0.4); m.rotation.y = t; });
      const k = t - a; if (wide) look([v.x + 2.4, 2.2, v.z + 3.2 - 0.3 * k], [v.x + 0.1, 0.6, v.z + 0.2], 40, 0.02); else look([v.x + 1.6, v.y + 0.9, v.z + 3.0 - 0.2 * k], [v.x + 0.45, v.y - 0.1, v.z + 0.4], 40, -0.02); };
    S.exit = { s, u: (t) => u(t, CUT.exit, 0) }; S.exit2 = { s, u: (t) => u(t, CUT.exit2, 1) };
    ext.exit = (ctx, t) => { [['PEE', 'pee', 250], ['POOP', 'poop', 540], ['EGGS', 'eggs', 830]].forEach(([s2, wd, x]) => big(ctx, s2, x, 380, 100, '#ffffff', pop(t, w(5, wd) - 0.05, 0.2))); };
    ext.exit2 = (ctx, t) => { const k = pop(t, w(5, 'exit') - 0.15, 0.25); if (k <= 0) return; ctx.save(); ctx.translate(540, 400); ctx.rotate(-0.04); ctx.scale(k, k); ctx.fillStyle = '#2f8a4e'; ctx.strokeStyle = '#1d211c'; ctx.lineWidth = 12; ctx.beginPath(); ctx.roundRect(-300, -110, 600, 220, 26); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fffaf0'; ctx.font = font(150); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('1 EXIT', 0, 8); ctx.restore(); }; }

  // 10. sacs + pump: x-ray turtle, two pink sacs by the tail
  { const s = river({ seed: 18, bg: '#2f6a66' }), tu = turtle({ seed: 19, xray: true }); tu.g.scale.setScalar(1.35); s.add(tu.g); const inf = inflow(36, { R: 0.35, len: 1.0, r: 0.03 }); s.add(inf);
    const u = (t, a, pump) => { s.userData.upd(t); tu.g.position.set(0, 0.5, 0); tu.g.rotation.y = -PI / 2 - 0.35; tu.set({ t, pump: pump ? (t - a) * 1.4 : null, tailX: -0.3 }); const sc = pump ? 1 : pop(t, w(6, 'sacs') - 0.15, 0.3); tu.sacs.scale.setScalar(Math.max(0.35, sc)); tu.sacs.children.forEach((m) => { m.material = m.material; });
      const v = wpos(tu.vent); inf.visible = !!pump; if (pump) { const ph = sin((t - a) * 1.4 * PI * 2); inf.position.copy(v); inf.lookAt(v.x + 1, v.y - 0.2, v.z - 0.6); inf.userData.upd(t, ph > 0 ? 1 : -1); }
      const k = t - a, sp = wpos(tu.sacs); look([sp.x + 0.4, sp.y + 1.3, sp.z + 3.4 - 0.25 * k], [sp.x + 0.25, sp.y + 0.15, sp.z], 40, 0.02); };
    S.sacs = { s, u: (t) => u(t, CUT.sacs, 0), sp: () => wpos(tu.sacs) }; S.pump = { s, u: (t) => u(t, CUT.pump, 1) };
    ext.sacs = (ctx, t) => { const p = proj(...S.sacs.sp().toArray()); tag(ctx, '2 SACS', 540, 380, '#ffb3ad', pop(t, w(6, 'two') - 0.1, 0.25), [[p[0] - 40, p[1]], [p[0] + 40, p[1]]]); };
    ext.pump = (ctx, t) => { const ph = sin((t - CUT.pump) * 1.4 * PI * 2); big(ctx, ph > 0 ? 'WATER IN' : 'WATER OUT', 540, 380, 120, ph > 0 ? '#9fe0d6' : '#ffffff', 1); }; }

  // 11. fingers + blood + oxygen: inside a sac, a forest of papillae
  { const s = K.scene('#6e3440', { fog: ['#6e3440', 3, 14], sky: '#ffd8d0', gnd: '#5a2430', hemi: 2.2, dir: 1.4, lp: [2, 8, 5], ext: 7 });
    const fl = K.mesh(new T.PlaneGeometry(30, 30, 20, 20), '#c9707a', { j: 0.1, cast: false }); fl.rotation.x = -PI / 2; s.add(fl);
    const fingers = [], r = H.rng(5); for (let i = 0; i < 46; i++) { const x = ((i % 7) - 3) * 0.62 + r.range(-0.15, 0.15), z = -Math.floor(i / 7) * 0.62 + 1.2 + r.range(-0.15, 0.15), h = r.range(0.9, 1.4); const g = K.grp([x, 0, z]);
      g.add(K.loft([[0, 0, 0, 0.17, 0.17], [0, h * 0.5, 0, 0.13, 0.13], [0, h * 0.9, 0, 0.11, 0.11], [0, h, 0, 0.05, 0.05]], 7, i % 3 ? '#e79a9c' : '#eaa8a6', { seed: i + 1 }));
      const vs = K.loft([[0.12, 0.02, 0.06, 0.025, 0.025], [0.1, h * 0.5, 0.08, 0.022, 0.022], [0.06, h * 0.85, 0.06, 0.02, 0.02], [0, h * 0.98, 0.02, 0.015, 0.015]], 4, RED, { seed: i + 2, cast: false }); const vs2 = vs.clone(); vs2.scale.x = -1; g.add(vs, vs2); g.userData = { ph: r() * 6, vs: [vs, vs2], h }; s.add(g); fingers.push(g); }
    const ox = []; for (let i = 0; i < 14; i++) { const m = K.ico(0.1, 1, '#f4fbff', { shiny: true, cast: false }); s.add(m); ox.push(m); }
    const cells = new T.InstancedMesh(new T.CylinderGeometry(0.06, 0.06, 0.025, 8), new T.MeshLambertMaterial({ color: '#c8323a', flatShading: true }), 40), m4 = new T.Matrix4(), q = new T.Quaternion().setFromEuler(new T.Euler(PI / 2, 0, 0)), sc1 = new T.Vector3(1, 1, 1); cells.frustumCulled = false; s.add(cells);
    const u = (t, a, mode) => { const vOn = mode === 0 ? pop(t, w(7, 'blood') - 0.1, 0.3) : 1; fingers.forEach((g) => { g.rotation.z = 0.12 * sin(t * 1.6 + g.userData.ph); g.rotation.x = 0.08 * sin(t * 1.2 + g.userData.ph); g.userData.vs.forEach((v) => { v.visible = vOn > 0.05; v.scale.y = Math.max(0.01, vOn); }); });
      ox.forEach((m, i) => { m.visible = mode === 2; const g = fingers[(i * 5 + 3) % fingers.length], gp = wpos(g), u2 = ((t - a) * 0.8 + i / 14) % 1; m.position.set(gp.x + 0.9 * (1 - u2), gp.y + g.userData.h * 0.6 + 0.6 * (1 - u2), gp.z + 0.4 * (1 - u2)); m.scale.setScalar(1 - u2 * 0.8); });
      cells.visible = mode !== 1 || vOn > 0.5; for (let i = 0; i < 40; i++) { const g = fingers[i % fingers.length], gp = wpos(g), uu = ((t * 0.6 + i * 0.37) % 1); m4.compose(new T.Vector3(gp.x + 0.11, gp.y + uu * g.userData.h * 0.95, gp.z + 0.08), q, sc1); cells.setMatrixAt(i, m4); } cells.instanceMatrix.needsUpdate = true;
      const k = t - a; if (mode === 0) look([0.3 + 0.1 * k, 1.6, 3.6 - 0.35 * k], [0, 0.7, 0], 42, 0.02); else if (mode === 1) look([0.25, 1.75, 2.6 - 0.2 * k], [0.05, 0.85, 0.2], 40, -0.03); else look([-0.4 + 0.15 * k, 1.7, 2.9 - 0.2 * k], [0.1, 0.8, 0.2], 40, 0.02); };
    S.fingers = { s, u: (t) => u(t, CUT.fingers, 0) }; S.blood = { s, u: (t) => u(t, CUT.blood, 1) }; S.oxy = { s, u: (t) => u(t, CUT.oxy, 2) };
    ext.fingers = (ctx, t) => big(ctx, 'TINY FINGERS', 540, 360, 110, '#ffffff', pop(t, w(7, 'fingers') - 0.15, 0.25));
    ext.blood = (ctx, t) => big(ctx, 'BLOOD VESSELS', 540, 360, 110, '#ffb3ad', pop(t, CUT.blood + 0.02, 0.25));
    ext.oxy = (ctx, t) => { big(ctx, 'O₂', 540, 360, 190, '#ffffff', pop(t, w(9, 'oxygen') - 0.1, 0.25)); big(ctx, 'INTO THE BLOOD', 540, 520, 90, '#ffd92e', pop(t, w(9, 'blood') - 0.1, 0.25)); }; }

  // 12. gills: a fish stares at the turtle's tail; then the turtle's smug face
  function fish() { const g = K.grp(), body = K.ico(0.5, 2, '#e48a3a', { s: [0.45, 0.62, 1.2], fn: (x, y) => (y < -0.15 ? '#f6ead2' : Math.abs((x * 0 + y * 6) % 1) < 0.2 ? '#c96f2a' : '#e48a3a') }); g.add(body);
    const tail = K.grp([0, 0, -0.6]); const tf = K.mesh(new T.ConeGeometry(0.32, 0.5, 4), '#c96f2a'); tf.rotation.x = -PI / 2; tf.scale.set(0.25, 1, 1); tf.position.z = -0.2; tail.add(tf); g.add(tail);
    const dor = K.mesh(new T.ConeGeometry(0.2, 0.35, 3), '#c96f2a'); dor.position.set(0, 0.36, -0.05); dor.scale.set(0.2, 1, 1); g.add(dor);
    const gl = []; for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) { const f = K.box(0.02, 0.32 - i * 0.04, 0.03, '#b44b4f', [s * 0.21, 0, 0.22 - i * 0.07], { cast: false }); g.add(f); gl.push(f); } const e = K.grp([s * 0.17, 0.12, 0.38], K.ico(0.1, 2, '#ffffff', { j: 0 }), K.ico(0.055, 1, '#111111', { p: [s * 0.05, 0, 0.04], j: 0, shiny: true })); g.add(e); }
    return { g, tail, set(t, wide) { tail.rotation.y = 0.4 * sin(t * 6); gl.forEach((f, i) => { f.rotation.y = 0.25 + 0.2 * sin(t * 5 + i); }); g.scale.setScalar(1); } }; }
  { const s = river({ seed: 20, bg: '#3c7e76' }), tu = turtle({ seed: 21 }); tu.g.scale.setScalar(1.2); s.add(tu.g); const fs = fish(); s.add(fs.g);
    S.gills = { s, u(t) { s.userData.upd(t); const a = CUT.gills, k = t - a; tu.g.position.set(0, 0.36, 0); tu.g.rotation.y = PI - 0.9; tu.set({ t, tailY: 0.2 * sin(t * 2) }); const v = wpos(tu.vent); const ar = O(t, a - 0.2, a + 0.35); fs.g.position.set(v.x + 0.9 + (1 - ar) * 2.5, v.y + 0.3 + 0.05 * sin(t * 3), v.z + 0.5); fs.g.rotation.y = -PI / 2 - 0.25; fs.set(t);
      look([v.x + 1.0, v.y + 0.7, v.z + 3.3 - 0.3 * k], [v.x + 0.5, v.y + 0.25, v.z + 0.2], 40, 0.02); }, f: () => wpos(fs.g) };
    ext.gills = (ctx, t) => { const p = proj(...S.gills.f().toArray()); big(ctx, '!?', p[0] + 30, p[1] - 220, 150, '#ffffff', pop(t, w(10, 'in') - 0.1, 0.2), 0.08); big(ctx, 'GILLS?', 540, 380, 130, '#ffd92e', pop(t, CUT.gills + 0.03, 0.2)); }; }
  S.bum = { s: S.rear.s, u: (t) => S.rear.u2(t) };
  ext.bum = (ctx, t) => { const v = proj(...S.rear.vent().toArray()); big(ctx, 'IN ITS BUM', 540, 380, 120, '#ffd92e', pop(t, w(10, 'bum') - 0.1, 0.2)); arrow(ctx, 540, 480, v[0], v[1] - 40, O(t, CUT.bum, CUT.bum + 0.2)); };
  // 13. ice: a different turtle resting in the mud under a frozen pond
  { const s = river({ seed: 24, bg: '#8299a8', fogC: '#8299a8', f0: 5, f1: 18, sky: '#eef5fa', gnd: '#6a5e52', hemi: 2.5, dir: 1.3, sun: '#dbe8f4', floor: ['#5f5446', '#544a3e', '#6a5e4e', '#4d443a'], weeds: [[-2.6, -1.5, 1.2], [2.8, -2.4, 1.4], [-3.8, -5, 1.6]] }), tu = turtle({ seed: 25, shell: '#2f3a2e', scute: '#384535', scute2: '#33402f', seam: '#8a7a3c', rim: '#3b4636', stripe: '#b8463a', skin: '#3c463a', skinD: '#2c342b', throat: '#d8c062', headStripe: '#d8c062' }); tu.g.scale.setScalar(1.15); s.add(tu.g);
    s.children.forEach((m) => { if (m.isMesh && m.geometry.type === 'PlaneGeometry') {} }); const ice = K.mesh(new T.BoxGeometry(40, 0.5, 40, 16, 1, 16), '#cfe1e8', { j: 0.08, cast: false, mat: new T.MeshBasicMaterial({ vertexColors: true }) }); ice.position.y = 2.6; s.add(ice); const ice2 = ice.clone(); ice2.position.y = 2.38; ice2.scale.set(1, 0.2, 1); s.add(ice2);
    const u = (t, a, close) => { s.userData.upd(t); tu.g.position.set(0, 0.3, 0); tu.g.rotation.y = 0.55; tu.set({ t: t * 0.4, lid: 0.7, neckOut: -0.3, bob: 0.2, pump: t * 0.4 }); const k = t - a; if (close) look([1.3, 0.95, 2.6 - 0.15 * k], [0.15, 0.5, 0.2], 40, 0.02); else look([0.7, 0.7 + 0.1 * k, 3.4 - 0.2 * k], [0.05, 0.6, 0], 48, 0.02); };
    S.ice = { s, u: (t) => u(t, CUT.ice, 0) }; S.ice2 = { s, u: (t) => u(t, CUT.ice2, 1) };
    ext.ice = (ctx, t) => big(ctx, 'FROZEN POND', 540, 380, 110, '#ffffff', pop(t, w(11, 'winter') - 0.15, 0.25));
    ext.ice2 = (ctx, t) => big(ctx, 'FOR MONTHS', 540, 380, 110, '#d8ecf4', pop(t, CUT.ice2 + 0.05, 0.25)); }

  // 14. lab: a scientist, a pig and a mouse on a table
  function pig() { const g = K.grp(), pk = '#eba9a3', pd = '#d48b87'; g.add(K.ico(0.55, 2, pk, { s: [0.85, 0.78, 1.25], p: [0, 0.65, 0], seed: 3 })); const hd = K.grp([0, 0.82, 0.62]); hd.add(K.ico(0.36, 2, pk, { seed: 4 })); hd.add(K.cyl(0.15, 0.17, 0.16, 8, pd, [0, -0.04, 0.36], { fn: () => null })); hd.children[1].rotation.x = PI / 2; for (const s of [-1, 1]) { hd.add(K.ico(0.03, 0, '#6b3a3a', { p: [s * 0.06, -0.04, 0.45], j: 0 })); const ear = K.mesh(new T.ConeGeometry(0.12, 0.22, 4), pd); ear.position.set(s * 0.22, 0.3, 0.02); ear.rotation.set(0.5, 0, -s * 0.4); hd.add(ear); hd.add(K.grp([s * 0.15, 0.1, 0.3], K.ico(0.06, 1, '#ffffff', { j: 0 }), K.ico(0.035, 1, '#111111', { p: [0, 0, 0.035], j: 0, shiny: true }))); } g.add(hd);
    for (const [x, z] of [[-0.25, 0.35], [0.25, 0.35], [-0.25, -0.4], [0.25, -0.4]]) g.add(K.cyl(0.09, 0.08, 0.32, 6, pd, [x, 0.16, z])); const tl = new T.Mesh(new T.TorusGeometry(0.08, 0.025, 4, 10, PI * 1.6), K.basic(pd)); tl.position.set(0, 0.8, -0.7); tl.rotation.y = PI / 2; g.add(tl); return { g, hd, tl }; }
  function mouse() { const g = K.grp(), c = '#a9a7a2'; g.add(K.ico(0.22, 2, c, { s: [0.8, 0.7, 1.2], p: [0, 0.18, 0], seed: 5 })); const hd = K.grp([0, 0.24, 0.24]); hd.add(K.ico(0.13, 1, c, { s: [0.9, 0.85, 1.3] })); for (const s of [-1, 1]) { const e = K.cyl(0.09, 0.09, 0.02, 9, '#e7b3b0', [s * 0.1, 0.13, -0.02]); e.rotation.x = PI / 2; hd.add(e); hd.add(K.ico(0.025, 1, '#111111', { p: [s * 0.06, 0.04, 0.12], j: 0, shiny: true })); } hd.add(K.ico(0.025, 0, '#e48a8a', { p: [0, 0, 0.18] })); g.add(hd);
    g.add(K.loft([[0, 0.12, -0.25, 0.025, 0.025], [0.1, 0.06, -0.45, 0.02, 0.02], [0.05, 0.03, -0.7, 0.012, 0.012]], 4, '#e3a5a2', {})); return { g, hd }; }
  function labRoom(o = {}) { const s = K.scene('#e7dfcf', { sky: '#fff8ea', gnd: '#b9ab94', hemi: 2.1, dir: 1.6, lp: [3, 9, 7], ext: 8 }); s.add(K.box(30, 0.2, 30, '#b9c4ad', [0, -0.1, 0]), K.box(30, 12, 0.3, o.wall || '#d9d2bd', [0, 6, -4]));
    for (let i = 0; i < 5; i++) s.add(K.box(1.6, 1.2, 0.1, ['#f4efe2', '#e9e2cf'][i % 2], [-4 + i * 2, 4.2, -3.8])); s.add(K.box(4.4, 0.2, 2.2, '#8d6e53', [0, 1.6, 0]), K.box(0.15, 1.6, 0.15, '#6d533f', [-2, 0.8, 0.9]), K.box(0.15, 1.6, 0.15, '#6d533f', [2, 0.8, 0.9]), K.box(0.15, 1.6, 0.15, '#6d533f', [-2, 0.8, -0.9]), K.box(0.15, 1.6, 0.15, '#6d533f', [2, 0.8, -0.9])); return s; }
  { const s = labRoom(), h = K.person({ robe: '#f6f3ec', robeD: '#d3cec2' }), pg = pig(), ms = mouse(); h.g.scale.setScalar(0.85); s.add(h.g, pg.g, ms.g);
    const u = (t, a, close) => { h.g.position.set(-1.6, 0, -1.4); h.g.rotation.y = 0.6; h.set({ hx: 0.15, hy: 0.25 + 0.1 * sin(t * 2), lid: blink(t), mouth: 0.2 + 0.2 * bump(t, w(12, 'asked') - 0.1, 0.5), arms: [[0, -0.1, -0.3, 0], [0.4, 0.4, -1.2 + 0.2 * sin(t * 3), 0]] });
      pg.g.position.set(0.6, 1.7, 0.1); pg.g.rotation.y = -0.6; pg.hd.rotation.set(0.05 * sin(t * 3), 0.2 * sin(t * 1.5), 0.1 * sin(t * 2)); pg.tl.rotation.z = t * 3;
      ms.g.position.set(1.65, 1.7, 0.6); ms.g.rotation.y = -1.0; ms.hd.rotation.set(0.15 * sin(t * 9), 0.3 * sin(t * 2), 0); const k = t - a;
      if (close) look([1.7, 2.7, 2.6 - 0.2 * k], [0.7, 2.25, 0.2], 40, 0.03); else look([0.3, 3.3, 6.6 - 0.3 * k], [0, 2.3, 0], 42); };
    S.lab = { s, u: (t) => u(t, CUT.lab, 0) }; S.mammals = { s, u: (t) => u(t, CUT.mammals, 1) };
    ext.lab = (ctx, t) => big(ctx, 'COULD WE?', 540, 360, 130, '#ffffff', pop(t, w(12, 'could') - 0.1, 0.25));
    ext.mammals = (ctx, t) => { big(ctx, '?', 420, 560, 220, '#ffd92e', pop(t, CUT.mammals + 0.02, 0.25), -0.15); big(ctx, '?', 780, 700, 160, '#ffffff', pop(t, CUT.mammals + 0.15, 0.25), 0.15); big(ctx, 'MAMMALS', 540, 360, 120, '#ffffff', pop(t, CUT.mammals, 0.2)); }; }

  // 15. prize: the scientist lifts a trophy, confetti
  { const s = labRoom({ wall: '#cdd8c4' }), h = K.person({ robe: '#f6f3ec', robeD: '#d3cec2' }); h.g.scale.setScalar(0.92); s.add(h.g);
    const tro = K.grp(null, K.cyl(0.3, 0.18, 0.18, 8, '#7a4a2c', [0, 0.09, 0]), K.cyl(0.07, 0.07, 0.4, 6, '#e3b657', [0, 0.38, 0]), K.cyl(0.42, 0.18, 0.55, 9, '#e9be4e', [0, 0.82, 0])); tro.scale.setScalar(1.3); s.add(tro);
    const conf = new T.InstancedMesh(new T.BoxGeometry(0.09, 0.05, 0.01), new T.MeshBasicMaterial(), 90), cm = new T.Matrix4(), r = H.rng(5), CD = []; const cols = ['#ffd92e', '#e2603a', '#8fb3a0', '#f4f1ea', '#7fb0d0'];
    for (let i = 0; i < 90; i++) { CD.push([r.range(-3, 3), r(), r.range(-1, 2), r() * 6]); conf.setColorAt(i, new T.Color(cols[i % 5])); } conf.frustumCulled = false; s.add(conf);
    S.prize = { s, u(t) { const a = CUT.prize, k = t - a, up = O(t, w(13, 'won') - 0.3, w(13, 'won') + 0.2); h.g.position.set(-0.3, 0, 1.0); h.g.rotation.y = 0.15; h.set({ hx: -0.1 - 0.15 * up, mouth: 0.15 + 0.5 * up, lid: blink(t, 2), arms: [[0.05 * sin(t * 3), -0.1, -0.2, 0], [0, L(0.25, 2.75, up), 0, L(-0.2, 0.3, up)]] });
      const hand = new T.Vector3(); h.arms[1].userData.low.children[3].getWorldPosition(hand); tro.position.set(hand.x, hand.y + 0.05, hand.z + 0.05); tro.rotation.z = 0.08 * sin(t * 5);
      CD.forEach((d, i) => { const u2 = (d[1] + (t - a) * 0.35) % 1; cm.makeRotationFromEuler(new T.Euler(t * 3 + d[3], t * 2 + i, 0)); cm.setPosition(d[0] + 0.2 * sin(t * 2 + i), t > w(13, 'prize') - 0.3 ? 6 - u2 * 6.5 : -9, d[2] + 1); conf.setMatrixAt(i, cm); }); conf.instanceMatrix.needsUpdate = true;
      look([0.6 + 0.3 * sin(k * 0.7), 3.3, 10.0 - k * 0.35], [0, 3.5, 1.0], 40); } };
    ext.prize = (ctx, t) => { big(ctx, '2024', 540, 300, 140, '#ffd92e', pop(t, w(13, '2024') - 0.1, 0.25)); big(ctx, 'IG NOBEL PRIZE', 540, 450, 100, '#ffffff', pop(t, w(13, 'ig') - 0.1, 0.25)); }; }

  // 16. pigs + mice: oxygen tank, tube to the tail end, bubbles travel
  { const s = labRoom({ wall: '#d6cdb6' }), pg = pig(), ms = mouse(); s.add(pg.g, ms.g); ms.g.scale.setScalar(1.25);
    const tank = K.grp([-1.4, 1.7, -0.3], K.cyl(0.04, 0.04, 2.2, 6, '#9aa3a6', [0, 1.1, 0]), K.box(0.7, 0.05, 0.05, '#9aa3a6', [0, 2.2, 0]), K.box(0.5, 0.75, 0.16, '#f1e6b0', [0, 1.75, 0.08], { mat: new T.MeshLambertMaterial({ color: '#f1e6b0', transparent: true, opacity: 0.85 }) }), K.box(0.36, 0.45, 0.12, '#e8cf5a', [0, 1.62, 0.09]), K.cyl(0.05, 0.03, 0.25, 6, '#d9d4c6', [0, 1.25, 0.08])); s.add(tank);
    const tube1 = K.loft([[-1.4, 2.85, -0.22, 0.035, 0.035], [-1.0, 2.6, -0.4, 0.035, 0.035], [-0.3, 2.7, -0.7, 0.035, 0.035], [0.1, 2.42, -0.48, 0.035, 0.035]], 5, '#e8eef0', { cast: false }); s.add(tube1);
    const ob = []; for (let i = 0; i < 6; i++) { const m = K.ico(0.05, 1, '#e8cf5a', { shiny: true, cast: false }); s.add(m); ob.push(m); } const path = new T.CatmullRomCurve3([[-1.4, 2.85, -0.22], [-1.0, 2.6, -0.4], [-0.3, 2.7, -0.7], [0.1, 2.42, -0.48]].map((p) => new T.Vector3(...p)));
    const u = (t, a, mode) => { pg.g.position.set(0.6, 1.7, 0.0); pg.g.rotation.y = 0.9 + 0.05 * sin(t); pg.hd.rotation.set(0.05 * sin(t * 3), 0.25 * sin(t * 1.5), 0); pg.tl.rotation.z = t * 4; ms.g.position.set(1.55, 1.7, 0.75); ms.g.rotation.y = -2.2; ms.hd.rotation.set(0.15 * sin(t * 9), 0.3 * sin(t * 2), 0);
      ob.forEach((m, i) => { const u2 = ((t - a) * 0.7 + i / 6) % 1; m.position.copy(path.getPoint(u2)); });
      const k = t - a; if (mode === 0) look([1.5, 3.5, 5.6 - 0.3 * k], [0.25, 2.4, 0], 42); else if (mode === 1) look([3.3, 3.0, 4.2 - 0.15 * k], [1.3, 2.0, 0.4], 40, 0.03); else look([0.3, 3.0, 6.2 - 0.3 * k], [0.4, 2.3, 0], 42, -0.02); };
    S.pigs = { s, u: (t) => u(t, CUT.pigs, 0) }; S.mice = { s, u: (t) => u(t, CUT.mice, 1) }; S.rears = { s, u: (t) => u(t, CUT.rears, 2) };
    ext.pigs = (ctx, t) => big(ctx, 'PIGS', 540, 360, 140, '#ffb3ad', pop(t, w(14, 'pigs') - 0.1, 0.2));
    ext.mice = (ctx, t) => big(ctx, '+ MICE', 540, 360, 140, '#ffffff', pop(t, CUT.mice + 0.02, 0.2));
    ext.rears = (ctx, t) => { big(ctx, 'O₂', 540, 330, 160, '#ffffff', pop(t, CUT.rears + 0.02, 0.2)); big(ctx, 'O₂-RICH LIQUID', 540, 480, 86, '#ffd92e', pop(t, w(14, 'rears') - 0.12, 0.2)); }; }

  // 17. 2025 + 27 men + safe: a hospital ward from above
  function man(seed) { const r = H.rng(seed), g = K.grp(), sk = ['#e2b48f', '#c98d66', '#9a6646', '#f0c8a6', '#7a4c34'][seed % 5]; g.add(K.cyl(0.34, 0.42, 1.2, 8, '#a9c7d6', [0, 0.6, 0])); const hd = K.grp([0, 1.45, 0]); hd.add(K.ico(0.3, 2, sk, { seed })); const ck = []; for (const s of [-1, 1]) { const c = K.ico(0.11, 1, sk, { p: [s * 0.2, -0.08, 0.18] }); hd.add(c); ck.push(c); hd.add(K.ico(0.04, 1, '#1b1714', { p: [s * 0.1, 0.06, 0.27], j: 0 })); } hd.add(K.ico(0.06, 1, '#5a2a2a', { p: [0, -0.14, 0.27], s: [1.2, 0.6, 0.6], j: 0 })); hd.add(K.ico(0.31, 1, ['#2b2220', '#4a3a2c', '#1d1d1d'][seed % 3], { p: [0, 0.1, -0.06], s: [1.04, 0.75, 1.0], def: (x, y, z) => [x, Math.max(y, -0.05 + z * 0.0), z] })); for (const s2 of [-1, 1]) { const arm = K.cyl(0.1, 0.09, 0.8, 6, '#a9c7d6', [s2 * 0.44, 0.75, 0.05]); arm.rotation.z = s2 * 0.18; g.add(arm); g.add(K.ico(0.1, 1, sk, { p: [s2 * 0.5, 0.33, 0.12] })); } g.add(hd);
    return { g, hd, ck }; }
  { const s = K.scene('#dfe6e1', { sky: '#ffffff', gnd: '#b7c2bb', hemi: 2.2, dir: 1.3, lp: [2, 12, 4], ext: 10 }); s.add(K.box(40, 0.2, 40, '#cfd8d2', [0, -0.1, 0])); for (let i = -6; i <= 6; i++) s.add(K.box(0.04, 0.01, 40, '#b8c3bc', [i * 1.4, 0.01, 0]));
    const men = []; for (let i = 0; i < 27; i++) { const m = man(i + 3); m.g.position.set(((i % 3) - 1) * 1.25, 0, -Math.floor(i / 3) * 1.25 + 4); s.add(m.g); men.push(m); }
    const u = (t, a, mode) => { men.forEach((m, i) => { const tense = mode >= 1 ? 1 : 0; m.ck.forEach((c) => c.scale.setScalar(1 + 0.5 * tense + 0.1 * sin(t * 4 + i))); m.hd.rotation.set(0.05 * sin(t * 2 + i), 0.15 * sin(t * 1.3 + i * 0.7), 0); m.g.position.y = 0.03 * Math.abs(sin(t * 3 + i)); });
      const k = t - a; if (mode === 0) look([0.0, 4.5, 8.5 - 0.3 * k], [0, 1.2, 2.5], 42); else if (mode === 1) look([0.4, 3.4 + 0.2 * k, 10.6], [0, 1.0, 0], 40); else look([-0.6, 3.6, 8.8], [0, 0.9, 0.5], 40, 0.01); };
    S.y2025 = { s, u: (t) => u(t, CUT.y2025, 0) }; S.men = { s, u: (t) => u(t, CUT.men, 1) }; S.hour = { s, u: (t) => u(t, CUT.hour, 2) };
    ext.y2025 = (ctx, t) => { const fl = E(t, w(15, '2025') - 0.5, w(15, '2025') - 0.12); calendar(ctx, fl < 0.5 ? '2024' : '2025', t, Math.abs(cos(fl * PI))); };
    ext.men = (ctx, t) => { const n = 27; big(ctx, n + ' MEN', 540, 330, 150, n >= 27 ? '#ffd92e' : '#ffffff', 1 + 0.06 * bump(t, w(16, 'men') - 0.05, 0.3)); };
    ext.hour = (ctx, t) => { const n = 60; big(ctx, 'UP TO ' + n + ' MIN', 540, 330, 120, n >= 60 ? '#ffd92e' : '#ffffff'); }; }
  { const s = K.scene('#dfe6e1', { sky: '#ffffff', gnd: '#b7c2bb', hemi: 2.2, dir: 1.4, lp: [3, 9, 6], ext: 8 }); s.add(K.box(40, 0.2, 40, '#cfd8d2', [0, -0.1, 0]), K.box(40, 12, 0.3, '#c9d6cf', [0, 6, -3]));
    const m = man(7); m.g.scale.setScalar(1.4); s.add(m.g); m.g.children.forEach((c) => { if (c.position.x > 0.3 && c.position.y < 1.0) c.visible = false; }); const arm = K.grp([0.42, 1.0, 0.25]); arm.add(K.cyl(0.09, 0.09, 0.6, 6, '#a9c7d6', [0, 0.3, 0]), K.ico(0.12, 1, '#c98d66', { p: [0, 0.65, 0] }), K.box(0.06, 0.18, 0.08, '#c98d66', [0, 0.82, 0.02])); m.g.add(arm);
    S.safe = { s, u(t) { const a = CUT.safe, k = t - a; m.g.position.set(0, 0, 0); m.g.rotation.y = -0.2; m.hd.rotation.set(0.05 * sin(t * 2), 0.1 * sin(t * 1.5), 0.08); m.ck.forEach((c) => c.scale.setScalar(1)); arm.rotation.set(-0.5, 0, -0.5 + 0.1 * sin(t * 6)); look([0.4, 2.35, 4.4 - 0.2 * k], [0.25, 1.85, 0], 40); } };
    ext.safe = (ctx, t) => { stamp(ctx, 'SAFE', 540, 300, pop(t, w(17, 'safe') - 0.12, 0.2)); big(ctx, 'SAFETY TEST ONLY', 540, 470, 74, '#ffffff', pop(t, CUT.safe + 0.05, 0.25)); }; }

  // 18. you: a person on the bank face to face with the turtle on a rock
  { const s = bank({ sky: '#c6e2e6' }), h = K.person({ robe: '#d9824a', robeD: '#b8683a' }), tu = turtle({ seed: 27 }); s.add(h.g, tu.g); tu.g.scale.setScalar(0.55); const rk = pebble([1.1, 0, 1.2], 0.6, 6); s.add(rk);
    S.you = { s, u(t) { const a = CUT.you, k = t - a; h.g.position.set(-0.7, 0, 0.6); h.g.rotation.y = 0.9; h.set({ hx: 0.25, hy: 0.15 * sin(t * 1.2), lid: blink(t, 1), mouth: 0.05, arms: [[0, -0.1, -1.8, 0.4], [0, 0.1, 0, 0]] }); tu.g.position.set(1.1, 0.62, 1.2); tu.g.rotation.y = -1.9; tu.set({ t, neckOut: 0.6, hx: -0.35, lx: -0.5, ly: 0.5 });
      look([2.4 - 0.2 * k, 3.4, 9.2 - 0.3 * k], [0.15, 2.3, 0.8], 40, 0.02); } };
    ext.you = (ctx, t) => big(ctx, '?', 830, 330, 200, '#ffd92e', pop(t, w(18, 'saved') - 0.1, 0.25), -0.12); }
  ext.end = (ctx, t) => { big(ctx, 'WOULD YOU?', 540, 330, 140, '#ffd92e', pop(t, CUT.end + 0.05, 0.25)); };
  // ---------------- 2D overlays ----------------
  const font = (s) => `700 ${s}px "Fredoka"`;
  function big(ctx, s, x, y, size, col, sc = 1, rot = -0.03) { if (sc <= 0) return; ctx.save(); ctx.font = font(size); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); const mw = ctx.measureText(s).width; if (mw > 960) ctx.scale(960 / mw, 960 / mw); ctx.lineWidth = size * 0.2; ctx.strokeStyle = '#1d211c'; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); }
  function arrow(ctx, x0, y0, x1, y1, k = 1, col = '#ffd92e') { if (k <= 0) return; const x = L(x0, x1, k), y = L(y0, y1, k), a = Math.atan2(y - y0, x - x0); ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; for (const [lw, c] of [[30, '#1d211c'], [14, col]]) { ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x) / 2 + 60, (y0 + y) / 2 - 40, x, y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + cos(a) * 18, y + sin(a) * 18); ctx.lineTo(x - cos(a - 0.6) * 60, y - sin(a - 0.6) * 60); ctx.lineTo(x - cos(a + 0.6) * 60, y - sin(a + 0.6) * 60); ctx.closePath(); ctx.fill(); if (lw > 20) ctx.stroke(); } ctx.restore(); }
  function tag(ctx, s, x, y, col, sc, pts) { if (sc <= 0) return; ctx.save(); pts.forEach(([px, py]) => { ctx.strokeStyle = '#1d211c'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x, y + 50); ctx.lineTo(L(x, px, sc), L(y + 50, py, sc)); ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke(); }); ctx.font = font(96); const tw = ctx.measureText(s).width + 64; ctx.translate(x, y); ctx.scale(sc, sc); ctx.fillStyle = col; ctx.strokeStyle = '#1d211c'; ctx.lineWidth = 9; ctx.beginPath(); ctx.roundRect(-tw / 2, -64, tw, 128, 34); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#1d211c'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 4); ctx.restore(); }
  function calendar(ctx, s, t, fy) { ctx.save(); ctx.translate(540, 520); ctx.rotate(-0.04 + 0.01 * sin(t * 5)); ctx.fillStyle = '#fffaf0'; ctx.strokeStyle = '#1d211c'; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(-260, -200, 520, 400, 34); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d9534a'; ctx.beginPath(); ctx.roundRect(-260, -200, 520, 110, [34, 34, 0, 0]); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fffaf0'; ctx.font = font(70); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('YEAR', 0, -143); ctx.save(); ctx.translate(0, 60); ctx.scale(1, Math.max(0.02, fy)); ctx.fillStyle = '#1d211c'; ctx.font = font(190); ctx.fillText(s, 0, 0); ctx.restore(); ctx.restore(); }
  function stamp(ctx, s, x, y, sc) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.12); ctx.scale(L(2.2, 1, Math.min(1, sc)), L(2.2, 1, Math.min(1, sc))); ctx.globalAlpha = Math.min(1, sc * 1.4); ctx.strokeStyle = '#2f8a4e'; ctx.lineWidth = 18; ctx.beginPath(); ctx.roundRect(-250, -100, 500, 200, 22); ctx.stroke(); ctx.fillStyle = '#2f8a4e'; ctx.font = font(160); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 8); ctx.restore(); }
  function hook(ctx, t) { if (t >= Math.min(1.5, CUT.swim)) return; ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.translate(540, 330); ctx.rotate(-0.035 + 0.008 * sin(t * 9)); const z = 1 + 0.02 * sin(t * 6); ctx.scale(z, z);
    [['WRONG END?!', 0, 150, '#ffd92e']].forEach(([s, y, sz, c]) => { ctx.font = font(sz); ctx.lineWidth = 34; ctx.strokeStyle = '#1d211c'; ctx.strokeText(s, 0, y); ctx.fillStyle = c; ctx.fillText(s, 0, y); }); ctx.restore();
    const v = HOOKV; if (v) arrow(ctx, 760, 470, v[0] + 30, v[1] - 60, 1); }
  let HOOKV = null;

  // ---------------- captions ----------------
  const CAPS = (() => { const out = []; P.forEach((p) => { const tx = p.t.split(/\s+/); let g = []; const flush = (j) => { if (g.length) out.push({ s: g[0][1], e: j + 1 < p.w.length ? p.w[j + 1][1] : p.e + 0.2, grp: g }); g = []; }; tx.forEach((s, j) => { g.push([s.replace(/[.,:!]/g, ''), p.w[j][1]]); if (g.length === 3 || /[.,:?!]$/.test(s)) flush(j); }); flush(tx.length - 1); }); return out; })();
  const capY = 1500;
  function captions(ctx, t) {
    if (t < 1.5) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c) return;
    const size = 98; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 120) / total), k = 0.86 + 0.14 * pop(t, c.s - 0.05, 0.17);
    ctx.translate(540, capY); ctx.scale(sc * k, sc * k); let x = -total / 2; words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 22; ctx.strokeStyle = '#1d211c'; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? '#ffd92e' : '#ffffff'; ctx.globalAlpha = on ? 1 : 0.6; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; }); ctx.restore();
  }
  let VG = null;
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1]) i++; const n = ORDER[i][0], sc = S[n]; sc.u(t); R.render(sc.s, cam);
    ctx.drawImage(R.domElement, 0, 0, Wd, Hd);
    if (!VG) { VG = H.layer(W, HH); H.vignette(VG.getContext('2d'), W, HH, 0.28, '10,30,30'); } ctx.drawImage(VG, 0, 0);
    if (n === 'hook' && S.hook.vent) HOOKV = proj(...S.hook.vent());
    if (ext[n]) ext[n](ctx, t); hook(ctx, t); captions(ctx, t);
  }
  function scoreSound(k) {
    ORDER.slice(1).forEach(([n, c]) => k.play('swish', c - 0.04, { dur: 0.12, gain: 0.18, minor: true }));
    k.play('pop', 0.02, { f: 260, gain: 0.5 }); k.play('blip', w(0, 'butt') - 0.02, { f: 'E5', type: 'triangle', dur: 0.18, gain: 0.45 });
    
    k.play('tick', CUT.hours + 0.35, { gain: 0.3, minor: true }); for (let i = 0; i < 8; i++) k.play('tick', CUT.hours + 0.6 + i * 0.22, { gain: 0.22, minor: true }); k.play('ding', w(1, 'hours') - 0.02, { f: 'G5', gain: 0.4 });
    k.play('stamp', w(2, 'fitzroy') - 0.08, { gain: 0.35 }); k.play('pop', CUT.map + 0.15, { f: 500, gain: 0.45 }); k.play('thud', CUT.map + 0.35, { f: 140, gain: 0.4 });
    for (let i = 0; i < 10; i++) k.play('pop', CUT.seventy + 0.05 + i * 0.05, { f: 420 + i * 30, gain: 0.25, minor: true }); k.play('count', w(3, 'seventy') - 0.05, { dur: 0.6, gain: 0.25 }); k.play('success', w(3, 'percent') + 0.1, { f: 'C6', gain: 0.35 });
    k.play('click', w(4, 'door') - 0.05, { gain: 0.45 }); k.play('ding', w(4, 'cloaca') - 0.02, { f: 'A5', gain: 0.4 });
    [['pee', 640], ['poop', 300], ['eggs', 480]].forEach(([wd, f]) => { k.play('pop', w(5, wd) - 0.08, { f, gain: 0.6 }); k.play('thud', w(5, wd) + 0.2, { f: 110, gain: 0.35 }); }); k.play('stamp', w(5, 'exit') - 0.12, { gain: 0.45 });
    k.play('riser', CUT.sacs, { dur: 1.1, gain: 0.2 }); k.play('pop', w(6, 'sacs') - 0.12, { f: 330, gain: 0.5 }); k.play('pop', w(6, 'sacs') - 0.02, { f: 300, gain: 0.5 });
    k.play('whoosh', CUT.fingers, { dur: 0.4, gain: 0.3 }); k.play('sparkle', w(7, 'fingers') - 0.1, { n: 4, gain: 0.3 }); k.tone(CUT.blood, { f: 60, type: 'sine', dur: 0.9, gain: 0.25, a: 0.05, hold: 0.3 }); k.tone(CUT.blood + 0.5, { f: 60, type: 'sine', dur: 0.6, gain: 0.2, a: 0.05 });
    for (let i = 0; i < 3; i++) k.noise(CUT.pump + 0.1 + i * 0.72, { dur: 0.36, color: 'brown', filter: 'lowpass', f: 600, gain: 0.35, a: 0.08 });
    for (let i = 0; i < 6; i++) k.play('blip', CUT.oxy + 0.2 + i * 0.25, { f: 700 + i * 60, type: 'sine', dur: 0.08, gain: 0.25, minor: true });
    k.play('error', w(10, 'in') - 0.1, { gain: 0.3 }); k.play('ding', CUT.bum + 0.05, { f: 'C6', gain: 0.3 });
    k.noise(CUT.ice, { dur: CUT.lab - CUT.ice, color: 'pink', filter: 'lowpass', f: 400, gain: 0.08, a: 0.4, hold: 2.5, minor: true }); k.tone(CUT.ice + 0.1, { f: 98, type: 'triangle', dur: 2.6, gain: 0.07, a: 0.5, hold: 1.5 });
    k.play('blip', w(12, 'could') - 0.05, { f: 'A4', type: 'triangle', dur: 0.2, gain: 0.35 }); k.play('blip', CUT.mammals + 0.05, { f: 'E5', type: 'triangle', dur: 0.25, gain: 0.4 });
    k.play('success', w(13, 'prize') - 0.15, { f: 'G5', gain: 0.45 }); for (let i = 0; i < 8; i++) k.play('pop', w(13, 'prize') + i * 0.1, { f: 700 + (i % 3) * 150, gain: 0.22, minor: true });
    k.play('pop', w(14, 'pigs') - 0.05, { f: 220, gain: 0.4 }); k.play('pop', CUT.mice + 0.03, { f: 900, gain: 0.4 }); k.play('whoosh', CUT.rears + 0.05, { dur: 0.5, gain: 0.25 });
    k.play('paper', w(15, '2025') - 0.25, { dur: 0.25, gain: 0.45 }); for (let i = 0; i < 9; i++) k.play('tock', CUT.men + i * 0.08, { f: 300 + i * 20, gain: 0.25, minor: true }); for (let i = 0; i < 10; i++) k.play('tick', CUT.hour + i * 0.09, { gain: 0.25, minor: true });
    k.play('stamp', w(17, 'safe') - 0.1, { gain: 0.7 }); k.play('blip', w(18, 'saved') - 0.05, { f: 'C5', type: 'triangle', dur: 0.2, gain: 0.35 }); k.play('pop', CUT.end + 0.05, { f: 260, gain: 0.4 }); k.play('ding', w(19, 'butt') + 0.1, { f: 'E6', gain: 0.35 });
  }
  window.BEATS = ORDER.map(([id, s], i) => ({ id, s, e: i + 1 < ORDER.length ? ORDER[i + 1][1] : DURATION })); window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
