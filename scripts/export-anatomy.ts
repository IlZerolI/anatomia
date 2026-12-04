/**
 * Export the canonical TypeScript dataset to JSON so the Python metadata service
 * can seed SQLite from exactly the same records the frontend reads. This keeps a
 * single source of truth: edit the TS data, then run `bun run export:data`.
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { ALL_STRUCTURES, SYSTEMS, validateAnatomy } from '../src/data/index'
import type { Structure } from '../src/types/anatomy'

interface ExportedStructure extends Structure {
  /** Which explorer(s) the record appears in. */
  views: ('body' | 'brain')[]
}

function viewsFor(structure: Structure): ('body' | 'brain')[] {
  if (structure.view === 'both') return ['body', 'brain']
  return [structure.view]
}

const bodyIds = new Set(
  ALL_STRUCTURES.filter((s) => s.view === 'body' || s.view === 'both').map((s) => s.id),
)
const brainIds = new Set(
  ALL_STRUCTURES
    .filter((s) => s.view === 'brain' || s.view === 'both')
    .map((s) => s.id),
)

const exported: ExportedStructure[] = ALL_STRUCTURES.map((structure) => ({
  ...structure,
  views: viewsFor(structure),
}))

const issues = validateAnatomy()
const errors = issues.filter((issue) => issue.severity === 'error')
if (errors.length > 0) {
  console.error(`Refusing to export: ${errors.length} validation error(s).`)
  for (const issue of errors) console.error(` - ${issue.structureId}: ${issue.message}`)
  process.exit(1)
}

await mkdir('data', { recursive: true })
await writeFile(
  'data/anatomy.json',
  JSON.stringify(
    {
      version: 1,
      generatedBy: 'bun run export:data',
      exportsNote:
        'Procedural geometry authored for the ANATOMIA atlas; not a segmented clinical scan. See ATTRIBUTION.md.',
      systems: SYSTEMS,
      structures: exported,
      viewMembership: { body: [...bodyIds], brain: [...brainIds] },
    },
    null,
    2,
  ),
  'utf8',
)

console.log(
  `Exported ${exported.length} structures (${bodyIds.size} body, ${brainIds.size} brain) to data/anatomy.json`,
)
console.log(`Warnings: ${issues.filter((issue) => issue.severity === 'warning').length}`)
