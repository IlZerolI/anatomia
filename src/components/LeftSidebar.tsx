import { useRef, useState } from 'react'
import { useAnatomyStore } from '@/store/anatomyStore'
import { SearchIcon, HeartIcon, LungsIcon } from './icons'
import { SYSTEMS } from '@/data/systems'
import { cx, Toggle } from './ui'
import { buildHierarchy, structuresFor, structureInSex, CATEGORY_LABEL } from '@/data'
import type { Structure } from '@/types/anatomy'

function SearchSection() {
  const query = useAnatomyStore((state) => state.searchQuery)
  const setSearch = useAnatomyStore((state) => state.setSearch)

  return (
    <div className="border-b border-line px-3 pb-2 pt-3">
      <div className="relative">
        <span className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-muted">
          <SearchIcon size={11} />
        </span>
        <input
          value={query}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search structures, Latin names, terms…"
          aria-label="Search anatomical structures"
          className="w-full border border-line bg-panel/70 py-1.5 pl-7 pr-7 text-[11.5px] text-ink placeholder:text-muted/70 focus:border-cyan/50 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setSearch('')}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-[11px] text-muted hover:text-ink"
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>
    </div>
  )
}

function SidebarNav({
  activeSection,
  setActiveSection,
}: {
  activeSection: 'systems' | 'layers' | 'tree'
  setActiveSection: (section: 'systems' | 'layers' | 'tree') => void
}) {
  return (
    <div className="mt-4 flex-1 flex flex-col items-start gap-2">
      <button
        type="button"
        onClick={() => setActiveSection('systems')}
        className={cx(
          'w-full flex items-center justify-start gap-2 rounded px-3 py-2 text-[11px] transition-colors',
          activeSection === 'systems'
            ? 'bg-panel/70 border border-line/80 text-ink'
            : 'border border-line bg-panel/50 text-ink/85 hover:bg-panel/60',
        )}
        aria-label="Systems explorer"
      >
        <svg
          className="h-5 w-5 text-muted/60"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path d="M8 1.8 L14 4.8 L8 7.8 L2 4.8 Z" />
          <path d="M2 8 L8 11 L14 8" />
          <path d="M2 11.2 L8 14.2 L14 11.2" />
        </svg>
        Systems
      </button>
      <button
        type="button"
        onClick={() => setActiveSection('layers')}
        className={cx(
          'w-full flex items-center justify-start gap-2 rounded px-3 py-2 text-[11px] transition-colors',
          activeSection === 'layers'
            ? 'bg-panel/70 border border-line/80 text-ink'
            : 'border border-line bg-panel/50 text-ink/85 hover:bg-panel/60',
        )}
        aria-label="Layers explorer"
      >
        <svg
          className="h-5 w-5 text-muted/60"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path d="M8 1.8 L14 4.8 L8 7.8 L2 4.8 Z" />
          <path d="M2 8 L8 11 L14 8" />
          <path d="M2 11.2 L8 14.2 L14 11.2" />
        </svg>
        Layers
      </button>
      <button
        type="button"
        onClick={() => setActiveSection('tree')}
        className={cx(
          'w-full flex items-center justify-start gap-2 rounded px-3 py-2 text-[11px] transition-colors',
          activeSection === 'tree'
            ? 'bg-panel/70 border border-line/80 text-ink'
            : 'border border-line bg-panel/50 text-ink/85 hover:bg-panel/60',
        )}
        aria-label="Tree explorer"
      >
        <svg
          className="h-5 w-5 text-muted/60"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path d="M8 1.8 L14 4.8 L8 7.8 L2 4.8 Z" />
          <path d="M2 8 L8 11 L14 8" />
          <path d="M2 11.2 L8 14.2 L14 11.2" />
        </svg>
        Tree
      </button>
    </div>
  )
}

function LayersPanel() {
  const skinVisible = useAnatomyStore((state) => state.skinVisible)
  const layers = useAnatomyStore((state) => state.layers)
  const toggleLayer = useAnatomyStore((state) => state.toggleLayer)
  const setLayerOpacity = useAnatomyStore((state) => state.setLayerOpacity)
  const toggleSkin = useAnatomyStore((state) => state.toggleSkin)
  const resetLayers = useAnatomyStore((state) => state.resetLayers)
  const applyPreset = useAnatomyStore((state) => state.applyPreset)

  return (
    <div className="mt-4 px-3 pb-3 space-y-3">
      <div className="label-caps">Outer body</div>
      <Toggle
        checked={skinVisible}
        onChange={toggleSkin}
        label="Show the external body surface"
        description="Translucent reference shell. Turn it off to look straight into the internal anatomy."
      />

      <div className="mt-4 border-t border-line/60 pt-3">
        <div className="label-caps">Body systems</div>
        <p className="mt-1 text-[10px] leading-snug text-muted/70">
          Toggle each system's visibility and set its transparency.
        </p>
        {SYSTEMS.map((system) => (
          <div
            key={system.id}
            className="mb-2 border border-line/60 bg-panel/30 rounded px-2 py-1.5 last:mb-0"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <Toggle
                checked={layers.visible[system.id] ?? true}
                onChange={() => toggleLayer(system.id)}
                label={system.name}
                description={system.latin}
              />
              <span
                className="h-[5px] w-[5px] rounded-full shrink-0"
                style={{ backgroundColor: system.color }}
                aria-hidden
              />
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={layers.opacity[system.id] ?? 1}
              onChange={(event) => setLayerOpacity(system.id, Number(event.target.value))}
              disabled={!(layers.visible[system.id] ?? true)}
              aria-label={`Opacity for ${system.name}`}
              className="mt-1 h-1 w-full cursor-pointer appearance-none rounded-full bg-line accent-cyan disabled:cursor-not-allowed"
            />
          </div>
        ))}
      </div>

      <div className="mt-4 border-t border-line/60 pt-3">
        <div className="label-caps">Presets</div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => resetLayers()}
            className="flex-1 rounded border border-line bg-panel/50 px-2 py-1.5 text-[10px] text-ink/85 transition-colors hover:border-cyan/40 hover:text-cyan"
          >
            Reset all layers
          </button>
          <button
            type="button"
            onClick={() => applyPreset(['skeletal'])}
            className="flex-1 rounded border border-line bg-panel/50 px-2 py-1.5 text-[10px] text-ink/85 transition-colors hover:border-cyan/40 hover:text-cyan"
          >
            Skeleton only
          </button>
          <button
            type="button"
            onClick={() => applyPreset(['muscular', 'skeletal'])}
            className="flex-1 rounded border border-line bg-panel/50 px-2 py-1.5 text-[10px] text-ink/85 transition-colors hover:border-cyan/40 hover:text-cyan"
          >
            Muscular system
          </button>
          <button
            type="button"
            onClick={() => applyPreset(['digestive', 'respiratory', 'urinary', 'endocrine', 'reproductive'])}
            className="flex-1 rounded border border-line bg-panel/50 px-2 py-1.5 text-[10px] text-ink/85 transition-colors hover:border-cyan/40 hover:text-cyan"
          >
            Internal organs
          </button>
          <button
            type="button"
            onClick={() => applyPreset(SYSTEMS.map((s) => s.id))}
            className="flex-1 rounded border border-line bg-panel/50 px-2 py-1.5 text-[10px] text-ink/85 transition-colors hover:border-cyan/40 hover:text-cyan"
          >
            Complete anatomy
          </button>
        </div>
      </div>
    </div>
  )
}

function SystemsPanel() {
  const view = useAnatomyStore((state) => state.view)
  const sex = useAnatomyStore((state) => state.sex)
  const select = useAnatomyStore((state) => state.select)
  const selectedId = useAnatomyStore((state) => state.selectedId)
  // One shared body: only the reproductive records differ by sex, so the tree
  // lists the organs of the selected configuration.
  const structures = structuresFor(view).filter((structure) => structureInSex(structure, sex))

  const bySystem = new Map<string, Structure[]>()
  for (const structure of structures) {
    const list = bySystem.get(structure.system) ?? []
    list.push(structure)
    bySystem.set(structure.system, list)
  }

  return (
    <div className="mt-4 px-3 pb-3 space-y-3">
      {SYSTEMS.map((system) => {
        const list = bySystem.get(system.id) ?? []
        if (list.length === 0) return null
        return (
          <div key={system.id} className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span
                className="h-[5px] w-[5px] rounded-full shrink-0"
                style={{ backgroundColor: system.color }}
                aria-hidden
              />
              <span className="text-[10px] font-medium text-ink/90 uppercase tracking-[0.1em]">
                {system.name}
              </span>
              <span className="ml-auto text-[10px] text-muted">{list.length}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              {list.map((structure) => (
                <button
                  key={structure.id}
                  type="button"
                  onClick={() => select(structure.id)}
                  className={cx(
                    'flex items-center justify-between gap-2 rounded px-2 py-1.5 text-[10px] transition-colors',
                    selectedId === structure.id
                      ? 'bg-cyan/10 border border-cyan/40 text-cyan'
                      : 'bg-transparent hover:bg-panel/50 text-ink/85',
                  )}
                >
                  <span className="truncate">{structure.name}</span>
                  <span className="text-[9px] text-muted">{CATEGORY_LABEL[structure.category] ?? structure.category}</span>
                </button>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function TreeNode({
  node,
  selectedId,
  select,
}: {
  node: ReturnType<typeof buildHierarchy>[number]
  selectedId: string | null
  select: (id: string) => void
}) {
  const [open, setOpen] = useState(node.children.length > 0)
  return (
    <div className="my-1">
      <button
        type="button"
        onClick={() => select(node.structure.id)}
        className={cx(
          'flex items-center gap-2 rounded px-2 py-1.5 text-[10px] transition-colors',
          selectedId === node.structure.id
            ? 'bg-cyan/10 border border-cyan/40 text-cyan'
            : 'bg-transparent hover:bg-panel/50 text-ink/85',
        )}
      >
        {node.children.length > 0 ? (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              setOpen((o) => !o)
            }}
            className="p-0.5 text-muted/60 hover:text-ink transition-colors"
            aria-label={open ? 'Collapse' : 'Expand'}
          >
            {open ? '▾' : '▸'}
          </button>
        ) : (
          <span className="w-3" />
        )}
        <span className="truncate">{node.structure.name}</span>
        <span className="text-[9px] text-muted">
          {CATEGORY_LABEL[node.structure.category] ?? node.structure.category}
        </span>
      </button>
      {open && node.children.length > 0 && (
        <div className="ml-3 border-l border-line/40 pl-3 space-y-1">
          {node.children.map((child) => (
            <TreeNode key={child.structure.id} node={child} selectedId={selectedId} select={select} />
          ))}
        </div>
      )}
    </div>
  )
}

function TreePanel() {
  const view = useAnatomyStore((state) => state.view)
  const select = useAnatomyStore((state) => state.select)
  const selectedId = useAnatomyStore((state) => state.selectedId)
  const roots = buildHierarchy(view)

  return (
    <div className="mt-4 px-3 pb-3 space-y-2">
      {roots.map((root) => (
        <TreeNode key={root.structure.id} node={root} selectedId={selectedId} select={select} />
      ))}
    </div>
  )
}

function RecentSearches() {
  const recent = useAnatomyStore((state) => state.recentSearches)
  const setSearch = useAnatomyStore((state) => state.setSearch)
  return (
    <>
      <div className="mt-4 border-t border-line/30 pt-3 text-[10px] uppercase tracking-[0.1em] text-muted/50">
        Recent searches
      </div>
      <div className="mt-1 flex-1 flex flex-col items-start gap-1 max-h-32 overflow-y-auto">
        {recent.map((q) => (
          <button
            key={q}
            type="button"
            className="w-full flex items-center justify-start gap-2 rounded border border-line/50 bg-panel/40 px-3 py-1.5 text-[10px] text-ink/80 hover:bg-panel/50 hover:text-ink transition-colors"
            onClick={() => setSearch(q)}
          >
            <SearchIcon size={10} className="text-muted/50" />
            {q}
          </button>
        ))}
      </div>
    </>
  )
}

function LeftSidebar({
  width,
  onResize,
  onCollapse,
}: {
  width: number
  onResize: (width: number) => void
  onCollapse: () => void
}) {
  const [activeSection, setActiveSection] = useState<'systems' | 'layers' | 'tree'>('systems')
  const resizing = useRef<{ startX: number; startWidth: number } | null>(null)

  return (
    <nav
      className="relative flex min-h-0 shrink-0 flex-col overflow-y-auto border-r border-line bg-abyss"
      style={{ width }}
      aria-label="Anatomical structures"
    >
      <div className="flex h-14 shrink-0 items-center justify-between px-3 border-b border-line">
        <h2 className="font-medium text-[13px] leading-tight text-ink">ANATOMIA</h2>
        <button
          type="button"
          onClick={onCollapse}
          className="h-6 w-6 p-1 rounded-md hover:bg-panel/50 transition-colors"
          aria-label="Collapse the structures panel"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="h-5 w-5"
          >
            <path d="M3 4h18M3 12h18M3 20h18" />
          </svg>
        </button>
      </div>

      <div className="flex-1 flex flex-col pt-2">
        <SearchSection />

        <SidebarNav activeSection={activeSection} setActiveSection={setActiveSection} />

        {activeSection === 'layers' && <LayersPanel />}
        {activeSection === 'systems' && <SystemsPanel />}
        {activeSection === 'tree' && <TreePanel />}

        <RecentSearches />
      </div>

      <div className="mt-4 border-t border-line/30 pt-3 text-[10px] uppercase tracking-[0.1em] text-muted/50">
        Animation controls
      </div>

      <div className="mt-1 flex-1 flex flex-col items-start gap-2">
        <div className="flex items-center justify-start gap-2">
          <button
            type="button"
            onClick={() => { const g = useAnatomyStore.getState(); g.setAnimationPlaying(g.animationPlaying === 'heart' ? null : 'heart') }}
            className="rounded border border-line bg-panel/50 py-1.5 px-2 text-[10px] text-ink/85 transition-colors hover:border-cyan/40 hover:text-cyan"
            aria-label="Toggle heart animation"
          >
            <HeartIcon size={11} /> {
              useAnatomyStore((s) => s.animationPlaying) === 'heart' ? 'Pause heart' : 'Heart beat'
            }
          </button>
          <button
            type="button"
            onClick={() => { const g = useAnatomyStore.getState(); g.setAnimationPlaying(g.animationPlaying === 'lungs' ? null : 'lungs') }}
            className="rounded border border-line bg-panel/50 py-1.5 px-2 text-[10px] text-ink/85 transition-colors hover:border-cyan/40 hover:text-cyan"
            aria-label="Toggle lung animation"
          >
            <LungsIcon size={11} /> {
              useAnatomyStore((s) => s.animationPlaying) === 'lungs' ? 'Pause lungs' : 'Lung breath'
            }
          </button>
        </div>
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => useAnatomyStore.getState().setAnimation({ speed: Math.min(3, useAnatomyStore.getState().animation.speed + 0.25) })}
            className="rounded border border-line bg-panel/50 py-1.5 px-2 text-[10px] text-ink/85 transition-colors hover:border-cyan/40 hover:text-cyan"
            aria-label="Increase speed"
          >
            +
          </button>
          <span className="text-[10px] text-ink/80">{useAnatomyStore((s) => s.animation.speed)}x</span>
          <button
            type="button"
            onClick={() => useAnatomyStore.getState().setAnimation({ speed: Math.max(0.25, useAnatomyStore.getState().animation.speed - 0.25) })}
            className="rounded border border-line bg-panel/50 py-1.5 px-2 text-[10px] text-ink/85 transition-colors hover:border-cyan/40 hover:text-cyan"
            aria-label="Decrease speed"
          >
            -
          </button>
        </div>
      </div>

      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize the structures panel"
        className="absolute -right-[3px] top-0 z-20 h-full w-[6px] cursor-col-resize hover:bg-cyan/30"
        onPointerDown={(event) => {
          resizing.current = { startX: event.clientX, startWidth: width }
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={(event) => {
          if (!resizing.current) return
          const next = resizing.current.startWidth + (event.clientX - resizing.current.startX)
          onResize(Math.min(420, Math.max(220, next)))
        }}
        onPointerUp={(event) => {
          resizing.current = null
          event.currentTarget.releasePointerCapture(event.pointerId)
        }}
      />
    </nav>
  )
}
export { LeftSidebar }

