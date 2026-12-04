import { readFileSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { BODY_STRUCTURES, BRAIN_STRUCTURES, findStructure } from '@/data'
import {
  BODY_ENVELOPE,
  PROCEDURAL_AGGREGATES,
  STRUCTURE_ASSETS,
  assetFor,
} from '@/data/assets'

const assets = Object.values(STRUCTURE_ASSETS)
const manifest = JSON.parse(
  readFileSync('assets/manifests/structures.json', 'utf8'),
) as typeof assets
const index = JSON.parse(readFileSync('assets/manifests/asset-index.json', 'utf8')) as {
  structures: number
  sourceParts: number
  triangles: number
  procedural: string[]
  grouping: string[]
  aggregates: string[]
  license: string
  attribution: string
}
const relationships = JSON.parse(
  readFileSync('assets/manifests/relationships.json', 'utf8'),
) as { parent: string; parentFma: string; child: string; childFma: string }[]

describe('anatomical asset manifest', () => {
  it('has one manifest entry per runtime asset, with matching ids', () => {
    expect(manifest.length).toBe(assets.length)
    expect(new Set(manifest.map((entry) => entry.id)).size).toBe(manifest.length)
    for (const entry of manifest) {
      const runtime = STRUCTURE_ASSETS[entry.id]
      expect(runtime).toBeDefined()
      expect(runtime.url).toBe(entry.url)
      expect(runtime.triangles).toBe(entry.triangles)
    }
  })

  it('maps every asset to an anatomical record in the explorer that shows it', () => {
    for (const entry of assets) {
      const record = findStructure(entry.id, entry.id.includes('lobe') ? 'brain' : 'body')

      expect(record, `missing record for ${entry.id}`).toBeDefined()
      expect(record?.name).toBe(entry.name)
      expect(record?.system).toBe(entry.system)
    }
  })

  it('carries source, licence and attribution for every asset', () => {
    expect(index.license).toBe('CC BY 4.0')
    expect(index.attribution).toMatch(/Database Center for Life Science/)
    for (const entry of assets) {
      expect(entry.source).toMatch(/BodyParts3D/)
      expect(entry.license).toBe(index.license)
      expect(entry.attribution).toBe(index.attribution)
      expect(entry.parts.length).toBeGreaterThan(0)
    }
  })

  it('names every source part with an FMA concept id and a side', () => {
    for (const entry of assets) {
      for (const part of entry.parts) {
        expect(part.fma).toMatch(/^FMA\d+$/)
        expect(part.name.length).toBeGreaterThan(0)
        expect(['left', 'right', 'midline']).toContain(part.side)
      }
      // One FMA concept may legitimately be several meshes (e.g. a chamber's
      // free wall and septum), so concepts are not required to be unique.
      expect(new Set(entry.parts.map((part) => part.fma)).size).toBeGreaterThan(0)
    }
  })

  it('writes a real binary glTF file for every asset, with normals', () => {
    for (const entry of assets) {
      const path = `public${entry.url}`
      const bytes = readFileSync(path)
      expect(bytes.byteLength).toBe(entry.bytes)
      expect(statSync(path).size).toBeGreaterThan(1024)
      expect(bytes.readUInt32LE(0)).toBe(0x46546c67) // 'glTF'
      expect(bytes.readUInt32LE(4)).toBe(2)
      expect(bytes.readUInt32LE(8)).toBe(bytes.byteLength)

      const jsonLength = bytes.readUInt32LE(12)
      const json = JSON.parse(bytes.subarray(20, 20 + jsonLength).toString('utf8')) as {
        accessors: { type: string }[]
        meshes: { primitives: { attributes: Record<string, number> }[] }[]
        materials: { doubleSided?: boolean }[]
      }
      // dedup() may share one mesh between identical parts, so the file count is
      // a lower bound; the node-level test below asserts one node per part.
      expect(json.meshes.length).toBeGreaterThan(0)
      for (const mesh of json.meshes) {
        for (const primitive of mesh.primitives) {
          expect(primitive.attributes.POSITION).toBeTypeOf('number')
          expect(primitive.attributes.NORMAL).toBeTypeOf('number')
        }
      }
      for (const material of json.materials) expect(material.doubleSided).toBe(true)
    }
  })

  it('keeps one selectable mesh per source part, not one merged body', () => {
    for (const entry of assets) {
      const bytes = readFileSync(`public${entry.url}`)
      const jsonLength = bytes.readUInt32LE(12)
      const json = JSON.parse(bytes.subarray(20, 20 + jsonLength).toString('utf8')) as {
        nodes: { name: string; extras?: { fma?: string; part?: string; side?: string } }[]
      }
      const tagged = json.nodes.filter((node) => node.extras?.fma && node.extras.part)
      expect(tagged.length).toBe(entry.parts.length)
      expect(tagged.every((node) => /^FMA\d+$/.test(node.extras!.fma!))).toBe(true)
      expect(tagged.every((node) => ['left', 'right', 'midline'].includes(node.extras!.side!))).toBe(
        true,
      )
    }
  })

  it('accounts for every record: a segmented asset or a documented reconstruction', () => {
    const mapped = new Set(assets.map((entry) => entry.id))
    const records = [...BODY_STRUCTURES, ...BRAIN_STRUCTURES]
    const unaccounted = records.filter(
      (record) =>
        !mapped.has(record.id) &&
        !index.procedural.includes(record.id) &&
        !index.grouping.includes(record.id) &&
        !index.aggregates.includes(record.id),
    )
    expect(unaccounted).toEqual([])

    for (const id of index.procedural) {
      expect(mapped.has(id)).toBe(false)
      expect(findStructure(id, 'body') ?? findStructure(id, 'brain')).toBeDefined()
    }
    for (const id of index.grouping) {
      const record = findStructure(id, 'body') ?? findStructure(id, 'brain')
      expect(record?.parts.length).toBe(0)
    }
  })

  it('does not draw aggregate procedural geometry next to imported child meshes', () => {
    for (const id of PROCEDURAL_AGGREGATES) {
      expect(STRUCTURE_ASSETS[id]).toBeUndefined()
      const record = findStructure(id, 'body') ?? findStructure(id, 'brain')
      expect(record?.parts.length).toBeGreaterThan(0)
    }
    expect(PROCEDURAL_AGGREGATES.has('vertebral-column')).toBe(true)
    expect(PROCEDURAL_AGGREGATES.has('brain')).toBe(false)
  })

  it('resolves an imported asset by id and ignores unknown ids', () => {
    expect(assetFor('heart')?.url).toBe('/anatomy/cardiovascular/heart.glb')
    expect(assetFor('hippocampus')?.url).toBe('/anatomy/nervous/hippocampus.glb')
    expect(assetFor('not-a-structure')).toBeUndefined()
    expect(assetFor(null)).toBeUndefined()
  })

  it('keeps the body envelope separate from the selectable structures', () => {
    expect(BODY_ENVELOPE).not.toBeNull()
    expect(Object.values(STRUCTURE_ASSETS).some((entry) => entry.url === BODY_ENVELOPE!.url)).toBe(
      false,
    )
    const bytes = readFileSync(`public${BODY_ENVELOPE!.url}`)
    expect(bytes.readUInt32LE(0)).toBe(0x46546c67)
    expect(BODY_ENVELOPE!.triangles).toBeGreaterThan(1000)
  })

  it('records source part-of relationships that reference real FMA concepts', () => {
    expect(relationships.length).toBeGreaterThan(0)
    for (const edge of relationships) {
      expect(edge.parentFma).toMatch(/^FMA\d+$/)
      expect(edge.childFma).toMatch(/^FMA\d+$/)
      expect(edge.parent.length).toBeGreaterThan(0)
      expect(edge.child.length).toBeGreaterThan(0)
    }
  })
})
