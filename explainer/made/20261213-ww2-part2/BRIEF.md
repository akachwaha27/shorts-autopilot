# Brief for chapter writers — "WW2 - Zorbly Explains (Part 2)" (1940)

You write ONE OR TWO chapters' `story.js` for a 24-minute animated history documentary (16:9, 1920x1080) made
entirely in Canvas 2D code. The whole film shares ONE look: the "Flat Cartoon Documentary (muted wartime)" kit in
`/home/claude/xwork/20261213-ww2-part2/kit.js`. Chapter 1 is finished and is your reference for style, density and
API usage: `/home/claude/xwork/20261213-ww2-part2/ch1/story.js` (read it fully first). Then read kit.js (it is long;
at least read the function signatures: `grep -n "^function \|^const [a-zA-Z]* = " kit.js`).

## Files per chapter (chN = ch2..ch7)
- `chN/script.txt` – the narration (already recorded; do NOT change it).
- `chN/phrases.json` – timings of every phrase and word, already shifted +2.0 s for the chapter card.
- `chN/story.js` – YOU write this. It must start exactly like:
  ```js
  PH = __PH__;
  DURATION = PH[PH.length - 1].e + 1.2;
  chapterOpen('CHAPTER N', 'Title', 'DATES');   // the 0–2 s card (voice starts at 2.0 s)
  ```
  and end with `kitExport({ timeOffset: <offset given in your task> });`
- Build: `/home/claude/xwork/20261213-ww2-part2/mk.sh chN` (inlines phrases.json, builds chN/out.render.html with kit.js).
- Test frames (the ONLY rendering you may do — never run a full render; the machine has 2 CPUs and the lead renders):
  `cd /home/claude/shorts-autopilot/explainer && node scripts/render.js /home/claude/xwork/20261213-ww2-part2/chN/out.render.html /home/claude/xwork/20261213-ww2-part2/chN/test --w 1920 --h 1080 --test 3,10.5,17`
  then make a contact sheet with ffmpeg xstack (6 frames per sheet, scale=1800:-1) and LOOK at it with the Read tool.
  A `pageerror:` line means a JS error: fix it.

## API in one breath (all from kit.js)
- Timing: `at('Line prefix')` = start of that phrase; `at('Line prefix', 'word', n)` = time of a word in it (words are
  lowercase, punctuation/apostrophes removed: "didn't" -> 'didnt', numbers stay digits as written in phrases.json —
  CHECK phrases.json for the exact tokens). `LN(prefix)` throws if the prefix doesn't match the start of a phrase.
- Scenes: `sc(when, (ctx, t, lt, s) => {...}, opts)`; when = phrase prefix | [prefix, word] | seconds. opts: `punch: <lt of a zoom punch>`,
  `quiet: true` (serious/sombre scene: no swish, low drone), `nopush: true`. Sound: `fx(name, time, {gain, dur, f, minor})`.
  Allowed sound names ONLY: pop tick click tock blip whoosh swish riser thud impact stamp ding success error buzz sparkle
  shutter count stroke paper slap tape press roller erase key typing typebar bell. (Any other name crashes the render.)
- People: `PX(ctx, who, x, y, scale, {mouth, brows, eyes, look, armL, armR, dir, talk, walk, sweat, cigar, lean, seed}, t)` feet at (x,y).
  Cast keys: hit cha dal bri sta mus chu gen gsol psol fsol ssol fsolF bsol civ civ2 kid kid2 adm min mp lord rey pet deg gam
  wey gor gud rom mans gort dow hal amy haa roo cun rafp lwp waaf nsol dsol para sailor fisher fsail pariso.
  mouth: smile smirk frown flat wavy o open grin shout grit; brows: angry worry up flat; eyes: wide shut happy;
  arm: down hip out up wave point fwd shrug low cheer or a number (radians). Scale 2.0 = a big foreground character.
- Map: `mapShot(ctx, t, lt, s, camFrom, camTo, (t, lt, cam) => state, (cam) => { overlays like mapArrow/counter })`.
  CAM keys: e40 west40 lowc ardennes meuse dash channel dunk france frnorth scand norsouth narvik britain bob seEng eu euw central poland east fin karelia north,
  or an object {lon, lat, z}. state: `{labels:[keys], cities:[keys], over:[{k, col, hatch, p, from:[lon,lat], r, parent, a}], col:{country: colour}}`.
  Country keys: ger fra gbr bel nld lux dnk nor swe fin ita esp che pol ussr aut cze ... Overlays: `occ` (occupied France; use parent:'fra'),
  `magi` (Maginot belt; parent:'fra'), `ard` (Ardennes; no parent). Label keys add: lux occx vichyx. Cities: dunkirk sedan rotterdam amsterdam
  oslo narvik brussels compiegne bordeaux vichy abbeville ebenemael dover tours copenhagen calais paris london berlin rome
  strasbourg metz maastricht luxembourg portsmouth southampton biggin uxbridge.
  `mapArrow(ctx, cam, [[lon,lat],[lon,lat],[lon,lat]], progress, colour, width)`, `counter(ctx, cam, lon, lat, colour, s, 'inf'|'arm')`, `proj(cam, lon, lat)`.
- Props: sky sea ship boat fighter(kind spit|hurri|me109|stuka|bomber, col RAF|LUFT) plane tank factory carriage eiffel bunker forest pine
  radarMast carrot searchlights londonSky beach smokeCols room flag(plain colour fields only) sheet envelope clock radio desk podium
  leaflets crowd cross tick arrow trail inkStyle.
- Text/graphics: big(ctx, s, x, y, px, p) headline · txt(ctx, s, x, y, px, {f:F.kal|F.hand|F.slab|F.fell, c, w, st, sw, a, rot}) ·
  tag · stamp · bubble(ctx, s, x, y, tailX, tailY, p, {px}) · cap(ctx, s, p) lower caption · chip · hud(ctx, title, n, p, bump, {w})
  · bumpAt · chapterCard · sombre(ctx, lt, [{s, px, at, c}]) · pop(t, a) · win(t, a, b) · eout eio lerp clamp · flatBg · wood · vign.
  Colours: C.paper slate slateL olive oliveL dusk duskL ink white sea land brick blue gold rose ice night skin grey red; RAF, LUFT.

## Rules (the channel's editor checks these)
1. A new visual every 4-8 s; ~1 scene per phrase or two (ch1 has ~40 scenes for 58 phrases). Every scene shows its subject
   FROM ITS FIRST FRAME (no empty background waiting for a word), fills >= 60% of the frame, and something always moves
   (people idle automatically; add drifting clouds, waves, smoke, ticking counters, crawling arrows). Never a held still > 0.5 s.
2. Every spoken line gets a visible action or a gag that shows it (ch1: the bus that "arrived", the BUS STOP sign, cobwebs on
   1893 guns). Visuals land on their word (<= 0.2 s early). Big numbers get a counter or big text after the word.
3. Text: big and few; keep every label 40 px inside the frame; nothing overlaps faces; on-screen text uses different words
   from the narration where possible.
4. Serious content: neutral and factual; deaths, bombing of cities, prisoners and Mers-el-Kébir get calm `quiet: true`
   scenes (sombre() or a dim, still-moving silhouette scene) with NO jokes, no blood, no gore, no victims shown.
   NO Nazi symbols ever (no swastikas, no SS runes, no Iron Cross on planes): flags are plain colour fields; German planes
   get a plain light band (fighter(...) already does this); never draw real photos.
5. Humour where the script jokes (asides tagged [soft] in script.txt) — light, never about deaths or victims.
6. Write your own helpers inside your story.js if you need them (prefix names with your chapter, e.g. `c3road`), never edit kit.js.
7. Before you finish: test frames at t=0.5 (card), 2.3 (first scene), both sides of EVERY scene change (a ~0.3 s before and
   ~0.4 s after each start), and right after every key number; read them all; fix anything empty, cropped, overlapping or
   unreadable; re-test. At least 2 fix rounds. Grep your fx() names against the allowed list.
8. Leave the chapter built (chN/out.render.html exists, no pageerror) and report: number of scenes, any problems you could
   not fix, and a list of the test frame times you looked at.
