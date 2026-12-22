W=/home/claude/xwork/20261222-fall-of-rome; cd $W; rm -f enc_done.txt
ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i list.txt -c:v libx264 -preset veryfast -crf 23 -maxrate 1300k -bufsize 2600k -pix_fmt yuv420p -r 30 -af "alimiter=limit=0.79:level=disabled:attack=2:release=60" -c:a aac -b:a 160k -ar 48000 -movflags +faststart final.mp4 > enc.log 2>&1
echo "ENC $? $(date +%T)" > enc_done.txt
