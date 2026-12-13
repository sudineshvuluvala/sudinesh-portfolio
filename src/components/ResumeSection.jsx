import { useEffect, useRef, useState } from 'react';
import profile from '../data/profile.js';
import Icon from './Icon.jsx';

export default function ResumeSection() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);
  const returnFocusRef = useRef(null);

  useEffect(() => {
    if (!previewOpen) return undefined;
    returnFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 10);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setPreviewOpen(false);
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'button, a[href], iframe, [tabindex]:not([tabindex="-1"])'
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
  }, [previewOpen]);

  return (
    <section id="resume" className="section-padding">
      <div className="container">
        <div className="tactical-panel p-4 p-md-5">
          <span className="hud-bracket tl" aria-hidden="true" />
          <span className="hud-bracket tr" aria-hidden="true" />
          <span className="hud-bracket bl" aria-hidden="true" />
          <span className="hud-bracket br" aria-hidden="true" />

          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="mono-label gold-text">// Resume &amp; credentials</span>
              <h2 className="h2 mt-2 mb-2">Resume</h2>
              <p className="secondary-text mb-0">
                Download my one-page resume covering Python and full-stack projects,
                internships, education, and verified certifications.
              </p>
            </div>

            <div className="col-lg-5 d-flex flex-wrap justify-content-lg-end gap-2">
              <a
                href={profile.resume}
                download="Sudinesh_Reddy_Vuluvala_Resume.pdf"
                className="btn btn-accent"
              >
                <Icon name="download" size={16} />
                <span>{profile.copy.downloadResume}</span>
              </a>

              <button
                type="button"
                className="btn btn-outline-light"
                onClick={() => setPreviewOpen(true)}
              >
                <Icon name="eye" size={16} />
                <span>{profile.copy.previewResume}</span>
              </button>

              <a
                href={profile.cv}
                download="Sudinesh_Reddy_Vuluvala_CV.pdf"
                className="btn btn-ghost"
              >
                <Icon name="filePdf" size={16} />
                <span>{profile.copy.downloadCV}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {previewOpen && (
        <div
          className="modal-backdrop-custom"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setPreviewOpen(false);
          }}
        >
          <div
            ref={modalRef}
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
          >
            <div className="modal-panel-header">
              <div>
                <span className="mono-label arc-text">// Document preview</span>
                <h2 id="resume-modal-title" className="h5 mb-0 mt-1">
                  Sudinesh Reddy Vuluvala — Resume
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="modal-close-btn"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close resume preview"
              >
                <Icon name="x" size={18} />
              </button>
            </div>

            <div className="modal-panel-body p-0" style={{ height: '68vh' }}>
              <iframe
                src={profile.resume}
                title="Sudinesh Reddy Vuluvala Resume PDF"
                style={{ width: '100%', height: '100%', border: 'none' }}
              />
            </div>

            <div className="modal-panel-footer">
              <a
                href={profile.resume}
                download="Sudinesh_Reddy_Vuluvala_Resume.pdf"
                className="btn btn-accent btn-sm"
              >
                <Icon name="download" size={14} />
                <span>Download Resume PDF</span>
              </a>
              <a
                href={profile.cv}
                download="Sudinesh_Reddy_Vuluvala_CV.pdf"
                className="btn btn-outline-light btn-sm"
              >
                <Icon name="filePdf" size={14} />
                <span>Download Full CV</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
