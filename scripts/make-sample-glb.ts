/**
 * Generate a tiny, valid binary glTF (GLB) asset — an octahedral placeholder
 * mesh — so the atlas model-import path can be exercised without shipping a
 * third-party anatomical scan. The asset is clearly labelled as a sample.
 */
import { mkdir, writeFile } from 'node:fs/promises'

type Vec3 = [number, number, number]

const radius = 1
const corners: Vec3[] = [
  [radius, 0, 0],
  [-radius, 0, 0],
  [0, radius, 0],
  [0, -radius, 0],
  [0, 0, radius],
  [0, 0, -radius],
]

const faces: [number, number, number][] = [
  [0, 2, 4],
  [4, 2, 1],
  [1, 2, 5],
  [5, 2, 0],
  [0, 4, 3],
  [4, 1, 3],
  [1, 5, 3],
  [5, 0, 3],
]

const positions: number[] = []
const normals: number[] = []
const indices: number[] = []

for (const [a, b, c] of faces) {
  const p0 = corners[a]
  const p1 = corners[b]
  const p2 = corners[c]
  const base = positions.length / 3
  for (const point of [p0, p1, p2]) positions.push(...point)

  // Flat face normal.
  const u = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]]
  const v = [p2[0] - p0[0], p2[1] - p0[1], p2[2] - p0[2]]
  const normal = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  const length = Math.hypot(normal[0], normal[1], normal[2]) || 1
  for (let i = 0; i < 3; i++) normals.push(normal[0] / length, normal[1] / length, normal[2] / length)

  indices.push(base, base + 1, base + 2)
}

const positionBytes = Buffer.from(new Float32Array(positions).buffer)
const normalBytes = Buffer.from(new Float32Array(normals).buffer)
const indexBytes = Buffer.from(new Uint16Array(indices).buffer)
const binary = Buffer.concat([positionBytes, normalBytes, indexBytes])

const gltf = {
  asset: {
    version: '2.0',
    generator: 'ANATOMIA sample asset generator',
    copyright: 'CC0 — generated for the ANATOMIA atlas, not anatomical data',
  },
  scenes: [{ nodes: [0] }],
  scene: 0,
  nodes: [{ mesh: 0, name: 'sample-organism' }],
  meshes: [
    {
      name: 'sample-octahedron',
      primitives: [
        {
          attributes: { POSITION: 0, NORMAL: 1 },
          indices: 2,
          material: 0,
          mode: 4,
        },
      ],
    },
  ],
  materials: [
    {
      name: 'sample-tissue',
      doubleSided: true,
      pbrMetallicRoughness: {
        baseColorFactor: [0.33, 0.78, 0.9, 1],
        metallicFactor: 0.1,
        roughnessFactor: 0.55,
      },
    },
  ],
  accessors: [
    {
      bufferView: 0,
      componentType: 5126,
      count: positions.length / 3,
      type: 'VEC3',
      min: [-1, -1, -1],
      max: [1, 1, 1],
    },
    { bufferView: 1, componentType: 5126, count: normals.length / 3, type: 'VEC3' },
    { bufferView: 2, componentType: 5123, count: indices.length, type: 'SCALAR' },
  ],
  bufferViews: [
    { buffer: 0, byteOffset: 0, byteLength: positionBytes.length, target: 34962 },
    { buffer: 0, byteOffset: positionBytes.length, byteLength: normalBytes.length, target: 34962 },
    {
      buffer: 0,
      byteOffset: positionBytes.length + normalBytes.length,
      byteLength: indexBytes.length,
      target: 34963,
    },
  ],
  buffers: [{ byteLength: binary.length }],
}

const jsonText = JSON.stringify(gltf)
const jsonBytes = Buffer.from(jsonText, 'utf8')
const jsonPadding = (4 - (jsonBytes.length % 4)) % 4
const jsonChunk = Buffer.concat([jsonBytes, Buffer.alloc(jsonPadding, 0x20)])

const binPadding = (4 - (binary.length % 4)) % 4
const binChunk = Buffer.concat([binary, Buffer.alloc(binPadding, 0)])

const totalLength = 12 + 8 + jsonChunk.length + 8 + binChunk.length
const header = Buffer.alloc(12)
header.writeUInt32LE(0x46546c67, 0) // 'glTF'
header.writeUInt32LE(2, 4)
header.writeUInt32LE(totalLength, 8)

const jsonHeader = Buffer.alloc(8)
jsonHeader.writeUInt32LE(jsonChunk.length, 0)
jsonHeader.writeUInt32LE(0x4e4f534a, 4) // 'JSON'

const binHeader = Buffer.alloc(8)
binHeader.writeUInt32LE(binChunk.length, 0)
binHeader.writeUInt32LE(0x004e4942, 4) // 'BIN'

await mkdir('public/models', { recursive: true })
await writeFile(
  'public/models/sample.glb',
  Buffer.concat([header, jsonHeader, jsonChunk, binHeader, binChunk]),
)
console.log(`Wrote public/models/sample.glb (${totalLength} bytes, ${indices.length / 3} triangles)`)
