// Baku helpers: UVs, texture baking and textured GLB delivery. Import inside a `ba script` program:
//   import { unwrap, bakePbr, deliver } from './pbr.js'   (run with --module_paths <this folder>)
// All file paths are relative to the script's --root.
const only = ob => { for (const o of C.view_layer.objects) o.select_set(false); ob.select_set(true); C.view_layer.objects.active = ob }

/** Smart-project UVs. For hero parts mark seams yourself and skip this. */
export function unwrap(ob, { angle = 66, margin = 0.01 } = {}) {
  only(ob); bpy.ops.object.mode_set({ mode: 'EDIT' }); bpy.ops.mesh.select_all({ action: 'SELECT' })
  bpy.ops.uv.smart_project({ angle_limit: angle * Math.PI / 180, island_margin: margin }); bpy.ops.object.mode_set({ mode: 'OBJECT' })
}

const read = im => { const a = new Float32Array(im.size[0] * im.size[1] * 4); im.pixels.foreach_get(a); return a }
const newImage = (name, res, data) => { const old = D.images.get(name); if (old) D.images.remove(old); const im = D.images.new(name, res, res); im.colorspace_settings.name = data ? 'Non-Color' : 'sRGB'; return im }
const principled = m => { for (const n of m.node_tree.nodes) if (n.type === 'BSDF_PRINCIPLED') return n; throw new Error(`${m.name}: no Principled BSDF, cannot bake it`) }
const outputOf = m => { for (const n of m.node_tree.nodes) if (n.type === 'OUTPUT_MATERIAL' && n.is_active_output) return n; throw new Error(`${m.name}: no material output`) }

/** Cycles-bake one pass into a new image. socket: Principled input routed through emission; null = NORMAL pass. */
function cyclesPass(ob, socket, name, res, margin) {
  const im = newImage(name, res, socket !== 'Base Color'), undo = []
  for (const s of ob.material_slots) { const m = s.material; if (!m) throw new Error(`${ob.name}: empty material slot`)
    const nt = m.node_tree, tex = nt.nodes.new('ShaderNodeTexImage'); tex.image = im; nt.nodes.active = tex
    if (!socket) { undo.push(() => nt.nodes.remove(tex)); continue }
    const inp = principled(m).inputs.get(socket), surf = outputOf(m).inputs.get('Surface'), from = surf.links[0].from_node.name, sock = surf.links[0].from_socket.name /* links[0] is a live view: keep names */, em = nt.nodes.new('ShaderNodeEmission')
    if (inp.is_linked) nt.links.new(inp.links[0].from_socket, em.inputs.get('Color'))
    else { const v = inp.default_value; em.inputs.get('Color').default_value = typeof v === 'number' ? [v, v, v, 1] : [v[0], v[1], v[2], 1] }
    nt.links.new(em.outputs[0], surf); undo.push(() => { nt.links.new(nt.nodes.get(from).outputs.get(sock), surf); nt.nodes.remove(em); nt.nodes.remove(tex) }) }
  try { bpy.ops.object.bake({ type: socket ? 'EMIT' : 'NORMAL', margin, use_selected_to_active: false }) } finally { for (const f of undo) f() }
  return im
}

/**
 * Bake the material of `low` (procedural nodes, tiled textures, bump) plus the shape of `high` into one texture set:
 *   <dir>/<name>_basecolor.png  _normal.png (+Y)  _orm.png (R=AO, G=roughness, B=metallic)
 * low needs UVs and one Principled BSDF per slot. Returns the images and the GPU bake metrics.
 */
export async function bakePbr(low, { name = low.name, high = null, dir = 'maps', res = 1024, margin = 16, extrusion = 0.02, distance = 0.05, aoDistance = 0.3, aoSamples = 48 } = {}) {
  if (!low.data.uv_layers.length) throw new Error(`${low.name}: no UVs, call unwrap() first`)
  if (!low.material_slots.length) throw new Error(`${low.name}: no material`)
  const sc = C.scene, was = { engine: sc.render.engine, samples: sc.cycles.samples, device: sc.cycles.device }
  sc.render.engine = 'CYCLES'; sc.cycles.samples = 4; sc.cycles.device = 'CPU'; only(low)
  let base, rough, metal, bump
  try { base = cyclesPass(low, 'Base Color', `${name}_basecolor`, res, margin); rough = cyclesPass(low, 'Roughness', `${name}_r`, res, margin); metal = cyclesPass(low, 'Metallic', `${name}_m`, res, margin); bump = cyclesPass(low, null, `${name}_b`, res, margin) }
  finally { sc.render.engine = was.engine; sc.cycles.samples = was.samples; sc.cycles.device = was.device }
  const tmp = `${dir}/_${name}`
  const shape = await ba.bake.maps({ low: low.name, ...(high ? { high: high.name } : {}), directory: tmp, maps: ['normal', 'ao'], resolution: res, aa: 2, margin_px: margin, cage_extrusion: extrusion, max_ray_distance: distance, ao_distance: aoDistance, ao_samples: aoSamples })
  const load = p => { const im = D.images.load(p); im.colorspace_settings.name = 'Non-Color'; return im }
  const nIm = load(shape.paths[0]), aIm = load(shape.paths[1])
  const nr = read(nIm), ao = read(aIm), r = read(rough), m = read(metal), b = read(bump), n = new Float32Array(nr.length), o = new Float32Array(nr.length)
  for (let i = 0; i < n.length; i += 4) { // shape normal + material bump (UDN blend)
    let x = nr[i] * 2 - 1 + b[i] * 2 - 1, y = nr[i + 1] * 2 - 1 + b[i + 1] * 2 - 1, z = Math.max(0.05, nr[i + 2] * 2 - 1); const l = Math.hypot(x, y, z)
    n[i] = x / l * .5 + .5; n[i + 1] = y / l * .5 + .5; n[i + 2] = z / l * .5 + .5; n[i + 3] = 1
    o[i] = ao[i]; o[i + 1] = r[i]; o[i + 2] = m[i]; o[i + 3] = 1 }
  const normal = newImage(`${name}_normal`, res, true), orm = newImage(`${name}_orm`, res, true)
  normal.pixels.foreach_set(n); normal.update(); orm.pixels.foreach_set(o); orm.update()
  const abs = shape.paths[0].slice(0, shape.paths[0].lastIndexOf(`/_${name}/`)), files = {} // image.save resolves relative paths against the session's first root
  for (const [k, im] of Object.entries({ basecolor: base, normal, orm })) { files[k] = `${abs}/${name}_${k}.png`; await ba.image.save({ image: im.name, path: files[k], raw: true }) }
  for (const im of [rough, metal, bump, nIm, aIm]) D.images.remove(im)
  return { base, normal, orm, files, gpu: shape.metrics }
}

/** Replace the materials of `low` with one flat textured material built from bakePbr()'s result. The bake source stays in the file. */
export function deliver(low, set, name = `${low.name}_PBR`) {
  const m = D.materials.new(name); m.use_nodes = true; const nt = m.node_tree, bs = principled(m), out = outputOf(m)
  const tex = im => { const t = nt.nodes.new('ShaderNodeTexImage'); t.image = im; return t.outputs.get('Color') }
  nt.links.new(tex(set.base), bs.inputs.get('Base Color'))
  const sep = nt.nodes.new('ShaderNodeSeparateColor'); nt.links.new(tex(set.orm), sep.inputs[0]); nt.links.new(sep.outputs[1], bs.inputs.get('Roughness')); nt.links.new(sep.outputs[2], bs.inputs.get('Metallic'))
  const nm = nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(tex(set.normal), nm.inputs.get('Color')); nt.links.new(nm.outputs[0], bs.inputs.get('Normal'))
  let g = D.node_groups.get('glTF Material Output'); if (!g) { g = D.node_groups.new('glTF Material Output', 'ShaderNodeTree'); g.interface.new_socket('Occlusion', { in_out: 'INPUT', socket_type: 'NodeSocketFloat' }) }
  const gn = nt.nodes.new('ShaderNodeGroup'); gn.node_tree = g; nt.links.new(sep.outputs[0], gn.inputs[0])
  low.data.materials.clear(); low.data.materials.append(m); return m
}
