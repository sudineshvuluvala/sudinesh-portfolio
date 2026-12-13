import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import CommandPalette from '../components/CommandPalette.jsx';
import TacticalBackground from '../components/tactical/TacticalBackground.jsx';
import TacticalCursor from '../components/tactical/TacticalCursor.jsx';
import TacticalParticles from '../components/tactical/TacticalParticles.jsx';
import TacticalPreloader from '../components/tactical/TacticalPreloader.jsx';

const THEME_KEY = 'sudinesh_portfolio_theme';

export default function MainLayout() {
  const { pathname, hash } = useLocation();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      return saved === 'editorial' ? 'editorial' : 'marvel';
    } catch {
      return 'marvel';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage failures
    }
  }, [theme]);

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
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'editorial' ? 'marvel' : 'editorial'));
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <TacticalPreloader />
      <TacticalBackground />
      <TacticalParticles />
      <TacticalCursor />

      <Navbar
        onOpenPalette={() => setPaletteOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main" className="main-content" tabIndex={-1}>
        <Outlet />
      </main>

      <Footer />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}
