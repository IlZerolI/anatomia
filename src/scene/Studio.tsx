import { Environment, Lightformer } from '@react-three/drei'
import { EffectComposer, Bloom, N8AO, ToneMapping, Vignette } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'

/**
 * The studio environment shared by both body configurations.
 *
 * The surfaces use clearcoat and sheen, which only read if there is something to
 * reflect, and a lightformer rig gives the specular shape of a real studio
 * without an HDRI download.
 */
export function StudioEnvironment() {
  return (
    <Environment resolution={128} frames={1} background={false}>
      <Lightformer
        form="rect"
        intensity={1.15}
        position={[0, 1.8, 1.2]}
        scale={[2.6, 2.2, 1]}
        color="#e2f1fb"
      />
      <Lightformer
        form="rect"
        intensity={0.4}
        position={[-1.8, 0.7, 0.6]}
        scale={[1.6, 2.4, 1]}
        color="#9fc6dd"
      />
      <Lightformer
        form="rect"
        intensity={0.28}
        position={[1.9, 0.1, -1.1]}
        scale={[1.4, 2, 1]}
        color="#7f86d8"
      />
    </Environment>
  )
}

/**
 * Post-processing for both bodies: occlusion, bloom, tone mapping, vignette.
 *
 * Both configurations draw through this one component so they cannot drift
 * apart; the female scene previously had no environment and no post-processing
 * at all, and rendered flat and dark beside the male body.
 */
export function StudioPostprocessing() {
  return (
    <EffectComposer multisampling={4}>
      {/* Ambient occlusion is what separates a surface from the surface behind
          it: without it the organs read as flat cut-outs inside the body. */}
      <N8AO
        aoRadius={0.09}
        distanceFalloff={0.55}
        intensity={1.5}
        quality="performance"
        halfRes
        color="#05090d"
      />
      {/* Kept just below the specular peaks: with an environment in the scene a
          strong bloom turns every wet highlight into a flare. */}
      <Bloom luminanceThreshold={0.94} intensity={0.09} radius={0.45} mipmapBlur />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      <Vignette offset={0.1} darkness={0.4} />
    </EffectComposer>
  )
}
