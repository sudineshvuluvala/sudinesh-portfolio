import { useState } from 'react';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';
import Icon from './Icon.jsx';

export default function Education() {
  const [activeId, setActiveId] = useState(profile.education[0]?.id || 'btech');

  const handleCardMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--card-x', `${(e.clientX - rect.left).toFixed(1)}px`);
    card.style.setProperty('--card-y', `${(e.clientY - rect.top).toFixed(1)}px`);
  };

  return (
    <section id="education" className="band-white section-padding">
      <div className="container">
        <SectionTitle
          eyebrow={profile.copy.educationEyebrow}
          title={profile.copy.educationTitle}
          description={profile.copy.educationDescription}
        />

        <div className="filter-bar mb-4" role="tablist" aria-label="Academic milestones">
          {profile.education.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeId === item.id}
              className={`filter-btn ${activeId === item.id ? 'active' : ''}`}
              onClick={() => setActiveId(item.id)}
            >
              {item.code} · {item.period}
            </button>
          ))}
        </div>

        <div className="timeline-list">
          {profile.education.map((item, idx) => (
            <article
              className="editorial-card editorial-card-interactive interactive-surface timeline-entry"
              key={item.id}
              style={activeId === item.id ? { borderColor: 'var(--cobalt)' } : undefined}
              onPointerMove={handleCardMove}
              onClick={() => setActiveId(item.id)}
            >
              <div className="d-flex flex-wrap justify-content-between gap-2 mb-2">
                <span className="mono-label accent-cobalt">{item.period}</span>
                <span className="mono-label">{item.code}</span>
              </div>

              <div className="d-flex align-items-center gap-2 mb-1">
                <Icon name={idx === 0 ? 'award' : 'book'} size={18} />
                <h3 className="h4 mb-0">{item.qualification}</h3>
              </div>

              {item.specialization && (
                <div className="accent-cobalt fw-semibold mb-1" style={{ fontSize: '15px' }}>
                  {item.specialization}
                </div>
              )}

              <div className="secondary-text fw-semibold">
                {item.institution}
                {item.affiliation ? ` · ${item.affiliation}` : ''}
              </div>

              <p className="secondary-text mt-2 mb-0">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
