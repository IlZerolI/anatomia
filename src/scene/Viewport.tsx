import { useMemo } from 'react'
import * as THREE from 'three'
import { Canvas } from '@react-three/fiber'
import { SYSTEMS } from '@/data/systems'
import { useAnatomyStore } from '@/store/anatomyStore'
import { BodyScene } from './BodyScene'
import { BrainScene } from './BrainScene'
import { IconButton, Slider, Toggle, cx } from '@/components/ui'
import {
  FocusIcon,
  GraphIcon,
  IsolateIcon,
  ResetIcon,
  BrainIcon,
} from '@/components/icons'

// Sagittal and coronal offsets are metres from the midline; axial is an
// absolute height. The ranges bracket the brain measured from the imported
// head asset, which sits at y ≈ 1.47–1.63 m in body space.
const SECTION_RANGE: Record<'sagittal' | 'coronal' | 'axial', [number, number]> = {
  sagittal: [-0.09, 0.09],
  coronal: [0.0, 0.17],
  axial: [1.46, 1.64],
}

function SectionControls() {
  const section = useAnatomyStore((state) => state.section)
  const setSection = useAnatomyStore((state) => state.setSection)
  const [min, max] = SECTION_RANGE[section.axis]
  const split = useAnatomyStore((state) => state.hemisphereSplit)
  const setSplit = useAnatomyStore((state) => state.setHemisphereSplit)

  return (
    <div className="pointer-events-auto w-[218px] border border-line/80 bg-deep/85 p-2.5 backdrop-blur-md">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="label-caps">Section plane</span>
        <button
          type="button"
          onClick={() => setSection({ enabled: !section.enabled })}
          className={cx(
            'border px-1.5 py-[1px] text-[9px] uppercase tracking-[0.1em] transition-colors',
            section.enabled
              ? 'border-cyan/50 bg-cyan/15 text-cyan'
              : 'border-line text-muted hover:text-ink',
          )}
        >
          {section.enabled ? 'On' : 'Off'}
        </button>
      </div>
      <div className="flex rounded-sm border border-line bg-panel/60 p-[2px]">
        {(['sagittal', 'coronal', 'axial'] as const).map((axis) => (
          <button
            key={axis}
            type="button"
            disabled={!section.enabled}
            onClick={() => {
              const [low, high] = SECTION_RANGE[axis]
              setSection({ axis, offset: (low + high) / 2 })
            }}
            className={cx(
              'flex-1 rounded-[2px] px-1 py-1 text-[9.5px] capitalize transition-colors',
              section.axis === axis && section.enabled
                ? 'bg-cyan/15 text-cyan'
                : 'text-muted hover:text-ink/80',
              !section.enabled && 'cursor-not-allowed opacity-40',
            )}
          >
            {axis}
          </button>
        ))}
      </div>
      <Slider
        label="Cut position"
        value={section.offset}
        min={min}
        max={max}
        // Sagittal and coronal offsets are metres from the midline; the axial
        // offset is an absolute height, because the brain sits at head height.
        step={0.01}
        disabled={!section.enabled}
        onChange={(offset) => setSection({ offset })}
        format={(value) => `${(value * 1000).toFixed(0)} mm`}
      />
      <Toggle
        label="Show other half"
        checked={section.flipped}
        onChange={(flipped) => setSection({ flipped })}
      />
      <div className="my-1.5 border-t border-line/60" />
      <Slider
        label="Hemisphere separation"
        value={split}
        min={0}
        max={0.16}
        step={0.01}
        onChange={setSplit}
        format={(value) => `${(value * 100).toFixed(0)} mm`}
      />
    </div>
  )
}

function Legend() {
  const layers = useAnatomyStore((state) => state.layers)
  const view = useAnatomyStore((state) => state.view)
  const visible = useMemo(
    () =>
      SYSTEMS.filter((system) => layers.visible[system.id]).filter((system) =>
        view === 'brain'
          ? system.id === 'nervous' || system.id === 'cardiovascular' || system.id === 'endocrine'
          : true,
      ),
    [layers.visible, view],
  )

  return (
    <div className="pointer-events-none hidden max-w-[260px] flex-wrap justify-end gap-x-3 gap-y-1 lg:flex">
      {visible.map((system) => (
        <span key={system.id} className="flex items-center gap-1.5 text-[9.5px] text-muted/90">
          <span
            className="h-[6px] w-[6px] rounded-full"
            style={{ backgroundColor: system.color }}
            aria-hidden
          />
          {system.name}
        </span>
      ))}
    </div>
  )
}

/**
 * The viewport: one WebGL canvas shared by both explorers, with the instrument
 * overlays. Panels sit above the canvas, so pointer events never fall through
 * the controls into a structure selection.
 */
export function Viewport() {
  const view = useAnatomyStore((state) => state.view)
  const sex = useAnatomyStore((state) => state.sex)
  const selectedId = useAnatomyStore((state) => state.selectedId)
  const isolateId = useAnatomyStore((state) => state.isolateId)
  const showLabels = useAnatomyStore((state) => state.showLabels)
  const requestFocus = useAnatomyStore((state) => state.requestFocus)
  const resetCamera = useAnatomyStore((state) => state.resetCamera)
  const isolate = useAnatomyStore((state) => state.isolate)
  const toggleLabels = useAnatomyStore((state) => state.toggleLabels)
  const toggleGraph = useAnatomyStore((state) => state.toggleGraph)
  const setView = useAnatomyStore((state) => state.setView)
  const select = useAnatomyStore((state) => state.select)

  return (
    <div className="relative min-h-0 min-w-0 flex-1 overflow-hidden bg-abyss">
      <Canvas
        camera={{ position: [0.5, 1.02, 2.32], fov: 37, near: 0.02, far: 40 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
        onCreated={({ gl }) => {
          gl.localClippingEnabled = true
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.05
        }}
      >
        {/* Both explorers are shared. The body explorer draws one reference
            body and swaps only the reproductive records by sex, so the camera,
            the geometry and every other system stay identical between male and
            female. */}
        {view === 'brain' ? <BrainScene /> : <BodyScene />}
      </Canvas>

      <div
        className={
          view === 'brain'
            ? 'viewport-vignette pointer-events-none absolute inset-0'
            : 'viewport-grid viewport-frame pointer-events-none absolute inset-0'
        }
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-abyss/70 to-transparent"
        aria-hidden
      />

      <div className="pointer-events-none absolute left-4 top-3.5 flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="label-caps text-cyan/80">
            {view === 'body' ? 'Full body' : 'Brain explorer'}
            {sex === 'female' ? ' · female' : ' · male'}
          </span>
          <span className="h-[10px] w-px bg-line" aria-hidden />
          <span className="font-mono text-[9.5px] text-muted/70">
            {view === 'body' ? 'anterior view' : 'lateral view'}
          </span>
        </div>
        <span className="text-[10px] leading-tight text-muted/75">
          Click a structure to inspect it · drag to orbit · scroll to zoom
        </span>
      </div>

      <div className="absolute right-3 top-3 flex items-center gap-1 border border-line/70 bg-deep/80 p-1 backdrop-blur-md">
        <IconButton
          label="Focus the selected structure"
          disabled={!selectedId}
          onClick={() => selectedId && requestFocus(selectedId)}
        >
          <FocusIcon />
        </IconButton>
        <IconButton
          label={isolateId ? 'Clear isolation' : 'Isolate the selected structure'}
          active={Boolean(isolateId)}
          disabled={!selectedId && !isolateId}
          onClick={() => isolate(isolateId ? null : selectedId)}
        >
          <IsolateIcon />
        </IconButton>
        <IconButton label="Toggle labels" active={showLabels} onClick={toggleLabels}>
          <span className="text-[10px] font-medium">Aa</span>
        </IconButton>
        <IconButton label="Open knowledge graph" onClick={toggleGraph}>
          <GraphIcon />
        </IconButton>
        <span className="mx-[2px] h-4 w-px bg-line" aria-hidden />
        <IconButton label="Reset the camera" onClick={resetCamera}>
          <ResetIcon />
        </IconButton>
        {view === 'body' ? (
          <IconButton label="Open the brain explorer" onClick={() => setView('brain')}>
            <BrainIcon />
          </IconButton>
        ) : (
          <button
            type="button"
            onClick={() => {
              select(null)
              setView('body')
            }}
            className="h-7 px-2 text-[10px] text-muted transition-colors hover:text-ink"
          >
            Full body
          </button>
        )}
      </div>

      <div className="pointer-events-none absolute bottom-3 left-4">
        {view === 'brain' ? (
          <SectionControls />
        ) : (
          <div className="pointer-events-auto border border-line/70 bg-deep/75 px-2.5 py-1.5 text-[10px] text-muted backdrop-blur-md">
            Click repeatedly to step through overlapping structures
          </div>
        )}
      </div>

      <div className="pointer-events-none absolute bottom-3 right-4 flex flex-col items-end gap-1.5">
        <Legend />
        <span className="font-mono text-[9px] tracking-[0.08em] text-muted/50">
          {view === 'body' ? 'BODY SPACE · 1 UNIT = 1 M' : 'HEAD SPACE · 1 UNIT = 1 M'}
        </span>
      </div>
    </div>
  )
}
