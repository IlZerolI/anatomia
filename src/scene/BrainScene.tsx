import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { OrbitControls } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { BRAIN_STRUCTURES } from '@/data'
import { BRAIN_CENTER } from '@/lib/geometry'
import { useAnatomyStore } from '@/store/anatomyStore'
import { AnatomyStructure } from './AnatomyStructure'
import { CameraRig } from './CameraRig'
import { Lights } from './Lights'
import { Picker } from './Picker'

function useClippingPlanes(): THREE.Plane[] | undefined {
  const section = useAnatomyStore((state) => state.section)
  return useMemo(() => {
    if (!section.enabled) return undefined
    const base: Record<string, [number, number, number]> = {
      sagittal: [-1, 0, 0],
      coronal: [0, 0, -1],
      axial: [0, -1, 0],
    }
    const sign = section.flipped ? -1 : 1
    const normal = new THREE.Vector3(...base[section.axis]).multiplyScalar(sign)
    // THREE clips points where dot(normal, p) + constant < 0, so with this
    // normal the plane keeps the half whose coordinate is below the offset.
    return [new THREE.Plane(normal, section.offset * sign)]
  }, [section])
}

/**
 * A restrained outline that marks the cutting plane. The brain stays the focus:
 * the plane is a hairline frame with a very faint fill, never a platform, and
 * it is absent entirely while the section is off.
 */
function SectionGuide({ planes }: { planes: THREE.Plane[] | undefined }) {
  const section = useAnatomyStore((state) => state.section)
  // A hairline frame slightly larger than the brain, centred on the brain
  // itself, so the cutting plane visibly intersects the anatomy.
  const geometry = useMemo(() => new THREE.PlaneGeometry(0.24, 0.2), [])
  const edges = useMemo(() => new THREE.EdgesGeometry(geometry), [geometry])
  if (!planes || planes.length === 0) return null
  const rotation: [number, number, number] =
    section.axis === 'sagittal'
      ? [0, Math.PI / 2, 0]
      : section.axis === 'coronal'
        ? [0, 0, 0]
        : [-Math.PI / 2, 0, 0]
  const offset = section.offset * (section.flipped ? -1 : 1)
  const position: [number, number, number] =
    section.axis === 'sagittal'
      ? [offset, BRAIN_CENTER[1], BRAIN_CENTER[2]]
      : section.axis === 'coronal'
        ? [BRAIN_CENTER[0], BRAIN_CENTER[1], offset]
        : [BRAIN_CENTER[0], offset, BRAIN_CENTER[2]]

  return (
    <group rotation={rotation} position={position}>
      <mesh geometry={geometry}>
        <meshBasicMaterial
          color="#54c8e8"
          transparent
          opacity={0.028}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#54c8e8" transparent opacity={0.22} depthWrite={false} />
      </lineSegments>
    </group>
  )
}

/**
 * The dedicated brain explorer.
 *
 * Paired structures are authored once on the left and drawn twice, each copy
 * inside its hemisphere group, so the separation control moves the anatomy the
 * user is looking at rather than a decorative shell. Midline structures
 * (corpus callosum, brainstem, ventricles, cerebellum, white matter) stay put.
 */
export function BrainScene() {
  const split = useAnatomyStore((state) => state.hemisphereSplit)
  const planes = useClippingPlanes()
  const gl = useThree((state) => state.gl)

  useEffect(() => {
    gl.localClippingEnabled = true
  }, [gl])

  const paired = BRAIN_STRUCTURES.filter((structure) => structure.mirrored)
  const midline = BRAIN_STRUCTURES.filter((structure) => !structure.mirrored)

  return (
    <>
      <color attach="background" args={['#080b10']} />
      <fog attach="fog" args={['#080b10', 2.4, 5.6]} />
      <Lights accent="#9879f5" brain />
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.075}
        rotateSpeed={0.6}
        panSpeed={0.65}
        zoomSpeed={0.7}
        minPolarAngle={0.1}
        maxPolarAngle={Math.PI - 0.1}
      />
      <CameraRig
        defaultPosition={[0.62, BRAIN_CENTER[1] + 0.07, BRAIN_CENTER[2] + 0.26]}
        defaultTarget={BRAIN_CENTER}
        minDistance={0.16}
        maxDistance={1.4}
        brain
      />
      <SectionGuide planes={planes} />
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.8}
          intensity={0.12}
          radius={0.5}
          mipmapBlur
        />
        <Vignette
          offset={0.1}
          darkness={0.45}
        />
      </EffectComposer>

      <group position={[split, 0, 0]}>
        {paired.map((structure) => (
          <AnatomyStructure
            key={`${structure.id}-left`}
            structure={structure}
            side="left"
            clippingPlanes={planes}
          />
        ))}
      </group>
      <group position={[-split, 0, 0]}>
        {paired.map((structure) => (
          <AnatomyStructure
            key={`${structure.id}-right`}
            structure={structure}
            side="right"
            clippingPlanes={planes}
          />
        ))}
      </group>
      <group>
        {midline.map((structure) => (
          <AnatomyStructure
            key={structure.id}
            structure={structure}
            side="single"
            clippingPlanes={planes}
          />
        ))}
      </group>
      <Picker />
    </>
  )
}
