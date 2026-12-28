// "Why Does a Sloth Risk Its Life to Poop?" - Brick Toy Short for Zorbly AI (our own code; three.js 0.160, MIT).
// A brick rainforest on a real oak desk, macro-lens look: glossy bricks, softbox highlights, blurred room behind.
// Characters and bricks step at 12 fps (on twos); camera moves on every frame. Pure function of t.
(function () {
  const T = THREE, B = BK, P = window.PHRASES, W = 1080, HH = 1920, DURATION = P[P.length - 1].e + 1.0, sin = Math.sin, cos = Math.cos, PI = Math.PI;
  const C01 = H.clamp, L = H.lerp, E = (t, a, b) => H.ease.inOut(C01((t - a) / (b - a))), O = (t, a, b) => H.ease.out(C01((t - a) / (b - a))), pop = (t, a, d = 0.22) => (t < a ? 0 : H.ease.back(C01((t - a) / d)));
  const w = (i, word, n = 0) => { const m = P[i].w.filter((q) => q[0] === word)[n]; if (!m) throw new Error('no word ' + word + ' in ' + i); return m[1]; };
  const st = (t) => Math.floor(t * 12) / 12; // stop-motion clock for characters and bricks
  const R = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(W, HH, false); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
  const cam = new T.PerspectiveCamera(32, W / HH, 0.1, 1200);
  let SHAKE = 0;
  const look = (p, q, f = 32, roll = 0) => { const sx = SHAKE * (sin(NOW * 61) * 0.25), sy = SHAKE * (cos(NOW * 53) * 0.25); cam.fov = f; cam.position.set(p[0] + sx, p[1] + sy, p[2]); cam.up.set(sin(roll), cos(roll), 0); cam.lookAt(q[0] + sx * 0.5, q[1] + sy * 0.5, q[2]); cam.updateProjectionMatrix(); };
  const proj = (v) => { const p = (v.isVector3 ? v.clone() : new T.Vector3(...v)).project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * HH]; };
  const wpos = (o) => { const v = new T.Vector3(); o.getWorldPosition(v); return v; };
  let NOW = 0;

  // ---------------- world ----------------
  const S = new T.Scene(); S.environment = B.env(R); S.background = new T.Color('#c9c0b2');
  S.add(new T.HemisphereLight('#eef2ff', '#a8865e', 1.1)); const key = new T.DirectionalLight('#fff1dc', 3.2); key.position.set(-30, 60, 40); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.04; key.shadow.radius = 3; S.add(key, key.target);
  const rim = new T.DirectionalLight('#dfe8ff', 1.2); rim.position.set(30, 30, -40); S.add(rim);
  const fitShadow = (c, e) => { key.target.position.set(...c); key.position.set(c[0] - 30, c[1] + 60, c[2] + 40); Object.assign(key.shadow.camera, { left: -e, right: e, top: e, bottom: -e, near: 1, far: 200 }); key.shadow.camera.updateProjectionMatrix(); };
  S.add(B.room()); S.add(B.desk());
  const GROUND = B.ground(); S.add(GROUND);
  const TREE = B.tree({ h: 30 }); S.add(TREE.g); // trunk at origin, branch to +x at TREE.branchY
  const TREE2 = B.tree({ h: 26, seed: 11 }); TREE2.g.position.set(-24, 0, -10); TREE2.g.rotation.y = 2.6; S.add(TREE2.g);
  const MUG = B.mug(); MUG.position.set(30, 0, 14); S.add(MUG); const PEN = B.pencil(); PEN.position.set(18, 0.55, 26); PEN.rotation.y = 0.5; S.add(PEN);
  // dirt patch with a hole at the trunk base (front, +z)
  const HOLE = new T.Group(); HOLE.position.set(0, 0.2, 4.2); S.add(HOLE);
  HOLE.add(B.one((b) => { for (let k = 0; k < 14; k++) { const a = k / 14 * PI * 2; b.plate(cos(a) * 1.5, 0, sin(a) * 1.5, 1, 1, ['#6a4a30', '#5d412a'][k % 2], { ry: -a }); } }));
  const pit = new T.Mesh(new T.CircleGeometry(1.15, 24), new T.MeshStandardMaterial({ color: '#2c1d12', roughness: 0.9 })); pit.rotation.x = -PI / 2; pit.position.y = 0.05; HOLE.add(pit);
  const PELLETS = []; for (let i = 0; i < 9; i++) { const m = B.pellet(); HOLE.add(m); PELLETS.push(m); }
  // dirt chips flying out while digging
  const CHIPS = []; for (let i = 0; i < 10; i++) { const m = B.one((b) => b.plate(0, 0, 0, 1, 1, i % 2 ? '#6a4a30' : '#7b5838')); HOLE.add(m); CHIPS.push(m); }
  // characters
  const SL = B.sloth(); S.add(SL.g);
  const BABY = B.sloth(B.MATE); BABY.g.scale.setScalar(0.42); S.add(BABY.g);
  const MATE = B.sloth(B.MATE); S.add(MATE.g);
  const JAG = B.jaguar(); S.add(JAG.g);
  const MOTHS = []; for (let i = 0; i < 6; i++) { const m = B.moth(); S.add(m.g); MOTHS.push(m); }
  const TP = B.one((b) => { b.round(0, 0, 0, 1.0, 1.6, '#f4f2ec', { studs: false }); b.round(0, 0, 0, 0.35, 1.65, '#c9b89a', { studs: false }); b.brick(0.9, -1.6, 0, 0.2, 1.4, 1.8, '#f4f2ec', { studs: false }); });
  S.add(TP); // toilet paper roll (hook gag)
  const HEART = B.heart(); HEART.scale.setScalar(0.5); S.add(HEART);
  const QM = B.qmark(); QM.scale.setScalar(0.7); S.add(QM);
  // weighing scale + chart live off to the side of the desk (own little sets)
  const SCALE = B.one((b) => { b.brick(0, 0, 0, 8, 8, 1.2, '#9aa3ab'); b.plate(0, 1.2, 0, 8, 8, '#c9ced3', { studs: true }); b.brick(0, 0.3, 4.3, 4, 1, 0.9, '#1b2a34', { studs: false }); }); SCALE.position.set(-60, 0, 30); S.add(SCALE);
  const CHART = new T.Group(); CHART.position.set(60, 0, -40); S.add(CHART);
  CHART.add(B.one((b) => { b.brick(0, 0, 0, 16, 10, 0.4, '#d9dcdf', { matte: true }); for (let i = 0; i < 12; i++) b.brick(-3, 0.4 + i * 1.2, 0, 4, 4, 1.2, '#f2f2ee', { studs: i === 11, op: 0.35 }); b.brick(3.5, 0.4, 0, 4, 4, 1.2, '#9aa3ab'); }));
  const BARS = []; for (let i = 0; i < 12; i++) { const m = B.one((b) => b.brick(0, 0, 0, 4, 4, 1.2, i % 2 ? '#e2a23a' : '#d38f2a')); m.position.set(-3, 0.4 + i * 1.2, 0); CHART.add(m); BARS.push(m); }
  const SPOTS = B.one((b) => { const r = H.rng(2); for (let i = 0; i < 26; i++) { const s = r() < 0.5 ? -1 : 1; b.round(-3 + s * 2.02, r.range(0.6, 7.6), r.range(-1.5, 1.5), 0.3, 0.06, '#1e1915', { rz: s * PI / 2, studs: false }); } }); CHART.add(SPOTS);
  const HALF = B.one((b) => b.brick(-3, 0, 0, 6, 0.4, 0.25, '#c91a09', { studs: false })); HALF.position.y = 0.4 + 6 * 1.2; CHART.add(HALF);

  function hideAll() { [BABY.g, MATE.g, JAG.g, TP, HEART, QM].forEach((o) => (o.visible = false)); MOTHS.forEach((m) => (m.g.visible = false)); PELLETS.forEach((p) => (p.visible = false)); CHIPS.forEach((c) => (c.visible = false)); SL.g.visible = true; SL.g.rotation.set(0, 0, 0); SL.g.scale.setScalar(1); }

  // ---------------- poses ----------------
  // climbing: hugging the trunk from the front (+z), face turned to camera (sloths really do turn their heads way round)
  function climbAt(A, cx, cz, yaw, y, t, o = {}) { const ph = st(t) * (o.speed ?? 1.2); A.g.position.set(cx + sin(yaw) * 3.1, y, cz + cos(yaw) * 3.1); A.g.rotation.set(0, yaw + PI, 0);
    const a = sin(ph * PI) * 0.45, b = -a; A.set({ t, ik: { arms: [[-2.05, 4.3 + a, 3.0], [2.05, 4.3 + b, 3.0]], legs: [[-1.9, -1.2 + b, 2.7], [1.9, -1.2 + a, 2.7]], pole: { arms: [[-1, 0, -0.4], [1, 0, -0.4]], legs: [[-1, 0, -0.5], [1, 0, -0.5]] } }, hy: PI + (o.hy || 0), hx: o.hx ?? 0.05, ...o.q }); }
  const climb = (t, y, o = {}) => climbAt(SL, 0, 0, 0, y, t, o);
  // hanging upside down from the branch (back to the ground)
  const BX = 5; // where on the branch
  function hang(t, o = {}) { SL.g.position.set(BX, TREE.branchY - 3.0, 0); SL.g.rotation.set(0, -PI / 2, 0); const sw = 0.04 * sin(st(t) * 2.2);
    SL.set({ t, bx: -PI / 2, bz: sw, ik: { arms: [[-0.6, 1.6, 2.95], [0.6, 1.9, 2.95]], legs: [[-0.6, -0.7, 2.95], [0.6, -0.4, 2.95]], pole: { arms: [[-1, 0, 0], [1, 0, 0]], legs: [[-1, 0, 0], [1, 0, 0]] } }, hy: PI / 2, hx: o.hx ?? 0.15, hz: PI / 2, ...o }); }
  function sitBase(t, o = {}) { SL.g.position.set(0, 0.95, 3.75); SL.g.rotation.set(0, o.yaw || 0, 0); const wg = o.wiggle ? 0.22 * sin(st(t) * PI * 4) : 0;
    SL.set({ t, bz: wg, ik: { arms: o.arms || [[-1.3, 6.1, -1.75], [1.3, 6.4, -1.75]], legs: [[-1.7, -0.7, 2.3], [1.7, -0.7, 2.3]], pole: { arms: [[-1, 0, 0.5], [1, 0, 0.5]], legs: [[-1, 1, 0], [1, 1, 0]] } }, ...o.q }); }
  // ---------------- shots ----------------
  const SH = {};
  const CUT = {};
  const add = (name, at) => (CUT[name] = at);
  add('hook', 0);
  // hook: sloth climbing down, close, a toilet-paper roll hooked on one claw, jaguar eyes in the bush below
  SH.hook = (t, k) => { hideAll(); fitShadow([0, 6, 4], 16); climb(t, 4.2, { speed: 0.9 }); TP.visible = true; TP.position.set(-2.4, 1.85, 5.6); TP.rotation.set(0, 0.4, 0);
    JAG.g.visible = true; JAG.g.position.set(3.6, 0, -1.6); JAG.g.rotation.y = -0.15; JAG.set({ t, crouch: 1, by: -1.3, squint: 0.75 + 0.25 * sin(st(t) * 2) });
    look([6 + 0.4 * sin(t * 0.5), 6.0, 23 - 0.3 * t], [-0.6, 6.6, 2], 36, -0.02); };
  // ---------------- 2D overlays ----------------
  const font = (s) => `700 ${s}px "Fredoka"`;
  function big(ctx, s, x, y, size, col, sc = 1, rot = -0.03) { if (sc <= 0) return; ctx.save(); ctx.font = font(size); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); const mw = ctx.measureText(s).width; if (mw > 940) ctx.scale(940 / mw, 940 / mw); ctx.lineWidth = size * 0.22; ctx.strokeStyle = '#1b2a34'; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); }
  function hookText(ctx, t) { if (t >= 1.6) return; ctx.save(); const z = 1 + 0.02 * sin(t * 6); ctx.translate(540, 300); ctx.rotate(-0.035); ctx.scale(z, z); big(ctx, 'DEADLY', 0, -80, 150, '#f2cd37', 1, 0); big(ctx, 'POTTY BREAK', 0, 70, 130, '#ffffff', 1, 0); ctx.restore(); }
  // captions on a dark toy pill with a little red brick icon
  const CAPS = (() => { const out = []; P.forEach((p) => { const tx = p.t.split(/\s+/); let g = []; const flush = (j) => { if (g.length) out.push({ s: g[0][1], e: j + 1 < p.w.length ? p.w[j + 1][1] : p.e + 0.2, grp: g }); g = []; };
    tx.forEach((s, j) => { g.push([s.replace(/[.,:!]/g, ''), p.w[j][1]]); const weak = /^(a|the|to|of|in|its|it|and|or|up|with|that|on|is|your|just|from|for|who's)$/i.test(s); if ((g.length >= 3 && !weak) || g.length === 5 || /[.,:?!]$/.test(s)) flush(j); }); flush(tx.length - 1); }); return out; })();
  function captions(ctx, t) { if (t < 1.6) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c) return; const nx = ORDER.find(([n, a]) => a > c.s + 0.05 && a <= t); if (nx && c.e - nx[1] < 0.16) return;
    const size = 92; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 230) / total), k = 0.88 + 0.12 * pop(st(t), c.s - 0.05, 0.17);
    ctx.translate(540, 1500); ctx.scale(sc * k, sc * k); const pw = total + 170, ph = 150; ctx.fillStyle = 'rgba(27,42,52,0.86)'; ctx.beginPath(); ctx.roundRect(-pw / 2, -ph / 2, pw, ph, 75); ctx.fill();
    ctx.fillStyle = '#c91a09'; ctx.beginPath(); ctx.roundRect(-pw / 2 + 34, -26, 64, 46, 8); ctx.fill(); ctx.fillStyle = '#e0412c'; [-pw / 2 + 50, -pw / 2 + 82].forEach((x) => { ctx.beginPath(); ctx.roundRect(x - 9, -38, 18, 12, 3); ctx.fill(); });
    let x = -total / 2 + 50; words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.fillStyle = cur ? '#f2cd37' : '#ffffff'; ctx.globalAlpha = on ? 1 : 0.55; ctx.fillText(s, x, 4); ctx.globalAlpha = 1; x += ws[i] + gap; }); ctx.restore(); }
  let ORDER = [];
  let VG = null;
  const EXT = {};
  function explainer(ctx, Wd, Hd, t) { NOW = t; if (!ORDER.length) ORDER = Object.entries(CUT).sort((a, b) => a[1] - b[1]);
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1]) i++; const n = ORDER[i][0]; SHAKE = 0; SH[n](t, t - ORDER[i][1]); R.render(S, cam); ctx.drawImage(R.domElement, 0, 0, Wd, Hd);
    if (!VG) { VG = H.layer(W, HH); H.vignette(VG.getContext('2d'), W, HH, 0.26, '30,22,14'); } ctx.drawImage(VG, 0, 0);
    if (EXT[n]) EXT[n](ctx, t, t - ORDER[i][1]); hookText(ctx, t); captions(ctx, t); }
  window.__SLOTH__ = { T, B, P, W, HH, DURATION, C01, L, E, O, pop, w, st, R, cam, look, proj, wpos, S, SH, CUT, add, EXT, big, font, hideAll, climb, climbAt, hang, sitBase, fitShadow, TREE, TREE2, HOLE, PELLETS, CHIPS, SL, BABY, MATE, JAG, MOTHS, TP, HEART, QM, SCALE, CHART, BARS, SPOTS, HALF, MUG, BX, setShake: (v) => (SHAKE = v), now: () => NOW };
  window.BEATS_FN = () => ORDER; window.DURATION = DURATION; window.explainer = explainer; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
