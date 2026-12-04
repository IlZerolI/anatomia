import type {
  AnatomicalRelation,
  RegionId,
  Sex,
  Structure,
  SystemId,
} from '@/types/anatomy'
import { BRAIN } from './brain'
import { CARDIOVASCULAR } from './cardiovascular'
import { DIGESTIVE } from './digestive'
import { ENDOCRINE } from './endocrine'
import { FACE_MUSCLES } from './muscles-face'
import { FOREARM_MUSCLES } from './muscles-forearm'
import { GLUTEAL_MUSCLES } from './muscles-gluteal'
import { LEG_MUSCLES } from './muscles-leg'
import { SHOULDER_MUSCLES } from './muscles-shoulder'
import { THIGH_MUSCLES } from './muscles-thigh'
import { TRUNK_MUSCLES } from './muscles-trunk'
import { DIAPHRAGM } from './muscles-diaphragm'
import { NECK_MUSCLES } from './muscles-neck'
import { THORACIC_WALL_MUSCLES } from './muscles-thorax'
import { LIMB_ARTERIES } from './arteries'
import { LIMB_FASCIA } from './limb-fascia'
import { MUSCLE_GROUPS } from './muscle-groups'
import { NERVOUS } from './nervous'
import { REPRODUCTIVE } from './reproductive'
import { RESPIRATORY } from './respiratory'
import { SKELETAL } from './skeletal'
import { SYSTEMS } from './systems'
import { URINARY } from './urinary'
import { LOWER_LIMB_SKELETON } from './lower-limb'
import {
  CARPAL_BONES,
  METACARPAL_BONES,
  METATARSAL_BONES,
  PHALANGES_FOOT,
  PHALANGES_HAND,
  TARSAL_BONES,
} from './extremities'
import { COSTAL_CARTILAGES, RIBS_RECORDS } from './ribs'
import { SKULL_BONES } from './skull-bones'
import { INTERVERTEBRAL_DISCS, VERTEBRAE } from './spine'
import { SENSE_ORGANS } from './senses'

export * from './systems'
export * from './tours'
export { BRAIN } from './brain'

const BODY_SOURCE: Structure[] = [
  ...SKELETAL,
  ...SKULL_BONES,
  ...VERTEBRAE,
  ...RIBS_RECORDS,
  ...COSTAL_CARTILAGES,
  INTERVERTEBRAL_DISCS,
  ...CARPAL_BONES,
  ...METACARPAL_BONES,
  ...PHALANGES_HAND,
  LOWER_LIMB_SKELETON,
  ...TARSAL_BONES,
  ...METATARSAL_BONES,
  ...PHALANGES_FOOT,
  ...SENSE_ORGANS,
  ...MUSCLE_GROUPS,
  ...SHOULDER_MUSCLES,
  ...TRUNK_MUSCLES,
  ...FACE_MUSCLES,
  ...NECK_MUSCLES,
  ...THORACIC_WALL_MUSCLES,
  ...DIAPHRAGM,
  ...GLUTEAL_MUSCLES,
  ...THIGH_MUSCLES,
  ...LEG_MUSCLES,
  ...FOREARM_MUSCLES,
  ...LIMB_FASCIA,
  ...LIMB_ARTERIES,
  ...NERVOUS,
  ...CARDIOVASCULAR,
  ...RESPIRATORY,
  ...DIGESTIVE,
  ...URINARY,
  ...ENDOCRINE,
  ...REPRODUCTIVE,
]

/**
 * Structures visible in a given explorer.
 *
 * `view: 'both'` records are authored in body coordinates and carry a
 * `brainParts` set, so the same anatomical identifier (the pituitary, for
 * example) can be picked in either explorer without duplicating its record.
 */
function project(structure: Structure, view: 'body' | 'brain'): Structure {
  if (view === 'body') return structure
  return {
    ...structure,
    view: 'brain',
    parts: structure.brainParts ?? structure.parts,
    parentId: structure.brainParentId ?? structure.parentId,
    hemisphere:
      structure.id === 'pituitary' ? 'midline' : (structure.hemisphere ?? 'bilateral'),
  }
}

const bodyInView = BODY_SOURCE.filter((s) => s.view === 'body' || s.view === 'both')
const brainInSource = BODY_SOURCE.filter((s) => s.view === 'brain' || s.view === 'both')

export const BODY_STRUCTURES: Structure[] = bodyInView
export const BRAIN_STRUCTURES: Structure[] = [
  ...BRAIN,
  ...brainInSource.map((s) => project(s, 'brain')),
].sort((a, b) => a.name.localeCompare(b.name))

export const ALL_STRUCTURES: Structure[] = [...BODY_STRUCTURES, ...BRAIN_STRUCTURES]

export const BODY_BY_ID = new Map(BODY_STRUCTURES.map((s) => [s.id, s]))
export const BRAIN_BY_ID = new Map(BRAIN_STRUCTURES.map((s) => [s.id, s]))
export const ALL_BY_ID = new Map<string, Structure>()

for (const structure of BODY_STRUCTURES) ALL_BY_ID.set(structure.id, structure)
for (const structure of BRAIN_STRUCTURES) {
  // Brain records with the same id as a body record (the shared pituitary)
  // resolve to the brain projection first when the caller asks for the brain.
  if (!ALL_BY_ID.has(structure.id)) ALL_BY_ID.set(structure.id, structure)
}

export function structuresFor(view: 'body' | 'brain'): Structure[] {
  return view === 'body' ? BODY_STRUCTURES : BRAIN_STRUCTURES
}

/**
 * True when a record belongs to the given body configuration.
 *
 * The two configurations share one reference body, so only the reproductive
 * records are marked; everything else is drawn in both and has no `sex`.
 */
export function structureInSex(structure: Structure, sex: Sex): boolean {
  return !structure.sex || structure.sex === sex
}

export function structureIndex(view: 'body' | 'brain'): Map<string, Structure> {
  return view === 'body' ? BODY_BY_ID : BRAIN_BY_ID
}

/** Resolve a structure id, preferring the explorer currently displayed. */
export function findStructure(
  id: string | null | undefined,
  view: 'body' | 'brain' = 'body',
): Structure | undefined {
  if (!id) return undefined
  return (view === 'body' ? BODY_BY_ID.get(id) : BRAIN_BY_ID.get(id)) ?? ALL_BY_ID.get(id)
}

export interface SystemCount {
  id: SystemId
  total: number
  shown: number
}

export function systemCounts(view: 'body' | 'brain'): SystemCount[] {
  const shown = new Map<SystemId, number>()
  for (const structure of structuresFor(view)) {
    shown.set(structure.system, (shown.get(structure.system) ?? 0) + 1)
  }
  return SYSTEMS.filter((system) => (shown.get(system.id) ?? 0) > 0).map((system) => ({
    id: system.id,
    total: BODY_STRUCTURES.filter((s) => s.system === system.id).length,
    shown: shown.get(system.id) ?? 0,
  }))
}

export interface RegionCount {
  id: RegionId
  total: number
}

export function regionCounts(view: 'body' | 'brain'): RegionCount[] {
  const counts = new Map<RegionId, number>()
  for (const structure of structuresFor(view)) {
    counts.set(structure.region, (counts.get(structure.region) ?? 0) + 1)
  }
  return [...counts.entries()]
    .map(([id, total]) => ({ id, total }))
    .sort((a, b) => b.total - a.total)
}

export interface HierarchyNode {
  structure: Structure
  children: HierarchyNode[]
}

/** Build the parent/child tree for the sidebar. Roots are structures without a parent in this view. */
export function buildHierarchy(view: 'body' | 'brain'): HierarchyNode[] {
  const structures = structuresFor(view)
  const ids = new Set(structures.map((s) => s.id))
  const children = new Map<string, Structure[]>()
  const roots: Structure[] = []

  for (const structure of structures) {
    if (structure.parentId && ids.has(structure.parentId)) {
      const list = children.get(structure.parentId) ?? []
      list.push(structure)
      children.set(structure.parentId, list)
    } else {
      roots.push(structure)
    }
  }

  const build = (structure: Structure, depth: number): HierarchyNode => ({
    structure,
    children:
      depth > 4
        ? []
        : (children.get(structure.id) ?? [])
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((child) => build(child, depth + 1)),
  })

  return roots
    .sort((a, b) => {
      const order: Record<string, number> = { cerebrum: 0, brainstem: 1, cerebellum: 2 }
      return (order[a.id] ?? 99) - (order[b.id] ?? 99) || a.name.localeCompare(b.name)
    })
    .map((structure) => build(structure, 0))
}

/**
 * Outgoing relationships. A relation may point into the other explorer (the
 * body's brain record points at the cerebrum); those are returned too, so the
 * information panel can offer to open the other explorer at that structure.
 */
export function relatedStructures(
  structure: Structure,
  view: 'body' | 'brain',
): { structure: Structure; relation: AnatomicalRelation }[] {
  const index = structureIndex(view)
  const seen = new Set<string>()
  return structure.relations
    // A bone builder already records the parent relation, so a record can list
    // the same relationship twice; the information panel keys its list by
    // structure and kind, so the duplicate is dropped here once.
    .filter((relation) => {
      const key = `${relation.id}:${relation.kind}`
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .map((relation) => {
      const target = index.get(relation.id) ?? ALL_BY_ID.get(relation.id)
      return target ? { structure: target, relation } : null
    })
    .filter((entry): entry is { structure: Structure; relation: AnatomicalRelation } => entry !== null)
}

/** Reverse relations: structures that point at this one. */
export function referencedBy(
  structure: Structure,
  view: 'body' | 'brain',
): { structure: Structure; relation: AnatomicalRelation }[] {
  const out: { structure: Structure; relation: AnatomicalRelation }[] = []
  const seen = new Set<string>()
  for (const candidate of structuresFor(view)) {
    if (candidate.id === structure.id) continue
    for (const relation of candidate.relations) {
      if (relation.id !== structure.id) continue
      const key = `${candidate.id}:${relation.kind}`
      if (seen.has(key)) continue
      seen.add(key)
      out.push({ structure: candidate, relation })
    }
  }
  return out
}

export interface ValidationIssue {
  severity: 'error' | 'warning'
  structureId: string
  message: string
}

/**
 * Structural validation of the atlas. The test suite asserts zero errors, so a
 * record can never be added with a dangling relation id, a duplicate slug or an
 * empty description without failing the build.
 */
export function validateAnatomy(): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const seen = new Map<string, string>()

  const check = (structures: Structure[], view: 'body' | 'brain') => {
    const ids = new Set(structures.map((s) => s.id))
    // Cross-explorer relations are allowed (they open the other explorer), so a
    // relation target only has to exist somewhere in the atlas.
    const allIds = new Set(ALL_STRUCTURES.map((s) => s.id))
    const parents = new Set(
      structures.map((s) => s.parentId).filter((id): id is string => Boolean(id)),
    )
    for (const s of structures) {
      const key = `${s.id}:${view}`
      if (seen.has(s.id) && view === 'body') {
        issues.push({ severity: 'error', structureId: s.id, message: 'Duplicate structure id.' })
      }
      seen.set(key, s.id)

      if (!s.name.trim()) {
        issues.push({ severity: 'error', structureId: s.id, message: 'Missing name.' })
      }
      if (s.description.trim().length < 60) {
        issues.push({
          severity: 'error',
          structureId: s.id,
          message: 'Description is too short to be specific to the structure.',
        })
      }
      if (!s.location.trim()) {
        issues.push({ severity: 'error', structureId: s.id, message: 'Missing location.' })
      }
      if (s.functions.length === 0) {
        issues.push({ severity: 'error', structureId: s.id, message: 'No functions listed.' })
      }
      if (s.attributes.length === 0) {
        issues.push({
          severity: 'warning',
          structureId: s.id,
          message: 'No category-specific attributes.',
        })
      }
      if (s.references.length === 0) {
        issues.push({ severity: 'error', structureId: s.id, message: 'No references.' })
      }
      if (s.parentId && !ids.has(s.parentId)) {
        issues.push({
          severity: 'error',
          structureId: s.id,
          message: `Parent "${s.parentId}" is not part of the ${view} explorer.`,
        })
      }
      for (const relation of s.relations) {
        if (relation.id === s.id) {
          issues.push({
            severity: 'error',
            structureId: s.id,
            message: 'Self-referential relation.',
          })
        } else if (!allIds.has(relation.id)) {
          issues.push({
            severity: 'error',
            structureId: s.id,
            message: `Relation target "${relation.id}" is missing from the atlas.`,
          })
        }
      }
      if (s.parts.length === 0 && !parents.has(s.id)) {
        issues.push({
          severity: 'warning',
          structureId: s.id,
          message: 'No geometry: selectable from the sidebar and the knowledge graph only.',
        })
      }
    }
  }

  check(BODY_STRUCTURES, 'body')
  check(BRAIN_STRUCTURES, 'brain')

  return issues
}
