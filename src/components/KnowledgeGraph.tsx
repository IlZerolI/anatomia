import { useMemo, useRef, useState } from 'react'
import { SYSTEM_BY_ID, SYSTEMS, structuresFor } from '@/data'
import type { Structure } from '@/types/anatomy'
import { useAnatomyStore } from '@/store/anatomyStore'
import { cx } from './ui'
import { CloseIcon, SearchIcon } from './icons'

interface Node {
  structure: Structure
  x: number
  y: number
  cluster: number
}

interface Edge {
  from: Node
  to: Node
  kind: string
}

const VIEW = 1000
const CENTER = VIEW / 2

/**
 * A 2D projection of the anatomical relationship graph: one node per structure,
 * clustered by body system, with an edge per recorded relationship. Clicking a
 * node selects the real 3D structure, so the graph is a view onto the atlas
 * rather than a separate application.
 */
function layout(structures: Structure[]): { nodes: Node[]; edges: Edge[]; clusters: { id: string; x: number; y: number; name: string }[] } {
  const systems = SYSTEMS.filter((system) =>
    structures.some((structure) => structure.system === system.id),
  )
  const clusterIndex = new Map(systems.map((system, index) => [system.id, index]))
  const nodes: Node[] = []
  const clusters = systems.map((system, index) => {
    const angle = (index / systems.length) * Math.PI * 2 - Math.PI / 2
    return {
      id: system.id,
      name: system.name,
      x: CENTER + Math.cos(angle) * 330,
      y: CENTER + Math.sin(angle) * 330,
    }
  })

  for (const system of systems) {
    const members = structures
      .filter((structure) => structure.system === system.id)
      .sort((a, b) => a.name.localeCompare(b.name))
    const cluster = clusterIndex.get(system.id) ?? 0
    const clusterCenter = clusters[cluster]
    const baseAngle = Math.atan2(clusterCenter.y - CENTER, clusterCenter.x - CENTER)
    const count = members.length
    members.forEach((structure, index) => {
      const spread = count <= 1 ? 0 : (index / (count - 1) - 0.5) * 1.5
      const angle = baseAngle + spread
      const radius = 118 + (index % 3) * 34
      nodes.push({
        structure,
        cluster,
        x: CENTER + Math.cos(angle) * radius * 0.72 + Math.cos(angle) * 70,
        y: CENTER + Math.sin(angle) * radius * 0.72 + Math.sin(angle) * 70,
      })
    })
  }

  const byId = new Map(nodes.map((node) => [node.structure.id, node]))
  const edges: Edge[] = []
  for (const node of nodes) {
    for (const relation of node.structure.relations) {
      const target = byId.get(relation.id)
      if (target) edges.push({ from: node, to: target, kind: relation.kind })
    }
  }

  return { nodes, edges, clusters }
}

export function KnowledgeGraph() {
  const view = useAnatomyStore((state) => state.view)
  const selectedId = useAnatomyStore((state) => state.selectedId)
  const selectAndFocus = useAnatomyStore((state) => state.selectAndFocus)
  const toggleGraph = useAnatomyStore((state) => state.toggleGraph)
  const [hovered, setHovered] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [filter, setFilter] = useState('')
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null)

  const structures = useMemo(() => structuresFor(view), [view])
  const graph = useMemo(() => layout(structures), [structures])

  const focusId = hovered ?? selectedId
  const neighbours = useMemo(() => {
    if (!focusId) return new Set<string>()
    const set = new Set<string>()
    for (const edge of graph.edges) {
      if (edge.from.structure.id === focusId) set.add(edge.to.structure.id)
      if (edge.to.structure.id === focusId) set.add(edge.from.structure.id)
    }
    return set
  }, [graph, focusId])

  const matches = useMemo(() => {
    const query = filter.trim().toLowerCase()
    if (!query) return new Set<string>()
    return new Set(
      structures
        .filter(
          (structure) =>
            structure.name.toLowerCase().includes(query) ||
            (structure.latin ?? '').toLowerCase().includes(query),
        )
        .map((structure) => structure.id),
    )
  }, [filter, structures])

  const transform = `translate(${CENTER + offset.x} ${CENTER + offset.y}) scale(${zoom}) translate(${-CENTER} ${-CENTER})`

  return (
    <div className="relative min-h-0 min-w-0 flex-1 overflow-hidden bg-abyss">
      <div className="viewport-grid pointer-events-none absolute inset-0" aria-hidden />

      <svg
        viewBox={`0 0 ${VIEW} ${VIEW}`}
        className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
        role="application"
        aria-label="Anatomical knowledge graph"
        onWheel={(event) => {
          event.preventDefault()
          setZoom((current) =>
            Math.min(2.6, Math.max(0.55, current * (event.deltaY > 0 ? 0.92 : 1.08))),
          )
        }}
        onPointerDown={(event) => {
          drag.current = { x: event.clientX, y: event.clientY, ox: offset.x, oy: offset.y }
        }}
        onPointerMove={(event) => {
          if (!drag.current) return
          setOffset({
            x: drag.current.ox + (event.clientX - drag.current.x) * 1.4,
            y: drag.current.oy + (event.clientY - drag.current.y) * 1.4,
          })
        }}
        onPointerUp={() => {
          drag.current = null
        }}
        onPointerLeave={() => {
          drag.current = null
        }}
      >
        <g transform={transform}>
          {graph.clusters.map((cluster) => {
            const system = SYSTEM_BY_ID.get(cluster.id as (typeof SYSTEMS)[number]['id'])
            return (
              <g key={cluster.id}>
                <circle
                  cx={cluster.x}
                  cy={cluster.y}
                  r={168}
                  fill={system?.color ?? '#54c8e8'}
                  opacity={0.035}
                />
                <text
                  x={cluster.x}
                  y={cluster.y - 182}
                  textAnchor="middle"
                  fontSize={11}
                  letterSpacing={3}
                  fill={system?.color ?? '#8995a5'}
                  opacity={0.75}
                >
                  {cluster.name.toUpperCase()}
                </text>
              </g>
            )
          })}

          {graph.edges.map((edge, index) => {
            const active =
              focusId !== null &&
              (edge.from.structure.id === focusId || edge.to.structure.id === focusId)
            return (
              <line
                key={`${edge.from.structure.id}-${edge.to.structure.id}-${index}`}
                x1={edge.from.x}
                y1={edge.from.y}
                x2={edge.to.x}
                y2={edge.to.y}
                stroke={active ? '#54c8e8' : '#2b3b4a'}
                strokeOpacity={active ? 0.6 : 0.28}
                strokeWidth={active ? 1.4 : 0.8}
              />
            )
          })}

          {graph.nodes.map((node) => {
            const system = SYSTEM_BY_ID.get(node.structure.system)
            const isSelected = selectedId === node.structure.id
            const isFocus = focusId === node.structure.id
            const isNeighbour = neighbours.has(node.structure.id)
            const dimmed =
              (focusId !== null && !isFocus && !isNeighbour) ||
              (matches.size > 0 && !matches.has(node.structure.id))
            const radius = isSelected ? 11 : isFocus ? 9 : 5.5

            return (
              <g
                key={node.structure.id}
                onPointerEnter={() => setHovered(node.structure.id)}
                onPointerLeave={() => setHovered(null)}
                onClick={(event) => {
                  event.stopPropagation()
                  selectAndFocus(
                    node.structure.id,
                    node.structure.view === 'brain' ? 'brain' : 'body',
                  )
                }}
                className="cursor-pointer"
                opacity={dimmed ? 0.22 : 1}
              >
                {(isSelected || isFocus) && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={radius + 9}
                    fill="none"
                    stroke="#54c8e8"
                    strokeOpacity={0.35}
                    strokeDasharray="2 3"
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={radius}
                  fill={system?.color ?? '#54c8e8'}
                  fillOpacity={isSelected ? 0.95 : 0.7}
                  stroke={isSelected ? '#e8f7ff' : '#080b10'}
                  strokeWidth={isSelected ? 1.6 : 0.8}
                />
                {(isFocus || isSelected) && (
                  <text
                    x={node.x}
                    y={node.y - 16}
                    textAnchor="middle"
                    fontSize={13}
                    fill="#e8edf4"
                  >
                    {node.structure.name}
                  </text>
                )}
              </g>
            )
          })}
        </g>
      </svg>

      <div className="pointer-events-none absolute left-4 top-3.5 max-w-[320px]">
        <div className="flex items-center gap-2">
          <span className="label-caps text-cyan/80">Anatomical knowledge graph</span>
          <span className="font-mono text-[9px] text-muted/60">{graph.nodes.length} nodes</span>
        </div>
        <p className="mt-1 text-[10px] leading-snug text-muted/75">
          One node per structure, clustered by system and joined by recorded relationships.
          Select a node to load its record and its 3D counterpart.
        </p>
      </div>

      <div className="absolute right-3 top-3 flex items-center gap-1">
        <div className="relative">
          <span className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-muted">
            <SearchIcon size={10} />
          </span>
          <input
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            placeholder="Highlight…"
            aria-label="Highlight graph nodes"
            className="w-[160px] border border-line bg-deep/90 py-1.5 pl-7 pr-2 text-[10.5px] text-ink placeholder:text-muted/60 focus:border-cyan/50 focus:outline-none"
          />
        </div>
        <button
          type="button"
          onClick={() => setZoom((current) => Math.min(2.6, current * 1.2))}
          className="h-7 w-7 border border-line bg-deep/90 text-[11px] text-muted hover:text-ink"
          aria-label="Zoom in"
        >
          +
        </button>
        <button
          type="button"
          onClick={() => setZoom((current) => Math.max(0.55, current / 1.2))}
          className="h-7 w-7 border border-line bg-deep/90 text-[11px] text-muted hover:text-ink"
          aria-label="Zoom out"
        >
          −
        </button>
        <button
          type="button"
          onClick={() => {
            setZoom(1)
            setOffset({ x: 0, y: 0 })
          }}
          className="h-7 border border-line bg-deep/90 px-2 text-[10px] text-muted hover:text-ink"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={toggleGraph}
          className={cx(
            'flex h-7 w-7 items-center justify-center border border-line bg-deep/90 text-muted hover:text-ink',
          )}
          aria-label="Close the knowledge graph"
        >
          <CloseIcon size={11} />
        </button>
      </div>

      <div className="pointer-events-none absolute bottom-3 right-4 text-[9px] font-mono tracking-[0.08em] text-muted/50">
        DRAG TO PAN · SCROLL TO ZOOM · CLICK TO SELECT
      </div>
    </div>
  )
}
