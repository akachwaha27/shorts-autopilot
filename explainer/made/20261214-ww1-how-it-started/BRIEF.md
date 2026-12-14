# Brief: write one chapter film of "WW1 - How It Started" (Zorbly AI documentary, 1920x1080)

Workdir: /home/claude/xwork/20261214-ww1-how-it-started   (W below)
The film is 7 chapter films sharing ONE kit (W/kit.js, built from W/kit_base.js + W/kit_ww1.js by W/rekit.sh).
Chapter 1 is done by the lead: READ W/ch1/story.js FIRST — it is the worked example of every helper and the
quality bar. Look at W/ch1/test3/sheet.jpg and W/ch1/test2/sheet.jpg to see the look (Halftone Dossier case file:
cream paper, sepia-black ink, halftone dots, black-serif headlines with a blue misregistered shadow, red stamps).

Your chapter: W/chN/script.txt (the narration, already voiced), W/chN/phrases.json (timed phrases + word times),
voice in W/chN/voice.wav. You write W/chN/story.js. DO NOT edit kit.js / kit_base.js / kit_ww1.js / other chapters.
If you need a new prop, define it inside your own story.js (prefix names with your chapter, e.g. c3_bridge) so
nothing collides with the kit's globals (all kit functions/consts are global; never redeclare a kit name).

## Story file shape (copy from ch1)
```
PH = __PH__;                       // build.sh fills this in (phrase times already shifted by LEAD)
DURATION = PH[PH.length - 1].e + 1.2;
chapterOpen('Chapter N', ['Title line 1', 'line 2'], 'years');   // card scene at t=0 (voice starts at 2.6 s)
sc('<line prefix>', (ctx, t, lt, s) => { ...draw... }, { punch: <lt of a beat>, nopush, quiet });
fx('<sound>', time, { gain });
kitExport({ timeOffset: <chapter start in seconds, given below> });
```
- Build + test frames:  `bash W/build.sh chN 2.6`  then
  `cd /home/claude/shorts-autopilot/explainer && node scripts/render.js W/chN/out.render.html W/chN/test --w 1920 --h 1080 --test 0,3,...`
  (use the absolute W path). Then make a contact sheet (see ch1 commands: PIL paste of shot_*.jpg at 384x216, 5 cols)
  and LOOK at it with the Read tool. NEVER run a full render (no --test) — the lead renders. Only one render.js at a
  time from you; the machine has 2 CPUs and the lead is rendering.
- `sc(when, draw)`: when = exact line prefix from phrases.json text (LN matches `text.indexOf(prefix) === 0`) or
  [prefix, word, n] or seconds. The scene runs until the next scene. `at(prefix, word, n)` = time of a word
  (lowercase token as in phrases.json words; hyphenated or accented tokens: check phrases.json). A wrong prefix/word
  THROWS at load — the page then renders nothing; check `pageerror:` lines in render.js output.
- Every scene: a new visual every ~4-8 s, something already on screen at the cut (pop details on their word,
  but draw the main subject from the cut — use exhibit() ghosts, dimmed props, etc.). Lesson: frames AT each cut
  showed bare colour when everything popped on a later word.
- Every spoken detail gets a visual on its word (3 things named = 3 items; a number = big number/counter; a place =
  map with city/arrow; a change of status = stamp). Big labels, few words on screen.
- Nothing sits still: people idle automatically (PW), the dispatcher adds a camera drift; add moving parts
  (arrows crawl, dots pulse, papers flutter, counters tick). No held still frame > 1 s.
- Keep text inside the frame with a 40 px margin; big() and stamp() auto-fit; measure long txt().

## Kit API (globals). Coordinates are 1920x1080.
Palette C: paper, paperD, ink, white, navy, over(blue shadow), slate(German field grey), blue(France), green(Russia),
khaki(Britain), must(Austria-Hungary mustard), ox(Serbia oxblood), red(stamps), gold(highlight), land, sea, night.
Fonts F: slab (black serif headlines), mono (DM Mono, data/HUD), hand, kal, fred.
Easing/time: clamp, lerp, win(t,a,b) 0..1, eio, eout, eback, pop(t, a) (0 before a, overshoot pop after), TAU, NOW.
Text: txt(ctx, s, x, y, px, {f, c, st, sw, al, a, ls}); big(ctx, s, x, y, px, p, {c, rot, nopop}); tag(ctx, s, x, y);
  chip(ctx, s, p, {col, x, y}) (date chip, top-left default); cap(ctx, s, p) (lower caption strip);
  stamp(ctx, s, x, y, p, {px, col, rot, fill}); bubble(ctx, s, x, y, tailX, tailY, p, {px, f, thought, fc});
  nameplate(ctx, s, x, y, px).
Backgrounds: printBg(ctx, col, haloCol, {r, a, invert}); room(ctx, wall, floor, {fy, stripes, panel, win});
  wood(ctx); flatBg(ctx, top, bot); sky(ctx, t, {top, bot, cy}); sea(ctx, y, t); mirrorHall(ctx, t);
  street14(ctx, t, {shopX, fy, sign}); riverside(ctx, t, {riverY}); trench(ctx, t, {top, floor, rain, wire});
  sombre(ctx, lt, [{s, px, at, c, f}...], {y, draw}) — dark quiet card for deaths (scene opt {quiet: true}).
Halftone: dotPat(col, step, k, ang) (pattern for fillStyle, use with globalCompositeOperation 'multiply');
  dotsRadial(ctx, x, y, r, col, step, kmax); dotsEdge(ctx, col, amount); rays(ctx, x, y, col, n, t).
People: PW(ctx, who, x, y(feet), scale, opts, t) returns {L, R, head} screen points. Scale ~1.6-2.3 for a hero,
  0.9-1.2 for groups. opts: dir ±1, mouth smile|smirk|frown|flat|wavy|o|open|grin|shout|grit, brows angry|worry|up,
  eyes wide|shut|happy, armL/armR down|hip|out|up|wave|point|fwd|shrug|low|cheer or radians, waveL/waveR, talk,
  walk, sweat, lean, rot, look, hat, outfit, legs, noShadow, still. Head top is ~-400*scale above the feet.
  Cast keys: wil (Kaiser Wilhelm II), fj (Franz Joseph), ff (Franz Ferdinand, plumed helmet), sop (Sophie, dress+hat),
  prin (Gavrilo Princip), nic (Tsar Nicholas II), geo (George V), bis (Bismarck), vic (Queen Victoria), mol14 (Moltke),
  jof (Joffre, big), gal (Gallieni, glasses), pot (Potiorek), loj (driver Lojka), cab (Čabrinović), apis (Apis),
  beth (Bethmann Hollweg), grey (Sir Edward Grey), poi (Poincaré), ber (Berchtold), mayor (Sarajevo mayor, fez),
  soldiers gsol (German pickelhaube), fsol (French blue coat red trousers kepi), bsol (British khaki), rsol (Russian),
  ssol (Serbian), asol (Austrian), belsol (Belgian), taxi (taxi driver), civm/civw (civilians), news (newsboy).
  Country characters from ch1 (define again in your story with CAST.xxx = {...} if you use them): see ch1 top lines.
  crowd(ctx, y, n, t, {seed, cheer}) draws a full-width row of silhouette heads (clip it if you need part).
  mugshot(ctx, who, name, t, lt, {sub, p}) — height-chart portrait with flash (great for introducing a person).
  portrait(ctx, who, x, y, s, t, {name}) oval framed portrait.
Props: car14(ctx, x, y(ground), s, {dir, flags, moving, plate}) (the Archduke's open car, plate A III 118);
  plateBig(ctx, x, y, s); taxi14(ctx, x, y, s, {dir, moving, full, lamp}); dreadnought(ctx, x, y, s, {col, dir});
  howitzer(ctx, x, y, s, recoil); wire(ctx, x0, x1, y, t); sandbags(ctx, x0, x1, y, rows); xtree(ctx, x, y, s, t)
  (candle-lit Christmas tree); football(ctx, x, y, r, rot); telegram(ctx, x, y, lines[], p, {type: chars shown, head});
  doc14(ctx, x, y, titleLines, p, {rot, s, seal, sign}); exhibit(ctx, x, y, w, h, n, p, (c, w, h) => draw, {label, rot})
  (numbered evidence card; draws a dashed ghost before p>0); domino(ctx, x, y, s, label, col, ang); keg(ctx, x, y, s, burn);
  juggle(...); bomb(ctx, x, y, r, t, lit); clock(ctx, x, y, r, hh, mm); envelope(ctx, x, y, s, rot); flag(ctx, x, y, col, s, t)
  (plain colour field only — no emblems); ship, plane, tank(not 1914!), factory, desk, podium, cross(ctx,x,y,r,p),
  tick(ctx,x,y,r,p,col), arrow(ctx, x0, y0, x1, y1, p, col, w), carriage (railway carriage), sheet, leaflets, eiffel.
  inkStyle(ctx, lw) sets the ink stroke; rr(ctx, x, y, w, h, r) rounded rect path.
Map: mapShot(ctx, t, lt, s, camFrom, camTo, (t, lt, cam) => state, (cam) => afterDraw) eases the camera across the scene.
  Cameras: CAM.eu14 (all Europe), euw14, twofront, balkans, bosnia, vienna, west14 (Belgium+N France), belg, paris14,
  alsace, east14 (East Prussia), front (North Sea to Switzerland), or {lon, lat, z} (z = px per degree; 30 = Europe,
  90 = region, 200+ = city).
  state: {col: {key: colour}, over: [{k, parent, col, hatch, p, from:[lon,lat], r, a}], labels: [keys or [lon,lat,text,size]],
  cities: [keys], lines: [{pts:[[lon,lat]..], col, w, dash, p}], dim}. Country keys: ger14, ah, rus, fra14, gbr, ser, mne,
  bel, lux, nld, ita, che, rom14, bul14, gre14, alb14, tur (Ottoman), dnk14, swe, nor, esp, prt. Overlays: bos (Bosnia,
  parent ah), al (Alsace-Lorraine, parent ger14). Label keys also: eprus, bos, al. Default colours COL14.
  Cities: berlin, paris, london, vienna, sarajevo, belgrade, budapest, petersburg, moscow, liege, mons, tannenberg,
  brussels, antwerp, verdun, ypres, reims, metz, strasbourg, basel, nieuport, bordeaux, dunkirk, calais, rome,
  constantinople, warsaw, compiegne, sedan.
  proj(cam, lon, lat) -> [x, y]; mapArrow(ctx, cam, [[lon,lat],[lon,lat],[lon,lat]], p, col, w); counter(ctx, cam, lon, lat, col, s).
Sounds for fx(): pop tick click tock blip whoosh swish riser thud impact stamp ding success error buzz sparkle glitch
  shutter count stroke paper slap tape press roller erase key typing typebar bell coin jump. (Nothing else — an unknown
  name crashes the final render.) Scene changes get a swish automatically.

## Content rules (hard)
- Neutral, factual history. Each side's stated reasons. No glorifying violence. Non-graphic: no blood, no wounds,
  no bodies, no weapons pointed at camera, no gun firing on screen at a person. Deaths are stated quietly: use
  sombre() cards or symbolic visuals (a hat on the ground, an empty chair, a candle, a counter) with {quiet: true};
  NEVER a joke near a death. Humour only about absurd true details (meters running, red trousers, Joffre's lunch).
- No national symbols beyond plain colour fields. No real photos. All drawings are ours.
- Fit text: nothing cropped; labels never overlap characters' faces.

## Deliverable
W/chN/story.js that loads without errors, tested with at least: t=0, 2.7, both sides (±0.3 s) of every scene change
(scene starts = the times of your sc() calls), after every key number, and the last second. Fix what you see
(cropped/overlapping text, empty frames, tiny subjects, broken drawings), max 3 rounds. Reply with: the scene
count, the test times you checked, anything you could not fix.
