import type { RegionMeta, SystemId, SystemMeta } from '@/types/anatomy'

/** Body systems, in the order shown in the left sidebar. */
export const SYSTEMS: SystemMeta[] = [
  {
    id: 'skeletal',
    name: 'Skeletal',
    latin: 'Systema skeletale',
    color: '#e8edf4',
    description:
      '206 named bones together with the joints and ligaments that bind them. Provides the rigid framework, protects viscera, stores calcium and phosphate, and houses the marrow where blood cells are formed.',
    order: 1,
  },
  {
    id: 'muscular',
    name: 'Muscular',
    latin: 'Systema musculare',
    color: '#e8738f',
    description:
      'Over 600 skeletal muscles that convert chemical energy into movement, maintain posture and generate heat. Each muscle is described here with its origin, insertion, action and nerve supply.',
    order: 2,
  },
  {
    id: 'nervous',
    name: 'Nervous',
    latin: 'Systema nervosum',
    color: '#9879f5',
    description:
      'Central nervous system (brain and spinal cord) and peripheral nerves. It integrates sensory input, generates motor commands and regulates every other system.',
    order: 3,
  },
  {
    id: 'cardiovascular',
    name: 'Cardiovascular',
    latin: 'Systema cardiovasculare',
    color: '#e8935a',
    description:
      'Heart, valves, great vessels and the vascular tree. It maintains pressure and flow, distributing oxygen, nutrients and hormones while removing carbon dioxide and metabolic waste.',
    order: 4,
  },
  {
    id: 'respiratory',
    name: 'Respiratory',
    latin: 'Systema respiratorium',
    color: '#54c8e8',
    description:
      'Conducting airways and the gas-exchanging alveolar surface of the lungs. It moves air, warms and humidifies it, and exchanges oxygen and carbon dioxide across a membrane barely half a micrometre thick.',
    order: 5,
  },
  {
    id: 'digestive',
    name: 'Digestive',
    latin: 'Systema digestorium',
    color: '#e8b45a',
    description:
      'Alimentary tract from mouth to large intestine, with the liver, biliary tree and pancreas. It breaks food down mechanically and enzymatically, absorbs nutrients and eliminates residue.',
    order: 6,
  },
  {
    id: 'urinary',
    name: 'Urinary',
    latin: 'Systema urinarium',
    color: '#6c9ce8',
    description:
      'Kidneys, ureters, bladder and urethra. It filters plasma, reclaims water and solutes, regulates acid–base and electrolyte balance, and excretes metabolic waste as urine.',
    order: 7,
  },
  {
    id: 'endocrine',
    name: 'Endocrine',
    latin: 'Systema endocrinum',
    color: '#5fd3a8',
    description:
      'Ductless glands that release hormones into the bloodstream: pituitary, thyroid, adrenal cortex and medulla, pancreatic islets, and the pineal gland. These hormones set metabolic rate, growth, stress response and reproductive timing.',
    order: 8,
  },
  {
    id: 'reproductive',
    name: 'Reproductive',
    latin: 'Systema genitale',
    color: '#c48ee8',
    description:
      'Gonads and accessory reproductive organs, described here at an anatomical level. They produce gametes and sex steroids and provide the duct system for their transport.',
    order: 9,
  },
]

export const SYSTEM_BY_ID = new Map(SYSTEMS.map((system) => [system.id, system] as const))

export const REGIONS: RegionMeta[] = [
  { id: 'head', name: 'Head', order: 1 },
  { id: 'neck', name: 'Neck', order: 2 },
  { id: 'thorax', name: 'Thorax', order: 3 },
  { id: 'abdomen', name: 'Abdomen', order: 4 },
  { id: 'pelvis', name: 'Pelvis', order: 5 },
  { id: 'upper-limb', name: 'Upper limb', order: 6 },
  { id: 'lower-limb', name: 'Lower limb', order: 7 },
  { id: 'central-nervous-system', name: 'Central nervous system', order: 8 },
]

export const REGION_NAME: Record<RegionMeta['id'], string> = Object.fromEntries(
  REGIONS.map((r) => [r.id, r.name]),
) as Record<RegionMeta['id'], string>

export const CATEGORY_LABEL: Record<string, string> = {
  bone: 'Bone',
  joint: 'Joint',
  muscle: 'Skeletal muscle',
  tendon: 'Tendon / fascia',
  nerve: 'Nerve',
  artery: 'Artery',
  vein: 'Vein',
  organ: 'Organ',
  gland: 'Gland',
  'brain-region': 'Brain region',
  'brain-nucleus': 'Brain nucleus',
  tract: 'White-matter tract',
  membrane: 'Membrane',
  cavity: 'Cavity',
}

/** Layer presets used by the viewport layer controls. */
export interface LayerPreset {
  id: string
  label: string
  description: string
  systems: SystemId[]
}

export const LAYER_PRESETS: LayerPreset[] = [
  {
    id: 'complete',
    label: 'Complete anatomy',
    description: 'Every system at its default opacity.',
    systems: SYSTEMS.map((s) => s.id),
  },
  {
    id: 'skeleton',
    label: 'Skeleton only',
    description: 'Bone, cartilage and joint surfaces.',
    systems: ['skeletal'],
  },
  {
    id: 'muscular',
    label: 'Muscular system',
    description: 'Skeletal muscle with the attachment skeleton.',
    systems: ['muscular', 'skeletal'],
  },
  {
    id: 'viscera',
    label: 'Internal organs',
    description: 'Digestive, respiratory, urinary and endocrine viscera.',
    systems: ['digestive', 'respiratory', 'urinary', 'endocrine'],
  },
  {
    id: 'nervous',
    label: 'Nervous system',
    description: 'Brain, spinal cord and peripheral nerves.',
    systems: ['nervous'],
  },
  {
    id: 'circulatory',
    label: 'Circulatory system',
    description: 'Heart, valves and great vessels.',
    systems: ['cardiovascular'],
  },
  {
    id: 'brain',
    label: 'Brain anatomy',
    description: 'Enter the dedicated brain explorer.',
    systems: ['nervous'],
  },
]
