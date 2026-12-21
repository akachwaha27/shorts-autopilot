// ===== Zorbly Napoleon kit: a cut-paper toy theatre. 1920x1080.
// All names are globals shared by every chapter. Pure function of t. Original drawings.
const VW = 1080, VH = 1920, TAU = Math.PI * 2;
let PH = [], DURATION = 0, NOW = 0;
const C = { paper: '#F4EBDA', paperD: '#DCCBAC', ink: '#33261F', soft: '#6B5446', white: '#FBF7EE',
  roy: '#3F6088', royD: '#263F5F', royL: '#A9BFD0', red: '#C4513B', redD: '#8E3229', redL: '#E8AB97',
  gold: '#E0AE45', goldD: '#AD7F2C', goldL: '#F3DC9E', green: '#7F9A6A', greenD: '#4C6A4B', greenL: '#C3D0A8',
  rose: '#EBC0B0', plum: '#70485F', plumL: '#BFA0AE', brown: '#80573B', brownL: '#BD905F', straw: '#E1C682', teal: '#4F8A86', tealD: '#2C5759', tealL: '#B5D2C8',
  grey: '#A8A49B', greyD: '#6C6962', greyL: '#D8D3C6', stone: '#CBBD9F', stoneD: '#978A72', wig: '#F3EEE1',
  night: '#2D4058', nightD: '#1B2738', nightL: '#4B6580', sea: '#A8C8C6', land: '#EADBB9', skin: '#F1C9A8', skinD: '#D89F7C', dark: '#322A2B', coat: '#8E9299', coatD: '#666B73' };
// names used by the older helpers
Object.assign(C, { us: C.roy, usD: C.royD, usL: C.royL, sov: C.red, sovD: C.redD, sovL: C.redL, must: C.gold, mustD: C.goldD, olive: C.green, oliveD: C.greenD, oliveL: C.greenL, pink: C.rose, kraft: C.straw });
const F = { slab: '"Archivo Black"', sans: '"Archivo Black"', script: '"Caveat"', mono: '"DM Mono"' };
try { for (const f of ['400 40px "Archivo Black"', '800 40px "Alegreya Sans"', '500 40px "Alegreya Sans"', '700 40px "Caveat"', '500 40px "DM Mono"']) document.fonts.load(f, 'AaZz09!?%é'); } catch (e) { }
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
const tex = (ctx, col) => { if (!col || col[0] !== '#') return col; if (!PATS[col]) { const cv = cached('tx' + col, 512, 512, (c, w, h) => { const r = H.rng(77); c.fillStyle = col; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 22; i++) { const x = r() * w, y = r() * h, R = 50 + r() * 110, dk = r() < 0.5; for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { const q = c.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, R); q.addColorStop(0, dk ? 'rgba(60,35,20,0.018)' : 'rgba(255,250,240,0.028)'); q.addColorStop(1, dk ? 'rgba(60,35,20,0)' : 'rgba(255,250,240,0)'); c.fillStyle = q; c.fillRect(0, 0, w, h); } }
  c.lineCap = 'round'; for (let i = 0; i < 520; i++) { c.strokeStyle = r() < 0.55 ? 'rgba(50,30,20,0.055)' : 'rgba(255,252,244,0.13)'; c.lineWidth = 0.8 + r() * 1.1; const x = r() * w, y = r() * h, a = r() * TAU, l = 5 + r() * 16; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + r() * 4, y + Math.sin(a) * l * 0.5 + r() * 4, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); } }); PATS[col] = ctx.createPattern(cv, 'repeat'); } return PATS[col]; };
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
function S(ctx, d, fill, o = {}) { const p = P(d), lw = o.lw == null ? LW : o.lw; const m = ctx.getTransform(), k = Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) || 1;
  if (fill) { const z = (o.dp || 1) * clamp(lw / 5, 0, 1.6) * clamp(Math.sqrt(k), 0.45, 1.7), [lx, ly] = lamp();
    if (z > 0.2) { ctx.save(); ctx.fillStyle = 'rgba(38,22,14,0.13)'; dev(ctx, lx * z * 1.5, ly * z * 1.5); ctx.fill(p); ctx.restore(); ctx.save(); ctx.fillStyle = 'rgba(38,22,14,0.30)'; dev(ctx, lx * z * 0.6, ly * z * 0.6); ctx.fill(p); ctx.restore(); }
    ctx.fillStyle = tex(ctx, fill); ctx.fill(p);
    if (z > 0.35 || o.shade) { ctx.save(); ctx.clip(p); if (o.shade) { ctx.fillStyle = 'rgba(45,26,16,0.15)'; ctx.fill(P(o.shade)); } const e = clamp(z, 0.5, 1.3) * 2.2; ctx.lineWidth = e * 1.5 / k; ctx.lineJoin = 'round'; ctx.save(); dev(ctx, -e * 0.5, -e * 0.5); ctx.strokeStyle = 'rgba(30,16,10,0.22)'; ctx.stroke(p); ctx.restore(); dev(ctx, e * 0.55, e * 0.55); ctx.strokeStyle = 'rgba(255,250,238,0.55)'; ctx.stroke(p); ctx.restore(); }
    if (o.line && lw > 0) { ctx.save(); ctx.strokeStyle = o.line; ctx.lineWidth = lw * 0.8; ctx.lineJoin = 'round'; ctx.stroke(p); ctx.restore(); } }
  else if (lw > 0) { ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.lineWidth = lw * 0.85; if (lw * k > 5) { ctx.save(); dev(ctx, 2.5 * Math.min(1.5, k), 3.5 * Math.min(1.5, k)); ctx.strokeStyle = 'rgba(38,22,14,0.25)'; ctx.stroke(p); ctx.restore(); } ctx.strokeStyle = o.line || C.ink; ctx.stroke(p); ctx.restore(); } }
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
const font = (c, fam, px, wt = 400) => { c.font = `${wt} ${px}px ${fam}`; };
const tw = (c, s, px, fam = F.slab, wt = 400) => { c.save(); font(c, fam, px, wt); const w = c.measureText(s).width; c.restore(); return w; };
// plain text. o: f font, wt, c colour, al align, a alpha, rot, ls letter-spacing, max (shrink to width)
function txt(ctx, s, x, y, px, o = {}) { if (o.a === 0) return; ctx.save(); const fam = o.f || F.sans, wt = o.wt || (fam === F.sans ? 800 : fam === F.script ? 700 : fam === F.mono ? 500 : 400); if (o.ls) ctx.letterSpacing = o.ls + 'px'; font(ctx, fam, px, wt); if (o.max) { const w = ctx.measureText(s).width; if (w > o.max) { px *= o.max / w; font(ctx, fam, px, wt); } } ctx.globalAlpha *= o.a == null ? 1 : o.a; ctx.textAlign = o.al || 'center'; ctx.textBaseline = 'middle'; ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
  if (o.plate) { ctx.strokeStyle = o.plate; ctx.lineJoin = 'round'; ctx.lineWidth = px * 0.16; ctx.strokeText(s, 0, 0); } ctx.fillStyle = o.c || C.ink; ctx.fillText(s, 0, 0); ctx.restore(); }
// headline: slab type with an off-register colour plate; auto-fits to 1780 px; p = pop 0..1
// letters cut out of paper: coloured letter on a wider backing card (o.plate, default white), with a shadow
function big(ctx, s, x, y, px, p = 1, o = {}) { if (p <= 0) return; const wt = o.f === F.script ? 700 : 400, w = tw(ctx, s, px, o.f || F.slab, wt), mx = o.max || 1740; if (w > mx) px *= mx / w; g(ctx, x, y, p, (c) => { c.save(); font(c, o.f || F.slab, px, wt); c.textAlign = o.al || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; const [lx, ly] = lamp(), e = px * 0.17; c.lineWidth = e; c.save(); dev(c, lx * 1.2, ly * 1.2); c.strokeStyle = 'rgba(38,22,14,0.28)'; c.strokeText(s, 0, 0); c.restore(); c.strokeStyle = o.plate || C.white; c.strokeText(s, 0, 0); c.save(); dev(c, 1.6, 2.4); c.fillStyle = 'rgba(38,22,14,0.35)'; c.fillText(s, 0, 0); c.restore(); c.fillStyle = o.c || C.ink; c.fillText(s, 0, 0); c.restore(); }, (o.rot || 0) + Math.sin(NOW * 1.1 + x) * 0.004); }
// engraved ribbon label
function tag(ctx, s, x, y, p = 1, o = {}) { if (p <= 0) return; const px = o.px || 44, w = tw(ctx, s, px, F.sans, 800) + px * 1.5, h = px * 1.6; let X = x; if (!o.free) X = clamp(x, w / 2 + 90, VW - w / 2 - 90); g(ctx, X, y, p, (c) => { const e = px * 0.75, f = o.col || C.white; for (const u of [-1, 1]) S(c, [[u * (w / 2 - 12), -h / 2 + 12], [u * (w / 2 + e), -h / 2 + 12], [u * (w / 2 + e * 0.55), 12], [u * (w / 2 + e), h / 2 + 12], [u * (w / 2 - 12), h / 2 + 12]], f, { lw: 3.5, k: 0.4, h: 12, seed: 3 }); S(c, box(-w / 2, -h / 2, w, h, 4), f, { lw: 4, seed: s.length, h: 7, k: 0.5 }); txt(c, s, 0, 2, px, { c: o.c || C.ink }); }, o.rot || 0); }
// date/place chip, top left
function chip(ctx, s, p = 1, o = {}) { if (p <= 0) return; const px = 42, w = tw(ctx, s, px, F.sans, 800) + 100; const x = (o.x == null ? 130 : o.x) - (1 - clamp(p)) * 500, y = o.y || 100; S(ctx, (q) => { q.moveTo(x, y); q.lineTo(x + w, y); q.lineTo(x + w - 24, y + 38); q.lineTo(x + w, y + 76); q.lineTo(x, y + 76); q.closePath(); }, o.col || C.sov, { lw: 4, seed: 4 }); txt(ctx, s, x + w / 2 - 8, y + 41, px, { c: C.white }); }
function stamp(ctx, s, x, y, p = 1, o = {}) { if (p <= 0) return; const px = o.px || 90, col = o.col || C.sovD, w = tw(ctx, s, px) + px * 0.8, k = p < 1 ? 1 + (1 - clamp(p)) * 0.9 : 1; ctx.save(); ctx.globalAlpha *= clamp(p * 2); ctx.translate(x, y); ctx.rotate(o.rot == null ? -0.09 : o.rot); ctx.scale(k, k); if (o.fill !== null) { ctx.fillStyle = o.fill || 'rgba(251,246,234,0.88)'; ctx.fill(P(box(-w / 2, -px * 0.75, w, px * 1.5, 14))); } ctx.strokeStyle = col; ctx.lineWidth = px * 0.09; ctx.stroke(P(box(-w / 2, -px * 0.75, w, px * 1.5, 14))); txt(ctx, s, 0, px * 0.04, px, { f: F.slab, c: col }); ctx.restore(); }
// speech bubble centred at x,y; tail to tx,ty. Lines split on |
function bubble(ctx, s, x, y, tx, ty, p = 1, o = {}) { if (p <= 0) return; const px = o.px || 50, ls = s.split('|'), w = Math.max(...ls.map((l) => tw(ctx, l, px, F.sans, 800))) + 90, h = ls.length * px * 1.2 + 56; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); const X = tx - x, Y = ty - y, a = Math.atan2(Y, X), dx = -Math.sin(a) * 26, dy = Math.cos(a) * 26, bx = clamp(X * 0.45, -w * 0.34, w * 0.34), by = clamp(Y * 0.6, -h * 0.4, h * 0.4), fc = o.col || C.white;
  if (o.thought) { for (let i = 1; i < 4; i++) S(ctx, ell(lerp(bx, X, i / 3.6), lerp(by, Y, i / 3.6), 26 - i * 6), fc, { lw: 4, k: 0.6 }); } else S(ctx, [[bx + dx, by + dy], [X, Y], [bx - dx, by - dy]], fc, { lw: 5 });
  S(ctx, box(-w / 2, -h / 2, w, h, o.thought ? h / 2 : 34), fc, { lw: 5, seed: 2 }); if (!o.thought) { ctx.fillStyle = tex(ctx, fc); ctx.beginPath(); ctx.moveTo(bx + dx * 0.8, by + dy * 0.8); ctx.lineTo(lerp(bx, X, 0.35) + dx * 0.4, lerp(by, Y, 0.35) + dy * 0.4); ctx.lineTo(lerp(bx, X, 0.35) - dx * 0.4, lerp(by, Y, 0.35) - dy * 0.4); ctx.lineTo(bx - dx * 0.8, by - dy * 0.8); if (Math.hypot(bx, by) < h) ctx.fill(); }
  ls.forEach((l, i) => txt(ctx, l, 0, (i - (ls.length - 1) / 2) * px * 1.2 + 3, px, { c: o.c || C.ink })); ctx.restore(); }
const num = (v) => Math.round(v).toLocaleString('en-US');
// big ticking number with a small caption under it
function counter(ctx, x, y, v, label, px = 190, p = 1, o = {}) { big(ctx, (o.pre || '') + num(v) + (o.post || ''), x, y, px, p, o); if (label) txt(ctx, label, x, y + px * 0.72, Math.max(34, px * 0.25), { c: o.lc || o.c || C.ink, a: clamp(p), max: o.max }); }
// curved manual arrow (u = 0..1 draw-on)
function arrow(ctx, x0, y0, x1, y1, u = 1, o = {}) { if (u <= 0) return; const b = o.bend == null ? 0.2 : o.bend, dx = x1 - x0, dy = y1 - y0, mx = (x0 + x1) / 2 - dy * b, my = (y0 + y1) / 2 + dx * b, w = o.w || 12, col = o.col || C.sov; const q = (t) => [(1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * mx + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * my + t * t * y1]; const e = clamp(u), T = q(e), T2 = q(Math.max(0, e - 0.04)), a = Math.atan2(T[1] - T2[1], T[0] - T2[0]);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; for (const [c, ww] of [[C.ink, w + 9], [col, w]]) { ctx.strokeStyle = c; ctx.lineWidth = ww; if (o.dash) { ctx.setLineDash([w * 2.4, w * 2.2]); ctx.lineDashOffset = -NOW * 60; } ctx.beginPath(); for (let i = 0; i <= 24; i++) { const k = q(e * i / 24); i ? ctx.lineTo(k[0], k[1]) : ctx.moveTo(k[0], k[1]); } ctx.stroke(); } ctx.restore();
  const h = w * 2.6; g(ctx, T[0], T[1], 1, (c) => S(c, [[h * 1.2, 0], [-h * 0.5, -h], [-h * 0.1, 0], [-h * 0.5, h]], col, { lw: 5, k: 0.3, solid: true }), a); }
const cross = (ctx, x, y, r, p = 1, col = C.sovD) => { if (p <= 0) return; ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.lineWidth = r * 0.26; ctx.beginPath(); const a = clamp(p * 2), b = clamp(p * 2 - 1); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); if (b > 0) { ctx.moveTo(x + r, y - r); ctx.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); } ctx.stroke(); ctx.restore(); };
const tick = (ctx, x, y, r, p = 1, col = C.oliveD) => { if (p <= 0) return; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.lineWidth = r * 0.28; ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x - r * 0.25, y + r * 0.7); if (p > 0.5) ctx.lineTo(x + r, y - r * 0.8); ctx.stroke(); ctx.restore(); };
