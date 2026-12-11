#!/usr/bin/env bash
# QA helper: qa_sheet.sh <video.mp4> [out_dir]
# Prints duration / size / resolution / loudness / long silences / black frames,
# and writes a 3x4 contact sheet (12 frames spread over the video) for visual rating.
set -euo pipefail
V=$(realpath "$1"); OUT=${2:-$(dirname "$V")/qa}; mkdir -p "$OUT"
B=$(basename "$V" .mp4)
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")
R=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -of csv=p=0 "$V")
S=$(du -m "$V" | cut -f1)
L=$(ffmpeg -nostats -i "$V" -af ebur128 -f null - 2>&1 | grep -E '^\s+I:' | tail -1 | awk '{print $2}')
SIL=$(ffmpeg -nostats -i "$V" -af silencedetect=n=-40dB:d=1.2 -f null - 2>&1 | grep -c silence_end || true)
BLK=$(ffmpeg -nostats -i "$V" -vf blackdetect=d=0.4:pix_th=0.08 -an -f null - 2>&1 | grep -c black_start || true)
echo "file=$B duration=${D}s res=$R size=${S}MB loudness=${L}LUFS long_silences=$SIL black_segments=$BLK"
STEP=$(python3 -c "print(max(0.5, float('$D')/12))")
ffmpeg -v error -y -i "$V" -vf "fps=1/$STEP,scale=360:-2,tile=4x3:padding=6:color=black" -frames:v 1 "$OUT/${B}_sheet.jpg"
echo "sheet=$OUT/${B}_sheet.jpg (frames every ${STEP}s)"
