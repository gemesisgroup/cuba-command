// The right-hand station in battle: real headlines as radio intercepts, and quick markets.
import { project } from './sim.js'
const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), safe = u => /^https:\/\//.test(u) ? esc(u) : '#', pct = p => p > .99 ? '99%' : p < .01 ? '1%' : Math.round(p * 100) + '%'
export const COLOR = { 'Al Jazeera': '#f2a93b', 'NBC News': '#b58cff', 'The Guardian': '#6db5ff', NPR: '#ff7468', 'CBS News': '#7de0d0', 'France 24': '#59c3ff', BBC: '#ff5a5a', Team: '#ffd166' }
export const ago = t => { const m = Math.max(0, (Date.now() - t) / 6e4); return m < 1 ? 'now' : m < 60 ? `${m | 0} min` : m < 1440 ? `${m / 60 | 0} h` : `${m / 1440 | 0} d` }
// where a headline points on the map; anything unclear goes to Cuba as a whole
const PLACES = [['Guantanamo', /guant[aá]namo/i, -75.15, 19.98], ['Santiago', /santiago/i, -75.83, 20.05], ['Miami', /miami|florida|little havana|diaspora/i, -80.2, 25.8], ['Havana', /havana/i, -82.36, 23.1], ['To Washington', /trump|rubio|hegseth|white house|senate|congress|pentagon|caine|washington/i, -77.3, 30.9], ['Cuba', /./, -79, 21.9]]
export const placeOf = t => PLACES.find(p => p[1].test(t))
const NOISE = '#%&/\\=+*<>[]{}01░▒▓', garble = (s, q) => [...s].map(c => c === ' ' || Math.random() < q ? c : NOISE[Math.floor(Math.random() * NOISE.length)]).join('')
const bars = items => { const n = 24, b = Array(n).fill(0), now = Date.now(); for (const i of items) { const k = n - 1 - Math.floor((now - i.at) / 18e5); if (k >= 0) b[k]++ } const m = Math.max(1, ...b); return b.map(v => `<i style="height:${v ? 12 + v / m * 88 : 4}%"></i>`).join('') }
export function createSide({ game, ui, view, flash, snd, openHub, relayout }) {
  let tab = 'intel', open = innerWidth > 1100, data = null, room = null, cur = 0, dial = .5, want = .5, hold = 0, locked = new Set(), coolT = 0, turn = 0, lastPaint = 0, odd = 0, oddT = 0, focusPlace = null
  const el = $('#side'), list = () => { const n = [...(data?.notes || []).map(i => ({ ...i, src: 'Team' })), ...(data?.items || [])]; return focusPlace ? n.filter(i => placeOf(i.title)[0] === focusPlace) : n }, item = () => list()[cur % Math.max(1, list().length)]
  const pull = async () => { if (document.hidden || ui().menu || !open) return; try { [data, room] = await Promise.all([fetch('/api/intel').then(r => r.ok ? r.json() : null), fetch('/api/room').then(r => r.ok ? r.json() : null)]); pins(); draw() } catch {} }
  setInterval(pull, 45000)
  const tune = () => { want = .12 + Math.random() * .76; dial = want > .5 ? .06 : .94; hold = 0; turn = 0 }
  function pins() { if (!data || !view().setPins) return; const m = new Map(); for (const i of data.items) if (Date.now() - i.at < 864e5) { const p = placeOf(i.title), q = m.get(p[0]) || { name: p[0], n: 0, at: 0, xy: project(p[2], p[3]) }; q.n++; q.at = Math.max(q.at, i.at); m.set(p[0], q) } view().setPins(open ? [...m.values()].map(q => ({ name: q.name, n: q.n, x: q.xy[0], y: q.xy[1], fresh: Date.now() - q.at < 36e5 })) : []) }
  function draw() {
    el.dataset.open = open; $('#sideTab').setAttribute('aria-pressed', open); if (!open) { el.innerHTML = ''; return }
    const head = `<nav><button data-t="intel" aria-pressed="${tab === 'intel'}">Live Intel</button><button data-t="markets" aria-pressed="${tab === 'markets'}">War Markets</button><button data-x aria-label="Hide the station">Hide</button></nav>`
    if (tab === 'markets') { const ms = (room?.markets || []).filter(m => m.status === 'open').slice(0, 6); el.innerHTML = head + `<div class="mks">${ms.map(m => `<article><h3>${esc(m.q)}</h3><div class="pr"><b style="--p:${m.p * 100}%">${pct(m.p)}</b><button data-m="${esc(m.id)}" data-s="0">${esc(m.a)}</button><button data-m="${esc(m.id)}" data-s="1">${esc(m.b)}</button></div></article>`).join('') || '<p>Markets are not reachable</p>'}</div><p class="foot">Opening a bet pauses the war</p>`; return }
    const L = list(), i = item(), all = data?.items || [], day = all.filter(q => Date.now() - q.at < 432e5).length
    el.innerHTML = head + (!data ? '<p class="foot">Tuning in</p>' : !i ? '<p class="foot">No headlines right now</p>' : `<div class="pulse"><div class="bars">${bars(all)}</div><span>${day} headlines, 12 h</span></div>
    <article class="rx" style="--c:${COLOR[i.src] || '#fff'}"><header><b>${esc(i.src)}</b><span>${esc(placeOf(i.title)[0])}</span><time>${ago(i.at)}</time></header><h3 aria-label="${esc(i.title)}"></h3><canvas width="316" height="54" aria-hidden="true"></canvas>
    <label><span class="sr">Tune the receiver</span><input type="range" min="0" max="1" step="0.002" value="${dial}"></label><footer><span class="st"></span><a href="${safe(i.url)}" target="_blank" rel="noopener noreferrer">Read it</a><button data-next>Next</button></footer></article>
    <ol>${[1, 2, 3, 4].map(k => L[(cur + k) % L.length]).filter((q, k, a) => q && q !== i && a.indexOf(q) === k).map(q => `<li style="--c:${COLOR[q.src] || '#fff'}"><button data-i="${L.indexOf(q)}">${esc(q.title)}</button><time>${ago(q.at)}</time></li>`).join('')}</ol><div class="odd"></div>${focusPlace ? `<button data-all>All places</button>` : ''}`)
    oddT = 0
  }
  // called every frame while the war runs
  function frame(dt) {
    if (!open || tab !== 'intel' || !data) return; const i = item(); if (!i) return; coolT -= dt; const off = Math.abs(dial - want), done = locked.has(i.title), q = done ? 1 : Math.max(.3, 1 - off * 2.6)
    if (!done) { if (off < .025) { hold += dt; if (hold > .35) { locked.add(i.title); snd.play('tick', 1, 1.6); const pay = coolT <= 0; if (pay) { coolT = 18; game().sides[ui().side].money += 25; snd.play('cash', .6) } flash(pay ? 'Signal locked. +$25' : 'Signal locked'); const p = placeOf(i.title); view().ping?.(...project(p[2], p[3])) } } else hold = 0 } else if ((turn += dt) > 11) { cur++; tune(); draw(); return }
    if ((lastPaint -= dt) <= 0) {
      lastPaint = .07; const h = el.querySelector('.rx h3'); if (h) h.textContent = done ? i.title : garble(i.title, q); const s = el.querySelector('.st'); if (s) s.textContent = done ? 'Clear' : off < .12 ? 'Almost' : 'Tune the dial'
      const c = el.querySelector('.rx canvas'); if (c) { const x = c.getContext('2d'), W = c.width, H = c.height, t = performance.now() / 1000; x.clearRect(0, 0, W, H); x.strokeStyle = COLOR[i.src] || '#fff'; x.lineWidth = 1.5; x.beginPath(); for (let a = 0; a <= W; a += 2) { const u = a / W, d = Math.abs(u - want), w = done ? 1 : Math.exp(-d * d * 260), y = H / 2 + (Math.sin(a * .42 + t * 9) * Math.sin(a * .06 + t * 3) * 21 * w) + (Math.random() - .5) * (done ? 2 : 15 * (1 - w * .7)); x[a ? 'lineTo' : 'moveTo'](a, y) } x.stroke(); x.fillStyle = '#fff'; x.fillRect(dial * W - 1, 0, 2, H) }
    }
    if ((oddT -= dt) <= 0 && data.odds?.length) { oddT = 8; const o = data.odds[odd++ % Math.min(12, data.odds.length)], a = Math.PI * (1 - o.p), d = el.querySelector('.odd'); if (d) d.innerHTML = `<svg viewBox="0 0 80 46" aria-hidden="true"><path d="M6 42A34 34 0 0 1 74 42" fill="none" stroke="#ffffff30" stroke-width="7"/><path d="M6 42A34 34 0 0 1 74 42" pathLength="100" fill="none" stroke="#ffd166" stroke-width="7" stroke-dasharray="${o.p * 100} 200"/><path d="M40 42L${40 + Math.cos(a) * 27} ${42 - Math.sin(a) * 27}" stroke="#fff" stroke-width="2"/></svg><b>${pct(o.p)}</b><a href="${safe(o.url)}" target="_blank" rel="noopener noreferrer">${esc(o.q)}</a><small>Polymarket</small>` }
  }
  el.addEventListener('input', e => { if (e.target.type === 'range') { dial = +e.target.value; if (Math.random() < .3) snd.play('static', .2) } })
  el.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; const d = t.dataset; if (d.t) { tab = d.t; draw() } else if ('x' in d) toggle(false); else if ('next' in d) { cur++; tune(); draw() } else if (d.i) { cur = +d.i; tune(); draw() } else if ('all' in d) { focusPlace = null; cur = 0; tune(); draw() } else if (d.m) openHub('markets', d.m, +d.s) })
  function toggle(v = !open) { open = v; if (open) { tune(); pull() } draw(); pins(); relayout() }
  $('#sideTab').onclick = () => toggle()
  return { frame, toggle, get open() { return open }, start() { cur = 0; focusPlace = null; coolT = 0; tune(); draw(); pull() }, place(name) { focusPlace = name; cur = 0; tab = 'intel'; if (!open) toggle(true); tune(); draw(); const p = PLACES.find(q => q[0] === name); if (p) view().ping?.(...project(p[2], p[3]), true) }, pins }
}
