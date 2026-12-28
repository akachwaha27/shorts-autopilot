# Final check on final.mp4 (23:49)

Seen: all 21 contact sheets and about 150 single moments. final.mp4 was also compared frame by frame with the seven chapter files.
Most MUST items of story_review.md are visibly fixed: riddle replay, end pause, dark poison duel, cap and coat, Santa's bat, THE PAPER, story cards, jury swap, CHICAGO, bottle row, Kansas, arrest report. No wrong name, date or number found on screen. No joke about the deaths left in Christmas 1926.

## MUST

1. **MUST. 22:03.9-22:05.3, ch7 149.6-151.0. Picture breaks into blocks at "And it's over!"**
   The red and gold rays turn into large orange and red squares and the crowd smears. It is the triumph of the film. ch7/final.mp4 is clean at the same moment, so only the last encode is at fault (enc.sh: veryfast, crf 23, maxrate 1300k). This is the worst half second of the whole film in the comparison (similarity 0.68, average 0.96). Milder softening or ragged outlines at 3:41-3:43, 7:57, 8:55, 10:25-10:29, 10:58, 15:55-15:58.
   Fix: no re-render of chapters. Run the join again without the cap: `-preset medium -crf 20 -maxrate 8000k -bufsize 16000k`. If a file size limit forces a cap, use 2-pass and also replace the turning rays here with a plain gold background. Look at 22:04.4 and 22:05.2 afterwards.

2. **MUST. 14:27.9-14:30.4, ch5 93.7-96.2. Broken figures: the children at the radio.**
   Both girls have no lower body: the skirt is squashed to a long black sliver and the legs lie loose on the floor, away from them. The feet of all four are cut by the bottom edge. The shot is held for 2.5 s.
   Fix: give the girls the boys' shorts, or draw a simple folded skirt that covers hip to knee. Move all four up about 90 px so the feet are in frame. Or hide the lower bodies behind a rug or blanket.

## NICE

3. **NICE (strong). 23:05.3-23:06.2, ch7 210.9-211.8. PAID BY: YOU is on screen for 0.9 s.**
   This settles the tab opened at 1:07, and it lands as the voice finishes, then cuts to a letter.
   Fix: bring the tab in at ch7 209.2 and the stamp at 209.9 (move its sound too), so it holds about 1.9 s.

4. **NICE (strong). 1:59.5-2:03.8, ch1 119.5-123.8. CARRY A. NATION is hard to read.**
   Pale cream letters lie across two white clouds and pale rays; the tops of CARRY and NATION melt into the clouds.
   Fix: remove the clouds or lower them behind her, and give the letters the black outline used on "1900".

5. **NICE. 9:59.1-9:59.5, ch4 15.4-15.8. CAUGHT is printed over both faces.**
   Red letters cover the eyes of the bootlegger and half of the policeman's face.
   Fix: put the word at chest height between them, above the handcuffs, or make both figures 15% smaller and lower.

6. **NICE. 9:03.5-9:04.4, ch3 147.4-148.3. The chart loses its labels.**
   The push in cuts BEFORE and 1924 off the bottom edge while $375 is being read, and the top of the grapes too.
   Fix: no zoom on this shot, or raise the axis and labels by 60 px.

7. **NICE. 12:03.9-12:06.6, ch4 140.2-142.9. Izzy is thin in the pickles shot.**
   He has the wide body in the shots around it, but a narrow one here, with no hat we know, so he reads as a new man.
   Fix: use the same wide body here.

8. **NICE. 10:56.9-10:57.6, ch4 73.2-73.9. The New Year's Eve clock is wrong.**
   The minute hand is at 11 while the hour hand is already past 12, so it shows nearly one o'clock.
   Fix: hour hand just before 12, reaching 12 together with the minute hand.

9. **NICE. 19:55.1-19:57.8, ch7 20.7-23.4. The clock touches the third politician.**
   It covers the side of his head and his glass, and the 30 MINUTES LATER tag lies on his chest.
   Fix: smaller clock, higher and between him and the captions; tag directly under it. Or show two politicians.

10. **NICE. 8:04.5-8:05.9, ch3 88.4-89.8. "+ $3" is printed on the customer's face.**
    Dark green on his eye and cheek.
    Fix: let the price rise from the cash in his hand, or put it over the counter.

11. **NICE. 14:12.3-14:13.3, ch5 78.1-79.1. Empty frame after CRASH!**
    The car has already left; for about a second there is only a word and a row of whole bushes.
    Fix: slow the car so it is still in the bushes on "bushes", and leave a car-shaped gap with leaves falling.

12. **NICE. 23:42.5-23:44.4, ch7 248.1-250.0. "That story's right here" points at the captions.**
    The arrow ends at the caption box, and the emu and the button fill the next shot, so a clickable end card has no free place.
    Fix: keep one empty 16:9 frame in the same place from 23:42.5 to the end, point the arrow at it, and move the button and emu out of it.

13. **NICE. 22:04.8, ch7 150.4. The cheer is louder than the voice.**
    Measured -12.9 dBFS against a voice median of -15.1. It is a peak, so loud is right, but it jumps.
    Fix: cheer down about 2 dB. Also 14:35.2 (ch5 101.0), a small string sound at -14.6 in a pause: down 6 dB.

## Sound, measured only
Whole film -15.9 LUFS, true peak -2.1 dB, minute-to-minute spread 0.7 dB. Longest near-silence is 1.0 s, and the pauses sit where they should. No dropout or clipping found.
