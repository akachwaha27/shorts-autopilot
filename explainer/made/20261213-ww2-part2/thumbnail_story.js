PH = [{ s: 0, e: 1, text: 'x', words: [['x', 0]] }];
DURATION = 2;
sc(0, (ctx, t) => {}, { lead: 0 });
kitExport({ thumbnail: (ctx) => {
  const t = 1.3;
  sky(ctx, t, { top: '#8FA3AC', bot: '#D9CDAE', n: 2 });
  ctx.fillStyle = '#7d8a68'; ctx.fillRect(0, 700, VW, 380);
  forest(ctx, 680, t, { n: 16, s: 1.25, seed: 5 });
  // tanks bursting out of the trees
  for (let i = 0; i < 3; i++) tank(ctx, 1080 + i * 300, 930 + i * 30, 1.5 - i * 0.15, C.slate, t);
  ctx.fillStyle = 'rgba(30,34,40,0.22)'; ctx.fillRect(0, 0, VW, VH);
  // shocked French soldier, huge, on the left, behind his useless wall
  bunker(ctx, 560, 1080, 2.2, {});
  PX(ctx, 'fsolF', 520, 1500, 3.1, { mouth: 'o', brows: 'up', eyes: 'wide', look: 1, sweat: true, bob: 0, noShadow: true }, 0.5);
  // headline words
  big(ctx, 'BEATEN BY', 1300, 170, 170, 1, { nopop: true, c: C.paper });
  ctx.save(); ctx.translate(1300, 380); ctx.rotate(-0.04); inkStyle(ctx, 16); ctx.fillStyle = C.red; rr(ctx, -470, -110, 940, 220, 20); ctx.fill(); ctx.stroke(); txt(ctx, 'A FOREST', 0, 8, 175, { c: C.white }); ctx.restore();
  // red arrow at the tanks
  inkStyle(ctx, 30); ctx.strokeStyle = C.red; ctx.beginPath(); ctx.moveTo(1500, 540); ctx.quadraticCurveTo(1560, 660, 1430, 760); ctx.stroke(); ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(1380, 800); ctx.lineTo(1400, 700); ctx.lineTo(1480, 760); ctx.closePath(); ctx.fill();
} });
