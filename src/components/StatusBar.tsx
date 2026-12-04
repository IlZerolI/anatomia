import { SYSTEM_BY_ID, findStructure, structuresFor } from '@/data'
import { PROCEDURAL_AGGREGATES, STRUCTURE_ASSETS } from '@/data/assets'
import { useAnatomyStore } from '@/store/anatomyStore'

export function StatusBar() {
  const view = useAnatomyStore((state) => state.view)
  const selectedId = useAnatomyStore((state) => state.selectedId)
  const isolateId = useAnatomyStore((state) => state.isolateId)
  const structure = findStructure(selectedId, view)
  const records = structuresFor(view)
  // Both configurations draw the same body, so the counts are the same for
  // each: one set of segmented assets, one set of procedural reconstructions.
  const assets = STRUCTURE_ASSETS
  const sourced = records.filter((entry) => assets[entry.id]).length
  const reconstructed = records.filter(
    (entry) => !assets[entry.id] && entry.parts.length > 0 && !PROCEDURAL_AGGREGATES.has(entry.id),
  ).length

  return (
    <footer className="flex h-6 shrink-0 items-center gap-3 border-t border-line bg-abyss px-4 text-[9.5px] text-muted/70">
      <span className="flex items-center gap-1.5">
        <span className="h-[5px] w-[5px] rounded-full bg-jade/80" aria-hidden />
        Atlas ready
      </span>
      <span className="h-3 w-px bg-line" aria-hidden />
      <span className="font-mono">
        {view === 'body' ? 'FULL BODY' : 'BRAIN'} · {sourced} SOURCE MESHES ·{' '}
        {reconstructed} RECONSTRUCTED
      </span>
      {isolateId && (
        <>
          <span className="h-3 w-px bg-line" aria-hidden />
          <span className="text-cyan/80">ISOLATION: {isolateId}</span>
        </>
      )}
      <span className="ml-auto flex items-center gap-3">
        {structure ? (
          <span className="flex items-center gap-1.5">
            <span
              className="h-[5px] w-[5px] rounded-full"
              style={{ backgroundColor: SYSTEM_BY_ID.get(structure.system)?.color }}
              aria-hidden
            />
            <span className="text-ink/75">{structure.name}</span>
            <span className="font-mono text-muted/50">{structure.id}</span>
          </span>
        ) : (
          <span className="text-muted/50">No structure selected</span>
        )}
        <span className="hidden h-3 w-px bg-line md:block" aria-hidden />
        <span className="hidden text-muted/50 md:inline">
          Records: Terminologia Anatomica · Gray's Anatomy · NeuroNames
        </span>
      </span>
    </footer>
  )
}
