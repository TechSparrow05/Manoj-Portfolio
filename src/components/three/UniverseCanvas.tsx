import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import {
  createNebulaSkyTexture,
  createPlanetSurfaceTexture,
  createSoftParticleTexture,
} from '../../utils/proceduralTextures';
import { HeroLaptop } from './HeroLaptop';
import { AboutCard3D } from './AboutCard3D';
import { SkillSphere3D } from './SkillSphere3D';
import { JourneyTimeline3D } from './JourneyTimeline3D';
import { ProjectCard3D } from './ProjectCard3D';
import { BeyondCode3D } from './BeyondCode3D';
import { ContactCalm3D } from './ContactCalm3D';
import { HardwareComponents3D } from './HardwareComponents3D';
import { CameraRig } from './CameraRig';

interface UniverseCanvasProps {
  onReady: () => void;
}

function CosmicBackdrop({ isMobile }: { isMobile: boolean }) {
  const skyTex = useMemo(() => createNebulaSkyTexture(), []);
  const planetTex = useMemo(() => createPlanetSurfaceTexture(), []);
  const planetRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    return () => {
      skyTex.dispose();
      planetTex.dispose();
    };
  }, [skyTex, planetTex]);

  useFrame(({ clock }) => {
    if (planetRef.current) {
      planetRef.current.rotation.y = clock.getElapsedTime() * 0.03;
    }
  });

  return (
    <group>
      {/* Realistic Deep-Space Nebula SkyDome */}
      <mesh position={[0, 0, -30]}>
        <sphereGeometry args={[95, isMobile ? 24 : 40, isMobile ? 16 : 28]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} depthWrite={false} />
      </mesh>

      {/* Distant Rim-Lit Planet */}
      <group position={[-11, 4.5, -36]}>
        <mesh ref={planetRef}>
          <sphereGeometry args={[4.2, isMobile ? 24 : 40, isMobile ? 24 : 40]} />
          <meshStandardMaterial
            map={planetTex}
            roughness={0.7}
            metalness={0.15}
          />
        </mesh>
        {/* Atmospheric Ring */}
        <mesh rotation={[Math.PI / 2.6, 0.25, 0]}>
          <ringGeometry args={[5.4, 7.1, 64]} />
          <meshBasicMaterial
            color="#38bdf8"
            transparent
            opacity={0.14}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
}

function Starfield({ isMobile }: { isMobile: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const particleTex = useMemo(() => createSoftParticleTexture(), []);
  const count = isMobile ? 550 : 1500;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#e0f2fe'), // cool blue-white
      new THREE.Color('#fef3c7'), // warm starlight
      new THREE.Color('#67e8f9'), // cyan
      new THREE.Color('#d8b4fe'), // soft violet
    ];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 44;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 28;
      pos[i * 3 + 2] = 12 - Math.random() * 96;

      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useEffect(() => {
    return () => particleTex.dispose();
  }, [particleTex]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.z = clock.getElapsedTime() * 0.012;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={isMobile ? 0.2 : 0.17}
        map={particleTex}
        vertexColors
        transparent
        opacity={0.9}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function UniverseCanvas({ onReady }: UniverseCanvasProps) {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      pointerRef.current.x = (touch.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((touch.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0.7, 6.2], fov: isMobile ? 55 : 46, near: 0.1, far: 160 }}
        gl={{
          antialias: !isMobile,
          powerPreference: 'high-performance',
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        onCreated={() => onReady()}
      >
        <color attach="background" args={['#030612']} />
        <fog attach="fog" args={['#030612', 18, 62]} />

        {/* Realistic Cosmic Lighting */}
        <hemisphereLight args={['#38bdf8', '#1e1b4b', 0.65]} />
        <directionalLight position={[10, 12, 10]} intensity={1.4} color="#e0f2fe" />
        <pointLight position={[6, 6, 8]} intensity={1.6} color="#22d3ee" />
        <pointLight position={[-6, -4, -10]} intensity={1.5} color="#a855f7" />

        <CosmicBackdrop isMobile={isMobile} />
        <Starfield isMobile={isMobile} />
        <HardwareComponents3D isMobile={isMobile} pointerRef={pointerRef} />
        <CameraRig pointerRef={pointerRef} isMobile={isMobile} />

        <Suspense fallback={null}>
          <HeroLaptop pointerRef={pointerRef} isMobile={isMobile} />
          <AboutCard3D isMobile={isMobile} />
          <SkillSphere3D isMobile={isMobile} pointerRef={pointerRef} />
          <JourneyTimeline3D isMobile={isMobile} />
          <ProjectCard3D isMobile={isMobile} />
          <BeyondCode3D isMobile={isMobile} />
          <ContactCalm3D isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}
