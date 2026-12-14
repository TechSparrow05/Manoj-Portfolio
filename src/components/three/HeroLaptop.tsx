import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text } from '@react-three/drei';
import * as THREE from 'three';
import { createKeyboardTexture, createLaptopScreenTexture } from '../../utils/proceduralTextures';

interface HeroLaptopProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  isMobile: boolean;
}

const CODE_SYMBOLS = [
  { text: '{ }', pos: [-1.8, 1.1, 0.4] as [number, number, number], color: '#22d3ee' },
  { text: '</>', pos: [1.9, 1.3, -0.2] as [number, number, number], color: '#a855f7' },
  { text: 'py', pos: [-1.5, -0.3, 0.8] as [number, number, number], color: '#38bdf8' },
  { text: 'def()', pos: [1.7, -0.2, 0.7] as [number, number, number], color: '#c084fc' },
];

export function HeroLaptop({ pointerRef, isMobile }: HeroLaptopProps) {
  const groupRef = useRef<THREE.Group>(null);
  const screenTex = useMemo(() => createLaptopScreenTexture(), []);
  const keyboardTex = useMemo(() => createKeyboardTexture(), []);

  useEffect(() => {
    return () => {
      screenTex.dispose();
      keyboardTex.dispose();
    };
  }, [screenTex, keyboardTex]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    const targetRotY = -0.35 + pointerRef.current.x * 0.35;
    const targetRotX = 0.1 + pointerRef.current.y * 0.18;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.06);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.06);
    groupRef.current.position.y = Math.sin(t * 1.4) * 0.08 + (isMobile ? 0.6 : 0.05);
  });

  const basePos: [number, number, number] = isMobile ? [0, 0.6, -1.2] : [2.1, 0.05, 0];
  const scale = isMobile ? 0.72 : 1;

  return (
    <group ref={groupRef} position={basePos} scale={scale}>
      {/* Laptop Base */}
      <mesh position={[0, -0.45, 0.35]} rotation={[0.08, 0, 0]}>
        <boxGeometry args={[2.5, 0.1, 1.65]} />
        <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.28} />
      </mesh>

      {/* Keyboard Texture Plane */}
      <mesh position={[0, -0.39, 0.35]} rotation={[-Math.PI / 2 + 0.08, 0, 0]}>
        <planeGeometry args={[2.3, 1.48]} />
        <meshStandardMaterial map={keyboardTex} roughness={0.4} metalness={0.3} />
      </mesh>

      {/* Laptop Lid / Screen */}
      <group position={[0, 0.28, -0.45]} rotation={[-0.18, 0, 0]}>
        <mesh>
          <boxGeometry args={[2.5, 1.55, 0.08]} />
          <meshStandardMaterial color="#0b1229" metalness={0.8} roughness={0.25} />
        </mesh>

        {/* Glowing Screen */}
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[2.32, 1.38]} />
          <meshBasicMaterial map={screenTex} />
        </mesh>

        {/* Neon Rim */}
        <mesh position={[0, 0, 0.042]}>
          <ringGeometry args={[1.28, 1.31, 4]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.25} />
        </mesh>
      </group>

      {/* Floating Code Symbols */}
      {CODE_SYMBOLS.map((sym, idx) => (
        <Float
          key={sym.text}
          speed={1.8 + idx * 0.3}
          rotationIntensity={0.3}
          floatIntensity={0.5}
          position={sym.pos}
        >
          <Text
            fontSize={0.26}
            color={sym.color}
            anchorX="center"
            anchorY="middle"
          >
            {sym.text}
          </Text>
        </Float>
      ))}
    </group>
  );
}
