import type { Structure } from '@/types/anatomy'
import { belly, muscle, strap, tendon } from './muscle-builder'

/**
 * Muscles of the thigh.
 *
 * The quadriceps is presented as four separate records (rectus femoris, vastus
 * lateralis, vastus medialis, vastus intermedius) rather than as one
 * composite, because each has its own origin, its own line of pull and its own
 * clinical behaviour. `quadriceps-femoris` remains as the compartment group
 * that parents them, so the tree shows the group and the parts, and the group
 * carries no geometry of its own.
 *
 * Every path is placed against measured femoral landmarks: the head at
 * (0.088, −0.049, −0.008), the greater trochanter at (0.125, 0.025, 0.037),
 * the linea aspera at x ≈ 0.11 posteriorly, the adductor tubercle at
 * (0.075, −0.478, −0.009) and the condyles at y ≈ −0.50.
 */
export const THIGH_MUSCLES: Structure[] = [
  muscle({
    id: 'rectus-femoris',
    name: 'Rectus femoris',
    latin: 'Musculus rectus femoris',
    region: 'lower-limb',
    parentId: 'quadriceps-femoris',
    location:
      'The superficial central head of the quadriceps, running straight down the front of the thigh from the anterior inferior iliac spine to the patella.',
    functions: [
      'Extends the knee through the quadriceps tendon',
      'Flexes the hip, because it is the only head of the quadriceps that crosses the hip joint',
    ],
    description:
      'Rectus femoris is the most superficial and most anterior of the four parts of quadriceps femoris. It arises by a straight head from the anterior inferior iliac spine and by a reflected head from the groove above the acetabulum, and descends as a bipennate belly to a tendinous expansion that joins the other three heads above the patella. Because it crosses both the hip and the knee it is the only quadriceps head that flexes the hip, and the only one whose length depends on hip position. It is the muscle most often strained in sprinting and in kicking.',
    attributes: [
      { label: 'Origin', value: 'Straight head from the anterior inferior iliac spine; reflected head from the groove above the acetabular rim' },
      { label: 'Insertion', value: 'Base of the patella through the quadriceps tendon, then the tibial tuberosity through the patellar ligament' },
      { label: 'Action', value: 'Extends the knee and flexes the hip' },
      { label: 'Innervation', value: 'Femoral nerve, L2–L4' },
      { label: 'Blood supply', value: 'Descending branch of the lateral circumflex femoral artery' },
    ],
    facts: [
      'A rectus femoris strain is the classic "kicking muscle" injury, felt at the junction of the muscle and its tendon in the mid-thigh.',
      'Because it crosses the hip, stretching it requires hip extension as well as knee flexion, which is why the prone knee bend is the standard test.',
    ],
    relations: [
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'patella', kind: 'attaches-to' },
      { id: 'tibia', kind: 'attaches-to' },
      { id: 'hip-joint', kind: 'adjacent' },
      { id: 'vastus-intermedius', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.098, 0.02, 0.045],
          [0.104, -0.03, 0.05],
          [0.108, -0.1, 0.045],
          [0.106, -0.17, 0.03],
        ],
        [0.026, 0.02],
        { peak: 0.4, flat: 2.4 },
      ),
      tendon(
        [
          [0.106, -0.17, 0.03],
          [0.1, -0.23, 0.028],
          [0.09, -0.29, 0.026],
        ],
        0.014,
      ),
    ],
  }),
  muscle({
    id: 'vastus-lateralis',
    name: 'Vastus lateralis',
    latin: 'Musculus vastus lateralis',
    region: 'lower-limb',
    parentId: 'quadriceps-femoris',
    location:
      'The largest head of the quadriceps, on the lateral side of the thigh from the greater trochanter and linea aspera to the lateral border of the patella.',
    functions: [
      'Extends the knee',
      'Its oblique lower fibres pull the patella laterally, which is why they are balanced by the vastus medialis obliquus',
    ],
    description:
      'Vastus lateralis is the largest component of quadriceps femoris and forms the lateral bulge of the thigh. It arises from the intertrochanteric line, the greater trochanter, the lateral lip of the linea aspera and the lateral intermuscular septum, and its fibres converge on an aponeurosis that joins the quadriceps tendon. Its lowest fibres run almost horizontally to the lateral border of the patella as the vastus lateralis obliquus, and their pull is one of the factors that determines patellar tracking. It is the standard donor for a vastus lateralis flap in reconstructive surgery.',
    attributes: [
      { label: 'Origin', value: 'Intertrochanteric line, greater trochanter, lateral lip of the linea aspera and the lateral intermuscular septum' },
      { label: 'Insertion', value: 'Lateral border of the patella and the quadriceps tendon, with expansions to the lateral tibial condyle' },
      { label: 'Action', value: 'Extends the knee; its lowest fibres pull the patella laterally' },
      { label: 'Innervation', value: 'Femoral nerve, L2–L4, through branches that enter its deep surface' },
      { label: 'Blood supply', value: 'Descending branch of the lateral circumflex femoral artery, which runs in the interval between it and rectus femoris' },
    ],
    facts: [
      'The descending branch of the lateral circumflex femoral artery runs between rectus femoris and vastus lateralis, which is the plane used to raise the muscle as a flap.',
      'An imbalance between vastus lateralis and vastus medialis obliquus is one mechanism of patellofemoral pain and lateral patellar maltracking.',
    ],
    relations: [
      { id: 'femur', kind: 'attaches-to' },
      { id: 'patella', kind: 'attaches-to' },
      { id: 'tibia', kind: 'attaches-to' },
      { id: 'rectus-femoris', kind: 'adjacent' },
      { id: 'vastus-intermedius', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.118, 0.01, 0.008],
          [0.126, -0.05, 0.012],
          [0.124, -0.13, 0.016],
          [0.112, -0.2, 0.018],
        ],
        [0.032, 0.026],
        { peak: 0.42, flat: 2.4 },
      ),
      tendon(
        [
          [0.112, -0.2, 0.018],
          [0.1, -0.26, 0.022],
          [0.086, -0.31, 0.026],
        ],
        0.016,
      ),
    ],
  }),
  muscle({
    id: 'vastus-medialis',
    name: 'Vastus medialis',
    latin: 'Musculus vastus medialis',
    region: 'lower-limb',
    parentId: 'quadriceps-femoris',
    location:
      'The teardrop-shaped head of the quadriceps on the medial thigh, from the intertrochanteric line and medial linea aspera to the medial border of the patella.',
    functions: [
      'Extends the knee',
      'Its lowest fibres, the vastus medialis obliquus, pull the patella medially and resist lateral maltracking',
    ],
    description:
      'Vastus medialis arises from the lower part of the intertrochanteric line, the medial lip of the linea aspera and the medial intermuscular septum, and forms the rounded medial contour of the lower thigh. Its lowest fibres are nearly horizontal and are described separately as the vastus medialis obliquus; they are the only active medial pull on the patella, which is why they are the target of rehabilitation in patellofemoral pain. The muscle atrophies visibly and early after knee injury or immobilisation, which is why it is the first thing a clinician looks at after a knee effusion.',
    attributes: [
      { label: 'Origin', value: 'Lower part of the intertrochanteric line, medial lip of the linea aspera and the medial intermuscular septum' },
      { label: 'Insertion', value: 'Medial border of the patella and the quadriceps tendon, with an expansion to the medial tibial condyle' },
      { label: 'Action', value: 'Extends the knee; the vastus medialis obliquus pulls the patella medially' },
      { label: 'Innervation', value: 'Femoral nerve, L2–L4' },
      { label: 'Blood supply', value: 'Femoral artery through the descending genicular and muscular branches' },
    ],
    facts: [
      'Vastus medialis atrophies within days of a knee effusion, and its bulk is the earliest visible sign of quadriceps inhibition.',
      'The vastus medialis obliquus is the only muscle that actively pulls the patella medially, which is why it is central to patellofemoral rehabilitation.',
    ],
    terminology: [
      { term: 'Vastus medialis obliquus', meaning: 'The lowest, most horizontally directed fibres of vastus medialis, which attach to the medial patellar border.' },
    ],
    relations: [
      { id: 'femur', kind: 'attaches-to' },
      { id: 'patella', kind: 'attaches-to' },
      { id: 'tibia', kind: 'attaches-to' },
      { id: 'rectus-femoris', kind: 'adjacent' },
      { id: 'vastus-lateralis', kind: 'functional', note: 'Antagonist at the patella' },
    ],
    parts: [
      ...belly(
        [
          [0.086, 0.005, 0.008],
          [0.082, -0.06, 0.014],
          [0.084, -0.14, 0.02],
          [0.09, -0.2, 0.024],
        ],
        [0.028, 0.022],
        { peak: 0.45, flat: 2.4 },
      ),
      // The oblique lower fibres, running almost horizontally to the patella.
      ...strap(
        [
          [0.083, -0.2, 0.024],
          [0.086, -0.24, 0.03],
          [0.088, -0.28, 0.038],
        ],
        [0.022, 0.014],
        3.2,
      ),
    ],
  }),
  muscle({
    id: 'vastus-intermedius',
    name: 'Vastus intermedius',
    latin: 'Musculus vastus intermedius',
    region: 'lower-limb',
    parentId: 'quadriceps-femoris',
    location:
      'Deep to rectus femoris on the front of the femur, from the upper two-thirds of the shaft to the base of the patella.',
    functions: ['Extends the knee', 'Provides the bulk of the extensor force in the mid-range of knee flexion'],
    description:
      'Vastus intermedius lies directly on the anterior and lateral surfaces of the femoral shaft, deep to rectus femoris and between vastus lateralis and vastus medialis. It arises from the upper two-thirds of the anterior and lateral femur and from the lateral intermuscular septum, and its fibres end in an aponeurosis on the deep surface of rectus femoris that joins the quadriceps tendon. Because it is the most deeply placed head it is the least palpable, yet it contributes a large share of the extensor torque, especially in the middle of the range.',
    attributes: [
      { label: 'Origin', value: 'Upper two-thirds of the anterior and lateral surfaces of the femur and the lateral intermuscular septum' },
      { label: 'Insertion', value: 'Base of the patella through the quadriceps tendon, deep to rectus femoris' },
      { label: 'Action', value: 'Extends the knee' },
      { label: 'Innervation', value: 'Femoral nerve, L2–L4' },
    ],
    facts: [
      'Because it lies directly on the femur, vastus intermedius is the layer that is stripped in a subvastus approach to the knee.',
    ],
    relations: [
      { id: 'femur', kind: 'attaches-to' },
      { id: 'patella', kind: 'attaches-to' },
      { id: 'rectus-femoris', kind: 'adjacent' },
      { id: 'vastus-lateralis', kind: 'adjacent' },
      { id: 'vastus-medialis', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.104, 0.0, 0.028],
          [0.106, -0.06, 0.032],
          [0.108, -0.14, 0.03],
          [0.104, -0.21, 0.026],
        ],
        [0.022, 0.018],
        { peak: 0.45, flat: 2.2 },
      ),
    ],
  }),
  muscle({
    id: 'sartorius',
    name: 'Sartorius',
    latin: 'Musculus sartorius',
    region: 'lower-limb',
    parentId: 'thigh-muscles',
    location:
      'The longest muscle in the body, running obliquely across the front of the thigh from the anterior superior iliac spine to the medial side of the tibia.',
    functions: [
      'Flexes, abducts and laterally rotates the hip, and flexes the knee',
      'The combined action is the posture of sitting cross-legged, which is how the muscle earned its name',
    ],
    description:
      'Sartorius is a narrow ribbon of muscle that crosses both the hip and the knee. It arises from the anterior superior iliac spine and passes downward and medially across the front of the thigh, becoming tendinous in its lower third, and inserts on the upper medial surface of the tibia where its tendon expands into the pes anserinus with gracilis and semitendinosus. It is a weak flexor and abductor of the hip and a flexor of the knee, and its long course makes it the muscle that forms the lateral boundary of the femoral triangle.',
    attributes: [
      { label: 'Origin', value: 'Anterior superior iliac spine and the notch below it' },
      { label: 'Insertion', value: 'Upper medial surface of the tibia, as the anterior part of the pes anserinus' },
      { label: 'Action', value: 'Flexes, abducts and laterally rotates the hip; flexes the knee' },
      { label: 'Innervation', value: 'Femoral nerve, L2–L3' },
      { label: 'Relations', value: 'Forms the lateral border of the femoral triangle and crosses the adductor canal superficially' },
    ],
    facts: [
      'Sartorius is the longest muscle in the human body, and it crosses two joints.',
      'Its tendon forms part of the pes anserinus, whose bursa is a common site of medial knee pain.',
    ],
    terminology: [
      { term: 'Pes anserinus', meaning: 'The goose-foot expansion on the medial tibia formed by the tendons of sartorius, gracilis and semitendinosus.' },
    ],
    relations: [
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'femur', kind: 'adjacent' },
      { id: 'tibia', kind: 'attaches-to' },
      { id: 'femoral-artery', kind: 'adjacent', note: 'Runs on its deep surface in the adductor canal' },
    ],
    parts: [
      ...belly(
        [
          [0.128, 0.05, 0.055],
          [0.122, -0.01, 0.07],
          [0.108, -0.1, 0.05],
          [0.09, -0.2, 0.03],
        ],
        [0.013, 0.01],
        { peak: 0.4, flat: 2.2 },
      ),
      tendon(
        [
          [0.09, -0.2, 0.03],
          [0.084, -0.28, 0.026],
          [0.078, -0.36, 0.024],
        ],
        0.009,
      ),
    ],
  }),
  muscle({
    id: 'biceps-femoris',
    name: 'Biceps femoris',
    latin: 'Musculus biceps femoris',
    region: 'lower-limb',
    parentId: 'thigh-muscles',
    location:
      'The lateral hamstring on the back of the thigh, from the ischial tuberosity and the lateral linea aspera to the head of the fibula.',
    functions: [
      'Flexes the knee and laterally rotates the flexed knee',
      'Extends the hip, and is the hamstring most active in sprinting',
    ],
    description:
      'Biceps femoris has two heads that are innervated by different divisions of the sciatic nerve. The long head arises from the ischial tuberosity as part of the common hamstring origin; the short head arises from the lateral lip of the linea aspera and the lateral supracondylar line. Both converge on a tendon that inserts on the head of the fibula, with a small expansion to the lateral tibial condyle. The common fibular nerve runs along its medial border and lies close to the tendon distally, which is why a biceps femoris injury can cause foot drop.',
    attributes: [
      { label: 'Origin', value: 'Long head: ischial tuberosity. Short head: lateral lip of the linea aspera and the lateral supracondylar line' },
      { label: 'Insertion', value: 'Head of the fibula, with a small expansion to the lateral tibial condyle' },
      { label: 'Action', value: 'Flexes the knee, laterally rotates the flexed knee and extends the hip' },
      { label: 'Innervation', value: 'Long head: tibial division of the sciatic nerve (L5–S1). Short head: common fibular division (L5–S2)' },
      { label: 'Blood supply', value: 'Perforating branches of the profunda femoris artery' },
    ],
    facts: [
      'The two heads have different nerve supply, which is an embryological trace of their separate origins.',
      'The common fibular nerve runs along the medial border of the biceps tendon at the fibular head, where it is palpable and vulnerable.',
    ],
    relations: [
      { id: 'femur', kind: 'attaches-to' },
      { id: 'fibula', kind: 'attaches-to' },
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'sciatic-nerve', kind: 'adjacent' },
      { id: 'quadriceps-femoris', kind: 'functional', note: 'Antagonist at the knee' },
    ],
    parts: [
      // Long head: ischial tuberosity down to the fibular head.
      ...belly(
        [
          [0.062, -0.08, -0.05],
          [0.09, -0.16, -0.045],
          [0.106, -0.26, -0.035],
          [0.112, -0.36, -0.03],
        ],
        [0.03, 0.024],
        { peak: 0.4, flat: 2.4 },
      ),
      // Short head, arising lower on the femur.
      ...belly(
        [
          [0.116, -0.23, -0.028],
          [0.116, -0.31, -0.028],
          [0.112, -0.4, -0.026],
        ],
        [0.021, 0.017],
        { peak: 0.4, flat: 2.4 },
      ),
      tendon(
        [
          [0.112, -0.4, -0.026],
          [0.112, -0.44, -0.02],
          [0.112, -0.47, -0.012],
        ],
        0.012,
      ),
    ],
  }),
  muscle({
    id: 'semitendinosus',
    name: 'Semitendinosus',
    latin: 'Musculus semitendinosus',
    region: 'lower-limb',
    parentId: 'thigh-muscles',
    location:
      'The superficial medial hamstring, from the ischial tuberosity to the medial surface of the tibia where it joins the pes anserinus.',
    functions: [
      'Extends the hip and flexes the knee',
      'Medially rotates the flexed knee and steadies the pelvis in stance',
    ],
    description:
      'Semitendinosus shares an origin with the long head of biceps femoris from the ischial tuberosity, and its belly is distinguished by a tendinous intersection about a third of the way down the thigh. Its long, round tendon descends on the medial side of the knee and turns forward to insert on the upper medial tibia as part of the pes anserinus, beneath which lies the anserine bursa. It is a hip extensor and a knee flexor with a medial rotatory action, and its tendon is one of the standard grafts for anterior cruciate ligament reconstruction.',
    attributes: [
      { label: 'Origin', value: 'Ischial tuberosity, with the long head of biceps femoris and semimembranosus' },
      { label: 'Insertion', value: 'Upper medial surface of the tibia as part of the pes anserinus' },
      { label: 'Action', value: 'Extends the hip, flexes the knee and medially rotates the flexed knee' },
      { label: 'Innervation', value: 'Tibial division of the sciatic nerve, L5–S2' },
      { label: 'Blood supply', value: 'Perforating branches of the profunda femoris artery and the inferior gluteal artery' },
    ],
    facts: [
      'The semitendinosus tendon is a common hamstring graft for ACL reconstruction, and its harvest can leave a subtle medial hamstring weakness.',
      'The pes anserinus and its bursa lie on the medial tibia, where friction causes anserine bursitis.',
    ],
    relations: [
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'tibia', kind: 'attaches-to' },
      { id: 'femur', kind: 'adjacent' },
      { id: 'biceps-femoris', kind: 'functional' },
    ],
    parts: [
      ...belly(
        [
          [0.05, -0.08, -0.045],
          [0.062, -0.18, -0.042],
          [0.07, -0.29, -0.038],
          [0.074, -0.4, -0.034],
        ],
        [0.023, 0.019],
        { peak: 0.4, flat: 2.2 },
      ),
      tendon(
        [
          [0.074, -0.4, -0.034],
          [0.072, -0.44, -0.02],
          [0.068, -0.47, -0.004],
        ],
        0.011,
      ),
    ],
  }),
  muscle({
    id: 'semimembranosus',
    name: 'Semimembranosus',
    latin: 'Musculus semimembranosus',
    region: 'lower-limb',
    parentId: 'thigh-muscles',
    location:
      'Deep to semitendinosus on the medial back of the thigh, from the ischial tuberosity to the posterior medial tibial condyle.',
    functions: [
      'Extends the hip and flexes the knee',
      'Medially rotates the flexed knee and retracts the medial meniscus during flexion',
    ],
    description:
      'Semimembranosus arises from the upper lateral part of the ischial tuberosity as a flat tendon that broadens into a membranous aponeurosis on the deep surface of the muscle, which is where its name comes from. It inserts mainly on the posterior part of the medial tibial condyle, sending expansions to the medial meniscus, the popliteal fascia and the oblique popliteal ligament. Because one of its expansions attaches to the medial meniscus, it retracts the meniscus during knee flexion, and its tendon is a guide to the medial side of the popliteal fossa.',
    attributes: [
      { label: 'Origin', value: 'Upper lateral impression on the ischial tuberosity, above the origin of semitendinosus' },
      { label: 'Insertion', value: 'Posterior part of the medial tibial condyle, with expansions to the medial meniscus and the oblique popliteal ligament' },
      { label: 'Action', value: 'Extends the hip, flexes the knee and medially rotates the flexed knee; retracts the medial meniscus' },
      { label: 'Innervation', value: 'Tibial division of the sciatic nerve, L5–S2' },
    ],
    facts: [
      'Its expansion to the medial meniscus is why a medial meniscal tear can be associated with a semimembranosus strain.',
      'The oblique popliteal ligament, a posterior stabiliser of the knee, is largely a continuation of its tendon.',
    ],
    relations: [
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'tibia', kind: 'attaches-to' },
      { id: 'knee-joint', kind: 'adjacent' },
      { id: 'semitendinosus', kind: 'adjacent' },
      { id: 'biceps-femoris', kind: 'functional' },
    ],
    parts: [
      ...belly(
        [
          [0.042, -0.075, -0.05],
          [0.052, -0.17, -0.05],
          [0.06, -0.28, -0.046],
          [0.066, -0.38, -0.04],
        ],
        [0.026, 0.02],
        { peak: 0.42, flat: 2.2 },
      ),
      tendon(
        [
          [0.066, -0.38, -0.04],
          [0.07, -0.43, -0.036],
          [0.076, -0.47, -0.03],
        ],
        0.012,
      ),
    ],
  }),
  muscle({
    id: 'adductor-longus',
    name: 'Adductor longus',
    latin: 'Musculus adductor longus',
    region: 'lower-limb',
    parentId: 'thigh-muscles',
    location:
      'The most anterior of the adductors, from the body of the pubis down and laterally to the middle third of the linea aspera.',
    functions: ['Adducts the thigh', 'Assists flexion and medial rotation of the hip'],
    description:
      'Adductor longus arises by a narrow tendon from the front of the body of the pubis just below the pubic crest, and expands into a triangular belly that inserts on the middle third of the linea aspera. It forms the medial border of the femoral triangle, and its tendon is the structure that is felt to roll under the finger when the adductor stretch is performed. It is the muscle most often strained in athletes who change direction — the "groin strain" — and it is a guide to the deep femoral artery and its perforating branches.',
    attributes: [
      { label: 'Origin', value: 'Front of the body of the pubis, below the pubic crest' },
      { label: 'Insertion', value: 'Middle third of the linea aspera of the femur' },
      { label: 'Action', value: 'Adducts the thigh and assists flexion and medial rotation of the hip' },
      { label: 'Innervation', value: 'Obturator nerve, L2–L3' },
      { label: 'Relations', value: 'Forms the medial border of the femoral triangle and the anterior wall of the adductor canal' },
    ],
    facts: [
      'Adductor longus is the commonest site of an acute groin strain in footballers, typically at the proximal musculotendinous junction.',
      'The femoral triangle is bounded medially by its tendon, laterally by sartorius and above by the inguinal ligament.',
    ],
    relations: [
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'femur', kind: 'attaches-to' },
      { id: 'adductor-magnus', kind: 'adjacent' },
      { id: 'hip-joint', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.038, -0.06, 0.03],
          [0.06, -0.12, 0.02],
          [0.086, -0.2, 0.0],
          [0.104, -0.26, -0.012],
        ],
        [0.022, 0.017],
        { peak: 0.4, flat: 2.4 },
      ),
    ],
  }),
  muscle({
    id: 'adductor-magnus',
    name: 'Adductor magnus',
    latin: 'Musculus adductor magnus',
    region: 'lower-limb',
    parentId: 'thigh-muscles',
    location:
      'The largest and most posterior adductor, filling the medial compartment from the pubis and ischium to the whole length of the linea aspera and the adductor tubercle.',
    functions: [
      'Adducts the thigh powerfully',
      'Its ischiocondylar part extends the hip and is supplied by the tibial division of the sciatic nerve, so it behaves like a hamstring',
    ],
    description:
      'Adductor magnus is a large triangular muscle with two parts that differ in nerve supply. The adductor part arises from the inferior ramus of the pubis and the ramus of the ischium and inserts along the linea aspera and the medial supracondylar line; the ischiocondylar part arises from the ischial tuberosity and inserts on the adductor tubercle, and is supplied by the tibial division of the sciatic nerve like a hamstring. Together they form the adductor hiatus, through which the femoral vessels pass from the adductor canal into the popliteal fossa.',
    attributes: [
      { label: 'Origin', value: 'Adductor part: inferior pubic ramus and ischial ramus. Ischiocondylar part: ischial tuberosity' },
      { label: 'Insertion', value: 'Linea aspera, medial supracondylar line and the adductor tubercle of the femur' },
      { label: 'Action', value: 'Adducts the thigh; the ischiocondylar part also extends the hip' },
      { label: 'Innervation', value: 'Obturator nerve (L2–L4) for the adductor part; tibial division of the sciatic nerve (L4) for the ischiocondylar part' },
      { label: 'Openings', value: 'The adductor hiatus transmits the femoral artery and vein into the popliteal fossa' },
    ],
    facts: [
      'The adductor hiatus is the opening that turns the femoral vessels into the popliteal vessels as they leave the thigh.',
      'The tibial nerve supply to its ischiocondylar part is why that part behaves functionally as a hamstring in electromyography.',
    ],
    relations: [
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'femur', kind: 'attaches-to' },
      { id: 'adductor-longus', kind: 'adjacent' },
      { id: 'knee-joint', kind: 'adjacent' },
      { id: 'femoral-artery', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.044, -0.06, -0.01],
          [0.07, -0.14, -0.02],
          [0.096, -0.24, -0.024],
          [0.1, -0.34, -0.022],
          [0.088, -0.44, -0.016],
        ],
        [0.036, 0.024],
        { peak: 0.45, flat: 2.4 },
      ),
    ],
  }),
  muscle({
    id: 'gracilis',
    name: 'Gracilis',
    latin: 'Musculus gracilis',
    region: 'lower-limb',
    parentId: 'thigh-muscles',
    location:
      'The most superficial muscle on the medial side of the thigh, from the body and inferior ramus of the pubis to the upper medial tibia.',
    functions: [
      'Adducts the thigh and flexes the knee',
      'Medially rotates the flexed knee and assists medial rotation of the hip',
    ],
    description:
      'Gracilis is a long, slender strap that lies along the medial border of the thigh, the only adductor that reaches the tibia. It arises from the body and inferior ramus of the pubis and, like sartorius and semitendinosus, inserts into the pes anserinus on the upper medial tibia. Because it crosses both the hip and the knee it acts on both, and it is the most superficial of the medial compartment muscles. Its tendon is used as a graft in reconstructive surgery, including in the repair of the pelvic floor and in anterior cruciate ligament reconstruction.',
    attributes: [
      { label: 'Origin', value: 'Body and inferior ramus of the pubis, and the adjacent ischial ramus' },
      { label: 'Insertion', value: 'Upper medial surface of the tibia, as the most posterior part of the pes anserinus' },
      { label: 'Action', value: 'Adducts the thigh, flexes the knee, medially rotates the flexed knee and medially rotates the hip' },
      { label: 'Innervation', value: 'Obturator nerve, L2–L3' },
    ],
    facts: [
      'Gracilis is the only adductor that crosses the knee, which is why it is used as a pedicled graft for knee and pelvic reconstruction.',
      'Its tendon lies in the pes anserinus and is separated from the underlying bone by the anserine bursa.',
    ],
    relations: [
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'tibia', kind: 'attaches-to' },
      { id: 'femur', kind: 'adjacent' },
      { id: 'adductor-longus', kind: 'adjacent' },
      { id: 'knee-joint', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.036, -0.06, 0.012],
          [0.05, -0.15, 0.008],
          [0.064, -0.26, 0.0],
          [0.072, -0.37, -0.008],
        ],
        [0.016, 0.012],
        { peak: 0.4, flat: 2.2 },
      ),
      tendon(
        [
          [0.072, -0.37, -0.008],
          [0.076, -0.43, -0.002],
          [0.079, -0.47, 0.004],
        ],
        0.008,
      ),
    ],
  }),
  muscle({
    id: 'pectineus',
    name: 'Pectineus',
    latin: 'Musculus pectineus',
    region: 'lower-limb',
    parentId: 'thigh-muscles',
    location:
      'A flat quadrangular muscle in the floor of the femoral triangle, from the pecten pubis to the pectineal line of the femur.',
    functions: ['Adducts and flexes the hip', 'Medially rotates the thigh'],
    description:
      'Pectineus is a flat, quadrilateral muscle that arises from the pecten pubis and the surface of bone in front of it, and inserts on the pectineal line of the femur between the lesser trochanter and the linea aspera. It lies in the floor of the femoral triangle, deep to the femoral vessels, and it is transitional in nerve supply: it is usually supplied by the femoral nerve but can receive a branch from the obturator nerve, which reflects its position between the anterior and medial compartments. It is a flexor and adductor of the hip and a weak medial rotator.',
    attributes: [
      { label: 'Origin', value: 'Pecten pubis and the surface of bone in front of it' },
      { label: 'Insertion', value: 'Pectineal line of the femur between the lesser trochanter and the linea aspera' },
      { label: 'Action', value: 'Adducts and flexes the hip and medially rotates the thigh' },
      { label: 'Innervation', value: 'Femoral nerve, L2–L3, sometimes with a branch from the obturator nerve' },
    ],
    facts: [
      'Pectineus lies in the floor of the femoral triangle, so it is the muscle exposed when the femoral vessels are retracted.',
      'Its dual innervation is a reminder that the anterior and medial compartments of the thigh are not embryologically separate.',
    ],
    relations: [
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'femur', kind: 'attaches-to' },
      { id: 'femoral-artery', kind: 'adjacent' },
      { id: 'hip-joint', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.06, -0.045, 0.035],
          [0.074, -0.07, 0.02],
          [0.09, -0.1, 0.004],
        ],
        [0.019, 0.014],
        { peak: 0.45, flat: 3.2 },
      ),
    ],
  }),
]
