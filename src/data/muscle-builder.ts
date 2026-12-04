import type { AnatomicalRelation, Attribute, Part, RegionId, Vec3, Structure } from '@/types/anatomy'
import { MUSCLE_REFS } from './refs'

/**
 * Builder for skeletal muscles.
 *
 * Every muscle is drawn as a lofted belly, not an ellipsoid: a `sweep` follows
 * the line of pull from origin to insertion, is wide at the gaster and narrows
 * into tendon at each end, and can be flattened into a strap or a sheet. That is
 * the difference between a body that reads as anatomy and one that reads as a
 * bag of sausages.
 *
 * A single `sweep` interpolates its section linearly from `radii` to
 * `radiiEnd`, so it can only make a tapered tube. A muscle belly is widest part
 * way along, so `belly()` builds the two halves separately and joins them at
 * the gaster. That is why the helper exists rather than every record calling
 * the primitive directly.
 */
export interface MuscleInput {
  id: string
  name: string
  latin: string
  region: RegionId
  parentId?: string
  location: string
  functions: [string, string, ...string[]]
  description: string
  attributes: Attribute[]
  facts?: string[]
  terminology?: { term: string; meaning: string }[]
  relations?: AnatomicalRelation[]
  parts: Part[]
  mirrored?: boolean
  layer?: Structure['layer']
}

export function muscle(input: MuscleInput): Structure {
  return {
    id: input.id,
    name: input.name,
    latin: input.latin,
    category: 'muscle',
    system: 'muscular',
    region: input.region,
    parentId: input.parentId,
    view: 'body',
    location: input.location,
    functions: input.functions,
    description: input.description,
    attributes: input.attributes,
    facts: input.facts,
    terminology: input.terminology,
    references: MUSCLE_REFS,
    relations: [
      ...(input.parentId ? [{ id: input.parentId, kind: 'part-of' as const }] : []),
      ...(input.relations ?? []),
    ],
    parts: input.parts,
    mirrored: input.mirrored ?? true,
    layer: input.layer,
  }
}

/**
 * The fusiform profile of a muscle belly.
 *
 * A gaster is widest at `peak` and tapers into its tendons at both ends, but
 * the swell is a smooth curve, not two straight tapers: the profile is
 * `sin(pi * s^skew)^shape`, skewed so its maximum falls on `peak` and damped
 * so the belly is full over most of its length and narrows quickly near the
 * attachments. Returns scales relative to the widest section, so the ends sit
 * at `endScale` and the gaster reaches 1.
 */
function bellyProfile(peak: number, endScale: number, shape = 0.7, samples = 56): number[] {
  const skew = Math.log(0.5) / Math.log(peak)
  return Array.from({ length: samples }, (_, i) => {
    const s = i / (samples - 1)
    const ridge = Math.sin(Math.PI * Math.pow(s, skew))
    return endScale + (1 - endScale) * Math.pow(Math.max(0, ridge), shape)
  })
}

/**
 * A fusiform muscle belly along a path.
 *
 * `radii` is the section at the widest point, placed at `peak` (0–1 along the
 * path). The ends taper to `endScale` of that section, so the mesh is the
 * spindle of a real gaster rather than a uniform tube. The belly is one
 * continuous lofted surface: the profile is sampled per ring, so there is no
 * ring where two tapered halves meet and no shading crease along the gaster.
 */
export function belly(
  points: Vec3[],
  radii: [number, number],
  options: { peak?: number; flat?: number; twist?: number; endScale?: number } = {},
): Part[] {
  const peak = Math.min(0.9, Math.max(0.1, options.peak ?? 0.42))
  const scale = options.endScale ?? 0.22
  return [
    {
      shape: {
        kind: 'sweep',
        points,
        radii,
        radiiEnd: radii,
        profile: bellyProfile(peak, scale),
        twist: options.twist,
        segments: 52,
        radialSegments: 22,
      },
    },
  ]
}

/**
 * A flat strap or sheet, for rectus abdominis, the obliques and the fascial
 * muscles. The superellipse exponent is raised so the cross-section is a
 * rounded rectangle rather than a circle.
 */
export function strap(points: Vec3[], radii: [number, number], flat = 4): Part[] {
  // A strap keeps its width almost to its attachments, so its profile is much
  // flatter than a spindle and the superellipse section is closer to a slab.
  return belly(points, radii, { flat, peak: 0.5, endScale: 0.82 })
}

/**
 * A tendon.
 *
 * Tendons are flat bands, not cords: the tibialis anterior tendon is about 5 mm
 * wide and 3 mm thick where it crosses the ankle, and it has to fit in the few
 * millimetres between the tibia and the skin. A round cord of the same
 * cross-sectional area pokes through. Pass `[width, thickness]` for a real
 * section, or a single number for a thin cord where the shape does not matter.
 */
export function tendon(points: Vec3[], section: number | [number, number]): Part {
  const [w, t] = typeof section === 'number' ? [section, section * 0.7] : section
  return {
    shape: {
      kind: 'sweep',
      points,
      radii: [w, t],
      radiiEnd: [w * 0.55, t * 0.4],
      flat: typeof section === 'number' ? 2 : 3.4,
      segments: 12,
      radialSegments: 10,
    },
  }
}

/** A tendon sheet, such as an aponeurosis or a broad insertion. */
export function aponeurosis(points: Vec3[], radii: [number, number]): Part[] {
  return belly(points, radii, { flat: 6, peak: 0.5, endScale: 0.9 })
}
