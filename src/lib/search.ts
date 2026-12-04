import { ALL_STRUCTURES, structuresFor } from '@/data'
import { SYSTEMS } from '@/data/systems'
import type { Structure } from '@/types/anatomy'

export interface SearchHit {
  structure: Structure
  score: number
  matched: 'name' | 'latin' | 'scientific' | 'term' | 'system' | 'region' | 'description'
  detail?: string
}

const SYSTEM_LABEL = new Map(SYSTEMS.map((s) => [s.id, s.name.toLowerCase()]))
const REGION_LABEL = new Map<string, string>([
  ['head', 'head'],
  ['neck', 'neck'],
  ['thorax', 'thorax chest'],
  ['abdomen', 'abdomen abdominal'],
  ['pelvis', 'pelvis pelvic'],
  ['upper-limb', 'upper limb arm shoulder'],
  ['lower-limb', 'lower limb leg thigh'],
  ['central-nervous-system', 'brain central nervous system cns'],
])

/**
 * Weighted search across common names, Latin names, scientific synonyms,
 * terminology, body system and region. Scoped to one explorer unless `scope` is
 * 'all'. Exact name matches always sort first.
 */
export function searchAnatomy(
  rawQuery: string,
  options: { view?: 'body' | 'brain'; scope?: 'view' | 'all'; limit?: number } = {},
): SearchHit[] {
  const query = rawQuery.trim().toLowerCase()
  if (query.length === 0) return []

  const pool =
    options.scope === 'all' || !options.view
      ? ALL_STRUCTURES
      : [...structuresFor(options.view), ...ALL_STRUCTURES.filter((s) => s.view === 'both')]

  const seen = new Set<string>()
  const scored: SearchHit[] = []

  const consider = (
    structure: Structure,
    matched: SearchHit['matched'],
    value: string | undefined,
    weight: number,
    detail?: string,
  ) => {
    if (!value) return
    const haystack = value.toLowerCase()
    let score = 0
    if (haystack === query) score = weight * 10
    else if (haystack.startsWith(query)) score = weight * 7
    else if (haystack.includes(` ${query}`)) score = weight * 5
    else if (haystack.includes(query)) score = weight * 3
    if (score <= 0) return

    const key = `${structure.id}:${matched}`
    if (seen.has(key)) return
    seen.add(key)
    scored.push({ structure, score, matched, detail })
  }

  for (const structure of pool) {
    consider(structure, 'name', structure.name, 10)
    consider(structure, 'latin', structure.latin, 8)
    consider(structure, 'scientific', structure.scientificName, 6)
    for (const entry of structure.terminology ?? []) {
      consider(structure, 'term', entry.term, 5, entry.meaning)
    }
    consider(structure, 'system', SYSTEM_LABEL.get(structure.system), 3)
    consider(structure, 'region', REGION_LABEL.get(structure.region), 2)
    consider(structure, 'description', structure.description, 1)
  }

  const best = new Map<string, SearchHit>()
  for (const hit of scored) {
    const current = best.get(hit.structure.id)
    if (!current || hit.score > current.score) best.set(hit.structure.id, hit)
  }

  return [...best.values()]
    .sort((a, b) => b.score - a.score || a.structure.name.localeCompare(b.structure.name))
    .slice(0, options.limit ?? 20)
}
