# Brief: write chapter films for a 22-min Zorbly AI stickman documentary on the Titanic (Canvas 2D, 1920x1080, pure function of t)
W=/home/claude/xwork/20261225-titanic. 7 chapters share ONE kit (W/kit.js = kit_a + geo + kit_b + kit_c + kit_t + kit_d; read the parts kit_a.js, kit_b.js, kit_t.js, kit_d.js, skim kit_c.js for room/table/chair/news/paper/calendar/coin/people/graph/rain; ignore emus, outback). Look at W/ch0/t/sheet.jpg (gallery) and W/ch0/story.js (how each prop is called). QUALITY BAR and file format example: /home/claude/shorts-autopilot/explainer/made/20261221-emu-war/ch1/story.js (an earlier film on the same kit: note its density, one picture every ~2 s, sight gags, action on the word).
**Read first:** W/LOOK.md, W/emotion.md (your chapter's curve), W/chN/script.txt, W/chN/phrases.json (words + times), W/facts.md (names/dates/numbers on screen must match).
**You write** W/chN/story.js only. Never edit kit files, build scripts or other chapters. New props: define them in your story.js with a prefix (c4_...). Never redeclare a kit global (const names inside { } blocks are fine).

## File shape
PH = __PH__; DURATION = PH[PH.length - 1].e + 1.3;
chapterOpen(N, 'Title', 'date/time', { mood, ship: {...liner options} | false, art });   // card at t=0; the voice starts at 2.4 s
sc('<line prefix>', (ctx, t, lt, s) => {...}, { trans: 'wipe'|'iris'|'up', punch: <lt of a zoom beat>, quiet: true });   // lt = seconds since the scene start, s.d its length
kitExport({ timeOffset: <given> });
- `sc` when = exact line prefix in phrases.json, or [prefix, word, n] (n-th occurrence, 0-based) to cut mid-line. at(prefix, word, n) = time of that word. Words are lowercase, punctuation/apostrophes/hyphens removed ("they'd" = theyd; see "words"). A wrong prefix/word throws at load (pageerror, 0 scenes). A prefix must match the START of the line and is the first line that matches: use a longer prefix if two lines begin alike. Two scenes at the same time: the later one wins.
- People: man(ctx, 'phillips', x, feetY, s, o, t) or stick(ctx, x, feetY, s, o, t). 478 units tall at s 1 (+45 hat): hero s 1.6-1.85 with feet y 1040-1080; keep the hat inside the frame (feetY - 525*s > 20). o: dir 1|-1, armR (front) / armL (back) = preset name (ARM, armT in kit_b: down out up cheer point pointup fwd think head hold low shrug salute chest hip back table push cover talk wave fan shake dig type write) or [dx, dy] hand from the shoulder facing right; held / heldL = prop fn drawn at that hand (lantern, violin, mugC, (c) => slip(c,0,0,.7)); walk, run, sit (true or seat height), kneel, lean (rad), tilt, hop, sweat, quest, excl; ...CANS = headphones on. CAST names in kit_b + kit_t (phillips bride cottam evans smith lord rostron officer murdoch stone gibson groves stewart ismay andrews fleet lee blair wilding ida isidor ellen lady lady2 gent gent2 steer steer2 stoker engineer player steward doctor franklin).
- Kit T: ocean nsky sea glint liner bowFront iceberg floes radio cabin bunk bridge wheel etel crowsNest boatDeck lifeboat rocket cutaway atlas/ACAM/AP/camA/mp/mpin/route gram slip pileT mkey clockF timeChip porthole flood cans rings morse chain hush saloon engines keyB violin lantern. Text: cap(ctx,'white *amber*',x,y,px,p), tag, chip, counter, stamp, bubble (kit_a/b).
- Maps: camA(ACAM.atl, ACAM.mid, eio(u)) for zooms; PT(cam,'wreck') gives the pixel for a place.

## Rules (retention is everything)
1. A NEW PICTURE every 1.5-3.5 s; no scene over 4.5 s (quiet grief beats may hold up to 6 s with slow motion inside): split long lines with [prefix, word]. About 70-85 scenes per chapter.
2. EVERY SPOKEN DETAIL gets its own visual ON ITS WORD: three things named = three items; a number = cap()/counter(); a place = map; a quote = the speaker plus the key words. Show the ACTION, with a sight gag only where the tone allows (never about deaths or victims).
3. At the cut the main subject is already there. Fill the frame: subject 60%+, or a full scene. No bare flat backgrounds.
4. Everything moves: waves, smoke, lamps swing, people act; the camera drift is automatic. A person must never just stand there. The picture must never freeze (>1.5 s without visible motion fails qc): twinkling stars alone are not enough, add drifting ships, water, smoke, walking, rings, morse, floes.
5. Vary: shot size (macro of an object / hero / wide / map / document / cutaway / overhead), location, side of frame, light; transitions on about 1 in 8 cuts. Never the same layout twice in a row; the radio() set-up at most every 4-5 scenes, and vary it (s, x, macro of the key, over the pile, from outside the porthole, just the headphones).
6. Text: 2-5 big words, never the full sentence; inside x 90..1830, y 80..1000 (camera zooms ~5%). A cap() of px N needs y >= N*0.6 + 70. Text must not cover heads, hats or other text. Most scenes need no text.
7. Facts only from the narration and facts.md. Quotes on screen exactly as spoken. Titanic is heading WEST: on side views let her travel LEFT->RIGHT or keep one direction, but be consistent inside your chapter; damage is on the starboard (her right) side towards the bow; she sinks bow first (tilt > 0 with dir 1). Lights stay ON until 2:18. No moon that night.
8. Tone: follow emotion.md. Deaths/grief: {quiet: true}, long holds, no gags, no people in the water.
9. No faces. Never draw a person or prop with globalAlpha < 1 unless it is meant to vanish.
10. Cheap drawing: no shadowBlur, filter, getImageData. At most ~10 stick() and ~4 liner() per scene; crowds = people() or lifeboat heads.
11. The peak in the emotion map gets the biggest picture, a slower push, and often { punch }.
12. fx('<sound>', time, { gain }) only for small UI accents (pop tick ding stamp whoosh paper type coin click): at most ~10 per chapter, gain 0.2-0.35. Real sounds (morse, bell, water, rockets, engines, footsteps, crowd) are added later from your props.

## Test loop
bash W/build.sh chN ; bash W/cuts.sh chN > W/chN/cuts.txt (lists scenes + CUTS / MIDS / ENDS time lists; shows pageerror). Do NOT run rekit.sh.
bash W/test.sh chN <comma times> 6  -> W/chN/t/sheet.jpg, LOOK at it with the Read tool. Do MIDS (in two halves of ~40), then CUTS at 6 columns; re-test fixed scenes at 3 columns for detail. Fix cropped heads/hats/labels, overlaps, floating people, weak or empty frames, anything that does not read in one second.
Finish with: node /home/claude/shorts-autopilot/explainer/scripts/preflight.js W/chN/out.render.html  (must PASS).
Do NOT run a full render. One test process at a time (2 CPUs, others are working). Report in under 100 words per chapter: scene count, preflight line, anything you are unsure of.
