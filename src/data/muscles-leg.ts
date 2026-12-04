import type { Structure } from '@/types/anatomy'
import { belly, muscle, strap, tendon } from './muscle-builder'

/**
 * Muscles of the leg and the foot.
 *
 * The calf is the clearest test of the approach: a single ellipsoid cannot look
 * like gastrocnemius, because the medial head is larger, descends lower and
 * bulges further than the lateral head, and both narrow into a tendinous
 * aponeurosis that spirals into the calcaneal tendon. Here the two heads are
 * separate bellies with separate paths, and the tendon is drawn to the measured
 * calcaneal tuberosity at (0.076, −0.907, −0.025).
 *
 * Soleus and the deep posterior group are swept; the anterior and lateral
 * compartments are small enough that one swept belly per muscle is honest.
 */
export const LEG_MUSCLES: Structure[] = [
  muscle({
    id: 'gastrocnemius',
    name: 'Gastrocnemius',
    latin: 'Musculus gastrocnemius',
    region: 'lower-limb',
    parentId: 'leg-muscles',
    location:
      'Forms the prominent posterior contour of the calf, with a medial head from above the medial femoral condyle and a lateral head from above the lateral condyle, both joining soleus in the calcaneal tendon.',
    functions: [
      'Plantarflexes the ankle, and with the knee extended it raises the heel in walking and running',
      'Assists flexion of the knee, because it crosses the knee joint',
    ],
    description:
      'Gastrocnemius has two heads that arise from the posterior surfaces of the femoral condyles and from the capsule of the knee joint, the medial head arising higher and extending further distally than the lateral. They unite in the mid-calf and join the soleus aponeurosis to form the calcaneal tendon, which inserts on the posterior calcaneal tuberosity. Because it crosses both the knee and the ankle, it is most effective as a plantarflexor with the knee extended, and it contributes to knee flexion when the foot is free. The short saphenous vein and the sural nerve run between its heads.',
    attributes: [
      { label: 'Origin', value: 'Lateral head: lateral femoral condyle. Medial head: popliteal surface above the medial condyle. Both from the knee capsule' },
      { label: 'Insertion', value: 'Calcaneus through the calcaneal tendon, with soleus' },
      { label: 'Action', value: 'Plantarflexes the ankle and assists flexion of the knee' },
      { label: 'Innervation', value: 'Tibial nerve, S1–S2' },
      { label: 'Blood supply', value: 'Sural branches of the popliteal artery, with contributions from the posterior tibial and fibular arteries' },
    ],
    facts: [
      'The medial head is larger and extends further distally than the lateral, which is why the calf contour is asymmetric.',
      'The sural nerve descends between the two heads, which is why a calf injury can cause lateral foot numbness.',
      'A ruptured medial head of gastrocnemius — "tennis leg" — produces a sudden calf pain with a palpable defect.',
    ],
    terminology: [
      { term: 'Triceps surae', meaning: 'The composite of gastrocnemius and soleus, whose common tendon is the calcaneal tendon.' },
      { term: 'Sural nerve', meaning: 'The sensory nerve of the lateral foot and heel, formed by the union of the medial and lateral sural cutaneous nerves.' },
    ],
    relations: [
      { id: 'femur', kind: 'attaches-to' },
      { id: 'calcaneus', kind: 'attaches-to' },
      { id: 'calcaneal-tendon', kind: 'attaches-to' },
      { id: 'knee-joint', kind: 'adjacent' },
      { id: 'soleus', kind: 'functional', note: 'Forms the triceps surae with it' },
    ],
    parts: [
      // Medial head: larger, longer, bulging further medially.
      ...belly(
        [
          [0.06, -0.5, -0.02],
          [0.062, -0.56, -0.038],
          [0.064, -0.63, -0.042],
          [0.07, -0.7, -0.036],
        ],
        [0.033, 0.028],
        { peak: 0.4, flat: 2.2 },
      ),
      // Lateral head: smaller and slightly higher.
      ...belly(
        [
          [0.098, -0.5, -0.024],
          [0.098, -0.56, -0.038],
          [0.096, -0.63, -0.04],
          [0.092, -0.7, -0.034],
        ],
        [0.025, 0.021],
        { peak: 0.38, flat: 2.2 },
      ),
      // The aponeurosis into the calcaneal tendon.
      ...strap(
        [
          [0.078, -0.7, -0.036],
          [0.078, -0.76, -0.034],
          [0.077, -0.82, -0.03],
          [0.076, -0.88, -0.027],
        ],
        [0.026, 0.011],
        3.8,
      ),
    ],
  }),
  muscle({
    id: 'soleus',
    name: 'Soleus',
    latin: 'Musculus soleus',
    region: 'lower-limb',
    parentId: 'leg-muscles',
    location:
      'A broad flat muscle deep to gastrocnemius, from the head of the fibula, the soleal line of the tibia and the tendinous arch between them to the calcaneal tendon.',
    functions: [
      'Plantarflexes the ankle and is the main postural muscle that holds the body over the foot in standing',
      'Pumps venous blood out of the leg through the deep veins, acting as the "soleal pump"',
    ],
    description:
      'Soleus is a broad, flat bipennate muscle that lies deep to gastrocnemius. It arises from the posterior head and upper third of the fibula, from the soleal line and middle third of the medial border of the tibia, and from a tendinous arch between them that bridges the popliteal vessels and the tibial nerve. Its fibres descend to an aponeurosis on its posterior surface, which joins the gastrocnemius tendon to form the calcaneal tendon. Because it crosses only the ankle it acts in all knee positions, which makes it the principal plantarflexor in standing and the muscle that holds the weight of the body over the foot.',
    attributes: [
      { label: 'Origin', value: 'Posterior head and upper third of the fibula, soleal line and middle third of the medial border of the tibia, and the tendinous arch between them' },
      { label: 'Insertion', value: 'Calcaneus through the calcaneal tendon, with gastrocnemius' },
      { label: 'Action', value: 'Plantarflexes the ankle in all knee positions and acts as a venous pump' },
      { label: 'Innervation', value: 'Tibial nerve, S1–S2' },
      { label: 'Blood supply', value: 'Posterior tibial and fibular arteries' },
    ],
    facts: [
      'Because it crosses only the ankle, soleus is the plantarflexor that works with the knee flexed — the reason a step-up test can isolate it.',
      'The soleal arch is the tendinous bridge over the popliteal vessels and the tibial nerve, and it is a site of entrapment of the tibial nerve.',
      'Its contraction compresses the deep veins of the calf, which is why calf muscle pump failure contributes to venous ulceration.',
    ],
    relations: [
      { id: 'tibia', kind: 'attaches-to' },
      { id: 'fibula', kind: 'attaches-to' },
      { id: 'calcaneus', kind: 'attaches-to' },
      { id: 'calcaneal-tendon', kind: 'attaches-to' },
      { id: 'gastrocnemius', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.082, -0.52, -0.03],
          [0.086, -0.6, -0.036],
          [0.086, -0.68, -0.034],
          [0.082, -0.76, -0.03],
        ],
        [0.03, 0.024],
        { peak: 0.45, flat: 2.6 },
      ),
      ...strap(
        [
          [0.082, -0.76, -0.03],
          [0.079, -0.82, -0.028],
          [0.076, -0.88, -0.026],
        ],
        [0.02, 0.009],
        3.6,
      ),
    ],
  }),
  muscle({
    id: 'tibialis-anterior',
    name: 'Tibialis anterior',
    latin: 'Musculus tibialis anterior',
    region: 'lower-limb',
    parentId: 'leg-muscles',
    location:
      'On the lateral side of the shin, from the lateral condyle and upper lateral tibia to the medial cuneiform and the base of the first metatarsal.',
    functions: [
      'Dorsiflexes the ankle, clearing the foot during the swing phase of gait',
      'Inverts the foot at the subtalar joint and controls the descent of the foot after heel strike',
    ],
    description:
      'Tibialis anterior is the most medial and most superficial muscle of the anterior compartment, and its belly forms the sharp ridge on the lateral side of the shin. It arises from the lateral condyle and the upper half of the lateral surface of the tibia, from the interosseous membrane and from the crural fascia, and its tendon passes beneath the extensor retinaculum to insert on the medial cuneiform and the base of the first metatarsal. It is the main dorsiflexor and invertor of the foot, and its weakness produces a foot drop with a high-stepping gait.',
    attributes: [
      { label: 'Origin', value: 'Lateral condyle and upper half of the lateral surface of the tibia, the interosseous membrane and the crural fascia' },
      { label: 'Insertion', value: 'Medial cuneiform and the base of the first metatarsal, with a slip to the first metatarsophalangeal joint' },
      { label: 'Action', value: 'Dorsiflexes the ankle and inverts the foot' },
      { label: 'Innervation', value: 'Deep fibular nerve, L4–L5' },
      { label: 'Blood supply', value: 'Anterior tibial artery' },
    ],
    facts: [
      'A deep fibular nerve lesion paralyses tibialis anterior and produces a foot drop, which is why the nerve is tested by asking the patient to walk on the heels.',
      'The tendon is palpable at the ankle when the foot is dorsiflexed and inverted, and it is used as a guide to the anterior tibial artery.',
    ],
    relations: [
      { id: 'tibia', kind: 'attaches-to' },
      { id: 'medial-cuneiform', kind: 'attaches-to' },
      { id: 'first-metatarsal', kind: 'attaches-to' },
      { id: 'fibula', kind: 'adjacent' },
      { id: 'extensor-digitorum-longus', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.091, -0.53, 0.004],
          [0.093, -0.6, 0.002],
          [0.091, -0.68, -0.002],
          [0.086, -0.76, -0.004],
        ],
        [0.0145, 0.0105],
        { peak: 0.42, flat: 2.4 },
      ),
      // The tendon is a flat band, not a cord: it has to pass between the tibia
      // and the skin at the ankle, where there is only about 8 mm of room.
      tendon(
        [
          [0.086, -0.76, -0.01],
          [0.078, -0.82, -0.006],
          [0.073, -0.855, 0.014],
          [0.072, -0.88, 0.032],
          [0.078, -0.902, 0.048],
          [0.086, -0.92, 0.07],
          [0.094, -0.932, 0.104],
        ],
        [0.006, 0.0032],
      ),
    ],
  }),
  muscle({
    id: 'extensor-digitorum-longus',
    name: 'Extensor digitorum longus',
    latin: 'Musculus extensor digitorum longus',
    region: 'lower-limb',
    parentId: 'leg-muscles',
    location:
      'In the anterior compartment lateral to tibialis anterior, from the lateral tibial condyle and the fibula to the extensor expansions of the lateral four toes.',
    functions: [
      'Extends the lateral four toes at the metatarsophalangeal and interphalangeal joints',
      'Dorsiflexes the ankle and everts the foot',
    ],
    description:
      'Extensor digitorum longus arises from the lateral condyle of the tibia, the anterior surface of the fibula and the interosseous membrane, and its tendon divides into four slips at the dorsum of the foot, each inserting into an extensor expansion over the lateral four toes. It lies lateral to tibialis anterior and partly under cover of it. Its tendinous slips are crossed by the tendons of extensor digitorum brevis, which is why the two are often confused on examination. It dorsiflexes the ankle and extends the toes, working in the swing phase of gait.',
    attributes: [
      { label: 'Origin', value: 'Lateral condyle of the tibia, anterior surface of the fibula and the interosseous membrane' },
      { label: 'Insertion', value: 'Extensor expansions of the second to fifth toes, through four tendons' },
      { label: 'Action', value: 'Extends the lateral four toes, dorsiflexes the ankle and everts the foot' },
      { label: 'Innervation', value: 'Deep fibular nerve, L5–S1' },
    ],
    facts: [
      'Its four tendons cross the dorsum of the foot beneath the inferior extensor retinaculum, where they can be injured by a tight shoe or a direct blow.',
      'The deep fibular nerve supplies both it and tibialis anterior, so a lesion weakens dorsiflexion and toe extension together.',
    ],
    relations: [
      { id: 'tibia', kind: 'attaches-to' },
      { id: 'fibula', kind: 'attaches-to' },
      { id: 'tibialis-anterior', kind: 'adjacent' },
      { id: 'extensor-hallucis-longus', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.101, -0.53, 0.0],
          [0.105, -0.6, -0.004],
          [0.103, -0.68, -0.006],
          [0.098, -0.76, -0.006],
        ],
        [0.012, 0.009],
        { peak: 0.42, flat: 2.2 },
      ),
      tendon(
        [
          [0.098, -0.76, -0.012],
          [0.094, -0.83, -0.008],
          [0.097, -0.88, 0.008],
        ],
        [0.0055, 0.003],
      ),
    ],
  }),
  muscle({
    id: 'extensor-hallucis-longus',
    name: 'Extensor hallucis longus',
    latin: 'Musculus extensor hallucis longus',
    region: 'lower-limb',
    parentId: 'leg-muscles',
    location:
      'Deep between tibialis anterior and extensor digitorum longus, from the middle of the fibula to the base of the distal phalanx of the great toe.',
    functions: ['Extends the great toe at all its joints', 'Dorsiflexes the ankle and inverts the foot'],
    description:
      'Extensor hallucis longus is a thin muscle that lies deep between tibialis anterior and extensor digitorum longus, arising from the middle half of the medial surface of the fibula and the interosseous membrane. Its tendon emerges between the other two in the lower leg and passes to the base of the distal phalanx of the great toe, with an expansion into the extensor expansion. It is the only muscle that can extend the interphalangeal joint of the great toe, and its function is tested clinically because a loss of great toe extension is an early sign of a deep fibular nerve lesion.',
    attributes: [
      { label: 'Origin', value: 'Middle half of the medial surface of the fibula and the adjacent interosseous membrane' },
      { label: 'Insertion', value: 'Base of the distal phalanx of the great toe, with an expansion into the extensor expansion' },
      { label: 'Action', value: 'Extends the great toe, dorsiflexes the ankle and inverts the foot' },
      { label: 'Innervation', value: 'Deep fibular nerve, L5–S1' },
    ],
    facts: [
      'The tendon is palpable on the dorsum of the foot when the great toe is extended, and it is used as a landmark for the dorsalis pedis artery.',
      'Weakness of great toe extension is an early sign of an L5 radiculopathy as well as of a deep fibular nerve lesion.',
    ],
    relations: [
      { id: 'fibula', kind: 'attaches-to' },
      { id: 'proximal-phalanx-big-toe', kind: 'attaches-to' },
      { id: 'tibialis-anterior', kind: 'adjacent' },
      { id: 'extensor-digitorum-longus', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.099, -0.55, -0.012],
          [0.099, -0.62, -0.014],
          [0.097, -0.7, -0.012],
          [0.093, -0.78, -0.008],
        ],
        [0.01, 0.008],
        { peak: 0.42, flat: 2.2 },
      ),
      tendon(
        [
          [0.093, -0.78, -0.016],
          [0.09, -0.85, -0.012],
          [0.088, -0.898, 0.012],
        ],
        [0.005, 0.003],
      ),
    ],
  }),
  muscle({
    id: 'fibularis-longus',
    name: 'Fibularis longus',
    latin: 'Musculus fibularis longus',
    region: 'lower-limb',
    parentId: 'leg-muscles',
    location:
      'In the lateral compartment, from the head and upper fibula, its tendon passing behind the lateral malleolus and across the sole to the medial cuneiform and first metatarsal.',
    functions: [
      'Everts the foot and plantarflexes the ankle',
      'Supports the lateral longitudinal arch and the transverse arch of the foot',
    ],
    description:
      'Fibularis longus arises from the head and upper two-thirds of the lateral surface of the fibula and from the deep surface of the crural fascia, and its long tendon passes behind the lateral malleolus with fibularis brevis, then turns sharply forward in the groove on the cuboid and crosses the sole to insert on the medial cuneiform and the base of the first metatarsal. It is the strongest evertor of the foot and a plantarflexor, and its tendinous sling under the foot supports the transverse arch. Its tendon is the one that snaps over the lateral malleolus in a subluxating peroneal tendon.',
    attributes: [
      { label: 'Origin', value: 'Head and upper two-thirds of the lateral surface of the fibula and the deep surface of the crural fascia' },
      { label: 'Insertion', value: 'Medial cuneiform and the base of the first metatarsal, after crossing the sole' },
      { label: 'Action', value: 'Everts the foot, plantarflexes the ankle and supports the arches of the foot' },
      { label: 'Innervation', value: 'Superficial fibular nerve, L5–S1' },
    ],
    facts: [
      'Its tendon crosses the sole in a fibrous tunnel, and it is the structure that maintains the transverse arch of the foot.',
      'The superficial fibular nerve supplies it and fibularis brevis, so an inversion injury that stretches the nerve can weaken eversion.',
    ],
    relations: [
      { id: 'fibula', kind: 'attaches-to' },
      { id: 'medial-cuneiform', kind: 'attaches-to' },
      { id: 'first-metatarsal', kind: 'attaches-to' },
      { id: 'fibularis-brevis', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.11, -0.54, -0.03],
          [0.112, -0.6, -0.032],
          [0.11, -0.68, -0.032],
          [0.106, -0.76, -0.028],
        ],
        [0.012, 0.009],
        { peak: 0.4, flat: 2.2 },
      ),
      tendon(
        [
          [0.106, -0.76, -0.034],
          [0.102, -0.84, -0.036],
          [0.104, -0.895, -0.022],
        ],
        [0.0055, 0.003],
      ),
    ],
  }),
  muscle({
    id: 'fibularis-brevis',
    name: 'Fibularis brevis',
    latin: 'Musculus fibularis brevis',
    region: 'lower-limb',
    parentId: 'leg-muscles',
    location:
      'Deep to fibularis longus in the lateral compartment, from the lower lateral fibula to the tuberosity at the base of the fifth metatarsal.',
    functions: ['Everts the foot and plantarflexes the ankle', 'Resists inversion of the foot during the stance phase'],
    description:
      'Fibularis brevis lies deep to fibularis longus in the lateral compartment, arising from the lower two-thirds of the lateral surface of the fibula. Its tendon passes behind the lateral malleolus, in front of the longus tendon, and inserts on the tuberosity at the base of the fifth metatarsal. It is a shorter, more direct evertor than the longus and it acts throughout the stance phase to resist inversion. Its insertion is the site of a traction avulsion fracture of the fifth metatarsal base after an inversion injury, and its tendon is the one most often split longitudinally by a peroneal tendon tear.',
    attributes: [
      { label: 'Origin', value: 'Lower two-thirds of the lateral surface of the fibula' },
      { label: 'Insertion', value: 'Tuberosity at the base of the fifth metatarsal' },
      { label: 'Action', value: 'Everts the foot and plantarflexes the ankle' },
      { label: 'Innervation', value: 'Superficial fibular nerve, L5–S1' },
    ],
    facts: [
      'An avulsion of its insertion produces a fracture of the base of the fifth metatarsal, distinct from a Jones fracture a little more proximally.',
      'It is the more commonly torn of the two peroneal tendons in a peroneal tendon split.',
    ],
    relations: [
      { id: 'fibula', kind: 'attaches-to' },
      { id: 'fifth-metatarsal', kind: 'attaches-to' },
      { id: 'fibularis-longus', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.11, -0.6, -0.03],
          [0.11, -0.66, -0.032],
          [0.107, -0.72, -0.03],
          [0.104, -0.77, -0.026],
        ],
        [0.0095, 0.0075],
        { peak: 0.42, flat: 2.2 },
      ),
      tendon(
        [
          [0.104, -0.77, -0.026],
          [0.1, -0.84, -0.028],
          [0.098, -0.865, -0.03],
          [0.098, -0.89, -0.024],
          [0.102, -0.905, -0.004],
          [0.11, -0.915, 0.018],
        ],
        [0.0045, 0.0025],
      ),
    ],
  }),
  muscle({
    id: 'tibialis-posterior',
    name: 'Tibialis posterior',
    latin: 'Musculus tibialis posterior',
    region: 'lower-limb',
    parentId: 'leg-muscles',
    location:
      'The deepest muscle of the posterior compartment, from the posterior tibia and fibula and the interosseous membrane to the navicular and the tarsal bones.',
    functions: [
      'Inverts the foot and plantarflexes the ankle',
      'Maintains the medial longitudinal arch and locks the midfoot during the push-off phase of gait',
    ],
    description:
      'Tibialis posterior lies deepest in the posterior compartment, between the tibia and the fibula, and arises from the posterior surfaces of both bones and the interosseous membrane. Its tendon passes behind the medial malleolus in the tarsal tunnel, where it is the most anterior structure, and inserts mainly on the navicular tuberosity with slips to the other tarsal bones. It is the main invertor of the foot and the principal dynamic support of the medial arch, and its dysfunction is the commonest cause of an acquired flatfoot in adults.',
    attributes: [
      { label: 'Origin', value: 'Posterior surface of the tibia below the soleal line, the medial surface of the fibula and the interosseous membrane' },
      { label: 'Insertion', value: 'Navicular tuberosity, with slips to the medial cuneiform, cuboid and the sustentaculum tali' },
      { label: 'Action', value: 'Inverts the foot, plantarflexes the ankle and supports the medial longitudinal arch' },
      { label: 'Innervation', value: 'Tibial nerve, L4–L5' },
      { label: 'Relations', value: 'Its tendon is the most anterior structure in the tarsal tunnel, with the posterior tibial artery and tibial nerve behind it' },
    ],
    facts: [
      'Tibialis posterior dysfunction is the commonest cause of an acquired adult flatfoot, presenting as a painful collapse of the medial arch.',
      'Because it lies in the tarsal tunnel, tenosynovitis of its tendon can compress the tibial nerve and mimic tarsal tunnel syndrome.',
    ],
    relations: [
      { id: 'tibia', kind: 'attaches-to' },
      { id: 'fibula', kind: 'attaches-to' },
      { id: 'navicular', kind: 'attaches-to' },
      { id: 'soleus', kind: 'adjacent' },
      { id: 'flexor-digitorum-longus', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.09, -0.54, -0.016],
          [0.092, -0.62, -0.018],
          [0.09, -0.7, -0.016],
          [0.088, -0.78, -0.014],
        ],
        [0.016, 0.012],
        { peak: 0.42, flat: 2.4 },
      ),
      tendon(
        [
          [0.088, -0.78, -0.014],
          [0.086, -0.84, -0.004],
          [0.084, -0.89, 0.01],
        ],
        0.008,
      ),
    ],
  }),
  muscle({
    id: 'flexor-digitorum-longus',
    name: 'Flexor digitorum longus',
    latin: 'Musculus flexor digitorum longus',
    region: 'lower-limb',
    parentId: 'leg-muscles',
    location:
      'On the posterior tibia, from the middle third of its posterior surface to the distal phalanges of the lateral four toes.',
    functions: ['Flexes the distal interphalangeal joints of the lateral four toes', 'Flexes the proximal joints of the toes and plantarflexes the ankle'],
    description:
      'Flexor digitorum longus arises from the posterior surface of the tibia below the soleal line and from the fascia covering tibialis posterior, and its tendon passes behind the medial malleolus in the tarsal tunnel and then across the sole. In the sole it divides into four slips that insert on the distal phalanges of the lateral four toes, each slip passing through a split in the tendon of flexor digitorum brevis. It is the deep flexor of the toes, essential for gripping the ground in walking, and its tendon is one of the structures at risk in a tarsal tunnel release.',
    attributes: [
      { label: 'Origin', value: 'Posterior surface of the tibia below the soleal line, and the fascia over tibialis posterior' },
      { label: 'Insertion', value: 'Bases of the distal phalanges of the lateral four toes' },
      { label: 'Action', value: 'Flexes the distal and proximal interphalangeal joints of the lateral four toes and plantarflexes the ankle' },
      { label: 'Innervation', value: 'Tibial nerve, S2–S3' },
    ],
    facts: [
      'Its tendons pass through the split tendons of flexor digitorum brevis in the sole, the classic "tendon through tendon" arrangement.',
      'It is one of the four structures in the tarsal tunnel, together with tibialis posterior, the posterior tibial artery and the tibial nerve.',
    ],
    relations: [
      { id: 'tibia', kind: 'attaches-to' },
      { id: 'distal-phalanx-second-toe', kind: 'attaches-to' },
      { id: 'tibialis-posterior', kind: 'adjacent' },
      { id: 'flexor-hallucis-longus', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.078, -0.56, -0.012],
          [0.078, -0.64, -0.014],
          [0.076, -0.72, -0.012],
          [0.074, -0.79, -0.008],
        ],
        [0.013, 0.011],
        { peak: 0.42, flat: 2.2 },
      ),
      tendon(
        [
          [0.074, -0.79, -0.008],
          [0.076, -0.86, 0.004],
          [0.082, -0.92, 0.02],
        ],
        0.007,
      ),
    ],
  }),
  muscle({
    id: 'flexor-hallucis-longus',
    name: 'Flexor hallucis longus',
    latin: 'Musculus flexor hallucis longus',
    region: 'lower-limb',
    parentId: 'leg-muscles',
    location:
      'On the posterior fibula, from its lower two-thirds to the base of the distal phalanx of the great toe.',
    functions: [
      'Flexes the great toe at all its joints, which is the final push-off of gait',
      'Plantarflexes the ankle and supports the medial longitudinal arch',
    ],
    description:
      'Flexor hallucis longus arises from the lower two-thirds of the posterior surface of the fibula and the interosseous membrane, and its thick tendon runs behind the medial malleolus in a groove on the talus, then beneath the sustentaculum tali and along the sole to insert on the base of the distal phalanx of the great toe. It is the most powerful flexor of the great toe and the muscle that drives the final push-off in walking and running. Its tendon is the one that can be injured in dancers — "dancer\'s tendinitis" — and it crosses the ankle joint posterior to the flexor retinaculum.',
    attributes: [
      { label: 'Origin', value: 'Lower two-thirds of the posterior surface of the fibula and the adjacent interosseous membrane' },
      { label: 'Insertion', value: 'Base of the distal phalanx of the great toe' },
      { label: 'Action', value: 'Flexes the great toe, plantarflexes the ankle and supports the medial arch' },
      { label: 'Innervation', value: 'Tibial nerve, S2–S3' },
    ],
    facts: [
      'Its tendon runs in a groove between the talar tubercles, and a prominent os trigonum or a tight tunnel there produces posterior ankle impingement in dancers.',
      'It is the strongest flexor of the great toe and the muscle that provides the final thrust in the stance phase of gait.',
    ],
    relations: [
      { id: 'fibula', kind: 'attaches-to' },
      { id: 'distal-phalanx-big-toe', kind: 'attaches-to' },
      { id: 'tibia', kind: 'adjacent' },
      { id: 'flexor-digitorum-longus', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.1, -0.56, -0.044],
          [0.101, -0.62, -0.044],
          [0.1, -0.7, -0.042],
          [0.098, -0.77, -0.038],
        ],
        [0.013, 0.010],
        { peak: 0.42, flat: 2.2 },
      ),
      // The tendon crosses the ankle behind the medial malleolus, in the narrow
      // gap between the tibia and the skin, hence the flat section.
      tendon(
        [
          [0.098, -0.77, -0.038],
          [0.082, -0.84, -0.038],
          [0.066, -0.876, -0.032],
          [0.062, -0.898, -0.04],
          [0.068, -0.916, -0.032],
          [0.082, -0.928, -0.008],
          [0.098, -0.936, 0.058],
          [0.112, -0.938, 0.106],
        ],
        [0.0055, 0.0035],
      ),
    ],
  }),
  muscle({
    id: 'popliteus',
    name: 'Popliteus',
    latin: 'Musculus popliteus',
    region: 'lower-limb',
    parentId: 'leg-muscles',
    location:
      'In the floor of the popliteal fossa, from the lateral femoral condyle and lateral meniscus down and medially to the posterior tibia above the soleal line.',
    functions: [
      'Unlocks the fully extended knee by laterally rotating the femur on the tibia, the first movement of flexion',
      'Retracts the lateral meniscus during flexion and stabilises the posterior knee',
    ],
    description:
      'Popliteus is a thin triangular muscle that forms the floor of the popliteal fossa. Its tendon arises within the knee joint from the lateral femoral condyle, passes deep to the lateral collateral ligament, and receives a slip from the lateral meniscus before the muscle belly expands and inserts on the posterior surface of the tibia above the soleal line. It is the only muscle that arises from within the capsule of the knee, and its action is the "unlocking" of the screw-home mechanism, which is why a torn popliteus presents with difficulty initiating flexion.',
    attributes: [
      { label: 'Origin', value: 'Lateral femoral condyle, within the knee capsule, with a slip from the lateral meniscus' },
      { label: 'Insertion', value: 'Posterior surface of the tibia above the soleal line' },
      { label: 'Action', value: 'Unlocks the extended knee, retracts the lateral meniscus and stabilises the posterior knee' },
      { label: 'Innervation', value: 'Tibial nerve, L4–S1' },
    ],
    facts: [
      'Popliteus is the only muscle that arises from within the capsule of the knee joint, and it is the muscle that initiates flexion from full extension.',
      'Its tendon is attached to the lateral meniscus, which is why a lateral meniscal tear can involve the popliteus tendon.',
    ],
    relations: [
      { id: 'femur', kind: 'attaches-to' },
      { id: 'tibia', kind: 'attaches-to' },
      { id: 'knee-joint', kind: 'adjacent' },
      { id: 'soleus', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.1, -0.48, -0.044],
          [0.092, -0.51, -0.04],
          [0.08, -0.54, -0.03],
        ],
        [0.017, 0.012],
        { peak: 0.45, flat: 3 },
      ),
    ],
  }),
  muscle({
    id: 'plantaris',
    name: 'Plantaris',
    latin: 'Musculus plantaris',
    region: 'lower-limb',
    parentId: 'leg-muscles',
    location:
      'A small muscle with a long thin tendon, from the lateral supracondylar line of the femur to the calcaneus or the deep fascia of the calf.',
    functions: [
      'Weakly assists plantarflexion of the ankle and flexion of the knee',
      'Its long tendon may serve as a proprioceptive organ reporting calf tension',
    ],
    description:
      'Plantaris has a small fusiform belly that arises from the lower part of the lateral supracondylar line of the femur and the oblique popliteal ligament, and a very long, thin tendon that descends between gastrocnemius and soleus to insert on the calcaneus beside the calcaneal tendon, or into the deep fascia of the leg. It is vestigial in humans and is absent in a small minority. Its tendon is often mistaken for the lateral head of gastrocnemius on imaging, and a "plantaris rupture" is a common cause of sudden calf pain.',
    attributes: [
      { label: 'Origin', value: 'Lower part of the lateral supracondylar line of the femur and the oblique popliteal ligament' },
      { label: 'Insertion', value: 'Posterior calcaneus, medial to the calcaneal tendon, or into the deep fascia of the leg' },
      { label: 'Action', value: 'Weak plantarflexion of the ankle and flexion of the knee' },
      { label: 'Innervation', value: 'Tibial nerve, S1–S2' },
    ],
    facts: [
      'Plantaris is vestigial and absent in a minority of people; its long tendon is frequently mistaken for a nerve on MRI.',
      'A plantaris rupture produces a sudden calf pain that is often confused with a deep vein thrombosis.',
    ],
    relations: [
      { id: 'femur', kind: 'attaches-to' },
      { id: 'calcaneus', kind: 'attaches-to' },
      { id: 'gastrocnemius', kind: 'adjacent' },
      { id: 'soleus', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.104, -0.48, -0.04],
          [0.104, -0.5, -0.042],
          [0.102, -0.53, -0.038],
        ],
        [0.009, 0.008],
        { peak: 0.45, flat: 2 },
      ),
      tendon(
        [
          [0.102, -0.53, -0.038],
          [0.096, -0.66, -0.03],
          [0.086, -0.82, -0.026],
          [0.078, -0.89, -0.024],
        ],
        0.004,
      ),
    ],
  }),
]
