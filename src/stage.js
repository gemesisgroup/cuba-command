// Shared 3D ground: renderer, models, sky, sea, land, city, particles. Used by the strike, the gun and the map.
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { lensPass, osdCanvas } from './lens.js'
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), TAU = Math.PI * 2
const TILES = {}
const NAMES = ['hyper', 'heli', 'boat', 'crate', 'rig', 'drone', 'cruise', 'sam', 'radar', 'plant', 'missile', 'lab', 'cash_us', 'cash_cu', 'hq', 'fuel', 'town1', 'town2', 'tower1', 'tower2', 'palm', 'gun', 'gunb', 'nest', 'car', 'town3', 'wall', 'cont', 'power', 'oil', 'dock', 'jammer', 'bunker', 'usv', 'decoy', 'emp', 'buster']
const MODEL = { drone: 'plant', cruise: 'missile', hyper: 'lab', sam: 'sam', cash: 'cash', command: 'hq', fuel: 'fuel', radar: 'radar', power: 'power', oil: 'oil', dock: 'dock', jammer: 'jammer', bunker: 'bunker' }
export const TITLE = { drone: 'Drone plant', cruise: 'Missile plant', hyper: 'Hypersonic lab', sam: 'Air defense', cash: 'Cash building', command: 'Command post', fuel: 'Fuel depot', radar: 'Radar', power: 'Power station', oil: 'Refinery', dock: 'Navy yard', jammer: 'Jammer', bunker: 'Bunker' }
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches
const SUN = V(-.42, .2, -1).normalize(), LOW = 20, START = 800
const SKY = { top: new THREE.Color(), mid: new THREE.Color(), low: new THREE.Color(), sea: new THREE.Color(), sun: new THREE.Color() }
// hours of the war: the map passes the one it is showing
const HOURS = {
  dusk:  { top: '#35547a', mid: '#c48f74', low: '#f3c892', sea: '#0d2a40', sun: '#ff9f4d', fog: '#b59a88', key: ['#ffd9b0', 3.2], hemi: ['#6f97dc', '#5a4a48', .85], ex: 1.05, lit: .95, night: 0, cover: .5, wind: 0 },
  night: { top: '#050a1c', mid: '#10234a', low: '#2b4a78', sea: '#040d1c', sun: '#9fc2ff', fog: '#1a3052', key: ['#a9c8ff', 1.5], hemi: ['#4468b8', '#1c2030', .75], ex: 1.25, lit: 2.3, night: 1, cover: .56, wind: 0 },
  storm: { top: '#141c26', mid: '#36444f', low: '#6d7c80', sea: '#0c1c24', sun: '#8fa4aa', fog: '#4c5a62', key: ['#b9cbd4', 1.1], hemi: ['#7d97ab', '#3a3d3c', 1.15], ex: 1.12, lit: 1.7, night: 0, cover: .16, wind: 1 },
}
const LIT = { value: .95 }
export let models = null, renderer, skyMat, puff
let loading = null, composer, bloom, env, pm, es
export { THREE, V, clamp, TAU, LOW, START, SUN, CALM, coast, fbm }
export const ready = () => !!models

export function preload() {
  return loading ||= (async () => {
    const L = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), out = {}
    await Promise.all(NAMES.map(async n => {
      const g = await L.loadAsync(`m/${n}.glb`); g.scene.updateMatrixWorld(true); let mesh; g.scene.traverse(o => { if (o.isMesh) mesh = o })
      const m = mesh.material; for (const t of [m.map, m.normalMap, m.roughnessMap, m.aoMap]) if (t) t.anisotropy = 4
      // warm baked pixels are lit windows and lamps
      m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', 'float lit = smoothstep(.42, .62, diffuseColor.r - diffuseColor.b) * smoothstep(.3, .42, diffuseColor.g); totalEmissiveRadiance += diffuseColor.rgb * lit * uLit;').replace('void main() {', 'uniform float uLit;\nvoid main() {'); s.uniforms.uLit = LIT }
      const node = new THREE.Group(), me = new THREE.Mesh(mesh.geometry, m); mesh.matrixWorld.decompose(me.position, me.quaternion, me.scale); me.updateMatrix(); me.castShadow = me.receiveShadow = true; node.add(me)
      const box = new THREE.Box3().setFromObject(node); out[n] = { node, me, box }
    }))
    await Promise.all(['asphalt', 'grass', 'sand', 'conc'].map(n => new Promise((ok, no) => { const i = new Image(); i.onload = () => { TILES[n] = i; ok() }; i.onerror = no; i.src = `t/${n}.webp` })))
    models = out
  })()
}
export const clone = n => { const g = new THREE.Group(), m = models[n].me.clone(); g.add(m); return g }
function noise2(x, y) { const h = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s) }, i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b }
const fbm = (x, y) => noise2(x, y) * .55 + noise2(x * 2.1, y * 2.1) * .28 + noise2(x * 4.3, y * 4.3) * .17
const coast = x => 395 + Math.sin(x * .006) * 34 + fbm(x * .012 + 9, 3) * 46

export function init(canvas) {
  if (renderer) return
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false
  skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { t: { value: 0 }, sun: { value: SUN }, top: { value: SKY.top }, mid: { value: SKY.mid }, low: { value: SKY.low }, sunC: { value: SKY.sun }, night: { value: 0 }, cover: { value: .5 }, flash: { value: 0 } },
    vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `varying vec3 d; uniform vec3 sun,top,mid,low,sunC; uniform float t,night,cover,flash;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float f(vec2 p){return n(p)*.5+n(p*2.1)*.27+n(p*4.4)*.15+n(p*9.)*.08;}
      void main(){ vec3 v=normalize(d); float y=max(v.y,0.); vec3 c=mix(low,mid,smoothstep(0.,.16,y)); c=mix(c,top,smoothstep(.08,.55,y)); float s=max(dot(v,sun),0.); c+=sunC*(pow(s,6.)*mix(.35,.12,night)+pow(s,60.)*.5)*(1.-smoothstep(.3,.1,cover))+mix(vec3(1.,.85,.6),vec3(.9,.95,1.),night)*smoothstep(.9988,.9993,s)*5.*smoothstep(.2,.4,cover);
      vec3 q=floor(v*170.); float st=h(q.xy+q.z*17.3); c+=night*vec3(.8,.9,1.)*step(.9965,st)*smoothstep(.04,.3,y)*(.5+.5*sin(t*2.+st*900.))*1.3;
      vec2 p=v.xz/(v.y+.12)*1.3+t*.004; float cl=smoothstep(cover,cover+.28,f(p*vec2(1.,1.7)))*smoothstep(.02,.2,y); c=mix(c,mix(mix(vec3(.2,.2,.3),top*1.3,max(night,1.-smoothstep(.2,.4,cover))),mix(low,sunC,.5),pow(s,2.)*.8+.2),cl*.75); c+=flash*vec3(.7,.8,1.)*(.4+cl); gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` })
  es = new THREE.Scene(); es.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), skyMat)); pm = new THREE.PMREMGenerator(renderer)
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); for (let i = 0; i < 26; i++) { const a = Math.random() * TAU, r = Math.random() * 30, R = 18 + Math.random() * 22, px = 64 + Math.cos(a) * r, py = 64 + Math.sin(a) * r, g = x.createRadialGradient(px, py, 0, px, py, R); g.addColorStop(0, 'rgba(255,255,255,.3)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128) } puff = new THREE.CanvasTexture(c)
}

function ground(seed, side) { // painted once: beach, streets, compound
  const S = innerWidth < 820 ? 2048 : 4096, W = 1500, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), p = (wx, wz) => [(wx + W / 2) / W * S, (wz + 850) / W * S], k = S / W
  const tile = (n, m) => { const q = x.createPattern(TILES[n], 'repeat'); q.setTransform(new DOMMatrix().scale(m * k / TILES[n].width)); return q }
  x.fillStyle = tile('grass', 46); x.fillRect(0, 0, S, S); x.globalCompositeOperation = 'soft-light'; for (let i = 0; i < 260; i++) { const a = Math.random() * S, b = Math.random() * S, q = 40 + Math.random() * 170, g = x.createRadialGradient(a, b, 0, a, b, q); g.addColorStop(0, i % 2 ? '#00000055' : '#fff0c044'); g.addColorStop(1, '#0000'); x.fillStyle = g; x.fillRect(a - q, b - q, q * 2, q * 2) } x.globalCompositeOperation = 'source-over'
  x.fillStyle = tile('sand', 40); x.beginPath(); x.moveTo(0, S); for (let i = 0; i <= 80; i++) { const wx = -W / 2 + i / 80 * W; x.lineTo(...p(wx, coast(wx) - 34 - fbm(i * .7, 2) * 16)) } x.lineTo(S, S); x.fill()
  for (let i = 0; i < 1800; i++) { const wx = -750 + Math.random() * W, [a, b] = p(wx, coast(wx) - 30 + Math.random() * 60); x.fillStyle = Math.random() < .5 ? '#c4ad8060' : '#e9d9b660'; x.fillRect(a, b, 5, 3) }
  const road = (a, b, c2, d, w) => { x.lineCap = 'butt'; x.strokeStyle = tile('conc', 14); x.lineWidth = (w + 5) * k; x.beginPath(); x.moveTo(...p(a, b)); x.lineTo(...p(c2, d)); x.stroke(); x.strokeStyle = tile('asphalt', 22); x.lineWidth = w * k; x.stroke(); x.strokeStyle = '#16181c99'; x.stroke(); x.strokeStyle = '#c9c4ad90'; x.lineWidth = .6 * k; x.setLineDash([6 * k, 7 * k]); x.stroke(); x.setLineDash([]) }
  for (let i = -8; i <= 8; i++) road(i * 62, -600, i * 62, 318, 13); for (let j = -9; j <= 5; j++) road(-600, j * 62, 600, j * 62, 13); road(0, -600, 0, 352, 22); road(-740, 322, 740, 322, 18)
  const [a, b] = p(-172, -172), z = 344 * k; x.fillStyle = tile('conc', 24); x.fillRect(a, b, z, z); for (let i = 0; i < 46; i++) { const q = (8 + Math.random() * 30) * k, u = a + Math.random() * z, v = b + Math.random() * z, g = x.createRadialGradient(u, v, 0, u, v, q); g.addColorStop(0, '#1a181655'); g.addColorStop(1, '#1a181600'); x.fillStyle = g; x.fillRect(u - q, v - q, q * 2, q * 2) } for (let i = 0; i < 30; i++) { x.strokeStyle = '#1515173a'; x.lineWidth = .5 * k; const u = a + Math.random() * z, v = b + Math.random() * z, l = 30 * k; x.beginPath(); x.moveTo(u, v); x.quadraticCurveTo(u + l, v + (Math.random() - .5) * l, u + l * 1.6, v + (Math.random() - .5) * l * 2); x.stroke(); x.beginPath(); x.moveTo(u, v + 2 * k); x.quadraticCurveTo(u + l, v + 2 * k, u + l * 1.6, v + (Math.random() - .5) * l * 2); x.stroke() } x.strokeStyle = '#6f6b6388'; x.lineWidth = 1; for (let i = 0; i <= 20; i++) { x.beginPath(); x.moveTo(a + i * z / 20, b); x.lineTo(a + i * z / 20, b + z); x.moveTo(a, b + i * z / 20); x.lineTo(a + z, b + i * z / 20); x.stroke() } x.strokeStyle = '#e0a526'; x.lineWidth = 1.4 * k; x.strokeRect(a + 8, b + 8, z - 16, z - 16)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t
}

export function setHour(name) {
  const h = HOURS[name] || HOURS.dusk; for (const k of ['top', 'mid', 'low', 'sea', 'sun']) SKY[k].set(h[k])
  LIT.value = h.lit; skyMat.uniforms.night.value = h.night; skyMat.uniforms.cover.value = h.cover; skyMat.uniforms.flash.value = 0
  env?.dispose(); env = pm.fromScene(es, 0, .1, 100); return h
}
export const envMap = () => env.texture

export function stage(o) {
  const small = innerWidth < 820, rnd = (s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 })(o.seed | 0)
  const hour = setHour(o.hour), scene = new THREE.Scene(); scene.environment = env.texture; scene.environmentIntensity = .62; scene.fog = new THREE.Fog(hour.fog, o.hour === 'storm' ? 220 : 420, o.hour === 'storm' ? 1500 : 2100)
  const cam = new THREE.PerspectiveCamera(66, 1, .3, 4200)
  const sky = new THREE.Mesh(new THREE.SphereGeometry(3000, 48, 24), skyMat); sky.frustumCulled = false; scene.add(sky)
  const hemi = new THREE.HemisphereLight(...hour.hemi), sun = new THREE.DirectionalLight(...hour.key); sun.position.copy(SUN).multiplyScalar(700).add(V(0, 130, 0)); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -430, right: 430, top: 380, bottom: -380, near: 50, far: 1500 }); sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = 1.2; scene.add(sun, hemi)
  const trash = []; const keep = x => (trash.push(x), x)
  // land and sea
  const gg = keep(new THREE.PlaneGeometry(1500, 1500, 90, 90)); gg.rotateX(-Math.PI / 2); gg.translate(0, 0, -100); { const a = gg.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i), d = coast(x) - z, far = clamp((Math.max(Math.abs(x) - 470, -z - 470)) / 260, 0, 1); a.setY(i, d < 0 ? -6 : d < 30 ? -3 + d * .1 : far * far * 150 * fbm(x * .006, z * .006)) } gg.computeVertexNormals() }
  const gt = keep(ground(o.seed, o.foe)), lm = keep(new THREE.MeshStandardMaterial({ map: gt, roughness: .95 })), near = keep(new THREE.Texture(TILES.asphalt)); near.wrapS = near.wrapT = THREE.RepeatWrapping; near.anisotropy = 8; near.needsUpdate = true
  // close to the ground the painted map is too soft, a photographed grain takes over
  lm.onBeforeCompile = q => { q.uniforms.grain = { value: near }; q.fragmentShader = q.fragmentShader.replace('void main() {', 'uniform sampler2D grain;\nvoid main() {').replace('#include <map_fragment>', '#include <map_fragment>\n float gr = texture2D(grain, vMapUv * 190.).g * .6 + texture2D(grain, vMapUv * 47.).g * .4; diffuseColor.rgb *= mix(1., gr * 2.3, .75);') }
  const land = new THREE.Mesh(gg, lm); land.receiveShadow = true; scene.add(land)
  const seaMat = keep(new THREE.ShaderMaterial({ uniforms: { t: { value: 0 }, sun: { value: SUN }, deep: { value: SKY.sea }, low: { value: SKY.low }, mid: { value: SKY.mid }, top: { value: SKY.top }, sunC: { value: SKY.sun }, fogc: { value: scene.fog.color } }, vertexShader: 'varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }',
    fragmentShader: `varying vec3 w; uniform float t; uniform vec3 sun,deep,low,mid,top,fogc,sunC; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float H(vec2 p){return n(p*.045+t*.35)*1.6+n(p*.13-t*.5)*.7+n(p*.4+t*.9)*.28;} void main(){ vec3 v=normalize(cameraPosition-w); float D=length(cameraPosition-w),e=.6; float a=H(w.xz),b=H(w.xz+vec2(e,0)),c=H(w.xz+vec2(0,e)); float k=mix(1.,.12,smoothstep(60.,900.,D)); vec3 N=normalize(vec3((a-b)*k,e,(a-c)*k)); float F=.03+.97*pow(1.-max(dot(N,v),0.),5.); vec3 r=reflect(-v,N); float y=max(r.y,0.); vec3 s=mix(low,mid,smoothstep(0.,.16,y)); s=mix(s,top,smoothstep(.08,.55,y)); float g=max(dot(r,sun),0.); s+=sunC*(pow(g,240.)*7.+pow(g,20.)*.4); vec3 col=mix(deep+vec3(.0,.05,.06)*a*.4,s,F); col+=vec3(.7,.75,.75)*smoothstep(2.02,2.3,a)*.35*k; col=mix(col,fogc,smoothstep(500.,1900.,D)*.85); gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` })), sea = new THREE.Mesh(keep(new THREE.PlaneGeometry(7000, 7000)), seaMat); sea.rotation.x = -Math.PI / 2; sea.position.y = -1.4; scene.add(sea)

  // targets inside the compound
  const slots = [[-92, 70], [92, 70], [-98, -40], [98, -40], [0, 96], [-92, -122], [92, -122]], targets = [], solids = []
  const put = (kind, x, z, s, rot) => { const n = kind === 'cash' ? 'cash_' + o.foe : MODEL[kind], g = clone(n); g.scale.setScalar(s); g.rotation.y = rot; g.position.set(x, 0, z); scene.add(g); g.updateMatrixWorld(true); const box = new THREE.Box3().setFromObject(g); const t = { kind, name: kind === 'command' ? o.base.name + (o.base.hq ? ' HQ' : ' command') : TITLE[kind], g, box, c: box.getCenter(V()), dead: false, cd: 2 + rnd() * 2 }; targets.push(t); return t }
  put('command', 0, -18, o.base.hq ? 4.4 : 3.3, 0); [...o.base.build].sort((a, b) => (b.lv || 1) - (a.lv || 1)).slice(0, 5).forEach((b, i) => put(b.kind, ...slots[i], b.kind === 'sam' ? 4.6 : 3.7, 0)); put('fuel', ...slots[5], 3.8, 0); put('radar', ...slots[6], 4.8, 0)
  if (!o.base.build.some(b => b.kind === 'sam') && o.level === 'hard') put('sam', ...slots[4], 4.6, 0)
  // city around it, instanced
  const inst = {}, add = (n, x, z, s, r) => (inst[n] ||= []).push([x, z, s, r])
  for (let i = 0; i < 9; i++) for (const [x, z, r] of [[-160 + i * 40, -174, 0], [-160 + i * 40, 174, 0], [-174, -160 + i * 40, Math.PI / 2], [174, -160 + i * 40, Math.PI / 2]]) if (!(z > 0 && r === 0 && i === 4)) add('wall', x, z, 3.4, r)
  for (const [x, z] of [[-45, 128], [48, 134], [-142, 12], [142, 18], [-40, -138], [44, -142], [-148, -84], [146, -88], [-34, 46], [36, 52]]) add('cont', x + rnd() * 8 - 4, z, 2.1 + rnd() * .5, Math.floor(rnd() * 4) * Math.PI / 2 + (rnd() - .5) * .3)
  for (let i = -8; i < 8; i++) for (let j = -9; j < 5; j++) { const x = i * 62 + 31, z = j * 62 + 31; if (Math.abs(x) < 190 && Math.abs(z) < 190) continue; if (rnd() < .13) { add('palm', x - 12, z + 8, 1.5 + rnd(), rnd() * 6); add('palm', x + 9, z - 10, 1.6 + rnd(), rnd() * 6); continue }
    const us = o.foe === 'us', tall = us ? rnd() < .5 && z < 190 : rnd() < .07; const n = tall ? rnd() < .5 ? 'tower1' : 'tower2' : ['town1', 'town2', 'town3'][Math.floor(rnd() * 3)], r = Math.floor(rnd() * 4) * Math.PI / 2; if (tall) add(n, x, z, 1.7 + rnd() * .9, r); else for (const [a, b] of [[-11, -11], [12, 11]]) add(['town1', 'town2', 'town3'][Math.floor(rnd() * 3)], x + a, z + b, 1.35 + rnd() * .55, r) }
  for (let i = -20; i <= 20; i++) { const x = i * 31 + rnd() * 12; add('palm', x, coast(x) - 38 - rnd() * 10, 1.7 + rnd() * .9, rnd() * 6) }
  const M4 = new THREE.Matrix4(), qt = new THREE.Quaternion()
  for (const [n, list] of Object.entries(inst)) { const src = models[n], im = new THREE.InstancedMesh(src.me.geometry, src.me.material, list.length); list.forEach(([x, z, s, r], i) => { M4.compose(V(x, 0, z), qt.setFromAxisAngle(V(0, 1, 0), r), V(s, s, s)); im.setMatrixAt(i, M4.clone().multiply(src.me.matrix)); if (n !== 'palm' && n !== 'wall') solids.push(src.box.clone().applyMatrix4(M4)) }); if (/^to/.test(n)) { const pal = n[2] === 'w' && n[1] === 'o' && n.startsWith('town') ? ['#ffffff', '#ffd9b8', '#bfe3d6', '#c9dcf5', '#ffe9a8', '#f3b9b0', '#e8e4da'] : ['#ffffff', '#e9eef2', '#f4e9da', '#d5dde4']; list.forEach((_, i) => im.setColorAt(i, new THREE.Color(pal[Math.floor(rnd() * pal.length)]))) } im.castShadow = im.receiveShadow = true; im.frustumCulled = false; scene.add(im); trash.push(im) }
  // traffic keeps moving on the streets
  const CN = small ? 36 : 90, cars = new THREE.InstancedMesh(models.car.me.geometry, models.car.me.material, CN), lane = Array.from({ length: CN }, (_, i) => ({ ax: i % 2, l: (Math.floor(rnd() * 15) - 7) * 62, p: rnd() * 900 - 560, d: rnd() < .5 ? 1 : -1, v: 9 + rnd() * 12 })); lane.forEach((c, i) => cars.setColorAt(i, new THREE.Color(['#ffffff', '#c33a2c', '#3c6ea8', '#e0c04a', '#62b0a2', '#444a52'][i % 6]))); cars.frustumCulled = false; scene.add(cars); trash.push(cars)
  const drive = dt => { lane.forEach((c, i) => { c.p += c.d * c.v * dt; if (c.p > 300) c.p = -560; if (c.p < -560) c.p = 300; const off = 3.4 * c.d, x = c.ax ? c.p : c.l - off, z = c.ax ? c.l + off : c.p, hide = Math.abs(x) < 178 && Math.abs(z) < 178 || z > 316; M4.compose(V(x, hide ? -20 : .1, z), qt.setFromAxisAngle(V(0, 1, 0), c.ax ? (c.d > 0 ? -Math.PI / 2 : Math.PI / 2) : (c.d > 0 ? Math.PI : 0)), V(1.5, 1.5, 1.5)); cars.setMatrixAt(i, M4.multiply(models.car.me.matrix)) }); cars.instanceMatrix.needsUpdate = true }
  // perimeter wall and guns
  const guns = [[-150, 150], [150, 150], [0, 160], [-160, -20], [160, -20]].slice(0, { easy: 2, normal: 3, hard: 5 }[o.level]).map(([x, z]) => ({ p: V(x, 11, z), cd: rnd() * 2, g: (() => { const g = clone('gun'); g.scale.setScalar(3); g.position.set(x, 0, z); scene.add(g); return g })() }))
  renderer.shadowMap.needsUpdate = true

  const glow = new THREE.PointLight('#ffb070', 0, 160, 1.6); scene.add(glow)
  // particle sprites, one pool
  const pool = Array.from({ length: small ? 110 : 220 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; scene.add(s); trash.push(s.material); return { s, t: 1, d: 1, v: V(), g: 1, r: 1, o: 1, hot: 0 } }); let pi = 0
  const HOT = new THREE.Color(2.1, 1.05, .32), WARM = new THREE.Color(1.8, .5, .12), SMOKE = new THREE.Color('#2b2724')
  const emit = (p, v, d, r, g, hot, op = 1) => { const q = pool[pi = (pi + 1) % pool.length]; q.s.position.copy(p); q.v.copy(v); q.t = 0; q.d = d; q.r = r; q.g = g; q.hot = hot; q.o = op; q.s.visible = true; q.s.material.rotation = Math.random() * 6; q.s.material.blending = hot > 1 ? THREE.AdditiveBlending : THREE.NormalBlending }
  const rings = [], fires = [], sparks = new THREE.BufferGeometry(), SN = 260, sp = new Float32Array(SN * 6), sv = Array.from({ length: SN }, () => ({ p: V(0, -99, 0), v: V(), t: 9 })); sparks.setAttribute('position', new THREE.BufferAttribute(sp, 3)); let si = 0; const sl = new THREE.LineSegments(sparks, keep(new THREE.LineBasicMaterial({ color: new THREE.Color(4, 2.2, .8), transparent: true }))); sl.frustumCulled = false; scene.add(sl); trash.push(sparks)
  const burst = (p, k = 1) => { for (let i = 0; i < 26 * k; i++) { const a = V(Math.random() - .5, Math.random() * .9, Math.random() - .5).normalize(); emit(p.clone().addScaledVector(a, 4 * k), a.clone().multiplyScalar((14 + Math.random() * 30) * k), .5 + Math.random() * .7, 12 * k, 26 * k, i % 3 ? 2 : 1) } for (let i = 0; i < 18 * k; i++) { const a = V(Math.random() - .5, .4 + Math.random(), Math.random() - .5); emit(p, a.multiplyScalar(16 * k), 2.4 + Math.random() * 2, 12 * k, 20 * k, 0, .8) } for (let i = 0; i < 90 * k; i++) { const q = sv[si = (si + 1) % SN]; q.p.copy(p); q.v.set(Math.random() - .5, Math.random() * .9, Math.random() - .5).normalize().multiplyScalar(40 + Math.random() * 120 * k); q.t = 0 }
    const m = new THREE.Mesh(new THREE.RingGeometry(.86, 1, 56), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.7, 1), transparent: true, side: THREE.DoubleSide, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.copy(p).setY(Math.max(2, p.y * .4)); scene.add(m); rings.push({ m, t: 0, r: 90 * k }); glow.position.copy(p).setY(p.y + 14); glow.intensity = 11000 * k }
 const osd = osdCanvas(); let lens = null; let W = 0, H = 0, dpr = 1
  const resize = () => { W = innerWidth; H = innerHeight; dpr = Math.min(devicePixelRatio || 1, small ? 1.4 : 1.6); renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); for (const c of [o.hud]) { c.width = W * dpr; c.height = H * dpr }
    const an = o.lens === 1, q = an ? Math.min(dpr, 760 / H) : dpr; renderer.setPixelRatio(dpr); composer?.dispose?.(); composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W * q, H * q, { type: THREE.HalfFloatType, samples: small ? 0 : 4 })); composer.addPass(new RenderPass(scene, cam)); if (!small) { bloom = new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), .3, .45, 1.05); composer.addPass(bloom) } lens = lensPass(osd.c, hour.ex * (o.lens === 0 ? hour.night ? 2.1 : 1.15 : hour.night ? 1.25 : 1)); lens.uniforms.mode.value = o.lens; lens.uniforms.res.value.set(W * dpr, H * dpr); composer.addPass(lens); osd.fit(W / H) }
  resize(); addEventListener('resize', resize)
  // rain and lightning
  let bolt = 2.5, rain = null; const RN = small ? 260 : 700
  if (o.hour === 'storm') { const g = keep(new THREE.BufferGeometry()), a = new Float32Array(RN * 6); for (let i = 0; i < RN; i++) { const x = (Math.random() - .5) * 120, y = Math.random() * 60 - 20, z = (Math.random() - .5) * 120; a.set([x, y, z, x + .5, y + 3.2, z], i * 6) } g.setAttribute('position', new THREE.BufferAttribute(a, 3)); rain = new THREE.LineSegments(g, keep(new THREE.LineBasicMaterial({ color: '#b8d0dc', transparent: true, opacity: .32 }))); rain.frustumCulled = false; scene.add(rain) }
  function weather(dt) {
    if (!rain) return; const a = rain.geometry.attributes.position; for (let i = 0; i < RN; i++) { let y = a.getY(i * 2) - 95 * dt; if (y < -30) y += 60; a.setY(i * 2, y); a.setY(i * 2 + 1, y + 3.2) } a.needsUpdate = true; rain.position.copy(cam.position)
    const f = skyMat.uniforms.flash; f.value = Math.max(0, f.value - dt * 3.4); if ((bolt -= dt) < 0) { bolt = 3 + Math.random() * 7; f.value = CALM ? .2 : 1; setTimeout(() => o.sound('far', 1), 300 + Math.random() * 900) } hemi.intensity = hour.hemi[2] + f.value * 3.2
  }
  // searchlights at night
  const shafts = []; if (hour.night) for (let i = 0; i < 5; i++) { const g = keep(new THREE.CylinderGeometry(16, .8, 420, 20, 1, true).translate(0, 210, 0)), m = new THREE.Mesh(g, keep(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying vec3 n,v; varying float y; void main(){ y=uv.y; vec4 p=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); v=normalize(-p.xyz); gl_Position=projectionMatrix*p; }', fragmentShader: 'varying vec3 n,v; varying float y; void main(){ float f=pow(abs(dot(normalize(n),normalize(v))),2.4); gl_FragColor=vec4(vec3(.55,.7,1.)*f*(1.-y)*.32,1.); }' }))); m.position.set([-150, 150, -150, 150, 0][i], 2, [140, 140, -140, -140, 160][i]); m.rotation.order = 'YXZ'; scene.add(m); shafts.push({ m, p: rnd() * 9 }) }
  const beams = dt => { for (const s of shafts) { s.p += dt * .5; s.m.rotation.set(.45 + Math.sin(s.p * 1.3) * .3, s.p + Math.sin(s.p * .7), 0) } }
  function tick(dt) {
    weather(dt); drive(dt); beams(dt)
    for (const q of pool) { if (q.t >= q.d) { if (q.s.visible) q.s.visible = false; continue } q.t += dt; const u = q.t / q.d; q.s.position.addScaledVector(q.v, dt); q.v.multiplyScalar(1 - 1.9 * dt); if (!q.hot) q.v.y += 5 * dt; q.s.scale.setScalar(q.r + q.g * Math.sqrt(u)); const c = q.s.material.color; q.hot > 1 ? c.copy(HOT).lerp(WARM, u) : q.hot ? c.copy(WARM).lerp(SMOKE, Math.min(1, u * 1.6)) : c.copy(SMOKE); q.s.material.opacity = q.o * (q.hot > 1 ? (1 - u) * .42 : (1 - u) * .75) }
    for (let i = 0; i < SN; i++) { const s = sv[i]; s.t += dt; if (s.t < 1.6) { s.v.y -= 55 * dt; s.p.addScaledVector(s.v, dt) } else s.p.y = -99; sp.set([s.p.x, s.p.y, s.p.z, s.p.x - s.v.x * .03, s.p.y - s.v.y * .03, s.p.z - s.v.z * .03], i * 6) } sparks.attributes.position.needsUpdate = true
    for (const r of rings) { r.t += dt / .8; r.m.scale.setScalar(1 + r.r * Math.sqrt(r.t)); r.m.material.opacity = Math.max(0, 1 - r.t) * .7; if (r.t > 1) { scene.remove(r.m); r.m.geometry.dispose(); r.m.material.dispose() } } for (let i = rings.length; i--;) if (rings[i].t > 1) rings.splice(i, 1)
    for (const f of fires) if ((f.t -= dt) <= 0) { f.t = .09; emit(f.p.clone().add(V((Math.random() - .5) * 14, 0, (Math.random() - .5) * 14)), V(5, 13, 0), 3.4, 7, 17, Math.random() < .35 ? 1 : 0, .6) }
    for (const t of targets) { if (t.sink !== undefined && t.sink < 1) { t.sink += dt * 1.4; t.g.scale.y = t.g.scale.x * (1 - .52 * Math.min(1, t.sink)); t.g.rotation.z = .07 * t.sink; if (t.sink >= 1) renderer.shadowMap.needsUpdate = true } if (t.kind === 'radar' && !t.dead) t.g.rotation.y += dt * .7 }
    glow.intensity *= Math.exp(-dt * 5)
  }
  renderer.toneMappingExposure = hour.ex
  const draw = clock => { skyMat.uniforms.t.value = seaMat.uniforms.t.value = clock; sky.position.copy(cam.position); lens.uniforms.t.value = clock % 600; lens.osd.needsUpdate = true; composer.render() }
  const end = () => { removeEventListener('resize', resize); for (const x of trash) x.dispose?.(); composer?.dispose?.(); composer = null; bolt = 1e9 }
  return { osd, get lens() { return lens.uniforms }, small, rnd, scene, cam, targets, solids, guns, keep, trash, glow, emit, burst, fires, tick, draw, end, hour, get W() { return W }, get H() { return H }, get dpr() { return dpr } }
}
