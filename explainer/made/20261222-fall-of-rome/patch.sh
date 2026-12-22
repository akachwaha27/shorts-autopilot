# patch.sh N f0 f1 : re-render frames [f0, f1) of chapter N from its current out.render.html and splice them into out/video.mp4
W=/home/claude/xwork/20261222-fall-of-rome; c=ch$1; f0=$2; f1=$3; cd $W/$c
[ -f out/video_orig.mp4 ] || cp out/video.mp4 out/video_orig.mp4; cp out/video.mp4 out/video_prev.mp4
T=$(python3 -c "print(','.join(f'{i/30:.4f}' for i in range($f0,$f1)))"); rm -rf patch
(cd /home/claude/shorts-autopilot/explainer && node scripts/render.js $W/$c/out.render.html $W/$c/patch --w 1920 --h 1080 --test $T > /dev/null 2>&1)
ls patch | sort -t_ -k2 -g | sed "s#^#file 'patch/#;s#\$#'\nduration 0.0333333#" > patch.txt
E="-c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p -r 30"
ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i patch.txt -vf fps=30 -frames:v $((f1-f0)) -an $E pb.mp4
ffmpeg -nostdin -y -loglevel error -i out/video_prev.mp4 -vf "trim=start_frame=0:end_frame=$f0,setpts=PTS-STARTPTS" -an $E pa.mp4
ffmpeg -nostdin -y -loglevel error -i out/video_prev.mp4 -vf "trim=start_frame=$f1,setpts=PTS-STARTPTS" -an $E pc.mp4
if [ $f0 -gt 0 ]; then printf "file 'pa.mp4'\nfile 'pb.mp4'\nfile 'pc.mp4'\n" > pl.txt; else printf "file 'pb.mp4'\nfile 'pc.mp4'\n" > pl.txt; fi; ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i pl.txt -c copy out/video.mp4
echo "$c frames $(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 out/video.mp4) vs $(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 out/video_prev.mp4)"
