/**
 * ANATOMIA — canonical anatomical data model.
 *
 * The data layer is deliberately independent of the renderer: a structure record
 * describes *what* a structure is and how it is positioned, while the geometry
 * builder turns `parts` into real BufferGeometry. Swapping an authored
 * procedural body for a licensed scanned model (GLB) therefore only requires a
 * new geometry provider, not a rewrite of the atlas.
 */

export type SystemId =
  | 'skeletal'
  | 'muscular'
  | 'nervous'
  | 'cardiovascular'
  | 'respiratory'
  | 'digestive'
  | 'urinary'
  | 'endocrine'
  | 'reproductive'

export type StructureCategory =
  | 'bone'
  | 'joint'
  | 'muscle'
  | 'tendon'
  | 'nerve'
  | 'artery'
  | 'vein'
  | 'organ'
  | 'gland'
  | 'brain-region'
  | 'brain-nucleus'
  | 'tract'
  | 'membrane'
  | 'cavity'

/**
 * Independently toggleable anatomical layers, ordered from the surface inward.
 *
 * Layers are orthogonal to body systems: the cardiovascular layer contains the
 * heart and every vessel, while "internal organ detail" contains the
 * subdivisions (renal pyramids, lung lobes, heart chambers) that sit inside a
 * parent organ. A structure belongs to exactly one layer, resolved by
 * `layerOf()` — an explicit `layer` wins, otherwise it is derived from the
 * system and category.
 */
export type LayerId =
  | 'body-surface'
  | 'superficial-fascia'
  | 'deep-fascia'
  | 'superficial-muscles'
  | 'deep-muscles'
  | 'skeleton'
  | 'ligaments-tendons'
  | 'nervous'
  | 'cardiovascular'
  | 'respiratory'
  | 'digestive'
  | 'urinary'
  | 'endocrine'
  | 'reproductive'
  | 'organ-detail'

export type RegionId =
  | 'head'
  | 'neck'
  | 'thorax'
  | 'abdomen'
  | 'pelvis'
  | 'upper-limb'
  | 'lower-limb'
  | 'central-nervous-system'

export type RelationKind =
  | 'part-of'
  | 'contains'
  | 'adjacent'
  | 'articulates-with'
  | 'attaches-to'
  | 'innervates'
  | 'supplies'
  | 'drains'
  | 'projects-to'
  | 'functional'

export type Vec3 = [number, number, number]

/** Primitive shapes the geometry builder can realise. */
export type Shape =
  | { kind: 'sphere'; radius: number; segments?: number }
  | { kind: 'ellipsoid'; radii: Vec3; segments?: number }
  | { kind: 'capsule'; radius: number; length: number }
  | { kind: 'cone'; radiusTop: number; radiusBottom: number; height: number }
  | { kind: 'tube'; points: Vec3[]; radius: number; closed?: boolean; tubularSegments?: number }
  | { kind: 'arc'; radius: number; thickness: number; arc: number }
  | { kind: 'box'; size: Vec3 }
  | { kind: 'lathe'; profile: [number, number][]; segments?: number }
  | {
      kind: 'patch'
      radii: Vec3
      /** Azimuth range in radians, measured from the lateral direction toward anterior. */
      lonRange: [number, number]
      /** Polar range in radians, measured from the superior pole. */
      latRange: [number, number]
      thickness?: number
      segments?: number
    }
  /**
   * A solid swept along a path, with an elliptical cross-section that changes
   * size along it and optional taper to a tendon. This is how a muscle belly is
   * drawn: a fusiform gaster that is wide at the belly and narrow at each
   * attachment, following the path of its fibres rather than an ellipsoid.
   *
   * `radii` are the semi-axes of the cross-section (width, thickness) in metres,
   * `radiiEnd` is the section at the far end (defaults to `radii` scaled by
   * `endScale`). `flat` raises the section from an ellipse to a superellipse,
   * which gives the flattened strap of a rectus abdominis or an obliquely
   * running fibre sheet instead of a round sausage.
   */
  | {
      kind: 'sweep'
      points: Vec3[]
      radii: [number, number]
      radiiEnd?: [number, number]
      /** End scale used when `radiiEnd` is absent; 0 tapers to a point. */
      endScale?: number
      /**
       * Section scale at evenly spaced rings from the first point to the last,
       * multiplied into the interpolated section. A fusiform muscle belly uses
       * it so one continuous mesh swells at the gaster; without it a belly has
       * to be two tapered halves joined at a hard ring.
       */
      profile?: number[]
      /** Superellipse exponent: 2 is an ellipse, higher is a flatter strap. */
      flat?: number
      /** Twist of the cross-section along the path, in radians. */
      twist?: number
      /** Rings between control points; smooths the path. */
      segments?: number
      /** Radial segments of the cross-section. */
      radialSegments?: number
      /** Cap the two ends (default true). */
      capped?: boolean
    }

/**
 * One geometric part of a structure. All transforms are applied in body space
 * (metres, +Y superior, +X to the anatomical left, +Z anterior), so every mesh
 * is authored in world coordinates and needs no scene-graph transforms.
 */
export interface Part {
  shape: Shape
  position?: Vec3
  /** Euler rotation in radians. */
  rotation?: Vec3
  scale?: Vec3
  /** Also draw an X-mirrored copy (left/right paired structure). */
  mirror?: boolean
}

export interface AnatomicalRelation {
  id: string
  kind: RelationKind
  note?: string
}

export interface Attribute {
  label: string
  value: string
}

export interface TerminologyEntry {
  term: string
  meaning: string
}

/**
 * A bibliographic reference. No URLs or page numbers are invented: these are
 * standard works that cover the structure.
 */
export interface Reference {
  work: string
  edition?: string
  note?: string
}

/** Body configuration. Both draw the same reference body. */
export type Sex = 'male' | 'female'

export interface Structure {
  /** Stable slug, unique across the atlas (also the API/database key). */
  id: string
  name: string
  /** Latin anatomical name, where one is established. */
  latin?: string
  /** Clinical / scientific synonym, where one exists. */
  scientificName?: string
  category: StructureCategory
  system: SystemId
  region: RegionId
  parentId?: string
  /** Parent used inside the brain explorer, when it differs from the body tree. */
  brainParentId?: string
  /** Plain-language description of where it sits. */
  location: string
  functions: string[]
  description: string
  /** Category-specific facts (origin/insertion for muscles, landmarks for bones…). */
  attributes: Attribute[]
  facts?: string[]
  terminology?: TerminologyEntry[]
  references: Reference[]
  relations: AnatomicalRelation[]
  /** Procedural geometry. Empty when the part is drawn only via a licensed model. */
  parts: Part[]
  /** Which explorer the structure belongs to. */
  view: 'body' | 'brain' | 'both'
  /** Brain structures: lateralisation. */
  hemisphere?: 'left' | 'right' | 'bilateral' | 'midline'
  /**
   * Brain-only geometry for a structure authored in body space. Present when
   * `view` is 'both', so the pituitary can be picked in both explorers.
   */
  brainParts?: Part[]
  /**
   * True for paired brain structures authored on the left side only: the
   * renderer draws a mirrored copy in the right hemisphere, so the hemisphere
   * separation control can move each copy with its hemisphere.
   */
  mirrored?: boolean
  /**
   * Authoring space of the procedural parts. Body records are authored in body
   * space (metres, feet at y = 0); brain records are authored in the separate
   * brain space (1 unit = 100 mm, origin at the centre of the brain). The
   * renderer converts brain space into body space once, so the brain explorer
   * can draw imported head assets and procedural records together.
   */
  space?: 'body' | 'brain'
  /**
   * Body configuration this record belongs to, when it belongs to only one.
   *
   * Both explorers draw the same reference body: the skeleton, muscles,
   * organs and skin do not change with sex. Only the reproductive organs
   * differ, so those records name their configuration here and the renderer
   * draws the matching set. A record without this field is drawn in both.
   */
  sex?: 'male' | 'female'
  /** Optional licensed asset that replaces the procedural geometry. */
  modelUrl?: string
  /**
   * Layer this structure belongs to. When absent, `layerOf()` derives it from
   * the system and category (see `data/layers.ts`).
   */
  layer?: LayerId
  /**
   * Substructures of an imported aggregate.
   *
   * The body dataset holds both an aggregate record (the skull, the rib cage)
   * and one record per real segmented bone. Drawing both would duplicate the
   * surface, so an aggregate never draws a part that a child `substructure`
   * claims. Each substructure names the source parts it owns, by exact BodyParts3D
   * English name or by a regular expression, and the build resolves them against
   * the real segmented names — so a claimed part that does not exist is a
   * manifest error rather than a silently missing bone.
   */
  substructures?: StructureSubstructure[]
  /**
   * True when the source dataset has no mesh for this record and the 3D view
   * intentionally draws nothing. The information panel and the status bar say
   * so instead of leaving the user to wonder.
   */
  meshUnavailable?: boolean
}

export interface StructureSubstructure {
  /** Record id of the child structure that owns the parts. */
  id: string
  /** Exact source part names (BodyParts3D English names). */
  parts?: string[]
  /** Case-insensitive regular expressions matched against source part names. */
  patterns?: string[]
}

export interface SystemMeta {
  id: SystemId
  name: string
  latin: string
  color: string
  description: string
  order: number
}

export interface RegionMeta {
  id: RegionId
  name: string
  order: number
}

export interface BrainMode {
  view: 'body' | 'brain'
  section: SectionState
}

export interface SectionState {
  enabled: boolean
  axis: 'sagittal' | 'coronal' | 'axial'
  /** Signed offset in brain-model units. */
  offset: number
  flipped: boolean
}
