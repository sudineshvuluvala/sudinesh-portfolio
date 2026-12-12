import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import TacticalBackground from '../components/tactical/TacticalBackground.jsx';
import TacticalParticles from '../components/tactical/TacticalParticles.jsx';
import TacticalCursor from '../components/tactical/TacticalCursor.jsx';
import TacticalPreloader from '../components/tactical/TacticalPreloader.jsx';
import TacticalTransition from '../components/tactical/TacticalTransition.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function MainLayout() {
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    let rafId = null;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    // Refresh ScrollTrigger after route change
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(t);
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <TacticalPreloader />
      <TacticalBackground />
      <TacticalParticles />
      <TacticalCursor />
      <TacticalTransition />
      <Navbar />
      <main className="site-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
