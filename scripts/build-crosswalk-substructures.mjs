/**
 * Generate the `substructures` block of assets/crosswalk.json from the real
 * BodyParts3D part names, and verify every claim against the source.
 *
 * Hand-writing ~90 exact source names is how a bone silently disappears: one
 * typo turns "Left scaphoid" into a claim that matches nothing, and the atlas
 * simply has no scaphoid. This script derives the claims from the source part
 * list, asserts that every claimed name exists, and rewrites only the
 * `substructures` block, leaving the hand-maintained `records` and `exclude`
 * maps alone.
 *
 * The source names are title-case with ordinary words ("First thoracic
 * vertebra", not "first"), and the phalanx names put the segment before the
 * digit ("Proximal phalanx of left thumb"). Both are easy to get wrong by hand,
 * which is exactly why the naming lives here and the check runs before the
 * claims are written.
 *
 * Usage: node scripts/build-crosswalk-substructures.mjs
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const CROSSWALK = 'assets/crosswalk.json'
const NAMES = '.cache/part-names.txt'

if (!existsSync(NAMES)) {
  console.error(`Missing ${NAMES}. Extract the BodyParts3D archive first.`)
  process.exit(1)
}

const names = readFileSync(NAMES, 'utf8')
  .split('\n')
  .map((line) => line.trim())
  .filter(Boolean)

const nameSet = new Set(names)
const crosswalk = JSON.parse(readFileSync(CROSSWALK, 'utf8'))

const errors = []

/** Claim a set of exact source names for a child record. */
function claim(id, parts) {
  const missing = parts.filter((part) => !nameSet.has(part))
  if (missing.length > 0) errors.push(`${id}: no such source part(s) — ${missing.join(', ')}`)
  return { id, parts }
}

const ORDINALS = [
  'First',
  'Second',
  'Third',
  'Fourth',
  'Fifth',
  'Sixth',
  'Seventh',
  'Eighth',
  'Ninth',
  'Tenth',
  'Eleventh',
  'Twelfth',
]

const lower = (ordinal) => ordinal.toLowerCase()
const pairs = (suffix) => [`Left ${suffix}`, `Right ${suffix}`]

/**
 * A phalanx is named with its side inside the phrase — "Proximal phalanx of
 * left thumb" — not with the side in front, so it needs its own pattern.
 */
const phalanxPairs = (row, digit) => [
  `${row} phalanx of left ${digit}`,
  `${row} phalanx of right ${digit}`,
]

/** Skull: every cranial and facial bone the dataset segments separately. */
const SKULL = [
  claim('frontal-bone', ['Frontal bone']),
  claim('parietal-bone', pairs('parietal bone')),
  claim('temporal-bone', pairs('temporal bone')),
  claim('occipital-bone', ['Occipital bone']),
  claim('sphenoid-bone', ['Sphenoid bone']),
  claim('ethmoid-bone', ['Ethmoid']),
  claim('vomer', ['Vomer']),
  claim('nasal-bone', pairs('nasal bone')),
  claim('lacrimal-bone', pairs('lacrimal bone')),
  claim('maxilla', pairs('maxilla')),
  claim('zygomatic-bone', pairs('zygomatic bone')),
  claim('palatine-bone', pairs('palatine bone')),
  claim('inferior-nasal-concha', pairs('inferior nasal concha')),
  claim('hyoid-bone', ['Hyoid bone']),
]

/** Spine: C3–C7, T1–T12 and L1–L5, each its own record. */
const CERVICAL = ORDINALS.slice(2, 7).map((ordinal, index) =>
  claim(`c${index + 3}-vertebra`, [`${ordinal} cervical vertebra`]),
)
const THORACIC = ORDINALS.map((ordinal, index) =>
  claim(`t${index + 1}-vertebra`, [`${ordinal} thoracic vertebra`]),
)
const LUMBAR = ORDINALS.slice(0, 5).map((ordinal, index) =>
  claim(`l${index + 1}-vertebra`, [`${ordinal} lumbar vertebra`]),
)

/**
 * Intervertebral discs. The source has one disc per segment and a midline disc;
 * there is no disc named for T12 because the T12–L1 junction is listed under
 * the lumbar series, so the claim is derived from what the source actually
 * contains rather than from a count.
 */
const DISCS = names.filter((name) => /^Intervertebral disk( of .* (cervical|thoracic|lumbar) vertebra)?$/.test(name) || /^Intervertebral disk of axis$/.test(name))

/** Ribs 1–12 and costal cartilages 1–7, both sides in one record. */
const RIBS = [
  ...ORDINALS.map((ordinal) => claim(`${lower(ordinal)}-rib`, pairs(`${lower(ordinal)} rib`))),
  ...ORDINALS.slice(0, 7).map((ordinal) =>
    claim(`${lower(ordinal)}-costal-cartilage`, pairs(`${lower(ordinal)} costal cartilage`)),
  ),
]

/** Carpal bones, metacarpals and every phalanx of the hand. */
const FINGERS = ['thumb', 'index finger', 'middle finger', 'ring finger', 'little finger']
const HAND = [
  ...['scaphoid', 'lunate', 'triquetral', 'pisiform', 'trapezium', 'trapezoid', 'capitate', 'hamate'].map(
    (bone) => claim(bone, pairs(bone)),
  ),
  ...ORDINALS.slice(0, 5).map((ordinal) =>
    claim(`${lower(ordinal)}-metacarpal`, pairs(`${lower(ordinal)} metacarpal bone`)),
  ),
  ...FINGERS.flatMap((finger) => {
    const slug = finger.split(' ')[0]
    const rows = finger === 'thumb' ? ['Proximal', 'Distal'] : ['Proximal', 'Middle', 'Distal']
    return rows.map((row) =>
      claim(`${lower(row)}-phalanx-${slug}`, phalanxPairs(row, finger)),
    )
  }),
]

/** Tarsals, metatarsals and every phalanx of the foot. */
const TOES = ['big toe', 'second toe', 'third toe', 'fourth toe', 'little toe']
const FOOT = [
  claim('talus', pairs('talus')),
  claim('calcaneus', pairs('calcaneus')),
  claim('navicular', ['Navicular bone of left foot', 'Navicular bone of right foot']),
  claim('cuboid', pairs('cuboid bone')),
  claim('medial-cuneiform', pairs('medial cuneiform bone')),
  claim('intermediate-cuneiform', pairs('intermediate cuneiform bone')),
  claim('lateral-cuneiform', pairs('lateral cuneiform bone')),
  ...ORDINALS.slice(0, 5).map((ordinal) =>
    claim(`${lower(ordinal)}-metatarsal`, pairs(`${lower(ordinal)} metatarsal bone`)),
  ),
  ...TOES.flatMap((toe) => {
    const slug = toe.split(' ')[0]
    const rows = toe === 'big toe' ? ['Proximal', 'Distal'] : ['Proximal', 'Middle', 'Distal']
    return rows.map((row) =>
      claim(`${lower(row)}-phalanx-${slug}-toe`, phalanxPairs(row, toe)),
    )
  }),
]

/**
 * The eyeball is drawn as one record from the segmented coats and refractive
 * media. The source models the anterior chamber on the left eye only, so the
 * claim lists what exists rather than asserting a symmetric pair.
 */
const EYEBALL = [
  'Left sclera',
  'Right sclera',
  'Left cornea',
  'Right cornea',
  'Left iris',
  'Right iris',
  'Left lens',
  'Right lens',
  'Left choroid',
  'Right choroid',
  'Left vitreous body',
  'Right vitreous body',
  'Anterior chamber of left eyeball',
  'Left lacrimal gland',
  'Right lacrimal gland',
  'Left nasolacrimal duct',
  'Right nasolacrimal duct',
  'Left lacrimal canaliculus',
  'Right lacrimal canaliculus',
  'Left lacrimal sac',
  'Right lacrimal sac',
]
const missingEye = EYEBALL.filter((part) => !nameSet.has(part))
if (missingEye.length > 0) errors.push(`eyeball: no such source part(s) — ${missingEye.join(', ')}`)

const substructures = {
  skull: SKULL,
  'cervical-spine': CERVICAL,
  'thoracic-spine': THORACIC,
  'lumbar-spine': LUMBAR,
  'intervertebral-discs': [{ id: 'intervertebral-discs', parts: DISCS }],
  'rib-cage': RIBS,
  'upper-limb-skeleton': HAND,
  'lower-limb-skeleton': FOOT,
}

if (errors.length > 0) {
  console.error(`Crosswalk substructure errors (${errors.length}):`)
  for (const error of errors) console.error(`  - ${error}`)
  process.exit(1)
}

crosswalk.substructures = substructures
writeFileSync(CROSSWALK, `${JSON.stringify(crosswalk, null, 2)}\n`)
console.log(
  `Wrote ${Object.keys(substructures).length} groups, ${Object.values(substructures)
    .flat()
    .reduce((total, entry) => total + entry.parts.length, 0)} claimed parts across ${Object.values(
    substructures,
  ).flat().length} child records.`,
)
