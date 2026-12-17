import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.skill-group-card', {
        y: 18,
        opacity: 0,
        duration: 0.4,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  const projectMap = Object.fromEntries(profile.projects.map((p) => [p.id, p]));

  const selectSkill = (groupCode, item) => {
    const key = `${groupCode}:${item.name}`;
    setSelectedSkill({ key, groupCode, ...item });
  };

  return (
    <section id="skills" className="section-padding">
      <div className="container">
        <SectionTitle
          eyebrow={profile.copy.skillsEyebrow}
          title={profile.copy.skillsTitle}
          description={profile.copy.skillsDescription}
        />

        <div ref={gridRef} className="skills-grid">
          {profile.skills.map((group) => (
            <article className="tactical-panel skill-group-card" key={group.code}>
              <div className="d-flex justify-content-between align-items-center gap-2">
                <h3 className="h4 mb-0">{group.title}</h3>
                <span className="mono-label gold-text">{group.code}</span>
              </div>

              <div className="skill-chip-list">
                {group.items.map((item) => {
                  const key = `${group.code}:${item.name}`;
                  const isActive = selectedSkill?.key === key;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      className={`skill-evidence-btn ${isActive ? 'is-active' : ''}`}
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
                <div className="skill-evidence-drawer" aria-live="polite">
                  <div className="mono-label arc-text mb-1">
                    {selectedSkill.name} — {group.isFamiliar ? 'Familiarity' : 'Used in'}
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
                            className="btn btn-outline-light btn-sm"
                          >
                            {proj.missionId}: {proj.title}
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
