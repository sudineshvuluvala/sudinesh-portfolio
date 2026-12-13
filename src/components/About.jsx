import { Link } from 'react-router-dom';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';
import TerminalCard from './TerminalCard.jsx';
import Icon from './Icon.jsx';

export default function About() {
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
                  className={idx === profile.aboutParagraphs.length - 1 ? 'mb-0 secondary-text' : 'secondary-text'}
                >
                  {paragraph}
                </p>
              ))}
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
            <div className="tactical-panel p-3">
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
