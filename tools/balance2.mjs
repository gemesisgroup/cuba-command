// what wins matches: hits per weapon, buildings, idle resources
import { createGame, WEAPON, BUILD } from '../public/sim.js'
const N = +process.argv[2] || 40, w = { us: 0, cu: 0, null: 0 }, hit = { us: {}, cu: {} }, bl = { us: {}, cu: {} }, end = { us: {}, cu: {} }, ts = []
for (let i = 0; i < N; i++) {
  const g = createGame({ seed: i * 7919 + 3, ai: { us: 'normal', cu: 'normal' } })
  while (!g.over) { g.step(1 / 20); for (const e of g.events) if (e.type === 'boom' && e.base && !e.miss) { const s = e.base.side === 'us' ? 'cu' : 'us'; hit[s][e.w] = (hit[s][e.w] || 0) + 1 / N } g.events.length = 0
    if (!g.snap && g.t > 200) { g.snap = 1; for (const s of ['us', 'cu']) { for (const k in BUILD) bl[s][k] = (bl[s][k] || 0) + g.count(s, k) / N; const G = g.grid(s); for (const [k, v] of Object.entries({ inc: g.income(s), money: g.sides[s].money, fuel: g.sides[s].fuel, rate: g.fuelRate(s), grid: G.k, bases: g.live(s).length, rigs: g.rigs.filter(r => r.side === s).length })) end[s][k] = (end[s][k] || 0) + v / N } } }
  w[g.over.win]++; ts.push(g.t) }
const r = o => Object.entries(o).map(([k, v]) => k + ' ' + (+v.toFixed(1))).join('  ')
ts.sort((a, b) => a - b); console.log(w, 'median', ts[N >> 1] | 0, 'p10', ts[N * .1 | 0] | 0, 'p90', ts[N * .9 | 0] | 0); for (const s of ['us', 'cu']) console.log(s, '\n hits ', r(hit[s]), '\n built', r(bl[s]), '\n at200', r(end[s]))
