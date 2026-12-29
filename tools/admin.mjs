// One-line admin. Reads ADMIN_TOKEN and SITE from .env.
//   node tools/admin.mjs state
//   node tools/admin.mjs add "Question?" --rules "What counts and who confirms" --hours 48 [--p0 0.3] [--id my-id] [--pm "slug|Item"]
//   node tools/admin.mjs resolve <id> yes|no [--at 2026-12-30T14:05Z]   bets placed after --at are returned
//   node tools/admin.mjs cancel <id>          node tools/admin.mjs winners <id>
//   node tools/admin.mjs news "Headline" https://source       node tools/admin.mjs unnews <number>
//   node tools/admin.mjs set mint|symbol|pool|seed <value>
import fs from 'node:fs'
const env = Object.fromEntries(fs.readFileSync(new URL('../.env', import.meta.url), 'utf8').split('\n').filter(l => /^\w+=/.test(l)).map(l => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim()]))
const [cmd, ...rest] = process.argv.slice(2), a = [], o = {}; for (let i = 0; i < rest.length; i++) rest[i].startsWith('--') ? o[rest[i].slice(2)] = rest[++i] : a.push(rest[i])
const body = { state: () => ({}), add: () => ({ q: a[0], rules: o.rules, id: o.id, p0: o.p0 && +o.p0, pm: o.pm, a: o.a, b: o.b, closes: o.closes || Date.now() + (+o.hours || 24) * 36e5 }), resolve: () => ({ id: a[0], outcome: a[1], at: o.at }), cancel: () => ({ id: a[0] }), winners: () => ({ id: a[0] }), news: () => ({ title: a[0], url: a[1] }), unnews: () => ({ id: a[0] }), set: () => ({ key: a[0], value: a[1] || '' }) }[cmd]
if (!body) { console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').filter(l => l.startsWith('//')).join('\n')); process.exit(1) }
const r = await fetch((process.env.SITE || env.SITE) + '/api/admin', { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + (process.env.ADMIN_TOKEN || env.ADMIN_TOKEN) }, body: JSON.stringify({ cmd, ...body() }) })
console.log(r.status, JSON.stringify(await r.json(), null, 1)); process.exit(r.ok ? 0 : 1)
