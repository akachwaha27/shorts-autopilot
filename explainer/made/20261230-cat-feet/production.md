# Production sheet: Why Does Your Cat Land on Its Feet? (20261230-cat-feet)

## 1. Concept and packaging
- Format: voiced explainer Short, 55.2 s, Isometric Infographic (Lemo-Opuscar iso engine + our own screen-space faceted cat rig).
- Recipe: secret mechanism + hidden paradox. Proven subject: Zack D. Films "Do Cats Always Land On Their Feet?" (38.6M views); never their script, shots or Burj angle. Our angle: the two-halves physics trick, then the 1987 study twist (worse up to 7 floors, then better) with the survivorship-bias hedge.
- Why it trends: universal pet subject, everyday myth, a visual contradiction at frame 0 (upside-down cat mid-fall), a counter-intuitive mid-point and a yes/no comment question.
- Title options: Why Does Your Cat Land on Its Feet? 🐱 (94) | How Do Cats Always Land on Their Feet? 🐱 (94) | How Did 132 Falling Cats Surprise Vets? 🐱 (98, weaker search)
- 0-1.5 s hook: finished frame: blue-grey tabby upside down, legs up, falling past a brick tower, dashed you-are-here ring, "IT SHOULDN'T / WORK" at full size. Spoken: "Why does your cat always land on its feet?"

## 2. Locked bible
- Cat: original blue-grey tabby (#7E8A97 three tones, stripes #424B56, white belly/paws/muzzle, amber eyes, pink nose), side view facing right, built as two rolling cylinders (front + back half) so stripes and belly slide as it rolls; reserved hue.
- World: warm paper-grey ground with dot lattice; terracotta brick towers, teal glass; mint = vet clinic; coral = injuries / "no"; mustard = speed, arrows, current caption word. Ink #2B2F36 labels with iso-cube chips. Person (flail gag): blue shirt billboard figure.
- Light/camera: flat three-tone faces (no lighting); screen-space camera with drift + punch-ins; iso cameras with slow push and punches.
- Voice: Kokoro bm_george, speed 1.08 (last explainer short was af_bella).

## 3. Scenes
| # | time | energy | visual / camera | VO | text | sound |
|---|---|---|---|---|---|---|
| 0 hook | 0-3.4 | HIGH | cat upside down falling past tower; starts turning at 2.2; punch on "feet" | Why does your cat always land on its feet? | IT SHOULDN'T WORK (0-1.6), UPSIDE DOWN | wind, whoosh, meow, swish |
| 1 study | 3.4-8.1 | RISING | 132 cat icons pop on an iso board, count-up; on "weird" icons flip, ?! stamp | A study of 132 falling cats got weird. | 132, FALLING CATS | 33 ticks, ding, glitch, stamp |
| 2 push | 8.1-10.7 | RISING | cat paddling in air, dashed arrows to empty air end in coral X's | nothing to push against | NO FLOOR. NO WALL. | swishes, error blips |
| 3 flail | 10.7-12.5 | HIGH (gag) | a person tumbling, limbs windmilling; the cat sits below, unimpressed | Try it, and you'd just flail. | YOU | cloth flaps, slide whistle, slap |
| 4 bend | 12.5-16.4 | LOW->RISING | close-up, bend in the middle, dashed seam, glue blob, FRONT/BACK pins | bends in the middle... glued together | FRONT, BACK, BENDS HERE | creak, squish |
| 5 front | 16.4-19.5 | HIGH | front legs tuck, front half rolls 90° with mustard arc | front half spins fast | LEGS IN, 90°, FAST | swish, big whoosh, ding |
| 6 back | 19.5-22.9 | DROP | back legs stretch, back half turns ~10° the other way, coral arc | back half barely turns | LEGS OUT, 10°, FRONT 90° · BACK 10° | small tock |
| 7 swap | 22.9-25.1 | HIGH | front out, back in, back half catches up (big coral arc) | Then it swaps. | SWAP!, FRONT OUT, BACK IN | whoosh |
| 8 feet | 25.1-27.9 | RELEASE | lands on a grass iso board, squash, dust, sits | No push. Feet down. | 0 PUSH, FEET DOWN stamp | thump, rustle, stamp, meow |
| 9 ny | 27.8-33.5 | LOW (setup) | iso city: tower with floor numbers, mint vet clinic, cat icons on a route | In 1987, New York vets... | NEW YORK, 1987, VETS, 132 CATS | city bed, bell, paws |
| 10 inj (MID-POINT) | 33.5-37.1 | PEAK | coral iso bars from each floor rise to 7, riser, then floors 8-14 snap shorter; punch + stamp | worse up to seven floors... then better | INJURIES PER CAT, 7 FLOORS, WAIT, WHAT? | rising blips, riser, falling blips, impact, stamp |
| 11 speed | 37.1-42.1 | RISING | cat falling past floors, floor counter to 5, gauge locks at 60 MPH | top speed, near sixty miles an hour | FLOORS: 5, 60 MPH, ≈97 KM/H, TOP SPEED | wind rise, 5 tocks, lock click |
| 12 chute | 42.1-46.8 | LOW | cat spreads flat, calm eyes, air arrows, dashed parachute | relaxes and spreads out | ONE IDEA, RELAXED, SPREAD OUT | cloth flap, purr |
| 13 vet | 46.8-50.1 | LOW (hedge) | icons walk into the clinic; dashed outlines with ? never arrive (non-graphic) | worst-hurt cats never reached a vet | COUNTED, NEVER COUNTED? | bell, soft blips |
| 14 end | 50.1-54.6 | RISING | window screen slides shut over the cat; YES / NOT YET buttons | keep that window shut. Has your cat ever landed on its feet? | SCREEN: SHUT, YES, NOT YET | slide, click, pops, meow |
| loop | 54.6-55.2 | HIGH | hook composition (t -> hook(0)) | - | - | whoosh |

## 4. Build notes
- Engine: Lemo-Opuscar iso-infographic engine.js (MIT, bundled via lemo_engine.sh), harness H + SOUND kit from the Explainer Toolkit.
- Original rigs in story.js: cat() (two rolling half-cylinders, visBand() for belly/stripes), person(), icon() Isotype cat head, tower()/clinic()/board()/road() iso builders.
- Sound: synthesized from the kit (no recording library this run); music_bed.py curious bed.

## 5. Self-audit (checked on the render)
(a) hook: finished subject + 3-word hook at t=0/0.3/1.0: yes. (b) continuity: one cat design, palette and tower throughout: yes. (c) high/low: flail gag and mid-point peak against the low setup/hedge scenes: yes. (d) loop: last 0.55 s returns to the hook composition, last line ends on "feet" like the hook: yes.
