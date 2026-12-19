import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';
import Icon from './Icon.jsx';

const FILTER_CATEGORIES = [
  'All',
  'Full Stack',
  'Python Development',
  'Machine Learning',
  'Cybersecurity',
];

const LOCAL_FALLBACK_SCREENSHOT = '/projects/smart-placement-portal.svg';

export default function Projects({ limit }) {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [fallbackImages, setFallbackImages] = useState({});
  const tabRefs = useRef([]);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) setSearchTerm(q);
  }, [searchParams]);

  const visibleProjects = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const filtered = profile.projects.filter((p) => {
      const matchesCat =
        activeCategory === 'All' ||
        p.category === activeCategory ||
        (Array.isArray(p.categories) && p.categories.includes(activeCategory));
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.stack.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
    return typeof limit === 'number' ? filtered.slice(0, limit) : filtered;
  }, [activeCategory, searchTerm, limit]);

  const getImageSrc = (project) => {
    if (fallbackImages[project.id]) return LOCAL_FALLBACK_SCREENSHOT;
    return project.screenshot || LOCAL_FALLBACK_SCREENSHOT;
  };

  const handleTabKeyDown = (e, idx) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIdx =
      e.key === 'ArrowRight'
        ? (idx + 1) % FILTER_CATEGORIES.length
        : (idx - 1 + FILTER_CATEGORIES.length) % FILTER_CATEGORIES.length;
    setActiveCategory(FILTER_CATEGORIES[nextIdx]);
    tabRefs.current[nextIdx]?.focus();
  };

  const handleCardMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--card-x', `${x.toFixed(1)}px`);
    card.style.setProperty('--card-y', `${y.toFixed(1)}px`);
  };

  return (
    <section id="projects" className="band-graphite section-padding">
      <div className="container">
        <div className="section-header-row">
          <SectionTitle
            eyebrow={profile.copy.projectsEyebrow}
            title={profile.copy.projectsTitle}
            description={profile.copy.projectsDescription}
          />

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-surface btn-sm"
          >
            <Icon name="github" size={15} />
            <span>GitHub Profile</span>
          </a>
        </div>

        {typeof limit !== 'number' && (
          <div className="filter-toolbar">
            <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
              {FILTER_CATEGORIES.map((category, idx) => (
                <button
                  key={category}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  tabIndex={activeCategory === category ? 0 : -1}
                  className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="search-box">
              <Icon name="search" size={15} />
              <input
                type="search"
                className="search-input"
                placeholder="Search project or stack..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search projects"
              />
            </div>
          </div>
        )}

        {visibleProjects.length === 0 ? (
          <div className="editorial-card text-center p-5">
            <h3 className="h4 mb-2">No matching projects found</h3>
            <p className="secondary-text mb-3">Try clearing your search or selecting All.</p>
            <button
              type="button"
              className="btn btn-outline-surface btn-sm"
              onClick={() => {
                setActiveCategory('All');
                setSearchTerm('');
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="project-showcase-list">
            {visibleProjects.map((project, index) => (
              <article
                className={`project-editorial-row interactive-surface ${index % 2 === 1 ? 'is-reversed' : ''}`}
                key={project.id}
                onPointerMove={handleCardMove}
              >
                <div className="project-media-col">
                  <Link to={`/projects/${project.id}`} aria-label={`Read ${project.title} case study`}>
                    <img
                      src={getImageSrc(project)}
                      alt={`${project.title} ${
                        project.isBrandedPreview ? 'architecture preview' : 'workflow diagram'
                      }`}
                      width="720"
                      height="400"
                      loading="lazy"
                      className="project-cover-img"
                      onError={() =>
                        setFallbackImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                    />
                  </Link>
                  <span className="project-media-tag">
                    {project.demo
                      ? 'LIVE DEMO AVAILABLE'
                      : project.isBrandedPreview
                      ? 'ARCHITECTURE PREVIEW'
                      : 'WORKFLOW DIAGRAM'}
                  </span>
                </div>

                <div className="project-content-col">
                  <div className="d-flex justify-content-between flex-wrap gap-2">
                    <span className="mono-label" style={{ color: 'var(--coral)' }}>
                      {project.missionId}
                    </span>
                    <span className="mono-label">{project.classification}</span>
                  </div>

                  <h3>
                    <Link to={`/projects/${project.id}`}>{project.title}</Link>
                  </h3>

                  <p className="secondary-text mb-0">{project.description}</p>

                  {project.status && (
                    <div className="project-status-line">Status: {project.status}</div>
                  )}

                  {project.note && <div className="project-note">{project.note}</div>}

                  <div className="tag-list">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="d-flex flex-wrap gap-2 mt-auto pt-2">
                    <Link to={`/projects/${project.id}`} className="btn btn-primary-cobalt btn-sm">
                      <span>Read Case Study</span>
                      <Icon name="arrowRight" size={14} />
                    </Link>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-surface btn-sm"
                    >
                      <Icon name="github" size={14} />
                      <span>{profile.copy.viewSource}</span>
                    </a>

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost-surface btn-sm"
                      >
                        <Icon name="external" size={14} />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {project.docsUrl && (
                      <a
                        href={project.docsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost-surface btn-sm"
                      >
                        <Icon name="book" size={14} />
                        <span>Published Docs</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {typeof limit === 'number' && (
          <div className="section-action">
            <Link to="/projects" className="btn btn-outline-surface">
              <span>{profile.copy.viewAllProjects}</span>
              <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
