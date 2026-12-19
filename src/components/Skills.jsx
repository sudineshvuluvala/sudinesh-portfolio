import { useState } from 'react';
import { Link } from 'react-router-dom';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(null);
  const projectMap = Object.fromEntries(profile.projects.map((p) => [p.id, p]));

  const selectSkill = (groupCode, item) => {
    const key = `${groupCode}:${item.name}`;
    setSelectedSkill({ key, groupCode, ...item });
  };

  return (
    <section id="skills" className="band-paper section-padding">
      <div className="container">
        <SectionTitle
          eyebrow={profile.copy.skillsEyebrow}
          title={profile.copy.skillsTitle}
          description={profile.copy.skillsDescription}
        />

        <div className="skills-index-grid">
          {profile.skills.map((group) => (
            <article className="editorial-card skill-category-card" key={group.code}>
              <div className="d-flex justify-content-between align-items-center gap-2 mb-3">
                <h3 className="h4 mb-0">{group.title}</h3>
                <span className="mono-label accent-cobalt">{group.code}</span>
              </div>

              <div className="d-flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const key = `${group.code}:${item.name}`;
                  const isActive = selectedSkill?.key === key;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      className={`skill-chip-btn ${isActive ? 'is-active' : ''}`}
                      aria-expanded={isActive}
                      onMouseEnter={() => selectSkill(group.code, item)}
                      onFocus={() => selectSkill(group.code, item)}
                      onClick={() => selectSkill(group.code, item)}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>

              {selectedSkill?.groupCode === group.code && (
                <div className="skill-evidence-box" aria-live="polite">
                  <div className="mono-label accent-cobalt mb-1">
                    {selectedSkill.name} — Verified Usage
                  </div>
                  {selectedSkill.usedIn?.length > 0 ? (
                    <div className="d-flex flex-wrap gap-2 mt-2">
                      {selectedSkill.usedIn.map((pid) => {
                        const proj = projectMap[pid];
                        if (!proj) return null;
                        return (
                          <Link
                            key={pid}
                            to={`/projects/${proj.id}`}
                            className="btn btn-outline-surface btn-sm"
                          >
                            {proj.title}
                          </Link>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="secondary-text" style={{ fontSize: '14px' }}>
                      {selectedSkill.evidence || 'Documented in training and coursework.'}
                    </div>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
