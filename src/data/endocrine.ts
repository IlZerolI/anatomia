import type { Structure } from '@/types/anatomy'
import { STANDARD_REFS } from './refs'

export const ENDOCRINE: Structure[] = [
  {
    id: 'pituitary',
    name: 'Pituitary gland',
    latin: 'Hypophysis',
    scientificName: 'Hypophysis cerebri',
    category: 'gland',
    system: 'endocrine',
    region: 'head',
    parentId: 'skull',
    view: 'both',
    location: 'In the sella turcica of the sphenoid bone, at the base of the brain, connected to the hypothalamus by the infundibulum.',
    functions: [
      'Secretes growth hormone, prolactin, thyroid-stimulating hormone, corticotropin and the gonadotropins from its anterior lobe',
      'Stores and releases antidiuretic hormone and oxytocin from its posterior lobe',
      'Controls the output of the thyroid, adrenal cortex and gonads',
    ],
    description:
      'The pituitary is a pea-sized gland weighing about 0.5 g, suspended from the hypothalamus by the infundibulum. Its anterior lobe secretes six major hormones under hypothalamic control; its posterior lobe stores hormones made in the hypothalamus. Because it sits in a bony sella, an expanding adenoma classically produces a bitemporal hemianopia by compressing the optic chiasma above.',
    attributes: [
      { label: 'Parts', value: 'Anterior lobe (adenohypophysis) and posterior lobe (neurohypophysis), joined by the pars intermedia' },
      { label: 'Anterior hormones', value: 'Growth hormone, prolactin, TSH, ACTH, FSH and LH' },
      { label: 'Posterior hormones', value: 'Antidiuretic hormone and oxytocin, synthesised in the hypothalamus' },
      { label: 'Blood supply', value: 'Superior and inferior hypophyseal arteries; a portal system links the hypothalamus to the anterior lobe' },
    ],
    facts: [
      'The anterior lobe receives no direct arterial supply of its own; it is nourished by the hypothalamo-hypophyseal portal system.',
      'The pituitary enlarges by about 30% during pregnancy, which can make it appear abnormal on imaging.',
    ],
    terminology: [
      { term: 'Hypophysis', meaning: 'The pituitary gland, from Greek for an outgrowth beneath.' },
      { term: 'Sella turcica', meaning: 'The saddle-shaped depression of the sphenoid that houses the gland.' },
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'hypothalamus', kind: 'adjacent' },
      { id: 'skull', kind: 'part-of' },
      { id: 'diencephalon', kind: 'adjacent' },
      { id: 'thyroid', kind: 'functional', note: 'TSH stimulates thyroid hormone synthesis' },
      { id: 'adrenal-glands', kind: 'functional', note: 'ACTH stimulates cortisol secretion' },
    ],
    parts: [
      { shape: { kind: 'ellipsoid', radii: [0.012, 0.009, 0.011] }, position: [0, 0.653, 0.026] },
      { shape: { kind: 'cone', radiusTop: 0.003, radiusBottom: 0.005, height: 0.02 }, position: [0, 0.668, 0.024] },
    ],
    brainParentId: 'hypothalamus',
    brainParts: [
      { shape: { kind: 'ellipsoid', radii: [0.05, 0.038, 0.045] }, position: [0, -0.17, 0.06] },
      { shape: { kind: 'cone', radiusTop: 0.014, radiusBottom: 0.02, height: 0.05 }, position: [0, -0.12, 0.05] },
    ],
  },
  {
    id: 'thyroid',
    name: 'Thyroid gland',
    latin: 'Glandula thyroidea',
    category: 'gland',
    system: 'endocrine',
    region: 'neck',
    view: 'body',
    location: 'In the front of the neck, wrapping around the trachea below the larynx at the level of C5–T1.',
    functions: ['Secretes thyroxine and triiodothyronine, which set basal metabolic rate', 'Secretes calcitonin from parafollicular cells'],
    description:
      'The thyroid is the largest endocrine gland, weighing 15–25 g, with two lobes joined by an isthmus. Its follicles store colloid, iodinated thyroglobulin, from which thyroid hormones are released. It is enclosed in a pretracheal fascia, moves with swallowing, and lies close to the recurrent laryngeal nerves in the tracheo-oesophageal groove — a critical surgical relationship.',
    attributes: [
      { label: 'Parts', value: 'Right and left lobes, isthmus, and in some people a pyramidal lobe' },
      { label: 'Cells', value: 'Follicular cells (T4 and T3) and parafollicular C cells (calcitonin)' },
      { label: 'Relations', value: 'Trachea and oesophagus behind, strap muscles in front, recurrent laryngeal nerves posterolaterally' },
      { label: 'Blood supply', value: 'Superior thyroid artery from the external carotid and inferior thyroid artery from the thyrocervical trunk' },
    ],
    facts: [
      'The gland is the only structure in the body that concentrates iodine to this degree; thyroid hormones contain iodine.',
      'The isthmus lies in front of the second and third tracheal rings and is divided in a tracheostomy when necessary.',
    ],
    terminology: [
      { term: 'Isthmus', meaning: 'The midline bridge of thyroid tissue connecting the two lobes.' },
      { term: 'Colloid', meaning: 'The iodine-rich glycoprotein stored within thyroid follicles.' },
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'trachea', kind: 'adjacent' },
      { id: 'larynx', kind: 'adjacent' },
      { id: 'esophagus', kind: 'adjacent' },
      { id: 'pituitary', kind: 'functional' },
      { id: 'vagus-nerve', kind: 'adjacent', note: 'The recurrent laryngeal nerve runs in the tracheo-oesophageal groove' },
    ],
    parts: [
      // Each lobe is a pear, not a bead: narrow at the apex against the thyroid
      // cartilage, broad and deep at the lower pole, with a rounded rectangular
      // section so the gland lies flattened against the trachea and bulges
      // forward rather than reading as a sphere.
      {
        shape: {
          kind: 'sweep',
          points: [
            [0.0175, 0.557, 0.045],
            [0.02, 0.543, 0.0475],
            [0.021, 0.529, 0.048],
            [0.02, 0.515, 0.0475],
            [0.0175, 0.503, 0.045],
          ],
          radii: [0.0078, 0.0075],
          radiiEnd: [0.006, 0.0055],
          profile: [0.4, 0.85, 1, 1, 0.7],
          flat: 2.6,
          segments: 28,
          radialSegments: 20,
        },
        mirror: true,
      },
      // Isthmus: a rounded bar across the midline in front of the second and
      // third tracheal rings, continuous with the lower part of each lobe.
      {
        shape: {
          kind: 'sweep',
          points: [
            [-0.014, 0.515, 0.05],
            [0, 0.5135, 0.0545],
            [0.014, 0.515, 0.05],
          ],
          radii: [0.0065, 0.0042],
          radiiEnd: [0.0055, 0.004],
          flat: 3,
          segments: 16,
          radialSegments: 16,
        },
      },
      // Pyramidal lobe: the small upward tail from the isthmus that around a
      // third of people retain.
      {
        shape: {
          kind: 'sweep',
          points: [
            [0.005, 0.518, 0.053],
            [0.004, 0.528, 0.05],
            [0.003, 0.538, 0.046],
          ],
          radii: [0.0045, 0.0035],
          radiiEnd: [0.0015, 0.001],
          profile: [1, 0.8, 0.4],
          segments: 14,
          radialSegments: 12,
        },
      },
    ],
  },
  {
    id: 'adrenal-glands',
    name: 'Adrenal glands',
    latin: 'Glandulae suprarenales',
    scientificName: 'Suprarenal glands',
    category: 'gland',
    system: 'endocrine',
    region: 'abdomen',
    view: 'body',
    location: 'On the upper poles of the kidneys, retroperitoneal in the upper abdomen.',
    functions: [
      'The cortex secretes cortisol, aldosterone and adrenal androgens',
      'The medulla secretes adrenaline and noradrenaline for the fight-or-flight response',
    ],
    description:
      'Each adrenal gland weighs 4–5 g and has a distinct cortex and medulla, an arrangement unique among endocrine organs. The cortex has three zones: glomerulosa for aldosterone, fasciculata for cortisol, and reticularis for androgens. The medulla is a modified sympathetic ganglion whose cells release catecholamines directly into the circulation.',
    attributes: [
      { label: 'Parts', value: 'Cortex (zona glomerulosa, fasciculata, reticularis) and medulla' },
      { label: 'Hormones', value: 'Aldosterone, cortisol, adrenal androgens, adrenaline and noradrenaline' },
      { label: 'Blood supply', value: 'Superior, middle and inferior suprarenal arteries; a single suprarenal vein, with the right draining to the inferior vena cava' },
      { label: 'Relations', value: 'The right gland is capped by the liver, the left by the stomach and pancreas' },
    ],
    facts: [
      'The right adrenal vein drains directly into the inferior vena cava and is short and fragile, which matters during adrenalectomy.',
      'The cortex and medulla have separate embryological origins — mesoderm and neural crest — and separate blood supplies.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'right-kidney', kind: 'adjacent' },
      { id: 'left-kidney', kind: 'adjacent' },
      { id: 'inferior-vena-cava', kind: 'drains' },
      { id: 'aorta', kind: 'adjacent' },
      { id: 'pituitary', kind: 'functional' },
    ],
    parts: [
      { shape: { kind: 'ellipsoid', radii: [0.018, 0.012, 0.012] }, position: [-0.078, 0.182, -0.046], rotation: [0, 0, 0.3] },
      { shape: { kind: 'ellipsoid', radii: [0.018, 0.012, 0.012] }, position: [0.078, 0.192, -0.046], rotation: [0, 0, -0.3] },
    ],
  },
  {
    id: 'pineal-gland',
    name: 'Pineal gland',
    latin: 'Glandula pinealis',
    scientificName: 'Epiphysis cerebri',
    category: 'gland',
    system: 'endocrine',
    region: 'head',
    parentId: 'brain',
    brainParentId: 'diencephalon',
    view: 'brain',
    location: 'On the posterior wall of the third ventricle, between the superior colliculi, beneath the splenium of the corpus callosum.',
    functions: [
      'Secretes melatonin in darkness and so entrains the circadian rhythm',
      'Relays light information from the retina into a hormonal signal',
    ],
    description:
      'The pineal is a small cone-shaped gland, 5–8 mm long, attached by a stalk to the diencephalon at the posterior commissure. Its pinealocytes secrete melatonin under sympathetic control from the superior cervical ganglion, and the gland is unusual in lacking a blood–brain barrier. It calcifies with age, which makes it a midline landmark on imaging.',
    attributes: [
      { label: 'Size', value: 'About 5–8 mm long and 3–5 mm wide' },
      { label: 'Cells', value: 'Pinealocytes (melatonin) and interstitial glial cells' },
      { label: 'Nerve supply', value: 'Sympathetic fibres from the superior cervical ganglion via the nervi conarii' },
      { label: 'Blood supply', value: 'Branches of the posterior choroidal arteries' },
    ],
    facts: [
      'Melatonin secretion is suppressed by light reaching the retina, so the gland transduces light into a hormonal signal.',
      'Pineal calcification is visible on plain skull films and can be displaced by a space-occupying lesion.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'third-ventricle', kind: 'adjacent' },
      { id: 'diencephalon', kind: 'part-of' },
      { id: 'thalamus', kind: 'adjacent' },
      { id: 'hypothalamus', kind: 'functional', note: 'The suprachiasmatic nucleus sets the rhythm the gland follows' },
    ],
    parts: [{ shape: { kind: 'ellipsoid', radii: [0.035, 0.045, 0.03] }, position: [0, 0.02, -0.26] }],
  },
  {
    id: 'pancreatic-islets',
    name: 'Pancreatic islets',
    latin: 'Insulae pancreaticae',
    scientificName: 'Islets of Langerhans',
    category: 'gland',
    system: 'endocrine',
    region: 'abdomen',
    parentId: 'pancreas',
    view: 'body',
    location: 'Scattered through the exocrine tissue of the pancreas, most numerous in the tail.',
    functions: [
      'Beta cells secrete insulin to lower blood glucose',
      'Alpha cells secrete glucagon to raise blood glucose',
      'Delta cells secrete somatostatin, which paracrine-regulates the other islet cells',
    ],
    description:
      'The islets are clusters of 1,000–1,500 endocrine cells embedded in the exocrine pancreas, making up 1–2% of its mass but receiving 10–15% of its blood flow. Each islet is organised so that beta cells occupy the core and alpha and delta cells the periphery. Insulin-secreting beta cells are the only cells in the body that lower blood glucose.',
    attributes: [
      { label: 'Cells', value: 'Beta (insulin, 60–70% of cells), alpha (glucagon, 20%), delta (somatostatin), PP and epsilon cells' },
      { label: 'Blood supply', value: 'Dense fenestrated capillaries from the pancreatic arterial supply; the islet–acinar portal system' },
      { label: 'Nerve supply', value: 'Parasympathetic and sympathetic fibres that modulate secretion' },
    ],
    facts: [
      'Insulin was first isolated from pancreatic islets in 1921, which turned type 1 diabetes from a fatal disease into a treatable one.',
      'The tail of the pancreas contains the highest density of islets, which is why it is the preferred site for islet transplantation.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'pancreas', kind: 'part-of' },
      { id: 'liver', kind: 'functional', note: 'Insulin promotes hepatic glycogen storage' },
    ],
    parts: Array.from({ length: 7 }, (_, i) => ({
      shape: { kind: 'sphere', radius: 0.006 } as const,
      position: [
        -0.04 + i * 0.018,
        0.148 + Math.sin(i) * 0.006,
        0.002 + Math.cos(i) * 0.008,
      ] as [number, number, number],
    })),
  },
  {
    id: 'parathyroid-glands',
    name: 'Parathyroid glands',
    latin: 'Glandulae parathyreoideae',
    category: 'gland',
    system: 'endocrine',
    region: 'neck',
    view: 'body',
    location: 'On the posterior surface of the thyroid gland, usually two superior and two inferior glands.',
    functions: [
      'Secrete parathyroid hormone (PTH), which raises blood calcium',
      'Stimulate bone resorption, renal calcium reabsorption and vitamin D activation',
    ],
    description:
      'Most people have four parathyroid glands, each about the size of a pea, embedded in the posterior capsule of the thyroid. Chief cells secrete PTH in response to low blood calcium, while oxyphil cells are more numerous with age. PTH acts on bone, kidney and the gut (via vitamin D) to maintain calcium homeostasis.',
    attributes: [
      { label: 'Number', value: 'Usually four: two superior and two inferior' },
      { label: 'Hormone', value: 'Parathyroid hormone (PTH), a peptide that raises serum calcium' },
      { label: 'Blood supply', value: 'Inferior and superior thyroid arteries' },
    ],
    facts: [
      'Hyperparathyroidism causes hypercalcaemia, with bone pain, kidney stones and abdominal groans.',
      'The parathyroids can be ectopic, sometimes found in the mediastinum or within the thyroid itself.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'thyroid', kind: 'adjacent' },
    ],
    parts: [
      { shape: { kind: 'sphere', radius: 0.004 } as const, position: [0.018, 0.51, 0.034] },
      { shape: { kind: 'sphere', radius: 0.004 } as const, position: [-0.018, 0.51, 0.034] },
      { shape: { kind: 'sphere', radius: 0.004 } as const, position: [0.018, 0.495, 0.03] },
      { shape: { kind: 'sphere', radius: 0.004 } as const, position: [-0.018, 0.495, 0.03] },
    ],
  },
  {
    id: 'thymus',
    name: 'Thymus',
    latin: 'Thymus',
    category: 'gland',
    system: 'endocrine',
    region: 'thorax',
    view: 'body',
    location: 'In the anterior superior mediastinum, behind the sternum and in front of the heart and great vessels.',
    functions: [
      'Site of T-lymphocyte maturation and selection during fetal life and childhood',
      'Secretes thymosins that promote T-cell differentiation',
    ],
    description:
      'The thymus is a bilobed lymphoid organ that reaches its maximum size at puberty and then involutes, being replaced by fat. Each lobe has a cortex densely packed with developing T cells and a medulla where mature T cells are selected. Thymic epithelial cells present self-antigens to delete autoreactive T cells, establishing central tolerance.',
    attributes: [
      { label: 'Lobes', value: 'Two lobes, each with a cortex and medulla' },
      { label: 'Lifespan', value: 'Active in childhood, involutes after puberty and is replaced by fat' },
      { label: 'Blood supply', value: 'Internal thoracic and inferior thyroid arteries' },
    ],
    facts: [
      'DiGeorge syndrome, from a deletion at chromosome 22q11.2, causes thymic hypoplasia and T-cell deficiency.',
      'Thymomas are tumours of thymic epithelial cells, often associated with myasthenia gravis.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'heart', kind: 'adjacent' },
      { id: 'sternum', kind: 'adjacent' },
    ],
    parts: [
      { shape: { kind: 'ellipsoid', radii: [0.03, 0.04, 0.022] }, position: [0, 0.455, 0.045] },
    ],
  },
]
