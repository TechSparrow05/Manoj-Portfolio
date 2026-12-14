import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const MILESTONES: Array<{ pos: [number, number, number]; color: string }> = [
  { pos: [-1.4, -0.5, 2.2], color: '#a855f7' }, // SSLC 2021
  { pos: [0.2, 0.2, 0], color: '#22d3ee' },    // ETS Academy Intern 2025
  { pos: [1.5, 0.8, -2.4], color: '#38bdf8' }, // CSE Diploma 2026
];

export function JourneyTimeline3D({ isMobile }: { isMobile: boolean }) {
  const beamRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!beamRef.current) return;
    beamRef.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.4) * 0.03;
  });

  return (
    <group position={[0, 0.1, -36]} scale={isMobile ? 0.72 : 1}>
      {/* Glowing Timeline Beam */}
      <mesh ref={beamRef} position={[0, 0.15, -0.1]} rotation={[0.25, -0.52, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 5.8, 16]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.55} />
      </mesh>

      {/* Milestone Nodes */}
      {MILESTONES.map((node, idx) => (
        <Float key={idx} speed={1.6 + idx * 0.25} floatIntensity={0.35} position={node.pos}>
          <mesh>
            <octahedronGeometry args={[0.34, 0]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={1.2}
              metalness={0.4}
              roughness={0.2}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.56, 0.018, 12, 48]} />
            <meshBasicMaterial color={node.color} transparent opacity={0.5} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}
