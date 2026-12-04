import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { useGLTF } from '@react-three/drei'
import type { Structure } from '@/types/anatomy'
import { SYSTEM_BY_ID } from '@/data/systems'
import { useAnatomyStore } from '@/store/anatomyStore'
import { createAnatomyMaterial, type Highlight } from '@/lib/materials'

interface Props {
  structure: Structure
  url: string
  side?: 'left' | 'right' | 'single'
  clippingPlanes?: THREE.Plane[]
}

/**
 * A structure rendered from its licensed segmented asset (BodyParts3D).
 *
 * Every source part stays its own mesh with its own geometry, so a ray hit maps
 * to the exact part (a single rib, a heart chamber, a gyrus) as well as to the
 * structure record. Geometry is shared with the cached asset and never mutated;
 * only our own material is created and disposed here.
 */
export function AnatomicalModel({ structure, url, side = 'single', clippingPlanes }: Props) {
  const assetUrl = `${import.meta.env.BASE_URL}${url.replace(/^\/+/, '')}`
  const gltf = useGLTF(assetUrl)
  const opacity = useAnatomyStore((state) => state.layers.opacity[structure.system])
  const isolateId = useAnatomyStore((state) => state.isolateId)
  const selected = useAnatomyStore((state) => state.selectedId === structure.id)
  const hovered = useAnatomyStore((state) => state.hoveredId === structure.id)

  const system = SYSTEM_BY_ID.get(structure.system)
  const baseColor = system?.color ?? '#54c8e8'
  const isolated = Boolean(isolateId) && isolateId !== structure.id

  const material = useMemo(() => {
    const highlight: Highlight = selected ? 'select' : hovered ? 'hover' : 'none'
    return createAnatomyMaterial({
      category: structure.category,
      system: structure.system,
      highlight,
      opacity: isolated ? Math.min(opacity, 0.12) : opacity,
      clippingPlanes,
    })
  }, [baseColor, structure.category, structure.system, opacity, isolated, selected, hovered, clippingPlanes])

  const object = useMemo(() => {
    const group = new THREE.Group()
    gltf.scene.updateMatrixWorld(true)

    gltf.scene.traverse((child) => {
      const mesh = child as THREE.Mesh
      if (!mesh.isMesh) return
      const data = mesh.userData as { side?: string; part?: string; fma?: string }
      // Paired brain records are drawn once per hemisphere group; each copy
      // keeps only the source parts that belong to that hemisphere.
      if (side !== 'single' && data.side && data.side !== 'midline' && data.side !== side) return

      const clone = new THREE.Mesh(mesh.geometry)
      clone.matrixAutoUpdate = false
      clone.matrix.copy(mesh.matrixWorld)
      clone.userData = {
        structureId: structure.id,
        pickable: true,
        view: structure.view,
        part: data.part ?? mesh.name,
        fma: data.fma ?? '',
      }
      group.add(clone)
    })

    return group
  }, [gltf, structure.id, structure.view, side])

  useEffect(() => {
    object.traverse((child) => {
      const mesh = child as THREE.Mesh
      if (mesh.isMesh) mesh.material = material
    })
  }, [object, material])

  useEffect(() => () => material.dispose(), [material])

  return <primitive object={object} />
}
