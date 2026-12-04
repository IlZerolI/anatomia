import type { Structure } from '@/types/anatomy'
import { STANDARD_REFS } from './refs'

/**
 * Sense organs.
 *
 * The dataset segments the coats and refractive media of the eye, so the eyeball
 * is drawn from the real sclera, cornea, iris, lens, choroid and vitreous body
 * of each side, plus the lacrimal apparatus. It is a single record because the
 * six parts are not separately meaningful in a picker: a user selects "the eye",
 * not "the left vitreous body". The parts stay individual nodes in the glTF, so
 * the picker can still name the exact surface under the cursor.
 */
export const SENSE_ORGANS: Structure[] = [
  {
    id: 'eyeball',
    name: 'Eyeball',
    latin: 'Bulbus oculi',
    scientificName: 'Globe of the eye',
    category: 'organ',
    system: 'nervous',
    region: 'head',
    parentId: 'skull',
    view: 'body',
    location:
      'In the bony orbit on each side, cushioned by orbital fat and moved by the extraocular muscles, with the optic nerve leaving through the optic canal.',
    functions: [
      'Focuses light from the visual field onto the retina, where photoreceptors transduce it into a neural signal',
      'Regulates the amount of light entering through the pupil and the clarity of the image through accommodation',
      'Produces aqueous humour and maintains intraocular pressure',
    ],
    description:
      'The eyeball is a fluid-filled sphere about 24 mm in diameter with three coats. The outer fibrous coat is the sclera, continuous in front with the transparent cornea. The middle vascular coat is the uvea: choroid behind, ciliary body at the lens, and iris in front. The inner coat is the retina, which lines the posterior two-thirds of the globe and is continuous with the optic nerve. The lens and cornea refract light, the iris controls the pupil, and the extraocular muscles aim the globe.',
    attributes: [
      { label: 'Coats', value: 'Fibrous (sclera, cornea), vascular (choroid, ciliary body, iris), neural (retina)' },
      { label: 'Refractive media', value: 'Cornea, aqueous humour, lens, vitreous body' },
      { label: 'Dimensions', value: 'About 24 mm anteroposterior diameter in the adult' },
      {
        label: 'Nerve supply',
        value: 'Optic nerve (II) for vision; oculomotor (III), trochlear (IV) and abducens (VI) for movement; ophthalmic division of trigeminal (V1) for sensation',
      },
    ],
    facts: [
      'The cornea provides about two-thirds of the refractive power of the eye, but the lens provides the adjustable part.',
      'The retina has no pain fibres; retinal detachment is painless, which is why a shadow in the visual field needs urgent assessment.',
      'The optic disc is a blind spot because it carries no photoreceptors where the axons leave the globe.',
    ],
    terminology: [
      { term: 'Uvea', meaning: 'The middle vascular coat: iris, ciliary body and choroid together.' },
      { term: 'Fundus', meaning: 'The interior of the posterior globe seen through the pupil with an ophthalmoscope.' },
    ],
    references: [
      ...STANDARD_REFS,
      { work: "Wheater's Functional Histology", edition: '6th edition', note: 'Coats, photoreceptors and refractive media.' },
    ],
    relations: [
      { id: 'skull', kind: 'part-of', note: 'Within the bony orbit' },
      { id: 'optic-nerve', kind: 'projects-to' },
      { id: 'brain', kind: 'projects-to', note: 'Optic radiation to the occipital cortex' },
      { id: 'lacrimal-apparatus', kind: 'adjacent' },
    ],
    parts: [],
  },
  {
    id: 'lacrimal-apparatus',
    name: 'Lacrimal apparatus',
    latin: 'Apparatus lacrimalis',
    category: 'organ',
    system: 'nervous',
    region: 'head',
    parentId: 'eyeball',
    view: 'body',
    location:
      'From the superolateral orbit, where the lacrimal gland sits in its fossa, across the eye to the lacrimal sac and nasolacrimal duct in the medial wall.',
    functions: [
      'Secretes tears that lubricate the cornea and conjunctiva and wash away debris',
      'Drains tears from the ocular surface into the inferior nasal meatus',
    ],
    description:
      'The lacrimal gland lies in the lacrimal fossa of the frontal bone and drains through several ducts into the superior fornix of the conjunctiva. Tears spread across the eye with each blink, then collect at the medial canthus and pass through the upper and lower canaliculi into the lacrimal sac, which continues as the nasolacrimal duct to open beneath the inferior nasal concha. The system is a balance between secretion and drainage, so a blocked duct causes a watering eye rather than a dry one.',
    attributes: [
      { label: 'Parts', value: 'Lacrimal gland, canaliculi, lacrimal sac, nasolacrimal duct' },
      { label: 'Nerve supply', value: 'Secretomotor parasympathetic fibres from the facial nerve via the pterygopalatine ganglion; sensory from the ophthalmic division of the trigeminal' },
      { label: 'Drainage', value: 'Into the inferior nasal meatus beneath the inferior nasal concha' },
    ],
    facts: [
      'A blocked nasolacrimal duct causes epiphora — tears spilling over the lid — rather than dry eye.',
      'The lacrimal gland occupies the lacrimal fossa in the lateral part of the frontal bone.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'eyeball', kind: 'part-of' },
      { id: 'nasal-cavity', kind: 'drains', note: 'Nasolacrimal duct opens into the inferior meatus' },
      { id: 'lacrimal-bone', kind: 'adjacent' },
    ],
    parts: [],
  },
  {
    id: 'azygos-vein',
    name: 'Azygos vein',
    latin: 'Vena azygos',
    category: 'vein',
    system: 'cardiovascular',
    region: 'thorax',
    parentId: 'inferior-vena-cava',
    view: 'body',
    location:
      'Ascends on the right side of the thoracic vertebral bodies from the abdomen to the arch over the right main bronchus, where it joins the superior vena cava.',
    functions: [
      'Drains the posterior thoracic wall, the oesophagus, the bronchi and the pericardium',
      'Connects the superior and inferior venae cavae as a collateral pathway when either is obstructed',
    ],
    description:
      'The azygos vein is the main tributary of the superior vena cava from the thorax. It begins below the diaphragm as the continuation of the right ascending lumbar vein and runs upward in the posterior mediastinum, receiving the posterior intercostal veins, the hemiazygos and accessory hemiazygos veins, and the oesophageal and bronchial veins. At the level of T4 it arches forward over the root of the right lung and enters the superior vena cava. Because it links the two caval systems, it enlarges visibly when the inferior vena cava is blocked.',
    attributes: [
      { label: 'Origin', value: 'Continuation of the right ascending lumbar and subcostal veins below the diaphragm' },
      { label: 'Termination', value: 'Arches over the right main bronchus at T4 to enter the superior vena cava' },
      { label: 'Tributaries', value: 'Right posterior intercostal veins, hemiazygos and accessory hemiazygos veins, oesophageal, bronchial and pericardial veins' },
      { label: 'Valves', value: 'A valve at its termination prevents reflux from the superior vena cava' },
    ],
    facts: [
      'The azygos vein is a natural collateral channel in superior vena cava obstruction, which is why the chest wall veins dilate.',
      'The azygos arch is a landmark in thoracic surgery and on the lateral chest radiograph.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'superior-vena-cava', kind: 'drains' },
      { id: 'inferior-vena-cava', kind: 'drains', note: 'Via the ascending lumbar connection' },
      { id: 'esophagus', kind: 'drains' },
      { id: 'right-lung', kind: 'adjacent', note: 'Arches over the right main bronchus' },
    ],
    parts: [],
  },
  {
    id: 'calcaneal-tendon',
    name: 'Calcaneal tendon',
    latin: 'Tendo calcaneus',
    scientificName: 'Achilles tendon',
    category: 'tendon',
    system: 'muscular',
    region: 'lower-limb',
    view: 'body',
    location:
      'Down the back of the leg, formed by the fusion of the gastrocnemius and soleus tendons about 15 cm above the heel and inserting on the calcaneal tuberosity.',
    functions: [
      'Transmits the force of the calf muscles to the calcaneus to plantarflex the ankle',
      'Stores and releases elastic energy during running and jumping',
    ],
    description:
      'The calcaneal tendon is the strongest tendon in the body, able to withstand loads several times body weight during running. It is formed by the convergence of the gastrocnemius and soleus aponeuroses, which spiral as they descend so that the gastrocnemius fibres come to lie posterolateral. It inserts onto the posterior calcaneal tuberosity, separated from the bone by the retrocalcaneal bursa and from the skin by the subcutaneous calcaneal bursa. Its blood supply is poorest in the mid-substance, which is where most ruptures occur.',
    attributes: [
      { label: 'Formed by', value: 'Gastrocnemius and soleus tendons, merging about 15 cm above the calcaneus' },
      { label: 'Insertion', value: 'Posterior surface of the calcaneal tuberosity' },
      { label: 'Action', value: 'Plantarflexes the ankle and, through the subtalar joint, inverts the foot' },
      { label: 'Nerve supply', value: 'Tibial nerve (S1–S2) via the muscles of the triceps surae' },
    ],
    facts: [
      'The tendon rotates about 90° as it descends, so its superficial fibres come from the gastrocnemius.',
      'A rupture is often felt as a sudden blow to the back of the leg, and the Thompson test confirms it.',
    ],
    references: [
      { work: 'Terminologia Anatomica', edition: 'FIPAT, 2nd edition' },
      { work: "Gray's Anatomy: The Anatomical Basis of Clinical Practice", edition: '42nd edition' },
      { work: 'Clinically Oriented Anatomy (Moore, Dalley & Agur)', edition: '8th edition' },
    ],
    relations: [
      { id: 'calcaneus', kind: 'attaches-to' },
      { id: 'gastrocnemius', kind: 'attaches-to' },
    ],
    parts: [],
  },
]