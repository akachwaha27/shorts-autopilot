// node spot.js chN -> chN/spot.json : per scene, which sound-making props it draws (at 25/50/75% of the scene)
const { chromium } = require('playwright');
(async () => { const c = process.argv[2], W = '/home/claude/xwork/20261224-pompeii'; const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', (e) => console.log('pageerror', e.message));
  await p.goto(`file://${W}/${c}/out.render.html`); await p.waitForTimeout(1500);
  const r = await p.evaluate(() => { const F = {}; const wrap = (name, test) => { const f = window[name]; if (typeof f !== 'function') return; window[name] = function (...a) { const k = test(...a); if (k) F[k] = 1; return f.apply(this, a); }; };
    wrap('flame', () => 'fire'); wrap('rFire', () => 'fire'); wrap('rRiver', () => 'water'); wrap('pGalley', () => 'water'); wrap('rShip', () => 'water');
    wrap('romRow', (ctx, who, x0, x1, y, s, o = {}) => (o.n || (Array.isArray(who) ? who.length : 5)) >= 7 ? 'crowd' : null); wrap('pPumiceFall', () => 'rain'); wrap('pSurge', () => 'rumble'); wrap('pCollapse', () => 'rumble'); wrap('pColumn', () => 'rumble');
    wrap('pStreet', () => 'amb'); wrap('pSky', (ctx, o = {}) => (!o.dark ? 'birds' : null));
    const cv = document.createElement('canvas'); cv.width = 480; cv.height = 270; const ctx = cv.getContext('2d'); const out = [];
    for (const s of window.BEATS) { for (const k in F) delete F[k]; for (const q of [0.25, 0.5, 0.75]) { try { window.explainer(ctx, 480, 270, s.s + (s.e - s.s) * q); } catch (e) { } } out.push({ id: s.id, s: s.s, e: s.e, f: Object.keys(F) }); } return out; });
  require('fs').writeFileSync(`${W}/${c}/spot.json`, JSON.stringify(r)); const cnt = {}; r.forEach((x) => x.f.forEach((k) => cnt[k] = (cnt[k] || 0) + 1)); console.log(c, r.length, JSON.stringify(cnt)); await b.close(); })();
