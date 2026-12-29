#!/bin/sh
# Bundle the film. $1: a folder with node_modules/three. Works on patched copies of src/, the game itself is not touched.
set -e; D=${1:?folder with node_modules}/film; H="$(cd "$(dirname "$0")/.." && pwd)"; mkdir -p "$D"; cp "$H"/src/*.js "$H"/film/fx.js "$H"/film/film.js "$H"/public/sim.js "$H"/public/content.js "$D/"
cd "$D"; sed -i 's/length: small ? 110 : 220/length: 500/; s/SN = 260/SN = 1400/; s/mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048)/mapSize.set(4096, 4096)/' stage.js
echo 'export const api = { get bloom() { return bloom }, get renderer() { return renderer }, LIT }' >> stage.js
python3 - <<'P'
# film grade: smaller sun disc, deeper blacks, warm lights against teal shadows
s=open('stage.js').read(); a='smoothstep(.9988,.9993,s)*5.'; assert a in s; s=s.replace(a,'smoothstep(.9991,.9995,s)*2.4'); 
for a,b in [('pow(s,60.)*.5)','pow(s,60.)*mix(.4,.06,night))'),('mix(.35,.12,night)','mix(.35,.05,night)'),('scene.add(m); rings.push','rings.push')]: assert a in s,a; s=s.replace(a,b)
open('stage.js','w').write(s)
s=open('lens.js').read(); a='o=mix(vec3(y),o,.9); o=mix(o,smoothstep(0.,1.,o),.22);'; assert a in s
s=s.replace(a,'o=mix(vec3(y),o,1.14); o=mix(o,smoothstep(0.03,.97,o),.62); y=Y(o); o+=mix(vec3(-.012,.012,.034),vec3(.03,.004,-.035),smoothstep(.12,.7,y))*(1.-smoothstep(.85,1.,y)); o=max(o,0.);'); open('lens.js','w').write(s)
P
bun build film.js --format=esm --outfile="$D/film.out.js" >/dev/null; cp "$D/film.out.js" "$H/film/out/film.js"
