import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import profile from '../data/profile.js';
import usePageMeta from '../hooks/usePageMeta.js';
import Icon from '../components/Icon.jsx';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = profile.projects.find((p) => p.id === id);
  const [imgError, setImgError] = useState(false);

  usePageMeta({
    title: project
      ? `${project.title} | ${profile.name}`
      : `Project Not Found | ${profile.name}`,
    description: project
      ? project.description
      : 'Requested project case study could not be found.',
    path: project ? `/projects/${project.id}` : `/projects/${id || ''}`,
    noindex: !project,
  });

  if (!project) {
    return (
      <section className="band-paper section-padding">
        <div className="container">
          <div className="editorial-card p-5">
            <span className="mono-label">404 / CASE STUDY NOT FOUND</span>
            <h1 className="mt-2 mb-3">Project not found</h1>
            <p className="secondary-text mb-4">
              The requested case study does not exist or may have moved.
            </p>
            <Link to="/projects" className="btn btn-primary-cobalt">
              <Icon name="arrowLeft" size={16} />
              <span>Back to Projects</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const galleryItems =
    project.screenshots && project.screenshots.length > 0
      ? project.screenshots
      : [
          {
            src: imgError ? '/projects/smart-placement-portal.svg' : project.screenshot,
            caption: project.isBrandedPreview
              ? 'Architecture preview (real app screenshots pending)'
              : 'Documented workflow diagram',
          },
        ];

  return (
    <>
      <section className="band-paper section-padding pb-5">
        <div className="container">
          <div className="mb-4">
            <Link to="/projects" className="btn btn-ghost-surface btn-sm">
              <Icon name="arrowLeft" size={14} />
              <span>All Projects</span>
            </Link>
          </div>

          <div className="mono-label accent-cobalt mb-2">
            {project.missionId} · {project.classification}
          </div>
          <h1 className="mb-3" style={{ fontSize: 'clamp(34px, 4.5vw, 54px)' }}>
            {project.title}
          </h1>
          <p className="secondary-text mb-3" style={{ maxWidth: '780px', fontSize: '18px' }}>
            {project.description}
          </p>

          {project.status && (
            <div className="mono-label mb-4" style={{ color: 'var(--coral)' }}>
              Implementation status: {project.status}
            </div>
          )}

          {project.note && <div className="project-note mb-4" style={{ color: 'var(--ink)' }}>{project.note}</div>}

          <div className="d-flex flex-wrap gap-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary-cobalt"
            >
              <Icon name="github" size={16} />
              <span>View Source on GitHub</span>
            </a>

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ink"
              >
                <Icon name="external" size={16} />
                <span>Live Demo</span>
              </a>
            )}

            {project.docsUrl && (
              <a
                href={project.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-surface"
              >
                <Icon name="book" size={16} />
                <span>Published Documentation</span>
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="band-graphite section-padding">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-7 d-grid gap-4">
              {project.objective && (
                <div className="editorial-card p-4">
                  <span className="mono-label">01 / OBJECTIVE</span>
                  <h2 className="h4 mt-1 mb-2">Project Objective</h2>
                  <p className="secondary-text mb-0">{project.objective}</p>
                </div>
              )}

              <div className="editorial-card p-4">
                <span className="mono-label">02 / PROBLEM</span>
                <h2 className="h4 mt-1 mb-2">Problem Statement</h2>
                <p className="secondary-text mb-0">{project.problem}</p>
              </div>

              {project.solution && (
                <div className="editorial-card p-4">
                  <span className="mono-label">03 / SOLUTION</span>
                  <h2 className="h4 mt-1 mb-2">Solution Implemented</h2>
                  <p className="secondary-text mb-0">{project.solution}</p>
                </div>
              )}

              {project.architecture && (
                <div className="editorial-card p-4">
                  <span className="mono-label">04 / ARCHITECTURE</span>
                  <h2 className="h4 mt-1 mb-2">Technical Architecture</h2>
                  <p className="secondary-text mb-0">{project.architecture}</p>
                </div>
              )}

              <div className="editorial-card p-4">
                <span className="mono-label">05 / CAPABILITIES</span>
                <h2 className="h4 mt-1 mb-2">Verified Features</h2>
                <ul className="mb-0 secondary-text" style={{ paddingLeft: '18px' }}>
                  {project.highlights.map((item) => (
                    <li key={item} className="mb-1">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="editorial-card p-4">
                <span className="mono-label">06 / CONTRIBUTION &amp; LEARNINGS</span>
                <h2 className="h4 mt-1 mb-2">My Role &amp; Challenges</h2>
                <p className="secondary-text mb-2">{project.role}</p>
                <p className="secondary-text mb-0">{project.learned}</p>
              </div>
            </div>

            <div className="col-lg-5 d-grid gap-4 align-content-start">
              <div className="editorial-card p-4">
                <span className="mono-label">STACK</span>
                <h2 className="h4 mt-1 mb-3">Technologies Used</h2>
                <div className="tag-list">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="editorial-card p-4">
                <span className="mono-label">VISUALS</span>
                <h2 className="h4 mt-1 mb-3">Gallery</h2>
                <div className="d-grid gap-3">
                  {galleryItems.map((item, idx) => {
                    const src = typeof item === 'string' ? item : item.src;
                    const caption =
                      typeof item === 'string'
                        ? `Application screenshot ${idx + 1}`
                        : item.caption;
                    return (
                      <figure key={`${src}-${idx}`} className="mb-0">
                        <img
                          src={src}
                          alt={`${project.title} — ${caption}`}
                          width="600"
                          height="340"
                          className="w-100"
                          style={{ border: '1px solid var(--surface-border)' }}
                          onError={() => setImgError(true)}
                        />
                        <figcaption className="mono-label mt-2">{caption}</figcaption>
                      </figure>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
