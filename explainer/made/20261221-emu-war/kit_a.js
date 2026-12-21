// ===== Zorbly Emu War kit A: utilities (from our own flat-vector kit), restyled for Stickman B10 Slice of Life. 1920x1080.
const VW = 1920, VH = 1080, TAU = Math.PI * 2;
let PH = [], DURATION = 0, NOW = 0;
const C = { paper: '#F4EBD6', paperD: '#DCCBA6', ink: '#2B2A33', soft: '#6B665F', white: '#FFFFFF', body: '#F8F7F1', bodyD: '#D5D3C8',
  amber: '#F6B73C', amberD: '#C98A1E', red: '#C6543B', redD: '#8E3527', green: '#7E9A66', greenD: '#4E6B4C', greenL: '#B4C191', teal: '#4F8584', tealD: '#2E5757',
  wheat: '#E2B558', wheatD: '#B98636', wheatL: '#F3D792', earth: '#B9683F', earthD: '#8A4A30', earthL: '#D99A68', sand: '#DDB582', wood: '#8A5E3E', woodD: '#5C3F2D', woodL: '#B98B5F',
  khaki: '#9A8B5C', khakiD: '#6E6340', steel: '#5E666E', steelD: '#3B4249', steelL: '#9AA3A8', navy: '#2C3D57', navyD: '#1B283B', sky: '#A9CFD6', night: '#22314A',
  emu: '#6A4E3B', emuD: '#46332A', emuL: '#8F6F54', emuN: '#7E8C97', emuK: '#2C2A2E', beak: '#4A4644', eye: '#E8842A', gold: '#F6B73C', goldD: '#C98A1E', goldL: '#FBE0A0', grey: '#A8A49B', greyD: '#6C6962', greyL: '#D8D3C6' };
Object.assign(C, { sov: C.red, sovD: C.redD, must: C.amber, mustD: C.amberD, oliveD: C.greenD, olive: C.green, nightD: '#152034' });
const F = { slab: '"Poppins"', sans: '"Poppins"', script: '"Caveat"', mono: '"DM Mono"' };
try { for (const f of ['800 40px "Poppins"', '600 40px "Poppins"', '700 40px "Caveat"', '500 40px "DM Mono"', '700 40px "Newsreader"', '400 40px "Alfa Slab One"']) document.fonts.load(f, 'AaZz09!?%'); } catch (e) { }

// ---------- time + easing ----------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const win = (t, a, b) => clamp((t - a) / (b - a));
const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2), eout = (x) => 1 - Math.pow(1 - x, 3), ein = (x) => x * x * x;
const eback = (x) => { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const pop = (t, a, d = 0.28) => { const x = win(t, a, a + d); return x <= 0 ? 0 : eback(x); };
const ghost = (t, a, g = 0.62) => Math.max(g, pop(t, a)); // an element visible (small) from the cut that pops to full size on its word
const twos = (t) => Math.floor(t * 12 + 1e-6) / 12;
const LN = (text) => { const i = PH.findIndex((p) => p.text.indexOf(text) === 0); if (i < 0) throw new Error('no line: ' + text); return i; };
const wordT = (i, w, n = 0) => { const f = PH[i].words.filter((x) => x[0] === w.toLowerCase().replace(/['’.,?!-]/g, ''))[n]; if (f) return f[1]; throw new Error('no word "' + w + '" in: ' + PH[i].text + ' -> ' + PH[i].words.map((x) => x[0]).join(' ')); };
const at = (line, word, n) => (word ? wordT(LN(line), word, n || 0) : PH[LN(line)].s);
const hsh = (x, y = 0, z = 0) => { const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return n - Math.floor(n); };
const cache = {};
const cached = (key, w, h, fn) => { if (!cache[key]) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); cache[key] = c; } return cache[key]; };
// ---------- the style: CUT PAPER. every shape is a piece of coloured construction paper: soft drop shadow, lit top-left cut edge, darker lower-right edge. No ink outlines.
const PATS = {};
// construction paper: the colour with fine fibres
// FLAT VECTOR: plain colour fills, no texture
const tex = (ctx, col) => col;
const hatch = () => 'rgba(45,26,16,0.10)';
const hat = (ctx, d, kind = 'a', a = 1) => { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(45,26,16,0.16)'; ctx.fill(P(d)); ctx.restore(); };
const reg = (seed = 0, k = 1) => { const f = Math.floor(NOW * 5); return [(hsh(f, seed, 1) - 0.5) * 1.2 * k, (hsh(f, seed, 2) - 0.5) * 1.2 * k]; };
const LW = 5;
// the lamp above the paper stage sways a little, so every shadow breathes (device px at 1920 wide)
const lamp = () => [6.5 + 2.6 * Math.sin(NOW * 0.9), 9 + 1.6 * Math.sin(NOW * 0.63 + 1)];
const P = (d) => { if (d instanceof Path2D) return d; if (typeof d === 'string') return new Path2D(d); const p = new Path2D(); if (typeof d === 'function') d(p); else { d.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); p.closePath(); } return p; };
// offset the next drawing by device px whatever the current rotation / scale / flip
const dev = (ctx, dx, dy) => { const m = ctx.getTransform(); ctx.setTransform(m.a, m.b, m.c, m.d, m.e + dx, m.f + dy); };
// S = the core call: one piece of paper. o: lw (its "thickness": shadow depth; 0 = flat, no shadow), dp (shadow depth multiplier), line (only then: a coloured rim), shade: a Path darkened inside, seed
// S = the core call: one flat-vector shape. o: lw (shade depth; 0 = plain flat), dp (shade multiplier), line (a coloured rim), shade: a Path darkened inside
// flat vector: solid fill + one hard-edged shade crescent on the lower right (the shape minus itself shifted up-left). No textures, no outlines, no blur.
const BIGR = new Path2D(); BIGR.rect(-1e5, -1e5, 2e5, 2e5);
const shadeHex = (hex, k) => { const [r, g2_, b] = H.hex(hex), f = (v) => Math.round(clamp(k > 0 ? v + (255 - v) * k : v * (1 + k), 0, 255)).toString(16).padStart(2, '0'); return '#' + f(r) + f(g2_) + f(b); };
const lineCol = {}; const outl = (f) => (typeof f === 'string' && f[0] === '#' ? (lineCol[f] || (lineCol[f] = shadeHex(f, -0.42))) : 'rgba(30,26,32,0.55)');
// S = the core call: flat fill + one soft shade crescent (lower right) + a thin darker same-hue line, as in the B10 look. o: lw 0 = no shade/line, line colour, nol = no line
function S(ctx, d, fill, o = {}) { const p = P(d), lw = o.lw == null ? LW : o.lw; const m = ctx.getTransform(), k = Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) || 1;
  if (fill) { ctx.fillStyle = fill; ctx.fill(p); if (lw > 0) { ctx.save(); ctx.clip(p); const e = clamp((o.dp || 1) * lw / 5, 0.4, 1.8) * 8 * clamp(Math.sqrt(k), 0.45, 1.5); dev(ctx, -e, -e); const q = new Path2D(BIGR); q.addPath(p); ctx.fillStyle = 'rgba(40,24,38,0.13)'; ctx.fill(q, 'evenodd'); ctx.restore(); if (!o.nol) { ctx.save(); ctx.strokeStyle = o.line || outl(fill); ctx.lineWidth = clamp(lw * 0.55, 1.4, 4); ctx.lineJoin = 'round'; ctx.stroke(p); ctx.restore(); } } }
  else if (lw > 0) { ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.lineWidth = lw * 0.85; ctx.strokeStyle = o.line || C.ink; ctx.stroke(p); ctx.restore(); } }
const L = (ctx, pts, lw = LW, col = C.ink, o = {}) => S(ctx, (p) => pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))), null, { lw, line: col, solid: o.solid, seed: o.seed });
const curve = (ctx, d, lw = LW, col = C.ink, o = {}) => S(ctx, d, null, { lw, line: col, ...o });
const box = (x, y, w, h, r = 0) => (p) => p.roundRect(x, y, w, h, r);
const ell = (x, y, rx, ry = rx, rot = 0) => (p) => p.ellipse(x, y, rx, ry, rot, 0, TAU);
const flat = (ctx, d, col, a = 1) => { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = tex(ctx, col); ctx.fill(P(d)); ctx.restore(); };
const g = (ctx, x, y, s, fn, rot = 0, sy) => { ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.scale(s, sy == null ? s : sy); fn(ctx); ctx.restore(); }; // local group
const shadow = (ctx, x, y, rx, ry = rx * 0.13) => { ctx.save(); ctx.fillStyle = 'rgba(38,22,14,0.20)'; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill(); ctx.restore(); };
// ---------- ornaments ----------
const starPath = (cx, cy, r, n = 8, inner = 0.42, rot = 0) => (p) => { for (let i = 0; i < n * 2; i++) { const a = rot + i * Math.PI / n - Math.PI / 2, rr = i % 2 ? r * inner : r; i ? p.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : p.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } p.closePath(); };
const star = (ctx, x, y, r, col = C.must, o = {}) => S(ctx, starPath(x, y, r, o.n || 5, o.inner || 0.42, o.rot || 0), col, { lw: o.lw == null ? 4 : o.lw, seed: 5 });
function sparkle(ctx, x, y, r, col = C.white, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4 - Math.PI / 2, rr = i % 2 ? r * 0.15 : r; ctx.lineTo(x + Math.cos(q) * rr, y + Math.sin(q) * rr); } ctx.fill(); ctx.restore(); }
function rays(ctx, cx, cy, col, n = 18, rot = 0, r = 1700, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < n; i++) { const a0 = rot + i * TAU / n, a1 = a0 + TAU / n / 2; ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a0) * r, cy + Math.sin(a0) * r); ctx.lineTo(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r); ctx.closePath(); } ctx.fill(); ctx.restore(); }
const atom_ = (ctx, x, y, r, t, col = C.ink) => { for (let i = 0; i < 3; i++) { curve(ctx, (p) => p.ellipse(x, y, r, r * 0.34, i * Math.PI / 3, 0, TAU), 4, col, { solid: true }); const q = t * 2.4 + i * 2, a = i * Math.PI / 3, ex = Math.cos(q) * r, ey = Math.sin(q) * r * 0.34; S(ctx, ell(x + ex * Math.cos(a) - ey * Math.sin(a), y + ex * Math.sin(a) + ey * Math.cos(a), r * 0.07), C.must, { lw: 3, k: 0.4 }); } S(ctx, ell(x, y, r * 0.16), C.sov, { lw: 3, k: 0.5 }); };
const burst = (ctx, x, y, r, p = 1, col = C.must, o = {}) => { if (p <= 0) return; g(ctx, x, y, p, (c) => S(c, starPath(0, 0, r, o.n || 14, o.inner || 0.78, o.rot || 0), col, { lw: 5, seed: 9 })); };
// ---------- lettering ----------
const font = (c, fam, px, wt = 800) => { c.font = `${wt} ${px}px ${fam}`; };
const tw = (c, s, px, fam = F.slab, wt = 800) => { c.save(); font(c, fam, px, wt); const w = c.measureText(s).width; c.restore(); return w; };
// plain text. o: f font, wt, c colour, al align, a alpha, rot, ls letter-spacing, max (shrink to width)
function txt(ctx, s, x, y, px, o = {}) { if (o.a === 0) return; ctx.save(); const fam = o.f || F.sans, wt = o.wt || (fam === F.sans ? 800 : fam === F.script ? 700 : fam === F.mono ? 500 : 800); if (o.ls) ctx.letterSpacing = o.ls + 'px'; font(ctx, fam, px, wt); if (o.max) { const w = ctx.measureText(s).width; if (w > o.max) { px *= o.max / w; font(ctx, fam, px, wt); } } ctx.globalAlpha *= o.a == null ? 1 : o.a; ctx.textAlign = o.al || 'center'; ctx.textBaseline = 'middle'; ctx.translate(x, y); { const m = ctx.getTransform(); if (m.a * m.d - m.b * m.c < 0) { ctx.scale(-1, 1); if (ctx.textAlign === 'left') ctx.textAlign = 'right'; else if (ctx.textAlign === 'right') ctx.textAlign = 'left'; } } if (o.rot) ctx.rotate(o.rot);
  if (o.plate) { ctx.strokeStyle = o.plate; ctx.lineJoin = 'round'; ctx.lineWidth = px * 0.16; ctx.strokeText(s, 0, 0); } ctx.fillStyle = o.c || C.ink; ctx.fillText(s, 0, 0); ctx.restore(); }
// headline: slab type with an off-register colour plate; auto-fits to 1780 px; p = pop 0..1
// letters cut out of paper: coloured letter on a wider backing card (o.plate, default white), with a shadow
// engraved ribbon label
// date/place chip, top left
function stamp(ctx, s, x, y, p = 1, o = {}) { if (p <= 0) return; const px = o.px || 90, col = o.col || C.sovD, w = tw(ctx, s, px) + px * 0.8, k = p < 1 ? 1 + (1 - clamp(p)) * 0.9 : 1; ctx.save(); ctx.globalAlpha *= clamp(p * 2); ctx.translate(x, y); ctx.rotate(o.rot == null ? -0.09 : o.rot); ctx.scale(k, k); if (o.fill !== null) { ctx.fillStyle = o.fill || 'rgba(251,246,234,0.88)'; ctx.fill(P(box(-w / 2, -px * 0.75, w, px * 1.5, 14))); } ctx.strokeStyle = col; ctx.lineWidth = px * 0.09; ctx.stroke(P(box(-w / 2, -px * 0.75, w, px * 1.5, 14))); txt(ctx, s, 0, px * 0.04, px, { f: F.slab, c: col }); ctx.restore(); }
// speech bubble centred at x,y; tail to tx,ty. Lines split on |
function bubble(ctx, s, x, y, tx, ty, p = 1, o = {}) { if (p <= 0) return; const px = o.px || 50, ls = s.split('|'), w = Math.max(...ls.map((l) => tw(ctx, l, px, F.sans, 800))) + 90, h = ls.length * px * 1.2 + 56; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); const X = tx - x, Y = ty - y, a = Math.atan2(Y, X), dx = -Math.sin(a) * 26, dy = Math.cos(a) * 26, bx = clamp(X * 0.45, -w * 0.34, w * 0.34), by = clamp(Y * 0.6, -h * 0.4, h * 0.4), fc = o.col || C.white;
  if (o.thought) { for (let i = 1; i < 4; i++) S(ctx, ell(lerp(bx, X, i / 3.6), lerp(by, Y, i / 3.6), 26 - i * 6), fc, { lw: 4, k: 0.6 }); } else S(ctx, [[bx + dx, by + dy], [X, Y], [bx - dx, by - dy]], fc, { lw: 5 });
  S(ctx, box(-w / 2, -h / 2, w, h, o.thought ? h / 2 : 34), fc, { lw: 5, seed: 2 }); if (!o.thought) { ctx.fillStyle = tex(ctx, fc); ctx.beginPath(); ctx.moveTo(bx + dx * 0.8, by + dy * 0.8); ctx.lineTo(lerp(bx, X, 0.35) + dx * 0.4, lerp(by, Y, 0.35) + dy * 0.4); ctx.lineTo(lerp(bx, X, 0.35) - dx * 0.4, lerp(by, Y, 0.35) - dy * 0.4); ctx.lineTo(bx - dx * 0.8, by - dy * 0.8); if (Math.hypot(bx, by) < h) ctx.fill(); }
  ls.forEach((l, i) => txt(ctx, l, 0, (i - (ls.length - 1) / 2) * px * 1.2 + 3, px, { c: o.c || C.ink })); ctx.restore(); }
const num = (v) => Math.round(v).toLocaleString('en-US');
// big ticking number with a small caption under it
// curved manual arrow (u = 0..1 draw-on)
function arrow(ctx, x0, y0, x1, y1, u = 1, o = {}) { if (u <= 0) return; const b = o.bend == null ? 0.2 : o.bend, dx = x1 - x0, dy = y1 - y0, mx = (x0 + x1) / 2 - dy * b, my = (y0 + y1) / 2 + dx * b, w = o.w || 12, col = o.col || C.sov; const q = (t) => [(1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * mx + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * my + t * t * y1]; const e = clamp(u), T = q(e), T2 = q(Math.max(0, e - 0.04)), a = Math.atan2(T[1] - T2[1], T[0] - T2[0]);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; for (const [c, ww] of [[C.ink, w + 9], [col, w]]) { ctx.strokeStyle = c; ctx.lineWidth = ww; if (o.dash) { ctx.setLineDash([w * 2.4, w * 2.2]); ctx.lineDashOffset = -NOW * 60; } ctx.beginPath(); for (let i = 0; i <= 24; i++) { const k = q(e * i / 24); i ? ctx.lineTo(k[0], k[1]) : ctx.moveTo(k[0], k[1]); } ctx.stroke(); } ctx.restore();
  const h = w * 2.6; g(ctx, T[0], T[1], 1, (c) => S(c, [[h * 1.2, 0], [-h * 0.5, -h], [-h * 0.1, 0], [-h * 0.5, h]], col, { lw: 5, k: 0.3, solid: true }), a); }
const cross = (ctx, x, y, r, p = 1, col = C.sovD) => { if (p <= 0) return; ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.lineWidth = r * 0.26; ctx.beginPath(); const a = clamp(p * 2), b = clamp(p * 2 - 1); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); if (b > 0) { ctx.moveTo(x + r, y - r); ctx.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); } ctx.stroke(); ctx.restore(); };
const tick = (ctx, x, y, r, p = 1, col = C.oliveD) => { if (p <= 0) return; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.lineWidth = r * 0.28; ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x - r * 0.25, y + r * 0.7); if (p > 0.5) ctx.lineTo(x + r, y - r * 0.8); ctx.stroke(); ctx.restore(); };

const stars = (ctx, t, n = 60, y1 = 700, seed = 3) => { for (let i = 0; i < n; i++) { const x = hsh(i, seed) * VW, y = hsh(i, seed, 5) * y1, b = 0.45 + 0.5 * Math.sin(t * (1 + hsh(i, 9) * 2) + i); if (i % 7 === 0) sparkle(ctx, x, y, 16 + 8 * b, C.goldL, 0.9); else { ctx.fillStyle = C.goldL; ctx.globalAlpha = 0.4 + 0.4 * b; ctx.beginPath(); ctx.arc(x, y, 2.5 + hsh(i, 2) * 2, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; } } };