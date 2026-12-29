// War Markets, Live Intel and the hidden admin panel. Talks to /api of the same site.
import { COLOR, placeOf } from './side.js'
const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), num = n => Math.floor(n).toLocaleString('en-US'), pct = p => p > .99 ? '99%' : p < .01 ? '1%' : Math.round(p * 100) + '%'
const compact = n => n >= 1e6 ? (n / 1e6).toFixed(n < 1e7 ? 1 : 0) + 'M' : n >= 1e4 ? Math.round(n / 1e3) + 'K' : num(n), safe = u => /^https:\/\//.test(u) ? esc(u) : '#'
const ago = t => { const m = Math.max(0, (Date.now() - t) / 6e4); return m < 1 ? 'now' : m < 60 ? `${m | 0} min ago` : m < 1440 ? `${m / 60 | 0} h ago` : `${m / 1440 | 0} d ago` }, left = t => { const m = (t - Date.now()) / 6e4; return m <= 0 ? 'Closed' : m < 60 ? `${Math.ceil(m)} min left` : m < 2880 ? `${m / 60 | 0} h ${m % 60 | 0} min left` : `${m / 1440 | 0} days left` }
let room = null, me = null, intel = null, tab = 'markets', pick = null, stake = 0, timer = 0, busy = false, note = '', seen = 0, onScore = () => {}
let session = localStorage.ccSession || ''
export const setScoreHook = f => { onScore = f }
async function api(path, body, auth = session) {
  const r = await fetch('/api/' + path, body ? { method: 'POST', headers: { 'content-type': 'application/json', ...(auth && { authorization: 'Bearer ' + auth }) }, body: JSON.stringify(body) } : auth ? { headers: { authorization: 'Bearer ' + auth } } : {})
  const d = await r.json().catch(() => ({ error: 'The server did not answer' })); if (!r.ok) throw Object.assign(new Error(d.error || 'The server did not answer'), { code: r.status }); return d
}
const say = t => { note = t; const n = $('#hub .note'); if (n) n.textContent = t }
const keep = t => { session = t; t ? localStorage.ccSession = t : localStorage.removeItem('ccSession') }
async function loadMe() { if (!session) { me = null; return } try { me = await api('me') } catch (e) { if (e.code === 401) { keep(''); me = null } } }
async function load() {
  if (tab === 'admin') return
  try { if (tab === 'intel') { [intel, room] = await Promise.all([api('intel', null, ''), room || api('room', null, '')]) } else { room = await api('room', null, ''); onScore(room.score) } await loadMe(); draw() } catch (e) { say(e.message) }
}
export function openHub(t = 'markets', id = null, s = null) { if (id && s !== null) { pick = { id, side: s }; stake = 100 } tab = t; const d = $('#hub'); if (!d.open) d.showModal(); draw(); load(); clearInterval(timer); let n = 0; timer = setInterval(() => { if (document.hidden) return; if (tab === 'intel' ? ++n % 8 === 0 : true) load() }, 7000); if (id) setTimeout(() => document.getElementById('m-' + id)?.scrollIntoView({ block: 'center' }), 900) }
$('#hub').addEventListener('close', () => { clearInterval(timer); if (location.hash) history.replaceState(null, '', location.pathname) })

// --- wallets ---
const wallets = () => [['Phantom', window.phantom?.solana?.isPhantom && window.phantom.solana], ['Solflare', window.solflare?.isSolflare && window.solflare]]
async function connect(name) {
  const p = wallets().find(w => w[0] === name)?.[1]
  if (!p) { const u = encodeURIComponent(location.origin + '/#markets'), ref = encodeURIComponent(location.origin); if (/android|iphone|ipad/i.test(navigator.userAgent)) location.href = name === 'Phantom' ? `https://phantom.app/ul/browse/${u}?ref=${ref}` : `https://solflare.com/ul/v1/browse/${u}?ref=${ref}`; else open(name === 'Phantom' ? 'https://phantom.com/download' : 'https://solflare.com/download', '_blank', 'noopener'); return }
  try { say('Approve the free signature in your wallet'); const c = await p.connect(), w = (c?.publicKey || p.publicKey).toString(), n = await api('nonce', { wallet: w }, ''), s = await p.signMessage(new TextEncoder().encode(n.message), 'utf8'), b = s.signature || s; keep((await api('login', { nonce: n.nonce, sig: btoa(String.fromCharCode(...b)) }, '')).token); say('Signed in'); await load() } catch (e) { say(e.code === 4001 ? 'You declined the signature. Nothing happened' : e.message || 'The wallet did not answer') }
}
const limit = m => { if (!me) return m.mode === 'chips' ? 1000 : 0; if (m.mode === 'chips') return me.chips; return Math.max(0, Math.floor(me.balance || 0) - (me.bets.find(b => b.market === m.id && b.mode === 'token')?.w || 0)) }
const unit = m => m.mode === 'token' ? room.token?.symbol || 'tokens' : 'chips'
// parimutuel: your stake back plus your share of the other side
const wouldGet = (m, side, w) => w + w / (m.pool[side] + w) * m.pool[1 - side]
async function bet(m) {
  if (busy) return; busy = true
  try { if (!session) { keep((await api('guest', {}, '')).token) } await api('bet', { market: m.id, side: pick.side, w: stake }); note = `${num(stake)} on ${pick.side ? m.b : m.a}. Good luck`; pick = null; await load() } catch (e) { say(e.message); await loadMe() } busy = false
}
const post = (text, hash) => open(`https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(location.origin + '/' + hash)}`, '_blank', 'noopener')

// --- drawing ---
const spark = (m) => { const h = m.hist.length > 1 ? m.hist : [[0, m.p], [1, m.p]], a = h[0][0], z = Math.max(room.now, h.at(-1)[0]), X = t => (t - a) / (z - a || 1) * 200, pts = []; h.forEach(([t, p], i) => { if (i) pts.push(`${X(t).toFixed(1)},${(44 - h[i - 1][1] * 40).toFixed(1)}`); pts.push(`${X(t).toFixed(1)},${(44 - p * 40).toFixed(1)}`) }); pts.push(`200,${(44 - m.p * 40).toFixed(1)}`); return `<svg class="spark" viewBox="0 0 200 48" preserveAspectRatio="none" aria-hidden="true"><path d="M0,24H200" stroke="#22364f" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/><polyline points="${pts.join(' ')}" fill="none" stroke="#ffd166" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>` }
function card(m) {
  const openNow = m.status === 'open', mine = me?.bets.find(b => b.market === m.id && b.mode === m.mode), on = pick?.id === m.id, mx = limit(m), ended = { closed: 'Bets closed, waiting for the result', settling: 'Checking balances', settled: `Result: ${m.outcome === 0 ? m.a : m.b}`, cancelled: 'Cancelled, stakes returned' }[m.status]
  const st = mine && { live: 'In play', held: 'Holding, being paid', won: `Won ${num(mine.pay)}`, lost: 'Lost', burned: 'Void: sold before the result', refund: 'Returned' }[mine.status]
  return `<article id="m-${esc(m.id)}" class="mk ${m.kind} ${openNow ? '' : 'done'}"><header><h3>${esc(m.q)}</h3><b>${pct(m.p)}<small>${esc(m.a)}</small></b></header>${spark(m)}
  <div class="sidesrow"><button class="yes" data-pick="0" data-id="${esc(m.id)}" aria-pressed="${on && pick.side === 0}" ${openNow ? '' : 'disabled'}>${esc(m.a)} ${pct(m.p)}</button><button class="no" data-pick="1" data-id="${esc(m.id)}" aria-pressed="${on && pick.side === 1}" ${openNow ? '' : 'disabled'}>${esc(m.b)} ${pct(1 - m.p)}</button></div>
  ${on && openNow ? m.mode === 'token' && !me?.wallet ? '<p class="info">Connect a wallet that holds the token to back a side here.</p>' : `<div class="slip"><label>Stake, ${esc(unit(m))}<input type="number" inputmode="numeric" min="1" max="${mx}" value="${stake || ''}"></label><div class="quick">${[.1, .25, .5, 1].map(f => `<button data-f="${f}">${f === 1 ? 'Max' : f * 100 + '%'}</button>`).join('')}</div><p class="get"></p><button class="go" data-bet ${busy ? 'disabled' : ''}>Back ${esc(pick.side ? m.b : m.a)}</button></div>` : ''}
  ${mine ? `<p class="mine">You: ${num(mine.w)} on ${esc(mine.side ? m.b : m.a)}. ${st}<button data-share="${esc(m.id)}">Share bet</button></p>` : ''}
  <footer><span>${ended || left(m.closes)}</span><span>${m.people} ${m.people === 1 ? 'player' : 'players'}, ${compact(m.pool[0] + m.pool[1])} ${esc(unit(m))}</span>${m.pm ? `<a href="${safe(m.pm.url)}" target="_blank" rel="noopener noreferrer">Polymarket ${pct(m.pm.p)}</a>` : ''}</footer><details><summary>Rules</summary><p>${esc(m.rules)}</p></details></article>`
}
function account() {
  const t = room.token; if (me?.wallet) return `<section class="box acct"><h3>${esc(me.name)}</h3><p class="big">${t ? me.balance === null ? 'Checking' : `${num(me.balance)} ${esc(t.symbol)}` : num(me.chips) + ' chips'}</p><p>${t ? me.note || 'Your weight on every market. Tokens never leave your wallet.' : 'Token is not out yet, so markets run on free chips.'}</p>${t ? `<p>${num(me.chips)} chips for the global round</p>` : ''}<button data-out>Sign out</button></section>`
  return `<section class="box acct"><h3>${me ? esc(me.name) : 'You play as a guest'}</h3><p class="big">${num(me ? me.chips : 1000)} chips</p><p>${t ? 'Chips work on the global round. Other markets need a wallet that holds the token.' : 'Free Recruit chips, no value, just for the leaderboard.'}</p><div class="wal">${wallets().map(([n, p]) => `<button data-wallet="${n}">${p ? 'Connect' : 'Get'} ${n}</button>`).join('')}</div><p>The wallet signs one free text message. No transaction, no approval, no tokens sent.</p></section>`
}
function markets() {
  if (!room) return '<p class="info">Loading markets</p>'
  const fresh = seen, max = Math.max(0, ...room.feed.map(f => f.at)); seen = max; const name = id => room.markets.find(m => m.id === id)
  return `<div class="cols"><div class="list">${room.markets.map(card).join('')}</div><aside>${account()}
  ${room.pool ? `<section class="box"><h3>Prize wallet</h3><p class="big">${room.pool.sol === null ? 'Unavailable' : room.pool.sol.toFixed(2) + ' SOL'}</p><p><a href="https://solscan.io/account/${esc(room.pool.wallet)}" target="_blank" rel="noopener noreferrer">See it on Solscan</a>. The team pays from it by hand.</p></section>` : ''}
  <section class="box"><h3>Live bets</h3><ol class="feed">${room.feed.map(f => { const m = name(f.market); return `<li class="${fresh && f.at > fresh ? 'new' : ''}"><b>${esc(f.name)}</b> ${compact(f.w)} on <span class="${f.side ? 'no' : 'yes'}">${esc(m ? f.side ? m.b : m.a : f.side ? 'NO' : 'YES')}</span><small>${esc(m ? m.q : f.market)}, ${ago(f.at)}</small></li>` }).join('') || '<li>No bets yet. Be the first</li>'}</ol></section>
  <section class="box"><h3>Best forecasters</h3><ol class="lead">${room.leaders.map(l => `<li><span>${esc(l.name)}</span><span>${l.won} of ${l.n}</span><b class="${l.profit < 0 ? 'no' : ''}">${l.profit > 0 ? '+' : l.profit < 0 ? '-' : ''}${compact(Math.abs(l.profit))}</b></li>`).join('') || '<li>Opens after the first result</li>'}</ol></section>
  <section class="box"><h3>How it works</h3><p>Back a side. The odds move with every bet. When the result is in, the winning side gets its stake back and splits the other side in proportion.</p><p>${room.token ? 'Your token balance is your limit on each market. We check it again at the result: sell first and the bet is void.' : 'After the token launches, your limit on each market will be the balance in your wallet, checked again at the result.'}</p><p>Each market opens with a line set by the team and ${compact(room.markets.find(m => m.kind === 'event')?.seed || 1000)} of starting depth per side, so one small bet cannot swing it.</p></section></aside></div>`
}
// headlines as a signal log: one lane per newsroom, the picked one in full size
let story = null
function intelView() {
  if (!intel) return '<p class="info">Tuning in</p>'
  const all = [...intel.notes.map(n => ({ ...n, src: 'Team' })), ...intel.items].sort((a, b) => b.at - a.at); if (!all.length) return '<p class="info">No headlines right now</p>'
  const s = all.find(n => n.title === story) || all[0], span = 24 * 36e5, now = Date.now(), srcs = [...new Set(all.map(n => n.src))], X = t => Math.max(0, 100 - (now - t) / span * 100), hrs = all.filter(n => now - n.at < span).length
  const lanes = srcs.map(q => `<div class="lane" style="--c:${COLOR[q] || '#fff'}"><b>${esc(q)}</b><div>${all.filter(n => n.src === q && now - n.at < span).map(n => `<button data-story="${esc(n.title)}" aria-label="${esc(n.title)}" title="${esc(n.title)}" aria-pressed="${n === s}" style="left:${X(n.at)}%"></button>`).join('')}</div></div>`).join('')
  const ours = new Map((room?.markets || []).filter(m => m.pm).map(m => [m.pm.key, m]))
  return `<div class="log24"><div class="axis"><span>24 h ago</span><span>12 h</span><span>now</span></div>${lanes}</div>
  <div class="cols"><div><article class="lead1" style="--c:${COLOR[s.src] || '#fff'}"><header><b>${esc(s.src)}</b><span>${esc(placeOf(s.title)[0])}</span><time>${ago(s.at)}</time></header><h3>${esc(s.title)}</h3><a href="${safe(s.url)}" target="_blank" rel="noopener noreferrer">Read at ${s.src === 'Team' ? 'the source' : esc(s.src)}</a></article>
  <div class="wall">${all.filter(n => n !== s).slice(0, 18).map(n => `<button data-story="${esc(n.title)}" style="--c:${COLOR[n.src] || '#fff'}"><b>${esc(n.src)}</b><time>${ago(n.at)}</time><span>${esc(n.title)}</span></button>`).join('')}</div></div>
  <aside><section class="box"><h3>What traders expect</h3><ol class="odds2">${intel.odds.slice(0, 12).map(o => `<li style="--p:${o.p * 100}%"><a href="${safe(o.url)}" target="_blank" rel="noopener noreferrer">${esc(o.q)}</a><b>${pct(o.p)}</b>${ours.has(o.key) ? `<small>Our players: ${pct(ours.get(o.key).p)}</small>` : ''}</li>`).join('') || '<li>Not available right now</li>'}</ol><p>Polymarket data, no link to this game.</p></section></aside></div><p class="info">${hrs} headlines in 24 hours from real newsrooms, refreshed every 5 minutes. The "War wire" inside the game is made up.</p>`
}
function draw() {
  const b = $('#hub .body'), f = document.activeElement, typing = b.contains(f) && f.tagName === 'INPUT', top = b.scrollTop, openD = [...b.querySelectorAll('details[open]')].map(d => d.closest('article')?.id)
  document.querySelectorAll('#hub [data-tab]').forEach(t => t.setAttribute('aria-pressed', t.dataset.tab === tab)); b.innerHTML = tab === 'intel' ? intelView() : tab === 'admin' ? adminView() : markets()
  for (const id of openD) if (id) document.getElementById(id)?.querySelector('details')?.setAttribute('open', ''); b.scrollTop = top; if (typing) { const i = b.querySelector('.slip input'); i?.focus() } slip(); $('#hub .note').textContent = note
}
function slip() { const m = room?.markets.find(m => m.id === pick?.id), el = $('#hub .get'); if (!m || !el) return; const mx = limit(m), ok = stake >= 1 && stake <= mx, g = wouldGet(m, pick.side, stake); el.textContent = ok ? `If it lands you get ${num(g)} at the current pool${g < stake + 1 ? '. Nobody is on the other side yet' : ''}` : `You can stake up to ${num(mx)}`; $('#hub [data-bet]').disabled = !ok || busy }

// --- admin, opened with #admin ---
let key = sessionStorage.ccAdmin || '', adm = null
const cmd = async b => { try { const r = await api('admin', b, key); say(b.cmd === 'state' ? '' : 'Done'); if (b.cmd === 'winners') adm.winners = r.winners; else adm = b.cmd === 'state' ? r : await api('admin', { cmd: 'state' }, key); room = null; draw() } catch (e) { if (e.code === 401) { key = ''; sessionStorage.removeItem('ccAdmin'); adm = null; draw() } say(e.message) } }
const utc = t => new Date(t).toISOString().slice(0, 16)
function adminView() {
  if (!adm) return '<form class="box" data-form="key"><h3>Admin</h3><label>Admin token<input type="password" name="key" autocomplete="off" required></label><button class="go">Open</button></form>'
  return `<div class="admin"><section class="box"><h3>Markets</h3>${adm.markets.filter(m => m.kind === 'event').map(m => `<form data-form="resolve" data-id="${esc(m.id)}"><p><b>${esc(m.q)}</b><br>${esc(m.id)}, ${esc(m.status)}, closes ${utc(m.closes)} UTC</p>${m.status === 'open' ? `<label>When it happened, UTC. Later bets are returned<input type="datetime-local" name="at"></label><div class="wal"><button name="o" value="yes">${esc(m.a)}</button><button name="o" value="no">${esc(m.b)}</button><button name="o" value="cancel">Cancel</button></div>` : m.status === 'settled' ? '<button name="o" value="winners">Token winners</button>' : ''}</form>`).join('') || '<p>No markets</p>'}${adm.winners ? `<textarea readonly rows="6">${esc(adm.winners.map(w => `${w.wallet},${w.stake},${w.pay}`).join('\n') || 'No token winners')}</textarea>` : ''}</section>
  <form class="box" data-form="add"><h3>New market</h3><label>Question<input name="q" maxlength="160" required></label><label>Rules: what counts as YES, who confirms<textarea name="rules" rows="3" required></textarea></label><label>Closes, UTC<input type="datetime-local" name="closes" value="${utc(Date.now() + 864e5)}" required></label><label>Opening chance of YES, 2 to 98<input type="number" name="p0" min="2" max="98" value="50" required></label><button class="go">Open market</button></form>
  <form class="box" data-form="news"><h3>Breaking news</h3><label>Headline<input name="title" maxlength="200" required></label><label>Link to the source<input type="url" name="url" required></label><button class="go">Post</button>${adm.notes.map(n => `<p>${esc(n.title)} <button type="button" data-unnews="${n.id}">Remove</button></p>`).join('')}</form>
  <form class="box" data-form="set"><h3>Settings</h3>${Object.entries(adm.settings).map(([k, v]) => `<label>${{ mint: 'Token contract (CA)', symbol: 'Ticker', pool: 'Prize wallet', seed: 'Starting depth per side, tokens' }[k]}<input name="${k}" value="${esc(v)}"></label>`).join('')}<button class="go">Save</button></form></div>`
}
$('#hub').addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target, d = Object.fromEntries(new FormData(f)), kind = f.dataset.form
  if (kind === 'key') { key = d.key.trim(); sessionStorage.ccAdmin = key; return cmd({ cmd: 'state' }) }
  if (kind === 'add') return cmd({ cmd: 'add', q: d.q, rules: d.rules, closes: d.closes + 'Z', p0: d.p0 / 100 })
  if (kind === 'news') return cmd({ cmd: 'news', ...d })
  if (kind === 'set') { for (const [k, v] of Object.entries(d)) if (v !== adm.settings[k]) await cmd({ cmd: 'set', key: k, value: v }); return }
  const o = e.submitter.value, id = f.dataset.id; if (o === 'winners') return cmd({ cmd: 'winners', id }); if (!confirm(`${o === 'cancel' ? 'Cancel' : 'Resolve as ' + e.submitter.textContent}: "${id}"? This cannot be undone.`)) return
  cmd(o === 'cancel' ? { cmd: 'cancel', id } : { cmd: 'resolve', id, outcome: o, at: d.at ? d.at + 'Z' : undefined })
})
$('#hub').addEventListener('input', e => { if (e.target.closest('.slip')) { stake = Math.floor(+e.target.value) || 0; slip() } })
$('#hub').addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return; const d = t.dataset, m = id => room.markets.find(m => m.id === id)
  if ('close' in d) $('#hub').close(); else if (d.tab) { tab = d.tab; note = ''; $('#hub .body').scrollTop = 0; draw(); load() } else if (d.story) { story = d.story; const y = $('#hub .body').scrollTop; draw(); $('#hub .body').scrollTop = Math.min(y, 160) } else if (d.pick) { const s = +d.pick; pick = pick?.id === d.id && pick.side === s ? null : { id: d.id, side: s }; if (pick) stake = Math.max(1, Math.min(limit(m(d.id)), Math.round(limit(m(d.id)) * .1))); note = ''; draw() }
  else if (d.f) { stake = Math.max(1, Math.floor(limit(m(pick.id)) * d.f)); $('#hub .slip input').value = stake; slip() } else if ('bet' in d) bet(m(pick.id)); else if (d.wallet) connect(d.wallet); else if ('out' in d) { keep(''); me = null; pick = null; draw() }
  else if (d.share) { const k = m(d.share), b = me.bets.find(b => b.market === k.id && b.mode === k.mode); post(`I have ${num(b.w)} ${unit(k)} on ${b.side ? k.b : k.a}: "${k.q}"\nThe market says ${k.a} ${pct(k.p)}.`, '#m=' + k.id) } else if (d.unnews) cmd({ cmd: 'unnews', id: +d.unnews })
})
export function fromHash() { const h = location.hash; if (h === '#markets') openHub(); else if (h === '#intel') openHub('intel'); else if (h === '#admin') { openHub('admin'); if (key) cmd({ cmd: 'state' }) } else if (/^#m=[a-z0-9-]+$/.test(h)) openHub('markets', h.slice(3)) }
addEventListener('hashchange', fromHash)
