# Production sheet: 20261229-gimli-glider (explainer Short, unattended run)

## 1. Concept and packaging
- Genre/format: one-liner true story Short ("silent hero / unbelievable survival" from SHORT_STUDIO), 35-60 s, voiced (Kokoro am_fenrir).
- Two sentences: A brand-new jet got about half the fuel it needed because the fuel was worked out in pounds instead of kilograms, so both engines died high over Canada. So a captain who flew gliders for fun and a co-pilot who knew an old air base glided 69 people onto a runway that had become a race track on family day, and everyone survived.
- Why it can trend: proven subject (RealLifeLore "An Airplane Ran Out of Fuel at 41,000 Feet", 6.3M views); trigger = "one tiny mistake, huge stakes" + survival relief; the math/unit angle invites comments (pounds vs kilograms).
- Titles: "How Did 1 Wrong Unit Empty a Jet's Fuel? ✈️" / "How Did a Math Mistake Stop a Jet's Engines? ✈️" / "Why Did This Jet Run Out of Fuel Mid-Air? ✈️" (scored with title.py; best kept in meta.json).
- 0.0-1.5 s hook: a big head-on airliner, fully drawn and centred, gliding with dead engines (fans windmilling slowly, no exhaust), clouds streaming up past it; hook card "0 ENGINES LEFT" at full size. Spoken: "You're at 41,000 feet and both engines die. Why? One wrong unit."

## 2. Locked bible
- Look: Mid-century Cartoon (Lemo toon.js primitives: off-register cels, broken breathing ink, flat shade planes, sunbursts, back-ease pops, iris and colour-block wipes). Palette "1983 summer sky": powder blue sky #A9C8D6 / #7FA5B8, cream #F6EEDC, warm paper #EFE6D2, tomato #CF5A43 (the jet's tail and the one accent), mustard #E0AE4A (warning lamps, fuel), teal #4F8E89 (Lake Winnipeg, metric), meadow #93A86C, asphalt #5D5A56, ink #2A2421. No neon, no glow.
- The jet: cream body, tomato tail with NO airline logo or name, teal cheat line, two engines; head-on rig jetF() and side rig jetS(); keeps the same colours in every shot.
- Captain: navy uniform, captain's cap with gold band, grey moustache, calm half-lid eyes. Co-pilot: navy uniform, cap with plain band, dark hair, no moustache, always screen-right of the captain. Fuel crew: mustard overalls.
- Fuel: always mustard. KG = teal tag, LB = tomato tag through the whole film.
- Continuity: the jet flies left-to-right in every side shot; Gimli runway shots keep the crowd on the right.

## 3. Scenes (times from phrases.json; energy)
| # | time | energy | picture / camera | VO | text | sound |
|---|---|---|---|---|---|---|
| 1 hook | 0-5.0 | HIGH | head-on jet, clouds rushing up, slow push; 3.0 punch-in on a dead engine fan + OFF lamp; 3.6 two weight blocks LB / KG slam in | You're at 41,000 feet... One wrong unit. | 0 ENGINES LEFT (0-1.6), 41,000 FT altimeter | wind bed, thud, power-down, two stamps |
| 2 date | 5.0-10.9 | calm/curious | calendar JULY 1983 over the apron; 8.0 cut to the shiny new jet side view at the gate, NEW starburst, 767 on the tail | July 1983... | JULY 1983, NEW!, 767 | paper flip, pop, sparkle |
| 3 metric | 10.9-13.1 | curious | road sign flips 60 MPH -> 100 km/h, ruler inch->cm | And Canada was switching to metric. | METRIC | flip tick, ding |
| 4 kg | 13.1-14.9 | rising | clipboard: FUEL NEEDED in KG, teal KG block drops | The fuel had to be in kilograms. | KG | thud, pop |
| 5 lb | 14.9-17.2 | rising | fuel man reads the pounds number (1.77) instead of 0.8; tomato LB stamp on the sheet | The crew used the number for pounds. | 1.77 LB vs 0.80 KG | stamp, error |
| 6 half | 17.2-20.4 | tense | side jet climbing, wing tank cutaway filling only to half, dashed NEEDED line | about half the fuel | NEEDED / ~HALF | riser, pump gurgle blips |
| 7 quits | 20.4-22.5 | HIGH | split screen two engines; left fan stops on 'quits', right on 'other'; amber lamps | One engine quits. Then the other. | OFF / OFF | power-down x2, alarm blips |
| 8 silence | 22.5-26.4 | LOW (silence) | wide quiet sky, jet small gliding; 69 heads card | Silence... 69 people on board. | 69 ON BOARD | music cut, wind only |
| 9 glider | 26.4-29.5 | rising | captain close-up, thought bubble with a sailplane | Lucky break one? | GLIDER PILOT | pop, ding |
| 10 copilot | 29.5-33.4 | rising | co-pilot points at a map: Lake Winnipeg, Winnipeg, Gimli pin, jet route | Lucky break two? | OLD AIR BASE | pen scratch, pop |
| 11 gimli | 33.4-34.9 | suspense | stamp GIMLI over a top view of the old runways | Gimli. | GIMLI | silence then stamp |
| 12 track | 34.9-37.9 | HIGH (mid-point reward) | ground view: race cars, go-karts, families, FAMILY DAY banner, jet descending at the lens; punch-in + shake | But Gimli was now a race track. On family day. | RACE TRACK, FAMILY DAY | impact, crowd |
| 13 high | 37.9-41.0 | tense | approach diagram: jet above the dashed glide path, HIGH and FAST tags | Too high and too fast... | TOO HIGH / TOO FAST | riser |
| 14 slip | 41.0-44.4 | HIGH | head-on jet rolls sideways, falls fast, arrows | He tipped the jet sideways, to drop fast. | SIDESLIP | whoosh, wind swell |
| 15 crash | 44.4-48.1 | HIGH | side jet lands, nose gear folds, nose scrapes with sparks; 46.2 kids pedal away | The nose wheel collapsed... | | impact, scrape, bike bells |
| 16 stop | 48.1-51.4 | relief | jet stopped nose-down, tail high, crowd safe behind a gap; slides out | All 69 survived. | ALL 69 SURVIVED | success |
| 17 again | 51.4-54.0 | triumph | repaired jet flying, year counter 1983 -> 2008 | flew for 25 more years | +25 YEARS | powerup, sparkle |
| 18 end | 54.0-57.6 | question | head-on jet again (loops to frame 0), two buttons LB? / KG? | Would you have caught it? | LB? / KG? | pops |

## 4. Build notes
- engine.js = Lemo toon.js bundled with esbuild (MIT); story.js written fresh for this film (helpers modelled on made/20261223-wojtek-bear: cam, card, burst, captions, dispatcher).
- Sound: lib/sound.js synth kit (voiceover mode) + music_bed.py beds (curious -> tense -> near-silence -> tense -> curious), mix.sh.

## 5. Self-audit (filled after the render)
See review.md.

## Self-audit (checked against the delivered final.mp4)
(a) 0-1.5 s hook: YES - finished head-on jet with dead fans + '0 ENGINES LEFT' + '41,000 FT' at t=0, 0.3, 1.0; hookscore 55.
(b) continuity: YES - jet colours, logo-free tomato tail, LB = tomato / KG = teal, crowd on the right, jet left-to-right in side shots; nose gear down until 'collapsed'.
(c) high/low: YES - shock (engines) -> quiet 'Silence' with music at 25% -> suspense beat before GIMLI -> race-track peak at 61% -> collapse peak -> relief.
(d) loop/ending: YES - last scene returns to the hook frame (head-on jet in the same sky) with LB / KG choice and 'LB OR KG? COMMENT!'.
Note: the 2-s scene changes are broken by in-shot pops every ~1 s; the 5-10 s date/jet setup is the slowest stretch.
