import { Room } from './room.js'
export { Room }
const json = (d, status = 200) => Response.json(d, { status, headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } })
// the same answer serves everybody for two seconds, so a crowd does not hammer the room
const memo = new Map(); const shared = async (k, ms, f) => { const c = memo.get(k); if (c && Date.now() - c.t < ms) return c.v; const v = f(); memo.set(k, { t: Date.now(), v }); try { return await v } catch (e) { memo.delete(k); throw e } }
const sha = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))
const isAdmin = async (env, t) => { if (!env.ADMIN_TOKEN || !t) return false; const [a, b] = await Promise.all([sha(env.ADMIN_TOKEN), sha(t)]); let d = 0; for (let i = 0; i < 32; i++) d |= a[i] ^ b[i]; return d === 0 }

export default {
  async fetch(req, env) {
    const url = new URL(req.url), p = url.pathname; if (!p.startsWith('/api/')) return env.ASSETS.fetch(req)
    const room = env.ROOM.get(env.ROOM.idFromName('global')), ip = req.headers.get('cf-connecting-ip') || 'local', auth = (req.headers.get('authorization') || '').replace(/^Bearer /, '').slice(0, 200)
    try {
      if (req.method === 'GET') {
        if (p === '/api/score') return json(await shared('score', 2000, () => room.score()))
        if (p === '/api/room') return json(await shared('room', 2000, () => room.room()))
        if (p === '/api/intel') return json(await shared('intel', 15000, () => room.intel()))
        if (p === '/api/me') { const r = await room.me(auth); return json(r, r.error ? 401 : 200) }
        return json({ error: 'Not found' }, 404)
      }
      if (req.method !== 'POST') return json({ error: 'Not found' }, 404)
      if (+(req.headers.get('content-length') || 0) > 4000) return json({ error: 'Too big' }, 413)
      let b; try { b = await req.json() } catch { b = null } if (!b || typeof b !== 'object') return json({ error: 'Bad request' }, 400)
      if (p === '/api/admin') {
        if (!await room.allow('admin' + ip, 30)) return json({ error: 'Too many tries' }, 429)
        if (!await isAdmin(env, auth)) return json({ error: 'Wrong token' }, 401)
        memo.clear(); const r = await room.admin(b); return json(r, r.error ? 400 : 200)
      }
      if (req.headers.get('origin') !== url.origin) return json({ error: 'Wrong origin' }, 403)
      const f = { start: () => room.start(b.side, ip), end: () => room.end(b.id, b.won === true, b.t), guest: () => room.guest(ip), nonce: () => room.nonce(b.wallet, url.host, ip), login: () => room.login(b.nonce, b.sig), bet: () => room.bet(auth, b.market, b.side, b.w) }[p.slice(5)]
      if (!f) return json({ error: 'Not found' }, 404)
      const { status, ...r } = await f(); if (p === '/api/bet') memo.delete('room'); return json(r, status || (r.error ? 400 : 200))
    } catch (e) { console.error(e); return json({ error: 'Server error' }, 500) }
  },
}
