import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import CommandPalette from '../components/CommandPalette.jsx';
import MouseSpotlight from '../components/MouseSpotlight.jsx';

export default function MainLayout() {
  const { pathname, hash } = useLocation();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const progressRef = useRef(null);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  useEffect(() => {
    const onScroll = () => {
      if (!progressRef.current) return;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      progressRef.current.style.width = `${pct.toFixed(1)}%`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="app-shell">
      <MouseSpotlight />
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="reading-progress-track" aria-hidden="true">
        <div ref={progressRef} className="reading-progress-fill" />
      </div>

      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      <main id="main" className="main-content" tabIndex={-1}>
        <Outlet />
      </main>

      <Footer />

      <CommandPalette isOpen={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}
