// Everything the room reads from the outside world: Solana, news feeds, Polymarket.
const ABC = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'
export function b58(s) {
  if (!s || s.length > 90) return null; const out = [0]
  for (const c of s) { let v = ABC.indexOf(c); if (v < 0) return null; for (let i = 0; i < out.length; i++) { v += out[i] * 58; out[i] = v & 255; v >>= 8 } while (v) { out.push(v & 255); v >>= 8 } }
  let z = 0; while (s[z] === '1') z++; while (out.length && out.at(-1) === 0) out.pop(); return new Uint8Array([...Array(z).fill(0), ...out.reverse()])
}
const get = (u, o = {}) => fetch(u, { ...o, signal: AbortSignal.timeout(9000), headers: { 'user-agent': 'Mozilla/5.0 (compatible; news-reader)', ...o.headers } })
// With RPC_URL (your own node, recommended) every token account of the wallet is counted.
// Without it free public nodes are used: they refuse account search, so only the wallet's standard token account is read. pump.fun and all wallets use that one.
const NODES = ['https://solana-rpc.publicnode.com', 'https://api.mainnet.solana.com', 'https://api.mainnet-beta.solana.com']
export async function rpc(env, method, params) {
  let last; for (const url of env.RPC_URL ? [env.RPC_URL] : NODES) try {
    const r = await get(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) })
    if (!r.ok) throw new Error('RPC ' + r.status); const j = await r.json(); if (j.error || j.result === undefined) throw new Error('RPC ' + (j.error?.message || 'empty')); return j.result
  } catch (e) { last = e; console.warn(new URL(url).host, e.message) }
  throw last
}
const P = 2n ** 255n - 19n, mod = x => (x % P + P) % P, pow = (b, e) => { let r = 1n; b = mod(b); while (e) { if (e & 1n) r = r * b % P; b = b * b % P; e >>= 1n } return r }, Dd = mod(-121665n * pow(121666n, P - 2n))
// a program address is a hash that is not a point of the ed25519 curve
export function onCurve(b) { let y = 0n; for (let i = 31; i >= 0; i--) y = y << 8n | BigInt(i === 31 ? b[i] & 127 : b[i]); if (y >= P) return false; const y2 = y * y % P, x2 = mod(y2 - 1n) * pow(Dd * y2 + 1n, P - 2n) % P; return x2 === 0n || pow(x2, (P - 1n) / 2n) === 1n }
const e58 = b => { let n = 0n, s = ''; for (const x of b) n = n << 8n | BigInt(x); while (n) { s = ABC[Number(n % 58n)] + s; n /= 58n } for (const x of b) { if (x) break; s = '1' + s } return s }
export async function tokenAccount(wallet, mint, program) {
  const ata = b58('ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL'), tail = new TextEncoder().encode('ProgramDerivedAddress')
  for (let bump = 255; bump >= 0; bump--) { const h = new Uint8Array(await crypto.subtle.digest('SHA-256', new Uint8Array([...b58(wallet), ...b58(program), ...b58(mint), bump, ...ata, ...tail]))); if (!onCurve(h)) return e58(h) } throw new Error('no address')
}
const programs = new Map()
export async function balanceOf(env, wallet, mint) {
  if (env.RPC_URL) { const r = await rpc(env, 'getTokenAccountsByOwner', [wallet, { mint }, { encoding: 'jsonParsed', commitment: 'confirmed' }]); if (!Array.isArray(r.value)) throw new Error('RPC shape'); return r.value.reduce((n, a) => n + (+a.account.data.parsed.info.tokenAmount.uiAmountString || 0), 0) }
  const read = async a => { const r = await rpc(env, 'getAccountInfo', [a, { encoding: 'jsonParsed', commitment: 'confirmed' }]); if (!r || !('value' in r)) throw new Error('RPC shape'); return r.value }
  if (!programs.has(mint)) { const m = await read(mint); if (!m?.owner) throw new Error('mint not found'); programs.set(mint, m.owner) }
  const v = await read(await tokenAccount(wallet, mint, programs.get(mint))); if (!v) return 0; const i = v.data?.parsed?.info; if (!i) throw new Error('RPC shape'); return i.owner === wallet ? +i.tokenAmount.uiAmountString || 0 : 0
}
const FEEDS = [['Al Jazeera', 'https://www.aljazeera.com/xml/rss/all.xml'], ['NBC News', 'https://feeds.nbcnews.com/nbcnews/public/world'], ['The Guardian', 'https://www.theguardian.com/world/cuba/rss'], ['NPR', 'https://feeds.npr.org/1004/rss.xml'], ['CBS News', 'https://www.cbsnews.com/latest/rss/world'], ['France 24', 'https://www.france24.com/en/americas/rss'], ['BBC', 'https://feeds.bbci.co.uk/news/world/latin_america/rss.xml']]
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }, clean = s => (s || '').replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]*>/g, '').replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => { try { return e[0] === '#' ? String.fromCodePoint(e[1] === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e] ?? m } catch { return '' } }).trim()
// headlines with a link to the source, nothing more
export async function readFeeds() {
  const all = await Promise.all(FEEDS.map(async ([src, u]) => { try {
    const r = await get(u); if (!r.ok) return []; const x = await r.text(), out = []
    for (const m of x.matchAll(/<item[ >][\s\S]*?<\/item>/g)) { const f = n => clean((m[0].match(new RegExp(`<${n}[^>]*>([\\s\\S]*?)</${n}>`)) || [])[1]), title = f('title'), at = Date.parse(f('pubDate')); if (!/cuba|havana/i.test(title + f('description')) || !Number.isFinite(at)) continue; let link; try { link = new URL(f('link')); if (link.protocol !== 'https:') continue; link.search = '' } catch { continue } out.push({ title: title.slice(0, 200), url: link.href, src, at }) }
    return out.slice(0, 10) } catch { return [] } }))
  const seen = new Set(); return all.flat().sort((a, b) => b.at - a.at).filter(i => !seen.has(i.title) && seen.add(i.title) && i.at < Date.now() + 36e5).slice(0, 40)
}
export async function readOdds() {
  try {
    const r = await get('https://gamma-api.polymarket.com/public-search?q=cuba&limit_per_type=20&events_status=active'); if (!r.ok) return []; const out = []
    for (const e of (await r.json()).events || []) { if (e.closed) continue; for (const m of e.markets || []) { if (m.closed) continue; let p; try { p = +JSON.parse(m.outcomePrices)[0] } catch { continue } if (!(p >= 0 && p <= 1) || Date.parse(m.endDate) < Date.now()) continue; const g = m.groupItemTitle || ''; out.push({ key: e.slug + (g ? '|' + g : ''), q: e.title.replace(/by\.\.\.\?$/, g ? `by ${g}?` : 'by...?').replace(/through\.\.\.\?$/, g ? `through ${g}?` : ''), p, vol: Math.round(+e.volume || 0), url: 'https://polymarket.com/event/' + encodeURIComponent(e.slug) }) } }
    return out.sort((a, b) => b.vol - a.vol).slice(0, 150)
  } catch { return [] }
}
