import { Component, ErrorInfo, ReactNode, Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/layout/Navbar';
import { LoadingScreen } from './components/layout/LoadingScreen';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { JourneySection } from './components/sections/JourneySection';
import { ProjectSection } from './components/sections/ProjectSection';
import { CertificatesSection } from './components/sections/CertificatesSection';
import { BeyondCodeSection } from './components/sections/BeyondCodeSection';
import { ContactSection } from './components/sections/ContactSection';
import { portfolioData } from './data/portfolio';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useWebGLSupport } from './hooks/useWebGLSupport';

gsap.registerPlugin(ScrollTrigger);

// Lazy-loaded 3D Universe
const UniverseCanvas = lazy(() =>
  import('./components/three/UniverseCanvas').then((m) => ({ default: m.UniverseCanvas }))
);

interface ErrorBoundaryState {
  hasError: boolean;
}

class ThreeErrorBoundary extends Component<{ children: ReactNode; onFallback: () => void }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    this.props.onFallback();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function App() {
  const webglSupported = useWebGLSupport();
  const reducedMotion = useReducedMotion();
  const [is3DEnabled, setIs3DEnabled] = useState(true);
  const [sceneReady, setSceneReady] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [privacyShield, setPrivacyShield] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Disable right-click, drag, and common screenshot/devtools shortcuts
  useEffect(() => {
    let shieldTimer: number | undefined;

    const triggerShield = () => {
      setPrivacyShield(true);
      window.clearTimeout(shieldTimer);
      shieldTimer = window.setTimeout(() => setPrivacyShield(false), 1200);
    };

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const handleDragStart = (e: DragEvent) => {
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const isPrintScreen = e.key === 'PrintScreen';
      const isScreenshotCombo =
        (e.ctrlKey && e.shiftKey && (key === 's' || key === 'i' || key === 'j' || key === 'c')) ||
        (e.metaKey && e.shiftKey && (key === 's' || key === '3' || key === '4' || key === '5')) ||
        (e.ctrlKey && (key === 'p' || key === 'u' || key === 's')) ||
        e.key === 'F12';

      if (isPrintScreen || isScreenshotCombo) {
        e.preventDefault();
        if (isPrintScreen || (e.shiftKey && key === 's')) {
          triggerShield();
          if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText('').catch(() => {});
          }
        }
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('dragstart', handleDragStart);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(shieldTimer);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('dragstart', handleDragStart);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const show3D = webglSupported && is3DEnabled && !reducedMotion;

  useEffect(() => {
    if (!show3D) {
      setSceneReady(true);
    }
  }, [show3D]);

  // Lenis smooth scroll synced with GSAP ScrollTrigger (mobile swipe stays native)
  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Full-page GSAP ScrollTrigger entrance animations for all sections below Hero
  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>('main section:not(#hero)');
      sections.forEach((section) => {
        const targets = section.querySelectorAll('.glass-card, .glass-card-violet');
        if (targets.length === 0) return;

        gsap.fromTo(
          targets,
          { y: 34, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 82%',
              end: 'bottom 20%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const ids = portfolioData.navigation.map((n) => n.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(el, { duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [reducedMotion]);

  return (
    <div className="relative min-h-screen bg-[#050816] text-slate-100">
      <LoadingScreen visible={show3D && !sceneReady} />

      {privacyShield && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#050816]/95 backdrop-blur-2xl"
        >
          <p className="rounded-xl border border-cyan-400/30 bg-[#0a1026] px-6 py-3 font-mono text-xs text-cyan-200">
            Screen capture is disabled on this portfolio.
          </p>
        </div>
      )}

      {/* 2D Starfield/Glow Fallback Background (always behind, visible in 2D mode) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -left-24 top-16 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -right-24 bottom-24 h-96 w-96 rounded-full bg-purple-600/15 blur-3xl" />
      </div>

      {/* Lazy-loaded 3D Digital Universe Canvas */}
      {show3D && (
        <ThreeErrorBoundary onFallback={() => setIs3DEnabled(false)}>
          <Suspense fallback={null}>
            <UniverseCanvas onReady={() => setSceneReady(true)} />
          </Suspense>
        </ThreeErrorBoundary>
      )}

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main className="relative z-10">
        <HeroSection onExplore={() => handleNavigate('about')} />
        <AboutSection />
        <SkillsSection />
        <JourneySection />
        <ProjectSection />
        <CertificatesSection />
        <BeyondCodeSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
