import { useState } from 'react';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';
import Icon from './Icon.jsx';

export default function Education() {
  const [activeId, setActiveId] = useState(profile.education[0]?.id || 'btech');
  const [expandedIds, setExpandedIds] = useState(() =>
    profile.education[0]?.id ? { [profile.education[0].id]: true } : {}
  );

  const toggleExpand = (id) => {
    setActiveId(id);
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="education" className="section-padding">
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
              onClick={() => {
                setActiveId(item.id);
                setExpandedIds((prev) => ({ ...prev, [item.id]: true }));
              }}
            >
              {item.code} · {item.period}
            </button>
          ))}
        </div>

        <div className="timeline timeline-with-rail">
          <div className="timeline-track-line" aria-hidden="true">
            <div className="timeline-progress-fill" />
          </div>

          {profile.education.map((item, idx) => {
            const isSelected = activeId === item.id;
            const isExpanded = Boolean(expandedIds[item.id]);
            return (
              <div
                className={`timeline-item ${isSelected ? 'is-focused' : ''}`}
                key={item.id}
              >
                <div className="timeline-marker" aria-hidden="true">
                  <span>{item.code?.replace('EDU-', '') || idx + 1}</span>
                </div>

                <article
                  className={`tactical-panel timeline-card ${isSelected ? 'is-active' : ''}`}
                  onClick={() => toggleExpand(item.id)}
                >
                  <span className="hud-bracket tl" aria-hidden="true" />
                  <span className="hud-bracket br" aria-hidden="true" />

                  <div className="timeline-topline">
                    <span className="mono-label arc-text">{item.period}</span>
                    <span className="mono-label gold-text">{item.code}</span>
                  </div>

                  <div className="d-flex align-items-center gap-2 mb-1">
                    <Icon name={idx === 0 ? 'award' : 'book'} size={18} />
                    <h3 className="h4 mb-0">{item.qualification}</h3>
                  </div>

                  {item.specialization && (
                    <div className="gold-text fw-semibold mb-1" style={{ fontSize: '15px' }}>
                      {item.specialization}
                    </div>
                  )}

                  <div className="secondary-text fw-semibold">
                    {item.institution}
                    {item.affiliation ? ` · ${item.affiliation}` : ''}
                  </div>

                  <div className={isExpanded ? 'd-block' : 'd-none d-md-block'}>
                    <p className="secondary-text mt-2 mb-0">{item.description}</p>
                  </div>

                  <div className="mt-3 d-md-none">
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      aria-expanded={isExpanded}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleExpand(item.id);
                      }}
                    >
                      <span>{isExpanded ? 'Hide details' : 'View details'}</span>
                      <Icon name={isExpanded ? 'chevronUp' : 'chevronDown'} size={14} />
                    </button>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
