import type { Structure } from '@/types/anatomy'
import { bone } from './bone-builder'

/**
 * Bones of the hand and foot.
 *
 * The dataset segments every carpal, metacarpal, tarsal, metatarsal and phalanx
 * as its own surface, so these records are drawn from those parts and the
 * earlier "hand represented at bone-block level only" note is now false and has
 * been removed from the parent record.
 *
 * Each record is deliberately specific: the scaphoid is described by its
 * retrograde blood supply, the talus by the fact that it has no muscle
 * attachment, the calcaneus by its role as the heel lever. Generic filler would
 * defeat the point of splitting them out.
 */

const CARPALS = [
  {
    id: 'scaphoid',
    name: 'Scaphoid',
    latin: 'Os scaphoideum',
    location: 'Proximal row of the carpus, on the radial side, bridging the radius above and the trapezium and trapezoid below.',
    functions: [
      'Transmits load from the hand to the radius across the wrist',
      'Contributes to the stability of the midcarpal joint',
    ],
    description:
      'The scaphoid is a boat-shaped carpal bone that articulates proximally with the radius and distally with the trapezium and trapezoid. Most of its surface is covered by cartilage and it receives its blood supply from branches of the radial artery that enter its distal half and run proximally, so a fracture through its waist can cut off the proximal pole and cause avascular necrosis. It is the commonest carpal bone to fracture, typically after a fall on an outstretched hand.',
    attributes: [
      { label: 'Row', value: 'Proximal carpal row, radial side' },
      { label: 'Articulations', value: 'Radius, trapezium, trapezoid, capitate, lunate' },
      { label: 'Landmarks', value: 'Tubercle, waist, proximal pole, scaphoid fossa' },
      { label: 'Blood supply', value: 'Branches of the radial artery entering the dorsal distal half; retrograde flow to the proximal pole' },
    ],
    facts: [
      'Scaphoid fractures are often occult on the first radiograph and are managed as a clinical diagnosis until proven otherwise.',
      'Anatomic snuffbox tenderness is the classic clinical sign of a scaphoid fracture.',
    ],
    relations: [
      { id: 'radius', kind: 'articulates-with' },
      { id: 'trapezium', kind: 'articulates-with' },
      { id: 'trapezoid', kind: 'articulates-with' },
    ],
  },
  {
    id: 'lunate',
    name: 'Lunate',
    latin: 'Os lunatum',
    location: 'Proximal carpal row, in the centre, between the scaphoid and the triquetrum under the radius.',
    functions: [
      'Forms the central part of the radiocarpal joint',
      'Transmits the greatest share of axial load from the hand to the forearm',
    ],
    description:
      'The lunate is a crescent-shaped bone that sits in the centre of the proximal carpal row and articulates with the radius, scaphoid, triquetrum, capitate and hamate. Its proximal surface is convex and its distal surface concave, so it cups the head of the capitate. Because it is poorly stabilised on its palmar side, it can dislocate or rotate out of place after a fall, and it is also vulnerable to avascular necrosis (Kienböck disease).',
    attributes: [
      { label: 'Row', value: 'Proximal carpal row, central' },
      { label: 'Articulations', value: 'Radius, scaphoid, triquetrum, capitate, hamate' },
      { label: 'Landmarks', value: 'Proximal convex surface, distal concave surface, palmar and dorsal poles' },
    ],
    facts: [
      'Kienböck disease is avascular necrosis of the lunate, presenting with central wrist pain and stiffness.',
      'Perilunate dislocation is a high-energy injury that can be missed if the lunate appears normally seated on the lateral radiograph.',
    ],
    relations: [
      { id: 'radius', kind: 'articulates-with' },
      { id: 'scaphoid', kind: 'adjacent' },
      { id: 'triquetral', kind: 'adjacent' },
      { id: 'capitate', kind: 'articulates-with' },
    ],
  },
  {
    id: 'triquetral',
    name: 'Triquetral bone',
    latin: 'Os triquetrum',
    location: 'Proximal carpal row, on the ulnar side, between the lunate and the pisiform.',
    functions: ['Stabilises the ulnar side of the wrist', 'Forms part of the radiocarpal and midcarpal joints'],
    description:
      'The triquetral bone is pyramid-shaped and articulates with the lunate, pisiform, hamate and the articular disc of the distal radioulnar joint. It does not reach the radius directly: a fibrocartilage disc separates it from the ulna. Its dorsal surface carries a small tubercle where the dorsal radiocarpal ligament attaches, and an avulsion of that tubercle is a common, easily missed fracture.',
    attributes: [
      { label: 'Row', value: 'Proximal carpal row, ulnar side' },
      { label: 'Articulations', value: 'Lunate, pisiform, hamate and the triangular fibrocartilage complex' },
      { label: 'Landmarks', value: 'Dorsal tubercle, palmar surface, triquetrohamate facet' },
    ],
    facts: [
      'A triquetral avulsion fracture appears as a small dorsal flake on the lateral radiograph and is often the only sign of a wrist sprain.',
    ],
    relations: [
      { id: 'lunate', kind: 'adjacent' },
      { id: 'pisiform', kind: 'articulates-with' },
      { id: 'hamate', kind: 'articulates-with' },
    ],
  },
  {
    id: 'pisiform',
    name: 'Pisiform',
    latin: 'Os pisiforme',
    location: 'On the palmar surface of the triquetrum, at the base of the hypothenar eminence.',
    functions: [
      'Acts as a sesamoid bone in the tendon of flexor carpi ulnaris',
      'Increases the leverage of the ulnar wrist flexor',
    ],
    description:
      'The pisiform is the smallest carpal bone, a pea-shaped sesamoid that lies within the tendon of flexor carpi ulnaris and articulates only with the triquetrum. Because it is a sesamoid it does not take part in the carpal arch in the same way as the other carpals, but it is a key landmark: the ulnar nerve and artery pass close to it through Guyon canal, and the pisiform can be gripped and moved when the wrist is flexed.',
    attributes: [
      { label: 'Row', value: 'Proximal carpal row, palmar to the triquetrum' },
      { label: 'Articulations', value: 'Triquetrum only' },
      { label: 'Attachments', value: 'Flexor carpi ulnaris tendon, pisohamate and pisometacarpal ligaments, abductor digiti minimi' },
    ],
    facts: [
      'The pisiform is a sesamoid bone, not a true carpal in the carpal arch.',
      'Guyon canal, between the pisiform and the hook of the hamate, transmits the ulnar nerve and artery.',
    ],
    relations: [
      { id: 'triquetral', kind: 'articulates-with' },
      { id: 'hamate', kind: 'adjacent' },
    ],
  },
  {
    id: 'trapezium',
    name: 'Trapezium',
    latin: 'Os trapezium',
    location: 'Distal carpal row, radial side, at the base of the thumb.',
    functions: [
      'Forms the saddle joint with the first metacarpal that gives the thumb its wide range',
      'Anchors the thenar muscles and the flexor retinaculum',
    ],
    description:
      'The trapezium articulates with the scaphoid, trapezoid and first metacarpal, and its saddle-shaped surface at the carpometacarpal joint is what allows the thumb to oppose the fingers. It has a prominent tubercle on its palmar surface and a groove for the flexor carpi radialis tendon. Osteoarthritis of the first carpometacarpal joint is common and produces pain at the base of the thumb with pinch grip.',
    attributes: [
      { label: 'Row', value: 'Distal carpal row, radial side' },
      { label: 'Articulations', value: 'Scaphoid, trapezoid, first and second metacarpals' },
      { label: 'Landmarks', value: 'Tubercle, saddle facet, groove for flexor carpi radialis' },
    ],
    facts: [
      'The first carpometacarpal joint is the commonest site of osteoarthritis in the hand.',
    ],
    relations: [
      { id: 'scaphoid', kind: 'articulates-with' },
      { id: 'trapezoid', kind: 'adjacent' },
    ],
  },
  {
    id: 'trapezoid',
    name: 'Trapezoid',
    latin: 'Os trapezoideum',
    location: 'Distal carpal row, between the trapezium and the capitate, under the second metacarpal.',
    functions: ['Transmits load from the index ray to the carpus', 'Stabilises the second carpometacarpal joint'],
    description:
      'The trapezoid is the smallest bone of the distal carpal row and articulates with the scaphoid, trapezium, capitate and second metacarpal. It is almost completely surrounded by articular cartilage and is firmly bound to the second metacarpal, which makes the index ray the least mobile part of the hand. Its dorsal surface gives attachment to the dorsal carpometacarpal ligaments.',
    attributes: [
      { label: 'Row', value: 'Distal carpal row' },
      { label: 'Articulations', value: 'Scaphoid, trapezium, capitate, second metacarpal' },
      { label: 'Landmarks', value: 'Palmar and dorsal surfaces, wedge-shaped body' },
    ],
    relations: [
      { id: 'scaphoid', kind: 'articulates-with' },
      { id: 'trapezium', kind: 'adjacent' },
      { id: 'capitate', kind: 'adjacent' },
    ],
  },
  {
    id: 'capitate',
    name: 'Capitate',
    latin: 'Os capitatum',
    location: 'Centre of the distal carpal row, between the trapezoid and the hamate, under the third metacarpal.',
    functions: [
      'Acts as the keystone of the carpus and the axis of wrist motion',
      'Transmits the axial load of the middle ray',
    ],
    description:
      'The capitate is the largest carpal bone, with a rounded head that sits in the concavity of the lunate and scaphoid. It articulates with the scaphoid, lunate, trapezoid, hamate and third metacarpal. Most wrist flexion and extension occurs at the midcarpal joint between the capitate head and the proximal row, so the capitate is effectively the centre around which the wrist moves.',
    attributes: [
      { label: 'Row', value: 'Distal carpal row, central' },
      { label: 'Articulations', value: 'Scaphoid, lunate, trapezoid, hamate, third metacarpal' },
      { label: 'Landmarks', value: 'Head, neck, body, dorsal ridge' },
    ],
    facts: ['The capitate is the first carpal bone to ossify, usually in the first year of life.'],
    relations: [
      { id: 'lunate', kind: 'articulates-with' },
      { id: 'scaphoid', kind: 'adjacent' },
      { id: 'hamate', kind: 'adjacent' },
    ],
  },
  {
    id: 'hamate',
    name: 'Hamate',
    latin: 'Os hamatum',
    location: 'Distal carpal row, ulnar side, with a hook projecting from its palmar surface.',
    functions: [
      'Anchors the flexor retinaculum and the hypothenar muscles on its hook',
      'Articulates with the fourth and fifth metacarpals',
    ],
    description:
      'The hamate is wedge-shaped and carries a curved hook, the hook of the hamate, on its palmar surface. The hook forms the ulnar wall of the carpal tunnel and the radial wall of Guyon canal, and it gives attachment to the flexor retinaculum, the pisohamate ligament and the flexor digiti minimi brevis. A direct blow or a fall onto a club or bat can fracture the hook, which is notoriously hard to see on plain films.',
    attributes: [
      { label: 'Row', value: 'Distal carpal row, ulnar side' },
      { label: 'Articulations', value: 'Triquetral, capitate, fourth and fifth metacarpals' },
      { label: 'Landmarks', value: 'Hook of the hamate, body, hamulus, spiral groove' },
    ],
    facts: [
      'Hook of hamate fracture can injure the ulnar nerve and artery in Guyon canal.',
      'The hook of the hamate is the landmark for the ulnar side of the carpal tunnel.',
    ],
    relations: [
      { id: 'triquetral', kind: 'articulates-with' },
      { id: 'capitate', kind: 'adjacent' },
      { id: 'pisiform', kind: 'adjacent' },
    ],
  },
] as const

const METACARPALS = [
  { n: 1, name: 'First metacarpal', digit: 'thumb', note: 'The first metacarpal is short and stout, set at right angles to the others, and its saddle-shaped base forms the carpometacarpal joint that gives the thumb opposition. It has no middle phalanx below it.' },
  { n: 2, name: 'Second metacarpal', digit: 'index finger', note: 'The second metacarpal is the longest and is firmly keyed into the trapezoid, which makes the index ray the most stable part of the hand.' },
  { n: 3, name: 'Third metacarpal', digit: 'middle finger', note: 'The third metacarpal is the axis of the hand: its base meets the capitate, and the extensor carpi radialis brevis inserts on its base.' },
  { n: 4, name: 'Fourth metacarpal', digit: 'ring finger', note: 'The fourth metacarpal is more mobile at its base than the second and third, which lets the ring and little fingers fold into the palm.' },
  { n: 5, name: 'Fifth metacarpal', digit: 'little finger', note: 'The fifth metacarpal has the most mobile base and gives attachment to the extensor carpi ulnaris and the opponens digiti minimi. A fracture of its neck is the classic boxer fracture.' },
]

const METATARSALS = [
  { n: 1, name: 'First metatarsal', digit: 'big toe', note: 'The first metatarsal is the shortest and thickest, and it carries the medial sesamoids under its head; it bears the medial half of the body weight through the ball of the foot.' },
  { n: 2, name: 'Second metatarsal', digit: 'second toe', note: 'The second metatarsal is the longest and is recessed between the cuneiforms, which makes it the most rigid ray and the one most exposed to stress fracture.' },
  { n: 3, name: 'Third metatarsal', digit: 'third toe', note: 'The third metatarsal articulates with the lateral cuneiform and transmits load through the central metatarsal arch.' },
  { n: 4, name: 'Fourth metatarsal', digit: 'fourth toe', note: 'The fourth metatarsal articulates with the lateral cuneiform and the cuboid, and its shaft is slender enough to sustain a marching stress fracture.' },
  { n: 5, name: 'Fifth metatarsal', digit: 'little toe', note: 'The fifth metatarsal has a prominent tuberosity at its base where the peroneus brevis inserts; an avulsion of that tuberosity is a common inversion injury.' },
]

const digits = [
  { id: 'thumb', name: 'thumb', bones: 2 },
  { id: 'index', name: 'index finger', bones: 3 },
  { id: 'middle', name: 'middle finger', bones: 3 },
  { id: 'ring', name: 'ring finger', bones: 3 },
  { id: 'little', name: 'little finger', bones: 3 },
]

const toes = [
  { id: 'big-toe', name: 'big toe', bones: 2 },
  { id: 'second-toe', name: 'second toe', bones: 3 },
  { id: 'third-toe', name: 'third toe', bones: 3 },
  { id: 'fourth-toe', name: 'fourth toe', bones: 3 },
  { id: 'little-toe', name: 'little toe', bones: 3 },
]

function carpal(input: (typeof CARPALS)[number]): Structure {
  return bone({
    id: input.id,
    name: input.name,
    latin: input.latin,
    region: 'upper-limb',
    parentId: 'upper-limb-skeleton',
    location: input.location,
    functions: [input.functions[0], input.functions[1]],
    description: input.description,
    attributes: [...input.attributes],
    facts: 'facts' in input ? [...input.facts] : undefined,
    relations: [...input.relations],
  })
}

export const CARPAL_BONES: Structure[] = CARPALS.map(carpal)

export const METACARPAL_BONES: Structure[] = METACARPALS.map((entry) => ({
  id: `${['first', 'second', 'third', 'fourth', 'fifth'][entry.n - 1]}-metacarpal`,
  name: entry.name,
  latin: `Os metacarpale ${['I', 'II', 'III', 'IV', 'V'][entry.n - 1]}`,
  category: 'bone',
  system: 'skeletal',
  region: 'upper-limb',
  parentId: 'upper-limb-skeleton',
  view: 'body',
  location: `In the palm, forming the ${entry.n}${['st', 'nd', 'rd', 'th', 'th'][entry.n - 1]} ray below the ${entry.digit} and above the carpus.`,
  functions: [
    `Forms the bony axis of the ${entry.digit} and transmits load to the carpus`,
    'Provides attachment for the intrinsic muscles of the hand and the extensor tendons',
  ],
  description: `${entry.note} It has a base that articulates with the carpus, a shaft, and a head that forms the metacarpophalangeal joint; the heads of the second to fifth metacarpals form the knuckles.`,
  attributes: [
    { label: 'Ray', value: `${entry.n}${['st', 'nd', 'rd', 'th', 'th'][entry.n - 1]} metacarpal, ${entry.digit}` },
    { label: 'Parts', value: 'Base, shaft, head' },
    { label: 'Articulations', value: `Carpus proximally and the proximal phalanx of the ${entry.digit} distally` },
  ],
  references: [
    { work: 'Terminologia Anatomica', edition: 'FIPAT, 2nd edition' },
    { work: "Gray's Anatomy: The Anatomical Basis of Clinical Practice", edition: '42nd edition' },
  ],
  relations: [
    { id: 'upper-limb-skeleton', kind: 'part-of' },
    ...(entry.n === 1 ? [{ id: 'trapezium', kind: 'articulates-with' as const }] : []),
  ],
  parts: [],
}))

export const PHALANGES_HAND: Structure[] = digits.flatMap((digit) => {
  const rows = digit.bones === 2 ? ['proximal', 'distal'] : ['proximal', 'middle', 'distal']
  return rows.map((row, index) => ({
    id: `${row}-phalanx-${digit.id}`,
    name: `${row[0].toUpperCase()}${row.slice(1)} phalanx of the ${digit.name}`,
    latin: `Phalanx ${row === 'proximal' ? 'proximalis' : row === 'middle' ? 'media' : 'distalis'} ${digit.id === 'thumb' ? 'pollicis' : ''}`.trim(),
    category: 'bone' as const,
    system: 'skeletal' as const,
    region: 'upper-limb' as const,
    parentId: 'upper-limb-skeleton',
    view: 'body' as const,
    location: `In the ${digit.name}, the ${row} of its ${digit.bones} phalanges.`,
    functions: [
      `Provides the bony lever of the ${row} segment of the ${digit.name}`,
      'Anchors the flexor and extensor tendons and the digital neurovascular bundles',
    ],
    description: `The ${row} phalanx of the ${digit.name} is a miniature long bone with a base, shaft and head. Its palmar surface is grooved for the flexor tendon sheath, and its base receives the insertion of the corresponding flexor and extensor. The distal phalanx carries the nail bed and the pulp, which is richly innervated for fine touch.`,
    attributes: [
      { label: 'Digit', value: digit.name },
      { label: 'Position', value: `${index + 1} of ${digit.bones} phalanges` },
      { label: 'Parts', value: 'Base, shaft, head (and a distal tuft on the distal phalanx)' },
    ],
    references: [
      { work: 'Terminologia Anatomica', edition: 'FIPAT, 2nd edition' },
      { work: "Gray's Anatomy: The Anatomical Basis of Clinical Practice", edition: '42nd edition' },
    ],
    relations: [{ id: 'upper-limb-skeleton', kind: 'part-of' as const }],
    parts: [],
  }))
})

const TARSALS = [
  {
    id: 'talus',
    name: 'Talus',
    latin: 'Talus',
    location: 'Between the tibia and fibula above and the calcaneus and navicular below, forming the ankle joint.',
    functions: [
      'Transmits the entire body weight from the leg to the foot',
      'Forms the talocrural joint with the tibia and fibula and the subtalar joint with the calcaneus',
    ],
    description:
      'The talus is unique among bones in having no muscle or tendon attached to it: its surface is almost entirely articular cartilage. Its body carries the trochlea that articulates with the tibial plafond, its neck and head project forward to the navicular, and a posterior process carries the groove for the flexor hallucis longus. Because its blood supply enters through the neck and the deltoid ligaments, a talar neck fracture can cause avascular necrosis of the body.',
    attributes: [
      { label: 'Parts', value: 'Head, neck, body, posterior process with medial and lateral tubercles' },
      { label: 'Articulations', value: 'Tibia and fibula at the ankle, calcaneus at the subtalar joint, navicular at the talonavicular joint' },
      { label: 'Landmarks', value: 'Trochlea, talar dome, neck, lateral process, posterior process, sulcus tali' },
      { label: 'Blood supply', value: 'Branches of the posterior tibial, dorsalis pedis and peroneal arteries entering the neck' },
    ],
    facts: [
      'The talus has no muscular attachment, so it depends on its ligaments and joint capsule for stability.',
      'A talar neck fracture can cut the blood supply to the body and cause avascular necrosis.',
    ],
    relations: [
      { id: 'tibia', kind: 'articulates-with' },
      { id: 'fibula', kind: 'articulates-with' },
      { id: 'calcaneus', kind: 'articulates-with' },
      { id: 'navicular', kind: 'articulates-with' },
    ],
  },
  {
    id: 'calcaneus',
    name: 'Calcaneus',
    latin: 'Calcaneus',
    location: 'The heel, below the talus and behind the cuboid, projecting backward as the heel prominence.',
    functions: [
      'Forms the heel and acts as a lever for the calf muscles through the calcaneal tendon',
      'Transmits body weight from the talus to the ground and to the forefoot',
    ],
    description:
      'The calcaneus is the largest tarsal bone. Its posterior surface carries the calcaneal tuberosity and the insertion of the calcaneal tendon; its superior surface bears the posterior facet of the subtalar joint and the sustentaculum tali, which supports the talus and grooves the flexor hallucis longus. Its lateral surface is flat and subcutaneous, which makes it a common site for a calcaneal fracture after a fall from height.',
    attributes: [
      { label: 'Parts', value: 'Body, tuberosity, sustentaculum tali, anterior and posterior facets' },
      { label: 'Articulations', value: 'Talus at the subtalar joint, cuboid at the calcaneocuboid joint' },
      { label: 'Landmarks', value: 'Calcaneal tuberosity, sustentaculum tali, peroneal trochlea, sinus tarsi' },
      { label: 'Attachments', value: 'Calcaneal tendon, plantar fascia, short plantar and long plantar ligaments, peroneus longus and brevis' },
    ],
    facts: [
      'The calcaneal tendon is the strongest tendon in the body and inserts onto the calcaneal tuberosity.',
      'A calcaneal fracture from a fall from height is often intra-articular and may need operative fixation.',
    ],
    relations: [
      { id: 'talus', kind: 'articulates-with' },
      { id: 'cuboid', kind: 'articulates-with' },
      { id: 'calcaneal-tendon', kind: 'attaches-to' },
    ],
  },
  {
    id: 'navicular',
    name: 'Navicular bone',
    latin: 'Os naviculare',
    location: 'Between the talus behind and the three cuneiforms in front, on the medial side of the midfoot.',
    functions: ['Transmits load from the talus to the cuneiforms', 'Forms part of the medial longitudinal arch'],
    description:
      'The navicular is a boat-shaped bone whose concave proximal surface receives the head of the talus and whose distal surface is divided into three facets for the cuneiforms. Its medial tuberosity is the attachment of the tibialis posterior tendon, the main dynamic support of the medial arch. An accessory navicular bone is a common variant, and stress on the tibialis posterior insertion can produce navicular stress fracture in runners.',
    attributes: [
      { label: 'Parts', value: 'Body, medial tuberosity, three distal facets' },
      { label: 'Articulations', value: 'Talus, all three cuneiforms, and sometimes the cuboid' },
      { label: 'Landmarks', value: 'Navicular tuberosity, talar facet, cuneiform facets' },
    ],
    facts: [
      'The tibialis posterior tendon inserts on the navicular tuberosity and is the key dynamic support of the medial arch.',
      'Navicular stress fractures are common in sprinting and jumping athletes and are often missed on plain films.',
    ],
    relations: [
      { id: 'talus', kind: 'articulates-with' },
      { id: 'medial-cuneiform', kind: 'articulates-with' },
      { id: 'intermediate-cuneiform', kind: 'articulates-with' },
      { id: 'lateral-cuneiform', kind: 'articulates-with' },
    ],
  },
  {
    id: 'cuboid',
    name: 'Cuboid bone',
    latin: 'Os cuboideum',
    location: 'Lateral side of the midfoot, between the calcaneus behind and the fourth and fifth metatarsals in front.',
    functions: ['Transmits load along the lateral column of the foot', 'Forms the lateral part of the transverse arch'],
    description:
      'The cuboid is roughly cube-shaped and articulates with the calcaneus, the lateral cuneiform, the navicular and the fourth and fifth metatarsals. Its plantar surface carries a deep groove for the peroneus longus tendon, which turns medially across the sole to insert on the first metatarsal and medial cuneiform. The cuboid is the keystone of the lateral column and is compressed in a nutcracker fracture of the forefoot.',
    attributes: [
      { label: 'Parts', value: 'Body, plantar groove for peroneus longus, tuberosity' },
      { label: 'Articulations', value: 'Calcaneus, lateral cuneiform, navicular, fourth and fifth metatarsals' },
      { label: 'Landmarks', value: 'Peroneal groove, cuboid tuberosity, calcaneocuboid joint surface' },
    ],
    relations: [
      { id: 'calcaneus', kind: 'articulates-with' },
      { id: 'lateral-cuneiform', kind: 'articulates-with' },
      { id: 'fourth-metatarsal', kind: 'articulates-with' },
      { id: 'fifth-metatarsal', kind: 'articulates-with' },
    ],
  },
  {
    id: 'medial-cuneiform',
    name: 'Medial cuneiform',
    latin: 'Os cuneiforme mediale',
    location: 'Medial side of the midfoot, between the navicular behind and the first metatarsal in front.',
    functions: ['Transmits load to the first ray', 'Anchors the tibialis anterior and tibialis posterior tendons'],
    description:
      'The medial cuneiform is the largest of the three cuneiforms, wedge-shaped with its broad base downward. It articulates with the navicular, the intermediate cuneiform, the first metatarsal and sometimes the second metatarsal. Its medial and plantar surfaces give attachment to the tibialis anterior and tibialis posterior tendons, which support the medial arch, and it is the keystone of the medial column of the foot.',
    attributes: [
      { label: 'Parts', value: 'Wedge-shaped body with a broad plantar base' },
      { label: 'Articulations', value: 'Navicular, intermediate cuneiform, first metatarsal' },
      { label: 'Landmarks', value: 'Medial and plantar surfaces, navicular facet, metatarsal facet' },
    ],
    relations: [
      { id: 'navicular', kind: 'articulates-with' },
      { id: 'intermediate-cuneiform', kind: 'adjacent' },
      { id: 'first-metatarsal', kind: 'articulates-with' },
    ],
  },
  {
    id: 'intermediate-cuneiform',
    name: 'Intermediate cuneiform',
    latin: 'Os cuneiforme intermedium',
    location: 'Central midfoot, wedged between the medial and lateral cuneiforms behind the second metatarsal.',
    functions: ['Transmits load to the second ray', 'Locks the second metatarsal into the midfoot'],
    description:
      'The intermediate cuneiform is the smallest cuneiform and is set slightly proximal to the other two, which recesses the second metatarsal base between them. It articulates with the navicular, both neighbouring cuneiforms and the second metatarsal. Its wedge shape, narrow above and broad below, contributes to the transverse arch of the foot.',
    attributes: [
      { label: 'Parts', value: 'Small wedge-shaped body' },
      { label: 'Articulations', value: 'Navicular, medial and lateral cuneiforms, second metatarsal' },
      { label: 'Landmarks', value: 'Dorsal and plantar surfaces, medial and lateral facets' },
    ],
    relations: [
      { id: 'navicular', kind: 'articulates-with' },
      { id: 'medial-cuneiform', kind: 'adjacent' },
      { id: 'lateral-cuneiform', kind: 'adjacent' },
      { id: 'second-metatarsal', kind: 'articulates-with' },
    ],
  },
  {
    id: 'lateral-cuneiform',
    name: 'Lateral cuneiform',
    latin: 'Os cuneiforme laterale',
    location: 'Lateral midfoot, between the intermediate cuneiform and the cuboid, behind the third metatarsal.',
    functions: ['Transmits load to the third ray', 'Completes the transverse arch of the midfoot'],
    description:
      'The lateral cuneiform is intermediate in size between the other two and articulates with the navicular, intermediate cuneiform, cuboid and third metatarsal. Its lateral surface meets the cuboid, and its plantar surface gives attachment to the plantar ligaments that maintain the transverse arch. It is the least commonly fractured of the cuneiforms.',
    attributes: [
      { label: 'Parts', value: 'Wedge-shaped body' },
      { label: 'Articulations', value: 'Navicular, intermediate cuneiform, cuboid, third metatarsal' },
      { label: 'Landmarks', value: 'Dorsal and plantar surfaces, cuboid facet' },
    ],
    relations: [
      { id: 'navicular', kind: 'articulates-with' },
      { id: 'intermediate-cuneiform', kind: 'adjacent' },
      { id: 'cuboid', kind: 'articulates-with' },
      { id: 'third-metatarsal', kind: 'articulates-with' },
    ],
  },
] as const

export const TARSAL_BONES: Structure[] = TARSALS.map((entry) =>
  bone({
    id: entry.id,
    name: entry.name,
    latin: entry.latin,
    region: 'lower-limb',
    parentId: 'lower-limb-skeleton',
    location: entry.location,
    functions: [entry.functions[0], entry.functions[1]],
    description: entry.description,
    attributes: [...entry.attributes],
    facts: 'facts' in entry ? [...entry.facts] : undefined,
    relations: [...entry.relations],
  }),
)

export const METATARSAL_BONES: Structure[] = METATARSALS.map((entry) => ({
  id: `${['first', 'second', 'third', 'fourth', 'fifth'][entry.n - 1]}-metatarsal`,
  name: entry.name,
  latin: `Os metatarsale ${['I', 'II', 'III', 'IV', 'V'][entry.n - 1]}`,
  category: 'bone',
  system: 'skeletal',
  region: 'lower-limb',
  parentId: 'lower-limb-skeleton',
  view: 'body',
  location: `In the forefoot, forming the ${entry.n}${['st', 'nd', 'rd', 'th', 'th'][entry.n - 1]} ray below the ${entry.digit} and in front of the midfoot.`,
  functions: [
    `Forms the bony axis of the ${entry.digit} and transmits load to the toes`,
    'Contributes to the transverse and longitudinal arches of the foot',
  ],
  description: `${entry.note} It has a base that articulates with the tarsus, a shaft, and a head that forms the metatarsophalangeal joint.`,
  attributes: [
    { label: 'Ray', value: `${entry.n}${['st', 'nd', 'rd', 'th', 'th'][entry.n - 1]} metatarsal, ${entry.digit}` },
    { label: 'Parts', value: 'Base, shaft, head' },
    { label: 'Articulations', value: `Tarsus proximally and the proximal phalanx of the ${entry.digit} distally` },
  ],
  references: [
    { work: 'Terminologia Anatomica', edition: 'FIPAT, 2nd edition' },
    { work: "Gray's Anatomy: The Anatomical Basis of Clinical Practice", edition: '42nd edition' },
  ],
  relations: [{ id: 'lower-limb-skeleton', kind: 'part-of' }],
  parts: [],
}))

export const PHALANGES_FOOT: Structure[] = toes.flatMap((toe) => {
  const rows = toe.bones === 2 ? ['proximal', 'distal'] : ['proximal', 'middle', 'distal']
  return rows.map((row, index) => ({
    id: `${row}-phalanx-${toe.id}`,
    name: `${row[0].toUpperCase()}${row.slice(1)} phalanx of the ${toe.name}`,
    latin: `Phalanx ${row === 'proximal' ? 'proximalis' : row === 'middle' ? 'media' : 'distalis'} ${toe.id === 'big-toe' ? 'hallucis' : ''}`.trim(),
    category: 'bone' as const,
    system: 'skeletal' as const,
    region: 'lower-limb' as const,
    parentId: 'lower-limb-skeleton',
    view: 'body' as const,
    location: `In the ${toe.name}, the ${row} of its ${toe.bones} phalanges.`,
    functions: [
      `Provides the bony lever of the ${row} segment of the ${toe.name}`,
      'Transmits load through the toe during the push-off phase of gait',
    ],
    description: `The ${row} phalanx of the ${toe.name} is a short long bone with a base, shaft and head. Its dorsal surface receives the extensor tendon and its plantar surface the flexor, and the distal phalanx carries the nail and the toe pulp. The phalanges of the big toe are stouter than those of the lesser toes, which reflects its role in push-off.`,
    attributes: [
      { label: 'Toe', value: toe.name },
      { label: 'Position', value: `${index + 1} of ${toe.bones} phalanges` },
      { label: 'Parts', value: 'Base, shaft, head (and a distal tuft on the distal phalanx)' },
    ],
    references: [
      { work: 'Terminologia Anatomica', edition: 'FIPAT, 2nd edition' },
      { work: "Gray's Anatomy: The Anatomical Basis of Clinical Practice", edition: '42nd edition' },
    ],
    relations: [{ id: 'lower-limb-skeleton', kind: 'part-of' as const }],
    parts: [],
  }))
})
