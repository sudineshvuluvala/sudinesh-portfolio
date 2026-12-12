import { useState } from 'react';
import { Link } from 'react-router-dom';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';

export default function Education({ compact = false }) {
  const entries = compact ? profile.education.slice(0, 1) : profile.education;
  const [activeId, setActiveId] = useState(entries[0]?.id || 'btech');
  const [expandedIds, setExpandedIds] = useState(() =>
    entries[0]?.id ? { [entries[0].id]: true } : {}
  );

  const toggleExpand = (id) => {
    setActiveId(id);
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="education" className="section-padding section-alt">
      <div className="container">
        <SectionTitle
          eyebrow={profile.copy.educationEyebrow}
          title={profile.copy.educationTitle}
          description={profile.copy.educationDescription}
        />

        {!compact && entries.length > 1 && (
          <div className="filter-bar" role="tablist" aria-label="Academic milestones">
            {entries.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeId === item.id}
                className={`filter-btn ${activeId === item.id ? 'active' : ''}`}
                onClick={() => setActiveId(item.id)}
              >
                {item.period} · {item.qualification}
              </button>
            ))}
          </div>
        )}

        <div className="education-list">
          {entries.map((item, index) => {
            const isFocused = !compact && activeId === item.id;
            const isExpanded = compact || Boolean(expandedIds[item.id]);
            return (
              <article
                className={`tactical-panel education-card ${
                  isFocused ? 'is-active' : ''
                }`}
                key={item.id}
                onClick={() => toggleExpand(item.id)}
              >
                <span className="hud-bracket tl" aria-hidden="true" />
                <span className="hud-bracket br" aria-hidden="true" />

                <div className="education-icon">
                  <i
                    className={`bi ${index === 0 ? 'bi-mortarboard' : 'bi-book'}`}
                    aria-hidden="true"
                  />
                </div>

                <div className="education-info">
                  <div className="education-meta">
                    <span className="timeline-period">{item.period}</span>
                    <span className="mono-label">{item.code}</span>
                  </div>

                  <h3>{item.qualification}</h3>
                  {item.specialization && <h4>{item.specialization}</h4>}
                  <p className="education-institution">{item.institution}</p>
                  {item.affiliation && (
                    <p className="education-affiliation">{item.affiliation}</p>
                  )}
                  <p
                    className={`education-description ${
                      isExpanded ? 'd-block' : 'd-none d-md-block'
                    }`}
                  >
                    {item.description}
                  </p>

                  {!compact && (
                    <div className="mt-3 d-md-none">
                      <button
                        type="button"
                        className="expand-toggle-btn"
                        aria-expanded={isExpanded}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleExpand(item.id);
                        }}
                      >
                        {isExpanded ? 'HIDE DETAILS' : 'VIEW QUALIFICATION DETAILS'}
                        <i
                          className={`bi ${isExpanded ? 'bi-chevron-up' : 'bi-chevron-down'}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {compact && profile.education.length > 1 && (
          <div className="section-action">
            <Link to="/education" className="btn btn-outline-light magnetic-btn">
              VIEW FULL ACADEMIC TIMELINE
              <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
