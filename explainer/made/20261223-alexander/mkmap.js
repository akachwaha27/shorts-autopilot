// node mkmap.js -> maps.json : hand-drawable coastline polylines per map view (screen px, 1920x1080 board), simplified
const topo = require('topojson-client'); const fs = require('fs');
const land = topo.feature(JSON.parse(fs.readFileSync('node_modules/world-atlas/land-50m.json')), 'land');
// view: centre lon/lat + px per degree; drawing area x 60..1860, y 50..900 (captions live below 930)
const VIEWS = { world: [46, 33, 24], greece: [23.6, 39.2, 130], aegean: [27, 39, 95], east: [47, 33, 27], levant: [33.5, 31.5, 120], egypt: [29.5, 30.3, 115], mesop: [45, 33.5, 70], persia: [53, 33, 55], india: [70, 31, 70], asiaminor: [31, 38.6, 88], central: [64, 36, 55] };
const out = {};
function dp(pts, eps) { if (pts.length < 3) return pts; let dm = 0, idx = 0; const [a, b] = [pts[0], pts[pts.length - 1]]; for (let i = 1; i < pts.length - 1; i++) { const p = pts[i]; const d = Math.abs((b[1] - a[1]) * p[0] - (b[0] - a[0]) * p[1] + b[0] * a[1] - b[1] * a[0]) / (Math.hypot(b[1] - a[1], b[0] - a[0]) || 1); if (d > dm) { dm = d; idx = i; } } if (dm > eps) { const l = dp(pts.slice(0, idx + 1), eps), r = dp(pts.slice(idx), eps); return l.slice(0, -1).concat(r); } return [a, b]; }
for (const [name, [lon0, lat0, k]] of Object.entries(VIEWS)) {
  const cs = Math.cos(lat0 * Math.PI / 180), P = ([lon, lat]) => [960 + (lon - lon0) * k * cs, 470 - (lat - lat0) * k];
  const X0 = 30, X1 = 1890, Y0 = 20, Y1 = 925, inb = ([x, y]) => x >= X0 && x <= X1 && y >= Y0 && y <= Y1;
  const strokes = [];
  for (const poly of land.features[0].geometry.coordinates) for (const ring of poly) {
    let cur = [];
    for (const c of ring) { const p = P(c); if (inb(p)) cur.push(p); else { if (cur.length > 3) strokes.push(cur); cur = []; } }
    if (cur.length > 3) strokes.push(cur);
  }
  const simp = strokes.map((s) => dp(s, 2.2).map(([x, y]) => [Math.round(x * 10) / 10, Math.round(y * 10) / 10])).filter((s) => { let L = 0; for (let i = 1; i < s.length; i++) L += Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]); return L > 60; });
  simp.sort((a, b) => b.length - a.length);
  // split very long strokes into pieces of <= 140 points so the pen can lift
  const fin = []; for (const s of simp) { for (let i = 0; i < s.length - 1; i += 140) fin.push(s.slice(i, i + 141)); }
  out[name] = { lon0, lat0, k, cs, strokes: fin.slice(0, 60) };
  console.log(name, fin.length, fin.reduce((a, s) => a + s.length, 0), 'pts');
}
fs.writeFileSync('maps.json', JSON.stringify(out));
