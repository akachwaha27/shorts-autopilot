# Production sheet: How Do Crabs Escape Their Own Shells? (20261231-crab-molt)

## 1. Concept and packaging
- Genre/format: voiced explainer Short, 9:16, ~50.5 s, Flat-Vector Science (pick.py style). 5:37 run = animal "How" explainer.
- Recipe: hidden paradox ("your skeleton grows with you; a crab's doesn't") + secret mechanism (the claw muscle is broken down so it fits through the joint). Proven: MinuteEarth "Molting Is Horrifying" (1,028,121 views in 19 days, 15.4x the channel median, Dec 11 2026; content/reference_signals.json).
- Trigger: body horror without gore (climbing out of your own skeleton, stomach lining included), a number (78%), a cliffhanger (soft = lunch), a two-choice comment question.
- Titles: "How Do Crabs Escape Their Own Shells? 🦀" (title.py 94) / "Why Does a Crab Shrink Its Claw by 78%? 🦀" (80) / "How Do Crabs Crawl Out of Their Own Skeleton? 🦀" (80).
- 0.0-1.5 s hook: frame 0 = a big blue crab, claws up, its old carapace already lifting off a pale new crab underneath; hook text "OUTGREW ITS ARMOR" (spoken: "Your skeleton grows with you. A crab's doesn't.").

## 2. Locked bible
- Blue crab, top view facing up: carapace olive-blue #6f8f86 / shade #526e66 / mottles #8eab9e, lateral spines; limbs blue #4f86b8 / #386692; claw tips red #d0503c; joints cream #f1e6cc; eyes on stalks.
- Soft new crab (same rig): pale blue-grey #c3d7dc limbs #b3cfe0, pink-red tips #eab0a3. Turns back into the hard palette in the armor scene.
- Empty old shell (exuvia, same rig, ghost flag): bleached straw #d9d2b2, hollow eye cups, dashed stomach-lining ghost.
- Red drum: bronze #c98a4a, dark back, black tail spot: contrasting colour, never blue.
- Claw close-up: side-view cheliped, soft palette, pink muscle #efb2a2 in a cutaway, dark joint brackets, dashed old-shell outline.
- World: Chesapeake shallows: sea-glass gradient #9fd3cc -> #3f8f93, sand #e6d29e, eelgrass greens, light shafts, bubbles. Darker water for "the hard part".
- Voice: Kokoro bm_george, speed 1.08, natural mode.

## 3. Scenes (energy)
| # | time | energy | visual | VO |
|---|---|---|---|---|
| hook | 0-3.0 | HIGH | big crab, lid lifting, skeleton chip YOU, ITS SKELETON label | Your skeleton grows... |
| climb | 3.0-5.8 | RISING | soft crab backing out under the empty shell, x-ray stomach + lining glow | So it climbs out... |
| weeks | 5.8-9.0 | LOW | loupe over the shell: old shell slab, soft new layer thickening | For weeks... |
| gulp | 9.0-11.5 | RISING | bubbles stream in, crab swells, strain lines | Then it gulps... |
| crack | 11.5-16.1 | HIGH | music silence 0.3 s, crack + shake, seam, lid lifts | Crack!... |
| hard | 16.1-18.1 | DROP | dark water, slow push | Now the hard part. |
| slide | 18.1-22.3 | RISING | soft crab slides out below the ghost; LEGS/GILLS/EYESTALKS; eye close-up | Every leg... |
| stuck | 22.3-26.4 | TENSE | diagonal claw cutaway, muscle bumps the narrow joint, TOO FAT | But that giant claw... |
| shrink | 26.4-28.5 | DROP->HIGH | music silence, muscle deflates | So the crab shrinks it. |
| m78 | 28.5-33.7 | HIGH (mid-point reward) | -78% counter (area-true), LAND CRAB STUDY tag, muscle slips through | In land crabs... |
| out | 33.7-37.4 | HIGH | soft crab slips free; zoom on the empty shell's lining, LINING LEFT BEHIND | Then out it slips... |
| soft | 37.4-40.2 | TENSE | jelly wobble, red drum looms, jaw snap | Now it's soft... |
| hides | 40.2-43.5 | RISING | eelgrass hide; old shell vs new crab +1/3 ruler, BLUE CRAB | So it hides... |
| armor | 43.5-46.1 | RELIEF | colour hardens, pebble tocks off | Within a few days... |
| end | 46.1-50.0 | HIGH | YES / NO WAY buttons from 'Would', old shell beside crab | Would you...? |
| loop | 50.0-50.5 | - | hook frame | - |

## 4. Build notes
Engine: made/20261229-cat-grass helpers (cam, pill, chip, shade, ribbon, captions, whip/puff transitions) + new crab(), bigClaw(), fish(), sea(), skeletonIcon(). Sound: lib/sound.js kit, synthesized water, bubbles, creaks, squelches, crack cluster (see sound.md). Music: music_bed.py curious, cut to silence before "Crack" and "So the crab shrinks it", +2 dB under the 78% reveal.

## 5. Self-audit (checked on the render)
(a) Hook: finished crab, lid lifting, hook text at t=0/0.3/1.0: yes. (b) Continuity: one crab rig in three palettes; soft crab always pale until armor; old shell always straw: yes. (c) High/low: crack HIGH -> hard part DROP; stuck TENSE -> shrink silence -> 78% HIGH: yes. (d) Ending: two-choice question, loop to the hook crab: yes.
