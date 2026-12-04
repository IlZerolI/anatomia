import { useMemo, useRef, useState } from 'react'
import {
  CATEGORY_LABEL,
  REGION_NAME,
  SYSTEM_BY_ID,
  findStructure,
  referencedBy,
  relatedStructures,
  structureIndex,
  structuresFor,
} from '@/data'
import type { AnatomicalRelation, Structure } from '@/types/anatomy'
import { useAnatomyStore } from '@/store/anatomyStore'
import { STRUCTURE_ASSETS } from '@/data/assets'
import { SYSTEMS } from '@/data/systems'
import { Badge, IconButton, KeyValueRow, Section, cx, Toggle, Slider } from './ui'
import {
  ArrowIcon,
  BookmarkIcon,
  BrainIcon,
  FocusIcon,
  GraphIcon,
  IsolateIcon,
} from './icons'

const DETAIL_TITLE: Record<string, string> = {
  bone: 'Articulations, landmarks and relations',
  joint: 'Mechanics and supporting structures',
  muscle: 'Attachments and innervation',
  nerve: 'Course, distribution and fibres',
  artery: 'Course, branches and territory',
  vein: 'Course, tributaries and drainage',
  organ: 'Structure, supply and relations',
  gland: 'Structure, hormones and control',
  'brain-region': 'Anatomy, connections and functions',
  'brain-nucleus': 'Nuclei, connections and pathways',
  tract: 'Fibre systems and connections',
  membrane: 'Layers, spaces and function',
  cavity: 'Boundaries, contents and circulation',
}

const RELATION_LABEL: Record<AnatomicalRelation['kind'], string> = {
  'part-of': 'Part of',
  contains: 'Contains',
  adjacent: 'Adjacent to',
  'articulates-with': 'Articulates with',
  'attaches-to': 'Attaches to',
  'innervates': 'Innervates',
  supplies: 'Supplies',
  drains: 'Drains',
  'projects-to': 'Projects to',
  functional: 'Functional link',
}

function RelationshipGroup({
  title,
  entries,
  onJump,
}: {
  title: string
  entries: { structure: Structure; relation: AnatomicalRelation }[]
  onJump: (structure: Structure) => void
}) {
  if (entries.length === 0) return null
  return (
    <div className="mb-2 last:mb-0">
      <div className="mb-1 text-[9px] uppercase tracking-[0.12em] text-muted/60">{title}</div>
      <div className="flex flex-wrap gap-1">
        {entries.map(({ structure, relation }) => {
          const system = SYSTEM_BY_ID.get(structure.system)
          return (
            <button
              key={`${title}-${structure.id}-${relation.kind}`}
              type="button"
              onClick={() => onJump(structure)}
              title={relation.note ?? `${RELATION_LABEL[relation.kind]} — ${structure.name}`}
              className="group flex items-center gap-1 border border-line/70 bg-panel/40 px-1.5 py-[2px] text-[10px] text-ink/80 transition-colors hover:border-cyan/40 hover:text-cyan"
            >
              <span
                className="h-[4px] w-[4px] rounded-full"
                style={{ backgroundColor: system?.color }}
                aria-hidden
              />
              {structure.name}
              <span className="text-[8px] uppercase tracking-[0.08em] text-muted/50 group-hover:text-cyan/60">
                {relation.kind.replace(/-/g, ' ')}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function ModelSection({ structure }: { structure: Structure }) {
  const sex = useAnatomyStore((state) => state.sex)
  const asset = STRUCTURE_ASSETS[structure.id]
  const modelUrl = useAnatomyStore((state) => state.models[structure.id])
  const setModel = useAnatomyStore((state) => state.setModel)
  const clearModel = useAnatomyStore((state) => state.clearModel)

  return (
    <Section title="3D model">
      {asset ? (
        <div className="mb-1.5 space-y-1 border border-line/60 bg-panel/25 p-2 text-[10px] text-muted">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-muted/70">Geometry</span>
            <span className="text-right text-ink/85">
              {asset.parts.length} segmented source parts
            </span>
          </div>
          <div className="font-mono text-[9.5px] text-muted/70">
            {asset.triangles.toLocaleString()} triangles · {(asset.bytes / 1024).toFixed(0)} KB
          </div>
          <div className="border-t border-line/50 pt-1 leading-relaxed text-[9.5px] text-muted/75">
            {asset.source}
            <br />
            {asset.license} — {asset.attribution}
          </div>
        </div>
      ) : (
        <p className="text-[10.5px] leading-relaxed text-muted">
          {structure.sex && structure.sex !== sex
            ? `A ${structure.sex} reproductive organ. Both bodies are the same reference body, so switching sex swaps the pelvic organs only and this record is not drawn in the ${sex} body.`
            : 'No licensed segmented mesh exists for this structure in the imported dataset, so it keeps its procedural reconstruction.'}
        </p>
      )}
      <p className="text-[10.5px] leading-relaxed text-muted">
        Replace this structure's geometry with a GLB/glTF asset you are licensed to use. Only this
        structure changes; its record, identifier and relationships are untouched.
      </p>
      <div className="mt-1.5 flex flex-wrap gap-1">
        <label className="cursor-pointer border border-line px-2 py-1 text-[10.5px] text-ink/85 transition-colors hover:border-cyan/40 hover:text-cyan">
          Load GLB…
          <input
            type="file"
            accept=".glb,.gltf,model/gltf-binary,model/gltf+json"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (file) setModel(structure.id, URL.createObjectURL(file))
              event.target.value = ''
            }}
          />
        </label>
        <button
          type="button"
          onClick={() => setModel(structure.id, '/models/sample.glb')}
          className="border border-line px-2 py-1 text-[10.5px] text-ink/85 transition-colors hover:border-cyan/40 hover:text-cyan"
        >
          Sample GLB
        </button>
        {modelUrl && (
          <button
            type="button"
            onClick={() => clearModel(structure.id)}
            className="border border-cyan/40 bg-cyan/10 px-2 py-1 text-[10.5px] text-cyan"
          >
            Use procedural geometry
          </button>
        )}
      </div>
      {modelUrl && (
        <p className="mt-1.5 truncate font-mono text-[9px] text-cyan/70">
          {modelUrl.startsWith('blob:') ? 'imported GLB (this tab)' : modelUrl}
        </p>
      )}
      <p className="mt-1.5 text-[9.5px] leading-relaxed text-muted/55">
        A self-contained binary .glb is the reliable choice; a .gltf that points at external
        buffers cannot resolve those files in the browser. Imported files are never uploaded, and
        their licence remains your responsibility.
      </p>
    </Section>
  )
}

function SelectionPanel({ structure }: { structure: Structure }) {
  const view = useAnatomyStore((state) => state.view)
  // A record draws its own surface when it has a segmented BodyParts3D asset or
  // an authored part. Only a record with neither is a true grouping node, so
  // the badge must not flag a bone that is drawn from its own mesh as a group.
  const hasOwnSurface =
    Boolean(STRUCTURE_ASSETS[structure.id]) || structure.parts.length > 0
  const isolateId = useAnatomyStore((state) => state.isolateId)
  const requestFocus = useAnatomyStore((state) => state.requestFocus)
  const isolate = useAnatomyStore((state) => state.isolate)
  const selectAndFocus = useAnatomyStore((state) => state.selectAndFocus)
  const toggleGraph = useAnatomyStore((state) => state.toggleGraph)
  const setView = useAnatomyStore((state) => state.setView)
  const bookmarks = useAnatomyStore((state) => state.bookmarks)
  const toggleBookmark = useAnatomyStore((state) => state.toggleBookmark)
  const notes = useAnatomyStore((state) => state.notes)
  const setNote = useAnatomyStore((state) => state.setNote)
  const selectedPart = useAnatomyStore((state) => state.selectedPart)
  const sex = useAnatomyStore((state) => state.sex)
  const asset = STRUCTURE_ASSETS[structure.id]

  const system = SYSTEM_BY_ID.get(structure.system)
  const bookmarked = bookmarks.includes(structure.id)
  const note = notes[structure.id] ?? ''

  const related = useMemo(() => relatedStructures(structure, view), [structure, view])
  const inbound = useMemo(() => referencedBy(structure, view), [structure, view])

  const grouped = useMemo(() => {
    const map = new Map<AnatomicalRelation['kind'], { structure: Structure; relation: AnatomicalRelation }[]>()
    for (const entry of related) {
      const list = map.get(entry.relation.kind) ?? []
      list.push(entry)
      map.set(entry.relation.kind, list)
    }
    return [...map.entries()]
  }, [related])

  const inboundGrouped = useMemo(() => {
    const map = new Map<AnatomicalRelation['kind'], { structure: Structure; relation: AnatomicalRelation }[]>()
    for (const entry of inbound) {
      const list = map.get(entry.relation.kind) ?? []
      list.push(entry)
      map.set(entry.relation.kind, list)
    }
    return [...map.entries()]
  }, [inbound])

  const jumpTo = (target: Structure) => {
    const targetView = structureIndex(view).has(target.id)
      ? view
      : target.view === 'brain'
        ? 'brain'
        : 'body'
    selectAndFocus(target.id, targetView)
  }

  return (
    <div className="pb-8">
      <div className="border-b border-line px-3 pb-2.5 pt-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span
                className="h-[6px] w-[6px] rounded-full"
                style={{ backgroundColor: system?.color }}
                aria-hidden
              />
              <span className="label-caps">{system?.name}</span>
              <span className="text-[9px] text-muted/40">·</span>
              <span className="text-[9.5px] uppercase tracking-[0.1em] text-muted/60">
                {CATEGORY_LABEL[structure.category] ?? structure.category}
              </span>
            </div>
            <h2 className="mt-1 text-[17px] font-semibold leading-tight text-ink">
              {structure.name}
            </h2>
            {structure.latin && (
              <div className="text-[11px] italic text-muted">{structure.latin}</div>
            )}
            {structure.scientificName && (
              <div className="mt-0.5 text-[10.5px] text-muted/80">{structure.scientificName}</div>
            )}
            {selectedPart && selectedPart.name && (
              <div className="mt-1.5 inline-flex max-w-full items-center gap-1.5 border border-cyan/25 bg-cyan/[0.06] px-1.5 py-1 text-[10px] text-cyan/85">
                <span className="h-[4px] w-[4px] shrink-0 rounded-full bg-cyan" aria-hidden />
                <span className="truncate">{selectedPart.name}</span>
                {selectedPart.fma && (
                  <span className="shrink-0 font-mono text-[9px] text-muted/60">{selectedPart.fma}</span>
                )}
              </div>
            )}
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <IconButton
              label={bookmarked ? 'Remove bookmark' : 'Bookmark this structure'}
              active={bookmarked}
              onClick={() => toggleBookmark(structure.id)}
            >
              <BookmarkIcon size={11} filled={bookmarked} />
            </IconButton>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap gap-1">
          <Badge color={system?.color}>{REGION_NAME[structure.region]}</Badge>
          {structure.hemisphere && structure.hemisphere !== 'bilateral' && (
            <Badge className="text-violet/90">{structure.hemisphere}</Badge>
          )}
          {!hasOwnSurface && (
            <Badge className="text-amber/90">group record</Badge>
          )}
        </div>

        <div className="mt-2 grid grid-cols-2 gap-1">
          <button
            type="button"
            onClick={() => requestFocus(structure.id)}
            className="flex items-center justify-center gap-1 border border-line bg-panel/50 py-1.5 text-[10.5px] text-ink/85 transition-colors hover:border-cyan/40 hover:text-cyan"
          >
            <FocusIcon size={10} /> Focus
          </button>
          <button
            type="button"
            onClick={() => isolate(isolateId === structure.id ? null : structure.id)}
            className={cx(
              'flex items-center justify-center gap-1 border py-1.5 text-[10.5px] transition-colors',
              isolateId === structure.id
                ? 'border-cyan/50 bg-cyan/15 text-cyan'
                : 'border-line bg-panel/50 text-ink/85 hover:border-cyan/40 hover:text-cyan',
            )}
          >
            <IsolateIcon size={10} /> {isolateId === structure.id ? 'Isolated' : 'Isolate'}
          </button>
          <button
            type="button"
            onClick={toggleGraph}
            className="flex items-center justify-center gap-1 border border-line bg-panel/50 py-1.5 text-[10.5px] text-ink/85 transition-colors hover:border-cyan/40 hover:text-cyan"
          >
            <GraphIcon size={10} /> Graph
          </button>
          {structure.id === 'brain' ? (
            <button
              type="button"
              onClick={() => setView('brain')}
              className="flex items-center justify-center gap-1 border border-violet/40 bg-violet/10 py-1.5 text-[10.5px] text-violet transition-colors hover:bg-violet/20"
            >
              <BrainIcon size={10} /> Brain explorer
            </button>
          ) : (
            <div className="flex items-center justify-center gap-1 border border-transparent py-1.5 text-[9.5px] text-muted/60">
              <span className="font-mono">{structure.id}</span>
            </div>
          )}
        </div>
      </div>

      <Section title="Location" defaultOpen>
        <p className="text-[11.5px] leading-relaxed text-ink/85">{structure.location}</p>
      </Section>

      <Section title="Functions" defaultOpen>
        <ul className="space-y-1">
          {structure.functions.map((fn) => (
            <li key={fn} className="flex gap-1.5 text-[11.5px] leading-snug text-ink/85">
              <span className="mt-[6px] h-[3px] w-[3px] shrink-0 rounded-full bg-cyan/70" aria-hidden />
              <span>{fn}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Description" defaultOpen>
        <p className="text-[11.5px] leading-relaxed text-ink/80">{structure.description}</p>
        {!hasOwnSurface && (
          <p className="mt-2 border-l border-amber/40 pl-2 text-[10.5px] leading-snug text-amber/80">
            This record is a grouping node. In 3D it is represented by its constituent structures,
            listed under relationships.
          </p>
        )}
      </Section>

      <Section title={DETAIL_TITLE[structure.category] ?? 'Anatomical detail'}>
        <div>
          {structure.attributes.map((attribute) => (
            <KeyValueRow key={attribute.label} label={attribute.label}>
              {attribute.value}
            </KeyValueRow>
          ))}
        </div>
      </Section>

      {structure.terminology && structure.terminology.length > 0 && (
        <Section title="Terminology">
          <dl className="space-y-1.5">
            {structure.terminology.map((entry) => (
              <div key={entry.term}>
                <dt className="text-[11px] text-ink/85">{entry.term}</dt>
                <dd className="text-[10.5px] leading-snug text-muted">{entry.meaning}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      <Section title={view === 'brain' ? 'Neural connections' : 'Anatomical relationships'} defaultOpen>
        <RelationshipGroup
          title="Related structures"
          entries={related}
          onJump={jumpTo}
        />
        {inboundGrouped.length > 0 && (
          <RelationshipGroup
            title="Referenced by"
            entries={inbound}
            onJump={jumpTo}
          />
        )}
        {related.length === 0 && inbound.length === 0 && (
          <p className="text-[10.5px] text-muted">No relationships recorded for this structure.</p>
        )}
        {grouped.length > 0 && (
          <div className="mt-2 border-t border-line/40 pt-1.5 text-[9.5px] leading-snug text-muted/60">
            {grouped.map(([kind, entries]) => `${RELATION_LABEL[kind]}: ${entries.length}`).join(' · ')}
          </div>
        )}
      </Section>

      {structure.facts && structure.facts.length > 0 && (
        <Section title="Notable facts">
          <ul className="space-y-1.5">
            {structure.facts.map((fact) => (
              <li key={fact} className="border-l border-violet/30 pl-2 text-[10.5px] leading-relaxed text-ink/75">
                {fact}
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section title="References" defaultOpen>
        <ul className="space-y-1.5">
          {structure.references.map((reference) => (
            <li key={reference.work} className="text-[10.5px] leading-snug">
              <span className="text-ink/80">{reference.work}</span>
              {reference.edition && <span className="text-muted"> — {reference.edition}</span>}
              {reference.note && (
                <span className="mt-0.5 block text-[10px] leading-snug text-muted/80">
                  {reference.note}
                </span>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <ModelSection structure={structure} />

      <Section title="Personal note">
        <textarea
          value={note}
          onChange={(event) => setNote(structure.id, event.target.value)}
          rows={3}
          placeholder="Write a note about this structure. Stored in this browser only."
          className="w-full resize-y border border-line bg-panel/50 px-2 py-1.5 text-[11px] leading-snug text-ink/85 placeholder:text-muted/60 focus:border-cyan/40 focus:outline-none"
        />
      </Section>

      <div className="px-3 pt-2">
        <p className="text-[9.5px] leading-relaxed text-muted/55">
          {asset ? (
            <>
              Geometry: {asset.parts.length} segmented source parts from {asset.source},{' '}
              {asset.license}. {asset.attribution}. Each source part keeps its own label and
              ontology id and stays its own selectable mesh; the record's identifier and
              relationships are unchanged.
            </>
          ) : structure.sex && structure.sex !== sex ? (
            <>
              {structure.sex === 'female' ? 'Female' : 'Male'} reproductive organ: not drawn
              in the {sex} body. Both configurations share one reference body, so the
              skeleton, muscles, vessels and organs are identical and only this pelvic set
              differs between them.
            </>
          ) : (
            <>
              Geometry: procedural reconstruction authored for this atlas from the structure's
              documented anatomy and named primitives — no licensed segmented mesh for this
              structure is included in the imported dataset. A licensed mesh can replace it
              through the structure's <span className="font-mono">modelUrl</span>.
            </>
          )}
        </p>
      </div>
    </div>
  )
}

const INTERACTIONS = [
  ['Drag', 'Orbit the model'],
  ['Scroll', 'Zoom toward the cursor'],
  ['Right-drag', 'Pan the view'],
  ['Click', 'Select a structure'],
  ['Click again', 'Step through overlapping structures'],
  ['Focus', 'Frame the selected structure'],
  ['Isolate', 'Hide everything else'],
]

function IntroPanel() {
  const view = useAnatomyStore((state) => state.view)
  const setView = useAnatomyStore((state) => state.setView)
  const toggleGraph = useAnatomyStore((state) => state.toggleGraph)
  const selectAndFocus = useAnatomyStore((state) => state.selectAndFocus)
  const structures = structuresFor(view)
  const brainRegions = structuresFor('brain').filter((s) =>
    ['brain-region', 'brain-nucleus'].includes(s.category),
  )

  return (
    <div className="px-3 pb-8 pt-3">
      <div className="label-caps">Selected structure</div>
      <h2 className="mt-1 text-[15px] font-medium leading-tight text-ink">Nothing selected</h2>
      <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">
        {view === 'body'
          ? 'Click any structure in the 3D body to read its anatomical record. Rotate the model, zoom into the thorax and select the heart — or pick a structure from the atlas on the left.'
          : 'Click any region of the brain to read its record. Separate the hemispheres, cut a section plane and select the hippocampus, thalamus or insula.'}
      </p>

      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {[
          { value: structures.length, label: 'structures' },
          {
            value: new Set(structures.map((s) => s.system)).size,
            label: 'systems',
          },
          {
            value: new Set(structures.flatMap((s) => s.references.map((r) => r.work))).size,
            label: 'sources',
          },
        ].map((stat) => (
          <div key={stat.label} className="border border-line/70 bg-panel/30 px-2 py-1.5">
            <div className="font-mono text-[15px] leading-none text-ink">{stat.value}</div>
            <div className="mt-1 text-[8.5px] uppercase tracking-[0.12em] text-muted/70">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <Section title="Navigation" defaultOpen>
        <div className="mb-2 flex flex-wrap gap-1">
          <button
            type="button"
            onClick={() => setView(view === 'body' ? 'brain' : 'body')}
            className="flex items-center gap-1 border border-line px-2 py-1.5 text-[10.5px] text-ink/80 transition-colors hover:border-cyan/40 hover:text-cyan"
          >
            <BrainIcon size={10} /> {view === 'body' ? 'Brain explorer' : 'Full body'}
          </button>
          <button
            type="button"
            onClick={toggleGraph}
            className="flex items-center gap-1 border border-line px-2 py-1.5 text-[10.5px] text-ink/80 transition-colors hover:border-cyan/40 hover:text-cyan"
          >
            <GraphIcon size={10} /> Knowledge graph
          </button>
        </div>
        <div className="space-y-[3px]">
          {INTERACTIONS.map(([action, description]) => (
            <div key={action} className="flex items-baseline gap-2">
              <span className="w-[74px] shrink-0 font-mono text-[9.5px] text-cyan/70">{action}</span>
              <span className="text-[10.5px] text-muted">{description}</span>
            </div>
          ))}
        </div>
      </Section>

      {view === 'brain' && (
        <Section title="Brain regions" defaultOpen>
          <ul className="space-y-0.5">
            {brainRegions.slice(0, 14).map((structure) => (
              <li key={structure.id}>
                <button
                  type="button"
                  onClick={() => selectAndFocus(structure.id, 'brain')}
                  className="flex w-full items-baseline justify-between gap-2 py-[2px] text-left text-[11px] text-ink/80 hover:text-cyan"
                >
                  <span>{structure.name}</span>
                  <span className="text-[9px] uppercase tracking-[0.08em] text-muted/50">
                    {structure.category.replace('-', ' ')}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section title="Data and provenance">
        <p className="text-[10.5px] leading-relaxed text-muted">
          Records are written against the standard nomenclature of the Terminologia Anatomica and
          cross-checked with Gray's Anatomy, Netter's Atlas and NeuroNames. Both body
          configurations draw the BodyParts3D segmented model (CC BY 4.0): the same skin,
          skeleton, muscles, vessels and organs, one selectable mesh per source part. Only the
          reproductive organs differ — testis, prostate and penis in the male body, uterus,
          ovaries, uterine tubes and vagina in the female body — so switching sex swaps those and
          changes nothing else. The shared body is the reference model, not a female-segmented
          pelvis, and the records for the replaced organs say which body they belong to. The brain
          explorer is the same reference brain in both bodies, so it uses one shared set of meshes
          in a single head frame; brain anatomy is not made artificially sex-specific.
        </p>
        <a
          href="/ATTRIBUTION.md"
          className="mt-2 inline-flex items-center gap-1 text-[10.5px] text-cyan/80 hover:text-cyan"
        >
          Dataset and licence notes <ArrowIcon size={9} />
        </a>
      </Section>
    </div>
  )
}

function LayerSystemRow({
  system,
  visible,
  opacity,
  onToggle,
  onOpacity,
}: {
  system: (typeof SYSTEMS)[number]
  visible: boolean
  opacity: number
  onToggle: () => void
  onOpacity: (value: number) => void
}) {
  return (
    <div className="mb-2 border border-line/60 bg-panel/30 rounded px-3 py-2 last:mb-0">
      <div className="flex items-center justify-between gap-2 mb-1">
        <Toggle
          checked={visible}
          onChange={onToggle}
          label={system.name}
          description={system.latin}
        />
        <span className="h-[5px] w-[5px] rounded-full shrink-0" style={{ backgroundColor: system.color }} aria-hidden />
      </div>
      <Slider
        label="Opacity"
        value={opacity}
        min={0}
        max={1}
        step={0.05}
        onChange={onOpacity}
        disabled={!visible}
        format={(value) => `${Math.round(value * 100)}%`}
      />
    </div>
  )
}

function LayerPanel() {
  const skinVisible = useAnatomyStore((state) => state.skinVisible)
  const layers = useAnatomyStore((state) => state.layers)
  const toggleLayer = useAnatomyStore((state) => state.toggleLayer)
  const setLayerOpacity = useAnatomyStore((state) => state.setLayerOpacity)
  const toggleSkin = useAnatomyStore((state) => state.toggleSkin)
  const resetLayers = useAnatomyStore((state) => state.resetLayers)
  const applyPreset = useAnatomyStore((state) => state.applyPreset)

  return (
    <div className="px-3 py-3 space-y-3">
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
          Toggle each system's visibility and set its transparency. Systems stack so you can
          look through the skin to the skeleton, muscles and organs beneath.
        </p>
        {SYSTEMS.map((system) => (
          <LayerSystemRow
            key={system.id}
            system={system}
            visible={layers.visible[system.id] ?? true}
            opacity={layers.opacity[system.id] ?? 1}
            onToggle={() => toggleLayer(system.id)}
            onOpacity={(value) => setLayerOpacity(system.id, value)}
          />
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

export function RightInfoPanel({
  width,
  onResize,
  onCollapse,
}: {
  width: number
  onResize: (width: number) => void
  onCollapse: () => void
}) {
  const view = useAnatomyStore((state) => state.view)
  const selectedId = useAnatomyStore((state) => state.selectedId)
  const structure = findStructure(selectedId, view)
  const resizing = useRef<{ startX: number; startWidth: number } | null>(null)
  const [tab, setTab] = useState<'record' | 'layer'>('record')

  return (
    <aside
      className="relative flex min-h-0 shrink-0 flex-col border-l border-line bg-abyss"
      style={{ width }}
      aria-label="Anatomical information"
    >
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-line px-3">
        <div className="flex gap-[2px]">
          {(['record', 'layer'] as const).map((entry) => (
            <button
              key={entry}
              type="button"
              onClick={() => setTab(entry)}
              className={cx(
                'px-2 py-1 text-[10px] uppercase tracking-[0.1em] transition-colors',
                tab === entry ? 'border-b border-cyan text-cyan' : 'text-muted hover:text-ink/80',
              )}
            >
              {entry === 'record' ? 'Record' : 'Context'}
            </button>
          ))}
        </div>
        <IconButton label="Collapse the information panel" onClick={onCollapse} className="h-6 w-6">
          <span className="text-[12px]">›</span>
        </IconButton>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {tab === 'record' ? (
          structure ? (
            <SelectionPanel structure={structure} />
          ) : (
            <IntroPanel />
          )
        ) : (
          <LayerPanel />
        )}
      </div>

      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize the information panel"
        className="absolute -left-[3px] top-0 z-20 h-full w-[6px] cursor-col-resize hover:bg-cyan/30"
        onPointerDown={(event) => {
          resizing.current = { startX: event.clientX, startWidth: width }
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={(event) => {
          if (!resizing.current) return
          const next = resizing.current.startWidth - (event.clientX - resizing.current.startX)
          onResize(Math.min(520, Math.max(280, next)))
        }}
        onPointerUp={(event) => {
          resizing.current = null
          event.currentTarget.releasePointerCapture(event.pointerId)
        }}
      />
    </aside>
  )
}
