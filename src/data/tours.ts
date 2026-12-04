export interface TourStep {
  id: string
  view: 'body' | 'brain'
  note: string
}

export interface Tour {
  id: string
  title: string
  summary: string
  steps: TourStep[]
}

export const TOURS: Tour[] = [
  {
    id: 'heart',
    title: 'Inside the heart',
    summary: 'Follow blood from the venae cavae through the right heart, the lungs and back to the aorta.',
    steps: [
      { id: 'heart', view: 'body', note: 'Start with the pump itself: four chambers, four valves, one fibrous skeleton.' },
      { id: 'superior-vena-cava', view: 'body', note: 'Deoxygenated blood enters from the head and upper limbs.' },
      { id: 'right-atrium', view: 'body', note: 'The collecting chamber, and the site of the sinoatrial node.' },
      { id: 'tricuspid-valve', view: 'body', note: 'Three cusps tethered by chordae prevent backflow.' },
      { id: 'right-ventricle', view: 'body', note: 'A thin-walled pump for the low-pressure pulmonary circuit.' },
      { id: 'pulmonary-valve', view: 'body', note: 'Three semilunar cusps with no chordae.' },
      { id: 'pulmonary-trunk', view: 'body', note: 'The only great artery carrying deoxygenated blood.' },
      { id: 'alveoli', view: 'body', note: 'Gas exchange across a membrane under a micrometre thick.' },
      { id: 'left-atrium', view: 'body', note: 'Four pulmonary veins return oxygenated blood.' },
      { id: 'mitral-valve', view: 'body', note: 'Two cusps and two papillary muscles.' },
      { id: 'left-ventricle', view: 'body', note: 'The thickest wall in the heart, generating systemic pressure.' },
      { id: 'aorta', view: 'body', note: 'Elastic recoil sustains flow through diastole.' },
    ],
  },
  {
    id: 'brain-tour',
    title: 'A tour of the brain',
    summary: 'From the cortical surface to the limbic system in ten structures.',
    steps: [
      { id: 'cerebrum', view: 'brain', note: 'Two hemispheres, five lobes each, joined by the corpus callosum.' },
      { id: 'frontal-lobe', view: 'brain', note: 'Motor cortex in front of the central sulcus; executive cortex further forward.' },
      { id: 'central-sulcus', view: 'brain', note: 'The boundary between motor and sensory cortex.' },
      { id: 'parietal-lobe', view: 'brain', note: 'Somatosensory cortex and spatial attention.' },
      { id: 'temporal-lobe', view: 'brain', note: 'Auditory cortex, language comprehension and memory.' },
      { id: 'insula', view: 'brain', note: 'Hidden cortex for interoception and taste.' },
      { id: 'thalamus', view: 'brain', note: 'Every sensory modality except smell relays here.' },
      { id: 'hippocampus', view: 'brain', note: 'Consolidation of declarative memory and spatial maps.' },
      { id: 'amygdala', view: 'brain', note: 'Emotional salience and conditioned fear.' },
      { id: 'cerebellum', view: 'brain', note: 'Coordination, balance and motor learning.' },
    ],
  },
  {
    id: 'respiration',
    title: 'Breathing, start to finish',
    summary: 'Trace air from the nose to the alveolar membrane, and the pump that drives it.',
    steps: [
      { id: 'nasal-cavity', view: 'body', note: 'Air is warmed, humidified and filtered.' },
      { id: 'pharynx', view: 'body', note: 'A shared airway and foodway.' },
      { id: 'larynx', view: 'body', note: 'The glottis protects the airway; the folds produce voice.' },
      { id: 'trachea', view: 'body', note: 'C-shaped cartilages keep the airway open.' },
      { id: 'bronchial-tree', view: 'body', note: 'About 23 generations of branching to the alveoli.' },
      { id: 'alveoli', view: 'body', note: 'Surfactant lowers surface tension and prevents collapse.' },
      { id: 'diaphragm', view: 'body', note: 'The principal muscle of inspiration.' },
      { id: 'rib-cage', view: 'body', note: 'Bucket-handle motion widens the thorax.' },
    ],
  },
  {
    id: 'limb',
    title: 'The upper limb in motion',
    summary: 'Bones, joints, muscles and nerves that place the hand in space.',
    steps: [
      { id: 'scapula', view: 'body', note: 'A mobile platform without a bony joint to the trunk.' },
      { id: 'clavicle', view: 'body', note: 'The strut that holds the shoulder away from the chest.' },
      { id: 'shoulder-joint', view: 'body', note: 'The most mobile joint in the body.' },
      { id: 'deltoid', view: 'body', note: 'The main abductor of the arm.' },
      { id: 'humerus', view: 'body', note: 'Leverage for the arm and forearm.' },
      { id: 'brachial-plexus', view: 'body', note: 'C5–T1 redistributed into five terminal nerves.' },
      { id: 'biceps-brachii', view: 'body', note: 'Flexion and supination.' },
      { id: 'elbow-joint', view: 'body', note: 'Hinge plus proximal radioulnar pivot.' },
      { id: 'median-nerve', view: 'body', note: 'Through the carpal tunnel to the hand.' },
    ],
  },
]

export function tourById(id: string): Tour | undefined {
  return TOURS.find((tour) => tour.id === id)
}
