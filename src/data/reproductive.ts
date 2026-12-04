import type { Structure } from '@/types/anatomy'
import { STANDARD_REFS } from './refs'

/**
 * Reproductive system at organ level, presented as clinical anatomy.
 * The models are anatomical diagrams, not illustrations of activity.
 */
export const REPRODUCTIVE: Structure[] = [
  {
    id: 'uterus',
    sex: 'female',
    name: 'Uterus',
    latin: 'Uterus',
    scientificName: 'Womb',
    category: 'organ',
    system: 'reproductive',
    region: 'pelvis',
    view: 'body',
    location: 'In the pelvis between the bladder in front and the rectum behind, above the vagina and between the uterine tubes.',
    functions: [
      'Houses implantation and supports fetal development',
      'Sheds its endometrium cyclically during menstruation',
      'Contracts during labour to deliver the fetus',
    ],
    description:
      'The uterus is a thick-walled muscular organ about 8 cm long, 5 cm wide and 2.5 cm thick, with a fundus, body, isthmus and cervix. It is covered by peritoneum except anteriorly over the supravaginal cervix, and it is usually anteverted and anteflexed. Its wall has the endometrium, myometrium and perimetrium, and its blood supply comes from the uterine arteries.',
    attributes: [
      { label: 'Parts', value: 'Fundus, body, isthmus, cervix (supravaginal and vaginal parts)' },
      { label: 'Layers', value: 'Endometrium (functional and basal layers), myometrium, perimetrium' },
      { label: 'Support', value: 'Cardinal (transverse cervical), uterosacral, pubocervical and round ligaments' },
      { label: 'Blood supply', value: 'Uterine artery from the internal iliac, anastomosing with the ovarian artery; drained by uterine veins' },
    ],
    facts: [
      'The ureter passes below the uterine artery in the parametrium, which is why it is at risk in hysterectomy.',
      'The non-pregnant uterus weighs about 60–80 g, and it grows to around 1 kg by term.',
    ],
    terminology: [
      { term: 'Anteversion', meaning: 'Tilt of the whole uterus forward over the bladder.' },
      { term: 'Anteflexion', meaning: 'Forward angulation between the uterine body and cervix.' },
      { term: 'Parametrium', meaning: 'The connective tissue beside the uterus carrying the ureter and uterine vessels.' },
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'ovary', kind: 'adjacent' },
      { id: 'bladder', kind: 'adjacent' },
      { id: 'pelvis', kind: 'part-of' },
      { id: 'ureters', kind: 'adjacent' },
      { id: 'urethra', kind: 'adjacent' },
    ],
    parts: [
      // A pear, not a ball: the fundus is the widest part and the whole organ
      // is flattened front to back and tilted forward over the bladder
      // (anteverted and anteflexed), tapering through the isthmus into the
      // cervix.
      { shape: { kind: 'ellipsoid', radii: [0.027, 0.025, 0.014] }, position: [0, -0.036, 0.023], rotation: [0.35, 0, 0] },
      { shape: { kind: 'ellipsoid', radii: [0.021, 0.021, 0.013] }, position: [0, -0.057, 0.021], rotation: [0.28, 0, 0] },
      { shape: { kind: 'cone', radiusTop: 0.013, radiusBottom: 0.008, height: 0.026 }, position: [0, -0.077, 0.019], rotation: [0.22, 0, 0] },
      // Uterine tubes leave the cornua, arch up and laterally, then turn down to
      // the fimbriae beside the ovary instead of sticking out like arms.
      { shape: { kind: 'tube', radius: 0.0028, points: [[0.02, -0.042, 0.022], [0.034, -0.03, 0.028], [0.046, -0.024, 0.028], [0.054, -0.03, 0.022]] } },
      { shape: { kind: 'tube', radius: 0.0028, points: [[-0.02, -0.042, 0.022], [-0.034, -0.03, 0.028], [-0.046, -0.024, 0.028], [-0.054, -0.03, 0.022]] } },
    ],
  },
  {
    id: 'ovary',
    sex: 'female',
    name: 'Ovary',
    latin: 'Ovarium',
    scientificName: 'Female gonad',
    category: 'gland',
    system: 'reproductive',
    region: 'pelvis',
    view: 'body',
    location: 'On the lateral wall of the pelvis, in the ovarian fossa, suspended by the mesovarium of the broad ligament.',
    functions: [
      'Produces oocytes, one maturing and being released at each ovulation',
      'Secretes oestrogen and progesterone, and androgens as precursors',
    ],
    description:
      'The ovary is an almond-shaped organ about 3 cm long, 2 cm wide and 1 cm thick, the female gonad of the pelvis. It contains follicles at all stages of development, from primordial to antral, and a corpus luteum after ovulation. Its position changes with age and parity, and it is the only intraperitoneal organ that is not covered by peritoneum.',
    attributes: [
      { label: 'Size', value: 'About 3 × 2 × 1 cm in the reproductive years; smaller after menopause' },
      { label: 'Structure', value: 'Germinal epithelium, tunica albuginea, cortex with follicles, medulla with vessels' },
      { label: 'Blood supply', value: 'Ovarian artery from the aorta and ovarian branch of the uterine artery, both in the suspensory and broad ligaments; drained by the ovarian veins' },
      { label: 'Nerve supply', value: 'Sympathetic fibres from T10–T11 via the ovarian plexus' },
    ],
    facts: [
      'The ovary receives a dual blood supply from the ovarian and uterine arteries, which anastomose in the mesovarium.',
      'Pain from the ovary is referred to the periumbilical region because its nerve supply is T10–T11.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'uterus', kind: 'adjacent' },
      { id: 'pelvis', kind: 'part-of' },
      { id: 'aorta', kind: 'supplies' },
      { id: 'inferior-vena-cava', kind: 'drains' },
      { id: 'ureters', kind: 'adjacent' },
    ],
    parts: [
      { shape: { kind: 'ellipsoid', radii: [0.012, 0.016, 0.01] }, position: [0.045, -0.03, 0.032], rotation: [0, 0.3, 0.2] },
      { shape: { kind: 'tube', radius: 0.002, points: [[0.045, -0.03, 0.032], [0.038, -0.032, 0.028], [0.026, -0.04, 0.026]] } },
    ],
  },
  {
    id: 'testis',
    sex: 'male',
    name: 'Testis',
    latin: 'Testis',
    scientificName: 'Male gonad',
    category: 'gland',
    system: 'reproductive',
    region: 'pelvis',
    view: 'body',
    location: 'In the scrotum, outside the body cavity, suspended by the spermatic cord.',
    functions: [
      'Produces spermatozoa in the seminiferous tubules',
      'Secretes testosterone from Leydig cells',
    ],
    description:
      'The testis is an ovoid organ 4–5 cm long and about 3 cm wide, enclosed by the tunica albuginea and divided into about 250 lobules. Each lobule contains seminiferous tubules whose Sertoli cells support spermatogenesis, with Leydig cells between them. The epididymis runs along its posterior border and the vas deferens ascends from the tail in the spermatic cord.',
    attributes: [
      { label: 'Size', value: 'About 4–5 × 3 × 2.5 cm in the adult' },
      { label: 'Structure', value: 'Tunica albuginea, lobules, seminiferous tubules, rete testis, epididymis' },
      { label: 'Cells', value: 'Spermatogonia and Sertoli cells in the tubules; Leydig cells in the interstitium' },
      { label: 'Blood supply', value: 'Testicular artery from the aorta; drained by the testicular vein, right to the inferior vena cava and left to the left renal vein' },
    ],
    facts: [
      'The left testicular vein drains into the left renal vein, which is why varicocele is far commoner on the left.',
      'Spermatogenesis requires a temperature about 2–3 °C below core, maintained by the scrotal countercurrent plexus.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'prostate', kind: 'adjacent' },
      { id: 'aorta', kind: 'supplies' },
      { id: 'inferior-vena-cava', kind: 'drains' },
      { id: 'bladder', kind: 'adjacent' },
    ],
    parts: [
      { shape: { kind: 'ellipsoid', radii: [0.017, 0.024, 0.018] }, position: [0.022, -0.098, 0.04], rotation: [0, 0, 0.12] },
      { shape: { kind: 'ellipsoid', radii: [0.017, 0.024, 0.018] }, position: [-0.022, -0.098, 0.04], rotation: [0, 0, -0.12] },
    ],
  },
  {
    id: 'prostate',
    sex: 'male',
    name: 'Prostate',
    latin: 'Prostata',
    category: 'gland',
    system: 'reproductive',
    region: 'pelvis',
    view: 'body',
    location: 'Below the bladder and in front of the rectum, surrounding the proximal urethra.',
    functions: ['Secretes a fluid that contributes about a third of seminal volume', 'Closes the prostatic urethra during ejaculation'],
    description:
      'The prostate is a fibromuscular gland about the size of a chestnut, with a base, apex, and anterior, posterior and lateral surfaces. Its zones are the peripheral zone, where most cancers arise, the transition zone, where benign hyperplasia arises, and the central zone. It surrounds the prostatic urethra, and its venous plexus drains into the internal iliac veins.',
    attributes: [
      { label: 'Size', value: 'About 3 × 4 × 2.5 cm and 20 g in the young adult; enlarges with age' },
      { label: 'Zones', value: 'Peripheral, transition and central zones; fibromuscular stroma' },
      { label: 'Relations', value: 'Bladder above, urogenital diaphragm below, rectum behind, pubic symphysis in front' },
      { label: 'Blood supply', value: 'Inferior vesical and internal pudendal arteries, with a rich prostatic venous plexus' },
    ],
    facts: [
      'The peripheral zone is palpable through the rectum as a median groove, which is why a rectal examination is informative.',
      'Benign hyperplasia typically arises in the transition zone, while carcinoma most often begins peripherally.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'bladder', kind: 'adjacent' },
      { id: 'urethra', kind: 'adjacent' },
      { id: 'testis', kind: 'adjacent' },
      { id: 'pelvis', kind: 'part-of' },
    ],
    parts: [{ shape: { kind: 'ellipsoid', radii: [0.022, 0.02, 0.022] }, position: [0, -0.055, 0.03] }],
  },
  {
    id: 'fallopian-tubes',
    sex: 'female',
    name: 'Fallopian tubes',
    latin: 'Tuba uterina',
    scientificName: 'Uterine tubes',
    category: 'organ',
    system: 'reproductive',
    region: 'pelvis',
    view: 'body',
    location: 'From the lateral angles of the uterus to the ovaries, opening into the peritoneal cavity near each ovary.',
    functions: [
      'Capture the ovum at ovulation through fimbriae at the abdominal opening',
      'Transport the ovum or embryo to the uterus by ciliary action and peristalsis',
      'Provide the site of fertilisation, usually in the ampulla',
    ],
    description:
      'Each uterine tube is about 10–12 cm long and has an interstitial, isthmic, ampullary and infundibular part. The infundibulum ends in fimbriae, one of which (the ovarian fimbria) is attached to the ovary. Fertilisation typically occurs in the ampulla. The tube is lined by ciliated columnar epithelium whose beating moves the ovum toward the uterus.',
    attributes: [
      { label: 'Parts', value: 'Interstitial, isthmic, ampullary and infundibular parts, with fimbriae' },
      { label: 'Length', value: 'About 10–12 centimetres' },
      { label: 'Fertilisation site', value: 'Usually the ampulla, the widest part of the tube' },
    ],
    facts: [
      'Ectopic pregnancy most often implants in the fallopian tube, usually the ampulla.',
      'Tubal ligation blocks the tubes for contraception, while salpingitis can cause infertility.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'uterus', kind: 'adjacent' },
      { id: 'ovary', kind: 'adjacent' },
    ],
    parts: [
      { shape: { kind: 'tube', radius: 0.003, points: [[0.03, -0.025, 0.025], [0.045, -0.015, 0.03], [0.055, -0.005, 0.028]] } },
      { shape: { kind: 'tube', radius: 0.003, points: [[-0.03, -0.025, 0.025], [-0.045, -0.015, 0.03], [-0.055, -0.005, 0.028]] } },
    ],
  },
  {
    id: 'vagina',
    sex: 'female',
    name: 'Vagina',
    latin: 'Vagina',
    category: 'organ',
    system: 'reproductive',
    region: 'pelvis',
    view: 'body',
    location: 'From the vulva to the cervix of the uterus, behind the bladder and urethra and in front of the rectum.',
    functions: [
      'Receives the penis during sexual intercourse',
      'Serves as the birth canal during childbirth',
      'Carries menstrual flow from the uterus to the exterior',
    ],
    description:
      'The vagina is a fibromuscular tube about 8–10 cm long, directed upward and backward at an angle to the urethra. Its upper end surrounds the vaginal portion of the cervix, forming the vaginal fornix. It is collapsed anteriorly and posteriorly in the resting state. Its lining is stratified squamous epithelium under oestrogen influence, with glycogen that lactobacilli ferment to lactic acid, keeping the pH acidic.',
    attributes: [
      { label: 'Length', value: 'About 8–10 centimetres' },
      { label: 'Relations', value: 'Bladder and urethra anteriorly, rectum posteriorly, cervix superiorly' },
      { label: 'Lining', value: 'Stratified squamous epithelium with oestrogen-dependent glycogen and lactobacilli' },
    ],
    facts: [
      'The vaginal rugae allow distension during intercourse and childbirth.',
      'Vaginal discharge is normally acidic and produced by cervical mucus and transudation, not glands in the wall.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'uterus', kind: 'adjacent' },
      { id: 'bladder', kind: 'adjacent' },
    ],
    // Continues down from the cervix, angled forward, so it meets the uterus
    // instead of floating in front of it.
    parts: [{ shape: { kind: 'tube', radius: 0.011, points: [[0, -0.085, 0.018], [0, -0.1, 0.026], [0, -0.115, 0.03]] } }],
  },
  {
    id: 'penis',
    sex: 'male',
    name: 'Penis',
    latin: 'Penis',
    category: 'organ',
    system: 'reproductive',
    region: 'pelvis',
    view: 'body',
    location: 'Anterior to the pubic symphysis, suspended from the pubic arch by the suspensory ligament.',
    functions: [
      'Delivers sperm into the female reproductive tract during ejaculation',
      'Conveys urine from the bladder to the exterior',
    ],
    description:
      'The penis consists of a root, body and glans. It contains three erectile bodies: the two corpora cavernosa dorsally and the corpus spongiosum ventrally, which surrounds the urethra. The glans is the expanded distal end, covered by the prepuce (foreskin) unless circumcised. Erection results from parasympathetic vasodilation filling the corpora cavernosa under pressure.',
    attributes: [
      { label: 'Parts', value: 'Root, body and glans; corpora cavernosa and corpus spongiosum' },
      { label: 'Covering', value: 'Prepuce (foreskin) over the glans, removed by circumcision' },
      { label: 'Erection', value: 'Parasympathetic vasodilation fills the erectile bodies under pressure' },
    ],
    facts: [
      'The corpora cavernosa are surrounded by the tunica albuginea, which traps blood to maintain erection.',
      'Priapism is a painful, prolonged erection not related to sexual arousal and is a urological emergency.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'urethra', kind: 'adjacent' },
      { id: 'prostate', kind: 'adjacent' },
    ],
    parts: [{ shape: { kind: 'tube', radius: 0.011, points: [[0, -0.06, 0.055], [0, -0.085, 0.058], [0, -0.105, 0.052]] } }],
  },
]
