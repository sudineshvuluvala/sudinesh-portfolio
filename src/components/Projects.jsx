import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';

gsap.registerPlugin(ScrollTrigger);

const FILTER_CATEGORIES = [
  'All',
  'Full Stack',
  'Python Development',
  'Machine Learning',
  'Cybersecurity',
  'Database / SQL',
];

const LOCAL_FALLBACK_SCREENSHOT = '/projects/smart-placement-portal.svg';

export default function Projects({ limit, enableHorizontal = false }) {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [mobileLayout, setMobileLayout] = useState('swipe');
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [selectedProject, setSelectedProject] = useState(null);
  const [fallbackImages, setFallbackImages] = useState({});

  const pinWrapRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);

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

  const usePinnedHorizontal =
    enableHorizontal &&
    activeCategory === 'All' &&
    !searchTerm.trim() &&
    visibleProjects.length > 1;

  // GSAP ScrollTrigger Pinned Horizontal Gallery on Desktop (>= 992px)
  useEffect(() => {
    if (!usePinnedHorizontal) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 992px)', () => {
      const wrap = pinWrapRef.current;
      const track = trackRef.current;
      if (!wrap || !track) return undefined;

      const getDistance = () => Math.max(0, track.scrollWidth - wrap.clientWidth);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          end: () => `+=${Math.max(600, getDistance())}`,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.width = `${(self.progress * 100).toFixed(1)}%`;
            }
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, [usePinnedHorizontal, visibleProjects.length]);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    const prior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prior;
      document.removeEventListener('keydown', onKey);
    };
  }, [selectedProject]);

  const getImageSrc = (project) => {
    if (fallbackImages[project.id]) return LOCAL_FALLBACK_SCREENSHOT;
    return project.screenshot || LOCAL_FALLBACK_SCREENSHOT;
  };

  const handleImageError = (id) => {
    setFallbackImages((prev) => ({ ...prev, [id]: true }));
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
    card.style.transform = `perspective(950px) rotateX(${(-py * 5).toFixed(
      2
    )}deg) rotateY(${(px * 5).toFixed(2)}deg)`;
  };

  const handleCardPointerLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  const renderMissionCard = (project, extraClass = '') => (
    <article
      className={`tactical-panel mission-card h-100 ${extraClass}`}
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
        aria-label={`Inspect ${project.title}`}
      >
        <img
          src={getImageSrc(project)}
          alt={`${project.title} ${project.isBrandedPreview ? 'branded preview' : 'interface workflow'}`}
          className="project-preview-img"
          loading="lazy"
          onError={() => handleImageError(project.id)}
        />
        <span className="mission-img-badge">
          {project.isBrandedPreview ? 'ARCHITECTURE PREVIEW' : 'WORKFLOW DIAGRAM'}
        </span>
      </button>

      <div className="project-card-body">
        <div className="mission-meta-header">
          <span className="mono-label accent-text">MISSION ID: {project.missionId}</span>
          <span className="mono-label">CLASSIFICATION: {project.category.toUpperCase()}</span>
        </div>

        <h3 className="project-title">
          <button
            type="button"
            className="project-title-btn"
            onClick={() => setSelectedProject(project)}
          >
            {project.title}
          </button>
        </h3>

        <div className="mission-block">
          <span className="mission-sub-label">OBJECTIVE:</span>
          <p className="project-description">{project.description}</p>
        </div>

        <div className="mission-block">
          <span className="mission-sub-label">MISSION HIGHLIGHTS:</span>
          <ul className="project-highlights">
            {project.highlights.slice(0, 3).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="mt-auto mb-3">
          <span className="mission-sub-label d-block mb-2">TECH STACK:</span>
          <div className="tag-list">
            {project.stack.slice(0, 6).map((tech) => (
              <span className="skill-tag" key={tech}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="project-card-actions">
          <button
            type="button"
            className="btn btn-outline-light btn-sm"
            onClick={() => setSelectedProject(project)}
          >
            BRIEFING
          </button>

          <div className="d-flex align-items-center gap-2">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-light btn-sm"
              >
                VIEW DEMO
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-accent btn-sm magnetic-btn"
              >
                <i className="bi bi-github me-1" aria-hidden="true" />
                {profile.copy.viewSource}
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );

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
            <div className="view-switch-group d-lg-none" role="group" aria-label="Mobile card layout">
              <button
                type="button"
                aria-pressed={mobileLayout === 'swipe'}
                className={`view-switch-btn ${mobileLayout === 'swipe' ? 'active' : ''}`}
                onClick={() => setMobileLayout('swipe')}
              >
                SWIPE
              </button>
              <button
                type="button"
                aria-pressed={mobileLayout === 'stack'}
                className={`view-switch-btn ${mobileLayout === 'stack' ? 'active' : ''}`}
                onClick={() => setMobileLayout('stack')}
              >
                STACK
              </button>
            </div>

            {!usePinnedHorizontal && (
              <div className="view-switch-group d-none d-lg-inline-flex" role="group" aria-label="Mission layout">
                <button
                  type="button"
                  aria-pressed={viewMode === 'grid'}
                  className={`view-switch-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  GRID
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'showcase'}
                  className={`view-switch-btn ${viewMode === 'showcase' ? 'active' : ''}`}
                  onClick={() => setViewMode('showcase')}
                >
                  SHOWCASE
                </button>
              </div>
            )}

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-light btn-sm"
            >
              <i className="bi bi-github me-2" aria-hidden="true" />
              GITHUB PROFILE
            </a>
          </div>
        </div>

        <div className="cert-toolbar tactical-panel mb-4">
          <div className="filter-bar mb-0" role="tablist" aria-label="Filter missions by category">
            {FILTER_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="cert-search-box">
            <i className="bi bi-search" aria-hidden="true" />
            <input
              type="search"
              className="cert-search-input"
              placeholder="Search mission or stack..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search missions"
            />
          </div>
        </div>

        {visibleProjects.length === 0 ? (
          <div className="tactical-panel text-center p-5">
            <h3 className="h5 mb-2">NO MATCHING MISSIONS FOUND</h3>
            <p className="mb-3">Try clearing your search or selecting &quot;All&quot;.</p>
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              onClick={() => {
                setActiveCategory('All');
                setSearchTerm('');
              }}
            >
              RESET FILTERS
            </button>
          </div>
        ) : usePinnedHorizontal ? (
          <>
            <div ref={pinWrapRef} className="horizontal-mission-viewport d-none d-lg-block">
              <div className="horizontal-progress-header">
                <span className="mono-label accent-text">
                  // HORIZONTAL MISSION STREAM ({visibleProjects.length} OPERATIONS)
                </span>
                <div className="horizontal-progress-track">
                  <div ref={progressBarRef} className="horizontal-progress-fill" />
                </div>
              </div>

              <div ref={trackRef} className="horizontal-mission-track">
                <div className="horizontal-intro-panel tactical-panel">
                <span className="hud-bracket tl" aria-hidden="true" />
                <span className="hud-bracket br" aria-hidden="true" />
                <span className="mono-label accent-text">// BRIEFING</span>
                <h3 className="h2 mt-2 mb-3">TACTICAL MISSION LOGS</h3>
                <p className="mb-4">
                  Scroll vertically on desktop to pan horizontally through all{' '}
                  {visibleProjects.length} verified GitHub operations, or click any card
                  for a full technical briefing.
                </p>
                <span className="mono-label">SCROLL TO ADVANCE →</span>
              </div>

              {visibleProjects.map((project) => (
                <div className="horizontal-mission-slide" key={project.id}>
                  {renderMissionCard(project)}
                </div>
              ))}

              <div className="horizontal-end-panel tactical-panel">
                <span className="mono-label accent-text">// ARCHIVE COMPLETE</span>
                <h3 className="h3 mt-2 mb-3">EXPLORE ALL REPOSITORIES</h3>
                <p className="mb-4">
                  Inspect additional source files, commits, and documentation on GitHub.
                </p>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-accent magnetic-btn"
                >
                  <i className="bi bi-github me-2" aria-hidden="true" />
                  OPEN GITHUB PROFILE
                </a>
              </div>
            </div>
          </div>

          <div className="d-lg-none">
            {mobileLayout === 'swipe' ? (
              <>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="mono-label accent-text">
                    // SWIPE MISSION STREAM ({visibleProjects.length})
                  </span>
                  <span className="mono-label">DRAG OR SWIPE &rarr;</span>
                </div>
                <div className="swipe-carousel-track">
                  {visibleProjects.map((project) => (
                    <div className="swipe-carousel-slide" key={project.id}>
                      {renderMissionCard(project)}
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="row g-4">
                {visibleProjects.map((project) => (
                  <div className="col-12 col-md-6" key={project.id}>
                    {renderMissionCard(project)}
                  </div>
                ))}
              </div>
            )}
          </div>
          </>
        ) : mobileLayout === 'swipe' ? (
          <>
            <div className="d-lg-none">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="mono-label accent-text">
                  // SWIPE MISSION STREAM ({visibleProjects.length})
                </span>
                <span className="mono-label">DRAG OR SWIPE &rarr;</span>
              </div>
              <div className="swipe-carousel-track">
                {visibleProjects.map((project) => (
                  <div className="swipe-carousel-slide" key={project.id}>
                    {renderMissionCard(project)}
                  </div>
                ))}
              </div>
            </div>
            <div className="row g-4 d-none d-lg-flex">
              {visibleProjects.map((project) => (
                <div
                  className={viewMode === 'showcase' ? 'col-12' : 'col-md-6'}
                  key={project.id}
                >
                  {renderMissionCard(
                    project,
                    viewMode === 'showcase' ? 'project-card-showcase' : ''
                  )}
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="row g-4">
            {visibleProjects.map((project) => (
              <div
                className={viewMode === 'showcase' ? 'col-12' : 'col-md-6'}
                key={project.id}
              >
                {renderMissionCard(
                  project,
                  viewMode === 'showcase' ? 'project-card-showcase' : ''
                )}
              </div>
            ))}
          </div>
        )}

        {typeof limit === 'number' && profile.projects.length > limit && (
          <div className="section-action">
            <Link to="/projects" className="btn btn-outline-light magnetic-btn">
              {profile.copy.viewAllProjects} ({profile.projects.length})
              <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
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
          <section
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <div className="modal-panel-header">
              <div>
                <span className="eyebrow">
                  {selectedProject.missionId} // {selectedProject.classification}
                </span>
                <h2 id="project-modal-title" className="mt-2 mb-0">
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close mission briefing"
                onClick={() => setSelectedProject(null)}
              >
                <i className="bi bi-x-lg" />
              </button>
            </div>

            <div className="modal-panel-body">
              <div className="modal-preview-image-wrap mb-4">
                <img
                  src={getImageSrc(selectedProject)}
                  alt={`${selectedProject.title} preview`}
                  className="modal-preview-image"
                  onError={() => handleImageError(selectedProject.id)}
                />
              </div>

              <p className="mb-3">{selectedProject.description}</p>

              {selectedProject.note && (
                <p className="project-note mb-4">
                  <i className="bi bi-info-circle me-2" aria-hidden="true" />
                  {selectedProject.note}
                </p>
              )}

              <h3 className="h6 mb-2">MISSION HIGHLIGHTS</h3>
              <ul className="modal-highlights-list mb-4">
                {selectedProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h3 className="h6 mb-2">TECH STACK</h3>
              <div className="tag-list">
                {selectedProject.stack.map((tech) => (
                  <span className="skill-tag" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="modal-panel-footer">
              <button
                type="button"
                className="btn btn-outline-light btn-sm"
                onClick={() => setSelectedProject(null)}
              >
                CLOSE
              </button>
              <div className="d-flex gap-2">
                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline-light btn-sm"
                  >
                    VIEW DEMO <i className="bi bi-box-arrow-up-right ms-1" />
                  </a>
                )}
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-accent btn-sm"
                  >
                    <i className="bi bi-github me-1" aria-hidden="true" />
                    {profile.copy.viewSource}
                  </a>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
