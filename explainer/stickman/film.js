// Zorbly film kit (Ashu, Dec 27 2026: "smoother animation, lighting, camera direction, more realistic nature").
// Canvas 2D helpers any story can use. Load with build.js --pre (concatenate with zorbly_stick.js if you use both:
//   cat explainer/stickman/zorbly_stick.js explainer/stickman/film.js > /tmp/pre.js; build.js ... --pre /tmp/pre.js).
// window.Film = { ease, spring, follow, Camera, light, grade, vignette, sky, sun, clouds, hills, grass, tree, particles,
//                 wind, godRays, contactShadow, smear, noise }
(function () {
  const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
  // ---------------- motion: easing, springs, follow-through ----------------
  const ease = {
    linear: (x) => x,
    inOut: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),     // default for camera moves
    out: (x) => 1 - Math.pow(1 - x, 3), in: (x) => x * x * x,
    sine: (x) => -(Math.cos(Math.PI * x) - 1) / 2,                                   // breathing, drifting
    back: (x) => { const c = 1.70158, c3 = c + 1; return 1 + c3 * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); },  // overshoot then settle (props landing, pop-ins)
    elastic: (x) => (x === 0 || x === 1 ? x : Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * (TAU / 3)) + 1),  // boing
    bounce: (x) => { const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375; return n * (x -= 2.625 / d) * x + 0.984375; },
  };
  // value of a keyframed track at time t: keys = [[t, value, easeName?], ...]; value may be a number or an array
  function track(keys, t) { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const [t0, a] = keys[i - 1], [t1, b, e] = keys[i], u = (ease[e || 'inOut'])((t - t0) / (t1 - t0)); return Array.isArray(a) ? a.map((v, k) => lerp(v, b[k], u)) : lerp(a, b, u); } return keys[keys.length - 1][1]; }
  // closed-form damped spring step response: how a value settles after a jump at t0 (overshoot = follow-through)
  function spring(t, t0, from, to, freq = 3, damp = 0.35) { if (t < t0) return from; const x = t - t0, w = TAU * freq, wd = w * Math.sqrt(1 - damp * damp); return to + (from - to) * Math.exp(-damp * w * x) * (Math.cos(wd * x) + (damp * w / wd) * Math.sin(wd * x)); }
  // lagging copy of a motion signal f(t): secondary motion for hair, tails, antennas, cloth (sample f a little in the past)
  const follow = (f, t, lag = 0.08) => f(t - lag);
  // smooth value noise (deterministic): handheld drift, wind gusts, flicker
  function noise(x, seed = 0) { const h = (n) => { const s = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453; return s - Math.floor(s); }; const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(h(i), h(i + 1), u) * 2 - 1; }

  // ---------------- camera ----------------
  // const cam = Film.Camera({ keys: [[0, [540, 960, 1, 0]], [2, [600, 900, 1.25, -0.03], 'inOut']], hand: 1, W, H });
  // cam.begin(ctx, t); ...draw the world in world px...; cam.end(ctx);   kick: cam.shake(t, tHit, strength)
  // keys: [time, [focusX, focusY, zoom, rollRadians], ease]; hand: handheld amount (0 locked off, 1 subtle, 2 nervous)
  function Camera(o) { const W = o.W || 1080, H = o.H || 1920; const hits = [];
    return {
      at(t) { const [x, y, z, r] = track(o.keys, t); const h = o.hand ?? 1; let sx = noise(t * 0.7, 1) * 6 * h, sy = noise(t * 0.6, 2) * 6 * h, sr = noise(t * 0.5, 3) * 0.004 * h;
        for (const [th, k] of hits) if (t >= th) { const d = Math.exp(-(t - th) * 9) * k; sx += noise(t * 40, 7) * 26 * d; sy += noise(t * 40, 8) * 26 * d; sr += noise(t * 40, 9) * 0.02 * d; }
        return { x: x + sx, y: y + sy, z, r: r + sr }; },
      shake(tHit, strength = 1) { hits.push([tHit, strength]); return this; },
      begin(c, t) { const p = this.at(t); c.save(); c.translate(W / 2, H / 2); c.rotate(p.r); c.scale(p.z, p.z); c.translate(-p.x, -p.y); return p; },
      end(c) { c.restore(); },
    }; }
  // Shot grammar cheat sheet (use these as key values):
  //  establish: zoom 0.9-1, slow push 4-6 % over the shot | punch-in: zoom +25-40 % in 0.15 s with ease 'out' on a hit/reveal
  //  reaction: medium close-up (zoom 1.6-2.2 on the face), tiny push | dutch: roll +-0.06..0.12 rad for unease or comedy panic
  //  low angle (hero/villain): focus below the subject, zoom 1.2 | over-the-shoulder: foreground shape blurred at frame edge
  //  whip pan: move focus 800+ px in 0.12 s with 'in' then smear() | follow: focus = subject x lagged with follow()

  // ---------------- lighting ----------------
  // presets: morning | noon | golden | dusk | night | indoor | lamp | storm | studio
  const LIGHTS = {
    morning: { dir: -0.6, key: 'rgba(255,236,200,0.18)', shade: 'rgba(40,60,110,0.18)', amb: 'rgba(255,245,230,0.06)', vig: 0.22 },
    noon: { dir: 0.0, key: 'rgba(255,255,240,0.10)', shade: 'rgba(30,40,80,0.12)', amb: 'rgba(255,255,255,0)', vig: 0.15 },
    golden: { dir: 0.7, key: 'rgba(255,190,110,0.30)', shade: 'rgba(80,40,90,0.22)', amb: 'rgba(255,170,90,0.10)', vig: 0.30 },
    dusk: { dir: 0.8, key: 'rgba(255,140,120,0.22)', shade: 'rgba(40,30,90,0.32)', amb: 'rgba(120,90,170,0.14)', vig: 0.38 },
    night: { dir: -0.4, key: 'rgba(150,180,255,0.14)', shade: 'rgba(10,15,45,0.45)', amb: 'rgba(30,40,100,0.30)', vig: 0.50 },
    indoor: { dir: -0.5, key: 'rgba(255,225,180,0.16)', shade: 'rgba(40,40,70,0.20)', amb: 'rgba(255,230,200,0.05)', vig: 0.28 },
    lamp: { dir: 0.5, key: 'rgba(255,200,120,0.30)', shade: 'rgba(20,20,50,0.40)', amb: 'rgba(60,40,20,0.20)', vig: 0.48 },
    storm: { dir: -0.2, key: 'rgba(200,210,230,0.10)', shade: 'rgba(30,35,50,0.38)', amb: 'rgba(60,70,90,0.25)', vig: 0.45 },
    studio: { dir: -0.5, key: 'rgba(255,255,255,0.12)', shade: 'rgba(0,0,0,0.12)', amb: 'rgba(0,0,0,0)', vig: 0.20 },
  };
  // full-frame light pass, drawn AFTER the scene (screen space): key-light wash from the light side, shade on the far side
  function light(c, W, H, preset = 'indoor', t = 0, o = {}) { const L = Object.assign({}, LIGHTS[preset] || LIGHTS.indoor, o);
    const lx = W / 2 + L.dir * W * 0.9, flick = L.flicker ? 1 + noise(t * 9, 5) * 0.12 * L.flicker : 1;
    c.save(); c.globalCompositeOperation = 'source-over';
    let g = c.createRadialGradient(lx, H * 0.2, 50, lx, H * 0.35, Math.max(W, H) * 1.1); g.addColorStop(0, L.key.replace(/[\d.]+\)$/, (m) => (parseFloat(m) * 0.7 * flick).toFixed(3) + ')')); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.globalCompositeOperation = 'screen'; c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'multiply'; const s = c.createLinearGradient(lx, 0, W - lx, 0); s.addColorStop(0, 'rgba(255,255,255,1)'); s.addColorStop(1, L.shade.replace('rgba', 'rgba')); c.fillStyle = s; c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'source-over'; c.fillStyle = L.amb; c.fillRect(0, 0, W, H);
    c.restore(); vignette(c, W, H, L.vig); }
  function vignette(c, W, H, k = 0.3) { const g = c.createRadialGradient(W / 2, H * 0.48, Math.min(W, H) * 0.35, W / 2, H / 2, Math.hypot(W, H) * 0.62); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${k})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  // colour grade: lift shadows toward a tint, gentle contrast (cheap: two blended fills)
  function grade(c, W, H, warm = 'rgba(255,190,140,0.10)', cool = 'rgba(40,70,120,0.10)') { c.save(); c.globalCompositeOperation = 'soft-light'; c.fillStyle = warm; c.fillRect(0, 0, W, H); const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, cool); c.globalCompositeOperation = 'multiply'; c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); }
  // shafts of light through a window or trees (screen blend), slowly breathing
  function godRays(c, x, y, ang, len, t, n = 5, col = 'rgba(255,230,170,0.10)') { c.save(); c.globalCompositeOperation = 'screen'; for (let i = 0; i < n; i++) { const a = ang + (i - n / 2) * 0.06, w = 40 + 30 * noise(i * 3 + t * 0.3, 11), al = 0.6 + 0.4 * noise(i + t * 0.5, 12); c.globalAlpha = al; c.fillStyle = col; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(a) * len - w, y + Math.cos(a) * len); c.lineTo(x + Math.sin(a) * len + w, y + Math.cos(a) * len); c.closePath(); c.fill(); } c.restore(); }
  // soft contact shadow under anything standing on a surface (squashes when the subject is in the air)
  function contactShadow(c, x, y, w, air = 0, k = 0.22) { const s = 1 / (1 + air / 250); c.save(); const g = c.createRadialGradient(x, y, 2, x, y, w * s); g.addColorStop(0, `rgba(0,0,0,${k * s})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.scale(1, 0.22); c.beginPath(); c.arc(x, y / 0.22, w * s, 0, TAU); c.fill(); c.restore(); }

  // ---------------- nature ----------------
  const wind = (t, x = 0, gust = 1) => (Math.sin(t * 1.3 + x * 0.004) * 0.6 + noise(t * 0.4 + x * 0.001, 21) * 0.8) * gust; // -1..1, travels across x
  function sky(c, W, H, top = '#7fb6e8', bottom = '#dcefff') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  function sun(c, x, y, r, t, col = '#fff2c4') { c.save(); const g = c.createRadialGradient(x, y, r * 0.6, x, y, r * 4); g.addColorStop(0, 'rgba(255,240,190,0.55)'); g.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = g; c.fillRect(x - r * 4, y - r * 4, r * 8, r * 8); c.beginPath(); c.arc(x, y, r * (1 + Math.sin(t * 2) * 0.01), 0, TAU); c.fillStyle = col; c.fill(); c.restore(); }
  // clouds drift with parallax (depth 0..1: far clouds move slower and are paler)
  function clouds(c, W, t, y0 = 200, n = 5, depth = 0.5, col = '#ffffff') { c.save(); c.globalAlpha = 0.55 + depth * 0.4; c.fillStyle = col; for (let i = 0; i < n; i++) { const sp = 8 + depth * 22, x = ((i * 397 + t * sp) % (W + 600)) - 300, y = y0 + (i * 113 % 260), s = 0.6 + depth * 0.7 + (i % 3) * 0.15; for (const [dx, dy, r] of [[0, 0, 60], [55, -20, 70], [115, 0, 55], [60, 18, 60]]) { c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, TAU); c.fill(); } } c.restore(); }
  // rolling hills band (far layers lighter + bluer = atmospheric perspective); shift = camera x * parallax
  function hills(c, W, yBase, amp, col, shift = 0, seed = 1) { c.beginPath(); c.moveTo(-50, yBase + 600); for (let x = -50; x <= W + 50; x += 20) c.lineTo(x, yBase - amp * (0.6 + 0.4 * noise((x + shift) * 0.004, seed))); c.lineTo(W + 50, yBase + 600); c.closePath(); c.fillStyle = col; c.fill(); }
  // swaying grass blades along a ground line
  function grass(c, x0, x1, y, t, o = {}) { const col = o.color || '#5f9a4a', dark = o.dark || '#3f7a35', h = o.h || 34, gap = o.gap || 9; c.lineCap = 'round';
    for (let x = x0; x < x1; x += gap) { const r = Math.sin(x * 12.9898) * 43758.5453, k = r - Math.floor(r), hh = h * (0.6 + k * 0.7), sw = wind(t, x, o.gust || 1) * 10 * (0.6 + k);
      c.strokeStyle = k > 0.5 ? col : dark; c.lineWidth = 3 + k * 2; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + sw * 0.3, y - hh * 0.6, x + sw, y - hh); c.stroke(); } }
  // a tree whose crown sways and leaves shimmer; trunk stays rooted
  function tree(c, x, y, s, t, o = {}) { const sw = wind(t, x, o.gust || 1) * 0.04; c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = o.trunk || '#7a5537'; c.strokeStyle = '#141418'; c.lineWidth = 5; c.beginPath(); c.moveTo(-18, 0); c.quadraticCurveTo(-10, -120, -14 + sw * 200, -220); c.lineTo(14 + sw * 200, -220); c.quadraticCurveTo(10, -120, 18, 0); c.closePath(); c.fill(); c.stroke();
    c.rotate(sw); const cols = o.leaves || ['#4f8f45', '#5fa352', '#3f7a3a'];
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, r = 90 + (i % 3) * 18, jx = Math.cos(a) * 70 + noise(t * 2 + i, 31) * 3, jy = -260 + Math.sin(a) * 55 + noise(t * 2.3 + i, 32) * 3; c.beginPath(); c.arc(jx, jy, r * 0.7, 0, TAU); c.fillStyle = cols[i % 3]; c.fill(); c.stroke(); }
    c.restore(); }
  // particles: dust (indoor sunbeams), leaves, petals, rain, snow, fireflies, bubbles, sparks. Deterministic per t.
  function particles(c, W, H, kind, t, n = 40, o = {}) { c.save();
    for (let i = 0; i < n; i++) { const r1 = (Math.sin(i * 91.7) * 43758.5) % 1, r2 = (Math.sin(i * 47.3) * 12345.6) % 1, a = Math.abs(r1), b = Math.abs(r2);
      if (kind === 'dust') { const x = (a * W + noise(t * 0.2 + i, 41) * 60), y = (b * H + noise(t * 0.15 + i, 42) * 60); c.globalAlpha = 0.25 + 0.35 * (noise(t + i, 43) + 1) / 2; c.fillStyle = o.color || '#fff6dc'; c.beginPath(); c.arc(x, y, 1.5 + a * 2.5, 0, TAU); c.fill(); }
      else if (kind === 'leaves' || kind === 'petals') { const sp = 60 + a * 80, y = ((b * H + t * sp) % (H + 100)) - 50, x = a * W + Math.sin(t * 1.5 + i) * 60 + wind(t, a * W) * 80; c.save(); c.translate(x, y); c.rotate(t * (1 + a) * 2 + i); c.scale(1, Math.sin(t * 3 + i)); c.fillStyle = kind === 'leaves' ? ['#d9822b', '#c7602a', '#e2b33c', '#6f9a3f'][i % 4] : ['#f7c6d0', '#fbe0e6', '#f3a9ba'][i % 3]; c.beginPath(); c.ellipse(0, 0, 12, 6, 0, 0, TAU); c.fill(); c.restore(); }
      else if (kind === 'rain') { const sp = 1400 + a * 600, y = ((b * H + t * sp) % (H + 200)) - 100, x = (a * W + t * 120) % W; c.strokeStyle = 'rgba(200,220,255,0.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 8, y + 34); c.stroke(); }
      else if (kind === 'snow') { const sp = 50 + a * 60, y = ((b * H + t * sp) % (H + 50)) - 25, x = a * W + Math.sin(t + i) * 30; c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.arc(x, y, 2 + a * 4, 0, TAU); c.fill(); }
      else if (kind === 'fireflies') { const x = a * W + noise(t * 0.3 + i, 51) * 120, y = b * H + noise(t * 0.25 + i, 52) * 120, k = Math.max(0, Math.sin(t * 2 + i * 1.7)); const g = c.createRadialGradient(x, y, 0, x, y, 18); g.addColorStop(0, `rgba(255,240,140,${0.9 * k})`); g.addColorStop(1, 'rgba(255,240,140,0)'); c.fillStyle = g; c.fillRect(x - 18, y - 18, 36, 36); }
      else if (kind === 'bubbles') { const sp = 80 + a * 120, y = H - ((b * H + t * sp) % (H + 60)) + 30, x = a * W + Math.sin(t * 2 + i) * 20; c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 4 + a * 10, 0, TAU); c.stroke(); }
      else if (kind === 'sparks') { const life = (t * 1.5 + a) % 1, x = (o.x ?? W / 2) + Math.cos(i) * life * 220, y = (o.y ?? H / 2) + Math.sin(i) * life * 220 + life * life * 180; c.globalAlpha = 1 - life; c.fillStyle = '#ffd25a'; c.fillRect(x, y, 4, 4); } }
    c.restore(); }
  // fake motion blur for fast moves: call draw(c, tt) several times back in time at low alpha before the final frame
  function smear(c, draw, t, span = 0.04, n = 4) { for (let i = n; i >= 1; i--) { c.save(); c.globalAlpha = 0.12; draw(c, t - span * i / n); c.restore(); } draw(c, t); }


  // ---------------- reference-study tools (Dec 28 2026: @avenuanimations, @ricoanimations, 3D creature short) ----------------
  // depth of field: draw a foreground layer blurred (over-the-shoulder heads, a prop close to the lens)
  function dof(c, px, draw) { c.save(); c.filter = 'blur(' + px + 'px)'; draw(c); c.restore(); }
  // a dark, blurred head-and-shoulder silhouette at the frame edge: instant depth for any two-shot (screen px)
  function fgHead(c, x, y, r, t = 0, o = {}) { dof(c, o.blur ?? 10, (cc) => { cc.fillStyle = o.color || 'rgba(40,40,46,0.92)'; cc.beginPath(); cc.ellipse(x + Math.sin(t * 1.3) * 4, y, r, r * 0.98, 0, 0, TAU); cc.fill(); cc.beginPath(); cc.ellipse(x, y + r * 1.9, r * 1.5, r * 1.1, 0, 0, TAU); cc.fill(); }); }
  // POV targeting reticle: four corner brackets that lock onto a target (k 0..1: 0 = loose 1.7x, 1 = locked with a snap)
  function reticle(c, x, y, w, h, k = 1, o = {}) { const s = 1 + 0.7 * (1 - ease.back(clamp(k))), hw = w * s / 2, hh = h * s / 2, L = Math.min(w, h) * 0.22;
    c.save(); c.strokeStyle = o.color || '#ffffff'; c.lineWidth = o.lw || 7; c.lineCap = 'square'; c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowBlur = 6;
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.beginPath(); c.moveTo(x + sx * hw, y + sy * (hh - L)); c.lineTo(x + sx * hw, y + sy * hh); c.lineTo(x + sx * (hw - L), y + sy * hh); c.stroke(); }
    c.restore(); }
  // whoosh flash: a near-white frame with motion streaks, for the 1-3 frames between two fast shots (k 0..1 over the flash)
  function flash(c, W, H, k, t = 0, o = {}) { const a = Math.sin(clamp(k) * Math.PI); c.save(); c.globalAlpha = a * (o.alpha ?? 0.92); c.fillStyle = o.color || '#f4f4f2'; c.fillRect(0, 0, W, H);
    c.globalAlpha = a * 0.5; c.strokeStyle = 'rgba(120,120,130,0.6)'; c.lineWidth = 3; const ang = o.angle ?? -0.9;
    for (let i = 0; i < 18; i++) { const r1 = Math.abs(Math.sin(i * 91.7) * 43758.5) % 1, x = r1 * W, y = (i / 18) * H + Math.sin(t * 30 + i) * 20, len = 160 + r1 * 260; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len); c.stroke(); }
    c.restore(); }
  // zoom (speed) lines around a point: an object rushing at the lens, a reveal, a shock
  function zoomLines(c, cx, cy, t, o = {}) { const n = o.n || 24, r0 = o.r0 || 300, span = o.span || 900; c.save(); c.strokeStyle = o.color || 'rgba(255,255,255,0.6)'; c.lineWidth = o.lw || 7; c.lineCap = 'round';
    for (let k = 0; k < n; k++) { const a = k * TAU / n + 0.13, r = r0 + ((t * (o.speed || 2200) + k * 137) % span); c.beginPath(); c.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); c.lineTo(cx + Math.cos(a) * (r + 150), cy + Math.sin(a) * (r + 150)); c.stroke(); }
    c.restore(); }
  window.Film = { ease, track, spring, follow, noise, Camera, LIGHTS, light, vignette, grade, godRays, contactShadow, wind, sky, sun, clouds, hills, grass, tree, particles, smear, dof, fgHead, reticle, flash, zoomLines, version: '1.1' };
})();
