# Production sheet: How Did Ice Stop a Bullet in 1943? (20261230-ice-carrier)
## 1. Concept and packaging
- Format: one-liner documentary Short, "plan that backfired" (12:37 story lane). Proven: RealLifeLore 1.4M.
- Why it can trend: visual contradiction at frame 0 (a warship made of ice), a myth-busting mid-point (bullet bounces off ice), a funny true detail (generals' legs), a twist ending (three summers to melt), a two-choice comment question.
- Title options: "How Did Ice Stop a Bullet in 1943? 🧊" (100) | "Why Would You Shoot a Block of Ice? 🧊" (90) | "Why Did Britain Build a Warship Out of Ice? 🧊" (76). Chosen after the story pass: "How Did Frozen Wood Stop a Bullet in 1943? 🧊" (94), because plain ice is what shattered.
- Hook 0-1.5 s: finished ice carrier with planes on deck rolling on a grey Atlantic, "ICEBERG WARSHIP?!" at full size; voice "You'd never guess what Britain tried to build a warship out of. Ice."
## 2. Bible
- Look: cut-paper diorama (kit from made/20261229-fingerprints/kit.js): soft lamp shadows, lit cut edges, construction-paper fibre. Cold palette: sea #2B3D4F/#3C5366, sky #8A9BA6, ice #EEF5F5/#C7DDE2/#9EBFCA, pykrete tan #B58E5E, navy #2C3A55, khaki #8A7D59, stamp red #A8402F. No neon.
- Characters (generic paper puppets, no likeness): Pyke (tweed coat, beard, round glasses), Mountbatten (navy uniform, peaked cap, brass buttons, ribbons), 4 Allied commanders (khaki, caps, ribbons), 2 lab scientists (white coats).
- Props: ice carrier (3/4 view, bow lower-left), ICE block (pale blue), PYKRETE block (tan with fibres), brass bullet, blueprint, lake test ship with a red-roof hut.
- Continuity: ice block left / pykrete right on the table; after the first shot the ice block is gone.
- Voice: Kokoro am_michael, speed 1.06, natural mode.
## 3. Scenes (energy)
| # | t | energy | visual / camera | VO | sound |
|---|---|---|---|---|---|
| hook | 0-3.6 | HIGH | carrier, push 1.0->1.1, planes over | "You'd never guess..." | sea bed |
| ice | 3.6 | HIGH | punch-in + frost sparkles, ICE. | "Ice." | sparkle |
| bullet | 4.4 | RISING | bullet hits tan block, ricochets | "...stopped a bullet" | slap + ding |
| map/gap | 5.3-11 | TENSE | Atlantic map, U-boat sinks a ship; air-cover circles leave a gap, planes X | 1942... | impact, error |
| steel | 11.1 | LOW | steel bars vanish, gauge empties | steel short | tocks |
| pyke/float | 12.8 | RISING | Pyke + lightbulb holds ice; cube drops in tank, floats | use ice. It floats! | ding, thud |
| crack/lab | 16.5 | MID | block cracks; scientists stir pulp | ice cracks... | crackle, roller |
| pct/pyk | 19.8 | MID | pie 14% wood, PYKRETE block | fourteen percent | ticks, stamp |
| plan/ruler | 22.6 | HIGH | blueprint, 2,000 FT ruler vs Titanic 882 FT | the plan | riser, stamp |
| demo/room/gun | 26.8 | RISING | door opens, QUEBEC 1943; commanders + blocks; Mountbatten pistol | demo... pistol | tock, click |
| bang1/bang2 | 32.9-37 | PEAK | ice shatters, shake; pykrete, '?' hold | Bang x2 | impacts, silence |
| bounce | 37.1 | HIGH (mid-point 63%) | bullet zig-zags, commanders jump | bounces... legs | dings, whoosh |
| lake | 41.1 | DROP | Patricia Lake test ship | test ship | |
| needs/cancel | 43.8-51 | DROP | freezers, steel, wood pile; CANCELLED stamp | real one needed... | stamp |
| melt | 51.5 | quiet twist | lake, SUMMER 1-3, ship shrinks | three summers | dings |
| ask/loop | 55.4-58.7 | loop | hook frame + YES / NO WAY buttons, last 0.45 s = hook | would you sail... | pops |
## 4. Build notes
- Harness: Atlas cut-paper template slots, kit.js (cut-paper S()), story.js with word-keyed CUT table from phrases.json; hand-set caption GROUPS; whip/drop transitions.
- Sound: lib/sound.js synths + music_bed.py three-mood bed with a silence drop before the payoff.
## 5. Self-audit (checked on test frames and final.mp4)
- (a) hook 0-1.5 s: yes, finished carrier + 2-word hook at t=0/0.3/1.0.
- (b) continuity: yes, ice left/pykrete right; shattered ice removed after the shot.
- (c) high/low: yes, peak at bangs, drop at cancel, quiet twist at melt.
- (d) loop: yes, last 0.45 s is the hook frame; question loops to the hook line.
