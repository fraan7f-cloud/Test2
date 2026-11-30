#!/usr/bin/env bash
# Builds the final video:
#   1. original store footage 0.0s–9.84s (before the baked-in text appears),
#      untouched: normal speed, 60 fps, no zoom, no filters, hard cuts as filmed
#   2. hard cut to the animated bag + engagement rings photo (Remotion, 60 fps)
#   3. hard cut to the closing card rendered with Remotion
#   4. the original music, faded out at the end
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p out

FOOTAGE_END=9.84

npx remotion render Bolsa out/bolsa.mp4 --crf=12 --log=error
npx remotion render Cierre out/cierre.mp4 --crf=12 --log=error

ffmpeg -v error -y \
  -i public/tienda.mp4 \
  -i out/bolsa.mp4 \
  -i out/cierre.mp4 \
  -i public/musica-original.m4a \
  -filter_complex "\
[0:v]trim=0:${FOOTAGE_END},setpts=PTS-STARTPTS,scale=1080:1920:flags=lanczos,fps=60,setsar=1[a];\
[1:v]setsar=1[b];\
[2:v]fps=60,setsar=1[c];\
[a][b][c]concat=n=3:v=1:a=0[v]" \
  -map "[v]" -map 3:a \
  -c:v libx264 -preset slow -crf 14 -profile:v high -pix_fmt yuv420p -movflags +faststart \
  -c:a aac -b:a 256k \
  -t 18.53 -af "afade=t=out:st=17.2:d=1.33" \
  out/centro-suizo-final.mp4

echo "out/centro-suizo-final.mp4"
