import * as THREE from 'three'
import type { Part } from '@/types/anatomy'

/**
 * A translucent envelope of the body, built from a lathed torso profile plus
 * limbs and head. It is deliberately a silhouette rather than a second anatomy
 * model: it gives the viscera a body to sit in without competing with the
 * selectable structures.
 */
const parts: Part[] = [
  {
    shape: {
      kind: 'lathe',
      segments: 40,
      profile: [
        [0.055, -0.12],
        [0.13, -0.09],
        [0.158, -0.02],
        [0.155, 0.06],
        [0.133, 0.16],
        [0.125, 0.24],
        [0.142, 0.32],
        [0.162, 0.4],
        [0.155, 0.455],
        [0.135, 0.49],
        [0.095, 0.515],
        [0.055, 0.53],
        [0.05, 0.54],
      ],
    },
  },
  // Head and neck.
  { shape: { kind: 'ellipsoid', radii: [0.083, 0.108, 0.098] }, position: [0, 0.685, 0.005] },
  { shape: { kind: 'ellipsoid', radii: [0.057, 0.058, 0.06] }, position: [0, 0.618, 0.032] },
  { shape: { kind: 'cone', radiusTop: 0.05, radiusBottom: 0.06, height: 0.11 }, position: [0, 0.555, 0.008] },
  // Shoulders and arms.
  { shape: { kind: 'ellipsoid', radii: [0.055, 0.05, 0.05] }, position: [0.172, 0.478, -0.002] },
  { shape: { kind: 'ellipsoid', radii: [0.055, 0.05, 0.05] }, position: [-0.172, 0.478, -0.002] },
  { shape: { kind: 'cone', radiusTop: 0.038, radiusBottom: 0.03, height: 0.32 }, position: [0.213, 0.322, -0.001], rotation: [0, 0, -0.138] },
  { shape: { kind: 'cone', radiusTop: 0.038, radiusBottom: 0.03, height: 0.32 }, position: [-0.213, 0.322, -0.001], rotation: [0, 0, 0.138] },
  { shape: { kind: 'cone', radiusTop: 0.028, radiusBottom: 0.02, height: 0.27 }, position: [0.246, 0.02, 0.004], rotation: [0, 0, -0.03] },
  { shape: { kind: 'cone', radiusTop: 0.028, radiusBottom: 0.02, height: 0.27 }, position: [-0.246, 0.02, 0.004], rotation: [0, 0, 0.03] },
  { shape: { kind: 'ellipsoid', radii: [0.026, 0.058, 0.042] }, position: [0.25, -0.145, 0.01], rotation: [0.1, 0, -0.1] },
  { shape: { kind: 'ellipsoid', radii: [0.026, 0.058, 0.042] }, position: [-0.25, -0.145, 0.01], rotation: [0.1, 0, 0.1] },
  // Pelvis and legs.
  { shape: { kind: 'ellipsoid', radii: [0.108, 0.075, 0.088] }, position: [0, -0.045, -0.005] },
  { shape: { kind: 'cone', radiusTop: 0.062, radiusBottom: 0.05, height: 0.4 }, position: [0.098, -0.225, 0.0], rotation: [0, 0, -0.036] },
  { shape: { kind: 'cone', radiusTop: 0.062, radiusBottom: 0.05, height: 0.4 }, position: [-0.098, -0.225, 0.0], rotation: [0, 0, 0.036] },
  { shape: { kind: 'ellipsoid', radii: [0.045, 0.04, 0.045] }, position: [0.1, -0.43, 0.004] },
  { shape: { kind: 'ellipsoid', radii: [0.045, 0.04, 0.045] }, position: [-0.1, -0.43, 0.004] },
  { shape: { kind: 'cone', radiusTop: 0.042, radiusBottom: 0.024, height: 0.42 }, position: [0.1, -0.645, 0.006] },
  { shape: { kind: 'cone', radiusTop: 0.042, radiusBottom: 0.024, height: 0.42 }, position: [-0.1, -0.645, 0.006] },
  { shape: { kind: 'ellipsoid', radii: [0.045, 0.024, 0.098] }, position: [0.1, -0.872, 0.045] },
  { shape: { kind: 'ellipsoid', radii: [0.045, 0.024, 0.098] }, position: [-0.1, -0.872, 0.045] },
]

let cache: THREE.BufferGeometry | null = null

export function bodyShellGeometry(): THREE.BufferGeometry {
  if (cache) return cache

  const pieces: THREE.BufferGeometry[] = []
  for (const part of parts) {
    let geometry: THREE.BufferGeometry
    const shape = part.shape
    switch (shape.kind) {
      case 'ellipsoid': {
        geometry = new THREE.SphereGeometry(1, 26, 18)
        geometry.scale(shape.radii[0], shape.radii[1], shape.radii[2])
        break
      }
      case 'cone':
        geometry = new THREE.CylinderGeometry(
          shape.radiusTop,
          shape.radiusBottom,
          shape.height,
          20,
          1,
        )
        break
      case 'lathe':
        geometry = new THREE.LatheGeometry(
          shape.profile.map(([x, y]) => new THREE.Vector2(x, y)),
          shape.segments ?? 32,
        )
        break
      default:
        continue
    }

    const matrix = new THREE.Matrix4()
    matrix.compose(
      new THREE.Vector3(...(part.position ?? [0, 0, 0])),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(...(part.rotation ?? [0, 0, 0]))),
      new THREE.Vector3(...(part.scale ?? [1, 1, 1])),
    )
    geometry.applyMatrix4(matrix)
    pieces.push(geometry)
  }

  // Concatenate: the shell is a display-only envelope, so a simple merge of the
  // position/normal/uv attributes is enough.
  const positions: number[] = []
  const normals: number[] = []
  const uvs: number[] = []
  const indices: number[] = []
  let offset = 0
  for (const geometry of pieces) {
    const position = geometry.getAttribute('position') as THREE.BufferAttribute
    const normal = geometry.getAttribute('normal') as THREE.BufferAttribute
    const uv = geometry.getAttribute('uv') as THREE.BufferAttribute | undefined
    for (let i = 0; i < position.count; i++) {
      positions.push(position.getX(i), position.getY(i), position.getZ(i))
      normals.push(normal.getX(i), normal.getY(i), normal.getZ(i))
      uvs.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0)
    }
    const index = geometry.getIndex()
    if (index) {
      for (let i = 0; i < index.count; i++) indices.push(index.getX(i) + offset)
    } else {
      for (let i = 0; i < position.count; i++) indices.push(i + offset)
    }
    offset += position.count
  }

  const merged = new THREE.BufferGeometry()
  merged.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  merged.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3))
  merged.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  merged.setIndex(indices)
  cache = merged
  return merged
}
