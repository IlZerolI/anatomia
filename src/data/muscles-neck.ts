import type { Structure } from '@/types/anatomy'
import { belly, muscle, tendon } from './muscle-builder'

/**
 * Muscles of the neck.
 *
 * The dataset does not segment the neck muscles, so these are lofted bellies
 * laid along measured skin and bone landmarks: the mastoid process, the
 * manubrium and the medial clavicle. Sternocleidomastoid is the one that makes a
 * neck look like a neck and is the landmark every other structure in the region
 * is described against, so it earns a real record rather than a gap.
 */
export const NECK_MUSCLES: Structure[] = [
  muscle({
    id: 'sternocleidomastoid',
    name: 'Sternocleidomastoid',
    latin: 'Musculus sternocleidomastoideus',
    region: 'neck',
    location:
      'Runs obliquely across the side of the neck from the mastoid process and the lateral half of the superior nuchal line to the manubrium and the medial third of the clavicle, dividing the neck into anterior and posterior triangles.',
    functions: [
      'With one side acting, tilts the head toward the same shoulder and rotates the face to the opposite side',
      'With both sides acting, flexes the neck and draws the chin toward the chest, and assists forced inspiration by elevating the sternum and clavicle',
    ],
    description:
      'Sternocleidomastoid is a thick strap with two heads. The sternal head arises from the front of the manubrium as a rounded tendon, the clavicular head from the upper surface of the medial third of the clavicle as a fleshy slip, and the two unite about a third of the way up the neck into a single belly that inserts on the lateral surface of the mastoid process and the lateral half of the superior nuchal line. It is enclosed in the investing layer of deep cervical fascia, which splits around it, and it crosses the carotid sheath and the accessory nerve. Its contraction is what produces the diagonal ridge seen when the head is turned against resistance.',
    attributes: [
      { label: 'Origin', value: 'Sternal head: front of the manubrium. Clavicular head: upper surface of the medial third of the clavicle' },
      { label: 'Insertion', value: 'Lateral surface of the mastoid process and the lateral half of the superior nuchal line of the occipital bone' },
      { label: 'Action', value: 'Unilaterally tilts the head to the same side and rotates the face to the opposite side; bilaterally flexes the neck and elevates the sternum in forced inspiration' },
      { label: 'Innervation', value: 'Motor supply from the accessory nerve (XI); proprioceptive fibres from the anterior rami of C2–C3' },
      { label: 'Relations', value: 'Crosses the carotid sheath, the accessory nerve and the cervical plexus; the external jugular vein runs on its superficial surface' },
    ],
    facts: [
      'Because the accessory nerve runs through its substance, a neck dissection can weaken sternocleidomastoid and produce shoulder droop along with trapezius palsy.',
      'Congenital fibrosis of the muscle (fibromatosis colli) produces a fixed tilt of the head in an infant, the "sterno-mastoid tumour" of infancy.',
      'The two heads define the lesser supraclavicular fossa, where the internal jugular vein can be cannulated.',
    ],
    terminology: [
      { term: 'Anterior triangle', meaning: 'The part of the neck in front of sternocleidomastoid, bounded above by the mandible and medially by the midline.' },
      { term: 'Posterior triangle', meaning: 'The part of the neck behind sternocleidomastoid, bounded by trapezius and the clavicle.' },
    ],
    relations: [
      { id: 'clavicle', kind: 'attaches-to' },
      { id: 'temporal-bone', kind: 'attaches-to' },
      { id: 'sternum', kind: 'attaches-to' },
      { id: 'occipital-bone', kind: 'attaches-to' },
      { id: 'mandible', kind: 'adjacent' },
      { id: 'trachea', kind: 'adjacent' },
      { id: 'platysma', kind: 'adjacent' },
      { id: 'trapezius', kind: 'functional', note: 'Synergist in extension and rotation of the head' },
    ],
    parts: [
      // Sternal head: manubrium -> mastoid process, the diagonal ridge of the neck.
      ...belly(
        [
          [-0.010, 0.452, 0.046],
          [0.008, 0.480, 0.030],
          [0.030, 0.520, 0.012],
          [0.044, 0.560, -0.008],
          [0.050, 0.600, -0.026],
          [0.051, 0.618, -0.034],
        ],
        [0.017, 0.013],
        { peak: 0.5, flat: 2.6 },
      ),
      // Clavicular head: medial clavicle -> the same mastoid insertion.
      ...belly(
        [
          [0.026, 0.450, 0.048],
          [0.036, 0.480, 0.034],
          [0.046, 0.520, 0.016],
        ],
        [0.013, 0.010],
        { peak: 0.45 },
      ),
      // The flat tendon onto the mastoid process.
      tendon(
        [
          [0.050, 0.600, -0.026],
          [0.051, 0.612, -0.032],
          [0.050, 0.618, -0.035],
        ],
        0.009,
      ),
    ],
  }),
]
