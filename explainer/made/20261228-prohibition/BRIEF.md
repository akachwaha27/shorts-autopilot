# Brief: write chapter films for a 23-minute Zorbly AI documentary on PROHIBITION in the Stickman B5 Character Explainer style (Canvas 2D, 1920x1080, pure function of t)
Workdir W=/home/claude/xwork/20261228-prohibition. 7 chapters share ONE kit: W/kit.js = house rig + film.js + kit_a + US map + kit_z + kit_e (read the .js parts, NEVER kit.js).
**Read first:** W/LOOK.md, W/kit_z.js (WHO cast, ARMS, HELD, man(), headshot(), mass(), all PROPS and PLACES: comments give sizes), W/kit_e.js (sc(), host, captions, chapterOpen), W/ch1/story.js (the lead's chapter = worked example and THE QUALITY BAR: copy its techniques and density, never its scenes), W/kit_a.js for helpers (at, g, L, curve, box, ell, flat, txt, tw, bubble, stamp, counter, num, arrow, cross, tick, rays, burst, star, cloud, lerp, clamp, win, eio, eout, ein, hsh), W/facts.md, W/emotion.md (your chapter). ZStick poses: idle wave point shrug armsCrossed handsOnHips think facepalm celebrate cheer scared scream angry sad cry bow walk run sneak tiptoe jump crouch kneel sitChair sitFloor type fall slip push pull carry lift throw kick punch dance phone eat yawn hide reach salute thumbsUp. Faces: smirk neutral happy grin laugh joy sad cry angry furious shocked scared surprised confused thinking smug bored sleepy asleep wink love dizzy disgust determined embarrassed nervous scream excited suspicious pain eating whistle. Look at W/ch0/t/sheet.jpg (gallery) and W/ch1/t/mA.jpg, mB.jpg with the Read tool.
**You write** W/chN/story.js only. Never edit kit files, scripts or other chapters. New props: define them in your story.js with a prefix (c4_...). Never redeclare a kit global (grep first; big, label, sign, line, stage, room, sheet, tin, bill, S, L, C, F, P, g are taken); inside `{ }` local consts are fine.
If W/chN/phrases.json does not exist yet its voice is still being made: wait (`for i in $(seq 1 18); do [ -f W/chN/phrases.json ] && break; sleep 30; done`).

## File shape
PH = __PH__; DURATION = PH[PH.length - 1].e + 1.4;
chapterOpen(N, 'Line 1|Line 2', 'date line', { col2: C.red, art: (c, t, lt) => {...x 1000..1840, y 120..960...} });   // card at t=0; the voice starts at 2.4 s (build.sh shifts phrases by 2.4 s)
sc('<line prefix>', (ctx, t, lt, s) => {...}, { ...options });   // lt = seconds since the scene started, s.d = its length. Options: see kit_e.js (full, dark, host, hp, light, trans, punch, shake, quiet, cam)
fx('<sound>', time, { gain });
kitExport({ timeOffset: <any number> });
- `sc` when = exact line prefix in W/chN/phrases.json, or [prefix, word, n] (n-th occurrence, 0-based) to cut mid-line. `at(prefix, word, n)` = absolute time of a word. Words are lowercase with punctuation/apostrophes/hyphens removed (see "words" in the json). A wrong prefix/word throws at load. pop(t, at(...)) = 0 before the word, springs to 1.
- sounds: pop tick click tock blip whoosh swish riser thud impact stamp ding success error buzz shutter count stroke paper slap press roller key typing bell boot select coin. gains 0.2-0.45, one or two per scene, on the action. Real recorded foley is added later by the lead.

## Rules (retention is everything)
1. A NEW PICTURE every 2-4.5 s; no scene over 6 s: split long lines with [prefix, word]. About 50-65 scenes per chapter.
2. About 55-65 % of scenes in the B5 STAGE layout (host + captions), the rest FULL. Never more than 5 stage scenes or 3 full scenes in a row. In stage scenes keep everything important inside x 40..1340 (Dot covers x 1400-1900, y 640+; captions x 1380-1900, y 180-520: keep that area calm). In full scenes use the whole width.
3. EVERY SPOKEN DETAIL gets its own visual ON ITS WORD: three things named = three items popping on their words; a number = big()/counter(); a place = usmap/the place; a date = calendar/big; a change = stamp/cross/arrow. Show the ACTION happening (people push, throw, sneak, faint, count), with a visual gag wherever the tone allows (Zed is your clown), never about deaths, illness or victims.
4. At the cut the main subject is already there and big; it covers 60 %+ of its area (hero s 1.4-1.9 in stage; close-ups headshot s 2.4-3.2). Nothing pops out of an empty screen.
5. Everything moves all the time: walk, talk: 1 for whoever speaks, eased slides (eout/eio), bubbles, smoke, wheels, falling things, growing arrows. qc fails a frame that is still for 0.5 s. A person never just stands there. Use eased motion and little overshoots, never linear pops.
6. Vary: background colour every scene (paper, goldL, blueL, greenL, redL, wineL, dark night/red), shot size (macro object / face close-up / hero / wide), transitions (about 1 in 7 cuts uses trans). Never the same layout twice in a row. Light options (lamp, night, golden, storm, cold) for mood. Don't repeat ch1's scenes.
7. Text: few big words, never the full sentence; stage text inside x 60..1330, full text inside x 100..1820; y 90..1000 (the camera drifts ~4%). Labels never cover faces or each other. Don't write what the caption is already saying word for word: say the number, the name, the joke.
8. Cheap drawing: no shadowBlur, filter, getImageData, per-pixel loops; man() at most ~8 per scene; crowds = mass().
9. Facts only from the narration/facts.md (names, dates, numbers exactly as spoken, digits on screen). Deaths = hush() or an empty object with { quiet: 1, full: 1 }; never show anyone shot, ill, dying, or a body; no gun pointed at anyone. Real people with dignity.
10. Follow W/emotion.md: the peak scene gets punch/shake, bigger pictures and fast cuts (1.2-2.2 s); the low gets slow, dark or wide shots, 4-6 s, a slow cam push.
11. @m quote lines (p.q in phrases): show the real speaker with talk: 1 and the caption does the words (big red quote mark is automatic); or a FULL typed quote card for the peak ones.
12. The last line of the chapter (cliffhanger) gets its own strong scene that holds to the end (DURATION is 1.4 s after the last word). Where the script says something goes "on the tab", use tabPaper with ALL items so far, the new one being written on its word (n fractional). Items: ch1 THE SALOON; ch2 THE BICYCLE, THE WAR, SOME PAPERWORK; ch3 THE BREWER, THE DOCTOR, THE GRAPE; ch4 THE LAWYER, THE BADGE; ch5 THE GANGSTER; ch6 none (the line stays blank).

## Sizes (learned in ch1)
- A person's head top is at yFeet - 590*s (hats: +60..110*s more). With feet at 1010 use s <= 1.55 (hat <= 1.4) or the head is cropped; for bigger, use headshot() or push the feet below the frame (yFeet 1200+). Keep headlines' centre at y >= 220 when px >= 180.
- Don't use face 'furious' for real people (it paints the face red): use 'angry' or 'determined'. Hands holding a mug cover the face with arm 'up': use 'drink', 'hold', 'holdUp' or 'holdOut'.
- host: 'smug' / 'suspicious' look grumpy; default (none), 'happy', 'shocked', 'thinking', 'wink', 'sad', 'serious', 'nervous' work best. mids.sh already builds.
- NEVER give the envelope's secret away (see LOOK.md).

## Test loop
bash W/build.sh chN ; bash W/cuts.sh chN > W/chN/cuts.txt (scenes + CUTS / MIDS / ENDS time lists; shows pageerror). Never run rekit.sh.
bash W/mids.sh chN -> W/chN/t/mA.jpg and mB.jpg (all scene middles): LOOK at both with the Read tool. Then bash W/test.sh chN <comma times> 5 -> W/chN/t/sheet.jpg for CUTS and for key-word moments; re-test fixed scenes at cols 3. Fix cropped heads/labels, overlapping text, floating people, props that hide faces, empty or weak frames, anything that does not read in one second.
Finish with: node /home/claude/shorts-autopilot/explainer/scripts/preflight.js W/chN/out.render.html  (must PASS).
Do NOT run a full render. One render/test process at a time. Report in under 80 words per chapter: scene count, preflight line, anything you are unsure of.
