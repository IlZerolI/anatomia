import * as THREE from 'three'
import type { Part, Shape, Structure, Vec3 } from '@/types/anatomy'

/**
 * Procedural geometry provider.
 *
 * Structures describe their geometry as primitives in body/brain space; this
 * module turns those descriptions into real BufferGeometry with a single merged
 * mesh per structure. Because each structure owns its geometry and an id, a
 * licensed GLB can later replace one structure's geometry without touching the
 * picker, the metadata or the UI.
 */

const geometryCache = new Map<string, THREE.BufferGeometry>()

const vec = (v: Vec3) => new THREE.Vector3(v[0], v[1], v[2])

function primitive(shape: Shape): THREE.BufferGeometry {
  switch (shape.kind) {
    case 'sphere':
      return new THREE.SphereGeometry(shape.radius, shape.segments ?? 24, (shape.segments ?? 24) / 2)
    case 'ellipsoid': {
      const [rx, ry, rz] = shape.radii
      const segments = shape.segments ?? 24
      const geometry = new THREE.SphereGeometry(1, segments, segments * 0.6)
      geometry.scale(rx, ry, rz)
      return geometry
    }
    case 'capsule':
      return new THREE.CapsuleGeometry(shape.radius, shape.length, 6, 14)
    case 'cone':
      return new THREE.CylinderGeometry(shape.radiusTop, shape.radiusBottom, shape.height, 20, 1)
    case 'tube': {
      const curve = new THREE.CatmullRomCurve3(
        shape.points.map(vec),
        shape.closed ?? false,
        'centripetal',
      )
      return new THREE.TubeGeometry(
        curve,
        shape.tubularSegments ?? 48,
        shape.radius,
        10,
        shape.closed ?? false,
      )
    }
    case 'arc':
      return new THREE.TorusGeometry(shape.radius, shape.thickness, 8, 40, shape.arc)
    case 'box':
      return new THREE.BoxGeometry(shape.size[0], shape.size[1], shape.size[2], 1, 1, 1)
    case 'lathe':
      return new THREE.LatheGeometry(
        shape.profile.map(([x, y]) => new THREE.Vector2(x, y)),
        shape.segments ?? 24,
      )
    case 'patch':
      return patch(shape)
    case 'sweep':
      return sweep(shape)
    default: {
      const exhaustive: never = shape
      throw new Error(`Unsupported primitive ${JSON.stringify(exhaustive)}`)
    }
  }
}

/**
 * A solid swept along a smooth path with a varying elliptical cross-section.
 *
 * The path is resampled through a centripetal Catmull–Rom curve, then each ring
 * is oriented by parallel transport of the previous frame, which avoids the
 * twisting and flipping a naive Frenet frame produces where the curvature
 * changes sign. That matters for a muscle: a pectoralis sweep that rolls
 * inside-out reads as a broken mesh, not as anatomy.
 *
 * The cross-section is a superellipse `|u|^n + |v|^n = 1`. With n = 2 it is an
 * ellipse; larger n flattens it into the strap shape of a rectus abdominis or a
 * sheet-like oblique. The two semi-axes are the width and the thickness, so a
 * muscle belly can be broad and thin, which is what most of them are.
 */
function sweep(shape: Extract<Shape, { kind: 'sweep' }>): THREE.BufferGeometry {
  const rings = Math.max(6, shape.segments ?? 24)
  const radial = Math.max(6, shape.radialSegments ?? 14)
  const n = Math.max(2, shape.flat ?? 2)
  const control = shape.points.map(vec)
  if (control.length < 2) throw new Error('sweep needs at least two points')

  const curve = new THREE.CatmullRomCurve3(control, false, 'centripetal')
  curve.arcLengthDivisions = Math.max(64, rings * 4)
  // Equal arc-length sampling keeps the ring spacing even, so a long straight
  // segment does not get the same number of rings as a short curved one.
  const points = curve.getSpacedPoints(rings)

  const endScale = shape.endScale ?? 1
  const [w0, t0] = shape.radii
  const [w1, t1] = shape.radiiEnd ?? [w0 * endScale, t0 * endScale]
  const profile = shape.profile
  // The profile is sampled per ring and multiplied into the interpolated
  // section, so a belly can swell and taper smoothly in a single mesh instead
  // of being two tapered halves meeting at a visible ring.
  const profileScale = (s: number) => {
    if (!profile || profile.length < 2) return 1
    const x = Math.min(1, Math.max(0, s)) * (profile.length - 1)
    const index = Math.min(profile.length - 2, Math.floor(x))
    const local = x - index
    return profile[index] + (profile[index + 1] - profile[index]) * local
  }

  const positions: number[] = []
  const uvs: number[] = []
  const indices: number[] = []

  // Parallel transport frame.
  let normal = new THREE.Vector3(0, 1, 0)
  const tangent = new THREE.Vector3()
  const binormal = new THREE.Vector3()
  const rings_: THREE.Vector3[][] = []

  for (let i = 0; i <= rings; i++) {
    const a = points[Math.max(0, i - 1)]
    const b = points[Math.min(points.length - 1, i + 1)]
    tangent.subVectors(b, a)
    if (tangent.lengthSq() < 1e-12) tangent.set(0, 1, 0)
    tangent.normalize()
    // Project the previous normal onto the plane perpendicular to the tangent.
    normal.addScaledVector(tangent, -normal.dot(tangent))
    if (normal.lengthSq() < 1e-8) {
      normal.set(0, 1, 0).addScaledVector(tangent, -tangent.y)
      if (normal.lengthSq() < 1e-8) normal.set(1, 0, 0)
    }
    normal.normalize()
    binormal.crossVectors(tangent, normal).normalize()

    const s = i / rings
    const swell = profileScale(s)
    const halfWidth = (w0 + (w1 - w0) * s) * swell
    const halfThick = (t0 + (t1 - t0) * s) * swell
    const twist = (shape.twist ?? 0) * s
    const cos = Math.cos(twist)
    const sin = Math.sin(twist)

    const ring: THREE.Vector3[] = []
    for (let j = 0; j < radial; j++) {
      const theta = (j / radial) * Math.PI * 2
      const c = Math.cos(theta)
      const si = Math.sin(theta)
      // Superellipse radius in (u, v): the exponent converts the unit circle
      // into a rounded rectangle without changing the axis intercepts.
      const denom = Math.pow(Math.pow(Math.abs(c), n) + Math.pow(Math.abs(si), n), 1 / n)
      const u = c / denom
      const v = si / denom
      // Rotate the section by the twist, then map to width/thickness axes.
      const x = (u * halfWidth) * cos - (v * halfThick) * sin
      const y = (u * halfWidth) * sin + (v * halfThick) * cos
      const p = points[i]
        .clone()
        .addScaledVector(normal, x)
        .addScaledVector(binormal, y)
      ring.push(p)
      positions.push(p.x, p.y, p.z)
      uvs.push(j / radial, i / rings)
    }
    rings_.push(ring)
  }

  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * radial + j
      const b = i * radial + ((j + 1) % radial)
      const c = (i + 1) * radial + j
      const d = (i + 1) * radial + ((j + 1) % radial)
      indices.push(a, c, b, b, c, d)
    }
  }

  if (shape.capped !== false) {
    // Fan the first and last rings to their centroids; a cap that is slightly
    // domed (offset along the tangent) reads as a tendon end rather than a cut.
    const cap = (ringIndex: number, flip: boolean, offset: number) => {
      const ring = rings_[ringIndex]
      const centroid = new THREE.Vector3()
      for (const p of ring) centroid.add(p)
      centroid.multiplyScalar(1 / ring.length)
      const t =
        ringIndex === 0
          ? centroid.clone().sub(points[1]).normalize()
          : centroid.clone().sub(points[points.length - 2]).normalize()
      centroid.addScaledVector(t, offset)
      const centerIndex = positions.length / 3
      positions.push(centroid.x, centroid.y, centroid.z)
      uvs.push(0.5, ringIndex === 0 ? 0 : 1)
      for (let j = 0; j < radial; j++) {
        const a = ringIndex * radial + j
        const b = ringIndex * radial + ((j + 1) % radial)
        if (flip) indices.push(centerIndex, b, a)
        else indices.push(centerIndex, a, b)
      }
    }
    const mean = (w0 + w1 + t0 + t1) / 4
    const dome = Math.min(0.35, mean * 0.45)
    cap(0, true, dome)
    cap(rings, false, dome)
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

/**
 * A solid shell patch of an ellipsoid, defined by azimuth (longitude) and polar
 * (latitude) ranges. Used for the cortical lobes and the meninges, where a whole
 * ellipsoid would either overlap a neighbour or hide what lies beneath.
 */
function patch(shape: Extract<Shape, { kind: 'patch' }>): THREE.BufferGeometry {
  const segments = shape.segments ?? 30
  const latSegments = Math.max(8, Math.round(segments * 0.7))
  const thickness = shape.thickness ?? 0.02
  const [rx, ry, rz] = shape.radii
  const inner = [
    Math.max(0.01, rx - thickness),
    Math.max(0.01, ry - thickness),
    Math.max(0.01, rz - thickness),
  ] as Vec3
  const [lonStart, lonEnd] = shape.lonRange
  const [latStart, latEnd] = shape.latRange

  const surface = (radii: Vec3, lonT: number, latT: number): [number, number, number] => {
    const theta = lonStart + (lonEnd - lonStart) * lonT
    const phi = latStart + (latEnd - latStart) * latT
    return [
      radii[0] * Math.sin(phi) * Math.cos(theta),
      radii[1] * Math.cos(phi),
      radii[2] * Math.sin(phi) * Math.sin(theta),
    ]
  }

  const positions: number[] = []
  const uvs: number[] = []
  const indices: number[] = []

  const layers: { radii: Vec3; flip: boolean }[] = [
    { radii: shape.radii, flip: false },
    { radii: inner, flip: true },
  ]

  const layerSize = (segments + 1) * (latSegments + 1)

  for (const layer of layers) {
    const base = positions.length / 3
    for (let j = 0; j <= latSegments; j++) {
      for (let i = 0; i <= segments; i++) {
        const [x, y, z] = surface(layer.radii, i / segments, j / latSegments)
        positions.push(x, y, z)
        uvs.push(i / segments, j / latSegments)
      }
    }
    for (let j = 0; j < latSegments; j++) {
      for (let i = 0; i < segments; i++) {
        const a = base + j * (segments + 1) + i
        const b = a + 1
        const c = a + segments + 1
        const d = c + 1
        if (layer.flip) indices.push(a, b, c, b, d, c)
        else indices.push(a, c, b, b, c, d)
      }
    }
  }

  // Rim strips close the shell along its four boundaries.
  const rim = (
    outerStart: number,
    innerStart: number,
    count: number,
    outerStep: number,
    innerStep: number,
  ) => {
    for (let i = 0; i < count; i++) {
      const o0 = outerStart + i * outerStep
      const o1 = outerStart + (i + 1) * outerStep
      const n0 = innerStart + i * innerStep
      const n1 = innerStart + (i + 1) * innerStep
      indices.push(o0, n0, o1, o1, n0, n1)
    }
  }

  const outerBase = 0
  const innerBase = layerSize
  const outerRow = segments + 1

  rim(outerBase, innerBase, segments, 1, 1) // latStart edge
  rim(outerBase + latSegments * outerRow, innerBase + latSegments * outerRow, segments, 1, 1) // latEnd
  rim(outerBase, innerBase, latSegments, outerRow, outerRow) // lonStart
  rim(
    outerBase + segments,
    innerBase + segments,
    latSegments,
    outerRow,
    outerRow,
  ) // lonEnd

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

function transform(geometry: THREE.BufferGeometry, part: Part): THREE.BufferGeometry {
  const matrix = new THREE.Matrix4()
  const quaternion = new THREE.Quaternion().setFromEuler(
    new THREE.Euler(...(part.rotation ?? [0, 0, 0])),
  )
  matrix.compose(
    new THREE.Vector3(...(part.position ?? [0, 0, 0])),
    quaternion,
    new THREE.Vector3(...(part.scale ?? [1, 1, 1])),
  )
  geometry.applyMatrix4(matrix)
  return geometry
}

/** X-mirror a geometry, reversing its winding so lighting stays correct. */
function mirror(geometry: THREE.BufferGeometry): THREE.BufferGeometry {
  const mirrored = geometry.clone()
  const position = mirrored.getAttribute('position') as THREE.BufferAttribute
  for (let i = 0; i < position.count; i++) position.setX(i, -position.getX(i))
  position.needsUpdate = true

  const index = mirrored.getIndex()
  if (index) {
    const array = index.array as Uint16Array | Uint32Array
    for (let i = 0; i < array.length; i += 3) {
      const swap = array[i]
      array[i] = array[i + 2]
      array[i + 2] = swap
    }
    index.needsUpdate = true
  }
  mirrored.computeVertexNormals()
  return mirrored
}

function merge(geometries: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const positions: number[] = []
  const normals: number[] = []
  const uvs: number[] = []
  const indices: number[] = []
  let vertexOffset = 0

  for (const geometry of geometries) {
    const indexed = geometry.getIndex()
    const position = geometry.getAttribute('position') as THREE.BufferAttribute
    const normal = geometry.getAttribute('normal') as THREE.BufferAttribute | undefined
    const uv = geometry.getAttribute('uv') as THREE.BufferAttribute | undefined

    for (let i = 0; i < position.count; i++) {
      positions.push(position.getX(i), position.getY(i), position.getZ(i))
      normals.push(
        normal ? normal.getX(i) : 0,
        normal ? normal.getY(i) : 1,
        normal ? normal.getZ(i) : 0,
      )
      uvs.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0)
    }

    if (indexed) {
      for (let i = 0; i < indexed.count; i++) indices.push(indexed.getX(i) + vertexOffset)
    } else {
      for (let i = 0; i < position.count; i++) indices.push(i + vertexOffset)
    }
    vertexOffset += position.count
  }

  const merged = new THREE.BufferGeometry()
  merged.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  merged.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3))
  merged.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  merged.setIndex(indices)
  return merged
}

export type GeometrySide = 'single' | 'left' | 'right'

/**
 * Body-space correction for the procedural records.
 *
 * The procedural parts (muscles, joints, nerves, glands, pelvic organs) are
 * authored around the pelvis, with y = 0 at the pelvic girdle. The segmented
 * BodyParts3D assets are floor-referenced, with y = 0 under the feet. Matching
 * the 45 records that have both a procedural part and a segmented asset gives a
 * median offset of +0.87 m in y and +0.092 m in z (toward anterior). This is
 * one authoring-frame correction, not a per-object nudge: it applies to every
 * procedural body record, and assets are never shifted.
 */
export const PROCEDURAL_OFFSET: Vec3 = [0, 0.87, 0.092]

/**
 * Brain space -> body space.
 *
 * The brain records are authored in their own space: 1 unit = 100 mm, origin
 * at the centre of the brain. The imported segmented head assets are in body
 * space (metres, feet at y = 0), so without this conversion the procedural
 * brain records are drawn ten times too large and a metre and a half too low —
 * the meninges become a 1.8 m sphere at the feet instead of a sheath around
 * the brain. The conversion is applied once, here, and never per object.
 */
export const BRAIN_SCALE = 0.1

/** Centre of the brain in body space, measured from the imported brain mesh. */
export const BRAIN_CENTER: Vec3 = [0, 1.5475, 0.08]

/**
 * Build (and cache) the merged geometry for one structure. Returns null for
 * group nodes such as the cerebrum or the lungs, which exist as records but are
 * represented by their children in 3D.
 */
export function structureGeometry(
  structure: Structure,
  side: GeometrySide = 'single',
): THREE.BufferGeometry | null {
  const key = `${structure.id}:${side}`
  const cached = geometryCache.get(key)
  if (cached) return cached
  if (structure.parts.length === 0) return null

  const pieces: THREE.BufferGeometry[] = []
  // A mirrored structure is authored on the subject's left only. The brain
  // explorer asks for one hemisphere at a time, so it mirrors each copy
  // explicitly; the body explorer draws a single mesh per record, and that mesh
  // has to contain both sides or the body comes out with half its muscles.
  const mirrorBothSides = structure.mirrored && side === 'single'
  for (const part of structure.parts) {
    const base = transform(primitive(part.shape), part)
    pieces.push(base)
    if (part.mirror || mirrorBothSides) pieces.push(mirror(base))
  }

  let merged = merge(pieces)
  if (side === 'right') merged = mirror(merged)
  // Procedural body records live in the pelvis-centred authoring frame; the
  // imported body assets are floor-referenced. Shift the procedural geometry
  // into body space once, so muscles, joints, nerves and pelvic organs align
  // with the segmented skeleton and organs instead of floating at the thighs.
  // Brain records are authored in brain space instead, which is a different
  // scale and origin: convert metres from the centre of the brain.
  if (structure.view === 'body') {
    merged.translate(...PROCEDURAL_OFFSET)
  } else if (structure.space === 'brain') {
    merged.scale(BRAIN_SCALE, BRAIN_SCALE, BRAIN_SCALE)
    merged.translate(...BRAIN_CENTER)
  }

  geometryCache.set(key, merged)
  return merged
}

export function disposeGeometryCache(): void {
  for (const geometry of geometryCache.values()) geometry.dispose()
  geometryCache.clear()
}

/** Bounding sphere of a structure, used for camera focus and detail levels. */
export function structureBounds(structure: Structure): { center: Vec3; radius: number } {
  // The brain explorer frames one hemisphere at a time; the body explorer
  // frames the whole mirrored record (both sides in one mesh).
  const geometry = structureGeometry(
    structure,
    structure.mirrored && structure.view === 'brain' ? 'left' : 'single',
  )
  if (!geometry) return { center: [0, 0, 0], radius: 0.05 }
  geometry.computeBoundingSphere()
  const sphere = geometry.boundingSphere
  if (!sphere) return { center: [0, 0, 0], radius: 0.05 }
  return {
    center: [sphere.center.x, sphere.center.y, sphere.center.z],
    radius: Math.max(sphere.radius, 0.012),
  }
}

/** Approximate centre of a structure. */
export function structureCenter(structure: Structure): Vec3 {
  return structureBounds(structure).center
}
