import type { Structure } from '@/types/anatomy'
import { TA, GRAYS, MOORE } from './refs'

/**
 * Fascial thickenings and retinacula.
 *
 * These are not muscles and not bones: they are dense sheets that transmit
 * force or hold tendons against the skeleton, and they explain a whole class of
 * clinical pictures (the iliotibial band friction syndrome, carpal tunnel
 * syndrome, the snapping ankle). The dataset segments both the iliotibial tract
 * and the flexor retinaculum, so each record is drawn from the real surface and
 * carries no procedural geometry.
 */
export const LIMB_FASCIA: Structure[] = [
  {
    id: 'iliotibial-tract',
    name: 'Iliotibial tract',
    latin: 'Tractus iliotibialis',
    scientificName: 'Iliotibial band',
    category: 'tendon',
    system: 'muscular',
    region: 'lower-limb',
    view: 'body',
    location:
      'A thick longitudinal band of the fascia lata on the lateral thigh, from the tubercle of the iliac crest to the lateral tibial condyle (Gerdy tubercle).',
    functions: [
      'Receives the insertion of three-quarters of gluteus maximus and all of tensor fasciae latae, and transmits their tension to the tibia',
      'Stabilises the knee in extension by resisting varus and internal rotation, and stores elastic energy in running',
    ],
    description:
      'The iliotibial tract is the lateral thickening of the fascia lata, continuous above with the fascia over gluteus maximus and the tensor fasciae latae and below with the lateral patellar retinaculum and the lateral tibial condyle. Because it lies superficial to the lateral femoral condyle and the lateral epicondyle, it glides over them as the knee flexes and extends; the repeated friction at about 30° of flexion is the mechanism of iliotibial band syndrome in runners and cyclists. Its posterior fibres blend with the short head of biceps femoris and its anterior fibres with the vastus lateralis, so it is tensioned by both the hip and the knee.',
    attributes: [
      { label: 'Proximal attachment', value: 'Tubercle of the iliac crest, blending with the aponeurosis of tensor fasciae latae and gluteus maximus' },
      { label: 'Distal attachment', value: 'Lateral tibial condyle (Gerdy tubercle), with an expansion into the lateral patellar retinaculum' },
      { label: 'Formed by', value: 'Thickened lateral part of the fascia lata, tensioned by gluteus maximus and tensor fasciae latae' },
      { label: 'Relations', value: 'Crosses the lateral femoral epicondyle and the lateral collateral ligament, with a bursa between it and the condyle' },
    ],
    facts: [
      'Iliotibial band syndrome produces lateral knee pain at a reproducible distance in runners, because the band rubs the lateral epicondyle near 30° of flexion.',
      'A tight iliotibial tract is one cause of the "snapping hip" felt over the greater trochanter.',
    ],
    references: [TA, GRAYS, MOORE],
    relations: [
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'tibia', kind: 'attaches-to' },
      { id: 'femur', kind: 'adjacent' },
      { id: 'gluteus-maximus', kind: 'attaches-to' },
      { id: 'tensor-fasciae-latae', kind: 'attaches-to' },
      { id: 'knee-joint', kind: 'adjacent' },
    ],
    parts: [],
  },
  {
    id: 'flexor-retinaculum',
    name: 'Flexor retinaculum of the wrist',
    latin: 'Retinaculum flexorum',
    scientificName: 'Transverse carpal ligament',
    category: 'tendon',
    system: 'muscular',
    region: 'upper-limb',
    view: 'body',
    location:
      'A strong transverse band across the front of the wrist, attached to the scaphoid and trapezium laterally and to the pisiform and hamate medially.',
    functions: [
      'Holds the long flexor tendons of the fingers and thumb against the carpal bones during wrist flexion',
      'Forms the roof of the carpal tunnel, converting the carpal arch into a fibro-osseous canal for the median nerve',
    ],
    description:
      'The flexor retinaculum is a fibrous band about two to three centimetres wide that bridges the concavity of the carpal arch. It attaches to the tubercle of the scaphoid and the crest of the trapezium on the radial side and to the pisiform and the hook of the hamate on the ulnar side, and it is continuous with the palmar aponeurosis and the antebrachial fascia. Deep to it pass the median nerve and the tendons of flexor digitorum superficialis, flexor digitorum profundus and flexor pollicis longus, each in its own synovial sheath; the ulnar nerve and vessels pass superficial to it into Guyon canal. Because the tunnel cannot expand, any swelling of the tendons or their sheaths raises the pressure on the median nerve.',
    attributes: [
      { label: 'Attachments', value: 'Scaphoid tubercle and trapezium crest laterally; pisiform and hook of the hamate medially' },
      { label: 'Contents', value: 'Median nerve and the tendons of flexor digitorum superficialis, flexor digitorum profundus and flexor pollicis longus' },
      { label: 'Relations', value: 'Ulnar nerve and artery pass superficial to it in Guyon canal; the thenar and hypothenar muscles attach to it' },
      { label: 'Function', value: 'A pulley that prevents bowstringing of the flexor tendons and the roof of the carpal tunnel' },
    ],
    facts: [
      'Division of the flexor retinaculum is the operation of carpal tunnel release, and it immediately lowers the pressure on the median nerve.',
      'The retinaculum is pierced by the tendon of palmaris longus when that muscle is present.',
    ],
    references: [TA, GRAYS, MOORE],
    relations: [
      { id: 'scaphoid', kind: 'attaches-to' },
      { id: 'trapezium', kind: 'attaches-to' },
      { id: 'pisiform', kind: 'attaches-to' },
      { id: 'hamate', kind: 'attaches-to' },
      { id: 'median-nerve', kind: 'adjacent' },
      { id: 'flexor-digitorum-superficialis', kind: 'attaches-to' },
    ],
    parts: [],
  },
]
