#!/bin/bash
cd "$(dirname "$0")"
TOT=1767; per=589
for k in 0 1 2; do a=$((k*per)); z=$(((k+1)*per)); [ $z -gt $TOT ] && z=$TOT; node render.js video $a $z part$k > r$k.log 2>&1 & done
wait
for k in 0 1 2; do [ -f part$k.mp4 ] || { echo "part$k missing"; exit 1; }; done
printf "file 'part0.mp4'\nfile 'part1.mp4'\nfile 'part2.mp4'\n" > list.txt
ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy silent.mp4
ffmpeg -v error -y -i silent.mp4 -i ../ty/ty.mp3 -filter_complex "[1:a]loudnorm=I=-14:TP=-1.5:LRA=9,aresample=44100[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 160k -shortest TigerHill_3D.mp4
echo DONE
