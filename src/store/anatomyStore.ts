import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { SYSTEMS } from '@/data/systems'
import { structureIndex } from '@/data'
import type { SectionState, Sex, SystemId } from '@/types/anatomy'

export type ViewMode = 'body' | 'brain'
export type SearchScope = 'view' | 'all'
export type { Sex }

/** Visualization modes for the anatomical filter system. */
export type VisualizationMode =
  | 'complete'
  | 'skeletal'
  | 'muscular'
  | 'organs'
  | 'nervous'
  | 'cardiovascular'
  | 'respiratory'
  | 'digestive'
  | 'reproductive'

/** Orthographic camera positions in body space. */
export type CameraPreset =
  | 'anterior'
  | 'posterior'
  | 'left'
  | 'right'
  | 'superior'
  | 'inferior'
  | 'anteriorBrain'
  | 'posteriorBrain'
  | 'leftBrain'
  | 'rightBrain'
  | 'superiorBrain'
  | 'inferiorBrain'

/** The procedural animations the atlas can play. */
export interface AnimationState {
  /** Systolic pulse of the heart. */
  heart: boolean
  /** Inspiration and expiration of the lungs. */
  lungs: boolean
  /** Playback speed as a multiple of the physiological rate. */
  speed: number
}

export interface Layers {
  visible: Record<SystemId, boolean>
  opacity: Record<SystemId, number>
}

export interface AnatomyState {
  view: ViewMode
  sex: Sex
  selectedId: string | null
  hoveredId: string | null
  layers: { visible: Record<SystemId, boolean>; opacity: Record<SystemId, number> }
  skinVisible: boolean
  isolateId: string | null
  section: { enabled: boolean; axis: 'sagittal' | 'coronal' | 'axial'; offset: number; flipped: boolean }
  hemisphereSplit: number
  explode: number
  explodePlaying: boolean
  explodeOffset: number
  visualizationMode: VisualizationMode
  cameraRequest: { preset: CameraPreset; nonce: number } | null
  animation: AnimationState
  recentSearches: string[]
  explore: VisualizationMode
  exploded: boolean
  explodedOffset: number
  showLabels: boolean
  showGraph: boolean
  searchQuery: string
  searchScope: SearchScope
  focus: { type: 'focus'; id: string; view?: ViewMode } | { type: 'isolate'; id: string } | null
  cameraResetNonce: number
  cameraPoses: Record<string, { position: [number, number, number]; target: [number, number, number] }>
  bookmarks: string[]
  notes: Record<string, string>
  activeTourId: string | null
  tourStep: number
  assistantOpen: boolean
  educationOpen: boolean
  models: Record<string, string>
  selectedPart: { name: string; fma: string } | null
  animationPlaying: 'heart' | 'lungs' | null

  setView: (view: ViewMode) => void
  setSex: (sex: Sex) => void
  select: (id: string | null) => void
  selectAndFocus: (id: string, view?: ViewMode) => void
  hover: (id: string | null) => void
  toggleLayer: (system: SystemId) => void
  setLayerOpacity: (system: SystemId, opacity: number) => void
  setSystems: (systems: SystemId[], visible: boolean) => void
  toggleSkin: () => void
  applyPreset: (systems: SystemId[]) => void
  resetLayers: () => void
  isolate: (id: string | null) => void
  setSection: (patch: Partial<SectionState>) => void
  setHemisphereSplit: (value: number) => void
  setExplode: (value: number) => void
  setExplodePlaying: (playing: boolean) => void
  requestCameraPreset: (preset: CameraPreset) => void
  setAnimationPlaying: (type: 'heart' | 'lungs' | null) => void
  setAnimation: (patch: Partial<AnimationState>) => void
  addRecentSearch: (query: string) => void
  toggleLabels: () => void
  toggleGraph: () => void
  setSearch: (query: string) => void
  setSearchScope: (scope: SearchScope) => void
  requestFocus: (id: string) => void
  resetCamera: () => void
  setCameraPose: (key: string, pose: { position: [number, number, number]; target: [number, number, number] } | null) => void
  toggleBookmark: (id: string) => void
  setNote: (id: string, note: string) => void
  startTour: (tourId: string) => void
  setTourStep: (step: number) => void
  endTour: () => void
  setAssistantOpen: (open: boolean) => void
  setEducationOpen: (open: boolean) => void
  setModel: (id: string, url: string) => void
  clearModel: (id: string) => void
  setPart: (part: { name: string; fma: string } | null) => void
}

let cameraPresetNonce = 0
let cameraResetNonce = 0

const defaultLayers: { visible: Record<SystemId, boolean>; opacity: Record<SystemId, number> } = {
  visible: Object.fromEntries(SYSTEMS.map((s) => [s.id, true])) as Record<SystemId, boolean>,
  opacity: Object.fromEntries(SYSTEMS.map((s) => [s.id, 1])) as Record<SystemId, number>,
}

export const useAnatomyStore = create<AnatomyState>()(
  persist(
    (set, get) => {
      return {
        view: 'body',
      sex: 'male',
      selectedId: null,
      hoveredId: null,
      layers: { visible: { ...defaultLayers.visible }, opacity: { ...defaultLayers.opacity } },
      skinVisible: true,
      isolateId: null,
      section: { enabled: false as boolean, axis: 'sagittal' as 'sagittal' | 'coronal' | 'axial', offset: 0, flipped: false as boolean },
      animationPlaying: 'heart' as 'heart' | 'lungs' | null,
      hemisphereSplit: 0,
      explode: 0,
      explodePlaying: false,
      explodeOffset: 0,
      visualizationMode: 'complete',
      cameraRequest: null,
      animation: { heart: false, lungs: false, speed: 1 },
      recentSearches: [],
      explore: 'complete',
      exploded: false,
      explodedOffset: 0,
      showLabels: true,
      showGraph: false,
      searchQuery: '',
      searchScope: 'view',
      focus: null,
      cameraResetNonce: 0,
      cameraPoses: {},
      bookmarks: [],
      notes: {},
      activeTourId: null,
      tourStep: 0,
      assistantOpen: false,
      educationOpen: false,
            models: {},
      selectedPart: null,

      setView: (view) =>
        set((state) => {
          // A selection or isolation made in the other explorer does not exist
          // here (a femur is not a brain structure), so switching explorer
          // drops it instead of showing a body record under the brain heading.
          const index = structureIndex(view)
          return {
            view,
            selectedId:
              state.selectedId && index.has(state.selectedId) ? state.selectedId : null,
            isolateId: state.isolateId && index.has(state.isolateId) ? state.isolateId : null,
          }
        }),
      setSex: (sex) => set({ sex }),
      select: (id) => set({ selectedId: id }),
      selectAndFocus: (id, view) => set({ selectedId: id, focus: { type: 'focus', id, view } }),
      hover: (id) => set({ hoveredId: id }),
      toggleLayer: (system) => set((state) => ({
        layers: { ...state.layers, visible: { ...state.layers.visible, [system]: !state.layers.visible[system] } },
      })),
      setLayerOpacity: (system, opacity) => set((state) => ({
        layers: { ...state.layers, opacity: { ...state.layers.opacity, [system]: opacity } },
      })),
      setSystems: (systems, visible) => set((state) => ({
        layers: { ...state.layers, visible: Object.fromEntries(
          Object.entries(state.layers.visible).map(([k, _]) => [k, visible ? systems.includes(k as SystemId) : !systems.includes(k as SystemId)]),
        ) as Record<SystemId, boolean> },
      })),
      toggleSkin: () => set((state) => ({ skinVisible: !state.skinVisible })),
      applyPreset: (systems) => set((state) => ({
        layers: { ...state.layers, visible: Object.fromEntries(
          Object.entries(state.layers.visible).map(([k, _]) => [k, systems.includes(k as SystemId)]),
        ) as Record<SystemId, boolean> },
      })),
      resetLayers: () => set({ layers: defaultLayers }),
      isolate: (id) => set({ isolateId: id }),
      setSection: (patch) => set({ section: { ...get().section, ...patch } }),
      setHemisphereSplit: (value) => set({ hemisphereSplit: Math.min(1, Math.max(0, value)) }),
      setExplode: (value) => set({ explode: Math.min(1, Math.max(0, value)) }),
      setExplodePlaying: (playing) => set({ explodePlaying: playing }),
      requestCameraPreset: (preset) => set({ cameraRequest: { preset, nonce: ++cameraPresetNonce } }),
      setAnimationPlaying: (type) => set({ animationPlaying: type }),
      setAnimation: (patch) => set((state) => ({
        animation: { ...state.animation, ...patch, speed: Math.min(3, Math.max(0.25, patch.speed ?? state.animation.speed)) },
      })),
      addRecentSearch: (query) => {
        const entry = query.trim()
        if (entry.length < 2) return {}
        const recent = [entry, ...(get()?.recentSearches || []).filter((item: string) => item !== entry)]
        return { recentSearches: recent.slice(0, 6) }
      },
      toggleLabels: () => set((state) => ({ showLabels: !state.showLabels })),
      toggleGraph: () => set((state) => ({ showGraph: !state.showGraph })),
      setSearch: (query) => set({ searchQuery: query }),
      setSearchScope: (scope) => set({ searchScope: scope }),
      requestFocus: (id) => set({ focus: { type: 'focus', id } }),
      resetCamera: () => set({ cameraResetNonce: ++cameraResetNonce }),
      setCameraPose: (key, pose) => set({ cameraPoses: pose ? { ...get().cameraPoses, [key]: pose } : { ...get().cameraPoses } }),
      toggleBookmark: (id) => set((state) => ({
        bookmarks: state.bookmarks.includes(id) ? state.bookmarks.filter((b) => b !== id) : [...state.bookmarks, id],
      })),
      setNote: (id, note) => set((state) => ({ notes: { ...state.notes, [id]: note } })),
      startTour: (tourId) => set({ activeTourId: tourId, tourStep: 0 }),
      setTourStep: (step) => set({ tourStep: step }),
      endTour: () => set({ activeTourId: null, tourStep: 0 }),
      setAssistantOpen: (open) => set({ assistantOpen: open }),
      setEducationOpen: (open) => set({ educationOpen: open }),
      setModel: (id, url) => set((state) => ({ models: { ...state.models, [id]: url } })),
      clearModel: (id) => set((state) => {
        const { [id]: _, ...rest } = state.models
        return { models: rest }
      }),
      setPart: (part) => set({ selectedPart: part }),
    }
  },
  {
    name: 'anatomy',
    // Hover is a transient pointer state. Persisting it leaves whatever was
    // last under the cursor highlighted on the next visit, with nothing under
    // the pointer — and, for a joint, draws its marker into the body. The
    // pending focus request is a one-shot command and is not a preference
    // either, so both are cleared on the way into storage.
    partialize: (state) => ({ ...state, hoveredId: null, focus: null }),
    // A payload written before that rule still carries a hovered id, so the
    // loaded state drops it as well instead of restoring a stuck hover once.
    merge: (persisted, current) => ({
      ...current,
      ...(persisted as Partial<typeof current>),
      hoveredId: null,
      focus: null,
    }),
  }
)
)

