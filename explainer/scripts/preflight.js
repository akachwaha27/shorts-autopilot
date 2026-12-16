// Pre-flight check for a built chapter (or Short) BEFORE the full render (idea borrowed from KeyFrame's pre-flight
// agent, Dec 14 2026). Catches in ~20 s what otherwise only shows up after a 15-minute render:
//  - the page throws while loading or while drawing any scene (wrong line prefix / word, typo in a helper)
//  - an unknown sound name in scoreSound (render.js only throws on it AFTER the whole video is rendered)
//  - a frame that is almost one flat colour at a cut or mid-scene (scene opened on a bare background)
//  - DURATION missing / scenes shorter than 0.4 s or longer than 15 s (a still stretch)
// usage: node scripts/preflight.js <out.render.html> [more.render.html ...]   exit code 1 if anything FAILs
const { chromium } = (() => { for (const m of [process.env.PLAYWRIGHT_MODULE, 'playwright', '/opt/npm-tools/node_modules/playwright']) { if (!m) continue; try { return require(m); } catch (e) { /* next */ } } throw new Error('playwright not found'); })();
const fs = require('fs'), path = require('path');
const SOUNDS = new Set([...fs.readFileSync(path.join(__dirname, '..', 'lib', 'sound.js'), 'utf8').matchAll(/^\s+(\w+): \(t, o\) =>/gm)].map((m) => m[1]));
(async () => {
  const files = process.argv.slice(2); if (!files.length) { console.error('usage: node scripts/preflight.js <out.render.html> ...'); process.exit(2); }
  const browser = await chromium.launch(); let bad = 0;
  for (const f of files) {
    const fails = [], warns = [], page = await browser.newPage({ viewport: { width: 400, height: 300 } });
    page.on('pageerror', (e) => fails.push('page error: ' + e.message));
    await page.route('**/fonts.googleapis.com/**', (r) => r.fulfill({ contentType: 'text/css', body: '' }));
    await page.goto('file://' + path.resolve(f)); await page.evaluate(() => window.READY).catch(() => {});
    const info = await page.evaluate(() => {
      const out = { D: window.DURATION, beats: (window.BEATS || []).map((b) => [b.id, b.s, b.e]), sounds: [], soundErr: null, frames: [] };
      try { const k = { play: (n) => out.sounds.push(n), tone: () => {}, bed: () => {}, noise: () => {}, withMinor: (f) => f() }; if (window.scoreSound) window.scoreSound(k); } catch (e) { out.soundErr = e.message; }
      const cv = document.getElementById('cv'), ctx = cv.getContext('2d', { willReadFrequently: true }), sm = document.createElement('canvas'); sm.width = 96; sm.height = 54; const sc = sm.getContext('2d', { willReadFrequently: true });
      const probe = (t) => { try { window.seek(t); } catch (e) { return { t, err: e.message }; } sc.drawImage(cv, 0, 0, 96, 54); const d = sc.getImageData(0, 0, 96, 54).data; let s = 0, s2 = 0, n = 0; for (let i = 0; i < d.length; i += 4) { const v = 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]; s += v; s2 += v * v; n++; } const m = s / n; return { t, sd: Math.sqrt(Math.max(0, s2 / n - m * m)) }; };
      const ts = [0]; for (const b of out.beats) { ts.push(b[1] + 0.08, (b[1] + b[2]) / 2); } ts.push(Math.max(0, (window.DURATION || 1) - 0.1));
      for (const t of ts) out.frames.push(probe(t));
      return out;
    });
    if (!(info.D > 0)) fails.push('window.DURATION missing');
    if (info.soundErr) fails.push('scoreSound threw: ' + info.soundErr);
    const unknown = [...new Set(info.sounds.filter((n) => !SOUNDS.has(n)))]; if (unknown.length) fails.push('unknown sound names: ' + unknown.join(', '));
    for (const fr of info.frames) { if (fr.err) fails.push(`draw error at ${fr.t.toFixed(2)}s: ${fr.err}`); else if (fr.sd < 6) warns.push(`near-flat frame at ${fr.t.toFixed(2)}s (contrast ${fr.sd.toFixed(1)}): a scene may open on a bare background`); }
    for (const [id, s, e] of info.beats) { const d = e - s; if (d < 0.4) warns.push(`scene '${id}' at ${s}s lasts only ${d.toFixed(2)}s`); if (d > 15) warns.push(`scene '${id}' at ${s}s lasts ${d.toFixed(1)}s: change the picture every 4-8 s`); }
    console.log(`${fails.length ? 'PREFLIGHT FAIL' : 'PREFLIGHT PASS'}  ${f}  (${(info.D || 0).toFixed(1)} s, ${info.beats.length} scenes, ${info.frames.length} frames probed, ${new Set(info.sounds).size} sound names)`);
    for (const x of fails) console.log('  FAIL ' + x); for (const x of warns.slice(0, 12)) console.log('  warn ' + x); if (warns.length > 12) console.log(`  warn ... ${warns.length - 12} more`);
    if (fails.length) bad++; await page.close();
  }
  await browser.close(); process.exit(bad ? 1 : 0);
})();
