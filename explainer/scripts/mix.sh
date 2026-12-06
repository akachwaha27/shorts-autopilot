#!/usr/bin/env bash
# Mux the rendered video with the voiceover and the effects (effects ducked under the voice).
# usage: scripts/mix.sh video.mp4 voice.mp3 effects_vo.wav out.mp4 [music_bed.wav]
# AK_ Dec 6 2026: optional 5th arg = a music bed (scripts/music_bed.py). It is ducked under the voice (sidechain) and
# sits ~20 dB below it, so the gaps between sentences never fall into dead silence. Output is stereo.
set -e
V=$1; VO=$2; FX=$3; OUT=$4; MU=${5:-}
DUR=$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$V")
ffmpeg -y -loglevel error -i "$VO" -af "apad=whole_dur=$DUR" -ar 48000 /tmp/_voice_pad.wav
if [ -n "$MU" ]; then
ffmpeg -y -loglevel error -i "$V" -i /tmp/_voice_pad.wav -i "$FX" -stream_loop -1 -i "$MU" -filter_complex \
 "[1:a]loudnorm=I=-17:TP=-2,aresample=48000,pan=stereo|c0=c0|c1=c0,asplit=3[v1][v2][v3];[2:a]loudnorm=I=-26:TP=-4:LRA=20,aresample=48000,aformat=channel_layouts=stereo[fx0];[fx0][v1]sidechaincompress=threshold=0.05:ratio=3:attack=10:release=250[fx];[3:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:$DUR,loudnorm=I=-26:TP=-6:LRA=11,aresample=48000[mu0];[mu0][v3]sidechaincompress=threshold=0.02:ratio=5:attack=15:release=350:makeup=1[mu];[v2][fx][mu]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 160k -ac 2 "$OUT"
else
ffmpeg -y -loglevel error -i "$V" -i /tmp/_voice_pad.wav -i "$FX" -filter_complex \
 "[1:a]loudnorm=I=-17:TP=-2,aresample=48000,asplit=2[v1][v2];[2:a]loudnorm=I=-26:TP=-4:LRA=20,aresample=48000[fx0];[fx0][v1]sidechaincompress=threshold=0.05:ratio=3:attack=10:release=250[fx];[v2][fx]amix=inputs=2:normalize=0:duration=longest,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 160k "$OUT"
fi
# loudnorm runs at 192 kHz; without the aresample steps the sidechain/amix chain ended ~3 s early and cut off the
# last sentence of the voiceover (every video up to Oct 26). Refuse to hand over a mix whose audio is short.
AD=$(ffprobe -v error -select_streams a -show_entries stream=duration -of default=nw=1:nk=1 "$OUT")
python3 -c "import sys; a,v=float('$AD'),float('$DUR'); sys.exit(0 if a >= v - 0.3 else f'audio {a:.2f}s is shorter than video {v:.2f}s: voiceover would be cut off')"
# heavy-grain styles (synthwave, woodblock) can top the 95 MB drop limit at the render's CRF 18: re-encode smaller
if [ "$(stat -c %s "$OUT")" -gt 90000000 ]; then
  ffmpeg -y -loglevel error -i "$OUT" -c:v libx264 -crf 25 -preset medium -pix_fmt yuv420p -c:a copy "${OUT%.mp4}.small.mp4" && mv "${OUT%.mp4}.small.mp4" "$OUT"
fi
echo "wrote $OUT (video ${DUR}s, audio ${AD}s, $(( $(stat -c %s "$OUT") / 1000000 )) MB)"
# No voiceover? Use the full effects mix instead:
#   ffmpeg -y -i video.mp4 -i effects_full.wav -filter_complex "[1:a]loudnorm=I=-18:TP=-1.5[a]" -map 0:v -map "[a]" -c:v copy -c:a aac out.mp4
