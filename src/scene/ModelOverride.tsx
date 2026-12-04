import { useMemo } from 'react'
import * as THREE from 'three'
import { useGLTF } from '@react-three/drei'
import type { Structure } from '@/types/anatomy'
import { structureBounds } from '@/lib/geometry'

/**
 * Renders a licensed or imported GLB/glTF model in place of a structure's
 * procedural geometry.
 *
 * The model is normalised into the structure's own bounding volume and every
 * descendant mesh is tagged with the structure id, so the picker, the isolation
 * control and the information panel continue to work on the imported asset.
 */
export function ModelOverride({
  structure,
  url,
  mirrored,
}: {
  structure: Structure
  url: string
  mirrored?: boolean
}) {
  const gltf = useGLTF(url)

  const object = useMemo(() => {
    const clone = gltf.scene.clone(true)
    clone.traverse((child) => {
      const mesh = child as THREE.Mesh
      if (mesh.isMesh) {
        mesh.userData.structureId = structure.id
        mesh.userData.pickable = true
        const material = mesh.material as THREE.Material | THREE.Material[] | undefined
        for (const entry of Array.isArray(material) ? material : material ? [material] : []) {
          entry.side = THREE.DoubleSide
          entry.needsUpdate = true
        }
      }
    })

    const box = new THREE.Box3().setFromObject(clone)
    const size = box.getSize(new THREE.Vector3())
    const extent = Math.max(size.x, size.y, size.z)
    const bounds = structureBounds(structure)
    const scale = extent > 0 ? (bounds.radius * 2) / extent : 1
    clone.scale.set(mirrored ? -scale : scale, scale, scale)

    const scaled = new THREE.Box3().setFromObject(clone)
    const center = scaled.getCenter(new THREE.Vector3())
    clone.position.set(
      bounds.center[0] - center.x,
      bounds.center[1] - center.y,
      bounds.center[2] - center.z,
    )
    return clone
  }, [gltf, structure, mirrored])

  return <primitive object={object} />
}
