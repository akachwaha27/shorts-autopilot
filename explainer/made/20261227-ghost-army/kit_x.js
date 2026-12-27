// ===== Ghost Army Short additions: Normandy 1944 ink-and-wash, muted field palette (grey-blue sky, olive drab, wheat, earth). 1080x1920.
Object.assign(C, { od: '#646A45', odD: '#474B30', odL: '#8D9268', wheat: '#D8C48E', wheatD: '#B49C62', field: '#9DAA78', fieldD: '#6F7F55', hedge: '#4F6448',
  sky: '#AFBFCB', dusk: '#8E9CB0', rubber: '#5E6644', road: '#C9B79A', roadD: '#A08C6E', fr: '#5D6E8C', beret: '#2F3440', hot: '#E8B64A', stampR: '#9A3A2E' });
Object.assign(CAST, {
  gi1: { style: 'tunic', jac: C.od, leg: C.od, trim: C.odD, hs: 'crop', hair: '#5A3E28', hat: 'helmet', hatc: '#5A6040', head: 'square', belt: '#7A6A48', boots: 1 },
  gi2: { style: 'tunic', jac: '#6D6A47', leg: '#6D6A47', trim: C.odD, hs: 'crop', hair: '#C29A5A', hat: 'helmet', hatc: '#585E3E', head: 'egg', belt: '#7A6A48', boots: 1 },
  gi3: { style: 'tunic', jac: '#5F6743', leg: '#5F6743', trim: C.odD, hs: 'crop', hair: '#2E241E', hat: 'helmet', hatc: '#5C623F', head: 'round', belt: '#7A6A48', boots: 1 },
  gi4: { style: 'tunic', jac: '#6A6E49', leg: '#6A6E49', trim: C.odD, hs: 'crop', hair: '#8A5A34', hat: 'helmet', hatc: '#596040', head: 'long', belt: '#7A6A48', boots: 1, mou: '#8A5A34' },
  gicap: { style: 'tunic', jac: C.od, leg: C.od, trim: C.odD, hs: 'crop', hair: '#4A3327', hat: 'flat', hatc: C.odD, head: 'egg', belt: '#7A6A48', boots: 1 },
  gicap2: { style: 'tunic', jac: '#6D6A47', leg: '#6D6A47', trim: C.odD, hs: 'crop', hair: '#B98E52', hat: 'flat', hatc: C.odD, head: 'long', belt: '#7A6A48', boots: 1 },
  fr1: { style: 'work', jac: C.fr, shirt: C.white, leg: '#4E4A44', scarf: C.redL, hs: 'crop', hair: '#3A2C24', hat: 'skull', hatc: C.beret, head: 'long', mou: '#3A2C24' },
  fr2: { style: 'work', jac: '#8A6E52', shirt: '#E8DCC4', leg: '#4E4A44', scarf: C.royL, hs: 'crop', hair: '#9A8E7A', hat: 'flat', hatc: '#5A4A3C', head: 'round', age: 1 }
});
const GIS = ['gi1', 'gi2', 'gi3', 'gi4'];
// ---------- the Sherman (side view, facing right). origin = ground under its middle. ~1000 long, ~410 high.
// o: rubber 0..1 (seams, valve, softer), dent {x, y, r, k} a press, sag (droop of the barrel), squash (vertical), star
function tank(ctx, x, y, s = 1, o = {}) { const col = o.col || C.od, d = shadeHex(col, -0.3), l = shadeHex(col, 0.3), rb = o.rubber || 0, sq = o.squash || 0;
  g(ctx, x, y, s, (c) => { c.scale(o.dir || 1, 1 - sq); const wob = rb * Math.sin(NOW * 5.3) * 3;
    // tracks + wheels
    S(c, box(-470, -150, 940, 150, 74), '#4B4A3C', { lw: 5, seed: 7 });
    for (let i = 0; i < 6; i++) { const X = -330 + i * 132; S(c, ell(X, -62, 46), '#6A6853', { lw: 4, seed: i }); flat(c, ell(X, -62, 16), '#3C3B30'); }
    S(c, ell(-410, -82, 40), '#6A6853', { lw: 4 }); S(c, ell(410, -86, 46), '#6A6853', { lw: 4 });
    if (!rb) for (let i = 0; i < 22; i++) { const X = -440 + i * 42 + ((NOW * (o.roll || 0) * 60) % 42); L(c, [[X, -150], [X + 8, -138]], 3, '#2E2D24', { solid: true }); }
    // hull with sponson + sloped glacis
    S(c, `M-478 -138 L-470 -246 Q-300 -262 ${-40 + wob} -262 L262 -264 Q330 -250 470 -182 L486 -140 Z`, col, { lw: 6, seed: 11, shade: 'M-500 -160 L500 -160 L500 -120 L-500 -120Z' });
    L(c, [[-470, -196], [440, -196]], 3, d, { solid: true });
    // turret
    c.save(); c.translate(0, wob * 0.6);
    S(c, `M-190 -250 Q-214 -372 -70 -392 L110 -394 Q224 -386 236 -300 L246 -250 Z`, col, { lw: 6, seed: 13, shade: 'M-220 -290 L260 -290 L260 -240 L-220 -240Z' });
    S(c, box(-110, -424, 120, 36, 14), col, { lw: 4 }); S(c, ell(-50, -426, 54, 12), d, { lw: 3 });
    // gun (a rubber gun droops a little)
    const sag = (o.sag || 0) * 40; S(c, `M230 -348 L640 ${-344 + sag} L640 ${-318 + sag} L232 -318 Z`, col, { lw: 5, seed: 15 }); S(c, box(626, -352 + sag, 34, 40, 6), d, { lw: 4 });
    S(c, box(200, -366, 60, 66, 10), d, { lw: 4 });
    c.restore();
    // star (US Army marking) on the hull side
    if (o.star !== false) { curve(c, ell(-150, -200, 46), 6, C.white, { solid: true }); S(c, starPath(-150, -200, 40, 5, 0.42), C.white, { lw: 2.5 }); }
    if (rb > 0) { c.save(); c.globalAlpha *= rb; // rubber: glued seams, wrinkles, a valve
      for (const pth of ['M-470 -246 Q-200 -230 120 -246 Q300 -240 470 -182', 'M-180 -310 Q20 -298 236 -312', 'M-470 -160 Q0 -170 470 -160']) curve(c, pth, 4, shadeHex(col, -0.42), { solid: true });
      for (let i = 0; i < 7; i++) curve(c, `M${-420 + i * 130} -240 q20 26 4 50`, 3, shadeHex(col, -0.35), { solid: true });
      S(c, box(-500, -230, 30, 26, 6), '#2E2D24', { lw: 3 }); flat(c, ell(-500, -217, 6), C.wheat); c.restore(); }
    if (o.dent) { const q = o.dent; flat(c, ell(q.x, q.y, q.r * (1 + q.k * 0.3), q.r * 0.7), 'rgba(30,26,18,' + (0.28 * q.k) + ')'); curve(c, `M${q.x - q.r * 1.2} ${q.y - q.r * 0.6} Q${q.x} ${q.y + q.r * (0.3 + q.k)} ${q.x + q.r * 1.2} ${q.y - q.r * 0.6}`, 4, shadeHex(col, -0.45)); }
  }); }
// a GI with both arms raised, walking; used in the lift shots. hands land ~ y - 395*s
const lifter = (ctx, who, x, y, s, t, o = {}) => man(ctx, who, x, y, s, { dir: o.dir || 1, armL: o.armL || [2.85, 0.12], armR: o.armR || [2.85, 0.12], walk: o.walk == null ? 5.5 : o.walk, mouth: o.mouth || 'flat', brows: o.brows, lean: o.lean }, t);
// four GIs carrying the tank overhead (the hook picture). cx = centre, y = feet line
function liftGroup(ctx, cx, y, s, t, o = {}) { const bob = Math.abs(Math.sin(t * 2.75)) * 8 * s, xs = [-330, -110, 110, 330];
  // back two soldiers (behind tank's far side are hidden: all 4 in one row, tank drawn after so it sits on their hands)
  xs.forEach((dx, i) => lifter(ctx, GIS[i], cx + dx * s, y + (i % 2) * 6, s, t + i * 0.41, { mouth: o.mouth ? o.mouth[i] : (i === 1 ? 'smile' : 'flat') }));
  tank(ctx, cx, y - 392 * s - bob, s * 0.98, { rubber: o.rubber || 0, star: true, dent: o.dent, sag: o.sag });
  // hands again over the track so they read as holding it
  xs.forEach((dx, i) => { const hx = cx + dx * s + 4, hy = y - 386 * s - bob; S(ctx, ell(hx - 14 * s, hy, 17 * s, 13 * s), C.skin, { lw: 3 }); S(ctx, ell(hx + 16 * s, hy - 2, 17 * s, 13 * s), C.skin, { lw: 3 }); }); }
// bicycle (side view, facing right). origin at ground under bottom bracket
function bike(ctx, x, y, s = 1, o = {}) { g(ctx, x, y, s, (c) => { c.scale(o.dir || 1, 1); const sp = (o.spin == null ? NOW * 6 : o.spin);
  for (const X of [-150, 150]) { curve(c, ell(X, -90, 88), 9, C.dark); curve(c, ell(X, -90, 80), 3, C.greyD); for (let k = 0; k < 6; k++) { const a = sp + k * Math.PI / 6; L(c, [[X + Math.cos(a) * 78, -90 + Math.sin(a) * 78], [X - Math.cos(a) * 78, -90 - Math.sin(a) * 78]], 2, C.greyD, { solid: true }); } flat(c, ell(X, -90, 8), C.dark); }
  const col = o.col || '#7A3A30'; L(c, [[-150, -90], [0, -88], [-40, -230], [-150, -90]], 9, col); L(c, [[0, -88], [110, -240], [-40, -230]], 9, col); L(c, [[110, -240], [150, -90]], 9, col); L(c, [[110, -240], [120, -290], [80, -296]], 8, C.dark); S(c, box(-80, -250, 80, 18, 8), C.dark, { lw: 3 });
  S(c, box(160, -250, 70, 46, 6), C.wheatD, { lw: 3 }); for (let k = 0; k < 4; k++) flat(c, ell(170 + k * 15, -254, 9, 7), C.redL); }); }
// big field radio with a morse key
function radio(ctx, x, y, s = 1, t = NOW, o = {}) { g(ctx, x, y, s, (c) => { S(c, box(-170, -200, 340, 200, 14), C.od, { lw: 5 }); S(c, box(-140, -170, 160, 90, 8), '#2F3226', { lw: 4 }); for (let i = 0; i < 3; i++) { S(c, ell(70 + i * 0, -150 + i * 0, 0), null); } S(c, ell(90, -150, 26), C.odD, { lw: 4 }); L(c, [[90, -150], [90 + Math.cos(t * 2) * 18, -150 + Math.sin(t * 2) * 18]], 4, C.wheat); S(c, ell(90, -80, 20), C.odD, { lw: 4 }); for (let i = 0; i < 5; i++) { const h = 18 + 50 * Math.abs(Math.sin(t * 9 + i * 1.7)); flat(c, box(-128 + i * 28, -88 - h, 16, h, 3), C.hot); }
  L(c, [[150, -200], [210, -470]], 6, C.dark); flat(c, ell(210, -474, 10), C.dark); S(c, box(-120, 6, 140, 26, 6), C.dark, { lw: 3 }); const k = Math.sin(t * 22) > 0.3 ? 8 : 0; L(c, [[-50, 6 - k], [40, -6 - k]], 8, C.greyD); flat(c, ell(40, -8 - k, 12), C.dark); }); }
// loudspeaker half-track (side view, facing right)
function speakerTruck(ctx, x, y, s = 1, t = NOW, o = {}) { g(ctx, x, y, s, (c) => { S(c, box(-360, -120, 480, 120, 56), '#3F3E33', { lw: 5 }); for (let i = 0; i < 4; i++) S(c, ell(-300 + i * 120, -54, 40), '#5E5C4B', { lw: 4 }); S(c, ell(250, -64, 64), '#3F3E33', { lw: 5 }); flat(c, ell(250, -64, 20), '#5E5C4B');
  S(c, 'M-380 -120 L-380 -300 L120 -300 L180 -230 L330 -220 L340 -120 Z', o.col || C.od, { lw: 6, seed: 3 }); S(c, 'M140 -290 L190 -232 L130 -232 Z', C.sky, { lw: 3 });
  S(c, box(-300, -420, 200, 140, 12), C.odD, { lw: 5 }); S(c, 'M-110 -440 L60 -520 L60 -180 L-110 -260 Z', C.greyD, { lw: 5 }); S(c, ell(60, -350, 34, 170), '#2F3226', { lw: 5 });
  if (o.waves !== false) for (let i = 0; i < 5; i++) { const q = ((t * 0.9 + i / 5) % 1); ctx.save(); c.globalAlpha *= (1 - q) * 0.9; curve(c, (p) => p.arc(60, -350, 80 + q * 900, -0.75, 0.75), 10 - q * 6, C.hot, { solid: true }); c.restore(); } }); }
// hand pump / air hose
const pump = (ctx, x, y, s, t) => g(ctx, x, y, s, (c) => { const u = 0.5 + 0.5 * Math.sin(t * 7); S(c, box(-40, -160, 80, 160, 10), C.odD, { lw: 4 }); L(c, [[0, -160], [0, -230 - u * 90]], 10, C.greyD); L(c, [[-60, -230 - u * 90], [60, -230 - u * 90]], 14, C.dark); S(c, box(-90, -10, 180, 20, 6), C.dark, { lw: 3 }); });
// spring scale with a dial
function scaleDial(ctx, x, y, s, v, label) { g(ctx, x, y, s, (c) => { S(c, box(-360, -60, 720, 60, 12), C.greyL, { lw: 5 }); S(c, box(-90, 0, 180, 320, 16), C.greyL, { lw: 5 }); S(c, ell(0, 170, 140), C.white, { lw: 6 }); for (let i = 0; i < 20; i++) { const a = -Math.PI * 0.75 + i / 19 * Math.PI * 1.5; L(c, [[Math.sin(a) * 120, 170 - Math.cos(a) * 120], [Math.sin(a) * (i % 5 ? 108 : 96), 170 - Math.cos(a) * (i % 5 ? 108 : 96)]], i % 5 ? 3 : 5, C.ink, { solid: true }); } const a = -Math.PI * 0.75 + clamp(v / 200) * Math.PI * 1.5; L(c, [[0, 170], [Math.sin(a) * 104, 170 - Math.cos(a) * 104]], 8, C.stampR); flat(c, ell(0, 170, 12), C.dark); if (label) txt(c, label, 0, 255, 46, { c: C.ink }); }); }
// easel with a half-painted landscape
function easel(ctx, x, y, s, t, o = {}) { g(ctx, x, y, s, (c) => { L(c, [[-120, 0], [0, -520]], 12, C.brown); L(c, [[120, 0], [0, -520]], 12, C.brown); L(c, [[0, -480], [40, 0]], 10, C.brownL); S(c, box(-190, -470, 380, 280, 6), C.white, { lw: 5 }); c.save(); c.clip(P(box(-180, -460, 360, 260))); flat(c, box(-180, -460, 360, 150), C.sky); flat(c, `M-180 -330 Q-60 -380 40 -340 Q120 -310 180 -350 L180 -200 L-180 -200Z`, C.field); const p = o.p == null ? 1 : o.p; for (let i = 0; i < 5; i++) if (p > i / 5) tank(c, -120 + i * 70, -260 + (i % 2) * 14, 0.07, { star: false }); c.restore(); L(c, [[-200, -186], [200, -186]], 10, C.brownL); }); }
// a manila folder stamped SECRET
function folder(ctx, x, y, s, o = {}) { g(ctx, x, y, s, (c) => { S(c, 'M-300 -200 L-120 -200 L-90 -240 L60 -240 L80 -200 L300 -200 L300 220 L-300 220 Z', '#D9BD84', { lw: 5 }); S(c, box(-280, -170, 560, 370, 6), '#E8D3A2', { lw: 4 }); for (let i = 0; i < 5; i++) flat(c, box(-220, -90 + i * 52, 300 + (i % 2) * 120, 14, 4), 'rgba(59,46,42,0.25)'); txt(c, o.title || '23RD HQ SPECIAL TROOPS', 0, -128, 40, { f: F.mono, c: C.ink, max: 520 }); }, o.rot || 0); }
// hedgerow (bocage) band
const hedge = (ctx, y, s = 1, seed = 2, col = C.hedge) => { for (let i = 0; i < 12; i++) { const x = -60 + i * 105 + hsh(i, seed) * 40, r = (70 + hsh(i, seed, 2) * 40) * s; S(ctx, ell(x, y - r * 0.5 + Math.sin(NOW + i) * 2, r, r * 0.7), [col, shadeHex(col, 0.12), shadeHex(col, -0.1)][i % 3], { lw: 4, seed: i + seed }); } };
// normandy field set: sky, poplars, hedgerows, wheat field. fy = field top
function normandy(ctx, t, o = {}) { const fy = o.fy || 1000; day(ctx, t, { sky: o.sky || C.sky, fy, n: 3, sx: o.sx == null ? 820 : o.sx, sy: 330, cy: 300, v: 0.6 }); hills(ctx, fy - 120, '#B7C2A4', 3, 70); for (let i = 0; i < 6; i++) poplar(ctx, 60 + i * 200 + hsh(i, 9) * 60, fy - 40, 0.55 + hsh(i, 4) * 0.2, C.hedge); hedge(ctx, fy - 6, 0.7, 5); torn(ctx, fy, o.field || C.wheat, { seed: 4, h: 20 }); for (let i = 0; i < 40; i++) { const x = hsh(i, 2) * VW, yy = fy + 40 + hsh(i, 3) * (VH - fy); curve(ctx, `M${x} ${yy} q8 -26 ${4 + Math.sin(t * 2 + i) * 6} -44`, 3, C.wheatD, { solid: true }); } if (o.road) torn(ctx, o.road, C.road, { seed: 7, h: 6 }); }
