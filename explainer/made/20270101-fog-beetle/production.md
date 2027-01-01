# Production sheet: 20270101-fog-beetle (explainer Short, unattended run)

## 1. Concept and packaging
- Genre/format: animal "secret mechanism" explainer Short, 35-60 s, voiced (Kokoro am_michael, natural mode).
- Two sentences: In a desert where it almost never rains, a beetle climbs a dune on foggy nights and does a headstand with its back to the wind, so fog droplets collect on its back and roll into its mouth. So famous was a bumpy cousin for catching fog that it inspired gadgets, but in a 2010 fog test it never did the headstand: the pose, not the bumps, is the trick.
- Why it can trend: proven subject (Zack D. Films "How Desert Beetles Drink Fog", 1.06M views, in content/reference_signals.json); triggers = impossible-sounding claim (drinks with no rain) + a funny pose + a myth-flip twist at the end + an easy yes/no comment question.
- Titles (scored in meta): "How Does a Beetle Drink Fog Upside Down? 🪲", "Why Does This Beetle Do Headstands at Night? 🪲", "How Can You Drink Fog Like This Beetle? 🪲".
- 0.0-1.5 s hook: the finished black beetle already in its headstand on a moonlit dune crest, fog drifting over it, blue drops rolling down its back to its mouth; hook card NO RAIN? NO PROBLEM at full size. Spoken: "You'd never guess how this beetle drinks. It does a headstand."

## 2. Locked bible
- Look: Mid-century Cartoon (Lemo toon.js: off-register cels re-rolled on twos, breathing broken ink line, flat shade planes, starbursts, back-ease pops, iris and colour-block wipes, paper finish). No neon, no glow.
- Palette "Namib night": night sky #23384A -> #557687, moon cream #F6EEDC on mustard plate #E0AE4A, dune apricot #E3A867 / shade #C27F48 / ridge #F0C98E, fog cream-grey #E4E4DA (translucent), water powder blue #8FC3D6 with cream highlight, coral #CF5A43 for alerts and X, teal #4F8E89 for checks and the ocean, day sky #F4DDB0 -> #EFC58A with mustard sun.
- Hero beetle (Onymacris-like, our own design): glossy black oval wing case with three fine grooves and a slate shine plane, moonlight rim, small round thorax, round head with one big cream eye, two antennae, six long slate-grey legs (IK to the ground), far legs darker. Always faces right when drinking (head down right, back up-left into the wind from the left). Headstand angle 23 degrees.
- Bumpy beetle (the famous cousin, another species): rounder, charcoal-brown shell with cream bump dots, shorter tan legs, tagged ANOTHER SPECIES.
- "You": egg-head person, dark hair, teal striped shirt.
- Continuity: wind and fog always come from the LEFT (the ocean side); drops always blue; the hero never loses its eye colour.

## 3. Scenes (times from phrases.json)
| # | time | energy | picture / camera | VO | text | sound |
|---|---|---|---|---|---|---|
| 1 hook | 0-4.05 | HIGH | hero in headstand on crest, fog, drops rolling; slow push, punch on 'headstand' | You'd never guess... headstand. | NO RAIN? NO PROBLEM (0-1.5) | wind, drip, pop, sparkle |
| 2 desert | 4.05-6.7 | curious | blazing day dunes, heat waves, beetle walking; a cloud drifts over on 'rains', one drop fizzles | In a desert... rains. | - | swish, tiny drip, fizz (glitch) |
| 3 gauge | 6.7-9.85 | curious | giant rain gauge, signpost NAMIB DESERT, water only to 1/2 inch on 'half' | The Namib gets about half an inch a year. | ½ INCH A YEAR | pop, blip fill, ding |
| 4 question | 9.85-11.95 | rising | beetle face close-up, thought bubble '?' fills with fog on 'Fog' | So what does it drink? Fog. | FOG | pop, whoosh, stamp |
| 5 fog rolls | 11.95-16.4 | calm/rising | night: ocean left, fog bank rolling over dunes; calendar 1x A MONTH, clock ≈ MIDNIGHT | About once a month... ocean. | 1× A MONTH, ≈ MIDNIGHT | waves whoosh, pops, bell |
| 6 climb | 16.4-19.3 | rising | beetle climbs a steep slope, camera follows, sand trickles | The beetle climbs... dune. | - | ticks per step, pop at top |
| 7 turn | 19.3-21.27 | rising | crest, wind arrows from left, beetle flips to put its back to the wind | It turns its back into the wind, | WIND | whoosh, swish |
| 8 headstand | 21.27-22.85 | HIGH | tips up into the headstand (overshoot), punch + shake, 23° angle marker | and stands on its head. | 23° | jump, impact, ding |
| 9 drops | 22.85-27.75 | HIGH | macro on the back: specks stick, merge fat, roll to the mouth, gulp | Fog droplets stick... mouth. | - | blips, pops, slide, gulp |
| 10 hours | 27.75-29.85 | calm | beetle holds pose, big clock hands spin, moon crosses | It can hold that pose for hours. | 3-4 HOURS | ticks |
| 11 weight | 29.85-33.6 | HIGH (mid-point reward 59%) | BEFORE vs AFTER beetle, block stacks 3 vs 3+1 blue; punch on 'third' | In one night... weight. | ONE NIGHT, UP TO +⅓ | impact, success |
| 12 you | 33.6-36.6 | funny | you gulping a jug, 20 bottles emptying, counter to 20 L | That's like you gulping twenty liters! | 20 L | gulps, count, ding |
| 13 twist | 36.6-38.1 | DROP then rising | coral rays, TWIST! burst, hero peeks | Now, the twist. | TWIST! | silence, scratch (glitch), stamp |
| 14 bumpy | 38.1-41.95 | curious | bumpy beetle on a spotlit pedestal, camera flashes, call-out on bumps, two gadgets pop | A famous bumpy beetle inspired fog-catching gadgets. | FAMOUS, ANOTHER SPECIES, INSPIRED | shutter, pops |
| 15 test | 41.95-46.25 | tense | fog chamber, 2010 LAB TEST, hero headstands ✓, bumpy stays flat ✗ | But in a 2010 fog test... headstand. | 2010 FOG TEST, ✓ / ✗ | stamp, error |
| 16 walked | 46.25-47.95 | funny | bumpy beetle strolls a loop with footprints and music notes | It just walked around. | - | ticks, blip notes |
| 17 verdict | 47.95-51.35 | triumph | seesaw POSE vs BUMPS tips to POSE | The verdict? The pose matters more than the bumps. | THE VERDICT | thud, success |
| 18 end | 51.35-54.47 | question | back to the hook frame, YES! / NO WAY buttons | Would you stand on your head for a drink? | YES! / NO WAY | pops, ding |

## 4. Build notes
- engine.js = Lemo toon.js bundled with esbuild (MIT); story.js written fresh: beetle() rig with 2-bone IK legs onto any ground function, bumpy variant, drops along the back path, helpers (cam, card, burst, captions, dispatcher) modelled on made/20261229-gimli-glider.
- Sound: lib/sound.js synth kit (voiceover mode) + music_bed.py curious bed, mix.sh.

## 5. Self-audit
Filled in after the render (see review.md and the log row `studio_audit`).
