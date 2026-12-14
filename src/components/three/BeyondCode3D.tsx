import { Float, Text } from '@react-three/drei';

const ICONS: Array<{ label: string; pos: [number, number, number]; color: string }> = [
  { label: 'SPORTS', pos: [-1.6, 0.9, 0.3], color: '#22d3ee' },
  { label: 'GAMING', pos: [1.5, 0.7, -0.4], color: '#a855f7' },
  { label: 'MUSIC', pos: [-0.8, -0.8, 0.5], color: '#38bdf8' },
  { label: 'TAMIL / EN', pos: [1.2, -0.7, 0.4], color: '#c084fc' },
];

export function BeyondCode3D({ isMobile }: { isMobile: boolean }) {
  return (
    <group position={[isMobile ? 0 : -1.8, 0.1, -60]} scale={isMobile ? 0.7 : 1}>
      {ICONS.map((item, idx) => (
        <Float
          key={item.label}
          speed={1.5 + idx * 0.25}
          floatIntensity={0.5}
          rotationIntensity={0.4}
          position={item.pos}
        >
          <mesh>
            <dodecahedronGeometry args={[0.36, 0]} />
            <meshStandardMaterial
              color={item.color}
              emissive={item.color}
              emissiveIntensity={0.9}
              wireframe={idx % 2 === 1}
              metalness={0.5}
              roughness={0.2}
            />
          </mesh>
          <Text
            position={[0, -0.58, 0]}
            fontSize={0.18}
            color="#e2e8f0"
            anchorX="center"
            anchorY="middle"
          >
            {item.label}
          </Text>
        </Float>
      ))}
    </group>
  );
}
