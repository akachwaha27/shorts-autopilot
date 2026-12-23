# mixch.sh N : voice + kit effects + library foley + emotion music -> chN/final.mp4 (video copied, no re-encode)
W=/home/claude/xwork/20261223-alexander; c=ch$1; off=2400; [ $1 = 1 ] && off=0; cd $W/$c
MV=1.15; [ $1 = 7 ] && MV=0.77
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 out/video.mp4)
ffmpeg -nostdin -y -loglevel error -i voice.wav -af "adelay=$off:all=1,apad=whole_dur=$DUR" -ar 48000 voice_pad.wav
ffmpeg -nostdin -y -loglevel error -i out/video.mp4 -i voice_pad.wav -i out/effects_vo.wav -i foley.wav -i music.wav -filter_complex \
 "[1:a]loudnorm=I=-17:TP=-2,aresample=48000,pan=stereo|c0=c0|c1=c0,asplit=4[v1][v2][v3][v4];\
[2:a]loudnorm=I=-27:TP=-4:LRA=20,aresample=48000,aformat=channel_layouts=stereo[fx0];[fx0][v1]sidechaincompress=threshold=0.05:ratio=2.5:attack=10:release=250[fx];\
[3:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.9[fo0];[fo0][v3]sidechaincompress=threshold=0.04:ratio=2:attack=20:release=300[fo];\
[4:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:$DUR,volume=$MV[mu0];[mu0][v4]sidechaincompress=threshold=0.02:ratio=4:attack=15:release=350[mu];\
[v2][fx][fo][mu]amix=inputs=4:normalize=0:duration=first,loudnorm=I=-16:TP=-2:LRA=12,aresample=48000,afade=t=in:d=0.12,afade=t=out:st=$(python3 -c "print($DUR-0.35)"):d=0.35[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ac 2 final.mp4
AD=$(ffprobe -v error -select_streams a -show_entries stream=duration -of csv=p=0 final.mp4); echo "$c video $DUR audio $AD"
