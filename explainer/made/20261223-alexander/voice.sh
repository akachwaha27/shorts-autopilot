cd /home/claude/shorts-autopilot; W=/home/claude/xwork/20261223-alexander
for c in $@; do python3 explainer/scripts/tts.py $W/ch$c/script.txt $W/ch$c --voice bm_fable > $W/ch$c/tts.log 2>&1; echo "ch$c $(tail -1 $W/ch$c/tts.log)" >> $W/voice_done.txt; done
