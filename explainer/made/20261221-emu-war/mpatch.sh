# mpatch.sh N "a-b c-d ..." : re-render the time ranges (s) of chapter N and splice them in, each kept segment encoded once; last range may end with 'end'
W=/home/claude/xwork/20261221-emu-war; c=ch$1; cd $W/$c; cp out/video.mp4 out/video_prev.mp4; E="-c:v libx264 -preset fast -crf 17 -pix_fmt yuv420p -r 30"; rm -rf mp; mkdir mp; : > mp/l.txt; k=0; pos=0
NT=$(ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 out/video_prev.mp4); ND=$(node -e "
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('file://$W/$c/out.render.html');console.log(Math.ceil(await p.evaluate(()=>window.DURATION)*30));await b.close()})()")
for r in $2; do a=${r%-*}; b=${r#*-}; f0=$(python3 -c "print(round($a*30))"); [ $b = end ] && f1=$ND || f1=$(python3 -c "print(round($b*30))")
 if [ $f0 -gt $pos ]; then ffmpeg -nostdin -y -loglevel error -ss $(python3 -c "print($pos/30)") -i out/video_prev.mp4 -frames:v $((f0-pos)) -an $E mp/s$k.mp4; echo "file 's$k.mp4'" >> mp/l.txt; k=$((k+1)); fi
 T=$(python3 -c "print(','.join(f'{i/30:.4f}' for i in range($f0,$f1)))"); rm -rf mp/p$k; (cd /home/claude/shorts-autopilot/explainer && node scripts/render.js $W/$c/out.render.html $W/$c/mp/p$k --w 1920 --h 1080 --test $T > /dev/null 2>&1)
 (cd mp; i=0; ls p$k | sort -t_ -k2 -g | while read f; do ln -s ../p$k/$f p$k/../q_$(printf %05d $i).jpg 2>/dev/null; i=$((i+1)); done); (cd mp; mkdir -p q$k; i=0; for f in $(ls p$k | sort -t_ -k2 -g); do cp p$k/$f q$k/$(printf %05d $i).jpg; i=$((i+1)); done)
 ffmpeg -nostdin -y -loglevel error -framerate 30 -i mp/q$k/%05d.jpg -an $E mp/s$k.mp4; echo "file 's$k.mp4'" >> mp/l.txt; k=$((k+1)); pos=$f1; done
if [ $pos -lt $NT ] && [ "${2##*-}" != end ]; then ffmpeg -nostdin -y -loglevel error -ss $(python3 -c "print($pos/30)") -i out/video_prev.mp4 -an $E mp/s$k.mp4; echo "file 's$k.mp4'" >> mp/l.txt; fi
ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i mp/l.txt -c copy out/video.mp4; echo "$c frames prev $NT want $ND now $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 out/video.mp4)"; rm -rf mp/p* mp/q*
