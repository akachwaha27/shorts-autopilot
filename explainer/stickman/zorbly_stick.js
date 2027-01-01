// Zorbly house stickman ("Zed"), from Ashu's reference drawing (Dec 2026):
// white round head with three hair tufts, dot eyes, expressive brows, a sly half-smile, black T-shirt,
// cuffed blue denim shorts, thin outlined limbs, white sneakers. Canvas 2D, no dependencies.
//
// Use in a story:  node explainer/scripts/build.js <shell> <story.js> <out.html> --pre explainer/stickman/zorbly_stick.js
// then in the story:  const Z = window.ZStick;
//   Z.draw(ctx, x, y, scale, Z.pose('walk', t), t)        // x,y = ground point between the feet
//   Z.draw(ctx, x, y, s, Object.assign(Z.pose('point'), { face: 'shocked', flip: -1 }), t)
//   Z.draw(ctx, x, y, s, Z.blend(Z.pose('stand'), Z.pose('celebrate'), u), t)
// Returns { hands: [{x,y}, {x,y}], head: {x,y,r}, feet: [...] } in canvas coordinates (for props held in hand).
//
// Pose fields (all optional; angles in radians, 0 = limb hanging straight down, + = swings toward screen right
// before flip): legL/legR [hip, knee], armL/armR [shoulder, elbow], lean, headTilt, look [x,y] (pupil shift),
// face (name from Z.FACES or a face object), view 'front'|'side'|'back', flip (1 faces right, -1 faces left),
// rot (whole body, around the hips), air (px above the ground), anchor 'feet'|'hip' (hip: x,y is the hip point,
// for sitting and lying), pocketL/pocketR (hand in pocket), hL/hR / fL/fR (IK targets, hip-relative px),
// heldL/heldR (fn(ctx, x, y, angle) drawn in the hand), squash (1 = normal; <1 squashes, >1 stretches),
// shirt / shorts / skin colours, light (-1..1: key light from left..right, adds shading; rim: 'rgba(..)' rim-light colour),
// wind (0..1, hair sway), speed (lines), extras: ['sweat','blush','tears','zzz','?','!','vein','steam','hearts','stars','sparkle'].
// Costumes for other people (Dec 28 2026, all optional): shirt, pants (colour), long (long trousers), longSleeve, wide (1 = Zed,
// 1.4 = stout), skirt (colour: ankle-length skirt instead of trousers), hair(c, R, d, view, t) replaces the tufts (null = bald),
// face2(c, fx, d, R) drawn on the face (glasses, moustache), hat(c, R, d, view) drawn over the head, front(c, R) drawn on the
// torso (tie, apron, badge; R(u, v) maps torso coordinates), shoes (colour), talk (0..1 mouth opening for a speaker), smile (1 = talks with a smile).
(function () {
  const TAU = Math.PI * 2;
  const INK = '#141418', WHITE = '#ffffff', SHIRT = '#1d1d22', SHIRT_HI = '#34343c', DENIM = '#5f8fc4', DENIM_D = '#4a77ab', DENIM_L = '#7aa6d6', SOLE = '#d9dde3', BLUSH = 'rgba(240,120,130,0.55)';
  const L = { head: 82, neck: 26, spine: 150, thigh: 108, shin: 118, upper: 98, fore: 92, hipW: 22, shW: 50, shoeH: 30 };
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;

  // ---------- low-level drawing ----------
  function path(c, pts, close) { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); if (close) c.closePath(); }
  function stroke(c, lw, col = INK) { c.lineWidth = lw; c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); }
  function fillStroke(c, fill, lw = 6) { c.fillStyle = fill; c.fill(); stroke(c, lw); }
  function ell(c, x, y, rx, ry, fill, lw = 6, rot = 0) { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) stroke(c, lw); }
  function limbLine(c, pts, w = 7) { path(c, pts); stroke(c, w + 7); path(c, pts); stroke(c, w, WHITE); }
  const dirv = (a) => [Math.sin(a), Math.cos(a)];
  function tube(c, x0, y0, a, len, w0, w1, fill, lw = 6) { const [dx, dy] = dirv(a), px = dy, py = -dx;
    path(c, [[x0 + px * w0 / 2, y0 + py * w0 / 2], [x0 + dx * len + px * w1 / 2, y0 + dy * len + py * w1 / 2], [x0 + dx * len - px * w1 / 2, y0 + dy * len - py * w1 / 2], [x0 - px * w0 / 2, y0 - py * w0 / 2]], true); fillStroke(c, fill, lw); }

  // 2-bone IK: target (tx,ty) relative to the root joint; returns [a1, a2] in this rig's angle convention.
  function ik(tx, ty, l1, l2, bend = 1) { const d = clamp(Math.hypot(tx, ty), 1e-3, l1 + l2 - 1e-3), base = Math.atan2(tx, ty);
    const al = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), be = Math.acos(clamp((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2), -1, 1));
    return [base + bend * al, -bend * (Math.PI - be)]; }
  function fk(x0, y0, a1, a2, l1, l2) { const x1 = x0 + Math.sin(a1) * l1, y1 = y0 + Math.cos(a1) * l1; return [[x0, y0], [x1, y1], [x1 + Math.sin(a1 + a2) * l2, y1 + Math.cos(a1 + a2) * l2]]; }

  // ---------- parts ----------
  function shoe(c, x, y, dir, rot, col) { // x,y = ankle; dir 1 toe right, -1 toe left
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(dir, 1);
    path(c, [[-16, 4], [-20, 22], [40, 26], [50, 20], [48, 10], [30, 4], [14, -2], [-6, -6]], true); fillStroke(c, col || WHITE, 6);
    path(c, [[-19, 18], [49, 18]]); stroke(c, 4);                       // sole line
    path(c, [[-18, 22], [-19, 18], [49, 18], [48, 23], [40, 26]]); c.fillStyle = SOLE; c.fill();
    path(c, [[6, 0], [12, 8]]); stroke(c, 3.5); path(c, [[16, 3], [22, 10]]); stroke(c, 3.5); // laces
    c.restore(); }
  function hand(c, x, y, a, fist) { ell(c, x, y, fist ? 12 : 11, fist ? 12 : 11, WHITE, 5);
    if (!fist) { const [dx, dy] = dirv(a); path(c, [[x + dx * 6 - dy * 7, y + dy * 6 + dx * 7], [x + dx * 14 - dy * 9, y + dy * 14 + dx * 9]]); stroke(c, 4); } }

  // ---------- faces ----------
  // eyes: dot | wide | tiny | closed | happy | sad | x | spiral | heart | star | wink | half | squint | tear | cry | glare | look
  // brows: [lAngle, rAngle, lRaise, rRaise] (+angle = outer end up), or null; mouth: see drawMouth
  const FACES = {
    smirk: { eyes: 'dot', brows: [0.05, 0.35, 0, 8], mouth: 'smirk' },            // the reference drawing
    neutral: { eyes: 'dot', brows: [0, 0, 0, 0], mouth: 'flat' },
    happy: { eyes: 'dot', brows: [0.15, 0.15, 4, 4], mouth: 'smile' },
    grin: { eyes: 'happy', brows: [0.2, 0.2, 6, 6], mouth: 'grin' },
    laugh: { eyes: 'closed', brows: [0.25, 0.25, 8, 8], mouth: 'laugh', extras: ['tears'] },
    joy: { eyes: 'happy', brows: [0.3, 0.3, 10, 10], mouth: 'laugh', extras: ['sparkle'] },
    sad: { eyes: 'sad', brows: [-0.45, -0.45, 6, 6], mouth: 'frown' },
    cry: { eyes: 'cry', brows: [-0.5, -0.5, 8, 8], mouth: 'wail', extras: ['tears'] },
    angry: { eyes: 'glare', brows: [-0.5, -0.5, -4, -4], mouth: 'grit', extras: ['vein'] },
    furious: { eyes: 'glare', brows: [-0.7, -0.7, -6, -6], mouth: 'roar', extras: ['vein', 'steam'], red: 0.7 },
    shocked: { eyes: 'wide', brows: [0.25, 0.25, 16, 16], mouth: 'O', extras: ['!'] },
    scared: { eyes: 'wide', brows: [-0.5, -0.5, 14, 14], mouth: 'wavy', extras: ['sweat'], shake: 1 },
    surprised: { eyes: 'wide', brows: [0.2, 0.2, 14, 14], mouth: 'o' },
    confused: { eyes: 'dot', brows: [0.4, -0.3, 10, -2], mouth: 'side', extras: ['?'] },
    thinking: { eyes: 'look', look: [10, -10], brows: [0.1, 0.35, 0, 8], mouth: 'side' },
    smug: { eyes: 'half', brows: [0.1, 0.45, 2, 10], mouth: 'smirk' },
    bored: { eyes: 'half', brows: [0, 0, -2, -2], mouth: 'flat' },
    sleepy: { eyes: 'half', brows: [-0.1, -0.1, 0, 0], mouth: 'o', extras: ['zzz'] },
    asleep: { eyes: 'closed', brows: null, mouth: 'o', extras: ['zzz'] },
    wink: { eyes: 'wink', brows: [0.2, -0.1, 6, 0], mouth: 'grin', extras: ['sparkle'] },
    love: { eyes: 'heart', brows: [0.2, 0.2, 8, 8], mouth: 'smile', extras: ['hearts', 'blush'] },
    dizzy: { eyes: 'spiral', brows: null, mouth: 'wavy', extras: ['stars'] },
    knocked: { eyes: 'x', brows: null, mouth: 'tongue', extras: ['stars'] },
    disgust: { eyes: 'squint', brows: [-0.3, 0.2, 0, 6], mouth: 'yuck' },
    determined: { eyes: 'glare', brows: [-0.35, -0.35, -2, -2], mouth: 'flat', extras: ['sparkle'] },
    embarrassed: { eyes: 'dot', look: [0, 6], brows: [-0.3, -0.3, 6, 6], mouth: 'wavy', extras: ['blush', 'sweat'] },
    nervous: { eyes: 'dot', look: [-8, 0], brows: [-0.35, -0.35, 8, 8], mouth: 'grit', extras: ['sweat'] },
    scream: { eyes: 'wide', brows: [-0.4, -0.4, 16, 16], mouth: 'scream', shake: 1 },
    excited: { eyes: 'star', brows: [0.3, 0.3, 12, 12], mouth: 'laugh', extras: ['sparkle'] },
    suspicious: { eyes: 'squint', look: [10, 0], brows: [-0.3, 0.1, -2, 4], mouth: 'flat' },
    pain: { eyes: 'squint', brows: [-0.5, -0.5, 4, 4], mouth: 'grit', extras: ['sweat'] },
    eating: { eyes: 'happy', brows: [0.15, 0.15, 4, 4], mouth: 'chew' },
    mega: { eyes: 'wide', brows: [0.35, 0.35, 18, 18], mouth: 'mega', shake: 1 },   // pair with headSY 1.6-2.4: the reference-style stretch scream
    whistle: { eyes: 'look', look: [8, -8], brows: [0.2, 0.2, 8, 8], mouth: 'whistle' },
  };
  function drawMouth(c, m, x, y, t, side) {
    const k = side ? 0.7 : 1;
    switch (m) {
      case 'smirk': c.beginPath(); c.moveTo(x - 24 * k, y - 2); c.quadraticCurveTo(x + 2, y + 16, x + 28 * k, y - 10); stroke(c, 5.5); break;
      case 'smile': c.beginPath(); c.moveTo(x - 24 * k, y - 4); c.quadraticCurveTo(x, y + 18, x + 24 * k, y - 4); stroke(c, 5.5); break;
      case 'flat': path(c, [[x - 16 * k, y + 2], [x + 16 * k, y + 2]]); stroke(c, 5.5); break;
      case 'frown': c.beginPath(); c.moveTo(x - 20 * k, y + 10); c.quadraticCurveTo(x, y - 6, x + 20 * k, y + 10); stroke(c, 5.5); break;
      case 'side': c.beginPath(); c.moveTo(x - 4, y + 4); c.quadraticCurveTo(x + 12, y + 2, x + 22 * k, y - 6); stroke(c, 5.5); break;
      case 'grin': c.beginPath(); c.moveTo(x - 28 * k, y - 6); c.quadraticCurveTo(x, y + 30, x + 28 * k, y - 6); c.closePath(); fillStroke(c, WHITE, 5); break;
      case 'laugh': c.beginPath(); c.moveTo(x - 28 * k, y - 8); c.quadraticCurveTo(x, y + 40, x + 28 * k, y - 8); c.closePath(); fillStroke(c, '#7a2b35', 5);
        c.save(); c.clip(); ell(c, x, y + 24, 14, 10, '#ef7f8f', 0); c.restore(); break;
      case 'mega': { c.beginPath(); c.ellipse(x, y + 20, 40 * k, 44, 0, 0, TAU); fillStroke(c, '#5a2430', 5.5); c.save(); c.clip(); ell(c, x, y + 52, 26 * k, 18, '#ef7f8f', 0); c.fillStyle = WHITE; c.fillRect(x - 30 * k, y - 26, 60 * k, 14); c.restore(); break; }
      case 'o': ell(c, x, y + 4, 8, 10, '#5a2430', 5); break;
      case 'O': ell(c, x, y + 8, 16, 22, '#5a2430', 5); break;
      case 'scream': case 'roar': case 'wail': { const h = m === 'wail' ? 20 : 30; c.beginPath(); c.moveTo(x - 22 * k, y - 4); c.quadraticCurveTo(x, y - 10, x + 22 * k, y - 4); c.quadraticCurveTo(x + 18 * k, y + h + 6, x, y + h + 8); c.quadraticCurveTo(x - 18 * k, y + h + 6, x - 22 * k, y - 4); fillStroke(c, '#5a2430', 5);
        if (m === 'roar') { path(c, [[x - 18, y - 2], [x + 18, y - 2]]); stroke(c, 7, WHITE); } break; }
      case 'grit': c.beginPath(); c.roundRect(x - 26 * k, y - 8, 52 * k, 22, 6); fillStroke(c, WHITE, 5); path(c, [[x - 26 * k, y + 3], [x + 26 * k, y + 3]]); stroke(c, 3); for (let i = 1; i < 4; i++) { path(c, [[x - 26 * k + i * 13 * k, y - 8], [x - 26 * k + i * 13 * k, y + 14]]); stroke(c, 3); } break;
      case 'wavy': c.beginPath(); for (let i = 0; i <= 8; i++) c.lineTo(x - 20 * k + i * 5 * k, y + 4 + Math.sin(i * 1.7 + t * 20) * 4); stroke(c, 5); break;
      case 'tongue': path(c, [[x - 18, y], [x + 18, y]]); stroke(c, 5); c.beginPath(); c.moveTo(x + 2, y); c.quadraticCurveTo(x + 6, y + 22, x + 16, y + 2); fillStroke(c, '#ef7f8f', 4); break;
      case 'yuck': c.beginPath(); c.moveTo(x - 20 * k, y + 6); c.lineTo(x - 8, y - 2); c.lineTo(x + 4, y + 6); c.lineTo(x + 18 * k, y - 2); stroke(c, 5); break;
      case 'chew': { const o = (Math.sin(t * 14) + 1) / 2; ell(c, x, y + 4, 14, 3 + o * 8, '#5a2430', 5); break; }
      case 'whistle': ell(c, x + 6, y + 4, 6, 6, '#5a2430', 4); break;
      default: break; } }
  function drawEye(c, kind, x, y, lx, ly, t, u, side) {
    const blink = (kind === 'dot' || kind === 'look') && ((t * 0.8 + 0.37) % 3.3) < 0.11;
    const s = side ? 0.9 : 1;
    if (blink || kind === 'closed' || (kind === 'wink' && u > 0)) { c.beginPath(); c.moveTo(x - 9, y + 1); c.quadraticCurveTo(x, y + 7, x + 9, y + 1); stroke(c, 5); return; }
    switch (kind) {
      case 'dot': case 'look': case 'wink': ell(c, x + lx * 0.4, y + ly * 0.4, 7 * s, 10 * s, INK, 0); ell(c, x + lx * 0.4 + 2, y + ly * 0.4 - 4, 2.2, 2.6, WHITE, 0); break;
      case 'tiny': ell(c, x + lx * 0.3, y + ly * 0.3, 4, 5, INK, 0); break;
      case 'wide': ell(c, x, y, 15, 18, WHITE, 5); ell(c, x + lx * 0.5, y + ly * 0.5, 5, 6, INK, 0); break;
      case 'happy': c.beginPath(); c.moveTo(x - 10, y + 4); c.quadraticCurveTo(x, y - 10, x + 10, y + 4); stroke(c, 5); break;
      case 'sad': ell(c, x, y + 2, 7, 9, INK, 0); ell(c, x + 2, y - 2, 2.2, 2.6, WHITE, 0); break;
      case 'cry': c.beginPath(); c.moveTo(x - 10, y - 2); c.quadraticCurveTo(x, y + 8, x + 10, y - 2); stroke(c, 5); break;
      case 'half': ell(c, x + lx * 0.4, y + 2, 7, 6, INK, 0); path(c, [[x - 11, y - 2], [x + 11, y - 2]]); stroke(c, 5); break;
      case 'squint': path(c, [[x - 11 * u, y - 5], [x + 9 * u, y], [x - 11 * u, y + 5]]); stroke(c, 5); break;
      case 'glare': ell(c, x + lx * 0.4, y + 2, 7, 8, INK, 0); break;
      case 'x': path(c, [[x - 9, y - 9], [x + 9, y + 9]]); stroke(c, 5); path(c, [[x + 9, y - 9], [x - 9, y + 9]]); stroke(c, 5); break;
      case 'spiral': c.beginPath(); for (let i = 0; i < 40; i++) { const a = i * 0.45 + t * 8 * u, r = i * 0.32; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } stroke(c, 3.5); break;
      case 'heart': { const p = 1 + Math.sin(t * 10) * 0.12; c.save(); c.translate(x, y); c.scale(p, p); c.beginPath(); c.moveTo(0, 10); c.bezierCurveTo(-18, -2, -10, -18, 0, -8); c.bezierCurveTo(10, -18, 18, -2, 0, 10); fillStroke(c, '#e8476a', 3); c.restore(); break; }
      case 'star': { c.save(); c.translate(x, y); c.rotate(t * 2); c.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 5 : 13, b = k * Math.PI / 5 - Math.PI / 2; c.lineTo(Math.cos(b) * r, Math.sin(b) * r); } c.closePath(); fillStroke(c, '#f4cf3e', 3); c.restore(); break; }
      default: ell(c, x, y, 7, 10, INK, 0); } }
  function drawHead(c, hx, hy, f, o, t) {
    const R = L.head, view = o.view || 'front', d = o.flip || 1, side = view === 'side';
    const shake = f.shake ? Math.sin(t * 70) * 2.5 : 0;
    c.save(); c.translate(hx + shake, hy); c.rotate(o.headTilt || 0);
    // headSY/headSX (Dec 28 2026, from the reference study): rubber-hose head stretch anchored at the chin; 1.6-2.4 + face 'mega' for a scream
    if (o.headSY || o.headSX) { c.translate(0, R); c.scale(o.headSX || 1 / Math.sqrt(o.headSY || 1), o.headSY || 1); c.translate(0, -R); }
    const red = clamp(f.red || o.red || 0); const skin = red ? `rgb(255,${(255 - 120 * red) | 0},${(255 - 130 * red) | 0})` : (o.skin || WHITE);
    ell(c, 0, 0, R, R * 0.98, skin, 6.5);
    if (o.light !== undefined && o.light !== null) { const lx = o.light; c.save(); c.beginPath(); c.ellipse(0, 0, R - 3, R * 0.98 - 3, 0, 0, TAU); c.clip();
      c.fillStyle = o.shadeCol || 'rgba(60,70,110,0.16)'; c.beginPath(); c.arc(-lx * R * 0.55, R * 0.1, R * 1.05, 0, TAU); c.rect(R * 2, -R * 2, -R * 4, R * 4); c.fill('evenodd');
      if (o.rim) { c.strokeStyle = o.rim; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, R - 6, -Math.PI / 2 + lx * 1.2 - 0.9, -Math.PI / 2 + lx * 1.2 + 0.9); c.stroke(); } c.restore(); }
    // hair: three tufts, a little to the side the face turns
    const hb = view === 'back' ? 0 : 8 * d;
    const hw = (o.wind || 0) * 14, hsw = (k) => hw * (0.8 + 0.3 * Math.sin(t * 7 + k * 1.3));
    if (o.hair !== undefined) { if (o.hair) o.hair(c, R, d, view, t); } else for (const [dx, h, bend, k] of [[-12, 30, -6, 0], [2, 38, 4, 1], [16, 26, 10, 2]]) { c.beginPath(); c.moveTo(hb + dx, -R + 3); c.quadraticCurveTo(hb + dx + bend * 0.4 + hsw(k) * 0.4, -R - h * 0.6, hb + dx + bend + hsw(k), -R - h + Math.abs(hsw(k)) * 0.3); stroke(c, 5); }
    if (view !== 'back') {
      const fx = side ? 36 * d : 10 * d, sp = side ? 13 : 25, [lx, ly] = o.look || f.look || [0, 0];
      const ey = -6;
      for (const u of [-1, 1]) {
        if (side && u === -d) continue;                       // profile: only the near eye
        const ex = fx + u * sp, eyk = f.eyes || 'dot';
        drawEye(c, eyk, ex, ey, lx + (side ? 6 * d : 0), ly, t, u, side);
        if (f.brows) { const ba = f.brows[u < 0 ? 0 : 1], br = f.brows[u < 0 ? 2 : 3], by = ey - 26 - br;
          const w = 13; path(c, [[ex - w * u * -1 - (u < 0 ? 0 : 0), by + Math.sin(ba) * w * 0], [ex, by], [ex + w * u, by - Math.sin(ba) * w]]);
          c.beginPath(); c.moveTo(ex - w * u, by + Math.sin(ba) * w * 0.6); c.quadraticCurveTo(ex, by - 3, ex + w * u, by - Math.sin(ba) * w); stroke(c, 5); }
      }
      if (f.extras && f.extras.includes('blush')) for (const u of [-1, 1]) if (!(side && u === -d)) ell(c, fx + u * (sp + 14), 20, 13, 7, BLUSH, 0);
      if (o.talk > 0.08 && o.smile) { const q = o.talk, mx = fx + (side ? 4 * d : 2 * d), w = side ? 16 : 25; c.beginPath(); c.moveTo(mx - w, 30); c.quadraticCurveTo(mx, 36, mx + w, 30); c.quadraticCurveTo(mx + w * 0.8, 38 + q * 26, mx, 40 + q * 27); c.quadraticCurveTo(mx - w * 0.8, 38 + q * 26, mx - w, 30); c.closePath(); fillStroke(c, '#7a2b35', 5); if (q > 0.45) ell(c, mx, 36 + q * 18, 11, 5, '#ef7f8f', 0); }
      else if (o.talk > 0.08) { const q = o.talk; ell(c, fx + (side ? 4 * d : 2 * d), 38, (side ? 11 : 17) - q * 2, 4 + q * 15, '#5a2430', 5); if (q > 0.45) ell(c, fx + (side ? 4 * d : 2 * d), 38 + q * 9, 8, 4, '#ef7f8f', 0); } else drawMouth(c, o.mouth || f.mouth || 'smirk', fx + (side ? 4 * d : 2 * d), 36, t, side);
      if (o.face2) o.face2(c, fx, d, R, side, sp);
      if (f.extras && f.extras.includes('tears')) for (const u of [-1, 1]) { if (side && u === -d) continue; const q = (t * 1.6 + (u > 0 ? 0.5 : 0)) % 1; ell(c, fx + u * sp + u * 6, 6 + q * 40, 5, 8, '#8fd0f4', 3); }
      if (f.extras && f.extras.includes('vein')) for (let k = -1; k <= 1; k++) { const a = -0.72 + k * 0.3; path(c, [[fx * 0.3 + Math.cos(a) * (R + 16) , Math.sin(a) * (R + 16)], [fx * 0.3 + Math.cos(a) * (R + 42), Math.sin(a) * (R + 42)]]); stroke(c, 8, '#d8384a'); } // anger = three straight dashes off the head (Jan 1 2027: the old 4-hook manga vein read as a swastika)
    }
    if (o.hat) o.hat(c, R, d, view, t);
    c.restore();
    // floating extras (not rotated with the head)
    const ex = f.extras || [], X = hx + shake, Y = hy;
    if (ex.includes('sweat')) { const q = (t * 1.2) % 1; c.save(); c.globalAlpha = 1 - q * 0.6; c.translate(X - 70 * d, Y - 30 + q * 50); c.beginPath(); c.moveTo(0, -14); c.quadraticCurveTo(11, 4, 0, 9); c.quadraticCurveTo(-11, 4, 0, -14); fillStroke(c, '#8fd0f4', 3); c.restore(); }
    if (ex.includes('zzz')) { c.font = '700 34px Fredoka, sans-serif'; c.fillStyle = INK; for (let i = 0; i < 3; i++) { const q = (t * 0.6 + i / 3) % 1; c.globalAlpha = 1 - q; c.fillText('z', X + 70 + q * 60, Y - 60 - q * 90 - i * 4); } c.globalAlpha = 1; }
    if (ex.includes('?') || ex.includes('!')) { const ch = ex.includes('?') ? '?' : '!', b = Math.sin(t * 6) * 4; c.font = '800 70px Fredoka, sans-serif'; c.lineWidth = 8; c.strokeStyle = INK; c.fillStyle = ch === '!' ? '#e8474a' : '#f4cf3e'; c.strokeText(ch, X + 78, Y - 76 + b); c.fillText(ch, X + 78, Y - 76 + b); }
    if (ex.includes('steam')) for (const u of [-1, 1]) { const q = (t * 2 + (u > 0 ? 0.5 : 0)) % 1; c.save(); c.globalAlpha = 1 - q; ell(c, X + u * (80 + q * 30), Y - 60 - q * 50, 14 + q * 14, 10 + q * 10, '#eef0f3', 3); c.restore(); }
    if (ex.includes('hearts')) for (let i = 0; i < 3; i++) { const q = (t * 0.7 + i / 3) % 1; c.save(); c.globalAlpha = 1 - q; c.translate(X + (i - 1) * 60, Y - 100 - q * 80); c.scale(1.4, 1.4); c.beginPath(); c.moveTo(0, 10); c.bezierCurveTo(-18, -2, -10, -18, 0, -8); c.bezierCurveTo(10, -18, 18, -2, 0, 10); fillStroke(c, '#e8476a', 2.5); c.restore(); }
    if (ex.includes('stars')) for (let i = 0; i < 4; i++) { const a = t * 5 + i * TAU / 4; c.save(); c.translate(X + Math.cos(a) * 100, Y - 92 + Math.sin(a) * 22); c.rotate(t * 4); c.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 8 : 19, b = k * Math.PI / 5; c.lineTo(Math.cos(b) * r, Math.sin(b) * r); } c.closePath(); fillStroke(c, '#f4cf3e', 3); c.restore(); }
    if (ex.includes('sparkle')) { const p = 0.7 + 0.3 * Math.sin(t * 12); c.save(); c.translate(X + 84 * d, Y - 70); c.scale(p, p); c.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? 5 : 20, b = k * Math.PI / 4; c.lineTo(Math.cos(b) * r, Math.sin(b) * r); } c.closePath(); fillStroke(c, WHITE, 3); c.restore(); }
  }

  // ---------- body ----------
  function draw(c, x, y, s, o = {}, t = 0) {
    const view = o.view || 'front', d = o.flip || 1, side = view === 'side', back = view === 'back';
    const f = typeof o.face === 'object' ? o.face : (FACES[o.face || 'smirk'] || FACES.smirk);
    const lean = o.lean || 0, breathe = Math.sin(t * 2.3) * 1.6;
    const wd = o.wide || 1, hipW = (side ? 8 : L.hipW) * (wd > 1 ? 1 + (wd - 1) * 0.8 : wd), shW = (side ? 32 : L.shW) * wd;
    const PANT = o.pants || DENIM, PANT_D = o.pantsD || (o.pants ? 'rgba(0,0,0,0.28)' : DENIM_D), SH = o.shirt || SHIRT, SHH = o.shirt ? 'rgba(0,0,0,0.22)' : SHIRT_HI;
    // legs (hip-relative), with optional IK
    const legA = (k) => { const tg = o['f' + k]; return tg ? ik(tg[0] - (k === 'L' ? -hipW : hipW), tg[1], L.thigh, L.shin, -1) : (o['leg' + k] || [k === 'L' ? -0.06 : 0.06, 0]).map((a) => a * d); };
    const LL = legA('L'), LR = legA('R');
    const legPts = { L: fk(-hipW, 0, LL[0], LL[1], L.thigh, L.shin), R: fk(hipW, 0, LR[0], LR[1], L.thigh, L.shin) };
    // ground: lowest shoe bottom sits on y (unless anchored at the hip)
    const sq = o.squash || 1;
    let oy;
    if (o.anchor === 'hip') oy = 0; else { const low = Math.max(legPts.L[2][1], legPts.R[2][1]) + 26; oy = -low - (o.air || 0); }
    c.save(); c.translate(x, y); c.scale(s / Math.sqrt(sq), s * sq); c.translate(0, oy); if (o.rot) c.rotate(o.rot);
    const out = { hands: [], feet: [], head: null };
    const toCanvas = (px, py) => { const m = c.getTransform(), p = new DOMPoint(px, py).matrixTransform(m); return { x: p.x, y: p.y }; };
    // spine frame
    const shX = Math.sin(lean) * -(-L.spine), shY = -Math.cos(lean) * L.spine - breathe;
    const sx = -shX * 0 + Math.sin(lean) * L.spine, sy = shY;
    const neckTop = [sx + Math.sin(lean) * L.neck, sy - Math.cos(lean) * L.neck];
    const headC = [neckTop[0] + Math.sin(lean) * (L.head - 6), neckTop[1] - Math.cos(lean) * (L.head - 6)];
    const armRoot = (k) => { const u = k === 'L' ? -1 : 1; return [sx + Math.cos(lean) * u * (shW - 8), sy + Math.sin(lean) * u * (shW - 8) + 10]; };
    const armA = (k) => { const r = armRoot(k), tg = o['h' + k];
      if (o['pocket' + k]) { const u = k === 'L' ? -1 : 1; return ik(u * (side ? 4 : 44) - r[0], 18 - r[1], L.upper, L.fore, u * (side ? -d : 1)); }
      return tg ? ik(tg[0] - r[0], tg[1] - r[1], L.upper, L.fore, (k === 'L' ? 1 : -1) * (o.elbow || 1)) : (o['arm' + k] || [k === 'L' ? -0.22 : 0.22, k === 'L' ? -0.12 : 0.12]).map((a) => a * d); };
    const AL = armA('L'), AR = armA('R');
    const armPts = { L: fk(...armRoot('L'), AL[0], AL[1], L.upper, L.fore), R: fk(...armRoot('R'), AR[0], AR[1], L.upper, L.fore) };
    // which side is far (drawn first, shaded) in profile: the limb on the opposite side of the facing direction
    const farK = d > 0 ? 'L' : 'R', nearK = farK === 'L' ? 'R' : 'L';
    const legOrder = side ? [farK, nearK] : ['L', 'R'];
    const drawLegLower = (k) => { const p = legPts[k]; limbLine(c, [p[1], p[2]], 6.5); const sa = Math.atan2(p[2][0] - p[1][0], p[2][1] - p[1][1]);
      const toe = side ? d : (k === 'L' ? -1 : 1) * (back ? -0.0001 : 1); shoe(c, p[2][0], p[2][1] + 4, Math.sign(toe) || d, -sa * 0.85 * Math.sign(toe || 1), o.shoes); out.feet.push(toCanvas(p[2][0], p[2][1] + 26)); };
    const drawShortsLeg = (k) => { const p = legPts[k], a = Math.atan2(p[1][0] - p[0][0], p[1][1] - p[0][1]);
      const len = L.thigh * 0.78; if (o.skirt) return; if (o.long) { const b = Math.atan2(p[2][0] - p[1][0], p[2][1] - p[1][1]), w0 = 54 * (wd > 1 ? 1 + (wd - 1) * 0.6 : 1); tube(c, p[1][0], p[1][1] - 8, b, L.shin * 0.92, 46, 44, PANT, 6); tube(c, p[0][0], p[0][1] + 6, a, L.thigh, w0, 48, PANT, 6); ell(c, p[1][0], p[1][1], 20, 20, PANT, 0); return; }
      tube(c, p[0][0], p[0][1] + 6, a, len, 54, 58, PANT, 6);
      const [dx, dy] = dirv(a); tube(c, p[0][0] + dx * (len - 14), p[0][1] + 6 + dy * (len - 14), a, 18, 64, 64, PANT_D, 5);
      if (!side) { path(c, [[p[0][0] + dx * 30 + (k === 'L' ? -1 : 1) * 10, p[0][1] + 20], [p[0][0] + dx * 40 + (k === 'L' ? -1 : 1) * 18, p[0][1] + 44]]); stroke(c, 3, DENIM_D); } };
    const waist = () => { c.beginPath(); c.roundRect(-hipW - 30, -14, (hipW + 30) * 2, 44, 10); fillStroke(c, o.skirt || PANT, 6);
      if (o.skirt) { const w = hipW + 34, kx = (legPts.L[2][0] + legPts.R[2][0]) / 2, ky = Math.max(legPts.L[2][1], legPts.R[2][1]) - (o.hem == null ? 16 : o.hem), sw = Math.sin(t * 2.2) * 5, hw = w + (o.flare == null ? 34 : o.flare); c.beginPath(); c.moveTo(-w, -8); c.quadraticCurveTo(kx * 0.4 - w - 8, ky * 0.5, kx - hw + sw, ky); c.quadraticCurveTo(kx + sw, ky + 16, kx + hw + sw, ky); c.quadraticCurveTo(kx * 0.4 + w + 8, ky * 0.5, w, -8); c.closePath(); fillStroke(c, o.skirt, 6); for (const u of [-0.45, 0.1, 0.5]) { path(c, [[u * w, 30], [kx + u * hw + sw, ky - 6]]); stroke(c, 3, 'rgba(0,0,0,0.25)'); } }
      if (!o.pants && !o.skirt && !side && !back) { path(c, [[0, -10], [0, 26]]); stroke(c, 3, DENIM_D); path(c, [[-hipW - 26, 10], [-hipW - 6, -10]]); stroke(c, 3, DENIM_D); path(c, [[hipW + 26, 10], [hipW + 6, -10]]); stroke(c, 3, DENIM_D); } };
    const drawArm = (k, part) => { const p = armPts[k], a1 = Math.atan2(p[1][0] - p[0][0], p[1][1] - p[0][1]), a2 = Math.atan2(p[2][0] - p[1][0], p[2][1] - p[1][1]);
      if (part !== 'sleeve') { limbLine(c, [p[0], p[1], p[2]], 6.5); if (o.longSleeve) { tube(c, p[1][0], p[1][1], a2, L.fore * 0.8, 32, 34, SH, 6); tube(c, p[0][0], p[0][1] - 4, a1, L.upper + 4, 40, 33, SH, 6); ell(c, p[1][0], p[1][1], 14, 14, SH, 0); } if (!o['pocket' + k]) { hand(c, p[2][0], p[2][1], a2, o.fist); const held = o['held' + k]; if (held) { c.save(); held(c, p[2][0], p[2][1], a2); c.restore(); } } }
      out.hands[k === 'L' ? 0 : 1] = toCanvas(p[2][0], p[2][1]);
      if (part !== 'limb' && !o.longSleeve) tube(c, p[0][0], p[0][1] - 4, a1, L.upper * 0.48, 40, 44, SH, 6); };
    const tee = () => { c.save(); c.translate(0, 0); const w = shW, hw = hipW + 34, cl = Math.cos(lean), sl = Math.sin(lean);
      const P = (u, v) => [u * cl - v * sl * 0 + sl * -v, v * cl + u * sl]; // rotate (u, v) by lean around the hip
      const R = (u, v) => [u * cl - v * sl, u * sl + v * cl];
      const pts = side ? [R(-w + 2, -L.spine + 4), R(w - 2, -L.spine + 4), R(w + 4, -96), R(w + 8, 16), R(-w - 6, 16), R(-w - 4, -96)]
        : [R(-w, -L.spine + 10), R(-18, -L.spine - 2), R(18, -L.spine - 2), R(w, -L.spine + 10), R(w + 2, -70), R(hw, 16), R(-hw, 16), R(-w - 2, -70)];
      path(c, pts, true); fillStroke(c, SH, 6);
      if (o.light !== undefined && o.light !== null) { c.save(); path(c, pts, true); c.clip(); const lx = o.light; const g = c.createLinearGradient(-w * 1.2 * lx, 0, w * 1.2 * lx, 0); g.addColorStop(0, 'rgba(255,255,255,0.10)'); g.addColorStop(0.55, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,0.25)'); c.fillStyle = g; c.fillRect(-200, -300, 400, 400); c.restore(); }
      if (!back && !side) { const a = R(-16, -L.spine - 1), b = R(16, -L.spine - 1), m = R(0, -L.spine + 14); c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...m, ...b); stroke(c, 4, SHH); }
      const h1 = R(-hw + 8, 4), h2 = R(hw - 8, 4); path(c, [h1, h2]); stroke(c, 3, SHH); if (o.front && !back) o.front(c, R, side, d);
      c.restore(); };
    const pocketArms = ['L', 'R'].filter((k) => o['pocket' + k]), freeArms = ['L', 'R'].filter((k) => !o['pocket' + k]);
    // ----- paint order -----
    if (side) { drawArm(farK, 'limb'); drawArm(farK, 'sleeve'); }
    for (const k of legOrder) drawLegLower(k);
    for (const k of pocketArms) if (!(side && k === farK)) drawArm(k, 'limb');
    if (side) { drawShortsLeg(farK); waist(); drawShortsLeg(nearK); } else { drawShortsLeg('L'); drawShortsLeg('R'); waist(); }
    // arms that go BEHIND the body in front view (hand behind back) can be requested with o.behind = ['L']
    for (const k of (o.behind || [])) if (!side) drawArm(k, 'limb');
    // neck
    limbLine(c, [[sx, sy - 4], neckTop], 7);
    tee();
    if (back) { for (const k of freeArms) if (!(o.behind || []).includes(k)) drawArm(k, 'limb'); }
    for (const k of ['L', 'R']) if (!(side && k === farK)) drawArm(k, 'sleeve');
    out.head = toCanvas(headC[0], headC[1]); out.head.r = L.head * s;
    if (back) { drawHead(c, headC[0], headC[1], f, o, t); }
    else { for (const k of freeArms) if (!(side && k === farK) && !(o.behind || []).includes(k) && !(o.armsOver)) drawArm(k, 'limb'); drawHead(c, headC[0], headC[1], f, o, t);
      if (o.armsOver) for (const k of freeArms) if (!(side && k === farK)) drawArm(k, 'limb'); }
    // re-draw sleeves over the limb tops so the sleeve edge reads
    for (const k of freeArms) if (!(side && k === farK) && !back) { const p = armPts[k], a1 = Math.atan2(p[1][0] - p[0][0], p[1][1] - p[0][1]); if (!o.longSleeve) tube(c, p[0][0], p[0][1] - 4, a1, L.upper * 0.48, 40, 44, SH, 6); }
    c.restore();
    return out; }

  // ---------- pose library ----------
  // Every pose returns a fresh object; cycles take t (seconds) and loop. Combine with Object.assign for face/flip/view.
  const S = Math.sin;
  const POSES = {
    stand: () => ({ pocketL: 1, pocketR: 1, legL: [-0.07, 0], legR: [0.07, 0], face: 'smirk' }),          // the reference drawing
    idle: (t) => ({ armL: [-0.2, -0.15 + S(t * 2) * 0.03], armR: [0.2, 0.15], legL: [-0.07, 0], legR: [0.07, 0], lean: S(t * 1.1) * 0.02, face: 'neutral' }),
    wave: (t) => ({ armL: [-0.2, -0.1], hR: [118 + S(t * 9) * 26, -330], legL: [-0.07, 0], legR: [0.07, 0], face: 'happy' }),
    point: () => ({ armL: [-0.2, -0.1], armR: [1.75, 0.05], legL: [-0.07, 0], legR: [0.1, 0], face: 'smirk' }),
    pointUp: () => ({ armL: [-0.2, -0.1], armR: [2.9, 0.05], legL: [-0.07, 0], legR: [0.07, 0], face: 'excited' }),
    shrug: () => ({ armL: [-0.9, 1.9], armR: [0.9, -1.9], legL: [-0.07, 0], legR: [0.07, 0], headTilt: 0.12, face: 'confused' }),
    armsCrossed: () => ({ hL: [26, -86], hR: [-26, -96], armsOver: 1, legL: [-0.1, 0], legR: [0.1, 0], face: 'suspicious' }),
    handsOnHips: () => ({ hL: [-60, -6], hR: [60, -6], elbow: -1, legL: [-0.12, 0], legR: [0.12, 0], face: 'determined' }),
    think: () => ({ armL: [-0.15, -0.1], hR: [30, -190], legL: [-0.07, 0], legR: [0.07, 0], headTilt: 0.1, face: 'thinking', armsOver: 1 }),
    facepalm: () => ({ armL: [-0.15, -0.1], hR: [16, -238], legL: [-0.07, 0], legR: [0.07, 0], headTilt: 0.18, lean: 0.04, face: 'embarrassed', armsOver: 1 }),
    celebrate: (t) => ({ armL: [-2.6 + S(t * 10) * 0.12, 0.2], armR: [2.6 - S(t * 10) * 0.12, -0.2], legL: [-0.18, 0], legR: [0.18, 0], air: Math.max(0, S(t * 10)) * 30, face: 'joy', fist: 1 }),
    cheer: (t) => ({ armL: [-0.3, -0.2], armR: [2.7, -0.2], legL: [-0.07, 0], legR: [0.07, 0], face: 'excited', fist: 1, air: Math.max(0, S(t * 8)) * 20 }),
    scared: (t) => ({ hL: [-30 + S(t * 60) * 3, -200], hR: [30 + S(t * 60) * 3, -205], armsOver: 1, legL: [-0.2, 0.3], legR: [0.2, -0.3], lean: -0.05, face: 'scared' }),
    scream: (t) => ({ armL: [-2.4, -0.3], armR: [2.4, 0.3], legL: [-0.25, 0], legR: [0.25, 0], face: 'scream', headTilt: S(t * 40) * 0.05 }),
    angry: (t) => ({ armL: [-0.35, -0.6], armR: [0.35, 0.6], fist: 1, legL: [-0.16, 0], legR: [0.16, 0], lean: 0.05, face: 'furious', headTilt: S(t * 30) * 0.03 }),
    sad: () => ({ armL: [-0.05, 0], armR: [0.05, 0], legL: [-0.04, 0], legR: [0.04, 0], lean: 0.06, headTilt: 0.25, face: 'sad', look: [0, 10] }),
    cry: (t) => ({ hL: [-20, -215], hR: [20, -215], armsOver: 1, legL: [-0.07, 0.1], legR: [0.07, -0.1], headTilt: S(t * 8) * 0.05, face: 'cry' }),
    bow: () => ({ armL: [-0.05, 0], armR: [0.05, 0], legL: [-0.05, 0], legR: [0.05, 0], lean: 0.75, view: 'side', face: 'neutral' }),
    // locomotion (profile view)
    walk: (t, speed = 1) => { const p = t * 7 * speed; return { view: 'side', legL: [0.45 * S(p), Math.min(0, -0.6 * S(p + 1.2)) - 0.05], legR: [-0.45 * S(p), Math.min(0, 0.6 * S(p + 1.2)) - 0.05], armL: [-0.45 * S(p), -0.25], armR: [0.45 * S(p), -0.25], lean: 0.04, air: Math.abs(S(p)) * 6, face: 'neutral' }; },
    run: (t, speed = 1) => { const p = t * 12 * speed; return { view: 'side', legL: [0.85 * S(p) + 0.1, -0.4 - 0.8 * Math.max(0, S(p - 1.4))], legR: [-0.85 * S(p) + 0.1, -0.4 - 0.8 * Math.max(0, -S(p - 1.4))], armL: [-0.9 * S(p), -1.5], armR: [0.9 * S(p), -1.5], lean: 0.22, air: 18 + Math.abs(S(p)) * 22, face: 'determined', fist: 1 }; },
    sneak: (t) => { const p = t * 4; return { view: 'side', legL: [0.5 * S(p) + 0.25, -0.9], legR: [-0.5 * S(p) + 0.25, -0.9], hL: [70, -120], hR: [96, -128], lean: 0.18, face: 'suspicious', look: [10, 0] }; },
    tiptoe: (t) => { const p = t * 5; return { view: 'side', legL: [0.25 * S(p), -0.1], legR: [-0.25 * S(p), -0.1], hL: [40, -230], hR: [70, -150], lean: 0.05, air: 6, face: 'nervous' }; },
    // jump: u = 0..1 through the jump (crouch, take-off, air, land)
    jump: (u) => { const cr = u < 0.2 ? Math.sin((u / 0.2) * Math.PI / 2) : u > 0.85 ? Math.sin(((u - 0.85) / 0.15) * Math.PI) : 0, air = u >= 0.2 && u <= 0.9 ? Math.sin(((u - 0.2) / 0.7) * Math.PI) * 260 : 0;
      return { legL: [-0.35 - cr * 0.5 + (air ? -0.2 : 0), 0.9 * cr + (air ? 0.5 : 0)], legR: [0.35 + cr * 0.5 + (air ? 0.2 : 0), -0.9 * cr - (air ? 0.5 : 0)], armL: air ? [-2.6, 0.1] : [-0.5 + cr * 0.3, -0.4], armR: air ? [2.6, -0.1] : [0.5 - cr * 0.3, 0.4], air, squash: air ? 1.06 : 1 - cr * 0.12, face: air ? 'joy' : 'determined' }; },
    crouch: () => ({ legL: [-1.05, 1.0], legR: [1.05, -1.0], armL: [-0.55, -0.5], armR: [0.55, 0.5], lean: 0.05, face: 'suspicious' }),
    kneel: () => ({ view: 'side', legL: [1.4, -1.45], legR: [0.05, -1.6], armL: [0.3, -0.4], armR: [0.6, -0.6], face: 'neutral' }),
    sitChair: () => ({ view: 'side', anchor: 'hip', legL: [1.5, -1.5], legR: [1.45, -1.45], armL: [0.6, -0.9], armR: [0.75, -0.9], face: 'neutral' }),   // x,y = seat point
    sitFloor: () => ({ view: 'side', anchor: 'hip', legL: [1.35, -0.4], legR: [1.25, -0.2], armL: [-0.5, 0.2], armR: [-0.4, 0.1], lean: -0.15, face: 'bored' }),
    type: (t) => ({ view: 'side', anchor: 'hip', legL: [1.5, -1.5], legR: [1.45, -1.45], hL: [118 + S(t * 30) * 4, -90 + Math.abs(S(t * 30)) * 6], hR: [130 - S(t * 30) * 4, -94 + Math.abs(S(t * 31)) * 6], lean: 0.1, face: 'determined', look: [8, 8] }),
    lie: () => ({ anchor: 'hip', rot: -Math.PI / 2, armL: [-0.15, 0], armR: [0.6, 0.6], legL: [-0.05, 0], legR: [0.1, 0.2], face: 'asleep' }),          // x,y = hip point on the floor (y - 30)
    knockedOut: () => ({ anchor: 'hip', rot: Math.PI / 2, armL: [-2.0, 0.3], armR: [1.6, -0.6], legL: [-0.6, 0.9], legR: [0.2, -0.3], face: 'knocked' }),
    fall: (t) => ({ armL: [-2.4 + S(t * 25) * 0.4, 0.4], armR: [2.4 - S(t * 25) * 0.4, -0.4], legL: [-0.6 + S(t * 25) * 0.3, 0.6], legR: [0.5 - S(t * 25) * 0.3, -0.5], rot: 0.5, air: 120, face: 'scream' }),
    slip: (u) => ({ rot: -1.2 * u, legL: [1.6 * u, -0.2], legR: [1.0 * u, -0.6 * u], armL: [-2.5 * u, 0.3], armR: [2.2 * u, -0.3], air: 60 * Math.sin(u * Math.PI), face: 'shocked' }),
    // actions
    push: () => ({ view: 'side', legL: [-0.55, -0.15], legR: [0.45, -0.5], hL: [235, -165], hR: [245, -150], lean: 0.38, face: 'pain' }),
    pull: () => ({ view: 'side', legL: [0.6, -0.3], legR: [-0.2, -0.6], hL: [110, -120], hR: [140, -126], lean: -0.32, face: 'pain' }),
    carry: () => ({ hL: [-50, -96], hR: [50, -96], legL: [-0.12, 0], legR: [0.12, 0], lean: -0.05, face: 'pain' }),     // box between the hands
    lift: (u) => ({ legL: [-0.5 + u * 0.4, 1.0 - u * 0.95], legR: [0.5 - u * 0.4, -1.0 + u * 0.95], hL: [-40, lerp(-20, -330, u)], hR: [40, lerp(-20, -330, u)], face: u < 0.6 ? 'pain' : 'excited' }),
    throw: (u) => ({ view: 'side', armR: [lerp(-2.6, 1.8, u), lerp(-0.8, 0, u)], armL: [lerp(1.0, -0.6, u), -0.3], legL: [-0.35, -0.1], legR: [0.4, -0.25], lean: lerp(-0.2, 0.3, u), face: 'determined' }),
    kick: (u) => ({ view: 'side', legL: [-0.1, -0.1], legR: [lerp(-0.5, 1.7, Math.sin(u * Math.PI / 2)), lerp(-1.4, -0.1, u)], armL: [0.8, -0.4], armR: [-1.0, 0.3], lean: -0.15, face: 'determined' }),
    punch: (u) => ({ view: 'side', armR: [lerp(0.6, 1.62, u), lerp(-2.2, -0.02, u)], armL: [0.6, -2.0], fist: 1, legL: [-0.35, -0.1], legR: [0.35, -0.15], lean: 0.1 + u * 0.12, face: 'angry' }),
    fightStance: (t) => ({ view: 'side', armL: [0.9, -2.2], armR: [0.6, -2.3], fist: 1, legL: [-0.4, 0.1], legR: [0.4, -0.25], lean: 0.08, air: Math.abs(S(t * 8)) * 8, face: 'determined' }),
    dance: (t) => { const p = t * 6; return { armL: [-2.3 + S(p) * 0.5, -0.9], armR: [1.2 + S(p) * 0.6, 1.1], legL: [-0.3 + S(p) * 0.2, 0.3], legR: [0.25 + S(p) * 0.2, -0.3 * S(p)], lean: S(p) * 0.12, headTilt: S(p) * 0.15, air: Math.max(0, S(p * 2)) * 16, face: 'grin' }; },
    phone: () => ({ armL: [-0.2, -0.1], hR: [22, -150], legL: [-0.07, 0], legR: [0.07, 0], face: 'bored', look: [6, 14], headTilt: 0.15 }),
    call: () => ({ pocketL: 1, hR: [80, -262], legL: [-0.07, 0], legR: [0.07, 0], face: 'happy', headTilt: 0.1 }),
    eat: (t) => ({ armL: [-0.2, -0.1], hR: [24, -200 + Math.abs(S(t * 3)) * 40], legL: [-0.07, 0], legR: [0.07, 0], face: 'eating', armsOver: 1 }),
    yawn: (t) => ({ armL: [-2.7, -0.6], armR: [2.7, 0.6], legL: [-0.07, 0], legR: [0.07, 0], face: { eyes: 'closed', brows: [-0.2, -0.2, 4, 4], mouth: 'O' }, lean: S(t) * 0.04 }),
    sleepStand: (t) => ({ pocketL: 1, pocketR: 1, legL: [-0.07, 0], legR: [0.07, 0], headTilt: 0.35 + S(t * 1.5) * 0.04, face: 'asleep' }),
    hide: () => ({ legL: [-1.05, 1.0], legR: [1.05, -1.0], hL: [-30, -210], hR: [30, -210], armsOver: 1, face: 'scared' }),
    reach: () => ({ view: 'side', legL: [-0.1, 0], legR: [0.15, -0.1], armR: [2.75, -0.05], armL: [-0.3, -0.2], air: 14, face: 'determined', look: [6, -14] }),
    salute: () => ({ armL: [-0.1, -0.05], hR: [58, -282], legL: [-0.05, 0], legR: [0.05, 0], face: 'determined' }),
    thumbsUp: () => ({ armL: [-0.2, -0.1], armR: [1.3, -1.4], fist: 1, legL: [-0.07, 0], legR: [0.07, 0], face: 'wink' }),
  };
  function pose(name, t = 0, extra) { const fn = POSES[name]; if (!fn) throw new Error('ZStick: no pose ' + name); return Object.assign(fn(t, extra), {}); }
  // blend two poses (numbers and angle arrays interpolate; everything else snaps at u = 0.5)
  function blend(a, b, u) { const o = {}; const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    for (const k of keys) { const A = a[k], B = b[k];
      if (Array.isArray(A) && Array.isArray(B) && typeof A[0] === 'number') o[k] = A.map((v, i) => lerp(v, B[i], u));
      else if (typeof A === 'number' && typeof B === 'number') o[k] = lerp(A, B, u);
      else o[k] = u < 0.5 ? (A !== undefined ? A : B) : (B !== undefined ? B : A); }
    return o; }

  function head(c, x, y, s, face, t = 0, o = {}) { const f = typeof face === 'object' ? face : (FACES[face || 'smirk'] || FACES.smirk); c.save(); c.translate(x, y); c.scale(s, s); drawHead(c, 0, 0, f, o, t); c.restore(); }
  window.ZStick = { draw, head, pose, blend, POSES, FACES, ik, colors: { INK, SHIRT, DENIM, DENIM_D, WHITE }, dims: L, version: '1.1' };
})();
