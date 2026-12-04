import type { Structure } from '@/types/anatomy'
import { bone } from './bone-builder'

/**
 * Individual vertebrae.
 *
 * The atlas draws C3–C7, T1–T12 and L1–L5 from their own segmented surfaces, so
 * every level can be picked and read separately. C1 (atlas) and C2 (axis) have
 * their own records in `skeletal.ts`. The regional spine records are groups: they
 * hold the discs and the hierarchy, not the vertebral bodies.
 */

interface Level {
  /** Short segment id, e.g. c3, t7, l4. */
  key: string
  /** Display name. */
  name: string
  /** What is particular about this level. True statements only. */
  particular: string
  relations?: Structure['relations']
  facts?: string[]
  functions?: [string, string]
}

const CERVICAL_BASE =
  'A typical cervical vertebra has a small, wide body, a triangular vertebral foramen and a bifid spinous process. Its transverse process is pierced by the foramen transversarium, which transmits the vertebral artery and vein, and its superior surface is raised into uncinate processes that form the uncovertebral joints with the vertebra above. The cervical spine carries the greatest range of rotation in the trunk.'

const THORACIC_BASE =
  'A thoracic vertebra has a heart-shaped body that is deeper behind than in front, a circular vertebral foramen and long, downward-sloping spinous processes that overlap like roof tiles. Costal facets on the body and transverse process receive the head and tubercle of a rib, and the joints they form restrict movement to a small rotation and side-bending, which the rib cage converts into the bucket-handle motion of breathing.'

const LUMBAR_BASE =
  'A lumbar vertebra has a massive kidney-shaped body and a triangular foramen, built to carry the weight of the trunk. Its stout transverse processes are true ribs that have fused into the vertebra, and the accessory and mammillary processes give attachment to the deep back muscles. The zygapophyseal joints are oriented sagittally, which permits flexion and extension but limits rotation.'

const CERVICAL: Level[] = [
  {
    key: 'c3',
    name: 'Third cervical vertebra (C3)',
    particular:
      'C3 is the first typical cervical vertebra below the axis and lies at the level of the hyoid bone and the upper border of the thyroid cartilage. Its body is the smallest of the typical cervical bodies.',
    relations: [
      { id: 'hyoid-bone', kind: 'adjacent' },
      { id: 'larynx', kind: 'adjacent' },
    ],
    functions: [
      'Supports the head above the mobile atlanto-axial segment',
      'Transmits the vertebral artery through its transverse foramina',
    ],
  },
  {
    key: 'c4',
    name: 'Fourth cervical vertebra (C4)',
    particular:
      'C4 sits at the level of the upper border of the thyroid cartilage and the bifurcation of the common carotid artery. The cervical plexus emerges behind its transverse process, and the phrenic nerve (C3–C5) descends across it.',
    relations: [
      { id: 'larynx', kind: 'adjacent' },
      { id: 'thyroid', kind: 'adjacent' },
    ],
    functions: [
      'Anchors the prevertebral and scalene muscles',
      'Allows flexion, extension and rotation of the neck',
    ],
  },
  {
    key: 'c5',
    name: 'Fifth cervical vertebra (C5)',
    particular:
      'C5 lies at the level of the cricoid cartilage. The C5 nerve root is a common site of compression by a disc herniation or uncovertebral osteophyte, producing pain down the lateral arm.',
    facts: ['The C5–C6 segment is the commonest level of cervical disc degeneration.'],
    functions: [
      'Carries the load of the head through the cervical curve',
      'Provides a fulcrum for neck rotation with the level above and below',
    ],
  },
  {
    key: 'c6',
    name: 'Sixth cervical vertebra (C6)',
    particular:
      'The anterior tubercle of the C6 transverse process is enlarged as the carotid tubercle, or tubercle of Chassaignac. It is the only cervical transverse process that can be felt in the neck, and it is the landmark for compressing the common carotid artery against the spine.',
    facts: [
      'Pressure on the carotid tubercle can slow a haemorrhage in the neck but also stimulates the carotid sinus.',
    ],
    functions: [
      'Provides the palpable landmark for the carotid triangle',
      'Transmits the vertebral artery above the level of its entry into the foramen',
    ],
  },
  {
    key: 'c7',
    name: 'Seventh cervical vertebra (C7)',
    particular:
      'C7 is the vertebra prominens: its spinous process is long, not bifid and easily felt at the base of the neck. Its transverse process may be enlarged into a cervical rib, which can compress the lower trunk of the brachial plexus and the subclavian artery.',
    facts: [
      'A cervical rib or an elongated C7 transverse process causes thoracic outlet syndrome in a small proportion of people.',
      'The vertebra prominens is the landmark used to count vertebral levels on examination.',
    ],
    relations: [
      { id: 'brachial-plexus', kind: 'adjacent', note: 'A cervical rib can compress the lower trunk' },
    ],
    functions: [
      'Marks the transition from the cervical to the thoracic spine',
      'Provides the palpable midline landmark at the root of the neck',
    ],
  },
]

const THORACIC: Level[] = [
  {
    key: 't1',
    name: 'First thoracic vertebra (T1)',
    particular:
      'T1 carries a complete costal facet for the first rib and a transverse costal facet on its transverse process. Its spinous process is the first that is long and straight rather than bifid, which is how the thoracic level is counted.',
    functions: ['Completes the ring of the first rib with the sternum', 'Anchors the first rib and the apex of the lung'],
    relations: [
      { id: 'first-rib', kind: 'articulates-with' },
      { id: 'brachial-plexus', kind: 'adjacent' },
    ],
  },
  {
    key: 't2',
    name: 'Second thoracic vertebra (T2)',
    particular:
      'T2 lies at the level of the sternal angle, the landmark where the trachea bifurcates and the second costal cartilage joins the sternum. Its spinous process is the first of the thoracic group that is palpable below the vertebra prominens.',
    functions: ['Supports the upper thoracic wall', 'Articulates with the second rib'],
    relations: [{ id: 'second-rib', kind: 'articulates-with' }],
  },
  {
    key: 't3',
    name: 'Third thoracic vertebra (T3)',
    particular:
      'T3 carries demifacets for the third rib and lies at the level of the upper border of the heart. Its transverse process gives attachment to the longissimus and semispinalis fibres that extend the thorax.',
    functions: ['Stabilises the upper thoracic spine', 'Transmits rotation of the trunk to the rib cage'],
    relations: [{ id: 'third-rib', kind: 'articulates-with' }],
  },
  {
    key: 't4',
    name: 'Fourth thoracic vertebra (T4)',
    particular:
      'T4 is the level of the bifurcation of the trachea and of the T4 dermatome, which marks the nipple line. It is the most common level for a thoracic disc herniation and for the upper limit of the thoracic spinal cord.',
    facts: ['The sternal angle lies at the T4–T5 disc, so it is the surface landmark for the tracheal bifurcation.'],
    functions: ['Anchors the fourth rib and the mediastinal pleura', 'Supports the upper half of the thoracic cage'],
    relations: [
      { id: 'fourth-rib', kind: 'articulates-with' },
      { id: 'trachea', kind: 'adjacent' },
    ],
  },
  {
    key: 't5',
    name: 'Fifth thoracic vertebra (T5)',
    particular:
      'T5 lies at the level of the carina and the upper border of the heart in most people. It is the level at which the azygos vein arches over the right main bronchus.',
    functions: ['Supports the middle thoracic wall', 'Anchors the costal pleura and the sympathetic chain'],
    relations: [
      { id: 'fifth-rib', kind: 'articulates-with' },
      { id: 'azygos-vein', kind: 'adjacent' },
    ],
  },
  {
    key: 't6',
    name: 'Sixth thoracic vertebra (T6)',
    particular:
      'T6 is a typical midthoracic vertebra, with demifacets that share the head of the sixth rib with T5 above. The intercostal and hemiazygos vessels cross its lateral surface.',
    functions: ['Stabilises the midthoracic spine', 'Transmits the load of the trunk through the thoracic curve'],
    relations: [{ id: 'sixth-rib', kind: 'articulates-with' }],
  },
  {
    key: 't7',
    name: 'Seventh thoracic vertebra (T7)',
    particular:
      'T7 lies at the level of the inferior angle of the scapula when the arms hang by the sides, which makes it the surface landmark for counting thoracic levels from behind. It is a typical thoracic vertebra with demifacets for the seventh rib.',
    functions: ['Provides the posterior landmark for the scapular level', 'Anchors the lower thoracic erector spinae'],
    relations: [
      { id: 'seventh-rib', kind: 'articulates-with' },
      { id: 'scapula', kind: 'adjacent' },
    ],
  },
  {
    key: 't8',
    name: 'Eighth thoracic vertebra (T8)',
    particular:
      'T8 is the last vertebra whose transverse process carries a costal facet for a rib tubercle in most bodies, because ribs 11 and 12 have no tubercles. It lies at the level of the caval opening of the diaphragm.',
    facts: [
      'The caval opening of the diaphragm is at the level of T8, the oesophageal opening at T10 and the aortic opening at T12.',
    ],
    functions: ['Completes the ring of the eighth rib', 'Passes the inferior vena cava through the diaphragm at its level'],
    relations: [
      { id: 'eighth-rib', kind: 'articulates-with' },
      { id: 'inferior-vena-cava', kind: 'adjacent' },
      { id: 'diaphragm', kind: 'adjacent' },
    ],
  },
  {
    key: 't9',
    name: 'Ninth thoracic vertebra (T9)',
    particular:
      'T9 often lacks an inferior demifacet, so its body bears a single complete costal facet for the ninth rib. This transitional pattern is one reason thoracic vertebral morphology varies between individuals.',
    functions: ['Articulates with the ninth rib', 'Supports the lower thoracic cage'],
    relations: [{ id: 'ninth-rib', kind: 'articulates-with' }],
  },
  {
    key: 't10',
    name: 'Tenth thoracic vertebra (T10)',
    particular:
      'T10 carries a single facet for the tenth rib and lies at the level of the oesophageal opening of the diaphragm. The lower thoracic sympathetic chain and the greater splanchnic nerves pass across it.',
    functions: ['Anchors the tenth rib and the costodiaphragmatic recess', 'Provides the level of the oesophageal hiatus'],
    relations: [
      { id: 'tenth-rib', kind: 'articulates-with' },
      { id: 'esophagus', kind: 'adjacent' },
      { id: 'diaphragm', kind: 'adjacent' },
    ],
  },
  {
    key: 't11',
    name: 'Eleventh thoracic vertebra (T11)',
    particular:
      'T11 has a complete facet for the eleventh rib but no transverse costal facet, because the eleventh rib has no tubercle. It marks the upper end of the floating ribs and the beginning of the lumbar-like transition.',
    functions: ['Articulates with the eleventh floating rib', 'Transmits the last thoracic nerve root'],
    relations: [{ id: 'eleventh-rib', kind: 'articulates-with' }],
  },
  {
    key: 't12',
    name: 'Twelfth thoracic vertebra (T12)',
    particular:
      'T12 is transitional: its costal facets resemble the lumbar mammillary and accessory processes, and it has no transverse costal facet. It lies at the aortic opening of the diaphragm and the origin of the crus.',
    facts: ['T12 fracture can be missed because the level looks lumbar on a plain radiograph.'],
    functions: ['Anchors the twelfth floating rib', 'Provides the level of the aortic hiatus'],
    relations: [
      { id: 'twelfth-rib', kind: 'articulates-with' },
      { id: 'aorta', kind: 'adjacent' },
      { id: 'diaphragm', kind: 'adjacent' },
    ],
  },
]

const LUMBAR: Level[] = [
  {
    key: 'l1',
    name: 'First lumbar vertebra (L1)',
    particular:
      'L1 is the first lumbar vertebra and usually marks the lowest level of the spinal cord, where the conus medullaris ends in a tapered point. Below it the lumbar cistern holds the cauda equina, which is why a lumbar puncture is safe below L2.',
    facts: ['The conus medullaris ends at L1–L2 in most adults, but can end as low as L3.'],
    functions: ['Bears the weight of the trunk above the lumbar curve', 'Marks the level of the conus medullaris'],
    relations: [
      { id: 'spinal-cord', kind: 'adjacent', note: 'Conus medullaris ends here' },
      { id: 'lumbar-spine', kind: 'part-of' },
    ],
  },
  {
    key: 'l2',
    name: 'Second lumbar vertebra (L2)',
    particular:
      'L2 lies below the conus medullaris, so only the cauda equina passes behind its body. Its transverse processes are long and thin, and the psoas major arises from its body and disc.',
    functions: ['Anchors the psoas major and quadratus lumborum', 'Provides a safe level for lumbar puncture at the L2–L3 space'],
    relations: [{ id: 'psoas-major', kind: 'attaches-to' }],
  },
  {
    key: 'l3',
    name: 'Third lumbar vertebra (L3)',
    particular:
      'L3 is the midpoint of the lumbar lordosis and lies at the level of the umbilicus in the supine position. The L3–L4 interspace is a common site for a lumbar puncture and for degenerative spondylolisthesis.',
    functions: ['Supports the apex of the lumbar lordosis', 'Anchors the deep lumbar muscles'],
  },
  {
    key: 'l4',
    name: 'Fourth lumbar vertebra (L4)',
    particular:
      'L4 lies at the level of the aortic bifurcation and the iliac crests, the surface landmark for the L4 spinous process. The L4–L5 segment carries the greatest shear load in the spine and is the commonest level for degenerative disc disease.',
    facts: ['The aortic bifurcation occurs at L4, and the iliac crests lie at the same level.'],
    functions: ['Provides the surface landmark for lumbar puncture', 'Transfers load from the lumbar spine to the sacrum'],
    relations: [
      { id: 'aorta', kind: 'adjacent', note: 'Bifurcates at this level' },
      { id: 'pelvis', kind: 'articulates-with' },
    ],
  },
  {
    key: 'l5',
    name: 'Fifth lumbar vertebra (L5)',
    particular:
      'L5 is the largest vertebra and sits at the lumbosacral junction, where the spine changes from a mobile lordosis to a fixed kyphosis. Its body is wedge-shaped, taller in front, and its transverse processes are thickened into the iliolumbar ligaments. Sacralisation of L5 or lumbarisation of S1 are common transitional anomalies.',
    facts: ['The lumbosacral angle directs the L5–S1 disc obliquely, which is why it is prone to herniation.'],
    functions: ['Transmits the entire weight of the upper body to the sacrum', 'Anchors the iliolumbar ligaments'],
    relations: [
      { id: 'sacrum', kind: 'articulates-with' },
      { id: 'pelvis', kind: 'attaches-to', note: 'Iliolumbar ligaments' },
      { id: 'gluteus-maximus', kind: 'adjacent' },
    ],
  },
]

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']

const LATIN_GROUP = { cervical: 'cervicalis', thoracic: 'thoracica', lumbar: 'lumbalis' } as const

function vertebra(group: 'cervical' | 'thoracic' | 'lumbar', level: Level): Structure {
  const regionBase = group === 'cervical' ? CERVICAL_BASE : group === 'thoracic' ? THORACIC_BASE : LUMBAR_BASE
  const parent = group === 'cervical' ? 'cervical-spine' : group === 'thoracic' ? 'thoracic-spine' : 'lumbar-spine'
  return bone({
    id: `${level.key}-vertebra`,
    name: level.name,
    latin: `Vertebra ${LATIN_GROUP[group]} ${ROMAN[Number(level.key.slice(1))]}`,
    region: group === 'cervical' ? 'neck' : group === 'thoracic' ? 'thorax' : 'abdomen',
    parentId: parent,
    location: `${level.particular.split('. ')[0]}.`,
    functions: level.functions ?? [
      `Supports the ${group} spine at its own level`,
      'Transmits load between the vertebrae above and below',
    ],
    description: `${level.particular} ${regionBase}`,
    attributes: [
      { label: 'Level', value: `${level.name.replace(/ \(.*\)$/, '')} of the ${group} spine` },
      {
        label: 'Articulations',
        value:
          group === 'thoracic'
            ? 'Intervertebral discs above and below, zygapophyseal joints, costovertebral and costotransverse joints'
            : 'Intervertebral discs above and below, and the zygapophyseal joints with the adjacent vertebrae',
      },
      {
        label: 'Landmarks',
        value:
          group === 'thoracic'
            ? 'Vertebral body, pedicle, lamina, spinous process, transverse process, superior and inferior costal demifacets'
            : group === 'cervical'
              ? 'Body, uncinate processes, foramen transversarium, bifid spinous process, articular pillars'
              : 'Body, pedicle, lamina, transverse process, mammillary and accessory processes, facet joints',
      },
      { label: 'Parent region', value: `${group[0].toUpperCase()}${group.slice(1)} spine` },
    ],
    facts: level.facts,
    relations: level.relations,
  })
}

export const VERTEBRAE: Structure[] = [
  ...CERVICAL.map((level) => vertebra('cervical', level)),
  ...THORACIC.map((level) => vertebra('thoracic', level)),
  ...LUMBAR.map((level) => vertebra('lumbar', level)),
]

/**
 * The intervertebral discs, drawn from the segmented source as one selectable
 * record. The disc is a secondary cartilaginous joint, so its category is
 * `joint` rather than `bone`.
 */
export const INTERVERTEBRAL_DISCS: Structure = {
  id: 'intervertebral-discs',
  name: 'Intervertebral discs',
  latin: 'Disci intervertebrales',
  category: 'joint',
  system: 'skeletal',
  region: 'abdomen',
  parentId: 'vertebral-column',
  view: 'body',
  location:
    'Between the bodies of adjacent vertebrae from C2–C3 down to L5–S1, forming about a quarter of the length of the column.',
  functions: [
    'Allow movement between vertebral bodies while resisting compression',
    'Act as hydraulic shock absorbers that spread axial load across the vertebral endplate',
    'Maintain the lordotic and kyphotic curves of the spine',
  ],
  description:
    'Each intervertebral disc has a gelatinous nucleus pulposus surrounded by an annulus fibrosus of concentric collagen lamellae, with hyaline cartilage endplates above and below. The disc is avascular and nourished by diffusion through the endplates, which is why it heals poorly. With age the nucleus loses water, the disc height falls and the annulus fissures, permitting a herniation of nucleus material against a nerve root.',
  attributes: [
    { label: 'Parts', value: 'Nucleus pulposus, annulus fibrosus, cartilaginous endplates' },
    { label: 'Count', value: '23 discs in the adult: 6 cervical, 12 thoracic, 5 lumbar' },
    { label: 'Movements', value: 'Compression, flexion, extension, lateral bending and rotation between adjacent bodies' },
    { label: 'Nutrition', value: 'Avascular; supplied by diffusion from the vertebral endplates' },
  ],
  facts: [
    'Disc height falls by up to 20% over the course of a day under load, which is why adults are slightly shorter in the evening.',
    'A posterolateral disc herniation compresses the nerve root of the level below in the lumbar spine and the level above in the cervical spine.',
  ],
  references: [
    { work: 'Terminologia Anatomica', edition: 'FIPAT, 2nd edition' },
    { work: "Gray's Anatomy: The Anatomical Basis of Clinical Practice", edition: '42nd edition' },
    { work: 'Clinically Oriented Anatomy (Moore, Dalley & Agur)', edition: '8th edition' },
  ],
  relations: [
    { id: 'vertebral-column', kind: 'part-of' },
    { id: 'cervical-spine', kind: 'part-of' },
    { id: 'thoracic-spine', kind: 'part-of' },
    { id: 'lumbar-spine', kind: 'part-of' },
    { id: 'spinal-cord', kind: 'adjacent' },
  ],
  parts: [],
}
