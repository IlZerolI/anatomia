import type { Structure } from '@/types/anatomy'
import { bone } from './bone-builder'

/**
 * Individual bones of the skull.
 *
 * Every record here is drawn from the segmented BodyParts3D surface of that
 * exact bone (see the `substructures` block of `assets/crosswalk.json`), not
 * from a procedural approximation: the frontal bone is the real left and right
 * frontal segments, the temporal bone the real petrous and squamous surfaces.
 * The aggregate "Skull" record therefore holds no geometry of its own; it is the
 * parent of these bones and is drawn by them.
 */
export const SKULL_BONES: Structure[] = [
  bone({
    id: 'frontal-bone',
    name: 'Frontal bone',
    latin: 'Os frontale',
    region: 'head',
    parentId: 'skull',
    location:
      'Anterior part of the cranial vault: the forehead, the roof of both orbits and the floor of the anterior cranial fossa.',
    functions: [
      'Protects the frontal lobes of the brain and the olfactory tracts',
      'Forms the orbital roof and the upper margin of each orbit',
      'Contains the frontal air sinus, which lightens the skull and resonates the voice',
    ],
    description:
      'The frontal bone is a single unpaired bone that ossifies from two centres and normally fuses in the midline during childhood; a persisting metopic suture is present in a small minority of adults. Its squamous part forms the forehead and meets the parietal bones at the coronal suture. The orbital plates, thin enough to be translucent, separate the anterior cranial fossa from the orbits, and the frontal sinus lies between their tables above the nasion.',
    attributes: [
      { label: 'Parts', value: 'Squamous part, two orbital plates, nasal part' },
      {
        label: 'Articulations',
        value: 'Parietal, sphenoid, ethmoid, nasal, maxillary, zygomatic and lacrimal bones',
      },
      {
        label: 'Landmarks',
        value: 'Glabella, superciliary arches, supraorbital notch, nasion, frontal crest, frontal sinus',
      },
      { label: 'Development', value: 'Intramembranous ossification from two primary centres' },
    ],
    facts: [
      'The supraorbital notch transmits the supraorbital nerve and vessels, and is a palpable landmark for its position.',
      'Frontal sinus fracture can tear the dura and produce cerebrospinal fluid rhinorrhoea.',
    ],
    relations: [
      { id: 'parietal-bone', kind: 'articulates-with', note: 'Coronal suture' },
      { id: 'sphenoid-bone', kind: 'articulates-with' },
      { id: 'ethmoid-bone', kind: 'articulates-with', note: 'Cribriform plate and orbital roof' },
      { id: 'nasal-bone', kind: 'articulates-with' },
      { id: 'maxilla', kind: 'articulates-with' },
      { id: 'zygomatic-bone', kind: 'articulates-with' },
      { id: 'brain', kind: 'adjacent', note: 'Anterior cranial fossa floors the frontal lobes' },
    ],
  }),
  bone({
    id: 'parietal-bone',
    name: 'Parietal bone',
    latin: 'Os parietale',
    region: 'head',
    parentId: 'skull',
    location:
      'Upper lateral wall of the cranial vault, one on each side, between the frontal, occipital, temporal and sphenoid bones.',
    functions: [
      'Completes the lateral wall and roof of the cranial vault over the parietal lobe',
      'Provides attachment for the temporalis fascia and the galea aponeurotica',
    ],
    description:
      'Each parietal bone is a curved quadrilateral plate with a frontal, sagittal, occipital and squamous border. The sagittal border meets its partner at the sagittal suture, thickened into the parietal eminence over the widest part of the skull. Grooves on its inner surface carry the middle meningeal vessels and the superior sagittal sinus, and the parietal foramina, when present, transmit emissary veins.',
    attributes: [
      { label: 'Borders', value: 'Sagittal, frontal, occipital and squamous, plus the sphenoidal angle' },
      {
        label: 'Articulations',
        value: 'Contralateral parietal, frontal, occipital, temporal and sphenoid bones',
      },
      {
        label: 'Landmarks',
        value: 'Parietal eminence, parietal foramen, superior and inferior temporal lines, meningeal grooves',
      },
      { label: 'Development', value: 'Intramembranous ossification; the fontanelle closes in the second year' },
    ],
    facts: [
      'The parietal bones are the commonest site of a depressed skull fracture from a lateral blow.',
      'A persistent parietal foramen transmits an emissary vein to the superior sagittal sinus.',
    ],
    relations: [
      { id: 'frontal-bone', kind: 'articulates-with', note: 'Coronal suture' },
      { id: 'occipital-bone', kind: 'articulates-with', note: 'Lambdoid suture' },
      { id: 'temporal-bone', kind: 'articulates-with', note: 'Squamous suture' },
      { id: 'sphenoid-bone', kind: 'articulates-with', note: 'Pterion' },
    ],
  }),
  bone({
    id: 'temporal-bone',
    name: 'Temporal bone',
    latin: 'Os temporale',
    region: 'head',
    parentId: 'skull',
    location:
      'Lateral wall and base of the skull on each side, housing the middle and inner ear and forming the temporomandibular joint.',
    functions: [
      'Encloses the middle ear, the cochlea and the vestibular apparatus',
      'Forms the mandibular fossa for the temporomandibular joint',
      'Transmits the internal carotid artery and the facial and vestibulocochlear nerves',
    ],
    description:
      'The temporal bone is the most complex bone of the skull, formed by fusion of squamous, tympanic, petrous and mastoid parts. The petrous part is a wedge of dense bone that contains the bony labyrinth and the internal acoustic meatus; the mastoid part is hollowed into air cells that communicate with the middle ear. The styloid process projects downward and gives attachment to the stylohyoid and styloglossus muscles.',
    attributes: [
      { label: 'Parts', value: 'Squamous, tympanic, petrous and mastoid parts, plus the styloid process' },
      {
        label: 'Articulations',
        value: 'Occipital, parietal, sphenoid and zygomatic bones; mandible at the temporomandibular joint',
      },
      {
        label: 'Landmarks',
        value: 'Mastoid process, styloid process, external acoustic meatus, internal acoustic meatus, carotid canal, jugular foramen, mandibular fossa',
      },
      { label: 'Contents', value: 'Middle ear ossicles, facial nerve canal, carotid canal, sigmoid sinus groove' },
    ],
    facts: [
      'The facial nerve runs in the facial canal through the petrous part; its inflammation causes Bell palsy.',
      'A fracture through the petrous part can produce haemotympanum and cerebrospinal fluid otorrhoea.',
    ],
    relations: [
      { id: 'occipital-bone', kind: 'articulates-with' },
      { id: 'parietal-bone', kind: 'articulates-with' },
      { id: 'sphenoid-bone', kind: 'articulates-with', note: 'Sphenosquamosal suture and petrous apex' },
      { id: 'zygomatic-bone', kind: 'articulates-with', note: 'Zygomatic process' },
      { id: 'mandible', kind: 'articulates-with', note: 'Temporomandibular joint' },
    ],
  }),
  bone({
    id: 'occipital-bone',
    name: 'Occipital bone',
    latin: 'Os occipitale',
    region: 'head',
    parentId: 'skull',
    location:
      'Posterior and inferior part of the cranium, pierced by the foramen magnum where the brainstem becomes the spinal cord.',
    functions: [
      'Surrounds the foramen magnum and transmits the medulla, vertebral arteries and spinal accessory nerves',
      'Forms the occipital condyles that articulate with the atlas',
      'Gives the posterior cranial fossa its floor, supporting the cerebellum',
    ],
    description:
      'The occipital bone has a squamous part behind the foramen magnum, two lateral parts carrying the occipital condyles, and a basilar part in front that joins the sphenoid at the spheno-occipital synchondrosis. The internal occipital protuberance marks the confluence of the sinuses, and the external protuberance is a palpable landmark at the back of the head. Its squamous part is thin and gives attachment to the suboccipital muscles.',
    attributes: [
      { label: 'Parts', value: 'Squamous, two lateral and basilar parts around the foramen magnum' },
      {
        label: 'Articulations',
        value: 'Atlas at the atlanto-occipital joints, axis, sphenoid, parietal and temporal bones',
      },
      {
        label: 'Landmarks',
        value: 'Foramen magnum, occipital condyles, external and internal occipital protuberance, nuchal lines, hypoglossal canal',
      },
      { label: 'Development', value: 'Endochondral ossification; the basilar synchondrosis fuses at 18–25 years' },
    ],
    facts: [
      'The atlanto-occipital joint allows about 10° of flexion and extension — a yes movement — but almost no rotation.',
      'A blow to the chin can drive the occipital condyles into the atlas and injure the vertebral arteries.',
    ],
    relations: [
      { id: 'atlas', kind: 'articulates-with', note: 'Atlanto-occipital joint' },
      { id: 'axis', kind: 'adjacent' },
      { id: 'sphenoid-bone', kind: 'articulates-with', note: 'Spheno-occipital synchondrosis' },
      { id: 'parietal-bone', kind: 'articulates-with', note: 'Lambdoid suture' },
      { id: 'temporal-bone', kind: 'articulates-with' },
      { id: 'spinal-cord', kind: 'adjacent', note: 'Medulla passes through the foramen magnum' },
    ],
  }),
  bone({
    id: 'sphenoid-bone',
    name: 'Sphenoid bone',
    latin: 'Os sphenoidale',
    region: 'head',
    parentId: 'skull',
    location:
      'Central to the skull base, articulating with every other cranial bone and bridging the anterior and middle cranial fossae.',
    functions: [
      'Forms the sella turcica, which cradles the pituitary gland',
      'Contributes to the orbital walls, the middle cranial fossa and the nasal cavity',
      'Transmits the optic nerve, the ophthalmic artery and the trigeminal branches',
    ],
    description:
      'The sphenoid is shaped like a bat with outstretched wings. Its body contains the sphenoidal air sinus and bears the sella turcica, a saddle whose hypophyseal fossa holds the pituitary. The greater wings form part of the middle cranial fossa and the lateral orbital wall; the lesser wings end in the anterior clinoid processes. The pterygoid processes hang down to give attachment to the medial and lateral pterygoid muscles.',
    attributes: [
      { label: 'Parts', value: 'Body, greater wings, lesser wings, pterygoid processes' },
      {
        label: 'Articulations',
        value: 'Frontal, parietal, temporal, occipital, ethmoid, vomer, palatine, zygomatic and maxillary bones',
      },
      {
        label: 'Landmarks',
        value: 'Sella turcica, hypophyseal fossa, optic canal, superior orbital fissure, foramen rotundum, foramen ovale, foramen spinosum, pterygoid processes',
      },
      { label: 'Contents', value: 'Pituitary gland in the hypophyseal fossa; sphenoidal sinus in the body' },
    ],
    facts: [
      'The optic canal and superior orbital fissure lie between the body and the lesser wing, so a sphenoid wing meningioma can compress the optic nerve.',
      'Transsphenoidal surgery reaches the pituitary through the sphenoidal sinus without opening the cranium.',
    ],
    relations: [
      { id: 'frontal-bone', kind: 'articulates-with' },
      { id: 'ethmoid-bone', kind: 'articulates-with' },
      { id: 'temporal-bone', kind: 'articulates-with' },
      { id: 'occipital-bone', kind: 'articulates-with' },
      { id: 'vomer', kind: 'articulates-with' },
      { id: 'palatine-bone', kind: 'articulates-with' },
      { id: 'pituitary', kind: 'contains', note: 'Hypophyseal fossa of the sella turcica' },
    ],
  }),
  bone({
    id: 'ethmoid-bone',
    name: 'Ethmoid bone',
    latin: 'Os ethmoidale',
    region: 'head',
    parentId: 'skull',
    location:
      'Between the orbits, forming the roof of the nasal cavity and the upper part of the nasal septum.',
    functions: [
      'Its cribriform plate transmits the olfactory nerve filaments from the nasal mucosa to the olfactory bulb',
      'Forms the medial orbital wall and the upper lateral wall of the nasal cavity',
      'Supports the superior and middle nasal conchae, which humidify and warm inspired air',
    ],
    description:
      'The ethmoid is a light, spongy bone of the viscerocranium. The cribriform plate is perforated by the olfactory foramina and bears the crista galli, to which the falx cerebri attaches. Below it hang the ethmoidal labyrinths with the superior and middle conchae, and between them the perpendicular plate completes the bony nasal septum. The ethmoidal air cells lie within the labyrinth and drain into the middle meatus.',
    attributes: [
      { label: 'Parts', value: 'Cribriform plate, crista galli, perpendicular plate, two ethmoidal labyrinths' },
      {
        label: 'Articulations',
        value: 'Frontal, sphenoid, nasal, maxillary, lacrimal and palatine bones, vomer and inferior nasal concha',
      },
      {
        label: 'Landmarks',
        value: 'Cribriform plate, crista galli, superior and middle nasal conchae, ethmoidal air cells, lamina papyracea',
      },
      { label: 'Contents', value: 'Olfactory nerve filaments; ethmoidal air cells' },
    ],
    facts: [
      'The lamina papyracea is paper-thin; a blow to the eye can fracture it and trap the medial rectus, limiting gaze.',
      'Cerebrospinal fluid rhinorrhoea after head injury often indicates a fracture of the cribriform plate.',
    ],
    relations: [
      { id: 'frontal-bone', kind: 'articulates-with' },
      { id: 'sphenoid-bone', kind: 'articulates-with' },
      { id: 'vomer', kind: 'articulates-with', note: 'Perpendicular plate' },
      { id: 'nasal-bone', kind: 'articulates-with' },
      { id: 'maxilla', kind: 'articulates-with' },
      { id: 'inferior-nasal-concha', kind: 'articulates-with' },
      { id: 'nasal-cavity', kind: 'adjacent', note: 'Cribriform plate forms its roof' },
    ],
  }),
  bone({
    id: 'vomer',
    name: 'Vomer',
    latin: 'Vomer',
    region: 'head',
    parentId: 'skull',
    location: 'Posteroinferior part of the nasal septum, resting on the maxillae and palatine bones.',
    functions: [
      'Forms the posterior and inferior part of the bony nasal septum',
      'Separates the two nasal cavities and supports the septal cartilage',
    ],
    description:
      'The vomer is a thin, plough-shaped plate of bone that forms the lower back part of the nasal septum. Its upper border is grooved to receive the rostrum of the sphenoid and the perpendicular plate of the ethmoid; its lower border sits in the nasal crest of the maxilla and palatine bone. Because it is so thin, it is easily deviated by trauma, which is one cause of a septal spur.',
    attributes: [
      { label: 'Parts', value: 'Two alae superiorly, a grooved upper border and a lower border in the nasal crest' },
      {
        label: 'Articulations',
        value: 'Sphenoid, ethmoid, both maxillae, both palatine bones and the septal nasal cartilage',
      },
      { label: 'Landmarks', value: 'Alae of the vomer, vomerine groove, nasal crest, choanae' },
    ],
    facts: [
      'The vomer is one of the few skull bones with no muscle attaching directly to it.',
      'A deviated septum usually involves the vomer and the perpendicular plate of the ethmoid together.',
    ],
    relations: [
      { id: 'sphenoid-bone', kind: 'articulates-with' },
      { id: 'ethmoid-bone', kind: 'articulates-with' },
      { id: 'maxilla', kind: 'articulates-with' },
      { id: 'palatine-bone', kind: 'articulates-with' },
      { id: 'nasal-cavity', kind: 'adjacent' },
    ],
  }),
  bone({
    id: 'nasal-bone',
    name: 'Nasal bone',
    latin: 'Os nasale',
    region: 'head',
    parentId: 'skull',
    location: 'Bridge of the nose, between the frontal bone above and the nasal cartilages below.',
    functions: [
      'Forms the bony bridge of the nose',
      'Protects the upper nasal cavity and supports the nasal cartilages',
    ],
    description:
      'Each nasal bone is a small oblong plate, thicker and narrower above where it meets the frontal bone at the nasion, and wider below where it joins the nasal cartilage. The two bones meet in the midline at the internasal suture. Their anterior surface is convex and covered only by skin and the procerus muscle, which is why the nasal bridge is so vulnerable to a direct blow.',
    attributes: [
      { label: 'Articulations', value: 'Frontal bone, contralateral nasal bone, maxilla and lateral nasal cartilage' },
      { label: 'Landmarks', value: 'Nasion, internasal suture, piriform aperture margin' },
      { label: 'Development', value: 'Intramembranous ossification in the nasal capsule' },
    ],
    facts: [
      'Nasal bone fracture is the commonest facial fracture and is usually diagnosed clinically rather than radiologically.',
      'The nasion, where the nasal bones meet the frontal bone, is a craniometric landmark.',
    ],
    relations: [
      { id: 'frontal-bone', kind: 'articulates-with' },
      { id: 'maxilla', kind: 'articulates-with' },
      { id: 'nasal-cavity', kind: 'adjacent' },
    ],
  }),
  bone({
    id: 'lacrimal-bone',
    name: 'Lacrimal bone',
    latin: 'Os lacrimale',
    region: 'head',
    parentId: 'skull',
    location: 'Anterior part of the medial orbital wall, behind the maxilla and below the frontal bone.',
    functions: [
      'Forms the fossa for the lacrimal sac and part of the nasolacrimal canal',
      'Completes the medial wall of the orbit',
    ],
    description:
      'The lacrimal bone is the smallest and most fragile bone of the face. Its orbital surface carries the lacrimal groove, which is converted into the nasolacrimal canal by the maxilla and conveys tears from the lacrimal sac to the inferior nasal meatus. Its medial surface completes the ethmoidal air cells and part of the middle nasal meatus. It is rarely fractured in isolation.',
    attributes: [
      { label: 'Articulations', value: 'Frontal, ethmoid, maxillary and inferior nasal concha bones' },
      { label: 'Landmarks', value: 'Lacrimal groove, lacrimal sac fossa, posterior lacrimal crest, nasolacrimal canal' },
      { label: 'Contents', value: 'Lacrimal sac and the upper nasolacrimal duct' },
    ],
    facts: [
      'The lacrimal bone is the only facial bone that is not normally palpable through the skin.',
      'Dacryocystorhinostomy bypasses a blocked nasolacrimal duct by opening the lacrimal sac into the nasal cavity through this bone.',
    ],
    relations: [
      { id: 'frontal-bone', kind: 'articulates-with' },
      { id: 'ethmoid-bone', kind: 'articulates-with' },
      { id: 'maxilla', kind: 'articulates-with' },
      { id: 'nasal-cavity', kind: 'adjacent', note: 'Nasolacrimal canal opens beneath the inferior concha' },
    ],
  }),
  bone({
    id: 'maxilla',
    name: 'Maxilla',
    latin: 'Maxilla',
    region: 'head',
    parentId: 'skull',
    location: 'Central to the face, forming the upper jaw, the floor of the orbit and the lateral wall of the nasal cavity.',
    functions: [
      'Carries the upper teeth and forms the hard palate with its fellow',
      'Forms the floor of the orbit, the lateral nasal wall and the anterior wall of the maxillary sinus',
      'Anchors the muscles of facial expression and mastication',
    ],
    description:
      'The maxilla is a paired bone with a body and frontal, zygomatic, alveolar and palatine processes. Its body is hollowed by the maxillary sinus, the largest paranasal sinus, which drains through a small ostium high on its medial wall into the middle meatus. The alveolar process carries the upper teeth, and the infraorbital nerve emerges on the anterior surface at the infraorbital foramen.',
    attributes: [
      { label: 'Parts', value: 'Body, frontal, zygomatic, alveolar and palatine processes' },
      {
        label: 'Articulations',
        value: 'Frontal, ethmoid, nasal, lacrimal, zygomatic, palatine, vomer, inferior nasal concha and the contralateral maxilla',
      },
      {
        label: 'Landmarks',
        value: 'Infraorbital foramen, anterior nasal spine, canine fossa, incisive canal, maxillary sinus, alveolar process',
      },
      { label: 'Nerve supply', value: 'Maxillary division of the trigeminal (V2) via the infraorbital and superior alveolar nerves' },
    ],
    facts: [
      'Because the maxillary sinus ostium sits high on the medial wall, sinus drainage depends on ciliary action rather than gravity.',
      'A Le Fort fracture follows the lines of weakness that run through the maxilla and the pterygoid plates.',
    ],
    relations: [
      { id: 'frontal-bone', kind: 'articulates-with' },
      { id: 'zygomatic-bone', kind: 'articulates-with' },
      { id: 'nasal-bone', kind: 'articulates-with' },
      { id: 'palatine-bone', kind: 'articulates-with' },
      { id: 'vomer', kind: 'articulates-with' },
      { id: 'ethmoid-bone', kind: 'articulates-with' },
      { id: 'mandible', kind: 'articulates-with', note: 'Dental occlusion only; no synovial joint' },
    ],
  }),
  bone({
    id: 'zygomatic-bone',
    name: 'Zygomatic bone',
    latin: 'Os zygomaticum',
    region: 'head',
    parentId: 'skull',
    location: 'Lateral part of the face, forming the prominence of the cheek and the lateral wall and floor of the orbit.',
    functions: [
      'Forms the cheek prominence and the lateral orbital margin',
      'Transmits the zygomaticofacial and zygomaticotemporal nerves',
      'Gives attachment to masseter and the zygomatic muscles',
    ],
    description:
      'The zygomatic bone is a stout quadrilateral that articulates with the frontal, maxillary, temporal and sphenoid bones. Its temporal process meets the zygomatic process of the temporal bone to form the zygomatic arch, the lever across which masseter works. Its orbital surface contributes to the floor and lateral wall of the orbit, and a small canal transmits the zygomatic nerve.',
    attributes: [
      { label: 'Articulations', value: 'Frontal, maxillary, temporal and sphenoid bones' },
      { label: 'Landmarks', value: 'Frontal process, temporal process, zygomatic arch, zygomaticofacial foramen, orbital surface' },
      { label: 'Nerve supply', value: 'Zygomaticofacial and zygomaticotemporal branches of the maxillary nerve (V2)' },
    ],
    facts: [
      'The zygomatic arch is the most commonly fractured part of the facial skeleton after the nasal bones.',
      'A depressed zygomatic fracture can limit mouth opening by impinging on the coronoid process of the mandible.',
    ],
    relations: [
      { id: 'frontal-bone', kind: 'articulates-with' },
      { id: 'maxilla', kind: 'articulates-with' },
      { id: 'temporal-bone', kind: 'articulates-with', note: 'Zygomatic arch' },
      { id: 'sphenoid-bone', kind: 'articulates-with' },
      { id: 'masseter', kind: 'attaches-to' },
    ],
  }),
  bone({
    id: 'palatine-bone',
    name: 'Palatine bone',
    latin: 'Os palatinum',
    region: 'head',
    parentId: 'skull',
    location: 'Between the maxilla and the pterygoid process of the sphenoid, forming the back of the hard palate.',
    functions: [
      'Completes the posterior third of the hard palate',
      'Forms part of the floor of the orbit, the lateral nasal wall and the pterygopalatine fossa',
      'Transmits the greater and lesser palatine nerves and vessels',
    ],
    description:
      'The palatine bone is L-shaped, with a horizontal plate that completes the hard palate and a perpendicular plate that forms part of the lateral nasal wall. Its orbital process contributes a small part of the orbital floor, and its sphenoidal process meets the sphenoid. The greater palatine foramen, between the maxilla and the palatine bone, transmits the greater palatine nerve to the palate.',
    attributes: [
      { label: 'Parts', value: 'Horizontal plate, perpendicular plate, orbital, sphenoidal and pyramidal processes' },
      {
        label: 'Articulations',
        value: 'Maxilla, sphenoid, ethmoid, vomer, inferior nasal concha and the contralateral palatine bone',
      },
      { label: 'Landmarks', value: 'Greater and lesser palatine foramina, pterygopalatine fossa, nasal crest, conchal crest' },
    ],
    facts: [
      'The greater palatine foramen is the landmark for a maxillary nerve block in dentistry.',
      'The pyramidal process is the meeting point of the palatine bone with the pterygoid plates.',
    ],
    relations: [
      { id: 'maxilla', kind: 'articulates-with' },
      { id: 'sphenoid-bone', kind: 'articulates-with' },
      { id: 'ethmoid-bone', kind: 'articulates-with' },
      { id: 'vomer', kind: 'articulates-with' },
      { id: 'inferior-nasal-concha', kind: 'articulates-with' },
    ],
  }),
  bone({
    id: 'inferior-nasal-concha',
    name: 'Inferior nasal concha',
    latin: 'Concha nasalis inferior',
    region: 'head',
    parentId: 'skull',
    location: 'Lowest of the nasal conchae, on the lateral wall of each nasal cavity above the inferior meatus.',
    functions: [
      'Turbinates and humidifies inspired air over its erectile mucosa',
      'Directs airflow toward the olfactory region and protects the nasolacrimal opening',
    ],
    description:
      'The inferior nasal concha is a separate bone, unlike the superior and middle conchae, which are parts of the ethmoid. It is a curved, scroll-like plate whose medial surface is covered by thick, vascular erectile mucosa. Beneath it lies the inferior meatus, into which the nasolacrimal duct opens. Its mucosa swells and shrinks with posture and inflammation, and enlargement of the conchae is a common cause of nasal obstruction.',
    attributes: [
      { label: 'Articulations', value: 'Maxilla, palatine, ethmoid and lacrimal bones' },
      { label: 'Landmarks', value: 'Inferior meatus, lacrimal process, maxillary and ethmoidal processes' },
      { label: 'Mucosa', value: 'Thick cavernous mucosa with a rich venous plexus' },
    ],
    facts: [
      'The inferior concha is the only nasal concha that is a bone in its own right.',
      'Inferior turbinate hypertrophy is treated by submucosal diathermy or turbinoplasty when conservative measures fail.',
    ],
    relations: [
      { id: 'maxilla', kind: 'articulates-with' },
      { id: 'palatine-bone', kind: 'articulates-with' },
      { id: 'ethmoid-bone', kind: 'articulates-with' },
      { id: 'nasal-cavity', kind: 'adjacent' },
    ],
  }),
  bone({
    id: 'hyoid-bone',
    name: 'Hyoid bone',
    latin: 'Os hyoideum',
    region: 'neck',
    parentId: 'skull',
    location: 'In the anterior neck at the level of C3, suspended between the mandible and the larynx.',
    functions: [
      'Suspends the larynx and keeps the airway open',
      'Gives attachment to the suprahyoid and infrahyoid muscles, moving the tongue and larynx during swallowing',
    ],
    description:
      'The hyoid is a U-shaped bone with a body, two greater horns and two lesser horns. It is unique among bones in having no synovial articulation with any other bone: it is suspended by the stylohyoid ligaments and a sling of muscles. During swallowing the suprahyoid muscles lift it, which elevates the larynx and closes the epiglottis, and the infrahyoid muscles then return it to rest.',
    attributes: [
      { label: 'Parts', value: 'Body, two greater horns, two lesser horns' },
      { label: 'Attachments', value: 'Suprahyoid and infrahyoid muscles; stylohyoid ligament; thyrohyoid membrane' },
      { label: 'Landmarks', value: 'Body, greater and lesser horns, thyrohyoid membrane attachment' },
    ],
    facts: [
      'A fractured hyoid in a deceased person suggests strangulation, because the bone is otherwise well protected by the mandible.',
      'The hyoid is the only bone that does not articulate with another bone.',
    ],
    relations: [
      { id: 'mandible', kind: 'adjacent' },
      { id: 'larynx', kind: 'adjacent', note: 'Suspended above the thyroid cartilage' },
      { id: 'tongue', kind: 'adjacent', note: 'Base of tongue attaches to the hyoid' },
    ],
  }),
]
