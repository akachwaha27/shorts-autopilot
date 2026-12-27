// Low-poly kit for Zorbly: faceted meshes, a cat rig, a person rig, room parts (all original, built in code on three.js, MIT)
(function () {
  const T = THREE, K = (window.KIT = {}); T.ColorManagement.enabled = false;
  const V = (x, y, z) => new T.Vector3(x, y, z), col = (c) => new T.Color(c);
  K.V = V;
  const vcMat = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const glassy = new T.MeshPhongMaterial({ vertexColors: true, shininess: 90, specular: 0x666666 });
  K.basic = (c, o = {}) => new T.MeshBasicMaterial({ color: c, ...o });
  // every face gets its own slightly different flat colour; fn(centroid) may return another colour
  K.mesh = function (geo, color, o = {}) {
    let g = geo.index ? geo.toNonIndexed() : geo; const r = H.rng(o.seed || 5), p = g.attributes.position, n = p.count, c = new Float32Array(n * 3), j = o.j ?? 0.07;
    for (let i = 0; i < n; i += 3) {
      const cx = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, cy = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, cz = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3;
      const q = col((o.fn && o.fn(cx, cy, cz)) || color), k = 1 + (r() - 0.5) * 2 * j;
      for (let m = 0; m < 3; m++) { c[(i + m) * 3] = q.r * k; c[(i + m) * 3 + 1] = q.g * k; c[(i + m) * 3 + 2] = q.b * k; }
    }
    g.setAttribute('color', new T.BufferAttribute(c, 3)); g.computeVertexNormals();
    const m = new T.Mesh(g, o.mat || (o.shiny ? glassy : vcMat)); m.castShadow = o.cast !== false; m.receiveShadow = o.recv !== false; return m;
  };
  K.ico = (r, d, color, o = {}) => { const g = new T.IcosahedronGeometry(r, d); if (o.s) g.scale(...o.s); if (o.def) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const q = o.def(p.getX(i), p.getY(i), p.getZ(i)); p.setXYZ(i, q[0], q[1], q[2]); } } const m = K.mesh(g, color, o); if (o.p) m.position.set(...o.p); return m; };
  K.box = (w, h, d, color, p, o = {}) => { const m = K.mesh(new T.BoxGeometry(w, h, d), color, { j: 0.04, ...o }); if (p) m.position.set(...p); return m; };
  K.cyl = (r1, r2, h, n, color, p, o = {}) => { const m = K.mesh(new T.CylinderGeometry(r1, r2, h, n), color, o); if (p) m.position.set(...p); return m; };
  // loft: rings [x,y,z,ra,rb] along a path; ref = the direction "ra" is measured towards (kept perpendicular to the path)
  K.loft = function (rings, n, color, o = {}) {
    const ref = o.ref || V(1, 0, 0), pos = [], R = rings.map((a, i) => {
      const a0 = rings[Math.max(0, i - 1)], a1 = rings[Math.min(rings.length - 1, i + 1)], tan = V(a1[0] - a0[0], a1[1] - a0[1], a1[2] - a0[2]).normalize();
      const u = ref.clone().addScaledVector(tan, -ref.dot(tan)).normalize(), v = tan.clone().cross(u), pts = [];
      for (let k = 0; k < n; k++) { const th = (k + (i % 2) * 0.5) / n * Math.PI * 2; pts.push(V(a[0], a[1], a[2]).addScaledVector(u, Math.cos(th) * a[3]).addScaledVector(v, Math.sin(th) * a[4])); } return pts; });
    const tri = (a, b, c) => pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    for (let i = 0; i < R.length - 1; i++) for (let k = 0; k < n; k++) { const A = R[i][k], B = R[i][(k + 1) % n], C = R[i + 1][k], D = R[i + 1][(k + 1) % n];
      if (i % 2 === 0) { tri(A, B, C); tri(B, D, C); } else { tri(A, B, D); tri(A, D, C); } }
    const cap = (ring, flip) => { const c = V(0, 0, 0); ring.forEach((q) => c.add(q)); c.divideScalar(n); for (let k = 0; k < n; k++) flip ? tri(c, ring[(k + 1) % n], ring[k]) : tri(c, ring[k], ring[(k + 1) % n]); };
    cap(R[0], true); cap(R[R.length - 1], false);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); return K.mesh(g, color, o);
  };
  const grp = (p, ...kids) => { const g = new T.Group(); if (p) g.position.set(...p); kids.forEach((k) => g.add(k)); return g; }; K.grp = grp;

  // ------------------------------------------------ the cat ------------------------------------------------
  K.PAL = {
    grey: { fur: '#6f7d8c', dark: '#4d5967', lite: '#f6efe2', iris: '#f3b32c', inner: '#e79a94', nose: '#e0837c' },
    wet: { fur: '#4b5664', dark: '#343d49', lite: '#c9c6bd', iris: '#f3b32c', inner: '#b77873', nose: '#c4716b' },
    wild: { fur: '#d3a868', dark: '#8d6336', lite: '#f1dcb4', iris: '#9cb84a', inner: '#d49a7c', nose: '#8d5540' },
    orange: { fur: '#dd8a3f', dark: '#b0602a', lite: '#fbeed9', iris: '#7fae4f', inner: '#eeb09a', nose: '#d9776a' },
    cream: { fur: '#ead2a8', dark: '#c79f6c', lite: '#fff7e8', iris: '#5d9fc0', inner: '#eeb7a6', nose: '#d98b80' },
  };
  function head(P, seed) {
    const g = grp(), bands = (x, y, z) => (z > 0.1 && y < -0.02 && Math.abs(x) < 0.17) || (z > 0.2 && Math.abs(x) < 0.045) ? P.lite : (y > 0.16 && Math.abs((Math.abs(x) * 11) % 1 - 0.5) < 0.2) || (Math.abs(x) > 0.27 && Math.abs(y + 0.02) < 0.05) ? P.dark : P.fur;
    const skull = K.ico(0.36, 3, P.fur, { seed, fn: bands, def: (x, y, z) => { const ch = y < 0.04 && z > -0.1 ? 1.1 : 1; return [x * 1.08 * ch, y * 0.88, z * (y < 0 ? 0.92 : 0.86)]; } }); g.add(skull);
    for (const s of [-1, 1]) { g.add(K.ico(0.1, 1, P.lite, { p: [s * 0.072, -0.135, 0.285], s: [1.05, 0.82, 0.8], seed: 3 })); const cheek = K.mesh(new T.ConeGeometry(0.09, 0.2, 4), P.fur, { seed: 8 }); cheek.position.set(s * 0.375, -0.1, 0.03); cheek.rotation.z = -s * 1.95; g.add(cheek); }
    const nose = K.mesh(new T.ConeGeometry(0.048, 0.05, 3), P.nose, { j: 0.03 }); nose.position.set(0, -0.072, 0.375); nose.rotation.set(Math.PI, 0, 0); nose.scale.set(1, 1, 0.6); g.add(nose);
    const mouth = K.ico(0.075, 1, '#6d2f35', { p: [0, -0.235, 0.265], s: [0.8, 1, 0.7] }); const tongue = K.ico(0.05, 1, '#e88b8b', { p: [0, -0.262, 0.29], s: [0.9, 0.7, 0.8] }); g.add(mouth, tongue);
    const chin = K.ico(0.085, 1, P.lite, { p: [0, -0.225, 0.2], s: [1.1, 0.8, 1] }); g.add(chin);
    const eyes = [], lids = [], ears = [], arcs = [], his = [];
    for (const s of [-1, 1]) {
      const e = grp([s * 0.158, 0.035, 0.243]); e.rotation.y = s * 0.3; e.rotation.x = -0.06;
      const rim = K.ico(0.117, 2, '#2b2a30', { s: [1, 1, 0.5], j: 0 }), iris = K.ico(0.104, 3, P.iris, { s: [1, 1, 0.62], j: 0.02, shiny: true }), pupil = K.ico(0.062, 2, '#17161b', { s: [1, 1.1, 0.35], j: 0, shiny: true }); pupil.position.z = 0.05;
      const hi = new T.Mesh(new T.IcosahedronGeometry(0.02, 1), K.basic('#ffffff')); hi.position.set(0.034, 0.042, 0.082); const hi2 = new T.Mesh(new T.IcosahedronGeometry(0.01, 1), K.basic('#ffffff')); hi2.position.set(-0.03, -0.035, 0.08);
      const lg = new T.SphereGeometry(0.124, 10, 5, 0, Math.PI * 2, 0, Math.PI / 2); lg.scale(1, 1, 0.8); const lid = K.mesh(lg, P.fur, { j: 0.05, seed: 4 }); lid.material = lidMat; const arc = new T.Mesh(new T.TorusGeometry(0.078, 0.021, 4, 9, Math.PI), K.basic('#231a22')); arc.position.set(0, -0.03, 0.108); arc.rotation.x = -0.12; arc.visible = false; arcs.push(arc); his.push(hi, hi2); e.add(rim, iris, pupil, hi, hi2, lid, arc); g.add(e); eyes.push(pupil); lids.push(lid);
      const ear = grp([s * 0.215, 0.215, -0.02]), o1 = K.mesh(new T.ConeGeometry(0.145, 0.32, 4), P.fur, { seed: 9 + s, fn: (x, y) => (y > 0.05 ? P.dark : P.fur) }), i1 = K.mesh(new T.ConeGeometry(0.1, 0.23, 4), P.inner, {});
      o1.position.y = 0.13; o1.rotation.y = 0.78; o1.scale.z = 0.8; i1.position.set(0, 0.1, 0.045); i1.rotation.y = 0.78; i1.scale.z = 0.6; ear.add(o1, i1); ear.userData.s = s; g.add(ear); ears.push(ear);
      for (let i = 0; i < 3; i++) { const wk = new T.Mesh(new T.BoxGeometry(0.36, 0.006, 0.006), K.basic('#fffaf0')); wk.position.set(s * 0.29, -0.12 - i * 0.035, 0.27); wk.rotation.set(0, s * 0.35, s * (0.12 - i * 0.16)); g.add(wk); }
    }
    g.userData.set = (o) => {
      const pu = o.pupil ?? 0.7, lid = o.lid ?? 0, er = o.ear ?? 0, mo = o.mouth ?? 0;
      eyes.forEach((e) => { e.scale.set(0.35 + pu * 1.05, 0.95 + pu * 0.45, 1); e.position.x = (o.lx || 0) * 0.03; e.position.y = (o.ly || 0) * 0.03; });
      lids.forEach((l) => { l.rotation.x = H.lerp(-1.25, 1.35, lid); l.visible = lid > 0.03; l.scale.setScalar(1); });
      arcs.forEach((q) => { q.visible = lid > 0.82; }); his.forEach((q) => { q.visible = lid < 0.36; }); ears.forEach((e) => { e.rotation.z = -e.userData.s * (0.2 + er * 0.95) + (o.twitch || 0) * e.userData.s * 0.2; e.rotation.x = -er * 0.35; });
      mouth.scale.setScalar(0.02 + mo); tongue.scale.setScalar(0.02 + mo * 0.95); chin.position.y = -0.225 - mo * 0.09;
    };
    return g;
  }
  const lidMat = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: T.DoubleSide });
  function tail(P, n = 9) { const segs = []; let parent = grp(), root = parent; for (let i = 0; i < n; i++) { const r1 = 0.075 * (1 - i * 0.035), r2 = 0.075 * (1 - (i + 1) * 0.035), m = K.cyl(r2, r1, 0.17, 6, i % 2 ? P.dark : P.fur, [0, 0.075, 0], { seed: i + 1 }); const s = grp([0, i ? 0.145 : 0, 0], m); if (i === n - 1) s.add(K.ico(0.06, 1, P.dark, { p: [0, 0.16, 0] })); parent.add(s); parent = s; segs.push(s); } root.userData.segs = segs; return root; }
  const bibFn = (P) => (x, y, z) => (z > 0.1 && Math.abs(x) < 0.15 && y > 0.3) ? P.lite : (Math.abs((y * 7.2 + Math.abs(x) * 1.2) % 1 - 0.5) < 0.17 && Math.abs(x) > 0.12) ? P.dark : P.fur;
  function paw(P, s = 1) { const m = K.ico(0.095 * s, 1, P.lite, { s: [1, 0.68, 1.3], seed: 6 }); return m; }
  K.cat = function (o = {}) {
    const P = o.P || K.PAL.grey, g = grp(), hd = head(P, o.seed || 2), neck = grp(); let legs = [], body, tl = tail(P), arms = [];
    if (o.pose === 'sit') {
      body = grp(null, K.loft([[0, 0.02, -0.1, 0.3, 0.3], [0, 0.14, -0.1, 0.37, 0.37], [0, 0.34, -0.06, 0.345, 0.35], [0, 0.56, 0, 0.27, 0.28], [0, 0.76, 0.05, 0.215, 0.22], [0, 0.93, 0.08, 0.165, 0.17], [0, 1.02, 0.09, 0.12, 0.12]], 9, P.fur, { fn: bibFn(P), seed: 12 }));
      for (const s of [-1, 1]) { body.add(K.ico(0.27, 2, P.fur, { p: [s * 0.25, 0.2, 0.0], s: [0.62, 0.8, 1.05], seed: 4, fn: (x, y, z) => (Math.abs((z * 6) % 1) < 0.28 && y > 0 ? P.dark : P.fur) })); const hp = paw(P, 1.05); hp.position.set(s * 0.3, 0.06, 0.28); body.add(hp);
        const arm = grp([s * 0.12, 0.62, 0.17], K.loft([[0, 0, 0, 0.1, 0.1], [0, -0.28, 0.06, 0.078, 0.08], [0, -0.55, 0.09, 0.066, 0.07]], 7, P.fur, { seed: 7, fn: (x, y) => (y < -0.4 ? P.lite : P.fur) })), fp = paw(P); fp.position.set(0, -0.57, 0.13); arm.add(fp); body.add(arm); arms.push(arm); }
      neck.position.set(0, 1.2, 0.14); tl.position.set(0.1, 0.1, -0.4);
    } else {
      body = grp(null, K.loft([[0, 0.6, -0.56, 0.11, 0.12], [0, 0.6, -0.47, 0.19, 0.2], [0, 0.58, -0.25, 0.225, 0.225], [0, 0.56, 0.05, 0.215, 0.215], [0, 0.58, 0.3, 0.205, 0.22], [0, 0.66, 0.46, 0.15, 0.17], [0, 0.76, 0.56, 0.11, 0.12]], 9, P.fur, { seed: 14, fn: (x, y, z) => (z > 0.32 && y < 0.62 && Math.abs(x) < 0.14) || y < 0.42 ? P.lite : Math.abs((z * 5.5) % 1) < 0.3 && y > 0.52 ? P.dark : P.fur }));
      [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([s, f]) => { const lg = grp([s * 0.13, 0.5, f > 0 ? 0.32 : -0.4]), up = K.loft(f > 0 ? [[0, 0.04, 0, 0.1, 0.11], [0, -0.22, 0, 0.075, 0.08]] : [[0, 0.08, 0.02, 0.12, 0.17], [0, -0.22, 0.04, 0.08, 0.09]], 7, P.fur, { seed: 5 }), kn = grp([0, -0.2, f > 0 ? 0 : 0.03], K.loft([[0, 0.02, 0, 0.076, 0.08], [0, -0.24, f > 0 ? 0 : -0.03, 0.058, 0.06]], 7, P.fur, { seed: 6, fn: (x, y) => (y < -0.1 ? P.lite : P.fur) })), pw = paw(P); pw.position.set(0, -0.255, 0.04); kn.add(pw); lg.add(up, kn); lg.userData = { s, f, kn }; body.add(lg); legs.push(lg); });
      neck.position.set(0, 0.88, 0.68); tl.position.set(0, 0.66, -0.52);
    }
    neck.add(hd); g.add(body, neck); g.add(tl); if (o.wet) { body.scale.set(0.72, 1, 1); hd.scale.set(0.93, 0.95, 0.95); for (let i = 0; i < 26; i++) { const r = H.rng(i + 3), c = K.mesh(new T.ConeGeometry(0.035, 0.13, 4), i % 3 ? P.fur : P.dark, { seed: i }); const a = r() * 6.28, z = r.range(-0.45, 0.4); c.position.set(Math.cos(a) * 0.2, 0.55 + Math.sin(a) * 0.16 - 0.04, z); c.rotation.z = Math.PI + Math.cos(a) * 0.3; body.add(c); } }
    g.traverse((m) => { if (m.isMesh && m.geometry.type === 'x') m.castShadow = false; });
    const ny = neck.position.y, nz = neck.position.z;
    return { g, hd, neck, body, legs, arms, tl,
      set(q = {}) { hd.userData.set(q); const br = Math.sin((q.t || 0) * 5) * 0.012; body.scale.y = 1 + br; neck.position.set(q.nx || 0, ny + br + (q.ny || 0), nz + (q.nz || 0)); hd.rotation.set(q.hx || 0, q.hy || 0, q.hz || 0, 'YXZ');
        const wk = q.walk; legs.forEach((l) => { const { s, f, kn } = l.userData, ph = (wk || 0) * Math.PI * 2 + (s * f > 0 ? 0 : Math.PI), a = wk == null ? 0 : 1; l.rotation.x = -Math.sin(ph) * 0.48 * a + (q.crouch || 0) * (f > 0 ? -0.5 : 0.35); kn.rotation.x = Math.max(0, Math.cos(ph)) * 0.75 * a + (q.crouch || 0) * (f > 0 ? 0.9 : -0.5); }); if (q.crouch) body.position.y = -q.crouch * 0.12; else body.position.y = wk == null ? 0 : Math.abs(Math.sin(wk * Math.PI * 2)) * 0.025;
        const tw = q.tail ?? 0.5, tt = (q.t || 0); tl.rotation.set(o.pose === 'sit' ? -1.45 : -0.95 + (q.tailUp || 0) * 0.85, 0, 0); tl.userData.segs.forEach((sg, i) => { if (!i) return; sg.rotation.set(o.pose === 'sit' ? (i > 5 ? -0.12 : 0.0) : 0.1 - (q.tailUp || 0) * 0.06 + (i > 5 ? 0.18 * (q.tailUp || 0) : 0), 0, (o.pose === 'sit' ? -0.34 : 0) + Math.sin(tt * 3.2 - i * 0.55) * 0.12 * tw * 2); }); } };
  };
  K.blink = (t, seed = 0) => { const u = (t + seed * 0.71) % 2.6; return u < 0.16 ? Math.sin(u / 0.16 * Math.PI) : 0; };

  // ------------------------------------------------ the person ------------------------------------------------
  const SK = '#b87650', SKD = '#a3633f', HAIR = '#2f2430';
  K.person = function (o = {}) {
    const g = grp(), robe = o.robe || '#e9b23c', robeD = o.robeD || '#c88e24', up = grp([0, 0, 0]); const legs = [];
    for (const s of [-1, 1]) { const l = grp([s * 0.3, 1.55, 0], K.loft([[0, 0, 0, 0.24, 0.25], [0, -0.5, 0, 0.19, 0.21], [0, -0.85, -0.03, 0.2, 0.22], [0, -1.35, 0, 0.12, 0.13], [0, -1.48, 0.02, 0.13, 0.15]], 8, SK, { seed: 3 })); l.add(K.ico(0.2, 1, SK, { p: [0, -1.45, 0.17], s: [0.85, 0.5, 1.6], seed: 4 })); for (let i = 0; i < 4; i++) l.add(K.ico(0.06 - i * 0.006, 1, SKD, { p: [s * (-0.1 + i * 0.07), -1.48, 0.46 - i * 0.02] })); g.add(l); legs.push(l); }
    const open = o.robe !== false;
    if (o.foam) { up.add(K.loft([[0, 1.3, 0, 0.5, 0.36], [0, 2.4, 0, 0.5, 0.36], [0, 3.4, 0, 0.62, 0.34], [0, 3.7, 0, 0.3, 0.22]], 9, SK, { seed: 2 })); const r = H.rng(8); for (let i = 0; i < 120; i++) { const a = r() * 6.28, y = r.range(1.2, 3.45), rr = y > 3 ? 0.55 : 0.5; up.add(K.ico(r.range(0.13, 0.24), 1, r.chance(0.2) ? '#dceef2' : '#ffffff', { p: [Math.cos(a) * rr, y, Math.sin(a) * 0.38], j: 0.03, seed: i + 1 })); } }
    else { up.add(K.loft([[0, 1.0, 0, 0.72, 0.52], [0, 1.5, 0, 0.68, 0.5], [0, 2.2, 0, 0.56, 0.42], [0, 2.4, 0, 0.5, 0.38], [0, 2.7, 0, 0.56, 0.4], [0, 3.35, 0, 0.66, 0.38], [0, 3.62, 0, 0.42, 0.28], [0, 3.72, 0, 0.24, 0.22]], 10, robe, { seed: 6, fn: (x, y, z) => (y > 2.18 && y < 2.45 ? robeD : z > 0.2 && Math.abs(x) < (y > 2.4 ? (y - 2.3) * 0.28 : 0.06) ? '#fff3d6' : robe) })); }
    const arms = []; for (const s of [-1, 1]) { const sl = o.foam ? SK : robe, a = grp([s * 0.6, 3.38, 0]), low = grp([0, -0.82, 0]); a.add(K.loft([[0, 0.05, 0, 0.2, 0.2], [0, -0.4, 0, 0.19, 0.19], [0, -0.85, 0, 0.17, 0.17]], 7, sl, { seed: 7 })); low.add(K.loft([[0, 0.04, 0, 0.175, 0.175], [0, -0.45, 0, o.foam ? 0.13 : 0.23, o.foam ? 0.13 : 0.23]], 7, sl, { seed: 8 }), K.loft([[0, -0.4, 0, 0.11, 0.11], [0, -0.7, 0, 0.09, 0.09]], 6, SK, { seed: 9 }), K.ico(0.17, 1, SK, { p: [0, -0.82, 0], s: [0.8, 1.1, 0.7] })); low.add(K.ico(0.07, 1, SKD, { p: [-s * 0.13, -0.76, 0.06] })); a.add(low); a.userData = { s, low }; up.add(a); arms.push(a); }
    const hg = grp([0, 4.3, 0.02]); up.add(K.cyl(0.17, 0.2, 0.4, 7, SKD, [0, 3.82, 0]));
    hg.add(K.ico(0.46, 2, SK, { seed: 5, def: (x, y, z) => [x * 0.95, y * 1.1, z * 0.95] }));
    const lids = []; for (const s of [-1, 1]) { hg.add(K.ico(0.1, 1, SKD, { p: [s * 0.45, -0.02, 0], s: [0.5, 1, 0.8] })); const e = grp([s * 0.165, 0.06, 0.4], K.ico(0.088, 2, '#ffffff', { s: [1, 1.1, 0.5], j: 0 }), K.ico(0.045, 1, '#2a1f22', { p: [0, 0, 0.038], s: [1, 1.1, 0.5], j: 0 })); hg.add(e); const lid = K.box(0.2, 0.2, 0.06, SKD, [s * 0.165, 0.06, 0.425]); lids.push(lid); hg.add(lid); hg.add(K.box(0.19, 0.045, 0.05, HAIR, [s * 0.17, 0.235, 0.42])); }
    const ns = K.mesh(new T.ConeGeometry(0.07, 0.17, 4), SKD); ns.position.set(0, -0.05, 0.47); hg.add(ns);
    const mo = K.ico(0.12, 2, '#6b2830', { p: [0, -0.23, 0.385], s: [1.15, 1, 0.45] }); hg.add(mo); hg.add();
    if (o.foamHair) { const r = H.rng(4); for (let i = 0; i < 34; i++) { const a = r() * 6.28, b = r.range(0.1, 1.15); hg.add(K.ico(r.range(0.15, 0.26), 1, r.chance(0.25) ? '#dceef2' : '#ffffff', { p: [Math.cos(a) * Math.sin(b) * 0.46, 0.14 + Math.cos(b) * 0.5, Math.sin(a) * Math.sin(b) * 0.46 - 0.06], j: 0.03, seed: i + 2 })); } for (let i = 0; i < 4; i++) hg.add(K.ico(0.17 - i * 0.03, 1, '#ffffff', { p: [0.03 * i, 0.72 + i * 0.17, 0], j: 0.03 })); }
    else if (o.towel) { hg.add(K.loft([[0, 0.15, -0.05, 0.52, 0.5], [0, 0.4, -0.06, 0.54, 0.52], [0.05, 0.68, -0.08, 0.36, 0.36], [0.18, 0.9, -0.1, 0.18, 0.18]], 9, '#f3efe4', { seed: 6, fn: (x, y) => (Math.abs((y * 6 + x * 3) % 1) < 0.25 ? '#8fb8ad' : '#f3efe4') })); }
    else { const r = H.rng(14); for (let i = 0; i < 46; i++) { const a = r() * 6.28, b = r.range(0.0, 1.5); const z = Math.sin(a) * Math.sin(b) * 0.46; if (z > 0.28 && b > 0.85) continue; hg.add(K.ico(r.range(0.14, 0.2), 1, HAIR, { p: [Math.cos(a) * Math.sin(b) * 0.46, 0.1 + Math.cos(b) * 0.5, z - 0.05], seed: i })); } }
    up.add(hg); g.add(up);
    return { g, up, hg, arms, legs, set(q = {}) { hg.rotation.set(q.hx || 0, q.hy || 0, q.hz || 0); lids.forEach((l) => { const k = q.lid || 0; l.visible = k > 0.05; l.scale.y = k; l.position.y = 0.06 + 0.1 * (1 - k); }); mo.scale.set(1, 0.18 + (q.mouth || 0), 1); (q.arms || []).forEach((a, i) => { arms[i].rotation.set(a[0], 0, a[1]); arms[i].userData.low.rotation.set(a[2] || 0, 0, a[3] || 0); }); (q.legs || []).forEach((a, i) => { legs[i].rotation.x = a; }); } };
  };

  // ------------------------------------------------ set parts ------------------------------------------------
  // tiled surface: one InstancedMesh of slightly different tiles over a grout plane. axis 'z' wall facing +z, 'x' facing +x, 'y' floor
  K.tiles = function (w, h, s, cols, grout, o = {}) {
    const nx = Math.ceil(w / s), ny = Math.ceil(h / s), n = nx * ny, r = H.rng(o.seed || 7), im = new T.InstancedMesh(new T.BoxGeometry(s * 0.95, s * 0.95, 0.06), new T.MeshLambertMaterial({ flatShading: true }), n), m = new T.Matrix4();
    let i = 0; for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { m.makeRotationFromEuler(new T.Euler((r() - 0.5) * 0.035, (r() - 0.5) * 0.035, 0)); m.setPosition((x + 0.5 - nx / 2) * s, (y + 0.5 - ny / 2) * s, 0); im.setMatrixAt(i, m); const c = col(o.pick ? o.pick(x, y, r, ny) : cols[Math.floor(r() * cols.length)]), k = 1 + (r() - 0.5) * 0.08; c.multiplyScalar(k); im.setColorAt(i, c); i++; }
    im.receiveShadow = true; const gp = new T.Mesh(new T.PlaneGeometry(w + 1, h + 1), new T.MeshLambertMaterial({ color: grout })); gp.position.z = -0.01; gp.receiveShadow = true; return grp(null, im, gp);
  };
  K.scene = function (bg, o = {}) {
    const s = new T.Scene(); s.background = col(bg); if (o.fog) s.fog = new T.Fog(o.fog[0], o.fog[1], o.fog[2]);
    s.add(new T.HemisphereLight(o.sky || '#fff6e6', o.gnd || '#a98f86', o.hemi ?? 1.9)); const d = new T.DirectionalLight(o.sun || '#ffe6bd', o.dir ?? 2.2); d.position.set(...(o.lp || [4, 9, 6])); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); const e = o.ext || 7; Object.assign(d.shadow.camera, { left: -e, right: e, top: e, bottom: -e, near: 0.5, far: 40 }); d.shadow.bias = -0.0008; d.shadow.normalBias = 0.03; d.shadow.radius = 4; s.add(d, d.target); s.userData.sun = d; return s;
  };
  K.heart = (c, s = 1) => { const sh = new T.Shape(); sh.moveTo(0, -0.5); sh.lineTo(-0.5, 0.05); sh.lineTo(-0.42, 0.38); sh.lineTo(-0.2, 0.46); sh.lineTo(0, 0.26); sh.lineTo(0.2, 0.46); sh.lineTo(0.42, 0.38); sh.lineTo(0.5, 0.05); const g = new T.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.07, bevelSegments: 1 }); g.center(); g.scale(s, s, s); return K.mesh(g, c, { j: 0.1 }); };
  K.note = (c) => grp(null, K.ico(0.12, 1, c, { s: [1.2, 0.9, 0.8] }), K.box(0.05, 0.5, 0.05, c, [0.11, 0.26, 0]), K.box(0.2, 0.1, 0.05, c, [0.2, 0.46, 0]));
  // falling water: stretched drops, position is a pure function of t
  K.rain = function (n, box, o = {}) { const im = new T.InstancedMesh(new T.BoxGeometry(o.w || 0.022, o.l || 0.32, o.w || 0.022), new T.MeshBasicMaterial({ color: o.c || '#d9f1f7', transparent: true, opacity: o.a ?? 0.8 }), n), r = H.rng(o.seed || 3), D = []; for (let i = 0; i < n; i++) D.push([r(), r(), r(), 0.8 + r() * 0.5]); const m = new T.Matrix4(); im.frustumCulled = false;
    im.userData.upd = (t) => { D.forEach((d, i) => { const u = (d[1] + t * (o.v || 1.6) * d[3]) % 1, sp = o.spread ? 0.25 + 0.75 * u : 1; m.makeTranslation(box[0] + (d[0] - 0.5) * box[3] * sp, box[1] + box[4] * (1 - u), box[2] + (d[2] - 0.5) * box[5] * sp); im.setMatrixAt(i, m); }); im.instanceMatrix.needsUpdate = true; }; return im; };
  K.splash = function (n, p, o = {}) { const g = grp(p), r = H.rng(o.seed || 11), D = []; for (let i = 0; i < n; i++) { const m = K.ico(o.s || 0.05, 0, o.c || '#e6f6fa', { cast: false }); g.add(m); D.push([m, r() * 6.28, 0.4 + r(), r()]); } g.userData.upd = (t) => D.forEach(([m, a, v, ph]) => { const u = (t * 2.4 + ph) % 1; m.position.set(Math.cos(a) * u * v * (o.r || 0.6), (u * 1.4 - u * u * 1.5) * v * (o.h || 0.6), Math.sin(a) * u * v * (o.r || 0.6)); m.scale.setScalar(1 - u * 0.7); }); return g; };
  K.tub = function () { const g = grp(), c = '#fbf6ee'; g.add(K.box(5.4, 1.1, 0.16, c, [0, 0.6, 0.85]), K.box(5.4, 1.1, 0.16, c, [0, 0.6, -0.85]), K.box(0.16, 1.1, 1.7, c, [-2.65, 0.6, 0]), K.box(0.16, 1.1, 1.7, c, [2.65, 0.6, 0]), K.box(5.3, 0.14, 1.7, '#eae4da', [0, 0.14, 0]));
    g.add(K.box(5.6, 0.14, 0.32, '#ffffff', [0, 1.2, 0.87]), K.box(5.6, 0.14, 0.32, '#ffffff', [0, 1.2, -0.87]), K.box(0.32, 0.14, 2, '#ffffff', [-2.67, 1.2, 0]), K.box(0.32, 0.14, 2, '#ffffff', [2.67, 1.2, 0])); for (const x of [-2.1, 2.1]) for (const z of [0.8, -0.8]) g.add(K.ico(0.16, 1, '#d8a441', { p: [x, 0.08, z] })); return g; };
  K.showerHead = () => grp(null, K.cyl(0.06, 0.06, 1.2, 6, '#d8a441', [0, 0.5, -0.6]), (() => { const m = K.cyl(0.06, 0.06, 0.8, 6, '#d8a441', [0, 0.95, -0.25]); m.rotation.x = 1.3; return m; })(), K.cyl(0.16, 0.42, 0.22, 9, '#e3b657', [0, 0.75, 0.1]), K.cyl(0.38, 0.38, 0.03, 9, '#8e6a2c', [0, 0.63, 0.1]));
  K.duck = () => grp(null, K.ico(0.24, 1, '#f5c331', { s: [1, 0.8, 1.25] }), K.ico(0.16, 1, '#f5c331', { p: [0, 0.27, 0.14] }), (() => { const b = K.mesh(new T.ConeGeometry(0.07, 0.15, 4), '#e2742c'); b.position.set(0, 0.25, 0.33); b.rotation.x = 1.57; return b; })(), K.ico(0.025, 1, '#222', { p: [-0.07, 0.32, 0.27] }), K.ico(0.025, 1, '#222', { p: [0.07, 0.32, 0.27] }));
  K.door = (c = '#b5714a', cd = '#95583a') => { const g = grp(null, K.box(2.5, 5.4, 0.16, c, [0, 2.7, 0])); for (const y of [1.5, 3.9]) for (const x of [-0.55, 0.55]) g.add(K.box(0.8, 1.75, 0.08, cd, [x, y, 0.08])); g.add(K.ico(0.13, 1, '#e3b657', { p: [1, 2.6, 0.18] })); return g; };
  K.frame = (c) => grp(null, K.box(0.26, 5.7, 0.3, c, [-1.4, 2.85, 0]), K.box(0.26, 5.7, 0.3, c, [1.4, 2.85, 0]), K.box(3.06, 0.28, 0.3, c, [0, 5.6, 0]));
  K.plant = (c = '#4f8a5b') => { const g = grp(null, K.cyl(0.34, 0.24, 0.5, 8, '#c9683f', [0, 0.25, 0])); for (let i = 0; i < 9; i++) { const l = K.loft([[0, 0, 0, 0.03, 0.02], [0, 0.4, 0.12, 0.16, 0.03], [0, 0.8, 0.36, 0.1, 0.02], [0, 1.0, 0.6, 0.01, 0.01]], 4, i % 2 ? c : '#6ba571', { seed: i + 1 }); l.position.y = 0.45; l.rotation.y = i * 0.72; l.scale.setScalar(0.8 + (i % 3) * 0.2); g.add(l); } return g; };
})();
