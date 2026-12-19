import { Link } from 'react-router-dom';
import profile from '../data/profile.js';
import Icon from './Icon.jsx';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="band-ink site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="d-flex align-items-center gap-2 mb-2">
              <span
                className="monogram-badge"
                style={{ backgroundColor: 'var(--cobalt)', color: 'var(--soft-white)' }}
              >
                {profile.monogram}
              </span>
              <span className="brand-wordmark">{profile.brand}</span>
            </div>
            <p className="secondary-text mb-1" style={{ fontSize: '15px' }}>
              {profile.name} · {profile.headline}
            </p>
            <p className="secondary-text mb-0" style={{ fontSize: '14px', maxWidth: '420px' }}>
              {profile.footer.tagline}
            </p>
          </div>

          <div>
            <span className="mono-label">Navigation</span>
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
            <span className="mono-label">Connect</span>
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
              <li>
                <a href={profile.resume} download="Sudinesh_Reddy_Vuluvala_Resume.pdf">
                  Download Resume (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="mono-label">
            &copy; {new Date().getFullYear()} {profile.footer.copyright} · {profile.brand}
          </span>
          <button type="button" className="btn btn-outline-surface btn-sm" onClick={scrollToTop}>
            <Icon name="arrowUp" size={14} />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
