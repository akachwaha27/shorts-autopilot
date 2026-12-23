// ===== Zorbly B9 Whiteboard kit (Stickman Video Director B9 grammar, our own canvas code) =====
// One white #FEFEFC board, ONE pen: every stroke of a page is queued serially (peak simultaneous writing = 1),
// grows along its arc length, lifts, travels. Black organic contours, lighter detail, red/grey emphasis,
// rounded pen-alphabet lettering (PEN, loaded from the cloned skill at build time), static grey handwritten captions,
// editor drags (marquee + 8 handles + cursor) that move or tip a finished object while the pen pauses.
const VW = 1920, VH = 1080, TAU = Math.PI * 2; let NOW = 0;
const BG = '#FEFEFC', INK = '#161616', RED = '#B82924', GREY = '#878A90', CAPG = '#565656', SEL = '#4A86E8', HINK = '#314867', BLUE = '#2F5D9E';
const lerp = (a, b, u) => a + (b - a) * u, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const eio = (u) => { u = clamp(u); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
const hsh = (a, b = 0) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
// pen widths on the 1920 board (skill PEN_WIDTHS x 1.5)
const PW = { contour: 7.0, scenery: 6.4, object: 6.0, detail: 4.3, fine: 3.4, label: 3.6, big: 5.2 };
let SEED = 1; const INKW = 1.3; // global pen weight (bolder for phone screens; also keeps sparse boards from reading as frozen)
// ---------- path helpers: every shape is a list of strokes {p:[[x,y]...], w, c} ----------
function organic(pts, wob = 0.9, dens = 6) { const out = []; const sd = SEED++;
  for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(d / dens));
    for (let s = 0; s < (i < pts.length - 2 ? n : n + 1); s++) { const u = s / n, e = Math.sin(u * Math.PI); out.push([lerp(x0, x1, u) + Math.sin(sd * 1.7 + i * 2.9 + u * 5.8) * wob * e, lerp(y0, y1, u) + Math.cos(sd * 2.1 + i * 3.3 + u * 5.1) * wob * e]); } }
  return out.length > 1 ? out : pts; }
const st = (pts, w = 'contour', c = INK, wob = 0.9) => ({ p: organic(pts, wob), w: typeof w === 'number' ? w : PW[w], c });
const ln = (x0, y0, x1, y1, w = 'contour', c = INK) => st([[x0, y0], [x1, y1]], w, c);
const pl = (pts, w = 'contour', c = INK) => st(pts, w, c);
function arcP(cx, cy, rx, ry, a0, a1, n = 0) { n = n || Math.max(8, Math.ceil(Math.abs(a1 - a0) * Math.max(rx, ry) / 10)); const o = []; for (let i = 0; i <= n; i++) { const a = lerp(a0, a1, i / n); o.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return o; }
const arc = (cx, cy, rx, ry, a0, a1, w = 'contour', c = INK) => st(arcP(cx, cy, rx, ry, a0, a1), w, c, 0.5);
// hand circle: starts at the top-left, overshoots a little, like the skill's make_circle
function circ(cx, cy, rx, ry = rx, w = 'contour', c = INK) { const n = Math.max(18, Math.ceil(rx / 3)), o = [], sd = SEED++; for (let i = 0; i <= n; i++) { const a = -1.6 + (i / n) * TAU * 1.03; o.push([cx + Math.cos(a) * (rx + Math.sin(i * 0.4 + sd) * rx * 0.02), cy + Math.sin(a) * (ry - Math.cos(i * 0.4 + sd) * ry * 0.015)]); } return { p: o, w: typeof w === 'number' ? w : PW[w], c }; }
function bez(p0, p1, p2, p3, n = 24) { const o = []; for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u; o.push([v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]); } return o; }
function qd(p0, p1, p2, n = 20) { const o = []; for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u; o.push([v * v * p0[0] + 2 * v * u * p1[0] + u * u * p2[0], v * v * p0[1] + 2 * v * u * p1[1] + u * u * p2[1]]); } return o; }
const cv = (p0, p1, p2, w = 'contour', c = INK) => st(qd(p0, p1, p2), w, c, 0.6);
function rect(x, y, w, h, wd = 'object', c = INK) { return [st([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y + 2]], wd, c)]; }
const tr = (g, dx, dy, s = 1, fl = 1) => g.map((k) => ({ ...k, p: k.p.map(([x, y]) => [dx + x * s * fl, dy + y * s]) })); // scale about 0,0 then move; fl=-1 mirrors
const rot = (g, cx, cy, a) => g.map((k) => ({ ...k, p: k.p.map(([x, y]) => [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)]) }));
const col = (g, c) => g.map((k) => ({ ...k, c }));
const wid = (g, w) => g.map((k) => ({ ...k, w: typeof w === 'number' ? w : PW[w] }));
// ---------- pen lettering (rounded monoline alphabet from the skill: PEN[ch] = [strokes, advance]) ----------
const CAPMAP = { '‘': "'", '’': "'", '“': '"', '”': '"', '–': '-', '—': '-', ';': ',', 'é': 'e', '(': '', ')': '' };
function glyphs(text, cap) { const out = []; let x = 0; [...text].forEach((ch0, i) => { const ch = CAPMAP[ch0] !== undefined ? CAPMAP[ch0] : ch0; if (!ch) return; const g = PEN[ch] || PEN[ch.toUpperCase()] || PEN[ch.toLowerCase()]; if (!g) { x += 0.45 * cap; return; } const [ss, adv] = g, stretch = 1 + 0.022 * Math.sin(i * 2.38 + 0.4), sl = 0.018 * Math.sin(i * 1.9), sh = 0.012 * Math.sin(i * 1.7);
  for (const s of ss) out.push(s.map(([u, v]) => [(u + sl * v) * cap + x, (v * stretch + sh) * cap])); x += (adv + 0.015) * cap; }); return { strokes: out, width: x }; }
const textW = (s, cap) => glyphs(s, cap).width;
// write(text, x, y(top of caps), cap, {c, w, align:'l'|'c'|'r', max}) -> strokes (each glyph stroke is its own pen path)
function write(text, x, y, cap = 44, o = {}) { let g = glyphs(text, cap); if (o.max && g.width > o.max) { cap *= o.max / g.width; g = glyphs(text, cap); } const dx = o.align === 'c' ? x - g.width / 2 : o.align === 'r' ? x - g.width : x; const w = o.w || Math.max(2.6, cap * 0.075);
  return g.strokes.map((s) => ({ p: s.map(([u, v]) => [dx + u, y + v]), w, c: o.c || INK, txt: 1 })); }
// ---------- characters ----------
// stick(x, yFeet, s, o): round-headed B9 stick person. o: face 'calm'|'happy'|'sad'|'shock'|'angry'|'smug'|'sleep'|'worry'|'none', look -1|1,
// arms: [rightArm, leftArm] each an angle pair [shoulder, elbow] in radians from straight down (+ = toward facing side), or preset names
// 'down','up','point','hip','wave','hold','reach','cheer','throw','fold'; legs: 'stand'|'walk'|'run'|'sit'|'kneel'|'lie'; hat: 'helmet'|'crown'|'tiara'|'diadem'|'priest'|'none'; beard; cape; hold: 'spear'|'sword'|'cup'|'scroll'|'shield'|'bow'|'torch'|'ring'|'book' (in the front hand)
const ARMS = { down: [0.15, 0.1], up: [2.7, 0.2], point: [1.45, 0.05], hip: [0.6, -1.9], wave: [2.4, 0.7], hold: [0.9, 0.9], reach: [1.2, 0.3], cheer: [2.5, 0.3], throw: [2.9, -0.6], fold: [0.7, 1.7], back: [-0.5, -0.3], low: [0.5, 0.3] };
function limb(x, y, a1, a2, L1, L2, dir) { const e = [x + Math.sin(a1) * L1 * dir, y + Math.cos(a1) * L1], h = [e[0] + Math.sin(a1 + a2) * L2 * dir, e[1] + Math.cos(a1 + a2) * L2]; return { e, h }; }
function stick(x, y, s = 1, o = {}) { const d = o.dir || 1, R = 44 * s, out = []; const lg = o.legs || 'stand';
  let hipY = y - 150 * s, hx = x; if (lg === 'sit') hipY = y - 92 * s; if (lg === 'kneel') hipY = y - 100 * s; if (lg === 'lie') { return lieStick(x, y, s, o); }
  const neckY = hipY - 120 * s, headY = neckY - R * 0.96, lean = (o.lean || 0) * s; const nx = hx + lean;
  // head
  out.push(circ(nx, headY, R, R, PW.contour * Math.min(1.25, Math.max(0.7, s))));
  const fw = PW.detail * Math.min(1.3, Math.max(0.6, s)), lk = (o.look || 0) * R * 0.18, fy = headY + R * 0.05, face = o.face || 'calm';
  if (face !== 'none') {
    if (face === 'sleep' || face === 'dead') { out.push(arc(nx - R * 0.36 + lk, fy - R * 0.08, R * 0.13, R * 0.08, 0.2, Math.PI - 0.2, fw)); out.push(arc(nx + R * 0.3 + lk, fy - R * 0.08, R * 0.13, R * 0.08, 0.2, Math.PI - 0.2, fw)); }
    else { const ey = face === 'shock' ? R * 0.12 : R * 0.08; out.push(st([[nx - R * 0.34 + lk, fy - ey - R * 0.1], [nx - R * 0.34 + lk, fy + ey - R * 0.1]], fw, INK, 0.2)); out.push(st([[nx + R * 0.28 + lk, fy - ey - R * 0.1], [nx + R * 0.28 + lk, fy + ey - R * 0.1]], fw, INK, 0.2));
      if (face === 'angry') { out.push(ln(nx - R * 0.52 + lk, fy - R * 0.42, nx - R * 0.18 + lk, fy - R * 0.3, fw)); out.push(ln(nx + R * 0.46 + lk, fy - R * 0.42, nx + R * 0.12 + lk, fy - R * 0.3, fw)); }
      if (face === 'worry' || face === 'sad') { out.push(ln(nx - R * 0.5 + lk, fy - R * 0.3, nx - R * 0.2 + lk, fy - R * 0.42, fw)); out.push(ln(nx + R * 0.44 + lk, fy - R * 0.3, nx + R * 0.14 + lk, fy - R * 0.42, fw)); } }
    const my = fy + R * 0.38;
    if (face === 'happy' || face === 'smug') out.push(arc(nx + lk, my - R * 0.16, R * 0.3, R * 0.18, 0.35, Math.PI - 0.35, fw));
    else if (face === 'sad' || face === 'worry') out.push(arc(nx + lk, my + R * 0.1, R * 0.24, R * 0.12, Math.PI + 0.4, TAU - 0.4, fw));
    else if (face === 'shock') out.push(circ(nx + lk, my, R * 0.12, R * 0.15, fw));
    else if (face === 'angry') out.push(ln(nx - R * 0.2 + lk, my, nx + R * 0.2 + lk, my - R * 0.02, fw));
    else if (face !== 'sleep' && face !== 'dead') out.push(ln(nx - R * 0.14 + lk, my, nx + R * 0.16 + lk, my, fw));
  }
  if (o.beard) out.push(cv([nx - R * 0.7, headY + R * 0.5], [nx, headY + R * 1.45], [nx + R * 0.7, headY + R * 0.5], 'detail'));
  hat(out, nx, headY, R, o.hat, d);
  // body
  out.push(st([[nx, neckY], [hx, hipY]], PW.contour * Math.min(1.2, Math.max(0.7, s))));
  if (o.cape) out.push(st([[nx - 8 * s * d, neckY + 6 * s], [hx - 46 * s * d, hipY + 40 * s], [hx - 30 * s * d, hipY + 70 * s]], 'detail', o.cape === 'red' ? RED : INK));
  if (o.robe) out.push(st([[nx - 34 * s, neckY + 30 * s], [hx - 52 * s, y - 20 * s], [hx + 52 * s, y - 20 * s], [nx + 34 * s, neckY + 30 * s]], 'detail', o.robe === 'red' ? RED : INK));
  // legs
  const LL = 80 * s;
  if (lg === 'stand') { out.push(st([[hx, hipY], [hx - 36 * s, y]], PW.contour * Math.min(1.2, s))); out.push(st([[hx, hipY], [hx + 36 * s, y]], PW.contour * Math.min(1.2, s))); }
  else if (lg === 'walk' || lg === 'run') { const k = lg === 'run' ? 1.5 : 1; out.push(st([[hx, hipY], [hx + 30 * s * d * k, hipY + 78 * s], [hx + 62 * s * d * k, y - (k > 1 ? 30 * s : 0)]], PW.contour * Math.min(1.2, s))); out.push(st([[hx, hipY], [hx - 22 * s * d * k, hipY + 80 * s], [hx - 56 * s * d * k, y]], PW.contour * Math.min(1.2, s))); }
  else if (lg === 'sit') { out.push(st([[hx, hipY], [hx + 78 * s * d, hipY], [hx + 78 * s * d, y]], PW.contour * Math.min(1.2, s))); out.push(st([[hx, hipY + 4], [hx + 62 * s * d, hipY + 6], [hx + 66 * s * d, y]], PW.detail)); }
  else if (lg === 'kneel') { out.push(st([[hx, hipY], [hx + 58 * s * d, hipY + 50 * s], [hx + 58 * s * d, y]], PW.contour * Math.min(1.2, s))); out.push(st([[hx, hipY], [hx - 20 * s * d, y], [hx - 90 * s * d, y]], PW.contour * Math.min(1.2, s))); }
  // arms (front = toward dir)
  const sy = neckY + 22 * s, ar = o.arms || ['down', 'down']; const A = (a) => (typeof a === 'string' ? ARMS[a] : a) || ARMS.down;
  const fr = limb(nx, sy, A(ar[0])[0], A(ar[0])[1], 62 * s, 58 * s, d), bk = limb(nx, sy, A(ar[1])[0], A(ar[1])[1], 62 * s, 58 * s, -d);
  out.push(st([[nx, sy], fr.e, fr.h], PW.contour * 0.9 * Math.min(1.2, s))); out.push(st([[nx, sy], bk.e, bk.h], PW.contour * 0.9 * Math.min(1.2, s)));
  if (o.hold) out.push(...held(o.hold, fr.h, s, d, A(ar[0])));
  if (o.holdB) out.push(...held(o.holdB, bk.h, s, -d, A(ar[1])));
  out.anchor = { head: [nx, headY], R, hand: fr.h, handB: bk.h, hip: [hx, hipY], neck: [nx, neckY], top: headY - R };
  return out; }
function lieStick(x, y, s, o) { const R = 44 * s, out = [], hx = x, hy = y - R; out.push(circ(hx, hy, R, R, PW.contour)); const fw = PW.detail, f = o.face || 'sleep';
  if (f === 'sleep' || f === 'dead') { out.push(arc(hx - R * 0.1, hy - R * 0.36, R * 0.08, R * 0.13, -Math.PI / 2 + 0.2, Math.PI / 2 - 0.2, fw)); out.push(arc(hx - R * 0.1, hy + R * 0.3, R * 0.08, R * 0.13, -Math.PI / 2 + 0.2, Math.PI / 2 - 0.2, fw)); }
  else { out.push(ln(hx - R * 0.18, hy - R * 0.34, hx - R * 0.02, hy - R * 0.34, fw)); out.push(ln(hx - R * 0.18, hy + R * 0.28, hx - R * 0.02, hy + R * 0.28, fw)); }
  hat(out, hx, hy, R, o.hat, 1, true);
  out.push(st([[hx + R, y - R * 0.9], [hx + 250 * s, y - R * 0.8]], PW.contour)); out.push(st([[hx + 250 * s, y - R * 0.8], [hx + 360 * s, y - R * 1.1]], PW.contour)); out.push(st([[hx + 250 * s, y - R * 0.8], [hx + 362 * s, y - R * 0.5]], PW.contour));
  out.push(st([[hx + R * 1.4, y - R * 0.95], [hx + 150 * s, y - R * 1.5], [hx + 200 * s, y - R * 1.1]], PW.contour * 0.9));
  out.anchor = { head: [hx, hy], R, top: hy - R }; return out; }
function hat(out, nx, hy, R, h, d, lying) { if (!h || h === 'none') return; if (lying) { if (h === 'crown' || h === 'diadem') out.push(st([[nx - R * 1.05, hy - R * 0.5], [nx - R * 1.35, hy - R * 0.25], [nx - R * 1.15, hy], [nx - R * 1.35, hy + R * 0.25], [nx - R * 1.05, hy + R * 0.5]], 'detail', RED)); return; }
  if (h === 'helmet') { out.push(st([[nx - R * 1.0, hy - R * 0.05], [nx - R * 0.95, hy - R * 0.62], [nx - R * 0.3, hy - R * 1.08], [nx + R * 0.4, hy - R * 1.06], [nx + R * 0.95, hy - R * 0.55], [nx + R * 1.0, hy - R * 0.05]], 'detail')); out.push(st([[nx - R * 0.5 * d, hy - R * 1.02], [nx - R * 0.1 * d, hy - R * 1.6], [nx + R * 0.7 * d, hy - R * 1.55], [nx + R * 1.1 * d, hy - R * 1.1]], 'detail', RED)); }
  else if (h === 'crown') { out.push(st([[nx - R * 0.72, hy - R * 0.68], [nx - R * 0.8, hy - R * 1.32], [nx - R * 0.4, hy - R * 0.96], [nx, hy - R * 1.42], [nx + R * 0.4, hy - R * 0.96], [nx + R * 0.8, hy - R * 1.32], [nx + R * 0.72, hy - R * 0.68]], 'detail', RED)); }
  else if (h === 'diadem') { out.push(st(arcP(nx, hy - R * 0.1, R * 1.02, R * 0.6, Math.PI + 0.25, TAU - 0.25), 'detail', RED)); out.push(st([[nx - R * 0.96 * d, hy - R * 0.2], [nx - R * 1.4 * d, hy + R * 0.3]], 'fine', RED)); }
  else if (h === 'tiara') { out.push(st([[nx - R * 0.66, hy - R * 0.74], [nx - R * 0.5, hy - R * 1.75], [nx + R * 0.5, hy - R * 1.75], [nx + R * 0.66, hy - R * 0.74]], 'detail')); out.push(st([[nx - R * 0.56, hy - R * 1.2], [nx + R * 0.56, hy - R * 1.2]], 'fine', RED)); }
  else if (h === 'priest') { out.push(st([[nx - R * 0.95, hy - R * 0.3], [nx, hy - R * 1.5], [nx + R * 0.95, hy - R * 0.3]], 'detail')); }
  else if (h === 'cap') { out.push(st(arcP(nx, hy - R * 0.25, R * 1.0, R * 0.85, Math.PI + 0.1, TAU - 0.1), 'detail')); out.push(st([[nx + R * 0.2 * d, hy - R * 1.08], [nx + R * 0.7 * d, hy - R * 1.45]], 'detail')); } }
function held(k, [x, y], s, d, arm) { const o = []; const ang = arm[0] + arm[1];
  if (k === 'spear' || k === 'sarissa') { const L = (k === 'sarissa' ? 420 : 240) * s, a = -Math.PI / 2 + 0.25 * d; const ux = Math.cos(a) * d * 0 + 0.18 * d, uy = -1; const n = Math.hypot(ux, uy); o.push(st([[x - ux / n * 70 * s, y - uy / n * 70 * s], [x + ux / n * L, y + uy / n * L]], 'object')); const tx = x + ux / n * L, ty = y + uy / n * L; o.push(st([[tx - 12 * s, ty + 10 * s], [tx + ux / n * 30 * s, ty - 30 * s], [tx + 12 * s, ty + 8 * s]], 'detail')); }
  else if (k === 'sword') { const ux = Math.sin(ang) * d, uy = Math.cos(ang); o.push(st([[x, y], [x + ux * 120 * s, y + uy * 120 * s]], 'object')); o.push(st([[x - uy * 22 * s, y + ux * 22 * s], [x + uy * 22 * s, y - ux * 22 * s]], 'detail')); }
  else if (k === 'cup') { o.push(st([[x - 18 * s, y - 30 * s], [x - 12 * s, y], [x + 12 * s, y], [x + 18 * s, y - 30 * s]], 'detail')); }
  else if (k === 'scroll') { o.push(...rect(x - 30 * s, y - 50 * s, 60 * s, 80 * s, 'detail')); o.push(ln(x - 18 * s, y - 30 * s, x + 18 * s, y - 30 * s, 'fine')); o.push(ln(x - 18 * s, y - 12 * s, x + 14 * s, y - 12 * s, 'fine')); }
  else if (k === 'shield') { o.push(circ(x + 10 * s * d, y - 10 * s, 56 * s, 56 * s, 'object')); o.push(circ(x + 10 * s * d, y - 10 * s, 14 * s, 14 * s, 'fine', RED)); }
  else if (k === 'torch') { o.push(ln(x, y + 20 * s, x + 10 * s * d, y - 70 * s, 'object')); o.push(st([[x + 10 * s * d, y - 70 * s], [x - 8 * s * d, y - 100 * s], [x + 14 * s * d, y - 132 * s], [x + 26 * s * d, y - 96 * s], [x + 10 * s * d, y - 70 * s]], 'detail', RED)); }
  else if (k === 'ring') { o.push(circ(x + 16 * s * d, y - 12 * s, 12 * s, 12 * s, 'detail', RED)); }
  else if (k === 'book') { o.push(...rect(x - 34 * s, y - 50 * s, 68 * s, 52 * s, 'detail')); o.push(ln(x, y - 50 * s, x, y + 2 * s, 'fine')); }
  else if (k === 'bow') { o.push(st(arcP(x, y, 30 * s, 90 * s, -1.2, 1.2), 'object')); o.push(ln(x + Math.cos(-1.2) * 30 * s, y - Math.sin(1.2) * 90 * s, x + Math.cos(1.2) * 30 * s, y + Math.sin(1.2) * 90 * s, 'fine')); }
  return o; }
// a crowd / army: n heads with bodies, rows; o.pikes adds sarissas, o.hat
function crowd(x0, x1, y, n, s = 0.5, o = {}) { const out = []; for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) : 0.5, x = lerp(x0, x1, u) + (hsh(i, 3) - 0.5) * 16, yy = y - (o.rows ? (i % o.rows) * 34 * s : 0); const R = 40 * s; out.push(circ(x, yy - 250 * s, R, R, PW.object * Math.max(0.6, s * 1.4))); out.push(st([[x, yy - 250 * s + R], [x, yy - 110 * s]], PW.object * Math.max(0.6, s * 1.4))); out.push(st([[x - 30 * s, yy], [x, yy - 110 * s], [x + 30 * s, yy]], PW.object * Math.max(0.6, s * 1.4)));
    if (o.pikes) { const lean = o.pikes === 'level' ? 1 : 0; out.push(st([[x + 30 * s, yy - 120 * s], lean ? [x + 520 * s * (o.dir || 1), yy - 160 * s] : [x + 60 * s, yy - 560 * s]], 'fine')); }
    if (o.hat === 'helmet') out.push(st([[x - R, yy - 250 * s], [x - R * 0.6, yy - 250 * s - R * 1.1], [x + R * 0.6, yy - 250 * s - R * 1.1], [x + R, yy - 250 * s]], 'fine', RED));
    if (o.hat === 'tiara') out.push(st([[x - R * 0.7, yy - 250 * s - R * 0.7], [x - R * 0.5, yy - 250 * s - R * 1.7], [x + R * 0.5, yy - 250 * s - R * 1.7], [x + R * 0.7, yy - 250 * s - R * 0.7]], 'fine'));
    if (o.arms !== false) out.push(st([[x - 34 * s, yy - 150 * s], [x, yy - 200 * s], [x + 34 * s, yy - 150 * s]], 'fine')); }
  return out; }
// ---------- props ----------
function horse(x, y, s = 1, d = 1, o = {}) { const out = [], P = (a, b) => [x + a * s * d, y + b * s]; // y = hoof line
  out.push(st([P(-150, -150), P(-60, -170), P(60, -168), P(120, -150)], 'contour')); // back
  out.push(st([P(-150, -150), P(-160, -110), P(-120, -80), P(60, -82), P(110, -100), P(120, -150)], 'contour')); // belly
  out.push(st([P(110, -150), P(150, -240), P(190, -262), P(240, -220), P(232, -200), P(180, -212), P(150, -150), P(120, -120)], 'contour')); // neck + head
  out.push(st([P(168, -262), P(160, -292), P(180, -270)], 'detail')); out.push(st([P(200, -240), P(206, -236)], 'detail'));
  out.push(st([P(115, -160), P(140, -232), P(175, -258)], 'fine')); // mane
  const leg = (a, k) => out.push(st([P(a, -88), P(a + k * 10, -40), P(a + k * 4, 0)], 'contour')); if (o.rear) { out.push(st([P(80, -95), P(150, -120), P(170, -70)], 'contour')); out.push(st([P(50, -88), P(118, -60), P(126, -20)], 'contour')); } else { leg(70, 1); leg(40, -1); } leg(-110, 1); leg(-138, -1);
  out.push(st([P(-152, -148), P(-200, -110), P(-205, -50)], 'detail')); // tail
  out.anchor = { saddle: P(-10, -170) }; return out; }
function elephant(x, y, s = 1, d = 1) { const P = (a, b) => [x + a * s * d, y + b * s], out = [];
  out.push(st([P(-170, -120), P(-160, -250), P(-60, -300), P(80, -290), P(150, -240), P(175, -170)], 'contour'));
  out.push(st([P(175, -170), P(200, -120), P(215, -40), P(240, -10), P(250, -30)], 'contour')); // trunk
  out.push(st([P(-170, -120), P(-160, -60), P(140, -70), P(160, -130)], 'contour'));
  for (const a of [-140, -80, 60, 110]) out.push(st([P(a, -70), P(a + 4, 0), P(a + 32, 0), P(a + 30, -70)], 'contour'));
  out.push(st([P(80, -250), P(30, -220), P(40, -150), P(110, -160)], 'detail')); out.push(st([P(150, -215), P(154, -210)], 'detail')); out.push(st([P(170, -160), P(220, -150), P(240, -170)], 'detail', GREY)); return out; }
function ship(x, y, s = 1, d = 1, o = {}) { const P = (a, b) => [x + a * s * d, y + b * s], out = [];
  out.push(st([P(-260, -40), P(-200, 20), P(200, 20), P(270, -60), P(300, -50)], 'contour')); out.push(st([P(-260, -40), P(240, -40)], 'detail'));
  for (let i = 0; i < 9; i++) out.push(st([P(-180 + i * 45, -20), P(-200 + i * 45, 50)], 'fine'));
  if (o.sail !== false) { out.push(ln(...P(0, -40), ...P(0, -260), 'object')); out.push(st([P(-110, -240), P(-120, -120), P(120, -120), P(110, -240), P(-110, -240)], 'detail')); }
  if (o.ram) out.push(st([P(270, -10), P(330, 0), P(270, 15)], 'detail', RED)); return out; }
function waves(x0, x1, y, n = 6, c = GREY, w = 'fine') { const out = []; for (let i = 0; i < n; i++) { const xa = lerp(x0, x1, i / n), xb = xa + (x1 - x0) / n * 0.8; out.push(st(qd([xa, y + (i % 2) * 14], [(xa + xb) / 2, y - 18 + (i % 2) * 14], [xb, y + (i % 2) * 14]), w, c)); } return out; }
function temple(x, y, s = 1) { const P = (a, b) => [x + a * s, y + b * s], out = []; out.push(st([P(-230, -300), P(0, -390), P(230, -300), P(-230, -300)], 'contour')); out.push(st([P(-240, -280), P(240, -280)], 'object'));
  for (let i = 0; i < 5; i++) out.push(st([P(-180 + i * 90, -276), P(-180 + i * 90, -20)], 'object')); out.push(st([P(-250, -10), P(250, -10)], 'contour')); out.push(st([P(-270, 0), P(270, 0)], 'object')); return out; }
function walls(x0, x1, y, h = 220, o = {}) { const out = []; out.push(st([[x0, y], [x0, y - h], [x1, y - h], [x1, y]], 'contour')); const n = Math.max(3, Math.round((x1 - x0) / 60)); const mer = []; for (let i = 0; i <= n; i++) { const xx = lerp(x0, x1, i / n); mer.push([xx, y - h], [xx, y - h - (i % 2 ? 0 : 26)]); } out.push(st(mer, 'detail'));
  if (o.gate) out.push(st([[ (x0 + x1) / 2 - 50, y], [(x0 + x1) / 2 - 50, y - 90], [(x0 + x1) / 2, y - 130], [(x0 + x1) / 2 + 50, y - 90], [(x0 + x1) / 2 + 50, y]], 'object'));
  for (let i = 1; i < 4; i++) out.push(ln(x0 + 20, y - h + i * h / 4, x0 + 80 + (i % 2) * 40, y - h + i * h / 4, 'fine', GREY)); return out; }
function tent(x, y, s = 1) { const P = (a, b) => [x + a * s, y + b * s]; return [st([P(-200, 0), P(0, -230), P(200, 0)], 'contour'), st([P(0, -230), P(-40, 0)], 'detail'), st([P(0, -230), P(0, -280)], 'detail'), st([P(0, -280), P(50, -265), P(0, -252)], 'detail', RED), ln(x - 230 * s, y, x + 230 * s, y, 'object')]; }
function bed(x, y, s = 1) { const P = (a, b) => [x + a * s, y + b * s]; return [st([P(-280, -170), P(-280, 0)], 'contour'), st([P(300, -110), P(300, 0)], 'contour'), st([P(-280, -70), P(300, -70)], 'contour'), st([P(-280, -40), P(300, -40)], 'object')]; }
function cart(x, y, s = 1, o = {}) { const P = (a, b) => [x + a * s, y + b * s], out = [st([P(-180, -110), P(180, -110), P(160, -40), P(-160, -40), P(-180, -110)], 'contour'), circ(...P(-100, -30), 46 * s, 46 * s, 'object'), circ(...P(110, -30), 46 * s, 46 * s, 'object'), st([P(180, -80), P(400, -110)], 'object')]; if (o.knot) out.push(...knot(...P(330, -105), 0.8 * s)); if (o.blades) { out.push(st([P(-100, -30), P(-230, 0)], 'detail', RED)); out.push(st([P(110, -30), P(240, 0)], 'detail', RED)); } return out; }
function knot(x, y, s = 1) { const out = []; for (let i = 0; i < 5; i++) { const a = i * 1.3; out.push(st(arcP(x + Math.cos(a) * 22 * s, y + Math.sin(a) * 18 * s, 44 * s, 30 * s, a, a + 4.6), 'detail')); } return out; }
function sun(x, y, r = 60, c = INK) { const out = [circ(x, y, r, r, 'object', c)]; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; out.push(ln(x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * 1.3, x + Math.cos(a) * r * 1.65, y + Math.sin(a) * r * 1.65, 'detail', c)); } return out; }
function bird(x, y, s = 1, c = INK) { return [st([[x - 30 * s, y - 10 * s], [x - 12 * s, y - 16 * s], [x, y], [x + 14 * s, y - 18 * s], [x + 32 * s, y - 12 * s]], 'detail', c)]; }
function coins(x, y, n = 4, s = 1, c = INK) { const out = []; for (let i = 0; i < n; i++) out.push(st(arcP(x, y - i * 16 * s, 60 * s, 18 * s, 0, TAU + 0.2), 'detail', c)); return out; }
function domino(x, y, s = 1, label = '', o = {}) { const w = 70 * s, h = 150 * s, out = rect(x - w / 2, y - h, w, h, 'object', o.c || INK); out.push(ln(x - w * 0.35, y - h / 2, x + w * 0.35, y - h / 2, 'fine', o.c || INK)); out.push(circ(x, y - h * 0.75, 6 * s, 6 * s, 'fine', o.c || INK)); out.push(circ(x, y - h * 0.25, 6 * s, 6 * s, 'fine', o.c || INK)); if (label) out.push(...write(label, x, y + 18 * s, 20 * s, { align: 'c', c: GREY, max: 150 * s })); return out; }
function moon(x, y, r = 70, dark = 0) { const out = [circ(x, y, r, r, 'object')]; if (dark) { for (let i = -3; i <= 3; i++) { const yy = y + i * r * 0.26, hw = Math.sqrt(Math.max(0, r * r - (i * r * 0.26) ** 2)) * 0.9; out.push(ln(x - hw, yy, x + hw * (dark > 0.6 ? 1 : 0.2), yy, 'fine', RED)); } } return out; }
function palm(x, y, s = 1) { const P = (a, b) => [x + a * s, y + b * s]; const out = [st([P(0, 0), P(10, -120), P(-6, -240)], 'object')]; for (const [a, b] of [[-120, -200], [-90, -280], [60, -290], [120, -210], [10, -310]]) out.push(st(qd(P(-6, -240), P((a - 6) / 2, b - 40), P(a, b)), 'detail')); return out; }
function pyramid(x, y, s = 1) { return [st([[x - 200 * s, y], [x, y - 210 * s], [x + 200 * s, y]], 'contour'), st([[x, y - 210 * s], [x + 60 * s, y]], 'fine', GREY)]; }
function mule(x, y, s = 1, d = 1) { const P = (a, b) => [x + a * s * d, y + b * s]; return [st([P(-70, -80), P(60, -80), P(80, -120), P(110, -110), P(92, -76), P(60, -52), P(-70, -52), P(-70, -80)], 'object'), st([P(-50, -52), P(-50, 0)], 'object'), st([P(40, -52), P(40, 0)], 'object'), st([P(84, -120), P(80, -150)], 'detail'), st([P(-40, -80), P(-30, -118), P(30, -118), P(40, -80)], 'detail', GREY)]; }
function camel(x, y, s = 1, d = 1) { const P = (a, b) => [x + a * s * d, y + b * s]; return [st([P(-90, -90), P(-60, -150), P(-20, -100), P(20, -150), P(60, -95), P(100, -150), P(130, -150), P(120, -120), P(80, -80), P(-90, -70), P(-90, -90)], 'object'), st([P(-70, -72), P(-72, 0)], 'object'), st([P(50, -78), P(56, 0)], 'object')]; }
function arrowS(x0, y0, x1, y1, o = {}) { const out = [], c = o.c || INK, w = o.w || 'object'; const mid = o.bend ? [(x0 + x1) / 2 - (y1 - y0) * o.bend, (y0 + y1) / 2 + (x1 - x0) * o.bend] : null; const path = mid ? qd([x0, y0], mid, [x1, y1], 30) : [[x0, y0], [x1, y1]]; out.push(st(path, w, c));
  const [ax, ay] = path[path.length - 2], a = Math.atan2(y1 - ay, x1 - ax), hl = o.head || 30; out.push(st([[x1 - Math.cos(a - 0.5) * hl, y1 - Math.sin(a - 0.5) * hl], [x1, y1], [x1 - Math.cos(a + 0.5) * hl, y1 - Math.sin(a + 0.5) * hl]], w, c)); return out; }
function cross(x, y, r = 40, c = RED) { return [ln(x - r, y - r, x + r, y + r, 'object', c), ln(x + r, y - r, x - r, y + r, 'object', c)]; }
function underline(x0, x1, y, c = RED) { return [st([[x0, y], [x1, y + 4]], 'detail', c)]; }
function ringAround(x, y, rx, ry, c = RED) { return [st(arcP(x, y, rx, ry, -2.2, -2.2 + TAU * 1.07), 'detail', c)]; }
function box(x, y, w, h, c = INK, wd = 'detail') { return rect(x, y, w, h, wd, c); }
function speech(x, y, w, h, tx, cap = 36, o = {}) { const out = [st([[x, y], [x + w, y], [x + w, y + h], [x + w * 0.35, y + h], [x + w * 0.2 * (o.tail || 1) + (o.tail === -1 ? w * 0.6 : 0), y + h + 46], [x + w * 0.2, y + h], [x, y + h], [x, y]], 'detail')]; out.push(...write(tx, x + w / 2, y + h / 2 - cap / 2, cap, { align: 'c', max: w - 30, c: o.c })); return out; }
function knife(x, y, s = 1) { return [st([[x, y], [x + 90 * s, y - 20 * s], [x + 110 * s, y - 10 * s], [x, y]], 'object'), ln(x, y - 8 * s, x - 40 * s, y + 4 * s, 'contour')]; }
function columnsRow(x0, x1, y, h, n) { const out = []; for (let i = 0; i < n; i++) { const xx = lerp(x0, x1, n > 1 ? i / (n - 1) : 0.5); out.push(st([[xx, y], [xx, y - h]], 'object')); out.push(ln(xx - 22, y - h, xx + 22, y - h, 'detail')); } return out; }
function flames(x, y, s = 1, n = 3) { const out = []; for (let i = 0; i < n; i++) { const xx = x + (i - (n - 1) / 2) * 70 * s; out.push(st([[xx - 30 * s, y], [xx - 34 * s, y - 60 * s], [xx, y - 140 * s], [xx + 10 * s, y - 70 * s], [xx + 30 * s, y - 100 * s], [xx + 34 * s, y]], 'detail', RED)); } return out; }
function talent(x, y, s = 1, lbl) { const out = [st([[x - 60 * s, y], [x - 40 * s, y - 50 * s], [x + 40 * s, y - 50 * s], [x + 60 * s, y], [x - 60 * s, y]], 'object')]; if (lbl) out.push(...write(lbl, x, y - 40 * s, 22 * s, { align: 'c', c: GREY })); return out; }
// ---------- maps: MAPS[view] = {lon0, lat0, k, cs, strokes} (real coastlines, world-atlas land-50m, pre-projected) ----------
const proj = (v, lon, lat) => { const m = MAPS[v]; return [960 + (lon - m.lon0) * m.k * m.cs, 470 - (lat - m.lat0) * m.k]; };
const PL = { pella: [22.52, 40.76], aegae: [22.32, 40.48], athens: [23.73, 37.98], thebes: [23.32, 38.32], corinth: [22.93, 37.94], sparta: [22.43, 37.07], chaeronea: [22.84, 38.49], mieza: [22.1, 40.6], methone: [22.58, 40.46], troy: [26.24, 39.96], hellespont: [26.5, 40.25], granicus: [27.3, 40.25], sardis: [28.04, 38.49], gordium: [31.98, 39.65], issus: [36.2, 36.85], tyre: [35.2, 33.27], gaza: [34.45, 31.5], memphis: [31.25, 29.85], alexandria: [29.92, 31.2], siwa: [25.52, 29.2], gaugamela: [43.4, 36.5], babylon: [44.42, 32.54], susa: [48.25, 32.19], persepolis: [52.89, 29.93], ecbatana: [48.5, 34.8], maracanda: [66.97, 39.65], bactra: [66.9, 36.76], hydaspes: [73.4, 32.9], hyphasis: [75.1, 31.4], indusmouth: [68, 24.2], gedrosia: [62.5, 26.5], pura: [60.6, 27.2], opis: [44.5, 33.3], malli: [72, 30.6], epirus: [20.8, 39.6], egyptmid: [31, 27.5], damascus: [36.3, 33.5], ganges: [80, 27], thrace: [25.5, 41.8] };
const RIV = { euphrates: [[38.5, 39], [38.6, 37], [39.8, 36], [41, 34.4], [43.2, 33.2], [44.4, 32.5], [46, 31.5], [47.4, 30.8], [48.2, 30]], tigris: [[40.2, 38.3], [42.4, 37], [43.2, 36.2], [43.8, 34.6], [44.5, 33.3], [45.8, 32.4], [47.2, 31.2], [47.6, 30.6]], nile: [[32.6, 24], [32.9, 25.5], [31.4, 27.2], [30.8, 28.5], [31.25, 29.85], [31, 30.6], [30.4, 31.4]], indus: [[72.6, 34.9], [72.3, 33], [71.3, 31], [70.4, 28.8], [68.8, 26.6], [68, 24.2]], hydaspes: [[74, 34], [73.4, 32.9], [72.5, 31.8], [71.8, 31.2]], hyphasis: [[76.6, 32.3], [75.9, 31.8], [75.1, 31.4], [74.5, 31]], granicus: [[27.4, 39.9], [27.3, 40.25], [27.3, 40.4]] };
// Persian (Achaemenid) empire, rough hand outline
const PERSIA = [[26.2, 41.2], [30, 41.6], [36, 41.6], [41.5, 41.8], [47.5, 42.4], [53, 41.2], [58, 42.6], [64, 43], [69.5, 41.8], [71.5, 39.5], [72, 36.5], [74.5, 34], [73.8, 30.5], [71, 27.5], [68.5, 24.2], [62, 25.2], [57, 26.4], [53.5, 27.5], [50.5, 29.4], [48, 30], [44.5, 29.2], [39, 29.6], [35.5, 29.5], [34.3, 27.8], [33.8, 24.5], [31.6, 22.5], [29, 24.5], [26.5, 28.5], [25, 31.6], [29.9, 31.2], [32.3, 31.3], [34.2, 31.8], [35.6, 35.5], [36.1, 36.8], [33, 36.2], [29.5, 36.3], [27.3, 37.1], [26.4, 39.4], [26.2, 41.2]];
// mapStrokes(view, o): the coastline strokes (o.c colour, o.w width) ; mapPath(view, [[lon,lat]...]) -> pts ; mapRiver(view, key)
function coast(v, o = {}) { return MAPS[v].strokes.map((s) => ({ p: s, w: o.w || PW.scenery * 0.8, c: o.c || INK })); }
const mapPts = (v, pts) => pts.map(([lo, la]) => proj(v, lo, la));
const river = (v, k, c = BLUE) => st(mapPts(v, RIV[k]), 'detail', c, 0.6);
function empire(v, c = RED, dash = true) { const P = mapPts(v, PERSIA), out = []; if (!dash) return [st(P, 'detail', c, 0.6)]; let acc = [], L = 0, on = true; for (let i = 0; i < P.length - 1; i++) { const [a, b] = [P[i], P[i + 1]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(d / 14)); for (let s = 0; s < n; s++) { const p = [lerp(a[0], b[0], s / n), lerp(a[1], b[1], s / n)]; acc.push(p); L += d / n; if (L > (on ? 30 : 16)) { if (on && acc.length > 1) out.push({ p: acc, w: PW.detail, c }); acc = [p]; L = 0; on = !on; } } } if (on && acc.length > 1) out.push({ p: acc, w: PW.detail, c }); return out; }
function dot(v, key, label, o = {}) { const [x, y] = proj(v, ...PL[key]), out = [circ(x, y, o.r || 11, o.r || 11, 'detail', o.c || RED)]; if (label) { const cap = o.cap || 34, side = o.side || 'r'; const tx = side === 'r' ? x + 24 : side === 'l' ? x - 24 : x, ty = side === 'u' ? y - 26 - cap : side === 'd' ? y + 22 : y - cap / 2; out.push(...write(label, tx, ty, cap, { align: side === 'l' ? 'r' : (side === 'u' || side === 'd') ? 'c' : 'l', c: o.lc || INK })); } return out; }
function route(v, keys, o = {}) { const P = keys.map((k) => Array.isArray(k) ? proj(v, ...k) : proj(v, ...PL[k])); const out = []; for (let i = 0; i < P.length - 1; i++) { const last = i === P.length - 2; const [a, b] = [P[i], P[i + 1]]; if (last && o.head !== false) out.push(...arrowS(a[0], a[1], b[0], b[1], { c: o.c || RED, w: 'detail', bend: o.bend || 0.12, head: 26 })); else out.push(st(qd(a, [(a[0] + b[0]) / 2 - (b[1] - a[1]) * (o.bend || 0.12), (a[1] + b[1]) / 2 + (b[0] - a[0]) * (o.bend || 0.12)], b, 24), 'detail', o.c || RED)); } return out; }
// ---------- pages, ONE pen ----------
const PAGES = [], FX = [], CHAP = []; let PH = [];
function setPH(ph) { PH = ph; }
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, '');
function at(prefix, word, n = 0) { const qs = PH.filter((p) => p.text.startsWith(prefix)); if (!qs.length) throw new Error('no line: ' + prefix); if (!word) return qs[0].s; for (const q of qs) { let k = 0; for (const [w, t] of q.words) if (w === word && k++ === n) return t; } throw new Error('no word ' + word + ' in ' + prefix); }
const lineEnd = (prefix) => { const q = PH.find((p) => p.text.startsWith(prefix)); if (!q) throw new Error('no line: ' + prefix); return q.e; };
// page(when, build(P), o): when = line prefix | [prefix, word, n] | seconds. o: keep (retain previous page ink), quiet, fit (default true: stretch/compress pen speed to fill the page)
function page(when, build, o = {}) { const a = typeof when === 'number' ? when : Array.isArray(when) ? at(...when) : at(when); PAGES.push({ a: Math.max(0, a - 0.08), build, o, id: o.id || (typeof when === 'number' ? 't' + when : Array.isArray(when) ? when[0].slice(0, 14) + '/' + when[1] : when.slice(0, 18)) }); }
const fx = (name, time, o) => FX.push([name, time, o || {}]);
function pathLen(p) { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; }
function bounds(strokes) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const s of strokes) for (const [x, y] of s.p) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } return [x0, y0, x1 - x0, y1 - y0]; }
// builder: P.add(strokes, time, {speed}) queues strokes; P.drag(handle, time, {dx, dy, rot, pivot, dur}); P.t(...) = at(); P.s / P.e page start / end
function buildPage(pg, prev) { const Q = [], G = []; const P = { s: pg.a, e: pg.b, t: at, end: lineEnd, fx: (n, t, o) => FX.push([n, t, o || {}]) };
  P.add = (strokes, time = pg.a, o = {}) => { const gid = G.length; const g = { gid, strokes: strokes.filter((k) => k.p && k.p.length > 1), want: Math.max(pg.a, time), speed: o.speed || 1, drags: [], pre: o.pre }; G.push(g); return g; };
  P.drag = (g, time, o = {}) => { g.drags.push({ want: time, dx: o.dx || 0, dy: o.dy || 0, rot: o.rot || 0, pivot: o.pivot, dur: o.dur || 1.0 }); };
  pg.build(P);
  // schedule with ONE pen; factor f scales every stroke's duration so the drawing fills the page
  const avail = pg.b - pg.a, sched = (f) => { let pen = pg.a; const ev = []; const items = []; for (const g of G) { items.push({ kind: 'g', g, want: g.want }); for (const d of g.drags) items.push({ kind: 'd', g, d, want: d.want }); } items.sort((x, y) => x.want - y.want || (x.kind === 'g' ? -1 : 1));
    for (const it of items) { if (it.kind === 'g') { const g = it.g; if (g.pre) { g.strokes.forEach((k) => { k.t0 = -9; k.t1 = -8.9; }); continue; } let t = Math.max(pen, it.want); for (const k of g.strokes) { const L = pathLen(k.p), base = k.txt ? 0.035 + L / 900 : 0.07 + L / 1500; const d = clamp(base * f / g.speed, 0.025, 4); k.t0 = t; k.t1 = t + d; t = k.t1 + (k.txt ? 0.01 : (0.03 + hsh(L, 2) * 0.04) * Math.min(1, f * 1.6)); } pen = t; }
      else { const d = it.d, t = Math.max(pen, it.want); d.t0 = t; d.t1 = t + 0.45 + d.dur + 0.4; pen = d.t1 + 0.05; } }
    return pen; };
  let f = 1, end = sched(f); const limit = pg.b - 0.35, work = (end - pg.a);
  if (pg.o.fit !== false && G.length) { for (let it = 0; it < 6; it++) { end = sched(f); const over = end - limit; if (Math.abs(over) < 0.12) break; const span = end - pg.a; if (span <= 0) break; let nf = f * (limit - pg.a) / span; nf = clamp(nf, pg.o.minF || 0.15, Math.min(1.3, pg.o.maxSlow || 1.3)); if (Math.abs(nf - f) < 0.01) break; f = nf; } end = sched(f); }
  // fill pen idle time: when the pen would wait for the next spoken cue, the group before it is drawn more slowly (up to 3x) so the hand keeps moving
  { const ev = []; for (const g of G) { for (const d of g.drags) if (d.t0 !== undefined) ev.push({ a: d.t0, b: d.t1, drag: 1 }); if (g.pre || !g.strokes.length) continue; ev.push({ a: g.strokes[0].t0, b: g.strokes[g.strokes.length - 1].t1, g }); }
    ev.sort((x, y) => x.a - y.a);
    for (let i = 0; i < ev.length; i++) { const e = ev[i]; if (e.drag) continue; let nxt = pg.b - 0.3; for (const o of ev) if (o !== e && o.a > e.a + 1e-6 && o.a < nxt) nxt = o.a; for (const o of ev) if (o.drag && o.a <= e.b + 1e-6 && o.b > e.a) nxt = -1; const idle = nxt - e.b; if (idle < 0.2) continue; const span = e.b - e.a; if (span <= 0) continue; const nb = Math.min(nxt - 0.1, e.a + span * 3); const k = (nb - e.a) / span; for (const st of e.g.strokes) { st.t0 = e.a + (st.t0 - e.a) * k; st.t1 = e.a + (st.t1 - e.a) * k; } e.b = nb; } }
  pg.f = f; pg.overrun = end - pg.b; pg.groups = G; pg.strokes = [];
  if (prev && pg.o.keep) { for (const g of prev.groups) { const off = groupXform(g, 1e9); for (const k of g.strokes) pg.strokes.push({ ...k, p: off(k.p), t0: -9, t1: -8.9, kept: 1 }); } }
  for (const g of G) for (const k of g.strokes) { k.g = g; pg.strokes.push(k); } }
function groupXform(g, t) { let dx = 0, dy = 0, r = 0, piv = null; for (const d of g.drags) { const u = d.t0 === undefined ? 0 : eio(clamp((t - d.t0 - 0.45) / d.dur)); dx += d.dx * u; dy += d.dy * u; r += d.rot * u; if (d.rot) piv = d.pivot; } if (!dx && !dy && !r) return (p) => p; const c = Math.cos(r), s = Math.sin(r); return (p) => p.map(([x, y]) => { if (r && piv) { const X = x - piv[0], Y = y - piv[1]; x = piv[0] + X * c - Y * s; y = piv[1] + X * s + Y * c; } return [x + dx, y + dy]; }); }
function drawStroke(ctx, k, t, xf) { if (t <= k.t0) return null; let p = xf ? xf(k.p) : k.p; if (t < k.t1) { const L = k.L || (k.L = pathLen(k.p)); let rem = L * (t - k.t0) / (k.t1 - k.t0), i = 1, q = [p[0]]; for (; i < p.length; i++) { const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (rem <= d) { const u = d ? rem / d : 0; q.push([lerp(p[i - 1][0], p[i][0], u), lerp(p[i - 1][1], p[i][1], u)]); break; } rem -= d; q.push(p[i]); } p = q; }
  ctx.strokeStyle = k.c; ctx.lineWidth = k.w * INKW; ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) ctx.lineTo(p[i][0], p[i][1]); if (p.length === 1) ctx.lineTo(p[0][0] + 0.1, p[0][1]); ctx.stroke(); return t < k.t1 ? p[p.length - 1] : null; }
function drawHandles(ctx, [x, y, w, h]) { ctx.save(); ctx.globalAlpha = 0.9; ctx.strokeStyle = HINK; ctx.lineWidth = 3; ctx.setLineDash([]); ctx.strokeRect(x, y, w, h); ctx.fillStyle = 'rgba(74,134,232,0.06)'; ctx.fillRect(x, y, w, h); const hs = 8; for (const hx of [x, x + w / 2, x + w]) for (const hy of [y, y + h / 2, y + h]) { if (hx === x + w / 2 && hy === y + h / 2) continue; ctx.fillStyle = '#fff'; ctx.fillRect(hx - hs, hy - hs, hs * 2, hs * 2); ctx.strokeRect(hx - hs, hy - hs, hs * 2, hs * 2); } ctx.restore(); }
function drawCursor(ctx, cx, cy, mode) { const sh = mode === 'rot' ? [[-22, 0], [-10, -10], [-10, -3], [10, -3], [10, -10], [22, 0], [10, 10], [10, 3], [-10, 3], [-10, 10]] : [[0, 0], [0, 40], [13, 31], [21, 48], [29, 44], [22, 27], [36, 27]]; ctx.save(); ctx.translate(cx, cy); ctx.beginPath(); sh.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.lineJoin = 'round'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.stroke(); ctx.fillStyle = mode === 'rot' ? INK : '#fff'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.stroke(); ctx.restore(); }
// captions: static grey handwritten single line (B9), phrase text converted for the eye (spelled numbers -> digits)
const NUMW = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
function numFix(s) { const tok = s.split(/(\s+)/); const out = []; let i = 0; const isN = (w) => w !== undefined && (NUMW[w.toLowerCase().replace(/[^a-z]/g, '')] !== undefined || /^(hundred|thousand)[,.]?$/i.test(w.replace(/[^a-z,.]/gi, '')));
  while (i < tok.length) { const w = tok[i]; if (!isN(w) || /\s/.test(w)) { out.push(w); i++; continue; } const run = []; let j = i, tail = '', lastJ = i; while (j < tok.length) { const x = tok[j]; if (/^\s+$/.test(x)) { j++; continue; } const clean = x.toLowerCase().replace(/[^a-z]/g, ''); if (NUMW[clean] !== undefined || clean === 'hundred' || clean === 'thousand' || (clean === 'and' && run.length && isN(tok[j + 2]))) { run.push(clean); tail = x.replace(/^[a-z]+/i, ''); j++; lastJ = j; if (/[^a-z]$/i.test(x)) break; } else break; } j = lastJ; if (run.length && run[run.length - 1] === 'and') { run.pop(); }
    const nums = run.filter((r) => r !== 'and'); let val; const hasBig = nums.some((r) => r === 'hundred' || r === 'thousand');
    if (hasBig) { let tot = 0, cur = 0; for (const r of nums) { if (r === 'hundred') cur = (cur || 1) * 100; else if (r === 'thousand') { tot += (cur || 1) * 1000; cur = 0; } else cur += NUMW[r]; } val = tot + cur; }
    else if (nums.length >= 2 && NUMW[nums[0]] < 10 && NUMW[nums[1]] >= 10) { val = NUMW[nums[0]] * 100 + nums.slice(1).reduce((a, r) => a + NUMW[r], 0); }
    else if (nums.length >= 2 && NUMW[nums[0]] >= 10 && NUMW[nums[1]] >= 10 && NUMW[nums[0]] < 100) { val = NUMW[nums[0]] * 100 + nums.slice(1).reduce((a, r) => a + NUMW[r], 0); }
    else val = nums.reduce((a, r) => a + NUMW[r], 0);
    if (nums.length === 1 && val < 10) { out.push(w); i++; continue; }
    const lead = /^[A-Z]/.test(w) ? '' : ''; out.push(lead + (hasBig && val >= 1000 ? val.toLocaleString('en-US') : String(val)) + tail.replace(/[a-z]/gi, '')); i = j; }
  return out.join('').replace(/\ba (\d)/g, '$1').replace(/\b50 to 100,000/g, '50,000 to 100,000').replace(/\bB C\b/g, 'BC').replace(/\bA D\b/g, 'AD'); }
const CAPFIX = [[/Oh pie dee on/g, 'O paidion'], [/Oh pie dee oss/g, 'O pai Dios'], [/Ghee yan Barray/g, 'Guillain-Barré'], [/ox head/g, 'ox-head']];
function capText(s) { let x = numFix(s); for (const [a, b] of CAPFIX) x = x.replace(a, b); return x.replace(/é/g, 'e'); }
let CAPS = null; const CAPY = 1000, CAPH = 34;
function buildCaps() { CAPS = []; for (const q of PH) { const txt = capText(q.text); const words = txt.split(' '); if (textW(txt, CAPH) <= 1720) { CAPS.push({ s: q.s, e: q.e, txt }); continue; } // split by meaning near the middle, timed by the spoken words
    let best = 1, bs = 1e9; for (let i = 1; i < words.length; i++) { const a = words.slice(0, i).join(' '), sc = Math.abs(textW(a, CAPH) - textW(txt, CAPH) / 2) - (/[,.:?!]$/.test(words[i - 1]) ? 260 : 0); if (sc < bs) { bs = sc; best = i; } }
    const raw = q.words, ti = Math.min(raw.length - 1, Math.round(best * raw.length / words.length)); const tm = raw[ti] ? raw[ti][1] - 0.05 : (q.s + q.e) / 2; CAPS.push({ s: q.s, e: tm, txt: words.slice(0, best).join(' ') }); CAPS.push({ s: tm, e: q.e, txt: words.slice(best).join(' ') }); } }
const capCache = new Map();
function capImage(txt) { if (capCache.has(txt)) return capCache.get(txt); const c = document.createElement('canvas'); c.width = VW; c.height = 70; const x = c.getContext('2d'); x.lineCap = 'round'; x.lineJoin = 'round'; const S = write(txt, VW / 2, 12, CAPH, { align: 'c', c: CAPG, w: 2.5, max: 1760 }); x.strokeStyle = CAPG; x.lineWidth = 2.5; for (const k of S) { x.beginPath(); k.p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); } capCache.set(txt, c); if (capCache.size > 60) capCache.delete(capCache.keys().next().value); return c; }
function drawCaption(ctx, t, pg) { if (pg.o.nocap) return; if (!CAPS) buildCaps(); const c = CAPS.find((k) => t >= k.s - 0.05 && t < k.e + 0.25 && !(k.e + 0.25 > pg.b && t >= pg.b - 0.02 && k.e < pg.b)); if (!c) return; if (c.s < pg.a - 0.1 && c.e + 0.25 > pg.a && t >= pg.a && c.e < pg.a + 0.15) return; ctx.drawImage(capImage(c.txt), 0, CAPY - 12); }
// chapter card: the pen writes "Chapter N", the title and the years on a blank board
function chapterCard(no, title, years) { CHAP.push({ no, title, years }); page(0, (P) => { const ls = title.split('|'); ls.forEach((l, i) => P.add(write(l, 960, 400 + i * 120, 96, { align: 'c', max: 1600, w: 6 }), 0, { speed: 2.2 })); P.add(write('Chapter ' + no, 960, 300, 46, { align: 'c', c: RED }), 0.4, { speed: 2 }); P.add(underline(560, 1360, 400 + ls.length * 120 + 10, RED), 0.5); if (years) P.add(write(years, 960, 430 + ls.length * 120 + 30, 44, { align: 'c', c: GREY }), 0.6); }, { nocap: true, minF: 0.06, id: 'card' + no }); }
// dominoes strip helper: dominoRow(x0, y, s, n, fallenUpTo, labels) -> strokes of standing dominoes and fallen (rotated) ones
const DOMS = ['THE HORSE', 'THE KNIFE', 'ISSUS', 'SON OF ZEUS', 'GAUGAMELA', 'THE RIVER', 'NO HEIR'];
function dominoRow(x0, y, s, fallen, o = {}) { const out = []; for (let i = 0; i < 7; i++) { const x = x0 + i * 230 * s; if (i < fallen) out.push(...rot(domino(x, y, s, '', { c: GREY }), x + 35 * s, y, 1.25)); else if (!(o.skip && o.skip.includes(i))) out.push(...domino(x, y, s, '')); out.push(...write(DOMS[i], x + 10 * s, y + 22 * s, 20 * s, { align: 'c', c: i < fallen ? GREY : INK, max: 210 * s })); } return out; }
// ---------- export: dispatcher, sound and checks ----------
function kitExport(o = {}) { PAGES.sort((x, y) => x.a - y.a); const uniq = []; for (const p of PAGES) { if (uniq.length && Math.abs(uniq[uniq.length - 1].a - p.a) < 0.05) uniq[uniq.length - 1] = p; else uniq.push(p); } PAGES.length = 0; uniq.forEach((p) => PAGES.push(p));
  PAGES.forEach((p, i) => { p.b = i < PAGES.length - 1 ? PAGES[i + 1].a : DURATION; p.i = i; });
  PAGES.forEach((p, i) => { SEED = 1000 + i * 97; buildPage(p, i ? PAGES[i - 1] : null); });
  function explainer(ctx, W, H_, t) { ctx.save(); ctx.scale(W / VW, H_ / VH); NOW = t; ctx.fillStyle = BG; ctx.fillRect(0, 0, VW, VH); let i = 0; while (i < PAGES.length - 1 && PAGES[i + 1].a <= t) i++; const pg = PAGES[i]; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // slow camera: a gentle push in/out per page plus a slow drift (keeps the board alive; captions stay outside it)
    ctx.save(); { const u = clamp((t - pg.a) / Math.max(0.5, pg.b - pg.a)), k = 1.018 + 0.045 * (i % 2 ? u : 1 - u), dx = 20 * Math.sin(t * 1.1 + 1) + 12 * Math.sin(t * 1.7), dy = 10 * Math.cos(t * 0.8) + 7 * Math.sin(t * 1.45 + 2); ctx.translate(960 + dx, 480 + dy); ctx.scale(k, k); ctx.translate(-960, -480); }
    const xfs = new Map(); let tip = null; for (const k of pg.strokes) { if (k.kept) { drawStroke(ctx, k, t); continue; } let xf = xfs.get(k.g); if (xf === undefined) { xf = k.g.drags.length ? groupXform(k.g, t) : null; xfs.set(k.g, xf); } const tp = drawStroke(ctx, k, t, xf); if (tp) tip = tp; }
    // editor drag UI (pen paused during it)
    for (const g of pg.groups) for (const d of g.drags) { if (d.t0 === undefined || t < d.t0 || t > d.t1) continue; const b0 = bounds(g.strokes.map((k) => ({ p: groupXform(g, d.t0 - 0.001)(k.p) }))); const xf = groupXform(g, t), bb = bounds(g.strokes.map((k) => ({ p: xf(k.p) }))), pad = 18, box = [bb[0] - pad, bb[1] - pad, bb[2] + pad * 2, bb[3] + pad * 2]; const lt = t - d.t0; const grab = d.rot ? [b0[0] + b0[2] + pad, b0[1] - pad] : [b0[0] + b0[2] * 0.55, b0[1] + b0[3] * 0.4];
      const cur = xf([grab])[0]; let cx, cy; if (lt < 0.45) { const u = eio(lt / 0.45); cx = lerp(cur[0] + 220, cur[0], u); cy = lerp(cur[1] + 160, cur[1], u); } else { cx = cur[0]; cy = cur[1]; }
      if (lt > 0.3 && lt < d.t1 - d.t0 - 0.15) drawHandles(ctx, d.rot ? [b0[0] - pad, b0[1] - pad, b0[2] + pad * 2, b0[3] + pad * 2] : box); drawCursor(ctx, cx, cy, d.rot ? 'arrow' : 'arrow'); }
    if (tip && !pg.o.notip) { ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(tip[0], tip[1], 3.2, 0, TAU); ctx.fill(); }
    drawCaption(ctx, t, pg); ctx.restore(); ctx.restore(); }
  function scoreSound(k) { for (const [n, time, oo] of FX) if (time > -0.5 && time < DURATION - 0.05) k.play(n, Math.max(0.03, time), oo); for (const p of PAGES) { for (const g of p.groups) for (const d of g.drags) { k.play('click', d.t0 + 0.42, { gain: 0.32 }); k.play('click', d.t1 - 0.36, { gain: 0.26 }); } } }
  window.BEATS = PAGES.map((p) => ({ id: p.id, s: +p.a.toFixed(2), e: +p.b.toFixed(2) })); window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.CHAPTERS = CHAP;
  window.PENLEDGER = () => { const out = []; PAGES.forEach((p) => { for (const k of p.strokes) if (!k.kept && k.t0 > -1) out.push({ scene: p.i, id: 's' + p.i + '_' + out.length, gid: 'g' + (k.g ? k.g.gid : 0), start: +k.t0.toFixed(4), end: +k.t1.toFixed(4) }); for (const g of p.groups) for (const d of g.drags) out.push({ scene: p.i, id: 'drag' + p.i + '_' + g.gid, gid: 'drag', start: +d.t0.toFixed(4), end: +d.t1.toFixed(4), drag: 1 }); }); return out; };
  window.PAGESTAT = () => PAGES.map((p) => ({ id: p.id, a: +p.a.toFixed(2), b: +p.b.toFixed(2), f: +p.f.toFixed(2), over: +p.overrun.toFixed(2), n: p.strokes.length, drags: p.groups.reduce((a, g) => a + g.drags.length, 0) }));
  if (o.thumbnail) window.thumbnail = (ctx, W, H_) => { ctx.save(); ctx.scale(W / VW, H_ / VH); ctx.fillStyle = BG; ctx.fillRect(0, 0, VW, VH); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; for (const k of o.thumbnail()) { k.t0 = -2; k.t1 = -1; drawStroke(ctx, k, 0); } ctx.restore(); }; }
// deathbed(x, yFloor, s): bed with the king lying on it (head on the left), sized as one subject
function deathbed(x, y, s = 1, o = {}) { return [...bed(x, y, s), ...stick(x - 210 * s, y - 70 * s, s * 0.95, { legs: 'lie', hat: o.hat === undefined ? 'diadem' : o.hat, face: o.face || 'sleep' })]; }
