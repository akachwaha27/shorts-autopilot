# Brief: write chapter films for a 22-minute Zorbly AI documentary on the American Revolution (Canvas 2D, 1920x1080, pure function of t)
Workdir W=/home/claude/xwork/20261218-american-revolution. 7 chapters share ONE kit (W/kit.js is built from kit_a + kit_b + map data + kit_c + kit_e + kit_d + kit_f; read those .js files, NOT kit.js: it holds 220 KB of map data). Chapter 1 is written by the lead (W/ch1/story.js = worked example and THE QUALITY BAR, once it exists).
**Read first:** W/LOOK.md, W/kit_f.js (all American props, CAM views, PL places, colFill, flags, tea, boston(), harbour(), steeple(), declaration(), sled(), durham(), iceRiver(), hut(), redoubt(), fort(), pamphlet(), sign(), libertyTree(), taxStamp(), stamped()...), W/kit_a.js (S, g, big, tag, chip, stamp, bubble, counter, arrow, cross, tick, set/day/night/sea/trees/hills/torn/rings/rays, pop/ghost/win/eio), W/kit_b.js (CAST at the top incl. the American cast, ARM, man/bust/crowd signatures; skim the drawing guts), W/kit_c.js (older props, all usable: horse, coach, sheet, notice, book, desk, crown, cannon, ship(flag:'brit'|'us'|'fr'), palace, house, street, church, bell, clock, smoke, flame, weather, portrait, coins, bag, map/mapShot/mapRoute/mapArrow/proj...), W/kit_e.js (unit/army/volley, cannonball, campfire, tent, letter, throne, frame, snowball, bigQ, confetti, pines, peaks...), W/kit_d.js (sc, chapterOpen, sombre, kitExport). Look at W/ch0/t/sheet.jpg (cast and props gallery) with the Read tool.
**You write** W/chN/story.js only. Never edit kit files, build scripts or other chapters. New props: define them in your story.js with a prefix (c4_hill...). Never redeclare a kit global. Inside `{ }` blocks const names are fine.
If W/chN/phrases.json does not exist yet, its voice is still being generated: wait for it (`for i in $(seq 1 30); do [ -f W/chN/phrases.json ] && break; sleep 30; done`).

## File shape
PH = __PH__; DURATION = PH[PH.length - 1].e + 1.3;
chapterOpen(N, 'Title line 1|line 2', 'years', { art: (ctx, t, lt) => {...props on the sides at x 150..470 and 1450..1770, floor y 930; the notice covers x 460..1460} });   // chapter card at t=0, voice starts at ~2.5 s
sc('<line prefix>', (ctx, t, lt, s) => {...}, { trans: 'wipe'|'iris'|'up', punch, quiet });   // lt = seconds since the scene start, s.d its length
fx('<sound>', time, { gain, f, dur, minor });
kitExport({ timeOffset: <given> });
- `sc` when = exact line prefix in W/chN/phrases.json, or [prefix, word, n] (n-th occurrence, 0-based) to cut in the middle of a line. `at(prefix, word, n)` = time of that word. Words are lowercase with punctuation/apostrophes/hyphens removed (see "words" in phrases.json; "he'll" = hell, "o'hara" = ohara). A wrong prefix/word throws at load (pageerror, 0 scenes).
- sounds: pop tick click tock blip whoosh swish riser thud impact stamp ding success error buzz sparkle shutter count stroke paper slap press roller erase key typing bell boot coin jump hurt select text. gains 0.2-0.45. One or two per scene, on the action.
- Arms: presets in ARM plus 'wave','run','talk','shake','march'; or [shoulder, elbow] radians (negative shoulder crosses the body). held props (held:/heldL:) run along the hand direction (hMusket, hQuill, hPaper, hLetter, hSword, hLantern, hFlag, hTorch, hSabre...). A person faces right unless dir: -1. man() faces are in 3/4 profile.
- Maps: mapShot(ctx, lt, s, camFrom, camTo, { fill: colFill(13) | {ma: C.roy, gbr: C.red, fra: C.white, usa:..., can:...}, labels: [[lon, lat, 'TEXT', px, colour]], dots: [[lon, lat, 'Name', 'left'|'up'|'down']] }, (cam) => { proj(cam, lon, lat) overlays; mapRoute(ctx, cam, [PL.a, PL.b], u); mapArrow(...) }). CAM views in kit_c + kit_f (colonies, northeast, mass, boston, nyc, newyork, jersey, delaware, chesapeake, south, ocean, americas, eastcoast, europe, atlantic, world). Places in PL (kit_f). Colony keys: nh ma ri ct ny nj pa de md va nc sc ga.

## Rules (retention is everything)
1. A NEW PICTURE every 2.5-4.5 s; no scene over 6.5 s: split long lines with [prefix, word]. About 50-65 scenes per chapter.
2. EVERY SPOKEN DETAIL gets its own visual ON ITS WORD: three things named = three items; a number = big()/counter(); a place = a map; a change = stamp/cross/arrow. Show the ACTION, with a visual gag where the tone allows (never for deaths).
3. Nothing pops out of an empty screen: at the cut the main subject is already there (use ghost(t, a) scale for items waiting for their word). Fill the frame: the subject covers 60%+. Armies: big (s 1.0+) or wide.
4. Everything moves: walk, talk arms, counters ticking, arrows growing, smoke, flags, hop. The camera drift is automatic. A person must never just stand there: give him an action.
5. Vary: ground colour, shot size (close-up bust / hero / wide / map / object macro), transitions (about 1 in 7 cuts uses trans). Never the same layout twice in a row. Do not copy ch1 scenes.
6. Text: few big words, never the full sentence; keep inside x 90..1830, y 80..1000 (the camera zooms ~5%); labels must not cover faces or each other. A hero at s 2.1 with feet at 1080 has his hat top at ~y 90: bubbles go beside the head. Map labels: big, at most 3.
7. Keep it cheap: no shadowBlur, filter, getImageData or per-pixel loops; man() crowds of at most ~14; for masses use army() (cached sprites, hundreds are fine).
8. Facts only from the narration (dates, numbers, names). Deaths: sombre() card or a quiet plain image, {quiet: true}. Never show anyone being shot or hit: a volley() of smoke toward off-screen, or the shooters only.
9. NEVER draw a man()/prop with globalAlpha < 1: for something waiting for its word use ghost() scale, or pop a tag on the word. Headline tops: a big() of px N needs y >= N*0.6 + 80.
10. A man standing behind a desk/wall/boat rail: legs:false, noShadow:true, his feet y ~200*s below the top edge of the desk so the desk hides his cut waist. Something in or on water: draw it, then another sea() strip in front.
11. All words on screen in English, spelled as in the script.

## Test loop
bash W/build.sh chN ; bash W/cuts.sh chN > W/chN/cuts.txt (lists scenes + CUTS / MIDS / ENDS time lists; shows pageerror). Do NOT run rekit.sh.
bash W/test.sh chN <comma times> 5  -> W/chN/t/sheet.jpg, LOOK at it with the Read tool. Do MIDS, then CUTS, then ENDS (just before each cut, when everything has popped); re-test fixed scenes at cols 3 for detail. Fix cropped heads/labels, overlaps, floating people, empty or weak frames, anything that does not read in one second. (Times in cuts.txt already include the 2.4 s chapter-card lead-in.)
Finish with: node /home/claude/shorts-autopilot/explainer/scripts/preflight.js W/chN/out.render.html  (must PASS).
Do NOT run a full render. Run one render/test process at a time. Report in under 100 words: scene count, preflight line, anything you are unsure of.
