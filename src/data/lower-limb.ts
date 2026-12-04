import type { Structure } from '@/types/anatomy'
import { bone } from './bone-builder'

/**
 * The lower limb skeleton as a group record.
 *
 * The individual bones of the foot are their own records, and the femur, tibia,
 * fibula and patella are their own records too. This node supplies the regional
 * parent they all hang from, so the sidebar tree reads
 *
 *   Lower limb skeleton
 *     Femur ─ Patella ─ Tibia ─ Fibula ─ Foot
 *       talus, calcaneus, navicular, cuboid, cuneiforms, metatarsals, phalanges
 *
 * without any of those bones duplicating a surface.
 */
export const LOWER_LIMB_SKELETON: Structure = bone({
  id: 'lower-limb-skeleton',
  name: 'Lower limb skeleton',
  latin: 'Skeleton membri inferioris',
  region: 'lower-limb',
  location:
    'The appendicular skeleton of each leg, attached to the trunk through the pelvic girdle and built to carry weight and transmit propulsive force.',
  functions: [
    'Carries the weight of the body from the pelvis to the ground',
    'Provides the levers for the muscles that walk, run and jump',
    'Absorbs impact through the arches of the foot and the spring of the tibia',
  ],
  description:
    'The lower limb skeleton comprises the pelvic girdle, the thigh (femur and patella), the leg (tibia and fibula) and the foot (tarsals, metatarsals and phalanges). Unlike the upper limb, it is built for stability and load bearing: the hip joint is deep and constrained, the knee is a weight-bearing hinge, and the ankle transmits the whole body weight through the talus. The foot has three arches — medial longitudinal, lateral longitudinal and transverse — that distribute load and store elastic energy during gait.',
  attributes: [
    { label: 'Segments', value: 'Pelvic girdle, thigh, leg, foot' },
    { label: 'Joints', value: 'Hip, knee, superior and inferior tibiofibular, ankle, subtalar, midtarsal, tarsometatarsal, metatarsophalangeal and interphalangeal joints' },
    { label: 'Arches', value: 'Medial and lateral longitudinal arches, transverse arch' },
    { label: 'Weight bearing', value: 'The talus transmits the entire body weight from the leg to the foot' },
  ],
  facts: [
    'The medial longitudinal arch is the highest and most elastic arch, supported by the tibialis posterior tendon and the plantar calcaneonavicular ligament.',
    'The tibia carries about 85% of the load across the knee; the fibula is mainly a site of muscle attachment and lateral stability.',
  ],
  relations: [
    { id: 'pelvis', kind: 'part-of' },
    { id: 'femur', kind: 'contains' },
    { id: 'patella', kind: 'contains' },
    { id: 'tibia', kind: 'contains' },
    { id: 'fibula', kind: 'contains' },
    { id: 'talus', kind: 'contains' },
    { id: 'calcaneus', kind: 'contains' },
    { id: 'hip-joint', kind: 'contains' },
    { id: 'knee-joint', kind: 'contains' },
  ],
  parts: [],
})
