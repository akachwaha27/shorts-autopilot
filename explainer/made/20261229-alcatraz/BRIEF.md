# Brief: write chapter films for a 22-minute Zorbly AI documentary on the 1962 ALCATRAZ escape (Canvas 2D, 1920x1080, pure function of t)
Workdir W=/home/claude/xwork/20261229-alcatraz. 7 chapters share ONE kit: W/kit.js = kit_a + geo + kit_n + kit_d + kit_p + kit_z (read the .js parts, NOT kit.js).
**Read first:** W/LOOK.md, W/kit_z.js (ALL Alcatraz sets and props; every helper has a comment), W/kit_n.js (WHO cast, man(), men(), mass(), ARMS, MOODS, HELD props incl. spoon blade squeeze paddle knife vest coat head mag trowel broom rifle glove letter torch clip paper phone watch flower brush), W/ch1/story.js (the lead's chapter = worked example and THE QUALITY BAR: copy its techniques and density, never its scenes), W/kit_p.js (nClock nDigi nDoc nDesk nPhone nTV nCar nHeli nDial nPines map mapShot mapArrow hush label), W/kit_a.js (helpers: g, S, L, curve, box, ell, flat, txt, tag, chip, stamp, bubble, counter, arrow, cross, tick, rays, cloud, pop, ghost, win, eio, eout, ein, lerp, clamp, hsh, day, torn, star, starPath, burst, shadow), W/kit_d.js (sc, fx, kitExport), W/facts.md, W/emotion.md (your chapter). Look at W/ch1/t/mA.jpg, W/ch1/t/mB.jpg and W/ch0/A.jpg, W/ch0/B.jpg (gallery of cast + sets) with the Read tool.
**You write** W/chN/story.js only. Never edit kit files, scripts or other chapters. New props: define them in your story.js with a prefix (c4_...). Never redeclare a kit global (grep first; names like map, man, label, big, S, L, C, F, P, g, cell, shelf, mug, report are taken). Inside `{ }` blocks local consts are fine.
If W/chN/phrases.json does not exist yet, its voice is still being made: wait for it.

## File shape
PH = __PH__; DURATION = PH[PH.length - 1].e + 1.4;
chapterOpen(N, 'Title line 1|line 2', 'date line', { art: (c, t, lt) => {...} });   // card at t=0; voice starts at 2.4 s (build.sh shifts phrases). art fills the RIGHT part of the frame (x 1000..1920, full height): draw your own bg() first, subject centred near x 1440, big
sc('<line prefix>', (ctx, t, lt, s) => {...}, { trans: 'wipe'|'iris'|'up', punch: <lt of a zoom beat>, quiet: true });   // lt = seconds since the scene started, s.d = its length
fx('<sound>', time, { gain });
kitExport({ timeOffset: <any number> });
- `sc` when = exact line prefix in W/chN/phrases.json (text as voiced), or [prefix, word, n] (n-th occurrence, 0-based) to cut mid-line. `at(prefix, word, n)` = absolute time of a word. Words are lowercase, punctuation/apostrophes/hyphens removed (see "words"). A wrong prefix/word throws at load.
- sounds: pop tick click tock blip whoosh swish riser thud impact stamp ding success error buzz shutter count stroke paper slap press roller key typing bell boot select. gains 0.2-0.45, one or two per scene, on the action. (Real recorded foley is added later by the lead; use fx for small accents only.)
- man o: { arm, armL (ARMS name or [shoulder, elbow] rad), held, heldL (HELD key), mood, talk: 0..1, walk: speed, dir: -1 faces left, look, sit, tilt, nod, back, asleep, mod: {WHO overrides}, noShadow }.

## Rules (retention is everything)
1. A NEW PICTURE every 2.5-4.5 s; no scene over 6 s: split long lines with [prefix, word]. About 50-62 scenes per chapter.
2. EVERY SPOKEN DETAIL gets its own visual ON ITS WORD: three things named = three items; a number = big()/counter(); a place = map or the place itself; a time = flipT/noClock/chip; a change = stamp/cross/arrow. Show the ACTION happening, not a pose. A light visual gag where the tone allows (never about deaths, illness or victims).
3. Nothing pops out of an empty screen: at the cut the main subject is already there and big (use ghost(lt, a, 0.6) for things waiting for their word). The subject covers 60%+ of the frame.
4. Everything moves all the time: walk, talk, needles, lamps, smoke, specks, steam, turning wheels, growing arrows. qc fails a frame that is still for 0.5 s; the camera drift is automatic but slow, so also move something big. A person never just stands there.
5. Vary: background colour, shot size (macro of an object / face close-up s 2.6-3.2 / hero / wide / map), transitions (about 1 in 7 cuts uses trans). Never the same layout twice in a row. Don't repeat ch1's scenes.
6. Text: few big words, never the full sentence; keep inside x 100..1820, y 110..990 (the camera zooms ~6%); labels never cover faces or each other; bubbles beside the head, tail to the mouth. No captions of the narration.
7. Cheap drawing: no shadowBlur, filter, getImageData, per-pixel loops; men() at most ~10 people; crowds = mass().
8. Facts only from the narration/facts.md (names, dates, numbers exactly as spoken, digits on screen). Deaths = hush() or a quiet empty image with { quiet: true }; never show anyone burnt, ill, falling, or a body. Real people with dignity. The hero moments are cleverness, never crime.
9. Follow W/emotion.md: the peak scene gets punch and bigger pictures, fast cuts (1.2-2.2 s); the low gets slow, dark or wide, 4-6 s. Tension: slow push-in (scale a g() group with lt).
10. English on screen, American spelling. Quotes (@m lines) may appear as big typed text or a bubble with at most ~6 words. Numbers on screen exactly as spoken.
11. The last line of the chapter (cliffhanger) gets its own strong scene that holds to the end (DURATION is 1.4 s after the last word).

## Test loop
bash W/build.sh chN ; bash W/cuts.sh chN > W/chN/cuts.txt (lists scenes + CUTS / MIDS / ENDS time lists; shows pageerror). Do NOT run rekit.sh.
bash W/test.sh chN <comma times> 5  -> W/chN/t/sheet.jpg, LOOK at it with the Read tool. Do MIDS (2 batches of ~30), then CUTS, then ENDS; re-test fixed scenes at cols 3 for detail. Fix cropped heads/labels, overlapping text, floating people, empty or weak frames, arms pointing at nothing, anything that does not read in one second. Look at 2 frames at full size.
Finish with: node /home/claude/shorts-autopilot/explainer/scripts/preflight.js W/chN/out.render.html  (must PASS).
Do NOT run a full render. One render/test process at a time. Report in under 100 words per chapter: scene count, preflight line, anything you are unsure of.

## Lead's extra notes
- Average scene ~2.6 s in ch1: match that pace, except lows and reveals (4-6 s).
- Left/right: people face +x by default; dir: -1 mirrors.
- A man lying down: cot(ctx,x,y,s,{ who }) asleep, { who, awake: 1 } eyes open, { dummy: 'oink'|'oscar'|'third' } the fake head. Oink = Anglin (sandy), Oscar = Anglin (brown), third = Morris (dark).
- Check every scene's frame AT its key word too.
- THE CEMENT and THE CLOCK are the two planted secrets; ch7 joins them. Don't explain them early on screen.
- Text on screen must not simply repeat the narrator's sentence: a number, a name, a place, or one or two reaction words.
