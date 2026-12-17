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
  'Database / SQL',
];

const LOCAL_FALLBACK_SCREENSHOT = '/projects/smart-placement-portal.svg';

export default function Projects({ limit }) {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [mobileLayout, setMobileLayout] = useState('swipe');
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [selectedProject, setSelectedProject] = useState(null);
  const [fallbackImages, setFallbackImages] = useState({});

  const tabRefs = useRef([]);
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);
  const returnFocusRef = useRef(null);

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

  useEffect(() => {
    if (!selectedProject) return undefined;
    returnFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 10);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setSelectedProject(null);
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'button, a[href], input, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      if (returnFocusRef.current instanceof HTMLElement) {
        returnFocusRef.current.focus();
      }
    };
  }, [selectedProject]);

  const getImageSrc = (project) => {
    if (fallbackImages[project.id]) return LOCAL_FALLBACK_SCREENSHOT;
    return project.screenshot || LOCAL_FALLBACK_SCREENSHOT;
  };

  const handleCardPointerMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / Math.max(1, rect.width) - 0.5;
    const py = y / Math.max(1, rect.height) - 0.5;
    card.style.setProperty('--card-x', `${x.toFixed(1)}px`);
    card.style.setProperty('--card-y', `${y.toFixed(1)}px`);
    card.style.transform = `perspective(950px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg)`;
  };

  const handleCardPointerLeave = (e) => {
    e.currentTarget.style.transform = '';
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

  const renderCard = (project, extraClass = '') => (
    <article
      className={`tactical-panel mission-card h-100 ${extraClass}`.trim()}
      onPointerMove={handleCardPointerMove}
      onPointerLeave={handleCardPointerLeave}
    >
      <span className="hud-bracket tl" aria-hidden="true" />
      <span className="hud-bracket tr" aria-hidden="true" />
      <span className="hud-bracket bl" aria-hidden="true" />
      <span className="hud-bracket br" aria-hidden="true" />

      <button
        type="button"
        className="project-preview-box"
        onClick={() => setSelectedProject(project)}
        aria-label={`Quick view ${project.title}`}
      >
        <img
          src={getImageSrc(project)}
          alt={`${project.title} ${project.isBrandedPreview ? 'architecture preview' : 'workflow diagram'}`}
          width="600"
          height="320"
          loading="lazy"
          className="project-preview-img"
          onError={() => setFallbackImages((prev) => ({ ...prev, [project.id]: true }))}
        />
        <span className="mission-img-badge">
          {project.demo
            ? 'Live demo available'
            : project.screenshots?.length
            ? 'Application screenshot'
            : project.isBrandedPreview
            ? 'Architecture preview'
            : 'Workflow diagram'}
        </span>
      </button>

      <div className="project-card-body">
        <div className="d-flex justify-content-between flex-wrap gap-2">
          <span className="mono-label gold-text">{project.missionId}</span>
          <span className="mono-label">{project.category}</span>
        </div>

        <h3 className="project-title">
          <Link to={`/projects/${project.id}`} style={{ color: 'inherit' }}>
            {project.title}
          </Link>
        </h3>

        <p className="project-description">{project.description}</p>

        {project.note && <div className="project-note">{project.note}</div>}

        <div className="tag-list">
          {project.stack.slice(0, 5).map((tech) => (
            <span key={tech} className="skill-tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card-actions">
          <Link to={`/projects/${project.id}`} className="btn btn-accent btn-sm">
            <span>Mission debrief</span>
            <Icon name="arrowRight" size={14} />
          </Link>

          <button
            type="button"
            className="btn btn-outline-light btn-sm"
            onClick={() => setSelectedProject(project)}
          >
            <Icon name="eye" size={14} />
            <span>Quick view</span>
          </button>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-sm"
          >
            <Icon name="github" size={14} />
            <span>{profile.copy.viewSource}</span>
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-sm"
            >
              <Icon name="external" size={14} />
              <span>Live demo</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );

  const showFeaturedCarousel =
    typeof limit === 'number' || (activeCategory === 'All' && !searchTerm.trim());
  const featured = showFeaturedCarousel ? visibleProjects.slice(0, 3) : [];
  const remaining = showFeaturedCarousel ? visibleProjects.slice(3) : visibleProjects;

  return (
    <section id="projects" className="section-padding section-alt">
      <div className="container">
        <div className="section-header-row">
          <SectionTitle
            eyebrow={profile.copy.projectsEyebrow}
            title={profile.copy.projectsTitle}
            description={profile.copy.projectsDescription}
          />

          <div className="d-flex flex-wrap align-items-center gap-2">
            <div className="view-switch-group d-lg-none" role="group" aria-label="Mobile layout">
              <button
                type="button"
                aria-pressed={mobileLayout === 'swipe'}
                className={`view-switch-btn ${mobileLayout === 'swipe' ? 'active' : ''}`}
                onClick={() => setMobileLayout('swipe')}
              >
                Swipe
              </button>
              <button
                type="button"
                aria-pressed={mobileLayout === 'stack'}
                className={`view-switch-btn ${mobileLayout === 'stack' ? 'active' : ''}`}
                onClick={() => setMobileLayout('stack')}
              >
                Stack
              </button>
            </div>

            {typeof limit !== 'number' && (
              <div className="view-switch-group d-none d-lg-inline-flex" role="group" aria-label="Desktop layout">
                <button
                  type="button"
                  aria-pressed={viewMode === 'grid'}
                  className={`view-switch-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  Grid
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'showcase'}
                  className={`view-switch-btn ${viewMode === 'showcase' ? 'active' : ''}`}
                  onClick={() => setViewMode('showcase')}
                >
                  Showcase
                </button>
              </div>
            )}

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-sm"
            >
              <Icon name="github" size={15} />
              <span>GitHub profile</span>
            </a>
          </div>
        </div>

        {typeof limit !== 'number' && (
          <div className="cert-toolbar tactical-panel mb-4">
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

            <div className="cert-search-box">
              <Icon name="search" size={15} />
              <input
                type="search"
                className="cert-search-input"
                placeholder="Search project or stack..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search projects"
              />
            </div>
          </div>
        )}

        {visibleProjects.length === 0 ? (
          <div className="tactical-panel text-center p-5">
            <h3 className="h4 mb-2">No matching projects found</h3>
            <p className="secondary-text mb-3">Try clearing your search or selecting All.</p>
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              onClick={() => {
                setActiveCategory('All');
                setSearchTerm('');
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <>
            {featured.length > 0 && (
              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="mono-label arc-text">// Featured projects</span>
                  <span className="mono-label d-lg-none">Swipe &rarr;</span>
                </div>
                <div className="featured-snap-track">
                  {featured.map((project) => (
                    <div className="featured-snap-slide" key={project.id}>
                      {renderCard(project)}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {remaining.length > 0 && (
              <>
                {mobileLayout === 'swipe' ? (
                  <>
                    <div className="d-lg-none">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="mono-label arc-text">// More projects ({remaining.length})</span>
                        <span className="mono-label">Swipe &rarr;</span>
                      </div>
                      <div className="featured-snap-track">
                        {remaining.map((project) => (
                          <div className="featured-snap-slide" key={project.id}>
                            {renderCard(project)}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="row g-4 d-none d-lg-flex">
                      {remaining.map((project) => (
                        <div className={viewMode === 'showcase' ? 'col-12' : 'col-md-6'} key={project.id}>
                          {renderCard(project, viewMode === 'showcase' ? 'project-card-showcase' : '')}
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="row g-4">
                    {remaining.map((project) => (
                      <div className={viewMode === 'showcase' ? 'col-12' : 'col-md-6'} key={project.id}>
                        {renderCard(project, viewMode === 'showcase' ? 'project-card-showcase' : '')}
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </>
        )}

        {typeof limit === 'number' && profile.projects.length > limit && (
          <div className="section-action">
            <Link to="/projects" className="btn btn-outline-light">
              <span>
                {profile.copy.viewAllProjects} ({profile.projects.length})
              </span>
              <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        )}
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop-custom"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div
            ref={modalRef}
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <div className="modal-panel-header">
              <div>
                <span className="mono-label gold-text">
                  {selectedProject.missionId} · {selectedProject.category}
                </span>
                <h2 id="project-modal-title" className="h4 mb-0 mt-1">
                  {selectedProject.title}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project quick view"
              >
                <Icon name="x" size={18} />
              </button>
            </div>

            <div className="modal-panel-body d-grid gap-3">
              <img
                src={getImageSrc(selectedProject)}
                alt={`${selectedProject.title} preview`}
                className="project-preview-img rounded"
                style={{ height: '240px', border: '1px solid var(--border-primary)' }}
              />
              <p className="mb-0 secondary-text">{selectedProject.description}</p>
              {selectedProject.note && (
                <div className="project-note">{selectedProject.note}</div>
              )}
              <div>
                <div className="mono-label arc-text mb-2">Key features</div>
                <ul className="project-highlights mb-0">
                  {selectedProject.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
              <div className="tag-list">
                {selectedProject.stack.map((t) => (
                  <span key={t} className="skill-tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="modal-panel-footer">
              <Link
                to={`/projects/${selectedProject.id}`}
                className="btn btn-accent btn-sm"
                onClick={() => setSelectedProject(null)}
              >
                <span>Open full mission debrief</span>
                <Icon name="arrowRight" size={14} />
              </Link>
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light btn-sm"
              >
                <Icon name="github" size={14} />
                <span>View source</span>
              </a>
              {selectedProject.demo && (
                <a
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent btn-sm"
                >
                  <Icon name="external" size={14} />
                  <span>Live demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
