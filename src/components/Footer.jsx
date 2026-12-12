import { Link } from 'react-router-dom';
import profile from '../data/profile.js';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      {/* Mission Complete Closing Banner */}
      <div className="mission-complete-band">
        <div className="container">
          <div className="tactical-panel mission-complete-panel">
            <span className="hud-bracket tl" aria-hidden="true" />
            <span className="hud-bracket tr" aria-hidden="true" />
            <span className="hud-bracket bl" aria-hidden="true" />
            <span className="hud-bracket br" aria-hidden="true" />
            <div className="mission-complete-scan" aria-hidden="true" />

            <div className="row align-items-center g-4">
              <div className="col-lg-8">
                <span className="mono-label accent-text">// OPERATION COMPLETE</span>
                <h2 className="mission-complete-title mt-2 mb-2">
                  THANK YOU FOR REVIEWING MY DOSSIER
                </h2>
                <p className="mb-0 mono-label">{profile.footer.copyright}</p>
              </div>
              <div className="col-lg-4 d-flex flex-wrap justify-content-lg-end gap-2">
                <Link to="/contact" className="btn btn-accent magnetic-btn">
                  INITIATE CONTACT
                  <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
                </Link>
                <a
                  href={profile.resume}
                  download="Sudinesh_Reddy_Vuluvala_Resume.pdf"
                  className="btn btn-outline-light"
                >
                  RESUME PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="footer-grid">
          <div>
            <Link className="footer-brand" to="/">
              {profile.shortName}
            </Link>
            <p className="footer-tagline">{profile.footer.tagline}</p>
          </div>

          <div>
            <span className="footer-heading">NAVIGATION</span>
            <ul className="footer-nav-list">
              <li>
                <Link to="/">Dossier</Link>
              </li>
              <li>
                <Link to="/projects">Missions</Link>
              </li>
              <li>
                <Link to="/experience">Service Record</Link>
              </li>
              <li>
                <Link to="/certifications">Training</Link>
              </li>
              <li>
                <Link to="/education">Education</Link>
              </li>
              <li>
                <Link to="/contact">Comms</Link>
              </li>
            </ul>
          </div>

          <div>
            <span className="footer-heading">LINKS</span>
            <div className="footer-socials">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
              >
                <i className="bi bi-github" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <i className="bi bi-linkedin" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send email"
                title="Email"
              >
                <i className="bi bi-envelope" />
              </a>
              <a
                href={profile.resume}
                download="Sudinesh_Reddy_Vuluvala_Resume.pdf"
                aria-label="Download resume"
                title="Download Resume"
              >
                <i className="bi bi-file-earmark-arrow-down" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {profile.footer.copyright}
          </span>
          <button
            type="button"
            className="back-to-top-btn"
            onClick={scrollToTop}
            aria-label="Return to top"
          >
            RETURN TO TOP <i className="bi bi-arrow-up ms-1" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
