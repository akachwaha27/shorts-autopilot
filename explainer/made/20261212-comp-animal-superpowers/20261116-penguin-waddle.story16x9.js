// Data Storytelling engine (Lemo-Opuscar dataviz, MIT) inlined so this file builds without --pre; skipped if already loaded.
if (!window.LEMO) {
// Lemo-Opuscar 'dataviz' engine - MIT License, (c) LemoLab, github.com/lemomo-ai/lemo-opuscar (bundled, unmodified)
var LEMO = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // ../../lemo-opuscar/styles/dataviz/demo/engine.js
  var engine_exports = {};
  __export(engine_exports, {
    H: () => H,
    P: () => P,
    RAMP: () => RAMP,
    W: () => W,
    applyCam: () => applyCam,
    bracketPath: () => bracketPath,
    caption: () => caption,
    dashedCell: () => dashedCell,
    dataDot: () => dataDot,
    dotTrail: () => dotTrail,
    drawPaper: () => drawPaper,
    drawPencil: () => drawPencil,
    handText: () => handText,
    heartPath: () => heartPath,
    inkLine: () => inkLine,
    inkShape: () => inkShape,
    leader: () => leader,
    measureHand: () => measureHand,
    morphMark: () => morphMark,
    pencilStroke: () => pencilStroke,
    plotShape: () => plotShape,
    quadPath: () => quadPath,
    rampRGB: () => rampRGB,
    resample: () => resample,
    rgb: () => rgb,
    ringPath: () => ringPath,
    s2w: () => s2w,
    setType: () => setType,
    sparklePath: () => sparklePath,
    stripe: () => stripe,
    stripesFill: () => stripesFill,
    valueColor: () => valueColor,
    viewRect: () => viewRect,
    w2s: () => w2s,
    wavePath: () => wavePath
  });

  // ../../lemo-opuscar/core/lib.js
  var clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  var lerp = (a, b, t) => a + (b - a) * t;
  function mulberry(seed) {
    return function() {
      seed |= 0;
      seed = seed + 1831565813 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var hash = (n) => {
    n = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return n - Math.floor(n);
  };
  var vnoise = (x) => {
    const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
    return lerp(hash(i), hash(i + 1), u);
  };
  var TAU = Math.PI * 2;

  // ../../lemo-opuscar/styles/dataviz/demo/engine.js
  var W = 1920;
  var H = 1080;
  var P = {
    paper: "#F6F3EC",
    dotgrid: "#E4DDCF",
    ink: "#2B2723",
    inkSoft: "#6E665C",
    rule: "#DDD6C9",
    blue: "#2F5D8A",
    red: "#A8283A",
    graphite: "#3A3733",
    wood: "#E3C79C",
    woodDark: "#C9A774",
    shadow: "rgba(70,50,30,1)"
  };
  var RAMP = [
    [-1, "#2166AC"],
    [-0.72, "#4393C3"],
    [-0.45, "#92C5DE"],
    [-0.2, "#D1E5F0"],
    [0, "#F2EEE8"],
    [0.2, "#FDDBC7"],
    [0.45, "#F4A582"],
    [0.72, "#D6604D"],
    [1, "#B2182B"],
    [1.4, "#7A0F1E"]
  ];
  var hex2 = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  var RAMPC = RAMP.map(([u, h]) => [u, hex2(h)]);
  function rampRGB(u) {
    if (u <= RAMPC[0][0]) return RAMPC[0][1];
    for (let i = 0; i < RAMPC.length - 1; i++) {
      const [a, ca] = RAMPC[i], [b, cb] = RAMPC[i + 1];
      if (u <= b) {
        const f = (u - a) / (b - a);
        return ca.map((c, j) => c + (cb[j] - c) * f);
      }
    }
    return RAMPC[RAMPC.length - 1][1];
  }
  var rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  function valueColor(v, { center = 0.22, half = 0.85, alpha = 1 } = {}) {
    return rgb(rampRGB((v - center) / half), alpha);
  }
  function applyCam(g, c) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.translate(W / 2 + (c.sx || 0), H / 2 + (c.sy || 0));
    g.rotate(c.roll || 0);
    g.scale(c.zoom, c.zoom);
    g.translate(-c.x, -c.y);
  }
  function w2s(c, x, y) {
    const dx = (x - c.x) * c.zoom, dy = (y - c.y) * c.zoom, r = c.roll || 0, cs = Math.cos(r), sn = Math.sin(r);
    return [W / 2 + (c.sx || 0) + dx * cs - dy * sn, H / 2 + (c.sy || 0) + dx * sn + dy * cs];
  }
  function s2w(c, X, Y) {
    const dx = X - W / 2 - (c.sx || 0), dy = Y - H / 2 - (c.sy || 0), r = -(c.roll || 0), cs = Math.cos(r), sn = Math.sin(r);
    return [c.x + (dx * cs - dy * sn) / c.zoom, c.y + (dx * sn + dy * cs) / c.zoom];
  }
  function viewRect(c, pad = 40) {
    const pts = [[-pad, -pad], [W + pad, -pad], [W + pad, H + pad], [-pad, H + pad]].map(([a, b]) => s2w(c, a, b));
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  }
  var _tile = null;
  var _grain = null;
  function paperTile() {
    if (_tile) return _tile;
    const S = 512, c = new OffscreenCanvas(S, S), g = c.getContext("2d"), R = mulberry(7);
    g.fillStyle = P.paper;
    g.fillRect(0, 0, S, S);
    const id = g.getImageData(0, 0, S, S), d = id.data;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const u = x / S * 8, v = y / S * 8;
      const lo = Math.sin(u * 0.785 + Math.sin(v * 0.785) * 1.3) * 0.5 + Math.sin(v * 1.57 + 1.3) * 0.3;
      const n = (R() - 0.5) * 5 + lo * 2.2, i = (y * S + x) * 4;
      d[i] += n;
      d[i + 1] += n;
      d[i + 2] += n * 0.9;
    }
    g.putImageData(id, 0, 0);
    for (let k = 0; k < 900; k++) {
      const x = R() * S, y = R() * S, a = R() * Math.PI * 2, l = 3 + R() * 14;
      g.strokeStyle = R() < 0.5 ? "rgba(120,100,70,.07)" : "rgba(255,255,255,.35)";
      g.lineWidth = 0.6 + R() * 0.6;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + Math.cos(a + 0.6) * l * 0.5, y + Math.sin(a + 0.6) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l);
      g.stroke();
    }
    return _tile = c;
  }
  function grainTile() {
    if (_grain) return _grain;
    const S = 256, c = new OffscreenCanvas(S, S), g = c.getContext("2d"), R = mulberry(11), id = g.createImageData(S, S);
    for (let i = 0; i < S * S; i++) {
      const r = R();
      id.data[i * 4 + 3] = r < 0.16 ? 255 * (0.35 + R() * 0.65) : 0;
    }
    g.putImageData(id, 0, 0);
    return _grain = c;
  }
  function drawPaper(g, c, { dots = 1, dotStep = 24 } = {}) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = P.paper;
    g.fillRect(0, 0, W, H);
    applyCam(g, c);
    const [x0, y0, x1, y1] = viewRect(c, 60), pat = g.createPattern(paperTile(), "repeat");
    g.fillStyle = pat;
    g.fillRect(x0, y0, x1 - x0, y1 - y0);
    if (dots > 0) {
      g.fillStyle = P.dotgrid;
      g.globalAlpha = dots;
      const r = 1.1 / Math.sqrt(c.zoom) * 1.3;
      for (let x = Math.floor(x0 / dotStep) * dotStep; x < x1; x += dotStep)
        for (let y = Math.floor(y0 / dotStep) * dotStep; y < y1; y += dotStep) g.fillRect(x - r, y - r, 2 * r, 2 * r);
      g.globalAlpha = 1;
    }
  }
  function resample(pts, step = 3) {
    const out = [pts[0]], L = [0];
    let acc = 0;
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i], d = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.ceil(d / step));
      for (let k = 1; k <= n; k++) {
        acc += d / n;
        out.push([ax + (bx - ax) * k / n, ay + (by - ay) * k / n]);
        L.push(acc);
      }
    }
    return { pts: out, len: L, total: acc };
  }
  function pencilStroke(g, pts, o = {}) {
    const { color = P.graphite, width = 2, progress = 1, seed = 1, wobble = 0.6, passes = 2, alpha = 0.92, grain = 0.5, taper = true } = o;
    if (progress <= 0 || pts.length < 2) return pts[0];
    const R = resample(pts, 2.5), n = R.pts.length, end = R.total * clamp(progress);
    const P2 = R.pts.map((p, i) => {
      const a = R.pts[Math.max(0, i - 1)], b = R.pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
      const w = (vnoise(R.len[i] * 0.02 + seed * 13.1) - 0.5) * 2 * wobble * width;
      return [p[0] - dy / l * w, p[1] + dx / l * w];
    });
    const a0 = g.globalAlpha;
    g.save();
    g.lineCap = "round";
    g.lineJoin = "round";
    g.strokeStyle = color;
    let tip = P2[0];
    for (let pass = 0; pass < passes; pass++) {
      const off = pass ? (hash(seed + pass) - 0.5) * width * 0.5 : 0;
      for (let i = 1; i < n; i++) {
        if (R.len[i - 1] > end) break;
        const f = R.len[i] / Math.max(1, R.total);
        const tp = taper ? Math.min(1, f * 8, (1 - f) * 8 + 0.35) : 1;
        const gr = 1 - grain * hash(i * 1.7 + seed * 31 + pass * 7);
        g.globalAlpha = a0 * alpha * gr * (pass ? 0.45 : 1);
        g.lineWidth = width * (0.75 + 0.25 * tp) * (pass ? 0.6 : 1);
        let [bx, by] = P2[i];
        if (R.len[i] > end) {
          const [ax, ay] = P2[i - 1], k = (end - R.len[i - 1]) / (R.len[i] - R.len[i - 1]);
          bx = ax + (bx - ax) * k;
          by = ay + (by - ay) * k;
        }
        g.beginPath();
        g.moveTo(P2[i - 1][0] + off, P2[i - 1][1] + off);
        g.lineTo(bx + off, by + off);
        g.stroke();
        tip = [bx, by];
      }
    }
    g.restore();
    return tip;
  }
  var quadPath = (a, c, b, n = 24) => Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, u = 1 - t;
    return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
  });
  function leader(g, a, b, o = {}) {
    const bend = o.bend ?? 0.22, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1];
    return pencilStroke(g, quadPath(a, [mx - dy * bend, my + dx * bend], b), { width: 1.4, wobble: 0.4, passes: 1, ...o });
  }
  function ringPath(x, y, r, seed = 1, turns = 1.12, a0 = -2.2) {
    const n = 48, out = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = a0 + t * turns * Math.PI * 2, rr = r * (1 + 0.08 * Math.sin(t * 5 + seed) + t * 0.06);
      out.push([x + Math.cos(a) * rr * 1.08, y + Math.sin(a) * rr]);
    }
    return out;
  }
  function wavePath(x, y, s = 1) {
    const out = [];
    for (let i = 0; i <= 90; i++) {
      const t = i / 90, X = x + t * 66 * s, ph = t * Math.PI * 6;
      out.push([X + Math.sin(ph) * 3 * s, y - Math.abs(Math.sin(ph / 2)) * 9 * s + Math.cos(ph) * 2 * s]);
    }
    return out;
  }
  function heartPath(x, y, s = 1) {
    const out = [];
    for (let i = 0; i <= 60; i++) {
      const t = -Math.PI + i / 60 * Math.PI * 2 + 0.15;
      out.push([x + 16 * Math.pow(Math.sin(t), 3) * s * 0.55, y - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * s * 0.55]);
    }
    return out;
  }
  function bracketPath(x0, x1, y, h = 14) {
    const m = (x0 + x1) / 2;
    return [
      [x0, y - h],
      ...quadPath([x0, y - h], [x0, y], [x0 + h, y], 6).slice(1),
      [m - h, y],
      ...quadPath([m - h, y], [m, y], [m, y + h], 6).slice(1),
      ...quadPath([m, y + h], [m, y], [m + h, y], 6).slice(1),
      [x1 - h, y],
      ...quadPath([x1 - h, y], [x1, y], [x1, y - h], 6).slice(1)
    ];
  }
  var _txt = /* @__PURE__ */ new Map();
  function textImage(text, size, color, weight, font, scale) {
    const key = [text, size, color, weight, font, scale].join("|");
    if (_txt.has(key)) return _txt.get(key);
    const m = new OffscreenCanvas(8, 8).getContext("2d");
    m.font = `${weight} ${size * scale}px ${font}`;
    const w = Math.ceil(m.measureText(text).width + size * scale * 0.6), h = Math.ceil(size * scale * 1.7);
    const c = new OffscreenCanvas(w, h), g = c.getContext("2d");
    g.font = m.font;
    g.fillStyle = color;
    g.textBaseline = "alphabetic";
    let x = size * scale * 0.3;
    const R = mulberry(text.length * 97 + size);
    for (const ch of text) {
      g.save();
      g.translate(x, h * 0.72 + (R() - 0.5) * size * scale * 0.05);
      g.rotate((R() - 0.5) * 0.06);
      g.fillText(ch, 0, 0);
      g.restore();
      x += g.measureText(ch).width;
    }
    g.globalCompositeOperation = "destination-out";
    g.fillStyle = g.createPattern(grainTile(), "repeat");
    g.fillRect(0, 0, w, h);
    const r = { c, w: w / scale, h: h / scale, pad: size * 0.3, base: h * 0.72 / scale };
    if (_txt.size > 400) _txt.clear();
    _txt.set(key, r);
    return r;
  }
  function handText(g, text, x, y, o = {}) {
    const { size = 30, color = P.blue, progress = 1, weight = 500, align = "left", font = "Caveat", zoom = 1, alpha = 1 } = o;
    const sc = clamp(Math.ceil(zoom * 2) / 2, 1, 5), im = textImage(text, size, color, weight, font, sc);
    const tw = im.w - im.pad * 2, left = align === "right" ? x - tw : align === "center" ? x - tw / 2 : x;
    const X = left - im.pad, Y = y - im.base, pr = clamp(progress);
    if (pr > 0) {
      g.save();
      g.globalAlpha *= alpha;
      g.beginPath();
      g.rect(X, Y, im.pad + tw * pr + (pr >= 1 ? im.pad : 0), im.h);
      g.clip();
      g.drawImage(im.c, X, Y, im.w, im.h);
      g.restore();
    }
    const f = pr * tw, wig = Math.sin(f * 0.55) * 0.5 + Math.sin(f * 1.31 + 1) * 0.3;
    return { tip: [left + f, y - size * (0.28 + 0.22 * wig)], w: tw, left };
  }
  function measureHand(g, text, size = 30, weight = 500, font = "Caveat") {
    g.save();
    g.font = `${weight} ${size}px ${font}`;
    const w = g.measureText(text).width;
    g.restore();
    return w;
  }
  function setType(g, text, x, y, o = {}) {
    const { size = 20, font = "IBM Plex Mono", weight = 400, color = P.inkSoft, align = "left", progress = 1, alpha = 1, rise = 0, track = 0 } = o;
    g.save();
    g.font = `${weight} ${size}px ${font}`;
    g.fillStyle = color;
    g.textAlign = "left";
    g.textBaseline = "alphabetic";
    if (track) g.letterSpacing = `${track}px`;
    const tw = g.measureText(text).width;
    let cx = align === "right" ? x - tw : align === "center" ? x - tw / 2 : x;
    const chars = [...text], n = chars.length;
    if (progress >= 1 && !rise) {
      g.globalAlpha = alpha;
      g.fillText(text, cx, y);
      g.restore();
      return tw;
    }
    for (let i = 0; i < n; i++) {
      const k = clamp(progress * (n + 4) - i, 0, 4) / 4;
      const cw = g.measureText(chars[i]).width;
      if (k > 0) {
        g.globalAlpha = alpha * k;
        g.fillText(chars[i], cx, y + (1 - k) * (rise || size * 0.25));
      }
      cx += cw + track;
    }
    g.restore();
    return tw;
  }
  function dataDot(g, x, y, r, fill, o = {}) {
    const { fresh = 9, ring = P.ink, ringW = 1.5, alpha = 1, ripple = 1, accent = null } = o;
    if (fresh < 0) return;
    const pop = fresh < 0.25 ? 1 + 0.55 * Math.sin(clamp(fresh / 0.25) * Math.PI) * (1 - fresh / 0.25 * 0.4) : 1;
    const col = accent || fill;
    g.save();
    g.globalAlpha = alpha;
    if (ripple && fresh < 0.6) {
      const k = fresh / 0.6;
      g.strokeStyle = col;
      g.globalAlpha = alpha * (1 - k) * 0.55;
      g.lineWidth = 1.2;
      g.beginPath();
      g.arc(x, y, r * (1.2 + k * 2.4 * ripple), 0, Math.PI * 2);
      g.stroke();
      g.globalAlpha = alpha;
    }
    g.beginPath();
    g.arc(x, y, r * pop, 0, Math.PI * 2);
    g.fillStyle = col;
    g.fill();
    g.lineWidth = ringW;
    g.strokeStyle = ring;
    g.stroke();
    g.restore();
  }
  function inkLine(g, pts, o = {}) {
    const { color = P.ink, width = 2.5, alpha = 1 } = o;
    if (pts.length < 2) return;
    g.save();
    g.globalAlpha = alpha;
    g.strokeStyle = color;
    g.lineWidth = width;
    g.lineJoin = "round";
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(...pts[0]);
    for (let i = 1; i < pts.length; i++) g.lineTo(...pts[i]);
    g.stroke();
    g.restore();
  }
  function morphMark(g, u, dot, box, fill, o = {}) {
    const e = u <= 0 ? 0 : u >= 1 ? 1 : u;
    const fall = e < 0.45 ? e / 0.45 : 1, grow = e < 0.3 ? 0 : (e - 0.3) / 0.7;
    const fe = fall * fall * (3 - 2 * fall), ge = 1 - Math.pow(1 - grow, 3);
    const cx = lerp(dot.x, (box.x0 + box.x1) / 2, ge), cy = lerp(dot.y, (box.y0 + box.y1) / 2, fe);
    const w = lerp(dot.r * 2, box.x1 - box.x0 + 0.6, ge), h = lerp(dot.r * 2, box.y1 - box.y0, ge);
    const rad = lerp(dot.r, 0, Math.min(1, ge * 1.5));
    g.save();
    g.fillStyle = fill;
    g.beginPath();
    g.roundRect(cx - w / 2, cy - h / 2, w, h, rad);
    g.fill();
    if (ge < 1) {
      g.globalAlpha = 1 - ge;
      g.lineWidth = 1.5;
      g.strokeStyle = P.ink;
      g.stroke();
    }
    g.restore();
  }
  function stripe(g, x0, x1, y0, y1, fill) {
    g.fillStyle = fill;
    g.fillRect(x0, y0, x1 - x0 + 0.6, y1 - y0);
  }
  function dashedCell(g, x0, y0, x1, y1, o = {}) {
    const { progress = 1, color = P.red, width = 1.6, dash = 9, gap = 7 } = o;
    const per = [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]], R = resample(per, 1.5), end = R.total * clamp(progress);
    const a0 = g.globalAlpha;
    g.save();
    g.strokeStyle = color;
    g.lineWidth = width;
    g.lineCap = "round";
    for (let i = 1; i < R.pts.length; i++) {
      if (R.len[i] > end) break;
      if (R.len[i] % (dash + gap) < dash) {
        g.globalAlpha = a0 * 0.85 * (1 - 0.4 * hash(i));
        g.beginPath();
        g.moveTo(...R.pts[i - 1]);
        g.lineTo(...R.pts[i]);
        g.stroke();
      }
    }
    g.restore();
  }
  var _pc = null;
  var _pb = null;
  function pencilBody(g, s, end, axisScale) {
    const Lg = 16, Lw = 58, Wd = 24;
    const len = 1400;
    g.save();
    g.scale(axisScale, 1);
    const cA = end === "red" ? P.red : P.blue, cB = end === "red" ? P.blue : P.red;
    g.fillStyle = cA;
    g.fillRect(Lg + Lw - 2, -Wd / 2, len * 0.5, Wd);
    g.fillStyle = cB;
    g.fillRect(Lg + Lw - 2 + len * 0.5, -Wd / 2, len * 0.5, Wd);
    g.fillStyle = "rgba(255,255,255,.18)";
    g.fillRect(Lg + Lw - 2, -Wd / 2 + 3, len, 5);
    g.fillStyle = "rgba(0,0,0,.16)";
    g.fillRect(Lg + Lw - 2, Wd / 2 - 6, len, 6);
    g.fillStyle = P.wood;
    g.beginPath();
    g.moveTo(Lg * 0.9, -3.2);
    g.lineTo(Lg + Lw, -Wd / 2);
    for (let i = 0; i <= 6; i++) g.lineTo(Lg + Lw + (i % 2 ? 5 : 0), -Wd / 2 + Wd * i / 6);
    g.lineTo(Lg * 0.9, 3.2);
    g.closePath();
    g.fill();
    g.fillStyle = "rgba(150,110,60,.25)";
    g.beginPath();
    g.moveTo(Lg * 0.9, 1);
    g.lineTo(Lg + Lw, Wd / 2 - 2);
    g.lineTo(Lg + Lw, Wd / 2);
    g.lineTo(Lg * 0.9, 3.2);
    g.fill();
    g.fillStyle = end === "red" ? "#8E2232" : "#274E75";
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(Lg, -3.6);
    g.lineTo(Lg, 3.6);
    g.closePath();
    g.fill();
    g.restore();
  }
  function drawPencil(g, o) {
    const { tip, s = 1, lift = 0, flip = 0, blur = 0, ang = 0.62, alpha = 1, focus = 1 } = o;
    if (alpha <= 0) return;
    if (!_pc) {
      _pc = new OffscreenCanvas(W, H);
      _pb = new OffscreenCanvas(W, H);
    }
    const axisScale = Math.cos(clamp(flip) * Math.PI), end = axisScale >= 0 ? "blue" : "red", as = Math.max(0.04, Math.abs(axisScale));
    const lz = 1 + lift * 0.35;
    const draw = (c, col) => {
      const q = c.getContext("2d");
      q.setTransform(1, 0, 0, 1, 0, 0);
      q.clearRect(0, 0, W, H);
      q.translate(tip[0], tip[1]);
      q.rotate(ang);
      q.scale(s * lz, s * lz);
      q.translate(180 * (1 - as), 0);
      if (col) {
        q.fillStyle = col;
        q.globalCompositeOperation = "source-over";
      }
      pencilBody(q, s, end, as);
      if (col) {
        q.globalCompositeOperation = "source-in";
        q.setTransform(1, 0, 0, 1, 0, 0);
        q.fillStyle = col;
        q.fillRect(0, 0, W, H);
      }
    };
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = alpha;
    draw(_pb, "rgba(70,50,30,1)");
    const sh = 3 + lift * 70 * s, sb = 2 + lift * 16 + blur * 0.5;
    g.filter = `blur(${sb.toFixed(1)}px)`;
    g.globalAlpha = alpha * (0.2 - lift * 0.08);
    g.drawImage(_pb, sh * 0.8, sh * 1.1);
    g.filter = "none";
    g.globalAlpha = alpha;
    draw(_pc, null);
    const b = blur + lift * 2.5;
    if (b > 0.3 || focus < 1) {
      g.filter = `blur(${(b + 4).toFixed(1)}px)`;
      g.drawImage(_pc, 0, 0);
      g.filter = "none";
      if (focus > 0) {
        const q = _pb.getContext("2d");
        q.setTransform(1, 0, 0, 1, 0, 0);
        q.clearRect(0, 0, W, H);
        q.filter = b > 0.3 ? `blur(${b.toFixed(1)}px)` : "none";
        q.drawImage(_pc, 0, 0);
        q.filter = "none";
        q.globalCompositeOperation = "destination-in";
        const gr = q.createLinearGradient(tip[0], tip[1], tip[0] + Math.cos(ang) * 260 * s, tip[1] + Math.sin(ang) * 260 * s);
        gr.addColorStop(0, `rgba(0,0,0,${focus})`);
        gr.addColorStop(1, "rgba(0,0,0,0)");
        q.fillStyle = gr;
        q.fillRect(0, 0, W, H);
        q.globalCompositeOperation = "source-over";
        g.drawImage(_pb, 0, 0);
      }
    } else {
      g.drawImage(_pc, 0, 0);
    }
    g.restore();
  }
  function caption(g, words, t, o = {}) {
    const { x = 180, y = 985, size = 42, maxW = 1380, kicker = "", t0 = 0, t1 = 1e9, color = P.ink } = o;
    if (t < t0 || t > t1 + 0.3) return;
    const out = t > t1 ? clamp((t - t1) / 0.3) : 0, inn = clamp((t - t0) / 0.2);
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = (1 - out) * inn;
    g.translate(0, -out * 26);
    g.font = `400 ${size}px Newsreader`;
    g.textBaseline = "alphabetic";
    const lines = [[]];
    let lw = 0;
    const sp = g.measureText(" ").width;
    for (const wd of words) {
      const ww = g.measureText(wd.w).width;
      if (lw + ww > maxW && lines[lines.length - 1].length) {
        lines.push([]);
        lw = 0;
      }
      lines[lines.length - 1].push({ ...wd, ww });
      lw += ww + sp;
    }
    const lh = size * 1.22, top = y - (lines.length - 1) * lh;
    const ruleY = top - size * 1.05;
    const maxLine = Math.max(...lines.map((L) => L.reduce((a, b) => a + b.ww + sp, -sp)));
    g.strokeStyle = P.ink;
    g.lineWidth = 1;
    g.globalAlpha *= 0.9;
    g.beginPath();
    g.moveTo(x, ruleY);
    g.lineTo(x + Math.max(260, maxLine) * clamp(inn * 1.2), ruleY);
    g.stroke();
    if (kicker) setType(g, kicker, x, ruleY - 10, { size: 18, color: P.inkSoft });
    g.fillStyle = color;
    lines.forEach((L, li) => {
      let cx = x;
      for (const wd of L) {
        const k = clamp((t - wd.t) / 0.125);
        if (k > 0) {
          g.save();
          g.globalAlpha *= k;
          g.fillText(wd.w, cx, top + li * lh + (1 - k) * 6);
          g.restore();
        }
        cx += wd.ww + sp;
      }
    });
    g.restore();
  }
  function plotShape(g, path, o = {}) {
    const { n = 24, r = 6, values = null, accent = null, progress = 1, line = true, t = 9, dt = 0.04 } = o;
    const R = resample(path, 1);
    const pts = [];
    for (let i = 0; i < n; i++) {
      const L = R.total * i / (n - 1);
      let j = 0;
      while (j < R.len.length - 1 && R.len[j] < L) j++;
      pts.push(R.pts[j]);
    }
    const m = Math.floor(clamp(progress) * n);
    if (line) inkLine(g, pts.slice(0, Math.max(1, m)), { width: 2 });
    pts.slice(0, m).forEach((p, i) => dataDot(g, p[0], p[1], r, accent || valueColor(values ? values[i] : i / (n - 1) * 1.4 - 0.4), { fresh: t - i * dt }));
    return pts;
  }
  function stripesFill(g, path, values, o = {}) {
    const xs = path.map((p) => p[0]), ys = path.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    g.save();
    g.beginPath();
    g.moveTo(...path[0]);
    for (const p of path.slice(1)) g.lineTo(...p);
    g.closePath();
    g.clip();
    const w = (x1 - x0) / values.length;
    values.forEach((v, i) => stripe(g, x0 + i * w, x0 + (i + 1) * w, y0, y1, o.accent && o.accentIndex === i ? o.accent : valueColor(v, o)));
    g.restore();
    if (o.outline !== false) pencilStroke(g, [...path, path[0]], { width: 1.4, color: P.ink, passes: 1, wobble: 0.3 });
  }
  function sparklePath(cx, cy, r, k = 0.14, n = 96) {
    const out = [];
    for (let i = 0; i <= n; i++) {
      const a = i / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      out.push([cx + r * (k * c + (1 - k) * c * c * c), cy + r * (k * s + (1 - k) * s * s * s)]);
    }
    return out;
  }
  function inkShape(g, path, o = {}) {
    const { fill = null, value = null, stroke = P.ink, hatch = 0.5, progress = 1, seed = 3, width = 1.6 } = o;
    const col = fill || (value !== null ? valueColor(value) : null);
    if (col && progress > 0) {
      g.save();
      g.globalAlpha *= clamp(progress * 1.5);
      g.beginPath();
      g.moveTo(...path[0]);
      for (const p of path.slice(1)) g.lineTo(...p);
      g.closePath();
      g.fillStyle = col;
      g.fill();
      if (hatch > 0) {
        g.clip();
        const xs = path.map((p) => p[0]), ys = path.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
        g.strokeStyle = "rgba(40,30,20,.12)";
        g.lineWidth = 1;
        for (let x = x0 - (y1 - y0); x < x1; x += 7) {
          g.globalAlpha = hatch * (0.5 + 0.5 * hash(x + seed));
          g.beginPath();
          g.moveTo(x, y1);
          g.lineTo(x + (y1 - y0), y0);
          g.stroke();
        }
      }
      g.restore();
    }
    return pencilStroke(g, [...path, path[0]], { color: stroke, width, progress, seed, passes: 2, wobble: 0.35 });
  }
  function dotTrail(g, pts, o = {}) {
    const { color = P.ink, r0 = 6, r1 = 1.5, ring = true } = o, n = pts.length;
    pts.forEach((p, i) => {
      const f = i / Math.max(1, n - 1);
      dataDot(g, p[0], p[1], lerp(r1, r0, f), color, { alpha: 0.25 + 0.75 * f, ring: ring ? P.ink : color, ringW: ring ? 1.2 : 0, ripple: 0 });
    });
  }
  return __toCommonJS(engine_exports);
})();
window.LEMO = LEMO;
}
// ================= Data Storytelling, 16:9 1920x1080 re-layout: "Why do penguins waddle?" =================
// Native wide re-layout of the vertical Short (same beats, timings, sound cues, DURATION). The one tall sheet became a
// wide sheet of six panels in a 3x2 grid (A B C / E D2 D1), the camera snakes through them; subject centre-left,
// text in a right-hand column. Frame 0 shows the finished penguin and the headline.
// Style: Lemo-Opuscar "Data Storytelling" (STYLE.md grammar: one sheet of cream paper, a red-blue pencil drawing every
// mark, pinned handwritten notes, sonified marks). Drawing primitives from its MIT engine (window.LEMO, bundled before
// this file); camera, pencil, paper, layout, figures and timings here are original. Unattended run: no storyboard step.
// Facts: Griffin & Kram, Nature 2000 (emperor penguins on a force plate, up to 80% energy recovery vs ~65% in human
// walking); Pinshow et al. 1977 (walking penguins spend about twice the energy of other animals their weight).
(function () {
  const W0 = 1920, H0 = 1080, TAU = Math.PI * 2;
  const PH = [{"s":0.25,"e":2.01,"text":"Penguins waddle on purpose,","words":[["penguins",0.25],["waddle",0.86],["on",1.32],["purpose",1.47]]},{"s":2.43,"e":4.69,"text":"and you'd never guess the 80 percent reason.","words":[["and",2.43],["youd",2.62],["never",2.88],["guess",3.2],["the",3.53],["80",3.72],["percent",3.85],["reason",4.3]]},{"s":5.1,"e":7.65,"text":"It looks clumsy, but that wobble is a trick.","words":[["it",5.1],["looks",5.25],["clumsy",5.63],["but",6.08],["that",6.3],["wobble",6.6],["is",7.05],["a",7.2],["trick",7.28]]},{"s":8.09,"e":9.74,"text":"The problem is their legs.","words":[["the",8.09],["problem",8.32],["is",8.88],["their",9.03],["legs",9.43]]},{"s":10.11,"e":11.05,"text":"They're super short,","words":[["theyre",10.11],["super",10.46],["short",10.75]]},{"s":11.35,"e":13.27,"text":"so every step is quick and tiny,","words":[["so",11.35],["every",11.5],["step",11.88],["is",12.19],["quick",12.34],["and",12.73],["tiny",12.96]]},{"s":13.65,"e":15.63,"text":"and quick steps burn fuel fast.","words":[["and",13.65],["quick",13.88],["steps",14.28],["burn",14.68],["fuel",14.99],["fast",15.31]]},{"s":15.97,"e":18.82,"text":"Back in the seventies, scientists found","words":[["back",15.97],["in",16.32],["the",16.49],["seventies",16.75],["scientists",17.53],["found",18.39]]},{"s":18.88,"e":20.99,"text":"walking penguins use about twice the energy","words":[["walking",18.88],["penguins",19.28],["use",19.74],["about",19.91],["twice",20.19],["the",20.48],["energy",20.65]]},{"s":21.08,"e":23.05,"text":"of other animals their weight.","words":[["of",21.08],["other",21.24],["animals",21.63],["their",22.18],["weight",22.58]]},{"s":23.48,"e":26.66,"text":"Then in 2000, researchers walked emperor penguins","words":[["then",23.48],["in",23.79],["2000",23.94],["researchers",24.24],["walked",25.07],["emperor",25.53],["penguins",26.06]]},{"s":26.72,"e":29.6,"text":"across a plate that measures every push.","words":[["across",26.72],["a",27.25],["plate",27.33],["that",27.77],["measures",28.12],["every",28.81],["push",29.25]]},{"s":29.96,"e":32.12,"text":"The waddle turned out to be a pendulum.","words":[["the",29.96],["waddle",30.17],["turned",30.59],["out",31.0],["to",31.21],["be",31.35],["a",31.49],["pendulum",31.56]]},{"s":32.52,"e":35.31,"text":"Each lean to the side lifts the body a little,","words":[["each",32.52],["lean",32.83],["to",33.14],["the",33.29],["side",33.53],["lifts",33.84],["the",34.22],["body",34.46],["a",34.77],["little",34.84]]},{"s":35.87,"e":38.77,"text":"then the swing back turns that lift into the next step.","words":[["then",35.87],["the",36.13],["swing",36.33],["back",36.66],["turns",36.93],["that",37.25],["lift",37.52],["into",37.78],["the",38.05],["next",38.24],["step",38.51]]},{"s":39.2,"e":43.42,"text":"That way penguins win back up to 80 percent of the energy in each stride.","words":[["that",39.2],["way",39.49],["penguins",39.71],["win",40.29],["back",40.51],["up",40.8],["to",40.95],["80",41.09],["percent",41.24],["of",41.75],["the",41.89],["energy",42.11],["in",42.55],["each",42.69],["stride",42.99]]},{"s":43.83,"e":45.92,"text":"You only get back about 65.","words":[["you",43.83],["only",44.13],["get",44.53],["back",44.83],["about",45.23],["65",45.72]]},{"s":46.38,"e":47.35,"text":"Without the wobble,","words":[["without",46.38],["the",46.81],["wobble",46.99]]},{"s":47.72,"e":50.1,"text":"their muscles would have to make up the difference.","words":[["their",47.72],["muscles",48.01],["would",48.4],["have",48.69],["to",48.91],["make",49.03],["up",49.25],["the",49.37],["difference",49.53]]},{"s":50.55,"e":52.78,"text":"So next time a penguin waddles past,","words":[["so",50.55],["next",50.7],["time",51.01],["a",51.31],["penguin",51.39],["waddles",51.93],["past",52.47]]},{"s":53.16,"e":55.46,"text":"is it clumsy, or kind of brilliant?","words":[["is",53.16],["it",53.33],["clumsy",53.5],["or",54.01],["kind",54.18],["of",54.52],["brilliant",54.69]]}];
  const P = (i, w) => { const x = PH[i].words.find((q) => q[0] === w); if (!x) throw new Error('no word ' + w + ' in ' + i); return x[1]; };
  const PS = (i) => PH[i].s, PE = (i) => PH[i].e;
  const DURATION = +(PH[PH.length - 1].e + 1.0).toFixed(2);
  const E = window.LEMO, C = E.P;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const eio = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
  const eo = (u) => 1 - Math.pow(1 - u, 3);
  const hsh = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const ACC = '#E39B3A';                       // the one accent (beak, feet): not data
  const REC = '#4393C3', MUS = '#B2182B';      // waffle: energy won back / energy muscles must pay
  const SERIF = (s) => `500 ${s}px Newsreader`, MONO = (s) => `500 ${s}px "IBM Plex Mono"`;
  try { [SERIF(96), MONO(30), '700 40px Caveat'].forEach((f) => document.fonts.load(f, 'AaZz09%?·×')); } catch (e) {}

  // ---------- smooth path helper (Catmull-Rom) ----------
  function cr(pts, closed = true, n = 8) {
    const out = [], L = pts.length, get = (i) => pts[closed ? (i + L) % L : clamp(i, 0, L - 1)];
    const last = closed ? L : L - 1;
    for (let i = 0; i < last; i++) {
      const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
      for (let k = 0; k < n; k++) {
        const u = k / n, u2 = u * u, u3 = u2 * u;
        out.push([0, 1].map((d) => 0.5 * (2 * p1[d] + (-p0[d] + p2[d]) * u + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * u2 + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * u3)));
      }
    }
    out.push(closed ? out[0] : pts[L - 1]);
    return out;
  }
  // ---------- penguin (front view, feet centre at origin, 470 units tall) ----------
  const PG = {
    outline: cr([[0, -470], [62, -460], [104, -425], [114, -372], [106, -320], [132, -250], [165, -150], [176, -70], [160, -25], [110, -6], [40, 0], [-40, 0], [-110, -6], [-160, -25], [-176, -70], [-165, -150], [-132, -250], [-106, -320], [-114, -372], [-104, -425], [-62, -460]]),
    belly: cr([[0, -352], [52, -338], [92, -268], [118, -160], [116, -72], [88, -30], [0, -16], [-88, -30], [-116, -72], [-118, -160], [-92, -268], [-52, -338]]),
    flipL: cr([[-150, -262], [-196, -190], [-222, -100], [-206, -62], [-178, -110], [-165, -190]], true, 6),
    flipR: cr([[150, -262], [196, -190], [222, -100], [206, -62], [178, -110], [165, -190]], true, 6),
    earL: cr([[-96, -380], [-70, -372], [-62, -340], [-84, -322], [-100, -345]], true, 5),
    earR: cr([[96, -380], [70, -372], [62, -340], [84, -322], [100, -345]], true, 5),
    beak: [[-17, -372], [17, -372], [0, -336], [-17, -372]],
    footL: cr([[-24, -8], [-62, -10], [-104, 2], [-82, 12], [-30, 10]], true, 5),
    footR: cr([[24, -8], [62, -10], [104, 2], [82, 12], [30, 10]], true, 5),
  };
  const tf = (pts, x, y, s, a) => { const c = Math.cos(a), sn = Math.sin(a); return pts.map(([px, py]) => [x + (px * c - py * sn) * s, y + (px * sn + py * c) * s]); };
  function fillPath(g, pts) { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.closePath(); }
  // prog 0..1: outline -> belly -> flippers -> face/feet -> graphite back
  function penguin(g, x, y, s, rock, prog, seed = 1) {
    if (prog <= 0) return;
    const T = (p) => tf(p, x, y, s, rock), w = 2.4;
    const out = T(PG.outline), bel = T(PG.belly);
    const hk = seg(prog, 0.8, 1);
    if (hk > 0) {                                                    // graphite hatching on the dark back
      g.save(); g.globalAlpha *= hk;
      fillPath(g, out); g.clip(); fillPath(g, bel); g.rect(x - 2000, y - 2000, 4000, 4000); g.clip('evenodd');
      g.strokeStyle = C.graphite; g.lineWidth = 2.2 * s;
      const top = y - 480 * s, bot = y + 20 * s;
      for (let i = 0, k = x - 260 * s; k < x + 260 * s; k += 7 * s, i++) {
        g.globalAlpha = hk * (0.55 + 0.35 * hsh(i + seed));
        g.beginPath(); g.moveTo(k - 60 * s, bot); g.lineTo(k + 160 * s, top); g.stroke();
      }
      g.restore();
    }
    E.pencilStroke(g, out, { width: w * s * 1.4, progress: seg(prog, 0, 0.45), seed: seed, passes: 2, wobble: 0.35, color: C.ink });
    E.pencilStroke(g, bel, { width: w * s, progress: seg(prog, 0.45, 0.6), seed: seed + 1, passes: 1, wobble: 0.3, color: C.ink });
    [PG.flipL, PG.flipR].forEach((f, i) => { const pp = T(f), k = seg(prog, 0.6, 0.72); if (k > 0) { g.save(); g.globalAlpha *= k * 0.9; fillPath(g, pp); g.fillStyle = C.graphite; g.fill(); g.restore(); } E.pencilStroke(g, pp, { width: w * s, progress: k, seed: seed + 2 + i, passes: 1 }); });
    const fk = seg(prog, 0.72, 0.8);
    if (fk > 0) {
      g.save(); g.globalAlpha *= fk;
      [PG.earL, PG.earR].forEach((p) => { fillPath(g, T(p)); g.fillStyle = '#F2C14E'; g.fill(); });
      [PG.footL, PG.footR, PG.beak].forEach((p) => { fillPath(g, T(p)); g.fillStyle = ACC; g.fill(); g.lineWidth = 1.6 * s; g.strokeStyle = C.ink; g.stroke(); });
      [[-38, -398], [38, -398]].forEach(([ex, ey]) => { const [px, py] = T([[ex, ey]])[0]; g.beginPath(); g.arc(px, py, 8 * s, 0, TAU); g.fillStyle = C.ink; g.fill(); g.beginPath(); g.arc(px + 2.5 * s, py - 2.5 * s, 2.6 * s, 0, TAU); g.fillStyle = '#fff'; g.fill(); });
      g.restore();
    }
  }
  const rockA = (t, t0, amp = 0.12, f = 1.3) => (t < t0 ? 0 : amp * Math.sin(TAU * f * (t - t0)) * seg(t, t0, t0 + 0.4));

  // ---------- world layout: one wide sheet, six 1920x1080 panels in a 3x2 grid ----------
  // panel origins (each panel is laid out in local coords around its centre; right column centred at local x 520)
  const OA = [0, 0], OB = [2100, 0], OC = [4200, 0], OD = [4200, 1300], OD2 = [2100, 1300], OE = [0, 1300];
  const RC = 520;                                                   // right-column centre (local x)
  const A = { px: -280, py: 250, s: 1.2 };
  const SWY = 400;                                                  // sway strip baseline (local A)
  const B = { y1: OB[1] - 150, y2: OB[1] + 60, x0: OB[0] - 640 };
  const Cc = { base: OC[1] + 300, unit: 320, top: OC[1] - 180, xl: [OC[0] - 550, OC[0] - 350], xr: [OC[0] - 250, OC[0] - 50], fl: OC[0] - 660, fr: OC[0] + 60 };
  const D = { plateY: OD[1] + 40, pen: 0.9, wx0: OD[0] - 640, wx1: OD[0] - 340 };
  const Ew = { y0: OE[1] - 330, cell: 44, xl: OE[0] - 760, xr: OE[0] - 270 };

  // ---------- acts: everything the pencil draws (timing + world path), used for drawing and for the pencil tip ----------
  const ACTS = [];
  const act = (o) => { if (o.type === 'taps') { o.t0 = o.times[0]; o.t1 = o.times[o.times.length - 1]; } ACTS.push(o); return o; };
  const textPts = (text, x, y, size, align = 'left') => { const w = text.length * size * 0.42, l = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x; return [[l, y - size * 0.3], [l + w, y - size * 0.3]]; };
  const T = (o) => act(Object.assign({ type: 'text', color: C.blue, size: 44 }, o, { pts: textPts(o.text, o.x, o.y, o.size || 44, o.align) }));
  const S = (o) => act(Object.assign({ type: 'stroke', color: C.ink, width: 2.2 }, o));
  const arrowPts = (a, b, h = 18) => { const ang = Math.atan2(b[1] - a[1], b[0] - a[0]); return [a, b, [b[0] - h * Math.cos(ang - 0.5), b[1] - h * Math.sin(ang - 0.5)], b, [b[0] - h * Math.cos(ang + 0.5), b[1] - h * Math.sin(ang + 0.5)]]; };

  // A: the object before the axis (penguin centre-left, notes in the right column)
  act({ type: 'penguin', draw: false, t0: 0.2, t1: 2.0, pts: tf(PG.outline, A.px, A.py, A.s, 0) });
  T({ text: '80%?', x: 380, y: -80, size: 92, color: C.red, t0: P(1, '80') - 0.05, t1: P(1, 'reason') });
  S({ pts: E.ringPath(482, -108, 100, 3), color: C.red, width: 3, t0: P(1, 'reason'), t1: PE(1) + 0.1 });
  T({ text: 'side-to-side sway', x: 160, y: SWY + 15, size: 46, t0: P(2, 'clumsy'), t1: P(2, 'clumsy') + 0.5 });
  const SWAY = []; for (let i = 0; i < 20; i++) { const tt = P(2, 'wobble') + i * 0.045; SWAY.push({ t: tt, x: -660 + i * 40 }); }
  act({ type: 'taps', pts: SWAY.map((d) => [d.x, SWY]), times: SWAY.map((d) => d.t) });
  T({ text: 'a trick?', x: 380, y: 60, size: 66, color: C.red, t0: P(2, 'trick') - 0.1, t1: PE(2) + 0.3 });
  // legs close-up
  const LG = { x: A.px, y: A.py - 45, bx: A.px + 197, b0: A.py - 43, b1: A.py + 17 };
  S({ pts: E.ringPath(LG.x, LG.y, 112, 5), color: C.red, width: 3.2, t0: P(3, 'legs') - 0.1, t1: P(3, 'legs') + 0.4 });
  S({ pts: [[LG.bx, LG.b0], [LG.bx, LG.b1], [LG.bx - 8, LG.b1], [LG.bx + 8, LG.b1], [LG.bx, LG.b1], [LG.bx, LG.b0], [LG.bx - 8, LG.b0], [LG.bx + 8, LG.b0]], color: C.red, width: 2.6, t0: P(4, 'super'), t1: P(4, 'short') });
  T({ text: 'short!', x: LG.bx + 20, y: A.py, size: 54, color: C.red, t0: P(4, 'short'), t1: PE(4) + 0.1 });
  // B: step strip (rows centre-left, row names at the row ends, notes in the right column)
  T({ text: 'long legs', x: OB[0] + 200, y: B.y1 + 16, size: 52, t0: PS(5) - 0.05, t1: P(5, 'step') });
  const LONG = [0, 1, 2, 3, 4].map((i) => ({ x: B.x0 + i * 190, t: P(5, 'step') + i * 0.11 }));
  act({ type: 'taps', pts: LONG.map((d) => [d.x, B.y1]), times: LONG.map((d) => d.t) });
  T({ text: 'penguin', x: OB[0] + 200, y: B.y2 + 16, size: 52, color: C.red, t0: P(5, 'is'), t1: P(5, 'quick') });
  const SHORT = []; for (let i = 0; i < 11; i++) SHORT.push({ x: B.x0 + i * 76, t: P(5, 'quick') + i * 0.058 });
  act({ type: 'taps', pts: SHORT.map((d) => [d.x, B.y2]), times: SHORT.map((d) => d.t) });
  S({ pts: arrowPts([B.x0, OB[1] + 170], [B.x0 + 780, OB[1] + 170]), color: C.inkSoft, width: 1.8, t0: P(5, 'tiny') + 0.1, t1: PE(5) + 0.2 });
  T({ text: 'quick steps = fast muscles', x: OB[0] + RC, y: OB[1] + 300, size: 58, color: C.red, align: 'center', t0: P(6, 'quick'), t1: P(6, 'burn') });
  T({ text: '= more fuel burned', x: OB[0] + RC, y: OB[1] + 390, size: 58, color: C.red, align: 'center', t0: P(6, 'fuel') - 0.1, t1: PE(6) + 0.2 });
  // C: bar chart, frame break (chart centre-left, heading and notes in the right column)
  S({ pts: [[Cc.fl, Cc.base], [Cc.fr, Cc.base]], width: 2.6, t0: P(7, 'back'), t1: P(7, 'seventies') });
  T({ text: '1977 study', x: OC[0] + RC, y: OC[1] - 180, size: 66, align: 'center', t0: P(7, 'seventies'), t1: P(7, 'scientists') });
  S({ pts: [[Cc.fl, Cc.base], [Cc.fl, Cc.top - 10]], width: 2.2, t0: P(8, 'energy') - 0.1, t1: P(8, 'energy') + 0.3 });
  T({ text: 'same body weight', x: OC[0] + RC, y: OC[1] + 170, size: 56, align: 'center', t0: P(9, 'weight') - 0.1, t1: PE(9) + 0.3 });
  S({ pts: E.ringPath((Cc.xr[0] + Cc.xr[1]) / 2, Cc.base - 2 * Cc.unit - 50, 72, 9), color: C.red, width: 3, t0: P(9, 'their') - 0.15, t1: P(9, 'weight') - 0.15 });
  // D: force plate, pendulum (D1), energy curves (D2)
  const PLATE = [[OD[0] - 760, D.plateY], [OD[0] + 20, D.plateY], [OD[0] + 60, D.plateY + 60], [OD[0] - 720, D.plateY + 60], [OD[0] - 760, D.plateY]];
  S({ pts: PLATE, width: 2.6, t0: P(10, 'researchers'), t1: P(10, 'walked') });
  T({ text: '5 emperor penguins', x: OD[0] + RC, y: OD[1] - 290, size: 58, align: 'center', t0: P(10, 'emperor') - 0.05, t1: PE(10) });
  act({ type: 'penguinD', draw: false, t0: P(10, 'walked'), t1: P(10, 'emperor') - 0.1, pts: tf(PG.outline, D.wx0, D.plateY, D.pen, 0) });
  const TRY = OD[1] + 190, TRX0 = OD[0] - 660;
  const TRACE = (k) => { const out = []; for (let i = 0; i <= 80; i++) { const u = i / 80, x = TRX0 + u * 640; let v; if (k === 0) v = Math.sin(TAU * 2 * u) * 22; else if (k === 1) v = (((u * 4) % 1) - 0.5) * 30; else v = -Math.abs(Math.sin(TAU * 2 * u)) * 30 + 10 * Math.sin(TAU * 8 * u); out.push([x, TRY + k * 95 + v]); } return out; };
  const TR_T = [P(11, 'measures'), P(11, 'every'), P(11, 'push')];
  ['side', 'fore-aft', 'up'].forEach((n, k) => S({ pts: TRACE(k), color: C.ink, width: 2, t0: TR_T[k] - 0.05, t1: TR_T[k] + 0.5, label: n, ly: TRY + k * 95 }));
  const PIV = [D.wx1, D.plateY], COM = 230 * D.pen;
  S({ pts: (() => { const o = []; for (let i = 0; i <= 30; i++) { const a = -0.42 + 0.84 * i / 30; o.push([D.wx1 + Math.sin(a) * (COM + 40), D.plateY - Math.cos(a) * (COM + 40)]); } return o; })(), color: C.red, width: 2.2, t0: P(12, 'out'), t1: P(12, 'pendulum') - 0.05, dash: true });
  T({ text: 'pendulum!', x: D.wx1 + 130, y: D.plateY - COM - 90, size: 60, color: C.red, t0: P(12, 'pendulum') - 0.05, t1: PE(12) + 0.2 });
  const CH = { x0: OD2[0] - 700, x1: OD2[0] + 100, y: OD2[1], amp: 180, base: 120, ax: 200 };
  const curve = (k) => { const o = []; for (let i = 0; i <= 120; i++) { const u = i / 120, s2 = Math.pow(Math.sin(TAU * u), 2); o.push([lerp(CH.x0, CH.x1, u), CH.y + CH.base - CH.amp * (k ? 1 - s2 : s2)]); } return o; };
  S({ pts: [[CH.x0, CH.y + CH.ax], [CH.x1, CH.y + CH.ax]], width: 2, color: C.inkSoft, t0: PS(13) - 0.3, t1: P(13, 'lean') });
  T({ text: 'height (energy stored)', x: OD2[0] + RC, y: CH.y - 150, size: 56, align: 'center', t0: P(13, 'lean'), t1: P(13, 'side') });
  S({ pts: curve(0), color: C.blue, width: 3.4, t0: P(13, 'side'), t1: P(13, 'little') });
  S({ pts: E.ringPath(lerp(CH.x0, CH.x1, 0.25), CH.y + CH.base - CH.amp, 40, 2), color: C.blue, width: 2.6, t0: P(13, 'little') - 0.05, t1: PE(13) + 0.1 });
  T({ text: 'speed', x: OD2[0] + RC, y: CH.y - 40, size: 56, color: C.red, align: 'center', t0: P(14, 'swing'), t1: P(14, 'back') });
  S({ pts: curve(1), color: C.red, width: 3.4, t0: P(14, 'turns'), t1: P(14, 'next') - 0.1 });
  S({ pts: arrowPts([lerp(CH.x0, CH.x1, 0.25) + 40, CH.y + CH.base - CH.amp - 70], [lerp(CH.x0, CH.x1, 0.5) - 30, CH.y + CH.base - CH.amp - 70], 22), color: C.red, width: 2.8, t0: P(14, 'next') - 0.1, t1: P(14, 'step') + 0.1 });
  T({ text: 'next step', x: OD2[0] + RC, y: CH.y + 70, size: 56, color: C.red, align: 'center', t0: P(14, 'step'), t1: PE(14) + 0.3 });
  // E: waffles side by side (centre-left), labels + numbers under each, heading and verdict in the right column
  const cellXY = (side, i) => { const col = i % 10, row = Math.floor(i / 10), x0 = side ? Ew.xr : Ew.xl; return [x0 + col * Ew.cell + Ew.cell / 2, Ew.y0 + (9 - row) * Ew.cell + Ew.cell / 2]; };
  const WL = []; for (let i = 0; i < 80; i++) WL.push(P(15, '80') + i * 0.012);
  const WR = []; for (let i = 0; i < 65; i++) WR.push(P(16, '65') - 0.05 + i * 0.012);
  act({ type: 'taps', pts: [0, 9, 19, 29, 39, 49, 59, 69, 79].map((i) => cellXY(0, i)), times: [0, 9, 19, 29, 39, 49, 59, 69, 79].map((i) => WL[i]) });
  T({ text: 'penguin (up to)', x: Ew.xl, y: OE[1] + 180, size: 56, color: C.red, t0: P(15, 'penguins') - 0.1, t1: P(15, 'win') });
  T({ text: 'you', x: Ew.xr, y: OE[1] + 180, size: 56, t0: P(16, 'you') - 0.05, t1: P(16, 'only') });
  act({ type: 'taps', pts: [0, 9, 19, 29, 39, 49, 59, 64].map((i) => cellXY(1, i)), times: [0, 9, 19, 29, 39, 49, 59, 64].map((i) => WR[i]) });
  const MORPH0 = P(17, 'wobble');
  T({ text: 'no wobble: muscles pay it all', x: OE[0] + RC, y: OE[1] + 40, size: 56, color: C.red, align: 'center', t0: P(18, 'muscles') - 0.1, t1: P(18, 'difference') + 0.3 });
  // G: the headline revised + the empty cells for the viewer (back on panel A, right column)
  const TITLE1 = 'Penguins:', TITLE2 = 'bad walkers?', TY1 = -395, TY2 = -298, TSZ = 98;
  let TW = null;
  const titleGeo = () => { const tw = TW || 560, l = RC - tw / 2; return { l, tw, x0: l, x1: l + tw }; };
  S({ pts: () => { const g = titleGeo(); return [[g.x0 - 8, TY2 - 28], [g.x1 + 10, TY2 - 34]]; }, color: C.red, width: 4.6, t0: P(20, 'clumsy') - 0.25, t1: P(20, 'clumsy') + 0.1 });
  T({ text: 'clumsy', x: 180, y: 190, size: 72, color: C.red, t0: P(20, 'clumsy'), t1: P(20, 'or') });
  T({ text: 'brilliant?', x: 500, y: 190, size: 72, color: C.red, t0: P(20, 'brilliant') - 0.05, t1: PE(20) + 0.1 });
  const CELLS = [[245, 225, 325, 305, P(20, 'or') - 0.05], [600, 225, 680, 305, PE(20) + 0.05]];

  const ptsOf = (a) => (typeof a.pts === 'function' ? a.pts() : a.pts);
  // pencil tip in world coords at time t, + lift and lead (0 blue, 1 red)
  const PACTS = ACTS.slice().sort((a, b) => a.t0 - b.t0 || 0);
  function tipAt(a, t) {
    const pts = ptsOf(a);
    if (a.type === 'taps') {
      const ts = a.times; let i = 0; while (i < ts.length - 1 && ts[i + 1] <= t) i++;
      if (i >= ts.length - 1) return { p: pts[pts.length - 1], lift: 0.05 };
      const u = seg(t, ts[i], ts[i + 1]); return { p: [lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u)], lift: 0.25 * Math.sin(Math.PI * u) };
    }
    const R = E.resample(pts, 4), L = R.total * seg(t, a.t0, a.t1); let j = 0; while (j < R.len.length - 1 && R.len[j] < L) j++;
    return { p: R.pts[j], lift: 0 };
  }
  const leadOf = (a) => (a.color === C.red ? 1 : 0);
  function pencilState(t) {
    let prev = null, next = null;
    for (const a of PACTS) { if (a.t0 <= t && t <= a.t1) return Object.assign(tipAt(a, t), { flip: leadOf(a) }); if (a.t1 < t) { if (!prev || a.t1 > prev.t1) prev = a; } else if (!next || a.t0 < next.t0) next = a; }
    if (!prev) { const s = tipAt(next, next.t0); return { p: [s.p[0] + 120, s.p[1] + 120], lift: 1, flip: leadOf(next) }; }
    const pe = tipAt(prev, prev.t1).p;
    if (!next) return { p: [pe[0] + 60, pe[1] + 40], lift: clamp((t - prev.t1) / 0.5) * 0.9, flip: leadOf(prev) };
    const ns = tipAt(next, next.t0).p, gap = next.t0 - prev.t1, u = eio(seg(t, prev.t1, next.t0));
    const lift = Math.min(1, gap * 0.8) * Math.sin(Math.PI * u) + 0.05;
    return { p: [lerp(pe[0], ns[0], u), lerp(pe[1], ns[1], u)], lift, flip: lerp(leadOf(prev), leadOf(next), eio(seg(t, next.t0 - 0.35, next.t0 - 0.05))) };
  }

  // ---------- camera ----------
  // [t, x, y, zoom, roll]; eased between consecutive keys (same key times as the vertical cut)
  const CK = [
    [0, 0, 0, 1, 0], [PE(1), 0, 0, 1.02, 0], [P(2, 'clumsy'), 0, 10, 0.99, 0], [PE(2), 0, 10, 0.99, 0],
    [P(3, 'problem'), 0, 10, 0.99, 0], [P(3, 'legs') - 0.05, -120, 225, 1.8, 0], [PE(4), -110, 228, 1.85, 0],
    [PS(5) + 0.15, OB[0], OB[1] - 10, 1, 0], [PE(6) + 0.15, OB[0], OB[1] + 15, 1, 0],
    [P(7, 'seventies'), OC[0], OC[1] - 10, 1, 0], [P(8, 'twice') - 0.05, OC[0], OC[1], 1, 0], [P(8, 'twice') + 0.45, OC[0], OC[1] - 40, 0.95, -0.02], [PE(9), OC[0], OC[1] - 15, 0.97, 0],
    [P(10, '2000') + 0.1, OD[0], OD[1] - 20, 1, 0], [P(11, 'measures') - 0.2, OD[0], OD[1], 1, 0], [PE(11), OD[0], OD[1] + 8, 1, 0],
    [P(12, 'waddle') + 0.3, D.wx1 + 80, D.plateY - 175, 2.0, 0], [PE(12) + 0.1, D.wx1 + 80, D.plateY - 173, 2.02, 0],
    [P(13, 'lean') - 0.2, OD2[0], OD2[1], 1, 0], [PE(14), OD2[0], OD2[1] + 12, 1, 0],
    [PS(15) + 0.2, OE[0], OE[1] - 12, 1, 0], [PE(16), OE[0], OE[1], 1, 0], [PE(18) + 0.1, OE[0], OE[1] + 10, 1, 0],
    [P(19, 'penguin'), 2100, 650, 0.3, 0], [P(19, 'past') - 0.05, 2100, 650, 0.3, 0], [P(20, 'is') + 0.05, 0, 0, 1.0, 0], [DURATION, 0, 4, 1.02, 0],
  ];
  function camAt(t) {
    let i = 0; while (i < CK.length - 2 && CK[i + 1][0] <= t) i++;
    const a = CK[i], b = CK[i + 1], u = eio(seg(t, a[0], b[0]));
    let zoom;
    if (Math.abs(a[3] - b[3]) > 0.3) zoom = Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), u)); else zoom = lerp(a[3], b[3], u);
    const c = { x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u), zoom, roll: lerp(a[4], b[4], u), sx: 0, sy: 0 };
    // jolt when the penguin bar breaks the frame
    const jt = t - (P(8, 'twice') + 0.28); if (jt > 0 && jt < 0.6) { const d = Math.exp(-jt * 7); c.sx = Math.sin(jt * 70) * 14 * d; c.sy = Math.cos(jt * 55) * 10 * d; c.zoom *= 1 + 0.05 * d; }
    // slow drift keeps the sheet alive
    c.x += Math.sin(t * 0.37) * 6; c.y += Math.cos(t * 0.29) * 5;
    return c;
  }
  let BASE = null;
  function applyCam(g, c) { g.setTransform(BASE); g.translate(W0 / 2 + c.sx, H0 / 2 + c.sy); g.rotate(c.roll); g.scale(c.zoom, c.zoom); g.translate(-c.x, -c.y); }
  function w2s(c, x, y) { const dx = (x - c.x) * c.zoom, dy = (y - c.y) * c.zoom, cs = Math.cos(c.roll), sn = Math.sin(c.roll); return [W0 / 2 + c.sx + dx * cs - dy * sn, H0 / 2 + c.sy + dx * sn + dy * cs]; }

  // ---------- paper ----------
  let PAPER = null;
  function paperTile() {
    if (PAPER) return PAPER;
    const S2 = 512, c = document.createElement('canvas'); c.width = c.height = S2; const g = c.getContext('2d'), R = H.rng(7);
    g.fillStyle = C.paper; g.fillRect(0, 0, S2, S2);
    const id = g.getImageData(0, 0, S2, S2), d = id.data;
    for (let y = 0; y < S2; y++) for (let x = 0; x < S2; x++) { const u = x / S2 * 8, v = y / S2 * 8, lo = Math.sin(u * 0.785 + Math.sin(v * 0.785) * 1.3) * 0.5 + Math.sin(v * 1.57 + 1.3) * 0.3, n = (R() - 0.5) * 5 + lo * 2.2, i = (y * S2 + x) * 4; d[i] += n; d[i + 1] += n; d[i + 2] += n * 0.9; }
    g.putImageData(id, 0, 0);
    for (let k = 0; k < 900; k++) { const x = R() * S2, y = R() * S2, a = R() * TAU, l = 3 + R() * 14; g.strokeStyle = R() < 0.5 ? 'rgba(120,100,70,.07)' : 'rgba(255,255,255,.35)'; g.lineWidth = 0.6 + R() * 0.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    return (PAPER = c);
  }
  function viewRect(c, pad = 80) { const hw = (W0 / 2 + pad) / c.zoom, hh = (H0 / 2 + pad) / c.zoom, r = Math.hypot(hw, hh); return [c.x - r, c.y - r, c.x + r, c.y + r]; }
  function drawPaper(g, c) {
    g.setTransform(BASE); g.fillStyle = C.paper; g.fillRect(0, 0, W0, H0);
    applyCam(g, c);
    const [x0, y0, x1, y1] = viewRect(c);
    g.fillStyle = g.createPattern(paperTile(), 'repeat'); g.fillRect(x0, y0, x1 - x0, y1 - y0);
    const step = c.zoom < 0.5 ? 96 : 32, r = 1.5 / Math.sqrt(c.zoom);
    g.fillStyle = C.dotgrid;
    for (let x = Math.floor(x0 / step) * step; x < x1; x += step) for (let y = Math.floor(y0 / step) * step; y < y1; y += step) g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }

  // ---------- the red-blue pencil (screen space, enters from lower right) ----------
  function drawPencil(g, tip, lift, flip, alpha = 1) {
    if (alpha <= 0) return;
    const ang = 0.62, s = 1 + lift * 0.3, red = flip > 0.5, cA = red ? C.red : C.blue, cB = red ? C.blue : C.red;
    const body = (q, sil) => {
      const Lg = 18, Lw = 62, Wd = 26, len = 1500;
      if (sil) { q.fillStyle = sil; q.beginPath(); q.moveTo(0, 0); q.lineTo(Lg + Lw, -Wd / 2); q.lineTo(len, -Wd / 2); q.lineTo(len, Wd / 2); q.lineTo(Lg + Lw, Wd / 2); q.closePath(); q.fill(); return; }
      q.fillStyle = cA; q.fillRect(Lg + Lw - 2, -Wd / 2, len * 0.45, Wd); q.fillStyle = cB; q.fillRect(Lg + Lw - 2 + len * 0.45, -Wd / 2, len, Wd);
      q.fillStyle = 'rgba(255,255,255,.2)'; q.fillRect(Lg + Lw - 2, -Wd / 2 + 3, len * 2, 6); q.fillStyle = 'rgba(0,0,0,.18)'; q.fillRect(Lg + Lw - 2, Wd / 2 - 7, len * 2, 7);
      q.fillStyle = C.wood; q.beginPath(); q.moveTo(Lg * 0.9, -3.4); q.lineTo(Lg + Lw, -Wd / 2); for (let i = 0; i <= 6; i++) q.lineTo(Lg + Lw + (i % 2 ? 5 : 0), -Wd / 2 + Wd * i / 6); q.lineTo(Lg * 0.9, 3.4); q.closePath(); q.fill();
      q.fillStyle = 'rgba(150,110,60,.28)'; q.beginPath(); q.moveTo(Lg * 0.9, 1); q.lineTo(Lg + Lw, Wd / 2 - 3); q.lineTo(Lg + Lw, Wd / 2); q.lineTo(Lg * 0.9, 3.4); q.fill();
      q.fillStyle = red ? '#8E2232' : '#274E75'; q.beginPath(); q.moveTo(0, 0); q.lineTo(Lg, -3.8); q.lineTo(Lg, 3.8); q.closePath(); q.fill();
    };
    g.save(); g.setTransform(BASE); g.globalAlpha = alpha;
    const sh = 4 + lift * 60;
    g.save(); g.translate(tip[0] + sh * 0.8, tip[1] + sh * 1.1); g.rotate(ang); g.scale(s, s); g.filter = `blur(${(2 + lift * 12).toFixed(1)}px)`; g.globalAlpha = alpha * (0.22 - lift * 0.08); body(g, 'rgba(70,50,30,1)'); g.restore();
    g.translate(tip[0], tip[1]); g.rotate(ang); g.scale(s * 1.25, s * 1.25); body(g, null);
    g.restore();
  }

  // ---------- one frame ----------
  function frame(g, t) {
    const cam = camAt(t);
    drawPaper(g, cam);
    if (!TW && document.fonts && document.fonts.check(SERIF(TSZ))) { g.save(); g.font = SERIF(TSZ); TW = g.measureText(TITLE2).width; g.restore(); }
    applyCam(g, cam);
    const z = cam.zoom;

    // ---- A: headline (right column) + penguin (centre-left) + sway strip; all finished at t=0
    E.setType(g, TITLE1, RC, TY1, { size: TSZ, font: 'Newsreader', weight: 500, color: C.ink, align: 'center' });
    E.setType(g, TITLE2, RC, TY2, { size: TSZ, font: 'Newsreader', weight: 500, color: C.ink, align: 'center' });
    E.setType(g, 'how a penguin walks', RC, TY2 + 66, { size: 34, font: 'IBM Plex Mono', weight: 500, color: C.inkSoft, align: 'center', track: 2 });
    const rA = rockA(t, P(2, 'clumsy'), 0.13, 1.25);
    penguin(g, A.px, A.py, A.s, rA, 1, 1);
    if (t > P(2, 'clumsy') - 0.2) {
      const k = seg(t, P(2, 'clumsy') - 0.2, P(2, 'clumsy') + 0.2);
      g.save(); g.globalAlpha *= k; E.inkLine(g, [[-670, SWY], [110, SWY]], { color: C.rule, width: 1.5 }); g.restore();
    }
    SWAY.forEach((d, i) => { const ph = TAU * 1.25 * (d.t - P(2, 'clumsy')); const v = Math.sin(ph); E.dataDot(g, d.x, SWY - v * 46, 10, E.valueColor(v, { center: 0, half: 1.2 }), { fresh: t - d.t, ripple: i % 3 === 0 ? 1 : 0 }); });
    if (t > SWAY[19].t) { const pts = SWAY.map((d) => [d.x, SWY - Math.sin(TAU * 1.25 * (d.t - P(2, 'clumsy'))) * 46]); g.save(); g.globalAlpha *= 0.5 * seg(t, SWAY[19].t, SWAY[19].t + 0.3); E.inkLine(g, pts, { width: 1.6 }); g.restore(); }

    // ---- B: step strip
    if (t > PS(5) - 1) {
      E.setType(g, 'short legs, quick steps', OB[0] + RC, OB[1] - 380, { size: 70, font: 'Newsreader', weight: 500, color: C.ink, align: 'center', progress: seg(t, PS(5) - 0.1, PS(5) + 0.7) });
      g.save(); g.globalAlpha *= seg(t, PS(5), PS(5) + 0.3); E.inkLine(g, [[B.x0 - 10, B.y1], [B.x0 + 790, B.y1]], { color: C.rule, width: 1.5 }); E.inkLine(g, [[B.x0 - 10, B.y2], [B.x0 + 790, B.y2]], { color: C.rule, width: 1.5 }); g.restore();
      LONG.forEach((d) => E.dataDot(g, d.x, B.y1, 24, E.valueColor(0.2, { center: 0, half: 1 }), { fresh: t - d.t }));
      SHORT.forEach((d, i) => E.dataDot(g, d.x, B.y2, 15, E.valueColor(0.85, { center: 0, half: 1 }), { fresh: t - d.t, ripple: i % 2 ? 0 : 1 }));
      E.setType(g, 'time', B.x0 + 800, OB[1] + 180, { size: 32, font: 'IBM Plex Mono', weight: 500, color: C.inkSoft, align: 'left', progress: seg(t, PE(5), PE(5) + 0.3) });
    }

    // ---- C: energy bar chart with the frame break
    if (t > PS(7) - 1) {
      const fk = seg(t, P(7, 'back'), P(7, 'back') + 0.4), hp = seg(t, P(7, 'back'), P(7, 'found'));
      g.save(); g.globalAlpha *= fk * 0.9;
      E.setType(g, 'energy to walk', OC[0] + RC, OC[1] - 400, { size: 70, font: 'Newsreader', weight: 500, color: C.ink, align: 'center', progress: seg(hp, 0, 0.5) });
      E.setType(g, 'the same distance', OC[0] + RC, OC[1] - 318, { size: 70, font: 'Newsreader', weight: 500, color: C.ink, align: 'center', progress: seg(hp, 0.5, 1) });
      const broke = t > P(8, 'twice') + 0.28;
      g.strokeStyle = C.rule; g.lineWidth = 2; g.setLineDash([10, 8]);
      g.beginPath(); g.moveTo(Cc.fl, Cc.top); if (broke) { g.lineTo(Cc.xr[0] - 14, Cc.top); g.moveTo(Cc.xr[1] + 14, Cc.top); } g.lineTo(Cc.fr, Cc.top); g.lineTo(Cc.fr, Cc.base); g.stroke(); g.setLineDash([]);
      E.inkLine(g, [[Cc.fl - 10, Cc.base - Cc.unit], [Cc.fl + 10, Cc.base - Cc.unit]], { color: C.inkSoft, width: 2 });
      g.restore();
      E.setType(g, '1×', Cc.fl - 20, Cc.base - Cc.unit + 14, { size: 42, font: 'IBM Plex Mono', weight: 500, color: C.inkSoft, align: 'right', progress: seg(t, P(8, 'energy'), P(8, 'energy') + 0.3) });
      // penguin bar: rises to 1x on "walking", ratchets to 2x on "twice" and tears the frame
      const r1 = eo(seg(t, P(8, 'walking'), P(8, 'about'))), steps = 6, rk = seg(t, P(8, 'twice') - 0.05, P(8, 'twice') + 0.4);
      const st = Math.floor(rk * steps), fr = rk * steps - st, r2 = rk >= 1 ? 1 : (st + eo(clamp(fr * 2.2))) / steps;
      const hv = r1 + r2;  // in units of 1x
      if (hv > 0.001) {
        const y = Cc.base - hv * Cc.unit, bar = [[Cc.xr[0], Cc.base], [Cc.xr[0], y], [Cc.xr[1], y], [Cc.xr[1], Cc.base]];
        E.inkShape(g, bar, { fill: E.valueColor(1 + hv * 0.5, { center: 1, half: 1 }), hatch: 0.35, seed: 5 });
        if (t > P(8, 'twice') + 0.28) {                                  // torn scar where the bar pierced the frame
          const R = H.rng(11), jag = []; for (let i = 0; i <= 10; i++) jag.push([Cc.xr[0] - 14 + i * ((Cc.xr[1] - Cc.xr[0] + 28) / 10), Cc.top + (i % 2 ? -9 : 7) * (0.6 + R() * 0.6)]);
          E.pencilStroke(g, jag, { width: 1.6, color: C.ink, passes: 1, seed: 4 });
        }
        E.setType(g, hv > 1.98 ? '2×' : hv.toFixed(1) + '×', (Cc.xr[0] + Cc.xr[1]) / 2, y - 28, { size: 58, font: 'IBM Plex Mono', weight: 500, color: C.ink, align: 'center' });
      }
      E.setType(g, 'penguin', (Cc.xr[0] + Cc.xr[1]) / 2, Cc.base + 58, { size: 42, font: 'IBM Plex Mono', weight: 500, color: C.ink, align: 'center', progress: seg(t, P(8, 'penguins'), P(8, 'penguins') + 0.4) });
      const ho = eo(seg(t, P(9, 'other'), P(9, 'animals') + 0.2));
      if (ho > 0.001) {
        const y = Cc.base - ho * Cc.unit, bar = [[Cc.xl[0], Cc.base], [Cc.xl[0], y], [Cc.xl[1], y], [Cc.xl[1], Cc.base]];
        E.inkShape(g, bar, { fill: E.valueColor(1, { center: 1, half: 1 }), hatch: 0.35, seed: 6 });
        E.setType(g, '1×', (Cc.xl[0] + Cc.xl[1]) / 2, y - 28, { size: 58, font: 'IBM Plex Mono', weight: 500, color: C.ink, align: 'center', progress: seg(t, P(9, 'animals'), P(9, 'animals') + 0.3) });
      }
      E.setType(g, 'other animals', (Cc.xl[0] + Cc.xl[1]) / 2, Cc.base + 58, { size: 42, font: 'IBM Plex Mono', weight: 500, color: C.ink, align: 'center', progress: seg(t, P(9, 'other'), P(9, 'animals')) });
    }

    // ---- D: force plate, walking penguin, traces, pendulum (D1); energy curves (D2)
    if (t > PS(10) - 1) {
      E.setType(g, 'the force plate, 2000', OD[0] + RC, OD[1] - 400, { size: 74, font: 'Newsreader', weight: 500, color: C.ink, align: 'center', progress: seg(t, P(10, 'then'), P(10, 'researchers')) });
      const pk = seg(t, P(10, 'walked') - 0.05, P(10, 'emperor') - 0.1);
      const wx = lerp(D.wx0, D.wx1, eio(seg(t, P(10, 'penguins'), P(11, 'push') + 0.2)));
      const walking = t > P(10, 'penguins') && t < P(11, 'push') + 0.2;
      const pend = t > P(12, 'waddle') - 0.2;
      const rD = walking ? 0.12 * Math.sin(TAU * 1.7 * (t - P(10, 'penguins'))) : pend ? rockA(t, P(12, 'waddle') - 0.2, 0.17, 0.9) : 0;
      const bob = walking ? Math.abs(Math.sin(TAU * 1.7 * (t - P(10, 'penguins')))) * 7 : 0;
      g.save(); g.globalAlpha *= seg(t, P(10, 'walked'), P(10, 'walked') + 0.5) * 0.5; fillPath(g, PLATE); g.fillStyle = '#E6DFD2'; g.fill(); g.restore();
      penguin(g, wx, D.plateY - bob, D.pen, rD, pk, 3);
      if (pend) {
        const sk = seg(t, P(12, 'turned'), P(12, 'out'));
        const tip = [wx + Math.sin(rD) * COM, D.plateY - Math.cos(rD) * COM];
        E.pencilStroke(g, [[wx, D.plateY], [lerp(wx, tip[0], sk), lerp(D.plateY, tip[1], sk)]], { color: C.red, width: 4, passes: 1, seed: 8 });
        E.dataDot(g, wx, D.plateY, 7, C.ink, { fresh: 9 });
        if (sk > 0.9) E.dataDot(g, tip[0], tip[1], 18, MUS, { fresh: t - P(12, 'out') - 0.1 });
      }
      ['side', 'fore-aft', 'up'].forEach((n, k) => E.setType(g, n, TRX0 + 670, TRY + 12 + k * 95, { size: 40, font: 'IBM Plex Mono', weight: 500, color: C.inkSoft, align: 'left', progress: seg(t, TR_T[k] - 0.1, TR_T[k] + 0.2) }));
      if (t > P(14, 'next')) {
        const u = ((t - P(14, 'next')) * 0.35) % 1, cx = lerp(CH.x0, CH.x1, u), s2 = Math.pow(Math.sin(TAU * u), 2);
        g.save(); g.globalAlpha *= seg(t, P(14, 'next'), P(14, 'next') + 0.3); g.strokeStyle = C.inkSoft; g.lineWidth = 1.4; g.setLineDash([6, 6]); g.beginPath(); g.moveTo(cx, CH.y + CH.base - CH.amp - 30); g.lineTo(cx, CH.y + CH.ax); g.stroke(); g.setLineDash([]);
        E.dataDot(g, cx, CH.y + CH.base - CH.amp * s2, 12, C.blue, { fresh: 9 }); E.dataDot(g, cx, CH.y + CH.base - CH.amp * (1 - s2), 12, C.red, { fresh: 9 }); g.restore();
      }
    }

    // ---- E/F: waffles
    if (t > PS(15) - 1) {
      E.setType(g, 'energy won back', OE[0] + RC, OE[1] - 390, { size: 74, font: 'Newsreader', weight: 500, color: C.ink, align: 'center', progress: seg(t, PS(15), lerp(PS(15), P(15, 'win'), 0.55)) });
      E.setType(g, 'each stride', OE[0] + RC, OE[1] - 305, { size: 74, font: 'Newsreader', weight: 500, color: C.ink, align: 'center', progress: seg(t, lerp(PS(15), P(15, 'win'), 0.55), P(15, 'win')) });
      const ek = seg(t, PS(15) - 0.2, PS(15) + 0.4);
      for (let side = 0; side < 2; side++) for (let i = 0; i < 100; i++) {
        const [cx, cy] = cellXY(side, i), h = Ew.cell - 6;
        const lt = side ? WR[i] : WL[i];
        g.save(); g.globalAlpha *= ek * 0.8; g.strokeStyle = C.rule; g.lineWidth = 1.4; g.strokeRect(cx - h / 2, cy - h / 2, h, h); g.restore();
        if (lt != null && t >= lt) {
          const pop = t - lt < 0.18 ? 1 + 0.35 * Math.sin(Math.PI * (t - lt) / 0.18) : 1;
          let col = REC;
          if (!side && t > MORPH0) { const mu = eo(seg(t, MORPH0 + (79 - i) * 0.02, MORPH0 + (79 - i) * 0.02 + 0.25)); col = `rgb(${H.mix(REC, MUS, mu).map((v) => v | 0).join(',')})`; }
          const hh = h * pop;
          g.fillStyle = col; g.beginPath(); g.roundRect(cx - hh / 2, cy - hh / 2, hh, hh, 4); g.fill(); g.lineWidth = 1.2; g.strokeStyle = C.ink; g.stroke();
        }
      }
      const nL = Math.round(80 * seg(t, P(15, '80'), WL[79])), nR = Math.round(65 * seg(t, WR[0], WR[64]));
      if (t > P(15, '80') - 0.05) E.setType(g, nL + '%', Ew.xl, OE[1] + 330, { size: 116, font: 'IBM Plex Mono', weight: 500, color: t > MORPH0 + 1 ? MUS : C.ink });
      if (t > WR[0] - 0.05) E.setType(g, '~' + nR + '%', Ew.xr, OE[1] + 330, { size: 116, font: 'IBM Plex Mono', weight: 500, color: C.ink });
    }

    // ---- G: the viewer's empty cells
    CELLS.forEach(([x0, y0, x1, y1, tc]) => { if (t > tc) E.dashedCell(g, x0, y0, x1, y1, { progress: seg(t, tc, tc + 0.4), color: C.red, width: 2.8 }); });

    // ---- every pencil act (strokes, rings, handwriting)
    for (const a of ACTS) {
      if (t < a.t0 || a.draw === false || a.type === 'taps' || a.type === 'penguin' || a.type === 'penguinD') continue;
      const pr = seg(t, a.t0, a.t1);
      if (a.type === 'text') E.handText(g, a.text, a.x, a.y, { size: a.size, color: a.color, progress: pr, weight: 700, align: a.align || 'left', zoom: z });
      else if (a.dash) { g.save(); g.setLineDash([10, 9]); E.inkLine(g, ptsOf(a).slice(0, Math.max(2, Math.ceil(ptsOf(a).length * pr))), { color: a.color, width: a.width }); g.restore(); }
      else E.pencilStroke(g, ptsOf(a), { color: a.color, width: a.width, progress: pr, seed: (a.t0 * 10) | 0, passes: 2, wobble: 0.4 });
    }

    // ---- the pencil, then its exit (screen space, enters and leaves at the lower right)
    const ps = pencilState(t), tipS = w2s(cam, ps.p[0], ps.p[1]);
    const ex = eio(seg(t, PE(20) + 0.35, DURATION - 0.1));
    const tip = [lerp(tipS[0], 2250, ex), lerp(tipS[1], 1300, ex)];
    const inA = eo(seg(t, 0, 0.25));
    drawPencil(g, [lerp(2150, tip[0], inA), lerp(1250, tip[1], inA)], ps.lift + 0.5 * (1 - inA) + 0.4 * ex, ps.flip, 1);
  }
  function explainer(ctx, Wd, Hd, t) { ctx.save(); ctx.scale(Wd / W0, Hd / H0); BASE = ctx.getTransform(); frame(ctx, t); ctx.restore(); }
  function thumbnail(ctx, Wd, Hd) { explainer(ctx, Wd, Hd, 4.6); }

  // ---------- sound: sonified marks + graphite/paper foley + a soft pentatonic bed ----------
  function scoreSound(k) {
    const D2 = DURATION, BT = 60 / 100;
    const PENT = ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5', 'E5', 'G5', 'A5'];
    const plonk = (x, v, g = 1) => { const f = SOUND.hz(PENT[clamp(Math.round(v * 9), 0, 9)]); k.tone(x, { f, type: 'sine', dur: 0.35, gain: 0.07 * g }); k.tone(x, { f: f * 2.01, type: 'sine', dur: 0.12, gain: 0.02 * g * (0.5 + v) }); };
    const silences = [[P(8, 'twice') - 0.45, P(8, 'twice') + 0.25], [P(12, 'pendulum') - 0.5, P(12, 'pendulum')], [PE(19), P(20, 'clumsy')]];
    const quiet = (x) => silences.some(([a, b]) => x >= a && x < b);
    const chords = [['A3', 'C4', 'E4'], ['F3', 'A3', 'C4'], ['C3', 'G3', 'E4'], ['G3', 'B3', 'D4']];
    for (let b = 0, x = 0; x < D2 - 0.3; b++, x = b * BT) {
      if (quiet(x)) continue;
      if (b % 4 === 0) chords[(b / 4) % 4].forEach((n) => k.tone(x, { f: n, type: 'sawtooth', dur: BT * 4.2, gain: 0.012, a: 0.6, filter: 'lowpass', f2: 700, detune: 7, minor: true, verb: 0.3 }));
      if (b % 2 === 0) k.tone(x, { f: [[0, 90], [0.12, 45]], type: 'sine', dur: 0.2, gain: 0.05, minor: true });
      k.noise(x + BT / 2, { dur: 0.04, filter: 'highpass', f: 6500, gain: 0.02, minor: true });
    }
    // pencil foley for every act
    for (const a of ACTS) {
      if (a.type === 'taps') { a.times.forEach((x, i) => k.play('tick', x, { f: 3400, gain: 0.25, minor: true })); continue; }
      const d = Math.max(0.12, a.t1 - a.t0);
      k.play('stroke', a.t0, { dur: d, material: 'pencil', gain: a.type === 'text' ? 0.55 : 0.75 });
    }
    // hook
    k.play('paper', 0.05, { dur: 0.4, gain: 0.5 });
    k.play('ding', P(1, '80'), { f: 'E5', gain: 0.35 });
    // sway: pitch follows the sway value
    SWAY.forEach((d) => plonk(d.t, 0.5 + 0.45 * Math.sin(TAU * 1.25 * (d.t - P(2, 'clumsy'))), 0.8));
    k.play('whoosh', P(3, 'legs') - 0.4, { dur: 0.4, gain: 0.35 }); k.play('tock', P(3, 'legs'), { f: 600, gain: 0.4 });
    k.play('whoosh', PS(5) - 0.15, { dur: 0.45, gain: 0.3 });
    LONG.forEach((d) => plonk(d.t, 0.2, 1.1)); SHORT.forEach((d) => plonk(d.t, 0.75, 0.7));
    k.play('error', P(6, 'fuel'), { gain: 0.15 });
    // bars: ratchet then puncture
    k.play('whoosh', PS(7) - 0.2, { dur: 0.5, gain: 0.3 });
    for (let i = 0; i < 6; i++) k.play('click', P(8, 'twice') - 0.05 + i * (0.45 / 6), { f: 1200 + i * 120, gain: 0.5 });
    k.play('paper', P(8, 'twice') + 0.28, { dur: 0.18, gain: 0.9 }); k.play('thud', P(8, 'twice') + 0.28, { gain: 0.45 });
    k.tone(P(8, 'twice') + 0.3, { f: 'E5', type: 'sine', dur: 0.9, gain: 0.05, verb: 0.4 });
    k.tone(P(9, 'animals'), { f: 'E4', type: 'sine', dur: 0.7, gain: 0.05, verb: 0.3 });
    // force plate
    k.play('whoosh', PS(10) - 0.1, { dur: 0.6, gain: 0.3 });
    for (let x = P(10, 'penguins'); x < P(11, 'push') + 0.2; x += 1 / 3.4) k.play('tock', x, { f: 300, gain: 0.25, minor: true });
    // pendulum swing: two soft glides
    for (let i = 0; i < 2; i++) k.tone(P(12, 'pendulum') + i * 0.55, { f: [[0, 330], [0.27, 440], [0.55, 330]], type: 'sine', dur: 0.55, gain: 0.05 });
    k.play('whoosh', PS(13) - 0.4, { dur: 0.45, gain: 0.25 });
    k.play('ding', P(14, 'step'), { f: 'G5', gain: 0.25 });
    // waffles: one plonk per row
    k.play('whoosh', PS(15) - 0.1, { dur: 0.5, gain: 0.3 });
    for (let r = 0; r < 8; r++) plonk(WL[r * 10], r / 9, 0.7);
    for (let r = 0; r < 7; r++) plonk(WR[Math.min(64, r * 10)], r / 9, 0.6);
    k.play('ding', WL[79] + 0.05, { f: 'A5', gain: 0.25 });
    // morph to muscle work: paper sweep + falling tone
    k.play('erase', MORPH0, { dur: 1.6, gain: 0.35 });
    k.tone(MORPH0 + 0.2, { f: [[0, 440], [1.4, 220]], type: 'triangle', dur: 1.5, gain: 0.04, filter: 'lowpass', f2: 1200 });
    // pull back over the whole sheet, then the revised headline
    k.play('whoosh', PS(19), { dur: 1.0, gain: 0.35, top: 1800 });
    k.play('whoosh', P(19, 'past'), { dur: 0.7, gain: 0.3 });
    k.play('erase', P(20, 'clumsy') - 0.25, { dur: 0.35, gain: 0.5 });
    k.play('tock', PE(20) + 0.05, { f: 700, gain: 0.35 });
  }

  const BEATS = PH.map((p, i) => ({ i, s: p.s, e: p.e, text: p.text }));
  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail;
  window.VIDEO_W = W0; window.VIDEO_H = H0;
})();
