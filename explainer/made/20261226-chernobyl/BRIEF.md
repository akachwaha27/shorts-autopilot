# Brief: write chapter films for a 22-minute Zorbly AI documentary on CHERNOBYL (Canvas 2D, 1920x1080, pure function of t)
Workdir W=/home/claude/xwork/20261226-chernobyl. 7 chapters share ONE kit: W/kit.js = kit_a + geo + kit_n + kit_d + kit_p (read the .js parts, NOT kit.js).
**Read first:** W/LOOK.md, W/kit_n.js (WHO cast, man(), men(), mass(), ARMS, MOODS, HELD props, S, specks, smokeN, fireN, glowN), W/kit_p.js (all places and props, map, chain, chapterOpen, hush, label), W/ch1/story.js (the lead's chapter = worked example and THE QUALITY BAR: copy its techniques, never its scenes), W/kit_a.js (helpers: g, S, L, curve, box, ell, flat, txt, tag, chip, stamp, bubble, counter, big, arrow, cross, tick, rays, cloud, pop, ghost, win, eio, eout, lerp, clamp, hsh, day, night, stars), W/kit_d.js (sc, fx, kitExport), W/facts.md, W/emotion.md (your chapter). Look at W/ch1/t/sheet.jpg and W/ch0/t/sheet_all.jpg (gallery of cast + props) with the Read tool.
**You write** W/chN/story.js only. Never edit kit files, scripts or other chapters. New props: define them in your story.js with a prefix (c4_...). Never redeclare a kit global (grep first; names like map, man, label, big, S, L, C, F, P, g are taken). Inside `{ }` blocks local consts are fine.
If W/chN/phrases.json does not exist yet, its voice is still being made: wait (`for i in $(seq 1 18); do [ -f W/chN/phrases.json ] && break; sleep 30; done`).

## File shape
PH = __PH__; DURATION = PH[PH.length - 1].e + 1.4;
chapterOpen(N, 'Title line 1|line 2', 'date line');   // card at t=0; the voice starts at 2.4 s (build.sh shifts phrases by 2.4 s)
sc('<line prefix>', (ctx, t, lt, s) => {...}, { trans: 'wipe'|'iris'|'up', punch: <lt of a zoom beat>, quiet: true });   // lt = seconds since the scene started, s.d = its length
fx('<sound>', time, { gain });
kitExport({ timeOffset: <any number> });
- `sc` when = exact line prefix in W/chN/phrases.json (text as voiced), or [prefix, word, n] (n-th occurrence, 0-based) to cut mid-line. `at(prefix, word, n)` = absolute time of a word (use t - at(...) or compare with t). Words are lowercase, punctuation/apostrophes/hyphens removed (see "words"). A wrong prefix/word throws at load.
- sounds: pop tick click tock blip whoosh swish riser thud impact stamp ding success error buzz shutter count stroke paper slap press roller key typing bell boot select. gains 0.2-0.45, one or two per scene, on the action. (Real recorded foley is added later by the lead from your scenes; use fx for small accents only.)
- man o: { arm, armL (ARMS name or [shoulder, elbow] rad), held, heldL (HELD key), mood, talk: 0..1, walk: speed, dir: -1 faces left, look, sit, tilt, nod, back, mod: {WHO overrides}, noShadow }.
- Links: chainScene(ctx, lt, n, th) on the line "Link number N" (th = lt when the ball hits, put it on the number's word).

## Rules (retention is everything)
1. A NEW PICTURE every 2.5-4.5 s; no scene over 6 s: split long lines with [prefix, word]. About 50-62 scenes per chapter.
2. EVERY SPOKEN DETAIL gets its own visual ON ITS WORD: three things named = three items; a number = big()/counter(); a place = map or the place itself; a time = nDigi/nClock/chip; a change = stamp/cross/arrow. Show the ACTION happening, not a pose. A light visual gag where the tone allows (never about deaths, illness or victims).
3. Nothing pops out of an empty screen: at the cut the main subject is already there and big (use ghost(lt, a, 0.6) for things waiting for their word). The subject covers 60%+ of the frame.
4. Everything moves all the time: walk, talk, needles, lamps, smoke, specks, steam, turning wheels, growing arrows. qc fails a frame that is still for 0.5 s; the camera drift is automatic but slow, so also move something big. A person never just stands there.
5. Vary: background colour, shot size (macro of an object / face close-up s 2.6-3.2 / hero / wide / map), transitions (about 1 in 7 cuts uses trans). Never the same layout twice in a row. Don't repeat ch1's scenes.
6. Text: few big words, never the full sentence; keep inside x 100..1820, y 110..990 (the camera zooms ~6%); labels never cover faces or each other; bubbles beside the head, tail to the mouth. No captions of the narration.
7. Cheap drawing: no shadowBlur, filter, getImageData, per-pixel loops; men() at most ~10 people; crowds = mass().
8. Facts only from the narration/facts.md (names, dates, numbers exactly as spoken, digits on screen). Deaths = hush() or a quiet empty image with { quiet: true }; never show anyone burnt, ill, falling, or a body. Real people with dignity.
9. Follow W/emotion.md: the peak scene gets punch and bigger pictures, fast cuts (1.2-2.2 s); the low gets slow, dark or wide, 4-6 s. Tension: slow push-in (scale a g() group with lt).
10. English on screen, spelled as in the script (Kyiv, Pripyat, Pravyk, Khodemchuk, Vorobyov, Bryukhanov). Any sign that would be in Russian/Ukrainian: use a number or symbol instead.
11. The last line of the chapter (cliffhanger) gets its own strong scene that holds to the end (DURATION is 1.4 s after the last word).

## Test loop
bash W/build.sh chN ; bash W/cuts.sh chN > W/chN/cuts.txt (lists scenes + CUTS / MIDS / ENDS time lists; shows pageerror). Do NOT run rekit.sh.
bash W/test.sh chN <comma times> 5  -> W/chN/t/sheet.jpg, LOOK at it with the Read tool. Do MIDS (2 batches of ~30), then CUTS, then ENDS; re-test fixed scenes at cols 3 for detail. Fix cropped heads/labels, overlapping text, floating people, empty or weak frames, arms pointing at nothing, anything that does not read in one second. Look at 2 frames at full size.
Finish with: node /home/claude/shorts-autopilot/explainer/scripts/preflight.js W/chN/out.render.html  (must PASS).
Do NOT run a full render. One render/test process at a time. Report in under 100 words per chapter: scene count, preflight line, anything you are unsure of.
