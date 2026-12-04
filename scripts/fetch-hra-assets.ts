/**
 * Fetch the HuBMAP Human Reference Atlas (HRA) 3D reference organs used by the
 * female anatomy configuration.
 *
 * Source : https://humanatlas.io/3d-reference-library (data files v2.5)
 * Licence: CC BY 4.0
 * Citation: Börner K et al. Human Reference Atlas 3D reference organs (HRA).
 *
 * Only the organs the atlas maps are downloaded. The files are already in one
 * shared HRA frame (metres, Y up); no geometry is rescaled here. Large organs
 * are simplified once and cached in public/anatomy-female/source.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { NodeIO } from '@gltf-transform/core'

const SCENE = '.cache/hra/scene-female.json'
const OUT = 'public/anatomy-female/source'
const MANIFEST = 'assets/manifests/hra-female-sources.json'

/** Source files by the HRA `glb_file_of_single_organs` value prefix. */
const FILES = [
  'skin',
  'heart',
  'lung',
  'brain',
  'blood-vasculature',
  'liver',
  'spleen',
  'pancreas',
  'kidney-l',
  'kidney-r',
  'large-intestine',
  'small-intestine',
  'urinary-bladder',
  'ureter-l',
  'ureter-r',
  'uterus',
  'ovary-l',
  'ovary-r',
  'fallopian-tube-l',
  'fallopian-tube-r',
  'pelvis',
  'spinal-cord',
  'trachea',
  'main-bronchus',
  'larynx',
  'mouth',
  'manubrium',
  'knee-l',
  'knee-r',
  'thymus',
  'mammary-gland-l',
  'mammary-gland-r',
  'eye-l',
  'eye-r',
  'lymph-node',
  'omentum',
  'adipose',
  'intervertebral-disk',
]

interface SceneNode {
  scenegraph?: string
  scenegraphNode?: string
  tooltip?: string
  sex?: string
}

const scene = JSON.parse(readFileSync(SCENE, 'utf8')) as SceneNode[]
const urls = new Map<string, string>()
for (const node of scene) {
  if (!node.scenegraph) continue
  urls.set(node.scenegraph.split('/assets/')[1], node.scenegraph)
}

mkdirSync(OUT, { recursive: true })
const io = new NodeIO()
const manifest: {
  file: string
  url: string
  bytes: number
  nodes: number
  simplified: boolean
}[] = []

for (const key of FILES) {
  const match = [...urls.entries()].find(([name]) => {
    const base = name.replace(/\.glb$/, '')
    return base.endsWith(`-${key}`) || base.includes(`-${key}.`) || base === key
  })
  if (!match) {
    console.warn(`${key}: no HRA source file`)
    continue
  }
  const [name, url] = match
  const target = join(OUT, name)
  let simplified = false

  if (!existsSync(target)) {
    const response = await fetch(url)
    if (!response.ok) {
      console.error(`${key}: HTTP ${response.status}`)
      continue
    }
      const bytes = new Uint8Array(await response.arrayBuffer())
    writeFileSync(target, bytes)
  }

  const doc = await io.read(join(OUT, name))
  manifest.push({
    file: name,
    url: `/anatomy-female/source/${name}`,
    bytes: readFileSync(join(OUT, name)).byteLength,
    nodes: doc.getRoot().listNodes().length,
    simplified,
  })
  console.log(
    `  ${key.padEnd(16)} ${name.padEnd(46)} ${String(manifest.at(-1)!.bytes).padStart(9)} B  ${manifest.at(-1)!.nodes} nodes${simplified ? '  simplified' : ''}`,
  )
}

writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2))
console.log(`Fetched ${manifest.length} HRA female source organs`)
