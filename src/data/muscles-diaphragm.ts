import type { Structure } from '@/types/anatomy'
import { MUSCLE_REFS } from './refs'

/**
 * The diaphragm.
 *
 * It is a skeletal muscle and belongs to the muscular system, but it is the
 * muscle that defines the respiratory system's mechanics, so it lives in its own
 * module instead of among the limb muscles. BodyParts3D segments it as a single
 * named part, so the record carries no procedural geometry and is drawn from the
 * real surface; the crosswalk maps it to `^diaphragm$`.
 */
export const DIAPHRAGM: Structure[] = [
  {
    id: 'diaphragm',
    name: 'Diaphragm',
    latin: 'Diaphragma',
    scientificName: 'Thoracoabdominal diaphragm',
    category: 'muscle',
    system: 'muscular',
    region: 'thorax',
    view: 'body',
    location:
      'A musculotendinous dome separating the thoracic cavity above from the abdominal cavity below, attached to the xiphoid process, the lower six ribs and the lumbar vertebrae.',
    functions: [
      'The principal muscle of inspiration, generating about two-thirds of tidal volume when it contracts and descends',
      'Raises intra-abdominal pressure for coughing, defaecation, lifting and parturition',
      'Acts with the abdominal wall and the pelvic floor as the pressure-regulating boundary between the two cavities',
    ],
    description:
      'The diaphragm is a dome of skeletal muscle with a fibrous central tendon. Its sternal part arises from the back of the xiphoid process, its costal part from the inner surfaces of the lower six costal cartilages and ribs, and its lumbar part from the right and left crura and the arcuate ligaments over psoas major and quadratus lumborum. Three major openings transmit the aorta at T12, the oesophagus at T10 and the inferior vena cava at T8, each placed so that the fibres of the crus can constrict it during inspiration. During quiet breathing it descends about 1.5 cm, lowering intrathoracic pressure and raising abdominal pressure at the same time.',
    attributes: [
      { label: 'Origin', value: 'Xiphoid process, the inner surfaces of the lower six costal cartilages and ribs, and the right and left crura from the upper lumbar vertebrae' },
      { label: 'Insertion', value: 'Central tendon, an aponeurotic sheet at the summit of the dome' },
      { label: 'Action', value: 'Flattens and descends on inspiration, increasing thoracic volume and raising intra-abdominal pressure' },
      { label: 'Innervation', value: 'Phrenic nerve (C3–C5) for motor supply; lower intercostal nerves carry peripheral sensory fibres' },
      { label: 'Openings', value: 'Aortic hiatus at T12, oesophageal hiatus at T10 and caval opening at T8, with the crura forming the aortic hiatus' },
    ],
    facts: [
      'Each phrenic nerve supplies its own hemidiaphragm, so unilateral paralysis produces paradoxical elevation of that side on inspiration.',
      'Because the phrenic nerve also carries sensation from the central diaphragm, diaphragmatic irritation refers pain to the shoulder tip through C3–C4 dermatomes.',
    ],
    terminology: [
      { term: 'Crus', meaning: 'One of the two musculotendinous legs attaching the diaphragm to the lumbar vertebrae.' },
      { term: 'Zone of apposition', meaning: 'The area where the costal fibres of the diaphragm lie against the lower rib cage.' },
    ],
    references: MUSCLE_REFS,
    relations: [
      { id: 'rib-cage', kind: 'attaches-to' },
      { id: 'lumbar-spine', kind: 'attaches-to' },
      { id: 'sternum', kind: 'attaches-to' },
      { id: 'lungs', kind: 'adjacent' },
      { id: 'liver', kind: 'adjacent' },
      { id: 'stomach', kind: 'adjacent' },
      { id: 'esophagus', kind: 'adjacent' },
      { id: 'vagus-nerve', kind: 'adjacent' },
    ],
    parts: [],
    mirrored: false,
  },
]
