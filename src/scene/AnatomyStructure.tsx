import { Suspense, useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Html } from '@react-three/drei'
import type { Structure } from '@/types/anatomy'
import { ModelOverride } from './ModelOverride'
import { AnatomicalModel } from './AnatomicalModel'
import { PROCEDURAL_AGGREGATES, STRUCTURE_ASSETS } from '@/data/assets'
import { structureCenter, structureGeometry, type GeometrySide } from '@/lib/geometry'
import { createAnatomyMaterial, type Highlight } from '@/lib/materials'
import { useAnatomyStore } from '@/store/anatomyStore'

interface Props {
  structure: Structure
  /** Hemisphere side for brain structures; body structures are single. */
  side?: GeometrySide
  clippingPlanes?: THREE.Plane[]
  /** If false, the structure won't be rendered. */
  renderVisible?: boolean
}

/** One selectable anatomical structure.

 * When the atlas has a licensed segmented asset for the structure, it is drawn
 * from that asset and the procedural geometry is never built. Otherwise the
 * structure keeps its procedural geometry. Either way every mesh carries the
 * structure id and, for imported anatomy, the source part name and FMA id.
 */
export function AnatomyStructure({ structure, side = 'single', clippingPlanes, renderVisible }: Props) {
  const asset = STRUCTURE_ASSETS[structure.id]
  const procedural = !asset && !PROCEDURAL_AGGREGATES.has(structure.id)

  const geometry = useMemo(
    () => procedural
      ? structureGeometry(
          structure,
          // The brain explorer draws one hemisphere copy per group; the body
          // explorer draws every record once, both sides included.
          side === 'right' ? 'right' : side === 'left' ? 'left' : 'single',
        )
      : null,
    [structure, side, procedural],
  )

  const layerVisible = useAnatomyStore((state) => state.layers.visible[structure.system] ?? true)
  const opacity = useAnatomyStore((state) => state.layers.opacity[structure.system] ?? 1)
  const isolateId = useAnatomyStore((state) => state.isolateId)
  const selected = useAnatomyStore((state) => state.selectedId === structure.id)
  const hovered = useAnatomyStore((state) => state.hoveredId === structure.id)
  const showLabels = useAnatomyStore((state) => state.showLabels)
  const modelUrl = useAnatomyStore((state) => state.models[structure.id])

  const center = useMemo(() => {
    if (asset) {
      const { min, max } = asset.bounds
      const x = (min[0] + max[0]) / 2
      const y = (min[1] + max[1]) / 2
      const z = (min[2] + max[2]) / 2
      // Paired assets already contain both sides; nudge each copy's label
      // toward its own hemisphere so the two labels do not overlap.
      if (structure.mirrored) {
        const offset = (max[0] - min[0]) / 4
        return (side === 'right'
          ? [x + offset, y, z]
          : [x - offset, y, z]) as [number, number, number]
      }
      return [x, y, z] as [number, number, number]
    }
    const [x, y, z] = structureCenter(structure)
    // The right-hand copy is mirrored, so its label must be mirrored too.
    return structure.mirrored && side === 'right'
      ? ([-x, y, z] as [number, number, number])
      : ([x, y, z] as [number, number, number])
  }, [structure, side, asset])

  const isolateVisible =
    !isolateId || isolateId === structure.id || structure.parentId === isolateId
  // An imported joint (a costal cartilage) has its own surface and is always
  // drawn. A joint without one would be a sphere standing in for a capsule the
  // dataset does not contain, so its marker appears only while that joint is
  // being inspected rather than sitting in the body as a ball.
  const jointMarker = structure.category === 'joint' && !asset
  const markerVisible = !jointMarker || selected || hovered || isolateId === structure.id
  const visible = layerVisible && isolateVisible && renderVisible !== false && markerVisible

  // Procedural records use the same anatomical palette and highlight as the
  // imported assets, instead of a raw material in the legend colour. That is
  // what keeps a membrane a faint anatomical veil rather than a saturated
  // sphere in the system colour.
  // A lofted muscle surface carries its own UVs, so it can show the fibre
  // pattern; an imported asset may have none, in which case the material is
  // drawn without a normal map rather than sampling a map at an undefined UV.
  const uv = Boolean(geometry?.getAttribute('uv'))
  const material = useMemo(() => {
    const highlight: Highlight = selected ? 'select' : hovered ? 'hover' : 'none'
    return createAnatomyMaterial({
      category: structure.category,
      system: structure.system,
      highlight,
      opacity,
      clippingPlanes,
      fiber: uv,
    })
  }, [structure.category, structure.system, selected, hovered, opacity, clippingPlanes, uv])

  const animation = useAnatomyStore((state) => state.animation)
  const animationPlaying = useAnatomyStore((s) => s.animationPlaying)
  const ref = useRef<THREE.Group>(null)

  useFrame(() => {
    const node = ref.current
    if (!node || !visible) return
    const speed = animation.speed
    if (animationPlaying === 'heart' && structure.id === 'heart') {
      const time = performance.now() / 1000 * speed
      const oscillation = Math.sin(time * 2 * Math.PI * 1.2) * 0.15
      node.scale.setScalar(1 + oscillation)
    }
    if (animationPlaying === 'lungs' && structure.id === 'lungs') {
      const time = performance.now() / 1000 * speed
      const phase = (time * Math.PI) % (2 * Math.PI)
      const breathe = Math.abs(Math.sin(phase)) * 0.25
      node.scale.setScalar(1 + breathe)
    }
  })

  useEffect(() => () => material.dispose(), [material])

  // Every hook above runs for every record, so a group record that has neither
  // an imported asset nor its own geometry cannot change the hook count when it
  // gains one (an inline guard here would break the Rules of Hooks).
  if (!asset && !geometry) return null

  return (
    <group visible={visible}>
      {modelUrl ? (
        <Suspense fallback={null}>
          <ModelOverride
            structure={structure}
            url={modelUrl}
            mirrored={structure.mirrored && side === 'right'}
          />
        </Suspense>
      ) : asset ? (
        // Visibility-based loading: a hidden system unmounts its assets instead
        // of keeping the whole library resident.
        visible ? (
          <Suspense fallback={null}>
            <AnatomicalModel
              structure={structure}
              url={asset.url}
              side={structure.mirrored ? (side === 'right' ? 'right' : 'left') : 'single'}
              clippingPlanes={clippingPlanes}
            />
          </Suspense>
        ) : null
      ) : (
        <mesh
          geometry={geometry!}
          material={material}
          userData={{ structureId: structure.id, pickable: true, view: structure.view }}
        />
      )}
      {/* Fixed screen size: with distanceFactor the label scaled with the
          camera, so focusing a small muscle blew the caption up to fill the
          viewport. It stays legible at every zoom instead. */}
      {showLabels && (selected || hovered) && (
        <Html position={center} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none translate-y-[-14px] max-w-[220px] border border-line/80 bg-deep/90 px-2 py-1 text-[11px] leading-tight shadow-lg backdrop-blur-sm">
            <div className="font-medium text-ink">{structure.name}</div>
            {structure.latin && (
              <div className="text-[10px] italic text-muted">{structure.latin}</div>
            )}
          </div>
        </Html>
      )}
    </group>
  )
}