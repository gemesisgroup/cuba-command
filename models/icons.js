import { reset, area, hex } from './lib.js'
import { palette, kit, join, ASSETS } from './kit.js'
import { Vector } from 'mathutils'
for (const c of [D.materials, D.meshes, D.images, D.curves, D.lights, D.cameras]) for (const x of [...c]) c.remove(x)
reset(params.size, params.size, 40, '#a9c4e6', .55); const s = C.scene
s.cycles.device = 'CPU'; s.render.film_transparent = true; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
const M = palette(), done = []
{ const p = [...M.glow.node_tree.nodes].find(n => n.type === 'BSDF_PRINCIPLED'); p.inputs.get('Emission Color').default_value = hex('#ffb648'); p.inputs.get('Emission Strength').default_value = 2.2 }
for (const name of params.names) {
  const k = kit(M); k.M = M; ASSETS[name](k); const ob = join(name, k.parts); C.view_layer.update()
  const bb = [...ob.bound_box].map(c => Vector([c[0], c[1], c[2]])), mid = bb.reduce((a, b) => a.add(b), Vector([0, 0, 0])).mul(1 / 8), R = Math.max(...bb.map(b => b.sub(mid).length))
  const air = ['drone', 'cruise', 'hyper', 'heli', 'boat', 'usv', 'decoy', 'emp', 'buster', 'rod'].includes(name), L = [area([mid.x - R * 1.6, mid.y + (air ? 1 : -1.6) * R, mid.z + R * 2.2], mid.toArray(), R * 1.3, R * R * 90, '#fff1dc'), area([mid.x + R * 2.2, mid.y + (air ? -.6 : .6) * R, mid.z + R * .9], mid.toArray(), R, R * R * 60, '#7fb6ff'), area([mid.x + R * .4, mid.y + (air ? 2 : -2.2) * R, mid.z + R * .5], mid.toArray(), R * 1.5, R * R * 16)]
  const views = { [name]: air ? [-1.15, 1.25, .95] : [-1, -1.7, .85] }; if (['drone', 'cruise', 'hyper', 'heli', 'usv', 'decoy', 'emp', 'buster'].includes(name)) views[name + '_top'] = [0, -.0001, 1]
  for (const [file, d] of Object.entries(views)) {
    const c = D.cameras.new('c'), o = D.objects.new('c', c); s.collection.objects.link(o); c.type = 'ORTHO'; c.clip_end = 500; const dir = Vector(d).normalized(); o.location = mid.add(dir.mul(R * 4)); o.rotation_euler = dir.mul(-1).to_track_quat('-Z', 'Y').to_euler(); C.view_layer.update()
    const inv = o.matrix_world.inverted(), q = bb.map(b => inv.matmul(b)); let w = 0; for (const p of q) w = Math.max(w, Math.abs(p.x), Math.abs(p.y)); c.ortho_scale = w * 2.06; s.camera = o
    await ba.render.frame({ path: `${params.root}/icons/${file}.png`, attach: 'none' }); done.push(file); D.objects.remove(o) }
  for (const l of L) D.objects.remove(l); D.objects.remove(ob)
}
return done
