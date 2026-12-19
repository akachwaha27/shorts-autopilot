cd /home/claude/xwork/20261219-russian-revolution
ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i list.txt -c:v libx264 -preset veryfast -crf 23 -maxrate 1300k -bufsize 2600k -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart final.mp4 && echo ok > enc.done || echo fail > enc.done
