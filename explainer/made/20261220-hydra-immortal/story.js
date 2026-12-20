// ===== Pictogram Motion (Lemo-Opuscar style, re-laid out for 1080x1920): "Why can't a hydra die of old age?" =====
// Pond palette (teal, duckweed, lily rose, mud ochre, dusk violet + ink; names ours; no neon). Grid pattern of discs + motifs in five
// tones of one hue with whole rows sliding, a sun-disc stage, round-capped pictograms, Inter Tight 900 titles sliding out of masks,
// DM Mono HUD with a tick bar, grid transitions. Kit adapted from made/20261122-arm-hair (technique from the Lemo-Opuscar
// pictogram-motion engine, MIT); story, palette, motifs and pictograms are this film's own.
// Facts: MPIDR press release Dec 2015 (about 1,800 hydras watched almost ten years, mortality flat at ~0.6%/yr, all cells renewed
// in about four weeks); Scientific American (lab estimate: 5% of a Hydra magnipapillata cohort alive after 1,400 years);
// Embryo Project ASU (Trembley cut polyps in half and into many pieces, each regrew); Gierer et al. 1972 Nature New Biology
// (hydra regenerated from reaggregated single cells).
(function () {
  const W = 1080, HH = 1920, CELL = 180, TAU = Math.PI * 2;
  const P_ = [{"s":0.25,"e":3.51,"text":"Your pond hides an animal that might never die of old age.","words":[["your",0.25],["pond",0.53],["hides",0.82],["an",1.17],["animal",1.31],["that",1.74],["might",2.02],["never",2.38],["die",2.73],["of",2.95],["old",3.09],["age",3.3]]},{"s":3.81,"e":4.5,"text":"It's a hydra.","words":[["its",3.81],["a",4.04],["hydra",4.12]]},{"s":4.79,"e":6.22,"text":"About as long as your fingernail.","words":[["about",4.79],["as",5.06],["long",5.16],["as",5.37],["your",5.48],["fingernail",5.69]]},{"s":6.47,"e":7.43,"text":"A tube with arms.","words":[["a",6.47],["tube",6.54],["with",6.84],["arms",7.14]]},{"s":7.7,"e":11.27,"text":"Scientists watched eighteen hundred of them for almost ten years.","words":[["scientists",7.7],["watched",8.35],["eighteen",8.81],["hundred",9.32],["of",9.78],["them",9.91],["for",10.17],["almost",10.36],["ten",10.75],["years",10.94]]},{"s":11.45,"e":13.16,"text":"And the old ones didn't die faster.","words":[["and",11.45],["the",11.64],["old",11.83],["ones",12.02],["didnt",12.28],["die",12.59],["faster",12.78]]},{"s":14.05,"e":15.24,"text":"Their death rate stayed flat.","words":[["their",14.05],["death",14.3],["rate",14.55],["stayed",14.74],["flat",15.04]]},{"s":15.37,"e":16.36,"text":"So what's the trick?","words":[["so",15.37],["whats",15.51],["the",15.83],["trick",16.03]]},{"s":16.92,"e":18.47,"text":"A hydra is packed with stem cells.","words":[["a",16.92],["hydra",16.98],["is",17.26],["packed",17.38],["with",17.72],["stem",17.95],["cells",18.18]]},{"s":18.67,"e":22.34,"text":"It builds new cells nonstop and sheds the old ones off its ends.","words":[["it",18.67],["builds",18.81],["new",19.24],["cells",19.46],["nonstop",19.82],["and",20.33],["sheds",20.54],["the",20.9],["old",21.12],["ones",21.33],["off",21.62],["its",21.84],["ends",22.06]]},{"s":23.01,"e":25.27,"text":"About every four weeks, it's a whole new body.","words":[["about",23.01],["every",23.33],["four",23.65],["weeks",23.91],["its",24.23],["a",24.43],["whole",24.49],["new",24.81],["body",25.01]]},{"s":25.44,"e":29.61,"text":"In the 1740s, Abraham Trembley cut one in half.","words":[["in",25.44],["the",25.67],["1740s",26.0],["abraham",26.57],["trembley",27.36],["cut",28.26],["one",28.6],["in",28.93],["half",29.16]]},{"s":29.82,"e":30.93,"text":"Both halves grew back.","words":[["both",29.82],["halves",30.07],["grew",30.44],["back",30.69]]},{"s":31.08,"e":32.12,"text":"So he kept cutting.","words":[["so",31.08],["he",31.22],["kept",31.36],["cutting",31.64]]},{"s":32.38,"e":34.02,"text":"Every piece became a new hydra.","words":[["every",32.38],["piece",32.71],["became",33.04],["a",33.43],["new",33.5],["hydra",33.69]]},{"s":34.85,"e":39.03,"text":"In 1972, scientists broke hydras into single cells.","words":[["in",34.85],["1972",35.05],["scientists",35.45],["broke",36.44],["hydras",36.94],["into",37.54],["single",37.94],["cells",38.54]]},{"s":39.37,"e":41.84,"text":"Packed back together, the cells grew a new animal.","words":[["packed",39.37],["back",39.74],["together",39.99],["the",40.48],["cells",40.67],["grew",40.98],["a",41.22],["new",41.29],["animal",41.47]]},{"s":42.41,"e":46.98,"text":"One lab estimate: five percent still alive after fourteen hundred years.","words":[["one",42.41],["lab",42.64],["estimate",42.87],["five",43.48],["percent",43.78],["still",44.32],["alive",44.7],["after",45.08],["fourteen",45.46],["hundred",46.06],["years",46.6]]},{"s":47.13,"e":48.0,"text":"In a pond, though?","words":[["in",47.13],["a",47.26],["pond",47.33],["though",47.6]]},{"s":48.59,"e":50.2,"text":"Something usually eats it first.","words":[["something",48.59],["usually",49.13],["eats",49.54],["it",49.78],["first",49.9]]},{"s":50.85,"e":53.08,"text":"If you could stop aging like a hydra, would you?","words":[["if",50.85],["you",50.97],["could",51.15],["stop",51.45],["aging",51.69],["like",51.99],["a",52.23],["hydra",52.29],["would",52.6],["you",52.9]]}];
  const BEATS = P_.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P_[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P_[P_.length - 1].e + 1.0).toFixed(2);
  window.FONT_SAMPLE = (window.FONT_SAMPLE || '') + '0123456789–≈·/?→=%';
  try { ['900 100px "Inter Tight"', '800 100px "Inter Tight"', '500 40px "DM Mono"'].forEach((f) => document.fonts.load(f, 'AaZz09≈→%')); } catch (e) { /* render anyway */ }

  // ---------- maths ----------
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const E = {
    o3: (t) => 1 - Math.pow(1 - clamp(t), 3),
    io3: (t) => (t = clamp(t), t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    oExp: (t) => (t = clamp(t), t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
    iExp: (t) => (t = clamp(t), t <= 0 ? 0 : Math.pow(2, 10 * t - 10)),
    ioExp: (t) => (t = clamp(t), t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2),
    oBack: (t, s = 1.7) => (t = clamp(t) - 1, t * t * ((s + 1) * t + s) + 1),
  };
  const ap = (t, t0, d = 0.35) => clamp((t - t0) / d);
  const rng = (seed) => { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

  // ---------- colour: five hues + a dark neutral, five tones each (t0 darkest -> t4 lightest). Names are ours. ----------
  const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const toHex = (c) => '#' + c.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const A = hex(a), B = hex(b); return toHex(A.map((v, i) => lerp(v, B[i], t))); };
  const rgba = (h, a) => { const c = hex(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };
  const CREAM = '#f6efdc', INK = '#141a1c';
  // pond set (names ours): pond teal, duckweed, lily rose, mud ochre, dusk violet + a dark neutral
  const PAL = {
    teal: { t: ['#0c4a47', '#126159', '#1b7a70', '#3d9387', '#6aada2'], fg: CREAM, acc: '#f2c35a', light: false },
    weed: { t: ['#3b521c', '#4a6724', '#5d812f', '#7a9b4b', '#9fb876'], fg: CREAM, acc: '#f2c35a', light: false },
    rose: { t: ['#a24f5d', '#b7636f', '#cb7d88', '#d899a2', '#e6b8be'], fg: '#2a1218', acc: '#2f2a4f', light: true },
    mud: { t: ['#a56f26', '#bb8432', '#d09b45', '#dcb26a', '#e8c995'], fg: '#25180a', acc: '#0c4a47', light: true },
    dusk: { t: ['#2c284c', '#393361', '#4a437d', '#635c97', '#857eb2'], fg: CREAM, acc: '#f2c35a', light: false },
    ink: { t: ['#0e1214', '#151b1e', '#1e2629', '#2a3438', '#3c484d'], fg: CREAM, acc: '#f2c35a', light: false },
  };
  for (const k in PAL) { const P = PAL[k]; P.key = k; P.base = P.t[2]; P.far = mix(P.fg, P.t[2], 0.42); P.disc = P.light ? P.t[4] : P.t[3]; P.hair = P.acc; }
  PAL.ink.disc = PAL.ink.t[4];

  // ---------- canvas helpers ----------
  const canvas = (w_, h_) => { const c = document.createElement('canvas'); c.width = w_; c.height = h_; return c; };
  const disc = (ctx, x, y, r, col) => { if (r <= 0) return; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };
  const seg = (ctx, a, b, lw, col) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
  const ring = (ctx, x, y, r, lw, col, a0 = 0, a1 = TAU) => { if (r <= 0) return; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke(); };
  const rrect = (ctx, x, y, w_, h_, r, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, w_, h_, Math.min(r, Math.abs(w_) / 2, Math.abs(h_) / 2)); ctx.fill(); };

  // ---------- grid pattern (our motif library: geometry + hair strands, timers, waves) ----------
  function motif(ctx, kind, x, y, s, c, r) {
    const [a, b, cc] = c;
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, s, s); ctx.clip();
    ctx.fillStyle = a; ctx.fillRect(x, y, s, s);
    const upright = kind >= 6;
    ctx.translate(x + s / 2, y + s / 2); if (!upright) ctx.rotate(Math.floor(r() * 4) * Math.PI / 2); ctx.translate(-s / 2, -s / 2);
    switch (kind) {
      case 0: disc(ctx, 0, 0, s, b); break;
      case 1: disc(ctx, s / 2, s, s / 2, b); break;
      case 2: disc(ctx, s / 2, s / 2, s / 2, b); disc(ctx, s * 0.62, s * 0.4, s * 0.13, cc); break;
      case 3: for (let i = 5; i >= 1; i--) disc(ctx, 0, s, (s * i) / 5, i % 2 ? b : a); break;
      case 4: disc(ctx, 0, s / 2, s / 2, b); disc(ctx, s, s / 2, s / 2, cc); break;
      case 5: { const k = s / 6; for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) if ((i + j) % 2 === 0) { ctx.fillStyle = b; ctx.fillRect(i * k + k * 0.18, j * k + k * 0.18, k * 0.64, k * 0.64); } break; }
      case 6: { seg(ctx, [s * 0.5, s * 0.82], [s * 0.5, s * 0.42], s * 0.13, b); for (let i = 0; i < 5; i++) { const an = -1.1 + i * 0.55; seg(ctx, [s * 0.5, s * 0.4], [s * 0.5 + Math.sin(an) * s * 0.3, s * 0.4 - Math.cos(an) * s * 0.3], s * 0.05, i % 2 ? cc : b); } disc(ctx, s * 0.5, s * 0.86, s * 0.1, cc); break; } // tiny hydra
      case 7: { const k = s / 4; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) disc(ctx, k * (i + 1), k * (j + 1), k * 0.36, (i + j) % 2 ? b : cc); break; } // cell cluster
      case 8: for (let i = 0; i < 3; i++) { ctx.strokeStyle = i % 2 ? cc : b; ctx.lineWidth = s * 0.07; ctx.lineCap = 'round'; ctx.beginPath(); for (let k = 0; k <= 20; k++) { const xx = s * (0.12 + k * 0.038), yy = s * (0.3 + i * 0.2) + Math.sin(k * 0.6) * s * 0.06; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } break; // waves
      case 9: { const k = s / 5; for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) disc(ctx, k * (i + 0.5), k * (j + 0.5), k * 0.2, (i + j) % 2 ? b : cc); break; }
    }
    ctx.restore();
  }
  const LIB = [0, 1, 2, 3, 4, 5, 6, 6, 7, 8, 8, 9, 1, 2];
  const patCache = new Map();
  function pattern(pk, seed, spread = 1, density = 0.5) {
    const key = pk + '|' + seed + '|' + spread + '|' + density;
    if (patCache.has(key)) { const v = patCache.get(key); patCache.delete(key); patCache.set(key, v); return v; }
    if (patCache.size > 12) patCache.delete(patCache.keys().next().value);
    const S = CELL, P = PAL[pk], T = P.t.map((c) => mix(P.base, c, spread));
    const cols = Math.ceil(W / S) + 3, rows = Math.ceil(HH / S) + 1;
    const cv = canvas(cols * S, rows * S), ctx = cv.getContext('2d'), r = rng(seed * 7919 + 13);
    ctx.fillStyle = T[1]; ctx.fillRect(0, 0, cv.width, cv.height);
    for (let j = -1; j < rows; j++) for (let i = -1; i < cols; i++) {
      const k = r(), cx = i * S, cy = j * S;
      if (k < 0.34) disc(ctx, cx + S, cy + S, S, T[Math.floor(r() * 4)]);
      else if (k < 0.5) { disc(ctx, cx + S, cy + S, S, T[3]); disc(ctx, cx + S, cy + S, S * 0.5, T[0]); }
    }
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      if (r() > density) continue;
      const pick = () => T[Math.floor(r() * 5)];
      let a = pick(), b = pick(); while (b === a) b = pick();
      let cc = pick(); while (cc === b) cc = pick();
      motif(ctx, LIB[Math.floor(r() * LIB.length)], i * S, j * S, S, [a, b, cc], r);
    }
    patCache.set(key, cv); return cv;
  }
  function drawPattern(ctx, pat, offs, x0 = 0, x1 = W) {
    const S = CELL, rows = Math.ceil(HH / S);
    ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, x1 - x0, HH); ctx.clip();
    for (let j = 0; j < rows; j++) {
      let dx = offs ? offs(j) : 0; dx = ((dx % S) + S) % S - S;
      ctx.drawImage(pat, 0, j * S, pat.width, S, dx + x0 - (x0 % S), j * S, pat.width, S + 0.5);
    }
    ctx.restore();
  }
  // background: low-contrast pattern rows drifting in alternating directions (+ optional quarter-cell beat jumps)
  function bg(ctx, P, t, s0, seed, o = {}) {
    const pat = pattern(P.key, seed, o.spread ?? 0.42, o.density ?? 0.5);
    const jumps = o.jumps || [];
    drawPattern(ctx, pat, (j) => {
      let d = (j % 2 ? 1 : -1) * (t - s0) * 16;
      jumps.forEach((tj, k) => { d += (j % 2 ? 1 : -1) * (CELL / 4) * E.oExp(ap(t, tj, 0.25)); });
      if (o.stopAt) d = (j % 2 ? 1 : -1) * (Math.min(t, o.stopAt(j)) - s0) * 16;
      return d;
    }, o.x0, o.x1);
  }
  // the stage: a big sun disc in a neighbouring tone, crossed by one faint light sweep
  function stage(ctx, P, t, cx = 540, cy = 860, r = 380, t0 = -9) {
    const k = E.oExp(ap(t, t0, 0.45)), rr = r * k;
    if (rr <= 1) return;
    // arrives as bands sliding into register from alternating sides
    const n = 6, bh = (2 * r) / n;
    for (let i = 0; i < n; i++) {
      const p = E.oExp(ap(t, t0 + i * 0.03, 0.4)), dx = (1 - p) * 700 * (i % 2 ? 1 : -1);
      ctx.save(); ctx.beginPath(); ctx.rect(0, cy - r + i * bh - 0.5, W, bh + 1); ctx.clip();
      disc(ctx, cx + dx, cy, r, P.disc); ctx.restore();
    }
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.clip();
    const sx = cx - r + ((t * 0.18) % 1) * r * 3 - r * 0.5;
    const g = ctx.createLinearGradient(sx - 160, 0, sx + 160, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.10)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r); ctx.restore();
  }

  // ---------- type ----------
  const F = { en: (wt, px) => `${wt} ${px}px "Inter Tight"`, mono: (px) => `500 ${px}px "DM Mono"` };
  function maskText(ctx, text, x, y, font, col, pin, pout = 0, align = 'center', ls = '0px') {
    if (pin <= 0 || pout >= 1) return 0;
    ctx.save(); ctx.font = font; ctx.letterSpacing = ls; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
    const m = ctx.measureText(text), asc = m.actualBoundingBoxAscent, desc = m.actualBoundingBoxDescent, h = asc + desc, wd = m.width + 40;
    const x0 = align === 'center' ? x - wd / 2 : align === 'right' ? x - wd : x - 20;
    ctx.beginPath(); ctx.rect(x0, y - asc - 8, wd, h + 16); ctx.clip();
    const dy = (1 - E.oExp(pin)) * (h + 20) - E.iExp(pout) * (h + 20);
    ctx.fillStyle = col; ctx.fillText(text, x, y + dy); ctx.restore(); return m.width;
  }
  function fitPx(ctx, text, wt, maxW, maxPx, ls = -0.02) {
    ctx.save(); ctx.font = F.en(wt, 100); ctx.letterSpacing = (ls * 100) + 'px'; const m = ctx.measureText(text).width; ctx.restore();
    return Math.min(maxPx, Math.floor((maxW / m) * 100));
  }
  // title column: big 900 title, heavy second line, mono tag chip. items = [{k:'big'|'sub'|'tag', s, t0, t1}]
  function titles(ctx, t, P, items, o = {}) {
    const yb = o.y ?? 1330, col = o.col || P.fg;
    for (const it of items) {
      const pin = ap(t, it.t0, 0.4), pout = it.t1 != null ? ap(t, it.t1, 0.22) : 0;
      if (pin <= 0 || pout >= 1) continue;
      if (it.k === 'big') {
        const px = fitPx(ctx, it.s, 900, o.maxW || 980, it.px || 200);
        maskText(ctx, it.s, o.x ?? 540, it.y ?? yb, F.en(900, px), it.col || col, pin, pout, o.align || 'center', (-0.02 * px) + 'px');
      } else if (it.k === 'sub') {
        const px = fitPx(ctx, it.s, 800, o.maxW || 980, it.px || 72);
        maskText(ctx, it.s, o.x ?? 540, it.y ?? yb + 96, F.en(800, px), it.col || col, pin, pout, o.align || 'center', '0px');
      } else if (it.k === 'tag') {
        ctx.save(); ctx.font = F.mono(50); ctx.letterSpacing = '4px';
        const tw = ctx.measureText(it.s).width + 56, y = it.y ?? yb + 170, x = (o.x ?? 540) - (o.align === 'left' ? 0 : tw / 2);
        const p = E.oExp(pin), q = 1 - E.iExp(pout);
        ctx.beginPath(); ctx.rect(x - 4, y - 40, tw + 8, 80); ctx.clip();
        ctx.translate(0, (1 - p * q) * 80);
        rrect(ctx, x, y - 34, tw, 68, 34, it.bg || (P.light ? INK : P.t[0]));
        ctx.fillStyle = it.fg || (P.light ? CREAM : P.fg); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(it.s, x + 28, y + 2);
        ctx.restore();
      }
    }
  }
  // HUD: mono corner text + a progress bar of N ticks
  const NT = 21;
  function hud(ctx, P, idx, t, s0, right) {
    const col = P.fg, p = ap(t, s0, 0.5);
    ctx.save(); ctx.font = F.mono(44); ctx.letterSpacing = '6px'; ctx.fillStyle = col; ctx.textBaseline = 'alphabetic';
    const L = 'POND LAB'; ctx.textAlign = 'left'; ctx.fillText(L.slice(0, Math.ceil(L.length * p)), 60, 214);
    const R = right || (String(idx).padStart(2, '0') + ' / ' + NT); ctx.textAlign = 'right'; ctx.fillText(R.slice(0, Math.ceil(R.length * p)), 1020, 214);
    const x0 = 60, x1 = 1020, gap = 10, tw = (x1 - x0 - gap * (NT - 1)) / NT;
    for (let i = 0; i < NT; i++) {
      const cur = i === idx - 1, done = i < idx - 1;
      ctx.fillStyle = rgba(col, cur ? 1 : done ? 0.55 : 0.2);
      const h = cur ? 14 : 6; ctx.fillRect(x0 + i * (tw + gap), 248 - h / 2, tw, h);
    }
    ctx.restore();
  }

  function label(ctx, s, x, y, col, p = 1, px = 44, align = 'center') {
    if (p <= 0) return; ctx.save(); ctx.font = F.mono(px); ctx.letterSpacing = '5px'; ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
    ctx.fillText(s.slice(0, Math.ceil(s.length * clamp(p))), x, y); ctx.restore();
  }
  // ---------- pictograms for this film (round-capped bars, discs, capsules; two tones each) ----------
  // hydra: origin = foot (x, y), body grows upward. o: len, tent (0..1 tentacle growth), sway, col, far, acc, cells (0..1), new (0..1 renew sweep)
  function hydraGeo(x, y, s, t, o = {}) {
    const L = 360 * s * (o.len ?? 1), sw = (o.sway ?? 1) * Math.sin(t * 1.3 + (o.seed || 0)) * 22 * s;
    return { B: [x, y], M: [x + sw * 0.35, y - L * 0.5], T: [x + sw, y - L], L };
  }
  function hydraBodyPath(ctx, g) { ctx.beginPath(); ctx.moveTo(g.B[0], g.B[1]); ctx.quadraticCurveTo(g.M[0], g.M[1], g.T[0], g.T[1]); }
  function tentacles(ctx, g, s, t, o, col, far) {
    const n = 6, tg = o.tent ?? 1; if (tg <= 0.02) return;
    const len = 290 * s * tg, sd = o.seed || 0;
    for (const pass of [0, 1]) for (let i = 0; i < n; i++) {
      if ((i % 2) !== pass) continue; // far tentacles (odd) first, near (even) after
      const a0 = -1.25 + (i / (n - 1)) * 2.5, c = i % 2 ? far : col;
      ctx.strokeStyle = c; ctx.lineWidth = 24 * s; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
      let px = g.T[0] + Math.sin(a0) * 30 * s, py = g.T[1] - 10 * s, an = a0; ctx.moveTo(px, py);
      for (let k = 1; k <= 12; k++) { an += a0 * 0.05 + Math.sin(t * 2.1 + i * 1.7 + k * 0.5 + sd) * 0.09; px += Math.sin(an) * len / 12; py -= Math.cos(an) * len / 12; ctx.lineTo(px, py); }
      ctx.stroke(); disc(ctx, px, py, 15 * s, c);
    }
  }
  function hydra(ctx, x, y, s, t, o = {}) {
    const col = o.col || CREAM, far = o.far || mix(col, '#000000', 0.25), g = hydraGeo(x, y, s, t, o);
    tentacles(ctx, g, s, t, o, col, far);
    ctx.strokeStyle = col; ctx.lineWidth = 104 * s; ctx.lineCap = 'round'; hydraBodyPath(ctx, g); ctx.stroke();
    if (o.new > 0 && o.new < 1) { // a renew sweep: the new tone climbs from the middle to both ends
      ctx.save(); hydraBodyPath(ctx, g); ctx.strokeStyle = o.acc; ctx.lineWidth = 104 * s; ctx.setLineDash([g.L * o.new * 1.2, 9999]); ctx.lineDashOffset = 0; ctx.stroke(); ctx.restore();
    }
    if (o.cells > 0) { // stem cells: dots inside the column, drifting out to both ends
      ctx.save(); hydraBodyPath(ctx, g); ctx.lineWidth = 92 * s; ctx.strokeStyle = '#000'; ctx.globalCompositeOperation = 'source-atop';
      const r = rng(77); for (let i = 0; i < 46; i++) { const ph = r(), side = r() < 0.5 ? -1 : 1, u = (ph + t * 0.12 * (o.flow || 0)) % 1, q = 0.5 + side * u * 0.5;
        const bx = (1 - q) * (1 - q) * g.B[0] + 2 * (1 - q) * q * g.M[0] + q * q * g.T[0], by = (1 - q) * (1 - q) * g.B[1] + 2 * (1 - q) * q * g.M[1] + q * q * g.T[1];
        disc(ctx, bx + (r() - 0.5) * 70 * s, by, 13 * s * o.cells * (o.flow ? 1 - u * 0.5 : 1), i % 3 ? o.acc : far); }
      ctx.restore();
    }
    disc(ctx, g.T[0], g.T[1] - 8 * s, 44 * s, col); disc(ctx, g.T[0], g.T[1] - 30 * s, 18 * s, far); // mouth cone
    ctx.save(); ctx.beginPath(); ctx.ellipse(g.B[0], g.B[1] + 26 * s, 70 * s, 30 * s, 0, 0, TAU); ctx.fillStyle = far; ctx.fill(); ctx.restore(); // foot disc
  }
  // a hydra piece (a short capsule) that regrows: o.grow 0..1 (tentacles at top, foot at bottom)
  function piece(ctx, x, y, s, t, o = {}) { hydra(ctx, x, y, s, t, { ...o, len: lerp(o.len0 ?? 0.35, 1, o.grow ?? 0), tent: o.grow ?? 0, sway: 0.5 + (o.grow ?? 0) * 0.5 }); }
  function finger(ctx, x, y, s, col, far) { seg(ctx, [x - 330 * s, y], [x + 140 * s, y], 150 * s, col); rrect(ctx, x + 30 * s, y - 62 * s, 130 * s, 124 * s, 50 * s, far); rrect(ctx, x - 470 * s, y - 92 * s, 150 * s, 184 * s, 40 * s, far); seg(ctx, [x - 120 * s, y - 70 * s], [x - 120 * s, y - 40 * s], 10 * s, far); }
  function person(ctx, cx, top, s, col, far) { const hr = 78 * s, hy = top + hr;
    seg(ctx, [cx - 60 * s, hy + 150 * s], [cx - 150 * s, hy + 360 * s], 40 * s, far); seg(ctx, [cx + 60 * s, hy + 150 * s], [cx + 150 * s, hy + 360 * s], 40 * s, far);
    rrect(ctx, cx - 72 * s, hy + 105 * s, 144 * s, 330 * s, 60 * s, col); seg(ctx, [cx - 40 * s, hy + 420 * s], [cx - 52 * s, hy + 580 * s], 46 * s, col); seg(ctx, [cx + 40 * s, hy + 420 * s], [cx + 52 * s, hy + 580 * s], 46 * s, col); disc(ctx, cx, hy, hr, col); }
  function cane(ctx, x, y, s, col) { ctx.strokeStyle = col; ctx.lineWidth = 34 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y + 220 * s); ctx.lineTo(x, y - 120 * s); ctx.arc(x - 60 * s, y - 120 * s, 60 * s, 0, Math.PI, true); ctx.stroke(); }
  function cross(ctx, x, y, r, col, p) { if (p <= 0) return; const a = E.oExp(p); seg(ctx, [x - r, y - r], [x - r + 2 * r * a, y - r + 2 * r * a], r * 0.22, col); if (p > 0.5) { const b = E.oExp((p - 0.5) * 2); seg(ctx, [x + r, y - r], [x + r - 2 * r * b, y - r + 2 * r * b], r * 0.22, col); } }
  function fishP(ctx, x, y, s, t, col, far, gape = 0, flip = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(flip * s, s); const tw = Math.sin(t * 7) * 0.18;
    ctx.save(); ctx.translate(-190, 0); ctx.rotate(tw); ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(-110, -90); ctx.lineTo(-110, 90); ctx.closePath(); ctx.fillStyle = far; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.ellipse(0, 0, 220, 130, 0, 0, TAU); ctx.fillStyle = col; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-20, -120); ctx.lineTo(80, -190); ctx.lineTo(120, -110); ctx.closePath(); ctx.fillStyle = far; ctx.fill();
    if (gape > 0) { ctx.beginPath(); ctx.moveTo(230, 0); ctx.lineTo(110, -10); ctx.lineTo(230, -110 * gape); ctx.lineTo(260, 110 * gape); ctx.closePath(); ctx.fillStyle = far; ctx.fill(); }
    disc(ctx, 120, -40, 26, far); ctx.restore(); }
  function knife(ctx, x, y, s, rot, col, far) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -40, 0, 80, 230, 30, far); ctx.beginPath(); ctx.moveTo(-36, 0); ctx.lineTo(36, 0); ctx.lineTo(10, -300); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
  function calendar(ctx, x, y, s, col, far, acc, n) { rrect(ctx, x - 300 * s, y - 260 * s, 600 * s, 520 * s, 40 * s, col); rrect(ctx, x - 300 * s, y - 260 * s, 600 * s, 110 * s, 40 * s, far);
    for (let i = 0; i < 28; i++) { const cx = x - 240 * s + (i % 7) * 80 * s, cy = y - 90 * s + Math.floor(i / 7) * 82 * s; disc(ctx, cx, cy, 26 * s, i < n ? acc : mix(col, far, 0.35)); }
    seg(ctx, [x - 160 * s, y - 300 * s], [x - 160 * s, y - 220 * s], 26 * s, far); seg(ctx, [x + 160 * s, y - 300 * s], [x + 160 * s, y - 220 * s], 26 * s, far); }
  function bigText(ctx, s, x, y, px, col, align = 'center') { ctx.save(); ctx.font = F.en(900, px); ctx.letterSpacing = (-0.02 * px) + 'px'; ctx.textAlign = align; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); }
  const fmt = (n) => Math.round(n).toLocaleString('en-US');
  // gentle camera: slow push + drift on every shot; punches on hits
  function cam(ctx, t, s0, s1, o = {}) { const u = E.io3(clamp((t - s0) / Math.max(0.1, s1 - s0))); let z = lerp(o.z0 ?? 1.0, o.z1 ?? 1.05, u);
    (o.punch || []).forEach((p) => { z *= 1 + 0.06 * E.oExp(ap(t, p - 0.03, 0.12)) * (1 - E.o3(ap(t, p + 0.25, 0.7))); });
    const cx = o.cx ?? 540, cy = o.cy ?? 820; ctx.translate(cx + Math.sin(t * 0.9) * 8, cy - 40 + Math.cos(t * 0.7) * 7); ctx.scale(z, z); ctx.translate(-cx, -cy); }
  const S0 = (i) => P_[i].s;
  const ON = (P) => (P.light ? INK : CREAM), ONF = (P) => (P.light ? mix(INK, P.base, 0.4) : mix(CREAM, P.base, 0.42));
  const TB = 1310; // title baseline
  const sc = (i, P, draw) => ({ s: i === 0 ? 0 : (typeof i === 'number' ? S0(i) : i), P, draw });
  // shared hero: the hydra standing on the stage disc
  const HX = 540, HY = 1110;
  const scenes = [
    // 1 hook: finished hydra on its stage, hook title at full size from frame 0; a cane appears on 'old age' and is crossed out
    sc(0, 'teal', (ctx, t) => { const P = PAL.teal; bg(ctx, P, t, 0, 11); ctx.save(); cam(ctx, t, 0, S0(1), { z0: 1.0, z1: 1.06, punch: [w(0, 'never')] }); stage(ctx, P, t, 540, 820, 390, -9);
      hydra(ctx, HX, HY, 1.15, t, { col: CREAM, far: P.far });
      const kc = E.oBack(ap(t, w(0, 'old') - 0.15, 0.3)); if (kc > 0) { ctx.save(); ctx.translate(860, 760); ctx.scale(kc, kc); cane(ctx, 0, 0, 1, P.acc); cross(ctx, -20, 40, 150, CREAM, ap(t, w(0, 'age'), 0.3)); ctx.restore(); }
      ctx.restore(); titles(ctx, t, P, [{ k: 'big', s: '1,400 YEARS?', t0: -1, t1: 1.5, px: 210, col: PAL.teal.acc }]); hud(ctx, P, 1, t, -1); }),
    // 2 it's a hydra
    sc(1, 'dusk', (ctx, t) => { const P = PAL.dusk, s0 = S0(1); bg(ctx, P, t, s0, 22); ctx.save(); cam(ctx, t, s0, S0(2), { z0: 1.08, z1: 1.0 }); stage(ctx, P, t, 540, 820, 390, -9);
      hydra(ctx, HX, HY, 1.15, t, { col: CREAM, far: P.far, seed: 1 }); ctx.restore();
      titles(ctx, t, P, [{ k: 'big', s: 'HYDRA', t0: s0 - 0.05, px: 230, col: P.acc }, { k: 'tag', s: 'POND ANIMAL', t0: s0 + 0.15 }]); hud(ctx, P, 2, t, s0); }),
    // 3 fingernail: a finger beside the hydra, same scale, ruler 1 cm
    sc(2, 'mud', (ctx, t) => { const P = PAL.mud, s0 = S0(2); bg(ctx, P, t, s0, 33); ctx.save(); cam(ctx, t, s0, S0(3), { z0: 1.0, z1: 1.06, punch: [w(2, 'fingernail')] }); stage(ctx, P, t, 540, 820, 390, -9);
      const k = E.oExp(ap(t, s0 - 0.1, 0.4)); finger(ctx, 520 + (1 - k) * 600, 1000, 1.0, mix(INK, P.base, 0.15), mix(INK, P.base, 0.45));
      hydra(ctx, 430, 920, 0.62, t, { col: INK, far: mix(INK, P.base, 0.45), seed: 2 });
      const kr = ap(t, w(2, 'long') - 0.1, 0.4); seg(ctx, [300, 1150], [300 + 360 * E.oExp(kr), 1150], 14, INK); seg(ctx, [300, 1120], [300, 1180], 14, INK); if (kr > 0.6) seg(ctx, [660, 1120], [660, 1180], 14, INK);
      ctx.restore(); titles(ctx, t, P, [{ k: 'big', s: '≈ 1 CM', t0: s0 - 0.05, px: 220 }, { k: 'sub', s: 'FINGERNAIL-SIZED', t0: w(2, 'fingernail') - 0.15 }]); hud(ctx, P, 3, t, s0); }),
    // 4 a tube with arms: labelled diagram, tentacles wave hard
    sc(3, 'weed', (ctx, t) => { const P = PAL.weed, s0 = S0(3); bg(ctx, P, t, s0, 44); ctx.save(); cam(ctx, t, s0, S0(4), { z0: 1.04, z1: 1.1, cy: 760 }); stage(ctx, P, t, 540, 820, 390, -9);
      hydra(ctx, HX, HY, 1.15, t * 1.8, { col: CREAM, far: P.far, seed: 3 });
      const k1 = ap(t, w(3, 'tube') - 0.1, 0.3), k2 = ap(t, w(3, 'arms') - 0.1, 0.3);
      label(ctx, 'TUBE', 250, 900, P.acc, k1, 52); seg(ctx, [330, 885], [330 + 120 * E.oExp(k1), 885], 10, P.acc);
      label(ctx, 'ARMS', 880, 330, P.acc, k2, 52); ctx.restore();
      titles(ctx, t, P, [{ k: 'big', s: 'TUBE + ARMS', t0: s0 - 0.05, px: 200 }]); hud(ctx, P, 4, t, s0); }),
    // 5 1,800 hydras for ~10 years: icon wall, count-up slam, then a year counter
    sc(4, 'ink', (ctx, t) => { const P = PAL.ink, s0 = S0(4); bg(ctx, P, t, s0, 55, { spread: 0.6 }); ctx.save(); cam(ctx, t, s0, S0(5), { z0: 1.0, z1: 1.05, cy: 760 });
      const t0 = w(4, 'eighteen') - 0.15, n = Math.round(1800 * E.io3(ap(t, t0, 0.9))), cols = 40, cw = 24;
      for (let i = 0; i < 1800; i++) { const cx = 72 + (i % cols) * cw, cy = 380 + Math.floor(i / cols) * 17.5; const on = i < n;
        if (!on && t > t0) { disc(ctx, cx, cy, 2.5, rgba(CREAM, 0.12)); continue; } if (!on) { disc(ctx, cx, cy, 2.5, rgba(CREAM, 0.25)); continue; }
        seg(ctx, [cx, cy + 6], [cx, cy - 3], 6, i % 9 ? CREAM : P.acc); seg(ctx, [cx - 5, cy - 8 + Math.sin(t * 3 + i) * 1.5], [cx + 5, cy - 8 - Math.sin(t * 3 + i) * 1.5], 3, i % 9 ? CREAM : P.acc); }
      ctx.restore();
      const yrs = Math.min(10, 10 * E.io3(ap(t, w(4, 'almost') - 0.1, 0.8)));
      titles(ctx, t, P, [{ k: 'big', s: t > t0 ? fmt(n) : 'HOW MANY?', t0: s0 - 0.05, px: 220, col: P.acc }, { k: 'sub', s: 'HYDRAS WATCHED', t0: w(4, 'watched') - 0.12 }, { k: 'tag', s: '≈ ' + yrs.toFixed(0) + ' YEARS', t0: w(4, 'almost') - 0.12 }]); hud(ctx, P, 5, t, s0); }),
    // 6 the old ones never got weaker: young vs old, same strength bars
    sc(5, 'rose', (ctx, t) => { const P = PAL.rose, s0 = S0(5); bg(ctx, P, t, s0, 66); ctx.save(); cam(ctx, t, s0, S0(6), { z0: 1.06, z1: 1.0 });
      stage(ctx, P, t, 300, 820, 250, -9); stage(ctx, P, t, 780, 820, 250, -9);
      const ink = INK, inkF = mix(INK, P.base, 0.42);
      hydra(ctx, 300, 1010, 0.62, t, { col: ink, far: inkF, seed: 4 }); hydra(ctx, 780, 1010, 0.62, t, { col: ink, far: inkF, seed: 5 });
      label(ctx, 'YOUNG', 300, 520, ink, 1, 46); label(ctx, 'OLD', 780, 520, ink, ap(t, w(5, 'old') - 0.1, 0.3), 46);
      const pb = E.oExp(ap(t, w(5, 'faster') - 0.3, 0.5)); [300, 780].forEach((x, j) => { for (let i = 0; i < 5; i++) rrect(ctx, x - 130 + i * 54, 1080, 44, 70, 10, (j === 0 || i < 5 * pb) ? P.acc : rgba(INK, 0.15)); });
      ctx.restore(); titles(ctx, t, P, [{ k: 'big', s: 'OLD = YOUNG', t0: w(5, 'old') - 0.1, px: 200 }, { k: 'tag', s: 'SAME RISK OF DYING', t0: w(5, 'die') - 0.1 }]); hud(ctx, P, 6, t, s0); }),
    // 7 death rate stayed flat: you rise, hydra stays flat
    sc(6, 'dusk', (ctx, t) => { const P = PAL.dusk, s0 = S0(6); bg(ctx, P, t, s0, 77, { spread: 0.5 }); ctx.save(); cam(ctx, t, s0, S0(7), { z0: 1.0, z1: 1.07, punch: [w(6, 'flat')] });
      const x0 = 140, x1 = 940, y0 = 1080, y1 = 440, p = E.io3(ap(t, s0 - 0.1, 1.1));
      seg(ctx, [x0, y1 - 20], [x0, y0], 12, rgba(CREAM, 0.5)); seg(ctx, [x0, y0], [x1 + 20, y0], 12, rgba(CREAM, 0.5));
      ctx.strokeStyle = PAL.rose.t[3]; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 40 * p; i++) { const u = i / 40, x = lerp(x0 + 20, x1, u), y = y0 - 30 - (y0 - y1 - 60) * Math.pow(u, 3.2); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      seg(ctx, [x0 + 20, 930], [lerp(x0 + 20, x1, p), 930], 22, P.acc);
      label(ctx, 'YOU', 760, 420, PAL.rose.t[4], ap(t, s0 + 0.5, 0.3), 64); label(ctx, 'HYDRA', 340, 890, P.acc, ap(t, w(6, 'flat') - 0.2, 0.3), 64);
      if (p > 0.95) hydra(ctx, lerp(x0 + 20, x1, p) + 10, 925, 0.16, t, { col: P.acc, far: mix(P.acc, P.base, 0.4) });
      label(ctx, 'AGE →', x1 - 40, y0 + 70, rgba(CREAM, 0.7), 1, 38, 'right');
      ctx.restore(); titles(ctx, t, P, [{ k: 'big', s: 'FLAT LINE', t0: w(6, 'death') - 0.1, px: 210, col: P.acc }]); hud(ctx, P, 7, t, s0); }),
    // 8 so what's the trick? a magnifier sweeps over the hydra
    sc(7, 'mud', (ctx, t) => { const P = PAL.mud, s0 = S0(7); bg(ctx, P, t, s0, 88); ctx.save(); cam(ctx, t, s0, S0(8), { z0: 1.0, z1: 1.08 }); stage(ctx, P, t, 540, 820, 390, -9);
      hydra(ctx, HX, HY, 1.15, t, { col: INK, far: mix(INK, P.base, 0.45), seed: 6 });
      const mx = 540 + Math.sin(t * 3) * 120, my = 760 + Math.cos(t * 2.4) * 60; ring(ctx, mx, my, 130, 30, P.acc); seg(ctx, [mx + 92, my + 92], [mx + 200, my + 200], 44, P.acc);
      ctx.restore(); titles(ctx, t, P, [{ k: 'big', s: 'THE TRICK?', t0: s0 - 0.05, px: 210 }]); hud(ctx, P, 8, t, s0); }),
    // 9 packed with stem cells: push into the body, dots light up
    sc(8, 'teal', (ctx, t) => { const P = PAL.teal, s0 = S0(8); bg(ctx, P, t, s0, 99); ctx.save(); cam(ctx, t, s0, S0(9), { z0: 1.12, z1: 1.32, cy: 800 }); stage(ctx, P, t, 540, 820, 390, -9);
      hydra(ctx, HX, HY, 1.15, t, { col: CREAM, far: P.far, acc: P.acc, cells: 0.55 + 0.45 * E.oBack(ap(t, w(8, 'stem') - 0.15, 0.35)), seed: 7 });
      ctx.restore(); titles(ctx, t, P, [{ k: 'big', s: 'STEM CELLS', t0: w(8, 'packed') - 0.15, px: 210, col: P.acc }]); hud(ctx, P, 9, t, s0); }),
    // 10 new cells nonstop, old ones shed off the ends
    sc(9, 'weed', (ctx, t) => { const P = PAL.weed, s0 = S0(9); bg(ctx, P, t, s0, 111); ctx.save(); cam(ctx, t, s0, S0(10), { z0: 1.02, z1: 1.08 }); stage(ctx, P, t, 540, 820, 390, -9);
      hydra(ctx, HX, HY, 1.15, t, { col: CREAM, far: P.far, acc: P.acc, cells: 1, flow: 3, seed: 8 });
      const ks = ap(t, w(9, 'sheds') - 0.1, 0.3); if (ks > 0) { const r = rng(5); for (let i = 0; i < 14; i++) { const u = ((t - w(9, 'sheds')) * 0.6 + r()) % 1; if (u < 0) continue; const top = i % 2 === 0;
        const x = top ? 540 + (r() - 0.5) * 520 + Math.sin(t + i) * 20 : 540 + (r() - 0.5) * 260, y = top ? 330 - u * 160 : 1170 + u * 120; disc(ctx, x, y, 14 * (1 - u), rgba(CREAM, 0.8 * (1 - u))); } }
      // arrows: from the middle out to both ends
      const ka = ap(t, w(9, 'builds') - 0.1, 0.3); if (ka > 0) { const off = ((t * 1.5) % 1) * 60; ctx.globalAlpha = ka; [-1, 1].forEach((d) => { for (let i = 0; i < 3; i++) { const y = 870 + d * (60 + i * 90 + off); seg(ctx, [210, y], [250, y + d * 30], 14, P.acc); seg(ctx, [290, y], [250, y + d * 30], 14, P.acc); } }); ctx.globalAlpha = 1; label(ctx, 'NEW', 250, 880, P.acc, ka, 40); }
      ctx.restore(); titles(ctx, t, P, [{ k: 'big', s: 'NEW IN, OLD OUT', t0: w(9, 'builds') - 0.12, px: 200, col: P.acc }]); hud(ctx, P, 10, t, s0); }),
    // 11 every four weeks a whole new body: calendar fills, the body repaints
    sc(10, 'rose', (ctx, t) => { const P = PAL.rose, s0 = S0(10); bg(ctx, P, t, s0, 122); ctx.save(); cam(ctx, t, s0, S0(11), { z0: 1.0, z1: 1.06, punch: [w(10, 'whole')] });
      const n = Math.round(28 * E.io3(ap(t, w(10, 'every') - 0.1, 1.0))); calendar(ctx, 330, 760, 0.62, CREAM, PAL.rose.t[0], PAL.dusk.t[2], n);
      label(ctx, 'DAY ' + n, 330, 1010, INK, 1, 44);
      stage(ctx, P, t, 790, 820, 230, -9); hydra(ctx, 790, 1000, 0.6, t, { col: INK, far: mix(INK, P.base, 0.42), acc: PAL.dusk.t[3], new: ap(t, w(10, 'whole') - 0.3, 0.8), seed: 9 });
      ctx.restore(); titles(ctx, t, P, [{ k: 'big', s: '≈ 4 WEEKS', t0: s0 - 0.05, px: 210 }, { k: 'sub', s: 'BRAND-NEW BODY', t0: w(10, 'whole') - 0.12 }]); hud(ctx, P, 11, t, s0); }),
    // 12 1740s: Abraham Trembley (faceless figure) cuts one in half
    sc(11, 'mud', (ctx, t) => { const P = PAL.mud, s0 = S0(11); bg(ctx, P, t, s0, 133); ctx.save(); cam(ctx, t, s0, S0(12), { z0: 1.0, z1: 1.05, punch: [w(11, 'half')] }); stage(ctx, P, t, 640, 820, 360, -9);
      const ink = INK, inkF = mix(INK, P.base, 0.45); person(ctx, 230, 470, 1.05, ink, inkF); // wig: a cream disc cap
      const tc = w(11, 'half') - 0.05, cut = ap(t, tc, 0.4), dy = E.oExp(cut) * 150;
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 870); ctx.clip(); ctx.translate(0, -dy * 0.6); hydra(ctx, 680, 1110, 1.0, t, { col: ink, far: inkF, seed: 10 }); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(0, 870, W, 1000); ctx.clip(); ctx.translate(0, dy * 0.4); hydra(ctx, 680, 1110, 1.0, t, { col: ink, far: inkF, seed: 10 }); ctx.restore();
      const kk = ap(t, w(11, 'cut') - 0.35, 0.5); knife(ctx, lerp(1000, 820, E.io3(kk)) - E.oExp(cut) * 320 + E.io3(ap(t, tc + 0.45, 0.4)) * 700, 870 - 10, 0.75, -Math.PI / 2, CREAM, ink);
      ctx.restore(); titles(ctx, t, P, [{ k: 'big', s: '1740s', t0: s0 - 0.05, px: 230 }, { k: 'sub', s: 'ABRAHAM TREMBLEY', t0: w(11, 'abraham') - 0.12 }]); hud(ctx, P, 12, t, s0); }),
    // 13 both halves grew back
    sc(12, 'teal', (ctx, t) => { const P = PAL.teal, s0 = S0(12); bg(ctx, P, t, s0, 144); ctx.save(); cam(ctx, t, s0, S0(13), { z0: 1.0, z1: 1.06 }); stage(ctx, P, t, 540, 820, 390, -9);
      const g = E.io3(ap(t, s0 + 0.05, 0.9)); piece(ctx, 330, 1090, 0.82, t, { col: CREAM, far: P.far, grow: g, len0: 0.5, seed: 11 }); piece(ctx, 750, 1090, 0.82, t, { col: CREAM, far: P.far, grow: g, len0: 0.5, seed: 12 });
      ctx.restore(); titles(ctx, t, P, [{ k: 'big', s: '1 → 2', t0: s0 - 0.05, px: 240, col: P.acc }]); hud(ctx, P, 13, t, s0); }),
    // 14 so he kept cutting: pace ladder, snip snip snip
    sc(13, 'dusk', (ctx, t) => { const P = PAL.dusk, s0 = S0(13); bg(ctx, P, t, s0, 155, { jumps: [s0 + 0.15, s0 + 0.5, s0 + 0.85] }); ctx.save(); cam(ctx, t, s0, S0(14), { z0: 1.0, z1: 1.04, punch: [s0 + 0.15, s0 + 0.5, s0 + 0.85] });
      const n = 2 + (t > s0 + 0.15 ? 1 : 0) + (t > s0 + 0.5 ? 1 : 0) + (t > s0 + 0.85 ? 2 : 0);
      for (let i = 0; i < n; i++) { const x = 540 + (i - (n - 1) / 2) * (900 / Math.max(n, 2)) * 0.9, born = [0, 0, s0 + 0.15, s0 + 0.5, s0 + 0.85, s0 + 0.85][i]; const kk = born ? E.oBack(ap(t, born, 0.25)) : 1; ctx.save(); ctx.translate(x, 1060 + (i % 2) * 40); ctx.rotate(Math.sin(t * 2 + i) * 0.08 + (1 - kk) * 0.6); piece(ctx, 0, 0, 0.9, t, { col: CREAM, far: P.far, grow: 0.12, len0: 0.38, seed: i }); ctx.restore(); }
      knife(ctx, 540 + Math.sin(t * 12) * 300, 760, 0.6, -Math.PI / 2 + Math.sin(t * 12) * 0.2, P.acc, P.t[0]);
      ctx.restore(); titles(ctx, t, P, [{ k: 'big', s: 'SNIP SNIP SNIP', t0: s0 - 0.05, px: 180 }]); hud(ctx, P, 14, t, s0); }),
    // 15 MID-POINT REWARD: every piece became a new hydra (icon wall bursts in, camera punch)
    sc(14, 'weed', (ctx, t) => { const P = PAL.weed, s0 = S0(14); bg(ctx, P, t, s0, 166, { spread: 0.8, jumps: [w(14, 'new') - 0.1] }); ctx.save(); cam(ctx, t, s0, S0(15), { z0: 1.0, z1: 1.08, punch: [w(14, 'piece'), w(14, 'new')] });
      const g = E.io3(ap(t, s0 + 0.05, 0.8));
      for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { const k = j * 4 + i, x = 175 + i * 243, y = 610 + j * 260; const kk = E.oBack(ap(t, s0 + 0.05 + k * 0.05, 0.3));
        if (kk > 0) { ctx.save(); ctx.translate(x, y); ctx.scale(kk, kk); piece(ctx, 0, 0, 0.36, t, { col: k === 5 ? P.acc : CREAM, far: P.far, grow: g, len0: 0.4, seed: k }); ctx.restore(); } }
      ctx.restore(); titles(ctx, t, P, [{ k: 'big', s: 'EVERY PIECE', t0: s0 - 0.05, px: 200, col: P.acc }, { k: 'sub', s: '= A NEW HYDRA', t0: w(14, 'new') - 0.12 }]); hud(ctx, P, 15, t, s0); }),
    // 16 1972: broken into single cells (the hydra bursts into dots)
    sc(15, 'ink', (ctx, t) => { const P = PAL.ink, s0 = S0(15); bg(ctx, P, t, s0, 177, { spread: 0.6 }); ctx.save(); cam(ctx, t, s0, S0(16), { z0: 1.0, z1: 1.06, punch: [w(15, 'broke')] }); stage(ctx, P, t, 540, 820, 390, -9);
      const kb = E.o3(ap(t, w(15, 'broke') - 0.1, 0.9)); cellCloud(ctx, t, 1 - kb, P);
      ctx.restore(); titles(ctx, t, P, [{ k: 'big', s: '1972', t0: s0 - 0.05, px: 240, col: P.acc }, { k: 'sub', s: 'SINGLE CELLS', t0: w(15, 'single') - 0.12 }]); hud(ctx, P, 16, t, s0); }),
    // 17 the cells crawl back together into a new animal
    sc(16, 'teal', (ctx, t) => { const P = PAL.teal, s0 = S0(16); bg(ctx, P, t, s0, 188); ctx.save(); cam(ctx, t, s0, S0(17), { z0: 1.06, z1: 1.0, punch: [w(16, 'animal')] }); stage(ctx, P, t, 540, 820, 390, -9);
      const kr = E.io3(ap(t, s0 + 0.1, 2.0)); cellCloud(ctx, t, kr, P);
      ctx.restore(); titles(ctx, t, P, [{ k: 'big', s: 'REASSEMBLED', t0: w(16, 'packed') - 0.12, px: 190, col: P.acc }]); hud(ctx, P, 17, t, s0); }),
    // 18 1,400 years, 5 % still alive (lab estimate): 20 hydras, one stays lit
    sc(17, 'dusk', (ctx, t) => { const P = PAL.dusk, s0 = S0(17); bg(ctx, P, t, s0, 199); ctx.save(); cam(ctx, t, s0, S0(18), { z0: 1.0, z1: 1.06, punch: [w(17, 'years')] });
      const fade = E.io3(ap(t, w(17, 'five') - 0.1, 0.9));
      for (let i = 0; i < 20; i++) { const x = 180 + (i % 5) * 180, y = 560 + Math.floor(i / 5) * 170, lit = i === 12; const a = lit ? 1 : 1 - 0.8 * fade;
        ctx.globalAlpha = a; hydra(ctx, x, y + 40, 0.24, t, { col: lit && fade > 0.3 ? P.acc : CREAM, far: P.far, seed: i }); ctx.globalAlpha = 1; }
      const ny = Math.round(1400 * E.io3(ap(t, w(17, 'fourteen') - 0.15, 1.0)));
      ctx.restore(); titles(ctx, t, P, [{ k: 'big', s: t > w(17, 'fourteen') - 0.15 ? fmt(ny) + ' YEARS' : 'HOW LONG?', t0: s0 - 0.05, px: 190, col: P.acc }, { k: 'tag', s: 'LAB ESTIMATE', t0: s0 + 0.2 }]); hud(ctx, P, 18, t, s0); }),
    // 19 in a pond, though? a fish shape drifts toward the hydra
    sc(18, 'weed', (ctx, t) => { const P = PAL.weed, s0 = S0(18); bg(ctx, P, t, s0, 211); ctx.save(); cam(ctx, t, s0, S0(19), { z0: 1.0, z1: 1.05 }); stage(ctx, P, t, 540, 820, 390, -9);
      ctx.beginPath(); ctx.ellipse(700, 1185, 190, 60, 0, 0, TAU); ctx.fillStyle = P.t[0]; ctx.fill(); // a pond stone
      for (let i = 0; i < 3; i++) { const x = 300 + i * 260; seg(ctx, [x, 1200], [x + Math.sin(t * 1.4 + i) * 30, 860 + i * 40], 22, P.t[1]); } // weed stems
      hydra(ctx, 700, 1150, 0.62, t, { col: CREAM, far: P.far, seed: 13 });
      fishP(ctx, lerp(-200, 260, E.io3(ap(t, s0 - 0.1, 1.4))), 720, 0.7, t, P.acc, mix(P.acc, P.base, 0.4), 0, 1);
      ctx.restore(); titles(ctx, t, P, [{ k: 'big', s: 'IN A POND?', t0: s0 - 0.05, px: 210 }]); hud(ctx, P, 19, t, s0); }),
    // 20 something usually eats it first: gulp, the hydra is gone (no gore)
    sc(19, 'mud', (ctx, t) => { const P = PAL.mud, s0 = S0(19), tg = w(19, 'eats') - 0.05; bg(ctx, P, t, s0, 222); ctx.save(); cam(ctx, t, s0, S0(20), { z0: 1.0, z1: 1.04, punch: [tg] }); stage(ctx, P, t, 540, 820, 390, -9);
      const gone = t > tg + 0.12; if (!gone) hydra(ctx, 720, 1080, 0.7, t, { col: INK, far: mix(INK, P.base, 0.45), seed: 14 });
      const fx = lerp(120, 520, E.io3(ap(t, s0 - 0.1, 0.9))) + (t > tg ? E.oExp(ap(t, tg, 0.2)) * 120 : 0), gape = t < tg ? E.o3(ap(t, s0 + 0.3, 0.4)) : 1 - E.oExp(ap(t, tg + 0.05, 0.15));
      fishP(ctx, fx, 760, 0.95, t, PAL.teal.t[2], PAL.teal.t[0], gape, 1);
      if (gone) { const r = rng(9); for (let i = 0; i < 5; i++) { const u = ((t - tg) * 0.7 + i * 0.2) % 1; disc(ctx, fx + 220 + r() * 60, 660 - u * 300, 16 * (1 - u) + 4, rgba(CREAM, 0.7 * (1 - u))); } }
      ctx.restore(); titles(ctx, t, P, [{ k: 'big', s: 'LUNCH.', t0: tg, px: 240 }, { k: 'tag', s: 'STILL NOT OLD AGE', t0: tg + 0.4 }]); hud(ctx, P, 20, t, s0); }),
    // 21 end: you vs the hydra, one question
    sc(20, 'teal', (ctx, t) => { const P = PAL.teal, s0 = S0(20); bg(ctx, P, t, s0, 233, { stopAt: (j) => P_[20].e - 0.3 + (j % 6) * 0.08 }); ctx.save(); cam(ctx, t, s0, DURATION, { z0: 1.0, z1: 1.08, punch: [w(20, 'would')] }); stage(ctx, P, t, 540, 820, 390, -9);
      person(ctx, 330, 440, 1.1, CREAM, P.far); hydra(ctx, 760, 1110, 0.95, t, { col: P.acc, far: mix(P.acc, P.base, 0.4), seed: 15 });
      label(ctx, 'YOU', 330, 410, CREAM, ap(t, w(20, 'you') - 0.1, 0.3), 46); label(ctx, '?', 560, 560, P.acc, ap(t, w(20, 'would') - 0.1, 0.2), 150);
      ctx.restore(); titles(ctx, t, P, [{ k: 'big', s: 'STOP AGING?', t0: w(20, 'stop') - 0.12, t1: w(20, 'would') - 0.15, px: 200 }, { k: 'big', s: 'WOULD YOU?', t0: w(20, 'would') - 0.1, px: 220, col: P.acc }, { k: 'tag', s: 'TELL ME IN THE COMMENTS', t0: w(20, 'would') + 0.1 }]); hud(ctx, P, 21, t, s0); }),
  ];
  // the cell cloud: k = 0 scattered cells, k = 1 a whole hydra (cells settle onto the body outline)
  const CELLS = (() => { const r = rng(4242), out = []; const g = { B: [HX, HY], M: [HX, HY - 207], T: [HX, HY - 414] };
    for (let i = 0; i < 150; i++) { let tx, ty; if (i < 95) { const q = r(); tx = HX + (r() - 0.5) * 110; ty = HY - q * 414; } else { const a = -1.25 + r() * 2.5, d = 40 + r() * 300; tx = HX + Math.sin(a) * d; ty = HY - 430 - Math.cos(a) * d; }
      out.push({ tx, ty, sx: 120 + r() * 840, sy: 380 + r() * 820, ph: r() * TAU, r: 14 + r() * 10, c: r() < 0.3 }); } return out; })();
  function cellCloud(ctx, t, k, P) {
    if (k > 0.97) { hydra(ctx, HX, HY, 1.15, t, { col: CREAM, far: P.far, seed: 16 }); ctx.globalAlpha = 1 - (k - 0.97) / 0.03; }
    CELLS.forEach((c, i) => { const wob = (1 - k) * 18; const x = lerp(c.sx, c.tx, k) + Math.sin(t * 2 + c.ph) * wob, y = lerp(c.sy, c.ty, k) + Math.cos(t * 1.7 + c.ph) * wob;
      disc(ctx, x, y, c.r * lerp(1, 1.9, k), c.c ? P.acc : CREAM); });
    ctx.globalAlpha = 1;
  }

  // ---------- captions: word-synced groups on a solid band in the shot's darkest tone ----------
  const MERGE = { eighteen: ['hundred', '1,800'], fourteen: ['hundred', '1,400'], five: ['percent', '5%'] };
  const CAPS = (() => { const out = []; P_.forEach((p) => { const raw = p.text.split(/\s+/), ws = p.words; const toks = [];
      for (let j = 0; j < raw.length; j++) { const lw = ws[j][0], m = MERGE[lw]; if (m && ws[j + 1] && ws[j + 1][0] === m[0]) { toks.push([m[1] + (/[.,?!:]$/.test(raw[j + 1]) ? raw[j + 1].slice(-1) : ''), ws[j][1], j + 1]); j++; } else toks.push([raw[j], ws[j][1], j]); }
      let g = []; const flush = (k) => { if (!g.length) return; const lastJ = g[g.length - 1][2]; out.push({ s: g[0][1], e: lastJ + 1 < ws.length ? ws[lastJ + 1][1] : p.e + 0.25, grp: g.map((q) => [q[0].replace(/[.,:!?]+$/, ''), q[1]]) }); g = []; };
      toks.forEach((tk) => { g.push(tk); if (g.length === 3 || /[.,:?!]$/.test(tk[0])) flush(); }); flush(); }); return out; })();
  function captions(ctx, t, P) {
    if (t < 1.55) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c) return; const last = c.grp[c.grp.length - 1][1];
    if (CUTS.some((x) => x.t > last + 0.05 && t >= x.t - 0.02)) return;
    const px = 84; ctx.save(); ctx.font = F.en(900, px); ctx.letterSpacing = '-1px'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const words = c.grp.map((g) => g[0].toUpperCase()), gap = 26, ws = words.map((s) => ctx.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1);
    const scl = Math.min(1, 900 / total), k = E.oExp(ap(t, c.s - 0.07, 0.12)), bw = total * scl + 70, by = 1605;
    ctx.beginPath(); ctx.rect(540 - bw / 2 - 4, by - 58, bw + 8, 116); ctx.clip(); ctx.translate(0, (1 - k) * 110);
    rrect(ctx, 540 - bw / 2, by - 54, bw, 108, 16, P.light ? INK : P.t[0]);
    ctx.translate(540, by + 4); ctx.scale(scl, scl); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); ctx.fillStyle = cur ? '#f2c35a' : CREAM; ctx.globalAlpha = on ? 1 : 0.45; ctx.fillText(s, x, 0); ctx.globalAlpha = 1; x += ws[i] + gap; });
    ctx.restore();
  }

  // ---------- grid transitions (sliding rows, dropping columns, tile flip), rotated ----------
  const KINDS = ['rows', 'cols', 'tiles'];
  const CUTS = scenes.slice(1).map((sc_, i) => ({ t: sc_.s - 0.08, kind: KINDS[i % 3] }));
  const LOOP = DURATION - 0.5; // the last half-second is the opening shot again (seamless replay)
  const TW = 0.36;
  function trans(ctx, kind, p, drawB) {
    if (kind === 'rows') {
      const n = Math.ceil(HH / CELL);
      for (let j = 0; j < n; j++) { const q = E.ioExp(clamp(p * 1.5 - j * 0.045)); if (q <= 0) continue; ctx.save(); ctx.beginPath(); ctx.rect(0, j * CELL, W, CELL + 1); ctx.clip(); ctx.translate((1 - q) * W * (j % 2 ? 1 : -1), 0); drawB(); ctx.restore(); }
    } else if (kind === 'cols') {
      const n = W / CELL;
      for (let i = 0; i < n; i++) { const q = E.ioExp(clamp(p * 1.4 - i * 0.07)); if (q <= 0) continue; ctx.save(); ctx.beginPath(); ctx.rect(i * CELL, 0, CELL + 1, HH); ctx.clip(); ctx.translate(0, -(1 - q) * HH); drawB(); ctx.restore(); }
    } else {
      ctx.save(); ctx.beginPath(); let any = false;
      for (let j = 0; j < Math.ceil(HH / CELL); j++) for (let i = 0; i < W / CELL; i++) {
        const q = E.ioExp(clamp(p * 1.6 - (i + j) * 0.035)); if (q <= 0) continue; any = true;
        ctx.rect(i * CELL, j * CELL + CELL / 2 - (CELL / 2) * q, CELL + 1, CELL * q + 1);
      }
      if (any) { ctx.clip(); drawB(); } ctx.restore();
    }
  }
  function explainer(ctx, W_, H_, t) {
    if (t >= LOOP) { scenes[0].draw(ctx, t - LOOP); return; }
    let i = 0; for (let j = 0; j < CUTS.length; j++) if (t >= CUTS[j].t + TW / 2) i = j + 1;
    const c = CUTS[i]; // the next cut
    if (c && t >= c.t - TW / 2) { scenes[i].draw(ctx, t); trans(ctx, c.kind, (t - (c.t - TW / 2)) / TW, () => scenes[i + 1].draw(ctx, t)); captions(ctx, t, PAL[scenes[i + 1].P]); }
    else { scenes[i].draw(ctx, t); captions(ctx, t, PAL[scenes[i].P]); }
  }
  function thumbnail(ctx) {
    const P = PAL.teal; bg(ctx, P, 3, 0, 11, { spread: 0.8 }); stage(ctx, P, 3, 540, 760, 390, -9); hydra(ctx, 540, 1050, 1.15, 3, { col: CREAM, far: P.far });
    ctx.save(); ctx.font = F.en(900, 200); ctx.letterSpacing = '-4px'; ctx.textAlign = 'center'; ctx.fillStyle = CREAM; ctx.fillText('NEVER', 540, 1400); ctx.fillStyle = P.acc; ctx.fillText('OLD?', 540, 1590); ctx.restore();
  }

  // ---------- score: percussion spine, an accent on every shot onset, real-world foley where something happens ----------
  function scoreSound(k) {
    const kick = (at, g = 0.55) => k.play('thud', Math.max(0, at), { f: 95, gain: g });
    const hat = (at) => k.play('tick', at, { gain: 0.3, minor: true });
    const water = (at, n = 4, g = 0.12) => { for (let i = 0; i < n; i++) k.noise(at + i * 0.11, { dur: 0.09, color: 'pink', filter: 'bandpass', f: 900 + (i % 3) * 400, q: 3, gain: g, a: 0.01, minor: true }); }; // small pond bloops
    CUTS.forEach((c) => { kick(c.t, 0.5); k.play('swish', c.t - 0.12, { dur: 0.22, gain: 0.45 }); for (let i = 0; i < 3; i++) k.play('click', c.t - 0.1 + i * 0.05, { f: 1500 + i * 220, gain: 0.3, minor: true }); });
    const titleHit = (at, g = 0.4) => k.play('stamp', at, { gain: g });
    // hook
    kick(0.02, 0.7); water(0.1, 5, 0.14); k.play('pop', w(0, 'old') - 0.12, { f: 600, gain: 0.5 }); k.play('stroke', w(0, 'age'), { dur: 0.18, material: 'marker', gain: 0.5 }); k.play('stroke', w(0, 'age') + 0.16, { dur: 0.18, material: 'marker', gain: 0.5 });
    titleHit(S0(1) - 0.02); water(S0(1) + 0.2, 3);
    k.play('slap', w(2, 'fingernail') - 0.1, { gain: 0.3 }); k.play('tick', w(2, 'long'), { f: 2400, gain: 0.35 });
    for (let i = 0; i < 6; i++) k.play('swish', S0(3) + i * 0.15, { dur: 0.12, gain: 0.18, minor: true }); titleHit(w(3, 'arms') - 0.1);
    const tc = w(4, 'eighteen') - 0.15; k.play('count', tc, { dur: 0.9, gain: 0.3 }); for (let i = 0; i < 18; i++) hat(tc + i * 0.05); kick(tc + 0.9, 0.7); k.play('count', w(4, 'almost') - 0.1, { dur: 0.8, gain: 0.25 });
    for (let i = 0; i < 5; i++) k.play('blip', w(5, 'faster') - 0.3 + i * 0.1, { f: ['C5', 'D5', 'E5', 'G5', 'C6'][i], gain: 0.2, minor: true });
    k.play('riser', S0(6), { dur: 1.0, gain: 0.15 }); kick(w(6, 'flat') - 0.08, 0.75); k.play('ding', w(6, 'flat'), { f: 'E5', gain: 0.25 });
    k.play('select', S0(7) + 0.1, { gain: 0.3 }); for (let i = 0; i < 4; i++) k.play('swish', S0(7) + 0.2 + i * 0.25, { dur: 0.15, gain: 0.15, minor: true });
    k.play('riser', w(8, 'stem') - 0.5, { dur: 0.5, gain: 0.15 }); for (let i = 0; i < 8; i++) k.play('pop', w(8, 'stem') - 0.1 + i * 0.05, { f: 700 + i * 60, gain: 0.25, minor: true });
    for (let i = 0; i < 10; i++) k.play('pop', w(9, 'builds') + i * 0.3, { f: 900 + (i % 3) * 120, gain: 0.18, minor: true }); for (let i = 0; i < 5; i++) k.play('pop', w(9, 'sheds') + i * 0.22, { f: 420 - i * 20, gain: 0.22, minor: true });
    const tw4 = w(10, 'every') - 0.1; for (let i = 0; i < 14; i++) hat(tw4 + i * 0.07); k.play('success', w(10, 'whole') - 0.05, { gain: 0.3 });
    k.play('paper', S0(11) + 0.1, { dur: 0.3, gain: 0.3 }); titleHit(w(11, 'abraham') - 0.1, 0.3); k.play('swish', w(11, 'cut') - 0.3, { dur: 0.3, gain: 0.4 }); k.play('slap', w(11, 'half') - 0.05, { gain: 0.45 }); kick(w(11, 'half') - 0.05, 0.6);
    k.play('powerup', S0(12) + 0.05, { gain: 0.2 });
    [0.15, 0.5, 0.85].forEach((d) => { const at = S0(13) + d; k.play('slap', at, { gain: 0.35 }); kick(at, 0.45); k.play('swish', at - 0.08, { dur: 0.1, gain: 0.25 }); });
    // mid-point reward: silence beat, then the wall pops in with a hit
    k.play('impact', S0(14) + 0.02, { gain: 0.5 }); for (let i = 0; i < 12; i++) k.play('pop', S0(14) + 0.05 + i * 0.05, { f: 600 + i * 50, gain: 0.3, minor: true }); kick(w(14, 'new') - 0.1, 0.7); k.play('sparkle', w(14, 'hydra'), { n: 5, gain: 0.3 });
    k.play('glitch', w(15, 'broke') - 0.05, { dur: 0.3, gain: 0.15 }); for (let i = 0; i < 16; i++) k.play('pop', w(15, 'broke') + i * 0.04, { f: 1200 - i * 40, gain: 0.18, minor: true });
    for (let i = 0; i < 14; i++) k.play('tick', S0(16) + 0.1 + i * 0.14, { f: 2000 + i * 60, gain: 0.18, minor: true }); kick(w(16, 'animal') - 0.05, 0.6); k.play('ding', w(16, 'animal'), { f: 'G5', gain: 0.3 });
    k.play('count', w(17, 'fourteen') - 0.15, { dur: 1.0, gain: 0.3 }); kick(w(17, 'years') - 0.05, 0.75); k.play('blip', w(17, 'five'), { f: 'C6', gain: 0.25 });
    water(S0(18) + 0.05, 6, 0.16); k.play('swish', S0(18) + 0.4, { dur: 0.6, gain: 0.2 });
    // the gulp: a wet low pop + a water splash burst
    k.play('pop', w(19, 'eats') - 0.05, { f: 160, gain: 0.7 }); k.noise(w(19, 'eats'), { dur: 0.35, color: 'pink', filter: 'lowpass', f: 1400, gain: 0.25, a: 0.01 }); water(w(19, 'eats') + 0.15, 5, 0.16); titleHit(w(19, 'eats') - 0.02, 0.35);
    titleHit(w(20, 'stop') - 0.1, 0.3); kick(w(20, 'would') - 0.1, 0.75); titleHit(w(20, 'would') - 0.08, 0.5); k.play('success', w(20, 'you', 1) + 0.15, { f: 'C6', gain: 0.35 });
    kick(LOOP, 0.6); water(LOOP + 0.05, 3);
  }
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
