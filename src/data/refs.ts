import type { Reference } from '@/types/anatomy'

/**
 * Shared bibliographic records. These are the standard works consulted for the
 * atlas entries; no page numbers or DOIs are invented.
 */
export const TA: Reference = {
  work: 'Terminologia Anatomica',
  edition: 'FIPAT, 2nd edition',
  note: 'Federative International Programme for Anatomical Terminology — the current standard nomenclature used for Latin names in this atlas.',
}

export const GRAYS: Reference = {
  work: "Gray's Anatomy: The Anatomical Basis of Clinical Practice",
  edition: '42nd edition',
  note: 'Regional and systemic descriptive anatomy, including developmental notes.',
}

export const NETTER: Reference = {
  work: "Atlas of Human Anatomy (Netter)",
  edition: '8th edition',
  note: 'Topographic relationships and clinical correlations.',
}

export const MOORE: Reference = {
  work: 'Clinically Oriented Anatomy (Moore, Dalley & Agur)',
  edition: '8th edition',
  note: 'Functional and clinical anatomy of the musculoskeletal and visceral systems.',
}

export const NEURONAMES: Reference = {
  work: 'NeuroNames brain ontology',
  note: 'Structured nomenclature and hierarchy for central nervous system structures.',
}

export const ALLEN: Reference = {
  work: 'Allen Human Brain Reference Atlas',
  note: 'Cytoarchitectonic and MRI reference atlas of the human brain.',
}

export const STANDARD_REFS = [TA, GRAYS]

export const MUSCLE_REFS = [TA, GRAYS, MOORE]

export const BONE_REFS = [TA, GRAYS, NETTER]

export const BRAIN_REFS = [TA, NEURONAMES, ALLEN]
