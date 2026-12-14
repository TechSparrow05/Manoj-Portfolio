import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { createProjectCardTexture } from '../../utils/proceduralTextures';

export function ProjectCard3D({ isMobile }: { isMobile: boolean }) {
  const cardTex = useMemo(() => createProjectCardTexture(), []);
  const pulse1Ref = useRef<THREE.Mesh>(null);
  const pulse2Ref = useRef<THREE.Mesh>(null);
  const pinRef = useRef<THREE.Group>(null);

  useEffect(() => {
    return () => cardTex.dispose();
  }, [cardTex]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Animated alert radar rings
    [pulse1Ref, pulse2Ref].forEach((ref, idx) => {
      if (!ref.current) return;
      const phase = (t * 0.7 + idx * 0.5) % 1;
      const s = 0.5 + phase * 1.6;
      ref.current.scale.set(s, s, 1);
      const mat = ref.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - phase) * 0.7;
    });

    // Bobbing location pin
    if (pinRef.current) {
      pinRef.current.position.y = 0.65 + Math.sin(t * 2.4) * 0.14;
      pinRef.current.rotation.y = t * 0.9;
    }
  });

  return (
    <group position={[isMobile ? 0 : 2.15, 0.1, -48]} scale={isMobile ? 0.68 : 1}>
      <Float speed={1.2} floatIntensity={0.28} rotationIntensity={0.12}>
        {/* Large Project Card */}
        <mesh rotation={[0, -0.25, 0]}>
          <boxGeometry args={[3.4, 2.15, 0.1]} />
          <meshStandardMaterial color="#0b122b" metalness={0.5} roughness={0.25} />
        </mesh>

        <mesh position={[0, 0, 0.055]} rotation={[0, -0.25, 0]}>
          <planeGeometry args={[3.22, 1.98]} />
          <meshBasicMaterial map={cardTex} />
        </mesh>

        {/* Animated Alert Rings */}
        <mesh ref={pulse1Ref} position={[0.95, 0.05, 0.18]} rotation={[0, -0.25, 0]}>
          <ringGeometry args={[0.35, 0.4, 48]} />
          <meshBasicMaterial color="#f43f5e" transparent opacity={0.6} side={THREE.DoubleSide} />
        </mesh>
        <mesh ref={pulse2Ref} position={[0.95, 0.05, 0.18]} rotation={[0, -0.25, 0]}>
          <ringGeometry args={[0.35, 0.4, 48]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.6} side={THREE.DoubleSide} />
        </mesh>

        {/* Animated 3D Location Pin */}
        <group ref={pinRef} position={[0.95, 0.65, 0.25]}>
          <mesh position={[0, 0.22, 0]}>
            <sphereGeometry args={[0.18, 20, 20]} />
            <meshStandardMaterial
              color="#f43f5e"
              emissive="#e11d48"
              emissiveIntensity={1.4}
            />
          </mesh>
          <mesh position={[0, -0.05, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.14, 0.34, 20]} />
            <meshStandardMaterial
              color="#f43f5e"
              emissive="#e11d48"
              emissiveIntensity={1.1}
            />
          </mesh>
        </group>
      </Float>
    </group>
  );
}
