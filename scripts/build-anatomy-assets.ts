/**
 * Build the ANATOMIA anatomical asset library from BodyParts3D 4.0.
 *
 * Input  : .cache/bodyparts3d/partof_BP3D_4.0_obj_99/*.obj
 *          (BodyParts3D PART-OF tree, polygon reduction 99 %, CC BY 4.0)
 *          .cache/bodyparts3d/partof_element_parts.txt (compound organs)
 *          assets/crosswalk.json (atlas record -> source name patterns)
 *
 * Output : public/anatomy/<system>/<id>.glb        (one mesh node per source part)
 *          assets/manifests/structures.json       (asset manifest)
 *          assets/manifests/relationships.json    (source part-of edges)
 *          assets/manifests/asset-index.json      (coverage summary)
 *          src/data/assets.ts                     (typed runtime manifest)
 *
 * Coordinates: BodyParts3D millimetres (x right, y posterior, z superior) are
 * converted to ANATOMIA body space in metres: (x, z, -y) / 1000. Nothing is
 * rescaled per structure, so the imported parts keep their relative anatomy.
 *
 * Every node keeps the source part's English name, FMA concept id and side in
 * its glTF extras, so selection can name the exact part the user clicked.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Document, NodeIO } from '@gltf-transform/core'
import { dedup, prune, weld } from '@gltf-transform/functions'

const CACHE = '.cache/bodyparts3d'
const PARTS_DIR = join(CACHE, 'partof_BP3D_4.0_obj_99')
const COMPOUNDS = join(CACHE, 'partof_element_parts.txt')
const INCLUSIONS = join(CACHE, 'partof_inclusion_relation_list.txt')
const CROSSWALK = 'assets/crosswalk.json'
const OUT = 'public/anatomy'
const MANIFESTS = 'assets/manifests'

const SOURCE = 'BodyParts3D 4.0 (PART-OF tree, polygon reduction 99%)'
const LICENSE = 'CC BY 4.0'
const ATTRIBUTION =
  'BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International'

interface SourcePart {
  file: string
  fma: string
  name: string
  positions: Float32Array
  normals: Float32Array
  indices: Uint16Array | Uint32Array
  triangles: number
  bounds: { min: [number, number, number]; max: [number, number, number] }
}

interface Compound {
  fma: string
  name: string
  files: string[]
}

const toNumber = (value: string) => Number.parseFloat(value)

function header(text: string, pattern: RegExp): string | null {
  const match = text.match(pattern)
  return match ? match[1].trim() : null
}

function readPart(file: string): SourcePart | null {
  const text = readFileSync(join(PARTS_DIR, `${file}.obj`), 'utf8')
  const lines = text.split('\n')
  const head = lines.slice(0, 16).join('\n')
  const fma = header(head, /# Concept ID\s*:\s*(FMA\d+)/)
  const name = header(head, /# English name\s*:\s*(.+)/)
  if (!fma || !name) return null

  const positions: number[] = []
  const indices: number[] = []
  for (const line of lines) {
    if (line.startsWith('v ')) {
      const [, x, y, z] = line.split(/\s+/)
      // millimetres -> metres, z-up -> y-up, anterior = -y
      positions.push(toNumber(x) / 1000, toNumber(z) / 1000, -toNumber(y) / 1000)
    } else if (line.startsWith('f ')) {
      const corners = line.trim().split(/\s+/).slice(1)
      const ids = corners.map((corner) => Number.parseInt(corner.split('/')[0], 10) - 1)
      for (let i = 1; i + 1 < ids.length; i++) indices.push(ids[0], ids[i], ids[i + 1])
    }
  }
  if (positions.length === 0 || indices.length === 0) return null

  // Area-weighted vertex normals, so the decimated surfaces shade smoothly.
  const normals = new Float32Array(positions.length)
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i] * 3
    const b = indices[i + 1] * 3
    const c = indices[i + 2] * 3
    const ux = positions[b] - positions[a]
    const uy = positions[b + 1] - positions[a + 1]
    const uz = positions[b + 2] - positions[a + 2]
    const vx = positions[c] - positions[a]
    const vy = positions[c + 1] - positions[a + 1]
    const vz = positions[c + 2] - positions[a + 2]
    const nx = uy * vz - uz * vy
    const ny = uz * vx - ux * vz
    const nz = ux * vy - uy * vx
    for (const vertex of [a, b, c]) {
      normals[vertex] += nx
      normals[vertex + 1] += ny
      normals[vertex + 2] += nz
    }
  }
  for (let i = 0; i < normals.length; i += 3) {
    const length = Math.hypot(normals[i], normals[i + 1], normals[i + 2]) || 1
    normals[i] /= length
    normals[i + 1] /= length
    normals[i + 2] /= length
  }

  const min: [number, number, number] = [Infinity, Infinity, Infinity]
  const max: [number, number, number] = [-Infinity, -Infinity, -Infinity]
  for (let i = 0; i < positions.length; i += 3) {
    for (let axis = 0; axis < 3; axis++) {
      min[axis] = Math.min(min[axis], positions[i + axis])
      max[axis] = Math.max(max[axis], positions[i + axis])
    }
  }

  return {
    file,
    fma,
    name,
    positions: new Float32Array(positions),
    normals,
    indices: positions.length / 3 < 65_535 ? new Uint16Array(indices) : new Uint32Array(indices),
    triangles: indices.length / 3,
    bounds: { min, max },
  }
}

function sideOf(name: string): 'left' | 'right' | 'midline' {
  const lower = name.toLowerCase()
  if (lower.startsWith('left ') || lower.includes(' of left ')) return 'left'
  if (lower.startsWith('right ') || lower.includes(' of right ')) return 'right'
  return 'midline'
}

function readCompounds(): Compound[] {
  if (!existsSync(COMPOUNDS)) return []
  const lines = readFileSync(COMPOUNDS, 'utf8').split('\n').slice(1)
  const map = new Map<string, Compound>()
  for (const line of lines) {
    const [fma, name, file] = line.split('\t')
    if (!fma || !name || !file) continue
    const key = `${fma}\t${name}`
    const existing = map.get(key)
    if (existing) existing.files.push(file)
    else map.set(key, { fma, name, files: [file] })
  }
  return [...map.values()]
}

function round(value: number): number {
  return Math.round(value * 1000) / 1000
}

const crosswalk = JSON.parse(readFileSync(CROSSWALK, 'utf8')) as {
  records: Record<string, string[]>
  substructures?: Record<string, { id: string; parts?: string[]; patterns?: string[] }[]>
  skip?: string[]
  exclude?: Record<string, string[]>
}

/** Substructure claims that named a part which does not exist. */
const claimErrors: string[] = []

if (!existsSync(PARTS_DIR)) {
  console.error(
    'BodyParts3D mesh archive not found. Download partof_BP3D_4.0_obj_99.zip into .cache/bodyparts3d and extract it.',
  )
  process.exit(1)
}

const files = readdirSync(PARTS_DIR)
  .filter((file) => file.endsWith('.obj'))
  .map((file) => file.replace(/\.obj$/, ''))

const parts = new Map<string, SourcePart>()
for (const file of files) {
  const part = readPart(file)
  if (part) parts.set(file, part)
}

const compounds = readCompounds()
console.log(`Source: ${parts.size} segmented parts, ${compounds.length} compound organs`)

function resolve(patterns: string[], exclude: string[] = []): SourcePart[] {
  if (patterns.length === 0) return []
  const regexes = patterns.map((pattern) => new RegExp(pattern, 'i'))
  const excluded = exclude.map((pattern) => new RegExp(pattern, 'i'))
  const matched = new Map<string, SourcePart>()

  for (const part of parts.values()) {
    if (regexes.some((regex) => regex.test(part.name))) matched.set(part.file, part)
  }
  for (const compound of compounds) {
    if (!regexes.some((regex) => regex.test(compound.name))) continue
    for (const file of compound.files) {
      const part = parts.get(file)
      if (part) matched.set(part.file, part)
    }
  }
  return [...matched.values()]
    .filter((part) => !excluded.some((regex) => regex.test(part.name)))
    .sort((a, b) => a.name.localeCompare(b.name))
}

/**
 * Resolve one substructure claim to source parts.
 *
 * A claim names exact BodyParts3D English names, so a renamed or mistyped part
 * is a hard build error: silently dropping it would leave the atlas with a bone
 * record and no bone. `patterns` is accepted as an escape hatch for a family of
 * parts, but exact names are the norm because they are what the manifest can
 * verify.
 */
function claimParts(claim: { id: string; parts?: string[]; patterns?: string[] }): Map<string, SourcePart> {
  const owned = new Map<string, SourcePart>()
  for (const name of claim.parts ?? []) {
    const matches = [...parts.values()].filter((part) => part.name === name)
    if (matches.length === 0) {
      console.error(`  substructure ${claim.id}: source has no part named "${name}"`)
      claimErrors.push(claim.id)
      continue
    }
    for (const part of matches) owned.set(part.file, part)
  }
  for (const pattern of claim.patterns ?? []) {
    const regex = new RegExp(pattern, 'i')
    for (const part of parts.values()) if (regex.test(part.name)) owned.set(part.file, part)
  }
  return owned
}

const systemTint: Record<string, number> = {
  skeletal: 0xd9d3c4,
  muscular: 0xa4695f,
  nervous: 0xe0cf9f,
  cardiovascular: 0xa8555c,
  respiratory: 0xb98d86,
  digestive: 0xa98063,
  urinary: 0xa17f78,
  endocrine: 0xb39a68,
  reproductive: 0xa68078,
}

interface ManifestEntry {
  id: string
  name: string
  system: string
  category: string
  url: string
  bytes: number
  triangles: number
  bounds: { min: [number, number, number]; max: [number, number, number] }
  source: string
  license: string
  attribution: string
  parts: { name: string; fma: string; side: 'left' | 'right' | 'midline' }[]
}

const atlas = JSON.parse(readFileSync('data/anatomy.json', 'utf8')) as {
  structures: {
    id: string
    name: string
    system: string
    category: string
  }[]
}
const atlasRecords = new Map<string, (typeof atlas.structures)[number]>()
for (const record of atlas.structures) {
  if (!atlasRecords.has(record.id)) atlasRecords.set(record.id, record)
}

const manifest: ManifestEntry[] = []
const usedParts = new Map<string, SourcePart>()
const io = new NodeIO()

await mkdirSync(MANIFESTS, { recursive: true })

const skipped = new Set(crosswalk.skip ?? [])

/**
 * Write one record's asset from a set of source parts.
 *
 * Shared by the aggregate records and by every substructure child, so a bone
 * carved out of the skull is written by exactly the same code that writes the
 * skull itself and cannot drift in tagging, materials or manifest shape.
 */
async function writeAsset(
  id: string,
  record: { id: string; name: string; system: string; category: string },
  selected: SourcePart[],
  tint: number,
  { quiet = false } = {},
): Promise<ManifestEntry | null> {
  if (selected.length === 0) return null
  const doc = new Document()
  const scene = doc.createScene(id)
  const buffer = doc.createBuffer()
  const material = doc
    .createMaterial(record.system)
    .setBaseColorFactor([
      (tint >> 16) / 255,
      ((tint >> 8) & 0xff) / 255,
      (tint & 0xff) / 255,
      1,
    ])
    .setMetallicFactor(0)
    .setRoughnessFactor(0.58)
    .setDoubleSided(true)

  const min: [number, number, number] = [Infinity, Infinity, Infinity]
  const max: [number, number, number] = [-Infinity, -Infinity, -Infinity]
  let triangles = 0

  for (const part of selected) {
    const position = doc
      .createAccessor(`${part.file}:position`)
      .setType('VEC3')
      .setArray(part.positions as Float32Array<ArrayBuffer>)
      .setBuffer(buffer)
    const normal = doc
      .createAccessor(`${part.file}:normal`)
      .setType('VEC3')
      .setArray(part.normals as Float32Array<ArrayBuffer>)
      .setBuffer(buffer)
    const index = doc
      .createAccessor(`${part.file}:index`)
      .setType('SCALAR')
      .setArray(part.indices as Uint32Array<ArrayBuffer>)
      .setBuffer(buffer)
    const primitive = doc
      .createPrimitive()
      .setAttribute('POSITION', position)
      .setAttribute('NORMAL', normal)
      .setIndices(index)
      .setMaterial(material)
    const mesh = doc.createMesh(`${part.file}:mesh`).addPrimitive(primitive)
    doc
      .createNode(part.name)
      .setMesh(mesh)
      .setExtras({ fma: part.fma, part: part.name, side: sideOf(part.name) })
    scene.addChild(doc.getRoot().listNodes().at(-1)!)

    for (let axis = 0; axis < 3; axis++) {
      min[axis] = Math.min(min[axis], part.bounds.min[axis])
      max[axis] = Math.max(max[axis], part.bounds.max[axis])
    }
    triangles += part.triangles
    usedParts.set(part.file, part)
  }

  await doc.transform(weld(), dedup(), prune())

  const built = doc
    .getRoot()
    .listNodes()
    .filter((node) => node.getMesh())
    .map((node) => {
      const extras = node.getExtras() as { fma?: string; part?: string; side?: string }
      return {
        name: extras.part ?? node.getName(),
        fma: extras.fma ?? '',
        side: (extras.side ?? 'midline') as 'left' | 'right' | 'midline',
      }
    })
  const glb = await io.writeBinary(doc)

  const url = `/anatomy/${record.system}/${id}.glb`
  mkdirSync(join(OUT, record.system), { recursive: true })
  writeFileSync(join(OUT, record.system, `${id}.glb`), glb)

  const entry: ManifestEntry = {
    id,
    name: record.name,
    system: record.system,
    category: record.category,
    url,
    bytes: glb.byteLength,
    triangles: Math.round(triangles),
    bounds: {
      min: min.map(round) as [number, number, number],
      max: max.map(round) as [number, number, number],
    },
    source: SOURCE,
    license: LICENSE,
    attribution: ATTRIBUTION,
    parts: built,
  }

  if (!quiet) {
    console.log(
      `  ${id.padEnd(26)} ${String(selected.length).padStart(3)} parts  ${String(Math.round(triangles)).padStart(7)} tris  ${String(glb.byteLength).padStart(8)} B`,
    )
  }
  return entry
}

for (const [id, patterns] of Object.entries(crosswalk.records)) {
  const record = atlasRecords.get(id)
  if (!record) {
    console.warn(`crosswalk: unknown record id ${id}`)
    continue
  }
  if (skipped.has(id)) continue

  const claims = crosswalk.substructures?.[id] ?? []
  const claimed = new Map<string, Map<string, SourcePart>>()
  const claimedFiles = new Set<string>()
  for (const claim of claims) {
    const owned = claimParts(claim)
    if (owned.size === 0) {
      console.warn(`crosswalk: substructure ${claim.id} claimed no parts`)
      continue
    }
    claimed.set(claim.id, owned)
    for (const file of owned.keys()) claimedFiles.add(file)
  }

  // The parent keeps every part that no child substructure owns, so the skull
  // still draws its leftover fragments and each claimed bone is drawn once.
  const parentParts = resolve(patterns, crosswalk.exclude?.[id]).filter(
    (part) => !claimedFiles.has(part.file),
  )
  const tint = systemTint[record.system] ?? 0xaab4bc
  const parentEntry = await writeAsset(id, record, parentParts, tint)
  if (parentEntry) manifest.push(parentEntry)
  else if (claims.length === 0) console.warn(`crosswalk: no source parts matched ${id}`)

  for (const [childId, owned] of claimed) {
    const child = atlasRecords.get(childId)
    if (!child) {
      console.warn(`crosswalk: substructure ${childId} is not an atlas record`)
      continue
    }
    const childTint = systemTint[child.system] ?? tint
    const entry = await writeAsset(childId, child, [...owned.values()], childTint, { quiet: true })
    if (entry) {
      manifest.push(entry)
      console.log(
        `  ${childId.padEnd(26)} ${String(entry.parts.length).padStart(3)} parts  ${String(entry.triangles).padStart(7)} tris  (substructure of ${id})`,
      )
    }
  }
}

if (claimErrors.length > 0) {
  console.error(`\n${claimErrors.length} substructure claim(s) named a part the source does not have.`)
  process.exit(1)
}

// The body envelope: the source skin surface, drawn translucently instead of a
// procedural silhouette.
let envelope: { url: string; triangles: number; bytes: number } | null = null
const skinParts = resolve(['^skin$'])
if (skinParts.length > 0) {
  const doc = new Document()
  const scene = doc.createScene('skin')
  const buffer = doc.createBuffer()
  const material = doc
    .createMaterial('skin')
    .setBaseColorFactor([0.72, 0.83, 0.9, 1])
    .setRoughnessFactor(0.4)
    .setDoubleSided(true)
  let triangles = 0
  for (const part of skinParts) {
    const position = doc
      .createAccessor(`${part.file}:position`)
      .setType('VEC3')
      .setArray(part.positions as Float32Array<ArrayBuffer>)
      .setBuffer(buffer)
    const normal = doc
      .createAccessor(`${part.file}:normal`)
      .setType('VEC3')
      .setArray(part.normals as Float32Array<ArrayBuffer>)
      .setBuffer(buffer)
    const index = doc
      .createAccessor(`${part.file}:index`)
      .setType('SCALAR')
      .setArray(part.indices as Uint32Array<ArrayBuffer>)
      .setBuffer(buffer)
    const primitive = doc
      .createPrimitive()
      .setAttribute('POSITION', position)
      .setAttribute('NORMAL', normal)
      .setIndices(index)
      .setMaterial(material)
    scene.addChild(
      doc
        .createNode(part.name)
        .setMesh(doc.createMesh(`${part.file}:mesh`).addPrimitive(primitive)),
    )
    triangles += part.triangles
  }
  await doc.transform(weld(), dedup(), prune())
  const glb = await io.writeBinary(doc)
  mkdirSync(join(OUT, 'skeletal'), { recursive: true })
  writeFileSync(join(OUT, 'skeletal', 'skin.glb'), glb)
  envelope = { url: '/anatomy/skeletal/skin.glb', triangles, bytes: glb.byteLength }
  console.log(`  body envelope: ${skinParts.length} parts, ${triangles} triangles`)
}

manifest.sort((a, b) => a.id.localeCompare(b.id))
writeFileSync(join(MANIFESTS, 'structures.json'), JSON.stringify(manifest, null, 2))

// Source part-of edges among the parts actually used, for provenance.
const useFma = new Set([...usedParts.values()].map((part) => part.fma))
const partOf: { parent: string; parentFma: string; child: string; childFma: string }[] = []
if (existsSync(INCLUSIONS)) {
  const lines = readFileSync(INCLUSIONS, 'utf8').split('\n').slice(1)
  for (const line of lines) {
    const [parentFma, parentName, childFma, childName] = line.split('\t')
    if (!parentFma || !childFma) continue
    if (!useFma.has(parentFma) || !useFma.has(childFma)) continue
    partOf.push({
      parent: parentName,
      parentFma,
      child: childName,
      childFma,
    })
  }
}
writeFileSync(join(MANIFESTS, 'relationships.json'), JSON.stringify(partOf, null, 2))

const mapped = new Set(manifest.map((entry) => entry.id))
const remaining = [...atlasRecords.keys()].filter((id) => !mapped.has(id))
const hasGeometry = (id: string) => {
  const record = atlas.structures.find((entry) => entry.id === id)
  return Boolean(record && 'parts' in record && (record as { parts?: unknown[] }).parts && (record as { parts: unknown[] }).parts.length > 0)
}
const grouping = remaining.filter((id) => !hasGeometry(id))
const index = {
  dataset: SOURCE,
  license: LICENSE,
  attribution: ATTRIBUTION,
  structures: manifest.length,
  sourceParts: usedParts.size,
  triangles: manifest.reduce((total, entry) => total + entry.triangles, 0),
  bytes: manifest.reduce((total, entry) => total + entry.bytes, 0),
  procedural: remaining.filter((id) => hasGeometry(id) && !skipped.has(id)).sort(),
  grouping: grouping.sort(),
  aggregates: [...skipped].filter((id) => hasGeometry(id)).sort(),
}
writeFileSync(join(MANIFESTS, 'asset-index.json'), JSON.stringify(index, null, 2))

const runtime = `/**
 * Generated by \`bun run assets:build\` from BodyParts3D 4.0.
 * Do not edit by hand. See ATTRIBUTION.md for source and licence.
 */
export interface StructureAsset {
  readonly id: string
  readonly name: string
  readonly system: string
  readonly category: string
  readonly url: string
  readonly bytes: number
  readonly triangles: number
  readonly bounds: { readonly min: [number, number, number]; readonly max: [number, number, number] }
  readonly source: string
  readonly license: string
  readonly attribution: string
  readonly parts: readonly { readonly name: string; readonly fma: string; readonly side: 'left' | 'right' | 'midline' }[]
}

export const STRUCTURE_ASSETS: Readonly<Record<string, StructureAsset>> = ${JSON.stringify(
  Object.fromEntries(manifest.map((entry) => [entry.id, entry])),
  null,
  2,
)}

export const assetFor = (id: string | null | undefined): StructureAsset | undefined =>
  id ? STRUCTURE_ASSETS[id] : undefined

/**
 * Aggregate records whose anatomy is drawn by their own child records. Their
 * procedural geometry must not be drawn next to the imported child meshes.
 */
export const BODY_ENVELOPE: { url: string; triangles: number; bytes: number; source: string; license: string; attribution: string } | null = ${JSON.stringify(
  envelope
    ? { ...envelope, source: SOURCE, license: LICENSE, attribution: ATTRIBUTION }
    : null,
)}

export const PROCEDURAL_AGGREGATES: ReadonlySet<string> = new Set(${JSON.stringify(
  [...skipped].filter((id) => {
    const record = atlas.structures.find((entry) => entry.id === id)
    return Boolean(record && 'parts' in record && (record as { parts?: unknown[] }).parts && (record as { parts: unknown[] }).parts.length > 0)
  }),
)}) as ReadonlySet<string>
`
writeFileSync('src/data/assets.ts', runtime)

console.log(
  `\nBuilt ${manifest.length} structures from ${usedParts.size} source parts: ${index.triangles} triangles, ${(index.bytes / 1024).toFixed(0)} KB.`,
)
console.log(`Procedural (no source asset): ${remaining.length}`)
if (remaining.length > 0) console.log(`  ${remaining.join(', ')}`)
