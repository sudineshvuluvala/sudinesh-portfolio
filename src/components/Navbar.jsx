import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import profile from '../data/profile.js';

export default function Navbar() {
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => setExpanded(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 14);
      if (progressRef.current) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
        progressRef.current.style.width = `${pct.toFixed(1)}%`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  const handleNavClick = (e, path) => {
    closeMenu();
    if (path.startsWith('/#')) {
      e.preventDefault();
      const targetId = path.replace('/#', '');
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 160);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className={`site-header sticky-top ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressRef} className="scroll-progress-bar" />
      </div>

      <div className="container">
        <nav className="navbar navbar-expand-lg site-navbar" aria-label="Operator Navigation">
          <Link
            className="navbar-brand brand-mark"
            to="/"
            onClick={closeMenu}
            title="Sudinesh Reddy Vuluvala"
            aria-label="Sudinesh Reddy Vuluvala — Home"
          >
            <img
              src={profile.profileImage}
              alt="Sudinesh Reddy Vuluvala"
              className="navbar-avatar"
            />
            <span className="brand-name">{profile.shortName}</span>
          </Link>

          <button
            className="navbar-toggler d-lg-none"
            type="button"
            aria-controls="portfolio-navigation"
            aria-expanded={expanded}
            aria-label="Toggle navigation"
            onClick={() => setExpanded(!expanded)}
          >
            <i className={`bi ${expanded ? 'bi-x-lg' : 'bi-list'}`} />
          </button>

          <div
            id="portfolio-navigation"
            className={`collapse navbar-collapse ${expanded ? 'show' : ''}`}
          >
            <div className="navbar-nav mx-auto align-items-lg-center">
              {profile.navigation.map((item) => {
                const isHash = item.path.startsWith('/#');
                if (isHash) {
                  const isActiveHash =
                    location.pathname === '/' &&
                    location.hash === item.path.replace('/', '');
                  return (
                    <a
                      key={item.path}
                      href={item.path}
                      onClick={(e) => handleNavClick(e, item.path)}
                      className={`nav-link${isActiveHash ? ' active' : ''}`}
                    >
                      <span className="nav-code">[{item.code}]</span>
                      <span>{item.label}</span>
                    </a>
                  );
                }
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    onClick={closeMenu}
                    className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                  >
                    <span className="nav-code">[{item.code}]</span>
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>

            <div className="navbar-actions d-flex align-items-center gap-3">
              <span className="hud-status-badge d-none d-xl-inline-flex">
                <span className="hud-status-dot" aria-hidden="true" />
                {profile.availability}
              </span>

              <a
                className="btn btn-accent btn-sm navbar-cta magnetic-btn"
                href={profile.resume}
                download="Sudinesh_Reddy_Vuluvala_Resume.pdf"
                title="Download Resume PDF"
              >
                <i className="bi bi-download me-1" aria-hidden="true" />
                RESUME
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
