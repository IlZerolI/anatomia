import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { ContactShadows, OrbitControls, useGLTF } from '@react-three/drei'
import { BODY_STRUCTURES, structureInSex } from '@/data'
import { type SystemId } from '@/types/anatomy'
import { type VisualizationMode } from '@/store/anatomyStore'
import { BODY_ENVELOPE } from '@/data/assets'
import { useAnatomyStore } from '@/store/anatomyStore'
import { AnatomyStructure } from './AnatomyStructure'
import { CameraRig } from './CameraRig'
import { Lights } from './Lights'
import { Picker } from './Picker'
import { ReferenceFloor } from './ReferenceFloor'
import { StudioEnvironment, StudioPostprocessing } from './Studio'

function SkinLayer() {
  const visible = useAnatomyStore((state) => state.skinVisible)
  if (!BODY_ENVELOPE || !visible) return null
  return <SkinSurface url={BODY_ENVELOPE.url} />
}

function SkinSurface({ url }: { url: string }) {
  const assetUrl = `${import.meta.env.BASE_URL}${url.replace(/^\/+/, '')}`
  const gltf = useGLTF(assetUrl)
  const material = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: '#b6c9d4',
      transparent: true,
      opacity: 0.13,
      roughness: 0.4,
      metalness: 0.02,
      depthWrite: false,
      side: THREE.DoubleSide,
      clearcoat: 0.3,
      clearcoatRoughness: 0.55,
    }),
    [],
  )

  const object = useMemo(() => gltf.scene.clone(true), [gltf])
  useEffect(() => {
    object.traverse((child) => {
      const mesh = child as THREE.Mesh
      if (mesh.isMesh) {
        mesh.material = material
        mesh.userData = { pickable: false }
      }
    })
  }, [object, material])
  useEffect(() => () => material.dispose(), [material])
  return <primitive object={object} />
}

/** The full-body explorer. Every structure in the body dataset is its own mesh,
 * so selection maps to an anatomical record rather than to a single body shell.
 */
export function BodyScene() {
  const visualize = useAnatomyStore((state) => state.visualizationMode)
  const explore = useAnatomyStore((state) => state.explore)
  // Both configurations draw this one body — the same skin, skeleton, muscles
  // and organs. Only the reproductive records are marked by sex, so switching
  // swaps the pelvic organs and nothing else.
  const sex = useAnatomyStore((state) => state.sex)

  return (
    <>
      <color attach="background" args={['#080b10']} />
      <fog attach="fog" args={['#080b10', 2.6, 6.4]} />
      <StudioEnvironment />
      <StudioPostprocessing />
      <Lights />
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.075}
        rotateSpeed={0.65}
        panSpeed={0.7}
        zoomSpeed={0.75}
        minPolarAngle={0.12}
        maxPolarAngle={Math.PI - 0.12}
      />
      <CameraRig
        defaultPosition={[0.5, 1.02, 2.32]}
        defaultTarget={[0, 0.9, 0.06]}
        minDistance={0.16}
        maxDistance={4.2}
      />
      <ContactShadows
        position={[0, -0.02, 0]}
        scale={1.6}
        opacity={0.32}
        blur={2.6}
        far={1.9}
        frames={1}
        color="#000000"
      />
      <ReferenceFloor y={-0.02} radius={0.38} />
      <SkinLayer />
      {BODY_STRUCTURES.filter((structure) => structureInSex(structure, sex)).map((structure) => {
        // Apply visualization mode filter
        let visible = true
        if (visualize !== 'complete') {
          const modeMap: Record<VisualizationMode, SystemId[]> = {
            complete: [] as SystemId[],
            skeletal: ['skeletal'],
            muscular: ['muscular'],
            // 'organs' mode shows structures from the digestive, respiratory, urinary and endocrine systems
            organs: ['digestive', 'respiratory', 'urinary', 'endocrine'],
            nervous: ['nervous'],
            cardiovascular: ['cardiovascular'],
            respiratory: ['respiratory'],
            digestive: ['digestive'],
            reproductive: ['reproductive'],
          }
          const allowedSystems = modeMap[visualize]
          if (allowedSystems) {
            visible = allowedSystems.includes(structure.system)
          } else {
            visible = false
          }
        }

        // Apply explore mode filter
        if (explore !== 'complete' && visible) {
          const exploreMap: Record<VisualizationMode, SystemId[]> = {
            complete: [] as SystemId[],
            skeletal: ['skeletal'],
            muscular: ['muscular'],
            // 'organs' mode shows structures from the digestive, respiratory, urinary and endocrine systems
            organs: ['digestive', 'respiratory', 'urinary', 'endocrine'],
            nervous: ['nervous'],
            cardiovascular: ['cardiovascular'],
            respiratory: ['respiratory'],
            digestive: ['digestive'],
            reproductive: ['reproductive'],
          }
          const allowedSystems = exploreMap[explore]
          if (allowedSystems) {
            visible = allowedSystems.includes(structure.system)
          }
        }

        return <AnatomyStructure key={structure.id} structure={structure} renderVisible={visible} />
      })}
      <Picker />
    </>
  )
}