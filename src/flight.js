// Piloted strike: the picture is the drone's own analog camera, drawn the way real video links look.
import { THREE, V, clamp, LOW, START, CALM, coast, preload, init, clone, stage, renderer } from './stage.js'
const DEG = 180 / Math.PI, pad = (n, l) => String(n).padStart(l, '0')
/**
 * o: { canvas, hud, base:{name,hq,build,lon,lat}, foe, level, jam, seed, hour, sound(name,vol,rate), loop(name,on,rate), hit(kind)->damage, done(result) }
 */
export async function fly(o) {
  await preload(); init(o.canvas); o.lens = 1
  const S = stage(o), { small, rnd, scene, cam, targets, solids, guns, keep, trash, emit, burst, fires, osd } = S
  o.hud.width = o.hud.height = 1
  // our own nose in the lower edge of the frame, painted in the side's colour
  const ship = clone('drone'), body = ship.children[0]; body.material = body.material.clone(); body.material.color.set(o.foe === 'us' ? '#ff4a3c' : '#5a9dff').multiplyScalar(5); body.material.roughness = 1; body.material.envMapIntensity = .5; trash.push(body.material); ship.scale.setScalar(1.5); body.castShadow = false; scene.add(ship)
  const missiles = [], shells = [], flares = [], shellGeo = keep(new THREE.BoxGeometry(.3, .3, 9)), shellMat = keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 2.8, .8) }))
  // --- controls ---
  const inp = { x: 0, y: 0, boost: false }, keys = {}; let tid = null, t0 = null
  const press = e => { const k = e.key.toLowerCase(); keys[k] = e.type === 'keydown'; if (e.type === 'keydown' && !e.repeat && k === 'f') flare(); if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault() }
  const mv = e => { if (e.pointerType === 'touch') { if (e.pointerId === tid) { inp.x = clamp((e.clientX - t0[0]) / 70, -1, 1); inp.y = clamp((e.clientY - t0[1]) / 70, -1, 1) } } else { inp.x = clamp((e.clientX / S.W - .5) * 2.6, -1, 1); inp.y = clamp((e.clientY / S.H - .5) * 2.6, -1, 1) } }
  const dn = e => { if (e.pointerType === 'touch') { if (tid === null) { tid = e.pointerId; t0 = [e.clientX, e.clientY] } } else if (e.button === 0) inp.boost = true; else flare() }, upp = e => { if (e.pointerId === tid) { tid = null; inp.x = inp.y = 0 } if (e.pointerType !== 'touch') inp.boost = false }, ctx = e => e.preventDefault()
  addEventListener('keydown', press); addEventListener('keyup', press); addEventListener('pointermove', mv); o.hud.addEventListener('pointerdown', dn); addEventListener('pointerup', upp); addEventListener('pointercancel', upp); o.hud.addEventListener('contextmenu', ctx)
  // --- state ---
  const P = V(), F = V(0, 0, -1), tmp = V(), Q = new THREE.Quaternion(), EU = new THREE.Euler(0, 0, 0, 'YXZ')
  let yaw = 0, pitch = 0, roll = 0, speed = 0, hull = 3, fl = 2, fuse = 30, life = 0, mode = 'fly', mt = 0, shake = 0, clock = 0, flown = 0, combo = 0, cash = 0, dmg = 0, warn = 0, closeCd = 0, energy = 1, boosted = 0, sig = 1, glitch = 0, over = false, hitT = null, why = '', beep = 0, puffT = 1, note = '', noteT = 0, blast = V(), obsA = 0, mah = 0, whizCd = 0, gx = 0, gy = 0
  const results = [], say = (s, t = 1.4) => { note = s; noteT = t }
  const spawn = () => { life++; P.set((life - 2) * -80 + (life === 1 ? 40 : 0), 58, START); yaw = 0; pitch = -.03; roll = 0; speed = 80; hull = 3; fl = 2; fuse = 30; mode = 'fly'; energy = 1; ship.visible = true; hitT = null; glitch = 1; combo = 0; for (const m of missiles) scene.remove(m.g); missiles.length = 0; for (const t of targets) t.near = 1e9; o.loop('static', false); o.loop('fpv', true, 1); say(life === 1 ? small ? 'DRAG TO STEER' : 'MOUSE STEERS  CLICK BOOST  F FLARE' : `DRONE ${life} OF 3`, 3) }
  function flare() { if (mode !== 'fly' || fl < 1) return; fl--; o.sound('flare'); for (let i = 0; i < 8; i++) flares.push({ p: P.clone(), v: V((Math.random() - .5) * 50, 6 + Math.random() * 16, 30 * Math.random()).addScaledVector(F, 40), t: 0 }); for (const m of missiles) if (m.p.distanceTo(P) < 340) m.bait = flares.at(-1) }
  // the link dies first, then the observer shows what it hit
  function crash(what, t) { mode = 'snow'; mt = 0; why = what; hitT = t || null; blast.copy(t ? t.c : P); ship.visible = false; o.loop('fpv', false); o.loop('static', true, 1); o.sound('tvoff', 1); obsA = Math.random() * 6; results.push(t ? t.kind : null); if (t) t.dead = true }
  function reveal() {
    mode = 'see'; mt = 0; o.loop('static', false); const t = hitT
    if (t) { const r = o.hit(t.kind), gold = Math.round(20 + combo * 12); dmg += r; cash += gold; note = `-${Math.round(r)}`; burst(t.c.clone(), t.kind === 'fuel' ? 2.1 : 1.6); shake = 1; o.sound('boom', 1); setTimeout(() => { if (!over) o.sound('rubble', .9) }, 420); const m = t.g.children[0]; m.material = m.material.clone(); m.material.color.setScalar(.12); m.material.onBeforeCompile = () => {}; trash.push(m.material); t.sink = 0; fires.push({ p: t.c.clone().setY(t.box.max.y * .4), t: 0 }, { p: t.c.clone().add(V(9, 0, 5)).setY(3), t: 0 }); for (let i = 1; i < (t.kind === 'fuel' ? 6 : 3); i++) setTimeout(() => { if (!over) { burst(t.c.clone().add(V((Math.random() - .5) * 40, Math.random() * 14, (Math.random() - .5) * 40)), .7 + Math.random() * .6); shake = .7; o.sound('boom', .55) } }, i * 260) }
    else { burst(blast.clone(), .8); o.sound('far', .8) }
  }
  function stop() { over = true; cancelAnimationFrame(raf); o.loop('fpv', false); o.loop('static', false); removeEventListener('keydown', press); removeEventListener('keyup', press); removeEventListener('pointermove', mv); removeEventListener('pointerup', upp); removeEventListener('pointercancel', upp); o.hud.removeEventListener('pointerdown', dn); o.hud.removeEventListener('contextmenu', ctx); S.end() }
  function finish() { if (over) return; stop(); o.done({ results, cash, dmg }) }
  let safeT = 0; const hurt = n => { if (clock < safeT) return; safeT = clock + .45; hull -= n; glitch = 1; shake = 1.2; o.sound('hit', .9); if (hull <= 0) crash('shot') }

  function step(dt) {
    const T = { easy: .7, normal: 1, hard: 1.35 }[o.level]; flown += dt
    if (mode === 'fly') {
      const kx = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0), ky = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0), ix = kx || Math.sign(inp.x) * Math.abs(inp.x) ** 1.3, iy = ky || Math.sign(inp.y) * Math.abs(inp.y) ** 1.3
      const bo = (inp.boost || keys[' '] || keys.shift || o.boost?.()) && energy > .02; energy = clamp(energy + (bo ? -.3 : .15) * dt, 0, 1); boosted += ((bo ? 1 : 0) - boosted) * Math.min(1, dt * 5); mah += dt * (22 + boosted * 40)
      // heavy air: the frame never sits still
      gx += ((Math.random() - .5) * 2.4 - gx) * dt * 7; gy += ((Math.random() - .5) * 2.4 - gy) * dt * 7; const wind = S.hour.wind ? 2.6 : 1
      yaw -= (ix * 1.42 + gx * .05 * wind) * dt; pitch = clamp(pitch + (-iy * 1.05 + gy * .035 * wind - pitch) * dt * 3, -1.15, .75); roll += (-ix * 1.0 + gx * .07 * wind - roll) * Math.min(1, dt * 6); speed += (80 + boosted * 62 - pitch * 26 - speed) * Math.min(1, dt * 2)
      F.set(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)); P.addScaledVector(F, speed * dt); if (S.hour.wind) P.x += (Math.sin(clock * .7) + Math.sin(clock * 1.9 + 2)) * 6 * dt; if (P.y > 190) P.y = 190
      o.loop('fpv', true, .92 + boosted * .5 + Math.abs(ix) * .2 + Math.max(0, -pitch) * .25)
      const low = P.y < LOW; let nd = 1e9; for (const t of targets) if (!t.dead) nd = Math.min(nd, t.box.distanceToPoint(P))
      const want = clamp(1 - (3 - hull) * .16 - (P.y < 9 ? .14 : 0) - clamp((70 - nd) / 70, 0, 1) * .2 - (S.hour.wind ? .13 : 0), .1, 1); sig += (want - sig) * dt * 3; glitch = Math.max(0, glitch - dt * 1.9); if (Math.random() < dt * (.22 + (1 - sig))) glitch = Math.max(glitch, .3 + Math.random() * .4)
      if ((fuse -= dt) <= 0) return crash('fuse'); closeCd -= dt; whizCd -= dt
      for (const t of targets) if (!t.dead) { const d = t.box.distanceToPoint(P); if (d < 2.4 || d < 7.5 && d > t.near) return crash('target', t); t.near = d } // proximity fuse
      const g0 = P.z < coast(P.x) ? 0 : -1; if (P.y < g0 + 1.6) { const n = targets.filter(t => !t.dead && t.box.distanceToPoint(P) < 11)[0]; return n ? crash('target', n) : crash(P.z > coast(P.x) ? 'sea' : 'ground') }
      for (const b of solids) { const d = b.distanceToPoint(P); if (d < 1.3) return crash('building'); if (d < 7 && closeCd <= 0) { closeCd = .7; combo++; cash += 6; glitch = Math.max(glitch, .35); shake = Math.max(shake, .5); say(`CLOSE CALL X${combo}  +$6`, .8); o.sound('pass', .7, 1.2) } }
      for (const t of targets) if (t.kind === 'sam' && !t.dead && !o.jam && (t.cd -= dt * T) <= 0 && !low && t.c.distanceTo(P) < 760) { t.cd = 4; const g = clone('cruise'); g.scale.setScalar(1.3); const p = t.c.clone().setY(16); g.position.copy(p); scene.add(g); missiles.push({ g, p, v: P.clone().sub(p).normalize().multiplyScalar(60).add(V(0, 40, 0)), t: 0 }); o.sound('launch', .8); burst(p.clone().setY(6), .35) }
      for (const q of guns) { const d = q.p.distanceTo(P); if (d < 600) q.g.rotation.y = Math.atan2(P.x - q.p.x, P.z - q.p.z); if (d < (low ? 240 : 560) && (q.cd -= dt * T) <= 0) { q.n = (q.n || 0) + 1; q.cd = q.n % 9 ? .075 : 1.1; if (q.n % 9 === 1) o.sound('gun', clamp(1.1 - d / 560, .15, .8)); const tt = d / 300, a = P.clone().addScaledVector(F, speed * tt).add(V((Math.random() - .5) * d * .1, (Math.random() - .5) * d * .08, (Math.random() - .5) * d * .1)), m = new THREE.Mesh(shellGeo, shellMat), v = a.sub(q.p).normalize().multiplyScalar(300); m.position.copy(q.p); m.lookAt(q.p.clone().add(v)); scene.add(m); shells.push({ m, v, t: 0 }) } }
      // flak bursts bracket the drone once it is seen
      if (!low && Math.hypot(P.x, P.z) < 760 && (puffT -= dt * T) <= 0) { puffT = .22 + Math.random() * .4; const p = P.clone().addScaledVector(F, 60 + Math.random() * 90).add(V((Math.random() - .5) * 70, (Math.random() - .5) * 46, 0)); emit(p, V(), .16, 5, 9, 2); for (let i = 0; i < 5; i++) emit(p.clone().add(V((Math.random() - .5) * 5, (Math.random() - .5) * 5, 0)), V((Math.random() - .5) * 8, 2, 0), 2.2, 4, 9, 0, .95); const d = p.distanceTo(P); o.sound('far', clamp(1.1 - d / 170, .15, .9), 1.3); if (d < 75) { shake = Math.max(shake, .55); glitch = Math.max(glitch, .22) } }
      if (P.z < -390 || Math.abs(P.x) > 620 || P.z > START + 160) { if (fuse > 5) { fuse = 5; say('TURN BACK  LINK RANGE', 1.6) } }
    } else { mt += dt; if (mode === 'snow' && mt > (hitT ? .5 : .75)) reveal(); else if (mode === 'see' && mt > (hitT ? 3 : 1.5)) { if (life >= 3 || targets.every(t => t.dead)) return finish(); spawn() } }
    warn = 0
    for (const m of missiles) { m.t += dt; const aim = m.bait && m.bait.t < 2.5 ? m.bait.p : mode === 'fly' ? P : m.p.clone().add(m.v), w = tmp.copy(aim).sub(m.p).normalize(), sp = Math.min(150, 60 + m.t * 48); m.v.normalize().lerp(w, clamp((m.t < .5 ? .5 : 1.75) * dt, 0, 1)).normalize().multiplyScalar(sp); m.p.addScaledVector(m.v, dt); m.g.position.copy(m.p); m.g.lookAt(m.p.clone().sub(m.v)); emit(m.p.clone(), V(0, 1, 0), 1.1, 1.4, 5, Math.random() < .3 ? 2 : 0, .6); const d = m.p.distanceTo(P); if (mode === 'fly' && !m.bait) warn = Math.max(warn, clamp(1 - d / 480, .05, 1)); if (mode === 'fly' && d < 6) { m.t = 99; crash('shot') } else if (m.t > 8 || m.p.y < 1 || m.bait && m.p.distanceTo(m.bait.p) < 8) { burst(m.p.clone(), .5); o.sound('boom', .3); m.t = 99; if (mode === 'fly') { combo++; cash += 15; say('MISSILE DODGED  +$15', 1) } } if (m.t >= 99) scene.remove(m.g) }
    for (let i = missiles.length; i--;) if (missiles[i].t >= 99) missiles.splice(i, 1)
    for (const s of shells) { s.t += dt; s.m.position.addScaledVector(s.v, dt); if (mode === 'fly') { const d = s.m.position.distanceTo(P); if (d < 2.8) { s.t = 9; hurt(1) } else if (d < 9 && whizCd <= 0) { whizCd = .16; o.sound('whiz', .8); glitch = Math.max(glitch, .22) } } if (s.t > 2.4 || s.m.position.y < 0) { if (s.m.position.y < 0) emit(s.m.position.clone(), V(0, 9, 0), .6, 1.5, 4, 0, .6); s.t = 9 } if (s.t >= 9) scene.remove(s.m) }
    for (let i = shells.length; i--;) if (shells[i].t >= 9) shells.splice(i, 1)
    for (const f of flares) { f.t += dt; f.v.y -= 16 * dt; f.p.addScaledVector(f.v, dt); if (f.t < 2.5) { emit(f.p.clone(), V(), .25, 2, 1, 2); emit(f.p.clone(), V(0, 2, 0), .9, 1, 4, 0, .5) } } while (flares[0]?.t > 3) flares.shift()
    S.tick(dt)
  }
  function camera(dt) {
    shake = Math.max(0, shake - dt * 1.7); const L = S.lens
    if (mode === 'see') {
      const a = obsA + mt * .09, R = 215 - mt * 9; cam.position.set(blast.x + Math.sin(a) * R, blast.y + 150, blast.z + Math.cos(a) * R); const j = CALM ? 0 : shake * 2.4 + .25; tmp.copy(blast).add(V(Math.sin(clock * 1.7) * j, Math.sin(clock * 2.3) * j, 0)); cam.up.set(0, 1, 0); cam.lookAt(tmp); cam.fov += ((mt < .9 ? 30 : 19) - cam.fov) * Math.min(1, dt * 7); if (mt < dt * 2) cam.fov = 30
    } else {
      const v = CALM ? 0 : (.0035 + boosted * .004 + shake * .05); EU.set(pitch - .06 + (Math.random() - .5) * v, yaw + (Math.random() - .5) * v, roll + (Math.random() - .5) * v); Q.setFromEuler(EU); ship.position.copy(P); ship.quaternion.copy(Q); cam.quaternion.copy(Q); cam.position.copy(P).add(tmp.set(0, .86, 1.25).applyQuaternion(Q)); cam.fov = (small ? 88 : 80) + boosted * 12; ship.visible = mode === 'fly'
    }
    cam.near = .15; cam.updateProjectionMatrix(); L.mode.value = mode === 'snow' ? 3 : mode === 'see' ? 2 : 1; L.sig.value = clamp(sig - glitch * .75, 0, 1); L.kick.value = CALM ? 0 : Math.max(0, shake - .5) * .3
  }
  // --- what the video overlay chip writes ---
  function overlay(dt) {
    osd.clear(); const { W, H } = osd, X = osd.x, n = W < 420, z = n ? 20 : 25, T = (s, a, b, al, q = z) => osd.text(s, a, b, q, al), mx = W / 2, blink = Math.sin(clock * 12) > 0; noteT -= dt
    if (mode === 'snow') { if (mt > .08) { T('NO SIGNAL', mx, H / 2, 'center', 40); T({ target: 'IMPACT', ground: 'TERRAIN', sea: 'WATER', building: 'OBSTACLE  NO SCORE', shot: 'SHOT DOWN', fuse: 'BATTERY EMPTY' }[why], mx, H / 2 + 34, 'center') } return }
    if (mode === 'see') {
      const g = 26; osd.line(mx - 90, H / 2, mx - g, H / 2); osd.line(mx + g, H / 2, mx + 90, H / 2); osd.line(mx, H / 2 - 70, mx, H / 2 - g); osd.line(mx, H / 2 + g, mx, H / 2 + 70); for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) osd.line(mx + i * 120, H / 2 + j * 66, mx + i * 120, H / 2 + j * 90, mx + i * 92, H / 2 + j * 90)
      T(n ? 'OBSERVER  WHT' : 'OBSERVER 2   WHT HOT', 18, 34); T('RNG 1.9 KM', W - 18, 34, 'right'); T(o.base.name.toUpperCase(), 18, H - 22); T(clockText(), W - 18, H - 22, 'right'); T(hitT ? 'HIT CONFIRMED' : 'NO DAMAGE SEEN', mx, H - 84, 'center', n ? 30 : 38); if (hitT) T(`${hitT.name.toUpperCase()}  ${note}`, mx, H - 56, 'center'); dots(mx, n ? 62 : 30); return
    }
    const home = Math.round(Math.hypot(P.x, P.z)), hd = ((-yaw * DEG) % 360 + 360) % 360, lat = o.base.lat - P.z / 111320, lon = o.base.lon + P.x / 102000, dm = (v, a, b) => `${pad(Math.floor(Math.abs(v)), 2)}.${((Math.abs(v) % 1) * 60).toFixed(4).padStart(7, '0')}'${v < 0 ? b : a}`
    T(`SPD ${Math.round(speed)}`, 16, 30); if (!n) { T(`DST ${home}`, W * .23, 30); T(`COG ${pad(Math.round(hd), 3)}`, W * .62, 30) } T(`ALT ${Math.round(P.y)}`, W - 16, 30, 'right'); T(clockText(), 16, 58); dots(mx, 24)
    for (let i = 0; i < 3; i++) { const b = 44 + i * 15; osd.box(W - 62, b, 42, 10); if (i >= 3 - hull) { X.fillStyle = '#fff'; X.fillRect(W - 60, b + 2, 39, 7) } } T(`FLR ${fl}`, W - 74, 62, 'right')
    // tapes
    const tape = (a, side, val, st, unit) => { const c = H / 2 - 14; for (let i = -4; i <= 4; i++) { const v = (Math.round(val / st) + i) * st, b = c - (v - val) / st * 24; if (Math.abs(b - c) > 92) continue; osd.line(a, b, a + side * (v % (st * 2) ? 7 : 13), b); if (!(v % (st * 2)) && v >= 0 && Math.abs(b - c) > 17) T(String(v), a + side * -8, b + 7, side > 0 ? 'right' : 'left', n ? 17 : 21) } const s = String(Math.round(val)); X.fillStyle = '#000b'; X.fillRect(side > 0 ? a - 54 : a + 4, c - 13, 50, 26); osd.box(side > 0 ? a - 54 : a + 4, c - 13, 50, 26); T(s, side > 0 ? a - 10 : a + 48, c + 8, 'right', 24) }
    if (!n) { tape(84, 1, speed, 10); tape(W - 84, -1, P.y, 10) }
    // horizon and aim
    X.save(); X.translate(mx, H / 2 - 14); X.rotate(roll); const hy = clamp(pitch * 210, -120, 120); osd.line(-120, hy, -46, hy); osd.line(46, hy, 120, hy); X.restore(); osd.line(mx - 16, H / 2 - 14, mx - 5, H / 2 - 14); osd.line(mx + 5, H / 2 - 14, mx + 16, H / 2 - 14); osd.line(mx, H / 2 - 26, mx, H / 2 - 19); osd.box(mx - 2, H / 2 - 16, 4, 4)
    // heading tape
    const hy2 = H - 62; osd.line(mx - 130, hy2, mx + 130, hy2); for (let i = -7; i <= 7; i++) { const v = Math.round(hd / 15) * 15 + i * 15, a = mx + (v - hd) * 2.1; if (Math.abs(a - mx) > 128) continue; osd.line(a, hy2, a, hy2 - (v % 45 ? 5 : 10)); const nm = { 0: 'N', 90: 'E', 180: 'S', 270: 'W' }[(v + 360) % 360]; if (nm) T(nm, a, hy2 - 13, 'center', 22) } osd.line(mx - 6, hy2 + 11, mx, hy2 + 3, mx + 6, hy2 + 11)
    if (n) { T(`DST ${home}`, 16, H - 176); T(`${Math.round(energy * 100)}%`, 16, H - 152) } else { T(dm(lat, 'N', 'S'), 16, H - 46); T(dm(lon, 'E', 'W'), W - 16, H - 46, 'right'); T(`AMP ${(8 + boosted * 21 + Math.random() * 1.4).toFixed(1)}`, 16, H - 18); T(`MAH ${Math.round(410 + mah)}`, W - 16, H - 18, 'right'); T(`THR ${Math.round(energy * 100)}%`, mx, H - 18, 'center', 21) }
    // targets
    let best = null, bd = 1e9; const cam2 = t => { const c = t.c.clone().project(cam); return c.z > 1 ? null : [(c.x * .5 + .5) * W, (-c.y * .5 + .5) * H] }
    for (const t of targets) if (!t.dead) { const c = cam2(t); if (!c) continue; const e = Math.hypot(c[0] - mx, c[1] - H / 2 + 14); if (e < bd) { bd = e; best = t } }
    for (const t of targets) { if (t.dead) continue; const c = cam2(t); if (!c || c[0] < 8 || c[0] > W - 8 || c[1] < 70 || c[1] > H - 90) continue; const d = t.c.distanceTo(P), s = clamp(2600 / d, 6, 40); if (t === best) { for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) osd.line(c[0] + i * s, c[1] + j * s * .4, c[0] + i * s, c[1] + j * s, c[0] + i * s * .4, c[1] + j * s); T(`${t.name.toUpperCase()} ${Math.round(d)}`, c[0], c[1] - s - 9, 'center', 21) } else { osd.line(c[0] - 4, c[1], c[0], c[1] - 5, c[0] + 4, c[1], c[0], c[1] + 5, c[0] - 4, c[1]); if (t.kind === 'sam') T('SAM', c[0], c[1] - 9, 'center', 18) } }
    if (P.y < LOW) T('BELOW RADAR', mx, 86, 'center', 21); if (fuse < 9 && blink) T(`LAND NOW  ${Math.ceil(fuse)}`, mx, H - 104, 'center'); if (sig < .55 && blink) T('RSSI LOW', mx, 110, 'center', 21)
    if (warn > 0) { if (Math.sin(clock * (10 + warn * 26)) > 0) T('MISSILE', mx, 138, 'center', 40); if ((beep -= dt) <= 0) { beep = .5 - warn * .38; o.sound('lock', .5) } const m = missiles.find(m => !m.bait); if (m) { const v = m.p.clone().sub(P).applyAxisAngle(V(0, 1, 0), -yaw), a = Math.atan2(v.x, -v.z), q = 118, ax = mx + Math.sin(a) * q, ay = H / 2 - 14 - Math.cos(a) * q; osd.line(ax, ay, ax - Math.sin(a - .5) * 18, ay + Math.cos(a - .5) * 18, ax - Math.sin(a + .5) * 18, ay + Math.cos(a + .5) * 18, ax, ay) } }
    else if (noteT > 0) T(note, mx, 138, 'center', n ? 21 : 27)
    if (cash) T(`+$${cash}`, mx, 58, 'center', 21)
  }
  const clockText = () => `${pad(Math.floor(flown / 60), 2)}:${pad(Math.floor(flown % 60), 2)}`
  const dots = (a, b) => { for (let i = 0; i < 3; i++) { const q = a - 26 + i * 26, r = results[i]; osd.box(q - 7, b - 8, 14, 14); if (r) { osd.x.fillStyle = '#fff'; osd.x.fillRect(q - 4, b - 5, 9, 9) } else if (r === null) osd.line(q - 4, b - 5, q + 4, b + 3) } }
  let raf = 0, prev = performance.now()
  const loop = now => { raf = requestAnimationFrame(loop); const dt = Math.min(.05, (now - prev) / 1000); prev = now; if (document.hidden || o.paused?.()) return; clock += dt; step(dt); if (over) return; camera(dt); overlay(dt); S.draw(clock) }
  spawn(); raf = requestAnimationFrame(loop)
  return { stop, flare, dbg: { P, targets, solids, set(p, y = 0, q = 0) { P.copy(p); yaw = y; pitch = q; for (const t of targets) t.near = 1e9 }, info: () => renderer.info.render, get mode() { return mode }, get results() { return results } } }
}
