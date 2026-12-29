#!/bin/sh
# Bundle src/ with three.js into public/flight.js. DIR needs node_modules with three; symlinks do not work on this drive.
set -e; D=${1:?folder with node_modules/three}; H="$(cd "$(dirname "$0")/.." && pwd)"; mkdir -p "$D/src"; cp "$H"/src/*.js "$D/src/"; (cd "$D" && bun build src/index.js --minify --format=esm --outfile=flight.out.js); cp "$D/flight.out.js" "$H/public/flight.js"
