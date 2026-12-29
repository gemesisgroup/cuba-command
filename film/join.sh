#!/bin/sh
# join.sh partsdir name crf : parts + out/mix.wav -> out/name.mp4; frame 0 is the finished end card (X shows it as the cover)
set -e; cd "$(dirname "$0")/out"; ls $1/[0-9][0-9]_*.mp4 | sed "s/.*/file '&'/" > list.txt; FPS=$(ffprobe -v error -select_streams v -show_entries stream=r_frame_rate -of csv=p=0 $1/13_end.mp4 | cut -d/ -f1)
ffmpeg -v error -y -sseof -0.3 -i $1/13_end.mp4 -update 1 -frames:v 1 cover.png
A=; M=; [ -f mix.wav ] && A="-i mix.wav" && M="-map 2:a -c:a aac -b:a 256k"
ffmpeg -v error -y -f concat -safe 0 -i list.txt -i cover.png $A -filter_complex "[1:v]scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[c];[0:v][c]overlay=0:0:enable='eq(n,0)',setpts=N/$FPS/TB[v]" -map '[v]' $M -r $FPS -c:v libx264 -preset slow -crf $3 -profile:v high -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv -movflags +faststart -t 17.6 $2.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,duration -of compact $2.mp4; ls -la $2.mp4
