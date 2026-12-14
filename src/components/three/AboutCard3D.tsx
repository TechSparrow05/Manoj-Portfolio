import { useMemo, useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { portfolioData } from '../../data/portfolio';

export function AboutCard3D({ isMobile }: { isMobile: boolean }) {
  const cardRef = useRef<THREE.Group>(null);
  const photoTexture = useLoader(THREE.TextureLoader, portfolioData.profile.photoUrl);

  useMemo(() => {
    photoTexture.colorSpace = THREE.SRGBColorSpace;
  }, [photoTexture]);

  useFrame(({ clock }) => {
    if (!cardRef.current) return;
    const t = clock.getElapsedTime();
    cardRef.current.rotation.y = Math.sin(t * 0.7) * 0.18 + 0.15;
    cardRef.current.rotation.x = Math.cos(t * 0.5) * 0.06;
  });

  return (
    <group position={[isMobile ? 0 : -2.2, 0.2, -12]} scale={isMobile ? 0.78 : 1}>
      <Float speed={1.5} floatIntensity={0.45} rotationIntensity={0.2}>
        <group ref={cardRef}>
          {/* Glass Card Backing */}
          <mesh>
            <boxGeometry args={[2.3, 2.3, 0.1]} />
            <meshStandardMaterial
              color="#0b132b"
              metalness={0.6}
              roughness={0.2}
              transparent
              opacity={0.92}
            />
          </mesh>

          {/* Photo Plane */}
          <mesh position={[0, 0, 0.06]}>
            <planeGeometry args={[2.1, 2.1]} />
            <meshBasicMaterial map={photoTexture} />
          </mesh>

          {/* Cyan Neon Frame */}
          <mesh position={[0, 0, -0.02]}>
            <boxGeometry args={[2.38, 2.38, 0.04]} />
            <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.35} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}
