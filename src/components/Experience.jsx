import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function Experience({ limit }) {
  const internships =
    typeof limit === 'number'
      ? profile.internships.slice(0, limit)
      : profile.internships;

  const [selectedId, setSelectedId] = useState(internships[0]?.id || '');
  const [expandedIds, setExpandedIds] = useState(() =>
    internships[0]?.id ? { [internships[0].id]: true } : {}
  );
  const timelineRef = useRef(null);
  const lineFillRef = useRef(null);

  const toggleExpand = (id) => {
    setSelectedId(id);
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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
        x: -16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.1,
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

  return (
    <section id="experience" className="section-padding">
      <div className="container">
        <SectionTitle
          eyebrow={profile.copy.experienceEyebrow}
          title={profile.copy.experienceTitle}
          description={profile.copy.experienceDescription}
        />

        <div className="filter-bar" role="tablist" aria-label="Select service record entry">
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

        <div ref={timelineRef} className="timeline">
          <div className="timeline-track-line" aria-hidden="true">
            <div ref={lineFillRef} className="timeline-progress-fill" />
          </div>

          {internships.map((item) => {
            const isSelected = selectedId === item.id;
            const isExpanded = Boolean(expandedIds[item.id]);
            return (
              <article
                className={`timeline-item ${isSelected ? 'is-focused' : ''}`}
                key={item.id}
              >
                <div className="timeline-marker" aria-hidden="true">
                  <span>{item.code?.replace('SVC-', '') || '•'}</span>
                </div>
                <div
                  className={`tactical-panel timeline-card ${
                    isSelected ? 'is-active' : ''
                  }`}
                  onClick={() => toggleExpand(item.id)}
                >
                  <span className="hud-bracket tl" aria-hidden="true" />
                  <span className="hud-bracket br" aria-hidden="true" />

                  <div className="timeline-topline">
                    <span className="timeline-period">{item.period}</span>
                    <div className="d-flex align-items-center gap-2">
                      <span className="mono-label">{item.code}</span>
                      {item.duration && (
                        <span className="timeline-duration">{item.duration}</span>
                      )}
                    </div>
                  </div>

                  <h3>{item.role}</h3>
                  <h4>{item.organization}</h4>

                  <div className={isExpanded ? 'd-block' : 'd-none d-md-block'}>
                    <p>{item.description}</p>

                    <div className="tag-list">
                      {item.skills.map((skill) => (
                        <span className="skill-tag" key={skill}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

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
                      {isExpanded ? 'HIDE DETAILS' : 'VIEW RESPONSIBILITIES'}
                      <i
                        className={`bi ${isExpanded ? 'bi-chevron-up' : 'bi-chevron-down'}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {typeof limit === 'number' && profile.internships.length > limit && (
          <div className="section-action">
            <Link to="/experience" className="btn btn-outline-light magnetic-btn">
              VIEW ALL {profile.internships.length} SERVICE RECORDS
              <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
