#!/bin/bash
# usage: factory/make_video.sh stories/<slug> <OutName>   (needs data.js, story.js, voice.mp3 in the story dir)
set -e; D=$(realpath "$1"); OUT=$2; cd "$(dirname "$0")"
python3 ../tools/build_story.py "$D" > /dev/null  # galti #26: always rebuild story.js from story.json before rendering
TOTAL=$(grep -o 'const TOTAL=[0-9.]*' "$D/data.js" | cut -d= -f2)
TOT=$(python3 -c "import math;print(math.ceil($TOTAL*30))"); per=$(( (TOT+2)/3 ))
for k in 0 1 2; do a=$((k*per)); z=$(((k+1)*per)); [ $z -gt $TOT ] && z=$TOT; node render.js "$D" video $a $z part$k > "$D/r$k.log" 2>&1 & done
wait
for k in 0 1 2; do [ -f "$D/part$k.mp4" ] || { echo "part$k missing"; cat "$D/r$k.log"; exit 1; }; done
printf "file 'part0.mp4'\nfile 'part1.mp4'\nfile 'part2.mp4'\n" > "$D/list.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$D/list.txt" -c copy "$D/silent.mp4"
ffmpeg -v error -y -i "$D/silent.mp4" -i "$D/voice.mp3" -filter_complex "[1:a]acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=3,loudnorm=I=-13.5:TP=-1.2:LRA=7,aresample=44100[a]" -map 0:v -map "[a]" -c:v libx264 -preset veryfast -crf 23 -maxrate 6M -bufsize 12M -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 160k -shortest "$D/$OUT.mp4"
rm -f "$D"/part*.mp4 "$D/silent.mp4" "$D/list.txt"
echo "DONE $D/$OUT.mp4"
