import type { Structure } from '@/types/anatomy'
import { STANDARD_REFS } from './refs'

/** Alveolar clusters, generated as a cloud of small sacs inside each lung. */
const alveolarSacs = (side: 1 | -1) =>
  Array.from({ length: 14 }, (_, i) => {
    const angle = (i / 14) * Math.PI * 2
    return {
      shape: { kind: 'sphere', radius: 0.007, segments: 10 } as const,
      position: [
        side * (0.072 + Math.cos(angle) * 0.026),
        0.335 + Math.sin(angle) * 0.05,
        0.004 + Math.cos(angle * 2) * 0.024,
      ] as [number, number, number],
    }
  })

export const RESPIRATORY: Structure[] = [
  {
    id: 'nasal-cavity',
    name: 'Nasal cavity',
    latin: 'Cavitas nasi',
    category: 'cavity',
    system: 'respiratory',
    region: 'head',
    view: 'body',
    location: 'Between the nostrils and the nasopharynx, divided in two by the nasal septum.',
    functions: [
      'Warms, humidifies and filters inspired air',
      'Houses the olfactory epithelium for smell',
      'Resonates the voice and drains the paranasal sinuses and lacrimal ducts',
    ],
    description:
      'Each half of the nasal cavity has a roof, floor, medial wall (the septum) and a lateral wall bearing the superior, middle and inferior conchae. Beneath each concha lies a meatus receiving the drainage of a group of sinuses and the nasolacrimal duct. The mucosa is respiratory except over the superior concha and roof, where olfactory epithelium sits, and the whole cavity is lined with ciliated epithelium that sweeps mucus toward the pharynx.',
    attributes: [
      { label: 'Boundaries', value: 'Roof (cribriform plate), floor (hard palate), septum and lateral wall with conchae' },
      { label: 'Openings', value: 'Nostrils anteriorly; choanae into the nasopharynx posteriorly' },
      { label: 'Drainage', value: 'Frontal, ethmoidal, maxillary and sphenoidal sinuses; nasolacrimal duct' },
      { label: 'Nerve supply', value: 'Olfactory nerve for smell; trigeminal branches for general sensation' },
    ],
    facts: [
      'The septum is deviated in a majority of adults, usually without symptoms.',
      'The nasal cycle alternates congestion between the two sides over a few hours.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'pharynx', kind: 'projects-to' },
      { id: 'larynx', kind: 'adjacent' },
      { id: 'skull', kind: 'contains' },
    ],
    parts: [
      // Each half of the cavity is an air passage, not a bubble: tall and narrow,
      // running from the nostril up and back to the choana, widest at the middle
      // where the meatuses open beneath the conchae.
      {
        shape: {
          kind: 'sweep',
          points: [
            [0.012, 0.648, 0.08],
            [0.013, 0.654, 0.064],
            [0.013, 0.66, 0.05],
            [0.013, 0.665, 0.038],
            [0.011, 0.667, 0.026],
          ],
          radii: [0.015, 0.008],
          radiiEnd: [0.011, 0.007],
          profile: [0.65, 0.95, 1, 0.95, 0.8],
          flat: 2.4,
          segments: 28,
          radialSegments: 20,
        },
        mirror: true,
      },
      // The nasal septum divides the two halves and forms the medial wall of
      // each passage.
      {
        shape: {
          kind: 'sweep',
          points: [
            [0, 0.66, 0.086],
            [0, 0.662, 0.07],
            [0, 0.664, 0.054],
            [0, 0.666, 0.038],
            [0, 0.668, 0.028],
          ],
          radii: [0.017, 0.0016],
          radiiEnd: [0.012, 0.0012],
          profile: [0.75, 1, 1, 1, 0.85],
          flat: 5,
          segments: 24,
          radialSegments: 14,
        },
      },
      // Three conchae per side: curled shelves that spring from the lateral
      // wall and roll down and medially over a meatus.
      {
        shape: {
          kind: 'sweep',
          points: [
            [0.022, 0.643, 0.068],
            [0.023, 0.641, 0.056],
            [0.021, 0.643, 0.044],
            [0.017, 0.647, 0.034],
          ],
          radii: [0.0055, 0.0035],
          radiiEnd: [0.0025, 0.0018],
          profile: [0.55, 1, 1, 0.5],
          segments: 22,
          radialSegments: 14,
        },
        mirror: true,
      },
      {
        shape: {
          kind: 'sweep',
          points: [
            [0.021, 0.655, 0.064],
            [0.022, 0.654, 0.052],
            [0.02, 0.656, 0.042],
            [0.016, 0.66, 0.034],
          ],
          radii: [0.005, 0.003],
          radiiEnd: [0.0022, 0.0016],
          profile: [0.55, 1, 1, 0.5],
          segments: 20,
          radialSegments: 14,
        },
        mirror: true,
      },
      {
        shape: {
          kind: 'sweep',
          points: [
            [0.018, 0.668, 0.06],
            [0.019, 0.667, 0.05],
            [0.017, 0.669, 0.042],
            [0.014, 0.672, 0.036],
          ],
          radii: [0.004, 0.0026],
          radiiEnd: [0.0018, 0.0014],
          profile: [0.55, 1, 1, 0.5],
          segments: 18,
          radialSegments: 12,
        },
        mirror: true,
      },
    ],
  },
  {
    id: 'pharynx',
    name: 'Pharynx',
    latin: 'Pharynx',
    category: 'cavity',
    system: 'respiratory',
    region: 'neck',
    view: 'body',
    location: 'A muscular tube behind the nasal and oral cavities, from the skull base to the oesophagus at C6.',
    functions: [
      'Conducts air from the nasal cavity to the larynx',
      'Conducts food from the mouth to the oesophagus',
      'Contributes to resonance of the voice',
    ],
    description:
      'The pharynx has three parts: nasopharynx, oropharynx and laryngopharynx. Its wall is skeletal muscle in an inner longitudinal and an outer circular layer, with the gaps between constrictors transmitting vessels and nerves. The nasopharynx contains the pharyngeal tonsil and the openings of the auditory tubes; the oropharynx is bounded by the palatoglossal and palatopharyngeal arches.',
    attributes: [
      { label: 'Parts', value: 'Nasopharynx, oropharynx, laryngopharynx' },
      { label: 'Muscles', value: 'Superior, middle and inferior constrictors; stylopharyngeus, palatopharyngeus and salpingopharyngeus' },
      { label: 'Nerve supply', value: 'Pharyngeal plexus formed by the vagus and glossopharyngeal nerves' },
    ],
    facts: [
      'The auditory tube opens into the nasopharynx and equalises middle-ear pressure.',
      'Because it is open to the nasal cavity, the pharynx is the route for the spread of upper respiratory infection to the middle ear.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'nasal-cavity', kind: 'adjacent' },
      { id: 'larynx', kind: 'projects-to' },
      { id: 'esophagus', kind: 'projects-to' },
      { id: 'oral-cavity', kind: 'adjacent' },
      { id: 'larynx', kind: 'adjacent' },
    ],
    parts: [{ shape: { kind: 'tube', radius: 0.019, points: [[0, 0.648, 0.014], [0, 0.6, 0.018], [0, 0.575, 0.026], [0, 0.556, 0.034]] } }],
  },
  {
    id: 'larynx',
    name: 'Larynx',
    latin: 'Larynx',
    scientificName: 'Voice box',
    category: 'organ',
    system: 'respiratory',
    region: 'neck',
    view: 'body',
    location: 'In the front of the neck, between the pharynx above and the trachea below, at the level of C4–C6.',
    functions: [
      'Produces the voice through vibration of the vocal folds',
      'Protects the airway during swallowing by closing the glottis',
      'Fixes the chest during a Valsalva manoeuvre',
    ],
    description:
      'The larynx is a cartilaginous box of nine cartilages: thyroid, cricoid, two arytenoids, two corniculates, two cuneiforms and the epiglottis. The cricothyroid joint permits rotation and gliding that change tension in the vocal folds. Its cavity is divided above the vocal folds (vestibule), at them (glottis) and below them (subglottic cavity), and the cricoid is the only complete cartilaginous ring in the airway.',
    attributes: [
      { label: 'Cartilages', value: 'Thyroid, cricoid, arytenoid, corniculate, cuneiform and epiglottic cartilages' },
      { label: 'Joints', value: 'Cricothyroid and cricoarytenoid joints' },
      { label: 'Muscles', value: 'Cricothyroid, posterior and lateral cricoarytenoid, thyroarytenoid, vocalis, oblique and transverse arytenoid' },
      { label: 'Nerve supply', value: 'Recurrent laryngeal nerve to all intrinsic muscles except cricothyroid, which is supplied by the external laryngeal nerve' },
    ],
    facts: [
      'The glottis is the narrowest part of the adult airway and is the level at which a foreign body typically lodges.',
      'Cricothyroidotomy is performed through the cricothyroid membrane, below the vocal folds and above the cricoid cartilage.',
    ],
    terminology: [
      { term: 'Vocal folds', meaning: 'The paired folds within the larynx whose vibration produces voiced sound.' },
      { term: 'Glottis', meaning: 'The opening between the vocal folds.' },
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'pharynx', kind: 'adjacent' },
      { id: 'trachea', kind: 'projects-to' },
      { id: 'thyroid', kind: 'adjacent' },
      { id: 'vagus-nerve', kind: 'innervates' },
      { id: 'oral-cavity', kind: 'adjacent' },
    ],
    parts: [
      { shape: { kind: 'box', size: [0.034, 0.032, 0.03] }, position: [0, 0.556, 0.048], rotation: [0.1, 0, 0] },
      { shape: { kind: 'ellipsoid', radii: [0.012, 0.012, 0.014] }, position: [0, 0.572, 0.052] },
    ],
  },
  {
    id: 'trachea',
    name: 'Trachea',
    latin: 'Trachea',
    scientificName: 'Windpipe',
    category: 'organ',
    system: 'respiratory',
    region: 'neck',
    view: 'body',
    location: 'Midline of the neck and superior mediastinum, from the cricoid cartilage at C6 to the carina at T4–T5.',
    functions: ['Conducts air from the larynx to the main bronchi', 'Clears mucus through the mucociliary escalator'],
    description:
      'The trachea is about 10–12 cm long and 1.5–2 cm wide, supported by 16–20 C-shaped cartilages that are open posteriorly, where the trachealis muscle closes the ring. It runs in front of the oesophagus and divides at the carina into the right and left main bronchi. The right main bronchus is wider, shorter and more vertical, which is why aspirated objects tend to enter the right lung.',
    attributes: [
      { label: 'Length', value: 'About 10–12 cm, with 16–20 cartilaginous rings' },
      { label: 'Bifurcation', value: 'Carina at the level of T4–T5, dividing into the two main bronchi' },
      { label: 'Wall', value: 'Ciliated pseudostratified epithelium with goblet cells, seromucous glands and C-shaped cartilage' },
      { label: 'Nerve supply', value: 'Vagal sensory fibres for stretch and the cough reflex; sympathetic fibres to smooth muscle and glands' },
    ],
    facts: [
      'The carina is richly innervated and is one of the most sensitive areas for triggering a cough.',
      'Tracheal deviation away from a lesion indicates a pleural effusion or tension pneumothorax; deviation toward it suggests collapse or fibrosis.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'larynx', kind: 'adjacent' },
      { id: 'bronchial-tree', kind: 'projects-to' },
      { id: 'esophagus', kind: 'adjacent' },
      { id: 'thyroid', kind: 'adjacent' },
      { id: 'right-lung', kind: 'projects-to' },
      { id: 'left-lung', kind: 'projects-to' },
    ],
    parts: [
      { shape: { kind: 'cone', radiusTop: 0.013, radiusBottom: 0.011, height: 0.09 }, position: [0, 0.5, 0.038], rotation: [0.2, 0, 0] },
      { shape: { kind: 'cone', radiusTop: 0.011, radiusBottom: 0.013, height: 0.04 }, position: [0, 0.44, 0.016], rotation: [0.35, 0, 0] },
    ],
  },
  {
    id: 'right-lung',
    name: 'Right lung',
    latin: 'Pulmo dexter',
    category: 'organ',
    system: 'respiratory',
    region: 'thorax',
    parentId: 'lungs' as string,
    view: 'body',
    location: 'In the right side of the thoracic cavity, behind the ribs and lateral to the heart and mediastinum.',
    functions: [
      'Exchanges oxygen and carbon dioxide across the alveolar membrane',
      'Filters small clots and particles through the pulmonary capillary bed',
    ],
    description:
      'The right lung is shorter and wider than the left because the liver elevates its diaphragm, but it is heavier. It has three lobes — superior, middle and inferior — separated by the oblique and horizontal fissures, and ten segmental bronchi. The right main bronchus is wider, shorter and more vertical, which makes the right lung the more common site for aspiration.',
    attributes: [
      { label: 'Lobes', value: 'Superior, middle and inferior, with oblique and horizontal fissures' },
      { label: 'Hilum', value: 'Eparterial bronchus, pulmonary artery, superior and inferior pulmonary veins, bronchial vessels' },
      { label: 'Pleura', value: 'Visceral pleura and parietal pleura with costal, mediastinal and diaphragmatic parts' },
      { label: 'Blood supply', value: 'Pulmonary artery and veins for gas exchange; bronchial arteries for the conducting tissue' },
    ],
    facts: [
      'Lung capacity differs by about 10% between the right and left, which is why the right lung can be larger while the left is displaced by the heart.',
      'The horizontal fissure is absent in roughly half of right lungs or incomplete on CT.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'lungs', kind: 'part-of' },
      { id: 'rib-cage', kind: 'adjacent' },
      { id: 'heart', kind: 'adjacent' },
      { id: 'bronchial-tree', kind: 'part-of' },
      { id: 'alveoli', kind: 'contains' },
      { id: 'pulmonary-trunk', kind: 'adjacent' },
    ],
    parts: [
      { shape: { kind: 'ellipsoid', radii: [0.055, 0.062, 0.046] }, position: [-0.078, 0.4, 0.0], rotation: [0, 0.1, 0.1] },
      { shape: { kind: 'ellipsoid', radii: [0.05, 0.04, 0.042] }, position: [-0.082, 0.335, 0.0], rotation: [0, 0, 0] },
      { shape: { kind: 'ellipsoid', radii: [0.052, 0.05, 0.04] }, position: [-0.078, 0.28, -0.002] },
    ],
  },
  {
    id: 'left-lung',
    name: 'Left lung',
    latin: 'Pulmo sinister',
    category: 'organ',
    system: 'respiratory',
    region: 'thorax',
    parentId: 'lungs' as string,
    view: 'body',
    location: 'In the left side of the thoracic cavity, partly overlapped by the heart at its anterior border.',
    functions: [
      'Exchanges oxygen and carbon dioxide across the alveolar membrane',
      'Its cardiac notch accommodates the heart and the lingula corresponds to the right middle lobe',
    ],
    description:
      'The left lung has two lobes, upper and lower, divided by the oblique fissure. It is narrower than the right because the heart occupies the left side of the mediastinum and produces the cardiac notch, whose inferior process is the lingula. The aortic arch grooves its superior surface and the descending aorta impressions its medial surface.',
    attributes: [
      { label: 'Lobes', value: 'Superior and inferior, separated by a single oblique fissure' },
      { label: 'Landmarks', value: 'Cardiac notch, lingula, aortic impression, cardiac impression' },
      { label: 'Hilum', value: 'Pulmonary artery above the bronchus; pulmonary veins anteriorly and inferiorly' },
      { label: 'Pleura', value: 'Visceral and parietal pleura, with a continuous pleural cavity' },
    ],
    facts: [
      'The lingula is the homolog of the right middle lobe and is the only part of the lung that may overlap the heart on a chest radiograph.',
      'Because the left main bronchus is longer and more horizontal, aspiration reaches the left lung less often than the right.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'lungs', kind: 'part-of' },
      { id: 'heart', kind: 'adjacent' },
      { id: 'rib-cage', kind: 'adjacent' },
      { id: 'bronchial-tree', kind: 'part-of' },
      { id: 'alveoli', kind: 'contains' },
      { id: 'aorta', kind: 'adjacent' },
    ],
    parts: [
      { shape: { kind: 'ellipsoid', radii: [0.05, 0.062, 0.044] }, position: [0.082, 0.4, -0.002], rotation: [0, -0.1, -0.1] },
      { shape: { kind: 'ellipsoid', radii: [0.046, 0.05, 0.04] }, position: [0.085, 0.31, -0.004], rotation: [0, 0, 0.1] },
    ],
  },
  {
    id: 'lungs',
    name: 'Lungs',
    latin: 'Pulmones',
    category: 'organ',
    system: 'respiratory',
    region: 'thorax',
    view: 'body',
    location: 'The two lungs occupy the thoracic cavities on either side of the mediastinum, inside the pleural sacs.',
    functions: ['Exchange oxygen and carbon dioxide between air and blood', 'Help regulate blood pH through carbon dioxide elimination'],
    description:
      'Together the lungs contain about 300 million alveoli with a gas-exchange surface of 50–70 m², achieved within a volume of about 5 litres. They are separated from the abdominal viscera by the diaphragm and from each other by the mediastinum, and each is invested by a pleural sac. The left lung is smaller, with two lobes, while the right has three. In this atlas the two lungs are modelled individually below this record.',
    attributes: [
      { label: 'Lobes', value: 'Right: superior, middle, inferior. Left: superior, inferior with lingula' },
      { label: 'Airways', value: 'Right main bronchus (10 segmental bronchi); left main bronchus (8–10 segmental bronchi)' },
      { label: 'Surface', value: 'Alveolar membrane about 0.5 µm thick, total area 50–70 m²' },
      { label: 'Pleura', value: 'A closed sac with visceral and parietal layers and a thin film of pleural fluid' },
    ],
    facts: [
      'Pulmonary blood flow equals the entire cardiac output, but bronchial flow supplies only about 1–2% of it.',
      'The lungs are the only organs that receive the whole cardiac output, which is why they filter small venous emboli.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'right-lung', kind: 'contains' },
      { id: 'left-lung', kind: 'contains' },
      { id: 'trachea', kind: 'adjacent' },
      { id: 'diaphragm', kind: 'adjacent' },
      { id: 'heart', kind: 'adjacent' },
    ],
    parts: [],
  },
  {
    id: 'bronchial-tree',
    name: 'Bronchial tree',
    latin: 'Arbor bronchialis',
    category: 'organ',
    system: 'respiratory',
    region: 'thorax',
    parentId: 'lungs',
    view: 'body',
    location: 'Branches from the carina through both hila and into every lobe and segment of the lungs.',
    functions: ['Conducts air to the alveoli and distributes it to all lung segments', 'Conditions air and traps particles before gas exchange'],
    description:
      'Each main bronchus divides into lobar bronchi (three right, two left), then segmental bronchi, then progressively smaller bronchioles. Cartilage disappears at the level of the bronchioles, where smooth muscle controls airflow. The right main bronchus is wider and more vertical, and the eparterial bronchus arises above the right pulmonary artery — an asymmetry that is constant and clinically important.',
    attributes: [
      { label: 'Hierarchy', value: 'Main bronchi → lobar bronchi → segmental bronchi → bronchioles → terminal and respiratory bronchioles' },
      { label: 'Asymmetry', value: 'Right main bronchus shorter, wider and more vertical; eparterial bronchus is a right-sided feature' },
      { label: 'Wall', value: 'Cartilage in bronchi, absent in bronchioles; smooth muscle increases distally' },
    ],
    facts: [
      'Each bronchopulmonary segment has its own bronchus and artery and is separated by connective tissue septa, which allows surgical resection along segmental planes.',
      'The resistance of the airways falls distally until the bronchioles, where most airway resistance resides.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'trachea', kind: 'projects-to' },
      { id: 'right-lung', kind: 'part-of' },
      { id: 'left-lung', kind: 'part-of' },
      { id: 'alveoli', kind: 'projects-to' },
    ],
    parts: [
      { shape: { kind: 'tube', radius: 0.007, points: [[0.004, 0.44, 0.016], [-0.03, 0.425, 0.008], [-0.055, 0.41, 0.002], [-0.07, 0.4, 0.0]] } },
      { shape: { kind: 'tube', radius: 0.007, points: [[0.004, 0.44, 0.016], [0.035, 0.425, 0.006], [0.06, 0.41, 0.0], [0.075, 0.4, -0.002]] } },
      { shape: { kind: 'tube', radius: 0.004, points: [[-0.07, 0.4, 0.0], [-0.08, 0.37, -0.01], [-0.078, 0.33, 0.0], [-0.075, 0.29, -0.004]] } },
      { shape: { kind: 'tube', radius: 0.004, points: [[0.075, 0.4, -0.002], [0.084, 0.36, -0.012], [0.086, 0.32, -0.004]] } },
    ],
  },
  {
    id: 'alveoli',
    name: 'Alveoli',
    latin: 'Alveoli pulmonis',
    scientificName: 'Pulmonary alveoli and alveolar ducts',
    category: 'organ',
    system: 'respiratory',
    region: 'thorax',
    parentId: 'lungs',
    view: 'body',
    location: 'At the ends of the respiratory bronchioles throughout both lungs, clustered around alveolar ducts and sacs.',
    functions: [
      'Exchange oxygen and carbon dioxide across the alveolar–capillary membrane',
      'Provide the surface for diffusion of carbon dioxide out of the blood',
    ],
    description:
      'The alveoli are thin-walled sacs, 200–300 µm across, opening from respiratory bronchioles, alveolar ducts and alveolar sacs. Their wall contains type I pneumocytes for gas exchange and type II pneumocytes that secrete surfactant; alveolar macrophages patrol the air surface. The membrane between alveolar air and capillary blood is 0.2–0.6 µm thick, thin enough for diffusion but thin enough also to be injured by inhaled toxins.',
    attributes: [
      { label: 'Number', value: 'About 300 million per pair of lungs' },
      { label: 'Cells', value: 'Type I pneumocytes (gas exchange), type II pneumocytes (surfactant), alveolar macrophages' },
      { label: 'Membrane', value: '0.2–0.6 µm between alveolar air and capillary plasma' },
      { label: 'Surfactant', value: 'Reduces surface tension and prevents alveolar collapse at end-expiration' },
    ],
    facts: [
      'Surfactant production matures late in fetal life, which is why preterm infants are prone to respiratory distress syndrome.',
      'Emphysema destroys alveolar walls and reduces surface area, which lowers diffusing capacity and increases dead space.',
    ],
    terminology: [{ term: 'Alveolus', meaning: 'A small cavity or sac; in the lung, the terminal gas-exchanging unit.' }],
    references: STANDARD_REFS,
    relations: [
      { id: 'bronchial-tree', kind: 'part-of' },
      { id: 'right-lung', kind: 'part-of' },
      { id: 'left-lung', kind: 'part-of' },
    ],
    parts: [...alveolarSacs(1), ...alveolarSacs(-1)],
  },
  {
    id: 'pleura',
    name: 'Pleura',
    latin: 'Pleura',
    category: 'membrane',
    system: 'respiratory',
    region: 'thorax',
    view: 'body',
    location: 'A serous membrane lining the thoracic cavity and covering each lung, with a thin film of pleural fluid between its layers.',
    functions: [
      'Creates a sealed pleural cavity so the lungs move with the chest wall during breathing',
      'Maintains negative intrapleural pressure that keeps the lungs inflated',
    ],
    description:
      'The pleura has two layers: the parietal pleura lining the thoracic wall, diaphragm and mediastinum, and the visceral pleura covering the lung surface. Between them is the pleural cavity containing a thin film of fluid that allows friction-free sliding. The parietal pleura is sensitive to pain, while the visceral pleura is not. Pleurisy is inflammation of the parietal pleura and causes sharp chest pain on breathing.',
    attributes: [
      { label: 'Layers', value: 'Parietal pleura (thoracic wall) and visceral pleura (lung surface)' },
      { label: 'Space', value: 'Pleural cavity with about 0.1–0.2 mL of pleural fluid per lung' },
      { label: 'Nerve supply', value: 'Parietal pleura is innervated by intercostal and phrenic nerves; visceral pleura is insensitive' },
    ],
    facts: [
      'A pneumothorax is air in the pleural cavity that collapses the lung by breaking the negative-pressure seal.',
      'Pleural effusion is fluid accumulation in the pleural space, seen in heart failure, pneumonia and malignancy.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'right-lung', kind: 'adjacent' },
      { id: 'left-lung', kind: 'adjacent' },
      { id: 'rib-cage', kind: 'adjacent' },
      { id: 'diaphragm', kind: 'adjacent' },
    ],
    parts: [],
  },
  {
    id: 'bronchioles',
    name: 'Bronchioles',
    latin: 'Bronchioli',
    category: 'organ',
    system: 'respiratory',
    region: 'thorax',
    parentId: 'bronchial-tree',
    view: 'body',
    location: 'Small airways distal to the bronchi, throughout both lungs, ending in terminal and respiratory bronchioles that lead to alveoli.',
    functions: [
      'Conduct air from the bronchi to the alveoli',
      'Control airflow resistance through smooth muscle in their walls',
    ],
    description:
      'Bronchioles are airways less than 1 mm in diameter that lack cartilage and glands. Terminal bronchioles mark the end of the conducting zone, while respiratory bronchioles begin the respiratory zone and have alveoli budding from their walls. Smooth muscle in bronchiolar walls is controlled by the autonomic nervous system — sympathetic relaxation dilates them, parasympathetic constriction narrows them.',
    attributes: [
      { label: 'Wall', value: 'No cartilage or glands; ciliated cuboidal epithelium with Clara (club) cells' },
      { label: 'Smooth muscle', value: 'Controlled by sympathetic (dilator) and parasympathetic (constrictor) nerves' },
      { label: 'Zones', value: 'Terminal bronchioles (conducting), respiratory bronchioles (respiratory)' },
    ],
    facts: [
      'Asthma is reversible bronchoconstriction of the bronchioles, typically triggered by allergens or exercise.',
      'Bronchiolitis is inflammation of the bronchioles, common in infants and often caused by respiratory syncytial virus.',
    ],
    references: STANDARD_REFS,
    relations: [
      { id: 'bronchial-tree', kind: 'part-of' },
      { id: 'right-lung', kind: 'part-of' },
      { id: 'left-lung', kind: 'part-of' },
      { id: 'alveoli', kind: 'projects-to' },
    ],
    parts: [],
  },
]
