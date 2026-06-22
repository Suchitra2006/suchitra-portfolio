import React, { useEffect, lazy, Suspense, useState } from 'react';
import Lenis from 'lenis';

// Critical above-the-fold components loaded eagerly
import Navbar from './components/Navbar';
import Hero from './components/Hero';

// Below-the-fold components lazy loaded
const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Experience = lazy(() => import('./components/Experience'));
const Certifications = lazy(() => import('./components/Certifications'));
const Contact = lazy(() => import('./components/Contact'));

// Desktop-only components lazy loaded
const CustomCursor = lazy(() => import('./components/CustomCursor'));
const BackgroundParticles = lazy(() => import('./components/BackgroundParticles'));

export default function App() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const desktop = window.innerWidth >= 1024;
    setIsDesktop(desktop);

    if (!desktop) return;

    // Initialize Lenis smooth scroll only on desktop
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative bg-forest min-h-screen selection:bg-mustard selection:text-forest-deep overflow-hidden">
      {/* Film Grain Texture Overlay — hidden on mobile via CSS */}
      <div className="film-grain" />

      {/* Desktop-only: Background Particles & Custom Cursor */}
      {isDesktop && (
        <Suspense fallback={null}>
          <BackgroundParticles />
          <CustomCursor />
        </Suspense>
      )}

      {/* Global Minimal Floating Navbar */}
      <Navbar />

      {/* Page Sections */}
      <main>
        {/* Hero Section — critical, loaded eagerly */}
        <Hero />

        {/* Below-the-fold sections lazy loaded */}
        <Suspense fallback={<div className="min-h-screen" />}>
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Certifications />
          <Contact />
        </Suspense>
      </main>
    </div>
  );
}
