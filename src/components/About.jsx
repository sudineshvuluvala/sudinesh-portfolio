import { useState } from 'react';
import { Link } from 'react-router-dom';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';
import TerminalCard from './TerminalCard.jsx';
import Icon from './Icon.jsx';

const FOCUS_PILLARS = [
  {
    id: 'fullstack',
    label: 'Python & Full-Stack',
    summary:
      'Building Django and Flask web applications, REST APIs, React frontends, and normalized MySQL/SQLite schemas.',
  },
  {
    id: 'ml',
    label: 'Applied Machine Learning',
    summary:
      'Experimenting with Scikit-learn, Pandas, NumPy, and ensemble classifiers with evaluation dashboards.',
  },
  {
    id: 'security',
    label: 'Cybersecurity & VAPT',
    summary:
      'Applying foundational network security, vulnerability assessment, CSRF/HMAC protections, and security monitoring.',
  },
];

export default function About() {
  const [activePillar, setActivePillar] = useState(FOCUS_PILLARS[0]);
  const [photoTilted, setPhotoTilted] = useState(false);

  return (
    <section id="about" className="section-padding section-alt">
      <div className="container">
        <SectionTitle
          eyebrow={profile.copy.aboutEyebrow}
          title={profile.copy.aboutTitle}
          description={profile.secondaryHeadline}
        />

        <div className="about-editorial-grid">
          <div className="d-grid gap-4">
            <div className="tactical-panel p-4">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={paragraph}
                  className={idx === profile.aboutParagraphs.length - 1 ? 'mb-3 secondary-text' : 'secondary-text'}
                >
                  {paragraph}
                </p>
              ))}

              <div className="filter-bar mb-2" role="tablist" aria-label="Core focus areas">
                {FOCUS_PILLARS.map((pillar) => (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={activePillar.id === pillar.id}
                    className={`filter-btn ${activePillar.id === pillar.id ? 'active' : ''}`}
                    onClick={() => setActivePillar(pillar)}
                  >
                    {pillar.label}
                  </button>
                ))}
              </div>
              <div className="skill-evidence-drawer" aria-live="polite">
                <div className="mono-label arc-text mb-1">{activePillar.label}</div>
                <div className="secondary-text" style={{ fontSize: '14px' }}>
                  {activePillar.summary}
                </div>
              </div>
            </div>

            <div className="tactical-panel p-4" aria-label="Education timeline">
              <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <div>
                  <span className="mono-label gold-text">{profile.copy.educationEyebrow}</span>
                  <h3 className="h4 mt-1 mb-0">{profile.copy.educationTitle}</h3>
                </div>
                <Link to="/education" className="btn btn-ghost btn-sm">
                  Full page
                  <Icon name="arrowRight" size={14} />
                </Link>
              </div>

              <div className="compact-edu-list">
                {profile.education.map((edu) => (
                  <div className="compact-edu-item" key={edu.id}>
                    <div className="d-flex justify-content-between flex-wrap gap-2">
                      <span className="mono-label arc-text">{edu.period}</span>
                      <span className="mono-label">{edu.code}</span>
                    </div>
                    <h3>{edu.qualification}</h3>
                    <div className="secondary-text" style={{ fontSize: '14px' }}>
                      {edu.specialization ? `${edu.specialization} · ` : ''}
                      {edu.institution}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="d-grid gap-4">
            <div
              className={`tactical-panel p-3 tactical-portrait-frame${photoTilted ? ' is-touch-tilted' : ''}`}
              style={{ maxWidth: '100%' }}
              onClick={() => setPhotoTilted((p) => !p)}
            >
              <img
                src={profile.heroImage}
                srcSet="/hero-640.webp 640w, /hero-960.webp 960w, /hero.webp 1200w"
                sizes="(max-width: 991px) 100vw, 440px"
                alt={`${profile.name} workspace portrait`}
                width="640"
                height="400"
                loading="lazy"
                className="about-banner-img"
              />
            </div>

            <TerminalCard />
          </div>
        </div>
      </div>
    </section>
  );
}
