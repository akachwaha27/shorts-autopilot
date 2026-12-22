# Brief: write chapter films for a 22-minute Zorbly AI documentary on the FALL OF ROME (Canvas 2D, 1920x1080, pure function of t)
Workdir W=/home/claude/xwork/20261222-fall-of-rome. 7 chapters share ONE kit (W/kit.js = kit_a + kit_b + map data + kit_c + kit_e + kit_d + kit_f + kit_r; read the .js parts, NOT kit.js which holds the map data).
**Read first:** W/LOOK.md, W/kit_r.js (THE film's kit: rom() rig + RC cast list at the top, RARM arm poses, rmood moods, held props, rChicken, rDomino/rDominoRow/DOMS, rCoin, rColumn, rTemple, rArch, rWall, rGate, rPalace, rThrone, rCabbage, rSack, rBar/rStack, rStatue, rShip, rWagon, rRiver, rReeds, rTent, rSkyline('rome'|'cple'|'ravenna'), rScroll, rFire, rSmoke, rDog, rHorseman, rHourglass, rRegalia, rSky, rGround, map() override with CAM views + PLR places + region keys, chapterOpen, big), W/ch1/story.js (the lead's chapter 1 = worked example and THE QUALITY BAR: copy its techniques, never its scenes), W/kit_a.js (helpers: g, S, L, curve, box, ell, flat, txt, tag, chip, stamp, bubble, counter, arrow, cross, tick, rays, torn, cloud, pop, ghost, win, eio, eout, lerp, clamp, hsh), W/kit_c.js (mapShot, mapArrow, mapRoute, proj, horse, wheel, flame), W/kit_d.js (sc, fx, sombre, kitExport), W/facts.md (facts + sources), W/emotion.md (your chapter's emotion curve). Look at W/ch1/t/sheet.jpg and W/ch0/t/sheet.jpg (cast gallery) with the Read tool.
**You write** W/chN/story.js only. Never edit kit files, build scripts, scripts or other chapters. New props: define them in your story.js with a prefix (c4_raft...). Never redeclare a kit global (const names in kit files: check with grep before naming). Inside `{ }` blocks local const names are fine.
If W/chN/phrases.json does not exist yet, its voice is still being generated: wait for it (`for i in $(seq 1 40); do [ -f W/chN/phrases.json ] && break; sleep 30; done`).

## File shape
PH = __PH__; DURATION = PH[PH.length - 1].e + 1.4;
chapterOpen(N, 'Title line 1|line 2', 'AD years');   // card at t=0, the voice starts at 2.4 s (build.sh shifts phrases by 2.4 s)
sc('<line prefix>', (ctx, t, lt, s) => {...}, { trans: 'wipe'|'iris'|'up', punch: <lt of a zoom beat>, quiet: true });   // lt = seconds since scene start, s.d its length
fx('<sound>', time, { gain });
kitExport({ timeOffset: 0 });
- `sc` when = exact line prefix in W/chN/phrases.json (text as voiced), or [prefix, word, n] (n-th occurrence of word, 0-based) to cut mid-line. `at(prefix, word, n)` = time of that word. Words are lowercase with punctuation/apostrophes/hyphens removed (see "words" in phrases.json). A wrong prefix/word throws at load (pageerror, 0 scenes).
- sounds: pop tick click tock blip whoosh swish riser thud impact stamp ding success error buzz sparkle shutter count stroke paper slap press roller erase key typing bell boot coin jump hurt select text. gains 0.2-0.45. One or two per scene, on the action.
- rom(ctx, who, x, y, s, { arm, armL (RARM name or [shoulder, elbow] radians), held, heldL ('sword','spear','scroll','coin','gold','bag','cup','torch','cabbage','chicken','crownr','robe','quill','bow'), mood ('calm','happy','sad','shock','angry','smug','worry','talk'), talk: 0..1 (mouth moves), walk: speed, dir: -1 faces left, look, sit, mod: {RC overrides}, crest, noShield }). Cast keys are in RC (kit_r.js).
- rArmy(ctx, kind or [kinds], x0, x1, yFeet, { rows, n, s, dir, off: lt * speed }) for masses (use off: lt*speed to march; NEVER rely on NOW for position).
- Maps: mapShot(ctx, lt, s, camFrom, camTo, { fill: { west: C.redL, east: C.purpL, ... }, hatch: ['africa'], labels: [[lon, lat, 'TEXT', px, colour]], dots: [[lon, lat, 'Name', 'left'|'right'|'up'|'down']] }, (cam) => { proj(cam, lon, lat); mapRoute(ctx, cam, [PLR.a, PLR.b], u, {col}); mapArrow(ctx, cam, a, b, u) }). CAM views: empire wide westm eastm italyR danube balkans africaR gaulR rhine persiaR bosporus ravennaR britain levant mesop (or {lon, lat, z}). Places in PLR.

## Rules (retention is everything)
1. A NEW PICTURE every 2.5-4.5 s; no scene over 6.5 s: split long lines with [prefix, word]. About 50-62 scenes per chapter.
2. EVERY SPOKEN DETAIL gets its own visual ON ITS WORD: three things named = three items; a number = big()/counter(); a place = a map; a date = chip(); a change = stamp/cross/arrow. Show the ACTION, with a visual gag where the tone allows (never for deaths or suffering).
3. Nothing pops out of an empty screen: at the cut the main subject is already there (use ghost(lt, a, 0.6) for items waiting for their word). Fill the frame: the subject covers 60%+.
4. Everything moves: walk, talk, counters ticking, arrows growing, smoke, flags. The camera drift is automatic. A person must never just stand there: give an action, a mood, talk.
5. Vary: background colour, shot size (close-up s 2.6 / hero / wide / map / object macro), transitions (about 1 in 7 cuts uses trans). Never the same layout twice in a row. Do not copy ch1 scenes.
6. Text: few big words, never the full sentence; keep inside x 90..1830, y 170..1000 (the camera zooms ~5%: big() centres at y >= 190); labels must not cover faces or each other. Speech bubbles beside the head, not over it.
7. Keep it cheap: no shadowBlur, filter, getImageData or per-pixel loops; romRow at most ~10 people; for masses use rArmy.
8. Facts only from the narration (names, dates, numbers exactly as spoken). Deaths and suffering: sombre() card or a quiet image, { quiet: true }. Never show anyone being struck, killed or wounded; no blood.
9. Follow W/emotion.md: the chapter's peak scene gets punch and a riser/impact; the low gets a quiet, slow image. The LAST scene of your chapter shows its domino falling (rDominoRow with the chapter's label from DOMS, earlier ones already fallen) where the narration says "Domino number N", and the cliffhanger line gets its own scene.
10. All words on screen in English, spelled as in the script.

## Test loop
bash W/build.sh chN ; bash W/cuts.sh chN > W/chN/cuts.txt (lists scenes + CUTS / MIDS / ENDS time lists; shows pageerror). Do NOT run rekit.sh.
bash W/test.sh chN <comma times> 5  -> W/chN/t/sheet.jpg, LOOK at it with the Read tool. Do MIDS (in 2 batches of ~30), then CUTS, then ENDS; re-test fixed scenes at cols 3 for detail. Fix cropped heads/labels, overlapping text, floating people, empty or weak frames, anything that does not read in one second. (Times in cuts.txt include the 2.4 s chapter-card lead-in.) Crop one or two frames at full size (python PIL) to check small text.
Finish with: node /home/claude/shorts-autopilot/explainer/scripts/preflight.js W/chN/out.render.html  (must PASS).
Do NOT run a full render. One render/test process at a time. Report in under 100 words per chapter: scene count, preflight line, anything you are unsure of.
