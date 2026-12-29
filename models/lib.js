import bpy from 'bpy'
import { Vector } from 'mathutils'
const D = bpy.data, C = bpy.context
export const hex = h => { const f = i => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }; return [f(1), f(3), f(5), 1] }
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
export function reset(w, h, samples, bg, strength = 1) {
  for (const o of [...D.objects]) D.objects.remove(o)
  const s = C.scene; s.render.engine = 'CYCLES'; s.render.resolution_x = w; s.render.resolution_y = h; s.render.resolution_percentage = 100
  s.cycles.samples = samples; s.cycles.use_denoising = true; s.cycles.max_bounces = 10; s.cycles.transparent_max_bounces = 24
  s.view_settings.view_transform = 'Standard'; s.view_settings.look = 'None'
  if (!s.world) s.world = D.worlds.new('W'); s.world.use_nodes = true
  const b = [...s.world.node_tree.nodes].find(n => n.type === 'BACKGROUND'); b.inputs[0].default_value = hex(bg); b.inputs[1].default_value = strength
}
export function mat(name, o) {
  const m = D.materials.new(name); m.use_nodes = true
  const p = [...m.node_tree.nodes].find(n => n.type === 'BSDF_PRINCIPLED'), set = (k, v) => { p.inputs.get(k).default_value = v }
  set('Base Color', hex(o.c)); set('Roughness', o.r ?? 0.4)
  if (o.metal) set('Metallic', o.metal); if (o.trans) set('Transmission Weight', o.trans); if (o.ior) set('IOR', o.ior)
  if (o.coat) { set('Coat Weight', o.coat); set('Coat Roughness', 0.04) }
  if (o.sss) { set('Subsurface Weight', o.sss); set('Subsurface Radius', [0.3, 0.25, 0.2]) }
  if (o.emit) { set('Emission Color', hex(o.emit)); set('Emission Strength', o.es ?? 1) }
  return m
}
export const link = o => { C.scene.collection.objects.link(o); return o }
export function mesh(name, positions, faces, sizes, m, smooth = true) {
  const o = link(D.objects.new(name, D.meshes.new(name)))
  bulk.mesh_upload({ object: o.name, positions: new Float32Array(positions), face_vertices: new Int32Array(faces), face_sizes: new Int32Array(sizes), smooth })
  if (m) o.data.materials.append(m); return o
}
// surface of revolution round z; f(i/n, angle) -> [radius, z]
export function lathe(name, n, seg, f, m) {
  const P = [], F = [], S = []
  for (let i = 0; i <= n; i++) for (let j = 0; j < seg; j++) { const a = j / seg * Math.PI * 2, [r, z] = f(i / n, a); P.push(r * Math.cos(a), r * Math.sin(a), z) }
  for (let i = 0; i < n; i++) for (let j = 0; j < seg; j++) { const k = (j + 1) % seg; F.push(i * seg + j, i * seg + k, (i + 1) * seg + k, (i + 1) * seg + j); S.push(4) }
  return mesh(name, P, F, S, m)
}
export const inst = (name, src, loc, scale = 1, rot = [0, 0, 0]) => { const o = link(D.objects.new(name, src.data)); o.location = loc; o.scale = typeof scale === 'number' ? [scale, scale, scale] : scale; o.rotation_euler = rot; return o }
export const ball = (name, m, seg = 64) => lathe(name, seg / 2, seg, t => [Math.max(1e-4, Math.sin(t * Math.PI)), -Math.cos(t * Math.PI)], m)
export function box(name, size, loc, bevel, m, seg = 8) {
  const [x, y, z] = size.map(v => v / 2), P = []; for (const a of [-x, x]) for (const b of [-y, y]) for (const c of [-z, z]) P.push(a, b, c)
  const o = mesh(name, P, [0, 1, 3, 2, 4, 6, 7, 5, 0, 4, 5, 1, 2, 3, 7, 6, 0, 2, 6, 4, 1, 5, 7, 3], [4, 4, 4, 4, 4, 4], m); o.location = loc
  if (bevel) { const b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = seg; const n = o.modifiers.new('n', 'WEIGHTED_NORMAL') } return o
}
export function wires(name, lines, radius, m, res = 1) {
  const c = D.curves.new(name, 'CURVE'); c.dimensions = '3D'; c.bevel_depth = radius; c.bevel_resolution = res
  for (const l of lines) { const s = c.splines.new('POLY'); s.points.add(l.length - 1); const f = []; for (const p of l) f.push(p[0], p[1], p[2], 1); s.points.foreach_set('co', f); s.use_smooth = true; if (l.closed) s.use_cyclic_u = true }
  c.materials.append(m); return link(D.objects.new(name, c))
}
export function area(loc, target, size, energy, color = '#ffffff') {
  const l = D.lights.new('a', 'AREA'); l.energy = energy; l.size = size; l.color = hex(color).slice(0, 3); const o = link(D.objects.new('a', l)); o.location = loc
  o.rotation_euler = Vector(target).sub(Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
}
export function cam(loc, target, lens, focus, fstop) {
  const c = D.cameras.new('c'), o = link(D.objects.new('c', c)); c.lens = lens; o.location = loc; o.rotation_euler = Vector(target).sub(Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); C.scene.camera = o
  if (focus) { c.dof.use_dof = true; c.dof.focus_distance = focus; c.dof.aperture_fstop = fstop } return o
}
export const smoothLoop = (p, n = 14) => { const q = [], L = p.length, at = i => p[(i + L) % L]; for (let i = 0; i < L; i++) for (let k = 0; k < n; k++) { const t = k / n, a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2); q.push([0, 1, 2].map(j => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))) } q.closed = true; return q }
