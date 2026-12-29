// Zorbly zoo (Dec 28 2026): original cute flat animals for the Zorbly cast, in the soft two-tone style of Ashu's
// reference sheets (explainer/stickman/CAST.md). Our own designs, built from parts; never traced.
//   ZZoo.draw(ctx, x, y, s, 'dog', { pose: 'walk', face: 'happy', flip: -1 }, t)   // x,y = ground point, faces right by default
// Poses (quadrupeds): stand | walk | run | sit | lie | beg | jump | sleep.  Faces: same names as Zed/ZCast (happy, grin, sad,
// shocked, scared, love, sleepy, angry, confused, excited, yawn...) + extras ['!','?','zzz','sweat','tears','hearts'].
// Species: ZZoo.list().  Returns { head:{x,y,r}, mouth:{x,y} } in canvas px.
(function () {
  const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
  const shade = (hex, k) => { let r, g, b; if (hex[0] === '#') { const n = parseInt(hex.slice(1), 16); r = (n >> 16) & 255; g = (n >> 8) & 255; b = n & 255; } else [r, g, b] = hex.match(/[\d.]+/g).map(Number); const f = (v) => Math.round(clamp(k < 0 ? v * (1 + k) : v + (255 - v) * k, 0, 255)); return `rgb(${f(r)},${f(g)},${f(b)})`; };
  const OUT = 'rgba(40,30,30,0.0)'; // flat style: no hard outline, shapes read by tone
  // ---------- species (quadruped parts) ----------
  const Q = (o) => Object.assign({ kind: 'quad', len: 230, legH: 95, bodyRy: 62, headR: 58, legW: 34, neckX: 34, neckY: 46, ears: 'round', tail: 'thin', snout: 0.5, col: '#c8925a', belly: '#f4e3c6', nose: '#3a2a2a' }, o);
  const SP = {
    dog: Q({ col: '#d9a35f', belly: '#f6e6cc', ears: 'flop', earCol: '#a8703a', tail: 'wag', snout: 0.62, muzzle: '#f6e6cc' }),
    puppy: Q({ len: 180, legH: 70, bodyRy: 54, headR: 62, col: '#f0d2a8', belly: '#fff4e2', ears: 'flop', earCol: '#c8915a', tail: 'wag', snout: 0.5, muzzle: '#fff4e2', spots: '#c8915a' }),
    cat: Q({ len: 200, legH: 80, bodyRy: 48, headR: 54, col: '#9aa1ad', belly: '#e9ecf0', ears: 'point', tail: 'long', snout: 0.32, muzzle: '#e9ecf0', whiskers: 1, stripes: '#7a818d', nose: '#e88a96' }),
    fox: Q({ col: '#e8913a', belly: '#fff1de', ears: 'point', earTip: '#4a3020', tail: 'bushy', tailTip: '#fff1de', snout: 0.6, muzzle: '#fff1de', legCol: '#5a3a26', whiskers: 1 }),
    lion: Q({ len: 250, col: '#e4a74a', belly: '#f4d699', ears: 'round', tail: 'tuft', tuftCol: '#a8602a', snout: 0.45, muzzle: '#f4d699', mane: '#b86a2a', whiskers: 1 }),
    tiger: Q({ col: '#f0952e', belly: '#fff4e4', ears: 'round', tail: 'long', stripes: '#2a2422', snout: 0.42, muzzle: '#fff4e4', whiskers: 1 }),
    bear: Q({ len: 250, legH: 85, bodyRy: 78, headR: 62, col: '#a8744a', belly: '#c99a6c', ears: 'round', tail: 'stub', snout: 0.48, muzzle: '#e3c39a' }),
    polarbear: Q({ len: 260, legH: 90, bodyRy: 80, headR: 58, col: '#e9eef4', belly: '#d2dae4', legCol: '#dfe6ee', ears: 'round', tail: 'stub', snout: 0.55, muzzle: '#ffffff' }),
    panda: Q({ len: 230, legH: 70, bodyRy: 74, headR: 64, col: '#f6f6f2', belly: '#f6f6f2', ears: 'round', earCol: '#2a2a2e', legCol: '#2a2a2e', tail: 'stub', snout: 0.3, muzzle: '#ffffff', eyePatch: '#2a2a2e', shoulderBand: '#2a2a2e' }),
    redpanda: Q({ len: 200, legH: 60, bodyRy: 50, headR: 52, col: '#c8683a', belly: '#4a2a22', legCol: '#3a2420', ears: 'point', earTip: '#fff', tail: 'ringed', ringCol: '#7a3a22', snout: 0.35, muzzle: '#ffffff', cheek: '#ffffff' }),
    elephant: Q({ len: 300, legH: 120, bodyRy: 105, headR: 82, legW: 52, col: '#a9aed6', belly: '#9aa0cc', ears: 'elephant', earCol: '#f6dcc0', tail: 'thin', snout: 0, trunk: 1, tusk: 1, neckX: 30, neckY: 10 }),
    giraffe: Q({ len: 210, legH: 170, bodyRy: 62, headR: 44, legW: 26, col: '#f2c24a', belly: '#f8dc8a', ears: 'point', tail: 'tuft', tuftCol: '#8a5a2a', spots: '#d27a32', snout: 0.55, muzzle: '#f8dc8a', longNeck: 230, ossicones: 1 }),
    zebra: Q({ col: '#f6f6f6', belly: '#ffffff', ears: 'point', tail: 'tuft', tuftCol: '#222', stripes: '#1f1f22', snout: 0.6, muzzle: '#55555e', mane: 'zebra', legH: 120 }),
    deer: Q({ len: 200, legH: 125, bodyRy: 52, headR: 46, legW: 24, col: '#e8865a', belly: '#f6c8a8', ears: 'point', tail: 'stub', snout: 0.55, muzzle: '#fbe2cf', antlers: '#c8b8a0', spots: '#fbe2cf' }),
    moose: Q({ len: 260, legH: 130, bodyRy: 78, headR: 56, col: '#7a6a52', belly: '#8e7d63', ears: 'point', tail: 'stub', snout: 0.85, muzzle: '#a08c70', moose: '#5a4632' }),
    rhino: Q({ len: 280, legH: 85, bodyRy: 85, headR: 62, legW: 46, col: '#9cc6d6', belly: '#86b4c6', ears: 'point', tail: 'thin', snout: 0.75, muzzle: '#b4d6e2', horn: '#f2e6a0' }),
    hippo: Q({ len: 290, legH: 70, bodyRy: 92, headR: 70, legW: 48, col: '#a596c8', belly: '#b9abd8', ears: 'tiny', tail: 'stub', snout: 0.95, muzzle: '#b9abd8', nostrils: 1 }),
    camel: Q({ len: 240, legH: 150, bodyRy: 62, headR: 44, legW: 26, col: '#e8cf8a', belly: '#f2dea8', ears: 'tiny', tail: 'thin', snout: 0.7, muzzle: '#f2dea8', hump: 2, longNeck: 120 }),
    bison: Q({ len: 270, legH: 90, bodyRy: 90, headR: 62, legW: 44, col: '#8a6a6a', belly: '#9c7c7a', ears: 'tiny', tail: 'thin', snout: 0.5, muzzle: '#6a4a4a', mane: '#5a3e3a', bisonHorn: 1 }),
    croc: { kind: 'croc', col: '#5aa84a', belly: '#c8e6a8', dark: '#3e8a36' },
    penguin: { kind: 'upright', col: '#3e5a86', belly: '#ffffff', beak: '#f2b23a', feet: '#f2b23a', h: 220, w: 150, flippers: 1 },
    monkey: { kind: 'upright', col: '#c8805a', belly: '#f2d2b0', h: 190, w: 120, face: '#f2d2b0', ears: 'side', tail: 'curl', arms: 1, legs: 1 },
    gorilla: { kind: 'upright', col: '#6a5446', belly: '#8a7262', h: 240, w: 190, face: '#9a8070', arms: 1, legs: 1, knuckle: 1 },
    koala: { kind: 'upright', col: '#b4b8c0', belly: '#e6e8ec', h: 180, w: 140, face: null, ears: 'koala', nose: '#3a3a42', arms: 1, legs: 1 },
    kangaroo: { kind: 'upright', col: '#d9853e', belly: '#f2c896', h: 260, w: 130, face: null, ears: 'tall', tail: 'kangaroo', arms: 1, legs: 'hop' },
    flamingo: { kind: 'flamingo', col: '#f4a0a8', dark: '#e07a88', beak: '#2a2a2a' },
    emu: { kind: 'emu', col: '#6a5444', dark: '#4e3c30', face: '#8aa0b8', leg: '#8d8f96', beak: '#3a3030', w: 160 },
    owl: { kind: 'upright', col: '#a8805a', belly: '#f2deb8', h: 170, w: 140, beak: '#f2b23a', ears: 'tufts', bigEyes: 1, flippers: 1 },
  };
  // ---------- faces ----------
  const FACE = { happy: ['dot', 'smile'], neutral: ['dot', 'flat'], grin: ['happy', 'open'], laugh: ['closed', 'open'], joy: ['happy', 'open'], sad: ['sad', 'frown'], cry: ['closed', 'frown', ['tears']],
    shocked: ['wide', 'O', ['!']], surprised: ['wide', 'o'], scared: ['wide', 'wavy', ['sweat']], angry: ['angry', 'frown'], furious: ['angry', 'open'], confused: ['dot', 'flat', ['?']], love: ['heart', 'smile', ['hearts']],
    sleepy: ['half', 'o', ['zzz']], asleep: ['closed', 'smile', ['zzz']], excited: ['star', 'open'], smug: ['half', 'smile'], wink: ['wink', 'smile'], yawn: ['closed', 'yawn'], puppy: ['puppy', 'smile'],
    determined: ['angry', 'flat'], suspicious: ['half', 'flat'], eating: ['happy', 'chew'], disgust: ['half', 'frown'], tongue: ['happy', 'tongue'] };
  function eyes(c, x, y, r, kind, t, seed, L = [0, 0]) {
    const ink = '#2a2020', blink = (kind === 'dot' || kind === 'puppy') && ((t * 0.6 + seed) % 3.3) < 0.09; const k = blink ? 'closed' : kind;
    c.lineCap = 'round'; c.strokeStyle = ink; c.lineWidth = Math.max(3, r * 0.6);
    switch (k) {
      case 'dot': c.beginPath(); c.ellipse(x + L[0], y + L[1], r, r * 1.25, 0, 0, TAU); c.fillStyle = ink; c.fill(); c.beginPath(); c.arc(x + L[0] - r * 0.3, y + L[1] - r * 0.4, r * 0.35, 0, TAU); c.fillStyle = '#fff'; c.fill(); break;
      case 'puppy': { const R2 = r * 2.4; c.beginPath(); c.arc(x, y, R2, 0, TAU); c.fillStyle = ink; c.fill(); c.beginPath(); c.arc(x - R2 * 0.3, y - R2 * 0.35, R2 * 0.32, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.beginPath(); c.arc(x + R2 * 0.3, y + R2 * 0.3, R2 * 0.14, 0, TAU); c.fill(); break; }
      case 'wide': c.beginPath(); c.arc(x, y, r * 2, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.lineWidth = r * 0.5; c.stroke(); c.beginPath(); c.arc(x + L[0], y + L[1], r * 0.8, 0, TAU); c.fillStyle = ink; c.fill(); break;
      case 'closed': c.beginPath(); c.moveTo(x - r * 1.4, y); c.lineTo(x + r * 1.4, y); c.stroke(); break;
      case 'happy': c.beginPath(); c.arc(x, y + r, r * 1.5, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); break;
      case 'sad': c.beginPath(); c.ellipse(x, y, r * 0.9, r * 1.1, 0, 0, TAU); c.fillStyle = ink; c.fill(); c.beginPath(); c.moveTo(x - r * 2, y - r * 2.6); c.lineTo(x + r * 1.5, y - r * 1.8); c.lineWidth = r * 0.5; c.stroke(); break;
      case 'angry': c.beginPath(); c.ellipse(x, y + r * 0.3, r * 0.9, r, 0, 0, TAU); c.fillStyle = ink; c.fill(); c.beginPath(); c.moveTo(x - r * 1.8, y - r * 2.4); c.lineTo(x + r * 1.8, y - r * 1.2); c.lineWidth = r * 0.55; c.stroke(); break;
      case 'half': c.beginPath(); c.moveTo(x - r * 1.4, y - r * 0.2); c.lineTo(x + r * 1.4, y - r * 0.2); c.stroke(); c.beginPath(); c.arc(x, y + r * 0.3, r * 0.75, 0, Math.PI); c.fillStyle = ink; c.fill(); break;
      case 'wink': c.beginPath(); c.arc(x, y + r, r * 1.4, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); break;
      case 'heart': { c.save(); c.translate(x, y); const s = r * 0.14 * (1 + Math.sin(t * 9) * 0.12); c.scale(s, s); c.beginPath(); c.moveTo(0, 8); c.bezierCurveTo(-14, -2, -8, -14, 0, -6); c.bezierCurveTo(8, -14, 14, -2, 0, 8); c.fillStyle = '#e8435a'; c.fill(); c.restore(); break; }
      case 'star': { c.save(); c.translate(x, y); c.rotate(t * 2); c.beginPath(); for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * 0.7 : r * 1.8; c.lineTo(Math.cos(i * TAU / 10) * rr, Math.sin(i * TAU / 10) * rr); } c.fillStyle = '#f2b51c'; c.fill(); c.restore(); break; }
    } }
  function mouthAt(c, x, y, w, kind, t, open = 0) { const ink = '#3a2424'; c.strokeStyle = ink; c.lineWidth = Math.max(3, w * 0.16); c.lineCap = 'round'; c.beginPath();
    switch (kind) {
      case 'smile': c.moveTo(x - w * 0.5, y - w * 0.1); c.quadraticCurveTo(x - w * 0.25, y + w * 0.3, x, y); c.quadraticCurveTo(x + w * 0.25, y + w * 0.3, x + w * 0.5, y - w * 0.1); c.stroke(); break;
      case 'flat': c.moveTo(x - w * 0.35, y + 2); c.lineTo(x + w * 0.35, y + 2); c.stroke(); break;
      case 'frown': c.arc(x, y + w * 0.4, w * 0.35, Math.PI * 1.2, Math.PI * 1.8); c.stroke(); break;
      case 'open': case 'chew': { const o = kind === 'chew' ? (Math.sin(t * 15) + 1) / 2 : 1; c.moveTo(x - w * 0.45, y - w * 0.05); c.quadraticCurveTo(x, y + w * (0.25 + 0.5 * o), x + w * 0.45, y - w * 0.05); c.closePath(); c.fillStyle = '#7a2b35'; c.fill(); c.stroke(); c.save(); c.clip(); c.beginPath(); c.ellipse(x, y + w * 0.45, w * 0.25, w * 0.15, 0, 0, TAU); c.fillStyle = '#ef7f8f'; c.fill(); c.restore(); break; }
      case 'o': c.ellipse(x, y + w * 0.08, w * 0.12, w * 0.16, 0, 0, TAU); c.fillStyle = '#5a2430'; c.fill(); break;
      case 'O': c.ellipse(x, y + w * 0.15, w * 0.22, w * 0.3, 0, 0, TAU); c.fillStyle = '#5a2430'; c.fill(); break;
      case 'yawn': c.ellipse(x, y + w * 0.3, w * 0.35, w * 0.5, 0, 0, TAU); c.fillStyle = '#7a2b35'; c.fill(); break;
      case 'wavy': for (let i = 0; i <= 6; i++) c.lineTo(x - w * 0.4 + i * w * 0.13, y + Math.sin(i * 1.8 + t * 20) * w * 0.06); c.stroke(); break;
      case 'tongue': c.moveTo(x - w * 0.4, y); c.quadraticCurveTo(x, y + w * 0.25, x + w * 0.4, y); c.stroke(); c.beginPath(); c.ellipse(x + w * 0.05, y + w * 0.3 + Math.sin(t * 12) * 2, w * 0.15, w * 0.22, 0, 0, TAU); c.fillStyle = '#ef7f8f'; c.fill(); break;
    } }
  function extras(c, list, R, t) { for (const x of list) {
      if (x === '!' || x === '?') { c.save(); c.font = `800 ${R * 0.8}px Fredoka, sans-serif`; c.fillStyle = x === '!' ? '#e8435a' : '#f2b51c'; c.textAlign = 'center'; c.fillText(x, R * 0.9, -R * 0.9 + Math.sin(t * 6) * 4); c.restore(); }
      if (x === 'zzz') { c.save(); c.font = `700 ${R * 0.5}px Fredoka, sans-serif`; c.fillStyle = '#4a4a5a'; for (let i = 0; i < 3; i++) { const u = (t * 0.5 + i / 3) % 1; c.globalAlpha = 1 - u; c.fillText('z', R * (0.8 + u * 0.6), -R * (0.8 + u)); } c.restore(); }
      if (x === 'sweat') { c.beginPath(); c.ellipse(-R * 0.7, -R * 0.4 + ((t * 30) % (R * 0.3)), R * 0.08, R * 0.12, 0, 0, TAU); c.fillStyle = '#9fd4f2'; c.fill(); }
      if (x === 'tears') { c.beginPath(); c.ellipse(R * 0.3, R * 0.1 + ((t * 60) % (R * 0.5)), R * 0.06, R * 0.09, 0, 0, TAU); c.fillStyle = '#7cc4ef'; c.fill(); }
      if (x === 'hearts') for (let i = 0; i < 3; i++) { const u = (t * 0.6 + i / 3) % 1; c.save(); c.globalAlpha = 1 - u; c.translate(R * (0.4 + i * 0.3), -R * (1 + u)); c.scale(R * 0.012, R * 0.012); c.beginPath(); c.moveTo(0, 8); c.bezierCurveTo(-14, -2, -8, -14, 0, -6); c.bezierCurveTo(8, -14, 14, -2, 0, 8); c.fillStyle = '#e8435a'; c.fill(); c.restore(); }
    } }
  const blob = (c, x, y, rx, ry, col, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); c.fillStyle = col; c.fill(); };
  const limb = (c, pts, w, col) => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); if (pts.length === 3) c.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]); else c.lineTo(pts[1][0], pts[1][1]); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke(); };
  // ---------- quadruped ----------
  function quad(c, sp, o, t) {
    const pose = o.pose || 'stand', L = sp.len, LH = sp.legH, BR = sp.bodyRy, HR = sp.headR, dk = shade(sp.col, -0.18), legCol = sp.legCol || sp.col, legFar = sp.legCol ? shade(sp.legCol, -0.15) : dk;
    let hip, a, air = 0; const wag = o.wag ?? (pose === 'sleep' ? 0 : 1);
    if (pose === 'sit') { hip = [-L * 0.22, -BR * 0.95]; a = -0.78; }
    else if (pose === 'beg') { hip = [-L * 0.12, -BR * 0.95]; a = -1.25; }
    else if (pose === 'lie' || pose === 'sleep') { hip = [-L * 0.3, -BR * 0.95]; a = 0; }
    else { hip = [-L * 0.3, -(LH + BR * 0.15)]; a = 0; if (pose === 'jump') air = Math.max(0, Math.sin(clamp(o.u ?? (t % 1)) * Math.PI)) * LH * 1.2; }
    const span = L * 0.6, sh = [hip[0] + Math.cos(a) * span, hip[1] + Math.sin(a) * span];
    c.translate(0, -air);
    const sp_ = pose === 'run' ? 16 : pose === 'walk' ? 8 : 0, ph = t * sp_, A = pose === 'run' ? 0.7 : 0.38;
    const legTo = (top, phase, far) => { const sw = sp_ ? Math.sin(ph + phase) * A : 0, lift = sp_ ? Math.max(0, Math.cos(ph + phase)) * LH * 0.22 : 0;
      let fx = top[0] + Math.sin(sw) * LH * 0.9, fy = -lift; if (pose === 'jump') { fx = top[0] + (phase < 1 ? 0.6 : -0.6) * LH; fy = top[1] + LH * 0.75; }
      const kx = (top[0] + fx) / 2 + (phase < 1 ? -1 : 1) * 8, ky = (top[1] + fy) / 2;
      limb(c, [top, [kx, ky], [fx, fy]], sp.legW * (far ? 0.92 : 1), far ? legFar : legCol); blob(c, fx + 6, fy - 4, sp.legW * 0.62, sp.legW * 0.4, far ? legFar : (sp.paw || shade(legCol, -0.05))); };
    // far legs
    if (pose === 'stand' || pose === 'walk' || pose === 'run' || pose === 'jump') { legTo([hip[0] + 10, hip[1] + BR * 0.4], Math.PI, true); legTo([sh[0] - 10, sh[1] + BR * 0.4], 0.0001, true); }
    else if (pose === 'sit' || pose === 'beg') { limb(c, [[sh[0] - 6, sh[1] + 10], [sh[0] - 4, -sp.legW * 0.4]], sp.legW * 0.9, legFar); }
    // tail
    const tb = [hip[0] - L * 0.12, hip[1] - BR * 0.2], w = Math.sin(t * (sp.tail === 'wag' ? 14 : 4)) * (sp.tail === 'wag' ? 0.6 : 0.25) * wag;
    c.save(); c.translate(tb[0], tb[1]); c.rotate(w - (pose === 'sit' ? -0.6 : 0));
    if (sp.tail === 'wag' || sp.tail === 'thin' || sp.tail === 'long' || sp.tail === 'tuft' || sp.tail === 'ringed') { const len = sp.tail === 'long' ? 120 : sp.tail === 'ringed' ? 110 : sp.tail === 'wag' ? 70 : 80, wd = sp.tail === 'ringed' ? 30 : sp.tail === 'wag' ? 18 : 10;
      limb(c, [[0, 0], [-len * 0.6, -len * 0.2], [-len * 0.9, -len * 0.75]], wd, sp.col);
      if (sp.tail === 'ringed') for (let i = 1; i < 4; i++) { const u = i / 4; blob(c, lerp(0, -len * 0.9, u) - 6 * u, lerp(0, -len * 0.75, u * u), 15, 8, sp.ringCol, -0.8); }
      if (sp.tail === 'tuft') blob(c, -len * 0.9, -len * 0.75, 14, 18, sp.tuftCol || dk); }
    if (sp.tail === 'bushy') { c.beginPath(); c.ellipse(-60, -30, 70, 30, 0.5, 0, TAU); c.fillStyle = sp.col; c.fill(); blob(c, -112, -62, 26, 18, sp.tailTip || '#fff', 0.5); }
    if (sp.tail === 'stub') blob(c, -4, 0, 16, 14, sp.col);
    c.restore();
    // body
    const mx = (hip[0] + sh[0]) / 2, my = (hip[1] + sh[1]) / 2, rx = span / 2 + BR * 0.9;
    c.save(); c.translate(mx, my); c.rotate(a);
    c.beginPath(); c.ellipse(0, 0, rx, BR, 0, 0, TAU); c.fillStyle = sp.col; c.fill();
    c.save(); c.clip();
    blob(c, 0, BR * 0.75, rx * 0.8, BR * 0.5, sp.belly);
    if (sp.stripes) for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(i * rx * 0.22, -BR); c.quadraticCurveTo(i * rx * 0.22 + 14, -BR * 0.3, i * rx * 0.22 - 4, BR * 0.2); c.lineWidth = 12; c.strokeStyle = sp.stripes; c.lineCap = 'round'; c.stroke(); }
    if (sp.spots) for (let i = 0; i < 9; i++) blob(c, (Math.sin(i * 7.3) * 0.75) * rx, (Math.cos(i * 3.1) * 0.45 - 0.2) * BR, 14 + (i % 3) * 5, 11 + (i % 2) * 5, sp.spots, i);
    if (sp.shoulderBand && a === 0) blob(c, rx * 0.45, 0, rx * 0.28, BR * 1.2, sp.shoulderBand);
    blob(c, 0, -BR * 0.55, rx * 0.85, BR * 0.35, 'rgba(255,255,255,0.12)');
    c.restore();
    if (sp.hump) for (let i = 0; i < sp.hump; i++) blob(c, -rx * 0.15 + i * rx * 0.35 - (sp.hump === 1 ? 0 : rx * 0.15), -BR * 0.9, rx * 0.22, BR * 0.55, sp.col);
    c.restore();
    if (pose === 'sit' || pose === 'beg') { blob(c, hip[0] + 14, hip[1] + BR * 0.35, BR * 0.85, BR * 0.7, sp.col, 0.2); blob(c, hip[0] + BR * 0.6, -sp.legW * 0.35, sp.legW * 0.75, sp.legW * 0.4, sp.paw || shade(legCol, -0.05)); }
    // near legs
    if (pose === 'stand' || pose === 'walk' || pose === 'run' || pose === 'jump') { legTo([hip[0] - 4, hip[1] + BR * 0.5], 0.0001, false); legTo([sh[0] + 4, sh[1] + BR * 0.5], Math.PI, false); }
    else if (pose === 'sit') limb(c, [[sh[0] + 6, sh[1] + 10], [sh[0] + 10, -sp.legW * 0.4]], sp.legW, legCol), blob(c, sh[0] + 16, -sp.legW * 0.4, sp.legW * 0.62, sp.legW * 0.4, sp.paw || shade(legCol, -0.05));
    else if (pose === 'beg') { const k = Math.sin(t * 8) * 5; limb(c, [[sh[0] + 6, sh[1] + 16], [sh[0] + 46, sh[1] + 8], [sh[0] + 40, sh[1] + 40 + k]], sp.legW * 0.9, legCol); }
    else if (pose === 'lie' || pose === 'sleep') { limb(c, [[sh[0], sh[1] + BR * 0.6], [sh[0] + LH * 0.7, -sp.legW * 0.4]], sp.legW, legCol); blob(c, sh[0] + LH * 0.75, -sp.legW * 0.4, sp.legW * 0.62, sp.legW * 0.4, sp.paw || shade(legCol, -0.05)); }
    // neck + head
    const nl = sp.longNeck || 0, hx = sh[0] + sp.neckX + (nl ? nl * 0.25 : 0) + (pose === 'beg' ? -10 : 0), hy = sh[1] - sp.neckY - nl - (pose === 'lie' || pose === 'sleep' ? -BR * 0.4 : 0);
    if (nl) limb(c, [[sh[0] - 6, sh[1] - BR * 0.2], [hx - 10, (sh[1] + hy) / 2], [hx - 4, hy + HR * 0.4]], HR * 0.9, sp.col), sp.spots && blob(c, (sh[0] + hx) / 2, (sh[1] + hy) / 2, 12, 9, sp.spots);
    else limb(c, [[sh[0], sh[1] - BR * 0.2], [hx - 4, hy + HR * 0.5]], HR * 1.1, sp.col);
    const HK = HR * (sp.headK || 1.38);
    if (sp.mane && sp.mane !== 'zebra' && !sp.bisonHorn) { c.save(); c.translate(hx + HR * 0.15, hy - HR * 0.15); for (let i = 0; i < 14; i++) { const an = i / 14 * TAU; blob(c, Math.cos(an) * HK * 1.02, Math.sin(an) * HK * 1.02, HK * 0.36, HK * 0.26, sp.mane, an); } c.restore(); }
    if (sp.bisonHorn) blob(c, sh[0] + 10, sh[1] - BR * 0.3, BR * 0.8, BR * 0.75, sp.mane);
    if (sp.mane === 'zebra') { for (let i = 0; i < 6; i++) blob(c, lerp(sh[0], hx - HR * 0.4, i / 6), lerp(sh[1] - BR * 0.6, hy - HR * 0.5, i / 6), 10, 16, '#222'); }
    return head(c, sp, o, t, hx + HR * 0.15, hy - HR * 0.15, HR * (sp.headK || 1.38));
  }
  // ---------- head (3/4 view facing right) ----------
  function head(c, sp, o, t, hx, hy, HR) {
    const F = typeof o.face === 'object' ? o.face : (FACE[o.face || 'happy'] || FACE.happy), seed = o.seed || 0.3, L = o.look || [0, 0];
    c.save(); c.translate(hx, hy); c.rotate(o.headTilt || 0);
    const earCol = sp.earCol || shade(sp.col, -0.12), dk = shade(sp.col, -0.18);
    const ear = (x, y, far) => { const col = far ? shade(earCol, -0.12) : earCol;
      if (sp.ears === 'round') { blob(c, x, y, HR * 0.3, HR * 0.3, col); if (!sp.earCol) blob(c, x + 2, y + 2, HR * 0.17, HR * 0.17, sp.belly); }
      if (sp.ears === 'point') { c.beginPath(); c.moveTo(x - HR * 0.22, y + HR * 0.1); c.lineTo(x + HR * 0.02, y - HR * 0.55); c.lineTo(x + HR * 0.25, y + HR * 0.12); c.closePath(); c.fillStyle = col; c.fill(); if (sp.earTip) { c.beginPath(); c.moveTo(x - HR * 0.06, y - HR * 0.3); c.lineTo(x + HR * 0.02, y - HR * 0.55); c.lineTo(x + HR * 0.1, y - HR * 0.3); c.closePath(); c.fillStyle = sp.earTip; c.fill(); } }
      if (sp.ears === 'flop') { const fl = Math.sin(t * 3 + (far ? 1 : 0)) * 0.08 + (o.earDrop || 0) * 0.4; c.save(); c.translate(x, y); c.rotate(0.35 + fl); blob(c, 0, HR * 0.35, HR * 0.24, HR * 0.5, col); c.restore(); }
      if (sp.ears === 'tiny') blob(c, x, y, HR * 0.14, HR * 0.18, col);
      if (sp.ears === 'elephant') { c.save(); c.translate(x - HR * 0.3, y + HR * 0.4); c.rotate(Math.sin(t * 2.2) * 0.08); blob(c, 0, 0, HR * 0.75, HR * 0.9, far ? shade(sp.col, -0.1) : sp.col); blob(c, 4, 4, HR * 0.6, HR * 0.75, earCol); c.restore(); } };
    if (sp.antlers) { c.strokeStyle = sp.antlers; c.lineWidth = 8; c.lineCap = 'round'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * HR * 0.25, -HR * 0.8); c.lineTo(s * HR * 0.5, -HR * 1.8); c.moveTo(s * HR * 0.38, -HR * 1.3); c.lineTo(s * HR * 0.9, -HR * 1.6); c.moveTo(s * HR * 0.46, -HR * 1.65); c.lineTo(s * HR * 0.2, -HR * 2.1); c.stroke(); } }
    if (sp.moose) for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * HR * 1.1, -HR * 1.0, HR * 0.75, HR * 0.4, s * 0.3, 0, TAU); c.fillStyle = sp.moose; c.fill(); for (let i = 0; i < 4; i++) blob(c, s * HR * (0.6 + i * 0.32), -HR * 1.4, 8, 18, sp.moose); }
    if (sp.ossicones) for (const s of [-0.25, 0.15]) { limb(c, [[HR * s, -HR * 0.7], [HR * s, -HR * 1.25]], 8, dk); blob(c, HR * s, -HR * 1.3, 9, 9, '#8a5a2a'); }
    if (sp.bisonHorn) for (const s of [-1, 1]) limb(c, [[s * HR * 0.6, -HR * 0.5], [s * HR * 1.1, -HR * 0.6], [s * HR * 1.05, -HR * 1.1]], 12, '#e8dcc0');
    ear(-HR * 0.45, -HR * 0.75, true);
    blob(c, 0, 0, HR, HR * 0.95, sp.col);
    if (sp.mane === '#5a3e3a' || sp.kind === 'bisonhead') blob(c, -HR * 0.1, -HR * 0.6, HR * 0.8, HR * 0.45, sp.mane);
    if (sp.cheek) for (const s of [-0.1, 0.55]) blob(c, HR * s, HR * 0.35, HR * 0.32, HR * 0.2, sp.cheek);
    if (sp.eyePatch) for (const ex of [0.05, 0.5]) blob(c, HR * ex, -HR * 0.08, HR * 0.2, HR * 0.27, sp.eyePatch, 0.4);
    blob(c, -HR * 0.25, -HR * 0.45, HR * 0.45, HR * 0.3, 'rgba(255,255,255,0.12)');
    ear(HR * 0.25, -HR * 0.8, false);
    // snout / muzzle
    let mouthP = [HR * 0.55, HR * 0.35], mw = HR * 0.4;
    if (sp.trunk) { const sw = Math.sin(t * 1.8) * 0.15 + (o.trunkUp || 0); c.save(); c.translate(HR * 0.65, HR * 0.15); c.rotate(-0.3 + sw); limb(c, [[0, 0], [HR * 0.5, HR * 0.6], [HR * 0.25, HR * 1.25]], HR * 0.36, sp.col); blob(c, HR * 0.24, HR * 1.27, HR * 0.17, HR * 0.1, shade(sp.col, -0.1)); c.restore(); if (sp.tusk) limb(c, [[HR * 0.55, HR * 0.4], [HR * 0.9, HR * 0.8], [HR * 1.15, HR * 0.55]], HR * 0.12, '#fff8ea'); mouthP = [HR * 0.4, HR * 0.55]; mw = HR * 0.25; }
    else if (sp.snout) { const sx = HR * (0.55 + sp.snout * 0.35), sy = HR * 0.3, srx = HR * (0.35 + sp.snout * 0.3), sry = HR * (0.3 + sp.snout * 0.12); blob(c, sx, sy, srx, sry, sp.muzzle || sp.belly);
      if (sp.nostrils) { blob(c, sx + srx * 0.4, sy - sry * 0.3, 5, 7, '#6a5a8a'); blob(c, sx + srx * 0.75, sy - sry * 0.3, 5, 7, '#6a5a8a'); } else blob(c, sx + srx * 0.75, sy - sry * 0.45, HR * 0.13, HR * 0.1, sp.nose || '#3a2a2a');
      if (sp.horn) { c.beginPath(); c.moveTo(sx + srx * 0.4, sy - sry * 0.8); c.quadraticCurveTo(sx + srx * 1.2, sy - sry * 1.6, sx + srx * 1.1, sy - sry * 2.6); c.quadraticCurveTo(sx + srx * 0.8, sy - sry * 1.5, sx - srx * 0.1, sy - sry * 0.9); c.fillStyle = sp.horn; c.fill(); }
      mouthP = [sx + srx * 0.3, sy + sry * 0.35]; mw = srx * 0.9; }
    if (sp.whiskers) { c.strokeStyle = 'rgba(60,40,40,0.55)'; c.lineWidth = 2; for (const k of [-1, 0, 1]) { c.beginPath(); c.moveTo(mouthP[0] + mw * 0.3, mouthP[1] - 6 + k * 6); c.lineTo(mouthP[0] + mw * 1.4, mouthP[1] - 10 + k * 12); c.stroke(); } }
    // eyes
    const er = HR * 0.085; if (sp.eyePatch) for (const [ex, ey] of [[0.05, -0.1], [0.47, -0.12]]) blob(c, HR * ex, HR * ey, er * 1.25, er * 1.4, '#fff');
    eyes(c, HR * 0.05, -HR * 0.1, er * 0.9, F[0] === 'wink' ? 'dot' : F[0], t, seed, L); eyes(c, HR * 0.47, -HR * 0.12, er, F[0], t, seed, L);
    if (F[0] !== 'wide') { c.beginPath(); c.ellipse(HR * 0.55, HR * 0.08, HR * 0.12, HR * 0.07, 0, 0, TAU); c.fillStyle = 'rgba(240,110,120,0.35)'; c.fill(); }
    mouthAt(c, mouthP[0], mouthP[1], mw, o.mouth || F[1], t);
    extras(c, [...(F[2] || []), ...(o.extras || [])], HR, t);
    const out = { mouth: c.getTransform().transformPoint(new DOMPoint(mouthP[0], mouthP[1])) };
    c.restore(); return out;
  }
  // ---------- upright animals (penguin, monkey, gorilla, koala, kangaroo, owl) ----------
  function upright(c, sp, o, t) { const H = sp.h, Wd = sp.w, pose = o.pose || 'stand', dk = shade(sp.col, -0.16), br = Math.sin(t * 2.2) * 3;
    const hop = sp.legs === 'hop' ? Math.max(0, Math.sin(t * 6)) * (pose === 'walk' || pose === 'run' ? 60 : 0) : 0, wad = sp.flippers && (pose === 'walk' || pose === 'run') ? Math.sin(t * 10) * 0.12 : 0;
    c.translate(0, -hop); c.rotate(wad);
    const bodyH = H * 0.62, by = -bodyH * 0.5 - (sp.legs ? H * 0.12 : 6), HR = sp.kind === 'upright' && sp.flippers && !sp.bigEyes ? 0 : Wd * 0.42;
    if (sp.tail === 'curl') limb(c, [[-Wd * 0.3, by + bodyH * 0.3], [-Wd * 1.0, by + bodyH * 0.1], [-Wd * 0.8, by - bodyH * 0.4]], 12, sp.col);
    if (sp.tail === 'kangaroo') limb(c, [[-Wd * 0.2, by + bodyH * 0.35], [-Wd * 0.9, -10], [-Wd * 1.4, -6]], 28, dk);
    if (sp.legs) for (const s of [-1, 1]) { const st = pose === 'walk' ? Math.sin(t * 8 + (s > 0 ? Math.PI : 0)) * 12 : 0; limb(c, [[s * Wd * 0.22, by + bodyH * 0.4], [s * Wd * 0.25 + st, -12]], Wd * 0.22, s < 0 ? dk : sp.col); blob(c, s * Wd * 0.25 + st + 8, -8, Wd * (sp.legs === 'hop' ? 0.32 : 0.18), Wd * 0.1, dk); }
    if (sp.feet) for (const s of [-1, 1]) blob(c, s * Wd * 0.2 + 8, -6, Wd * 0.16, Wd * 0.07, sp.feet);
    blob(c, 0, by + br, Wd * 0.5, bodyH * 0.5, sp.col); blob(c, Wd * 0.06, by + bodyH * 0.08 + br, Wd * 0.34, bodyH * 0.38, sp.belly);
    const armUp = pose === 'wave' ? 1 : pose === 'cheer' ? 1 : 0;
    if (sp.arms) for (const s of [-1, 1]) { const up = armUp && s > 0 ? Math.sin(t * 9) * 0.3 : 0; const ax = s * Wd * 0.45, ay = by - bodyH * 0.2; limb(c, [[ax, ay], [ax + s * Wd * 0.25, ay + bodyH * (armUp && s > 0 ? -0.35 : 0.3)], [ax + s * Wd * (0.18 + up * 0.2), ay + bodyH * (armUp && s > 0 ? -0.65 : sp.knuckle ? 0.95 : 0.55)]], Wd * (sp.knuckle ? 0.24 : 0.16), s < 0 ? dk : sp.col); }
    if (sp.flippers) for (const s of [-1, 1]) { c.save(); c.translate(s * Wd * 0.45, by - bodyH * 0.1); c.rotate(s * (0.3 + (armUp ? Math.sin(t * 12) * 0.4 : Math.sin(t * 3) * 0.05))); blob(c, s * 10, bodyH * 0.18, Wd * 0.12, bodyH * 0.28, dk); c.restore(); }
    // head
    const hy = by - bodyH * 0.5 - (HR ? HR * 0.55 : 0) + br; let out;
    if (HR) { c.save(); c.translate(0, hy);
      if (sp.ears === 'side') for (const s of [-1, 1]) { blob(c, s * HR * 1.0, 0, HR * 0.3, HR * 0.3, sp.col); blob(c, s * HR * 1.0, 0, HR * 0.18, HR * 0.18, sp.face || sp.belly); }
      if (sp.ears === 'koala') for (const s of [-1, 1]) { blob(c, s * HR * 0.9, -HR * 0.55, HR * 0.45, HR * 0.42, sp.col); blob(c, s * HR * 0.9, -HR * 0.5, HR * 0.28, HR * 0.26, '#f4f4f6'); }
      if (sp.ears === 'tall') for (const s of [-1, 1]) { c.save(); c.translate(s * HR * 0.45, -HR * 0.7); c.rotate(s * 0.25); blob(c, 0, -HR * 0.45, HR * 0.2, HR * 0.55, sp.col); blob(c, 0, -HR * 0.4, HR * 0.1, HR * 0.38, sp.belly); c.restore(); }
      if (sp.ears === 'tufts') for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * HR * 0.4, -HR * 0.8); c.lineTo(s * HR * 0.85, -HR * 1.3); c.lineTo(s * HR * 0.85, -HR * 0.6); c.fillStyle = sp.col; c.fill(); }
      blob(c, 0, 0, HR, HR * 0.94, sp.col); if (sp.face) blob(c, 0, HR * 0.18, HR * 0.72, HR * 0.62, sp.face); blob(c, -HR * 0.3, -HR * 0.45, HR * 0.4, HR * 0.25, 'rgba(255,255,255,0.12)');
      const F = typeof o.face === 'object' ? o.face : (FACE[o.face || 'happy'] || FACE.happy);
      if (sp.bigEyes) for (const s of [-1, 1]) { blob(c, s * HR * 0.38, -HR * 0.05, HR * 0.3, HR * 0.3, '#fff'); }
      for (const s of [-1, 1]) eyes(c, s * HR * 0.33, -HR * 0.05, HR * (sp.bigEyes ? 0.12 : 0.075), F[0] === 'wink' && s < 0 ? 'dot' : F[0], t, o.seed || 0.3, o.look);
      if (sp.beak) { c.beginPath(); c.moveTo(-HR * 0.12, HR * 0.18); c.lineTo(HR * 0.12, HR * 0.18); c.lineTo(0, HR * 0.42); c.closePath(); c.fillStyle = sp.beak; c.fill(); }
      else { if (sp.ears === 'koala') blob(c, 0, HR * 0.2, HR * 0.17, HR * 0.24, sp.nose); else blob(c, 0, HR * 0.22, HR * 0.08, HR * 0.06, '#3a2a2a'); mouthAt(c, 0, HR * 0.42, HR * 0.4, o.mouth || F[1], t); }
      extras(c, [...(F[2] || []), ...(o.extras || [])], HR, t); out = { mouth: c.getTransform().transformPoint(new DOMPoint(0, HR * 0.42)), hr: HR, hy }; c.restore(); }
    else { // penguin: head is the top of the body
      const F = typeof o.face === 'object' ? o.face : (FACE[o.face || 'happy'] || FACE.happy), y0 = by - bodyH * 0.25; for (const s of [-1, 1]) { blob(c, s * Wd * 0.17, y0, Wd * 0.13, Wd * 0.16, '#fff'); eyes(c, s * Wd * 0.17, y0, Wd * 0.04, F[0], t, o.seed || 0.3, o.look); }
      c.beginPath(); c.moveTo(-Wd * 0.08, y0 + Wd * 0.14); c.lineTo(Wd * 0.08, y0 + Wd * 0.14); c.lineTo(0, y0 + Wd * 0.28); c.closePath(); c.fillStyle = sp.beak; c.fill(); c.save(); c.translate(0, y0); extras(c, [...(F[2] || []), ...(o.extras || [])], Wd * 0.5, t); c.restore(); out = { mouth: c.getTransform().transformPoint(new DOMPoint(0, y0 + Wd * 0.2)) }; }
    return out; }
  // ---------- crocodile + flamingo ----------
  function croc(c, sp, o, t) { const open = o.mouthOpen ?? (o.face === 'grin' || o.face === 'laugh' ? 0.6 + Math.sin(t * 6) * 0.2 : 0.15), walk = o.pose === 'walk' ? t * 6 : 0;
    limb(c, [[-120, -40], [-200, -50 + Math.sin(t * 3) * 8], [-290, -30]], 46, sp.col); limb(c, [[-200, -50], [-290, -30]], 22, sp.col);
    for (const [x, ph] of [[-80, 0], [60, Math.PI]]) limb(c, [[x, -40], [x + Math.sin(walk + ph) * 14 + 10, -6]], 22, sp.dark);
    blob(c, 0, -52, 150, 44, sp.col); blob(c, 10, -32, 130, 20, sp.belly);
    for (let i = 0; i < 7; i++) blob(c, -110 + i * 34, -92, 11, 8, sp.dark);
    for (const [x, ph] of [[-60, Math.PI], [80, 0]]) limb(c, [[x, -40], [x + Math.sin(walk + ph) * 14 + 14, -6]], 24, sp.col);
    c.save(); c.translate(130, -60); blob(c, 30, -10, 60, 34, sp.col); c.save(); c.rotate(-0.25 * open); c.beginPath(); c.moveTo(20, -12); c.lineTo(190, -6); c.quadraticCurveTo(200, 4, 190, 10); c.lineTo(20, 10); c.fillStyle = sp.col; c.fill(); for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(50 + i * 20, 10); c.lineTo(58 + i * 20, 22); c.lineTo(66 + i * 20, 10); c.fillStyle = '#fff'; c.fill(); } c.restore();
    c.save(); c.rotate(0.15 * open); c.beginPath(); c.moveTo(20, 10); c.lineTo(180, 16); c.quadraticCurveTo(186, 26, 176, 30); c.lineTo(20, 34); c.fillStyle = shade(sp.col, -0.05); c.fill(); if (open > 0.2) { c.beginPath(); c.moveTo(30, 12); c.lineTo(170, 18); c.lineTo(30, 28); c.fillStyle = '#c84a52'; c.fill(); } c.restore();
    blob(c, 24, -40, 20, 20, sp.col); const F = typeof o.face === 'object' ? o.face : (FACE[o.face || 'happy'] || FACE.happy); blob(c, 26, -42, 11, 11, '#fff'); eyes(c, 28, -42, 4.5, F[0], t, 0.4, o.look); extras(c, [...(F[2] || []), ...(o.extras || [])], 60, t); c.restore(); return {}; }
  function flamingo(c, sp, o, t) { const sw = Math.sin(t * 1.6) * 0.04; limb(c, [[0, -150], [-4, -75], [0, 0]], 7, sp.dark); limb(c, [[0, -130], [-40, -110], [-6, -100]], 7, sp.dark); blob(c, 6, -2, 16, 5, sp.dark);
    c.save(); c.translate(0, -170); c.rotate(sw); blob(c, 0, 0, 70, 36, sp.col, -0.15); blob(c, -30, -6, 44, 22, sp.dark, -0.4); limb(c, [[40, -10], [80, -60], [50, -130], [70, -170]].slice(0, 3), 14, sp.col); limb(c, [[50, -130], [62, -175]], 14, sp.col); c.restore();
    c.save(); c.translate(70 + sw * 60, -350); blob(c, 0, 0, 22, 20, sp.col); c.beginPath(); c.moveTo(14, -4); c.quadraticCurveTo(44, 0, 40, 24); c.lineTo(30, 26); c.quadraticCurveTo(30, 8, 12, 8); c.fillStyle = '#fff'; c.fill(); c.beginPath(); c.moveTo(36, 12); c.lineTo(40, 24); c.lineTo(30, 26); c.fillStyle = sp.beak; c.fill(); const F = typeof o.face === 'object' ? o.face : (FACE[o.face || 'happy'] || FACE.happy); eyes(c, 4, -4, 3.5, F[0], t, 0.2, o.look); extras(c, [...(F[2] || []), ...(o.extras || [])], 40, t); c.restore(); return {}; }
  function emu(c, sp, o, t) { const pose = o.pose || 'stand', run = pose === 'run' ? 1 : pose === 'walk' ? 0.5 : 0, ph = t * (run ? 7 + run * 9 : 0), bob = run ? Math.abs(Math.sin(ph)) * 10 : Math.sin(t * 2) * 2;
    const hipY = -190 - bob;
    for (const [k, off] of [[0, 0], [1, Math.PI]]) { const sw = run ? Math.sin(ph + off) * (0.35 + run * 0.3) : (k ? 0.08 : -0.08), lift = run ? Math.max(0, Math.cos(ph + off)) * 40 : 0;
      const kx = -10 + Math.sin(sw) * 60 + 18, ky = hipY + 95, fx = Math.sin(sw) * 120, fy = -lift; limb(c, [[-6, hipY + 20], [kx, ky], [fx, fy]], 13, k ? shade(sp.leg, -0.15) : sp.leg);
      c.strokeStyle = k ? shade(sp.leg, -0.15) : sp.leg; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); for (const a of [-0.5, 0, 0.5]) { c.moveTo(fx, fy); c.lineTo(fx + Math.cos(a) * 26, fy + Math.sin(a) * 8 + 2); } c.stroke(); }
    // shaggy body
    c.save(); c.translate(0, hipY - 30); c.rotate(-0.12 + (run ? 0.1 : 0)); blob(c, 0, 0, 110, 78, sp.col);
    c.strokeStyle = sp.dark; c.lineWidth = 5; c.lineCap = 'round'; for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI + 0.1, r = 70 + (i % 3) * 8; c.beginPath(); c.moveTo(Math.cos(a) * r * 1.4 * 0.75 - 10, Math.sin(a) * r * 0.75 + 10); c.lineTo(Math.cos(a) * r * 1.45 * 0.8 - 14, Math.sin(a) * r * 0.85 + 24 + Math.sin(t * 6 + i) * 2); c.stroke(); }
    for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-104 + i * 6, -10 + i * 8); c.lineTo(-130 + i * 4, 10 + i * 10); c.stroke(); }
    blob(c, 10, -38, 80, 24, 'rgba(255,255,255,0.08)'); c.restore();
    // neck + head (peck lowers it)
    const peck = pose === 'peck' ? 0.5 + 0.5 * Math.sin(t * 8) : 0, look = o.headTilt || 0;
    const nx0 = 80, ny0 = hipY - 70, hx = 130 + peck * 60, hy = hipY - 230 + peck * 250 + (run ? Math.sin(ph * 2) * 6 : Math.sin(t * 1.7) * 4);
    limb(c, [[nx0, ny0], [nx0 + 50, (ny0 + hy) / 2 + 20], [hx - 6, hy + 14]], 30, sp.col); limb(c, [[nx0 + 26, ny0 - 40], [nx0 + 44, (ny0 + hy) / 2 + 10], [hx, hy + 18]], 12, sp.face);
    c.save(); c.translate(hx, hy); c.rotate(look); blob(c, 0, 0, 34, 28, sp.face); blob(c, -14, -16, 26, 14, sp.dark);
    c.beginPath(); c.moveTo(26, -4); c.quadraticCurveTo(58, 2, 52, 10); c.lineTo(26, 12); c.closePath(); c.fillStyle = sp.beak; c.fill();
    const F = typeof o.face === 'object' ? o.face : (FACE[o.face || 'neutral'] || FACE.neutral); blob(c, 8, -4, 11, 12, '#fff'); eyes(c, 9, -4, 4.5, F[0], t, o.seed || 0.6, o.look || [1, 0]);
    extras(c, [...(F[2] || []), ...(o.extras || [])], 46, t); const out = { mouth: c.getTransform().transformPoint(new DOMPoint(50, 6)) }; c.restore(); return out; }
  // ---------- entry ----------
  function draw(c, x, y, s, species, o = {}, t = 0) { const sp = typeof species === 'object' ? species : SP[species]; if (!sp) throw new Error('ZZoo: no species ' + species);
    c.save(); c.translate(x, y); if (o.shadow !== false) { c.save(); c.scale(1, 0.16); c.beginPath(); c.arc(0, 0, (sp.len || sp.w * 1.6 || 260) * 0.55 * s, 0, TAU); c.fillStyle = 'rgba(0,0,0,0.10)'; c.fill(); c.restore(); }
    c.scale(s * (o.flip || 1), s * (o.squash || 1)); if (o.rot) c.rotate(o.rot);
    const r = sp.kind === 'quad' ? quad(c, sp, o, t) : sp.kind === 'croc' ? croc(c, sp, o, t) : sp.kind === 'flamingo' ? flamingo(c, sp, o, t) : sp.kind === 'emu' ? emu(c, sp, o, t) : upright(c, sp, o, t);
    c.restore(); return r || {}; }
  window.ZZoo = { draw, species: SP, list: () => Object.keys(SP), FACE, version: '1.0' };
})();
