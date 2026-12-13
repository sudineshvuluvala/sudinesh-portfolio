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
      : 'Requested project debrief could not be found.',
    path: project ? `/projects/${project.id}` : `/projects/${id || ''}`,
    noindex: !project,
  });

  if (!project) {
    return (
      <section className="section-padding">
        <div className="container">
          <div className="tactical-panel p-5">
            <span className="mono-label accent-text">// 404 — Mission not found</span>
            <h1 className="mt-2 mb-3">Project not found</h1>
            <p className="secondary-text mb-4">
              The requested project debrief does not exist or may have moved.
            </p>
            <Link to="/projects" className="btn btn-accent">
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
            caption: project.isBrandedPreview ? 'Architecture preview' : 'Workflow diagram',
          },
        ];

  return (
    <section className="section-padding">
      <div className="container">
        <div className="mb-4">
          <Link to="/projects" className="btn btn-ghost btn-sm">
            <Icon name="arrowLeft" size={14} />
            <span>All projects</span>
          </Link>
        </div>

        <div className="tactical-panel p-4 p-md-5 mb-4">
          <span className="hud-bracket tl" aria-hidden="true" />
          <span className="hud-bracket tr" aria-hidden="true" />
          <span className="hud-bracket bl" aria-hidden="true" />
          <span className="hud-bracket br" aria-hidden="true" />

          <div className="mono-label gold-text mb-2">
            // Mission debrief · {project.missionId} · {project.classification}
          </div>
          <h1 className="mb-3">{project.title}</h1>
          <p className="secondary-text mb-4" style={{ maxWidth: '760px' }}>
            {project.description}
          </p>

          {project.note && <div className="project-note mb-4">{project.note}</div>}

          <div className="d-flex flex-wrap gap-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent"
            >
              <Icon name="github" size={16} />
              <span>View source on GitHub</span>
            </a>

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                <Icon name="external" size={16} />
                <span>Live demo</span>
              </a>
            )}
          </div>
        </div>

        <div className="row g-4">
          <div className="col-lg-7 d-grid gap-4">
            <div className="tactical-panel p-4">
              <span className="mono-label arc-text">// 01. Objective</span>
              <h2 className="h4 mt-1 mb-2">Problem</h2>
              <p className="secondary-text mb-0">{project.problem}</p>
            </div>

            <div className="tactical-panel p-4">
              <span className="mono-label arc-text">// 02. Contribution</span>
              <h2 className="h4 mt-1 mb-2">My role</h2>
              <p className="secondary-text mb-0">{project.role}</p>
            </div>

            <div className="tactical-panel p-4">
              <span className="mono-label arc-text">// 03. Capabilities</span>
              <h2 className="h4 mt-1 mb-2">Key features</h2>
              <ul className="project-highlights mb-0">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="tactical-panel p-4">
              <span className="mono-label arc-text">// 04. Reflection</span>
              <h2 className="h4 mt-1 mb-2">Challenges and what I learned</h2>
              <p className="secondary-text mb-0">{project.learned}</p>
            </div>
          </div>

          <div className="col-lg-5 d-grid gap-4 align-content-start">
            <div className="tactical-panel p-4">
              <span className="mono-label gold-text">// Stack</span>
              <h2 className="h4 mt-1 mb-3">Technologies used</h2>
              <div className="tag-list">
                {project.stack.map((tech) => (
                  <span key={tech} className="skill-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="tactical-panel p-4">
              <span className="mono-label gold-text">// Visuals</span>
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
                        className="w-100 rounded"
                        style={{ border: '1px solid var(--border-primary)' }}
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
  );
}
