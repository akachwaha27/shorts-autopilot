// ===== Isometric Infographic (Lemo-Opuscar style; city-afternoon palette: warm paper-grey ground, terracotta brick tower,
// teal glass, mint vet clinic, coral injury bars, mustard speed/arrows; the cat's blue-grey tabby is the one reserved hue;
// flat three-tone faces, no neon), vertical 1080x1920: "How do cats always land on their feet?"
// Facts: righting reflex: the cat bends in the middle, tucks the front legs so the front half turns up to ~90 deg while the
// stretched rear half turns as little as ~10 deg the other way, then reverses; no functional collarbone; reflex appears at
// 3-4 weeks, perfected by 6-9 weeks (Wikipedia: Cat righting reflex; Scientific American "Why do cats land on their feet?
// Physics explains"). Whitney & Mehlhaff 1987 (JAVMA, PubMed 3692980): 132 cats brought to the Animal Medical Center, New
// York, after falling from buildings; 90% of treated cats survived; injuries per cat rose up to ~7 stories then fell; the
// authors suggested terminal velocity (~60 mph / 97 km/h) is reached after ~5 stories and the cat relaxes and spreads out;
// critics point to survivorship bias (cats that died were not brought in); a later study (Vnuk 2004, 119 cats) found worse
// injuries from higher falls. Drawn with the Lemo-Opuscar iso-infographic engine (window.LEMO). Original cat rig, boards,
// story, layout and timing. Unattended run: no storyboard step.
(function () {
  const W = 1080, HH = 1920;
  const L = window.LEMO;
  const { Iso, tri, clamp, lerp, eo, eio, back, mix, hex, C30, TAU } = L;
  try { ['600 100px "Jost"', '500 48px "Jost"'].forEach((f) => document.fonts.load(f, 'AaZz09?/%,.')); } catch (e) { /* render anyway */ }

  const P = [{"s": 0.25, "e": 2.88, "text": "Why does your cat always land on its feet?", "words": [["why", 0.25], ["does", 0.49], ["your", 0.81], ["cat", 1.13], ["always", 1.36], ["land", 1.84], ["on", 2.16], ["its", 2.32], ["feet", 2.56]]}, {"s": 3.52, "e": 7.74, "text": "A study of 132 falling cats got weird.", "words": [["a", 3.52], ["study", 3.67], ["of", 4.37], ["132", 4.65], ["falling", 5.07], ["cats", 6.06], ["got", 6.62], ["weird", 7.04]]}, {"s": 8.25, "e": 10.48, "text": "In midair, there's nothing to push against.", "words": [["in", 8.25], ["midair", 8.38], ["theres", 8.77], ["nothing", 9.17], ["to", 9.63], ["push", 9.76], ["against", 10.02]]}, {"s": 10.83, "e": 12.52, "text": "Try it, and you'd just flail.", "words": [["try", 10.83], ["it", 11.07], ["and", 11.23], ["youd", 11.47], ["just", 11.79], ["flail", 12.12]]}, {"s": 12.61, "e": 16.16, "text": "So the cat bends in the middle, like two cats glued together.", "words": [["so", 12.61], ["the", 12.75], ["cat", 12.98], ["bends", 13.2], ["in", 13.57], ["the", 13.71], ["middle", 13.94], ["like", 14.38], ["two", 14.68], ["cats", 14.9], ["glued", 15.19], ["together", 15.56]]}, {"s": 16.59, "e": 19.44, "text": "Front legs tuck in, so the front half spins fast.", "words": [["front", 16.59], ["legs", 16.97], ["tuck", 17.27], ["in", 17.57], ["so", 17.72], ["the", 17.87], ["front", 18.09], ["half", 18.47], ["spins", 18.77], ["fast", 19.14]]}, {"s": 19.57, "e": 22.84, "text": "Back legs stretch out, so the back half barely turns.", "words": [["back", 19.57], ["legs", 19.88], ["stretch", 20.19], ["out", 20.74], ["so", 20.97], ["the", 21.13], ["back", 21.36], ["half", 21.67], ["barely", 21.98], ["turns", 22.45]]}, {"s": 23.01, "e": 25.08, "text": "Then it swaps. Front out, back in.", "words": [["then", 23.01], ["it", 23.34], ["swaps", 23.5], ["front", 23.92], ["out", 24.33], ["back", 24.58], ["in", 24.91]]}, {"s": 25.2, "e": 27.08, "text": "No push. Feet down.", "words": [["no", 25.2], ["push", 25.47], ["feet", 26.01], ["down", 26.54]]}, {"s": 27.95, "e": 32.92, "text": "A 1987 study tracked cats that fell from New York buildings.", "words": [["a", 27.95], ["1987", 28.05], ["study", 28.46], ["tracked", 28.97], ["cats", 29.68], ["that", 30.08], ["fell", 30.49], ["from", 30.9], ["new", 31.3], ["york", 31.61], ["buildings", 32.01]]}, {"s": 33.69, "e": 36.9, "text": "Injuries got worse up to seven floors... then better.", "words": [["injuries", 33.69], ["got", 34.32], ["worse", 34.55], ["up", 34.95], ["to", 35.1], ["seven", 35.26], ["floors", 35.65], ["then", 36.12], ["better", 36.43]]}, {"s": 37.31, "e": 41.83, "text": "Past five floors or so, it hits top speed, near sixty miles an hour.", "words": [["past", 37.31], ["five", 37.66], ["floors", 38.01], ["or", 38.53], ["so", 38.7], ["it", 38.88], ["hits", 39.05], ["top", 39.4], ["speed", 39.66], ["near", 40.09], ["sixty", 40.44], ["miles", 40.88], ["an", 41.31], ["hour", 41.49]]}, {"s": 42.3, "e": 46.84, "text": "Scientists think it relaxes and spreads out, like a furry parachute.", "words": [["scientists", 42.3], ["think", 43.11], ["it", 43.51], ["relaxes", 43.68], ["and", 44.24], ["spreads", 44.49], ["out", 45.06], ["like", 45.3], ["a", 45.63], ["furry", 45.71], ["parachute", 46.11]]}, {"s": 46.98, "e": 50.13, "text": "Or the worst-hurt cats just never reached a vet.", "words": [["or", 46.98], ["the", 47.15], ["worsthurt", 47.4], ["cats", 48.14], ["just", 48.47], ["never", 48.8], ["reached", 49.22], ["a", 49.8], ["vet", 49.88]]}, {"s": 50.32, "e": 54.88, "text": "So keep a screen on that window. Has your cat ever landed on its feet?", "words": [["so", 50.32], ["keep", 50.49], ["a", 50.83], ["screen", 50.91], ["on", 51.42], ["that", 51.59], ["window", 51.92], ["has", 52.43], ["your", 52.69], ["cat", 53.02], ["ever", 53.28], ["landed", 53.61], ["on", 54.12], ["its", 54.29], ["feet", 54.54]]}];
  const BEATS = P.map((p, i) => ({ id: 'p' + i, s: p.s, e: p.e, text: p.text }));
  const w = (i, word, n = 0) => { const xs = P[i].words.filter((q) => q[0] === word); if (!xs[n]) throw new Error('no word ' + word + ' in ' + i); return xs[n][1]; };
  const DURATION = +(P[P.length - 1].e + 1.0).toFixed(2);
  window.BEATS = BEATS; window.DURATION = DURATION;

  const ph = (t, a, b) => clamp((t - a) / (b - a));
  const EO = (t, a, b) => eo(ph(t, a, b));
  const EI = (t, a, b) => eio(ph(t, a, b));
  const pop = (t, a, d = 0.3) => (t <= a ? 0 : back(ph(t, a, a + d), 1.8));
  const rng = (s) => window.H.rng(s);
  const PI = Math.PI;

  // ---------- palette: one hue per meaning ----------
  const C = {
    ground: '#ECE7DE', ink: '#2B2F36', paper: '#FAF7F0',
    cat: '#7E8A97', catL: '#A3AEB9', catD: '#5B6672', stripe: '#424B56', white: '#F4F1EA', whiteD: '#D8D3C8', nose: '#D98C8C', eye: '#E3A73B',
    brick: '#C9866A', glass: '#5E8FA0', glassL: '#8DB6C3', frame: '#F2E9D8',
    vet: '#7FB7A4', coral: '#D9654B', mustard: '#E2B04A', mustardD: '#B98A2A', leaf: '#6F9E64', road: '#8D8A86', skin: '#C98B62', shirt: '#4F7CAC',
  };
  const T3 = {
    brick: tri(C.brick), brick2: tri('#BE7A5F'), roof: tri('#9C6550'), vet: tri(C.vet), coral: tri(C.coral), mustard: tri(C.mustard),
    soil: tri('#A77850'), stone: tri('#B8B2A6'), grass: tri('#9DBB7A'), leaf: tri(C.leaf), trunk: tri('#8A5B3A'), road: tri(C.road),
    plate: tri('#D9D2C4', 0.25, 0.18), cream: tri('#EFE6D3'), wall: tri('#E4DDD0', 0.22, 0.16), floor: tri('#C9A27A'), white: tri('#F2EFE8'),
  };

  // ---------- ground with a faint isometric dot lattice (cached) ----------
  let GROUND = null;
  function ground(g, col = C.ground) {
    if (!GROUND) { GROUND = document.createElement('canvas'); GROUND.width = W; GROUND.height = HH; const q = GROUND.getContext('2d');
      q.fillStyle = '#000'; for (let y = 0; y < HH + 60; y += 34) for (let x = (y / 34) % 2 ? 29 : 0; x < W + 60; x += 58.9) { q.beginPath(); q.arc(x, y, 2.2, 0, TAU); q.fill(); } }
    g.fillStyle = col; g.fillRect(-400, -400, W + 800, HH + 800); g.save(); g.globalAlpha = 0.09; g.drawImage(GROUND, 0, 0); g.restore();
  }

  // ---------- the cat: an original side-view rig drawn as two rolling cylinders (front + back half) ----------
  // local units: body ~2.1 long, facing +x. o: rf, rb (roll of the front/back half; 0 = feet down, PI = feet up),
  // tf, tb (legs: 1 = tucked, 0 = normal, -1 = stretched), bend (rad), spread (0..1 legs splayed flat), t (time), blink,
  // wide (eyes wide 0..1), calm (half-closed 0..1), paddle (paw wiggle 0..1), sit (0..1 sitting pose, only when upright)
  const norm = (a) => { a %= TAU; if (a > PI) a -= TAU; if (a < -PI) a += TAU; return a; };
  function visBand(phi, half) { // visible part (sin a > 0) of the angle band [phi-half, phi+half] -> [ymin, ymax] as cos values
    let best = null;
    for (const k of [-1, 0, 1]) { const a0 = phi - half + k * TAU, a1 = phi + half + k * TAU; const lo = Math.max(a0, 0), hi = Math.min(a1, PI);
      if (hi > lo) { const y0 = Math.cos(hi), y1 = Math.cos(lo); best = best ? [Math.min(best[0], y0), Math.max(best[1], y1)] : [y0, y1]; } }
    return best;
  }
  function capsule(g, x0, x1, r) { g.beginPath(); g.moveTo(x0, -r); g.lineTo(x1, -r); g.arc(x1, 0, r, -PI / 2, PI / 2); g.lineTo(x0, r); g.arc(x0, 0, r, PI / 2, PI * 1.5); g.closePath(); }
  function halfBody(g, x0, x1, r, roll, front) {
    g.save(); capsule(g, x0, x1, r); g.fillStyle = C.cat; g.fill(); g.clip();
    g.fillStyle = C.catL; g.fillRect(x0 - r, -r, x1 - x0 + 2 * r, r * 0.62);
    g.fillStyle = C.catD; g.fillRect(x0 - r, r * 0.5, x1 - x0 + 2 * r, r * 0.6);
    // tabby stripes: rings on the dorsal side (angles roll+PI +- 1.25)
    const sb = visBand(roll + PI, 1.25);
    if (sb) { g.strokeStyle = C.stripe; g.lineCap = 'round'; const n = front ? 3 : 4;
      for (let i = 0; i < n; i++) { const xx = lerp(x0 + r * 0.2, x1 - r * 0.1, (i + 0.5) / n), wv = r * 0.16; g.lineWidth = r * 0.2;
        g.beginPath(); g.moveTo(xx - wv, sb[0] * r); g.quadraticCurveTo(xx + wv, (sb[0] + sb[1]) / 2 * r, xx - wv * 0.4, sb[1] * r); g.stroke(); } }
    // white belly: band at roll +- 0.95
    const bb = visBand(roll, 0.95);
    if (bb) { g.fillStyle = C.white; const bx0 = front ? x0 - r * 0.2 : x0 + r * 0.5, bx1 = front ? x1 + r * 0.6 : x1 + r;
      g.beginPath(); g.roundRect(bx0, bb[0] * r, bx1 - bx0, (bb[1] - bb[0]) * r, r * 0.35); g.fill(); }
    g.restore();
  }
  function leg(g, ax, ay, ex, ey, wdt, col, paw) {
    g.save(); g.strokeStyle = col; g.lineCap = 'round'; g.lineWidth = wdt; g.beginPath(); g.moveTo(ax, ay); g.lineTo(ex, ey); g.stroke();
    g.fillStyle = paw; g.beginPath(); g.ellipse(ex, ey, wdt * 0.62, wdt * 0.55, 0, 0, TAU); g.fill(); g.restore();
  }
  function cat(g, x, y, s, o = {}) {
    const t = o.t || 0, rf = o.rf ?? 0, rb = o.rb ?? 0, tf = o.tf || 0, tb = o.tb || 0, bend = o.bend || 0, spread = o.spread || 0, pad = o.paddle || 0;
    const sit = o.sit || 0;
    g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s * (o.flip ? -1 : 1), s * (o.sy || 1));
    const rF = 0.355, rB = 0.39;
    // halves as frames: back half rotated +bend/2 about the waist, front half -bend/2 (a V seen from the side)
    const fr = { a: -bend / 2 - sit * 0.55, roll: rf }, br = { a: bend / 2, roll: rb };
    const inF = (px, py) => { const c = Math.cos(fr.a), sn = Math.sin(fr.a); return [px * c - py * sn, px * sn + py * c]; };
    const inB = (px, py) => { const c = Math.cos(br.a), sn = Math.sin(br.a); return [px * c - py * sn, px * sn + py * c]; };
    // legs: two per half at roll +- 0.5; length and fold from tuck; splay when spread
    const legs = [];
    const mk = (half, xa, r, roll, tk, Ln, wig) => {
      for (const sd of [-1, 1]) {
        const a = roll + sd * 0.5, ca = Math.cos(a), sa = Math.sin(a);
        const len = Ln * (tk > 0 ? 1 - 0.6 * tk : 1 - 0.35 * tk) * (1 - 0.15 * spread);
        const fold = tk > 0 ? tk * 0.32 * (half === 'f' ? -1 : 1) : tk * 0.42 * (half === 'f' ? -1 : 1);
        const splay = spread * (half === 'f' ? 0.55 : -0.55) * (sd > 0 ? 1 : 0.8);
        const wg = Math.sin(t * 13 + sd * 1.7 + (half === 'f' ? 0 : 2)) * 0.07 * wig;
        let px = xa + fold + splay + wg, py = r * ca + len * ca * (1 - 0.6 * spread) + (spread * 0.12);
        if (sit > 0 && half === 'b') { px = lerp(px, xa + 0.15, sit); py = lerp(py, r * 0.95, sit); }
        const A = [xa, r * ca * 0.85];
        legs.push({ half, depth: sa, A, E: [px, py] });
      }
    };
    mk('f', 0.62, rF, rf, tf, 0.62, pad); mk('b', -0.7, rB, rb, tb, 0.66, pad);
    const drawLeg = (l, near) => { const tf_ = l.half === 'f' ? inF : inB; const A = tf_(...l.A), E = tf_(...l.E);
      leg(g, A[0], A[1], E[0], E[1], 0.15, near ? C.cat : C.catD, near ? C.white : C.whiteD); };
    // tail (behind): from the back end, dorsal side, swishing
    const tailBase = inB(-1.02, -0.22 * Math.cos(rb));
    const tw = Math.sin(t * 2.6) * 0.25 + (o.tailUp || 0);
    const tdir = inB(-0.55, -0.5 * Math.cos(rb) + tw * 0.4);
    g.save(); g.strokeStyle = C.catD; g.lineCap = 'round'; g.lineWidth = 0.13;
    g.beginPath(); g.moveTo(...tailBase); g.quadraticCurveTo(tailBase[0] + tdir[0] * 0.9, tailBase[1] + tdir[1] * 0.2, tailBase[0] + tdir[0] * 1.15 + tw * 0.2, tailBase[1] + tdir[1] * 1.3);
    g.stroke(); g.strokeStyle = C.stripe; g.lineWidth = 0.135; g.beginPath(); g.moveTo(tailBase[0] + tdir[0] * 1.05 + tw * 0.15, tailBase[1] + tdir[1] * 1.12); g.lineTo(tailBase[0] + tdir[0] * 1.15 + tw * 0.2, tailBase[1] + tdir[1] * 1.3); g.stroke(); g.restore();
    legs.filter((l) => l.depth < 0).forEach((l) => drawLeg(l, false));
    // bodies
    g.save(); g.rotate(br.a); halfBody(g, -0.95, -0.05, rB, rb, false); g.restore();
    g.save(); g.rotate(fr.a); halfBody(g, -0.12, 0.78, rF, rf, true); g.restore();
    // waist seam / glue (scene option)
    if (o.seam > 0) { g.save(); g.setLineDash([0.08, 0.07]); g.strokeStyle = C.ink; g.lineWidth = 0.035; g.globalAlpha = clamp(o.seam); g.beginPath(); g.moveTo(-0.06, -0.62); g.lineTo(-0.06, -0.62 + 1.24 * clamp(o.seam * 1.3)); g.stroke(); g.restore(); }
    if (o.glue > 0) { const k = back(clamp(o.glue), 1.8); g.save(); g.translate(-0.06, -0.35 * Math.cos(rf)); g.scale(k, k); g.fillStyle = C.mustard; g.beginPath(); g.ellipse(0, 0, 0.16, 0.22, 0, 0, TAU); g.fill();
      g.fillStyle = C.mustardD; g.beginPath(); g.ellipse(0.04, 0.24, 0.05, 0.09 + 0.03 * Math.sin(t * 3), 0, 0, TAU); g.fill(); g.fillStyle = '#F6DFA0'; g.beginPath(); g.ellipse(-0.05, -0.08, 0.05, 0.07, 0, 0, TAU); g.fill(); g.restore(); }
    legs.filter((l) => l.depth >= 0).forEach((l) => drawLeg(l, true));
    // head on the front half
    g.save(); g.rotate(fr.a);
    const hx = 1.02, hy = -0.12 * Math.cos(rf) - sit * 0.05, R = 0.34;
    const ear = (sd, near) => { const a = rf + PI + sd * 0.62, ca = Math.cos(a); const bx = hx + (sd > 0 ? -0.1 : 0.08), by = hy + R * 0.7 * ca;
      g.fillStyle = near ? C.cat : C.catD; g.beginPath(); g.moveTo(bx - 0.13, by); g.lineTo(bx + 0.12, by); g.lineTo(bx - 0.02, by + 0.34 * ca + 0.001); g.closePath(); g.fill();
      if (near) { g.fillStyle = C.nose; g.beginPath(); g.moveTo(bx - 0.06, by + 0.02 * ca); g.lineTo(bx + 0.06, by + 0.02 * ca); g.lineTo(bx - 0.015, by + 0.22 * ca); g.closePath(); g.fill(); } };
    const ea = [[-1, Math.sin(rf + PI - 0.62)], [1, Math.sin(rf + PI + 0.62)]];
    ea.filter((e) => e[1] < 0).forEach((e) => ear(e[0], false));
    g.fillStyle = C.cat; g.beginPath(); g.arc(hx, hy, R, 0, TAU); g.fill();
    g.save(); g.beginPath(); g.arc(hx, hy, R, 0, TAU); g.clip(); g.fillStyle = C.catL; g.fillRect(hx - R, hy - R, 2 * R, R * 0.55); g.fillStyle = C.catD; g.fillRect(hx - R, hy + R * 0.55, 2 * R, R * 0.5);
    // forehead stripes on the dorsal side
    const fb = visBand(rf + PI, 0.8); if (fb) { g.strokeStyle = C.stripe; g.lineWidth = 0.05; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const xx = hx - 0.1 + i * 0.09; g.beginPath(); g.moveTo(xx, hy + fb[0] * R * 0.95); g.lineTo(xx + 0.02, hy + (fb[0] * 0.55 + fb[1] * 0.45) * R); g.stroke(); } }
    // muzzle (ventral side, front)
    const mb = Math.cos(rf); g.fillStyle = C.white; g.beginPath(); g.ellipse(hx + R * 0.55, hy + R * 0.38 * mb, R * 0.48, R * 0.34, 0, 0, TAU); g.fill();
    g.restore();
    ea.filter((e) => e[1] >= 0).forEach((e) => ear(e[0], true));
    // eye on the near upper side
    let aE = rf + PI - 1.05; if (Math.sin(aE) < 0) aE = rf + PI + 1.05;
    { const ex = hx + R * 0.38, ey = hy + R * 0.42 * Math.cos(aE), bl = 1 - (o.blink || 0), wide = o.wide || 0, calm = o.calm || 0;
      const er = R * (0.2 + 0.07 * wide), eh = er * Math.max(0.08, bl * (1 - 0.6 * calm));
      g.fillStyle = C.eye; g.beginPath(); g.ellipse(ex, ey, er, eh, 0, 0, TAU); g.fill();
      if (bl > 0.4 && calm < 0.7) { g.fillStyle = '#20242A'; g.beginPath(); g.ellipse(ex + er * 0.15, ey, er * (0.28 + 0.25 * wide), eh * 0.92, 0, 0, TAU); g.fill();
        g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(ex - er * 0.2, ey - eh * 0.35, er * 0.22, 0, TAU); g.fill(); }
      if (calm > 0) { g.strokeStyle = C.stripe; g.lineWidth = 0.035; g.beginPath(); g.moveTo(ex - er, ey - eh * 0.2 * mb); g.lineTo(ex + er, ey - eh * 0.2 * mb); g.stroke(); } }
    // nose + mouth
    g.fillStyle = C.nose; const nx = hx + R * 0.98, ny = hy + R * 0.12 * mb; g.beginPath(); g.moveTo(nx, ny - 0.04 * mb); g.lineTo(nx + 0.05, ny + 0.02 * mb); g.lineTo(nx - 0.02, ny + 0.06 * mb); g.closePath(); g.fill();
    g.strokeStyle = C.stripe; g.lineWidth = 0.028; g.lineCap = 'round'; g.beginPath(); g.moveTo(nx - 0.01, ny + 0.06 * mb); g.quadraticCurveTo(nx - 0.04, ny + 0.17 * mb, nx - 0.13, ny + 0.14 * mb); g.stroke();
    if (o.mouthOpen > 0) { g.fillStyle = '#7A3B3B'; g.beginPath(); g.ellipse(nx - 0.08, ny + 0.17 * mb, 0.06, 0.05 * o.mouthOpen, 0, 0, TAU); g.fill(); }
    // whiskers
    g.strokeStyle = 'rgba(250,247,240,0.9)'; g.lineWidth = 0.018; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(nx - 0.08, ny + 0.06 * mb); g.lineTo(nx + 0.3, ny + (0.02 + i * 0.08) * mb + Math.sin(t * 2 + i) * 0.01); g.stroke(); }
    g.restore();
    g.restore();
  }
  const blinkAt = (t, seed = 0) => { const p = (t + seed) % 2.9; return p < 0.14 ? Math.sin(p / 0.14 * PI) : 0; };

  // ---------- small kit ----------
  const F600 = (s) => `600 ${s}px "Jost"`;
  function chipCube(g, cx, cy, s3, t3) {
    const top = [[cx, cy - s3], [cx + s3 * C30, cy - s3 * 0.5], [cx, cy], [cx - s3 * C30, cy - s3 * 0.5]], lf = [[cx - s3 * C30, cy - s3 * 0.5], [cx, cy], [cx, cy + s3], [cx - s3 * C30, cy + s3 * 0.5]], rt = [[cx, cy], [cx + s3 * C30, cy - s3 * 0.5], [cx + s3 * C30, cy + s3 * 0.5], [cx, cy + s3]];
    [[top, t3[0]], [lf, t3[1]], [rt, t3[2]]].forEach(([q, c]) => { g.beginPath(); q.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); g.fillStyle = c; g.fill(); });
  }
  function label(g, s, x, y, a, o = {}) { // map-label card: ink border, tiny iso cube chip, Jost caps
    if (a <= 0.01) return; const size = o.size || 60; g.save(); g.font = F600(size); g.letterSpacing = Math.round(size * 0.1) + 'px';
    const tw = g.measureText(s).width, chip = o.chip !== false ? size * 0.9 : 0, padX = size * 0.45, wd = tw + chip + padX * 2, h = size * 1.55;
    x = clamp(x, wd / 2 + 40, W - wd / 2 - 40); const k = back(clamp(a), 1.6);
    g.translate(x, y); g.rotate(o.rot || 0); g.scale(k, k);
    g.fillStyle = 'rgba(43,47,54,0.18)'; g.beginPath(); g.roundRect(-wd / 2 + 8, -h / 2 + 10, wd, h, 14); g.fill();
    g.fillStyle = o.bg || C.paper; g.beginPath(); g.roundRect(-wd / 2, -h / 2, wd, h, 14); g.fill(); g.lineWidth = 4; g.strokeStyle = C.ink; g.stroke();
    if (chip) chipCube(g, -wd / 2 + padX + chip * 0.42, 0, chip * 0.3, o.chipT || [C.catL, C.cat, C.catD]);
    g.fillStyle = o.col || C.ink; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(s, -wd / 2 + padX + chip, size * 0.06);
    g.restore();
  }
  function big(g, s, x, y, size, a, o = {}) { // huge halo headline
    if (a <= 0.01) return; g.save(); g.font = F600(size); g.letterSpacing = Math.round(size * (o.track ?? 0.06)) + 'px'; g.textAlign = o.align || 'center'; g.textBaseline = 'middle';
    let sc = 1; const tw = g.measureText(s).width; if (tw > W - 100) sc = (W - 100) / tw;
    g.translate(x, y); const k = (o.noPop ? 1 : back(clamp(a), 1.6)) * sc; g.scale(k, k); g.rotate(o.rot || 0); g.globalAlpha = o.alpha ?? 1;
    g.lineJoin = 'round'; g.lineWidth = size * 0.2; g.strokeStyle = o.halo || C.ink; g.strokeText(s, 0, 0); g.fillStyle = o.col || C.paper; g.fillText(s, 0, 0); g.restore();
  }
  function pin(g, x0, y0, x1, y1, a) { if (a <= 0) return; g.save(); g.strokeStyle = C.ink; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(lerp(x0, x1, eo(clamp(a))), lerp(y0, y1, eo(clamp(a)))); g.stroke();
    g.fillStyle = C.paper; g.beginPath(); g.arc(x0, y0, 11, 0, TAU); g.fill(); g.stroke(); g.fillStyle = C.ink; g.beginPath(); g.arc(x0, y0, 5, 0, TAU); g.fill(); g.restore(); }
  function stamp(g, s, x, y, a, o = {}) { if (a <= 0.01) return; const k = lerp(1.9, 1, eo(clamp(a * 1.6))), al = clamp(a * 3); g.save(); g.globalAlpha = al; g.translate(x, y); g.rotate(o.rot ?? -0.1); g.scale(k, k);
    g.font = F600(o.size || 92); g.letterSpacing = '6px'; g.textAlign = 'center'; g.textBaseline = 'middle'; const tw = g.measureText(s).width + 70, h = (o.size || 92) * 1.4;
    g.fillStyle = o.bg || C.coral; g.beginPath(); g.roundRect(-tw / 2, -h / 2, tw, h, 12); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 6; g.stroke(); g.fillStyle = C.paper; g.fillText(s, 0, 6); g.restore(); }
  function arcArrow(g, cx, cy, r, a0, a1, col, a, lw = 14) { // curved arrow drawn from a0 toward a1 by progress a
    if (a <= 0.01) return; const ae = lerp(a0, a1, eo(clamp(a))); g.save(); g.strokeStyle = C.ink; g.lineCap = 'round'; g.lineWidth = lw + 8; g.beginPath(); g.arc(cx, cy, r, Math.min(a0, ae), Math.max(a0, ae)); g.stroke();
    g.strokeStyle = col; g.lineWidth = lw; g.stroke();
    const dir = a1 > a0 ? 1 : -1, hx = cx + Math.cos(ae) * r, hy = cy + Math.sin(ae) * r, tx = -Math.sin(ae) * dir, ty = Math.cos(ae) * dir, nx = Math.cos(ae), ny = Math.sin(ae), hs = lw * 2.1;
    g.fillStyle = col; g.strokeStyle = C.ink; g.lineWidth = 4; g.beginPath(); g.moveTo(hx + tx * hs, hy + ty * hs); g.lineTo(hx + nx * hs * 0.8, hy + ny * hs * 0.8); g.lineTo(hx - nx * hs * 0.8, hy - ny * hs * 0.8); g.closePath(); g.fill(); g.stroke(); g.restore(); }
  function cam2(g, t, cx, cy, z, o = {}) { // screen-space camera: breathing drift, punches, handheld roll
    let k = z; (o.punch || []).forEach((p) => { k *= 1 + (o.pk || 0.12) * EO(t, p - 0.04, p + 0.1) * (1 - 0.8 * ph(t, p + 0.3, p + 1.1)); });
    const sh = (o.shake || []).reduce((acc, p) => acc + Math.max(0, 1 - Math.abs(t - p - 0.1) / 0.3), 0);
    g.translate(540 + Math.sin(t * 0.9) * 6 + Math.sin(t * 41) * 10 * sh, 960 + Math.cos(t * 0.7) * 6 + Math.cos(t * 37) * 10 * sh); g.rotate((o.roll || 0) + Math.sin(t * 0.6) * 0.006); g.scale(k, k); g.translate(-cx, -cy);
  }
  function isoCam(t, a, b, o) { const u = EI(t, a, b); let k = lerp(o.k0, o.k1 ?? o.k0 * 1.06, u);
    (o.punch || []).forEach((p) => { k *= 1 + (o.pk || 0.08) * EO(t, p - 0.04, p + 0.12) * (1 - 0.75 * ph(t, p + 0.3, p + 1.1)); });
    return { x: lerp(o.x, o.x1 ?? o.x, u) + Math.sin(t * 0.9) * 0.05, y: lerp(o.y, o.y1 ?? o.y, u) + Math.cos(t * 0.7) * 0.05, z: lerp(o.z, o.z1 ?? o.z, u), k }; }
  function speedLines(g, t, x0, x1, y0, y1, dir = -1, n = 18, seed = 3, col = 'rgba(43,47,54,0.16)') { const R = rng(seed); g.save(); g.strokeStyle = col; g.lineCap = 'round';
    for (let i = 0; i < n; i++) { const x = lerp(x0, x1, R()), l = 80 + R() * 220, sp = 900 + R() * 900, ph0 = R(); const span = y1 - y0 + l; let y = ((ph0 * span + t * sp) % span); y = dir < 0 ? y1 - y : y0 + y - l;
      g.lineWidth = 5 + R() * 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + l); g.stroke(); } g.restore(); }
  function shadowEll(g, x, y, rx, a = 0.18) { g.save(); g.fillStyle = `rgba(43,47,54,${a})`; g.beginPath(); g.ellipse(x, y, rx, rx * 0.28, 0, 0, TAU); g.fill(); g.restore(); }
  // a tiny cat-head icon (Isotype unit)
  function icon(g, x, y, s, col = C.cat, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
    if (o.dash) { g.setLineDash([0.12, 0.1]); g.strokeStyle = o.dash; g.lineWidth = 0.08; }
    const path = () => { g.beginPath(); g.moveTo(-0.5, 0.05); g.lineTo(-0.46, -0.62); g.lineTo(-0.18, -0.38); g.lineTo(0.18, -0.38); g.lineTo(0.46, -0.62); g.lineTo(0.5, 0.05); g.arc(0, 0.05, 0.5, 0, PI); g.closePath(); };
    path(); if (o.dash) { g.stroke(); g.restore(); return; }
    g.fillStyle = col; g.fill(); g.fillStyle = C.white; g.beginPath(); g.ellipse(0, 0.3, 0.26, 0.17, 0, 0, TAU); g.fill();
    g.fillStyle = '#20242A'; g.beginPath(); g.arc(-0.18, 0.02, 0.07, 0, TAU); g.arc(0.18, 0.02, 0.07, 0, TAU); g.fill(); g.restore(); }

  // ---------- iso world: board, tower, trees, clinic ----------
  function board(iso, x0, y0, x1, y1, top = T3.plate) { iso.add(-6000, () => { iso.boxNow(x0, y0, -1.4, x1 - x0, y1 - y0, 0.6, T3.stone); iso.boxNow(x0, y0, -0.8, x1 - x0, y1 - y0, 0.55, T3.soil); iso.boxNow(x0, y0, -0.25, x1 - x0, y1 - y0, 0.25, top); }, 0); }
  function road(iso, x0, y0, x1, y1) { iso.add(-5500, () => { iso.boxNow(x0, y0, 0, x1 - x0, y1 - y0, 0.02, T3.road); for (let x = x0 + 0.5; x < x1 - 0.6; x += 1.6) iso.boxNow(x, (y0 + y1) / 2 - 0.06, 0.02, 0.8, 0.12, 0.01, T3.white); }, 0); }
  function tree(iso, x, y, s = 1, t = 0) { iso.cyl(x, y, 0, 0.16 * s, 0.9 * s, T3.trunk); iso.sphere ? iso.sphere(x, y, 1.3 * s + Math.sin(t * 1.3 + x) * 0.03, 0.7 * s, T3.leaf) : iso.cone(x, y, 0.7 * s, 0.8 * s, 1.6 * s, T3.leaf); }
  // a tower of `n` floors; windows on the +y (left, lit) and +x (right, shade) faces; floor numbers beside the left face
  function tower(iso, x0, y0, n, o = {}) {
    const wd = o.w || 3.2, dp = o.d || 3.2, fh = 1;
    for (let f = 0; f < n; f++) {
      const z = f * fh, t3 = f % 2 ? T3.brick : T3.brick2;
      iso.add(x0 + wd / 2 + y0 + dp / 2 + z + 0.5, () => {
        iso.boxNow(x0, y0, z, wd, dp, fh, t3);
        const Y = y0 + dp + 0.005, X = x0 + wd + 0.005;
        for (let i = 0; i < 3; i++) { const u0 = x0 + 0.35 + i * 1.0, u1 = u0 + 0.55, z0 = z + 0.3, z1 = z + 0.78;
          const lit = o.lit && o.lit(f, i);
          const q = [iso.P(u0, Y, z0), iso.P(u1, Y, z0), iso.P(u1, Y, z1), iso.P(u0, Y, z1)]; iso.poly(q, lit ? C.mustard : C.glassL);
          const v0 = y0 + 0.35 + i * 1.0, v1 = v0 + 0.55, q2 = [iso.P(X, v0, z0), iso.P(X, v1, z0), iso.P(X, v1, z1), iso.P(X, v0, z1)]; iso.poly(q2, C.glass); }
      });
    }
    iso.box(x0 - 0.1, y0 - 0.1, n * fh, wd + 0.2, dp + 0.2, 0.18, T3.roof);
  }
  function floorNums(g, iso, x0, y0, n, o = {}) { // floor numbers on the left of the +y face
    const dp = o.d || 3.2; g.save(); g.font = F600(o.size || 34); g.textAlign = 'right'; g.textBaseline = 'middle';
    for (let f = 0; f < n; f++) { if (o.only && !o.only(f + 1)) continue; const [sx, sy] = iso.P(x0, y0 + dp, f + 0.5); const hi = o.hi === f + 1;
      g.font = F600(hi ? (o.size || 34) * 1.6 : (o.size || 34)); g.lineJoin = 'round'; g.lineWidth = 9; g.strokeStyle = C.ground; g.strokeText(String(f + 1), sx - 18, sy); g.fillStyle = hi ? C.coral : C.ink; g.fillText(String(f + 1), sx - 18, sy); }
    g.restore();
  }
  function clinic(iso, x, y, o = {}) {
    iso.box(x, y, 0, 2.6, 2.2, 1.5, T3.vet); iso.box(x - 0.05, y - 0.05, 1.5, 2.7, 2.3, 0.15, T3.white);
    iso.add(x + 1.3 + y + 1.1 + 1.6, () => { const Y = y + 2.2 + 0.01; const door = [iso.P(x + 1.0, Y, 0), iso.P(x + 1.6, Y, 0), iso.P(x + 1.6, Y, 1.0), iso.P(x + 1.0, Y, 1.0)]; iso.poly(door, '#3F6E61');
      // red-free cross sign (mint clinic, white cross on coral-free plate)
      const c = iso.P(x + 1.3, Y, 1.25), k = iso.cam.k; const g = iso.g; g.save(); g.fillStyle = C.paper; g.fillRect(c[0] - k * 0.09, c[1] - k * 0.24, k * 0.18, k * 0.48); g.fillRect(c[0] - k * 0.24, c[1] - k * 0.09, k * 0.48, k * 0.18); g.restore(); });
  }

  // ---------- scenes ----------
  const S = {};
  const CUT = {
    study: P[1].s - 0.15, push: P[2].s - 0.15, flail: P[3].s - 0.1, bend: P[4].s - 0.1, front: P[5].s - 0.15, back: P[6].s - 0.1, swap: P[7].s - 0.1,
    feet: P[8].s - 0.1, ny: P[9].s - 0.2, inj: P[10].s - 0.15, speed: P[11].s - 0.15, chute: P[12].s - 0.15, vet: P[13].s - 0.1, end: P[14].s - 0.1,
    loop: DURATION - 0.55,
  };

  // a mid-air backdrop: the tower rushing up past the camera (fall), desaturated, plus speed lines
  function airBack(g, t, o = {}) {
    ground(g); const iso = new Iso(g, W, HH); iso.desat = o.desat ?? 0.55;
    const zc = (o.z0 ?? 14) - (t - (o.t0 || 0)) * (o.fall ?? 2.4);
    iso.cam = { x: o.cx ?? 1.2, y: o.cy ?? 4.2, z: zc, k: o.k ?? 95 };
    const n = Math.max(2, Math.ceil(zc + 14));
    tower(iso, -2.2, 0.0, Math.min(n, 40), { lit: (f, i) => (f * 3 + i) % 7 === 2 });
    iso.flush();
    speedLines(g, t, 60, W - 60, -100, HH + 100, -1, o.lines ?? 16, 5);
  }

  // 0. HOOK: a cat, upside down, falling past a brick tower. Finished at t=0; it starts to turn at ~2.2 s.
  function hookCat(t) { const u = EI(t, 2.15, 3.3); return { rf: PI - u * 1.5, rb: PI - EI(t, 2.7, 3.4) * 0.3, tf: u, tb: -0.6 * u, bend: 0.25 * u + 0.05, paddle: 1 - u, wide: 1 }; }
  S.hook = (g, t) => {
    airBack(g, t, { z0: 16 });
    g.save(); cam2(g, t, 540, 930, 1, { punch: [w(0, 'feet')], pk: 0.08 });
    // you-are-here ring
    g.save(); g.setLineDash([22, 16]); g.lineDashOffset = -t * 60; g.strokeStyle = C.ink; g.lineWidth = 5; g.globalAlpha = 0.55; g.beginPath(); g.arc(560, 960, 330, 0, TAU); g.stroke(); g.restore();
    const c = hookCat(t);
    cat(g, 545, 960 + Math.sin(t * 2) * 8, 245, { ...c, t, rot: -0.12 + Math.sin(t * 1.3) * 0.03, blink: blinkAt(t, 1.2) });
    g.restore();
    const a = t < 1.5 ? 1 : 1 - ph(t, 1.5, 1.72);
    big(g, "IT SHOULDN'T", 540, 300, 120, a, { noPop: true, alpha: a });
    big(g, 'WORK', 540, 440, 150, a, { noPop: true, alpha: a, col: C.mustard });
    if (t > 1.6) label(g, 'UPSIDE DOWN', 290, 1380, pop(t, 1.75), { size: 50 });
  };

  // 1. STUDY: 132 cat icons fill an iso board (Isotype), then they go weird
  S.study = (g, t) => {
    ground(g); const iso = new Iso(g, W, HH);
    iso.cam = isoCam(t, CUT.study, CUT.push, { x: 0, y: 0, z: 0, k0: 72, k1: 80, punch: [w(1, 'weird')], pk: 0.1 });
    board(iso, -6.2, -6.2, 6.2, 6.2); iso.flush();
    const t132 = CUT.study + 0.05, R = rng(17), DUR132 = 1.6;
    // tiles + icons: 12 x 11 = 132
    const cells = []; for (let r = 0; r < 11; r++) for (let c = 0; c < 12; c++) cells.push([c, r]);
    cells.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]));
    cells.forEach(([c, r], i) => { const x = -5.5 + c * 0.95 + 0.4, y = -5.0 + r * 0.95 + 0.4, ti = t132 + (i / 132) * DUR132; const a = pop(t, ti, 0.25); if (a <= 0) return; const drop = (1 - EO(t, ti, ti + 0.28)) * 260;
      const q = [iso.P(x - 0.38, y - 0.38, 0.02), iso.P(x + 0.38, y - 0.38, 0.02), iso.P(x + 0.38, y + 0.38, 0.02), iso.P(x - 0.38, y + 0.38, 0.02)]; iso.poly(q, (c + r) % 2 ? '#E6DFD2' : '#DCD4C5');
      const [sx, sy] = iso.P(x, y, 0.35); const tw = w(1, 'weird'); const weird = 0; void tw;
      icon(g, sx, sy - 12 - drop, 40 * Math.min(1, a), C.cat, { rot: (drop / 260) * 2.5 }); });
    const n = Math.min(132, Math.floor(132 * ph(t, t132, t132 + DUR132) + 0.999));
    big(g, String(n), 540, 330, 190, pop(t, t132 - 0.05), { col: C.paper });
    label(g, 'FALLING CATS', 540, 480, pop(t, w(1, 'falling') - 0.1), { size: 54 });
    label(g, 'THEN IT GOT WEIRD', 540, 1400, pop(t, w(1, 'got') - 0.1), { size: 50, chipT: T3.coral }); stamp(g, '?!', 860, 1230, ph(t, w(1, 'weird') - 0.05, w(1, 'weird') + 0.35), { size: 130, rot: 0.12 });
  };

  // 2. PUSH: nothing to push against
  S.push = (g, t) => {
    airBack(g, t, { z0: 12, desat: 0.7, t0: CUT.push });
    g.save(); cam2(g, t, 540, 940, lerp(1.0, 1.08, EI(t, CUT.push, CUT.flail)), { punch: [w(2, 'nothing')], pk: 0.08 });
    const cx = 540, cy = 930;
    // dashed arrows to empty air, each ending in a coral X
    const arrows = [[-1, -0.55], [1, -0.4], [-0.9, 0.75], [0.85, 0.8]];
    arrows.forEach(([dx, dy], i) => { const a = EO(t, w(2, 'nothing') - 0.25 + i * 0.12, w(2, 'nothing') + 0.25 + i * 0.12); if (a <= 0) return;
      const L0 = 250, L1 = L0 + 90 * a; g.save(); g.setLineDash([18, 14]); g.strokeStyle = C.ink; g.lineWidth = 6; g.beginPath(); g.moveTo(cx + dx * L0, cy + dy * L0); g.lineTo(cx + dx * L1, cy + dy * L1); g.stroke(); g.restore();
      const xx = cx + dx * (L1 + 40), yy = cy + dy * (L1 + 40), k = pop(t, w(2, 'push') - 0.1 + i * 0.08); if (k > 0) { g.save(); g.translate(xx, yy); g.scale(k, k); g.strokeStyle = C.ink; g.lineCap = 'round'; g.lineWidth = 24; g.beginPath(); g.moveTo(-30, -30); g.lineTo(30, 30); g.moveTo(30, -30); g.lineTo(-30, 30); g.stroke(); g.strokeStyle = C.coral; g.lineWidth = 14; g.stroke(); g.restore(); } });
    cat(g, cx, cy + Math.sin(t * 2.2) * 10, 215, { rf: PI, rb: PI, t, paddle: 1.4, wide: 1, rot: 0.1 + Math.sin(t * 1.5) * 0.05, blink: blinkAt(t, 0.4), mouthOpen: 0.6 });
    g.restore();
    label(g, 'NO FLOOR. NO WALL.', 540, 1400, pop(t, w(2, 'against') - 0.15), { size: 52, chipT: T3.coral });
  };

  // 3. FLAIL: a person tries it: arms and legs windmill, tumbling; the cat already sits below, unimpressed
  function person(g, x, y, s, t, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
    const sw = t * 16; const limb = (ax, ay, ang, len, col, wd) => { g.strokeStyle = col; g.lineWidth = wd; g.lineCap = 'round'; g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax + Math.sin(ang) * len, ay + Math.cos(ang) * len); g.stroke(); };
    limb(-0.12, 0.35, Math.sin(sw) * 0.9, 0.55, '#3E3A44', 0.16); limb(0.12, 0.35, -Math.sin(sw + 1) * 0.9, 0.55, '#33303A', 0.16);
    limb(-0.2, -0.3, PI * 0.9 + Math.sin(sw * 1.2) * 1.4, 0.5, '#41689A', 0.13); limb(0.2, -0.3, -PI * 0.9 - Math.sin(sw * 1.2 + 2) * 1.4, 0.5, '#41689A', 0.13);
    g.fillStyle = C.shirt; g.beginPath(); g.roundRect(-0.25, -0.42, 0.5, 0.82, 0.14); g.fill(); g.fillStyle = '#41689A'; g.beginPath(); g.roundRect(0.02, -0.42, 0.23, 0.82, 0.1); g.fill();
    g.fillStyle = C.skin; g.beginPath(); g.arc(0, -0.66, 0.22, 0, TAU); g.fill(); g.fillStyle = '#5A3B2A'; g.beginPath(); g.arc(0, -0.72, 0.22, PI, TAU); g.fill();
    g.fillStyle = '#20242A'; g.beginPath(); g.arc(-0.08, -0.64, 0.035, 0, TAU); g.arc(0.08, -0.64, 0.035, 0, TAU); g.fill(); g.beginPath(); g.ellipse(0, -0.53, 0.06, 0.05, 0, 0, TAU); g.fill();
    g.restore(); }
  S.flail = (g, t) => {
    // a backyard trampoline on an iso grass board: the person bounces up and flails upside down
    ground(g); const iso = new Iso(g, W, HH); iso.cam = isoCam(t, CUT.flail, CUT.bend, { x: 0, y: 0, z: 1.5, k0: 95, k1: 100, punch: [w(3, 'flail')], pk: 0.1 });
    board(iso, -4, -4, 4, 4, T3.grass); tree(iso, -3, -2.6, 1.2, t); tree(iso, 2.8, -3.0, 1.0, t);
    for (const [lx, ly] of [[-1.5, -1.5], [1.5, -1.5], [1.5, 1.5], [-1.5, 1.5]]) iso.cyl(lx, ly, 0, 0.09, 0.7, tri('#6A7078'));
    iso.cyl(0, 0, 0.7, 2.1, 0.12, tri('#3E7FA0'), { n: 36 }); iso.cyl(0, 0, 0.74, 1.75, 0.1, tri('#2B2F36'), { n: 36 }); iso.flush();
    const [mx, my] = iso.P(0, 0, 0.85); const u = t - CUT.flail; const hop = Math.abs(Math.sin(u * 2.2)); const py = my - 190 - hop * 170; const rot = PI + Math.sin(u * 5) * 0.5;
    g.save(); g.translate(Math.sin(t * 0.9) * 6, 0);
    g.save(); g.strokeStyle = 'rgba(43,47,54,0.35)'; g.lineWidth = 8; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(mx, py, 230 + i * 30, rot + i * 2, rot + i * 2 + 0.9); g.stroke(); } g.restore();
    person(g, mx, py, 260, t, rot);
    for (let i = 0; i < 4; i++) { const a = (u * 2.5 + i * 0.25) % 1; g.fillStyle = C.glassL; g.beginPath(); g.ellipse(mx + Math.cos(i * 1.7 + rot) * (170 + a * 160), py + Math.sin(i * 1.7 + rot) * (170 + a * 160), 14, 20, i, 0, TAU); g.fill(); }
    g.restore();
    label(g, 'YOU', 280, 420, pop(t, w(3, 'try') - 0.05), { size: 64, chipT: [C.shirt, '#41689A', '#2F4E77'] });
  };

  // close-up mid-air stage for the mechanism scenes (4-7): one continuous turn, camera setups per line
  function mech(t) { // the whole turn as a function of time (story time)
    const tb0 = w(4, 'bends'), tf0 = w(5, 'tuck'), sp0 = w(5, 'spins'), bk0 = w(6, 'stretch'), tn0 = w(6, 'turns'), sw0 = w(7, 'swaps'), fo0 = w(7, 'out'), bi0 = w(7, 'in');
    const bend = 0.75 * EI(t, tb0 - 0.1, tb0 + 0.4) * (1 - EI(t, bi0, bi0 + 0.7));
    const tf = EI(t, tf0 - 0.15, tf0 + 0.3) - 1.5 * EI(t, fo0 - 0.15, fo0 + 0.3);
    const tb = -EI(t, bk0 - 0.15, bk0 + 0.35) + 2 * EI(t, bi0 - 0.15, bi0 + 0.3);
    const rf = PI - (PI / 2) * EI(t, sp0 - 0.35, sp0 + 0.45) - (PI / 2) * EI(t, sw0, bi0 + 0.6);
    const rb = PI + 0.17 * EI(t, bk0 - 0.1, tn0 + 0.3) - (PI + 0.17) * EI(t, bi0 - 0.2, bi0 + 0.7);
    return { bend, tf, tb: clamp(tb, -1, 1), rf, rb };
  }
  function mechStage(g, t, o = {}) {
    airBack(g, t, { z0: 22, desat: 0.75, fall: 1.4, lines: 12, t0: CUT.bend });
    g.save(); cam2(g, t, o.cx ?? 540, o.cy ?? 930, o.z ?? 1, o.cam || {});
    const m = mech(t);
    const X = 540, Y = 930 + Math.sin(t * 2) * 6, S0 = 250;
    if (o.under) o.under(m, X, Y, S0);
    cat(g, X, Y, S0, { ...m, t, seam: o.seam || 0, glue: o.glue || 0, wide: 0.6, blink: blinkAt(t, 0.7), paddle: 0.25, rot: -0.04 });
    if (o.over) o.over(m, X, Y, S0);
    g.restore();
  }
  // 4. BEND: the cat bends in the middle: two cats glued together
  S.bend = (g, t) => {
    mechStage(g, t, { z: lerp(1.0, 1.12, EI(t, CUT.bend, CUT.front)), cam: { punch: [w(4, 'bends'), w(4, 'glued')], pk: 0.08 },
      seam: ph(t, w(4, 'middle') - 0.3, w(4, 'middle') + 0.3), glue: ph(t, w(4, 'glued') - 0.15, w(4, 'glued') + 0.25),
      over: (m, X, Y) => { const a1 = pop(t, w(4, 'two') - 0.1), a2 = pop(t, w(4, 'cats') - 0.05);
        pin(g, X + 160, Y - 200, X + 160, Y - 360, a1); pin(g, X - 170, Y - 200, X - 170, Y - 360, a2); } });
    label(g, 'FRONT', 700, 520, pop(t, w(4, 'two') + 0.1), { size: 54, chipT: tri(C.mustard) });
    label(g, 'BACK', 370, 520, pop(t, w(4, 'cats') + 0.05), { size: 54 });
    label(g, 'BENDS HERE', 540, 1390, pop(t, w(4, 'bends') + 0.05), { size: 48, chipT: T3.coral });
  };
  // 5. FRONT: legs tucked, the front half spins fast
  S.front = (g, t) => {
    const a = EO(t, w(5, 'spins') - 0.4, w(5, 'spins') + 0.5);
    mechStage(g, t, { cx: lerp(640, 720, EI(t, CUT.front, CUT.front + 0.8)), cy: 900, z: lerp(1.45, 1.6, EI(t, CUT.front, CUT.back)), cam: { punch: [w(5, 'tuck'), w(5, 'fast')], pk: 0.1 },
      over: (m, X, Y) => { arcArrow(g, X + 230, Y, 210, -2.6, -2.6 + 2.6, C.mustard, a, 16); } });
    label(g, 'LEGS IN', 300, 470, pop(t, w(5, 'tuck') - 0.1), { size: 52, chipT: T3.mustard });
    big(g, '~90°', 790, 420, 150, pop(t, w(5, 'spins') + 0.15), { col: C.mustard });
    label(g, 'FAST', 790, 560, pop(t, w(5, 'fast') - 0.1), { size: 50, chipT: T3.mustard });
  };
  // 6. BACK: legs stretched, the back half barely turns
  S.back = (g, t) => {
    const a = EO(t, w(6, 'barely') - 0.3, w(6, 'turns') + 0.2);
    mechStage(g, t, { cx: lerp(500, 480, EI(t, CUT.back, CUT.swap)), cy: 960, z: lerp(1.15, 1.2, EI(t, CUT.back, CUT.swap)), cam: { punch: [w(6, 'stretch'), w(6, 'barely')], pk: 0.08, roll: -0.08 },
      over: (m, X, Y) => { arcArrow(g, X - 150, Y, 260, -1.9, -1.9 - 0.35, C.coral, a, 14); } });
    label(g, 'LEGS OUT', 330, 500, pop(t, w(6, 'stretch') - 0.1), { size: 52, chipT: T3.coral });
    big(g, '~10°', 300, 1330, 140, pop(t, w(6, 'barely') - 0.05), { col: C.coral });
    label(g, 'BACK: ~10°, OTHER WAY', 600, 300, pop(t, w(6, 'turns') + 0.1), { size: 44 });
  };
  // 7. SWAP: front legs out, back legs in; the back half catches up
  S.swap = (g, t) => {
    const a1 = EO(t, w(7, 'front') - 0.2, w(7, 'out') + 0.3), a2 = EO(t, w(7, 'back') - 0.1, w(7, 'in') + 0.6);
    mechStage(g, t, { cx: 520, cy: 940, z: lerp(1.0, 0.95, EI(t, CUT.swap, CUT.feet)), cam: { punch: [w(7, 'swaps'), w(7, 'in')], pk: 0.1, roll: 0.03 * Math.sin(t * 2) },
      over: (m, X, Y) => { arcArrow(g, X - 170, Y, 250, -0.9, -0.9 - 2.8, C.coral, a2, 14); } });
    label(g, 'SWAP!', 540, 360, pop(t, w(7, 'swaps') - 0.1), { size: 76, chipT: T3.mustard });
    label(g, 'FRONT OUT', 300, 1360, pop(t, w(7, 'out') - 0.15), { size: 46, chipT: T3.mustard });
    label(g, 'BACK IN', 790, 1360, pop(t, w(7, 'in') - 0.1), { size: 46, chipT: T3.coral });
  };

  // 8. FEET: the cat drops onto an iso floor board, squash, dust
  S.feet = (g, t) => {
    ground(g); const iso = new Iso(g, W, HH); const tl = w(8, 'feet') - 0.05;
    iso.cam = isoCam(t, CUT.feet, CUT.ny, { x: 0, y: 0, z: 0.6, k0: 120, k1: 128, punch: [tl], pk: 0.1 });
    board(iso, -4, -4, 4, 4, T3.grass); tree(iso, -2.6, 2.4, 1.1, t); tree(iso, 2.8, -2.2, 0.9, t); iso.flush();
    const [gx, gy] = iso.P(0, 0, 0); const fallY = gy - 650 * (1 - EI(t, CUT.feet, tl)) ** 1.6; const land = t >= tl;
    const sq = land ? 1 - 0.2 * Math.sin(clamp((t - tl) / 0.35) * PI) : 1;
    shadowEll(g, gx, gy + 6, 200 * (0.4 + 0.6 * EI(t, CUT.feet, tl)), 0.2);
    cat(g, gx, (land ? gy : fallY) - 110 * sq, 210, { t, rf: 0, rb: 0, tf: land ? 0 : -0.6, tb: land ? 0 : -0.5, sy: sq, wide: land ? 0 : 0.6, calm: land ? 0.5 * ph(t, tl + 0.4, tl + 0.8) : 0, blink: blinkAt(t, 1.5), tailUp: 0.5, sit: land ? EI(t, tl + 0.5, tl + 1.0) * 0.8 : 0 });
    if (land) { const u = ph(t, tl, tl + 0.7); for (let i = 0; i < 6; i++) { const d = i < 3 ? -1 : 1; g.save(); g.globalAlpha = 0.6 * (1 - u); g.fillStyle = '#D6CDBB'; g.beginPath(); g.arc(gx + d * (140 + u * 160 + i * 20), gy - 10 - u * 40 - (i % 3) * 14, 28 * (1 - u * 0.4), 0, TAU); g.fill(); g.restore(); } }
    label(g, '0 PUSH', 300, 1330, pop(t, w(8, 'push') - 0.1), { size: 60, chipT: T3.coral });
    stamp(g, 'FEET DOWN', 600, 520, ph(t, tl, tl + 0.3), { size: 84, bg: C.leaf, rot: -0.06 });
  };

  // 9. NEW YORK 1987: tower + vet clinic, cats routed to the clinic
  const CLX = 4.6, CLY = 1.0;
  function city(iso, t, n, o = {}) {
    board(iso, -7, -6, 8, 8); road(iso, -7, 4.4, 8, 6.2); road(iso, 3.6, -6, 5.4, 0.6);
    tower(iso, -3.2, -1.2, n, { lit: o.lit });
    tower(iso, -6.5, -5.5, 6, { w: 2.4, d: 2.4 }); tower(iso, 0.6, -5.6, 9, { w: 2.4, d: 2.6 });
    clinic(iso, CLX, CLY);
    tree(iso, 6.6, -4.5, 0.9, t); tree(iso, -1.2, 6.9, 0.8, t); tree(iso, 1.5, 6.9, 0.8, t);
  }
  S.ny = (g, t) => {
    ground(g); const iso = new Iso(g, W, HH);
    iso.cam = isoCam(t, CUT.ny, CUT.inj, { x: 0.8, y: 1.6, z: 3.2, z1: 5.6, k0: 52, k1: 58, punch: [w(9, 'study'), w(9, 'buildings')], pk: 0.06 });
    city(iso, t, 14, { lit: (f, i) => f === 9 && i === 1 && t > w(9, 'fell') - 0.2 });
    iso.flush();
    floorNums(g, iso, -3.2, -1.2, 14, { size: 40 });
    // route of cat icons from the tower base to the clinic door
    const ta = w(9, 'cats') - 0.15; const route = [[-0.6, 4.0], [3.0, 4.0], [3.0, 3.6], [5.9, 3.6]];
    if (t > ta) { g.save(); g.setLineDash([14, 12]); g.lineDashOffset = -t * 40; g.strokeStyle = C.ink; g.lineWidth = 5; g.beginPath(); route.forEach((p, i) => { const s = iso.P(p[0], p[1], 0.05); i ? g.lineTo(...s) : g.moveTo(...s); }); g.stroke(); g.restore();
      for (let i = 0; i < 9; i++) { const u = ((t - ta) * 0.45 + i / 9) % 1; if ((t - ta) * 0.45 + i / 9 < 0) continue; const segs = route.length - 1, f = u * segs, si = Math.min(segs - 1, Math.floor(f)), ff = f - si;
        const p = [lerp(route[si][0], route[si + 1][0], ff), lerp(route[si][1], route[si + 1][1], ff)]; const [sx, sy] = iso.P(p[0], p[1], 0.3); icon(g, sx, sy - 16, 40, C.cat); } }
    // falling arrow by the lit window
    const tf = w(9, 'fell') - 0.15; if (t > tf) { const [sx, sy] = iso.P(-3.2 + 1.5, -1.2 + 3.2, 9.5), [ex, ey] = iso.P(-3.2 + 1.5, -1.2 + 3.2 + 1.2, 0.6); const a = EO(t, tf, tf + 0.6);
      g.save(); g.strokeStyle = C.mustard; g.lineWidth = 10; g.setLineDash([20, 14]); g.beginPath(); g.moveTo(sx, sy); g.lineTo(lerp(sx, ex, a), lerp(sy, ey, a)); g.stroke(); g.restore(); icon(g, lerp(sx, ex, a), lerp(sy, ey, a), 34, C.cat, { rot: a * PI * 2 }); }
    label(g, '1987 STUDY · NEW YORK', 540, 300, pop(t, w(9, '1987') - 0.1), { size: 60 });
    label(g, 'VETS', 840, 1330, pop(t, w(9, 'study') - 0.1), { size: 54, chipT: T3.vet });
    label(g, '132 CATS', 330, 1420, pop(t, w(9, 'cats') - 0.05), { size: 54 });
  };
  // 10. INJURIES (mid-point): iso bars out of the tower floors rise to floor 7, then shrink
  const INJ = (f) => (f <= 7 ? 0.5 + (f - 1) * 0.55 : 3.8 - (f - 7) * 0.32);
  S.inj = (g, t) => {
    ground(g); const iso = new Iso(g, W, HH); const t7 = w(10, 'seven') - 0.1, tb = w(10, 'better') - 0.15;
    iso.cam = isoCam(t, CUT.inj, CUT.speed, { x: 0.8, y: 1.2, z: 6.2, k0: 62, k1: 70, punch: [tb], pk: 0.16 });
    city(iso, t, 14);
    // bars: floors 2..14, extruding along +x from the tower's right face
    for (let f = 2; f <= 14; f++) { const ti = f <= 7 ? lerp(CUT.inj + 0.3, t7, (f - 2) / 5) : tb + (f - 8) * 0.06; const a = f <= 7 ? EO(t, ti, ti + 0.35) : back(ph(t, ti, ti + 0.3), 1.6);
      if (a <= 0.01) continue; const len = INJ(f) * a; iso.box(0.0, -0.5, f - 0.85, len, 1.0, 0.7, f === 7 ? T3.mustard : f > 7 ? tri('#E9A089') : T3.coral, { bias: 50 }); }
    iso.flush();
    floorNums(g, iso, -3.2, -1.2, 14, { size: 40, hi: t > t7 ? 7 : 0 });
    label(g, 'INJURIES PER CAT', 540, 290, pop(t, CUT.inj + 0.1), { size: 54, chipT: T3.coral });
    g.save(); g.font = F600(40); g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 10; g.strokeStyle = C.ground; g.globalAlpha = pop(t, CUT.inj + 0.3); g.strokeText('(SHAPE ONLY, 1987 STUDY)', 540, 380); g.fillStyle = C.ink; g.fillText('(SHAPE ONLY, 1987 STUDY)', 540, 380); g.restore();
    if (t > tb) { const [ax, ay] = iso.P(INJ(11) + 0.6, -0.5, 11.5); const a = EO(t, tb + 0.2, tb + 0.6); g.save(); g.strokeStyle = C.ink; g.fillStyle = C.ink; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(ax + 60, ay - 120); g.lineTo(ax + 60, ay - 120 + 220 * a); g.stroke(); g.beginPath(); g.moveTo(ax + 30, ay - 120 + 220 * a - 10); g.lineTo(ax + 90, ay - 120 + 220 * a - 10); g.lineTo(ax + 60, ay - 120 + 220 * a + 30); g.closePath(); g.fill(); g.restore(); label(g, 'FEWER', ax + 150, ay - 160, pop(t, tb + 0.3), { size: 46, chipT: tri('#E9A089') }); }
    if (t > t7) { const [sx, sy] = iso.P(INJ(7) + 0.3, -0.5, 6.5); label(g, '7 FLOORS', sx + 120, sy - 40, pop(t, t7 + 0.05), { size: 46, chipT: T3.mustard }); }
    stamp(g, 'WAIT, WHAT?', 540, 1400, ph(t, tb + 0.15, tb + 0.5), { size: 88, rot: -0.08 });
  };
  // 11. SPEED: falling past the floors, a gauge locks at ~60 mph after ~5 floors
  S.speed = (g, t) => {
    const u = t - CUT.speed; const t5 = w(11, 'five') - 0.1, ts = w(11, 'speed') - 0.1;
    airBack(g, t, { z0: 16, fall: 2.2, desat: 0.35, k: 110, cx: 0.6, cy: 3.4, t0: CUT.speed });
    g.save(); cam2(g, t, 540, 960, 1, { punch: [ts], pk: 0.08 });
    cat(g, 640, 1060 + Math.sin(t * 2.4) * 8, 180, { t, rf: 0, rb: 0, tf: -0.4, tb: -0.4, rot: 0.05, wide: 0.4, blink: blinkAt(t, 0.3) });
    g.restore();
    // floors fallen counter
    const fl = Math.min(5, Math.floor(EO(t, CUT.speed + 0.1, t5 + 0.35) * 5 + 0.0001));
    label(g, (fl >= 5 ? '~' : '') + fl + ' FLOORS', 300, 300, pop(t, CUT.speed + 0.1), { size: 54, chipT: T3.brick });
    // gauge
    const gx = 760, gy = 420, R = 170; const v = Math.min(60, 60 * EO(t, CUT.speed + 0.2, ts) + (t > ts ? 0 : 0)), shake = t > ts ? Math.sin(t * 50) * 0.01 : 0;
    g.save(); g.fillStyle = C.paper; g.strokeStyle = C.ink; g.lineWidth = 6; g.beginPath(); g.arc(gx, gy, R, PI, TAU); g.closePath(); g.fill(); g.stroke();
    for (let i = 0; i <= 8; i++) { const a = PI + i / 8 * PI; g.lineWidth = i % 2 ? 3 : 6; g.beginPath(); g.moveTo(gx + Math.cos(a) * R * 0.82, gy + Math.sin(a) * R * 0.82); g.lineTo(gx + Math.cos(a) * R * 0.95, gy + Math.sin(a) * R * 0.95); g.stroke(); }
    g.strokeStyle = C.coral; g.lineWidth = 16; g.beginPath(); g.arc(gx, gy, R * 0.7, PI + 0.75 * PI, TAU - 0.02); g.stroke();
    const an = PI + (v / 80) * PI + shake; g.strokeStyle = C.ink; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + Math.cos(an) * R * 0.85, gy + Math.sin(an) * R * 0.85); g.stroke();
    g.fillStyle = C.ink; g.beginPath(); g.arc(gx, gy, 16, 0, TAU); g.fill(); g.restore();
    big(g, Math.round(v) + ' MPH', gx, gy + 70, 70, 1, { noPop: true, col: t > ts ? C.mustard : C.paper });
    label(g, 'TOP SPEED', 540, 1410, pop(t, ts + 0.05), { size: 60, chipT: T3.mustard });
    g.save(); g.font = F600(34); g.textAlign = 'center'; g.fillStyle = C.ink; g.globalAlpha = pop(t, w(11, 'sixty')); g.fillText('≈ 97 KM/H', gx, gy + 140); g.restore();
  };
  // 12. CHUTE: relaxed, legs spread like a furry parachute
  S.chute = (g, t) => {
    airBack(g, t, { z0: 9, fall: 0.8, desat: 0.5, k: 100, t0: CUT.chute });
    const ts = w(12, 'spreads') - 0.15, sp = EI(t, ts, ts + 0.6), tr = w(12, 'relaxes') - 0.15;
    g.save(); cam2(g, t, 540, 940, lerp(1.0, 1.1, EI(t, CUT.chute, CUT.vet)), { punch: [w(12, 'parachute')], pk: 0.08 });
    // air pushing up
    for (let i = 0; i < 7; i++) { const x = 250 + i * 95, u = ((t * 0.9 + i * 0.37) % 1); g.save(); g.globalAlpha = sp * (1 - u); g.strokeStyle = C.mustard; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, 1300 - u * 200); g.lineTo(x, 1220 - u * 200); g.moveTo(x - 22, 1250 - u * 200); g.lineTo(x, 1220 - u * 200); g.lineTo(x + 22, 1250 - u * 200); g.stroke(); g.restore(); }
    // parachute ghost outline
    const pa = ph(t, w(12, 'parachute') - 0.2, w(12, 'parachute') + 0.4); if (pa > 0) { g.save(); g.setLineDash([22, 16]); g.strokeStyle = C.ink; g.lineWidth = 6; g.globalAlpha = 0.8 * pa; g.beginPath(); g.arc(540, 820, 360 * (0.7 + 0.3 * eo(pa)), PI * 1.05, PI * 1.95); g.stroke();
      [[-0.92, 0], [-0.3, 0], [0.3, 0], [0.92, 0]].forEach(([dx]) => { g.beginPath(); g.moveTo(540 + dx * 340 * (0.7 + 0.3 * eo(pa)), 820 - 60); g.lineTo(540 + dx * 160, 930); g.stroke(); }); g.restore(); }
    cat(g, 540, 960 + Math.sin(t * 1.4) * 10, 230, { t, rf: 0, rb: 0, spread: sp, tf: -0.3 * sp, tb: -0.3 * sp, calm: EO(t, tr, tr + 0.5), blink: blinkAt(t, 2.1), rot: Math.sin(t * 1.1) * 0.04 });
    g.restore();
    label(g, 'RELAXED', 300, 420, pop(t, tr), { size: 56, chipT: T3.mustard });
    label(g, 'SPREAD OUT', 760, 520, pop(t, ts + 0.1), { size: 52, chipT: T3.mustard });
    label(g, 'ONE THEORY', 540, 290, pop(t, w(12, 'think') - 0.05), { size: 50, chipT: tri('#C9C4BB') });
  };
  // 13. VET: some cats never reached a vet: they never got counted
  S.vet = (g, t) => {
    ground(g); const iso = new Iso(g, W, HH); const tn = w(13, 'never') - 0.15;
    iso.cam = isoCam(t, CUT.vet, CUT.end, { x: 3.6, y: 3.2, z: 0.8, k0: 100, k1: 108, punch: [tn], pk: 0.08 });
    board(iso, -2, -3, 9, 8); road(iso, -2, 2.6, 9, 4.4); clinic(iso, 4.6, 0.2); tree(iso, 7.8, 0.8, 0.9, t); tree(iso, 0.5, 0.4, 0.8, t); iso.flush();
    const door = iso.P(5.9, 2.42, 0.3);
    // counted icons walk into the door
    for (let i = 0; i < 6; i++) { const u = ((t - CUT.vet) * 0.5 + i / 6) % 1; const p = iso.P(lerp(-1.5, 5.9, u), 3.5 - 1.08 * ph(u, 0.85, 1), 0.3); if (u < 0.97) icon(g, p[0], p[1] - 14, 66, C.cat); }
    // dashed outlines: cats that never made it to the clinic
    const R = rng(4); for (let i = 0; i < 5; i++) { const a = pop(t, CUT.vet + 0.3 + i * 0.12); if (a <= 0) continue; const p = iso.P(0.6 + i * 1.0, 5.4 + (i % 2) * 0.8, 0.3); icon(g, p[0], p[1] - 14, 70 * a, null, { dash: '#6F6A62' });
      g.save(); g.font = F600(60); g.textAlign = 'center'; g.fillStyle = '#6F6A62'; g.globalAlpha = a; g.fillText('?', p[0], p[1] - 80); g.restore(); }
    label(g, 'COUNTED', 760, 420, pop(t, CUT.vet + 0.2), { size: 54, chipT: T3.vet });
    label(g, 'NEVER REACHED A VET?', 540, 1420, pop(t, tn + 0.3), { size: 52, chipT: ['#C9C4BB', '#AFA9A0', '#8C877F'] });
    void door;
  };
  // 14. END: a window screen slides shut; the cat on the sill; the question
  S.end = (g, t) => {
    ground(g); const ts = w(14, 'screen') - 0.25;
    g.save(); cam2(g, t, 540, 900, lerp(1.0, 1.06, EI(t, CUT.end, CUT.loop)), { punch: [w(14, 'screen'), w(14, 'feet')], pk: 0.07 });
    // the wall (iso-flat: front face + a sill block)
    g.fillStyle = '#C9866A'; g.fillRect(-200, 200, W + 400, 1200); g.fillStyle = '#B37158'; for (let y = 230; y < 1400; y += 70) for (let x = ((y / 70) % 2) * 60 - 200; x < W + 200; x += 120) g.fillRect(x, y, 112, 6);
    g.fillStyle = '#2E4A57'; g.fillRect(190, 330, 700, 760); g.fillStyle = C.glass; g.fillRect(210, 350, 660, 720);
    // inside: warm room glow
    g.fillStyle = '#E7C98F'; g.globalAlpha = 0.35; g.fillRect(210, 350, 660, 720); g.globalAlpha = 1;
    // the cat on the sill, inside
    cat(g, 560, 960, 175, { t, sit: 1, rf: 0, rb: 0, blink: blinkAt(t, 0.8), wide: 0.3, tailUp: 0.5 });
    // sill
    g.fillStyle = C.frame; g.fillRect(160, 1090, 760, 46); g.fillStyle = '#D8CDB8'; g.fillRect(160, 1136, 760, 24);
    // screen slides down
    const sh = EO(t, ts, ts + 0.55); if (sh > 0) { const hgt = 720 * sh; g.save(); g.beginPath(); g.rect(210, 350, 660, hgt); g.clip(); g.strokeStyle = 'rgba(40,44,50,0.55)'; g.lineWidth = 2; for (let x = 210; x < 870; x += 14) { g.beginPath(); g.moveTo(x, 350); g.lineTo(x, 1070); g.stroke(); } for (let y = 350; y < 1070; y += 14) { g.beginPath(); g.moveTo(210, y); g.lineTo(870, y); g.stroke(); } g.restore();
      g.fillStyle = C.frame; g.fillRect(200, 350 + hgt - 14, 680, 22); }
    g.restore();
    label(g, 'SCREEN ON', 540, 250, pop(t, w(14, 'screen') - 0.05), { size: 52, chipT: T3.vet });
    const tq = w(14, 'landed') - 0.2; label(g, 'YES', 330, 1360, pop(t, tq), { size: 70, chipT: tri(C.leaf) }); label(g, 'NEVER', 760, 1360, pop(t, tq + 0.12), { size: 70, chipT: T3.coral });
  };
  S.loop = (g, t) => S.hook(g, t - DURATION);

  // ---------- captions (word-synced, current word mustard) ----------
  const NUM = { '132': '132', '1987': '1987', seven: '7', five: '5', sixty: '60', worsthurt: 'WORST-HURT' };
  const CAPS = (() => { const out = []; P.forEach((p) => { const tx = p.text.split(/\s+/); let gg = [], chars = 0;
    const flush = (nx) => { if (gg.length) out.push({ s: gg[0][1], e: nx, grp: gg }); gg = []; chars = 0; };
    tx.forEach((raw, j) => { const pw = p.words[j]; if (!pw) return; let lab = raw.replace(/[.,:!?]/g, ''); if (pw[0] in NUM) lab = NUM[pw[0]];
      if (gg.length && (chars + lab.length > 15 || gg.length >= 3)) flush(pw[1]); gg.push([lab, pw[1]]); chars += lab.length + 1; if (/[.,?!]$/.test(raw)) flush(p.words[j + 1] ? p.words[j + 1][1] : p.e + 0.25); });
    flush(p.e + 0.25); }); return out; })();
  const CUTS = Object.values(CUT);
  function captions(g, t) {
    if (t < 1.72 || t >= CUT.loop) return; const c = CAPS.find((q) => t >= q.s - 0.05 && t < q.e - 0.05); if (!c) return; const last = c.grp[c.grp.length - 1][1];
    if (CUTS.some((x) => x > last + 0.05 && t >= x && x > c.s)) return;
    const size = 86; g.save(); g.font = `600 ${size}px "Jost"`; g.letterSpacing = '3px'; g.textBaseline = 'middle'; g.textAlign = 'left';
    const words = c.grp.map((q) => q[0].toUpperCase()), gap = 26, ws = words.map((s) => g.measureText(s).width), total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1), sc = Math.min(1, (W - 110) / total), k = 0.86 + 0.14 * back(ph(t, c.s - 0.05, c.s + 0.12));
    g.translate(540, 1600); g.scale(sc * k, sc * k); let x = -total / 2;
    words.forEach((s, i) => { const on = t >= c.grp[i][1] - 0.04, cur = on && (i === words.length - 1 || t < c.grp[i + 1][1] - 0.04); g.lineJoin = 'round'; g.lineWidth = 20; g.strokeStyle = C.ink; g.strokeText(s, x, 0); g.fillStyle = cur ? C.mustard : C.paper; g.globalAlpha = on ? 1 : 0.6; g.fillText(s, x, 0); g.globalAlpha = 1; x += ws[i] + gap; });
    g.restore();
  }
  // ---------- transitions ----------
  const ORDER = [['hook', 0], ['study', CUT.study, 'cut'], ['push', CUT.push, 'whip'], ['flail', CUT.flail, 'cut'], ['bend', CUT.bend, 'whip'], ['front', CUT.front, 'cut'], ['back', CUT.back, 'cut'],
    ['swap', CUT.swap, 'cut'], ['feet', CUT.feet, 'whip'], ['ny', CUT.ny, 'whip'], ['inj', CUT.inj, 'cut'], ['speed', CUT.speed, 'whip'], ['chute', CUT.chute, 'cut'], ['vet', CUT.vet, 'whip'],
    ['end', CUT.end, 'whip'], ['loop', CUT.loop, 'cut']];
  const HALF = { whip: 0.13, cut: 0 };
  function draw1(g, n, t) { g.save(); S[n](g, t); g.restore(); }
  function explainer(g, Wd, Hd, t) {
    let i = 0; while (i < ORDER.length - 1 && t >= ORDER[i + 1][1] + HALF[ORDER[i + 1][2]]) i++;
    const cur = ORDER[i], nx = ORDER[i + 1];
    if (nx && nx[2] === 'whip' && t >= nx[1] - HALF.whip) { const u = EI(t, nx[1] - HALF.whip, nx[1] + HALF.whip);
      [[cur[0], -u * W], [nx[0], (1 - u) * W]].forEach(([n, x]) => { g.save(); g.beginPath(); g.rect(x, 0, W, HH); g.clip(); g.translate(x, 0); draw1(g, n, t); g.restore(); });
      g.save(); g.globalAlpha = 0.25 * Math.sin(u * PI); g.fillStyle = C.paper; g.fillRect(0, 0, W, HH); g.restore();
    } else draw1(g, cur[0], t);
    captions(g, t); window.H.vignette(g, Wd, Hd, 0.12, '43,47,54');
  }

  // ---------- sound: synthesized from the kit, modelled on the real sources (see sound.md) ----------
  function scoreSound(k) {
    const air = (t, d, gn = 0.1) => { k.noise(t, { dur: d, color: 'pink', filter: 'bandpass', f: 900, q: 0.5, gain: gn, a: Math.min(0.3, d * 0.2), bus: 'amb' }); k.noise(t, { dur: d, color: 'white', filter: 'bandpass', f: 2600, q: 0.7, gain: gn * 0.25, a: 0.2, bus: 'amb' }); };
    const city_ = (t, d) => { k.noise(t, { dur: d, color: 'pink', filter: 'lowpass', f: 400, gain: 0.1, a: 0.3, bus: 'amb' }); k.noise(t, { dur: d, color: 'pink', filter: 'bandpass', f: 1200, q: 0.8, gain: 0.04, a: 0.3, bus: 'amb' }); };
    const meow = (t, gn = 0.2) => { k.tone(t, { f: [[0, 520], [0.12, 780], [0.35, 600]], type: 'sawtooth', dur: 0.4, gain: gn * 0.25, a: 0.03, filter: 'bandpass', f2: 1200 }); k.tone(t, { f: [[0, 1040], [0.12, 1560], [0.35, 1200]], type: 'sine', dur: 0.4, gain: gn * 0.15, a: 0.03, minor: true }); };
    const thump = (t, gn = 0.5) => { k.play('thud', t, { gain: gn }); k.noise(t, { dur: 0.12, color: 'pink', filter: 'lowpass', f: 500, gain: gn * 0.4, a: 0.002 }); };
    // wind rushing past during the falls
    for (const [a, b] of [[0, CUT.study], [CUT.push, CUT.feet], [CUT.speed, CUT.vet], [CUT.loop, DURATION]]) air(a, b - a, 0.11);
    for (const [a, b] of [[CUT.study, CUT.push], [CUT.feet, CUT.speed], [CUT.vet, CUT.loop]]) city_(a, b - a);
    // hook
    k.play('whoosh', 0.0, { dur: 0.6, gain: 0.35 }); meow(0.55, 0.25); k.play('swish', 2.2, { dur: 0.4, gain: 0.3 }); k.play('pop', 1.75, { gain: 0.3, minor: true }); k.play('impact', w(0, 'feet'), { gain: 0.3 });
    // study: 132 ticks as icons pop, count, weird glitch
    const t132 = CUT.study + 0.05; k.play('paper', CUT.study + 0.05, { dur: 0.3, gain: 0.3 }); for (let i = 0; i < 33; i++) k.play('tick', t132 + i * (1.6 / 33), { f: 1800 + i * 25, gain: 0.25, minor: true });
    k.play('ding', t132 + 1.65, { f: 'E6', gain: 0.3 }); k.play('pop', w(1, 'falling') - 0.1, { gain: 0.35 }); k.play('glitch', w(1, 'weird') - 0.05, { gain: 0.35 }); k.play('stamp', w(1, 'weird') + 0.05, { gain: 0.5 });
    // push: dashed arrows hiss out, four X's
    k.play('whoosh', CUT.push - 0.1, { dur: 0.4, gain: 0.3 }); for (let i = 0; i < 4; i++) { k.play('swish', w(2, 'nothing') - 0.25 + i * 0.12, { dur: 0.25, gain: 0.18, minor: true }); k.play('error', w(2, 'push') - 0.1 + i * 0.08, { gain: 0.12, minor: true }); }
    k.play('pop', w(2, 'against') - 0.15, { gain: 0.3 });
    // flail: cloth flaps for the windmilling arms, a yelp-ish slide whistle down
    for (let i = 0; i < 10; i++) k.noise(CUT.flail + 0.1 + i * 0.17, { dur: 0.09, color: 'pink', filter: 'bandpass', f: 1400, q: 1.2, gain: 0.16, a: 0.005, minor: true });
    k.tone(CUT.flail + 0.2, { f: [[0, 1400], [1.2, 350]], type: 'sine', dur: 1.3, gain: 0.06 }); k.play('pop', w(3, 'try') - 0.05, { gain: 0.3 }); k.play('slap', w(3, 'flail'), { gain: 0.35 });
    // mechanism: whooshes on each half's turn, glue squish, creak on the bend
    k.play('whoosh', CUT.bend - 0.1, { dur: 0.4, gain: 0.3 }); k.tone(w(4, 'bends') - 0.1, { f: [[0, 220], [0.4, 160]], type: 'triangle', dur: 0.45, gain: 0.05 }); k.play('paper', w(4, 'middle') - 0.3, { dur: 0.3, gain: 0.2, minor: true });
    k.play('pop', w(4, 'two') - 0.1, { gain: 0.3 }); k.play('pop', w(4, 'cats') - 0.05, { gain: 0.3 }); k.noise(w(4, 'glued') - 0.1, { dur: 0.25, color: 'pink', filter: 'lowpass', f: 700, gain: 0.25, a: 0.01 }); k.play('tock', w(4, 'glued'), { f: 300, gain: 0.3 });
    k.play('swish', w(5, 'tuck') - 0.15, { dur: 0.25, gain: 0.25 }); k.play('whoosh', w(5, 'spins') - 0.35, { dur: 0.7, gain: 0.4 }); k.play('ding', w(5, 'fast'), { f: 'G6', gain: 0.25 }); k.play('pop', w(5, 'spins') + 0.15, { gain: 0.35 });
    k.play('swish', w(6, 'stretch') - 0.15, { dur: 0.3, gain: 0.25 }); k.tone(w(6, 'barely') - 0.2, { f: [[0, 300], [0.5, 320]], type: 'triangle', dur: 0.5, gain: 0.04 }); k.play('pop', w(6, 'barely') - 0.05, { gain: 0.35 }); k.play('tock', w(6, 'turns') + 0.1, { f: 500, gain: 0.3 });
    k.play('pop', w(7, 'swaps') - 0.1, { gain: 0.4 }); k.play('whoosh', w(7, 'in') - 0.2, { dur: 0.6, gain: 0.4 }); k.play('swish', w(7, 'out') - 0.15, { dur: 0.25, gain: 0.25 });
    // feet: landing on grass (soft thump + rustle), dust, stamp
    const tl = w(8, 'feet') - 0.05; k.play('whoosh', CUT.feet - 0.1, { dur: 0.4, gain: 0.25 }); thump(tl, 0.55); k.noise(tl, { dur: 0.3, color: 'white', filter: 'bandpass', f: 3000, q: 0.8, gain: 0.12, a: 0.005 }); k.play('stamp', tl + 0.02, { gain: 0.45 }); k.play('pop', w(8, 'push') - 0.1, { gain: 0.3 }); meow(tl + 1.0, 0.18);
    // NY: city, clinic door chime, paws pattering along the route
    k.play('whoosh', CUT.ny - 0.1, { dur: 0.4, gain: 0.3 }); k.play('pop', w(9, '1987') - 0.1, { gain: 0.35 }); k.play('bell', w(9, 'study') - 0.05, { f: 'E6', gain: 0.15 }); k.play('pop', w(9, 'cats') - 0.05, { gain: 0.3 });
    for (let i = 0; i < 12; i++) k.play('tick', w(9, 'cats') + i * 0.2, { f: 900 + (i % 2) * 140, gain: 0.15, minor: true }); k.tone(w(9, 'fell') - 0.15, { f: [[0, 1300], [0.6, 500]], type: 'sine', dur: 0.6, gain: 0.05 });
    // injuries (mid-point): bars rising notes up to 7, a silence, then the reveal hit
    const t7 = w(10, 'seven') - 0.1, tb = w(10, 'better') - 0.15;
    ['C5', 'D5', 'E5', 'F5', 'G5', 'A5'].forEach((n, i) => k.play('blip', lerp(CUT.inj + 0.3, t7, i / 5), { f: n, gain: 0.3 })); k.play('riser', t7 - 0.2, { dur: tb - t7 + 0.1, gain: 0.2 });
    for (let i = 0; i < 7; i++) k.play('blip', tb + i * 0.06, { f: ['A5', 'G5', 'F5', 'E5', 'D5', 'C5', 'B4'][i], gain: 0.25, minor: true }); k.play('impact', tb + 0.15, { gain: 0.6 }); k.play('stamp', tb + 0.2, { gain: 0.5 });
    // speed: wind rising, floor ticks, a lock click at top speed
    const ts = w(11, 'speed') - 0.1; k.play('whoosh', CUT.speed - 0.1, { dur: 0.4, gain: 0.3 }); k.noise(CUT.speed, { dur: ts - CUT.speed + 1.2, color: 'pink', filter: 'bandpass', f: [[0, 500], [ts - CUT.speed, 1500]], q: 0.7, gain: 0.12, a: 0.2 });
    for (let i = 0; i < 5; i++) k.play('tock', lerp(CUT.speed + 0.1, w(11, 'five') + 0.25, (i + 1) / 5), { f: 600 + i * 60, gain: 0.3 }); k.play('click', ts, { f: 1500, gain: 0.8 }); k.play('ding', ts + 0.05, { f: 'A6', gain: 0.25 }); k.play('pop', w(11, 'sixty'), { gain: 0.25 });
    // chute: wind softens, a cloth flap as the legs spread, a purr
    k.play('paper', w(12, 'spreads') - 0.1, { dur: 0.4, gain: 0.25 }); k.tone(w(12, 'relaxes') - 0.1, { f: 26, type: 'sawtooth', dur: 2.2, gain: 0.05, filter: 'lowpass', f2: 300 }); k.play('pop', w(12, 'relaxes'), { gain: 0.3 }); k.play('sparkle', w(12, 'parachute') - 0.1, { n: 4, gain: 0.2 });
    // vet: door bell, soft paws, dashed outlines pop quietly
    k.play('whoosh', CUT.vet - 0.1, { dur: 0.4, gain: 0.3 }); k.play('bell', CUT.vet + 0.4, { f: 'C6', gain: 0.12 }); for (let i = 0; i < 5; i++) k.play('blip', w(13, 'never') - 0.15 + i * 0.1, { f: 'E5', gain: 0.12, minor: true }); k.play('pop', w(13, 'never') + 0.15, { gain: 0.3 });
    // end: the screen slides and clicks shut; buttons pop
    k.play('whoosh', CUT.end - 0.1, { dur: 0.4, gain: 0.3 }); const tsh = w(14, 'screen') - 0.25; k.noise(tsh, { dur: 0.5, color: 'pink', filter: 'bandpass', f: [[0, 600], [0.5, 1400]], q: 1, gain: 0.18, a: 0.02 }); k.play('click', tsh + 0.55, { f: 1200, gain: 0.8 }); k.play('tock', tsh + 0.55, { f: 420, gain: 0.4 });
    k.play('pop', w(14, 'landed') - 0.2, { gain: 0.35 }); k.play('pop', w(14, 'landed') - 0.08, { gain: 0.35 }); meow(w(14, 'feet') + 0.3, 0.22);
    k.play('whoosh', CUT.loop, { dur: 0.5, gain: 0.3 });
  }
  function thumbnail(g, Wc, Hc) { explainer(g, Wc, Hc, 0.4); }
  window.explainer = explainer; window.scoreSound = scoreSound; window.thumbnail = thumbnail; window.VIDEO_W = W; window.VIDEO_H = HH;
})();
