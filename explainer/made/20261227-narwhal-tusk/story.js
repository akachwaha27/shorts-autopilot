// ===== Isometric Infographic (Lemo-Opuscar style; Arctic palette: pale ice-grey ground, sea teal-blue, ice white, mottled slate narwhal,
// ivory tusk as the one reserved hue, nerve mustard, coral accent; flat three-tone blocks, no neon), vertical 1080x1920:
// "Why does a narwhal have a tooth through its lip?" The tusk is a tooth (usually the left canine) that erupts through the upper lip, up to ~3 m (NHM);
// ~10 million fluid-filled tubules run its length, its nerve core open to the sea (Smithsonian Ocean); salinity changes changed heart rate in tests
// (Nweeia et al., Anatomical Record 2014, Harvard Gazette); DFO/WWF drone footage, Tremblay Sound, Nunavut, released May 2017: narwhals tap and stun
// Arctic cod; tusks traded to Europe as unicorn horn (NHM); the Danish coronation throne (1660s, Frederik III) is made of narwhal tusk (kongehuset.dk).
// Drawn with the Lemo-Opuscar iso-infographic engine (window.LEMO, bundled by scripts/lemo_engine.sh). Original narwhal, boards, story, layout, timing.
// Unattended run: no storyboard step.
(function () {
  const W = 1080, HH = 1920;
  const L = window.LEMO;
  const { Iso, tri, inset, cutLine, hatch, ring, clamp, lerp, eo, eio, back, mix, hex, C30, TAU } = L;
  try { ['600 100px "Jost"', '500 48px "Jost"'].forEach((f) => document.fonts.load(f, 'AaZz09?/%,.')); } catch (e) { /* render anyway */ }

  const P = [{"s": 0.25, "e": 4.04, "text": "You've been calling it a horn. It's a tooth, growing right through its lip.", "words": [["youve", 0.25], ["been", 0.58], ["calling", 0.85], ["it", 1.31], ["a", 1.45], ["horn", 1.51], ["its", 1.78], ["a", 1.98], ["tooth", 2.05], ["growing", 2.38], ["right", 2.84], ["through", 3.18], ["its", 3.64], ["lip", 3.84]]}, {"s": 4.54, "e": 6.21, "text": "That's a narwhal. And that spike?", "words": [["thats", 4.54], ["a", 4.88], ["narwhal", 4.94], ["and", 5.41], ["that", 5.61], ["spike", 5.87]]}, {"s": 6.75, "e": 9.79, "text": "Its left canine, spiraling up to three meters long.", "words": [["its", 6.75], ["left", 6.97], ["canine", 7.27], ["spiraling", 7.71], ["up", 8.38], ["to", 8.53], ["three", 8.68], ["meters", 9.05], ["long", 9.49]]}, {"s": 10.6, "e": 12.13, "text": "Taller than the ceiling in your room.", "words": [["taller", 10.6], ["than", 10.9], ["the", 11.11], ["ceiling", 11.26], ["in", 11.62], ["your", 11.72], ["room", 11.92]]}, {"s": 12.29, "e": 13.87, "text": "So why grow a tooth like that?", "words": [["so", 12.29], ["why", 12.43], ["grow", 12.64], ["a", 12.91], ["tooth", 12.98], ["like", 13.32], ["that", 13.6]]}, {"s": 14.53, "e": 16.34, "text": "Your teeth are sealed in hard enamel.", "words": [["your", 14.53], ["teeth", 14.77], ["are", 15.08], ["sealed", 15.26], ["in", 15.62], ["hard", 15.74], ["enamel", 15.98]]}, {"s": 17.13, "e": 19.71, "text": "A narwhal's tusk is the opposite. It's open.", "words": [["a", 17.13], ["narwhals", 17.2], ["tusk", 17.83], ["is", 18.15], ["the", 18.3], ["opposite", 18.54], ["its", 19.16], ["open", 19.4]]}, {"s": 19.9, "e": 24.5, "text": "Scientists think seawater seeps into ten million tiny tunnels, down to the nerves.", "words": [["scientists", 19.9], ["think", 20.57], ["seawater", 20.91], ["seeps", 21.45], ["into", 21.79], ["ten", 22.06], ["million", 22.27], ["tiny", 22.74], ["tunnels", 23.01], ["down", 23.48], ["to", 23.75], ["the", 23.89], ["nerves", 24.09]]}, {"s": 24.68, "e": 26.47, "text": "So the tooth can feel the ocean.", "words": [["so", 24.68], ["the", 24.82], ["tooth", 25.04], ["can", 25.4], ["feel", 25.61], ["the", 25.9], ["ocean", 26.11]]}, {"s": 27.12, "e": 31.1, "text": "In one test, the water got saltier, and the whale's heart rate changed.", "words": [["in", 27.12], ["one", 27.26], ["test", 27.48], ["the", 27.77], ["water", 27.99], ["got", 28.35], ["saltier", 28.57], ["and", 29.07], ["the", 29.29], ["whales", 29.51], ["heart", 29.94], ["rate", 30.31], ["changed", 30.59]]}, {"s": 31.22, "e": 34.76, "text": "And in 2017, drones over Canada caught them using it.", "words": [["and", 31.22], ["in", 31.48], ["2017", 31.64], ["drones", 31.98], ["over", 32.49], ["canada", 32.82], ["caught", 33.33], ["them", 33.83], ["using", 34.17], ["it", 34.59]]}, {"s": 34.96, "e": 38.57, "text": "Tap, tap. A quick smack, and an Arctic cod is stunned. Dinner.", "words": [["tap", 34.96], ["tap", 35.19], ["a", 35.43], ["quick", 35.51], ["smack", 35.9], ["and", 36.29], ["an", 36.53], ["arctic", 36.69], ["cod", 37.16], ["is", 37.39], ["stunned", 37.55], ["dinner", 38.1]]}, {"s": 39.39, "e": 41.5, "text": "Centuries ago, Europe had no idea.", "words": [["centuries", 39.39], ["ago", 40.09], ["europe", 40.32], ["had", 40.79], ["no", 41.03], ["idea", 41.18]]}, {"s": 41.78, "e": 44.21, "text": "Traders sold the tusks as unicorn horns.", "words": [["traders", 41.78], ["sold", 42.3], ["the", 42.59], ["tusks", 42.81], ["as", 43.18], ["unicorn", 43.33], ["horns", 43.84]]}, {"s": 44.34, "e": 47.07, "text": "Denmark's kings even sat on a throne made of them.", "words": [["denmarks", 44.34], ["kings", 44.9], ["even", 45.25], ["sat", 45.53], ["on", 45.74], ["a", 45.88], ["throne", 45.95], ["made", 46.37], ["of", 46.65], ["them", 46.79]]}, {"s": 47.2, "e": 49.82, "text": "So be honest. Did you think it was a horn too?", "words": [["so", 47.2], ["be", 47.35], ["honest", 47.51], ["did", 47.97], ["you", 48.2], ["think", 48.43], ["it", 48.82], ["was", 48.97], ["a", 49.2], ["horn", 49.28], ["too", 49.59]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  window.BEATS = BEATS; window.DURATION = DURATION;

  const ph = (t, a, b) => clamp((t - a) / (b - a));
  const EO = (t, a, b) => eo(ph(t, a, b));
  const EI = (t, a, b) => eio(ph(t, a, b));
  const pop = (t, a, d = 0.3) => (t <= a ? 0 : back(ph(t, a, a + d), 1.8));
  const rng = (s) => window.H.rng(s);

  // ---------- palette: one hue per meaning ----------
  const C = {
    ground: '#E7ECEC', dot: 'rgba(38,48,58,0.10)', ink: '#26303A', paper: '#F7F5EE',
    sea: '#3F7E9C', seaL: '#6FA6BF', seaD: '#2B5D78', deep: '#21465C',
    ice: '#EEF4F6', iceS: '#C9DCE4', iceD: '#9FBCC9',
    skin: '#7C8A93', skinL: '#A8B4BA', skinD: '#55636C', spot: '#3E4950', belly: '#CDD6D9',
    tusk: '#EFE4C6', tuskL: '#FAF4E2', tuskD: '#CDBB8F', groove: '#B9A67A',
    nerve: '#E9BE5C', nerveD: '#C99A2E', coral: '#D9654B', coralD: '#B04B36', pulp: '#E3A79B',
    sand: '#CDB892', rock: '#8E8A80', wood: '#8A5B3A', gold: '#D3A93F', velvet: '#8E2F3A', cream: '#F2E6D0',
  };
  const T3 = {
    sea: [C.seaL, C.sea, C.seaD], deep: ['#3F6E86', '#2E566C', C.deep], ice: [C.ice, C.iceS, C.iceD], sand: tri(C.sand), rock: tri(C.rock),
    skin: [C.skinL, C.skin, C.skinD], tusk: [C.tuskL, C.tusk, C.tuskD], cream: tri('#EFE6D3'), wall: tri('#D9DEE0', 0.25, 0.18), floor: tri('#C9A27A'),
    wood: tri(C.wood), gold: tri(C.gold), velvet: tri(C.velvet), mon: tri('#3A4A56'), coral: tri(C.coral), plinth: tri('#B7C3C7', 0.25, 0.2),
    awn: tri('#C3523F'), awn2: tri('#E3C28A'), stone: tri('#BDB5A6'),
  };

  // ---------- ground with a faint isometric dot lattice (cached) ----------
  let GROUND = null;
  function ground(g, col = C.ground) {
    if (!GROUND) { GROUND = document.createElement('canvas'); GROUND.width = W; GROUND.height = HH; const q = GROUND.getContext('2d');
      q.fillStyle = '#000'; for (let y = 0; y < HH + 60; y += 34) for (let x = (y / 34) % 2 ? 29 : 0; x < W + 60; x += 58.9) { q.beginPath(); q.arc(x, y, 2.2, 0, TAU); q.fill(); } }
    g.fillStyle = col; g.fillRect(-200, -200, W + 400, HH + 400); g.save(); g.globalAlpha = 0.09; g.drawImage(GROUND, 0, 0); g.restore();
  }

  // ---------- frames: a 2D profile (u forward, v up) placed in 3D, extruded along N ----------
  function frame(O, h, pitch, s) {
    const ch = Math.cos(h), sh = Math.sin(h), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const A = [cp * ch, cp * sh, sp], V = [-sp * ch, -sp * sh, cp], N = [-sh, ch, 0];
    return { O, A, V, N, s, p: (u, v, off = 0) => [O[0] + s * (u * A[0] + v * V[0]) + off * N[0], O[1] + s * (u * A[1] + v * V[1]) + off * N[1], O[2] + s * (u * A[2] + v * V[2]) + off * N[2]] };
  }
  // extrude a closed profile between offsets d0..d1; sides depth-sorted, the near face (d1) flat in `face`
  function extrude(iso, F, pts, d0, d1, t3, face, o = {}) {
    const n = pts.length, back_ = pts.map((q) => F.p(q[0], q[1], d0)), front = pts.map((q) => F.p(q[0], q[1], d1));
    let cu = 0, cv = 0; pts.forEach((q) => { cu += q[0] / n; cv += q[1] / n; });
    const sides = [];
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, f = [back_[i], back_[j], front[j], front[i]];
      const mu = (pts[i][0] + pts[j][0]) / 2 - cu, mv = (pts[i][1] + pts[j][1]) / 2 - cv;
      const out = [mu * F.A[0] + mv * F.V[0], mu * F.A[1] + mv * F.V[1], mu * F.A[2] + mv * F.V[2]];
      const m = [(f[0][0] + f[2][0]) / 2, (f[0][1] + f[2][1]) / 2, (f[0][2] + f[2][2]) / 2];
      sides.push([m[0] + m[1] + m[2], f, out]); }
    sides.sort((a, b) => a[0] - b[0]);
    for (const [, f, out] of sides) iso.face3(f, t3, { out, color: o.ghost });
    iso.face3(front, t3, { both: true, color: o.ghost || face });
  }
  const sp = (iso, F, u, v, off) => iso.P(...F.p(u, v, off));
  function poly2(iso, F, pts, off, col) { iso.poly(pts.map((q) => sp(iso, F, q[0], q[1], off)), col); }

  // ---------- the narwhal (original drawing; profile units ~0.85 m) ----------
  const NB = [[2.0, 0.02], [1.96, 0.26], [1.82, 0.46], [1.52, 0.62], [1.0, 0.7], [0.3, 0.72], [-0.5, 0.64], [-1.3, 0.47], [-2.0, 0.26], [-2.55, 0.13],
    [-2.85, 0.36], [-3.3, 0.66], [-3.5, 0.56], [-3.15, 0.0], [-3.5, -0.56], [-3.3, -0.66], [-2.85, -0.36], [-2.55, -0.13], [-2.0, -0.27], [-1.3, -0.5],
    [-0.5, -0.68], [0.3, -0.74], [1.0, -0.68], [1.5, -0.56], [1.8, -0.4], [1.96, -0.2]];
  const NBELLY = [[1.9, -0.25], [1.5, -0.5], [1.0, -0.62], [0.3, -0.68], [-0.5, -0.62], [-1.3, -0.45], [-2.0, -0.24], [-1.3, -0.3], [-0.5, -0.36], [0.4, -0.36], [1.2, -0.3]];
  const NFLIP = [[0.95, -0.38], [0.55, -0.62], [0.2, -0.98], [0.42, -1.0], [0.85, -0.7], [1.15, -0.45]];
  const SPOTS = (() => { const R = rng(11), out = []; for (let i = 0; i < 46; i++) { const u = -2.4 + R() * 4.0, v = -0.1 + R() * 0.78; const ok = Math.abs(v) < 0.62 - Math.max(0, (Math.abs(u + 0.2) - 1.6)) * 0.35; if (ok) out.push([u, v, 0.05 + R() * 0.07, R() * 3]); } return out; })();
  const DEP = 0.42;
  // o: {O, h, pitch, s, tusk 0..1 grow, swing rad, blink, gulp 0..1, water (z of surface) or null, keepTusk, spin (groove phase), mouth}
  function narwhal(iso, o) {
    const F = frame(o.O, o.h || 0, o.pitch || 0, o.s || 1), d = DEP * (o.s || 1);
    const depth = o.O[0] + o.O[1] + o.O[2] + (o.bias || 0);
    iso.add(depth, () => {
      const g = iso.g, k = iso.cam.k;
      const body = (ghost) => {
        extrude(iso, F, NB, -d, d, T3.skin, C.skin, { ghost });
        if (ghost) return;
        poly2(iso, F, NBELLY, d + 0.01, C.belly);
        SPOTS.forEach(([u, v, r, a]) => { const q = []; for (let i = 0; i < 9; i++) { const an = i / 9 * TAU; q.push([u + Math.cos(an) * r * 1.3, v + Math.sin(an) * r * 0.8 + 0.02 * Math.sin(a)]); } poly2(iso, F, q, d + 0.012, C.spot); });
        poly2(iso, F, NFLIP, d + 0.02, C.skinD);
        // eye (blinks) and mouth line
        const [ex, ey] = sp(iso, F, 1.42, 0.08, d + 0.02), bl = o.blink ? 1 - o.blink : 1, er = 0.07 * F.s * k;
        g.save(); g.fillStyle = iso.col('#1B2228'); g.beginPath(); g.ellipse(ex, ey, er, Math.max(0.8, er * bl), 0, 0, TAU); g.fill();
        if (bl > 0.5) { g.fillStyle = iso.col('#F4F7F8'); g.beginPath(); g.arc(ex - er * 0.3, ey - er * 0.35, er * 0.3, 0, TAU); g.fill(); } g.restore();
        const m1 = sp(iso, F, 1.97, -0.12, d + 0.02), m2 = sp(iso, F, 1.62, -0.2 - (o.mouth || 0) * 0.12, d + 0.02), m3 = sp(iso, F, 1.38, -0.12, d + 0.02);
        g.save(); g.strokeStyle = iso.col(C.spot); g.lineWidth = Math.max(2, 0.03 * F.s * k); g.lineCap = 'round'; g.beginPath(); g.moveTo(...m1); g.quadraticCurveTo(...m2, ...m3); g.stroke(); g.restore();
      };
      // the tusk: grows straight through the upper lip, left side
      const tusk = () => {
        const len = 3.5 * (o.tusk ?? 1); if (len < 0.02) return;
        const sw = o.swing || 0, base = F.p(1.86, 0.1, d * 0.55);
        const dir = [Math.cos(sw) * F.A[0] + Math.sin(sw) * F.V[0], Math.cos(sw) * F.A[1] + Math.sin(sw) * F.V[1], Math.cos(sw) * F.A[2] + Math.sin(sw) * F.V[2]];
        const tip = [base[0] + dir[0] * len * F.s, base[1] + dir[1] * len * F.s, base[2] + dir[2] * len * F.s];
        tuskSS(iso, iso.P(...base), iso.P(...tip), 0.12 * F.s * k, o.spin || 0, o.keepTusk !== false, o.nerve);
      };
      const K0 = iso.keep;
      if (o.water != null) {
        // underwater part: a dim silhouette; above-water part: full colour
        const q = [o.O[0], o.O[1], o.water], dx = [Math.cos(o.h || 0), Math.sin(o.h || 0), 0];
        const a = iso.P(q[0] - dx[0] * 30 + F.N[0] * d, q[1] - dx[1] * 30 + F.N[1] * d, q[2]), b = iso.P(q[0] + dx[0] * 30 + F.N[0] * d, q[1] + dx[1] * 30 + F.N[1] * d, q[2]);
        const wob = Math.sin((o.t || 0) * 3) * 3;
        g.save(); g.beginPath(); g.moveTo(a[0], a[1] + wob); g.lineTo(b[0], b[1] + wob); g.lineTo(b[0], b[1] + 4000); g.lineTo(a[0], a[1] + 4000); g.closePath(); g.clip();
        body('rgba(33,70,92,0.38)'); g.restore();
        g.save(); g.beginPath(); g.moveTo(a[0], a[1] + wob); g.lineTo(b[0], b[1] + wob); g.lineTo(b[0], b[1] - 4000); g.lineTo(a[0], a[1] - 4000); g.closePath(); g.clip();
        body(null); g.restore();
        if (o.keepTusk !== false) iso.keep = true; tusk(); iso.keep = K0;
      } else { body(null); if (o.keepTusk !== false) iso.keep = true; tusk(); iso.keep = K0; }
    }, o.layer ?? 1);
    return F;
  }
  // a tusk in screen space: tapered, two tones, left-handed spiral grooves
  function tuskSS(iso, b, e, wb, spin = 0, keep = true, nerve = 0) {
    const g = iso.g, dx = e[0] - b[0], dy = e[1] - b[1], Ln = Math.hypot(dx, dy) || 1, ux = dx / Ln, uy = dy / Ln, nx = -uy, ny = ux, wt = wb * 0.18;
    const at = (f, side) => { const ww = lerp(wb, wt, f); return [b[0] + dx * f + nx * ww * side, b[1] + dy * f + ny * ww * side]; };
    const K0 = iso.keep; if (keep) iso.keep = true;
    g.save();
    const L1 = [], R1 = []; for (let i = 0; i <= 12; i++) { L1.push(at(i / 12, -1)); R1.push(at(i / 12, 1)); }
    const Cn = []; for (let i = 0; i <= 12; i++) Cn.push(at(i / 12, 0));
    g.beginPath(); [...L1, ...Cn.slice().reverse()].forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); g.fillStyle = iso.col(C.tuskL); g.fill();
    g.beginPath(); [...Cn, ...R1.slice().reverse()].forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); g.fillStyle = iso.col(C.tusk); g.fill();
    // a darker strip on the shade side
    g.beginPath(); const R2 = []; for (let i = 0; i <= 12; i++) R2.push(at(i / 12, 0.55)); [...R2, ...R1.slice().reverse()].forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); g.fillStyle = iso.col(C.tuskD); g.fill();
    // grooves
    g.beginPath(); g.rect(-5000, -5000, 10000, 10000); g.closePath();
    g.save(); g.beginPath(); [...L1, ...R1.slice().reverse()].forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); g.clip();
    g.strokeStyle = iso.col(C.groove); g.lineWidth = Math.max(1.5, wb * 0.13); g.lineCap = 'round';
    const nG = Math.max(6, Math.round(Ln / (wb * 1.1)));
    for (let i = -1; i <= nG + 1; i++) { const f = (i + (spin % 1)) / nG; if (f < -0.05 || f > 1.05) continue; const p1 = at(clamp(f), -1.2), p2 = at(clamp(f + 0.9 / nG), 1.2); g.beginPath(); g.moveTo(...p1); g.lineTo(...p2); g.stroke(); }
    if (nerve > 0) { // a nerve pulse running down the tusk to the head
      const f = 1 - nerve, p = at(f, 0); g.fillStyle = iso.col(C.nerve); g.beginPath(); g.arc(p[0], p[1], wb * 0.75, 0, TAU); g.fill();
      g.strokeStyle = iso.col(C.nerve); g.lineWidth = wb * 0.3; g.beginPath(); g.moveTo(...at(1, 0)); g.lineTo(...p); g.stroke(); }
    g.restore(); g.restore(); iso.keep = K0;
  }

  // ---------- small kit ----------
  const F600 = (s) => `600 ${s}px "Jost"`;
  function label(g, s, x, y, a, o = {}) { // map-label card: ink border, tiny iso cube chip, Jost caps
    if (a <= 0.01) return; const size = o.size || 64; g.save(); g.font = F600(size); g.letterSpacing = Math.round(size * 0.1) + 'px';
    let tw = g.measureText(s).width; const chip = o.chip !== false ? size * 0.9 : 0, padX = size * 0.45, wd = tw + chip + padX * 2, h = size * 1.55;
    x = clamp(x, wd / 2 + 40, W - wd / 2 - 40); const k = back(clamp(a), 1.6);
    g.translate(x, y); g.rotate(o.rot || 0); g.scale(k, k);
    g.fillStyle = 'rgba(38,48,58,0.18)'; g.beginPath(); g.roundRect(-wd / 2 + 8, -h / 2 + 10, wd, h, 14); g.fill();
    g.fillStyle = o.bg || C.paper; g.beginPath(); g.roundRect(-wd / 2, -h / 2, wd, h, 14); g.fill(); g.lineWidth = 4; g.strokeStyle = C.ink; g.stroke();
    if (chip) { const cx = -wd / 2 + padX + chip * 0.42, cy = 0, s3 = chip * 0.3, t3 = o.chipT || T3.tusk;
      const top = [[cx, cy - s3], [cx + s3 * C30, cy - s3 * 0.5], [cx, cy], [cx - s3 * C30, cy - s3 * 0.5]], lf = [[cx - s3 * C30, cy - s3 * 0.5], [cx, cy], [cx, cy + s3], [cx - s3 * C30, cy + s3 * 0.5]], rt = [[cx, cy], [cx + s3 * C30, cy - s3 * 0.5], [cx + s3 * C30, cy + s3 * 0.5], [cx, cy + s3]];
      [[top, t3[0]], [lf, t3[1]], [rt, t3[2]]].forEach(([q, c]) => { g.beginPath(); q.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); g.fillStyle = c; g.fill(); }); }
    g.fillStyle = o.col || C.ink; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(s, -wd / 2 + padX + chip, size * 0.06);
    if (o.strike > 0) { g.strokeStyle = C.coral; g.lineWidth = size * 0.14; g.lineCap = 'round'; const sx = -wd / 2 + padX * 0.6; g.beginPath(); g.moveTo(sx, size * 0.05); g.lineTo(sx + (wd - padX * 1.2) * clamp(o.strike), size * 0.05); g.stroke(); }
    g.restore();
  }
  function big(g, s, x, y, size, a, o = {}) { // huge halo headline (hook text, numbers)
    if (a <= 0.01) return; g.save(); g.font = F600(size); g.letterSpacing = Math.round(size * (o.track ?? 0.08)) + 'px'; g.textAlign = o.align || 'center'; g.textBaseline = 'middle';
    let sc = 1; const tw = g.measureText(s).width; if (tw > W - 90) sc = (W - 90) / tw;
    g.translate(x, y); const k = (o.noPop ? 1 : back(clamp(a), 1.6)) * sc; g.scale(k, k); g.rotate(o.rot || 0);
    g.lineJoin = 'round'; g.lineWidth = size * 0.2; g.strokeStyle = o.halo || C.ink; g.strokeText(s, 0, 0); g.fillStyle = o.col || C.paper; g.fillText(s, 0, 0); g.restore();
  }
  function leader(g, x0, y0, x1, y1, a) { if (a <= 0) return; g.save(); g.strokeStyle = C.ink; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(lerp(x0, x1, eo(a)), lerp(y0, y1, eo(a))); g.stroke();
    g.fillStyle = C.paper; g.beginPath(); g.arc(x0, y0, 11, 0, TAU); g.fill(); g.stroke(); g.fillStyle = C.ink; g.beginPath(); g.arc(x0, y0, 5, 0, TAU); g.fill(); g.restore(); }
  function stamp(g, s, x, y, a, o = {}) { if (a <= 0.01) return; const k = lerp(1.9, 1, eo(clamp(a * 1.6))), al = clamp(a * 3); g.save(); g.globalAlpha = al; g.translate(x, y); g.rotate(o.rot ?? -0.12); g.scale(k, k);
    g.font = F600(o.size || 96); g.letterSpacing = '8px'; g.textAlign = 'center'; g.textBaseline = 'middle'; const tw = g.measureText(s).width + 70, h = (o.size || 96) * 1.4;
    g.fillStyle = o.bg || C.coral; g.beginPath(); g.roundRect(-tw / 2, -h / 2, tw, h, 12); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 6; g.stroke(); g.fillStyle = C.paper; g.fillText(s, 0, 6); g.restore(); }
  function waterBoard(iso, t, x0, x1, y0, y1, o = {}) { // a floating block of sea: seabed strata, water, moving wave dashes
    iso.add(-5000, () => { iso.boxNow(x0, y0, -3.6, x1 - x0, y1 - y0, 0.7, T3.rock); iso.boxNow(x0, y0, -2.9, x1 - x0, y1 - y0, 0.4, T3.sand); iso.boxNow(x0, y0, -2.5, x1 - x0, y1 - y0, 2.5, o.t3 || T3.sea); }, 0);
    const R = rng(5);
    for (let i = 0; i < (o.waves ?? 26); i++) { const yy = y0 + 0.6 + R() * (y1 - y0 - 1.2), x = x0 + ((R() * (x1 - x0) + t * (0.5 + R() * 0.4)) % (x1 - x0)), l = 0.8 + R() * 1.4;
      if (x + l > x1) continue; iso.line3([[x, yy, 0.02], [x + l, yy, 0.02]], C.seaL, 5, { depth: -900, layer: 0 }); }
  }
  function floe(iso, x, y, r, seed, t = 0) { const R = rng(seed), n = 7, pts = []; for (let i = 0; i < n; i++) { const a = i / n * TAU + R() * 0.4; pts.push([x + Math.cos(a) * r * (0.75 + R() * 0.4), y + Math.sin(a) * r * (0.75 + R() * 0.4)]); }
    iso.prism(pts, -0.12 + Math.sin(t * 1.4 + seed) * 0.04, 0.35, T3.ice); }
  function ripple(iso, x, y, t, r0 = 1.4) { for (let j = 0; j < 2; j++) { const u = ((t * 0.6 + j * 0.5) % 1), r = r0 + u * 1.8, pts = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r, 0.03]); }
      iso.line3(pts, C.ice, 4, { depth: -800, layer: 0, a: 0.85 * (1 - u) }); } }
  const blinkAt = (t, seed = 0) => { const p = (t + seed) % 3.1; return p < 0.14 ? Math.sin(p / 0.14 * Math.PI) : 0; };
  function camOf(t, a, b, o) { const u = EI(t, a, b); let k = lerp(o.k0, o.k1 ?? o.k0 * 1.06, u);
    (o.punch || []).forEach((p) => { k *= 1 + (o.pk || 0.06) * EO(t, p - 0.04, p + 0.12) * (1 - 0.75 * ph(t, p + 0.3, p + 1.1)); });
    return { x: lerp(o.x, o.x1 ?? o.x, u) + Math.sin(t * 0.9) * 0.05, y: lerp(o.y, o.y1 ?? o.y, u) + Math.cos(t * 0.7) * 0.05, z: lerp(o.z, o.z1 ?? o.z, u), k }; }
  // wavy background panel for underwater boards
  function seaPanel(g, top = 330, bot = 1500) { g.save(); const gr = g.createLinearGradient(0, top, 0, bot); gr.addColorStop(0, '#CFE3EA'); gr.addColorStop(1, '#9CC4D3'); g.fillStyle = gr;
    g.beginPath(); g.moveTo(40, top + 30); for (let x = 40; x <= W - 40; x += 20) g.lineTo(x, top + Math.sin(x / 60) * 10); g.lineTo(W - 40, bot); g.lineTo(40, bot); g.closePath(); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 4; g.stroke(); g.restore(); }
  function bubbles(g, t, x, y, n = 6, seed = 1) { const R = rng(seed); g.save(); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 3; for (let i = 0; i < n; i++) { const off = R(), u = (t * 0.35 + off) % 1, r = 6 + R() * 10; g.beginPath(); g.arc(x + Math.sin(t * 2 + i) * 14 + (R() - 0.5) * 60, y - u * 380, r, 0, TAU); g.stroke(); } g.restore(); }

  // ---------- scenes ----------
  const S = {};
  const CUT = {
    horn: P[1].s - 0.15, canine: P[2].s - 0.12, ceil: P[3].s - 0.25, why: P[4].s - 0.1, enamel: P[5].s - 0.2, open: P[6].s - 0.2, tun: P[7].s - 0.1,
    feel: P[8].s - 0.15, test: P[9].s - 0.2, drone: P[10].s - 0.1, smack: P[11].s - 0.15, eu: P[12].s - 0.2, uni: P[13].s - 0.1, throne: P[14].s - 0.1, end: P[15].s - 0.1,
    loop: DURATION - 0.55,
  };

  // 0. HOOK: a narwhal tusking straight up out of an Arctic sea board. Finished at t=0.
  function seaShot(g, t, cam, o = {}) {
    ground(g); const iso = new Iso(g, W, HH); iso.cam = cam; iso.desat = o.desat || 0;
    waterBoard(iso, t, -9, 9, -9, 9);
    floe(iso, -4.2, 3.6, 1.5, 3, t); floe(iso, 3.8, -4.4, 1.9, 7, t); floe(iso, -5.5, -3.2, 1.1, 9, t); floe(iso, 5.2, 4.8, 1.2, 4, t);
    ripple(iso, 0.6, 0, t);
    const bob = Math.sin(t * 1.6) * 0.08;
    narwhal(iso, { O: [0, 0, -0.75 + bob], h: 0, pitch: 1.18 + Math.sin(t * 1.1) * 0.03 + (o.tilt || 0), s: 1, water: 0, t, blink: blinkAt(t), spin: t * 0.35, tusk: o.tusk ?? 1, nerve: o.nerve || 0, mouth: o.mouth || 0 });
    iso.flush(); return iso;
  }
  S.hook = (g, t, tl) => {
    const cam = camOf(t, 0, 4.2, { x: 0.6, y: 0, z: 1.75, k0: 205, k1: 218 });
    const iso = seaShot(g, t, cam);
    // ring on the lip from 'grows'
    const lip = iso.P(...frame([0, 0, -0.75 + Math.sin(t * 1.6) * 0.08], 0, 1.18 + Math.sin(t * 1.1) * 0.03, 1).p(1.86, 0.1, DEP * 0.55));
    if (!tl) { const a = ph(t, w(0, 'growing') - 0.1, w(0, 'growing') + 0.35); ring(g, lip[0], lip[1], 70, a, t, null, { lw: 5 }); label(g, 'THROUGH THE LIP', lip[0] - 60, lip[1] + 150, pop(t, w(0, 'through') - 0.15), { size: 56 }); }
    if (t < 1.7 || tl) big(g, 'NOT A UNICORN', 540, 300, 118, 1, { noPop: true, col: C.paper });
  };
  // 1. not a horn: everything greys except the tusk (focus + context)
  S.horn = (g, t) => {
    const cam = camOf(t, CUT.horn, CUT.canine, { x: 0.9, y: 0, z: 2.6, k0: 225, k1: 240 });
    seaShot(g, t, cam, { desat: 0.6 * EO(t, w(1, 'that') - 0.1, w(1, 'that') + 0.4) });
    label(g, 'HORN?', 300, 420, pop(t, w(1, 'thats') - 0.1), { size: 80, chipT: T3.stone, strike: EO(t, w(1, 'spike') - 0.05, w(1, 'spike') + 0.25) });
    stamp(g, 'TOOTH', 760, 600, ph(t, w(1, 'spike') + 0.15, w(1, 'spike') + 0.6), { size: 110, bg: C.nerveD });
  };
  // 2. left canine: frame-within-frame top view of the jaw, then the tusk on a plinth with a 1-2-3 metre ruler
  S.canine = (g, t) => {
    ground(g); const t0 = CUT.canine, iso = new Iso(g, W, HH);
    iso.cam = camOf(t, t0, CUT.ceil, { x: 0.3, y: 0.9, z: -0.6, k0: 92, k1: 98 });
    iso.box(-5.5, -1.6, -0.9, 11, 3.2, 0.9, T3.plinth, { cull: false, layer: 0, bias: -5000 });
    // the tusk lying on the plinth along x
    const grow = EO(t, w(2, 'spiraling') - 0.3, w(2, 'spiraling') + 0.5);
    iso.add(5, () => tuskSS(iso, iso.P(-5.0, 0, 0.35), iso.P(lerp(-4.2, 4.9, grow), 0, 0.35 + 0.02), 0.32 * iso.cam.k, t * 0.6), 1);
    // ruler: three 1 m blocks (Isotype)
    for (let i = 0; i < 3; i++) { const a = pop(t, w(2, 'three') - 0.15 + i * 0.2, 0.32); if (a <= 0) continue; const x0 = -5 + i * 3.3; iso.box(x0, 1.9, -0.9, 3.1 * clamp(a), 0.8, 0.5, i % 2 ? T3.coral : T3.gold, { cull: false }); }
    iso.flush();
    for (let i = 0; i < 3; i++) { const a = pop(t, w(2, 'three') - 0.15 + i * 0.2); if (a <= 0) continue; const p = iso.P(-5 + i * 3.3 + 1.55, 2.3, -0.4); big(g, (i + 1) + ' M', p[0], p[1] + 70, 64, a, { col: C.paper }); }
    big(g, '3 METRES', 540, 1340, 120, pop(t, w(2, 'meters') - 0.1), { col: C.tuskL });
    // jaw inset (top view, head up): the left tooth grows out through the lip
    const ia = ph(t, t0 - 0.05, t0 + 0.35);
    const anchor = iso.P(-5.0, 0, 0.35);
    inset(iso, anchor[0], anchor[1], 540 + Math.sin(t * 1.2) * 10, 560 + Math.sin(t * 1.6) * 12, 330, ia, (q, cx, cy, R) => {
      q.fillStyle = '#D5E6EC'; q.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      const s = R / 330, gr = EO(t, w(2, 'left') - 0.1, w(2, 'canine') + 0.3);
      q.save(); q.translate(cx, cy + 120 * s); q.rotate(Math.sin(t * 2.1) * 0.03); q.scale(s, s);
      // head from above: three tones
      q.fillStyle = C.skinD; q.beginPath(); q.ellipse(10, 30, 215, 300, 0, 0, TAU); q.fill();
      q.fillStyle = C.skin; q.beginPath(); q.ellipse(0, 20, 205, 295, 0, 0, TAU); q.fill();
      q.fillStyle = C.skinL; q.beginPath(); q.ellipse(-40, -40, 120, 200, 0, 0, TAU); q.fill();
      const R2 = rng(4); q.fillStyle = C.spot; for (let i = 0; i < 26; i++) { q.beginPath(); q.ellipse(-170 + R2() * 340, -150 + R2() * 380, 10 + R2() * 12, 7 + R2() * 8, R2(), 0, TAU); q.fill(); }
      // jaw outline (upper jaw bone, dashed section line)
      q.strokeStyle = C.ink; q.lineWidth = 4; q.setLineDash([14, 10]); q.beginPath(); q.ellipse(0, -120, 120, 130, 0, Math.PI, TAU); q.stroke(); q.setLineDash([]);
      // two teeth: right stays hidden in the jaw, left erupts
      const tooth = (x, len, col) => { q.fillStyle = C.tuskD; q.beginPath(); q.moveTo(x - 16, -110); q.lineTo(x + 16, -110); q.lineTo(x + 5, -110 - len); q.lineTo(x - 5, -110 - len); q.closePath(); q.fill();
        q.fillStyle = col; q.beginPath(); q.moveTo(x - 16, -110); q.lineTo(x, -110); q.lineTo(x, -110 - len); q.lineTo(x - 5, -110 - len); q.closePath(); q.fill(); };
      tooth(60, 46, C.tusk);
      tooth(-60, lerp(46, 640, gr), C.tuskL);
      q.restore();
      label(q, 'LEFT CANINE', cx - 60, cy + 230 * s, pop(t, w(2, 'canine') - 0.1), { size: 52 });
    }, { bg: '#D5E6EC' });
  };
  // 3. taller than your ceiling: a room cut away, the tusk punches through
  S.ceil = (g, t) => {
    ground(g); const iso = new Iso(g, W, HH), t0 = CUT.ceil, cb = w(3, 'ceiling');
    const shake = t > cb - 0.05 ? Math.max(0, 1 - ph(t, cb, cb + 0.5)) : 0;
    iso.cam = camOf(t, t0, CUT.why, { x: -0.4, y: 0, z: 1.55, k0: 165, k1: 176 }); iso.cam.x += Math.sin(t * 70) * 0.03 * shake; iso.cam.z += Math.cos(t * 63) * 0.03 * shake;
    const rise = lerp(2.15, 3.0, EO(t, cb - 0.12, cb + 0.12)), TX = -0.9, TY = 0.2, SZ = 2.4, SH = 0.14;
    iso.add(-100, () => {
      iso.boxNow(-2.2, -2.2, -0.25, 4.4, 4.4, 0.25, T3.floor);
      iso.boxNow(-2.2, -2.2, 0, 4.4, 0.14, SZ, T3.wall); iso.boxNow(-2.2, -2.06, 0, 0.14, 4.26, SZ, T3.wall);
      iso.poly([[-1.6, -0.8], [1.4, -0.8], [1.4, 1.5], [-1.6, 1.5]].map((p) => iso.P(p[0], p[1], 0.01)), '#7E9C8E');
      // a window on the back wall
      iso.poly([[0.2, 1.0], [1.4, 1.0], [1.4, 1.9], [0.2, 1.9]].map((p) => iso.P(p[0], -2.05, p[1])), '#BFD8E2');
      const b = iso.P(TX, TY, 0), e = iso.P(TX, TY, rise), kk = iso.cam.k, cutLo = iso.P(TX, TY, SZ)[1], cutHi = iso.P(TX, TY, SZ + SH)[1];
      iso.boxNow(-2.2, -2.2, SZ, 1.25, 4.4, SH, T3.cream);
      tuskSS(iso, b, e, 0.15 * kk, t * 0.4);
      if (rise > SZ + SH * 0.5) { const hc = iso.P(TX, TY, SZ + SH); g.save(); g.strokeStyle = C.ink; g.lineWidth = 4; g.lineCap = 'round'; const R = rng(8);
        for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + R(), l = 40 + R() * 50; g.beginPath(); g.moveTo(hc[0] + Math.cos(a) * 22, hc[1] + Math.sin(a) * 11); g.lineTo(hc[0] + Math.cos(a) * l, hc[1] + Math.sin(a) * l * 0.5); g.stroke(); } g.restore(); }
    }, 0);
    iso.bill(0.9, 0.9, 0, (q) => L.person(q, { h: 1.75, body: '#4F7E8C', hair: '#3B2A22', skin: '#D9A07A', face: -1, bob: shake * 0.03 }), { cull: false });
    const db = ph(t, cb, cb + 1.0);
    if (db > 0) { const R = rng(31); for (let i = 0; i < 9; i++) { const vx = (R() - 0.5) * 2.4, vy = (R() - 0.5) * 2.4, vz = 1 + R() * 1.6, tt = db; iso.box(TX + vx * tt - 0.08, TY + vy * tt - 0.08, SZ + SH + vz * tt - 2.45 * tt * tt, 0.16, 0.16, 0.16, T3.cream, { cull: false, bias: 20 }); } }
    iso.flush();
    const tp = iso.P(TX, TY, 3.0), cp = iso.P(-2.2, 2.2, SZ), pp = iso.P(0.9, 0.9, 1.9);
    label(g, 'CEILING 2.4 M', 300, cp[1] + 60, pop(t, cb - 0.1), { size: 52, chipT: T3.cream });
    label(g, 'TUSK 3 M', tp[0] + 120, tp[1] - 70, pop(t, w(3, 'room') - 0.25), { size: 56 });
    label(g, 'YOU', pp[0] + 60, pp[1] - 60, pop(t, t0 + 0.2), { size: 50, chipT: tri('#4F7E8C') });
  };
  // 4. why? back to the sea, a big extruded question mark
  S.why = (g, t) => {
    const cam = camOf(t, CUT.why, CUT.enamel, { x: 1.6, y: 0, z: 2.0, k0: 170, k1: 182 });
    const iso = seaShot(g, t, cam, { tilt: 0.12 * Math.sin(ph(t, w(4, 'like'), w(4, 'that') + 0.4) * Math.PI) });
    const a = pop(t, w(4, 'why') - 0.1, 0.4), q = iso.P(3.6, 1.2, 1.2 + a * 0.4);
    big(g, '?', q[0] + 80, q[1] - 120, 420, a, { col: C.coral, track: 0 });
  };
  // 5. your teeth: a molar cut in half, sealed in enamel
  const MOLAR = [[-1.15, 0.9], [-0.7, 1.15], [-0.2, 0.98], [0.25, 1.16], [0.75, 1.0], [1.15, 0.85], [1.2, 0.15], [0.95, -0.25], [0.8, -1.5], [0.55, -1.85], [0.3, -1.5], [0.12, -0.45], [-0.12, -0.45], [-0.3, -1.5], [-0.55, -1.85], [-0.8, -1.5], [-0.95, -0.25], [-1.2, 0.15]];
  const DENT = [[-0.98, 0.7], [-0.62, 0.9], [-0.2, 0.76], [0.25, 0.92], [0.7, 0.8], [0.98, 0.66], [1.0, 0.1], [0.78, -0.25], [0.65, -1.45], [0.55, -1.62], [0.43, -1.45], [0.22, -0.3], [-0.22, -0.3], [-0.43, -1.45], [-0.55, -1.62], [-0.65, -1.45], [-0.78, -0.25], [-1.0, 0.1]];
  const PULP = [[-0.5, 0.42], [0.0, 0.5], [0.5, 0.42], [0.55, -0.1], [0.5, -1.3], [0.36, -0.15], [-0.36, -0.15], [-0.5, -1.3], [-0.55, -0.1]];
  S.enamel = (g, t) => {
    ground(g); const iso = new Iso(g, W, HH), t0 = CUT.enamel;
    iso.cam = camOf(t, t0, CUT.open, { x: 0, y: 0, z: 1.0, k0: 300, k1: 318 });
    iso.box(-1.8, -1.2, -1.05, 3.6, 2.4, 0.3, T3.plinth, { cull: false });
    const F = frame([0, 0, 0.9 + Math.sin(t * 1.5) * 0.04], 0, 0, 1);
    iso.add(1, () => { extrude(iso, F, MOLAR, -0.5, 0.0, tri('#F4F1E8', 0.2, 0.18), '#FBFAF4');
      const e = EO(t, w(5, 'sealed') - 0.2, w(5, 'sealed') + 0.3);
      poly2(iso, F, MOLAR, 0.01, '#FFFFFF'); poly2(iso, F, DENT, 0.02, '#EDD9A8'); poly2(iso, F, PULP, 0.03, C.pulp);
      // enamel shell highlighted
      const pts = MOLAR.slice(0, 7).map((q) => sp(iso, F, q[0], q[1], 0.04)); g.save(); g.strokeStyle = iso.col('#6FB0D0'); g.lineWidth = 16 * e + 0.01; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.stroke(); g.restore();
    }, 1);
    iso.flush();
    // padlock (three tones)
    const a = pop(t, w(5, 'sealed') - 0.12); if (a > 0) { const p = iso.P(0.0, 0, 2.4); g.save(); g.translate(p[0] + 230, p[1] - 30); g.scale(a, a);
      g.strokeStyle = C.skinD; g.lineWidth = 22; g.beginPath(); g.arc(0, -40, 50, Math.PI, TAU); g.stroke(); g.fillStyle = T3.gold[1]; g.fillRect(-80, -40, 160, 130); g.fillStyle = T3.gold[2]; g.fillRect(20, -40, 60, 130); g.fillStyle = C.ink; g.beginPath(); g.arc(0, 15, 16, 0, TAU); g.fill(); g.fillRect(-6, 15, 12, 40); g.restore(); }
    label(g, 'HARD ENAMEL', 540, 1330, pop(t, w(5, 'enamel') - 0.15), { size: 66, chipT: [ '#FFFFFF', '#E8EEF0', '#BCCCD4'] });
    label(g, 'YOU', 210, 420, pop(t, t0 + 0.1), { size: 60, chipT: T3.skin });
  };
  // 6. the tusk is open: a tusk segment, its cut face shows pores and a nerve core
  S.open = (g, t) => {
    ground(g); const iso = new Iso(g, W, HH), t0 = CUT.open;
    iso.cam = camOf(t, t0, CUT.tun, { x: 1.2, y: 0, z: 0.3, k0: 160, k1: 176 });
    iso.box(-3.6, -1.7, -2.0, 7.4, 3.4, 0.5, T3.deep, { cull: false });
    const r = 1.15, x1 = 3.4;
    iso.cyl(-3.2, 0, 0.0, r, x1 + 3.2, T3.tusk, { axis: 'x', n: 40 });
    iso.flush();
    // grooves on the side (spiral)
    g.save(); for (let i = 0; i < 12; i++) { const x = -3.0 + i * 0.55 + (t * 0.3 % 0.55); if (x > x1 - 0.1) continue; const pts = []; for (let j = 0; j <= 10; j++) { const a = -0.2 + j / 10 * 2.2; pts.push(iso.P(x + j * 0.06, Math.cos(a) * r, Math.sin(a) * r)); }
      g.strokeStyle = C.groove; g.lineWidth = 5; g.beginPath(); pts.forEach((p, j) => (j ? g.lineTo(...p) : g.moveTo(...p))); g.stroke(); } g.restore();
    // the near cap = the cut face
    const cap = (rr) => { const q = []; for (let i = 0; i < 48; i++) { const a = i / 48 * TAU; q.push(iso.P(x1, Math.cos(a) * rr, Math.sin(a) * rr)); } return q; };
    const cutA = ph(t, w(6, 'the') - 0.1, w(6, 'opposite') + 0.1), sec = ph(t, w(6, 'opposite') - 0.05, w(6, 'opposite') + 0.35);
    hatch(g, cap(r), { fill: C.tuskD, sp: 10 });
    if (sec > 0) { g.save(); g.globalAlpha = sec; iso.poly(cap(r * 0.93), '#F1E2B8'); iso.poly(cap(r * 0.3), C.pulp); iso.poly(cap(r * 0.12), C.nerve);
      // tubules: radial lines from the core to the surface
      const c0 = iso.P(x1, 0, 0); g.strokeStyle = '#BFA36A'; g.lineWidth = 3; for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; const p1 = iso.P(x1, Math.cos(a) * r * 0.32, Math.sin(a) * r * 0.32), p2 = iso.P(x1, Math.cos(a) * r * 0.93, Math.sin(a) * r * 0.93); g.beginPath(); g.moveTo(...p1); g.lineTo(...p2); g.stroke(); }
      // open pores on the rim, with seawater dots entering
      const op = EO(t, w(6, 'open') - 0.1, w(6, 'open') + 0.4);
      for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, p = iso.P(x1, Math.cos(a) * r * 0.96, Math.sin(a) * r * 0.96); g.fillStyle = C.ink; g.beginPath(); g.arc(p[0], p[1], 5, 0, TAU); g.fill();
        if (op > 0) { const u = ((t * 0.8 + i * 0.37) % 1) * op, q = iso.P(x1, Math.cos(a) * r * lerp(1.3, 0.4, u), Math.sin(a) * r * lerp(1.3, 0.4, u)); g.fillStyle = C.sea; g.beginPath(); g.arc(q[0], q[1], 7, 0, TAU); g.fill(); } }
      g.restore(); }
    const cp = cap(r * 1.02); if (cutA > 0 && cutA < 1) cutLine(g, cp.concat([cp[0]]), cutA, { lw: 5 });
    const cc = iso.P(x1, 0, 0);
    label(g, 'TUSK', 260, 520, pop(t, w(6, 'tusk') - 0.15), { size: 62 });
    if (t > w(6, 'open') - 0.15) { ring(g, cc[0], cc[1], 240, ph(t, w(6, 'open') - 0.15, w(6, 'open') + 0.3), t, null, { lw: 5 }); label(g, 'OPEN', cc[0] + 40, cc[1] + 330, pop(t, w(6, 'open') - 0.1), { size: 84, chipT: T3.sea }); }
  };
  // 7. ten million tunnels: a magnified slice of the tusk wall, seawater runs in to the nerve
  S.tun = (g, t) => {
    ground(g); const t0 = CUT.tun, iso = new Iso(g, W, HH); iso.cam = { x: 0, y: 0, z: 0, k: 60 };
    const R = 400, cx = 540 + Math.sin(t * 1.1) * 10, cy = 920 + Math.sin(t * 1.5) * 12, zoom = lerp(1, 0.55, EI(t, w(7, 'tunnels') - 0.3, w(7, 'tunnels') + 0.5)) * (1 + 0.02 * Math.sin(t * 2.3));
    // small tusk at the bottom-left as the anchor of the inset
    iso.add(0, () => tuskSS(iso, [80, 1530], [700, 1440], 26, t * 0.4), 1); iso.flush();
    inset(iso, 300, 1500, cx, cy, R, ph(t, t0 - 0.05, t0 + 0.35), (q, x, y, r) => {
      q.fillStyle = '#F1E2B8'; q.fillRect(x - r, y - r, 2 * r, 2 * r);
      q.save(); q.translate(x, y); q.scale(zoom, zoom);
      const span = r / zoom, n = Math.round(lerp(9, 22, 1 - zoom) * 1.0) + 9, gap = (2 * span) / n;
      // left: the sea; right: the pulp with the nerve
      q.fillStyle = C.sea; q.fillRect(-span, -span, span * 0.5, 2 * span); q.fillStyle = C.seaL; q.fillRect(-span + span * 0.5 - 18, -span, 18, 2 * span);
      q.fillStyle = C.pulp; q.fillRect(span * 0.55, -span, span * 0.45, 2 * span);
      const lit = EO(t, w(7, 'nerves') - 0.2, w(7, 'nerves') + 0.3);
      for (let i = 0; i < 5; i++) { const yy = -span + (i + 0.5) * (2 * span / 5); q.strokeStyle = lit > 0 ? hex(mix(C.nerveD, '#FFE08A', lit * (0.6 + 0.4 * Math.sin(t * 10 + i)))) : C.nerveD; q.lineWidth = 16; q.lineCap = 'round';
        q.beginPath(); q.moveTo(span * 0.62, yy); q.bezierCurveTo(span * 0.8, yy - 40, span * 0.85, yy + 40, span * 1.1, yy); q.stroke(); }
      // the tubules
      const flow = ph(t, w(7, 'seeps') - 0.2, w(7, 'seeps') + 0.2);
      for (let i = 0; i < n; i++) { const yy = -span + (i + 0.5) * gap;
        q.strokeStyle = '#BFA36A'; q.lineWidth = Math.max(6, gap * 0.28); q.lineCap = 'round'; q.beginPath(); q.moveTo(-span * 0.5, yy); q.bezierCurveTo(-span * 0.1, yy - gap * 0.3, span * 0.2, yy + gap * 0.3, span * 0.56, yy); q.stroke();
        if (flow > 0) for (let j = 0; j < 3; j++) { const u = ((t * 0.55 + i * 0.13 + j / 3) % 1) * flow, px = lerp(-span * 0.5, span * 0.56, u), py = yy + Math.sin(u * Math.PI * 2) * gap * 0.12;
          q.fillStyle = C.sea; q.beginPath(); q.arc(px, py, Math.max(6, gap * 0.16), 0, TAU); q.fill(); } }
      q.restore();
      label(q, 'SEA', x - r * 0.5, y - r * 0.35, pop(t, w(7, 'seawater') - 0.1), { size: 48, chipT: T3.sea, chip: false });
      label(q, 'NERVES', x + r * 0.42, y + r * 0.42, pop(t, w(7, 'nerves') - 0.1), { size: 48, chipT: [C.nerve, C.nerveD, '#A07A20'], chip: false });
    }, { bg: '#F1E2B8' });
    // the count: 0 -> 10,000,000 from 'ten'
    const c = EO(t, w(7, 'ten') - 0.1, w(7, 'tunnels') + 0.2); if (c > 0) { const v = Math.round(10000000 * c / 1000) * 1000; big(g, v.toLocaleString('en-US'), 540, 330, 118, pop(t, w(7, 'ten') - 0.1), { col: C.tuskL }); label(g, 'TINY TUNNELS', 540, 460, pop(t, w(7, 'tunnels') - 0.15), { size: 52 }); }
  };
  // 8. the tooth feels the ocean: underwater board, salt and cold drift into the tusk, a pulse runs to the brain
  function underShot(g, t, cam, o = {}) {
    ground(g); seaPanel(g, o.top ?? 300, o.bot ?? 1480); const iso = new Iso(g, W, HH); iso.cam = cam; iso.desat = o.desat || 0;
    const bx = o.bx ?? 0; iso.add(-5000, () => { iso.boxNow(bx - 5.5, -2.4, -3.6, 11, 4.8, 0.7, T3.rock); iso.boxNow(bx - 5.5, -2.4, -2.9, 11, 4.8, 0.4, T3.sand); }, 0);
    // Arctic seabed: a few stones
    [[bx - 3.6, 1.2, 0.45], [bx + 3.5, -1.2, 0.6], [bx + 4.2, 1.5, 0.35], [bx - 1.2, -1.6, 0.4]].forEach(([x, y, r]) => iso.sphere(x, y, -2.5 + r * 0.6, r, T3.stone));
    return iso;
  }
  S.feel = (g, t) => {
    const t0 = CUT.feel, cam = camOf(t, t0, CUT.test, { x: 0.9, y: 0, z: 0.0, k0: 128, k1: 140 });
    const iso = underShot(g, t, cam, { bx: -0.5 });
    const pulse = ph(t, w(8, 'feel') - 0.3, w(8, 'ocean') + 0.2);
    const F = narwhal(iso, { O: [-1.5, 0, -0.4 + Math.sin(t * 1.4) * 0.08], h: 0, pitch: 0.06, s: 1, blink: blinkAt(t, 1), spin: t * 0.3, nerve: pulse > 0 && pulse < 1 ? pulse : 0 });
    iso.flush();
    // the sea's "signals" drifting into the tusk: salt cubes and cold flakes
    const tipA = iso.P(...F.p(1.86 + 1.5, 0.1, DEP * 0.55)), tipB = iso.P(...F.p(1.86 + 3.3, 0.1 + 0.2, DEP * 0.55));
    for (let i = 0; i < 9; i++) { const u = ((t * 0.5 + i / 9) % 1), x = lerp(tipA[0], tipB[0], i / 8), y0 = tipA[1] - 330 + (i % 3) * 60, y = lerp(y0, lerp(tipA[1], tipB[1], i / 8), eo(u));
      g.save(); g.globalAlpha = 1 - u * 0.6; if (i % 2) { g.fillStyle = '#FFFFFF'; g.fillRect(x - 12, y - 12, 24, 24); g.fillStyle = C.iceD; g.fillRect(x, y - 12, 12, 24); } else { g.strokeStyle = '#FFFFFF'; g.lineWidth = 5; for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; g.beginPath(); g.moveTo(x - Math.cos(a) * 16, y - Math.sin(a) * 16); g.lineTo(x + Math.cos(a) * 16, y + Math.sin(a) * 16); g.stroke(); } } g.restore(); }
    // brain glow on arrival
    const head = iso.P(...F.p(1.1, 0.4, DEP)); const bl = ph(t, w(8, 'ocean') - 0.1, w(8, 'ocean') + 0.4);
    if (bl > 0) { g.save(); g.fillStyle = C.nerve; g.globalAlpha = 0.9; g.beginPath(); g.arc(head[0], head[1], 38 * back(bl, 2), 0, TAU); g.fill(); g.restore(); ring(g, head[0], head[1], 90, bl, t, null, { lw: 5 }); }
    label(g, 'SALT', 250, 520, pop(t, w(8, 'feel') - 0.25), { size: 52, chipT: T3.ice });
    label(g, 'COLD', 830, 520, pop(t, w(8, 'feel') - 0.05), { size: 52, chipT: T3.sea });
    label(g, 'IT FEELS THE OCEAN', 540, 1330, pop(t, w(8, 'ocean') - 0.1), { size: 60, chipT: [C.nerve, C.nerveD, '#A07A20'] });
  };
  // 9. the test (mid-point reward): tusk in a clear jacket, salt poured in, the heart monitor jumps
  S.test = (g, t) => {
    const t0 = CUT.test, hp = w(9, 'heart'), cam = camOf(t, t0, CUT.drone, { x: 0.2, y: 0, z: 0.2, k0: 96, k1: 103, punch: [w(9, 'changed')], pk: 0.08 });
    const iso = underShot(g, t, cam, { bx: -0.6 });
    const F = narwhal(iso, { O: [-1.6, 0, -0.6 + Math.sin(t * 1.4) * 0.05], h: 0, pitch: 0.12, s: 1, blink: blinkAt(t, 2), spin: t * 0.25 });
    iso.flush();
    // the jacket: a clear tube around the tusk
    const a0 = iso.P(...F.p(2.3, 0.1, DEP * 0.55)), a1 = iso.P(...F.p(5.3, 0.1, DEP * 0.55));
    const salty = EO(t, w(9, 'saltier') - 0.2, w(9, 'saltier') + 0.6);
    g.save(); const dx = a1[0] - a0[0], dy = a1[1] - a0[1], Ln = Math.hypot(dx, dy), nx = -dy / Ln * 62, ny = dx / Ln * 62;
    g.fillStyle = `rgba(${Math.round(lerp(160, 70, salty))},${Math.round(lerp(210, 140, salty))},${Math.round(lerp(230, 170, salty))},0.45)`;
    g.beginPath(); g.moveTo(a0[0] + nx, a0[1] + ny); g.lineTo(a1[0] + nx, a1[1] + ny); g.lineTo(a1[0] - nx, a1[1] - ny); g.lineTo(a0[0] - nx, a0[1] - ny); g.closePath(); g.fill();
    g.strokeStyle = C.ink; g.lineWidth = 5; g.stroke(); g.restore();
    // salt grains pouring from a shaker into the jacket
    const pour = ph(t, w(9, 'water') - 0.1, w(9, 'saltier') + 0.9); const sx = lerp(a0[0], a1[0], 0.6), sy = lerp(a0[1], a1[1], 0.6) - 280;
    if (pour > 0 && pour < 1) { g.save(); g.translate(sx, sy); g.rotate(2.6); g.fillStyle = T3.stone[1]; g.fillRect(-40, -70, 80, 120); g.fillStyle = T3.stone[2]; g.fillRect(10, -70, 30, 120); g.fillStyle = C.ink; g.fillRect(-44, -90, 88, 24); g.restore();
      const R = rng(9); g.fillStyle = '#FFFFFF'; for (let i = 0; i < 30; i++) { const u = (t * 1.6 + R()) % 1; g.fillRect(sx - 30 + R() * 30 + u * 20, sy + 30 + u * 220, 9, 9); } }
    // the heart monitor (top right) with an ECG trace that speeds up
    const mx = 610, my = 360, mw = 400, mh = 250; g.save(); g.fillStyle = T3.mon[2]; g.beginPath(); g.roundRect(mx + 14, my + 14, mw, mh, 18); g.fill(); g.fillStyle = T3.mon[1]; g.beginPath(); g.roundRect(mx, my, mw, mh, 18); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 5; g.stroke();
    g.fillStyle = '#18252C'; g.fillRect(mx + 22, my + 22, mw - 44, mh - 44); g.beginPath(); g.rect(mx + 22, my + 22, mw - 44, mh - 44); g.clip();
    const fast = EO(t, hp - 0.2, hp + 0.4), bpm = lerp(0.9, 2.3, fast); g.strokeStyle = '#8FD19E'; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath();
    for (let x = 0; x <= mw - 44; x += 4) { const ph2 = ((x / 120) * bpm - t * 1.6 * bpm) % 1, f = ph2 < 0 ? ph2 + 1 : ph2; const y = f < 0.08 ? -Math.sin(f / 0.08 * Math.PI) * 70 : f < 0.12 ? Math.sin((f - 0.08) / 0.04 * Math.PI) * 26 : 0; const X = mx + 22 + x, Y = my + mh / 2 + y; x ? g.lineTo(X, Y) : g.moveTo(X, Y); }
    g.stroke(); g.restore();
    // a heart icon that pulses
    const hb = 1 + 0.12 * Math.max(0, Math.sin(t * TAU * bpm)) * (0.6 + fast); g.save(); g.translate(mx - 70, my + mh / 2); g.scale(hb * 1.2, hb * 1.2); g.fillStyle = C.coral; g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-60, -10, -40, -60, 0, -32); g.bezierCurveTo(40, -60, 60, -10, 0, 30); g.fill(); g.fillStyle = C.coralD; g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(22, 8, 40, -10, 34, -34); g.bezierCurveTo(44, -10, 30, 10, 0, 30); g.fill(); g.restore();
    label(g, 'SALTIER', sx, sy - 150, pop(t, w(9, 'saltier') - 0.15), { size: 56, chipT: T3.ice });
    label(g, 'ONE TEST', 230, 420, pop(t, w(9, 'test') - 0.15), { size: 54 });
    stamp(g, 'HEART RATE CHANGED', 540, 1300, ph(t, w(9, 'changed') - 0.12, w(9, 'changed') + 0.35), { size: 74 });
  };
  // 10. 2017: a drone over Tremblay Sound, Nunavut
  S.drone = (g, t) => {
    ground(g); const t0 = CUT.drone, iso = new Iso(g, W, HH); iso.cam = camOf(t, t0, CUT.smack, { x: 0, y: 0, z: 1.2, k0: 92, k1: 98 });
    waterBoard(iso, t, -8, 8, -8, 8, { waves: 30 }); floe(iso, -5, -4, 1.4, 12, t); floe(iso, 5.5, 3, 1.2, 13, t); floe(iso, -5.5, 4.5, 1.0, 14, t);
    // narwhal pod just under the surface, swimming
    [[-2.6, 1.6, 0.2], [0.8, -1.2, 1.0], [2.8, 2.6, 1.7]].forEach(([x, y, ph0], i) => { const dx = ((t * 0.5 + ph0) % 5) - 2.5; narwhal(iso, { O: [x + dx, y, -0.15], h: 0, pitch: 0, s: 0.55, water: 0.0, t: t + i, spin: t, blink: blinkAt(t, i), tusk: 1, bias: 30 }); ripple(iso, x + dx + 0.7, y, t + i, 0.6); });
    // the drone
    const dz = 7.2 + Math.sin(t * 2) * 0.12, dxp = 1.2 + Math.sin(t * 0.7) * 0.3;
    iso.add(100, () => { iso.boxNow(dxp - 0.45, -0.45, dz, 0.9, 0.9, 0.3, T3.mon); for (const [ox, oy] of [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]]) { iso.boxNow(dxp + ox * 0.6 - 0.06, oy * 0.6 - 0.06, dz + 0.18, 0.12, 0.12, 0.12, T3.mon);
        const c = iso.P(dxp + ox, oy, dz + 0.32), k = iso.cam.k; g.save(); g.fillStyle = 'rgba(38,48,58,0.35)'; g.beginPath(); g.ellipse(c[0], c[1], 0.5 * k, 0.25 * k, 0, 0, TAU); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); const a = t * 40 + ox; g.moveTo(c[0] - Math.cos(a) * 0.5 * k, c[1] - Math.sin(a) * 0.25 * k); g.lineTo(c[0] + Math.cos(a) * 0.5 * k, c[1] + Math.sin(a) * 0.25 * k); g.stroke(); g.restore(); }
      iso.cylNow(dxp, 0, dz - 0.25, 0.18, 0.25, T3.stone); }, 1);
    iso.flush();
    // camera view cone (dashed) down to the target narwhal
    const tgt = [0.8 + (((t * 0.5 + 1.0) % 5) - 2.5) + 1.0, -1.2, 0], cpt = iso.P(dxp, 0, dz - 0.25), tp = iso.P(...tgt);
    const cone = ph(t, w(10, 'drones') - 0.1, w(10, 'drones') + 0.3); if (cone > 0) { g.save(); g.globalAlpha = 0.9 * cone; g.strokeStyle = C.ink; g.lineWidth = 3; g.setLineDash([12, 9]); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cpt[0], cpt[1]); g.lineTo(tp[0] + s * 150, tp[1]); g.stroke(); } g.setLineDash([]); g.restore(); }
    if (t > w(10, 'caught') - 0.2) ring(g, tp[0], tp[1], 120, ph(t, w(10, 'caught') - 0.2, w(10, 'caught') + 0.3), t, null, { lw: 5 });
    big(g, '2017', 540, 330, 150, pop(t, w(10, '2017') - 0.12), { col: C.tuskL });
    label(g, 'NUNAVUT, CANADA', 540, 1340, pop(t, w(10, 'canada') - 0.15), { size: 58, chipT: T3.ice });
  };
  // 11. tap, tap, smack: the tusk stuns an Arctic cod. Dinner.
  const COD = [[1.0, 0.0], [0.8, 0.22], [0.3, 0.32], [-0.4, 0.26], [-0.8, 0.1], [-1.15, 0.32], [-1.1, -0.32], [-0.8, -0.1], [-0.4, -0.24], [0.3, -0.3], [0.8, -0.2]];
  S.smack = (g, t) => {
    const t0 = CUT.smack, sm = w(11, 'smack'), cam = camOf(t, t0, CUT.eu, { x: 2.6, y: 0, z: -0.6, k0: 132, k1: 120, punch: [sm], pk: 0.09 });
    const iso = underShot(g, t, cam, { bx: -0.4 });
    const tap = (a) => Math.sin(ph(t, a - 0.05, a + 0.22) * Math.PI) * 0.12;
    const smack = Math.sin(ph(t, sm - 0.25, sm + 0.25) * Math.PI);
    const gulp = EO(t, w(11, 'dinner') - 0.25, w(11, 'dinner') + 0.2);
    const swing = -tap(w(11, 'tap', 0)) - tap(w(11, 'tap', 1)) - 0.33 * smack;
    const F = narwhal(iso, { O: [lerp(-2.4, -1.4, gulp), 0, -0.3 + Math.sin(t * 1.4) * 0.05], h: 0, pitch: 0.05, s: 1, swing, blink: blinkAt(t, 3), spin: t * 0.3, mouth: gulp * (1 - ph(t, w(11, 'dinner') + 0.2, w(11, 'dinner') + 0.5)) });
    // the cod: hovering ahead and below the tusk, then stunned (spins, belly up), then swallowed
    const hit = t > sm, stun = ph(t, sm, sm + 0.6), fall = ph(t, sm, w(11, 'dinner') - 0.3);
    const fishU = lerp(5.2, 1.6, gulp), fishV = lerp(lerp(-0.85, -1.1, fall), -0.15, gulp);
    const fishC = F.p(fishU, fishV, DEP * 0.55), Ff = frame(fishC, 0, hit ? -0.4 * stun + (gulp > 0 ? 0 : Math.sin(t * 6) * 0.06) + Math.PI * stun : Math.sin(t * 5) * 0.08, 0.85 * (1 - gulp * 0.95));
    if (gulp < 0.98) iso.add(fishC[0] + fishC[1] + fishC[2] + 5, () => { extrude(iso, Ff, COD, -0.12, 0.12, tri('#A99A72'), '#BFB089'); poly2(iso, Ff, [[0.9, -0.12], [0.3, -0.26], [-0.4, -0.2], [-0.3, -0.05], [0.5, -0.06]], 0.13, '#E8E0C8');
      const e = sp(iso, Ff, 0.62, 0.08, 0.13); g.fillStyle = '#1B2228'; g.beginPath(); g.arc(e[0], e[1], 7, 0, TAU); g.fill(); }, 1);
    iso.flush();
    const fp = iso.P(...fishC);
    if (hit && gulp < 0.5) { // stars circling the stunned cod
      for (let i = 0; i < 3; i++) { const a = t * 5 + i * TAU / 3, x = fp[0] + Math.cos(a) * 80, y = fp[1] - 70 + Math.sin(a) * 26; g.save(); g.translate(x, y); g.rotate(t * 3); g.fillStyle = C.nerve; g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 9 : 22, b = k / 10 * TAU; g.lineTo(Math.cos(b) * r, Math.sin(b) * r); } g.closePath(); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 3; g.stroke(); g.restore(); } }
    if (smack > 0.6 && t < sm + 0.25) stamp(g, 'SMACK!', fp[0] - 60, fp[1] - 200, ph(t, sm - 0.05, sm + 0.2), { size: 86, bg: C.coral });
    label(g, 'TAP', 300, 430, pop(t, w(11, 'tap', 0) - 0.1), { size: 60 }); label(g, 'TAP', 520, 430, pop(t, w(11, 'tap', 1) - 0.1), { size: 60 });
    if (t < w(11, 'dinner') - 0.1) label(g, 'ARCTIC COD', 760, 1330, pop(t, w(11, 'cod') - 0.15), { size: 56, chipT: tri('#A99A72') });
    if (t > w(11, 'dinner') - 0.15) big(g, 'DINNER.', 540, 600, 130, pop(t, w(11, 'dinner') - 0.15), { col: C.tuskL });
  };
  // 12. centuries ago: a European harbour market (warm palette)
  function stall(iso, x, y, t3a) { iso.box(x, y, 0, 2.2, 1.4, 0.9, T3.wood); iso.box(x - 0.05, y - 0.05, 0.9, 2.3, 1.5, 0.06, T3.cream);
    iso.box(x, y + 1.2, 0, 0.1, 0.1, 2.2, T3.wood); iso.box(x + 2.1, y + 1.2, 0, 0.1, 0.1, 2.2, T3.wood); iso.box(x, y, 0, 0.1, 0.1, 2.4, T3.wood); iso.box(x + 2.1, y, 0, 0.1, 0.1, 2.4, T3.wood);
    for (let i = 0; i < 4; i++) iso.box(x - 0.1 + i * 0.6, y - 0.2, 2.25, 0.6, 1.9, 0.18, i % 2 ? T3.awn2 : t3a, { bias: 2 }); }
  S.eu = (g, t) => {
    ground(g, '#EFE6D6'); const t0 = CUT.eu, iso = new Iso(g, W, HH); iso.cam = camOf(t, t0, CUT.uni, { x: -0.6, y: -0.8, z: 1.0, k0: 120, k1: 128 });
    iso.box(-6, -6, -0.6, 12, 12, 0.6, T3.stone, { cull: false, layer: 0, bias: -5000 });
    for (let i = -6; i < 6; i += 1.5) iso.line3([[i, -6, 0.01], [i, 6, 0.01]], '#A79F90', 2, { depth: -900, layer: 0 });
    stall(iso, -3.6, -3.2, T3.awn); stall(iso, 1.2, -3.6, tri('#4F7E8C'));
    // a tall-ship mast behind (harbour)
    iso.box(4.2, -5.6, 0, 0.18, 0.18, 6, T3.wood); iso.box(3.0, -5.55, 3.4, 2.4, 0.08, 1.6, T3.cream);
    const ppl = [[-2.2, -1.0, '#7A4E3A', 1], [-0.2, 0.2, '#4F6E5A', -1], [1.8, -1.4, '#8E2F3A', -1], [-3.4, 0.6, '#3F5A7A', 1]];
    ppl.forEach(([x, y, c, f], i) => iso.bill(x, y, 0, (q) => L.person(q, { h: 1.7, body: c, skin: '#D9A07A', hair: '#4A3426', face: f, hat: i % 2 ? '#3B2E28' : undefined, bob: Math.abs(Math.sin(t * 4 + i)) * 0.03 }), { cull: false }));
    iso.flush();
    const q = ph(t, w(12, 'no') - 0.2, w(12, 'idea') + 0.2); ppl.forEach(([x, y], i) => { const p = iso.P(x, y, 2.3); big(g, '?', p[0], p[1] - 30, 110, pop(t, w(12, 'no') - 0.2 + i * 0.08), { col: C.paper }); });
    label(g, 'EUROPE', 540, 400, pop(t, w(12, 'europe') - 0.15), { size: 72, chipT: T3.awn });
    label(g, 'CENTURIES AGO', 540, 1330, pop(t, t0 + 0.15), { size: 56, chipT: T3.wood });
  };
  // 13. sold as unicorn horn: a tusk on velvet, coins stacking up
  S.uni = (g, t) => {
    ground(g, '#EFE6D6'); const t0 = CUT.uni, iso = new Iso(g, W, HH); iso.cam = camOf(t, t0, CUT.throne, { x: 0.2, y: 0.4, z: 0.6, k0: 104, k1: 112 });
    iso.box(-4.6, -1.6, -1.0, 9.2, 3.2, 1.0, T3.wood, { cull: false }); iso.box(-4.4, -1.4, 0, 8.8, 2.8, 0.08, T3.velvet, { cull: false });
    iso.flush();
    iso.add(0, () => tuskSS(iso, iso.P(-4.0, 0, 0.4), iso.P(4.0, -0.3, 0.45), 0.3 * iso.cam.k, t * 0.3), 1); iso.flush();
    // coins: three stacks grow on 'sold'
    for (let s = 0; s < 3; s++) { const n = Math.floor(clamp(ph(t, w(13, 'sold') - 0.1 + s * 0.15, w(13, 'sold') + 0.7 + s * 0.15)) * (6 + s * 3)); for (let i = 0; i < n; i++) iso.cyl(1.6 + s * 1.0, 2.4, i * 0.16, 0.4, 0.14, T3.gold, { n: 18, cull: false }); }
    iso.flush();
    // generic unicorn head icon on the label (original simple silhouette)
    const a = pop(t, w(13, 'unicorn') - 0.12);
    if (a > 0) { g.save(); g.translate(250, 520); g.scale(a, a); g.fillStyle = C.paper; g.strokeStyle = C.ink; g.lineWidth = 5; g.beginPath(); g.moveTo(-50, 70); g.lineTo(-40, -10); g.lineTo(-10, -50); g.lineTo(40, -40); g.lineTo(60, -10); g.lineTo(20, 0); g.lineTo(10, 70); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = C.tusk; g.beginPath(); g.moveTo(-14, -48); g.lineTo(6, -46); g.lineTo(-30, -130); g.closePath(); g.fill(); g.stroke(); g.restore(); }
    label(g, '"UNICORN HORN"', 600, 520, a, { size: 62, chipT: T3.tusk });
    label(g, 'SOLD', 790, 1330, pop(t, w(13, 'sold') - 0.12), { size: 64, chipT: T3.gold });
  };
  // 14. Denmark's throne, built of narwhal tusk (1660s)
  S.throne = (g, t) => {
    ground(g, '#EFE6D6'); const t0 = CUT.throne, iso = new Iso(g, W, HH); iso.cam = camOf(t, t0, CUT.end, { x: 0, y: 0, z: 2.1, k0: 150, k1: 162, punch: [w(14, 'throne')], pk: 0.06 });
    iso.box(-3.2, -3.2, -0.5, 6.4, 6.4, 0.5, T3.velvet, { cull: false, layer: 0, bias: -5000 }); iso.box(-2.2, -2.2, 0, 4.4, 4.4, 0.35, T3.stone, { cull: false, layer: 0 });
    iso.add(5, () => {
      iso.boxNow(-1.2, -1.0, 0.35, 2.4, 2.0, 1.0, T3.gold);           // seat base
      iso.boxNow(-1.3, -1.1, 1.35, 2.6, 2.2, 0.22, tri('#4F7E8C'));        // cushion
      iso.boxNow(-1.3, -1.1, 1.53, 0.25, 2.2, 2.6, T3.gold);          // back
      // twisted tusk columns: front legs and back posts
      for (const [x, y, z0, z1] of [[1.05, 0.95, 0.35, 1.5], [1.05, -0.95, 0.35, 1.5], [-1.2, 0.95, 0.35, 4.5], [-1.2, -0.95, 0.35, 4.5]]) tuskSS(iso, iso.P(x, y, z0), iso.P(x, y, z1), 0.16 * iso.cam.k, t * 0.3 + x, true);
      iso.boxNow(-1.3, -1.15, 4.1, 0.3, 2.3, 0.25, T3.gold);
    }, 1);
    iso.flush();
    const cr = pop(t, w(14, 'kings') - 0.12, 0.4); if (cr > 0) { const p = iso.P(-1.2, 0, 5.2 + Math.sin(t * 2) * 0.08); g.save(); g.translate(p[0], p[1]); g.scale(cr * 1.1, cr * 1.1); g.fillStyle = T3.gold[1]; g.beginPath(); g.moveTo(-70, 40); g.lineTo(-80, -30); g.lineTo(-40, 5); g.lineTo(0, -50); g.lineTo(40, 5); g.lineTo(80, -30); g.lineTo(70, 40); g.closePath(); g.fill(); g.fillStyle = T3.gold[2]; g.fillRect(-70, 28, 140, 16); g.strokeStyle = C.ink; g.lineWidth = 4; g.stroke(); g.fillStyle = C.coral; g.beginPath(); g.arc(0, 10, 10, 0, TAU); g.fill(); g.restore(); }
    label(g, 'DENMARK', 540, 1440, pop(t, w(14, 'denmarks') - 0.15), { size: 72, chipT: T3.awn });
    const col = iso.P(1.05, 0.95, 1.0); leader(g, col[0] + 20, col[1], 790, 1130, ph(t, w(14, 'made') - 0.2, w(14, 'made') + 0.2));
    label(g, 'NARWHAL TUSK', 790, 1180, pop(t, w(14, 'made') - 0.05), { size: 58 });
    label(g, '1660s', 220, 980, pop(t, w(14, 'throne') - 0.1), { size: 54, chipT: T3.gold });
  };
  // 15. end: back to the hook board; did you think it was a horn too? -> loops to the hook
  S.end = (g, t) => {
    const cam = camOf(t, CUT.end, CUT.loop, { x: 0.6, y: 0, z: 1.75, k0: 214, k1: 205 });
    seaShot(g, t, cam);
    label(g, 'HORN?', 280, 520, pop(t, w(15, 'think') - 0.1), { size: 80, chipT: T3.stone });
    label(g, 'TOOTH!', 800, 520, pop(t, w(15, 'horn') - 0.1), { size: 80 });
    big(g, 'YOU TOO?', 540, 340, 120, pop(t, w(15, 'too') - 0.12), { col: C.tuskL });
  };
  S.loop = (g, t) => S.hook(g, t - CUT.loop, true);

  // ---------- captions (word-synced, current word mustard) ----------
  const NUM = { '2017': '2017', ten: '10', million: 'MILLION', three: '3' };
  const GROUPS = [[6, 3, 5], [3, 3], [3, 3, 3], [4, 3], [3, 4], [4, 3], [4, 3, 2], [3, 3, 3, 3], [3, 4], [4, 3, 3, 3], [3, 3, 4], [2, 3, 3, 3, 1], [3, 3], [3, 4], [4, 3, 3], [3, 4, 3]];
  const CAPS = (() => { const out = []; P.forEach((p, pi) => { const tx = p.text.split(/\s+/); let j = 0; (GROUPS[pi] || [tx.length]).forEach((n) => { const gg = []; for (let k = 0; k < n && j < tx.length; k++, j++) { let lab = tx[j].replace(/[.,:!?]/g, ''); const key = p.words[j] ? p.words[j][0] : ''; if (key in NUM) lab = NUM[key]; if (lab && p.words[j]) gg.push([lab, p.words[j][1]]); }
      const nx = j < p.words.length ? p.words[j][1] : p.e + 0.25; if (gg.length) out.push({ s: gg[0][1], e: nx, grp: gg }); }); }); return out; })();
  const CUTS = Object.values(CUT);
  function captions(g, t) {
    if (t < 1.72 || t >= CUT.loop) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c) return; const last = c.grp[c.grp.length - 1][1];
    if (CUTS.some((x) => x > last + 0.05 && t >= x)) return;
    const size = 86; g.save(); g.font = `600 ${size}px "Jost"`; g.letterSpacing = '3px'; g.textBaseline = 'middle'; g.textAlign = 'left';
    const words = c.grp.map((q) => q[0].toUpperCase()), gap = 26, ws = words.map((s) => g.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 110) / total), k = 0.86 + 0.14 * back(ph(t, c.s - 0.05, c.s + 0.12));
    g.translate(540, 1600); g.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); g.lineJoin = 'round'; g.lineWidth = 20; g.strokeStyle = C.ink; g.strokeText(s, x, 0); g.fillStyle = cur ? C.nerve : C.paper; g.globalAlpha = on ? 1 : 0.6; g.fillText(s, x, 0); g.globalAlpha = 1; x += ws[i] + gap; });
    g.restore();
  }
  // ---------- transitions: whip pans and hard cuts ----------
  const ORDER = [['hook', 0], ['horn', CUT.horn, 'cut'], ['canine', CUT.canine, 'whip'], ['ceil', CUT.ceil, 'whip'], ['why', CUT.why, 'cut'], ['enamel', CUT.enamel, 'whip'], ['open', CUT.open, 'whip'],
    ['tun', CUT.tun, 'cut'], ['feel', CUT.feel, 'whip'], ['test', CUT.test, 'whip'], ['drone', CUT.drone, 'whip'], ['smack', CUT.smack, 'cut'], ['eu', CUT.eu, 'whip'], ['uni', CUT.uni, 'cut'],
    ['throne', CUT.throne, 'whip'], ['end', CUT.end, 'whip'], ['loop', CUT.loop, 'cut']];
  const HALF = { whip: 0.13, cut: 0 };
  function draw1(g, n, t) { g.save(); S[n](g, t); g.restore(); }
  function explainer(g, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + HALF[ORDER[i + 1][2]]) i++;
    const cur = ORDER[i], nx = ORDER[i + 1];
    if (nx && nx[2] === 'whip' && t >= nx[1] - HALF.whip) { const u = EI(t, nx[1] - HALF.whip, nx[1] + HALF.whip);
      [[cur[0], -u * W], [nx[0], (1 - u) * W]].forEach(([n, x]) => { g.save(); g.beginPath(); g.rect(x, 0, W, HH); g.clip(); g.translate(x, 0); draw1(g, n, t); g.restore(); });
      g.save(); g.globalAlpha = 0.25 * Math.sin(u * Math.PI); g.fillStyle = C.paper; g.fillRect(0, 0, W, HH); g.restore();
    } else draw1(g, cur[0], t);
    captions(g, t); window.H.vignette(g, Wd, Hd, 0.14, '38,48,58');
  }

  // ---------- sound: synthesized from the kit, modelled on the real sources (see sound.md) ----------
  function scoreSound(k) {
    const amb = (t, d, f, gn, q = 0.7, color = 'pink') => k.noise(t, { dur: d, color, filter: 'bandpass', f, q, gain: gn, a: Math.min(0.4, d * 0.2), bus: 'amb' });
    const splash = (t, gn = 0.5) => { k.noise(t, { dur: 0.5, color: 'white', filter: 'bandpass', f: [[0, 900], [0.5, 2600]], q: 0.8, gain: gn, a: 0.01 }); k.tone(t, { f: [[0, 180], [0.15, 90]], type: 'sine', dur: 0.2, gain: 0.3 * gn, a: 0.005, minor: true }); };
    const blow = (t, gn = 0.5) => k.noise(t, { dur: 0.7, color: 'pink', filter: 'bandpass', f: [[0, 700], [0.7, 420]], q: 1.2, gain: gn, a: 0.05 });
    const iceClink = (t, gn = 0.3) => { k.tone(t, { f: 2900, type: 'sine', dur: 0.25, gain: 0.2 * gn, a: 0.002, minor: true }); k.tone(t, { f: 4170, type: 'sine', dur: 0.18, gain: 0.12 * gn, a: 0.002, minor: true }); };
    const bub = (t, gn = 0.3) => k.tone(t, { f: [[0, 450], [0.08, 1100]], type: 'sine', dur: 0.09, gain: gn, a: 0.003, minor: true });
    // arctic sea air + lapping water under the sea boards
    for (const [a, b] of [[0, CUT.canine], [CUT.why, CUT.enamel], [CUT.drone, CUT.smack], [CUT.end, DURATION]]) { amb(a, b - a, 500, 0.12, 0.5); amb(a, b - a, 2200, 0.04, 0.6, 'white'); for (let t = a + 0.3; t < b; t += 0.9) k.noise(t, { dur: 0.35, color: 'pink', filter: 'lowpass', f: 700, gain: 0.08, a: 0.1, minor: true }); }
    // underwater rumble on the seabed boards
    for (const [a, b] of [[CUT.feel, CUT.drone], [CUT.smack, CUT.eu]]) { amb(a, b - a, 180, 0.16, 0.6); for (let t = a + 0.2; t < b; t += 0.7) bub(t + (t * 7 % 0.3), 0.18); }
    // hook
    splash(0.0, 0.45); blow(0.35, 0.4); iceClink(1.1); k.play('whoosh', w(0, 'growing') - 0.1, { dur: 0.5, gain: 0.3, minor: true }); k.play('pop', w(0, 'through') - 0.15, { gain: 0.45 }); k.play('tock', w(0, 'lip'), { f: 640, gain: 0.45 });
    // horn -> tooth
    k.play('swish', CUT.horn + 0.05, { dur: 0.3, gain: 0.25, minor: true }); k.play('pop', w(1, 'thats') - 0.1, { gain: 0.4 }); k.play('erase', w(1, 'spike') - 0.05, { gain: 0.45 }); k.play('error', w(1, 'spike') + 0.05, { gain: 0.25 }); k.play('stamp', w(1, 'spike') + 0.15, { gain: 0.5 }); k.play('impact', w(1, 'spike') + 0.17, { gain: 0.3 });
    // canine: inset opens, tooth grows (rising ivory scrape), ruler blocks drop
    k.play('whoosh', CUT.canine - 0.1, { dur: 0.4, gain: 0.3 }); k.tone(w(2, 'left') - 0.1, { f: [[0, 300], [0.7, 900]], type: 'triangle', dur: 0.75, gain: 0.06, minor: true }); k.play('pop', w(2, 'canine') - 0.1, { gain: 0.35 });
    k.noise(w(2, 'spiraling') - 0.3, { dur: 0.8, color: 'white', filter: 'bandpass', f: [[0, 1500], [0.8, 3200]], q: 2, gain: 0.12 });
    for (let i = 0; i < 3; i++) { k.play('thud', w(2, 'three') - 0.15 + i * 0.2 + 0.1, { gain: 0.45 }); k.play('tock', w(2, 'three') - 0.15 + i * 0.2 + 0.1, { f: 520 + i * 120, gain: 0.35 }); } k.play('ding', w(2, 'meters') - 0.05, { f: 'E6', gain: 0.3 });
    // ceiling: plaster cracks and debris
    k.play('whoosh', CUT.ceil - 0.1, { dur: 0.4, gain: 0.3 }); const cb = w(3, 'ceiling'); k.play('impact', cb - 0.02, { gain: 0.6 }); k.noise(cb, { dur: 0.35, color: 'white', filter: 'bandpass', f: 1800, q: 0.9, gain: 0.35, a: 0.003 }); k.play('thud', cb + 0.05, { gain: 0.5 });
    for (let i = 0; i < 7; i++) k.play('tick', cb + 0.35 + i * 0.09 + (i % 3) * 0.03, { f: 1500 + i * 230, gain: 0.45, minor: true }); k.play('pop', w(3, 'room') - 0.2, { gain: 0.35 });
    // why
    k.play('swish', CUT.why + 0.05, { dur: 0.3, gain: 0.25, minor: true }); blow(CUT.why + 0.2, 0.3); k.play('jump', w(4, 'why') - 0.1, { gain: 0.25 }); k.play('pop', w(4, 'why'), { gain: 0.35 });
    // enamel: tooth on porcelain, lock click
    k.play('whoosh', CUT.enamel - 0.1, { dur: 0.4, gain: 0.3 }); k.tone(CUT.enamel + 0.25, { f: 3300, type: 'sine', dur: 0.2, gain: 0.08, a: 0.002 }); k.play('click', w(5, 'sealed') - 0.1, { f: 1400, gain: 0.9 }); k.play('tock', w(5, 'sealed') - 0.05, { f: 380, gain: 0.5 }); k.play('pop', w(5, 'enamel') - 0.15, { gain: 0.35 });
    // open: saw-cut, then water seeping in
    k.play('whoosh', CUT.open - 0.1, { dur: 0.4, gain: 0.3 }); k.play('pop', w(6, 'tusk') - 0.15, { gain: 0.3 });
    k.noise(w(6, 'the') - 0.1, { dur: 0.55, color: 'white', filter: 'bandpass', f: 2600, q: 3, gain: 0.18, a: 0.01 }); k.play('slap', w(6, 'opposite') + 0.05, { gain: 0.35 });
    k.noise(w(6, 'open') - 0.1, { dur: 0.6, color: 'pink', filter: 'bandpass', f: [[0, 500], [0.6, 1300]], q: 2, gain: 0.2 }); k.play('ding', w(6, 'open'), { f: 'C6', gain: 0.25 });
    // tunnels: the count, water trickling, nerves light
    k.play('paper', CUT.tun + 0.05, { dur: 0.35, gain: 0.3 }); k.noise(w(7, 'seeps') - 0.2, { dur: 2.4, color: 'pink', filter: 'bandpass', f: 1100, q: 1.5, gain: 0.1, a: 0.3 }); for (let i = 0; i < 8; i++) bub(w(7, 'seeps') + i * 0.28, 0.2);
    for (let i = 0; i < 22; i++) k.play('tick', w(7, 'ten') - 0.1 + i * 0.05, { f: 2400 + i * 50, gain: 0.25, minor: true }); k.play('ding', w(7, 'tunnels') + 0.2, { f: 'A6', gain: 0.3 }); k.play('sparkle', w(7, 'nerves') - 0.1, { n: 5, gain: 0.3 });
    // feel: a soft electric pulse travelling to the brain
    k.play('whoosh', CUT.feel - 0.1, { dur: 0.4, gain: 0.3 }); k.tone(w(8, 'feel') - 0.3, { f: [[0, 220], [1.4, 660]], type: 'sine', dur: 1.5, gain: 0.08, minor: true }); k.play('ding', w(8, 'ocean'), { f: 'E6', gain: 0.35 }); k.play('pop', w(8, 'feel') - 0.25, { gain: 0.3 }); k.play('pop', w(8, 'feel') - 0.05, { gain: 0.3 });
    // test: salt pouring (granular), monitor beeps speeding up, stamp (mid-point reward)
    k.play('whoosh', CUT.test - 0.1, { dur: 0.4, gain: 0.3 }); k.play('pop', w(9, 'test') - 0.15, { gain: 0.3 });
    for (let i = 0; i < 40; i++) k.noise(w(9, 'water') + i * 0.03 + (i * 13 % 7) * 0.004, { dur: 0.012, color: 'white', filter: 'highpass', f: 4000, gain: 0.18, a: 0.001, minor: true });
    const hb = w(9, 'heart'); for (let t = CUT.test + 0.3, b = 0.9; t < CUT.drone - 0.1; t += 1 / (1.6 * b)) { k.play('blip', t, { f: 'A5', dur: 0.08, gain: 0.5 }); b = t > hb - 0.2 ? 2.3 : 0.9; }
    k.play('riser', w(9, 'heart') - 0.6, { dur: 0.6, gain: 0.25 }); k.play('stamp', w(9, 'changed') - 0.12, { gain: 0.55 }); k.play('impact', w(9, 'changed') - 0.1, { gain: 0.4 });
    // drone: rotor buzz + shutter
    k.play('whoosh', CUT.drone - 0.1, { dur: 0.4, gain: 0.3 }); k.tone(CUT.drone, { f: 190, type: 'sawtooth', dur: CUT.smack - CUT.drone, gain: 0.035, a: 0.3, filter: 'lowpass', f2: 900, bus: 'amb' }); k.tone(CUT.drone, { f: 381, type: 'sawtooth', dur: CUT.smack - CUT.drone, gain: 0.015, a: 0.3, filter: 'lowpass', f2: 1400, bus: 'amb', minor: true });
    k.play('pop', w(10, '2017') - 0.12, { gain: 0.4 }); k.play('shutter', w(10, 'caught') - 0.1, { gain: 0.5 }); k.play('pop', w(10, 'canada') - 0.15, { gain: 0.35 });
    // smack: two taps (ivory on fish), a big smack, stunned wobble, gulp
    k.play('tock', w(11, 'tap', 0) + 0.05, { f: 900, gain: 0.55 }); k.play('tock', w(11, 'tap', 1) + 0.05, { f: 960, gain: 0.55 });
    k.play('slap', w(11, 'smack'), { gain: 0.7 }); k.play('impact', w(11, 'smack'), { gain: 0.45 }); k.tone(w(11, 'smack') + 0.1, { f: [[0, 900], [0.6, 500], [1.2, 800]], type: 'triangle', dur: 1.2, gain: 0.05, minor: true });
    k.play('pop', w(11, 'cod') - 0.15, { gain: 0.3 }); k.tone(w(11, 'dinner') - 0.1, { f: [[0, 260], [0.15, 90]], type: 'sine', dur: 0.22, gain: 0.5, a: 0.004 }); k.play('success', w(11, 'dinner') + 0.1, { gain: 0.2 });
    // europe: market murmur, gulls, coins
    k.play('whoosh', CUT.eu - 0.1, { dur: 0.4, gain: 0.3 }); amb(CUT.eu, CUT.throne - CUT.eu, 900, 0.12, 0.8); amb(CUT.eu, CUT.throne - CUT.eu, 350, 0.08, 0.6);
    k.tone(CUT.eu + 0.4, { f: [[0, 1900], [0.25, 1400], [0.35, 1700]], type: 'triangle', dur: 0.38, gain: 0.05, minor: true }); k.play('pop', w(12, 'europe') - 0.15, { gain: 0.35 });
    for (let i = 0; i < 4; i++) k.play('blip', w(12, 'no') - 0.2 + i * 0.08, { f: ['C6', 'E6', 'D6', 'G6'][i], gain: 0.3, minor: true });
    for (let i = 0; i < 14; i++) k.play('coin', w(13, 'sold') + i * 0.07, { gain: 0.15, minor: true }); k.play('sparkle', w(13, 'unicorn') - 0.1, { n: 5, gain: 0.3 }); k.play('pop', w(13, 'unicorn') - 0.12, { gain: 0.35 });
    // throne: a royal brass flourish (synth), crown pop, punch
    k.play('whoosh', CUT.throne - 0.1, { dur: 0.4, gain: 0.3 }); ['C5', 'E5', 'G5', 'C6'].forEach((n, i) => k.play('bell', w(14, 'kings') - 0.12 + i * 0.09, { f: n, gain: 0.12, minor: true }));
    k.play('impact', w(14, 'throne'), { gain: 0.4 }); k.play('pop', w(14, 'made') - 0.05, { gain: 0.35 }); k.play('pop', w(14, 'throne') - 0.1, { gain: 0.3 });
    // end: back to the sea, the question
    k.play('whoosh', CUT.end - 0.1, { dur: 0.4, gain: 0.3 }); splash(CUT.end + 0.1, 0.3); k.play('pop', w(15, 'think') - 0.1, { gain: 0.4 }); k.play('pop', w(15, 'horn') - 0.1, { gain: 0.4 }); k.play('ding', w(15, 'too') - 0.1, { f: 'G6', gain: 0.3 });
    splash(CUT.loop, 0.4);
  }
  function thumbnail(g, Wc, Hc) { explainer(g, Wc, Hc, 0.4); }
  window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
