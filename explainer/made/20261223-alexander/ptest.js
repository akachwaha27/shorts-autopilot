// node ptest.js chN : load the built page, print page stats, pen-ledger check, errors
const { chromium } = require('playwright'); (async () => { const c = process.argv[2]; const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', (e) => console.log('pageerror:', e.message));
  await p.goto(`file:///home/claude/xwork/20261223-alexander/${c}/out.render.html`); await p.waitForTimeout(600);
  const r = await p.evaluate(() => ({ st: window.PAGESTAT(), led: window.PENLEDGER(), D: window.DURATION }));
  require('fs').writeFileSync(`/home/claude/xwork/20261223-alexander/${c}/strokes.json`, JSON.stringify({ strokes: r.led.filter((x) => !x.drag) }));
  const bad = r.st.filter((s) => s.over > 0.05 || s.f < 0.4 || s.f > 1.95); console.log(c, 'pages', r.st.length, 'dur', r.D.toFixed(1), 'strokes', r.led.length, 'drags', r.led.filter((x) => x.drag).length);
  for (const s of bad) console.log('  page', s.id, 'a', s.a, 'b', s.b, 'f', s.f, 'over', s.over, 'n', s.n);
  let ov = 0; const L = r.led.slice().sort((a, b) => a.start - b.start); for (let i = 1; i < L.length; i++) if (L[i].start < L[i - 1].end - 1e-6 && L[i].scene === L[i - 1].scene) ov++; console.log('  overlaps', ov);
  await b.close(); })();
