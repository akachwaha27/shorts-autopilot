# Production sheet: 20270101-whale-heart (explainer Short, Data Storytelling)

## 1. Concept and packaging
- Format: voiced "Why/How" animal explainer, 52 s, am_fenrir. Recipe: secret mechanism + scale ("the biggest heart on Earth barely beats"), proven now (Archevault Daily 3.84M views in 2 months, Zack D. Films 11.4M on the heart's size, MethodMath 21M heart-rate music Short).
- Trigger: a number that sounds impossible (2 beats a minute) against the viewer's own body (70), then a twist planted at 5 s and paid at 45 s (the slow/fast heart may cap how big any animal can get).
- Titles: "Why Does a Whale's Heart Beat Twice a Minute? 🐋" / "How Can a Whale Live on 2 Heartbeats a Minute? 🐋" / "Why Does Your Heart Beat 35x Faster Than a Whale's? 🐋"
- Hook 0.0-1.5 s: finished blue whale diving diagonally, x-ray heart window, pinned WHALE ECG strip (one minute, two spikes), hook text "30 SECONDS / PER BEAT" (different words from the spoken hook). The YOU strip scribbles in under it on line 1.

## 2. Bible (locked)
- Paper: Monterey fog chart paper #E4E9E7, grey-blue grid; ECG strips on pale rose strip paper #F2E2DC with a red-pink grid.
- Ink #1F2A33 (navy slate). Leads: red #B0372E = records / warnings / the whale's beats; blue #2F5C86 = human notes, "scientists think".
- Whale: blue-grey #5D7C93, dark #3C5366, mottles #A9BDC9, throat pleats #CBD6DC; always head to the RIGHT; small far-back dorsal fin, long flat head, flukes.
- Heart: muscle #A4473B, dark #72302A, highlight #C8705F; aortic arch #C58A80. Tag: muted safety orange #D4772F with 4 grey suction cups. Krill: coral #DE8A6A.
- Pencil performer (red/blue lead) in every chart scene. No neon, no glow.
- Voice: Kokoro am_fenrir, natural mode, emotion tags on hook / first try / peak / twist / question.

## 3. Scene sheet (times from phrases.json; T = phrase start - 0.32)
| # | time | energy | picture / camera | VO | text | sound |
|---|---|---|---|---|---|---|
| 0 | 0-4.55 | HIGH | whale diving diag, heart window beats at 0.1 s and on "two"; WHALE strip pinned; YOU strip scribbles 0.2-2.3; "2" ringed red on "two"; slow push 1.0-1.05 | Your heart... / A blue whale's? As few as two. | 30 SECONDS / PER BEAT (0-1.5 s) | fast ticks with the YOU scribble, one heavy thump on "two" |
| 1 | 4.55-8.38 | RISING | size line-up: person, elephant, whale silhouettes; dashed bigger slot + red "?" on "bigger"; pull back | And that slow heart may be why... | ? | pencil scratch, swish |
| 2 | 8.38-11.6 | MID | big heart on a dial scale, needle 0-400 landing on "four hundred"; YOURS ~10 OZ tiny heart | biggest heart... 400 lb | BIGGEST HEART ON EARTH | scale clunk, ticks |
| 3 | 11.3-15.2 | calm | Monterey Bay coast sketch, pin, boat; "2019" written on its word; first ECG note | In 2019... clocked one | 2019 / MONTEREY BAY | paper, pencil |
| 4 | 15.2-19.5 | quick | tag (lunchbox), 4 cups pop 1-4, 20-ft pole along a ruler; punch on each item | A sensor... pole | LUNCHBOX-SIZED / 1-4 / 20 FT | clicks per cup, suction pops |
| 5 | 19.5-20.7 | fun | boat + pole to the whale's back, tag sticks; stamp 1st TRY | First try. | ATTEMPT #1 | splash, thunk |
| 6 | 20.4-21.7 | RISING | whale tips into a dive, bubbles, water darkens | Then the whale dove. | | splash, bubbles |
| 7 | 21.7-25.7 | tense | dive chart: ECG above, depth profile below, whale icon rides the curve, bpm counter falls to the 4-8 band on "four to eight" | Down deep... | 4-8 / MIN band | slow heart thumps, bubble bed |
| 8 | 25.7-29.0 | PEAK / silence | hard cut close on the 2-bpm stretch: flat line, one spike, huge 2; "30 s" bracket | Sometimes just two... | 2 BEATS/MIN, 30 s | music cut 0.8 s before, single thump + punch |
| 9 | 29.0-31.2 | DROP | heart + aortic arch, blood dots stall, "?" | So how does the blood keep moving? | ? | |
| 10 | 31.2-36.5 | calm | arch balloons on the beat then squeezes, dots keep flowing; balloon lets go in sync; wide -> arch close -> balloon | Scientists think... balloon | STRETCHY ARTERY / scientists think | air hiss, thump |
| 11 | 36.4-38.7 | HIGH | hard cut: whale lunges, throat balloons, krill cloud; mini strip + counter 4 -> 10 "x2.5" on "sped" | When it lunged... | x2.5 | splash/gulp, quick thumps |
| 12 | 38.4-41.3 | RISING | dive chart at the surface: spout, counter climbs to 37 on its word | ...raced to thirty-seven | 37 | fast thumps, spout air |
| 13 | 41.3-44.2 | serious | bars DEEP 2 vs SURFACE 37 touching dashed NEAR ITS LIMIT line; pencil trembles | near its limit | NEAR ITS LIMIT? | ratchet ticks |
| 14 | 44.2-47.1 | PEAK 2 | dashed bigger ghost whale (the "?" slot from scene 1) + NEEDED bar bursting past the line, red X on "not" | bigger whale's heart might not keep up | BIGGER? X | paper tear, hit |
| 15 | 47.1-49.2 | quiet | stopwatch 0-30 s, flat line between two spikes | Thirty seconds between beats. | 30 s | clock ticks |
| 16 | 49.2-52.2 | loop | frame-0 layout: whale + WHALE strip; question at top; YES / NO WAY buttons from "could" | Could you hold your breath that long? | | soft thump into the loop |

## 4. Build notes
- Canvas harness + Lemo-Opuscar dataviz engine (MIT, `--pre engine.js`): pencilStroke, handText, ringPath. Whale, heart, tag, scale, boat, balloon, map, charts drawn here.
- Dive chart is illustrative (shape after the 2019 tag record: slow at depth, 2.5x bump when lunging, up to 37 at the surface), labelled ILLUSTRATION.
- Sound: stickman-video-director library (Rubberduck water, Kenney, artisticdude, CC0) + "Investigations" Kevin MacLeod CC BY 4.0; synthesized heart thumps (the whale's heartbeat has no recording).

## 5. Self-audit (filled after render)
(a) 0-1.5 s hook: YES. Frame 0 = finished whale with x-ray heart, YOU strip scrolling, WHALE strip with two beats, '30 SECONDS / BETWEEN BEATS' full size; checked at 0, 0.3, 1.0 s on the delivered file.
(b) Continuity: YES. Whale always head-right with the orange tag after 'first try'; same heart drawing on the scale, in the x-ray windows and in the artery scenes; the dashed bigger whale from scene 1 returns as the payoff in scene 14.
(c) High/low: YES. Quick tag sequence -> tense slowing chart -> music silence + single beat (peak) -> calm artery -> lunge and surface rush -> serious limit -> twist hit -> quiet 30 s.
(d) Ending/loop: YES. Last shot is the frame-0 layout (same whale, YOU + WHALE strips) asking viewers to count their own pulse; the loop lands on 'Your heart beats about seventy times a minute'.
