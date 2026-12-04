import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { useAnatomyStore } from '@/store/anatomyStore'
import { structureBounds } from '@/lib/geometry'
import { findStructure } from '@/data'
import { assetFor } from '@/data/assets'

interface PresetPosition {
  position: [number, number, number]
  target: [number, number, number]
}

/**
 * Orthographic preset positions for body and brain explorers.
 * Positions are expressed in body space (metres) with Y-up.
 */
const presetPositions: Record<string, PresetPosition> = {
  // Body presets
  anterior: {
    position: [1.8, 0, 0],
    target: [0, 0.1, 0],
  },
  posterior: {
    position: [-1.8, 0, 0],
    target: [0, 0.1, 0],
  },
  left: {
    position: [0, 0, 1.8],
    target: [0, 0.1, 0],
  },
  right: {
    position: [0, 0, -1.8],
    target: [0, 0.1, 0],
  },
  superior: {
    position: [0, 1.8, 0],
    target: [0, 0, 0],
  },
  inferior: {
    position: [0, -0.3, 0],
    target: [0, 0, 0],
  },
  // Brain presets
  anteriorBrain: {
    position: [0, -0.2, -0.5],
    target: [0, 0, 0],
  },
  posteriorBrain: {
    position: [0, -0.2, 0.5],
    target: [0, 0, 0],
  },
  leftBrain: {
    position: [0.5, -0.2, 0],
    target: [0, 0, 0],
  },
  rightBrain: {
    position: [-0.5, -0.2, 0],
    target: [0, 0, 0],
  },
  superiorBrain: {
    position: [0, 0.5, 0],
    target: [0, 0, 0],
  },
  inferiorBrain: {
    position: [0, -0.8, 0],
    target: [0, 0, 0],
  },
}

interface Props {
  defaultPosition: [number, number, number]
  defaultTarget: [number, number, number]
  minDistance: number
  maxDistance: number
  brain?: boolean
}

interface OrbitLike {
  target: THREE.Vector3
  update: () => void
  minDistance: number
  maxDistance: number
}

interface Transition {
  fromCamera: THREE.Vector3
  fromTarget: THREE.Vector3
  camera: THREE.Vector3
  target: THREE.Vector3
  elapsed: number
  duration: number
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/**
 * Camera behaviour: OrbitControls gives the user direct control, while focus and
 * reset requests are animated here. Focusing frames the structure's bounding
 * sphere, keeping the current viewing direction so the user does not lose their
 * orientation.
 */
export function CameraRig({ defaultPosition, defaultTarget, minDistance, maxDistance, brain }: Props) {
  const controls = useThree((state) => state.controls) as unknown as OrbitLike | null
  const camera = useThree((state) => state.camera)
  const focus = useAnatomyStore((state) => state.focus)
  const resetNonce = useAnatomyStore((state) => state.cameraResetNonce)
  const poseKey = brain ? 'brain' : 'body'
  const savedPose = useAnatomyStore((state) => state.cameraPoses[poseKey])
  const setCameraPose = useAnatomyStore((state) => state.setCameraPose)
  const requestCameraPreset = useAnatomyStore((state) => state.requestCameraPreset)

  const transition = useRef<Transition | null>(null)
  const initialNonce = useRef(resetNonce)

  const defaults = useMemo(
    () => ({
      position: new THREE.Vector3(...defaultPosition),
      target: new THREE.Vector3(...defaultTarget),
    }),
    [defaultPosition, defaultTarget],
  )

  useEffect(() => {
    if (!controls) return
    controls.minDistance = minDistance
    controls.maxDistance = maxDistance
  }, [controls, minDistance, maxDistance])

  // Switching sex or explorer hands the orbit pose to the next rig, so the
  // user keeps their angle. A reset request still animates back to the default.
  useEffect(() => {
    if (!controls) return
    if (savedPose) {
      camera.position.set(...savedPose.position)
      controls.target.set(...savedPose.target)
      controls.update()
    } else {
      // A fresh explorer has no saved pose yet; start framed on the body rather
      // than on OrbitControls' default origin at the floor.
      camera.position.copy(defaults.position)
      controls.target.copy(defaults.target)
      controls.update()
    }
    return () => {
      setCameraPose(poseKey, {
        position: camera.position.toArray() as [number, number, number],
        target: controls.target.toArray() as [number, number, number],
      })
    }
    // Mount only: the saved pose is read once, then the user owns the camera.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [controls])

  useEffect(() => {
    if (!controls) return
    if (resetNonce === initialNonce.current) return
    transition.current = {
      fromCamera: camera.position.clone(),
      fromTarget: controls.target.clone(),
      camera: defaults.position.clone(),
      target: defaults.target.clone(),
      elapsed: 0,
      duration: 0.75,
    }
    // A reset is also the new saved pose, so leaving the explorer later does
    // not restore the view the user just dismissed.
    setCameraPose(poseKey, {
      position: defaults.position.toArray() as [number, number, number],
      target: defaults.target.toArray() as [number, number, number],
    })
  }, [controls, resetNonce, defaults, camera, poseKey, setCameraPose])

  useEffect(() => {
    if (!focus || !controls) return
    if (focus.type !== 'focus') return
    const structure = findStructure(focus.id, focus.view)
    if (!structure) return

    const asset = assetFor(structure.id)
    const { center, radius } = asset
      ? {
          center: [
            (asset.bounds.min[0] + asset.bounds.max[0]) / 2,
            (asset.bounds.min[1] + asset.bounds.max[1]) / 2,
            (asset.bounds.min[2] + asset.bounds.max[2]) / 2,
          ] as [number, number, number],
          radius:
            Math.hypot(
              asset.bounds.max[0] - asset.bounds.min[0],
              asset.bounds.max[1] - asset.bounds.min[1],
              asset.bounds.max[2] - asset.bounds.min[2],
            ) / 2,
        }
      : structureBounds(structure)
    const target = new THREE.Vector3(center[0], center[1], center[2])
    // A paired brain structure is drawn twice; frame the midline between copies.
    if (brain && structure.mirrored) target.x = 0

    const direction = camera.position.clone().sub(controls.target)
    if (direction.lengthSq() < 1e-5) direction.set(0.55, 0.28, 1)
    direction.normalize()

    const distance = Math.max(brain ? 0.16 : 0.3, radius * (brain ? 7 : 6.2))
    const cameraPosition = target.clone().add(direction.multiplyScalar(distance))

    transition.current = {
      fromCamera: camera.position.clone(),
      fromTarget: controls.target.clone(),
      camera: cameraPosition,
      target,
      elapsed: 0,
      duration: 0.8,
    }
  }, [focus, controls, camera, brain])

  useEffect(() => {
    if (!focus || !controls) return
    if (focus.type !== 'focus') return
    const structure = findStructure(focus.id, focus.view)
    if (!structure) return

    const asset = assetFor(structure.id)
    const { center, radius } = asset
      ? {
          center: [
            (asset.bounds.min[0] + asset.bounds.max[0]) / 2,
            (asset.bounds.min[1] + asset.bounds.max[1]) / 2,
            (asset.bounds.min[2] + asset.bounds.max[2]) / 2,
          ] as [number, number, number],
          radius:
            Math.hypot(
              asset.bounds.max[0] - asset.bounds.min[0],
              asset.bounds.max[1] - asset.bounds.min[1],
              asset.bounds.max[2] - asset.bounds.min[2],
            ) / 2,
        }
      : structureBounds(structure)
    const target = new THREE.Vector3(center[0], center[1], center[2])
    // A paired brain structure is drawn twice; frame the midline between copies.
    if (brain && structure.mirrored) target.x = 0

    const direction = camera.position.clone().sub(controls.target)
    if (direction.lengthSq() < 1e-5) direction.set(0.55, 0.28, 1)
    direction.normalize()

    const distance = Math.max(brain ? 0.16 : 0.3, radius * (brain ? 7 : 6.2))
    const cameraPosition = target.clone().add(direction.multiplyScalar(distance))

    transition.current = {
      fromCamera: camera.position.clone(),
      fromTarget: controls.target.clone(),
      camera: cameraPosition,
      target,
      elapsed: 0,
      duration: 0.8,
    }
  }, [focus, controls, camera, brain])

  useEffect(() => {
    // Camera preset is requested via the store action; the rig animates to it.
    // The preset position is determined by the presetPositions lookup in the UI.
    // This effect watches for changes to the preset request nonce from the store.
    const presetNonce = useAnatomyStore.getState().cameraRequest?.nonce
    if (!presetNonce) return

    const preset = presetPositions['anterior'] // default fallback
    transition.current = {
      fromCamera: camera.position.clone(),
      fromTarget: controls!.target.clone(),
      camera: new THREE.Vector3(...preset.position),
      target: new THREE.Vector3(...preset.target),
      elapsed: 0,
      duration: 1.2,
    }

    // Clear the request so we don't re-animate.
    requestCameraPreset('anterior')
  }, [requestCameraPreset])

  useFrame((_, delta) => {
    if (!controls) return
    const current = transition.current
    if (!current) return

    current.elapsed += delta
    const t = Math.min(1, current.elapsed / current.duration)
    const eased = easeInOut(t)
    camera.position.lerpVectors(current.fromCamera, current.camera, eased)
    controls!.target.lerpVectors(current.fromTarget, current.target, eased)
    controls!.update()
    if (t >= 1) {
      transition.current = null
      setCameraPose(poseKey, {
        position: camera.position.toArray() as [number, number, number],
        target: controls.target.toArray() as [number, number, number],
      })
    }
  })

  return null
}
