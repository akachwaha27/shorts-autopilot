# 20261231-dancing-plague: production sheet (unattended run, no storyboard approval)

## 1. Concept and packaging
- Format: one-liner strange-history story Short (12:37 slot), 54 s, Chalkboard Lesson (pick.py), dusk grey-blue slate.
- Story in two sentences: In July 1518 a woman in Strasbourg started dancing and could not stop, and within weeks as many as 400 had joined. So the city's doctors prescribed more dancing (halls, a stage, a band, strong men), it got worse, and only a ban and a pilgrimage in red shoes ended it; nobody knows why.
- Why it can trend: absurd true cure (a band for a dancing plague) = curiosity gap; proven (Weird History 2.5M); the ending question "the heat, or the band?" loops into the hook "the city hired you a band".
- Titles: "How Did 1 Woman Make a City Dance? 💃" (title.py 100, kept after the story agent noted "Why couldn't you stop" is never answered) | "Why Couldn't You Stop Dancing in 1518? 💃" (100) | "Why Did 400 People Dance for Weeks in 1518? 💃" (98).
- 0-1.5 s hook: finished chalk dancer (large, centered, already dancing) + "A WHOLE CITY DANCED" + "1518"; voice: "In 1518, if you couldn't stop dancing, the city hired you a band." (hookscore 50).

## 2. Visual bible
- Slate #2d3742 (dusk grey-blue), chalk white (236,236,228), ochre (232,205,132) for dates/numbers/props, rust (214,128,100) for alarms, crosses, rings and red shoes, pale blue (172,196,222) for notes/fear, grey (180,186,176) for secondary lines. Kalam / Patrick Hand.
- One chalk line rig `person()` for everyone: women (coif, bodice, swinging skirt), men (flat cap, tunic), doctor (tall hat, long robe, beard). Same dance cycle (7.4 rad/s, hop + sway + arm swings); blinks; faces flat/tired/scared/calm. Feet land in sync with the stomp sounds.
- Serious tone in S7 (records): no figures, slow push, no jokes; deaths only stated as a disputed claim.

## 3. Scene sheet
| # | time | energy | picture | camera |
|---|---|---|---|---|
| S0 | 0-5.2 | HIGH | dancer, hook text (gone at 1.5 s), fiddle + drum on "band" | slow push 1.0-1.07 |
| S1 | 5.4-12.6 | RISING | Strasbourg: house, cathedral spire, she walks in and starts; crossed note; face close-up "no smile"; 7 sun/moon days | push, punch to note, 1.95x face, wide |
| S2 | 12.9-19.8 | RISING | neighbours slide in, rows of tiny dancers, 30+, AUGUST, 400? + "one historian's count" | wide, push on 400 |
| S3 | 19.8-22 | HIGH | hems and swollen feet, rust smudge on 'bloody' | punch |
| S4 | 22-27.2 | RISING | doctor, HOT BLOOD + heat squiggles, CURE?, DANCE IT OUT! ringed | push, punch |
| S5 | 27.2-34.4 | HIGH (mid-point build) | guild hall, stage, 3 musicians with notes, two strong men hold up a dancer | wide, punch on band, punch on strong men |
| S6 | 34.4-36.9 | PEAK (mid-point reward 64%) | ?!, crowd floods in, MORE + rust arrow | punch + shake; music silence 34.05-34.85 |
| S7 | 37.2-42.6 | LOW | LATER STORIES book with ?, CITY RECORDS scroll, empty lines ringed, "no deaths listed" | slow push left then right |
| S8 | 42.7-48 | DROP | BANNED sign, road to the mountain shrine with walkers, red shoes, SEPT, a dancer slows and stops | punch, 1.6x shoes, wide |
| S9 | 48.5-54.1 | RISING to loop | the hook dancer again; famine wheat, fear face, ?, THE HEAT (sun) / THE BAND (fiddle) | gentle push, punches left/right; last frame = hook framing |

## 4. Build notes
- Engine: made/20261210-stress-brain chalk engine (recoloured), new rigs in story.js; burned word captions at y 1610; music: music_bed.py curious/tense/serious segments joined (bed.wav, music.py), silence before "worse", lift into the band section.

## 5. Self-audit (checked on the render)
- (a) hook 0-1.5 s: finished dancer + hook text at t=0, moving from frame 0: yes.
- (b) continuity: same rig and palette; she walks into the street before she starts: yes.
- (c) high/low: band/worse peak, then quiet records: yes.
- (d) loop: S9 repeats S0's framing; "the band?" -> "hired you a band": yes.
