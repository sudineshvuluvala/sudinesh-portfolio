import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';
import Icon from './Icon.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function Experience({ limit }) {
  const internships =
    typeof limit === 'number' ? profile.internships.slice(0, limit) : profile.internships;

  const [selectedId, setSelectedId] = useState(internships[0]?.id || '');
  const [expandedIds, setExpandedIds] = useState(() =>
    internships[0]?.id ? { [internships[0].id]: true } : {}
  );
  const timelineRef = useRef(null);
  const lineFillRef = useRef(null);

  const certMap = Object.fromEntries(profile.certifications.map((c) => [c.id, c]));

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      if (lineFillRef.current) {
        gsap.fromTo(
          lineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 75%',
              end: 'bottom 65%',
              scrub: 0.5,
            },
          }
        );
      }

      gsap.from('.timeline-item', {
        x: -14,
        opacity: 0,
        duration: 0.4,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, timelineRef);

    return () => ctx.revert();
  }, [internships.length]);

  const toggleExpand = (id) => {
    setSelectedId(id);
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="section-padding">
      <div className="container">
        <SectionTitle
          eyebrow={profile.copy.experienceEyebrow}
          title={profile.copy.experienceTitle}
          description={profile.copy.experienceDescription}
        />

        <div className="filter-bar mb-4" role="tablist" aria-label="Select internship">
          {internships.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selectedId === item.id}
              className={`filter-btn ${selectedId === item.id ? 'active' : ''}`}
              onClick={() => {
                setSelectedId(item.id);
                setExpandedIds((prev) => ({ ...prev, [item.id]: true }));
              }}
            >
              {item.code} · {item.role}
            </button>
          ))}
        </div>

        <div ref={timelineRef} className="timeline timeline-with-rail">
          <div className="timeline-track-line" aria-hidden="true">
            <div ref={lineFillRef} className="timeline-progress-fill" />
          </div>

          {internships.map((item) => {
            const linkedCert = item.certificateId ? certMap[item.certificateId] : null;
            const isSelected = selectedId === item.id;
            const isExpanded = Boolean(expandedIds[item.id]);

            return (
              <div
                className={`timeline-item ${isSelected ? 'is-focused' : ''}`}
                key={item.id}
              >
                <div className="timeline-marker" aria-hidden="true">
                  <span>{item.code?.replace('SVC-', '') || '•'}</span>
                </div>

                <article
                  className={`tactical-panel timeline-card ${isSelected ? 'is-active' : ''}`}
                  onClick={() => toggleExpand(item.id)}
                >
                  <span className="hud-bracket tl" aria-hidden="true" />
                  <span className="hud-bracket br" aria-hidden="true" />

                  <div className="timeline-topline">
                    <span className="mono-label arc-text">{item.period}</span>
                    <span className="mono-label gold-text">
                      {item.code}
                      {item.duration ? ` · ${item.duration}` : ''}
                    </span>
                  </div>

                  <h3 className="h4 mb-1">{item.role}</h3>
                  <div className="secondary-text fw-semibold mb-2">{item.organization}</div>

                  <div className={isExpanded ? 'd-block' : 'd-none d-md-block'}>
                    {Array.isArray(item.bullets) && item.bullets.length > 0 ? (
                      <ul className="project-highlights mb-3">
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
                          <span className="skill-tag" key={skill}>
                            {skill}
                          </span>
                        ))}
                      </div>

                      {linkedCert && (
                        <Link
                          to={`/certifications?cert=${linkedCert.id}`}
                          className="btn btn-outline-light btn-sm"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Icon name="award" size={14} />
                          <span>View certificate</span>
                        </Link>
                      )}
                    </div>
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

        {typeof limit === 'number' && profile.internships.length > limit && (
          <div className="section-action">
            <Link to="/experience" className="btn btn-outline-light">
              <span>View all {profile.internships.length} internships</span>
              <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
