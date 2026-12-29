// Zorbly cast (Dec 28 2026): a family of original stick-character styles, built from Ashu's reference study
// (explainer/stickman/CAST.md). Every character takes the SAME pose objects as Zed (ZStick.pose('walk', t), blend, IK
// targets hL/hR/fL/fR, lean, headTilt, rot, air, flip, squash, look) and the same face names, so any story can mix them.
//   const C = window.ZCast;  C.draw(ctx, x, y, s, C.cast.mia, ZStick.pose('wave', t), t)   // x,y = ground point
//   C.draw(ctx, x, y, s, C.make({ style: 'bean', body: '#f7c948' }), pose, t)               // a one-off character
// Styles: line | bean | scribble | kid | crayon | doodle | sticker.  Returns { head:{x,y,r}, hands:[..], feet:[..] }.
(function () {
  const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
  const hsh = (n) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
  const noise = (x, seed = 0) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hsh(i + seed * 57.3), hsh(i + 1 + seed * 57.3), u) * 2 - 1; };
  // ---------- proportions per style (local px at scale 1; the figure stands on y = 0) ----------
  const PROP = {
    line: { head: 66, neck: 10, torso: 150, upper: 88, fore: 84, thigh: 100, shin: 104, shW: 0, hipW: 0, lw: 15 },
    bean: { head: 62, neck: 4, torso: 150, upper: 80, fore: 76, thigh: 92, shin: 92, shW: 44, hipW: 22, lw: 6 },
    scribble: { head: 58, neck: 2, torso: 150, upper: 78, fore: 74, thigh: 82, shin: 86, shW: 46, hipW: 22, lw: 5 },
    kid: { head: 70, neck: 8, torso: 120, upper: 74, fore: 70, thigh: 86, shin: 90, shW: 40, hipW: 22, lw: 6 },
    crayon: { head: 66, neck: 8, torso: 140, upper: 86, fore: 80, thigh: 96, shin: 100, shW: 30, hipW: 18, lw: 6 },
    doodle: { head: 82, neck: 0, torso: 108, upper: 76, fore: 72, thigh: 72, shin: 78, shW: 34, hipW: 22, lw: 7 },
    sticker: { head: 86, neck: 4, torso: 100, upper: 66, fore: 62, thigh: 72, shin: 76, shW: 30, hipW: 16, lw: 5 },
  };
  const INK = { line: '#121214', bean: '#2b2b30', scribble: '#2b2b30', kid: '#151515', crayon: '#2a2622', doodle: '#1f2445', sticker: '#2b2b33' };
  // ---------- skeleton (same angle convention as ZStick: 0 = hanging down, + swings toward screen right) ----------
  function ik(tx, ty, l1, l2, bend = 1) { const d = clamp(Math.hypot(tx, ty), 1e-3, l1 + l2 - 1e-3), base = Math.atan2(tx, ty);
    const al = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), be = Math.acos(clamp((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2), -1, 1));
    return [base + bend * al, -bend * (Math.PI - be)]; }
  const fk = (x0, y0, a1, a2, l1, l2) => { const x1 = x0 + Math.sin(a1) * l1, y1 = y0 + Math.cos(a1) * l1; return [[x0, y0], [x1, y1], [x1 + Math.sin(a1 + a2) * l2, y1 + Math.cos(a1 + a2) * l2]]; };
  // ZStick's dims are bigger (thigh 108, shin 118...): scale its IK targets into this style's proportions
  const ZD = { leg: 226, arm: 190, spine: 150 };
  function skeleton(P, o) {
    const d = o.flip || 1, legK = (P.thigh + P.shin) / ZD.leg, armK = (P.upper + P.fore) / ZD.arm;
    const legA = (k) => { const tg = o['f' + k]; const hx = k === 'L' ? -P.hipW : P.hipW; return tg ? ik(tg[0] * legK - hx, tg[1] * legK, P.thigh, P.shin, -1) : (o['leg' + k] || [k === 'L' ? -0.06 : 0.06, 0]).map((a) => a * d); };
    const LL = legA('L'), LR = legA('R');
    const legs = { L: fk(-P.hipW, 0, LL[0], LL[1], P.thigh, P.shin), R: fk(P.hipW, 0, LR[0], LR[1], P.thigh, P.shin) };
    const lean = (o.lean || 0) * d, breathe = 0;
    const neck = [Math.sin(lean) * P.torso, -Math.cos(lean) * P.torso];
    const shoulder = (k) => [neck[0] + (k === 'L' ? -P.shW : P.shW) * Math.cos(lean) + Math.sin(lean) * 12, neck[1] + (k === 'L' ? -P.shW : P.shW) * Math.sin(lean) + Math.cos(lean) * 12];
    const vk = P.torso / ZD.spine; const armA = (k) => { const tg = o['h' + k]; const sh = shoulder(k); if (tg) { const tx = tg[0] * armK * d - sh[0] + (d < 0 ? 0 : 0), ty = tg[1] * vk - sh[1]; return ik(tg[0] * armK - sh[0], ty, P.upper, P.fore, k === 'L' ? 1 : -1); }
      if (o.pocketL && k === 'L') return [-0.15 * d, 0.1 * d]; if (o.pocketR && k === 'R') return [0.15 * d, -0.1 * d];
      return (o['arm' + k] || [k === 'L' ? -0.25 : 0.25, k === 'L' ? -0.15 : 0.15]).map((a) => a * d); };
    const arms = { L: fk(...shoulder('L'), ...armA('L'), P.upper, P.fore), R: fk(...shoulder('R'), ...armA('R'), P.upper, P.fore) };
    const headC = [neck[0] + Math.sin(lean) * (P.neck + P.head * 0.92), neck[1] - Math.cos(lean) * (P.neck + P.head * 0.92)];
    const low = Math.max(legs.L[2][1], legs.R[2][1]) + (P.footH || 14);
    return { legs, arms, neck, headC, lean, low };
  }
  // ---------- faces (names shared with ZStick) ----------
  const FACE = {
    smirk: { e: 'dot', m: 'smirk' }, neutral: { e: 'dot', m: 'flat' }, happy: { e: 'dot', m: 'smile' }, grin: { e: 'happy', m: 'grin' }, laugh: { e: 'closed', m: 'laugh', x: ['tears'] },
    joy: { e: 'happy', m: 'laugh', x: ['sparkle'] }, sad: { e: 'sad', m: 'frown' }, cry: { e: 'cry', m: 'wail', x: ['tears'] }, angry: { e: 'glare', m: 'grit', x: ['vein'] }, furious: { e: 'glare', m: 'roar', x: ['vein', 'steam'] },
    shocked: { e: 'wide', m: 'O', x: ['!'] }, scared: { e: 'wide', m: 'wavy', x: ['sweat'] }, surprised: { e: 'wide', m: 'o' }, confused: { e: 'dot', m: 'side', x: ['?'], b: 'tilt' }, thinking: { e: 'up', m: 'side' },
    smug: { e: 'half', m: 'smirk' }, bored: { e: 'half', m: 'flat' }, sleepy: { e: 'half', m: 'o', x: ['zzz'] }, asleep: { e: 'closed', m: 'o', x: ['zzz'] }, wink: { e: 'wink', m: 'grin' },
    love: { e: 'heart', m: 'smile', x: ['blush'] }, dizzy: { e: 'spiral', m: 'wavy' }, disgust: { e: 'squint', m: 'yuck' }, determined: { e: 'glare', m: 'flat' }, embarrassed: { e: 'dot', m: 'wavy', x: ['blush', 'sweat'] },
    nervous: { e: 'dot', m: 'grit', x: ['sweat'] }, scream: { e: 'wide', m: 'scream' }, excited: { e: 'star', m: 'laugh' }, suspicious: { e: 'squint', m: 'flat' }, pain: { e: 'squint', m: 'grit', x: ['sweat'] },
    eating: { e: 'happy', m: 'chew' }, whistle: { e: 'up', m: 'whistle' }, idea: { e: 'dot', m: 'grin', x: ['bulb'] }, mega: { e: 'wide', m: 'scream' }, knocked: { e: 'x', m: 'tongue' },
  };
  function face(c, F, R, ink, t, ch, o) {
    const f = typeof F === 'object' ? F : (FACE[F || 'happy'] || FACE.happy), lw = Math.max(3, R * 0.07), L = o.look || [0, 0];
    const big = ch.bigEyes, ex = R * (big ? 0.36 : 0.32), ey = -R * (big ? 0.02 : 0.12), er = R * (big ? 0.26 : 0.075);
    const stroke = (w = lw, col = ink) => { c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); };
    const dot = (x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = ink; c.fill(); };
    const blink = (f.e === 'dot' || f.e === 'big') && ((t * 0.55 + (ch.seed || 0) * 0.37) % 3.4) < 0.09;
    for (const s of [-1, 1]) { const x = s * ex + L[0] * R * 0.08, y = ey + L[1] * R * 0.08;
      if (big && ['dot', 'wide', 'up', 'half'].includes(f.e) && !blink) { c.beginPath(); c.ellipse(x, y, er * 0.9, er, 0, 0, TAU); c.fillStyle = '#fff'; c.fill(); stroke(lw * 0.8);
        const pr = er * (f.e === 'wide' ? 0.42 : 0.62); c.beginPath(); c.arc(x + L[0] * er * 0.3, y + er * 0.12 + L[1] * er * 0.3 - (f.e === 'up' ? er * 0.3 : 0), pr, 0, TAU); c.fillStyle = '#2a1f1a'; c.fill();
        c.beginPath(); c.arc(x - pr * 0.35, y - pr * 0.25, pr * 0.32, 0, TAU); c.fillStyle = '#fff'; c.fill(); if (f.e === 'half') { c.fillStyle = ch.skin || '#fff'; c.fillRect(x - er, y - er - 2, er * 2, er * 0.95); c.beginPath(); c.moveTo(x - er * 0.9, y - er * 0.05); c.lineTo(x + er * 0.9, y - er * 0.05); stroke(lw * 0.8); } continue; }
      switch (blink ? 'closed' : f.e) {
        case 'dot': case 'big': c.beginPath(); c.ellipse(x, y, er * 0.8, er * 1.15, 0, 0, TAU); c.fillStyle = ink; c.fill(); break;
        case 'wide': c.beginPath(); c.arc(x, y, er * 2, 0, TAU); c.fillStyle = '#fff'; c.fill(); stroke(lw * 0.7); dot(x + L[0] * 2, y + L[1] * 2, er * 0.8); break;
        case 'up': dot(x + R * 0.03, y - R * 0.04, er); break;
        case 'closed': c.beginPath(); c.moveTo(x - er * 1.6, y); c.lineTo(x + er * 1.6, y); stroke(); break;
        case 'happy': c.beginPath(); c.arc(x, y + er, er * 1.6, Math.PI * 1.15, Math.PI * 1.85); stroke(); break;
        case 'sad': dot(x, y, er * 0.9); c.beginPath(); c.moveTo(x - er * 2.2 * s, y - er * 3.2); c.lineTo(x + er * 1.2 * s, y - er * 2.2); stroke(lw * 0.8); break;
        case 'cry': c.beginPath(); c.arc(x, y - er * 0.5, er * 1.6, Math.PI * 0.15, Math.PI * 0.85); stroke(); break;
        case 'glare': dot(x, y + er * 0.3, er * 0.9); c.beginPath(); c.moveTo(x - er * 2.4 * s * -1, y - er * 3.2); c.lineTo(x + er * 1.8 * s, y - er * 1.6); stroke(lw * 0.9); break;
        case 'half': c.beginPath(); c.moveTo(x - er * 1.7, y); c.lineTo(x + er * 1.7, y); stroke(); dot(x, y + er * 0.6, er * 0.7); break;
        case 'squint': c.beginPath(); c.moveTo(x - er * 1.6, y - er * 0.8 * s); c.lineTo(x + er * 1.6, y + er * 0.3); stroke(); break;
        case 'wink': if (s < 0) dot(x, y, big ? er * 0.45 : er); else { c.beginPath(); c.arc(x, y + er, er * 1.5, Math.PI * 1.15, Math.PI * 1.85); stroke(); } break;
        case 'heart': { c.save(); c.translate(x, y); const k = er * 0.16 * (1 + Math.sin(t * 9) * 0.1); c.scale(k, k); c.beginPath(); c.moveTo(0, 8); c.bezierCurveTo(-14, -2, -8, -14, 0, -6); c.bezierCurveTo(8, -14, 14, -2, 0, 8); c.fillStyle = '#e8435a'; c.fill(); c.restore(); break; }
        case 'star': { c.save(); c.translate(x, y); c.rotate(t * 2); c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? er * 0.8 : er * 2; c.lineTo(Math.cos(i * TAU / 10) * r, Math.sin(i * TAU / 10) * r); } c.fillStyle = '#f2b51c'; c.fill(); c.restore(); break; }
        case 'spiral': c.beginPath(); for (let a = 0; a < 12; a += 0.3) c.lineTo(x + Math.cos(a + t * 6) * a * er * 0.18, y + Math.sin(a + t * 6) * a * er * 0.18); stroke(lw * 0.6); break;
        case 'x': for (const k of [-1, 1]) { c.beginPath(); c.moveTo(x - er * 1.4, y - er * 1.4 * k); c.lineTo(x + er * 1.4, y + er * 1.4 * k); stroke(lw * 0.8); } break;
      } }
    if (f.b === 'tilt') { c.beginPath(); c.moveTo(-ex - er * 2, ey - er * 3.6); c.lineTo(-ex + er * 2, ey - er * 4.4); stroke(lw * 0.8); }
    // mouth
    const mx = L[0] * R * 0.05, my = R * (big ? 0.42 : 0.32), mw = R * 0.3;
    c.beginPath();
    switch (f.m) {
      case 'smile': c.arc(mx, my - mw * 0.75, mw, Math.PI * 0.2, Math.PI * 0.8); stroke(); break;
      case 'smirk': c.moveTo(mx - mw * 0.7, my); c.quadraticCurveTo(mx + mw * 0.1, my + mw * 0.35, mx + mw * 0.8, my - mw * 0.3); stroke(); break;
      case 'flat': c.moveTo(mx - mw * 0.5, my); c.lineTo(mx + mw * 0.5, my); stroke(); break;
      case 'frown': c.arc(mx, my + mw * 0.75, mw * 0.8, Math.PI * 1.2, Math.PI * 1.8); stroke(); break;
      case 'side': c.moveTo(mx - mw * 0.2, my + 2); c.quadraticCurveTo(mx + mw * 0.3, my, mx + mw * 0.7, my - mw * 0.2); stroke(); break;
      case 'grin': c.moveTo(mx - mw, my - mw * 0.2); c.quadraticCurveTo(mx, my + mw * 1.1, mx + mw, my - mw * 0.2); c.closePath(); c.fillStyle = '#fff'; c.fill(); stroke(); break;
      case 'laugh': case 'chew': { const o2 = f.m === 'chew' ? (Math.sin(t * 15) + 1) / 2 : 1; c.moveTo(mx - mw, my - mw * 0.3); c.quadraticCurveTo(mx, my + mw * (0.4 + 0.9 * o2), mx + mw, my - mw * 0.3); c.closePath(); c.fillStyle = '#7a2b35'; c.fill(); stroke(); c.save(); c.clip(); c.beginPath(); c.ellipse(mx, my + mw * 0.7, mw * 0.5, mw * 0.35, 0, 0, TAU); c.fillStyle = '#ef7f8f'; c.fill(); c.restore(); break; }
      case 'o': c.ellipse(mx, my, mw * 0.22, mw * 0.3, 0, 0, TAU); c.fillStyle = '#5a2430'; c.fill(); stroke(lw * 0.7); break;
      case 'O': c.ellipse(mx, my + mw * 0.1, mw * 0.42, mw * 0.58, 0, 0, TAU); c.fillStyle = '#5a2430'; c.fill(); stroke(lw * 0.8); break;
      case 'wail': case 'scream': case 'roar': c.ellipse(mx, my + mw * 0.3, mw * 0.75, mw * (f.m === 'wail' ? 0.55 : 0.9), 0, 0, TAU); c.fillStyle = '#5a2430'; c.fill(); stroke(lw * 0.8); break;
      case 'grit': c.rect(mx - mw * 0.75, my - mw * 0.25, mw * 1.5, mw * 0.6); c.fillStyle = '#fff'; c.fill(); stroke(lw * 0.7); c.beginPath(); c.moveTo(mx - mw * 0.75, my + mw * 0.05); c.lineTo(mx + mw * 0.75, my + mw * 0.05); stroke(lw * 0.4); break;
      case 'wavy': for (let i = 0; i <= 8; i++) c.lineTo(mx - mw * 0.6 + i * mw * 0.15, my + Math.sin(i * 1.8 + t * 20) * mw * 0.12); stroke(); break;
      case 'yuck': c.moveTo(mx - mw * 0.6, my); c.quadraticCurveTo(mx, my - mw * 0.4, mx + mw * 0.6, my); stroke(); c.beginPath(); c.ellipse(mx + mw * 0.2, my + mw * 0.15, mw * 0.18, mw * 0.25, 0, 0, TAU); c.fillStyle = '#8fd06a'; c.fill(); break;
      case 'whistle': c.arc(mx + mw * 0.3, my, mw * 0.18, 0, TAU); stroke(lw * 0.8); break;
      case 'tongue': c.moveTo(mx - mw * 0.5, my); c.lineTo(mx + mw * 0.5, my); stroke(); c.beginPath(); c.ellipse(mx + mw * 0.15, my + mw * 0.3, mw * 0.2, mw * 0.3, 0, 0, TAU); c.fillStyle = '#ef7f8f'; c.fill(); stroke(lw * 0.6); break;
    }
    const xs = f.x || [], ex2 = o.extras || [];
    for (const x of [...xs, ...ex2]) {
      if (x === 'blush') for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * R * 0.5, R * 0.18, R * 0.15, R * 0.09, 0, 0, TAU); c.fillStyle = 'rgba(240,110,120,0.5)'; c.fill(); }
      if (x === 'tears') for (const s of [-1, 1]) { const yy = ey + R * 0.15 + ((t * 70 + s * 9) % (R * 0.6)); c.beginPath(); c.ellipse(s * (ex + R * 0.08), yy, R * 0.06, R * 0.09, 0, 0, TAU); c.fillStyle = '#7cc4ef'; c.fill(); }
      if (x === 'sweat') { c.beginPath(); c.ellipse(R * 0.78, -R * 0.35 + ((t * 30) % (R * 0.3)), R * 0.08, R * 0.12, 0, 0, TAU); c.fillStyle = '#9fd4f2'; c.fill(); stroke(lw * 0.4); }
      if (x === '!' || x === '?') { c.save(); c.font = `800 ${R * 0.8}px Fredoka, sans-serif`; c.fillStyle = x === '!' ? '#e8435a' : '#f2b51c'; c.textAlign = 'center'; c.fillText(x, R * 0.95, -R * 0.95 + Math.sin(t * 6) * 4); c.restore(); }
      if (x === 'zzz') { c.save(); c.font = `700 ${R * 0.45}px Fredoka, sans-serif`; c.fillStyle = ink; for (let i = 0; i < 3; i++) { const u = ((t * 0.5 + i / 3) % 1); c.globalAlpha = 1 - u; c.fillText('z', R * (0.8 + u * 0.6), -R * (0.7 + u * 0.9)); } c.restore(); }
      if (x === 'vein') { c.save(); c.translate(R * 0.55, -R * 0.6); c.strokeStyle = '#e8435a'; c.lineWidth = lw * 0.8; for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 2); c.beginPath(); c.moveTo(4, 4); c.quadraticCurveTo(10, 4, 10, 12); c.stroke(); } c.restore(); }
      if (x === 'steam') for (const s of [-1, 1]) { c.save(); c.globalAlpha = 0.6; c.beginPath(); c.arc(s * R * 0.9, -R * (1.0 + ((t * 2) % 0.5)), R * 0.14, 0, TAU); c.fillStyle = '#ddd'; c.fill(); c.restore(); }
      if (x === 'sparkle') for (let i = 0; i < 3; i++) { const a = t * 2 + i * 2.1; c.save(); c.translate(Math.cos(a) * R * 1.3, -R * 0.5 + Math.sin(a) * R * 0.4); c.beginPath(); for (let j = 0; j < 8; j++) { const r = j % 2 ? R * 0.04 : R * 0.13; c.lineTo(Math.cos(j * TAU / 8) * r, Math.sin(j * TAU / 8) * r); } c.fillStyle = '#ffd34d'; c.fill(); c.restore(); }
      if (x === 'bulb') { c.save(); c.translate(R * 1.1, -R * 1.25); c.beginPath(); c.arc(0, 0, R * 0.26, 0, TAU); c.fillStyle = '#fff3a6'; c.fill(); stroke(lw * 0.6); c.beginPath(); c.rect(-R * 0.1, R * 0.24, R * 0.2, R * 0.14); c.fillStyle = '#bbb'; c.fill(); stroke(lw * 0.5); for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.45; c.beginPath(); c.moveTo(Math.cos(a) * R * 0.36, Math.sin(a) * R * 0.36); c.lineTo(Math.cos(a) * R * 0.5, Math.sin(a) * R * 0.5); stroke(lw * 0.5); } c.restore(); }
    }
  }
  // ---------- hair ----------
  function hair(c, ch, R, ink, lw, t, back) {
    const h = ch.hair, col = ch.hairColor || ink, sway = Math.sin(t * 2.4) * 0.06; if (!h || h === 'none') return;
    const fill = (f) => { c.fillStyle = col; c.fill(); if (f !== false) { c.lineWidth = lw * 0.6; c.strokeStyle = ink; c.lineJoin = 'round'; c.stroke(); } };
    if (back) { // behind the head
      if (h === 'ponytail') { c.save(); c.rotate(sway); c.beginPath(); c.moveTo(R * 0.55, -R * 0.4); c.quadraticCurveTo(R * 1.35, -R * 0.1, R * 1.05, R * 0.75); c.quadraticCurveTo(R * 0.85, R * 0.2, R * 0.45, -R * 0.05); c.closePath(); fill(); c.restore(); }
      if (h === 'bob') { c.beginPath(); c.moveTo(-R * 1.02, -R * 0.1); c.quadraticCurveTo(-R * 1.15, R * 0.75, -R * 0.65, R * 0.8); c.lineTo(R * 0.65, R * 0.8); c.quadraticCurveTo(R * 1.15, R * 0.75, R * 1.02, -R * 0.1); c.closePath(); fill(); }
      if (h === 'pigtails') for (const s of [-1, 1]) { c.save(); c.translate(s * R * 0.92, -R * 0.35); c.rotate(s * (0.5 + sway)); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(s * R * 0.7, -R * 0.4, s * R * 0.9, R * 0.3, s * R * 0.35, R * 0.55); c.quadraticCurveTo(s * R * 0.4, R * 0.1, 0, 0); fill(); c.restore(); }
      if (h === 'long') { c.beginPath(); c.moveTo(-R * 1.0, -R * 0.2); c.quadraticCurveTo(-R * 1.2, R * 1.3, -R * 0.5, R * 1.45); c.lineTo(R * 0.5, R * 1.45); c.quadraticCurveTo(R * 1.2, R * 1.3, R * 1.0, -R * 0.2); c.closePath(); fill(); }
      return; }
    switch (h) {
      case 'side': case 'ponytail': case 'bob': case 'long': c.beginPath(); c.moveTo(-R * 0.98, -R * 0.05); c.quadraticCurveTo(-R * 1.05, -R * 1.1, R * 0.05, -R * 1.02); c.quadraticCurveTo(R * 1.05, -R * 0.95, R * 0.98, -R * 0.15); c.quadraticCurveTo(R * 0.4, -R * 0.62, -R * 0.15, -R * 0.45); c.quadraticCurveTo(-R * 0.55, -R * 0.4, -R * 0.98, -R * 0.05); fill(); break;
      case 'short': c.beginPath(); c.moveTo(-R * 0.95, -R * 0.3); c.quadraticCurveTo(-R * 0.9, -R * 1.12, 0, -R * 1.04); c.quadraticCurveTo(R * 0.9, -R * 1.12, R * 0.95, -R * 0.3); c.quadraticCurveTo(R * 0.2, -R * 0.62, -R * 0.95, -R * 0.3); fill(); break;
      case 'spiky': for (let i = 0; i < 9; i++) { const a = -Math.PI * 0.85 + i * Math.PI * 0.7 / 8, l = R * (0.25 + 0.12 * hsh(i)); c.beginPath(); c.moveTo(Math.cos(a) * R * 0.98, Math.sin(a) * R * 0.98); c.lineTo(Math.cos(a) * (R + l), Math.sin(a) * (R + l) + Math.sin(t * 3 + i) * 1.5); c.lineWidth = lw * 0.6; c.strokeStyle = col; c.lineCap = 'round'; c.stroke(); } break;
      case 'tuft': for (const [dx, hh, b] of [[-10, 26, -6], [2, 34, 4], [14, 24, 10]]) { c.beginPath(); c.moveTo(dx * R / 66, -R + 2); c.quadraticCurveTo((dx + b * 0.4) * R / 66, -R - hh * 0.6 * R / 66, (dx + b) * R / 66, -R - hh * R / 66); c.lineWidth = lw * 0.55; c.strokeStyle = col; c.lineCap = 'round'; c.stroke(); } break;
      case 'curl': c.beginPath(); c.moveTo(R * 0.1, -R); c.bezierCurveTo(R * 0.5, -R * 1.35, R * 0.95, -R * 1.05, R * 0.55, -R * 0.82); c.lineWidth = lw * 0.6; c.strokeStyle = col; c.stroke(); break;
      case 'mop': c.beginPath(); for (let i = 0; i <= 14; i++) { const a = Math.PI + i * Math.PI / 14, r = R * (1.06 + 0.06 * Math.sin(i * 2.7)); c.lineTo(Math.cos(a) * r, Math.sin(a) * r - R * 0.05); } c.quadraticCurveTo(0, -R * 0.45, -R * 1.06, -R * 0.05); fill(); break;
      case 'bun': c.beginPath(); c.arc(0, -R * 1.08, R * 0.3, 0, TAU); fill(); c.beginPath(); c.moveTo(-R * 0.98, -R * 0.1); c.quadraticCurveTo(-R, -R * 1.05, 0, -R * 1.0); c.quadraticCurveTo(R, -R * 1.05, R * 0.98, -R * 0.1); c.quadraticCurveTo(0, -R * 0.6, -R * 0.98, -R * 0.1); fill(); break;
      case 'pigtails': c.beginPath(); c.moveTo(-R * 0.98, -R * 0.15); c.quadraticCurveTo(-R * 0.95, -R * 1.08, 0, -R * 1.02); c.quadraticCurveTo(R * 0.95, -R * 1.08, R * 0.98, -R * 0.15); c.quadraticCurveTo(R * 0.3, -R * 0.75, 0, -R * 0.5); c.quadraticCurveTo(-R * 0.3, -R * 0.75, -R * 0.98, -R * 0.15); fill(); break;
      case 'cap': c.beginPath(); c.moveTo(-R * 0.98, -R * 0.25); c.quadraticCurveTo(-R * 0.9, -R * 1.15, 0, -R * 1.08); c.quadraticCurveTo(R * 0.9, -R * 1.15, R * 0.98, -R * 0.25); c.closePath(); fill(); c.beginPath(); c.ellipse(R * 0.7, -R * 0.28, R * 0.6, R * 0.14, -0.1, 0, TAU); fill(); break;
      case 'headband': c.beginPath(); c.rect(-R * 0.98, -R * 0.62, R * 1.96, R * 0.22); fill(); c.beginPath(); c.moveTo(R * 0.95, -R * 0.55); c.quadraticCurveTo(R * 1.4, -R * 0.6 + Math.sin(t * 8) * 5, R * 1.6, -R * 0.3); c.lineWidth = lw * 0.9; c.strokeStyle = col; c.stroke(); break;
    }
  }
  // ---------- strokes that wobble like pencil / ink (crayon, doodle) ----------
  function wob(ch, t) { const w = ch.wobble || 0; if (!w) return (x, y) => [x, y]; const boil = Math.floor(t * 8); return (x, y) => [x + noise(y * 0.05 + boil * 3.1, 1) * w, y + noise(x * 0.05 + boil * 2.3, 2) * w]; }
  function path(c, pts, W) { c.beginPath(); const p0 = W(...pts[0]); c.moveTo(p0[0], p0[1]); for (let i = 1; i < pts.length; i++) { const p = W(...pts[i]); c.lineTo(p[0], p[1]); } }
  function smoothLimb(c, pts, W) { const [a, b, d] = pts; const pa = W(...a), pb = W(...b), pd = W(...d); c.beginPath(); c.moveTo(pa[0], pa[1]); c.quadraticCurveTo(pb[0], pb[1], (pb[0] + pd[0]) / 2 * 0 + pd[0], pd[1]); }
  function hatch(c, col, w, h, t, dens = 9) { c.save(); c.strokeStyle = col; c.lineWidth = 3; c.globalAlpha = 0.9; for (let i = -h; i < w + h; i += dens) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i - h * 0.6, h); c.stroke(); } c.restore(); }
  // ---------- one character ----------
  function draw(c, x, y, s, ch, o = {}, t = 0) {
    const st = ch.style || 'bean', P = Object.assign({}, PROP[st], ch.prop || {}), ink = ch.ink || INK[st], d = o.flip || 1, W = wob(ch, t);
    const lw = P.lw * (ch.lineK || 1), sq = o.squash || 1, k = skeleton(P, o), seat = o.anchor === 'hip';
    const oy = seat ? 0 : -k.low - (o.air || 0); const out = { hands: [], feet: [], head: null };
    c.save(); c.translate(x, y); c.scale(s / Math.sqrt(sq), s * sq); c.translate(0, oy); if (o.rot) c.rotate(o.rot);
    const toCanvas = (px, py) => { const m = c.getTransform(), p = new DOMPoint(px, py).matrixTransform(m); return { x: p.x, y: p.y }; };
    if (ch.shadow && !seat) { c.save(); c.translate(0, k.low); c.scale(1, 0.18); c.beginPath(); c.arc(0, 0, P.head * 1.3 / (1 + (o.air || 0) / 200), 0, TAU); c.fillStyle = 'rgba(0,0,0,0.1)'; c.fill(); c.restore(); }
    const limbCol = ch.limb || ink, skin = ch.skin || '#ffffff';
    const strokeLimb = (pts, w, col, outline) => { if (outline) { path(c, pts, W); c.lineWidth = w + outline * 2; c.strokeStyle = ink; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); } path(c, pts, W); c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); };
    // ---- feet ----
    const foot = (p, prev, kk) => { const dir = (o.view === 'side' ? 1 : (kk === 'L' ? -1 : 1)) * d * 0.6 + (o.view === 'side' ? 0 : 0); const fx = p[0], fy = p[1];
      c.save(); c.translate(fx, fy); c.scale(d, 1);
      if (st === 'line') { c.beginPath(); c.ellipse((kk === 'L' ? -1 : 1) * 10 + 8, 6, 28, 13, 0, 0, TAU); c.fillStyle = ch.shoe || '#3d7487'; c.fill(); c.lineWidth = 4; c.strokeStyle = ink; c.stroke(); }
      else if (st === 'bean' || st === 'scribble') { c.beginPath(); c.ellipse((kk === 'L' ? -1 : 1) * 6 + 6, 6, 20, 13, 0, 0, TAU); c.fillStyle = ch.shoe || '#3b3d44'; c.fill(); }
      else if (st === 'kid') { c.beginPath(); c.moveTo(0, 0); c.lineTo((kk === 'L' ? -1 : 1) * 4 + 18, 2); c.lineWidth = lw; c.strokeStyle = ink; c.lineCap = 'round'; c.stroke(); if (ch.shoe) { c.beginPath(); c.ellipse(9, 2, 13, 7, 0, 0, TAU); c.fillStyle = ch.shoe; c.fill(); c.lineWidth = 3; c.stroke(); } }
      else if (st === 'crayon') { c.beginPath(); c.ellipse(8, 4, 18, 9, 0, 0, TAU); c.fillStyle = ch.shoe || '#4a7fd0'; c.fill(); c.lineWidth = 3; c.strokeStyle = ink; c.stroke(); }
      else if (st === 'doodle') { c.beginPath(); c.ellipse(10, 2, 17, 7, 0, 0, TAU); c.lineWidth = lw * 0.8; c.strokeStyle = ink; c.stroke(); }
      else if (st === 'sticker') { c.beginPath(); c.ellipse(9, 4, 16, 9, 0, 0, TAU); c.fillStyle = ch.shoe || '#4a4252'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#fff'; c.stroke(); }
      c.restore(); out.feet.push(toCanvas(fx, fy)); };
    // ---- legs ----
    const leg = (kk) => { const pts = k.legs[kk];
      if (st === 'line') strokeLimb(pts, lw * 1.25, limbCol);
      else if (st === 'sticker') strokeLimb(pts, lw * 1.2, '#fff', 2.2);
      else if (st === 'kid' && ch.pants) { strokeLimb([pts[0], pts[1], pts[2]], lw, ink); }
      else strokeLimb(pts, lw * (st === 'doodle' ? 0.9 : 1), limbCol);
      foot(pts[2], pts[1], kk); };
    leg('L'); leg('R');
    // ---- torso ----
    const nk = k.neck, hipY = 0, TW = P.shW * 2 + 40;
    c.save(); c.rotate(0);
    if (st === 'line') { strokeLimb([[0, hipY], [nk[0] / 2, nk[1] / 2], nk], lw * 1.25, limbCol); }
    else if (st === 'bean' || st === 'scribble') { c.save(); c.translate(nk[0] / 2, nk[1] / 2); c.rotate(k.lean); const bw = P.shW + 22, bh = P.torso * 0.62;
      const bean = () => { c.beginPath(); c.moveTo(0, -bh); c.bezierCurveTo(bw * 1.25, -bh, bw * 1.2, bh, 0, bh); c.bezierCurveTo(-bw * 1.2, bh, -bw * 1.25, -bh, 0, -bh); c.closePath(); };
      bean(); if (st === 'bean') { c.fillStyle = ch.body || '#f7c948'; c.fill(); c.save(); c.clip(); c.beginPath(); c.ellipse(bw * 0.45, bh * 0.15, bw * 0.45, bh * 1.0, 0, 0, TAU); c.fillStyle = 'rgba(0,0,0,0.08)'; c.fill(); c.beginPath(); c.ellipse(-bw * 0.4, -bh * 0.35, bw * 0.18, bh * 0.35, 0.2, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.25)'; c.fill(); c.restore(); }
      else { c.save(); c.clip(); c.translate(-bw * 1.3, -bh); hatch(c, ch.body || '#7ddc4a', bw * 2.6, bh * 2, t, 7); c.restore(); }
      if (ch.wear) bodyWear(c, ch, bw, bh, ink, lw, bean, t);
      bean(); c.lineWidth = lw * 0.9; c.strokeStyle = ink; c.stroke(); if (ch.tie) { c.beginPath(); c.moveTo(-8, -bh + 6); c.lineTo(8, -bh + 6); c.lineTo(4, -bh + 18); c.lineTo(10, -bh + 60); c.lineTo(0, -bh + 72); c.lineTo(-10, -bh + 60); c.lineTo(-4, -bh + 18); c.closePath(); c.fillStyle = ch.tie; c.fill(); c.lineWidth = 3; c.stroke(); }
      c.restore(); }
    else if (st === 'kid') { const top = nk, sw = P.shW + 6;
      if (ch.outfit === 'dress') { c.beginPath(); c.moveTo(top[0] - 18, top[1] + 4); c.lineTo(top[0] + 18, top[1] + 4); c.lineTo(top[0] + 62, hipY + 30); c.lineTo(top[0] - 62, hipY + 30); c.closePath(); c.fillStyle = ch.top || '#fff'; c.fill(); c.lineWidth = lw; c.strokeStyle = ink; c.lineJoin = 'round'; c.stroke(); }
      else { c.beginPath(); c.moveTo(top[0] - sw, top[1] + 6); c.lineTo(top[0] + sw, top[1] + 6); c.lineTo(top[0] + sw * 0.85, hipY - 4); c.lineTo(top[0] - sw * 0.85, hipY - 4); c.closePath(); c.fillStyle = ch.top || '#fff'; c.fill(); c.lineWidth = lw; c.strokeStyle = ink; c.lineJoin = 'round'; c.stroke();
        for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(top[0] + sd * sw, top[1] + 6); c.lineTo(top[0] + sd * (sw + 22), top[1] + 26); c.lineTo(top[0] + sd * (sw + 12), top[1] + 38); c.lineTo(top[0] + sd * sw * 0.95, top[1] + 30); c.fillStyle = ch.top || '#fff'; c.fill(); c.stroke(); }
        const pc = ch.pants || ch.bottom || '#fff', long = ch.outfit === 'pants'; c.beginPath(); c.moveTo(-sw * 0.85, hipY - 6); c.lineTo(sw * 0.85, hipY - 6); c.lineTo(sw * 0.9, hipY + (long ? 110 : 46)); c.lineTo(4, hipY + (long ? 110 : 46)); c.lineTo(0, hipY + 16); c.lineTo(-4, hipY + (long ? 110 : 46)); c.lineTo(-sw * 0.9, hipY + (long ? 110 : 46)); c.closePath(); c.fillStyle = pc; c.fill(); c.stroke(); } }
    else if (st === 'crayon') { const top = nk, sw = P.shW + 18; c.save(); c.beginPath(); const tp = [[top[0] - 14, top[1] + 2], [top[0] + 14, top[1] + 2], [sw + 6, hipY + 6], [-sw - 6, hipY + 6]]; path(c, tp, W); c.closePath(); c.save(); c.clip(); c.translate(-sw - 20, top[1]); hatch(c, ch.body || '#9b6bc9', sw * 2 + 40, hipY - top[1] + 20, t, 6); c.restore(); path(c, tp, W); c.closePath(); c.lineWidth = lw * 0.8; c.strokeStyle = ink; c.stroke();
      if (ch.tie) { const tt = [[top[0] - 7, top[1] + 4], [top[0] + 7, top[1] + 4], [top[0] + 10, top[1] + 70], [top[0], top[1] + 86], [top[0] - 10, top[1] + 70]]; path(c, tt, W); c.closePath(); c.fillStyle = ch.tie; c.fill(); c.lineWidth = 3; c.stroke(); } c.restore(); }
    else if (st === 'doodle') { const top = [nk[0], nk[1] + 20]; c.beginPath(); const p1 = W(top[0] - 24, top[1]), p2 = W(top[0] + 24, top[1]); c.moveTo(p1[0], p1[1]); c.quadraticCurveTo(top[0] - 34, hipY - 10, -26, hipY + 6); c.quadraticCurveTo(0, hipY + 16, 28, hipY + 4); c.quadraticCurveTo(top[0] + 34, hipY - 10, p2[0], p2[1]); c.lineWidth = lw; c.strokeStyle = ink; c.lineCap = 'round'; c.stroke(); }
    else if (st === 'sticker') { c.save(); c.translate(nk[0] / 2, nk[1] / 2 + 8); c.rotate(k.lean); const bw = P.shW + 10, bh = P.torso * 0.5; c.beginPath(); c.moveTo(0, -bh); c.bezierCurveTo(bw * 1.25, -bh, bw * 1.2, bh, 0, bh * 1.05); c.bezierCurveTo(-bw * 1.2, bh, -bw * 1.25, -bh, 0, -bh); c.fillStyle = ch.body || '#f15b6c'; c.fill(); c.lineWidth = 5; c.strokeStyle = '#fff'; c.stroke(); c.lineWidth = 2.5; c.strokeStyle = ink; c.stroke();
      if (ch.pattern === 'stripes') { c.save(); c.clip(); c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 8; for (let i = -bh; i < bh; i += 18) { c.beginPath(); c.moveTo(-bw * 1.3, i); c.lineTo(bw * 1.3, i + 6); c.stroke(); } c.restore(); }
      if (ch.pattern === 'dots') { c.save(); c.clip(); c.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 14; i++) { c.beginPath(); c.arc((hsh(i) - 0.5) * bw * 2, (hsh(i + 9) - 0.5) * bh * 2, 4, 0, TAU); c.fill(); } c.restore(); } c.restore(); }
    c.restore();
    // ---- arms + hands ----
    const hand = (p, ang, kk) => { c.save(); c.translate(p[0], p[1]); const big = st === 'line' ? 18 : st === 'sticker' ? 9 : 12;
      if (o.heldL && kk === 'L') o.heldL(c, 0, 0, ang); if (o.heldR && kk === 'R') o.heldR(c, 0, 0, ang);
      if (st === 'line') { c.rotate(-ang + Math.PI); c.beginPath(); c.ellipse(0, 6, 15, 18, 0, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 4; c.strokeStyle = ink; c.stroke(); c.beginPath(); c.ellipse(-13 * (kk === 'L' ? -1 : 1) * d, 0, 6, 10, 0.5 * (kk === 'L' ? -1 : 1) * d, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.stroke(); for (const fx of [-6, 0, 6]) { c.beginPath(); c.moveTo(fx, 12); c.lineTo(fx, 22); c.lineWidth = 2.5; c.stroke(); } }
      else if (st === 'bean' || st === 'scribble' || st === 'crayon') { c.beginPath(); c.arc(0, 0, big, 0, TAU); c.fillStyle = st === 'crayon' ? (ch.skin || '#f3d6b5') : '#fff'; c.fill(); c.lineWidth = lw * 0.8; c.strokeStyle = ink; c.stroke(); }
      else if (st === 'kid') { c.rotate(-ang); for (const a of [-0.6, 0, 0.6]) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a) * 14, Math.cos(a) * 14); c.lineWidth = lw * 0.8; c.strokeStyle = ink; c.lineCap = 'round'; c.stroke(); } }
      else if (st === 'doodle') { c.rotate(-ang); c.beginPath(); c.ellipse(0, 10, 7, 13, 0, 0, TAU); c.lineWidth = lw * 0.8; c.strokeStyle = ink; c.stroke(); }
      else if (st === 'sticker') { c.beginPath(); c.arc(0, 0, big, 0, TAU); c.fillStyle = ch.skin || '#f6d3b3'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = ink; c.stroke(); }
      c.restore(); out.hands.push(toCanvas(p[0], p[1])); };
    const arm = (kk) => { const pts = k.arms[kk]; const ang = Math.atan2(pts[2][0] - pts[1][0], pts[2][1] - pts[1][1]);
      if (st === 'line') strokeLimb(pts, lw * 1.1, limbCol); else if (st === 'sticker') strokeLimb(pts, lw * 1.1, '#fff', 2); else if (st === 'kid' && ch.outfit !== 'dress') strokeLimb([pts[0], pts[1], pts[2]].map((p, i) => i === 0 ? [p[0] + (kk === 'L' ? -12 : 12), p[1] + 22] : p), lw, ink); else strokeLimb(pts, lw * (st === 'doodle' ? 0.9 : 1), limbCol);
      hand(pts[2], ang, kk); };
    const armsOver = o.armsOver;
    if (!armsOver) { arm('L'); arm('R'); }
    // ---- head ----
    const R = P.head, hc = k.headC; c.save(); c.translate(hc[0], hc[1]); c.rotate((o.headTilt || 0) * d); if (o.headSY) { c.translate(0, R); c.scale(1 / Math.sqrt(o.headSY), o.headSY); c.translate(0, -R); }
    const fshake = (typeof o.face === 'string' && ['scared', 'scream', 'mega'].includes(o.face)) ? Math.sin(t * 70) * 2 : 0; c.translate(fshake, 0);
    hair(c, ch, R, ink, lw * 1.6, t, true);
    const hp = []; const HR = st === 'doodle' ? [R * 1.08, R * 0.9] : st === 'sticker' ? [R * 1.02, R * 0.95] : [R, R];
    for (let i = 0; i <= 36; i++) { const a = i / 36 * TAU; hp.push([Math.cos(a) * HR[0], Math.sin(a) * HR[1]]); } path(c, hp, W); c.closePath();
    c.fillStyle = skin; c.fill(); c.lineWidth = st === 'line' ? 6 : st === 'sticker' ? 3 : lw * (st === 'doodle' ? 1 : 0.9); c.strokeStyle = ink; c.stroke();
    if (st === 'sticker') { path(c, hp, W); c.closePath(); c.lineWidth = 6; c.strokeStyle = 'rgba(255,255,255,0.0)'; c.stroke(); }
    if (ch.ears) for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * R * 0.98, R * 0.05, R * 0.13, R * 0.2, 0, -Math.PI / 2 * sd - Math.PI / 2, Math.PI / 2 * -sd + Math.PI / 2 + (sd > 0 ? 0 : 0)); c.fillStyle = skin; c.fill(); c.lineWidth = lw * 0.6; c.strokeStyle = ink; c.stroke(); }
    if (ch.cheeks) for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * R * 0.52, R * 0.22, R * 0.14, R * 0.09, 0, 0, TAU); c.fillStyle = 'rgba(240,120,120,0.35)'; c.fill(); }
    if (ch.mask) maskWear(c, ch.mask, R, ink);
    face(c, o.face || ch.face || 'happy', R, ink, t, ch, o);
    if (!ch.hat || ch.hairUnderHat) hair(c, ch, R, ink, lw * 1.6, t, false);
    if (ch.hat) hatWear(c, ch, R, ink, lw, t);
    if (ch.glasses) for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * R * 0.33, -R * 0.1, R * 0.2, 0, TAU); c.lineWidth = lw * 0.6; c.strokeStyle = ink; c.stroke(); }
    out.head = Object.assign(toCanvas(0, 0), { r: R * s }); c.restore();
    if (armsOver) { arm('L'); arm('R'); }
    c.restore(); return out;
  }
  // ---------- costumes (Dec 28 2026): ch.hat, ch.mask, ch.wear — mix freely, e.g. make({ style:'bean', wear:'robber', hat:'beanie', mask:'bandit' }) ----------
  // hats: beanie | copcap | hardhat | chef | crown | party | cowboy | cap | tophat | helmet | slouch.   masks: bandit | shades | goggles.
  // wear (bean/scribble bodies): robber | cop | vest | apron | suit | doctor | sport | prisoner | soldier.
  const star = (c, x, y, r, col, ink) => { c.beginPath(); for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * 0.45 : r, a = -Math.PI / 2 + i * Math.PI / 5; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = 2; c.strokeStyle = ink; c.stroke(); };
  function bodyWear(c, ch, bw, bh, ink, lw, bean, t) { const w = ch.wear; c.save(); bean(); c.clip();
    const band = (y0, y1, col) => { c.fillStyle = col; c.fillRect(-bw * 1.4, y0, bw * 2.8, y1 - y0); };
    if (w === 'robber' || w === 'prisoner') { const col = w === 'robber' ? '#24242a' : '#f2a23a'; for (let y = -bh; y < bh; y += 34) band(y, y + 17, col); }
    if (w === 'cop') { band(bh * 0.45, bh * 0.62, '#1d2433'); c.fillStyle = '#e8c547'; c.fillRect(-12, bh * 0.45, 24, bh * 0.17); for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(0, -bh * 0.6 + i * bh * 0.28, 4, 0, TAU); c.fillStyle = '#e8c547'; c.fill(); } c.beginPath(); c.moveTo(-bw * 0.6, -bh); c.lineTo(0, -bh * 0.7); c.lineTo(bw * 0.6, -bh); c.lineWidth = 4; c.strokeStyle = ink; c.stroke(); }
    if (w === 'vest') { c.fillStyle = '#f2d23a'; c.fillRect(-bw * 1.4, -bh * 0.8, bw * 2.8, bh * 1.6); band(-bh * 0.1, bh * 0.05, '#d8dde3'); band(bh * 0.35, bh * 0.5, '#d8dde3'); }
    if (w === 'apron') { c.fillStyle = '#fff'; c.fillRect(-bw * 0.6, -bh * 0.55, bw * 1.2, bh * 1.8); c.strokeStyle = ink; c.lineWidth = 3; c.strokeRect(-bw * 0.6, -bh * 0.55, bw * 1.2, bh * 1.8); c.strokeRect(-bw * 0.3, bh * 0.1, bw * 0.6, bh * 0.3); }
    if (w === 'suit' || w === 'doctor') { const col = w === 'suit' ? '#2c3442' : '#ffffff'; c.fillStyle = col; c.beginPath(); c.moveTo(-bw * 1.4, -bh); c.lineTo(-6, -bh * 0.85); c.lineTo(-4, bh * 1.2); c.lineTo(-bw * 1.4, bh * 1.2); c.fill(); c.beginPath(); c.moveTo(bw * 1.4, -bh); c.lineTo(6, -bh * 0.85); c.lineTo(4, bh * 1.2); c.lineTo(bw * 1.4, bh * 1.2); c.fill(); c.strokeStyle = ink; c.lineWidth = 3; c.beginPath(); c.moveTo(-6, -bh * 0.85); c.lineTo(-4, bh * 1.2); c.moveTo(6, -bh * 0.85); c.lineTo(4, bh * 1.2); c.stroke(); if (w === 'doctor') { c.fillStyle = '#e8435a'; c.fillRect(bw * 0.3, -bh * 0.35, 16, 5); c.fillRect(bw * 0.3 + 5.5, -bh * 0.35 - 5.5, 5, 16); } }
    if (w === 'soldier') { c.fillStyle = '#9a8a5a'; c.fillRect(-bw * 1.4, -bh, bw * 2.8, bh * 2); band(bh * 0.35, bh * 0.5, '#5a4a2a'); c.fillStyle = '#d8c27a'; c.fillRect(-8, bh * 0.35, 16, bh * 0.15); for (const sd of [-1, 1]) { c.strokeStyle = '#6a5a3a'; c.lineWidth = 3; c.strokeRect(sd * bw * 0.45 - 16, -bh * 0.5, 32, 26); } for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(0, -bh * 0.7 + i * bh * 0.3, 4, 0, TAU); c.fillStyle = '#d8c27a'; c.fill(); } }
    if (w === 'sport') { band(-bh * 0.15, bh * 0.05, '#ffffff'); c.font = `800 ${bh * 0.5}px Fredoka, sans-serif`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(ch.number || '7', 0, bh * 0.6); }
    c.restore();
    if (w === 'cop') star(c, bw * 0.45, -bh * 0.42, 13, '#e8c547', ink);
    if (w === 'prisoner') { c.font = `800 22px Fredoka, sans-serif`; c.fillStyle = ink; c.textAlign = 'center'; c.fillText(ch.number || '0042', 0, -bh * 0.25); } }
  function maskWear(c, m, R, ink) { const ex = R * 0.32, ey = -R * 0.12;
    if (m === 'bandit') { c.beginPath(); c.moveTo(-R * 1.02, ey - R * 0.2); c.quadraticCurveTo(0, ey - R * 0.32, R * 1.02, ey - R * 0.2); c.lineTo(R * 1.0, ey + R * 0.16); c.quadraticCurveTo(0, ey + R * 0.26, -R * 1.0, ey + R * 0.16); c.closePath(); c.fillStyle = '#1e1e24'; c.fill();
      for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * ex, ey, R * 0.15, R * 0.12, 0, 0, TAU); c.fillStyle = '#fff'; c.fill(); }
      c.beginPath(); c.moveTo(-R * 0.98, ey); c.quadraticCurveTo(-R * 1.3, ey + R * 0.1, -R * 1.35, ey + R * 0.45); c.lineWidth = R * 0.08; c.strokeStyle = '#1e1e24'; c.lineCap = 'round'; c.stroke(); }
    if (m === 'shades') { for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * ex, ey, R * 0.22, R * 0.15, 0, 0, TAU); c.fillStyle = '#16161c'; c.fill(); } c.beginPath(); c.moveTo(-ex + R * 0.2, ey - R * 0.04); c.lineTo(ex - R * 0.2, ey - R * 0.04); c.lineWidth = 4; c.strokeStyle = '#16161c'; c.stroke(); }
    if (m === 'goggles') { c.fillStyle = '#5a5a66'; c.fillRect(-R, ey - R * 0.06, R * 2, R * 0.12); for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * ex, ey, R * 0.22, 0, TAU); c.fillStyle = 'rgba(170,220,255,0.6)'; c.fill(); c.lineWidth = 5; c.strokeStyle = '#5a5a66'; c.stroke(); } } }
  function hatWear(c, ch, R, ink, lw, t) { const h = ch.hat, col = ch.hatColor, ol = () => { c.lineWidth = Math.max(3, lw * 0.8); c.strokeStyle = ink; c.lineJoin = 'round'; c.stroke(); };
    const dome = (rx, top, fill) => { c.beginPath(); c.moveTo(-rx, -R * 0.35); c.bezierCurveTo(-rx, -R * top, rx, -R * top, rx, -R * 0.35); c.closePath(); c.fillStyle = fill; c.fill(); ol(); };
    if (h === 'beanie') { dome(R * 1.04, 1.55, col || '#2b2b33'); c.beginPath(); c.roundRect(-R * 1.08, -R * 0.5, R * 2.16, R * 0.26, R * 0.1); c.fillStyle = shadeC(col || '#2b2b33', 0.25); c.fill(); ol(); }
    if (h === 'copcap') { c.beginPath(); c.moveTo(-R * 0.85, -R * 0.55); c.lineTo(-R * 1.05, -R * 1.15); c.quadraticCurveTo(0, -R * 1.45, R * 1.05, -R * 1.15); c.lineTo(R * 0.85, -R * 0.55); c.closePath(); c.fillStyle = col || '#25355c'; c.fill(); ol();
      c.beginPath(); c.roundRect(-R * 0.9, -R * 0.68, R * 1.8, R * 0.2, 4); c.fillStyle = '#16192a'; c.fill(); ol(); c.beginPath(); c.ellipse(R * 0.1, -R * 0.42, R * 0.75, R * 0.14, 0.05, 0, Math.PI); c.fillStyle = '#16192a'; c.fill(); ol(); star(c, 0, -R * 0.95, R * 0.17, '#e8c547', ink); }
    if (h === 'hardhat') { dome(R * 0.95, 1.6, col || '#f2c22e'); c.beginPath(); c.roundRect(-R * 1.2, -R * 0.48, R * 2.4, R * 0.16, 6); c.fillStyle = col || '#f2c22e'; c.fill(); ol(); }
    if (h === 'chef') { c.beginPath(); c.rect(-R * 0.7, -R * 1.1, R * 1.4, R * 0.55); c.fillStyle = '#fff'; c.fill(); ol(); for (const [x, y, r] of [[-0.5, -1.3, 0.38], [0, -1.55, 0.45], [0.5, -1.3, 0.38]]) { c.beginPath(); c.arc(R * x, R * y, R * r, 0, TAU); c.fillStyle = '#fff'; c.fill(); ol(); } c.beginPath(); c.rect(-R * 0.68, -R * 1.08, R * 1.36, R * 0.5); c.fill(); }
    if (h === 'crown') { c.beginPath(); c.moveTo(-R * 0.6, -R * 0.75); for (let i = 0; i <= 4; i++) { c.lineTo(-R * 0.6 + i * R * 0.3, -R * (i % 2 ? 1.05 : 1.4)); } c.lineTo(R * 0.6, -R * 0.75); c.closePath(); c.fillStyle = col || '#f2c22e'; c.fill(); ol(); }
    if (h === 'party') { c.save(); c.rotate(0.25); c.beginPath(); c.moveTo(-R * 0.45, -R * 0.82); c.lineTo(0, -R * 1.9); c.lineTo(R * 0.45, -R * 0.82); c.closePath(); c.fillStyle = col || '#e8435a'; c.fill(); ol(); c.beginPath(); c.arc(0, -R * 1.92, R * 0.13, 0, TAU); c.fillStyle = '#f2c22e'; c.fill(); c.restore(); }
    if (h === 'cowboy') { c.beginPath(); c.ellipse(0, -R * 0.7, R * 1.5, R * 0.22, 0, 0, TAU); c.fillStyle = col || '#a8703a'; c.fill(); ol(); dome(R * 0.7, 1.75, col || '#a8703a'); }
    if (h === 'cap') { dome(R * 1.0, 1.5, col || '#e8435a'); c.beginPath(); c.ellipse(R * 0.8, -R * 0.42, R * 0.6, R * 0.13, 0, 0, TAU); c.fillStyle = col || '#e8435a'; c.fill(); ol(); }
    if (h === 'tophat') { c.beginPath(); c.ellipse(0, -R * 0.75, R * 1.1, R * 0.16, 0, 0, TAU); c.fillStyle = col || '#1e1e24'; c.fill(); ol(); c.beginPath(); c.rect(-R * 0.6, -R * 1.8, R * 1.2, R * 1.05); c.fillStyle = col || '#1e1e24'; c.fill(); ol(); }
    if (h === 'slouch') { c.beginPath(); c.ellipse(0, -R * 0.68, R * 1.45, R * 0.2, 0, 0, TAU); c.fillStyle = col || '#8a7550'; c.fill(); ol(); dome(R * 0.8, 1.65, col || '#8a7550'); c.fillStyle = '#3a3020'; c.fillRect(-R * 0.8, -R * 0.82, R * 1.6, R * 0.14); c.beginPath(); c.moveTo(-R * 0.55, -R * 0.75); c.quadraticCurveTo(-R * 1.0, -R * 1.25, -R * 0.75, -R * 1.5); c.lineTo(-R * 0.4, -R * 0.9); c.closePath(); c.fillStyle = col || '#8a7550'; c.fill(); ol(); }
    if (h === 'helmet') { dome(R * 1.08, 1.6, col || '#e8e8ee'); c.beginPath(); c.rect(-R * 0.15, -R * 1.1, R * 0.3, R * 0.6); c.fillStyle = '#e8435a'; c.fill(); } }
  const shadeC = (hex, k) => { const n = parseInt(hex.slice(1), 16); const f = (v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))); return `rgb(${f((n >> 16) & 255)},${f((n >> 8) & 255)},${f(n & 255)})`; };
  // ---------- the cast ----------
  const make = (o) => Object.assign({ style: 'bean', seed: Math.random() * 10 }, o);
  const cast = {
    // line style (classic thick-ink stick people, coloured hair + shoes)
    mia: make({ style: 'line', hair: 'ponytail', hairColor: '#3d7487', shoe: '#3d7487', ears: 1, seed: 1 }),
    leo: make({ style: 'line', hair: 'side', hairColor: '#3d7487', shoe: '#3d7487', ears: 1, seed: 2 }),
    ivy: make({ style: 'line', hair: 'pigtails', hairColor: '#b8455a', shoe: '#b8455a', ears: 1, seed: 3 }),
    // bean family (coloured bean body)
    sunny: make({ style: 'bean', body: '#f7c948', shadow: 1, seed: 4 }),
    pip: make({ style: 'bean', body: '#7fb2f0', hair: 'tuft', shadow: 1, seed: 5 }),
    kiwi: make({ style: 'scribble', body: '#7ddc4a', hair: 'curl', shadow: 1, seed: 6 }),
    boss: make({ style: 'scribble', body: '#7ddc4a', hair: 'curl', tie: '#f08a3c', shadow: 1, seed: 7 }),
    // kids in clothes
    tom: make({ style: 'kid', hair: 'short', hairColor: '#1b1b1b', top: '#ffffff', pants: '#ffffff', seed: 8 }),
    lily: make({ style: 'kid', hair: 'pigtails', outfit: 'dress', top: '#ffffff', seed: 9 }),
    ray: make({ style: 'kid', hair: 'spiky', skin: '#f2c9a0', top: '#4caf50', pants: '#6b5040', ears: 1, seed: 10 }),
    rosa: make({ style: 'kid', hair: 'pigtails', hairColor: '#1b1b1b', skin: '#f2c9a0', outfit: 'dress', top: '#e5395a', seed: 11 }),
    // crayon (coloured pencil look)
    mrbanks: make({ style: 'crayon', hair: 'short', hairColor: '#7b5a3a', skin: '#f3d6b5', body: '#5aa0e0', tie: '#d9363e', shoe: '#2d5fb0', wobble: 1.4, cheeks: 1, ears: 1, seed: 12 }),
    poppy: make({ style: 'crayon', hair: 'bob', hairColor: '#a46ad8', skin: '#f3d6b5', body: '#5ab0e8', shoe: '#e04b7d', wobble: 1.4, cheeks: 1, seed: 13 }),
    gus: make({ style: 'crayon', hair: 'spiky', hairColor: '#e8c33a', skin: '#f3d6b5', body: '#e8b23a', shoe: '#e04b4b', wobble: 1.4, cheeks: 1, ears: 1, seed: 14 }),
    // doodle (loose navy ink)
    dot: make({ style: 'doodle', wobble: 1.8, seed: 15 }),
    // stickers (big glossy eyes, sticker outline)
    nori: make({ style: 'sticker', bigEyes: 1, hair: 'bob', hairColor: '#8a5a32', skin: '#f6d3b3', body: '#f15b6c', pattern: 'stripes', seed: 16 }),
    max: make({ style: 'sticker', bigEyes: 1, hair: 'headband', hairColor: '#3f8fd6', skin: '#f6d3b3', body: '#e8462e', pattern: 'dots', seed: 17 }),
    robber: make({ style: 'bean', body: '#f2f2f2', wear: 'robber', hat: 'beanie', mask: 'bandit', shoe: '#2b2b33', shadow: 1, seed: 19 }),
    digger: make({ style: 'bean', body: '#9a8a5a', wear: 'soldier', hat: 'slouch', shoe: '#4a3a2a', shadow: 1, seed: 22 }),
    cop: make({ style: 'bean', body: '#4f7fd0', wear: 'cop', hat: 'copcap', shoe: '#1d2433', shadow: 1, seed: 20 }),
    bea: make({ style: 'sticker', bigEyes: 1, hair: 'bun', hairColor: '#d08a3a', skin: '#f6d3b3', body: '#f7d23e', seed: 18 }),
  };
  window.ZCast = { draw, make, cast, FACE, styles: Object.keys(PROP), version: '1.0' };
})();
