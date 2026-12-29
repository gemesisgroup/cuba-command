// CUBA COMMAND: pure game engine. No DOM, seeded, runs in node for balance tests.
import { NEWS, CALLS, PERKS, ORDERS } from './content.js'
const K = 101.7, RAD = Math.PI / 180
const merc = lat => Math.log(Math.tan(Math.PI / 4 + lat * RAD / 2)) / RAD
export const project = (lon, lat) => [(lon + 80) * K, -(merc(lat) - merc(24)) * K]

export const MATCH = 540 // seconds until ceasefire
// pw: power a level-1 building gives (+) or needs (-)
export const BUILD = {
  cash:  { cost: 150, pw: -1 },
  power: { cost: 160, pw: 7 },
  oil:   { cost: 180, pw: -1 },
  drone: { cost: 200, pw: -2 },
  cruise:{ cost: 330, pw: -3 },
  hyper: { cost: 600, pw: -4 },
  dock:  { cost: 300, pw: -2 },
  sam:   { cost: 240, pw: -1 },
  jammer:{ cost: 220, pw: -2 },
  bunker:{ cost: 170, pw: 0 },
}
// from: which plant makes it, lv: the plant level that unlocks it, fuel: burned at launch
export const WEAPON = {
  drone:  { dmg: 9,  speed: 30,  time: 4.2, cost: 14,  cap: 60, samHit: .82, from: 'drone', lv: 1, fuel: 1 },
  decoy:  { dmg: 0,  speed: 33,  time: 3,   cost: 6,   cap: 30, samHit: .95, from: 'drone', lv: 2, fuel: 1 },
  cruise: { dmg: 30, speed: 52,  time: 9,   cost: 45,  cap: 24, samHit: .6,  from: 'cruise', lv: 1, fuel: 5 },
  emp:    { dmg: 8,  speed: 56,  time: 17,  cost: 70,  cap: 8,  samHit: .5,  from: 'cruise', lv: 2, fuel: 6 },
  sea:    { dmg: 36, speed: 21,  time: 11,  cost: 50,  cap: 16, samHit: 0,   from: 'dock', lv: 1, fuel: 5 },
  hyper:  { dmg: 78, speed: 120, time: 21,  cost: 130, cap: 9,  samHit: .26, from: 'hyper', lv: 1, fuel: 14 },
  buster: { dmg: 48, speed: 60,  time: 20,  cost: 110, cap: 8,  samHit: .42, from: 'hyper', lv: 2, fuel: 11 },
}
export const LV = [0, 1, 1.75, 2.7], MAXLV = 3, OUT = 14, SET = 3, SETBONUS = 1.4
export const DEFCON = [[0, 4, 'Standoff'], [80, 3, 'Blockade'], [190, 2, 'Open war'], [340, 1, 'Last hour']], SUPER_AT = 190
// boats go around the land: a control point for every harbor they can reach
const SEA = { Havana: [-82.1, 23.9], 'Holguín': [-77.4, 23.2], Baracoa: [-76, 23], Miami: [-79.7, 24.4], 'Key West': [-81.7, 24], 'Palm Beach': [-79.3, 25], Canaveral: [-78.9, 26], Jacksonville: [-78.6, 28], 'Fort Myers': [-83.6, 25], Tampa: [-84.6, 25.6] }, FLEET = { us: [-81.2, 24.35], cu: [-81.9, 23.45] }
// tracks that are not bought from a plant
const UNIT = { ...WEAPON, heli: { dmg: 0, speed: 40, samHit: .8 }, ace: { dmg: 26, speed: 40, samHit: 0 }, rod: { dmg: 34, speed: 330, samHit: 0 } }
export const RAID = 5, GUN_CD = 24, SAM_RANGE = 105, INTERCEPT_MAX = 5, HELI_COST = 90, SORTIE_DRONES = 3, SORTIE_CD = 26
export const RIGS = [['Deep Gulf', -88.6, 27.3], ['West Shelf', -85.6, 25.3], ['Strait One', -84.6, 23.75], ['Old Bahama', -78.35, 23.55], ['South Basin', -80.6, 20.6]]
export const SIDES = {
  us: { dmg: 1.3, cost: 1.02, rate: 1.05, base: 350,
    names: { cash: 'Money printer', power: 'Power station', oil: 'Refinery', drone: 'Drone plant', cruise: 'Missile plant', hyper: 'Hypersonic lab', dock: 'Navy yard', sam: 'Air defense', jammer: 'Jammer', bunker: 'Bunker' },
    specials: { a: { name: 'Carrier strike', cd: 75 }, b: { name: 'Cyber op', cd: 60 }, c: { name: 'Rods from orbit', cd: 105, aim: true } } },
  cu: { dmg: 1, cost: .94, rate: 1.08, base: 335,
    names: { cash: 'Cigar factory', power: 'Old power plant', oil: 'Refinery', drone: 'Drone garage', cruise: 'Missile plant', hyper: 'Hypersonic lab', dock: 'Fishing port', sam: 'Air defense', jammer: 'Jammer', bunker: 'Bunker' },
    specials: { a: { name: 'Mosquito fleet', cd: 75 }, b: { name: 'Lights out', cd: 60 }, c: { name: 'Cricket cannon', cd: 105 } } },
}
const SITES = [
  ['us', 'Miami', -80.32, 25.82, 1], ['us', 'Key West', -81.72, 24.6], ['us', 'Fort Myers', -81.85, 26.6],
  ['us', 'Tampa', -82.42, 27.95], ['us', 'Canaveral', -80.72, 28.45], ['us', 'Palm Beach', -80.2, 26.95],
  ['us', 'Jacksonville', -81.75, 30.3], ['us', 'New Orleans', -90.05, 29.95],
  ['cu', 'Havana', -82.3, 23.02, 1], ['cu', 'Pinar del Río', -83.72, 22.4], ['cu', 'Santa Clara', -79.96, 22.45],
  ['cu', 'Camagüey', -77.92, 21.38], ['cu', 'Holguín', -76.26, 20.85], ['cu', 'Santiago', -75.95, 20.12],
  ['cu', 'Isla Juventud', -82.82, 21.72], ['cu', 'Baracoa', -74.55, 20.28],
]
const LEVEL = { // think interval, manual-intercept chance per second, income factor, salvo patience
  easy:   { think: 3, reflex: .12, income: .8, open: 40, ace: 70 },
  normal: { think: 1.6, reflex: .33, income: 1, open: 24, ace: 44 },
  hard:   { think: .9, reflex: .8, income: 1.4, open: 14, ace: 26 },
}
const STORMS = ['Rugpull', 'Paperhands', 'Exit Liquidity', 'Karen']
export const other = s => s === 'us' ? 'cu' : 'us'
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)

export function createGame({ seed = 1, ai = { cu: 'normal' } } = {}) {
  let s = seed >>> 0 || 1
  const rnd = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
  const pick = a => a[Math.floor(rnd() * a.length)]
  let id = 1
  const g = { t: 0, over: null, events: [], shots: [], defs: [], storm: null, crate: null, stormAt: 95 + rnd() * 30, crateAt: 24, sides: {}, bases: [], rigs: [], wire: null, call: null, defcon: 4, wireAt: 34, truce: 0, oil: 0 }
  const ev = (type, d = {}) => g.events.push({ type, t: g.t, ...d })
  for (const [side, name, lon, lat, hq] of SITES) {
    const [x, y] = project(lon, lat), max = hq ? 860 : SIDES[side].base
    g.bases.push({ id: id++, side, name, hq: !!hq, x, y, hp: max, max, lv: 1, slots: hq ? 5 : 3, port: !!SEA[name], out: 0, build: [], cd: 0, hit: -9 })
  }
  for (const [name, lon, lat] of RIGS) { const [x, y] = project(lon, lat); g.rigs.push({ id: id++, rig: true, side: null, name, x, y, hp: 60, max: 60, hit: -9 }) }
  for (const k of ['us', 'cu']) {
    g.sides[k] = { up: {}, mods: [], xp: 0, level: 0, draft: null, sortie: 12, gun: 0, aceT: 0, money: 460, fuel: 45, did: {}, order: null, orders: 0, stock: { drone: 6, decoy: 0, cruise: 1, emp: 0, sea: 0, hyper: 0, buster: 0 }, prog: { drone: 0, decoy: 0, cruise: 0, emp: 0, sea: 0, hyper: 0, buster: 0 }, paused: {}, ammo: INTERCEPT_MAX,
      ammoT: 0, cd: { a: 40, b: 30, c: 0 }, dark: 0, jam: 0, stats: { launched: 0, hits: 0, shot: 0, lost: 0, built: 0, dmg: 0 }, ai: ai[k] || null, think: 1 + rnd() * 2 }
    const hq = g.bases.find(b => b.side === k && b.hq)
    for (const b of ['cash', 'power', 'drone', 'sam']) hq.build.push({ kind: b, lv: 1, cd: 0 })
  }
  const live = side => g.bases.filter(b => b.side === side && b.hp > 0)
  const count = (side, kind) => live(side).reduce((n, b) => n + b.build.filter(x => x.kind === kind).length, 0)
  const up = (side, k) => g.sides[side].up[k] || 0
  const mod = (side, k) => g.sides[side].mods.reduce((n, m) => n * (m[k] || 1), 1)
  const rigs = side => g.rigs.filter(r => r.side === side)
  g.up = up; g.ammoMax = side => INTERCEPT_MAX + Math.round(up(side, 'reload') * 3); g.samRange = side => SAM_RANGE * (1 + up(side, 'range'))
  g.rigPay = side => 2.2 * (1 + up(side, 'oil')) * (g.oil > 0 ? 3 : 1)
  g.need = side => 130 + g.sides[side].level * 95
  // three of a kind in one city work 40% better together
  const same = (b, kind) => b.build.filter(x => x.kind === kind).length
  const worth = (b, m) => LV[m.lv] * (same(b, m.kind) >= SET ? SETBONUS : 1) * (b.hp < b.max * .35 ? .5 : 1)
  const power = (side, kind, lv = 1) => live(side).reduce((n, b) => b.out > 0 ? n : n + b.build.reduce((s, m) => s + (m.kind === kind && m.lv >= lv ? worth(b, m) : 0), 0), 0)
  g.grid = side => { let need = 0, make = 5; for (const b of live(side)) for (const m of b.build) { const w = BUILD[m.kind].pw; if (w > 0) { if (b.out <= 0) make += w * worth(b, m) } else need -= w * m.lv } make *= (1 + up(side, 'grid')) * mod(side, 'grid'); return { need, make: Math.round(make), k: need ? Math.max(.25, Math.min(1, make / need)) : 1 } }
  g.fuelCap = side => 120 + 70 * count(side, 'oil')
  g.fuelRate = side => (.45 + power(side, 'oil') * 1.1 * g.grid(side).k + rigs(side).length * .45 * (g.oil > 0 ? 2 : 1)) * (1 + up(side, 'fuel'))
  g.set = same
  g.live = live; g.count = count
  const off = side => SIDES[side].cost * (1 - Math.min(.4, up(side, 'build')))
  g.price = (side, kind) => Math.round(BUILD[kind].cost * off(side) * (1 + (kind === 'cash' ? .2 : .08) * count(side, kind)) / 5) * 5
  g.upPrice = (side, m) => Math.round(BUILD[m.kind].cost * off(side) * [0, .85, 1.5][m.lv] / 5) * 5
  g.cityPrice = b => Math.round([0, 240, 520][b.lv] * off(b.side) * (b.hq ? 1.3 : 1) / 5) * 5
  g.unitCost = (side, w) => Math.round(WEAPON[w].cost * SIDES[side].cost)
  g.income = side => (4 + live(side).reduce((n, b) => n + b.lv * .55, 0) + 4.6 * power(side, 'cash') * g.grid(side).k + rigs(side).length * g.rigPay(side)) * (1 + up(side, 'income')) * mod(side, 'income') * (g.sides[side].ai ? LEVEL[g.sides[side].ai].income : 1)
  g.heat = () => 1 + Math.max(0, g.t - 60) / 75 // the longer the war, the harder everything hits
  g.armor = side => .085 * (live(side).length - 1)
  g.integrity = side => { const b = g.bases.filter(b => b.side === side); return b.reduce((n, x) => n + Math.max(0, x.hp), 0) / b.reduce((n, x) => n + x.max, 0) }
  g.repairCost = b => b.hp <= 0 ? 380 + Math.round(g.t) : Math.round(150 * SIDES[b.side].cost)

  const shoot = (side, w, from, to, delay = 0, tag) => {
    const d = Math.hypot(from.x - to.x, from.y - to.y), bend = (rnd() - .5) * (w === 'hyper' ? .5 : w === 'cruise' ? .45 : .6) * d
    const nx = -(to.y - from.y) / (d || 1), ny = (to.x - from.x) / (d || 1)
    const c = w === 'sea' && project(...SEA[to.name])
    return void g.shots.push({ id: id++, side, w, x: from.x, y: from.y, x0: from.x, y0: from.y, to: to.id, x1: to.x + (rnd() - .5) * 9, y1: to.y + (rnd() - .5) * 9,
      cx: c ? c[0] + (rnd() - .5) * 26 : (from.x + to.x) / 2 + nx * bend, cy: c ? c[1] + (rnd() - .5) * 18 : (from.y + to.y) / 2 + ny * bend, p: 0, len: Math.hypot(d, bend * .7) + 1, wait: delay, a: 0, tag, dead: false, claimed: 0 })
  }
  const defend = (side, from, shot, hit, manual) => {
    shot.claimed++
    g.defs.push({ id: id++, side, x: from.x, y: from.y, x0: from.x, y0: from.y, shot: shot.id, hit, manual, life: 0 })
    ev('sam', { x: from.x, y: from.y, side, manual })
  }

  // --- player and AI use the same commands ---
  g.cmd = {
    build(side, bid, kind) {
      const b = g.bases.find(b => b.id === bid), S = g.sides[side], c = BUILD[kind] && g.price(side, kind)
      if (g.over || !b || !c || b.side !== side || b.hp <= 0 || b.build.length >= b.slots) return 'No free slot'
      if (S.money < c) return 'Not enough cash'
      S.money -= c; S.stats.built++; b.build.push({ kind, lv: 1, cd: 0 }); did(side, 'build:' + kind); did(side, 'built'); ev('build', { side, base: b, kind }); return null
    },
    upgrade(side, bid, i) {
      const b = g.bases.find(b => b.id === bid), m = b?.build[i], S = g.sides[side]
      if (g.over || !m || b.side !== side || b.hp <= 0) return 'Nothing there'
      if (m.lv >= MAXLV) return 'Already at top level'
      const c = g.upPrice(side, m); if (S.money < c) return 'Not enough cash'
      S.money -= c; m.lv++; did(side, 'up'); ev('upgrade', { side, base: b, kind: m.kind, lv: m.lv }); return null
    },
    city(side, bid) {
      const b = g.bases.find(b => b.id === bid), S = g.sides[side]
      if (g.over || !b || b.side !== side || b.hp <= 0) return 'Nothing there'
      if (b.lv >= MAXLV) return 'Already at top level'
      const c = g.cityPrice(b); if (S.money < c) return 'Not enough cash'
      S.money -= c; b.lv++; b.slots += 2; const add = b.max * .18; b.max += add; b.hp += add; did(side, 'city'); ev('city', { side, base: b }); return null
    },
    scrap(side, bid, i) {
      const b = g.bases.find(b => b.id === bid)
      if (g.over || !b || b.side !== side || !b.build[i]) return 'Nothing there'
      g.sides[side].money += Math.round(BUILD[b.build[i].kind].cost * .4); b.build.splice(i, 1); return null
    },
    repair(side, bid) {
      const b = g.bases.find(b => b.id === bid), S = g.sides[side]
      if (g.over || !b || b.side !== side || b.hp >= b.max) return 'Already at full strength'
      const c = g.repairCost(b); if (S.money < c) return 'Not enough cash'
      S.money -= c; const was = b.hp <= 0; b.hp = was ? b.max * .45 : Math.min(b.max, b.hp + b.max * .3)
      ev(was ? 'rebuilt' : 'repair', { side, base: b }); return null
    },
    launch(side, w, bid, n = 1, fromId) {
      const T = g.bases.find(b => b.id === bid) || g.rigs.find(b => b.id === bid), S = g.sides[side]
      if (g.over || !T || T.side === side || !T.side) return 'Pick an enemy target'
      if (g.truce > 0) return 'Domino final is on. Nobody launches'
      if (T.hp <= 0) return 'Already knocked out'
      if (w === 'sea' && !T.port) return `${T.name} has no harbor on this coast`
      if (S.stock[w] < 1) return 'None in stock'
      n = Math.min(n, S.stock[w], Math.floor(S.fuel / WEAPON[w].fuel)); if (n < 1) return 'Out of fuel. Take oil rigs or build a refinery'
      let from = live(side).sort((a, b) => dist(a, T) - dist(b, T)); const chosen = from.find(b => b.id === fromId)
      from = chosen ? [chosen] : from.slice(0, n > 5 ? 3 : n > 1 ? 2 : 1)
      if (!from.length) return 'No base to launch from'
      if (w === 'sea') { const [x, y] = project(...FLEET[side]); from = [{ x, y }] }
      for (let i = 0; i < n; i++) shoot(side, w, w === 'sea' ? { x: from[0].x + (rnd() - .5) * 34, y: from[0].y + (rnd() - .5) * 8 } : from[i % from.length], T, i * (w === 'drone' || w === 'decoy' ? .16 : .3))
      S.stock[w] -= n; S.fuel -= n * WEAPON[w].fuel; did(side, 'fire:' + w, n); S.stats.launched += n; ev('launch', { side, w, n, base: T, x: from[0].x, y: from[0].y }); return null
    },
    intercept(side, sid) {
      const S = g.sides[side], q = g.shots.find(x => x.id === sid && !x.dead)
      if (g.over || !q || q.side === side || q.w === 'rod') return 'Lost the track'
      if (S.ammo < 1) return 'Interceptors reloading'
      const from = live(side).sort((a, b) => dist(a, q) - dist(b, q))[0]; if (!from) return 'No base'
      S.ammo--; defend(side, from, q, true, true); return null
    },
    crate(side) {
      if (g.over || !g.crate) return 'Gone'
      const v = g.crate.v; g.sides[side].money += v; ev('crate', { side, v, x: g.crate.x, y: g.crate.y }); g.crate = null; return null
    },
    heli(side, rid) {
      const T = g.rigs.find(b => b.id === rid), S = g.sides[side]
      if (g.over || !T || T.side === side) return 'Already yours'
      if (g.shots.some(q => q.w === 'heli' && q.side === side && q.to === rid)) return 'Squad already on the way'
      if (S.money < HELI_COST) return `A squad costs $${HELI_COST}`
      const from = live(side).sort((a, b) => dist(a, T) - dist(b, T))[0]; if (!from) return 'No base'
      S.money -= HELI_COST; shoot(side, 'heli', from, T); ev('heli', { side, rig: T }); return null
    },
    // piloted strike: the page flies it, the engine only applies what was really hit
    sortie(side, bid) {
      const T = g.bases.find(b => b.id === bid), S = g.sides[side]
      if (g.over || !T || T.side === side || T.hp <= 0) return 'Pick a live enemy base'
      if (S.sortie > 0) return `Pilots ready in ${Math.ceil(S.sortie)} s`
      if (S.stock.drone < SORTIE_DRONES) return `Needs ${SORTIE_DRONES} drones`
      S.stock.drone -= SORTIE_DRONES; S.stats.launched += SORTIE_DRONES; S.sortie = SORTIE_CD / (1 + up(side, 'pilot') * .5); did(side, 'pilot'); return null
    },
    strike(side, bid, what) {
      const T = g.bases.find(b => b.id === bid); if (g.over || !T || T.side === side || T.hp <= 0) return 0
      let d = { command: 95, fuel: 62, radar: 30 }[what.kind] ?? 42
      if (what.kind === 'radar') g.sides[T.side].jam = Math.max(g.sides[T.side].jam, 9)
      const i = T.build.findIndex(b => b.kind === what.kind); if (i >= 0) T.build.splice(i, 1); if (what.kind === 'power') blackout(T, side, 10)
      return hurt(T, d * (1 + up(side, 'pilot')) * 1.15, side)
    },
    // manned gun: the page takes a salvo out of the air, the player shoots, the engine applies what got through
    man(side, bid) {
      const T = g.bases.find(b => b.id === bid), S = g.sides[side]; if (g.over || !T || T.side !== side || T.hp <= 0 || S.gun > 0) return null
      const got = g.shots.filter(q => q.to === bid && q.side !== side && !q.dead && !['heli', 'sea', 'rod'].includes(q.w)); if (got.length < RAID) return null
      for (const q of got) q.dead = true; g.shots = g.shots.filter(q => !q.dead); S.gun = GUN_CD; did(side, 'gun'); return got.slice(0, 40).map(q => ({ decoy: 'drone', emp: 'cruise', buster: 'cruise' })[q.w] || q.w)
    },
    manned(side, bid, killed, leaked) {
      const T = g.bases.find(b => b.id === bid), E = other(side); g.sides[side].stats.shot += killed.length; g.sides[side].money += killed.length * 7; gain(side, killed.length * 6)
      for (const w of leaked) if (T.hp > 0 && !g.over) { if (w === 'ace' && T.build.length) T.build.pop(); hurt(T, UNIT[w].dmg, E) }
    },
    perk(side, i) {
      const S = g.sides[side], c = S.draft?.[i]; if (!c) return 'No card'
      const p = PERKS[c.id]; S.up[p.k] = (S.up[p.k] || 0) + p.n * (c.gold ? 2 : 1); S.draft = null; if (p.k === 'reload') S.ammo = g.ammoMax(side); ev('perk', { side, id: c.id, gold: c.gold }); return null
    },
    answer(side, yes) {
      const c = g.call; if (!c || c.side !== side) return 'Too late'
      const o = (yes ? c.a : c.b)[1], S = g.sides[side]
      if (o.cash < 0 && S.money < -o.cash) return 'Not enough cash'
      g.call = null
      let note = ''
      if (o.cash) S.money += o.cash
      if (o.stock) S.stock[o.stock[0]] += o.stock[1]
      if (o.fuel) S.fuel = Math.max(0, Math.min(g.fuelCap(side), S.fuel + o.fuel))
      if (o.jam) S.jam = o.jam
      if (o.foeJam) g.sides[other(side)].jam = o.foeJam
      if (o.mod) S.mods.push({ ...o.mod })
      if (o.hq) { const h = g.bases.find(b => b.side === side && b.hq); h.hp = Math.max(1, h.hp - h.max * o.hq) }
      if (o.flip) { const w = rnd() < .5; S.money = Math.max(0, S.money + (w ? o.flip[0] : -o.flip[1])); note = w ? `Heads. +$${o.flip[0]}` : `Tails. -$${o.flip[1]}` }
      ev('answer', { side, yes, note }); return null
    },
    special(side, k, bid) {
      const S = g.sides[side], E = other(side)
      if (g.truce > 0) return 'Domino final is on'
      if (g.over || S.cd[k] > 0) return 'Not ready yet'
      if (k === 'c') {
        if (g.t < SUPER_AT) return 'Unlocks at DEFCON 2'
        if (side === 'us') {
          const T = g.bases.find(b => b.id === bid && b.side === E && b.hp > 0) || live(E).sort((a, b) => a.hq - b.hq || b.build.length - a.build.length)[0]; if (!T) return 'No target'
          for (let i = 0; i < 4; i++) shoot(side, 'rod', { x: T.x + 60, y: T.y - 420 }, T, 1.1 + i * .55); ev('special', { side, k, base: T })
        } else { for (const b of live(E)) blackout(b, side, 11, true); for (const q of g.shots) if (q.side === E && rnd() < .6) { q.dead = true; ev('zap', { x: q.x, y: q.y }) } ev('special', { side, k }) }
        did(side, 'super'); S.cd.c = SIDES[side].specials.c.cd / (1 + up(side, 'cd')); return null
      }
      if (k === 'a') {
        const T = live(E).sort((a, b) => a.hp / a.max - b.hp / b.max)[0]; if (!T) return 'No target'
        const [x, y] = side === 'us' ? project(-78.6, 24.15) : project(-80.35, 24.05)
        const n = side === 'us' ? 7 : 14, w = side === 'us' ? 'cruise' : 'drone'
        for (let i = 0; i < n; i++) shoot(side, w, { x: x + (rnd() - .5) * 26, y: y + (rnd() - .5) * 14 }, T, i * .2, 'sea')
        ev('special', { side, k, x, y, base: T })
      } else if (side === 'us') { g.sides[E].jam = 11; ev('special', { side, k }) }
      else { S.dark = 11; ev('special', { side, k }) }
      S.cd[k] = SIDES[side].specials[k].cd / (1 + up(side, 'cd')); return null
    },
    pause(side, w) { g.sides[side].paused[w] = !g.sides[side].paused[w]; return null },
  }

  // HQ orders: small goals for the player, each one pays out
  function did(side, k, n = 1) { const S = g.sides[side], o = S.order; S.did[k] = (S.did[k] || 0) + n; if (S.ai || !o || o.k !== k) return; o.have += n; if (o.have >= o.n) { S.money += o.cash || 0; S.fuel = Math.min(g.fuelCap(side), S.fuel + (o.fuel || 0)); if (o.stock) S.stock[o.stock[0]] += o.stock[1]; S.order = null; S.orderT = 4; S.orders++; ev('order', { side, o }); gain(side, 30) } }
  const deal = side => { const S = g.sides[side], has = w => power(side, WEAPON[w].from, WEAPON[w].lv) > 0, ok = o => (!o.need || has(o.need)) && (!o.at || g.t > o.at) && !(o.once && S.did[o.k]), open = ORDERS.filter(o => ok(o) && o.id !== S.lastOrder), first = open.find(o => o.first); const o = first || pick(open); if (!o) return; S.lastOrder = o.id; S.order = { ...o, have: 0 }; ev('neworder', { side, o }) }
  function blackout(T, side, s, quiet) { T.out = Math.max(T.out, s); T.outMax = T.out; if (!quiet) did(side, 'blackout'); ev('blackout', { base: T, side }) }
  const gain = (side, n) => {
    const S = g.sides[side]; S.xp += n
    if (S.xp >= g.need(side) && !S.draft) {
      S.xp -= g.need(side); S.level++
      const ids = Object.keys(PERKS), out = []; while (out.length < 3) out.push({ id: ids.splice(Math.floor(rnd() * ids.length), 1)[0], gold: rnd() < .2 })
      S.draft = out; if (S.ai) g.cmd.perk(side, Math.floor(rnd() * 3)); else ev('draft', { side })
    }
  }
  const bunker = b => Math.min(.6, b.build.reduce((n, m) => n + (m.kind === 'bunker' ? [0, .2, .32, .45][m.lv] : 0), 0))
  g.bunker = bunker
  const jamAt = T => live(T.side).reduce((n, b) => b.out > 0 || dist(b, T) > 110 ? n : Math.max(n, ...b.build.map(m => m.kind === 'jammer' ? [0, .3, .45, .6][m.lv] : 0)), 0)
  function hurt(T, dmg, side, pierce) {
    const S = g.sides[side], E = T.side
    const d = Math.min(T.hp, dmg * SIDES[side].dmg * mod(side, 'dmg') * g.heat() * (T.hq ? 1 - g.armor(E) : 1) * (E ? 1 - Math.min(.5, up(E, 'armor')) : 1) * (pierce ? 1 : 1 - bunker(T)))
    T.hp -= d; T.hit = g.t; S.stats.hits++; S.stats.dmg += d; gain(side, d * .55)
    if (T.hp <= .01) {
      T.hp = 0; T.build = []; T.out = 0; if (T.lv > 1 && !T.hq) { T.lv = 1; T.slots = 3; T.max = SIDES[E].base } g.sides[E].stats.lost++; did(side, 'fall'); S.money += 160; ev('fall', { base: T, side }); gain(side, 40)
      if (T.hq) end(side, 'hq')
    }
    return d
  }
  const land = q => {
    const T = g.bases.find(b => b.id === q.to) || g.rigs.find(b => b.id === q.to), S = g.sides[q.side]; q.dead = true
    if (q.w === 'heli') {
      if (T.side && T.side !== q.side && T.hp > 34) { T.hp -= 34; T.hit = g.t; return ev('raid', { x: T.x, y: T.y, side: q.side, rig: T }) }
      if (T.side !== q.side) { const was = T.side; T.side = q.side; T.hp = T.max; ev('capture', { side: q.side, rig: T, was }); did(q.side, 'rig'); gain(q.side, 45) }
      return
    }
    if (T?.rig) {
      if (T.side === q.side || !T.side) return ev('boom', { x: q.x, y: q.y, w: q.w, miss: true })
      T.hp -= UNIT[q.w].dmg; T.hit = g.t; ev('boom', { x: q.x, y: q.y, w: q.w, base: T })
      if (T.hp <= 0) { const was = T.side; T.side = null; T.hp = T.max; ev('burn', { side: q.side, rig: T, was }) }
      return
    }
    if (!T || T.hp <= 0) return ev('boom', { x: q.x, y: q.y, w: q.w, miss: true })
    if (g.sides[T.side].dark > 0 && rnd() < .5) { q.x += (rnd() - .5) * 60; q.y += (rnd() - .5) * 44; return ev('boom', { x: q.x, y: q.y, w: q.w, miss: true }) }
    if (['drone', 'decoy', 'cruise', 'emp'].includes(q.w) && rnd() < jamAt(T)) { q.x += (rnd() - .5) * 70; q.y += (rnd() - .5) * 50; return ev('boom', { x: q.x, y: q.y, w: q.w, miss: true, jam: true }) }
    if (q.w === 'sea' && g.sides[T.side].jam <= 0 && T.out <= 0 && rnd() < .3 * Math.min(2, T.build.filter(m => m.kind === 'dock').length)) return ev('boom', { x: q.x, y: q.y, w: q.w, miss: true })
    did(q.side, 'hit:' + q.w); if (q.w === 'decoy') return ev('boom', { x: q.x, y: q.y, w: q.w, miss: true })
    if (q.w === 'emp') blackout(T, q.side, OUT)
    if ((q.w === 'buster' || q.w === 'rod') && T.build.length) { const m = [...T.build].sort((a, b) => b.lv - a.lv)[0]; if (m.lv > 1) m.lv--; else T.build.splice(T.build.indexOf(m), 1); ev('smash', { side: q.side, base: T, kind: m.kind }) }
    if (q.w === 'ace' && T.build.length) { const m = T.build.splice(Math.floor(rnd() * T.build.length), 1)[0]; ev('sabotage', { side: q.side, base: T, kind: m.kind }) }
    hurt(T, UNIT[q.w].dmg * (1 + up(q.side, ['drone', 'ace', 'sea'].includes(q.w) ? 'droneDmg' : 'missileDmg')), q.side, q.w === 'buster' || q.w === 'rod')
    ev('boom', { x: q.x, y: q.y, w: q.w, base: T })
  }
  const end = (win, why) => { if (!g.over) { g.over = { win, why }; ev('over', g.over) } }

  const think = (side, dt) => {
    const S = g.sides[side], L = LEVEL[S.ai], E = other(side), mine = live(side), foes = live(E)
    // shoot down what is about to land
    const inc = g.shots.filter(q => q.side === E && !q.dead && q.wait <= 0 && !q.claimed && q.p > .35 && q.w !== 'rod' && q.w !== 'decoy')
    if (inc.length && S.ammo >= 1 && rnd() < L.reflex * dt * 2) g.cmd.intercept(side, inc.sort((a, b) => UNIT[b.w].dmg - UNIT[a.w].dmg || b.p - a.p)[0].id)
    if (g.crate && g.t - g.crate.t > 5 && rnd() < L.reflex * dt * .35) g.cmd.crate(side)
    if ((S.think -= dt) > 0) return
    S.think = L.think * (.7 + rnd() * .6)
    if (!foes.length || !mine.length) return
    const hurt = mine.filter(b => b.hp < b.max * (b.hq ? .6 : .4)).sort((a, b) => b.hq - a.hq)[0]
    if (hurt && S.money > g.repairCost(hurt) && rnd() < .7) g.cmd.repair(side, hurt.id)
    const free = mine.filter(b => b.build.length < b.slots), G = g.grid(side), has = k => count(side, k)
    const want = { cash: g.t < 260 ? 4.4 - has('cash') * 1.1 : .3, power: G.need + 2 > G.make ? 5 : G.need + 4 > G.make ? 1.5 : 0, oil: S.fuel < 45 ? 4 - has('oil') : 1.4 - has('oil'), drone: 2.8 - has('drone') * .9, cruise: 2.7 - has('cruise') * 1,
      hyper: g.t > 110 ? 3.6 - has('hyper') * 1.8 : 0, dock: g.t > 55 ? 2.9 - has('dock') * 1.8 : 0, sam: 2.4 - has('sam') * .5, jammer: g.t > 90 ? 2.1 - has('jammer') * 1.1 : 0, bunker: g.t > 120 ? 1.8 - has('bunker') * .5 : 0 }
    const kind = Object.keys(want).map(k => [k, want[k] + rnd() * 1.2]).sort((a, b) => b[1] - a[1])[0][0]
    let saving = false; if (free.length && want[kind] > .2) {
      const at = kind === 'sam' ? free.map(b => [b, b.build.filter(x => x.kind === 'sam').length * 260 + Math.min(...foes.map(f => dist(f, b))) - (g.t - b.hit < 30 ? 120 : 0) - (b.hq ? 90 : 0)]).sort((a, b) => a[1] - b[1])[0][0] : free.map(b => [b, same(b, kind) + rnd() + (b.hq && kind === 'bunker' ? 2 : 0)]).sort((a, b) => b[1] - a[1])[0][0]
      saving = !!g.cmd.build(side, at.id, kind) && want[kind] > 1.6
    }
    if (!saving && rnd() < .8) { // spend the rest on levels
      const c = mine.filter(b => b.lv < MAXLV && b.hp > b.max * .5).sort((a, b) => g.cityPrice(a) - g.cityPrice(b) + (b.hq - a.hq) * 60)[0], m = mine.flatMap(b => b.build.map((m, i) => [b, i, m])).filter(q => q[2].lv < MAXLV && (q[2].kind === 'power' || G.make - G.need > 2)).sort((a, b) => g.upPrice(side, a[2]) - g.upPrice(side, b[2]) + (rnd() - .5) * 500)[0]
      if (c && free.length < 2 && S.money > g.cityPrice(c) + 30) g.cmd.city(side, c.id); else if (m && S.money > g.upPrice(side, m[2]) + 50) g.cmd.upgrade(side, m[0].id, m[1])
    }
    if (S.money > 700) { const dead = g.bases.find(b => b.side === side && b.hp <= 0); if (dead) g.cmd.repair(side, dead.id) }
    const grab = g.rigs.filter(r => r.side !== side).map(r => [r, Math.min(...mine.map(b => dist(b, r))) + (r.side ? 260 : 0) + rnd() * 160]).sort((a, b) => a[1] - b[1])[0]
    if (grab && g.t > 14 && S.money > 170 && rnd() < .28) g.cmd.heli(side, grab[0].id)
    if (g.t < L.open || g.truce > 0) return
    if (g.t - S.aceT > L.ace) { S.aceT = g.t; const T = pick(foes.filter(b => b.build.length)); if (T) { shoot(side, 'ace', mine.sort((a, b) => dist(a, T) - dist(b, T))[0], T); ev('ace', { side, base: T }) } }
    const total = S.stock.drone * 9 + S.stock.cruise * 30 + S.stock.hyper * 78 + S.stock.buster * 60
    if (total > 130 + rnd() * 160 + g.t * .25 && S.fuel > 24) {
      const near = T => Math.min(...mine.map(b => dist(b, T)))
      const T = foes.map(b => [b, b.hp * (b.hq ? 1 / (1 - g.armor(E)) : 1) * (1 + bunker(b) * .6) + b.build.filter(x => x.kind === 'sam').length * 70 + near(b) * .22 + rnd() * 170]).sort((a, b) => a[1] - b[1])[0][0]
      if (S.stock.decoy) g.cmd.launch(side, 'decoy', T.id, Math.min(8, S.stock.decoy)); if (S.stock.emp && T.build.length > 1) g.cmd.launch(side, 'emp', T.id, 1)
      g.cmd.launch(side, 'hyper', T.id, S.stock.hyper); g.cmd.launch(side, 'buster', T.id, S.stock.buster); g.cmd.launch(side, 'cruise', T.id, Math.ceil(S.stock.cruise * .8)); g.cmd.launch(side, 'drone', T.id, Math.ceil(S.stock.drone * .85))
    }
    if (S.stock.sea > 3 + rnd() * 4) { const P = foes.filter(b => b.port).sort((a, b) => a.hp - b.hp + (rnd() - .5) * 200)[0]; if (P) g.cmd.launch(side, 'sea', P.id, S.stock.sea) }
    if (g.t > SUPER_AT + 25 && S.cd.c <= 0 && rnd() < .12) g.cmd.special(side, 'c')
    if (S.cd.a <= 0 && rnd() < .3) g.cmd.special(side, 'a')
    if (S.cd.b <= 0) {
      const threat = g.shots.filter(q => q.side === E).length, own = g.shots.filter(q => q.side === side).length
      if (side === 'cu' ? threat > 6 : own > 6) g.cmd.special(side, 'b')
    }
  }

  g.step = dt => {
    if (g.over) return
    g.t += dt; const dc = [...DEFCON].reverse().find(d => g.t >= d[0]); if (dc[1] !== g.defcon) { g.defcon = dc[1]; ev('defcon', { n: dc[1], name: dc[2] }) }
    for (const b of g.bases) if (b.out > 0) b.out = Math.max(0, b.out - dt)
    for (const side of ['us', 'cu']) {
      const S = g.sides[side]
      const pk = g.grid(side).k; S.money += g.income(side) * dt; S.fuel = Math.min(g.fuelCap(side), S.fuel + g.fuelRate(side) * dt); S.cd.c = Math.max(0, S.cd.c - dt); if (!S.ai && !S.order && g.t > 3 && (S.orderT = (S.orderT || 0) - dt) <= 0) deal(side); S.sortie = Math.max(0, S.sortie - dt); S.gun = Math.max(0, S.gun - dt)
      for (const m of S.mods) m.t -= dt; S.mods = S.mods.filter(m => m.t > 0)
      S.cd.a = Math.max(0, S.cd.a - dt); S.cd.b = Math.max(0, S.cd.b - dt); S.dark = Math.max(0, S.dark - dt); S.jam = Math.max(0, S.jam - dt)
      if (S.ammo < g.ammoMax(side) && (S.ammoT += dt * (1 + up(side, 'reload'))) > 2.4) { S.ammo++; S.ammoT = 0 }
      for (const w in WEAPON) {
        const n = power(side, WEAPON[w].from, WEAPON[w].lv) * pk; if (!n || S.paused[w] || S.stock[w] >= WEAPON[w].cap) continue
        S.prog[w] = Math.min(1, S.prog[w] + dt * n * SIDES[side].rate * (1 + up(side, 'prod')) * mod(side, 'prod') / WEAPON[w].time)
        const c = g.unitCost(side, w)
        if (S.prog[w] >= 1 && S.money >= c) { S.prog[w] = 0; S.stock[w]++; S.money -= c }
      }
      if (S.ai) think(side, dt)
    }
    // storms wander across the strait, eat everything airborne and ground air defense
    if (!g.storm && g.t > g.stormAt) {
      const [x, y] = project(-71.5, 21.6 + rnd() * 1.6), [x1, y1] = project(-86.5, 24.4 + rnd() * 2.4)
      g.storm = { x, y, x0: x, y0: y, x1, y1, r: 92, p: 0, name: pick(STORMS) }; g.stormAt = g.t + 150 + rnd() * 50; ev('storm', { name: g.storm.name })
    }
    if (g.storm) { const o = g.storm; o.p += dt / 46; o.x = o.x0 + (o.x1 - o.x0) * o.p; o.y = o.y0 + (o.y1 - o.y0) * o.p - Math.sin(o.p * Math.PI) * 60; if (o.p >= 1) g.storm = null }
    g.truce = Math.max(0, g.truce - dt); g.oil = Math.max(0, g.oil - dt)
    if (g.call && (g.call.t -= dt) <= 0) g.cmd.answer(g.call.side, false)
    if (g.t > g.wireAt && !g.call) {
      g.wireAt = g.t + 27 + rnd() * 12
      const human = ['us', 'cu'].find(k => !g.sides[k].ai)
      if (human && rnd() < .36) { g.call = { ...pick(CALLS), side: human, t: 12 }; ev('call', {}) } else {
        let n; do n = pick(NEWS); while (n === g.wire || n.storm && g.storm); g.wire = n
        if (n.mod) g.sides[n.side].mods.push({ ...n.mod }); if (n.both) for (const k of ['us', 'cu']) g.sides[k].mods.push({ ...n.both })
        if (n.fuel) { const S = g.sides[n.side]; S.fuel = Math.max(0, Math.min(g.fuelCap(n.side), S.fuel + n.fuel)) } if (n.jam) g.sides[n.side].jam = n.jam; if (n.drones) g.sides[n.side].stock.drone += n.drones
        if (n.oil) g.oil = n.oil; if (n.under) g.sides[g.integrity('us') < g.integrity('cu') ? 'us' : 'cu'].money += n.under
        if (n.storm) g.stormAt = g.t; if (n.truce) g.truce = n.truce
        ev('news', { n })
      }
    }
    if (!g.crate && g.t > g.crateAt) {
      const [x, y] = project(...pick([[-83.6, 24.3], [-79.2, 24.4], [-77.1, 24.7], [-86.7, 24.1], [-80.6, 23.75]]))
      g.crate = { x, y, t: g.t, v: 120 + Math.floor(rnd() * 5) * 20 }; g.crateAt = g.t + 34 + rnd() * 18; ev('drop', { x, y })
    }
    if (g.crate && g.t - g.crate.t > 14) g.crate = null

    for (const q of g.shots) {
      if (q.dead || (q.wait -= dt) > 0) continue
      q.p += UNIT[q.w].speed * dt / q.len
      const p = Math.min(1, q.p), i = 1 - p, x = i * i * q.x0 + 2 * i * p * q.cx + p * p * q.x1, y = i * i * q.y0 + 2 * i * p * q.cy + p * p * q.y1
      if (x !== q.x || y !== q.y) q.a = Math.atan2(y - q.y, x - q.x); q.x = x; q.y = y
      if (g.storm && q.w !== 'hyper' && dist(q, g.storm) < g.storm.r * .8 && rnd() < dt * .55) { q.dead = true; ev('zap', { x, y }); continue }
      if (q.p >= 1) land(q)
      if (g.over) return
    }
    for (const b of g.bases) {
      if (b.hp <= 0) continue
      if (b.out > 0 || g.sides[b.side].jam > 0 || g.storm && dist(b, g.storm) < g.storm.r) continue
      for (const m of b.build) {
        if (m.kind !== 'sam' || (m.cd -= dt) > 0) continue
        let best = null, bd = g.samRange(b.side)
        for (const q of g.shots) { if (q.side === b.side || q.dead || q.wait > 0 || q.claimed) continue; if (!UNIT[q.w].samHit) continue; const D = dist(q, b), d = q.w === 'decoy' ? D * .25 : D; if (D < g.samRange(b.side) && d < bd) { bd = d; best = q } }
        if (best) { m.cd = 2.6 / (.4 + .6 * LV[m.lv]) / Math.max(.4, g.grid(b.side).k); defend(b.side, b, best, rnd() < UNIT[best.w].samHit * (1 - Math.min(.6, up(best.side, 'stealth'))), false) } else m.cd = .12
      }
    }
    for (const d of g.defs) {
      const q = g.shots.find(x => x.id === d.shot && !x.dead); d.life += dt
      if (!q) { d.dead = true; continue }
      const L = dist(d, q), v = 190 * dt; d.a = Math.atan2(q.y - d.y, q.x - d.x)
      if (L <= v + 3) {
        d.dead = true; q.claimed = Math.max(0, q.claimed - 1)
        if (d.hit) { q.dead = true; g.sides[d.side].stats.shot++; did(d.side, 'shot'); gain(d.side, q.w === 'ace' ? 22 : d.manual ? 9 : 2.5); ev('kill', { id: q.id, x: q.x, y: q.y, side: d.side, manual: d.manual, w: q.w }) } else ev('whiff', { x: q.x, y: q.y })
      } else { d.x += Math.cos(d.a) * v; d.y += Math.sin(d.a) * v }
    }
    g.shots = g.shots.filter(q => !q.dead); g.defs = g.defs.filter(d => !d.dead)
    if (g.t >= MATCH) { const a = g.integrity('us'), b = g.integrity('cu'); end(Math.abs(a - b) < .01 ? null : a > b ? 'us' : 'cu', 'time') }
  }
  return g
}
