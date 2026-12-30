PH = __PH__; DURATION = 4;
sc(0, (ctx, t) => { isky(ctx, t, 'dusk', { hy: 760, sun: [1400, 560, 130], clouds: 0 }); water(ctx, t, 740, 'dusk'); warship(ctx, 1040, 800, 0.3, { dir: -1, smoke: false }); warship(ctx, 1450, 950, 0.72, { dir: -1, smoke: false }); pigHead(ctx, 470, 700, 4.7, { lid: 0.24, blink: false, look: 0.75, held: (c) => potato(c, 14, -14, 0.8, { bite: 1 }) }, 0.5); cap(ctx, '5 WARSHIPS', 1370, 180, 170, 1, { max: 900 }); cap(ctx, '*FOR THIS?*', 1370, 385, 190, 1, { max: 900 }); }, { nopush: true });
kitExport({});
