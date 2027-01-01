# Production sheet: 20270101-plane-ashtray (explainer Short, one-liner story slot 12:37)

## 1. Concept and packaging
- Genre: one-liner story / hidden-paradox explainer ("why X still exists"). Proven: Zack D. Films "Why Airplane Bathrooms Have Ashtrays 🤔" (15,272,576 views, published 2026-12-23, content/reference_signals.json). Our script, visuals and title are our own (Varig 1973 cause + 2011 Jazz Air 9-hour delay twist).
- Trigger: paradox (no smoking, yet an ashtray is required), then a true absurd payoff (9 hours for an ashtray).
- Title options: "How Did 1 Ashtray Delay a Flight 9 Hours? ✈️" (98, chosen; v1 "Ground a Plane for 9 Hours" changed because the plane itself flew to Halifax) / "Why Do Plane Bathrooms Still Have Ashtrays? 🚬" (80) / "Why Is There an Ashtray in Your Plane Toilet? 🚬" (80)
- Hook 0-1.5 s: frame 0 = a plane toilet door filling the frame: NO SMOKING sign directly above a big steel ashtray, red arrow at it, hook text "WHY IS THIS HERE?"; spoken "You can't smoke on a plane. But a missing ashtray can ground one."

## 2. Locked visual bible
- Flat-Vector Science, dusk cabin palette: wall #9fb1bf/#c3d0da, door #d9dfe3, steel ashtray #c9ced3 (flap #dde2e6), brass latch #c9a45a, warning red #c8553d, mustard #e0b24e pills, ink #24303b. 1973 scenes: dusk sky #3e5068->#8c8aa0, onion fields #8a8f5f, Paris silhouette with the tower.
- Passenger: purple shirt #7a5a8a, sandy hair, same in sneak / panic / stub shots (hand = same purple sleeve). Rule makers: 3 people (navy/red tie, slate/navy tie, olive/brass tie). End viewer: navy shirt.
- Planes: cream 707-style jet with navy stripe (1973 / gate); white turboprop with red tail (2011), no real logos.
- Continuity: ashtray always on the door under the sign; the trash bin is the PUSH flap; the empty-slot outline = missing ashtray.

## 3. Scene sheet (energy) - v1 below; v2 after the story review re-keyed scenes 7-14 to the new lines (see story.js)
| # | time | energy | visual / camera | VO | text | sound |
|---|---|---|---|---|---|---|
| 1 hook | 0-2.5 | HIGH | lav door, push-in 1.05->1.16, punches on smoke/plane, flap rattles | You can't smoke on a plane. | WHY IS THIS HERE? | flap clank x2 |
| 2 ground | 2.5-4.7 | HIGH | whip; jet at the gate, inset empty slot, GROUNDED stamp | But a missing ashtray can ground one. | MISSING ASHTRAY / GROUNDED | engine idle, stamp |
| 3 rule | 4.7-8.3 | RISING | puff wipe; top-down plane, 3 toilets light up with ashtrays; rule page slides up; zoom on ? | Plane bathrooms... It's the rule. So why? | EVERY PLANE TOILET / §25.853(g) / THE RULE / ? | pops, paper, stamp, ding |
| 4 varig | 8.3-15.8 | RISING | cut; dusk fields near Paris, jet on approach gear down, smoke streams from the rear; zoom to rear | In 1973... rear toilet. | 1973 / NEAR PARIS / A REAR TOILET | jet approach, smoke hiss |
| 5 bin | 15.8-20.3 | TENSE | cut; cutaway trash bin, lit cigarette falls into paper towels, smoke wisp | Investigators think... trash bin. | INVESTIGATORS THINK / TRASH BIN | flap click, paper, hiss; music cut 19.9-20.9 |
| 6 quiet | 20.3-22.9 | LOW | 123 small figures on dark field, slow push | A hundred and twenty-three people died. | 123 PEOPLE DIED | low tone only |
| 7 makers | 22.9-29.9 | RISING | officials at table -> NO SMOKING sign + alarm -> sly passenger with a cigarette | So the rule makers... sneaks one anyway. | RULE MAKERS / NO SMOKING / SOMEONE ALWAYS DOES | pops, chirp, swish |
| 8 panic | 29.9-34.1 | HIGH (peak 1) | whip; alarm rings, panic face + shake; then bin vs ashtray arrows, eyes dart | And when that alarm beeps... go? | BEEP! BEEP! / PANIC! / WHERE DOES IT GO? | beeps, riser, impact; music dip 33.9 |
| 9 choice | 34.1-38.2 | HIGH (mid-point reward) | X over paper towels; hand stubs it in the ashtray, tick; wide door | Not in the paper towels. In the ashtray, right by the door. | NOT HERE! / RIGHT BY THE DOOR | error buzz, clank, sizzle, success |
| 10 matters | 38.2-40.5 | RISING | checklist BEFORE IT LEAVES: ENGINES/FUEL/OXYGEN/ASHTRAY tick | And that ashtray really matters. | IT REALLY MATTERS | pen stroke, ding |
| 11 jazz | 40.5-44.4 | RISING | turboprop at Fredericton gate, clock races to 9 h | In 2011... nine hours, | 2011 / CANADA / 9 H | prop idle, ticks, bell |
| 12 map | 44.4-49.2 | RISING | map: empty plane flies to Halifax, picks up an ashtray, flies back | while the empty plane flew to Halifax... | EMPTY PLANE / FOR 1 ASHTRAY | whooshes, power-up |
| 13 nine | 49.2-51.1 | HIGH (peak 2) | balance: 9 HOURS vs 1 ASHTRAY, ashtray side drops | Nine hours. For an ashtray. | NINE HOURS. / FOR AN ASHTRAY | music drop 48.75, thud, impact, clank |
| 14 end | 51.1-55.1 | DROP | gate window, viewer thinking; two choice buttons | So, would you have waited nine hours? Or flown without it? | WOULD YOU? / WAIT 9 H / FLY ANYWAY | pops |
| 15 loop | 55.1-55.6 | - | hook scene, no text, loops to frame 0 | - | - | clank |

## 4. Build notes
Canvas harness + lib/ H and SOUND kit; helpers from made/20261231-crab-molt (cam, pill, stamp, dispatcher, captions); new rigs: ashtray(), noSmoke(), detector(), person() with 2-bone IK hands, jet(), prop(), planTop(), duskField(). Sound synthesized from the kit (see sound.md). Music: music_bed.py curious/serious/tense/curious joined with 1.5 s crossfades, silences at 19.9 and 48.75.

## 5. Self-audit (checked on the render)
(a) hook: PASS - frame 0 = finished door + ashtray + WHY IS THIS HERE?, pulsing arrow, the twist ("can ground one") at 1.8 s. (b) continuity: PASS - same purple passenger, same turboprop for GROUNDED and 2011, ashtray always under the sign. (c) high/low: PASS - grief card at 20-22.7 s (music down) between the tense bin shot and the rising rules beats; peaks at the panic (34 s) and "Nine hours. For an ashtray." (54 s). (d) loop: PASS - the last 0.55 s is the frame-0 door with the OVERKILL/RIGHT buttons.

### v2 changes after the fresh-eyes story review
- Script order fixed: after the 1973 crash the film now says smoking was still allowed then, the rules changed (no cigarettes in bins, ashtrays instead), and LATER smoking was banned, with ashtrays kept for the people who still sneak one (v1 implied the ban already existed in 1973).
- Officials have neutral faces; a 1973 armrest-ashtray shot sits between the grief card and the officials.
- "Every plane toilet" -> "AIRLINER TOILETS" / "US AIRLINER RULES"; "someone always" -> "some people still"; Jazz Air line now "Passengers waited nearly nine hours" with the clock running from 2:50; ending is a real choice (OVERKILL / RIGHT) and the choice buttons stay on the loop shot of the door.
- Hook: no long gap before the twist, pulsing arrow; the grounded plane is the same turboprop as the 2011 story, with the door inset showing the empty ashtray outline; hard cuts instead of whips where half a scene showed.
