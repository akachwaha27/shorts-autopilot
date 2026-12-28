window.PHRASES=[{"t": "You'd never risk your life to poop.", "s": 0.25, "e": 2.5, "w": [["youd", 0.25], ["never", 0.58], ["risk", 1.0], ["your", 1.33], ["life", 1.67], ["to", 2.0], ["poop", 2.17]]}, {"t": "So why does a sloth do it every week?", "s": 2.64, "e": 5.15, "w": [["so", 2.64], ["why", 2.81], ["does", 3.08], ["a", 3.44], ["sloth", 3.53], ["do", 3.98], ["it", 4.16], ["every", 4.34], ["week", 4.79]]}, {"t": "It eats, sleeps, even gives birth up in the trees.", "s": 5.62, "e": 8.63, "w": [["it", 5.62], ["eats", 5.78], ["sleeps", 6.09], ["even", 6.57], ["gives", 6.89], ["birth", 7.28], ["up", 7.68], ["in", 7.84], ["the", 8.0], ["trees", 8.24]]}, {"t": "But about once a week, it climbs all the way down.", "s": 8.8, "e": 12.13, "w": [["but", 8.8], ["about", 9.06], ["once", 9.5], ["a", 9.85], ["week", 9.94], ["it", 10.29], ["climbs", 10.46], ["all", 10.99], ["the", 11.26], ["way", 11.52], ["down", 11.78]]}, {"t": "It does a little wiggle dance,", "s": 12.45, "e": 13.96, "w": [["it", 12.45], ["does", 12.58], ["a", 12.83], ["little", 12.89], ["wiggle", 13.27], ["dance", 13.65]]}, {"t": "digs a hole with its tail,", "s": 14.34, "e": 15.84, "w": [["digs", 14.34], ["a", 14.64], ["hole", 14.72], ["with", 15.02], ["its", 15.32], ["tail", 15.54]]}, {"t": "and drops up to a third of its body weight.", "s": 16.18, "e": 18.66, "w": [["and", 16.18], ["drops", 16.41], ["up", 16.78], ["to", 16.93], ["a", 17.08], ["third", 17.16], ["of", 17.54], ["its", 17.69], ["body", 17.91], ["weight", 18.21]]}, {"t": "That's when it's easiest to catch.", "s": 19.63, "e": 21.78, "w": [["thats", 19.63], ["when", 20.05], ["its", 20.38], ["easiest", 20.63], ["to", 21.2], ["catch", 21.37]]}, {"t": "In one study, over half the sloths that died were caught by predators,", "s": 22.06, "e": 26.19, "w": [["in", 22.06], ["one", 22.21], ["study", 22.43], ["over", 22.8], ["half", 23.09], ["the", 23.39], ["sloths", 23.61], ["that", 24.05], ["died", 24.35], ["were", 24.64], ["caught", 24.94], ["by", 25.38], ["predators", 25.53]]}, {"t": "on or near the ground.", "s": 26.55, "e": 27.99, "w": [["on", 26.55], ["or", 26.72], ["near", 26.89], ["the", 27.23], ["ground", 27.48]]}, {"t": "Why not just go from the branch?", "s": 28.54, "e": 30.44, "w": [["why", 28.54], ["not", 28.76], ["just", 28.99], ["go", 29.3], ["from", 29.45], ["the", 29.75], ["branch", 29.98]]}, {"t": "Nobody knows for sure.", "s": 31.38, "e": 33.18, "w": [["nobody", 31.38], ["knows", 31.98], ["for", 32.48], ["sure", 32.78]]}, {"t": "Idea one: tiny moths in its fur lay eggs in the poop.", "s": 33.47, "e": 36.74, "w": [["idea", 33.47], ["one", 33.8], ["tiny", 34.04], ["moths", 34.37], ["in", 34.78], ["its", 34.94], ["fur", 35.19], ["lay", 35.43], ["eggs", 35.68], ["in", 36.0], ["the", 36.17], ["poop", 36.41]]}, {"t": "New moths fly back up, and help algae grow in that fur.", "s": 36.84, "e": 40.5, "w": [["new", 36.84], ["moths", 37.1], ["fly", 37.54], ["back", 37.8], ["up", 38.15], ["and", 38.32], ["help", 38.58], ["algae", 38.93], ["grow", 39.37], ["in", 39.71], ["that", 39.89], ["fur", 40.23]]}, {"t": "Maybe a snack.", "s": 41.19, "e": 42.5, "w": [["maybe", 41.19], ["a", 41.79], ["snack", 41.91]]}, {"t": "Idea two? The poop is a love letter.", "s": 43.25, "e": 46.09, "w": [["idea", 43.25], ["two", 43.67], ["the", 43.99], ["poop", 44.31], ["is", 44.73], ["a", 44.94], ["love", 45.04], ["letter", 45.46]]}, {"t": "Its smell may tell other sloths who's ready to mate.", "s": 46.61, "e": 50.02, "w": [["its", 46.61], ["smell", 46.86], ["may", 47.27], ["tell", 47.52], ["other", 47.86], ["sloths", 48.27], ["whos", 48.77], ["ready", 49.1], ["to", 49.52], ["mate", 49.68]]}, {"t": "So which is it? A moth farm, or a dating profile?", "s": 50.34, "e": 54.21, "w": [["so", 50.34], ["which", 50.56], ["is", 51.1], ["it", 51.31], ["a", 51.52], ["moth", 51.63], ["farm", 52.06], ["or", 52.49], ["a", 52.7], ["dating", 52.81], ["profile", 53.46]]}];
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

(function () {
  const X = window.__SLOTH__, { T, B, P, W, HH, DURATION, C01, L, E, O, pop, w, st, cam, look, proj, wpos, S, SH, CUT, add, EXT, big, font, hideAll, climb, hang, sitBase, fitShadow, TREE, TREE2, HOLE, PELLETS, CHIPS, SL, BABY, MATE, JAG, MOTHS, TP, HEART, QM, SCALE, CHART, BARS, SPOTS, HALF, BX, setShake } = X;
  const sin = Math.sin, cos = Math.cos, PI = Math.PI, BY = TREE.branchY;
  const V3 = (x, y, z) => new T.Vector3(x, y, z);
  // shot table (word-keyed)
  add('wide', w(1, 'so') - 0.08); add('eats', w(2, 'it') - 0.08); add('sleeps', w(2, 'sleeps') - 0.06); add('birth', w(2, 'birth') - 0.08);
  add('down', w(3, 'but') - 0.08); add('down2', w(3, 'climbs') - 0.06); add('land', w(3, 'down') - 0.08); add('wiggle', w(4, 'it') - 0.08); add('dig', w(5, 'digs') - 0.06);
  add('drop', w(6, 'and') - 0.06); add('scale', w(6, 'third') - 0.12); add('eyes', w(7, 'thats') - 0.1); add('react', w(7, 'catch') - 0.08);
  add('chart', w(8, 'in') - 0.08); add('chart2', w(8, 'caught') - 0.06); add('pounce', w(9, 'on') - 0.08); add('branch', w(10, 'why') - 0.08); add('nobody', w(11, 'nobody') - 0.08);
  add('moths', w(12, 'idea') - 0.08); add('eggs', w(12, 'eggs') - 0.1); add('flyup', w(13, 'new') - 0.08); add('algae', w(13, 'algae') - 0.1); add('snack', w(14, 'maybe') - 0.08);
  add('idea2', w(15, 'idea') - 0.08); add('letter', w(15, 'love') - 0.08); add('smell', w(16, 'its') - 0.08); add('mate', w(16, 'ready') - 0.08); add('which', w(17, 'so') - 0.08); add('end', w(17, 'dating') - 0.1);

  // ---------- helpers ----------
  const holeW = HOLE.position;
  function pelletsIn(n, t0, t) { PELLETS.forEach((p, i) => { const tt = t0 + i * 0.16, u = C01((st(t) - tt) / 0.25); p.visible = i < n && st(t) >= tt; const a = i * 2.4, r = 0.25 + (i % 3) * 0.28; p.position.set(cos(a) * r, L(2.4, 0.05 + (i % 4) * 0.15, H.ease.in(u)), sin(a) * r); p.rotation.set(i * 0.7, i, 0); }); }
  function pelletsDone(n = 9) { pelletsIn(n, -99, 0); }
  function mothsOn(list, t) { MOTHS.forEach((m, i) => { const q = list[i]; m.g.visible = !!q; if (!q) return; m.g.position.copy(q.p); m.g.rotation.set(q.rx || 0, q.ry || 0, q.rz || 0); m.g.scale.setScalar(q.s || 1); m.flap(st(t) + i * 0.3, q.fly ? 1 : 0.15); }); }
  const backPt = (u, v) => SL.body.localToWorld(V3(u, v, -1.05)); // on the sloth's back
  function heartsPop(ctx, t, a, x, y, n = 3) { for (let i = 0; i < n; i++) { const k = pop(t, a + i * 0.15, 0.25); if (k <= 0) continue; const yy = y - ((t - a - i * 0.15) * 90) % 200; big(ctx, '♥', x + (i - 1) * 110, yy, 110, '#e0415a', k, (i - 1) * 0.2); } }
  function tag(ctx, s, x, y, col, sc, rot = -0.04) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = font(86); const tw = ctx.measureText(s).width + 70; ctx.fillStyle = col; ctx.strokeStyle = '#1b2a34'; ctx.lineWidth = 9; ctx.beginPath(); ctx.roundRect(-tw / 2, -62, tw, 124, 22); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < Math.floor(tw / 70); i++) { ctx.beginPath(); ctx.roundRect(-tw / 2 + 22 + i * 70, -78, 34, 16, 4); ctx.fill(); } ctx.fillStyle = '#1b2a34'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 5); ctx.restore(); }
  function arrowDash(ctx, x0, y0, x1, y1, k, col = '#f2cd37') { if (k <= 0) return; const x = L(x0, x1, k), y = L(y0, y1, k); ctx.save(); ctx.lineCap = 'round'; for (const [lw, c] of [[26, '#1b2a34'], [12, col]]) { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.setLineDash([34, 26]); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke(); } ctx.setLineDash([]); const a = Math.atan2(y - y0, x - x0); ctx.fillStyle = col; ctx.strokeStyle = '#1b2a34'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x + cos(a) * 30, y + sin(a) * 30); ctx.lineTo(x - cos(a - 0.6) * 50, y - sin(a - 0.6) * 50); ctx.lineTo(x - cos(a + 0.6) * 50, y - sin(a + 0.6) * 50); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }

  // ---------- 2: wide scale reveal ----------
  SH.wide = (t, k) => { hideAll2(); fitShadow([6, 10, 6], 40); climb(t, 6.5 - k * 0.3, { speed: 1.0 }); look([46 - k * 3, 30 + k * 1.5, 68 + k * 4], [6, 13, 2], 34, 0.01); };
  EXT.wide = (ctx, t) => { const p = proj(wpos(SL.head)); big(ctx, '↓', p[0] + 120, p[1] - 140, 120, '#f2cd37', pop(t, CUT.wide + 0.1, 0.22), 0.4); tag(ctx, 'ABOUT 1x A WEEK', 540, 360, '#f2cd37', pop(st(t), w(1, 'week') - 0.1, 0.25)); tag(ctx, 'THREE-TOED SLOTH', 540, 1150, '#ffffff', pop(st(t), CUT.wide + 0.3, 0.25), 0.03); };
  // ---------- 3: eats / sleeps / birth (up in the canopy) ----------
  const LEAF = B.one((b) => { b.plate(0, 0, 0, 2, 1, '#4b9a3e', { studs: true }); }); S.add(LEAF);
  const EGGS = []; for (let i = 0; i < 8; i++) { const m = new T.Mesh(new T.SphereGeometry(0.12, 10, 8), B.mat('#f4f0e4')); HOLE.add(m); EGGS.push(m); }
  const SCENT = []; for (let i = 0; i < 16; i++) { const m = new T.Mesh(B.cyl(0.55, 0.25, 16), B.mat('#f39ab0', { op: 0.55 })); S.add(m); SCENT.push(m); }
  const hideAll2 = () => { hideAll(); LEAF.visible = false; EGGS.forEach((e) => (e.visible = false)); SCENT.forEach((m) => (m.visible = false)); SPOTS.visible = false; };
  SH.eats = (t, k) => { hideAll2(); fitShadow([BX, BY - 2, 0], 14); hang(t, { chew: true, mouth: 0.2 + 0.2 * Math.abs(sin(st(t) * 8)), lx: 0.3 }); LEAF.visible = true; LEAF.position.copy(wpos(SL.arms[1].hd)).add(V3(0.4, -0.3, 0.9)); LEAF.rotation.set(1.1, 0.3, 0.4);
    const c = wpos(SL.head); look([BX + 6 - k * 0.5, BY - 6.5, 16 - k * 1.2], [BX + 2.6, BY - 3.2, 0], 30, 0.03); };
  SH.sleeps = (t, k) => { hideAll2(); fitShadow([BX, BY - 2, 0], 14); hang(t, { lid: 1, hx: 0.35 }); const c = wpos(SL.body); look([BX + 8 - k, BY - 5.5, 14], [BX + 2.4, BY - 3.0, 0], 30, -0.04); };
  EXT.sleeps = (ctx, t) => { const p = proj(wpos(SL.head)); for (let i = 0; i < 3; i++) { const u = ((st(t) - CUT.sleeps) * 0.9 + i / 3) % 1; big(ctx, 'Z', p[0] + 90 + u * 120, p[1] - 80 - u * 260, 70 + i * 22, '#ffffff', pop(t, CUT.sleeps + i * 0.15, 0.2), 0.2); } };
  SH.birth = (t, k) => { hideAll2(); fitShadow([BX, BY - 2, 0], 14); hang(t, { lx: -0.4, ly: -0.3 }); BABY.g.visible = true; const p = SL.body.localToWorld(V3(1.9, 1.2, -0.2)); BABY.g.position.copy(p).add(V3(0, -1.2, 0)); BABY.g.rotation.set(0, 0.25, 0);
    BABY.set({ t, hx: -0.25, ik: { arms: [[-1.4, 6.0, 0.2], [1.4, 6.2, 0.2]], legs: [[-1.3, 0.2, 0.9], [1.3, 0.3, 0.9]] }, bs: 2 }); BABY.g.scale.setScalar(Math.max(0.01, 0.42 * pop(st(t), CUT.birth + 0.05, 0.3)));
    const c = wpos(SL.body); look([BX + 6, BY + 0.5, 15 - k], [BX + 1.4, BY - 2.6, 0.6], 32, 0.02); };
  EXT.birth = (ctx, t) => { const p = proj(wpos(BABY.head)); big(ctx, '♥', p[0] + 110, p[1] - 140, 100, '#e0415a', pop(t, CUT.birth + 0.35, 0.25), 0.2); };
  // ---------- 4: down the trunk ----------
  SH.down = (t, k) => { hideAll2(); const y = L(24, 12, E(t, CUT.down, CUT.down2 + 0.2)); fitShadow([0, y, 3], 14); climb(t, y, { speed: 1.4, hx: 0.45, hy: -0.2 }); look([9, y + 4.5, 19], [0, y + 1.5, 2], 34, -0.04); };
  EXT.down = (ctx, t) => tag(ctx, 'EVERY ~8 DAYS', 540, 360, '#f2cd37', pop(st(t), w(3, 'week') - 0.1, 0.25));
  SH.down2 = (t, k) => { hideAll2(); const y = L(13, 4.5, E(t, CUT.down2, CUT.land)); fitShadow([0, 8, 3], 20); climb(t, y, { speed: 1.4, hx: 0.6, hy: 0.3 }); look([4.5, 1.0, 13], [0, 9 + 2 * k, 1.5], 44, 0.06); };
  SH.land = (t, k) => { hideAll2(); fitShadow([0, 4, 3], 12); const y = L(4.6, 3.4, O(st(t), CUT.land, CUT.land + 0.25)); climb(t, y, { speed: 0.6, hx: 0.5, hy: 0.4, q: { wide: k < 0.6 } }); setShake(k > 0.25 && k < 0.45 ? 1.5 : 0); look([6, 2.0, 19 - k * 0.6], [0, 5.2, 2], 36, 0); };
  // ---------- 5: wiggle, dig, drop ----------
  SH.wiggle = (t, k) => { hideAll2(); fitShadow([0, 3, 4], 12); sitBase(t, { wiggle: true, q: { mouth: 0.3, lid: 0.25 } }); look([3.5 + sin(t) * 0.5, 4.2, 15 - k * 0.8], [0, 3.6, 3.6], 34, 0.03 * sin(t * 3)); };
  EXT.wiggle = (ctx, t) => { for (let i = 0; i < 3; i++) { const kk = pop(t, CUT.wiggle + 0.15 + i * 0.3, 0.2); const u = (st(t) * 1.3 + i * 0.33) % 1; big(ctx, '♪', 230 + i * 300, 760 - u * 160, 110, i % 2 ? '#f2cd37' : '#ffffff', kk, sin(t * 6 + i) * 0.3); } };
  SH.dig = (t, k) => { hideAll2(); fitShadow([0, 2, 4], 10); sitBase(t, { q: { tailX: 0.35 * sin(st(t) * PI * 6), lx: 0.5, ly: -0.6, hx: 0.25 } });
    CHIPS.forEach((c, i) => { const u = ((st(t) - CUT.dig) * 1.6 + i / CHIPS.length) % 1, a = i * 1.9; c.visible = true; c.position.set(cos(a) * (0.8 + u * 2.6), 0.2 + u * 3.2 - u * u * 3.4, sin(a) * (0.8 + u * 2.6)); c.rotation.set(u * 6 + i, i, u * 4); });
    look([7.5, 4.0, 17 - k * 0.5], [0, 2.8, 3.8], 34, -0.03); };
  SH.drop = (t, k) => { hideAll2(); fitShadow([0, 2, 4], 10); sitBase(t, { q: { lid: 0.55, mouth: 0.15 } }); SL.g.position.y = 1.6; pelletsIn(9, CUT.drop + 0.1, t); look([4.5, 2.2, 15.5 - k * 0.4], [0, 2.9, 4.0], 34, 0.02); };
  // ---------- 6: up to a third, on a brick scale ----------
  const SC = SCALE.position;
  SH.scale = (t, k) => { hideAll2(); fitShadow([SC.x, 4, SC.z], 14); SL.g.position.set(SC.x, 2.55, SC.z - 0.5); SL.g.rotation.set(0, 0, 0); SL.set({ t, ik: { arms: [[-2.4, 1.8, 1.4], [2.4, 1.8, 1.4]], legs: [[-1.6, -0.9, 2.4], [1.6, -0.9, 2.4]], pole: { arms: [[-1, 0, 0], [1, 0, 0]], legs: [[-1, 1, 0], [1, 1, 0]] } }, wide: st(t) > w(6, 'third') + 0.1, mouth: 0.3 });
    PELLETS.forEach((p, i) => { p.visible = true; p.position.set(SC.x - 7 + (i % 3) * 0.9 - holeW.x, Math.floor(i / 3) * 0.62 - holeW.y, SC.z + 2 - holeW.z + (i % 2) * 0.4); });
    look([SC.x + 7, 8 - k * 0.6, SC.z + 21 - k], [SC.x - 1.5, 3.8, SC.z], 34, 0.02); };
  EXT.scale = (ctx, t) => { const d = proj(V3(SC.x, 0.75, SC.z + 4.85)), v = Math.round(L(0, 33, E(st(t), w(6, 'third') - 0.05, w(6, 'third') + 0.6)));
    ctx.save(); ctx.fillStyle = '#9be36c'; ctx.font = font(64); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('-' + v + '%', d[0], d[1]); ctx.restore(); tag(ctx, 'UP TO 1/3 GONE', 540, 360, '#f2cd37', pop(st(t), w(6, 'body') - 0.1, 0.25)); };
  // ---------- 7: danger ----------
  SH.eyes = (t, k) => { hideAll2(); fitShadow([-9, 3, 9], 14); JAG.g.visible = true; JAG.g.position.set(-9.4, 0, 6.2); JAG.g.rotation.y = 0.15; JAG.set({ t, crouch: 1, by: -1.25, squint: k < 0.6 ? 0.25 : 0.85, hx: 0.1 }); look([-7.6, 3.4, 26 - k * 2.2], [-9.2, 2.9, 10], 26, 0.0); };
  SH.react = (t, k) => { hideAll2(); fitShadow([0, 3, 4], 12); sitBase(t, { yaw: -0.25, q: { wide: true, lx: -0.9, hy: -0.5, mouth: 0.35, lid: 0 } }); setShake(k < 0.2 ? 1 : 0); const c = wpos(SL.head); look([c.x + 2.5, c.y + 0.8, c.z + 13 - k * 0.6], [c.x - 0.3, c.y - 0.6, c.z], 32, -0.05); };
  // ---------- 8: the study: a brick bar past the half line ----------
  const CH = CHART.position;
  const bars = (t, a) => BARS.forEach((b, i) => { const tt = a + i * 0.12; b.visible = i < 7 && st(t) >= tt; const u = C01((st(t) - tt) / 0.2); b.position.y = 0.4 + i * 1.2 + (1 - H.ease.out(u)) * 3; });
  SH.chart = (t, k) => { hideAll2(); fitShadow([CH.x, 5, CH.z], 14); bars(t, CUT.chart + 0.2); look([CH.x + 11 - k, 10, CH.z + 22 - k], [CH.x - 1, 6.6, CH.z], 34, 0.02); };
  EXT.chart = (ctx, t) => { const h = proj(V3(CH.x + 1.2, 0.4 + 6 * 1.2, CH.z + 2)); big(ctx, '1/2', h[0] + 110, h[1], 110, '#ffffff', 1, 0); tag(ctx, '1 STUDY: OVER HALF', 540, 360, '#f2cd37', pop(st(t), w(8, 'half') - 0.1, 0.25)); };
  SH.chart2 = (t, k) => { hideAll2(); fitShadow([CH.x, 5, CH.z], 14); bars(t, -99); SPOTS.visible = true; JAG.g.visible = true; JAG.g.position.set(CH.x + 6, 0.4, CH.z + 0.5); JAG.g.rotation.y = -0.5; JAG.set({ t, hy: 0.4 }); look([CH.x + 6 - k, 5.5, CH.z + 20], [CH.x + 1.8, 5.4, CH.z], 36, -0.03); };
  EXT.chart2 = (ctx, t) => tag(ctx, 'PREDATORS', 540, 360, '#e2a23a', pop(st(t), w(8, 'predators') - 0.1, 0.25));
  SH.pounce = (t, k) => { hideAll2(); fitShadow([-3, 3, 5], 16); sitBase(t, { yaw: -0.35, q: { wide: true, lx: -1, hy: -0.6, mouth: 0.4, lid: 0 } }); JAG.g.visible = true; const u = H.ease.out(C01((st(t) - CUT.pounce - 0.1) / 0.55));
    JAG.g.position.set(L(-10, -5.2, u), sin(u * PI * 0.8) * 3.5, L(9, 6.2, u)); JAG.g.rotation.set(0, 2.1, 0); JAG.set({ t, run: st(t) * 2.2, bx: -0.35 * u, squint: 1 }); setShake(u > 0.95 ? 1.2 : 0); look([8 - k, 5.0, 25 - k * 1.5], [-2.8, 4.0, 4.5], 38, -0.02); };
  // ---------- 9: why not from the branch? ----------
  SH.branch = (t, k) => { hideAll2(); fitShadow([BX, BY - 10, 0], 24); hang(t, { lx: 0.2, ly: -0.8, hx: 0.6 }); look([BX + 12 - k, BY - 10, 30], [BX - 0.5, BY - 11, 0], 40, 0.02); };
  EXT.branch = (ctx, t) => { const a = proj(SL.body.localToWorld(V3(0, -0.6, -1.0))), g = proj(V3(BX, 0.2, 0)); arrowDash(ctx, a[0], a[1] + 40, a[0], Math.min(g[1], 1330), O(st(t), CUT.branch + 0.15, CUT.branch + 0.8)); big(ctx, '?', a[0] + 190, a[1] + 300, 200, '#f2cd37', pop(t, w(10, 'branch') - 0.05, 0.25), 0.15); };
  SH.nobody = (t, k) => { hideAll2(); fitShadow([1.5, 3, 4], 14); sitBase(t, { arms: [[-3.6, 4.2, 1.2], [3.6, 4.2, 1.2]], q: { hz: 0.15 * sin(st(t) * 3), mouth: 0.2, ly: 0.5 } }); QM.visible = true; const u = pop(st(t), CUT.nobody + 0.1, 0.3); QM.scale.setScalar(Math.max(0.01, 0.62 * u)); QM.position.set(2.9, 0.2, 6.8); QM.rotation.y = -0.35 + 0.1 * sin(st(t) * 2);
    look([1.5 - k * 0.4, 5.2, 23 - k], [1.2, 4.4, 4.5], 38, 0.02); };
  // ---------- 10: idea one, moths and algae ----------
  SH.moths = (t, k) => { hideAll2(); fitShadow([0, 6, 3], 10); climb(t, 4.2, { speed: 0.4 }); const q = []; for (let i = 0; i < 4; i++) { const u = (st(t) - CUT.moths) * 0.25 + i * 0.23; q.push({ p: backPt(-1.0 + (i % 2) * 1.4 + 0.2 * sin(u * 6), 0.6 + i * 0.7 + 0.25 * cos(u * 5)), rx: PI / 2, rz: sin(u * 4) * 0.8, s: 1.7 }); } mothsOn(q, t);
    const c = backPt(0, 2.0); look([c.x + 3.5 - k * 0.3, c.y + 1.6, c.z + 10 - k * 0.5], [c.x, c.y + 0.5, c.z], 32, -0.03); };
  EXT.moths = (ctx, t) => tag(ctx, 'IDEA 1: MOTHS', 540, 360, '#f2cd37', pop(st(t), CUT.moths + 0.05, 0.25));
  SH.eggs = (t, k) => { hideAll2(); SL.g.visible = false; fitShadow([0, 1, 4], 8); pelletsDone(); const u = O(st(t), CUT.eggs, CUT.eggs + 0.35); mothsOn([{ p: V3(L(-1.5, 0.3, u), 0.2 + L(2.5, 0.75, u) + 0.4 * sin(u * PI), 4.4), ry: 0.6, s: 1.8, fly: u < 1 }], t);
    EGGS.forEach((e, i) => { const tt = CUT.eggs + 0.45 + i * 0.07; e.visible = st(t) >= tt; e.position.set(0.1 + (i % 4) * 0.22 - 0.2, 0.75 + Math.floor(i / 4) * 0.2, 0.15 + (i % 2) * 0.15); }); look([2.0, 4.2, 12.5 - k * 0.6], [0, 1.0, 4.3], 28, 0.02); };
  SH.flyup = (t, k) => { hideAll2(); const y0 = 1 + k * 5.5; fitShadow([0, y0 + 3, 3], 16); climb(t, 10.5, { speed: 0.4, hy: 0.3, hx: -0.4 }); const q = []; for (let i = 0; i < 5; i++) q.push({ p: V3(-1.6 + i * 0.9 + 0.5 * sin(st(t) * 3 + i), y0 + i * 0.6 + 0.4 * cos(st(t) * 4 + i), 5 + (i % 2)), rx: PI / 2 - 0.25, rz: 0.4 * sin(i), s: 0.9, fly: true }); mothsOn(q, t);
    look([5, y0 + 1.5, 17], [0, y0 + 2.8, 3], 36, -0.04); };
  SH.algae = (t, k) => { hideAll2(); fitShadow([0, 6, 3], 10); const al = O(st(t), CUT.algae + 0.05, CUT.algae + 1.2); climb(t, 4.2, { speed: 0.3, q: { algae: al } }); mothsOn([{ p: backPt(0.9, 2.6), rx: PI / 2, rz: 0.4, s: 1.6 }, { p: backPt(-0.8, 1.2), rx: PI / 2, rz: -0.7, s: 1.6 }], t); const c = backPt(0, 1.8); look([c.x - 3.2 + k * 0.4, c.y + 2.2, c.z + 10.5 - k * 0.5], [c.x, c.y + 0.6, c.z], 34, 0.03); };
  EXT.algae = (ctx, t) => tag(ctx, 'ALGAE', 540, 360, '#86ad44', pop(st(t), w(13, 'algae') - 0.05, 0.25));
  SH.snack = (t, k) => { hideAll2(); fitShadow([0, 3, 4], 12); const ch = st(t) > CUT.snack + 0.55; const rk = sin(st(t) * PI * 4) * 0.4; sitBase(t, { arms: [[-1.3, 6.1, -1.75], ch ? [0.5, 4.3, 1.6] : [-0.9 + rk, 2.6, 1.3]], q: { algae: 1, chew: ch, mouth: ch ? 0.25 : 0, ly: ch ? 0 : -0.8, lx: ch ? 0.2 : -0.3, hx: ch ? 0 : 0.35 } });
    const c = wpos(SL.head); look([c.x + 2.6, c.y + 0.4, c.z + 13.5 - k * 0.8], [c.x - 0.2, c.y - 1.0, c.z], 32, -0.02); };
  EXT.snack = (ctx, t) => tag(ctx, 'ALGAE SNACK?', 540, 360, '#86ad44', pop(st(t), CUT.snack + 0.1, 0.25));
  // ---------- 11: idea two, a love letter ----------
  SH.idea2 = (t, k) => { hideAll2(); SL.g.visible = false; fitShadow([0, 1, 4], 8); pelletsDone(); look([-2.6, 6.5, 19 - k * 0.6], [0, 2.4, 3.6], 30, -0.02); };
  EXT.idea2 = (ctx, t) => tag(ctx, 'IDEA 2: ?', 540, 360, '#f2cd37', pop(st(t), CUT.idea2 + 0.05, 0.25));
  SH.letter = (t, k) => { hideAll2(); SL.g.visible = false; fitShadow([0, 2, 4], 10); pelletsDone(); HEART.visible = true; const u = pop(st(t), CUT.letter + 0.08, 0.3); HEART.scale.setScalar(Math.max(0.01, 0.3 * u)); HEART.position.set(0, 1.0 + 1.6 * O(st(t), CUT.letter, CUT.letter + 0.8), 4.2); HEART.rotation.y = 0.15 * sin(st(t) * 2.5);
    look([1.2, 3.6, 17 - k * 0.8], [0, 2.6, 4.2], 30, 0.02); };
  EXT.letter = (ctx, t) => tag(ctx, 'LOVE LETTER?', 540, 360, '#e0415a', pop(st(t), w(15, 'letter') - 0.1, 0.25));
  const T2 = TREE2.g.position, MY = 9;
  SH.smell = (t, k) => { hideAll2(); SL.g.visible = false; fitShadow([-12, 6, 0], 26); pelletsDone(); MATE.g.visible = true; X.climbAt(MATE, T2.x, T2.z, 1.15, MY, t, { speed: 0.3, hy: -0.4, q: { bs: 1 } });
    const tgt = MATE.head.getWorldPosition(V3()); SCENT.forEach((m, i) => { const u = ((st(t) - CUT.smell) * 0.45 + i / SCENT.length) % 1; m.visible = true; m.position.set(L(holeW.x, tgt.x, u) + 0.6 * sin(i * 2 + u * 6), L(1, tgt.y, u) + 1.6 * sin(u * PI), L(holeW.z, tgt.z, u)); m.rotation.set(0.6 + i, i, 0.3); m.scale.setScalar(0.6 + 0.8 * sin(u * PI)); });
    look([-7 - k, 10, 30 - k * 1.5], [-15, 7, -3], 38, 0.02); };
  SH.mate = (t, k) => { hideAll2(); fitShadow([T2.x, MY + 3, T2.z], 14); MATE.g.visible = true; X.climbAt(MATE, T2.x, T2.z, 1.15, MY, t, { speed: 0.3, hy: -0.15, q: { wide: true, mouth: 0.25 } }); const c = wpos(MATE.head);
    SCENT.slice(0, 5).forEach((m, i) => { m.visible = true; const u = ((st(t) - CUT.mate) * 0.6 + i / 5) % 1; m.position.set(c.x + 4.5 - u * 2.0, c.y - 2.5 + u * 1.2 + 0.3 * sin(i), c.z + 0.5); m.scale.setScalar(0.5); });
    look([c.x + 6.5, c.y + 0.8, c.z + 9.5 - k * 0.8], [c.x + 0.2, c.y + 0.2, c.z], 32, 0.03); };
  EXT.mate = (ctx, t) => { const p = proj(wpos(MATE.head)); heartsPop(ctx, t, CUT.mate + 0.1, p[0], p[1] - 330); };
  // ---------- 12: which is it? ----------
  SH.which = (t, k) => { hideAll2(); fitShadow([0, 3, 4], 14); sitBase(t, { arms: [[-3.6, 4.4, 1.2], [3.6, 4.4, 1.2]], q: { algae: 1, hz: 0.18 * sin(st(t) * 2.5), mouth: 0.25, lx: sin(st(t) * 2) } });
    mothsOn([{ p: V3(-1.75 + 0.2 * sin(st(t) * 3), 7.3 + 0.3 * cos(st(t) * 4), 6.5), rx: PI / 2 - 0.3, rz: 0.4, s: 0.9, fly: true }], t); HEART.visible = true; HEART.scale.setScalar(0.17); HEART.position.set(2.1, 6.6 + 0.3 * sin(st(t) * 3), 6.5); HEART.rotation.y = -0.3;
    look([0.6, 5.0, 21 - k * 0.8], [0, 4.4, 4], 36, 0.01); };
  EXT.which = (ctx, t) => { big(ctx, 'MOTH FARM?', 540, 1110, 120, '#f2cd37', pop(st(t), w(17, 'moth') - 0.08, 0.25), -0.08); big(ctx, 'DATING PROFILE?', 540, 1260, 110, '#f39ab0', pop(st(t), w(17, 'or') - 0.05, 0.25), 0.08); };
  { const h0 = SH.hook; SH.hook = (t, k) => { hideAll2(); h0(t, k); }; }
  SH.end = (t, k) => { SH.hook(t - DURATION, k); };
  EXT.end = (ctx, t) => { big(ctx, 'COMMENT 👇', 540, 330, 120, '#f2cd37', pop(st(t), CUT.end + 0.25, 0.25)); };

  // ---------- sound ----------
  window.scoreSound = function (k) {
    const ORD = Object.entries(CUT).sort((a, b) => a[1] - b[1]);
    ORD.slice(1).forEach(([n, c]) => k.play('swish', c - 0.04, { dur: 0.1, gain: 0.14, minor: true }));
    k.play('pop', 0.02, { f: 240, gain: 0.35 });
    const click = (tt, g = 0.4) => k.play('click', tt, { gain: g });
    click(w(1, 'week') - 0.1); click(w(3, 'week') - 0.1); click(w(6, 'body') - 0.1); click(w(8, 'half') - 0.1); click(w(8, 'predators') - 0.1); click(CUT.moths + 0.05); click(w(13, 'algae') - 0.05); click(CUT.idea2 + 0.05); click(w(15, 'letter') - 0.1);
    for (let i = 0; i < 3; i++) k.play('blip', CUT.sleeps + 0.1 + i * 0.3, { f: 300 - i * 40, type: 'sine', dur: 0.2, gain: 0.18, minor: true });
    k.play('ding', CUT.birth + 0.3, { f: 'E6', gain: 0.3 });
    for (let i = 0; i < 10; i++) k.play('tick', CUT.down + 0.1 + i * 0.32, { gain: 0.2, minor: true });
    k.play('thud', CUT.land + 0.25, { f: 120, gain: 0.55 }); click(CUT.land + 0.25, 0.5);
    for (let i = 0; i < 6; i++) k.play('blip', CUT.wiggle + 0.12 + i * 0.25, { f: ['C5', 'E5', 'G5', 'E5', 'C5', 'G4'][i], type: 'triangle', dur: 0.14, gain: 0.25 });
    for (let i = 0; i < 6; i++) k.noise(CUT.dig + 0.08 + i * 0.25, { dur: 0.16, color: 'brown', filter: 'lowpass', f: 900, gain: 0.3, a: 0.01 });
    for (let i = 0; i < 9; i++) k.play('pop', CUT.drop + 0.3 + i * 0.16, { f: 180 + (i % 3) * 30, gain: 0.35, minor: i > 0 });
    k.play('count', w(6, 'third') - 0.05, { dur: 0.6, gain: 0.22 });
    k.tone(CUT.eyes, { f: 55, type: 'sine', dur: 2.2, gain: 0.3, a: 0.3, hold: 1.4 }); k.play('riser', CUT.eyes + 0.3, { dur: 1.6, gain: 0.15 }); k.play('impact', CUT.react, { gain: 0.45 });
    for (let i = 0; i < 7; i++) click(CUT.chart + 0.2 + i * 0.12, 0.3);
    k.play('whoosh', CUT.pounce + 0.1, { dur: 0.5, gain: 0.45 }); k.play('impact', CUT.pounce + 0.62, { gain: 0.5 });
    k.play('whoosh', CUT.branch + 0.15, { dur: 0.6, gain: 0.25 }); k.play('blip', w(10, 'branch') - 0.05, { f: 'A4', type: 'triangle', dur: 0.2, gain: 0.3 });
    k.play('pop', CUT.nobody + 0.1, { f: 300, gain: 0.45 }); click(CUT.nobody + 0.15, 0.45); k.play('error', w(11, 'sure') - 0.05, { gain: 0.2 });
    for (let i = 0; i < 6; i++) k.play('blip', CUT.flyup + 0.1 + i * 0.12, { f: 900 + i * 80, type: 'sine', dur: 0.05, gain: 0.15, minor: true });
    for (let i = 0; i < 8; i++) k.play('pop', CUT.eggs + 0.45 + i * 0.07, { f: 900 + i * 40, gain: 0.2, minor: true });
    k.play('sparkle', w(13, 'algae') - 0.05, { n: 5, gain: 0.25 }); for (let i = 0; i < 4; i++) k.play('tock', CUT.snack + 0.6 + i * 0.18, { f: 260, gain: 0.25, minor: true });
    k.play('success', w(15, 'love') - 0.05, { f: 'G5', gain: 0.35 }); k.play('sparkle', CUT.mate + 0.1, { n: 4, gain: 0.3 }); k.play('ding', w(16, 'mate') - 0.02, { f: 'C6', gain: 0.3 });
    k.play('blip', w(17, 'moth') - 0.05, { f: 'C5', type: 'triangle', dur: 0.18, gain: 0.3 }); k.play('blip', w(17, 'dating') - 0.05, { f: 'G5', type: 'triangle', dur: 0.18, gain: 0.3 });
  };
  const ORD = Object.entries(CUT).sort((a, b) => a[1] - b[1]);
  window.BEATS = ORD.map(([id, s], i) => ({ id, s, e: i + 1 < ORD.length ? ORD[i + 1][1] : DURATION }));
})();
