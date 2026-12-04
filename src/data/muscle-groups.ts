import type { Structure } from '@/types/anatomy'
import { MUSCLE_REFS } from './refs'

/**
 * Muscular compartments and regions.
 *
 * These are grouping records, not muscles with a belly: they hold no geometry
 * and exist so the tree can present the muscular system the way an anatomist
 * describes it — by compartment and by region — instead of as one flat list of
 * sixty bellies. Each child muscle declares the group as its `parentId`, so
 * selection, isolation and the knowledge graph all walk a real hierarchy.
 *
 * The content is deliberately specific. A group is a functional unit with its
 * own actions and its own nerve supply pattern, so it earns a real description
 * rather than a placeholder that says "several muscles".
 */
function group(input: {
  id: string
  name: string
  latin: string
  region: Structure['region']
  location: string
  functions: [string, string, ...string[]]
  description: string
  attributes: { label: string; value: string }[]
  facts?: string[]
  relations?: Structure['relations']
}): Structure {
  return {
    id: input.id,
    name: input.name,
    latin: input.latin,
    category: 'muscle',
    system: 'muscular',
    region: input.region,
    view: 'body',
    location: input.location,
    functions: input.functions,
    description: input.description,
    attributes: input.attributes,
    facts: input.facts,
    references: MUSCLE_REFS,
    relations: input.relations ?? [],
    parts: [],
    mirrored: false,
  }
}

export const MUSCLE_GROUPS: Structure[] = [
  group({
    id: 'abdominal-muscles',
    name: 'Muscles of the abdominal wall',
    latin: 'Musculi abdominis',
    region: 'abdomen',
    location:
      'The muscular envelope of the abdomen, from the xiphoid and lower ribs above to the iliac crest, inguinal ligament and pubis below.',
    functions: [
      'Compress the abdominal viscera and raise intra-abdominal pressure',
      'Flex, rotate and laterally flex the trunk, and stabilise the lumbar spine',
    ],
    description:
      'The abdominal wall is built from four paired muscles on each side: rectus abdominis in front, and the three flat sheets — external oblique, internal oblique and transversus abdominis — wrapped around the flank. Together with the posterior quadratus lumborum they enclose a variable-pressure cavity, and their aponeuroses interlace at the midline to form the linea alba and the rectus sheath. The arrangement is what allows the wall to be both rigid under load and distensible after a meal or in pregnancy.',
    attributes: [
      { label: 'Muscles', value: 'Rectus abdominis, external oblique, internal oblique, transversus abdominis and quadratus lumborum' },
      { label: 'Nerve supply', value: 'Anterior rami of T7–T12 and L1, running in the neurovascular plane between internal oblique and transversus' },
      { label: 'Aponeuroses', value: 'Interlace at the linea alba and split around rectus abdominis to form the rectus sheath' },
      { label: 'Function', value: 'Compression, trunk movement, Valsalva and core stabilisation' },
    ],
    facts: [
      'The neurovascular plane of the abdominal wall lies between internal oblique and transversus abdominis, which is the plane used for a transversus abdominis plane block.',
    ],
    relations: [
      { id: 'rib-cage', kind: 'attaches-to' },
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'diaphragm', kind: 'adjacent' },
    ],
  }),
  group({
    id: 'gluteal-muscles',
    name: 'Gluteal muscles',
    latin: 'Musculi glutei',
    region: 'pelvis',
    location:
      'The buttock and the side of the hip, layered from the large superficial gluteus maximus down to the small deep rotators.',
    functions: [
      'Extend, abduct and laterally rotate the hip',
      'Stabilise the pelvis on the femur during standing and walking',
    ],
    description:
      'The gluteal region is arranged in two layers. Superficially, gluteus maximus extends and laterally rotates the hip and is the main extensor used in rising and climbing, while gluteus medius and minimus abduct the hip and hold the pelvis level in single-leg stance. Deep to them lie the short lateral rotators — piriformis, obturator internus, the gemelli and quadratus femoris — which steady the femoral head in the acetabulum. The superior and inferior gluteal nerves and vessels leave the pelvis through the greater sciatic foramen between these layers.',
    attributes: [
      { label: 'Muscles', value: 'Gluteus maximus, gluteus medius, gluteus minimus, tensor fasciae latae, piriformis and the short lateral rotators' },
      { label: 'Nerve supply', value: 'Superior gluteal nerve (L4–S1) to medius, minimus and tensor fasciae latae; inferior gluteal nerve (L5–S2) to maximus; direct sacral branches to the rotators' },
      { label: 'Landmarks', value: 'Greater trochanter, posterior superior iliac spine and the gluteal fold' },
    ],
    facts: [
      'The safe site for an intramuscular gluteal injection is the superolateral quadrant, above and lateral to a line from the posterior superior iliac spine to the greater trochanter, which avoids the sciatic nerve.',
      'Positive Trendelenburg sign — the pelvis dropping on the unsupported side — indicates gluteus medius weakness.',
    ],
    relations: [
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'femur', kind: 'attaches-to' },
      { id: 'sacrum', kind: 'attaches-to' },
      { id: 'sciatic-nerve', kind: 'adjacent' },
    ],
  }),
  group({
    id: 'thigh-muscles',
    name: 'Muscles of the thigh',
    latin: 'Musculi femoris',
    region: 'lower-limb',
    location:
      'The three compartments of the thigh — anterior, medial and posterior — enclosed by the fascia lata and separated by intermuscular septa.',
    functions: [
      'Extend the knee, flex the hip and adduct the thigh',
      'Flex the knee and extend the hip through the hamstrings',
    ],
    description:
      'The thigh is divided by the fascia lata and its intermuscular septa into three compartments. The anterior compartment holds quadriceps femoris and sartorius, supplied by the femoral nerve, and is the great extensor of the knee. The medial compartment holds the adductors, gracilis, pectineus and obturator externus, supplied mainly by the obturator nerve, and pulls the thigh toward the midline. The posterior compartment holds the hamstrings, supplied by the tibial division of the sciatic nerve, which flex the knee and extend the hip. The compartments are why swelling after a fracture can raise the pressure in one of them and threaten its nerve and vessels.',
    attributes: [
      { label: 'Anterior compartment', value: 'Quadriceps femoris and sartorius; femoral nerve (L2–L4); knee extension and hip flexion' },
      { label: 'Medial compartment', value: 'Adductor longus, brevis and magnus, gracilis, pectineus and obturator externus; obturator nerve (L2–L4); adduction' },
      { label: 'Posterior compartment', value: 'Biceps femoris, semitendinosus and semimembranosus; tibial division of the sciatic nerve (L5–S2); knee flexion and hip extension' },
      { label: 'Fascia', value: 'Fascia lata, thickened laterally as the iliotibial tract and attached to the linea aspera by the intermuscular septa' },
    ],
    facts: [
      'The femoral artery enters the anterior compartment behind the inguinal ligament, which is why a thigh haematoma can tamponade the artery.',
    ],
    relations: [
      { id: 'femur', kind: 'attaches-to' },
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'patella', kind: 'attaches-to' },
      { id: 'tibia', kind: 'attaches-to' },
      { id: 'fibula', kind: 'attaches-to' },
    ],
  }),
  group({
    id: 'quadriceps-femoris',
    name: 'Quadriceps femoris',
    latin: 'Musculus quadriceps femoris',
    region: 'lower-limb',
    location:
      'The front and sides of the thigh, from the anterior inferior iliac spine and the femoral shaft to the patella, where the four heads converge on the common quadriceps tendon.',
    functions: [
      'Extends the knee through the patella and the patellar ligament, and is the main antigravity muscle of standing',
      'Rectus femoris, the only head that crosses the hip, also flexes the hip and swings the limb forward in gait',
    ],
    description:
      'Quadriceps femoris is the great extensor of the knee and is divided into four heads. Rectus femoris arises from the anterior inferior iliac spine and the supra-acetabular groove; vastus lateralis from the greater trochanter and the lateral lip of the linea aspera; vastus medialis from the intertrochanteric line and the medial lip of the linea aspera; and vastus intermedius from the anterior and lateral surfaces of the femoral shaft. All four converge into a common tendon that envelops the patella and continues as the patellar ligament to the tibial tuberosity, with expansions (the medial and lateral patellar retinacula) that blend into the tibial condyles. Because vastus medialis is largest in its lowest part, it is the head that resists lateral displacement of the patella.',
    attributes: [
      { label: 'Heads', value: 'Rectus femoris, vastus lateralis, vastus medialis and vastus intermedius' },
      { label: 'Insertion', value: 'Patella through the quadriceps tendon, then the tibial tuberosity through the patellar ligament' },
      { label: 'Nerve supply', value: 'Femoral nerve, L2–L4, through branches that enter each head separately' },
      { label: 'Blood supply', value: 'Descending branch of the lateral circumflex femoral artery, with perforating branches of the profunda femoris' },
      { label: 'Retinacula', value: 'Medial and lateral patellar retinacula blend into the tibial condyles and steady the patella' },
    ],
    facts: [
      'The extensor mechanism fails most often at the patellar tendon in athletes over 40 and at the quadriceps tendon in older adults.',
      'Rectus femoris is the only head that crosses the hip, so it is the only head whose length changes with hip position.',
    ],
    relations: [
      { id: 'femur', kind: 'attaches-to' },
      { id: 'patella', kind: 'attaches-to' },
      { id: 'tibia', kind: 'attaches-to' },
      { id: 'knee-joint', kind: 'adjacent' },
      { id: 'sartorius', kind: 'functional', note: 'Synergist in hip flexion, antagonist in knee rotation' },
    ],
  }),
  group({
    id: 'leg-muscles',
    name: 'Muscles of the leg',
    latin: 'Musculi cruris',
    region: 'lower-limb',
    location:
      'The three compartments of the leg below the knee, from the tibial plateau and fibular head to the ankle and the foot.',
    functions: [
      'Plantarflex and dorsiflex the ankle',
      'Invert and evert the foot and flex the toes',
    ],
    description:
      'The leg is divided by the tibia, the fibula and the crural fascia into anterior, lateral and posterior compartments. The anterior compartment contains tibialis anterior, extensor hallucis longus and extensor digitorum longus, supplied by the deep fibular nerve, and dorsiflexes the ankle. The lateral compartment holds the two peroneal muscles, supplied by the superficial fibular nerve, which evert the foot. The posterior compartment holds gastrocnemius, soleus, plantaris and the deep flexors, supplied by the tibial nerve, and is the powerful plantarflexor that drives gait. Because the compartments are unyielding, bleeding or swelling within one raises the pressure and can destroy its nerve and muscle.',
    attributes: [
      { label: 'Anterior compartment', value: 'Tibialis anterior, extensor hallucis longus, extensor digitorum longus and fibularis tertius; deep fibular nerve; dorsiflexion' },
      { label: 'Lateral compartment', value: 'Fibularis longus and brevis; superficial fibular nerve; eversion' },
      { label: 'Posterior compartment', value: 'Gastrocnemius, soleus, plantaris, tibialis posterior, flexor digitorum longus and flexor hallucis longus; tibial nerve; plantarflexion and inversion' },
      { label: 'Fascia', value: 'Crural fascia, thickened as the extensor, flexor and fibular retinacula at the ankle' },
    ],
    facts: [
      'The anterior compartment is the commonest site of exertional compartment syndrome, because its fascia is the least distensible.',
      'The soleus and gastrocnemius together form the triceps surae, whose tendon is the calcaneal tendon.',
    ],
    relations: [
      { id: 'tibia', kind: 'attaches-to' },
      { id: 'fibula', kind: 'attaches-to' },
      { id: 'calcaneus', kind: 'attaches-to' },
      { id: 'calcaneal-tendon', kind: 'attaches-to' },
    ],
  }),
  group({
    id: 'forearm-muscles',
    name: 'Muscles of the forearm',
    latin: 'Musculi antebrachii',
    region: 'upper-limb',
    location:
      'The anterior and posterior compartments of the forearm, from the epicondyles of the humerus to the wrist and the digits.',
    functions: [
      'Flex and extend the wrist and the fingers, and pronate and supinate the forearm',
      'Steady the wrist and generate the grip',
    ],
    description:
      'The forearm muscles are arranged in two compartments. The anterior group arises mainly from the medial epicondyle and the anterior radius and ulna, is supplied by the median and ulnar nerves, and flexes the wrist and fingers and pronates the forearm. The posterior group arises from the lateral epicondyle and the posterior radius and ulna, is supplied by the radial nerve through its deep branch, and extends the wrist and fingers and supinates the forearm. The long flexors and extensors send tendons through the carpal tunnel and the extensor compartments, which is why swelling at the wrist compresses the median nerve.',
    attributes: [
      { label: 'Anterior group', value: 'Superficial: pronator teres, flexor carpi radialis, palmaris longus, flexor carpi ulnaris. Deep: flexor digitorum superficialis, flexor pollicis longus, flexor digitorum profundus, pronator quadratus' },
      { label: 'Posterior group', value: 'Brachioradialis, extensor carpi radialis longus and brevis, extensor digitorum, extensor digiti minimi, extensor carpi ulnaris, supinator and the deep extensors' },
      { label: 'Nerve supply', value: 'Median and ulnar nerves anteriorly; radial nerve and its posterior interosseous branch posteriorly' },
      { label: 'Common origins', value: 'Common flexor origin on the medial epicondyle and common extensor origin on the lateral epicondyle' },
    ],
    facts: [
      'The common extensor origin is the site of lateral epicondylitis ("tennis elbow") and the common flexor origin of medial epicondylitis ("golfer\'s elbow").',
      'Palmaris longus is absent in roughly one in seven people, which is why its tendon is a convenient graft when present.',
    ],
    relations: [
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'radius', kind: 'attaches-to' },
      { id: 'ulna', kind: 'attaches-to' },
      { id: 'elbow-joint', kind: 'adjacent' },
      { id: 'median-nerve', kind: 'adjacent' },
    ],
  }),
  group({
    id: 'muscles-of-mastication',
    name: 'Muscles of mastication',
    latin: 'Musculi masticatorii',
    region: 'head',
    location:
      'Four paired muscles on each side of the jaw — masseter, temporalis, medial pterygoid and lateral pterygoid — running from the skull to the mandible around the temporomandibular joint.',
    functions: [
      'Elevate the mandible to bite and clench, and protrude, retract and grind it from side to side',
      'Generate the occlusal force of chewing and hold the mandible against the skull at rest',
    ],
    description:
      'The muscles of mastication are a distinct functional group: unlike the muscles of facial expression they arise and insert on bone, move the mandible rather than the skin, and are supplied by the mandibular division of the trigeminal nerve rather than by the facial nerve. Masseter and temporalis are the elevators and lie on the surface of the ramus and the temporal fossa, while the two pterygoids lie deep to them and produce the side-to-side and protrusive movements that mill food between the molars. Because they cross the temporomandibular joint, their tone and spasm are central to temporomandibular pain and to the limited opening of trismus.',
    attributes: [
      { label: 'Muscles', value: 'Masseter, temporalis, medial pterygoid and lateral pterygoid' },
      { label: 'Nerve supply', value: 'Mandibular division of the trigeminal nerve (V3), with a proprioceptive contribution from the mesencephalic nucleus' },
      { label: 'Attachment', value: 'Arise from the skull and insert on the mandible, unlike the muscles of facial expression, which insert into skin' },
      { label: 'Development', value: 'Derived from the first pharyngeal arch, which is why they share the trigeminal nerve' },
    ],
    facts: [
      'Masseter is the strongest muscle by weight in the body when the force per unit area of the jaw is considered, and it can generate several hundred newtons on the molars.',
      'The lateral pterygoid is the only muscle that depresses and protrudes the mandible, which is why it is the muscle that dislocates the jaw in a wide yawn.',
    ],
    relations: [
      { id: 'mandible', kind: 'attaches-to' },
      { id: 'temporal-bone', kind: 'attaches-to' },
      { id: 'zygomatic-bone', kind: 'attaches-to' },
      { id: 'maxilla', kind: 'attaches-to' },
    ],
  }),
  group({
    id: 'facial-muscles',
    name: 'Muscles of facial expression',
    latin: 'Musculi faciales',
    region: 'head',
    location:
      'In the subcutaneous tissue of the face and scalp, from the galea aponeurotica and the orbital margins to the lips, the nose and the ear.',
    functions: [
      'Move the skin of the face to produce expression',
      'Close the eyes and the mouth and control the opening of the nostril',
    ],
    description:
      'The muscles of facial expression differ from every other skeletal muscle in that they lie in the superficial fascia and insert into skin rather than into bone. They develop from the second pharyngeal arch and are therefore all supplied by the facial nerve, and most of them converge on the orbicularis oris and orbicularis oculi, which act as sphincters. Around the mouth they are arranged in dilator and sphincter groups, around the nose in compressor and dilator groups, and over the scalp as the occipitofrontalis, whose frontal and occipital bellies move the galea. Their tone and symmetry are what a clinician reads when testing the facial nerve.',
    attributes: [
      { label: 'Muscles', value: 'Occipitofrontalis, orbicularis oculi, orbicularis oris, zygomaticus major and minor, levator labii superioris, depressor anguli oris, buccinator, mentalis, nasalis, platysma and auricularis' },
      { label: 'Nerve supply', value: 'Facial nerve (VII) through its temporal, zygomatic, buccal, marginal mandibular and cervical branches' },
      { label: 'Attachment', value: 'Arise from bone or fascia and insert into the skin, unlike the muscles of mastication' },
      { label: 'Development', value: 'Derived from the second pharyngeal arch, which is why they share the facial nerve' },
    ],
    facts: [
      'Because the muscles insert into skin, a facial nerve palsy flattens the nasolabial fold and lets the corner of the mouth droop, while the forehead is spared in an upper-motor-neuron lesion.',
      'Buccinator is pierced by the parotid duct opposite the upper second molar.',
    ],
    relations: [
      { id: 'skull', kind: 'attaches-to' },
      { id: 'mandible', kind: 'attaches-to' },
      { id: 'parotid-gland', kind: 'adjacent' },
    ],
  }),
]
