window.PHRASES=[{"t": "Why would you leave an Olympic race in second place?", "s": 0.25, "e": 2.67, "w": [["why", 0.25], ["would", 0.42], ["you", 0.71], ["leave", 0.88], ["an", 1.17], ["olympic", 1.29], ["race", 1.69], ["in", 1.92], ["second", 2.03], ["place", 2.38]]}, {"t": "Seoul, 1988. The sailing races off Busan, South Korea.", "s": 3.13, "e": 7.57, "w": [["seoul", 3.13], ["1988", 3.66], ["the", 4.08], ["sailing", 4.4], ["races", 5.14], ["off", 5.67], ["busan", 5.99], ["south", 6.52], ["korea", 7.04]]}, {"t": "Gusts near thirty five knots. Waves so tall they hid the marker buoys.", "s": 7.69, "e": 11.8, "w": [["gusts", 7.69], ["near", 8.05], ["thirty", 8.35], ["five", 8.79], ["knots", 9.08], ["waves", 9.45], ["so", 9.81], ["tall", 9.96], ["they", 10.25], ["hid", 10.55], ["the", 10.77], ["marker", 10.99], ["buoys", 11.43]]}, {"t": "Canada's Lawrence Lemieux sails a Finn.", "s": 12.49, "e": 14.7, "w": [["canadas", 12.49], ["lawrence", 12.98], ["lemieux", 13.53], ["sails", 14.01], ["a", 14.36], ["finn", 14.42]]}, {"t": "A boat built for one person.", "s": 15.14, "e": 16.77, "w": [["a", 15.14], ["boat", 15.21], ["built", 15.51], ["for", 15.88], ["one", 16.1], ["person", 16.33]]}, {"t": "Then he sees it.", "s": 17.58, "e": 18.85, "w": [["then", 17.58], ["he", 18.01], ["sees", 18.22], ["it", 18.64]]}, {"t": "A boat from Singapore, flipped over. Two sailors in the water, and one is hurt.", "s": 19.12, "e": 23.67, "w": [["a", 19.12], ["boat", 19.2], ["from", 19.5], ["singapore", 19.79], ["flipped", 20.46], ["over", 20.99], ["two", 21.28], ["sailors", 21.51], ["in", 22.03], ["the", 22.18], ["water", 22.4], ["and", 22.77], ["one", 23.0], ["is", 23.22], ["hurt", 23.37]]}, {"t": "Lemieux leaves the race.", "s": 24.18, "e": 25.61, "w": [["lemieux", 24.18], ["leaves", 24.68], ["the", 25.11], ["race", 25.33]]}, {"t": "He hauls both men out of the waves, into his one person boat.", "s": 25.79, "e": 29.21, "w": [["he", 25.79], ["hauls", 25.94], ["both", 26.3], ["men", 26.59], ["out", 26.81], ["of", 27.03], ["the", 27.18], ["waves", 27.39], ["into", 27.76], ["his", 28.05], ["one", 28.27], ["person", 28.49], ["boat", 28.92]]}, {"t": "And he waits with them until a rescue boat arrives.", "s": 29.33, "e": 32.09, "w": [["and", 29.33], ["he", 29.53], ["waits", 29.66], ["with", 30.0], ["them", 30.27], ["until", 30.54], ["a", 30.88], ["rescue", 30.94], ["boat", 31.35], ["arrives", 31.62]]}, {"t": "Then he goes back to racing.", "s": 32.86, "e": 34.27, "w": [["then", 32.86], ["he", 33.12], ["goes", 33.24], ["back", 33.5], ["to", 33.76], ["racing", 33.89]]}, {"t": "He crosses the line twenty second, out of thirty two.", "s": 34.51, "e": 37.25, "w": [["he", 34.51], ["crosses", 34.64], ["the", 35.09], ["line", 35.29], ["twenty", 35.55], ["second", 35.94], ["out", 36.33], ["of", 36.53], ["thirty", 36.66], ["two", 37.05]]}, {"t": "No medal. He finishes the Games eleventh.", "s": 37.45, "e": 40.08, "w": [["no", 37.45], ["medal", 37.61], ["he", 38.01], ["finishes", 38.17], ["the", 38.8], ["games", 39.04], ["eleventh", 39.44]]}, {"t": "But officials gave him back his second place for that race.", "s": 40.63, "e": 43.7, "w": [["but", 40.63], ["officials", 40.82], ["gave", 41.4], ["him", 41.65], ["back", 41.84], ["his", 42.1], ["second", 42.29], ["place", 42.67], ["for", 42.99], ["that", 43.19], ["race", 43.44]]}, {"t": "And the head of the Olympics said he embodied all that is right with the Olympic ideal.", "s": 43.82, "e": 48.31, "w": [["and", 43.82], ["the", 44.02], ["head", 44.21], ["of", 44.46], ["the", 44.59], ["olympics", 44.78], ["said", 45.3], ["he", 45.55], ["embodied", 45.68], ["all", 46.19], ["that", 46.39], ["is", 46.64], ["right", 46.77], ["with", 47.09], ["the", 47.35], ["olympic", 47.54], ["ideal", 47.99]]}, {"t": "So be honest. Would you have turned back?", "s": 49.22, "e": 51.27, "w": [["so", 49.22], ["be", 49.35], ["honest", 49.48], ["would", 49.86], ["you", 50.18], ["have", 50.37], ["turned", 50.63], ["back", 51.01]]}];
// "Why would you quit an Olympic race in second place?" - Brick Toy Short for Zorbly AI (our own code; three.js 0.160, MIT).
// A brick sea in a tray on a real oak desk, macro-lens look: glossy bricks, softbox highlights, blurred room behind.
// Lawrence Lemieux, Finn class, race 5, Busan, 24 Sept 1988: in 2nd place he left the course to pull two Singapore 470
// sailors (Joseph Chan, Siew Shaw Her) from the water, finished 22nd of 32, was reinstated to 2nd for that race, 11th overall.
// Characters, boats and water step at 12 fps (on twos); the camera moves on every frame. Pure function of t.
// Unattended run: no storyboard step.
(function () {
  const T = THREE, B = BK, P = window.PHRASES, W = 1080, HH = 1920, DURATION = +(P[P.length - 1].e + 1.0).toFixed(2), sin = Math.sin, cos = Math.cos, PI = Math.PI;
  const C01 = H.clamp, L = H.lerp, E = (t, a, b) => H.ease.inOut(C01((t - a) / (b - a))), O = (t, a, b) => H.ease.out(C01((t - a) / (b - a))), pop = (t, a, d = 0.22) => (t < a ? 0 : H.ease.back(C01((t - a) / d)));
  const w = (i, word, n = 0) => { const m = P[i].w.filter((q) => q[0] === word)[n]; if (!m) throw new Error('no word ' + word + ' in ' + i); return m[1]; };
  const st = B.st;
  const R = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(W, HH, false); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
  const cam = new T.PerspectiveCamera(32, W / HH, 0.1, 1500);
  let SHAKE = 0, NOW = 0;
  const look = (p, q, f = 32, roll = 0) => { const sx = SHAKE * (sin(NOW * 61) * 0.3), sy = SHAKE * (cos(NOW * 53) * 0.3); cam.fov = f; cam.position.set(p[0] + sx, p[1] + sy, p[2]); cam.up.set(sin(roll), cos(roll), 0); cam.lookAt(q[0] + sx * 0.5, q[1] + sy * 0.5, q[2]); cam.updateProjectionMatrix(); };
  const proj = (v) => { const p = (v.isVector3 ? v.clone() : new T.Vector3(...v)).project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * HH]; };
  const wpos = (o) => { const v = new T.Vector3(); o.getWorldPosition(v); return v; };
  const V3 = (x, y, z) => new T.Vector3(x, y, z);
  // orbit camera about a world point: azimuth (0 = +z side), elevation, distance
  const orbit = (c, az, el, d, f = 34, roll = 0, dy = 0) => look([c.x + d * sin(az) * cos(el), c.y + d * sin(el), c.z + d * cos(az) * cos(el)], [c.x, c.y + dy, c.z], f, roll);
  const faceAz = (p) => { p.g.updateMatrixWorld(true); const a = wpos(p.head), b = p.head.localToWorld(V3(0, 0, 1)); return Math.atan2(b.x - a.x, b.z - a.z); };
  const bodyAz = (p) => { p.g.updateMatrixWorld(true); const a = wpos(p.torso), b = p.torso.localToWorld(V3(0, 0, 1)); return Math.atan2(b.x - a.x, b.z - a.z); };
  const lw = (o, x, y, z) => { o.updateMatrixWorld(true); return o.localToWorld(V3(x, y, z)); };

  // ---------------- world ----------------
  const S = new T.Scene(); S.environment = B.env(R); S.background = new T.Color('#c9c0b2');
  S.add(new T.HemisphereLight('#eef2ff', '#a8865e', 1.0)); const key = new T.DirectionalLight('#fff3e2', 3.0); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.04; key.shadow.radius = 3; S.add(key, key.target);
  const rim = new T.DirectionalLight('#dfe8ff', 1.3); rim.position.set(40, 30, -60); S.add(rim);
  const fitShadow = (c, e) => { key.target.position.set(...c); key.position.set(c[0] - 40, c[1] + 70, c[2] + 45); Object.assign(key.shadow.camera, { left: -e, right: e, top: e, bottom: -e, near: 1, far: 260 }); key.shadow.camera.updateProjectionMatrix(); };
  S.add(B.room()); S.add(B.desk());
  const SEA = B.sea({ n: 70 }); S.add(SEA.g);
  const MUG = B.mug(); MUG.position.set(92, 0, 40); S.add(MUG); const PEN = B.pencil(); PEN.position.set(80, 0.55, 70); PEN.rotation.y = 0.5; S.add(PEN);
  const MAP = B.mapCard(window.MAPPATHS); MAP.position.set(-100, 0.05, 30); MAP.rotation.z = 0.08; S.add(MAP);
  const PIN = B.one((b) => { b.round(0, 0, 0, 0.45, 1.2, '#c91a09', { studs: false }); b.round(0, 1.2, 0, 0.9, 1.2, '#c91a09'); }); S.add(PIN);
  const CARD = new T.Group(); S.add(CARD); { const tx = B.tex('card1988', 1024, 512, (c, w2, h2) => { c.fillStyle = '#f7f3e8'; c.fillRect(0, 0, w2, h2); c.strokeStyle = '#c91a09'; c.lineWidth = 14; c.strokeRect(30, 30, w2 - 60, h2 - 60); c.fillStyle = '#1b2a34'; c.font = '700 150px "Fredoka"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SEOUL 1988', w2 / 2, h2 * 0.42); c.font = '700 70px "Fredoka"'; c.fillStyle = '#0055bf'; c.fillText('SAILING · BUSAN', w2 / 2, h2 * 0.75); });
    const pl = new T.Mesh(new T.PlaneGeometry(30, 15), new T.MeshStandardMaterial({ map: tx, roughness: 0.7, side: T.DoubleSide })); pl.position.set(0, 7.2, 0); pl.rotation.x = -0.25; CARD.add(pl); const bk = new T.Mesh(new T.PlaneGeometry(30, 15), new T.MeshStandardMaterial({ color: '#efe9da', side: T.DoubleSide })); bk.position.set(0, 7.2, -3.6); bk.rotation.x = 0.25; CARD.add(bk); CARD.position.set(50, 0, -86); CARD.rotation.y = -0.35; }
  // boats and people
  const FINN = B.finn('CAN'); S.add(FINN.g);
  const FLEET = ['GBR', 'USA', 'NZL', 'DEN', 'BRA', 'ESP'].map((l) => { const f = B.finn(l); S.add(f.g); return f; });
  const SIN = B.dinghy470(); S.add(SIN.g);
  const RESQ = B.launch(); S.add(RESQ.g);
  const BUOY = B.buoy(); S.add(BUOY); const BUOY2 = B.buoy('#e8731a'); S.add(BUOY2); const BUOY3 = B.buoy('#e8731a'); S.add(BUOY3);
  const LEM = B.person({ vest: '#c91a09', shirt: '#f2f2ee', legs: '#1b2a34', hat: '#f2f2ee', hair: null }); S.add(LEM.g);
  const CHAN = B.person({ vest: '#f2cd37', shirt: '#d7262e', legs: '#1b2a34', hair: '#1b1713', skin: '#e5b988' }); S.add(CHAN.g);
  const SIEW = B.person({ vest: '#f2cd37', shirt: '#f2f2ee', legs: '#1b2a34', hair: '#1b1713', skin: '#d9ad7c' }); S.add(SIEW.g);
  const HEAD = B.person({ vest: null, shirt: '#2b3440', legs: '#2b3440', hair: '#c9ccd0', glasses: false, tie: '#8a1d24', skin: '#f0c9a0', longVest: false }); S.add(HEAD.g);
  const JUDGES = [['#1b3f73', '#6b4a2f'], ['#1b3f73', '#2a1f18'], ['#1b3f73', '#c9ccd0']].map(([j, hr]) => { const p = B.person({ vest: null, shirt: j, legs: j, hair: hr, glasses: false, tie: '#f2cd37' }); S.add(p.g); return p; });
  const FANS = []; for (let i = 0; i < 6; i++) { const p = B.person({ vest: null, shirt: ['#0055bf', '#237841', '#f2cd37', '#c91a09', '#f2f2ee', '#e8731a'][i], legs: '#1b2a34', hair: ['#2a1f18', '#6b4a2f', '#1b1713', '#c9a06a', '#2a1f18', '#1b1713'][i] }); S.add(p.g); FANS.push(p); }
  const SPL = B.splash(22, 4); S.add(SPL.g); const SPL2 = B.splash(16, 9); S.add(SPL2.g);
  const WIND = B.wind(18, 6); S.add(WIND.g);
  const BOARD = B.board(26, 14); S.add(BOARD.g); BOARD.g.position.set(150, 4.5, -34);
  const TABLE = B.table(); TABLE.position.set(150, 0, -14); S.add(TABLE);
  const LECT = B.lectern(); S.add(LECT); const MEDAL = B.medal(); S.add(MEDAL);
  const PODIUM = B.podium(); S.add(PODIUM);
  const ALL = [FINN.g, SIN.g, RESQ.g, BUOY, BUOY2, BUOY3, LEM.g, CHAN.g, SIEW.g, HEAD.g, SPL.g, SPL2.g, WIND.g, LECT, MEDAL, PODIUM, PIN, BOARD.g, TABLE].concat(FLEET.map((f) => f.g), JUDGES.map((j) => j.g), FANS.map((f) => f.g));
  function hideAll() { ALL.forEach((o) => (o.visible = false)); FINN.sail.visible = true; SEA.g.visible = true; SEA.storm = 1; }
  const show = (...o) => o.forEach((x) => (x.visible = true));

  // ---------------- posing helpers ----------------
  // put a person into a boat group at boat-local [x, y, z], facing yaw (boat-local)
  function seat(p, boat, x, y, z, yaw, q) { boat.add(p.g); p.g.visible = true; p.g.position.set(x, y, z); p.g.rotation.set(0, yaw, 0); p.set(q); }
  function unseat(p) { if (p.g.parent !== S) S.add(p.g); }
  const SIT = (t, o = {}) => Object.assign({ t, legs: [1.35, 1.35], arms: [[0.9, 0.1], [0.9, -0.1]] }, o);
  // hiking out on the windward side deck edge: hips on the rail, body leaning out over the water
  const HIKE = (t, o = {}) => Object.assign({ t, legs: [1.5, 1.5], lean: -0.75, arms: [[1.0, 0.25], [1.5, -0.1]], bob: 0 }, o);
  // a sailor in the water: hips under the surface, chest out, one arm waving or holding on
  function swim(p, x, z, yaw, t, o = {}) { unseat(p); p.g.visible = true; const s = SEA.surf(x, z, t); p.g.position.set(x, s - 1.15 + (o.dy || 0), z); p.g.rotation.set(0, yaw, 0); p.set(Object.assign({ t, legs: [0.5, -0.3], arms: o.arms || [[0.6, 0.6], [0.6, -0.6]] }, o.q || {})); }
  function finnAt(f, x, z, yaw, t, o = {}) { f.g.visible = true; SEA.float(f.g, x, z, yaw, t, { heel: o.heel || 0, dy: o.dy || 0 }); f.set({ boom: o.boom != null ? o.boom : 0.5 }); }
  function fleetAt(list, t, o = {}) { FLEET.forEach((f, i) => { const q = list[i]; if (!q) { f.g.visible = false; return; } const [x, z, yaw] = q; finnAt(f, x + (o.vx || 0) * t * (o.move ? 1 : 0), z + (o.vz || 0) * t, yaw, t, { heel: o.heel != null ? o.heel : 0.3, boom: 0.6 }); }); }

  // ---------------- shots ----------------
  const SH = {}, EXT = {}, CUT = {};
  const add = (name, at) => (CUT[name] = at);
  add('hook', 0);
  // HOOK: close three-quarter on Lemieux hiking out in the Canadian Finn, head turned back to a capsized boat behind him
  SH.hook = (t, k) => { hideAll(); SEA.storm = 1.25; fitShadow([0, 4, 0], 30); SEA.update(t);
    finnAt(FINN, 0, 0, -0.9, t, { heel: 0.32 }); seat(LEM, FINN.g, 2.2, 1.8, -3.6, -PI / 2, HIKE(t, { face: 'worry', hy: 0.45 + 0.08 * sin(st(t) * 2), bs: 0.4 }));
    const h = wpos(LEM.torso), az = bodyAz(LEM) + 0.55, bx = h.x - sin(az) * 19 - cos(az) * 6.5, bz = h.z - cos(az) * 19 + sin(az) * 6.5;
    show(SIN.g); SEA.float(SIN.g, bx, bz, 0.4, t); SIN.set({}); swim(CHAN, bx + cos(az) * 4 + sin(az) * 5, bz - sin(az) * 4 + cos(az) * 5, az, t, { q: { face: 'worry', arms: [[2.7, 0.3 + 0.2 * sin(st(t) * 10)], [0.5, -0.5]] } }); swim(SIEW, bx - cos(az) * 3 + sin(az) * 6, bz + sin(az) * 3 + cos(az) * 6, az, t, { q: { face: 'hurt', arms: [[1.3, -1.0], [0.5, -0.5]] } });
    const z = 1 + 0.18 * O(t, w(0, 'leave') - 0.05, w(0, 'leave') + 0.15);
    orbit(V3(h.x, h.y + 0.5, h.z), az - Math.min(k, 4) * 0.03, 0.2, 17 - Math.min(k, 4) * 0.35, 40 / z, -0.03, 1.6); };
  EXT.hook = (ctx, t) => { tag(ctx, 'RACE 5 OF 7', 540, 330, '#f2cd37', t >= 1.6 ? pop(st(t), w(0, 'second') - 0.1, 0.25) : 0); };
  // 2: scale reveal over the desk: the brick sea in its tray, a fleet, a mug and a 1988 place card
  add('seoul', w(1, 'seoul') - 0.12);
  SH.seoul = (t, k) => { hideAll(); fitShadow([0, 4, -20], 90); SEA.update(t); fleetAt([[-30, 10, PI - 0.2], [-10, -10, PI - 0.1], [12, 4, PI - 0.25], [28, -20, PI - 0.15], [-22, -34, PI], [4, -40, PI - 0.2]], t, { vz: -2, move: 1 }); finnAt(FINN, -2, 22 - k * 2, PI - 0.2, t, { heel: 0.3 }); seat(LEM, FINN.g, 2.2, 1.8, -3.6, -PI / 2, HIKE(t));
    show(BUOY); BUOY.position.set(6, SEA.surf(6, -58, t) - 1, -58);
    look([120 - k * 10, 150 - k * 12, 200 - k * 10], [8, 0, -12], 32, 0.02); };
  EXT.seoul = (ctx, t) => tag(ctx, 'SEOUL 1988', 540, 330, '#ffffff', pop(st(t), CUT.seoul + 0.1, 0.25));
  // 3: plan view on the paper map card; a red brick pin drops onto Busan
  add('busan', w(1, 'off') - 0.1);
  SH.busan = (t, k) => { hideAll(); SEA.g.visible = false; fitShadow([-100, 0, 30], 40); const [mx, mz] = B.mapXY(129.07, 35.15); const p = V3(mx, 0, mz).applyAxisAngle(V3(0, 1, 0), 0).add(MAP.position);
    const u = C01((st(t) - (w(1, 'busan') - 0.15)) / 0.3); show(PIN); PIN.position.set(p.x, L(14, 0.05, H.ease.in(u)) + (u >= 1 ? 0.25 * Math.max(0, 1 - (st(t) - w(1, 'busan') - 0.15) / 0.2) : 0), p.z);
    look([-100 + 4, 62 - k * 8, 30 + 10], [-100 + 2, 0, 30 - 1], 40, 0.0); };
  // 4: gusts: the fleet heeled hard, wind streaks flying, tracking alongside
  add('gusts', w(2, 'gusts') - 0.1);
  SH.gusts = (t, k) => { hideAll(); SEA.storm = 1.7; fitShadow([0, 4, -10], 50); SEA.update(t); show(WIND.g); WIND.set(t, 0.2); WIND.g.position.set(0, 0, -10);
    fleetAt([[-14, -8, PI - 0.5], [8, -18, PI - 0.45], [-4, -30, PI - 0.5], [18, -34, PI - 0.4]], t, { heel: 0.55 }); finnAt(FINN, 2, 4, PI - 0.5, t, { heel: 0.5 }); seat(LEM, FINN.g, 2.2, 1.8, -3.6, -PI / 2, HIKE(t, { lean: -1.0, face: 'grit' }));
    SHAKE = 0.35; { const h = wpos(LEM.torso); orbit(V3(h.x, h.y + 2, h.z), bodyAz(LEM) + 0.9, 0.18, 30 - k * 2, 38, -0.06); } };
  EXT.gusts = (ctx, t) => { tag(ctx, '35 KNOTS', 540, 330, '#f2cd37', pop(st(t), w(2, 'thirty') - 0.1, 0.25)); tag(ctx, 'GUSTS', 540, 470, '#ffffff', pop(st(t), CUT.gusts + 0.1, 0.25), 0.04); };
  // 5: water level: a brick wave rises between the lens and the marker buoy and hides it
  add('waves', w(2, 'waves') - 0.08);
  const bump = (cx, cz, r, a) => (x, z) => { const d = Math.hypot(x - cx, z - cz); return d < r ? a * (1 - d / r) ** 1.3 * 1.0 : 0; };
  SH.waves = (t, k) => { hideAll(); SEA.storm = 1.2; fitShadow([0, 4, -20], 40); const hide = E(st(t), w(2, 'tall') - 0.1, w(2, 'hid') + 0.1) * (1 - E(st(t), w(2, 'buoys') + 0.1, w(2, 'buoys') + 0.6));
    SEA.update(t, (x, z) => bump(0, -6, 12, 7.5 * hide)(x, z)); show(BUOY); BUOY.position.set(0, SEA.surf(0, -26, t) - 1.1, -26);
    fleetAt([[-16, -40, PI - 0.3], [14, -46, PI - 0.3]], t);
    look([0.5, 4.2 + 0.2 * sin(t * 2), 22], [0, 5.5, -26], 30, 0.03 * sin(t * 1.3)); };
  EXT.waves = (ctx, t) => { tag(ctx, 'MARKER BUOY', 540, 330, '#f2cd37', pop(st(t), w(2, 'marker') - 0.1, 0.25)); };
  // 6: medium close-up on Lemieux at the tiller, name card
  add('lemieux', w(3, 'canadas') - 0.1);
  SH.lemieux = (t, k) => { hideAll(); SEA.storm = 1.1; fitShadow([0, 4, 0], 24); SEA.update(t); finnAt(FINN, 0, 0, -0.5, t, { heel: 0.25 }); seat(LEM, FINN.g, 2.2, 1.8, -3.6, -PI / 2, HIKE(t, { face: 'focus', hy: 0.3, bs: 0.2 }));
    const c = wpos(LEM.head); orbit(V3(c.x, c.y - 1.6, c.z), faceAz(LEM) + 0.2, 0.12, 19 - k * 1.2, 34, 0.03, 2.2); };
  EXT.lemieux = (ctx, t) => { tag(ctx, 'LAWRENCE LEMIEUX', 540, 330, '#ffffff', pop(st(t), w(3, 'lawrence') - 0.1, 0.25)); tag(ctx, 'CANADA', 540, 470, '#c91a09', pop(st(t), CUT.lemieux + 0.05, 0.25), 0.04, '#ffffff'); };
  // 7: side view of the whole Finn: one mast, one sail, one sailor
  add('finn', w(3, 'finn') - 0.1);
  SH.finn = (t, k) => { hideAll(); SEA.storm = 1.0; fitShadow([0, 8, 0], 30); SEA.update(t); finnAt(FINN, 0, 0, PI / 2 + 0.15, t, { heel: 0.2 }); seat(LEM, FINN.g, 2.2, 1.8, -3.6, -PI / 2, HIKE(t, { face: 'calm' }));
    look([2, 11 + k, 52 - k * 3], [0, 11, 0], 34, 0); };
  EXT.finn = (ctx, t) => { tag(ctx, 'A FINN', 540, 330, '#f2cd37', pop(st(t), w(3, 'finn') - 0.1, 0.25)); };
  // 8: top-down plan: one cockpit, one sailor
  add('one', w(4, 'a') - 0.08);
  SH.one = (t, k) => { hideAll(); SEA.storm = 0.9; fitShadow([0, 2, 0], 20); SEA.update(t); finnAt(FINN, 0, 0, PI, t, { heel: 0.08, boom: 0.3 }); seat(LEM, FINN.g, 0, 1.8, -3.8, 0, SIT(t, { face: 'happy', arms: [[0.9, 0.1], [2.7, -0.5 + 0.25 * sin(st(t) * 9)]], hx: -0.6 }));
    look([0.3, 36 - k * 3, 18], [0, 1, -1], 34, 0); };
  EXT.one = (ctx, t) => { const p = proj(wpos(LEM.head)); ring(ctx, p[0], p[1] + 40, 150, pop(st(t), w(4, 'one') - 0.12, 0.25)); tag(ctx, '1 PERSON', 540, 330, '#f2cd37', pop(st(t), w(4, 'one') - 0.1, 0.25)); };
  // 9: DROP: macro on his face turning; shock on "sees"
  add('sees', w(5, 'then') - 0.1);
  SH.sees = (t, k) => { hideAll(); SEA.storm = 1.0; fitShadow([0, 4, 0], 20); SEA.update(t); finnAt(FINN, 0, 0, -0.5, t, { heel: 0.2 }); const turn = E(st(t), w(5, 'he') - 0.05, w(5, 'sees') + 0.05);
    seat(LEM, FINN.g, 2.2, 1.8, -3.6, -PI / 2, HIKE(t, { face: st(t) >= w(5, 'sees') - 0.02 ? 'shock' : 'focus', hy: L(0.9, -0.2, turn), noBlink: true }));
    const c = wpos(LEM.head), z = 1 + 0.3 * O(t, w(5, 'sees') - 0.04, w(5, 'sees') + 0.1), fa = bodyAz(LEM) - 0.2; orbit(V3(c.x, c.y + 0.4, c.z), fa, 0.1, 8, 30 / z, 0.05); };
  // 10: over his shoulder: the Singapore 470 on its side, sail flat on the water
  add('flip', w(6, 'a') - 0.08);
  SH.flip = (t, k) => { hideAll(); SEA.storm = 1.2; fitShadow([-6, 2, -14], 32); SEA.update(t); finnAt(FINN, 6, 10, -2.4, t, { heel: 0.15, boom: 1.0 }); seat(LEM, FINN.g, 2.2, 1.8, -3.6, -PI / 2, HIKE(t, { face: 'shock', hy: 0.2, lean: -0.3 }));
    show(SIN.g); SEA.float(SIN.g, -8, -18, 0.5, t); SIN.set({ capsize: 1.5 + 0.05 * sin(st(t) * 2) }); swim(CHAN, -5.5, -13, 0.3, t, { q: { face: 'worry', arms: [[2.7, 0.2 + 0.2 * sin(st(t) * 10)], [0.5, -0.5]] } }); swim(SIEW, -10.5, -12.5, -0.2, t, { q: { face: 'hurt', arms: [[1.3, -1.0], [0.5, -0.4]] } });
    look([-8 + 9, 8.5, -18 + 24 - k * 1.5], [-8, 3, -16], 34, -0.02); };
  EXT.flip = (ctx, t) => { tag(ctx, 'SINGAPORE', 540, 330, '#ffffff', pop(st(t), w(6, 'singapore') - 0.1, 0.25)); tag(ctx, 'FLIPPED', 540, 470, '#f2cd37', pop(st(t), w(6, 'flipped') - 0.1, 0.25), 0.04); };
  // 11: closer: two sailors in the water, one hurt (holding his arm)
  add('two', w(6, 'two') - 0.08);
  SH.two = (t, k) => { hideAll(); SEA.storm = 1.3; fitShadow([-8, 2, -12], 22); SEA.update(t); show(SIN.g); SEA.float(SIN.g, -8, -22, 0.5, t); SIN.set({});
    swim(CHAN, -6, -12.5, 0.5, t, { q: { face: 'worry', arms: [[0.5, 0.3], [3.0, -0.55 - 0.3 * sin(st(t) * 11)]] } }); swim(SIEW, -9.6, -11, -0.35, t, { dy: 0.5, q: { face: 'hurt', arms: [[0.9, -0.2], [1.25, 0.95]] } });
    const zz = 1 + 0.2 * O(t, w(6, 'hurt') - 0.05, w(6, 'hurt') + 0.15); { const a = wpos(CHAN.head), b = wpos(SIEW.head), m = a.clone().add(b).multiplyScalar(0.5); look([m.x + k * 0.3, m.y + 6, m.z + 26 - k], [m.x, m.y - 1.0, m.z], 30 / zz, 0.02); } };
  EXT.two = (ctx, t) => { tag(ctx, '2 SAILORS', 540, 330, '#ffffff', pop(st(t), w(6, 'two') - 0.1, 0.25)); if (st(t) >= w(6, 'hurt') - 0.12) { const p = proj(wpos(SIEW.head)); tag(ctx, '1 HURT', p[0], p[1] - 300, '#c91a09', pop(st(t), w(6, 'hurt') - 0.12, 0.25), 0.05, '#ffffff'); } };
  // 12: high angle: the fleet sails on to the buoy; his Finn peels off and turns back (dashed arrows)
  add('leaves', w(7, 'lemieux') - 0.1);
  SH.leaves = (t, k) => { hideAll(); SEA.storm = 1.0; fitShadow([0, 2, -10], 60); SEA.update(t); const u = E(st(t), CUT.leaves + 0.1, CUT.leaves + 1.3);
    fleetAt([[-12, -14 - k * 3, PI - 0.15], [8, -20 - k * 3, PI - 0.1], [-2, -32 - k * 3, PI - 0.1], [16, -36 - k * 3, PI - 0.2]], t, { heel: 0.3 });
    const yaw = L(PI - 0.1, 0.5, u), px = L(2, -6, u), pz = L(-4, 10, u); finnAt(FINN, px, pz, yaw, t, { heel: 0.2 }); seat(LEM, FINN.g, 2.2, 1.8, -3.6, -PI / 2, HIKE(t, { face: 'grit' }));
    show(BUOY, SIN.g); BUOY.position.set(4, SEA.surf(4, -56, t) - 1.1, -56); SEA.float(SIN.g, -12, 24, 0.5, t); SIN.set({});
    look([36, 88 - k * 4, 40], [0, 0, -8], 38, 0); };
  EXT.leaves = (ctx, t) => { const a = proj(V3(0, 2, -12)), b = proj(V3(2, 2, -50)); arrowDash(ctx, a[0], a[1], b[0], b[1], O(t, CUT.leaves + 0.05, CUT.leaves + 0.5), '#ffffff'); const c = proj(V3(0, 2, -4)), d = proj(V3(-11, 2, 20)); arrowDash(ctx, c[0], c[1], d[0], d[1], O(t, CUT.leaves + 0.4, CUT.leaves + 1.2), '#c91a09');
    tag(ctx, 'LEAVES THE RACE', 540, 330, '#f2cd37', pop(st(t), w(7, 'leaves') - 0.1, 0.25)); };
  // 13: PEAK: alongside, he hauls the first man up by his life vest, then the second; splash bricks, punch-ins + shake
  add('haul', w(8, 'he') - 0.08);
  SH.haul = (t, k) => { hideAll(); SEA.storm = 1.3; fitShadow([0, 3, 0], 20); SEA.update(t); finnAt(FINN, 0, 0, PI / 2, t, { heel: -0.2, boom: 0.2 }); FINN.sail.visible = false; const a1 = w(8, 'hauls'), a2 = w(8, 'both');
    const u1 = E(st(t), a1 - 0.1, a1 + 0.35), u2 = E(st(t), a2 - 0.05, a2 + 0.45);
    seat(LEM, FINN.g, -1.2, 1.8, -3.0, -PI / 2, { t, legs: [1.4, 1.4], lean: L(0.7, 0.1, (u1 > 0.6 && u2 < 0.05) ? 0.6 : Math.max(u1, u2) * 0.8), arms: [[1.7, 0.2], [1.7, -0.2]], face: 'grit', hy: 0 });
    // Chan comes up first, then Siew (hurt)
    const side = (p, u, x) => { seat(p, FINN.g, L(-5.0, -2.2, u), L(-1.1, 1.8, u), x, PI / 2 + L(0, PI, u > 0.6 ? 1 : 0), { t, legs: [L(0.4, 1.35, u), L(0.4, 1.35, u)], arms: u < 0.6 ? [[2.8, 0.2], [2.8, -0.2]] : [[0.6, 0.2], [0.6, -0.2]], face: u < 0.6 ? 'worry' : 'calm', bob: 0 }); };
    side(CHAN, u1, -1.0); side(SIEW, u2, 1.8); if (u2 > 0.6) SIEW.set({ t, legs: [1.35, 1.35], arms: [[1.35, -1.0], [0.6, -0.2]], face: 'hurt' });
    show(SPL.g, SPL2.g); const sp = wpos(FINN.g); SPL.g.position.set(sp.x - 4.5, sp.y, sp.z - 1); SPL.set((st(t) - a1) / 0.9); SPL2.g.position.set(sp.x - 4.5, sp.y, sp.z + 1.8); SPL2.set((st(t) - a2) / 0.9);
    const zp = 1 + 0.25 * O(t, a1 - 0.04, a1 + 0.1) + 0.2 * O(t, a2 - 0.04, a2 + 0.1); SHAKE = 0.8 * Math.max(Math.exp(-Math.max(0, t - a1) * 6) * (t > a1 ? 1 : 0), Math.exp(-Math.max(0, t - a2) * 6) * (t > a2 ? 1 : 0));
    { const tg = lw(FINN.g, -2.8, 3.2, -1.2), cp = lw(FINN.g, -7, 7.5, 16 - k); look([cp.x, cp.y, cp.z], [tg.x, tg.y, tg.z], 40 / zp, 0.05); } };
  EXT.haul = (ctx, t) => { tag(ctx, 'BOTH MEN', 540, 330, '#ffffff', pop(st(t), w(8, 'both') - 0.1, 0.25)); };
  // 14: three people crammed into a boat built for one; it sits low in the water
  add('cram', w(8, 'into') - 0.08);
  SH.cram = (t, k) => { hideAll(); SEA.storm = 1.1; fitShadow([0, 3, 0], 22); SEA.update(t); finnAt(FINN, 0, 0, 0.35, t, { heel: 0.05, boom: 0.9, dy: -0.7 });
    seat(LEM, FINN.g, 0, 1.8, -4.2, 0, SIT(t, { face: 'worry', arms: [[0.9, 0.1], [0.9, -0.1]] })); seat(CHAN, FINN.g, -1.3, 1.8, -0.6, PI - 0.2, SIT(t, { face: 'calm', hy: 0.3 })); seat(SIEW, FINN.g, 1.3, 1.8, 1.6, PI + 0.2, SIT(t, { face: 'hurt', arms: [[1.35, -1.0], [0.9, -0.1]], hy: -0.2 }));
    { const tg = lw(FINN.g, 0, 4, -1.3), cp = lw(FINN.g, 17 - k, 11, 3); look([cp.x, cp.y, cp.z], [tg.x, tg.y, tg.z], 36, -0.02); } };
  EXT.cram = (ctx, t) => { tag(ctx, 'BUILT FOR 1', 540, 330, '#f2cd37', pop(st(t), w(8, 'one') - 0.1, 0.25)); tag(ctx, 'NOW 3 ABOARD', 540, 470, '#ffffff', pop(st(t), w(8, 'boat') - 0.12, 0.25), 0.04); };
  // 15: lonely wide at water level; the orange rescue launch arrives with its lights blinking
  add('waits', w(9, 'and') - 0.08);
  SH.waits = (t, k) => { hideAll(); SEA.storm = 1.1; fitShadow([0, 3, -10], 45); SEA.update(t); finnAt(FINN, -4, 6, 0.2, t, { heel: 0.05, boom: 1.2, dy: -0.7 });
    seat(LEM, FINN.g, 0, 1.8, -4.2, 0, SIT(t, { face: 'worry', hy: 0.6 })); seat(CHAN, FINN.g, -1.3, 1.8, -0.6, -0.5, SIT(t, { face: 'calm' })); seat(SIEW, FINN.g, 1.3, 1.8, 1.6, 0.4, SIT(t, { face: 'hurt', arms: [[0.9, 0.1], [1.25, 0.95]] }));
    const u = O(st(t), w(9, 'rescue') - 0.4, DURATION); show(RESQ.g); SEA.float(RESQ.g, -8, L(-48, -8, E(t, CUT.waits, CUT.back)), 0.05, t); RESQ.set({ t });
    { const f = wpos(FINN.g); look([f.x - 9, f.y + 10, f.z + 25 - k * 0.8], [f.x - 2, f.y + 2, f.z - 8], 38, 0.02); } };
  EXT.waits = (ctx, t) => { const p = proj(wpos(RESQ.g)); tag(ctx, 'RESCUE BOAT', 540, 330, '#e8731a', pop(st(t), w(9, 'rescue') - 0.1, 0.25), -0.04, '#ffffff'); if (st(t) >= w(9, 'rescue') - 0.1) arrowDash(ctx, 540, 420, p[0], p[1] - 90, O(t, w(9, 'rescue'), w(9, 'rescue') + 0.4), '#e8731a'); };
  // 16: tracking alongside: he sails off alone; the launch behind with the two sailors waving
  add('back', w(10, 'then') - 0.1);
  SH.back = (t, k) => { hideAll(); SEA.storm = 1.2; fitShadow([0, 4, -6], 40); SEA.update(t); finnAt(FINN, 0, -k * 3, PI - 0.4, t, { heel: 0.4 }); seat(LEM, FINN.g, 2.2, 1.8, -3.6, -PI / 2, HIKE(t, { face: 'grit', hy: 0.5 }));
    show(RESQ.g); SEA.float(RESQ.g, -12, 14 - k * 3, -0.6, t); RESQ.set({ t }); seat(CHAN, RESQ.g, -1.2, 1.9, 3.2, 0.4, { t, legs: [0, 0], arms: [[2.9, 0.3 + 0.3 * sin(st(t) * 12)], [0.2, -0.1]], face: 'happy' }); seat(SIEW, RESQ.g, 1.2, 1.9, 2.8, 0.2, { t, legs: [0, 0], arms: [[1.35, -1.0], [2.7, -0.3 + 0.3 * sin(st(t) * 11 + 1)]], face: 'happy' });
    fleetAt([[-6, -40 - k * 3, PI - 0.3], [10, -46 - k * 3, PI - 0.3]], t);
    { const f = wpos(FINN.g); look([f.x + 12, f.y + 8, f.z + 26], [f.x - 4, f.y + 4, f.z + 6], 40, -0.03); } };
  // 17: the finish line: two buoys and a flag line; the results board counts to 22 of 32
  add('line', w(11, 'he') - 0.08);
  SH.line = (t, k) => { hideAll(); SEA.storm = 0.9; fitShadow([0, 3, -10], 40); SEA.update(t); finnAt(FINN, 0, 10 - k * 7, PI, t, { heel: 0.08 }); seat(LEM, FINN.g, 2.2, 1.8, -3.6, -PI / 2, HIKE(t, { face: 'focus', hy: -0.3, lean: -0.4 }));
    show(BUOY2, BUOY3); BUOY2.position.set(-12, SEA.surf(-12, -6, t) - 1.1, -6); BUOY3.position.set(12, SEA.surf(12, -6, t) - 1.1, -6);
    fleetAt([[-16, -36, PI], [10, -40, PI], [0, -48, PI - 0.1], [-6, -30, PI]], t);
    look([0.5, 10, 34 - k], [0, 4, -8], 38, 0); };
  EXT.line = (ctx, t) => { const a = proj(V3(-12, 7.5, -6)), b = proj(V3(12, 7.5, -6)); ctx.save(); ctx.setLineDash([26, 18]); ctx.lineWidth = 10; ctx.strokeStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.restore();
    const n = Math.round(L(1, 22, O(st(t), w(11, 'line') - 0.2, w(11, 'twenty') + 0.1))); tag(ctx, n + (n === 22 ? 'ND' : '') + ' / 32', 540, 330, '#ffffff', pop(st(t), w(11, 'line') - 0.25, 0.25)); };
  // 18: no medal: a gold medal dangles in front of him, then drops into the sea with a splash
  add('nomedal', w(12, 'no') - 0.1);
  SH.nomedal = (t, k) => { hideAll(); SEA.storm = 0.9; fitShadow([0, 4, 0], 20); SEA.update(t); finnAt(FINN, 0, 0, -0.3, t, { heel: 0.1 }); seat(LEM, FINN.g, 0, 1.8, -3.8, 0, SIT(t, { face: st(t) > w(12, 'medal') ? 'worry' : 'calm', hx: -0.15 }));
    const c = wpos(LEM.head), u = C01((st(t) - w(12, 'medal') - 0.05) / 0.6); show(MEDAL); MEDAL.scale.setScalar(0.55); MEDAL.position.set(c.x + 3.6, c.y - 0.4 - 9 * u * u, c.z + 2.6); MEDAL.rotation.set(0, 0.6 + st(t) * 2, u * 2);
    show(SPL.g); SPL.g.position.set(c.x + 3.6, SEA.surf(c.x + 3.6, c.z + 2.6, t), c.z + 2.6); SPL.set((st(t) - w(12, 'medal') - 0.55) / 0.8);
    look([c.x + 8, c.y + 2, c.z + 14 - k * 0.8], [c.x + 1.5, c.y, c.z], 36, 0.02); };
  EXT.nomedal = (ctx, t) => { tag(ctx, 'NO MEDAL', 540, 330, '#ffffff', pop(st(t), w(12, 'no') - 0.1, 0.25)); tag(ctx, '11TH OVERALL', 540, 470, '#f2cd37', pop(st(t), w(12, 'eleventh') - 0.1, 0.25), 0.04); };
  // 19: the judges' table on the desk; the results board flips RACE 5 from 22 to 2
  add('judges', w(13, 'but') - 0.1);
  const boardDraw = (n) => (c, w2, h2) => { c.fillStyle = '#f7f3e8'; c.fillRect(0, 0, w2, h2); c.fillStyle = '#1b2a34'; c.fillRect(0, 0, w2, 130); c.fillStyle = '#ffffff'; c.font = '700 84px "Fredoka"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('FINN · RACE 5', w2 / 2, 68);
    c.fillStyle = '#1b2a34'; c.font = '700 80px "Fredoka"'; c.textAlign = 'left'; c.fillText('LEMIEUX', 50, 290); c.fillStyle = '#c91a09'; c.font = '700 60px "Fredoka"'; c.fillText('CANADA', 64, 390);
    c.textAlign = 'right'; c.fillStyle = n === 2 ? '#237841' : '#1b2a34'; c.font = '700 190px "Fredoka"'; c.fillText(n === 2 ? '2ND' : '22ND', w2 - 40, 330); };
  SH.judges = (t, k) => { hideAll(); SEA.g.visible = false; fitShadow([150, 4, -20], 30); const flip = st(t) >= w(13, 'second') - 0.06; show(BOARD.g, TABLE); BOARD.show(flip ? 'r2' : 'r22', boardDraw(flip ? 2 : 22));
    JUDGES.forEach((j, i) => { j.g.visible = true; unseat(j); j.g.position.set(150 - 5 + i * 5, 4.6, -17.5); j.g.rotation.set(0, 0, 0); j.set({ t, bs: i * 0.7, face: flip ? 'happy' : 'focus', hx: (i === 1 && st(t) > w(13, 'gave')) ? 0.25 * Math.abs(sin(st(t) * 7)) : 0, arms: [[0.8, 0.1], [i === 0 && flip ? 2.6 : 0.8, -0.1]] }); });
    const zz = 1 + 0.15 * O(t, w(13, 'second') - 0.06, w(13, 'second') + 0.1); SHAKE = flip ? 0.3 * Math.exp(-(t - w(13, 'second')) * 7) : 0; look([150 + 4 - k, 14, 42 - k * 1.5], [150, 9, -22], 40 / zz, -0.02); };
  EXT.judges = (ctx, t) => { tag(ctx, 'RACE OFFICIALS', 540, 330, '#ffffff', pop(st(t), w(13, 'officials') - 0.1, 0.25)); };
  // 20: the ceremony: the IOC president at a lectern, Lemieux in front of him, applause; the quote on a card
  add('ideal', w(14, 'and') - 0.08);
  SH.ideal = (t, k) => { hideAll(); SEA.g.visible = false; fitShadow([120, 4, -60], 30); show(LECT); LECT.position.set(120, 0, -62); unseat(HEAD); HEAD.g.visible = true; HEAD.g.position.set(120, 2.4 + 4.4, -65); HEAD.g.rotation.set(0, 0, 0);
    HEAD.set({ t, face: 'happy', arms: [[1.2, 0.2], [st(t) > w(14, 'said') ? 1.9 + 0.3 * sin(st(t) * 5) : 1.2, -0.3]], hx: 0.15 });
    unseat(LEM); LEM.g.visible = true; LEM.g.position.set(114, 2.4, -57); LEM.g.rotation.set(0, 0.35, 0); LEM.set({ t, face: 'proud', arms: [[0.15, 0.1], [0.15, -0.1]], hy: 0.55 });
    FANS.forEach((f, i) => { f.g.visible = false; return; unseat(f); f.g.position.set(100 + i * 5, 2.4, -44 + (i % 2) * 3); f.g.rotation.set(0, PI + (i - 2.5) * 0.08, 0); const cl = sin(st(t) * 14 + i) > 0 ? 1.55 : 1.25; f.set({ t, bs: i, face: 'happy', arms: [[cl, -0.35], [cl, 0.35]] }); });
    look([112 + k * 0.5, 8.5, -33 + k * 0.4], [117, 7.2, -60], 34, 0.03); };
  EXT.ideal = (ctx, t) => { quote(ctx, t); };
  // 21: the end: back on the water, the hook's framing; two answer buttons
  add('end', w(15, 'so') - 0.1);
  SH.end = (t, k) => { SH.hook(t, k + 0.95); };
  EXT.end = (ctx, t) => { const a = pop(st(t), w(15, 'so') - 0.05, 0.25), b = pop(st(t), w(15, 'so') + 0.15, 0.25); button(ctx, 'TURN BACK', 300, 340, '#f2cd37', a); button(ctx, 'KEEP RACING', 780, 340, '#ffffff', b); };
  add('loop', DURATION - 0.5);
  SH.loop = (t, k) => SH.hook(t - CUT.loop, 0);

  // ---------------- 2D overlays ----------------
  const font = (s) => `700 ${s}px "Fredoka"`;
  function big(ctx, s, x, y, size, col, sc = 1, rot = -0.03) { if (sc <= 0) return; ctx.save(); ctx.font = font(size); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); const mw = ctx.measureText(s).width; if (mw > 940) ctx.scale(940 / mw, 940 / mw); ctx.lineWidth = size * 0.22; ctx.strokeStyle = '#1b2a34'; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); }
  function tag(ctx, s, x, y, col, sc, rot = -0.04, ink = '#1b2a34') { if (sc <= 0) return; ctx.save(); ctx.font = font(86); const tw = Math.min(980, ctx.measureText(s).width + 70); x = C01(x, 60 + tw / 2, W - 60 - tw / 2); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.fillStyle = col; ctx.strokeStyle = '#1b2a34'; ctx.lineWidth = 9; ctx.beginPath(); ctx.roundRect(-tw / 2, -62, tw, 124, 22); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < Math.floor(tw / 70); i++) { ctx.beginPath(); ctx.roundRect(-tw / 2 + 22 + i * 70, -78, 34, 16, 4); ctx.fill(); } ctx.fillStyle = ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const mw = ctx.measureText(s).width; if (mw > tw - 50) ctx.scale((tw - 50) / mw, 1); ctx.fillText(s, 0, 5); ctx.restore(); }
  function button(ctx, s, x, y, col, sc) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.font = font(64); const tw = 420; ctx.fillStyle = col; ctx.strokeStyle = '#1b2a34'; ctx.lineWidth = 9; ctx.beginPath(); ctx.roundRect(-tw / 2, -70, tw, 140, 30); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#1b2a34'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const mw = ctx.measureText(s).width; if (mw > tw - 50) ctx.scale((tw - 50) / mw, 1); ctx.fillText(s, 0, 4); ctx.restore(); }
  function ring(ctx, x, y, r, k) { if (k <= 0) return; ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = '#f2cd37'; ctx.setLineDash([30, 18]); ctx.beginPath(); ctx.arc(x, y, r * k, 0, PI * 2); ctx.stroke(); ctx.restore(); }
  function arrowDash(ctx, x0, y0, x1, y1, k, col = '#f2cd37') { if (k <= 0) return; const x = L(x0, x1, k), y = L(y0, y1, k); ctx.save(); ctx.lineCap = 'round'; for (const [lw, c] of [[26, '#1b2a34'], [12, col]]) { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.setLineDash([34, 26]); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke(); } ctx.setLineDash([]); const a = Math.atan2(y - y0, x - x0); ctx.fillStyle = col; ctx.strokeStyle = '#1b2a34'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x + cos(a) * 30, y + sin(a) * 30); ctx.lineTo(x - cos(a - 0.6) * 50, y - sin(a - 0.6) * 50); ctx.lineTo(x - cos(a + 0.6) * 50, y - sin(a + 0.6) * 50); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
  function quote(ctx, t) { const k = pop(st(t), CUT.ideal + 0.35, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 365); ctx.rotate(-0.02); ctx.scale(k * 0.78, k * 0.78); ctx.fillStyle = '#f7f3e8'; ctx.strokeStyle = '#1b2a34'; ctx.lineWidth = 9; ctx.beginPath(); ctx.roundRect(-450, -250, 900, 500, 30); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c91a09'; ctx.font = font(150); ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText('“', -420, -250); ctx.fillStyle = '#1b2a34'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const lines = ['ALL THAT IS RIGHT', 'WITH THE', 'OLYMPIC IDEAL']; const n = Math.min(3, 1 + Math.floor((st(t) - w(14, 'all') + 0.1) / 0.5)); ctx.font = font(86); lines.forEach((s, i) => { ctx.globalAlpha = st(t) >= w(14, 'all') - 0.1 && i < n ? 1 : 0.18; ctx.fillText(s, 0, -110 + i * 105); }); ctx.globalAlpha = 1;
    ctx.fillStyle = '#0055bf'; ctx.font = font(46); ctx.fillText('IOC PRESIDENT, 1988', 0, 195); ctx.restore(); }
  function hookText(ctx, t) { if (t >= 1.6) return; ctx.save(); const z = 1 + 0.02 * sin(t * 6); ctx.translate(540, 310); ctx.rotate(-0.035); ctx.scale(z, z); big(ctx, '2ND PLACE', 0, -80, 140, '#f2cd37', 1, 0); big(ctx, 'OR THEM?', 0, 70, 150, '#ffffff', 1, 0); ctx.restore(); }
  // captions on a dark toy pill with a little red brick icon; groups hand-set per phrase (word counts)
  const GROUPS = [[3, 2, 3, 2], [2, 3, 4], [2, 3, 4, 4], [3, 3], [2, 4], [4], [4, 2, 5, 4], [4], [2, 2, 4, 5], [5, 5], [3, 3], [4, 2, 4], [2, 5], [2, 3, 3, 3], [3, 3, 3, 2, 3, 3], [3, 5]];
  const CAPS = (() => { const out = []; P.forEach((p, pi) => { const tx = p.t.split(/\s+/); let j = 0; (GROUPS[pi] || [tx.length]).forEach((n) => { const g = []; for (let q = 0; q < n && j < tx.length; q++, j++) g.push([tx[j].replace(/[.,:!?]/g, ''), p.w[j][1]]); if (g.length) out.push({ s: g[0][1], e: j < p.w.length ? p.w[j][1] : p.e + 0.2, grp: g }); }); if (j < tx.length) throw new Error('groups short in ' + pi); }); return out; })();
  function captions(ctx, t) { if (t < 1.6) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c) return; const nx = ORDER.find(([n, a]) => a > c.s + 0.05 && a <= t); if (nx && c.e - nx[1] < 0.16) return;
    const size = 92; ctx.save(); ctx.font = font(size); ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; const words = c.grp.map((g) => g[0].toUpperCase()), gap = 24, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 230) / total), k = 0.88 + 0.12 * pop(st(t), c.s - 0.05, 0.17);
    ctx.translate(540, 1500); ctx.scale(sc * k, sc * k); const pw = total + 170, ph = 150; ctx.fillStyle = 'rgba(27,42,52,0.86)'; ctx.beginPath(); ctx.roundRect(-pw / 2, -ph / 2, pw, ph, 75); ctx.fill();
    ctx.fillStyle = '#c91a09'; ctx.beginPath(); ctx.roundRect(-pw / 2 + 34, -26, 64, 46, 8); ctx.fill(); ctx.fillStyle = '#e0412c'; [-pw / 2 + 50, -pw / 2 + 82].forEach((x) => { ctx.beginPath(); ctx.roundRect(x - 9, -38, 18, 12, 3); ctx.fill(); });
    let x = -total / 2 + 50; words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.fillStyle = cur ? '#f2cd37' : '#ffffff'; ctx.globalAlpha = on ? 1 : 0.55; ctx.fillText(s, x, 4); ctx.globalAlpha = 1; x += ws[i] + gap; }); ctx.restore(); }
  let ORDER = [], VG = null;
  function explainer(ctx, Wd, Hd, t) { NOW = t; if (!ORDER.length) ORDER = Object.entries(CUT).sort((a, b) => a[1] - b[1]);
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1]) i++; const n = ORDER[i][0]; SHAKE = 0; [LEM, CHAN, SIEW].forEach(unseat); SH[n](t, t - ORDER[i][1]); R.render(S, cam); ctx.drawImage(R.domElement, 0, 0, Wd, Hd);
    if (!VG) { VG = H.layer(W, HH); H.vignette(VG.getContext('2d'), W, HH, 0.24, '30,22,14'); } ctx.drawImage(VG, 0, 0);
    if (EXT[n] && n !== 'loop') EXT[n](ctx, t, t - ORDER[i][1]); hookText(ctx, t); if (n !== 'loop') captions(ctx, t); }
  window.scoreSound = function (k) {
    const ORD = Object.entries(CUT).sort((a, b) => a[1] - b[1]);
    ORD.slice(1).forEach(([n, c]) => k.play('swish', c - 0.04, { dur: 0.1, gain: 0.12, minor: true }));
    const pp = (tt, g = 0.3) => k.play('pop', tt, { f: 260, gain: g, minor: true });
    [w(0, 'second') - 0.1, CUT.seoul + 0.1, w(2, 'thirty') - 0.1, w(2, 'marker') - 0.1, w(3, 'lawrence') - 0.1, w(3, 'finn') - 0.1, w(4, 'one') - 0.1, w(6, 'singapore') - 0.1, w(6, 'flipped') - 0.1, w(6, 'two') - 0.1, w(7, 'leaves') - 0.1, w(8, 'both') - 0.1, w(8, 'one') - 0.1, w(9, 'rescue') - 0.1, w(12, 'eleventh') - 0.1, w(13, 'officials') - 0.1].forEach((x) => pp(x));
    k.play('ding', w(13, 'second') - 0.04, { f: 'E6', gain: 0.32 }); k.play('success', w(14, 'all') - 0.1, { f: 'G5', gain: 0.25 });
    k.play('pop', w(15, 'so') - 0.05, { f: 300, gain: 0.35 }); k.play('pop', w(15, 'so') + 0.15, { f: 360, gain: 0.35 });
    for (let i = 0; i < 10; i++) k.play('tick', w(11, 'line') - 0.2 + i * 0.12, { gain: 0.18, minor: true });
  };
  window.__OLY__ = { SH, CUT, EXT };
  window.__DBG__ = () => ({ cam: cam.position.toArray().map((v) => +v.toFixed(2)), chan: wpos(CHAN.head).toArray().map((v) => +v.toFixed(2)), vis: CHAN.g.visible, par: CHAN.g.parent === S, surf: +SEA.surf(-4, -12, NOW).toFixed(2) });
  const ORD = Object.entries(CUT).sort((a, b) => a[1] - b[1]);
  window.BEATS = ORD.map(([id, s], i) => ({ id, s, e: i + 1 < ORD.length ? ORD[i + 1][1] : DURATION }));
  window.DURATION = DURATION; window.explainer = explainer; window.VIDEO_W = W; window.VIDEO_H = HH; window.CUTS_ = CUT;
})();
