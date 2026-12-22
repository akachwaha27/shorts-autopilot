# Review passes: Why the Roman Empire Fell in 476 (20261222-fall-of-rome)

## Pass 1 (round 1): picture
Frames every 6 s from every chapter video (rev/chN_*.jpg, 7 chapters, ~220 frames) plus the agents' CUT/MID/END test sheets.
- found: ch1 marching guards and Severus's legion missing (army offset used absolute time -> walked off screen); FOR SALE sign absent at its scene middle; 'WHOEVER PAYS THE ARMY / OWNS ROME' covered by the raised crown; domino labels printed "[object Object]" (missing angle argument); hook title clipped at the top. fixed: rArmy takes off: lt*speed; ghost() sign; text moved left; angle added; title lowered (all before the full render).
- found in the full render: ch4 +57 s second officer read as a smiling woman sharing the loot right before the dogs-for-slaves beat; ch6 +90 s and +98 s Attila aims a drawn bow at Pope Leo; ch1 0-14 s the chicken is already in Honorius's hands before the reveal. fixed: officer redrawn (orestes rig), Attila unarmed, chicken hidden until "He was talking about his chicken"; frames re-rendered with patch.sh and spliced.
- noted, not fixed (time): a few small or clipped labels (ch3 "A GRANDER NAME", fifth price card, ch5 "ALARIC FELL ILL AND DIED" near the bottom edge, ch6 "A HUGE ARMY"), counters still counting while the number is spoken (ch1 800, ch2 95%), Constantinople drawn with a 6th-century-style dome in 330/395.

## Pass 2: sound (measured, not heard)
soundcheck.log: speech -15.3..-15.6 dBFS per chapter, voice 9.2-11.2 dB above the bed in sentence gaps, planned music silences 29-36 dB below the music 2-3 s earlier (all 24 present), longest dead air 0.75 s, foley runs median -6..-8 dB vs the voice stem (quietest -13.6), chapter tails clean (max step 0.008), per-minute RMS spread 0.4 dB. ch2 QC flagged true peak -0.2 dBTP -> final encode adds a limiter (0.79). 
- noted: reviewer wants true silence (< -50 dBFS) before the biggest reveals; the music drops ~30 dB but voice room tone and effects stay; left as is.

## Pass 3: story (separate agent, story_review.md, 15 items)
- MUST 1 ending did not pay off "the last domino is the strangest" and mixed 410/476 -> fixed: ch7 now names the last domino ("It was posted back, crown, robes and all, in a parcel to Constantinople") and the finale question runs "from being sold at auction, to being posted back in a parcel"; chicken stays as the button.
- MUST 2 minute of caveats after the climax -> fixed partly: cut "Technically... Nepos until 480" and "only later writers..." (the Nepos caveat moved to the description); 1453 kept.
- MUST 4 cold open spoils the chicken -> fixed (chicken hidden until the reveal). Hedge kept as voiced.
- MUST 5 "eight more emperors" vs "Nine emperors" -> fixed: ch7 opens "Nine emperors in twenty one years, counting the one who took Valentinian's throne."
- MUST 6 smiling 'woman' at the loot -> fixed (see pass 1).
- 13 two chickens in the button -> fixed (one crowned bird). 15 'A dog for a slave' at comedy speed in the replay -> fixed: dark card "STARVING REFUGEES, SOLD". 14 Attila's bow -> fixed.
- MUST 3 slow ch3 opening (tetrarchy/edict admin) -> NOT fixed this run (would need a re-voiced, re-cut chapter); logged as the lesson.
- Others (repeated "Domino number N" endings, many source attributions, faceless Hun silhouettes in two shots) noted for the next film.

## Round 2
Re-checked the changed ch7 scenes on a test sheet (parcel map, FOR SALE -> parcel, STARVING REFUGEES card, one chicken) and the patched frames of ch1/ch4/ch6 in final.mp4; re-ran qc.py, validate.py and loudness on final.mp4 (see log row).
