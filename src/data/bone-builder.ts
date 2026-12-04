import type { AnatomicalRelation, Attribute, RegionId, Structure } from '@/types/anatomy'
import { BONE_REFS } from './refs'

/**
 * Builder for individual bones that are drawn from the segmented dataset.
 *
 * The atlas names every bone separately (the frontal bone is not "part of the
 * skull" in the picker — it *is* a record), but it must not invent mesh
 * geometry for them: those surfaces come from the licensed BodyParts3D parts,
 * claimed by the record's substructure entry in `assets/crosswalk.json`.
 * A record therefore carries empty `parts` and is given geometry only by the
 * asset pipeline.
 *
 * The builder exists so that every one of the ~90 regional bones still carries
 * the fields the atlas contract requires — a location, at least two functions,
 * at least three attributes and two references — rather than being a bare name.
 */
export interface BoneInput {
  id: string
  name: string
  latin?: string
  scientificName?: string
  region: RegionId
  parentId?: string
  location: string
  functions: [string, string, ...string[]]
  description: string
  attributes: Attribute[]
  facts?: string[]
  terminology?: { term: string; meaning: string }[]
  relations?: AnatomicalRelation[]
  /** Empty for dataset-backed bones; set only when the atlas draws the bone itself. */
  parts?: Structure['parts']
  mirrored?: boolean
  layer?: Structure['layer']
}

export function bone(input: BoneInput): Structure {
  return {
    id: input.id,
    name: input.name,
    latin: input.latin,
    scientificName: input.scientificName,
    category: 'bone',
    system: 'skeletal',
    region: input.region,
    parentId: input.parentId,
    view: 'body',
    location: input.location,
    functions: input.functions,
    description: input.description,
    attributes: input.attributes,
    facts: input.facts,
    terminology: input.terminology,
    references: BONE_REFS,
    relations: [
      ...(input.parentId ? [{ id: input.parentId, kind: 'part-of' as const }] : []),
      ...(input.relations ?? []),
    ],
    parts: input.parts ?? [],
    mirrored: input.mirrored,
    layer: input.layer,
  }
}
