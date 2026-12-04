import type { LayerId, Structure } from '@/types/anatomy'

/**
 * The anatomical layer system.
 *
 * Layers are ordered from the surface inward and are orthogonal to body
 * systems: the cardiovascular layer holds the heart and every vessel, while
 * "internal organ detail" holds the subdivisions (renal pyramids, lung lobes,
 * heart chambers) that sit inside a parent organ. A structure belongs to
 * exactly one layer, so toggling a layer is a single predicate and never a
 * graph walk.
 *
 * The layer of a structure is explicit (`structure.layer`) where the record is
 * unusual, and otherwise derived here from its system and category. Derivation
 * is the single source of truth: the scene, the sidebar and the status bar all
 * call `layerOf()`, so they can never disagree about which layer an object is
 * in.
 */

export interface LayerMeta {
  id: LayerId
  name: string
  latin?: string
  description: string
  /** Order from the surface inward. */
  order: number
  /** Default opacity when the layer is first shown. */
  defaultOpacity?: number
}

export const LAYERS: LayerMeta[] = [
  {
    id: 'body-surface',
    name: 'External body surface',
    latin: 'Cutis',
    description:
      'The translucent skin envelope. It is a reference shell only: it is never selectable and never hides the anatomy it encloses.',
    order: 1,
    defaultOpacity: 0.13,
  },
  {
    id: 'superficial-fascia',
    name: 'Superficial fascia',
    latin: 'Fascia superficialis',
    description:
      'Loose connective tissue and the subcutaneous fat layer between skin and deep fascia. Shown as a faint veil where the dataset segments it.',
    order: 2,
    defaultOpacity: 0.2,
  },
  {
    id: 'deep-fascia',
    name: 'Deep fascia',
    latin: 'Fascia profunda',
    description:
      'Dense sheets that enclose muscles and separate compartments: the fascia lata, brachial fascia, thoracolumbar fascia and the retinacula.',
    order: 3,
    defaultOpacity: 0.3,
  },
  {
    id: 'superficial-muscles',
    name: 'Superficial muscles',
    description:
      'Muscles immediately deep to the deep fascia: deltoid, pectoralis major, latissimus dorsi, trapezius, rectus abdominis, gluteus maximus, the quadriceps and hamstrings, gastrocnemius and the facial muscles.',
    order: 4,
  },
  {
    id: 'deep-muscles',
    name: 'Deep muscles',
    description:
      'Muscles beneath the superficial layer: pectoralis minor, rhomboids, serratus anterior, the obliques and transversus abdominis, brachialis, gluteus medius and minimus, soleus, tibialis anterior and the intrinsic muscles.',
    order: 5,
  },
  {
    id: 'skeleton',
    name: 'Skeletal system',
    latin: 'Systema skeletale',
    description:
      'Every bone and joint surface, from the individual skull bones to the phalanges. Each bone is its own selectable record inside its parent region.',
    order: 6,
  },
  {
    id: 'ligaments-tendons',
    name: 'Ligaments and tendons',
    latin: 'Ligamenta et tendines',
    description:
      'Dense regular connective tissue joining bone to bone or muscle to bone: joint capsules, collateral and cruciate ligaments, the calcaneal tendon and the aponeuroses.',
    order: 7,
  },
  {
    id: 'nervous',
    name: 'Nervous system',
    latin: 'Systema nervosum',
    description:
      'Brain, spinal cord, plexuses and peripheral nerves, with the autonomic chains. Open the brain explorer for the cortex and deep grey matter.',
    order: 8,
  },
  {
    id: 'cardiovascular',
    name: 'Cardiovascular system',
    latin: 'Systema cardiovasculare',
    description:
      'The four-chambered heart, its valves and coronary supply, the great vessels and the systemic arterial and venous trees.',
    order: 9,
  },
  {
    id: 'respiratory',
    name: 'Respiratory system',
    latin: 'Systema respiratorium',
    description:
      'Upper airway, trachea, bronchi and bronchioles, the lobed lungs, pleura and the diaphragm.',
    order: 10,
  },
  {
    id: 'digestive',
    name: 'Digestive system',
    latin: 'Systema digestorium',
    description:
      'Alimentary tract from the oral cavity to the rectum, with the liver, biliary tree, pancreas and spleen.',
    order: 11,
  },
  {
    id: 'urinary',
    name: 'Urinary system',
    latin: 'Systema urinarium',
    description:
      'Kidneys, ureters, bladder and urethra. The renal cortex, medulla and pyramids are in the organ-detail layer.',
    order: 12,
  },
  {
    id: 'endocrine',
    name: 'Endocrine system',
    latin: 'Systema endocrinum',
    description:
      'Pituitary, pineal, thyroid, parathyroids, adrenals, pancreatic islets and thymus.',
    order: 13,
  },
  {
    id: 'reproductive',
    name: 'Reproductive system',
    latin: 'Systema genitale',
    description:
      'Gonads and accessory organs of both reference bodies, as organ-level anatomy.',
    order: 14,
  },
  {
    id: 'organ-detail',
    name: 'Internal organ detail',
    description:
      'Subdivisions inside an organ: the renal cortex and medulla, lung lobes and fissures, heart chambers and valves, liver lobes, brain ventricles and nuclei.',
    order: 15,
  },
]

export const LAYER_BY_ID = new Map(LAYERS.map((layer) => [layer.id, layer] as const))

/**
 * Records whose layer is not implied by their system. Everything else derives.
 * A child subdivision of an organ belongs to the organ-detail layer even though
 * its system is the parent's.
 */
const EXPLICIT: Record<string, LayerId> = {
  // Subdivisions of organs.
  'renal-cortex': 'organ-detail',
  'renal-medulla': 'organ-detail',
  nephron: 'organ-detail',
  'right-lung': 'respiratory',
  'left-lung': 'respiratory',
  'bronchial-tree': 'respiratory',
  bronchioles: 'respiratory',
  alveoli: 'organ-detail',
  pleura: 'organ-detail',
  liver: 'digestive',
  gallbladder: 'digestive',
  'bile-ducts': 'digestive',
  // The heart and its chambers/valves: the organ itself is cardiovascular, its
  // internal subdivisions are organ detail.
  heart: 'cardiovascular',
  'right-atrium': 'organ-detail',
  'right-ventricle': 'organ-detail',
  'left-atrium': 'organ-detail',
  'left-ventricle': 'organ-detail',
  'tricuspid-valve': 'organ-detail',
  'pulmonary-valve': 'organ-detail',
  'mitral-valve': 'organ-detail',
  'aortic-valve': 'organ-detail',
  'coronary-arteries': 'cardiovascular',
  // Ligaments, tendons and retinacula.
  'flexor-retinaculum': 'ligaments-tendons',
  'iliotibial-tract': 'ligaments-tendons',
  'calcaneal-tendon': 'ligaments-tendons',
  'inguinal-ligament': 'ligaments-tendons',
  // Facial muscles are superficial.
  'orbicularis-oculi': 'superficial-muscles',
  'orbicularis-oris': 'superficial-muscles',
  'zygomaticus-major': 'superficial-muscles',
  'masseter': 'superficial-muscles',
  temporalis: 'deep-muscles',
  'levator-labii-superioris': 'superficial-muscles',
  'depressor-anguli-oris': 'superficial-muscles',
  frontalis: 'superficial-muscles',
  'occipitalis': 'superficial-muscles',
  'levator-palpebrae': 'deep-muscles',
  // Small skeletal muscles of the orbit and pharynx the dataset segments.
  'lateral-rectus': 'deep-muscles',
  'medial-rectus': 'deep-muscles',
  'superior-rectus': 'deep-muscles',
  'inferior-rectus': 'deep-muscles',
  'superior-oblique': 'deep-muscles',
  'inferior-oblique': 'deep-muscles',
}

/**
 * Muscles that lie immediately under the deep fascia. Everything else in the
 * muscular system is deep. The set is explicit because "superficial" is an
 * anatomical judgement about a specific muscle, not a rule that can be derived
 * from a bounding box.
 */
const SUPERFICIAL_MUSCLES = new Set([
  'deltoid',
  'pectoralis-major',
  'latissimus-dorsi',
  'trapezius',
  'rectus-abdominis',
  'external-oblique',
  'gluteus-maximus',
  'quadriceps-femoris',
  'biceps-femoris',
  'semitendinosus',
  'semimembranosus',
  'gastrocnemius',
  'biceps-brachii',
  'triceps-brachii',
  'brachioradialis',
  'tibialis-anterior',
  'sternocleidomastoid',
  'orbicularis-oculi',
  'orbicularis-oris',
  'zygomaticus-major',
  'masseter',
  'frontalis',
  'occipitalis',
  'levator-labii-superioris',
  'depressor-anguli-oris',
  'platysma',
])

export function layerOf(structure: Pick<Structure, 'id' | 'system' | 'category' | 'layer'>): LayerId {
  if (structure.layer) return structure.layer
  const explicit = EXPLICIT[structure.id]
  if (explicit) return explicit

  switch (structure.system) {
    case 'muscular':
      return SUPERFICIAL_MUSCLES.has(structure.id) ? 'superficial-muscles' : 'deep-muscles'
    case 'skeletal':
      return structure.category === 'joint' ? 'skeleton' : 'skeleton'
    case 'nervous':
      return 'nervous'
    case 'cardiovascular':
      return 'cardiovascular'
    case 'respiratory':
      return 'respiratory'
    case 'digestive':
      return 'digestive'
    case 'urinary':
      return 'urinary'
    case 'endocrine':
      return 'endocrine'
    case 'reproductive':
      return 'reproductive'
    default:
      return 'organ-detail'
  }
}

/** Layers that actually contain at least one record in the current dataset. */
export function layersWithContent(
  structures: Pick<Structure, 'id' | 'system' | 'category' | 'layer'>[],
): LayerMeta[] {
  const present = new Set(structures.map(layerOf))
  return LAYERS.filter((layer) => present.has(layer.id))
}

export const defaultLayerVisibility = (): Record<LayerId, boolean> =>
  Object.fromEntries(LAYERS.map((layer) => [layer.id, true])) as Record<LayerId, boolean>

export const defaultLayerOpacity = (): Record<LayerId, number> =>
  Object.fromEntries(
    LAYERS.map((layer) => [layer.id, layer.defaultOpacity ?? 1]),
  ) as Record<LayerId, number>
