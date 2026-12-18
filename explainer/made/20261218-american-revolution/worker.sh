# worker.sh "c:mood ..." : render, mix and qc chapters one after the other
W=/home/claude/xwork/20261218-american-revolution; cd /home/claude/shorts-autopilot/explainer
for x in $1; do c=${x%%:*}; mood=${x##*:}; while [ -e $W/ch$c/HOLD ]; do sleep 5; done; echo "START ch$c $(date +%T)" >> $W/render_done.txt
 node scripts/render.js $W/ch$c/out.render.html $W/ch$c/out --w 1920 --h 1080 > $W/ch$c/render.log 2>&1
 D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $W/ch$c/out/video.mp4); off=2400; [ $c = 1 ] && off=0
 ffmpeg -nostdin -y -loglevel error -i $W/ch$c/voice.wav -af "adelay=$off:all=1" $W/ch$c/voice_shift.wav
 python3 scripts/music_bed.py $W/ch$c/bed.wav $(python3 -c "print(int($D)+2)") --mood $mood > $W/ch$c/bed.log 2>&1
 bash $W/mix_nr.sh $W/ch$c/out/video.mp4 $W/ch$c/voice_shift.wav $W/ch$c/out/effects_vo.wav $W/ch$c/final.mp4 $W/ch$c/bed.wav > $W/ch$c/mix.log 2>&1
 python3 scripts/qc.py $W/ch$c/final.mp4 $W/ch$c/phrases_shift.json > $W/ch$c/qc.log 2>&1; echo "DONE ch$c $(date +%T) $(head -1 $W/ch$c/qc.log)" >> $W/render_done.txt
done
