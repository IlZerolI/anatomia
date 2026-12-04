import type { Structure } from '@/types/anatomy'
import { muscle } from './muscle-builder'

/**
 * Muscles of the thoracic wall that the dataset segments, plus the deeper
 * muscles of respiration that complete the picture of how the rib cage moves.
 *
 * Transversus thoracis exists as a real BodyParts3D part, so its record carries
 * no procedural geometry; the crosswalk maps it to `^(left|right) transversus
 * thoracis$`. It is a small muscle, but leaving it out would leave the anterior
 * chest wall with a gap that a user can see through.
 */
export const THORACIC_WALL_MUSCLES: Structure[] = [
  muscle({
    id: 'transversus-thoracis',
    name: 'Transversus thoracis',
    latin: 'Musculus transversus thoracis',
    region: 'thorax',
    location:
      'On the inner surface of the anterior chest wall, from the lower part of the sternum and the xiphoid process to the inner surfaces of the second to sixth costal cartilages.',
    functions: [
      'Draws the costal cartilages downward and inward, so it is a muscle of forced expiration',
      'Depresses the anterior ribs and steadies the costal cartilages against the pull of the diaphragm',
    ],
    description:
      'Transversus thoracis is a thin sheet of muscle on the deep surface of the anterior thoracic wall, lying between the internal thoracic vessels and the parietal pleura. It arises from the posterior surface of the lower sternum, the xiphoid process and the sternal ends of the costal cartilages, and its fibres fan upward and laterally to insert on the second to sixth costal cartilages. It is supplied by the corresponding intercostal nerves and is one of the muscles that makes expiration an active process when breathing is forced, as in coughing or exercise. Its fibres are continuous with those of transversus abdominis below, which is why the two are described as a single functional sheet.',
    attributes: [
      { label: 'Origin', value: 'Posterior surface of the lower sternum, the xiphoid process and the sternal ends of the lower costal cartilages' },
      { label: 'Insertion', value: 'Inner surfaces of the second to sixth costal cartilages' },
      { label: 'Action', value: 'Depresses the costal cartilages and is active in forced expiration' },
      { label: 'Innervation', value: 'Intercostal nerves of the corresponding spaces (T2–T6)' },
      { label: 'Relations', value: 'Lies deep to the internal thoracic vessels and superficial to the parietal pleura' },
    ],
    facts: [
      'Transversus thoracis is the muscle divided when the internal thoracic artery is harvested for a coronary bypass, so it is a familiar sight to a cardiac surgeon.',
      'Its fibres are continuous with transversus abdominis, forming a continuous sheet from the sternum to the pubis.',
    ],
    terminology: [
      { term: 'Triangularis sterni', meaning: 'The older name for transversus thoracis, from its triangular shape on the back of the sternum.' },
    ],
    relations: [
      { id: 'sternum', kind: 'attaches-to' },
      { id: 'rib-cage', kind: 'attaches-to' },
      { id: 'first-costal-cartilage', kind: 'adjacent' },
      { id: 'transversus-abdominis', kind: 'functional', note: 'Continuous with it across the costal margin' },
      { id: 'diaphragm', kind: 'adjacent' },
    ],
    parts: [],
  }),
]
