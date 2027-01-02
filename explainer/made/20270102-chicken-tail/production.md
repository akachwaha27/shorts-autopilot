# Production sheet: 20270102-chicken-tail (explainer Short, 55.9 s, Halftone Dossier)

## 1. Concept and packaging
- Genre: animal "Why/How" explainer told as a case file (Halftone Dossier native moves: mugshot, numbered exhibits, redaction, stamp).
- Why it will trend: proven subject (Zack D. Films "Why Scientists Gave Chickens Fake Tails" 1.94M views in its first day), absurd visual at 0 s (a chicken in a Velcro coat with a clay-and-stick tail), a withheld result (CASE 2 redacted at 7 s, revealed at 45.6 s), a dinosaur payoff at 65 %, and an open comment question (which animal next?).
- Titles: "How Did 1 Stick Make a Chicken Walk Like a Dino? 🦖" (98, chosen) | "Why Did Chickens Get Fake Tails in 2014? 🐔" (94) | "Why Did Scientists Give Chickens Tails in 2014? 🦖" (98).
- 0.0-1.5 s hook: finished mugshot of the tailed chicken stepping in place on a height chart + "IT'S FOR SCIENCE" (slab, misregistered) at full size; voice: "Why would you strap a fake tail to a chicken's butt?" (hookscore 44).

## 2. Locked bible
- Palette (5 inks + paper): manila paper #efe4c8, sepia-black ink #2a211d (outlines 7 px, caption bar), teal #2e7d86 (overprint dots, coat, T. rex), mustard #e2a63a (highlight words, beak/legs, numerals), vermilion #d2452f (stamps, comb, Chile). Local: hen white #fbf6e9, clay #c98a4b, stick #c9a06a, lead grey #77716b, chick yellow #f1c94c.
- Hero: one side-view chicken rig facing right (chicken()): tapered drumsticks, mustard shanks, red comb/wattle, glossy eye (blinks seeded, never at t=0), teal coat with a mustard Velcro strap; fake tail = clay cone + wooden stick angled down-back; variants: weight (LEAD block on the hips), xray window (pelvis + mustard femur), mode knee (femur ~27 deg from horizontal, +-7.5) / hip (~38 deg, +-22).
- T. rex: teal side silhouette (trex()), solid with ink outline, or a 50 % teal shadow behind the chicken.
- Fonts: Alfa Slab One (headline/numerals), Archivo Black (captions, stamps, tags), DM Mono (HUD, data).
- Continuity: the tailed chicken always has coat + tail; the weight chicken always has coat + LEAD block and no tail; camera faces the chicken's left side (screen right = forward) in every shot.

## 3. Scene sheet (times from phrases.json)
| # | t | energy | visuals / camera | VO | text | sound |
|---|---|---|---|---|---|---|
| 1 hook | 0-3.2 | HIGH | mugshot, chicken stepping, push 1.03-1.12, punch on tail/butt, flash on butt | Why would you strap... | IT'S FOR SCIENCE (0-1.6) | buk-buk, claws, shutter |
| 2 kit | 3.2-6.9 | RISING | case folder slams, exhibits 1-3 pop on stick/clay/velcro, push to coat + RRRIP | Scientists did. A stick... | STICK/CLAY/VELCRO COAT tags | folder slap, stick, velcro rip |
| 3 tease | 6.9-10.4 | RISING | CASE 2 chicken with LEAD block, red dashed circle, RESULT redacted | And a weight in the wrong spot did nothing. | RESULT: ████ | marker, tape |
| 4 reason | 10.4-11.8 | LOW | hard cut, dark page, giant '?', eye close-up | The reason? | - | ba-GAWK, pop |
| 5 dinos | 11.8-15.4 | RISING | T. rex shadow + chicken, red string, rex tail drops off | Birds are living dinosaurs... | T. REX (RELATIVE), TAIL: LOST stamp | ding, tail thud, stamp |
| 6 front | 15.4-19.7 | MID | knee walk, CoM marker over toes, x-ray thigh + knee arrow, push in | weight sits up front... knees | WEIGHT UP FRONT, THE KNEE DOES THE WORK | claws, pop, blip |
| 7 trex | 19.7-23.8 | MID | T. rex rocking on a fulcrum, big tail ring, CoM at hips | A dinosaur like T. rex... | T. REX, BIG TAIL, WEIGHT AT THE HIPS | pops, settle |
| 8 chile | 23.8-28.8 | RISING | 2014 numeral, South America with Chile + pin; chick with tiny tail by its shell | In 2014, scientists in Chile... | 2014, CHILE, DAY 2 stamp | pin, peep, stamp |
| 9 grow | 28.8-33.3 | RISING | WEEK 1->12 counter as chick grows; x-ray pair NO TAIL 27 deg vs TAIL 38 deg | Twelve weeks later... | MORE UPRIGHT stamp | ticks, stamp |
| 10 swing | 33.3-36.4 | HIGH | dark page, two thigh bones swinging, 15 deg vs 44 deg wedges | And swung them almost three times as far. | ~3× | riser, hit |
| 11 dino | 36.4-40.6 | PEAK (65 %) | tailed chicken hip-walks, big T. rex shadow in step, punch + shake, flash | They walked from the hips... | FROM THE HIPS, DINO WALK stamp, SCIENTISTS THINK | big steps, stamp, shutter; music +2 dB |
| 12 twist | 40.6-42.1 | DROP | dark page, CASE 2 CLASSIFIED folder slides in | Now the twist. | - | music silence, folder |
| 13 weight | 42.1-45.5 | RISING | scale: stick vs LEAD level at 15 %; lead chicken walking + arrow | Other chicks carried... | 15% / 15%, RIGHT ON THE HIPS | clunk, claws |
| 14 nodino | 45.5-47.1 | HIGH | redaction rips off: NO DINO WALK; x-ray thigh stays flat | No dino walk. | NO DINO WALK stamp | silence then stamp + buzz |
| 15 behind | 47.1-49.2 | MID | split: ON THE HIPS (X) vs BEHIND THE HIPS (tick), lever arrow | It had to hang out behind. | tags | buzz, ding |
| 16 ig | 49.2-52.9 | HIGH | podium 1, medal IG 2015 on the chest, rays, confetti, flash | The study even won an Ig Nobel Prize. | IG NOBEL 2015 stamp | applause, bell, shutter |
| 17 next | 52.9-55.4 | MID | lineup: cat, pig, penguin with '?' stick tails, numbers 1-3 | So which animal should get a tail next? | YOUR PICK? | pops, ding |
| loop | 55.4-55.9 | - | the hook mugshot again (no text) | - | - | buk-buk |

## 4. Build notes
Canvas harness (build.js + shell-9x16), our own Halftone code: dots() density fields, dotPat() shade crescents in S(), paper multiply layer + grain, boil at 10 fps, dot-wipe transitions, slab headlines with misregistration, rough stamps. Library sounds listed in sound.md. No paid generator.

## 5. Self-audit (checked on the render): see review.md
