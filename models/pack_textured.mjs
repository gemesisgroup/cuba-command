// Pack a textured GLB for the web and KEEP its UVs and textures. Copy into the project's models/ folder (needs its node_modules).
//   node pack_textured.mjs in.glb out.glb [--size 1024] [--float-position]
// --float-position: keep vertex positions in real units. Needed when site code reads or skins geometry directly (otherwise the scale moves to the node).
import { NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions'
import { dedup, prune, weld, reorder, quantize, textureCompress } from '@gltf-transform/functions'
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer'
const [src, dst, ...rest] = process.argv.slice(2), size = rest.includes('--size') ? +rest[rest.indexOf('--size') + 1] : 2048
if (!src || !dst) { console.error('usage: pack_textured.mjs in.glb out.glb [--size 1024]'); process.exit(2) }
await MeshoptEncoder.ready; await MeshoptDecoder.ready
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder })
const doc = await io.read(src), count = () => doc.getRoot().listTextures().length, before = count()
await doc.transform(dedup(), prune({ keepAttributes: true }), weld())
let sharp; try { sharp = (await import('sharp')).default } catch { console.warn('sharp is not installed: textures stay PNG/JPG. npm i -D sharp to get WebP') }
if (sharp) { await doc.transform(textureCompress({ encoder: sharp, targetFormat: 'webp', slots: /^(?!normalTexture)/, quality: 85, resize: [size, size] }), textureCompress({ encoder: sharp, targetFormat: 'webp', slots: /^normalTexture$/, quality: 95, resize: [size, size] })) }
await doc.transform(reorder({ encoder: MeshoptEncoder }), quantize({ quantizeTexcoord: 14, quantizeNormal: 10, ...(rest.includes('--float-position') ? { pattern: /^(NORMAL|TANGENT|TEXCOORD_\d+)$/ } : {}) }))
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
await io.write(dst, doc); if (!count() && before) throw new Error('textures were lost'); console.log(dst, count(), 'textures')
