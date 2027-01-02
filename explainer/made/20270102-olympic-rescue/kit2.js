// Brick Toy kit part 2 for "Why would you quit an Olympic race in second place?" (Zorbly AI, our own code on three.js, MIT).
// Adds to kit.js (BK): a brick sea (instanced columns stepping at 12 fps), brick-built sailors (no minifigure
// silhouette: 1x1 column legs, 2x1 torso, round arms, round-brick head with a printed face), a Finn dinghy, a capsized
// 470, an orange rescue launch, race buoys, a paper map card, a brick results board, a lectern, a medal. Pure functions of t.
(function () {
  const T = THREE, K = BK, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const one = K.one, grp = K.grp, sph = K.sph;
  const st = (t) => Math.floor(t * 12) / 12;
  K.st = st;
  // ---------------- text / face textures (cached; never cached before the font is ready) ----------------
  const TEX = {};
  const fontOK = () => { try { return document.fonts.check('700 60px "Fredoka"'); } catch (e) { return true; } };
  K.tex = function (key, w, h, draw) { if (TEX[key]) return TEX[key]; const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; if (fontOK()) TEX[key] = t; return t; };
  // faces: printed on the front of the round head (eyes, brows, mouth), drawn like a toy print
  function face(c, w, h, kind, blink) {
    c.clearRect(0, 0, w, h); c.fillStyle = '#1b1713'; c.strokeStyle = '#1b1713'; c.lineCap = 'round'; c.lineWidth = 12;
    const ex = [w * 0.36, w * 0.64], ey = h * 0.42;
    const brows = { calm: [0, 0], focus: [0.18, 0.18], shock: [-0.25, -0.25], worry: [-0.3, -0.3], hurt: [-0.35, -0.35], happy: [-0.1, -0.1], grit: [0.3, 0.3], proud: [-0.05, -0.05] }[kind] || [0, 0];
    ex.forEach((x, i) => { const b = brows[i], inner = i ? x - 34 : x + 34, outer = i ? x + 34 : x - 34; c.lineWidth = 11; c.beginPath(); c.moveTo(outer, ey - 58 - b * 40); c.lineTo(inner, ey - 58 + b * 40); c.stroke(); });
    if (blink) { ex.forEach((x) => { c.lineWidth = 10; c.beginPath(); c.moveTo(x - 22, ey); c.lineTo(x + 22, ey); c.stroke(); }); }
    else if (kind === 'happy' || kind === 'proud') { ex.forEach((x) => { c.lineWidth = 11; c.beginPath(); c.arc(x, ey + 8, 20, PI * 1.1, PI * 1.9); c.stroke(); }); }
    else { const r = kind === 'shock' ? 26 : 20; ex.forEach((x) => { c.beginPath(); c.ellipse(x, ey, r * 0.8, r, 0, 0, PI * 2); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x + 6, ey - 8, 6, 0, PI * 2); c.fill(); c.fillStyle = '#1b1713'; }); }
    const my = h * 0.72; c.lineWidth = 11;
    if (kind === 'shock') { c.beginPath(); c.ellipse(w / 2, my, 26, 34, 0, 0, PI * 2); c.fill(); }
    else if (kind === 'worry' || kind === 'hurt') { c.beginPath(); c.moveTo(w / 2 - 40, my + 8); c.quadraticCurveTo(w / 2, my - 22, w / 2 + 40, my + 8); c.stroke(); }
    else if (kind === 'grit') { c.fillStyle = '#f7f3ea'; c.strokeStyle = '#1b1713'; c.lineWidth = 8; c.beginPath(); c.roundRect(w / 2 - 50, my - 18, 100, 36, 10); c.fill(); c.stroke(); c.beginPath(); c.moveTo(w / 2 - 50, my); c.lineTo(w / 2 + 50, my); c.stroke(); }
    else if (kind === 'happy' || kind === 'proud') { c.fillStyle = '#1b1713'; c.beginPath(); c.arc(w / 2, my - 10, 44, 0.1, PI - 0.1); c.closePath(); c.fill(); }
    else if (kind === 'focus') { c.beginPath(); c.moveTo(w / 2 - 30, my); c.lineTo(w / 2 + 30, my); c.stroke(); }
    else { c.beginPath(); c.arc(w / 2, my - 30, 40, 0.35, PI - 0.35); c.stroke(); }
    if (kind === 'hurt') { c.fillStyle = 'rgba(200,60,50,0.0)'; }
  }
  K.faceTex = (kind, blink) => K.tex('face_' + kind + (blink ? '_b' : ''), 256, 256, (c, w, h) => face(c, w, h, kind, blink));

  // ---------------- brick sailor ----------------
  // origin = hips centre; faces +z; head top ~ y 4.6. P: skin, vest, shirt, legs, hair, hat
  K.person = function (P = {}) {
    P = Object.assign({ skin: '#f2c99a', vest: '#c91a09', shirt: '#f2f2ee', legs: '#1b2a34', hair: '#2a1f18', hat: null, glasses: false, tie: null }, P);
    const g = grp(), body = grp(); g.add(body);
    const legs = [-0.5, 0.5].map((x) => { const l = grp([x, 0, 0]); l.add(one((b) => { b.brick(0, -2.4, 0, 1, 1, 2.4, P.legs, { studs: false }); b.brick(0, -2.4, 0.15, 1, 1.3, 0.4, '#1b2a34', { studs: false }); })); body.add(l); return l; });
    const torso = grp([0, 0, 0]); body.add(torso);
    torso.add(one((b) => { b.brick(0, 0, 0, 2, 1, 0.6, P.legs, { studs: false }); b.brick(0, 0.6, 0, 2, 1, 1.9, P.shirt, { studs: false });
      if (P.vest) { b.brick(0, 0.7, 0.42, 2.06, 0.3, 1.6, P.vest, { studs: false }); b.brick(0, 0.7, -0.42, 2.06, 0.3, 1.6, P.vest, { studs: false }); b.brick(0, 2.3, 0, 2.08, 1.1, 0.35, P.vest, { studs: false }); b.brick(0, 1.15, 0.58, 0.5, 0.1, 0.55, '#f2f2ee', { studs: false }); }
      if (P.tie) b.brick(0, 1.0, 0.55, 0.36, 0.12, 1.5, P.tie, { studs: false });
      b.round(0, 2.5, 0, 0.42, 0.3, P.skin, { studs: false }); }));
    const neck = grp([0, 2.8, 0]); torso.add(neck); const head = grp(); neck.add(head);
    head.add(one((b) => { b.round(0, 0, 0, 0.86, 1.35, P.skin, { studs: !P.hat && !P.hair }); }));
    if (P.hair) head.add(one((b) => { b.round(0, 1.1, -0.06, 0.9, 0.42, P.hair, { studs: false }); b.brick(0, 0.5, -0.55, 1.6, 0.5, 0.9, P.hair, { studs: false }); }));
    if (P.hat) head.add(one((b) => { b.round(0, 1.2, 0, 0.92, 0.5, P.hat, { studs: true }); b.brick(0, 1.2, 0.95, 1.4, 0.9, 0.16, P.hat, { studs: false }); }));
    if (P.glasses) head.add(one((b) => { b.brick(0, 0.72, 0.86, 1.3, 0.08, 0.08, '#1b2a34', { studs: false }); for (const s of [-1, 1]) b.round(s * 0.32, 0.6, 0.86, 0.2, 0.06, '#1b2a34', { rx: PI / 2, studs: false }); }));
    const fm = new T.MeshStandardMaterial({ map: K.faceTex('calm'), transparent: true, roughness: 0.35, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const fgeo = new T.CylinderGeometry(0.875, 0.875, 1.2, 24, 1, true, -1.05, 2.1); const fc = new T.Mesh(fgeo, fm); fc.position.y = 0.66; head.add(fc);
    const arms = [-1, 1].map((s) => { const sh = grp([s * 1.18, 2.15, 0]); const up = grp(); sh.add(up); up.add(one((b) => { b.round(0, -1.7, 0, 0.36, 1.7, P.vest && P.longVest ? P.vest : P.shirt, { studs: false }); }));
      const hand = sph(0.36, P.skin, { p: [0, -1.85, 0] }); up.add(hand); torso.add(sh); return { sh, up, hand }; });
    let fkey = '';
    const api = { g, body, torso, head, legs, arms, P,
      set(q = {}) { const t = q.t || 0;
        (q.arms || [[0.1, 0.08], [0.1, -0.08]]).forEach((a, i) => { arms[i].sh.rotation.set(-a[0], a[2] || 0, (i ? -1 : 1) * 0 + (a[1] || 0)); });
        (q.legs || [0, 0]).forEach((a, i) => (legs[i].rotation.x = -a));
        torso.rotation.set(q.lean || 0, q.twist || 0, q.side || 0); head.rotation.set(q.hx || 0, q.hy || 0, q.hz || 0, 'YXZ');
        body.position.y = q.bob || 0;
        const bl = q.noBlink ? 0 : K.blink(t, q.bs || 0) > 0.3; const k = (q.face || 'calm') + (bl ? '_b' : '');
        if (k !== fkey) { fm.map = K.faceTex(q.face || 'calm', bl); fm.needsUpdate = true; fkey = k; }
        g.scale.setScalar(q.scale || 1); } };
    api.set({});
    return api;
  };
  // world point of a person's hand
  K.handPt = (p, i) => { const v = new T.Vector3(); p.arms[i].hand.getWorldPosition(v); return v; };

  // ---------------- the brick sea ----------------
  // 2x2 columns on a matte base tray, heights stepped in plates, coloured by height (deep blue -> light blue -> foam white)
  K.sea = function (o = {}) {
    const N = o.n || 70, S = 2, half = N * S / 2, geo = K.rbox(2, 2, 1.0), mat = new T.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.18, clearcoat: 0.9, clearcoatRoughness: 0.06, envMapIntensity: 1.0 });
    const im = new T.InstancedMesh(geo, mat, N * N); im.receiveShadow = true; im.castShadow = false;
    const foamGeo = K.cyl(0.3, 0.18, 10), foam = new T.InstancedMesh(foamGeo, K.mat('#f2f2ee'), N * N); foam.count = 0;
    const g = grp(); g.add(im, foam);
    const tray = one((b) => { b.brick(0, -1.2, 0, N * S + 2, N * S + 2, 1.2, '#1b3f73', { studs: false, matte: true }); }); g.add(tray);
    const m4 = new T.Matrix4(), col = new T.Color(), C0 = new T.Color('#0a3f8a'), C1 = new T.Color('#1f6fc4'), C2 = new T.Color('#6fb4ea'), C3 = new T.Color('#e8f3fb');
    const api = { g, half, storm: 1, height(x, z, t) { const s = this.storm; return 0.62 * s * (0.9 * sin(x * 0.19 + t * 1.7) + 0.7 * sin(z * 0.23 - t * 1.3 + 1.1) + 0.45 * sin((x + z) * 0.37 + t * 2.3) + 0.25 * sin((x - z) * 0.61 - t * 3.1)); },
      update(t, fx) { const tt = st(t); let nf = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = -half + S / 2 + i * S, z = -half + S / 2 + j * S; let h = this.height(x, z, tt) + (fx ? fx(x, z, tt) : 0); const hq = Math.round(h / 0.4) * 0.4; const top = 1.6 + hq;
          m4.makeScale(1, Math.max(0.2, top), 1); m4.setPosition(x, 0, z); const id = i * N + j; im.setMatrixAt(id, m4);
          const u = H.clamp((hq + 2.4 * this.storm) / (4.8 * this.storm + 0.01), 0, 1); if (u < 0.45) col.copy(C0).lerp(C1, u / 0.45); else if (u < 0.82) col.copy(C1).lerp(C2, (u - 0.45) / 0.37); else col.copy(C2).lerp(C3, (u - 0.82) / 0.18); im.setColorAt(id, col);
          if (u > 0.86 && (i + j) % 2 === 0) { for (let k = 0; k < 2; k++) { m4.makeTranslation(x + (k ? 0.5 : -0.5), top, z + (k ? -0.5 : 0.5)); foam.setMatrixAt(nf++, m4); } } }
        foam.count = nf; im.instanceMatrix.needsUpdate = true; foam.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; },
      surf(x, z, t) { return 1.6 + this.height(x, z, st(t)); },
      // place a boat group on the water: heave, pitch and roll from the local slope
      float(obj, x, z, yaw, t, o2 = {}) { const h = (a, b) => this.surf(a, b, t); const c = h(x, z), f = h(x + sin(yaw) * 4, z + cos(yaw) * 4), r = h(x + cos(yaw) * 2, z - sin(yaw) * 2);
        obj.position.set(x, c + (o2.dy || 0), z); obj.rotation.set(0, 0, 0); obj.rotateY(yaw); obj.rotateX(-Math.atan2(f - c, 4) * 0.7); obj.rotateZ(Math.atan2(r - c, 2) * 0.35 + (o2.heel || 0)); return c; } };
    return api;
  };

  // ---------------- boats ----------------
  // hull along +z (bow). Finn: one person, white hull with a red sheer stripe, tall mast, one big sail with "CAN" print
  function sailTex(label, cl) { return K.tex('sail_' + label, 256, 512, (c, w, h) => { c.fillStyle = '#f7f6f0'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(0,0,0,0.08)'; c.lineWidth = 3; for (let y = 60; y < h; y += 70) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y - 30); c.stroke(); }
    c.fillStyle = cl; c.fillRect(0, h * 0.06, w, 26); c.font = '700 110px "Fredoka"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = cl; c.fillText(label, w * 0.36, h * 0.44); }); }
  function sail(len, ht, label, cl) { const s = new T.Shape(); s.moveTo(0, 0); s.lineTo(0, ht); s.quadraticCurveTo(len * 0.35, ht * 0.5, len, 0); s.closePath();
    const geo = new T.ShapeGeometry(s, 12); const uv = geo.attributes.uv, p = geo.attributes.position; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / len, p.getY(i) / ht);
    const m = new T.Mesh(geo, new T.MeshStandardMaterial({ map: sailTex(label, cl), side: T.DoubleSide, roughness: 0.6 })); m.castShadow = true; return m; }
  function hull(b, L, Wd, c, stripe, deck) { // tapered stacked hull
    for (let k = 0; k < L; k++) { const z = -L / 2 + 0.5 + k, u = k / (L - 1), wk = Math.max(1, Math.round(Wd * (u > 0.62 ? 1 - (u - 0.62) / 0.38 * 0.78 : 1))); b.brick(0, 0, z, wk, 1, 1.2, c, { studs: false }); b.brick(0, 1.2, z, wk, 1, 0.4, stripe, { studs: false });
      if (u > 0.5) b.plate(0, 1.6, z, wk, 1, deck, { studs: true }); else { b.plate(wk / 2 - 0.5, 1.6, z, 1, 1, deck); b.plate(-wk / 2 + 0.5, 1.6, z, 1, 1, deck); } }
    b.plate(0, 0.4, 0, Wd - 2, L * 0.45, '#c9ced3', { studs: false }); }
  K.finn = function (label = 'CAN') {
    const g = grp(), L = 13, Wd = 5; g.add(one((b) => { hull(b, L, Wd, '#f2f2ee', '#c91a09', '#f2f2ee'); b.brick(0, 0, -L / 2 - 0.3, 1, 0.6, 1.4, '#1b2a34', { studs: false }); }));
    const mast = grp([0, 1.6, 2.6]); g.add(mast); mast.add(one((b) => { for (let i = 0; i < 16; i++) b.round(0, i * 1.2, 0, 0.28, 1.2, i % 2 ? '#c9ced3' : '#b7bec5', { studs: false }); }));
    const boom = grp([0, 1.5, 0]); mast.add(boom); boom.add(one((b) => b.brick(0, 0, -4.2, 0.6, 8.4, 0.6, '#c9ced3', { studs: false })));
    const sl = sail(8.4, 17.5, label, '#c91a09'); sl.rotation.y = PI / 2; sl.position.set(0, 0.35, 0); sl.scale.x = -1; boom.add(sl);
    return { g, mast, boom, sail: sl, L, set(q = {}) { boom.rotation.y = q.boom != null ? q.boom : 0.35; } };
  };
  K.dinghy470 = function () { // Singapore boat, two-person, red hull; usually capsized on its side with the sail flat on the water
    const g = grp(), L = 14, Wd = 5; const inner = grp(); g.add(inner); inner.add(one((b) => { hull(b, L, Wd, '#d7262e', '#f2f2ee', '#f2f2ee'); b.brick(0, -0.8, 0, 1, 4, 0.8, '#1b2a34', { studs: false }); b.brick(0, -3.2, 0, 0.3, 3, 2.4, '#e9e5d8', { studs: false }); }));
    const mast = grp([0, 1.6, 2.2]); inner.add(mast); mast.add(one((b) => { for (let i = 0; i < 14; i++) b.round(0, i * 1.2, 0, 0.26, 1.2, '#c9ced3', { studs: false }); }));
    const sl = sail(7, 15, 'SIN', '#d7262e'); sl.rotation.y = PI / 2; sl.position.set(0, 1.5, 0); sl.scale.x = -1; mast.add(sl);
    return { g, inner, mast, sail: sl, L, set(q = {}) { inner.rotation.z = q.capsize != null ? q.capsize : 1.55; } };
  };
  K.launch = function () { // orange rescue boat with a blinking light bar
    const g = grp(); g.add(one((b) => { for (let k = 0; k < 12; k++) { const u = k / 11, wk = Math.max(2, Math.round(6 * (u > 0.7 ? 1 - (u - 0.7) / 0.3 * 0.6 : 1))); b.brick(0, 0, -5.5 + k, wk, 1, 1.6, '#e8731a', { studs: false }); b.plate(0, 1.6, -5.5 + k, wk, 1, '#f2f2ee', { studs: k > 7 }); }
      b.brick(0, 2.0, -0.5, 4, 3, 2.4, '#f2f2ee', { studs: false }); b.brick(0, 2.9, 1.0, 3.6, 0.2, 1.2, '#9fd3ea', { studs: false, op: 0.6 }); b.brick(0, 4.4, -0.5, 4, 3, 0.4, '#1b2a34'); b.brick(0, -0.3, -6.2, 1.4, 1.4, 1.8, '#3a3f44', { studs: false }); }));
    const lights = [-1, 1].map((s) => { const m = new T.Mesh(K.rbox(1.2, 1, 0.8), new T.MeshStandardMaterial({ color: s < 0 ? '#ff3b2f' : '#2f7bff', emissive: s < 0 ? '#ff3b2f' : '#2f7bff', emissiveIntensity: 0.2 })); m.position.set(s * 1.0, 4.8, -0.5); g.add(m); return m; });
    return { g, set(q = {}) { const on = Math.floor((q.t || 0) * 4) % 2; lights[0].material.emissiveIntensity = on ? 2.2 : 0.15; lights[1].material.emissiveIntensity = on ? 0.15 : 2.2; } };
  };
  K.buoy = function (c = '#f2cd37') { return one((b) => { b.round(0, 0, 0, 1.6, 1.2, c, { studs: false }); b.round(0, 1.2, 0, 1.2, 1.2, c, { studs: false }); b.round(0, 2.4, 0, 0.7, 1.2, c); b.round(0, 3.6, 0, 0.2, 4.0, '#1b2a34', { studs: false }); b.brick(0.9, 6.4, 0, 1.6, 0.2, 1.0, '#c91a09', { studs: false }); }); };
  // brick splash / spray: a set of translucent white plates thrown on arcs (pre-seeded)
  K.splash = function (n = 18, seed = 3) { const r = H.rng(seed), g = grp(), P = []; for (let i = 0; i < n; i++) { const m = one((b) => b.plate(0, 0, 0, 1, r() < 0.5 ? 1 : 2, r() < 0.5 ? '#f2f2ee' : '#bfe0f5', { op: 0.85 })); g.add(m); P.push({ m, a: r() * PI * 2, v: 3 + r() * 5, up: 5 + r() * 6, spin: r() * 8 }); }
    return { g, set(u) { P.forEach((p) => { const tt = Math.max(0, u); p.m.visible = u > 0 && u < 1.2; p.m.position.set(cos(p.a) * p.v * tt, p.up * tt - 9 * tt * tt, sin(p.a) * p.v * tt); p.m.rotation.set(p.spin * tt, p.spin * 0.5 * tt, 0); }); } }; };
  // wind streaks: thin translucent white plates sliding past
  K.wind = function (n = 14, seed = 5) { const r = H.rng(seed), g = grp(), P = []; for (let i = 0; i < n; i++) { const m = one((b) => b.brick(0, 0, 0, 0.3, 4 + Math.floor(r() * 4), 0.15, '#ffffff', { studs: false, op: 0.55 })); g.add(m); P.push({ m, x: r.range(-30, 30), y: r.range(3, 22), z: r.range(-30, 30), sp: r.range(18, 30) }); }
    return { g, set(t, dir = 0) { P.forEach((p) => { const zz = ((p.z + t * p.sp) % 60 + 60) % 60 - 30; p.m.position.set(p.x, p.y, zz); }); g.rotation.y = dir; } }; };
  // paper map card on the desk (Korea from world-atlas, Busan pin), flat plane with a canvas texture
  K.mapCard = function (paths) { const tx = K.tex('map', 1024, 1400, (c, w, h) => { c.fillStyle = '#f4efe2'; c.fillRect(0, 0, w, h); c.fillStyle = '#a9cbe0'; c.fillRect(40, 40, w - 80, h - 80);
      const lon0 = 124.3, lon1 = 131.2, lat0 = 33.0, lat1 = 39.2, X = (lo) => 40 + (lo - lon0) / (lon1 - lon0) * (w - 80), Y = (la) => 40 + (lat1 - la) / (lat1 - lat0) * (h - 80) * 0.96;
      paths.forEach(([name, rings]) => { c.fillStyle = name === 'South Korea' ? '#f1d9a4' : '#d8d2bf'; c.strokeStyle = '#6e5b3f'; c.lineWidth = 4; rings.forEach((ring) => { c.beginPath(); ring.forEach(([lo, la], i) => (i ? c.lineTo(X(lo), Y(la)) : c.moveTo(X(lo), Y(la)))); c.closePath(); c.fill(); c.stroke(); }); });
      c.font = '700 64px "Fredoka"'; c.fillStyle = '#4a3b28'; c.textAlign = 'center'; c.fillText('SOUTH KOREA', X(127.9), Y(36.3)); c.font = '700 44px "Fredoka"'; c.fillStyle = '#2b5c7a'; c.fillText('SEA OF JAPAN', X(130.4), Y(37.6)); c.fillText('YELLOW SEA', X(125.2), Y(35.8));
      const bx = X(129.07), by = Y(35.15); c.fillStyle = '#c91a09'; c.beginPath(); c.arc(bx, by, 16, 0, PI * 2); c.fill(); c.font = '700 60px "Fredoka"'; c.fillStyle = '#c91a09'; c.textAlign = 'right'; c.fillText('BUSAN', bx - 30, by + 66);
      const sx = X(126.98), sy = Y(37.56); c.fillStyle = '#1b2a34'; c.beginPath(); c.arc(sx, sy, 12, 0, PI * 2); c.fill(); c.font = '700 50px "Fredoka"'; c.textAlign = 'left'; c.fillText('SEOUL', sx + 22, sy + 16); });
    const m = new T.Mesh(new T.PlaneGeometry(34, 46), new T.MeshStandardMaterial({ map: tx, roughness: 0.8 })); m.rotation.x = -PI / 2; m.receiveShadow = true; return m; };
  K.mapXY = (lo, la) => { const lon0 = 124.3, lon1 = 131.2, lat0 = 33.0, lat1 = 39.2; const u = (40 + (lo - lon0) / (lon1 - lon0) * 944) / 1024, v = (40 + (lat1 - la) / (lat1 - lat0) * 1320 * 0.96) / 1400; return [(u - 0.5) * 34, (v - 0.5) * 46]; };
  // brick sign / board with printed lines (cached per text)
  K.board = function (w, h, c = '#1b2a34') { const g = grp(); g.add(one((b) => { b.brick(0, 0, 0, w + 1, 1, h + 1, c, { studs: true }); b.brick(-w / 2, -2, 0, 1, 1, 2, '#6c737a', { studs: false }); b.brick(w / 2, -2, 0, 1, 1, 2, '#6c737a', { studs: false }); }));
    const mat = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.5 }); const pl = new T.Mesh(new T.PlaneGeometry(w, h), mat); pl.position.set(0, (h + 1) / 2, 0.52); g.add(pl); let cur = '';
    return { g, show(key, draw) { if (key === cur) return; mat.map = K.tex('board_' + key, 1024, Math.round(1024 * h / w), draw); mat.needsUpdate = true; cur = key; } }; };
  K.lectern = function () { return one((b) => { b.brick(0, 0, 0, 4, 3, 1.2, '#5b3a22', { studs: false }); b.brick(0, 1.2, 0, 3, 2, 4.8, '#6e4a2e', { studs: false }); b.brick(0, 6.0, 0.2, 4, 2.6, 0.6, '#5b3a22', { studs: false, rx: 0.25 }); b.brick(0.6, 6.5, 0.9, 0.3, 0.3, 2.4, '#1b2a34', { studs: false, rx: -0.5 }); b.round(0.6, 8.6, 1.9, 0.35, 0.6, '#2d3338', { studs: false }); }); };
  K.medal = function () { const g = grp(); const d = one((b) => { b.round(0, 0, 0, 1.4, 0.4, '#e8b93a', { rx: PI / 2, studs: false }); b.round(0, 0, 0.42, 0.8, 0.1, '#f7d66a', { rx: PI / 2, studs: false }); }); g.add(d);
    g.add(one((b) => { b.brick(-0.7, 1.2, 0.1, 0.6, 0.1, 3.4, '#0055bf', { studs: false, rz: 0.35 }); b.brick(0.7, 1.2, 0.1, 0.6, 0.1, 3.4, '#c91a09', { studs: false, rz: -0.35 }); })); return g; };
  K.podium = function () { return one((b) => { b.brick(0, 0, 0, 6, 5, 3.6, '#f2f2ee'); b.brick(-6, 0, 0, 6, 5, 2.4, '#f2f2ee'); b.brick(6, 0, 0, 6, 5, 1.2, '#f2f2ee'); b.brick(0, 1.2, 2.55, 2, 0.1, 1.6, '#e8b93a', { studs: false }); b.brick(-6, 0.6, 2.55, 2, 0.1, 1.2, '#b9c0c7', { studs: false }); b.brick(6, 0.1, 2.55, 2, 0.1, 0.8, '#c0793a', { studs: false }); }); };
  K.table = function (c = '#1b3f73') { return one((b) => { b.brick(0, 0, 0, 14, 4, 3.2, c, { studs: false }); b.plate(0, 3.2, 0, 15, 5, '#f2f2ee'); }); };
})();
