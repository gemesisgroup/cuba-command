import { project } from './sim.js'
const C = { us: '#5aa9ff', cu: '#ff5a4f', gold: '#ffd166', ink: '#e9f0f8', dim: '#93a7bf' }
const STRAIT = [...project(-85.3, 28.95), ...project(-74.7, 19.45)], ALL = [...project(-91.6, 31.1), ...project(-73.2, 19.1)], PAD = .3
const F = 'SofiaC, "Arial Narrow", sans-serif', BIG = 'Sofia, "Arial Narrow", sans-serif'
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

export function createView(cv, map) {
  const x = cv.getContext('2d'), base = document.createElement('canvas')
  let W = 0, H = 0, D = 1, k = 1, ox = 0, oy = 0, ins = null, shake = 0, clock = 0, kFit = 1, bk = 1, bx = 0, by = 0, stale = 0, fly = null
  const IMG = {}; for (const n of ['drone_top', 'cruise_top', 'hyper_top', 'heli_top', 'rig', 'crate', 'plant', 'missile', 'lab', 'sam', 'cash_us', 'cash_cu', 'boat', 'power', 'oil', 'dock', 'jammer', 'bunker', 'emp_top', 'buster_top', 'decoy_top', 'usv_top']) { IMG[n] = new Image(); IMG[n].src = `i/${n}.webp` }
  const BICON = { drone: 'plant', cruise: 'missile', hyper: 'lab', sam: 'sam', power: 'power', oil: 'oil', dock: 'dock', jammer: 'jammer', bunker: 'bunker' }
  const TINT = {}, tint = (n, side) => { const m = IMG[n]; if (!m?.complete || !m.naturalWidth) return null; return TINT[n + side] ||= (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d'); q.filter = 'brightness(2.1)'; q.drawImage(m, 0, 0, 128, 128); q.filter = 'none'; q.globalCompositeOperation = 'source-atop'; q.globalAlpha = .5; q.fillStyle = C[side]; q.fillRect(0, 0, 128, 128); return c })() }
  const pic = (n, a, b, z, rot = 0, side = null) => { const m = side ? tint(n, side) : IMG[n]; if (!m || !side && (!m.complete || !m.naturalWidth)) return; if (rot) { x.save(); x.translate(a, b); x.rotate(rot); x.drawImage(m, -z / 2, -z / 2, z, z); x.restore() } else x.drawImage(m, a - z / 2, b - z / 2, z, z) }
  const clouds = Array.from({ length: 9 }, (_, i) => ({ x: -1300 + i * 330, y: -760 + (i * 397) % 1300, r: 150 + (i * 83) % 170, v: 5 + (i % 3) * 3 }))
  const cloud = document.createElement('canvas'); { cloud.width = cloud.height = 256; const c = cloud.getContext('2d'); let s = 3; const R = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 60; i++) { const a = R() * 6.28, d = R() * 74, q = 22 + R() * 34, px = 128 + Math.cos(a) * d * 1.1, py = 128 + Math.sin(a) * d * .6, g = c.createRadialGradient(px, py, 0, px, py, q); g.addColorStop(0, '#dcebff1c'); g.addColorStop(1, '#dcebff00'); c.fillStyle = g; c.fillRect(0, 0, 256, 256) } }
  const fx = [], trails = new Map(), P = []
  const sx = v => v * k + ox, sy = v => v * k + oy
  const path = (c, rings) => { c.beginPath(); for (const r of rings) { for (let i = 0; i < r.length; i += 2) c[i ? 'lineTo' : 'moveTo'](sx(r[i]), sy(r[i + 1])); c.closePath() } }
  const world = {}; for (const n in map) world[n] = map[n].map(r => { const o = []; for (let i = 0; i < r.length; i += 2) o.push(...project(r[i], r[i + 1])); return o })
  // city lights: clusters around real cities, brightest near the centre
  const L = []; { let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647
    for (const [side, lon, lat, n, r] of [['us', -80.3, 25.85, 190, 42], ['us', -80.15, 26.5, 90, 34], ['us', -82.45, 27.95, 130, 40], ['us', -81.4, 28.5, 120, 40], ['us', -81.8, 26.5, 50, 24], ['us', -80.7, 28.2, 40, 26], ['us', -81.4, 24.7, 16, 20], ['cu', -82.36, 23.05, 130, 28], ['cu', -81.55, 23.02, 30, 16], ['cu', -83.7, 22.4, 26, 18], ['cu', -79.97, 22.4, 40, 20], ['cu', -80.45, 22.17, 30, 14], ['cu', -77.92, 21.38, 40, 22], ['cu', -76.26, 20.88, 38, 20], ['cu', -75.83, 20.05, 46, 18], ['cu', -76.6, 20.35, 24, 20], ['cu', -78.8, 21.9, 22, 28]]) {
      const [cx, cy] = project(lon, lat); for (let i = 0; i < n; i++) { const a = R() * 6.283, d = R() * R() * r; L.push({ side, x: cx + Math.cos(a) * d * 1.25, y: cy + Math.sin(a) * d * .8, b: .35 + R() * .65 }) } } }

  const inside = (r, a, b) => { let c = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if (r[i + 1] > b !== r[j + 1] > b && a < (r[j] - r[i]) * (b - r[i + 1]) / (r[j + 1] - r[i + 1]) + r[i]) c = !c; return c }
  { let j = 0; for (const l of L) if (world[l.side].some(r => inside(r, l.x, l.y))) L[j++] = l; L.length = j }

  function size(inset, menu) {
    ins = inset; D = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight
    cv.width = W * D; cv.height = H * D; base.width = W * D * (1 + PAD * 2); base.height = H * D * (1 + PAD * 2)
    kFit = fit(ALL)[0]; [k, ox, oy] = fit(menu || W < 820 ? STRAIT : ALL); fly = null; paint()
  }
  const fit = b => { const w = W - ins.l - ins.r, h = H - ins.t - ins.b, q = Math.min(w / (b[2] - b[0]), h / (b[3] - b[1])); return [q, ins.l + w / 2 - (b[0] + b[2]) / 2 * q, ins.t + h / 2 - (b[1] + b[3]) / 2 * q] }
  const limit = () => { const cx = W / 2, cy = H / 2; ox = Math.min(cx - ALL[0] * k, Math.max(cx - ALL[2] * k, ox)); oy = Math.min(cy - ALL[1] * k, Math.max(cy - ALL[3] * k, oy)) }
  const pan = (dx, dy) => { fly = null; ox += dx; oy += dy; limit(); stale = clock }
  const zoom = (f, px, py) => { fly = null; const n = Math.min(Math.max(kFit * 4.6, 1.6), Math.max(kFit * .92, k * f)), r = n / k; ox = px - (px - ox) * r; oy = py - (py - oy) * r; k = n; limit(); stale = clock }
  const goto = (wx, wy, nk, d = .7) => { const w = W - ins.l - ins.r, h = H - ins.t - ins.b; fly = { t: 0, d, a: [k, ox, oy], b: wx === null ? fit(W < 820 ? STRAIT : ALL) : [nk, ins.l + w / 2 - wx * nk, ins.t + h / 2 - wy * nk] } }
  function paint() {
    const c = base.getContext('2d'), MX = W * PAD, MY = H * PAD, O = () => c.setTransform(D, 0, 0, D, MX * D, MY * D); O(); bk = k; bx = ox; by = oy; stale = 0
    const g = c.createRadialGradient(sx(0), sy(60), 0, sx(0), sy(60), Math.max(W, H) * .8); g.addColorStop(0, '#10304f'); g.addColorStop(.5, '#0a1c31'); g.addColorStop(1, '#060e18')
    c.fillStyle = g; c.fillRect(-MX, -MY, W + MX * 2, H + MY * 2)
    c.strokeStyle = '#7fb4e81a'; c.lineWidth = 1; c.setLineDash([2, 5]); c.beginPath()
    for (let lo = -100; lo <= -60; lo += 2) { const a = sx(project(lo, 24)[0]); c.moveTo(a, -MY); c.lineTo(a, H + MY) }
    for (let la = 10; la <= 38; la += 2) { const a = sy(project(-80, la)[1]); c.moveTo(-MX, a); c.lineTo(W + MX, a) }
    c.stroke(); c.setLineDash([])
    const all = [['other', '#1b2836', '#3f5a75', '#2c5f92'], ['us', '#1a3558', '#5aa9ff', '#3f90f0'], ['cu', '#4a2029', '#ff6a5f', '#ff4a40']]
    for (const [n, , , glow] of all) { path(c, world[n]); c.save(); c.shadowColor = glow; c.shadowBlur = (n === 'other' ? 12 : 24) * D; c.strokeStyle = glow; c.globalAlpha = n === 'other' ? .5 : .8; c.lineWidth = 2; c.stroke(); c.restore() }
    const t = document.createElement('canvas'); t.width = t.height = 5 * D; const tc = t.getContext('2d'); tc.fillStyle = '#ffffff14'; tc.fillRect(0, 0, D * 1.2, D * 1.2)
    for (const [n, fill, line] of all) {
      path(c, world[n]); c.fillStyle = fill; c.fill()
      c.save(); c.clip(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = c.createPattern(t, 'repeat'); c.fillRect(0, 0, base.width, base.height); O()
      if (n !== 'other') { path(c, n === 'us' ? world.states : world.prov); c.strokeStyle = n === 'us' ? '#5aa9ff40' : '#ff8a8045'; c.lineWidth = 1; c.stroke() }
      c.restore(); path(c, world[n]); c.strokeStyle = line; c.globalAlpha = n === 'other' ? .55 : .9; c.lineWidth = 1; c.stroke(); c.globalAlpha = 1
    }
    c.textAlign = 'center'; const say = (txt, lon, lat, s, col, r = 0) => { const [a, b] = project(lon, lat); c.save(); c.translate(sx(a), sy(b)); c.rotate(r); c.font = `400 ${s}px ${F}`; c.letterSpacing = '4px'; c.fillStyle = col; c.fillText(txt, 0, 0); c.restore() }
    const s = W < 820 ? 12 : 16
    say('GULF OF MEXICO', W < 820 ? -84 : -88.6, 25.3, s, '#7fa6cc80', -.12); say('ATLANTIC OCEAN', -76, 27.6, s, '#7fa6cc80', .12); say('CARIBBEAN SEA', -80.4, 20.2, s, '#7fa6cc80')
    say('BAHAMAS', -77.6, 25.35, s - 2, '#93a7bf90'); if (W > 820) { say('HAITI', -72.6, 19.3, s - 2, '#93a7bf90'); say('JAMAICA', -77.3, 18.1, s - 2, '#93a7bf90') }
  }

  const boom = (wx, wy, r, col, n) => {
    fx.push({ k: 'ring', x: wx, y: wy, r, col, t: 0, d: .55 }, { k: 'flash', x: wx, y: wy, r: r * .8, col, t: 0, d: .28 })
    for (let i = 0; i < (calm ? 0 : n) && P.length < 500; i++) { const a = Math.random() * 6.28, v = r * (1 + Math.random() * 2.6); P.push({ x: wx, y: wy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, d: .4 + Math.random() * .7, col: Math.random() < .45 ? '#fff2cf' : col, s: 1 + Math.random() * 1.8 }) }
  }
  const text = (wx, wy, s, col) => fx.push({ k: 'text', x: wx, y: wy, s, col, t: 0, d: 1.5 })
  function event(e, me) {
    if (e.type === 'boom') { const r = { drone: 10, cruise: 21, hyper: 46, ace: 34, decoy: 6, emp: 26, buster: 38, sea: 28, rod: 60 }[e.w]; boom(e.x, e.y, e.miss ? r * .5 : r, e.miss ? '#7fa6cc' : '#ff9d47', { drone: 9, cruise: 22, hyper: 60, ace: 40 }[e.w] || 22); if (!e.miss && !calm) shake = Math.min(12, shake + ({ drone: .5, cruise: 2, hyper: 8, ace: 6, rod: 9 }[e.w] || 2)) }
    if (e.type === 'kill') boom(e.x, e.y, e.manual ? 13 : 8, C.gold, e.manual ? 14 : 6)
    if (e.type === 'zap') boom(e.x, e.y, 6, '#bfe6ff', 4)
    if (e.type === 'fall') { boom(e.base.x, e.base.y, 80, '#ff7a3a', 90); text(e.base.x, e.base.y - 26, e.base.name.toUpperCase() + ' IS OUT', C.ink); if (!calm) shake = 16 }
    if (e.type === 'crate') text(e.x, e.y, '+$' + e.v, e.side === me ? C.gold : C[e.side])
    if (e.type === 'capture') { fx.push({ k: 'ring', x: e.rig.x, y: e.rig.y, r: 60, col: C[e.side], t: 0, d: .9 }); text(e.rig.x, e.rig.y - 40, e.side === me ? 'RIG CAPTURED' : 'RIG LOST', C[e.side]) }
    if (e.type === 'raid' || e.type === 'burn') boom(e.rig.x, e.rig.y, 26, '#ff9d47', 26)
    if (e.type === 'build') fx.push({ k: 'ring', x: e.base.x, y: e.base.y, r: 26, col: C[e.side], t: 0, d: .5 })
    if (e.type === 'rebuilt' || e.type === 'repair') fx.push({ k: 'ring', x: e.base.x, y: e.base.y, r: 34, col: '#7dffb0', t: 0, d: .7 })
  }

  function draw(g, ui, dt) {
    clock += dt; shake = Math.max(0, shake - dt * 26)
    if (fly) { fly.t += dt / fly.d; const u = Math.min(1, fly.t), e = u * u * (3 - 2 * u), [A, B] = [fly.a, fly.b]; k = A[0] * (B[0] / A[0]) ** e; const cx = q => (W / 2 - q[1]) / q[0], cy = q => (H / 2 - q[2]) / q[0]; ox = W / 2 - (cx(A) + (cx(B) - cx(A)) * e) * k; oy = H / 2 - (cy(A) + (cy(B) - cy(A)) * e) * k; stale = clock; if (u >= 1) fly = null }
    if (stale && clock - stale > .14) paint()
    const z = k / bk, X = (-W * PAD - bx) * z + ox, Y = (-H * PAD - by) * z + oy, BW = W * (1 + PAD * 2) * z, BH = H * (1 + PAD * 2) * z
    if (stale && (X > 0 || Y > 0 || X + BW < W || Y + BH < H)) { paint(); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(base, -W * PAD * D, -H * PAD * D) } else { x.setTransform(D, 0, 0, D, 0, 0); x.drawImage(base, X, Y, BW, BH) }
    x.setTransform(D, 0, 0, D, (Math.random() - .5) * shake * D, (Math.random() - .5) * shake * D)
    const small = W < 820
    // lights
    const dark = g.sides.cu.dark > 0
    for (const l of L) { if (l.side === 'cu' && dark && Math.sin(clock * 40 + l.x) < .97) continue; x.globalAlpha = l.b * (.7 + .3 * Math.sin(clock * 1.5 + l.x)); x.fillStyle = '#ffdf9e'; const q = small ? 1 : 1.5; x.fillRect(sx(l.x), sy(l.y), q, q) }
    x.globalAlpha = 1
    if (ui.menu) return menu(g), effects(g, dt, small)
    // air defense coverage
    for (const b of g.bases) if (b.hp > 0 && b.build.some(m => m.kind === 'sam')) {
      const off = g.sides[b.side].jam > 0; x.beginPath(); x.arc(sx(b.x), sy(b.y), g.samRange(b.side) * k, 0, 7); x.setLineDash([3, 6]); x.lineDashOffset = -clock * 8
      x.strokeStyle = C[b.side]; x.globalAlpha = off ? .08 : ui.sel === b.id || ui.hover === b.id ? .8 : .24; x.stroke(); if (!off && ui.sel === b.id) { x.globalAlpha = .06; x.fillStyle = C[b.side]; x.fill() } x.setLineDash([]); x.globalAlpha = 1
    }
    effects(g, dt, small)
    // aim line
    const T = g.bases.find(b => b.id === ui.hover)
    if (T && ui.arm === 'fpv' && T.side !== ui.side && T.hp > 0) { const a = sx(T.x), b = sy(T.y), q = 30 + Math.sin(clock * 7) * 4; x.strokeStyle = C.gold; x.lineWidth = 2; for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(a, b, q, i * 1.571 + clock, i * 1.571 + clock + .8); x.stroke() } x.lineWidth = 1 }
    if (T && ui.arm !== 'fpv' && T.side !== ui.side && T.hp > 0) { const S = g.bases.find(b => b.id === ui.sel && b.side === ui.side && b.hp > 0) || g.live(ui.side).sort((a, b) => Math.hypot(a.x - T.x, a.y - T.y) - Math.hypot(b.x - T.x, b.y - T.y))[0]
      if (S) { x.beginPath(); x.moveTo(sx(S.x), sy(S.y)); x.lineTo(sx(T.x), sy(T.y)); x.strokeStyle = C.gold; x.setLineDash([6, 6]); x.lineDashOffset = -clock * 40; x.stroke(); x.setLineDash([]) } }
    for (const r of g.rigs) rig(g, r, ui, small)
    for (const b of g.bases) site(g, b, ui, small)
    edges(g, ui)
    for (const o of clouds) { o.x += o.v * dt; if (o.x > 1500) o.x = -1500; const q = o.r * 2 * k; x.globalAlpha = .2; x.drawImage(cloud, sx(o.x) - q, sy(o.y) - q * .6, q * 2, q * 1.2) } x.globalAlpha = 1
    if (g.crate) { const c = g.crate, a = sx(c.x), b = sy(c.y) + Math.sin(clock * 3) * 2, left = 1 - (g.t - c.t) / 14; pic('crate', a, b, 34); x.beginPath(); x.arc(a, b, 21, -1.57, -1.57 + 6.283 * left); x.strokeStyle = C.gold; x.lineWidth = 2; x.stroke(); x.lineWidth = 1; label('$' + c.v, a, b + 37, C.gold, 14) }
  }
  const label = (s, a, b, col, z) => { x.font = `400 ${z}px ${F}`; x.textAlign = 'center'; x.lineWidth = 4; x.strokeStyle = '#06101ccc'; x.lineJoin = 'round'; x.strokeText(s, a, b); x.fillStyle = col; x.fillText(s, a, b); x.lineWidth = 1 }
  function site(g, b, ui, small) {
    const a = sx(b.x), y = sy(b.y), rich = k / kFit > (small ? 2.4 : 1.5), r = (b.hq ? 17 : 12) * (small ? .8 : 1) * (rich ? 1.25 : 1), col = C[b.side], dead = b.hp <= 0, hot = g.t - b.hit < .25
    if (ui.sel === b.id || ui.hover === b.id) { x.beginPath(); x.arc(a, y, r + 8, 0, 7); x.strokeStyle = ui.sel === b.id ? C.ink : C.gold; x.stroke() }
    x.beginPath(); x.arc(a, y, r, 0, 7); x.fillStyle = hot ? '#fff' : dead ? '#141b25' : '#0a1524'; x.fill(); x.lineWidth = small ? 3 : 4; x.strokeStyle = dead ? '#46566a' : '#22364f'; x.stroke()
    if (!dead) { x.beginPath(); x.arc(a, y, r, -1.5708, -1.5708 + 6.2832 * b.hp / b.max); x.strokeStyle = col; x.stroke() } x.lineWidth = 1
    x.fillStyle = x.strokeStyle = dead ? '#6d7f95' : col
    if (dead) { x.lineWidth = 2; x.beginPath(); x.moveTo(a - 5, y - 5); x.lineTo(a + 5, y + 5); x.moveTo(a + 5, y - 5); x.lineTo(a - 5, y + 5); x.stroke(); x.lineWidth = 1 }
    else if (b.hq) star(a, y, r * .58); else b.build.length ? b.build.forEach((m, i) => { const n = b.build.length; x.fillStyle = m.kind === 'sam' ? C.gold : m.kind === 'cash' ? '#7dffb0' : col; x.fillRect(a - n * 3 + i * 6 + .5, y - 3, 5, 6) }) : (x.globalAlpha = .5, x.fillRect(a - 4, y - .5, 8, 1), x.globalAlpha = 1)
    if (!dead && b.hp < b.max * .35 && !calm && Math.random() < .2) P.push({ x: b.x, y: b.y, vx: 6 + Math.random() * 6, vy: -16 - Math.random() * 10, t: 0, d: 1.4, col: '#8b9aab', s: 3 })
    if (rich && !dead) b.build.forEach((m, i) => { const n = b.build.length, z = 40, px = a + (i - (n - 1) / 2) * z, py = y - r - 25; x.fillStyle = '#07101bcc'; x.beginPath(); x.roundRect(px - z / 2 + 2, py - z / 2 + 2, z - 4, z - 4, 6); x.fill(); pic(m.kind === 'cash' ? 'cash_' + b.side : BICON[m.kind], px, py, z - 6) })
    label(b.name, a, y + r + (small ? 14 : 18), dead ? '#6d7f95' : b.hq ? col : C.ink, small ? 13 : b.hq ? 18 : 16)
  }
  function rig(g, r, ui, small) {
    const a = sx(r.x), b = sy(r.y), z = (small ? 34 : 46) * Math.min(1.5, Math.max(1, k / kFit * .8)), col = r.side ? C[r.side] : '#c3d1e0', hot = ui.hover === r.id
    x.beginPath(); x.ellipse(a, b + z * .32, z * .5, z * .2, 0, 0, 7); x.fillStyle = r.side ? col + '44' : '#c3d1e022'; x.fill(); x.strokeStyle = hot ? C.gold : col; x.lineWidth = hot || r.side ? 2 : 1; x.stroke()
    if (r.side) { x.beginPath(); x.ellipse(a, b + z * .32, z * (.5 + (clock * .5 % 1) * .3), z * (.2 + (clock * .5 % 1) * .12), 0, 0, 7); x.globalAlpha = 1 - clock * .5 % 1; x.stroke(); x.globalAlpha = 1 } x.lineWidth = 1
    pic('rig', a, b, z); label(r.name, a, b + z * .5 + 16, col, small ? 13 : 15)
    if (r.side && r.hp < r.max) { x.fillStyle = '#13233a'; x.fillRect(a - 16, b + z * .5 + 21, 32, 3); x.fillStyle = col; x.fillRect(a - 16, b + z * .5 + 21, 32 * r.hp / r.max, 3) }
    if (g.oil > 0 && r.side) label('x3', a + z * .5, b - z * .3, C.gold, 18)
  }
  // arrows for enemy tracks outside the window
  function edges(g, ui) {
    const n = {}; for (const q of g.shots) { if (q.side === ui.side || q.wait > 0) continue; const a = sx(q.x), b = sy(q.y); if (a > 0 && a < W && b > 60 && b < H - 90) continue; const px = Math.min(W - 24, Math.max(24, a)), py = Math.min(H - 150, Math.max(90, b)), key = Math.round(px / 60) + '_' + Math.round(py / 60); (n[key] ||= { px, py, a: Math.atan2(b - py, a - px), n: 0 }).n++ }
    for (const e of Object.values(n)) { x.save(); x.translate(e.px, e.py); x.rotate(e.a); x.fillStyle = C[ui.side === 'us' ? 'cu' : 'us']; x.beginPath(); x.moveTo(13, 0); x.lineTo(-7, 9); x.lineTo(-7, -9); x.fill(); x.restore(); label(e.n, e.px - Math.cos(e.a) * 20, e.py - Math.sin(e.a) * 20 + 5, C.ink, 16) }
  }
  const star = (a, y, r) => { x.beginPath(); for (let i = 0; i < 10; i++) { const q = i * .6283 - 1.5708, m = i % 2 ? r * .42 : r; x[i ? 'lineTo' : 'moveTo'](a + Math.cos(q) * m, y + Math.sin(q) * m) } x.closePath(); x.fill() }

  function effects(g, dt, small) {
    if (g.storm) { const o = g.storm, a = sx(o.x), b = sy(o.y), r = o.r * k; x.save(); x.translate(a, b); const gr = x.createRadialGradient(0, 0, r * .1, 0, 0, r); gr.addColorStop(0, '#06101c00'); gr.addColorStop(.18, '#cfe6ff4d'); gr.addColorStop(1, '#cfe6ff00'); x.fillStyle = gr; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); x.rotate(-clock * 1.4); x.strokeStyle = '#e3f1ff'; x.lineCap = 'round'
      for (let i = 0; i < 5; i++) { x.rotate(1.2566); x.beginPath(); for (let j = 0; j < 22; j++) { const q = j * .11, m = r * (.13 + j * .036); x[j ? 'lineTo' : 'moveTo'](Math.cos(q) * m, Math.sin(q) * m) } x.globalAlpha = .42; x.lineWidth = Math.max(2, r * .07); x.stroke() } x.restore(); label('Hurricane ' + o.name, a, b + r * .75 + 14, '#dcebfa', small ? 14 : 16) }
    // tracks
    const seen = new Set()
    for (const q of g.shots) {
      if (q.wait > 0) continue; seen.add(q.id); let t = trails.get(q.id); if (!t) trails.set(q.id, t = [])
      t.push(q.x, q.y); const max = ({ drone: 26, cruise: 56, hyper: 90, heli: 16, ace: 50 }[q.w] || 40); if (t.length > max) t.splice(0, t.length - max)
      x.strokeStyle = q.w === 'ace' ? C.gold : C[q.side]; x.lineWidth = q.w === 'hyper' ? 2.5 : 1.4; const seg = Math.max(2, Math.floor(t.length / 12) * 2)
      for (let i = 0; i + seg < t.length; i += seg) { x.globalAlpha = .1 + .7 * i / t.length; x.beginPath(); x.moveTo(sx(t[i]), sy(t[i + 1])); x.lineTo(sx(t[i + seg]), sy(t[i + seg + 1])); x.stroke() }
      x.globalAlpha = 1; x.lineWidth = 1; const z = ({ drone: 22, cruise: 29, hyper: 33, heli: 34, ace: 26 }[q.w] || 28) * (small ? .85 : 1) * Math.min(1.5, Math.max(1, k / kFit * .75))
      if (q.w === 'ace') { x.strokeStyle = C.gold; x.lineWidth = 2; const u = clock * 1.6 % 1; x.beginPath(); x.arc(sx(q.x), sy(q.y), 15, 0, 7); x.stroke(); x.globalAlpha = 1 - u; x.beginPath(); x.arc(sx(q.x), sy(q.y), 15 + u * 16, 0, 7); x.stroke(); x.globalAlpha = 1; x.lineWidth = 1 }
      x.save(); pic({ ace: 'drone_top', sea: 'usv_top', rod: 'buster_top' }[q.w] || q.w + '_top', sx(q.x), sy(q.y), z, q.a + 1.5708, q.side); x.restore()
    }
    for (const id of trails.keys()) if (!seen.has(id)) trails.delete(id)
    x.strokeStyle = x.fillStyle = C.gold
    for (const d of g.defs) { x.globalAlpha = .5; x.beginPath(); x.moveTo(sx(d.x - Math.cos(d.a || 0) * 16), sy(d.y - Math.sin(d.a || 0) * 16)); x.lineTo(sx(d.x), sy(d.y)); x.stroke(); x.globalAlpha = 1; x.beginPath(); x.arc(sx(d.x), sy(d.y), d.manual ? 3 : 1.8, 0, 7); x.fill() }
    for (const p of P) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .97; p.vy *= .97; if (p.t < p.d) { x.globalAlpha = 1 - p.t / p.d; x.fillStyle = p.col; x.fillRect(sx(p.x), sy(p.y), p.s, p.s) } }
    for (const f of fx) { f.t += dt; const u = f.t / f.d; if (u >= 1) continue; x.globalAlpha = 1 - u; const a = sx(f.x), b = sy(f.y), r = Math.max(4, f.r * k * 1.3)
      if (f.k === 'ring') { x.strokeStyle = f.col; x.lineWidth = 2; x.beginPath(); x.arc(a, b, r * (.3 + u), 0, 7); x.stroke(); x.lineWidth = 1 }
      else if (f.k === 'flash') { const gr = x.createRadialGradient(a, b, 0, a, b, r); gr.addColorStop(0, '#fff'); gr.addColorStop(.35, f.col); gr.addColorStop(1, '#0000'); x.fillStyle = gr; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill() }
      else label(f.s, a, b - u * 26, f.col, 18) }
    x.globalAlpha = 1
    for (const a of [P, fx]) { let j = 0; for (const o of a) if (o.t < o.d) a[j++] = o; a.length = j }
  }

  // menu: the live battle runs behind a title set across the strait
  function menu() {
    const w = Math.min(W * .94, 1180), t = 'CUBA COMMAND'
    x.font = `900 100px ${BIG}`; const z = Math.min(100 * w / x.measureText(t).width, (H - ins.b) * .46); x.font = `900 ${z}px ${BIG}`; x.textAlign = 'left'
    const full = x.measureText(t).width, cw = x.measureText('CUBA ').width, a = (W - full) / 2, b = ins.t + z * .82
    x.fillStyle = '#ff5a4f'; x.fillText('CUBA', a, b); x.fillStyle = '#f2f6fb'; x.fillText('COMMAND', a + cw, b)
  }

  return { size, pan, zoom, goto, float: text, boom, get zoomed() { return k > kFit * 1.08 }, get kFit() { return kFit }, draw, event, C, star, path, sx, sy, at: (wx, wy) => [sx(wx), sy(wy)], get k() { return k }, reset() { fx.length = P.length = 0; trails.clear() }, base, get dpr() { return D } }
}
