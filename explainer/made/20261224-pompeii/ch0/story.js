(function () {
const PH = __PH__; DURATION = 30;
chapterOpen(3, 'The Pine|Tree', 'AD 79');
sc(3, (ctx, t, lt) => { pSky(ctx, { sun: [1600, 200] }); pHills(ctx, 860); romRow(ctx, ['elder', 'younger', 'mother', 'rectina', 'baker', 'barmaid', 'fiorelli', 'pilot'], 160, 1760, 1020, 0.95, { each: (i) => ({ mood: ['calm', 'happy', 'worry', 'shock', 'smug', 'talk', 'calm', 'happy'][i], talk: i % 2 ? 0.6 : 0, arm: ['point', 'wave', 'down', 'up', 'hold', 'hips', 'chin', 'fwd'][i], held: i === 4 ? 'torch' : undefined, pillow: i === 2 }) }); });
sc(6, (ctx, t, lt) => { pSky(ctx, { dark: 0.3 }); pVesuvius(ctx, 960, 1080, 1.05, { erupt: 0.8, flames: 1 }); pPine(ctx, 1700, 1080, 0.9); });
sc(9, (ctx, t, lt) => { pSky(ctx); pStreet(ctx, 760, { water: 1 }); pHouse(ctx, 420, 720, 1, { sign: 'THERMOPOLIUM', shop: 1 }); pHouse(ctx, 1450, 720, 1, { roofPile: 60, pumice: 140 }); pCounter(ctx, 960, 1060, 0.9, { paint: 1, steam: 1 }); });
sc(12, (ctx, t, lt, s) => { bayShot(ctx, lt, s, BAYCAM, { lon: 14.36, lat: 40.75, z: 1.1 }, { dots: [['misenum', 'MISENUM', 'down'], ['pompeii', 'POMPEII', 'right'], ['herc', 'HERCULANEUM', 'up'], ['stabiae', 'STABIAE', 'right'], ['naples', 'NAPLES', 'up']], plume: 0.8, wind: 1, route: [['misenum', [14.25, 40.72], 'stabiae'], lt / 3], erupt: 0.6 }); });
sc(15, (ctx, t, lt) => { pSky(ctx, { top: '#BFD4D2' }); rRiver(ctx, 820, 300, t); pGalley(ctx, 900, 860, 1, { mark: 'II' }); });
sc(18, (ctx, t, lt) => { ctx.fillStyle = '#D8C8A6'; ctx.fillRect(-60, -60, VW + 120, VH + 120); pOven(ctx, 500, 900, 1, { loaves: 1 }); pMill(ctx, 1300, 900, 1, t * 1.5); pDonkey(ctx, 1300 + Math.cos(t * 1.5) * 260, 980, 0.9, { walk: 1, blind: 1 }); pBread(ctx, 500, 1010, 0.6); });
sc(21, (ctx, t, lt) => { pSky(ctx, { dark: 0.85 }); pHouse(ctx, 960, 900, 1.3, { roofPile: 80, pumice: 260, sag: 0.4 }); pPumiceFall(ctx, 1.4); });
sc(24, (ctx, t, lt) => { pSky(ctx, { dark: 0.6 }); pSurge(ctx, 400 + lt * 400, 1000, 600, 1); pWall(ctx, 1200, 300, 600, 500, { lines: [['YOU LOVE IRIS', 300, 120, 70, 'scratch', -0.05], ['VOTE VATIA', 300, 280, 90, 'paint', 0]] }); });
sc(27, (ctx, t, lt) => { ctx.fillStyle = '#CDBB98'; ctx.fillRect(-60, -60, VW + 120, VH + 120); pShed(ctx, 960, 900, 0.9, { boat: 1 }); pBomber(ctx, 1500, 400, 0.6, { tilt: 0.25, ash: 1 }); pDNA(ctx, 300, 400, 500); pHollow(ctx, 1200, 620, 600, 300, 0.5, { pour: 1 }); rDominoRow(ctx, 200, 1060, 90, 0.5, DOMS, (i) => i < 3 ? 1 : 0); });
kitExport({ timeOffset: 0, thumbnail: (ctx) => { pSky(ctx, { dark: 0.4 }); pVesuvius(ctx, 1200, 1080, 1, { erupt: 0.9 }); big(ctx, 'POMPEII', 500, 300, 200); } });
})();
