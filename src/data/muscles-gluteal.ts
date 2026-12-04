import type { Structure } from '@/types/anatomy'
import { belly, muscle, tendon } from './muscle-builder'

/**
 * Muscles of the gluteal region and the hip.
 *
 * The superficial gluteals (maximus, medius, minimus) and the short lateral
 * rotators are absent as separate segments in the source dataset, so each is a
 * swept belly. The paths are placed against measured landmarks rather than
 * guessed: the iliac crest at y ≈ 0.056, the posterior gluteal line at
 * z ≈ −0.05, the greater trochanter at (0.125, 0.025, 0.037) and the
 * ischial tuberosity at (0.059, −0.077, −0.055). Piriformis and obturator
 * internus are real segments, so those two records carry no procedural parts.
 */
export const GLUTEAL_MUSCLES: Structure[] = [
  muscle({
    id: 'gluteus-maximus',
    name: 'Gluteus maximus',
    latin: 'Musculus gluteus maximus',
    region: 'pelvis',
    parentId: 'gluteal-muscles',
    location:
      'The most superficial muscle of the buttock, sweeping from the ilium, sacrum and sacrotuberous ligament down and laterally to the iliotibial tract and the gluteal tuberosity of the femur.',
    functions: [
      'Extends and laterally rotates the hip, and is the main extensor when rising from sitting, climbing stairs or running',
      'Stabilises the extended knee and the pelvis through the iliotibial tract, and resists flexion of the hip',
    ],
    description:
      'Gluteus maximus is the largest and heaviest muscle in the body, a coarse quadrilateral sheet that forms the prominence of the buttock. Its upper fibres arise from the posterior gluteal line of the ilium and the thoracolumbar fascia, its middle fibres from the sacrum and coccyx, and its lower fibres from the sacrotuberous ligament. Three-quarters of the muscle insert into the iliotibial tract and one-quarter into the gluteal tuberosity of the femur, which is why it can both extend the hip and steady the knee. It is a phasic extensor in climbing but a tonic postural muscle in standing, and it is largely inactive during level walking.',
    attributes: [
      { label: 'Origin', value: 'Ilium posterior to the posterior gluteal line, the dorsal sacrum and coccyx, the sacrotuberous ligament and the thoracolumbar fascia' },
      { label: 'Insertion', value: 'Three-quarters into the iliotibial tract and one-quarter into the gluteal tuberosity of the femur' },
      { label: 'Action', value: 'Extends and laterally rotates the hip; steadies the knee through the iliotibial tract; resists hip flexion' },
      { label: 'Innervation', value: 'Inferior gluteal nerve, L5–S2' },
      { label: 'Blood supply', value: 'Inferior and superior gluteal arteries, with a contribution from the internal pudendal artery' },
    ],
    facts: [
      'The sciatic nerve emerges from the pelvis below piriformis and lies deep to gluteus maximus, which is why intramuscular injections are given in the superolateral quadrant.',
      'Its lower border forms the upper boundary of the gluteal fold and is a landmark for the gluteal injection site.',
      'A contracture of gluteus maximus, as in a gluteal fibrosis after repeated injections, limits hip flexion and squats.',
    ],
    terminology: [
      { term: 'Gluteal tuberosity', meaning: 'The roughened lateral ridge on the posterior femur where the lower quarter of gluteus maximus inserts.' },
      { term: 'Iliotibial tract', meaning: 'The thickened lateral band of the fascia lata, which receives the insertion of gluteus maximus and tensor fasciae latae.' },
    ],
    relations: [
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'sacrum', kind: 'attaches-to' },
      { id: 'femur', kind: 'attaches-to' },
      { id: 'sciatic-nerve', kind: 'adjacent' },
      { id: 'hip-joint', kind: 'adjacent' },
      { id: 'gluteus-medius', kind: 'functional', note: 'Synergist in maintaining the pelvis level in stance' },
    ],
    parts: [
      ...belly(
        [
          [0.03, 0.05, -0.06],
          [0.06, 0.01, -0.07],
          [0.085, -0.03, -0.062],
          [0.105, -0.06, -0.045],
        ],
        [0.055, 0.038],
        { peak: 0.45, flat: 2.4 },
      ),
      ...belly(
        [
          [0.02, -0.02, -0.05],
          [0.05, -0.05, -0.058],
          [0.08, -0.08, -0.05],
          [0.098, -0.1, -0.03],
        ],
        [0.045, 0.03],
        { peak: 0.4, flat: 2.6 },
      ),
      // The iliotibial expansion, descending from the lower belly.
      tendon(
        [
          [0.098, -0.1, -0.03],
          [0.112, -0.13, -0.022],
          [0.122, -0.17, -0.018],
        ],
        0.016,
      ),
    ],
  }),
  muscle({
    id: 'gluteus-medius',
    name: 'Gluteus medius',
    latin: 'Musculus gluteus medius',
    region: 'pelvis',
    parentId: 'gluteal-muscles',
    location:
      'On the outer surface of the ilium, deep to gluteus maximus above and to the iliotibial tract behind, fanning down to the greater trochanter of the femur.',
    functions: [
      'Abducts the hip and is the main muscle that keeps the pelvis level when standing on one leg',
      'Its anterior fibres medially rotate the hip and its posterior fibres laterally rotate it',
    ],
    description:
      'Gluteus medius is a thick, fan-shaped muscle that arises from the outer surface of the ilium between the anterior and posterior gluteal lines and converges on a flat tendon that inserts on the lateral surface of the greater trochanter. It is the principal abductor of the hip and works throughout the stance phase of gait. Its anterior and posterior parts have opposite rotatory actions, and the muscle is the site of the "gluteal gait" of a positive Trendelenburg sign. The superior gluteal nerve and vessels run between it and gluteus minimus.',
    attributes: [
      { label: 'Origin', value: 'Outer surface of the ilium between the anterior and posterior gluteal lines' },
      { label: 'Insertion', value: 'Lateral surface of the greater trochanter of the femur' },
      { label: 'Action', value: 'Abducts the hip; keeps the pelvis level in single-leg stance; anterior fibres medially rotate and posterior fibres laterally rotate' },
      { label: 'Innervation', value: 'Superior gluteal nerve, L4–S1' },
      { label: 'Blood supply', value: 'Superior gluteal artery and the ascending branch of the lateral circumflex femoral artery' },
    ],
    facts: [
      'When gluteus medius is weak the pelvis drops on the unsupported side in stance, which is the positive Trendelenburg sign.',
      'The muscle is a common site of tendon tears in older women, which present as lateral hip pain that is worse lying on the affected side.',
    ],
    relations: [
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'femur', kind: 'attaches-to' },
      { id: 'gluteus-maximus', kind: 'adjacent' },
      { id: 'gluteus-minimus', kind: 'adjacent' },
      { id: 'hip-joint', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.06, 0.045, -0.03],
          [0.09, 0.03, -0.025],
          [0.115, 0.02, -0.005],
          [0.123, 0.018, 0.015],
        ],
        [0.03, 0.022],
        { peak: 0.4, flat: 2.6 },
      ),
    ],
  }),
  muscle({
    id: 'gluteus-minimus',
    name: 'Gluteus minimus',
    latin: 'Musculus gluteus minimus',
    region: 'pelvis',
    parentId: 'gluteal-muscles',
    location:
      'The smallest and deepest of the gluteal muscles, lying on the outer ilium deep to gluteus medius and inserting on the anterior surface of the greater trochanter.',
    functions: [
      'Abducts the hip and holds the femoral head in the acetabulum',
      'Its anterior fibres medially rotate the thigh and its posterior fibres laterally rotate it',
    ],
    description:
      'Gluteus minimus is a triangular muscle that arises from the outer surface of the ilium between the middle and inferior gluteal lines and inserts on the anterior surface of the greater trochanter. It lies deep to gluteus medius, from which it is separated by the superior gluteal nerve and vessels, and it is the smallest of the three gluteal muscles. It is a steady abductor and a medial rotator of the thigh, and its tendon is a recognised cause of deep lateral hip pain that is often mistaken for trochanteric bursitis.',
    attributes: [
      { label: 'Origin', value: 'Outer surface of the ilium between the middle and inferior gluteal lines' },
      { label: 'Insertion', value: 'Anterior surface of the greater trochanter of the femur' },
      { label: 'Action', value: 'Abducts and medially rotates the hip; steadies the femoral head in the acetabulum' },
      { label: 'Innervation', value: 'Superior gluteal nerve, L4–S1' },
      { label: 'Blood supply', value: 'Superior gluteal artery and the deep branch of the medial circumflex femoral artery' },
    ],
    facts: [
      'Gluteus minimus tears are a common but underdiagnosed cause of lateral hip pain in older adults.',
      'The superior gluteal nerve runs between the minimus and the medius, and is at risk during a direct lateral approach to the hip.',
    ],
    relations: [
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'femur', kind: 'attaches-to' },
      { id: 'gluteus-medius', kind: 'adjacent' },
      { id: 'hip-joint', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.075, 0.035, -0.008],
          [0.09, 0.03, 0.0],
          [0.105, 0.013, 0.03],
          [0.11, 0.006, 0.048],
        ],
        [0.019, 0.015],
        { peak: 0.45, flat: 2.8 },
      ),
    ],
  }),
  muscle({
    id: 'tensor-fasciae-latae',
    name: 'Tensor fasciae latae',
    latin: 'Musculus tensor fasciae latae',
    region: 'pelvis',
    parentId: 'gluteal-muscles',
    location:
      'On the anterolateral hip, from the anterior superior iliac spine and the anterior iliac crest to the iliotibial tract about a third of the way down the thigh.',
    functions: [
      'Flexes and abducts the hip and assists medial rotation',
      'Tenses the iliotibial tract, which steadies the knee in stance',
    ],
    description:
      'Tensor fasciae latae is a small quadrangular muscle enclosed between the two layers of the fascia lata on the anterolateral thigh. It arises from the anterior superior iliac spine and the anterior part of the iliac crest and inserts into the iliotibial tract, which it tenses. Acting with gluteus maximus it stabilises the knee and pelvis in the stance phase, and its contraction is visible as a small bulge below the anterolateral iliac crest. Its compartment has an unyielding fascial floor, which is why it is sometimes a site of exertional compartment syndrome.',
    attributes: [
      { label: 'Origin', value: 'Anterior superior iliac spine and the anterior part of the iliac crest' },
      { label: 'Insertion', value: 'Iliotibial tract, about a third of the way down the lateral thigh' },
      { label: 'Action', value: 'Flexes, abducts and medially rotates the hip; tenses the iliotibial tract' },
      { label: 'Innervation', value: 'Superior gluteal nerve, L4–S1' },
    ],
    facts: [
      'The muscle is enclosed in a separate fascial compartment, which is why it can develop its own exertional compartment syndrome.',
      'In the Ober test for iliotibial band tightness, tensor fasciae latae is the muscle whose flexibility the test assesses.',
    ],
    relations: [
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'femur', kind: 'adjacent' },
      { id: 'iliotibial-tract', kind: 'attaches-to' },
      { id: 'gluteus-maximus', kind: 'functional' },
    ],
    parts: [
      ...belly(
        [
          [0.13, 0.055, 0.035],
          [0.14, 0.03, 0.045],
          [0.148, 0.0, 0.04],
          [0.15, -0.03, 0.03],
        ],
        [0.016, 0.012],
        { peak: 0.4, flat: 2.4 },
      ),
    ],
  }),
  muscle({
    id: 'piriformis',
    name: 'Piriformis',
    latin: 'Musculus piriformis',
    region: 'pelvis',
    parentId: 'gluteal-muscles',
    location:
      'A pear-shaped muscle in the buttock, from the anterior sacrum through the greater sciatic foramen to the superior border of the greater trochanter.',
    functions: [
      'Laterally rotates the extended hip and abducts the flexed hip',
      'Its position makes it the landmark that divides the structures leaving the greater sciatic foramen above and below',
    ],
    description:
      'Piriformis arises from the pelvic surface of the sacrum between the second and fourth sacral foramina and passes out of the pelvis through the greater sciatic foramen to insert on the superior border of the greater trochanter. It is the key landmark of the gluteal region: the superior gluteal nerves and vessels leave the pelvis above it, and the sciatic nerve, inferior gluteal nerve and vessels, posterior cutaneous nerve of the thigh and pudendal nerve leave below it. When it is tight or variant, it can compress the sciatic nerve — piriformis syndrome — which mimics sciatica without a disc lesion.',
    attributes: [
      { label: 'Origin', value: 'Anterior surface of the sacrum between the second and fourth sacral foramina, and the sacrotuberous ligament' },
      { label: 'Insertion', value: 'Superior border of the greater trochanter of the femur' },
      { label: 'Action', value: 'Laterally rotates the extended hip and abducts the flexed hip; steadies the femoral head' },
      { label: 'Innervation', value: 'Branches of the first and second sacral nerves (S1–S2)' },
      { label: 'Relations', value: 'The sciatic nerve usually passes below it; the superior gluteal vessels pass above' },
    ],
    facts: [
      'The sciatic nerve passes below piriformis in about 85% of people and through a split piriformis in most of the rest, which is a risk factor for piriformis syndrome.',
      'Piriformis is an important landmark in the gluteal approach to the hip and in the posterior approach to the sciatic nerve.',
    ],
    relations: [
      { id: 'sacrum', kind: 'attaches-to' },
      { id: 'femur', kind: 'attaches-to' },
      { id: 'sciatic-nerve', kind: 'adjacent' },
      { id: 'hip-joint', kind: 'adjacent' },
    ],
    parts: [],
  }),
  muscle({
    id: 'obturator-internus',
    name: 'Obturator internus',
    latin: 'Musculus obturator internus',
    region: 'pelvis',
    parentId: 'gluteal-muscles',
    location:
      'On the inner surface of the obturator membrane and the surrounding pelvis, turning through the lesser sciatic foramen to the medial surface of the greater trochanter.',
    functions: [
      'Laterally rotates the extended hip and abducts the flexed hip',
      'Stabilises the femoral head in the acetabulum during weight bearing',
    ],
    description:
      'Obturator internus arises from the pelvic surface of the obturator membrane and the surrounding bone, and its fibres converge on a tendon that turns almost a right angle around the ischial spine and through the lesser sciatic foramen to insert on the medial surface of the greater trochanter. The turn is cushioned by a bursa and by the tendon of obturator externus. It is one of the short lateral rotators and it also forms the lateral wall of the ischioanal fossa, which is why a pelvic abscess can track along its fascial plane.',
    attributes: [
      { label: 'Origin', value: 'Pelvic surface of the obturator membrane and the surrounding margin of the obturator foramen' },
      { label: 'Insertion', value: 'Medial surface of the greater trochanter of the femur, above the trochanteric fossa' },
      { label: 'Action', value: 'Laterally rotates the extended hip and abducts the flexed hip' },
      { label: 'Innervation', value: 'Nerve to obturator internus, L5–S2' },
    ],
    facts: [
      'The tendon turns through the lesser sciatic foramen around the ischial spine, where a bursa separates it from the bone.',
      'The muscle forms the lateral wall of the ischioanal fossa, so pus from a pelvic infection can track into the buttock along it.',
    ],
    relations: [
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'femur', kind: 'attaches-to' },
      { id: 'hip-joint', kind: 'adjacent' },
      { id: 'piriformis', kind: 'adjacent' },
    ],
    parts: [],
  }),
]
