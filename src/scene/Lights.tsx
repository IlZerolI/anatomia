export function Lights({ accent = '#54c8e8', brain = false }: { accent?: string; brain?: boolean }) {
  return (
    <>
      {/* Soft, neutral studio light: low ambient, a broad key, a cool fill and
          a restrained rim so surface detail reads without flattening it. */}
      <ambientLight intensity={0.26} color="#c8d8e6" />
      <hemisphereLight args={['#9fb9cc', '#070b10', 0.42]} />
      <directionalLight position={[2.2, 2.9, 2.4]} intensity={1.45} color="#f2f7fb" />
      <directionalLight position={[-2.4, 1.2, 1.8]} intensity={0.42} color="#bcd6e8" />
      <directionalLight position={[-1.3, 1.8, -2.6]} intensity={brain ? 0.8 : 0.62} color={accent} />
      <pointLight
        position={[0, brain ? 1.6 : 1.1, 1.3]}
        intensity={brain ? 2.6 : 1.6}
        distance={3}
        decay={2}
        color="#cfe9f4"
      />
      <pointLight position={[0, -0.6, -1.2]} intensity={brain ? 1.6 : 0.9} distance={2.6} decay={2} color="#7f86d8" />
    </>
  )
}
