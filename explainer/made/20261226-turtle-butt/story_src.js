// "How Does a Turtle Breathe Through Its Butt?" - low-poly faceted 3D Short for Zorbly AI.
// Fitzroy river palette: jade-teal water, sandstone ochre bed, olive-bronze shell, cream plastron, white-ringed eyes
// (leukops = 'white eye'); frozen pond in slate blue; lab in warm putty and sage. Pure function of t. No neon.
(function () {
  const T = THREE, K = KIT, P = window.PHRASES, W = 1080, HH = 1920, DURATION = P[P.length - 1].e + 1.0, sin = Math.sin, cos = Math.cos, PI = Math.PI;
  const C01 = H.clamp, L = H.lerp, E = (t, a, b) => H.ease.inOut(C01((t - a) / (b - a))), O = (t, a, b) => H.ease.out(C01((t - a) / (b - a))), pop = (t, a, d = 0.22) => (t < a ? 0 : H.ease.back(C01((t - a) / d))), bump = (t, a, d = 0.3) => (t < a || t > a + d ? 0 : sin((t - a) / d * PI));
  const w = (i, word, n = 0) => { const m = P[i].w.filter((q) => q[0] === word)[n]; if (!m) throw new Error('no word ' + word + ' in ' + i); return m[1]; };
  const R = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(W, HH, false); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.outputColorSpace = T.LinearSRGBColorSpace;
  const cam = new T.PerspectiveCamera(40, W / HH, 0.05, 140);
  const look = (p, q, f = 40, roll = 0) => { cam.fov = f; cam.position.set(...p); cam.up.set(sin(roll), cos(roll), 0); cam.lookAt(...q); cam.updateProjectionMatrix(); };
  const proj = (x, y, z) => { const v = new T.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * HH]; };
  const wpos = (o) => { const v = new T.Vector3(); o.getWorldPosition(v); return v; };
  const blink = (t, s = 0) => { const u = (t + 0.9 + s * 0.83) % 2.9; return u < 0.17 ? sin(u / 0.17 * PI) : 0; };

  // ---------------- palette ----------------
  const SHELL = '#7b6b3e', SCUTE = '#8f7d47', SEAM = '#4c4128', RIM = '#9a8650', PLAS = '#e2d6a6', SKIN = '#8a8a5e', SKIND = '#6c6c45', THROAT = '#cfc59a';
  const WATER = '#3d7f78', SAND = ['#c8b07a', '#bda36c', '#d2bc88', '#b39a64'], WEED = ['#5f8a4a', '#729c52', '#4f7a42'];
  const PINK = '#e9a3a0', PINKD = '#c97a7a', RED = '#b8343a';

  // ---------------- the turtle ----------------
  function turtle(o = {}) {
    const g = K.grp(), sd = o.seed || 2, cs = o.shell || SHELL, cu = o.scute || SCUTE, cm = o.seam || SEAM, cr = o.rim || RIM, sk = o.skin || SKIN, skd = o.skinD || SKIND, th = o.throat || THROAT;
    const body = K.grp(); g.add(body);
    // carapace: low dome, scutes by cell, darker seams
    const SC = [[0, -0.55], [0, -0.05], [0, 0.45], [0.45, -0.6], [-0.45, -0.6], [0.5, 0.0], [-0.5, 0.0], [0.42, 0.55], [-0.42, 0.55], [0, 0.9], [0, -0.95], [0.75, -0.35], [-0.75, -0.35], [0.75, 0.35], [-0.75, 0.35]];
    const scute = (x, y, z) => { if (y < 0.12) return cr; let d1 = 9, d2 = 9, k = 0; SC.forEach(([sx, sz], i) => { const d = Math.hypot((x - sx) * 1.1, z - sz); if (d < d1) { d2 = d1; d1 = d; k = i; } else if (d < d2) d2 = d; }); return d2 - d1 < 0.07 ? cm : (k < 3 ? cu : k % 2 ? cs : o.scute2 || '#857245'); };
    const cara = o.xray ? null : K.ico(1, 4, cs, { seed: sd, s: [0.84, 0.44, 1.0], fn: scute, def: (x, y, z) => [x, Math.max(-0.06, y), z] });
    const rim = K.loft([[0, 0.0, -1.02, 0.02, 0.02], [0, 0.0, -0.96, 0.62, 0.06], [0, 0.0, -0.5, 0.86, 0.07], [0, 0.0, 0.2, 0.86, 0.07], [0, 0.0, 0.8, 0.62, 0.06], [0, 0.0, 1.02, 0.03, 0.02]], 14, cr, { seed: sd + 3, ref: new T.Vector3(1, 0, 0), fn: (x, y, z) => (o.stripe && Math.abs(y) < 0.03 ? o.stripe : cr) });
    const plas = K.ico(0.9, 2, PLAS, { seed: sd + 4, s: [0.85, 0.16, 1.02], p: [0, -0.06, 0] });
    if (cara) body.add(cara); body.add(rim, plas);
    // x-ray carapace: see-through glass dome
    let glass = null;
    if (o.xray) { glass = new T.Mesh(new T.IcosahedronGeometry(1, 2), new T.MeshLambertMaterial({ color: cs, transparent: true, opacity: 0.22, flatShading: true, depthWrite: false })); glass.scale.set(0.82, 0.42, 1.0); body.add(glass);
      const eg = new T.LineSegments(new T.EdgesGeometry(glass.geometry, 1), new T.LineBasicMaterial({ color: '#f4ead0', transparent: true, opacity: 0.35 })); eg.scale.copy(glass.scale); body.add(eg); rim.material = glass.material; }
    // neck + head
    const neck = K.grp([0, 0.08, 0.86]); body.add(neck);
    neck.add(K.loft([[0, 0, -0.25, 0.2, 0.17], [0, 0.04, 0.05, 0.17, 0.15], [0, 0.08, 0.3, 0.15, 0.14]], 8, sk, { seed: sd + 5, fn: (x, y) => (y < -0.04 ? th : sk) }));
    const hd = K.grp([0, 0.1, 0.42]); neck.add(hd);
    hd.add(K.ico(0.26, 2, sk, { seed: sd + 6, s: [0.95, 0.78, 1.22], def: (x, y, z) => [x * (z > 0 ? 1 - z * 0.45 : 1), y, z], fn: (x, y, z) => (y < -0.06 ? th : o.headStripe && Math.abs(Math.abs(x) - 0.16) < 0.03 ? o.headStripe : sk) }));
    hd.add(K.box(0.3, 0.02, 0.02, '#3a3424', [0, -0.07, 0.2], { cast: false }));
    const mouth = K.grp([0, -0.08, 0.12]); mouth.add(K.ico(0.17, 1, th, { s: [0.95, 0.28, 1.25], seed: sd + 7 })); hd.add(mouth);
    for (const s of [-1, 1]) hd.add(K.ico(0.018, 0, '#1f1c16', { p: [s * 0.05, 0.03, 0.31], j: 0 }));
    const lids = [], pupils = [], eyes = [];
    for (const s of [-1, 1]) {
      const e = K.grp([s * 0.14, 0.07, 0.1]); e.rotation.y = s * 0.55;
      const white = K.ico(0.095, 2, '#f7f3e6', { j: 0, s: [1, 1, 0.7] }), iris = K.ico(0.07, 2, o.iris || '#e9e6d6', { j: 0, s: [1, 1, 0.55], p: [0, 0, 0.035] }), pup = K.ico(0.05, 2, '#141210', { j: 0, s: [1, 1, 0.4], p: [0, 0, 0.06], shiny: true });
      const ring = new T.Mesh(new T.TorusGeometry(0.093, 0.016, 4, 12), K.basic('#2c2a1e')); ring.position.z = 0.02;
      const hi = new T.Mesh(new T.IcosahedronGeometry(0.016, 1), K.basic('#ffffff')); hi.position.set(0.02, 0.025, 0.085);
      const lid = K.ico(0.1, 1, skd, { s: [1.05, 1, 0.75] }); lid.visible = false;
      e.add(white, iris, pup, ring, hi, lid); hd.add(e); lids.push(lid); pupils.push(pup); eyes.push(e);
    }
    // legs: webbed paddles with claws
    const legs = [];
    [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([s, f], i) => {
      const lg = K.grp([s * 0.62, -0.02, f > 0 ? 0.55 : -0.62]); lg.rotation.y = s * (f > 0 ? 0.5 : 2.3);
      lg.add(K.loft([[0, 0, 0, 0.12, 0.09], [0.0, -0.02, 0.28, 0.1, 0.06], [0, -0.04, 0.5, 0.17, 0.035]], 7, sk, { seed: sd + 10 + i, ref: new T.Vector3(1, 0, 0) }));
      for (let c = 0; c < 4; c++) { const cl = K.mesh(new T.ConeGeometry(0.018, 0.08, 3), '#3d3826'); cl.position.set((c - 1.5) * 0.08, -0.04, 0.56); cl.rotation.x = PI / 2; lg.add(cl); }
      lg.userData = { s, f }; body.add(lg); legs.push(lg);
    });
    // tail + cloaca opening
    const tail = K.grp([0, -0.02, -0.98]); tail.add(K.loft([[0, 0, 0.1, 0.1, 0.08], [0, -0.02, -0.15, 0.07, 0.05], [0, -0.05, -0.36, 0.015, 0.012]], 6, sk, { seed: sd + 20 })); body.add(tail);
    const vent = K.grp([0, -0.07, -0.12]); const ventRing = new T.Mesh(new T.TorusGeometry(0.05, 0.018, 5, 10), K.basic(skd)); const ventHole = K.ico(0.042, 1, '#2a1f1c', { j: 0, s: [1, 0.7, 0.4] }); ventRing.rotation.x = 0.4; vent.add(ventRing, ventHole); tail.add(vent);
    // inner sacs (bursae), shown in x-ray / cutaway shots
    const sacs = K.grp([0, -0.02, -0.72]);
    for (const s of [-1, 1]) { const m = K.ico(0.17, 2, PINK, { seed: 30 + s, s: [0.8, 0.7, 1.25], fn: (x, y, z) => (Math.abs((z * 9 + x * 4) % 1) < 0.2 ? PINKD : PINK) }); m.position.set(s * 0.2, 0, 0.05); m.userData.s = s; sacs.add(m); }
    sacs.add(K.loft([[0, 0, -0.16, 0.05, 0.05], [0, -0.03, -0.32, 0.045, 0.045]], 6, PINKD, {})); sacs.visible = !!o.xray; body.add(sacs);
    const hy0 = hd.position.y;
    return { g, body, hd, neck, legs, tail, vent, sacs, mouth, glass,
      set(q = {}) { const t = q.t || 0, br = sin(t * 2.6) * 0.012;
        body.position.y = (q.bob ?? 1) * 0.03 * sin(t * 1.7); body.rotation.z = 0.02 * sin(t * 1.1) + (q.roll || 0); body.rotation.x = (q.pitch || 0) + 0.015 * sin(t * 1.4);
        neck.scale.z = 1 + (q.neckOut || 0) * 0.6 + br; hd.rotation.set((q.hx || 0) + 0.04 * sin(t * 2.1), (q.hy || 0) + 0.06 * sin(t * 0.9), q.hz || 0, 'YXZ');
        const bl = q.lid ?? blink(t, q.bs || 0); lids.forEach((l) => { l.visible = bl > 0.06; l.scale.set(1.05, Math.max(0.05, bl), 0.75); l.position.y = (1 - bl) * 0.05; });
        pupils.forEach((p) => { p.position.x = (q.lx || 0) * 0.025; p.position.y = (q.ly || 0) * 0.025; p.scale.setScalar(q.wide ? 1.25 : 1); });
        mouth.rotation.x = (q.mouth || 0) * 0.5; mouth.position.y = -0.08 - (q.mouth || 0) * 0.04;
        const sw = q.swim; legs.forEach((l) => { const { s, f } = l.userData, ph = (sw || 0) * PI * 2 + (s * f > 0 ? 0 : PI); l.rotation.x = sw == null ? 0.05 * sin(t * 2 + s) : sin(ph) * 0.55; l.rotation.z = sw == null ? 0 : cos(ph) * 0.25 * s; });
        tail.rotation.y = 0.18 * sin(t * 2.3) + (q.tailY || 0); tail.rotation.x = q.tailX || 0;
        const pump = q.pump == null ? 0 : sin(q.pump * PI * 2); sacs.children.forEach((m) => { if (m.userData.s) m.scale.setScalar(1 + pump * 0.16); }); vent.scale.setScalar(1 + Math.max(0, pump) * 0.35 + (q.ventBig || 0)); } };
  }

  // ---------------- river world ----------------
  function weed(p, h, seed) { const g = K.grp(p), r = H.rng(seed); const n = 3 + (seed % 3); for (let i = 0; i < n; i++) { const b = K.loft([[0, 0, 0, 0.06, 0.02], [0.05, h * 0.35, 0.02, 0.08, 0.02], [-0.04, h * 0.7, 0.03, 0.06, 0.02], [0.02, h, 0, 0.01, 0.01]], 4, WEED[i % 3], { seed: seed * 7 + i, cast: false }); b.position.set(r.range(-0.15, 0.15), 0, r.range(-0.15, 0.15)); b.rotation.y = r() * 6; b.userData.ph = r() * 6; g.add(b); } return g; }
  function pebble(p, s, seed, c) { const r = H.rng(seed); return K.ico(1, 1, c || ['#9b8f7a', '#7f7566', '#b0a48c'][seed % 3], { p, s: [s * 1.2, s * 0.6, s], seed, def: (x, y, z) => { const k = 0.85 + r() * 0.3; return [x * k, Math.max(-0.3, y) * k, z * k]; } }); }
  function river(o = {}) {
    const bg = o.bg || WATER, s = K.scene(bg, { fog: [o.fogC || bg, o.f0 ?? 5, o.f1 ?? 22], sky: o.sky || '#dff3e6', gnd: o.gnd || '#8a7a5a', hemi: o.hemi ?? 2.0, dir: o.dir ?? 1.7, sun: o.sun || '#fff1cc', lp: o.lp || [3, 10, 4], ext: 9 });
    const pg = new T.PlaneGeometry(70, 70, 34, 34), pp = pg.attributes.position, r = H.rng(o.seed || 4); for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), y = pp.getY(i); pp.setZ(i, (r() - 0.5) * 0.14 + (Math.abs(x) > 6 ? (Math.abs(x) - 6) * 0.35 : 0) + (y > 8 ? (y - 8) * 0.25 : 0)); }
    const gr = K.mesh(pg, SAND[0], { j: 0.08, cast: false, fn: () => (o.floor || SAND)[(r() * 4) | 0] }); gr.rotation.x = -PI / 2; s.add(gr);
    const weeds = [];
    (o.weeds || [[-2.6, -1.5, 1.6], [2.8, -2.4, 2.1], [-3.8, -5, 2.6], [3.6, -6.5, 2.4], [-1.2, -7.5, 2.8], [1.5, 2.2, 1.1], [-3.0, 2.5, 1.3]]).forEach(([x, z, h], i) => { const m = weed([x, 0, z], h, i + 3); s.add(m); weeds.push(m); });
    (o.pebbles || [[-1.6, 0.8, 0.25], [1.9, 0.4, 0.3], [0.8, -2.8, 0.45], [-2.3, -3.6, 0.6], [2.6, 1.8, 0.2], [-0.6, 2.4, 0.18], [3.5, -3.6, 0.7]]).forEach(([x, z, k], i) => s.add(pebble([x, 0.02, z], k, i + 5)));
    if (o.snag !== false) { const lg = K.cyl(0.28, 0.32, 7, 7, '#6d5a40', [-1.5, 0.35, -6.2], { fn: (x, y) => (Math.abs(y) > 3.3 ? '#a68b66' : null) }); lg.rotation.set(0.1, 0.5, PI / 2 - 0.2); s.add(lg); }
    // drifting specks
    const N = 70, im = new T.InstancedMesh(new T.IcosahedronGeometry(0.025, 0), new T.MeshBasicMaterial({ color: '#e6f2dc', transparent: true, opacity: 0.55 }), N), D = [], rr = H.rng(9), m4 = new T.Matrix4(); im.frustumCulled = false; for (let i = 0; i < N; i++) D.push([rr.range(-6, 6), rr.range(0.2, 5), rr.range(-8, 4), rr() * 6]); s.add(im);
    s.userData.upd = (t) => { D.forEach((d, i) => { m4.makeTranslation(d[0] + ((t * 0.25 + d[3]) % 3) - 1.5, d[1] + 0.2 * sin(t * 0.7 + d[3]), d[2] + 0.15 * cos(t * 0.5 + d[3])); im.setMatrixAt(i, m4); }); im.instanceMatrix.needsUpdate = true; weeds.forEach((g, j) => g.children.forEach((b) => { b.rotation.z = 0.12 * sin(t * 1.3 + b.userData.ph + j); b.rotation.x = 0.08 * sin(t * 1.1 + b.userData.ph); })); };
    return s;
  }
  // bubbles: positions are a pure function of t
  function bubbles(n, o = {}) { const g = K.grp(), r = H.rng(o.seed || 21), D = [], mat = new T.MeshPhongMaterial({ color: '#eaf8f4', transparent: true, opacity: 0.7, shininess: 80, flatShading: true }); for (let i = 0; i < n; i++) { const m = new T.Mesh(new T.IcosahedronGeometry(o.r || 0.06, 1), mat); g.add(m); D.push([m, r(), r.range(0.6, 1.2), r() * 6, r.range(0.6, 1.4)]); }
    g.userData.upd = (t, from, to) => D.forEach(([m, ph, v, a, sz]) => { const u = (ph + t * 0.6 * v) % 1; m.position.set(L(from[0], to[0], u) + 0.08 * sin(t * 4 + a), L(from[1], to[1], u), L(from[2], to[2], u) + 0.08 * cos(t * 3 + a)); m.scale.setScalar(sz * (o.grow ? 0.5 + u : 1)); }); return g; }
  // water drawn INTO a point: a spiral of specks
  function inflow(n, o = {}) { const g = K.grp(), mat = new T.MeshBasicMaterial({ color: o.c || '#dff4ee', transparent: true, opacity: 0.85 }), D = [], r = H.rng(o.seed || 31); for (let i = 0; i < n; i++) { const m = new T.Mesh(new T.IcosahedronGeometry(o.r || 0.03, 0), mat); g.add(m); D.push([m, r(), r() * 6.28]); }
    g.userData.upd = (t, dir = 1) => D.forEach(([m, ph, a]) => { let u = (ph + t * 0.9) % 1; if (dir < 0) u = 1 - u; const rad = (o.R || 0.7) * (1 - u), an = a + u * 5; m.position.set(cos(an) * rad, sin(an) * rad, (o.len || 1.1) * (1 - u)); m.scale.setScalar(0.5 + (1 - u)); }); return g; }

  window.__TURTLE__ = { T, K, P, W, HH, DURATION, C01, L, E, O, pop, bump, w, R, cam, look, proj, wpos, blink, turtle, river, bubbles, inflow, weed, pebble, PINK, PINKD, RED, WATER, SAND };
})();
