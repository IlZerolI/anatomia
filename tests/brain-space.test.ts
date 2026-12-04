import { describe, expect, it } from 'vitest'
import { BODY_STRUCTURES, BRAIN_STRUCTURES, BRAIN, structuresFor, structureInSex } from '@/data'
import { STRUCTURE_ASSETS } from '@/data/assets'
import { BRAIN_CENTER, BRAIN_SCALE, structureBounds } from '@/lib/geometry'

describe('brain space', () => {
  it('marks every record in the brain dataset as brain-space geometry', () => {
    expect(BRAIN.length).toBeGreaterThan(30)
    for (const structure of BRAIN) {
      expect(structure.space, `${structure.id} is not marked brain space`).toBe('brain')
    }
  })

  it('does not convert records that are authored in body space', () => {
    // The pituitary is a body record projected into the brain explorer: its
    // brainParts are already in body space, so it must not be converted.
    const projected = structuresFor('brain').filter((s) => s.space !== 'brain')
    for (const structure of projected) {
      expect(BRAIN.includes(structure)).toBe(false)
    }
  })

  it('places the procedural brain records inside the head, not at the feet', () => {
    // The meninges are the widest procedural record: a closed sheet around the
    // brain. Before the conversion they were authored 10× too large at y ≈ 0.
    for (const id of ['meninges', 'corpus-callosum', 'central-sulcus', 'thalamus']) {
      const structure = BRAIN.find((entry) => entry.id === id)
      expect(structure, `${id} is missing from the brain dataset`).toBeDefined()
      const { center, radius } = structureBounds(structure!)
      expect(center[1], `${id} is not at head height`).toBeGreaterThan(BRAIN_CENTER[1] - 0.12)
      expect(center[1], `${id} is not at head height`).toBeLessThan(BRAIN_CENTER[1] + 0.12)
      // The brain is 0.17 m across; no procedural record may be larger.
      expect(radius, `${id} is far larger than the brain`).toBeLessThan(0.12)
    }
  })

  it('keeps imported brain meshes in the same head frame', () => {
    const frontal = STRUCTURE_ASSETS['frontal-lobe']
    expect(frontal).toBeDefined()
    expect(frontal.bounds.min[1]).toBeGreaterThan(BRAIN_CENTER[1] - 0.12)
    expect(frontal.bounds.max[1]).toBeLessThan(BRAIN_CENTER[1] + 0.12)
    expect(BRAIN_SCALE).toBeCloseTo(0.1, 5)
  })
})

describe('shared brain and female coverage', () => {
  it('draws one shared brain dataset, not a sex-specific one', () => {
    // Both body configurations use the same brain records and the same meshes.
    const brainIds = structuresFor('brain').map((s) => s.id)
    expect(new Set(brainIds).size).toBe(brainIds.length)
    expect(structuresFor('brain').length).toBe(BRAIN_STRUCTURES.length)
  })

  const find = (id: string) => {
    const structure = BODY_STRUCTURES.find((entry) => entry.id === id)
    if (!structure) throw new Error(`${id} is missing from the body dataset`)
    return structure
  }

  it('draws one shared reference body for both sexes', () => {
    // Only the reproductive records are marked by sex. The skeleton, muscles,
    // vessels and organs are the same geometry in both configurations, so the
    // female body cannot drift into a second, differently shaped model.
    for (const structure of BODY_STRUCTURES) {
      if (structure.system === 'reproductive') continue
      expect(structure.sex, `${structure.id} must not be sex-specific`).toBeUndefined()
    }
    for (const id of ['femur', 'biceps-brachii', 'skull', 'heart', 'liver']) {
      expect(structureInSex(find(id), 'female')).toBe(true)
      expect(structureInSex(find(id), 'male')).toBe(true)
    }
  })

  it('swaps only the pelvic organs between the two bodies', () => {
    const female = BODY_STRUCTURES.filter((structure) => structure.sex === 'female')
      .map((structure) => structure.id)
      .sort()
    const male = BODY_STRUCTURES.filter((structure) => structure.sex === 'male')
      .map((structure) => structure.id)
      .sort()
    expect(female).toEqual(['fallopian-tubes', 'ovary', 'uterus', 'vagina'])
    expect(male).toEqual(['penis', 'prostate', 'testis'])
    for (const id of female) expect(structureInSex(find(id), 'male'), id).toBe(false)
    for (const id of male) expect(structureInSex(find(id), 'female'), id).toBe(false)
  })
})
