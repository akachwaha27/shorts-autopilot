# Story review: "How Pompeii Really Died in 19 Hours"

I reviewed all 7 contact sheets, the 7 scripts with phrases_shift timings, facts.md, LOOK.md, soundcheck.log and qc.log. I also pulled single frames from the chapter files to check counters and title cards.

Sheet timestamps run about 1 s off the real frames. A few frames that looked wrong on the sheets were count-up animations caught mid-roll: 172 and later 316 stepping stones, ~17 and later ~30 km, ~642 and later ~650. Checked frames show these land on the scripted number, so they are not listed as errors. Times below are chapter-file times.

Overall: the story is strong. The cold open works: by 0:17 you have a paradox ("he took notes"), a death ("only one of them came home"), and four clear promises by 0:44. The domino device holds the story together, and the death scenes mostly follow LOOK.md: quiet lantern cards, empty beds and sails, no casts shaped like people. The problems are one clipping audio master, two factual or label errors, one slow stretch in chapter 2, and a ticking death counter.

---

## MUST FIX

1. **Master, whole film: true peak +0.3 dBTP (qc.log: QC FAIL).** Peaks above 0 will clip after YouTube's transcode, and the clicks land on the loudest moments (RUMBLE, SLAM, the surges). Fix: put a true-peak limiter at -1.0 dBTP on the final mix and normalise to -14 LUFS integrated (now -15.9). Then rerun qc.

2. **Ch7 1:53.5, line "Nobody died. The worst injury was a sprained wrist."** facts.md (lines 203 and 242) says nobody *at the airfield* was killed. As spoken, it sounds like the whole 1944 eruption killed no one. That is wrong: civilians in the nearby towns died, and commenters will say so. Fix, same length: **"No airman died. The worst injury was a sprained wrist."** Change the on-screen "NOBODY DIED" to "NO AIRMAN DIED".

3. **Ch2 2:42 and Ch5 3:12, map "~21 KM" / "21 KM".** The dashed line runs from Misenum to the POMPEII label. facts.md (line 156) gives 21 km as Misenum's distance from the volcano. Misenum to Pompeii is much further, and the ch2 line is spoken as "21 km away, across the water" from the mountain. Fix: end the dashed line at the Vesuvius summit, put the "~21 KM" label at the middle of that line, and keep POMPEII as a separate pin. Add a MISENUM pin on the ch2 map, which has none.

4. **Ch5 2:39 to 2:59, death toll counter and number pile-up.** The "~650 found in that last layer" figure rolls up like a scoreboard (caught at "~642"). Then four numbers come in 20 s at the emotional peak: 650, 1,150, "nearly a third", 2,000. LOOK.md says deaths must be "still, slow, quiet". A ticking counter of dead people is the one thing in the film that feels disrespectful. Fix:
   - Picture: fade "~650" in as a static number on the lantern card, with no roll and no counter sound.
   - Line at 2:43, same length: **"So far, about eleven hundred and fifty have been found, and a third of the city is still under the ground."**
   - Leave 2:52 ("Most estimates say about two thousand...") as it is. Add 1.0 s of silence before "By about eight in the morning".

5. **Ch2 1:49 to 2:32, the chapter's dead zone (about 5:25 to 6:10 in the film). This is where I would click away.** A new emperor nobody needs yet (Titus is only paid off in ch6), then 30 s of calendar arithmetic: "sixteenth day before the first of November... that's the seventeenth of October... a 2022 study...". It is three calendar pages in a row with no people. Fix: cut it from 11 lines to 5.
   - Cut 1:49 to 1:59 (both Titus lines). Ch6 2:05 can say "Rome's new emperor, Titus, only months on the throne, moved fast."
   - Replace 2:09 to 2:27 with: **"But in twenty eighteen, archaeologists found a charcoal note on a Pompeii wall. It was dated the seventeenth of October, very probably of that same year."**
   - Keep "So today many researchers think Pompeii died in late October, not August."
   - Picture: one shot, a worker's hand writing on a wall, a calendar page flipping from AUGUST to OCTOBER, then the AUGUST / LATE OCTOBER scale tipping hard toward October. It is level now at 2:24, which reads as "undecided".

## SHOULD FIX

6. **Ch3 2:46, subscribe pitch is the chapter's last line.** The best cliffhanger in the film ("the town right underneath it was Pompeii", then "third domino") is followed by an ad, so the pull into ch4 is lost. Fix: move the subscribe line to ch3 1:20, after "Remember that. It saves his life." End ch3 on "That was the third domino."

7. **Ch7 0:12 to 0:43, list of excavation years (1590s, 1738, 1748, 1763) right after the climax.** Retention will drop here. Line fix for 0:16 to 0:37, same total length: **"In seventeen thirty-eight, an engineer named Alcubierre blasted tunnels into Herculaneum with gunpowder. Ten years later he started on Pompeii, and by seventeen sixty-three an inscription named it."** Picture: keep the gunpowder tunnel shot and add a POW puff (this is not a death scene, so it is allowed). Go straight to the "POMPEIANORUM" stone.

8. **Ch6 2:05 to 2:24, relief admin (consuls by lot, heirless estates).** It reads like a textbook. Line at 2:08, same length: **"He drew lots among senior senators and sent them south to run the rescue."** Keep the "no living heirs" line, because the picture (the WILL scroll and coin pot) carries it.

9. **All 7 chapter cards (for example ch1 0:44, ch2 0:00, ch5 0:00).** The plaque's triangle cuts through the subtitle: "Pompeii, AD 79" reads as "Fompeii, AD 79". The two title lines also touch ("The Town That / Didn't Know"). Fix: move the subtitle 30 px above the triangle tip or shrink the triangle, and add about 10% line spacing to the Shrikhand title.

10. **Ch7 1:54, magnifier lens on the scrolls.** Pieces of the previous shot's labels ("...ED", "...IST") show at the lens edge, and this frame is easy to screenshot. Fix: clear the old labels before the lens opens, and give the "800+ SCROLLS (MORE THAN)" text a clean tag inside the lens.

11. **Ch7 1:30, "A MEETING PLACE".** The tag is half hidden behind a cloud. Fix: move the cloud right or move the tag down 40 px.

12. **Ch6 2:18, refugees.** They walk in a row smiling and waving, while the line says they lost their towns. Fix: draw tired faces (half-closed pie eyes, flat mouths), bundles on backs, and one figure leading a donkey. No waving.

13. **Ch6 1:12, "the sun came back, with a strange glow".** The picture is a dark crescent on a dark sky, which reads as the moon at night, the opposite of the line. Fix: draw a pale, flat sun disc behind thin ash-grey haze, with the sky one value lighter than the scene before.

14. **Ch7 3:16, the last emotional line ("his letters are the only eyewitness account we have").** It plays over the Mediterranean map meant for the Fall of Rome pitch, which arrives about 4 s early. Fix: hold the 3:12 shot (ship and volcano), or show the two letter scrolls on the desk with the candle going out, until 3:20.5. Bring the map in on "If you want to see...".

15. **Ch5 0:42, speedometer.** The dial tops out at 200 and the needle sits at 100, but the line says "up to about two hundred and forty". Fix: run the dial to 300 and sweep the needle to 240 on "two hundred and forty". Keep "WELL OVER 100 KM/H" as the tag.

16. **Text over characters.** Ch4 1:00 "STONES: HOURS" sits on the walkers' heads. Ch4 2:48 "MIGHT FALL" sits across Pliny's legs. Ch4 2:54 "DARKER THAN ANY NIGHT" sits across his chest. Fix: move each tag into empty space (top third), or put it on a ribbon tag above the figure.

17. **Flat or textbook lines (replacements of about the same length):**
    - Ch1 0:54, "It sat on the Bay of Naples, in the south of Italy, a busy Roman town of somewhere between ten and twenty thousand people." becomes **"Picture a busy Roman town on the Bay of Naples, in southern Italy, home to somewhere between ten and twenty thousand people."**
    - Ch3 1:42, "Each one was about thirty-nine metres long, rowed by more than two hundred oarsmen in four banks." becomes **"Each was about as long as three buses, pulled by more than two hundred oarsmen in four banks."** The 39 m stays on screen.
    - Ch4 1:46, "Of all the people found in that first layer of stone, there are three hundred and ninety-four." is clumsy grammar. It becomes **"In that first layer of stone, archaeologists have found three hundred and ninety-four people."**
    - Ch6 2:00, "...and he was the most famous person to die there." sounds like a ranking. It becomes **"He had sailed toward the danger to help others, and he never sailed home."**

18. **Sound effects level (soundcheck.log).** Ch6's quietest foley spot is -13.8 dB and ch7's is -13.3 dB under the voice stem, which is likely inaudible on a phone. Raise both to about -8 dB. Ch2's foley median is -2.0 dB (RUMBLE, HAMMER), nearly as loud as the voice. Duck it to about -6 dB where it overlaps a word.

## NICE TO HAVE

19. **Ch1 0:00, first line.** The opening is calm: 7 s pass before a volcano is mentioned. Option, same length: **"On the night Pompeii died, across the bay, a seventeen-year-old boy opened a history book and took notes."** Picture: "HE TOOK NOTES" overlaps the candle and window frame at 0:02. Raise it 40 px so it sits on the wall.

20. **Ch5 3:12, "That was the fifth domino."** Coming 4 s after "Pompeii was gone", the game device feels glib at the graveside. Have her read it slower and softer, and add 1.5 s of silence before it, or move it before "And then, silence."

21. **Ch7 1:18, "THE OLD STORIES" sign hanging upside down.** It is a visual pun on "overturned", but it is about the victims' stories and reads as a render bug in a screenshot. Fix: keep the sign upright and have the OVERTURNED stamp slam onto it.

22. **Ch1 2:54, "TACITUS SAYS" tag on a senator in the Senate scene.** Tacitus wrote decades later. Move the tag to a scroll in the corner reading "TACITUS, ANNALS".

23. **Ch1 0:06.** The eruption cloud's top is cut off by the frame. LOOK.md says to keep the column top inside the frame, so use a lower top value (300 to 380).

24. **Ch5 3:00, "1 HOURS" mid-roll on the 19-hour counter.** Start the counter at 0 with the label "HOURS" appearing only when it lands on 19, or use the label "HOUR(S)".

25. **Ch1 0:23 and Ch7 3:16** both say "the only eyewitness account". The echo works as a bookend, but trim the ch1 one to "the only eyewitness account we have" so ch7 is the payoff, not a repeat.

## Sound numbers, summary

- Voice vs music bed: 9.1 to 12.1 dB above the bed in gaps, in every chapter. Good, the voice is not buried.
- Dead air: the longest stretch under -50 dBFS is 0.5 s, so none.
- Chapter joins: about 1.4 s tail plus a 2.65 s card gives about 4.1 s without voice, which is the QC max pause of 4.21 s. This is fine because the card and music fill it.
- Planned silences: 27 to 40 dB dips, so they work.
- Per-minute loudness: steady, with a 1.0 dB spread.
- Problems: the true peak (item 1), integrated loudness at -15.9 LUFS (item 1), and the quiet foley spots in ch6 and ch7 (item 18).
