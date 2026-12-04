import type { Structure } from '@/types/anatomy'
import { belly, muscle, strap, tendon } from './muscle-builder'

/**
 * Muscles of the abdominal wall and the posterior abdominal wall.
 *
 * These are the muscles that make the trunk read as a body rather than a
 * barrel: the rectus pair with its tendinous intersections, the three flat
 * sheets that wrap the flank, and the deep flexors of the hip that sit against
 * the lumbar spine. Rectus abdominis, transversus abdominis, the internal
 * oblique and quadratus lumborum are not segmented in the source dataset, so
 * they are drawn as swept sheets; the external oblique and psoas major exist
 * as real segments and carry no procedural parts.
 *
 * The flat sheets are authored with a high superellipse exponent and a wide,
 * thin section, so each is a curved aponeurotic plane rather than a sausage.
 */
export const TRUNK_MUSCLES: Structure[] = [
  muscle({
    id: 'rectus-abdominis',
    name: 'Rectus abdominis',
    latin: 'Musculus rectus abdominis',
    region: 'abdomen',
    location:
      'A paired vertical strap on the front of the abdomen, from the pubic crest to the fifth to seventh costal cartilages, separated at the midline by the linea alba.',
    functions: [
      'Flexes the trunk against resistance and raises the pelvis when the thorax is fixed',
      'Compresses the abdominal viscera and raises intra-abdominal pressure for coughing, defaecation and lifting',
      'Steadies the anterior abdominal wall and resists extension of the lumbar spine',
    ],
    description:
      'Rectus abdominis is a long flat strap on either side of the linea alba, divided by three or four tendinous intersections that fuse it to the anterior sheath and give the muscle its segmented appearance. It arises from the pubic crest and symphysis and inserts into the xiphoid process and the fifth to seventh costal cartilages. The muscle is enclosed in the rectus sheath, whose posterior wall disappears at the arcuate line about a third of the way up from the pubis, below which the muscle lies directly on the transversalis fascia.',
    attributes: [
      { label: 'Origin', value: 'Pubic crest and the front of the pubic symphysis' },
      { label: 'Insertion', value: 'Xiphoid process and the fifth to seventh costal cartilages' },
      { label: 'Action', value: 'Flexes the trunk, compresses the abdominal viscera, stabilises the pelvis and contributes to forced expiration' },
      { label: 'Innervation', value: 'Lower six thoracic anterior rami (T7–T12), entering the sheath from behind' },
      { label: 'Sheath', value: 'Anterior wall of the rectus sheath above the arcuate line, with the posterior wall absent below it' },
    ],
    facts: [
      'The tendinous intersections usually lie at the umbilicus, at the xiphoid and midway between, which is what creates the "six-pack" appearance.',
      'The arcuate line of Douglas marks the abrupt loss of the posterior rectus sheath and is a landmark in abdominal wall surgery and in the placement of drains.',
      'A rectus sheath haematoma below the arcuate line can spread widely, because there the muscle lies directly on transversalis fascia with nothing to confine it.',
    ],
    terminology: [
      { term: 'Linea alba', meaning: 'The midline fibrous raphe formed by the fused aponeuroses of the flat abdominal muscles.' },
      { term: 'Arcuate line', meaning: 'The curved lower edge of the posterior rectus sheath, below which only transversalis fascia lies behind the muscle.' },
    ],
    relations: [
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'rib-cage', kind: 'attaches-to' },
      { id: 'sternum', kind: 'attaches-to' },
      { id: 'diaphragm', kind: 'adjacent' },
      { id: 'external-oblique', kind: 'functional', note: 'Synergist in trunk flexion and in raising intra-abdominal pressure' },
    ],
    parts: [
      ...strap(
        [
          [0.018, 0.115, 0.086],
          [0.019, 0.155, 0.092],
          [0.02, 0.2, 0.094],
          [0.021, 0.25, 0.09],
          [0.022, 0.295, 0.082],
        ],
        [0.019, 0.013],
        3.6,
      ),
      // The xiphoid insertion, narrowing to a flat tendon.
      tendon(
        [
          [0.022, 0.295, 0.082],
          [0.019, 0.312, 0.076],
          [0.015, 0.322, 0.072],
        ],
        0.011,
      ),
    ],
  }),
  muscle({
    id: 'external-oblique',
    name: 'External oblique',
    latin: 'Musculus obliquus externus abdominis',
    region: 'abdomen',
    location:
      'The outermost flat muscle of the abdominal wall, running downward and forward from the lower eight ribs to the iliac crest, the pubis and the linea alba.',
    functions: [
      'Compresses and supports the abdominal viscera',
      'Rotates the trunk to the opposite side and laterally flexes it to the same side',
      'Its aponeurosis forms the inguinal ligament and part of the anterior wall of the inguinal canal',
    ],
    description:
      'External oblique is the largest and most superficial of the three flat abdominal muscles. Its muscular fibres run downward and forward from the outer surfaces of the lower eight ribs, interdigitating with serratus anterior above and latissimus dorsi behind, and end in an aponeurosis that passes in front of the rectus sheath to the linea alba. The lower border of the aponeurosis, rolled back on itself between the anterior superior iliac spine and the pubic tubercle, forms the inguinal ligament. Through the aponeurotic opening above the pubis pass the spermatic cord in the male and the round ligament of the uterus in the female.',
    attributes: [
      { label: 'Origin', value: 'Outer surfaces of the lower eight ribs, interdigitating with serratus anterior and latissimus dorsi' },
      { label: 'Insertion', value: 'Linea alba, pubic crest and tubercle, and the anterior two-thirds of the iliac crest' },
      { label: 'Action', value: 'Compresses the abdominal contents, flexes and rotates the trunk to the opposite side, and assists forced expiration' },
      { label: 'Innervation', value: 'Anterior rami of T7–T12 (thoraco-abdominal nerves)' },
      { label: 'Aponeurosis', value: 'Forms the inguinal ligament and the anterior wall of the inguinal canal, with the superficial inguinal ring above the pubis' },
    ],
    facts: [
      'The inguinal ligament is the thickened lower border of the external oblique aponeurosis, not a separate structure.',
      'The direction of the external oblique fibres is the same as that of the internal intercostal muscles, which is why the two are described together in comparative anatomy.',
    ],
    terminology: [
      { term: 'Linea semilunaris', meaning: 'The curved lateral edge of the rectus sheath, where the aponeuroses of the flat muscles meet the rectus.' },
      { term: 'Inguinal ligament', meaning: 'The rolled lower border of the external oblique aponeurosis, extending from the anterior superior iliac spine to the pubic tubercle.' },
    ],
    relations: [
      { id: 'rib-cage', kind: 'attaches-to' },
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'rectus-abdominis', kind: 'adjacent' },
      { id: 'latissimus-dorsi', kind: 'adjacent' },
      { id: 'serratus-anterior', kind: 'functional', note: 'Interdigitates at the lower ribs' },
    ],
    parts: [],
  }),
  muscle({
    id: 'internal-oblique',
    name: 'Internal oblique',
    latin: 'Musculus obliquus internus abdominis',
    region: 'abdomen',
    location:
      'The middle flat muscle of the abdominal wall, deep to the external oblique, running upward and forward from the iliac crest and inguinal ligament to the lower ribs and the linea alba.',
    functions: [
      'Compresses the abdomen and raises intra-abdominal pressure',
      'Rotates the trunk to the same side and laterally flexes it to the same side',
      'Its lower fibres form the roof of the inguinal canal and the conjoined tendon at the pubis',
    ],
    description:
      'Internal oblique lies between the external oblique and transversus abdominis, its fibres running almost at right angles to those of the external oblique. It arises from the thoracolumbar fascia, the anterior two-thirds of the iliac crest and the lateral half of the inguinal ligament, and its fibres fan upward and forward to the lower ribs and to an aponeurosis that joins the linea alba. The lowest fibres arch over the spermatic cord as the roof of the inguinal canal, and the internal oblique contributes the cremaster muscle through the genital branch of the genitofemoral nerve.',
    attributes: [
      { label: 'Origin', value: 'Thoracolumbar fascia, anterior two-thirds of the iliac crest and the lateral half of the inguinal ligament' },
      { label: 'Insertion', value: 'Lower three or four ribs, the linea alba and the pubic crest through the conjoint tendon' },
      { label: 'Action', value: 'Compresses the abdomen, flexes and rotates the trunk to the same side, and assists forced expiration' },
      { label: 'Innervation', value: 'Anterior rami of T7–T12 and the first lumbar nerve (L1) through the iliohypogastric and ilioinguinal nerves' },
          { label: 'Continuation', value: 'The cremaster muscle is a derivative of its lowest fibres, supplied by the genital branch of the genitofemoral nerve' },
    ],
    facts: [
      'Because the internal oblique and the external oblique of the opposite side act together in rotation, the pair is described as the "same-side rotator" of the internal oblique.',
      'The conjoint tendon of internal oblique and transversus abdominis reinforces the medial part of the inguinal canal and is a key layer in inguinal hernia repair.',
    ],
    terminology: [
      { term: 'Conjoint tendon', meaning: 'The fused aponeurotic lower edge of internal oblique and transversus abdominis that inserts on the pubic crest.' },
      { term: 'Cremaster', meaning: 'The loop of muscle derived from internal oblique that raises the testis in the cold or on stroking the thigh.' },
    ],
    relations: [
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'rib-cage', kind: 'attaches-to' },
      { id: 'external-oblique', kind: 'adjacent' },
      { id: 'transversus-abdominis', kind: 'adjacent' },
      { id: 'rectus-abdominis', kind: 'functional' },
    ],
    parts: [
      // Posterior fibres: thoracolumbar fascia and iliac crest -> lower ribs.
      ...belly(
        [
          [0.055, 0.14, -0.03],
          [0.062, 0.19, -0.01],
          [0.058, 0.24, 0.03],
          [0.05, 0.28, 0.06],
        ],
        [0.05, 0.012],
        { peak: 0.45, flat: 4.6 },
      ),
      // Anterior fibres: iliac crest and inguinal ligament -> linea alba.
      ...belly(
        [
          [0.062, 0.128, 0.056],
          [0.05, 0.17, 0.078],
          [0.036, 0.21, 0.086],
          [0.022, 0.25, 0.082],
        ],
        [0.055, 0.013],
        { peak: 0.5, flat: 4.8 },
      ),
    ],
  }),
  muscle({
    id: 'transversus-abdominis',
    name: 'Transversus abdominis',
    latin: 'Musculus transversus abdominis',
    region: 'abdomen',
    location:
      'The deepest flat muscle of the abdominal wall, its fibres running horizontally deep to the internal oblique from the lower ribs, thoracolumbar fascia and iliac crest to the linea alba and the pubis.',
    functions: [
      'Compresses the abdominal contents and is the principal muscle that raises intra-abdominal pressure',
      'Stabilises the lumbar spine and the pelvis before movement of a limb',
      'Its aponeurosis contributes the deepest layer of the rectus sheath',
    ],
    description:
      'Transversus abdominis is the innermost of the three flat abdominal muscles, separated from the abdominal cavity only by transversalis fascia and peritoneum. Its fibres run horizontally, almost at right angles to the rectus, from the inner surfaces of the lower six costal cartilages, the thoracolumbar fascia and the anterior two-thirds of the iliac crest to an aponeurosis that passes behind the rectus above the arcuate line and in front of it below. It is the first muscle to contract in anticipation of a limb movement, acting as a feed-forward stabiliser of the spine.',
    attributes: [
      { label: 'Origin', value: 'Inner surfaces of the lower six costal cartilages, thoracolumbar fascia and the anterior two-thirds of the iliac crest' },
      { label: 'Insertion', value: 'Linea alba through its aponeurosis, the pubic crest and the pecten pubis through the conjoint tendon' },
      { label: 'Action', value: 'Compresses the abdominal viscera, raises intra-abdominal pressure and stabilises the lumbar spine and pelvis' },
      { label: 'Innervation', value: 'Anterior rami of T7–T12 and L1 (iliohypogastric and ilioinguinal nerves)' },
          { label: 'Fascia', value: 'Its inner surface is lined by transversalis fascia, the layer that becomes the internal spermatic fascia' },
    ],
    facts: [
      'Transversus abdominis is activated before the limb moves in healthy subjects; a delay in that activation is associated with chronic low back pain.',
      'Because it lies immediately deep to the rectus sheath, a transversus abdominis plane block spreads local anaesthetic in the plane between it and the internal oblique.',
    ],
    terminology: [
      { term: 'Transversalis fascia', meaning: 'The thin fascial layer on the deep surface of transversus abdominis, continuous with the fascia of the diaphragm and the iliac fascia.' },
    ],
    relations: [
      { id: 'rib-cage', kind: 'attaches-to' },
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'internal-oblique', kind: 'adjacent' },
      { id: 'rectus-abdominis', kind: 'adjacent' },
      { id: 'lumbar-spine', kind: 'functional', note: 'Stabilises the lumbar spine through the thoracolumbar fascia' },
    ],
    parts: [
      ...belly(
        [
          [0.07, 0.15, -0.02],
          [0.078, 0.2, 0.01],
          [0.072, 0.25, 0.05],
          [0.05, 0.29, 0.07],
        ],
        [0.045, 0.011],
        { peak: 0.5, flat: 5 },
      ),
    ],
  }),
  muscle({
    id: 'quadratus-lumborum',
    name: 'Quadratus lumborum',
    latin: 'Musculus quadratus lumborum',
    region: 'abdomen',
    location:
      'A deep quadrilateral sheet on the posterior abdominal wall, filling the space between the twelfth rib, the lumbar transverse processes and the iliac crest on each side.',
    functions: [
      'Laterally flexes the lumbar spine to the same side',
      'Holds the twelfth rib down during inspiration and fixes the last rib for the diaphragm',
      'Elevates the ipsilateral hip in standing and walking, and resists flexion of the trunk to the opposite side',
    ],
    description:
      'Quadratus lumborum is the deepest muscle of the posterior abdominal wall, lying behind the kidney and the psoas major and in front of the thoracolumbar fascia. It arises from the iliolumbar ligament and the adjacent part of the iliac crest and inserts on the lower border of the twelfth rib and the transverse processes of the upper four lumbar vertebrae. It is enclosed in the thoracolumbar fascia, which is why it is a common site of myofascial low back pain and why the lateral approach to a lumbar sympathetic block passes through or around it.',
    attributes: [
      { label: 'Origin', value: 'Iliolumbar ligament and the adjacent part of the iliac crest' },
      { label: 'Insertion', value: 'Lower border of the twelfth rib and the transverse processes of L1–L4' },
      { label: 'Action', value: 'Laterally flexes the lumbar spine, fixes the twelfth rib and elevates the ipsilateral hip' },
      { label: 'Innervation', value: 'Anterior rami of T12 and L1–L4' },
          { label: 'Relations', value: 'Lies behind the kidney and psoas major, in front of the thoracolumbar fascia and the erector spinae' },
    ],
    facts: [
      'The subcostal nerve and vessels cross its anterior surface, which is why the nerve can be injured during a flank incision.',
      'Lateral flexion of the trunk is initiated by quadratus lumborum, not by the abdominal obliques.',
    ],
    relations: [
      { id: 'lumbar-spine', kind: 'attaches-to' },
      { id: 'rib-cage', kind: 'attaches-to' },
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'psoas-major', kind: 'adjacent' },
    ],
    parts: [
      ...strap(
        [
          [0.05, 0.13, -0.03],
          [0.058, 0.17, -0.02],
          [0.055, 0.21, -0.01],
          [0.045, 0.25, 0.0],
        ],
        [0.026, 0.014],
        4,
      ),
    ],
  }),
  muscle({
    id: 'psoas-major',
    name: 'Psoas major',
    latin: 'Musculus psoas major',
    region: 'abdomen',
    location:
      'Lies on the posterior abdominal wall on either side of the lumbar spine, from the twelfth thoracic and all five lumbar vertebrae to the lesser trochanter of the femur.',
    functions: [
      'With the ilacus, the most powerful flexor of the hip',
      'With the thigh fixed, flexes the trunk on the hip, as in rising from lying down',
      'Lateral rotator of the flexed hip and a lateral flexor of the lumbar spine',
    ],
    description:
      'Psoas major is a long fusiform muscle that arises from the sides of the bodies of the twelfth thoracic and all five lumbar vertebrae, from their intervertebral discs and from the transverse processes of the lumbar vertebrae. Its fibres pass downward and laterally behind the inguinal ligament, in the psoas sheath, and join the iliacus tendon to insert on the lesser trochanter of the femur. It is a flexor of the hip that also flexes the lumbar spine, which is why a short psoas increases lumbar lordosis, and it is a common site of abscess in tuberculosis of the spine.',
    attributes: [
      { label: 'Origin', value: 'Sides of the bodies of T12–L5, the intervertebral discs between them and the transverse processes of all five lumbar vertebrae' },
      { label: 'Insertion', value: 'Lesser trochanter of the femur, shared with the iliacus through the iliopsoas tendon' },
      { label: 'Action', value: 'Flexes the hip, flexes the lumbar spine and laterally rotates the flexed hip' },
      { label: 'Innervation', value: 'Anterior rami of L1–L3, with a contribution from the femoral nerve for the lower part' },
          { label: 'Fascia', value: 'Enclosed in the psoas fascia, which is continuous with the transversalis fascia and forms the floor of the femoral triangle' },
    ],
    facts: [
      'Because the psoas sheath is continuous with the mediastinum through the diaphragm, pus from a tuberculous lumbar vertebra can track all the way to the groin.',
      'The lumbar plexus lies within the posterior part of psoas major, which is why the femoral nerve and obturator nerve are said to arise within its substance.',
    ],
    terminology: [
      { term: 'Iliopsoas', meaning: 'The composite muscle formed by psoas major and iliacus after they merge, inserting through a common tendon on the lesser trochanter.' },
      { term: 'Psoas sheath', meaning: 'The fascial tube formed by the psoas fascia, which allows pus to track between the abdomen and the thigh.' },
    ],
    relations: [
      { id: 'lumbar-spine', kind: 'attaches-to' },
      { id: 'pelvis', kind: 'attaches-to' },
      { id: 'femur', kind: 'attaches-to' },
      { id: 'l2-vertebra', kind: 'attaches-to' },
      { id: 'quadratus-lumborum', kind: 'adjacent' },
    ],
    parts: [],
  }),
]
