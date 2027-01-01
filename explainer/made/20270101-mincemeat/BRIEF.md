# Brief: write chapter films for a 22-minute Zorbly AI documentary on OPERATION MINCEMEAT (1943), Stickman B5 Character Explainer style (Canvas 2D, 1920x1080, pure function of t)
Workdir W=/home/claude/xwork/20270101-mincemeat. 7 chapters share ONE kit: W/kit.js = house rig + film.js + kit_a + map + kit_z + kit_m + kit_e (read the .js parts, NEVER kit.js / med.js).
**Read first:** W/LOOK.md (the bible), W/kit_m.js (THIS film's cast WHO, HATS, PROPS, PLACES, MAP: the comments give sizes and options), W/ch1/story.js (the lead's chapter = worked example and THE QUALITY BAR: copy its techniques and density, never its scenes), W/kit_e.js (sc() options, folder, host, captions, chapterOpen, setRead), W/kit_z.js (man(), headshot(), ARMS, HELD, mass(), general props: calendar, clockF, sheet, news, book, bookOpen, truck, car, horse, candle, hush, room, stage, street, countryside...), W/kit_a.js for helpers (at, g, L, curve, box, ell, flat, txt, tw, bubble, stamp, counter, num, arrow, cross, tick, rays, burst, star, sparkle, cloud, lerp, clamp, win, eio, eout, ein, hsh, shadeHex), W/facts.md (section 14 first), W/emotion.md (your chapters). Look at W/ch0/t/sheet.jpg (gallery of cast/props/places) and W/ch1/t/mA.jpg, mB.jpg with the Read tool.
ZStick poses: idle wave point shrug armsCrossed handsOnHips think facepalm celebrate cheer scared scream angry sad cry bow walk run sneak tiptoe jump crouch kneel sitChair sitFloor type fall slip push pull carry lift throw kick punch dance phone eat yawn hide reach salute thumbsUp. Faces: smirk neutral happy grin laugh joy sad cry angry shocked scared surprised confused thinking smug bored sleepy asleep wink love dizzy disgust determined embarrassed nervous scream excited suspicious pain whistle.
**You write** W/chN/story.js and W/chN/foley.json only. Never edit kit files, scripts or other chapters. New props: define them in your story.js with a prefix (c4_...). Never redeclare a kit global (grep first); inside `{ }` local consts are fine.
If W/pad.log does not contain the line "ok" yet, the voice is still being made and timings will change: `until grep -q ok W/pad.log 2>/dev/null; do sleep 15; done` (in calls under 9 minutes) before any build.

## File shape
PH = __PH__; DURATION = PH[PH.length - 1].e + 1.4;
chapterOpen(N, 'Line 1|Line 2', 'date line', { art: (c, t, lt) => {... draw in x 1120..1840, y 120..960 on navy ...} });   // card at t=0; the voice starts at 2.4 s (build.sh shifts phrases by 2.4 s)
sc('<line prefix>', (ctx, t, lt, s) => {...}, { ...options });   // lt = seconds since the scene started, s.d = its length
fx('<kit sound>', time, { gain });
kitExport({ timeOffset: <any number> });
- `sc` when = exact line prefix in W/chN/phrases.json, or [prefix, word, n] (n-th occurrence, 0-based) to cut mid-line. `at(prefix, word, n)` = absolute time of a word. Words are lowercase with punctuation/apostrophes/hyphens removed (see "words" in the json). A wrong prefix/word throws at load. pop(t, at(...)) = 0 before the word, springs to 1.
- kit sounds for fx: pop tick click tock blip whoosh swish riser thud impact stamp ding success error buzz shutter count stroke paper slap press roller key typing bell boot select coin. gains 0.2-0.45, about one per 2 scenes.
- foley.json = [["sound", "<line prefix>", "<word>" or null, dt, gain], ...]: REAL recorded sounds on key actions, 35-60 per chapter, one for every visible action that would make a noise, on its word. gain 1 = normal, 1.5 = key action. Names: stamp thud deep boom paper rustle envelope typewriter bell phone phonepick door steeldoor lock click camera coins keys cloth steps splash bigsplash bubbles wave chain clang bolt gunburst explosion motor skid horn trot gull applause murmur gasp clock clockloud heart wind thunder riser air scratch pop glass plates churchbell pingpong morse static snare ping hum domino squeak boing laugh cork rope oars drawer sizzle train shovel match.

## Rules (retention is everything)
1. A NEW PICTURE every 2-4.5 s; no scene over 6 s: split long lines with [prefix, word]. About 60-75 scenes per chapter.
2. About 50-60 % of scenes in the B5 STAGE layout (host + file + captions), the rest { full: 1 }. Never more than 5 stage scenes or 3 full scenes in a row. In stage scenes keep everything important inside x 40..1340. In full scenes use the whole width.
3. EVERY SPOKEN DETAIL gets its own visual ON ITS WORD: three things named = three items popping on their words; a number = big()/counter(); a place = medmap + pin / the place; a date = calendar/big; a change = stamp/cross/arrow. Show the ACTION happening, with a visual gag wherever the tone allows, NEVER about the dead man, his illness, or victims.
4. At the cut the main subject is already there and big; it covers 60 %+ of its area (hero s 1.4-1.9; close-ups headshot s 2.4-3.2). Nothing pops out of an empty screen.
5. Everything moves all the time: walk, talk: 1 for whoever speaks, eased slides (eout/eio), waves, smoke, wheels, growing arrows, wob(). qc fails a frame that is still for 0.5 s. A person never just stands there. No linear pops.
6. Vary: background colour every scene, shot size (macro object / face close-up / hero / wide), transitions (about 1 in 8 cuts uses trans: 'wipe' | 'iris' | 'up'). Never the same layout twice in a row. `light` for mood (lamp, night, golden, storm, cold). Don't repeat ch1's scenes; a callback must redraw the ORIGINAL scene's exact composition (copy the code from ch1).
7. Text: few big words, never the full sentence; stage text inside x 60..1330, full text inside x 100..1820; y 100..990. Alfa Slab is WIDE: big() auto-fits to max (default 1240) but check. Labels never cover faces or each other. Don't write what the caption already says: say the number, the name, the joke.
8. Cheap drawing: no shadowBlur, filter, getImageData, per-pixel loops; man() at most ~8 per scene; crowds = mass().
9. Facts only from the narration/facts.md (names, dates, numbers exactly as spoken, digits on screen). Hedges stay on screen too (ABOUT, PROBABLY). The picture must never answer before the voice: land a reveal ON its word.
10. THE DEAD MAN: read LOOK.md again. Martin = dashed empty head. Glyndwr = alive, gentle, real face, never ill. His death = candle/hush(), his folded cap and coat, closed steel door. NOTHING on screen may show or hint how he died (no rats, no bottle, no food, no label saying poison). No comedy in those scenes: { quiet: 1, full: 1 }, slow cams, 3.5-6 s.
11. Follow W/emotion.md: the peak gets punch/shake, bigger pictures and fast cuts (1.2-2.2 s); the low gets slow, dark or wide shots.
12. Quote lines (@m / @f / @g in script.txt; p.q in phrases): show the real speaker or writer, or a FULL typed letterP/teleg card typing on with n.
13. The last line of the chapter gets its own strong scene that holds to the end (DURATION is 1.4 s after the last word).
14. Cross-chapter props must match: eyelash = lash(); the case = briefS; number 28 memo = memoP hl 28; canister; sub() = HMS Seraph (P219); readers() / setRead for the six (order rey, pobil, docs, kuhl, roenne, hitler); dominoes = domino().

## Sizes
- A person's head top is at yFeet - 590*s (hats +60..110*s more). Feet at 1010-1060: s <= 1.5 with a hat. For bigger use headshot() or push the feet below the frame (yFeet 1200+).
- Hands holding letters/books with arm 'hold' cover the face: use 'holdOut' or [0.9, 1.0].
- face 'furious' paints the face red, 'laugh'/'joy' draw tears: avoid for real people; for happy talking use face 'happy' + talk 1.
- host options: host 'happy' 'shocked' 'sad' 'serious' 'nervous' 'thinking' 'wink' 'dot1' (wry); hp 'point' 'shrug' 'think' 'hips' 'up' 'heart' 'open' 'cross'.

## Test loop
bash W/build.sh chN ; bash W/mids.sh chN -> W/chN/t/mA.jpg and mB.jpg (all scene middles) and W/chN/cuts.txt (CUTS / MIDS / ENDS time lists): LOOK at both with the Read tool. Then bash W/test.sh chN <comma times> 4 -> W/chN/t/sheet.jpg for CUTS and for key-word moments; re-test fixed scenes at cols 3. Fix cropped heads/labels, overlapping text, floating people, props that hide faces, empty or weak frames, anything that does not read in one second. Look at every NEW prop once at cols 2.
Finish with: node /home/claude/shorts-autopilot/explainer/scripts/preflight.js W/chN/out.render.html  (must PASS).
Do NOT run a full render. One render/test process at a time. Report in under 80 words per chapter: scene count, preflight line, anything you are unsure of.
