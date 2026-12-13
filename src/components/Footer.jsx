import { Link } from 'react-router-dom';
import profile from '../data/profile.js';
import Icon from './Icon.jsx';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="tactical-panel mission-complete-panel">
          <span className="hud-bracket tl" aria-hidden="true" />
          <span className="hud-bracket tr" aria-hidden="true" />
          <span className="hud-bracket bl" aria-hidden="true" />
          <span className="hud-bracket br" aria-hidden="true" />

          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="mono-label gold-text">// End of dossier</span>
              <h2 className="h3 mt-2 mb-1">Interested in working together?</h2>
              <p className="secondary-text mb-0">{profile.footer.tagline}</p>
            </div>
            <div className="col-lg-5 d-flex flex-wrap justify-content-lg-end gap-2">
              <Link to="/contact" className="btn btn-accent">
                <span>Contact me</span>
                <Icon name="arrowRight" size={16} />
              </Link>
              <a
                href={profile.resume}
                download="Sudinesh_Reddy_Vuluvala_Resume.pdf"
                className="btn btn-outline-light"
              >
                <Icon name="download" size={16} />
                <span>Resume</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-grid">
          <div>
            <Link className="brand-name" to="/" style={{ color: 'var(--text-primary)' }}>
              {profile.shortName}
            </Link>
            <p className="secondary-text mt-2 mb-0" style={{ fontSize: '14px' }}>
              {profile.headline} · {profile.location}
            </p>
          </div>

          <div>
            <span className="mono-label gold-text">Navigation</span>
            <ul className="footer-nav-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/experience">Experience</Link></li>
              <li><Link to="/certifications">Certifications</Link></li>
              <li><Link to="/education">Education</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <span className="mono-label gold-text">Links</span>
            <ul className="footer-nav-list">
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="mono-label">
            &copy; {new Date().getFullYear()} {profile.footer.copyright}
          </span>
          <button type="button" className="btn btn-ghost btn-sm" onClick={scrollToTop}>
            <Icon name="arrowUp" size={14} />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
