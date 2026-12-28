(function () {
  const X = window.__SLOTH__, { T, B, P, W, HH, DURATION, C01, L, E, O, pop, w, st, cam, look, proj, wpos, S, SH, CUT, add, EXT, big, font, hideAll, climb, hang, sitBase, fitShadow, TREE, TREE2, HOLE, PELLETS, CHIPS, SL, BABY, MATE, JAG, MOTHS, TP, HEART, QM, SCALE, CHART, BARS, SPOTS, HALF, BX, setShake } = X;
  const sin = Math.sin, cos = Math.cos, PI = Math.PI, BY = TREE.branchY;
  const V3 = (x, y, z) => new T.Vector3(x, y, z);
  // shot table (word-keyed)
  add('wide', w(1, 'so') - 0.08); add('eats', w(2, 'it') - 0.08); add('sleeps', w(2, 'sleeps') - 0.06); add('birth', w(2, 'birth') - 0.08);
  add('down', w(3, 'but') - 0.08); add('down2', w(3, 'climbs') - 0.06); add('land', w(3, 'down') - 0.08); add('wiggle', w(4, 'it') - 0.08); add('dig', w(5, 'digs') - 0.06);
  add('drop', w(6, 'and') - 0.06); add('scale', w(6, 'third') - 0.12); add('eyes', w(7, 'thats') - 0.1); add('react', w(7, 'catch') - 0.08);
  add('chart', w(8, 'in') - 0.08); add('chart2', w(8, 'caught') - 0.06); add('pounce', w(9, 'on') - 0.08); add('branch', w(10, 'why') - 0.08); add('nobody', w(11, 'nobody') - 0.08);
  add('moths', w(12, 'idea') - 0.08); add('eggs', w(12, 'eggs') - 0.1); add('flyup', w(13, 'new') - 0.08); add('algae', w(13, 'algae') - 0.1); add('snack', w(14, 'maybe') - 0.08);
  add('idea2', w(15, 'idea') - 0.08); add('letter', w(15, 'love') - 0.08); add('smell', w(16, 'its') - 0.08); add('mate', w(16, 'ready') - 0.08); add('which', w(17, 'so') - 0.08); add('end', w(17, 'dating') - 0.1);

  // ---------- helpers ----------
  const holeW = HOLE.position;
  function pelletsIn(n, t0, t) { PELLETS.forEach((p, i) => { const tt = t0 + i * 0.16, u = C01((st(t) - tt) / 0.25); p.visible = i < n && st(t) >= tt; const a = i * 2.4, r = 0.25 + (i % 3) * 0.28; p.position.set(cos(a) * r, L(2.4, 0.05 + (i % 4) * 0.15, H.ease.in(u)), sin(a) * r); p.rotation.set(i * 0.7, i, 0); }); }
  function pelletsDone(n = 9) { pelletsIn(n, -99, 0); }
  function mothsOn(list, t) { MOTHS.forEach((m, i) => { const q = list[i]; m.g.visible = !!q; if (!q) return; m.g.position.copy(q.p); m.g.rotation.set(q.rx || 0, q.ry || 0, q.rz || 0); m.g.scale.setScalar(q.s || 1); m.flap(st(t) + i * 0.3, q.fly ? 1 : 0.15); }); }
  const backPt = (u, v) => SL.body.localToWorld(V3(u, v, -1.05)); // on the sloth's back
  function heartsPop(ctx, t, a, x, y, n = 3) { for (let i = 0; i < n; i++) { const k = pop(t, a + i * 0.15, 0.25); if (k <= 0) continue; const yy = y - ((t - a - i * 0.15) * 90) % 200; big(ctx, '♥', x + (i - 1) * 110, yy, 110, '#e0415a', k, (i - 1) * 0.2); } }
  function tag(ctx, s, x, y, col, sc, rot = -0.04) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = font(86); const tw = ctx.measureText(s).width + 70; ctx.fillStyle = col; ctx.strokeStyle = '#1b2a34'; ctx.lineWidth = 9; ctx.beginPath(); ctx.roundRect(-tw / 2, -62, tw, 124, 22); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < Math.floor(tw / 70); i++) { ctx.beginPath(); ctx.roundRect(-tw / 2 + 22 + i * 70, -78, 34, 16, 4); ctx.fill(); } ctx.fillStyle = '#1b2a34'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 5); ctx.restore(); }
  function arrowDash(ctx, x0, y0, x1, y1, k, col = '#f2cd37') { if (k <= 0) return; const x = L(x0, x1, k), y = L(y0, y1, k); ctx.save(); ctx.lineCap = 'round'; for (const [lw, c] of [[26, '#1b2a34'], [12, col]]) { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.setLineDash([34, 26]); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke(); } ctx.setLineDash([]); const a = Math.atan2(y - y0, x - x0); ctx.fillStyle = col; ctx.strokeStyle = '#1b2a34'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x + cos(a) * 30, y + sin(a) * 30); ctx.lineTo(x - cos(a - 0.6) * 50, y - sin(a - 0.6) * 50); ctx.lineTo(x - cos(a + 0.6) * 50, y - sin(a + 0.6) * 50); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }

  // ---------- 2: wide scale reveal ----------
  SH.wide = (t, k) => { hideAll2(); fitShadow([6, 10, 6], 40); climb(t, 6.5 - k * 0.3, { speed: 1.0 }); look([46 - k * 3, 30 + k * 1.5, 68 + k * 4], [6, 13, 2], 34, 0.01); };
  EXT.wide = (ctx, t) => { const p = proj(wpos(SL.head)); big(ctx, '↓', p[0] + 120, p[1] - 140, 120, '#f2cd37', pop(t, CUT.wide + 0.1, 0.22), 0.4); tag(ctx, 'ABOUT 1x A WEEK', 540, 360, '#f2cd37', pop(st(t), w(1, 'week') - 0.1, 0.25)); tag(ctx, 'THREE-TOED SLOTH', 540, 1150, '#ffffff', pop(st(t), CUT.wide + 0.3, 0.25), 0.03); };
  // ---------- 3: eats / sleeps / birth (up in the canopy) ----------
  const LEAF = B.one((b) => { b.plate(0, 0, 0, 2, 1, '#4b9a3e', { studs: true }); }); S.add(LEAF);
  const EGGS = []; for (let i = 0; i < 8; i++) { const m = new T.Mesh(new T.SphereGeometry(0.12, 10, 8), B.mat('#f4f0e4')); HOLE.add(m); EGGS.push(m); }
  const SCENT = []; for (let i = 0; i < 16; i++) { const m = new T.Mesh(B.cyl(0.55, 0.25, 16), B.mat('#f39ab0', { op: 0.55 })); S.add(m); SCENT.push(m); }
  const hideAll2 = () => { hideAll(); LEAF.visible = false; EGGS.forEach((e) => (e.visible = false)); SCENT.forEach((m) => (m.visible = false)); SPOTS.visible = false; };
  SH.eats = (t, k) => { hideAll2(); fitShadow([BX, BY - 2, 0], 14); hang(t, { chew: true, mouth: 0.2 + 0.2 * Math.abs(sin(st(t) * 8)), lx: 0.3 }); LEAF.visible = true; LEAF.position.copy(wpos(SL.arms[1].hd)).add(V3(0.4, -0.3, 0.9)); LEAF.rotation.set(1.1, 0.3, 0.4);
    const c = wpos(SL.head); look([BX + 6 - k * 0.5, BY - 6.5, 16 - k * 1.2], [BX + 2.6, BY - 3.2, 0], 30, 0.03); };
  SH.sleeps = (t, k) => { hideAll2(); fitShadow([BX, BY - 2, 0], 14); hang(t, { lid: 1, hx: 0.35 }); const c = wpos(SL.body); look([BX + 8 - k, BY - 5.5, 14], [BX + 2.4, BY - 3.0, 0], 30, -0.04); };
  EXT.sleeps = (ctx, t) => { const p = proj(wpos(SL.head)); for (let i = 0; i < 3; i++) { const u = ((st(t) - CUT.sleeps) * 0.9 + i / 3) % 1; big(ctx, 'Z', p[0] + 90 + u * 120, p[1] - 80 - u * 260, 70 + i * 22, '#ffffff', pop(t, CUT.sleeps + i * 0.15, 0.2), 0.2); } };
  SH.birth = (t, k) => { hideAll2(); fitShadow([BX, BY - 2, 0], 14); hang(t, { lx: -0.4, ly: -0.3 }); BABY.g.visible = true; const p = SL.body.localToWorld(V3(1.9, 1.2, -0.2)); BABY.g.position.copy(p).add(V3(0, -1.2, 0)); BABY.g.rotation.set(0, 0.25, 0);
    BABY.set({ t, hx: -0.25, ik: { arms: [[-1.4, 6.0, 0.2], [1.4, 6.2, 0.2]], legs: [[-1.3, 0.2, 0.9], [1.3, 0.3, 0.9]] }, bs: 2 }); BABY.g.scale.setScalar(Math.max(0.01, 0.42 * pop(st(t), CUT.birth + 0.05, 0.3)));
    const c = wpos(SL.body); look([BX + 6, BY + 0.5, 15 - k], [BX + 1.4, BY - 2.6, 0.6], 32, 0.02); };
  EXT.birth = (ctx, t) => { const p = proj(wpos(BABY.head)); big(ctx, '♥', p[0] + 110, p[1] - 140, 100, '#e0415a', pop(t, CUT.birth + 0.35, 0.25), 0.2); };
  // ---------- 4: down the trunk ----------
  SH.down = (t, k) => { hideAll2(); const y = L(24, 12, E(t, CUT.down, CUT.down2 + 0.2)); fitShadow([0, y, 3], 14); climb(t, y, { speed: 1.4, hx: 0.45, hy: -0.2 }); look([9, y + 4.5, 19], [0, y + 1.5, 2], 34, -0.04); };
  EXT.down = (ctx, t) => tag(ctx, 'EVERY ~8 DAYS', 540, 360, '#f2cd37', pop(st(t), w(3, 'week') - 0.1, 0.25));
  SH.down2 = (t, k) => { hideAll2(); const y = L(13, 4.5, E(t, CUT.down2, CUT.land)); fitShadow([0, 8, 3], 20); climb(t, y, { speed: 1.4, hx: 0.6, hy: 0.3 }); look([4.5, 1.0, 13], [0, 9 + 2 * k, 1.5], 44, 0.06); };
  SH.land = (t, k) => { hideAll2(); fitShadow([0, 4, 3], 12); const y = L(4.6, 3.4, O(st(t), CUT.land, CUT.land + 0.25)); climb(t, y, { speed: 0.6, hx: 0.5, hy: 0.4, q: { wide: k < 0.6 } }); setShake(k > 0.25 && k < 0.45 ? 1.5 : 0); look([6, 2.0, 19 - k * 0.6], [0, 5.2, 2], 36, 0); };
  // ---------- 5: wiggle, dig, drop ----------
  SH.wiggle = (t, k) => { hideAll2(); fitShadow([0, 3, 4], 12); sitBase(t, { wiggle: true, q: { mouth: 0.3, lid: 0.25 } }); look([3.5 + sin(t) * 0.5, 4.2, 15 - k * 0.8], [0, 3.6, 3.6], 34, 0.03 * sin(t * 3)); };
  EXT.wiggle = (ctx, t) => { for (let i = 0; i < 3; i++) { const kk = pop(t, CUT.wiggle + 0.15 + i * 0.3, 0.2); const u = (st(t) * 1.3 + i * 0.33) % 1; big(ctx, '♪', 230 + i * 300, 760 - u * 160, 110, i % 2 ? '#f2cd37' : '#ffffff', kk, sin(t * 6 + i) * 0.3); } };
  SH.dig = (t, k) => { hideAll2(); fitShadow([0, 2, 4], 10); sitBase(t, { q: { tailX: 0.35 * sin(st(t) * PI * 6), lx: 0.5, ly: -0.6, hx: 0.25 } });
    CHIPS.forEach((c, i) => { const u = ((st(t) - CUT.dig) * 1.6 + i / CHIPS.length) % 1, a = i * 1.9; c.visible = true; c.position.set(cos(a) * (0.8 + u * 2.6), 0.2 + u * 3.2 - u * u * 3.4, sin(a) * (0.8 + u * 2.6)); c.rotation.set(u * 6 + i, i, u * 4); });
    look([7.5, 4.0, 17 - k * 0.5], [0, 2.8, 3.8], 34, -0.03); };
  SH.drop = (t, k) => { hideAll2(); fitShadow([0, 2, 4], 10); sitBase(t, { q: { lid: 0.55, mouth: 0.15 } }); SL.g.position.y = 1.6; pelletsIn(9, CUT.drop + 0.1, t); look([4.5, 2.2, 15.5 - k * 0.4], [0, 2.9, 4.0], 34, 0.02); };
  // ---------- 6: up to a third, on a brick scale ----------
  const SC = SCALE.position;
  SH.scale = (t, k) => { hideAll2(); fitShadow([SC.x, 4, SC.z], 14); SL.g.position.set(SC.x, 2.55, SC.z - 0.5); SL.g.rotation.set(0, 0, 0); SL.set({ t, ik: { arms: [[-2.4, 1.8, 1.4], [2.4, 1.8, 1.4]], legs: [[-1.6, -0.9, 2.4], [1.6, -0.9, 2.4]], pole: { arms: [[-1, 0, 0], [1, 0, 0]], legs: [[-1, 1, 0], [1, 1, 0]] } }, wide: st(t) > w(6, 'third') + 0.1, mouth: 0.3 });
    PELLETS.forEach((p, i) => { p.visible = true; p.position.set(SC.x - 7 + (i % 3) * 0.9 - holeW.x, Math.floor(i / 3) * 0.62 - holeW.y, SC.z + 2 - holeW.z + (i % 2) * 0.4); });
    look([SC.x + 7, 8 - k * 0.6, SC.z + 21 - k], [SC.x - 1.5, 3.8, SC.z], 34, 0.02); };
  EXT.scale = (ctx, t) => { const d = proj(V3(SC.x, 0.75, SC.z + 4.85)), v = Math.round(L(0, 33, E(st(t), w(6, 'third') - 0.05, w(6, 'third') + 0.6)));
    ctx.save(); ctx.fillStyle = '#9be36c'; ctx.font = font(64); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('-' + v + '%', d[0], d[1]); ctx.restore(); tag(ctx, 'UP TO 1/3 GONE', 540, 360, '#f2cd37', pop(st(t), w(6, 'body') - 0.1, 0.25)); };
  // ---------- 7: danger ----------
  SH.eyes = (t, k) => { hideAll2(); fitShadow([-9, 3, 9], 14); JAG.g.visible = true; JAG.g.position.set(-9.4, 0, 6.2); JAG.g.rotation.y = 0.15; JAG.set({ t, crouch: 1, by: -1.25, squint: k < 0.6 ? 0.25 : 0.85, hx: 0.1 }); look([-7.6, 3.4, 26 - k * 2.2], [-9.2, 2.9, 10], 26, 0.0); };
  SH.react = (t, k) => { hideAll2(); fitShadow([0, 3, 4], 12); sitBase(t, { yaw: -0.25, q: { wide: true, lx: -0.9, hy: -0.5, mouth: 0.35, lid: 0 } }); setShake(k < 0.2 ? 1 : 0); const c = wpos(SL.head); look([c.x + 2.5, c.y + 0.8, c.z + 13 - k * 0.6], [c.x - 0.3, c.y - 0.6, c.z], 32, -0.05); };
  // ---------- 8: the study: a brick bar past the half line ----------
  const CH = CHART.position;
  const bars = (t, a) => BARS.forEach((b, i) => { const tt = a + i * 0.12; b.visible = i < 7 && st(t) >= tt; const u = C01((st(t) - tt) / 0.2); b.position.y = 0.4 + i * 1.2 + (1 - H.ease.out(u)) * 3; });
  SH.chart = (t, k) => { hideAll2(); fitShadow([CH.x, 5, CH.z], 14); bars(t, CUT.chart + 0.2); look([CH.x + 11 - k, 10, CH.z + 22 - k], [CH.x - 1, 6.6, CH.z], 34, 0.02); };
  EXT.chart = (ctx, t) => { const h = proj(V3(CH.x + 1.2, 0.4 + 6 * 1.2, CH.z + 2)); big(ctx, '1/2', h[0] + 110, h[1], 110, '#ffffff', 1, 0); tag(ctx, '1 STUDY: OVER HALF', 540, 360, '#f2cd37', pop(st(t), w(8, 'half') - 0.1, 0.25)); };
  SH.chart2 = (t, k) => { hideAll2(); fitShadow([CH.x, 5, CH.z], 14); bars(t, -99); SPOTS.visible = true; JAG.g.visible = true; JAG.g.position.set(CH.x + 6, 0.4, CH.z + 0.5); JAG.g.rotation.y = -0.5; JAG.set({ t, hy: 0.4 }); look([CH.x + 6 - k, 5.5, CH.z + 20], [CH.x + 1.8, 5.4, CH.z], 36, -0.03); };
  EXT.chart2 = (ctx, t) => tag(ctx, 'PREDATORS', 540, 360, '#e2a23a', pop(st(t), w(8, 'predators') - 0.1, 0.25));
  SH.pounce = (t, k) => { hideAll2(); fitShadow([-3, 3, 5], 16); sitBase(t, { yaw: -0.35, q: { wide: true, lx: -1, hy: -0.6, mouth: 0.4, lid: 0 } }); JAG.g.visible = true; const u = H.ease.out(C01((st(t) - CUT.pounce - 0.1) / 0.55));
    JAG.g.position.set(L(-10, -5.2, u), sin(u * PI * 0.8) * 3.5, L(9, 6.2, u)); JAG.g.rotation.set(0, 2.1, 0); JAG.set({ t, run: st(t) * 2.2, bx: -0.35 * u, squint: 1 }); setShake(u > 0.95 ? 1.2 : 0); look([8 - k, 5.0, 25 - k * 1.5], [-2.8, 4.0, 4.5], 38, -0.02); };
  // ---------- 9: why not from the branch? ----------
  SH.branch = (t, k) => { hideAll2(); fitShadow([BX, BY - 10, 0], 24); hang(t, { lx: 0.2, ly: -0.8, hx: 0.6 }); look([BX + 12 - k, BY - 10, 30], [BX - 0.5, BY - 11, 0], 40, 0.02); };
  EXT.branch = (ctx, t) => { const a = proj(SL.body.localToWorld(V3(0, -0.6, -1.0))), g = proj(V3(BX, 0.2, 0)); arrowDash(ctx, a[0], a[1] + 40, a[0], Math.min(g[1], 1330), O(st(t), CUT.branch + 0.15, CUT.branch + 0.8)); big(ctx, '?', a[0] + 190, a[1] + 300, 200, '#f2cd37', pop(t, w(10, 'branch') - 0.05, 0.25), 0.15); };
  SH.nobody = (t, k) => { hideAll2(); fitShadow([1.5, 3, 4], 14); sitBase(t, { arms: [[-3.6, 4.2, 1.2], [3.6, 4.2, 1.2]], q: { hz: 0.15 * sin(st(t) * 3), mouth: 0.2, ly: 0.5 } }); QM.visible = true; const u = pop(st(t), CUT.nobody + 0.1, 0.3); QM.scale.setScalar(Math.max(0.01, 0.62 * u)); QM.position.set(2.9, 0.2, 6.8); QM.rotation.y = -0.35 + 0.1 * sin(st(t) * 2);
    look([1.5 - k * 0.4, 5.2, 23 - k], [1.2, 4.4, 4.5], 38, 0.02); };
  // ---------- 10: idea one, moths and algae ----------
  SH.moths = (t, k) => { hideAll2(); fitShadow([0, 6, 3], 10); climb(t, 4.2, { speed: 0.4 }); const q = []; for (let i = 0; i < 4; i++) { const u = (st(t) - CUT.moths) * 0.25 + i * 0.23; q.push({ p: backPt(-1.0 + (i % 2) * 1.4 + 0.2 * sin(u * 6), 0.6 + i * 0.7 + 0.25 * cos(u * 5)), rx: PI / 2, rz: sin(u * 4) * 0.8, s: 1.7 }); } mothsOn(q, t);
    const c = backPt(0, 2.0); look([c.x + 3.5 - k * 0.3, c.y + 1.6, c.z + 10 - k * 0.5], [c.x, c.y + 0.5, c.z], 32, -0.03); };
  EXT.moths = (ctx, t) => tag(ctx, 'IDEA 1: MOTHS', 540, 360, '#f2cd37', pop(st(t), CUT.moths + 0.05, 0.25));
  SH.eggs = (t, k) => { hideAll2(); SL.g.visible = false; fitShadow([0, 1, 4], 8); pelletsDone(); const u = O(st(t), CUT.eggs, CUT.eggs + 0.35); mothsOn([{ p: V3(L(-1.5, 0.3, u), 0.2 + L(2.5, 0.75, u) + 0.4 * sin(u * PI), 4.4), ry: 0.6, s: 1.8, fly: u < 1 }], t);
    EGGS.forEach((e, i) => { const tt = CUT.eggs + 0.45 + i * 0.07; e.visible = st(t) >= tt; e.position.set(0.1 + (i % 4) * 0.22 - 0.2, 0.75 + Math.floor(i / 4) * 0.2, 0.15 + (i % 2) * 0.15); }); look([2.0, 4.2, 12.5 - k * 0.6], [0, 1.0, 4.3], 28, 0.02); };
  SH.flyup = (t, k) => { hideAll2(); const y0 = 1 + k * 5.5; fitShadow([0, y0 + 3, 3], 16); climb(t, 10.5, { speed: 0.4, hy: 0.3, hx: -0.4 }); const q = []; for (let i = 0; i < 5; i++) q.push({ p: V3(-1.6 + i * 0.9 + 0.5 * sin(st(t) * 3 + i), y0 + i * 0.6 + 0.4 * cos(st(t) * 4 + i), 5 + (i % 2)), rx: PI / 2 - 0.25, rz: 0.4 * sin(i), s: 0.9, fly: true }); mothsOn(q, t);
    look([5, y0 + 1.5, 17], [0, y0 + 2.8, 3], 36, -0.04); };
  SH.algae = (t, k) => { hideAll2(); fitShadow([0, 6, 3], 10); const al = O(st(t), CUT.algae + 0.05, CUT.algae + 1.2); climb(t, 4.2, { speed: 0.3, q: { algae: al } }); mothsOn([{ p: backPt(0.9, 2.6), rx: PI / 2, rz: 0.4, s: 1.6 }, { p: backPt(-0.8, 1.2), rx: PI / 2, rz: -0.7, s: 1.6 }], t); const c = backPt(0, 1.8); look([c.x - 3.2 + k * 0.4, c.y + 2.2, c.z + 10.5 - k * 0.5], [c.x, c.y + 0.6, c.z], 34, 0.03); };
  EXT.algae = (ctx, t) => tag(ctx, 'ALGAE', 540, 360, '#86ad44', pop(st(t), w(13, 'algae') - 0.05, 0.25));
  SH.snack = (t, k) => { hideAll2(); fitShadow([0, 3, 4], 12); const ch = st(t) > CUT.snack + 0.55; const rk = sin(st(t) * PI * 4) * 0.4; sitBase(t, { arms: [[-1.3, 6.1, -1.75], ch ? [0.5, 4.3, 1.6] : [-0.9 + rk, 2.6, 1.3]], q: { algae: 1, chew: ch, mouth: ch ? 0.25 : 0, ly: ch ? 0 : -0.8, lx: ch ? 0.2 : -0.3, hx: ch ? 0 : 0.35 } });
    const c = wpos(SL.head); look([c.x + 2.6, c.y + 0.4, c.z + 13.5 - k * 0.8], [c.x - 0.2, c.y - 1.0, c.z], 32, -0.02); };
  EXT.snack = (ctx, t) => tag(ctx, 'ALGAE SNACK?', 540, 360, '#86ad44', pop(st(t), CUT.snack + 0.1, 0.25));
  // ---------- 11: idea two, a love letter ----------
  SH.idea2 = (t, k) => { hideAll2(); SL.g.visible = false; fitShadow([0, 1, 4], 8); pelletsDone(); look([-2.6, 6.5, 19 - k * 0.6], [0, 2.4, 3.6], 30, -0.02); };
  EXT.idea2 = (ctx, t) => tag(ctx, 'IDEA 2: ?', 540, 360, '#f2cd37', pop(st(t), CUT.idea2 + 0.05, 0.25));
  SH.letter = (t, k) => { hideAll2(); SL.g.visible = false; fitShadow([0, 2, 4], 10); pelletsDone(); HEART.visible = true; const u = pop(st(t), CUT.letter + 0.08, 0.3); HEART.scale.setScalar(Math.max(0.01, 0.3 * u)); HEART.position.set(0, 1.0 + 1.6 * O(st(t), CUT.letter, CUT.letter + 0.8), 4.2); HEART.rotation.y = 0.15 * sin(st(t) * 2.5);
    look([1.2, 3.6, 17 - k * 0.8], [0, 2.6, 4.2], 30, 0.02); };
  EXT.letter = (ctx, t) => tag(ctx, 'LOVE LETTER?', 540, 360, '#e0415a', pop(st(t), w(15, 'letter') - 0.1, 0.25));
  const T2 = TREE2.g.position, MY = 9;
  SH.smell = (t, k) => { hideAll2(); SL.g.visible = false; fitShadow([-12, 6, 0], 26); pelletsDone(); MATE.g.visible = true; X.climbAt(MATE, T2.x, T2.z, 1.15, MY, t, { speed: 0.3, hy: -0.4, q: { bs: 1 } });
    const tgt = MATE.head.getWorldPosition(V3()); SCENT.forEach((m, i) => { const u = ((st(t) - CUT.smell) * 0.45 + i / SCENT.length) % 1; m.visible = true; m.position.set(L(holeW.x, tgt.x, u) + 0.6 * sin(i * 2 + u * 6), L(1, tgt.y, u) + 1.6 * sin(u * PI), L(holeW.z, tgt.z, u)); m.rotation.set(0.6 + i, i, 0.3); m.scale.setScalar(0.6 + 0.8 * sin(u * PI)); });
    look([-7 - k, 10, 30 - k * 1.5], [-15, 7, -3], 38, 0.02); };
  SH.mate = (t, k) => { hideAll2(); fitShadow([T2.x, MY + 3, T2.z], 14); MATE.g.visible = true; X.climbAt(MATE, T2.x, T2.z, 1.15, MY, t, { speed: 0.3, hy: -0.15, q: { wide: true, mouth: 0.25 } }); const c = wpos(MATE.head);
    SCENT.slice(0, 5).forEach((m, i) => { m.visible = true; const u = ((st(t) - CUT.mate) * 0.6 + i / 5) % 1; m.position.set(c.x + 4.5 - u * 2.0, c.y - 2.5 + u * 1.2 + 0.3 * sin(i), c.z + 0.5); m.scale.setScalar(0.5); });
    look([c.x + 6.5, c.y + 0.8, c.z + 9.5 - k * 0.8], [c.x + 0.2, c.y + 0.2, c.z], 32, 0.03); };
  EXT.mate = (ctx, t) => { const p = proj(wpos(MATE.head)); heartsPop(ctx, t, CUT.mate + 0.1, p[0], p[1] - 330); };
  // ---------- 12: which is it? ----------
  SH.which = (t, k) => { hideAll2(); fitShadow([0, 3, 4], 14); sitBase(t, { arms: [[-3.6, 4.4, 1.2], [3.6, 4.4, 1.2]], q: { algae: 1, hz: 0.18 * sin(st(t) * 2.5), mouth: 0.25, lx: sin(st(t) * 2) } });
    mothsOn([{ p: V3(-1.75 + 0.2 * sin(st(t) * 3), 7.3 + 0.3 * cos(st(t) * 4), 6.5), rx: PI / 2 - 0.3, rz: 0.4, s: 0.9, fly: true }], t); HEART.visible = true; HEART.scale.setScalar(0.17); HEART.position.set(2.1, 6.6 + 0.3 * sin(st(t) * 3), 6.5); HEART.rotation.y = -0.3;
    look([0.6, 5.0, 21 - k * 0.8], [0, 4.4, 4], 36, 0.01); };
  EXT.which = (ctx, t) => { big(ctx, 'MOTH FARM?', 540, 1110, 120, '#f2cd37', pop(st(t), w(17, 'moth') - 0.08, 0.25), -0.08); big(ctx, 'DATING PROFILE?', 540, 1260, 110, '#f39ab0', pop(st(t), w(17, 'or') - 0.05, 0.25), 0.08); };
  { const h0 = SH.hook; SH.hook = (t, k) => { hideAll2(); h0(t, k); }; }
  SH.end = (t, k) => { SH.hook(t - DURATION, k); };
  EXT.end = (ctx, t) => { big(ctx, 'COMMENT 👇', 540, 330, 120, '#f2cd37', pop(st(t), CUT.end + 0.25, 0.25)); };

  // ---------- sound ----------
  window.scoreSound = function (k) {
    const ORD = Object.entries(CUT).sort((a, b) => a[1] - b[1]);
    ORD.slice(1).forEach(([n, c]) => k.play('swish', c - 0.04, { dur: 0.1, gain: 0.14, minor: true }));
    k.play('pop', 0.02, { f: 240, gain: 0.35 });
    const click = (tt, g = 0.4) => k.play('click', tt, { gain: g });
    click(w(1, 'week') - 0.1); click(w(3, 'week') - 0.1); click(w(6, 'body') - 0.1); click(w(8, 'half') - 0.1); click(w(8, 'predators') - 0.1); click(CUT.moths + 0.05); click(w(13, 'algae') - 0.05); click(CUT.idea2 + 0.05); click(w(15, 'letter') - 0.1);
    for (let i = 0; i < 3; i++) k.play('blip', CUT.sleeps + 0.1 + i * 0.3, { f: 300 - i * 40, type: 'sine', dur: 0.2, gain: 0.18, minor: true });
    k.play('ding', CUT.birth + 0.3, { f: 'E6', gain: 0.3 });
    for (let i = 0; i < 10; i++) k.play('tick', CUT.down + 0.1 + i * 0.32, { gain: 0.2, minor: true });
    k.play('thud', CUT.land + 0.25, { f: 120, gain: 0.55 }); click(CUT.land + 0.25, 0.5);
    for (let i = 0; i < 6; i++) k.play('blip', CUT.wiggle + 0.12 + i * 0.25, { f: ['C5', 'E5', 'G5', 'E5', 'C5', 'G4'][i], type: 'triangle', dur: 0.14, gain: 0.25 });
    for (let i = 0; i < 6; i++) k.noise(CUT.dig + 0.08 + i * 0.25, { dur: 0.16, color: 'brown', filter: 'lowpass', f: 900, gain: 0.3, a: 0.01 });
    for (let i = 0; i < 9; i++) k.play('pop', CUT.drop + 0.3 + i * 0.16, { f: 180 + (i % 3) * 30, gain: 0.35, minor: i > 0 });
    k.play('count', w(6, 'third') - 0.05, { dur: 0.6, gain: 0.22 });
    k.tone(CUT.eyes, { f: 55, type: 'sine', dur: 2.2, gain: 0.3, a: 0.3, hold: 1.4 }); k.play('riser', CUT.eyes + 0.3, { dur: 1.6, gain: 0.15 }); k.play('impact', CUT.react, { gain: 0.45 });
    for (let i = 0; i < 7; i++) click(CUT.chart + 0.2 + i * 0.12, 0.3);
    k.play('whoosh', CUT.pounce + 0.1, { dur: 0.5, gain: 0.45 }); k.play('impact', CUT.pounce + 0.62, { gain: 0.5 });
    k.play('whoosh', CUT.branch + 0.15, { dur: 0.6, gain: 0.25 }); k.play('blip', w(10, 'branch') - 0.05, { f: 'A4', type: 'triangle', dur: 0.2, gain: 0.3 });
    k.play('pop', CUT.nobody + 0.1, { f: 300, gain: 0.45 }); click(CUT.nobody + 0.15, 0.45); k.play('error', w(11, 'sure') - 0.05, { gain: 0.2 });
    for (let i = 0; i < 6; i++) k.play('blip', CUT.flyup + 0.1 + i * 0.12, { f: 900 + i * 80, type: 'sine', dur: 0.05, gain: 0.15, minor: true });
    for (let i = 0; i < 8; i++) k.play('pop', CUT.eggs + 0.45 + i * 0.07, { f: 900 + i * 40, gain: 0.2, minor: true });
    k.play('sparkle', w(13, 'algae') - 0.05, { n: 5, gain: 0.25 }); for (let i = 0; i < 4; i++) k.play('tock', CUT.snack + 0.6 + i * 0.18, { f: 260, gain: 0.25, minor: true });
    k.play('success', w(15, 'love') - 0.05, { f: 'G5', gain: 0.35 }); k.play('sparkle', CUT.mate + 0.1, { n: 4, gain: 0.3 }); k.play('ding', w(16, 'mate') - 0.02, { f: 'C6', gain: 0.3 });
    k.play('blip', w(17, 'moth') - 0.05, { f: 'C5', type: 'triangle', dur: 0.18, gain: 0.3 }); k.play('blip', w(17, 'dating') - 0.05, { f: 'G5', type: 'triangle', dur: 0.18, gain: 0.3 });
  };
  const ORD = Object.entries(CUT).sort((a, b) => a[1] - b[1]);
  window.BEATS = ORD.map(([id, s], i) => ({ id, s, e: i + 1 < ORD.length ? ORD[i + 1][1] : DURATION }));
})();
