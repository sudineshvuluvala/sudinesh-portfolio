import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const sectionRef = useRef(null);
  const navigate = useNavigate();

  const groupNames = useMemo(
    () => ['All', ...profile.skills.map((g) => g.title)],
    []
  );

  const filteredGroups = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return profile.skills
      .filter((g) => activeGroup === 'All' || g.title === activeGroup)
      .map((g) => ({
        ...g,
        items: q
          ? g.items.filter(
              (item) =>
                item.toLowerCase().includes(q) || g.title.toLowerCase().includes(q)
            )
          : g.items,
      }))
      .filter((g) => g.items.length > 0);
  }, [activeGroup, searchTerm]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.loadout-card', {
        y: 22,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="section-padding">
      <div className="container">
        <div className="section-header-row">
          <SectionTitle
            eyebrow={profile.copy.skillsEyebrow}
            title={profile.copy.skillsTitle}
            description={profile.copy.skillsDescription}
          />

          <div className="cert-search-box">
            <i className="bi bi-search" aria-hidden="true" />
            <input
              type="search"
              className="cert-search-input"
              placeholder="Search loadout (e.g. Python, Flask, Nmap)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search skills"
            />
          </div>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter loadout by system">
          {groupNames.map((name) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={activeGroup === name}
              className={`filter-btn ${activeGroup === name ? 'active' : ''}`}
              onClick={() => setActiveGroup(name)}
            >
              {name}
            </button>
          ))}
        </div>

        {filteredGroups.length === 0 ? (
          <div className="tactical-panel text-center p-4">
            <p className="mb-2">No loadout items match &quot;{searchTerm}&quot;.</p>
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              onClick={() => {
                setActiveGroup('All');
                setSearchTerm('');
              }}
            >
              RESET FILTER
            </button>
          </div>
        ) : (
          <div className="row g-4">
            {filteredGroups.map((group) => (
              <div className="col-md-6 col-lg-4" key={group.title}>
                <article className="tactical-panel loadout-card h-100">
                  <div className="loadout-scan-line" aria-hidden="true" />
                  <span className="hud-bracket tl" aria-hidden="true" />
                  <span className="hud-bracket br" aria-hidden="true" />

                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="mono-label accent-text">{group.code}</span>
                    <span className="mono-label">{group.items.length} ITEMS</span>
                  </div>

                  <div className="skill-card-header">
                    <span className="skill-card-icon">
                      <i className={`bi ${group.icon}`} aria-hidden="true" />
                    </span>
                    <h3>{group.title}</h3>
                  </div>

                  <div className="tag-list">
                    {group.items.map((skill) => (
                      <button
                        type="button"
                        className="skill-tag skill-tag-btn"
                        key={skill}
                        onClick={() =>
                          navigate(`/projects?q=${encodeURIComponent(skill)}`)
                        }
                        title={`Filter missions using ${skill}`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </article>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
