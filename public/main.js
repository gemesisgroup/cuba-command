import { createGame, project, RAID, WEAPON, SIDES, MATCH, SUPER_AT, DEFCON, other, HELI_COST, SORTIE_DRONES, SORTIE_CD } from './sim.js'
import { PERKS, MEDALS, RANKS } from './content.js'
import { createView } from './view.js'
import * as snd from './audio.js'
import { openHub, fromHash, setScoreHook } from './hub.js'
import { createSide } from './side.js'
import { cityHTML, PIC } from './city.js'
const $ = s => document.querySelector(s), body = document.body, STEP = 1 / 30
const pic = n => `<img src="i/${n}.webp" alt="">`
const ARM = { drone: ['Drones', 'drone'], decoy: ['Decoys', 'decoy'], cruise: ['Cruise', 'cruise'], emp: ['Blackout', 'emp'], sea: ['Sea drones', 'usv'], hyper: ['Hypersonic', 'hyper'], buster: ['Buster', 'buster'], fpv: ['Pilot strike', 'drone'] }
const TELL = { drone: 'Drones: cheap, best in swarms', decoy: 'Decoys: no damage, air defense shoots them first', cruise: 'Cruise missiles: solid damage', emp: 'Blackout missile: the whole city stops for 14 s', sea: 'Sea drones: air defense cannot touch them, harbors only', hyper: 'Hypersonics: huge damage, hard to stop', buster: 'Bunker buster: ignores bunkers and breaks a building', fpv: 'Pilot strike: fly three drones in yourself' }
const ONE = { drone: 'drone', decoy: 'decoy', cruise: 'cruise missile', emp: 'blackout missile', sea: 'sea drone', hyper: 'hypersonic', buster: 'bunker buster' }

const map = await (await fetch('map.json')).json()
await Promise.all([document.fonts.load('400 18px SofiaC'), document.fonts.load('900 90px Sofia'), document.fonts.load('400 18px Spline'), document.fonts.load('24px VT323')])
let view = createView($('#map'), map)
let g, ui = { menu: true, side: 'us', sel: null, hover: null }, arm = 'drone', qty = 5, paused = false, level = localStorage.ccLevel || 'normal', acc = 0, prev = performance.now(), endAt = 0, hintT = 0, alarm = 0, panelKey = '', speed = 1, flying = null, flightMod = null, wireT = 0, streak = 0, streakT = 0, cashShown = 0, drafting = false
const learned = new Set(JSON.parse(localStorage.ccLearned || '[]'))
const learn = k => { if (!learned.has(k)) { learned.add(k); localStorage.ccLearned = JSON.stringify([...learned]) } }

const boot = () => flightMod ||= import('./flight.js')
// the flat map shows at once, the 3D world replaces it when its models are in
async function upgrade() {
  try { if (!document.createElement('canvas').getContext('webgl2')) return; const m = await boot(), w = await m.createWorld($('#world'), $('#map'), map, project); while (flying) await new Promise(r => setTimeout(r, 300)); view = w; layout() } catch (e) { console.error(e) }
}
// --- profile: lives only in this browser ---
const prof = Object.assign({ xp: 0, medals: [], wins: [] }, JSON.parse(localStorage.ccProfile || '{}')), store = () => { localStorage.ccProfile = JSON.stringify(prof) }
const rank = () => { let i = 0; while (RANKS[i + 1] && prof.xp >= RANKS[i + 1][1]) i++; return i }
// popover puts toasts above an open dialog
const lift = () => { const t = $('#toast'); try { t.popover = 'manual'; if (t.matches(':popover-open')) t.hidePopover(); t.showPopover() } catch {} }
const toast = (h, s, icon) => { const d = document.createElement('div'); d.innerHTML = `<span class="coin">${pic(icon)}</span><span>${h}<small>${s}</small></span>`; $('#toast').append(d); lift(); setTimeout(() => d.remove(), 5000) }
const medal = id => { if (prof.medals.includes(id)) return; prof.medals.push(id); store(); toast(MEDALS[id].name, 'Medal: ' + MEDALS[id].say.toLowerCase(), MEDALS[id].icon); snd.play('level') }
const xp = n => { const a = rank(); prof.xp += Math.round(n); store(); const b = rank(); if (b > a) { toast(`Promoted to ${RANKS[b][0]}`, `${prof.xp} XP`, 'hq'); snd.play('level') } }
// --- global score: every human win is a point for the side they played ---
let score = null, match = null
const api = (path, body) => fetch('/api/' + path, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {}).then(r => r.ok ? r.json() : Promise.reject(r.status))
const wins = n => `${n.toLocaleString('en-US')} ${n === 1 ? 'win' : 'wins'}`
function tug(s) {
  if (typeof s?.us !== 'number') return; score = s; const all = s.us + s.cu, was = $('#tug').hidden; $('#tug').hidden = false
  $('#tug .us').textContent = `USA ${wins(s.us)}`; $('#tug .cu').textContent = `${wins(s.cu)} Cuba`; $('#tug i').style.width = (all ? 6 + 88 * s.us / all : 50) + '%'
  const lead = s.us === s.cu ? 'Dead even' : `${s.us > s.cu ? 'USA' : 'Cuba'} leads by ${Math.abs(s.us - s.cu).toLocaleString('en-US')}`
  $('#tug small').textContent = (all ? `All players, all time. ${lead}. Today ${s.today.us} to ${s.today.cu}` : 'All players, all time. No wins yet, take the first one') + (s.live > 1 ? `. ${s.live} playing now` : ''); if (was && ui.menu) layout()
}
setScoreHook(s => tug(s)); $('#tabs').onclick = e => { const t = e.target.dataset.hub; if (t) openHub(t) }; $('#toMarkets').onclick = () => { toMenu(); openHub() }
const pull = () => { if (ui.menu && !document.hidden && !$('#hub').open) api('score').then(tug).catch(() => {}) }
setInterval(pull, 30000)
const report = won => { const m = match; match = null; return m ? m.then(d => d ? api('end', { id: d.id, won, t: Math.floor(g.t) }) : Promise.reject()) : Promise.reject() }
const rankBtn = () => { $('#rankBtn').textContent = `${RANKS[rank()][0]}, ${prof.medals.length} of ${Object.keys(MEDALS).length} medals` }
$('#rankBtn').onclick = () => { const i = rank(), n = RANKS[i + 1]; $('#medals h2').textContent = n ? `${RANKS[i][0]}. ${n[1] - prof.xp} XP to ${n[0]}` : RANKS[i][0]; $('#medals .track i').style.width = (n ? (prof.xp - RANKS[i][1]) / (n[1] - RANKS[i][1]) * 100 : 100) + '%'
  $('#medals .grid').innerHTML = Object.entries(MEDALS).map(([k, m]) => `<div class="medal ${prof.medals.includes(k) ? '' : 'off'}"><span class="coin">${pic(m.icon)}</span><span>${m.name}<small>${m.say}</small></span></div>`).join(''); $('#medals').showModal() }
$('#medals [data-close]').onclick = () => $('#medals').close()
let station = null
function layout() {
  const m = innerWidth <= 820
  if (ui.menu) { const deck = $('.deck').getBoundingClientRect().height; view.size({ t: m ? 60 : 24, b: deck + 34, l: 8, r: 8 }, true) }
  else view.size(m ? { t: 126, b: $('#dock').getBoundingClientRect().height + 24, l: 6, r: 6 } : { t: 84, b: 150, l: innerWidth > 1240 && !$('#panel').hidden ? 420 : 20, r: station?.open && innerWidth > 1100 ? 372 : 20 }); station?.pins()
}
function toMenu() {
  if ($('#end').open) $('#end').close()
  if (match) report(false).then(tug).catch(() => {}); else pull()
  snd.music(false); snd.loop('sea', false); drafting = false; ui = { menu: true, side: 'us', sel: null, hover: null }; body.dataset.screen = 'menu'; rankBtn(); paused = false; view.reset(); demo(); layout()
}
function demo() { g = createGame({ seed: Date.now() % 1e9, ai: { us: 'normal', cu: 'normal' } }); for (let i = 0; i < 1500 && !g.over; i++) g.step(STEP); g.events.length = 0 }
function start(side) {
  snd.unlock(); if ($('#end').open) $('#end').close()
  if (match) report(false).catch(() => {})
  match = api('start', { side }).catch(() => null)
  g = createGame({ seed: Date.now() % 1e9, ai: { [other(side)]: level } }); view.reset()
  ui = { menu: false, side, sel: null, hover: null, arm: 'drone' }; streak = 0; wireT = 0; cashShown = 0; drafting = false; for (const n of ['wire', 'call', 'draft', 'raid', 'order', 'defcon']) $('#' + n).hidden = true; boot(); body.dataset.screen = 'game'; body.dataset.side = side; arm = 'drone'; paused = false; acc = 0; endAt = 0; alarm = 0; hintT = 0
  $('#pause').textContent = 'Pause'; $('#log').innerHTML = ''; dock(); closePanel(); station.start(); layout(); snd.music(true); snd.loop('sea', true); say(`${side === 'us' ? 'Havana' : 'Miami'} is the target. Good luck.`, 'gold')
}
const say = (t, c = '') => { const li = document.createElement('li'); li.className = c; li.textContent = t; $('#log').append(li); while ($('#log').children.length > 7) $('#log').firstChild.remove() }
let flashT = 0; const flash = t => { $('#hint').textContent = t; flashT = 1.6 }
const tryIt = (err, ok = 'click') => { if (err) { flash(err); snd.play('no') } else snd.play(ok); return !err }

function dock() {
  $('#arms').innerHTML = Object.entries(ARM).map(([w, [n, p]], i) => `<button class="arm ${w}" data-w="${w}" title="${TELL[w]}. Key ${i + 1}">${pic(p)}<span class="n">0</span><span class="t">${n}</span><span class="s"></span><em></em></button>`).join('')
  $('#specials').innerHTML = ['a', 'b', 'c'].map(k => `<button class="sp ${k}" data-k="${k}" title="Key ${{ a: 'Q', b: 'W', c: 'E' }[k]}">${pic({ usa: 'cruise', usb: 'radar', usc: 'rod', cua: 'boat', cub: 'bulb', cuc: 'cricket' }[ui.side + k])}<span>${SIDES[ui.side].specials[k].name}</span><small></small></button>`).join('')
  $('#arms').onclick = e => { const b = e.target.closest('.arm'); if (b) { setArm(b.dataset.w); snd.play('click'); flash(b.classList.contains('locked') ? `${ARM[b.dataset.w][0]}: ${b.querySelector('.s').textContent.toLowerCase()}` : TELL[b.dataset.w]) } }
  $('#specials').onclick = e => { const b = e.target.closest('.sp'); if (b) special(b.dataset.k) }
}
const setArm = w => { arm = ui.arm = w }
const special = k => { if (k === 'c' && SIDES[ui.side].specials.c.aim && g.t >= SUPER_AT && g.sides[ui.side].cd.c <= 0) { setArm('super'); snd.play('lock'); return flash('Rods are ready. Tap the enemy city to hit') } if (tryIt(g.cmd.special(ui.side, k), k === 'c' ? 'crickets' : 'launch')) hud() }
let tile = null, wasOpen = false
const relayout = () => { const o = !$('#panel').hidden; if (o !== wasOpen && innerWidth > 1240 && !ui.menu && !flying) { wasOpen = o; layout() } wasOpen = o }
function closePanel() { ui.sel = null; tile = null; panelKey = ''; $('#panel').hidden = true; relayout() }
function panel() {
  const b = g.bases.find(b => b.id === ui.sel); if (!b) return
  const mine = b.side === ui.side, S = g.sides[ui.side], p = $('#panel'), W = innerWidth > 820 ? 368 : innerWidth - 40
  const html = cityHTML(g, b, ui.side, tile ?? b.build.length, W); if (html === panelKey) return
  const at = p.scrollTop, same = p.dataset.id === String(b.id); panelKey = html; p.dataset.id = b.id; p.hidden = false; p.className = 'game' + (mine ? '' : ' foe'); p.innerHTML = html; if (same) p.scrollTop = at; relayout()
}
$('#panel').addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return
  if ('x' in t.dataset) return closePanel()
  if (t.dataset.tile) { tile = +t.dataset.tile; snd.play('click') }
  if ('up' in t.dataset) tryIt(g.cmd.upgrade(ui.side, ui.sel, tile), 'build')
  if ('city' in t.dataset) { if (tryIt(g.cmd.city(ui.side, ui.sel), 'build')) tile = null }
  if (t.dataset.build) { if (tryIt(g.cmd.build(ui.side, ui.sel, t.dataset.build), 'build')) { learn('build'); tile = null } }
  if ('scrap' in t.dataset) { tryIt(g.cmd.scrap(ui.side, ui.sel, tile), 'cash'); tile = null }
  if ('repair' in t.dataset) tryIt(g.cmd.repair(ui.side, ui.sel), 'build')
  if ('fire' in t.dataset) fire(ui.sel)
  if ('pilot' in t.dataset) return sortie(ui.sel)
  panelKey = ''; panel()
})
function fire(id) { if (arm === 'fpv') return sortie(id); if (arm === 'super') { if (tryIt(g.cmd.special(ui.side, 'c', id), 'power')) setArm('drone'); return } if (tryIt(g.cmd.launch(ui.side, arm, id, qty, g.bases.find(b => b.id === ui.sel && b.side === ui.side && b.hp > 0)?.id), 'launch')) learn('fire') }

station = createSide({ game: () => g, ui: () => ui, view: () => view, flash: t => flash(t), snd, relayout: () => { if (!ui.menu && !flying) layout() }, openHub: (t, id, s) => { if (!g.over) setPause(true); openHub(t, id, s) } })
$('#hub').addEventListener('close', () => { if (!ui.menu && paused) setPause(false) })
const geo = b => ({ ...b, lon: b.x / 101.7 - 80, lat: Math.atan(Math.sinh((Math.log(Math.tan(Math.PI / 4 + 24 * Math.PI / 360)) * 180 / Math.PI - b.y / 101.7) * Math.PI / 180)) * 180 / Math.PI })
async function sortie(id) {
  if (flying) return
  const err = g.cmd.sortie(ui.side, id); if (err) return tryIt(err)
  const b = g.bases.find(b => b.id === id); learn('pilot'); flying = { on: false }; closePanel(); ui.hover = null; snd.play('launch'); setArm('drone')
  view.goto(b.x, b.y, view.kFit * 4.2, .8); $('#hint').textContent = ''
  await new Promise(r => setTimeout(r, 780)); const box = $('#flight'); box.hidden = false; $('#load').style.opacity = 1; $('#load').textContent = `Target: ${b.name}`
  try {
    const m = await boot(); await m.preload(); if (!flying) return
    const hour = view.hourAt?.(b) || 'dusk'; flying.hour = hour; $('#map').style.visibility = 'hidden'; body.classList.add('fight')
    $('#load').style.opacity = 0; snd.setHeat(.9)
    flying = { on: true, hour, ctl: await m.fly({ canvas: $('#world'), hud: $('#fhud'), base: geo(b), foe: b.side, hour, level, jam: g.sides[b.side].jam > 0, seed: b.id * 97, sound: snd.play, loop: snd.loop, boost: () => boostBtn, paused: () => paused,
      hit: kind => { const d = g.cmd.strike(ui.side, b.id, { kind }); return d }, done: r => land(r, b) }) }
    if (paused) setPause(false)
  } catch (e) { console.error(e); g.sides[ui.side].stock.drone += SORTIE_DRONES; g.sides[ui.side].sortie = 0; land(null, b); flash('3D strike could not start here. Drones returned') }
}
let boostBtn = false
$('#bBoost').addEventListener('pointerdown', () => { boostBtn = true }); for (const e of ['pointerup', 'pointercancel', 'pointerleave']) $('#bBoost').addEventListener(e, () => { boostBtn = false })
$('#bFlare').addEventListener('pointerdown', () => flying?.ctl?.flare()); $('#abort').onclick = () => { const b = flying; if (!b?.ctl) return; b.ctl.stop(); if ($('#flight').dataset.mode !== 'gun' && flying) land(null) }
function land(r, b) {
  const hour = flying?.hour; back(); if (!r) return
  const n = r.results.filter(Boolean).length; xp(n * 20); if (n === 3) medal('triple'); if (n && hour !== 'dusk') medal(hour); g.sides[ui.side].money += Math.min(260, r.cash); say(`${b.name} strike: ${n} of 3 hit, +$${Math.min(260, r.cash)}`, 'gold'); flash(n === 3 ? `Perfect strike. ${Math.round(r.dmg)} damage` : n ? `${n} of 3 hit. ${Math.round(r.dmg)} damage` : 'All three missed. Fly lower')
  if (n) { view.boom(b.x, b.y, 60, '#ff9d47', 70); snd.play('cash') }
}
function back() { flying = null; snd.duck(1); boostBtn = false; $('#flight').hidden = true; $('#flight').dataset.mode = ''; $('#bFlare').textContent = 'Flare'; $('#abort').textContent = 'Leave strike'; $('#map').style.visibility = ''; body.classList.remove('fight'); prev = performance.now(); acc = 0; const at = [view.k]; layout(); hud(); if (view.world) view.zoom(2.2, innerWidth / 2, innerHeight / 2); view.goto(null, null, 0, 1.1) }
// --- man the gun ---
let raidBase = null
function raidCheck() {
  const S = g.sides[ui.side], n = {}; if (S.gun <= 0 && view.world && !flying) for (const q of g.shots) if (q.side !== ui.side && !['heli', 'sea', 'rod'].includes(q.w)) n[q.to] = (n[q.to] || 0) + 1
  const top = Object.entries(n).filter(([id, c]) => c >= RAID && g.bases.find(b => b.id === +id && b.hp > 0)).sort((a, b) => b[1] - a[1])[0], el = $('#raid')
  if (!top) { raidBase = null; el.hidden = true; return }
  const b = g.bases.find(b => b.id === +top[0]), html = `${pic('gun')}<span>Man the gun at ${b.name}<small>${top[1]} incoming</small></span>`
  if (raidBase !== b.id) snd.play('alarm'); raidBase = b.id; if (el.dataset.h !== html) { el.innerHTML = html; el.dataset.h = html } el.hidden = false
}
$('#raid').onclick = () => manGun()
async function manGun() {
  if (flying || !raidBase || paused) return
  const b = g.bases.find(q => q.id === raidBase), wave = g.cmd.man(ui.side, b.id); if (!wave) return
  $('#raid').hidden = true; flying = { on: false }; closePanel(); ui.hover = null; view.goto(b.x, b.y, view.kFit * 4.2, .7); await new Promise(r => setTimeout(r, 680)); $('#flight').hidden = false; $('#flight').dataset.mode = 'gun'; $('#bFlare').textContent = 'Flak'; $('#abort').textContent = 'Leave gun'; $('#load').style.opacity = 1; $('#load').textContent = `Defend ${b.name}`
  const fin = r => { const seen = b.hp; g.cmd.manned(ui.side, b.id, r.killed, r.leaked); back(); xp(r.killed.length * 5); say(`${b.name} gun: ${(r.shown || [0, 0]).join(' of ')} shot down`, 'gold'); flash(r.leaked.length ? `${r.leaked.length} got through. ${b.name} lost ${Math.round(seen - b.hp)} strength` : `Nothing got through. +$${r.killed.length * 7}`); if (!r.leaked.length && wave.length >= 8) medal('wall'); snd.play(r.leaked.length ? 'cruise' : 'cash') }
  try { const m = await boot(), hour = view.hourAt?.(b) || 'dusk'; $('#map').style.visibility = 'hidden'; body.classList.add('fight'); $('#load').style.opacity = 0; snd.duck(.28); flying = { on: true, ctl: await m.gun({ canvas: $('#world'), hud: $('#fhud'), base: b, level, hour, seed: b.id * 97, wave, sound: snd.play, loop: snd.loop, paused: () => paused, done: fin }) } }
  catch (e) { console.error(e); fin({ killed: [], leaked: wave }) }
}
function openDraft() {
  const d = g.sides[ui.side].draft; if (!d) return; drafting = true; snd.play('level'); const el = $('#draft'); el.hidden = false
  el.innerHTML = `<h2>Level ${g.sides[ui.side].level + 1}. Pick one upgrade</h2><div class="cards">${d.map((c, i) => { const p = PERKS[c.id]; return `<button class="card ${c.gold ? 'gold' : ''}" data-i="${i}">${pic(p.icon === 'cash' ? 'cash_' + ui.side : p.icon === 'fpv' ? 'drone' : p.icon)}<span>${p.name}</span><small>${p.say(Math.round(p.n * (c.gold ? 200 : 100)))}</small>${c.gold ? '<b>Gold card, double power</b>' : ''}</button>` }).join('')}</div>`
}
$('#draft').onclick = e => { const b = e.target.closest('.card'); if (!b) return; g.cmd.perk(ui.side, +b.dataset.i); $('#draft').hidden = true; drafting = false; prev = performance.now(); snd.play('build') }
$('#call').onclick = e => { const b = e.target.closest('button'); if (b) { if (tryIt(g.cmd.answer(ui.side, b.dataset.y === '1'), 'cash')) $('#call').hidden = true } }
$('#zoom').onclick = e => { const z = e.target.dataset.z; if (z === '0') view.goto(null, null, 0, .5); else if (z) view.zoom(+z, innerWidth / 2, innerHeight / 2) }

function pickAt(px, py, touch) {
  const d = o => { const [a, b] = view.at(o.x, o.y, view.alt && o.w ? view.alt(o) : 0); return Math.hypot(a - px, b - py) }, near = (list, r) => list.map(o => [o, d(o)]).filter(o => o[1] < r).sort((a, b) => a[1] - b[1])[0]?.[0]
  if (g.crate && d(g.crate) < 30) return { crate: true }
  const pin = view.pinAt?.(px, py); if (pin && !g.shots.some(q => q.side !== ui.side && q.wait <= 0 && d(q) < 20)) return { pin }
  const rig = near(g.rigs, touch ? 26 : 30)
  const base = near(g.bases, touch ? 24 : 26), shot = near(g.shots.filter(q => q.side !== ui.side && q.wait <= 0 && !q.claimed), touch ? 30 : 24)
  if (shot && (!base || d(shot) < d(base) || base.side === ui.side && d(shot) < 18)) return { shot }
  return base ? { base } : rig ? { rig } : {}
}
const cv = $('#map')
const pts = new Map(); let drag = null
const free = () => !ui.menu && !flying && !drafting
cv.addEventListener('pointerdown', e => {
  if (!free()) return
  const touch = e.pointerType === 'touch'; pts.set(e.pointerId, [e.clientX, e.clientY]); if (e.button) return
  const h = paused || g.over ? {} : pickAt(e.clientX, e.clientY, touch); drag = { x: e.clientX, y: e.clientY, moved: pts.size > 1, h }
  try { cv.setPointerCapture(e.pointerId) } catch {}
  if (h.crate) { drag.h = null; return tryIt(g.cmd.crate(ui.side), 'cash') }
  if (h.shot) { drag.h = null; if (tryIt(g.cmd.intercept(ui.side, h.shot.id), 'sam')) learn('shoot') }
})
cv.addEventListener('pointerup', e => {
  pts.delete(e.pointerId); const d = drag; drag = null; if (!d || d.moved || !d.h || !free() || paused || g.over) return
  const { base, rig, pin } = d.h
  if (pin) { snd.play('click'); return station.place(pin.name) }
  if (rig) { if (rig.side === ui.side) return flash(`${rig.name} pays you $${g.rigPay(ui.side).toFixed(1)} per second`); if (tryIt(g.cmd.heli(ui.side, rig.id), 'heli')) learn('rig'); return }
  if (!base) return closePanel()
  if (base.side === ui.side) { if (ui.sel !== base.id) tile = null; ui.sel = base.id; panelKey = ''; panel(); snd.play('click') } else fire(base.id)
})
cv.addEventListener('pointercancel', e => { pts.delete(e.pointerId); drag = null })
cv.addEventListener('wheel', e => { e.preventDefault(); if (free()) view.zoom(Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0016)), e.clientX, e.clientY) }, { passive: false })
cv.addEventListener('contextmenu', e => { e.preventDefault(); if (ui.menu) return; const h = pickAt(e.clientX, e.clientY); if (h.base && free()) { tile = null; ui.sel = h.base.id; panelKey = ''; panel() } })
cv.addEventListener('pointermove', e => {
  if (!free()) return
  const p = pts.get(e.pointerId)
  if (p) {
    const o = [...pts].find(q => q[0] !== e.pointerId)?.[1]
    if (o) { const a = Math.hypot(p[0] - o[0], p[1] - o[1]), b = Math.hypot(e.clientX - o[0], e.clientY - o[1]); if (drag) drag.moved = true; if (a > 8) view.zoom(b / a, (e.clientX + o[0]) / 2, (e.clientY + o[1]) / 2) }
    else if (drag && (drag.moved || Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 7)) { drag.moved = true; view.pan(e.clientX - p[0], e.clientY - p[1]); cv.style.cursor = 'grabbing' }
    p[0] = e.clientX; p[1] = e.clientY; if (drag?.moved) return
  }
  if (e.pointerType === 'touch') return; const h = pickAt(e.clientX, e.clientY); ui.hover = h.base?.id ?? h.rig?.id ?? null; cv.style.cursor = h.base || h.shot || h.crate || h.rig || h.pin ? h.shot ? 'crosshair' : 'pointer' : 'grab' })
cv.addEventListener('pointerleave', () => { ui.hover = null })
$('#qty').onclick = e => { if (e.target.dataset.q) { qty = +e.target.dataset.q; snd.play('click') } }
$('#mute').onclick = () => { snd.unlock(); $('#mute').textContent = snd.toggle() ? 'Sound on' : 'Sound off' }
$('#mute').textContent = snd.isOn() ? 'Sound on' : 'Sound off'
const setPause = v => { if (ui.menu || g.over || drafting && v) return; paused = v; $('#pause').textContent = v ? 'Resume' : 'Pause'; snd.music(!v); $('#hint').textContent = v ? 'Paused' : '' }
$('#pause').onclick = () => setPause(!paused); $('#quit').onclick = toMenu
document.addEventListener('visibilitychange', () => { if (document.hidden) setPause(true) })
addEventListener('keydown', e => {
  if (ui.menu || e.repeat || e.ctrlKey || e.metaKey) return
  const k = e.key.toLowerCase()
  if (flying) { if (k === 'escape') $('#abort').click(); return }
  if (drafting) { if ('123'.includes(k)) $(`.card[data-i="${k - 1}"]`)?.click(); return }
  const mv = { arrowleft: [70, 0], arrowright: [-70, 0], arrowup: [0, 70], arrowdown: [0, -70] }[k]; if (mv) return view.pan(...mv)
  if (k === '+' || k === '=') return view.zoom(1.3, innerWidth / 2, innerHeight / 2); if (k === '-') return view.zoom(.77, innerWidth / 2, innerHeight / 2)
  if (k === 'g') return manGun()
  if ('12345678'.includes(k)) $(`.arm[data-w=${Object.keys(ARM)[k - 1]}]`).click()
  else if (k === 'q' && !paused) special('a'); else if (k === 'w' && !paused) special('b'); else if (k === 'e' && !paused) special('c'); else if (k === 'escape') { if (arm === 'super') setArm('drone'); else closePanel() }
  else if (k === ' ' && document.activeElement?.tagName !== 'BUTTON') { e.preventDefault(); setPause(!paused) }
})
document.querySelectorAll('.side').forEach(b => b.onclick = () => start(b.dataset.side))
const setLevel = l => { level = localStorage.ccLevel = l; document.querySelectorAll('#level button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l)) }
$('#level').onclick = e => { if (e.target.dataset.l) setLevel(e.target.dataset.l) }; setLevel(['easy', 'normal', 'hard'].includes(level) ? level : 'normal')
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(layout, 80) })

const NAME = { us: 'USA', cu: 'Cuba' }
function handle(e) {
  view.event(e, ui.side); if (ui.menu) return
  const me = e.side === ui.side
  switch (e.type) {
    case 'boom': snd.play({ ace: 'hyper', buster: 'hyper', rod: 'boom', sea: 'cruise', decoy: 'drone', emp: 'cruise' }[e.w] || e.w, e.miss || e.w === 'decoy' ? .4 : 1); break
    case 'blackout': snd.play('power'); say(`${e.base.name} has no power`, e.side); if (e.base.side === ui.side) flash(`Blackout in ${e.base.name}: plants and air defense are off`); break
    case 'smash': if (e.base.side === ui.side) flash(`${e.base.name}: ${SIDES[ui.side].names[e.kind].toLowerCase()} hit`); break
    case 'upgrade': case 'city': if (!me) { if (e.type === 'city') say(`${NAME[e.side]} grew ${e.base.name}`, e.side) } else snd.play('level', .6); break
    case 'neworder': if (me) { orderBox(); snd.play('news') } break
    case 'order': if (me) { const o = e.o, got = o.cash ? `+$${o.cash}` : o.fuel ? `+${o.fuel} fuel` : `+${o.stock[1]} ${ARM[o.stock[0]][0].toLowerCase()}`; orderBox(o, got); snd.play('cash'); say(`Order done: ${got}`, 'gold') } break
    case 'defcon': defcon(e); break
    case 'kill': if (e.manual && me) { streak = streakT > 0 ? streak + 1 : 1; streakT = 3.4; const v = 3 * Math.min(10, streak) + (e.w === 'ace' ? 40 : 0); g.sides[ui.side].money += v; view.float(e.x, e.y, streak > 1 ? `x${streak}  +$${v}` : `+$${v}`, '#ffd166'); snd.play('kill', 1, 1 + Math.min(.8, streak * .07)); snd.play('tick', 1, 1 + Math.min(1.4, streak * .12)); if (streak === 10) medal('eyes'); if (streak === 5 || streak === 10 || streak === 20) flash({ 5: 'x5. Sharp eyes', 10: 'x10. Untouchable', 20: 'x20. Are you human?' }[streak]) } else snd.play('kill', .5); break
    case 'news': $('#wire').hidden = true; $('#wire p').textContent = e.n.h; $('#wire small').textContent = e.n.s; void $('#wire').offsetWidth; $('#wire').hidden = false; wireT = 6.5; snd.play('news'); say(e.n.h, 'gold'); break
    case 'call': { const c = g.call; $('#call').innerHTML = `<h2>${c.h}</h2><p>${c.s}</p><button data-y="1">${c.a[0]}</button><button data-y="0">${c.b[0]}</button><div class="left"></div>`; $('#call').hidden = false; snd.play('news'); break }
    case 'answer': $('#call').hidden = true; if (e.note[0] === 'H') medal('flip'); if (e.note) { flash(e.note); snd.play(e.note[0] === 'H' ? 'cash' : 'no') } break
    case 'draft': openDraft(); break
    case 'perk': if (!me) say(`${NAME[e.side]} upgraded: ${PERKS[e.id].name}`, e.side); break
    case 'heli': say(`${NAME[e.side]}: squad heading to ${e.rig.name}`, e.side); if (!me && e.rig.side === ui.side) flash(`Enemy squad going for ${e.rig.name}. Shoot it down`); break
    case 'capture': say(`${NAME[e.side]} took ${e.rig.name}`, e.side); snd.play(me ? 'cash' : 'no'); if (g.rigs.every(r => r.side === ui.side)) medal('oil'); break
    case 'raid': case 'burn': snd.play('cruise'); break
    case 'ace': if (!me) { flash(`Ace drone heading for ${e.base.name}. Only you can stop it`); snd.play('alarm') } break
    case 'sabotage': if (!me) { flash(`Ace got through: ${e.base.name} lost its ${SIDES[e.base.side].names[e.kind].toLowerCase()}`) } break
    case 'sam': if (!e.manual) snd.play('sam'); break
    case 'launch': if (!me) snd.play('launch'); say(`${NAME[e.side]}: ${e.n} ${ONE[e.w]}${e.n > 1 ? 's' : ''} at ${e.base.name}`, e.side); break
    case 'special': { const n = SIDES[e.side].specials[e.k].name; say(`${NAME[e.side]}: ${n}`, e.side); if (e.k === 'c') { snd.play(e.side === 'us' ? 'rods' : 'crickets'); if (!me) flash(e.side === 'us' ? `Rods from orbit are falling on ${e.base.name}` : 'Cricket cannon: every US city is stunned'); break } snd.play(e.k === 'b' ? 'power' : 'alarm'); if (!me) flash(e.side === 'us' ? e.k === 'a' ? 'Carrier strike inbound' : 'Cyber op: your air defense is offline' : e.k === 'a' ? 'Mosquito fleet inbound' : 'Cuba went dark: most shots will miss'); break }
    case 'fall': say(`${e.base.name} is out`, e.side); snd.play('hyper'); if (e.base.side === ui.side) { flash(`${e.base.name} is down. Rebuild it or lose HQ armor`) } break
    case 'storm': say(`Hurricane ${e.name} is crossing the strait`, 'gold'); flash(`Hurricane ${e.name}: drones and air defense go down inside it`); break
    case 'drop': say('Supply crate afloat. Tap it first.', 'gold'); break
    case 'crate': say(`${NAME[e.side]} grabbed $${e.v}`, e.side); break
    case 'over': endAt = 1.7; snd.music(false); snd.play(e.win === ui.side ? 'win' : 'lose'); break
  }
}
// orders from HQ and the escalation clock
function orderBox(done, got) { const o = done || g.sides[ui.side].order, el = $('#order'); el.hidden = !o; if (!o) return; const pay = got || (o.cash ? `$${o.cash}` : o.fuel ? `${o.fuel} fuel` : `${o.stock[1]} ${ARM[o.stock[0]][0].toLowerCase()}`), html = `<small>${done ? 'Order done' : 'Order from HQ'}</small><b>${o.h}</b><span class="track"><i style="width:${Math.min(100, (done ? 1 : o.have / o.n) * 100)}%"></i></span><span class="pay">${done ? pay : `${o.have}/${o.n}  Pays ${pay}`}</span>`; el.classList.toggle('done', !!done); if (el.dataset.h !== html) { el.innerHTML = html; el.dataset.h = html } if (done) setTimeout(() => { if (!g.sides[ui.side].order) el.hidden = true }, 3200) }
let defT = 0
function defcon(e) { const el = $('#defcon'), say = { 3: 'Blockade. Enemy yards and jammers are coming', 2: `Open war. ${SIDES[ui.side].specials.c.name} is ready`, 1: 'Last hour. Every hit does far more' }[e.n]; el.innerHTML = `<b>DEFCON ${e.n}</b><span>${say}</span>`; el.hidden = true; void el.offsetWidth; el.hidden = false; defT = 4; snd.play('alarm'); snd.play('far', 1) }
const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`
const set = (el, v) => { if (el.textContent !== v) el.textContent = v }
function hud() {
  const S = g.sides[ui.side]
  for (const [s, n] of [['us', 'Us'], ['cu', 'Cu']]) { const v = Math.ceil(g.integrity(s) * 100); $('#hp' + n).style.width = v + '%'; set($('#pct' + n), String(v)) }
  const left = Math.max(0, MATCH - g.t); set($('#clock'), mmss(left)); $('#clock').className = left < 60 ? 'late' : ''
  cashShown += (S.money - cashShown) * .18; if (Math.abs(S.money - cashShown) < 1) cashShown = S.money; set($('#cash'), '$' + Math.floor(cashShown)); set($('#income'), `+$${g.income(ui.side).toFixed(1)} per sec`)
  { const cap = g.fuelCap(ui.side), G = g.grid(ui.side), low = G.need > G.make; set($('#fuel'), String(Math.floor(S.fuel))); set($('#fuelRate'), `+${g.fuelRate(ui.side).toFixed(1)}, holds ${cap}`); $('.res.fuel').classList.toggle('low', S.fuel < 12); $('.res.fuel i').style.width = S.fuel / cap * 100 + '%'; set($('#grid'), `${G.need}/${G.make}`); set($('#gridNote'), low ? `Low: work at ${Math.round(G.k * 100)}%` : 'Power in use'); $('.res.grid').classList.toggle('low', low); $('.res.grid i').style.width = Math.min(100, G.need / G.make * 100) + '%' }
  set($('#dc'), 'DEFCON ' + g.defcon); $('#dc').dataset.n = g.defcon; if (S.order) orderBox()
  const am = g.ammoMax(ui.side); if ($('#ammo').children.length !== am) $('#ammo').innerHTML = '<i></i>'.repeat(am)
  ;[...$('#ammo').children].forEach((i, n) => i.className = n < S.ammo ? 'on' : '')
  set($('#rank'), 'Level ' + (S.level + 1)); $('#xp i').style.width = Math.min(100, S.xp / g.need(ui.side) * 100) + '%'
  const chips = []; for (const k of ['us', 'cu']) { const q = g.sides[k], good = v => (v > 1) === (k === ui.side) ? 'good' : 'bad'; for (const m of q.mods) for (const [f, l] of [['income', 'income'], ['prod', 'factories'], ['dmg', 'damage'], ['grid', 'power']]) if (m[f]) chips.push([good(m[f]), `${NAME[k]} ${l} x${m[f]} ${Math.ceil(m.t)}s`]); if (q.jam > 0) chips.push([good(0), `${NAME[k]} air defense off ${Math.ceil(q.jam)}s`]); if (q.dark > 0) chips.push([good(2), `Cuba dark ${Math.ceil(q.dark)}s`]) } if (g.oil > 0) chips.push(['good', `Oil x3 ${Math.ceil(g.oil)}s`]); if (g.truce > 0) chips.push(['good', `No launches ${Math.ceil(g.truce)}s`])
  const html = chips.map(c => `<span class="${c[0]}">${c[1]}</span>`).join(''); if ($('#mods').dataset.h !== html) { $('#mods').innerHTML = html; $('#mods').dataset.h = html }
  if (g.call) $('#call .left').style.transform = `scaleX(${g.call.t / 12})`
  { const b = $('.arm.fpv'), rdy = S.sortie <= 0 && S.stock.drone >= SORTIE_DRONES; b.classList.toggle('ready', rdy); b.setAttribute('aria-pressed', arm === 'fpv'); set(b.querySelector('.n'), S.sortie > 0 ? Math.ceil(S.sortie) + 's' : 'GO'); set(b.querySelector('.s'), S.sortie <= 0 && !rdy ? `Needs ${SORTIE_DRONES} drones` : 'Fly in 3D'); b.querySelector('em').style.transform = `scaleX(${1 - Math.min(1, S.sortie / SORTIE_CD)})` }
  document.querySelectorAll('.arm:not(.fpv)').forEach(b => { const w = b.dataset.w, A = WEAPON[w], n = g.live(ui.side).reduce((s, c) => s + c.build.filter(m => m.kind === A.from && m.lv >= A.lv).length, 0), full = S.stock[w] >= A.cap; b.classList.toggle('locked', !n && !S.stock[w]); b.setAttribute('aria-pressed', w === arm); set(b.querySelector('.n'), String(S.stock[w])); b.querySelector('em').style.transform = `scaleX(${full ? 1 : n ? S.prog[w] : 0})`
    set(b.querySelector('.s'), !n ? `Needs ${SIDES[ui.side].names[A.from].toLowerCase()}${A.lv > 1 ? ' level 2' : ''}` : full ? 'Storage full' : S.prog[w] >= 1 ? 'Out of cash' : `${A.fuel} fuel each`) })
  document.querySelectorAll('#qty button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === qty))
  document.querySelectorAll('.sp').forEach(b => { const k = b.dataset.k, c = S.cd[k], lock = k === 'c' && g.t < SUPER_AT; b.classList.toggle('ready', c <= 0 && !lock); b.setAttribute('aria-pressed', k === 'c' && arm === 'super'); set(b.querySelector('small'), lock ? `DEFCON 2, ${mmss(SUPER_AT - g.t)}` : c > 0 ? Math.ceil(c) + 's' : 'Ready') })
  if (ui.sel) panel()
}
function hints(dt) {
  if (flashT > 0) { flashT -= dt; return }
  const inc = g.shots.some(q => q.side !== ui.side && q.wait <= 0)
  let t = ''
  const S = g.sides[ui.side], G = g.grid(ui.side)
  if (!learned.has('build')) t = ui.sel ? 'Pick a building for the empty plot' : 'Tap one of your cities to build'
  else if (!learned.has('fire')) t = 'Now tap an enemy city to launch drones'
  else if (arm === 'super') t = 'Tap the enemy city to hit from orbit'
  else if (!learned.has('rig') && g.t > 12) t = `Tap an oil rig to take it: $${HELI_COST}, pays cash and fuel all game`
  else if (!learned.has('shoot') && inc) t = 'Tap an incoming track to shoot it down'
  else if (G.need > G.make) t = `Not enough power: everything works at ${Math.round(G.k * 100)}%. Build a power station`
  else if (S.fuel < 6) t = 'Fuel is out. Take a rig or build a refinery'
  else if (!learned.has('pilot') && S.sortie <= 0 && S.stock.drone >= SORTIE_DRONES) t = 'Pilot strike is ready. Pick it, then tap an enemy city'
  else if (S.money > 520 && !ui.sel) t = `$${Math.floor(S.money / 10) * 10} is lying around. Grow a city or upgrade a plant`
  set($('#hint'), t)
}
function frame(now) {
  const dt = Math.min(.1, (now - prev) / 1000); prev = now
  if (!paused && !flying?.on) {
    if (flying || drafting) acc = 0; else acc += dt * speed
    streakT -= dt; if (defT > 0 && (defT -= dt) <= 0) $('#defcon').hidden = true; if (wireT > 0 && (wireT -= dt) <= 0) $('#wire').hidden = true
    while (acc >= STEP && !drafting) { g.step(STEP); acc -= STEP }
    for (const e of g.events) handle(e); g.events.length = 0
    if (ui.menu) { if (g.over) demo() } else {
      snd.loop('sea', true); raidCheck(); station.frame(dt); snd.setHeat(g.t / MATCH + (1 - Math.min(g.integrity('us'), g.integrity('cu'))) * .4); hud(); hints(dt)
      const danger = g.shots.filter(q => q.side !== ui.side).length > 8; if (danger && (alarm -= dt) <= 0) { snd.play('alarm'); alarm = 9 }
      if (g.over && endAt > 0 && (endAt -= dt) <= 0) finish()
    }
    view.draw(g, ui, dt)
  }
  requestAnimationFrame(frame)
}

function result() { const w = g.over.win; return w === ui.side ? 'win' : w ? 'lose' : 'draw' }
function finish() {
  closePanel(); $('#hint').textContent = ''; $('#raid').hidden = true
  { const w = g.over.win === ui.side; xp((w ? 300 : 90) * { easy: .6, normal: 1, hard: 1.6 }[level]); if (w) { medal('win'); if (!prof.wins.includes(ui.side)) { prof.wins.push(ui.side); store() } if (prof.wins.length > 1) medal('both'); if (!g.sides[ui.side].stats.lost) medal('clean'); if (g.t < 300) medal('fast'); if (level === 'hard') medal('warlord') } }
  view.draw(g, ui, 0) // the 3D buffer is only readable right after a draw
  const c = $('#card'), x = c.getContext('2d'), S = g.sides[ui.side], r = result(), col = view.C[ui.side], src = view.world ? $('#world') : $('#map')
  const s = Math.max(1200 / src.width, 675 / src.height), w = src.width * s, h = src.height * s
  x.fillStyle = '#07101b'; x.fillRect(0, 0, 1200, 675); x.globalAlpha = .5; x.drawImage(src, (1200 - w) / 2, (675 - h) / 2, w, h); x.globalAlpha = 1
  const gr = x.createLinearGradient(0, 0, 900, 0); gr.addColorStop(0, '#07101bf5'); gr.addColorStop(1, '#07101b30'); x.fillStyle = gr; x.fillRect(0, 0, 1200, 675)
  x.textAlign = 'left'; x.fillStyle = '#e9f0f8'; x.font = '900 46px Sofia'; x.fillText('CUBA COMMAND', 60, 88)
  const head = r === 'draw' ? 'CEASEFIRE' : `${NAME[g.over.win].toUpperCase()} WINS`; x.fillStyle = r === 'draw' ? '#ffd166' : view.C[g.over.win]; x.font = '900 210px Sofia'; const fit = Math.min(1, 1080 / x.measureText(head).width); x.font = `900 ${210 * fit}px Sofia`; x.fillText(head, 54, 310)
  x.fillStyle = '#e9f0f8'; x.font = '400 40px Sofia'
  const how = g.over.why === 'hq' ? `${g.over.win === 'us' ? 'Havana' : 'Miami'} HQ fell in ${mmss(g.t)}` : 'Time ran out, strength decided it'
  x.fillText(`I played ${NAME[ui.side]} on ${{ easy: 'Intern', normal: 'General', hard: 'Warlord' }[level]}. ${how}.`, 60, 380)
  ;[['launched', S.stats.launched], ['hits', S.stats.hits], ['shot down', S.stats.shot], ['bases lost', S.stats.lost]].forEach(([t, v], i) => { x.fillStyle = col; x.font = '400 74px Spline'; x.fillText(v, 60 + i * 270, 530); x.fillStyle = '#93a7bf'; x.font = '400 32px Sofia'; x.fillText(t, 60 + i * 270, 578) })
  x.font = '400 24px Sofia'; x.fillStyle = '#93a7bf'; x.fillText('Arcade parody', 60, 640)
  $('#counted').textContent = ''; const won = g.over.win === ui.side, mine = NAME[ui.side]
  report(won).then(s => { tug(s); $('#counted').textContent = s.counted ? `Your win counts. All players: USA ${s.us.toLocaleString('en-US')}, Cuba ${s.cu.toLocaleString('en-US')}` : `All players: USA ${s.us.toLocaleString('en-US')}, Cuba ${s.cu.toLocaleString('en-US')}. ${won ? 'Matches under a minute do not count' : `Win to add a point for ${mine}`}` }).catch(() => {})
  $('#end').showModal(); lift()
}
$('#end').addEventListener('cancel', e => { e.preventDefault(); toMenu() })
$('#again').onclick = () => start(ui.side); $('#swap').onclick = () => start(other(ui.side))
$('#save').onclick = () => $('#card').toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'cuba-command.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000) })
$('#post').onclick = () => {
  const r = result(), live = !/^(localhost|127\.)/.test(location.hostname)
  const t = `${r === 'win' ? `I won as ${NAME[ui.side]}` : r === 'lose' ? `I lost as ${NAME[ui.side]}` : 'I got a ceasefire'} in CUBA COMMAND. ${g.sides[ui.side].stats.shot} shot down, ${g.sides[ui.side].stats.lost} bases lost.${score && score.us + score.cu ? ` All players: USA ${score.us}, Cuba ${score.cu}.` : ''} Pick a side:`
  open(`https://x.com/intent/post?text=${encodeURIComponent(t)}${live ? '&url=' + encodeURIComponent(location.origin) : ''}`, '_blank', 'noopener')
}
if (/^(localhost|127\.)/.test(location.hostname)) window.__cc = { snd, sortie, get flying() { return flying }, get g() { return g }, get ui() { return ui }, start, finish, manGun, get view() { return view }, get raid() { return raidBase }, set speed(v) { speed = v }, setArm }
rankBtn(); demo(); layout(); requestAnimationFrame(frame); upgrade(); pull(); fromHash()
