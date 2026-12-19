import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';
import Icon from './Icon.jsx';

const CERT_CATEGORIES = ['All', 'Cybersecurity', 'Internships', 'AI, Data & Quantum'];

export default function Certifications({ limit }) {
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const tabRefs = useRef([]);
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);
  const returnFocusRef = useRef(null);

  const filteredCertificates = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = profile.certifications.filter((cert) => {
      const matchesCat = activeCategory === 'All' || cert.category === activeCategory;
      const matchesSearch =
        !q ||
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
    return typeof limit === 'number' ? list.slice(0, limit) : list;
  }, [activeCategory, searchTerm, limit]);

  useEffect(() => {
    const targetCert = searchParams.get('cert');
    if (!targetCert) return;
    const idx = filteredCertificates.findIndex((c) => c.id === targetCert);
    if (idx >= 0) setSelectedIndex(idx);
  }, [searchParams, filteredCertificates]);

  const activeCert =
    selectedIndex !== null && filteredCertificates[selectedIndex]
      ? filteredCertificates[selectedIndex]
      : null;

  useEffect(() => {
    if (!activeCert) return undefined;
    returnFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 10);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setSelectedIndex(null);
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev + 1) % filteredCertificates.length
        );
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + filteredCertificates.length) % filteredCertificates.length
        );
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'button, a[href], [tabindex]:not([tabindex="-1"])'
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
  }, [activeCert, filteredCertificates.length]);

  const handleTabKeyDown = (e, idx) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIdx =
      e.key === 'ArrowRight'
        ? (idx + 1) % CERT_CATEGORIES.length
        : (idx - 1 + CERT_CATEGORIES.length) % CERT_CATEGORIES.length;
    setActiveCategory(CERT_CATEGORIES[nextIdx]);
    tabRefs.current[nextIdx]?.focus();
  };

  const handleCardMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--card-x', `${(e.clientX - rect.left).toFixed(1)}px`);
    card.style.setProperty('--card-y', `${(e.clientY - rect.top).toFixed(1)}px`);
  };

  return (
    <section id="certifications" className="band-white section-padding">
      <div className="container">
        <SectionTitle
          eyebrow={profile.copy.certEyebrow}
          title={profile.copy.certTitle}
          description={profile.copy.certDescription}
        />

        {typeof limit !== 'number' && (
          <div className="filter-toolbar">
            <div className="filter-bar" role="tablist" aria-label="Filter certifications">
              {CERT_CATEGORIES.map((category, idx) => (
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
                placeholder="Search title or issuer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search certifications"
              />
            </div>
          </div>
        )}

        <div className="cert-grid">
          {filteredCertificates.map((cert, index) => (
            <article
              className="editorial-card editorial-card-interactive interactive-surface cert-card"
              key={cert.id}
              onPointerMove={handleCardMove}
            >
              <button
                type="button"
                className="cert-thumb-btn"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Open ${cert.title} certificate preview`}
              >
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate from ${cert.issuer}`}
                  width="600"
                  height="380"
                  loading="lazy"
                  className="cert-thumb-img"
                />
              </button>

              <div className="cert-card-body">
                <div className="d-flex justify-content-between gap-2">
                  <span className="mono-label accent-cobalt">{cert.category}</span>
                  <span className="mono-label">{cert.date}</span>
                </div>
                <h3 className="h5 mb-0">{cert.title}</h3>
                <div className="secondary-text" style={{ fontSize: '14px' }}>
                  {cert.issuer}
                </div>
                <p className="secondary-text mb-2" style={{ fontSize: '14px' }}>
                  {cert.description}
                </p>

                <div className="d-flex flex-wrap gap-2 mt-auto">
                  <button
                    type="button"
                    className="btn btn-outline-surface btn-sm"
                    onClick={() => setSelectedIndex(index)}
                  >
                    <Icon name="eye" size={14} />
                    <span>{profile.copy.preview}</span>
                  </button>

                  {cert.pdf && (
                    <a href={cert.pdf} download className="btn btn-ghost-surface btn-sm">
                      <Icon name="download" size={14} />
                      <span>PDF</span>
                    </a>
                  )}

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost-surface btn-sm"
                    >
                      <Icon name="external" size={14} />
                      <span>{profile.copy.credential}</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {typeof limit === 'number' && profile.certifications.length > limit && (
          <div className="section-action">
            <Link to="/certifications" className="btn btn-outline-surface">
              <span>
                {profile.copy.viewAllCertifications} ({profile.certifications.length})
              </span>
              <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        )}
      </div>

      {activeCert && (
        <div
          className="modal-backdrop-custom"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelectedIndex(null);
          }}
        >
          <div
            ref={modalRef}
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-lightbox-title"
          >
            <div className="modal-panel-header">
              <div>
                <span className="mono-label accent-cobalt">
                  {activeCert.issuer} · {activeCert.date}
                </span>
                <h2 id="cert-lightbox-title" className="h4 mb-0 mt-1">
                  {activeCert.title}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close certificate lightbox"
              >
                <Icon name="x" size={18} />
              </button>
            </div>

            <div className="certificate-modal-stage">
              <img
                src={activeCert.image}
                alt={`${activeCert.title} certificate preview`}
                className="certificate-modal-image"
              />
            </div>

            <div className="modal-panel-footer">
              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="btn btn-outline-surface btn-sm"
                  onClick={() =>
                    setSelectedIndex(
                      (prev) =>
                        (prev - 1 + filteredCertificates.length) % filteredCertificates.length
                    )
                  }
                >
                  <Icon name="arrowLeft" size={14} />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  className="btn btn-outline-surface btn-sm"
                  onClick={() =>
                    setSelectedIndex((prev) => (prev + 1) % filteredCertificates.length)
                  }
                >
                  <span>Next</span>
                  <Icon name="arrowRight" size={14} />
                </button>
              </div>

              <div className="d-flex flex-wrap gap-2">
                {activeCert.pdf && (
                  <a href={activeCert.pdf} download className="btn btn-primary-cobalt btn-sm">
                    <Icon name="download" size={14} />
                    <span>Download PDF</span>
                  </a>
                )}
                {activeCert.credentialUrl && (
                  <a
                    href={activeCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-surface btn-sm"
                  >
                    <Icon name="external" size={14} />
                    <span>Verify</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
