export function ReferenceFloor({ y = -0.9, radius = 0.85 }: { y?: number; radius?: number }) {
  return (
    <group position={[0, y, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]}>
        <circleGeometry args={[radius, 96]} />
        <meshBasicMaterial color="#0e1620" transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[radius * 0.985, radius, 96]} />
        <meshBasicMaterial color="#25414f" transparent opacity={0.8} side={2} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0015, 0]}>
        <ringGeometry args={[radius * 0.5, radius * 0.505, 96]} />
        <meshBasicMaterial color="#1b2c38" transparent opacity={0.5} side={2} />
      </mesh>
      <gridHelper
        args={[radius * 2.1, 24, '#1b2733', '#131c26']}
        position={[0, 0.0005, 0]}
      />
    </group>
  )
}
