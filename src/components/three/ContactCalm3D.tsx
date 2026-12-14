import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function ContactCalm3D({ isMobile }: { isMobile: boolean }) {
  const haloRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (haloRef.current) {
      haloRef.current.rotation.z = t * 0.12;
      haloRef.current.rotation.x = Math.sin(t * 0.2) * 0.15 + 1.1;
    }
    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 1.1) * 0.06;
      coreRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group position={[0, 0.2, -72]} scale={isMobile ? 0.72 : 1}>
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.65, 32, 32]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#0891b2"
          emissiveIntensity={1.1}
          roughness={0.15}
          metalness={0.4}
        />
      </mesh>
      <mesh ref={haloRef}>
        <torusGeometry args={[1.6, 0.025, 16, 72]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[0.6, 0.4, 0]}>
        <torusGeometry args={[2.1, 0.015, 12, 72]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}
