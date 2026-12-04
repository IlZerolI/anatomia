import type { Structure } from '@/types/anatomy'
import { bone } from './bone-builder'

/**
 * Individual ribs and costal cartilages.
 *
 * Each rib is its own record, drawn from its own segmented surface, so a user
 * can select the seventh rib rather than "the rib cage". The rib cage record
 * remains as the regional parent and holds the intercostal spaces and the
 * sternum relation.
 *
 * Ribs 1–7 are true ribs and reach the sternum through their own costal
 * cartilage. Ribs 8–10 are false ribs whose cartilages join the cartilage above,
 * and ribs 11–12 are floating ribs that end in the abdominal musculature.
 * That classification drives the `part-of`/`adjacent` relations and the
 * "type" attribute, and it is the only per-rib claim made here that is not
 * visible on the bone itself.
 */

const ORDINALS = [
  'first',
  'second',
  'third',
  'fourth',
  'fifth',
  'sixth',
  'seventh',
  'eighth',
  'ninth',
  'tenth',
  'eleventh',
  'twelfth',
]

const NUMBERS = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th']

interface RibInfo {
  /** What is distinctive about this rib at this level. */
  note: string
  /** Vertebra it articulates with. */
  vertebra: string
  length?: string
  facts?: string[]
}

/**
 * Per-level notes. These describe the rib's own shape and its articulations;
 * they do not claim attachments beyond the ones every anatomy text agrees on.
 */
const RIBS: Record<number, RibInfo> = {
  1: {
    note: 'The first rib is the shortest, broadest and most sharply curved rib. It lies almost horizontally and is flattened above and below rather than rounded, with a single articular facet on its head for the first thoracic vertebra and a prominent scalene tubercle on its upper surface between the grooves for the subclavian vein and artery.',
    vertebra: 'first thoracic vertebra',
    length: 'shortest of the ribs',
    facts: [
      'The subclavian vein crosses in front of the scalene tubercle and the subclavian artery behind it, separated by the anterior scalene muscle.',
      'A cervical rib above the first rib can narrow the costoclavicular interval and compress the brachial plexus.',
    ],
  },
  2: {
    note: 'The second rib is about twice as long as the first and is the first rib with a rounded shaft and a well-marked angle. Its head has two facets that share the second thoracic vertebra with the demifacet of T1 above and T2 below, and its tubercle carries a facet for the transverse process of T2.',
    vertebra: 'second thoracic vertebra',
    facts: ['The second costal cartilage marks the sternal angle and is the landmark for counting ribs anteriorly.'],
  },
  3: {
    note: 'The third rib is a typical rib: a curved shaft with an angle, a costal groove on its inner lower border, a head with two facets and a tubercle that articulates with the transverse process of the same-numbered vertebra.',
    vertebra: 'third thoracic vertebra',
  },
  4: {
    note: 'The fourth rib follows the pattern of a typical rib and is the level of the nipple line anteriorly and of the T4 dermatome. Its long, gently twisting shaft is the model used for a typical rib in most anatomy texts.',
    vertebra: 'fourth thoracic vertebra',
  },
  5: {
    note: 'The fifth rib is a typical rib whose shaft is at its most lateral point near the midaxillary line. Its costal groove shelters the intercostal vein, artery and nerve in that order from above downward.',
    vertebra: 'fifth thoracic vertebra',
    facts: ['The fifth intercostal space in the midaxillary line is a common site for a chest drain.'],
  },
  6: {
    note: 'The sixth rib is typical in form and is one of the ribs whose movement contributes most to the transverse expansion of the lower thorax during inspiration.',
    vertebra: 'sixth thoracic vertebra',
  },
  7: {
    note: 'The seventh rib is the lowest true rib: its costal cartilage reaches the sternum directly, at the xiphisternal junction. Below it the costal margin turns upward as the cartilages of ribs 8–10 merge into a single edge.',
    vertebra: 'seventh thoracic vertebra',
    facts: ['The costal margin formed by ribs 7–10 is the palpable lower border of the thoracic cage.'],
  },
  8: {
    note: 'The eighth rib is the first false rib. Its costal cartilage does not reach the sternum but joins the cartilage of the seventh rib, and its shaft is longer and more oblique than the rib above.',
    vertebra: 'eighth thoracic vertebra',
  },
  9: {
    note: 'The ninth rib is a false rib whose cartilage joins the cartilage of the rib above, contributing to the costal margin. Its shaft is thinner and more oblique than the eighth.',
    vertebra: 'ninth thoracic vertebra',
  },
  10: {
    note: 'The tenth rib is the last rib whose cartilage joins the costal margin. It has a single facet on its head and often no transverse costal facet, and its anterior end is pointed rather than expanded.',
    vertebra: 'tenth thoracic vertebra',
    facts: ['The tenth rib is the lowest rib that can be counted with confidence on a chest radiograph.'],
  },
  11: {
    note: 'The eleventh rib is a floating rib: it has a single facet on its head, no tubercle and no costal cartilage attached to the costal margin. Its anterior end is tipped with a small cap of cartilage and ends free in the abdominal wall muscles.',
    vertebra: 'eleventh thoracic vertebra',
  },
  12: {
    note: 'The twelfth rib is the shortest of the floating ribs, with a single facet and no tubercle. It is short enough that its tip can be mistaken for the transverse process of L1 on a radiograph, and its length varies widely between individuals.',
    vertebra: 'twelfth thoracic vertebra',
    facts: [
      'A twelfth rib shorter than 3 cm is a normal variant and is not a fracture.',
      'The subcostal nerve and vessels run below the twelfth rib, so a posterolateral approach to the kidney must respect them.',
    ],
  },
}

/** Ribs that reach the sternum through their own cartilage. */
const TRUE_RIBS = new Set([1, 2, 3, 4, 5, 6, 7])

function ribType(n: number): string {
  if (TRUE_RIBS.has(n)) return 'True rib — its own costal cartilage reaches the sternum'
  if (n <= 10) return 'False rib — its costal cartilage joins the cartilage of the rib above'
  return 'Floating rib — no costal cartilage reaches the costal margin'
}

export const RIBS_RECORDS: Structure[] = Array.from({ length: 12 }, (_, index) => {
  const n = index + 1
  const info = RIBS[n]
  const ordinal = ORDINALS[index]
  return bone({
    id: `${ordinal}-rib`,
    name: `${ordinal[0].toUpperCase()}${ordinal.slice(1)} rib`,
    latin: `Costa ${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][index]}`,
    region: 'thorax',
    parentId: 'rib-cage',
    location: `On the ${ordinal} thoracic level, curving forward and downward from the ${info.vertebra} to its costal cartilage.`,
    functions: [
      'Protects the thoracic viscera and the intercostal neurovascular bundle in its costal groove',
      'Moves upward and outward during inspiration to expand the thoracic cavity',
      'Provides attachment for the intercostal and serratus muscles',
    ],
    description: `${info.note} It is a ${n <= 7 ? 'true' : n <= 10 ? 'false' : 'floating'} rib of the ${NUMBERS[index]} thoracic level, and its inner surface carries the costal groove for the intercostal vessels and nerve.`,
    attributes: [
      { label: 'Type', value: ribType(n) },
      { label: 'Vertebral level', value: `Articulates with the ${info.vertebra}` },
      {
        label: 'Articulations',
        value: `Costovertebral joint with the ${info.vertebra}, costotransverse joint${n <= 7 ? ', costochondral junction with its own cartilage' : n <= 10 ? ', costochondral junction with the cartilage that joins the costal margin' : '; no sternal or costal-margin connection'}`,
      },
      { label: 'Landmarks', value: 'Head, neck, tubercle, angle, costal groove, costal cartilage' },
    ],
    facts: info.facts,
    relations: [
      { id: 'rib-cage', kind: 'part-of' },
      { id: `t${n}-vertebra`, kind: 'articulates-with' },
      ...(n <= 7 ? [{ id: `${ordinal}-costal-cartilage`, kind: 'articulates-with' as const }] : []),
      ...(n <= 7 ? [{ id: 'sternum', kind: 'adjacent' as const }] : []),
      { id: 'thoracic-spine', kind: 'adjacent' },
    ],
  })
})

/**
 * Costal cartilages 1–7, the only ones the dataset segments separately (8–10
 * merge into the costal margin and are not separate parts).
 */
export const COSTAL_CARTILAGES: Structure[] = Array.from({ length: 7 }, (_, index) => {
  const ordinal = ORDINALS[index]
  return {
    id: `${ordinal}-costal-cartilage`,
    name: `${ordinal[0].toUpperCase()}${ordinal.slice(1)} costal cartilage`,
    latin: `Cartilago costalis ${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][index]}`,
    category: 'joint' as const,
    system: 'skeletal' as const,
    region: 'thorax' as const,
    parentId: 'rib-cage',
    view: 'body' as const,
    location: `Between the anterior end of the ${ordinal} rib and the sternum, in the anterior wall of the thorax.`,
    functions: [
      'Continues the rib forward to the sternum and keeps the thoracic cage elastic',
      'Allows the rib cage to expand and recoil during breathing',
    ],
    description: `The ${ordinal} costal cartilage is a bar of hyaline cartilage that joins the bony ${ordinal} rib at the costochondral junction and runs medially to the sternum. It grows from the sternal end and ossifies progressively with age, which is why the costal cartilages of older adults may calcify and look opaque on a radiograph. It is avascular and heals slowly, so a costochondral separation can remain tender for months.`,
    attributes: [
      { label: 'Tissue', value: 'Hyaline cartilage' },
      { label: 'Junctions', value: `Costochondral junction with the ${ordinal} rib; sternocostal joint with the sternum` },
      { label: 'Ossification', value: 'Progressive central ossification with age, earlier in men' },
    ],
    facts: [
      'Costochondritis is inflammation of the costochondral junction and causes localised anterior chest pain reproduced by palpation.',
      'The costal cartilages give the thoracic cage its elasticity, so a rib fracture does not stop the chest moving.',
    ],
    references: [
      { work: 'Terminologia Anatomica', edition: 'FIPAT, 2nd edition' },
      { work: "Gray's Anatomy: The Anatomical Basis of Clinical Practice", edition: '42nd edition' },
    ],
    relations: [
      { id: 'rib-cage', kind: 'part-of' as const },
      { id: `${ordinal}-rib`, kind: 'articulates-with' as const },
      { id: 'sternum', kind: 'articulates-with' as const },
    ],
    parts: [],
  }
})
