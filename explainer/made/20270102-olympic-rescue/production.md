# Production sheet: 20270102-olympic-rescue (explainer Short, one-liner true story, 52.3 s, Brick Toy)

## 1. Concept and packaging
- Genre: documentary-style Short, "silent hero" true story (12:37 one-liner story slot; the story bank is used up, so a story proven this week).
- Why it will trend: proven subject (Zack D. Films "Olympian Halts Race To Save Sailors" 1.43M views in 5 days), a moral dilemma viewers answer for themselves (medal or strangers), a toy-brick world that reads in one glance, a twist (22nd -> 2nd) and a two-choice comment question.
- Titles: "Why Would You Quit an Olympic Race in 2nd? ⛵" (98, chosen) | "Why Would You Stop an Olympic Race for 2? ⛵" (98) | "How Did 22nd Place Earn Olympic Glory? ⛵" (100, less honest: he earned respect, not a medal).
- 0.0-1.5 s hook: finished frame: Lemieux (red vest, white cap) hiking out on his Finn, worried face to camera, the capsized 470 and a sailor waving in the water behind him; text THE MEDAL / OR THEM? at full size; voice "Why would you quit an Olympic race in second place?" (hookscore 55).

## 2. Locked bible
- World: brick sea (2x2 glossy columns stepping at 12 fps, deep blue -> light blue -> white foam studs) in a navy tray on a real oak desk; blurred room behind; map card, mug, pencil, a SEOUL 1988 place card on the desk.
- Lemieux: white cap, red life vest over white shirt, navy legs; Finn: white hull, red sheer stripe, one grey mast, one white sail printed CAN with a red band. Always the one-person boat.
- Singapore sailors: black hair, yellow vests (Chan red shirt, Siew white shirt); Siew is the hurt one (holds his arm) in every shot. Their 470: red hull, SIN sail, lying on its side.
- Rescue launch: orange, red/blue blinking light bar. Judges: navy blazers, yellow ties. IOC president: grey hair, glasses, dark suit, red tie, at a wooden lectern. No Olympic rings, no real likenesses.
- Palette: brick primaries red #c91a09, blue #0055bf, yellow #f2cd37, white #f2f2ee, ink #1b2a34, sea #0a3f8a -> #6fb4ea.
- Type: Fredoka 700, tags on toy plates with studs, captions on a dark pill with a red brick icon at y 1500.
- Voice: Kokoro af_heart, natural mode, warm storyteller.

## 3. Scene sheet (times from phrases.json)
| # | t | energy | visuals / camera | VO | text | sound |
|---|---|---|---|---|---|---|
| 1 hook | 0-3.0 | HIGH | Lemieux hiking out, capsized boat behind; slow push, punch on "quit" | Why would you quit... | THE MEDAL OR THEM? (0-1.6), 2ND PLACE | sail flap, water, Decisions |
| 2 seoul | 3.0-5.6 | RISING | high wide scale reveal: tray sea on the desk, fleet, buoy | Seoul, 1988... | SEOUL 1988 | swish, pop |
| 3 busan | 5.6-7.6 | MID | top-down paper map, red brick pin drops on Busan | ...off Busan | map labels | plastic snap |
| 4 gusts | 7.6-9.4 | HIGH | fleet heeled hard, wind streaks, shake | Gusts near 35 knots | GUSTS, 35 KNOTS | sail snap, flutter |
| 5 waves | 9.4-12.4 | TENSE | water level: a brick wave rises and hides the marker buoy | Waves so tall... | MARKER BUOY | wave splash |
| 6 lemieux | 12.4-14.3 | CALM | 3/4 close on him at the rail | Canada's Lawrence Lemieux | LAWRENCE LEMIEUX, CANADA | pop |
| 7 finn | 14.3-15.1 | CALM | side view of the whole Finn | sails a Finn | A FINN | sail flutter |
| 8 one | 15.1-17.5 | CALM | top-down, one cockpit, he waves; dashed ring | built for one person | 1 PERSON | pop |
| 9 sees | 17.5-19.0 | DROP | macro on his face turning; shock on "sees"; music cut | Then he sees it | - | silence |
| 10 flip | 19.0-21.2 | TENSE | the 470 on its side, a sailor in the water | A boat from Singapore, flipped over | SINGAPORE, FLIPPED | Decisions back |
| 11 two | 21.2-24.1 | TENSE | two heads in the water, one waving, one holding his arm | Two sailors... one is hurt | 2 SAILORS, 1 HURT | pops |
| 12 leaves | 24.1-25.7 | RISING | high angle: fleet arrow to the buoy, his red arrow turns back | Lemieux leaves the race | LEAVES THE RACE | swish |
| 13 haul | 25.7-27.7 | PEAK (50%) | alongside: hauls the first man, then the second; brick splashes, punch-ins + shake | He hauls both men... | BOTH MEN | 2 splashes |
| 14 cram | 27.7-29.3 | MID | three people in the one-person boat, sitting low | into his one person boat | BUILT FOR 1, NOW 3 ABOARD | boat creak |
| 15 waits | 29.3-32.8 | LOW | lonely wide; orange rescue launch arrives, lights blinking | waits... rescue boat arrives | RESCUE BOAT + arrow | engine |
| 16 back | 32.8-34.4 | RISING | he sails off alone; the two wave from the launch | Then he goes back to racing | - | Morning fades in |
| 17 line | 34.4-37.4 | MID | finish line between two buoys; counter 1 -> 22 / 32 | crosses the line 22nd | 22ND / 32 | ticks |
| 18 nomedal | 37.4-40.5 | LOW | a medal dangles by him, drops into the sea | No medal... eleventh | NO MEDAL, 11TH OVERALL | splash |
| 19 judges | 40.5-43.7 | HIGH (twist) | judges' table; results board flips 22ND -> 2ND; punch | But the judges gave him back... | THE JUDGES | click + ding |
| 20 ideal | 43.7-49.1 | TRIUMPH | president at the lectern, Lemieux proud; quote card | ...all that is right with the Olympic ideal | quote card | applause, success |
| 21 end | 49.1-51.8 | MID | the hook framing again; TURN BACK / KEEP RACING buttons | So be honest. Would you have turned back? | buttons | pops |
| loop | 51.8-52.3 | - | hook frame without text | - | - | - |

## 4. Build notes
three.js 0.160 (MIT) + made/20261228-sloth-poop/kit.js (Builder, materials, softbox env, room, desk, mug, pencil) + kit2.js (brick sea, person rig with printed faces, Finn, capsized 470, launch, buoys, splash, wind, map card from world-atlas, results board, lectern, medal). Library sounds listed in sound.md. No paid generator. Rendered at 30 fps (characters on twos at 12 fps) in two parallel halves.

## 5. Self-audit (checked on the render): see review.md
