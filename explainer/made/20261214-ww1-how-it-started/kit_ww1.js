
// =====================================================================================================
// WW1 EXTENSIONS: halftone print layer, 1914 map, 1914 cast, props, case-file furniture.
// =====================================================================================================
// ---------- halftone ----------
// dotPat(col, step, k, ang): a repeating tile of dots (radius = k*step) on a rotated screen. Cached.
function dotPat(col, step = 20, k = 0.3, ang = 0.26) {
  const key = 'dp' + col + step + k + ang; let cv = cache[key];
  if (!cv) { const n = 4, sz = Math.round(step * n); cv = document.createElement('canvas'); cv.width = sz; cv.height = sz; const c = cv.getContext('2d'); c.fillStyle = col;
    // a square tile can't hold a rotated grid exactly; use a 45-degree screen (works for any tile) when ang is far from 0
    const diag = Math.abs(ang) > 0.4; for (let i = -1; i <= n; i++) for (let j = -1; j <= n; j++) { const x = (i + (diag && (j & 1) ? 0.5 : 0)) * step, y = j * step * (diag ? 0.5 : 1) * 2; for (const [dx, dy] of [[0, 0]]) { c.beginPath(); c.arc(x + dx, y + dy, step * k, 0, TAU); c.fill(); } }
    cache[key] = cv; }
  return (DOTCTX || document.createElement('canvas').getContext('2d')).createPattern(cv, 'repeat');
}
let DOTCTX = null;
// halftone fill of a region with a density that falls off from a point (radial) - drawn as real dots (for halos / big numerals)
function dotsRadial(ctx, cx, cy, r0, col, step = 24, kmax = 0.62, o = {}) {
  ctx.save(); ctx.fillStyle = col; const a = o.ang || 0.26, ca = Math.cos(a), sa = Math.sin(a), R = r0;
  const n = Math.ceil(R / step) + 1; for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const u = i * step, v = j * step, x = cx + u * ca - v * sa, y = cy + u * sa + v * ca, d = Math.hypot(x - cx, y - cy) / R; if (d > 1) continue; const k = kmax * (o.invert ? d : 1 - d); if (k < 0.04) continue; ctx.beginPath(); ctx.arc(x, y, step * k, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// edge dots: crowd the frame border (tension). amount 0..1
function dotsEdge(ctx, col, amount = 0.6, step = 26) {
  ctx.save(); ctx.fillStyle = col; for (let y = step / 2; y < VH; y += step) for (let x = step / 2 + ((y / step) & 1 ? step / 2 : 0); x < VW; x += step) { const ex = Math.min(x, VW - x) / (VW * 0.5), ey = Math.min(y, VH - y) / (VH * 0.5), e = Math.min(ex, ey * 1.2), k = amount * clamp(1 - e * 3.2) * 0.62; if (k < 0.05) continue; ctx.beginPath(); ctx.arc(x, y, step * k, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// paper overlay (multiply): cream sheet, low mottling, a centre fold, light edge dots, specks. Built once.
const texOverlay14 = () => cached('tex14', VW, VH, (c, w, h) => {
  const s = 4, sw = w / s, sh = h / s, im = c.createImageData(sw, sh), d = im.data, r = H.rng(15), N3 = H.makeNoise(41);
  for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
    const b = N3.fbm2(x * 0.02, y * 0.02, 4) * 0.5 + (r() - 0.5) * 0.12, ex = Math.min(x, sw - x) / sw, ey = Math.min(y, sh - y) / sh, edge = Math.pow(clamp(1 - Math.min(ex, ey * 1.4) * 7), 2);
    const v = clamp(1 + b * 0.12 - edge * 0.16, 0, 1), i = (y * sw + x) * 4; d[i] = 255 * v; d[i + 1] = 255 * clamp(v - 0.012 - edge * 0.03); d[i + 2] = 255 * clamp(v - 0.04 - edge * 0.07); d[i + 3] = 255;
  }
  const t = document.createElement('canvas'); t.width = sw; t.height = sh; t.getContext('2d').putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.drawImage(t, 0, 0, w, h);
  c.globalAlpha = 0.09; c.strokeStyle = '#5a4a30'; c.lineWidth = 4; c.beginPath(); c.moveTo(w * 0.5 + 6, 0); c.lineTo(w * 0.5 - 4, h); c.stroke(); c.globalAlpha = 0.05; c.lineWidth = 2; c.beginPath(); c.moveTo(0, h * 0.5); c.lineTo(w, h * 0.5 + 5); c.stroke();
  c.globalAlpha = 0.16; dotsEdge(c, '#6b5638', 0.55, 24);
  c.globalAlpha = 0.2; c.fillStyle = '#6a5636'; for (let i = 0; i < 300; i++) { c.beginPath(); c.arc(r() * w, r() * h, r() * 1.6 + 0.4, 0, TAU); c.fill(); }
  c.globalAlpha = 1;
});
// dust on the print: specks reseeded every 2 frames (screen space, after the multiply)
function dust14(ctx) { const f = Math.floor(NOW * 15), r = H.rng(500 + f); ctx.globalCompositeOperation = 'source-over'; for (let i = 0; i < 70; i++) { ctx.fillStyle = i % 5 ? 'rgba(250,243,225,0.55)' : 'rgba(36,31,28,0.35)'; const x = r() * VW, y = r() * VH, rr_ = r() * 1.8 + 0.6; ctx.beginPath(); ctx.arc(x, y, rr_, 0, TAU); ctx.fill(); } }

// ---------- headline with misregistration shadow (Halftone Dossier type) ----------
function big(ctx, s, x, y, px, p = 1, o = {}) {
  if (p <= 0) return; ctx.save(); const al = o.al || 'center'; { let w = tw(ctx, s, px) + px * 0.25; if (w > VW - 200) { px *= (VW - 200) / w; w = VW - 200; } const x0 = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x, d = keepIn(ctx, x0 - 30, y - px * 0.62, x0 + w + 30, y + px * 0.62); x += d[0]; y += d[1]; }
  ctx.translate(x, y); const k = o.nopop ? 1 : 0.6 + 0.4 * clamp(p); { const q = o.nopop ? 1 : 1 + Math.sin(NOW * 2.3 + x * 0.01) * 0.012; ctx.scale(k * q, k * q); } ctx.rotate((o.rot || 0) + (o.nopop ? 0 : Math.sin(NOW * 1.5 + y * 0.01) * 0.01)); ctx.globalAlpha = clamp(p * 2);
  const off = px * 0.07; ctx.save(); ctx.globalCompositeOperation = 'multiply'; txt(ctx, s, off, off, px, { c: o.sh || C.over, al }); ctx.restore();
  txt(ctx, s, 0, 0, px, { c: o.c || C.paper, st: o.st || C.ink, sw: px * 0.12, al }); txt(ctx, s, 0, 0, px, { c: o.c || C.paper, al });
  // dots inside the glyphs (halftone-filled type) for light headlines
  if (!o.nodots) { ctx.save(); font(ctx, F.slab, px); ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.globalCompositeOperation = 'source-atop'; ctx.restore(); }
  ctx.restore();
}
// ---------- rough rubber stamp (cached per text) ----------
function stamp(ctx, s, x, y, p = 1, o = {}) {
  if (p <= 0) return; const px = o.px || 90, col = o.col || C.red, w = tw(ctx, s, px) + px * 0.9, hh = px * 1.56, key = 'st' + s + px + col;
  const cv = cached(key, Math.ceil(w + px), Math.ceil(hh + px), (c, cw, ch) => { c.translate(cw / 2, ch / 2); c.strokeStyle = col; c.lineWidth = px * 0.1; rr(c, -w / 2, -hh / 2, w, hh, px * 0.14); c.stroke(); c.lineWidth = px * 0.04; rr(c, -w / 2 + px * 0.12, -hh / 2 + px * 0.12, w - px * 0.24, hh - px * 0.24, px * 0.08); c.stroke(); txt(c, s, 0, px * 0.04, px, { c: col }); c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalCompositeOperation = 'destination-out'; const r = H.rng(s.length * 31 + px); for (let i = 0; i < cw * ch / 140; i++) { c.globalAlpha = 0.25 + r() * 0.6; c.beginPath(); c.arc(r() * cw, r() * ch, r() * px * 0.035 + 0.6, 0, TAU); c.fill(); } c.globalAlpha = 1; });
  const k = 1 + (1 - eout(clamp(p))) * 1.6; ctx.save(); if (p >= 1) { const d = keepIn(ctx, x - w / 2 - 20, y - px, x + w / 2 + 20, y + px); x += d[0]; y += d[1]; } ctx.translate(x, y); ctx.rotate(o.rot == null ? -0.12 : o.rot); ctx.scale(k, k); ctx.globalAlpha = clamp(p * 1.5) * 0.93;
  if (o.fill) { ctx.fillStyle = o.fill; rr(ctx, -w / 2, -hh / 2, w, hh, px * 0.14); ctx.fill(); }
  ctx.drawImage(cv, -cv.width / 2, -cv.height / 2); ctx.restore();
}
// ---------- case-file chapter card ----------
function chapterCard(ctx, t, lt, num, title, years, o = {}) {
  ctx.fillStyle = C.navy; ctx.fillRect(0, 0, VW, VH); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = dotPat('#3d4e68', 24, 0.34, 0.79); ctx.fillRect(0, 0, VW, VH); ctx.restore();
  const p = eout(win(lt, 0, 0.4)); ctx.save(); ctx.translate(VW / 2 + (1 - p) * 900, VH / 2 + 20); ctx.rotate(-0.025 + Math.sin(lt * 0.7) * 0.004);
  // folder
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; rr(ctx, -760 + 18, -380 + 22, 1520, 800, 18); ctx.fill();
  ctx.fillStyle = '#D9BF86'; ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-760, -340); ctx.lineTo(-760, 420); ctx.lineTo(760, 420); ctx.lineTo(760, -340); ctx.lineTo(-120, -340); ctx.lineTo(-170, -400); ctx.lineTo(-700, -400); ctx.lineTo(-740, -340); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.clip(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat('#a07a3c', 20, 0.22, 0.79); ctx.fillRect(-800, -420, 1600, 880); ctx.restore();
  txt(ctx, 'CASE FILE  1914 / ' + num.replace(/[^0-9]/g, '').padStart(2, '0'), -700, -366, 34, { f: F.mono, al: 'left', c: C.ink });
  // giant numeral in halftone behind the title
  ctx.save(); font(ctx, F.slab, 520); ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgba(160,110,50,0.25)'; ctx.fillText(num.replace(/[^0-9]/g, ''), 720, 40); ctx.restore();
  txt(ctx, num.toUpperCase(), -680, -230, 52, { f: F.mono, al: 'left', c: C.ox });
  const lines = [].concat(title); let px = o.px || (lines.length > 1 ? 120 : 132); for (const l of lines) { const w = tw(ctx, l, px); if (w > 1300) px *= 1300 / w; }
  lines.forEach((l, i) => { const y = -60 + (i - (lines.length - 1) / 2) * px * 1.08; ctx.save(); ctx.globalCompositeOperation = 'multiply'; txt(ctx, l, -680 + px * 0.06, y + px * 0.06, px, { al: 'left', c: C.over }); ctx.restore(); txt(ctx, l, -680, y, px, { al: 'left', c: C.ink }); });
  ctx.fillStyle = C.ink; ctx.fillRect(-680, 150, 640, 7); txt(ctx, years, -680, 222, 60, { f: F.mono, al: 'left', c: C.ink });
  stamp(ctx, 'OPEN', 470, 260, win(lt, 0.45, 0.7), { px: 84, col: C.red, rot: -0.16 });
  ctx.restore();
}

// ---------- 1914 map ----------
const VOSGES = [[7.0, 47.48], [7.05, 47.7], [7.0, 47.95], [7.15, 48.1], [7.05, 48.35], [7.15, 48.5], [6.8, 48.62], [6.55, 48.78], [6.3, 48.95], [6.05, 49.05], [5.95, 49.3], [5.95, 49.47]];
const RUSGER = [[21.05, 56.07], [21.7, 55.95], [22.2, 55.6], [22.9, 55.05], [22.8, 54.63], [22.8, 54.35], [22.5, 53.95], [21.6, 53.45], [21.0, 53.25], [20.2, 53.15], [19.6, 53.25], [19.3, 53.1], [18.9, 52.95], [18.6, 52.6], [18.3, 52.25], [18.1, 51.85], [18.2, 51.4], [18.5, 51.05], [19.0, 50.9], [19.1, 50.5], [19.2, 50.25]];
const RUSAH = [[19.2, 50.25], [19.9, 50.2], [20.6, 50.3], [21.4, 50.5], [21.9, 50.65], [22.6, 50.35], [23.5, 50.45], [24.1, 50.65], [24.6, 50.5], [25.3, 50.15], [25.8, 49.8], [26.2, 49.4], [26.3, 48.75], [26.6, 48.25]];
const ROMAH = [[26.6, 48.25], [26.2, 47.9], [25.9, 47.4], [25.6, 47.1], [26.0, 46.6], [26.3, 46.0], [26.0, 45.6], [25.4, 45.4], [24.6, 45.35], [23.7, 45.45], [23.0, 45.0], [22.4, 44.65]];
const SERAH = [[22.4, 44.65], [22.0, 44.6], [21.4, 44.75], [20.5, 44.82], [19.9, 44.85], [19.35, 44.88], [19.2, 44.4], [19.35, 43.9], [19.5, 43.6]];
const MNEAH = [[19.5, 43.6], [19.25, 43.45], [18.9, 43.3], [18.6, 42.95], [18.5, 42.6], [18.55, 42.45], [18.8, 42.35], [19.05, 42.12]];
const ITAAH = [[13.25, 45.72], [13.4, 46.0], [13.5, 46.2], [13.35, 46.35], [12.7, 46.65], [12.25, 46.6], [11.95, 46.3], [11.65, 45.95], [11.25, 45.75], [10.85, 45.82], [10.55, 45.95], [10.5, 46.25], [10.45, 46.55], [10.45, 46.85]];
const BULSER = [[22.68, 44.2], [22.4, 43.8], [22.95, 43.2], [22.35, 42.4], [22.9, 41.85], [22.95, 41.3]];
Object.assign(POLY, {
  rus: [[14, 73], [60, 73], [60, 41.3], [41.5, 41.3], [41.5, 43], [29.5, 44.5], [25, 47], [14, 47]],
  fra14: [[-1.8, 43.4], [-1, 43], [0.7, 42.7], [1.8, 42.45], [3.15, 42.45], [3.5, 42], [7.5, 43], [7.5, 43.8], [7.7, 44.15], [6.9, 44.4], [7, 45.1], [6.8, 45.8], [7, 45.9], [6.8, 46.4], [6.1, 46.2], [6.1, 46.4], [6.9, 47.3], ...VOSGES, [5.8, 49.55], [4.9, 49.8], [4.8, 50.15], [4.2, 49.97], [4.1, 50.3], [3.3, 50.5], [2.55, 51.1], [2, 51.3], [-2, 50.2], [-6, 48.8], [-5.5, 47], [-2.5, 45], [-2.3, 43.5]],
  ger14: [[7.5, 55.47], [8.6, 55.45], [9.3, 55.45], [9.65, 55.45], [9.75, 55.0], [10.0, 54.75], [10.9, 54.55], [11.4, 54.52], [12.0, 54.4], [14.5, 54.9], [18, 55.2], [20.5, 56.2], ...RUSGER, [18.6, 50.0], ...B.gercze.slice(1), ...B.geraut.slice(1), [8.6, 47.75], [7.6, 47.6], ...VOSGES, [6.4, 49.45], ...B.gerlow.slice(1), [6.9, 53.6], [6.5, 54]],
  ah: [...rev(B.geraut), ...rev(B.gercze).slice(1), [18.6, 50.0], ...RUSAH, ...ROMAH.slice(1), ...SERAH.slice(1), ...MNEAH.slice(1), [18.6, 42.0], [17.8, 42.2], [16.0, 42.55], [14.6, 43.45], [13.6, 44.6], [13.2, 45.0], [13.05, 45.5], ...ITAAH, [9.6, 47.05], [9.55, 47.3]],
  rom14: [...rev(ROMAH), [27.3, 47.8], [27.8, 47.3], [28.2, 46.7], [28.15, 46.0], [28.2, 45.45], [29.7, 45.35], [30.5, 45.3], [30, 43.4], [28.6, 43.35], [27.9, 43.55], [27.2, 43.9], [26.55, 44.05], [25.4, 43.65], [24.5, 43.7], [23.5, 43.8], [22.68, 44.2]].reverse(),
  ser: [...rev(SERAH), ...BULSER.slice(0).reverse().reverse().slice(0), [22.2, 41.15], [21.0, 40.85], [20.75, 41.1], [20.55, 41.6], [20.55, 42.15], [20.1, 42.55], [20.2, 42.95], [19.75, 43.25], [19.5, 43.6]],
  mne: [[18.5, 42.6], [18.6, 42.95], [18.9, 43.3], [19.25, 43.45], [19.5, 43.6], [19.75, 43.25], [20.2, 42.95], [20.1, 42.55], [19.7, 42.55], [19.4, 42.3], [19.37, 41.86], [18.95, 41.75], [19.05, 42.12], [18.8, 42.35], [18.55, 42.45]],
  alb14: [[19.37, 41.86], [19.4, 42.3], [19.7, 42.55], [20.1, 42.55], [20.55, 42.15], [20.55, 41.6], [20.75, 41.1], [21.0, 40.85], [20.65, 40.1], [20.0, 39.65], [19.0, 39.7], [18.9, 41.9]],
  gre14: [[19.3, 39.9], [20.0, 39.65], [20.65, 40.1], [21.0, 40.85], [22.2, 41.15], [22.95, 41.3], [23.8, 41.4], [24.3, 41.5], [24.75, 40.85], [25.5, 40], [26, 35.5], [19.3, 35.5]],
  bul14: [[22.68, 44.2], [23.5, 43.8], [24.5, 43.7], [25.4, 43.65], [26.55, 44.05], [27.2, 43.9], [27.9, 43.55], [28.6, 43.35], [29, 43.3], [29, 42.0], [27.95, 42.0], [27.0, 41.95], [26.35, 41.75], [26.3, 41.25], [26.05, 40.75], [25.5, 40.3], [24.75, 40.85], [24.3, 41.5], [23.8, 41.4], [22.95, 41.3], [22.9, 41.85], [22.35, 42.4], [22.95, 43.2], [22.4, 43.8]],
  dnk14: [[7.5, 55.45], [9.3, 55.45], [9.65, 55.45], [9.75, 55.0], [10.0, 54.75], [10.9, 54.55], [11.4, 54.52], [12.0, 54.4], [13, 54.9], [12.75, 55.5], [12.62, 56.03], [12.2, 56.4], [11.3, 57.3], [10.8, 58], [7.5, 57.5]],
  bos: [[15.75, 45.2], [16.5, 45.2], [17.3, 45.15], [18.5, 45.1], [19.35, 44.88], [19.2, 44.4], [19.35, 43.9], [19.5, 43.6], [19.25, 43.45], [18.9, 43.3], [18.6, 42.95], [18.5, 42.6], [17.6, 43.0], [17.2, 43.4], [16.3, 44.0], [15.75, 44.7]],
  al: [[7.0, 47.48], [7.6, 47.6], [7.8, 48.2], [8.2, 48.95], [7.4, 49.15], [6.7, 49.2], [6.4, 49.45], [5.95, 49.47], [5.95, 49.3], [6.05, 49.05], [6.3, 48.95], [6.55, 48.78], [6.8, 48.62], [7.15, 48.5], [7.05, 48.35], [7.15, 48.1], [7.0, 47.95], [7.05, 47.7]],
  eprus: [[19.6, 54.4], [19.3, 53.1], [22.8, 53.2], [23, 56.2], [19.6, 56]],
});
ORDER.length = 0; ORDER.push('rus', 'tur', 'esp', 'prt', 'nor', 'swe', 'ita', 'che', 'fra14', 'bel', 'lux', 'nld', 'dnk14', 'ger14', 'ah', 'rom14', 'ser', 'mne', 'bul14', 'gre14', 'alb14', 'gbr', 'eire', 'nire');
const INK14 = ['ger14', 'ah', 'fra14', 'ser', 'rus'];
for (const k in BASECOL) delete BASECOL[k];
const COL14 = { rus: C.green, fra14: C.blue, gbr: C.khaki, eire: C.khaki, nire: C.khaki, ger14: C.slate, ah: C.must, tur: '#9C8466', ser: C.ox, mne: '#C7766A', bel: '#D9B78A', ita: '#AFB39C' };
Object.assign(BASECOL, COL14);
Object.assign(CITY, { sarajevo: [18.41, 43.86], belgrade: [20.46, 44.82], budapest: [19.04, 47.5], petersburg: [30.3, 59.94], liege: [5.57, 50.63], mons: [3.95, 50.45], tannenberg: [20.1, 53.5], versailles: [2.13, 48.8], constantinople: [28.98, 41.01], verdun: [5.38, 49.16], ypres: [2.88, 50.85], antwerp: [4.4, 51.22], basel: [7.59, 47.56], nieuport: [2.75, 51.13], reims: [4.03, 49.26] });
Object.assign(LABELPOS, { ger14: [10.4, 51.3, 'GERMANY'], ah: [17.8, 47.6, 'AUSTRIA-HUNGARY'], rus: [32, 55.5, 'RUSSIA'], fra14: [2.4, 46.9, 'FRANCE'], ser: [21.0, 43.4, 'SERBIA'], tur: [33, 39.5, 'OTTOMAN EMPIRE'], bel: [4.6, 50.7, 'BELGIUM'], rom14: [25.3, 44.6, 'ROMANIA'], bul14: [25.3, 42.7, 'BULGARIA'], gre14: [22, 39.4, 'GREECE'], mne: [19.25, 42.8, 'MONT.'], bos: [17.9, 44.2, 'BOSNIA'], al: [7.1, 48.7, 'ALSACE-LORRAINE'], eprus: [21.0, 54.15, 'E. PRUSSIA'], dnk14: [9.3, 56.1, 'DENMARK'], ita: [12.4, 43.3, 'ITALY'], gbr: [-1.6, 52.9, 'BRITAIN'] });
Object.assign(CAM, { eu14: { lon: 15, lat: 49.5, z: 31 }, euw14: { lon: 9, lat: 50, z: 42 }, balkans: { lon: 19.6, lat: 44.2, z: 92 }, bosnia: { lon: 18.6, lat: 44.0, z: 170 }, west14: { lon: 4.6, lat: 49.8, z: 92 }, belg: { lon: 5.0, lat: 50.5, z: 150 }, paris14: { lon: 3.2, lat: 49.0, z: 140 }, east14: { lon: 21.5, lat: 53.0, z: 72 }, front: { lon: 4.3, lat: 49.6, z: 64 }, alsace: { lon: 6.6, lat: 48.6, z: 170 }, vienna: { lon: 16.5, lat: 47.0, z: 60 }, twofront: { lon: 14, lat: 50.5, z: 36 } });

// ---------- 1914 cast ----------
Object.assign(CAST, {
  wil: { outfit: '#6E7468', trim: C.gold, hair: 'none', hat: 'pickel', hatCol: '#3a3d38', stache: 'up', name: 'KAISER WILHELM II', buttons: true },
  fj: { outfit: '#E6E0D0', trim: C.gold, hair: 'bald', hairCol: '#e8e4da', stache: 'bushy', stacheCol: '#eeeae0', mutton: '#eeeae0', name: 'FRANZ JOSEPH', buttons: true, sash: '#B3362A' },
  ff: { outfit: '#9FB3C4', trim: C.gold, hair: 'none', hat: 'plume', hatCol: '#5d6a74', stache: 'up', stacheCol: '#3a2f26', name: 'FRANZ FERDINAND', buttons: true },
  sop: { outfit: '#F1EBDD', trim: C.white, hair: 'bob', hairCol: '#5a4030', hat: 'lady', hatCol: '#F6F1E6', name: 'SOPHIE', dress: true },
  prin: { outfit: '#4A4640', trim: C.white, hair: 'thick', hairCol: '#2b2622', name: 'GAVRILO PRINCIP', collar: true, thin: true },
  nic: { outfit: '#5E6F5A', trim: C.gold, hair: 'side', hairCol: '#6a5038', stache: 'thin', stacheCol: '#6a5038', beard: 'short', name: 'TSAR NICHOLAS II', buttons: true },
  geo: { outfit: '#2C3A50', trim: C.gold, hair: 'side', hairCol: '#5a4632', stache: 'thin', stacheCol: '#5a4632', beard: 'short', name: 'KING GEORGE V', buttons: true },
  bis: { outfit: '#3E4A5C', trim: C.gold, hair: 'none', hat: 'pickel', hatCol: '#2e3036', stache: 'big', stacheCol: '#d9d2c4', name: 'BISMARCK', buttons: true, fat: 1.15 },
  vic: { outfit: '#2b2a2c', trim: C.white, hair: 'bob', hairCol: '#e0dcd2', hat: 'crown', hatCol: C.gold, name: 'QUEEN VICTORIA', fat: 1.2, dress: true },
  mol14: { outfit: '#6E7468', trim: C.gold, hair: 'bald', hairCol: '#b8b2a4', name: 'MOLTKE', buttons: true, worried: true },
  jof: { outfit: '#2F3D57', trim: C.gold, hair: 'none', hat: 'kepi', hatCol: '#2F3D57', kepiTop: '#B3362A', stache: 'bushy', stacheCol: '#eeeae0', name: 'JOFFRE', buttons: true, fat: 1.38, legs: '#B3362A' },
  gal: { outfit: '#2F3D57', trim: C.gold, hair: 'none', hat: 'kepi', hatCol: '#2F3D57', kepiTop: '#2F3D57', stache: 'thin', stacheCol: '#d8d2c4', glasses: true, name: 'GALLIENI', buttons: true, legs: '#B3362A' },
  pot: { outfit: '#8FA0AE', trim: C.gold, hair: 'none', hat: 'cap', hatCol: '#6f7f8c', stache: 'up', stacheCol: '#4a3a2c', name: 'GENERAL POTIOREK', buttons: true },
  loj: { outfit: '#55504a', trim: '#3a3632', hair: 'none', hat: 'cap', hatCol: '#3a3632', stache: 'thin', name: 'THE DRIVER' },
  cab: { outfit: '#5a5248', trim: C.white, hair: 'side', hairCol: '#2b2622', name: 'ČABRINOVIĆ', collar: true },
  apis: { outfit: '#6B6550', trim: C.gold, hair: 'none', hat: 'sajk', hatCol: '#5a5444', stache: 'big', stacheCol: '#2b2622', name: '"APIS"', buttons: true, fat: 1.3 },
  beth: { outfit: '#2f3136', trim: C.white, hair: 'bald', hairCol: '#9a948a', beard: 'goatee', beardCol: '#9a948a', name: 'BETHMANN HOLLWEG', collar: true, tie: C.ink },
  grey: { outfit: '#3a3a3e', trim: C.white, hair: 'side', hairCol: '#7a6a58', name: 'SIR EDWARD GREY', collar: true, tie: C.ink },
  poi: { outfit: '#2f3136', trim: C.white, hair: 'bald', hairCol: '#8a8070', beard: 'short', beardCol: '#8a8070', stache: 'thin', stacheCol: '#8a8070', name: 'POINCARÉ', collar: true, tie: C.ink },
  ber: { outfit: '#2f3136', trim: C.white, hair: 'slick', hairCol: '#5a4e40', stache: 'thin', name: 'COUNT BERCHTOLD', collar: true, bow: C.white },
  mayor: { outfit: '#2f3136', trim: C.white, hair: 'bald', hairCol: '#6a5a48', stache: 'big', name: 'THE MAYOR', collar: true, fez: true, hat: 'fez', hatCol: '#A8392C' },
  gsol: { outfit: '#7A7E70', trim: '#5b5f53', hair: 'none', hat: 'pickel', hatCol: '#4a4d45' },
  fsol: { outfit: '#3F5F8F', trim: '#2F4A73', hair: 'none', hat: 'kepi', hatCol: '#2F4A73', kepiTop: '#B3362A', legs: '#B3362A', stache: 'thin' },
  bsol: { outfit: '#9A8656', trim: '#7d6c43', hair: 'none', hat: 'cap', hatCol: '#8a774b' },
  rsol: { outfit: '#8C8A62', trim: '#6f6d4c', hair: 'none', hat: 'cap', hatCol: '#5f6a4c' },
  ssol: { outfit: '#7D7660', trim: '#5e5946', hair: 'none', hat: 'sajk', hatCol: '#6a644f' },
  asol: { outfit: '#8FA0AE', trim: '#6f7f8c', hair: 'none', hat: 'cap', hatCol: '#7d8b97' },
  belsol: { outfit: '#3E4652', trim: '#2c333c', hair: 'none', hat: 'cap', hatCol: '#2c333c' },
  taxi: { outfit: '#4a4640', trim: '#3a3632', hair: 'none', hat: 'cap', hatCol: '#2b2826', stache: 'bushy', stacheCol: '#3a332c' },
  civm: { outfit: '#6a6257', trim: C.white, hair: 'side', hairCol: '#4a4038', collar: true, tie: C.ox },
  civw: { outfit: '#8a7a6a', trim: C.white, hair: 'bob', hairCol: '#5a4030', dress: true },
  news: { outfit: '#7b6a55', trim: C.white, hair: 'none', hat: 'flat', hatCol: '#5a4f42', kid: true },
});
// extra hats (called inside person() after its own hats, head-local coordinates)
function hats14(ctx, o, dir, hcol, lw) {
  ctx.strokeStyle = C.ink; ctx.lineWidth = lw; ctx.fillStyle = hcol;
  if (o.hat === 'pickel' || o.hat === 'plume') {
    ctx.beginPath(); ctx.moveTo(-88, -36); ctx.quadraticCurveTo(-96, -128, 0, -128); ctx.quadraticCurveTo(96, -128, 88, -36); ctx.quadraticCurveTo(0, -48, -88, -36); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(dir * 20, -36); ctx.quadraticCurveTo(dir * 74, -40, dir * 112, -18); ctx.quadraticCurveTo(dir * 60, -26, -dir * 10, -30); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = C.gold; ctx.beginPath(); ctx.ellipse(dir * 20, -80, 22, 26, 0, 0, TAU); ctx.fill(); ctx.stroke();
    if (o.hat === 'pickel') { ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-14, -126); ctx.lineTo(0, -186); ctx.lineTo(14, -126); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else { // green feather plume (Franz Ferdinand's general's helmet)
      const sw = Math.sin(NOW * 2.2) * 0.08; ctx.save(); ctx.translate(0, -124); ctx.rotate(sw); ctx.fillStyle = '#4F7A4A'; for (let i = 0; i < 7; i++) { const a = -1.6 + i * 0.2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(Math.cos(a) * 70 - dir * 20, Math.sin(a) * 70 - 30, Math.cos(a) * 120 - dir * 70, Math.sin(a) * 50 + 20); ctx.quadraticCurveTo(Math.cos(a) * 60 - dir * 10, Math.sin(a) * 50 - 10, 0, 0); ctx.fill(); ctx.stroke(); } ctx.restore(); }
  } else if (o.hat === 'kepi') {
    ctx.beginPath(); ctx.moveTo(-74, -40); ctx.lineTo(-64, -134); ctx.lineTo(64, -140); ctx.lineTo(74, -40); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = o.kepiTop || C.red; ctx.beginPath(); ctx.moveTo(-68, -96); ctx.lineTo(-64, -134); ctx.lineTo(64, -140); ctx.lineTo(70, -96); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(dir * 10, -40); ctx.quadraticCurveTo(dir * 66, -44, dir * 100, -22); ctx.quadraticCurveTo(dir * 50, -28, -dir * 20, -32); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (o.hat === 'lady') {
    ctx.beginPath(); ctx.ellipse(0, -66, 150, 30, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-70, -70); ctx.quadraticCurveTo(-70, -136, 0, -136); ctx.quadraticCurveTo(70, -136, 70, -70); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#B9C7A6'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-dir * (30 + i * 26), -96 + i * 6, 18, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.fillStyle = '#E8A9A0'; ctx.beginPath(); ctx.arc(dir * 40, -92, 16, 0, TAU); ctx.fill(); ctx.stroke();
  } else if (o.hat === 'crown') {
    ctx.beginPath(); ctx.moveTo(-50, -60); ctx.lineTo(-58, -120); ctx.lineTo(-28, -94); ctx.lineTo(0, -132); ctx.lineTo(28, -94); ctx.lineTo(58, -120); ctx.lineTo(50, -60); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(0, -78, 9, 0, TAU); ctx.fill(); ctx.stroke();
  } else if (o.hat === 'sajk') {
    ctx.beginPath(); ctx.moveTo(-86, -44); ctx.quadraticCurveTo(-90, -110, -20, -118); ctx.lineTo(0, -100); ctx.lineTo(20, -118); ctx.quadraticCurveTo(90, -110, 86, -44); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (o.hat === 'fez') {
    ctx.beginPath(); ctx.moveTo(-56, -56); ctx.lineTo(-46, -136); ctx.lineTo(46, -136); ctx.lineTo(56, -56); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.moveTo(0, -136); ctx.quadraticCurveTo(dir * 50, -120, dir * 56, -80); ctx.stroke();
  } else if (o.hat === 'flat') {
    ctx.beginPath(); ctx.ellipse(dir * 8, -66, 100, 40, -dir * 0.08, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(dir * 70, -58, 50, 12, 0, 0, TAU); ctx.fill();
  }
}
function beards14(ctx, o, fx, hc, lw) {
  ctx.strokeStyle = C.ink; ctx.lineWidth = lw;
  if (o.stache === 'up') { ctx.fillStyle = o.stacheCol || hc; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(fx, 18); ctx.quadraticCurveTo(fx + sx * 30, 4, fx + sx * 52, 18); ctx.quadraticCurveTo(fx + sx * 66, 6, fx + sx * 62, -14); ctx.quadraticCurveTo(fx + sx * 74, 18, fx + sx * 50, 30); ctx.quadraticCurveTo(fx + sx * 24, 32, fx, 26); ctx.closePath(); ctx.fill(); ctx.lineWidth = 4.5; ctx.stroke(); } ctx.lineWidth = lw; }
  if (o.beard === 'short') { ctx.fillStyle = o.beardCol || hc; ctx.beginPath(); ctx.moveTo(-74, 6); ctx.quadraticCurveTo(-70, 70, fx, 94); ctx.quadraticCurveTo(70, 70, 74, 6); ctx.quadraticCurveTo(60, 40, fx + 30, 42); ctx.quadraticCurveTo(fx, 60, fx - 30, 42); ctx.quadraticCurveTo(-60, 40, -74, 6); ctx.closePath(); ctx.fill(); ctx.lineWidth = 5; ctx.stroke(); ctx.lineWidth = lw; }
  if (o.beard === 'goatee') { ctx.fillStyle = o.beardCol || hc; ctx.beginPath(); ctx.moveTo(fx - 22, 50); ctx.quadraticCurveTo(fx, 104, fx + 22, 50); ctx.closePath(); ctx.fill(); ctx.lineWidth = 5; ctx.stroke(); ctx.lineWidth = lw; }
  if (o.mutton) { ctx.fillStyle = o.mutton; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 78, -20); ctx.quadraticCurveTo(sx * 100, 40, sx * 50, 60); ctx.quadraticCurveTo(sx * 30, 40, sx * 60, -20); ctx.closePath(); ctx.fill(); ctx.lineWidth = 5; ctx.stroke(); } ctx.lineWidth = lw; }
}
// dress: a long skirt drawn over the legs (call before person for ladies via o.dress, handled by PW)
function skirt(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.strokeStyle = C.ink; ctx.lineWidth = OUT; ctx.beginPath(); ctx.moveTo(-70, -120); ctx.quadraticCurveTo(-110, -40, -120, 0); ctx.lineTo(120, 0); ctx.quadraticCurveTo(110, -40, 70, -120); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
// PW: person with 1914 extras (skirts). Returns hand/head positions like person().
function PW(ctx, who, x, y, s, o = {}, t = 0) { const d = Object.assign({}, CAST[who] || {}, o); const r = personX(ctx, x, y, s, Object.assign({ who }, o, d.dress ? { legs: d.outfit, shoes: C.ink } : {}), t); if (d.dress) skirt(ctx, x, y - 2 * s, s * (d.kid ? 0.8 : 1) * (d.fat || 1), d.outfit); return r; }

// ---------- props ----------
// the Archduke's car (open tourer, side view, facing dir). plate text on the rear.
function car14(ctx, x, y, s = 1, o = {}) {
  const dir = o.dir || 1, roll = o.roll || 0, wob = Math.sin(NOW * 9) * (o.moving ? 2 : 0.6); ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); inkStyle(ctx, 7);
  ctx.fillStyle = 'rgba(36,31,28,0.2)'; ctx.beginPath(); ctx.ellipse(0, 8, 330, 22, 0, 0, TAU); ctx.fill();
  ctx.translate(0, wob);
  // body
  ctx.fillStyle = o.col || '#3E4436'; ctx.beginPath(); ctx.moveTo(-300, -40); ctx.lineTo(-300, -150); ctx.quadraticCurveTo(-296, -176, -250, -178); ctx.lineTo(60, -178); ctx.lineTo(90, -150); ctx.lineTo(250, -140); ctx.quadraticCurveTo(300, -136, 304, -100); ctx.lineTo(306, -40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.clip(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.ink, 12, 0.3, 0.5); ctx.globalAlpha = 0.45; ctx.fillRect(-310, -110, 620, 80); ctx.restore();
  // bonnet line + grille
  ctx.beginPath(); ctx.moveTo(90, -150); ctx.lineTo(96, -40); ctx.stroke(); ctx.fillStyle = '#B7B09A'; ctx.beginPath(); ctx.roundRect(280, -140, 30, 100, 6); ctx.fill(); ctx.stroke();
  // folded roof at the back
  ctx.fillStyle = '#2b2a26'; ctx.beginPath(); ctx.roundRect(-330, -214, 120, 50, 20); ctx.fill(); ctx.stroke();
  // seats / door
  ctx.fillStyle = '#5a3f2e'; ctx.beginPath(); ctx.roundRect(-230, -214, 90, 50, 12); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-40, -206, 80, 40, 12); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-120, -170); ctx.lineTo(-120, -60); ctx.stroke(); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(-100, -120, 7, 0, TAU); ctx.fill();
  // windscreen
  ctx.strokeStyle = '#8a8676'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(70, -176); ctx.lineTo(56, -262); ctx.stroke(); ctx.fillStyle = 'rgba(200,215,220,0.45)'; ctx.beginPath(); ctx.moveTo(70, -176); ctx.lineTo(56, -262); ctx.lineTo(40, -262); ctx.lineTo(52, -176); ctx.closePath(); ctx.fill(); inkStyle(ctx, 7);
  // pennants on the mudguards
  if (o.flags) { for (const fxp of [250, -270]) { ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.moveTo(fxp, -140); ctx.lineTo(fxp, -230); ctx.stroke(); ctx.fillStyle = fxp > 0 ? C.gold : C.white; ctx.beginPath(); ctx.moveTo(fxp, -230); ctx.lineTo(fxp + 60 + Math.sin(NOW * 8) * 6, -214); ctx.lineTo(fxp, -198); ctx.closePath(); ctx.fill(); ctx.stroke(); } }
  // mudguards + running board
  ctx.fillStyle = '#2b2a26'; ctx.beginPath(); ctx.moveTo(-320, -36); ctx.quadraticCurveTo(-230, -120, -140, -36); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(110, -36); ctx.quadraticCurveTo(200, -120, 300, -36); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillRect(-150, -46, 270, 14); ctx.strokeRect(-150, -46, 270, 14);
  // wheels with spokes
  for (const wx of [-230, 205]) { ctx.save(); ctx.translate(wx, -30); ctx.fillStyle = '#2b2a26'; ctx.beginPath(); ctx.arc(0, 0, 62, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#C9BFA5'; ctx.beginPath(); ctx.arc(0, 0, 42, 0, TAU); ctx.fill(); ctx.stroke(); ctx.rotate(roll + (o.moving ? NOW * 6 : 0)); ctx.lineWidth = 4; for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 40); ctx.stroke(); } ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(0, 0, 10, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); inkStyle(ctx, 7); }
  // headlamp
  ctx.fillStyle = '#E8E0C2'; ctx.beginPath(); ctx.arc(286, -158, 18, 0, TAU); ctx.fill(); ctx.stroke();
  // number plate on the rear
  if (o.plate !== false) { ctx.save(); ctx.translate(-306, -96); ctx.scale(dir, 1); ctx.fillStyle = C.white; ctx.beginPath(); ctx.roundRect(-58 * dir - (dir < 0 ? -0 : 0), -20, 116, 40, 5); ctx.restore(); }
  ctx.restore();
  if (o.plate !== false) { const px = x + (-300) * s * dir, py = y + (-70 + wob) * s; ctx.save(); ctx.translate(px, py); ctx.scale(s, s); ctx.fillStyle = C.white; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-62, -22, 124, 44, 6); ctx.fill(); ctx.stroke(); txt(ctx, 'A III 118', 0, 2, 26, { f: F.mono, c: C.ink }); ctx.restore(); }
}
// a big close-up of the number plate
function plateBig(ctx, x, y, s = 1, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0); ctx.fillStyle = 'rgba(36,31,28,0.3)'; rr(ctx, -380 + 14, -120 + 16, 760, 240, 22); ctx.fill(); ctx.fillStyle = C.white; ctx.strokeStyle = C.ink; ctx.lineWidth = 14; rr(ctx, -380, -120, 760, 240, 22); ctx.fill(); ctx.stroke(); ctx.lineWidth = 5; rr(ctx, -352, -94, 704, 188, 12); ctx.stroke(); txt(ctx, o.text || 'A III 118', 0, 8, 128, { f: F.mono, c: C.ink }); ctx.restore(); }
// Renault taxi of the Marne (side view)
function taxi14(ctx, x, y, s = 1, o = {}) { const dir = o.dir || 1, b = Math.sin(NOW * 11 + x * 0.02) * 3; ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); inkStyle(ctx, 7); ctx.fillStyle = 'rgba(36,31,28,0.2)'; ctx.beginPath(); ctx.ellipse(0, 6, 200, 14, 0, 0, TAU); ctx.fill(); ctx.translate(0, b);
  ctx.fillStyle = o.col || '#9A3B2E'; ctx.beginPath(); ctx.moveTo(-180, -40); ctx.lineTo(-180, -220); ctx.lineTo(-40, -224); ctx.lineTo(-30, -140); ctx.lineTo(110, -130); ctx.quadraticCurveTo(170, -124, 176, -90); ctx.lineTo(180, -40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2b2a26'; ctx.beginPath(); ctx.roundRect(-190, -236, 160, 20, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#C9D4D6'; ctx.beginPath(); ctx.roundRect(-160, -200, 100, 60, 8); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.roundRect(-160, -200, 100, 60, 8); ctx.clip(); for (let i = 0; i < (o.full ? 3 : 0); i++) { ctx.fillStyle = '#3F5F8F'; ctx.beginPath(); ctx.arc(-140 + i * 32, -150, 18, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#B3362A'; ctx.fillRect(-156 + i * 32, -186, 32, 18); } ctx.restore();
  ctx.fillStyle = '#C8A24C'; ctx.beginPath(); ctx.roundRect(150, -122, 30, 74, 6); ctx.fill(); ctx.stroke();
  for (const wx of [-120, 110]) { ctx.save(); ctx.translate(wx, -30); ctx.fillStyle = '#2b2a26'; ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); ctx.fill(); ctx.stroke(); ctx.rotate(NOW * (o.moving ? 8 : 0)); ctx.fillStyle = '#C9BFA5'; ctx.beginPath(); ctx.arc(0, 0, 26, 0, TAU); ctx.fill(); ctx.stroke(); ctx.lineWidth = 4; for (let i = 0; i < 8; i++) { ctx.rotate(TAU / 8); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 24); ctx.stroke(); } ctx.restore(); inkStyle(ctx, 7); }
  // taxi meter flag
  ctx.fillStyle = C.white; ctx.beginPath(); ctx.roundRect(-30, -170, 26, 34, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.red; ctx.fillRect(-26, -168, 18, 10);
  if (o.lamp) { ctx.fillStyle = 'rgba(255,240,190,0.35)'; ctx.beginPath(); ctx.moveTo(176, -100); ctx.lineTo(560, -170); ctx.lineTo(560, 0); ctx.closePath(); ctx.fill(); }
  ctx.restore(); }
// barbed wire along a line
function wire(ctx, x0, x1, y, t = 0, o = {}) { ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; for (let x = x0; x < x1; x += 120) { ctx.beginPath(); ctx.moveTo(x, y + 10); ctx.lineTo(x + 14, y - 70); ctx.moveTo(x + 40, y + 10); ctx.lineTo(x + 26, y - 70); ctx.stroke(); } ctx.lineWidth = 3; for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let x = x0; x <= x1; x += 10) { const yy = y - 20 - k * 18 + Math.sin(x * 0.09 + k * 2) * 10 + Math.sin(t * 1.3 + x * 0.01) * 2; x === x0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); for (let x = x0; x <= x1; x += 34) { const yy = y - 20 - k * 18 + Math.sin(x * 0.09 + k * 2) * 10; ctx.beginPath(); ctx.moveTo(x - 6, yy - 6); ctx.lineTo(x + 6, yy + 6); ctx.moveTo(x + 6, yy - 6); ctx.lineTo(x - 6, yy + 6); ctx.stroke(); } } ctx.restore(); }
function sandbags(ctx, x0, x1, y, rows = 3, col = '#B9A47A') { ctx.save(); inkStyle(ctx, 5); for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * 40; x < x1; x += 80) { ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y - r * 34 - 34, 78, 36, 14); ctx.fill(); ctx.stroke(); } ctx.restore(); }
// trench cross-section: sky, mud, a trench at x0..x1 (people stand at y=floorY)
function trench(ctx, t, o = {}) {
  const top = o.top || 560, fl = o.floor || 900, x0 = o.x0 == null ? 0 : o.x0, x1 = o.x1 == null ? VW : o.x1; ctx.fillStyle = o.sky || '#BFC3B4'; ctx.fillRect(0, 0, VW, top + 40);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.navy, 24, 0.18, 0.79); ctx.globalAlpha = 0.6; ctx.fillRect(0, 0, VW, top); ctx.restore();
  // drifting smoke
  for (let i = 0; i < 5; i++) { const ph = (t * 0.03 + i / 5) % 1; ctx.fillStyle = 'rgba(120,115,100,0.18)'; ctx.beginPath(); ctx.ellipse(-200 + ph * (VW + 400), 200 + i * 60, 220, 50, 0, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#6E5E48'; ctx.fillRect(0, top, VW, VH - top); ctx.fillStyle = '#4E4234'; ctx.fillRect(x0, top + 30, x1 - x0, VH); ctx.fillStyle = '#7C6A50'; ctx.beginPath(); ctx.moveTo(0, top); for (let x = 0; x <= VW; x += 40) ctx.lineTo(x, top - 10 + Math.sin(x * 0.05) * 8); ctx.lineTo(VW, top + 40); ctx.lineTo(0, top + 40); ctx.fill();
  // duckboards
  ctx.fillStyle = '#8a7656'; inkStyle(ctx, 5); for (let x = x0; x < x1; x += 70) { ctx.beginPath(); ctx.roundRect(x, fl - 6, 60, 16, 3); ctx.fill(); ctx.stroke(); }
  // revetment planks
  ctx.strokeStyle = 'rgba(36,31,28,0.35)'; ctx.lineWidth = 4; for (let y = top + 70; y < fl; y += 46) { ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); }
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.ink, 16, 0.3, 0.5); ctx.globalAlpha = 0.4; ctx.fillRect(0, top + 30, VW, VH); ctx.restore();
  sandbags(ctx, -20, VW + 20, top + 6, 2);
  if (o.wire !== false) wire(ctx, 40, VW - 40, top - 70, t);
  // rain
  if (o.rain) { ctx.strokeStyle = 'rgba(60,70,80,0.35)'; ctx.lineWidth = 3; const r = H.rng(9); for (let i = 0; i < 120; i++) { const x = (r() * VW + t * 160) % VW, y = (r() * VH + t * 900) % VH; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 30); ctx.stroke(); } }
}
function xtree(ctx, x, y, s = 1, t = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 6); ctx.fillStyle = '#4E6B48'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-90 + i * 18, -i * 60); ctx.lineTo(0, -110 - i * 60); ctx.lineTo(90 - i * 18, -i * 60); ctx.closePath(); ctx.fill(); ctx.stroke(); } ctx.fillStyle = '#6b4a2f'; ctx.fillRect(-12, 0, 24, 30); ctx.strokeRect(-12, 0, 24, 30);
  for (let i = 0; i < 7; i++) { const cx = Math.sin(i * 2.3) * 60 * (1 - i / 9), cy = -20 - i * 34, f = 0.6 + 0.4 * Math.sin(t * 7 + i * 1.7); ctx.fillStyle = `rgba(255,220,120,${0.35 * f})`; ctx.beginPath(); ctx.arc(cx, cy - 16, 22, 0, TAU); ctx.fill(); ctx.fillStyle = C.white; ctx.fillRect(cx - 4, cy - 12, 8, 14); ctx.fillStyle = '#F2B03A'; ctx.beginPath(); ctx.ellipse(cx, cy - 18, 4, 7 * f, 0, 0, TAU); ctx.fill(); }
  ctx.restore(); }
function football(ctx, x, y, r = 30, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); inkStyle(ctx, 5); ctx.fillStyle = '#8a5a34'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-r, 0); ctx.quadraticCurveTo(0, -r * 0.4, r, 0); ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke(); ctx.restore(); }
function howitzer(ctx, x, y, s = 1, recoil = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 8); ctx.fillStyle = '#5E6356'; ctx.save(); ctx.translate(-60 - recoil * 40, -150); ctx.rotate(-0.55); ctx.beginPath(); ctx.roundRect(-40, -46, 420, 92, 18); ctx.fill(); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(380, 0, 14, 40, 0, 0, TAU); ctx.fill(); ctx.restore(); ctx.fillStyle = '#4A4E44'; ctx.beginPath(); ctx.moveTo(-260, 0); ctx.lineTo(-180, -170); ctx.lineTo(80, -170); ctx.lineTo(220, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); for (const wx of [-150, 110]) { ctx.fillStyle = '#3a3d36'; ctx.beginPath(); ctx.arc(wx, -10, 70, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8a8676'; ctx.beginPath(); ctx.arc(wx, -10, 20, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function dreadnought(ctx, x, y, s = 1, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.dir || 1), s); ctx.rotate(Math.sin(NOW * 1.1 + x) * 0.012); inkStyle(ctx, 7); ctx.fillStyle = o.col || '#6E7468'; ctx.beginPath(); ctx.moveTo(-420, -40); ctx.lineTo(440, -40); ctx.lineTo(400, 40); ctx.lineTo(-380, 40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.clip(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.ink, 12, 0.3, 0.5); ctx.globalAlpha = 0.45; ctx.fillRect(-440, 0, 900, 50); ctx.restore();
  ctx.fillStyle = o.col2 || '#8A9080'; ctx.beginPath(); ctx.roundRect(-160, -110, 260, 70, 8); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-60, -190, 90, 80, 8); ctx.fill(); ctx.stroke(); for (const fx_ of [-110, 60]) { ctx.fillStyle = '#4a4d45'; ctx.beginPath(); ctx.roundRect(fx_, -230, 36, 120, 4); ctx.fill(); ctx.stroke(); const ph = (NOW * 0.6 + fx_) % 1; ctx.fillStyle = `rgba(80,76,70,${0.4})`; ctx.beginPath(); ctx.arc(fx_ + 18 - ph * 60, -250 - ph * 60, 24 + ph * 26, 0, TAU); ctx.fill(); }
  for (const tx of [-320, 300]) { ctx.fillStyle = o.col2 || '#8A9080'; ctx.beginPath(); ctx.roundRect(tx - 50, -80, 100, 40, 10); ctx.fill(); ctx.stroke(); ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(tx + (tx > 0 ? 40 : -40), -64); ctx.lineTo(tx + (tx > 0 ? 160 : -160), -70); ctx.stroke(); ctx.lineWidth = 7; }
  ctx.restore(); }
// telegram slip with typed lines
function telegram(ctx, x, y, lines, p = 1, o = {}) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || -0.03) + Math.sin(NOW * 1.2 + x) * 0.008); const k = 0.7 + 0.3 * eout(clamp(p)); ctx.scale(k, k); ctx.globalAlpha = clamp(p * 2); const w = o.w || 720, h = 140 + lines.length * 66;
  ctx.fillStyle = 'rgba(36,31,28,0.25)'; rr(ctx, -w / 2 + 12, -h / 2 + 14, w, h, 8); ctx.fill(); ctx.fillStyle = '#F2E6C4'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; rr(ctx, -w / 2, -h / 2, w, h, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.ox; ctx.fillRect(-w / 2, -h / 2, w, 70); txt(ctx, o.head || 'TELEGRAM', 0, -h / 2 + 37, 44, { f: F.slab, c: C.white, ls: 8 });
  const n = o.type == null ? 1e9 : o.type; let used = 0; lines.forEach((l, i) => { const vis = l.slice(0, Math.max(0, Math.min(l.length, n - used))); used += l.length; txt(ctx, vis, -w / 2 + 40, -h / 2 + 120 + i * 66, 40, { f: F.mono, al: 'left', c: C.ink }); }); ctx.restore(); }
// mirror hall (Versailles) background
function mirrorHall(ctx, t) { ctx.fillStyle = '#D9C694'; ctx.fillRect(0, 0, VW, VH); for (let i = 0; i < 7; i++) { const x = 60 + i * 280; ctx.fillStyle = '#BFD0D2'; ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x, 760); ctx.lineTo(x, 260); ctx.arc(x + 100, 260, 100, Math.PI, 0); ctx.lineTo(x + 200, 760); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,0.4)'; const sx = ((t * 40 + i * 60) % 400) - 100; ctx.beginPath(); ctx.moveTo(x + sx, 160); ctx.lineTo(x + sx + 50, 160); ctx.lineTo(x + sx - 100, 760); ctx.lineTo(x + sx - 150, 760); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(x + 100, 140, 26, 0, TAU); ctx.fill(); ctx.stroke(); }
  for (let i = 0; i < 4; i++) { const x = 300 + i * 440, sw = Math.sin(t * 0.8 + i) * 0.03; ctx.save(); ctx.translate(x, 0); ctx.rotate(sw); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 80); ctx.stroke(); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-70, 80); ctx.lineTo(70, 80); ctx.lineTo(40, 140); ctx.lineTo(-40, 140); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = '#8A6A44'; ctx.fillRect(0, 760, VW, 320); ctx.fillStyle = 'rgba(36,31,28,0.3)'; ctx.fillRect(0, 760, VW, 8); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.ink, 18, 0.28, 0.79); ctx.globalAlpha = 0.5; ctx.fillRect(0, 770, VW, 320); ctx.restore(); }
// deli shopfront (Schiller's) + street
function street14(ctx, t, o = {}) { const fy = o.fy || 860; ctx.fillStyle = '#C9C2AE'; ctx.fillRect(0, 0, VW, VH); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.navy, 22, 0.16, 0.79); ctx.globalAlpha = 0.6; ctx.fillRect(0, 0, VW, fy); ctx.restore();
  // buildings
  const bx = o.shopX == null ? 1100 : o.shopX; inkStyle(ctx, 7); ctx.fillStyle = '#E3D6B6'; ctx.fillRect(bx - 420, 120, 840, fy - 120); ctx.strokeRect(bx - 420, 120, 840, fy - 120); for (let i = 0; i < 4; i++) { ctx.fillStyle = '#9FB0B4'; ctx.fillRect(bx - 360 + i * 200, 190, 110, 150); ctx.strokeRect(bx - 360 + i * 200, 190, 110, 150); }
  ctx.fillStyle = '#5E6A4E'; ctx.fillRect(bx - 380, 420, 760, 90); ctx.strokeRect(bx - 380, 420, 760, 90); txt(ctx, 'DELICATESSEN', bx, 468, 52, { f: F.slab, c: C.paper, ls: 4 });
  ctx.fillStyle = '#B9C8C6'; ctx.fillRect(bx - 340, 540, 300, fy - 560); ctx.strokeRect(bx - 340, 540, 300, fy - 560); ctx.fillRect(bx + 40, 540, 300, fy - 560); ctx.strokeRect(bx + 40, 540, 300, fy - 560);
  // awning stripes
  ctx.save(); ctx.beginPath(); ctx.moveTo(bx - 400, 510); ctx.lineTo(bx + 400, 510); ctx.lineTo(bx + 430, 560); ctx.lineTo(bx - 430, 560); ctx.closePath(); ctx.clip(); for (let x = bx - 440; x < bx + 440; x += 60) { ctx.fillStyle = ((x - bx) / 60) & 1 ? C.paper : C.ox; ctx.fillRect(x, 500, 60, 70); } ctx.restore(); ctx.beginPath(); ctx.moveTo(bx - 430, 560); ctx.lineTo(bx + 430, 560); ctx.stroke();
  ctx.fillStyle = '#D2C29C'; ctx.fillRect(0, 200, bx - 440, fy - 200); ctx.strokeRect(-10, 200, bx - 430, fy - 200); ctx.fillStyle = '#9FB0B4'; for (let i = 0; i < 3; i++) { ctx.fillRect(80 + i * 220, 280, 110, 160); ctx.strokeRect(80 + i * 220, 280, 110, 160); }
  ctx.fillStyle = '#A8A08A'; ctx.fillRect(0, fy, VW, VH - fy); ctx.fillStyle = 'rgba(36,31,28,0.35)'; ctx.fillRect(0, fy - 4, VW, 8);
  // street sign
  if (o.sign) { ctx.fillStyle = C.navy; rr(ctx, bx - 400, 140, 470, 60, 8); ctx.fill(); ctx.stroke(); txt(ctx, o.sign, bx - 165, 171, 30, { f: F.mono, c: C.white }); }
}
function riverside(ctx, t, o = {}) { // Sarajevo embankment: hills, river, quay, lamp posts
  ctx.fillStyle = '#CDC6AE'; ctx.fillRect(0, 0, VW, VH); ctx.fillStyle = '#9DA48A'; ctx.beginPath(); ctx.moveTo(0, 430); for (let x = 0; x <= VW; x += 60) ctx.lineTo(x, 330 + Math.sin(x * 0.004) * 70 + Math.sin(x * 0.017) * 20); ctx.lineTo(VW, 520); ctx.lineTo(0, 520); ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.green, 18, 0.26, 0.79); ctx.globalAlpha = 0.6; ctx.fillRect(0, 280, VW, 240); ctx.restore();
  for (let i = 0; i < 9; i++) { const x = 60 + i * 230; inkStyle(ctx, 6); ctx.fillStyle = i % 2 ? '#E3D6B6' : '#D9C9A4'; ctx.fillRect(x, 420 - (i % 3) * 30, 180, 140 + (i % 3) * 30); ctx.strokeRect(x, 420 - (i % 3) * 30, 180, 140 + (i % 3) * 30); ctx.fillStyle = '#9A5A44'; ctx.beginPath(); ctx.moveTo(x - 10, 420 - (i % 3) * 30); ctx.lineTo(x + 90, 370 - (i % 3) * 30); ctx.lineTo(x + 190, 420 - (i % 3) * 30); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#A9AE9E'; ctx.fillRect(0, 560, VW, 120); ctx.fillStyle = '#7F8C88'; ctx.fillRect(0, o.riverY || 920, VW, VH); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4; for (let i = 0; i < 10; i++) { const x = ((i * 220 + t * 40) % (VW + 200)) - 100; ctx.beginPath(); ctx.moveTo(x, (o.riverY || 920) + 40 + (i % 3) * 40); ctx.lineTo(x + 70, (o.riverY || 920) + 40 + (i % 3) * 40); ctx.stroke(); }
  ctx.fillStyle = '#BDB49A'; ctx.fillRect(0, 680, VW, (o.riverY || 920) - 680); inkStyle(ctx, 6); ctx.beginPath(); ctx.moveTo(0, o.riverY || 920); ctx.lineTo(VW, o.riverY || 920); ctx.stroke(); for (let x = 140; x < VW; x += 480) { ctx.beginPath(); ctx.moveTo(x, 900); ctx.lineTo(x, 600); ctx.stroke(); ctx.fillStyle = '#E8E0C2'; ctx.beginPath(); ctx.arc(x, 590, 18, 0, TAU); ctx.fill(); ctx.stroke(); }
}
// generic "printed" backdrop: flat ink + radial halftone halo
function printBg(ctx, col, halo = C.gold, o = {}) { ctx.fillStyle = col; ctx.fillRect(0, 0, VW, VH); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = o.a || 0.55; dotsRadial(ctx, o.x || VW * 0.5 + Math.sin(NOW * 0.3) * 60, o.y || VH * 0.55, o.r || 900, halo, 26, 0.5, { invert: !!o.invert }); ctx.restore(); }
// a domino with a country name (for the alliance chain)
function domino(ctx, x, y, s, label, col, ang = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); inkStyle(ctx, 8); ctx.fillStyle = 'rgba(36,31,28,0.25)'; rr(ctx, -70 + 10, -300 + 10, 140, 300, 14); ctx.fill(); ctx.fillStyle = col; rr(ctx, -70, -300, 140, 300, 14); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-50, -150); ctx.lineTo(50, -150); ctx.stroke(); ctx.save(); ctx.translate(0, -150); ctx.rotate(-Math.PI / 2); let px = 46; const w = tw(ctx, label, px); if (w > 250) px *= 250 / w; txt(ctx, label, 0, 0, px, { c: C.white, st: C.ink, sw: 6 }); txt(ctx, label, 0, 0, px, { c: C.white }); ctx.restore(); ctx.restore(); }
// a bomb (round, fuse)
function bomb(ctx, x, y, r = 30, t = 0, lit = true) { ctx.save(); ctx.translate(x, y); inkStyle(ctx, 5); ctx.fillStyle = '#3a3d38'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6E7468'; ctx.fillRect(-r * 0.3, -r * 1.25, r * 0.6, r * 0.35); ctx.strokeRect(-r * 0.3, -r * 1.25, r * 0.6, r * 0.35); if (lit) { ctx.fillStyle = C.gold; for (let i = 0; i < 5; i++) { const a = t * 20 + i * 1.3; ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.3, -r * 1.4 + Math.sin(a) * r * 0.3, 4, 0, TAU); ctx.fill(); } } ctx.restore(); }
function pistolFlash(ctx, x, y, p) { if (p <= 0 || p >= 1) return; ctx.save(); ctx.globalAlpha = 0.5 * Math.sin(p * Math.PI); ctx.fillStyle = C.white; ctx.fillRect(0, 0, VW, VH); ctx.restore(); }
// halftone sunburst (radial rays) for reveals
function rays(ctx, x, y, col, n = 16, t = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.15); ctx.fillStyle = col; for (let i = 0; i < n; i++) { ctx.rotate(TAU / n); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(2400, -160); ctx.lineTo(2400, 160); ctx.closePath(); ctx.fill(); } ctx.restore(); }
// family-tree line card
function nameplate(ctx, s, x, y, px = 34, col = C.ink) { const w = tw(ctx, s, px, F.mono) + 40; ctx.save(); ctx.translate(x, y); ctx.fillStyle = C.white; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; rr(ctx, -w / 2, -px * 0.8, w, px * 1.6, 6); ctx.fill(); ctx.stroke(); txt(ctx, s, 0, 2, px, { f: F.mono, c: col }); ctx.restore(); }
// ---------- case-file furniture ----------
// mugshot: height chart wall, the person centred at chest-up, name plate, flash at lt<0.25
function mugshot(ctx, who, name, t, lt, o = {}) {
  ctx.fillStyle = o.wall || '#D8CDB0'; ctx.fillRect(0, 0, VW, VH); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.navy, 24, 0.2, 0.79); ctx.globalAlpha = 0.45; ctx.fillRect(0, 0, VW, VH); ctx.restore();
  ctx.strokeStyle = 'rgba(36,31,28,0.55)'; ctx.lineWidth = 4; for (let i = 0; i < 12; i++) { const y = 120 + i * 70; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(i % 2 ? 60 : 120, y); ctx.moveTo(VW, y); ctx.lineTo(VW - (i % 2 ? 60 : 120), y); ctx.stroke(); if (!(i % 2)) { txt(ctx, String(200 - i * 10), 170, y, 30, { f: F.mono, c: C.ink }); txt(ctx, String(200 - i * 10), VW - 170, y, 30, { f: F.mono, c: C.ink }); } }
  const x = o.x || VW / 2; PW(ctx, who, x, VH + 330, o.s || 2.9, Object.assign({ mouth: 'flat' }, o.p || {}), t);
  nameplate(ctx, name, x, VH - 120, o.px || 46); if (o.sub) txt(ctx, o.sub, x, VH - 50, 34, { f: F.mono, c: C.ink });
  if (lt < 0.3 && !o.noflash) { ctx.fillStyle = `rgba(255,255,255,${0.5 * (1 - lt / 0.3)})`; ctx.fillRect(0, 0, VW, VH); }
}
// exhibit card: a paper card with a number tab, drawn content via fn(ctx) in card-local coords (0,0 = centre, size w x h)
function exhibit(ctx, x, y, w, h, n, p, fn, o = {}) { if (p <= 0) { ctx.save(); ctx.translate(x, y + 30); ctx.rotate(o.rot || 0); ctx.globalAlpha = 0.35; ctx.fillStyle = 'rgba(250,243,225,0.6)'; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.setLineDash([18, 12]); rr(ctx, -w / 2, -h / 2, w, h, 10); ctx.fill(); ctx.stroke(); if (n != null) txt(ctx, 'No. ' + n, 0, 0, 44, { f: F.mono, c: C.ink }); ctx.restore(); return; } ctx.save(); ctx.translate(x, y + (1 - eout(clamp(p))) * 60); ctx.rotate((o.rot || 0) + Math.sin(NOW * 1.1 + x * 0.01) * 0.01); const k = 0.85 + 0.15 * eback(clamp(p)); ctx.scale(k, k); ctx.globalAlpha = clamp(p * 2.5);
  ctx.fillStyle = 'rgba(36,31,28,0.3)'; rr(ctx, -w / 2 + 12, -h / 2 + 14, w, h, 10); ctx.fill(); ctx.fillStyle = o.col || C.white; ctx.strokeStyle = C.ink; ctx.lineWidth = 7; rr(ctx, -w / 2, -h / 2, w, h, 10); ctx.fill(); ctx.stroke();
  ctx.save(); rr(ctx, -w / 2, -h / 2, w, h, 10); ctx.clip(); fn(ctx, w, h); ctx.restore();
  if (n != null) { ctx.fillStyle = C.ink; rr(ctx, -w / 2 - 10, -h / 2 - 30, 150, 60, 8); ctx.fill(); txt(ctx, 'No. ' + n, -w / 2 + 65, -h / 2, 32, { f: F.mono, c: C.gold }); }
  if (o.label) txt(ctx, o.label, 0, h / 2 - 44, o.lpx || 46, { f: F.slab, c: C.ink }); ctx.restore(); }
// framed portrait on a wall (oval), person drawn inside
function portrait(ctx, who, x, y, s = 1, t = 0, o = {}) { ctx.save(); ctx.translate(x, y + Math.sin(NOW * 0.9 + x) * 4); ctx.rotate(o.rot || Math.sin(NOW * 0.7 + x) * 0.02); ctx.scale(s, s); inkStyle(ctx, 10); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.ellipse(0, 0, 200, 250, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = o.bg || '#CDBF9E'; ctx.beginPath(); ctx.ellipse(0, 0, 168, 218, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.save(); ctx.clip(); PW(ctx, who, 0, 520, 1.9, Object.assign({ mouth: 'flat', noShadow: true }, o.p || {}), t); ctx.restore(); ctx.restore(); if (o.name) nameplate(ctx, o.name, x, y + 270 * s, o.px || 34); }
// powder keg barrel with a fuse; burn 0..1 (spark runs down the fuse)
function keg(ctx, x, y, s = 1, burn = -1, label = 'EUROPE') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); inkStyle(ctx, 9); ctx.fillStyle = '#8a6440'; ctx.beginPath(); ctx.moveTo(-170, -300); ctx.quadraticCurveTo(-220, -150, -170, 0); ctx.lineTo(170, 0); ctx.quadraticCurveTo(220, -150, 170, -300); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.save(); ctx.clip(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = dotPat(C.ink, 14, 0.32, 0.5); ctx.globalAlpha = 0.5; ctx.fillRect(60, -320, 200, 340); ctx.restore(); ctx.fillStyle = '#4a4d45'; for (const yy of [-260, -40]) { ctx.fillRect(-200, yy - 14, 400, 28); ctx.strokeRect(-200, yy - 14, 400, 28); } ctx.fillStyle = '#C9B48A'; ctx.beginPath(); ctx.ellipse(0, -300, 170, 30, 0, 0, TAU); ctx.fill(); ctx.stroke();
  txt(ctx, label, 0, -150, 70, { f: F.slab, c: C.paper, st: C.ink, sw: 10 }); txt(ctx, label, 0, -150, 70, { f: F.slab, c: C.paper });
  ctx.strokeStyle = C.ink; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, -310); ctx.bezierCurveTo(30, -420, 140, -380, 160, -470); ctx.stroke();
  if (burn >= 0 && burn <= 1) { const u = 1 - burn, bx = (1 - u) ** 3 * 160 + 3 * (1 - u) ** 2 * u * 140 + 3 * (1 - u) * u * u * 30, by = (1 - u) ** 3 * -470 + 3 * (1 - u) ** 2 * u * -380 + 3 * (1 - u) * u * u * -420 + u ** 3 * -310; for (let i = 0; i < 9; i++) { const a = NOW * 30 + i * 0.7; ctx.fillStyle = i % 2 ? C.gold : C.red; ctx.beginPath(); ctx.arc(bx + Math.cos(a) * 18, by + Math.sin(a) * 18, 6, 0, TAU); ctx.fill(); } ctx.fillStyle = '#FFF2C0'; ctx.beginPath(); ctx.arc(bx, by, 12, 0, TAU); ctx.fill(); }
  ctx.restore(); }
// juggled balls: n balls on parabolas around (x,y)
function juggle(ctx, x, y, labels, t, o = {}) { const n = labels.length; labels.forEach((l, i) => { const ph = (t * (o.speed || 1.1) + i / n) % 1, side = (Math.floor(t * (o.speed || 1.1) + i / n) + i) % 2 ? 1 : -1, bx = x + side * lerp(-140, 140, ph), by = y - Math.sin(ph * Math.PI) * (o.h || 320), dropY = o.drop ? clamp((t - o.drop - i * 0.25) * 1.4) : 0; const yy = dropY > 0 ? lerp(by, o.floor || VH - 120, eout(dropY)) - Math.abs(Math.sin(dropY * 9)) * 60 * (1 - dropY) : by; ctx.save(); ctx.translate(dropY > 0 ? bx + dropY * (i - 1) * 300 : bx, yy); inkStyle(ctx, 6); ctx.fillStyle = (o.cols || [C.must, C.green, C.ox])[i % 3]; ctx.beginPath(); ctx.arc(0, 0, 62, 0, TAU); ctx.fill(); ctx.stroke(); let px = 28; const w = tw(ctx, l, px, F.mono); if (w > 104) px *= 104 / w; txt(ctx, l, 0, 2, px, { f: F.mono, c: C.white }); ctx.restore(); }); }
// a document sheet with a heading, slammed onto a surface; lines of grey text; optional seal
function doc14(ctx, x, y, title, p = 1, o = {}) { if (p <= 0) return; ctx.save(); const k = 1 + (1 - eout(clamp(p))) * 0.5; ctx.translate(x, y); ctx.rotate((o.rot || 0) + Math.sin(NOW + x) * 0.006); ctx.scale(k * (o.s || 1), k * (o.s || 1)); ctx.globalAlpha = clamp(p * 2.5); const w = 400, h = 520; ctx.fillStyle = 'rgba(36,31,28,0.3)'; rr(ctx, -w / 2 + 12, -h / 2 + 14, w, h, 6); ctx.fill(); ctx.fillStyle = '#F4EAD0'; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; rr(ctx, -w / 2, -h / 2, w, h, 6); ctx.fill(); ctx.stroke(); const lines = [].concat(title); let px = 40; for (const l of lines) { const ww = tw(ctx, l, px); if (ww > w - 50) px = Math.min(px, px * (w - 50) / ww); } lines.forEach((l, i) => txt(ctx, l, 0, -h / 2 + 64 + i * px * 1.1, px, { f: F.slab, c: C.ink })); ctx.fillStyle = 'rgba(36,31,28,0.35)'; for (let i = 0; i < 7; i++) ctx.fillRect(-w / 2 + 40, -h / 2 + 90 + lines.length * px + i * 40, w - 80 - (i % 3) * 50, 10); if (o.seal) { ctx.fillStyle = o.seal; ctx.beginPath(); ctx.arc(110, h / 2 - 80, 46, 0, TAU); ctx.fill(); ctx.stroke(); } if (o.sign) { ctx.strokeStyle = C.navy; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-150, h / 2 - 70); ctx.bezierCurveTo(-110, h / 2 - 120, -80, h / 2 - 20, -40, h / 2 - 80); ctx.stroke(); } ctx.restore(); }
