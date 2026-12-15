# Brief: write chapter films for a 24-minute Zorbly AI documentary (Canvas 2D, 1920x1080, pure function of t)
Workdir W=/home/claude/xwork/20261215-cold-war-bear. 7 chapters share ONE kit (W/kit.js = kit_a.js + map data + kit_b.js + kit_c.js; read kit_a/b/c, NOT kit.js: it holds 190 KB of map data). Chapter 1 is finished by the lead.
**Read first:** W/LOOK.md, W/kit_a.js, W/kit_b.js (skim the drawing guts; read CAST, ARM, man/bust/bear signatures and comments), W/kit_c.js, then W/ch1/story.js (worked example of every helper and THE QUALITY BAR). Look at W/ch1/t/sheet.jpg.
**You write** W/chN/story.js only. Never edit kit files, build scripts or other chapters. New props: define them in your story.js with a prefix (c4_vanguard...). Never redeclare a kit global. Inside `{ }` blocks const names are fine.

## File shape
PH = __PH__; DURATION = PH[PH.length - 1].e + 1.3;
chapterOpen(N, 'Title line 1|line 2', 'years', { art: (ctx, t, lt) => {...small props left/right/bottom of the card, clear of the centre title...} });   // card at t=0, voice starts at 2.65 s
sc('<line prefix>', (ctx, t, lt, s) => {...}, { trans: 'wipe'|'iris'|'up', punch, quiet });   // lt = seconds since the scene start, s.d its length
fx('<sound>', time, { gain, f, dur, minor });
kitExport({ timeOffset: <given> });
- `sc` when = exact line prefix in W/chN/phrases.json, or [prefix, word, n] (n-th occurrence, 0-based) to cut in the middle of a line. `at(prefix, word, n)` = time of that word. Words are lowercase with punctuation/apostrophes/hyphens removed (see "words" in phrases.json). A wrong prefix/word throws at load.
- sounds: pop tick click tock blip whoosh swish riser thud impact stamp ding success error buzz sparkle glitch shutter count stroke paper slap tape press roller erase key typing typebar bell boot coin jump hurt select text. gains 0.2-0.45. One or two per scene, on the action.

## Rules (retention is everything)
1. A NEW PICTURE every 3-5 s; no scene over 7 s: split long lines with [prefix, word]. About 50-60 scenes per chapter.
2. EVERY SPOKEN DETAIL gets its own visual ON ITS WORD: three things named = three items; a number = big()/counter(); a place = a map; a change = stamp/cross/arrow. Show the ACTION, with a visual gag where the tone allows (never for deaths).
3. Nothing pops out of an empty screen: at the cut the main subject is already there (use ghost(t, a) for items waiting for their word). Fill the frame: the subject covers 60%+.
4. Everything moves: walk, talk arms, counters ticking, arrows growing, smoke, flags. The camera drift is automatic.
5. Vary: colour ground, shot size (close-up bust / hero / wide / map / object macro), transitions (about 1 in 6 cuts uses trans). Never the same layout twice in a row. Do not copy ch1 scenes.
6. Text: few big words, never the full sentence; keep inside x 70..1850, y 60..1020 (the camera zooms ~5%); labels must not cover faces or each other. Bubbles: put them clear of heads (a hero at s 2.2 with feet at 1080 has its hat top at ~y 130; use feet at ~1200 to make room).
7. Keep it cheap: no shadowBlur, filter, getImageData or per-pixel loops.
8. Facts only from the narration (dates, numbers, names). Deaths: sombre() card or a quiet plain image, {quiet: true}.

## Test loop
bash W/build.sh chN ; bash W/cuts.sh chN  (lists scenes + CUTS / MIDS / ENDS time lists; shows pageerror)
bash W/test.sh chN <comma times> 5  -> W/chN/t/sheet.jpg, LOOK at it with the Read tool. Do MIDS, then CUTS, then ENDS (just before each cut, when everything has popped); re-test fixed scenes at cols 3 for detail. Fix cropped heads/labels, overlaps, empty or weak frames, anything that does not read in one second.
Finish with: node /home/claude/shorts-autopilot/explainer/scripts/preflight.js W/chN/out.render.html  (must PASS).
Do NOT run a full render. One render/test process at a time. Report in under 120 words: scene count, preflight line, anything you are unsure of.
