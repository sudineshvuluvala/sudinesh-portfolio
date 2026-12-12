import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';
import ScrollReveal from './ScrollReveal.jsx';

export default function Certifications({ limit }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [searchQuery, setSearchQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(profile.certifications.map((c) => c.category || 'General'))
    );
    return ['All', ...unique];
  }, []);

  const filteredCerts = useMemo(() => {
    let list = profile.certifications;
    if (typeof limit !== 'number') {
      if (activeCategory !== 'All') {
        list = list.filter((c) => (c.category || 'General') === activeCategory);
      }
      const q = searchQuery.trim().toLowerCase();
      if (q) {
        list = list.filter(
          (c) =>
            c.title.toLowerCase().includes(q) ||
            c.issuer.toLowerCase().includes(q) ||
            (c.description && c.description.toLowerCase().includes(q))
        );
      }
    }
    return typeof limit === 'number' ? list.slice(0, limit) : list;
  }, [activeCategory, searchQuery, limit]);

  const currentIndex = useMemo(() => {
    if (!selected) return -1;
    return filteredCerts.findIndex((c) => c.id === selected.id);
  }, [selected, filteredCerts]);

  const goPrev = () => {
    if (filteredCerts.length <= 1 || currentIndex === -1) return;
    const prevIdx = (currentIndex - 1 + filteredCerts.length) % filteredCerts.length;
    setSelected(filteredCerts[prevIdx]);
  };

  const goNext = () => {
    if (filteredCerts.length <= 1 || currentIndex === -1) return;
    const nextIdx = (currentIndex + 1) % filteredCerts.length;
    setSelected(filteredCerts[nextIdx]);
  };

  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setSelected(null);
      if (event.key === 'ArrowLeft') goPrev();
      if (event.key === 'ArrowRight') goNext();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  useEffect(() => {
    if (!selected) return undefined;
    const prior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prior;
    };
  }, [selected]);

  return (
    <section id="certifications" className="section-padding">
      <div className="container">
        <ScrollReveal>
          <div className="section-header-row">
            <SectionTitle
              eyebrow={profile.copy.certEyebrow}
              title={profile.copy.certTitle}
              description={profile.copy.certDescription}
            />

            {typeof limit !== 'number' && (
              <div className="view-switch-group" role="group" aria-label="Certificate layout">
                <button
                  type="button"
                  className={`view-switch-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  <i className="bi bi-grid me-1" aria-hidden="true" />
                  Gallery
                </button>
                <button
                  type="button"
                  className={`view-switch-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                >
                  <i className="bi bi-list-ul me-1" aria-hidden="true" />
                  Compact List
                </button>
              </div>
            )}
          </div>

          {typeof limit !== 'number' && (
            <div className="cert-toolbar surface-card mb-4">
              <div
                className="filter-bar mb-0"
                role="tablist"
                aria-label="Filter certifications by category"
              >
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === cat}
                    className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="cert-search-box">
                <i className="bi bi-search" aria-hidden="true" />
                <input
                  type="search"
                  className="cert-search-input"
                  placeholder="Search by issuer or title..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search certifications"
                />
              </div>
            </div>
          )}

          {filteredCerts.length === 0 ? (
            <div className="surface-card text-center p-5">
              <h3 className="h5 mb-2">No matching certificates found</h3>
              <p className="mb-3">Try clearing your search or selecting &quot;All&quot;.</p>
              <button
                type="button"
                className="btn btn-outline-light btn-sm"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : viewMode === 'list' && typeof limit !== 'number' ? (
            <div className="d-grid gap-3">
              {filteredCerts.map((cert) => (
                <article className="surface-card cert-list-row" key={cert.id}>
                  <button
                    type="button"
                    className="cert-list-thumb"
                    onClick={() => setSelected(cert)}
                    aria-label={`View ${cert.title}`}
                  >
                    <img src={cert.image} alt={cert.title} loading="lazy" />
                  </button>
                  <div className="cert-list-info">
                    <span className="certificate-date">{cert.date}</span>
                    <h3 className="h6 mb-1">{cert.title}</h3>
                    <p className="mb-0 small">{cert.issuer}</p>
                  </div>
                  <div className="cert-list-actions">
                    <button
                      type="button"
                      className="btn btn-outline-light btn-sm"
                      onClick={() => setSelected(cert)}
                    >
                      {profile.copy.preview}
                    </button>
                    {cert.pdf && (
                      <a
                        href={cert.pdf}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-accent btn-sm"
                      >
                        PDF
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="row g-4">
              {filteredCerts.map((cert) => (
                <div className="col-sm-6 col-lg-4" key={cert.id}>
                  <article className="tactical-panel certificate-card h-100">
                    <span className="hud-bracket tl" aria-hidden="true" />
                    <span className="hud-bracket br" aria-hidden="true" />
                    <button
                      type="button"
                      className="certificate-preview"
                      onClick={() => setSelected(cert)}
                      aria-label={`View ${cert.title}`}
                    >
                      <span className="cert-scan-line" aria-hidden="true" />
                      <img
                        src={cert.image}
                        alt={`${cert.title} certificate`}
                        loading="lazy"
                      />
                    </button>

                    <div className="certificate-content">
                      <span className="certificate-date">{cert.date}</span>
                      <h3>{cert.title}</h3>
                      <p className="certificate-issuer">{cert.issuer}</p>
                      <p className="certificate-description">{cert.description}</p>

                      <div className="certificate-actions mt-auto">
                        <button
                          type="button"
                          className="text-link-button"
                          onClick={() => setSelected(cert)}
                        >
                          {profile.copy.preview}
                        </button>

                        <div className="d-flex align-items-center gap-3">
                          {cert.pdf && (
                            <a
                              href={cert.pdf}
                              className="text-link"
                              target="_blank"
                              rel="noreferrer"
                            >
                              PDF <i className="bi bi-download ms-1" aria-hidden="true" />
                            </a>
                          )}
                          {cert.credentialUrl && (
                            <a
                              href={cert.credentialUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-link"
                            >
                              {profile.copy.credential}{' '}
                              <i className="bi bi-box-arrow-up-right ms-1" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          )}

          {typeof limit === 'number' && profile.certifications.length > limit && (
            <div className="section-action">
              <Link to="/certifications" className="btn btn-outline-light">
                {profile.copy.viewAllCertifications} ({profile.certifications.length})
                <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
              </Link>
            </div>
          )}
        </ScrollReveal>
      </div>

      {selected && (
        <div
          className="modal-backdrop-custom"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <section
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
          >
            <div className="modal-panel-header">
              <div>
                <span className="eyebrow">{profile.copy.certificatePreview}</span>
                <h2 id="certificate-modal-title" className="mt-2 mb-0">
                  {selected.title}
                </h2>
              </div>

              <div className="d-flex align-items-center gap-2">
                {filteredCerts.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="modal-close-btn"
                      onClick={goPrev}
                      aria-label="Previous certificate"
                      title="Previous (←)"
                    >
                      <i className="bi bi-chevron-left" />
                    </button>
                    <button
                      type="button"
                      className="modal-close-btn"
                      onClick={goNext}
                      aria-label="Next certificate"
                      title="Next (→)"
                    >
                      <i className="bi bi-chevron-right" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className="modal-close-btn"
                  aria-label="Close preview"
                  onClick={() => setSelected(null)}
                >
                  <i className="bi bi-x-lg" />
                </button>
              </div>
            </div>

            <div className="certificate-modal-stage">
              <img
                className="certificate-modal-image"
                src={selected.image}
                alt={`${selected.title} certificate enlarged`}
              />
            </div>

            <div className="modal-panel-footer">
              <div>
                <strong className="d-block">{selected.issuer}</strong>
                <small className="text-muted-custom">Issued: {selected.date}</small>
              </div>

              <div className="d-flex flex-wrap gap-2">
                {selected.pdf && (
                  <a
                    href={selected.pdf}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline-light btn-sm"
                  >
                    Download PDF
                  </a>
                )}
                {selected.credentialUrl && (
                  <a
                    href={selected.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-accent btn-sm"
                  >
                    {profile.copy.verify}
                    <i className="bi bi-box-arrow-up-right ms-1" aria-hidden="true" />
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
