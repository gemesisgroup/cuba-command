#!/bin/sh
# stills.sh prefix cols width shot:t ... : three browsers at once, then one sheet
T=${TMPDIR:-/tmp}/cuba-stills; mkdir -p "$T"; rm -f $T/$1_*.jpg; P=$1; C=$2; W=$3; shift 3; cd "$(dirname "$0")"; i=0; a=;b=;c=; for s in "$@"; do case $((i%3)) in 0) a="$a $s";; 1) b="$b $s";; 2) c="$c $s";; esac; i=$((i+1)); done
for g in "$a" "$b" "$c"; do [ -n "$g" ] && uv run --quiet --with playwright python still.py $T/$P $g | grep -v -E "404|^ok| 13$" & done; wait
F=; for s in "$@"; do n=${s%%:*}; for t in $(echo ${s#*:} | tr , ' '); do F="$F $T/${P}_${n}_$(printf %.2f $t).jpg"; done; done; sh sheet.sh $T/$P.jpg $C $W $F
