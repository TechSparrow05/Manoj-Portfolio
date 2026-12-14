import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

interface CameraRigProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  isMobile: boolean;
}

export function CameraRig({ pointerRef, isMobile }: CameraRigProps) {
  const { camera } = useThree();
  const progressRef = useRef({ value: 0 });
  const lookAtTarget = useMemo(() => new THREE.Vector3(), []);

  // 7 waypoints matching Hero, About, Skills, Journey, Project, Beyond Code, Contact
  const { positionCurve, lookAtCurve } = useMemo(() => {
    const xScale = isMobile ? 0.25 : 1;

    const posPoints = [
      new THREE.Vector3(0, 0.7, 6.2),              // 1. Hero
      new THREE.Vector3(-0.6 * xScale, 0.45, -6),  // 2. About
      new THREE.Vector3(0.6 * xScale, 0.4, -18),   // 3. Skills
      new THREE.Vector3(0, 0.9, -29.5),            // 4. Journey
      new THREE.Vector3(0.55 * xScale, 0.4, -41.5),// 5. Project
      new THREE.Vector3(-0.45 * xScale, 0.45, -54),// 6. Beyond Code
      new THREE.Vector3(0, 0.35, -65.2),           // 7. Contact
    ];

    const lookPoints = [
      new THREE.Vector3(1.1 * xScale, 0.15, 0),    // Hero Laptop
      new THREE.Vector3(-1.4 * xScale, 0.2, -12),  // About Card
      new THREE.Vector3(1.3 * xScale, 0.1, -24),   // Skill Sphere
      new THREE.Vector3(0, 0.15, -36),             // Journey Timeline
      new THREE.Vector3(1.3 * xScale, 0.1, -48),   // Project Card
      new THREE.Vector3(-1.1 * xScale, 0.1, -60),  // Beyond Code Icons
      new THREE.Vector3(0, 0.2, -72),              // Contact Calm
    ];

    return {
      positionCurve: new THREE.CatmullRomCurve3(posPoints, false, 'catmullrom', 0.4),
      lookAtCurve: new THREE.CatmullRomCurve3(lookPoints, false, 'catmullrom', 0.4),
    };
  }, [isMobile]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(progressRef.current, {
        value: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  useFrame(() => {
    const t = THREE.MathUtils.clamp(progressRef.current.value, 0, 1);
    const desiredPos = positionCurve.getPointAt(t);
    const desiredLook = lookAtCurve.getPointAt(t);

    // Subtle pointer parallax that never fights scroll
    const parallaxX = pointerRef.current.x * (isMobile ? 0.12 : 0.32);
    const parallaxY = pointerRef.current.y * (isMobile ? 0.08 : 0.2);

    camera.position.lerp(
      new THREE.Vector3(desiredPos.x + parallaxX, desiredPos.y + parallaxY, desiredPos.z),
      0.1
    );
    lookAtTarget.lerp(desiredLook, 0.1);
    camera.lookAt(lookAtTarget);
  });

  return null;
}
