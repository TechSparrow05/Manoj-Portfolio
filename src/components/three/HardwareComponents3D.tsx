import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text } from '@react-three/drei';
import * as THREE from 'three';

interface HardwareProps {
  isMobile: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

function InteractiveCpuChip({
  basePosition,
  scale = 1,
  pointerRef,
}: {
  basePosition: [number, number, number];
  scale?: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const dieMatRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    // Cursor-reactive tilt and subtle magnetic drift
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      t * 0.28 + px * 0.65,
      0.08
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      0.32 - py * 0.45,
      0.08
    );
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      basePosition[0] + px * 0.45,
      0.06
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      basePosition[1] + py * 0.35,
      0.06
    );

    if (dieMatRef.current) {
      const activity = Math.min(1, Math.hypot(px, py));
      dieMatRef.current.emissiveIntensity = 0.8 + activity * 1.1;
    }
  });

  return (
    <Float speed={1.5} floatIntensity={0.4}>
      <group ref={groupRef} position={basePosition} scale={scale}>
        <mesh>
          <boxGeometry args={[1.2, 0.08, 1.2]} />
          <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.07, 0]}>
          <boxGeometry args={[0.64, 0.06, 0.64]} />
          <meshStandardMaterial
            ref={dieMatRef}
            color="#22d3ee"
            emissive="#06b6d4"
            emissiveIntensity={0.9}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[1.08, 0.02, 1.08]} />
          <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.5} />
        </mesh>
      </group>
    </Float>
  );
}

function InteractiveCoolingFan({
  basePosition,
  scale = 1,
  pointerRef,
}: {
  basePosition: [number, number, number];
  scale?: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const outerRef = useRef<THREE.Group>(null);
  const bladesRef = useRef<THREE.Group>(null);
  const angleRef = useRef(0);

  useFrame((_state, delta) => {
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    const speedBoost = 2.6 + Math.hypot(px, py) * 5.0;

    if (bladesRef.current) {
      angleRef.current -= delta * speedBoost;
      bladesRef.current.rotation.z = angleRef.current;
    }

    if (outerRef.current) {
      outerRef.current.rotation.y = THREE.MathUtils.lerp(
        outerRef.current.rotation.y,
        -0.3 + px * 0.5,
        0.07
      );
      outerRef.current.rotation.x = THREE.MathUtils.lerp(
        outerRef.current.rotation.x,
        0.2 - py * 0.4,
        0.07
      );
    }
  });

  return (
    <Float speed={1.3} floatIntensity={0.35} position={basePosition}>
      <group ref={outerRef} scale={scale}>
        <mesh>
          <torusGeometry args={[0.74, 0.08, 12, 36]} />
          <meshStandardMaterial color="#111827" metalness={0.82} roughness={0.2} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.65, 0.022, 10, 48]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.8} />
        </mesh>
        <group ref={bladesRef}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <mesh
              key={i}
              rotation={[0.25, 0, (i * Math.PI) / 3]}
              position={[
                Math.cos((i * Math.PI) / 3) * 0.3,
                Math.sin((i * Math.PI) / 3) * 0.3,
                0,
              ]}
            >
              <boxGeometry args={[0.42, 0.14, 0.02]} />
              <meshStandardMaterial color="#a855f7" metalness={0.65} roughness={0.28} />
            </mesh>
          ))}
          <mesh>
            <cylinderGeometry args={[0.14, 0.14, 0.08, 20]} />
            <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

function InteractiveRamModule({
  basePosition,
  scale = 1,
  pointerRef,
}: {
  basePosition: [number, number, number];
  scale?: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    ref.current.rotation.z = THREE.MathUtils.lerp(
      ref.current.rotation.z,
      0.32 + Math.sin(t * 0.5) * 0.12 + px * 0.25,
      0.06
    );
    ref.current.rotation.y = THREE.MathUtils.lerp(
      ref.current.rotation.y,
      t * 0.2 + py * 0.4,
      0.06
    );
  });

  return (
    <Float speed={1.6} floatIntensity={0.4} position={basePosition}>
      <group ref={ref} scale={scale}>
        <mesh>
          <boxGeometry args={[1.65, 0.42, 0.08]} />
          <meshStandardMaterial color="#090d1f" metalness={0.82} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <boxGeometry args={[1.6, 0.045, 0.06]} />
          <meshBasicMaterial color="#a855f7" />
        </mesh>
        <mesh position={[0, -0.22, 0]}>
          <boxGeometry args={[1.48, 0.04, 0.04]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
    </Float>
  );
}

function CircuitDataStream({
  isMobile,
  pointerRef,
}: {
  isMobile: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const packetsRef = useRef<THREE.Group>(null);

  const lanes = useMemo(() => {
    const count = isMobile ? 6 : 14;
    return Array.from({ length: count }, (_, i) => ({
      x: ((i % 2 === 0 ? -1 : 1) * (2.6 + (i % 4) * 0.9)) * (isMobile ? 0.55 : 1),
      y: ((i % 5) - 2) * 1.1,
      speed: 2.2 + (i % 3) * 0.9,
      offset: i * 6.5,
      color: i % 2 === 0 ? '#22d3ee' : '#a855f7',
    }));
  }, [isMobile]);

  useFrame(({ clock }) => {
    if (!packetsRef.current) return;
    const t = clock.getElapsedTime();
    const boost = 1 + Math.hypot(pointerRef.current.x, pointerRef.current.y) * 0.9;

    packetsRef.current.children.forEach((child, idx) => {
      const lane = lanes[idx];
      if (!lane) return;
      const z = 8 - ((t * lane.speed * boost + lane.offset) % 86);
      child.position.set(lane.x + pointerRef.current.x * 0.3, lane.y + pointerRef.current.y * 0.2, z);
    });
  });

  return (
    <group ref={packetsRef}>
      {lanes.map((lane, idx) => (
        <mesh key={idx}>
          <boxGeometry args={[0.07, 0.07, 0.75]} />
          <meshBasicMaterial color={lane.color} transparent opacity={0.7} />
        </mesh>
      ))}
    </group>
  );
}

const TECH_NODES: Array<{ label: string; pos: [number, number, number]; color: string }> = [
  { label: '<AI/>', pos: [-3.8, -1.6, -8], color: '#22d3ee' },
  { label: 'CYBER', pos: [3.9, 1.9, -20], color: '#a855f7' },
  { label: 'PY/ML', pos: [-3.7, -1.4, -32], color: '#38bdf8' },
  { label: 'WEB', pos: [3.8, 1.7, -45], color: '#c084fc' },
];

export function HardwareComponents3D({ isMobile, pointerRef }: HardwareProps) {
  const portalRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (portalRef.current) {
      portalRef.current.rotation.z = clock.getElapsedTime() * 0.16 + pointerRef.current.x * 0.25;
    }
  });

  const s = isMobile ? 0.65 : 0.95;

  return (
    <group>
      {/* Cosmic Purple-Cyan Orbital Portal */}
      <mesh ref={portalRef} position={[0, 3.8, -14]} rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[isMobile ? 3.8 : 5.6, 0.12, 16, 96]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.35} />
      </mesh>
      <mesh position={[0, 3.8, -14]} rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[isMobile ? 4.3 : 6.2, 0.04, 12, 96]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.3} />
      </mesh>

      {/* Interactive Data Bus Packets */}
      <CircuitDataStream isMobile={isMobile} pointerRef={pointerRef} />

      {/* Interactive Computer Hardware Components */}
      <InteractiveCpuChip basePosition={[isMobile ? -1.8 : -4.2, 1.8, -5]} scale={s} pointerRef={pointerRef} />
      <InteractiveCoolingFan basePosition={[isMobile ? 1.9 : 4.4, -1.3, -15]} scale={s} pointerRef={pointerRef} />
      <InteractiveRamModule basePosition={[isMobile ? -1.7 : -4.3, 1.5, -28]} scale={s} pointerRef={pointerRef} />
      <InteractiveCpuChip basePosition={[isMobile ? 1.8 : 4.2, -1.2, -40]} scale={s * 0.9} pointerRef={pointerRef} />
      <InteractiveCoolingFan basePosition={[isMobile ? -1.8 : -4.0, 1.6, -52]} scale={s * 0.9} pointerRef={pointerRef} />
      <InteractiveRamModule basePosition={[isMobile ? 1.6 : 3.9, 1.2, -64]} scale={s * 0.85} pointerRef={pointerRef} />

      {/* Holographic Software/Tech Nodes */}
      {!isMobile &&
        TECH_NODES.map((node, idx) => (
          <Float key={node.label} speed={1.5 + idx * 0.2} floatIntensity={0.4} position={node.pos}>
            <Text fontSize={0.32} color={node.color} anchorX="center" anchorY="middle">
              {node.label}
            </Text>
          </Float>
        ))}
    </group>
  );
}
