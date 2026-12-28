const { chromium } = require('playwright');
(async () => { const c = process.argv[2], W = '/home/claude/xwork/20261228-prohibition'; const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', (e) => console.log('pageerror', e.message));
  await p.goto(`file://${W}/${c}/spotb.render.html`); await p.waitForTimeout(1200);
  const D = await p.evaluate(() => window.DURATION); const F = [];
  for (let t0 = 0; t0 < D; t0 += 20) F.push(...await p.evaluate(([a, z]) => { const cv = window._c || (window._c = Object.assign(document.createElement('canvas'), { width: 160, height: 90 })); const ctx = cv.getContext('2d'); const o = []; for (let t = a; t < z - 1e-6; t += 0.2) { window.SPOT = {}; window.explainer(ctx, 160, 90, t); o.push([+t.toFixed(2), { ...window.SPOT }]); } return o; }, [t0, Math.min(D, t0 + 20)]));
  const B = await p.evaluate(() => window.BEATS.map((x) => [x.id, x.s, x.e])); require('fs').writeFileSync(`${W}/${c}/spot.json`, JSON.stringify({ D, B, F })); const cnt = {}; F.forEach((x) => Object.keys(x[1]).forEach((k) => cnt[k] = (cnt[k] || 0) + 1)); console.log(c, F.length, JSON.stringify(cnt)); await b.close(); })();
