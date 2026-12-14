import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function SkillSphere3D({
  isMobile,
  pointerRef,
}: {
  isMobile: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const sphereGroupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const nodePositions = useMemo(() => {
    const pts: Array<[number, number, number]> = [];
    const count = 12;
    const radius = 1.65;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      pts.push([
        radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.sin(theta) * Math.sin(phi),
        radius * Math.cos(phi),
      ]);
    }
    return pts;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    if (sphereGroupRef.current) {
      sphereGroupRef.current.rotation.y = t * 0.25 + px * 0.6;
      sphereGroupRef.current.rotation.x = Math.sin(t * 0.3) * 0.15 - py * 0.4;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.4;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.35;
    }
  });

  return (
    <group position={[isMobile ? 0 : 2.1, 0.1, -24]} scale={isMobile ? 0.72 : 1}>
      <group ref={sphereGroupRef}>
        {/* Wireframe Core */}
        <mesh>
          <icosahedronGeometry args={[1.25, 1]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.35} />
        </mesh>

        {/* Inner Glow Core */}
        <mesh>
          <sphereGeometry args={[0.55, 24, 24]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#7e22ce"
            emissiveIntensity={1.4}
            roughness={0.2}
          />
        </mesh>

        {/* 12 Skill Nodes (6 Technical Cyan, 6 Professional Violet) */}
        {nodePositions.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.11, 16, 16]} />
            <meshStandardMaterial
              color={idx < 6 ? '#22d3ee' : '#c084fc'}
              emissive={idx < 6 ? '#06b6d4' : '#a855f7'}
              emissiveIntensity={1.5}
            />
          </mesh>
        ))}
      </group>

      {/* Orbiting Rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[2.05, 0.018, 12, 64]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.45} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[-Math.PI / 3, -0.3, 0]}>
        <torusGeometry args={[2.3, 0.015, 12, 64]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}
