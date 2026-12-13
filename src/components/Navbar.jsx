import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import profile from '../data/profile.js';
import Icon from './Icon.jsx';

export default function Navbar({ onOpenPalette, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track Home vs #about vs #skills using IntersectionObserver
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return undefined;
    }

    const aboutEl = document.getElementById('about');
    const skillsEl = document.getElementById('skills');
    const sections = [aboutEl, skillsEl].filter(Boolean);

    if (!sections.length) {
      setActiveSection('home');
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        } else if (window.scrollY < 260) {
          setActiveSection('home');
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    const onTopCheck = () => {
      if (window.scrollY < 260) setActiveSection('home');
    };
    window.addEventListener('scroll', onTopCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onTopCheck);
    };
  }, [location.pathname]);

  const handleNavClick = (event, path) => {
    setMenuOpen(false);
    if (path === '/') {
      if (location.pathname === '/') {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    if (path.startsWith('/#')) {
      event.preventDefault();
      const targetId = path.slice(2);
      if (location.pathname === '/') {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        window.setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      }
    }
  };

  const isNavActive = (path) => {
    if (path === '/') {
      return location.pathname === '/' && activeSection === 'home';
    }
    if (path.startsWith('/#')) {
      const id = path.slice(2);
      return location.pathname === '/' && activeSection === id;
    }
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container">
        <nav className="navbar-inner" aria-label="Main navigation">
          <Link
            className="navbar-brand-hud"
            to="/"
            onClick={(e) => handleNavClick(e, '/')}
            title={profile.name}
          >
            <img
              src={profile.avatarImage}
              alt={`${profile.name} avatar`}
              width="36"
              height="36"
              className="navbar-avatar"
            />
            <span className="brand-text-wrap">
              <span className="brand-name">{profile.shortName}</span>
              <span className="brand-sub mono-label">Python &amp; Full-Stack</span>
            </span>
          </Link>

          <ul className="nav-links-desktop">
            {profile.navigation.map((item) => {
              const active = isNavActive(item.path);
              return (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    onClick={(e) => handleNavClick(e, item.path)}
                    className={`nav-hud-link ${active ? 'active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="nav-right-controls">
            <button
              type="button"
              className="nav-utility-btn"
              onClick={onOpenPalette}
              aria-label="Open quick jump command palette"
            >
              <Icon name="command" size={14} />
              <span className="d-none d-sm-inline">Quick jump</span>
              <kbd className="command-kbd d-none d-xl-inline">Ctrl+K</kbd>
            </button>

            <button
              type="button"
              className="nav-utility-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'editorial' ? 'Dark Marvel' : 'Editorial Light'} theme`}
              title={`Theme: ${theme === 'editorial' ? 'Editorial' : 'Stark Dark'}`}
            >
              <Icon name={theme === 'editorial' ? 'moon' : 'sun'} size={15} />
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <Icon name={menuOpen ? 'x' : 'menu'} size={20} />
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div id="mobile-nav-drawer" className="mobile-nav-drawer">
            <ul className="mobile-nav-list">
              {profile.navigation.map((item) => {
                const active = isNavActive(item.path);
                return (
                  <li key={item.label}>
                    <Link
                      to={item.path}
                      onClick={(e) => handleNavClick(e, item.path)}
                      className={`mobile-nav-link ${active ? 'active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                    >
                      <span className="mono-label accent-text">[{item.code}]</span>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mobile-drawer-footer">
              <a
                href={profile.resume}
                download="Sudinesh_Reddy_Vuluvala_Resume.pdf"
                className="btn btn-accent w-100"
              >
                <Icon name="download" size={16} />
                <span>{profile.copy.downloadResume}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
