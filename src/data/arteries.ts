import type { Structure } from '@/types/anatomy'
import { TA, GRAYS, MOORE } from './refs'

/**
 * The appendicular arterial tree.
 *
 * BodyParts3D segments the limb and cervical arteries as named tubular parts —
 * "Left brachial artery", "Right popliteal artery", "Left common carotid
 * artery" — so these records draw the real lumen surface rather than a
 * reconstructed tube. The crosswalk maps each one to its exact (left|right)
 * names; the record itself is symmetric because the model contains both sides.
 *
 * The tree is deliberately parented into a hierarchy that follows the flow of
 * blood (aorta → subclavian → axillary → brachial → radial/ulnar), so the
 * sidebar and the knowledge graph can be walked in the direction a clinician
 * would describe the course. Every record still carries the full anatomical
 * description for the information panel.
 */
export const LIMB_ARTERIES: Structure[] = [
  {
    id: 'subclavian-artery',
    name: 'Subclavian artery',
    latin: 'Arteria subclavia',
    category: 'artery',
    system: 'cardiovascular',
    region: 'thorax',
    parentId: 'aorta',
    view: 'body',
    location:
      'Arches over the apex of the pleura and the first rib behind the scalenus anterior, between the clavicle and the first rib, and continues as the axillary artery at the outer border of the first rib.',
    functions: [
      'Supplies the upper limb, the shoulder and the lower neck through the vertebral, internal thoracic and thyrocervical branches',
      'Carries the whole blood flow of the arm, so its occlusion produces arm claudication and a blood-pressure difference between the arms',
    ],
    description:
      'The subclavian artery arises on the right from the brachiocephalic trunk and on the left directly from the arch of the aorta. It is described in three parts by its relation to scalenus anterior: the first part gives the vertebral, internal thoracic and thyrocervical trunk; the second, behind the muscle, gives the costocervical trunk; and the third, beyond the muscle to the outer border of the first rib, gives the dorsal scapular artery and then becomes the axillary artery. It lies in a groove on the upper surface of the first rib, behind the subclavian vein, and is crossed by the phrenic nerve and the thoracic duct on the left.',
    attributes: [
      { label: 'Origin', value: 'Right: brachiocephalic trunk. Left: arch of the aorta' },
      { label: 'Branches', value: 'Vertebral, internal thoracic, thyrocervical trunk, costocervical trunk and dorsal scapular artery' },
      { label: 'Course', value: 'Divided into three parts by scalenus anterior; ends at the outer border of the first rib' },
      { label: 'Relations', value: 'Runs in a groove on the first rib behind the subclavian vein and the phrenic nerve' },
    ],
    facts: [
      'The left subclavian artery is the last branch of the aortic arch, and an aberrant right subclavian artery passing behind the oesophagus can cause dysphagia lusoria.',
      'Subclavian steal occurs when a proximal stenosis reverses flow down the vertebral artery, producing arm claudication and vertigo.',
    ],
    references: [TA, GRAYS, MOORE],
    relations: [
      { id: 'aorta', kind: 'part-of' },
      { id: 'brachiocephalic-artery', kind: 'part-of', note: 'On the right side' },
      { id: 'rib-cage', kind: 'adjacent' },
      { id: 'clavicle', kind: 'adjacent' },
      { id: 'brachial-artery', kind: 'functional', note: 'Continues as the axillary and then the brachial artery' },
    ],
    parts: [],
  },
  {
    id: 'brachiocephalic-artery',
    name: 'Brachiocephalic artery',
    latin: 'Truncus brachiocephalicus',
    scientificName: 'Innominate artery',
    category: 'artery',
    system: 'cardiovascular',
    region: 'thorax',
    parentId: 'aorta',
    view: 'body',
    location:
      'The first branch of the aortic arch, ascending obliquely to the right of the trachea before dividing into the right subclavian and right common carotid arteries behind the right sternoclavicular joint.',
    functions: [
      'Supplies the right side of the head, neck and upper limb',
      'Gives rise to the right common carotid and right subclavian arteries, so it carries all flow to the right arm and right cerebral hemisphere',
    ],
    description:
      'The brachiocephalic artery is the largest branch of the aortic arch and exists only on the right side. It arises from the convexity of the arch, ascends in front of the trachea and to the left of the right brachiocephalic vein, and divides at the level of the right sternoclavicular joint into the right subclavian and right common carotid arteries. Because it lies immediately behind the manubrium, it is the vessel compressed by a retrosternal goitre and the one that can be injured in a median sternotomy.',
    attributes: [
      { label: 'Origin', value: 'Convexity of the aortic arch, as its first and largest branch' },
      { label: 'Termination', value: 'Divides into the right subclavian and right common carotid arteries behind the right sternoclavicular joint' },
      { label: 'Course', value: 'Ascends obliquely upward and to the right, in front of the trachea' },
      { label: 'Relations', value: 'Lies behind the manubrium and the left brachiocephalic vein, in front of the trachea' },
    ],
    facts: [
      'It is the only great vessel of the arch that normally gives no branch to the left side, because the left common carotid and left subclavian arise directly from the arch.',
      'A brachiocephalic artery aneurysm presents as a pulsatile right supraclavicular swelling and can compress the trachea.',
    ],
    references: [TA, GRAYS, MOORE],
    relations: [
      { id: 'aorta', kind: 'part-of' },
      { id: 'subclavian-artery', kind: 'part-of', note: 'On the right side' },
      { id: 'common-carotid-artery', kind: 'part-of', note: 'On the right side' },
      { id: 'trachea', kind: 'adjacent' },
      { id: 'sternum', kind: 'adjacent' },
    ],
    parts: [],
  },
  {
    id: 'common-carotid-artery',
    name: 'Common carotid artery',
    latin: 'Arteria carotis communis',
    category: 'artery',
    system: 'cardiovascular',
    region: 'neck',
    parentId: 'aorta',
    view: 'body',
    location:
      'Ascends in the carotid sheath on either side of the trachea and larynx from the arch or the brachiocephalic artery to the upper border of the thyroid cartilage, where it divides into the internal and external carotid arteries.',
    functions: [
      'Supplies the head and neck, and is the vessel whose pulse is palpated beside the larynx',
      'Its bifurcation is the site of the atheromatous plaque that causes embolic stroke in the territory of the middle cerebral artery',
    ],
    description:
      'The common carotid artery arises on the left from the aortic arch and on the right from the brachiocephalic artery. It runs upward in the carotid sheath with the internal jugular vein laterally and the vagus nerve behind, and divides at the level of the upper border of the thyroid cartilage (about C4) into the internal carotid, which has no branches in the neck and supplies the brain and the eye, and the external carotid, which supplies the face and scalp. At the bifurcation the vessel is dilated as the carotid sinus, a baroreceptor, and the carotid body, a chemoreceptor, sits in the crotch.',
    attributes: [
      { label: 'Origin', value: 'Left: aortic arch. Right: brachiocephalic artery' },
      { label: 'Termination', value: 'Bifurcates into the internal and external carotid arteries at the upper border of the thyroid cartilage (C4)' },
      { label: 'Sheath', value: 'Lies in the carotid sheath with the internal jugular vein laterally and the vagus nerve posteriorly' },
      { label: 'Receptors', value: 'Carotid sinus (baroreceptor) at the bifurcation and the carotid body (chemoreceptor) in its crotch' },
    ],
    facts: [
      'The carotid sinus massage slows the heart through the glossopharyngeal nerve, which is why it can terminate a supraventricular tachycardia.',
      'The common carotid is the vessel compressed in a carotid sinus syncope and the one imaged in a carotid Doppler study.',
    ],
    references: [TA, GRAYS, MOORE],
    relations: [
      { id: 'aorta', kind: 'part-of' },
      { id: 'brachiocephalic-artery', kind: 'part-of', note: 'On the right side' },
      { id: 'thyroid', kind: 'adjacent' },
      { id: 'trachea', kind: 'adjacent' },
      { id: 'vagus-nerve', kind: 'adjacent' },
      { id: 'sternocleidomastoid', kind: 'adjacent' },
    ],
    parts: [],
  },
  {
    id: 'vertebral-artery',
    name: 'Vertebral artery',
    latin: 'Arteria vertebralis',
    category: 'artery',
    system: 'cardiovascular',
    region: 'neck',
    parentId: 'subclavian-artery',
    view: 'body',
    location:
      'The first branch of the subclavian artery, ascending through the foramina transversaria of C6 to C1 and then through the foramen magnum to join the opposite vertebral artery as the basilar artery.',
    functions: [
      'Supplies the upper cervical spinal cord, the cerebellum and the posterior cerebral territory through the vertebrobasilar system',
      'Contributes to the circle of Willis and provides a collateral route to the brain when the carotid system fails',
    ],
    description:
      'The vertebral artery arises from the first part of the subclavian artery and is divided into four parts. The first runs from its origin to the foramen transversarium of C6; the second ascends through the foramina transversaria of C6 to C1; the third loops laterally and medially around the lateral mass of the atlas; and the fourth pierces the dura and ascends through the foramen magnum to unite with its fellow at the lower border of the pons as the basilar artery. It gives the anterior and posterior spinal arteries and the posterior inferior cerebellar artery, which supplies the lateral medulla.',
    attributes: [
      { label: 'Origin', value: 'First part of the subclavian artery' },
      { label: 'Course', value: 'Four parts: pre-foraminal, foraminal (C6–C1), atlantic and intracranial' },
      { label: 'Branches', value: 'Anterior and posterior spinal arteries, posterior inferior cerebellar artery and meningeal branches' },
      { label: 'Termination', value: 'Joins the opposite vertebral artery to form the basilar artery at the lower border of the pons' },
    ],
    facts: [
      'The third part of the vertebral artery is at risk during a fracture of the atlas or a posterior cervical approach, which is why C1–C2 fixation is planned around it.',
      'Vertebral artery dissection after neck manipulation or trauma is a recognised cause of posterior circulation stroke in young adults.',
    ],
    references: [TA, GRAYS, MOORE],
    relations: [
      { id: 'subclavian-artery', kind: 'part-of' },
      { id: 'basilar-artery', kind: 'part-of' },
      { id: 'cervical-spine', kind: 'adjacent' },
      { id: 'spinal-cord', kind: 'supplies' },
      { id: 'cerebellum', kind: 'supplies' },
    ],
    parts: [],
  },
  {
    id: 'femoral-artery',
    name: 'Femoral artery',
    latin: 'Arteria femoralis',
    category: 'artery',
    system: 'cardiovascular',
    region: 'lower-limb',
    parentId: 'external-iliac-artery',
    view: 'body',
    location:
      'Enters the thigh behind the midpoint of the inguinal ligament and descends in the femoral triangle and the adductor canal to the adductor hiatus, where it becomes the popliteal artery.',
    functions: [
      'Supplies the whole lower limb below the inguinal ligament, through its deep and superficial branches',
      'Its pulse at the mid-inguinal point is the standard site for assessing peripheral perfusion and for arterial access',
    ],
    description:
      'The femoral artery is the continuation of the external iliac artery below the inguinal ligament. In the femoral triangle it lies between the femoral nerve laterally and the femoral vein medially, with the femoral head and the capsule of the hip joint behind it. Its main branch, the profunda femoris (deep artery of the thigh), arises about 4 cm below the ligament and supplies the thigh through the perforating arteries. The femoral artery then passes into the adductor canal between vastus medialis and the adductor longus and magnus, and leaves through the adductor hiatus to become the popliteal artery. Because it is superficial in the femoral triangle, it is the vessel that is catheterised and the one that is injured in a femoral fracture.',
    attributes: [
      { label: 'Origin', value: 'Continuation of the external iliac artery at the midpoint of the inguinal ligament' },
      { label: 'Branches', value: 'Profunda femoris, superficial epigastric, superficial circumflex iliac, superficial external pudendal and descending genicular arteries' },
      { label: 'Course', value: 'Femoral triangle, then the adductor canal, ending at the adductor hiatus' },
      { label: 'Continuation', value: 'Becomes the popliteal artery as it passes through the adductor hiatus' },
    ],
    facts: [
      'The femoral pulse is the most reliable peripheral pulse, because the vessel is palpable over the femoral head at the mid-inguinal point.',
      'A femoral artery puncture above the inguinal ligament risks retroperitoneal haemorrhage, because the vessel is then outside the femoral sheath.',
    ],
    references: [TA, GRAYS, MOORE],
    relations: [
      { id: 'external-iliac-artery', kind: 'part-of' },
      { id: 'popliteal-artery', kind: 'part-of' },
      { id: 'femur', kind: 'adjacent' },
      { id: 'hip-joint', kind: 'adjacent' },
      { id: 'sartorius', kind: 'adjacent' },
      { id: 'adductor-longus', kind: 'adjacent' },
    ],
    parts: [],
  },
  {
    id: 'external-iliac-artery',
    name: 'External iliac artery',
    latin: 'Arteria iliaca externa',
    category: 'artery',
    system: 'cardiovascular',
    region: 'pelvis',
    parentId: 'common-iliac-artery',
    view: 'body',
    location:
      'Runs along the medial border of psoas major from the bifurcation of the common iliac artery to the midpoint of the inguinal ligament, where it becomes the femoral artery.',
    functions: [
      'Supplies the lower abdominal wall, the iliacus and psoas, and the whole lower limb through the femoral artery',
      'Gives the inferior epigastric artery, which is the landmark of the deep inguinal ring and an important collateral in aortic occlusion',
    ],
    description:
      'The external iliac artery is the larger of the two terminal branches of the common iliac artery. It descends along the medial border of psoas major, in the groove between the muscle and the pelvic brim, and is crossed by the genitofemoral nerve and the ureter, and on the left by the sigmoid colon. Just above the inguinal ligament it gives the inferior epigastric and deep circumflex iliac arteries, then passes under the ligament to become the femoral artery. Its relations explain why it is exposed through a lower abdominal incision and why it is the inflow vessel for a femoral bypass.',
    attributes: [
      { label: 'Origin', value: 'Bifurcation of the common iliac artery in front of the sacroiliac joint' },
      { label: 'Branches', value: 'Inferior epigastric and deep circumflex iliac arteries' },
      { label: 'Course', value: 'Along the medial border of psoas major to the midpoint of the inguinal ligament' },
      { label: 'Continuation', value: 'Becomes the femoral artery deep to the inguinal ligament' },
    ],
    facts: [
      'The inferior epigastric artery marks the medial edge of the deep inguinal ring, and its relation to the rectus sheath defines the arcuate line.',
      'The external iliac artery is the inflow for an iliofemoral or femorofemoral bypass graft.',
    ],
    references: [TA, GRAYS, MOORE],
    relations: [
      { id: 'common-iliac-artery', kind: 'part-of' },
      { id: 'femoral-artery', kind: 'part-of' },
      { id: 'pelvis', kind: 'adjacent' },
      { id: 'psoas-major', kind: 'adjacent' },
      { id: 'bladder', kind: 'adjacent' },
    ],
    parts: [],
  },
  {
    id: 'common-iliac-artery',
    name: 'Common iliac artery',
    latin: 'Arteria iliaca communis',
    category: 'artery',
    system: 'cardiovascular',
    region: 'pelvis',
    parentId: 'aorta',
    view: 'body',
    location:
      'Runs from the bifurcation of the aorta at L4 down and laterally in front of the sacroiliac joint, where it divides into the external and internal iliac arteries.',
    functions: [
      'Distributes the whole blood flow of the pelvis and lower limb between the internal and external iliac arteries',
      'Its bifurcation is the site of atheromatous disease in Leriche syndrome, which produces buttock and thigh claudication',
    ],
    description:
      'The common iliac artery arises as one of the two terminal branches of the abdominal aorta at the level of L4, in front of the left side of the body of that vertebra. It descends laterally and anteriorly along the medial border of psoas major, crossed by the ureter and the sympathetic plexus, and divides in front of the sacroiliac joint into the external iliac artery, which supplies the lower limb, and the internal iliac artery, which supplies the pelvic viscera, the gluteal region and the perineum. Because the right common iliac is crossed by the left common iliac vein, it is the vessel compressed in May–Thurner syndrome.',
    attributes: [
      { label: 'Origin', value: 'Bifurcation of the abdominal aorta at L4' },
      { label: 'Termination', value: 'Divides into the external and internal iliac arteries in front of the sacroiliac joint' },
      { label: 'Course', value: 'Descends laterally along the medial border of psoas major' },
      { label: 'Relations', value: 'Crossed anteriorly by the ureter and, on the right, by the left common iliac vein' },
    ],
    facts: [
      'Occlusion of both common iliac arteries produces Leriche syndrome: buttock and thigh claudication, absent femoral pulses and erectile dysfunction.',
      'The right common iliac artery is compressed between the aorta and the left common iliac vein in May–Thurner syndrome, causing left leg swelling.',
    ],
    references: [TA, GRAYS, MOORE],
    relations: [
      { id: 'aorta', kind: 'part-of' },
      { id: 'external-iliac-artery', kind: 'part-of' },
      { id: 'internal-iliac-artery', kind: 'part-of' },
      { id: 'lumbar-spine', kind: 'adjacent' },
      { id: 'ureters', kind: 'adjacent' },
    ],
    parts: [],
  },
  {
    id: 'internal-iliac-artery',
    name: 'Internal iliac artery',
    latin: 'Arteria iliaca interna',
    category: 'artery',
    system: 'cardiovascular',
    region: 'pelvis',
    parentId: 'common-iliac-artery',
    view: 'body',
    location:
      'Descends into the pelvis in front of the sacroiliac joint and divides into anterior and posterior trunks that supply the pelvic viscera, the gluteal region and the perineum.',
    functions: [
      'Supplies the pelvic organs, the bladder, the rectum and the reproductive organs, as well as the gluteal muscles and the perineum',
      'Its branches are the target of uterine artery embolisation for fibroids and of internal iliac artery ligation for pelvic haemorrhage',
    ],
    description:
      'The internal iliac artery is the smaller but more important terminal branch of the common iliac artery for the viscera. It passes into the pelvis and divides, usually about 4 cm from its origin, into an anterior trunk (vesical, rectal, uterine or prostatic, obturator, internal pudendal and inferior gluteal arteries) and a posterior trunk (iliolumbar, lateral sacral and superior gluteal arteries). It lies in front of the sacroiliac joint, medial to the external iliac vein, and is crossed by the ureter. Its rich anastomoses with the contralateral side and with the inferior mesenteric artery explain why pelvic organs survive unilateral ligation.',
    attributes: [
      { label: 'Origin', value: 'Bifurcation of the common iliac artery in front of the sacroiliac joint' },
      { label: 'Branches', value: 'Anterior trunk: vesical, rectal, uterine or prostatic, obturator, internal pudendal and inferior gluteal. Posterior trunk: iliolumbar, lateral sacral and superior gluteal' },
      { label: 'Course', value: 'Descends into the pelvis and divides into anterior and posterior trunks' },
      { label: 'Anastomoses', value: 'Crosses the midline with its fellow and connects with the inferior mesenteric and external iliac territories' },
    ],
    facts: [
      'The uterine artery crosses the ureter above the lateral vaginal fornix, the classic "water under the bridge" relationship.',
      'Bilateral internal iliac ligation can control obstetric haemorrhage because the pelvic anastomoses preserve perfusion.',
    ],
    references: [TA, GRAYS, MOORE],
    relations: [
      { id: 'common-iliac-artery', kind: 'part-of' },
      { id: 'bladder', kind: 'supplies' },
      { id: 'uterus', kind: 'supplies' },
      { id: 'prostate', kind: 'supplies' },
      { id: 'rectum', kind: 'supplies' },
      { id: 'gluteus-maximus', kind: 'supplies' },
    ],
    parts: [],
  },
  {
    id: 'brachial-artery',
    name: 'Brachial artery',
    latin: 'Arteria brachialis',
    category: 'artery',
    system: 'cardiovascular',
    region: 'upper-limb',
    parentId: 'subclavian-artery',
    view: 'body',
    location:
      'The continuation of the axillary artery at the lower border of teres major, running down the medial side of the arm in the brachial sheath to the cubital fossa, where it divides into the radial and ulnar arteries.',
    functions: [
      'Supplies the arm and, through its terminal branches, the whole forearm and hand',
      'Carries the pulse measured at the medial elbow and the pressure cuff used for every blood-pressure reading',
    ],
    description:
      'The brachial artery begins at the lower border of teres major and runs downward and slightly laterally along the medial border of biceps brachii, lying on the medial head of triceps and then on brachialis. It is accompanied by the median nerve, which crosses from lateral to medial in front of it, and by the basilic vein and the medial cutaneous nerve of the forearm. In the cubital fossa it lies medial to the biceps tendon and the bicipital aponeurosis and divides into the radial and ulnar arteries. Its chief branches are the profunda brachii (deep artery of the arm), the superior and inferior ulnar collateral arteries and the nutrient artery of the humerus.',
    attributes: [
      { label: 'Origin', value: 'Continuation of the axillary artery at the lower border of teres major' },
      { label: 'Branches', value: 'Profunda brachii, superior and inferior ulnar collateral and nutrient humeral arteries' },
      { label: 'Termination', value: 'Divides into the radial and ulnar arteries in the cubital fossa' },
      { label: 'Relations', value: 'Runs with the median nerve, which crosses in front of it, and with the basilic vein medially' },
    ],
    facts: [
      'The brachial artery is compressed against the humerus by the cuff of a sphygmomanometer, which is why the cuff is placed on the arm and not the forearm.',
      'A supracondylar fracture of the humerus can injure the brachial artery and produce Volkmann ischaemic contracture of the forearm.',
    ],
    references: [TA, GRAYS, MOORE],
    relations: [
      { id: 'subclavian-artery', kind: 'part-of' },
      { id: 'radial-artery', kind: 'part-of' },
      { id: 'ulnar-artery', kind: 'part-of' },
      { id: 'humerus', kind: 'adjacent' },
      { id: 'median-nerve', kind: 'adjacent' },
      { id: 'biceps-brachii', kind: 'adjacent' },
    ],
    parts: [],
  },
  {
    id: 'radial-artery',
    name: 'Radial artery',
    latin: 'Arteria radialis',
    category: 'artery',
    system: 'cardiovascular',
    region: 'upper-limb',
    parentId: 'brachial-artery',
    view: 'body',
    location:
      'Runs down the lateral side of the forearm from the cubital fossa to the wrist, where it passes over the scaphoid and trapezium into the anatomical snuffbox and the deep palmar arch.',
    functions: [
      'Supplies the lateral forearm and the deep palmar arch, and is the vessel palpated for the radial pulse',
      'Its superficial palmar branch completes the palmar arches, and its course over the distal radius is the standard site for arterial line insertion',
    ],
    description:
      'The radial artery is the smaller of the two terminal branches of the brachial artery but the more accessible. It descends along the lateral side of the forearm on the supinator, pronator teres, flexor digitorum superficialis, flexor pollicis longus and the pronator quadratus, covered by the brachioradialis and, in the distal third, only by skin and fascia. At the wrist it passes deep to the tendons of abductor pollicis longus and extensor pollicis brevis, through the anatomical snuffbox, and turns into the palm to form the deep palmar arch with the deep branch of the ulnar artery. The Allen test, used before harvest for a coronary bypass graft, checks that the ulnar artery can supply the hand alone.',
    attributes: [
      { label: 'Origin', value: 'One of the two terminal branches of the brachial artery in the cubital fossa' },
      { label: 'Course', value: 'Lateral forearm, then through the anatomical snuffbox to the deep palmar arch' },
      { label: 'Branches', value: 'Radial recurrent, palmar carpal, superficial palmar, princeps pollicis and radialis indicis arteries' },
      { label: 'Relations', value: 'Covered only by skin and fascia in the distal forearm; crossed by the tendons of the snuffbox' },
    ],
    facts: [
      'The radial pulse is the standard site for assessing rate and rhythm, because the artery lies directly on the radius.',
      'The radial artery is the preferred conduit for coronary artery bypass grafting, and the Allen test is done to protect the hand before harvest.',
    ],
    references: [TA, GRAYS, MOORE],
    relations: [
      { id: 'brachial-artery', kind: 'part-of' },
      { id: 'ulnar-artery', kind: 'functional', note: 'Completes the palmar arches' },
      { id: 'radius', kind: 'adjacent' },
      { id: 'scaphoid', kind: 'adjacent' },
      { id: 'brachioradialis', kind: 'adjacent' },
    ],
    parts: [],
  },
  {
    id: 'ulnar-artery',
    name: 'Ulnar artery',
    latin: 'Arteria ulnaris',
    category: 'artery',
    system: 'cardiovascular',
    region: 'upper-limb',
    parentId: 'brachial-artery',
    view: 'body',
    location:
      'Descends along the medial side of the forearm from the cubital fossa to the wrist, where it enters the palm superficial to the flexor retinaculum and forms the superficial palmar arch.',
    functions: [
      'Supplies the medial forearm and, through the superficial palmar arch, most of the blood to the fingers',
      'Its deep branch completes the deep palmar arch with the radial artery, which is the collateral that keeps the hand alive after radial harvest',
    ],
    description:
      'The ulnar artery is the larger of the two terminal branches of the brachial artery. It leaves the cubital fossa on the medial side, passes deep to pronator teres and then descends along the medial forearm between flexor digitorum superficialis and flexor carpi ulnaris, accompanied by the ulnar nerve in the distal half. At the wrist it lies lateral to the pisiform, superficial to the flexor retinaculum, and enters the palm in Guyon canal to form the superficial palmar arch. Its branches include the common interosseous artery, the ulnar recurrent arteries and the palmar and dorsal carpal branches.',
    attributes: [
      { label: 'Origin', value: 'One of the two terminal branches of the brachial artery in the cubital fossa' },
      { label: 'Course', value: 'Medial forearm, then Guyon canal to the superficial palmar arch' },
      { label: 'Branches', value: 'Common interosseous, ulnar recurrent, palmar and dorsal carpal, and deep palmar branches' },
      { label: 'Relations', value: 'Runs with the ulnar nerve in the distal forearm and lies superficial to the flexor retinaculum at the wrist' },
    ],
    facts: [
      'The ulnar artery is the dominant supply to the hand in most people, which is why a radial harvest is safe once the arch is shown to be complete.',
      'The ulnar artery and nerve enter the palm through Guyon canal, where a ganglion can compress the nerve and produce a claw hand.',
    ],
    references: [TA, GRAYS, MOORE],
    relations: [
      { id: 'brachial-artery', kind: 'part-of' },
      { id: 'radial-artery', kind: 'functional', note: 'Completes the palmar arches' },
      { id: 'ulna', kind: 'adjacent' },
      { id: 'pisiform', kind: 'adjacent' },
      { id: 'flexor-carpi-ulnaris', kind: 'adjacent' },
    ],
    parts: [],
  },
  {
    id: 'popliteal-artery',
    name: 'Popliteal artery',
    latin: 'Arteria poplitea',
    category: 'artery',
    system: 'cardiovascular',
    region: 'lower-limb',
    parentId: 'femoral-artery',
    view: 'body',
    location:
      'Runs down the back of the knee from the adductor hiatus to the lower border of popliteus, deep to the tibial nerve and the popliteal vein, where it divides into the anterior and posterior tibial arteries.',
    functions: [
      'Supplies the knee joint, the calf muscles and, through its terminal branches, the whole leg and foot',
      'Its deep position against the popliteal surface of the femur makes it the vessel most often injured in a knee dislocation',
    ],
    description:
      'The popliteal artery begins at the adductor hiatus and ends at the lower border of popliteus, where it divides into the anterior tibial artery and the tibioperoneal trunk. It lies on the popliteal surface of the femur, then on the capsule of the knee and the popliteus fascia, and is crossed superficially by the popliteal vein and then the tibial nerve from medial to lateral. It gives the superior, middle and inferior genicular arteries, which form the genicular anastomosis around the knee, and the sural arteries to the gastrocnemius. Because it is tethered by the genicular branches and lies directly on bone, a knee dislocation can tear it even when the fracture is minimal, so the pulses must be checked before and after reduction.',
    attributes: [
      { label: 'Origin', value: 'Continuation of the femoral artery at the adductor hiatus' },
      { label: 'Branches', value: 'Superior, middle and inferior genicular, sural, and the anterior tibial and tibioperoneal trunk' },
      { label: 'Course', value: 'Obliquely down the popliteal fossa from the adductor hiatus to the lower border of popliteus' },
      { label: 'Relations', value: 'Lies on the popliteal surface of the femur and the knee capsule, deep to the popliteal vein and tibial nerve' },
    ],
    facts: [
      'Knee dislocation tears the popliteal artery in up to a third of cases, which is why an ankle–brachial index and CT angiography are mandatory.',
      'The genicular anastomosis keeps the limb viable after popliteal ligation in some patients, but not reliably enough to rely on it.',
    ],
    references: [TA, GRAYS, MOORE],
    relations: [
      { id: 'femoral-artery', kind: 'part-of' },
      { id: 'anterior-tibial-artery', kind: 'part-of' },
      { id: 'posterior-tibial-artery', kind: 'part-of' },
      { id: 'femur', kind: 'adjacent' },
      { id: 'knee-joint', kind: 'adjacent' },
      { id: 'sciatic-nerve', kind: 'adjacent' },
    ],
    parts: [],
  },
  {
    id: 'anterior-tibial-artery',
    name: 'Anterior tibial artery',
    latin: 'Arteria tibialis anterior',
    category: 'artery',
    system: 'cardiovascular',
    region: 'lower-limb',
    parentId: 'popliteal-artery',
    view: 'body',
    location:
      'Passes forward through the interosseous membrane from the popliteal artery and descends on the anterior surface of the interosseous membrane to the ankle, where it becomes the dorsalis pedis artery.',
    functions: [
      'Supplies the anterior compartment of the leg, the ankle and, through the dorsalis pedis, the dorsum of the foot',
      'Its pulse on the dorsum of the foot is one of the two foot pulses used to assess peripheral perfusion',
    ],
    description:
      'The anterior tibial artery is the smaller terminal branch of the popliteal artery. It leaves the popliteal fossa by passing forward above the upper border of the interosseous membrane, then descends on the membrane between tibialis anterior medially and extensor digitorum longus and extensor hallucis longus laterally, together with the deep fibular nerve. It crosses the front of the ankle joint midway between the malleoli and becomes the dorsalis pedis artery. Because it lies in the tight anterior compartment, its occlusion in compartment syndrome is an early sign of muscle ischaemia.',
    attributes: [
      { label: 'Origin', value: 'Smaller terminal branch of the popliteal artery at the lower border of popliteus' },
      { label: 'Course', value: 'Through the interosseous membrane, then down the anterior compartment to the ankle' },
      { label: 'Branches', value: 'Posterior and anterior tibial recurrent, muscular, and medial and lateral malleolar arteries' },
      { label: 'Continuation', value: 'Becomes the dorsalis pedis artery at the front of the ankle' },
    ],
    facts: [
      'Absence of the dorsalis pedis pulse is normal in about one in ten people, so it must be compared with the posterior tibial pulse.',
      'The anterior tibial artery is the vessel exposed in an anterior compartment fasciotomy and the one that bleeds in a tibial plateau fracture.',
    ],
    references: [TA, GRAYS, MOORE],
    relations: [
      { id: 'popliteal-artery', kind: 'part-of' },
      { id: 'dorsalis-pedis-artery', kind: 'part-of' },
      { id: 'tibia', kind: 'adjacent' },
      { id: 'tibialis-anterior', kind: 'adjacent' },
      { id: 'extensor-hallucis-longus', kind: 'adjacent' },
    ],
    parts: [],
  },
  {
    id: 'posterior-tibial-artery',
    name: 'Posterior tibial artery',
    latin: 'Arteria tibialis posterior',
    category: 'artery',
    system: 'cardiovascular',
    region: 'lower-limb',
    parentId: 'popliteal-artery',
    view: 'body',
    location:
      'Descends on the back of the tibia deep to soleus and the deep flexors to the medial malleolus, where it divides into the medial and lateral plantar arteries beneath the flexor retinaculum.',
    functions: [
      'Supplies the posterior compartment of the leg and, through the plantar arteries, the sole of the foot and the toes',
      'Its pulse behind the medial malleolus is the most reliable foot pulse and the last to disappear in peripheral arterial disease',
    ],
    description:
      'The posterior tibial artery arises from the tibioperoneal trunk and descends obliquely on the posterior surface of the tibia, covered by soleus, tibialis posterior, flexor digitorum longus and flexor hallucis longus. It gives the fibular (peroneal) artery, which supplies the lateral compartment and the fibula, and the circumflex fibular and nutrient tibial arteries. At the ankle it passes behind the medial malleolus in the tarsal tunnel with the tibial nerve and the flexor tendons, and divides into the medial and lateral plantar arteries. The tarsal tunnel is unyielding, so swelling there compresses the tibial nerve and produces burning heel pain.',
    attributes: [
      { label: 'Origin', value: 'Tibioperoneal trunk, the continuation of the popliteal artery' },
      { label: 'Branches', value: 'Fibular (peroneal), circumflex fibular, nutrient tibial, and the medial and lateral plantar arteries' },
      { label: 'Course', value: 'Posterior surface of the tibia, then the tarsal tunnel behind the medial malleolus' },
      { label: 'Relations', value: 'Lies deep to soleus and the deep flexors, with the tibial nerve behind the medial malleolus' },
    ],
    facts: [
      'The posterior tibial pulse is the last foot pulse to be lost in peripheral arterial disease, so its absence is a late and serious sign.',
      'Tarsal tunnel syndrome compresses the tibial nerve under the flexor retinaculum and produces burning pain in the sole.',
    ],
    references: [TA, GRAYS, MOORE],
    relations: [
      { id: 'popliteal-artery', kind: 'part-of' },
      { id: 'tibia', kind: 'adjacent' },
      { id: 'flexor-retinaculum', kind: 'adjacent', note: 'The artery passes beneath its crural counterpart at the ankle' },
      { id: 'soleus', kind: 'adjacent' },
      { id: 'tibialis-posterior', kind: 'adjacent' },
    ],
    parts: [],
  },
  {
    id: 'dorsalis-pedis-artery',
    name: 'Dorsalis pedis artery',
    latin: 'Arteria dorsalis pedis',
    scientificName: 'Dorsal artery of the foot',
    category: 'artery',
    system: 'cardiovascular',
    region: 'lower-limb',
    parentId: 'anterior-tibial-artery',
    view: 'body',
    location:
      'Runs forward on the dorsum of the foot from the front of the ankle, lateral to the tendon of extensor hallucis longus, to the proximal end of the first intermetatarsal space, where it turns into the sole as the deep plantar artery.',
    functions: [
      'Supplies the dorsum of the foot and the extensor tendons, and joins the plantar arch to supply the toes',
      'Its palpable pulse on the dorsum of the foot is used to assess distal perfusion after ankle and foot trauma',
    ],
    description:
      'The dorsalis pedis artery is the continuation of the anterior tibial artery below the ankle joint. It passes forward over the navicular and the cuneiforms, between the tendons of extensor hallucis longus medially and extensor digitorum longus laterally, and gives the arcuate artery, the first dorsal metatarsal artery and the deep plantar artery. It is covered only by skin and fascia in its proximal part, which is why it is so easily palpated, and it lies immediately lateral to the tendon that is used as the landmark for a foot pulse.',
    attributes: [
      { label: 'Origin', value: 'Continuation of the anterior tibial artery at the front of the ankle' },
      { label: 'Course', value: 'Across the dorsum of the foot to the first intermetatarsal space' },
      { label: 'Branches', value: 'Arcuate, first dorsal metatarsal, deep plantar and tarsal arteries' },
      { label: 'Relations', value: 'Lies lateral to extensor hallucis longus and is covered only by skin and fascia proximally' },
    ],
    facts: [
      'The dorsalis pedis pulse is absent in roughly 10% of healthy people, so a missing pulse alone does not diagnose arterial disease.',
      'The artery is used as a free flap pedicle and is the site of the pedal pulse checked in a diabetic foot assessment.',
    ],
    references: [TA, GRAYS, MOORE],
    relations: [
      { id: 'anterior-tibial-artery', kind: 'part-of' },
      { id: 'talus', kind: 'adjacent' },
      { id: 'navicular', kind: 'adjacent' },
      { id: 'extensor-hallucis-longus', kind: 'adjacent' },
      { id: 'extensor-digitorum-longus', kind: 'adjacent' },
    ],
    parts: [],
  },
]
