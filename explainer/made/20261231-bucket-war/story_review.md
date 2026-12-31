# STORY REVIEW: The War of the Bucket (independent viewer + editor pass)
Checked: all 7 scripts, facts.md, every scene middle, and more than 400 exact moments rendered. Times are chapter times (seconds). I did not listen to the audio: item 1 rests on the waveform, the word timings and a re-synthesis of the same lines. No story.js was edited.

## MUST
1. **ch6 86.4 / ch7 121.2 / ch5 101.6: planned silences cut a word in half, at two of the best punchlines.** pad.py put its pause where phrases.json said the phrase began, but those times are wrong. "there's a bucket" is timed at 0.16 s, "for a bucket" at 0.11 s and "and it's dark" at 0.10 s; the same lines take about 1 s spoken alone. The speech runs straight on from the previous line, so the pause falls inside the last word ("buck...et", "buck...et", "dar...k"). Pictures and captions cued to those lines are late too: the bucket rises at 87.1 but "bucket" starts near 86.2. Fix: restore voice0.wav for these lines, make each a separate sentence (full stop before "There's a bucket."), re-voice, re-time, then pad. ch1 "and run for it" (37.17, 0.10 s) and ch2 "he's nearly out" (108.85, 0.05 s) have the same bad timing without a pad: re-time them. Listen to all five.
2. **ch4 93.4, script line "And between him and the sparrow, there's a river":** "him" has no owner; the line before is about "they" (Bologna). Fix: "And between them and the sparrow, there's a river, the Panaro."
3. **ch7 79.5-81.4, "So that's how you end up on a hippo": the rider's head is cut off by the top frame** (at 79.5 only a chin shows). This is the payoff of the whole film. Fix: start wide, whole rider plus about 80 px of air, then push slowly without passing the hat.
4. **ch1 14.0-15.1, "there's a man": his hat and head touch or cross the top frame** on the biggest reveal of the hook. Fix: scale the hippo and rider to about 80% or tilt down; whole head inside y 90.
5. **ch1 99.2-103, tower neighbors: heads cut off.** At 101.1 the red man is cropped; at 102.6-102.9 the yellow man is headless on the taller tower. Fix: lower both towers by about 200 px or zoom out as the tower grows.
6. **ch7 2.5-4.4, "It falls apart so fast": Passerino's head is cropped from the first frame.** Fix: use 3 castles instead of 4, or scale the stack to 80%.
7. **ch2 134.5-135.5, pork off the balcony: the thrower's skirt hangs in the air under the balcony floor.** Fix: clip him at the balcony slab or draw the slab and wall over his lower half.
8. **ch1 123.9-125.6, "GUELPH" and "GHIBELLINE" overlap**, and the cart then covers WAIBLINGEN. Fix: 70% type size, one word per half of the frame, cart on a lane below the words.
9. **ch6 16.6-18.9, "SAINT HAPPY" sits on the bottom frame and is cut at about 18.2.** Fix: raise it about 120 px and end the zoom sooner.
10. **ch4 133.3-135.2, Muzzarello's two mozzarellas read as a pair of breasts:** two big white rounds with knobs at chest height. Fix: one ball on a plate, or a tray of small ones, held to one side.
11. **ch4 119-121.3 (also 104.8), dummies with X eyes read as dead soldiers;** the fallen one looks beheaded, its head apart from its body. Fix: button eyes, stitched smile, visible straw and pole, nothing lying down; let one just tip sideways.
12. **ch5 10.5-12.8, "On the slope below it, Bologna": the "Bologna" banner is on top of Modena's blue and gold men** at the foot of the hill. Fix: put it on the hillside crowd and add "Modena" to the lower army at 18.7.
13. **ch7 71.4-72.5, the hippo swims in the Nile already stitched up.** She is alive there. Fix: no seam in this shot; the seam first appears on "stuffed".
14. **ch3 87, "PARDON" is wider than its scroll on both sides.** Fix: widen the scroll or cut the type to 75%.

## SHOULD
15. **ch1 61-63 and 73-76: the domino labels answer the question first.** KING, SPARROW, POPE, GATE, HAWK are readable at 62, before "So what did?", and KING is readable before "It's a king" (78.7). Fix: blank or "?" towers in ch1; only KING flips over, on the word.
16. **ch7 117.6-119.5: the bucket is already riding the Trojan horse** before "he swaps out Helen of Troy, for a bucket". Fix: horse alone, then Helen on the balcony, then the bucket on the word.
17. **ch1 80-147, neighbors and Guelph/Ghibelline: likeliest swipe-away point.** More than a minute of explanation right after the hook. Fix: cut "And yes, those are German names, run over by an Italian accent" (this also removes item 8) and "Neither of them lived there", or put a bucket or hippo callback at about 115.
18. **ch1 7.8-13: the hippo is revealed three times and flips direction** (faces left at 9.6, right at 1.2 and 10.7). Fix: one direction; at 0:00 show only a shape under a cloth or an eye, so the curtain has something to reveal.
19. **All rider shots: he stands planted in the hippo's side, legs apart, rather than sitting on it.** Fix: side-on seat with one leg down the flank, still wrapped and upright.
20. **ch1 38.4: the Bologna guard stands on the face of the wall, below the merlons, with a shadow under him.** Fix: put his feet behind the parapet.
21. **ch2 33.5-36.7: Enzo's boots stick up a metre from his body** and read as two gravestones. Fix: sit him in the mud with joined legs, or show no boots.
22. **ch2 45.3-48, golden hair: a big faceless yellow sack with arms.** Fix: three-quarter view with his face, or hair swinging behind him as he walks after the cart.
23. **ch2 134, roast pig reads as a loaf or a sleeping mole.** Fix: pink-brown pig, two ears, snout with nostrils, curly tail, apple.
24. **ch2 70.7, Enzo scratching the tally: the white quill reads as a knife** in a prisoner's hand. Fix: a stub of chalk.
25. **ch3 130, the traitor's head is cropped, and the black void face looks like the Grim Reaper.** Fix: start lower on the stairs and show a nose and chin in the candlelight.
26. **ch3 115.6, map: the "Bologna" banner sits right beside the unnamed castle on the hill,** so Monteveglio reads as Bologna. Fix: move that banner to the right of its own city and label Monteveglio on the map.
27. **All maps (ch1, ch3-ch6): rivers have white dashed center lines and read as highways,** while the real road is brown. "the Panaro" (ch4 95.8) is too small to read. Fix: wave ticks instead of dashes; Panaro label at twice the size.
28. **ch4 from 4.5, the "hawk" is a bluebird:** round head, blue body. The sparrow-and-hawk metaphor depends on it. Fix: brown, barred chest, strongly hooked beak, bigger than the sparrow.
29. **ch4 61.6, Big Dog's tongue is a red spike floating off the jaw,** and his tail touches the title. Fix: round pink tongue joined to the mouth; title 80 px to the right.
30. **ch4 183-190, the sun goes backwards:** half set in a dark sky at 186.9, high and bright at 187.5, and higher still in ch5 at 11. Fix: play the 186 dimming as a thought bubble, or keep the sun up until ch5 51.
31. **ch5 66.9-70.3, ripples in the soup: a bowl as big as the man stands on the ground,** and the two shots are nearly the same. Good idea, unclear picture. Fix: an upturned helmet of water in his hands, one close shot, three growing ripples, then hooves.
32. **ch5 99.2-101.7, night map: Bologna's white flag turns blue.** Fix: leave flags out of the night tint.
33. **ch6 9-77, day and night jump about:** blue day at the dam, night at the fire (20.9), dark at the gate (23), blue day at 28-35, sunset at 42.5. Fix: one cold gray dawn from 21 to 47.
34. **ch6 20.9, burning houses have lit windows,** so people seem to be inside, two seconds after the Saint Happy joke. Fix: dark windows, open doors, and a 0.5 s breath before the shot.
35. **ch6 26.8, "holding its breath": open red mouths and red balls on the cheeks** look like clowns. Fix: closed mouths and puffed cheeks in skin color.
36. **ch6 53-54.4, "Florence, October": a rider in Modena's gold and blue cross is racing.** Those were Castruccio's races, before Azzone came to Modena. Fix: plain or eagle riders. Also redraw the Florence lily (ch4 45.6, ch6 54.5): it reads as a red trident.
37. **ch6 100.6-101.4, pulling the city: the rope touches neither the men's hands nor anything solid.** Fix: one rope from the hands to a tower.
38. **ch6 160.4, army going home: the little city is pasted on top of the soldiers.** Fix: put it on a hill behind them.
39. **ch7 75.3-79.2, curtain "+" hippo: a red cross in a white badge reads as first aid,** and the picture holds for nearly 4 s. Fix: gold plus sign; bring in the "=" halfway.
40. **ch7 230-232, the bucket hug: the soldier has four arms** (two hugging, two hanging at the bottom edge). Fix: hide the default arms. This is the last laugh of the story.
41. **ch7 194, "A gate, opened from the inside!": different gate, different man** (red brick and an old guard; ch3 had gray stone and a hooded figure). Fix: reuse the ch3 135.7 shot.
42. **ch7 242.3-245.3, end bridge: the pig's side-view ear and snout stick out behind its front-view face,** and the film stops about 1.3 s after "The story's right here". Fix: hide the side head and hold a calm picture for at least 8 s, with an empty space where the arrow points for the end-screen card.

## NICE
43. **ch7 110, the pink paper son falling from the scissors looks like a bare child.** Make him white paper like the others. Also ch7 9.6: move the red X off the word "Reggio".
44. **Repeated tics:** the "both arms up" pose is used for joy, fear, surrender and running alike; give fear and surrender their own poses. About one narration line in five (99 of 522) starts with "And"; trim a few in ch5 and ch6, where it is one in four.
45. **ch2 27.6, "trapped against the water": calm rows facing us.** Turn some toward the stream, feet at the edge.

## Does it work?
- **Opening 30 s:** yes. Hippo, man, "three hundred years old", "war of the bucket" is a strong chain. Items 4 and 18 weaken it.
- **Finale:** yes. The dust clears on "bucket", the last tower rests against it, and "the only one still standing" lands. The dust wall (about 200.8-203.7) could be 0.5 s shorter. Item 41 is the only false note.
- **End bridge:** the line is excellent. The picture and the short hold are not ready (item 42).
- **Slowest stretches:** ch1 80-147; ch3 35-50 (walls, tower, friend).

## The 5 strongest shots
1. ch1 16.8-19.5: the wrapped rider on the hippo with the traveler staring (thumbnail).
2. ch7 207.9-210.6: the bucket standing beside the fallen towers (trailer end, or thumbnail).
3. ch5 73.5-76: the horsemen coming round the hill, then the downhill charge at sunset.
4. ch6 169-172: the sparrow leaves Passerino's hat and flies out of frame.
5. ch7 43.8-47: the red hat on the steps, the sparrow beside it.
Runners-up: ch5 165.5 KNOCK KNOCK; ch7 158.7 "That's us" with the phones; ch2 156 donkey in a bishop's hat.
