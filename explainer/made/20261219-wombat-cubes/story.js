// "Why Does a Wombat Poop Cubes?" - low-poly faceted 3D Short for Zorbly AI. Outback palette: red ochre earth,
// sandstone, eucalyptus blue-green, butter/peach skies; brown-grey wombat. Pure function of t. No neon.
(function () {
  const T = THREE, K = KIT, P = window.PHRASES, W = 1080, HH = 1920, DURATION = P[P.length - 1].e + 1.0, sin = Math.sin, cos = Math.cos, PI = Math.PI;
  const C01 = H.clamp, L = H.lerp, E = (t, a, b) => H.ease.inOut(C01((t - a) / (b - a))), O = (t, a, b) => H.ease.out(C01((t - a) / (b - a))), pop = (t, a, d = 0.22) => (t < a ? 0 : H.ease.back(C01((t - a) / d))), bump = (t, a, d = 0.3) => (t < a || t > a + d ? 0 : sin((t - a) / d * PI));
  const w = (i, word, n = 0) => { const m = P[i].w.filter((q) => q[0] === word)[n]; if (!m) throw new Error('no word ' + word + ' in ' + i); return m[1]; };
  const R = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(W, HH, false); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.outputColorSpace = T.LinearSRGBColorSpace;
  const cam = new T.PerspectiveCamera(40, W / HH, 0.05, 120);
  const look = (p, q, f = 40, roll = 0) => { cam.fov = f; cam.position.set(...p); cam.up.set(sin(roll), cos(roll), 0); cam.lookAt(...q); cam.updateProjectionMatrix(); };
  const proj = (x, y, z) => { const v = new T.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * HH]; };

  // ---------------- palette ----------------
  const FUR = '#8b7561', FURD = '#64513f', BELLY = '#b49b81', NOSE = '#2b2326', POO = '#6e4a30', POOD = '#553621';
  const EARTH = ['#c4673f', '#cf7b4d', '#b95a38', '#d28a5a'], LEAF = ['#7fa08f', '#8db3a1', '#6c8f80', '#9cbfae'];

  // ---------------- props ----------------
  function cube(s = 0.3, seed = 1, c = POO) {
    const g = new T.BoxGeometry(1, 1, 1, 2, 2, 2), p = g.attributes.position, r = H.rng(seed);
    for (let i = 0; i < p.count; i++) { const k = 1 + (r() - 0.5) * 0.12; p.setXYZ(i, p.getX(i) * k, p.getY(i) * (1 + (r() - 0.5) * 0.1), p.getZ(i) * k); }
    g.scale(s, s * 0.92, s * 1.05); return K.mesh(g, c, { j: 0.13, seed, fn: (x, y) => (y > s * 0.3 ? POOD : null) });
  }
  function tree(x, z, s = 1, seed = 1) {
    const r = H.rng(seed), g = K.grp([x, 0, z]), trunk = K.loft([[0, 0, 0, 0.32, 0.32], [0.05, 1.6, 0, 0.22, 0.22], [-0.1, 3.2, 0.05, 0.16, 0.16], [0.15, 4.4, 0, 0.1, 0.1]], 7, '#e7ddcc', { seed, fn: (x2, y2) => (Math.abs((y2 * 2.3 + x2 * 3) % 1) < 0.25 ? '#b9ab98' : '#e7ddcc') });
    g.add(trunk); for (let i = 0; i < 7; i++) g.add(K.ico(r.range(0.7, 1.15), 1, LEAF[i % 4], { p: [r.range(-1.1, 1.1), r.range(3.6, 5.2), r.range(-0.9, 0.9)], s: [1, 0.7, 1], seed: seed * 10 + i }));
    g.scale.setScalar(s); return g;
  }
  function rock(p, s, seed, c = '#d79a63') { const r = H.rng(seed); return K.ico(1, 1, c, { p, s, seed, def: (x, y, z) => { const k = 0.85 + r() * 0.3; return [x * k, Math.max(-0.2, y) * k, z * k]; }, fn: (x, y) => (y > 0.4 ? '#e4b07a' : null) }); }
  function tuft(p, s = 1, seed = 1) { const g = K.grp(p), r = H.rng(seed); for (let i = 0; i < 7; i++) { const c = K.mesh(new T.ConeGeometry(0.05, 0.55, 4), i % 2 ? '#c9b46a' : '#b59f55', { seed: i + seed }); c.position.set(r.range(-0.15, 0.15), 0.25, r.range(-0.15, 0.15)); c.rotation.set(r.range(-0.5, 0.5), 0, r.range(-0.5, 0.5)); g.add(c); } g.scale.setScalar(s); return g; }
  function outback(o = {}) {
    const s = K.scene(o.sky || '#f5e3b9', { lp: o.lp || [5, 10, 7], hemi: o.hemi ?? 1.9, dir: o.dir ?? 2.0, sky: '#fff3da', gnd: '#b0705a', sun: o.sun || '#ffe2b0', ext: o.ext || 8 });
    const pg = new T.PlaneGeometry(60, 60, 30, 30), pp = pg.attributes.position, r = H.rng(o.seed || 4); for (let i = 0; i < pp.count; i++) pp.setZ(i, (r() - 0.5) * 0.12 + (Math.hypot(pp.getX(i) - (o.fx || 0), pp.getY(i)) > (o.flat || 14) ? (r() * 1.4) : 0));
    const gr = K.mesh(pg, EARTH[0], { j: 0.08, cast: false, fn: () => EARTH[(r() * 4) | 0] }); gr.rotation.x = -PI / 2; s.add(gr);
    (o.trees || [[-4, -6, 1.1], [5, -9, 1.3], [-9, -12, 1.4], [10, -14, 1.2]]).forEach(([x, z, k], i) => s.add(tree(x, z, k, i + 3)));
    (o.rocks || [[-3, -3, 0.8], [3.4, -4, 1]]).forEach(([x, z, k], i) => s.add(rock([x, 0.1, z], [k * 1.3, k * 0.7, k], i + 7)));
    (o.tufts || [[-1.8, 1.5], [2.1, 1.2], [-2.6, -1], [1.4, -2.2], [3, 2.6], [-3, 2.8]]).forEach(([x, z], i) => s.add(tuft([x, 0, z], 1, i + 2)));
    for (let i = 0; i < 4; i++) s.add(K.ico(9, 1, i % 2 ? '#b98b7a' : '#a98a95', { p: [-24 + i * 16, -3, -34], s: [1.4, 0.55, 0.6], seed: 40 + i, cast: false }));
    return s;
  }

  // ---------------- the wombat ----------------
  function wombat(o = {}) {
    const g = K.grp(), sd = o.seed || 2, fn = (x, y, z) => (y < 0.42 ? BELLY : Math.abs((z * 3.1 + x) % 1) < 0.18 && y > 0.7 ? FURD : FUR);
    const body = K.grp(null, K.loft([[0, 0.55, -0.98, 0.3, 0.28], [0, 0.6, -0.84, 0.52, 0.48], [0, 0.63, -0.45, 0.66, 0.58], [0, 0.62, 0.05, 0.64, 0.57], [0, 0.6, 0.48, 0.53, 0.5], [0, 0.64, 0.78, 0.38, 0.39]], 10, FUR, { fn, seed: sd + 11 }));
    body.add(K.ico(0.12, 1, FURD, { p: [0, 0.58, -1.0], s: [1, 0.7, 0.8] }));
    const legs = [];
    [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([s, f], i) => { const lg = K.grp([s * 0.4, 0.42, f > 0 ? 0.45 : -0.55], K.loft([[0, 0.05, 0, 0.17, 0.19], [0, -0.32, 0.02, 0.13, 0.15]], 7, FUR, { seed: sd + i })); const pw = K.ico(0.15, 1, FURD, { p: [0, -0.38, 0.08], s: [1.1, 0.55, 1.3], seed: i }); lg.add(pw); for (let c = 0; c < 3; c++) lg.add(K.ico(0.035, 0, '#e8dccb', { p: [(c - 1) * 0.07, -0.4, 0.27] })); lg.userData = { s, f }; body.add(lg); legs.push(lg); });
    const hd = K.grp([0, 0.78, 0.86]);
    hd.add(K.ico(0.43, 2, FUR, { seed: sd + 3, s: [1.12, 0.9, 1.0], fn: (x, y) => (y < -0.15 ? BELLY : FUR) }));
    hd.add(K.ico(0.3, 2, FUR, { p: [0, -0.1, 0.33], s: [1.25, 0.82, 0.9], seed: sd + 4, fn: (x, y) => (y < -0.1 ? BELLY : FUR) }));
    const nose = K.ico(0.12, 1, NOSE, { p: [0, -0.02, 0.6], s: [1.35, 0.85, 0.7], j: 0.06 }); hd.add(nose);
    for (const s of [-1, 1]) hd.add(K.ico(0.03, 0, '#120d0f', { p: [s * 0.06, -0.05, 0.69], j: 0 }));
    hd.add(K.box(0.2, 0.025, 0.03, '#3a2b25', [0, -0.25, 0.5]));
    const lids = [], eyes = [];
    for (const s of [-1, 1]) {
      const e = K.grp([s * 0.24, 0.1, 0.31]); const ball = K.ico(0.075, 2, '#1a1416', { j: 0, shiny: true }); const hi = new T.Mesh(new T.IcosahedronGeometry(0.022, 1), K.basic('#ffffff')); hi.position.set(0.02, 0.03, 0.06); const lid = K.ico(0.085, 1, FURD, { s: [1, 1, 1] }); lid.visible = false; e.add(ball, hi, lid); hd.add(e); lids.push(lid); eyes.push(e);
      const ear = K.grp([s * 0.3, 0.32, -0.08], (() => { const m = K.ico(0.12, 1, FURD, { seed: 9, s: [0.9, 1.15, 0.5] }); m.position.y = 0.06; return m; })(), (() => { const m = K.ico(0.07, 1, '#c49488', { s: [0.9, 1.1, 0.4] }); m.position.set(0, 0.05, 0.05); return m; })()); ear.rotation.z = -s * 0.35; ear.userData.s = s; hd.add(ear); eyes.push(ear);
    }
    const brows = [-1, 1].map((s) => { const b = K.box(0.16, 0.035, 0.05, FURD, [s * 0.24, 0.22, 0.35]); hd.add(b); return b; });
    g.add(body, hd);
    const hy0 = hd.position.y, hz0 = hd.position.z;
    return { g, body, hd, legs, nose, brows,
      set(q = {}) { const t = q.t || 0, br = sin(t * 4.2) * 0.015; body.scale.set(1 + (q.puff || 0) * 0.12, 1 + br + (q.puff || 0) * 0.08, 1); hd.position.set(q.hx2 || 0, hy0 + br + (q.ny || 0), hz0 + (q.nz || 0)); hd.rotation.set(q.hx || 0, q.hy || 0, q.hz || 0, 'YXZ');
        const bl = q.lid ?? 0; lids.forEach((l) => { l.visible = bl > 0.05; l.scale.set(1, Math.max(0.05, bl), 1); });
        brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * (q.brow || 0) * 0.5; b.position.y = 0.22 + (q.browUp || 0) * 0.06; });
        nose.scale.set(1.35 * (1 + (q.sniff || 0) * 0.12), 0.85, 0.7);
        const wk = q.walk; legs.forEach((l) => { const { s, f } = l.userData, ph = (wk || 0) * PI * 2 + (s * f > 0 ? 0 : PI); l.rotation.x = wk == null ? 0 : -sin(ph) * 0.5; });
        body.position.y = wk == null ? 0 : Math.abs(sin((wk || 0) * PI * 2)) * 0.04; body.rotation.z = wk == null ? 0 : sin((wk || 0) * PI * 2) * 0.06; } };
  }
  const blink = (t, s = 0) => { const u = (t + s * 0.83) % 2.7; return u < 0.17 ? sin(u / 0.17 * PI) : 0; };
  // a heap of cubes: positions of a little pyramid
  const heap = (n) => { const out = []; let lvl = 0, i = 0; while (i < n) { const side = Math.max(1, 4 - lvl); for (let a = 0; a < side && i < n; a++) for (let b = 0; b < side && i < n; b++, i++) out.push([(a - (side - 1) / 2) * 0.34, 0.15 + lvl * 0.29, (b - (side - 1) / 2) * 0.34]); lvl++; } return out; };

  const S = {};
  const CUT = { hook: 0, macro: w(0, 'perfect') - 0.12, rain: w(1, 'up') - 0.1, meet: w(2, 'meet') - 0.1, chub: w(2, 'chubby') - 0.08, oz: w(2, 'australian') - 0.08, proud: w(2, 'weirdly') - 0.08,
    rear: w(3, 'so') - 0.12, round: w(4, 'nope') - 0.1, yours: w(4, 'just') - 0.08, xray: w(5, 'the') - 0.12, long: w(6, 'gut') - 0.1, weeks: w(7, 'food') - 0.1, dry: w(8, 'so') - 0.06,
    tunnel: w(9, 'and') - 0.06, ring: w(10, 'some') - 0.1, squeeze: w(11, 'they') - 0.1, corners: w(11, 'corners') - 0.08, prize: w(12, 'scientists') - 0.1, why: w(13, 'but') - 0.08,
    blur: w(14, 'wombats') - 0.08, smell: w(14, 'they') - 0.08, note: w(15, 'so') - 0.08, note2: w(15, 'like') - 0.08, roll: w(16, 'and') - 0.1, end: w(17, 'so') - 0.1 };
  const ORDER = Object.entries(CUT);
  const ext = {}; // per-scene 2D overlays and filters

  // 1. hook + loop end: wombat sitting behind its cube pile, facing you
  { const s = outback({ sky: '#f6e2b4' }), wb = wombat({ seed: 3 }); wb.g.scale.setScalar(1.25); s.add(wb.g);
    const pile = heap(14).map((p, i) => { const m = cube(0.3, i + 2); m.position.set(p[0] + 0.05, p[1] - 0.02, p[2] + 1.75); m.rotation.y = (i % 3 - 1) * 0.12; s.add(m); return m; });
    const drop = cube(0.3, 77); s.add(drop); const dropAt = [0.55, CUT.end + 1.1, CUT.end + 2.4];
    const u = (t, a) => { wb.g.position.set(0, 0, 0); wb.g.rotation.y = 0.12 * sin(t * 0.7); wb.set({ t, lid: blink(t, 1), hy: 0.15 * sin(t * 1.3), hz: 0.06 * sin(t * 1.7) + (a > 0 ? 0.35 * bump(t, w(17, 'trade') - 0.1, 1.2) : 0), browUp: 0.5 + 0.5 * sin(t * 3), sniff: Math.max(0, sin(t * 9)) });
      pile.forEach((m, i) => { m.scale.setScalar(1 + 0.03 * sin(t * 6 + i)); });
      const d = dropAt.filter((q) => q <= t + 0.6).pop() ?? -9, k = C01((t - d + 0.6) / 0.6); drop.visible = k > 0; drop.position.set(-0.55, k < 1 ? L(3.2, 0.15, k * k) : 0.15 + Math.abs(sin((t - d) * 16)) * 0.1 * Math.max(0, 1 - (t - d) * 3), 2.1); drop.rotation.set(0, t * (k < 1 ? 4 : 0), 0);
      const z = O(t, a, a + 3) + (a > 0 ? 0.9 * (bump(t, w(17, 'honest') - 0.1, 0.5) + O(t, w(17, 'round') - 0.1, w(17, 'round') + 0.25) * 0.6 - O(t, w(17, 'cubes') - 0.1, w(17, 'cubes') + 0.4) * 1.1) : 0); look([0.6 * sin(t * 0.6) - 0.3, 1.9 - 0.15 * z, 6.4 - 0.9 * z], [0, 1.0, 0.8], 40, 0.03 * sin(t * 0.8)); };
    S.hook = { s, u: (t) => u(t, 0) }; S.end = { s, u: (t) => u(t, CUT.end) }; }

  // 2. macro: one perfect cube on a sandstone rock, slow orbit
  { const s = outback({ sky: '#f2d3a6', trees: [[-3, -7, 1.2], [4, -8, 1.1]], rocks: [], tufts: [[-1.2, -0.8], [1.4, -1.2]] }), rk = rock([0, 0, 0], [1.4, 0.55, 1.2], 9); s.add(rk); const c = cube(0.5, 5); s.add(c); const ants = [];
    for (let i = 0; i < 6; i++) { const m = K.ico(0.03, 0, '#3a2a22'); s.add(m); ants.push(m); }
    S.macro = { s, u(t) { const a = CUT.macro, k = t - a; c.position.set(0, 0.78, 0); c.rotation.y = 0.5 + k * 0.4; ants.forEach((m, i) => { const an = i * 1.05 + k * 1.2; m.position.set(cos(an) * 0.55, 0.57 + 0.02 * sin(an * 9), sin(an) * 0.55); });
      const an = -0.6 + k * 0.55; look([sin(an) * 2.6, 1.15 - k * 0.1, cos(an) * 2.6], [0, 0.5, 0], 38); } }; }

  // 3. up to a hundred a day: cubes rain onto a pile, counter climbs
  { const s = outback({ sky: '#f7e6c2', rocks: [[-3.5, -2, 0.9]] }), pos = heap(100), N = pos.length, im = new T.InstancedMesh(cube(0.3, 3).geometry, new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }), N), m4 = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), sc = new T.Vector3(1, 1, 1), v = new T.Vector3();
    im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; s.add(im); const r = H.rng(12); const ph = pos.map(() => [r() * 6.28, r.range(-0.4, 0.4)]);
    // spread the old heap wider: 100 cubes as a low mound
    const mound = []; for (let i = 0; i < 100; i++) { const ring = Math.floor(Math.sqrt(i)), an = i * 2.4; const rr = Math.sqrt(i) * 0.24; mound.push([cos(an) * rr, 0.15 + Math.max(0, 1.6 - rr) * 0.55 + (i % 3) * 0.02, sin(an) * rr]); }
    const wb = wombat({ seed: 5 }); wb.g.scale.setScalar(1.1); s.add(wb.g);
    S.rain = { s, u(t) { const a = CUT.rain, d = w(1, 'day') + 0.05 - a; for (let i = 0; i < 100; i++) { const ti = a - 0.2 + (i / 100) * d * (i < 30 ? 0.6 : 1), k = C01((t - ti) / 0.35), mp = mound[99 - i]; e.set(0, ph[i][0] + (1 - k) * 4, 0); q.setFromEuler(e); v.set(mp[0] + ph[i][1] * (1 - k), k <= 0 ? -5 : L(4.5, mp[1], k * k), mp[2]); m4.compose(v, q, sc); im.setMatrixAt(i, m4); }
      im.instanceMatrix.needsUpdate = true; wb.g.position.set(1.85, 0, -0.6); wb.g.rotation.y = -0.7; wb.set({ t, lid: blink(t, 2), hy: -0.3 + 0.1 * sin(t * 2), hx: -0.15, browUp: 1 });
      const k = t - a; look([0.4 - k * 0.2, 2.6 + k * 0.1, 6.2 - k * 0.35], [0.35, 0.8, 0], 40, -0.03); } };
    ext.rain = (ctx, t) => { const a = CUT.rain, d = w(1, 'day') + 0.05 - a, n = Math.min(100, Math.floor(C01((t - a + 0.1) / d) * 100)); big(ctx, '×' + n, 540, 360, 190, n >= 100 ? '#ffd92e' : '#ffffff', 1 + 0.08 * bump(t, w(1, 'hundred') - 0.05, 0.3)); }; }

  // 4-7. meet / chubby / australian / proud
  { const s = outback({ sky: '#f3d9b0', lp: [6, 9, 8] }), wb = wombat({ seed: 7 }); wb.g.scale.setScalar(1.2); s.add(wb.g);
    S.meet = { s, u(t) { const a = CUT.meet, k = t - a; wb.g.position.set(0.1 * sin(t * 4), 0, -2 + k * 1.25); wb.g.rotation.y = 0.05 * sin(t * 4); wb.set({ t, walk: t * 1.7, lid: blink(t), hy: 0.12 * sin(t * 3.4), browUp: 0.6 }); look([0.6, 0.8, 4.2 - k * 0.1], [0, 0.8, -1 + k * 1.1], 44, 0.02); } };
    S.chub = { s, u(t) { const a = CUT.chub, k = t - a, jig = sin(t * 13) * 0.07; wb.g.position.set(-1.4 + k * 1.4, 0, 0); wb.g.rotation.y = PI / 2; wb.body.scale.x = 1 + jig; wb.set({ t, walk: t * 2.1, lid: blink(t, 3), hz: 0.08 * sin(t * 6) }); wb.body.scale.set(1 + 0.1 * sin(t * 13), 1 - 0.06 * sin(t * 13), 1 + 0.05 * sin(t * 13 + 1)); look([-0.6 + k * 1.3, 1.1, 4.4], [-0.6 + k * 1.3, 0.75, 0], 40); } };
    const pr = cube(0.3, 9), stack = heap(10).map((p, i) => { const m = cube(0.3, i + 30); m.position.set(p[0] - 1.25, p[1] - 0.02, p[2] + 0.4); s.add(m); return m; }), sp = [];
    for (let i = 0; i < 8; i++) { const m = K.ico(0.06, 0, '#fff2b0', { cast: false }); s.add(m); sp.push(m); }
    S.proud = { s, u(t) { const a = CUT.proud, k = t - a, pf = O(t, a + 0.1, a + 0.6); wb.g.position.set(0.55, 0, 0); wb.g.rotation.y = -0.35; wb.body.scale.set(1, 1, 1); wb.set({ t, lid: L(0, 0.9, pf), puff: pf + 0.08 * sin(t * 5), hx: -0.35 * pf, hy: -0.2, ny: 0.08 * pf, brow: -0.3 * pf });
      stack.forEach((m, i) => { m.visible = true; m.rotation.y = 0.1 * sin(i); }); sp.forEach((m, i) => { const an = i * 0.8 + t * 1.5, rr = 1.1; m.visible = true; m.position.set(-1.25 + cos(an) * rr * 0.7, 0.8 + 0.5 * sin(an * 1.3) + 0.3, 0.4 + sin(an) * rr * 0.4); m.rotation.set(t * 4, t * 3, 0); m.scale.setScalar(0.6 + 0.6 * Math.abs(sin(t * 5 + i))); });
      look([-0.2 + 0.4 * sin(k), 1.5, 5.0 - k * 0.3], [-0.3, 0.85, 0.2], 40, -0.02); } };
    const hide = (on) => { stack.forEach((m) => (m.visible = on)); sp.forEach((m) => (m.visible = on)); };
    const mu = S.meet.u, cu = S.chub.u; S.meet.u = (t) => { hide(false); wb.body.scale.set(1, 1, 1); mu(t); }; S.chub.u = (t) => { hide(false); cu(t); }; }

  { // australia map tile with a wombat walking onto the south-east
    const s = K.scene('#bfdbe0', { lp: [3, 10, 6], hemi: 2.0, dir: 1.9, gnd: '#7fa8b0', ext: 6 }), sea = K.mesh(new T.PlaneGeometry(40, 40, 20, 20), '#8fc1c9', { j: 0.05, cast: false }); sea.rotation.x = -PI / 2; s.add(sea);
    const pts = [[113.5, -22], [114, -26], [115, -34], [118, -35], [123.5, -33.9], [129, -31.6], [131, -31.5], [135, -34.8], [138, -35.6], [140, -38], [144, -38.3], [146.5, -39], [150, -37.5], [153.5, -28], [153, -25], [150, -22], [146, -19], [145.4, -14.5], [142.5, -10.7], [141.5, -13], [141.5, -16.5], [139.5, -17.5], [136.8, -15.9], [136.5, -12.3], [132.5, -11.5], [130, -13], [129, -15], [126, -14], [122.5, -17], [121, -19.5], [117, -20.6]];
    const map = (lo, la) => [(lo - 133) / 6.5, (la + 26) / 6.5], sh = new T.Shape(pts.map(([a, b]) => new T.Vector2(...map(a, b))));
    const mk = (shape, seed) => { const g = new T.ExtrudeGeometry(shape, { depth: 0.35, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 1 }); g.rotateX(-PI / 2); return K.mesh(g, '#d6884f', { j: 0.1, seed, fn: (x, y, z) => (y > 0.3 ? (z < -1.5 ? '#c96f42' : x > 3 && z > -1 ? '#8fae7f' : '#d8925a') : '#b86640') }); };
    s.add(mk(sh, 3)); const tas = new T.Shape([[144.6, -40.7], [148.3, -40.9], [148, -43.2], [146.8, -43.6], [145.2, -42.2]].map(([a, b]) => new T.Vector2(...map(a, b)))); s.add(mk(tas, 4));
    const wb = wombat({ seed: 9 }); wb.g.scale.setScalar(0.42); s.add(wb.g); const pin = K.grp(null, K.cyl(0.03, 0.03, 0.8, 5, '#f3e6cf', [0, 0.4, 0]), K.ico(0.16, 1, '#e2603a', { p: [0, 0.85, 0] })); s.add(pin);
    const [ex, ey] = map(146, -36.5);
    S.oz = { s, u(t) { const a = CUT.oz, k = t - a; wb.g.position.set(ex + 0.6 - k * 0.35, 0.48, -ey + 0.25); wb.g.rotation.y = -PI / 2 - 0.4; wb.set({ t, walk: t * 2, lid: blink(t) }); const pk = pop(t, a + 0.25); pin.scale.setScalar(Math.max(0.001, pk) * 1.8); pin.position.set(ex - 0.2, 0.45, -ey - 0.1);
      look([0.2 + k * 0.4, 13.5 - k * 1.5, 4.2 - k * 0.3], [0.2 + k * 0.5, 0, 0.3 + k * 0.3], 42, 0.03); } }; }

  // 8-10. rear view: square butt? nope, round. look back at you
  { const s = outback({ sky: '#f1ceac', trees: [[-3, -7, 1.3], [3.5, -9, 1.2], [8, -13, 1.4]] }), wb = wombat({ seed: 11 }); wb.g.scale.setScalar(1.3); s.add(wb.g);
    const ring = new T.Mesh(new T.TorusGeometry(0.62, 0.05, 5, 22), K.basic('#ffd92e')); s.add(ring); const qm = K.grp(null, (() => { const m = new T.Mesh(new T.TorusGeometry(0.22, 0.07, 5, 10, PI * 1.3), K.basic('#ffffff')); m.rotation.z = -0.5; m.position.y = 0.25; return m; })(), K.box(0.13, 0.22, 0.12, '#ffffff', [0.0, -0.08, 0]), K.box(0.13, 0.13, 0.12, '#ffffff', [0, -0.35, 0])); s.add(qm);
    const sq = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1.1, 1.0, 0.05)), new T.LineBasicMaterial({ color: '#e2603a' })); s.add(sq);
    S.rear = { s, u(t) { const a = CUT.rear, k = t - a; wb.g.position.set(0, 0, 0); wb.g.rotation.y = 0.15 * sin(t * 2); wb.set({ t, walk: t * 1.2, lid: blink(t) }); ring.visible = false; sq.visible = true; sq.position.set(0, 0.78, -1.45); sq.rotation.z = 0.1 * sin(t * 4); sq.material.opacity = 1;
      qm.visible = false; qm.position.set(0.0, 2.0 + 0.05 * sin(t * 5), -1.0); qm.scale.setScalar(Math.max(0.001, pop(t, a + 0.2))); qm.rotation.y = 0.3 * sin(t * 2); look([0.8 * sin(k * 0.7), 1.5, -5.4 + k * 0.25], [0, 0.95, 0], 40); } };
    S.round = { s, u(t) { const a = CUT.round, k = t - a, rk = O(t, w(4, 'round') - 0.1, w(4, 'round') + 0.3); wb.g.position.set(0, 0, 0); wb.g.rotation.y = 0; wb.set({ t, lid: blink(t, 2) }); wb.body.rotation.z = 0.12 * sin(t * 7); qm.visible = false; sq.visible = rk < 0.5 && Math.floor(t * 8) % 2 === 0; sq.position.set(0, 0.78, -1.45);
      ring.visible = rk > 0; ring.scale.setScalar(Math.max(0.001, rk)); ring.position.set(0, 0.8, -1.32); ring.rotation.z = t; look([0.3 * sin(k), 1.0, -3.6 + k * 0.2], [0, 0.78, 0], 40); } };
    S.yours = { s, u(t) { const a = CUT.yours, k = t - a, tw = O(t, a, a + 0.45); wb.g.position.set(0, 0, 0); wb.g.rotation.y = L(0, -2.5, tw); wb.set({ t, hy: L(0, -0.4, tw), hx: -0.1, lid: blink(t + 1.3), browUp: 1, hz: 0.1 * sin(t * 3) }); wb.body.rotation.z = 0.05 * sin(t * 5); ring.visible = tw < 0.4; ring.scale.setScalar(1); ring.position.set(0, 0.8, -1.32); ring.rotation.z = t; qm.visible = false; sq.visible = false;
      look([-1.1 - k * 0.2, 1.7, -5.4 + k * 0.3], [0.1, 0.95, 0], 40, 0.03); } }; }

  ext.rear = (ctx, t) => big(ctx, '?', 540, 380, 300, '#ffffff', pop(t, CUT.rear + 0.2, 0.3) * (1 + 0.04 * sin(t * 6)));
  // 11. x-ray: see-through wombat with a coiled gut
  const gutCurve = (() => { const p = []; for (let i = 0; i <= 160; i++) { const u = i / 160, an = u * PI * 2 * 6.5; p.push(new T.Vector3(sin(an) * 0.3, 0.6 + cos(an) * 0.22, 0.55 - u * 1.35)); } return new T.CatmullRomCurve3(p); })();
  { const s = K.scene('#2f3b45', { lp: [3, 8, 6], hemi: 1.6, dir: 1.5, sky: '#e9f2f4', gnd: '#53606b', ext: 5 }), wb = wombat({ seed: 13 }); wb.g.scale.setScalar(1.6); s.add(wb.g);
    const xm = new T.MeshLambertMaterial({ color: '#dff1f6', emissive: '#3c5662', transparent: true, opacity: 0.42, depthWrite: false, flatShading: true }); wb.g.traverse((m) => { if (m.isMesh) { m.material = xm; m.castShadow = false; } });
    const gut = K.mesh(new T.TubeGeometry(gutCurve, 320, 0.06, 6, false), '#e48a7e', { j: 0.08, fn: (x, y, z) => (z < -0.7 ? '#b9714f' : null) }); gut.scale.setScalar(1.6); s.add(gut);
    const grid = new T.GridHelper(30, 30, '#4e5d69', '#41505c'); s.add(grid);
    S.xray = { s, u(t) { const a = CUT.xray, k = t - a; wb.set({ t, lid: blink(t) }); gut.rotation.y = 0; const pu = 1 + 0.03 * sin(t * 8); gut.scale.set(1.6 * pu, 1.6, 1.6 * pu); look([5.6 - k * 0.35, 1.7, 0.6 - k * 0.2], [0, 1.0, -0.1], 40, 0.02); } }; }

  // 12. ten times its body: the gut laid out straight, camera pans along it
  { const s = outback({ sky: '#f4e2bd', trees: [[-3.5, -4, 1.1], [3.5, -10, 1.3], [-4, -16, 1.2], [4, -22, 1.3]], flat: 26, rocks: [[2.4, -7, 0.6]], tufts: [[-1.4, -2], [1.5, -5], [-1.6, -9], [1.6, -13], [-1.5, -18]] }), wb = wombat({ seed: 15 }); s.add(wb.g);
    const LEN = 20, gut = K.cyl(0.26, 0.26, LEN, 8, '#e48a7e', [0, 0, 0], { fn: (x, y) => (Math.abs((y * 1.3) % 1) < 0.08 ? '#c96d66' : null) }); gut.rotation.x = PI / 2; s.add(gut); const marks = [];
    for (let i = 0; i < 10; i++) { const m = K.grp(null, K.box(0.06, 0.5, 0.06, '#f6efe2', [0, 0.25, 0])); s.add(m); marks.push(m); }
    S.long = { s, u(t) { const a = CUT.long, k = t - a, d = CUT.weeks - a, x0 = 1.05, u = E(t, a + 0.15, CUT.weeks - 0.1); wb.g.position.set(0, 0, 0); wb.g.rotation.y = 0.25 * sin(t * 1.5); wb.set({ t, lid: blink(t), hy: 0.2 * sin(t * 2), browUp: 1 });
      gut.position.set(0, 0.26, -x0 - LEN / 2); marks.forEach((m, i) => { const x = x0 + (i + 1) * 2.0; m.position.set(0.5, 0.1, -x); m.scale.setScalar(Math.max(0.001, pop(t, a + 0.25 + i * (d - 0.6) / 10))); });
      look([1.6 - 0.4 * u, L(2.6, 4.4, u), L(5.4, 5.6, u)], [0, L(0.5, 0, u), L(-2.5, -9, u)], 40, -0.02); } };
    ext.long = (ctx, t) => { const a = CUT.long; marksLbl(ctx, t, a); const tn = w(6, 'ten') - 0.08; if (t > tn) big(ctx, '10×', 540, 360, 210, '#ffd92e', 0.4 + 0.6 * pop(t, tn, 0.25)); };
    const d = () => CUT.weeks - CUT.long; function marksLbl(ctx, t, a) { for (let i = 0; i < 10; i++) { const tt = a + 0.25 + i * (d() - 0.6) / 10; if (t < tt || (i > 5 && i < 9)) continue; const [x, y] = proj(0.5, 0.95, -(1.05 + (i + 1) * 2.0)); if (x < 40 || x > W - 40 || y < 200) continue; ctx.save(); ctx.font = font(Math.max(72, 120 - i * 7)); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 14; ctx.strokeStyle = '#231a22'; const sc = pop(t, tt, 0.2); ctx.translate(x, y); ctx.scale(sc, sc); ctx.strokeText(String(i + 1), 0, 0); ctx.fillStyle = '#ffffff'; ctx.fillText(String(i + 1), 0, 0); ctx.restore(); } } }

  // 13-14. two weeks inside: a cutaway tube, a lump creeping through and drying out
  { const s = K.scene('#f0cfc4', { lp: [2, 8, 7], hemi: 1.9, dir: 1.8, sky: '#fff1ea', gnd: '#b77a78', ext: 5 }), LEN = 14;
    const tg = new T.CylinderGeometry(1.1, 1.1, LEN, 14, 14, true, PI * 0.5, PI); const tube = K.mesh(tg, '#e8968a', { j: 0.1, mat: new T.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: T.DoubleSide }), fn: (x, y) => (Math.abs((y * 0.9) % 1) < 0.18 ? '#cf7a74' : null) }); tube.rotation.z = PI / 2; s.add(tube);
    const rim = K.box(LEN, 0.12, 0.2, '#f6b6a8', [0, -0.02, 1.1]); s.add(rim); const lumpG = new T.IcosahedronGeometry(0.62, 1); const lump = K.mesh(lumpG, '#7b5a2e', { j: 0.12, seed: 4 }); s.add(lump); const lc = lump.geometry.attributes.color.array.slice();
    const drops = []; for (let i = 0; i < 14; i++) { const m = K.ico(0.06, 1, '#bfe6f0', { cast: false }); s.add(m); drops.push(m); } const cracks = []; for (let i = 0; i < 5; i++) { const c = K.box(0.4, 0.03, 0.03, '#2d1c10', [0, 0, 0]); s.add(c); cracks.push(c); }
    const sun = K.grp(null, K.ico(0.6, 1, '#ffcf5a', { cast: false })); for (let i = 0; i < 8; i++) { const r = K.mesh(new T.ConeGeometry(0.12, 0.45, 4), '#ffb84a', { cast: false }); const an = i / 8 * PI * 2; r.position.set(cos(an) * 0.95, sin(an) * 0.95, 0); r.rotation.z = an - PI / 2; sun.add(r); } s.add(sun);
    const setDry = (k) => { const ca = lump.geometry.attributes.color, a2 = ca.array; for (let i = 0; i < a2.length; i += 3) { a2[i] = L(lc[i], lc[i] * 1.35 + 0.05, k); a2[i + 1] = L(lc[i + 1], lc[i + 1] * 1.25 + 0.03, k); a2[i + 2] = L(lc[i + 2], lc[i + 2] * 1.1, k); } ca.needsUpdate = true; };
    S.weeks = { s, u(t) { const a = CUT.weeks, k = t - a, u = C01(k / (CUT.dry - a)); setDry(0); lump.position.set(L(-1.6, 1.2, u), -0.5, 0); lump.rotation.set(t * 0.4, t * 0.6, 0); lump.scale.set(1 + 0.06 * sin(t * 6), 1 - 0.05 * sin(t * 6), 1);
      tube.scale.set(1, 1, 1); drops.forEach((m) => (m.visible = false)); cracks.forEach((m) => (m.visible = false)); sun.visible = false; look([L(-1.6, 1.2, u) - 0.3, 0.9, 4.8], [L(-1.6, 1.2, u), -0.45, 0], 40, 0.03); } };
    ext.weeks = (ctx, t) => { const a = CUT.weeks, d0 = w(7, 'two') - 0.05, n = t < d0 ? 1 : Math.min(14, 1 + Math.floor(C01((t - d0) / (CUT.dry - d0 - 0.15)) * 13)); calendar(ctx, n, t); };
    S.dry = { s, u(t) { const a = CUT.dry, k = t - a, u = O(t, a + 0.2, CUT.tunnel - 0.2); setDry(u); lump.position.set(1.2, -0.5 - u * 0.05, 0); lump.rotation.set(t * 0.3, t * 0.4, 0); lump.scale.setScalar(1 - 0.18 * u);
      drops.forEach((m, i) => { const ph = (i / 14 + k * 0.9) % 1; m.visible = u < 0.95; m.position.set(1.2 + cos(i * 2.4) * (0.4 + ph * 0.6), -0.2 + ph * 2.2, sin(i * 2.4) * 0.4 + 0.3); m.scale.setScalar((1 - ph) * (1 - u * 0.7)); });
      cracks.forEach((c, i) => { c.visible = u > 0.35; c.position.set(1.2 + (i - 2) * 0.16, -0.45 + 0.3 + (i % 2) * 0.12, 0.5); c.rotation.set(0.2, 0.3, (i - 2) * 0.5); c.scale.x = C01((u - 0.35 - i * 0.08) * 4); });
      sun.visible = true; sun.position.set(2.9, 2.5, -0.8); sun.rotation.z = t * 0.8; sun.scale.setScalar(1 + 0.05 * sin(t * 6)); look([1.6 - k * 0.15, 0.8, 4.4 - k * 0.4], [1.3, -0.35, 0], 40, -0.03); } }; }

  // 15. inside the gut near the end: a tunnel of stiff and stretchy bands
  { const s = K.scene('#3b2328', { lp: [0, 3, 6], hemi: 2.2, dir: 1.2, sky: '#ffe7de', gnd: '#6b3e44', ext: 4 }); const bands = [];
    for (let i = 0; i < 30; i++) { const st = Math.floor(i / 2) % 2 === 0; const g = new T.CylinderGeometry(1.4, 1.4, 1.0, 12, 1, true); const m = K.mesh(g, st ? '#9aa8bb' : '#e7928b', { j: 0.12, seed: i + 1, mat: new T.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: T.BackSide }) }); m.rotation.x = PI / 2; m.position.z = -i * 1.0; s.add(m); bands.push(m); }
    const lump = K.ico(0.6, 1, '#7b5a2e', { seed: 8, s: [1, 0.85, 1.1] }); s.add(lump); const lt = new T.PointLight('#ffd7b0', 18, 14); s.add(lt);
    S.tunnel = { s, u(t) { const a = CUT.tunnel, k = t - a; bands.forEach((m, i) => { const sq = 1 + 0.07 * sin(t * 5 - i * 0.7) * (Math.floor(i / 2) % 2 ? 1.6 : 0.6); m.scale.set(sq, 1, sq); }); const z = -2 - k * 2.0; lump.position.set(0.05 * sin(t * 3), -0.75, z - 4.5); lump.rotation.set(0.1 * sin(t * 2), t * 0.3, 0.1);
      lt.position.set(0, 0.3, z + 0.5); look([0.25 * sin(k * 1.3), 0.15, z], [0, -0.3, z - 6], 58, 0.15 * sin(k * 0.9)); } }; }

  // 16-18. cross-section: stiff vs stretchy wall squeezes a round lump into a cube
  { const s = K.scene('#f2d6c8', { lp: [2, 5, 9], hemi: 2.0, dir: 1.6, sky: '#fff4ee', gnd: '#c48d86', ext: 5 }), N = 16, segs = [];
    for (let i = 0; i < N; i++) { const st = Math.floor((i + 2) / 4) % 2 === 0; const m = K.box(0.62, 0.55, 2.2, st ? '#93a3b6' : '#e7928b', [0, 0, 0], { j: 0.06, seed: i + 3 }); m.userData.st = st; s.add(m); segs.push(m); }
    const lump = (() => { const g = new T.BoxGeometry(1.2, 1.2, 1.2, 5, 5, 5); const m = K.mesh(g, '#7a5432', { j: 0.1, seed: 2, fn: (x, y) => (y > 0.3 ? POOD : null) }); const p = m.geometry.attributes.position; m.userData.base = p.array.slice(); return m; })(); s.add(lump);
    const morph = (k) => { const p = lump.geometry.attributes.position, b = lump.userData.base; for (let i = 0; i < p.count; i++) { const x = b[i * 3], y = b[i * 3 + 1], z = b[i * 3 + 2], l = Math.hypot(x, y, z) || 1, rr = 0.66; p.setXYZ(i, L(x / l * rr, x * 0.95, k), L(y / l * rr, y * 0.95, k), L(z / l * rr, z * 0.95, k)); } p.needsUpdate = true; };
    const flash = new T.Mesh(new T.RingGeometry(0.2, 0.5, 24), K.basic('#fff6c8', { transparent: true, opacity: 0.9 })); s.add(flash); const bits = []; for (let i = 0; i < 12; i++) { const m = K.ico(0.06, 0, '#ffd92e', { cast: false }); s.add(m); bits.push(m); }
    const place = (sq, t) => { segs.forEach((m, i) => { const an = i / N * PI * 2 + PI / N, st = m.userData.st, wob = 0.04 * sin(t * 6 + i); const r0 = 1.55, push = st ? sq * 0.42 : sq * 0.12; const r = r0 - push + wob; m.position.set(cos(an) * r, sin(an) * r, 0); m.rotation.set(0, 0, an); m.scale.set(1, 1 + (st ? 0 : sq * 0.25), 1); }); };
    S.ring = { s, u(t) { const a = CUT.ring, k = t - a; place(0.15 * (0.5 + 0.5 * sin(t * 4)), t); morph(0); lump.rotation.set(0.3, t * 0.5, 0); flash.visible = false; bits.forEach((b) => (b.visible = false)); look([0.5 * sin(k * 0.6), 0.3, 6.4 - k * 0.3], [0, 0, 0], 40, 0.02 * sin(t)); } };
    ext.ring = (ctx, t) => { const t1 = w(10, 'stiff') - 0.1, t2 = w(10, 'stretchy') - 0.1; tag(ctx, 'STIFF', 280, 330, '#93a3b6', pop(t, t1), [proj(0, 1.6, 0)]); tag(ctx, 'STRETCHY', 720, 500, '#e7928b', pop(t, t2), [proj(cos(PI / 4) * 1.6, sin(PI / 4) * 1.6, 0)]); };
    S.squeeze = { s, u(t) { const a = CUT.squeeze, k = t - a, bm = w(11, 'boom') - 0.05, sq = E(t, a + 0.2, bm) * (1 + 0.25 * bump(t, bm, 0.25)); place(sq, t); morph(E(t, a + 0.3, bm + 0.05)); lump.rotation.set(0.3 * (1 - sq), t * 0.5 * (1 - sq * 0.7), 0); const fk = C01((t - bm) / 0.35); flash.visible = t > bm && fk < 1; flash.scale.setScalar(1 + fk * 6); flash.material.opacity = 0.9 * (1 - fk); flash.position.z = 0.7;
      bits.forEach((b, i) => { b.visible = t > bm; const an = i / 12 * PI * 2, u = C01((t - bm) / 0.6); b.position.set(cos(an) * (0.7 + u * 2.4), sin(an) * (0.7 + u * 2.4), 0.8); b.scale.setScalar(1 - u); });
      const pn = bump(t, bm, 0.3); look([0.3 * sin(k), 0.25, 6.2 - k * 0.6 - pn * 0.8], [0, 0, 0], 40, pn * 0.05); } };
    S.corners = { s, u(t) { const a = CUT.corners, k = t - a; place(0.35, t); morph(1); segs.forEach((m) => (m.visible = true)); lump.rotation.set(0.6 + k * 0.6, 0.7 + k * 1.2, 0.2); flash.visible = false; bits.forEach((b, i) => { b.visible = true; const an = i / 12 * PI * 2 + k; b.position.set(cos(an) * 1.0, sin(an) * 1.0, 0.9); b.scale.setScalar(0.7 + 0.3 * sin(t * 9 + i)); }); look([0.4, 0.5, L(5.2, 5.8, O(t, a, a + 1))], [0, 0, 0], 40, -0.04); } }; }

  // 19. Ig Nobel: a scientist lifts a trophy with a cube on top
  { const s = K.scene('#7e5866', { lp: [2, 9, 8], hemi: 1.8, dir: 2.1, sky: '#fff1df', gnd: '#5b3b46', ext: 6 }), fl = K.tiles(16, 10, 1.0, ['#b77a4b', '#a96f43', '#c2865a'], '#8a5a36'); fl.rotation.x = -PI / 2; fl.position.z = 1; s.add(fl);
    for (let i = 0; i < 9; i++) s.add(K.box(1.3, 9, 0.4, i % 2 ? '#8a5f6f' : '#9a6c7c', [-5.6 + i * 1.4, 4.5, -3 + (i % 2) * 0.25]));
    const h = K.person({ robe: '#f4f1ea', robeD: '#cfc9bd' }); h.g.scale.setScalar(0.92); s.add(h.g);
    const tro = K.grp(null, K.cyl(0.3, 0.18, 0.18, 8, '#7a4a2c', [0, 0.09, 0]), K.cyl(0.07, 0.07, 0.4, 6, '#e3b657', [0, 0.38, 0]), K.cyl(0.42, 0.18, 0.55, 9, '#e9be4e', [0, 0.82, 0])); const tc = cube(0.36, 4); tc.position.set(0, 1.3, 0); tro.add(tc); tro.scale.setScalar(1.35); s.add(tro);
    const conf = new T.InstancedMesh(new T.BoxGeometry(0.09, 0.05, 0.01), new T.MeshBasicMaterial(), 90), cm = new T.Matrix4(), r = H.rng(5), CD = []; const cols = ['#ffd92e', '#e2603a', '#8fb3a0', '#f4f1ea', '#7fb0d0'];
    for (let i = 0; i < 90; i++) { CD.push([r.range(-3, 3), r(), r.range(-1, 2), r() * 6]); conf.setColorAt(i, new T.Color(cols[i % 5])); } conf.frustumCulled = false; s.add(conf);
    S.prize = { s, u(t) { const a = CUT.prize, k = t - a, up = O(t, w(12, 'prize') - 0.4, w(12, 'prize') + 0.1); h.g.position.set(-0.3, 0, 0); h.g.rotation.y = 0.15; h.set({ hx: -0.1 - 0.15 * up, mouth: 0.15 + 0.5 * up, lid: blink(t, 2), arms: [[0.05 * sin(t * 3), -0.1, -0.2, 0], [0, L(0.25, 2.75, up), 0, L(-0.2, 0.3, up)]] });
      const hand = new T.Vector3(); h.arms[1].userData.low.children[3].getWorldPosition(hand); tro.position.set(hand.x, hand.y + 0.05, hand.z + 0.05); tro.rotation.z = 0.08 * sin(t * 5);
      CD.forEach((d, i) => { const u = (d[1] + (t - a) * 0.35) % 1; cm.makeRotationFromEuler(new T.Euler(t * 3 + d[3], t * 2 + i, 0)); cm.setPosition(d[0] + 0.2 * sin(t * 2 + i), t > w(12, 'prize') - 0.2 ? 6 - u * 6.5 : -9, d[2]); conf.setMatrixAt(i, cm); }); conf.instanceMatrix.needsUpdate = true;
      look([0.6 + 0.3 * sin(k * 0.7), 3.2, 10.2 - k * 0.35], [0, 3.5, 0], 40); } };
    ext.prize = (ctx, t) => { const tp = w(12, 'prize') - 0.1; if (t > tp) { big(ctx, '2019', 540, 300, 120, '#ffd92e', pop(t, tp, 0.25)); big(ctx, 'THE JOKE NOBEL', 540, 430, 84, '#ffffff', pop(t, tp + 0.15, 0.25)); } }; }

  // 20. but why cubes? wombat stares at one cube, head tilt
  { const s = outback({ sky: '#f6dcae', trees: [[-3, -6, 1.2], [3, -8, 1.3]] }), wb = wombat({ seed: 17 }); wb.g.scale.setScalar(1.5); s.add(wb.g); const c = cube(0.42, 21); s.add(c);
    S.why = { s, u(t) { const a = CUT.why, k = t - a; wb.g.position.set(0, 0, -0.4); wb.g.rotation.y = 0.35; wb.set({ t, hz: 0.45 * O(t, a + 0.15, a + 0.4), hx: 0.3, lid: blink(t), brow: 0.4, browUp: 0.5 }); c.position.set(0.55, 0.19, 1.5); c.rotation.y = 0.4; look([1.4, 1.3, 5.2 - k * 0.4], [0.3, 0.8, 0.6], 40); } }; }

  // 21. can't see very well: a blurry view of the bush
  { const s = outback({ sky: '#f2e4c7', trees: [[-2.5, -5, 1.2], [2.5, -7, 1.3], [-6, -10, 1.4]], rocks: [[0.5, -2.5, 1.1]] }), wb = wombat({ seed: 19 }); wb.g.scale.setScalar(1.1); s.add(wb.g);
    S.blur = { s, u(t) { const a = CUT.blur, k = t - a; wb.g.position.set(1.2, 0, -2.6); wb.g.rotation.y = -0.6; wb.set({ t, walk: t * 1.5, lid: blink(t) }); look([0.3 * sin(t * 1.7), 0.6 + 0.08 * sin(t * 3.4), 3.6], [0.4 * sin(t * 0.9), 0.7, -2], 44, 0.06 * sin(t * 1.3)); }, blur: (t) => 16 * (1 - 0.35 * O(t, CUT.blur + 0.6, CUT.blur + 1.0) * bump(t, CUT.blur + 0.6, 0.8)) }; }

  // 22. they talk by smell: nose close-up, scent drifting in from a cube
  { const s = outback({ sky: '#f5d9b4', rocks: [[2.5, -1, 0.7]] }), wb = wombat({ seed: 21 }); wb.g.scale.setScalar(1.6); s.add(wb.g); const c = cube(0.4, 31); s.add(c); const puffs = []; for (let i = 0; i < 16; i++) { const m = K.ico(0.09, 1, '#f3ead9', { cast: false, mat: new T.MeshLambertMaterial({ color: '#f3ead9', transparent: true, opacity: 0.8, flatShading: true }) }); s.add(m); puffs.push(m); }
    S.smell = { s, u(t) { const a = CUT.smell, k = t - a; wb.g.position.set(-0.5, 0, 0); wb.g.rotation.y = 0.55; const sn = Math.max(0, sin(t * 14)); wb.set({ t, sniff: sn, lid: 0.3, hy: 0.15, hx: 0.15, ny: 0.02 * sn }); c.position.set(1.8, 0.19, 1.6); const nz = new T.Vector3(); wb.nose.getWorldPosition(nz);
      puffs.forEach((m, i) => { const u = (i / 16 + k * 0.7) % 1; m.position.set(L(1.8, nz.x, u) + 0.12 * sin(u * 12 + i), L(0.45, nz.y, u) + 0.25 * sin(u * PI), L(1.6, nz.z, u)); m.scale.setScalar(sin(u * PI) * 1.3); });
      look([1.2 + k * 0.1, 1.5, 4.6 - k * 0.3], [0.6, 0.85, 0.9], 40); } }; }

  // 23-24. poop on a rock like a little note; a second wombat reads it
  { const s = outback({ sky: '#f7e1bd', rocks: [], trees: [[-4, -7, 1.3], [4, -9, 1.2]], tufts: [[-2.5, 1.8], [2.8, 2.2], [-3.4, -1.5]] }), rk = rock([0, 0, 0], [1.6, 0.7, 1.3], 14); s.add(rk); const lg = K.cyl(0.35, 0.35, 3.5, 8, '#8d6a4a', [2.6, 0.3, -1.2], { fn: (x, y) => (Math.abs(y) > 1.7 ? '#c9a27a' : null) }); lg.rotation.z = PI / 2; lg.rotation.y = 0.4; s.add(lg);
    const a1 = wombat({ seed: 23 }), a2 = wombat({ seed: 25 }); a1.g.scale.setScalar(0.85); a2.g.scale.setScalar(0.85); s.add(a1.g, a2.g); const c = cube(0.3, 41), c2 = cube(0.28, 43); s.add(c, c2); c2.position.set(2.5, 0.78, -1.1);
    const note = K.grp(null, K.box(0.6, 0.42, 0.03, '#fffaf0', [0, 0, 0], { cast: false }), K.box(0.42, 0.04, 0.035, '#8a7a6a', [0, 0.08, 0]), K.box(0.34, 0.04, 0.035, '#8a7a6a', [-0.04, -0.02, 0]), K.box(0.4, 0.04, 0.035, '#8a7a6a', [0, -0.12, 0])); s.add(note); const hrt = K.heart('#e2603a', 0.35); s.add(hrt);
    S.note = { s, u(t) { const a = CUT.note, k = t - a, dp = w(15, 'rocks') - 0.05; a1.g.position.set(0.0, 0.62, -0.25); a1.g.rotation.y = 0.9; a1.set({ t, lid: blink(t), hy: -0.2 }); a1.g.rotation.z = 0; a2.g.visible = false; const cu = C01((t - dp) / 0.35); c.position.set(-0.6, cu < 1 ? L(1.1, 0.85, cu) : 0.85, -0.65); c.visible = t > dp - 0.1; note.visible = false; hrt.visible = false;
      look([0.3 + 0.4 * sin(k * 0.6), 2.3, 5.0 - k * 0.3], [0.4, 0.8, -0.4], 40); } };
    S.note2 = { s, u(t) { const a = CUT.note2, k = t - a; a1.g.position.set(0.0, 0.62, -0.25); a1.g.rotation.y = 0.9; a1.set({ t, lid: blink(t), hy: -0.2 }); a2.g.visible = true; const ar = O(t, a - 0.2, a + 0.6); a2.g.position.set(L(-3.2, -1.55, ar), 0, L(1.2, 0.2, ar)); a2.g.rotation.y = 1.1; a2.set({ t, walk: ar < 1 ? t * 2 : null, sniff: ar >= 1 ? Math.max(0, sin(t * 14)) : 0, hx: 0.25 * ar, lid: blink(t, 2) });
      c.visible = true; c.position.set(-0.6, 0.85, -0.65); const np = pop(t, w(15, 'note') - 0.08); note.visible = np > 0; note.scale.setScalar(Math.max(0.001, np)); note.position.set(-0.6, 1.55 + 0.05 * sin(t * 4), -0.6); note.rotation.set(0, 0.3 * sin(t * 2), 0.08 * sin(t * 3)); hrt.visible = np > 0.5; hrt.position.set(-0.2, 2.0 + 0.05 * sin(t * 5), -0.6); hrt.rotation.y = t * 2;
      look([-0.9, 2.1, 5.2 - k * 0.25], [-0.8, 1.05, -0.3], 40, 0.02); } }; }

  // 25. and a cube doesn't roll away: ball vs cube on a log
  { const s = outback({ sky: '#f4d7aa', rocks: [], tufts: [[-2, 1.5], [2.4, 1.8]] }), lg = K.cyl(0.55, 0.55, 5, 10, '#8d6a4a', [0, 0.55, 0], { fn: (x, y) => (Math.abs(y) > 2.4 ? '#c9a27a' : Math.abs((x * 4) % 1) < 0.2 ? '#6f5038' : null) }); lg.rotation.z = PI / 2; s.add(lg);
    const ball = K.ico(0.22, 1, POO, { seed: 8 }); s.add(ball); const c = cube(0.4, 51); s.add(c); const X = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(0.01, 0.01, 0.01)), new T.LineBasicMaterial());
    S.roll = { s, u(t) { const a = CUT.roll, k = t - a, rs = w(16, 'roll') - 0.25, u = C01((t - rs) / 0.9);
      const an = L(0.15, 1.9, u * u); const R0 = 0.55 + 0.22; ball.position.set(-0.35, u < 0.75 ? 0.55 + cos(an) * R0 : 0.55 + cos(an) * R0 - (u - 0.75) * 3, u < 0.75 ? sin(an) * R0 : sin(an) * R0 + (u - 0.75) * 2); ball.rotation.x = an * 3; ball.visible = ball.position.y > -0.5;
      c.position.set(0.38, 0.55 + 0.55 + 0.19, 0.05); c.rotation.set(0.04 * bump(t, rs, 0.4) * sin(t * 30), 0.3, 0); look([0.0, 1.7, 4.4 - k * 0.25], [0, 0.9, 0.3], 40); } }; }

  // ---------------- 2D overlays ----------------
  const font = (s) => `700 ${s}px "Fredoka"`;
  function big(ctx, s, x, y, size, col, sc = 1) { if (sc <= 0) return; ctx.save(); ctx.font = font(size); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.translate(x, y); ctx.rotate(-0.03); ctx.scale(sc, sc); ctx.lineWidth = size * 0.2; ctx.strokeStyle = '#231a22'; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); }
  function tag(ctx, s, x, y, col, sc, pts) { if (sc <= 0) return; ctx.save(); pts.forEach(([px, py]) => { ctx.strokeStyle = '#231a22'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x, y + 40); ctx.lineTo(L(x, px, sc), L(y + 40, py, sc)); ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke(); }); ctx.font = font(100); const tw = ctx.measureText(s).width + 60; ctx.translate(x, y); ctx.scale(sc, sc); ctx.fillStyle = col; ctx.strokeStyle = '#231a22'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-tw / 2, -64, tw, 128, 34); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#231a22'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 4); ctx.restore(); }
  function calendar(ctx, n, t) { ctx.save(); ctx.translate(540, 360); ctx.rotate(-0.04 + 0.01 * sin(t * 5)); ctx.fillStyle = '#fffaf0'; ctx.strokeStyle = '#231a22'; ctx.lineWidth = 9; ctx.beginPath(); ctx.roundRect(-190, -150, 380, 300, 30); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e2603a'; ctx.beginPath(); ctx.roundRect(-190, -150, 380, 92, [30, 30, 0, 0]); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fffaf0'; ctx.font = font(62); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('DAY', 0, -102); ctx.fillStyle = '#231a22'; ctx.font = font(150); const fl = (t * 7) % 1; ctx.fillText(String(n), 0, 50); ctx.restore(); }
  function hook(ctx, t) { if (t >= CUT.macro + 0.0 && t > 1.5) return; if (t >= 1.5) return; ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.translate(540, 330); ctx.rotate(-0.035 + 0.008 * sin(t * 9)); const z = 1 + 0.015 * sin(t * 6); ctx.scale(z, z); [['NOT DICE.', -82, 128, '#ffffff'], ['100% REAL', 70, 168, '#ffd92e']].forEach(([s, y, sz, c]) => { ctx.font = font(sz); ctx.lineWidth = 32; ctx.strokeStyle = '#231a22'; ctx.strokeText(s, 0, y); ctx.fillStyle = c; ctx.fillText(s, 0, y); }); ctx.restore(); }

  // ---------------- captions ----------------
  const CAPS = (() => { const out = []; P.forEach((p) => { const tx = p.t.split(/\s+/); let g = []; const flush = (j) => { if (g.length) out.push({ s: g[0][1], e: j + 1 < p.w.length ? p.w[j + 1][1] : p.e + 0.2, grp: g }); g = []; }; tx.forEach((s, j) => { g.push([s.replace(/[.,:!]/g, ''), p.w[j][1]]); if (g.length === 3 || /[.,:?!]$/.test(s)) flush(j); }); flush(tx.length - 1); }); return out; })();
  const CUTS = Object.values(CUT), capY = 1500;
  function captions(ctx, t) {
    if (t < 1.5) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c) return;
    const size = 98; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 120) / total), k = 0.86 + 0.14 * pop(t, c.s - 0.05, 0.17);
    ctx.translate(540, capY); ctx.scale(sc * k, sc * k); let x = -total / 2; words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.lineJoin = 'round'; ctx.lineWidth = 22; ctx.strokeStyle = '#231a22'; ctx.strokeText(s, x, 0); ctx.fillStyle = cur ? '#ffd92e' : '#ffffff'; ctx.globalAlpha = on ? 1 : 0.6; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; }); ctx.restore();
  }
  let VG = null;
  function explainer(ctx, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1]) i++; const n = ORDER[i][0], sc = S[n]; sc.u(t); R.render(sc.s, cam);
    const bl = sc.blur ? sc.blur(t) : 0; if (bl > 0.5) { ctx.save(); ctx.filter = `blur(${bl.toFixed(1)}px)`; ctx.drawImage(R.domElement, -30, -30, Wd + 60, Hd + 60); ctx.restore(); } else ctx.drawImage(R.domElement, 0, 0, Wd, Hd);
    if (!VG) { VG = H.layer(W, HH); H.vignette(VG.getContext('2d'), W, HH, 0.24, '60,30,20'); } ctx.drawImage(VG, 0, 0);
    if (ext[n]) ext[n](ctx, t); hook(ctx, t); captions(ctx, t);
  }

  // ---------------- sound ----------------
  function scoreSound(k) {
    const plop = (t, g = 0.5, f = 300) => { k.play('pop', Math.max(0, t), { f, gain: g }); k.play('thud', Math.max(0, t) + 0.01, { f: 120, gain: g * 0.7 }); }, step = (t, g = 0.22) => k.play('tock', t, { f: 180, gain: g, minor: true });
    ORDER.slice(1).forEach(([, c]) => k.play('swish', c - 0.05, { dur: 0.14, gain: 0.22, minor: true }));
    plop(0.0, 1.0); plop(0.55, 1.0, 260); k.play('impact', 0.56, { gain: 0.45 }); k.play('ding', w(0, 'cubes') - 0.05, { f: 'E6', gain: 0.35 });
    for (let i = 0; i < 30; i++) k.play('pop', CUT.rain + i * (CUT.meet - CUT.rain - 0.25) / 30, { f: 240 + (i % 5) * 40, gain: 0.25, minor: true }); k.play('success', w(1, 'day') - 0.05, { f: 'C6', gain: 0.35 });
    for (let i = 0; i < 6; i++) step(CUT.meet + 0.1 + i * 0.3); for (let i = 0; i < 6; i++) k.play('boing' in {} ? 'pop' : 'pop', CUT.chub + 0.05 + i * 0.24, { f: 160 + (i % 2) * 60, gain: 0.35, minor: true }); k.play('stamp', CUT.oz + 0.3, { gain: 0.45 }); k.play('sparkle', CUT.proud + 0.15, { n: 5, gain: 0.35 });
    k.play('riser', CUT.rear, { dur: 0.9, gain: 0.25 }); k.play('error', w(4, 'nope') - 0.02, { gain: 0.35 }); k.play('ding', w(4, 'round') - 0.02, { f: 'G5', gain: 0.5 }); k.play('whoosh', CUT.yours + 0.05, { dur: 0.35, gain: 0.35 });
    k.play('shutter', CUT.xray, { gain: 0.45 }); k.tone(CUT.xray + 0.1, { f: 55, type: 'sawtooth', dur: 1.5, gain: 0.06, a: 0.2, hold: 1, filter: 'lowpass', f2: 380 });
    for (let i = 0; i < 10; i++) k.play('blip', CUT.long + 0.25 + i * (CUT.weeks - CUT.long - 0.6) / 10, { f: 500 + i * 40, type: 'triangle', dur: 0.1, gain: 0.35, minor: true }); k.play('impact', w(6, 'ten') - 0.05, { gain: 0.55 });
    for (let i = 0; i < 13; i++) k.play('paper', w(7, 'two') + i * (CUT.dry - w(7, 'two') - 0.15) / 13, { dur: 0.06, gain: 0.25, minor: true });
    k.noise(CUT.dry, { dur: CUT.tunnel - CUT.dry, color: 'pink', filter: 'highpass', f: 3000, gain: 0.05, a: 0.2, hold: 1.2, minor: true }); for (let i = 0; i < 5; i++) k.play('tick', w(8, 'dry') + i * 0.08, { gain: 0.35, minor: true });
    k.noise(CUT.tunnel, { dur: CUT.ring - CUT.tunnel, color: 'brown', filter: 'lowpass', f: 300, gain: 0.18, a: 0.3, hold: 1.8 }); k.play('whoosh', CUT.tunnel + 0.05, { dur: 0.8, gain: 0.3, top: 900 });
    k.play('click', w(10, 'stiff') - 0.08, { gain: 0.5 }); k.play('pop', w(10, 'stretchy') - 0.08, { f: 420, gain: 0.5 });
    k.play('riser', CUT.squeeze + 0.1, { dur: w(11, 'boom') - CUT.squeeze - 0.1, gain: 0.35 }); k.play('impact', w(11, 'boom') - 0.04, { gain: 0.95 }); k.noise(w(11, 'boom'), { dur: 0.7, color: 'brown', filter: 'lowpass', f: 220, gain: 0.5, a: 0.01 }); k.play('sparkle', w(11, 'corners') - 0.05, { n: 6, gain: 0.45 });
    k.play('success', w(12, 'prize') - 0.05, { f: 'G5', gain: 0.5 }); for (let i = 0; i < 8; i++) k.play('pop', w(12, 'prize') + i * 0.11, { f: 700 + (i % 3) * 150, gain: 0.25, minor: true });
    k.play('blip', w(13, 'cubes') - 0.05, { f: 'A5', type: 'triangle', dur: 0.2, gain: 0.5 }); for (let i = 0; i < 4; i++) step(CUT.blur + 0.1 + i * 0.35);
    for (let i = 0; i < 6; i++) k.noise(CUT.smell + 0.1 + i * 0.22, { dur: 0.12, color: 'pink', filter: 'bandpass', f: 2200, q: 1, gain: 0.35, a: 0.01 });
    plop(w(15, 'rocks') - 0.05 + 0.3, 0.7, 280); k.play('paper', w(15, 'note') - 0.08, { dur: 0.25, gain: 0.45 }); k.play('sparkle', w(15, 'note') + 0.05, { n: 4, gain: 0.3 });
    const rs = w(16, 'roll') - 0.25; for (let i = 0; i < 5; i++) k.play('tock', rs + i * 0.14, { f: 260 - i * 20, gain: 0.35 }); k.play('thud', rs + 1.0, { f: 90, gain: 0.5 }); k.play('ding', w(16, 'away') + 0.25, { f: 'C6', gain: 0.4 });
    plop(CUT.end + 1.1, 0.6); plop(CUT.end + 2.4, 0.6, 260); k.play('blip', w(17, 'cubes') + 0.1, { f: 'E5', type: 'triangle', dur: 0.2, gain: 0.4 });
  }
  window.BEATS = ORDER.map(([id, s], i) => ({ id, s, e: i + 1 < ORDER.length ? ORDER[i + 1][1] : DURATION })); window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
