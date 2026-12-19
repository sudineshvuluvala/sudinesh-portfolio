import { useState } from 'react';
import { Link } from 'react-router-dom';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';
import Icon from './Icon.jsx';

export default function Experience({ limit }) {
  const internships =
    typeof limit === 'number' ? profile.internships.slice(0, limit) : profile.internships;

  const [selectedId, setSelectedId] = useState(internships[0]?.id || '');
  const certMap = Object.fromEntries(profile.certifications.map((c) => [c.id, c]));

  const handleCardMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--card-x', `${(e.clientX - rect.left).toFixed(1)}px`);
    card.style.setProperty('--card-y', `${(e.clientY - rect.top).toFixed(1)}px`);
  };

  return (
    <section id="experience" className="band-graphite section-padding">
      <div className="container">
        <SectionTitle
          eyebrow={profile.copy.experienceEyebrow}
          title={profile.copy.experienceTitle}
          description={profile.copy.experienceDescription}
        />

        <div className="filter-bar mb-4" role="tablist" aria-label="Highlight internship">
          {internships.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selectedId === item.id}
              className={`filter-btn ${selectedId === item.id ? 'active' : ''}`}
              onClick={() => setSelectedId(item.id)}
            >
              {item.code} · {item.role}
            </button>
          ))}
        </div>

        <div className="timeline-list">
          {internships.map((item) => {
            const linkedCert = item.certificateId ? certMap[item.certificateId] : null;
            return (
              <article
                className="editorial-card editorial-card-interactive interactive-surface timeline-entry"
                key={item.id}
                style={selectedId === item.id ? { borderColor: 'var(--cobalt)' } : undefined}
                onPointerMove={handleCardMove}
                onClick={() => setSelectedId(item.id)}
              >
                <div className="d-flex flex-wrap justify-content-between gap-2 mb-2">
                  <span className="mono-label" style={{ color: 'var(--coral)' }}>
                    {item.period}
                  </span>
                  <span className="mono-label">
                    {item.code}
                    {item.duration ? ` · ${item.duration}` : ''}
                  </span>
                </div>

                <h3 className="h4 mb-1">{item.role}</h3>
                <div className="secondary-text fw-semibold mb-2">{item.organization}</div>

                {Array.isArray(item.bullets) && item.bullets.length > 0 ? (
                  <ul className="secondary-text mb-3" style={{ paddingLeft: '18px' }}>
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="secondary-text mb-3">{item.description}</p>
                )}

                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                  <div className="tag-list">
                    {item.skills.map((skill) => (
                      <span className="tech-tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>

                  {linkedCert && (
                    <Link
                      to={`/certifications?cert=${linkedCert.id}`}
                      className="btn btn-outline-surface btn-sm"
                    >
                      <Icon name="award" size={14} />
                      <span>View Certificate</span>
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {typeof limit === 'number' && profile.internships.length > limit && (
          <div className="section-action">
            <Link to="/experience" className="btn btn-outline-surface">
              <span>View all {profile.internships.length} internships</span>
              <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
