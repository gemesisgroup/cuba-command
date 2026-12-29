import { DurableObject } from 'cloudflare:workers'
import { b58, readFeeds, readOdds, rpc, balanceOf } from './outside.js'
// One room for everybody: the war score, the prediction markets and the news cache.
// Nothing here can move money. A bet is a number next to a wallet address; tokens stay in the wallet.
// The match score is reported by the page, so it is a fun counter: never attach a prize to it.
const MIN = 60e3, MAX = 3 * 3600e3, LIVE = 8 * 60e3, DAY = 86400e3, WINDOW = 10 * 60e3, FRESH = 5 * 60e3
const day = (t = Date.now()) => new Date(t).toISOString().slice(0, 10), bad = (error, status = 400) => ({ error, status })
const hash = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('')
const token = () => [...crypto.getRandomValues(new Uint8Array(24))].map(b => b.toString(16).padStart(2, '0')).join('')
const short = w => w.slice(0, 4) + '…' + w.slice(-4)
const SETTINGS = ['mint', 'symbol', 'pool', 'seed']

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.sql = ctx.storage.sql; this.hits = new Map(); this.bal = new Map(); this.busy = null
    this.sql.exec(`CREATE TABLE IF NOT EXISTS wins (day TEXT, side TEXT, n INTEGER, PRIMARY KEY (day, side));
      CREATE TABLE IF NOT EXISTS matches (id TEXT PRIMARY KEY, side TEXT, started INTEGER);
      CREATE TABLE IF NOT EXISTS config (k TEXT PRIMARY KEY, v TEXT);
      CREATE TABLE IF NOT EXISTS cache (k TEXT PRIMARY KEY, v TEXT, at INTEGER);
      CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, wallet INTEGER, name TEXT, chips REAL, sess TEXT, refill TEXT);
      CREATE INDEX IF NOT EXISTS users_sess ON users (sess);
      CREATE TABLE IF NOT EXISTS nonces (nonce TEXT PRIMARY KEY, wallet TEXT, msg TEXT, exp INTEGER);
      CREATE TABLE IF NOT EXISTS markets (id TEXT PRIMARY KEY, kind TEXT, q TEXT, rules TEXT, a TEXT, b TEXT, p0 REAL, pm TEXT, opened INTEGER, closes INTEGER, status TEXT, outcome INTEGER, cut INTEGER);
      CREATE TABLE IF NOT EXISTS bets (id INTEGER PRIMARY KEY, market TEXT, user TEXT, mode TEXT, side INTEGER, w REAL, at INTEGER, status TEXT, pay REAL);
      CREATE INDEX IF NOT EXISTS bets_market ON bets (market, mode); CREATE INDEX IF NOT EXISTS bets_user ON bets (user);
      CREATE TABLE IF NOT EXISTS hist (market TEXT, mode TEXT, at INTEGER, p REAL);
      CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, title TEXT, url TEXT, at INTEGER)`)
    ctx.blockConcurrencyWhile(async () => { this.rounds(); await this.plan() })
  }
  all(q, ...a) { return [...this.sql.exec(q, ...a)] }
  one(q, ...a) { return this.all(q, ...a)[0] }
  cfg(k) { return this.one('SELECT v FROM config WHERE k = ?', k)?.v || this.env[{ mint: 'TOKEN_MINT', symbol: 'TOKEN_SYMBOL', pool: 'POOL_WALLET' }[k]] || '' }
  // addresses are only counted in memory, never stored
  allow(key, max) { const now = Date.now(); for (const [k, v] of this.hits) if (now - v[0] > WINDOW) this.hits.delete(k); const h = this.hits.get(key) || [now, 0]; h[1]++; this.hits.set(key, h); return h[1] <= max }

  // --- war score ---
  today(d = day()) { const r = { us: 0, cu: 0 }; for (const q of this.all('SELECT side, n FROM wins WHERE day = ?', d)) r[q.side] = q.n; return r }
  score() { const r = { us: 0, cu: 0, today: this.today() }; for (const q of this.all('SELECT side, SUM(n) AS n FROM wins GROUP BY side')) r[q.side] = q.n; r.live = this.one('SELECT COUNT(*) AS n FROM matches WHERE started > ?', Date.now() - LIVE).n; return r }
  start(side, ip) {
    if (side !== 'us' && side !== 'cu') return bad('Bad side'); if (!this.allow('m' + ip, 40)) return bad('Too many matches', 429)
    const now = Date.now(), id = crypto.randomUUID(); this.sql.exec('DELETE FROM matches WHERE started < ?', now - MAX); this.sql.exec('INSERT INTO matches VALUES (?, ?, ?)', id, side, now); return { id }
  }
  end(id, won, played) {
    if (typeof id !== 'string' || id.length !== 36 || !Number.isFinite(played) || played < 0) return bad('Bad request')
    const m = this.one('SELECT side, started FROM matches WHERE id = ?', id); if (!m) return bad('Unknown match', 409)
    this.sql.exec('DELETE FROM matches WHERE id = ?', id); const took = Date.now() - m.started, counted = won && took >= MIN && took <= MAX && played * 1000 <= took + 5000
    if (counted) { this.sql.exec('INSERT INTO wins VALUES (?, ?, 1) ON CONFLICT (day, side) DO UPDATE SET n = n + 1', day(), m.side); this.mark(this.one('SELECT * FROM markets WHERE id = ?', 'round-' + day())) }
    return { counted, ...this.score() }
  }

  // --- accounts ---
  async guest(ip) {
    if (!this.allow('g' + ip, 20)) return bad('Too many new recruits from this network. Try again in 10 minutes', 429)
    const t = token(), id = 'g:' + crypto.randomUUID(); this.sql.exec('INSERT INTO users VALUES (?, 0, ?, 1000, ?, ?)', id, 'Recruit ' + (1000 + crypto.getRandomValues(new Uint16Array(1))[0] % 9000), await hash(t), day()); return { token: t }
  }
  nonce(wallet, host, ip) {
    if (typeof wallet !== 'string' || b58(wallet)?.length !== 32) return bad('Bad wallet address'); if (!this.allow('n' + ip, 20)) return bad('Too many tries', 429)
    const n = token(), now = Date.now(), msg = `${host} wants you to sign in with your Solana account:\n${wallet}\n\nThis is a free text signature, not a transaction. It cannot move your tokens. We only read your balance.\n\nNonce: ${n}\nIssued At: ${new Date(now).toISOString()}`
    this.sql.exec('DELETE FROM nonces WHERE exp < ?', now); this.sql.exec('INSERT INTO nonces VALUES (?, ?, ?, ?)', n, wallet, msg, now + 5 * 60e3); return { nonce: n, message: msg }
  }
  async login(nonce, sig) {
    const n = typeof nonce === 'string' && this.one('SELECT * FROM nonces WHERE nonce = ? AND exp > ?', nonce, Date.now()); if (!n) return bad('This sign-in expired. Try again', 401)
    this.sql.exec('DELETE FROM nonces WHERE nonce = ?', nonce); let ok = false
    try { const s = Uint8Array.from(atob(sig), c => c.charCodeAt(0)); ok = s.length === 64 && await crypto.subtle.verify('Ed25519', await crypto.subtle.importKey('raw', b58(n.wallet), 'Ed25519', false, ['verify']), s, new TextEncoder().encode(n.msg)) } catch {}
    if (!ok) return bad('Signature does not match', 401)
    const t = token(); this.sql.exec('INSERT INTO users VALUES (?, 1, ?, 1000, ?, ?) ON CONFLICT (id) DO UPDATE SET sess = excluded.sess', n.wallet, short(n.wallet), await hash(t), day()); return { token: t }
  }
  async who(t) { return t ? this.one('SELECT * FROM users WHERE sess = ?', await hash(t)) : null }
  async balance(wallet, max = 20e3) {
    const mint = this.cfg('mint'), c = this.bal.get(wallet); if (c && c.mint === mint && Date.now() - c.at < max) return c.n
    const n = await balanceOf(this.env, wallet, mint); this.bal.set(wallet, { n, mint, at: Date.now() }); if (this.bal.size > 5000) this.bal.clear(); return n
  }
  async me(t) {
    const u = await this.who(t); if (!u) return bad('Signed out')
    // broke recruits get a small daily refill
    if (u.chips < 200 && u.refill !== day() && !this.one("SELECT 1 FROM bets WHERE user = ? AND mode = 'chips' AND status = 'live'", u.id)) { u.chips = 200; this.sql.exec('UPDATE users SET chips = 200, refill = ? WHERE id = ?', day(), u.id) }
    let balance = null, note = ''; if (u.wallet && this.cfg('mint')) try { balance = await this.balance(u.id) } catch { note = 'Balance check is down, try again in a minute' }
    return { name: u.name, wallet: u.wallet ? u.id : null, chips: Math.floor(u.chips), balance, note, bets: this.all('SELECT market, mode, side, SUM(w) AS w, SUM(pay) AS pay, MIN(status) AS status FROM bets WHERE user = ? GROUP BY market, mode, side ORDER BY MAX(at) DESC LIMIT 60', u.id) }
  }

  // --- markets ---
  mode(m) { return this.cfg('mint') && m.kind !== 'round' ? 'token' : 'chips' }
  pools(m, mode) { const p = [0, 0]; for (const q of this.all("SELECT side, SUM(w) AS w FROM bets WHERE market = ? AND mode = ? AND status != 'refund' GROUP BY side", m.id, mode)) p[q.side] = q.w; return p }
  // opening line plus everything staked since; today's round opens on the live war score
  odds(m, mode = this.mode(m), p = this.pools(m, mode)) {
    const s = 2 * (mode === 'token' ? +this.cfg('seed') || 1e6 : 1000); let p0 = m.p0; if (m.kind === 'round') { const t = this.today(m.id.slice(6)); p0 = (t.us + 5) / (t.us + t.cu + 10) }
    return (p[0] + s * p0) / (p[0] + p[1] + s)
  }
  mark(m) { if (!m || m.status !== 'open') return; const mode = this.mode(m); this.sql.exec('INSERT INTO hist VALUES (?, ?, ?, ?)', m.id, mode, Date.now(), this.odds(m, mode)) }
  rounds() {
    const now = Date.now(), d = now % DAY < 23 * 3600e3 ? now : now + DAY, id = 'round-' + day(d); if (this.one('SELECT 1 FROM markets WHERE id = ?', id)) return
    const end = Date.parse(day(d) + 'T23:00:00Z'); this.sql.exec('INSERT INTO markets VALUES (?, ?, ?, ?, ?, ?, .5, NULL, ?, ?, ?, NULL, NULL)', id, 'round', `Who wins the global round on ${new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' })}?`, 'Counts wins by players in this game during the UTC day. Bets close at 23:00 UTC, the result is read from the war score at midnight. A tie returns all chips. Chips only, no prizes.', 'USA', 'Cuba', now, end, 'open')
    this.mark(this.one('SELECT * FROM markets WHERE id = ?', id))
  }
  async bet(t, id, side, w) {
    let u = await this.who(t); if (!u) return bad('Sign in first', 401); if (!this.allow('b' + u.id, 60)) return bad('Slow down', 429)
    w = Math.floor(w); side = side === 0 ? 0 : side === 1 ? 1 : -1; if (side < 0 || !(w >= 1) || w > 1e15) return bad('Bad stake')
    const open = () => { const m = typeof id === 'string' && this.one('SELECT * FROM markets WHERE id = ?', id); return m && m.status === 'open' && m.closes > Date.now() ? m : null }
    let m = open(); if (!m) return bad('This market is closed'); const mode = this.mode(m); let have = 0
    if (mode === 'token') { if (!u.wallet) return bad('Connect a wallet that holds the token'); try { have = await this.balance(u.id) } catch { return bad('Balance check is down, try again in a minute', 503) } m = open(); if (!m || this.mode(m) !== mode) return bad('This market is closed') } // re-read after the wait
    const mine = this.one('SELECT side, SUM(w) AS w FROM bets WHERE market = ? AND user = ? AND mode = ? GROUP BY side', id, u.id, mode); if (mine && mine.side !== side) return bad(`You already back ${mine.side ? m.b : m.a} here`)
    if (mode === 'token') { if ((mine?.w || 0) + w > have) return bad(`Your wallet holds ${Math.floor(have).toLocaleString('en-US')}. That is your limit on each market`) }
    else { u = this.one('SELECT * FROM users WHERE id = ?', u.id); if (w > u.chips) return bad(`You have ${Math.floor(u.chips)} chips`); this.sql.exec('UPDATE users SET chips = chips - ? WHERE id = ?', w, u.id) }
    this.sql.exec("INSERT INTO bets (market, user, mode, side, w, at, status, pay) VALUES (?, ?, ?, ?, ?, ?, 'live', 0)", id, u.id, mode, side, w, Date.now()); this.mark(m); return { ok: true, p: this.odds(m, mode) }
  }
  // cut = when the event happened: anything staked after it is returned
  async settle(id, outcome, cut) {
    const m = this.one('SELECT * FROM markets WHERE id = ?', id); if (!m) return bad('No such market'); if (m.status !== 'open') return bad('Already ' + m.status)
    this.sql.exec("UPDATE markets SET status = 'settling', outcome = ?, cut = ? WHERE id = ?", outcome, cut, id); this.refund(id, outcome === null ? 0 : cut)
    if (outcome !== null) this.sql.exec("UPDATE bets SET status = 'lost' WHERE market = ? AND status = 'live' AND side != ?", id, outcome)
    this.sql.exec("UPDATE bets SET status = 'held' WHERE market = ? AND status = 'live' AND mode = 'chips'", id)
    if (this.one("SELECT 1 FROM bets WHERE market = ? AND status = 'live'", id)) await this.ctx.storage.setAlarm(Date.now() + 200); else this.pay(m.id)
    return { ok: true, status: this.one('SELECT status FROM markets WHERE id = ?', id).status }
  }
  refund(id, after) { for (const b of this.all("SELECT * FROM bets WHERE market = ? AND status = 'live' AND at > ?", id, after)) { this.sql.exec("UPDATE bets SET status = 'refund', pay = w WHERE id = ?", b.id); if (b.mode === 'chips') this.sql.exec('UPDATE users SET chips = chips + ? WHERE id = ?', b.w, b.user) } }
  // winners who still hold the tokens split what the losers and the sellers staked
  pay(id) {
    for (const mode of ['chips', 'token']) {
      const sum = s => this.one(`SELECT COALESCE(SUM(w), 0) AS w FROM bets WHERE market = ? AND mode = ? AND status IN (${s})`, id, mode).w, win = sum("'held'"), pot = sum("'lost', 'burned'"); if (!win) continue
      for (const b of this.all("SELECT * FROM bets WHERE market = ? AND mode = ? AND status = 'held'", id, mode)) { const pay = b.w + b.w / win * pot; this.sql.exec("UPDATE bets SET status = 'won', pay = ? WHERE id = ?", pay, b.id); if (mode === 'chips') this.sql.exec('UPDATE users SET chips = chips + ? WHERE id = ?', pay, b.user) }
    }
    const o = this.one('SELECT outcome FROM markets WHERE id = ?', id).outcome; this.sql.exec('UPDATE markets SET status = ? WHERE id = ?', o === null ? 'cancelled' : 'settled', id)
  }
  async plan() { const now = Date.now(), wait = this.one("SELECT 1 FROM markets WHERE status = 'settling'"); await this.ctx.storage.setAlarm(wait ? now + 1500 : Math.min(...[now - now % DAY + 23 * 3600e3 + 2000, now - now % DAY + DAY + 3000].filter(t => t > now))) }
  async alarm() {
    try {
      this.rounds(); for (const m of this.all("SELECT * FROM markets WHERE kind = 'round' AND status = 'open'")) if (Date.now() >= Date.parse(m.id.slice(6) + 'T00:00:00Z') + DAY) { const t = this.today(m.id.slice(6)); await this.settle(m.id, t.us === t.cu ? null : t.us > t.cu ? 0 : 1, m.closes) }
      for (const m of this.all("SELECT * FROM markets WHERE status = 'settling'")) {
        const list = this.all("SELECT user, SUM(w) AS w FROM bets WHERE market = ? AND status = 'live' GROUP BY user LIMIT 20", m.id)
        // a failed balance check is retried, it never burns a bet
        await Promise.all(list.map(async b => { let n; try { n = await this.balance(b.user, 0) } catch { return } this.sql.exec("UPDATE bets SET status = ? WHERE market = ? AND user = ? AND status = 'live'", n + 1e-6 >= b.w ? 'held' : 'burned', m.id, b.user) }))
        if (!this.one("SELECT 1 FROM bets WHERE market = ? AND status = 'live'", m.id)) this.pay(m.id)
      }
    } catch (e) { console.error(e) } await this.plan()
  }
  async room() {
    if (!this.one("SELECT 1 FROM cache WHERE k = 'intel'")) this.ctx.waitUntil(this.intel())
    this.rounds(); const mint = this.cfg('mint'), mode = mint ? 'token' : 'chips', pmc = JSON.parse(this.one("SELECT v FROM cache WHERE k = 'intel'")?.v || '{}').odds || []
    const markets = this.all("SELECT * FROM markets WHERE status IN ('open', 'settling') OR closes > ? ORDER BY status = 'open' DESC, kind = 'round' DESC, closes LIMIT 24", Date.now() - 3 * DAY).map(m => { const md = this.mode(m), p = this.pools(m, md), h = this.all('SELECT at, p FROM hist WHERE market = ? AND mode = ? ORDER BY at DESC LIMIT 60', m.id, md).reverse()
      return { id: m.id, kind: m.kind, q: m.q, rules: m.rules, a: m.a, b: m.b, closes: m.closes, status: m.status === 'open' && m.closes < Date.now() ? 'closed' : m.status, outcome: m.outcome, mode: md, pool: p, seed: md === 'token' ? +this.cfg('seed') || 1e6 : 1000, p: this.odds(m, md, p), people: this.one('SELECT COUNT(DISTINCT user) AS n FROM bets WHERE market = ? AND mode = ?', m.id, md).n, hist: h.map(q => [q.at, +q.p.toFixed(4)]), pm: m.pm ? pmc.find(o => o.key === m.pm) || null : null } })
    const feed = this.all('SELECT u.name, b.market, b.side, b.w, b.at, b.mode FROM bets b JOIN users u ON u.id = b.user ORDER BY b.id DESC LIMIT 25')
    const leaders = this.all("SELECT u.name, u.wallet, SUM(CASE WHEN b.status = 'won' THEN b.pay - b.w ELSE -b.w END) AS profit, SUM(b.status = 'won') AS won, COUNT(*) AS n FROM bets b JOIN users u ON u.id = b.user WHERE b.mode = ? AND b.status IN ('won', 'lost', 'burned') GROUP BY b.user ORDER BY profit DESC LIMIT 10", mode)
    let pool = null; const pw = this.cfg('pool'); if (pw) { const c = this.one("SELECT * FROM cache WHERE k = 'pool'"); let v = c && JSON.parse(c.v); if (!v || v.w !== pw || Date.now() - c.at > 60e3) try { v = { w: pw, sol: (await rpc(this.env, 'getBalance', [pw])).value / 1e9 }; this.sql.exec("INSERT OR REPLACE INTO cache VALUES ('pool', ?, ?)", JSON.stringify(v), Date.now()) } catch { if (v?.w !== pw) v = { w: pw, sol: null } } pool = { wallet: pw, sol: v.sol } }
    return { now: Date.now(), mode, token: mint ? { mint, symbol: this.cfg('symbol') } : null, pool, score: this.score(), markets, feed, leaders }
  }

  // --- news and outside odds, refreshed at most every five minutes ---
  async intel() {
    const c = this.one("SELECT * FROM cache WHERE k = 'intel'"), old = c && JSON.parse(c.v)
    if (!c || Date.now() - c.at > FRESH) { this.busy ||= this.refresh(old).finally(() => { this.busy = null }); if (!old || Date.now() - c.at > 2 * FRESH) await this.busy; else this.ctx.waitUntil(this.busy) }
    const n = this.one("SELECT * FROM cache WHERE k = 'intel'"); return { ...(n ? JSON.parse(n.v) : { items: [], odds: [] }), at: n?.at || 0, notes: this.all('SELECT * FROM notes ORDER BY at DESC LIMIT 5') }
  }
  async refresh(old) {
    const [items, odds] = await Promise.all([readFeeds(), readOdds()]); if (!items.length && !odds.length && old) { this.sql.exec("UPDATE cache SET at = ? WHERE k = 'intel'", Date.now() - FRESH + 60e3); return }
    this.sql.exec("INSERT OR REPLACE INTO cache VALUES ('intel', ?, ?)", JSON.stringify({ items: items.length ? items : old?.items || [], odds: odds.length ? odds : old?.odds || [] }), Date.now())
  }

  // --- admin ---
  async admin(b) {
    const time = v => { const t = typeof v === 'number' ? v : Date.parse(v); return Number.isFinite(t) ? t : null }, str = (v, n) => typeof v === 'string' ? v.trim().slice(0, n) : ''
    switch (b.cmd) {
      case 'state': return { settings: Object.fromEntries(SETTINGS.map(k => [k, this.cfg(k)])), markets: this.all('SELECT * FROM markets ORDER BY closes DESC LIMIT 40'), notes: this.all('SELECT * FROM notes ORDER BY at DESC LIMIT 20') }
      case 'add': { const q = str(b.q, 160), id = str(b.id, 40) || q.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 36), closes = time(b.closes), p0 = b.p0 === undefined ? .5 : +b.p0
        if (!q || !/^[a-z0-9-]{2,40}$/.test(id) || id.startsWith('round-')) return bad('Needs a question and a simple id'); if (!closes || closes < Date.now()) return bad('Closing time must be in the future'); if (!(p0 >= .02 && p0 <= .98)) return bad('Opening line must be between 0.02 and 0.98'); if (!str(b.rules, 600)) return bad('Write the rules: what counts as YES and who confirms it'); if (this.one('SELECT 1 FROM markets WHERE id = ?', id)) return bad('This id is taken')
        this.sql.exec("INSERT INTO markets VALUES (?, 'event', ?, ?, ?, ?, ?, ?, ?, ?, 'open', NULL, NULL)", id, q, str(b.rules, 600), str(b.a, 14) || 'YES', str(b.b, 14) || 'NO', p0, str(b.pm, 160) || null, Date.now(), closes); this.mark(this.one('SELECT * FROM markets WHERE id = ?', id)); return { ok: true, id } }
      case 'resolve': { const o = { yes: 0, a: 0, no: 1, b: 1 }[String(b.outcome).toLowerCase()], cut = b.at === undefined || b.at === '' ? Date.now() : time(b.at); if (o === undefined) return bad('Outcome is yes or no'); if (cut === null) return bad('Bad time'); return this.settle(str(b.id, 40), o, cut) }
      case 'cancel': return this.settle(str(b.id, 40), null, 0)
      case 'winners': return { winners: this.all("SELECT b.user AS wallet, SUM(b.w) AS stake, SUM(b.pay) AS pay FROM bets b WHERE b.market = ? AND b.mode = 'token' AND b.status = 'won' GROUP BY b.user ORDER BY pay DESC", str(b.id, 40)) }
      case 'news': { const title = str(b.title, 200), url = str(b.url, 500); if (!title || !/^https:\/\//.test(url)) return bad('Needs a title and an https link to the source'); this.sql.exec('INSERT INTO notes (title, url, at) VALUES (?, ?, ?)', title, url, Date.now()); return { ok: true } }
      case 'unnews': this.sql.exec('DELETE FROM notes WHERE id = ?', +b.id || 0); return { ok: true }
      case 'set': { const k = b.key, v = str(String(b.value ?? ''), 64); if (!SETTINGS.includes(k)) return bad('Settings: ' + SETTINGS.join(', '))
        if (v && (k === 'mint' || k === 'pool')) { if (b58(v)?.length !== 32) return bad('Not a Solana address'); if (k === 'mint') try { const a = (await rpc(this.env, 'getAccountInfo', [v, { encoding: 'jsonParsed' }])).value; if (a?.data?.parsed?.type !== 'mint') return bad('This address is not a token mint') } catch { return bad('Solana RPC did not answer, try again') } }
        if (v && k === 'seed' && !(+v > 0)) return bad('Seed is a positive number'); if (k === 'mint' && v !== this.cfg('mint') && this.one("SELECT 1 FROM bets WHERE mode = 'token' AND status = 'live'")) return bad('Settle the open token bets first')
        v ? this.sql.exec('INSERT OR REPLACE INTO config VALUES (?, ?)', k, v) : this.sql.exec('DELETE FROM config WHERE k = ?', k); this.bal.clear(); return { ok: true, [k]: v } }
    }
    return bad('Commands: state, add, resolve, cancel, winners, news, unnews, set')
  }
}
