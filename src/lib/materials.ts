import * as THREE from 'three'
import type { StructureCategory, SystemId } from '@/types/anatomy'

interface Surface {
  color: string
  roughness: number
  metalness: number
  clearcoat: number
  clearcoatRoughness: number
  sheen: number
  sheenColor: string
}

/**
 * Category surfaces for both reference bodies. Bone is warm ivory with a faint
 * mineral sheen, muscle is deep desaturated red with a soft fibrous sheen,
 * cartilage is smoother and wetter, and organs use a muted system tint rather
 * than the bright legend colour. This is what keeps the mesh from reading as a
 * plastic toy while the system colours still identify a layer.
 */
const SURFACES: Record<StructureCategory, Surface> = {
  bone: {
    color: '#cfc7b6',
    roughness: 0.58,
    metalness: 0.02,
    clearcoat: 0.08,
    clearcoatRoughness: 0.65,
    sheen: 0,
    sheenColor: '#ffffff',
  },
  joint: {
    color: '#c6d0d2',
    roughness: 0.55,
    metalness: 0.0,
    clearcoat: 0.08,
    clearcoatRoughness: 0.7,
    sheen: 0.1,
    sheenColor: '#eef6f8',
  },
  tendon: {
    color: '#d8d2c0',
    roughness: 0.42,
    metalness: 0.0,
    clearcoat: 0.3,
    clearcoatRoughness: 0.5,
    sheen: 0.35,
    sheenColor: '#f0ecdf',
  },
  muscle: {
    color: '#96483f',
    roughness: 0.72,
    metalness: 0.0,
    clearcoat: 0.04,
    clearcoatRoughness: 0.82,
    sheen: 0.55,
    sheenColor: '#e2a79f',
  },
  nerve: {
    color: '#cdc29a',
    roughness: 0.62,
    metalness: 0.0,
    clearcoat: 0.08,
    clearcoatRoughness: 0.7,
    sheen: 0.25,
    sheenColor: '#e6ddb8',
  },
  // Vessels are long, thin and highly curved: at low roughness a single
  // specular streak runs their whole length and reads as a neon tube. Duller,
  // rougher surfaces keep them as vessels rather than glowing wires.
  artery: {
    color: '#96413a',
    roughness: 0.58,
    metalness: 0.0,
    clearcoat: 0.06,
    clearcoatRoughness: 0.7,
    sheen: 0.08,
    sheenColor: '#c97a72',
  },
  vein: {
    color: '#4b6376',
    roughness: 0.6,
    metalness: 0.0,
    clearcoat: 0.04,
    clearcoatRoughness: 0.72,
    sheen: 0.08,
    sheenColor: '#8fa7ba',
  },
  organ: {
    color: '#a56a5c',
    roughness: 0.44,
    metalness: 0.0,
    clearcoat: 0.18,
    clearcoatRoughness: 0.55,
    sheen: 0.12,
    sheenColor: '#d7a596',
  },
  gland: {
    color: '#a8825b',
    roughness: 0.6,
    metalness: 0.0,
    clearcoat: 0.12,
    clearcoatRoughness: 0.6,
    sheen: 0.15,
    sheenColor: '#dcc19a',
  },
  'brain-region': {
    color: '#bba39e',
    roughness: 0.64,
    metalness: 0.0,
    clearcoat: 0.05,
    clearcoatRoughness: 0.7,
    sheen: 0.2,
    sheenColor: '#dcc7c2',
  },
  'brain-nucleus': {
    color: '#a98f8d',
    roughness: 0.6,
    metalness: 0.0,
    clearcoat: 0.06,
    clearcoatRoughness: 0.65,
    sheen: 0.15,
    sheenColor: '#ceb5b1',
  },
  tract: {
    color: '#c2ad9a',
    roughness: 0.6,
    metalness: 0.0,
    clearcoat: 0.08,
    clearcoatRoughness: 0.65,
    sheen: 0.18,
    sheenColor: '#dfcfbe',
  },
  membrane: {
    color: '#b4bfc2',
    roughness: 0.6,
    metalness: 0.0,
    clearcoat: 0.05,
    clearcoatRoughness: 0.7,
    sheen: 0.15,
    sheenColor: '#d6e0e3',
  },
  cavity: {
    color: '#93a5ad',
    roughness: 0.7,
    metalness: 0.0,
    clearcoat: 0.02,
    clearcoatRoughness: 0.8,
    sheen: 0,
    sheenColor: '#ffffff',
  },
}

/** Muted organ tints per system, used for every organ-category record. */
const ORGAN_TINTS: Partial<Record<SystemId, string>> = {
  cardiovascular: '#9d4a43',
  respiratory: '#bd938c',
  digestive: '#aa7a58',
  urinary: '#a47562',
  endocrine: '#b08a5f',
  reproductive: '#b07b82',
  nervous: '#c4b19a',
  skeletal: '#cfc7b6',
  muscular: '#a54f49',
}

export type Highlight = 'none' | 'hover' | 'select'

/**
 * Fibre detail for muscles.
 *
 * A muscle belly is a bundle of fascicles separated by thin perimysium, and the
 * surface of a dissected muscle shows that as ridges running along the line of
 * pull. The procedural bellies are lofted with their UV run around the section
 * (u) and along the muscle (v), so a texture that varies with u alone draws
 * ridges that run the length of the muscle from every angle. The pair is
 * generated once in memory — no texture file and no extra download — and it
 * describes only the surface: it makes no claim about the fascicles the mesh
 * does not contain.
 */
let fibreMaps: { normalMap: THREE.Texture; roughnessMap: THREE.Texture } | null | undefined

function fibreDetail(): { normalMap: THREE.Texture; roughnessMap: THREE.Texture } | null {
  if (fibreMaps !== undefined) return fibreMaps
  if (typeof document === 'undefined') {
    fibreMaps = null
    return fibreMaps
  }

  const size = 256
  const columns = 16
  const height = new Float32Array(size * size)
  const at = (x: number, y: number) =>
    height[((y + size) % size) * size + ((x + size) % size)]

  for (let y = 0; y < size; y++) {
    const along = y / size
    for (let x = 0; x < size; x++) {
      const around = x / size
      // Fascicles are not perfectly parallel: each bundle drifts slightly along
      // the muscle, which is what keeps the ridges from reading as a printed
      // pattern.
      const drift = Math.sin(along * Math.PI * 2) * 0.22 + Math.sin(along * Math.PI * 8) * 0.05
      const ridge = Math.cos((around + drift / columns) * columns * Math.PI * 2)
      const groove = Math.pow(Math.abs(Math.sin(around * columns * Math.PI)), 10)
      height[y * size + x] = Math.pow(Math.max(0, ridge), 0.55) * 0.7 - groove * 0.18
    }
  }

  const normalCanvas = document.createElement('canvas')
  normalCanvas.width = size
  normalCanvas.height = size
  const normal = normalCanvas.getContext('2d')!
  const normalImage = normal.createImageData(size, size)

  const roughnessCanvas = document.createElement('canvas')
  roughnessCanvas.width = size
  roughnessCanvas.height = size
  const roughness = roughnessCanvas.getContext('2d')!
  const roughnessImage = roughness.createImageData(size, size)

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * 1.9
      const dy = (at(x, y + 1) - at(x, y - 1)) * 1.9
      const length = Math.hypot(dx, dy, 1)
      const offset = (y * size + x) * 4
      normalImage.data[offset] = Math.round(((-dx / length) * 0.5 + 0.5) * 255)
      normalImage.data[offset + 1] = Math.round(((-dy / length) * 0.5 + 0.5) * 255)
      normalImage.data[offset + 2] = Math.round((1 / length) * 0.5 * 255 + 127)
      normalImage.data[offset + 3] = 255
      // Perimysium is a little rougher (drier) than the belly of a fascicle,
      // which is what stops the surface from reading as polished plastic.
      const value = Math.round(198 + at(x, y) * 46)
      roughnessImage.data[offset] = value
      roughnessImage.data[offset + 1] = value
      roughnessImage.data[offset + 2] = value
      roughnessImage.data[offset + 3] = 255
    }
  }

  normal.putImageData(normalImage, 0, 0)
  roughness.putImageData(roughnessImage, 0, 0)

  const normalMap = new THREE.CanvasTexture(normalCanvas)
  normalMap.wrapS = THREE.RepeatWrapping
  normalMap.wrapT = THREE.RepeatWrapping
  normalMap.colorSpace = THREE.NoColorSpace
  const roughnessMap = new THREE.CanvasTexture(roughnessCanvas)
  roughnessMap.wrapS = THREE.RepeatWrapping
  roughnessMap.wrapT = THREE.RepeatWrapping
  roughnessMap.colorSpace = THREE.NoColorSpace

  fibreMaps = { normalMap, roughnessMap }
  return fibreMaps
}

export interface AnatomyMaterialOptions {
  category: StructureCategory
  system: SystemId
  highlight: Highlight
  opacity: number
  clippingPlanes?: THREE.Plane[]
  /** Draw the fibre pattern of a muscle surface (needs UVs on the geometry). */
  fiber?: boolean
}

/**
 * One PBR material per structure and highlight state. A selection keeps the
 * structure's own surface and adds a cool rim instead of repainting it, so the
 * anatomy stays legible while selected.
 */
export function createAnatomyMaterial({
  category,
  system,
  highlight,
  opacity,
  clippingPlanes,
  fiber = false,
}: AnatomyMaterialOptions): THREE.MeshPhysicalMaterial {
  const surface = SURFACES[category] ?? SURFACES.organ
  const fibres = fiber && category === 'muscle' ? fibreDetail() : null
  const base = new THREE.Color(
    category === 'organ' ? (ORGAN_TINTS[system] ?? surface.color) : surface.color,
  )
  const tint =
    highlight === 'select'
      ? new THREE.Color('#a9ecff')
      : highlight === 'hover'
        ? new THREE.Color('#d9f4fb')
        : null
  const color = tint ? base.clone().lerp(tint, highlight === 'select' ? 0.24 : 0.12) : base
  // Membranes close a sheet around the tissue they enclose (the meninges wrap
  // the whole brain). At full opacity that sheet hides the nervous tissue, so a
  // membrane is always drawn as a faint veil, whatever the layer opacity is.
  // A joint record has no segmented surface of its own: it is drawn as the
  // articular space between the adjacent bones. Keeping it strongly translucent
  // means it reads as a joint capsule instead of an opaque ball standing in for
  // anatomy the dataset does not contain.
  const effectiveOpacity =
    category === 'membrane'
      ? Math.min(opacity, 0.1)
      : category === 'joint'
        ? Math.min(opacity, 0.3)
        : opacity
  const transparent = effectiveOpacity < 1

  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: surface.roughness,
    metalness: surface.metalness,
    clearcoat: surface.clearcoat,
    clearcoatRoughness: surface.clearcoatRoughness,
    sheen: surface.sheen,
    sheenColor: new THREE.Color(surface.sheenColor),
    side: THREE.DoubleSide,
    transparent,
    opacity: effectiveOpacity,
    depthWrite: !transparent,
    ...(clippingPlanes ? { clippingPlanes, clipShadows: true } : {}),
    ...(fibres
      ? {
          normalMap: fibres.normalMap,
          normalScale: new THREE.Vector2(0.3, 0.1),
          roughnessMap: fibres.roughnessMap,
        }
      : {}),
    emissive: highlight === 'select' ? '#2f8fa8' : highlight === 'hover' ? '#1c5d70' : '#000000',
    emissiveIntensity: highlight === 'select' ? 0.18 : highlight === 'hover' ? 0.1 : 0,
    polygonOffset: highlight === 'select',
    polygonOffsetFactor: highlight === 'select' ? -1 : 0,
    polygonOffsetUnits: highlight === 'select' ? -1 : 0,
  })
}
