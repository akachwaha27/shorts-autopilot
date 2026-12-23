// ===== Isometric Picture Book (Lemo-Opuscar), vertical: "Why would you sew a raincoat out of seal guts?" =====
// One real place, full bleed: an Alaskan shore camp (pebble beach, slate sea, driftwood racks, a work table).
// Faceless people seen from behind are the scale; serif words land on the ground; the accent marks only the rule
// (the sinew that swells shut, the vapor that escapes, the drawstring that seals the kayak).
// Engine: Lemo-Opuscar isometric-picture-book kit.js + engine.js (MIT), bundled as window.LEMO. Our own scenes and code.
(function () {
  const L = window.LEMO, iso = L.iso, tri = L.tri, mix = L.mix, hex = L.hex;
  const { clamp, lerp, seg, ss, eo, eio, onPlane, fillPoly, drawPerson, drawSeated } = L;
  const cssA = L.css, css = (c, a = 1) => cssA(typeof c === 'string' ? mix(c, c, 0) : c, a);
  const W = 1080, HH = 1920, TAU = Math.PI * 2, C30 = Math.cos(Math.PI / 6);
  iso.W = W; iso.H = HH;

  // ---------- narration timing (phrases.json, af_bella 1.04) ----------
  const PHR = [{"s": 0.25, "e": 2.26, "text": "Why would you sew a raincoat out of seal guts?", "words": [["why", 0.25], ["would", 0.42], ["you", 0.7], ["sew", 0.86], ["a", 1.03], ["raincoat", 1.09], ["out", 1.53], ["of", 1.7], ["seal", 1.81], ["guts", 2.04]]}, {"s": 2.73, "e": 5.81, "text": "Because it kept hunters dry centuries before Gore-Tex.", "words": [["because", 2.73], ["it", 3.21], ["kept", 3.34], ["hunters", 3.62], ["dry", 4.1], ["centuries", 4.3], ["before", 4.92], ["goretex", 5.33]]}, {"s": 6.15, "e": 9.09, "text": "In Alaska, they paddled kayaks through freezing spray.", "words": [["in", 6.15], ["alaska", 6.28], ["they", 6.67], ["paddled", 6.93], ["kayaks", 7.39], ["through", 7.78], ["freezing", 8.24], ["spray", 8.76]]}, {"s": 9.24, "e": 11.13, "text": "So women made coats from intestines.", "words": [["so", 9.24], ["women", 9.37], ["made", 9.68], ["coats", 9.93], ["from", 10.25], ["intestines", 10.5]]}, {"s": 11.48, "e": 13.72, "text": "Seal, sea lion, walrus, even bear.", "words": [["seal", 11.48], ["sea", 11.84], ["lion", 12.11], ["walrus", 12.47], ["even", 13.0], ["bear", 13.36]]}, {"s": 13.87, "e": 15.24, "text": "They scraped the guts clean,", "words": [["they", 13.87], ["scraped", 14.11], ["the", 14.52], ["guts", 14.7], ["clean", 14.94]]}, {"s": 15.63, "e": 18.44, "text": "then blew them up like long balloons and hung them to dry.", "words": [["then", 15.63], ["blew", 15.87], ["them", 16.12], ["up", 16.36], ["like", 16.48], ["long", 16.73], ["balloons", 16.97], ["and", 17.46], ["hung", 17.65], ["them", 17.89], ["to", 18.14], ["dry", 18.26]]}, {"s": 18.53, "e": 20.6, "text": "Then each tube was sliced into a flat strip.", "words": [["then", 18.53], ["each", 18.76], ["tube", 19.0], ["was", 19.24], ["sliced", 19.42], ["into", 19.77], ["a", 20.01], ["flat", 20.07], ["strip", 20.31]]}, {"s": 20.76, "e": 22.29, "text": "They sewed the strips with sinew.", "words": [["they", 20.76], ["sewed", 20.99], ["the", 21.27], ["strips", 21.44], ["with", 21.78], ["sinew", 22.0]]}, {"s": 22.48, "e": 24.32, "text": "And sinew swells when it gets wet,", "words": [["and", 22.48], ["sinew", 22.68], ["swells", 23.02], ["when", 23.43], ["it", 23.71], ["gets", 23.84], ["wet", 24.12]]}, {"s": 24.75, "e": 27.08, "text": "so every needle hole seals itself shut.", "words": [["so", 24.75], ["every", 24.9], ["needle", 25.26], ["hole", 25.7], ["seals", 25.99], ["itself", 26.35], ["shut", 26.79]]}, {"s": 27.98, "e": 29.78, "text": "Rain stays out. But your sweat?", "words": [["rain", 27.98], ["stays", 28.28], ["out", 28.65], ["but", 28.88], ["your", 29.1], ["sweat", 29.4]]}, {"s": 30.41, "e": 32.7, "text": "It escapes as vapor, right through the gut.", "words": [["it", 30.41], ["escapes", 30.55], ["as", 31.02], ["vapor", 31.15], ["right", 31.49], ["through", 31.82], ["the", 32.29], ["gut", 32.49]]}, {"s": 32.9, "e": 35.03, "text": "Just like a modern breathable jacket.", "words": [["just", 32.9], ["like", 33.18], ["a", 33.45], ["modern", 33.52], ["breathable", 33.93], ["jacket", 34.62]]}, {"s": 35.2, "e": 37.51, "text": "Hunters even tied the coat to the kayak's opening,", "words": [["hunters", 35.2], ["even", 35.61], ["tied", 35.84], ["the", 36.07], ["coat", 36.24], ["to", 36.47], ["the", 36.59], ["kayaks", 36.76], ["opening", 37.11]]}, {"s": 37.84, "e": 40.11, "text": "so hunter and boat became one sealed unit.", "words": [["so", 37.84], ["hunter", 37.98], ["and", 38.37], ["boat", 38.57], ["became", 38.84], ["one", 39.24], ["sealed", 39.44], ["unit", 39.84]]}, {"s": 40.88, "e": 43.31, "text": "The lightest coats weighed about 85 grams.", "words": [["the", 40.88], ["lightest", 41.09], ["coats", 41.64], ["weighed", 41.99], ["about", 42.47], ["85", 42.82], ["grams", 42.96]]}, {"s": 43.64, "e": 45.14, "text": "Lighter than a deck of cards.", "words": [["lighter", 43.64], ["than", 44.1], ["a", 44.36], ["deck", 44.42], ["of", 44.68], ["cards", 44.81]]}, {"s": 45.31, "e": 47.06, "text": "But one could take six months to sew.", "words": [["but", 45.31], ["one", 45.49], ["could", 45.67], ["take", 45.97], ["six", 46.22], ["months", 46.4], ["to", 46.76], ["sew", 46.88]]}, {"s": 47.22, "e": 49.17, "text": "Would you trade your rain jacket for one?", "words": [["would", 47.22], ["you", 47.52], ["trade", 47.7], ["your", 47.99], ["rain", 48.23], ["jacket", 48.46], ["for", 48.82], ["one", 48.99]]}];
  const BEATS = PHR.map((p) => ({ s: p.s, e: p.e, text: p.text }));
  const DURATION = Math.round((PHR[PHR.length - 1].e + 1.0) * 100) / 100;
  const w = (i, word) => { const p = PHR[i]; const q = p.words.find((x) => x[0] === word); return q ? q[1] : p.s; };
  // shot starts
  const ps = (i) => PHR[i].s;
  const SC = { hook: 0, camp: ps(1), sea: ps(2), spray: w(2, 'through'), table: ps(3), animals: ps(4), scrape: ps(5), rack: ps(6), slice: ps(7),
    sew: ps(8), seam: ps(9), hole: ps(10), rain: ps(11), vapor: ps(12), two: ps(13), tie: ps(14), wave: ps(15), scale: ps(16),
    scale2: ps(17), months: ps(18), end: ps(19) };
  const ORDER = Object.entries(SC).sort((a, b) => a[1] - b[1]);
  const shotOf = (t) => { let s = ORDER[0][0]; for (const [k, v] of ORDER) if (t >= v) s = k; return s; };
  const CUTS = ORDER.map((o) => o[1]).filter((x) => x > 0);

  // ---------- palette (STYLE §3: warm paper ground, one ink, ONE accent for the rule, subject slate sea, marking ochre) ----------
  const P = {
    beach: '#EEE6D7', pebble: '#E2D8C6', pebble2: '#D8CDB9', ink: '#2A2E29', soft: '#7A7468',
    accent: '#D0573A', accentLt: '#EDBFA9',
    sea: '#5F8A90', seaLt: '#86A8AB', seaDk: '#4C767D', foam: '#E9EEE8',
    ochre: '#D9A441', wood: '#9C7A55', woodDk: '#7A5C3E', table: '#B89468',
    gut: '#E6D29E', gutLt: '#F3E7C4', gutDk: '#C7AC72', gutLine: '#B99C62', hem: '#8A6A4A',
    sinew: '#A9895C', fur: '#8C6A4C', boot: '#6E5640',
    rain: '#8FA3AE', drop: '#7F98A6',
    seal: '#7F898C', lion: '#8E6B4B', walrus: '#A47C62', bear: '#7A5A3E', jacket: '#D9A441',
  };
  const TOPS = ['#8C6A4C', '#7F98AE', '#8C8199', '#D3C29E'], LEGS = ['#3E4450', '#59534A', '#3A3D42', '#4B4F5A'];

  // ---------- small helpers ----------
  const a01 = (t, t0, t1, f = .3) => ss(seg(t, t0, t0 + f)) * (1 - ss(seg(t, t1 - f, t1)));
  const R = (s) => { let x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  let NOW = 0;
  function setCam(x, y, z, k, sy = 860) { const dx = 26 * Math.sin(NOW * .9) / k, dy = 18 * Math.cos(NOW * .7) / k; k *= 1 + .012 * Math.sin(NOW * .55); iso.cam = { x: x + dx, y: y - dx + dy, z: z + (sy - HH / 2) / k, k }; }
  function camLerp(A, B, u) { setCam(lerp(A[0], B[0], u), lerp(A[1], B[1], u), lerp(A[2], B[2], u), Math.exp(lerp(Math.log(A[3]), Math.log(B[3]), u)), lerp(A[4] ?? 860, B[4] ?? 860, u)); }
  const drift = (t, a = .06) => [Math.sin(t * .37) * a, Math.cos(t * .29) * a];

  // ---------- ground: pebble beach, the sea beyond a wavy shoreline ----------
  const shore = (y) => -2.2 + .35 * Math.sin(y * .45) + .2 * Math.sin(y * 1.3 + 1);
  function ground(g, t, o = {}) {
    g.fillStyle = P.beach; g.fillRect(0, 0, W, HH);
    const cs = [iso.unP(0, 0, 0), iso.unP(W, 0, 0), iso.unP(0, HH, 0), iso.unP(W, HH, 0)];
    const x0 = Math.floor(Math.min(...cs.map((c) => c[0]))) - 1, x1 = Math.ceil(Math.max(...cs.map((c) => c[0]))) + 1;
    const y0 = Math.floor(Math.min(...cs.map((c) => c[1]))) - 1, y1 = Math.ceil(Math.max(...cs.map((c) => c[1]))) + 1;
    const k = iso.cam.k;
    // pebbles: one or two flat ovals per 0.5 m cell (seeded), skipped when the camera is very close
    if (k < 700) {
      const st = .5;
      for (let x = Math.floor(x0 / st) * st; x < x1; x += st) for (let y = Math.floor(y0 / st) * st; y < y1; y += st) {
        const r = R(x * 13.1 + y * 7.7); if (r > .55) continue; const px = x + R(x + y * 3) * st, py = y + R(x * 5 + y) * st;
        if (px < shore(py) + .3) continue;
        const p = iso.P(px, py, 0); if (p[0] < -20 || p[0] > W + 20 || p[1] < -20 || p[1] > HH + 20) continue;
        g.fillStyle = r < .2 ? P.pebble2 : P.pebble; g.beginPath(); g.ellipse(p[0], p[1], (.05 + .06 * r) * k, (.03 + .035 * r) * k, 0, 0, TAU); g.fill();
      }
    }
    if (o.noSea) return;
    // the sea
    const pts = []; for (let y = y0 - 2; y <= y1 + 2; y += .5) pts.push(iso.P(shore(y) + .12 * Math.sin(t * 1.4 + y), y, 0));
    pts.push(iso.P(x0 - 60, y1 + 2, 0)); pts.push(iso.P(x0 - 60, y0 - 2, 0));
    fillPoly(g, pts, P.sea);
    // foam line
    g.strokeStyle = css(mix(P.foam, P.sea, .2), .9); g.lineWidth = Math.max(2, .09 * k); g.lineJoin = 'round';
    g.beginPath(); for (let y = y0 - 2, i = 0; y <= y1 + 2; y += .5, i++) { const p = iso.P(shore(y) + .12 * Math.sin(t * 1.4 + y) - .05, y, 0); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke();
    // wave dashes drifting toward the shore
    g.strokeStyle = css(mix(P.seaLt, P.foam, .25), .7); g.lineWidth = Math.max(2, .05 * k); g.lineCap = 'round';
    for (let x = Math.floor(x0); x < 0; x += 1.1) for (let y = Math.floor(y0 / 2) * 2; y < y1; y += 2) {
      const xx = x + ((t * .25) % 1.1), yy = y + R(x * 3 + y) * 1.4; if (xx > shore(yy) - .6) continue;
      const a = iso.P(xx, yy, 0), b = iso.P(xx, yy - .7 - R(y + x) * .6, 0); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
    }
  }
  function seaOnly(g, t) { // full-bleed water (for the kayak shots)
    g.fillStyle = P.sea; g.fillRect(0, 0, W, HH);
    const cs = [iso.unP(0, 0, 0), iso.unP(W, 0, 0), iso.unP(0, HH, 0), iso.unP(W, HH, 0)], k = iso.cam.k;
    const x0 = Math.floor(Math.min(...cs.map((c) => c[0]))) - 1, x1 = Math.ceil(Math.max(...cs.map((c) => c[0]))) + 1;
    const y0 = Math.floor(Math.min(...cs.map((c) => c[1]))) - 2, y1 = Math.ceil(Math.max(...cs.map((c) => c[1]))) + 2;
    g.lineCap = 'round';
    for (let x = Math.floor(x0 / .8) * .8; x < x1; x += .8) for (let y = Math.floor(y0 / 1.6) * 1.6; y < y1; y += 1.6) {
      const r = R(x * 3.3 + y * 1.7), xx = x + ((t * .3 + r) % .8), yy = y + r * 1.2;
      const a = iso.P(xx, yy, 0), b = iso.P(xx, yy - .5 - r * .5, 0);
      g.strokeStyle = css(r < .5 ? P.seaLt : P.seaDk, .75); g.lineWidth = Math.max(2, .045 * k); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
    }
  }

  // ---------- rain (screen space; drops fall at an angle) ----------
  function rain(g, t, a = 1, n = 110) {
    if (a <= 0) return; g.save(); g.strokeStyle = css(P.rain, .55 * a); g.lineWidth = 3; g.lineCap = 'round';
    for (let i = 0; i < n; i++) { const sp = 1900 + R(i) * 700, x = R(i * 2.3) * (W + 300) - 150, y = ((t * sp + R(i * 7.1) * 2400) % 2400) - 240;
      g.beginPath(); g.moveTo(x + y * .12, y); g.lineTo(x + (y + 46) * .12, y + 46); g.stroke(); }
    g.restore();
  }

  // ---------- the gut parka (billboard in metres, back view; origin on the ground, -y up) ----------
  // o: { h, rip (ripple phase), wet, spread (sleeves out on a crossbar), hang (on a stand: no legs), alpha }
  function parkaShape(g, h, o) {
    const rp = o.rip || 0, sh = -.82 * h, hem = -.36 * h, top = o.hang ? -.9 * h : sh;
    const sw = .135 * h, hw = .19 * h;
    const wob = (y, s) => s * .006 * h * Math.sin(rp * 2.1 + y * 9);
    const body = [];
    body.push([-sw + wob(top, 1), top]); body.push([sw + wob(top, -1), top]);
    for (let i = 1; i <= 8; i++) { const y = lerp(top, hem, i / 8); body.push([lerp(sw, hw, i / 8) + wob(y, 1), y]); }
    for (let i = 8; i >= 1; i--) { const y = lerp(top, hem, i / 8); body.push([-lerp(sw, hw, i / 8) + wob(y, -1), y]); }
    return { body, top, hem, sw, hw };
  }
  function drawParka(g, o) {
    const h = o.h || 1.7, S = parkaShape(g, h, o), rp = o.rip || 0;
    g.save(); g.globalAlpha = o.alpha ?? 1;
    // sleeves
    const sleeve = (side) => {
      g.save();
      if (o.spread) { g.translate(side * S.sw * .9, S.top + .03 * h); g.rotate(side * (-Math.PI / 2 + .12 + .03 * Math.sin(rp + side))); }
      else { g.translate(side * S.sw * .92, S.top + .03 * h); g.rotate(side * (-.06 + (o.swing || 0) * side)); }
      const L1 = .33 * h, w0 = .075 * h, w1 = .05 * h;
      g.beginPath(); g.moveTo(-w0 / 2, 0); g.lineTo(w0 / 2, 0); g.lineTo(w1 / 2, L1); g.lineTo(-w1 / 2, L1); g.closePath();
      g.fillStyle = side > 0 ? P.gutDk : P.gut; g.fill();
      g.strokeStyle = P.gutLine; g.lineWidth = .006 * h; for (let i = 1; i < 6; i++) { const y = L1 * i / 6; g.beginPath(); g.moveTo(-lerp(w0, w1, i / 6) / 2, y); g.lineTo(lerp(w0, w1, i / 6) / 2, y); g.stroke(); }
      g.fillStyle = P.hem; g.fillRect(-w1 / 2, L1 - .02 * h, w1, .02 * h);
      g.restore();
    };
    sleeve(-1); if (!o.frontSleeve) sleeve(1);
    // body: base, right third shaded, then the horizontal strips and stitch marks
    g.beginPath(); S.body.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath();
    g.fillStyle = P.gut; g.fill();
    g.save(); g.clip();
    g.fillStyle = P.gutDk; g.fillRect(.05 * h, S.top, h, h);
    g.fillStyle = P.gutLt; g.fillRect(-h, S.top, h * .9 - .06 * h, .05 * h);
    const nb = 10;
    for (let i = 1; i < nb; i++) {
      const y = lerp(S.top, S.hem, i / nb) + .004 * h * Math.sin(rp * 1.7 + i);
      g.strokeStyle = P.gutLine; g.lineWidth = .007 * h; g.beginPath(); g.moveTo(-h, y); g.lineTo(h, y); g.stroke();
      if (i % 2 === 0) { g.strokeStyle = css(P.sinew, .9); g.lineWidth = .005 * h; g.setLineDash([.012 * h, .014 * h]); g.beginPath(); g.moveTo(-h, y + .008 * h); g.lineTo(h, y + .008 * h); g.stroke(); g.setLineDash([]); }
    }
    // wet sheen: rivulets running down the strips
    if (o.wet) { g.strokeStyle = css('#FFFFFF', .45 * o.wet); g.lineWidth = .008 * h;
      for (let i = 0; i < 7; i++) { const x = (R(i * 3.1) - .5) * 2 * S.hw * .9, ph = ((o.tt || 0) * .7 + R(i)) % 1, y0 = lerp(S.top, S.hem, ph); g.beginPath(); g.moveTo(x, y0); g.lineTo(x + .004 * h, y0 + .07 * h); g.stroke(); } }
    g.restore();
    // hem band (dehaired sealskin) and side seam
    const hb = S.body.slice(8, 10); g.fillStyle = P.hem; g.beginPath(); g.moveTo(-S.hw - .004 * h, S.hem - .028 * h); g.lineTo(S.hw + .004 * h, S.hem - .028 * h); g.lineTo(S.hw + .006 * h, S.hem); g.lineTo(-S.hw - .006 * h, S.hem); g.closePath(); g.fill();
    if (o.frontSleeve) sleeve(1);
    // hood (seen from behind), with its drawstring
    const hy = S.top - .055 * h;
    g.beginPath(); g.ellipse(0, hy, .095 * h, .1 * h, 0, 0, TAU); g.fillStyle = P.gut; g.fill();
    g.beginPath(); g.ellipse(.03 * h, hy + .01 * h, .065 * h, .085 * h, 0, -Math.PI / 2, Math.PI / 2); g.fillStyle = P.gutDk; g.fill();
    g.strokeStyle = P.gutLine; g.lineWidth = .006 * h; g.beginPath(); g.moveTo(0, hy - .1 * h); g.lineTo(0, hy + .1 * h); g.stroke();
    g.restore();
  }
  // a person in a gut parka (back view), legs and sealskin boots below the hem
  function parkaPerson(g, o) {
    const h = o.h || 1.7, sw = o.walking ? Math.sin(o.phase || 0) : 0, bob = o.walking ? Math.abs(Math.cos(o.phase || 0)) * .012 * h : 0;
    g.save(); g.translate(0, -bob - (o.breath || 0) * .004 * h);
    const leg = (hx, fx, col) => { g.beginPath(); g.moveTo(hx - .036 * h, -.4 * h); g.lineTo(hx + .036 * h, -.4 * h); g.lineTo(fx + .03 * h, -.02 * h); g.lineTo(fx - .03 * h, -.02 * h); g.closePath(); g.fillStyle = col; g.fill();
      g.beginPath(); g.roundRect(fx - .038 * h, -.13 * h, .076 * h, .13 * h, .02 * h); g.fillStyle = P.boot; g.fill(); };
    leg(.045 * h, .05 * h - sw * .1 * h, '#4A4038'); leg(-.045 * h, -.05 * h + sw * .1 * h, '#3E3630');
    drawParka(g, { h, rip: o.rip, wet: o.wet, tt: o.tt, swing: sw * .2 });
    g.restore();
  }
  // a modern breathable rain jacket on a person (ochre shell, zip, hood)
  function jacketPerson(g, o) {
    const h = o.h || 1.7, J = tri(P.jacket, .2, .25);
    g.save(); g.translate(0, -(o.breath || 0) * .004 * h);
    const leg = (hx, col) => { g.fillStyle = col; g.fillRect(hx - .036 * h, -.42 * h, .072 * h, .4 * h); g.fillStyle = '#2E2F33'; g.beginPath(); g.roundRect(hx - .04 * h, -.05 * h, .08 * h, .05 * h, .015 * h); g.fill(); };
    leg(.045 * h, '#3A3D48'); leg(-.045 * h, '#31343E');
    const arm = (s) => { g.save(); g.translate(s * .13 * h, -.79 * h); g.rotate(-s * .06); g.fillStyle = s > 0 ? J[2] : J[1]; g.beginPath(); g.roundRect(-.032 * h, 0, .064 * h, .32 * h, .03 * h); g.fill(); g.restore(); };
    arm(-1); arm(1);
    g.beginPath(); g.moveTo(-.13 * h, -.82 * h); g.lineTo(.13 * h, -.82 * h); g.lineTo(.15 * h, -.44 * h); g.lineTo(-.15 * h, -.44 * h); g.closePath(); g.fillStyle = J[1]; g.fill();
    g.fillStyle = J[2]; g.beginPath(); g.moveTo(.04 * h, -.82 * h); g.lineTo(.13 * h, -.82 * h); g.lineTo(.15 * h, -.44 * h); g.lineTo(.05 * h, -.44 * h); g.closePath(); g.fill();
    g.fillStyle = J[0]; g.fillRect(-.13 * h, -.6 * h, .26 * h, .02 * h);
    g.beginPath(); g.ellipse(0, -.875 * h, .09 * h, .095 * h, 0, 0, TAU); g.fillStyle = J[1]; g.fill();
    g.beginPath(); g.ellipse(.03 * h, -.87 * h, .06 * h, .08 * h, 0, -Math.PI / 2, Math.PI / 2); g.fillStyle = J[2]; g.fill();
    g.restore();
  }

  // ---------- the display stand: two driftwood posts, a crossbar, the parka hung with its sleeves spread ----------
  function stand(x, y, t, o = {}) {
    const d = .62; // posts along world (1,-1) so the bar is screen-horizontal
    const post = (px, py) => iso.box(px - .06, py - .06, 0, .12, .12, 2.05, tri(P.wood), { bias: -.2 });
    post(x + d, y - d); post(x - d, y + d);
    iso.bill(x, y, 0, (g) => {
      // crossbar
      g.fillStyle = P.woodDk; g.fillRect(-1.16, -2.0, 2.32, .09); g.fillStyle = P.wood; g.fillRect(-1.16, -2.0, 2.32, .045);
      g.translate(0, .02 * Math.sin(t * 1.7));
      if (o.jacket) { jacketHung(g, t); return; }
      drawParka(g, { h: 2.15, rip: t * 2.2, spread: true, hang: true, wet: o.wet, tt: t });
    }, { r: 2.6, bias: .3 });
  }
  function jacketHung(g, t) {
    const J = tri(P.jacket, .2, .25), h = 2.15, sw = .135 * h, top = -.9 * h + .03 * h, hem = -.4 * h;
    for (const s of [-1, 1]) { g.save(); g.translate(s * sw * .9, top + .03 * h); g.rotate(s * (-Math.PI / 2 + .12)); g.fillStyle = s > 0 ? J[2] : J[1]; g.beginPath(); g.roundRect(-.035 * h, 0, .07 * h, .33 * h, .03 * h); g.fill(); g.restore(); }
    g.beginPath(); g.moveTo(-sw, top); g.lineTo(sw, top); g.lineTo(sw + .02 * h, hem); g.lineTo(-sw - .02 * h, hem); g.closePath(); g.fillStyle = J[1]; g.fill();
    g.fillStyle = J[2]; g.fillRect(.04 * h, top, sw - .02 * h, hem - top);
    g.fillStyle = J[0]; g.fillRect(-sw, top + .16 * h, sw * 2, .02 * h);
    g.beginPath(); g.ellipse(0, top - .05 * h, .09 * h, .095 * h, 0, 0, TAU); g.fillStyle = J[1]; g.fill();
  }

  // ---------- kayak: a lofted hull (facets) with a coaming ring; the hunter sits in it ----------
  function kayakFaces(len) {
    const N = 14, deck = [], keel = [];
    for (let i = 0; i <= N; i++) { const u = i / N, x = (u - .5) * len, wd = .3 * Math.pow(Math.sin(Math.PI * u), .7) + .004, zt = .3 + .16 * Math.pow(2 * u - 1, 4);
      deck.push([x, wd, zt]); keel.push([x, wd * .55, .03 + .1 * Math.pow(2 * u - 1, 4)]); }
    const F = [];
    for (let i = 0; i < N; i++) {
      for (const s of [1, -1]) { const a = [deck[i][0], s * deck[i][1], deck[i][2]], b = [deck[i + 1][0], s * deck[i + 1][1], deck[i + 1][2]], c = [keel[i + 1][0], s * keel[i + 1][1], keel[i + 1][2]], d = [keel[i][0], s * keel[i][1], keel[i][2]]; F.push({ pts: [a, b, c, d], out: [0, s, .2] }); }
      const a = [deck[i][0], deck[i][1], deck[i][2]], b = [deck[i + 1][0], deck[i + 1][1], deck[i + 1][2]], c = [deck[i + 1][0], -deck[i + 1][1], deck[i + 1][2]], d = [deck[i][0], -deck[i][1], deck[i][2]];
      F.push({ pts: [a, b, c, d], out: [0, 0, 1], deck: true });
    }
    return F;
  }
  const KF = kayakFaces(5.2);
  // o: { phase (paddle), wet (wave over deck 0..1), tie (drawstring 0..1), bob }
  function kayak(x, y, t, o = {}) {
    const h = -Math.PI / 2, z = .02 * Math.sin(t * 2.1 + (o.seed || 0));
    iso.add(x + y + .2, () => {
      iso.push(x, y, z, h, 1);
      const faces = KF.map((f) => { let cx = 0, cy = 0, cz = 0; f.pts.forEach((p) => { cx += p[0]; cy += p[1]; cz += p[2]; }); const q = iso.w(cx / 4, cy / 4, cz / 4); return { d: q[0] + q[1] + q[2], f }; }).sort((a, b) => a.d - b.d);
      for (const { f } of faces) iso.face3(f.pts, tri(f.deck ? '#C49A68' : '#A97F52'), { out: f.out, both: true });
      // deck lashings
      const g = iso.g; g.strokeStyle = css('#6E5236', .8); g.lineWidth = Math.max(1.5, .025 * iso.cam.k);
      for (const xl of [-1.5, -1.25, 1.25, 1.5]) { const a = iso.L(xl, .24, .34), b = iso.L(xl, -.24, .34); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
      // coaming ring
      const ring = []; for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; ring.push(iso.L(Math.cos(a) * .3, Math.sin(a) * .22, .36)); }
      g.lineWidth = Math.max(3, .06 * iso.cam.k); g.strokeStyle = P.woodDk; g.beginPath(); ring.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.stroke();
      // the hunter, seated: the parka skirt spread over the coaming, hood up, paddle
      const c = iso.L(0, 0, .36), k = iso.cam.k;
      g.save(); g.translate(c[0], c[1]); g.scale(k, k);
      g.beginPath(); g.ellipse(0, 0, .34, .16, 0, 0, TAU); g.fillStyle = P.gutDk; g.fill();
      g.beginPath(); g.ellipse(-.02, -.02, .3, .13, 0, 0, TAU); g.fillStyle = P.gut; g.fill();
      if (o.tie > 0) { g.strokeStyle = P.accent; g.lineWidth = .035; g.setLineDash([]); g.beginPath(); g.ellipse(0, .0, .33, .15, 0, -Math.PI / 2, -Math.PI / 2 + TAU * o.tie); g.stroke();
        if (o.tie > .95) { g.fillStyle = P.accent; g.beginPath(); g.arc(-.05, .15, .035, 0, TAU); g.fill(); g.lineWidth = .02; g.beginPath(); g.moveTo(-.05, .15); g.lineTo(-.1, .28); g.moveTo(-.05, .15); g.lineTo(.02, .27); g.stroke(); } }
      // torso
      const sh = -.62;
      g.beginPath(); g.moveTo(-.2, -.04); g.lineTo(-.2, sh + .05); g.quadraticCurveTo(-.2, sh, -.14, sh); g.lineTo(.14, sh); g.quadraticCurveTo(.2, sh, .2, sh + .05); g.lineTo(.2, -.04); g.closePath(); g.fillStyle = P.gut; g.fill();
      g.save(); g.clip(); g.fillStyle = P.gutDk; g.fillRect(.05, sh, .3, .7); g.strokeStyle = P.gutLine; g.lineWidth = .012; for (let i = 1; i < 6; i++) { const yy = lerp(sh, -.04, i / 6); g.beginPath(); g.moveTo(-.3, yy); g.lineTo(.3, yy); g.stroke(); } g.restore();
      // paddle (double blade) swinging side to side
      const ph = o.phase || 0, pa = .5 * Math.sin(ph), pl = 1.25;
      g.save(); g.translate(0, sh + .2); g.rotate(pa); g.fillStyle = P.woodDk; g.fillRect(-pl, -.018, pl * 2, .036);
      g.fillStyle = P.wood; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * (pl - .1), 0, .16, .055, 0, 0, TAU); g.fill(); } g.restore();
      for (const s of [-1, 1]) { g.save(); g.translate(s * .16, sh + .04); g.rotate(s * .5 + pa * .5); g.fillStyle = s > 0 ? P.gutDk : P.gut; g.beginPath(); g.roundRect(-.04, 0, .08, .22, .04); g.fill(); g.restore(); }
      g.beginPath(); g.ellipse(0, sh - .1, .12, .13, 0, 0, TAU); g.fillStyle = P.gut; g.fill();
      g.beginPath(); g.ellipse(.04, sh - .09, .08, .11, 0, -Math.PI / 2, Math.PI / 2); g.fillStyle = P.gutDk; g.fill();
      // wave water rolling over (sheet + beads running off)
      if (o.wet > 0) { const a = Math.sin(Math.PI * clamp(o.wet)); g.fillStyle = css(P.foam, .55 * a); g.beginPath(); g.ellipse(-.1, -.2 - .25 * (1 - o.wet), .55, .35, -.3, 0, TAU); g.fill();
        g.fillStyle = css('#FFFFFF', .7 * a); for (let i = 0; i < 9; i++) { const yy = -.5 + i * .07 + o.wet * .5, xx = (R(i) - .5) * .5; g.beginPath(); g.arc(xx, yy, .025, 0, TAU); g.fill(); } }
      g.restore();
      iso.pop();
    });
  }
  // spray bursting over the bow (screen-space droplets on world anchors)
  function spray(g, x, y, t, t0, n = 26) {
    const u = seg(t, t0, t0 + 1.1); if (u <= 0 || u >= 1) return; const k = iso.cam.k;
    for (let i = 0; i < n; i++) { const ang = -Math.PI / 2 + (R(i) - .5) * 2.2, sp = 1.2 + R(i * 3) * 1.4, d = u * sp;
      const p = iso.P(x + Math.cos(ang) * d * .35, y - 1.7 - Math.sin(ang) * d * .2, .4 + d * 1.2 - 2.4 * u * u);
      g.fillStyle = css(P.foam, .9 * (1 - u)); g.beginPath(); g.arc(p[0], p[1], (.03 + R(i * 5) * .04) * k, 0, TAU); g.fill(); }
  }

  // ---------- animals (side-view billboards in metres, flat tones; facing +screen x) ----------
  function shade3(c) { return tri(c, .2, .25); }
  function animal(g, kind, t, a = 1) {
    g.save(); g.globalAlpha = a; const b = Math.sin(t * 2.2) * .01;
    if (kind === 'seal') { const T = shade3(P.seal);
      g.beginPath(); g.ellipse(0, -.24 + b, .75, .24, 0, 0, TAU); g.fillStyle = T[1]; g.fill();
      g.beginPath(); g.ellipse(0, -.34 + b, .65, .12, 0, 0, TAU); g.fillStyle = T[0]; g.fill();
      g.beginPath(); g.moveTo(-.7, -.2); g.lineTo(-1.0, -.38 + .05 * Math.sin(t * 3)); g.lineTo(-1.02, -.05); g.closePath(); g.fillStyle = T[2]; g.fill();
      g.beginPath(); g.ellipse(.72, -.4 + b, .2, .17, 0, 0, TAU); g.fillStyle = T[1]; g.fill();
      g.beginPath(); g.ellipse(.2, -.05, .2, .06, .5, 0, TAU); g.fillStyle = T[2]; g.fill();
      g.fillStyle = '#1F2321'; g.beginPath(); g.arc(.8, -.45 + b, .03, 0, TAU); g.fill(); g.beginPath(); g.arc(.9, -.38 + b, .018, 0, TAU); g.fill(); }
    if (kind === 'lion') { const T = shade3(P.lion);
      g.beginPath(); g.moveTo(-1.0, -.05); g.quadraticCurveTo(-.6, -.45, .05, -.6); g.quadraticCurveTo(.4, -.9, .45, -1.05 + b); g.lineTo(.62, -1.0 + b); g.quadraticCurveTo(.6, -.5, .45, -.05); g.closePath(); g.fillStyle = T[1]; g.fill();
      g.beginPath(); g.ellipse(.55, -1.1 + b, .18, .13, -.2, 0, TAU); g.fillStyle = T[1]; g.fill(); g.beginPath(); g.ellipse(.76, -1.06 + b, .1, .07, 0, 0, TAU); g.fillStyle = T[0]; g.fill();
      g.beginPath(); g.moveTo(.3, -.35); g.lineTo(.62, -.02); g.lineTo(.25, -.02); g.closePath(); g.fillStyle = T[2]; g.fill();
      g.fillStyle = '#1F2321'; g.beginPath(); g.arc(.6, -1.14 + b, .028, 0, TAU); g.fill(); }
    if (kind === 'walrus') { const T = shade3(P.walrus);
      g.beginPath(); g.ellipse(-.1, -.48 + b, 1.25, .48, 0, 0, TAU); g.fillStyle = T[1]; g.fill();
      g.beginPath(); g.ellipse(-.2, -.7 + b, 1.0, .2, 0, 0, TAU); g.fillStyle = T[0]; g.fill();
      g.beginPath(); g.ellipse(1.05, -.62 + b, .36, .3, 0, 0, TAU); g.fillStyle = T[1]; g.fill();
      g.beginPath(); g.ellipse(1.28, -.52 + b, .2, .15, 0, 0, TAU); g.fillStyle = T[0]; g.fill();
      g.fillStyle = '#F4EEDD'; for (const dx of [1.18, 1.3]) { g.beginPath(); g.moveTo(dx - .04, -.42 + b); g.lineTo(dx + .04, -.42 + b); g.lineTo(dx + .01, -.02 + b); g.closePath(); g.fill(); }
      g.beginPath(); g.ellipse(.6, -.08, .3, .08, .3, 0, TAU); g.fillStyle = T[2]; g.fill();
      g.fillStyle = '#1F2321'; g.beginPath(); g.arc(1.12, -.75 + b, .028, 0, TAU); g.fill(); }
    if (kind === 'bear') { const T = shade3(P.bear), st = Math.sin(t * 3) * .04;
      for (const [lx, s] of [[-.55, 1], [-.35, -1], [.45, -1], [.62, 1]]) { g.fillStyle = s > 0 ? T[2] : T[1]; g.beginPath(); g.roundRect(lx - .09 + s * st, -.6, .18, .6, .06); g.fill(); }
      g.beginPath(); g.ellipse(0, -.78 + b, .85, .4, 0, 0, TAU); g.fillStyle = T[1]; g.fill();
      g.beginPath(); g.ellipse(-.1, -1.02 + b, .6, .13, 0, 0, TAU); g.fillStyle = T[0]; g.fill();
      g.beginPath(); g.ellipse(.2, -1.06 + b, .22, .14, 0, 0, TAU); g.fillStyle = T[1]; g.fill(); // shoulder hump
      g.beginPath(); g.ellipse(.92, -.82 + b, .25, .22, 0, 0, TAU); g.fillStyle = T[1]; g.fill(); g.beginPath(); g.ellipse(1.13, -.74 + b, .14, .1, 0, 0, TAU); g.fillStyle = T[0]; g.fill();
      g.beginPath(); g.arc(.83, -1.04 + b, .07, 0, TAU); g.fillStyle = T[2]; g.fill();
      g.fillStyle = '#1F2321'; g.beginPath(); g.arc(.98, -.88 + b, .026, 0, TAU); g.fill(); g.beginPath(); g.arc(1.25, -.76 + b, .03, 0, TAU); g.fill(); }
    g.restore();
  }

  // ---------- work table and the gut on it ----------
  function tableTop(x, y, wd, dp) { iso.boxNow(x, y, 0, wd, dp, .8, tri(P.table)); const g = iso.g, k = iso.cam.k;
    g.strokeStyle = css(hex(mix(P.table, '#5B4434', .25)), .45); g.lineWidth = Math.max(1, .012 * k);
    for (let i = 1; i < 6; i++) { const a = iso.P(x + wd * i / 6, y, .8), b = iso.P(x + wd * i / 6, y + dp, .8); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
  // a gut tube lying along y on the table top (z0), from y0 to y1, radius r; segments are cylinders
  function tube(x, y0, y1, z0, r, col = P.gut) { iso.cylNow(x, y0, z0 + r, r, y1 - y0, tri(col, .25, .18), { axis: 'y', n: 16 }); }
  // a flat strip lying on the table (x across, y along)
  function strip(x0, x1, y0, y1, z, col = P.gut, a = 1) { fillPoly(iso.g, [iso.P(x0, y0, z), iso.P(x1, y0, z), iso.P(x1, y1, z), iso.P(x0, y1, z)], col, a); }

  // ---------- floor type (Newsreader: lines land one character at a time, pale ghost -> ink, scale 1.22 -> 1) ----------
  const SZ = { B: [700, 1.5, P.ink], A: [700, 1.5, P.accent], s: [500, .82, P.ink], sa: [700, .9, P.accent] };
  const mg = document.createElement('canvas').getContext('2d');
  const meas = (wt, s) => { mg.font = `${wt} 100px Newsreader`; return mg.measureText(s).width; };
  function phrase(Pp) {
    const out = []; const sc = Pp.scale || 1; let v = 0;
    Pp.lines.forEach((ln, li) => {
      const lsc = (ln.scale || 1) * sc, big = Math.max(...ln.segs.map(([, k]) => SZ[k][1])) * lsc;
      if (li) v += big * 1.18 + (ln.gap || .1) * sc; else v = 0;
      let u = (ln.indent || 0) * sc, tc = ln.t0;
      for (const [s, k] of ln.segs) { const [wt, size0, col] = SZ[k], size = size0 * lsc;
        for (const ch of s) { if (ch === ' ') { u += .3 * size; continue; } const cw = meas(wt, ch) * size / 100; out.push({ ch, u, v, w: wt, size, col, cw, tc }); u += cw + .03 * size; tc += Pp.step || .06; } }
    });
    return out;
  }
  function drawPhrase(g, t, Pp, Lx) {
    const fade = (Pp.t1 ? 1 - ss(seg(t, Pp.t1 - .3, Pp.t1)) : 1) * (Pp.tin != null ? ss(seg(t, Pp.tin, Pp.tin + .4)) : 1); if (fade <= 0) return;
    for (const c of Lx) {
      const a = eo(seg(t, c.tc, c.tc + .22)); if (a <= 0) continue;
      const dk = ss(seg(t, c.tc + .06, c.tc + .36)), sc = lerp(1.22, 1, eo(seg(t, c.tc, c.tc + .28)));
      onPlane(g, Pp.x + c.v, Pp.y - c.u, Pp.z || 0, 'xy', (g2) => {
        g2.globalAlpha = a * fade; g2.font = `${c.w} 100px Newsreader`; g2.textBaseline = 'alphabetic';
        g2.fillStyle = css(mix(c.col === P.accent ? P.accentLt : '#D6CCBA', c.col, dk));
        const s = c.size / 100, mw = meas(c.w, c.ch);
        g2.translate(c.cw / 2, -c.size * .36); g2.scale(s * sc, s * sc); g2.translate(-mw / 2, c.size * .36 / s); g2.fillText(c.ch, 0, 0);
      });
    }
  }
  // world anchors of the stations
  const A = { x: 4, y: 0 };          // the display stand (hook, end)
  const J = { x: 4 + 1.6, y: -1.6 }; // the rain-jacket stand (end), out of the hook frame
  const TB = { x: 3.2, y: -9 };      // work table at the camp
  const AN = { x: 4.5, y: -15 };     // animals on the rocks
  const RK = { x: 3.6, y: -26 };     // drying rack
  const CT = { x: 2.6, y: -36 };     // close-up table (scrape, slice, sew, seam)
  const SCL = { x: 4, y: -46 };      // balance
  const SM = { x: 3.8, y: -54 };     // seamstress and the six months
  const SEA = { x: -9, y: 0 };       // kayak lane (sea, x < shore)
  const PH = {
    hook: { x: A.x - .05, y: A.y + .75, scale: .3, t1: 2.75, step: .0, lines: [{ t0: -2, segs: [['100%', 'A']] }, { t0: -2, segs: [['intestine', 'B']], scale: .62 }] },
    gore: { x: A.x + 1.6, y: A.y + 2.5, scale: .38, t1: SC.sea, lines: [{ t0: w(1, 'centuries') - .1, segs: [['before ', 's'], ['Gore-Tex', 'B']] }] },
    guts: { x: TB.x + 2.3, y: TB.y + 3.3, scale: .34, t1: SC.animals, lines: [{ t0: w(3, 'intestines') - .15, segs: [['intestines', 'B']] }] },
    bal: { x: RK.x + 1.5, y: RK.y + .6, scale: .5, t1: SC.slice, lines: [{ t0: w(6, 'balloons') - .1, segs: [['balloons', 'B']] }] },
    sinew: { x: CT.x + .95, y: CT.y + .35, z: .8, scale: .14, t1: SC.seam, lines: [{ t0: w(8, 'sinew') - .1, segs: [['sinew', 'A']] }] },
    sweat: { x: A.x + .95, y: A.y + .95, scale: .2, t1: SC.vapor, lines: [{ t0: w(11, 'sweat') - .1, segs: [['sweat?', 'B']] }] },
    g85: { x: SCL.x + .55, y: SCL.y + 1.25, scale: .25, t1: SC.scale2, lines: [{ t0: w(16, '85') - .1, segs: [['85', 'A'], [' g', 'B']] }] },
    mon: { x: SM.x + 2.3, y: SM.y + 1.7, scale: .34, t1: SC.end, lines: [{ t0: w(18, 'six') - .1, segs: [['6', 'A'], [' months', 'B']] }] },
    trade: { x: A.x + 2.3, y: A.y + .5, scale: .4, t1: DURATION - 1.4, lines: [{ t0: w(19, 'trade') - .1, segs: [['trade', 'B'], ['?', 'A']] }] },
    hook2: { x: A.x - .05, y: A.y + .75, scale: .3, tin: DURATION - 1.1, step: .0, lines: [{ t0: DURATION - 1.1, segs: [['100%', 'A']] }, { t0: DURATION - 1.1, segs: [['intestine', 'B']], scale: .62 }] },
  };
  let PL = {}, PLok = false;
  const layAll = () => { for (const k in PH) PL[k] = phrase(PH[k]); };
  layAll();
  try { document.fonts.load('700 100px Newsreader'); document.fonts.load('500 100px Newsreader'); } catch (e) { }
  function ensurePL() { if (PLok) return; try { if (document.fonts.check('700 100px Newsreader') && document.fonts.check('500 100px Newsreader')) { layAll(); PLok = true; } } catch (e) { } }
  const floor = (g, t, id) => drawPhrase(g, t, PH[id], PL[id]);

  // ---------- vapor (the rule: sweat escaping through the gut) ----------
  function vapor(g, cx, cy, sc, t, a, spread = .5) {
    if (a <= 0) return;
    for (let i = 0; i < 12; i++) { const ph = (t * .55 + R(i * 2.7)) % 1, x = cx + (R(i) - .5) * spread * sc + Math.sin(t * 2 + i) * .03 * sc, y = cy - ph * .7 * sc;
      g.fillStyle = css('#FBF7EF', a * .9 * Math.sin(Math.PI * ph)); g.strokeStyle = css(P.seaLt, a * .5 * Math.sin(Math.PI * ph)); g.lineWidth = .004 * sc; g.beginPath(); g.arc(x, y, (.014 + .018 * ph) * sc, 0, TAU); g.fill(); g.stroke(); }
  }
  // raindrops bouncing off a parka's shoulders (screen space)
  function bounces(g, cx, cy, half, sc, t, a = 1) {
    for (let i = 0; i < 9; i++) { const ph = (t * 1.6 + R(i * 4.1)) % 1, x = cx + (R(i * 1.9) - .5) * 2 * half, y = cy;
      g.strokeStyle = css('#FFFFFF', .8 * a * (1 - ph)); g.lineWidth = .012 * sc; g.beginPath(); g.arc(x, y - .02 * sc, (.02 + ph * .07) * sc, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
  }

  // ---------- captions (one group of 2-4 words, the current word underlined in ochre) ----------
  const WEAK = /^(a|an|the|of|in|on|to|and|or|its|his|your|their|is|if|so|do|it|from|into|for|when|can|like|was|had|than|as|with|each|they|them|but|even|right|every)$/i;
  // caption groups chosen by hand per phrase (word counts), so no group ends on a weak word or splits a number from its unit
  const GROUPS = [null, [3, 2, 3], [2, 3, 3], [4, 2], [1, 2, 1, 2], [2, 3], [4, 3, 5], [3, 2, 4], [4, 2], [3, 4], [4, 3], [3, 3], [4, 4], [4, 2], [5, 3], [4, 4], [3, 4], [2, 4], [4, 4], [3, 3, 2]];
  const CAPS = (() => { const out = []; PHR.forEach((p, pi) => { if (pi === 0) return; const tx = p.text.split(/\s+/), n = Math.min(tx.length, p.words.length);
      let gs = GROUPS[pi]; if (!gs || gs.reduce((a, b) => a + b, 0) !== n) { gs = []; for (let k = n; k > 0; k -= 3) gs.push(Math.min(3, k)); }
      let j = 0; for (const c of gs) { const grp = []; for (let q = 0; q < c; q++, j++) grp.push([tx[j].replace(/[.,:!?]+$/g, ''), p.words[j][1]]);
        out.push({ s: grp[0][1], e: j < n ? p.words[j][1] : p.e + .2, grp }); } }); return out; })();
  function captions(g, t) {
    const c = CAPS.find((q) => t >= q.s - .05 && t < q.e - .02); if (!c) return;
    g.save(); g.font = '700 84px Newsreader'; g.textBaseline = 'middle';
    const words = c.grp.map((q) => q[0]), gap = 24, ws = words.map((s) => g.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1);
    const sc = Math.min(1, (W - 140) / total), y = 1555, k = .9 + .1 * eo(seg(t, c.s - .05, c.s + .12));
    g.translate(W / 2, y); g.scale(sc * k, sc * k);
    g.fillStyle = 'rgba(250,245,236,.92)'; g.beginPath(); g.roundRect(-total / 2 - 34, -66, total + 68, 132, 14); g.fill();
    let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - .04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - .04);
      g.fillStyle = on ? P.ink : '#9C9586'; g.fillText(s, x, 2);
      if (cur) { g.fillStyle = P.ochre; g.fillRect(x, 40, ws[i], 9); }
      x += ws[i] + gap; });
    g.restore();
  }

  // ---------- shots ----------
  function people(t, list) { iso.items = []; for (const f of list) f(); iso.flush(); }
  const bill = (x, y, fn, r = 2.2, bias = 0) => iso.bill(x, y, 0, fn, { r, bias });

  function shotHookEnd(g, t, S) {
    const HOOKC = [A.x, A.y, 1.35, 470, 760];
    if (S === 'hook') { const [dx, dy] = drift(t, .02); camLerp([A.x + dx, A.y + dy, 1.35, 415, 760], HOOKC, eio(seg(t, 0, 2.88))); }
    else if (S === 'camp') { const u = eio(seg(t, SC.camp, SC.camp + 2.4)); camLerp(HOOKC, [A.x + .4, A.y - .9, .7, 215, 800], u); }
    else { // end: wide on both stands, then back to the hook framing (loop)
      const mid = [(A.x + J.x) / 2 + .3, (A.y + J.y) / 2 + .3, 1.0, 215, 800];
      camLerp(mid, HOOKC, eio(seg(t, DURATION - 1.6, DURATION - .1)));
    }
    ground(g, t);
    if (S === 'camp') { floor(g, t, 'gore'); }
    if (S === 'hook') floor(g, t, 'hook');
    if (S === 'end') { floor(g, t, 'trade'); floor(g, t, 'hook2'); }
    iso.items = [];
    stand(A.x, A.y, t, { wet: S === 'camp' ? 0 : 1 });
    if (S !== 'hook') stand(J.x, J.y, t, { jacket: true });
    if (S === 'camp') { // the hunter in his parka walks up-right to the kayak; a woman at the table; a kayak on the shore
      const u = Math.max(0, t - SC.camp - .3), y = A.y + 1.6 - 1.1 * u;
      bill(A.x + 2.7, y, (gg) => parkaPerson(gg, { h: 1.72, walking: true, phase: u * 4.4, rip: t * 2, tt: t }));
      bill(TB.x + 1.6, TB.y + 2.4, (gg) => drawPerson(gg, { h: 1.62, top: TOPS[3], legs: LEGS[1], hairLong: true }, {}));
      kayak(-.2, -4.5, t, { phase: 0 });
      iso.box(TB.x - .2, TB.y + .4, 0, 1.6, 2.4, .8, tri(P.table));
    }
    iso.flush();
    rain(g, t, S === 'camp' ? 1 - ss(seg(t, SC.camp, SC.camp + 1.2)) : 1);
    
  }

  function shotSea(g, t, S) {
    const kx = SEA.x, ky = SEA.y - 1.3 * (t - SC.sea);
    if (S === 'sea') setCam(kx + .3, ky + .6, .5, 230, 900); else setCam(kx + .1, ky - .3, .5, 340, 980);
    seaOnly(g, t);
    iso.items = []; kayak(kx, ky, t, { phase: t * 4.2 }); kayak(kx - 3.2, ky - 5.5, t, { phase: t * 4 + 1, seed: 2 }); iso.flush();
    spray(g, kx, ky, t, SC.sea + .5); spray(g, kx, ky, t, w(2, 'freezing') - .2, 34); spray(g, kx, ky, t, SC.spray + 1.0 + .3, 30);
    // spray drifting across the lens
    g.fillStyle = css(P.foam, .35); for (let i = 0; i < 30; i++) { const x = ((R(i) * W + t * 380 * (1 + R(i * 2))) % (W + 200)) - 100, y = R(i * 3) * HH; g.beginPath(); g.arc(x, y, 3 + R(i * 7) * 5, 0, TAU); g.fill(); }
  }

  function shotTable(g, t) {
    const u = seg(t, SC.table, SC.animals); setCam(TB.x + .9 + .1 * u, TB.y + 1.0 - .2 * u, .8, 270, 820);
    ground(g, t, { noSea: true }); floor(g, t, 'guts');
    iso.items = [];
    iso.box(TB.x, TB.y, 0, 1.4, 2.2, .78, tri(P.table));
    // on the table: a parka being sewn (laid flat, banded), and a basket with a coil of dried gut
    iso.add(TB.x + TB.y + 3.2, () => { const g2 = iso.g; const c = iso.P(TB.x + .7, TB.y + 1.1, .8), k = iso.cam.k;
      // the parka laid flat on the table top (on plane)
      onPlane(g2, TB.x + .15, TB.y + 1.95, .8, 'xy', (q) => { q.fillStyle = P.gut; q.fillRect(0, 0, 1.6, 1.0); q.strokeStyle = P.gutLine; q.lineWidth = .012; for (let i = 1; i < 8; i++) { q.beginPath(); q.moveTo(i * .2, 0); q.lineTo(i * .2, 1.0); q.stroke(); }
        q.fillStyle = P.hem; q.fillRect(1.52, 0, .08, 1.0); });
      // needle with sinew moving along a seam
      const sx = lerp(TB.x + .4, TB.x + 1.0, (t * .6) % 1), p = iso.P(sx, TB.y + .85, .8 + .05 + .04 * Math.sin(t * 9));
      g2.strokeStyle = '#D8D6CF'; g2.lineWidth = .012 * k; g2.beginPath(); g2.moveTo(p[0], p[1]); g2.lineTo(p[0] + .12 * k, p[1] - .06 * k); g2.stroke();
      g2.strokeStyle = P.sinew; g2.lineWidth = .008 * k; g2.beginPath(); g2.moveTo(p[0] + .12 * k, p[1] - .06 * k); g2.quadraticCurveTo(p[0] + .3 * k, p[1] - .3 * k, p[0] + .45 * k, p[1] - .05 * k); g2.stroke(); });
    // basket with the coiled gut
    iso.cyl(TB.x + 1.7, TB.y + .1, 0, .32, .35, tri('#A8865C'));
    iso.add(TB.x + 1.7 + TB.y + .1 + .7, () => { const g2 = iso.g, c = iso.P(TB.x + 1.7, TB.y + .1, .37), k = iso.cam.k; g2.strokeStyle = P.gut; g2.lineWidth = .07 * k; g2.lineCap = 'round';
      g2.beginPath(); for (let i = 0; i < 60; i++) { const a = i * .45 + t * .3, r = (.05 + i * .004) * k; const x = c[0] + Math.cos(a) * r, y = c[1] + Math.sin(a) * r * .55 - i * .002 * k; i ? g2.lineTo(x, y) : g2.moveTo(x, y); } g2.stroke();
      g2.strokeStyle = P.gutLt; g2.lineWidth = .025 * k; g2.stroke(); });
    // the seamstress, seen from behind, seated at the table's near side
    bill(TB.x + 1.85, TB.y + 1.35, (gg) => { gg.translate(0, -.42); drawSeated(gg, { top: TOPS[0], hairLong: true }, {}); gg.fillStyle = '#6E5640'; gg.fillRect(-.24, -.5, .48, .5); }, 1.6, .5);
    iso.flush();
  }

  function shotAnimals(g, t) {
    const u = eio(seg(t, SC.animals + .1, SC.scrape - .2)); const aw = [w(4, 'sea'), w(4, 'walrus'), w(4, 'bear')]; let cyA = AN.y + .2; aw.forEach((tw) => { cyA -= 2.4 * eio(seg(t, tw - .45, tw - .05)); }); setCam(AN.x + .4, cyA, .7, 240, 860);
    ground(g, t);
    iso.items = [];
    const ws = [w(4, 'seal'), w(4, 'sea'), w(4, 'walrus'), w(4, 'bear')], kinds = ['seal', 'lion', 'walrus', 'bear'];
    kinds.forEach((kd, i) => { const ay = AN.y - i * 2.4, ax = AN.x + (i % 2 ? .5 : -.3), ap = ss(seg(t, ws[i] - .35, ws[i] + .05));
      // rock
      iso.prism([[ax - .9, ay - .6], [ax + .7, ay - .8], [ax + 1.0, ay + .5], [ax - .6, ay + .8]], 0, .2, tri('#B9AE97'));
      bill(ax, ay, (gg) => { gg.translate(0, -.2 + (1 - ap) * .3); gg.scale(lerp(.82, 1, ap), lerp(.82, 1, ap)); animal(gg, kd, t + i, lerp(.35, 1, ap)); }, 2, .5);
    });
    iso.flush();
  }

  function shotScrape(g, t) {
    const u = seg(t, SC.scrape, SC.rack); setCam(CT.x + .5, CT.y + .05 - .2 * u, .82, 600 + 40 * u, 860);
    ground(g, t, { noSea: true });
    tableTop(CT.x - .4, CT.y - 1.6, 1.6, 3.2);
    const sy = lerp(CT.y + .4, CT.y - .45, ss(seg(t, w(5, 'scraped') - .1, SC.rack - .1)));
    // the gut: dull and lumpy ahead of the scraper, clean and pale behind it
    tube(CT.x + .5, CT.y - 1.2, sy, .8, .06, '#B99470');
    tube(CT.x + .5, sy, CT.y + 1.3, .8, .055, P.gutLt);
    const g2 = iso.g, k = iso.cam.k, p = iso.P(CT.x + .5, sy, .9);
    // flecks flicked off
    for (let i = 0; i < 8; i++) { const ph = (t * 2.3 + R(i)) % 1; g2.fillStyle = css('#9C7C55', .8 * (1 - ph)); g2.beginPath(); g2.arc(p[0] + (R(i * 3) - .2) * .3 * k * ph, p[1] - .2 * k * ph + .3 * k * ph * ph, .012 * k, 0, TAU); g2.fill(); }
    // the scraper (a bone handle, a curved blade) pushed along the gut
    g2.save(); g2.translate(p[0], p[1] - .02 * k + .01 * k * Math.sin(t * 14)); g2.scale(k, k); g2.rotate(-.5);
    g2.fillStyle = '#ECE3CF'; g2.beginPath(); g2.roundRect(-.03, -.32, .06, .2, .02); g2.fill();
    g2.fillStyle = '#8E969A'; g2.beginPath(); g2.moveTo(-.11, -.12); g2.lineTo(.11, -.12); g2.quadraticCurveTo(.1, .03, 0, .04); g2.quadraticCurveTo(-.1, .03, -.11, -.12); g2.fill(); g2.restore();
  }

  function shotRack(g, t) {
    const u = eio(seg(t, w(6, 'hung') - .2, SC.slice - .1));
    camLerp([RK.x + .3, RK.y - 1.6, 1.5, 330, 820], [RK.x + 1.0, RK.y - 1.0, 1.2, 205, 820], u);
    ground(g, t, { noSea: true }); floor(g, t, 'bal');
    iso.items = [];
    const y0 = RK.y + 1, y1 = RK.y - 4.6;
    iso.box(RK.x - .07, y0 - .07, 0, .14, .14, 2.3, tri(P.wood)); iso.box(RK.x - .07, y1 - .07, 0, .14, .14, 2.3, tri(P.wood));
    iso.add(RK.x + (y0 + y1) / 2 + 2, () => { iso.line3([[RK.x, y0, 2.25], [RK.x, y1, 2.25]], P.woodDk, .05, { world: true, now: true });
      // five tubes hanging in loops, inflating from one end like long balloons
      for (let j = 0; j < 5; j++) { const a0 = lerp(y0 - .3, y1 + .3, j / 5), a1 = a0 - .95, inf = seg(t, w(6, 'blew') - .3 + j * .22, w(6, 'balloons') + .6 + j * .2), sway = .12 * Math.sin(t * 1.3 + j);
        const N = 14, pts = []; for (let i = 0; i <= N; i++) { const q = i / N; pts.push([RK.x + sway * Math.sin(Math.PI * q), lerp(a0, a1, q), 2.22 - 1.05 * Math.sin(Math.PI * q)]); }
        for (let i = 0; i < N; i++) { const q = (i + .5) / N, r = lerp(.012, .055, clamp(inf * 1.6 - q * .6)), sc = [iso.L(...pts[i]), iso.L(...pts[i + 1])], k = iso.cam.k;
          const g2 = iso.g; g2.lineCap = 'round';
          g2.strokeStyle = P.gutDk; g2.lineWidth = 2 * r * k; g2.beginPath(); g2.moveTo(sc[0][0], sc[0][1]); g2.lineTo(sc[1][0], sc[1][1]); g2.stroke();
          g2.strokeStyle = P.gut; g2.lineWidth = 1.5 * r * k; g2.beginPath(); g2.moveTo(sc[0][0] - .2 * r * k, sc[0][1] - .3 * r * k); g2.lineTo(sc[1][0] - .2 * r * k, sc[1][1] - .3 * r * k); g2.stroke();
          g2.strokeStyle = P.gutLt; g2.lineWidth = .5 * r * k; g2.beginPath(); g2.moveTo(sc[0][0] - .4 * r * k, sc[0][1] - .6 * r * k); g2.lineTo(sc[1][0] - .4 * r * k, sc[1][1] - .6 * r * k); g2.stroke(); }
      } });
    // a woman blowing up the next one (back view), the tube rising from her
    bill(RK.x + 1.3, RK.y + 1.8, (gg) => drawPerson(gg, { h: 1.62, top: TOPS[1], legs: LEGS[2], hairLong: true }, {}), 2, .5);
    iso.flush();
  }

  function shotSlice(g, t) {
    const u = seg(t, SC.slice, SC.sew); setCam(CT.x + .5, CT.y + .05 - .3 * u, .82, 620, 860);
    ground(g, t, { noSea: true });
    tableTop(CT.x - .4, CT.y - 1.6, 1.6, 3.2);
    const ky = lerp(CT.y + .45, CT.y - .55, ss(seg(t, w(7, 'sliced') - .25, SC.sew - .15)));
    // behind the knife the tube lies opened as a flat strip; ahead of it, still a tube
    strip(CT.x + .5 - .19, CT.x + .5 + .19, ky, CT.y + 1.4, .802, P.gut);
    const g2 = iso.g, k = iso.cam.k;
    g2.strokeStyle = P.gutLine; g2.lineWidth = .006 * k; for (const dx of [-.07, 0, .07]) { const a = iso.P(CT.x + .5 + dx, ky, .803), b = iso.P(CT.x + .5 + dx, CT.y + 1.4, .803); g2.beginPath(); g2.moveTo(a[0], a[1]); g2.lineTo(b[0], b[1]); g2.stroke(); }
    tube(CT.x + .5, CT.y - 1.3, ky, .8, .06, P.gut);
    // the cut line (accent) running ahead of the blade
    const a = iso.P(CT.x + .5, ky, .9 + .0), b = iso.P(CT.x + .5, ky - .25, .89); g2.strokeStyle = P.accent; g2.lineWidth = .012 * k; g2.setLineDash([.03 * k, .02 * k]); g2.beginPath(); g2.moveTo(a[0], a[1]); g2.lineTo(b[0], b[1]); g2.stroke(); g2.setLineDash([]);
    // the knife
    g2.save(); g2.translate(a[0], a[1]); g2.scale(k, k); g2.rotate(-.35 + .04 * Math.sin(t * 10));
    g2.fillStyle = '#9AA1A5'; g2.beginPath(); g2.moveTo(-.02, 0); g2.lineTo(.02, 0); g2.lineTo(.04, -.22); g2.lineTo(-.01, -.24); g2.closePath(); g2.fill();
    g2.fillStyle = '#5E4632'; g2.beginPath(); g2.roundRect(-.025, -.4, .07, .17, .02); g2.fill(); g2.restore();
  }

  function shotSew(g, t) {
    const u = seg(t, SC.sew, SC.seam); setCam(CT.x + .55, lerp(CT.y + .2, CT.y - .5, u), .82, 1150 + 60 * u, 860);
    ground(g, t, { noSea: true });
    tableTop(CT.x - .4, CT.y - 1.6, 1.6, 3.2);
    // two strips side by side, edges folded together at the seam (x = CT.x + .55)
    strip(CT.x + .27, CT.x + .57, CT.y - 1.3, CT.y + 1.3, .802, P.gut); strip(CT.x + .53, CT.x + .83, CT.y - 1.3, CT.y + 1.3, .803, P.gutLt);
    const g2 = iso.g, k = iso.cam.k, sx = CT.x + .55, ny = lerp(CT.y + .7, CT.y - .8, seg(t, w(8, 'sewed') - .2, SC.seam));
    // stitches already made (sinew)
    g2.strokeStyle = P.sinew; g2.lineWidth = .02 * k; g2.lineCap = 'round';
    for (let y = CT.y + .75; y > ny; y -= .09) { const a = iso.P(sx - .06, y, .804), b = iso.P(sx + .06, y - .05, .804); g2.beginPath(); g2.moveTo(a[0], a[1]); g2.lineTo(b[0], b[1]); g2.stroke(); }
    // the needle dipping in and out, trailing sinew
    const dip = .5 + .5 * Math.sin(t * 9), p = iso.P(sx, ny, .8 + .02 + .06 * dip);
    g2.strokeStyle = P.sinew; g2.lineWidth = .008 * k; g2.beginPath(); g2.moveTo(p[0] + .06 * k, p[1] - .12 * k); g2.quadraticCurveTo(p[0] + .25 * k, p[1] - .35 * k, p[0] + .5 * k, p[1] - .4 * k); g2.stroke();
    g2.strokeStyle = '#E3E1DA'; g2.lineWidth = .02 * k; g2.beginPath(); g2.moveTo(p[0], p[1]); g2.lineTo(p[0] + .12 * k, p[1] - .26 * k); g2.stroke();
  }

  // macro of the seam: needle holes around the sinew; water lands; the sinew swells and the holes close
  function shotSeam(g, t, S) {
    const close = S === 'seam' ? 1 : 1.9, u = seg(t, S === 'seam' ? SC.seam : SC.hole, S === 'seam' ? SC.hole : SC.rain);
    const k = (S === 'seam' ? 900 : 1700) * (1 + .05 * u), cx = 0, cy = 0;
    g.fillStyle = P.gut; g.fillRect(0, 0, W, HH);
    const swell = ss(seg(t, w(9, 'swells') - .15, w(10, 'shut') + .1)), wet = ss(seg(t, w(9, 'wet') - .6, w(9, 'wet')));
    g.save(); g.translate(W / 2, 860 + 60 * u); g.scale(k / 1000, k / 1000); g.rotate(-.12);
    // the two strips: overlap band down the middle, faint strip texture
    g.fillStyle = P.gutLt; g.fillRect(-2000, -2000, 2000, 4000); g.fillStyle = P.gut; g.fillRect(0, -2000, 2000, 4000);
    g.fillStyle = css(P.gutDk, .5); g.fillRect(-60, -2000, 120, 4000);
    g.strokeStyle = css(P.gutLine, .35); g.lineWidth = 3; for (let i = -12; i < 12; i++) { g.beginPath(); g.moveTo(i * 90 + 30, -2000); g.bezierCurveTo(i * 90 + 50, -600, i * 90 + 10, 600, i * 90 + 30, 2000); g.stroke(); }
    // stitches: a hole each side of the seam, sinew across the top
    for (let j = -6; j <= 6; j++) { const y = j * 170 + 40, sw = lerp(14, 34, swell), hr = lerp(28, 0, swell);
      for (const sx of [-95, 95]) { if (hr > .5) { g.fillStyle = '#5A4632'; g.beginPath(); g.ellipse(sx, y + (sx > 0 ? 60 : 0), hr + 6, hr * .8 + 6, 0, 0, TAU); g.fill(); } }
      g.strokeStyle = css(mix(P.sinew, P.ochre, swell * .9)); g.lineWidth = sw; g.lineCap = 'round'; g.beginPath(); g.moveTo(-95, y); g.lineTo(95, y + 60); g.stroke();
      g.strokeStyle = css('#FFFFFF', .25); g.lineWidth = sw * .3; g.beginPath(); g.moveTo(-95, y - sw * .2); g.lineTo(95, y + 60 - sw * .2); g.stroke(); }
    // water drops landing and spreading
    for (let i = 0; i < 10; i++) { const t0 = w(9, 'gets') - .5 + i * .32 + R(i) * .2, ph = seg(t, t0, t0 + .5), x = (R(i * 3) - .5) * 700, y = (R(i * 5) - .5) * 1100;
      if (t < t0 - .3) continue; const fall = seg(t, t0 - .3, t0);
      if (fall < 1) { g.fillStyle = css(P.drop, .85); g.beginPath(); g.ellipse(x - 60 * (1 - fall), y - 500 * (1 - fall), 20, 30, 0, 0, TAU); g.fill(); }
      else { g.fillStyle = css(mix(P.drop, P.gutLt, .3), .35); g.beginPath(); g.ellipse(x, y, 30 + 50 * ph, 22 + 36 * ph, .2, 0, TAU); g.fill(); g.fillStyle = css('#FFFFFF', .35); g.beginPath(); g.ellipse(x - 14, y - 10, 8 + 8 * ph, 5 + 4 * ph, .2, 0, TAU); g.fill(); } }
    g.restore();
    // a small label on the macro: SEALED once shut
    if (t > w(10, 'shut') - .1) { const a = ss(seg(t, w(10, 'shut') - .1, w(10, 'shut') + .25)); g.save(); g.globalAlpha = a; g.font = '700 120px Newsreader'; g.textAlign = 'center'; g.fillStyle = 'rgba(250,245,236,.92)'; g.beginPath(); g.roundRect(W / 2 - 220, 250, 440, 160, 18); g.fill(); g.fillStyle = P.accent; g.fillText('sealed', W / 2, 370); g.restore(); }
  }

  function shotRainVapor(g, t, S) {
    const X = A.x + .6, Y = A.y + .6;
    if (S === 'rain') { const u = seg(t, SC.rain, SC.vapor); setCam(X - .05, Y, .95, 680 + 40 * u, 820); }
    else { const u = seg(t, SC.vapor, SC.two); setCam(X, Y + .02, 1.25, 860 + 50 * u, 820); }
    ground(g, t);
    floor(g, t, 'sweat');
    iso.items = []; bill(X, Y, (gg) => parkaPerson(gg, { h: 1.72, rip: t * 2, wet: 1, tt: t, breath: Math.sin(t * 2.2) }), 2.4); iso.flush();
    const k = iso.cam.k, top = iso.P(X, Y, 0); // feet
    const shY = top[1] - 1.41 * k;
    // sweat beads under the gut (warm dots), then vapor rising out through it
    const sa = ss(seg(t, w(11, 'sweat') - .2, w(11, 'sweat') + .3));
    if (sa > 0) for (let i = 0; i < 14; i++) { const x = top[0] + (R(i) - .5) * .36 * k, y = top[1] - (.7 + R(i * 2) * .6) * k; g.fillStyle = css(P.seaLt, .55 * sa * (.6 + .4 * Math.sin(t * 3 + i))); g.beginPath(); g.arc(x, y, .012 * k, 0, TAU); g.fill(); }
    vapor(g, top[0], shY + .05 * k, k, t, ss(seg(t, w(12, 'escapes') - .2, w(12, 'vapor'))), .5);
    vapor(g, top[0], top[1] - 1.1 * k, k, t + .5, ss(seg(t, w(12, 'vapor'), w(12, 'gut'))) * .8, .45);
    rain(g, t, 1, 130);
  }

  function shotTwo(g, t) {
    const u = seg(t, SC.two, SC.tie); setCam(A.x + .9, A.y + .9, .95, 520 + 30 * u, 800);
    ground(g, t);
    const L1 = [A.x + .9 - .33, A.y + .9 + .33], L2 = [A.x + .9 + .33, A.y + .9 - .33];
    iso.items = [];
    bill(L1[0], L1[1], (gg) => parkaPerson(gg, { h: 1.72, rip: t * 2, wet: 1, tt: t, breath: Math.sin(t * 2.1) }), 2.4);
    bill(L2[0], L2[1], (gg) => jacketPerson(gg, { h: 1.76, breath: Math.sin(t * 2.1 + 1) }), 2.4);
    iso.flush();
    const k = iso.cam.k, va = ss(seg(t, SC.two - .1, SC.two + .4));
    for (const Lp of [L1, L2]) { const p = iso.P(Lp[0], Lp[1], 0); vapor(g, p[0], p[1] - 1.42 * k, k, t + Lp[0], va, .45); }
    rain(g, t, .8, 100);
  }

  function shotTie(g, t, S) {
    const kx = SEA.x - 3, ky = SEA.y - 30 - .25 * (t - SC.tie);
    if (S === 'tie') setCam(kx + .1, ky + .05, .62, 820, 930);
    else { const u = eio(seg(t, SC.wave, SC.wave + .8)); camLerp([kx + .1, ky + .05, .62, 820, 930], [kx + .2, ky + .2, .5, 330, 900], u); }
    seaOnly(g, t);
    const tie = eo(seg(t, w(14, 'tied') - .15, w(14, 'opening') + .3)), wet = seg(t, w(15, 'became') - .5, w(15, 'unit') + .5);
    iso.items = []; kayak(kx, ky, t, { phase: S === 'tie' ? .3 + .05 * Math.sin(t * 2) : t * 3, tie, wet }); iso.flush();
    // a wave rising over the bow just before "sealed"
    if (S === 'wave') { spray(g, kx, ky + 1.0, t, w(15, 'became') - .45, 40);
      const p = eo(seg(t, w(15, 'one') - .1, w(15, 'one') + .7)); if (p > 0) { const c = iso.P(kx, ky, .4), k = iso.cam.k;
        g.save(); g.strokeStyle = P.accent; g.lineWidth = .025 * k; g.setLineDash([.08 * k, .05 * k]); g.beginPath(); g.ellipse(c[0], c[1] - .25 * k, 1.05 * k * p, .9 * k * p, -.52, 0, TAU); g.stroke(); g.restore(); } }
  }

  function shotScale(g, t, S) {
    if (S === 'scale') { const u = seg(t, SC.scale, SC.scale2); setCam(SCL.x + .3, SCL.y + .3, 1.0, 400 + 20 * u, 800); }
    else { const u = seg(t, SC.scale2, SC.months); setCam(SCL.x + .05, SCL.y + .05, 1.25, 470 + 20 * u, 800); }
    ground(g, t, { noSea: true }); floor(g, t, 'g85');
    iso.items = [];
    iso.box(SCL.x - .1, SCL.y - .1, 0, .2, .2, 1.55, tri(P.wood));
    iso.box(SCL.x - .35, SCL.y - .35, 0, .7, .7, .08, tri(P.woodDk));
    const tilt = .16 * ss(seg(t, w(17, 'lighter') - .2, w(17, 'cards'))) + .015 * Math.sin(t * 2.3);
    bill(SCL.x, SCL.y, (gg) => {
      gg.translate(0, -1.6); gg.fillStyle = P.woodDk; gg.beginPath(); gg.arc(0, 0, .05, 0, TAU); gg.fill();
      gg.save(); gg.rotate(tilt); gg.fillStyle = P.wood; gg.fillRect(-.85, -.03, 1.7, .06); gg.restore();
      for (const s of [-1, 1]) { const ex = s * .8 * Math.cos(tilt), ey = s * .8 * Math.sin(tilt);
        gg.strokeStyle = '#6E5236'; gg.lineWidth = .012; gg.beginPath(); gg.moveTo(ex, ey); gg.lineTo(ex - .2, ey + .45); gg.moveTo(ex, ey); gg.lineTo(ex + .2, ey + .45); gg.stroke();
        gg.fillStyle = '#A8865C'; gg.beginPath(); gg.ellipse(ex, ey + .47, .26, .06, 0, 0, TAU); gg.fill();
        if (s < 0) { // the folded gut parka (85 g)
          gg.fillStyle = P.gut; gg.beginPath(); gg.roundRect(ex - .2, ey + .27, .4, .19, .03); gg.fill(); gg.strokeStyle = P.gutLine; gg.lineWidth = .008; for (let i = 1; i < 4; i++) { gg.beginPath(); gg.moveTo(ex - .2, ey + .27 + i * .048); gg.lineTo(ex + .2, ey + .27 + i * .048); gg.stroke(); }
          gg.fillStyle = P.hem; gg.fillRect(ex - .2, ey + .43, .4, .03); }
        else { // a deck of cards
          gg.fillStyle = '#F4EFE4'; gg.fillRect(ex - .09, ey + .33, .18, .13); gg.fillStyle = '#9C3B2E'; gg.fillRect(ex - .08, ey + .335, .16, .1); gg.strokeStyle = '#F4EFE4'; gg.lineWidth = .008; gg.strokeRect(ex - .06, ey + .35, .12, .065); }
      }
    }, 2.2, .5);
    iso.flush();
  }

  function shotMonths(g, t) {
    const u = seg(t, SC.months, SC.end); setCam(SM.x + 1.4, SM.y + .2 - .2 * u, .6, 300 + 20 * u, 820);
    ground(g, t, { noSea: true });
    // six moons on the ground, lighting one by one (order lighting)
    for (let i = 0; i < 6; i++) { const li = ss(seg(t, w(18, 'six') - .25 + i * .2, w(18, 'six') + i * .2)), cx = SM.x + 1.5, cy = SM.y + 1.2 - i * .55, k = iso.cam.k, p = iso.P(cx, cy, 0);
      g.save(); g.translate(p[0], p[1]); g.scale(1, .58); g.fillStyle = css(mix('#DCD1BE', P.accent, li)); g.beginPath(); g.arc(0, 0, .2 * k, 0, TAU); g.fill();
      g.fillStyle = P.beach; g.beginPath(); g.arc(.08 * k, -.04 * k, .17 * k, 0, TAU); g.fill(); g.restore(); }
    floor(g, t, 'mon');
    iso.items = [];
    iso.box(SM.x - .2, SM.y - 1.1, 0, 1.2, 2.2, .78, tri(P.table));
    iso.add(SM.x + SM.y + 1.5, () => onPlane(iso.g, SM.x - .05, SM.y + .95, .78, 'xy', (q) => { q.fillStyle = P.gut; q.fillRect(0, 0, 1.6, .9); q.strokeStyle = P.gutLine; q.lineWidth = .012; for (let i = 1; i < 8; i++) { q.beginPath(); q.moveTo(i * .2, 0); q.lineTo(i * .2, .9); q.stroke(); } }));
    bill(SM.x + 1.25, SM.y + .1, (gg) => { gg.translate(0, -.42 + .006 * Math.sin(t * 2)); drawSeated(gg, { top: TOPS[2], hairLong: true }, {}); gg.fillStyle = '#6E5640'; gg.fillRect(-.24, -.5, .48, .5); }, 1.6, .5);
    iso.flush();
  }

  function explainer(ctx, Wd, Hd, t) {
    ensurePL(); NOW = t; iso.g = ctx; iso.desat = 0; iso.keep = false; iso.alpha = 1;
    const g = ctx, S = shotOf(t);
    if (S === 'hook' || S === 'camp' || S === 'end') shotHookEnd(g, t, S);
    else if (S === 'sea' || S === 'spray') shotSea(g, t, S);
    else if (S === 'table') shotTable(g, t);
    else if (S === 'animals') shotAnimals(g, t);
    else if (S === 'scrape') shotScrape(g, t);
    else if (S === 'rack') shotRack(g, t);
    else if (S === 'slice') shotSlice(g, t);
    else if (S === 'sew') shotSew(g, t);
    else if (S === 'seam' || S === 'hole') shotSeam(g, t, S);
    else if (S === 'rain' || S === 'vapor') shotRainVapor(g, t, S);
    else if (S === 'two') shotTwo(g, t);
    else if (S === 'tie' || S === 'wave') shotTie(g, t, S);
    else if (S === 'scale' || S === 'scale2') shotScale(g, t, S);
    else if (S === 'months') shotMonths(g, t);
    captions(g, t);
  }

  // ---------- sound: rain and sea beds, real-world actions, a vibraphone note per landing word ----------
  function scoreSound(k) {
    const vib = (at, f, gn = .05) => k.tone(at, { f, dur: 1.1, gain: gn, verb: .35, minor: true });
    const notes = ['D5', 'F5', 'A5', 'C6', 'D6'];
    Object.keys(PH).forEach((id, pi) => { const L0 = PL[id]; if (!L0 || !L0.length || L0[0].tc < 0) return; vib(L0[0].tc, notes[pi % notes.length], .06); if (L0.some((c) => c.col === P.accent)) k.play('ding', L0[0].tc + .05, { f: 'A6', gain: .14, minor: true }); });
    // rain: hiss on the hook, the rain shots and the end
    const rainAt = (t0, t1, gn = .2) => k.noise(t0, { dur: t1 - t0, filter: 'bandpass', f: 3200, q: .7, gain: gn, a: .15, hold: t1 - t0 - .3, minor: true });
    rainAt(0, 4.0, .22); rainAt(SC.rain, SC.tie, .2); rainAt(SC.end, DURATION, .2);
    for (let tt = .1; tt < 2.8; tt += .19) k.play('tick', tt, { f: 2600 + (tt * 900 % 1200), gain: .35, minor: true }); // drops pattering on the gut
    // sea: low swells under the kayak shots
    const sea = (t0, t1) => k.noise(t0, { dur: t1 - t0, filter: 'lowpass', f: 650, gain: .3, a: .3, hold: t1 - t0 - .6, minor: true });
    sea(SC.sea, SC.table); sea(SC.tie, SC.scale);
    // paddle strokes and spray hits
    for (let tt = SC.sea + .2; tt < SC.table; tt += .75) k.noise(tt, { dur: .35, filter: 'bandpass', f: 900, q: 1.2, gain: .35, minor: true });
    [SC.sea + .5, w(2, 'freezing') - .2, SC.spray + 1.3, w(15, 'became') - .45].forEach((tt) => { k.noise(tt, { dur: .6, filter: 'highpass', f: 1800, gain: .5 }); k.play('thud', tt, { gain: .35 }); });
    // cuts: a soft air whoosh
    CUTS.forEach((c) => k.play('whoosh', c - .18, { dur: .45, gain: .18, top: 1500, minor: true }));
    // animals arriving: a soft low tock each
    ['seal', 'sea', 'walrus', 'bear'].forEach((wd, i) => k.play('tock', w(4, wd) - .1, { f: 260 - i * 30, gain: .5 }));
    // scraping strokes
    for (let tt = w(5, 'scraped') - .05; tt < SC.rack - .1; tt += .2) k.noise(tt, { dur: .15, filter: 'bandpass', f: 1500, q: 2, gain: .4, minor: true });
    // breath into the tube, then the rack creak
    k.noise(w(6, 'blew') - .1, { dur: 1.2, filter: 'bandpass', f: 500, q: .8, gain: .35, a: .2 });
    k.play('tock', w(6, 'hung'), { f: 180, gain: .45 });
    // knife slicing
    k.play('swish', w(7, 'sliced') - .1, { gain: .5 }); k.noise(w(7, 'sliced'), { dur: 1.0, filter: 'highpass', f: 2500, gain: .25, a: .05 });
    // needle stitches
    for (let tt = w(8, 'sewed') - .1; tt < SC.seam; tt += 1 / 1.43) k.play('tick', tt, { f: 4800, gain: .45 });
    // drops on the seam, then the swell and the seal
    for (let i = 0; i < 10; i++) k.play('blip', w(9, 'gets') - .5 + i * .32 + R(i) * .2, { f: i % 2 ? 'A6' : 'E6', type: 'sine', gain: .3, minor: true });
    k.tone(w(9, 'swells') - .05, { f: [[0, 196], [1.6, 262]], type: 'triangle', dur: 1.8, gain: .07, verb: .3 });
    k.play('success', w(10, 'shut') - .02, { f: 'D5', gain: .3 });
    // vapor: a soft rising air
    k.noise(w(12, 'escapes') - .1, { dur: 2.0, filter: 'bandpass', f: 1200, q: .6, gain: .2, a: .5 });
    // drawstring pulled tight; the wave
    k.play('swish', w(14, 'tied') - .05, { gain: .4 }); k.play('tock', w(14, 'opening') + .2, { f: 420, gain: .4 });
    k.play('impact', w(15, 'one') - .05, { gain: .35 });
    // the balance: wood clack and settle
    k.play('tock', w(17, 'cards') - .1, { f: 330, gain: .55 }); k.play('tock', w(17, 'cards') + .15, { f: 300, gain: .3 });
    // the six months: one soft note per moon
    for (let i = 0; i < 6; i++) vib(w(18, 'six') - .1 + i * .2, notes[i % 5], .05);
    k.tone(w(19, 'trade'), { f: 'D4', dur: 2.0, gain: .06, verb: .4 });
  }

  window.BEATS = BEATS; window.DURATION = DURATION; window.explainer = explainer; window.scoreSound = scoreSound;
  window.VIDEO_W = W; window.VIDEO_H = HH;
})();
