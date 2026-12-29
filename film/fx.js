// Fire, smoke, debris and trails for the film. One sorted instanced batch: black body cores inside lit, eroding smoke.
import { THREE, V, SUN } from './stage.js'
const NOISE = `float h(vec3 p){p=fract(p*.3183099+vec3(.1,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);} float fb(vec3 p){return n(p)*.52+n(p*2.03+3.1)*.27+n(p*4.1+7.)*.14+n(p*8.3)*.07;}`
export function makeFx(S, max = 4200) {
  const { scene, cam } = S, key = new THREE.Color(...[S.hour.key[0]]).multiplyScalar(S.hour.key[1] * .42), amb = new THREE.Color(S.hour.hemi[0]).lerp(new THREE.Color(S.hour.night ? '#5b6c94' : '#b9a79c'), .75).multiplyScalar(S.hour.night ? .3 : .75)
  const g = new THREE.InstancedBufferGeometry(); g.index = new THREE.PlaneGeometry(2, 2).index; g.setAttribute('position', new THREE.PlaneGeometry(2, 2).attributes.position)
  const A = new Float32Array(max * 4), B = new Float32Array(max * 4), C = new Float32Array(max * 4), a = new THREE.InstancedBufferAttribute(A, 4), b = new THREE.InstancedBufferAttribute(B, 4), c = new THREE.InstancedBufferAttribute(C, 4); g.setAttribute('a', a); g.setAttribute('b', b); g.setAttribute('c', c)
  const U = { L: { value: V() }, key: { value: key }, amb: { value: amb }, fog: { value: scene.fog.color }, fr: { value: new THREE.Vector2(scene.fog.near, scene.fog.far) }, glow: { value: new THREE.Vector4(0, 0, 0, 0) } }
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: U,
    // a: xyz size; b: rot age seed heat; c: tint alpha kind stretch
    vertexShader: 'attribute vec4 a,b,c; varying vec2 u; varying vec4 vb,vc; varying float dep,wy,sz; varying vec3 wp; void main(){ u=position.xy; vb=b; vc=c; sz=a.w; float s=sin(b.x),k=cos(b.x); vec2 q=mat2(k,s,-s,k)*(u*vec2(c.w,1.))*a.w; vec4 p=viewMatrix*vec4(a.xyz,1.); wp=a.xyz; p.xy+=q; dep=-p.z; p.z+=a.w*.25; vec3 up=vec3(viewMatrix[1][0],viewMatrix[1][1],viewMatrix[1][2]); wy=a.y+dot(up,vec3(q,0.)); gl_Position=projectionMatrix*p; }',
    fragmentShader: `varying vec2 u; varying vec4 vb,vc; varying float dep,wy,sz; varying vec3 wp; uniform vec3 L,key,amb,fog; uniform vec2 fr; uniform vec4 glow; ${NOISE}
      void main(){ float r=length(u); if(r>1.) discard; float age=vb.y,heat=vb.w,kind=vc.z; vec3 col; float al;
        if(kind>1.5){ float g=pow(1.-r,2.6); gl_FragColor=vec4(mix(vec3(1.,.58,.26),vec3(1.,.07,.03),step(.9,vc.x))*g*g*heat*vc.y*.55,0.); return; }
        vec3 q=vec3(u*1.35+vb.z*vec2(13.7,7.1),vb.z*5.+age*1.1); float f=fb(q*1.5),e=.09; float fx=fb((q+vec3(e,0.,0.))*1.5),fy=fb((q+vec3(0.,e,0.))*1.5);
        float d=(1.-r*r)*1.25+(f-.5)*2.1-age*.75; al=smoothstep(.12,.62,d)*vc.y; al*=smoothstep(0.,sz*.55,wy+.5)*smoothstep(sz*.35,sz*1.1,dep); if(al<.003) discard;
        vec3 N=normalize(vec3(u*.95-vec2(fx-f,fy-f)*7.5,sqrt(max(0.,1.-r*r))+.22)); float df=clamp(dot(N,L)*.55+.45,0.,1.); vec3 base=mix(vec3(.05,.045,.042),vec3(.42,.38,.35),vc.x);
        col=base*(key*df*df*1.25+amb*(.55+.45*N.y)); float gl=glow.w/(1.+dot(wp-glow.xyz,wp-glow.xyz)*.0011); col+=base*vec3(1.,.45,.14)*gl;
        col=mix(col,fog,clamp((dep-fr.x)/(fr.y-fr.x),0.,1.)*.9);
        // cracks of fire close as the cloud cools
        float ag=1.-age; float T=heat*ag*ag*ag*1.75+heat*.14-(1.-f)*1.2*step(.01,heat); T=clamp(T,0.,1.35); vec3 fire=vec3(1.,.32,.055)*smoothstep(.02,.4,T)*1.5+vec3(1.,.55,.16)*smoothstep(.35,.9,T)*1.9+vec3(1.,.86,.6)*smoothstep(.85,1.3,T)*2.2; col=mix(col,vec3(.0),smoothstep(.05,.5,T)*.7)+fire;
        gl_FragColor=vec4(col*al,al*mix(1.,.62,smoothstep(.3,1.,T))); }` })
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 8; scene.add(mesh)
  let P = []; const chunks = [], lights = Array.from({ length: 3 }, () => { const l = new THREE.PointLight('#ff9a4a', 0, 420, 1.7); scene.add(l); return l }); let li = 0, R = Math.random, rr = (a, b) => a + R() * (b - a)
  const deb = new THREE.InstancedMesh(new THREE.BoxGeometry(1, .6, 1.5), new THREE.MeshStandardMaterial({ color: '#2a2522', roughness: .9 }), 400), D = []; deb.count = 0; deb.frustumCulled = false; scene.add(deb)
  const add = o => { const q = { v: V(), drag: 1.2, up: 0, r0: 2, r1: 6, d: 1, heat: 0, tint: .3, al: .9, kind: 0, st: 1, t: 0, rot: R() * 6.28, w: rr(-.5, .5), seed: R() * 9, ...o }; q.p = o.p.clone(); if (P.length < max) P.push(q); return q }
  const ball = () => { let v; do v = V(rr(-1, 1), rr(-1, 1), rr(-1, 1)); while (v.lengthSq() > 1 || v.lengthSq() < .05); return v }
  const api = { add, ball, rr, P, U,
    flash(p, r, d = .12, heat = 6) { add({ p, r0: r, r1: r * 1.4, d, heat, kind: 2, al: 1, w: 0 }) },
    light(p, i) { const l = lights[li = (li + 1) % 3]; l.position.copy(p); l.intensity = i; U.glow.value.set(p.x, p.y, p.z, Math.min(5, i / 26000)) },
    boom(p, k = 1, o = {}) { // k=1: a truck sized blast, about 30 m
      api.flash(p, 40 * k, .1, 5); api.flash(p, 17 * k, .24, 3); api.light(p.clone().add(V(0, 12 * k, 0)), 60000 * Math.min(2.6, k * k))
      for (let i = 0; i < 46; i++) { const a = ball(); if (o.ground) a.y = Math.abs(a.y); const s = rr(22, 62) * k; add({ p: p.clone().addScaledVector(a, 4 * k), v: a.multiplyScalar(s).add(V(0, o.ground ? 16 * k : 0, 0)), drag: 3.1, up: 7 * k, r0: rr(3, 6) * k, r1: rr(12, 21) * k, d: rr(1.3, 3.4), heat: rr(.75, 1.25), tint: rr(.05, .45) }) }
      for (let i = 0; i < 26; i++) { const a = ball(); if (o.ground) a.y = Math.abs(a.y) * 1.6; add({ p, v: a.multiplyScalar(rr(8, 34) * k), drag: 1.7, up: 9 * k, r0: 7 * k, r1: rr(20, 32) * k, d: rr(3, 6), heat: rr(0, .5), tint: rr(.1, .5), al: .85 }) }
      if (o.ground) for (let i = 0; i < 54; i++) { const a = i / 54 * 6.283 + rr(-.1, .1), s = rr(60, 105) * k; add({ p: p.clone().setY(2), v: V(Math.cos(a) * s, rr(1, 6), Math.sin(a) * s), drag: 2, up: 1, r0: 3 * k, r1: rr(12, 20) * k, d: rr(1.6, 3), tint: rr(.6, 1), al: .55 }) }
      const n = o.chunks ?? 12; for (let i = 0; i < n; i++) { const a = ball(); a.y = Math.abs(a.y) + .35; chunks.push({ p: p.clone(), v: a.normalize().multiplyScalar(rr(45, 115) * Math.sqrt(k)), t: 0, d: rr(.8, 1.7), k: k * rr(.5, 1), c: 0 }) }
      for (let i = 0; i < 34 * Math.min(2, k); i++) { const a = ball(); a.y = Math.abs(a.y) + .2; if (D.length < 400) D.push({ p: p.clone(), v: a.normalize().multiplyScalar(rr(25, 100) * Math.sqrt(k)), s: rr(.5, 2.2) * Math.sqrt(k), a: ball().normalize(), w: rr(4, 18), t: 0 }) } },
    // smoke laid by distance so a fast missile leaves a rope, not beads
    trail(q, p, o = {}) { const step = o.step || 2.4, k = o.k || 1; if (!q.lp) { q.lp = p.clone(); return } const l = q.lp.distanceTo(p); let s = q.left || 0; while (s < l) { const c = q.lp.clone().lerp(p, s / l); add({ p: c.add(ball().multiplyScalar(.5 * k)), v: ball().multiplyScalar(1.6 * k).add(o.v || V()), drag: .8, up: o.up ?? .6, r0: 1.1 * k, r1: rr(3.6, 6.2) * k * (o.fat || 1), d: rr(.7, 1) * (o.d || 2.6), heat: o.heat ?? .5, tint: rr(.7, 1), al: o.al || .75 }); s += step } q.left = s - l; q.lp.copy(p) },
    spray(p, k) { for (let i = 0; i < 7; i++) add({ p: p.clone().add(V(rr(-2, 2) * k, 0, rr(-2, 2) * k)), v: V(rr(-9, 9) * k, rr(8, 24) * k, rr(-9, 9) * k), drag: 1, up: -18, r0: .8 * k, r1: rr(3, 6) * k, d: rr(.5, 1), tint: 1.6, al: .5 }) },
    fire(q, p, k, dt) { q.c = (q.c || 0) + dt * 26; while (q.c > 1) { q.c--; const h = R() < .45; add({ p: p.clone().add(V(rr(-5, 5) * k, 0, rr(-5, 5) * k)), v: V(rr(3, 9) * k * .6, rr(12, 22) * k, 0), drag: .22, up: 1.5, r0: (h ? 3 : 4) * k, r1: (h ? 6 : 17) * k, d: h ? rr(.5, 1) : rr(3, 5), heat: h ? 1.3 : .35, tint: rr(.05, .3), al: h ? .9 : .7 }) } },
    tick(dt) {
      for (const q of P) { q.t += dt; q.v.multiplyScalar(Math.exp(-q.drag * dt)); q.v.y += q.up * dt; q.p.addScaledVector(q.v, dt); q.rot += q.w * dt }
      for (let i = P.length; i--;) if (P[i].t >= P[i].d) { P[i] = P.at(-1); P.pop() }
      for (const q of chunks) { q.t += dt; q.v.y -= 42 * dt; q.v.multiplyScalar(Math.exp(-.35 * dt)); q.p.addScaledVector(q.v, dt); if (q.p.y > 0) api.trail(q, q.p, { k: q.k * (1.1 - q.t / q.d * .6), heat: 1.1 - q.t / q.d, d: 1.5, step: 1.7 * Math.max(.5, q.k), al: .8 }) }
      for (let i = chunks.length; i--;) if (chunks[i].t > chunks[i].d) chunks.splice(i, 1)
      for (const q of D) { q.t += dt; q.v.y -= 48 * dt; q.p.addScaledVector(q.v, dt); if (q.p.y < .4) { q.p.y = .4; q.v.set(q.v.x * .4, Math.abs(q.v.y) * .25, q.v.z * .4) } }
      for (const l of lights) l.intensity *= Math.exp(-dt * 6); U.glow.value.w *= Math.exp(-dt * 3.2)
    },
    sync() {
      U.L.value.copy(SUN).add(V(0, .35, 0)).normalize().transformDirection(cam.matrixWorldInverse); const c0 = cam.position; for (const q of P) q.z = q.p.distanceToSquared(c0) - (q.kind ? 1e9 : 0); P.sort((x, y) => y.z - x.z)
      P.forEach((q, i) => { const u = q.t / q.d, j = i * 4, s = q.r0 + (q.r1 - q.r0) * (1 - (1 - u) ** 2.4); A[j] = q.p.x; A[j + 1] = q.p.y; A[j + 2] = q.p.z; A[j + 3] = s; B[j] = q.rot; B[j + 1] = u; B[j + 2] = q.seed; B[j + 3] = q.heat * (q.kind ? 1 - u : 1); C[j] = q.tint; C[j + 1] = q.al * Math.min(1, (1 - u) * 2.2) * Math.min(1, .3 + u * 12); C[j + 2] = q.kind; C[j + 3] = q.st })
      g.instanceCount = P.length; a.needsUpdate = b.needsUpdate = c.needsUpdate = true
      const M = new THREE.Matrix4(), Q = new THREE.Quaternion(); deb.count = D.length; D.forEach((q, i) => { M.compose(q.p, Q.setFromAxisAngle(q.a, q.w * q.t), V(q.s, q.s, q.s)); deb.setMatrixAt(i, M) }); deb.instanceMatrix.needsUpdate = true
    } }
  return api
}
