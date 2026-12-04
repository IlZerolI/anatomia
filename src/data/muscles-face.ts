import type { Structure } from '@/types/anatomy'
import { belly, muscle, strap, tendon } from './muscle-builder'

/**
 * Muscles of the head: mastication and facial expression.
 *
 * These are the hardest muscles to place honestly, because they are flat, thin
 * and wrapped onto curved bone and skin. Each path here was measured against the
 * real segmented skull rather than guessed: the mandible body and ramus, the
 * zygomatic bone and arch, the frontal bone and the maxilla supply the bony
 * attachments, and the anterior skin surface supplies the cutaneous insertions.
 * All coordinates are procedural-frame metres (subtract PROCEDURAL_OFFSET from
 * body space), and every record is authored on the subject's left only, so the
 * renderer mirrors it.
 *
 * The muscles of mastication are first-arch, trigeminal muscles that move the
 * mandible; the muscles of expression are second-arch, facial-nerve muscles that
 * insert into skin. That developmental split is why they are two groups in the
 * tree and not one list of "face muscles".
 */
export const FACE_MUSCLES: Structure[] = [
  // ---------------------------------------------------------------- mastication
  muscle({
    id: 'masseter',
    name: 'Masseter',
    latin: 'Musculus masseter',
    region: 'head',
    parentId: 'muscles-of-mastication',
    location:
      'On the side of the jaw, from the zygomatic arch down to the angle and lower ramus of the mandible, forming the palpable mass in the cheek during clenching.',
    functions: [
      'Elevates the mandible to close the jaw and crush food between the molars',
      'Its superficial fibres protrude the mandible, and together with the medial pterygoid it slings the angle of the jaw',
    ],
    description:
      'Masseter is a thick quadrilateral muscle in two layers. The superficial layer arises from the anterior two-thirds of the lower border of the zygomatic arch and runs downward and backward to the angle and lower half of the lateral ramus of the mandible; the deep layer arises from the posterior third of the arch and inserts higher on the ramus. It is the most powerful elevator of the mandible and the most superficial of the four muscles of mastication, lying directly under the skin and parotid fascia, with the parotid duct crossing its anterior border. Its bulk is what a clinician palpates to assess clenching force and jaw symmetry.',
    attributes: [
      { label: 'Origin', value: 'Superficial layer: anterior two-thirds of the lower border of the zygomatic arch. Deep layer: posterior third of the arch' },
      { label: 'Insertion', value: 'Lateral surface of the ramus and angle of the mandible, the deep fibres inserting higher than the superficial' },
      { label: 'Action', value: 'Elevates the mandible and, through the superficial fibres, protrudes it; the deep fibres retract' },
      { label: 'Innervation', value: 'Masseteric nerve from the mandibular division of the trigeminal nerve (V3)' },
      { label: 'Blood supply', value: 'Masseteric branch of the maxillary artery and the transverse facial artery' },
    ],
    facts: [
      'Masseter generates the largest force per unit area of any muscle in the body, several hundred newtons on the molars, which is why the mandible can crack a nut.',
      'The parotid duct crosses the anterior border of masseter and turns inward at its middle to pierce buccinator opposite the upper second molar.',
      'Masseteric hypertrophy from bruxism widens the lower face and is one of the few muscle enlargements treated with botulinum toxin.',
    ],
    terminology: [
      { term: 'Masseteric notch', meaning: 'The notch on the lower border of the zygomatic arch where the masseteric nerve and vessels enter the muscle.' },
    ],
    relations: [
      { id: 'zygomatic-bone', kind: 'attaches-to' },
      { id: 'mandible', kind: 'attaches-to' },
      { id: 'temporalis', kind: 'functional', note: 'Synergist in elevation of the mandible' },
      { id: 'medial-pterygoid', kind: 'functional', note: 'Forms a sling with masseter around the angle of the jaw' },
      { id: 'parotid-gland', kind: 'adjacent', note: 'Lies on the deep surface of the parotid fascia and is crossed by the parotid duct' },
    ],
    parts: [
      // Superficial layer: zygomatic arch -> angle and lower ramus.
      ...belly(
        [
          [0.050, 0.660, 0.052],
          [0.055, 0.645, 0.042],
          [0.057, 0.625, 0.028],
          [0.052, 0.607, 0.018],
        ],
        [0.013, 0.005],
        { peak: 0.42, flat: 4.6 },
      ),
      // Deep layer: posterior arch -> mid ramus, tucked behind the superficial.
      ...belly(
        [
          [0.055, 0.652, 0.020],
          [0.054, 0.640, 0.012],
          [0.051, 0.620, 0.006],
        ],
        [0.011, 0.004],
        { peak: 0.45, flat: 4 },
      ),
    ],
  }),
  muscle({
    id: 'temporalis',
    name: 'Temporalis',
    latin: 'Musculus temporalis',
    region: 'head',
    parentId: 'muscles-of-mastication',
    location:
      'Fans across the temporal fossa of the side of the skull, from the temporal line down through the zygomatic arch to the coronoid process of the mandible.',
    functions: [
      'Elevates the mandible, with the anterior fibres acting as the main vertical elevator and the posterior fibres retracting a protruded jaw',
      'Maintains the resting posture of the mandible and steadies it against the skull',
    ],
    description:
      'Temporalis is a large, fan-shaped muscle that fills the temporal fossa. Its fibres arise from the whole of the temporal fossa and the deep surface of the temporal fascia, converge downward behind the zygomatic arch, and pass into a strong tendon that inserts on the coronoid process and the anterior border of the ramus of the mandible. The anterior vertical fibres are powerful elevators, while the posterior nearly horizontal fibres retract the mandible. Because it lies against the skull under the temporal fascia, its wasting produces a visible hollow above the ear, and it is a common source of referred headache.',
    attributes: [
      { label: 'Origin', value: 'Temporal fossa and the deep surface of the temporal fascia, from the inferior temporal line to the infratemporal crest' },
      { label: 'Insertion', value: 'Apex and anterior border of the coronoid process, and the anterior border of the ramus of the mandible' },
      { label: 'Action', value: 'Elevates the mandible; the posterior fibres retract it; it assists side-to-side grinding with the pterygoids' },
      { label: 'Innervation', value: 'Deep temporal branches of the mandibular division of the trigeminal nerve (V3)' },
      { label: 'Fascia', value: 'Covered by the tough temporal fascia, which is continuous below with the masseteric fascia' },
    ],
    facts: [
      'The temporal fascia is the strongest fascia in the head and is used as a graft in tympanoplasty and in reconstructing the orbital floor.',
      'Temporalis myofascial pain refers to the temple, the teeth and the eyebrow, which is why it is examined in every patient with headache and jaw clenching.',
      'Because the tendon passes deep to the zygomatic arch, a depressed arch fracture can trap the coronoid process and prevent opening of the mouth.',
    ],
    terminology: [
      { term: 'Temporal fossa', meaning: 'The shallow depression on the lateral skull bounded by the temporal lines above and the infratemporal crest below.' },
      { term: 'Coronoid process', meaning: 'The anterior projection of the ramus of the mandible into which temporalis inserts.' },
    ],
    relations: [
      { id: 'temporal-bone', kind: 'attaches-to' },
      { id: 'parietal-bone', kind: 'attaches-to' },
      { id: 'sphenoid-bone', kind: 'attaches-to' },
      { id: 'mandible', kind: 'attaches-to' },
      { id: 'masseter', kind: 'functional', note: 'Synergist in elevation' },
    ],
    parts: [
      // Anterior vertical fibres: temporal fossa -> coronoid process.
      ...belly(
        [
          [0.058, 0.702, 0.030],
          [0.058, 0.682, 0.036],
          [0.054, 0.660, 0.034],
          [0.048, 0.642, 0.024],
        ],
        [0.022, 0.005],
        { peak: 0.45, flat: 5 },
      ),
      // Posterior fibres sweeping forward and down behind the arch.
      ...belly(
        [
          [0.050, 0.700, -0.030],
          [0.056, 0.678, -0.010],
          [0.055, 0.658, 0.008],
          [0.050, 0.640, 0.016],
        ],
        [0.018, 0.005],
        { peak: 0.5, flat: 4.6 },
      ),
      // The tendon through the zygomatic arch to the coronoid process.
      tendon(
        [
          [0.048, 0.642, 0.024],
          [0.046, 0.634, 0.016],
          [0.044, 0.628, 0.010],
        ],
        0.006,
      ),
    ],
  }),
  muscle({
    id: 'medial-pterygoid',
    name: 'Medial pterygoid',
    latin: 'Musculus pterygoideus medialis',
    region: 'head',
    parentId: 'muscles-of-mastication',
    location:
      'Deep to the mandible on the medial side of the ramus, from the pterygoid fossa of the sphenoid down and back to the medial surface of the angle of the jaw.',
    functions: [
      'Elevates the mandible and, with masseter, forms a sling that pulls the angle upward and inward',
      'Protrudes the mandible and, acting alone, deviates it to the opposite side during grinding',
    ],
    description:
      'Medial pterygoid mirrors masseter on the inner side of the mandible. Its main head arises from the medial surface of the lateral pterygoid plate and the pterygoid fossa of the sphenoid, and a small superficial head from the pyramidal process of the palatine bone and the maxillary tuberosity; the two heads clasp the lower head of the lateral pterygoid. The fibres run downward and backward and insert on the medial surface of the ramus and angle of the mandible, so the muscle is the medial wall of the pterygomandibular space through which a dental needle passes. Together with masseter it produces a pure hinge closure.',
    attributes: [
      { label: 'Origin', value: 'Medial surface of the lateral pterygoid plate and the pterygoid fossa of the sphenoid; superficial head from the palatine bone and maxillary tuberosity' },
      { label: 'Insertion', value: 'Medial surface of the ramus and the angle of the mandible, in a rough area called the pterygoid tuberosity' },
      { label: 'Action', value: 'Elevates and protrudes the mandible; acting alone it deviates the jaw to the opposite side' },
      { label: 'Innervation', value: 'Nerve to medial pterygoid from the mandibular division of the trigeminal nerve (V3)' },
      { label: 'Relations', value: 'Forms the medial wall of the pterygomandibular space and lies close to the lingual nerve and the inferior alveolar vessels' },
    ],
    facts: [
      'The inferior alveolar nerve and lingual nerve lie immediately lateral to medial pterygoid, which is why a misplaced inferior alveolar block can inject the muscle and produce trismus.',
      'Medial pterygoid shares its nerve supply and its line of pull with masseter, so the two are described as a single functional sling.',
    ],
    terminology: [
      { term: 'Pterygomandibular space', meaning: 'The tissue space between medial pterygoid and the medial surface of the mandible, entered in an inferior alveolar nerve block.' },
    ],
    relations: [
      { id: 'sphenoid-bone', kind: 'attaches-to' },
      { id: 'palatine-bone', kind: 'attaches-to' },
      { id: 'maxilla', kind: 'attaches-to' },
      { id: 'mandible', kind: 'attaches-to' },
      { id: 'lateral-pterygoid', kind: 'adjacent' },
      { id: 'masseter', kind: 'functional', note: 'Forms a sling around the angle of the mandible' },
    ],
    parts: [
      // Main head: pterygoid plate -> medial ramus and angle.
      ...belly(
        [
          [0.024, 0.650, 0.020],
          [0.030, 0.638, 0.014],
          [0.036, 0.622, 0.010],
          [0.040, 0.606, 0.009],
        ],
        [0.011, 0.007],
        { peak: 0.45, flat: 3.2 },
      ),
      // Superficial head: maxillary tuberosity -> lower angle.
      ...belly(
        [
          [0.030, 0.638, 0.046],
          [0.034, 0.626, 0.034],
          [0.038, 0.612, 0.022],
          [0.041, 0.602, 0.013],
        ],
        [0.009, 0.006],
        { peak: 0.5, flat: 3 },
      ),
    ],
  }),
  muscle({
    id: 'lateral-pterygoid',
    name: 'Lateral pterygoid',
    latin: 'Musculus pterygoideus lateralis',
    region: 'head',
    parentId: 'muscles-of-mastication',
    location:
      'The deepest and most horizontal muscle of mastication, running from the greater wing of the sphenoid and the lateral pterygoid plate backward to the neck of the mandible and the temporomandibular joint.',
    functions: [
      'Depresses and protrudes the mandible, which is what opens the mouth and thrusts the jaw forward',
      'Acting alone, deviates the mandible to the opposite side, producing the side-to-side grinding of chewing',
      'Draws the articular disc and condyle forward during opening',
    ],
    description:
      'Lateral pterygoid is the only muscle of mastication that opens the jaw. Its upper head arises from the infratemporal surface of the greater wing of the sphenoid and inserts mainly into the capsule and articular disc of the temporomandibular joint; the lower head arises from the lateral surface of the lateral pterygoid plate and inserts into the pterygoid fovea on the neck of the mandible. Because it pulls the condyle forward, it is the muscle that produces the protrusive movement tested clinically and the one that dislocates the jaw in a wide yawn. Its upper head has been argued to be a separate muscle on developmental and functional grounds.',
    attributes: [
      { label: 'Origin', value: 'Upper head: infratemporal surface of the greater wing of the sphenoid. Lower head: lateral surface of the lateral pterygoid plate' },
      { label: 'Insertion', value: 'Upper head: capsule and articular disc of the temporomandibular joint. Lower head: pterygoid fovea on the neck of the mandible' },
      { label: 'Action', value: 'Depresses and protrudes the mandible and deviates it to the opposite side; draws the disc forward on opening' },
      { label: 'Innervation', value: 'Nerve to lateral pterygoid from the mandibular division of the trigeminal nerve (V3)' },
      { label: 'Relations', value: 'Lies between the two heads of medial pterygoid below and the infratemporal crest above, with the maxillary artery and the buccal nerve nearby' },
    ],
    facts: [
      'The lateral pterygoid is the muscle that dislocates the temporomandibular joint in a yawn, because it pulls the condyle forward over the articular eminence.',
      'Its upper head inserts into the articular disc rather than the bone, which is one reason the disc moves with the condyle during opening.',
      'The maxillary artery and the branches of the mandibular nerve pass between its two heads, and the otic ganglion sits just medial to it.',
    ],
    terminology: [
      { term: 'Pterygoid fovea', meaning: 'The depression on the anterior surface of the neck of the mandible where the lower head of lateral pterygoid inserts.' },
      { term: 'Articular eminence', meaning: 'The bony ridge in front of the mandibular fossa that the condyle must pass to dislocate the jaw.' },
    ],
    relations: [
      { id: 'sphenoid-bone', kind: 'attaches-to' },
      { id: 'mandible', kind: 'attaches-to' },
      { id: 'medial-pterygoid', kind: 'adjacent' },
      { id: 'temporalis', kind: 'functional', note: 'Posterior fibres retract what the lateral pterygoid protrudes' },
    ],
    parts: [
      // Lower head: lateral pterygoid plate -> pterygoid fovea, nearly horizontal.
      ...belly(
        [
          [0.030, 0.652, 0.030],
          [0.038, 0.649, 0.026],
          [0.044, 0.645, 0.018],
          [0.046, 0.640, 0.010],
        ],
        [0.009, 0.006],
        { peak: 0.45, flat: 3 },
      ),
      // Upper head: greater wing -> joint capsule, above the lower head.
      ...belly(
        [
          [0.034, 0.660, 0.030],
          [0.040, 0.657, 0.024],
          [0.045, 0.652, 0.016],
        ],
        [0.007, 0.005],
        { peak: 0.5, flat: 2.8 },
      ),
    ],
  }),

  // ------------------------------------------------------------------ expression
  muscle({
    id: 'orbicularis-oculi',
    name: 'Orbicularis oculi',
    latin: 'Musculus orbicularis oculi',
    region: 'head',
    parentId: 'facial-muscles',
    location:
      'A sphincter ring in the eyelids and around the orbital margin, from the medial palpebral ligament out over the orbital rim and back into the skin of the cheek and temple.',
    functions: [
      'Closes the eyelids gently in blinking and forcibly in squeezing, which spreads tears and protects the cornea',
      'Compresses the lacrimal sac and drives tears down the nasolacrimal duct',
    ],
    description:
      'Orbicularis oculi is a broad elliptical sheet in three parts. The orbital part is a ring of muscle on the orbital margin that produces the forced closure of a squeeze; the palpebral part is the thin sheet within the lids that closes them in a blink; and the lacrimal part (of Horner) lies behind the lacrimal sac and compresses it. The palpebral part is the fastest muscle in the body, closing the lid in well under a tenth of a second. The muscle is supplied by the temporal and zygomatic branches of the facial nerve, and its failure is what exposes the cornea in a facial palsy.',
    attributes: [
      { label: 'Origin', value: 'Medial orbital margin and the medial palpebral ligament, with contributions from the lacrimal bone' },
      { label: 'Insertion', value: 'Into the skin around the orbit and into the lateral palpebral raphe' },
      { label: 'Parts', value: 'Orbital part for forced closure, palpebral part for blinking, lacrimal part for compressing the lacrimal sac' },
      { label: 'Action', value: 'Closes the eyelids and compresses the lacrimal sac; draws the eyebrow and cheek toward the eye in a squeeze' },
      { label: 'Innervation', value: 'Temporal and zygomatic branches of the facial nerve (VII)' },
    ],
    facts: [
      'The palpebral part closes the lid in about 75 milliseconds, which makes it one of the fastest muscles in the body.',
      'In a facial nerve palsy the eye cannot be closed and the cornea is at risk, which is why the lid is protected with ointment and taping.',
      'The orbital part is the muscle that produces the "crow\'s feet" wrinkles at the lateral canthus.',
    ],
    terminology: [
      { term: 'Palpebral fissure', meaning: 'The opening between the eyelids, narrowed by the palpebral part of the muscle.' },
      { term: 'Lateral palpebral raphe', meaning: 'The fibrous seam where the upper and lower orbicularis fibres meet at the lateral canthus.' },
    ],
    relations: [
      { id: 'frontal-bone', kind: 'attaches-to' },
      { id: 'zygomatic-bone', kind: 'attaches-to' },
      { id: 'maxilla', kind: 'attaches-to' },
      { id: 'eyeball', kind: 'adjacent' },
      { id: 'lacrimal-apparatus', kind: 'adjacent', note: 'The lacrimal part compresses the lacrimal sac' },
    ],
    parts: [
      // A sphincter is a ring, so it is drawn as one: a closed tube around the
      // orbital margin, flattened against the face. Built from four separate
      // arcs it met at the canthi as capped ends, and the caps read as a string
      // of beads. The measured skin over the upper lid is z 0.072, so the ring
      // sits a few millimetres below the surface in the lid and orbital tissue.
      {
        shape: {
          kind: 'tube',
          radius: 0.0042,
          closed: true,
          tubularSegments: 72,
          points: [
            [0.014, 0.658, 0.066],
            [0.022, 0.674, 0.062],
            [0.036, 0.68, 0.056],
            [0.05, 0.67, 0.048],
            [0.053, 0.655, 0.046],
            [0.045, 0.641, 0.052],
            [0.03, 0.636, 0.058],
            [0.017, 0.644, 0.064],
          ],
        },
        scale: [1, 1, 0.6],
      },
      // Palpebral part: the thin ring within the lids, the fastest muscle in the
      // body, just deep to the tarsal plates.
      {
        shape: {
          kind: 'tube',
          radius: 0.002,
          closed: true,
          tubularSegments: 56,
          points: [
            [0.022, 0.657, 0.068],
            [0.029, 0.664, 0.064],
            [0.04, 0.662, 0.058],
            [0.044, 0.655, 0.054],
            [0.038, 0.649, 0.058],
            [0.028, 0.65, 0.065],
          ],
        },
        scale: [1, 1, 0.5],
      },
      // Lacrimal part: small slip behind the lacrimal sac.
      ...belly(
        [
          [0.012, 0.638, 0.066],
          [0.016, 0.634, 0.07],
          [0.021, 0.632, 0.072],
        ],
        [0.004, 0.003],
        { peak: 0.5, flat: 2.6 },
      ),
    ],
  }),
  muscle({
    id: 'orbicularis-oris',
    name: 'Orbicularis oris',
    latin: 'Musculus orbicularis oris',
    region: 'head',
    parentId: 'facial-muscles',
    location:
      'The sphincter of the mouth, a ring of muscle in both lips that the other facial muscles pull against.',
    functions: [
      'Closes and protrudes the lips, and compresses them against the teeth',
      'Provides the resistance against which the dilator muscles of the mouth act in speech, whistling and kissing',
    ],
    description:
      'Orbicularis oris is not a simple ring but a complex of intrinsic fibres that encircle the mouth and extrinsic fibres contributed by the neighbouring dilators, especially buccinator, levator labii superioris and depressor anguli oris. The intrinsic fibres are arranged in a superficial incisive and a deep marginal layer in each lip, which allow the lips to be pursed, rolled and pressed. Because it is the insertion of so many other muscles, it is the functional centre of the lower face, and its tone defines the shape of the mouth in repose and in expression.',
    attributes: [
      { label: 'Origin', value: 'Intrinsic fibres arise within the lips; extrinsic fibres are contributed by the surrounding muscles, mainly buccinator' },
      { label: 'Insertion', value: 'Into the skin and mucosa of the lips at the vermilion border, and into the modiolus at the corner of the mouth' },
      { label: 'Parts', value: 'Intrinsic incisive and marginal layers of the upper and lower lips, with extrinsic contributions at the modiolus' },
      { label: 'Action', value: 'Closes, protrudes and compresses the lips; resists the dilators in speech and facial expression' },
      { label: 'Innervation', value: 'Buccal and marginal mandibular branches of the facial nerve (VII)' },
    ],
    facts: [
      'The modiolus is the fibromuscular knot at the corner of the mouth where orbicularis oris, buccinator and several dilators interlace; it is the point that moves in a smile.',
      'Because the muscle is the insertion of the dilators, a facial palsy pulls the mouth to the healthy side even though the muscle itself is denervated.',
    ],
    terminology: [
      { term: 'Modiolus', meaning: 'The dense fibromuscular node at the corner of the mouth where several facial muscles cross.' },
      { term: 'Vermilion border', meaning: 'The junction between the red margin of the lip and the surrounding skin.' },
    ],
    relations: [
      { id: 'maxilla', kind: 'attaches-to' },
      { id: 'mandible', kind: 'attaches-to' },
      { id: 'buccinator', kind: 'functional', note: 'Contributes extrinsic fibres and acts with the sphincter to keep food in the mouth' },
      { id: 'zygomaticus-major', kind: 'functional', note: 'Antagonist in smiling' },
    ],
    // The ring closes on itself across the midline. Authored as left and right
    // straps it met at the philtrum with capped ends, which read as two beads at
    // the centre of the mouth; a sphincter is one closed loop, so it is drawn as
    // one and not mirrored.
    mirrored: false,
    parts: [
      {
        shape: {
          kind: 'tube',
          radius: 0.0052,
          closed: true,
          tubularSegments: 72,
          // The ring follows the lip line rather than a circle: 58 mm wide,
          // 22 mm tall in repose, and set 8-16 mm deep so it lies in the lip
          // rather than behind the teeth.
          points: [
            [0.0, 0.5935, 0.088],
            [0.016, 0.592, 0.086],
            [0.027, 0.585, 0.082],
            [0.029, 0.58, 0.08],
            [0.023, 0.574, 0.081],
            [0.01, 0.572, 0.086],
            [0.0, 0.5715, 0.089],
            [-0.01, 0.572, 0.086],
            [-0.023, 0.574, 0.081],
            [-0.029, 0.58, 0.08],
            [-0.027, 0.585, 0.082],
            [-0.016, 0.592, 0.086],
          ],
        },
        scale: [1, 1, 0.55],
      },
      // Deep marginal layer compressed against the teeth.
      {
        shape: {
          kind: 'tube',
          radius: 0.003,
          closed: true,
          tubularSegments: 56,
          points: [
            [0.0, 0.59, 0.066],
            [0.016, 0.588, 0.064],
            [0.024, 0.581, 0.063],
            [0.016, 0.573, 0.064],
            [0.0, 0.571, 0.066],
            [-0.016, 0.573, 0.064],
            [-0.024, 0.581, 0.063],
            [-0.016, 0.588, 0.064],
          ],
        },
        scale: [1, 1, 0.5],
      },
    ],
  }),
  muscle({
    id: 'buccinator',
    name: 'Buccinator',
    latin: 'Musculus buccinator',
    region: 'head',
    parentId: 'facial-muscles',
    location:
      'The deep wall of the cheek, from the maxilla, mandible and pterygomandibular raphe forward to the modiolus at the corner of the mouth.',
    functions: [
      'Compresses the cheek against the teeth to keep food between the molars during chewing',
      'Expels air from the mouth in blowing and whistling, and assists the lips in forming a seal',
    ],
    description:
      'Buccinator is the deep muscular floor of the cheek, a quadrilateral sheet whose fibres arise from the outer surface of the alveolar process of the maxilla, from the buccal ridge of the mandible behind the last molar, and from the pterygomandibular raphe between the two jaws. The fibres run forward and interlace at the modiolus with orbicularis oris. Because it is pierced by the parotid duct opposite the upper second molar, it is the anatomical landmark for that duct, and because it is the only facial muscle with a bony origin along most of its length it is the one that suffers most in a long-standing facial palsy.',
    attributes: [
      { label: 'Origin', value: 'Outer surface of the maxilla and mandible at the molar teeth, and the pterygomandibular raphe' },
      { label: 'Insertion', value: 'Interlaces with orbicularis oris at the modiolus, and blends into the skin of the lips' },
      { label: 'Action', value: 'Compresses the cheek against the teeth, keeps food on the occlusal surface, and expels air in blowing' },
      { label: 'Innervation', value: 'Buccal branch of the facial nerve (VII), with sensory supply from the buccal nerve of V3' },
      { label: 'Relations', value: 'Pierced by the parotid duct opposite the upper second molar; its deep surface is lined by buccal mucosa' },
    ],
    facts: [
      'Buccinator keeps food on the occlusal surface during chewing, so its paralysis lets food collect in the vestibule of the cheek.',
      'The parotid duct pierces the muscle opposite the crown of the upper second molar, a landmark used when locating a parotid swelling.',
      'The pterygomandibular raphe, its posterior origin, is also the origin of the superior constrictor of the pharynx, which is why the two muscles are continuous.',
    ],
    terminology: [
      { term: 'Pterygomandibular raphe', meaning: 'The fibrous band between the hamulus of the medial pterygoid plate and the mandible, shared by buccinator and the superior constrictor.' },
    ],
    relations: [
      { id: 'maxilla', kind: 'attaches-to' },
      { id: 'mandible', kind: 'attaches-to' },
      { id: 'orbicularis-oris', kind: 'functional' },
      { id: 'parotid-gland', kind: 'adjacent', note: 'The parotid duct crosses its outer surface and pierces it' },
    ],
    parts: [
      // A quadrilateral sheet needs more than two fat bellies: three wide, thin
      // bands run from the alveolar margins and the pterygomandibular raphe and
      // converge on the modiolus, so the cheek wall reads as a surface rather
      // than as a pair of sausages.
      ...strap(
        [
          [0.043, 0.618, 0.028],
          [0.04, 0.604, 0.048],
          [0.034, 0.592, 0.064],
          [0.029, 0.585, 0.072],
        ],
        [0.009, 0.0035],
        4,
      ),
      ...strap(
        [
          [0.042, 0.604, 0.028],
          [0.039, 0.596, 0.048],
          [0.034, 0.588, 0.062],
          [0.029, 0.583, 0.072],
        ],
        [0.009, 0.0035],
        4,
      ),
      ...strap(
        [
          [0.038, 0.584, 0.032],
          [0.035, 0.58, 0.05],
          [0.031, 0.579, 0.064],
          [0.028, 0.581, 0.073],
        ],
        [0.009, 0.0035],
        4,
      ),
    ],
  }),
  muscle({
    id: 'zygomaticus-major',
    name: 'Zygomaticus major',
    latin: 'Musculus zygomaticus major',
    region: 'head',
    parentId: 'facial-muscles',
    location:
      'From the zygomatic bone in front of the zygomaticotemporal suture obliquely down and forward to the modiolus at the corner of the mouth.',
    functions: [
      'Elevates and draws the corner of the mouth upward and laterally in smiling and laughing',
      'Deepens the nasolabial fold and contributes to the expression of joy',
    ],
    description:
      'Zygomaticus major is the principal elevator of the corner of the mouth and the muscle most associated with a smile. It arises from the lateral surface of the zygomatic bone just in front of the zygomaticotemporal suture, runs obliquely downward and forward across the cheek, and inserts into the modiolus at the corner of the mouth. It is separated from the bone by the buccal fat pad and is crossed by the zygomatic and buccal branches of the facial nerve. Its shortening with age and with facial nerve imbalance is one reason the nasolabial fold deepens, and it is the muscle targeted when a smile is restored by nerve transfer.',
    attributes: [
      { label: 'Origin', value: 'Lateral surface of the zygomatic bone, in front of the zygomaticotemporal suture' },
      { label: 'Insertion', value: 'Modiolus at the corner of the mouth, blending with orbicularis oris and depressor anguli oris' },
      { label: 'Action', value: 'Elevates and everts the corner of the mouth in smiling; deepens the nasolabial fold' },
      { label: 'Innervation', value: 'Zygomatic and buccal branches of the facial nerve (VII)' },
    ],
    facts: [
      'Zygomaticus major is the muscle used for a social smile; its selective contraction raises the corner of the mouth without raising the upper lip, which is the difference between a smile and a sneer.',
      'In a facial palsy the mouth is pulled to the healthy side because the intact zygomaticus major on that side is unopposed.',
    ],
    relations: [
      { id: 'zygomatic-bone', kind: 'attaches-to' },
      { id: 'orbicularis-oris', kind: 'attaches-to' },
      { id: 'zygomaticus-minor', kind: 'adjacent' },
      { id: 'buccinator', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.044, 0.632, 0.060],
          [0.040, 0.616, 0.068],
          [0.035, 0.600, 0.074],
          [0.030, 0.588, 0.078],
        ],
        [0.008, 0.004],
        { peak: 0.45, flat: 3.2 },
      ),
    ],
  }),
  muscle({
    id: 'zygomaticus-minor',
    name: 'Zygomaticus minor',
    latin: 'Musculus zygomaticus minor',
    region: 'head',
    parentId: 'facial-muscles',
    location:
      'Just medial and above zygomaticus major, from the zygomatic bone to the upper lip, where it raises the lip to show the teeth.',
    functions: [
      'Elevates the upper lip, which exposes the upper teeth in a genuine smile',
      'Deepens the nasolabial fold and helps form the philtrum during expression',
    ],
    description:
      'Zygomaticus minor is a slender muscle that arises from the zygomatic bone behind the maxilla, medial to zygomaticus major, and inserts into the skin and orbicularis oris of the upper lip. It is smaller and more variable than its major neighbour, and is sometimes fused with levator labii superioris. Its action is to lift the upper lip, which is what shows the upper teeth in a full smile; the difference between a smile with and without visible teeth is largely the difference between the major and the minor acting.',
    attributes: [
      { label: 'Origin', value: 'Lateral surface of the zygomatic bone, behind the maxilla and medial to zygomaticus major' },
      { label: 'Insertion', value: 'Skin and orbicularis oris of the upper lip, medial to the corner of the mouth' },
      { label: 'Action', value: 'Elevates the upper lip and deepens the nasolabial fold' },
      { label: 'Innervation', value: 'Zygomatic and buccal branches of the facial nerve (VII)' },
    ],
    facts: [
      'The muscle is variable and may be absent or fused with levator labii superioris, so its contribution to the smile differs between individuals.',
      'Its pull on the upper lip is what exposes the upper teeth, which is why it is sometimes called the "smile of the teeth".',
    ],
    relations: [
      { id: 'zygomatic-bone', kind: 'attaches-to' },
      { id: 'orbicularis-oris', kind: 'attaches-to' },
      { id: 'zygomaticus-major', kind: 'adjacent' },
      { id: 'levator-labii-superioris', kind: 'functional' },
    ],
    parts: [
      ...belly(
        [
          [0.042, 0.630, 0.060],
          [0.035, 0.616, 0.070],
          [0.026, 0.602, 0.078],
          [0.018, 0.594, 0.084],
        ],
        [0.006, 0.004],
        { peak: 0.45, flat: 3 },
      ),
    ],
  }),
  muscle({
    id: 'levator-labii-superioris',
    name: 'Levator labii superioris',
    latin: 'Musculus levator labii superioris',
    region: 'head',
    parentId: 'facial-muscles',
    location:
      'From the lower orbital margin of the maxilla almost vertically down to the upper lip and the ala of the nose.',
    functions: [
      'Elevates the upper lip and widens the nostril in expressions of distaste and sadness',
      'Assists in forming the nasolabial fold and in closing the mouth against resistance',
    ],
    description:
      'Levator labii superioris arises from the lower orbital margin of the maxilla above the infraorbital foramen, between the orbital and nasal parts, and descends almost vertically to insert into the skin of the upper lip and the ala of the nose. It is the muscle that produces the nasolabial fold and the "sneer" expression when it contracts with the nasal muscles. The infraorbital nerve and vessels emerge from the foramen just deep to its origin, which is why surgery on the muscle risks numbness of the upper lip.',
    attributes: [
      { label: 'Origin', value: 'Lower orbital margin of the maxilla, above the infraorbital foramen' },
      { label: 'Insertion', value: 'Skin and orbicularis oris of the upper lip, and the ala of the nose' },
      { label: 'Action', value: 'Elevates the upper lip and dilates the nostril; deepens the nasolabial fold' },
      { label: 'Innervation', value: 'Zygomatic and buccal branches of the facial nerve (VII)' },
      { label: 'Relations', value: 'Lies superficial to the infraorbital foramen and nerve, which emerge beneath its origin' },
    ],
    facts: [
      'The muscle overlies the infraorbital foramen, so an infraorbital nerve block is given just below it and care is needed not to inject the muscle.',
      'Its contraction with the nasal muscles produces the expression of disgust, which is why it is sometimes called the "muscle of distaste".',
    ],
    relations: [
      { id: 'maxilla', kind: 'attaches-to' },
      { id: 'zygomatic-bone', kind: 'adjacent' },
      { id: 'orbicularis-oris', kind: 'attaches-to' },
      { id: 'zygomaticus-minor', kind: 'functional' },
    ],
    parts: [
      ...belly(
        [
          [0.030, 0.646, 0.062],
          [0.026, 0.630, 0.070],
          [0.020, 0.614, 0.078],
          [0.014, 0.600, 0.084],
        ],
        [0.008, 0.005],
        { peak: 0.4, flat: 3.2 },
      ),
    ],
  }),
  muscle({
    id: 'depressor-anguli-oris',
    name: 'Depressor anguli oris',
    latin: 'Musculus depressor anguli oris',
    region: 'head',
    parentId: 'facial-muscles',
    location:
      'From the oblique line of the mandible below the mental foramen up and medially to the modiolus at the corner of the mouth.',
    functions: [
      'Depresses the corner of the mouth, producing the expression of sadness and closing the mouth against resistance',
      'Steadies the modiolus against the pull of the elevators during speech and chewing',
    ],
    description:
      'Depressor anguli oris is a triangular muscle whose base is on the oblique line of the mandible and whose apex is the modiolus at the corner of the mouth. Its fibres interlace at the modiolus with orbicularis oris, zygomaticus major and risorius, which is why the corner of the mouth is a point where several opposing pulls meet. It is the main depressor of the mouth corner and the muscle whose overactivity produces the downturned mouth of depression and of an aged face. It is supplied by the marginal mandibular branch of the facial nerve, which runs along the lower border of the mandible and is at risk in neck dissections.',
    attributes: [
      { label: 'Origin', value: 'Oblique line of the mandible, between the mental foramen and the anterior border of masseter' },
      { label: 'Insertion', value: 'Modiolus and the skin at the corner of the mouth' },
      { label: 'Action', value: 'Depresses and everts the corner of the mouth; assists in closing the lips' },
      { label: 'Innervation', value: 'Marginal mandibular branch of the facial nerve (VII)' },
    ],
    facts: [
      'The marginal mandibular branch of the facial nerve runs below the lower border of the mandible and is the branch most often injured in neck surgery, which paralyses depressor anguli oris and flattens the lower lip.',
      'Because it is an antagonist of the smile, it is one of the muscles injected with botulinum toxin to correct a down-turned mouth.',
    ],
    relations: [
      { id: 'mandible', kind: 'attaches-to' },
      { id: 'orbicularis-oris', kind: 'attaches-to' },
      { id: 'zygomaticus-major', kind: 'functional', note: 'Antagonist at the modiolus' },
    ],
    parts: [
      ...belly(
        [
          [0.036, 0.576, 0.062],
          [0.032, 0.578, 0.072],
          [0.028, 0.580, 0.080],
        ],
        [0.008, 0.004],
        { peak: 0.45, flat: 3.2 },
      ),
    ],
  }),
  muscle({
    id: 'mentalis',
    name: 'Mentalis',
    latin: 'Musculus mentalis',
    region: 'head',
    parentId: 'facial-muscles',
    location:
      'A small paired muscle on the front of the mandible below the lower lip, from the incisive fossa to the skin of the chin.',
    functions: [
      'Elevates and protrudes the lower lip, producing the pouting and doubting expressions',
      'Steadies the lower lip in speech and helps keep the lip against the teeth',
    ],
    description:
      'Mentalis arises from the incisive fossa of the mandible below the lower incisors and runs downward and forward to insert into the skin of the chin. It is the only muscle that attaches to the chin pad, and its contraction wrinkles the skin of the chin and protrudes the lower lip. Because its fibres run almost vertically and insert into skin, it is a classic example of a facial expression muscle, and because it lies directly on the mandible it is easily reached by a dental injection that has been placed too far anteriorly.',
    attributes: [
      { label: 'Origin', value: 'Incisive fossa of the mandible, below the lower incisor teeth' },
      { label: 'Insertion', value: 'Skin of the chin, with some fibres joining orbicularis oris' },
      { label: 'Action', value: 'Elevates and protrudes the lower lip and wrinkles the skin of the chin' },
      { label: 'Innervation', value: 'Marginal mandibular branch of the facial nerve (VII)' },
    ],
    facts: [
      'Mentalis is the only muscle attached to the chin pad, so its tone determines the contour of the chin and its weakness produces a flattened, drooping chin.',
      'Its contraction produces the dimpled chin that some people have at rest and that deepens in the expression of doubt.',
    ],
    relations: [
      { id: 'mandible', kind: 'attaches-to' },
      { id: 'orbicularis-oris', kind: 'attaches-to' },
      { id: 'depressor-anguli-oris', kind: 'adjacent' },
    ],
    parts: [
      ...belly(
        [
          [0.012, 0.560, 0.078],
          [0.010, 0.566, 0.084],
          [0.008, 0.572, 0.088],
        ],
        [0.007, 0.004],
        { peak: 0.5, flat: 3 },
      ),
    ],
  }),
  muscle({
    id: 'nasalis',
    name: 'Nasalis',
    latin: 'Musculus nasalis',
    region: 'head',
    parentId: 'facial-muscles',
    location:
      'On the bridge and side of the nose, with a transverse part that compresses the nostril and an alar part that widens it.',
    functions: [
      'Compresses the nasal cartilages to narrow the nostril in the transverse part',
      'Dilates the nostril in the alar part, which is used in deep inspiration and in the expression of anger',
    ],
    description:
      'Nasalis has two parts. The transverse part arises from the maxilla above and lateral to the incisive fossa and sweeps across the bridge of the nose into an aponeurosis with its fellow, compressing the nasal aperture; the alar part arises from the maxilla over the lateral incisor and inserts into the alar cartilage, widening the nostril. It works with the other nasal muscles, procerus and levator labii superioris alaeque nasi, to flare and narrow the nose. The two parts therefore have opposite actions on the same opening, which is why nasal patency changes with emotion and with the phase of respiration.',
    attributes: [
      { label: 'Origin', value: 'Transverse part: maxilla above and lateral to the incisive fossa. Alar part: maxilla over the lateral incisor' },
      { label: 'Insertion', value: 'Transverse part: aponeurosis over the bridge of the nose. Alar part: alar cartilage of the nose' },
      { label: 'Action', value: 'Transverse part narrows the nostril; alar part dilates it' },
      { label: 'Innervation', value: 'Zygomatic and buccal branches of the facial nerve (VII)' },
    ],
    facts: [
      'The alar part flares the nostril in anger and in deep inspiration, which is why the expression of rage is described as "flaring nostrils".',
      'The transverse part compresses the nasal valve and can worsen snoring, which is why it is sometimes targeted surgically in nasal valve collapse.',
    ],
    relations: [
      { id: 'maxilla', kind: 'attaches-to' },
      { id: 'nasal-bone', kind: 'adjacent' },
      { id: 'levator-labii-superioris', kind: 'functional' },
    ],
    parts: [
      // Transverse part across the bridge.
      ...strap(
        [
          [0.014, 0.634, 0.092],
          [0.008, 0.636, 0.096],
          [0.002, 0.636, 0.097],
        ],
        [0.005, 0.003],
        3,
      ),
      // Alar part onto the alar cartilage.
      ...belly(
        [
          [0.016, 0.630, 0.086],
          [0.017, 0.626, 0.082],
          [0.018, 0.622, 0.078],
        ],
        [0.005, 0.003],
        { peak: 0.5, flat: 2.8 },
      ),
    ],
  }),
  muscle({
    id: 'frontalis',
    name: 'Frontalis',
    latin: 'Venter frontalis musculi occipitofrontalis',
    region: 'head',
    parentId: 'facial-muscles',
    location:
      'On the forehead, from the epicranial aponeurosis at the upper forehead down to the skin of the eyebrows and the root of the nose.',
    functions: [
      'Raises the eyebrows and wrinkles the forehead in surprise and attention',
      'Draws the scalp forward and assists in lifting the upper eyelid when the levator is weak',
    ],
    description:
      'Frontalis is the frontal belly of occipitofrontalis. It has no bony origin: it arises from the epicranial aponeurosis at the upper forehead and inserts into the skin of the eyebrows and the root of the nose, where its fibres interlace with procerus, corrugator supercilii and orbicularis oculi. It is therefore a muscle of the scalp as much as of the face, and its contraction moves the whole anterior scalp forward. Because it is supplied by the temporal branches of the facial nerve on each side, a lower-motor-neuron facial palsy abolishes the forehead wrinkle on that side, while an upper-motor-neuron lesion spares it.',
    attributes: [
      { label: 'Origin', value: 'Epicranial aponeurosis at the upper forehead' },
      { label: 'Insertion', value: 'Skin of the eyebrows and the root of the nose, interlacing with procerus and orbicularis oculi' },
      { label: 'Action', value: 'Raises the eyebrows, wrinkles the forehead and draws the scalp forward' },
      { label: 'Innervation', value: 'Temporal branches of the facial nerve (VII)' },
      { label: 'Note', value: 'It is the frontal belly of occipitofrontalis, united across the scalp with the occipital belly by the epicranial aponeurosis' },
    ],
    facts: [
      'Forehead sparing in a facial weakness is the clinical sign that separates an upper-motor-neuron lesion from a Bell palsy.',
      'Frontalis has no bony attachment, which is why it can lift the eyebrow even after the brow has been paralysed by a local nerve block.',
    ],
    relations: [
      { id: 'frontal-bone', kind: 'adjacent' },
      { id: 'occipitalis', kind: 'functional', note: 'The two bellies of occipitofrontalis act through the epicranial aponeurosis' },
      { id: 'orbicularis-oculi', kind: 'adjacent' },
    ],
    // Frontalis is a sheet on the scalp, not a strap standing off it. A curved
    // shell patch follows the frontal bone from the epicranial aponeurosis at
    // the crown down to the brow, which is the shape the lofted belly could not
    // hold: its section was oriented across the forehead, so it read as a band
    // arched over the head. It crosses the midline, so it is not mirrored.
    mirrored: false,
    parts: [
      {
        shape: {
          kind: 'patch',
          radii: [0.07, 0.09, 0.094],
          lonRange: [Math.PI / 2 - 1.25, Math.PI / 2 + 1.25],
          /* Forehead only, from the hairline down to the brow: the crown above
             it is the epicranial aponeurosis, which has no muscle in it. */
          latRange: [0.55, 1.25],
          thickness: 0.004,
          segments: 24,
        },
        position: [0, 0.678, -0.012],
      },
    ],
  }),
  muscle({
    id: 'occipitalis',
    name: 'Occipitalis',
    latin: 'Venter occipitalis musculi occipitofrontalis',
    region: 'head',
    parentId: 'facial-muscles',
    location:
      'On the back of the scalp, from the occipital bone and mastoid to the epicranial aponeurosis.',
    functions: [
      'Draws the scalp backward, which is the action that lifts the eyebrows through the aponeurosis',
      'Steadies the epicranial aponeurosis against the pull of frontalis',
    ],
    description:
      'Occipitalis is the occipital belly of occipitofrontalis. It arises from the lateral two-thirds of the superior nuchal line of the occipital bone and from the mastoid part of the temporal bone, and inserts into the epicranial aponeurosis. It has no attachment to the skin, so its only action is on the aponeurosis, which it pulls backward; that pull is transmitted across the scalp to frontalis. It is supplied by the posterior auricular branch of the facial nerve, a different branch from the temporal supply to frontalis, although the two bellies act as one muscle.',
    attributes: [
      { label: 'Origin', value: 'Lateral two-thirds of the superior nuchal line of the occipital bone and the mastoid part of the temporal bone' },
      { label: 'Insertion', value: 'Epicranial aponeurosis at the back of the scalp' },
      { label: 'Action', value: 'Draws the scalp backward and steadies the aponeurosis against frontalis' },
      { label: 'Innervation', value: 'Posterior auricular branch of the facial nerve (VII)' },
    ],
    facts: [
      'Occipitalis and frontalis are parts of one muscle, occipitofrontalis, but are supplied by different branches of the facial nerve.',
      'Because occipitalis has a bony origin and frontalis does not, the two bellies are described separately even though they share an aponeurosis.',
    ],
    relations: [
      { id: 'occipital-bone', kind: 'attaches-to' },
      { id: 'temporal-bone', kind: 'attaches-to' },
      { id: 'frontalis', kind: 'functional', note: 'The two bellies of occipitofrontalis act through the epicranial aponeurosis' },
    ],
    // The occipital belly is a sheet in the areolar plane between the occipital
    // bone and the scalp, so it is drawn the same way as frontalis: a curved
    // shell a few millimetres outside the bone, spanning both sides.
    mirrored: false,
    parts: [
      {
        shape: {
          kind: 'patch',
          radii: [0.07, 0.089, 0.091],
          lonRange: [-Math.PI / 2 - 1.2, -Math.PI / 2 + 1.2],
          latRange: [0.6, 1.3],
          thickness: 0.004,
          segments: 24,
        },
        position: [0, 0.678, -0.012],
      },
    ],
  }),
  muscle({
    id: 'platysma',
    name: 'Platysma',
    latin: 'Platysma',
    region: 'neck',
    parentId: 'facial-muscles',
    location:
      'A broad sheet in the superficial fascia of the neck, from the clavicle and acromion up over the jaw to the lower face and the corner of the mouth.',
    functions: [
      'Tenses the skin of the neck and produces the vertical neck bands of effort and fear',
      'Draws the lower lip and the corner of the mouth downward, and assists in opening the jaw against resistance',
    ],
    description:
      'Platysma is a wide, thin sheet of muscle in the superficial fascia of the neck, arising from the fascia over the pectoralis major and deltoid and from the clavicle, and running upward and medially to insert into the lower border of the mandible, the skin of the lower face and the modiolus. It is a muscle of facial expression that has migrated into the neck: it is supplied by the cervical branch of the facial nerve, not by a cervical nerve. When it contracts it produces the taut vertical bands seen in a person straining or shivering, and it is the muscle that is divided in a neck dissection to expose the deep structures.',
    attributes: [
      { label: 'Origin', value: 'Fascia over the pectoralis major and deltoid, and the clavicle' },
      { label: 'Insertion', value: 'Lower border of the mandible, skin of the lower face, and the modiolus at the corner of the mouth' },
      { label: 'Action', value: 'Tenses the skin of the neck, depresses the lower lip and corner of the mouth, and assists in opening the jaw' },
      { label: 'Innervation', value: 'Cervical branch of the facial nerve (VII)' },
      { label: 'Fascia', value: 'Lies within the superficial cervical fascia, superficial to the deep cervical fascia and the sternocleidomastoid' },
    ],
    facts: [
      'The vertical bands of platysma in a straining patient are used clinically to judge the depth of anaesthesia and the effort of breathing.',
      'Because it is supplied by the facial nerve, platysma contraction can be used to test the cervical branch after parotid surgery.',
      'The platysma is absent or rudimentary in some people, and its fibres vary widely in how far up the face they reach.',
    ],
    relations: [
      { id: 'mandible', kind: 'attaches-to' },
      { id: 'clavicle', kind: 'attaches-to' },
      { id: 'sternocleidomastoid', kind: 'adjacent' },
      { id: 'orbicularis-oris', kind: 'functional' },
    ],
    parts: [
      // From the upper chest and clavicle up the anterolateral neck to the lower
      // border of the mandible and the modiolus. Each point is placed about 8 mm
      // behind the measured neck surface (proc z 0.099 at y 0.41, 0.056 at
      // y 0.47, 0.020 at y 0.52), and the sheet ends at the jaw line where the
      // surface jumps forward onto the chin.
      ...belly(
        [
          [0.055, 0.400, 0.088],
          [0.052, 0.440, 0.064],
          [0.048, 0.472, 0.046],
          [0.045, 0.500, 0.018],
          [0.043, 0.525, 0.010],
          [0.041, 0.550, 0.012],
          [0.036, 0.566, 0.036],
        ],
        [0.024, 0.005],
        { peak: 0.4, flat: 6.4, endScale: 0.35 },
      ),
    ],
  }),
]
