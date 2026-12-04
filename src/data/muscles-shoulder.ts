import type { Structure } from '@/types/anatomy'
import { belly, muscle, tendon } from './muscle-builder'

/**
 * Muscles of the shoulder girdle and the arm.
 *
 * Each muscle is a lofted belly along its line of pull from origin to insertion,
 * with the attachments drawn as tapered tendons. Where the dataset segments the
 * muscle (pectoralis minor, the rhomboids, serratus anterior, subclavius,
 * levator scapulae, brachialis, coracobrachialis), the record has no procedural
 * parts and the real surface is drawn instead; the model is listed in the
 * crosswalk. Those records still carry the full attachment table, because the
 * information panel must describe the muscle whether or not it is procedural.
 */
export const SHOULDER_MUSCLES: Structure[] = [
  muscle({
    id: 'deltoid',
    name: 'Deltoid',
    latin: 'Musculus deltoideus',
    region: 'upper-limb',
    location:
      'Caps the shoulder, forming its rounded contour between the clavicle, the acromion and the upper humerus.',
    functions: [
      'Abducts the arm through the first 15° before supraspinatus takes over, then carries abduction to about 90°',
      'Anterior fibres flex and medially rotate the arm; posterior fibres extend and laterally rotate it',
    ],
    description:
      'The deltoid is a triangular, multipennate muscle in three parts — anterior (clavicular), middle (acromial) and posterior (spinal). It envelops the shoulder joint and forms the lateral contour of the shoulder. Its middle fibres are the principal abductors of the arm from 15° to about 90°, after which the scapular rotators take the arm overhead. The axillary nerve and posterior circumflex humeral artery pass through the quadrangular space immediately below it.',
    attributes: [
      { label: 'Origin', value: 'Anterior fibres: lateral third of the clavicle. Middle: acromion. Posterior: spine of the scapula' },
      { label: 'Insertion', value: 'Deltoid tuberosity on the lateral midshaft of the humerus' },
      { label: 'Action', value: 'Abducts the arm (main motor, 15–90°); anterior part flexes and medially rotates; posterior part extends and laterally rotates' },
      { label: 'Innervation', value: 'Axillary nerve, C5–C6, from the posterior cord of the brachial plexus' },
      { label: 'Blood supply', value: 'Posterior circumflex humeral and the deltoid branch of the thoracoacromial artery' },
    ],
    facts: [
      'The axillary nerve and posterior circumflex humeral artery pass through the quadrangular space immediately below the deltoid.',
      'Intramuscular injection into the deltoid is given in its middle third to avoid the axillary nerve and the radial nerve groove.',
    ],
    terminology: [
      { term: 'Quadrangular space', meaning: 'The gap between teres minor, teres major, the long head of triceps and the surgical neck of the humerus.' },
    ],
    relations: [
      { id: 'clavicle', kind: 'attaches-to' },
      { id: 'scapula', kind: 'attaches-to' },
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'shoulder-joint', kind: 'adjacent' },
      { id: 'pectoralis-major', kind: 'functional', note: 'Synergist in flexion and adduction of the arm' },
    ],
    parts: [
      // Clavicular (anterior) head. The lateral third of the clavicle is at
      // x 0.10–0.144, y 1.337–1.355, z 0.054–0.087, so the head starts at
      // (0.118, 1.338, 0.075) and runs down the front of the shoulder to the
      // deltoid tuberosity.
      ...belly(
        [
          [0.118, 0.468, -0.017],
          [0.152, 0.442, -0.014],
          [0.182, 0.400, -0.012],
          [0.200, 0.352, -0.014],
          [0.210, 0.300, -0.020],
        ],
        [0.013, 0.010],
        { peak: 0.55, flat: 2.8 },
      ),
      // Acromial (middle) head, from the lateral acromion. It is the only part
      // with real lateral room — the humerus reaches x 0.204 at y 1.22 and the
      // skin x 0.238 — so it is drawn thin laterally and broad front-to-back to
      // give the shoulder its round contour.
      ...belly(
        [
          [0.163, 0.466, -0.036],
          [0.190, 0.432, -0.035],
          [0.210, 0.392, -0.035],
          [0.221, 0.344, -0.036],
          [0.224, 0.298, -0.038],
        ],
        [0.012, 0.020],
        { peak: 0.5, flat: 3 },
      ),
      // Spinal (posterior) head, from the spine of the scapula down the back of
      // the shoulder. The scapular spine is the posterior ridge at z ≈ 0.0.
      ...belly(
        [
          [0.108, 0.452, -0.078],
          [0.148, 0.428, -0.070],
          [0.180, 0.396, -0.060],
          [0.202, 0.352, -0.050],
          [0.212, 0.300, -0.044],
        ],
        [0.013, 0.011],
        { peak: 0.5, flat: 2.8 },
      ),
    ],
  }),
  muscle({
    id: 'pectoralis-major',
    name: 'Pectoralis major',
    latin: 'Musculus pectoralis major',
    region: 'thorax',
    location: 'Fans across the front of the chest from the clavicle, sternum and costal cartilages to the humerus.',
    functions: [
      'Adducts and medially rotates the arm',
      'The clavicular head flexes the arm; the sternocostal head extends it from a flexed position',
    ],
    description:
      'Pectoralis major is a thick fan-shaped muscle in two heads. The clavicular head runs from the medial clavicle, the sternocostal head from the sternum and the upper six costal cartilages. Both converge into a flat tendon that inserts into the lateral lip of the bicipital groove, the lower fibres twisting so that they insert highest on the humerus. The muscle forms the anterior axillary fold.',
    attributes: [
      { label: 'Origin', value: 'Medial half of the clavicle; sternum and upper six costal cartilages; aponeurosis of the external oblique' },
      { label: 'Insertion', value: 'Lateral lip of the intertubercular (bicipital) groove of the humerus' },
      { label: 'Action', value: 'Adducts and medially rotates the humerus; the clavicular head flexes; the sternocostal head extends the flexed arm' },
      { label: 'Innervation', value: 'Lateral and medial pectoral nerves, C5–T1' },
      { label: 'Blood supply', value: 'Pectoral branch of the thoracoacromial artery and the lateral thoracic artery' },
    ],
    facts: [
      'The clavipectoral fascia lies deep to the muscle, and the cephalic vein runs in the deltopectoral groove between it and the deltoid.',
      'Rupture of the sternocostal head classically occurs during bench press and causes asymmetry of the anterior axillary fold.',
    ],
    relations: [
      { id: 'clavicle', kind: 'attaches-to' },
      { id: 'sternum', kind: 'attaches-to' },
      { id: 'rib-cage', kind: 'attaches-to' },
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'deltoid', kind: 'functional' },
    ],
    parts: [
      // Clavicular head. The medial clavicle sits at body z 0.09–0.14 under a
      // chest wall whose anterior skin is z 0.166 at x 0.06 and 0.133 at x 0.16
      // (y 1.32), so the band lies on the bone and stays under the surface.
      ...belly(
        [
          [0.030, 0.466, 0.045],
          [0.070, 0.464, 0.041],
          [0.120, 0.456, 0.032],
          [0.168, 0.446, 0.018],
          [0.196, 0.434, 0.008],
        ],
        [0.030, 0.011],
        { peak: 0.55, flat: 4.4 },
      ),
      // Sternocostal head: the sheet from the sternum and costal cartilages,
      // rising as it converges on the bicipital groove. The sternum face is
      // z 0.181–0.208 at y 1.22 with skin at 0.222, and the lower fibres twist
      // to insert highest, so the path rises from the costal margin.
      ...belly(
        [
          [0.026, 0.330, 0.117],
          [0.042, 0.360, 0.112],
          [0.084, 0.392, 0.094],
          [0.132, 0.412, 0.064],
          [0.190, 0.428, 0.018],
        ],
        [0.040, 0.013],
        { peak: 0.42, flat: 5.2 },
      ),
    ],
  }),
  muscle({
    id: 'pectoralis-minor',
    name: 'Pectoralis minor',
    latin: 'Musculus pectoralis minor',
    region: 'thorax',
    location: 'Deep to pectoralis major, from the third to fifth ribs to the coracoid process of the scapula.',
    functions: [
      'Draws the scapula forward and downward against the thoracic wall',
      'With the scapula fixed, elevates the third to fifth ribs in forced inspiration',
    ],
    description:
      'Pectoralis minor is a thin triangular muscle that lies deep to pectoralis major and forms most of the anterior wall of the axilla. It arises by slips from the third, fourth and fifth ribs near their costal cartilages and converges on the medial border and upper surface of the coracoid process. The axillary artery and the cords of the brachial plexus pass behind it, so its tendon is used as the landmark that divides the axillary artery into three parts.',
    attributes: [
      { label: 'Origin', value: 'Third to fifth ribs near their costal cartilages, and the fascia over the intercostal muscles' },
      { label: 'Insertion', value: 'Medial border and upper surface of the coracoid process of the scapula' },
      { label: 'Action', value: 'Draws the scapula forward and downward; elevates the ribs when the scapula is fixed' },
      { label: 'Innervation', value: 'Medial pectoral nerve, C8–T1' },
    ],
    facts: [
      'The axillary artery is described in three parts relative to pectoralis minor: above, behind and below the muscle.',
      'A tight pectoralis minor can produce neurogenic thoracic outlet symptoms by narrowing the costocoracoid space.',
    ],
    relations: [
      { id: 'rib-cage', kind: 'attaches-to' },
      { id: 'scapula', kind: 'attaches-to' },
      { id: 'pectoralis-major', kind: 'adjacent' },
      { id: 'brachial-plexus', kind: 'adjacent' },
    ],
    parts: [],
  }),
  muscle({
    id: 'latissimus-dorsi',
    name: 'Latissimus dorsi',
    latin: 'Musculus latissimus dorsi',
    region: 'thorax',
    location: 'A broad sheet covering the lower back and flank, converging toward the armpit.',
    functions: [
      'Extends, adducts and medially rotates the arm',
      'Raises the body toward the arms in climbing',
    ],
    description:
      'Latissimus dorsi is the widest muscle of the body, sweeping from the lower spine, thoracolumbar fascia and iliac crest across the back to a tendon that twists into the floor of the bicipital groove. It forms the bulk of the posterior axillary fold, and its lower border runs obliquely across the back where it can be felt. The thoracodorsal nerve and vessels run on its deep surface.',
    attributes: [
      { label: 'Origin', value: 'Spinous processes of T7–T12, thoracolumbar fascia, iliac crest and the lower three or four ribs' },
      { label: 'Insertion', value: 'Floor of the intertubercular groove of the humerus, via a twisted tendon' },
      { label: 'Action', value: 'Extends, adducts and medially rotates the humerus; raises the trunk toward the arms' },
      { label: 'Innervation', value: 'Thoracodorsal nerve, C6–C8, from the posterior cord' },
      { label: 'Blood supply', value: 'Thoracodorsal artery, with perforating branches of the posterior intercostal arteries' },
    ],
    facts: [
      'The thoracodorsal nerve and vessels run on its deep surface and provide the pedicle for the latissimus dorsi flap used in breast reconstruction.',
      'Together with teres major it forms the posterior axillary fold.',
    ],
    relations: [
      { id: 'thoracic-spine', kind: 'attaches-to' },
      { id: 'lumbar-spine', kind: 'attaches-to' },
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'scapula', kind: 'adjacent' },
    ],
    parts: [
      // The sheet from the thoracolumbar fascia up and laterally into the axilla.
      ...belly(
        [
          [0.03, 0.06, -0.078],
          [0.062, 0.16, -0.086],
          [0.098, 0.27, -0.08],
          [0.128, 0.36, -0.062],
          [0.152, 0.42, -0.036],
        ],
        [0.07, 0.016],
        { peak: 0.42, flat: 4.6 },
      ),
      // The twisted tendon into the bicipital groove.
      tendon(
        [
          [0.152, 0.42, -0.036],
          [0.168, 0.43, -0.014],
          [0.178, 0.428, 0.006],
        ],
        0.012,
      ),
    ],
  }),
  muscle({
    id: 'trapezius',
    name: 'Trapezius',
    latin: 'Musculus trapezius',
    region: 'thorax',
    location:
      'A large diamond over the back of the neck and thorax, from the occiput and vertebral spines to the clavicle, acromion and scapular spine.',
    functions: [
      'Upper fibres elevate the scapula; middle fibres retract it; lower fibres depress it',
      'Upper and lower fibres rotate the scapula upward together, which is what allows the arm to reach overhead',
    ],
    description:
      'Trapezius is a flat triangular sheet covering the back of the neck and upper thorax, forming the ridge of the shoulder with the clavicle. Its upper fibres descend from the occiput and nuchal ligament, its middle fibres run horizontally from the thoracic spines, and its lower fibres ascend from the lower thoracic spines. The accessory nerve supplies it, which is why a neck dissection that stretches the nerve causes shoulder droop and winging.',
    attributes: [
      { label: 'Origin', value: 'Occipital bone, nuchal ligament, and the spinous processes of C7–T12' },
      { label: 'Insertion', value: 'Lateral third of the clavicle, acromion and spine of the scapula' },
      { label: 'Action', value: 'Elevates, retracts and depresses the scapula; upper and lower fibres rotate it upward' },
      { label: 'Innervation', value: 'Accessory nerve (XI) for motor supply, with proprioceptive fibres from C3–C4' },
      { label: 'Blood supply', value: 'Transverse cervical and dorsal scapular arteries' },
    ],
    facts: [
      'The spinal accessory nerve runs superficially in the posterior triangle of the neck, where it is at risk during lymph node biopsy.',
      'Trapezius palsy produces a characteristic droop of the shoulder and difficulty abducting the arm above 90°.',
    ],
    relations: [
      { id: 'occipital-bone', kind: 'attaches-to' },
      { id: 'cervical-spine', kind: 'attaches-to' },
      { id: 'thoracic-spine', kind: 'attaches-to' },
      { id: 'clavicle', kind: 'attaches-to' },
      { id: 'scapula', kind: 'attaches-to' },
    ],
    parts: [
      // Upper fibres: occiput/neck -> lateral clavicle and acromion.
      ...belly(
        [
          [0.022, 0.56, -0.056],
          [0.058, 0.52, -0.052],
          [0.098, 0.492, -0.038],
          [0.138, 0.478, -0.018],
        ],
        [0.026, 0.012],
        { peak: 0.4, flat: 4 },
      ),
      // Middle fibres: thoracic spines -> scapular spine.
      ...belly(
        [
          [0.014, 0.36, -0.082],
          [0.052, 0.4, -0.078],
          [0.096, 0.44, -0.064],
          [0.132, 0.468, -0.048],
        ],
        [0.03, 0.011],
        { peak: 0.45, flat: 4.4 },
      ),
      // Lower fibres: lower thoracic spines -> medial scapular spine.
      ...belly(
        [
          [0.012, 0.18, -0.084],
          [0.044, 0.26, -0.086],
          [0.078, 0.36, -0.082],
          [0.104, 0.444, -0.07],
        ],
        [0.028, 0.01],
        { peak: 0.5, flat: 4.2 },
      ),
    ],
  }),
  muscle({
    id: 'rhomboid-major',
    name: 'Rhomboid major',
    latin: 'Musculus rhomboideus major',
    region: 'thorax',
    location: 'Deep to trapezius, from the thoracic spines to the medial border of the scapula.',
    functions: ['Retracts the scapula and rotates it downward', 'Holds the medial border of the scapula against the chest wall'],
    description:
      'Rhomboid major is a flat quadrilateral sheet deep to trapezius, running from the spinous processes of T2 to T5 down and laterally to the medial border of the scapula below the spine. It works with rhomboid minor above it and with trapezius to brace the scapula during pulling and rowing. Weakness of the rhomboids, as in long thoracic nerve palsy, allows the medial border to lift away from the ribs as scapular winging.',
    attributes: [
      { label: 'Origin', value: 'Spinous processes of T2–T5 and the supraspinous ligament' },
      { label: 'Insertion', value: 'Medial border of the scapula, from the root of the spine to the inferior angle' },
      { label: 'Action', value: 'Retracts and downwardly rotates the scapula; fixes it to the thoracic wall' },
      { label: 'Innervation', value: 'Dorsal scapular nerve, C4–C5' },
    ],
    facts: [
      'The dorsal scapular nerve pierces the middle scalene and then runs deep to the rhomboids, where it can be compressed.',
      'Rhomboid and trapezius together produce the retraction used in rowing and archery.',
    ],
    relations: [
      { id: 'thoracic-spine', kind: 'attaches-to' },
      { id: 'scapula', kind: 'attaches-to' },
      { id: 'trapezius', kind: 'adjacent' },
    ],
    parts: [],
  }),
  muscle({
    id: 'rhomboid-minor',
    name: 'Rhomboid minor',
    latin: 'Musculus rhomboideus minor',
    region: 'thorax',
    location: 'Above rhomboid major, from the lower cervical spines to the root of the scapular spine.',
    functions: ['Retracts and downwardly rotates the scapula', 'Steadies the scapula against the chest wall'],
    description:
      'Rhomboid minor is a small cylindrical muscle that lies between the nuchal ligament and the seventh cervical and first thoracic spines above, and the root of the spine of the scapula below. It is separated from rhomboid major by a small gap and is often fused with it. Its action duplicates the upper part of rhomboid major, and both are supplied by the dorsal scapular nerve.',
    attributes: [
      { label: 'Origin', value: 'Nuchal ligament and the spinous processes of C7 and T1' },
      { label: 'Insertion', value: 'Root of the spine of the scapula and the adjacent medial border' },
      { label: 'Action', value: 'Retracts and downwardly rotates the scapula' },
      { label: 'Innervation', value: 'Dorsal scapular nerve, C4–C5' },
    ],
    relations: [
      { id: 'cervical-spine', kind: 'attaches-to' },
      { id: 'thoracic-spine', kind: 'attaches-to' },
      { id: 'scapula', kind: 'attaches-to' },
      { id: 'rhomboid-major', kind: 'functional' },
    ],
    parts: [],
  }),
  muscle({
    id: 'serratus-anterior',
    name: 'Serratus anterior',
    latin: 'Musculus serratus anterior',
    region: 'thorax',
    location:
      'Wraps around the lateral chest wall from the upper eight or nine ribs to the medial border of the scapula, forming the medial wall of the axilla.',
    functions: [
      'Protracts the scapula and holds its medial border against the rib cage',
      'Rotates the scapula upward with trapezius, which lifts the arm above shoulder height',
    ],
    description:
      'Serratus anterior is a broad sheet of muscle with a series of fleshy digitations from the first eight or nine ribs. It passes deep to the scapula and inserts along its medial border, and its lowest slips are the strongest. It is the muscle tested by asking a patient to push against a wall: weakness, typically from a long thoracic nerve injury during axillary surgery, produces winging of the scapula.',
    attributes: [
      { label: 'Origin', value: 'Lateral surfaces of the upper eight or nine ribs' },
      { label: 'Insertion', value: 'Anterior surface of the medial border of the scapula, from the superior angle to the inferior angle' },
      { label: 'Action', value: 'Protracts the scapula and rotates it upward; keeps the medial border against the thorax' },
      { label: 'Innervation', value: 'Long thoracic nerve, C5–C7' },
      { label: 'Blood supply', value: 'Lateral thoracic artery and the thoracodorsal artery' },
    ],
    facts: [
      'The long thoracic nerve runs on the surface of the muscle and is injured by axillary lymph node dissection, producing winging.',
      'Serratus anterior is nicknamed the "boxer muscle" because protraction is the movement of a punch.',
    ],
    relations: [
      { id: 'rib-cage', kind: 'attaches-to' },
      { id: 'scapula', kind: 'attaches-to' },
      { id: 'latissimus-dorsi', kind: 'functional' },
    ],
    parts: [],
  }),
  muscle({
    id: 'subclavius',
    name: 'Subclavius',
    latin: 'Musculus subclavius',
    region: 'thorax',
    location: 'A small muscle under the clavicle, from the first rib and its cartilage to the middle third of the clavicle.',
    functions: ['Depresses the clavicle and draws it medially', 'Protects the subclavian vessels and brachial plexus beneath it'],
    description:
      'Subclavius is a small, almost cylindrical muscle that runs from the first costal cartilage and the first rib up and laterally to a groove on the inferior surface of the middle third of the clavicle. It cushions the subclavian artery and the trunks of the brachial plexus against the clavicle, and it steadies the clavicle during shoulder movements. It is supplied by a small branch of the upper trunk of the brachial plexus.',
    attributes: [
      { label: 'Origin', value: 'First rib and its costal cartilage at the costochondral junction' },
      { label: 'Insertion', value: 'Subclavian groove on the inferior surface of the middle third of the clavicle' },
      { label: 'Action', value: 'Depresses the clavicle and draws it medially' },
      { label: 'Innervation', value: 'Nerve to subclavius, C5–C6, from the upper trunk of the brachial plexus' },
    ],
    facts: [
      'Subclavius protects the subclavian vessels, which is why a clavicular fracture rarely injures them directly.',
      'The muscle is separated from the clavicle by the subclavius bursa.',
    ],
    relations: [
      { id: 'clavicle', kind: 'attaches-to' },
      { id: 'first-rib', kind: 'attaches-to' },
      { id: 'brachial-plexus', kind: 'adjacent' },
    ],
    parts: [],
  }),
  muscle({
    id: 'levator-scapulae',
    name: 'Levator scapulae',
    latin: 'Musculus levator scapulae',
    region: 'neck',
    location: 'Posterolateral neck, from the transverse processes of C1–C4 to the superior angle of the scapula.',
    functions: ['Elevates the scapula', 'With the scapula fixed, laterally flexes the neck'],
    description:
      'Levator scapulae is a strap of muscle that descends from the transverse processes of the upper four cervical vertebrae to the medial border of the scapula above the root of the spine. It lies deep to trapezius and behind the prevertebral muscles. Because it attaches to the cervical spine, it couples neck side-bending with shoulder elevation, and a tight muscle contributes to the "shoulder-hiked" posture of neck pain.',
    attributes: [
      { label: 'Origin', value: 'Transverse processes of C1–C4' },
      { label: 'Insertion', value: 'Medial border of the scapula from the superior angle to the root of the spine' },
      { label: 'Action', value: 'Elevates the scapula and rotates it downward; laterally flexes the neck' },
      { label: 'Innervation', value: 'Dorsal scapular nerve (C5) and branches of the cervical plexus (C3–C4)' },
    ],
    facts: [
      'A cervical rib can pass through the scalene triangle and stretch the lower trunk of the brachial plexus against levator scapulae and the scalenes.',
    ],
    relations: [
      { id: 'cervical-spine', kind: 'attaches-to' },
      { id: 'scapula', kind: 'attaches-to' },
      { id: 'trapezius', kind: 'adjacent' },
    ],
    parts: [],
  }),
  muscle({
    id: 'biceps-brachii',
    name: 'Biceps brachii',
    latin: 'Musculus biceps brachii',
    region: 'upper-limb',
    location: 'On the front of the arm, between the shoulder and the elbow.',
    functions: [
      'Flexes the elbow, especially with the forearm supinated',
      'Supinates the forearm and weakly flexes the shoulder',
    ],
    description:
      'Biceps brachii has two heads. The long head arises from the supraglenoid tubercle and its tendon runs within the shoulder capsule and the intertubercular groove; the short head arises from the coracoid process. They join into a fusiform belly that inserts through a tendon onto the radial tuberosity and the bicipital aponeurosis, which blends into the forearm fascia. The belly forms the visible contour of the front of the arm.',
    attributes: [
      { label: 'Origin', value: 'Long head: supraglenoid tubercle. Short head: coracoid process of the scapula' },
      { label: 'Insertion', value: 'Radial tuberosity, with an aponeurotic expansion (bicipital aponeurosis) into the deep fascia of the forearm' },
      { label: 'Action', value: 'Flexes the elbow, supinates the forearm, and assists flexion of the shoulder' },
      { label: 'Innervation', value: 'Musculocutaneous nerve, C5–C6' },
      { label: 'Blood supply', value: 'Brachial artery muscular branches; the long head tendon is supplied by an anterior circumflex humeral branch' },
    ],
    facts: [
      'The bicipital aponeurosis covers the brachial artery and median nerve at the elbow, protecting them during venepuncture.',
      'Rupture of the long head tendon produces the "Popeye" deformity of the upper arm.',
    ],
    terminology: [
      { term: 'Bicipital aponeurosis', meaning: 'A triangular expansion of the biceps tendon that blends with the deep fascia of the forearm.' },
    ],
    relations: [
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'radius', kind: 'attaches-to' },
      { id: 'scapula', kind: 'attaches-to' },
      { id: 'shoulder-joint', kind: 'adjacent' },
      { id: 'triceps-brachii', kind: 'functional', note: 'Antagonist at the elbow' },
    ],
    parts: [
      // Long head belly, standing on the anterior humerus. Body z of the belly
      // centre is 0.101 at y 1.20 and 0.090 at y 1.08 (measured palm-side skin
      // z 0.118 / 0.110 with the humerus at 0.082 / 0.071), so the belly is
      // flattened onto the bone rather than bulging through the antecubital skin.
      ...belly(
        [
          [0.192, 0.418, 0.004],
          [0.198, 0.372, 0.001],
          [0.202, 0.328, -0.001],
          [0.206, 0.268, -0.004],
        ],
        [0.017, 0.014],
        { peak: 0.45, flat: 2.6 },
      ),
      // Short head belly, medial and slightly deeper.
      ...belly(
        [
          [0.176, 0.44, 0.012],
          [0.19, 0.396, 0.008],
          [0.196, 0.35, 0.004],
          [0.2, 0.288, -0.002],
        ],
        [0.015, 0.012],
        { peak: 0.4, flat: 2.6 },
      ),
      // Common tendon into the radial tuberosity.
      tendon(
        [
          [0.206, 0.268, -0.004],
          [0.209, 0.236, -0.006],
          [0.212, 0.212, -0.008],
        ],
        0.009,
      ),
    ],
  }),
  muscle({
    id: 'triceps-brachii',
    name: 'Triceps brachii',
    latin: 'Musculus triceps brachii',
    region: 'upper-limb',
    location: 'The back of the arm, extending from the scapula and humerus to the olecranon.',
    functions: ['Extends the elbow', 'The long head helps extend and adduct the shoulder'],
    description:
      'Triceps brachii has three heads. The long head arises from the infraglenoid tubercle and is the only part of the muscle that crosses the shoulder joint; the lateral and medial heads arise from the posterior humerus, the medial one below the radial groove. All three converge on a tendon that inserts into the olecranon of the ulna. The radial nerve runs between the lateral and medial heads in the radial groove.',
    attributes: [
      { label: 'Origin', value: 'Long head: infraglenoid tubercle. Lateral head: posterior humerus above the radial groove. Medial head: posterior humerus below the radial groove' },
      { label: 'Insertion', value: 'Olecranon of the ulna and the antebrachial fascia' },
      { label: 'Action', value: 'Extends the elbow; the long head extends and adducts the shoulder' },
      { label: 'Innervation', value: 'Radial nerve, C6–C8' },
    ],
    facts: [
      'The medial head lies deep and is active in all forms of extension, even when the lateral head is silent during a slow extension.',
      'The radial nerve runs between the lateral and medial heads, so midshaft humeral fractures can weaken extension.',
    ],
    relations: [
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'ulna', kind: 'attaches-to' },
      { id: 'scapula', kind: 'attaches-to' },
      { id: 'biceps-brachii', kind: 'functional' },
    ],
    parts: [
      // Posterior humerus, centred behind the bone (body z 0.03 at y 1.20 down
      // to 0.025 at y 1.06; the humerus posterior face is z 0.061-0.079).
      ...belly(
        [
          [0.198, 0.42, 0.0],
          [0.206, 0.37, -0.002],
          [0.21, 0.32, 0.0],
          [0.212, 0.272, 0.004],
        ],
        [0.019, 0.016],
        { peak: 0.45 },
      ),
      tendon(
        [
          [0.212, 0.272, 0.004],
          [0.213, 0.244, 0.008],
          [0.212, 0.226, 0.012],
        ],
        0.011,
      ),
    ],
  }),
  muscle({
    id: 'brachialis',
    name: 'Brachialis',
    latin: 'Musculus brachialis',
    region: 'upper-limb',
    location: 'On the front of the lower humerus, under the biceps, crossing the elbow to the ulna.',
    functions: ['The main flexor of the elbow in all forearm positions', 'Stabilises the elbow against anterior displacement of the ulna'],
    description:
      'Brachialis arises from the lower half of the anterior humerus and from the medial and lateral intermuscular septa, and inserts on the coronoid process and tuberosity of the ulna. It lies deep to biceps brachii and is the strongest pure flexor of the elbow, because its line of pull does not depend on whether the forearm is pronated or supinated. The musculocutaneous nerve supplies it, with a contribution from the radial nerve to the lateral part.',
    attributes: [
      { label: 'Origin', value: 'Lower half of the anterior surface of the humerus and the medial and lateral intermuscular septa' },
      { label: 'Insertion', value: 'Coronoid process and tuberosity of the ulna' },
      { label: 'Action', value: 'Flexes the elbow in all positions of the forearm' },
      { label: 'Innervation', value: 'Musculocutaneous nerve (C5–C6), with a small radial nerve contribution' },
    ],
    facts: [
      'Because it inserts on the ulna, brachialis flexes the elbow even when the forearm is fully pronated, unlike biceps.',
      'Its lateral part is sometimes described as a separate muscle, brachialis lateralis.',
    ],
    relations: [
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'ulna', kind: 'attaches-to' },
      { id: 'elbow-joint', kind: 'adjacent' },
      { id: 'biceps-brachii', kind: 'adjacent' },
    ],
    parts: [],
  }),
  muscle({
    id: 'coracobrachialis',
    name: 'Coracobrachialis',
    latin: 'Musculus coracobrachialis',
    region: 'upper-limb',
    location: 'From the coracoid process, across the front of the axilla, to the medial humerus.',
    functions: ['Flexes and adducts the arm at the shoulder', 'Resists lateral displacement of the humeral head'],
    description:
      'Coracobrachialis is a slender muscle that shares the coracoid origin with the short head of biceps and passes down and laterally to insert on the medial surface of the humerus at the middle of its shaft. The musculocutaneous nerve pierces it, which is how the nerve reaches the front of the arm. It is a weak flexor and adductor but a useful landmark because the nerve and the brachial artery run close to it.',
    attributes: [
      { label: 'Origin', value: 'Tip of the coracoid process of the scapula, with the short head of biceps' },
      { label: 'Insertion', value: 'Middle of the medial surface of the humerus' },
      { label: 'Action', value: 'Flexes and adducts the arm; helps stabilise the humeral head' },
      { label: 'Innervation', value: 'Musculocutaneous nerve, C5–C7' },
    ],
    facts: [
      'The musculocutaneous nerve pierces coracobrachialis, so the muscle is a surgical landmark for the nerve.',
      'A tight coracobrachialis can entrap the musculocutaneous nerve and cause pain in the front of the arm.',
    ],
    relations: [
      { id: 'scapula', kind: 'attaches-to' },
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'median-nerve', kind: 'adjacent' },
    ],
    parts: [],
  }),
  muscle({
    id: 'anconeus',
    name: 'Anconeus',
    latin: 'Musculus anconeus',
    region: 'upper-limb',
    location: 'A small triangular muscle on the posterior lateral elbow, between the lateral epicondyle and the ulna.',
    functions: ['Assists extension of the elbow', 'Stabilises the elbow and the proximal radioulnar joint during pronation'],
    description:
      'Anconeus is a small triangular muscle that arises from the lateral epicondyle of the humerus and inserts on the lateral surface of the olecranon and the proximal posterior ulna. It is often described as a continuation of the medial head of triceps. Its role is debated, but it is agreed to assist extension and to steady the elbow, and it is supplied by the radial nerve.',
    attributes: [
      { label: 'Origin', value: 'Lateral epicondyle of the humerus' },
      { label: 'Insertion', value: 'Lateral surface of the olecranon and the proximal posterior surface of the ulna' },
      { label: 'Action', value: 'Assists extension of the elbow; stabilises the proximal radioulnar joint' },
      { label: 'Innervation', value: 'Radial nerve, C7–C8' },
    ],
    relations: [
      { id: 'humerus', kind: 'attaches-to' },
      { id: 'ulna', kind: 'attaches-to' },
      { id: 'elbow-joint', kind: 'adjacent' },
    ],
    parts: [],
  }),
]
