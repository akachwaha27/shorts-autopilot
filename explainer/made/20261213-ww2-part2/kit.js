// ================= KIT: WW2 - Zorbly Explains (Part 2) — shared look for all chapters =================
// Flat Cartoon Documentary (muted wartime palette), continued from Part 1's own code (same series look).
// No Nazi symbols are drawn anywhere: flags are plain colour fields.
const VW = 1920, VH = 1080;
let PH = [], DURATION = 0;
let NOW = 0, BASE = null; const BOILA = 0, BOILF = 5; const AUDIT = false;
// ---------- palette ----------
const C = {
  paper: '#EADFC8', paperD: '#DCCFB2', slate: '#4A5A6A', slateL: '#7C8B99', olive: '#6B7A4B', oliveL: '#97A377', dusk: '#C9774B', duskL: '#E0A47F',
  ink: '#2A2A2A', white: '#F6F0E2', sea: '#B4C1BC', seaL: '#C7D1C9', land: '#E3D5B6', brick: '#9A4F3E', blue: '#7F9BB2', gold: '#D2A84C',
  rose: '#C79A88', ice: '#A9BFCB', night: '#27313B', nightL: '#3A4854', skin: '#F0CDA6', skin2: '#E8BE96', grey: '#8C8C86', red: '#B23A2E',
};
const F = { slab: '"Alfa Slab One"', hand: '"Patrick Hand"', kal: '"Kalam"', fred: '"Fredoka"', fell: '"IM Fell English SC"' };
// ---------- small helpers ----------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const win = (t, a, b) => clamp((t - a) / (b - a));
const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eout = (x) => 1 - Math.pow(1 - x, 3);
const eback = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const pop = (t, a, d = 0.28) => { const x = win(t, a, a + d); return x <= 0 ? 0 : eback(x); };
const TAU = Math.PI * 2;
const NZ = H.makeNoise(11);
const hexmix = (a, b, t) => H.rgba(H.mix(a, b, t), 1);
const wordT = (i, w, n = 0) => { const f = PH[i].words.filter((x) => x[0] === w.toLowerCase())[n]; if (f) return f[1]; throw new Error('no word ' + w + ' in ' + i + ': ' + PH[i].text); };
const S = (i) => PH[i].s, E = (i) => PH[i].e;
const LN = (text) => { const i = PH.findIndex((p) => p.text.indexOf(text) === 0); if (i < 0) throw new Error('no line: ' + text); return i; };

// ---------- cached textures ----------
const cache = {};
const cached = (key, w, h, fn) => { if (!cache[key]) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); cache[key] = c; } return cache[key]; };
// multiply overlay: paper fibre, blotches, edge burn. Drawn over every frame so the whole film sits on old paper.
const texOverlay = () => cached('tex', VW, VH, (c, w, h) => {
  const s = 4, sw = w / s, sh = h / s, im = c.createImageData(sw, sh), d = im.data, r = H.rng(5);
  for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
    const b = NZ.fbm2(x * 0.012, y * 0.012, 4) * 0.5 + NZ.n2(x * 0.11, y * 0.03) * 0.22 + (r() - 0.5) * 0.10;
    const ex = Math.min(x, sw - x) / sw, ey = Math.min(y, sh - y) / sh, edge = Math.pow(clamp(1 - Math.min(ex, ey * 1.4) * 9), 2) * 0.55;
    const v = clamp(1 + b * 0.16 - edge * 0.22, 0, 1), i = (y * sw + x) * 4;
    d[i] = 255 * v; d[i + 1] = 255 * clamp(v - edge * 0.03); d[i + 2] = 255 * clamp(v - edge * 0.08 - 0.01); d[i + 3] = 255;
  }
  const t = document.createElement('canvas'); t.width = sw; t.height = sh; t.getContext('2d').putImageData(im, 0, 0);
  c.imageSmoothingEnabled = true; c.drawImage(t, 0, 0, w, h);
  // fold lines and a few specks
  c.globalAlpha = 0.07; c.strokeStyle = '#5a4a30'; c.lineWidth = 3; c.beginPath(); c.moveTo(w * 0.335, 0); c.lineTo(w * 0.33, h); c.moveTo(w * 0.668, 0); c.lineTo(w * 0.672, h); c.moveTo(0, h * 0.5); c.lineTo(w, h * 0.497); c.stroke();
  c.globalAlpha = 0.18; c.fillStyle = '#6a5636'; for (let i = 0; i < 260; i++) { c.beginPath(); c.arc(r() * w, r() * h, r() * 1.8 + 0.4, 0, TAU); c.fill(); }
  c.globalAlpha = 1;
});
// paper "boil": a soft mid-size mottle that re-registers 10 times a second, like cut paper shot on a rostrum camera
const boilTex = () => cached('boil', 512, 512, (c, w, h) => { const im = c.createImageData(w, h), d = im.data, N2 = H.makeNoise(23);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ax = x / w * TAU, ay = y / h * TAU, v = N2.fbm2(Math.cos(ax) * 5 + Math.cos(ay) * 5 + 20, Math.sin(ax) * 5 + Math.sin(ay) * 5 + 20, 3), i = (y * w + x) * 4, g = 255 * clamp(0.97 + v * BOILA); d[i] = g; d[i + 1] = g; d[i + 2] = g; d[i + 3] = 255; }
  c.putImageData(im, 0, 0); });
const finish = (ctx, still) => { ctx.save(); ctx.setTransform(ctx.canvas.width / VW, 0, 0, ctx.canvas.height / VH, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(texOverlay(), 0, 0, VW, VH);
  if (!still && BOILA > 0) { const f = Math.floor(NOW * BOILF), r = H.rng(900 + f), ox = Math.floor(r() * 1536), oy = Math.floor(r() * 1536), b = boilTex(); ctx.translate(-ox, -oy); ctx.scale(3, 3); ctx.fillStyle = ctx.createPattern(b, 'repeat'); ctx.fillRect(0, 0, (VW + 1536) / 3 + 2, (VH + 1536) / 3 + 2); }
  ctx.restore(); };
// keep a box inside the frame (40 px margin) in screen space: returns the local-space shift to apply. Only used for furniture that never slides in.
const SAFE = 40;
const keepIn = (ctx, x0, y0, x1, y1) => { if (!BASE) return [0, 0]; const M = BASE.inverse().multiply(ctx.getTransform()), X = [], Y = []; for (const [x, y] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) { X.push(M.a * x + M.c * y + M.e); Y.push(M.b * x + M.d * y + M.f); }
  const l = Math.min(...X), r = Math.max(...X), tp = Math.min(...Y), bt = Math.max(...Y); let dx = 0, dy = 0; if (r - l < VW - 2 * SAFE) { if (l < SAFE) dx = SAFE - l; else if (r > VW - SAFE) dx = VW - SAFE - r; } if (bt - tp < VH - 2 * SAFE) { if (tp < SAFE) dy = SAFE - tp; else if (bt > VH - SAFE) dy = VH - SAFE - bt; }
  const k = Math.hypot(M.a, M.b) || 1; return [dx / k, dy / k]; };
const AUD = [];

// ---------- text ----------
const font = (c, fam, px, wt = 400) => { c.font = `${wt} ${px}px ${fam}`; };
// text with an optional outline; align 'center' | 'left' | 'right'
function txt(c, s, x, y, px, o = {}) {
  c.save(); font(c, o.f || F.slab, px, o.w || 400); c.textAlign = o.al || 'center'; c.textBaseline = o.bl || 'middle';
  if (o.ls) c.letterSpacing = o.ls + 'px';
  if (o.rot) { c.translate(x, y); c.rotate(o.rot); x = 0; y = 0; }
  if (o.a != null) c.globalAlpha *= o.a;
  if (o.sh) { c.fillStyle = o.sh; c.fillText(s, x + (o.shd || px * 0.06), y + (o.shd || px * 0.06)); }
  if (o.st) { c.lineJoin = 'round'; c.lineWidth = o.sw || px * 0.16; c.strokeStyle = o.st; c.strokeText(s, x, y); }
  c.fillStyle = o.c || C.ink; c.fillText(s, x, y);
  if (AUDIT && BASE && c.globalAlpha > 0.5 && s.length > 1) { const m = c.measureText(s), al = c.textAlign, w = m.width, lx = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x, M = BASE.inverse().multiply(c.getTransform()), X = [], Y = [];
    for (const [a, b] of [[lx, y - px * 0.4], [lx + w, y - px * 0.4], [lx, y + px * 0.4], [lx + w, y + px * 0.4]]) { X.push(M.a * a + M.c * b + M.e); Y.push(M.b * a + M.d * b + M.f); }
    const l = Math.min(...X), r = Math.max(...X), tp = Math.min(...Y), bt = Math.max(...Y), vis = r > 0 && l < VW && bt > 0 && tp < VH, bad = l < 20 || r > VW - 20 || tp < 12 || bt > VH - 12;
    if (vis && bad) { c.setTransform(BASE); c.strokeStyle = '#ff0033'; c.lineWidth = 10; c.strokeRect(l, tp, r - l, bt - tp); AUD.push([+NOW.toFixed(1), s]); } }
  c.restore();
}
const tw = (c, s, px, fam = F.slab, wt = 400) => { c.save(); font(c, fam, px, wt); const w = c.measureText(s).width; c.restore(); return w; };
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }

// =====================================================================================================
// THE MAP: Europe in 1939 as simplified hand-drawn polygons (lon, lat), Mercator, drawn on old paper.
// Country polygons overshoot into the sea and are clipped to the coastline, later ones paint over earlier ones.
// =====================================================================================================
const merc = (lat) => Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) * 180 / Math.PI;
const WX = (lon) => lon, WY = (lat) => -merc(lat);
const COAST = {
  main: [[-9, 37], [-9.5, 38.7], [-8.7, 41.2], [-9.3, 43], [-8.3, 43.6], [-5.8, 43.6], [-3.8, 43.5], [-1.8, 43.4], [-1.5, 43.6], [-1.2, 44.7], [-1.2, 46.2], [-2.3, 47.2], [-3.2, 47.6], [-4.4, 47.8], [-4.8, 48.4], [-3.5, 48.8], [-2, 48.65], [-1.5, 48.65], [-1.9, 49.7], [-1.3, 49.7], [-1.1, 49.35], [0.1, 49.5], [1.1, 49.95], [1.6, 50.5], [1.85, 50.95], [2.4, 51.05], [2.9, 51.25], [3.6, 51.4], [4.2, 52.05], [4.75, 52.95], [5.4, 53.3], [6.9, 53.4], [7.1, 53.5], [8, 53.7], [8.5, 53.55], [8.7, 53.9], [8.9, 54.1], [8.6, 54.4], [8.3, 54.9], [8.3, 55.5], [8.1, 56], [8.1, 56.6], [8.6, 57.1], [10.6, 57.75], [10.5, 57.2], [10.3, 56.6], [10.9, 56.4], [10.2, 56.1], [10, 55.6], [9.6, 55.2], [9.5, 54.8], [10, 54.5], [10.2, 54.4], [11.1, 54.4], [10.9, 53.95], [11.5, 54], [12.1, 54.15], [12.5, 54.45], [13.4, 54.65], [13.8, 54.1], [14.3, 53.92], [15.6, 54.2], [16.5, 54.55], [17.9, 54.83], [18.6, 54.75], [18.7, 54.4], [19.4, 54.35], [19.9, 54.45], [19.95, 54.95], [20.9, 55.2], [21.1, 55.7], [21, 56.5], [21.1, 57], [21.5, 57.4], [22.6, 57.75], [23.2, 57.3], [23.9, 57], [24.4, 57.3], [24.4, 58.3], [23.5, 58.6], [23.5, 59.2], [24.7, 59.5], [26, 59.6], [28, 59.45], [29, 59.8], [30.2, 59.95],
    [56, 60], [56, 35.5], [36.2, 36.6], [34.6, 36.8], [32.5, 36.1], [30.7, 36.9], [29.1, 36.7], [28.2, 36.8], [27.3, 37], [26.7, 38.4], [26.2, 39.3], [26.2, 40], [27.5, 40.4], [29.5, 40.7], [29.3, 41.05], [29.4, 41.25], [31.8, 41.5], [33, 42], [35.1, 42.05], [36.3, 41.3], [39.7, 41], [41.6, 41.6], [41, 43], [39.7, 43.6], [37.8, 44.7], [36.7, 45.2], [37.5, 46], [39.3, 47.1], [38.2, 47.1], [37.5, 47.05], [36.8, 46.7], [35.3, 46.4], [34.8, 46.1], [36.5, 45.35], [35.4, 45], [34.2, 44.45], [33.5, 44.6], [33.3, 45.2], [32.6, 45.4], [33.6, 46.1], [32.5, 46.5], [30.75, 46.5], [29.7, 45.4], [28.65, 44.2], [27.9, 43.2], [27.5, 42.5], [28, 41.9], [28.9, 41.2], [28.8, 41], [27.5, 41], [26.7, 40.4], [26.1, 40.6], [25.9, 40.85], [24.4, 40.9], [24, 40.3], [22.9, 40.6], [22.6, 39.9], [23, 39.3], [23.9, 38.2], [24, 37.7], [23, 37.9], [23.1, 37.4], [23, 36.5], [22.5, 36.5], [22.1, 37], [21.7, 36.8], [21.3, 37.7], [21.7, 38.2], [21.1, 38.3], [20.7, 38.9], [20.2, 39.6], [19.4, 40.4], [19.45, 41.3], [19.4, 41.9], [18.6, 42.4], [18.1, 42.65], [16.4, 43.5], [15.2, 44.1], [14.9, 45], [14.4, 45.3], [13.85, 44.85], [13.55, 45.5], [13.75, 45.65], [13.1, 45.7], [12.3, 45.4], [12.5, 44.9], [12.3, 44.4], [12.6, 44.05], [13.5, 43.6], [14.2, 42.45], [16.2, 41.9], [15.9, 41.6], [16.9, 41.1], [18, 40.65], [18.5, 40.1], [18.35, 39.8], [18, 40.05], [17.2, 40.5], [16.6, 40.1], [17.1, 39], [16.5, 38.4], [16.1, 37.95], [15.65, 38], [15.9, 38.7], [16.2, 39.3], [15.7, 40], [14.8, 40.65], [14.2, 40.8], [13.6, 41.2], [12.2, 41.75], [11.8, 42.1], [11.1, 42.4], [10.5, 42.95], [10.3, 43.55], [9.8, 44.05], [8.9, 44.4], [8.4, 44.3], [7.8, 43.8], [7.25, 43.7], [5.9, 43.1], [5.35, 43.3], [4.6, 43.4], [3.9, 43.5], [3.1, 43.1], [3.05, 42.6], [3.3, 42.3], [2.2, 41.4], [1.2, 41.1], [0.8, 40.7], [-0.3, 39.5], [0.2, 38.75], [-0.5, 38.3], [-0.9, 37.6], [-2.1, 36.75], [-4.4, 36.7], [-5.35, 36.15], [-6.3, 36.5], [-6.9, 37.2], [-7.9, 37]],
  fenno: [[30.2, 59.95], [28.7, 60.6], [26.9, 60.45], [25, 60.15], [23, 59.85], [22.2, 60.4], [21.3, 60.9], [21.6, 61.5], [21.5, 63.1], [22.8, 63.8], [25.4, 65], [24.2, 65.8], [22.2, 65.6], [21.2, 64.7], [20.4, 63.75], [18.8, 63.2], [17.4, 62.4], [17.2, 60.7], [18.6, 60.2], [18.3, 59.3], [17, 58.6], [16.7, 57.7], [16.4, 56.6], [15.6, 56.15], [14.3, 55.5], [13.2, 55.35], [12.9, 55.6], [12.6, 56.1], [12.9, 56.6], [11.9, 57.7], [11.2, 58.4], [11.1, 59], [10.7, 59.9], [10.4, 59.3], [10, 59], [8, 58.1], [7, 58], [5.6, 58.95], [5.1, 60.4], [4.9, 61.1], [5.1, 62.2], [6.2, 62.5], [7.7, 63.1], [9.6, 63.6], [10, 64.2], [11.2, 64.9], [12.2, 65.6], [12.6, 66.5], [14.4, 67.3], [15, 68.1], [16.5, 68.6], [18.9, 69.7], [21, 70.1], [23.7, 70.7], [25.8, 71.1], [27.7, 71], [29, 70.8], [31.1, 70.4], [30, 69.75], [31.3, 69.6], [33.5, 69.4], [36, 69.1], [40, 67.9], [41.2, 67], [40.5, 66.3], [38, 66.1], [35, 66.4], [32.5, 67.1], [34, 65.9], [34.8, 64.95], [34.8, 64.5], [38.1, 63.9], [40.5, 64.5], [45, 66], [56, 67], [56, 58], [31, 58]],
  gb: [[-5.7, 50.05], [-5, 50.4], [-4.5, 50.8], [-4.2, 51.2], [-3, 51.2], [-2.7, 51.5], [-3.2, 51.4], [-3.9, 51.6], [-5.1, 51.7], [-5.3, 51.9], [-4.6, 52.1], [-4.1, 52.4], [-4.1, 52.9], [-4.7, 52.8], [-4.6, 53.3], [-3.4, 53.3], [-3, 53.4], [-3, 53.9], [-2.9, 54.2], [-3.6, 54.5], [-3.1, 54.95], [-4.4, 54.7], [-5.1, 54.85], [-4.6, 55.5], [-4.9, 55.95], [-5.7, 55.4], [-5.6, 56.3], [-6.3, 56.6], [-5.8, 57.3], [-5.8, 57.9], [-5, 58.6], [-3, 58.65], [-3.1, 58.4], [-4, 57.9], [-4.2, 57.5], [-3.3, 57.7], [-2, 57.7], [-1.8, 57.5], [-2.1, 57.15], [-2.6, 56.5], [-3.2, 56], [-2.5, 56], [-2, 55.75], [-1.4, 55], [-1.1, 54.6], [-0.5, 54.5], [-0.1, 54.1], [-0.2, 53.7], [0.1, 53.5], [0.35, 53.1], [0.2, 52.85], [0.5, 52.95], [1.3, 52.93], [1.75, 52.5], [1.6, 52], [1, 51.8], [0.6, 51.5], [1.4, 51.35], [1.35, 51.1], [0.95, 50.9], [0.25, 50.75], [-0.2, 50.8], [-1.1, 50.8], [-2, 50.6], [-2.45, 50.55], [-3.4, 50.6], [-3.65, 50.2], [-4.15, 50.35], [-5.2, 49.95]],
  ire: [[-7.4, 55.4], [-6.2, 55.2], [-5.5, 54.7], [-5.5, 54.3], [-6.2, 54], [-6.1, 53.35], [-6, 52.9], [-6.4, 52.2], [-7, 52.1], [-8.3, 51.8], [-9.8, 51.45], [-10.3, 52.1], [-9.6, 52.6], [-9, 53.2], [-10, 53.5], [-10.1, 54], [-8.6, 54.3], [-8.7, 54.7], [-8.3, 55.1]],
  zea: [[11.1, 55.7], [11.8, 56], [12.6, 56], [12.6, 55.6], [12.2, 55.2], [12, 54.7], [11.2, 55.2]],
  fun: [[9.8, 55.5], [10.5, 55.6], [10.8, 55.3], [10.7, 55.05], [10, 55.1]],
  got: [[18.1, 57], [18.9, 57.9], [19, 57.4], [18.4, 56.9]],
  saa: [[21.9, 58.5], [23, 58.6], [22.9, 58.3], [22, 58]],
  cor: [[8.6, 42.4], [9.4, 43], [9.55, 42.1], [9.2, 41.4], [8.7, 41.7]],
  sar: [[8.2, 40.9], [9.2, 41.2], [9.8, 40.5], [9.6, 39.1], [8.5, 38.9], [8.4, 39.9]],
  sic: [[12.4, 38], [13.4, 38.2], [15.6, 38.3], [15.1, 37], [15.1, 36.7], [14.3, 36.9], [12.5, 37.6]],
};
const LAKES = { ladoga: [[30.9, 60], [32.9, 60.2], [32.8, 61.2], [31.5, 61.7], [30.2, 61.2], [30.6, 60.5]] };
// shared borders (so neighbours meet exactly)
const B = {
  gerpol: [[18, 54.83], [17.9, 54.5], [17.4, 54], [17.3, 53.6], [16.9, 53.25], [16.3, 52.95], [15.85, 52.6], [15.9, 52.2], [16.4, 51.75], [17, 51.5], [17.8, 51.2], [18.2, 51], [18.6, 50.6], [18.95, 50.4], [18.85, 50.28], [18.6, 50.2], [18.35, 50.1], [18.35, 49.9]],
  gercze: [[18.35, 49.9], [17.7, 50.05], [17, 50.35], [16.7, 50.15], [16.3, 50.5], [15.8, 50.75], [15, 50.85], [14.8, 51], [14.3, 50.9], [13.5, 50.7], [12.9, 50.4], [12.3, 50.25], [12.1, 50.3], [12.5, 49.9], [12.6, 49.5], [13, 49.3], [13.5, 48.95], [13.8, 48.77]],
  geraut: [[13.8, 48.77], [13.5, 48.55], [12.9, 48.2], [13, 47.75], [13, 47.5], [12.2, 47.65], [11, 47.4], [10.5, 47.55], [10.2, 47.3], [9.6, 47.55]],
  autcze: [[13.8, 48.77], [14.7, 48.6], [15, 49], [16.1, 48.75], [16.95, 48.6]],
  czepol: [[18.35, 49.9], [18.8, 49.5], [19.2, 49.4], [19.7, 49.4], [20.2, 49.2], [21, 49.4], [22, 49.3], [22.6, 49.1], [23, 48.9], [24, 48.4], [24.5, 47.95]],
  polepr: [[18.75, 54], [18.95, 53.75], [19.5, 53.4], [20.3, 53.25], [21.5, 53.45], [22.4, 53.75], [22.8, 54.1], [22.7, 54.45]],
  polltu: [[22.7, 54.45], [23.4, 54.2], [23.95, 54], [24.6, 54.4], [24.7, 54.9], [25.4, 55.15], [26, 55.4], [26.6, 55.67]],
  frager: [[7.6, 47.6], [7.6, 48], [8.1, 48.95], [7.4, 49.15], [6.7, 49.2], [6.4, 49.45]],
  gerlow: [[6.4, 49.45], [6.5, 49.8], [6.15, 50.1], [6.1, 50.7], [6, 50.75], [6, 51], [6.2, 51.5], [6, 51.85], [6.8, 51.95], [7, 52.3], [7.05, 52.65], [7.2, 53.25]],
  czehun: [[24.5, 47.95], [23.5, 47.95], [22.9, 48], [22.15, 48.4], [21.4, 48.55], [20.3, 48.3], [19.6, 48.2], [18.85, 47.8], [17.9, 47.75], [17.1, 48], [16.95, 48.6]],
  finsov: [[32.3, 70], [31.8, 69.5], [28.5, 68.5], [29.9, 67.7], [29.9, 66], [30.1, 65.7], [29.7, 64.9], [30.6, 64.1], [30.5, 63.8], [31.6, 62.9], [31.2, 62.5], [32.3, 61.4], [31.2, 60.8], [30.6, 60.5], [30, 60.13]],
};
const rev = (a) => a.slice().reverse();
// countries: [key, colour, polygon]. Drawn in this order; each is clipped to the land.
const POLY = {
  ussr: [[26, 73], [58, 73], [58, 41.3], [41.5, 41.3], [41.5, 43], [28, 43], [26, 48]],
  tur: [[26, 40.7], [26.3, 40.9], [26.6, 41.3], [26.4, 41.7], [28, 42], [29.5, 42.5], [36, 42.5], [41.5, 41.5], [43.5, 41.1], [44.8, 39.7], [58, 39], [58, 35], [26, 35.5], [25.6, 40]],
  esp: [[-2, 44.5], [-10.5, 44.5], [-10.5, 35.5], [4.5, 35.5], [4.5, 41.5], [3.15, 42.45], [1.8, 42.45], [0.7, 42.7], [-1, 43], [-1.8, 43.4]],
  prt: [[-8.9, 41.9], [-8.1, 42], [-6.6, 41.9], [-6.2, 41.6], [-6.9, 41], [-6.8, 40.3], [-7, 39.7], [-7.5, 39.6], [-7, 39], [-7.2, 38.2], [-7.5, 37.5], [-7.4, 37.1], [-7.4, 36.5], [-10.4, 36.5], [-10.4, 41.9]],
  nor: [[3, 57.9], [7, 57.7], [9.5, 58.3], [11.1, 58.9], [14, 60], [15, 64], [18, 67], [22, 68.3], [27, 68.5], [30.5, 69.3], [30.9, 69.8], [30.9, 73], [3, 73]],
  swe: [[20.6, 69.05], [18.1, 68.5], [16.1, 67.5], [15.4, 66.5], [14.5, 66.1], [14.6, 65], [13.6, 64.5], [12.1, 63.5], [12.2, 62], [12.3, 61.3], [12.8, 61], [12.2, 60], [11.8, 59.6], [11.4, 59], [11.1, 58.95], [11, 58.9], [11, 55], [15, 54.9], [20, 56], [20, 60], [19.3, 61], [20, 63], [22.5, 64.6], [24.15, 65.8], [23.6, 66.5], [23.9, 67.5], [22, 68.5]],
  fin: [[24.15, 65.8], [23.6, 66.5], [23.9, 67.5], [22, 68.5], [20.6, 69.05], [24, 68.7], [26, 69.9], [28, 70.1], [28.9, 69.1], [30.8, 69.8], [31, 70.2], ...B.finsov, [28, 59.9], [23, 59.5], [20, 59.9], [19.5, 60.3], [20.5, 63.3], [22.5, 64.5]],
  est: [[28.2, 59.5], [27.5, 59], [27.5, 58], [27.4, 57.55], [26, 57.85], [25.3, 58.05], [24.3, 57.87], [23.8, 57.9], [21.5, 57.9], [21.5, 59.7], [28.2, 59.8]],
  lva: [[24.3, 57.87], [25.3, 58.05], [26, 57.85], [27.4, 57.55], [27.8, 57.2], [28.2, 56.2], [27.6, 55.8], [26.6, 55.67], [25, 56.3], [24, 56.3], [22.9, 56.4], [21.05, 56.07], [20.5, 56.1], [20.5, 57.9], [23.8, 57.9]],
  ltu: [[21.05, 56.07], [22.9, 56.4], [24, 56.3], [25, 56.3], [26.6, 55.67], ...rev(B.polltu), [22.6, 55.05], [21.3, 55.25], [20.9, 55.3], [20.5, 56.1]],
  hun: [[16.1, 46.85], [16.5, 47.4], [17.1, 47.7], [17.1, 48], [17.9, 47.75], [18.85, 47.8], [19.6, 48.2], [20.3, 48.3], [21.4, 48.55], [22.15, 48.4], [22.9, 48], [22, 47.4], [21.2, 46.4], [20.3, 46.15], [18.9, 45.9], [17.3, 45.95], [16.5, 46.5]],
  rom: [[22.9, 48], [23.5, 47.95], [24.5, 47.95], [25, 47.8], [25.6, 48.3], [26.4, 48.55], [27.5, 48.45], [28.5, 48.1], [29.2, 47.4], [29.6, 46.8], [30.1, 46.4], [30.3, 46.1], [30.5, 45], [29, 43.6], [28.5, 43.5], [27, 43.7], [25, 43.7], [23, 43.8], [22.7, 44.2], [22.5, 44.7], [21.4, 44.8], [21.5, 45.2], [20.6, 45.6], [20.3, 46.15], [21.2, 46.4], [22, 47.4]],
  yug: [[13.7, 46.5], [14.5, 46.4], [15, 46.6], [16, 46.65], [16.1, 46.85], [16.5, 46.5], [17.3, 45.95], [18.9, 45.9], [20.3, 46.15], [20.6, 45.6], [21.5, 45.2], [21.4, 44.8], [22.5, 44.7], [22.7, 44.2], [22.4, 43.8], [23, 43.2], [22.4, 42.3], [23, 41.35], [22, 41.15], [20.8, 40.9], [20.5, 41.3], [20.6, 42], [19.6, 42.6], [19.4, 41.9], [18.5, 41.8], [15.5, 43], [14.3, 44.6], [14.5, 45.25], [14.4, 45.5], [14.1, 45.9], [14, 46.3]],
  bul: [[22.7, 44.2], [23, 43.8], [25, 43.7], [27, 43.7], [28.5, 43.5], [28.7, 42.5], [28, 42], [26.4, 41.7], [26, 41.3], [25, 41.2], [24, 41.5], [23, 41.35], [22.4, 42.3], [23, 43.2], [22.4, 43.8]],
  gre: [[19.3, 39.9], [20, 39.7], [20.8, 40.9], [22, 41.15], [23, 41.35], [24, 41.5], [25, 41.2], [26, 41.3], [26.4, 41.7], [26.6, 41.3], [26.3, 40.9], [26, 40.7], [25.5, 40], [26, 35.5], [19.3, 35.5]],
  alb: [[19.4, 41.9], [19.6, 42.6], [20.6, 42], [20.5, 41.3], [20.8, 40.9], [20, 39.7], [19.3, 39.9], [18.9, 41]],
  ita: [[7.5, 43.8], [7.7, 44.15], [6.9, 44.4], [7, 45.1], [6.8, 45.8], [7, 45.9], [7.9, 45.95], [8.4, 46.3], [9, 45.85], [9.3, 46.4], [10.4, 46.5], [10.45, 46.85], [11, 46.8], [12.1, 47], [12.4, 46.7], [13.7, 46.5], [14, 46.3], [14.1, 45.9], [14.4, 45.5], [14.5, 45.25], [14.2, 44.5], [13.5, 44.5], [16.5, 42.3], [19, 40.5], [19, 39], [16, 36], [11, 36], [7.5, 38], [7.8, 41.25], [9.9, 41.25], [9.9, 43.2], [7.5, 43.5]],
  che: [[6.1, 46.2], [6.1, 46.4], [6.9, 47.3], [7, 47.45], [7.6, 47.6], [8.6, 47.75], [9.6, 47.55], [9.55, 47.3], [9.6, 47.05], [10.45, 46.85], [10.4, 46.5], [9.3, 46.4], [9, 45.85], [8.4, 46.3], [7.9, 45.95], [7, 45.9], [6.8, 46.4]],
  fra: [[-1.8, 43.4], [-1, 43], [0.7, 42.7], [1.8, 42.45], [3.15, 42.45], [3.5, 42], [7.5, 43], [7.5, 43.8], [7.7, 44.15], [6.9, 44.4], [7, 45.1], [6.8, 45.8], [7, 45.9], [6.8, 46.4], [6.1, 46.2], [6.1, 46.4], [6.9, 47.3], [7, 47.45], ...B.frager, [5.8, 49.55], [4.9, 49.8], [4.8, 50.15], [4.2, 49.97], [4.1, 50.3], [3.3, 50.5], [2.55, 51.1], [2, 51.3], [-2, 50.2], [-6, 48.8], [-5.5, 47], [-2.5, 45], [-2.3, 43.5]],
  cors: [[8.2, 43.2], [9.8, 43.2], [9.8, 41.3], [8.2, 41.3]],
  bel: [[2.55, 51.1], [3.3, 50.5], [4.1, 50.3], [4.2, 49.97], [4.8, 50.15], [4.9, 49.8], [5.8, 49.55], [5.75, 50], [6.15, 50.1], [6.1, 50.7], [5.7, 50.8], [5.85, 51.15], [5, 51.45], [4.3, 51.35], [3.4, 51.35], [3, 51.5], [2.3, 51.3]],
  lux: [[5.8, 49.55], [6.4, 49.45], [6.5, 49.8], [6.15, 50.1], [5.75, 50]],
  nld: [[3.4, 51.35], [4.3, 51.35], [5, 51.45], [5.85, 51.15], [5.7, 50.8], [6.1, 50.7], [6, 50.75], [6, 51], [6.2, 51.5], [6, 51.85], [6.8, 51.95], [7, 52.3], [7.05, 52.65], [7.2, 53.25], [7, 53.8], [4.5, 53.5], [3, 51.8]],
  pol: [[18, 55], [18.7, 55], [18.5, 54.45], [18.35, 54.25], ...B.polepr, ...B.polltu, [27.6, 55.8], [28.2, 55.6], [27.9, 54.9], [27.3, 54.3], [27, 53.8], [26.6, 53.3], [27.3, 52.6], [27.8, 52.1], [27.3, 51.5], [27, 50.7], [26.4, 50.2], [26.2, 49.5], [26.4, 48.55], [25.6, 48.3], [25, 47.8], ...rev(B.czepol), ...rev(B.gerpol)],
  dan: [[18.5, 54.45], [18.35, 54.25], [18.75, 54], [19.2, 54.05], [19.6, 54.4], [19.3, 54.6], [18.8, 54.6]],
  epr: [[19.6, 54.4], [19.2, 54.05], ...B.polepr, [22.6, 55.05], [21.3, 55.25], [20.9, 55.4], [19.5, 55.3], [19.3, 54.6]],
  ger: [[8.3, 54.9], [9.5, 54.8], [10, 55], [14.5, 55], [18, 55], ...B.gerpol, ...B.gercze.slice(1), ...B.geraut.slice(1), [8.6, 47.75], ...B.frager, ...B.gerlow.slice(1), [6.9, 53.6], [6.5, 54], [8, 55]],
  aut: [...rev(B.geraut), ...B.autcze.slice(1), [17.1, 48.1], [17.1, 47.7], [16.5, 47.4], [16.1, 46.85], [16, 46.65], [15, 46.6], [14.5, 46.4], [13.7, 46.5], [12.4, 46.7], [12.1, 47], [11, 46.8], [10.45, 46.85], [9.6, 47.05], [9.55, 47.3]],
  cze: [...rev(B.gercze), ...B.czepol.slice(1), ...B.czehun.slice(1), ...rev(B.autcze).slice(1)],
  dnk: [[7.5, 54.95], [8.3, 54.9], [9.5, 54.8], [10, 54.8], [11, 54.62], [12.3, 54.55], [12.75, 55.5], [12.62, 56.03], [12.2, 56.4], [11.3, 57.3], [10.8, 58], [7.5, 57.5]],
  eire: [[-11, 51], [-5.9, 51], [-5.9, 56], [-11, 56]],
  nire: [[-8.2, 54.45], [-7.3, 54.1], [-6.6, 54.05], [-6.1, 54.05], [-5.3, 54], [-5.2, 55.4], [-7.3, 55.5], [-7.4, 55], [-8, 54.7]],
  gbr: [[-6.2, 49.9], [-2, 50.3], [1, 50.6], [1.6, 51.05], [2.2, 51.6], [2.5, 53], [0, 61], [-9, 61], [-9, 56.2], [-5.9, 55.2], [-5.4, 54.5], [-5.4, 53], [-5.75, 51.5]],
  // overlays (clipped to a parent country)
  rhl: [[5, 47.4], [8.4, 47.4], [9.1, 49], [9, 50], [8.4, 50.4], [7.7, 51], [7.5, 51.4], [7.3, 51.95], [5, 52.2]],
  core: [[13, 49.9], [13.7, 50.25], [14.5, 50.45], [15.4, 50.4], [16.1, 50.1], [16.5, 49.8], [17.2, 49.75], [17.9, 49.7], [18.3, 49.95], [26, 50.5], [26, 47], [17, 47.5], [16.9, 48.9], [16.3, 49], [15.6, 49.2], [14.6, 49], [13.9, 49.15], [13.3, 49.5]],
  bom: [[11, 51.6], [18.9, 51.6], [18.5, 49.5], [18.1, 49.1], [17.6, 48.85], [16.95, 48.6], [16.9, 47.5], [11, 47.5]],
  pole: [[22, 53.6], [21.9, 53.1], [22, 52.7], [22.8, 52.35], [23.65, 52.1], [23.6, 51.5], [24, 50.8], [24, 50.45], [23.2, 50.3], [22.8, 49.8], [22.6, 49.1], [22.6, 47], [30, 47], [30, 57], [24.5, 57], [23.6, 54.05], [22.9, 53.78]],
};
const ORDER = ['ussr', 'tur', 'esp', 'prt', 'nor', 'swe', 'fin', 'est', 'lva', 'ltu', 'hun', 'rom', 'yug', 'bul', 'gre', 'alb', 'ita', 'che', 'fra', 'cors', 'bel', 'lux', 'nld', 'pol', 'dan', 'epr', 'ger', 'aut', 'cze', 'dnk', 'eire', 'nire', 'gbr'];
const NEUTRAL = C.land;
const BASECOL = { ussr: C.brick, ger: C.slate, epr: C.slate, fra: C.blue, cors: C.blue, gbr: C.dusk, nire: C.dusk, pol: C.gold, cze: C.olive, aut: C.rose, fin: C.ice, ita: '#8D9682', dan: '#E9DFC9' };
const CITY = { berlin: [13.4, 52.5], london: [-0.1, 51.5], paris: [2.35, 48.85], warsaw: [21, 52.2], moscow: [37.6, 55.75], vienna: [16.4, 48.2], prague: [14.4, 50.1], munich: [11.6, 48.1], rome: [12.5, 41.9], danzig: [18.65, 54.35], helsinki: [25, 60.2], leningrad: [30.3, 59.9], gleiwitz: [18.7, 50.3], brest: [23.7, 52.1], cologne: [6.95, 50.95], hamburg: [10, 53.55] };
const LABELPOS = { ger: [10.6, 51.6, 'GERMANY'], fra: [2.4, 46.9, 'FRANCE'], gbr: [-1.6, 52.9, 'BRITAIN'], pol: [21.3, 52.0, 'POLAND'], ussr: [33.5, 54.5, 'SOVIET UNION'], ita: [12.2, 43.6, 'ITALY'], aut: [14.3, 47.45, 'AUSTRIA'], cze: [16.2, 49.55, 'CZECHOSLOVAKIA'], fin: [26.5, 63.0, 'FINLAND'], est: [25.6, 58.75, 'ESTONIA'], lva: [25.2, 56.95, 'LATVIA'], ltu: [23.6, 55.45, 'LITHUANIA'], rom: [25.2, 45.9, 'ROMANIA'], hun: [19.2, 47.1, 'HUNGARY'], esp: [-3.8, 40.3, 'SPAIN'], swe: [15.2, 60.5, 'SWEDEN'], nor: [8.8, 61.0, 'NORWAY'], bel: [4.5, 50.75, 'BELG.'], nld: [5.3, 52.3, 'NETH.'], che: [8.1, 46.8, 'SWITZ.'], yug: [19.5, 44.2, 'YUGOSLAVIA'], dnk: [9.3, 56.1, 'DENMARK'], tur: [32, 39.5, 'TURKEY'], epr: [21.0, 54.35, 'E. PRUSSIA'] };

// wobble: displace every point by a smooth noise field so lines look hand-drawn; shared borders stay shared
const wob = (p) => { const x = WX(p[0]), y = WY(p[1]); return [x + NZ.n2(x * 0.9 + 3.1, y * 0.9) * 0.085 + NZ.n2(x * 3.3, y * 3.3 + 7) * 0.03, y + NZ.n2(x * 0.9 - 5.7, y * 0.9 + 2.2) * 0.085 + NZ.n2(x * 3.3 + 9, y * 3.3) * 0.03]; };
const dense = (poly, closed = true) => { const out = [], n = poly.length; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = poly[i], b = poly[(i + 1) % n], d = Math.hypot(b[0] - a[0], (b[1] - a[1]) * 1.6), k = Math.max(1, Math.round(d / 0.3)); for (let j = 0; j < k; j++) out.push([a[0] + (b[0] - a[0]) * j / k, a[1] + (b[1] - a[1]) * j / k]); } if (!closed) out.push(poly[n - 1]); return out; };
const area = (pts) => { let s = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; } return s; };
const toPath = (poly, orient) => { let pts = dense(poly).map(wob); if (orient && area(pts) < 0) pts.reverse(); const p = new Path2D(); pts.forEach((q, i) => (i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1]))); p.closePath(); return p; };
let MAPP = null;
const mapPaths = () => {
  if (MAPP) return MAPP;
  const land = new Path2D(), coast = {}; for (const k in COAST) { coast[k] = toPath(COAST[k], true); land.addPath(coast[k]); }
  const P = {}; for (const k in POLY) P[k] = toPath(POLY[k], true);
  const lakes = new Path2D(); for (const k in LAKES) lakes.addPath(toPath(LAKES[k], true));
  // "everything except the core" for the Sudeten rim (even-odd with a big box)
  const rim = new Path2D(); rim.rect(-30, -140, 120, 140); rim.addPath(P.core);
  MAPP = { land, coast, P, lakes, rim }; return MAPP;
};
// camera: {lon, lat, z} z = pixels per degree of longitude
const camMix = (a, b, t) => ({ lon: lerp(a.lon, b.lon, t), lat: lerp(a.lat, b.lat, t), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), t)) });
const proj = (cam, lon, lat) => [VW / 2 + (WX(lon) - WX(cam.lon)) * cam.z, VH / 2 + (WY(lat) - WY(cam.lat)) * cam.z];
const CAM = {
  eu: { lon: 12.5, lat: 52.3, z: 33 }, euw: { lon: 8, lat: 51, z: 40 }, central: { lon: 13.5, lat: 50.6, z: 70 }, rhine: { lon: 8.2, lat: 50.2, z: 150 }, west: { lon: 5.5, lat: 50, z: 105 },
  austria: { lon: 13.4, lat: 48.6, z: 118 }, cz: { lon: 15.8, lat: 49.8, z: 128 }, poland: { lon: 20.5, lat: 52.1, z: 96 }, east: { lon: 24, lat: 54.5, z: 52 }, pact: { lon: 25, lat: 55.5, z: 44 },
  fin: { lon: 25.5, lat: 63.6, z: 46 }, karelia: { lon: 28.6, lat: 61.2, z: 120 }, north: { lon: 22, lat: 58.5, z: 36 },
};
// hatch pattern (diagonal lines) for occupied / demilitarised zones, in screen space
const hatchPat = (ctx, col, gap = 16, lw = 5) => { const key = 'hat' + col + gap + lw; const cv = cached(key, gap, gap, (c) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'square'; c.beginPath(); c.moveTo(-gap, gap); c.lineTo(gap, -gap); c.moveTo(0, gap); c.lineTo(gap, 0); c.moveTo(0, 2 * gap); c.lineTo(2 * gap, 0); c.stroke(); }); return ctx.createPattern(cv, 'repeat'); };

// drawMap(ctx, cam, st, t)
// st.col: {key: colour} overrides; st.over: list of overlay fills {k: 'rhl'|'sud'|'bom'|'slo'|'polw'|'pole'|country key, col, hatch, p (0..1 reveal), from:[lon,lat]}
// st.labels: list of keys or [lon,lat,text,size]; st.cities: list of city keys; st.dim: true to wash the map out a little
function drawMap(ctx, cam, st = {}, t = 0) {
  const M = mapPaths(), z = cam.z, ox = VW / 2 - WX(cam.lon) * z, oy = VH / 2 - WY(cam.lat) * z;
  ctx.save();
  ctx.fillStyle = C.sea; ctx.fillRect(0, 0, VW, VH);
  // drifting wave ticks
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  const rw = H.rng(77); for (let i = 0; i < 90; i++) { const lon = -14 + rw() * 58, lat = 34 + rw() * 38, [x, y] = proj(cam, lon, lat); if (x < -40 || x > VW + 40 || y < -20 || y > VH + 20) continue; const dx = Math.sin(t * 1.1 + i) * 9 + ((t * 5 + i * 13) % 40) - 20; ctx.beginPath(); ctx.moveTo(x - 16 + dx, y); ctx.quadraticCurveTo(x - 8 + dx, y - 7, x + dx, y); ctx.quadraticCurveTo(x + 8 + dx, y + 7, x + 16 + dx, y); ctx.stroke(); }
  ctx.restore();
  ctx.setTransform(ctx.getTransform().multiply(new DOMMatrix([z, 0, 0, z, ox, oy])));
  const px = 1 / z;
  // coast: shallow-water halo, ink line, land fill
  ctx.lineJoin = 'round';
  ctx.strokeStyle = C.seaL; ctx.lineWidth = 26 * px; ctx.stroke(M.land);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 12 * px; ctx.stroke(M.land);
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6.5 * px; ctx.stroke(M.land);
  ctx.fillStyle = NEUTRAL; ctx.fill(M.land);
  ctx.save(); ctx.clip(M.land);
  const col = Object.assign({}, BASECOL, st.col || {});
  for (const k of ORDER) {
    ctx.fillStyle = col[k] || NEUTRAL; ctx.fill(M.P[k]);
    ctx.strokeStyle = 'rgba(42,42,42,0.55)'; ctx.lineWidth = 2.6 * px; ctx.stroke(M.P[k]);
  }
  // overlays
  for (const o of st.over || []) {
    if (o.p != null && o.p <= 0) continue;
    ctx.save();
    const k = o.k;
    if (k === 'rhl') { ctx.clip(M.P.ger); ctx.clip(M.P.rhl); }
    else if (k === 'sud') { ctx.clip(M.P.cze); ctx.clip(M.rim, 'evenodd'); }
    else if (k === 'bom') { ctx.clip(M.P.cze); ctx.clip(M.P.bom); }
    else if (k === 'slo') { ctx.clip(M.P.cze); const r = new Path2D(); r.rect(-30, -140, 120, 140); r.addPath(M.P.bom); ctx.clip(r, 'evenodd'); }
    else if (k === 'polw') { ctx.clip(M.P.pol); const r = new Path2D(); r.rect(-30, -140, 120, 140); r.addPath(M.P.pole); ctx.clip(r, 'evenodd'); }
    else if (k === 'pole') { ctx.clip(M.P.pol); ctx.clip(M.P.pole); }
    else { if (o.parent) ctx.clip(M.P[o.parent]); ctx.clip(M.P[k]); }
    if (o.p != null && o.p < 1 && o.from) { const c = new Path2D(); c.arc(WX(o.from[0]), WY(o.from[1]), (o.r || 14) * eio(o.p), 0, TAU); ctx.clip(c); }
    else if (o.a != null) ctx.globalAlpha = o.a;
    ctx.fillStyle = o.col; ctx.fillRect(-30, -140, 120, 140);
    if (o.hatch) { ctx.save(); ctx.setTransform(ctx.canvas.width / VW, 0, 0, ctx.canvas.height / VH, 0, 0); ctx.fillStyle = hatchPat(ctx, o.hatch); ctx.fillRect(0, 0, VW, VH); ctx.restore(); }
    ctx.restore();
  }
  // re-ink the main borders over the overlays
  for (const k of st.ink || ['ger', 'pol', 'cze', 'aut', 'fra', 'epr', 'fin']) { ctx.strokeStyle = 'rgba(42,42,42,0.6)'; ctx.lineWidth = 2.6 * px; ctx.stroke(M.P[k]); }
  for (const l of st.lines || []) { ctx.save(); if (l.clip) ctx.clip(M.P[l.clip]); ctx.strokeStyle = l.col || C.ink; ctx.lineWidth = (l.w || 5) * px; if (l.dash) ctx.setLineDash(l.dash.map((d) => d * px)); ctx.lineCap = 'round'; ctx.beginPath(); const pts = dense(l.pts, false).map(wob), n = Math.max(2, Math.ceil(pts.length * (l.p == null ? 1 : l.p))); pts.slice(0, n).forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = C.sea; ctx.fill(M.lakes); ctx.strokeStyle = C.ink; ctx.lineWidth = 3 * px; ctx.stroke(M.lakes);
  ctx.restore();
  ctx.restore();
  if (st.dim) { ctx.fillStyle = H.rgba(C.paper, st.dim === true ? 0.45 : st.dim); ctx.fillRect(0, 0, VW, VH); }
  // cloud shadows drifting over the map (screen space)
  { const r = H.rng(303); ctx.save(); for (let i = 0; i < 6; i++) { const sp = 40 + r() * 40, w = 300 + r() * 320, y = r() * VH, x = VW + 500 - ((r() * (VW + 1000) + t * sp) % (VW + 1000)); ctx.fillStyle = 'rgba(52,62,74,0.08)'; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.34, 0, 0, TAU); ctx.ellipse(x + w * 0.55, y - w * 0.12, w * 0.6, w * 0.26, 0, 0, TAU); ctx.ellipse(x - w * 0.5, y + w * 0.08, w * 0.55, w * 0.22, 0, 0, TAU); ctx.fill(); } ctx.restore(); }
  // labels + cities in screen space. v2: every label is measured; a label that would sit on a city marker, a city name,
  // another label or the frame edge is nudged to the nearest free spot (or dropped if there is none).
  const ls = clamp(Math.sqrt(z / 60), 0.75, 1.7), boxes = [], LM = 105;
  const hit = (b) => boxes.some((q) => b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]);
  const cityDraw = [];
  for (const cdef of st.cities || []) {
    const k = typeof cdef === 'string' ? cdef : cdef[0], nm = typeof cdef === 'string' ? k[0].toUpperCase() + k.slice(1) : cdef[1]; let side = (typeof cdef !== 'string' && cdef[2]) || 1;
    const [x, y] = proj(cam, CITY[k][0], CITY[k][1]), w = tw(ctx, nm, 30 * ls, F.hand);
    if (side > 0 && x + 16 * ls + w > VW - LM) side = -1; if (side < 0 && x - 16 * ls - w < LM) side = 1;
    boxes.push([x - 12 * ls, y - 12 * ls, x + 12 * ls, y + 12 * ls]); boxes.push(side > 0 ? [x + 12 * ls, y - 20 * ls, x + 20 * ls + w, y + 18 * ls] : [x - 20 * ls - w, y - 20 * ls, x - 12 * ls, y + 18 * ls]);
    cityDraw.push([x, y, nm, side]);
  }
  for (const b of st.keep || []) boxes.push(b);
  for (const l of st.labels || []) {
    const d = typeof l === 'string' ? LABELPOS[l] : l; if (!d) throw new Error('label ' + l);
    let [x, y] = proj(cam, d[0], d[1]); const size = (d[3] || 34) * ls, dark = d[4];
    ctx.save(); font(ctx, F.fell, size); ctx.letterSpacing = size * 0.18 + 'px'; const w = ctx.measureText(d[2]).width + size * 0.3, hh = size * 0.62; ctx.restore();
    if (x < -w * 0.2 || x > VW + w * 0.2 || y < -hh || y > VH + hh) continue;
    x = clamp(x, LM + w / 2, VW - LM - w / 2); y = clamp(y, LM + hh + 70, VH - LM - hh);
    let ok = false, bx = x, by = y;
    for (const [ox, oy] of [[0, 0], [0, -1], [0, 1], [0, -2], [0, 2], [-0.5, -1], [0.5, 1], [0.5, -1], [-0.5, 1], [0, -3], [0, 3], [-1, 0], [1, 0]]) { bx = clamp(x + ox * w * 0.5, LM + w / 2, VW - LM - w / 2); by = clamp(y + oy * hh * 1.5, LM + hh, VH - LM - hh); if (!hit([bx - w / 2, by - hh, bx + w / 2, by + hh])) { ok = true; break; } }
    if (!ok) continue; boxes.push([bx - w / 2, by - hh, bx + w / 2, by + hh]);
    txt(ctx, d[2], bx, by, size, { f: F.fell, ls: size * 0.18, c: dark ? C.white : C.ink, st: dark ? 'rgba(42,42,42,0.55)' : 'rgba(234,223,200,0.75)', sw: size * 0.22 });
  }
  for (const [x, y, nm, side] of cityDraw) {
    const pu = 1 + 0.12 * Math.sin(t * 3 + x * 0.01); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(x, y, 9 * ls * pu, 0, TAU); ctx.fill(); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, 4 * ls, 0, TAU); ctx.fill();
    txt(ctx, nm, x + side * 16 * ls, y - 2, 30 * ls, { f: F.hand, al: side > 0 ? 'left' : 'right', c: C.ink, st: 'rgba(234,223,200,0.8)', sw: 7 });
  }
}
const LABEL_DARK = (k) => { const d = LABELPOS[k]; return [d[0], d[1], d[2], d[3], true]; };
// bold map arrow in screen space along lon/lat control points (quadratic through 3 points), p = 0..1 grown
function mapArrow(ctx, cam, pts, p, col, w = 34) {
  if (p <= 0) return; const P = pts.map((q) => proj(cam, q[0], q[1]));
  const at = (u) => { if (P.length === 2) return [lerp(P[0][0], P[1][0], u), lerp(P[0][1], P[1][1], u)]; const m = 1 - u; return [m * m * P[0][0] + 2 * m * u * P[1][0] + u * u * P[2][0], m * m * P[0][1] + 2 * m * u * P[1][1] + u * u * P[2][1]]; };
  const pe = eout(clamp(p)), N = 28, line = []; for (let i = 0; i <= N; i++) line.push(at(pe * i / N));
  const a = line[N], b = line[N - 2], ang = Math.atan2(a[1] - b[1], a[0] - b[0]), hl = w * 1.5;
  const shaft = (lw, c) => { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.lineCap = 'butt'; ctx.lineJoin = 'round'; ctx.beginPath(); line.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.stroke(); };
  const head = (grow, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(a[0] + Math.cos(ang) * (hl + grow), a[1] + Math.sin(ang) * (hl + grow)); ctx.lineTo(a[0] + Math.cos(ang + 1.95) * (w * 1.15 + grow), a[1] + Math.sin(ang + 1.95) * (w * 1.15 + grow)); ctx.lineTo(a[0] + Math.cos(ang - 1.95) * (w * 1.15 + grow), a[1] + Math.sin(ang - 1.95) * (w * 1.15 + grow)); ctx.closePath(); ctx.fill(); };
  const pulse = 2 + Math.sin(NOW * 5) * 3;
  ctx.save(); shaft(w + 12, C.ink); head(8 + pulse, C.ink); shaft(w, col); head(pulse, col);
  if (pe > 0.2) { ctx.strokeStyle = 'rgba(255,255,255,0.42)'; ctx.lineWidth = Math.max(4, w * 0.16); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const n = Math.max(2, Math.round(Math.hypot(line[N][0] - line[0][0], line[N][1] - line[0][1]) / 70));
    for (let j = 0; j < n; j++) { const u = ((j + (NOW * 1.6) % 1) / n) * pe, q = at(u), q2 = at(Math.min(pe, u + 0.01)), an = Math.atan2(q2[1] - q[1], q2[0] - q[0]), c = w * 0.3; if (u > pe * 0.94) continue; ctx.beginPath(); ctx.moveTo(q[0] + Math.cos(an + 2.5) * c, q[1] + Math.sin(an + 2.5) * c); ctx.lineTo(q[0], q[1]); ctx.lineTo(q[0] + Math.cos(an - 2.5) * c, q[1] + Math.sin(an - 2.5) * c); ctx.stroke(); } }
  ctx.restore();
}
// a wargame counter (unit block) at lon/lat
function counter(ctx, cam, lon, lat, col, s = 1, kind = 'inf', a = 1) {
  const [x, y0] = proj(cam, lon, lat), w = 62 * s, h = 46 * s, hop = Math.abs(Math.sin(NOW * 4.2 + lon * 5.1 + lat * 3.3)), y = y0 - hop * 6 * s; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(Math.sin(NOW * 4.2 + lon * 5.1 + lat * 3.3) * 0.035);
  ctx.fillStyle = 'rgba(42,42,42,0.3)'; rr(ctx, -w / 2 + 5, -h / 2 + 6, w, h, 6); ctx.fill();
  ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 5 * s; rr(ctx, -w / 2, -h / 2, w, h, 6); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = C.white; ctx.lineWidth = 4 * s; ctx.beginPath();
  if (kind === 'inf') { ctx.moveTo(-w * 0.3, -h * 0.28); ctx.lineTo(w * 0.3, h * 0.28); ctx.moveTo(w * 0.3, -h * 0.28); ctx.lineTo(-w * 0.3, h * 0.28); }
  else { ctx.ellipse(0, 0, w * 0.28, h * 0.2, 0, 0, TAU); }
  ctx.stroke(); ctx.restore();
}

// =====================================================================================================
// CHARACTERS: flat cartoon people. Round heads, dot eyes, big mouths, country-coloured outfits, ink outline.
const OUT = 7; // outline width at s = 1
let SCENE_INV = null;
const CAST = {
  hit: { outfit: '#6E6657', trim: C.ink, hair: 'side', hairCol: '#2b2622', stache: 'tooth', name: 'HITLER', tie: C.ink },
  cha: { outfit: '#3E4347', trim: C.white, hair: 'grey', hairCol: '#B9B4A8', stache: 'bushy', stacheCol: '#8f8a80', name: 'CHAMBERLAIN', collar: true, tie: '#2A2A2A' },
  dal: { outfit: C.blue, trim: C.white, hair: 'none', stache: 'thin', name: 'FRANCE', tie: C.red, hat: 'beret', hatCol: '#3f5a73' },
  bri: { outfit: C.dusk, trim: C.white, hair: 'none', stache: 'thin', hat: 'bowler', hatCol: C.ink, name: 'BRITAIN', tie: '#3E4347' },
  sta: { outfit: '#8B7B55', trim: '#6f6243', hair: 'thick', hairCol: '#2b2622', stache: 'big', name: 'STALIN', buttons: true },
  mus: { outfit: '#3C3F3A', trim: C.gold, hair: 'bald', name: 'MUSSOLINI', sash: C.gold, jaw: 1 },
  chu: { outfit: '#4B4F58', trim: C.white, hair: 'none', hat: 'homburg', hatCol: '#2f3136', name: 'CHURCHILL', bow: C.dusk, fat: 1.12 },
  mol: { outfit: '#5B5148', trim: C.white, hair: 'slick', hairCol: '#3a332c', stache: 'thin', glasses: true, name: 'MOLOTOV', tie: C.brick },
  rib: { outfit: C.slate, trim: C.white, hair: 'slick', hairCol: '#c9b98a', name: 'RIBBENTROP', tie: C.ink },
  gen: { outfit: C.slate, trim: '#32404d', hair: 'none', hat: 'cap', hatCol: C.slate, buttons: true, name: 'GENERAL' },
  gsol: { outfit: C.slate, trim: '#32404d', hair: 'none', hat: 'helmet', hatCol: '#3d4b58' },
  psol: { outfit: '#8E8558', trim: '#6f6843', hair: 'none', hat: 'rog', hatCol: '#7d7550', name: 'POLAND' },
  fsol: { outfit: C.white, trim: '#d9d2c2', hair: 'none', hat: 'fur', hatCol: '#cfc8b8', name: 'FINLAND' },
  ssol: { outfit: '#7A7350', trim: '#5e5940', hair: 'none', hat: 'ush', hatCol: '#6a6447' },
  fsolF: { outfit: C.blue, trim: '#5f7c93', hair: 'none', hat: 'helmet', hatCol: '#5f7c93' },
  bsol: { outfit: '#8A8358', trim: '#6f6843', hair: 'none', hat: 'tin', hatCol: '#7d7550' },
  cze: { outfit: C.olive, trim: C.white, hair: 'slick', hairCol: '#5a4e40', glasses: true, name: 'CZECHOSLOVAKIA', tie: C.ink },
  lord: { outfit: '#2f3136', trim: C.white, hair: 'none', hat: 'top', hatCol: C.ink, monocle: true, stache: 'thin', name: 'LORD LOTHIAN', bow: C.white },
  min: { outfit: '#4d4a45', trim: C.white, hair: 'bald', glasses: true, name: 'AIR MINISTER', tie: C.dusk },
  mp: { outfit: '#6b5d4a', trim: C.white, hair: 'side', hairCol: '#6a5a44', stache: 'thin', name: 'AN M.P.', tie: C.olive },
  adm: { outfit: '#2f3b4d', trim: C.gold, hair: 'none', hat: 'cap', hatCol: C.white, buttons: true, name: 'THE ADMIRAL' },
  civ: { outfit: '#8a7f6c', trim: C.white, hair: 'side', hairCol: '#5a4e40' },
  civ2: { outfit: '#7b6a63', trim: C.white, hair: 'bob', hairCol: '#6a4f3a' },
  kid: { outfit: '#8FA07A', trim: C.white, hair: 'side', hairCol: '#7a5a3a', kid: true },
  kid2: { outfit: C.duskL, trim: C.white, hair: 'bob', hairCol: '#4a3a2c', kid: true },
};
const ARM = { down: 0.12, hip: 0.5, out: 1.25, up: 2.75, wave: 2.4, point: 1.55, fwd: 1.0, shrug: 1.0, low: 0.35, cheer: 2.95 };
function person(ctx, x, y, s, o = {}, t = 0) {
  const who = typeof o.who === 'string' ? CAST[o.who] : {}; o = Object.assign({}, who, o);
  const dir = o.dir || 1, fat = o.fat || 1, kid = o.kid ? 0.8 : 1; s *= kid;
  // v2 idle system: nobody is a paper doll. live = 0 switches it off (thumbnail).
  const live = o.bob === 0 || o.still ? 0 : 1, sd = x * 0.013 + (o.seed || 0), talking = !!o.talk && live;
  const bob = live * (o.bob == null ? 1 : o.bob) * (Math.sin(t * 2.2 + x * 0.01) * 4 + (talking ? Math.sin(t * 7.3 + sd) * 2.5 : 0)), lw = OUT;
  const sway = live * (Math.sin(t * 0.9 + sd * 3) * 0.013 + Math.sin(t * 0.37 + sd * 7) * 0.012 + (o.walk ? Math.sin(t * 9 + x * 0.02) * 0.02 : 0));
  // pose changes: every ~2.7 s the weight shifts, an arm moves, the eyes glance somewhere else
  const pstep = (k, rate = 0.37) => { const ph = t * rate + sd * 9 + k * 3.7, n = Math.floor(ph), f = eio(clamp((ph - n) * 3.5)), rn = (i) => Math.sin(i * 12.9898 + sd * 78.233 + k * 37.7) * 43758.5453 % 1; return live * lerp(rn(n), rn(n + 1), f); };
  const gest = (k) => pstep(k + 1) * 0.16 + live * (Math.sin(t * 1.3 + sd * 5 + k) * 0.05 + (talking ? Math.sin(t * 4.7 + sd + k * 2) * 0.13 + Math.sin(t * 2.9 + k) * 0.09 : 0));
  const headTurn = live * (Math.sin(t * 0.53 + sd * 11) * 5 + Math.sin(t * 1.9 + sd) * 1.5), nod = live * (Math.sin(t * 0.8 + sd * 4) * 0.035 + (talking ? Math.sin(t * 6.1 + sd) * 0.03 : 0));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(sway + pstep(0) * 0.022); if (o.rot) ctx.rotate(o.rot); if (o.lean) ctx.transform(1, 0, o.lean, 1, 0, 0);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = C.ink; ctx.lineWidth = lw;
  const skin = o.skin || C.skin, outfit = o.outfit || C.grey;
  // shadow
  if (!o.noShadow) { ctx.fillStyle = 'rgba(42,42,42,0.16)'; ctx.beginPath(); ctx.ellipse(0, 4, 92 * fat, 14, 0, 0, TAU); ctx.fill(); }
  // legs + shoes
  const step = o.walk ? Math.sin(t * 9 + x * 0.02) * 12 : 0;
  ctx.fillStyle = o.legs || '#3a3a3a';
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.roundRect(sx * 34 - 17, -62, 34, 56 - (sx * step > 0 ? 8 : 0), 8); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(sx * 34 + dir * 8, -4 - (sx * step > 0 ? 8 : 0), 27, 13, 0, 0, TAU); ctx.fillStyle = o.shoes || C.ink; ctx.fill(); ctx.fillStyle = o.legs || '#3a3a3a'; }
  ctx.translate(0, bob);
  // arms behind the body come first? draw both arms after the body so hands show; keep order: far arm, body, near arm
  const armAng = (a) => (typeof a === 'number' ? a : ARM[a || 'down']);
  const aL = armAng(o.armL) + (o.waveL ? Math.sin(t * 9) * 0.25 : 0) + gest(0), aR = armAng(o.armR) + (o.waveR ? Math.sin(t * 9 + 1) * 0.25 : 0) + gest(1.7);
  const hands = {};
  const arm = (side, a) => { const sx = side * 66 * fat, sy = -186, L = 104, ex = sx + side * Math.sin(a) * L, ey = sy + Math.cos(a) * L, mx = sx + side * Math.sin(a * 0.7) * L * 0.55 + side * 10, my = sy + Math.cos(a * 0.7) * L * 0.55;
    ctx.strokeStyle = C.ink; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
    ctx.strokeStyle = outfit; ctx.lineWidth = 34 - lw * 2; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
    ctx.strokeStyle = C.ink; ctx.lineWidth = lw; ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(ex, ey, 19, 0, TAU); ctx.fill(); ctx.stroke(); hands[side < 0 ? 'L' : 'R'] = [ex, ey]; };
  arm(-dir, dir > 0 ? aL : aR);
  // body
  ctx.fillStyle = outfit; ctx.strokeStyle = C.ink; ctx.lineWidth = lw; ctx.beginPath(); const bw = 76 * fat;
  ctx.moveTo(-bw + 12, -206); ctx.quadraticCurveTo(0, -222, bw - 12, -206); ctx.quadraticCurveTo(bw + 14, -130, bw + 4, -58); ctx.quadraticCurveTo(0, -40, -bw - 4, -58); ctx.quadraticCurveTo(-bw - 14, -130, -bw + 12, -206); ctx.closePath(); ctx.fill(); ctx.stroke();
  const cx = dir * 8;
  if (o.sash) { ctx.save(); ctx.clip(); ctx.strokeStyle = o.sash; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(-bw, -210); ctx.lineTo(bw, -60); ctx.stroke(); ctx.restore(); }
  if (o.collar || o.tie || o.bow) { ctx.fillStyle = o.trim || C.white; ctx.beginPath(); ctx.moveTo(cx - 34, -212); ctx.lineTo(cx, -160); ctx.lineTo(cx + 34, -212); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  if (o.tie) { ctx.fillStyle = o.tie; ctx.beginPath(); ctx.moveTo(cx - 9, -200); ctx.lineTo(cx + 9, -200); ctx.lineTo(cx + 12, -128); ctx.lineTo(cx, -112); ctx.lineTo(cx - 12, -128); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  if (o.bow) { ctx.fillStyle = o.bow; ctx.beginPath(); ctx.moveTo(cx, -194); ctx.lineTo(cx - 30, -212); ctx.lineTo(cx - 30, -176); ctx.closePath(); ctx.moveTo(cx, -194); ctx.lineTo(cx + 30, -212); ctx.lineTo(cx + 30, -176); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  if (o.buttons) { ctx.fillStyle = o.trim || C.ink; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(cx, -180 + i * 38, 7, 0, TAU); ctx.fill(); } ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-bw + 6, -104); ctx.lineTo(bw - 6, -104); ctx.stroke(); ctx.lineWidth = lw; }
  if (o.tag) { ctx.fillStyle = C.white; ctx.save(); ctx.translate(cx + 30, -120); ctx.rotate(0.15); ctx.beginPath(); ctx.roundRect(-20, -14, 40, 28, 4); ctx.fill(); ctx.stroke(); ctx.restore(); }
  arm(dir, dir > 0 ? aR : aL);
  // head
  const hy = -278 + (o.headDy || 0), hr = 82;
  ctx.save(); ctx.translate(0, hy + (talking ? Math.sin(t * 6.1 + sd) * 2 : 0)); ctx.rotate((o.tilt || 0) + nod);
  ctx.fillStyle = skin; ctx.strokeStyle = C.ink; ctx.lineWidth = lw;
  if (o.jaw) { ctx.beginPath(); ctx.moveTo(-hr, -8); ctx.quadraticCurveTo(-hr, -76, 0, -76); ctx.quadraticCurveTo(hr, -76, hr, -8); ctx.quadraticCurveTo(hr + 6, 62, dir * 18, 84); ctx.quadraticCurveTo(-hr - 6, 78, -hr, -8); ctx.closePath(); }
  else { ctx.beginPath(); ctx.ellipse(0, 0, hr * fat, 76, 0, 0, TAU); }
  ctx.fill(); ctx.stroke();
  const fx = dir * 12 + headTurn + pstep(5, 0.29) * 7, hc = o.hairCol || '#3a332c'; if (live) o.look = (o.look || 0) + pstep(7, 0.43) * 0.8;
  // hair
  ctx.fillStyle = hc;
  if (o.hair === 'side') { ctx.beginPath(); ctx.moveTo(-hr + 2, -14); ctx.quadraticCurveTo(-hr - 4, -84, 0, -80); ctx.quadraticCurveTo(hr + 4, -84, hr - 2, -20); ctx.quadraticCurveTo(hr - 20, -52, dir * 30, -50); ctx.quadraticCurveTo(-dir * 10, -44, -dir * 40, -18); ctx.quadraticCurveTo(-dir * 60, -40, -dir * (hr - 2), -14); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  else if (o.hair === 'slick' || o.hair === 'grey') { ctx.beginPath(); ctx.moveTo(-hr + 3, -22); ctx.quadraticCurveTo(-hr, -84, 0, -80); ctx.quadraticCurveTo(hr, -84, hr - 3, -22); ctx.quadraticCurveTo(hr - 30, -56, 0, -52); ctx.quadraticCurveTo(-hr + 30, -56, -hr + 3, -22); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  else if (o.hair === 'thick') { ctx.beginPath(); ctx.moveTo(-hr - 2, -6); ctx.quadraticCurveTo(-hr - 14, -96, 0, -92); ctx.quadraticCurveTo(hr + 14, -96, hr + 2, -6); ctx.quadraticCurveTo(hr - 22, -50, 0, -46); ctx.quadraticCurveTo(-hr + 22, -50, -hr - 2, -6); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  else if (o.hair === 'bob') { ctx.beginPath(); ctx.moveTo(-hr - 6, 40); ctx.quadraticCurveTo(-hr - 16, -96, 0, -90); ctx.quadraticCurveTo(hr + 16, -96, hr + 6, 40); ctx.quadraticCurveTo(hr - 10, -10, dir * 30, -44); ctx.quadraticCurveTo(-dir * 30, -36, -hr + 12, -6); ctx.quadraticCurveTo(-hr + 4, 20, -hr - 6, 40); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  else if (o.hair === 'bald' && o.hairCol) { for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * (hr - 4), -4, 12, 22, 0, 0, TAU); ctx.fill(); ctx.stroke(); } }
  // hats
  const hcol = o.hatCol || C.ink; ctx.fillStyle = hcol;
  if (o.hat === 'bowler' || o.hat === 'homburg') { ctx.beginPath(); ctx.moveTo(-70, -52); ctx.quadraticCurveTo(-74, -130, 0, -130); ctx.quadraticCurveTo(74, -130, 70, -52); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-104, -60, 208, 20, 10); ctx.fill(); ctx.stroke(); if (o.hat === 'homburg') { ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-64, -70); ctx.lineTo(64, -70); ctx.stroke(); ctx.strokeStyle = C.ink; ctx.lineWidth = lw; } }
  else if (o.hat === 'top') { ctx.beginPath(); ctx.roundRect(-62, -168, 124, 120, 6); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-100, -60, 200, 20, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.dusk; ctx.fillRect(-58, -84, 116, 18); ctx.fillStyle = hcol; }
  else if (o.hat === 'cap') { ctx.beginPath(); ctx.moveTo(-84, -44); ctx.quadraticCurveTo(-100, -120, 0, -118); ctx.quadraticCurveTo(100, -120, 84, -44); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(dir * 20, -44); ctx.quadraticCurveTo(dir * 70, -50, dir * 108, -26); ctx.quadraticCurveTo(dir * 60, -30, dir * -10, -34); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = o.trim || C.gold; ctx.fillRect(-80, -58, 160, 12); }
  else if (o.hat === 'helmet' || o.hat === 'tin') { ctx.beginPath(); if (o.hat === 'tin') { ctx.moveTo(-112, -40); ctx.quadraticCurveTo(-60, -52, -62, -70); ctx.quadraticCurveTo(-50, -118, 0, -118); ctx.quadraticCurveTo(50, -118, 62, -70); ctx.quadraticCurveTo(60, -52, 112, -40); ctx.quadraticCurveTo(0, -28, -112, -40); } else { ctx.moveTo(-94, -16); ctx.quadraticCurveTo(-100, -124, 0, -122); ctx.quadraticCurveTo(100, -124, 94, -16); ctx.quadraticCurveTo(60, -36, dir * 10, -40); ctx.quadraticCurveTo(-dir * 50, -40, -dir * 94, -16); } ctx.closePath(); ctx.fill(); ctx.stroke(); }
  else if (o.hat === 'rog') { ctx.beginPath(); ctx.moveTo(-80, -46); ctx.lineTo(-92, -108); ctx.lineTo(0, -126); ctx.lineTo(92, -108); ctx.lineTo(80, -46); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(dir * 14, -46); ctx.quadraticCurveTo(dir * 66, -50, dir * 104, -28); ctx.quadraticCurveTo(dir * 56, -32, dir * -14, -36); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  else if (o.hat === 'fur' || o.hat === 'ush') { ctx.beginPath(); ctx.roundRect(-92, -116, 184, 78, 30); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-96, -66, 192, 34, 14); ctx.fill(); ctx.stroke(); if (o.hat === 'ush') { for (const sx of [-1, 1]) { ctx.beginPath(); ctx.roundRect(sx * 78 - 16, -44, 32, 74, 14); ctx.fill(); ctx.stroke(); } } }
  else if (o.hat === 'beret') { ctx.beginPath(); ctx.ellipse(-dir * 10, -70, 96, 34, -dir * 0.12, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(-dir * 6, -104, 7, 0, TAU); ctx.fill(); ctx.stroke(); }
  // face
  const ex = o.eyes || 'dot', ey = -4, bl = !o.noBlink && live && ((((t * 0.31 + x * 0.013) % 1) < 0.045) || (((t * 0.173 + x * 0.007 + 0.4) % 1) < 0.022));
  for (const sx of [-1, 1]) { const px_ = fx + sx * 30;
    if (ex === 'wide') { ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(px_, ey, 19, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(px_ + (o.look || 0) * 6, ey, 7.5, 0, TAU); ctx.fill(); }
    else if (ex === 'shut' || ex === 'happy' || bl) { ctx.lineWidth = 6; ctx.beginPath(); if (ex === 'happy') ctx.arc(px_, ey + 6, 12, Math.PI * 1.15, Math.PI * 1.85); else { ctx.moveTo(px_ - 12, ey); ctx.lineTo(px_ + 12, ey); } ctx.stroke(); ctx.lineWidth = lw; }
    else { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(px_ + (o.look || 0) * 4, ey, 9.5, 11, 0, 0, TAU); ctx.fill(); } }
  if (o.glasses) { ctx.lineWidth = 5; ctx.fillStyle = 'rgba(255,255,255,0.35)'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(fx + sx * 30, ey, 23, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(fx - 7, ey); ctx.lineTo(fx + 7, ey); ctx.stroke(); ctx.lineWidth = lw; }
  if (o.monocle) { ctx.lineWidth = 5; ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.beginPath(); ctx.arc(fx + dir * 30, ey, 24, 0, TAU); ctx.fill(); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(fx + dir * 30, ey + 24); ctx.quadraticCurveTo(fx + dir * 50, ey + 70, fx + dir * 30, ey + 110); ctx.stroke(); ctx.lineWidth = lw; }
  const br = o.brows; if (br) { ctx.lineWidth = 8; for (const sx of [-1, 1]) { const px_ = fx + sx * 30; ctx.beginPath(); if (br === 'angry') { ctx.moveTo(px_ - sx * 18, ey - 20); ctx.lineTo(px_ + sx * 16, ey - 34); } else if (br === 'worry') { ctx.moveTo(px_ - sx * 16, ey - 36); ctx.lineTo(px_ + sx * 16, ey - 24); } else if (br === 'up') { ctx.moveTo(px_ - 15, ey - 34); ctx.quadraticCurveTo(px_, ey - 44, px_ + 15, ey - 34); } else { ctx.moveTo(px_ - 15, ey - 28); ctx.lineTo(px_ + 15, ey - 28); } ctx.stroke(); } ctx.lineWidth = lw; }
  // mouth
  let m = o.mouth || 'smile'; const my = 34; if (o.talk) { const v = Math.sin(t * 15 + x) + Math.sin(t * 9.3 + x * 2) * 0.6; m = v > 0.55 ? 'open' : v > -0.2 ? 'o' : (o.mouth === 'frown' || o.mouth === 'grit' ? 'flat' : 'smile'); }
  ctx.lineWidth = 6.5;
  if (m === 'smile') { ctx.beginPath(); ctx.arc(fx, my - 16, 30, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke(); }
  else if (m === 'smirk') { ctx.beginPath(); ctx.moveTo(fx - 24, my + 2); ctx.quadraticCurveTo(fx + 4, my + 14, fx + 30, my - 8); ctx.stroke(); }
  else if (m === 'frown') { ctx.beginPath(); ctx.arc(fx, my + 30, 28, 1.25 * Math.PI, 1.75 * Math.PI); ctx.stroke(); }
  else if (m === 'flat') { ctx.beginPath(); ctx.moveTo(fx - 22, my + 4); ctx.lineTo(fx + 22, my + 4); ctx.stroke(); }
  else if (m === 'wavy') { ctx.beginPath(); ctx.moveTo(fx - 28, my + 4); ctx.quadraticCurveTo(fx - 14, my - 8, fx, my + 4); ctx.quadraticCurveTo(fx + 14, my + 16, fx + 28, my + 4); ctx.stroke(); }
  else if (m === 'o') { ctx.fillStyle = '#5a2a22'; ctx.beginPath(); ctx.ellipse(fx, my + 4, 12, 15, 0, 0, TAU); ctx.fill(); ctx.stroke(); }
  else if (m === 'open' || m === 'grin' || m === 'shout') { const w = m === 'shout' ? 38 : 30, h = m === 'grin' ? 24 : m === 'shout' ? 40 : 30; ctx.fillStyle = '#5a2a22'; ctx.beginPath(); ctx.moveTo(fx - w, my - 8); ctx.quadraticCurveTo(fx, my - 16, fx + w, my - 8); ctx.quadraticCurveTo(fx + w * 0.8, my - 8 + h * 1.5, fx, my - 8 + h * 1.5); ctx.quadraticCurveTo(fx - w * 0.8, my - 8 + h * 1.5, fx - w, my - 8); ctx.closePath(); ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = C.white; ctx.fillRect(fx - w, my - 20, w * 2, 20); if (m !== 'grin') { ctx.fillStyle = '#c9695a'; ctx.beginPath(); ctx.ellipse(fx, my + h * 1.3, w * 0.6, h * 0.5, 0, 0, TAU); ctx.fill(); } ctx.restore(); ctx.stroke(); }
  else if (m === 'grit') { ctx.fillStyle = C.white; ctx.beginPath(); ctx.roundRect(fx - 30, my - 8, 60, 26, 9); ctx.fill(); ctx.stroke(); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(fx - 30, my + 5); ctx.lineTo(fx + 30, my + 5); for (const dx of [-15, 0, 15]) { ctx.moveTo(fx + dx, my - 8); ctx.lineTo(fx + dx, my + 18); } ctx.stroke(); }
  ctx.lineWidth = lw;
  // moustaches
  const sc_ = o.stacheCol || hc; ctx.fillStyle = sc_;
  if (o.stache === 'tooth') { ctx.beginPath(); ctx.roundRect(fx - 14, 12, 28, 18, 4); ctx.fill(); }
  else if (o.stache === 'bushy') { ctx.beginPath(); ctx.moveTo(fx - 44, 30); ctx.quadraticCurveTo(fx - 26, 2, fx, 14); ctx.quadraticCurveTo(fx + 26, 2, fx + 44, 30); ctx.quadraticCurveTo(fx + 20, 28, fx, 30); ctx.quadraticCurveTo(fx - 20, 28, fx - 44, 30); ctx.closePath(); ctx.fill(); ctx.lineWidth = 5; ctx.stroke(); ctx.lineWidth = lw; }
  else if (o.stache === 'big') { ctx.beginPath(); ctx.moveTo(fx - 54, 34); ctx.quadraticCurveTo(fx - 36, -4, fx, 12); ctx.quadraticCurveTo(fx + 36, -4, fx + 54, 34); ctx.quadraticCurveTo(fx + 26, 40, fx, 30); ctx.quadraticCurveTo(fx - 26, 40, fx - 54, 34); ctx.closePath(); ctx.fill(); ctx.lineWidth = 5; ctx.stroke(); ctx.lineWidth = lw; }
  else if (o.stache === 'thin') { ctx.lineWidth = 7; ctx.strokeStyle = sc_; ctx.beginPath(); ctx.moveTo(fx - 26, 22); ctx.quadraticCurveTo(fx, 10, fx + 26, 22); ctx.stroke(); ctx.strokeStyle = C.ink; ctx.lineWidth = lw; }
  if (o.cigar) { ctx.fillStyle = '#6b4a2f'; ctx.save(); ctx.translate(fx + dir * 26, my + 4); ctx.rotate(dir * -0.2); ctx.beginPath(); ctx.roundRect(dir > 0 ? 0 : -52, -8, 52, 16, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.dusk; ctx.beginPath(); ctx.arc(dir * 52, 0, 7, 0, TAU); ctx.fill(); ctx.restore(); }
  if (o.sweat) { ctx.fillStyle = '#9fc3d6'; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { const ph = (t * 0.9 + i * 0.37) % 1, sx = (i - 1) * 60 - dir * 10; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.beginPath(); ctx.moveTo(sx + (i - 1) * 30 * ph, -70 - ph * 50 - 16); ctx.quadraticCurveTo(sx + (i - 1) * 30 * ph + 13, -70 - ph * 50 + 6, sx + (i - 1) * 30 * ph, -70 - ph * 50 + 10); ctx.quadraticCurveTo(sx + (i - 1) * 30 * ph - 13, -70 - ph * 50 + 6, sx + (i - 1) * 30 * ph, -70 - ph * 50 - 16); ctx.fill(); ctx.stroke(); ctx.restore(); } ctx.lineWidth = lw; }
  ctx.restore();
  // hands in screen space
  const M = SCENE_INV ? SCENE_INV.multiply(ctx.getTransform()) : ctx.getTransform(), out = {};
  for (const h of ['L', 'R']) { const p = hands[h]; out[h] = [M.a * p[0] + M.c * p[1] + M.e, M.b * p[0] + M.d * p[1] + M.f]; }
  out.head = [M.c * hy + M.e, M.d * hy + M.f];
  ctx.restore();
  return out;
}
const P = (ctx, who, x, y, s, o, t) => person(ctx, x, y, s, Object.assign({ who }, o || {}), t);
// name tag under a character
function tag(ctx, s, x, y, o = {}) {
  const px = o.px || 34, w = tw(ctx, s, px, F.slab) + 40; ctx.save(); ctx.translate(x, y); { const d = keepIn(ctx, -w / 2 - 8, -px * 0.85, w / 2 + 8, px * 0.9); ctx.translate(d[0], d[1]); } ctx.rotate((o.rot == null ? -0.03 : o.rot) + Math.sin(NOW * 1.3 + x * 0.01) * 0.012);
  ctx.fillStyle = 'rgba(42,42,42,0.25)'; rr(ctx, -w / 2 + 4, -px * 0.75 + 5, w, px * 1.5, 6); ctx.fill();
  ctx.fillStyle = o.col || C.ink; rr(ctx, -w / 2, -px * 0.75, w, px * 1.5, 6); ctx.fill();
  txt(ctx, s, 0, 2, px, { c: o.fc || C.paper }); ctx.restore();
}
// speech bubble: (x, y) is the bubble centre; tail points to (tx, ty). p = 0..1 pop
function bubble(ctx, s, x, y, tx, ty, p = 1, o = {}) {
  if (p <= 0) return; const px = o.px || 54, lines = s.split('\n'), fam = o.f || F.hand;
  ctx.save(); font(ctx, fam, px, o.w || 400); const w = Math.max(...lines.map((l) => ctx.measureText(l).width)) + px * 1.3, h = lines.length * px * 1.12 + px * 0.8;
  if (p >= 1) { const d = keepIn(ctx, x - w / 2 - 10, y - h / 2 - 10, x + w / 2 + 10, y + h / 2 + 10); x += d[0]; y += d[1]; }
  y += Math.sin(NOW * 2.1 + x * 0.01) * 5; ctx.translate(x, y); ctx.scale(p, p); ctx.rotate(Math.sin(NOW * 1.7 + x * 0.02) * 0.014); ctx.translate(-x, -y);
  ctx.lineJoin = 'round'; ctx.lineWidth = 7; ctx.strokeStyle = C.ink; ctx.fillStyle = o.col || C.white;
  const bx = x - w / 2, by = y - h / 2, ang = Math.atan2(ty - y, tx - x), nx = -Math.sin(ang), ny = Math.cos(ang), tb = 26;
  const ax = clamp(x + Math.cos(ang) * w * 0.3, bx + 40, bx + w - 40), ay = clamp(y + Math.sin(ang) * h * 0.3, by + 30, by + h - 30);
  const body = () => { ctx.beginPath(); if (o.thought) ctx.ellipse(x, y, w / 2 + 8, h / 2 + 8, 0, 0, TAU); else ctx.roundRect(bx, by, w, h, Math.min(44, h / 2)); };
  const tail = () => { ctx.beginPath(); ctx.moveTo(ax + nx * tb, ay + ny * tb); ctx.lineTo(tx, ty); ctx.lineTo(ax - nx * tb, ay - ny * tb); ctx.closePath(); };
  ctx.fillStyle = 'rgba(42,42,42,0.2)'; ctx.save(); ctx.translate(7, 9); body(); ctx.fill(); ctx.restore(); ctx.fillStyle = o.col || C.white;
  if (o.thought) { body(); ctx.stroke(); ctx.fill(); for (let i = 1; i <= 3; i++) { const u = i / 4; ctx.beginPath(); ctx.arc(lerp(tx, ax, u), lerp(ty, ay, u) , 6 + i * 4, 0, TAU); ctx.fill(); ctx.stroke(); } body(); ctx.fill(); }
  else { tail(); ctx.stroke(); body(); ctx.stroke(); tail(); ctx.fill(); body(); ctx.fill(); }
  lines.forEach((l, i) => txt(ctx, l, x, y + (i - (lines.length - 1) / 2) * px * 1.12 + px * 0.04, px, { f: fam, w: o.w || 400, c: o.fc || C.ink }));
  ctx.restore();
}

// =====================================================================================================
// PROPS + SCREEN FURNITURE
// =====================================================================================================
// date chip, top-left
function chip(ctx, s, p = 1, o = {}) {
  if (p <= 0) return; const px = o.px || 44, w = tw(ctx, s, px) + 56, x = o.x == null ? 60 : o.x, y = o.y == null ? 56 : o.y; ctx.save(); if (BASE) ctx.setTransform(BASE); ctx.translate(x - (1 - eout(clamp(p))) * (w + 120), y);
  ctx.fillStyle = 'rgba(42,42,42,0.25)'; rr(ctx, 5, 6, w, px * 1.6, 8); ctx.fill(); ctx.fillStyle = o.col || C.dusk; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; rr(ctx, 0, 0, w, px * 1.6, 8); ctx.fill(); ctx.stroke();
  txt(ctx, s, w / 2, px * 0.84, px, { c: o.fc || C.white }); ctx.restore();
}
// lower caption strip (attribution, "stated reason", sources of numbers)
function cap(ctx, s, p = 1, o = {}) {
  if (p <= 0) return; let px = o.px || 42, w = tw(ctx, s, px, F.fred, 600) + 70; if (w > VW - 2 * SAFE) { px *= (VW - 2 * SAFE) / w; w = VW - 2 * SAFE; } const y = Math.min(o.y || 986, VH - SAFE - px * 0.85), x = clamp(o.x || VW / 2, SAFE + w / 2, VW - SAFE - w / 2); ctx.save(); if (BASE) ctx.setTransform(BASE); ctx.globalAlpha = clamp(p); ctx.translate(x, y + (1 - eout(clamp(p))) * 30);
  ctx.fillStyle = o.col || 'rgba(42,42,42,0.88)'; rr(ctx, -w / 2, -px * 0.85, w, px * 1.7, 10); ctx.fill(); txt(ctx, s, 0, 2, px, { f: F.fred, w: 600, c: o.fc || C.paper }); ctx.restore();
}
// rubber stamp
function stamp(ctx, s, x, y, p = 1, o = {}) {
  if (p <= 0) return; const px = o.px || 90, col = o.col || C.red, w = tw(ctx, s, px) + px * 0.9, k = 1 + (1 - eout(clamp(p))) * 1.6; ctx.save(); if (p >= 1) { const d = keepIn(ctx, x - w / 2 - 20, y - px, x + w / 2 + 20, y + px); x += d[0]; y += d[1]; } ctx.translate(x, y); ctx.rotate(o.rot == null ? -0.12 : o.rot); ctx.scale(k, k); ctx.globalAlpha = clamp(p * 1.5) * 0.92;
  ctx.strokeStyle = col; ctx.lineWidth = px * 0.11; rr(ctx, -w / 2, -px * 0.78, w, px * 1.56, px * 0.14); if (o.fill) { ctx.fillStyle = o.fill; ctx.fill(); } ctx.stroke(); txt(ctx, s, 0, px * 0.04, px, { c: col }); ctx.restore();
}
// big headline words with ink shadow
function big(ctx, s, x, y, px, p = 1, o = {}) {
  if (p <= 0) return; ctx.save(); { const al = o.al || 'center'; let w = tw(ctx, s, px) + px * 0.25; if (w > VW - 200) { px *= (VW - 200) / w; w = VW - 200; } const x0 = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x, d = keepIn(ctx, x0 - 30, y - px * 0.62, x0 + w + 30, y + px * 0.62); x += d[0]; y += d[1]; } ctx.translate(x, y); const k = o.nopop ? 1 : 0.6 + 0.4 * clamp(p); { const q = o.nopop ? 1 : 1 + Math.sin(NOW * 2.3 + x * 0.01) * 0.014; ctx.scale(k * q, k * q); } ctx.rotate((o.rot || 0) + (o.nopop ? 0 : Math.sin(NOW * 1.5 + y * 0.01) * 0.012)); ctx.globalAlpha = clamp(p * 2);
  txt(ctx, s, 0, 0, px, { c: o.c || C.paper, st: o.st || C.ink, sw: px * 0.2, al: o.al || 'center' }); txt(ctx, s, 0, 0, px, { c: o.c || C.paper, al: o.al || 'center' }); ctx.restore();
}
// running-gag scoreboard, top-right
function hud(ctx, title, n, p = 1, bump = 0, o = {}) {
  if (p <= 0) return; const w = o.w || 520, x = VW - w - 56, y = o.y || 50; ctx.save(); if (BASE) ctx.setTransform(BASE); ctx.translate(x + (1 - eout(clamp(p))) * (w + 100), y);
  ctx.fillStyle = 'rgba(42,42,42,0.25)'; rr(ctx, 6, 7, w, 96, 10); ctx.fill(); ctx.fillStyle = C.paper; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; rr(ctx, 0, 0, w, 96, 10); ctx.fill(); ctx.stroke();
  txt(ctx, title, 24, 50, 30, { al: 'left', f: F.slab, c: C.ink });
  ctx.save(); ctx.translate(w - 64, 48); const k = 1 + bump * 0.5; ctx.scale(k, k); ctx.fillStyle = o.col || C.dusk; ctx.beginPath(); ctx.arc(0, 0, 36, 0, TAU); ctx.fill(); ctx.stroke(); txt(ctx, String(n), 0, 3, 46, { c: C.white }); ctx.restore(); ctx.restore();
}
const bumpAt = (t, a) => { const x = win(t, a, a + 0.45); return x <= 0 || x >= 1 ? 0 : Math.sin(x * Math.PI); };
// ---- backgrounds ----
function room(ctx, wall, floor, o = {}) {
  const fy = o.fy || 800; ctx.fillStyle = wall; ctx.fillRect(0, 0, VW, VH);
  if (o.stripes) { ctx.fillStyle = 'rgba(42,42,42,0.06)'; for (let x = 40; x < VW; x += 160) ctx.fillRect(x, 0, 60, fy); }
  if (o.panel) { ctx.fillStyle = o.panel; ctx.fillRect(0, fy - 190, VW, 190); ctx.fillStyle = 'rgba(42,42,42,0.25)'; ctx.fillRect(0, fy - 196, VW, 8); }
  ctx.fillStyle = floor; ctx.fillRect(0, fy, VW, VH - fy); ctx.fillStyle = 'rgba(42,42,42,0.35)'; ctx.fillRect(0, fy - 4, VW, 8);
  { const lx = VW * 0.5 + Math.sin(NOW * 0.21 + fy) * 520; ctx.fillStyle = 'rgba(255,250,230,0.07)'; ctx.beginPath(); ctx.moveTo(lx - 260, 0); ctx.lineTo(lx + 240, 0); ctx.lineTo(lx - 80, fy); ctx.lineTo(lx - 640, fy); ctx.closePath(); ctx.fill();
    const r = H.rng(Math.round(fy) + 3); ctx.fillStyle = 'rgba(255,250,235,0.5)'; for (let i = 0; i < 22; i++) { const bx = r() * VW, by = r() * fy, sp = 8 + r() * 14, ph = r() * TAU, x = (bx + NOW * sp + Math.sin(NOW * 0.7 + ph) * 30) % VW, y = (by - NOW * sp * 0.5 + fy * 40) % fy; ctx.globalAlpha = 0.25 + 0.25 * Math.sin(NOW * 1.3 + ph); ctx.beginPath(); ctx.arc(x, y, 2.5 + r() * 3, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }
  if (o.win) for (const wx of [].concat(o.win)) { ctx.fillStyle = o.winCol || '#BFD0D2'; ctx.strokeStyle = C.ink; ctx.lineWidth = 8; rr(ctx, wx - 130, 150, 260, 330, 8); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(wx, 150); ctx.lineTo(wx, 480); ctx.moveTo(wx - 130, 315); ctx.lineTo(wx + 130, 315); ctx.stroke(); }
}
function flag(ctx, x, y, col, s = 1, t = 0, o = {}) { // a plain colour field on a pole (no emblems)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.fillStyle = '#6b5a45'; ctx.beginPath(); ctx.roundRect(-7, -420, 14, 430, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); const w = 250, h = 150, top = -410 + (o.half ? 150 : 0); ctx.moveTo(7, top); for (let i = 0; i <= 10; i++) ctx.lineTo(7 + w * i / 10, top + Math.sin(t * 3 + i * 0.7) * 8 * (i / 10)); for (let i = 10; i >= 0; i--) ctx.lineTo(7 + w * i / 10, top + h + Math.sin(t * 3 + i * 0.7 + 0.5) * 8 * (i / 10)); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (o.band) { ctx.save(); ctx.clip(); ctx.fillStyle = o.band; ctx.fillRect(0, top + h / 2 - 6, w + 20, h); ctx.restore(); ctx.stroke(); }
  ctx.restore();
}
function banner(ctx, x, y, w, h, col) { ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.lineTo(x, y + h - 50); ctx.lineTo(x - w / 2, y + h); ctx.closePath(); ctx.fill(); ctx.stroke(); }
// a sheet of paper with lines of "writing"; title optional. Centre (x, y)
function sheet(ctx, x, y, w, h, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) + (o.calm ? 0 : Math.sin(NOW * 1.6 + x * 0.01) * 0.014)); if (o.k) ctx.scale(o.k, o.k); if (!o.calm) ctx.transform(1, Math.sin(NOW * 2.3 + y * 0.01) * 0.008, 0, 1, 0, 0);
  ctx.fillStyle = 'rgba(42,42,42,0.22)'; rr(ctx, -w / 2 + 8, -h / 2 + 10, w, h, 6); ctx.fill();
  ctx.fillStyle = o.col || C.white; ctx.strokeStyle = C.ink; ctx.lineWidth = o.lw || 7; rr(ctx, -w / 2, -h / 2, w, h, 6); ctx.fill(); ctx.stroke();
  let yy = -h / 2 + (o.pad || h * 0.14);
  if (o.title) { for (const l of [].concat(o.title)) { txt(ctx, l, 0, yy + (o.tpx || h * 0.1) * 0.5, o.tpx || h * 0.1, { f: o.tf || F.slab, c: o.tc || C.ink }); yy += (o.tpx || h * 0.1) * 1.25; } yy += h * 0.03; }
  if (o.body) for (const l of o.body) { txt(ctx, l, 0, yy + (o.bpx || h * 0.075) * 0.5, o.bpx || h * 0.075, { f: o.bf || F.hand, c: C.ink }); yy += (o.bpx || h * 0.075) * 1.2; }
  if (o.lines) { ctx.strokeStyle = 'rgba(42,42,42,0.35)'; ctx.lineWidth = Math.max(3, h * 0.012); const r = H.rng(o.seed || 3); for (let i = 0; i < o.lines; i++) { const ly = yy + i * h * 0.075 + h * 0.03; if (ly > h / 2 - h * 0.08) break; ctx.beginPath(); ctx.moveTo(-w * 0.38, ly); ctx.lineTo(-w * 0.38 + w * 0.76 * (0.6 + r() * 0.4), ly); ctx.stroke(); } }
  if (o.seal) { ctx.fillStyle = C.red; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(w * 0.28, h * 0.32, h * 0.07, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
// envelope: the Strongly Worded Letter
function envelope(ctx, x, y, s = 1, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); const w = 300, h = 190;
  ctx.fillStyle = 'rgba(42,42,42,0.22)'; rr(ctx, -w / 2 + 8, -h / 2 + 10, w, h, 8); ctx.fill();
  ctx.fillStyle = C.white; ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.lineJoin = 'round'; rr(ctx, -w / 2, -h / 2, w, h, 8); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2 + 4); ctx.lineTo(0, 18); ctx.lineTo(w / 2, -h / 2 + 4); ctx.stroke();
  ctx.fillStyle = o.seal || C.red; ctx.beginPath(); ctx.arc(0, 20, 26, 0, TAU); ctx.fill(); ctx.stroke();
  if (o.label) txt(ctx, o.label, 0, 66, 26, { f: F.slab, c: C.ink });
  if (o.clock) { ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(w / 2 - 6, -h / 2 + 6, 50, 0, TAU); ctx.fill(); ctx.stroke(); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(w / 2 - 6, -h / 2 + 6); ctx.lineTo(w / 2 - 6, -h / 2 - 28); ctx.moveTo(w / 2 - 6, -h / 2 + 6); ctx.lineTo(w / 2 + 16, -h / 2 + 14); ctx.stroke(); }
  ctx.restore();
}
// side-view aeroplane silhouette (twin-engine, 1930s). nose to +x
function plane(ctx, x, y, s = 1, col = C.ink, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = o.lw == null ? 6 : o.lw; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(150, 0); ctx.quadraticCurveTo(140, -26, 90, -28); ctx.lineTo(-110, -20); ctx.lineTo(-150, -66); ctx.lineTo(-176, -66); ctx.lineTo(-160, -10); ctx.quadraticCurveTo(-170, 12, -120, 16); ctx.lineTo(100, 22); ctx.quadraticCurveTo(144, 20, 150, 0); ctx.closePath(); ctx.fill(); if (ctx.lineWidth) ctx.stroke();
  ctx.beginPath(); ctx.moveTo(40, 4); ctx.lineTo(-30, 4); ctx.lineTo(-70, 44); ctx.lineTo(10, 40); ctx.closePath(); ctx.fill(); if (ctx.lineWidth) ctx.stroke();
  ctx.beginPath(); ctx.ellipse(30, 26, 26, 12, 0, 0, TAU); ctx.fill(); if (ctx.lineWidth) ctx.stroke();
  if (o.windows) { ctx.fillStyle = o.windows; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.roundRect(60 - i * 34, -18, 20, 14, 4); ctx.fill(); } ctx.beginPath(); ctx.moveTo(104, -22); ctx.lineTo(128, -14); ctx.lineTo(104, -8); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
// tank silhouette, gun to +x
function tank(ctx, x, y, s = 1, col = C.slate, t = 0) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 20 + x) * 1.5); ctx.scale(s, s); ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.lineJoin = 'round';
  ctx.fillStyle = '#2f2f2f'; ctx.beginPath(); ctx.roundRect(-120, -34, 240, 50, 25); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.grey; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-88 + i * 44, -9, 15, 0, TAU); ctx.fill(); }
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-112, -34); ctx.lineTo(-96, -74); ctx.lineTo(96, -74); ctx.lineTo(124, -34); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(40, -106, 110, 14, 4); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-50, -120, 104, 50, 14); ctx.fill(); ctx.stroke();
  ctx.restore();
}
function factory(ctx, x, y, s = 1, col = '#8a7f6c', t = 0, smoke = true) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(-220, 0); ctx.lineTo(-220, -150); ctx.lineTo(-130, -210); ctx.lineTo(-130, -150); ctx.lineTo(-40, -210); ctx.lineTo(-40, -150); ctx.lineTo(50, -210); ctx.lineTo(50, -150); ctx.lineTo(220, -150); ctx.lineTo(220, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.rect(130, -330, 56, 180); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.fillRect(130, -330, 56, 22);
  ctx.fillStyle = '#d9c38a'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.rect(-190 + i * 80, -110, 44, 44); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#4a4034'; ctx.beginPath(); ctx.rect(120, -70, 70, 70); ctx.fill(); ctx.stroke();
  if (smoke) { ctx.fillStyle = 'rgba(90,86,80,0.55)'; for (let i = 0; i < 5; i++) { const ph = (t * 0.25 + i * 0.2) % 1; ctx.beginPath(); ctx.arc(158 + ph * 90 + Math.sin(i * 3 + t) * 10, -350 - ph * 200, 26 + ph * 46, 0, TAU); ctx.globalAlpha = 1 - ph; ctx.fill(); } ctx.globalAlpha = 1; }
  ctx.restore();
}
function clock(ctx, x, y, r, hh, mm, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = C.ink; ctx.lineWidth = r * 0.07; ctx.fillStyle = 'rgba(42,42,42,0.2)'; ctx.beginPath(); ctx.arc(8, 10, r, 0, TAU); ctx.fill(); ctx.fillStyle = o.col || C.white; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12; ctx.lineWidth = r * (i % 3 ? 0.03 : 0.06); ctx.beginPath(); ctx.moveTo(Math.sin(a) * r * 0.8, -Math.cos(a) * r * 0.8); ctx.lineTo(Math.sin(a) * r * 0.9, -Math.cos(a) * r * 0.9); ctx.stroke(); }
  const ha = (hh % 12 + mm / 60) * TAU / 12, ma = mm * TAU / 60; ctx.lineCap = 'round'; ctx.lineWidth = r * 0.09; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ha) * r * 0.5, -Math.cos(ha) * r * 0.5); ctx.stroke(); ctx.lineWidth = r * 0.06; ctx.strokeStyle = o.hand || C.red; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ma) * r * 0.74, -Math.cos(ma) * r * 0.74); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(0, 0, r * 0.07, 0, TAU); ctx.fill(); ctx.restore();
}
function radio(ctx, x, y, s = 1, t = 0, on = true) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.fillStyle = '#7a5a3c'; ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(-120, -110); ctx.quadraticCurveTo(-120, -190, 0, -190); ctx.quadraticCurveTo(120, -190, 120, -110); ctx.lineTo(120, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#d9c38a'; ctx.beginPath(); ctx.arc(0, -112, 52, 0, TAU); ctx.fill(); ctx.stroke(); ctx.lineWidth = 4; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(-46, -112 + i * 18); ctx.lineTo(46, -112 + i * 18); ctx.stroke(); } ctx.lineWidth = 7; ctx.fillStyle = C.ink; for (const dx of [-70, 70]) { ctx.beginPath(); ctx.arc(dx, -28, 13, 0, TAU); ctx.fill(); }
  if (on) { ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i / 3) % 1; ctx.globalAlpha = 1 - ph; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 130, -120, 30 + ph * 70, sx > 0 ? -0.6 : Math.PI - 0.6, sx > 0 ? 0.6 : Math.PI + 0.6); ctx.stroke(); } } ctx.globalAlpha = 1; }
  ctx.restore();
}
function pine(ctx, x, y, s = 1, snow = true) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.fillStyle = '#5b4a3a'; ctx.fillRect(-9, -30, 18, 34); for (let i = 0; i < 3; i++) { const w = 86 - i * 22, yy = -30 - i * 62; ctx.fillStyle = '#4d5d4a'; ctx.beginPath(); ctx.moveTo(-w, yy); ctx.lineTo(0, yy - 96); ctx.lineTo(w, yy); ctx.closePath(); ctx.fill(); ctx.stroke(); if (snow) { ctx.fillStyle = C.white; ctx.beginPath(); ctx.moveTo(-w * 0.45, yy - 50); ctx.lineTo(0, yy - 96); ctx.lineTo(w * 0.45, yy - 50); ctx.quadraticCurveTo(w * 0.2, yy - 62, 0, yy - 48); ctx.quadraticCurveTo(-w * 0.2, yy - 62, -w * 0.45, yy - 50); ctx.closePath(); ctx.fill(); } } ctx.restore(); }
function bottle(ctx, x, y, s = 1, rot = 0, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.fillStyle = o.col || '#7f9a86'; ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(-26, -90); ctx.quadraticCurveTo(-26, -112, -11, -122); ctx.lineTo(-11, -160); ctx.lineTo(11, -160); ctx.lineTo(11, -122); ctx.quadraticCurveTo(26, -112, 26, -90); ctx.lineTo(26, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.white; ctx.fillRect(-23, -70, 46, 34); ctx.strokeRect(-23, -70, 46, 34); if (o.rag) { ctx.fillStyle = C.paperD; ctx.beginPath(); ctx.moveTo(-11, -160); ctx.quadraticCurveTo(-30, -190, -4, -206); ctx.quadraticCurveTo(26, -196, 11, -160); ctx.closePath(); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function umbrella(ctx, x, y, s = 1, rot = 0, open = false) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (open) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -230); ctx.stroke(); ctx.fillStyle = '#33383d'; ctx.beginPath(); ctx.moveTo(-170, -200); ctx.quadraticCurveTo(0, -380, 170, -200); ctx.quadraticCurveTo(128, -226, 85, -200); ctx.quadraticCurveTo(42, -226, 0, -200); ctx.quadraticCurveTo(-42, -226, -85, -200); ctx.quadraticCurveTo(-128, -226, -170, -200); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  else { ctx.fillStyle = '#33383d'; ctx.beginPath(); ctx.moveTo(-13, -30); ctx.lineTo(0, -230); ctx.lineTo(13, -30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -230); ctx.lineTo(0, -250); ctx.stroke(); }
  ctx.strokeStyle = '#6b4a2f'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(0, 8); ctx.arc(-14, 8, 14, 0, Math.PI); ctx.stroke(); ctx.restore(); }
function glass(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.moveTo(-26, -90); ctx.lineTo(26, -90); ctx.lineTo(18, -30); ctx.lineTo(-18, -30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d9b25e'; ctx.beginPath(); ctx.moveTo(-23, -68); ctx.lineTo(23, -68); ctx.lineTo(18, -30); ctx.lineTo(-18, -30); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(0, 0); ctx.moveTo(-18, 0); ctx.lineTo(18, 0); ctx.stroke(); ctx.restore(); }
function desk(ctx, x, y, w = 520, h = 150, col = '#7a5a3c') { ctx.fillStyle = 'rgba(42,42,42,0.16)'; ctx.beginPath(); ctx.ellipse(x, y + 4, w * 0.56, 16, 0, 0, TAU); ctx.fill(); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 7; rr(ctx, x - w / 2 + 20, y - h + 20, w - 40, h - 20, 4); ctx.fill(); ctx.stroke(); rr(ctx, x - w / 2, y - h, w, 30, 6); ctx.fill(); ctx.stroke(); }
function podium(ctx, x, y, col = '#6b5a45', o = {}) { ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 110, y); ctx.lineTo(x - 130, y - 230); ctx.lineTo(x + 130, y - 230); ctx.lineTo(x + 110, y); ctx.closePath(); ctx.fill(); ctx.stroke(); rr(ctx, x - 150, y - 256, 300, 30, 6); ctx.fill(); ctx.stroke(); if (!o.nomic) { ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - 40, y - 256); ctx.lineTo(x - 40, y - 330); ctx.stroke(); ctx.fillStyle = C.ink; rr(ctx, x - 56, y - 372, 32, 50, 12); ctx.fill(); } }
// leaflets fluttering down. n sheets, seeded
function leaflets(ctx, t, n, o = {}) { const r = H.rng(o.seed || 9), x0 = o.x0 || 0, x1 = o.x1 || VW, y0 = o.y0 == null ? -60 : o.y0, y1 = o.y1 || VH + 60; for (let i = 0; i < n; i++) { const sp = 90 + r() * 110, ph = r() * (y1 - y0), bx = x0 + r() * (x1 - x0), sz = (o.s || 1) * (20 + r() * 26), yy = y0 + ((ph + t * sp) % (y1 - y0)), xx = bx + Math.sin(t * (1 + r()) + i) * 40, rot = Math.sin(t * (1.5 + r()) + i * 2) * 0.9, flip = Math.cos(t * (2 + r() * 2) + i); ctx.save(); ctx.translate(xx, yy); ctx.rotate(rot); ctx.scale(1, 0.35 + Math.abs(flip) * 0.65); ctx.fillStyle = flip > 0 ? C.white : '#d8d0bd'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.rect(-sz * 0.7, -sz * 0.5, sz * 1.4, sz); ctx.fill(); ctx.stroke(); if (sz > 30) { ctx.strokeStyle = 'rgba(42,42,42,0.5)'; ctx.lineWidth = 2.5; ctx.beginPath(); for (let k = -1; k <= 1; k++) { ctx.moveTo(-sz * 0.45, k * sz * 0.22); ctx.lineTo(sz * 0.45, k * sz * 0.22); } ctx.stroke(); } ctx.restore(); } }
// crowd of simple heads along the bottom
function crowd(ctx, y, n, t = 0, o = {}) { const r = H.rng(o.seed || 21), cols = o.cols || ['#6a6257', '#7b7468', '#5a5d57', '#8a7f6c', '#6c5f55']; for (let i = 0; i < n; i++) { const x = (i + 0.5) * VW / n + (r() - 0.5) * 60, hh = r() * 60, cheer = o.cheer ? Math.abs(Math.sin(t * 6 + i * 1.7)) * 26 : 0, col = cols[Math.floor(r() * cols.length)]; ctx.save(); ctx.translate(x, y - hh - cheer); ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-70, 60, 140, 400, 50); ctx.fill(); ctx.stroke(); ctx.fillStyle = r() > 0.5 ? C.skin : C.skin2; ctx.beginPath(); ctx.arc(0, 0, 66, 0, TAU); ctx.fill(); ctx.stroke(); const hat = r(); ctx.fillStyle = hat > 0.6 ? '#3a3a3a' : hat > 0.3 ? '#5b4a3a' : col; ctx.beginPath(); ctx.moveTo(-66, -14); ctx.quadraticCurveTo(-60, -84, 0, -78); ctx.quadraticCurveTo(60, -84, 66, -14); ctx.closePath(); ctx.fill(); ctx.stroke(); if (hat > 0.6) { ctx.beginPath(); ctx.roundRect(-84, -24, 168, 16, 8); ctx.fill(); ctx.stroke(); } if (o.cheer && i % 3 === 0) { ctx.strokeStyle = C.ink; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(60, 110); ctx.lineTo(96, -40 - cheer); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 15; ctx.stroke(); } ctx.restore(); } }
// cross-out
function cross(ctx, x, y, r, p = 1, col = C.red) { if (p <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round'; const a = clamp(p * 2), b = clamp(p * 2 - 1); ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); ctx.stroke(); if (b > 0) { ctx.beginPath(); ctx.moveTo(x + r, y - r); ctx.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); ctx.stroke(); } ctx.restore(); }
function tick(ctx, x, y, r, p = 1, col = C.olive) { if (p <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = r * 0.26; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x - r * 0.3, y + r * 0.7); if (p > 0.4) ctx.lineTo(x + r, y - r * 0.8); ctx.stroke(); ctx.restore(); }
// straight arrow in screen space
function arrow(ctx, x0, y0, x1, y1, p, col, w = 26) { if (p <= 0) return; const u = eout(clamp(p)), ex = lerp(x0, x1, u), ey = lerp(y0, y1, u), ang = Math.atan2(y1 - y0, x1 - x0); const sh = (lw, c, g) => { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(ex, ey); ctx.stroke(); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(ex + Math.cos(ang) * (w * 1.5 + g), ey + Math.sin(ang) * (w * 1.5 + g)); ctx.lineTo(ex + Math.cos(ang + 1.95) * (w * 1.15 + g), ey + Math.sin(ang + 1.95) * (w * 1.15 + g)); ctx.lineTo(ex + Math.cos(ang - 1.95) * (w * 1.15 + g), ey + Math.sin(ang - 1.95) * (w * 1.15 + g)); ctx.closePath(); ctx.fill(); }; ctx.save(); sh(w + 12, C.ink, 8); sh(w, col, 0); ctx.restore(); }
// chapter title card
function chapterCard(ctx, t, lt, num, title, years, o = {}) {
  ctx.fillStyle = C.slate; ctx.fillRect(0, 0, VW, VH);
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; for (let i = -4; i < 30; i++) { ctx.beginPath(); ctx.moveTo(i * 160 + lt * 20, 0); ctx.lineTo(i * 160 + 80 + lt * 20, 0); ctx.lineTo(i * 160 - 400 + lt * 20, VH); ctx.lineTo(i * 160 - 480 + lt * 20, VH); ctx.closePath(); ctx.fill(); }
  const p = eout(win(lt, 0, 0.35)); ctx.save(); ctx.translate(VW / 2, VH / 2); ctx.scale(0.9 + 0.1 * p, 0.9 + 0.1 * p); ctx.globalAlpha = p;
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; rr(ctx, -700 + 12, -290 + 14, 1400, 580, 14); ctx.fill(); ctx.fillStyle = C.paper; ctx.strokeStyle = C.ink; ctx.lineWidth = 10; rr(ctx, -700, -290, 1400, 580, 14); ctx.fill(); ctx.stroke(); ctx.lineWidth = 4; rr(ctx, -676, -266, 1352, 532, 8); ctx.stroke();
  txt(ctx, num, 0, -180, 56, { c: C.dusk, ls: 10 });
  const lines = [].concat(title); let px = o.px || (lines.length > 1 ? 112 : 116); for (const l of lines) { const w = tw(ctx, l, px); if (w > 1240) px *= 1240 / w; } lines.forEach((l, i) => txt(ctx, l, 0, (i - (lines.length - 1) / 2) * px * 1.08 - 10, px, { c: C.ink }));
  ctx.fillStyle = C.ink; ctx.fillRect(-260, 150, 520, 6); txt(ctx, years, 0, 206, 58, { f: F.fell, c: C.slate, ls: 8 }); ctx.restore();
}
// sombre card for the lines about deaths and persecution: no jokes, no characters
function sombre(ctx, lt, lines, o = {}) {
  ctx.fillStyle = C.night; ctx.fillRect(0, 0, VW, VH); const g = ctx.createRadialGradient(VW / 2, VH * 0.45, 100, VW / 2, VH * 0.45, 1100); g.addColorStop(0, 'rgba(120,130,140,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
  { const r = H.rng(71); for (let i = 0; i < 46; i++) { const bx = r() * VW, by = r() * VH, sp = 10 + r() * 16, ph = r() * TAU, x = (bx + Math.sin(NOW * 0.4 + ph) * 60 + NOW * 6) % VW, y = (by + NOW * sp) % VH; ctx.globalAlpha = 0.16 + 0.12 * Math.sin(NOW * 0.9 + ph); ctx.fillStyle = C.paper; ctx.beginPath(); ctx.arc(x, y, 2 + r() * 4, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
    const g2 = ctx.createRadialGradient(VW / 2 + Math.sin(NOW * 0.3) * 200, VH * 0.45, 60, VW / 2, VH * 0.45, 900); g2.addColorStop(0, `rgba(170,180,190,${0.07 + 0.04 * Math.sin(NOW * 0.8)})`); g2.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g2; ctx.fillRect(0, 0, VW, VH); }
  if (o.draw) o.draw();
  { const k = 1 + 0.045 * clamp(lt / 7); ctx.translate(VW / 2, VH / 2); ctx.scale(k, k); ctx.translate(-VW / 2, -VH / 2); }
  let y = o.y || 420; lines.forEach((l, i) => { const p = win(lt, (l.at || 0), (l.at || 0) + 0.6), step = (l.px || 80) * 0.7 + ((lines[i + 1] || {}).px || 80) * 0.7 + 14; if (p > 0) txt(ctx, l.s, VW / 2, y, l.px || 80, { f: l.f || F.slab, c: l.c || C.paper, a: p, ls: l.ls || 0 }); y += step; });
}


// =====================================================================================================
// PART 2 EXTENSIONS: 1940 map, new cast, new props, scene framework, dispatcher, sound, export.
// =====================================================================================================
// ---------- map: 1940 additions ----------
Object.assign(CITY, {
  dunkirk: [2.38, 51.03], sedan: [4.94, 49.70], rotterdam: [4.48, 51.92], amsterdam: [4.9, 52.37], oslo: [10.75, 59.91], narvik: [17.43, 68.44],
  brussels: [4.35, 50.85], compiegne: [2.83, 49.42], bordeaux: [-0.58, 44.84], vichy: [3.43, 46.13], abbeville: [1.83, 50.1], ebenemael: [5.68, 50.8],
  dover: [1.31, 51.13], tours: [0.69, 47.39], copenhagen: [12.57, 55.68], calais: [1.86, 50.95], bergen: [5.32, 60.39], trondheim: [10.4, 63.43],
  stockholm: [18.07, 59.33], kiruna: [20.22, 67.86], luxembourg: [6.13, 49.61], maastricht: [5.69, 50.85], metz: [6.17, 49.12], strasbourg: [7.75, 48.58],
  portsmouth: [-1.09, 50.8], southampton: [-1.4, 50.9], biggin: [0.03, 51.33], uxbridge: [-0.48, 51.55],
});
Object.assign(POLY, {
  // occupied zone of France after 22 June 1940 (north + Atlantic coast), clipped to France
  occ: [[6.1, 46.25], [5.5, 46.9], [4.85, 46.78], [3.33, 46.56], [2.07, 47.22], [0.9, 47.25], [0.6, 46.6], [0.15, 45.65], [-0.3, 44.6], [-0.5, 43.9], [-1.24, 43.16], [-1.9, 43.3], [-6, 43.6], [-6, 52], [9, 52], [9, 46.25]],
  // the Maginot Line belt along the German border (for a hatched strip)
  magi: [[8.3, 49.05], [8.0, 48.2], [7.6, 47.6], [7.35, 47.6], [7.7, 48.25], [7.9, 49.0], [6.7, 49.1], [5.5, 49.45], [5.55, 49.62], [6.8, 49.3], [7.5, 49.25]],
  // the Ardennes forest (Belgium/Luxembourg) blob
  ard: [[4.6, 49.85], [5.2, 50.35], [6.0, 50.42], [6.3, 50.0], [6.1, 49.55], [5.3, 49.6], [4.8, 49.65]],
});
Object.assign(LABELPOS, { lux: [6.1, 49.75, 'LUX.'], occx: [0.8, 48.6, 'OCCUPIED'], vichyx: [3.1, 45.3, 'VICHY'], ire: [-8, 53.2, 'IRELAND'] });
Object.assign(CAM, {
  e40: { lon: 8, lat: 53, z: 30 }, west40: { lon: 4.2, lat: 50.2, z: 92 }, lowc: { lon: 5.2, lat: 51.2, z: 150 }, ardennes: { lon: 5.4, lat: 49.95, z: 210 },
  meuse: { lon: 4.95, lat: 49.75, z: 380 }, dash: { lon: 2.8, lat: 50.0, z: 130 }, channel: { lon: 1.6, lat: 50.9, z: 175 }, dunk: { lon: 2.4, lat: 51.0, z: 300 },
  france: { lon: 2.3, lat: 47.3, z: 70 }, frnorth: { lon: 2.6, lat: 48.9, z: 115 }, scand: { lon: 13, lat: 62.5, z: 26 }, norsouth: { lon: 10.6, lat: 59.4, z: 140 },
  narvik: { lon: 16.5, lat: 68.0, z: 90 }, britain: { lon: -1.8, lat: 52.6, z: 70 }, bob: { lon: 0.6, lat: 51.2, z: 170 }, seEng: { lon: 0.3, lat: 51.3, z: 260 },
});
const RAF = '#7C8F6A', LUFT = '#556472';

// ---------- cast additions ----------
Object.assign(CAST, {
  rey: { outfit: '#3E4652', trim: C.white, hair: 'slick', hairCol: '#2b2622', stache: 'thin', name: 'REYNAUD', tie: C.blue },
  pet: { outfit: '#7F9BB2', trim: C.gold, hair: 'none', hat: 'cap', hatCol: '#5c6f80', stache: 'bushy', stacheCol: '#e8e2d4', buttons: true, name: 'PÉTAIN', skin: '#EBCDB0' },
  deg: { outfit: '#6f7254', trim: C.gold, hair: 'none', hat: 'cap', hatCol: '#3f4a5c', buttons: true, name: 'DE GAULLE', tall: true },
  gam: { outfit: C.blue, trim: C.gold, hair: 'grey', hairCol: '#c9c2b4', stache: 'thin', stacheCol: '#cfc8ba', buttons: true, name: 'GAMELIN' },
  wey: { outfit: C.blue, trim: C.gold, hair: 'none', hat: 'cap', hatCol: '#5c6f80', stache: 'thin', stacheCol: '#ddd6c8', buttons: true, name: 'WEYGAND' },
  gor: { outfit: '#8C9AA6', trim: C.white, hair: 'none', hat: 'cap', hatCol: '#7d8b97', buttons: true, name: 'GÖRING', fat: 1.3, sash: C.gold },
  gud: { outfit: C.slate, trim: '#32404d', hair: 'none', hat: 'cap', hatCol: '#3d4b58', buttons: true, name: 'GUDERIAN' },
  rom: { outfit: C.slate, trim: '#32404d', hair: 'none', hat: 'cap', hatCol: '#3d4b58', buttons: true, name: 'ROMMEL', goggles: true },
  mans: { outfit: C.slate, trim: '#32404d', hair: 'slick', hairCol: '#5a5048', buttons: true, name: 'MANSTEIN' },
  gort: { outfit: '#8A8358', trim: '#6f6843', hair: 'none', hat: 'cap', hatCol: '#6f6843', stache: 'thin', buttons: true, name: 'LORD GORT' },
  dow: { outfit: '#4d5f78', trim: C.gold, hair: 'grey', hairCol: '#b9b4a8', stache: 'thin', stacheCol: '#9a958a', buttons: true, name: 'DOWDING' },
  hal: { outfit: '#2f3136', trim: C.white, hair: 'bald', hairCol: '#8a8378', name: 'HALIFAX', tie: C.ink },
  amy: { outfit: '#5d5246', trim: C.white, hair: 'side', hairCol: '#4a4038', name: 'AN M.P.', tie: C.red },
  haa: { outfit: '#3f4e6a', trim: C.gold, hair: 'none', hat: 'cap', hatCol: '#3f4e6a', stache: 'thin', buttons: true, name: 'KING HAAKON' },
  roo: { outfit: '#4a4d55', trim: C.white, hair: 'slick', hairCol: '#9a948a', glasses: true, name: 'ROOSEVELT', tie: C.blue },
  cun: { outfit: '#4d5f78', trim: C.white, hair: 'slick', hairCol: '#5a4632', name: 'JOHN CUNNINGHAM' },
  rafp: { outfit: '#5a6a7e', trim: '#e8e2d4', hair: 'none', hat: 'fly', hatCol: '#6b4a2f', goggles: true },
  lwp: { outfit: '#6b7680', trim: '#cfd5da', hair: 'none', hat: 'fly', hatCol: '#3d4248', goggles: true },
  waaf: { outfit: '#4d5f78', trim: C.white, hair: 'bob', hairCol: '#6a4f3a', name: '', tie: C.ink },
  bsol: { outfit: '#8A8358', trim: '#6f6843', hair: 'none', hat: 'tin', hatCol: '#7d7550' },
  fsolF: { outfit: '#7F9BB2', trim: '#5f7c93', hair: 'none', hat: 'helmet', hatCol: '#5f7c93' },
  nsol: { outfit: '#6d7660', trim: '#54604a', hair: 'none', hat: 'cap', hatCol: '#54604a' },
  dsol: { outfit: '#7d7a5c', trim: '#5e5c44', hair: 'none', hat: 'helmet', hatCol: '#5e5c44' },
  para: { outfit: '#6f7a63', trim: '#4e5846', hair: 'none', hat: 'helmet', hatCol: '#4b5546' },
  sailor: { outfit: '#2f3b4d', trim: C.white, hair: 'none', hat: 'cap', hatCol: C.white },
  fisher: { outfit: '#C9A24C', trim: '#8d7230', hair: 'none', hat: 'cap', hatCol: '#3a4a5a', stache: 'bushy', stacheCol: '#9a8f80' },
  fsail: { outfit: '#2f3b4d', trim: C.white, hair: 'none', hat: 'beret', hatCol: '#2f3b4d' },
  pariso: { outfit: '#7b6a63', trim: C.white, hair: 'bob', hairCol: '#6a4f3a' },
});
// small additions drawn ON TOP of a person: flying helmet + goggles. (Called by personX.)
function personX(ctx, x, y, s, o = {}, t = 0) {
  const who = typeof o.who === 'string' ? CAST[o.who] : {}, oo = Object.assign({}, who, o); const hat = oo.hat;
  const h = person(ctx, x, y, s, Object.assign({}, o, hat === 'fly' ? { hat: 'none' } : {}), t);
  if (hat === 'fly' || oo.goggles) { // draw over the head in screen space via the returned head position (scene space)
    const dir = oo.dir || 1, kid = oo.kid ? 0.8 : 1, ss = s * kid, live = oo.bob === 0 || oo.still ? 0 : 1;
    const bob = live * (Math.sin(t * 2.2 + x * 0.01) * 4); const hy = -278 + (oo.headDy || 0);
    ctx.save(); ctx.translate(x, y); ctx.scale(ss, ss); ctx.translate(0, bob + hy); ctx.strokeStyle = C.ink; ctx.lineWidth = OUT; ctx.lineJoin = 'round';
    if (hat === 'fly') { ctx.fillStyle = oo.hatCol || '#6b4a2f'; ctx.beginPath(); ctx.moveTo(-86, 10); ctx.quadraticCurveTo(-96, -92, 0, -90); ctx.quadraticCurveTo(96, -92, 86, 10); ctx.quadraticCurveTo(70, -40, 0, -46); ctx.quadraticCurveTo(-70, -40, -86, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 80, 6, 18, 30, 0, 0, TAU); ctx.fill(); ctx.stroke(); } }
    if (oo.goggles) { const gy = hat === 'fly' ? -56 : -60; ctx.fillStyle = '#9fb7c4'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(dir * 10 + sx * 28, gy, 20, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.fillStyle = 'rgba(255,255,255,0.6)'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(dir * 10 + sx * 28 - 6, gy - 6, 6, 0, TAU); ctx.fill(); } ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(dir * 10 - 8, gy); ctx.lineTo(dir * 10 + 8, gy); ctx.stroke(); }
    ctx.restore();
  }
  return h;
}
// PX: the person helper every chapter uses (supports flying helmets and goggles)
const PX = (ctx, who, x, y, s, o, t) => personX(ctx, x, y, s, Object.assign({ who }, o || {}), t);

// ---------- props ----------
const inkStyle = (ctx, lw = 7) => { ctx.strokeStyle = C.ink; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; };
// sea band with moving waves; y = horizon
function sea(ctx, y, t, o = {}) {
  const g = ctx.createLinearGradient(0, y, 0, VH); g.addColorStop(0, o.top || '#8FA6A8'); g.addColorStop(1, o.bot || '#6E878C'); ctx.fillStyle = g; ctx.fillRect(0, y, VW, VH - y);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; const r = H.rng(o.seed || 31);
  for (let i = 0; i < (o.n || 46); i++) { const yy = y + 10 + Math.pow(r(), 1.4) * (VH - y), sp = 12 + (yy - y) * 0.05, x = ((r() * (VW + 200) + t * sp) % (VW + 200)) - 100, w = 18 + (yy - y) * 0.06; ctx.beginPath(); ctx.moveTo(x - w, yy); ctx.quadraticCurveTo(x - w / 2, yy - w * 0.35, x, yy); ctx.quadraticCurveTo(x + w / 2, yy + w * 0.35, x + w, yy); ctx.stroke(); }
}
// sky gradient + drifting clouds
function sky(ctx, t, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, o.h || VH); g.addColorStop(0, o.top || '#AEBFC4'); g.addColorStop(1, o.bot || '#DCD5C0'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, o.h || VH);
  if (o.clouds === false) return; ctx.fillStyle = o.cc || 'rgba(255,255,255,0.55)';
  for (let i = 0; i < (o.n || 4); i++) { const x = ((i * 620 + t * (24 + i * 7)) % (VW + 600)) - 300, y = (o.cy || 120) + i * 70 + Math.sin(i * 2.3) * 30; ctx.beginPath(); ctx.ellipse(x, y, 190, 42, 0, 0, TAU); ctx.ellipse(x + 110, y - 28, 120, 42, 0, 0, TAU); ctx.ellipse(x - 90, y - 12, 90, 30, 0, 0, TAU); ctx.fill(); }
}
// warship side view (destroyer / cruiser). bow to +x. s=1 ~ 520 px long
function ship(ctx, x, y, s = 1, o = {}) {
  const t = NOW; ctx.save(); ctx.translate(x, y + Math.sin(t * 1.6 + x * 0.01) * 5 * s); ctx.rotate(Math.sin(t * 1.1 + x) * 0.012 + (o.list || 0)); ctx.scale(s * (o.flip ? -1 : 1), s); inkStyle(ctx);
  const hull = o.col || '#5d6670';
  ctx.fillStyle = hull; ctx.beginPath(); ctx.moveTo(-260, -40); ctx.lineTo(250, -40); ctx.lineTo(290, -70); ctx.lineTo(270, 10); ctx.quadraticCurveTo(0, 30, -240, 12); ctx.lineTo(-270, -46); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = o.deck || '#7a838c'; ctx.beginPath(); ctx.rect(-150, -88, 150, 48); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.rect(30, -112, 110, 72); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.rect(60, -150, 60, 38); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3d444b'; ctx.beginPath(); ctx.rect(-90, -150, 36, 62); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.rect(-30, -140, 34, 52); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(90, -150); ctx.lineTo(90, -230); ctx.moveTo(70, -205); ctx.lineTo(110, -205); ctx.stroke();
  ctx.fillStyle = hull; for (const gx of [190, -210]) { ctx.beginPath(); ctx.roundRect(gx - 26, -66, 52, 26, 8); ctx.fill(); ctx.stroke(); ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(gx + (gx > 0 ? 20 : -20), -56); ctx.lineTo(gx + (gx > 0 ? 70 : -70), -60); ctx.stroke(); ctx.lineWidth = 6; }
  if (o.flag) { ctx.fillStyle = o.flag; ctx.beginPath(); ctx.moveTo(90, -230); for (let i = 0; i <= 6; i++) ctx.lineTo(90 - i * 12, -226 + Math.sin(t * 4 + i) * 3); for (let i = 6; i >= 0; i--) ctx.lineTo(90 - i * 12, -200 + Math.sin(t * 4 + i + 0.5) * 3); ctx.fill(); ctx.stroke(); }
  if (o.smoke !== false) { for (let i = 0; i < 6; i++) { const ph = (t * 0.3 + i / 6) % 1; ctx.fillStyle = `rgba(80,80,80,${0.45 * (1 - ph)})`; ctx.beginPath(); ctx.arc(-72 - ph * 200, -160 - ph * 120, 18 + ph * 40, 0, TAU); ctx.fill(); } }
  ctx.restore();
}
// small boat (fishing boat / yacht / launch). bow to +x. s=1 ~ 220 px
function boat(ctx, x, y, s = 1, o = {}) {
  const t = NOW; ctx.save(); ctx.translate(x, y + Math.sin(t * 2.4 + x * 0.02) * 6 * s); ctx.rotate(Math.sin(t * 1.9 + x * 0.03) * 0.04); ctx.scale(s * (o.flip ? -1 : 1), s); inkStyle(ctx, 6);
  ctx.fillStyle = o.col || '#A4573E'; ctx.beginPath(); ctx.moveTo(-110, -30); ctx.lineTo(120, -30); ctx.quadraticCurveTo(110, 10, 70, 18); ctx.lineTo(-90, 18); ctx.quadraticCurveTo(-112, 0, -110, -30); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = o.stripe || C.white; ctx.fillRect(-104, -22, 220, 9); ctx.strokeRect(-104, -22, 220, 9);
  if (o.kind === 'sail') { ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(0, -200); ctx.stroke(); ctx.fillStyle = C.white; ctx.beginPath(); ctx.moveTo(6, -196); ctx.quadraticCurveTo(70 + Math.sin(t * 2) * 6, -110, 90, -40); ctx.lineTo(6, -40); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  else { ctx.fillStyle = o.cab || '#E8DCC0'; ctx.beginPath(); ctx.rect(-50, -76, 80, 46); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9fb7c4'; ctx.fillRect(-38, -66, 22, 16); ctx.fillRect(-6, -66, 22, 16); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-10, -76); ctx.lineTo(-10, -130); ctx.stroke(); }
  if (o.men) { for (let i = 0; i < o.men; i++) { const mx = 50 + i * 22 - (o.men * 11), bob = Math.sin(t * 3 + i) * 2; ctx.fillStyle = '#8A8358'; ctx.beginPath(); ctx.roundRect(mx - 9, -48 + bob, 18, 22, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#7d7550'; ctx.beginPath(); ctx.ellipse(mx, -54 + bob, 13, 5, 0, 0, TAU); ctx.fill(); ctx.stroke(); } }
  ctx.restore();
}
// fighter plane, side view (nose to +x). kind: 'spit' (elliptical wing hint), 'hurri', 'me109', 'stuka' (gull wing), 'bomber'
function fighter(ctx, x, y, s = 1, o = {}) {
  const t = NOW; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s * (o.flip ? -1 : 1), s); inkStyle(ctx, 6);
  const col = o.col || RAF, k = o.kind || 'spit';
  if (k === 'bomber') { plane(ctx, 0, 0, 1, col, 0, { windows: '#9fb7c4' }); ctx.restore(); return; }
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(120, -4); ctx.quadraticCurveTo(116, -24, 80, -26); ctx.lineTo(-90, -16); ctx.lineTo(-118, -58); ctx.lineTo(-138, -58); ctx.lineTo(-130, -6); ctx.quadraticCurveTo(-130, 10, -96, 10); ctx.lineTo(90, 16); ctx.quadraticCurveTo(118, 14, 120, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
  // canopy
  ctx.fillStyle = '#B9CCD3'; ctx.beginPath(); ctx.moveTo(30, -24); ctx.quadraticCurveTo(10, -50, -20, -24); ctx.closePath(); ctx.fill(); ctx.stroke();
  // wing
  ctx.fillStyle = col; ctx.beginPath(); if (k === 'stuka') { ctx.moveTo(40, 6); ctx.lineTo(0, 30); ctx.lineTo(-50, 22); ctx.lineTo(-20, 4); } else { ctx.moveTo(50, 6); ctx.quadraticCurveTo(0, 34, -50, 10); } ctx.closePath(); ctx.fill(); ctx.stroke();
  if (k === 'stuka') { ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(40, 14); ctx.lineTo(44, 44); ctx.moveTo(56, 12); ctx.lineTo(60, 44); ctx.stroke(); ctx.fillStyle = '#3a3a3a'; ctx.beginPath(); ctx.ellipse(52, 48, 18, 8, 0, 0, TAU); ctx.fill(); ctx.stroke(); }
  // roundel or plain cross-free marking: RAF gets a roundel, others a plain light band
  if (o.roundel !== false && (col === RAF || o.roundel)) { ctx.fillStyle = '#3f5a8a'; ctx.beginPath(); ctx.arc(-50, -4, 13, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(-50, -4, 8, 0, TAU); ctx.fill(); ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(-50, -4, 4.5, 0, TAU); ctx.fill(); }
  else { ctx.fillStyle = 'rgba(234,223,200,0.75)'; ctx.fillRect(-70, -14, 10, 24); }
  // spinning prop
  ctx.fillStyle = '#3a3a3a'; ctx.beginPath(); ctx.ellipse(124, -4, 8, 10, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(42,42,42,0.55)'; ctx.lineWidth = 6; const pa = t * 40; ctx.beginPath(); ctx.ellipse(128, -4, 4, 44 * Math.abs(Math.cos(pa)), 0, 0, TAU); ctx.stroke();
  ctx.restore();
}
// contrail behind a moving point: pts sampled by caller as fn(u)
function trail(ctx, f, u0, u1, col = 'rgba(255,255,255,0.75)', w = 10) { ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; const n = 30; for (let i = 0; i < n; i++) { const a = lerp(u0, u1, i / n), b = lerp(u0, u1, (i + 1) / n), p = f(a), q = f(b); ctx.globalAlpha = (i / n) * 0.9; ctx.lineWidth = w * (0.4 + 0.6 * i / n); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } ctx.restore(); }
// radar mast (Chain Home) with pulsing rings
function radarMast(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 6); ctx.fillStyle = '#6b6f73';
  ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(-10, -560); ctx.lineTo(10, -560); ctx.lineTo(40, 0); ctx.stroke();
  for (let i = 0; i < 9; i++) { const y0 = -i * 62, y1 = -(i + 1) * 62, w0 = 40 - i * 3.3, w1 = 40 - (i + 1) * 3.3; ctx.beginPath(); ctx.moveTo(-w0, y0); ctx.lineTo(w1, y1); ctx.moveTo(w0, y0); ctx.lineTo(-w1, y1); ctx.moveTo(-w1, y1); ctx.lineTo(w1, y1); ctx.stroke(); }
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-90, -500 + i * 50); ctx.lineTo(90, -500 + i * 50); ctx.stroke(); }
  if (o.pulse !== false) { ctx.strokeStyle = 'rgba(210,168,76,0.9)'; for (let i = 0; i < 3; i++) { const ph = (NOW * 0.6 + i / 3) % 1; ctx.globalAlpha = 1 - ph; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, -520, 60 + ph * (o.reach || 700), -0.55 + (o.dirA || 0), 0.55 + (o.dirA || 0)); ctx.stroke(); } ctx.globalAlpha = 1; }
  ctx.restore();
}
// railway carriage (the Compiègne wagon), side view; s=1 ~ 900 px long
function carriage(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 8);
  ctx.fillStyle = '#2c2c2c'; for (const wx of [-330, -230, 230, 330]) { ctx.beginPath(); ctx.arc(wx, -10, 44, 0, TAU); ctx.fill(); ctx.stroke(); ctx.save(); ctx.translate(wx, -10); ctx.rotate(o.roll ? NOW * o.roll : 0); ctx.strokeStyle = C.grey; ctx.lineWidth = 5; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-34 * Math.cos(k), -34 * Math.sin(k)); ctx.lineTo(34 * Math.cos(k), 34 * Math.sin(k)); ctx.stroke(); } ctx.restore(); }
  ctx.fillStyle = o.col || '#5E4B3A'; ctx.beginPath(); ctx.roundRect(-450, -330, 900, 280, 16); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#4a3a2c'; ctx.beginPath(); ctx.moveTo(-470, -330); ctx.quadraticCurveTo(0, -400, 470, -330); ctx.lineTo(450, -318); ctx.quadraticCurveTo(0, -385, -450, -318); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = o.lit ? '#E8C77A' : '#BFD0D2'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.roundRect(-390 + i * 112, -280, 76, 100, 10); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = C.gold; ctx.fillRect(-440, -150, 880, 12); txt(ctx, o.label || 'WAGONS-LITS · 2419', 0, -105, 40, { f: F.fell, c: C.gold, ls: 6 });
  ctx.restore();
}
// Eiffel tower silhouette, base at (x,y); s=1 ~ 760 tall
function eiffel(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 7); ctx.fillStyle = o.col || '#6f6a60';
  ctx.beginPath(); ctx.moveTo(-230, 0); ctx.quadraticCurveTo(-90, -200, -46, -420); ctx.lineTo(-14, -740); ctx.lineTo(14, -740); ctx.lineTo(46, -420); ctx.quadraticCurveTo(90, -200, 230, 0); ctx.lineTo(150, 0); ctx.quadraticCurveTo(0, -170, -150, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.rect(-120, -250, 240, 22); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.rect(-62, -440, 124, 18); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(42,42,42,0.6)'; for (let i = 0; i < 12; i++) { const yy = -30 - i * 55, w = lerp(200, 18, i / 12); ctx.beginPath(); ctx.moveTo(-w, yy); ctx.lineTo(w * 0.6, yy - 50); ctx.moveTo(w, yy); ctx.lineTo(-w * 0.6, yy - 50); ctx.stroke(); }
  ctx.restore();
}
// concrete fort / bunker block with gun slit
function bunker(ctx, x, y, s = 1, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 7); ctx.fillStyle = o.col || '#A9A495'; ctx.beginPath(); ctx.moveTo(-160, 0); ctx.lineTo(-130, -120); ctx.quadraticCurveTo(0, -160, 130, -120); ctx.lineTo(160, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2f2f2f'; ctx.beginPath(); ctx.roundRect(-70, -90, 140, 22, 8); ctx.fill(); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.moveTo(40, -80); ctx.lineTo(130, -86); ctx.stroke(); ctx.restore(); }
// a dense forest band; y = ground line; covers the band with layered pine shapes (no snow)
function forest(ctx, y, t, o = {}) { const r = H.rng(o.seed || 61), n = o.n || 34; for (let row = 0; row < 3; row++) { for (let i = 0; i < n; i++) { const x = (i + r()) * VW / n * 1.05 - 40, s = (o.s || 1) * (0.9 + row * 0.35 + r() * 0.3), yy = y - 60 + row * 70 + r() * 30; ctx.save(); ctx.translate(x, yy); ctx.rotate(Math.sin(t * 0.8 + i + row) * 0.012); pine(ctx, 0, 0, s, false); ctx.restore(); } } }
// a carrot (for the Cat's Eyes gag)
function carrot(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); inkStyle(ctx, 6); ctx.fillStyle = '#D9822F'; ctx.beginPath(); ctx.moveTo(-26, -60); ctx.quadraticCurveTo(0, -72, 26, -60); ctx.quadraticCurveTo(14, 40, 0, 110); ctx.quadraticCurveTo(-14, 40, -26, -60); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.lineWidth = 4; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-14 + i * 3, -30 + i * 30); ctx.lineTo(6 + i * 2, -26 + i * 30); ctx.stroke(); } ctx.fillStyle = '#6B7A4B'; ctx.lineWidth = 5; for (const a of [-0.5, 0, 0.5]) { ctx.save(); ctx.translate(0, -64); ctx.rotate(a + Math.sin(NOW * 3 + a) * 0.08); ctx.beginPath(); ctx.ellipse(0, -40, 12, 42, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); } ctx.restore(); }
// searchlight beams from the ground
function searchlights(ctx, t, n = 3, o = {}) { ctx.save(); for (let i = 0; i < n; i++) { const bx = 200 + i * (VW - 400) / Math.max(1, n - 1), a = -Math.PI / 2 + Math.sin(t * 0.4 + i * 1.7) * 0.5, L = 1500; const g = ctx.createLinearGradient(bx, VH, bx + Math.cos(a) * L, VH + Math.sin(a) * L); g.addColorStop(0, 'rgba(240,235,200,0.35)'); g.addColorStop(1, 'rgba(240,235,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(bx - 10, o.y || VH); ctx.lineTo(bx + Math.cos(a - 0.05) * L, (o.y || VH) + Math.sin(a - 0.05) * L); ctx.lineTo(bx + Math.cos(a + 0.05) * L, (o.y || VH) + Math.sin(a + 0.05) * L); ctx.lineTo(bx + 10, o.y || VH); ctx.closePath(); ctx.fill(); } ctx.restore(); }
// London skyline at night/day (Big Ben + St Paul's dome + houses), y = ground
function londonSky(ctx, y, col = '#2b333b', o = {}) { const r = H.rng(o.seed || 88); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, VH); ctx.lineTo(0, y); let x = 0; while (x < VW) { const w = 60 + r() * 120, h = 60 + r() * 140; ctx.lineTo(x, y - h); ctx.lineTo(x + w, y - h); x += w; } ctx.lineTo(VW, VH); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.rect(1360, y - 420, 70, 420); ctx.fill(); ctx.beginPath(); ctx.moveTo(1350, y - 420); ctx.lineTo(1395, y - 520); ctx.lineTo(1440, y - 420); ctx.fill(); ctx.beginPath(); ctx.arc(620, y - 260, 120, Math.PI, 0); ctx.fill(); ctx.beginPath(); ctx.rect(500, y - 260, 240, 260); ctx.fill(); ctx.beginPath(); ctx.rect(606, y - 420, 28, 60); ctx.fill();
  if (o.lit) { ctx.fillStyle = 'rgba(232,199,122,0.75)'; const r2 = H.rng(9); for (let i = 0; i < 70; i++) { const wx = r2() * VW, wy = y - 20 - r2() * 120; if (((NOW * 0.2 + i * 0.37) % 1) < 0.8) ctx.fillRect(wx, wy, 10, 14); } } if (o.clock) { ctx.fillStyle = '#E8DCC0'; ctx.beginPath(); ctx.arc(1395, y - 360, 24, 0, TAU); ctx.fill(); } }
// beach ground + dunes (Dunkirk)
function beach(ctx, y, t) { ctx.fillStyle = '#D8C89F'; ctx.fillRect(0, y, VW, VH - y); ctx.fillStyle = '#CDBB8E'; ctx.beginPath(); ctx.moveTo(0, y + 40); for (let x = 0; x <= VW; x += 80) ctx.lineTo(x, y + 40 + Math.sin(x * 0.01) * 18); ctx.lineTo(VW, VH); ctx.lineTo(0, VH); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 6; ctx.beginPath(); for (let x = 0; x <= VW; x += 30) ctx.lineTo(x, y + 6 + Math.sin(x * 0.02 + t * 1.5) * 6); ctx.stroke(); }
// columns of smoke rising (burning oil tanks)
function smokeCols(ctx, t, xs, y, o = {}) { for (const x0 of xs) for (let i = 0; i < 12; i++) { const ph = (t * 0.12 + i / 12) % 1, x = x0 + ph * 260 + Math.sin(t * 0.5 + i) * 30, yy = y - ph * 700, r = 40 + ph * 140; ctx.fillStyle = `rgba(${o.c || '44,44,44'},${0.55 * (1 - ph)})`; ctx.beginPath(); ctx.arc(x, yy, r, 0, TAU); ctx.fill(); } }
// tally board / counter of big digits that ticks to a value
function bigCounter(ctx, x, y, val, px, o = {}) { const s = Math.round(val).toLocaleString('en-GB'); big(ctx, (o.pre || '') + s + (o.post || ''), x, y, px, 1, { c: o.c || C.paper, nopop: true }); }
// a vertical "slot" for a date stamp at top-left (screen space, outside the camera)
function dateTag(ctx, s, p = 1) { chip(ctx, s, p, { col: C.slate, px: 40 }); }

// ---------- scene framework ----------
const SCN = [], FX = [], CHAP = [];
let LEAD = 0;
const at = (line, word, n) => (word ? wordT(LN(line), word, n || 0) : S(LN(line)));
// sc(when, draw, o): when = line prefix | [line prefix, word, n] | number (seconds). The scene starts 0.12 s before.
const sc = (line, draw, o = {}) => { const a = (Array.isArray(line) ? at(...line) : typeof line === 'number' ? line : at(line)) - (o.lead == null ? 0.12 : o.lead); SCN.push(Object.assign({ a: Math.max(0, a), draw, id: Array.isArray(line) ? line.join('/') : String(line) }, o)); return a; };
const fx = (name, time, o) => FX.push([name, time, o || {}]);
const vign = (ctx, a = 0.35) => { const g = ctx.createRadialGradient(VW / 2, VH / 2, 400, VW / 2, VH / 2, 1150); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(20,20,20,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); };
const flatBg = (ctx, top, bot) => { const g = ctx.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); };
const bustY = VH + 250;
const wood = (ctx, a = '#6f563d', b = '#5d4732') => { ctx.fillStyle = a; ctx.fillRect(0, 0, VW, VH); const r = H.rng(44); for (let i = 0; i < 9; i++) { ctx.fillStyle = i % 2 ? b : a; ctx.fillRect(0, i * 124, VW, 124); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(0, i * 124, VW, 5); ctx.fillStyle = 'rgba(0,0,0,0.10)'; for (let j = 0; j < 3; j++) { const x = r() * VW; ctx.fillRect(x, i * 124, 5, 124); } } vign(ctx, 0.4); };
// map shot: camera eases from c0 to c1 across the scene (plus a slow push), st(t, lt) returns drawMap state
function mapShot(ctx, t, lt, s, c0, c1, st, after) { const u = eio(clamp(lt / Math.max(1.5, Math.min(s.d, 6)))); const cam = camMix(CAM[c0] || c0, CAM[c1 || c0] || c1 || c0, u); drawMap(ctx, cam, st ? st(t, lt, cam) : {}, t); if (after) after(cam); return cam; }
// chapter card scene at the start of a chapter (voice starts LEAD seconds in)
function chapterOpen(num, title, years, o = {}) { CHAP.push({ num, title, years }); sc(0, (ctx, t, lt) => chapterCard(ctx, t, lt, num, title, years, o), { lead: 0, cardEnd: true, nopush: true, id: 'card' }); }

// ---------- dispatch, sound, export ----------
function kitExport(o = {}) {
  { const last = new Map(); SCN.forEach((s, i) => last.set(s.a.toFixed(3), i)); const keep = SCN.filter((s, i) => last.get(s.a.toFixed(3)) === i); SCN.length = 0; keep.forEach((s) => SCN.push(s)); }
  SCN.sort((x, y) => x.a - y.a); SCN.forEach((s, i) => { s.b = i < SCN.length - 1 ? SCN[i + 1].a : DURATION + 1; s.d = s.b - s.a; s.i = i; });
  const BEATS = SCN.map((s) => ({ id: s.id, s: Math.max(0, +s.a.toFixed(2)), e: +Math.min(DURATION, s.b).toFixed(2) }));
  const off = o.timeOffset || 0; // continuous drift across chapters
  function explainer(ctx, W, H_, t) {
    ctx.save(); ctx.scale(W / VW, H_ / VH);
    let s = SCN[0]; for (const x of SCN) { if (x.a <= t) s = x; else break; }
    const lt = t - s.a;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, VW, VH); ctx.clip();
    NOW = t; BASE = ctx.getTransform();
    { const T = t + off, kd = 1.036 + 0.018 * Math.sin(T * 0.31 + 1) + 0.007 * Math.sin(T * 0.83), dx = (kd - 1) * 960 * 0.5 * Math.sin(T * 0.23), dy = (kd - 1) * 540 * 0.45 * Math.sin(T * 0.37 + 2);
      let k = kd; if (!s.nopush) { const u = clamp(lt / s.d); k *= 1 + 0.03 * (s.i % 2 ? u : 1 - u); }
      if (s.punch) { k *= 1 + 0.05 * Math.exp(-Math.pow((lt - s.punch) * 4, 2)); }
      ctx.translate(VW / 2 + dx, VH / 2 + dy); ctx.scale(k, k); ctx.rotate(Math.sin(T * 0.19) * 0.002); ctx.translate(-VW / 2, -VH / 2); }
    SCENE_INV = ctx.getTransform().inverse();
    s.draw(ctx, t, lt, s);
    ctx.restore();
    if (s.hud) s.hud(ctx, t, lt, s);
    ctx.restore(); finish(ctx);
  }
  function scoreSound(k) {
    for (const [n, time, oo] of FX) { if (time > -0.5 && time < DURATION - 0.05) k.play(n, Math.max(0.03, time), oo); }
    SCN.forEach((s, i) => { if (i && s.a > 0.5 && !s.quiet && !s.cardEnd) k.play('swish', s.a, { gain: 0.14, minor: true, dur: 0.12 }); });
    SCN.forEach((s) => { if (s.cardEnd) ['D4', 'A4', 'D5'].forEach((n, i) => k.tone(s.a + 0.12 + i * 0.13, { f: n, type: 'triangle', dur: 0.9, gain: 0.11, a: 0.01, verb: 0.3, filter: 'lowpass', f2: 1800 }));
      if (s.quiet) { const d = Math.min(6, s.d); k.tone(s.a + 0.1, { f: 'D3', type: 'sine', dur: d, gain: 0.07, a: 0.6, hold: d * 0.5, verb: 0.3, minor: true }); k.tone(s.a + 0.1, { f: 'A3', type: 'sine', dur: d, gain: 0.035, a: 0.8, hold: d * 0.5, verb: 0.3, minor: true }); } });
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.VIDEO_W = VW; window.VIDEO_H = VH; window.CHAPTERS = CHAP; window.__SCN = SCN;
  if (o.thumbnail) window.thumbnail = (ctx, W, H_) => { ctx.save(); ctx.scale(W / VW, H_ / VH); NOW = 0.5; BASE = ctx.getTransform(); SCENE_INV = ctx.getTransform().inverse(); o.thumbnail(ctx); ctx.restore(); finish(ctx, true); };
}
// load fonts early (lesson: cached text masks before fonts load used the fallback)
try { for (const f of ['400 40px "Alfa Slab One"', '400 40px "Patrick Hand"', '700 40px "Kalam"', '600 40px "Fredoka"', '400 40px "IM Fell English SC"']) document.fonts.load(f); } catch (e) { }
