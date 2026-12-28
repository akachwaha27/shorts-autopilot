// Brick Toy kit for Zorbly (our own code on three.js, MIT): rounded glossy bricks with studs, merged static builds,
// a brick-built sloth, a brick jaguar, moths, a brick tree and a real desk with a blurred room behind.
// Never a branded minifigure: every character is built from bricks. Pure functions of t.
(function () {
  const T = THREE, K = (window.BK = {}), PI = Math.PI;
  const geoCache = {};
  // rounded brick body: w x d footprint, h tall, bottom at y=0, centred on x/z
  function rbox(w, d, h) {
    const key = 'b' + w + '_' + d + '_' + h; if (geoCache[key]) return geoCache[key];
    const bev = Math.min(0.06, h * 0.2), r = 0.1, W = w - 0.04 - 2 * bev, D = d - 0.04 - 2 * bev, s = new T.Shape();
    s.moveTo(-W / 2 + r, -D / 2); s.lineTo(W / 2 - r, -D / 2); s.quadraticCurveTo(W / 2, -D / 2, W / 2, -D / 2 + r); s.lineTo(W / 2, D / 2 - r); s.quadraticCurveTo(W / 2, D / 2, W / 2 - r, D / 2);
    s.lineTo(-W / 2 + r, D / 2); s.quadraticCurveTo(-W / 2, D / 2, -W / 2, D / 2 - r); s.lineTo(-W / 2, -D / 2 + r); s.quadraticCurveTo(-W / 2, -D / 2, -W / 2 + r, -D / 2);
    const g = new T.ExtrudeGeometry(s, { depth: h - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 3 });
    g.rotateX(-PI / 2); g.translate(0, bev, 0); return (geoCache[key] = g.toNonIndexed());
  }
  function cyl(r, h, n = 20) { const key = 'c' + r + '_' + h + '_' + n; if (geoCache[key]) return geoCache[key]; const g = new T.CylinderGeometry(r, r, h, n); g.translate(0, h / 2, 0); return (geoCache[key] = g.toNonIndexed()); }
  const STUD = () => cyl(0.3, 0.18, 14);
  K.rbox = rbox; K.cyl = cyl;
  // materials: glossy ABS (clearcoat) for bricks, matte for big plates
  const mats = {};
  K.mat = (c, o = {}) => { const key = c + (o.matte ? 'm' : '') + (o.glow ? 'g' : '') + (o.op || ''); if (mats[key]) return mats[key];
    const m = o.matte ? new T.MeshStandardMaterial({ color: c, roughness: 0.62, metalness: 0, envMapIntensity: 0.5 })
      : new T.MeshPhysicalMaterial({ color: c, roughness: 0.26, metalness: 0, clearcoat: 0.85, clearcoatRoughness: 0.08, envMapIntensity: 0.9 });
    if (o.op) { m.transparent = true; m.opacity = o.op; m.depthWrite = false; } if (o.glow) { m.emissive = new T.Color(c); m.emissiveIntensity = 0.5; }
    return (mats[key] = m); };
  // Builder: collect parts per colour, merge into one mesh per colour (static builds stay cheap)
  K.Builder = class {
    constructor() { this.parts = {}; }
    add(geo, m, c, o) { const k = c + (o && o.matte ? '|m' : '') + (o && o.op ? '|o' + o.op : ''); (this.parts[k] = this.parts[k] || []).push([geo, m]); return this; }
    brick(x, y, z, w, d, h, c, o = {}) { const m = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(o.rx || 0, o.ry || 0, o.rz || 0)), new T.Vector3(1, 1, 1));
      this.add(rbox(w, d, h), m, c, o); if (o.studs !== false) for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) { const sm = new T.Matrix4().makeTranslation(i - (w - 1) / 2, h, j - (d - 1) / 2); this.add(STUD(), m.clone().multiply(sm), c, o); } return this; }
    plate(x, y, z, w, d, c, o = {}) { return this.brick(x, y, z, w, d, 0.4, c, o); }
    round(x, y, z, r, h, c, o = {}) { const m = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(o.rx || 0, o.ry || 0, o.rz || 0)), new T.Vector3(1, 1, 1));
      this.add(cyl(r, h), m, c, o); if (o.studs !== false) { const n = r > 0.8 ? 4 : 1, sp = r > 0.8 ? 0.5 : 0; for (let i = 0; i < n; i++) { const a = n > 1 ? (i % 2 - 0.5) * 2 * sp : 0, b = n > 1 ? ((i >> 1) - 0.5) * 2 * sp : 0; this.add(STUD(), m.clone().multiply(new T.Matrix4().makeTranslation(a, h, b)), c, o); } } return this; }
    geo(geo, x, y, z, c, o = {}) { const m = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(o.rx || 0, o.ry || 0, o.rz || 0)), new T.Vector3(...(o.s || [1, 1, 1]))); return this.add(geo.index ? geo.toNonIndexed() : geo, m, c, o); }
    build() { const g = new T.Group(); for (const k in this.parts) { const [c, f] = k.split('|'), list = this.parts[k]; let n = 0; list.forEach(([geo]) => (n += geo.attributes.position.count));
        const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3); let off = 0; const v = new T.Vector3(), nm = new T.Matrix3();
        list.forEach(([geo, m]) => { const p = geo.attributes.position, q = geo.attributes.normal; nm.getNormalMatrix(m); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m); pos.set([v.x, v.y, v.z], (off + i) * 3); v.fromBufferAttribute(q, i).applyMatrix3(nm).normalize(); nor.set([v.x, v.y, v.z], (off + i) * 3); } off += p.count; });
        const bg = new T.BufferGeometry(); bg.setAttribute('position', new T.BufferAttribute(pos, 3)); bg.setAttribute('normal', new T.BufferAttribute(nor, 3));
        const o = f === 'm' ? { matte: true } : f && f[0] === 'o' ? { op: +f.slice(1) } : {}; const mesh = new T.Mesh(bg, K.mat(c, o)); mesh.castShadow = !o.op; mesh.receiveShadow = true; g.add(mesh); } return g; }
  };
  const grp = (p, ...kids) => { const g = new T.Group(); if (p) g.position.set(...p); kids.forEach((k) => g.add(k)); return g; }; K.grp = grp;
  const one = (fn) => { const b = new K.Builder(); fn(b); return b.build(); }; K.one = one;
  const sph = (r, c, o = {}) => { const m = new T.Mesh(new T.SphereGeometry(r, 18, 12), o.basic ? new T.MeshBasicMaterial({ color: c }) : K.mat(c, o)); if (o.s) m.scale.set(...o.s); if (o.p) m.position.set(...o.p); m.castShadow = !o.basic; return m; }; K.sph = sph;
  const claw = (c) => { const g = new T.TorusGeometry(0.55, 0.085, 6, 10, PI * 0.62); return new T.Mesh(g, K.mat(c)); };

  // ---------------------------------------------- the sloth ----------------------------------------------
  // origin = hips centre; faces +z; head on top (y ~ 4.9). P palette: fur, dark, face, mask
  K.SLOTH = { fur: '#8c7356', dark: '#5f4a36', face: '#e9d6b0', mask: '#3b2a1e', belly: '#a68a68', claw: '#efe3c6' };
  K.MATE = { fur: '#b39c7d', dark: '#86705a', face: '#f3e5c6', mask: '#4a3627', belly: '#c6b293', claw: '#f4ead2' };
  K.sloth = function (P = K.SLOTH, o = {}) {
    const g = grp(), body = grp(); g.add(body);
    body.add(one((b) => { b.brick(0, 0, 0, 3, 2, 1.2, P.fur); b.brick(0, 1.2, 0, 3, 2, 1.2, P.fur); b.brick(0, 2.4, 0, 3, 2, 1.2, P.fur, { studs: false });
      b.plate(0, 0.5, 0.55, 2, 1, P.belly, { rx: PI / 2, studs: false }); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) b.plate(s * 1.62, 0.3 + i * 1.15, -0.2 + (i % 2) * 0.3, 1, 1, P.dark, { rz: s * 1.2, studs: false }); }));
    // algae patches (shown by o.algae amount)
    const algae = []; { const r = H.rng(7); for (let i = 0; i < 22; i++) { const m = one((b) => b.plate(0, 0, 0, 1, 1, ['#6f9a3c', '#86ad44', '#5b8a34'][i % 3], { studs: true })); const side = r(); if (side < 0.55) { m.position.set(r.range(-1.2, 1.2), r.range(0.2, 3.3), -1.0); m.rotation.x = -PI / 2; } else { const s = side < 0.78 ? -1 : 1; m.position.set(s * 1.5, r.range(0.2, 3.3), r.range(-0.7, 0.7)); m.rotation.z = s * -PI / 2; m.rotation.y = 0; } m.scale.setScalar(0.01); body.add(m); algae.push(m); } }
    // head
    const neck = grp([0, 3.6, 0]); body.add(neck); const head = grp([0, 0, 0]); neck.add(head);
    head.add(one((b) => { b.round(0, 0, 0, 1.55, 2.3, P.fur); }));
    const face = grp([0, 1.05, 1.32]); head.add(face);
    face.add(one((b) => { b.round(0, 0, 0, 1.25, 0.32, P.face, { rx: PI / 2, studs: false }); }));
    const eyes = [], lids = [];
    for (const s of [-1, 1]) {
      const st = one((b) => b.brick(0, 0, 0, 1, 2, 0.3, P.mask, { rx: PI / 2, studs: false })); st.scale.set(0.62, 0.9, 0.55); st.position.set(s * 0.74, -0.02, 0.3); st.rotation.z = s * 1.12; face.add(st);
      const e = sph(0.24, '#141110', { p: [s * 0.46, 0.1, 0.5] }); face.add(e); eyes.push(e); e.add(sph(0.07, '#ffffff', { basic: true, p: [0.08, 0.09, 0.19] }));
      const lid = sph(0.255, P.mask, { s: [1, 0.05, 1], p: [s * 0.46, 0.1, 0.5] }); face.add(lid); lids.push(lid);
    }
    const nose = sph(0.24, '#211814', { s: [1.25, 0.8, 0.8], p: [0, -0.33, 0.48] }); face.add(nose);
    const mouth = grp([0, -0.6, 0.38]); face.add(mouth); { const m = new T.Mesh(new T.TorusGeometry(0.3, 0.06, 6, 14, PI), K.mat('#3a2a20')); m.rotation.z = PI; mouth.add(m); const op = sph(0.22, '#4a2028', { s: [1.2, 0.8, 0.3], p: [0, -0.16, -0.02] }); op.name = 'open'; mouth.add(op); }
    const chew = sph(0.2, '#5f8a3a', { s: [1.4, 0.5, 0.6], p: [0, -0.72, 0.42] }); chew.visible = false; face.add(chew);
    // limbs: shoulder groups -> upper -> lower -> claws
    function limb(x, y, len1, len2, nC) { const sh = grp([x, y, 0]); sh.userData.l = [len1, len2]; const up = new T.Mesh(cyl(0.48, len1), K.mat(P.fur)); up.rotation.x = PI; up.castShadow = true; sh.add(up); const el = grp([0, -len1, 0]); sh.add(el); const lo = new T.Mesh(cyl(0.42, len2), K.mat(P.fur)); lo.rotation.x = PI; lo.castShadow = true; el.add(lo);
      const hd = grp([0, -len2, 0]); el.add(hd); hd.add(sph(0.46, P.dark, { s: [1, 0.7, 1] })); for (let i = 0; i < nC; i++) { const c = claw(P.claw); c.rotation.set(0, PI / 2, PI * 1.05); c.position.set((i - (nC - 1) / 2) * 0.28, -0.1, 0.0); hd.add(c); } return { sh, el, hd, l1: len1, l2: len2 }; }
    const arms = [limb(-1.85, 3.1, 2.3, 2.3, 3), limb(1.85, 3.1, 2.3, 2.3, 3)], legs = [limb(-1.05, 0.5, 1.7, 1.6, 2), limb(1.05, 0.5, 1.7, 1.6, 2)];
    arms.concat(legs).forEach((l) => body.add(l.sh));
    const tail = sph(0.45, P.dark, { p: [0, 0.3, -1.05], s: [1, 0.8, 1] }); body.add(tail);
    const api = { g, body, head, neck, face, arms, legs, eyes, lids, tail, chew, algae,
      set(q = {}) { const t = q.t || 0;
        if (q.ik) { ['arms', 'legs'].forEach((nm) => (q.ik[nm] || []).forEach((tg, i) => { if (tg) K.ik(nm === 'arms' ? arms[i] : legs[i], tg, q.ik.pole && q.ik.pole[nm] ? q.ik.pole[nm][i] : [i ? 1 : -1, 0, 0]); })); }
        if (!q.ik || !q.ik.arms) (q.arms || [[0, 0, 0], [0, 0, 0]]).forEach((a, i) => { arms[i].sh.rotation.set(a[0], a[3] || 0, a[1]); arms[i].el.rotation.set(a[2], 0, 0); arms[i].hd.rotation.set(a[4] || 0, 0, 0); });
        if (!q.ik || !q.ik.legs) (q.legs || [[0, 0, 0], [0, 0, 0]]).forEach((a, i) => { legs[i].sh.rotation.set(a[0], a[3] || 0, a[1]); legs[i].el.rotation.set(a[2], 0, 0); });
        head.rotation.set(q.hx || 0, q.hy || 0, q.hz || 0, 'YXZ'); body.rotation.set(q.bx || 0, q.by || 0, q.bz || 0);
        const bl = q.lid != null ? q.lid : K.blink(t, q.bs || 0); lids.forEach((l) => { l.scale.y = Math.max(0.05, bl); l.visible = bl > 0.06; });
        eyes.forEach((e) => { const k = q.wide ? 1.35 : 1; e.scale.setScalar(k); e.position.x = Math.sign(e.position.x) * 0.46 + (q.lx || 0) * 0.08; e.position.y = 0.1 + (q.ly || 0) * 0.08; });
        mouth.getObjectByName('open').scale.set(1.2 * (q.mouth || 0) + 0.001, 0.8 * (q.mouth || 0) + 0.001, 0.3); chew.visible = !!q.chew; if (q.chew) chew.scale.set(1.4 * (0.8 + 0.3 * Math.abs(Math.sin(t * 9))), 0.5, 0.6);
        const al = q.algae || 0; algae.forEach((m, i) => { const k = H.clamp(al * algae.length - i, 0, 1); m.scale.setScalar(Math.max(0.01, H.ease.back(k))); m.visible = k > 0.01; });
        tail.position.x = (q.tailX || 0); g.scale.setScalar(q.scale || 1); } };
    return api;
  };
  // two-bone IK in body space: limb.sh's parent is the body; target and pole are body-local
  K.ik = function (lb, tg, pole) { const Sv = lb.sh.position.clone(), Hv = new T.Vector3(...tg), d = Hv.clone().sub(Sv), l1 = lb.l1, l2 = lb.l2 + 0.35; let dist = Math.min(d.length(), l1 + l2 - 0.02); dist = Math.max(dist, Math.abs(l1 - l2) + 0.02); const dn = d.normalize();
    const p = new T.Vector3(...pole); p.addScaledVector(dn, -p.dot(dn)).normalize(); const a1 = Math.acos(H.clamp((l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist), -1, 1)); const u = dn.clone().multiplyScalar(Math.cos(a1)).addScaledVector(p, Math.sin(a1));
    const down = new T.Vector3(0, -1, 0); lb.sh.quaternion.setFromUnitVectors(down, u); const Ev = Sv.clone().addScaledVector(u, l1), v = Sv.clone().addScaledVector(dn, dist).sub(Ev).normalize(); v.applyQuaternion(lb.sh.quaternion.clone().invert()); lb.el.quaternion.setFromUnitVectors(down, v); lb.hd.rotation.set(0, 0, 0); };
  K.blink = (t, s = 0) => { const u = (t + 1.1 + s * 0.83) % 3.1; return u < 0.17 ? Math.sin(u / 0.17 * PI) : 0; };

  // ---------------------------------------------- the jaguar ----------------------------------------------
  K.jaguar = function () {
    const Y = '#e2a23a', Yd = '#c9852a', CR = '#f3e2bf', BL = '#1e1915';
    const g = grp(), body = grp([0, 2.4, 0]); g.add(body);
    body.add(one((b) => { b.brick(0, 0, 0, 3, 6, 1.2, Y); b.brick(0, 1.2, 0, 3, 6, 1.2, Y); b.plate(0, -0.4, 0, 2, 5, CR, { studs: false });
      const r = H.rng(5); for (let i = 0; i < 12; i++) b.round(r.range(-1, 1), 2.4, r.range(-2.4, 2.4), 0.42, 0.22, BL, { studs: false });
      for (let i = 0; i < 8; i++) { const s = i % 2 ? 1 : -1; b.round(s * 1.52, r.range(0.4, 2), r.range(-2.4, 2.4), 0.36, 0.1, BL, { rz: s * PI / 2, studs: false }); } }));
    const legs = []; for (const [x, z] of [[-1, 2.2], [1, 2.2], [-1, -2.2], [1, -2.2]]) { const l = grp([x, 0.2, z]); const m = new T.Mesh(cyl(0.5, 2.6), K.mat(Y)); m.rotation.x = PI; m.castShadow = true; l.add(m); l.add(sph(0.55, Y, { p: [0, -2.6, 0.15], s: [1, 0.55, 1.3] })); body.add(l); legs.push(l); }
    const head = grp([0, 1.8, 3.2]); body.add(head);
    head.add(one((b) => { b.brick(0, 0, 0, 3, 3, 1.2, Y); b.brick(0, 1.2, 0, 3, 3, 1.2, Y); b.brick(0, 0.1, 1.9, 2, 1, 1.2, CR, { studs: false }); b.round(0, 1.1, 2.45, 0.32, 0.2, BL, { rx: PI / 2, studs: false });
      for (const s of [-1, 1]) { b.brick(s * 1.05, 2.4, -0.3, 1, 1, 0.8, Yd, { rz: s * 0.25 }); b.round(s * 1.52, 0.6, 0.3, 0.22, 0.08, BL, { rz: s * PI / 2, studs: false }); } }));
    const eyes = []; for (const s of [-1, 1]) { const e = sph(0.42, '#d6d23c', { p: [s * 0.72, 1.55, 1.5], s: [1, 0.8, 0.5] }); const pu = new T.Mesh(rbox(0.12, 0.12, 0.55), K.mat(BL)); pu.position.set(0, -0.27, 0.3); e.add(pu); head.add(e); eyes.push(e); }
    const tail = grp([0, 1.8, -3]); body.add(tail); for (let i = 0; i < 5; i++) { const m = new T.Mesh(cyl(0.38, 1.0), K.mat(i % 2 ? BL : Y)); m.position.set(0, i * 0.3, -i * 0.9); m.rotation.x = -1.2; m.castShadow = true; tail.add(m); }
    return { g, body, head, legs, eyes, tail, set(q = {}) { const t = q.t || 0; head.rotation.set(q.hx || 0, q.hy || 0, 0); body.rotation.x = q.bx || 0; body.position.y = 2.4 + (q.by || 0);
      legs.forEach((l, i) => { l.rotation.x = q.run != null ? Math.sin(q.run * PI * 2 + (i % 2 ? PI : 0) + (i > 1 ? 0.5 : 0)) * 0.7 : (q.crouch || 0) * (i < 2 ? -0.6 : 0.6); });
      eyes.forEach((e) => e.scale.set(1, 0.8 * (q.squint != null ? q.squint : 1), 0.5)); tail.rotation.y = 0.3 * Math.sin(t * 2.2); } };
  };

  // ---------------------------------------------- moth, pellets, heart ----------------------------------------------
  K.moth = function () { const g = grp(); g.add(new T.Mesh(cyl(0.12, 0.7, 8), K.mat('#4e3b2a'))); g.children[0].rotation.x = PI / 2; g.children[0].position.z = -0.35;
    const wings = []; for (const s of [-1, 1]) { const sh = new T.Shape(); sh.moveTo(0, 0); sh.lineTo(s * 1.1, 0.45); sh.lineTo(s * 1.0, -0.6); sh.lineTo(0, -0.3); const geo = new T.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false }); geo.rotateX(PI / 2); const w = new T.Mesh(geo, K.mat('#efe2c4')); const dot = sph(0.13, '#6b4a2f', { p: [s * 0.55, 0.06, 0.05], s: [1, 0.3, 1] }); w.add(dot); w.castShadow = true; const wg = grp(null, w); g.add(wg); wings.push([wg, s]); }
    g.add(sph(0.05, '#2a1f18', { basic: true, p: [-0.06, 0.06, 0.08] }), sph(0.05, '#2a1f18', { basic: true, p: [0.06, 0.06, 0.08] }));
    return { g, flap(t, k = 1) { wings.forEach(([w, s]) => (w.rotation.z = s * k * (0.2 + 0.7 * Math.abs(Math.sin(t * 22))))); } }; };
  K.pellet = () => { const m = new T.Mesh(cyl(0.42, 0.62, 12), K.mat('#4a3423')); m.castShadow = true; return m; };
  K.heart = function (c = '#d6334a') { const b = new K.Builder(), H2 = [[0, 1, 1, 0, 0, 1, 1, 0], [1, 1, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1, 1], [0, 1, 1, 1, 1, 1, 1, 0], [0, 0, 1, 1, 1, 1, 0, 0], [0, 0, 0, 1, 1, 0, 0, 0]];
    H2.forEach((row, i) => row.forEach((v, j) => { if (v) b.brick(j - 3.5, (5 - i) * 1.2, 0, 1, 1, 1.2, (i + j) % 5 ? c : '#f06a7e', { studs: i === 0 || !H2[i - 1][j] }); })); const g = b.build(); return g; };
  K.qmark = function (c = '#f2cd37') { const b = new K.Builder(), Q = ['01110', '11011', '00011', '00110', '00100', '00000', '00100']; Q.forEach((row, i) => row.split('').forEach((v, j) => { if (v === '1') b.brick(j - 2, (6 - i) * 1.2, 0, 1, 1, 1.2, c, { studs: i === 0 || Q[i - 1][j] !== '1' }); })); return b.build(); };

  // ---------------------------------------------- set: desk, room, tree, ground ----------------------------------------------
  function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
  K.room = function () { // big sphere around everything: a blurred real room (window light, shelves, plant)
    const tex = canvasTex(2048, 1024, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#d9d6cf'); g.addColorStop(0.5, '#c7c0b4'); g.addColorStop(0.62, '#a48a6c'); g.addColorStop(1, '#6e5640'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.filter = 'blur(28px)'; c.fillStyle = '#fbfaf4'; c.fillRect(120, 160, 360, 330); c.fillRect(560, 160, 300, 330); c.fillStyle = '#dfe9ee'; c.fillRect(140, 180, 320, 120);
      c.fillStyle = '#8a6b4b'; c.fillRect(1100, 200, 520, 30); c.fillRect(1100, 340, 520, 30); ['#a3423a', '#3d5d7a', '#d8b24a', '#4f7a5a', '#7b5a8a', '#c76f3a', '#2f4f6f'].forEach((q, i) => { c.fillStyle = q; c.fillRect(1120 + i * 66, 120, 50, 80); c.fillRect(1150 + i * 60, 262, 44, 78); });
      c.fillStyle = '#5c7f4a'; for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(1800 + Math.sin(i) * 80, 300 + i * 22, 90, 40, i, 0, 6.3); c.fill(); } c.fillStyle = '#b86a44'; c.fillRect(1760, 460, 100, 90);
      c.fillStyle = 'rgba(255,240,215,0.5)'; c.beginPath(); c.ellipse(700, 520, 500, 90, 0, 0, 6.3); c.fill(); });
    const m = new T.Mesh(new T.SphereGeometry(400, 48, 24), new T.MeshBasicMaterial({ map: tex, side: T.BackSide })); m.rotation.y = -0.9; return m; };
  K.desk = function () { const tex = canvasTex(1024, 1024, (c, w, h) => { c.fillStyle = '#b88a5a'; c.fillRect(0, 0, w, h); const r = H.rng(3); for (let i = 0; i < 260; i++) { c.strokeStyle = `rgba(${90 + r() * 40},${55 + r() * 30},${25 + r() * 20},${0.15 + r() * 0.25})`; c.lineWidth = 1 + r() * 4; c.beginPath(); const y = r() * h; c.moveTo(0, y); for (let x = 0; x <= w; x += 64) c.lineTo(x, y + Math.sin(x * 0.01 + i) * 10 + r() * 4); c.stroke(); }
      c.strokeStyle = 'rgba(60,35,18,0.5)'; c.lineWidth = 3; [0, 256, 512, 768].forEach((y) => { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }); });
    tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.repeat.set(6, 6); const m = new T.Mesh(new T.PlaneGeometry(700, 700), new T.MeshStandardMaterial({ map: tex, roughness: 0.55, envMapIntensity: 0.4 })); m.rotation.x = -PI / 2; m.position.y = -0.02; m.receiveShadow = true; return m; };
  K.mug = function () { const g = grp(); const pts = []; for (let i = 0; i <= 10; i++) pts.push(new T.Vector2(5 - (i === 10 ? 0.4 : 0), i * 1.3)); pts.push(new T.Vector2(4.5, 13)); pts.push(new T.Vector2(4.5, 0.6)); const m = new T.Mesh(new T.LatheGeometry(pts, 40), new T.MeshPhysicalMaterial({ color: '#e7e1d6', roughness: 0.3, clearcoat: 0.5, side: T.DoubleSide })); m.castShadow = m.receiveShadow = true; g.add(m);
    const hd = new T.Mesh(new T.TorusGeometry(3.2, 0.7, 10, 24, PI * 1.2), m.material); hd.position.set(5.3, 6.5, 0); hd.rotation.z = -PI * 0.6; g.add(hd); const cf = new T.Mesh(new T.CircleGeometry(4.4, 32), new T.MeshStandardMaterial({ color: '#4a2e1c', roughness: 0.2 })); cf.rotation.x = -PI / 2; cf.position.y = 11.5; g.add(cf); return g; };
  K.pencil = function () { const g = grp(); const b = new T.Mesh(new T.CylinderGeometry(0.55, 0.55, 22, 6), new T.MeshStandardMaterial({ color: '#e6b62e', roughness: 0.5 })); b.rotation.z = PI / 2; g.add(b); const tip = new T.Mesh(new T.ConeGeometry(0.55, 2, 6), new T.MeshStandardMaterial({ color: '#e8cfa6' })); tip.rotation.z = -PI / 2; tip.position.x = 12; g.add(tip); g.children.forEach((m) => (m.castShadow = true)); return g; };

  // tree: round trunk bricks, a side branch, leafy canopy of plates. Returns { g, branchY, trunkR }
  K.tree = function (o = {}) { const b = new K.Builder(), H0 = o.h || 30, TR = '#6b4a2f', TR2 = '#7d583a', r = H.rng(o.seed || 4);
    for (let i = 0; i < H0; i++) b.round(0, i * 1.2, 0, 1.95, 1.2, i % 3 === 1 ? TR2 : TR, { studs: i === H0 - 1, ry: i * 0.4 });
    for (const [a, l] of [[0.3, 2.6], [2.2, 2.2], [4.0, 2.4]]) b.brick(Math.cos(a) * l, 0, Math.sin(a) * l, 2, 1, 1.2, TR, { ry: -a }); // root flare
    const by = o.branchY || (H0 - 6) * 1.2; for (let i = 0; i < 8; i++) b.brick(2 + i * 1.0, by + (i > 5 ? 0.4 * (i - 5) : 0), 0, 1, 2, 1.2, i % 2 ? TR2 : TR, { studs: false }); // branch to +x
    const G = ['#2f7d3a', '#3e9142', '#237841', '#5aa84a', '#4b8f35']; const blob = (cx, cy, cz, R, n) => { for (let k = 0; k < n; k++) { const y = cy + r.range(-R * 0.5, R * 0.6), rr = R * Math.sqrt(Math.max(0, 1 - ((y - cy) / R) ** 2)), a = r() * PI * 2, d = rr * Math.sqrt(r()); const w = r.chance(0.5) ? 2 : 1; b.plate(cx + Math.cos(a) * d, y, cz + Math.sin(a) * d, w, r.chance(0.5) ? 2 : 1, G[(r() * 5) | 0], { ry: r() * PI }); } };
    blob(0, H0 * 1.2 + 2, 0, 7, 260); blob(9, by + 4, 0, 4.5, 120); blob(-5, H0 * 1.2 - 2, 2, 4.5, 110);
    return { g: b.build(), top: H0 * 1.2, branchY: by + 1.2, trunkR: 1.95 }; };
  K.ground = function (o = {}) { const b = new K.Builder(), r = H.rng(o.seed || 9), S = o.size || 40;
    b.brick(0, 0, 0, S, S, 0.2, '#3b7a3e', { studs: false, matte: true }); // baseplate (matte)
    for (let i = -S / 2 + 0.5; i < S / 2; i += 1) for (let j = -S / 2 + 0.5; j < S / 2; j += 1) if (Math.hypot(i, j) > 4.2 || r.chance(0.1)) { if (((i * 7 + j * 13) | 0) % 3 === 0) b.round(i, 0.2, j, 0.3, 0.18, '#3b7a3e', { studs: false, matte: true }); }
    for (let k = 0; k < 70; k++) { const a = r() * PI * 2, d = 2.3 + r() * 3.5; b.plate(Math.round(Math.cos(a) * d * 1) + 0.5, 0.2, Math.round(Math.sin(a) * d) + 0.5, 1, 1, ['#6a4a30', '#7b5838', '#5d412a'][k % 3], { studs: r.chance(0.6) }); }
    const bush = (cx, cz, R, n) => { for (let k = 0; k < n; k++) { const y = r() * R * 1.2, rr = R * (1 - y / (R * 1.5)), a = r() * PI * 2, d = rr * Math.sqrt(r()); b.round(cx + Math.cos(a) * d, 0.2 + y, cz + Math.sin(a) * d, r.range(0.5, 0.95), 0.4, ['#2e7a3a', '#3f9446', '#4e9e3e', '#256b33'][(r() * 4) | 0], { studs: r.chance(0.7) }); } };
    (o.bushes || [[-9, 8, 4.5], [10, 6, 3.6], [-12, -6, 4], [12, -8, 4.2], [3, -12, 3.6]]).forEach(([x, z, R]) => bush(x, z, R, 140));
    for (const [x, z, c] of [[6, 10, '#f2cd37'], [-4, 13, '#c91a09'], [14, 2, '#f2f2ee'], [-14, 2, '#f2cd37'], [7, -4, '#f2f2ee']]) { b.round(x, 0.2, z, 0.3, 1.2, '#237841', { studs: false }); b.round(x, 1.4, z, 0.6, 0.4, c); }
    return b.build(); };
  // softbox environment for glossy highlights (rectangular reflections on the plastic)
  K.env = function (R) { const s = new T.Scene(); s.background = new T.Color('#3a3530'); const L = (w, h, p, rx, ry, c, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(...p); m.rotation.set(rx, ry, 0); s.add(m); };
    L(6, 4, [-5, 6, 5], -0.6, -0.7, '#fff6ea', 6); L(5, 3, [6, 4, 4], -0.3, 0.9, '#eaf2ff', 3); L(10, 6, [0, 10, -2], PI / 2, 0, '#ffffff', 3); L(14, 3, [0, 1, -8], 0, 0, '#cdb9a0', 1.2);
    const fl = new T.Mesh(new T.PlaneGeometry(40, 40), new T.MeshBasicMaterial({ color: '#9a7652' })); fl.rotation.x = -PI / 2; fl.position.y = -3; s.add(fl);
    const pm = new T.PMREMGenerator(R); return pm.fromScene(s, 0.03).texture; };
})();
