import { reset } from './lib.js'
import { palette, kit, join, ASSETS, house, surf } from './kit.js'
import { unwrap, bakePbr, deliver } from './pbr.js'
for (const c of [D.materials, D.meshes, D.images, D.curves]) for (const x of [...c]) c.remove(x)
reset(256, 256, 8, '#9fb4cc', .6)
const M = palette()
const H = { town1: k => house(k, 3, 9, 8, 11, 'peach', 3, 'old'), town2: k => house(k, 8, 11, 8, 15, 'mint', 4, 'old'), town3: k => house(k, 21, 12, 9, 12, 'sky', 3, 'old'), tower1: k => house(k, 5, 11, 11, 34, 'stucco', 9, 'new'), tower2: k => house(k, 12, 14, 9, 23, 'stucco', 6, 'new') }
const out = []
for (const name of params.names) {
  const k = kit(M); k.M = M; (ASSETS[name] || H[name])(k); const ob = join(name, k.parts); unwrap(ob, { margin: .004 })
  const dim = Math.max(...ob.dimensions.toArray())
  const set = await bakePbr(ob, { name, res: params.res ?? 512, margin: 6, extrusion: dim * .004, distance: dim * .01, aoDistance: dim * .12, aoSamples: 32 }); deliver(ob, set)
  await ba.export.glb({ path: `build/${name}.glb`, objects: [name] }); out.push([name, ob.data.polygons.length, +dim.toFixed(1)])
}
return out
