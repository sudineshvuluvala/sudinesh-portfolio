import { Link } from 'react-router-dom';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';
import Icon from './Icon.jsx';

export default function About() {
  return (
    <section id="about" className="band-white section-padding">
      <div className="container">
        <SectionTitle
          eyebrow={profile.copy.aboutEyebrow}
          title={profile.copy.aboutTitle}
          description={profile.secondaryHeadline}
        />

        <div className="about-grid">
          <div className="d-grid gap-4">
            <div className="editorial-card p-4">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={paragraph}
                  className={idx === profile.aboutParagraphs.length - 1 ? 'mb-0 secondary-text' : 'secondary-text'}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="editorial-card p-4" aria-label="Education timeline">
              <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <div>
                  <span className="mono-label">{profile.copy.educationEyebrow}</span>
                  <h3 className="h4 mt-1 mb-0">{profile.copy.educationTitle}</h3>
                </div>
                <Link to="/education" className="btn btn-ghost-surface btn-sm">
                  <span>Full Timeline</span>
                  <Icon name="arrowRight" size={14} />
                </Link>
              </div>

              <div className="d-grid gap-3">
                {profile.education.map((edu) => (
                  <div
                    key={edu.id}
                    style={{
                      padding: '14px 16px',
                      border: '1px solid var(--surface-border)',
                      backgroundColor: 'var(--soft-white)',
                    }}
                  >
                    <div className="d-flex justify-content-between flex-wrap gap-2">
                      <span className="mono-label accent-cobalt">{edu.period}</span>
                      <span className="mono-label">{edu.code}</span>
                    </div>
                    <h4 className="h5 mt-1 mb-1">{edu.qualification}</h4>
                    <div className="secondary-text" style={{ fontSize: '14px' }}>
                      {edu.specialization ? `${edu.specialization} · ` : ''}
                      {edu.institution}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <figure className="hero-portrait-card mb-0">
            <img
              src={profile.heroImage}
              srcSet="/hero-640.webp 640w, /hero-960.webp 960w, /hero.webp 1200w"
              sizes="(max-width: 991px) 100vw, 440px"
              alt={`${profile.name} portrait`}
              width="640"
              height="400"
              loading="lazy"
              className="hero-portrait-img"
              style={{ height: '320px' }}
            />
            <figcaption className="hero-portrait-caption">
              <span className="mono-label" style={{ color: 'var(--ink)' }}>
                {profile.name}
              </span>
              <span className="mono-label" style={{ color: 'var(--cobalt)' }}>
                B.Tech CSE · 2026
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
