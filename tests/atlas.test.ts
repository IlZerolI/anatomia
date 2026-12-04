import { describe, expect, it } from 'vitest'
import {
  ALL_STRUCTURES,
  BODY_STRUCTURES,
  BRAIN_STRUCTURES,
  BRAIN_BY_ID,
  CATEGORY_LABEL,
  SYSTEMS,
  SYSTEM_BY_ID,
  buildHierarchy,
  findStructure,
  referencedBy,
  relatedStructures,
  structuresFor,
  systemCounts,
  validateAnatomy,
} from '@/data'
import { REGIONS } from '@/data/systems'
import { searchAnatomy } from '@/lib/search'
import { structureBounds, structureGeometry } from '@/lib/geometry'

const VIEWS = ['body', 'brain'] as const

describe('atlas integrity', () => {
  it('has no validation errors', () => {
    const errors = validateAnatomy().filter((issue) => issue.severity === 'error')
    expect(errors, JSON.stringify(errors, null, 2)).toHaveLength(0)
  })

  it('covers every system and region with real records', () => {
    expect(BODY_STRUCTURES.length).toBeGreaterThanOrEqual(60)
    expect(BRAIN_STRUCTURES.length).toBeGreaterThanOrEqual(25)
    for (const system of SYSTEMS) {
      expect(
        BODY_STRUCTURES.some((structure) => structure.system === system.id),
        `${system.id} has no body structures`,
      ).toBe(true)
    }
    for (const region of REGIONS) {
      expect(
        ALL_STRUCTURES.some((structure) => structure.region === region.id),
        `${region.id} has no structures`,
      ).toBe(true)
    }
  })

  it('keeps identifiers unique within an explorer', () => {
    for (const view of VIEWS) {
      const ids = structuresFor(view).map((structure) => structure.id)
      expect(new Set(ids).size, `${view} duplicate ids: ${ids.length - new Set(ids).size}`).toBe(
        ids.length,
      )
    }
  })

  it('gives every record specific, referenced content', () => {
    for (const structure of ALL_STRUCTURES) {
      expect(structure.name.trim().length, structure.id).toBeGreaterThan(2)
      expect(structure.location.trim().length, structure.id).toBeGreaterThan(20)
      expect(structure.description.trim().length, structure.id).toBeGreaterThan(140)
      expect(structure.functions.length, structure.id).toBeGreaterThanOrEqual(2)
      expect(structure.attributes.length, structure.id).toBeGreaterThanOrEqual(3)
      expect(structure.references.length, structure.id).toBeGreaterThanOrEqual(2)
      expect(CATEGORY_LABEL[structure.category], structure.id).toBeTruthy()

      const prose = `${structure.description} ${structure.location} ${structure.attributes
        .map((attribute) => attribute.value)
        .join(' ')}`.toLowerCase()
      for (const placeholder of ['lorem', 'placeholder text', 'todo', 'tbd', 'as string', 'foo bar']) {
        expect(prose.includes(placeholder), `${structure.id} contains "${placeholder}"`).toBe(false)
      }
    }
  })

  it('resolves every relation, parent and focus target', () => {
    const allIds = new Set(ALL_STRUCTURES.map((structure) => structure.id))
    for (const view of VIEWS) {
      const index = new Map(structuresFor(view).map((structure) => [structure.id, structure]))
      for (const structure of index.values()) {
        for (const relation of structure.relations) {
          // A relation may point into the other explorer.
          expect(allIds.has(relation.id), `${view}: ${structure.id} → ${relation.id}`).toBe(true)
        }
        if (structure.parentId) {
          expect(index.has(structure.parentId), `${view}: parent of ${structure.id}`).toBe(true)
        }
        expect(findStructure(structure.id, view), structure.id).toBeDefined()
      }
    }
    // Every cross-explorer relation must still be reachable in its own explorer.
    for (const structure of ALL_STRUCTURES) {
      for (const relation of structure.relations) {
        const target = ALL_STRUCTURES.find((entry) => entry.id === relation.id)
        expect(target, `${structure.id} → ${relation.id}`).toBeDefined()
      }
    }
  })

  it('lateralises every brain structure and marks paired geometry', () => {
    for (const structure of BRAIN_STRUCTURES) {
      expect(structure.hemisphere, structure.id).toBeTruthy()
      if (structure.mirrored) {
        expect(structure.hemisphere).not.toBe('midline')
      }
    }
  })

  it('builds a hierarchy with roots for each explorer', () => {
    const body = buildHierarchy('body')
    const brain = buildHierarchy('brain')
    expect(body.length).toBeGreaterThan(3)
    expect(brain.some((node) => node.structure.id === 'cerebrum')).toBe(true)
    expect(brain.some((node) => node.structure.id === 'brainstem')).toBe(true)
    const cerebrum = brain.find((node) => node.structure.id === 'cerebrum')
    expect(cerebrum?.children.some((child) => child.structure.id === 'frontal-lobe')).toBe(true)
  })

  it('reports structure counts per system', () => {
    const counts = systemCounts('body')
    expect(counts.length).toBeGreaterThanOrEqual(8)
    const total = counts.reduce((sum, entry) => sum + entry.shown, 0)
    expect(total).toBe(BODY_STRUCTURES.length)
  })

  it('finds both forward and reverse relationships', () => {
    const heart = findStructure('heart', 'body')
    expect(heart).toBeDefined()
    const related = relatedStructures(heart!, 'body').map((entry) => entry.structure.id)
    expect(related).toContain('aorta')
    expect(related).toContain('left-ventricle')

    const inbound = referencedBy(heart!, 'body').map((entry) => entry.structure.id)
    expect(inbound).toContain('left-ventricle')
    expect(inbound).toContain('aorta')
  })
})

describe('search', () => {
  it('finds structures by common name', () => {
    expect(searchAnatomy('heart')[0]?.structure.id).toBe('heart')
    expect(searchAnatomy('hippocampus')[0]?.structure.id).toBe('hippocampus')
  })

  it('finds structures by Latin name', () => {
    expect(searchAnatomy('hepar')[0]?.structure.id).toBe('liver')
    expect(searchAnatomy('encephalon')[0]?.structure.id).toBe('brain')
  })

  it('finds structures by clinical synonym and terminology', () => {
    expect(searchAnatomy('windpipe')[0]?.structure.id).toBe('trachea')
    const sylvius = searchAnatomy('sylvius')
    expect(sylvius[0]?.structure.id).toBe('lateral-sulcus')
  })

  it('scopes a search to the current explorer', () => {
    const brainOnly = searchAnatomy('hippocampus', { view: 'brain', scope: 'view' })
    expect(brainOnly.length).toBeGreaterThan(0)
    expect(brainOnly.every((hit) => hit.structure.view === 'brain' || hit.structure.view === 'both')).toBe(true)

    const bodyScoped = searchAnatomy('hippocampus', { view: 'body', scope: 'view' })
    expect(bodyScoped.length).toBe(0)

    const everywhere = searchAnatomy('hippocampus', { view: 'body', scope: 'all' })
    expect(everywhere.length).toBeGreaterThan(0)
  })

  it('never invents results for an unknown query', () => {
    expect(searchAnatomy('zzzznotastructure')).toHaveLength(0)
  })
})

describe('geometry', () => {
  it('builds real geometry for every selectable structure', () => {
    for (const structure of ALL_STRUCTURES) {
      const geometry = structureGeometry(structure, structure.mirrored ? 'left' : 'single')
      if (structure.parts.length === 0) {
        expect(geometry, structure.id).toBeNull()
        continue
      }
      expect(geometry, structure.id).not.toBeNull()
      const position = geometry!.getAttribute('position')
      expect(position.count, structure.id).toBeGreaterThan(0)
      expect(geometry!.getAttribute('normal'), structure.id).toBeDefined()
      expect(Number.isFinite(position.getX(0)), structure.id).toBe(true)
    }
  })

  it('keeps the thyroid lobes narrow and flattened against the trachea', () => {
    const thyroid = findStructure('thyroid', 'body')
    expect(thyroid).toBeDefined()
    const geometry = structureGeometry(thyroid!)!
    geometry.computeBoundingBox()
    const bounds = geometry.boundingBox!

    expect(bounds.max.x - bounds.min.x).toBeLessThanOrEqual(0.06)
    expect(bounds.max.y - bounds.min.y).toBeGreaterThanOrEqual(0.05)
    expect(bounds.max.z - bounds.min.z).toBeLessThanOrEqual(0.02)
  })

  it('mirrors paired brain structures across the midline', () => {
    const lobe = BRAIN_BY_ID.get('frontal-lobe')
    expect(lobe?.mirrored).toBe(true)
    const left = structureGeometry(lobe!, 'left')!
    const right = structureGeometry(lobe!, 'right')!
    left.computeBoundingBox()
    right.computeBoundingBox()
    expect(left.boundingBox!.min.x).toBeGreaterThanOrEqual(-0.001)
    expect(right.boundingBox!.max.x).toBeLessThanOrEqual(0.001)
  })

  it('frames structures with a positive bounding radius', () => {
    for (const structure of ALL_STRUCTURES) {
      const bounds = structureBounds(structure)
      expect(bounds.radius, structure.id).toBeGreaterThan(0)
      expect(bounds.center.every((value) => Number.isFinite(value)), structure.id).toBe(true)
    }
  })

  it('does not pretend a group record has its own mesh', () => {
    const group = BRAIN_BY_ID.get('cerebrum')
    expect(group?.parts).toHaveLength(0)
    expect(SYSTEM_BY_ID.get('nervous')).toBeDefined()
  })
})
