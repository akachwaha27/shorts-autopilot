# Review passes on final.mp4 (20261220-genghis-khan)
## Pass 1: picture (a frame every 6 s of every chapter + every cut, from the delivered chapter files; sheets in rev/)
- found: ch6 'Two European armies' shields showed a red cross on white for Poland and a plain white cross for Hungary (wrong heraldry); a first fix used the kit eagle, which turned out to be the Russian double-headed eagle (caught on the test frame).
- fixed: single-headed white eagle with a gold crown on red for Poland, Arpad red/white bars for Hungary (clipped to the shield); 114 frames re-rendered and spliced into ch6.
- found: ch1 frame 0 checked separately (the 6 s sampler shows the frame at ~3 s): the finished hook (khan, barking dog, AFRAID OF DOGS) is on screen at t=0. OK.
- noted, not changed: a few weak mid-scene frames (ch2 units diagram 5:53, ch7 japan map 21:00 and wall plan 22:06), the silver tree's top cropped in two shots.
## Pass 2: sound (measured; sound_measure.txt)
- found: library foley (hooves, fire, sea, storm) sat only ~2-3 dB under the voice stem before ducking; ch5 ended on a 0.156 sample step at the cut (possible click).
- fixed: foley -4.3 dB in every chapter mix, 0.12 s fade-in and 0.35 s fade-out on every chapter; re-measured: tails -25..-35 dBFS, max step 0.000.
- measured OK: speech -15.8 dBFS median, the bed in the voice gaps 8-11 dB under it, no stretch under -50 dBFS longer than 0.25 s, every planned music silence 22-32 dB below the music 2-3 s earlier, per-minute RMS within 0.7 dB across 24 min, every chapter's last word ends 1.3 s before its cut.
## Pass 3: story (independent agent: scripts + frame sheets + sound numbers)
- found (fixed): the thesis line "An empire held together by one man's loyalty couldn't hold together without him" contradicts the film (it kept growing after him; it stalled when Ogedei and Mongke died) -> re-voiced "An empire run by one family couldn't survive that family's quarrels." with a new FAMILY QUARRELS scene; "Their commander Baybars" -> "Baybars charged with the vanguard" (Qutuz commanded); "a few years later" before the Silver Tree -> "by twelve fifty four" and the card BY 1254; the ch1 stamp THE ONLY ONE -> THE ONLY SURVIVING ONE (matches the narration); thumbnail redrawn (khan recoiling, bigger barking dog).
- found (no change needed): "counters show wrong numbers" - every counter reaches its spoken number within 0.8-1.2 s; the 6 s sampler caught them mid-count. "Garbled line" in the cold open - it is a valid relative clause.
- not changed (would need re-voicing and re-timing whole chapters): trim the Secret History aside in the cold open, drop the mid-film subscribe ask, trim the paiza lines.
## Round 2 (after the fixes): re-checked the 4 patched scenes on the delivered chapter files, re-ran qc.py on ch1/5/6/7 (PASS), re-ran the sound measurements.
