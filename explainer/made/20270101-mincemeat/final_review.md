# FINAL REVIEW: How a Dead Man Fooled Hitler in 1943 (final.mp4, 22:30)
Seen: all 31 contact sheets, about 40 larger frames, thumbnail, phrases_all.json, sc.log, facts.md, LOOK.md. Not heard: the audio itself (only its measurements). Times = film time | chapter + chapter time.

## MUST (3)
1. **The red "anger" mark looks like a small swastika.** Four hooked red arms in a cross, on the forehead. Worst on Mussolini (17:51-17:53 | ch6 120-122, and 17:56-17:58 | ch6 125-127; 19:52 | ch7 51) and on the two arguing historians (21:29-21:32 | ch7 149-151). Same mark at 1:09 Godfrey (ch1 69), 7:31 banker (ch3 70), 8:35 father (ch3 134), 14:08 officer's boss (ch5 76), 15:12 Spanish officer (ch5 140), 16:27 Berlin officer (ch6 36), 17:28 von Roenne card (ch6 77), 20:10 historian (ch7 69), 21:06 Hester (ch7 125). In this film it will be screenshotted, and LOOK.md says no swastikas.
   FIX: kit.js line 169 (and kit_spot.js line 171), extra 'vein': replace the 4 rotated hooks with two short steam puffs or three straight red dashes fanning out above the head. Or remove 'vein' from `angry` and `furious` (kit.js 69-70, kit_spot.js 71-72). Re-render the scenes above (every `face: 'angry'`).
2. **3:40-3:42 | ch2 32.5-34: Churchill seems to give a Nazi salute.** Stiff straight arm up at 45 degrees, blank face, dark red sunburst.
   FIX: ch2/story.js line 44: change `arm: 'pointUp'` to the cigar pose or 'hip'; change `bg(ctx, C.redD)` to navy (C.nightL).
3. **7:14.3-7:14.8 | ch3 53-53.6: the MI5 sign covers the top of Ronnie Reed's head** (hair and one eyebrow) as he walks under it. This is the shot that introduces him.
   FIX: ch3/story.js line 62: put 'MI5' at x 720, y 120, size 130; end his walk at x 1250 instead of 1120.

Nothing found in these groups: wrong number, date or spelling on screen; picture hint of how he died; body, wound or injury; disrespect to Glyndwr. (LEGGETT at 21:06 is the intended misprint.)

## Earlier review: the 14 must items
All 14 are fixed in the delivered film: "Hitler gives the order" is spoken (17:58); "Now you know it too" is gone, and his own face is shown with the name plate blacked out (21:12); over 3 s without speech on his face before the file closes (22:08-22:11), no Hitler shadow; new France bridge; calm uniform scene; plain staff officer; FOOLED? on von Roenne; HATED HITLER'S WAR?; no eyelash spoiler; gravestones too far away to read at 21:35; no blood-like drips; "all they can do is wait"; "Number one is a fisherman".
Left-overs of two of them: NICE 1 and 2.

## NICE (12)
1. 16:57-16:58 | ch6 65-66.6: one envelope on the table; two before and after. FIX: draw two.
2. 17:31 | ch6 79.4: the red "?" sits over the middle card while SAW THROUGH IT? is lit. FIX: move it above the right card, or drop it.
3. 19:51.5-19:53.4 | ch7 50-52: Mussolini on the balcony, arm raised like a salute, still raised while the hook pulls him. FIX: shaking fist, elbow bent, then both arms flailing.
4. 3:42-3:44 | ch2 34-36.5: five people with the same straight raised arm; hands also touch the next person's face. FIX: bent pointing arms, 15 % more space, different heights.
5. 12:36 | ch4 191.5: the officer with the gun stands in the open sea. FIX: put a strip of submarine deck and rail under him.
6. 18:52-18:54.6 | ch6 180.3-182.8: the flying bullet still has its brass case. FIX: draw only the copper tip, shorter.
7. 14:50-14:51 | ch5 117.8-118.8: the coffin covers the bearers' eyes or mouths. FIX: raise it 40 px so it rests above their shoulders and heads are behind or below it.
8. 16:25 | ch6 34 (also 4:03 | ch2 56, 22:14 | ch7 193): 1943 story on today's borders (modern Germany, Kosovo). FIX: hide inner border lines, or add a small "modern borders" label.
9. 18:39-18:41.7 | ch6 167.4-170: Churchill's cigar floats on a cut-off sleeve, and Roosevelt's desk stands on a lawn. FIX: draw the hand; move both indoors with the Capitol in a window.
10. 17:35 | ch6 83: "1944" is drawn over the walking man's head for about half a second. FIX: number 60 px higher, or start him smaller.
11. 18:04-18:06.6 | ch6 112-114.8: Hitler's arm disappears behind the map. FIX: draw him after the map so the hand points at Greece.
12. 15:08.5-15:11.6 | ch5 136.2-139.3: "PLEASE. TAKE IT." touches the spy's raised hand. FIX: text 80 px left or 15 % smaller.

## Sound (measurements only)
Speech median -15.4 to -15.7 dBFS in every chapter, per-minute spread 1.8 dB, no hole longer than 1 s: consistent. One ear check: ch6 ends at -20.5 dBFS, other chapters end at -28 to -34; make sure the cut into ch7 (19:01) is not a jolt.

## Long-form audit
- (a) 0-5 s confirms the title: **YES.** First frame: uniform with an empty head, briefcase, HE NEVER EXISTED; "dead for three months" at 4 s. Hitler is named only at 29 s, but the thumbnail carries him.
- (b) Re-hook every 60-90 s: **NO, one gap.** Yes nearly everywhere (six people, "not yet", "on purpose?", the eyelash, each reader, "It's gone"). From 7:24 to 8:57 there is no new question for about 90 s, only objects.
- (c) High/low contrast: **YES.** Van jump to psalm, stand-off to funeral, domino run to folded coat, name to silence.
- (d) Nothing static over 7 s: **YES.** freezedetect finds no frozen stretch of 5 s even at a loose threshold. The 10 s end card (22:20-22:30) is the longest shot; the host moves.
- (e) Clean curiosity-bridge ending: **YES.** Name, silence, the file closes, new question, France, end card. "That story's right here" needs the video element on the panel at 22:20-22:30.

## Two weakest stretches
1. **7:30-8:42 | ch3 69-141:** bank letter, card, keys, medal, ring, father, underwear. An inventory with no risk. If ever recut: drop the father (8:34-8:36.5).
2. **20:40-21:12 | ch7 99-131:** novel, book, film, locusts, misprint. Side facts between the domino peak and the name. If ever recut: drop the locust line (21:02-21:05.7).

## Verdict
Publish after the 3 MUST fixes. All three are picture-only; no new voice is needed.
